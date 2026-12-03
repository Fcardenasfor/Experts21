---
name: bar-workflow-design
description: "Model drinks per hour, bar station layout and staffing positions so the café can handle the Miami morning rush."
---

# Bar workflow and throughput design

## Targets
- Peak (7–10am) demand: in the base case, about 30–40% of a day's 260 transactions fall in 3 hours, i.e. about 25–35 transactions per hour, with more than one drink per ticket.
- Service time goal: order to drink in about 3–4 minutes or less.
- Capacity per position (rule of thumb): a skilled barista on a 2-group machine makes about 40–60 espresso drinks per hour. Iced drinks need a separate cold station.

## Station layout (in order of the customer journey)
1. Order / POS (and mobile-order intake)
2. Espresso station: grinders → machine → milk fridge underneath
3. Cold bar: ice bin, cold brew, cold foam, syrups, refreshers
4. Brewed / pour-over station
5. Hand-off / pickup plane (separate shelf for mobile orders)
6. Food: pastry case and oven near the register

Avoid crossing paths: hot and cold builds should not need the same tool or space.

## Staffing positions by volume
| Transactions/hour | Positions |
|---|---|
| Under 15 | 2: register + bar |
| 15–30 | 3: register, espresso, cold/food |
| 30–45 | 4: register, espresso, cold, runner/food |

## Method
Time each drink build (seconds per step), find the bottleneck station, and add capacity (a second grinder, pre-batched cold brew, extra steam) there first.

## Output
A layout sketch (as an ordered list or ASCII diagram), drinks-per-hour capacity, the bottleneck, and staffing by daypart.

---
*Roster skill S22. Preloaded by: `equipment-workflow-engineer`, `coffee-program-director`, `operations-manager`, `hr-talent-training-lead`.*
