"use client";

import { useState } from "react";
import { openDailyDrop, type DropResult } from "@/lib/progress";
import { useProgress } from "./useProgress";
import { Arrow, Cache } from "./Brand";
import { Countdown } from "./Progression";

const n = (v: number) => v.toLocaleString("en-US");

/** One crate per UTC day: bonus XP, with a 1-in-20 jackpot. Lives in this browser. */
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
      <div style={{ position: "relative", display: "grid", placeItems: "center", minHeight: compact ? 250 : 320, padding: "56px 20px 28px", background: "radial-gradient(circle, rgba(255,211,49,.16) 2px, transparent 2.4px) 0 0 / 14px 14px", borderRight: "3px solid var(--ink)" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: "auto 0 0", height: "45%", backgroundImage: "repeating-linear-gradient(-45deg, rgba(255,244,222,.06) 0 6px, transparent 6px 14px)", maskImage: "linear-gradient(180deg, transparent, #000)" }} />
        <button
          type="button"
          className={`cache${ready ? " ready" : ""}${!ready && p ? " open" : ""}`}
          onClick={open}
          disabled={!ready}
          aria-label={ready ? "Open today's crate" : "Today's crate is already open"}
        >
          <Cache size={compact ? 190 : 230} />
        </button>
        {(opened || (!ready && p)) && claimedXp > 0 && (
          <div key={opened ? "fresh" : "seen"} className="pop display heat-text" style={{ position: "absolute", top: 22, fontSize: opened?.jackpot ? 52 : 44 }}>
            +{n(claimedXp)} XP
          </div>
        )}
        <span className="mono" style={{ position: "absolute", left: 16, top: 16, display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 600, fontSize: 11, letterSpacing: ".16em", color: "#d9ccb4" }}>
          {ready ? <span className="live" /> : null} CRATE · {p?.today ?? "----------"}
        </span>
      </div>
      <div className="pad" style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className="eyebrow">THE DAILY CRATE</div>
        <div className="display" style={{ fontSize: compact ? "clamp(28px, 3.4vw, 40px)" : "clamp(32px, 4.2vw, 54px)", marginTop: 14 }}>
          {!p ? "PRINTING…" : ready ? <>YOUR CRATE IS <span className="heat-text">READY</span></> : opened?.jackpot ? <span className="heat-text">JACKPOT.</span> : "CRACKED FOR TODAY"}
        </div>
        <p className="lede" style={{ margin: "14px 0 22px", fontSize: 16 }}>
          One free crate every day: 150 to 450 bonus XP, and one in twenty holds a 1,000 XP jackpot. It tops up your level but never your streak. Only runs keep the streak alive.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          {ready ? (
            <button type="button" className="btn btn-heat btn-shine pulse" onClick={open}>
              CRACK IT OPEN <Arrow />
            </button>
          ) : (
            <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "13px 15px", border: "2px dashed rgba(255,244,222,.35)", borderRadius: 12, fontWeight: 700, fontSize: 12, letterSpacing: ".1em" }}>
              NEXT CRATE IN <span style={{ color: "var(--solar)" }}><Countdown /></span>
            </span>
          )}
          <span className="tag tag-ghost">ODDS · 1 IN 20 JACKPOT</span>
        </div>
      </div>
    </div>
  );
}
