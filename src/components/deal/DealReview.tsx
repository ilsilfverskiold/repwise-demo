"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import type { DealFinding, DealReviewData, ResolvedEvidence } from "@/lib/deal-types";
import { buildDealView, ICON, SEV, type DealView } from "./deal-view";
import { Drawer, People, Process, Qualification } from "./deal-sections";
import s from "./deal.module.css";

type Review = { state?: "accepted" | "corrected" | "dismissed" | null; saved?: string };
export type OpenActivity = (id: string, match?: string) => void;

export default function DealReview({ data }: { data: DealReviewData }) {
  const view = useMemo(() => buildDealView(data), [data]);
  const [drawer, setDrawer] = useState<{ id: string; match?: string } | null>(null);
  const [review, setReview] = useState<Record<string, Review>>({});
  const [drafts, setDrafts] = useState<Record<string, string>>({});

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const open: OpenActivity = (id, match) => setDrawer({ id, match });
  const owner = data.names[data.lead.deal.ownerId] ?? "the rep";
  const reviewed = data.findings.filter((f) => review[f.id]?.state && (review[f.id].state !== "corrected" || review[f.id].saved)).length;
  const nav = [
    ["#verdict", "Verdict"],
    ...(view.outcome ? [["#outcome", view.outcome.result === "lost" ? "Where it failed" : "Why it was won"]] : []),
    ["#findings", "Findings"],
    ["#process", "Process"],
    ["#people", "People and company"],
    ["#qualification", "Qualification"],
  ];

  return (
    <div className={s.page}>
      <header className={s.bar}>
        <div className={s.barInner}>
          <Link href="/coach" className={s.brand}>
            <span className={s.brandMark}>
              <i className="ph-bold ph-arrows-clockwise" />
            </span>
            Repwise · Overview
          </Link>
          <span className={s.crumbSep}>/</span>
          <span className={s.crumb}>{view.header.crumb}</span>
          <nav className={s.nav}>
            {nav.map(([href, label]) => (
              <a key={href} href={href} className={s.navLink}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className={s.main}>
        <Verdict view={view} />
        {view.outcome && <Outcome outcome={view.outcome} onOpen={open} />}

        <section id="findings" className={s.section}>
          <div className={s.headRow}>
            <div className={s.head}>
              <h2 className={s.h2}>Coaching findings</h2>
              <span className={s.sub}>Each finding links to the moment in a call, meeting, email or rep note it is based on. Review each one before it reaches the rep.</span>
            </div>
            <span className={`${s.small} ${s.num}`}>
              {reviewed} of {data.findings.length} reviewed
            </span>
          </div>
          {data.findings.length ? (
            <div className={s.list}>
              {data.findings.map((f) => (
                <Finding
                  key={f.id}
                  f={f}
                  owner={owner}
                  review={review[f.id] ?? {}}
                  draft={drafts[f.id] ?? ""}
                  onReview={(r) => setReview((st) => ({ ...st, [f.id]: { ...st[f.id], ...r } }))}
                  onDraft={(v) => setDrafts((st) => ({ ...st, [f.id]: v }))}
                  onOpen={open}
                />
              ))}
            </div>
          ) : (
            <p className={`${s.card} ${s.empty}`}>No coaching findings for this deal in week {data.reportWeek}. The rubric above is computed from the deal record.</p>
          )}
        </section>

        <Process view={view} onOpen={open} />
        <People view={view} />
        <Qualification view={view} />
      </main>

      {drawer && <Drawer data={data} id={drawer.id} match={drawer.match} onClose={() => setDrawer(null)} />}
    </div>
  );
}

function Verdict({ view }: { view: DealView }) {
  return (
    <section id="verdict" className={s.verdictGrid}>
      <div className={s.col}>
        <span className={s.eyebrow}>Deal review · {view.header.sources}</span>
        <h1 className={s.h1}>{view.header.title}</h1>
        <div className={s.chips}>
          {view.header.chips.map((c) => (
            <span key={c.k} className={s.chip}>
              <span className={s.chipKey}>{c.k}</span> {c.v}
            </span>
          ))}
        </div>
        <div className={s.verdict}>
          <span className={s.verdictLabel}>
            <i className="ph-bold ph-compass" />
            Coach verdict
          </span>
          <span className={s.verdictText}>{view.verdict}</span>
          {!!view.signals.length && (
            <ul className={s.signals}>
              {view.signals.map((sg) => (
                <li key={sg.text}>
                  <span className={s.dot} style={{ background: sg.dot }} />
                  {sg.text}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className={`${s.card} ${s.rubric}`}>
        <div className={s.rubricHead}>
          <span className={s.cardTitle}>Team rubric</span>
          <span className={s.small}>{view.rubricSummary}</span>
        </div>
        {view.rubric.map((r) => (
          <a key={r.label} href={r.findingId ? `#${r.findingId}` : "#findings"} className={s.rubricRow}>
            <span className={s.dot} style={{ background: r.dot }} />
            <span className={s.col0}>
              <span className={s.rubricLabel}>{r.label}</span>
              <span className={s.small}>{r.note}</span>
            </span>
            <span className={s.rubricStatus} style={{ color: r.fg }}>
              {r.label2}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}

function Outcome({ outcome, onOpen }: { outcome: NonNullable<DealView["outcome"]>; onOpen: OpenActivity }) {
  const tone = { neutral: undefined, warn: "var(--warn-text)", accent: "var(--color-accent-700)", good: "oklch(0.45 0.09 160)" };
  return (
    <section id="outcome" className={s.section}>
      <div className={s.head}>
        <h2 className={s.h2}>{outcome.title}</h2>
        <span className={s.sub}>
          {outcome.result === "lost" ? "The stage it was lost at, when the warning first showed, and the lesson for open deals" : "What worked, and the move to repeat on open deals"}
        </span>
      </div>
      <div className={`${s.card} ${s.outcome}`}>
        {!!outcome.strip.length && (
          <div className={s.strip}>
            {outcome.strip.map((st) => (
              <span key={st.name} title={st.title} className={s.stripSeg}>
                <span className={s.stripBar} style={{ background: st.bg }} />
                <span className={s.stripLabel} style={{ color: st.fg }}>
                  {st.name}
                </span>
              </span>
            ))}
          </div>
        )}
        <div className={s.outcomeGrid}>
          {outcome.blocks.map((b) => (
            <div key={b.label} className={s.block}>
              <span className={s.kicker} style={{ color: tone[b.tone] }}>
                {b.label}
              </span>
              <span className={s.blockText}>{b.text}</span>
            </div>
          ))}
        </div>
        {outcome.evidence && <Evidence e={outcome.evidence} onOpen={onOpen} />}
      </div>
    </section>
  );
}

export function Evidence({ e, onOpen }: { e: ResolvedEvidence; onOpen: OpenActivity }) {
  return (
    <button type="button" onClick={() => onOpen(e.activityId, e.match)} className={s.evidence}>
      <span className={s.evidenceIcon}>
        <i className={ICON[e.kind]} />
      </span>
      <span className={s.col0}>
        <span className={s.quote}>“{e.quote}”</span>
        <span className={s.small}>{e.src}</span>
      </span>
    </button>
  );
}

function Finding(props: {
  f: DealFinding;
  owner: string;
  review: Review;
  draft: string;
  onReview: (r: Review) => void;
  onDraft: (v: string) => void;
  onOpen: OpenActivity;
}) {
  const { f, owner, review: r, draft, onReview, onDraft, onOpen } = props;
  const sev = SEV[f.sev];
  const status =
    r.state === "accepted"
      ? f.sev === "good"
        ? `Accepted · shared with ${owner} as a strength`
        : `Accepted · assigned to ${owner} for the next 1:1`
      : r.state === "corrected" && r.saved
        ? `Corrected: “${r.saved}” · rubric updated`
        : r.state === "corrected"
          ? "Write a correction"
          : r.state === "dismissed"
            ? "Dismissed · the coach will not raise this again for this deal"
            : "Needs manager review";
  const actions = [
    { key: "accepted" as const, label: f.sev === "good" ? "Accept and share" : "Accept and assign", icon: "ph ph-check" },
    { key: "corrected" as const, label: "Correct", icon: "ph ph-pencil-simple" },
    { key: "dismissed" as const, label: "Dismiss", icon: "ph ph-x" },
  ];
  return (
    <article id={f.id} className={`${s.card} ${s.finding}`}>
      <div className={s.findingBody}>
        <div className={s.col}>
          <div className={s.tags}>
            <span className={s.sev} style={{ background: sev.bg, color: sev.fg }}>
              <span className={s.dot} style={{ background: sev.dot }} />
              {sev.label}
            </span>
            {f.rubric && <span className={s.tagOutline}>Rubric · {f.rubric}</span>}
            <span className={`${s.tag} ${f.type === "Personal data" ? s.tagPersonal : ""}`}>{f.type}</span>
            <span className={s.small}>{f.stage}</span>
          </div>
          <span className={s.findingTitle}>{f.title}</span>
          <span className={s.desc}>{f.text}</span>
          {f.evidence.length ? (
            <div className={s.evidenceList}>
              {f.evidence.map((e) => (
                <Evidence key={`${e.activityId}-${e.match}`} e={e} onOpen={onOpen} />
              ))}
            </div>
          ) : (
            <span className={s.small}>Based on the deal record and this week&apos;s coach report.</span>
          )}
        </div>
        <div className={s.col}>
          <div className={s.fix}>
            <span className={s.kicker}>{f.nowLabel}</span>
            <span className={s.blockText}>{f.now}</span>
          </div>
          <div className={`${s.fix} ${s.fixNext}`}>
            <span className={s.kicker}>Rule for next round</span>
            <span className={s.blockText}>{f.next}</span>
          </div>
        </div>
      </div>
      <div className={`${s.findingFoot} ${r.state === "accepted" ? s.footAccepted : ""}`}>
        <span className={s.status} style={{ color: r.state ? "var(--color-neutral-900)" : undefined }}>
          {status}
        </span>
        {actions.map((a) => (
          <button
            key={a.key}
            type="button"
            aria-pressed={r.state === a.key}
            onClick={() => onReview({ state: r.state === a.key ? null : a.key })}
            className={`${s.action} ${r.state === a.key ? s.actionActive : ""}`}
          >
            <i className={a.icon} />
            {a.label}
          </button>
        ))}
      </div>
      {r.state === "corrected" && !r.saved && (
        <div className={s.correct}>
          <textarea
            value={draft}
            onChange={(e) => onDraft(e.target.value)}
            placeholder="What should the coach have concluded? Your correction updates the team rubric."
            className={s.textarea}
          />
          <button type="button" onClick={() => draft.trim() && onReview({ saved: draft.trim() })} className={s.save}>
            Save correction
          </button>
        </div>
      )}
    </article>
  );
}
