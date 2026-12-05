// View model for the Deal Coach screen: a port of the design's renderVals(), driven by CoachData.
import { PIPELINE_STAGES, type CoachData, type CoachDeal, type IssueLevel } from "@/lib/coach-types";

export const GOOD = "var(--good)";
export const WARN = "var(--warn)";
export const BAD = "var(--bad)";
export const WARN_T = "var(--warn-text)";
export const BAD_T = "var(--bad-text)";

export interface CoachState {
  rep: string; // "all" or a team member id
  pmOpen: string | null;
  winOpen: string | null;
  done: Record<string, boolean>;
  rules: Record<string, boolean>;
}

export const money = (k: number) => `€${k}k`;
const pct = (v: number) => `${Math.round(v)}%`;
const levelColor = (l: IssueLevel) => (l === "bad" ? BAD : l === "warn" ? WARN : GOOD);
const avg = (ds: CoachDeal[], f: (d: CoachDeal) => number | null) => {
  const vals = ds.map(f).filter((v): v is number => v !== null);
  return vals.length ? vals.reduce((t, v) => t + v, 0) / vals.length : 0;
};
const share = (ds: CoachDeal[], f: (d: CoachDeal) => boolean) => (ds.length ? ds.filter(f).length / ds.length : 0);
const plural = (n: number, one: string, many = `${one}s`) => (n === 1 ? one : many);

export function buildCoachView(data: CoachData, state: CoachState) {
  const { report } = data;
  const { rep, pmOpen, done } = state;
  const byId = new Map(data.deals.map((d) => [d.id, d]));
  const repName = new Map(data.reps.map((r) => [r.id, r.name]));
  const inRep = (d: CoachDeal | undefined): d is CoachDeal => !!d && (rep === "all" || d.repId === rep);
  const mistakeOf = (id: string) => report.mistakes.find((m) => m.id === id);

  const deals = data.deals.filter(inRep);
  const lost = deals.filter((d) => d.status === "lost");
  const won = deals.filter((d) => d.status === "won");
  const open = deals.filter((d) => d.status === "open");
  const lostVal = lost.reduce((t, d) => t + d.valueK, 0);
  const touchpoints = deals.reduce((t, d) => t + d.activityCount, 0);

  const mistakes = report.mistakes
    .map((m) => {
      const l = m.lost.map((id) => byId.get(id)).filter(inRep);
      const o = m.open.map((id) => byId.get(id)).filter(inRep);
      return { ...m, l, o, lostValue: l.reduce((t, d) => t + d.valueK, 0) };
    })
    .filter((m) => m.l.length || m.o.length)
    .sort((a, b) => b.lostValue - a.lostValue || b.o.length - a.o.length);

  const top = mistakes[0];
  const scopeLabel = rep === "all" ? "whole team" : (repName.get(rep) ?? rep);
  const headline = !top
    ? "No recurring mistakes found"
    : top.lostValue
      ? `${top.title} cost ${money(top.lostValue)} ${top.l.length === 1 ? "in one lost deal" : `across ${top.l.length} lost deals`}`
      : `${top.title} is showing up in ${top.o.length} open ${plural(top.o.length, "deal")}`;

  const causeOf = (d: CoachDeal) => report.postmortems[d.id]?.cause;
  const personalLost = lost.filter((d) => mistakeOf(causeOf(d) ?? "")?.type === "Personal data").length;
  const lede =
    `${deals.length} deals analysed from ${touchpoints} calls, meetings, emails and rep notes: ` +
    `${lost.length} lost, ${won.length} won, ${open.length} open. ` +
    (lost.length ? `${personalLost} of ${lost.length} losses trace back to personal data that was visible before the deal failed. ` : "") +
    "Fix the open deals below this week; the rules at the bottom apply to the next round of leads.";

  const warnGap = (d: CoachDeal) => d.stageIndex - (report.postmortems[d.id]?.warnStage ?? d.stageIndex);
  const gap = lost.length ? lost.reduce((t, d) => t + warnGap(d), 0) / lost.length : 0;
  const actList = report.actNow.filter((a) => inRep(byId.get(a.leadId)));
  const stats = [
    { value: money(lostVal), label: `lost across ${lost.length} ${plural(lost.length, "deal")}`, color: BAD_T },
    { value: lost.length ? `${personalLost} of ${lost.length}` : "–", label: "losses caused by personal data that was visible early", color: "var(--color-neutral-900)" },
    { value: lost.length ? `${gap.toFixed(1)} stages` : "–", label: "worked on average after the warning sign appeared", color: "var(--color-neutral-900)" },
    { value: `${actList.filter((a) => !done[a.leadId]).length} of ${open.length}`, label: "open deals repeating a known mistake", color: actList.length ? WARN_T : "var(--color-neutral-900)" },
  ];

  const causeCount: Record<string, number> = {};
  lost.forEach((d) => {
    const c = causeOf(d);
    if (c) causeCount[c] = (causeCount[c] ?? 0) + 1;
  });
  const causeBar = report.mistakes
    .filter((m) => causeCount[m.id])
    .sort((a, b) => Number(b.type === "Personal data") - Number(a.type === "Personal data") || causeCount[b.id] - causeCount[a.id])
    .map((m, i) => ({
      id: m.id,
      flex: causeCount[m.id],
      label: `${m.title} · ${causeCount[m.id]}`,
      title: `${m.title}: ${causeCount[m.id]} lost ${plural(causeCount[m.id], "deal")}`,
      color: m.type === "Personal data" ? (i % 2 ? "var(--color-accent-400)" : "var(--color-accent-600)") : i % 2 ? "var(--color-neutral-400)" : "var(--color-neutral-600)",
    }));

  const actNow = actList.map((a) => {
    const d = byId.get(a.leadId)!;
    return {
      id: a.leadId,
      href: `/deals/${d.slug}`,
      name: d.name,
      sub: `${d.role} · ${d.company} · ${money(d.valueK)} · ${repName.get(d.repId)} · ${PIPELINE_STAGES[d.stageIndex - 1]}`,
      touchpoints: `${d.activityCount} touchpoints`,
      urgency: a.urgency,
      done: !!done[a.leadId],
      issues: a.issues.map((is) => ({ text: is.text, dot: levelColor(is.level) })),
      action: a.action,
      due: a.due,
      pattern: a.pattern,
    };
  });

  const mistakesOut = mistakes.map((m, i) => ({
    id: m.id,
    rank: String(i + 1).padStart(2, "0"),
    title: m.title,
    type: m.type,
    rubric: m.rubric,
    desc: m.desc,
    fixNow: m.fixNow,
    fixNext: m.fixNext,
    evidence: m.evidence ?? null,
    impact: m.lostValue ? money(m.lostValue) : `~${money(m.atStakeK ?? 0)}`,
    impactLabel: m.lostValue ? `lost in ${m.l.length} ${plural(m.l.length, "deal")}` : "at stake on open deals",
    openCount: m.o.length,
    detect: m.detect,
    deals: [
      ...m.l.map((d) => ({ key: `l-${d.id}`, label: `${d.company} · lost`, dot: BAD, href: `#pm-${d.id}`, opensPm: d.id })),
      ...m.o.map((d) => ({ key: `o-${d.id}`, label: `${d.company} · open`, dot: WARN, href: `/deals/${d.slug}`, opensPm: null })),
    ],
  }));

  const postmortems = lost
    .slice()
    .sort((a, b) => b.valueK - a.valueK)
    .map((d) => {
      const pm = report.postmortems[d.id];
      const m = mistakeOf(pm?.cause ?? "");
      const w = (pm?.warnStage ?? d.stageIndex) - 1;
      const L = d.stageIndex - 1;
      const strip = PIPELINE_STAGES.map((s, i) => {
        let bg: string;
        let fg = "var(--color-neutral-600)";
        let label: string;
        if (i > L) [bg, label] = ["var(--color-neutral-200)", "Not reached"];
        else if (i === L) [bg, fg, label] = [BAD, BAD_T, i === w ? "Warning and lost here" : "Lost here"];
        else if (i === w) [bg, fg, label] = [WARN, WARN_T, "Warning visible"];
        else if (i > w) [bg, label] = ["oklch(0.88 0.06 75)", "Worked after warning"];
        else [bg, label] = ["var(--color-neutral-300)", "Before warning"];
        return { name: s, bg, fg, title: `${s} · ${label}` };
      });
      return {
        id: d.id,
        href: `/deals/${d.slug}`,
        name: d.name,
        company: `${d.role} · ${d.company}`,
        rep: repName.get(d.repId) ?? d.repId,
        value: money(d.valueK),
        cause: m?.title ?? "Unknown",
        causeColor: m?.type === "Personal data" ? "var(--color-accent-600)" : "var(--color-neutral-500)",
        open: pmOpen === d.id,
        strip,
        reason: pm?.reason ?? "",
        signal: pm?.signal ?? "",
        lesson: pm?.lesson ?? "",
        evidence: pm?.evidence ?? null,
      };
    });

  const all = data.deals;
  const tS = share(all, (d) => d.auth === "economic_buyer");
  const tC = avg(all, (d) => d.contacts);
  const tB = share(all, (d) => d.budgetCovers);
  const reps = data.reps.map((r) => {
    const ds = all.filter((d) => d.repId === r.id);
    const s = share(ds, (d) => d.auth === "economic_buyer");
    const c = avg(ds, (d) => d.contacts);
    const b = share(ds, (d) => d.budgetCovers);
    const col = (v: number, t: number) => (v < t * 0.8 ? BAD_T : "var(--color-neutral-900)");
    return {
      id: r.id,
      initials: r.initials,
      name: r.name,
      pattern: report.reps[r.id]?.pattern ?? "",
      focus: report.reps[r.id]?.focus ?? "",
      record: `${ds.filter((d) => d.status === "won").length} won · ${ds.filter((d) => d.status === "lost").length} lost · ${ds.filter((d) => d.status === "open").length} open`,
      selected: rep === r.id,
      metrics: [
        { label: "Contact is economic buyer", value: pct(s * 100), width: pct(s * 100), team: pct(tS * 100), color: col(s, tS) },
        { label: "Contacts per deal", value: c.toFixed(1), width: pct(Math.min(100, (c / 5) * 100)), team: pct(Math.min(100, (tC / 5) * 100)), color: col(c, tC) },
        { label: "Budget covers our quote", value: pct(b * 100), width: pct(b * 100), team: pct(tB * 100), color: col(b, tB) },
      ],
    };
  });

  const W = all.filter((d) => d.status === "won");
  const Lo = all.filter((d) => d.status === "lost");
  const shareRow = (label: string, f: (d: CoachDeal) => boolean) => {
    const a = share(W, f) * 100;
    const b = share(Lo, f) * 100;
    return { label, w: pct(a), l: pct(b), wPct: pct(a), lPct: pct(b) };
  };
  const avgRow = (label: string, f: (d: CoachDeal) => number | null, max: number, fmt: (v: number) => string) => {
    const a = avg(W, f);
    const b = avg(Lo, f);
    return { label, w: fmt(a), l: fmt(b), wPct: pct(Math.min(100, (a / max) * 100)), lPct: pct(Math.min(100, (b / max) * 100)) };
  };
  const profile = [
    shareRow("Main contact is the economic buyer", (d) => d.auth === "economic_buyer"),
    shareRow("Economic buyer took part in a meeting", (d) => d.ebEngaged),
    shareRow("Budget at or above our quote", (d) => d.budgetCovers),
    avgRow("Contacts engaged per deal", (d) => d.contacts, 5, (v) => v.toFixed(1)),
    shareRow("Company has 50+ employees", (d) => d.employees >= 50),
  ];

  const caught = new Set<string>();
  report.rules.filter((r) => state.rules[r.id]).forEach((r) => r.catches.forEach((id) => caught.add(id)));
  const caughtDeals = [...caught].map((id) => byId.get(id)).filter((d): d is CoachDeal => !!d);
  const rules = report.rules.map((r) => ({
    id: r.id,
    title: r.title,
    stage: r.stage,
    on: !!state.rules[r.id],
    desc: r.catches.length ? `${r.desc}. Would have flagged ${r.catches.length} of ${Lo.length} losses.` : `${r.desc}. ${r.note ?? "New rule."}`,
  }));
  const ruleOut = [
    { value: `${caught.size} of ${Lo.length}`, label: "past losses flagged early" },
    { value: money(caughtDeals.reduce((t, d) => t + d.valueK, 0)), label: "of lost value caught" },
    { value: String(Math.round(caughtDeals.reduce((t, d) => t + warnGap(d), 0))), label: "deal stages of wasted work avoided" },
  ];

  // A rep with no wins of their own learns from the team's.
  const winDeals = (won.length ? won : data.deals.filter((d) => d.status === "won")).filter((d) => report.wins[d.id]);
  const wins = {
    note: won.length || !winDeals.length ? null : `${scopeLabel} has no won deals yet. These are the team's wins.`,
    items: winDeals
      .slice()
      .sort((a, b) => (b.closedAt ?? "").localeCompare(a.closedAt ?? ""))
      .map((d) => {
        const w = report.wins[d.id];
        const avoided = mistakeOf(w.avoided);
        const days = d.closedAt ? Math.round((Date.parse(d.closedAt) - Date.parse(d.createdAt)) / 86_400_000) : null;
        const k = w.moveStage - 1;
        const strip = PIPELINE_STAGES.map((s, i) => {
          const [bg, fg, label] =
            i === k
              ? [GOOD, "oklch(0.45 0.09 160)", "Key move here"]
              : i > k
                ? ["oklch(0.86 0.06 160)", "var(--color-neutral-600)", "Carried through to signature"]
                : ["var(--color-neutral-300)", "var(--color-neutral-600)", "Before the key move"];
          return { name: s, bg, fg, title: `${s} · ${label}` };
        });
        return {
          id: d.id,
          href: `/deals/${d.slug}`,
          name: d.name,
          company: `${d.role} · ${d.company}`,
          rep: repName.get(d.repId) ?? d.repId,
          value: money(d.valueK),
          open: state.winOpen === d.id,
          strip,
          pattern: w.pattern,
          story: w.story,
          move: w.move,
          evidence: w.evidence,
          avoided: avoided?.title ?? "",
          facts: [
            ...(days === null ? [] : [{ value: String(days), label: "days to signature" }]),
            { value: String(d.contacts), label: "customer contacts" },
            { value: d.ebEngaged ? "economic buyer" : "no economic buyer", label: "in a meeting" },
            { value: d.discountPct ? `${d.discountPct}%` : "no", label: "discount" },
          ],
          repeatOn: (avoided?.open ?? [])
            .map((id) => byId.get(id))
            .filter(inRep)
            .map((o) => ({ key: o.id, label: `${o.company} · open`, dot: WARN, href: `/deals/${o.slug}` })),
        };
      }),
  };

  return { scopeLabel, headline, lede, stats, causeBar, actNow, mistakes: mistakesOut, postmortems, wins, loop: data.loop, reps, profile, rules, ruleOut };
}

export type CoachView = ReturnType<typeof buildCoachView>;
