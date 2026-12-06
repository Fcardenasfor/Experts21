// POST /api/chat  { agent, messages: [{role, content}, ...] }
// Talk to one expert. Also used by "Ask the whole team" to run each expert the orchestrator picked.
// Streams the answer back as NDJSON (see netlify/lib/claude.mjs).
import { handle, readBody, getAgent, cleanMessages, cleanText, requestFor, streamAnswer, effortFor } from "../lib/claude.mjs";

export default (req) =>
  handle(req, async () => {
    const body = await readBody(req);
    const agent = getAgent(body.agent);
    const team = body.mode === "team-expert";
    const messages = team
      ? [{ role: "user", content: cleanText(body.brief, "brief", 40_000) }]
      : cleanMessages(body.messages);
    const params = requestFor(agent, messages, {
      effort: effortFor(team ? "expert" : "chat"),
      maxTokens: team ? 6000 : 8000,
    });
    return streamAnswer(params, { agent: agent.name, sources: agent.sources });
  });

export const config = { path: "/api/chat" };
