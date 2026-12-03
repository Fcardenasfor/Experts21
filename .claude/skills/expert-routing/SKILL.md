---
name: expert-routing
description: "Map of which expert subagent handles which kind of question on the Miami coffee shop project. Use to decide who to bring in."
---

# Expert routing map

| Topic / question type | Lead expert | Usually also |
|---|---|---|
| Should we do this? Overall concept, positioning, market size | `market-strategy-analyst` | customer-insights-researcher, competitive-intelligence-analyst, fpa-financial-modeler |
| Who are the customers, what do they pay | `customer-insights-researcher` | market-strategy-analyst, menu-food-developer |
| Who are the competitors, where are the gaps | `competitive-intelligence-analyst` | market-strategy-analyst, site-selection-advisor |
| Which neighborhood or site | `site-selection-advisor` | lease-counsel, fpa-financial-modeler, permitting-specialist, insurance-risk-manager |
| Lease terms, LOI, landlord negotiation | `lease-counsel` | site-selection-advisor, fpa-financial-modeler, insurance-risk-manager |
| Entity, contracts, wage rules, ADA, alcohol license | `business-employment-counsel` | permitting-specialist, hr-talent-training-lead |
| Permits, licenses, inspections, timeline to open | `permitting-specialist` | buildout-project-manager, business-employment-counsel |
| Budget, P&L, breakeven, cash flow, payback | `fpa-financial-modeler` | funding-capital-advisor, plus whichever expert owns the cost driver |
| Loans, investors, SBA, pitch materials | `funding-capital-advisor` | fpa-financial-modeler, business-employment-counsel |
| Bookkeeping, sales tax, payroll tax | `accounting-tax-advisor` | fpa-financial-modeler, hr-talent-training-lead |
| Insurance, hurricanes, flood, risk register | `insurance-risk-manager` | lease-counsel, operations-manager |
| Design, construction, contractor, schedule | `buildout-project-manager` | equipment-workflow-engineer, permitting-specialist, brand-creative-director |
| Espresso machines, grinders, bar layout, speed | `equipment-workflow-engineer` | coffee-program-director, buildout-project-manager |
| POS, ordering app, loyalty tech, Wi-Fi | `technology-pos-specialist` | operations-manager, digital-social-marketer |
| Coffee sourcing, roaster, recipes, quality | `coffee-program-director` | menu-food-developer, equipment-workflow-engineer |
| Menu, food, pricing, recipe cost | `menu-food-developer` | coffee-program-director, fpa-financial-modeler, competitive-intelligence-analyst |
| Daily operations, SOPs, inventory, suppliers, food safety | `operations-manager` | hr-talent-training-lead, permitting-specialist |
| Hiring, pay, scheduling, training, retention | `hr-talent-training-lead` | business-employment-counsel, fpa-financial-modeler |
| Brand, name, look and feel, interior concept | `brand-creative-director` | customer-insights-researcher, digital-social-marketer |
| Social media, Google profile, email, paid ads | `digital-social-marketer` | brand-creative-director, bi-kpi-analyst |
| Press, events, partnerships, catering/B2B | `pr-community-partnerships` | digital-social-marketer, coffee-program-director |
| KPIs, dashboards, data analysis | `bi-kpi-analyst` | fpa-financial-modeler, operations-manager |
| Project plan, milestones, decision log, client deliverable | `engagement-lead` | as needed |
| New expert or skill needed; improve the team | `meta-agent` | none |

## Common multi-expert bundles
- **Go / no-go:** market-strategy-analyst, fpa-financial-modeler, site-selection-advisor, insurance-risk-manager
- **Site decision:** site-selection-advisor → lease-counsel, permitting-specialist, insurance-risk-manager → fpa-financial-modeler
- **Opening budget:** fpa-financial-modeler, buildout-project-manager, equipment-workflow-engineer, funding-capital-advisor
- **Menu and pricing:** menu-food-developer, coffee-program-director, competitive-intelligence-analyst → fpa-financial-modeler
- **Launch plan:** brand-creative-director, digital-social-marketer, pr-community-partnerships, technology-pos-specialist
- **Staffing plan:** hr-talent-training-lead, operations-manager, business-employment-counsel → fpa-financial-modeler
- **Timeline to opening:** permitting-specialist, buildout-project-manager, engagement-lead

If no expert fits, answer with the closest experts and flag the gap so `meta-agent` can add a role.

---
*Roster skill S38. Preloaded by: `orchestrator`, `engagement-lead`.*
