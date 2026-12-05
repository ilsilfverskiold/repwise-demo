// "Is the coaching working?": sales behaviour and stage conversion in the last 8 weeks against the 8 weeks before,
// computed from the activities and stage history, so real data can replace the sample data without code changes.
import type { CoachLoop, CoachReviews } from "./coach-types";
import type { Lead, StageId } from "./types";

const DAY = 86_400_000;
const WINDOW_DAYS = 56;
const LIVE_WALKTHROUGH_DAYS = 14; // a proposal counts as walked through live if a call or meeting follows within this
type Period = "before" | "after";
type Tally = Record<Period, { hit: number; n: number }>;

const tally = (): Tally => ({ before: { hit: 0, n: 0 }, after: { hit: 0, n: 0 } });
const add = (t: Tally, p: Period, hit: boolean) => {
  t[p].n++;
  if (hit) t[p].hit++;
};
const pct = ({ hit, n }: { hit: number; n: number }) => (n ? Math.round((hit / n) * 100) : 0);

const CONVERSIONS: { from: StageId; label: string }[] = [
  { from: "qualified", label: "Qualified → demo" },
  { from: "demo", label: "Demo → proposal" },
  { from: "proposal", label: "Proposal → negotiation" },
];

export function coachingLoop(leads: Lead[], reportDate: string, reviews: CoachReviews): CoachLoop {
  const end = Date.parse(`${reportDate}T23:59:59Z`);
  const periodOf = (iso: string | null): Period | null => {
    if (!iso) return null;
    const t = Date.parse(iso);
    if (t > end) return null;
    if (t > end - WINDOW_DAYS * DAY) return "after";
    if (t > end - 2 * WINDOW_DAYS * DAY) return "before";
    return null;
  };

  const eb = tally();
  const multi = tally();
  const nextStep = tally();
  const live = tally();
  const conversion = Object.fromEntries(CONVERSIONS.map((c) => [c.from, tally()])) as Record<string, Tally>;
  const active: Record<Period, Set<string>> = { before: new Set(), after: new Set() };

  for (const lead of leads) {
    const ebIds = new Set([
      ...(lead.person.buyingRole === "economic_buyer" ? [lead.person.id] : []),
      ...lead.stakeholders.filter((s) => s.buyingRole === "economic_buyer").map((s) => s.id),
    ]);
    const meetings = lead.activities.filter((a) => a.type !== "email");

    for (const a of meetings) {
      const p = periodOf(a.date);
      if (!p) continue;
      active[p].add(lead.id);
      const customer = a.participants.filter((x) => x.side === "prospect");
      add(eb, p, customer.some((x) => !!x.personId && ebIds.has(x.personId)));
      add(multi, p, customer.length >= 2);
      const customerNames = new Set(customer.map((x) => x.name.toLowerCase()));
      if ("actionItems" in a) add(nextStep, p, a.actionItems.some((x) => !!x.due && customerNames.has(x.owner.toLowerCase())));
    }

    const proposals = new Set(lead.documents.filter((d) => d.type === "proposal").map((d) => d.id));
    for (const e of lead.activities) {
      if (e.type !== "email" || e.direction !== "outbound") continue;
      if (!e.attachments.some((x) => x.documentId && proposals.has(x.documentId))) continue;
      const p = periodOf(e.date);
      if (!p) continue;
      const sent = Date.parse(e.date);
      add(live, p, meetings.some((m) => Date.parse(m.date) >= sent - 2 * DAY && Date.parse(m.date) <= sent + LIVE_WALKTHROUGH_DAYS * DAY));
    }

    lead.stageHistory.forEach((h, i) => {
      const next = lead.stageHistory[i + 1]?.stage;
      const p = periodOf(h.exitedAt);
      if (next && p && conversion[h.stage]) add(conversion[h.stage], p, next !== "closed_lost");
    });
  }

  const row = (label: string, t: Tally, unit: string) => ({
    label,
    before: pct(t.before),
    after: pct(t.after),
    sample: `${t.before.n} ${unit} before, ${t.after.n} since`,
  });
  const rate = (t: { hit: number; n: number }) => (t.n ? `${pct(t)}%` : "–");

  return {
    ...reviews,
    behaviors: [
      row("Economic buyer in the meeting", eb, "calls and meetings"),
      row("Two or more customer contacts in the meeting", multi, "calls and meetings"),
      row("Customer committed to a dated next step", nextStep, "meetings"),
      row("Proposal walked through live", live, "proposals"),
    ],
    conversion: CONVERSIONS.map((c) => ({ label: c.label, before: rate(conversion[c.from].before), after: rate(conversion[c.from].after) })),
    sample: `Early signal: ${active.before.size} deals were active in the 8 weeks before and ${active.after.size} since. Win-rate impact needs a larger sample.`,
  };
}
