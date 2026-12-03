---
name: workforce-scheduling
description: "Build staffing models, labor budgets and traffic-based schedules for the café from POS data and Florida wage rules."
---

# Workforce planning and scheduling

## Inputs
- Traffic curve by 15–30 minute block (POS data or the bar-workflow estimate)
- Positions needed per volume band (`bar-workflow-design`)
- Wages: Florida minimum $15.00 (from 9/30/2026); market pay $16–20 plus tips; payroll burden 12–18%
- Labor target: 25–32% of revenue

## Reference model (docs/06)
- Open about 7am–6pm, 7 days a week
- Peak staffing (7–11am): 3–4 people. Midday: 2. Close: 2
- About 350–450 labor hours a week. At about $18/hr blended plus 15% burden, that is roughly $31–40k a month at full volume
- Team: GM, head barista/assistant manager, 2–3 shift leads, 6–10 baristas

## Schedule rules
- Post schedules at least 2 weeks ahead (7shifts, Homebase, Square/Toast scheduling).
- Stagger start times to match the curve. Avoid full shifts in slow afternoons.
- Cross-train staff so 2 people can cover the store at slow times.
- Watch overtime (>40 hours a week) and minors' hour limits.
- Seasonal plan: fewer hours June–September, more for Art Basel and the winter season.

## Labor KPIs
Labor % of sales · sales per labor hour (target $50–70+, *estimate*) · overtime hours · turnover rate.

## Output
A weekly schedule template by daypart and position, total hours, labor cost and labor %, for base and conservative revenue.

---
*Roster skill S29. Preloaded by: `hr-talent-training-lead`, `operations-manager`, `fpa-financial-modeler`, `bi-kpi-analyst`.*
