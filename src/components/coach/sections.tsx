// The lower sections of the Deal Coach screen. Pure presentation: all numbers come from coach-view.ts.
import Link from "next/link";
import type { CoachEvidence } from "@/lib/coach-types";
import { BAD, GOOD, WARN, WARN_T, type CoachView } from "./coach-view";
import s from "./coach.module.css";

const SPLIT_COLORS = ["var(--color-accent-600)", "var(--color-accent-300)", "var(--color-neutral-300)"];

export function Head({ title, sub }: { title: string; sub: string }) {
  return (
    <div className={s.sectionHead}>
      <h2 className={s.h2}>{title}</h2>
      <span className={s.sub}>{sub}</span>
    </div>
  );
}

export function Quote({ evidence }: { evidence: CoachEvidence }) {
  return (
    <figure className={s.quote}>
      <blockquote className={s.quoteText} style={{ margin: 0 }}>
        “{evidence.quote}”
      </blockquote>
      <figcaption className={s.quoteSrc}>{evidence.label}</figcaption>
    </figure>
  );
}

export function Mistakes({ view, onOpenPm }: { view: CoachView; onOpenPm: (id: string) => void }) {
  return (
    <section id="mistakes" className={s.section}>
      <Head
        title="Recurring mistakes"
        sub="Scored against the team rubric and ranked by value at stake. Each has a fix for deals in progress and a rule for the next round."
      />
      <div className={s.list}>
        {view.mistakes.map((m) => (
          <article key={m.id} className={`${s.card} ${s.mistake}`}>
            <span className={s.rank}>{m.rank}</span>
            <div className={s.col}>
              <div className={s.titleRow}>
                <span className={s.mistakeTitle}>{m.title}</span>
                <span className={`${s.pill} ${m.type === "Personal data" ? s.pillPersonal : ""}`}>{m.type}</span>
                <span className={`${s.pill} ${s.pillOutline}`}>Rubric · {m.rubric}</span>
              </div>
              <span className={s.desc}>{m.desc}</span>
              {m.evidence && <Quote evidence={m.evidence} />}
              <div className={s.figures}>
                <div className={s.figure}>
                  <span className={s.figureValue} style={{ color: "var(--bad-text)" }}>
                    {m.impact}
                  </span>
                  <span className={s.figureLabel}>{m.impactLabel}</span>
                </div>
                <div className={s.figure}>
                  <span className={s.figureValue} style={{ color: m.openCount ? WARN_T : undefined }}>
                    {m.openCount}
                  </span>
                  <span className={s.figureLabel}>open deals showing it now</span>
                </div>
                <div className={s.figure}>
                  <span className={s.figureValue}>{m.detect}</span>
                  <span className={s.figureLabel}>first detectable</span>
                </div>
              </div>
              <div className={s.dealChips}>
                {m.deals.map((dl) => (
                  <Link
                    key={dl.key}
                    href={dl.href}
                    className={s.dealChip}
                    onClick={dl.opensPm ? () => onOpenPm(dl.opensPm) : undefined}
                  >
                    <span className={s.chipDot} style={{ background: dl.dot }} />
                    {dl.label}
                  </Link>
                ))}
              </div>
            </div>
            <div className={s.fixCol}>
              <div className={s.fix}>
                <span className={s.kicker}>Fix on open deals</span>
                <span className={s.fixText}>{m.fixNow}</span>
              </div>
              <div className={`${s.fix} ${s.fixNext}`}>
                <span className={s.kicker}>Rule for next round</span>
                <span className={s.fixText}>{m.fixNext}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Postmortems({
  view,
  pmOpen,
  onOpenPm,
}: {
  view: CoachView;
  pmOpen: string | null;
  onOpenPm: (id: string | null) => void;
}) {
  if (!view.postmortems.length) return null;
  return (
    <section id="postmortems" className={s.section}>
      <Head title="Where deals failed" sub="Each lost deal, the stage it was lost at, and when the warning sign first appeared" />
      <div className={`${s.card} ${s.tableWrap}`}>
        <div className={s.table}>
          <div className={`${s.pmGrid} ${s.pmHead}`}>
            <span>Deal</span>
            <span>Sales rep</span>
            <span className={s.right}>Value</span>
            <span>Root cause</span>
            <span>Warning → lost</span>
            <span />
          </div>
          {view.postmortems.map((pm) => (
            <div key={pm.id} id={`pm-${pm.id}`} className={`${s.pmItem} ${pm.open ? s.pmItemOpen : ""}`}>
              <button
                type="button"
                aria-expanded={pm.open}
                onClick={() => onOpenPm(pmOpen === pm.id ? null : pm.id)}
                className={`${s.pmGrid} ${s.pmButton}`}
              >
                <span className={s.pmWho}>
                  <span className={s.pmName}>{pm.name}</span>
                  <span className={`${s.small} ${s.ellipsis}`}>{pm.company}</span>
                </span>
                <span className={s.pmCell}>{pm.rep}</span>
                <span className={`${s.pmCell} ${s.right} ${s.num}`}>{pm.value}</span>
                <span className={s.cause}>
                  <span className={s.causeSwatch} style={{ background: pm.causeColor }} />
                  <span className={s.ellipsis}>{pm.cause}</span>
                </span>
                <span className={s.strip}>
                  {pm.strip.map((st) => (
                    <span key={st.name} title={st.title} className={s.stripSeg}>
                      <span className={s.stripBar} style={{ background: st.bg }} />
                      <span className={s.stripLabel} style={{ color: st.fg }}>
                        {st.name}
                      </span>
                    </span>
                  ))}
                </span>
                <i className={`${pm.open ? "ph ph-caret-up" : "ph ph-caret-down"} ${s.chev}`} />
              </button>
              {pm.open && (
                <div className={s.pmDetail}>
                  <div className={s.block}>
                    <span className={s.kicker}>What happened</span>
                    <span className={s.blockText}>{pm.reason}</span>
                  </div>
                  <div className={s.block}>
                    <span className={s.kicker} style={{ color: WARN_T }}>
                      Warning sign missed
                    </span>
                    <span className={s.blockText}>{pm.signal}</span>
                  </div>
                  <div className={s.block}>
                    <span className={s.kicker} style={{ color: "var(--color-accent-700)" }}>
                      Lesson
                    </span>
                    <span className={s.blockText}>{pm.lesson}</span>
                  </div>
                  {pm.evidence && <Quote evidence={pm.evidence} />}
                  <Link href={pm.href} className={s.openDeal}>
                    Open the deal review <i className="ph ph-arrow-right" />
                  </Link>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className={s.legend}>
        {[
          ["var(--color-neutral-300)", "Before warning"],
          [WARN, "Warning visible"],
          ["oklch(0.88 0.06 75)", "Worked after warning"],
          [BAD, "Lost"],
        ].map(([bg, label]) => (
          <span key={label} className={s.legendItem}>
            <span className={s.swatch} style={{ background: bg, height: 6 }} />
            {label}
          </span>
        ))}
      </div>
    </section>
  );
}

export function Impact({ view }: { view: CoachView }) {
  const { loop } = view;
  return (
    <section id="impact" className={s.section}>
      <Head
        title="Is the coaching working?"
        sub="Coaching suggestion used → sales behavior changes → stage conversion. Last 8 weeks against the 8 weeks before."
      />
      <div className={s.loopGrid}>
        <div className={`${s.card} ${s.loopCard}`}>
          <span className={s.kicker}>1 · Suggestions reviewed</span>
          <span className={s.statValue}>{loop.total}</span>
          <div className={s.splitBar}>
            {loop.split.map((ls, i) => (
              <span key={ls.label} title={ls.label} style={{ flex: ls.n, background: SPLIT_COLORS[i] }} />
            ))}
          </div>
          <div className={s.issues}>
            {loop.split.map((ls, i) => (
              <div key={ls.label} className={s.splitRow}>
                <span className={s.splitLabel}>
                  <span className={s.swatch} style={{ width: 8, height: 8, background: SPLIT_COLORS[i] }} />
                  {ls.label}
                </span>
                <span className={s.num}>{ls.n}</span>
              </div>
            ))}
          </div>
          <span className={s.footnote}>Manager corrections update the team rubric for the next analysis run.</span>
        </div>
        <div className={`${s.card} ${s.loopCard}`}>
          <span className={s.kicker}>2 · Behavior in deals</span>
          <div>
            {loop.behaviors.map((b) => (
              <div key={b.label} className={s.behavior} title={b.sample}>
                <span>{b.label}</span>
                <div className={s.bars}>
                  <div className={s.track}>
                    <div className={s.fill} style={{ width: `${b.before}%`, background: "var(--color-neutral-400)" }} />
                  </div>
                  <div className={s.track}>
                    <div className={s.fill} style={{ width: `${b.after}%`, background: "var(--color-accent-600)" }} />
                  </div>
                </div>
                <span className={`${s.right} ${s.num}`} style={{ color: "var(--color-neutral-800)" }}>
                  {b.before}% → {b.after}%
                </span>
              </div>
            ))}
          </div>
          <div className={s.legend} style={{ marginTop: "auto" }}>
            <span className={s.legendItem}>
              <span className={s.swatchThin} style={{ background: "var(--color-neutral-400)" }} />
              Before
            </span>
            <span className={s.legendItem}>
              <span className={s.swatchThin} style={{ background: "var(--color-accent-600)" }} />
              Since coaching
            </span>
          </div>
        </div>
        <div className={`${s.card} ${s.loopCard}`}>
          <span className={s.kicker}>3 · Stage conversion</span>
          {loop.conversion.map((cv) => (
            <div key={cv.label} className={s.conv}>
              <span className={s.pmCell}>{cv.label}</span>
              <span className={s.convValue}>
                {cv.before} <span style={{ color: "var(--color-neutral-500)", fontWeight: 400 }}>→</span>{" "}
                <span style={{ color: "var(--color-accent-700)" }}>{cv.after}</span>
              </span>
            </div>
          ))}
          <span className={`${s.footnote} ${s.footnoteWarn}`}>{loop.sample}</span>
        </div>
      </div>
    </section>
  );
}

export function Reps({ view }: { view: CoachView }) {
  return (
    <section id="reps" className={s.section}>
      <Head
        title="Rep coaching"
        sub="One focus per rep, based on where their deals break. Dark bar is the rep, the tick is the team average."
      />
      <div className={s.repGrid}>
        {view.reps.map((r) => (
          <article key={r.id} className={`${s.card} ${s.repCard} ${r.selected ? s.repCardSelected : ""}`}>
            <div className={s.repHead}>
              <span className={s.avatar}>{r.initials}</span>
              <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
                <span className={s.repName}>{r.name}</span>
                <span className={`${s.small} ${s.num}`}>{r.record}</span>
              </div>
            </div>
            <div className={s.repMetrics}>
              {r.metrics.map((mt) => (
                <div key={mt.label} className={s.repMetric}>
                  <div className={s.repMetricHead}>
                    <span style={{ color: "var(--color-neutral-700)" }}>{mt.label}</span>
                    <span className={s.num} style={{ color: mt.color, fontWeight: 500 }}>
                      {mt.value}
                    </span>
                  </div>
                  <div className={s.track}>
                    <div className={s.fill} style={{ width: mt.width, background: "var(--color-neutral-800)" }} />
                    <div className={s.tick} style={{ left: mt.team }} />
                  </div>
                </div>
              ))}
            </div>
            <span className={s.repPattern}>{r.pattern}</span>
            <div className={s.focus}>
              <span className={s.kicker}>Coaching focus</span>
              <span className={s.fixText}>{r.focus}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function NextRound({ view, onToggleRule }: { view: CoachView; onToggleRule: (id: string) => void }) {
  return (
    <section id="nextround" className={s.section}>
      <Head title="Next round of leads" sub="What separated won deals from lost ones, and the rules to apply to new leads" />
      <div className={s.nextGrid}>
        <div className={`${s.card} ${s.panel}`}>
          <div className={s.panelHead}>
            <span className={s.panelTitle}>Won vs. lost profile</span>
            <div className={s.legend}>
              <span className={s.legendItem}>
                <span className={s.swatchThin} style={{ background: GOOD }} />
                Won
              </span>
              <span className={s.legendItem}>
                <span className={s.swatchThin} style={{ background: BAD }} />
                Lost
              </span>
            </div>
          </div>
          <div>
            {view.profile.map((pr) => (
              <div key={pr.label} className={s.profileRow}>
                <span>{pr.label}</span>
                <div className={s.bars}>
                  <div className={s.profileBar}>
                    <div className={s.track}>
                      <div className={s.fill} style={{ width: pr.wPct, background: GOOD }} />
                    </div>
                    <span className={`${s.right} ${s.num}`} style={{ color: "oklch(0.45 0.09 160)" }}>
                      {pr.w}
                    </span>
                  </div>
                  <div className={s.profileBar}>
                    <div className={s.track}>
                      <div className={s.fill} style={{ width: pr.lPct, background: BAD }} />
                    </div>
                    <span className={`${s.right} ${s.num}`} style={{ color: "var(--bad-text)" }}>
                      {pr.l}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className={`${s.card} ${s.panel}`}>
          <div className={s.block} style={{ gap: 2 }}>
            <span className={s.panelTitle}>Team playbook rules</span>
            <span className={s.ruleDesc}>Switch rules on to see how many past losses they would have flagged early</span>
          </div>
          <div className={s.rules}>
            {view.rules.map((ru) => (
              <button
                key={ru.id}
                type="button"
                role="switch"
                aria-checked={ru.on}
                onClick={() => onToggleRule(ru.id)}
                className={s.rule}
              >
                <span className={`${s.toggle} ${ru.on ? s.toggleOn : ""}`}>
                  <span className={s.knob} />
                </span>
                <span className={s.ruleText}>
                  <span className={s.ruleTitle}>{ru.title}</span>
                  <span className={s.ruleDesc}>{ru.desc}</span>
                </span>
                <span className={s.small} style={{ whiteSpace: "nowrap" }}>
                  {ru.stage}
                </span>
              </button>
            ))}
          </div>
          <div className={s.ruleOut}>
            {view.ruleOut.map((ro) => (
              <div key={ro.label} className={s.ruleOutCell}>
                <span className={s.ruleOutValue}>{ro.value}</span>
                <span className={s.small} style={{ lineHeight: 1.35 }}>
                  {ro.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
