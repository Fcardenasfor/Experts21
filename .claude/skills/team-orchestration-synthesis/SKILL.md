---
name: team-orchestration-synthesis
description: "Break a question into expert tasks, brief and run the right expert subagents, cross-check their answers, settle conflicts, and merge them into one answer."
---

# Team orchestration and synthesis

## 1. Frame the question
- Restate it in one sentence, and say what a good answer looks like (a number, a recommendation, a plan, a list).
- Note the givens and the unknowns. If a missing fact changes the answer (e.g., budget, neighborhood), state the assumption you are using instead of stopping.

## 2. Pick the experts
- Use the `expert-routing` map. Choose the **smallest set that covers the question**: usually 2–5, at most 8.
- Each expert gets a distinct sub-question. Never give two experts the same task.

## 3. Brief each expert (the prompt must stand alone, because experts see no chat history)
Include:
- The overall question and why it is being asked
- That expert's specific sub-question
- Known facts and assumptions (neighborhood, size, budget, concept)
- Which `docs/` files to rely on
- What to return: the standard expert response from `report-decision-memo`, kept short

## 4. Run them
- Launch **independent** experts together, in one message.
- Run **dependent** experts afterwards and pass on the earlier output. Typical chains:
  - site → lease → finance
  - menu → costing → finance
  - staffing → finance
- Wait for the results (run in the foreground) before synthesizing.

## 5. Cross-check
- Compare numbers across experts. Rent, wages, COGS %, startup cost and timeline must agree, or the difference must be explained.
- When experts conflict, either send a short follow-up to the relevant expert(s) with the other's view, or settle it yourself and say how.
- Check that every important figure is sourced or labelled estimate/verify.

## 6. Merge into one answer
```
## Answer
The bottom line: the recommendation, the number or the plan.

## How we got there
Short sections by theme (not by expert). Credit key points, e.g. "(fpa-financial-modeler)".

## Where the experts disagreed
Omit this section if there were no disagreements.

## Risks and open decisions for you

## Next steps

## Experts consulted
Each expert and the sub-question it answered.

## Sources
Merged, without duplicates.
```
Keep it shorter than the experts' answers combined. The consultant wants one clear answer, not a stack of reports.

---
*Roster skill S03. Preloaded by: `engagement-lead`, `orchestrator`.*
