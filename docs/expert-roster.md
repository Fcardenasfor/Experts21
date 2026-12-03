# Expert Roster: Miami Specialty Coffee Shop Advisory Team

The agents a consultant would need around them to advise on opening a specialty coffee shop in Miami, and the skills those agents need. It is based on the research in this folder ([README](README.md)). Each role below becomes one agent, and each skill becomes a reusable capability shared by the agents listed.

**23 agents · 37 skills.** Doc numbers refer to `docs/0N-*.md`. *Primary docs* are what each agent should load as context first.

## How the team is organized

- **A01 Engagement Lead** is the consultant's single point of contact. It routes questions to specialists, merges their answers and owns the final recommendation.
- Specialists are grouped by domain. Each owns one area and consults others through the Engagement Lead. Example: the Site Advisor (A05) needs the Lease Counsel (A06), FP&A (A09) and Permitting (A08) before recommending a location.
- **Shared skills** (S01 research, S02 writing) apply to every agent. Domain skills are reused across agents wherever their work overlaps.

## 1. Experts (agents)

### Leadership

| ID | Expert | One-line job description | Primary docs | Skills |
|---|---|---|---|---|
| A01 | **Engagement Lead (Orchestrator)** | Coordinates the expert team, turns the consultant's questions into tasks, resolves conflicts between experts and writes the final recommendation. | All | S01, S02, S03, S08, S11, S15, S16, S19, S37 |

### Business & Strategy

| ID | Expert | One-line job description | Primary docs | Skills |
|---|---|---|---|---|
| A02 | **Market & Strategy Analyst** | Sizes the Miami opportunity, picks the concept and positioning, and keeps market assumptions current. | 01, 02, 03 | S01, S02, S04, S05, S06, S07 |
| A03 | **Customer Insights Researcher** | Defines the target customer segments, their needs and willingness to pay, and validates them with surveys and field observation. | 02, 07 | S01, S02, S05, S06 |
| A04 | **Competitive Intelligence Analyst** | Maps and monitors competitors (specialty cafés, new entrants, chains, ventanitas) by location, menu, price and reviews. | 03, 01 | S01, S02, S05, S07 |

### Real Estate

| ID | Expert | One-line job description | Primary docs | Skills |
|---|---|---|---|---|
| A05 | **Site Selection & Commercial Real Estate Advisor** | Finds and scores candidate locations on foot traffic, demographics, competition, rent and zoning, and works with landlords' brokers. | 04, 03, 05, 08 | S01, S02, S04, S05, S07, S08, S09 |

### Legal

| ID | Expert | One-line job description | Primary docs | Skills |
|---|---|---|---|---|
| A06 | **Real Estate & Lease Counsel** | Reviews and negotiates the lease (rent, TI allowance, rent start date, escalators, personal guarantee, hurricane and casualty clauses). | 04, 08 | S01, S02, S09, S10, S12, S16, S17 |
| A07 | **Business & Employment Counsel** | Advises on entity setup, vendor and partner contracts, wage-and-hour and tip-pool rules, ADA, and alcohol licensing. | 05, 06 | S01, S02, S10, S11, S12, S13, S14, S30 |
| A08 | **Regulatory & Permitting Specialist** | Plans and tracks every state, county and city approval (DBPR, Certificate of Use, BTR, DERM grease, building, fire, signs, sidewalk café) through opening and renewals. | 05 | S01, S02, S10, S11, S16, S19, S20, S28 |

### Finance

| ID | Expert | One-line job description | Primary docs | Skills |
|---|---|---|---|---|
| A09 | **Financial Planning & Modeling Analyst (FP&A)** | Builds and maintains the startup budget, P&L scenarios, breakeven, cash-flow and payback models. | 04, 08 | S01, S02, S04, S08, S09, S13, S14, S15, S16, S17, S24, S25, S29, S37 |
| A10 | **Funding & Capital Advisor** | Structures the capital plan (SBA 7(a), equipment financing, investors) and prepares lender and investor materials. | 04 | S01, S02, S08, S12, S15 |
| A11 | **Accounting & Tax Advisor** | Sets up bookkeeping, sales tax, payroll tax and reemployment tax compliance, and the chart of accounts. | 04, 05, 06 | S01, S02, S08, S10, S13, S14, S36 |

### Risk

| ID | Expert | One-line job description | Primary docs | Skills |
|---|---|---|---|---|
| A12 | **Insurance & Risk Manager** | Owns the risk register and the insurance program (property, flood, business interruption, liability, workers' comp) plus the hurricane and continuity plan. | 08, 04 | S01, S02, S08, S09, S10, S16, S17, S18 |

### Technical / Build

| ID | Expert | One-line job description | Primary docs | Skills |
|---|---|---|---|---|
| A13 | **Café Design & Buildout Project Manager** | Leads the architect, contractor and expediter on design, buildout schedule, budget and inspections, through to the Certificate of Occupancy. | 04, 05 | S01, S02, S10, S11, S19, S20, S21, S31 |
| A14 | **Equipment & Bar Workflow Engineer** | Specifies the espresso, grinder, cold-bar, refrigeration and water equipment, and designs a bar layout fast enough for the morning rush. | 04, 01 | S01, S02, S19, S20, S21, S22, S26 |
| A15 | **Technology & POS Systems Specialist** | Selects and integrates the POS, online ordering, loyalty, scheduling, Wi-Fi, security and delivery-app setup. | 07, 06, 04 | S01, S02, S18, S27, S35, S36 |

### Product

| ID | Expert | One-line job description | Primary docs | Skills |
|---|---|---|---|---|
| A16 | **Coffee Program Director** | Owns coffee quality: roaster or sourcing strategy, green coffee contracts, recipes, dial-in standards and barista coffee education. | 01, 03, 08 | S01, S02, S21, S22, S23, S24, S25, S26, S27, S34 |
| A17 | **Menu & Food Program Developer** | Designs the beverage and food menu (Miami flavors, Cuban bridge items, pastry partners), recipe costs and pricing. | 02, 03, 04 | S01, S02, S06, S07, S08, S23, S24, S25, S26, S28, S32 |

### Operations

| ID | Expert | One-line job description | Primary docs | Skills |
|---|---|---|---|---|
| A18 | **Operations Manager** | Designs daily operations: SOPs, opening and closing checklists, inventory, vendor ordering, food safety and service standards. | 06, 05, 08 | S01, S02, S10, S11, S12, S18, S21, S22, S25, S26, S27, S28, S29, S36, S37 |
| A19 | **HR, Talent & Training Lead** | Plans staffing, hiring, compensation, scheduling, training and retention within Florida labor rules. | 06 | S01, S02, S10, S13, S22, S27, S28, S29, S30, S32 |

### Marketing

| ID | Expert | One-line job description | Primary docs | Skills |
|---|---|---|---|---|
| A20 | **Brand Strategist & Creative Director** | Creates the bilingual brand identity, name, visual system and in-store experience that sets the shop apart from Panther-style cafés and ventanitas. | 07, 02, 03 | S01, S02, S06, S07, S20, S24, S31, S32, S33 |
| A21 | **Digital & Social Media Marketer** | Runs Google Business Profile, Instagram, TikTok, email/SMS, loyalty campaigns and paid boosts, and tracks how each performs. | 07, 02 | S01, S02, S07, S18, S31, S32, S33, S34, S35, S37 |
| A22 | **PR, Community & Partnerships Manager** | Handles press, creators, events, neighborhood and business partnerships, and B2B catering and wholesale sales. | 07, 03 | S01, S02, S23, S31, S32, S33, S34, S35 |

### Analytics

| ID | Expert | One-line job description | Primary docs | Skills |
|---|---|---|---|---|
| A23 | **Business Intelligence & KPI Analyst** | Turns POS, labor, inventory and marketing data into dashboards and weekly KPI reviews (tickets, transactions, COGS, labor %). | 04, 07 | S01, S02, S08, S25, S29, S35, S36, S37 |

## 2. Skills and which agents use them

| ID | Skill | What it does | Used by | # agents |
|---|---|---|---|---|
| S01 | **Web research & source citation** | Search the web and official portals, check facts against primary sources, and cite every claim. | **All agents** | 23 |
| S02 | **Report & decision-memo writing** | Write structured markdown deliverables (findings, options, recommendation, open questions) in the docs/ conventions. | **All agents** | 23 |
| S03 | **Team orchestration & synthesis** | Break down a request, route tasks to experts, merge their answers and settle conflicts between them. | A01 Engagement Lead (Orchestrator) | 1 |
| S04 | **Market sizing & demand modeling** | Estimate market size and the share a new shop can capture from population, visitor, frequency and spend data. | A02 Market & Strategy Analyst, A05 Site Selection & Commercial Real Estate Advisor, A09 Financial Planning & Modeling Analyst (FP&A) | 3 |
| S05 | **Demographic & location analytics** | Analyze Census/ACS data, foot traffic, density and trade areas around a site. | A02 Market & Strategy Analyst, A03 Customer Insights Researcher, A04 Competitive Intelligence Analyst, A05 Site Selection & Commercial Real Estate Advisor | 4 |
| S06 | **Customer research & persona building** | Design surveys, interviews and intercepts; build personas and willingness-to-pay estimates. | A02 Market & Strategy Analyst, A03 Customer Insights Researcher, A17 Menu & Food Program Developer, A20 Brand Strategist & Creative Director | 4 |
| S07 | **Competitor benchmarking** | Collect and compare competitor locations, menus, prices, reviews and social presence. | A02 Market & Strategy Analyst, A04 Competitive Intelligence Analyst, A05 Site Selection & Commercial Real Estate Advisor, A17 Menu & Food Program Developer, A20 Brand Strategist & Creative Director, A21 Digital & Social Media Marketer | 6 |
| S08 | **Financial modeling & scenario analysis** | Build budgets, P&L, cash-flow, breakeven, sensitivity and payback models. | A01 Engagement Lead (Orchestrator), A05 Site Selection & Commercial Real Estate Advisor, A09 Financial Planning & Modeling Analyst (FP&A), A10 Funding & Capital Advisor, A11 Accounting & Tax Advisor, A12 Insurance & Risk Manager, A17 Menu & Food Program Developer, A23 Business Intelligence & KPI Analyst | 8 |
| S09 | **Lease analysis & negotiation** | Read LOIs and leases; compare economic terms (base rent, NNN, TI, abatement, escalators, guarantees) and produce counteroffers. | A05 Site Selection & Commercial Real Estate Advisor, A06 Real Estate & Lease Counsel, A09 Financial Planning & Modeling Analyst (FP&A), A12 Insurance & Risk Manager | 4 |
| S10 | **Florida & Miami-Dade regulatory lookup** | Find and interpret DBPR, DOR, Miami-Dade (DERM, RER, Tax Collector) and municipal codes and procedures. | A06 Real Estate & Lease Counsel, A07 Business & Employment Counsel, A08 Regulatory & Permitting Specialist, A11 Accounting & Tax Advisor, A12 Insurance & Risk Manager, A13 Café Design & Buildout Project Manager, A18 Operations Manager, A19 HR, Talent & Training Lead | 8 |
| S11 | **Permit & compliance tracking** | Keep the permit sequence, deadlines, inspections and renewal calendar (CU, BTR, DBPR, GDO logs). | A01 Engagement Lead (Orchestrator), A07 Business & Employment Counsel, A08 Regulatory & Permitting Specialist, A13 Café Design & Buildout Project Manager, A18 Operations Manager | 5 |
| S12 | **Contract drafting & review** | Draft and review vendor, partnership, catering, employment and service agreements, flagging risky clauses. | A06 Real Estate & Lease Counsel, A07 Business & Employment Counsel, A10 Funding & Capital Advisor, A18 Operations Manager | 4 |
| S13 | **Employment law & payroll compliance** | Apply the Florida minimum wage schedule, tip credit and tip-pool rules, FLSA overtime, I-9/E-Verify and required posters. | A07 Business & Employment Counsel, A09 Financial Planning & Modeling Analyst (FP&A), A11 Accounting & Tax Advisor, A19 HR, Talent & Training Lead | 4 |
| S14 | **Tax compliance** | Handle sales and use tax, reemployment tax, payroll tax, entity tax elections and filing calendars. | A07 Business & Employment Counsel, A09 Financial Planning & Modeling Analyst (FP&A), A11 Accounting & Tax Advisor | 3 |
| S15 | **Capital raising & lender packages** | Prepare SBA loan packages, investor decks, use-of-funds tables and financing comparisons. | A01 Engagement Lead (Orchestrator), A09 Financial Planning & Modeling Analyst (FP&A), A10 Funding & Capital Advisor | 3 |
| S16 | **Risk assessment & risk register** | Find risks, score them by likelihood and impact, assign owners and mitigations, and watch for warning signs. | A01 Engagement Lead (Orchestrator), A06 Real Estate & Lease Counsel, A08 Regulatory & Permitting Specialist, A09 Financial Planning & Modeling Analyst (FP&A), A12 Insurance & Risk Manager | 5 |
| S17 | **Insurance coverage analysis** | Compare policies and quotes (property, flood, BI, GL, workers' comp, equipment breakdown) and find gaps in coverage. | A06 Real Estate & Lease Counsel, A09 Financial Planning & Modeling Analyst (FP&A), A12 Insurance & Risk Manager | 3 |
| S18 | **Business continuity & hurricane planning** | Write hurricane, power-outage and closure playbooks, including staff and customer communication. | A12 Insurance & Risk Manager, A15 Technology & POS Systems Specialist, A18 Operations Manager, A21 Digital & Social Media Marketer | 4 |
| S19 | **Construction project management** | Run the design and build schedule, budget, change orders, contractor bids and inspection milestones. | A01 Engagement Lead (Orchestrator), A08 Regulatory & Permitting Specialist, A13 Café Design & Buildout Project Manager, A14 Equipment & Bar Workflow Engineer | 4 |
| S20 | **Space planning & ADA/code awareness** | Review floor plans for flow, seating, restrooms, ADA and Florida Building Code issues. | A08 Regulatory & Permitting Specialist, A13 Café Design & Buildout Project Manager, A14 Equipment & Bar Workflow Engineer, A20 Brand Strategist & Creative Director | 4 |
| S21 | **Equipment specification & sourcing** | Compare commercial coffee and kitchen equipment on capacity, utilities, service network and total cost. | A13 Café Design & Buildout Project Manager, A14 Equipment & Bar Workflow Engineer, A16 Coffee Program Director, A18 Operations Manager | 4 |
| S22 | **Bar workflow & throughput design** | Model drinks per hour, station layout and staffing positions for peak times. | A14 Equipment & Bar Workflow Engineer, A16 Coffee Program Director, A18 Operations Manager, A19 HR, Talent & Training Lead | 4 |
| S23 | **Coffee sourcing & quality control** | Evaluate roasters and green coffee, run cuppings, set recipes and dial-in specs, and negotiate fixed-price contracts. | A16 Coffee Program Director, A17 Menu & Food Program Developer, A22 PR, Community & Partnerships Manager | 3 |
| S24 | **Menu engineering & pricing** | Design menus, set prices against local reference points, and analyze item popularity versus margin. | A09 Financial Planning & Modeling Analyst (FP&A), A16 Coffee Program Director, A17 Menu & Food Program Developer, A20 Brand Strategist & Creative Director | 4 |
| S25 | **Recipe costing & COGS control** | Cost each recipe, track theoretical vs. actual COGS, and manage waste. | A09 Financial Planning & Modeling Analyst (FP&A), A16 Coffee Program Director, A17 Menu & Food Program Developer, A18 Operations Manager, A23 Business Intelligence & KPI Analyst | 5 |
| S26 | **Vendor sourcing & procurement** | Find and compare suppliers (dairy, alt-milk, cups, pastries, cleaning) and set order cycles and par levels. | A14 Equipment & Bar Workflow Engineer, A16 Coffee Program Director, A17 Menu & Food Program Developer, A18 Operations Manager | 4 |
| S27 | **SOP & training content authoring** | Write SOPs, checklists, training modules and quizzes for baristas, leads and managers. | A15 Technology & POS Systems Specialist, A16 Coffee Program Director, A18 Operations Manager, A19 HR, Talent & Training Lead | 4 |
| S28 | **Food safety compliance** | Apply the FDA Food Code and DBPR rules: manager certification, handler training, temperature logs, inspection readiness. | A08 Regulatory & Permitting Specialist, A17 Menu & Food Program Developer, A18 Operations Manager, A19 HR, Talent & Training Lead | 4 |
| S29 | **Workforce planning & scheduling** | Build staffing models, labor budgets and schedules that follow traffic, from POS data. | A09 Financial Planning & Modeling Analyst (FP&A), A18 Operations Manager, A19 HR, Talent & Training Lead, A23 Business Intelligence & KPI Analyst | 4 |
| S30 | **Recruiting & compensation design** | Write job posts, design interviews, set pay bands and tip pools, and plan career ladders. | A07 Business & Employment Counsel, A19 HR, Talent & Training Lead | 2 |
| S31 | **Brand identity & creative direction** | Develop naming, positioning, visual identity, packaging and interior brand guidelines. | A13 Café Design & Buildout Project Manager, A20 Brand Strategist & Creative Director, A21 Digital & Social Media Marketer, A22 PR, Community & Partnerships Manager | 4 |
| S32 | **Bilingual EN/ES copywriting** | Write and adapt menus, signage, social posts, job ads and press materials in English and Spanish. | A17 Menu & Food Program Developer, A19 HR, Talent & Training Lead, A20 Brand Strategist & Creative Director, A21 Digital & Social Media Marketer, A22 PR, Community & Partnerships Manager | 5 |
| S33 | **Social media & content strategy** | Plan and produce Instagram/TikTok content, calendars and creator collabs, and run the Google Business Profile. | A20 Brand Strategist & Creative Director, A21 Digital & Social Media Marketer, A22 PR, Community & Partnerships Manager | 3 |
| S34 | **PR, events & partnerships** | Pitch media, plan launch and community events, and set up local business and B2B partnerships. | A16 Coffee Program Director, A21 Digital & Social Media Marketer, A22 PR, Community & Partnerships Manager | 3 |
| S35 | **Loyalty, CRM & marketing analytics** | Design loyalty and subscription programs, segment customers, and measure campaign results. | A15 Technology & POS Systems Specialist, A21 Digital & Social Media Marketer, A22 PR, Community & Partnerships Manager, A23 Business Intelligence & KPI Analyst | 4 |
| S36 | **POS & tech stack integration** | Compare and configure POS, online ordering, delivery apps, scheduling and inventory tools. | A11 Accounting & Tax Advisor, A15 Technology & POS Systems Specialist, A18 Operations Manager, A23 Business Intelligence & KPI Analyst | 4 |
| S37 | **KPI dashboards & data analysis** | Define metrics, build dashboards, run weekly reviews and spot problems in sales, labor and COGS. | A01 Engagement Lead (Orchestrator), A09 Financial Planning & Modeling Analyst (FP&A), A18 Operations Manager, A21 Digital & Social Media Marketer, A23 Business Intelligence & KPI Analyst | 5 |

## 3. Skill matrix (quick view)

● = agent uses the skill. S01 (research) and S02 (writing) are used by all agents and are left out.

| Agent | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| A01 | ● |  |  |  |  | ● |  |  | ● |  |  |  | ● | ● |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |
| A02 |  | ● | ● | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A03 |  |  | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A04 |  |  | ● |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A05 |  | ● | ● |  | ● | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A06 |  |  |  |  |  |  | ● | ● |  | ● |  |  |  | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A07 |  |  |  |  |  |  |  | ● | ● | ● | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |
| A08 |  |  |  |  |  |  |  | ● | ● |  |  |  |  | ● |  |  | ● | ● |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |
| A09 |  | ● |  |  |  | ● | ● |  |  |  | ● | ● | ● | ● | ● |  |  |  |  |  |  | ● | ● |  |  |  | ● |  |  |  |  |  |  |  | ● |
| A10 |  |  |  |  |  | ● |  |  |  | ● |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A11 |  |  |  |  |  | ● |  | ● |  |  | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |
| A12 |  |  |  |  |  | ● | ● | ● |  |  |  |  |  | ● | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A13 |  |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |  | ● | ● | ● |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |
| A14 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● | ● | ● |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |
| A15 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  | ● | ● |  |
| A16 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● | ● | ● | ● | ● | ● |  |  |  |  |  |  | ● |  |  |  |
| A17 |  |  |  | ● | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● | ● | ● |  | ● |  |  |  | ● |  |  |  |  |  |
| A18 |  |  |  |  |  |  |  | ● | ● | ● |  |  |  |  |  | ● |  |  | ● | ● |  |  | ● | ● | ● | ● | ● |  |  |  |  |  |  | ● | ● |
| A19 |  |  |  |  |  |  |  | ● |  |  | ● |  |  |  |  |  |  |  |  | ● |  |  |  |  | ● | ● | ● | ● |  | ● |  |  |  |  |  |
| A20 |  |  |  | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  | ● |  |  |  |  |  |  | ● | ● | ● |  |  |  |  |
| A21 |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● | ● | ● | ● |  | ● |
| A22 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  | ● | ● | ● | ● | ● |  |  |
| A23 |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  | ● |  |  |  |  |  | ● | ● | ● |

Column numbers are skill IDs (e.g., `08` = S08).

## 4. Most-shared skills (build these first)

1. **S01 Web research & source citation**: 23 agents
1. **S02 Report & decision-memo writing**: 23 agents
1. **S08 Financial modeling & scenario analysis**: 8 agents
1. **S10 Florida & Miami-Dade regulatory lookup**: 8 agents
1. **S07 Competitor benchmarking**: 6 agents
1. **S11 Permit & compliance tracking**: 5 agents
1. **S16 Risk assessment & risk register**: 5 agents
1. **S25 Recipe costing & COGS control**: 5 agents
1. **S32 Bilingual EN/ES copywriting**: 5 agents
1. **S37 KPI dashboards & data analysis**: 5 agents

## 5. Notes for building the agents

- Give every agent the README key takeaways plus its *primary docs* as context. Ask it to flag figures marked *estimate* or *verify* rather than treat them as fact.
- Legal, tax, insurance and permitting agents (A06, A07, A08, A11, A12) give **research-based guidance, not professional advice**. Their outputs should end with what a licensed Florida attorney, CPA, insurance agent or permit expediter must confirm.
- Handoffs that need several experts:
  - Site decision: A05 → A06, A08, A09, A12.
  - Menu and pricing: A17 ↔ A16, A09, A04.
  - Staffing budget: A19 ↔ A09, A07.
  - Launch plan: A20 → A21, A22, A15.
  - Buildout: A13 ↔ A14, A08, A09.
- Agents to add only if the concept needs them:
  - **Beverage-alcohol specialist** (for a day-to-night 2COP concept).
  - **Roastery operations specialist** (if roasting in-house).
  - **Franchise / multi-unit expansion advisor** (for later growth).
