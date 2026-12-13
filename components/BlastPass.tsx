"use client";

import { useEffect, useRef } from "react";
import { PASS, PASS_MAX, type Reward } from "@/lib/progress";
import { useProgress } from "./useProgress";
import { Bar } from "./Progression";
import { Check, Lock, Star } from "./Brand";

const n = (v: number) => v.toLocaleString("en-US");
const XP_K = 1500;
const xpFor = (level: number) => XP_K * (level - 1) * (level - 1);

function RewardArt({ r, on }: { r: Reward; on: boolean }) {
  if (r.kind === "blaster") {
    const bg = r.color === "prism" ? "conic-gradient(#c8ff00, #3ec7ff, #8a5cff, #ff3b2f, #ffb000, #c8ff00)" : r.color;
    return (
      <div style={{ width: 72, height: 72, background: "#08080a", border: `1px solid ${on ? "var(--jet)" : "var(--line-dk-2)"}`, display: "grid", placeItems: "center" }}>
        <div style={{ display: "flex", gap: 6, alignItems: "flex-end" }}>
          {[20, 36, 20].map((h, i) => (
            <span key={i} style={{ width: 6, height: h, background: bg, boxShadow: `0 0 10px ${r.color === "prism" ? "#8a5cff" : r.color}` }} />
          ))}
        </div>
      </div>
    );
  }
  if (r.kind === "frame") {
    const cls = { "f-silver": "frame-silver", "f-gold": "frame-gold", "f-holo": "frame-holo", "f-cosmic": "frame-cosmic" }[r.id] ?? "";
    return (
      <div className={`procard ${cls}`} style={{ width: 56, height: 74, padding: 5, clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))" }}>
        <div className="procard-inner" style={{ height: "100%", background: "#16161b", clipPath: "polygon(0 0, calc(100% - 7px) 0, 100% 7px, 100% 100%, 7px 100%, 0 calc(100% - 7px))" }} />
      </div>
    );
  }
  return (
    <div style={{ display: "grid", placeItems: "center", width: "100%", height: 56, background: on ? "var(--jet)" : "transparent", border: `1px solid ${on ? "var(--jet)" : "var(--line-dk-2)"}` }}>
      <Star size={30} color={on ? "var(--volt)" : "var(--line-dk-2)"} />
    </div>
  );
}

const KIND_LABEL = { blaster: "BLASTER", title: "TITLE", frame: "FRAME" } as const;

/** Season 01 ladder. Rungs unlock by level; rewards equip in the Loadout. */
export default function BlastPass() {
  const p = useProgress();
  const level = p?.level ?? 1;
  const xp = p?.xp ?? 0;
  const trackRef = useRef<HTMLDivElement>(null);
  const unlocked = PASS.filter((r) => r.level <= level).length;
  const nextTier = PASS.find((r) => r.level > level) ?? null;

  // bring the next rung into view once the player's level is known
  useEffect(() => {
    if (!p || !trackRef.current) return;
    const el = trackRef.current.querySelector<HTMLElement>(".rung.next");
    if (el) trackRef.current.scrollTo({ left: Math.max(0, el.offsetLeft - 180), behavior: "smooth" });
  }, [p]);

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 20, alignItems: "end", marginBottom: 8 }}>
        <div style={{ display: "flex", alignItems: "stretch", gap: 0 }}>
          <span className="display" style={{ display: "grid", placeItems: "center", minWidth: 76, padding: "0 10px", background: "var(--volt)", color: "var(--jet)", fontSize: 44 }}>{String(level).padStart(2, "0")}</span>
          <div style={{ padding: "8px 14px", border: "1px solid var(--line-dk)", borderLeft: 0 }}>
            <div className="display" style={{ fontSize: 30 }}>{unlocked}/{PASS.length} RUNGS</div>
            <div className="mono" style={{ fontWeight: 700, color: "var(--muted-dk)", fontSize: 12, letterSpacing: ".06em", marginTop: 4 }}>
              {nextTier ? `NEXT · ${nextTier.name} · LV ${nextTier.level}` : "LADDER COMPLETE · LEGEND STATUS"}
            </div>
          </div>
        </div>
        <div>
          <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 12, marginBottom: 6, color: "rgba(255,255,255,.75)" }}>
            <span>XP {n(xp)}</span>
            <span>{nextTier ? `LV ${nextTier.level} AT ${n(xpFor(nextTier.level))}` : `MAX LV ${PASS_MAX}`}</span>
          </div>
          <Bar value={nextTier ? xp : 1} max={nextTier ? xpFor(nextTier.level) : 1} large />
        </div>
      </div>

      <div className="ladder" ref={trackRef} role="list" aria-label="Season 01 ladder rungs">
        {PASS.map((r) => {
          const on = r.level <= level;
          const isNext = nextTier?.id === r.id;
          return (
            <div key={r.id} role="listitem" className={`rung${on ? " on" : ""}${isNext ? " next" : ""}`} aria-label={`Level ${r.level}: ${r.name}, ${on ? "unlocked" : "locked"}`}>
              <span className="state">{on ? <Check size={20} /> : isNext ? <span className="tag tag-volt" style={{ fontSize: 9, padding: "3px 6px" }}>NEXT</span> : <Lock size={18} />}</span>
              <div>
                <div className="lv">LV</div>
                <div className="lvn">{String(r.level).padStart(2, "0")}</div>
              </div>
              <div className="art" style={{ opacity: on || isNext ? 1 : 0.5 }}>
                <RewardArt r={r} on={on} />
              </div>
              <span className={`tag ${on ? "tag-jet" : "tag-ghost"}`} style={{ fontSize: 9, padding: "3px 7px" }}>{KIND_LABEL[r.kind]}</span>
              <div className="nm">{r.name}</div>
            </div>
          );
        })}
      </div>
      <div className="mono" style={{ fontWeight: 700, fontSize: 12, letterSpacing: ".04em", color: "var(--muted-dk)" }}>
        SCROLL THE LADDER → · Every reward is cosmetic, unlocks from play alone and lives in this browser.
      </div>
    </div>
  );
}
