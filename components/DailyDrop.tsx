"use client";

import { useState } from "react";
import { openDailyDrop, type DropResult } from "@/lib/progress";
import { useProgress } from "./useProgress";
import { Chest } from "./Brand";
import { Countdown } from "./Progression";

const n = (v: number) => v.toLocaleString("en-US");

/** One loot chest per UTC day: bonus XP, with a 1-in-20 jackpot. Lives in this browser. */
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
    <div className="card-grape" style={{ position: "relative", overflow: "hidden", padding: "clamp(20px, 3vw, 30px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 240px), 1fr))", gap: 20, alignItems: "center" }}>
      <div className="stars" aria-hidden="true" />
      <div style={{ position: "relative", display: "grid", placeItems: "center", minHeight: 200 }}>
        <button
          type="button"
          className={`chest${ready ? " ready" : ""}${!ready && p ? " open" : ""}`}
          onClick={open}
          disabled={!ready}
          aria-label={ready ? "Open today's daily drop" : "Daily drop already opened today"}
        >
          <Chest open={!ready && !!p} />
        </button>
        {(opened || (!ready && p)) && claimedXp > 0 && (
          <div key={opened ? "fresh" : "seen"} className="burst-text sticker" style={{ position: "absolute", top: 0, fontSize: opened?.jackpot ? 46 : 40, ["--fill" as string]: opened?.jackpot ? "var(--pink)" : "var(--gold)" }}>
            +{n(claimedXp)} XP
          </div>
        )}
      </div>
      <div style={{ position: "relative" }}>
        <div className="eyebrow" style={{ color: "var(--gold)" }}>DAILY DROP</div>
        <div className="display" style={{ fontSize: "clamp(30px, 4vw, 42px)", marginTop: 6 }}>
          {!p ? "LOADING…" : ready ? "YOUR CHEST IS READY" : opened?.jackpot ? "JACKPOT!" : "CLAIMED FOR TODAY"}
        </div>
        <p style={{ margin: "10px 0 16px", lineHeight: 1.5, color: "rgba(255,255,255,.82)" }}>
          One free chest every day: 150 to 450 bonus XP, and one chest in twenty is a 1,000 XP jackpot. It tops up your level but doesn&apos;t count toward your streak. Only runs do.
        </p>
        {ready ? (
          <button type="button" className="btn btn-gold btn-shine pulse" onClick={open}>OPEN CHEST</button>
        ) : (
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 14, background: "rgba(0,0,0,.22)", border: "2px solid rgba(255,255,255,.25)", fontWeight: 700 }}>
            NEXT CHEST IN <Countdown />
          </div>
        )}
      </div>
    </div>
  );
}
