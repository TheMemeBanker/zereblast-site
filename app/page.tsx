"use client";

import { useMemo, useState } from "react";
import { Bolt, Mark, Star, Wordmark } from "@/components/Brand";
import { LevelPill, PlayerCard, Quests, TrophyCase } from "@/components/Progression";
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

const NAV = [
  ["#quests", "QUESTS"],
  ["#pass", "PASS"],
  ["#card", "CARD"],
  ["#trophies", "TROPHIES"],
  ["#how", "GUIDE"],
  ["#vault", "VAULT"],
] as const;

function SecHead({ ribbon, title, fill = "var(--gold)", lede, right }: { ribbon: string; title: string; fill?: string; lede?: string; right?: React.ReactNode }) {
  return (
    <div className="sec-head">
      <div style={{ maxWidth: 680 }}>
        <span className="ribbon">{ribbon}</span>
        <h2 className="sticker" style={{ ["--fill" as string]: fill }}>{title}</h2>
        {lede && <p className="lede" style={{ margin: "14px 0 0" }}>{lede}</p>}
      </div>
      {right}
    </div>
  );
}

function HeroStats() {
  const p = useProgress();
  const played = (p?.plays ?? 0) > 0;
  const n = (v: number) => v.toLocaleString("en-US");
  const tiles = [
    { k: "HI-SCORE", v: played ? n(p!.best) : "—", bg: "var(--gold)" },
    { k: "LEVEL", v: `${p?.level ?? 1} · ${p?.rank ?? "ROOKIE"}`, bg: "var(--grape)", fg: "#fff" },
    { k: "STREAK", v: played ? `${p!.streak} DAY${p!.streak === 1 ? "" : "S"}` : "—", bg: "var(--tomato)", fg: "#fff" },
    { k: "ENTITIES DOWN", v: played ? n(p!.totals.bosses) : "—", bg: "var(--mint)" },
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: 14 }} aria-label="Your records in this browser">
      {tiles.map((t, i) => (
        <div key={t.k} className="card" style={{ padding: "14px 16px", background: t.bg, color: t.fg ?? "var(--ink)", transform: `rotate(${[-1.2, 0.8, -0.6, 1][i]}deg)` }}>
          <div style={{ fontWeight: 700, fontSize: 12, letterSpacing: ".12em", opacity: 0.85 }}>{t.k}</div>
          <div className="display" style={{ fontSize: "clamp(22px, 2.6vw, 30px)", marginTop: 4 }}>{t.v}</div>
        </div>
      ))}
    </div>
  );
}

function HeroArt({ onPlay }: { onPlay: () => void }) {
  return (
    <div className="podium" style={{ justifySelf: "center" }}>
      <div className="podium-glow" aria-hidden="true" />
      <div className="podium-disc" aria-hidden="true" />
      <button type="button" onClick={onPlay} aria-label="Play ZEREBLAST" className="portal" style={{ position: "relative", zIndex: 2 }}>
        <span className="portal-rays" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/char-trimmed.png" alt="The ZEREBLAST pilot" width={210} height={270} className="portal-hero" />
      </button>
      {/* floating loot */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/coin-trimmed.png" alt="" aria-hidden="true" className="bob-2" width={64} height={64} style={{ position: "absolute", left: "4%", top: "18%", width: "clamp(44px, 6vw, 64px)", height: "auto", imageRendering: "pixelated", ["--r" as string]: "-12deg" }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/coin-trimmed.png" alt="" aria-hidden="true" className="bob-3" width={44} height={44} style={{ position: "absolute", right: "10%", top: "8%", width: "clamp(32px, 4vw, 44px)", height: "auto", imageRendering: "pixelated", ["--r" as string]: "10deg" }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/powerup-trimmed.png" alt="" aria-hidden="true" className="bob-3" width={56} height={78} style={{ position: "absolute", right: "2%", top: "44%", width: "clamp(40px, 5vw, 56px)", height: "auto", imageRendering: "pixelated", ["--r" as string]: "8deg" }} />
      <div className="bob-2" style={{ position: "absolute", left: "8%", bottom: "26%", padding: 8, borderRadius: 14, background: "#140636", border: "3px solid var(--ink)", boxShadow: "0 4px 0 var(--ink)", ["--r" as string]: "-6deg" }} aria-hidden="true">
        <EntityMark size={40} />
      </div>
      {/* speech bubble */}
      <div style={{ position: "absolute", top: "2%", left: "30%", zIndex: 3, padding: "8px 14px", background: "var(--paper)", border: "3px solid var(--ink)", borderRadius: 16, boxShadow: "0 4px 0 var(--ink)", fontFamily: "var(--font-lilita)", fontSize: 18, transform: "rotate(-4deg)" }} aria-hidden="true">
        TAP ME TO PLAY!
        <span style={{ position: "absolute", left: 28, bottom: -12, width: 18, height: 18, background: "var(--paper)", borderRight: "3px solid var(--ink)", borderBottom: "3px solid var(--ink)", transform: "rotate(45deg)" }} />
      </div>
    </div>
  );
}

export default function Home() {
  const [gameOpen, setGameOpen] = useState(false);
  const start = () => setGameOpen(true);
  // the art is static: pin its element so game/progress state never re-renders it
  const art = useMemo(() => <HeroArt onPlay={() => setGameOpen(true)} />, []);

  return (
    <main>
      {/* ---------------------------------------------------------- header */}
      <header style={{ position: "sticky", top: 0, zIndex: 40, background: "rgba(255, 244, 214, 0.86)", backdropFilter: "blur(10px)", borderBottom: "3px solid var(--ink)" }}>
        <div className="wrap" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: "10px 0" }}>
          <a href="#top" style={{ display: "inline-flex", alignItems: "center", gap: 10, textDecoration: "none" }} aria-label="ZEREBLAST home">
            <Mark size={42} className="wiggle" />
            <Wordmark size={26} className="hide-sm" />
          </a>
          <nav className="nav hide-md" aria-label="Sections">
            {NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {CA && <a href="#token" className="chip chip-pink" style={{ textDecoration: "none", padding: "9px 12px", fontSize: 13, boxShadow: "0 3px 0 var(--ink)" }} aria-label="$ZEREBLAST token">$ZEREBLAST</a>}
            <LevelPill />
            <button type="button" className="btn btn-gold btn-sm hide-sm" onClick={start}>PLAY</button>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------------ hero */}
      <section id="top" style={{ position: "relative", overflow: "hidden", borderBottom: "3px solid var(--ink)", background: "radial-gradient(900px 600px at 75% 40%, #fff7dc, transparent 70%)" }}>
        <div className="rays" style={{ left: "72%" }} aria-hidden="true" />
        <div className="wrap" style={{ position: "relative", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 330px), 1fr))", gap: "clamp(20px, 4vw, 56px)", alignItems: "center", padding: "clamp(36px, 6vw, 80px) 0 clamp(36px, 5vw, 64px)" }}>
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
              <span className="chip chip-ink"><Star size={14} /> SEASON 01 · THE GLITCH WAR</span>
              <span className="chip chip-mint">FREE TO PLAY</span>
            </div>
            <h1 style={{ margin: "22px 0 0", fontSize: "clamp(56px, 9.4vw, 118px)", fontWeight: 400 }}>
              <span className="sticker" style={{ display: "block", ["--fill" as string]: "var(--gold)", transform: "rotate(-3deg)", transformOrigin: "left" }}>BLAST.</span>
              <span className="sticker" style={{ display: "block", ["--fill" as string]: "var(--pink)", transform: "rotate(1.5deg)", transformOrigin: "left", marginTop: "0.04em" }}>LOOT.</span>
              <span className="sticker" style={{ display: "block", ["--fill" as string]: "var(--mint)", transform: "rotate(-1.5deg)", transformOrigin: "left", marginTop: "0.04em" }}>LEVEL UP.</span>
            </h1>
            <p className="lede" style={{ maxWidth: 540, margin: "26px 0 0" }}>
              A pocket arcade that pays you back in progress. Blast the glitch, take down the Entity, open a free chest every day, clear quests and climb the Season 01 Blast Pass for new blasters, titles and card frames.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 28 }}>
              <button type="button" className="btn btn-gold btn-xl btn-shine" onClick={start}>
                <Bolt size={26} color="var(--pink)" /> PLAY NOW
              </button>
              <a className="btn btn-xl" href="#drop" style={{ fontSize: "clamp(18px, 2vw, 22px)" }}>DAILY CHEST</a>
            </div>
            <div style={{ fontWeight: 700, fontSize: 13, letterSpacing: ".1em", color: "var(--muted)", marginTop: 16 }}>
              KEYBOARD OR TOUCH · NO ACCOUNT · NO DOWNLOAD
            </div>
            {CA && (
              <div style={{ marginTop: 18, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
                <CaChip />
                <a href={PUMP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-pink">BUY $ZEREBLAST</a>
              </div>
            )}
          </div>
          {art}
        </div>
        <div className="wrap" style={{ position: "relative", paddingBottom: "clamp(36px, 5vw, 56px)" }}>
          <HeroStats />
        </div>
      </section>

      {/* ------------------------------------------- token (one source: components/ca.ts) */}
      {CA && (
        <section className="section section-sky" style={{ borderTop: 0 }}>
          <div className="wrap">
            <SecHead ribbon="00 · THE COIN" title="$ZEREBLAST" fill="var(--pink)" lede="The coin behind the arcade, live on Solana." />
            <TokenPanel />
          </div>
        </section>
      )}

      {/* ----------------------------------------------- daily drop + quests */}
      <section className="section" id="quests">
        <div className="wrap">
          <SecHead ribbon="01 · EVERY DAY" title="DAILY LOOT" fill="var(--gold)" lede="A free chest and three fresh quests every day. Everything resets at 00:00 UTC." />
          <div id="drop" style={{ scrollMarginTop: 90 }}>
            <DailyDrop />
          </div>
          <div style={{ marginTop: 26 }}>
            <Quests />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------- blast pass */}
      <section className="section section-night" id="pass">
        <div className="stars" aria-hidden="true" />
        <div className="wrap" style={{ position: "relative" }}>
          <SecHead ribbon="02 · SEASON 01" title="BLAST PASS" fill="var(--gold)" lede="Fifteen tiers. Every level you hit unlocks something: blaster colours the game really uses, titles and card frames. No purchases, ever. Just play." />
          <BlastPass />
        </div>
      </section>

      {/* ------------------------------------------------- card + locker */}
      <section className="section" id="card">
        <div className="wrap">
          <SecHead ribbon="03 · YOU" title="MY CARD" fill="var(--sky)" lede="Your collectible player card. It lives in this browser and nowhere else." />
          <PlayerCard onPlay={start} />
        </div>
      </section>

      {/* -------------------------------------------------------- trophies */}
      <section className="section section-pink" id="trophies">
        <div className="wrap">
          <SecHead ribbon="04 · BRAGGING RIGHTS" title="TROPHY CASE" fill="var(--pink)" lede="Thirteen trophies. Earned in the game, never bought." />
          <TrophyCase />
        </div>
      </section>

      {/* ------------------------------------------------------ how to play */}
      <section className="section" id="how">
        <div className="wrap">
          <SecHead ribbon="05 · THE MANUAL" title="HOW TO PLAY" fill="var(--mint)" />
          <HowToPlay />
        </div>
      </section>

      {/* ---------------------------------------------------------- vault */}
      <section className="section section-sky" id="vault">
        <div className="wrap">
          <SecHead ribbon="06 · REWARDS" title="THE VAULT" fill="var(--grape-hi)" lede="The $ZEREBRO rewards reserve, read live from the chain." />
          <RewardsReserve />
        </div>
      </section>

      {/* ------------------------------------------------------------- CTA */}
      <section className="section section-night" style={{ borderTop: 0, overflow: "hidden" }}>
        <div className="stars" aria-hidden="true" />
        <div className="wrap" style={{ position: "relative", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 28 }}>
          <div>
            <div className="eyebrow">YOUR NEXT LEVEL IS ONE RUN AWAY</div>
            <div className="sticker" style={{ fontSize: "clamp(44px, 7vw, 88px)", marginTop: 12, ["--fill" as string]: "var(--gold)" }}>LET&apos;S BLAST.</div>
          </div>
          <button type="button" className="btn btn-gold btn-xl btn-shine pulse" onClick={start}>
            <Bolt size={26} color="var(--pink)" /> PLAY NOW
          </button>
        </div>
      </section>

      {/* ---------------------------------------------------------- footer */}
      <footer style={{ background: "var(--ink)", color: "#fff" }}>
        <div className="wrap" style={{ padding: "30px 0 34px" }}>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 18 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <Mark size={38} />
              <Wordmark size={24} />
              {PUMP_URL && (
                <a href={PUMP_URL} target="_blank" rel="noopener noreferrer" className="chip chip-pink" style={{ textDecoration: "none", marginLeft: 4 }}>$ZEREBLAST</a>
              )}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 18, fontWeight: 700, letterSpacing: ".06em" }}>
              <a href="https://x.com/0xzerebro" target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)" }}>@0XZEREBRO</a>
              <a href="https://zerebro.org/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--gold)" }}>ZEREBRO.ORG</a>
            </div>
          </div>
          <div style={{ height: 3, margin: "20px 0 14px", background: "repeating-linear-gradient(90deg, var(--gold) 0 14px, var(--pink) 14px 28px, var(--mint) 28px 42px, var(--sky) 42px 56px)", borderRadius: 3 }} aria-hidden="true" />
          <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,.6)", lineHeight: 1.7 }}>
            ZEREBLAST 2026 · Your records, XP and unlocks live in this browser only · Rewards are a plan, not a guarantee.
          </div>
        </div>
      </footer>

      {/* mobile play button */}
      <button type="button" className="btn btn-gold show-sm" onClick={start} style={{ position: "fixed", left: 16, bottom: 16, zIndex: 45, fontSize: 18, padding: "12px 20px" }} aria-label="Play ZEREBLAST">
        <Bolt size={18} color="var(--pink)" /> PLAY
      </button>

      <Toasts />
      <BlastGame open={gameOpen} onClose={() => setGameOpen(false)} />
    </main>
  );
}
