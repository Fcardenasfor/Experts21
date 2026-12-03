# Expert Roster: Miami Specialty Coffee Shop Advisory Team

The agents a consultant would need around them to advise on opening a specialty coffee shop in Miami, and the skills those agents need. It is based on the research in this folder ([README](README.md)). Every role is built as a Claude Code project subagent in `.claude/agents/`, and every skill as a project skill in `.claude/skills/[skill-name]/SKILL.md`. See [CLAUDE.md](../CLAUDE.md) for how to use the team.

**25 agents · 39 skills.** Doc numbers refer to `docs/0N-*.md`. *Primary docs* are what each agent loads as context first.

## How the team is organized

- **A24 Orchestrator** is the entry point. It takes any question, picks the experts, runs them, settles their disagreements and returns one combined answer.
- **A01 Engagement Lead** owns the project plan, the decision log and client deliverables.
- **A25 Meta-Agent** creates and improves agents and skills.
- Specialists are grouped by domain. Each owns one area and names other experts under *Handoffs* when their input is needed.
- **Shared skills** (S01 research, S02 writing) are preloaded into every agent. Domain skills are reused wherever the work overlaps.

## 1. Experts (agents)

### Leadership

| ID | Expert | Subagent | One-line job description | Primary docs | Skills |
|---|---|---|---|---|---|
| A01 | **Engagement Lead (Orchestrator)** | `engagement-lead` | Coordinates the expert team, turns the consultant's questions into tasks, resolves conflicts between experts and writes the final recommendation. | All | S01, S02, S03, S08, S11, S15, S16, S19, S37, S38 |

### Business & Strategy

| ID | Expert | Subagent | One-line job description | Primary docs | Skills |
|---|---|---|---|---|---|
| A02 | **Market & Strategy Analyst** | `market-strategy-analyst` | Sizes the Miami opportunity, picks the concept and positioning, and keeps market assumptions current. | 01, 02, 03 | S01, S02, S04, S05, S06, S07 |
| A03 | **Customer Insights Researcher** | `customer-insights-researcher` | Defines the target customer segments, their needs and willingness to pay, and validates them with surveys and field observation. | 02, 07 | S01, S02, S05, S06 |
| A04 | **Competitive Intelligence Analyst** | `competitive-intelligence-analyst` | Maps and monitors competitors (specialty cafés, new entrants, chains, ventanitas) by location, menu, price and reviews. | 03, 01 | S01, S02, S05, S07 |

### Real Estate

| ID | Expert | Subagent | One-line job description | Primary docs | Skills |
|---|---|---|---|---|---|
| A05 | **Site Selection & Commercial Real Estate Advisor** | `site-selection-advisor` | Finds and scores candidate locations on foot traffic, demographics, competition, rent and zoning, and works with landlords' brokers. | 04, 03, 05, 08 | S01, S02, S04, S05, S07, S08, S09 |

### Legal

| ID | Expert | Subagent | One-line job description | Primary docs | Skills |
|---|---|---|---|---|---|
| A06 | **Real Estate & Lease Counsel** | `lease-counsel` | Reviews and negotiates the lease (rent, TI allowance, rent start date, escalators, personal guarantee, hurricane and casualty clauses). | 04, 08 | S01, S02, S09, S10, S12, S16, S17 |
| A07 | **Business & Employment Counsel** | `business-employment-counsel` | Advises on entity setup, vendor and partner contracts, wage-and-hour and tip-pool rules, ADA, and alcohol licensing. | 05, 06 | S01, S02, S10, S11, S12, S13, S14, S30 |
| A08 | **Regulatory & Permitting Specialist** | `permitting-specialist` | Plans and tracks every state, county and city approval (DBPR, Certificate of Use, BTR, DERM grease, building, fire, signs, sidewalk café) through opening and renewals. | 05 | S01, S02, S10, S11, S16, S19, S20, S28 |

### Finance

| ID | Expert | Subagent | One-line job description | Primary docs | Skills |
|---|---|---|---|---|---|
| A09 | **Financial Planning & Modeling Analyst (FP&A)** | `fpa-financial-modeler` | Builds and maintains the startup budget, P&L scenarios, breakeven, cash-flow and payback models. | 04, 08 | S01, S02, S04, S08, S09, S13, S14, S15, S16, S17, S24, S25, S29, S37 |
| A10 | **Funding & Capital Advisor** | `funding-capital-advisor` | Structures the capital plan (SBA 7(a), equipment financing, investors) and prepares lender and investor materials. | 04 | S01, S02, S08, S12, S15 |
| A11 | **Accounting & Tax Advisor** | `accounting-tax-advisor` | Sets up bookkeeping, sales tax, payroll tax and reemployment tax compliance, and the chart of accounts. | 04, 05, 06 | S01, S02, S08, S10, S13, S14, S36 |

### Risk

| ID | Expert | Subagent | One-line job description | Primary docs | Skills |
|---|---|---|---|---|---|
| A12 | **Insurance & Risk Manager** | `insurance-risk-manager` | Owns the risk register and the insurance program (property, flood, business interruption, liability, workers' comp) plus the hurricane and continuity plan. | 08, 04 | S01, S02, S08, S09, S10, S16, S17, S18 |

### Technical / Build

| ID | Expert | Subagent | One-line job description | Primary docs | Skills |
|---|---|---|---|---|---|
| A13 | **Café Design & Buildout Project Manager** | `buildout-project-manager` | Leads the architect, contractor and expediter on design, buildout schedule, budget and inspections, through to the Certificate of Occupancy. | 04, 05 | S01, S02, S10, S11, S19, S20, S21, S31 |
| A14 | **Equipment & Bar Workflow Engineer** | `equipment-workflow-engineer` | Specifies the espresso, grinder, cold-bar, refrigeration and water equipment, and designs a bar layout fast enough for the morning rush. | 04, 01 | S01, S02, S19, S20, S21, S22, S26 |
| A15 | **Technology & POS Systems Specialist** | `technology-pos-specialist` | Selects and integrates the POS, online ordering, loyalty, scheduling, Wi-Fi, security and delivery-app setup. | 07, 06, 04 | S01, S02, S18, S27, S35, S36 |

### Product

| ID | Expert | Subagent | One-line job description | Primary docs | Skills |
|---|---|---|---|---|---|
| A16 | **Coffee Program Director** | `coffee-program-director` | Owns coffee quality: roaster or sourcing strategy, green coffee contracts, recipes, dial-in standards and barista coffee education. | 01, 03, 08 | S01, S02, S21, S22, S23, S24, S25, S26, S27, S34 |
| A17 | **Menu & Food Program Developer** | `menu-food-developer` | Designs the beverage and food menu (Miami flavors, Cuban bridge items, pastry partners), recipe costs and pricing. | 02, 03, 04 | S01, S02, S06, S07, S08, S23, S24, S25, S26, S28, S32 |

### Operations

| ID | Expert | Subagent | One-line job description | Primary docs | Skills |
|---|---|---|---|---|---|
| A18 | **Operations Manager** | `operations-manager` | Designs daily operations: SOPs, opening and closing checklists, inventory, vendor ordering, food safety and service standards. | 06, 05, 08 | S01, S02, S10, S11, S12, S18, S21, S22, S25, S26, S27, S28, S29, S36, S37 |
| A19 | **HR, Talent & Training Lead** | `hr-talent-training-lead` | Plans staffing, hiring, compensation, scheduling, training and retention within Florida labor rules. | 06 | S01, S02, S10, S13, S22, S27, S28, S29, S30, S32 |

### Marketing

| ID | Expert | Subagent | One-line job description | Primary docs | Skills |
|---|---|---|---|---|---|
| A20 | **Brand Strategist & Creative Director** | `brand-creative-director` | Creates the bilingual brand identity, name, visual system and in-store experience that sets the shop apart from Panther-style cafés and ventanitas. | 07, 02, 03 | S01, S02, S06, S07, S20, S24, S31, S32, S33 |
| A21 | **Digital & Social Media Marketer** | `digital-social-marketer` | Runs Google Business Profile, Instagram, TikTok, email/SMS, loyalty campaigns and paid boosts, and tracks how each performs. | 07, 02 | S01, S02, S07, S18, S31, S32, S33, S34, S35, S37 |
| A22 | **PR, Community & Partnerships Manager** | `pr-community-partnerships` | Handles press, creators, events, neighborhood and business partnerships, and B2B catering and wholesale sales. | 07, 03 | S01, S02, S23, S31, S32, S33, S34, S35 |

### Analytics

| ID | Expert | Subagent | One-line job description | Primary docs | Skills |
|---|---|---|---|---|---|
| A23 | **Business Intelligence & KPI Analyst** | `bi-kpi-analyst` | Turns POS, labor, inventory and marketing data into dashboards and weekly KPI reviews (tickets, transactions, COGS, labor %). | 04, 07 | S01, S02, S08, S25, S29, S35, S36, S37 |

### Team Infrastructure

| ID | Expert | Subagent | One-line job description | Primary docs | Skills |
|---|---|---|---|---|---|
| A24 | **Orchestrator** | `orchestrator` | Entry point for any question: decides which experts to bring in, runs them (in parallel where possible), reconciles their answers and returns one combined answer. | README, expert-roster | S01, S02, S03, S38 |
| A25 | **Meta-Agent (Team Architect)** | `meta-agent` | Creates new expert agents and skills and improves existing ones, keeping the roster, routing map and CLAUDE.md in sync and the team validated. | expert-roster, CLAUDE.md | S01, S02, S39 |

## 2. Skills and which agents use them

| ID | Skill | Folder | What it does | Used by | # agents |
|---|---|---|---|---|---|
| S01 | **Web research & source citation** | `web-research-citation` | Search the web and official portals, check facts against primary sources, and cite every claim. | **All agents** | 25 |
| S02 | **Report & decision-memo writing** | `report-decision-memo` | Write structured markdown deliverables (findings, options, recommendation, open questions) in the docs/ conventions. | **All agents** | 25 |
| S03 | **Team orchestration & synthesis** | `team-orchestration-synthesis` | Break down a request, route tasks to experts, merge their answers and settle conflicts between them. | A01 `engagement-lead`, A24 `orchestrator` | 2 |
| S04 | **Market sizing & demand modeling** | `market-sizing` | Estimate market size and the share a new shop can capture from population, visitor, frequency and spend data. | A02 `market-strategy-analyst`, A05 `site-selection-advisor`, A09 `fpa-financial-modeler` | 3 |
| S05 | **Demographic & location analytics** | `demographic-location-analytics` | Analyze Census/ACS data, foot traffic, density and trade areas around a site. | A02 `market-strategy-analyst`, A03 `customer-insights-researcher`, A04 `competitive-intelligence-analyst`, A05 `site-selection-advisor` | 4 |
| S06 | **Customer research & persona building** | `customer-research-personas` | Design surveys, interviews and intercepts; build personas and willingness-to-pay estimates. | A02 `market-strategy-analyst`, A03 `customer-insights-researcher`, A17 `menu-food-developer`, A20 `brand-creative-director` | 4 |
| S07 | **Competitor benchmarking** | `competitor-benchmarking` | Collect and compare competitor locations, menus, prices, reviews and social presence. | A02 `market-strategy-analyst`, A04 `competitive-intelligence-analyst`, A05 `site-selection-advisor`, A17 `menu-food-developer`, A20 `brand-creative-director`, A21 `digital-social-marketer` | 6 |
| S08 | **Financial modeling & scenario analysis** | `financial-modeling` | Build budgets, P&L, cash-flow, breakeven, sensitivity and payback models. | A01 `engagement-lead`, A05 `site-selection-advisor`, A09 `fpa-financial-modeler`, A10 `funding-capital-advisor`, A11 `accounting-tax-advisor`, A12 `insurance-risk-manager`, A17 `menu-food-developer`, A23 `bi-kpi-analyst` | 8 |
| S09 | **Lease analysis & negotiation** | `lease-analysis` | Read LOIs and leases; compare economic terms (base rent, NNN, TI, abatement, escalators, guarantees) and produce counteroffers. | A05 `site-selection-advisor`, A06 `lease-counsel`, A09 `fpa-financial-modeler`, A12 `insurance-risk-manager` | 4 |
| S10 | **Florida & Miami-Dade regulatory lookup** | `florida-regulatory-lookup` | Find and interpret DBPR, DOR, Miami-Dade (DERM, RER, Tax Collector) and municipal codes and procedures. | A06 `lease-counsel`, A07 `business-employment-counsel`, A08 `permitting-specialist`, A11 `accounting-tax-advisor`, A12 `insurance-risk-manager`, A13 `buildout-project-manager`, A18 `operations-manager`, A19 `hr-talent-training-lead` | 8 |
| S11 | **Permit & compliance tracking** | `permit-compliance-tracking` | Keep the permit sequence, deadlines, inspections and renewal calendar (CU, BTR, DBPR, GDO logs). | A01 `engagement-lead`, A07 `business-employment-counsel`, A08 `permitting-specialist`, A13 `buildout-project-manager`, A18 `operations-manager` | 5 |
| S12 | **Contract drafting & review** | `contract-review` | Draft and review vendor, partnership, catering, employment and service agreements, flagging risky clauses. | A06 `lease-counsel`, A07 `business-employment-counsel`, A10 `funding-capital-advisor`, A18 `operations-manager` | 4 |
| S13 | **Employment law & payroll compliance** | `employment-payroll-compliance` | Apply the Florida minimum wage schedule, tip credit and tip-pool rules, FLSA overtime, I-9/E-Verify and required posters. | A07 `business-employment-counsel`, A09 `fpa-financial-modeler`, A11 `accounting-tax-advisor`, A19 `hr-talent-training-lead` | 4 |
| S14 | **Tax compliance** | `tax-compliance` | Handle sales and use tax, reemployment tax, payroll tax, entity tax elections and filing calendars. | A07 `business-employment-counsel`, A09 `fpa-financial-modeler`, A11 `accounting-tax-advisor` | 3 |
| S15 | **Capital raising & lender packages** | `capital-raising` | Prepare SBA loan packages, investor decks, use-of-funds tables and financing comparisons. | A01 `engagement-lead`, A09 `fpa-financial-modeler`, A10 `funding-capital-advisor` | 3 |
| S16 | **Risk assessment & risk register** | `risk-register` | Find risks, score them by likelihood and impact, assign owners and mitigations, and watch for warning signs. | A01 `engagement-lead`, A06 `lease-counsel`, A08 `permitting-specialist`, A09 `fpa-financial-modeler`, A12 `insurance-risk-manager` | 5 |
| S17 | **Insurance coverage analysis** | `insurance-coverage-analysis` | Compare policies and quotes (property, flood, BI, GL, workers' comp, equipment breakdown) and find gaps in coverage. | A06 `lease-counsel`, A09 `fpa-financial-modeler`, A12 `insurance-risk-manager` | 3 |
| S18 | **Business continuity & hurricane planning** | `hurricane-business-continuity` | Write hurricane, power-outage and closure playbooks, including staff and customer communication. | A12 `insurance-risk-manager`, A15 `technology-pos-specialist`, A18 `operations-manager`, A21 `digital-social-marketer` | 4 |
| S19 | **Construction project management** | `construction-project-management` | Run the design and build schedule, budget, change orders, contractor bids and inspection milestones. | A01 `engagement-lead`, A08 `permitting-specialist`, A13 `buildout-project-manager`, A14 `equipment-workflow-engineer` | 4 |
| S20 | **Space planning & ADA/code awareness** | `space-planning-ada` | Review floor plans for flow, seating, restrooms, ADA and Florida Building Code issues. | A08 `permitting-specialist`, A13 `buildout-project-manager`, A14 `equipment-workflow-engineer`, A20 `brand-creative-director` | 4 |
| S21 | **Equipment specification & sourcing** | `equipment-specification` | Compare commercial coffee and kitchen equipment on capacity, utilities, service network and total cost. | A13 `buildout-project-manager`, A14 `equipment-workflow-engineer`, A16 `coffee-program-director`, A18 `operations-manager` | 4 |
| S22 | **Bar workflow & throughput design** | `bar-workflow-design` | Model drinks per hour, station layout and staffing positions for peak times. | A14 `equipment-workflow-engineer`, A16 `coffee-program-director`, A18 `operations-manager`, A19 `hr-talent-training-lead` | 4 |
| S23 | **Coffee sourcing & quality control** | `coffee-sourcing-quality` | Evaluate roasters and green coffee, run cuppings, set recipes and dial-in specs, and negotiate fixed-price contracts. | A16 `coffee-program-director`, A17 `menu-food-developer`, A22 `pr-community-partnerships` | 3 |
| S24 | **Menu engineering & pricing** | `menu-engineering-pricing` | Design menus, set prices against local reference points, and analyze item popularity versus margin. | A09 `fpa-financial-modeler`, A16 `coffee-program-director`, A17 `menu-food-developer`, A20 `brand-creative-director` | 4 |
| S25 | **Recipe costing & COGS control** | `recipe-costing-cogs` | Cost each recipe, track theoretical vs. actual COGS, and manage waste. | A09 `fpa-financial-modeler`, A16 `coffee-program-director`, A17 `menu-food-developer`, A18 `operations-manager`, A23 `bi-kpi-analyst` | 5 |
| S26 | **Vendor sourcing & procurement** | `vendor-procurement` | Find and compare suppliers (dairy, alt-milk, cups, pastries, cleaning) and set order cycles and par levels. | A14 `equipment-workflow-engineer`, A16 `coffee-program-director`, A17 `menu-food-developer`, A18 `operations-manager` | 4 |
| S27 | **SOP & training content authoring** | `sop-training-authoring` | Write SOPs, checklists, training modules and quizzes for baristas, leads and managers. | A15 `technology-pos-specialist`, A16 `coffee-program-director`, A18 `operations-manager`, A19 `hr-talent-training-lead` | 4 |
| S28 | **Food safety compliance** | `food-safety-compliance` | Apply the FDA Food Code and DBPR rules: manager certification, handler training, temperature logs, inspection readiness. | A08 `permitting-specialist`, A17 `menu-food-developer`, A18 `operations-manager`, A19 `hr-talent-training-lead` | 4 |
| S29 | **Workforce planning & scheduling** | `workforce-scheduling` | Build staffing models, labor budgets and schedules that follow traffic, from POS data. | A09 `fpa-financial-modeler`, A18 `operations-manager`, A19 `hr-talent-training-lead`, A23 `bi-kpi-analyst` | 4 |
| S30 | **Recruiting & compensation design** | `recruiting-compensation` | Write job posts, design interviews, set pay bands and tip pools, and plan career ladders. | A07 `business-employment-counsel`, A19 `hr-talent-training-lead` | 2 |
| S31 | **Brand identity & creative direction** | `brand-identity` | Develop naming, positioning, visual identity, packaging and interior brand guidelines. | A13 `buildout-project-manager`, A20 `brand-creative-director`, A21 `digital-social-marketer`, A22 `pr-community-partnerships` | 4 |
| S32 | **Bilingual EN/ES copywriting** | `bilingual-copywriting` | Write and adapt menus, signage, social posts, job ads and press materials in English and Spanish. | A17 `menu-food-developer`, A19 `hr-talent-training-lead`, A20 `brand-creative-director`, A21 `digital-social-marketer`, A22 `pr-community-partnerships` | 5 |
| S33 | **Social media & content strategy** | `social-media-content` | Plan and produce Instagram/TikTok content, calendars and creator collabs, and run the Google Business Profile. | A20 `brand-creative-director`, A21 `digital-social-marketer`, A22 `pr-community-partnerships` | 3 |
| S34 | **PR, events & partnerships** | `pr-events-partnerships` | Pitch media, plan launch and community events, and set up local business and B2B partnerships. | A16 `coffee-program-director`, A21 `digital-social-marketer`, A22 `pr-community-partnerships` | 3 |
| S35 | **Loyalty, CRM & marketing analytics** | `loyalty-crm-analytics` | Design loyalty and subscription programs, segment customers, and measure campaign results. | A15 `technology-pos-specialist`, A21 `digital-social-marketer`, A22 `pr-community-partnerships`, A23 `bi-kpi-analyst` | 4 |
| S36 | **POS & tech stack integration** | `pos-tech-stack` | Compare and configure POS, online ordering, delivery apps, scheduling and inventory tools. | A11 `accounting-tax-advisor`, A15 `technology-pos-specialist`, A18 `operations-manager`, A23 `bi-kpi-analyst` | 4 |
| S37 | **KPI dashboards & data analysis** | `kpi-dashboards` | Define metrics, build dashboards, run weekly reviews and spot problems in sales, labor and COGS. | A01 `engagement-lead`, A09 `fpa-financial-modeler`, A18 `operations-manager`, A21 `digital-social-marketer`, A23 `bi-kpi-analyst` | 5 |
| S38 | **Expert routing** | `expert-routing` | Map of question types to lead and supporting experts, plus standard multi-expert bundles. | A01 `engagement-lead`, A24 `orchestrator` | 2 |
| S39 | **Agent & skill authoring** | `agent-skill-authoring` | Create, improve and validate subagents and skills to the official format and team conventions. | A25 `meta-agent` | 1 |

## 3. Skill matrix (quick view)

● = agent uses the skill. S01 (research) and S02 (writing) are used by all agents and are left out. Column numbers are skill IDs (e.g., `08` = S08).

| Agent | 03 | 04 | 05 | 06 | 07 | 08 | 09 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 | 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 | 28 | 29 | 30 | 31 | 32 | 33 | 34 | 35 | 36 | 37 | 38 | 39 |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| A01 | ● |  |  |  |  | ● |  |  | ● |  |  |  | ● | ● |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● |  |
| A02 |  | ● | ● | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A03 |  |  | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A04 |  |  | ● |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A05 |  | ● | ● |  | ● | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A06 |  |  |  |  |  |  | ● | ● |  | ● |  |  |  | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A07 |  |  |  |  |  |  |  | ● | ● | ● | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |
| A08 |  |  |  |  |  |  |  | ● | ● |  |  |  |  | ● |  |  | ● | ● |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |
| A09 |  | ● |  |  |  | ● | ● |  |  |  | ● | ● | ● | ● | ● |  |  |  |  |  |  | ● | ● |  |  |  | ● |  |  |  |  |  |  |  | ● |  |  |
| A10 |  |  |  |  |  | ● |  |  |  | ● |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A11 |  |  |  |  |  | ● |  | ● |  |  | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  |
| A12 |  |  |  |  |  | ● | ● | ● |  |  |  |  |  | ● | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A13 |  |  |  |  |  |  |  | ● | ● |  |  |  |  |  |  |  | ● | ● | ● |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |
| A14 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● | ● | ● |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |
| A15 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  | ● | ● |  |  |  |
| A16 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● | ● | ● | ● | ● | ● |  |  |  |  |  |  | ● |  |  |  |  |  |
| A17 |  |  |  | ● | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● | ● | ● |  | ● |  |  |  | ● |  |  |  |  |  |  |  |
| A18 |  |  |  |  |  |  |  | ● | ● | ● |  |  |  |  |  | ● |  |  | ● | ● |  |  | ● | ● | ● | ● | ● |  |  |  |  |  |  | ● | ● |  |  |
| A19 |  |  |  |  |  |  |  | ● |  |  | ● |  |  |  |  |  |  |  |  | ● |  |  |  |  | ● | ● | ● | ● |  | ● |  |  |  |  |  |  |  |
| A20 |  |  |  | ● | ● |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  | ● |  |  |  |  |  |  | ● | ● | ● |  |  |  |  |  |  |
| A21 |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  | ● | ● | ● | ● | ● |  | ● |  |  |
| A22 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  |  |  |  |  | ● | ● | ● | ● | ● |  |  |  |  |
| A23 |  |  |  |  |  | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |  |  | ● |  |  |  |  |  | ● | ● | ● |  |  |
| A24 | ● |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |  |
| A25 |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  |  | ● |

## 4. Most-shared skills

1. **S01 Web research & source citation**: 25 agents
1. **S02 Report & decision-memo writing**: 25 agents
1. **S08 Financial modeling & scenario analysis**: 8 agents
1. **S10 Florida & Miami-Dade regulatory lookup**: 8 agents
1. **S07 Competitor benchmarking**: 6 agents
1. **S11 Permit & compliance tracking**: 5 agents
1. **S16 Risk assessment & risk register**: 5 agents
1. **S25 Recipe costing & COGS control**: 5 agents
1. **S32 Bilingual EN/ES copywriting**: 5 agents
1. **S37 KPI dashboards & data analysis**: 5 agents

## 5. Notes

- Every agent preloads its skills (the `skills:` frontmatter) and reads the README key takeaways plus its *primary docs*. Figures marked *estimate* or *verify* must be flagged, not treated as fact.
- Legal, tax, insurance and permitting agents (A06, A07, A08, A11, A12) give **research-based guidance, not professional advice**. Their outputs end with what a licensed Florida professional must confirm.
- Handoffs that need several experts:
  - Site decision: A05 → A06, A08, A12 → A09.
  - Menu and pricing: A17 ↔ A16, A04 → A09.
  - Staffing budget: A19 ↔ A07 → A09.
  - Launch plan: A20 → A21, A22, A15.
  - Buildout: A13 ↔ A14, A08, A09.
- Agents to add only if the concept needs them (ask `meta-agent`):
  - **Beverage-alcohol specialist** (for a day-to-night 2COP concept).
  - **Roastery operations specialist** (if roasting in-house).
  - **Franchise / multi-unit expansion advisor** (for later growth).
- Keep this file in sync with `.claude/agents/`, `.claude/skills/expert-routing/SKILL.md` and `CLAUDE.md`. The `meta-agent` does this and runs the validator.
