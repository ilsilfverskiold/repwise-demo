// The team rubric for one deal: computed from the deal record, then overridden by the coaching findings.
import { daysBetween, fmtDate } from "./dates";
import type { DealFinding, RubricRow } from "./deal-types";
import type { Lead, StageId } from "./types";

const WORKING: StageId[] = ["new", "discovery", "qualified", "demo", "proposal", "negotiation"];
const RANK = { good: 0, warn: 1, bad: 2 } as const;
const FROM_SEV = { good: "good", watch: "warn", problem: "bad" } as const;
const label = (s: string) => (s.charAt(0).toUpperCase() + s.slice(1).replace(/_/g, " ")).replace(/\bsdr\b/i, "SDR");

export function dealRubric(lead: Lead, findings: DealFinding[], reportDate: string): RubricRow[] {
  const { deal, person, stakeholders, activities, company } = lead;
  const group = [{ id: person.id, name: person.fullName, role: person.buyingRole }, ...stakeholders.map((s) => ({ id: s.id, name: s.fullName, role: s.buyingRole }))];
  const meetings = activities.filter((a) => a.type !== "email");
  const met = (g: (typeof group)[number]) => meetings.some((a) => a.participants.some((p) => p.personId === g.id || p.name === g.name));
  const metCount = group.filter(met).length;
  const ebs = group.filter((g) => g.role === "economic_buyer");
  const lastWorking = deal.stage.startsWith("closed") ? (lead.stageHistory.filter((h) => WORKING.includes(h.stage)).at(-1)?.stage ?? "new") : deal.stage;
  const stageIdx = WORKING.indexOf(lastWorking);
  const max = deal.budget.maxAnnualEur;
  const covers = max === null ? deal.budget.status === "approved" : max >= deal.amount.annual;
  const closed = deal.closedAt ?? deal.outcome?.date;
  const next = deal.nextStep;

  const row = (l: string, status: RubricRow["status"], note: string): RubricRow => ({ label: l, status, note, findingId: null });
  const rows: RubricRow[] = [
    row("Lead fit", covers ? "good" : "warn", covers ? `${label(deal.source)} · ${company.employees} employees` : max === null ? "No budget figure yet" : "Budget is below our quote"),
    row(
      "Qualification",
      deal.budget.status === "approved" || deal.budget.status === "earmarked" ? "good" : deal.budget.status === "in_process" ? "warn" : "bad",
      `Budget ${label(deal.budget.status).toLowerCase()}`,
    ),
    row("Multi-threading", metCount >= 3 || (metCount >= 2 && metCount === group.length) ? "good" : metCount === 2 ? "warn" : "bad", `${metCount} of ${group.length} in the buying group met`),
    ebs.length === 0
      ? row("Economic buyer access", "warn", "No economic buyer identified")
      : ebs.some(met)
        ? row("Economic buyer access", "good", ebs.includes(group[0]) ? "The main contact is the economic buyer" : "Economic buyer met in a meeting")
        : row("Economic buyer access", stageIdx >= 3 ? "bad" : "warn", stageIdx >= 3 ? "Economic buyer not met by demo" : "Economic buyer not met yet"),
    deal.stage === "closed_won"
      ? row("Close plan", "good", `Signed ${closed ? fmtDate(closed) : ""}`)
      : deal.stage === "closed_lost"
        ? row("Close plan", "bad", `Lost ${closed ? fmtDate(closed) : ""}`)
        : !next
          ? row("Close plan", "bad", "No next step")
          : next.date < reportDate
            ? row("Close plan", "bad", `Next step date passed (${fmtDate(next.date)})`)
            : daysBetween(reportDate, next.date) > 30
              ? row("Close plan", "warn", `Next step over 30 days out (${fmtDate(next.date)})`)
              : row("Close plan", "good", `Next step ${fmtDate(next.date)}`),
  ];

  for (const f of findings) {
    if (!f.rubric) continue;
    const status = FROM_SEV[f.sev];
    const r = rows.find((x) => x.label === f.rubric);
    if (!r) rows.push({ label: f.rubric, status, note: f.title, findingId: f.id });
    else if (!r.findingId || RANK[status] > RANK[r.status]) Object.assign(r, { status, note: f.title, findingId: f.id });
  }
  return rows;
}
