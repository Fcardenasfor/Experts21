---
name: kpi-dashboards
description: "Define café KPIs, build dashboards from POS, labor, inventory and marketing data, and run weekly performance reviews."
---

# KPI dashboards and data analysis

## KPI set
| KPI | Formula | Target / benchmark (docs/04) |
|---|---|---|
| Sales | Daily, weekly, by daypart | vs. plan (base/conservative) |
| Transactions per day | Count | Breakeven ≈170/day in the sample model |
| Average ticket | Sales ÷ transactions | $7–10+ |
| COGS % | Actual COGS ÷ sales | 25–35% (beverage 15–25%) |
| Labor % | Labor cost (incl. burden) ÷ sales | 25–32% |
| Prime cost % | (COGS + labor) ÷ sales | ≤60–65% |
| Occupancy % | Rent + NNN ÷ sales | ≤10–12% |
| Sales per labor hour | Sales ÷ labor hours | rising trend |
| Speed of service | Order to hand-off | ≤3–4 min at peak |
| Repeat rate / loyalty share | Loyalty transactions ÷ total | rising |
| Waste % | Waste $ ÷ sales | falling |
| Google rating / review count | | ≥4.6, growing |
| EBITDA % | | Conservative ≈5%, base ≈17% (sample) |

## Weekly review format
1. Scorecard: KPI · this week · last week · plan · status (green/amber/red)
2. What changed and why (weather, events, menu, staffing)
3. Actions with owners

## Analysis tools
CSV exports from the POS. Python or spreadsheets (use Bash for calculations). Look at daypart heatmaps (hour × weekday), product mix, and seasonality (year over year once available).

## Dashboard design
Keep it simple: a scorecard plus 3–4 trend charts. Use consistent colors and labeled units. Fill in any gaps in the data. Do not hide missing data.

---
*Roster skill S37. Preloaded by: `bi-kpi-analyst`, `fpa-financial-modeler`, `operations-manager`, `digital-social-marketer`, `engagement-lead`.*
