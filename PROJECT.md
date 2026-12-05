# Repwise: project brief

**Live demo:** https://repwise-demo-lac.vercel.app/ (landing page) and https://repwise-demo-lac.vercel.app/coach (Deal Coach)
**Code:** https://github.com/ilsilfverskiold/repwise-demo

## Current demo status

A working demo on a synthetic sales dataset. No real customer data is used. There are no customers, pilots or revenue yet.

| Part | Status |
| --- | --- |
| Landing page and Deal Coach | Works, on sample data |
| Deal metrics, conversion, follow-up flags, rep comparisons | Works: computed from the sample records |
| Coaching findings, lost-deal postmortems, won-deal analyses | Simulated: written in advance in the format the AI will produce; a script checks every quote is word for word in its source |
| Individual deal pages | In progress |
| Manager review counts; pilot request form | Simulated: sample numbers; the form sends nothing |
| CRM, email and call-recorder connections; AI writing the report | Planned, not built |

## 1. The idea

Repwise is an AI sales coach for B2B sales managers. It reads the CRM together with customer emails and call and meeting transcripts, and finds open deals that have gone quiet or are repeating a mistake that lost earlier deals. Each finding shows the exact quote it is based on. The manager reviews it before it reaches the rep.

## 2. The problem / challenge

B2B deals with long cycles and several stakeholders are often lost for reasons visible weeks earlier: the economic buyer was never met, IT came in late, a proposal went out with no meeting booked to walk through it, or a discount was given for nothing.

That evidence sits in calls, emails and notes, not in CRM fields. Managers cannot listen to every call, so pipeline reviews rely on what reps report. Lost-deal reviews, when they happen, rarely become a check on open deals.

How much time managers spend on this, and how many losses follow known patterns, is unknown. Both are hypotheses to test (section 10).

## 3. The main customer

- **Feels the problem:** first-line managers of B2B sales teams of roughly 5 to 30 account executives, with multi-month cycles and buying groups of several people.
- **Buys:** the head of sales, with revenue operations as technical owner and IT and legal approving data access.
- **Uses it:** managers weekly; reps see findings after review.

Starting hypothesis: European mid-market software and B2B services companies on HubSpot or Salesforce that already record calls. Which segment feels it most is unknown.

## 4. How the product works and addresses the issue

1. **Read:** read-only access to the CRM, customer email, call and meeting transcripts, and rep voice notes.
2. **Compare:** open deals are checked against what happened in won and lost deals, using a team rubric (qualification, multi-threading, economic buyer access, close plan, negotiation).
3. **Cite:** each finding names who said what, where and when. One click opens the source.
4. **Review:** the manager accepts, corrects or dismisses each finding; corrections update the rubric.
5. **Act and measure:** a fix for the open deal, a rule for next round, and behaviour and conversion tracked before and after.

The AI helps decide where to look first and suggests grounded next steps that people can inspect and correct. It does not score people or make decisions. Missing CRM activity is a data gap to check, not proof that a rep failed to act.

## 5. Demo flow

1. **Landing page:** what Repwise reads, what it never reads, and a pricing hypothesis.
2. **Deal Coach:** the week 49 report for Tideline, a fictional software company with four account executives and 23 deals.
3. **Summary and Act now:** the costliest mistake, then 11 open deals with their issues, the lost deal each resembles and a suggested action.
4. **Recurring mistakes:** ranked by value lost, each with a quote, a fix and a rule.
5. **Where deals failed:** each lost deal, the stage lost at, and when the warning first showed.
6. **Why deals were won:** what worked, the move to repeat and the open deals it applies to.
7. **Is the coaching working:** behaviour and stage conversion, last 8 weeks against the 8 before, computed from the activities.
8. **Reps and next round:** one focus per rep, a rep filter, and rules you can switch on to see how many past losses each would have flagged.
9. **Deal pages (in progress):** findings with evidence, stage timeline, every call and email with its transcript, buying group, company and qualification.

## 6. Activity tracking with privacy in mind

Repwise tracks **follow-up coverage per account**: does the deal have a next step, has the economic buyer been met, who in the buying group has been reached. It does not measure rep productivity: no activity counts per person, no rankings, no productivity scores, no covert monitoring. It reads customer-facing conversations linked to deals, never internal chat or email between colleagues, and reps see every finding about their deals.

The rep coaching panel compares each rep's deal patterns with the team average. It is the closest the product comes to evaluating individuals, so we will test it with reps and employee representatives, and it may need to be optional.

We do not claim Repwise is compliant by default. Each employer must assess the purpose, legal basis, employee notice, proportionality, and any labour law, union or works council obligations. Retention limits, access controls and EU hosting are planned, not built.

## 7. Data approach

The demo data is synthetic. Tideline, a fictional company selling demand-planning software, has 23 deals (13 open, 7 lost, 3 won) and 201 activities: emails, calls, and online and in-person meetings. 98 have transcripts and 21 have rep voice memos. All people and companies are fictional; email domains end in `.example`.

- **Computed:** every number on the pages comes from the records, using code that will run unchanged on real data.
- **Written in advance:** coaching findings sit in a weekly report file in the format the AI will produce. A validation script checks each quote against its source and each deal reference against the records.
- **Planned:** connectors for CRM, email and call recorders, and an AI pipeline that writes the report, with the same quote check rejecting any finding it cannot ground.
- **Unknown:** how accurate AI findings are on real deals, and how many target teams record calls.

## 8. Value proposition and measurement

Hypothesis for managers: a short weekly list of deals to act on, with evidence, in less time than today's pipeline reviews. Hypothesis for heads of sales: fewer deals lost to known patterns and a more honest forecast.

| Pilot measure | How |
| --- | --- |
| Finding quality | Share accepted, corrected or dismissed by managers |
| Manager time | Review time reported before and during the pilot |
| Behaviour change | Economic buyer in meetings, customer-owned dated next steps, proposals walked through live |
| Conversion and win rate | Stage history now; win rate once the sample is large enough |

We have no outcome data. The demo's "Is the coaching working?" figures come from synthetic data and show the method, not a result.

## 9. Why now / what is different

**Why now:** many sales teams now record and transcribe calls, and language models can read long transcripts and quote them precisely enough to check. Cost per deal analysed is still to be measured.

**What is different:** CRMs store fields; conversation tools mostly analyse one call at a time. Repwise links won and lost deals to the open pipeline, with evidence, a fix and manager review. It coaches on deals, not on people.

**Defensibility:** no moat today. To test: a rubric that improves with each team's corrections, the evidence-checking layer, and a place in the weekly management routine. CRM and conversation-intelligence vendors could build similar features.

**Scaling:** standard connectors, one data model for deals, activities and transcripts, and a default rubric teams adjust in settings, not code. Onboarding effort per team is unknown and will be measured.

## 10. What we are validating next

- **Problem:** 15 to 20 interviews with sales managers and heads of sales on how they find at-risk deals today and what it costs.
- **Accuracy:** run the AI pipeline on two or three teams' historical deals, with consent; the acceptance threshold is set before the test.
- **Willingness to pay:** offer the paid 60-day pilot on the landing page (€1,900, a hypothesis) and count yeses.
- **Repeat usage and retention:** weekly active managers over eight weeks and share of findings reviewed.
- **Onboarding and expansion:** hours to set up each team; whether a second team adopts it.
- **Privacy acceptance:** reactions from reps and employee representatives.

## 11. One-line pitch

Repwise reads your team's sales calls, emails and CRM, and tells the manager which open deals are repeating the mistakes that lost the last ones, with the quote to prove it.

## Assumptions to validate

- [ ] Deals are lost to patterns visible in calls and emails weeks earlier.
- [ ] Managers will spend about 15 minutes a week reviewing findings.
- [ ] Enough target teams record calls and can grant read-only email access.
- [ ] AI findings are accurate enough that managers accept most of them.
- [ ] Reps accept deal-level coaching from conversation data when it is open to them.
- [ ] Employers can establish a legal basis, and employee representatives agree.
- [ ] Heads of sales pay per rep at the prices shown (€49 to €89 a month) and pay for a pilot.
- [ ] New teams can be set up without custom work.
- [ ] Behaviour changes within eight weeks; win-rate effects show later.
- [ ] Repwise stays distinct as CRM and conversation-intelligence vendors add AI.
