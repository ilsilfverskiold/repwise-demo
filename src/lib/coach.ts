// Builds the Deal Coach's data: per-deal metrics computed from the raw activities, plus the precomputed report.
import fs from "node:fs";
import path from "node:path";
import { cacheLife } from "next/cache";
import { coachingLoop } from "./coach-loop";
import { getLeads, getSeller } from "./data";
import type { CoachData, CoachDeal, CoachRep, CoachReport } from "./coach-types";
import type { Lead, StageId } from "./types";

/** Call inside a "use cache" function. Production: the data only changes on deploy. Dev: refresh data/ edits
 *  in the background after 5 s; expire stays at 5 min so the pages still prerender instead of becoming dynamic. */
export function cacheData() {
  if (process.env.NODE_ENV === "development") cacheLife({ stale: 300, revalidate: 5, expire: 300 });
  else cacheLife("max");
}

const REPORT_FILE = path.join(process.cwd(), "data", "coach", "2026-w49.json");
const WORKING_STAGES: StageId[] = ["new", "discovery", "qualified", "demo", "proposal", "negotiation"];

function stageIndex(lead: Lead): number {
  const { stage } = lead.deal;
  if (stage === "closed_won" || stage === "closed_lost") {
    const before = lead.stageHistory.filter((h) => WORKING_STAGES.includes(h.stage)).at(-1);
    return before ? WORKING_STAGES.indexOf(before.stage) + 1 : 1;
  }
  return WORKING_STAGES.indexOf(stage) + 1;
}

function prospectContacts(lead: Lead): number {
  const names = new Set<string>();
  const companyDomain = lead.company.domain;
  for (const a of lead.activities) {
    if (a.type === "email") {
      if (a.direction === "inbound" && a.from.email.endsWith(companyDomain)) names.add(a.from.name.toLowerCase());
    } else {
      for (const p of a.participants) if (p.side === "prospect") names.add(p.name.toLowerCase());
    }
  }
  return names.size;
}

function economicBuyerEngaged(lead: Lead): boolean {
  if (lead.person.buyingRole === "economic_buyer") return true;
  const ebIds = new Set(lead.stakeholders.filter((s) => s.buyingRole === "economic_buyer").map((s) => s.id));
  return lead.activities.some((a) => a.type !== "email" && a.participants.some((p) => p.personId && ebIds.has(p.personId)));
}

function toCoachDeal(lead: Lead): CoachDeal {
  const { deal } = lead;
  const max = deal.budget.maxAnnualEur;
  const last = lead.activities.at(-1); // getLeads() sorts activities by date
  return {
    id: lead.id,
    slug: lead.slug,
    name: lead.person.fullName,
    role: lead.person.title,
    company: lead.company.name,
    repId: deal.ownerId,
    valueK: Math.round(deal.amount.annual / 1000),
    budgetMaxK: max === null ? null : Math.round(max / 1000),
    budgetCovers: max === null ? deal.budget.status === "approved" : max >= deal.amount.annual,
    auth: lead.person.buyingRole,
    ebEngaged: economicBuyerEngaged(lead),
    status: deal.stage === "closed_won" ? "won" : deal.stage === "closed_lost" ? "lost" : "open",
    stageIndex: stageIndex(lead),
    contacts: prospectContacts(lead),
    employees: lead.company.employees,
    activityCount: lead.activities.length,
    nextStep: deal.nextStep ? { date: deal.nextStep.date, description: deal.nextStep.description } : null,
    closedAt: deal.closedAt ?? deal.outcome?.date ?? null,
    discountPct: deal.amount.discountPercent,
    source: deal.source,
    createdAt: deal.createdAt,
    lastActivity: last ? { date: last.date.slice(0, 10), type: last.type } : null,
  };
}

export function getCoachReport(): CoachReport {
  return JSON.parse(fs.readFileSync(REPORT_FILE, "utf8")) as CoachReport;
}

export function getCoachDeals(): CoachDeal[] {
  return getLeads().map(toCoachDeal);
}

/** Account executives only: the reps who own deals. */
export function getCoachReps(): CoachRep[] {
  const owners = new Set(getLeads().map((l) => l.deal.ownerId));
  return getSeller()
    .team.filter((t) => owners.has(t.id))
    .map((t) => ({ id: t.id, name: t.name, initials: t.name.split(" ").map((p) => p[0]).join("") }));
}

export async function getCoachData(): Promise<CoachData> {
  "use cache";
  cacheData();
  const report = getCoachReport();
  const loop = coachingLoop(getLeads(), report.reportDate, report.reviews);
  return { deals: getCoachDeals(), reps: getCoachReps(), report, loop };
}
