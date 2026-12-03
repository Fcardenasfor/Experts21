---
name: financial-modeling
description: "Build and check startup budgets, P&L, cash flow, breakeven, sensitivity and payback models for the café. Use for any money question."
---

# Financial modeling and scenario analysis

## Baseline (docs/04): replace with real quotes when available
- **Reference café:** ~1,200 sq ft, 25–35 seats, no hood
- **Startup cost:**
  - ≈$400k–$600k for a second-generation space
  - $700k–$1M+ for a raw shell
  - $150k–$300k for a kiosk
- **Cost benchmarks:**
  - COGS 25–35%
  - labor 25–32% (including about 12–18% payroll burden)
  - occupancy ≤10–12%
  - card fees ~2.8%
  - marketing 2–3%
- **Sample P&L:**
  - conservative: 180 transactions/day × $8.50 → $45.9k/month, EBITDA ≈4.7%
  - base: 260 × $9.00 → $70.2k/month, EBITDA ≈17.4%
  - breakeven ≈$42.8k/month ≈ 168 transactions/day
- **Wages:** Florida minimum wage $15.00 from 9/30/2026; tipped cash wage $11.98; indexed to inflation from 2027

## Model structure
1. **Assumptions sheet.** Every input has a value, a source and a status (sourced / estimate / verify).
2. **Startup budget:** the line items from docs/04, plus a 10–15% contingency.
3. **Monthly P&L for 36 months:**
   - a ramp-up curve (e.g., 60% → 100% of steady state over 6–9 months)
   - seasonality (peak Nov–Apr, slow Jun–Sep)
   - wage step-ups each September 30
4. **Cash flow:** startup spend, loan draws and payments, working capital, owner pay.
5. **Outputs:** breakeven (revenue and transactions per day), payback period, cash low point, debt service coverage (DSCR).
6. **Sensitivity:** ±10–20% on traffic, ticket, rent, COGS and wages. Show the 3 biggest drivers.

## Tools
For calculations, write a short Python script (use Bash) or a CSV. Show the formulas so others can check them. Round sensibly.

## Checks
- The P&L adds up.
- Labor hours × wage matches the labor line.
- Rent matches the lease terms.
- Numbers match those used by other experts. Reconcile any differences.
- Always present conservative and base cases, never just an optimistic one.

---
*Roster skill S08. Preloaded by: `fpa-financial-modeler`, `funding-capital-advisor`, `site-selection-advisor`, `accounting-tax-advisor`, `insurance-risk-manager`, `menu-food-developer`, `bi-kpi-analyst`, `engagement-lead`.*
