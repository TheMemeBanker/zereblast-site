"use client";

import { useState } from "react";
import { openDailyDrop, type DropResult } from "@/lib/progress";
import { useProgress } from "./useProgress";
import { Arrow, Cache } from "./Brand";
import { Countdown } from "./Progression";

const n = (v: number) => v.toLocaleString("en-US");

/** One heat cache per UTC day: bonus XP, with a 1-in-20 jackpot. Lives in this browser. */
export default function HeatCache({ compact = false }: { compact?: boolean }) {
  const p = useProgress();
  const [opened, setOpened] = useState<DropResult | null>(null);
  const ready = !!p && p.dropReady && !opened;
  const claimedXp = opened?.xp ?? p?.dropXp ?? 0;

  const open = () => {
    if (!ready) return;
    const r = openDailyDrop();
    if (r) setOpened(r);
  };

  return (
    <div className="plate plate-char split" style={{ overflow: "hidden" }}>
      <div style={{ position: "relative", display: "grid", placeItems: "center", minHeight: compact ? 250 : 320, padding: "56px 20px 28px", background: "radial-gradient(55% 60% at 50% 62%, rgba(255,138,31,.28), rgba(255,59,15,.06) 60%, transparent 75%)", borderRight: "1px solid rgba(243,234,220,.1)" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: "auto 0 0", height: "45%", backgroundImage: "linear-gradient(rgba(243,234,220,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(243,234,220,.07) 1px, transparent 1px)", backgroundSize: "28px 28px", maskImage: "linear-gradient(180deg, transparent, #000)" }} />
        <button
          type="button"
          className={`cache${ready ? " ready" : ""}${!ready && p ? " open" : ""}`}
          onClick={open}
          disabled={!ready}
          aria-label={ready ? "Open today's heat cache" : "Heat cache already opened today"}
        >
          <Cache size={compact ? 190 : 230} />
        </button>
        {(opened || (!ready && p)) && claimedXp > 0 && (
          <div key={opened ? "fresh" : "seen"} className="pop display heat-text" style={{ position: "absolute", top: 22, fontSize: opened?.jackpot ? 52 : 44 }}>
            +{n(claimedXp)} XP
          </div>
        )}
        <span className="mono" style={{ position: "absolute", left: 16, top: 16, display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 600, fontSize: 11, letterSpacing: ".16em", color: "var(--bone-2)" }}>
          {ready ? <span className="live" /> : null} CACHE · {p?.today ?? "----------"}
        </span>
      </div>
      <div className="pad" style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className="eyebrow">DAILY HEAT CACHE</div>
        <div className="display" style={{ fontSize: compact ? "clamp(28px, 3.4vw, 40px)" : "clamp(32px, 4.2vw, 54px)", marginTop: 14 }}>
          {!p ? "WARMING UP…" : ready ? <>YOUR CACHE IS <span className="heat-text">HOT</span></> : opened?.jackpot ? <span className="heat-text">JACKPOT.</span> : "VENTED FOR TODAY"}
        </div>
        <p className="lede" style={{ margin: "14px 0 22px", fontSize: 16 }}>
          One free cache every day: 150 to 450 bonus XP, and one in twenty vents a 1,000 XP jackpot. It tops up your level but never your streak. Only runs keep the streak alive.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          {ready ? (
            <button type="button" className="btn btn-heat btn-shine pulse" onClick={open}>
              VENT THE CACHE <Arrow />
            </button>
          ) : (
            <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "13px 15px", border: "1px solid rgba(243,234,220,.2)", fontWeight: 600, fontSize: 12, letterSpacing: ".12em" }}>
              NEXT CACHE IN <span style={{ color: "var(--solar)" }}><Countdown /></span>
            </span>
          )}
          <span className="tag tag-ghost">ODDS · 1 IN 20 JACKPOT</span>
        </div>
      </div>
    </div>
  );
}
