# How the synthetic sales data is written

Instructions for whoever (human or agent) writes or extends the dataset in `/data`. The schema in `src/lib/types.ts` is authoritative; the storylines in `data/STORYLINES.md` are the ground truth for each deal; the seller, prices and team are in `data/seller.json`.

## Files

```
data/
  seller.json                      Tideline: company, product, price list, stages, team, competitors, references
  STORYLINES.md                    the plot of each deal and what the raw data should reveal
  materials/<material-id>.json     the seller's collateral library (type Material)
  leads/<NN>-<slug>/
    lead.json                      type LeadRecord: person, company, stakeholders, deal, stageHistory
    documents/<doc-id>.json        type LeadDocument (proposals, ROI analyses, ...)
    activities/NNN-YYYY-MM-DD-<type>-<short-slug>.json   one Activity per file
```

- Activity file names: `001-2026-08-19-email-referral-intro.json`, `003-2026-08-26-call-discovery.json`, `006-2026-09-23-in-person-warehouse-demo.json`. `NNN` is the activity's sequence number in date order; the type part is `email`, `call`, `online-meeting` or `in-person`.
- Ids: activity `a-NN-NNN` (lead number + the file's sequence number), person `p-NN`, company `c-NN`, deal `deal-NN`, stakeholders `s-NN-1`, `s-NN-2`, ..., documents as named in the storyline (`doc-01-proposal-v1`). External people who are not stakeholders (a partner, a reference customer, a lawyer) may use `ext-<name>` as `personId`.
- Write JSON with 2-space indentation, UTF-8, real characters (å, ä, ö, ø, æ, ü), no comments.

## Material ids (the collateral library)

Use these ids in `relatedMaterialIds` and email attachments. Content lives in `data/materials/<id>.json`.

| id | title | type, format |
|---|---|---|
| mat-pitch-deck | Tideline Company Presentation 2026 | pitch_deck, pptx (`Tideline_Company_Presentation_2026.pptx`) |
| mat-demo-deck | Tideline Platform Demo Walkthrough | demo_deck, pptx (`Tideline_Demo_Walkthrough.pptx`) |
| mat-one-pager | Tideline at a Glance | one_pager, pdf (`Tideline_at_a_Glance.pdf`) |
| mat-case-norrlands | Case Study: Norrlands Dagligvaror, 31% less fresh waste | case_study, pdf (`Tideline_Case_Norrlands_Dagligvaror.pdf`) |
| mat-case-ekberg | Case Study: Ekberg Industri, spare-parts service level 88% to 96% | case_study, pdf (`Tideline_Case_Ekberg_Industri.pdf`) |
| mat-case-wildfern | Case Study: Wild Fern Apparel, markdowns down 24% | case_study, pdf (`Tideline_Case_Wild_Fern_Apparel.pdf`) |
| mat-pricing | Pricing & Packaging 2026 | pricing_sheet, pdf (`Tideline_Pricing_2026.pdf`) |
| mat-security | Security & Compliance Overview | whitepaper, pdf (`Tideline_Security_Compliance_Overview.pdf`) |
| mat-roi | ROI & Business Case Methodology | guide, xlsx (`Tideline_ROI_Calculator.xlsx`) |
| mat-implementation | Implementation Playbook: 12-Week Rollout | guide, pdf (`Tideline_Implementation_Playbook.pdf`) |
| mat-integrations | Integration Guide: ERP & E-commerce Connectors and API | guide, pdf (`Tideline_Integration_Guide.pdf`) |
| mat-map-template | Mutual Action Plan Template | template, docx (`Tideline_Mutual_Action_Plan_Template.docx`) |
| mat-ebook-distributors | E-book: Inventory Planning for Distributors After the Boom | ebook, pdf (`Tideline_Ebook_Distributors_After_the_Boom.pdf`) |
| mat-webinar-volatile | Webinar: Forecasting in Volatile Categories (15 Sep 2026) | webinar, video (`Tideline_Webinar_Volatile_Categories_2026-09-15.mp4`) |
| mat-fresh-module | Tideline Fresh: Product Sheet | product_sheet, pdf (`Tideline_Fresh_Product_Sheet.pdf`) |
| mat-health-check | Forecast Health Check: What You Get | product_sheet, pdf (`Tideline_Forecast_Health_Check.pdf`) |

## Check your work

Run `/Users/idasilfverskiold/.nvm/versions/node/v26.14.0/bin/node scripts/validate-data.mjs <lead-slug> ...` from the project root and fix every error. Warnings about weekends or speakers are worth a look. Material ids are only checked once materials exist.

## Hard rules

- **Fictional only.** People, companies, domains, phone numbers and news are invented. Universities may be real. Employers in LinkedIn histories must be fictional companies. Real software products (SAP, Microsoft Dynamics, Shopify, Teams, Zoom, Excel, Power BI) may be named neutrally as tools; never make negative factual claims about a real company or product. News sources are generic ("Company press release", "Regional business press", "Trade press", "Company LinkedIn page"), never a real publication.
- **Addresses:** every email address and domain uses the `.example` TLD (`henrik.dahl@fjallgardlivs.example`, `sofia.lindgren@tideline.example`). Websites `https://www.<domain>`. LinkedIn URLs `https://www.linkedin.example/in/<first>-<last>` and company pages `https://www.linkedin.example/company/<slug>`.
- **Phones:** Sweden `+46 70 174 06 xx` (xx 05-99), UK `+44 7700 900 xxx`, other countries the country code followed by a pattern containing `000`, e.g. `+47 400 00 1xx`, `+49 151 0000 xxxx`, `+358 40 000 0xxx`.
- **Dates:** today is 2026-12-05. Activities are on or before 2026-12-04 and on weekdays, at plausible local times (meetings on the hour or half hour, emails at any office time; a few late-evening ones where the storyline says so). Use the right UTC offset (see STORYLINES.md: summer time ends 2026-10-25). Times after today appear only in `nextStep`, action items and text.
- **Numbers must agree** with `seller.json` and the storyline: prices, discounts, tiers, budgets, results of backtests, dates. `deal.amount.tcv = annual × termYears × (1 − discountPercent/100) + implementation`. For open deals, `termYears` is what is currently on the table.
- **Stages:** `stageHistory` starts with `new` and ends with the deal's current stage (`exitedAt: null`); each `exitedAt` equals the next `enteredAt`; `triggerActivityId` is the activity that moved it. Every activity's `stageAtTime` is the stage it happened in (the triggering activity may carry either the old or the new stage; use the new one).
- **Language:** English throughout, as these teams work in English. Local colour is welcome: greetings ("Hej Sofia", "Moi Marcus", "Hallo Frau Fischer"), the odd local word, place names, food.

## How each thing should read

**lead.json.** Rich and specific. The person's `rapportNotes` hold personal details learned in conversations (kids, hobbies, holidays), and `dataSources` says where facts came from ("LinkedIn profile", "Discovery call 2026-08-26", "Company annual report 2025", "Voice memo 2026-09-23"). The LinkedIn profile has a first-person `about`, 3-6 positions with fictional employers and descriptions, education, 8-15 skills, and 4-8 `recentActivity` items from 2026-05 to 2026-12 in the person's voice (some relevant to the deal's pains). The company has 2-4 `recentNews` items, concrete pains with numbers, tech stack, inventory figures. `deal.meddic` and `risks` reflect what the rep knows today; `probability` is the rep's own number from the storyline.

**Emails.** Real emails: greeting, body, sign-off and a signature block (name, title, company, phone). Vary length and tone with the person (Ole Martin writes two lines; Jonas writes numbered paragraphs). No quoted reply chains. Replies share a `threadId` and use "Re: ..." subjects. Attachments reference `materialId` or `documentId` and have realistic file names. `direction`: outbound means sent by Tideline.

**Transcripts** (calls, online meetings, recorded in-person meetings). They read like raw automatic speech-to-text, not a screenplay:
- Small talk at the start, technical hiccups online ("you're on mute"), people talking over each other ([crosstalk]), [laughter], [inaudible], filler words, false starts, people trailing off, the odd mis-transcribed word (for example "tide line" for Tideline once or twice).
- Speakers use the participants' full names exactly as listed in `participants`. Timestamps `HH:MM:SS` from the start of the recording, increasing, spread realistically across the whole `durationMinutes` (the last turn lands near the end).
- Substance: real discovery questions, numbers, objections, pricing pushback, demo narration ("so if I click into this SKU..."), technical questions, next steps agreed at the end. The planted signals from the storyline must be in here, often said in passing rather than announced.
- Length targets: calls 20-45 turns (800-1,800 words); online meetings 45-90 turns (2,000-3,500 words); recorded in-person meetings 50-100 turns (2,500-4,000 words). Short calls in the storyline (a 6-minute cold call, a 15-minute booth chat) are shorter (10-20 turns).

**Voice memos** (every in-person meeting, recorded or not). The rep's personal notes, dictated on a phone right after the meeting and transcribed raw. They are subjective and not objective minutes: who was late, mood and body language, who really holds power, what they did not say in the room, gut-feel probability, their own mistakes, the coffee, the weather, where they are recording. One unbroken block of speech-to-text, run-on sentences, fillers, the odd "uh, where was I". Follow the rep's `voiceMemoStyle` in `seller.json`; Sofia, Marcus, Daniel and Hannah must sound clearly different. 250-600 words. `recordedAt` is 10-90 minutes after the meeting ends.

**repNotes** (optional on calls and online meetings): 2-6 short typed lines in the rep's own shorthand, equally subjective ("P. Svensson late again. Thinks we're 'nice to have'. Need CFO-proof ROI.").

**actionItems:** owner name, description, due date.

**Lead documents.** Real content in sections: a proposal has executive summary, objectives, proposed solution, scope and modules, commercial terms (price lines spelled out in text), implementation timeline, assumptions, next steps and validity. ROI, TCO and PoV documents show the method, assumptions and numbers. 600-1,500 words each.

## Minimal examples

Email activity:

```json
{
  "id": "a-01-002",
  "leadId": "lead-01",
  "type": "email",
  "date": "2026-08-20T08:42:00+02:00",
  "title": "Sofia replies to the referral and proposes a call",
  "ownerId": "tm-sofia",
  "summary": "Sofia thanks Maria for the intro and suggests a 30-minute call with Henrik next week.",
  "stageAtTime": "new",
  "relatedMaterialIds": [],
  "relatedDocumentIds": [],
  "threadId": "thr-01-referral",
  "direction": "outbound",
  "from": { "name": "Sofia Lindgren", "email": "sofia.lindgren@tideline.example" },
  "to": [{ "name": "Henrik Dahl", "email": "henrik.dahl@fjallgardlivs.example" }],
  "cc": [{ "name": "Maria Öhman", "email": "maria.ohman@norrlandsdagligvaror.example" }],
  "subject": "Re: Introduction: Henrik Dahl (Fjällgård) <> Sofia Lindgren (Tideline)",
  "body": "Hej Henrik,\n\n...\n\nBest regards,\nSofia\n\nSofia Lindgren\nSenior Account Executive, Tideline\n+46 70 174 06 11",
  "attachments": []
}
```

Transcript turn and participant:

```json
{ "name": "Peter Svensson", "title": "CFO", "side": "prospect", "personId": "s-01-2", "joinedLateMinutes": 25 }
{ "speaker": "Peter Svensson", "timestamp": "00:31:08", "text": "Sorry, sorry. Uh, the board pack. So where are we, have you shown the, the payback?" }
```

In-person meeting extras:

```json
"location": { "name": "Fjällgård Livs HQ and warehouse", "address": "Exportgatan 61", "city": "Gothenburg", "country": "Sweden" },
"recording": { "recorded": true, "transcribedBy": "Tideline Notes (automatic)", "note": "Recorded on Sofia's phone with everyone's consent; the cold-room tour was not recorded." },
"voiceMemo": { "recordedAt": "2026-09-23T13:05:00+02:00", "recordedBy": "tm-sofia", "durationSeconds": 214, "transcript": "Okay, notes on Fjällgård, the warehouse visit. One, ..." }
```
