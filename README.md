# Deal Intelligence Command Center

AI-powered deal intelligence platform combining 9 specialized OS systems (183 prompts) with live data, document generation, and negotiation simulation.

## Architecture

### Layer 1 — Data Engine
- Real estate data ingestion (comps, ARV, tax records, mortgage info, lien searches)
- Market analytics (absorption rates, days-on-market, rent comps)
- Financial modeling (amortization, IRR/NPV, Monte Carlo risk simulation)
- Legal compliance database (state-by-state due-on-sale rules)

### Layer 2 — Intelligence Engine (The Brain — 183 Prompts)
- 7-stage pipeline: Intake → Triage → Power Mapping → Counterparty Profiling → Deal Structuring → Go/No-Go → Post-Deal Extraction
- Negotiation simulator (AI plays counterparty based on psychological profile)
- Document generation (term sheets, LOIs, seller scripts, email sequences)
- Risk monitoring with kill-switch automation

### Layer 3 — Operations Engine
- Deal pipeline kanban with automated stage progression
- Self-Employed Edge OS (30 prompts) for solo business operations
- Master Edge OS (25 prompts) for capital deployment and momentum tracking
- EM-OS (40 prompts) for creative breakthroughs when deals stall
- Portfolio management across all deals
- Deal memory — learnings feed back into the system

## Source Systems (9 OS Collections, 183 Prompts Total)
1. **Creative Finance OS** — 9-prompt deal pipeline (real estate)
2. **Deal Closer OS** — 25-prompt negotiation intelligence
3. **Emotional Edge OS** — 25-prompt psychological intelligence
4. **Master Edge OS** — 25-prompt high-performance operations
5. **Self-Employed Edge OS** — 30-prompt solo business operations
6. **Problem Solver OS** — 5-prompt structured problem solving
7. **Emergent Edge OS** — 40-prompt emergence engine
8. **Operation Prompts Negotiation** — 24-prompt negotiation mechanics
9. **Creative Finance OS v2.2** — PDFs with fillable artifacts

## Integrations
- **Google Drive**: Auto-generated deal documents organized in deal folders
- **Google Sheets**: Live pipeline tracking with 5 tabs (Pipeline, Deal Scores, Risk Alerts, Counterparty Profiles, KPIs)
- **Gmail**: Automated seller email sequences
- **GitHub**: Code repository + CI/CD automation

## Backend Functions
- `dealTriageEngine` — Standalone 5-stage pipeline analysis
- `dealIntelFull` — Full integration: pipeline + Google Drive docs + Sheets sync + Gmail

## Google Drive Structure
```
Deal Intelligence Command Center/
├── Active Deals/
├── Deal Artifacts/
│   └── {Deal Name}/
│       ├── Triage Report
│       ├── Go/No-Go Certificate
│       └── Power Map
├── Seller Scripts/
├── Email Templates/
├── State Risk Guide/
├── Pipeline Data/
│   └── Deal Intelligence Pipeline Tracker (Google Sheet)
├── Business Operations/
└── Negotiation Simulations/
```
