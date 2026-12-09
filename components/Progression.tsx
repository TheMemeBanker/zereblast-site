"use client";

import { useEffect, useState } from "react";
import { DEFAULT_BLASTER, equip, msToUtcMidnight, PASS, pad, rewardById, type Progress } from "@/lib/progress";
import { useProgress } from "./useProgress";
import { Bolt, Check, Coin, Flame, Lock, Star } from "./Brand";
import EntityMark from "./EntityMark";

const n = (v: number) => v.toLocaleString("en-US");

export function Bar({ value, max, fill, small }: { value: number; max: number; fill?: string; small?: boolean }) {
  const w = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  return (
    <div className={`bar${small ? " bar-sm" : ""}`} role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={Math.round(max)}>
      <i style={{ ["--w" as string]: `${w}%`, ["--fill" as string]: fill ?? "var(--mint)" }} />
    </div>
  );
}

/* --------------------------------------------------- lobby top pills */

export function LevelPill() {
  const p = useProgress();
  const level = p?.level ?? 1;
  const floor = p?.levelFloor ?? 0;
  const next = p?.levelNext ?? 1500;
  const xp = p?.xp ?? 0;
  return (
    <a href="#card" className="pill" aria-label={`Level ${level}, ${p?.rank ?? "ROOKIE"}`} style={{ gap: 10 }}>
      <span className="pill-ico" style={{ background: "var(--grape)", color: "#fff", width: 32, height: 32, fontSize: 15 }}>{level}</span>
      <span style={{ display: "flex", flexDirection: "column", gap: 3, minWidth: 74 }}>
        <span style={{ fontSize: 12, lineHeight: 1, letterSpacing: ".04em" }}>{p?.rank ?? "ROOKIE"}</span>
        <Bar value={xp - floor} max={next - floor} fill="var(--grape-hi)" small />
      </span>
    </a>
  );
}

export function CoinPill() {
  const p = useProgress();
  return (
    <span className="pill" title="Z coins collected, all runs">
      <span className="pill-ico" style={{ background: "var(--gold)", border: 0 }}><Coin size={30} /></span>
      <span className="num-tab">{n(p?.totals.coins ?? 0)}</span>
    </span>
  );
}

export function StreakPill() {
  const p = useProgress();
  const s = p?.streak ?? 0;
  return (
    <span className="pill" title="Daily streak: consecutive UTC days with a finished run">
      <span className="pill-ico" style={{ background: s > 0 ? "var(--sun-2)" : "var(--paper-2)" }}><Flame size={20} /></span>
      <span className="num-tab">{s}D</span>
    </span>
  );
}

/* ------------------------------------------------------ player card */

const FRAME_CLASS: Record<string, string> = { "f-silver": "frame-silver", "f-gold": "frame-gold", "f-holo": "frame-holo", "f-cosmic": "frame-cosmic" };

function Stat({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="stat">
      <span>{label}</span>
      <b style={{ color: color ?? "var(--ink)" }}>{value}</b>
    </div>
  );
}

function EquipRow({ p }: { p: Progress }) {
  const blasters = [DEFAULT_BLASTER, ...PASS.filter((r) => r.kind === "blaster")];
  const titles = PASS.filter((r) => r.kind === "title");
  const frames = [{ id: "f-basic", name: "BASIC", level: 1 }, ...PASS.filter((r) => r.kind === "frame")];
  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div>
        <div className="eyebrow" style={{ marginBottom: 10 }}>BLASTER COLOUR · USED IN THE GAME</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          {blasters.map((b) => {
            const unlocked = b.level <= p.level;
            const on = p.equip.blaster === b.id;
            return (
              <button
                key={b.id}
                type="button"
                className={`swatch${b.color === "prism" ? " prism" : ""}`}
                style={b.color === "prism" ? undefined : { background: b.color }}
                aria-pressed={on}
                disabled={!unlocked}
                onClick={() => equip("blaster", b.id)}
                title={unlocked ? b.name : `${b.name} · unlocks at level ${b.level}`}
                aria-label={unlocked ? `Equip ${b.name}` : `${b.name}, locked until level ${b.level}`}
              />
            );
          })}
        </div>
      </div>
      <div>
        <div className="eyebrow" style={{ marginBottom: 10 }}>TITLE</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button type="button" className={`chip${p.equip.title === null ? " chip-grape" : ""}`} style={{ cursor: "pointer" }} onClick={() => equip("title", null)}>RANK</button>
          {titles.map((t) => {
            const unlocked = t.level <= p.level;
            const on = p.equip.title === t.id;
            return (
              <button key={t.id} type="button" disabled={!unlocked} className={`chip${on ? " chip-grape" : ""}`} style={{ cursor: unlocked ? "pointer" : "not-allowed", opacity: unlocked ? 1 : 0.45 }} onClick={() => equip("title", t.id)} title={unlocked ? t.name : `Unlocks at level ${t.level}`}>
                {!unlocked && <Lock size={13} />} {t.name}
              </button>
            );
          })}
        </div>
      </div>
      <div>
        <div className="eyebrow" style={{ marginBottom: 10 }}>CARD FRAME</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {frames.map((f) => {
            const unlocked = f.level <= p.level;
            const on = p.equip.frame === f.id;
            return (
              <button key={f.id} type="button" disabled={!unlocked} className={`chip${on ? " chip-grape" : ""}`} style={{ cursor: unlocked ? "pointer" : "not-allowed", opacity: unlocked ? 1 : 0.45 }} onClick={() => equip("frame", f.id)} title={unlocked ? f.name : `Unlocks at level ${f.level}`}>
                {!unlocked && <Lock size={13} />} {f.name.replace(" FRAME", "")}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function PlayerCard({ onPlay }: { onPlay: () => void }) {
  const p = useProgress();
  const level = p?.level ?? 1;
  const floor = p?.levelFloor ?? 0;
  const next = p?.levelNext ?? 1500;
  const xp = p?.xp ?? 0;
  const played = (p?.plays ?? 0) > 0;
  const title = rewardById(p?.equip.title)?.name ?? p?.rank ?? "ROOKIE";
  const blaster = rewardById(p?.equip.blaster) ?? DEFAULT_BLASTER;
  const frame = FRAME_CLASS[p?.equip.frame ?? ""] ?? "";

  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: "clamp(24px, 4vw, 44px)", alignItems: "start" }}>
      {/* the collectible */}
      <div className={`pcard ${frame}`} style={{ maxWidth: 440, width: "100%", justifySelf: "center", transform: "rotate(-1.5deg)" }}>
        <div className="pcard-inner">
          <div style={{ position: "relative", height: 210, background: "radial-gradient(circle at 50% 70%, #fff 0, var(--gold-hi) 30%, var(--gold) 60%, var(--gold-deep))", borderBottom: "3px solid var(--ink)", overflow: "hidden", display: "grid", placeItems: "end center" }}>
            <div className="rays" style={{ width: 700, height: 700, margin: "-350px 0 0 -350px", opacity: 0.5 }} aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/char-trimmed.png" alt="" width={150} height={193} style={{ position: "absolute", right: -18, bottom: -6, imageRendering: "pixelated", height: 205, width: "auto", filter: "drop-shadow(0 6px 0 rgba(27,11,58,.35))" }} />
            <span className="chip chip-ink" style={{ position: "absolute", top: 12, left: 12 }}>SEASON 01</span>
            <span style={{ position: "absolute", top: 10, right: 12, display: "grid", placeItems: "center", width: 52, height: 52, borderRadius: "50%", background: "var(--grape)", color: "#fff", border: "3px solid var(--ink)", fontFamily: "var(--font-lilita)", fontSize: 22, boxShadow: "0 4px 0 var(--ink)" }} aria-label={`Level ${level}`}>
              {level}
            </span>
          </div>
          <div style={{ padding: "16px 18px 18px" }}>
            <div className="eyebrow" style={{ fontSize: 12 }}>PLAYER · THIS BROWSER</div>
            <div className="display" style={{ fontSize: "clamp(28px, 4vw, 36px)", marginTop: 6 }}>{title}</div>
            <div style={{ fontWeight: 700, fontSize: 14, color: "var(--muted)", marginTop: 4 }}>
              {p?.rank ?? "ROOKIE"} · LEVEL {level}
              {p?.nextRank ? ` · NEXT RANK ${p.nextRank}` : " · TOP RANK"}
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 13, margin: "14px 0 6px" }}>
              <span>XP {n(xp)}</span>
              <span style={{ color: "var(--muted)" }}>LV {level + 1} AT {n(next)}</span>
            </div>
            <Bar value={xp - floor} max={next - floor} fill="var(--grape-hi)" />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8, marginTop: 14 }}>
              <Stat label="HI-SCORE" value={played ? n(p!.best) : "—"} color="var(--grape)" />
              <Stat label="BEST WAVE" value={played ? String(p!.totals.bestWave) : "—"} />
              <Stat label="STREAK" value={played ? `${p!.streak}D` : "—"} color="var(--tomato)" />
              <Stat label="RUNS" value={played ? n(p!.plays) : "—"} />
              <Stat label="ENTITIES" value={played ? n(p!.totals.bosses) : "—"} color="var(--mint-deep)" />
              <Stat label="Z COINS" value={played ? n(p!.totals.coins) : "—"} color="var(--gold-deep)" />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 14, fontWeight: 700, fontSize: 13 }}>
              <span className={`swatch${blaster.color === "prism" ? " prism" : ""}`} style={{ width: 20, height: 20, borderRadius: 6, borderWidth: 2, boxShadow: "none", cursor: "default", ...(blaster.color === "prism" ? {} : { background: blaster.color }) }} aria-hidden="true" />
              {blaster.name}
            </div>
          </div>
        </div>
      </div>

      {/* the locker */}
      <div className="card" style={{ padding: "clamp(18px, 3vw, 28px)" }}>
        <div className="display" style={{ fontSize: 30 }}>LOCKER</div>
        <p style={{ margin: "8px 0 20px", color: "var(--ink-2)", lineHeight: 1.5 }}>
          Everything you unlock on the Blast Pass lands here. Equip a blaster colour and the game paints your shots with it.
        </p>
        {p ? <EquipRow p={p} /> : <div style={{ height: 180 }} />}
        {!played && (
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, marginTop: 22, padding: 14, borderRadius: 16, background: "var(--sun-2)", border: "2px solid var(--ink)" }}>
            <span style={{ fontWeight: 700 }}>No runs yet. Your card fills in the moment you finish one.</span>
            <button type="button" className="btn btn-sm btn-gold" onClick={onPlay}>PLAY NOW</button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- quests */

export function Countdown() {
  const [ms, setMs] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setMs(msToUtcMidnight());
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  if (ms === null) return <span className="num-tab">--:--:--</span>;
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  return <span className="num-tab">{String(h).padStart(2, "0")}:{String(m).padStart(2, "0")}:{String(sec).padStart(2, "0")}</span>;
}

const QUEST_COLORS = ["var(--mint)", "var(--sky)", "var(--pink)"];

export function Quests() {
  const p = useProgress();
  const missions = p?.missions ?? [];
  const done = missions.filter((m) => m.done).length;
  return (
    <div>
      <div className="card" style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center", justifyContent: "space-between", padding: "14px 18px", marginBottom: 18 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="display" style={{ fontSize: 26 }}>{done}/3 DONE</span>
          {p?.missionsAll ? <span className="chip chip-gold">QUEST DAY +500 XP</span> : <span className="chip">CLEAR ALL 3 FOR +500 XP</span>}
        </div>
        <div style={{ fontWeight: 700 }}>
          NEW QUESTS IN <Countdown /> <span style={{ color: "var(--muted)" }}>UTC</span>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: 18 }}>
        {(missions.length ? missions : [0, 1, 2].map((i) => ({ id: `s${i}`, name: "LOADING", desc: " ", done: false, cur: 0, goal: 1 }))).map((m, i) => (
          <div key={m.id} className="card" style={{ padding: 18, position: "relative", overflow: "hidden", background: m.done ? "linear-gradient(180deg, #dcfff0, #fff)" : "var(--paper)" }}>
            <div style={{ position: "absolute", inset: "0 0 auto 0", height: 8, background: QUEST_COLORS[i % 3], borderBottom: "3px solid var(--ink)" }} aria-hidden="true" />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10, marginTop: 8 }}>
              <div className="display" style={{ fontSize: 24 }}>{m.name}</div>
              {m.done ? <Check size={28} /> : <span className="chip chip-gold"><Star size={14} /> +300 XP</span>}
            </div>
            <p style={{ margin: "10px 0 16px", fontSize: 15, lineHeight: 1.45, color: "var(--ink-2)" }}>{m.desc}</p>
            <Bar value={m.cur} max={m.goal} fill={m.done ? "var(--mint)" : QUEST_COLORS[i % 3]} />
            <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 13, marginTop: 8, color: "var(--muted)" }}>
              <span>{n(m.cur)} / {n(m.goal)}</span>
              <span>{m.done ? "CLAIMED" : "IN PROGRESS"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ trophies */

function TrophyIcon({ kind }: { kind: string }) {
  switch (kind) {
    case "entity":
      return <EntityMark size={34} color="var(--ink)" />;
    case "coin":
      return <Coin size={34} />;
    case "wave":
      return (
        <svg width={36} height={36} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 14c3 0 3-4 6-4s3 4 6 4 3-4 6-4 2 2 2 2v8H2z" fill="var(--sky)" stroke="var(--ink)" strokeWidth={2} strokeLinejoin="round" />
        </svg>
      );
    case "streak":
      return <Flame size={34} />;
    case "mission":
      return <Check size={34} />;
    case "combo":
      return <span className="display" style={{ fontSize: 26, color: "var(--ink)" }}>x4</span>;
    case "score":
      return <Star size={34} color="var(--pink)" />;
    default:
      return <Bolt size={34} color="var(--grape-hi)" />;
  }
}

export function TrophyCase() {
  const p = useProgress();
  const badges = p?.badges ?? [];
  const on = badges.filter((b) => b.unlocked).length;
  const total = badges.length || 13;
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14, marginBottom: 18 }}>
        <span className="display" style={{ fontSize: 26 }}>{on}/{total} EARNED</span>
        <div style={{ flex: "1 1 220px", maxWidth: 420 }}><Bar value={on} max={total} fill="var(--gold)" /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: 14 }}>
        {badges.map((b) => (
          <div key={b.id} className={`trophy ${b.unlocked ? "on" : "off"}`} title={b.desc}>
            <div className="medal">{b.unlocked ? <TrophyIcon kind={b.icon} /> : <Lock size={28} />}</div>
            <div className="display" style={{ fontSize: 17, lineHeight: 1.05 }}>{b.name}</div>
            <div style={{ fontSize: 13, lineHeight: 1.3, fontWeight: 600 }}>{b.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------- run summary (game over) */

export function RunSummary({ r }: { r: { xpGained: number; missionsDone: string[]; missionDay: boolean; levelUp: number | null; levelFrom?: number; badgesUnlocked: string[] } }) {
  const lines: { t: string; bg: string; fg?: string }[] = [{ t: `+${n(r.xpGained)} XP`, bg: "var(--gold)" }];
  for (const m of r.missionsDone) lines.push({ t: `QUEST · ${m}`, bg: "var(--mint)" });
  if (r.missionDay) lines.push({ t: "QUEST DAY · +500 XP", bg: "var(--gold)" });
  if (r.levelUp) lines.push({ t: `LEVEL UP · LV ${r.levelUp}`, bg: "var(--grape)", fg: "#fff" });
  if (r.levelUp && r.levelFrom) for (const u of PASS.filter((x) => x.level > r.levelFrom! && x.level <= r.levelUp!)) lines.push({ t: `UNLOCKED · ${u.name}`, bg: "var(--sky)", fg: "#fff" });
  for (const b of r.badgesUnlocked) lines.push({ t: `TROPHY · ${b}`, bg: "var(--pink)", fg: "#fff" });
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 6, maxWidth: 420 }}>
      {lines.map((l, i) => (
        <span key={i} className="chip" style={{ background: l.bg, color: l.fg ?? "var(--ink)", fontSize: 11, animation: `pop-up .6s ${0.08 * i}s both` }}>{l.t}</span>
      ))}
    </div>
  );
}

export { pad };
export type { Progress };
