# Repwise

An AI sales coach for B2B sales managers. Repwise reads the CRM together with customer emails and call and meeting transcripts, finds open deals that are repeating the mistakes that lost earlier deals, and shows each finding with the quote it is based on.

**Live demo:** https://repwise-demo-lac.vercel.app/

| Page | Link |
| --- | --- |
| Landing page | https://repwise-demo-lac.vercel.app/ |
| Deal Coach (weekly report for the team) | https://repwise-demo-lac.vercel.app/coach |
| Deal review (one deal, with findings, transcripts and buying group) | https://repwise-demo-lac.vercel.app/deals/01-fjallgard-livs |

The project brief for the hackathon jury is in [PROJECT.md](PROJECT.md).

## What is real in the demo

Everything runs on a synthetic dataset: Tideline, a fictional company selling demand-planning software, with 4 account executives, 23 deals and 201 emails, calls and meetings. No real customer data is used.

- **Computed from the records:** deal metrics, stage conversion, follow-up flags, rep comparisons, the coaching-loop figures, stage timelines and each deal's rubric.
- **Written in advance:** the coaching findings, lost-deal postmortems and won-deal analyses, in the format the AI will produce. A validation script checks every quote word for word against its source.
- **Not built yet:** CRM, email and call-recorder connections, and the AI pipeline that writes the weekly report. The pilot form sends nothing.

## Run it locally

Requires Node.js 24 or newer.

```bash
npm install
npm run dev            # http://localhost:3000
npm run data:validate  # check the dataset and the coach report quotes
npm run build          # production build; every page is prerendered
```

## Where things are

```
data/
  seller.json            the selling company, team and product
  leads/<deal>/          one folder per deal: lead.json, activities/, documents/
  coach/2026-w49.json    the weekly coach report (findings, postmortems, wins, rules)
  coach/deals/           hand-written deal reviews (one so far: Fjällgård)
  README.md              the data model; STORYLINES.md has each deal's story
scripts/validate-data.mjs  schema, reference and verbatim-quote checks
src/lib/                 loaders that turn the data into page data (coach, landing, deal reviews)
src/app/                 routes: / (landing), /coach, /deals/[slug]
src/components/          landing, coach and deal page components
```

Pages read only from `data/` through the loaders in `src/lib`, so real data can replace the sample files without changing the pages.

Built with Next.js 16 (App Router, Cache Components), React 19 and the Nocturne design system.
