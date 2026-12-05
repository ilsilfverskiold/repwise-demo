// The landing page's live panels (hero, product cards), computed from the synthetic pipeline.
import { cacheLife } from "next/cache";
import { getCoachDeals, getCoachReport, getCoachReps } from "./coach";
import { getLeads, getSeller } from "./data";
import { PIPELINE_STAGES, type CoachDeal, type IssueLevel } from "./coach-types";

export type RowTone = IssueLevel | "accent" | "muted";
export interface LandingRow {
  a: string;
  b: string;
  c: string;
  tone: RowTone;
}

export interface LandingData {
  team: string;
  queueOwner: string; // the rep whose work queue the product card shows
  objects: { icon: string; title: string; meta: string; n: string }[];
  nextChecks: { name: string; sub: string; state: string; tone: RowTone }[];
  gaps: { label: string; n: number }[];
  evidence: { title: string; rows: { label: string; value: string; tone?: RowTone; mono?: boolean }[] } | null;
  action: string;
  recovery: LandingRow[];
  workflow: LandingRow[];
  myQueue: LandingRow[];
  outcomes: LandingRow[];
}

const DAY = 86_400_000;
const daysBetween = (from: string, to: string) => Math.round((Date.parse(to) - Date.parse(from)) / DAY);
const shortDate = (iso: string) =>
  new Date(`${iso.slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
const nf = (n: number) => n.toLocaleString("en").replace(/,/g, " ");
const stageName = (d: CoachDeal) => PIPELINE_STAGES[d.stageIndex - 1];
const SOURCE: Record<string, string> = {
  referral: "Referral",
  inbound_website: "Website",
  inbound_webinar: "Webinar",
  inbound_content: "Content",
  event: "Event",
  outbound_sdr: "Outbound",
  partner: "Partner",
  linkedin: "LinkedIn",
};
const ACTIVITY: Record<string, string> = {
  email: "Email",
  call: "Call",
  online_meeting: "Online meeting",
  in_person_meeting: "Meeting",
};

interface Flag {
  text: string;
  rule: string;
  tone: IssueLevel;
  nextStep?: boolean;
}

/** Follow-up gaps on one open deal, worst first. */
function flagsFor(d: CoachDeal, reportDate: string): Flag[] {
  const flags: Flag[] = [];
  if (!d.nextStep) flags.push({ text: "No next step recorded", rule: "no next step, no task", tone: "bad", nextStep: true });
  else {
    const out = daysBetween(reportDate, d.nextStep.date);
    if (out < 0) flags.push({ text: `Next step date passed ${-out} days ago`, rule: "next step date in the past", tone: "bad", nextStep: true });
    else if (out > 30) flags.push({ text: `Next step ${out} days out`, rule: "next step 30+ days out", tone: "warn", nextStep: true });
  }
  if (!d.budgetCovers)
    flags.push({
      text: d.budgetMaxK === null ? "No budget figure confirmed" : `Budget €${d.budgetMaxK}k against a €${d.valueK}k quote`,
      rule: "budget below quote",
      tone: "warn",
    });
  if (d.contacts <= 1) flags.push({ text: "Only one contact engaged", rule: "single contact", tone: "warn" });
  if (d.stageIndex >= 4 && !d.ebEngaged) flags.push({ text: "Economic buyer not in a meeting yet", rule: "no economic buyer by demo", tone: "warn" });
  return flags;
}

export async function getLandingData(): Promise<LandingData> {
  "use cache";
  cacheLife("max");
  const report = getCoachReport();
  const { reportDate } = report;
  const deals = getCoachDeals();
  const leads = getLeads();
  const repName = new Map(getCoachReps().map((r) => [r.id, r.name]));
  const open = deals.filter((d) => d.status === "open").sort((a, b) => b.stageIndex - a.stageIndex);
  const flagged = open.map((d) => ({ d, flags: flagsFor(d, reportDate) }));
  const withFlags = flagged.filter((f) => f.flags.length).sort((a, b) => b.flags.length - a.flags.length);

  const people = leads.reduce((t, l) => t + 1 + l.stakeholders.length, 0);
  const activities = leads.reduce((t, l) => t + l.activities.length, 0);
  const objects = [
    { icon: "ph ph-briefcase", title: "Open opportunities", meta: "stage, next step, close date, owner", n: nf(open.length) },
    { icon: "ph ph-address-book", title: "Contacts", meta: "title, buying role, last touch", n: nf(people) },
    { icon: "ph ph-clock-counter-clockwise", title: "Activities", meta: "calls, meetings, emails, voice notes", n: nf(activities) },
    { icon: "ph ph-flag-checkered", title: "Closed deals", meta: "won and lost, with the reason", n: nf(deals.length - open.length) },
  ];

  // Next-step check: every deal whose next step is a problem, then the most advanced healthy ones.
  const stepFlag = (f: (typeof flagged)[number]) => f.flags.find((x) => x.nextStep);
  const picked = [...flagged.filter(stepFlag).slice(0, 3), ...flagged.filter((f) => !stepFlag(f))].slice(0, 5);
  const nextChecks = picked
    .sort((a, b) => b.d.stageIndex - a.d.stageIndex)
    .map((f) => {
      const sf = stepFlag(f);
      return {
        name: f.d.company,
        sub: `${stageName(f.d)} · ${f.d.nextStep ? `next step ${shortDate(f.d.nextStep.date)}` : "nothing scheduled"}`,
        state: sf ? sf.text.replace("Next step ", "").replace(/^./, (c) => c.toUpperCase()) : "Next step set",
        tone: (sf?.tone ?? "good") as RowTone,
      };
    });

  const count = (rule: (f: Flag) => boolean) => flagged.filter((f) => f.flags.some(rule)).length;
  const gaps = [
    { label: "No upcoming next step", n: count((f) => !!f.nextStep && f.tone === "bad") },
    { label: "Next step 30+ days out", n: count((f) => f.rule === "next step 30+ days out") },
    { label: "Budget below quote or unconfirmed", n: count((f) => f.rule === "budget below quote") },
    { label: "Only one contact engaged", n: count((f) => f.rule === "single contact") },
    { label: "No economic buyer by demo", n: count((f) => f.rule === "no economic buyer by demo") },
  ];

  const example = flagged.find(stepFlag) ?? withFlags[0];
  const exFlag = example ? (stepFlag(example) ?? example.flags[0]) : undefined;
  const evidence =
    example && exFlag
      ? {
          title: `${example.d.company} · ${stageName(example.d).toLowerCase()} deal; ${exFlag.text.toLowerCase()}`,
          rows: [
            { label: "Source", value: `CRM · ${example.d.id}` },
            {
              label: "Next step",
              value: example.d.nextStep ? `${shortDate(example.d.nextStep.date)} · ${example.d.nextStep.description.split(/[:.(]/)[0]}` : "Empty",
              tone: (exFlag.nextStep ? exFlag.tone : undefined) as RowTone | undefined,
            },
            {
              label: "Last activity",
              value: example.d.lastActivity ? `${ACTIVITY[example.d.lastActivity.type]} logged ${shortDate(example.d.lastActivity.date)}` : "None",
            },
            { label: "Rule", value: exFlag.rule, mono: true },
          ],
        }
      : null;
  const first = example?.d.name.split(" ")[0] ?? "the contact";
  const action =
    example?.d.nextStep && exFlag?.nextStep
      ? `Ask ${first} for a check-in before ${shortDate(example.d.nextStep.date)} and record it as the next step.`
      : `Schedule a follow-up with ${first} and record the next step.`;

  const recovery = withFlags.slice(0, 3).map((f, i) => ({
    a: f.d.company,
    b: f.flags[0].text,
    c: ["Needs review", "Sent to owner", "Snoozed"][i],
    tone: f.flags[0].tone as RowTone,
  }));

  const byStage = PIPELINE_STAGES.map((name, i) => {
    const inStage = flagged.filter((f) => f.d.stageIndex === i + 1);
    return { name, n: inStage.length, flagged: inStage.filter((f) => f.flags.length).length };
  })
    .filter((s) => s.n)
    .sort((a, b) => b.flagged - a.flagged || b.n - a.n)[0];
  const sourceCounts = Object.entries(Object.groupBy(deals, (d) => d.source)).sort((a, b) => (b[1]?.length ?? 0) - (a[1]?.length ?? 0))[0];
  const [src, srcDeals = []] = sourceCounts;
  const won = srcDeals.filter((d) => d.status === "won").length;
  const lost = srcDeals.filter((d) => d.status === "lost").length;
  const aged = flagged.filter((f) => daysBetween(f.d.createdAt, reportDate) >= 60);
  const agedFlagged = aged.filter((f) => f.flags.length).length;
  const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : "–");
  const workflow: LandingRow[] = [
    { a: byStage.name, b: `${byStage.flagged} of ${byStage.n} open deals flagged`, c: pct(byStage.flagged, byStage.n), tone: "accent" },
    { a: `${SOURCE[src] ?? src} leads`, b: `${srcDeals.length} deals · ${won} won · ${lost} lost`, c: won + lost ? `${pct(won, won + lost)} won` : "open", tone: "accent" },
    { a: "Opportunities 60+ days", b: `${agedFlagged} of ${aged.length} with a follow-up gap`, c: pct(agedFlagged, aged.length), tone: agedFlagged ? "warn" : "good" },
  ];

  const busiest = Object.entries(Object.groupBy(open, (d) => d.repId)).sort((a, b) => (b[1]?.length ?? 0) - (a[1]?.length ?? 0))[0];
  const myQueue = (busiest?.[1] ?? []).slice(0, 3).map((d, i) => {
    const f = flagsFor(d, reportDate)[0];
    return {
      a: d.company,
      b: f ? f.text : `Next step ${d.nextStep ? shortDate(d.nextStep.date) : "missing"}`,
      c: ["Handled", "Task proposed", "Snoozed"][i],
      tone: (["good", "accent", "muted"] as const)[i],
    };
  });

  const OUTCOME_SUB = ["sent to the owner's work queue", "rubric updated for the next run", "not raised again for this deal"];
  const OUTCOME_TONE: RowTone[] = ["good", "accent", "muted"];
  const outcomes = report.loop.split.map((s, i) => ({ a: s.label, b: OUTCOME_SUB[i] ?? "", c: String(s.n), tone: OUTCOME_TONE[i] ?? "muted" }));

  return {
    team: `${getSeller().company.name} sales team`,
    queueOwner: busiest ? (repName.get(busiest[0]) ?? "") : "",
    objects,
    nextChecks,
    gaps,
    evidence,
    action,
    recovery,
    workflow,
    myQueue,
    outcomes,
  };
}
