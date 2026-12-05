# Synthetic sales data

Fifteen warm leads in the pipeline of **Tideline**, a fictional Stockholm SaaS company that sells demand forecasting and inventory planning. Every person, company, domain and phone number is invented; email domains use the reserved `.example` TLD so nothing can be sent by accident. "Today" in the data is 2026-12-05.

## What is here

| Path | What it holds |
|---|---|
| `seller.json` | Tideline: company facts, product modules, price list, pipeline stages, the sales team (with each rep's voice-memo style), competitors, reference customers |
| `materials/` | 16 pieces of collateral: pitch deck, demo deck, webinar, case studies, pricing sheet, security overview, ROI method, implementation playbook, integration guide, e-book, product sheets, mutual action plan template |
| `leads/<NN>-<slug>/lead.json` | The contact (role, budget authority, LinkedIn profile, rapport notes), the company, the buying committee, the deal (stage, amount, budget, MEDDIC, competitors, risks, next step) and the stage history |
| `leads/<NN>-<slug>/activities/` | One file per touchpoint, in date order: emails, phone calls (transcripts), online meetings (transcripts), in-person meetings (recorded transcript plus the rep's dictated voice memo) |
| `leads/<NN>-<slug>/documents/` | Proposals, ROI and TCO analyses, PoV results, mutual action plans, a signed order form |
| `STORYLINES.md` | The ground truth per deal: what happened and which signals are planted in the raw data (hidden blockers, rep over-optimism, budget gaps) |

Totals: 70 emails, 21 calls, 33 online meetings, 15 in-person meetings (12 recorded), 15 voice memos, 15 lead documents; about 140,000 words of transcripts.

Pipeline: 1 new, 3 discovery, 2 qualified, 3 demo, 2 proposal, 2 negotiation, 1 closed won, 1 closed lost.

## Using it

- In the app: `getLeads()`, `getLead(idOrSlug)`, `getPipeline()`, `getSeller()`, `getMaterials()` from `src/lib/data.ts`; types in `src/lib/types.ts`.
- `npm run data:validate` checks structure, ids, cross-references, dates and stages.
- `npm run data:bundle` validates and writes everything into one file, `data/dataset.json` (gitignored), handy for feeding to an LLM.

To add or regenerate leads, follow `scripts/generation-guide.md`.
