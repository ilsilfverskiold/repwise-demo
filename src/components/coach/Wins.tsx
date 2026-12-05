// "Why deals were won": the same table as "Where deals failed", one row per won deal, opening to what worked.
import Link from "next/link";
import { GOOD, type CoachView } from "./coach-view";
import { Head, Quote } from "./sections";
import s from "./coach.module.css";
import w from "./wins.module.css";

export function Wins({ view, winOpen, onOpenWin }: { view: CoachView; winOpen: string | null; onOpenWin: (id: string | null) => void }) {
  const { note, items } = view.wins;
  if (!items.length) return null;
  return (
    <section id="wins" className={s.section}>
      <Head title="Why deals were won" sub="Each won deal, the stage where the key move happened, and the move to repeat on open deals" />
      {note && <p className={w.note}>{note}</p>}
      <div className={`${s.card} ${s.tableWrap}`}>
        <div className={s.table}>
          <div className={`${s.pmGrid} ${s.pmHead}`}>
            <span>Deal</span>
            <span>Sales rep</span>
            <span className={s.right}>Value</span>
            <span>What made it work</span>
            <span>Key move → won</span>
            <span />
          </div>
          {items.map((it) => (
            <div key={it.id} id={`win-${it.id}`} className={`${s.pmItem} ${it.open ? s.pmItemOpen : ""}`}>
              <button
                type="button"
                aria-expanded={it.open}
                onClick={() => onOpenWin(winOpen === it.id ? null : it.id)}
                className={`${s.pmGrid} ${s.pmButton}`}
              >
                <span className={s.pmWho}>
                  <span className={s.pmName}>{it.name}</span>
                  <span className={`${s.small} ${s.ellipsis}`}>{it.company}</span>
                </span>
                <span className={s.pmCell}>{it.rep}</span>
                <span className={`${s.pmCell} ${s.right} ${s.num}`}>{it.value}</span>
                <span className={s.cause}>
                  <span className={s.causeSwatch} style={{ background: GOOD }} />
                  <span className={s.ellipsis}>{it.pattern}</span>
                </span>
                <span className={s.strip}>
                  {it.strip.map((st) => (
                    <span key={st.name} title={st.title} className={s.stripSeg}>
                      <span className={s.stripBar} style={{ background: st.bg }} />
                      <span className={s.stripLabel} style={{ color: st.fg }}>
                        {st.name}
                      </span>
                    </span>
                  ))}
                </span>
                <i className={`${it.open ? "ph ph-caret-up" : "ph ph-caret-down"} ${s.chev}`} />
              </button>
              {it.open && (
                <div className={s.pmDetail}>
                  <div className={s.block}>
                    <span className={s.kicker} style={{ color: "oklch(0.45 0.09 160)" }}>
                      What made it work
                    </span>
                    <span className={s.blockText}>{it.story}</span>
                  </div>
                  <div className={s.block}>
                    <span className={s.kicker} style={{ color: "var(--color-accent-700)" }}>
                      Move to repeat
                    </span>
                    <span className={s.blockText}>{it.move}</span>
                    {it.avoided && <span className={s.small}>The opposite of: {it.avoided}</span>}
                  </div>
                  <div className={s.block}>
                    <span className={s.kicker}>Open deals where it applies</span>
                    {it.repeatOn.length ? (
                      <div className={s.dealChips}>
                        {it.repeatOn.map((o) => (
                          <Link key={o.key} href={o.href} className={s.dealChip}>
                            <span className={s.chipDot} style={{ background: o.dot }} />
                            {o.label}
                          </Link>
                        ))}
                      </div>
                    ) : (
                      <span className={s.blockText}>None in this view.</span>
                    )}
                    <span className={s.small}>{it.facts.map((f) => `${f.value} ${f.label}`).join(" · ")}</span>
                  </div>
                  {it.evidence && <Quote evidence={it.evidence} />}
                  <Link href={it.href} className={s.openDeal}>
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
          ["var(--color-neutral-300)", "Before the key move"],
          [GOOD, "Key move"],
          ["oklch(0.86 0.06 160)", "Carried through to signature"],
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
