// Shared server-side helpers for the Netlify Functions. Runs only on Netlify, never in the browser.
// The Anthropic API key is read from the ANTHROPIC_API_KEY environment variable set in Netlify.

import Anthropic from "@anthropic-ai/sdk";
import { timingSafeEqual } from "node:crypto";
import { AGENTS } from "./agents.server.generated.mjs";

export { AGENTS };

const LIMITS = { messages: 40, charsPerMessage: 20_000, totalChars: 200_000 };
const EFFORTS = new Set(["low", "medium", "high", "xhigh", "max"]);

// Effort trades depth for speed. Netlify ends a function after a time limit, so the defaults are modest.
// Override per deployment with these environment variables.
export function effortFor(kind) {
  const env = { chat: "EFFORT_CHAT", expert: "EFFORT_TEAM_EXPERT", plan: "EFFORT_TEAM_PLAN", synth: "EFFORT_TEAM_SYNTHESIS" }[kind];
  const fallback = { chat: "medium", expert: "low", plan: "low", synth: "medium" }[kind];
  const value = (process.env[env] || "").trim().toLowerCase();
  return EFFORTS.has(value) ? value : fallback;
}

let client;
export function getClient() {
  if (!process.env.ANTHROPIC_API_KEY) {
    throw new HttpError(500, "ANTHROPIC_API_KEY is not set. Add it in Netlify: Site configuration > Environment variables, then redeploy.");
  }
  client ??= new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY, maxRetries: 1 });
  return client;
}

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function json(status, body) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });
}

// Optional shared passcode. If APP_PASSCODE is set in Netlify, every request must send it in the
// x-app-passcode header. Without it, anyone who finds the site URL can spend your API credits.
export function checkPasscode(req) {
  const expected = process.env.APP_PASSCODE;
  if (!expected) return;
  const given = req.headers.get("x-app-passcode") ?? "";
  const a = Buffer.from(given);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) throw new HttpError(401, "Passcode required or incorrect.");
}

export async function readBody(req) {
  if (req.method !== "POST") throw new HttpError(405, "Use POST.");
  try {
    return await req.json();
  } catch {
    throw new HttpError(400, "Body must be JSON.");
  }
}

export function getAgent(name) {
  const agent = typeof name === "string" && Object.hasOwn(AGENTS, name) ? AGENTS[name] : null;
  if (!agent) throw new HttpError(400, `Unknown agent "${name}".`);
  return agent;
}

export function cleanText(value, label, max = LIMITS.charsPerMessage) {
  if (typeof value !== "string" || !value.trim()) throw new HttpError(400, `${label} must be non-empty text.`);
  if (value.length > max) throw new HttpError(413, `${label} is too long (max ${max.toLocaleString()} characters).`);
  return value;
}

// A conversation from the browser: alternating user/assistant text turns, starting and ending with user.
export function cleanMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0) throw new HttpError(400, "messages must be a non-empty array.");
  const recent = messages.slice(-LIMITS.messages);
  if (recent[0]?.role !== "user") recent.shift();
  let total = 0;
  const out = recent.map((m, i) => {
    const role = i % 2 === 0 ? "user" : "assistant";
    if (m?.role !== role) throw new HttpError(400, "messages must alternate user and assistant, starting with user.");
    const content = cleanText(m.content, `Message ${i + 1}`);
    total += content.length;
    return { role, content };
  });
  if (out.length === 0 || out.at(-1).role !== "user") throw new HttpError(400, "The last message must be from the user.");
  if (total > LIMITS.totalChars) throw new HttpError(413, "Conversation is too long. Start a new chat.");
  return out;
}

// Request body shared by every call: the agent's full system prompt (cached), its model, effort,
// and a server-side refusal fallback on the models that support one.
export function requestFor(agent, messages, { effort, maxTokens = 8000 } = {}) {
  const params = {
    model: agent.model,
    max_tokens: maxTokens,
    system: [{ type: "text", text: agent.systemPrompt, cache_control: { type: "ephemeral" } }],
    messages,
    output_config: { effort },
  };
  if (agent.modelAlias === "opus" || agent.modelAlias === "sonnet") {
    params.betas = ["server-side-fallback-2026-07-01"];
    params.fallbacks = "default";
  }
  return params;
}

export function describeError(err) {
  if (err instanceof HttpError) return { status: err.status, message: err.message };
  if (err instanceof Anthropic.AuthenticationError) return { status: 502, message: "The Anthropic API rejected the key. Check ANTHROPIC_API_KEY in Netlify." };
  if (err instanceof Anthropic.PermissionDeniedError) return { status: 502, message: "This API key cannot use the requested model." };
  if (err instanceof Anthropic.RateLimitError) return { status: 429, message: "Rate limited by the Anthropic API. Wait a moment and try again." };
  if (err instanceof Anthropic.BadRequestError) return { status: 502, message: `The Anthropic API rejected the request: ${err.message}` };
  if (err instanceof Anthropic.APIStatusError) return { status: 502, message: `Anthropic API error (${err.status}). Try again.` };
  if (err instanceof Anthropic.APIConnectionError) return { status: 502, message: "Could not reach the Anthropic API. Try again." };
  return { status: 500, message: "Unexpected server error." };
}

// Streams a Claude answer to the browser as newline-delimited JSON events:
//   {"t":"text","v":"..."}   answer text as it is written
//   {"t":"ping"}             keep-alive while the model is thinking
//   {"t":"done", ...}        stop reason, model that answered, token usage
//   {"t":"error","message"}  something went wrong after the stream started
export function streamAnswer(params, meta = {}) {
  const anthropic = getClient(); // throws before the stream starts if the key is missing
  const encoder = new TextEncoder();
  let upstream;
  const body = new ReadableStream({
    async start(controller) {
      const send = (event) => controller.enqueue(encoder.encode(JSON.stringify(event) + "\n"));
      const ping = setInterval(() => send({ t: "ping" }), 5000);
      try {
        send({ t: "start", ...meta });
        upstream = anthropic.beta.messages.stream(params);
        for await (const event of upstream) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            send({ t: "text", v: event.delta.text });
          }
        }
        const final = await upstream.finalMessage();
        send({
          t: "done",
          stopReason: final.stop_reason,
          refusal: final.stop_reason === "refusal" ? (final.stop_details?.explanation ?? "The model declined this request.") : null,
          model: final.model,
          usage: {
            input: final.usage?.input_tokens ?? 0,
            cacheRead: final.usage?.cache_read_input_tokens ?? 0,
            cacheWrite: final.usage?.cache_creation_input_tokens ?? 0,
            output: final.usage?.output_tokens ?? 0,
          },
        });
      } catch (err) {
        console.error("stream error:", err?.status ?? "", err?.message ?? err);
        send({ t: "error", message: describeError(err).message });
      } finally {
        clearInterval(ping);
        controller.close();
      }
    },
    cancel() {
      upstream?.abort();
    },
  });
  return new Response(body, {
    headers: {
      "content-type": "application/x-ndjson; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff",
    },
  });
}

export async function handle(req, fn) {
  try {
    checkPasscode(req);
    return await fn();
  } catch (err) {
    if (!(err instanceof HttpError)) console.error("request error:", err?.status ?? "", err?.message ?? err);
    const { status, message } = describeError(err);
    return json(status, { error: message });
  }
}
