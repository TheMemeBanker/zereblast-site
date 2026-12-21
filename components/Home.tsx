"use client";

import Link from "next/link";
import { memo } from "react";
import { Arrow, Bolt, Emblem } from "./Brand";
import { CA, PUMP_URL } from "./ca";
import { CaChip } from "./TokenPanel";
import Embers from "./Embers";
import EntityMark from "./EntityMark";
import { usePlay } from "./Play";
import { Bar, Countdown } from "./Progression";
import { useProgress } from "./useProgress";
import { PASS, rewardById } from "@/lib/progress";
import { SEASON } from "@/lib/site";

const n = (v: number) => v.toLocaleString("en-US");

/** Live readouts on the reactor. Separate so progress updates never repaint the art. */
function ReactorReadout() {
  const p = useProgress();
  const level = p?.level ?? 1;
  const title = rewardById(p?.equip.title)?.name ?? p?.rank ?? "ROOKIE";
  const best = (p?.plays ?? 0) > 0 ? String(p!.best).padStart(6, "0") : "------";
  return (
    <>
      <span className="bug" style={{ left: "4%", top: "8%" }}>
        <span className="live" /> CORE ONLINE
      </span>
      <span className="bug" style={{ right: "4%", top: "8%" }}>
        HI <span className="num-tab" style={{ color: "var(--solar)" }}>{best}</span>
      </span>
      <span className="bug" style={{ right: "2%", bottom: "20%" }}>
        LV <span style={{ color: "var(--solar)" }}>{String(level).padStart(2, "0")}</span> · {title}
      </span>
    </>
  );
}

const Reactor = memo(function Reactor({ onPlay }: { onPlay: () => void }) {
  return (
    <button type="button" className="reactor" onClick={onPlay} aria-label="Ignite a run of ZEREBLAST">
      <span className="ring" aria-hidden="true" />
      <span className="ring r2" aria-hidden="true" />
      <span className="ring r3" aria-hidden="true" />
      <span className="shock" aria-hidden="true" />
      <span className="shock s2" aria-hidden="true" />
      <span className="shock s3" aria-hidden="true" />
      <span className="hexwin" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/char-trimmed.png" alt="" width={210} height={270} className="pilot" />
      </span>
      <svg className="hexframe" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="rx-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#ffd84a" />
            <stop offset=".5" stopColor="#ff8a1f" />
            <stop offset="1" stopColor="#ff3b0f" />
          </linearGradient>
        </defs>
        <polygon points="50,0.6 92.7,25.3 92.7,74.7 50,99.4 7.3,74.7 7.3,25.3" fill="none" stroke="url(#rx-ring)" strokeWidth="1.1" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 3 }} />
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/coin-trimmed.png" alt="" aria-hidden="true" className="float" width={44} height={44} style={{ left: "6%", top: "38%", width: "clamp(28px, 4vw, 44px)", height: "auto", ["--r" as string]: "-10deg" }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/coin-trimmed.png" alt="" aria-hidden="true" className="float" width={30} height={30} style={{ left: "16%", top: "20%", width: "clamp(20px, 2.6vw, 30px)", height: "auto", animationDelay: "-1.2s", ["--r" as string]: "8deg" }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/powerup-trimmed.png" alt="" aria-hidden="true" className="float" width={40} height={56} style={{ right: "7%", top: "30%", width: "clamp(26px, 3.6vw, 40px)", height: "auto", animationDelay: "-2s", ["--r" as string]: "6deg" }} />
      <span className="float" style={{ left: "9%", bottom: "22%", animationDelay: "-.6s" }} aria-hidden="true">
        <EntityMark size={44} />
      </span>
      <ReactorReadout />
      <span className="cue" aria-hidden="true">TAP TO IGNITE</span>
    </button>
  );
});

function StatStrip() {
  const p = useProgress();
  const played = (p?.plays ?? 0) > 0;
  const cells = [
    { k: "HI-SCORE", v: played ? n(p!.best) : "—" },
    { k: "LEVEL · RANK", v: `${p?.level ?? 1} · ${p?.rank ?? "ROOKIE"}` },
    { k: "BURN STREAK", v: played ? `${p!.streak}D` : "—", hot: played && p!.streak > 0 },
    { k: "ENTITIES DOWN", v: played ? n(p!.totals.bosses) : "—" },
  ];
  return (
    <div className="statstrip" aria-label="Your records in this browser">
      {cells.map((c) => (
        <div key={c.k}>
          <div className="k-label">{c.k}</div>
          <div className={`v${c.hot ? " heat-text" : ""}`}>{c.v}</div>
        </div>
      ))}
    </div>
  );
}

export function HomeHero() {
  const start = usePlay();
  return (
    <section className="hero">
      <Embers />
      <div className="wrap hero-grid">
        <div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <span className="tag tag-heat">{SEASON}</span>
            <span className="tag">FREE TO PLAY</span>
          </div>
          <h1 className="display h1" style={{ marginTop: 26 }}>
            <span className="row">LIGHT</span>
            <span className="row">IT <span className="heat-text">UP.</span></span>
          </h1>
          <p className="lede" style={{ maxWidth: 560, marginTop: 28 }}>
            ZEREBLAST is a pocket arcade built to burn. Blast the glitch out of the sky, bring down the Entity every fourth wave, vent a free heat cache each day and climb sixteen levels of Season 01.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 32 }}>
            <button type="button" className="btn btn-heat btn-xl btn-shine" onClick={start}>
              <Bolt size={20} color="var(--char)" /> IGNITE A RUN <Arrow />
            </button>
            <Link className="btn btn-line btn-xl" href="/daily/">DAILY HEAT</Link>
          </div>
          <div className="hero-meta" style={{ marginTop: 22 }}>
            <span>KEYBOARD OR TOUCH</span>
            <span>NO ACCOUNT</span>
            <span>NO DOWNLOAD</span>
          </div>
          {CA && (
            <div style={{ marginTop: 22, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
              <CaChip />
              <a href={PUMP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-bone">BUY $ZEREBLAST <Arrow size={14} /></a>
            </div>
          )}
        </div>
        <Reactor onPlay={start} />
      </div>
      <div className="wrap" style={{ position: "relative", padding: "clamp(36px, 5vw, 64px) clamp(16px, 4vw, 40px) clamp(40px, 5vw, 64px)" }}>
        <StatStrip />
      </div>
    </section>
  );
}

export function Band() {
  const words = ["BLAST THE GLITCH", "CHAIN THE COMBO", "BREAK THE ENTITY", "VENT THE CACHE", "CLEAR THE OPS", "CLIMB THE ASCENT"];
  const row = [...words, ...words];
  return (
    <div className="band" aria-hidden="true">
      <div className="band-track">
        {row.map((w, i) => (
          <span key={i}>
            {w} <i />
          </span>
        ))}
      </div>
    </div>
  );
}

/** Today at a glance: cache state, ops progress, the reset clock. */
export function TodayPanel() {
  const p = useProgress();
  const missions = p?.missions ?? [];
  const done = missions.filter((m) => m.done).length;
  return (
    <div className="grid-2">
      <Link href="/daily/" className="plate plate-hot pad" style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: 14 }}>
        <div className="eyebrow">HEAT CACHE</div>
        <div className="display" style={{ fontSize: "clamp(30px, 3.6vw, 46px)" }}>
          {!p ? "…" : p.dropReady ? <>READY TO <span className="heat-text">VENT</span></> : <>VENTED · <span className="heat-text">+{n(p.dropXp)} XP</span></>}
        </div>
        <p style={{ margin: 0, color: "var(--fg-2)" }}>150 to 450 bonus XP, free, once a day. One in twenty is a 1,000 XP jackpot.</p>
        <span className="mono" style={{ marginTop: "auto", display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 600, fontSize: 11, letterSpacing: ".18em", color: "var(--flare)" }}>
          OPEN DAILY HEAT <Arrow size={14} />
        </span>
      </Link>
      <Link href="/daily/" className="plate plate-cool pad" style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: 14 }}>
        <div className="eyebrow">TODAY&apos;S OPS</div>
        <div className="display" style={{ fontSize: "clamp(30px, 3.6vw, 46px)" }}>
          {done}/3 <span className="cool-text">CLEARED</span>
        </div>
        <div style={{ display: "grid", gap: 10 }}>
          {(missions.length ? missions : [0, 1, 2].map((i) => ({ id: `s${i}`, name: "…", cur: 0, goal: 1, done: false }))).map((m) => (
            <div key={m.id} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 90px", gap: 12, alignItems: "center" }}>
              <span className="mono" style={{ fontWeight: 600, fontSize: 12, letterSpacing: ".08em", color: m.done ? "var(--coolant)" : "var(--fg)" }}>{m.done ? "✓ " : ""}{m.name}</span>
              <Bar value={m.cur} max={m.goal} fill="var(--coolant)" small />
            </div>
          ))}
        </div>
        <span className="mono" style={{ marginTop: "auto", display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 600, fontSize: 11, letterSpacing: ".18em", color: "var(--coolant)" }}>
          NEW OPS IN <Countdown /> <Arrow size={14} />
        </span>
      </Link>
    </div>
  );
}

/** The next five unlocks on the ascent. */
export function NextUnlocks() {
  const p = useProgress();
  const level = p?.level ?? 1;
  const upcoming = PASS.filter((r) => r.level > level).slice(0, 5);
  const list = upcoming.length ? upcoming : PASS.slice(-5);
  return (
    <div className="plate" style={{ overflow: "hidden" }}>
      {list.map((r, i) => (
        <div key={r.id} style={{ display: "grid", gridTemplateColumns: "72px minmax(0, 1fr) auto", alignItems: "center", gap: 16, padding: "16px 22px", borderTop: i ? "1px solid var(--line)" : "none" }}>
          <span className="display" style={{ fontSize: 30, color: i === 0 ? undefined : "var(--muted)" }}>
            {i === 0 ? <span className="heat-text">{String(r.level).padStart(2, "0")}</span> : String(r.level).padStart(2, "0")}
          </span>
          <span>
            <span className="display display-8" style={{ fontSize: 17, display: "block" }}>{r.name}</span>
            <span className="k-label" style={{ display: "block", marginTop: 6 }}>{r.kind === "blaster" ? "BLASTER COLOUR · USED IN GAME" : r.kind === "title" ? "PILOT TITLE" : "ID PLATE FRAME"}</span>
          </span>
          {i === 0 ? <span className="tag tag-solar">NEXT</span> : <span className="tag tag-ghost">LV {r.level}</span>}
        </div>
      ))}
    </div>
  );
}

export function HomeCta() {
  const start = usePlay();
  return (
    <section className="zone-heat" style={{ position: "relative", overflow: "hidden", padding: "clamp(56px, 8vw, 104px) 0" }}>
      <div aria-hidden="true" style={{ position: "absolute", right: "-6%", top: "50%", transform: "translateY(-50%)", opacity: 0.22, mixBlendMode: "multiply" }}>
        <Emblem size={520} />
      </div>
      <div className="wrap" style={{ position: "relative", display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 28 }}>
        <div>
          <div className="mono" style={{ fontWeight: 600, fontSize: 12, letterSpacing: ".22em" }}>YOUR NEXT LEVEL IS ONE RUN AWAY</div>
          <div className="display" style={{ fontSize: "clamp(64px, 12vw, 176px)", marginTop: 14, letterSpacing: "-0.05em" }}>YOUR<br />MOVE.</div>
        </div>
        <button type="button" className="btn btn-char btn-xl btn-shine" onClick={start}>
          <Bolt size={20} /> IGNITE A RUN <Arrow />
        </button>
      </div>
    </section>
  );
}
