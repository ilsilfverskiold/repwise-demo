"use client";
// The landing page below the hero. Product rows come from the pipeline; everything else is the design's copy.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { LandingData, LandingRow } from "@/lib/landing";
import { BAND_STATS, DATA_COLS, FAQ, INTEGRATIONS, PHASES, PLANS, SOURCE_CARDS, STEPS, TONE, eur } from "./landing-content";
import s from "./landing.module.css";

function Intro({ eyebrow, title, text, max = 680 }: { eyebrow: string; title: string; text?: string; max?: number }) {
  return (
    <div className={s.intro} style={{ maxWidth: max }}>
      <span className={s.eyebrow}>{eyebrow}</span>
      <h2 className={s.h2}>{title}</h2>
      {text && <span className={s.introText}>{text}</span>}
    </div>
  );
}

export function HowItWorks() {
  return (
    <section id="how" className={`${s.band} ${s.bandRaised} ${s.anchor}`}>
      <div className={`${s.wrap} ${s.stack}`}>
        <Intro eyebrow="How it works" title="Live in a week. Part of the weekly pipeline review after that." max={640} />
        <div className={`${s.grid} ${s.cols260}`}>
          {STEPS.map((st) => (
            <div key={st.title} className={s.stepCard}>
              <span className={s.stepCardHead}>
                <span className={s.iconTile}>
                  <i className={st.icon} />
                </span>
                <span className={s.when}>{st.when}</span>
              </span>
              <span className={s.cardTitle}>{st.title}</span>
              <span className={s.cardCopy}>{st.copy}</span>
            </div>
          ))}
        </div>
        <div className={s.pills}>
          <a href="#sources" style={{ fontSize: 13, marginRight: 6 }}>
            Reads from your CRM, plus optional sources
          </a>
          {INTEGRATIONS.map((ig) => (
            <span key={ig} className={s.pill}>
              {ig}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Rows({ rows }: { rows: LandingRow[] }) {
  return (
    <div className={s.rows}>
      {rows.map((r) => (
        <div key={r.a} className={s.row}>
          <span className={s.dot} style={{ width: 8, height: 8, background: TONE[r.tone] }} />
          <span className={s.twoLine}>
            <span className={s.lineA}>{r.a}</span>
            <span className={s.lineB}>{r.b}</span>
          </span>
          <span className={s.rowC}>{r.c}</span>
        </div>
      ))}
    </div>
  );
}

export function Product({ data }: { data: LandingData }) {
  const cards = [
    { who: "Manager view", title: "Recovery queue", copy: "Stalled opportunities, open deals with no next step, leads without an owner and quiet customer accounts, in one list.", rows: data.recovery },
    { who: "Manager view", title: "Team workflow, not a league table", copy: "Counts and trends by pipeline stage, lead source, customer segment and age of opportunity. Owners appear only to route an account.", rows: data.workflow },
    { who: `Sales team view${data.queueOwner ? ` · ${data.queueOwner}` : ""}`, title: "My work queue", copy: "Each rep sees the accounts and leads assigned to them, the reason each was surfaced, and can mark handled, snooze, update status or propose a CRM task.", rows: data.myQueue },
    { who: "Both views", title: "Outcomes and feedback", copy: "Every flag ends as reviewed, acted on, recovered, disqualified or still unresolved. Reps mark flags useful, wrong or already handled, which exposes missing CRM data.", rows: data.outcomes },
  ];
  return (
    <section id="product" className={`${s.wrap} ${s.section} ${s.product} ${s.anchor}`}>
      <Intro eyebrow="What your team gets" title="A recovery queue for managers. A work queue for every rep." />
      <div className={`${s.grid} ${s.cols340} ${s.cols2}`}>
        {cards.map((pc) => (
          <div key={pc.title} className={s.productCard}>
            <div className={s.productHead}>
              <span className={s.who}>{pc.who}</span>
              <span className={s.cardTitle}>{pc.title}</span>
              <span className={s.cardCopy} style={{ lineHeight: 1.55 }}>
                {pc.copy}
              </span>
            </div>
            <Rows rows={pc.rows} />
          </div>
        ))}
      </div>
    </section>
  );
}

export function DataPrivacy() {
  return (
    <section id="data" className={`${s.band} ${s.raised}`}>
      <div className={`${s.wrap} ${s.stack}`}>
        <Intro
          eyebrow="Data and privacy"
          title="CRM data first. Built to find follow-up gaps, not to monitor people."
          text="Repwise starts with scoped, read-only access to the CRM fields it needs. The purpose is narrow and written into the contract: find customer follow-up gaps so the right person can act."
          max={720}
        />
        <div className={`${s.grid} ${s.cols340}`}>
          {DATA_COLS.map((dc) => (
            <div key={dc.title} className={`${s.dataCol} ${dc.dark ? s.dataColDark : ""}`}>
              <span className={s.dataColTitle}>
                <span className={s.dataColIcon}>
                  <i className={dc.icon} />
                </span>
                {dc.title}
              </span>
              {dc.items.map((di) => (
                <span key={di} className={s.dataItem}>
                  <i className={dc.mark} />
                  <span>{di}</span>
                </span>
              ))}
              <div className={s.chips}>
                {dc.tools.map((t) => (
                  <span key={t} className={`${s.chipPill} ${s.dataChip}`}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Sources() {
  return (
    <section id="sources" className={`${s.band} ${s.anchor}`}>
      <div className={`${s.wrap} ${s.stack} ${s.stack32}`}>
        <div className={s.sourcesHead}>
          <Intro
            eyebrow="Where the data comes from"
            title="Every flag names its source system"
            text="Repwise starts with your CRM. Other sources can be added one at a time, each with its own permission, and only the fields needed to spot a follow-up gap are read."
            max={700}
          />
          <div className={s.phases}>
            {PHASES.map((pl) => (
              <span key={pl.id} className={s.phaseItem}>
                <span className={`${s.phase} ${s[`phase_${pl.id}`]}`}>{pl.label}</span>
                {pl.note}
              </span>
            ))}
          </div>
        </div>
        <div className={`${s.grid} ${s.cols270}`}>
          {SOURCE_CARDS.map((sc) => (
            <div key={sc.what} className={`${s.source} ${sc.phase === "core" ? s.sourceCore : ""} ${sc.phase === "optin" ? s.sourceOptin : ""}`}>
              <div className={s.sourceHead}>
                <span className={s.sourceIcon}>
                  <i className={sc.icon} />
                </span>
                <span className={s.twoLine} style={{ gap: 2, flex: 1 }}>
                  <span className={s.sourceWhat}>{sc.what}</span>
                  <span className={s.sourceWhere}>{sc.where}</span>
                </span>
                <span className={`${s.phase} ${s[`phase_${sc.phase}`]}`}>{PHASES.find((p) => p.id === sc.phase)?.label}</span>
              </div>
              <span className={s.sourceUses}>
                <span style={{ color: "var(--color-neutral-600)" }}>Used for: </span>
                {sc.uses}
              </span>
              <div className={s.chips}>
                {sc.tools.map((t) => (
                  <span key={t} className={`${s.chipPill} ${s.toolChip}`}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
        <span className={s.note}>
          <i className="ph ph-info" />
          We never scrape LinkedIn. Recordings and transcripts are only added where there is a clear need, notice to employees
          and customer approval.
        </span>
      </div>
    </section>
  );
}

export function Trust() {
  return (
    <section className={s.trust}>
      <div className={`${s.wrap} ${s.stack}`}>
        <Intro eyebrow="Designed with the safeguards built in" title="Trust is part of the product, not a policy page" />
        <div className={s.trustStats}>
          {BAND_STATS.map((st) => (
            <div key={st.k} className={s.trustStat}>
              <span className={s.trustValue}>{st.v}</span>
              <span className={s.trustLabel}>{st.k}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** A scaled, non-interactive live view of /coach. */
export function Preview() {
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.8);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(Math.min(0.9, Math.max(0.3, e.contentRect.width / 1320))));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <section className={`${s.wrap} ${s.section}`}>
      <div className={s.sourcesHead}>
        <Intro eyebrow="The deal coach" title="Every finding with the deal and the evidence behind it" max={640} />
        <Link href="/coach" className={s.openLink}>
          Open the deal coach
          <i className="ph-bold ph-arrow-right" style={{ fontSize: 13 }} />
        </Link>
      </div>
      <div ref={box} className={s.preview}>
        <iframe src="/coach" title="Repwise deal coach" tabIndex={-1} loading="lazy" style={{ transform: `scale(${scale})` }} />
        <div className={s.previewFade} />
      </div>
    </section>
  );
}

export function Pricing() {
  const [annual, setAnnual] = useState(true);
  const [reps, setReps] = useState(12);
  return (
    <section id="pricing" className={`${s.wrap} ${s.section} ${s.anchor}`}>
      <div className={s.pricingHead}>
        <span className={s.eyebrow}>Pricing</span>
        <h2 className={s.h2}>Priced per rep. Managers are free.</h2>
        <span className={s.introText} style={{ maxWidth: "52ch" }}>
          Start with a paid pilot on one team. The pilot fee is credited to your first year if you continue.
        </span>
        <div className={s.billing} role="group" aria-label="Billing period">
          {[
            [true, "Yearly · save 17%"],
            [false, "Monthly"],
          ].map(([val, label]) => (
            <button
              key={String(label)}
              type="button"
              aria-pressed={annual === val}
              onClick={() => setAnnual(val as boolean)}
              className={`${s.billingBtn} ${annual === val ? s.billingOn : ""}`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className={s.plans}>
        {PLANS.map((p) => {
          let price: string;
          let unit = "";
          let note: string;
          if (p.fixed) [price, unit, note] = [eur(p.fixed), "one-off", p.note ?? ""];
          else if (p.from) [price, note] = ["Custom", `From ${eur(p.from)} a year`];
          else {
            price = eur((annual ? p.annual : p.monthly) ?? 0);
            unit = "per rep / month";
            note = annual ? `Billed yearly · ${eur(p.monthly ?? 0)} if monthly` : `Billed monthly · ${eur(p.annual ?? 0)} if yearly`;
          }
          return (
            <div key={p.id} className={`${s.plan} ${p.id === "growth" ? s.planHi : ""}`}>
              <div className={s.productHead}>
                <span className={s.planName}>
                  {p.name}
                  {p.badge && <span className={s.planBadge}>{p.badge}</span>}
                </span>
                <span className={`${s.muted} ${s.planFor}`}>{p.for}</span>
              </div>
              <div className={s.productHead} style={{ gap: 4 }}>
                <span className={s.price}>
                  <span className={s.priceValue}>{price}</span>
                  <span className={s.muted}>{unit}</span>
                </span>
                <span className={s.muted} style={{ fontSize: 13 }}>
                  {note}
                </span>
              </div>
              <a href="#start" className={s.planCta}>
                {p.cta}
              </a>
              <div className={s.productHead} style={{ gap: 10 }}>
                <span className={s.muted} style={{ fontSize: 13 }}>
                  {p.lead}
                </span>
                {p.items.map((it) => (
                  <span key={it} className={s.planItem}>
                    <i className="ph-bold ph-check" />
                    <span>{it}</span>
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      <div className={s.calc}>
        <div className={s.productHead} style={{ gap: 14 }}>
          <span style={{ fontSize: 18, fontWeight: 600 }}>What would it cost your team?</span>
          <div className={s.calcSlider}>
            <input
              type="range"
              min={5}
              max={60}
              step={1}
              value={reps}
              aria-label="Number of reps"
              onChange={(e) => setReps(Number(e.target.value))}
            />
            <span className={s.strong} style={{ fontSize: 16, minWidth: 70, textAlign: "right" }}>
              {reps} reps
            </span>
          </div>
          <span className={s.lineB} style={{ fontSize: 13 }}>
            Sales managers and team leads are not counted.
          </span>
        </div>
        <div className={s.calcCells}>
          {PLANS.filter((p) => p.annual).map((p) => {
            const per = (annual ? p.annual : p.monthly) ?? 0;
            return (
              <div key={p.id} className={s.calcCell}>
                <span className={s.lineB} style={{ fontSize: 13 }}>
                  {p.name}
                </span>
                <span className={s.priceValue} style={{ fontSize: 26, letterSpacing: "-0.02em" }}>
                  {eur(per * reps * 12)} / yr
                </span>
                <span className={s.lineB} style={{ fontSize: 12 }}>
                  {eur(per * reps)} a month for {reps} reps
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" className={`${s.wrap} ${s.section} ${s.faq} ${s.anchor}`} style={{ display: "grid" }}>
      <Intro eyebrow="FAQ" title="Common questions" />
      <div className={s.productHead} style={{ gap: 8 }}>
        {FAQ.map(([q, a], i) => (
          <div key={q} className={s.faqItem}>
            <button type="button" className={s.faqQ} aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
              {q}
              <i className={open === i ? "ph ph-minus" : "ph ph-plus"} />
            </button>
            {open === i && <p className={s.faqA}>{a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}

export function Start() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  return (
    <section id="start" className={s.start}>
      <div className={s.startCard}>
        <h3 className={s.startTitle}>Run a 60-day pilot on one sales team</h3>
        <p className={s.startText}>
          We connect your CRM read-only, agree the follow-up rules with your sales manager in week one, and report at day 60
          on what was recovered, disqualified or still unresolved. You decide on the evidence.
        </p>
        {sent ? (
          <span className={s.sent}>
            <i className="ph-bold ph-check-circle" />
            Thanks. We will email {email} within one working day.
          </span>
        ) : (
          <form
            className={s.form}
            onSubmit={(e) => {
              e.preventDefault();
              if (/\S+@\S+\.\S+/.test(email)) setSent(true);
            }}
          >
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" aria-label="Work email" />
            <button type="submit">Book a pilot call</button>
          </form>
        )}
      </div>
    </section>
  );
}
