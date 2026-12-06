// Browser-side API client. It only talks to this site's own Netlify Functions (/api/*).
// It never sees the Anthropic API key: that stays in the Netlify environment.

const PASSCODE_KEY = "experts21.passcode";

export class PasscodeError extends Error {}

export const getPasscode = () => localStorage.getItem(PASSCODE_KEY) ?? "";
export const setPasscode = (value) =>
  value ? localStorage.setItem(PASSCODE_KEY, value) : localStorage.removeItem(PASSCODE_KEY);

async function post(url, body, signal) {
  const headers = { "content-type": "application/json" };
  const passcode = getPasscode();
  if (passcode) headers["x-app-passcode"] = passcode;
  let res;
  try {
    res = await fetch(url, { method: "POST", headers, body: JSON.stringify(body), signal });
  } catch (err) {
    if (err.name === "AbortError") throw err;
    throw new Error("Could not reach the server. Are you running `netlify dev` (locally) or the deployed site?");
  }
  if (res.status === 401) throw new PasscodeError("This site needs a passcode.");
  if (!res.ok) {
    let message = `Server error ${res.status}.`;
    try {
      message = (await res.json()).error ?? message;
    } catch {
      if (res.status === 404) message = "API not found. Run the app with `netlify dev`, not `vite`, so the functions are available.";
      if (res.status === 502 || res.status === 504) message = "The server function stopped before finishing (likely the Netlify time limit). Try a shorter question, or lower the effort setting.";
    }
    throw new Error(message);
  }
  return res;
}

// Reads a newline-delimited JSON stream and calls onEvent for each event.
async function readStream(res, onEvent) {
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let sawDone = false;
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    let nl;
    while ((nl = buffer.indexOf("\n")) >= 0) {
      const line = buffer.slice(0, nl).trim();
      buffer = buffer.slice(nl + 1);
      if (!line) continue;
      const event = JSON.parse(line);
      if (event.t === "error") throw new Error(event.message);
      if (event.t === "done") sawDone = true;
      onEvent(event);
    }
  }
  if (!sawDone) throw new Error("The answer was cut off: the server function stopped early (likely the Netlify time limit). The partial answer is shown.");
}

// Streams one answer. onText(fullTextSoFar) is called as text arrives. Resolves with { text, done }.
export async function streamAnswer(url, body, { onText, onStart, signal } = {}) {
  const res = await post(url, body, signal);
  let text = "";
  let done = null;
  try {
    await readStream(res, (event) => {
      if (event.t === "start") onStart?.(event);
      else if (event.t === "text") {
        text += event.v;
        onText?.(text);
      } else if (event.t === "done") done = event;
    });
  } catch (err) {
    err.partialText = text;
    throw err;
  }
  return { text, done };
}

export const chat = (agent, messages, opts) => streamAnswer("/api/chat", { agent, messages }, opts);
export const runExpert = (agent, brief, opts) => streamAnswer("/api/chat", { agent, mode: "team-expert", brief }, opts);
export const synthesize = (payload, opts) => streamAnswer("/api/team/synthesize", payload, opts);

export async function planTeam(question, history, signal) {
  const res = await post("/api/team/plan", { question, history }, signal);
  return res.json();
}
