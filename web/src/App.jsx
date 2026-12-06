import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import data from "./generated/agents.json";
import { chat, planTeam, runExpert, synthesize, PasscodeError, getPasscode, setPasscode } from "./api.js";

const TEAM = "__team__";
const STORAGE_KEY = "experts21.threads.v1";
const AGENTS = data.agents;
const BY_NAME = Object.fromEntries(AGENTS.map((a) => [a.name, a]));
const ORCHESTRATOR = BY_NAME.orchestrator;

const MODEL_LABEL = { opus: "Opus", sonnet: "Sonnet", haiku: "Haiku" };
const COLORS = {
  red: "#d9534f", blue: "#3b7dd8", green: "#2e9e6a", yellow: "#c9a227", purple: "#8a5cd6",
  orange: "#e07b39", pink: "#d6589a", cyan: "#2aa3b8",
};
const colorOf = (agent) => COLORS[agent?.color] ?? "#7a5c45";
const newId = () => Math.random().toString(36).slice(2, 10);

const TEAM_EXAMPLES = [
  "We're looking at a 1,300 sq ft second-generation café space in Coral Gables at $58/sq ft NNN plus about $16/sq ft CAM. Go or no-go, and on what conditions?",
  "Pressure-test a 'specialty Cuban' concept: who's the customer, who are we up against, and does the math work at 250 transactions a day?",
  "Build our all-in opening budget for a 1,200 sq ft café in Edgewater and recommend how to fund it with $150k of our own money.",
];

function loadThreads() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}");
    // Anything still "streaming" when the page closed was interrupted.
    for (const thread of Object.values(saved)) {
      for (const m of thread) {
        if (m.status === "streaming") Object.assign(m, { status: "error", error: "Interrupted (the page was closed or reloaded)." });
        for (const e of m.team?.experts ?? []) if (e.status === "streaming") e.status = "error";
      }
    }
    return saved;
  } catch {
    return {};
  }
}

// Completed user/assistant pairs, for sending as conversation history.
function historyOf(thread) {
  const out = [];
  for (let i = 0; i + 1 < thread.length; i += 2) {
    const [u, a] = [thread[i], thread[i + 1]];
    if (u.role === "user" && a.role === "assistant" && a.content?.trim()) {
      out.push({ role: "user", content: u.content }, { role: "assistant", content: a.content });
    }
  }
  return out;
}

function Markdown({ children }) {
  return (
    <div className="md">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{ a: (props) => <a {...props} target="_blank" rel="noreferrer noopener" /> }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

function Avatar({ agent, team, size = 36 }) {
  const style = { width: size, height: size, fontSize: size * 0.42, background: team ? "#4b3426" : colorOf(agent) };
  return <span className="avatar" style={style} aria-hidden="true">{team ? "☕" : agent.firstName[0]}</span>;
}

function ModelBadge({ model }) {
  return <span className={`badge badge-${model}`}>{MODEL_LABEL[model] ?? model}</span>;
}

function Sidebar({ selected, onSelect, open, onClose }) {
  const [filter, setFilter] = useState("");
  const groups = useMemo(() => {
    const q = filter.trim().toLowerCase();
    const match = (a) => !q || [a.firstName, a.title, a.name, a.domain, a.voice].some((s) => s?.toLowerCase().includes(q));
    const map = new Map();
    for (const a of AGENTS.filter(match)) {
      if (!map.has(a.domain)) map.set(a.domain, []);
      map.get(a.domain).push(a);
    }
    return [...map];
  }, [filter]);

  return (
    <aside className={`sidebar ${open ? "open" : ""}`}>
      <div className="brand">
        <span className="brand-cup">☕</span>
        <div>
          <div className="brand-name">Experts21</div>
          <div className="brand-sub">Miami specialty coffee shop advisors</div>
        </div>
        <button className="icon-btn close-sidebar" onClick={onClose} aria-label="Close menu">✕</button>
      </div>

      <button className={`team-btn ${selected === TEAM ? "active" : ""}`} onClick={() => onSelect(TEAM)}>
        <Avatar team size={34} />
        <span>
          <strong>Ask the whole team</strong>
          <small>{ORCHESTRATOR.firstName} the orchestrator picks the experts and merges their answers</small>
        </span>
      </button>

      <input
        className="search"
        type="search"
        placeholder={`Search ${AGENTS.length} agents…`}
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
      />

      <nav className="agent-list">
        {groups.map(([domain, agents]) => (
          <section key={domain}>
            <h3>{domain}</h3>
            {agents.map((a) => (
              <button
                key={a.name}
                className={`agent ${selected === a.name ? "active" : ""}`}
                onClick={() => onSelect(a.name)}
                title={`${a.title}\nVoice: ${a.voice}\nWorking style: ${a.workingStyle}`}
              >
                <Avatar agent={a} size={32} />
                <span className="agent-text">
                  <span className="agent-top">
                    <strong>{a.firstName}</strong>
                    <ModelBadge model={a.model} />
                  </span>
                  <span className="agent-title">{a.title}</span>
                  <span className="agent-voice">{a.voice}</span>
                </span>
              </button>
            ))}
          </section>
        ))}
        {groups.length === 0 && <p className="empty">No agent matches “{filter}”.</p>}
      </nav>
      <footer className="sidebar-foot">
        Built from <code>.claude/agents</code> and <code>knowledge/</code> on {new Date(data.generatedAt).toLocaleDateString()}
      </footer>
    </aside>
  );
}

function ChatHeader({ selected, onNewChat, onMenu, canReset }) {
  const team = selected === TEAM;
  const agent = team ? ORCHESTRATOR : BY_NAME[selected];
  return (
    <header className="chat-header">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open menu">☰</button>
      <Avatar agent={agent} team={team} size={44} />
      <div className="who">
        <div className="who-top">
          <h1>{team ? "The whole team" : `${agent.firstName} · ${agent.title}`}</h1>
          {!team && <ModelBadge model={agent.model} />}
          {!team && agent.rosterId && <span className="muted">{agent.rosterId} · {agent.domain}</span>}
        </div>
        {team ? (
          <p className="persona">
            Your question goes to <strong>{ORCHESTRATOR.firstName}</strong> (orchestrator, <ModelBadge model={ORCHESTRATOR.model} />), who picks
            the experts, runs them in parallel, settles disagreements and writes one answer.
          </p>
        ) : (
          <p className="persona">
            <span><strong>Voice:</strong> {agent.voice}</span>{" "}
            <span><strong>Working style:</strong> {agent.workingStyle}</span>{" "}
            <span className="muted">
              {agent.knowledgeDocs
                ? `Reads ${agent.knowledgeDocs} client document${agent.knowledgeDocs > 1 ? "s" : ""} from knowledge/${agent.name}/.`
                : `No client documents in knowledge/${agent.name}/ yet.`}
            </span>
          </p>
        )}
      </div>
      <button className="ghost-btn" onClick={onNewChat} disabled={!canReset}>New chat</button>
    </header>
  );
}

function Usage({ meta }) {
  if (!meta?.usage) return null;
  const u = meta.usage;
  return (
    <div className="usage">
      {meta.model} · {(u.input + u.cacheRead + u.cacheWrite).toLocaleString()} in ({u.cacheRead.toLocaleString()} cached) ·{" "}
      {u.output.toLocaleString()} out
      {meta.stopReason === "max_tokens" && " · cut off at the length limit"}
    </div>
  );
}

function Notice({ meta, error }) {
  return (
    <>
      {meta?.refusal && <div className="notice warn">The model declined: {meta.refusal}</div>}
      {meta?.stopReason === "max_tokens" && <div className="notice warn">This answer hit the length limit. Ask “continue” for the rest.</div>}
      {error && <div className="notice error">{error}</div>}
    </>
  );
}

function ExpertCard({ expert }) {
  const agent = BY_NAME[expert.agent];
  const label = { streaming: "working…", done: "done", error: "failed" }[expert.status];
  return (
    <details className={`expert-card ${expert.status}`}>
      <summary>
        <Avatar agent={agent} size={24} />
        <strong>{agent.firstName}</strong>
        <span className="muted">{agent.title}</span>
        <ModelBadge model={agent.model} />
        <span className={`status ${expert.status}`}>{label}</span>
      </summary>
      <div className="brief"><strong>Brief from {ORCHESTRATOR.firstName}:</strong> {expert.question}</div>
      {expert.answer ? <Markdown>{expert.answer}</Markdown> : expert.status === "streaming" && <p className="muted">Thinking…</p>}
      <Notice meta={expert.meta} error={expert.error} />
    </details>
  );
}

function TeamProgress({ team }) {
  const phaseText = {
    planning: `${ORCHESTRATOR.firstName} is picking the experts…`,
    experts: "The experts are working in parallel…",
    synthesizing: `${ORCHESTRATOR.firstName} is cross-checking and merging the answers…`,
  }[team.phase];
  return (
    <div className="team-progress">
      {phaseText && <div className="phase"><span className="spinner" /> {phaseText}</div>}
      {team.framing && <div className="framing"><strong>{ORCHESTRATOR.firstName}:</strong> {team.framing}</div>}
      {team.experts.length > 0 && (
        <div className="experts">
          <div className="experts-label">Experts consulted ({team.experts.length}). Open a card to read that expert’s answer.</div>
          {team.experts.map((e) => <ExpertCard key={e.agent} expert={e} />)}
        </div>
      )}
    </div>
  );
}

function Message({ message, speaker, team }) {
  if (message.role === "user") {
    return (
      <div className="msg user">
        <div className="bubble">{message.content}</div>
      </div>
    );
  }
  return (
    <div className="msg assistant">
      <Avatar agent={speaker} team={team} size={30} />
      <div className="bubble">
        <div className="speaker">{team ? `The team (merged by ${ORCHESTRATOR.firstName})` : speaker.firstName}</div>
        {message.team && <TeamProgress team={message.team} />}
        {message.content ? (
          <Markdown>{message.content}</Markdown>
        ) : (
          message.status === "streaming" && !message.team && <p className="muted"><span className="spinner" /> Thinking…</p>
        )}
        <Notice meta={message.meta} error={message.error} />
        {message.meta?.sources?.length > 0 && (
          <details className="sources">
            <summary>Documents loaded for this answer ({message.meta.sources.length})</summary>
            <ul>{message.meta.sources.map((s) => <li key={s}><code>{s}</code></li>)}</ul>
          </details>
        )}
        <Usage meta={message.meta} />
      </div>
    </div>
  );
}

function PasscodeDialog({ onSave, onCancel }) {
  const [value, setValue] = useState(getPasscode());
  return (
    <div className="overlay" role="dialog" aria-modal="true">
      <form className="dialog" onSubmit={(e) => { e.preventDefault(); onSave(value.trim()); }}>
        <h2>Passcode required</h2>
        <p>This deployment is protected with an <code>APP_PASSCODE</code>. Enter it to talk to the experts. It is kept in this browser only.</p>
        <input autoFocus type="password" value={value} onChange={(e) => setValue(e.target.value)} placeholder="Passcode" />
        <div className="dialog-actions">
          <button type="button" className="ghost-btn" onClick={onCancel}>Cancel</button>
          <button type="submit" className="primary-btn" disabled={!value.trim()}>Save and retry</button>
        </div>
      </form>
    </div>
  );
}

export default function App() {
  const [selected, setSelected] = useState(TEAM);
  const [threads, setThreads] = useState(loadThreads);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(null); // thread key with a request in flight
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [askPasscode, setAskPasscode] = useState(null); // the question to retry after a passcode
  const abortRef = useRef(null);
  const endRef = useRef(null);
  const thread = threads[selected] ?? [];
  const team = selected === TEAM;
  const speaker = team ? ORCHESTRATOR : BY_NAME[selected];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(threads));
    } catch { /* storage full: keep going in memory */ }
  }, [threads]);
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" }); // braces: newer browsers return a Promise here
  }, [thread.length, selected]);

  const updateMessage = (key, id, fn) =>
    setThreads((prev) => ({ ...prev, [key]: (prev[key] ?? []).map((m) => (m.id === id ? fn(m) : m)) }));
  const updateTeam = (key, id, fn) => updateMessage(key, id, (m) => ({ ...m, team: fn(m.team) }));
  const updateExpert = (key, id, index, patch) =>
    updateTeam(key, id, (t) => ({ ...t, experts: t.experts.map((e, i) => (i === index ? { ...e, ...patch } : e)) }));

  function selectAgent(key) {
    setSelected(key);
    setSidebarOpen(false);
  }

  async function send(question) {
    const text = (question ?? input).trim();
    if (!text || busy) return;
    const key = selected;
    const history = historyOf(threads[key] ?? []);
    const userMsg = { id: newId(), role: "user", content: text };
    const reply = { id: newId(), role: "assistant", content: "", status: "streaming", ...(key === TEAM ? { team: { phase: "planning", framing: "", experts: [] } } : {}) };
    setThreads((prev) => ({ ...prev, [key]: [...(prev[key] ?? []), userMsg, reply] }));
    setInput("");
    setBusy(key);
    const controller = new AbortController();
    abortRef.current = controller;
    const signal = controller.signal;

    try {
      if (key !== TEAM) {
        const { text: answer, done } = await chat(key, [...history, { role: "user", content: text }], {
          signal,
          onStart: (e) => updateMessage(key, reply.id, (m) => ({ ...m, meta: { sources: e.sources } })),
          onText: (t) => updateMessage(key, reply.id, (m) => ({ ...m, content: t })),
        });
        updateMessage(key, reply.id, (m) => ({ ...m, content: answer, status: "done", meta: { ...m.meta, ...done } }));
        return;
      }

      // Ask the whole team: 1) the orchestrator plans, 2) experts run in parallel, 3) the orchestrator merges.
      const plan = await planTeam(text, history, signal);
      const experts = plan.experts.map((e) => ({ ...e, answer: "", status: "streaming" }));
      updateTeam(key, reply.id, (t) => ({ ...t, phase: "experts", framing: plan.framing, experts }));

      const results = await Promise.allSettled(
        experts.map((e, i) =>
          runExpert(e.agent, e.question, {
            signal,
            onText: (t) => updateExpert(key, reply.id, i, { answer: t }),
          }).then(
            ({ text: answer, done }) => {
              updateExpert(key, reply.id, i, { answer, status: "done", meta: done });
              return answer;
            },
            (err) => {
              if (err.name === "AbortError") throw err;
              updateExpert(key, reply.id, i, { status: "error", error: err.message, answer: err.partialText ?? "" });
              throw err;
            },
          ),
        ),
      );
      if (signal.aborted) throw new DOMException("Stopped", "AbortError");
      const passcodeFailure = results.find((r) => r.status === "rejected" && r.reason instanceof PasscodeError);
      if (passcodeFailure) throw passcodeFailure.reason;
      const answers = experts.map((e, i) => ({
        agent: e.agent,
        question: e.question,
        answer: results[i].status === "fulfilled" ? results[i].value : (results[i].reason?.partialText ?? ""),
      }));
      if (!answers.some((a) => a.answer.trim())) throw new Error("None of the experts returned an answer, so there is nothing to merge.");

      updateTeam(key, reply.id, (t) => ({ ...t, phase: "synthesizing" }));
      const { text: merged, done } = await synthesize(
        { question: text, history, framing: plan.framing, answers },
        { signal, onText: (t) => updateMessage(key, reply.id, (m) => ({ ...m, content: t })) },
      );
      updateMessage(key, reply.id, (m) => ({ ...m, content: merged, status: "done", meta: done, team: { ...m.team, phase: "done" } }));
    } catch (err) {
      if (err instanceof PasscodeError) {
        // Drop the failed exchange and ask for the passcode; the question is retried after.
        setThreads((prev) => ({ ...prev, [key]: (prev[key] ?? []).filter((m) => m.id !== userMsg.id && m.id !== reply.id) }));
        setAskPasscode(text);
        return;
      }
      const stopped = err.name === "AbortError";
      updateMessage(key, reply.id, (m) => ({
        ...m,
        content: m.content || err.partialText || "",
        status: "error",
        error: stopped ? "Stopped." : err.message,
        team: m.team ? { ...m.team, phase: "error", experts: m.team.experts.map((e) => (e.status === "streaming" ? { ...e, status: "error" } : e)) } : undefined,
      }));
    } finally {
      setBusy(null);
      abortRef.current = null;
    }
  }

  const examples = team
    ? TEAM_EXAMPLES
    : [`What should I ask you first, ${speaker.firstName}?`, `In two minutes: what are the biggest risks in your area for our Miami café?`];

  return (
    <div className="app">
      <Sidebar selected={selected} onSelect={selectAgent} open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      {sidebarOpen && <div className="scrim" onClick={() => setSidebarOpen(false)} />}
      <main className="chat">
        <ChatHeader
          selected={selected}
          onMenu={() => setSidebarOpen(true)}
          canReset={thread.length > 0 && busy !== selected}
          onNewChat={() => setThreads((prev) => ({ ...prev, [selected]: [] }))}
        />
        <div className="messages">
          {thread.length === 0 && (
            <div className="welcome">
              <Avatar agent={speaker} team={team} size={64} />
              <h2>{team ? "Ask the whole team" : `Ask ${speaker.firstName}`}</h2>
              <p className="muted">{team ? "One question, the right experts, one combined answer." : speaker.description}</p>
              <div className="examples">
                {examples.map((ex) => (
                  <button key={ex} className="example" onClick={() => send(ex)} disabled={!!busy}>{ex}</button>
                ))}
              </div>
            </div>
          )}
          {thread.map((m) => <Message key={m.id} message={m} speaker={speaker} team={team} />)}
          <div ref={endRef} />
        </div>
        <form className="composer" onSubmit={(e) => { e.preventDefault(); send(); }}>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send();
              }
            }}
            placeholder={team ? "Ask the whole team…" : `Message ${speaker.firstName}…`}
            rows={2}
          />
          {busy ? (
            <button type="button" className="primary-btn stop" onClick={() => abortRef.current?.abort()}>Stop</button>
          ) : (
            <button type="submit" className="primary-btn" disabled={!input.trim()}>Send</button>
          )}
        </form>
        <p className="disclaimer">
          Research-based advice, not legal, tax, insurance or permitting advice. Confirm with a licensed Florida professional. Don’t paste passwords, account numbers or other secrets.
        </p>
      </main>
      {askPasscode !== null && (
        <PasscodeDialog
          onCancel={() => { setInput(askPasscode); setAskPasscode(null); }}
          onSave={(value) => { setPasscode(value); const q = askPasscode; setAskPasscode(null); setTimeout(() => send(q), 0); }}
        />
      )}
    </div>
  );
}
