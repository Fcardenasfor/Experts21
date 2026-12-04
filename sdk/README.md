# Ask Nadia with the Claude Agent SDK

`ask-nadia.mjs` is a small Node.js script that uses the [Claude Agent SDK](https://code.claude.com/docs/en/agent-sdk/overview) to ask **Nadia**, the team's accounting-tax-advisor, a question from the command line, and prints her answer.

What it loads, all from this repository:
| From | What |
|---|---|
| `.claude/agents/accounting-tax-advisor.md` | Nadia's description, system prompt (personality, instructions, guardrails), model (`opus`) and tools |
| `.claude/skills/<skill>/SKILL.md` | Her 7 skills, preloaded into her system prompt exactly as Claude Code does for a subagent |
| `knowledge/accounting-tax-advisor/` | Her client documents: text files are included in the prompt; PDFs and other large or binary files are listed for her to open with the Read tool |
| `CLAUDE.md` | The team's shared rules (via `settingSources: ["project"]`) |

Nadia runs as the session's main agent (the SDK `agent` option, equivalent to `claude --agent accounting-tax-advisor`). For a one-shot question she is limited to read-only tools plus web research: `Read, Grep, Glob, WebSearch, WebFetch, Skill`. She can't edit files or run commands, and any other tool is denied (`permissionMode: "dontAsk"`).

## Requirements
- Node.js 18.14 or later (`node --version`)
- An Anthropic API key from the [Claude Console](https://platform.claude.com/)

## Install
From the repository root:
```bash
cd sdk
```
```bash
npm install
```

## Set your API key
macOS / Linux (current terminal only):
```bash
export ANTHROPIC_API_KEY="your-api-key"
```
Windows PowerShell:
```powershell
$env:ANTHROPIC_API_KEY = "your-api-key"
```
Never commit the key or paste it into a file in this repository.

## Run
```bash
node ask-nadia.mjs "What are the main tax and accounting considerations for the Wynwood cafe, and what should we verify first?"
```
The answer prints to the terminal in her standard format, ending with the documents she used.

Options:
| Flag | What it does |
|---|---|
| `--verbose` | Also print the tools she calls and the run cost (to stderr) |
| `--model=sonnet` | Override her model (`opus`, `sonnet` or `haiku`) for a cheaper or faster run |
| `--dry-run` | Show what would be loaded (agent, model, tools, skills, knowledge files). No SDK session, no API call |
| `--check-load` | Start a real SDK session, confirm it loaded Nadia, her tools and all her skills, then stop **before any model call** |

npm shortcuts:
```bash
npm run check
```
```bash
npm run ask -- "How much sales tax will we collect each month?"
```

## Add documents for Nadia
Put files in `knowledge/accounting-tax-advisor/` (see that folder's README for what belongs there). The next run picks them up automatically. Don't store secrets, SSNs, or bank or card numbers there.

## Cost
Nadia runs on Opus. A typical answer with a few web lookups costs noticeably more than on Sonnet. Use `--model=sonnet` for quick questions and `--verbose` to see the cost of each run.

## Troubleshooting
- **`Warning: ANTHROPIC_API_KEY is not set`:** set the key as shown above, in the same terminal you run the script from.
- **The run seems to hang:** the SDK retries network errors. Check your internet connection, and any proxy or `ANTHROPIC_BASE_URL` setting.
- **Check the setup without spending anything:** run `npm run check` or `node ask-nadia.mjs --check-load "test"`.
