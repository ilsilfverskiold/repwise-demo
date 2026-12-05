"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { CoachData } from "@/lib/coach-types";
import { BAD, BAD_T, GOOD, WARN, WARN_T, buildCoachView, type CoachState, type CoachView } from "./coach-view";
import { Impact, Mistakes, NextRound, Postmortems, Reps } from "./sections";
import { Wins } from "./Wins";
import s from "./coach.module.css";

const NAV = [
  ["#summary", "Summary"],
  ["#act", "Act now"],
  ["#mistakes", "Mistakes"],
  ["#postmortems", "Where deals failed"],
  ["#wins", "Why deals won"],
  ["#impact", "Impact"],
  ["#reps", "Reps"],
  ["#nextround", "Next round"],
] as const;

const URGENCY = {
  Urgent: { bg: "oklch(0.96 0.02 25)", fg: BAD_T, dot: BAD },
  Watch: { bg: "oklch(0.96 0.03 80)", fg: WARN_T, dot: WARN },
  Check: { bg: "var(--color-neutral-100)", fg: "var(--color-neutral-800)", dot: "var(--color-neutral-500)" },
  Handled: { bg: "oklch(0.95 0.03 160)", fg: "oklch(0.45 0.09 160)", dot: GOOD },
};

export default function DealCoach({ data }: { data: CoachData }) {
  const [state, setState] = useState<CoachState>(() => ({
    rep: "all",
    pmOpen: null,
    winOpen: null,
    done: {},
    rules: Object.fromEntries(data.report.rules.map((r) => [r.id, true])),
  }));
  const view = useMemo(() => buildCoachView(data, state), [data, state]);
  const chips = [{ id: "all", name: "All reps", title: "Whole team" }, ...data.reps.map((r) => ({ id: r.id, name: r.name.split(" ")[0], title: r.name }))];

  const setRep = (rep: string) => setState((st) => ({ ...st, rep }));
  const toggleDone = (id: string) => setState((st) => ({ ...st, done: { ...st.done, [id]: !st.done[id] } }));
  const openPm = (id: string | null) => setState((st) => ({ ...st, pmOpen: id }));
  const openWin = (id: string | null) => setState((st) => ({ ...st, winOpen: id }));
  const toggleRule = (id: string) => setState((st) => ({ ...st, rules: { ...st.rules, [id]: !st.rules[id] } }));

  return (
    <div className={s.page}>
      <header className={s.bar}>
        <div className={s.barInner}>
          <Link href="/" title="Home" className={s.brand}>
            <span className={s.brandMark}>
              <i className="ph-bold ph-arrows-clockwise" />
            </span>
            Repwise
          </Link>
          <div className={s.tabs}>
            <span className={`${s.tab} ${s.tabActive}`}>Overview</span>
            <span className={`${s.tab} ${s.tabDisabled}`} title="Not part of this build yet">
              Recovery queue
            </span>
            <Link href={view.actNow[0]?.href ?? `/deals/${data.deals[0]?.slug}`} className={s.tab} title="Open the most urgent deal">
              Deal review
            </Link>
          </div>
          <nav className={s.nav}>
            {NAV.map(([href, label]) => (
              <a key={href} href={href} className={s.navLink}>
                {label}
              </a>
            ))}
          </nav>
          <div className={s.chips}>
            {chips.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setRep(c.id)}
                aria-pressed={state.rep === c.id}
                title={c.title}
                className={`${s.chip} ${state.rep === c.id ? s.chipActive : ""}`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className={s.main}>
        <Summary view={view} week={data.report.week} year={data.report.year} />
        <ActNow view={view} onToggle={toggleDone} />
        <Mistakes view={view} onOpenPm={openPm} />
        <Postmortems view={view} pmOpen={state.pmOpen} onOpenPm={openPm} />
        <Wins view={view} winOpen={state.winOpen} onOpenWin={openWin} />
        <Impact view={view} />
        <Reps view={view} />
        <NextRound view={view} onToggleRule={toggleRule} />
      </main>
    </div>
  );
}

function Summary({ view, week, year }: { view: CoachView; week: number; year: number }) {
  return (
    <section id="summary" className={`${s.section} ${s.summary}`}>
      <div className={s.intro}>
        <span className={s.eyebrow}>
          Weekly coach report · week {week}, {year} · {view.scopeLabel}
        </span>
        <h1 className={s.h1}>{view.headline}</h1>
        <p className={s.lede}>{view.lede}</p>
      </div>
      <div className={s.stats}>
        {view.stats.map((st) => (
          <div key={st.label} className={s.stat}>
            <span className={s.statValue} style={{ color: st.color }}>
              {st.value}
            </span>
            <span className={s.statLabel}>{st.label}</span>
          </div>
        ))}
      </div>
      {view.causeBar.length > 0 && (
        <div className={s.causes}>
          <div className={s.causesHead}>
            <span className={s.causesTitle}>Root cause of each lost deal</span>
            <div className={s.legend}>
              <span className={s.legendItem}>
                <span className={s.swatch} style={{ background: "var(--color-accent-600)" }} />
                Personal data issue
              </span>
              <span className={s.legendItem}>
                <span className={s.swatch} style={{ background: "var(--color-neutral-500)" }} />
                Process issue
              </span>
            </div>
          </div>
          <div className={s.causeBar}>
            {view.causeBar.map((cb) => (
              <a key={cb.id} href="#mistakes" title={cb.title} className={s.causeSeg} style={{ flex: cb.flex }}>
                <span className={s.causeSegBar} style={{ background: cb.color }} />
                <span className={s.causeSegLabel}>{cb.label}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function ActNow({ view, onToggle }: { view: CoachView; onToggle: (id: string) => void }) {
  return (
    <section id="act" className={s.section}>
      <div className={s.sectionHead}>
        <h2 className={s.h2}>Act now</h2>
        <span className={s.sub}>Open deals showing a pattern that has already cost us a deal</span>
      </div>
      <div className={s.actGrid}>
        {view.actNow.map((a) => {
          const u = URGENCY[a.done ? "Handled" : a.urgency];
          return (
            <article
              key={a.id}
              className={`${s.card} ${s.actCard} ${a.urgency === "Urgent" && !a.done ? s.actCardUrgent : ""} ${a.done ? s.actCardDone : ""}`}
            >
              <div className={s.actBody}>
                <div className={s.actTop}>
                  <div className={s.actWho}>
                    <span className={s.actName}>
                      <Link href={a.href} className={s.dealLink}>
                        {a.name}
                      </Link>
                      <span className={s.badge}>{a.touchpoints}</span>
                    </span>
                    <span className={s.actSub}>{a.sub}</span>
                  </div>
                  <span className={s.urgency} style={{ background: u.bg, color: u.fg }}>
                    <span className={s.urgDot} style={{ background: u.dot }} />
                    {a.done ? "Handled" : a.urgency}
                  </span>
                </div>
                <div className={s.issues}>
                  {a.issues.map((is) => (
                    <div key={is.text} className={s.issue}>
                      <span className={s.dot} style={{ background: is.dot }} />
                      <span>{is.text}</span>
                    </div>
                  ))}
                </div>
                <div className={s.suggest}>
                  <span className={s.suggestLabel}>
                    <i className="ph-bold ph-lightbulb" style={{ fontSize: 13 }} />
                    Coach suggests · {a.due}
                  </span>
                  <span className={s.suggestText}>{a.action}</span>
                </div>
              </div>
              <div className={s.actFoot}>
                <span className={s.pattern}>{a.pattern}</span>
                <Link href={a.href} className={`${s.btn} ${s.btnPush}`}>
                  <i className="ph ph-arrow-square-out" style={{ fontSize: 13 }} />
                  Open deal
                </Link>
                <button
                  type="button"
                  onClick={() => onToggle(a.id)}
                  aria-pressed={a.done}
                  className={`${s.btn} ${a.done ? s.btnDone : ""}`}
                >
                  <i className={a.done ? "ph-bold ph-check" : "ph ph-check-circle"} style={{ fontSize: 13 }} />
                  {a.done ? "Handled" : "Mark handled"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
      {view.actNow.length === 0 && <div className={s.empty}>No open deals need action for this rep.</div>}
    </section>
  );
}
