---
name: report-decision-memo
description: "Write expert answers and decision memos in the team's standard format: bottom line first, analysis, assumptions, risks, handoffs, sources."
---

# Report and decision-memo writing

## Standard expert response (use for every answer you return)
```
## Bottom line
1–3 sentences that answer the question directly, including a recommendation when one is asked for.

## Analysis
The reasoning, numbers and options considered. Use tables for comparisons.

## Key figures and assumptions
| Item | Value | Status (sourced / estimate / verify) | Source |

## Risks and open questions
What could make this wrong, and which decisions only the client can make.

## Handoffs
Which other experts should weigh in, and on what. Use agent names, e.g. `fpa-financial-modeler`.

## Sources
Numbered list of titles and URLs.
```

## Decision memo (for a decision the client must make)
Title, then: Decision required · Options (2–4, each with pros, cons, cost, risk) · Recommendation and why · What would change the recommendation · Next steps with owners · Sources.

## Style
- Plain, direct language. Short sentences. Spell out acronyms on first use (e.g., NNN = triple-net).
- Money in USD with units (per month / per year / per sq ft per year).
- State dates for time-sensitive figures.
- Do not pad. Cut anything the reader does not need in order to act.

## Saving files
Return the answer in your reply by default. Write a file only when asked. Save files under `docs/deliverables/` as `YYYY-MM-DD-short-slug.md`, and never overwrite the research files `docs/0N-*.md` unless asked to update them.

---
*Roster skill S02. Preloaded by: all agents.*
