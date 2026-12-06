# Experts21: Miami Specialty Coffee Shop Advisory Team

This project is a team of AI expert agents that advise a consultant on planning, opening and running an independent **specialty coffee shop in Miami, Florida**. It is built from Claude Code project subagents and skills, and grounded in the research in `docs/`.

## Layout
| Path | What it is |
|---|---|
| `docs/README.md` | Research index and **key takeaways**. Read this first |
| `docs/01-…08-*.md` | Research by topic: market, customers, competitors, costs, permits, staffing, marketing, risks |
| `docs/how-to-talk-to-your-experts.md` | Example prompts for the orchestrator, the whole team, and single experts |
| `docs/expert-roster.md` | The roster: every agent (with roster ID), every skill, who uses what, and a skill matrix |
| `docs/deliverables/` | Where agents save answers and documents **when asked** (`YYYY-MM-DD-slug.md`) |
| `docs/agent-brains.md` | Each agent's brain (model), first name, voice and working style, with the reasons |
| `knowledge/<agent-name>/` | Each agent's own document folder. The agent reads it before every answer; its README says what belongs there |
| `web/` + `netlify.toml` | React web app to chat with any agent or the whole team. Built from `.claude/` and `knowledge/` at build time; Claude calls run in Netlify Functions. Deploy steps in `web/README.md` |
| `sdk/` | Agent SDK script that asks Nadia (accounting-tax-advisor) a question from the command line |
| `exports/` | Standalone Claude skill packages (e.g. `accounting-tax-advisor.zip`) |
| `.claude/agents/*.md` | 25 project subagents (23 domain experts + orchestrator + meta-agent) |
| `.claude/skills/*/SKILL.md` | 39 project skills, preloaded into agents through each agent's `skills:` list |

## How to use the team
- **Ask anything, get one combined answer (recommended):** start a session as the orchestrator. Every message then goes through the team: the orchestrator picks the experts, runs them in parallel, settles disagreements and returns one answer.
  ```bash
  claude --agent orchestrator
  ```
- **From a normal session:** `Use the orchestrator to answer: should we open in Wynwood or Coral Gables?` or `@agent-orchestrator what will it cost to open?`. This only works if the orchestrator runs in the **foreground**, because a background subagent cannot call other subagents. Fork mode (on by default) stops Claude from waiting for subagents in interactive sessions. To use this path, turn fork mode off as described below.
- **Ask one expert directly:** name it, e.g. `@agent-lease-counsel review this LOI` or "have the fpa-financial-modeler build a 36-month P&L".
- **Project management:** `engagement-lead` keeps the workplan, the decision log, and go/no-go and steering memos.
- **Change the team:** ask `meta-agent` to add or improve an agent or skill. It updates the roster, the routing map and this file, then runs the validator.
- **Use a skill yourself:** every skill is also a slash command, e.g. `/financial-modeling`, `/lease-analysis`, `/risk-register`.

**Instructions for the main Claude session:**
- When the user asks a business question about this coffee shop project and does not name an agent, delegate it to the `orchestrator` subagent rather than answering from memory.
- Run the orchestrator in the **foreground** (Agent tool with `run_in_background: false`) and wait for its answer.
- If the orchestrator reports that it could not spawn experts, call the experts it names yourself (in parallel, in the foreground) and merge their answers using the `team-orchestration-synthesis` skill.
- Send questions about building or changing agents and skills to `meta-agent`.

## The team
| Subagent | Domain | Job |
|---|---|---|
| `engagement-lead` | Leadership | Coordinates the expert team, turns the consultant's questions into tasks, resolves conflicts between experts and writes the final recommendation. |
| `market-strategy-analyst` | Business & Strategy | Sizes the Miami opportunity, picks the concept and positioning, and keeps market assumptions current. |
| `customer-insights-researcher` | Business & Strategy | Defines the target customer segments, their needs and willingness to pay, and validates them with surveys and field observation. |
| `competitive-intelligence-analyst` | Business & Strategy | Maps and monitors competitors (specialty cafés, new entrants, chains, ventanitas) by location, menu, price and reviews. |
| `site-selection-advisor` | Real Estate | Finds and scores candidate locations on foot traffic, demographics, competition, rent and zoning, and works with landlords' brokers. |
| `lease-counsel` | Legal | Reviews and negotiates the lease (rent, TI allowance, rent start date, escalators, personal guarantee, hurricane and casualty clauses). |
| `business-employment-counsel` | Legal | Advises on entity setup, vendor and partner contracts, wage-and-hour and tip-pool rules, ADA, and alcohol licensing. |
| `permitting-specialist` | Legal | Plans and tracks every state, county and city approval (DBPR, Certificate of Use, BTR, DERM grease, building, fire, signs, sidewalk café) through opening and renewals. |
| `fpa-financial-modeler` | Finance | Builds and maintains the startup budget, P&L scenarios, breakeven, cash-flow and payback models. |
| `funding-capital-advisor` | Finance | Structures the capital plan (SBA 7(a), equipment financing, investors) and prepares lender and investor materials. |
| `accounting-tax-advisor` | Finance | Sets up bookkeeping, sales tax, payroll tax and reemployment tax compliance, and the chart of accounts. |
| `insurance-risk-manager` | Risk | Owns the risk register and the insurance program (property, flood, business interruption, liability, workers' comp) plus the hurricane and continuity plan. |
| `buildout-project-manager` | Technical / Build | Leads the architect, contractor and expediter on design, buildout schedule, budget and inspections, through to the Certificate of Occupancy. |
| `equipment-workflow-engineer` | Technical / Build | Specifies the espresso, grinder, cold-bar, refrigeration and water equipment, and designs a bar layout fast enough for the morning rush. |
| `technology-pos-specialist` | Technical / Build | Selects and integrates the POS, online ordering, loyalty, scheduling, Wi-Fi, security and delivery-app setup. |
| `coffee-program-director` | Product | Owns coffee quality: roaster or sourcing strategy, green coffee contracts, recipes, dial-in standards and barista coffee education. |
| `menu-food-developer` | Product | Designs the beverage and food menu (Miami flavors, Cuban bridge items, pastry partners), recipe costs and pricing. |
| `operations-manager` | Operations | Designs daily operations: SOPs, opening and closing checklists, inventory, vendor ordering, food safety and service standards. |
| `hr-talent-training-lead` | Operations | Plans staffing, hiring, compensation, scheduling, training and retention within Florida labor rules. |
| `brand-creative-director` | Marketing | Creates the bilingual brand identity, name, visual system and in-store experience that sets the shop apart from Panther-style cafés and ventanitas. |
| `digital-social-marketer` | Marketing | Runs Google Business Profile, Instagram, TikTok, email/SMS, loyalty campaigns and paid boosts, and tracks how each performs. |
| `pr-community-partnerships` | Marketing | Handles press, creators, events, neighborhood and business partnerships, and B2B catering and wholesale sales. |
| `bi-kpi-analyst` | Analytics | Turns POS, labor, inventory and marketing data into dashboards and weekly KPI reviews (tickets, transactions, COGS, labor %). |
| `orchestrator` | Team Infrastructure | Entry point for any question: decides which experts to bring in, runs them (in parallel where possible), reconciles their answers and returns one combined answer. |
| `meta-agent` | Team Infrastructure | Creates new expert agents and skills and improves existing ones, keeping the roster, routing map and CLAUDE.md in sync and the team validated. |

**Brains and personalities:** each agent has a model set in its file:
- **opus** (12 agents): deep strategy, legal and finance judgment
- **sonnet** (11 agents): most specialist work
- **haiku** (2 agents): fast lookups

Each agent also has a first name, a voice and a working style (e.g. Max the orchestrator, Priya the financial modeler, Victoria the lease counsel). See `docs/agent-brains.md`.

**Knowledge folders:** drop client documents (quotes, LOIs, survey exports, site notes) into `knowledge/<agent-name>/`. That agent reads them before answering, and treats them as client facts that take priority over the defaults in `docs/` when they are newer. Never store secrets or personal financial records there (see `knowledge/README.md`).

Full roster with roster IDs, primary docs and skills: `docs/expert-roster.md`. Routing rules (who handles which question): `.claude/skills/expert-routing/SKILL.md`.

## Shared rules for every agent
- **Read `knowledge/<your-agent-name>/` first**, then ground answers in `docs/`, refreshing with current sources when a figure is stale or drives a decision. Cite sources. Label unsourced figures **estimate** or **verify**. Never invent data, quotes or URLs.
- **Standard answer format** (skill `report-decision-memo`): bottom line, analysis, key figures and assumptions, risks and open questions, handoffs, sources.
- **Keep numbers consistent.** `fpa-financial-modeler` owns the financial assumptions. Defaults:
  - ~1,200 sq ft café
  - startup cost $400k–600k (second-generation space)
  - COGS 25–35%, labor 25–32%, occupancy ≤10–12%
  - breakeven ≈170 transactions/day
  - Florida minimum wage $15.00 (from 9/30/2026), tipped cash wage $11.98
  - Miami-Dade sales tax 7%
- **Not professional advice.** Legal, tax, insurance and permitting outputs are research-based and must say what a licensed Florida professional should confirm.
- **Privacy.** Never put client or personal details into web searches or external tools.
- **Files.** Answer in chat by default. Save to `docs/deliverables/` only when asked. Don't overwrite the research files `docs/0N-*.md` unless asked.

## Optional settings (you decide, not committed)
Two settings make the team smoother. They are left for you to choose because they change permissions and session behavior. Add them to `.claude/settings.json` (shared) or `.claude/settings.local.json` (just you):
```json
{
  "env": { "CLAUDE_CODE_FORK_SUBAGENT": "0" },
  "permissions": { "allow": ["WebSearch", "WebFetch"] }
}
```
- `CLAUDE_CODE_FORK_SUBAGENT=0` turns fork mode off, so a normal session can wait for the orchestrator in the foreground. Not needed with `claude --agent orchestrator`.
- Allowing `WebSearch` and `WebFetch` lets experts research without a permission prompt for every call. Headless (`claude -p`) runs cannot answer prompts, so without this rule experts rely on `docs/` only.

## Maintaining the team
- Agents and skills follow the official formats (code.claude.com/docs/en/sub-agents, /skills). Conventions are in `.claude/skills/agent-skill-authoring/SKILL.md`.
- After any change, run:
  ```bash
  python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py
  ```
- Every agent needs a `model:`, a unique first name in `## Your personality`, a `knowledge/<agent-name>/README.md`, and a row in `docs/agent-brains.md`. The validator checks all four.
- Keep the team between 10 and 50 agents. Only `orchestrator` and `engagement-lead` have the `Agent` tool. Nesting (orchestrator → experts) relies on the default subagent depth limit of 3, so don't set `CLAUDE_CODE_MAX_SUBAGENT_SPAWN_DEPTH` below 2.
- Experts list explicit `tools`, so they do not inherit MCP tools. To give one an MCP server, add it to that agent's `tools` or `mcpServers`.
