# Storylines: the 15 leads

All people, companies, domains and phone numbers are fictional. Email domains use the reserved `.example` TLD so nothing can be sent anywhere by accident.

**The seller** is Tideline (see `seller.json`): a Stockholm SaaS company selling demand forecasting and inventory planning. Price list, team, competitors and reference customers are in `seller.json`. **Today is 2026-12-05.** Every activity in the data happened on or before 2026-12-04; anything later is a *next step*, not an activity.

This file is the ground truth for each deal: what really happened and what the data should let someone (or an AI) discover. The "Signals" lines list what is planted in the raw data (transcripts, emails, voice memos) on purpose.

## Pipeline at a glance

| # | Contact | Company | Country | Owner | Stage | Annual (EUR) | Rep prob. |
|---|---|---|---|---|---|---|---|
| 01 | Henrik Dahl, COO | Fjällgård Livs AB | SE | Sofia | negotiation | 84,000 | 75 |
| 02 | Amira Haddad, Head of Supply Chain | Linnea Apotek AS | NO | Sofia | demo | 165,000 | 40 |
| 03 | Jonas Weber, Director of Operations | Bergmann Präzisionswerkzeuge GmbH | DE | Hannah | proposal | 90,000 | 55 |
| 04 | Charlotte Hughes, VP E-commerce | Thistle & Thread Ltd | UK | Daniel | discovery | 72,000 | 10 |
| 05 | Mikko Lahtinen, CFO | Rautakulma Oy | FI | Marcus | qualified | 150,000 | 35 |
| 06 | Freja Kjær, Founder & CEO | Kjær Botanicals ApS | DK | Marcus | closed_lost | 18,000 | 0 |
| 07 | Pieter Janssen, Supply Chain Manager | Velomaat B.V. | NL | Daniel | demo | 81,000 | 40 |
| 08 | Karin Holmqvist, Head of Purchasing | Fjällvind Outdoor AB | SE | Marcus | discovery | 90,000 | 20 |
| 09 | Rahul Mehta, Head of IT | Corvid Components Ltd | UK | Daniel | qualified | 180,000 | 30 |
| 10 | Lena Brandt, Head of S&OP | Alpenmilch Salzburg eGen | AT | Hannah | proposal | 155,000 | 60 |
| 11 | Ole Martin Strand, Logistics Director | Havbris Seafood AS | NO | Sofia | demo | 102,000 | 30 |
| 12 | Sanna Virtanen, Inventory & Category Lead | Lumo Kids Oy | FI | Marcus | new | 30,000 | 5 |
| 13 | Erik Nyström, CEO | Nyström Bygghandel AB | SE | Sofia | closed_won | 72,000 | 100 |
| 14 | Gabriela Rossi, Operations Director | Maison Lefèvre Chocolatier SA | BE | Daniel | negotiation | 102,000 | 70 |
| 15 | Ahmed Yusuf, Head of Inventory & Fulfilment | Pawtrail Nordic AB | SE | Marcus | discovery | 72,000 | 25 |

Stage counts: new 1, discovery 3, qualified 2, demo 3, proposal 2, negotiation 2, closed won 1, closed lost 1.

## Cross-lead links

- Lead 01's referral came from Maria Öhman, COO of reference customer Norrlands Dagligvaror.
- Lead 11 was referred by Henrik Dahl (lead 01): Fjällgård buys seafood from Havbris, and Henrik told Ole Martin about Tideline at a supplier dinner after his own warehouse demo.
- Lead 13 (Nyström Bygghandel) is the newest customer; Marcus mentions it to Karin (lead 08) as a Swedish reference, but it is not referenceable yet (onboarding).
- Reference calls: Ekberg Industri (Patrik Sandell) takes a reference call with Jonas Weber (lead 03). Wild Fern Apparel's case study goes to leads 04 and 12.
- Priya Raman (Solutions Engineer) appears across many deals, so her demos should feel consistent (same demo-environment names, same way of explaining backtests and MAPE).
- Competitor Kinetiq SCM shows up in leads 02, 03, 05, 07, 09, 10. Averly Planning in 01 and 05. Forecastly in 04, 06 and 15.

## Time zones

CET/CEST countries (SE, NO, DK, DE, AT, NL, BE): +02:00 until 2026-10-25, +01:00 from 2026-10-26. Finland: +03:00 until 2026-10-25, then +02:00. UK: +01:00 until 2026-10-25, then +00:00.

---

## Lead 01: Henrik Dahl, Fjällgård Livs AB (negotiation)

- **Ids:** lead-01, slug `01-fjallgard-livs`, person p-01, company c-01, deal deal-01. Domain `fjallgardlivs.example`.
- **Owner:** Sofia Lindgren. Support: Priya Raman (pilot/backtest), Johan Berg (negotiation).
- **Person:** Henrik Dahl (he/him), COO, about 52. Engineer from Chalmers, 20+ years in food logistics, joined Fjällgård 2019 from a fictional dairy logistics company. Direct, punctual, numbers-driven, dislikes buzzwords. Prefers short emails and phone calls. Sails in the Gothenburg archipelago; two teenage kids, one plays handball. Not a family member of the owners.
- **Company:** Fjällgård Livs AB. Food wholesaler serving restaurants, hotels, school kitchens and independent grocers in western Sweden. HQ Hisings Backa, Gothenburg; second warehouse in Borås. 420 employees, revenue SEK 2.3bn (2025). Third-generation family-owned. About 11,000 SKUs, of which 3,800 fresh/chilled. ERP Microsoft Dynamics 365 Business Central (migrated 2024, went 40% over budget); a WMS from a local vendor; planning in Excel plus buyer experience. Fresh waste 6.8% of fresh purchases; stockouts on about 4% of order lines; two senior buyers retire in 2027. Preparing CSRD/food-waste reporting.
- **Stakeholders:** Annika Fjällgård (CEO, owner family; economic buyer above SEK 1M; supportive, decided early); Peter Svensson (CFO; skeptical, burned by the ERP overrun, often late); Lina Karlsson (Head of Purchasing, 8 buyers; worried buyers lose control, becomes supportive); Ali Rezaei (IT manager; Business Central integration, neutral and practical); external: Fjällgård's lawyer, Karolina Wester (DPA review, legal).
- **Source:** Referral from Maria Öhman (COO, Norrlands Dagligvaror), August 2026.
- **Deal:** Growth tier + Fresh add-on = EUR 84,000/yr; implementation EUR 28,000. Currently negotiating a 3-year term with 10% discount and quarterly billing (VP approved; 3% uplift waived as part of the deal). Expected close 2026-12-18 so implementation starts in January and is live before the summer season. Probability 75%, forecast category "commit".
- **Budget:** Approved in the 2027 budget: Henrik says "about 1.0 to 1.2 million kronor a year".
- **Competition:** Averly Planning (Peter got a quote about 40% cheaper; no shelf-life planning); status quo.
- **Activity plan:**
  1. 2026-08-19 email (inbound): Maria Öhman intro email to Henrik and Sofia.
  2. 2026-08-20 email (outbound): Sofia replies, proposes a call.
  3. 2026-08-26 call: discovery call Sofia-Henrik, ~25 min. Stage: new → discovery.
  4. 2026-09-04 online meeting (Teams): discovery deep-dive with Henrik and Lina, 45 min. Budget range stated. Stage → qualified.
  5. 2026-09-07 email (outbound): recap, Norrlands case study (mat-case-norrlands), data request for a backtest.
  6. 2026-09-23 in-person: Gothenburg warehouse visit and demo (Sofia, Priya; Henrik, Lina, Ali; Peter joins 25 min late). Recorded. Sofia's voice memo: Henrik waiting in the lobby at 9:55; Peter arrived late with arms crossed, asked only about payback; she suspects the ERP overrun is the real objection; Lina quiet until they discussed buyers keeping control via overrides; the cold-room tour showed pallets of yoghurt marked down, the most useful moment; terrible coffee. Stage → demo.
  7. 2026-10-01 online meeting (Teams): backtest results with Priya. 18 months of data: fresh forecast accuracy 61% → 78%, estimated fresh waste down 28%.
  8. 2026-10-08 email (outbound): ROI analysis (doc-01-roi) sent to Henrik and Peter.
  9. 2026-10-15 email (outbound): proposal v1 sent (doc-01-proposal-v1: Growth + Fresh, 1-year, EUR 84,000 + 28,000). Stage → proposal.
  10. 2026-10-29 online meeting (Teams): proposal walkthrough with Annika (CEO) and Peter (CFO). Annika is positive; Peter asks about payment terms and exit clauses.
  11. 2026-11-12 call (inbound): Henrik calls Sofia. Peter wants 15% off and quarterly billing; Averly quoted ~40% cheaper. Henrik says off the record he does not want Averly. Stage → negotiation.
  12. 2026-11-19 in-person: lunch in Gothenburg (restaurant near the harbour) with Henrik and Peter; Sofia and Johan Berg. Not recorded (lunch). Sofia's voice memo: Johan charming, offered 3-year 10% and quarterly billing; Peter visibly relaxed; Henrik hinted Annika has already decided; Sofia slightly annoyed Johan gave the quarterly billing away without getting anything back.
  13. 2026-11-27 email (outbound): proposal v2 (doc-01-proposal-v2: 3-year, 10% off, quarterly billing, implementation split 50/50).
  14. 2026-12-03 email (inbound): Henrik: commercial terms accepted; their lawyer Karolina Wester is reviewing the DPA; signature expected mid-December.
- **Documents:** doc-01-roi (roi_analysis), doc-01-proposal-v1 (superseded), doc-01-proposal-v2 (sent).
- **Next step:** 2026-12-10, call with Karolina Wester (their lawyer) on the DPA, owner Sofia.
- **Signals:** Peter's skepticism comes from the ERP overrun (said in passing in the warehouse transcript, never in email). Lina's fear about buyers' jobs is the hidden adoption risk. Henrik is a strong champion. Johan gave away quarterly billing for nothing (voice memo).

## Lead 02: Amira Haddad, Linnea Apotek AS (demo)

- **Ids:** lead-02, slug `02-linnea-apotek`, p-02, c-02, deal-02. Domain `linneaapotek.example`.
- **Owner:** Sofia Lindgren. Support: Elin Sjöberg (SDR), Priya Raman.
- **Person:** Amira Haddad (she/her), Head of Supply Chain, about 41. Born in Beirut, moved to Oslo as a teenager. MSc from BI Norwegian Business School. Analytical, data-savvy, speaks fast, wants to see the maths, protective of her team's time. Runs half-marathons. Prefers video meetings with an agenda.
- **Company:** Linnea Apotek AS. Norwegian pharmacy chain, 74 pharmacies (Oslo, Viken, Vestland), HQ Oslo. 1,100 employees, revenue NOK 3.4bn. Owned by private-equity firm Skarven Equity Partners since 2022. About 14,000 SKUs; prescription drugs come through a regulated wholesaler, so the scope is OTC, front-of-store wellness and cosmetics (about 9,000 SKUs). ERP SAP S/4HANA (since 2023). Each pharmacy orders differently; stockouts during cold-and-flu and allergy season; expiry write-offs on vitamins and skincare.
- **Stakeholders:** Torbjørn Lie (CFO, economic buyer; wants a comparison with the ERP vendor's planning module); Kristin Aas (IT architect, SAP; worried about integration and data leaving Norway; skeptical then neutral); Jørgen Moe (category manager cosmetics; user; enthusiastic).
- **Source:** Attended Tideline webinar "Forecasting in volatile categories" on 2026-09-15; SDR Elin followed up.
- **Deal:** Enterprise, EUR 165,000/yr; implementation EUR 60,000. Probability 40%. Expected close 2027-03-31.
- **Budget:** Not yet allocated. Amira will put it into the Q1 2027 review: "somewhere between 1.5 and 2 million kroner a year". PE owner pushing for working-capital reduction.
- **Competition:** Kinetiq SCM (Amira finds them too expensive); ERP vendor's own planning module (CFO's suggestion).
- **Activity plan:**
  1. 2026-09-17 email (outbound): Elin's webinar follow-up.
  2. 2026-09-22 call: Elin's qualification call with Amira, ~15 min; books a meeting with Sofia.
  3. 2026-09-30 online meeting (Teams): discovery with Sofia, 40 min. Stage new → discovery.
  4. 2026-10-02 email (outbound): recap, webinar slides (mat-webinar-volatile), agenda for an on-site workshop.
  5. 2026-10-21 in-person: Oslo HQ workshop on store replenishment (Sofia, Priya; Amira, Kristin, Jørgen). Recorded. Meeting room was double-booked so they moved to the cafeteria. Sofia's voice memo: Amira called her out on a slide about MAPE ("fair enough, the slide was sloppy"); Kristin worried about data leaving Norway; Sofia suspects they are shopping around for a benchmark but Amira could be a real champion. Stage → qualified.
  6. 2026-11-06 online meeting (Teams): tailored demo on store-level replenishment with sample data. Jørgen joins and loves the cosmetics seasonality view. Stage → demo.
  7. 2026-11-09 email (outbound): security overview (mat-security) and data-residency answers to Kristin.
  8. 2026-11-20 email (inbound): Amira sends the NDA signed and confirms a data extract for a Proof of Value.
  9. 2026-12-02 call (outbound): check-in. Amira says the CFO wants a comparison with the ERP vendor's planning module before any budget; PoV results due mid-December.
- **Next step:** 2026-12-15 PoV results presentation (Teams), owner Priya and Sofia.
- **Signals:** The CFO has not met Tideline at all (single-threaded risk). Kristin's data-residency concern is answered (EU hosting, Sweden primary), but Norway is not the EU and she may raise it again. Amira's demand for rigour means the PoV needs to be airtight.

## Lead 03: Jonas Weber, Bergmann Präzisionswerkzeuge GmbH (proposal)

- **Ids:** lead-03, slug `03-bergmann-werkzeuge`, p-03, c-03, deal-03. Domain `bergmann-werkzeuge.example`.
- **Owner:** Hannah Fischer. Support: Priya Raman. Partner: Florian Kessler, Kessler Digital Consulting GmbH (`kessler-digital.example`), an SAP consultancy.
- **Person:** Jonas Weber (he/him), Director of Operations, about 47. Dipl.-Ing. mechanical engineering from KIT Karlsruhe. Methodical, formal at first (uses "Frau Fischer" and "Sie" until the plant visit, then switches to first names), skeptical of AI hype, wants references in the German-speaking market. Emails are long and numbered. Cycles in the Swabian Alb on weekends.
- **Company:** Bergmann Präzisionswerkzeuge GmbH. Cutting tools manufacturer (drills, milling cutters) plus spare-parts distribution to industrial customers. HQ and plant in Esslingen am Neckar near Stuttgart. 650 employees, revenue EUR 180M. Fourth-generation family-owned Mittelstand. 22,000 SKUs, many spare parts with intermittent demand. ERP SAP ECC 6.0, migrating to S/4HANA in 2028. Inventory EUR 38M, much of it slow-moving; spare-parts service level 89% against a 95% target. A key planner with an Excel macro system retires in 2027.
- **Stakeholders:** Matthias Bergmann (Managing Director, family; final say; asks about vendor stability); Dr. Sabine Krämer (CFO; analytical, supportive if numbers hold); Yusuf Demir (Head of IT/SAP; "wait for S/4" is his default; possible blocker); the works council (Betriebsrat) must be consulted on anything that tracks planner performance.
- **Source:** Partner. Florian Kessler introduced Hannah in August 2026.
- **Deal:** Growth + Scenario = EUR 90,000/yr; implementation EUR 35,000 (delivered with Kessler Digital). Probability 55%. Expected close 2027-01-31; decision at the January management meeting.
- **Budget:** Earmarked: "around 100,000 euros per year" within the operations budget for an inventory-optimisation project ("Bestandsoptimierung").
- **Competition:** Kinetiq SCM; internal option to wait for S/4HANA and use the ERP vendor's planning module.
- **Activity plan:**
  1. 2026-08-28 email (inbound): Florian Kessler introduces Jonas and Hannah.
  2. 2026-09-03 online meeting (Teams): discovery, 50 min, English with a few German phrases. Stage new → discovery.
  3. 2026-09-16 call (outbound): Hannah and Jonas on scope and data request.
  4. 2026-09-30 in-person: plant visit in Esslingen (Hannah, Priya; Jonas, Yusuf, Sabine). Recorded. Hannah's voice memo: Jonas on time to the second; very formal, then switched to first names at lunch; Yusuf kept saying "S/4 migration", the real blocker; Sabine asked good questions; Maultaschen in the canteen; Jonas likes us but needs ammunition for Herr Bergmann; she worries she talked too much. Stage → qualified.
  5. 2026-10-14 online meeting (Teams): tailored demo on spare parts with intermittent demand (Priya). Stage → demo.
  6. 2026-10-27 email (outbound): Hannah arranges a reference call with Patrik Sandell (Ekberg Industri).
  7. 2026-11-05 call (inbound): Jonas: reference call went well; asks about the works council and whether planner overrides are tracked per person.
  8. 2026-11-18 email (outbound): proposal sent (doc-03-proposal). Stage → proposal.
  9. 2026-11-26 online meeting (Teams): proposal review with Matthias Bergmann and Sabine. Matthias asks about vendor stability (Tideline: 140 people, Series B), wants an exit clause and data escrow.
  10. 2026-12-01 email (inbound): Jonas sends the procurement supplier questionnaire and asks for answers by 2026-12-11.
- **Documents:** doc-03-proposal (sent), doc-03-mutual-action-plan (sent with the proposal).
- **Next step:** 2026-12-09, answer the supplier questionnaire, owner Hannah.
- **Signals:** Yusuf (IT) is the hidden blocker, visible only in the plant transcript and the voice memo. The works-council issue is a German-specific risk that could delay the deal. Matthias's vendor-stability question signals fear of a small vendor.

## Lead 04: Charlotte Hughes, Thistle & Thread Ltd (discovery)

- **Ids:** lead-04, slug `04-thistle-and-thread`, p-04, c-04, deal-04. Domain `thistleandthread.example`.
- **Owner:** Daniel Okafor.
- **Person:** Charlotte Hughes (she/her), VP E-commerce, about 36. Leeds University graduate; previously at a fictional online fashion marketplace. Energetic, very busy, rescheduled twice, posts on LinkedIn about D2C growth and profitability. Fast talker.
- **Company:** Thistle & Thread Ltd. Direct-to-consumer womenswear brand, Manchester. 180 employees, revenue GBP 42M. VC-backed (Series B 2024, investor Harbourline Capital). 6,500 SKUs (style-colour-size), two drops a month. Shopify Plus, NetSuite ERP, a third-party logistics warehouse in Leicestershire. Heavy markdowns: gross margin down 6 points in a year; size-curve mismatches; 3PL storage costs rising; investors push for profitability.
- **Stakeholders:** Isla McLeod (founder & CEO; unknown attitude); Tom Barrett (CFO; economic buyer, not yet met); Nisha Patel (Head of Merchandise Planning; the real user; protective of her spreadsheets but curious).
- **Source:** Event. Charlotte stopped by Tideline's stand at Retail Futures Summit, London, 2026-10-14.
- **Deal:** Probably Growth, EUR 72,000/yr; implementation EUR 20,000. Probability 10%. Expected close 2027-03-31.
- **Budget:** Unknown: "if the case is there, we'll find the money". Fiscal year starts 1 February.
- **Competition:** Forecastly (cheap Shopify app, Nisha trialled it); status quo spreadsheets.
- **Activity plan:**
  1. 2026-10-14 in-person: conversation at the Tideline stand, Retail Futures Summit, London, ~15 min, noisy. Recorded on Daniel's phone with permission; the transcript has [inaudible] gaps. Daniel's voice memo: "live wire"; markdowns are killing them; she photographed the QR code instead of taking a card; he rates it a real lead but she is not the budget holder. Stage: new.
  2. 2026-10-15 email (outbound): Daniel's follow-up.
  3. 2026-10-22 email (inbound): Charlotte replies late, proposes a date.
  4. 2026-11-04 email (inbound): Charlotte reschedules (board prep).
  5. 2026-11-10 online meeting (Zoom): discovery, 45 min. Charlotte 10 min late; Nisha joins halfway. Stage → discovery.
  6. 2026-11-11 email (outbound): recap plus Wild Fern case study (mat-case-wildfern).
  7. 2026-11-25 call (outbound): Daniel and Nisha on size curves and how she plans drops today. Nisha is guarded, then opens up.
  8. 2026-12-01 email (inbound): Charlotte: let's bring Tom (CFO) in; meeting set for 11 December.
- **Next step:** 2026-12-11, Zoom with Charlotte and Tom Barrett on scope and business case, owner Daniel.
- **Signals:** Charlotte is enthusiastic but not the budget holder. Nisha is the real user and potential blocker or champion. Two reschedules mean low priority. Q4 peak season is a distraction.

## Lead 05: Mikko Lahtinen, Rautakulma Oy (qualified)

- **Ids:** lead-05, slug `05-rautakulma`, p-05, c-05, deal-05. Domain `rautakulma.example`.
- **Owner:** Marcus Ek. Support: Elin Sjöberg (SDR), Priya Raman.
- **Person:** Mikko Lahtinen (he/him), CFO, about 55. MSc Econ from Hanken. Very few words, dry humour, long silences that unsettle Marcus. Economic buyer. Cares about working capital. Ice fishing, sauna; a cottage in the Lakeland.
- **Company:** Rautakulma Oy. Finnish hardware and DIY chain, 38 stores, HQ Tampere. 900 employees, revenue EUR 310M. Family-owned (Lahtinen is not family). 28,000 SKUs, strong seasonality (garden in spring, heating and snow in winter). ERP Microsoft Dynamics AX 2012 (end of life), migrating to Dynamics 365 Finance & Operations in 2027. Reorder points in the ERP plus Excel. Inventory EUR 95M; Mikko wants to release EUR 10-15M of working capital.
- **Stakeholders:** Riikka Salo (Head of Supply Chain & Purchasing; champion; user); Antti Korhonen (CIO; busy with the ERP migration; skipped meetings; timing risk); CEO Juha Rautio (not met).
- **Source:** Outbound SDR. Elin contacted Mikko after he commented on a LinkedIn post about working capital.
- **Deal:** Enterprise, EUR 150,000/yr; implementation EUR 70,000. Rep probability 35% in the CRM, but Marcus says "gut says 60%" in his memo. Expected close 2027-03-31.
- **Budget:** From the working-capital programme. Mikko: "If you can show me ten million released, budget is not the problem."
- **Competition:** Kinetiq SCM (pitched by their ERP implementation partner); Averly Planning.
- **Activity plan:**
  1. 2026-09-08 email (outbound): Elin's outreach referencing his LinkedIn comment.
  2. 2026-09-10 email (inbound): Mikko: "Send me something with numbers."
  3. 2026-09-11 email (outbound): Elin sends the one-pager and ROI methodology (mat-one-pager, mat-roi); books a call with Marcus.
  4. 2026-09-24 call: Marcus discovery call with Mikko, ~20 min with long silences. Stage new → discovery.
  5. 2026-10-07 online meeting (Teams): Mikko and Riikka, deeper discovery on data and stores, 50 min.
  6. 2026-10-29 in-person: Tampere HQ and a store visit (Marcus, Priya; Riikka the whole time, Mikko for 30 min; Antti a no-show because of an ERP incident). Recorded. Marcus's voice memo, rambling: cannot read Mikko at all ("he said 'ok' like six times"); Riikka is gold, our champion; ate karjalanpiirakka; need Antti on side or the ERP migration kills the timing; "gut says 60%". Stage → qualified.
  7. 2026-11-03 email (outbound): recap and draft mutual action plan (doc-05-mutual-action-plan).
  8. 2026-11-17 online meeting (Teams): technical session with Antti (CIO) and Priya: integrate with AX 2012 now or wait for D365? Antti is lukewarm: "after go-live in Q3".
  9. 2026-11-30 email (inbound): Riikka sends a two-year sales extract; tailored demo set for 11 December.
- **Documents:** doc-05-mutual-action-plan (draft).
- **Next step:** 2026-12-11, tailored demo with Riikka and Mikko (Teams), owner Marcus with Priya.
- **Signals:** Marcus's optimism (60%) versus the evidence (CIO wants to wait until after Q3 2027). Mikko's silences are not negative; he is Finnish and economical with words (Riikka says so in the transcript). The real risk is IT timing.

## Lead 06: Freja Kjær, Kjær Botanicals ApS (closed lost)

- **Ids:** lead-06, slug `06-kjaer-botanicals`, p-06, c-06, deal-06. Domain `kjaerbotanicals.example`.
- **Owner:** Marcus Ek. Support: Priya Raman.
- **Person:** Freja Kjær (she/her), Founder & CEO, about 34. Studied chemistry at the University of Copenhagen. Warm, passionate about sustainability (hates wasted product), chaotic calendar, cost-conscious. Joins calls from home with her dog barking.
- **Company:** Kjær Botanicals ApS. Natural skincare, D2C online plus 120 retail stockists. Copenhagen (Nørrebro). 45 employees, revenue DKK 68M. Founder-owned with angel investors. 380 SKUs, 12-month shelf life. Shopify plus a small cloud accounting system. Batches expire; stockouts on the hero serum after a viral social-media moment; ops team of two.
- **Stakeholders:** Mads Kjær (COO and Freja's brother; cautious with money); the angel investors' board representative, Birgitte Holm (says no).
- **Source:** Inbound website demo request, 2026-08-11.
- **Deal:** Started at Starter (EUR 30,000 + 8,000). Marcus improvised a "startup" offer at EUR 18,000/yr without approval. Lost on 2026-11-13.
- **Budget:** Insufficient. Freja: "max 100,000 kroner a year" (about EUR 13,400).
- **Competition:** Forecastly (chosen) plus a part-time planner.
- **Outcome:** Lost, reason "budget / ICP mismatch". Lessons: never qualified budget before demo (skipped the qualified stage), the off-policy discount, too much time spent (a trip to Copenhagen).
- **Activity plan:**
  1. 2026-08-11 email (inbound): website demo-request form notification (system email) with Freja's message.
  2. 2026-08-11 email (outbound): Marcus replies the same afternoon.
  3. 2026-08-18 online meeting (Google Meet): discovery, 35 min, dog barking, very enthusiastic. Stage new → discovery.
  4. 2026-08-19 email (outbound): follow-up and one-pager.
  5. 2026-09-02 online meeting (Google Meet): demo with Priya. Freja loves it. Stage → demo (qualified skipped).
  6. 2026-09-03 email (outbound): pricing sent; Freja replies the same day "oof" (two emails: Marcus's pricing email and Freja's reply).
  7. 2026-09-15 in-person: coffee at their office and packing room in Nørrebro (Marcus was in Copenhagen anyway). Not recorded. Marcus's voice memo: Freja is lovely; the office smells of lavender; they pack orders in the back room; "she's not going to pay 30k, let's be honest"; admits he hinted at a startup discount without checking with Johan.
  8. 2026-09-30 email (outbound): "startup proposal" at EUR 18,000/yr (doc-06-proposal). Stage → proposal.
  9. 2026-10-20 call (inbound): Freja: the board said no; looking at a cheaper tool.
  10. 2026-11-13 email (inbound): Freja chooses Forecastly and a part-time planner. 
  11. 2026-11-13 email (outbound): Marcus's gracious reply. Stage → closed_lost.
- **Documents:** doc-06-proposal (sent, then declined).
- **Next step:** none (null).
- **Signals:** Classic ICP mismatch; budget stated early but ignored; an unapproved discount; the rep's sunk cost.

## Lead 07: Pieter Janssen, Velomaat B.V. (demo)

- **Ids:** lead-07, slug `07-velomaat`, p-07, c-07, deal-07. Domain `velomaat.example`.
- **Owner:** Daniel Okafor. Support: Priya Raman.
- **Person:** Pieter Janssen (he/him), Supply Chain Manager, about 39. HAN University of Applied Sciences graduate. Pragmatic, Dutch directness, jokes a lot, cycles to work (posts about it on LinkedIn). Manager level, not the decision-maker; reports to COO Marloes de Vries.
- **Company:** Velomaat B.V. Distributor of bicycle parts, accessories and e-bike components to about 1,800 bike shops in the Benelux and Germany. Nieuwegein, near Utrecht. 260 employees, revenue EUR 95M. Owned by private-equity firm Lindenhoeve Capital since 2021. 31,000 SKUs; suppliers in Taiwan and China with 90-120 day lead times. Overstock after the post-pandemic boom: inventory EUR 41M, of which about EUR 9M is obsolete e-bike components. ERP Exact Globe.
- **Stakeholders:** Marloes de Vries (COO; economic buyer; "what's the cash release in 6 months?"); Bram Visser (purchasing team lead; Excel guru; skeptical, softening); Kees Hendriks (IT manager; neutral).
- **Source:** Inbound content. Downloaded the e-book "Inventory Planning for Distributors After the Boom" (mat-ebook-distributors) on 2026-09-28.
- **Deal:** Growth + Supplier Portal = EUR 81,000/yr; implementation EUR 30,000. Probability 40%. Expected close 2027-02-15.
- **Budget:** Earmarked: Marloes has about EUR 100,000 set aside for an "inventory reset" programme; the PE board must see the ROI on 17 December.
- **Competition:** Kinetiq SCM (Marloes looked at them in her previous job); Bram's Excel model (status quo).
- **Activity plan:**
  1. 2026-09-29 email (outbound): Daniel's follow-up on the e-book download.
  2. 2026-10-06 call: discovery call with Pieter, who is in the warehouse (forklift noise). Stage new → discovery.
  3. 2026-10-16 online meeting (Teams): deep-dive with Pieter and Bram, 50 min. Bram is skeptical ("my spreadsheet knows things your algorithm doesn't").
  4. 2026-10-19 email (outbound): recap and Ekberg spare-parts case study (mat-case-ekberg).
  5. 2026-11-05 online meeting (Teams): qualification with Marloes, 30 min; she confirms the budget and the board date. Stage → qualified.
  6. 2026-11-19 in-person: Nieuwegein warehouse, demo on their data (Daniel, Priya; Pieter, Bram, Kees; Marloes pops in for 10 min). Recorded. Daniel's voice memo: Pieter met them at the station on his bike, of course; Bram softened when Priya showed lead-time variability per supplier; Marloes asked one question, cash release in six months, "that's the whole deal right there". Stage → demo.
  7. 2026-11-20 email (outbound): follow-up with a draft ROI analysis (doc-07-roi-draft).
  8. 2026-12-03 call (inbound): Pieter: Marloes wants the ROI with conservative assumptions before the PE board on 17 December.
- **Documents:** doc-07-roi-draft (draft).
- **Next step:** 2026-12-10, ROI review (Teams) with Marloes and Pieter, owner Daniel.
- **Signals:** The deal hinges on one number (cash release) and one date (PE board 17 Dec). Bram's buy-in matters for adoption. Pieter is a coach rather than a champion; he has no power.

## Lead 08: Karin Holmqvist, Fjällvind Outdoor AB (discovery)

- **Ids:** lead-08, slug `08-fjallvind-outdoor`, p-08, c-08, deal-08. Domain `fjallvind.example`.
- **Owner:** Marcus Ek.
- **Person:** Karin Holmqvist (she/her), Head of Purchasing, about 44. Umeå University. Experienced, cautious, loves cross-country skiing, prefers meeting in person. Burned by a failed BI project in 2023 that she sponsored. Talks about "the buyers' gut feeling".
- **Company:** Fjällvind Outdoor AB. Outdoor and sports retail, 22 stores in northern and central Sweden plus e-commerce. HQ Umeå. 350 employees, revenue SEK 1.1bn. Owned by Bothnia Invest AB since the founder retired. 18,000 SKUs; extreme seasonality (ski and winter versus hiking and summer); pre-season buys committed 6-9 months ahead. End-of-season leftovers about 18% of the season range, sold at 40-50% off.
- **Stakeholders:** Gustav Nordin (CEO; unknown attitude); Maja Eriksson (e-commerce manager; supportive, data-driven).
- **Source:** Event. Marcus and Karin sat at the same lunch table at Nordic Retail Days, Stockholm, 2026-10-08.
- **Deal:** Growth + Scenario, EUR 90,000/yr est.; implementation EUR 25,000. Probability 20%. Expected close 2027-04-30.
- **Budget:** Unknown. The fiscal year starts 1 May; the budget process runs February-March.
- **Competition:** Status quo; the memory of the failed BI project.
- **Activity plan:**
  1. 2026-10-08 in-person: lunch conversation at Nordic Retail Days, Stockholm. Not recorded. Marcus's voice memo: reindeer stew; Karin is funny once you get her going; the failed BI project came up and she went quiet; she wants things "that buyers actually use".
  2. 2026-10-09 email (outbound): Marcus's follow-up ("great chatting over the reindeer stew").
  3. 2026-10-20 email (inbound): Karin asks for something to read.
  4. 2026-10-20 email (outbound): Marcus sends the one-pager and the Wild Fern case study.
  5. 2026-11-04 online meeting (Teams): discovery with Karin and Maja, 45 min. Stage new → discovery.
  6. 2026-11-05 email (outbound): recap.
  7. 2026-11-24 call (inbound): Karin tells the story of the failed 2023 BI project; wants to go slowly; asks for a reference from a seasonal retailer; invites Marcus to Umeå in January. Marcus mentions Nyström Bygghandel but has to admit they only just signed.
  8. 2026-12-02 email (outbound): Marcus proposes visit dates in January.
- **Next step:** 2027-01-14 (proposed), visit to Umeå HQ, owner Marcus.
- **Signals:** The CEO is not engaged. The emotional scar of the failed BI project is the real objection. There is no seasonal-retail reference in the Nordics (gap). Timing is tied to the May fiscal year.

## Lead 09: Rahul Mehta, Corvid Components Ltd (qualified)

- **Ids:** lead-09, slug `09-corvid-components`, p-09, c-09, deal-09. Domain `corvidcomponents.example`.
- **Owner:** Daniel Okafor. Support: Priya Raman.
- **Person:** Rahul Mehta (he/him), Head of IT, about 45. BSc Computer Science, University of Warwick. Runs the vendor evaluation; holds the tooling budget jointly with the Finance Director. Security-focused (SSO/SCIM, pen tests, API docs), skeptical of "AI" claims, dry humour that matches Daniel's. Reads everything.
- **Company:** Corvid Components Ltd. Electronic components distributor, Reading. 520 employees, revenue GBP 210M. Part of the privately held Halberd Group. About 60,000 SKUs, long tail. ERP Microsoft Dynamics 365 Finance & Operations; a cloud data warehouse. Component shortages and allocation; excess stock of end-of-life parts; too many SKUs per planner.
- **Stakeholders:** Gemma Clarke (Supply Chain Director; champion; prefers Tideline's planner experience); Andrew Fenwick (Finance Director; economic buyer together with Rahul; distracted until the working-capital slide); Louise Grant (procurement).
- **Source:** Inbound website. Gemma filled in the form on 2026-09-14; Rahul took over the evaluation.
- **Deal:** Enterprise, EUR 180,000/yr; implementation EUR 80,000. Probability 30%. Expected close 2027-03-31.
- **Budget:** In process: "GBP 250k all-in for year one" in the FY27 budget (fiscal year starts 1 April).
- **Competition:** Kinetiq SCM (Rahul leans that way: on their cloud marketplace, counts against committed spend); Averly Planning (eliminated after the RFI). Formal scoring matrix.
- **Activity plan:**
  1. 2026-09-15 email (inbound): Gemma's form submission and a short note.
  2. 2026-09-15 email (outbound): Daniel replies.
  3. 2026-09-24 online meeting (Teams): discovery with Gemma, 45 min. Stage new → discovery.
  4. 2026-10-08 email (inbound): Rahul introduces himself; attaches a 120-question security questionnaire and an RFI.
  5. 2026-10-22 online meeting (Teams): technical deep-dive with Rahul and Priya: architecture, SSO, data residency, API, model explainability. Rahul grills them.
  6. 2026-10-23 email (outbound): answers, security overview (mat-security), integration guide (mat-integrations); SOC 2 report offered under NDA.
  7. 2026-11-06 call (outbound): Daniel and Gemma, candid: Rahul favours Kinetiq because of their cloud marketplace commitment; Gemma prefers Tideline. Budget and decision process confirmed. Stage → qualified.
  8. 2026-11-20 in-person: Reading office (Daniel alone; Rahul, Gemma, Andrew). Recorded. Daniel's voice memo: Rahul had printed the security answers with red-pen notes ("respect"); Andrew checked his phone until the working-capital slide; worst coffee machine in Berkshire; "second on paper, first with the users".
  9. 2026-12-02 email (inbound): Rahul confirms the shortlist (Tideline and Kinetiq) and a scripted demo with scoring in January.
- **Next step:** 2027-01-13, scripted demo / vendor day in Reading, owner Daniel with Priya.
- **Signals:** IT-led evaluation where the user champion has less power; the cloud-marketplace spend commitment is a structural advantage for the competitor; the Finance Director is the swing vote (working capital).

## Lead 10: Lena Brandt, Alpenmilch Salzburg eGen (proposal)

- **Ids:** lead-10, slug `10-alpenmilch-salzburg`, p-10, c-10, deal-10. Domain `alpenmilch-salzburg.example`.
- **Owner:** Hannah Fischer. Support: Priya Raman.
- **Person:** Lena Brandt (she/her), Head of S&OP, about 38. PhD in operations research from WU Wien. Very technical, enthusiastic about scenario planning, moves fast; strong internal champion. Hikes and climbs; has a young daughter.
- **Company:** Alpenmilch Salzburg eGen. Dairy cooperative owned by about 2,400 farmer members. Salzburg, three plants. 780 employees, revenue EUR 420M. 1,900 SKUs (fresh dairy, cheese, private label for supermarket chains). Short shelf life; variable milk intake; supermarket promotions cause demand spikes. ERP SAP S/4HANA; planning in Excel plus a legacy planning tool being retired. Write-offs about EUR 6M a year. A monthly S&OP process run in Excel.
- **Stakeholders:** Dr. Georg Huber (CEO, Geschäftsführer; old-school; wants local references); Michaela Steiner (CFO; wants a 3-year price lock); Stefan Gruber (IT/SAP; neutral); Andreas Pichler (sales director; owns the promotions spreadsheet; potential blocker). The cooperative supervisory board approves anything above EUR 150,000 a year.
- **Source:** Inbound webinar; Lena asked a sharp question in the Q&A about the Fresh module.
- **Deal:** Enterprise (Fresh and Scenario included), EUR 155,000/yr; implementation EUR 65,000; 3-year term requested. Probability 60%. Expected close 2027-01-29 (after the board meeting).
- **Budget:** Earmarked: "200,000 euros per year in the 2027 digitalisation budget", subject to board approval on 2027-01-22.
- **Competition:** Kinetiq SCM; ERP vendor's own planning module.
- **Activity plan:**
  1. 2026-09-16 email (outbound): Hannah's webinar follow-up (the webinar was 2026-09-15) referencing Lena's question.
  2. 2026-09-22 online meeting (Teams): discovery, 45 min. Stage new → discovery.
  3. 2026-09-29 online meeting (Teams): S&OP deep-dive with Lena and Andreas, 60 min. Andreas defends his promotions spreadsheet. Stage → qualified.
  4. 2026-10-13 in-person: Salzburg plant visit and workshop (Hannah, Priya; Lena, Andreas, Stefan; Georg for the last 30 min). Recorded. Hannah's voice memo: Lena had the whole S&OP cycle on a whiteboard; Georg asked who else in Austria uses Tideline (nobody, a problem); cheese tasting; Andreas could derail it.
  5. 2026-10-27 online meeting (Teams): demo with promotion-uplift modelling. Stage → demo.
  6. 2026-11-03 email (inbound): Lena sends data for the Proof of Value.
  7. 2026-11-17 online meeting (Teams): PoV results (Priya): waste reduction 22% in backtest; promo forecast error down by a third.
  8. 2026-11-24 email (outbound): proposal sent (doc-10-proposal). Stage → proposal.
  9. 2026-12-01 call (inbound): Lena: the CFO asks for a 3-year price lock and cooperative-friendly payment terms; board presentation on 22 January; asks Hannah to help prepare the board deck.
- **Documents:** doc-10-pov-results, doc-10-proposal.
- **Next step:** 2026-12-09, board-deck preparation call with Lena, owner Hannah.
- **Signals:** Strong champion, but the decision belongs to the board; there is no local reference; the sales director owns a key process and could resist; the 3-year price lock request versus the CPI clause.

## Lead 11: Ole Martin Strand, Havbris Seafood AS (demo)

- **Ids:** lead-11, slug `11-havbris-seafood`, p-11, c-11, deal-11. Domain `havbris.example`.
- **Owner:** Sofia Lindgren. Support: Priya Raman.
- **Person:** Ole Martin Strand (he/him), Logistics Director, about 58. Former Norwegian navy officer. Plain-spoken storyteller, values relationships, prefers phone and face-to-face over email (his emails are two lines). Slow to adopt technology; struggles with Teams audio.
- **Company:** Havbris Seafood AS. Seafood processor and exporter (salmon, cod; fresh and frozen), Ålesund. 300 employees, revenue NOK 4.2bn (commodity, so high revenue per employee). Family-owned with a minority investor. About 600 SKUs but complex: fresh versus frozen, air freight to Asia, trucks to the EU. ERP Microsoft Dynamics NAV (heavily customised). Problems: forecasting fresh orders from importers, wasted air-freight capacity bookings, frozen-inventory carrying cost, price volatility. Supply side (harvest/catch) is uncertain too, which is outside Tideline's sweet spot.
- **Stakeholders:** Silje Havbris (CEO, family; the real decision-maker; sharp; asks about AI hype); Kjetil Brekke (production planner; impressed by the demo); Ingrid Lunde (export sales director; skeptical that customers' orders can be forecast).
- **Source:** Referral from Henrik Dahl (lead 01).
- **Deal:** Growth + Fresh + Scenario = EUR 102,000/yr; implementation EUR 40,000 (custom). Probability 30%. Expected close 2027-02-28. Silje now wants a paid pilot first.
- **Budget:** Unknown or informal: "If it works we'll find the money" (Ole Martin). Silje approves.
- **Competition:** Status quo; Silje mentions that a consultancy offered to build a model.
- **Activity plan:**
  1. 2026-10-02 email (inbound): Henrik introduces Ole Martin to Sofia.
  2. 2026-10-05 call (inbound): Ole Martin calls Sofia directly, 30 min with stories (the storm in '96). Stage new → discovery.
  3. 2026-10-20 online meeting (Teams): discovery with Ole Martin and Kjetil, 50 min; the first 3 minutes are audio problems.
  4. 2026-10-21 email (outbound): recap.
  5. 2026-11-10 in-person: Ålesund processing plant and harbour (Sofia; Ole Martin, Kjetil; Silje joins). Recorded. Sofia's voice memo: the most fun meeting this quarter; hairnet and boots; Ole Martin told the 1996 storm story twice; Silje is the real decision-maker; Sofia's concern is fit (supply driven by harvest and catch, while our models are demand-side), needs Priya to confirm; recorded at Vigra airport while her flight is delayed. Stage → qualified.
  6. 2026-11-12 email (outbound): recap and next steps.
  7. 2026-11-26 online meeting (Teams): demo customised with export order data (Priya). Kjetil impressed; Ingrid skeptical. Stage → demo.
  8. 2026-12-04 call (inbound): Ole Martin: Silje wants a small paid pilot first.
- **Next step:** 2026-12-11, send a paid pilot proposal (needs VP Sales approval), owner Sofia.
- **Signals:** Fit risk (supply-side uncertainty); the champion is not the decision-maker; the paid-pilot request is outside standard policy.

## Lead 12: Sanna Virtanen, Lumo Kids Oy (new)

- **Ids:** lead-12, slug `12-lumo-kids`, p-12, c-12, deal-12. Domain `lumokids.example`.
- **Owner:** Marcus Ek.
- **Person:** Sanna Virtanen (she/her), Inventory & Category Lead, about 31. Aalto University School of Business. Young, ambitious, recently promoted, posts on LinkedIn about sustainability and data in retail. Not a budget holder; reports to COO Petri Mäkinen.
- **Company:** Lumo Kids Oy. Finnish children's clothing and toys retailer, 14 stores plus a webshop, HQ Helsinki. 120 employees, revenue EUR 38M. Founder-owned. 9,000 SKUs. Shopify (webshop and POS) and a Finnish mid-market ERP. Pains: size-run leftovers, toy seasonality around Christmas, stock spread across stores.
- **Stakeholders:** Petri Mäkinen (COO; economic buyer; not yet engaged).
- **Source:** LinkedIn. Sanna commented on a Tideline post and downloaded the Wild Fern case study; Marcus connected.
- **Deal:** Starter or Growth, EUR 30,000/yr placeholder; implementation EUR 8,000. Probability 5%. Expected close 2027-05-31.
- **Budget:** Unknown.
- **Competition:** Unknown.
- **Activity plan:**
  1. 2026-11-18 email (outbound): Marcus's outreach after connecting on LinkedIn.
  2. 2026-11-19 email (inbound): Sanna is interested but "I'm not the budget holder".
  3. 2026-11-23 email (outbound): scheduling.
  4. 2026-11-27 call: intro call, 20 min. Sanna is friendly but swamped with Christmas season; agrees to a proper discovery in January with Petri.
  5. 2026-12-01 email (outbound): recap and one-pager; Sanna's one-line reply the same day ("after the Christmas rush!") as a separate inbound email.
- **Next step:** 2027-01-08, discovery with Sanna and Petri (Teams), owner Marcus.
- **Signals:** An early-stage warm lead: right persona and pains, wrong timing, budget holder not yet involved.

## Lead 13: Erik Nyström, Nyström Bygghandel AB (closed won)

- **Ids:** lead-13, slug `13-nystrom-bygghandel`, p-13, c-13, deal-13. Domain `nystrombygghandel.example`.
- **Owner:** Sofia Lindgren. Support: Elin Sjöberg (SDR), Priya Raman, Johan Berg, Nora Lind (CSM after the win).
- **Person:** Erik Nyström (he/him), CEO and co-owner, about 49. Third generation. Plays and coaches bandy in Västerås. Hands-on, decisive, hates long processes, emails late at night, signs himself.
- **Company:** Nyström Bygghandel AB. Family-owned builders' merchant (timber, building materials, tools), 6 branches in the Mälardalen region, HQ Västerås. 210 employees, revenue SEK 980M. 16,000 SKUs. A Swedish builders'-merchant ERP. Branches order independently; inter-branch transfers are messy; overstock of slow items and stockouts of builders' basics; the construction slowdown squeezes margins.
- **Stakeholders:** Camilla Nyström (CFO, Erik's sister; careful with numbers; pushed for the discount); Fredrik Åberg (logistics manager; champion; built his own Power BI dashboards).
- **Source:** Outbound SDR. Elin cold-called Erik; he liked her persistence.
- **Deal:** Growth, EUR 72,000/yr; implementation EUR 22,000; 3-year term; 8% discount. TCV = 72,000 × 3 × 0.92 + 22,000 = 220,720. Closed won 2026-10-30. Kickoff 2026-11-17.
- **Budget:** Approved: Erik said "we have the money, the question is whether it works".
- **Competition:** Status quo.
- **Outcome:** Won. Reasons: fast exec decision, the branch-transfer feature, Fredrik's championing.
- **Activity plan:**
  1. 2026-08-12 call: Elin's cold call, 6 min. Erik: "Send me an email, I'll read it tonight."
  2. 2026-08-12 email (outbound): Elin's email.
  3. 2026-08-13 email (inbound): Erik replies at 23:14: "OK. Thursday next week."
  4. 2026-08-20 online meeting (Teams): discovery with Sofia; Erik and Fredrik, 45 min. Budget confirmed in the meeting. Stage new → discovery → qualified (both on this date).
  5. 2026-09-03 in-person: Västerås HQ and the timber yard, demo (Sofia, Priya; Erik, Fredrik, Camilla). Recorded. Sofia's voice memo: Erik walked her through the timber yard in the rain; decides things on the spot; Camilla is the one to convince on numbers; Fredrik is a rock star with his own Power BI dashboards. Stage → demo.
  6. 2026-09-10 email (outbound): proposal (doc-13-proposal). Stage → proposal.
  7. 2026-09-24 online meeting (Teams): proposal review; Camilla pushes for a discount. Stage → negotiation.
  8. 2026-10-07 call: Johan Berg and Erik negotiate. Erik asks for 15%; they settle on 8% with a 3-year term.
  9. 2026-10-30 email (inbound): signed order form via e-signature notification and a short note from Erik. Stage → closed_won.
  10. 2026-11-17 online meeting (Teams): kickoff with Nora Lind (CSM), Sofia, Priya; Erik for 15 min, Fredrik, Camilla.
  11. 2026-12-02 email (inbound): Fredrik: the first data integration is done; Erik is happy.
- **Documents:** doc-13-proposal (accepted), doc-13-order-form (signed).
- **Next step:** 2026-12-15, data validation workshop, owner Nora Lind.
- **Signals:** A model fast deal: executive sponsor plus champion plus a clear pain. A useful benchmark for stage durations.

## Lead 14: Gabriela Rossi, Maison Lefèvre Chocolatier SA (negotiation)

- **Ids:** lead-14, slug `14-maison-lefevre`, p-14, c-14, deal-14. Domain `maisonlefevre.example`.
- **Owner:** Daniel Okafor. Support: Priya Raman, Johan Berg.
- **Person:** Gabriela Rossi (she/her), Operations Director, about 43. Italian, moved to Belgium in 2015. MBA from Bocconi. Previously at a fictional confectionery group. Warm but tough; procurement-savvy; runs meetings precisely. Speaks Italian, French and English, some Dutch.
- **Company:** Maison Lefèvre Chocolatier SA. Premium Belgian chocolate maker. HQ in Wavre, production in Ghent. 230 employees, revenue EUR 75M. 40 own boutiques (BE, NL, FR, UK) plus department stores and airport retail. Family-owned with a private-equity minority. 1,200 SKUs including seasonal one-offs. About 60% of revenue in three peaks (Easter, Christmas, Valentine's Day). Shelf life 6-9 months. Cocoa prices have tripled, so inventory is expensive. ERP SAP Business One. Seasonal leftovers are written off after the peaks.
- **Stakeholders:** Laurent Lefèvre (CEO, family; charming; asks whether AI understands "the magic of Valentine's"); Sophie Claes (procurement manager; runs the negotiation; tough); Vincent Dubois (Finance Director; wants phased payments); Ines Peeters (supply planner; user; supportive).
- **Source:** Inbound website. Gabriela found the Fresh module through search and filled in the form on 2026-07-07.
- **Deal:** Growth + Fresh + Scenario = EUR 102,000/yr; implementation EUR 32,000; 3-year term; 12% discount (agreed 2026-11-20 with Johan's approval); CPI cap 4%; SLA service credits. Probability 70%. Expected close 2026-12-17; must be live for Easter 2027 production planning (Easter is 28 March 2027).
- **Budget:** Approved: "We have 110,000 a year for this" (Gabriela).
- **Competition:** Status quo; earlier looked at Kinetiq (too big). Effectively no competitor left; procurement uses Kinetiq as leverage.
- **Activity plan:**
  1. 2026-07-08 email (outbound): Daniel replies to the form submission.
  2. 2026-07-15 online meeting (Zoom): discovery, 45 min. Stage new → discovery.
  3. 2026-08-26 online meeting (Zoom): deep-dive with Ines Peeters (planner). Stage → qualified.
  4. 2026-09-09 online meeting (Teams): demo on seasonal planning (Priya). Stage → demo.
  5. 2026-09-25 in-person: Ghent production site, tasting (Daniel, Priya; Gabriela, Laurent, Ines, Sophie). Recorded. Daniel's voice memo: Gabriela ran it "like a Swiss watch, an Italian Swiss watch"; Laurent brought pralines and asked about "the magic of Valentine's"; Sophie sat silently taking notes ("she'll be the tough one later"); ate far too much chocolate.
  6. 2026-10-09 email (outbound): proposal v1 (doc-14-proposal-v1). Stage → proposal.
  7. 2026-10-23 online meeting (Teams): proposal review; Vincent asks for phased payments.
  8. 2026-11-06 email (inbound): Sophie sends redlines and demands (18% off, CPI cap 3%, SLA credits, liability cap). Stage → negotiation.
  9. 2026-11-13 call (outbound): Daniel and Sophie, a tough negotiation call.
  10. 2026-11-20 online meeting (Teams): Johan, Daniel, Gabriela, Sophie. They settle on 12% for 3 years, CPI cap 4% and SLA credits.
  11. 2026-12-04 email (inbound): Sophie: the final contract is with legal; signature expected by 17 December; Gabriela wants a kickoff on 5 January.
- **Documents:** doc-14-proposal-v1 (superseded), doc-14-proposal-v2 (sent after 20 Nov).
- **Next step:** 2026-12-10, legal call to finalise the liability clause, owner Daniel.
- **Signals:** Hard deadline (Easter) works in Tideline's favour; procurement theatre; the CEO's emotional objection about "the magic" was handled with a seasonal-launch demo.

## Lead 15: Ahmed Yusuf, Pawtrail Nordic AB (discovery)

- **Ids:** lead-15, slug `15-pawtrail-nordic`, p-15, c-15, deal-15. Domain `pawtrail.example`.
- **Owner:** Marcus Ek. Support: Priya Raman.
- **Person:** Ahmed Yusuf (he/him), Head of Inventory & Fulfilment, about 33. Grew up in Malmö; MSc Industrial Engineering from LTH (Lund). Previously at a fictional logistics start-up. Data-driven, writes SQL himself, replies to emails within minutes; a likely champion but tempted to build in-house.
- **Company:** Pawtrail Nordic AB. Pet-supplies e-commerce (food, accessories), Malmö. 95 employees, revenue SEK 520M, growing 40% a year. VC-backed; raising a Series C in 2027. 7,500 SKUs; subscription auto-ship orders are about 35% of revenue. Microsoft Dynamics 365 Business Central plus an in-house warehouse system. Pains: one-off demand spikes, heavy and bulky pet food filling the warehouse, expiry on food, unreliable supplier deliveries.
- **Stakeholders:** Sara Lindqvist (CEO and co-founder; economic buyer; not met yet); Jakob Persson (CTO; wants his data team to build it; blocker); Felicia Holm (Head of Finance).
- **Source:** Inbound. Signed up for the free Forecast Health Check on 2026-11-02.
- **Deal:** Growth, EUR 72,000/yr est.; implementation EUR 20,000. Probability 25%. Expected close 2027-03-15.
- **Budget:** In process: Q1 2027 planning. Sara is open; the CTO's build-versus-buy view is the risk.
- **Competition:** In-house build (Jakob); Forecastly.
- **Activity plan:**
  1. 2026-11-03 email (outbound): Marcus's outreach after the Health Check signup.
  2. 2026-11-05 email (inbound): Ahmed's questions about the data format.
  3. 2026-11-12 online meeting (Google Meet): Health Check results walkthrough (Priya, Marcus; Ahmed). Accuracy on the top 500 SKUs is much better than their current method. Stage new → discovery.
  4. 2026-11-13 email (outbound): recap.
  5. 2026-11-20 in-person: Malmö office (Marcus; Ahmed, Jakob). Recorded. Marcus's voice memo: Ahmed is great, all energy, sneakers, a whiteboard full of SQL; Jakob thinks his data team can build it in 3 months with an open-source library ("ha, they all think that"); the office dog Kanelbulle sat on his foot the whole meeting; needs a build-versus-buy TCO; Ahmed hinted that Sara is raising a Series C so margins matter.
  6. 2026-11-27 call (inbound): Ahmed and Marcus on build versus buy; Ahmed asks for a TCO comparison and API docs.
  7. 2026-12-04 email (outbound): Marcus sends a draft TCO (doc-15-tco) and API docs (mat-integrations), and proposes a meeting with Sara.
- **Documents:** doc-15-tco (draft).
- **Next step:** 2026-12-16, meeting with Sara, Jakob and Ahmed (Google Meet), owner Marcus.
- **Signals:** Build versus buy with a CTO blocker; the champion is technical; the fundraising context means margins and focus matter.

---

# Closed deals: history (leads 16–23)

Eight deals that closed between April and October 2026, added so the Deal Coach has a history to learn from. With leads 06 (lost) and 13 (won), the history is 7 lost and 3 won. They are **lighter** than leads 01–15 (see "Lighter format" below) but use the same schema, ids and rules.

Each lost deal is built around one root cause that also shows up in some of the open deals; the cause, the stage where the warning first became visible, and the line that shows it are listed under **Coach**. That line must appear in the raw data (transcript, email, repNotes or voice memo), said naturally.

| # | Contact | Company | Country | Owner | Outcome | Lost at / closed | Annual (EUR) | Cause |
|---|---|---|---|---|---|---|---|---|
| 16 | Mette Kragh, E-commerce & Operations Manager | Lindvig Living ApS | DK | Marcus | lost | proposal, 2026-04-20 | 30,000 | Budget not qualified before the demo |
| 17 | Annelie Forsberg, COO | Grönskog Trädgård AB | SE | Marcus | lost | proposal, 2026-09-07 | 84,000 | Proposal emailed with no next step booked |
| 18 | Owen Pritchard, Operations Manager | Brackenridge Foodservice Ltd | UK | Daniel | lost | demo, 2026-08-28 | 84,000 | Single-threaded: champion left |
| 19 | Joost van Dalen, Head of Supply Chain | Huisman Wonen B.V. | NL | Daniel | lost | negotiation, 2026-09-15 | 145,000 | Buying process unknown until negotiation |
| 20 | Stefanie Roth, Head of Supply Chain | Kaltenbach Getränke GmbH | DE | Hannah | lost | proposal, 2026-09-08 | 90,000 | IT blocker surfaced late |
| 21 | Kari Solheim, Category & Purchasing Director | Fjordbygg AS | NO | Sofia | lost | proposal, 2026-10-06 | 102,000 | Quote did not fit the company's size |
| 22 | Johanna Berglund, CFO | Mälarfrys AB | SE | Sofia | won | 2026-06-02 | 84,000 | — |
| 23 | Reto Ammann, CEO | Bergfeld Sporternährung AG | CH | Hannah | won | 2026-07-07 | 84,000 | — |

## Lighter format

- lead.json: complete, as for leads 01–15, including `deal.budget.maxAnnualEur` (number or null) and `deal.outcome` with `reason`, `details` and `lessons`. LinkedIn profile with 3–4 positions and 3–5 recent activities.
- Activities: only those listed. Transcript lengths: calls 12–30 turns (500–1,300 words), online meetings 25–50 turns (1,000–2,000 words), recorded in-person meetings 35–60 turns (1,500–2,500 words). Voice memos 200–450 words. Emails as usual.
- Documents only where listed.
- What the coach measures must come out of the data as described per deal: how many prospect-side people took part (participants with `side: "prospect"`, plus prospect email senders), how many outbound emails got a reply in the same thread, the contact's `buyingRole`, and the date of the contact's latest LinkedIn activity.

## Lead 16: Mette Kragh, Lindvig Living ApS (lost)

- **Ids:** lead-16, slug `16-lindvig-living`, p-16, c-16, deal-16. Domain `lindvigliving.example`. Owner Marcus Ek; support Priya Raman.
- **Person:** Mette Kragh (she/her), E-commerce & Operations Manager, about 38. Influencer, not the budget holder; reports to founder-CEO Anders Lindvig. Friendly, practical. LinkedIn: last activity 2026-02 (inactive since).
- **Company:** Lindvig Living ApS. Scandinavian furniture and home-goods webshop plus one showroom, Aarhus. 58 employees, DKK 95M revenue, founder-owned. 2,400 SKUs, bulky goods from Poland and Vietnam with long lead times. Shopify plus a small cloud accounting system.
- **Stakeholders:** Anders Lindvig (founder & CEO, economic buyer; never met).
- **Source:** Inbound website form, 2026-03-03.
- **Deal:** Starter, EUR 30,000/yr + EUR 8,000 implementation, 1-year. Budget: Mette in discovery: "we were thinking something like ten to fifteen thousand euros a year"; maxAnnualEur 15,000; status insufficient.
- **Activities:** (1) 2026-03-03 email inbound, form notification; (2) 2026-03-03 email outbound, Marcus replies; (3) 2026-03-10 online meeting (Google Meet) discovery, Mette states the budget, Marcus answers "let's look at the value first and talk numbers after"; (4) 2026-03-24 online meeting (Google Meet) demo with Priya, Mette loves it; (5) 2026-03-25 email outbound, pricing and proposal; (6) 2026-04-08 call inbound, Mette: Anders says it's double what they planned, Averly quoted about 14k; (7) 2026-04-20 email inbound, they chose Averly Planning.
- **Stages:** new 03-03 → discovery 03-10 → demo 03-24 (qualified skipped) → proposal 03-25 → closed_lost 04-20.
- **Coach:** cause "Budget not qualified before the demo"; warning visible at Discovery (03-10): the budget sentence above. Lesson: price to the budget or exit before the demo.
- **Metrics to land:** 1 prospect contact; Marcus's emails mostly answered.

## Lead 17: Annelie Forsberg, Grönskog Trädgård AB (lost)

- **Ids:** lead-17, slug `17-gronskog-tradgard`, p-17, c-17, deal-17. Domain `gronskog.example`. Owner Marcus Ek; support Elin Sjöberg, Priya Raman.
- **Person:** Annelie Forsberg (she/her), COO, about 50. Economic buyer. Warm, busy, decisive in person, slow on email. LinkedIn active (posts about spring season).
- **Company:** Grönskog Trädgård AB. Garden-centre chain, 9 centres around Lake Mälaren and Uppsala, HQ Enköping. 260 employees, SEK 640M revenue, family-owned. 7,500 SKUs; plants are perishable; 45% of revenue in April–June.
- **Stakeholders:** Tobias Lund (purchasing manager; supportive).
- **Source:** Outbound SDR. Elin called Annelie on 2026-05-12.
- **Deal:** Growth + Fresh, EUR 84,000/yr + EUR 25,000 implementation, 1-year. Budget: "we've set aside about a million kronor"; maxAnnualEur 88,000; approved.
- **Activities:** (1) 2026-05-12 call, Elin's cold call (short); (2) 2026-05-12 email outbound, Elin's follow-up; (3) 2026-05-20 online meeting (Teams) discovery and qualification with Marcus, Annelie and Tobias, budget confirmed; (4) 2026-06-04 in-person garden-centre visit and demo in Enköping (Marcus, Priya; Annelie, Tobias), recorded; at the end Annelie says "send it over and we'll look at it after midsummer" and no meeting is booked. Marcus's voice memo: strawberries and fika, "honestly this is basically done, I'd say eighty percent". (5) 2026-06-12 email outbound, proposal sent by email only (doc-17-proposal); (6) 2026-07-01 email outbound, check-in, no reply; (7) 2026-08-17 email outbound, second follow-up, no reply; (8) 2026-09-07 email inbound, Annelie: a tough season, they will revisit next year.
- **Stages:** new 05-12 → discovery 05-20 → qualified 05-20 → demo 06-04 → proposal 06-12 → closed_lost 09-07.
- **Documents:** doc-17-proposal.
- **Coach:** cause "Proposal emailed with no next step booked"; warning visible at Demo (06-04): "send it over and we'll look at it after midsummer", with no meeting booked. Also the gap between Marcus's "eighty percent" and the evidence.
- **Metrics to land:** 2 prospect contacts; low reply rate (two unanswered follow-ups).

## Lead 18: Owen Pritchard, Brackenridge Foodservice Ltd (lost)

- **Ids:** lead-18, slug `18-brackenridge-foodservice`, p-18, c-18, deal-18. Domain `brackenridgefs.example`. Owner Daniel Okafor; support Priya Raman.
- **Person:** Owen Pritchard (he/him), Operations Manager, about 41. Champion with no budget authority; protective of his relationship with the MD. LinkedIn: new job posted 2026-07 at a fictional competitor wholesaler.
- **Company:** Brackenridge Foodservice Ltd. Foodservice wholesaler to pubs, restaurants and schools, Leeds. 340 employees, GBP 120M revenue, privately owned. 6,800 SKUs, 40% chilled.
- **Stakeholders:** Graham Whitlock (Managing Director, economic buyer; never met); Kerry Bates (Owen's replacement from July; unknown).
- **Source:** Inbound website, Owen filled in the form on 2026-04-14.
- **Deal:** Growth + Fresh, EUR 84,000/yr + EUR 25,000 implementation. Budget: Owen: "there's money in the ops budget, I'd need to check with Graham"; maxAnnualEur null; unknown.
- **Activities:** (1) 2026-04-14 email inbound, form and Owen's note; (2) 2026-04-14 email outbound, Daniel replies; (3) 2026-04-22 online meeting (Teams) discovery, Owen alone; (4) 2026-05-07 online meeting (Teams), qualification with Owen alone: Daniel asks to bring Graham in and Owen says "leave Graham to me, he trusts my calls"; repNotes from Daniel: single-threaded, noted, moving on anyway; (5) 2026-05-28 online meeting (Teams), demo with Priya, still only Owen; (6) 2026-06-25 call, Owen enthusiastic, will take it to Graham "after the summer"; (7) 2026-07-20 email inbound from Kerry Bates: Owen has left the business, she will pick it up when things settle; (8) 2026-08-03 email outbound, Daniel to Kerry, no reply; (9) 2026-08-28 email outbound, Daniel closes the file politely.
- **Stages:** new 04-14 → discovery 04-22 → qualified 05-07 → demo 05-28 → closed_lost 08-28.
- **Coach:** cause "Single-threaded deal"; warning visible at Qualified (05-07): "leave Graham to me". Lesson: a second contact, ideally the economic buyer, before the demo.
- **Metrics to land:** 1 prospect contact (2 counting Kerry's single email); reply rate falls off after July.

## Lead 19: Joost van Dalen, Huisman Wonen B.V. (lost)

- **Ids:** lead-19, slug `19-huisman-wonen`, p-19, c-19, deal-19. Domain `huismanwonen.example`. Owner Daniel Okafor; support Priya Raman, Johan Berg.
- **Person:** Joost van Dalen (he/him), Head of Supply Chain, about 45. Champion; confident, "I'll handle the internals". LinkedIn active.
- **Company:** Huisman Wonen B.V. Home and garden retail chain, 62 stores in the Netherlands and Belgium, HQ Amersfoort. 1,400 employees, EUR 310M revenue, PE-owned. 24,000 SKUs. Its public supplier policy says purchases above EUR 100,000 need a formal tender.
- **Stakeholders:** Marieke Bos (finance controller; supportive); Ruud Hendriksen (IT; neutral); Ilse de Graaf (procurement manager; appears only at negotiation).
- **Source:** Event. Daniel met Joost at a retail logistics conference in Utrecht in March; the first activity is Daniel's follow-up.
- **Deal:** Enterprise, EUR 145,000/yr + EUR 60,000 implementation. Budget: "we have around 150k a year for this"; maxAnnualEur 150,000; earmarked.
- **Activities:** (1) 2026-03-24 email outbound, follow-up after the conference; (2) 2026-04-07 online meeting (Teams) discovery; (3) 2026-04-28 online meeting (Teams) qualification with Joost and Marieke: Daniel asks how they usually buy software of this size and Joost says "I'll sort the paperwork, don't worry about procurement"; (4) 2026-05-26 in-person Amersfoort HQ demo (Daniel, Priya; Joost, Marieke, Ruud), recorded; Daniel's voice memo notes procurement wasn't in the room "which I noted and then did nothing about"; (5) 2026-06-16 email outbound, proposal (doc-19-proposal); (6) 2026-07-08 online meeting (Teams) with Joost and Ilse de Graaf: above EUR 100,000 the supplier policy requires a tender; (7) 2026-09-15 email inbound from Ilse: the tender is planned for Q1 2027 and Tideline will be invited.
- **Stages:** new 03-24 → discovery 04-07 → qualified 04-28 → demo 05-26 → proposal 06-16 → negotiation 07-08 → closed_lost 09-15.
- **Documents:** doc-19-proposal.
- **Coach:** cause "Buying process unknown until negotiation"; warning visible at Qualified (04-28): "I'll sort the paperwork, don't worry about procurement", with a public supplier policy. Lesson: map the paper process by qualified, especially above 1,000 employees.
- **Metrics to land:** 4 prospect contacts; good reply rate.

## Lead 20: Stefanie Roth, Kaltenbach Getränke GmbH (lost)

- **Ids:** lead-20, slug `20-kaltenbach-getraenke`, p-20, c-20, deal-20. Domain `kaltenbach-getraenke.example`. Owner Hannah Fischer; support Priya Raman.
- **Person:** Stefanie Roth (she/her), Head of Supply Chain, about 42. Champion; energetic; avoids "bothering IT". LinkedIn active.
- **Company:** Kaltenbach Getränke GmbH. Beverage wholesaler (drinks for retail and gastronomy), Augsburg, Bavaria. 480 employees, EUR 210M revenue, family-owned. 5,200 SKUs; strong summer and event peaks; SAP ECC with S/4HANA migration planned for 2027.
- **Stakeholders:** Bernd Wagner (Head of IT; blocker; first appears at the proposal review); Thomas Kaltenbach (Managing Director, economic buyer; agrees with IT in the end).
- **Source:** Inbound website, 2026-03-11.
- **Deal:** Growth + Scenario, EUR 90,000/yr + EUR 30,000 implementation. Budget: "about 100,000 euros a year"; maxAnnualEur 100,000; earmarked.
- **Activities:** (1) 2026-03-11 email inbound, Stefanie's form message; (2) 2026-03-18 online meeting (Teams) discovery; (3) 2026-04-15 online meeting (Teams) deep-dive: Stefanie says "IT is buried in the S/4 project, let's not bother them yet, I'll bring them in when we're ready"; (4) 2026-05-06 in-person Augsburg visit and demo (Hannah, Priya; Stefanie and two planners), recorded; Hannah's voice memo worries that they haven't met IT ("na ja, Stefanie says later"); (5) 2026-06-02 online meeting (Teams), PoV results; (6) 2026-06-24 email outbound, proposal (doc-20-proposal); (7) 2026-07-14 online meeting (Teams), proposal review: Bernd Wagner joins for the first time and says no new planning system before S/4 go-live; (8) 2026-09-08 email inbound, Stefanie: management decided to wait for S/4HANA.
- **Stages:** new 03-11 → discovery 03-18 → qualified 04-15 → demo 05-06 → proposal 06-24 → closed_lost 09-08.
- **Documents:** doc-20-proposal.
- **Coach:** cause "IT blocker surfaced late"; warning visible at Qualified (04-15): "let's not bother them yet". Lesson: technical validation with IT before the demo.
- **Metrics to land:** 3 prospect contacts (IT only at the end); good reply rate.

## Lead 21: Kari Solheim, Fjordbygg AS (lost)

- **Ids:** lead-21, slug `21-fjordbygg`, p-21, c-21, deal-21. Domain `fjordbygg.example`. Owner Sofia Lindgren; support Priya Raman.
- **Person:** Kari Solheim (she/her), Category & Purchasing Director, about 47. Champion; analytical, careful about her credibility with the CFO. LinkedIn moderately active.
- **Company:** Fjordbygg AS. Building-supplies chain, 34 stores across Western Norway, HQ Bergen. 1,250 employees, NOK 5.8bn revenue, cooperative-owned. 21,000 SKUs. 34 stores is on the company website from day one.
- **Stakeholders:** Øyvind Rasmussen (CFO, economic buyer; never met); two category managers (users).
- **Source:** Inbound website, 2026-05-05.
- **Deal:** quoted at proposal as Growth plus extra capacity for 34 locations: EUR 72,000 + EUR 30,000 = EUR 102,000/yr; implementation EUR 30,000. Budget: Kari: "we've talked about 800,000 kroner a year"; maxAnnualEur 68,000; earmarked, anchored on Sofia's early "Growth starts at 72,000".
- **Activities:** (1) 2026-05-05 email inbound, form; (2) 2026-05-05 email outbound, Sofia replies; (3) 2026-05-13 online meeting (Teams) discovery: Kari asks for a ballpark and Sofia says "Growth starts at seventy-two thousand euros a year", while Kari has just described their 34 stores; (4) 2026-06-03 online meeting (Teams) qualification, budget stated; (5) 2026-08-19 in-person Bergen HQ demo (Sofia, Priya; Kari and two category managers), recorded; Sofia's voice memo: "I should have done the location maths in May. Thirty-four stores is not Growth at seventy-two."; (6) 2026-09-02 email outbound, proposal at EUR 102,000 (doc-21-proposal); (7) 2026-09-16 call inbound, Kari: the CFO asks why 72 became 102; (8) 2026-10-06 email inbound, the CFO declined; they'll look at their ERP vendor's planning module in 2027.
- **Stages:** new 05-05 → discovery 05-13 → qualified 06-03 → demo 08-19 → proposal 09-02 → closed_lost 10-06.
- **Documents:** doc-21-proposal.
- **Coach:** cause "Quote did not fit the company's size"; warning visible at Discovery (05-13): 34 stores against a 10-location tier, and the early price anchor. Lesson: check SKUs and locations against the tier before giving any number.
- **Metrics to land:** 3 prospect contacts; good reply rate; economic buyer never met.

## Lead 22: Johanna Berglund, Mälarfrys AB (won)

- **Ids:** lead-22, slug `22-malarfrys`, p-22, c-22, deal-22. Domain `malarfrys.example`. Owner Sofia Lindgren; support Priya Raman.
- **Person:** Johanna Berglund (she/her), CFO, about 46. Economic buyer; precise; asks for downside cases. LinkedIn active (posts about working capital).
- **Company:** Mälarfrys AB. Frozen and chilled food distributor to grocery and foodservice, Södertälje. 290 employees, SEK 1.6bn revenue, family-owned. 4,800 SKUs.
- **Stakeholders:** Mattias Nord (Head of Supply Chain; champion); Kenneth Aho (IT manager; supportive after an early technical session); Nadia Larsson (purchasing lead; user).
- **Source:** Inbound webinar (a February 2026 Tideline webinar on fresh and frozen planning).
- **Deal:** Growth + Fresh, EUR 84,000/yr + EUR 26,000 implementation; 3-year term with 8% discount traded for a case study and reference calls. TCV 84,000 × 3 × 0.92 + 26,000 = 257,840. Budget: "1.2 million kronor a year"; maxAnnualEur 105,000; approved.
- **Activities:** (1) 2026-02-17 email outbound, webinar follow-up; (2) 2026-02-24 online meeting (Teams) discovery with Johanna and Mattias; (3) 2026-03-10 online meeting (Teams) qualification and technical session with Kenneth; (4) 2026-03-31 in-person Södertälje warehouse demo (Sofia, Priya; Johanna, Mattias, Kenneth, Nadia), recorded; Sofia's voice memo: four people in the room, the CFO asking the right questions, a clean deal; (5) 2026-04-21 online meeting (Teams), PoV results; (6) 2026-05-05 email outbound, proposal (doc-22-proposal); (7) 2026-05-19 call, Johanna asks for 12% and Sofia trades 8% for a 3-year term, a case study and reference calls; (8) 2026-06-02 email inbound, signed.
- **Stages:** new 02-17 → discovery 02-24 → qualified 03-10 → demo 03-31 → proposal 05-05 → negotiation 05-19 → closed_won 06-02.
- **Documents:** doc-22-proposal.
- **Metrics to land:** 4 prospect contacts; high reply rate; contact is the economic buyer.

## Lead 23: Reto Ammann, Bergfeld Sporternährung AG (won)

- **Ids:** lead-23, slug `23-bergfeld-sporternaehrung`, p-23, c-23, deal-23. Domain `bergfeld-sport.example`. Owner Hannah Fischer (her first win); support Priya Raman.
- **Person:** Reto Ammann (he/him), CEO, about 51. Economic buyer; former competitive rower; direct, quick decisions. LinkedIn active.
- **Company:** Bergfeld Sporternährung AG. Sports-nutrition maker (powders, bars, drinks), Lucerne, Switzerland. 180 employees, CHF 95M revenue, founder-owned. 1,600 SKUs; shelf life 12–24 months; D2C plus retail and gyms. A Swiss mid-market ERP.
- **Stakeholders:** Simone Gerber (COO; champion); Luca Bianchi (demand planner; user); an external IT partner, Marco Steiner of a fictional Zug IT firm (technical, involved from the start).
- **Source:** Inbound website, 2026-04-09.
- **Deal:** Growth + Fresh, EUR 84,000/yr + EUR 24,000 implementation; 1-year with an option to extend; no discount (Hannah traded faster implementation scheduling instead). Budget: "CHF 100,000 a year"; maxAnnualEur 106,000; approved.
- **Activities:** (1) 2026-04-09 email inbound; (2) 2026-04-16 online meeting (Teams) discovery and qualification with Reto and Simone; (3) 2026-05-12 in-person Lucerne demo (Hannah, Priya; Reto, Simone, Luca, Marco), recorded; Hannah's voice memo, relieved: IT in the room from the start, the CEO decides; (4) 2026-06-03 online meeting (Teams), PoV results; (5) 2026-06-10 email outbound, proposal (doc-23-proposal); (6) 2026-06-23 call, Reto asks for 10% and Hannah holds price, giving an earlier kickoff slot instead; (7) 2026-07-07 email inbound, signed.
- **Stages:** new 04-09 → discovery 04-16 → qualified 04-16 → demo 05-12 → proposal 06-10 → negotiation 06-23 → closed_won 07-07.
- **Documents:** doc-23-proposal.
- **Metrics to land:** 4 prospect contacts; high reply rate; contact is the economic buyer.
