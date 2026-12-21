"use client";

import { useEffect, useRef } from "react";
import { PASS, PASS_MAX, RANKS, xpForLevel, type Reward } from "@/lib/progress";
import { useProgress } from "./useProgress";
import { Bar, FRAME_CLASS } from "./Progression";
import { Check, Lock, Star } from "./Brand";

const n = (v: number) => v.toLocaleString("en-US");

function RewardArt({ r }: { r: Reward }) {
  if (r.kind === "blaster") {
    const bg = r.color === "prism" ? "conic-gradient(#ff3b0f, #ffd84a, #2ee6d6, #7b2cff, #ff3b0f)" : r.color;
    const glow = r.color === "prism" ? "#ff8a1f" : r.color;
    return (
      <div style={{ display: "flex", gap: 7, alignItems: "flex-end" }}>
        {[22, 40, 22].map((h, i) => (
          <span key={i} style={{ width: 7, height: h, background: bg, boxShadow: `0 0 14px ${glow}` }} />
        ))}
      </div>
    );
  }
  if (r.kind === "frame") {
    return (
      <div className={`idplate ${FRAME_CLASS[r.id] ?? ""}`} style={{ width: 52, height: 66, padding: 4, clipPath: "polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px))" }}>
        <div className="idplate-inner" style={{ height: "100%", clipPath: "polygon(0 0, calc(100% - 7px) 0, 100% 7px, 100% 100%, 7px 100%, 0 calc(100% - 7px))" }} />
      </div>
    );
  }
  return <Star size={34} />;
}

const KIND = { blaster: "BLASTER", title: "TITLE", frame: "FRAME" } as const;

/** Season 01: fifteen unlocks from level 2 to 16. Rewards equip in the Armory. */
export function AscentTrack() {
  const p = useProgress();
  const level = p?.level ?? 1;
  const xp = p?.xp ?? 0;
  const trackRef = useRef<HTMLDivElement>(null);
  const unlocked = PASS.filter((r) => r.level <= level).length;
  const nextTier = PASS.find((r) => r.level > level) ?? null;

  useEffect(() => {
    if (!p || !trackRef.current) return;
    const el = trackRef.current.querySelector<HTMLElement>(".tier.next");
    if (el) trackRef.current.scrollTo({ left: Math.max(0, el.offsetLeft - 160), behavior: "smooth" });
  }, [p]);

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 22, alignItems: "end" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span className="display" style={{ display: "grid", placeItems: "center", width: 88, height: 100, background: "var(--heat-v)", color: "var(--char)", fontSize: 40, clipPath: "polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)" }}>{String(level).padStart(2, "0")}</span>
          <div>
            <div className="display" style={{ fontSize: 28 }}>{unlocked}/{PASS.length} UNLOCKED</div>
            <div className="mono" style={{ fontWeight: 600, color: "var(--muted)", fontSize: 12, letterSpacing: ".08em", marginTop: 6 }}>
              {nextTier ? `NEXT · ${nextTier.name} · LV ${nextTier.level}` : "ASCENT COMPLETE · LEGEND STATUS"}
            </div>
          </div>
        </div>
        <div>
          <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontWeight: 600, fontSize: 12, marginBottom: 8, color: "var(--fg-2)" }}>
            <span>XP {n(xp)}</span>
            <span>{nextTier ? `LV ${nextTier.level} AT ${n(xpForLevel(nextTier.level))}` : `MAX LV ${PASS_MAX}`}</span>
          </div>
          <Bar value={nextTier ? xp : 1} max={nextTier ? xpForLevel(nextTier.level) : 1} large />
        </div>
      </div>

      <div className="track" ref={trackRef} role="list" aria-label="Season 01 unlocks">
        {PASS.map((r) => {
          const on = r.level <= level;
          const isNext = nextTier?.id === r.id;
          return (
            <div key={r.id} role="listitem" className={`tier${on ? " on" : " locked"}${isNext ? " next" : ""}`} aria-label={`Level ${r.level}: ${r.name}, ${on ? "unlocked" : "locked"}`}>
              <span className="state">{on ? <Check size={22} /> : isNext ? <span className="tag tag-solar" style={{ fontSize: 9, padding: "3px 6px" }}>NEXT</span> : <Lock size={18} color="var(--muted)" />}</span>
              <div>
                <div className="k-label">LEVEL</div>
                <div className="lvn">{String(r.level).padStart(2, "0")}</div>
              </div>
              <div className="art"><RewardArt r={r} /></div>
              <span className={`tag ${on ? "tag-heat" : "tag-ghost"}`} style={{ fontSize: 9, padding: "3px 7px", alignSelf: "flex-start" }}>{KIND[r.kind]}</span>
              <div className="nm">{r.name}</div>
            </div>
          );
        })}
      </div>
      <div className="mono" style={{ fontWeight: 600, fontSize: 12, letterSpacing: ".06em", color: "var(--muted)" }}>
        SCROLL THE TRACK → · Every unlock is cosmetic, earned from play alone and stored in this browser.
      </div>
    </div>
  );
}

/** The eight ranks and where the player stands. */
export function RankTable() {
  const p = useProgress();
  const level = p?.level ?? 1;
  const rows = RANKS.map(([lv, name], i) => {
    const nextLv = RANKS[i + 1]?.[0];
    const now = level >= lv && (nextLv === undefined || level < nextLv);
    return { lv, name, xp: xpForLevel(lv), state: now ? "now" : level >= lv ? "done" : "ahead" };
  });
  return (
    <div className="plate" style={{ overflowX: "auto" }}>
      <table className="ranks">
        <thead>
          <tr>
            <th style={{ paddingLeft: 22 }}>#</th>
            <th>RANK</th>
            <th>FROM LEVEL</th>
            <th>TOTAL XP</th>
            <th style={{ paddingRight: 22 }}>STATUS</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.name} className={r.state}>
              <td className="mono" style={{ paddingLeft: 22, color: "var(--muted)", fontWeight: 600 }}>{String(i + 1).padStart(2, "0")}</td>
              <td className="r">{r.name}</td>
              <td className="mono">LV {r.lv}</td>
              <td className="mono num-tab">{n(r.xp)}</td>
              <td style={{ paddingRight: 22 }}>
                {r.state === "now" ? <span className="tag tag-heat">YOU ARE HERE</span> : r.state === "done" ? <span className="tag">CLEARED</span> : <span className="tag tag-ghost">AHEAD</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
