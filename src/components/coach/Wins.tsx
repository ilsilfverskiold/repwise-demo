// "Why deals were won": one card per won deal, with the move to repeat and the open deals it applies to.
import Link from "next/link";
import { GOOD, type CoachView } from "./coach-view";
import { Head, Quote } from "./sections";
import s from "./coach.module.css";
import w from "./wins.module.css";

export function Wins({ view }: { view: CoachView }) {
  const { note, items } = view.wins;
  if (!items.length) return null;
  return (
    <section id="wins" className={s.section}>
      <Head
        title="Why deals were won"
        sub="What worked in each won deal, from its calls, meetings and emails, and the open deals where the same move applies"
      />
      {note && <p className={w.note}>{note}</p>}
      <div className={w.grid}>
        {items.map((it) => (
          <article key={it.id} className={`${s.card} ${w.win}`}>
            <div className={w.head}>
              <span className={w.who}>
                <Link href={it.href} className={`${w.name} ${s.dealLink}`}>
                  {it.name}
                </Link>
                <span className={`${s.small} ${s.ellipsis}`}>{it.company}</span>
              </span>
              <span className={`${w.value} ${s.num}`}>{it.value}</span>
            </div>
            <div className={w.pattern}>
              <i className="ph ph-check-circle" style={{ color: GOOD }} />
              <span>{it.pattern}</span>
            </div>
            <span className={s.desc}>{it.story}</span>
            <div className={w.facts}>
              {it.facts.map((f) => (
                <div key={f.label} className={s.figure}>
                  <span className={s.figureValue}>{f.value}</span>
                  <span className={s.figureLabel}>{f.label}</span>
                </div>
              ))}
            </div>
            {it.evidence && <Quote evidence={it.evidence} />}
            <div className={w.move}>
              <span className={s.kicker} style={{ color: "var(--color-accent-700)" }}>
                Move to repeat
              </span>
              <span className={s.blockText}>{it.move}</span>
              {it.avoided && <span className={s.small}>The opposite of: {it.avoided}</span>}
            </div>
            <div className={w.repeat}>
              <span className={s.small}>{it.repeatOn.length ? "Open deals where it applies now" : "No open deals in scope show the opposite mistake"}</span>
              {!!it.repeatOn.length && (
                <div className={s.dealChips}>
                  {it.repeatOn.map((o) => (
                    <Link key={o.key} href={o.href} className={s.dealChip}>
                      <span className={s.chipDot} style={{ background: o.dot }} />
                      {o.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <span className={`${s.small} ${w.rep}`}>Sales rep: {it.rep}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
