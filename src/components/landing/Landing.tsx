"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { LandingData } from "@/lib/landing";
import { HERO, NAV_LINKS, TONE } from "./landing-content";
import { DataPrivacy, Faq, HowItWorks, Preview, Pricing, Product, Sources, Start, Trust } from "./landing-sections";
import s from "./landing.module.css";

export default function Landing({ data }: { data: LandingData }) {
  const [menu, setMenu] = useState(false);
  return (
    <div className={s.page}>
      <nav className={s.nav}>
        <div className={s.navInner}>
          <a href="#top" className={s.logo}>
            <span className={s.logoMark}>
              <i className="ph-bold ph-arrows-clockwise" />
            </span>
            Repwise
          </a>
          <div className={s.navLinks}>
            {NAV_LINKS.map(([href, label]) => (
              <a key={href} href={href} className={s.navLink}>
                {label}
              </a>
            ))}
            <Link href="/coach" className={s.navLink}>
              Sign in
            </Link>
            <a href="#start" className={s.navCta}>
              Book a pilot
            </a>
          </div>
          <button type="button" className={s.menuBtn} aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
            <i className={menu ? "ph ph-x" : "ph ph-list"} />
          </button>
        </div>
        <div className={`${s.menu} ${menu ? s.menuOpen : ""}`}>
          {NAV_LINKS.map(([href, label]) => (
            <a key={href} href={href} className={s.menuLink} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
          <Link href="/coach" className={s.menuLink}>
            Sign in
          </Link>
          <a href="#start" className={s.menuCta} onClick={() => setMenu(false)}>
            Book a pilot
          </a>
        </div>
      </nav>

      <div id="top" className={s.wrap}>
        <section className={s.hero}>
          <div className={s.heroCopy}>
            <span className={s.tag}>
              <span className={s.tagNew}>New</span>Follow-up recovery for B2B sales teams
            </span>
            <h1 className={s.h1}>
              <span>Find the deals that went quiet.</span>
              <span className={s.h1Accent}>Get them moving again.</span>
            </h1>
            <p className={s.heroText}>
              Repwise reads your CRM, customer emails and call and meeting transcripts, and surfaces deals that have gone
              quiet or are repeating a mistake that cost an earlier one. Every item shows the record or the quote behind it,
              with a suggested action your team reviews before anything changes.
            </p>
            <div className={s.ctas}>
              <a href="#start" className={s.btnPrimary}>
                Start a 60-day pilot
                <i className="ph-bold ph-arrow-right" style={{ fontSize: 14 }} />
              </a>
              <Link href="/coach" className={s.btnSecondary}>
                See the deal coach
              </Link>
            </div>
            <span className={s.assure}>
              <i className="ph ph-shield-check" />
              Read-only access. No rep rankings. Nothing changes in your CRM without approval.
            </span>
          </div>
          <HeroDemo data={data} />
        </section>
      </div>

      <HowItWorks />
      <Product data={data} />
      <DataPrivacy />
      <Sources />
      <Trust />
      <Preview />
      <Pricing />
      <Faq />
      <Start />

      <footer className={s.footer}>
        <span className={s.footerBrand}>Repwise</span>
        <span>Stockholm</span>
        <span>EU data residency</span>
        <span>GDPR and DPA available</span>
        <Link href="/coach">Sign in</Link>
      </footer>
    </div>
  );
}

function HeroDemo({ data }: { data: LandingData }) {
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setStep((st) => (st + 1) % HERO.length), 2600);
    return () => clearInterval(t);
  }, [auto]);

  const maxGap = Math.max(1, ...data.gaps.map((g) => g.n));

  return (
    <div className={s.demo}>
      <div className={s.demoGlow} />
      <div className={s.demoCard}>
        <div className={s.demoBar}>
          <i className="ph-bold ph-arrows-clockwise" style={{ fontSize: 15, color: "var(--color-accent-600)" }} />
          <span className={s.demoBarTitle}>repwise · {data.team}</span>
          <span className={s.live}>
            <span className={s.liveDot} />
            Checking follow-ups
          </span>
        </div>
        <div className={s.demoBody}>
          <div className={s.steps}>
            {HERO.map(([label, icon], i) => {
              const active = i === step;
              const done = i < step;
              return (
                <button
                  key={label}
                  type="button"
                  aria-current={active ? "step" : undefined}
                  onClick={() => {
                    setStep(i);
                    setAuto(false);
                  }}
                  className={`${s.step} ${active ? s.stepActive : ""} ${done ? s.stepDone : ""}`}
                >
                  <span className={s.stepDot}>
                    {done ? <i className="ph-bold ph-check" style={{ fontSize: 11 }} /> : active ? <i className={icon} style={{ fontSize: 11 }} /> : i + 1}
                  </span>
                  <span className={s.stepLabel}>{label}</span>
                </button>
              );
            })}
          </div>
          <div className={s.panel} aria-live="polite">
            <span className={s.panelTitle}>{HERO[step][2]}</span>
            {step === 0 && (
              <div className={s.objects}>
                {data.objects.map((o) => (
                  <div key={o.title} className={s.object}>
                    <span className={s.objectIcon}>
                      <i className={o.icon} />
                    </span>
                    <span className={s.twoLine}>
                      <span className={s.lineA}>{o.title}</span>
                      <span className={s.lineB}>{o.meta}</span>
                    </span>
                    <span className={s.strong}>{o.n}</span>
                  </div>
                ))}
              </div>
            )}
            {step === 1 && (
              <div>
                {data.nextChecks.map((nc) => (
                  <div key={nc.name} className={s.check}>
                    <span className={s.twoLine}>
                      <span className={s.lineA} style={{ fontWeight: 500 }}>
                        {nc.name}
                      </span>
                      <span className={s.lineB}>{nc.sub}</span>
                    </span>
                    <span className={s.state}>
                      <span className={s.dot} style={{ background: TONE[nc.tone] }} />
                      {nc.state}
                    </span>
                  </div>
                ))}
              </div>
            )}
            {step === 2 && (
              <div className={s.gaps}>
                {data.gaps.map((g) => (
                  <div key={g.label} className={s.gap}>
                    <span>{g.label}</span>
                    <div className={s.gapTrack}>
                      <div className={s.gapFill} style={{ width: `${Math.round((g.n / maxGap) * 100)}%` }} />
                    </div>
                    <span className={s.strong} style={{ textAlign: "right" }}>
                      {g.n}
                    </span>
                  </div>
                ))}
              </div>
            )}
            {step === 3 && data.evidence && (
              <div className={s.gaps}>
                <span className={s.evTitle}>{data.evidence.title}</span>
                <div className={s.evGrid}>
                  {data.evidence.rows.map((r) => (
                    <span key={r.label} style={{ display: "contents" }}>
                      <span className={s.evLabel}>{r.label}</span>
                      <span className={r.mono ? s.mono : undefined} style={{ fontWeight: r.label === "Source" ? 500 : undefined, color: r.tone === "warn" ? "var(--warn-text)" : r.tone === "bad" ? "var(--bad-text)" : undefined }}>
                        {r.value}
                      </span>
                    </span>
                  ))}
                </div>
                <span className={s.fine}>The flag is a prompt to check, not proof that nobody followed up.</span>
              </div>
            )}
            {step === 4 && (
              <div className={s.gaps}>
                <div className={s.suggest}>
                  <span className={s.suggestLabel}>Suggested action</span>
                  <span style={{ fontSize: 13, lineHeight: 1.5 }}>{data.action}</span>
                </div>
                <div className={s.actions}>
                  <span className={s.actionDark}>
                    <i className="ph-bold ph-plus" style={{ fontSize: 12 }} />
                    Propose CRM task
                  </span>
                  <span className={s.actionLight}>Already handled</span>
                  <span className={s.actionLight}>Snooze</span>
                </div>
                <span className={s.lineB}>The task is created in the CRM only after approval.</span>
              </div>
            )}
          </div>
        </div>
        <div className={s.progress}>
          <div className={s.progressFill} style={{ width: `${((step + 1) / HERO.length) * 100}%` }} />
        </div>
      </div>
    </div>
  );
}
