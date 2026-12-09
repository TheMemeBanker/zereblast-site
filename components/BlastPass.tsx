"use client";

import { useEffect, useRef } from "react";
import { PASS, PASS_MAX, type Reward } from "@/lib/progress";
import { useProgress } from "./useProgress";
import { Bar } from "./Progression";
import { Check, Lock, Star } from "./Brand";

const n = (v: number) => v.toLocaleString("en-US");
const XP_K = 1500;
const xpFor = (level: number) => XP_K * (level - 1) * (level - 1);

function RewardArt({ r }: { r: Reward }) {
  if (r.kind === "blaster") {
    const bg = r.color === "prism" ? "conic-gradient(#ff3d7f, #ffc93c, #2ee6a8, #38b6ff, #7c4dff, #ff3d7f)" : r.color;
    return (
      <div style={{ width: 70, height: 70, borderRadius: 18, border: "3px solid var(--ink)", background: "#140636", display: "grid", placeItems: "center", boxShadow: "0 4px 0 var(--ink)" }}>
        <div style={{ display: "flex", gap: 5, alignItems: "flex-end" }}>
          {[22, 34, 22].map((h, i) => (
            <span key={i} style={{ width: 7, height: h, borderRadius: 4, background: bg, border: "2px solid var(--ink)" }} />
          ))}
        </div>
      </div>
    );
  }
  if (r.kind === "frame") {
    const cls = { "f-silver": "frame-silver", "f-gold": "frame-gold", "f-holo": "frame-holo", "f-cosmic": "frame-cosmic" }[r.id] ?? "";
    return (
      <div className={`pcard ${cls}`} style={{ width: 58, height: 72, padding: 5, borderRadius: 12, boxShadow: "0 4px 0 var(--ink)" }}>
        <div className="pcard-inner" style={{ height: "100%", borderRadius: 7, borderWidth: 2, background: "var(--gold-hi)" }} />
      </div>
    );
  }
  return (
    <div style={{ width: 70, height: 70, borderRadius: "50%", border: "3px solid var(--ink)", background: "var(--pink)", display: "grid", placeItems: "center", boxShadow: "0 4px 0 var(--ink)" }}>
      <Star size={36} color="var(--gold)" />
    </div>
  );
}

const KIND_LABEL = { blaster: "BLASTER", title: "TITLE", frame: "FRAME" } as const;

/** Season 01 track. Tiers unlock by level; rewards equip in the Locker. */
export default function BlastPass() {
  const p = useProgress();
  const level = p?.level ?? 1;
  const xp = p?.xp ?? 0;
  const trackRef = useRef<HTMLDivElement>(null);
  const unlocked = PASS.filter((r) => r.level <= level).length;
  const nextTier = PASS.find((r) => r.level > level) ?? null;

  // bring the next tier into view once the player's level is known
  useEffect(() => {
    if (!p || !trackRef.current) return;
    const el = trackRef.current.querySelector<HTMLElement>(".tier.next");
    if (el) trackRef.current.scrollTo({ left: Math.max(0, el.offsetLeft - 160), behavior: "smooth" });
  }, [p]);

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 18, alignItems: "center", marginBottom: 22 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ display: "grid", placeItems: "center", width: 64, height: 64, borderRadius: "50%", background: "var(--gold)", color: "var(--ink)", border: "3px solid var(--ink)", fontFamily: "var(--font-lilita)", fontSize: 28, boxShadow: "0 5px 0 var(--ink)" }}>{level}</span>
          <div>
            <div className="display" style={{ fontSize: 26 }}>{unlocked}/{PASS.length} TIERS</div>
            <div style={{ fontWeight: 700, color: "rgba(255,255,255,.75)", fontSize: 14 }}>
              {nextTier ? `NEXT: ${nextTier.name} AT LV ${nextTier.level}` : "PASS COMPLETE. LEGEND STATUS."}
            </div>
          </div>
        </div>
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 13, marginBottom: 6, color: "rgba(255,255,255,.8)" }}>
            <span>XP {n(xp)}</span>
            <span>{nextTier ? `LV ${nextTier.level} AT ${n(xpFor(nextTier.level))}` : `MAX LV ${PASS_MAX}`}</span>
          </div>
          <Bar value={nextTier ? xp : 1} max={nextTier ? xpFor(nextTier.level) : 1} fill="var(--gold)" />
        </div>
      </div>

      <div className="pass-track" ref={trackRef} role="list" aria-label="Blast Pass season 01 tiers">
        {PASS.map((r) => {
          const on = r.level <= level;
          const isNext = nextTier?.id === r.id;
          return (
            <div key={r.id} role="listitem" className={`tier${on ? " on" : ""}${isNext ? " next" : ""}`} aria-label={`Level ${r.level}: ${r.name}, ${on ? "unlocked" : "locked"}`}>
              <span className="lv">LV {r.level}</span>
              <span className="lock">{on ? <Check size={22} /> : <Lock size={20} />}</span>
              <div style={{ height: 82, display: "grid", placeItems: "center", opacity: on ? 1 : 0.55, filter: on ? "none" : "grayscale(.5)" }}>
                <RewardArt r={r} />
              </div>
              <span className="chip" style={{ fontSize: 10, padding: "3px 8px", background: on ? "var(--paper)" : "rgba(255,255,255,.12)", color: on ? "var(--ink)" : "#fff", borderColor: on ? "var(--ink)" : "rgba(255,255,255,.4)" }}>{KIND_LABEL[r.kind]}</span>
              <div className="display" style={{ fontSize: 16, lineHeight: 1.05 }}>{r.name}</div>
            </div>
          );
        })}
      </div>
      <div style={{ fontWeight: 600, fontSize: 14, color: "rgba(255,255,255,.7)", marginTop: 4 }}>
        Scroll the track → · Every reward is cosmetic, unlocks from play alone and lives in this browser. Equip them in your Locker.
      </div>
    </div>
  );
}
