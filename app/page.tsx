"use client";

import { useEffect, useState } from "react";
import { Bolt, Mark, Wordmark } from "@/components/Brand";
import Unit from "@/components/Unit";
import { Badges, Missions, PlayerCard, PlayerChip } from "@/components/Progression";
import HowToPlay from "@/components/HowToPlay";
import RewardsReserve from "@/components/RewardsReserve";
import BlastGame from "@/components/BlastGame";
import TokenPanel, { CaChip } from "@/components/TokenPanel";
import { CA, PUMP_URL } from "@/components/ca";
import { useProgress } from "@/components/useProgress";
import { pad } from "@/lib/progress";

const WRAP: React.CSSProperties = { width: "min(1120px, 100% - 32px)", margin: "0 auto" };

const NAV = [
  ["#player", "CARD"],
  ["#missions", "MISSIONS"],
  ["#badges", "BADGES"],
  ["#how", "HOW TO PLAY"],
  ["#rewards", "REWARDS"],
] as const;

function ModuleTitle({ n, title, note, status = "READY" }: { n: string; title: string; note?: string; status?: string }) {
  return (
    <div className="section-title" style={{ justifyContent: "space-between" }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 14, flexWrap: "wrap" }}>
        <span className="num">{n}</span>
        <h2>{title}</h2>
        {note && <span className="eyebrow">{note}</span>}
      </div>
      <span className="hud hide-sm" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 7, letterSpacing: ".18em", color: "var(--muted)" }}>
        <span className="led" aria-hidden="true" /> {status}
      </span>
    </div>
  );
}

function Statline() {
  const p = useProgress();
  const played = (p?.plays ?? 0) > 0;
  const n = (v: number) => v.toLocaleString("en-US");
  return (
    <div className="ribbon hud" style={{ fontSize: 7, letterSpacing: ".16em", color: "var(--muted)", marginTop: 26 }} aria-label="Your records in this browser">
      <div>HI-SCORE<b style={{ color: "var(--amber)" }}>{played ? pad(p!.best) : "------"}</b></div>
      <div>RANK<b style={{ color: "var(--violet-hi)" }}>{p?.rank ?? "ROOKIE"} · LV {p?.level ?? 1}</b></div>
      <div>STREAK<b>{played ? `${p!.streak}D` : "-"}</b></div>
      <div>ENTITIES DOWN<b style={{ color: "var(--signal)" }}>{played ? n(p!.totals.bosses) : "-"}</b></div>
    </div>
  );
}

function Clock() {
  const [t, setT] = useState("--:--:--");
  useEffect(() => {
    const tick = () => setT(new Date().toISOString().slice(11, 19));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return <span className="num-tab">{t}</span>;
}

export default function Home() {
  const [gameOpen, setGameOpen] = useState(false);
  const start = () => setGameOpen(true);

  return (
    <main>
      {/* ---------------------------------------------------------- header */}
      <header style={{ borderBottom: "1px solid var(--line)", background: "rgba(6, 7, 11, 0.7)", backdropFilter: "blur(8px)", position: "sticky", top: 0, zIndex: 30 }}>
        <div style={{ ...WRAP, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "14px 0" }}>
          <a href="#top" style={{ display: "inline-flex", alignItems: "center", gap: 12, textDecoration: "none" }} aria-label="ZEREBLAST home">
            <Mark size={34} />
            <Wordmark className="hide-sm" height={18} />
          </a>
          <nav className="nav hide-sm" aria-label="Sections">
            {NAV.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {CA && <a href="#token" className="tag tag-signal" style={{ textDecoration: "none", padding: "10px 10px", fontSize: 8 }} aria-label="$ZEREBLAST token">$ZEREBLAST</a>}
            <PlayerChip />
            <button type="button" className="btn btn-primary btn-sm hide-sm" onClick={start}>PRESS START</button>
          </div>
        </div>
      </header>

      {/* ------------------------------------------------------------ hero */}
      <section id="top" style={{ ...WRAP, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "clamp(28px, 5vw, 64px)", alignItems: "center", padding: "clamp(32px, 6vw, 80px) 0 clamp(40px, 6vw, 80px)" }}>
        <div>
          <div className="hud" style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center", fontSize: 7, letterSpacing: ".2em", color: "var(--muted)" }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--signal)" }}><span className="led" aria-hidden="true" /> SYS.ZB-03 ONLINE</span>
            <span><Clock /> UTC</span>
            <span className="hide-sm">CARTRIDGE 01 · FIXED SHOOTER · FREE PLAY</span>
          </div>
          <h1 className="display" style={{ fontSize: "clamp(42px, 7.6vw, 96px)", margin: "22px 0 0", lineHeight: 0.98 }}>
            <span style={{ display: "block" }}>BLAST</span>
            <span style={{ display: "block" }}>THE</span>
            <span className="glitch" data-text="GLITCH." style={{ display: "block" }}>GLITCH.</span>
          </h1>
          <p style={{ fontSize: "clamp(15px, 1.5vw, 18px)", lineHeight: 1.6, maxWidth: 520, margin: "22px 0 0", color: "var(--bone-2)" }}>
            A pocket arcade with a pulse. Three lives, endless waves, the Entity every fourth. Every point is XP: clear the day&apos;s missions, unlock badges, climb from ROOKIE to LEGEND. Your record lives in this browser and nowhere else.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 28 }}>
            <button type="button" className="btn btn-primary" onClick={start}>
              <Bolt size={12} color="var(--void)" /> PRESS START
            </button>
            <a className="btn" href="#missions">TODAY&apos;S MISSIONS</a>
          </div>
          <div className="hud" style={{ fontSize: 7, letterSpacing: ".18em", color: "var(--muted)", marginTop: 20 }}>
            KEYBOARD OR TOUCH · NO ACCOUNT · NO DOWNLOAD
          </div>
          {CA && (
            <div style={{ marginTop: 18, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
              <CaChip />
              <a href={PUMP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-primary">BUY $ZEREBLAST</a>
            </div>
          )}
          <Statline />
        </div>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Unit onStart={start} />
        </div>
      </section>

      {/* ------------------------------------------------------------ token (module 00; one source: components/ca.ts) */}
      {CA && (
        <section className="section alt">
          <div style={WRAP}>
            <ModuleTitle n="00" title="$ZEREBLAST" note="THE COIN BEHIND THE UNIT" status="LIVE" />
            <TokenPanel />
          </div>
        </section>
      )}

      {/* ----------------------------------------------------- player card */}
      <section className="section" id="player">
        <div style={WRAP}>
          <ModuleTitle n="01" title="YOUR CARD" note="THIS BROWSER ONLY" />
          <PlayerCard />
        </div>
      </section>

      {/* --------------------------------------------------------- missions */}
      <section className="section alt" id="missions">
        <div style={WRAP}>
          <ModuleTitle n="02" title="DAILY MISSIONS" note="THREE A DAY · RESET AT 00:00 UTC" status="ROTATING" />
          <Missions />
        </div>
      </section>

      {/* ----------------------------------------------------------- badges */}
      <section className="section" id="badges">
        <div style={WRAP}>
          <ModuleTitle n="03" title="BADGES" note="EARNED, NEVER BOUGHT" />
          <Badges />
        </div>
      </section>

      {/* ------------------------------------------------------ how to play */}
      <section className="section alt" id="how">
        <div style={WRAP}>
          <ModuleTitle n="04" title="HOW TO PLAY" status="MANUAL" />
          <HowToPlay />
        </div>
      </section>

      {/* ---------------------------------------------------------- rewards */}
      <section className="section" id="rewards">
        <div style={WRAP}>
          <ModuleTitle n="05" title="REWARDS" note="READ FROM CHAIN ON EVERY LOAD" status="LIVE" />
          <RewardsReserve />
        </div>
      </section>

      {/* ------------------------------------------------------------- CTA */}
      <section className="section" style={{ background: "var(--void-2)", borderBottom: "1px solid var(--line)" }}>
        <div style={{ ...WRAP, display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
          <div>
            <div className="eyebrow" style={{ color: "var(--signal)" }}>READY?</div>
            <div className="display" style={{ fontSize: "clamp(26px, 4.4vw, 48px)", marginTop: 10 }}>BOOT THE UNIT.</div>
          </div>
          <button type="button" className="btn btn-primary" onClick={start}>
            <Bolt size={12} color="var(--void)" /> PRESS START
          </button>
        </div>
      </section>

      {/* ---------------------------------------------------------- footer */}
      <footer style={{ ...WRAP, padding: "26px 0 40px" }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <Mark size={26} />
            <Wordmark height={14} />
            {PUMP_URL && (
              <a href={PUMP_URL} target="_blank" rel="noopener noreferrer" className="tag tag-signal" style={{ textDecoration: "none", marginLeft: 6 }}>$ZEREBLAST</a>
            )}
          </div>
          <div className="hud" style={{ display: "flex", flexWrap: "wrap", gap: 18, fontSize: 7, letterSpacing: ".18em" }}>
            <a href="https://x.com/0xzerebro" target="_blank" rel="noopener noreferrer" style={{ color: "var(--bone-2)" }}>@0XZEREBRO</a>
            <a href="https://zerebro.org/" target="_blank" rel="noopener noreferrer" style={{ color: "var(--bone-2)" }}>ZEREBRO.ORG</a>
          </div>
        </div>
        <div className="rule-dots" style={{ margin: "18px 0 14px" }} aria-hidden="true" />
        <div className="hud" style={{ fontSize: 6, letterSpacing: ".16em", color: "var(--muted)", lineHeight: 2 }}>
          ZEREBLAST 2026 · RECORDS LIVE IN THIS BROWSER ONLY · REWARDS ARE A PLAN, NOT A GUARANTEE
        </div>
      </footer>

      <BlastGame open={gameOpen} onClose={() => setGameOpen(false)} />
    </main>
  );
}
