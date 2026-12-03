---
name: pos-tech-stack
description: "Compare and configure POS, online ordering, delivery apps, scheduling, inventory and Wi-Fi tools for the café."
---

# POS and tech stack integration

## Stack components
| Layer | Options to compare (*verify pricing*) | Notes |
|---|---|---|
| POS | Toast, Square for Restaurants, Clover, Lightspeed | Speed of drink modifiers, kitchen/bar tickets, offline mode, hardware cost, processing rates |
| Online / mobile ordering | Built into the POS, or a branded app | Separate pickup shelf (`bar-workflow-design`) |
| Delivery | Uber Eats, DoorDash (15–30% commission) | Use a POS integration to avoid re-keying orders. Consider marked-up menus |
| Loyalty / CRM | POS-native or add-on | See `loyalty-crm-analytics` |
| Scheduling and payroll | 7shifts, Homebase, Gusto, POS payroll | Tip pooling features; Florida wage settings |
| Inventory | POS inventory, MarketMan, or simple spreadsheets | Recipe-level costing |
| Accounting | QuickBooks Online or Xero with a POS sync | Coordinate with `accounting-tax-advisor` |
| Network | Business internet + backup (LTE/5G) for the POS; separate guest and staff Wi-Fi | Payment (PCI) security |
| Security | Cameras, alarm, cloud storage | |
| Music | A licensed business music service (Soundtrack, Rockbot) | Covers public performance licensing |

## Selection method
List the must-have features → demo 2–3 POS systems → compare 3-year total cost (hardware, software, processing at expected volume) → check contract terms (termination fees, processing lock-in) → check local support.

## Setup checklist
Menu and modifiers loaded and tested · tax rate 7% (verify) · tip settings · staff permissions · reports set up for the KPI dashboard (`kpi-dashboards`) · offline mode tested · backup internet tested.

## Output
A comparison table, a recommended stack with monthly cost, and a setup checklist.

---
*Roster skill S36. Preloaded by: `technology-pos-specialist`, `operations-manager`, `bi-kpi-analyst`, `accounting-tax-advisor`.*
