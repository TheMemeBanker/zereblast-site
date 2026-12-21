"use client";

import { Arrow, Bolt, Emblem } from "./Brand";
import { usePlay } from "./Play";
import { IdPlate, Loadout } from "./Progression";
import { useProgress } from "./useProgress";

const n = (v: number) => v.toLocaleString("en-US");

/* ------------------------------------------------------------ /play */

export function LaunchPad() {
  const start = usePlay();
  const p = useProgress();
  const last = p?.runs?.length ? p.runs[p.runs.length - 1] : null;
  return (
    <div className="plate plate-hot split" style={{ overflow: "hidden" }}>
      <div style={{ position: "relative", display: "grid", placeItems: "center", minHeight: 340, padding: 30, background: "radial-gradient(55% 60% at 50% 50%, rgba(255,138,31,.25), transparent 72%)", borderRight: "1px solid var(--line)" }}>
        <button type="button" onClick={start} aria-label="Ignite a run" style={{ background: "none", border: 0, padding: 0, cursor: "pointer" }}>
          <Emblem size={280} spin />
        </button>
      </div>
      <div className="pad" style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 18 }}>
        <div className="eyebrow">READY ON THE PAD</div>
        <div className="display" style={{ fontSize: "clamp(34px, 4.4vw, 58px)" }}>
          ONE TAP TO <span className="heat-text">IGNITE</span>
        </div>
        <p className="lede" style={{ fontSize: 16 }}>
          The game opens right here and closes back to this page. Three lives, a new wave every fifteen seconds, the Entity every fourth wave. Your run is saved the moment it ends.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <button type="button" className="btn btn-heat btn-xl btn-shine pulse" onClick={start}>
            <Bolt size={20} color="var(--char)" /> IGNITE A RUN <Arrow />
          </button>
        </div>
        <div className="mono" style={{ fontSize: 12, fontWeight: 600, letterSpacing: ".1em", color: "var(--muted)" }}>
          {last ? `LAST RUN · ${n(last.score)} PTS · WAVE ${last.wave} · ${last.d}` : "NO RUNS YET IN THIS BROWSER"}
        </div>
      </div>
    </div>
  );
}

export function Bests() {
  const p = useProgress();
  const played = (p?.plays ?? 0) > 0;
  const cells: [string, string][] = [
    ["HI-SCORE", played ? n(p!.best) : "—"],
    ["BEST WAVE", played ? String(p!.totals.bestWave) : "—"],
    ["BEST COMBO", played && p!.totals.bestCombo ? `${p!.totals.bestCombo}` : "—"],
    ["ENTITIES DOWN", played ? n(p!.totals.bosses) : "—"],
    ["Z COINS", played ? n(p!.totals.coins) : "—"],
    ["RUNS", played ? n(p!.plays) : "—"],
  ];
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 180px), 1fr))", gap: 12 }}>
      {cells.map(([k, v], i) => (
        <div key={k} className={`plate pad${i === 0 ? " plate-hot" : ""}`}>
          <div className="k-label">{k}</div>
          <div className={`display${i === 0 && played ? " heat-text" : ""}`} style={{ fontSize: "clamp(28px, 3.2vw, 44px)", marginTop: 12 }}>{v}</div>
        </div>
      ))}
    </div>
  );
}

export function RunLog() {
  const p = useProgress();
  const runs = [...(p?.runs ?? [])].reverse().slice(0, 15);
  const top = runs.reduce((m, r) => Math.max(m, r.score), 0);
  if (!p) return <div className="plate" style={{ height: 200 }} />;
  if (!runs.length)
    return (
      <div className="plate pad" style={{ textAlign: "center" }}>
        <div className="display" style={{ fontSize: 26 }}>THE LOG IS EMPTY</div>
        <p style={{ color: "var(--fg-2)", margin: "10px 0 0" }}>Finish a run and it shows up here: score, wave, coins, Entities and your best combo.</p>
      </div>
    );
  return (
    <div className="plate" style={{ overflowX: "auto" }}>
      <table className="runlog">
        <thead>
          <tr>
            <th style={{ paddingLeft: 20 }}>#</th>
            <th>DATE (UTC)</th>
            <th>SCORE</th>
            <th>WAVE</th>
            <th className="hide-xs">COINS</th>
            <th className="hide-xs">ENTITIES</th>
            <th className="hide-xs" style={{ paddingRight: 20 }}>COMBO</th>
          </tr>
        </thead>
        <tbody>
          {runs.map((r, i) => (
            <tr key={i} className={r.score === top && top > 0 ? "best" : undefined}>
              <td style={{ paddingLeft: 20, color: "var(--muted)" }}>{String(i + 1).padStart(2, "0")}</td>
              <td>{r.d}</td>
              <td className="sc">{n(r.score)}</td>
              <td>{r.wave}</td>
              <td className="hide-xs">{r.coins}</td>
              <td className="hide-xs">{r.bosses}</td>
              <td className="hide-xs" style={{ paddingRight: 20 }}>{r.combo ?? "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ------------------------------------------------------------ /daily */

export function BurnStreak() {
  const p = useProgress();
  const set = new Set(p?.days ?? []);
  const today = p?.today ?? null;
  const days: { d: string; label: string }[] = [];
  if (today) {
    const t = Date.parse(today + "T00:00:00Z");
    for (let i = 13; i >= 0; i--) {
      const d = new Date(t - i * 86400000).toISOString().slice(0, 10);
      days.push({ d, label: d.slice(8, 10) });
    }
  }
  const streak = p?.streak ?? 0;
  return (
    <div className="plate pad">
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: 14, marginBottom: 22 }}>
        <div>
          <div className="eyebrow">BURN STREAK</div>
          <div className="display" style={{ fontSize: "clamp(40px, 5vw, 64px)", marginTop: 12 }}>
            <span className={streak > 0 ? "heat-text" : undefined}>{streak}</span> {streak === 1 ? "DAY" : "DAYS"}
          </div>
        </div>
        <p style={{ margin: 0, color: "var(--fg-2)", maxWidth: 380 }}>Finish one run on a UTC day to keep it burning. Miss a day and it starts over. Medals land at 3 and 7 days.</p>
      </div>
      <div className="cal" aria-label="The last 14 days">
        {(days.length ? days : Array.from({ length: 14 }, (_, i) => ({ d: `x${i}`, label: "" }))).map((x) => (
          <div key={x.d} className={`d${set.has(x.d) ? " on" : ""}${x.d === today ? " today" : ""}`} title={x.d}>
            {x.label}
          </div>
        ))}
      </div>
      <div className="cal-legend">
        <span>◆ LAST 14 DAYS</span>
        <span style={{ color: "var(--flare)" }}>■ PLAYED</span>
        <span>TODAY = LAST CELL</span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------ /armory */

export function ArmoryBay() {
  const start = usePlay();
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 360px), 1fr))", gap: "clamp(20px, 3vw, 40px)", alignItems: "start" }}>
      <div style={{ display: "grid", justifyItems: "center" }}>
        <IdPlate />
      </div>
      <Loadout onPlay={start} />
    </div>
  );
}
