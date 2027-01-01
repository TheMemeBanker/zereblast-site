"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { DEFAULT_BLASTER, equip, msToUtcMidnight, PASS, pad, rewardById, type Progress } from "@/lib/progress";
import { useProgress } from "./useProgress";
import { Bolt, Check, Coin, Flame, Hex, Lock, Star } from "./Brand";
import EntityMark from "./EntityMark";

const n = (v: number) => v.toLocaleString("en-US");

/** Segmented heat meter. `segments` sets the notch count (default 10). */
export function Bar({ value, max, fill, small, large, segments, solid }: { value: number; max: number; fill?: string; small?: boolean; large?: boolean; segments?: number; solid?: boolean }) {
  const w = max > 0 ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  const seg = segments ? `${100 / segments}%` : undefined;
  return (
    <div
      className={`meter${small ? " meter-sm" : ""}${large ? " meter-lg" : ""}${solid ? " solid" : ""}`}
      style={seg ? { ["--seg" as string]: seg } : undefined}
      role="progressbar"
      aria-valuenow={Math.round(value)}
      aria-valuemin={0}
      aria-valuemax={Math.round(max)}
    >
      <i style={{ ["--w" as string]: `${w}%`, ...(fill ? { ["--fill" as string]: fill } : {}) }} />
    </div>
  );
}

/* --------------------------------------------------- masthead level */

export function LevelChip() {
  const p = useProgress();
  const level = p?.level ?? 1;
  const floor = p?.levelFloor ?? 0;
  const next = p?.levelNext ?? 1500;
  const xp = p?.xp ?? 0;
  return (
    <Link href="/ascent/" className="lvchip" aria-label={`Level ${level}, ${p?.rank ?? "ROOKIE"}. Open the climb`}>
      <span className="lvhex">{level}</span>
      <span style={{ display: "flex", flexDirection: "column", gap: 6, minWidth: 78 }}>
        <span className="mono" style={{ fontSize: 10.5, fontWeight: 600, lineHeight: 1, letterSpacing: ".14em" }}>{p?.rank ?? "ROOKIE"}</span>
        <Bar value={xp - floor} max={next - floor} small />
      </span>
    </Link>
  );
}

/* ------------------------------------------------------------ countdown */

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

/* ------------------------------------------------------------ player card */

export const FRAME_CLASS: Record<string, string> = { "f-silver": "frame-steel", "f-gold": "frame-brass", "f-holo": "frame-molten", "f-cosmic": "frame-supernova" };

function IdStat({ label, value, color }: { label: string; value: string; color?: string }) {
  return (
    <div className="idstat">
      <span>{label}</span>
      <b style={color ? { color } : undefined}>{value}</b>
    </div>
  );
}

export function IdPlate() {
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
    <div className={`idplate ${frame}`} style={{ maxWidth: 460, width: "100%" }}>
      <div className="idplate-inner">
        <div style={{ position: "relative", height: 230, overflow: "hidden", background: "radial-gradient(70% 80% at 70% 80%, rgba(255,138,31,.45), rgba(255,59,15,.12) 55%, transparent 75%), linear-gradient(180deg, #1d1512, #0c0807)" }}>
          <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(243,234,220,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(243,234,220,.06) 1px, transparent 1px)", backgroundSize: "24px 24px", maskImage: "linear-gradient(180deg, transparent 20%, #000)" }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/char-trimmed.png" alt="" width={150} height={193} style={{ position: "absolute", right: -18, bottom: -12, imageRendering: "pixelated", height: 214, width: "auto", filter: "drop-shadow(0 8px 0 rgba(0,0,0,.55))" }} />
          <span className="tag tag-heat" style={{ position: "absolute", top: 16, left: 16 }}>S01 · PLAYER CARD</span>
          <div style={{ position: "absolute", left: 16, bottom: 14 }}>
            <div className="k-label">LEVEL</div>
            <div className="display heat-text" style={{ fontSize: 84, lineHeight: 0.85 }} aria-label={`Level ${level}`}>{String(level).padStart(2, "0")}</div>
          </div>
        </div>
        <div style={{ padding: "18px 20px 20px" }}>
          <div className="k-label">PLAYER · THIS BROWSER</div>
          <div className="display" style={{ fontSize: "clamp(24px, 3.2vw, 32px)", marginTop: 8 }}>{title}</div>
          <div className="mono" style={{ fontWeight: 600, fontSize: 12, letterSpacing: ".08em", color: "var(--slag)", marginTop: 8 }}>
            {p?.rank ?? "ROOKIE"} · LV {level}
            {p?.nextRank ? ` · NEXT RANK ${p.nextRank}` : " · TOP RANK"}
          </div>
          <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontWeight: 600, fontSize: 12, margin: "18px 0 7px" }}>
            <span>XP {n(xp)}</span>
            <span style={{ color: "var(--slag)" }}>LV {level + 1} AT {n(next)}</span>
          </div>
          <Bar value={xp - floor} max={next - floor} large />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 6, marginTop: 16 }}>
            <IdStat label="HI-SCORE" value={played ? n(p!.best) : "—"} />
            <IdStat label="BEST WAVE" value={played ? String(p!.totals.bestWave) : "—"} />
            <IdStat label="STREAK" value={played ? `${p!.streak}D` : "—"} color={played && p!.streak > 0 ? "var(--flare)" : undefined} />
            <IdStat label="RUNS" value={played ? n(p!.plays) : "—"} />
            <IdStat label="ENTITY KOs" value={played ? n(p!.totals.bosses) : "—"} />
            <IdStat label="Z COINS" value={played ? n(p!.totals.coins) : "—"} />
          </div>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, marginTop: 16, paddingTop: 14, borderTop: "1px dashed rgba(243,234,220,.18)" }}>
            <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 600, fontSize: 12, letterSpacing: ".08em" }}>
              <span className={blaster.color === "prism" ? "prism" : ""} style={{ width: 14, height: 16, display: "inline-block", clipPath: "polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%)", ...(blaster.color === "prism" ? {} : { background: blaster.color }) }} aria-hidden="true" />
              {blaster.name}
            </span>
            <span className="mono" style={{ fontSize: 10, fontWeight: 600, letterSpacing: ".18em", color: "var(--slag)" }}>ZB · PRINT RUN · S01</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ loadout */

function Group({ label, note, children }: { label: string; note?: string; children: React.ReactNode }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10, marginBottom: 12, paddingBottom: 10, borderBottom: "1px solid var(--line)" }}>
        <span className="k-label" style={{ color: "var(--fg)" }}>{label}</span>
        {note && <span className="mono" style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".1em", color: "var(--muted)" }}>{note}</span>}
      </div>
      {children}
    </div>
  );
}

function EquipRows({ p }: { p: Progress }) {
  const blasters = [DEFAULT_BLASTER, ...PASS.filter((r) => r.kind === "blaster")];
  const titles = PASS.filter((r) => r.kind === "title");
  const frames = [{ id: "f-basic", name: "PLAIN INK", level: 1 }, ...PASS.filter((r) => r.kind === "frame")];
  const blasterNow = rewardById(p.equip.blaster) ?? DEFAULT_BLASTER;
  return (
    <div style={{ display: "grid", gap: 26 }}>
      <Group label="BLASTER" note={`EQUIPPED · ${blasterNow.name}`}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
          {blasters.map((b) => {
            const unlocked = b.level <= p.level;
            const on = p.equip.blaster === b.id;
            return (
              <span key={b.id} className={`swatch-wrap${on ? " on" : ""}`}>
                <button
                  type="button"
                  className={`swatch${b.color === "prism" ? " prism" : ""}`}
                  style={b.color === "prism" ? undefined : { background: b.color }}
                  aria-pressed={on}
                  disabled={!unlocked}
                  onClick={() => equip("blaster", b.id)}
                  title={unlocked ? b.name : `${b.name} · unlocks at level ${b.level}`}
                  aria-label={unlocked ? `Equip ${b.name}` : `${b.name}, locked until level ${b.level}`}
                />
              </span>
            );
          })}
        </div>
        <div style={{ fontSize: 14, color: "var(--fg-2)", marginTop: 10 }}>The game paints every shot you fire in this colour.</div>
      </Group>
      <Group label="TITLE">
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          <button type="button" className="tag" onClick={() => equip("title", null)} aria-pressed={p.equip.title === null}>
            RANK
          </button>
          {titles.map((t) => {
            const unlocked = t.level <= p.level;
            return (
              <button key={t.id} type="button" disabled={!unlocked} className="tag" onClick={() => equip("title", t.id)} title={unlocked ? t.name : `Unlocks at level ${t.level}`} aria-pressed={p.equip.title === t.id}>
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
            return (
              <button key={f.id} type="button" disabled={!unlocked} className="tag" onClick={() => equip("frame", f.id)} title={unlocked ? f.name : `Unlocks at level ${f.level}`} aria-pressed={p.equip.frame === f.id}>
                {!unlocked && <Lock size={12} />} {f.name.replace(" FRAME", "")}
              </button>
            );
          })}
        </div>
      </Group>
    </div>
  );
}

export function Loadout({ onPlay }: { onPlay: () => void }) {
  const p = useProgress();
  const played = (p?.plays ?? 0) > 0;
  return (
    <div className="plate pad" style={{ height: "100%" }}>
      <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 10, flexWrap: "wrap" }}>
        <div className="display" style={{ fontSize: 36 }}>LOADOUT</div>
        <span className="tag tag-ghost">COSMETIC ONLY</span>
      </div>
      <p style={{ margin: "10px 0 26px", color: "var(--fg-2)", lineHeight: 1.55 }}>
        Everything you unlock on the climb lands here. Locked pieces show the level they open at.
      </p>
      {p ? <EquipRows p={p} /> : <div style={{ height: 220 }} />}
      {!played && (
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 12, marginTop: 26, padding: 16, background: "var(--char)", color: "var(--bone)", border: "1px solid rgba(243,234,220,.12)" }}>
          <span style={{ fontWeight: 600 }}>No runs yet. Your card fills in the moment you finish one.</span>
          <button type="button" className="btn btn-sm btn-heat" onClick={onPlay}>PLAY</button>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------ dares (ops) */

const OP_COLORS = ["var(--flare)", "var(--coolant)", "var(--solar)"];

export function Ops() {
  const p = useProgress();
  const missions = p?.missions ?? [];
  const done = missions.filter((m) => m.done).length;
  return (
    <div>
      <div className="plate plate-flat" style={{ display: "flex", flexWrap: "wrap", gap: 14, alignItems: "center", justifyContent: "space-between", padding: "14px 18px", marginBottom: 16 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 14 }}>
          <span className="display" style={{ fontSize: 26 }}>{done}/3 CLEARED</span>
          {p?.missionsAll ? <span className="tag tag-heat">CLEAN SHEET · +500 XP</span> : <span className="tag tag-ghost">DO ALL 3 FOR +500 XP</span>}
        </div>
        <div className="mono" style={{ fontWeight: 600, fontSize: 12, letterSpacing: ".1em" }}>
          NEW DARES IN <span style={{ color: "var(--flare)" }}><Countdown /></span> <span style={{ color: "var(--muted)" }}>UTC</span>
        </div>
      </div>
      <div className="ops">
        {(missions.length ? missions : [0, 1, 2].map((i) => ({ id: `s${i}`, name: "LOADING", desc: " ", done: false, cur: 0, goal: 1 }))).map((m, i) => (
          <div key={m.id} className={`plate op${m.done ? " done plate-hot" : ""}`}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
              <span className="mono" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontWeight: 600, fontSize: 11, letterSpacing: ".18em", color: "var(--muted)" }}>
                <Hex size={12} fill={OP_COLORS[i % 3]} />
                OP {pad(i + 1, 2)}
              </span>
              {m.done ? <span className="tag tag-heat"><Check size={12} bg="var(--yellow)" /> DONE</span> : <span className="tag">+300 XP</span>}
            </div>
            <div className="op-t">{m.name}</div>
            <p>{m.desc}</p>
            <Bar value={m.cur} max={m.goal} fill={m.done ? undefined : OP_COLORS[i % 3]} />
            <div className="mono" style={{ display: "flex", justifyContent: "space-between", fontWeight: 600, fontSize: 12, marginTop: 8, color: "var(--muted)" }}>
              <span>{n(m.cur)} / {n(m.goal)}</span>
              <span>{m.done ? "PAID OUT" : "LIVE"}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ badges */

function MedalIcon({ kind }: { kind: string }) {
  switch (kind) {
    case "entity":
      return <EntityMark size={34} color="var(--entity)" />;
    case "coin":
      return <Coin size={32} />;
    case "wave":
      return (
        <svg width={34} height={34} viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 15c3 0 3-4 6-4s3 4 6 4 3-4 6-4 2 2 2 2v8H2z" fill="var(--coolant)" stroke="var(--char)" strokeWidth={1.4} />
        </svg>
      );
    case "streak":
      return <Flame size={32} />;
    case "mission":
      return <Check size={30} />;
    case "combo":
      return <span className="display heat-text" style={{ fontSize: 22 }}>X4</span>;
    case "score":
      return <Star size={32} />;
    default:
      return <Bolt size={32} />;
  }
}

export function Medals() {
  const p = useProgress();
  const badges = p?.badges ?? [];
  const on = badges.filter((b) => b.unlocked).length;
  const total = badges.length || 13;
  return (
    <div>
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 18, marginBottom: 20 }}>
        <span className="display" style={{ fontSize: 26 }}>{on}/{total} EARNED</span>
        <div style={{ flex: "1 1 220px", maxWidth: 480 }}><Bar value={on} max={total} segments={total} large /></div>
      </div>
      <div className="medals">
        {badges.map((b, i) => (
          <div key={b.id} className={`medal ${b.unlocked ? "on" : "off"}`} title={b.desc}>
            <span className="mi">{pad(i + 1, 2)}</span>
            <div className="hexp">
              <div className="hexp-in">{b.unlocked ? <MedalIcon kind={b.icon} /> : <Lock size={22} color="rgba(243,234,220,.3)" />}</div>
            </div>
            <div className="mn">{b.name}</div>
            <div className="md">{b.desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------- run summary (game over) */

export function RunSummary({ r }: { r: { xpGained: number; missionsDone: string[]; missionDay: boolean; levelUp: number | null; levelFrom?: number; badgesUnlocked: string[] } }) {
  const lines: { t: string; cls: string }[] = [{ t: `+${n(r.xpGained)} XP`, cls: "tag-heat" }];
  for (const m of r.missionsDone) lines.push({ t: `OP CLEARED · ${m}`, cls: "tag-cool" });
  if (r.missionDay) lines.push({ t: "CLEAN SHEET · +500 XP", cls: "tag-heat" });
  if (r.levelUp) lines.push({ t: `LEVEL UP · LV ${r.levelUp}`, cls: "tag-solar" });
  if (r.levelUp && r.levelFrom) for (const u of PASS.filter((x) => x.level > r.levelFrom! && x.level <= r.levelUp!)) lines.push({ t: `UNLOCKED · ${u.name}`, cls: "tag-flare" });
  for (const b of r.badgesUnlocked) lines.push({ t: `BADGE · ${b}`, cls: "tag-magma" });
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
