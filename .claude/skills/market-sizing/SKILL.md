---
name: market-sizing
description: "Estimate market size and a new café's achievable share and sales from population, visitors, visit frequency and spend. Use for demand and revenue sanity checks."
---

# Market sizing and demand modeling

## Approach
Build the estimate from the bottom up and check it from the top down. Show every input.

**Bottom-up (per site):**
```
Trade-area population (residents + daytime workers + visitors per day)
× share who buy coffee away from home
× visits per week
× share captured by this shop
→ transactions per day × average ticket = revenue
```
- Trade area: about a 0.5 mi walk in dense cores (Brickell, Wynwood, South Beach), or a 1–3 mi drive in suburbs.
- Capture share: start at 2–8%, then adjust for the number of competitors in the trade area (`competitor-benchmarking`).
- Average ticket for specialty coffee: $7–10 (docs/04).

**Top-down check:**
- Miami-Dade: about 2.80M residents (≈70% Hispanic); 28.3M visitors in 2025, 80% domestic (docs/01).
- National benchmarks: U.S. coffee industry ≈$89B; specialty coffee shops growing ≈7% a year.
- Compare the result with the sample P&L transaction cases in docs/04: 180/day (conservative), 260/day (base), breakeven ≈170/day.

## Seasonality
Peak November–April and slow June–September. Model monthly, not as an annual average.

## Output
- A table of inputs, with a source or "estimate" for each
- Low / base / high results
- The 2–3 inputs that move the answer most (sensitivity)

---
*Roster skill S04. Preloaded by: `market-strategy-analyst`, `site-selection-advisor`, `fpa-financial-modeler`.*
