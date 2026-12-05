// View model for one deal's review page: a port of the design's renderVals(), driven by DealReviewData.
import { PIPELINE_STAGES } from "@/lib/coach-types";
import { daysBetween, fmtDate, monthLabel } from "@/lib/dates";
import type { DealReviewData, EvidenceKind, Severity } from "@/lib/deal-types";
import type { Activity } from "@/lib/types";

export const GOOD = "var(--good)";
export const WARN = "var(--warn)";
export const BAD = "var(--bad)";
export const GOOD_T = "oklch(0.45 0.09 160)";
export const WARN_T = "var(--warn-text)";
export const BAD_T = "var(--bad-text)";
const NONE = "var(--color-neutral-300)";

export const ICON: Record<EvidenceKind, string> = {
  email: "ph ph-envelope-simple",
  call: "ph ph-phone",
  online_meeting: "ph ph-video-camera",
  in_person_meeting: "ph ph-users-three",
  voiceMemo: "ph ph-microphone",
  repNotes: "ph ph-note-pencil",
};
export const TYPE: Record<Activity["type"], string> = { email: "Email", call: "Call", online_meeting: "Online meeting", in_person_meeting: "In-person meeting" };
const ROLE: Record<string, string> = { champion: "Champion", economic_buyer: "Economic buyer", influencer: "Influencer", user: "User lead", technical_evaluator: "Technical evaluator", legal: "Legal", procurement: "Procurement" };
export const SEV: Record<Severity, { label: string; bg: string; fg: string; dot: string }> = {
  problem: { label: "Problem", bg: "oklch(0.96 0.02 25)", fg: BAD_T, dot: BAD },
  watch: { label: "Watch", bg: "oklch(0.96 0.03 80)", fg: WARN_T, dot: WARN },
  good: { label: "Done well", bg: "oklch(0.95 0.03 160)", fg: GOOD_T, dot: GOOD },
};
const WORKING = ["new", "discovery", "qualified", "demo", "proposal", "negotiation"];
const SIGNAL = /\b(waste|forecast|planning|stock|inventory|order|supply|shelf|retire|knowledge|excel|working capital|replenish)/i;
const cap = (s: string) => (s.charAt(0).toUpperCase() + s.slice(1).replace(/_/g, " ")).replace(/\bsdr\b/i, "SDR");
const firstSentences = (s: string, max = 170) => {
  if (s.length <= max) return s;
  const cut = s.slice(0, max);
  const dot = cut.lastIndexOf(". ");
  return dot > 60 ? cut.slice(0, dot + 1) : `${cut.trim()}…`;
};
const money = (n: number, cur: string) => (n >= 1e9 ? `${cur} ${(n / 1e9).toFixed(1)}bn` : `${cur} ${Math.round(n / 1e6)}M`);
const nameMatch = (p: { personId?: string; name: string }, id: string, name: string) => p.personId === id || p.name === name;

export function buildDealView(data: DealReviewData) {
  const { lead, names, reportDate } = data;
  const { deal, person, company, stakeholders } = lead;
  const acts = lead.activities;
  const closedDate = deal.closedAt ?? deal.outcome?.date ?? null;
  const isOpen = !deal.stage.startsWith("closed");
  const stageLabel = deal.stage === "closed_won" ? "Won" : deal.stage === "closed_lost" ? "Lost" : cap(deal.stage);

  const header = {
    title: deal.name,
    crumb: company.name,
    sources: `${acts.length} activities, ${acts.filter((a) => a.type !== "email" && a.transcript.length).length} transcripts, ${data.documentCount} ${data.documentCount === 1 ? "document" : "documents"}`,
    chips: [
      { k: "Stage", v: stageLabel },
      { k: "Probability", v: `${deal.probability}%` },
      { k: "TCV", v: `€${deal.amount.tcv.toLocaleString("en").replace(/,/g, " ")}` },
      isOpen ? { k: "Close", v: fmtDate(deal.expectedCloseDate) } : { k: stageLabel, v: closedDate ? fmtDate(closedDate) : "–" },
      { k: "Owner", v: names[deal.ownerId] ?? deal.ownerId },
      { k: "Source", v: cap(deal.source) },
    ],
  };

  // Timeline: working stages against the team median, activities as dots, and today / next step / close marks.
  const stages = lead.stageHistory.filter((h) => WORKING.includes(h.stage));
  const start = stages[0]?.enteredAt ?? acts[0]?.date.slice(0, 10) ?? reportDate;
  const lastAct = acts.at(-1)?.date.slice(0, 10) ?? start;
  const end = [isOpen ? deal.expectedCloseDate : (closedDate ?? lastAct), isOpen ? reportDate : start, lastAct, isOpen && deal.nextStep ? deal.nextStep.date : start].sort().at(-1)!;
  const span = Math.max(1, daysBetween(start, end));
  const pos = (d: string) => `${((Math.max(0, Math.min(span, daysBetween(start, d))) / span) * 100).toFixed(2)}%`;
  const months: { label: string; left: string }[] = [];
  for (let y = Number(start.slice(0, 4)), m = Number(start.slice(5, 7)); ; m++) {
    if (m > 12) [y, m] = [y + 1, 1];
    const iso = `${y}-${String(m).padStart(2, "0")}-01`;
    if (iso > end) break;
    if (iso > start) months.push({ label: monthLabel(m - 1), left: pos(iso) });
  }
  const timelineStages = stages.map((h) => {
    const to = h.exitedAt ?? (isOpen ? reportDate : (closedDate ?? reportDate));
    const dd = daysBetween(h.enteredAt, to);
    const med = data.stageMedians[h.stage] ?? 14;
    const over = dd > med * 1.25;
    const cur = isOpen && !h.exitedAt;
    return {
      name: cap(h.stage),
      left: pos(h.enteredAt),
      width: `${((Math.max(0, daysBetween(h.enteredAt, to)) / span) * 100).toFixed(2)}%`,
      days: `${dd}d / ${med}d median${cur ? " · now" : ""}`,
      daysFg: over ? WARN_T : "var(--color-neutral-700)",
      bg: cur ? "var(--color-accent-100)" : over ? "oklch(0.95 0.04 80)" : "var(--color-neutral-100)",
      ring: cur ? "inset 0 0 0 1px var(--color-accent-400)" : "none",
      title: h.note,
    };
  });
  const marks = isOpen
    ? [
        { left: pos(reportDate), color: "var(--color-neutral-900)", style: "solid", title: "Today", label: "Today" },
        ...(deal.nextStep ? [{ left: pos(deal.nextStep.date), color: "var(--color-accent-600)", style: "dashed", title: `Next step: ${deal.nextStep.description}`, label: `Next step ${fmtDate(deal.nextStep.date)}` }] : []),
        { left: pos(deal.expectedCloseDate), color: BAD, style: "dashed", title: "Expected close", label: `Expected close ${fmtDate(deal.expectedCloseDate)}` },
      ]
    : closedDate
      ? [{ left: pos(closedDate), color: deal.stage === "closed_won" ? GOOD : BAD, style: "solid", title: stageLabel, label: `${stageLabel} ${fmtDate(closedDate)}` }]
      : [];
  let lastLeft = -99;
  let row = 0;
  const dots = acts.map((a) => {
    const l = (daysBetween(start, a.date) / span) * 100;
    row = l - lastLeft < 2.2 ? (row + 1) % 2 : 0;
    lastLeft = l;
    return { id: a.id, left: `${l.toFixed(2)}%`, top: row ? "12px" : "0px", icon: ICON[a.type], title: `${fmtDate(a.date)} · ${a.title}`, email: a.type === "email" };
  });

  const activities = acts
    .slice()
    .reverse()
    .map((a) => {
      const meta =
        a.type === "email"
          ? a.direction === "inbound"
            ? `From ${a.from.name}`
            : `To ${a.to.map((t) => t.name).join(", ")}`
          : `${a.durationMinutes || "–"} min · ${a.participants.filter((p) => p.side === "prospect").length} from customer${"recording" in a && !a.recording.recorded ? " · not recorded" : ""}${"voiceMemo" in a && a.voiceMemo ? " · voice memo" : ""}`;
      const late = a.type === "email" ? [] : a.participants.filter((p) => p.joinedLateMinutes).map((p) => `${p.name.split(" ")[0]} ${p.joinedLateMinutes} min late`);
      return { id: a.id, date: fmtDate(a.date), icon: ICON[a.type], title: a.title, meta, stage: cap(a.stageAtTime), flag: late.join(", ") };
    });

  // Buying group: the main contact plus stakeholders, with meeting coverage computed from the activities.
  const group = [
    { id: person.id, fullName: person.fullName, title: person.title, buyingRole: person.buyingRole as string, attitude: data.mainContact.attitude, influence: data.mainContact.influence, read: data.mainContact.read },
    ...stakeholders.map((s) => ({ id: s.id, fullName: s.fullName, title: s.title, buyingRole: s.buyingRole as string, attitude: s.attitude as string, influence: s.influence as string, read: data.reads[s.id] ?? firstSentences(s.notes) })),
  ];
  const people = group.map((s) => {
    const mt = acts.filter((a) => a.type !== "email" && a.participants.some((p) => nameMatch(p, s.id, s.fullName)));
    const touched = acts.filter((a) =>
      a.type === "email" ? [a.from, ...a.to, ...a.cc].some((p) => p.name === s.fullName) : a.participants.some((p) => nameMatch(p, s.id, s.fullName)),
    );
    const late = mt.filter((a) => a.type !== "email" && a.participants.some((p) => nameMatch(p, s.id, s.fullName) && p.joinedLateMinutes)).length;
    const att = s.attitude;
    const warn = att === "unknown" || att === "skeptical" || att === "blocker";
    return {
      id: s.id,
      name: s.fullName,
      title: s.title,
      role: ROLE[s.buyingRole] ?? cap(s.buyingRole),
      attitude: cap(att),
      attDot: att === "supportive" || att === "champion" ? GOOD : att === "skeptical" ? WARN : att === "unknown" || att === "blocker" ? BAD : NONE,
      influence: cap(s.influence),
      meetings: `${mt.length}${late ? ` (${late} late)` : ""}`,
      last: touched.length ? fmtDate(touched.at(-1)!.date) : "Never",
      read: s.read,
      readFg: warn ? WARN_T : "var(--color-neutral-800)",
    };
  });

  const contact = {
    name: person.fullName,
    sub: `${person.title} · ${person.location} · ${ROLE[person.buyingRole] ?? cap(person.buyingRole)}`,
    facts: [
      { k: "Budget authority", v: person.budgetAuthority },
      { k: "Style", v: person.communicationStyle },
      { k: "Prefers", v: cap(person.preferredChannel) },
    ],
    motivations: person.motivations.slice(0, 4),
    concerns: person.concerns.slice(0, 4),
  };

  const L = person.linkedin;
  const posts = L.recentActivity.slice().sort((a, b) => b.date.localeCompare(a.date));
  const signals = posts.filter((p) => SIGNAL.test(p.text)).length;
  const linkedin = {
    stats: [
      { k: "connections", v: L.connections.toLocaleString("en").replace(/,/g, " ") },
      { k: "followers", v: L.followers.toLocaleString("en").replace(/,/g, " ") },
      { k: "days since post", v: posts[0] ? String(daysBetween(posts[0].date, reportDate)) : "–" },
      { k: "yrs in role", v: L.experience[0] ? String(Math.floor(daysBetween(`${L.experience[0].start}-01`, reportDate) / 365)) : "–" },
    ],
    read: data.linkedinRead ?? `${signals} of ${posts.length} recent posts touch on problems Tideline solves (planning, stock, waste or ordering). The rest are useful for rapport.`,
    posts: posts.slice(0, 5).map((p) => {
      const sig = SIGNAL.test(p.text);
      return { date: fmtDate(p.date), text: firstSentences(p.text), tag: sig ? "Buying signal" : "Rapport", sig, reach: `${p.reactions} reactions · ${p.comments} comments` };
    }),
  };

  const growth = company.employeeGrowthYoY;
  const companyCard = {
    name: company.name,
    stats: [
      { k: "employees", v: company.employees.toLocaleString("en").replace(/,/g, " ") },
      { k: `revenue ${company.revenue.year}`, v: money(company.revenue.amount, company.revenue.currency) },
      { k: "headcount YoY", v: typeof growth === "number" ? `${growth > 0 ? "+" : ""}${growth}%` : "–" },
    ],
    rows: [
      { k: "Industry", v: company.industry },
      { k: "Ownership", v: company.ownership },
      { k: "Systems", v: [company.techStack.erp, company.techStack.planning].filter(Boolean).map((x) => String(x).split(" (")[0]).join("; ") },
      { k: "Main pain", v: company.inventory.wasteOrObsolescence ?? company.painPoints[0] ?? "–" },
    ],
    news: company.recentNews.slice().sort((a, b) => b.date.localeCompare(a.date)).map((n) => ({ date: fmtDate(n.date), text: n.headline })),
  };

  const M = deal.meddic;
  const RISKY = /\b(unknown|not (yet )?(met|known|identified|agreed|confirmed)|no (number|budget|champion|date)|unclear|tbd)\b/i;
  const meddic = [
    ["Metrics", M.metrics[0] ?? ""],
    ["Economic buyer", M.economicBuyer],
    ["Decision criteria", M.decisionCriteria.slice(0, 3).join("; ")],
    ["Decision process", M.decisionProcess],
    ["Paper process", M.paperProcess],
    ["Identified pain", M.identifiedPain.slice(0, 3).join("; ")],
    ["Champion", M.champion],
    ["Competition", deal.competitors.map((c) => `${c.name}${c.status === "eliminated" ? " (out)" : ""}`).join(", ")],
  ].map(([k, v]) => ({ k, v: firstSentences(v, 220) || "Not captured", dot: !v ? BAD : RISKY.test(v) ? WARN : GOOD }));

  const outcome = data.outcome && {
    ...data.outcome,
    title: data.outcome.result === "lost" ? "Where this deal failed" : "Why this deal was won",
    strip:
      data.outcome.result === "lost"
        ? PIPELINE_STAGES.map((s, i) => {
            const lostAt = Math.max(0, WORKING.indexOf(stages.at(-1)?.stage ?? "new"));
            const w = (data.outcome!.warnStage ?? lostAt + 1) - 1;
            const [bg, fg, label] =
              i > lostAt
                ? ["var(--color-neutral-200)", "var(--color-neutral-600)", "Not reached"]
                : i === lostAt
                  ? [BAD, BAD_T, i === w ? "Warning and lost here" : "Lost here"]
                  : i === w
                    ? [WARN, WARN_T, "Warning visible"]
                    : i > w
                      ? ["oklch(0.88 0.06 75)", "var(--color-neutral-600)", "Worked after warning"]
                      : ["var(--color-neutral-300)", "var(--color-neutral-600)", "Before warning"];
            return { name: s, bg, fg, title: `${s} · ${label}` };
          })
        : [],
  };

  return {
    header,
    verdict: data.verdict,
    signals: data.signals.map((s) => ({ ...s, dot: s.level === "bad" ? BAD : s.level === "warn" ? WARN : GOOD })),
    rubric: data.rubric.map((r) => ({
      ...r,
      dot: r.status === "good" ? GOOD : r.status === "warn" ? WARN : BAD,
      fg: r.status === "good" ? GOOD_T : r.status === "warn" ? WARN_T : BAD_T,
      label2: r.status === "good" ? "Met" : r.status === "warn" ? "At risk" : "Missed",
    })),
    rubricSummary: `${data.rubric.filter((r) => r.status === "good").length} of ${data.rubric.length} met`,
    outcome,
    timeline: { months, stages: timelineStages, marks, dots },
    activities,
    people,
    contact,
    linkedin,
    company: companyCard,
    meddic,
    risks: deal.risks,
    nextStep: isOpen && deal.nextStep ? { date: fmtDate(deal.nextStep.date), text: deal.nextStep.description } : null,
  };
}

export type DealView = ReturnType<typeof buildDealView>;
