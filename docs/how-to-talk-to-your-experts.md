# How to Talk to Your Experts

A quick guide to asking the Miami coffee shop advisory team questions. There are three ways in:

| You want… | Use | Who answers |
|---|---|---|
| One combined answer from several experts | **The orchestrator** | `orchestrator` picks the experts, runs them in parallel, reconciles them, and returns one answer |
| A specialist's view on one topic | **One expert directly** | The expert you name |
| Every question in a session to go through the team | **Orchestrator session** | `orchestrator`, for every message |

The full list of experts and what each one does is in [`CLAUDE.md`](../CLAUDE.md) and [`expert-roster.md`](expert-roster.md).

---

## 1. Ask the whole team (orchestrator session, recommended)

Start Claude Code as the orchestrator. Every message you send then goes to the team, and you get one combined answer back.

```bash
claude --agent orchestrator
```

Then just type your question:

```
What would it realistically cost to open a 1,200 sq ft café in Coral Gables, and how long until it pays back?
```

For a one-off question without an interactive session:

```bash
claude -p --agent orchestrator "What are the five decisions we need to make in the next 30 days, and who on the team owns each?"
```

**Why this is the recommended path:** in this mode the orchestrator is the main session, so it can always call the experts. When the orchestrator is called from a normal session, it may run in the background, and a background subagent can't call other subagents. See the "Optional settings" section of `CLAUDE.md` if you want to use the orchestrator from a normal session.

**Tips for good answers**
- **Give the facts you know:** neighborhood, size, budget, concept, opening date. The orchestrator passes them to every expert.
- **Say what you want back:** a number, a recommendation, a plan, a memo, or a table.
- **Ask for a file if you want one:** "save it to deliverables" writes `docs/deliverables/YYYY-MM-DD-slug.md`. Otherwise the answer stays in chat.
- **Follow up in the same session**, for example "Now redo it assuming $75/sq ft rent." The orchestrator keeps the context.

---

## 2. Ask the orchestrator from a normal session

If you are already in a regular Claude Code session, name the orchestrator or @-mention it:

```
Use the orchestrator to answer: should we open in Wynwood or Coral Gables?
```

```
@agent-orchestrator what will it cost to open, and how much of that can we finance?
```

If the orchestrator says it couldn't call the experts, the main session will run the experts it names and merge their answers (per `CLAUDE.md`). Or switch to `claude --agent orchestrator`.

---

## 3. Ask one specific expert

Use this when the question clearly belongs to one domain, or when you want an expert's unfiltered view. Name the agent in plain language, or @-mention it with `@agent-<name>`:

```
@agent-lease-counsel Here is the landlord's LOI for 2,000 sq ft in Brickell at $68/sq ft NNN with a 4% escalator. What should we push back on?
```

```
Have the fpa-financial-modeler build a 36-month P&L with conservative and base cases, using the defaults in docs/04.
```

```
@agent-permitting-specialist List every permit and license we need for a café in the City of Miami, in order, with realistic durations.
```

```
Ask the hr-talent-training-lead to draft a bilingual barista job post with a pay range that fits Florida's $15 minimum wage.
```

Each expert answers in the team's standard format: bottom line, analysis, key figures and assumptions, risks, handoffs and sources. The **Handoffs** section tells you which other experts to ask next. If several are listed, consider sending the question to the orchestrator instead.

To build or change the team itself, ask the meta-agent:

```
@agent-meta-agent Add a beverage-alcohol specialist for a coffee-by-day, wine-by-night concept, with the skills it needs.
```

---

## 4. Example prompts that bring several experts together

Each of these gives the orchestrator a question that crosses several domains. It brings in the experts shown, runs the independent ones in parallel, passes results along where one depends on another, and reconciles them into one answer.

### Prompt A: Go / no-go on a specific site
```
We're looking at a 1,300 sq ft second-generation café space in Coral Gables at $58/sq ft NNN plus about $16/sq ft CAM, with an existing grease trap. Should we take it? Give me a go/no-go with the conditions we'd need in the lease, the opening timeline, and what the P&L looks like in a conservative and a base case.
```
**Likely experts:** `site-selection-advisor` (site and trade area) → `lease-counsel` (terms to demand), `permitting-specialist` (approvals and timeline), `insurance-risk-manager` (flood zone, coverage) → `fpa-financial-modeler` (P&L, breakeven, payback), with the orchestrator settling the go/no-go.

### Prompt B: The "specialty Cuban" concept, end to end
```
We're leaning toward a "specialty Cuban" concept: a walk-up ventanita with specialty coladas and cortaditos, plus a seated café with pour-over and pastries. Pressure-test it: who's the customer, who are we up against, what's the menu and price list, and does the math work at our target of 250 transactions a day?
```
**Likely experts:** `customer-insights-researcher` (segments, willingness to pay), `competitive-intelligence-analyst` (ventanitas and specialty cafés), `menu-food-developer` and `coffee-program-director` (menu, recipes, costs) → `fpa-financial-modeler` (does it pencil out).

### Prompt C: Opening budget and how to fund it
```
Build our all-in opening budget for a 1,200 sq ft café in a raw shell space in Edgewater, including equipment and buildout. Then recommend how to fund it. We can put in $150k of our own money. Include monthly debt service and whether we'd meet a lender's coverage requirement.
```
**Likely experts:** `buildout-project-manager` (buildout cost and schedule), `equipment-workflow-engineer` (equipment list and prices), `fpa-financial-modeler` (budget, cash flow) → `funding-capital-advisor` (SBA 7(a) structure, DSCR), with `accounting-tax-advisor` on equipment depreciation if relevant.

### Prompt D: Launch plan for a November opening
```
We open the first week of November. Give me a 12-week pre-opening and launch plan: brand and name shortlist, social and press plan, hiring and training timeline, POS and loyalty setup, and how we use Art Basel week. Put it in one week-by-week table with an owner for each task, and save it to deliverables.
```
**Likely experts:** `brand-creative-director`, `digital-social-marketer`, `pr-community-partnerships` (launch), `hr-talent-training-lead` (hiring and training), `technology-pos-specialist` (POS, loyalty), with `engagement-lead` style planning folded into one timeline by the orchestrator.

### What a combined answer looks like
The orchestrator returns one answer in this shape:
- **Answer:** the bottom line
- **How we got there:** by theme, crediting experts in parentheses
- **Where the experts disagreed:** and how it was resolved
- **Risks and open decisions:** what only you can decide
- **Next steps**
- **Experts consulted**
- **Sources**

Figures are labelled as sourced, **estimate** or **verify**. Legal, tax, insurance and permitting points include what a licensed Florida professional should confirm.

---

## Feed your experts (knowledge folders)
Every agent reads its own folder, `knowledge/<agent-name>/`, before answering. Drop in the documents only you have, and the answers will use them:
- an LOI → `knowledge/lease-counsel/`
- contractor bids → `knowledge/buildout-project-manager/` and `knowledge/fpa-financial-modeler/`
- survey results → `knowledge/customer-insights-researcher/`

Each folder's README lists what belongs there. Agents are named (Max the orchestrator, Priya on finance, Victoria on leases, …) so you can tell who said what. See [agent-brains.md](agent-brains.md).

## Good habits
- **Start broad with the orchestrator, then go deep with one expert.** For example, after Prompt A, ask `@agent-lease-counsel` to draft the counter-proposal.
- **Correct assumptions explicitly:** "Use $9.50 average ticket, not $9." The orchestrator passes your numbers to every expert, and `fpa-financial-modeler` keeps them consistent.
- **Ask for sources or a refresh** when a figure matters: "Re-check current Wynwood retail rents with sources."
- **Headless runs (`claude -p`):** web research needs permission. Without the optional `WebSearch`/`WebFetch` allow rule in `CLAUDE.md`, experts work from `docs/` only.
