"use client";

import { useState } from "react";
import { openDailyDrop, type DropResult } from "@/lib/progress";
import { useProgress } from "./useProgress";
import { Arrow, Crate } from "./Brand";
import { Countdown } from "./Progression";

const n = (v: number) => v.toLocaleString("en-US");

/** One supply crate per UTC day: bonus XP, with a 1-in-20 jackpot. Lives in this browser. */
export default function DailyDrop() {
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
    <div className="panel-dark panel on-dark" style={{ overflow: "hidden", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", alignItems: "stretch" }}>
      <div style={{ position: "relative", display: "grid", placeItems: "center", minHeight: 250, padding: "40px 20px 24px", background: "radial-gradient(60% 70% at 50% 60%, rgba(200,255,0,.12), transparent 70%)", borderRight: "1px solid var(--line-dk)" }}>
        <div className="stage-floor" style={{ height: "45%", opacity: 0.6 }} aria-hidden="true" />
        <button
          type="button"
          className={`crate${ready ? " ready" : ""}${!ready && p ? " open" : ""}`}
          onClick={open}
          disabled={!ready}
          aria-label={ready ? "Open today's supply drop" : "Supply drop already opened today"}
          style={{ position: "relative" }}
        >
          <Crate />
        </button>
        {(opened || (!ready && p)) && claimedXp > 0 && (
          <div key={opened ? "fresh" : "seen"} className="pop display" style={{ position: "absolute", top: 18, fontSize: opened?.jackpot ? 54 : 46, color: opened?.jackpot ? "var(--signal)" : "var(--volt)", textShadow: "0 3px 0 var(--jet)" }}>
            +{n(claimedXp)} XP
          </div>
        )}
        <span className="bug" style={{ left: 14, top: 14, color: "var(--muted-dk)" }}>
          {ready ? <span className="live" /> : null} DROP · {p?.today ?? "----------"}
        </span>
      </div>
      <div style={{ padding: "clamp(22px, 3vw, 34px)", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className="eyebrow">DAILY SUPPLY DROP</div>
        <div className="display" style={{ fontSize: "clamp(36px, 4.6vw, 54px)", marginTop: 10 }}>
          {!p ? "LOADING…" : ready ? "YOUR DROP HAS LANDED" : opened?.jackpot ? "JACKPOT." : "CLAIMED FOR TODAY"}
        </div>
        <p className="lede" style={{ margin: "12px 0 20px", fontSize: 16 }}>
          One free crate every day: 150 to 450 bonus XP, and one crate in twenty is a 1,000 XP jackpot. It tops up your level but doesn&apos;t count toward your streak. Only runs do.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
          {ready ? (
            <button type="button" className="btn btn-volt btn-shine pulse" onClick={open}>
              OPEN THE CRATE <Arrow />
            </button>
          ) : (
            <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "11px 14px", border: "1px solid var(--line-dk-2)", fontWeight: 700, fontSize: 13, letterSpacing: ".08em" }}>
              NEXT DROP IN <span style={{ color: "var(--volt)" }}><Countdown /></span>
            </span>
          )}
          <span className="tag tag-ghost">ODDS · 1 IN 20 JACKPOT</span>
        </div>
      </div>
    </div>
  );
}
