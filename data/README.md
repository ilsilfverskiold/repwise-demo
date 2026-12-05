# Synthetic sales data

Twenty-three deals in the pipeline of **Tideline**: 13 open warm leads and 10 closed deals (3 won, 7 lost) that give the Deal Coach a history to learn from. Tideline is a fictional Stockholm SaaS company that sells demand forecasting and inventory planning. Every person, company, domain and phone number is invented; email domains use the reserved `.example` TLD so nothing can be sent by accident. "Today" in the data is 2026-12-05.

## What is here

| Path | What it holds |
|---|---|
| `seller.json` | Tideline: company facts, product modules, price list, pipeline stages, the sales team (with each rep's voice-memo style), competitors, reference customers |
| `materials/` | 16 pieces of collateral: pitch deck, demo deck, webinar, case studies, pricing sheet, security overview, ROI method, implementation playbook, integration guide, e-book, product sheets, mutual action plan template |
| `leads/<NN>-<slug>/lead.json` | The contact (role, budget authority, LinkedIn profile, rapport notes), the company, the buying committee, the deal (stage, amount, budget, MEDDIC, competitors, risks, next step) and the stage history |
| `leads/<NN>-<slug>/activities/` | One file per touchpoint, in date order: emails, phone calls (transcripts), online meetings (transcripts), in-person meetings (recorded transcript plus the rep's dictated voice memo) |
| `leads/<NN>-<slug>/documents/` | Proposals, ROI and TCO analyses, PoV results, mutual action plans, a signed order form |
| `STORYLINES.md` | The ground truth per deal: what happened and which signals are planted in the raw data (hidden blockers, rep over-optimism, budget gaps) |
| `coach/<year>-w<week>.json` | The Deal Coach's weekly report: recurring mistakes, postmortems of lost deals, act-now cards, rep coaching and playbook rules. Every quote in it must appear verbatim in the activity it cites |

Totals: 100 emails, 27 calls, 53 online meetings, 21 in-person meetings (18 recorded), 21 voice memos, 21 lead documents; about 177,000 words of transcripts. Closed deals 16-23 use a lighter format (fewer, shorter activities) than the open leads.

Pipeline: 1 new, 3 discovery, 2 qualified, 3 demo, 2 proposal, 2 negotiation, 3 closed won, 7 closed lost.

## Using it

- In the app: `getLeads()`, `getLead(idOrSlug)`, `getPipeline()`, `getSeller()`, `getMaterials()` from `src/lib/data.ts`; types in `src/lib/types.ts`.
- `npm run data:validate` checks structure, ids, cross-references, dates and stages, and that the coach report's lead references and quotes match the data.
- `npm run data:bundle` validates and writes everything into one file, `data/dataset.json` (gitignored), handy for feeding to an LLM.

To add or regenerate leads, follow `scripts/generation-guide.md`.
