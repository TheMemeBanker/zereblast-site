"use client";

import Link from "next/link";
import { memo } from "react";
import { Arrow, Bolt, BURST, Emblem, INK, PINK, YELLOW } from "./Brand";
import { CA, PUMP_URL } from "./ca";
import { CaChip } from "./TokenPanel";
import EntityMark from "./EntityMark";
import { usePlay } from "./Play";
import { Bar, Countdown } from "./Progression";
import { useProgress } from "./useProgress";
import { PASS, rewardById } from "@/lib/progress";
import { ISSUE, SEASON } from "@/lib/site";

const n = (v: number) => v.toLocaleString("en-US");

/** Caption boxes on the cover. Separate so progress updates never repaint the art. */
function CoverCaptions() {
  const p = useProgress();
  const level = p?.level ?? 1;
  const title = rewardById(p?.equip.title)?.name ?? p?.rank ?? "ROOKIE";
  const best = (p?.plays ?? 0) > 0 ? String(p!.best).padStart(6, "0") : "------";
  return (
    <>
      <span className="bug cap" style={{ left: "2%", bottom: "11%" }}>
        HI <span className="num-tab">{best}</span>
      </span>
      <span className="bug" style={{ right: "3%", bottom: "4%" }}>
        LV {String(level).padStart(2, "0")} · {title}
      </span>
    </>
  );
}

const Cover = memo(function Cover({ onPlay }: { onPlay: () => void }) {
  return (
    <button type="button" className="reactor" onClick={onPlay} aria-label="Start a run of ZEREBLAST">
      <span className="cover" aria-hidden="true">
        <span className="lines" />
        <svg className="burst" viewBox="0 0 64 64" aria-hidden="true">
          <g className="b-spin">
            <polygon points={BURST} fill={PINK} transform="translate(2 2)" />
            <polygon points={BURST} fill="#fffaf0" stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
          </g>
        </svg>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/char-trimmed.png" alt="" width={210} height={270} className="pilot" />
      </span>
      <span className="issue" aria-hidden="true">
        <b>ZEREBLAST</b>
        <span>{ISSUE} · FREE</span>
      </span>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/coin-trimmed.png" alt="" aria-hidden="true" className="float" width={44} height={44} style={{ left: "2%", top: "40%", width: "clamp(28px, 4vw, 44px)", height: "auto", ["--r" as string]: "-10deg" }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/coin-trimmed.png" alt="" aria-hidden="true" className="float" width={30} height={30} style={{ left: "15%", top: "24%", width: "clamp(20px, 2.6vw, 30px)", height: "auto", animationDelay: "-1.2s", ["--r" as string]: "8deg" }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/powerup-trimmed.png" alt="" aria-hidden="true" className="float" width={40} height={56} style={{ right: "6%", top: "38%", width: "clamp(26px, 3.6vw, 40px)", height: "auto", animationDelay: "-2s", ["--r" as string]: "6deg" }} />
      <span className="float" style={{ left: "7%", bottom: "25%", animationDelay: "-.6s" }} aria-hidden="true">
        <EntityMark size={44} />
      </span>
      <span className="pop-word" style={{ left: "58%", top: "2%", fontSize: "clamp(26px, 3.4vw, 42px)", transform: "rotate(10deg)" }} aria-hidden="true">POW!</span>
      <CoverCaptions />
      <span className="cue" aria-hidden="true">TAP TO PLAY!</span>
    </button>
  );
});

function StatStrip() {
  const p = useProgress();
  const played = (p?.plays ?? 0) > 0;
  const cells = [
    { k: "HI-SCORE", v: played ? n(p!.best) : "—" },
    { k: "LEVEL · RANK", v: `${p?.level ?? 1} · ${p?.rank ?? "ROOKIE"}` },
    { k: "DAY STREAK", v: played ? `${p!.streak}D` : "—", hot: played && p!.streak > 0 },
    { k: "ENTITY KOs", v: played ? n(p!.totals.bosses) : "—" },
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
      <div className="dots" aria-hidden="true" />
      <div className="dots pink" aria-hidden="true" />
      <div className="wrap hero-grid">
        <div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            <span className="tag tag-solar">{SEASON}</span>
            <span className="tag">FREE TO PLAY</span>
          </div>
          <h1 className="display h1" style={{ marginTop: 26 }}>
            <span className="row">BLAST</span>
            <span className="row"><span className="heat-text pow">FIRST.</span></span>
          </h1>
          <p className="lede" style={{ maxWidth: 560, marginTop: 28 }}>
            ZEREBLAST is a pocket arcade printed fresh every day. Blast the glitch out of the sky, knock out the Entity every fourth wave, crack a free crate and climb sixteen levels of Season 01.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginTop: 32 }}>
            <button type="button" className="btn btn-heat btn-xl btn-shine" onClick={start}>
              <Bolt size={20} /> PRESS START <Arrow />
            </button>
            <Link className="btn btn-line btn-xl" href="/daily/">DAILY DROP</Link>
          </div>
          <div className="hero-meta" style={{ marginTop: 24 }}>
            <span>KEYBOARD OR TOUCH</span>
            <span>NO ACCOUNT</span>
            <span>NO DOWNLOAD</span>
          </div>
          <div style={{ marginTop: 22, display: "flex", flexWrap: "wrap", alignItems: "center", gap: 10 }}>
            <CaChip />
            {CA && (
              <a href={PUMP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-yellow">BUY $ZEREBLAST <Arrow size={14} /></a>
            )}
          </div>
        </div>
        <Cover onPlay={start} />
      </div>
      <div className="wrap" style={{ position: "relative", padding: "clamp(36px, 5vw, 64px) clamp(16px, 4vw, 40px) clamp(44px, 5vw, 68px)" }}>
        <StatStrip />
      </div>
    </section>
  );
}

export function Band() {
  const words = ["BLAST THE GLITCH", "CHAIN THE COMBO", "KO THE ENTITY", "CRACK THE CRATE", "TAKE THE DARE", "CLIMB THE LADDER"];
  const row = [...words, ...words];
  return (
    <div className="band-wrap" aria-hidden="true">
      <div className="band">
        <div className="band-track">
          {row.map((w, i) => (
            <span key={i}>
              {w} <i />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Today at a glance: crate state, dares progress, the reprint clock. */
export function TodayPanel() {
  const p = useProgress();
  const missions = p?.missions ?? [];
  const done = missions.filter((m) => m.done).length;
  return (
    <div className="grid-2">
      <Link href="/daily/" className="plate plate-hot pad" style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: 14 }}>
        <div className="eyebrow">THE DAILY CRATE</div>
        <div className="display" style={{ fontSize: "clamp(32px, 3.8vw, 48px)" }}>
          {!p ? "…" : p.dropReady ? <>READY TO <span className="heat-text">CRACK</span></> : <>CRACKED · <span className="heat-text">+{n(p.dropXp)} XP</span></>}
        </div>
        <p style={{ margin: 0, color: "var(--fg-2)" }}>150 to 450 bonus XP, free, once a day. One in twenty is a 1,000 XP jackpot.</p>
        <span className="mono" style={{ marginTop: "auto", display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 11, letterSpacing: ".14em", color: "var(--pink-deep)" }}>
          OPEN THE DAILY DROP <Arrow size={14} />
        </span>
      </Link>
      <Link href="/daily/" className="plate plate-cool pad" style={{ textDecoration: "none", display: "flex", flexDirection: "column", gap: 14 }}>
        <div className="eyebrow">TODAY&apos;S DARES</div>
        <div className="display" style={{ fontSize: "clamp(32px, 3.8vw, 48px)" }}>
          {done}/3 <span className="cool-text">DONE</span>
        </div>
        <div style={{ display: "grid", gap: 10 }}>
          {(missions.length ? missions : [0, 1, 2].map((i) => ({ id: `s${i}`, name: "…", cur: 0, goal: 1, done: false }))).map((m) => (
            <div key={m.id} style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 90px", gap: 12, alignItems: "center" }}>
              <span className="mono" style={{ fontWeight: 700, fontSize: 12, letterSpacing: ".06em", color: m.done ? "var(--blue)" : "var(--fg)" }}>{m.done ? "✓ " : ""}{m.name}</span>
              <Bar value={m.cur} max={m.goal} fill="var(--blue)" small />
            </div>
          ))}
        </div>
        <span className="mono" style={{ marginTop: "auto", display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 11, letterSpacing: ".14em", color: "var(--blue)" }}>
          NEW DARES IN <Countdown /> <Arrow size={14} />
        </span>
      </Link>
    </div>
  );
}

/** The next five unlocks on the climb. */
export function NextUnlocks() {
  const p = useProgress();
  const level = p?.level ?? 1;
  const upcoming = PASS.filter((r) => r.level > level).slice(0, 5);
  const list = upcoming.length ? upcoming : PASS.slice(-5);
  return (
    <div className="plate" style={{ overflow: "hidden" }}>
      {list.map((r, i) => (
        <div key={r.id} style={{ display: "grid", gridTemplateColumns: "72px minmax(0, 1fr) auto", alignItems: "center", gap: 16, padding: "16px 22px", borderTop: i ? "2px dashed var(--line)" : "none", background: i === 0 ? YELLOW : undefined, color: i === 0 ? INK : undefined }}>
          <span className="display" style={{ fontSize: 32, color: i === 0 ? undefined : "var(--muted)" }}>
            {i === 0 ? <span className="heat-text">{String(r.level).padStart(2, "0")}</span> : String(r.level).padStart(2, "0")}
          </span>
          <span>
            <span className="display display-8" style={{ fontSize: 18, display: "block" }}>{r.name}</span>
            <span className="k-label" style={{ display: "block", marginTop: 6, color: i === 0 ? INK : undefined }}>{r.kind === "blaster" ? "BLASTER COLOUR · USED IN GAME" : r.kind === "title" ? "PLAYER TITLE" : "CARD FRAME"}</span>
          </span>
          {i === 0 ? <span className="tag tag-heat">NEXT</span> : <span className="tag tag-ghost">LV {r.level}</span>}
        </div>
      ))}
    </div>
  );
}

export function HomeCta() {
  const start = usePlay();
  return (
    <section className="zone-heat" style={{ position: "relative", overflow: "hidden", padding: "clamp(56px, 8vw, 104px) 0" }}>
      <div aria-hidden="true" style={{ position: "absolute", right: "-6%", top: "-14%", transform: "rotate(-8deg)", opacity: 0.85 }}>
        <Emblem size={440} spin />
      </div>
      <div className="wrap" style={{ position: "relative", display: "flex", flexWrap: "wrap", alignItems: "flex-end", justifyContent: "space-between", gap: 28 }}>
        <div>
          <div className="mono" style={{ display: "inline-block", fontWeight: 700, fontSize: 12, letterSpacing: ".16em", padding: "6px 10px", background: "var(--paper)", border: "2px solid var(--ink)" }}>TO BE CONTINUED… BY YOU</div>
          <div className="display" style={{ fontSize: "clamp(66px, 12.4vw, 182px)", marginTop: 14, color: "var(--paper)", WebkitTextStroke: "3px var(--ink)", paintOrder: "stroke fill", textShadow: "0.05em 0.05em 0 var(--ink)" }}>YOUR<br />MOVE.</div>
        </div>
        <button type="button" className="btn btn-char btn-xl btn-shine" onClick={start}>
          <Bolt size={20} /> PRESS START <Arrow />
        </button>
      </div>
    </section>
  );
}
