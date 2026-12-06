# Experts21 web app

A React web app to talk to the Miami coffee shop expert team:
- **Sidebar.** All 25 agents, grouped by domain, with each one's name, title, voice (personality) and model (Opus, Sonnet or Haiku). Hover over an agent to see its working style.
- **Chat window.** Each agent has its own conversation. Conversations are saved in your browser.
- **Ask the whole team.** Max, the orchestrator, picks the experts. They answer in parallel, and Max merges their answers into one. You can open each expert's card to read their full answer.

Agents, skills, knowledge folders and research are read from this repo **at build time** (`.claude/agents/`, `.claude/skills/`, `knowledge/`, `docs/`). To change the team or add a client document, commit it and Netlify rebuilds the app.

**Your API key never reaches the browser.** Every Claude API call runs in a Netlify Function, which reads the key from the `ANTHROPIC_API_KEY` environment variable on Netlify. The build fails if an API key, a system prompt or a knowledge document ends up in the browser bundle (`scripts/check-bundle.mjs`).

---

## Deploy to Netlify (step by step)

You need a Netlify account, the GitHub repo `fcardenasfor/experts21`, and an Anthropic API key. To get a key, open the Claude Console, go to **API keys**, and click **Create key**.

1. **Import the repo.**
   1. In Netlify, go to **Add new project** (also labelled **Add new site**) → **Import an existing project** → **GitHub**.
   2. Pick `fcardenasfor/experts21`.
2. **Leave the build settings as they are.**
   - Netlify reads `netlify.toml` at the repo root, which sets:
     - base `web`
     - build command `npm run build`
     - publish `dist`
     - functions `netlify/functions`
     - Node 22
   - Don't type anything into these fields. If Netlify has pre-filled them, clear them.
   - Branch to deploy: `main`.
3. **Add your API key before the first deploy.**
   1. On the same screen, click **Add environment variables** (or after import: **Site configuration → Environment variables → Add a variable**).
   2. Set Key `ANTHROPIC_API_KEY` to your key as the Value.
   3. Mark it as a secret if Netlify offers that option.
   4. Scope it to **Functions** (or All scopes).
4. **Strongly recommended: add a passcode.**
   - Add a second variable `APP_PASSCODE` with a passphrase of your choice.
   - Without it, anyone who finds your site URL can run up charges on your API key.
   - With it, the app asks for the passcode once and keeps it in that browser.
5. **Click Deploy.**
   - The build log should show `Loaded 25 agents, 39 skills` and then `Bundle check passed`.
   - Under **Functions** it should list `chat`, `team-plan` and `team-synthesize`.
6. **Open the site URL.**
   1. Pick an agent, or **Ask the whole team**.
   2. Ask a question.
7. **If you added or changed variables after a deploy**, redeploy from **Deploys → Trigger deploy → Deploy site**. Functions read variables only when they're deployed.

Every push to `main` redeploys. That includes changes to agents, skills, `knowledge/` or `docs/`, not only changes under `web/`.

### Optional settings (environment variables)
| Variable | Default | What it does |
|---|---|---|
| `ANTHROPIC_API_KEY` | none (required) | Anthropic API key, used only inside the functions |
| `APP_PASSCODE` | unset (open) | Shared passcode the browser must send with every request |
| `EFFORT_CHAT` | `medium` | Reasoning effort when you chat with one expert |
| `EFFORT_TEAM_PLAN` | `low` | Max choosing the experts |
| `EFFORT_TEAM_EXPERT` | `low` | Each expert's answer in team mode |
| `EFFORT_TEAM_SYNTHESIS` | `medium` | Max merging the answers |

Effort values: `low`, `medium`, `high`, `xhigh`, `max`. Higher effort means deeper answers, but they take longer and cost more, and they can run into Netlify's function time limit (see below).

---

## Run it on your computer

```bash
cd web
```

```bash
npm install
```

```bash
export ANTHROPIC_API_KEY=your-key-here
```

From the **repo root** (so `netlify.toml` is found), start Netlify's local dev server. It runs the functions and the Vite app together:

```bash
cd .. && npx netlify-cli dev
```

Open http://localhost:8888. Running `npm run dev` (Vite alone) shows the UI, but `/api/*` returns 404 because no functions are running.

Check the build without deploying:

```bash
cd web && npm run build
```

---

## How it works

```
browser (React, web/src)                      Netlify Functions (web/netlify/functions)
  ├─ chat with one agent  ── POST /api/chat ──────────▶ that agent's system prompt + model ─▶ Claude API (streamed)
  └─ Ask the whole team
       1. POST /api/team/plan ─────────▶ Max (orchestrator) returns JSON: framing + 1–5 experts with briefs
       2. POST /api/chat × N (parallel) ─▶ each expert answers its brief (streamed)
       3. POST /api/team/synthesize ────▶ Max cross-checks and merges into one answer (streamed)
```

- **Build time.** `scripts/build-agents.mjs` reads every `.claude/agents/*.md` and builds the agent's full system prompt:
  - the agent file
  - its preloaded skills (`skills:`), inlined the same way Claude Code preloads them
  - the text files in `knowledge/<agent>/`
  - `docs/README.md` and the `docs/0N-*.md` research the agent's prompt points to

  It writes two generated files, both gitignored:
  - `src/generated/agents.json`: public. Names, titles, personalities, models and descriptions only.
  - `netlify/lib/agents.server.generated.mjs`: private, bundled into the functions only.
- **Models.** Each agent's `model:` maps to the current model of that family:
  - `opus` → `claude-opus-5-5`
  - `sonnet` → `claude-sonnet-5-5`
  - `haiku` → `claude-haiku-5-5`

  Opus and Sonnet requests turn on the API's server-side refusal fallback. If the model declines a request, the API retries it on a fallback model.
- **Prompt caching.** Each agent's system prompt is marked for caching, so follow-up questions to the same agent within a few minutes cost less.
- **Differences from Claude Code.** The web agents have **no tools**: no web search, file access or subagents. They answer from their prompt, their knowledge folder and the research docs, and they label figures that need a current source as **verify**. Team mode runs the experts in parallel with no follow-up round between them. For web research, saving deliverables or multi-round orchestration, use Claude Code (`claude --agent orchestrator`, see `docs/how-to-talk-to-your-experts.md`).
- **Knowledge folders.** Only text files (`.md`, `.txt`, `.csv`, `.json`, `.yaml` and files without an extension) are inlined. A PDF or spreadsheet is listed but not read. Export the figures you need to a text file. Never put secrets or personal records in `knowledge/` (see `knowledge/README.md`). Their contents are sent to the Anthropic API with every question to that agent.

### Function time limits
Netlify ends a function after a time limit.
- Netlify documents a **60-second** execution limit for streaming functions ([Netlify Functions API docs](https://docs.netlify.com/build/functions/api)).
- Some users report streams cut off at **30 seconds** ([forum report](https://answers.netlify.com/t/streaming-function-hard-terminated-at-exactly-30s-instead-of-documented-60s/172286)).
- Older, non-streaming functions had a 10–26 second limit ([support guide](https://answers.netlify.com/t/support-guide-why-is-my-function-taking-long-or-timing-out/71689)).

The app is built around these limits:
- Every answer **streams**, so text starts arriving within seconds.
- Team mode is **three short steps** (plan, parallel experts, merge) run by your browser, not one long function call.
- Answers are capped at 6,000–8,000 output tokens.
- Effort defaults to `low` or `medium`.

If an answer stops early, the partial text stays on screen with a "cut off" note. To avoid that, ask a narrower question, type "continue", or lower the effort settings.

## Files
| Path | Purpose |
|---|---|
| `scripts/build-agents.mjs` | Build-time loader for agents, skills, knowledge and docs |
| `scripts/check-bundle.mjs` | Fails the build if a key, prompt or knowledge text is in `dist/` |
| `netlify/functions/chat.mjs` | `/api/chat`: one agent, streamed |
| `netlify/functions/team-plan.mjs` | `/api/team/plan`: Max picks the experts (JSON) |
| `netlify/functions/team-synthesize.mjs` | `/api/team/synthesize`: Max merges the answers, streamed |
| `netlify/lib/claude.mjs` | Shared server code: API client, passcode, validation, streaming |
| `src/App.jsx`, `src/api.js`, `src/styles.css` | The React UI and its client for `/api/*` |
| `../netlify.toml` | Netlify build settings (repo root) |

## Troubleshooting
- **"ANTHROPIC_API_KEY is not set"**: add the variable in Netlify, then redeploy.
- **"The Anthropic API rejected the key"**: check the key's value and that the key is still active.
- **"API not found"** locally: use `npx netlify-cli dev` from the repo root, not `npm run dev`.
- **The passcode dialog keeps appearing**: the value must match `APP_PASSCODE` exactly. Redeploy after you change it.
- **An agent is missing or out of date**: run `python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py`, push, and check that the deploy log shows the right agent count.
