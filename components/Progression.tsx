"use client";

import { useEffect, useState } from "react";
import { DEFAULT_BLASTER, equip, msToUtcMidnight, PASS, pad, rewardById, type Progress } from "@/lib/progress";
import { useProgress } from "./useProgress";
import { Bolt, Check, Coin, Flame, Lock, Star } from "./Brand";
import EntityMark from "./EntityMark";

const n = (v: number) => v.toLocaleString("en-US");

/** Segmented meter. `segments` sets the notch count (default 10). */
export function Bar({ value, max, fill, small, large, segments }: { value: number; max: number; fill?: string; small?: boolean; large?: boolean; segments?: number }) {
  const w = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  const seg = segments ? `${100 / segments}%` : undefined;
  return (
    <div
      className={`meter${small ? " meter-sm" : ""}${large ? " meter-lg" : ""}`}
      style={seg ? { ["--seg" as string]: seg } : undefined}
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={Math.round(max)}
    >
      <i style={{ ["--w" as string]: `${w}%`, ["--fill" as string]: fill ?? "var(--volt)" }} />
    </div>
  );
}

/* --------------------------------------------------- masthead rank */

export function LevelPill() {
  const p = useProgress();
  const level = p?.level ?? 1;
  const floor = p?.levelFloor ?? 0;
  const next = p?.levelNext ?? 1500;
  const xp = p?.xp ?? 0;
  return (
    <a href="#card" className="rankpill" aria-label={`Level ${level}, ${p?.rank ?? "ROOKIE"}`}>
      <span className="lvbox">{level}</span>
      <span style={{ display: "flex", flexDirection: "column", gap: 5, minWidth: 82 }}>
        <span className="mono" style={{ fontSize: 11, fontWeight: 700, lineHeight: 1, letterSpacing: ".12em" }}>{p?.rank ?? "ROOKIE"}</span>
        <Bar value={xp - floor} max={next - floor} fill="var(--violet)" small segments={5} />
      </span>
    </a>
  );
}

/* ------------------------------------------------------ pro card */

const FRAME_CLASS: Record<string, string> = { "f-silver": "frame-silver", "f-gold": "frame-gold", "f-holo": "frame-holo", "f-cosmic": "frame-cosmic" };

function Stat({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="stat">
      <span>{label}</span>
      <b style={{ color: color ?? "var(--jet)" }}>{value}</b>
    </div>
  );
}

function Group({ label, note, children }: { label: string; note?: string; children: React.ReactNode }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10, marginBottom: 10, paddingBottom: 8, borderBottom: "1px solid var(--line)" }}>
        <span className="eyebrow plain" style={{ color: "var(--jet)" }}>{label}</span>
        {note && <span className="mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".1em", color: "var(--muted)" }}>{note}</span>}
      </div>
      {children}
    </div>
  );
}

function EquipRow({ p }: { p: Progress }) {
  const blasters = [DEFAULT_BLASTER, ...PASS.filter((r) => r.kind === "blaster")];
  const titles = PASS.filter((r) => r.kind === "title");
  const frames = [{ id: "f-basic", name: "BASIC", level: 1 }, ...PASS.filter((r) => r.kind === "frame")];
  const blasterNow = rewardById(p.equip.blaster) ?? DEFAULT_BLASTER;
  return (
    <div style={{ display: "grid", gap: 22 }}>
      <Group label="BLASTER" note={`ON · ${blasterNow.name}`}>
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
        <div style={{ fontSize: 13, color: "var(--muted)", fontWeight: 600, marginTop: 10 }}>The game paints your shots with this colour.</div>
      </Group>
      <Group label="TITLE">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button type="button" className={`tag${p.equip.title === null ? " tag-jet" : ""}`} onClick={() => equip("title", null)} aria-pressed={p.equip.title === null}>
            RANK
          </button>
          {titles.map((t) => {
            const unlocked = t.level <= p.level;
            const on = p.equip.title === t.id;
            return (
              <button key={t.id} type="button" disabled={!unlocked} className={`tag${on ? " tag-jet" : ""}`} onClick={() => equip("title", t.id)} title={unlocked ? t.name : `Unlocks at level ${t.level}`} aria-pressed={on}>
                {!unlocked && <Lock size={12} />} {t.name}
              </button>
            );
          })}
        </div>
      </Group>
      <Group label="CARD FRAME">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {frames.map((f) => {
            const unlocked = f.level <= p.level;
            const on = p.equip.frame === f.id;
            return (
              <button key={f.id} type="button" disabled={!unlocked} className={`tag${on ? " tag-jet" : ""}`} onClick={() => equip("frame", f.id)} title={unlocked ? f.name : `Unlocks at level ${f.level}`} aria-pressed={on}>
                {!unlocked && <Lock size={12} />} {f.name.replace(" FRAME", "")}
              </button>
            );
          })}
        </div>
      </Group>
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
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: "clamp(24px, 4vw, 48px)", alignItems: "start" }}>
      {/* the collectible */}
      <div className={`procard ${frame}`} style={{ maxWidth: 440, width: "100%", justifySelf: "center" }}>
        <div className="procard-inner">
          <div style={{ position: "relative", height: 220, overflow: "hidden", background: "linear-gradient(180deg, #16161b, #0a0a0b)" }}>
            <div className="stage-floor" style={{ height: "60%", backgroundSize: "40px 30px" }} aria-hidden="true" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/char-trimmed.png" alt="" width={150} height={193} style={{ position: "absolute", right: -24, bottom: -10, imageRendering: "pixelated", height: 206, width: "auto", filter: "drop-shadow(0 8px 0 rgba(0,0,0,.55))" }} />
            <span className="tag tag-volt" style={{ position: "absolute", top: 14, left: 14 }}>SEASON 01</span>
            <div style={{ position: "absolute", left: 14, bottom: 14, color: "#fff" }}>
              <div className="mono" style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".16em", color: "var(--muted-dk)" }}>LEVEL</div>
              <div className="display" style={{ fontSize: 76, lineHeight: 0.85, color: "var(--volt)" }} aria-label={`Level ${level}`}>{String(level).padStart(2, "0")}</div>
            </div>
          </div>
          <div style={{ padding: "16px 18px 18px" }}>
            <div className="eyebrow plain" style={{ fontSize: 11 }}>PILOT · THIS BROWSER</div>
            <div className="display" style={{ fontSize: "clamp(30px, 4vw, 40px)", marginTop: 6 }}>{title}</div>
            <div className="mono" style={{ fontWeight: 700, fontSize: 12, letterSpacing: ".06em", color: "var(--muted)", marginTop: 6 }}>
              {p?.rank ?? "ROOKIE"} · LV {level}
              {p?.nextRank ? ` · NEXT RANK ${p.nextRank}` : " · TOP RANK"}
            </div>
            <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 12, margin: "16px 0 6px" }}>
              <span>XP {n(xp)}</span>
              <span style={{ color: "var(--muted)" }}>LV {level + 1} AT {n(next)}</span>
            </div>
            <Bar value={xp - floor} max={next - floor} fill="var(--violet)" large />
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 8, marginTop: 16 }}>
              <Stat label="HI-SCORE" value={played ? n(p!.best) : "—"} />
              <Stat label="BEST WAVE" value={played ? String(p!.totals.bestWave) : "—"} />
              <Stat label="STREAK" value={played ? `${p!.streak}D` : "—"} color={played && p!.streak > 0 ? "var(--signal)" : undefined} />
              <Stat label="RUNS" value={played ? n(p!.plays) : "—"} />
              <Stat label="ENTITIES" value={played ? n(p!.totals.bosses) : "—"} />
              <Stat label="Z COINS" value={played ? n(p!.totals.coins) : "—"} />
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginTop: 16, paddingTop: 12, borderTop: "1px dashed var(--line-2)" }}>
              <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 12, letterSpacing: ".06em" }}>
                <span className={blaster.color === "prism" ? "prism" : ""} style={{ width: 14, height: 14, border: "2px solid var(--jet)", display: "inline-block", ...(blaster.color === "prism" ? {} : { background: blaster.color }) }} aria-hidden="true" />
                {blaster.name}
              </span>
              <span className="mono" style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".16em", color: "var(--muted)" }}>ZB · LEAGUE · S01</span>
            </div>
          </div>
        </div>
      </div>

      {/* the loadout */}
      <div className="panel" style={{ padding: "clamp(20px, 3vw, 30px)" }}>
        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 10 }}>
          <div className="display" style={{ fontSize: 40 }}>LOADOUT</div>
          <span className="tag tag-ghost">COSMETIC ONLY</span>
        </div>
        <p style={{ margin: "8px 0 22px", color: "var(--ink-2)", lineHeight: 1.5 }}>
          Everything you unlock on the ladder lands here. Locked items show the level they open at.
        </p>
        {p ? <EquipRow p={p} /> : <div style={{ height: 200 }} />}
        {!played && (
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 24, padding: 14, background: "var(--jet)", color: "#fff" }}>
            <span style={{ fontWeight: 700 }}>No runs yet. Your card fills in the moment you finish one.</span>
            <button type="button" className="btn btn-sm btn-volt" onClick={onPlay}>PLAY NOW</button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------- contracts */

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

const CONTRACT_COLORS = ["var(--volt)", "var(--ice)", "var(--amber)"];

export function Quests() {
  const p = useProgress();
  const missions = p?.missions ?? [];
  const done = missions.filter((m) => m.done).length;
  return (
    <div>
      <div className="panel-flat" style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center", justifyContent: "space-between", padding: "12px 16px", marginBottom: 16 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
          <span className="display" style={{ fontSize: 30 }}>{done}/3 CLOSED</span>
          {p?.missionsAll ? <span className="tag tag-volt">CONTRACT DAY · +500 XP</span> : <span className="tag tag-ghost">CLOSE ALL 3 FOR +500 XP</span>}
        </div>
        <div className="mono" style={{ fontWeight: 700, fontSize: 13, letterSpacing: ".06em" }}>
          NEW CONTRACTS IN <Countdown /> <span style={{ color: "var(--muted)" }}>UTC</span>
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 16 }}>
        {(missions.length ? missions : [0, 1, 2].map((i) => ({ id: `s${i}`, name: "LOADING", desc: " ", done: false, cur: 0, goal: 1 }))).map((m, i) => (
          <div key={m.id} className={`panel${m.done ? " tick-volt" : ""}`} style={{ padding: "18px 18px 16px", background: m.done ? "var(--jet)" : "var(--paper)", color: m.done ? "#fff" : "var(--jet)", borderColor: m.done ? "var(--jet)" : undefined }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
              <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 11, letterSpacing: ".16em", color: m.done ? "var(--muted-dk)" : "var(--muted)" }}>
                <span style={{ width: 10, height: 10, background: CONTRACT_COLORS[i % 3], outline: "1px solid var(--jet)" }} aria-hidden="true" />
                CONTRACT {pad(i + 1, 2)}
              </span>
              {m.done ? <span className="tag tag-volt"><Check size={12} bg="var(--volt)" /> CLOSED</span> : <span className="tag">+300 XP</span>}
            </div>
            <div className="display" style={{ fontSize: 30, marginTop: 14 }}>{m.name}</div>
            <p style={{ margin: "8px 0 16px", fontSize: 15, lineHeight: 1.45, color: m.done ? "rgba(255,255,255,.7)" : "var(--ink-2)" }}>{m.desc}</p>
            <div className={m.done ? "on-dark" : ""}>
              <Bar value={m.cur} max={m.goal} fill={m.done ? "var(--volt)" : CONTRACT_COLORS[i % 3]} />
            </div>
            <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontWeight: 700, fontSize: 12, marginTop: 8, color: m.done ? "var(--muted-dk)" : "var(--muted)" }}>
              <span>{n(m.cur)} / {n(m.goal)}</span>
              <span>{m.done ? "PAID" : "OPEN"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ honors */

function HonorIcon({ kind }: { kind: string }) {
  switch (kind) {
    case "entity":
      return <EntityMark size={34} color="var(--entity)" />;
    case "coin":
      return <Coin size={32} />;
    case "wave":
      return (
        <svg width={34} height={34} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 15c3 0 3-4 6-4s3 4 6 4 3-4 6-4 2 2 2 2v8H2z" fill="var(--ice)" stroke="var(--jet)" strokeWidth={1.6} />
        </svg>
      );
    case "streak":
      return <Flame size={32} />;
    case "mission":
      return <Check size={30} />;
    case "combo":
      return <span className="display" style={{ fontSize: 28, color: "var(--volt)" }}>X4</span>;
    case "score":
      return <Star size={32} />;
    default:
      return <Bolt size={32} />;
  }
}

export function TrophyCase() {
  const p = useProgress();
  const badges = p?.badges ?? [];
  const on = badges.filter((b) => b.unlocked).length;
  const total = badges.length || 13;
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 16, marginBottom: 18 }}>
        <span className="display" style={{ fontSize: 30 }}>{on}/{total} EARNED</span>
        <div style={{ flex: "1 1 220px", maxWidth: 460 }}><Bar value={on} max={total} segments={total} large /></div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 168px), 1fr))", gap: 12 }}>
        {badges.map((b, i) => (
          <div key={b.id} className={`honor ${b.unlocked ? "on" : "off"}`} title={b.desc}>
            <span className="hs mono" style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".14em", color: "var(--muted)" }}>{pad(i + 1, 2)}</span>
            <div className="patch">{b.unlocked ? <HonorIcon kind={b.icon} /> : <Lock size={24} color="var(--line-2)" />}</div>
            <div className="hn">{b.name}</div>
            <div className="hd">{b.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------- run summary (game over) */

export function RunSummary({ r }: { r: { xpGained: number; missionsDone: string[]; missionDay: boolean; levelUp: number | null; levelFrom?: number; badgesUnlocked: string[] } }) {
  const lines: { t: string; cls: string }[] = [{ t: `+${n(r.xpGained)} XP`, cls: "tag-volt" }];
  for (const m of r.missionsDone) lines.push({ t: `CONTRACT · ${m}`, cls: "tag-ice" });
  if (r.missionDay) lines.push({ t: "CONTRACT DAY · +500 XP", cls: "tag-volt" });
  if (r.levelUp) lines.push({ t: `LEVEL UP · LV ${r.levelUp}`, cls: "tag-violet" });
  if (r.levelUp && r.levelFrom) for (const u of PASS.filter((x) => x.level > r.levelFrom! && x.level <= r.levelUp!)) lines.push({ t: `UNLOCKED · ${u.name}`, cls: "tag-amber" });
  for (const b of r.badgesUnlocked) lines.push({ t: `HONOR · ${b}`, cls: "tag-signal" });
  return (
    <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 6, maxWidth: 440 }}>
      {lines.map((l, i) => (
        <span key={i} className={`tag ${l.cls}`} style={{ fontSize: 10, animation: `zb-pop .6s ${0.08 * i}s both` }}>{l.t}</span>
      ))}
    </div>
  );
}

export { pad };
export type { Progress };
