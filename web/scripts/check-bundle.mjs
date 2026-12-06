#!/usr/bin/env node
// Post-build safety check: fails the build if anything server-only leaked into the browser bundle.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { AGENTS } from "../netlify/lib/agents.server.generated.mjs";

const DIST = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "dist");
const files = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? files(path.join(dir, e.name)) : [path.join(dir, e.name)]);
const bundle = files(DIST).map((f) => readFileSync(f, "utf8")).join("\n");

const problems = [];
if (/sk-ant-[A-Za-z0-9_-]{10,}/.test(bundle)) problems.push("something that looks like an Anthropic API key");
if (bundle.includes("ANTHROPIC_API_KEY")) problems.push("the ANTHROPIC_API_KEY variable name (server code in the bundle?)");
for (const marker of ["# Preloaded skills", "# Running in the Experts21 web app", "<document path="]) {
  if (bundle.includes(marker)) problems.push(`server-only prompt text: "${marker}"`);
}
for (const agent of Object.values(AGENTS)) {
  // A distinctive line from deep inside each system prompt must not appear in the bundle.
  const probe = agent.systemPrompt.split("\n").find((l) => l.length > 80 && l.includes("Your name is"));
  if (probe && bundle.includes(probe)) problems.push(`the system prompt of ${agent.name}`);
}
if (problems.length) {
  console.error("BUNDLE CHECK FAILED. dist/ contains:\n - " + problems.join("\n - "));
  process.exit(1);
}
console.log(`Bundle check passed: no API key, system prompts or knowledge documents in dist/ (${Object.keys(AGENTS).length} agents checked).`);
