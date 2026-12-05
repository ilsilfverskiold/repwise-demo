// Builds one deal's review page data: the deal record, plus findings from a curated review file or, failing that,
// from the weekly coach report. Evidence is resolved against the activities, so every quote is in the record.
import fs from "node:fs";
import path from "node:path";
import { cacheData, getCoachReport } from "./coach";
import { PIPELINE_STAGES, type CoachEvidence, type CoachReport } from "./coach-types";
import { getLeads, getSeller } from "./data";
import { daysBetween, fmtDate } from "./dates";
import { dealRubric } from "./deal-rubric";
import type { CuratedReview, DealFinding, DealOutcome, DealReviewData, EvidenceKind, ResolvedEvidence } from "./deal-types";
import type { Activity, Lead, StageId } from "./types";

const DEALS_DIR = path.join(process.cwd(), "data", "coach", "deals");
const WORKING: StageId[] = ["new", "discovery", "qualified", "demo", "proposal", "negotiation"];
const TYPE: Record<Activity["type"], string> = { email: "email", call: "call", online_meeting: "online meeting", in_person_meeting: "in-person meeting" };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

type Field = "transcript" | "voiceMemo" | "repNotes" | "body";
const fieldText = (a: Activity, f: Field): string => {
  if (f === "transcript") return "transcript" in a ? a.transcript.map((t) => t.text).join("\n") : "";
  if (f === "voiceMemo") return ("voiceMemo" in a && a.voiceMemo?.transcript) || "";
  if (f === "repNotes") return ("repNotes" in a && a.repNotes) || "";
  return a.type === "email" ? a.body : "";
};

/** The sentence (or line) around a match, trimmed to about 280 characters. */
function sentenceAround(text: string, match: string): string | null {
  const i = text.toLowerCase().indexOf(match.toLowerCase());
  if (i < 0) return null;
  const dot0 = text.lastIndexOf(". ", i);
  const start = Math.max(dot0 < 0 ? 0 : dot0 + 2, text.lastIndexOf("\n", i) + 1);
  const dot = text.indexOf(". ", i + match.length);
  const nl = text.indexOf("\n", i);
  const end = dot < 0 && nl < 0 ? text.length : nl >= 0 && (dot < 0 || nl < dot) ? nl : dot + 1;
  const q = text.slice(start, end).trim().replace(/^[-•\d.\s]+/, "");
  if (q.length <= 280) return q;
  const from = Math.max(0, i - start - 100);
  return `${from > 0 ? "…" : ""}${q.slice(from, from + 260).trim()}…`;
}

function resolve(a: Activity, field: Field, match: string, names: Record<string, string>): ResolvedEvidence | null {
  const who = names[a.ownerId] ?? "";
  const kind: EvidenceKind = field === "voiceMemo" || field === "repNotes" ? field : a.type;
  if (field === "transcript" && "transcript" in a) {
    const line = a.transcript.find((t) => t.text.toLowerCase().includes(match.toLowerCase()));
    if (!line) return null;
    const quote = line.text.length > 280 ? sentenceAround(line.text, match) : line.text;
    return quote ? { activityId: a.id, match, quote, kind, src: `${line.speaker} · ${cap(TYPE[a.type])}, ${fmtDate(a.date)} · ${line.timestamp}` } : null;
  }
  const quote = sentenceAround(fieldText(a, field), match);
  if (!quote) return null;
  const label =
    field === "voiceMemo"
      ? `${who}, voice memo after ${TYPE[a.type]}`
      : field === "repNotes"
        ? `${who}, rep notes from ${TYPE[a.type]}`
        : `Email from ${a.type === "email" ? a.from.name : ""}`;
  return { activityId: a.id, match, quote, kind, src: `${label} · ${fmtDate(a.date)}` };
}

/** A report quote is verbatim (validated); find which part of the activity it came from for the icon. */
function fromReport(lead: Lead, ev: CoachEvidence | undefined): ResolvedEvidence | null {
  const a = ev && ev.leadId === lead.id ? lead.activities.find((x) => x.id === ev.activityId) : undefined;
  if (!a || !ev) return null;
  const field = (["transcript", "voiceMemo", "repNotes", "body"] as Field[]).find((f) => fieldText(a, f).includes(ev.quote));
  const kind: EvidenceKind = field === "voiceMemo" || field === "repNotes" ? field : a.type;
  return { activityId: a.id, match: ev.quote, quote: ev.quote, src: ev.label, kind };
}

function derive(lead: Lead, report: CoachReport, byId: Map<string, Lead>) {
  const act = report.actNow.find((a) => a.leadId === lead.id);
  const pm = report.postmortems[lead.id];
  const win = report.wins[lead.id];
  const mistake = (id: string) => report.mistakes.find((m) => m.id === id);
  const findings: DealFinding[] = [];
  let outcome: DealOutcome | null = null;
  const closed = lead.deal.closedAt ?? lead.deal.outcome?.date ?? "";

  if (pm) {
    const m = mistake(pm.cause);
    const ev = fromReport(lead, pm.evidence);
    const patternEv = fromReport(lead, m?.evidence) ?? ev;
    findings.push({
      id: "postmortem", sev: "problem", rubric: m?.rubric ?? "", type: m?.type ?? "Process",
      stage: `Warning at ${PIPELINE_STAGES[pm.warnStage - 1]}`, title: m?.title ?? "Root cause", text: m?.desc ?? pm.reason,
      evidence: patternEv ? [patternEv] : [], nowLabel: "Fix on open deals", now: m?.fixNow ?? pm.lesson, next: m?.fixNext ?? "",
    });
    outcome = {
      result: "lost", date: closed, warnStage: pm.warnStage, evidence: ev,
      blocks: [
        { label: "What happened", text: pm.reason, tone: "neutral" },
        { label: "Warning sign missed", text: pm.signal, tone: "warn" },
        { label: "Lesson", text: pm.lesson, tone: "accent" },
      ],
    };
  }
  if (win) {
    const m = mistake(win.avoided);
    const ev = fromReport(lead, win.evidence);
    findings.push({
      id: "win", sev: "good", rubric: m?.rubric ?? "", type: m?.type ?? "Process", stage: `Won ${fmtDate(closed)}`,
      title: win.pattern, text: lead.deal.outcome?.details ?? win.story, evidence: [], nowLabel: "Keep doing", now: win.move,
      next: `Add to the playbook: ${win.move.charAt(0).toLowerCase()}${win.move.slice(1)}`,
    });
    outcome = {
      result: "won", date: closed, warnStage: null, evidence: ev,
      blocks: [
        { label: "What made it work", text: win.story, tone: "good" },
        ...(lead.deal.outcome?.reason ? [{ label: "Reason recorded in the CRM", text: lead.deal.outcome.reason, tone: "neutral" as const }] : []),
        ...(m ? [{ label: "The opposite of", text: m.title, tone: "neutral" as const }] : []),
      ],
    };
  }
  for (const m of report.mistakes) {
    const open = m.open.includes(lead.id);
    if (!open && !(m.lost.includes(lead.id) && m.id !== pm?.cause)) continue;
    const lostAt = m.lost.map((id) => byId.get(id)?.company.name).filter(Boolean);
    const ev = fromReport(lead, m.evidence);
    findings.push({
      id: m.id, sev: !open || act?.urgency === "Urgent" ? "problem" : "watch", rubric: m.rubric, type: m.type,
      stage: `Detectable from ${m.detect}`, title: m.title,
      text: open && lostAt.length ? `The same pattern lost ${lostAt.join(" and ")}. ${m.desc}` : m.desc,
      evidence: ev ? [ev] : [], nowLabel: "Fix on this deal",
      now: act?.mistakes.includes(m.id) ? act.action : m.fixNow, next: m.fixNext,
    });
  }

  const { deal } = lead;
  const reason = (deal.outcome?.reason ?? "").replace(/([^.!?])$/, "$1.");
  const verdict = pm
    ? `Lost on ${fmtDate(closed)}. ${reason} The warning was visible at ${PIPELINE_STAGES[pm.warnStage - 1]}.`
    : win
      ? `Won on ${fmtDate(closed)}, ${daysBetween(deal.createdAt, closed)} days after the deal was opened. The move to repeat: ${win.pattern}.`
      : act
        ? `${act.pattern}. Coach suggests, ${act.due}: ${act.action}`
        : `No recurring mistake flagged in week ${report.week}.${deal.nextStep ? ` Next step ${fmtDate(deal.nextStep.date)}: ${deal.nextStep.description}` : ""}`;
  return { verdict: verdict.replace(/\s+/g, " ").trim(), signals: act?.issues ?? [], findings, outcome };
}

function stageMedians(leads: Lead[]): Record<string, number> {
  const out: Record<string, number> = {};
  for (const s of WORKING) {
    const ds = leads
      .flatMap((l) => l.stageHistory.filter((h) => h.stage === s && h.exitedAt))
      .map((h) => Math.round((Date.parse(h.exitedAt!) - Date.parse(h.enteredAt)) / 86_400_000))
      .sort((a, b) => a - b);
    out[s] = ds.length ? ds[Math.floor(ds.length / 2)] : 14;
  }
  return out;
}

function curated(leadId: string): CuratedReview | null {
  const file = path.join(DEALS_DIR, `${leadId}.json`);
  return fs.existsSync(file) ? (JSON.parse(fs.readFileSync(file, "utf8")) as CuratedReview) : null;
}

export async function getDealSlugs(): Promise<string[]> {
  "use cache";
  cacheData();
  return getLeads().map((l) => l.slug);
}

export async function getDealReview(slug: string): Promise<DealReviewData | null> {
  "use cache";
  cacheData();
  const leads = getLeads();
  const lead = leads.find((l) => l.slug === slug);
  if (!lead) return null;
  const report = getCoachReport();
  const names = Object.fromEntries(getSeller().team.map((t) => [t.id, t.name]));
  const derived = derive(lead, report, new Map(leads.map((l) => [l.id, l])));
  const cur = curated(lead.id);
  const findings = cur
    ? cur.findings.map(({ ev, ...f }) => ({
        ...f,
        evidence: ev
          .map(([id, field, match]) => {
            const a = lead.activities.find((x) => x.id === id);
            return a ? resolve(a, field, match, names) : null;
          })
          .filter((e): e is ResolvedEvidence => !!e),
      }))
    : derived.findings;
  const { documents, ...rest } = lead;
  return {
    lead: rest,
    documentCount: documents.length,
    names,
    reportDate: report.reportDate,
    reportWeek: report.week,
    verdict: cur?.verdict ?? derived.verdict,
    signals: derived.signals,
    findings,
    rubric: dealRubric(lead, findings, report.reportDate),
    mainContact: cur?.mainContact ?? { attitude: "not scored", influence: "–", read: lead.person.budgetAuthority.split(/(?<=\.)\s/)[0] },
    reads: cur?.reads ?? {},
    linkedinRead: cur?.linkedinRead ?? null,
    outcome: derived.outcome,
    stageMedians: stageMedians(leads),
  };
}
