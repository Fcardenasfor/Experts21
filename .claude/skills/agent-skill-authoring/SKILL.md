---
name: agent-skill-authoring
description: "Create, improve and validate this project's Claude Code subagents (.claude/agents) and skills (.claude/skills) following the official format and team conventions."
---

# Agent and skill authoring (for the meta-agent)

## Official format rules (code.claude.com/docs/en/sub-agents and /skills)
**Subagents** are in `.claude/agents/<name>.md`: YAML frontmatter, then the system prompt in markdown.
- `---` must be the **first line**. The YAML must parse.
- Required fields: `name` (unique; lowercase-hyphen style here; no `:`; must not start with `-`; ≤256 characters) and `description` (when to delegate; keep it short, since all agent descriptions together should stay under 15k tokens).
- Optional fields used here: `tools` (comma list), `skills` (YAML list; preloads the **full** skill content; at most 32), `color`, `model`, `effort`, `memory`, `maxTurns`.
- A subagent without `Agent` in `tools` cannot spawn others. Nesting is allowed up to 3 layers below the main conversation by default.
- Subagents get their own system prompt plus CLAUDE.md, **not** the chat history. Delegation prompts must stand alone.
- Unknown fields are silently ignored. Spell field names exactly (camelCase, e.g. `maxTurns`, `disallowedTools`).

**Skills** are in `.claude/skills/<skill-name>/SKILL.md`: YAML frontmatter, then the instructions.
- `name` (lowercase-hyphens; matches the folder) and `description` (lead with the key use case; description + `when_to_use` is capped at 1,536 characters; keep descriptions short because all skill listings share a budget).
- No `<` or `>` in descriptions. Use square brackets.
- Do **not** set `disable-model-invocation: true` on a skill an agent preloads; preloading is then blocked.
- Keep SKILL.md under 500 lines and concise, because every preloaded line costs context. Put long material in supporting files next to SKILL.md and link them.

## Project conventions
- Agents: one file per role, kebab-case name. The body has these sections:
  - Role
  - Mission
  - You own / you don't own (handoffs)
  - Read first (docs/)
  - How you work
  - Output
  - Guardrails
- Every agent has:
  - `model:` set to its brain: **opus** for deep strategy, legal and finance judgment; **sonnet** for most specialist work; **haiku** for fast, simple lookups. Record the reason in `docs/agent-brains.md`.
  - a `## Your personality` section with a unique first name, a voice and a working style. Personality shapes tone only.
  - a `## Your knowledge folder` section telling it to read `knowledge/<agent-name>/` before every answer, plus that folder with a `README.md` listing the documents that belong there.
- Every expert preloads `web-research-citation` and `report-decision-memo`, plus its domain skills.
- Expert tools: `Read, Grep, Glob, Write, Edit, WebSearch, WebFetch, Skill` (+ `Bash` for quantitative roles). Only `orchestrator` and `engagement-lead` get `Agent`.
- Colors by domain:
  - leadership purple
  - strategy blue
  - real estate/legal red
  - finance/risk green
  - build/tech orange
  - product yellow
  - operations cyan
  - marketing pink
  - analytics blue
- Every agent or skill change must be reflected in:
  1. `docs/expert-roster.md` (agent and skill tables + the implementation mapping)
  2. the `expert-routing` skill (routing map), when roles change
  3. the team table in `CLAUDE.md`
  4. `docs/agent-brains.md` (name, brain, reason, voice, working style)
  5. `knowledge/<agent-name>/README.md` (create it for new agents; remove the folder only if asked)

## Workflow
1. **Understand the need.** Identify the gap or the failure (e.g., a question no expert covers, or poor answers). Read the existing agents and skills to avoid duplicates. Prefer improving an existing one.
2. **Design.** Write the role or skill in one sentence; decide which agents use the skill; check the total stays between 10 and 50 agents.
3. **Write the files.** Follow the format rules above. Reuse existing skills where possible.
4. **Wire them up.** Add the skill to each agent's `skills:` list; update the roster, routing map and CLAUDE.md.
5. **Validate.** Run `python3 .claude/skills/agent-skill-authoring/scripts/validate_team.py` and fix every error.
6. **Report.** List each file created or changed and why. Note any follow-ups.

## Improving existing agents and skills
- Tighten descriptions so delegation triggers correctly (use concrete trigger words).
- Move repeated instructions out of agents into a shared skill.
- Update facts when the `docs/` research changes. Keep figures in sync across skills (wages, rent, cost benchmarks).
- Never weaken guardrails (sourcing, not-legal-advice disclaimers, privacy).

---
*Roster skill S39. Preloaded by: `meta-agent`.*
