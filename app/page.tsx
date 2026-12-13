"use client";

import { useEffect, useMemo, useState } from "react";
import { Arrow, Bolt, Mark, Wordmark } from "@/components/Brand";
import { Countdown, LevelPill, PlayerCard, Quests, TrophyCase } from "@/components/Progression";
import DailyDrop from "@/components/DailyDrop";
import BlastPass from "@/components/BlastPass";
import HowToPlay from "@/components/HowToPlay";
import RewardsReserve from "@/components/RewardsReserve";
import BlastGame from "@/components/BlastGame";
import Toasts from "@/components/Toasts";
import EntityMark from "@/components/EntityMark";
import TokenPanel, { CaChip } from "@/components/TokenPanel";
import { CA, PUMP_URL } from "@/components/ca";
import { useProgress } from "@/components/useProgress";
import { rewardById } from "@/lib/progress";

const NAV = [
  ["#matchday", "MATCH DAY"],
  ["#ladder", "LADDER"],
  ["#card", "PRO CARD"],
  ["#honors", "HONORS"],
  ["#playbook", "PLAYBOOK"],
  ["#vault", "VAULT"],
] as const;

function SecHead({ n, title, lede, right }: { n: string; title: string; lede?: string; right?: React.ReactNode }) {
  return (
    <div className="sec-head">
      <div className="sec-num" aria-hidden="true">{n}</div>
      <h2 className="display">{title}</h2>
      <div className="sec-meta">
        {lede ? <p className="lede">{lede}</p> : <span />}
        {right}
      </div>
    </div>
  );
}

/** UTC date for the broadcast bar. Client-only so SSR and first paint agree. */
function UtcDate() {
  const [d, setD] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => setD(new Date().toISOString().slice(0, 10));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="num-tab">{d ?? "----------"}</span>;
}

function HeroStats() {
  const p = useProgress();
  const played = (p?.plays ?? 0) > 0;
  const n = (v: number) => v.toLocaleString("en-US");
  const cells = [
    { k: "HI-SCORE", v: played ? n(p!.best) : "—" },
    { k: "LEVEL · RANK", v: `${p?.level ?? 1} · ${p?.rank ?? "ROOKIE"}` },
    { k: "DAY STREAK", v: played ? `${p!.streak}` : "—", c: played && p!.streak > 0 ? "var(--signal)" : undefined },
    { k: "ENTITIES DOWN", v: played ? n(p!.totals.bosses) : "—" },
  ];
  return (
    <div className="statline" aria-label="Your stat line in this browser">
      {cells.map((c) => (
        <div key={c.k}>
          <div className="k">{c.k}</div>
          <div className="v" style={c.c ? { color: c.c } : undefined}>{c.v}</div>
        </div>
      ))}
    </div>
  );
}

/** Live readouts on the monitor. Separate so progress updates never touch the art. */
function MonitorReadout() {
  const p = useProgress();
  const level = p?.level ?? 1;
  const title = rewardById(p?.equip.title)?.name ?? p?.rank ?? "ROOKIE";
  const best = (p?.plays ?? 0) > 0 ? String(p!.best).padStart(6, "0") : "------";
  return (
    <>
      <span className="bug" style={{ left: 14, top: 14, color: "#fff" }}>
        <span className="live" /> LIVE · CAM 01
      </span>
      <span className="bug" style={{ right: 14, top: 14, padding: "5px 8px", background: "rgba(10,10,11,.8)", border: "1px solid var(--line-dk-2)", color: "var(--volt)" }}>
        HI <span className="num-tab">{best}</span>
      </span>
      <div className="lower-third">
        <span className="lt-a" aria-label={`Level ${level}`}>{String(level).padStart(2, "0")}</span>
        <span className="lt-b">
          <b>{title}</b>
          <span>PILOT · YOU · SEASON 01</span>
        </span>
      </div>
    </>
  );
}

function Reticle() {
  return (
    <svg className="reticle" viewBox="0 0 200 200" aria-hidden="true">
      <g className="reticle-spin" fill="none" stroke="var(--volt)" strokeWidth={1.5} opacity={0.55}>
        <circle cx={100} cy={100} r={92} strokeDasharray="10 8" />
      </g>
      <g fill="none" stroke="var(--volt)" strokeWidth={2} opacity={0.8}>
        <circle cx={100} cy={100} r={70} opacity={0.35} />
        <path d="M100 2 v22 M100 176 v22 M2 100 h22 M176 100 h22" />
        <path d="M30 30 h16 M30 30 v16 M170 30 h-16 M170 30 v16 M30 170 h16 M30 170 v-16 M170 170 h-16 M170 170 v-16" strokeWidth={3} />
      </g>
    </svg>
  );
}

function HeroMonitor({ onPlay }: { onPlay: () => void }) {
  return (
    <button type="button" onClick={onPlay} aria-label="Play ZEREBLAST" className="monitor">
      <div className="stage">
        <div className="stage-floor" aria-hidden="true" />
        <div className="stage-sweep" aria-hidden="true" />
        <div className="scope">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/char-trimmed.png" alt="The ZEREBLAST pilot" width={210} height={270} className="pilot" />
        </div>
        <Reticle />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/coin-trimmed.png" alt="" aria-hidden="true" className="float" width={44} height={44} style={{ left: "12%", top: "30%", width: "clamp(28px, 4vw, 44px)", height: "auto", ["--r" as string]: "-10deg" }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/coin-trimmed.png" alt="" aria-hidden="true" className="float" width={30} height={30} style={{ left: "24%", top: "16%", width: "clamp(20px, 2.6vw, 30px)", height: "auto", animationDelay: "-1.2s", ["--r" as string]: "8deg" }} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/powerup-trimmed.png" alt="" aria-hidden="true" className="float" width={40} height={56} style={{ right: "16%", top: "20%", width: "clamp(26px, 3.6vw, 40px)", height: "auto", animationDelay: "-2s", ["--r" as string]: "6deg" }} />
        <span className="float" style={{ left: "8%", bottom: "30%", animationDelay: "-.6s" }} aria-hidden="true">
          <EntityMark size={42} />
        </span>
        <div className="stage-scan" aria-hidden="true" />
        <MonitorReadout />
        <span className="tap-cue" aria-hidden="true">PRESS START</span>
      </div>
    </button>
  );
}

export default function Home() {
  const [gameOpen, setGameOpen] = useState(false);
  const start = () => setGameOpen(true);
  // the monitor art is static: pin its element so game state never re-renders it
  const monitor = useMemo(() => <HeroMonitor onPlay={() => setGameOpen(true)} />, []);

  return (
    <main>
      {/* ---------------------------------------------------- broadcast bar */}
      <div className="topbar">
        <div className="wrap">
          <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
            <span className="live" /> MATCH DAY <span className="sep">/</span> <UtcDate /> <span className="hide-sm sep">/</span> <span className="hide-sm">SEASON 01 · THE GLITCH WAR</span>
          </span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
            <span className="hide-sm" style={{ color: "var(--muted-dk)" }}>RESET IN</span>
            <span style={{ color: "var(--volt)" }}><Countdown /></span>
          </span>
        </div>
      </div>

      {/* ---------------------------------------------------------- masthead */}
      <header className="masthead">
        <div className="wrap">
          <a href="#top" style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }} aria-label="ZEREBLAST home">
            <Mark size={40} />
            <Wordmark size={26} className="hide-sm" />
          </a>
          <nav className="nav hide-md" aria-label="Sections">
            {NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {CA && <a href="#token" className="tag tag-volt" style={{ textDecoration: "none", height: 42, padding: "0 12px", fontSize: 12 }} aria-label="$ZEREBLAST token">$ZEREBLAST</a>}
            <LevelPill />
            <button type="button" className="btn btn-jet btn-sm hide-sm" onClick={start} style={{ height: 42 }}>PLAY <Arrow size={14} /></button>
          </div>
        </div>
      </header>

      {/* -------------------------------------------------------------- hero */}
      <section id="top" className="hero">
        <div className="wrap hero-grid">
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <span className="tag tag-jet">SEASON 01 · THE GLITCH WAR</span>
              <span className="tag tag-volt">FREE TO PLAY</span>
            </div>
            <h1 className="display" style={{ marginTop: 24 }}>
              <span className="row">EVERY RUN</span>
              <span className="row"><span className="hl">COUNTS.</span></span>
            </h1>
            <p className="lede" style={{ maxWidth: 560, margin: "26px 0 0" }}>
              The Blast League is a pocket arcade where nothing you do is wasted. Blast the glitch, take down the Entity, claim a free supply drop every day, close contracts and climb the Season 01 ladder for blasters, titles and card frames.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 30 }}>
              <button type="button" className="btn btn-volt btn-xl btn-shine" onClick={start}>
                <Bolt size={20} color="var(--jet)" /> PLAY NOW <Arrow />
              </button>
              <a className="btn btn-ghost btn-xl" href="#drop">DAILY DROP</a>
            </div>
            <div className="mono" style={{ fontWeight: 700, fontSize: 11, letterSpacing: ".16em", color: "var(--muted)", marginTop: 18 }}>
              KEYBOARD OR TOUCH · NO ACCOUNT · NO DOWNLOAD
            </div>
            {CA && (
              <div style={{ marginTop: 18, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
                <CaChip />
                <a href={PUMP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-jet">BUY $ZEREBLAST <Arrow size={14} /></a>
              </div>
            )}
          </div>
          {monitor}
        </div>
        <div className="wrap" style={{ paddingBottom: "clamp(36px, 5vw, 56px)" }}>
          <HeroStats />
        </div>
      </section>

      {/* ------------------------------------------- token (one source: components/ca.ts) */}
      {CA && (
        <section className="section section-paper" style={{ borderTop: 0 }}>
          <div className="wrap">
            <SecHead n="00" title="$ZEREBLAST" lede="The coin behind the league, live on Solana." />
            <TokenPanel />
          </div>
        </section>
      )}

      {/* ------------------------------------------------ match day: drop + contracts */}
      <section className="section" id="matchday">
        <div className="wrap">
          <SecHead n="01" title="MATCH DAY" lede="A free supply drop and three fresh contracts every day. Everything resets at 00:00 UTC." />
          <div id="drop" style={{ scrollMarginTop: 100 }}>
            <DailyDrop />
          </div>
          <div style={{ marginTop: 26 }}>
            <Quests />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- ladder */}
      <section className="section section-jet" id="ladder">
        <div className="wrap">
          <SecHead n="02" title="THE LADDER" lede="Fifteen rungs for Season 01. Every level you hit unlocks something: blaster colours the game really uses, titles and card frames. No purchases, ever." />
          <BlastPass />
        </div>
      </section>

      {/* ------------------------------------------------------ pro card + loadout */}
      <section className="section" id="card">
        <div className="wrap">
          <SecHead n="03" title="PRO CARD" lede="Your collectible player card and loadout. They live in this browser and nowhere else." />
          <PlayerCard onPlay={start} />
        </div>
      </section>

      {/* ------------------------------------------------------------- honors */}
      <section className="section section-paper" id="honors">
        <div className="wrap">
          <SecHead n="04" title="HONORS" lede="Thirteen honors. Earned in the game, never bought." />
          <TrophyCase />
        </div>
      </section>

      {/* ----------------------------------------------------------- playbook */}
      <section className="section" id="playbook">
        <div className="wrap">
          <SecHead n="05" title="PLAYBOOK" lede="Everything you need for your first run, and everything that's trying to end it." />
          <HowToPlay />
        </div>
      </section>

      {/* -------------------------------------------------------------- vault */}
      <section className="section section-paper" id="vault">
        <div className="wrap">
          <SecHead n="06" title="THE VAULT" lede="The $ZEREBRO rewards reserve, read live from the chain." />
          <RewardsReserve />
        </div>
      </section>

      {/* ---------------------------------------------------------------- CTA */}
      <section className="section section-volt" style={{ overflow: "hidden", borderTop: "2px solid var(--jet)" }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 28 }}>
          <div>
            <div className="mono" style={{ fontWeight: 700, fontSize: 12, letterSpacing: ".16em" }}>YOUR NEXT LEVEL IS ONE RUN AWAY</div>
            <div className="display" style={{ fontSize: "clamp(64px, 11vw, 150px)", marginTop: 10 }}>YOU&apos;RE UP.</div>
          </div>
          <button type="button" className="btn btn-jet btn-xl btn-shine pulse" onClick={start}>
            <Bolt size={20} /> PLAY NOW <Arrow />
          </button>
        </div>
      </section>

      {/* ------------------------------------------------------------- footer */}
      <footer className="on-dark" style={{ background: "var(--jet)", color: "#fff" }}>
        <div className="wrap" style={{ padding: "34px 0 36px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
              <Mark size={38} />
              <Wordmark size={26} tone="dark" />
              {PUMP_URL && (
                <a href={PUMP_URL} target="_blank" rel="noopener noreferrer" className="tag tag-volt" style={{ textDecoration: "none", marginLeft: 4 }}>$ZEREBLAST</a>
              )}
            </div>
            <div className="mono" style={{ display: "flex", flexWrap: "wrap", gap: 20, fontWeight: 700, fontSize: 13, letterSpacing: ".1em" }}>
              <a href="https://x.com/0xzerebro" target="_blank" rel="noopener noreferrer" style={{ color: "var(--volt)", textDecoration: "none" }}>@0XZEREBRO ↗</a>
              <a href="https://zerebro.org/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--volt)", textDecoration: "none" }}>ZEREBRO.ORG ↗</a>
            </div>
          </div>
          <div style={{ height: 1, margin: "24px 0 16px", background: "var(--line-dk)" }} aria-hidden="true" />
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 10, fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,.55)", lineHeight: 1.7 }}>
            <span>ZEREBLAST 2026 · The Blast League · Your records, XP and unlocks live in this browser only.</span>
            <span>Rewards are a plan, not a guarantee.</span>
          </div>
        </div>
      </footer>

      {/* mobile play button */}
      <button type="button" className="btn btn-volt show-sm" onClick={start} style={{ position: "fixed", left: 16, bottom: 16, zIndex: 45, fontSize: 15, padding: "14px 20px", boxShadow: "none" }} aria-label="Play ZEREBLAST">
        <Bolt size={16} color="var(--jet)" /> PLAY
      </button>

      <Toasts />
      <BlastGame open={gameOpen} onClose={() => setGameOpen(false)} />
    </main>
  );
}
