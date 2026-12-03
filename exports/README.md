# Exports

Standalone packages of team agents, for use outside this repository.

## accounting-tax-advisor.zip
Nadia, the Accounting & Tax Advisor, packaged as a Claude skill.

**Contents** (one folder, `accounting-tax-advisor/`):
| Path | What it is |
|---|---|
| `SKILL.md` | Frontmatter (`name`, `description` only) plus Nadia's personality, mission, workflow, default figures, output format and guardrails |
| `references/` | Her 7 team skills: tax compliance, payroll compliance, Florida regulatory lookup, financial modeling, POS stack, research/citation, answer format |
| `knowledge/` | Her client documents (currently `wynwood-tax-notes.md`) |
| `research/` | The research she relies on: README key takeaways, 04 costs, 05 permits and taxes, 06 staffing |

**Upload:** In Claude, open **Customize > Skills**, add a skill, and upload `accounting-tax-advisor.zip`. Then ask, for example, "Use the accounting-tax-advisor skill: what should we verify first on the Wynwood setup?"

**Rebuild after changes** (new knowledge files, edited agent or skills, updated research):
```bash
python3 exports/package_accounting_skill.py
```
Then upload the new zip to replace the old one.

**Note:** the zip contains the client's financial assumptions from `knowledge/`. Share it only with people who should see them.
