// The lower sections of a deal page and the activity drawer. Pure presentation: numbers come from deal-view.ts.
"use client";

import { useEffect, useRef } from "react";
import { fmtDate } from "@/lib/dates";
import type { DealReviewData } from "@/lib/deal-types";
import { ICON, TYPE, type DealView } from "./deal-view";
import type { OpenActivity } from "./DealReview";
import s from "./deal.module.css";

function Head({ id, title, sub }: { id: string; title: string; sub: string }) {
  return (
    <div className={s.head} id={id}>
      <h2 className={s.h2}>{title}</h2>
      <span className={s.sub}>{sub}</span>
    </div>
  );
}

export function Process({ view, onOpen }: { view: DealView; onOpen: OpenActivity }) {
  const t = view.timeline;
  return (
    <section className={s.section}>
      <Head id="process" title="Process" sub="Time in each stage against the team median, with every logged activity. Click an activity to read it." />
      <div className={`${s.card} ${s.timelineCard}`}>
        <div className={s.timeline}>
          <div className={s.months}>
            {t.months.map((m) => (
              <span key={m.left} style={{ left: m.left }}>
                {m.label}
              </span>
            ))}
          </div>
          <div className={s.stages}>
            {t.stages.map((st) => (
              <div key={st.name} title={st.title} className={s.stage} style={{ left: st.left, width: st.width }}>
                <div style={{ background: st.bg, boxShadow: st.ring }}>
                  <span className={s.stageName}>{st.name}</span>
                  <span className={s.stageDays} style={{ color: st.daysFg }}>
                    {st.days}
                  </span>
                </div>
              </div>
            ))}
            {t.marks.map((mk) => (
              <div key={mk.label} title={mk.title} className={s.mark} style={{ left: mk.left, borderLeft: `1.5px ${mk.style} ${mk.color}` }} />
            ))}
          </div>
          <div className={s.dots}>
            {t.dots.map((d) => (
              <button
                key={d.id}
                type="button"
                title={d.title}
                onClick={() => onOpen(d.id)}
                className={`${s.dotBtn} ${d.email ? s.dotEmail : ""}`}
                style={{ left: d.left, top: d.top }}
              >
                <i className={d.icon} />
              </button>
            ))}
          </div>
          <div className={s.legend}>
            <span>
              <span className={s.legendBox} style={{ background: "var(--color-accent-100)" }} />
              Current stage
            </span>
            <span>
              <span className={s.legendBox} style={{ background: "oklch(0.95 0.04 80)" }} />
              Slower than median
            </span>
            {t.marks.map((mk) => (
              <span key={mk.label}>
                <span className={s.legendLine} style={{ borderTop: `1.5px ${mk.style} ${mk.color}` }} />
                {mk.label}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className={`${s.card} ${s.tableWrap}`}>
        <div className={s.actTable}>
          {view.activities.map((a) => (
            <button key={a.id} type="button" onClick={() => onOpen(a.id)} className={s.actRow}>
              <span className={`${s.small} ${s.num}`}>{a.date}</span>
              <span className={s.actIcon}>
                <i className={a.icon} />
              </span>
              <span className={s.col0}>
                <span className={s.ellipsis}>{a.title}</span>
                <span className={`${s.small} ${s.ellipsis}`}>{a.meta}</span>
              </span>
              <span className={s.small}>{a.stage}</span>
              <span className={`${s.small} ${s.ellipsis}`} style={{ color: "var(--warn-text)" }}>
                {a.flag}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function People({ view }: { view: DealView }) {
  const { contact: p, linkedin: li, company: co } = view;
  return (
    <section className={s.section}>
      <Head id="people" title="People and company" sub="Who is buying, what they care about, and how well the buying group has been covered" />
      <div className={`${s.card} ${s.tableWrap}`}>
        <div className={s.peopleTable}>
          <div className={`${s.peopleGrid} ${s.tableHead}`}>
            <span>Buying group</span>
            <span>Role</span>
            <span>Attitude</span>
            <span>Influence</span>
            <span className={s.right}>Meetings</span>
            <span>Last contact</span>
            <span>Coach read</span>
          </div>
          {view.people.map((x) => (
            <div key={x.id} className={`${s.peopleGrid} ${s.peopleRow}`}>
              <span className={s.col0}>
                <span className={s.strong}>{x.name}</span>
                <span className={s.small}>{x.title}</span>
              </span>
              <span>{x.role}</span>
              <span className={s.inline}>
                <span className={s.dot} style={{ background: x.attDot }} />
                {x.attitude}
              </span>
              <span>{x.influence}</span>
              <span className={`${s.right} ${s.num}`}>{x.meetings}</span>
              <span>{x.last}</span>
              <span style={{ color: x.readFg }}>{x.read}</span>
            </div>
          ))}
        </div>
      </div>
      <div className={s.cards3}>
        <div className={`${s.card} ${s.panel}`}>
          <div className={s.col0}>
            <span className={s.kicker}>Main contact</span>
            <span className={s.panelName}>{p.name}</span>
            <span className={s.small}>{p.sub}</span>
          </div>
          {p.facts.map((f) => (
            <div key={f.k} className={s.factRow}>
              <span className={s.factKey}>{f.k}</span>
              <span>{f.v}</span>
            </div>
          ))}
          <div className={s.twoCol}>
            <div className={s.list6}>
              <span className={s.kicker} style={{ color: "oklch(0.45 0.09 160)" }}>
                Wants
              </span>
              {p.motivations.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
            <div className={s.list6}>
              <span className={s.kicker} style={{ color: "var(--warn-text)" }}>
                Worries
              </span>
              {p.concerns.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
          </div>
        </div>

        <div className={`${s.card} ${s.panel}`}>
          <span className={s.kicker}>
            <i className="ph ph-linkedin-logo" /> LinkedIn analysis
          </span>
          <div className={s.stats4}>
            {li.stats.map((x) => (
              <div key={x.k} className={s.stat}>
                <span className={s.statValue}>{x.v}</span>
                <span className={s.statKey}>{x.k}</span>
              </div>
            ))}
          </div>
          <span className={s.desc}>{li.read}</span>
          <div>
            {li.posts.map((po) => (
              <div key={po.date + po.text} className={s.post}>
                <span className={`${s.small} ${s.num}`}>{po.date}</span>
                <div className={s.col0}>
                  <span>{po.text}</span>
                  <span className={s.postMeta}>
                    <span className={`${s.postTag} ${po.sig ? s.postTagSignal : ""}`}>{po.tag}</span>
                    {po.reach}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={`${s.card} ${s.panel}`}>
          <span className={s.kicker}>
            <i className="ph ph-buildings" /> Company · {co.name}
          </span>
          <div className={s.stats3}>
            {co.stats.map((x) => (
              <div key={x.k} className={s.stat}>
                <span className={s.statValue}>{x.v}</span>
                <span className={s.statKey}>{x.k}</span>
              </div>
            ))}
          </div>
          {co.rows.map((r) => (
            <div key={r.k} className={s.factRow}>
              <span className={s.factKey}>{r.k}</span>
              <span>{r.v}</span>
            </div>
          ))}
          <div className={s.list6}>
            <span className={s.kicker}>Recent news</span>
            {co.news.map((n) => (
              <div key={n.date + n.text} className={s.post}>
                <span className={`${s.small} ${s.num}`}>{n.date}</span>
                <span>{n.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Qualification({ view }: { view: DealView }) {
  return (
    <section className={s.section}>
      <Head id="qualification" title="Qualification and risks" sub="MEDDIC as captured in the deal record, and the open risks" />
      <div className={s.cards2}>
        <div className={`${s.card} ${s.meddic}`}>
          {view.meddic.map((m) => (
            <div key={m.k} className={s.meddicRow}>
              <span className={s.dot} style={{ background: m.dot }} />
              <span className={s.strong}>{m.k}</span>
              <span>{m.v}</span>
            </div>
          ))}
        </div>
        <div className={`${s.card} ${s.panel}`}>
          <span className={s.kicker}>Open risks</span>
          {view.risks.map((r) => (
            <div key={r} className={s.risk}>
              <span className={s.dot} style={{ background: "var(--warn)" }} />
              <span>{r}</span>
            </div>
          ))}
          {view.nextStep && (
            <div className={s.nextStep}>
              <span className={s.kicker}>Next step · {view.nextStep.date}</span>
              <span className={s.blockText}>{view.nextStep.text}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Drawer({ data, id, match, onClose }: { data: DealReviewData; id: string; match?: string; onClose: () => void }) {
  const a = data.lead.activities.find((x) => x.id === id);
  const scroller = useRef<HTMLDivElement>(null);
  const mt = (match ?? "").toLowerCase();
  const hits = (t: string) => !!mt && t.toLowerCase().includes(mt);

  useEffect(() => {
    const el = scroller.current;
    const hit = el?.querySelector<HTMLElement>("[data-hit]");
    if (el) el.scrollTop = hit ? hit.offsetTop - 80 : 0;
  }, [id, match]);

  if (!a) return null;
  const blocks: { label: string; text: string; hit: boolean }[] = [];
  if (a.type === "call" && a.outcome) blocks.push({ label: "Outcome", text: a.outcome, hit: false });
  if (a.type === "email") blocks.push({ label: a.subject || "Email", text: a.body, hit: hits(a.body) });
  if ("repNotes" in a && a.repNotes) blocks.push({ label: "Rep notes", text: a.repNotes, hit: hits(a.repNotes) });
  if ("voiceMemo" in a && a.voiceMemo) blocks.push({ label: `Voice memo · ${Math.round(a.voiceMemo.durationSeconds / 60)} min`, text: a.voiceMemo.transcript, hit: hits(a.voiceMemo.transcript) });
  if ("actionItems" in a && a.actionItems.length)
    blocks.push({ label: "Action items", text: a.actionItems.map((x) => `${x.owner}${x.due ? ` · ${fmtDate(x.due)}` : ""}: ${x.description}`).join("\n"), hit: false });
  const participants = a.type === "email" ? [] : a.participants;
  const transcript = a.type === "email" ? [] : a.transcript;
  const sellers = new Set(participants.filter((p) => p.side === "seller").map((p) => p.name));
  const markHit = (hit: boolean) => (hit ? { "data-hit": "" } : {}); // the effect scrolls to the first

  return (
    <>
      <div className={s.scrim} onClick={onClose} />
      <aside className={s.drawer} role="dialog" aria-label={a.title}>
        <div className={s.drawerHead}>
          <span className={s.drawerIcon}>
            <i className={ICON[a.type]} />
          </span>
          <div className={s.col0} style={{ flex: 1 }}>
            <span className={s.drawerTitle}>{a.title}</span>
            <span className={s.small}>
              {TYPE[a.type]} · {fmtDate(a.date)}
              {"durationMinutes" in a && a.durationMinutes ? ` · ${a.durationMinutes} min` : ""} · stage {a.stageAtTime}
            </span>
          </div>
          <button type="button" onClick={onClose} title="Close (Esc)" className={s.close}>
            <i className="ph ph-x" />
          </button>
        </div>
        <div className={s.drawerBody} ref={scroller}>
          <span className={s.blockText}>{a.summary}</span>
          {!!participants.length && (
            <div className={s.chips}>
              {participants.map((p) => (
                <span key={p.name} className={`${s.pChip} ${p.side === "seller" ? s.pSeller : p.joinedLateMinutes ? s.pLate : ""}`}>
                  {p.name} · {p.title}
                  {p.joinedLateMinutes ? ` · ${p.joinedLateMinutes} min late` : ""}
                </span>
              ))}
            </div>
          )}
          {blocks.map((b) => (
            <div key={b.label} className={s.list6}>
              <span className={s.kicker}>{b.label}</span>
              <div className={`${s.drawerBlock} ${b.hit ? s.hit : ""}`} {...markHit(b.hit)}>
                {b.text}
              </div>
            </div>
          ))}
          {!!transcript.length && (
            <div className={s.list6}>
              <span className={s.kicker}>Transcript · {transcript.length} lines</span>
              {transcript.map((t, i) => {
                const hit = hits(t.text);
                return (
                  <div key={i} className={`${s.line} ${hit ? s.hit : ""}`} {...markHit(hit)}>
                    <span className={`${s.small} ${s.num}`}>{t.timestamp}</span>
                    <div className={s.col0}>
                      <span className={s.speaker} style={{ color: sellers.has(t.speaker) ? "var(--color-accent-700)" : undefined }}>
                        {t.speaker}
                      </span>
                      <span>{t.text}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
