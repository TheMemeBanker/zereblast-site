"use client";

import { useEffect, useState } from "react";
import EntityMark from "./EntityMark";
import { Bolt } from "./Brand";
import { useProgress } from "./useProgress";
import { pad } from "@/lib/progress";

/**
 * THE UNIT: the game's physical form in brand v3. A handheld with the Entity on its screen,
 * live readouts from the player's records, a d-pad and A/B for show. Click anywhere on it to boot.
 */
export default function Unit({ onStart }: { onStart: () => void }) {
  const p = useProgress();
  const [clock, setClock] = useState("--:--:--");
  useEffect(() => {
    const tick = () => setClock(new Date().toISOString().slice(11, 19));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  const best = p && p.plays > 0 ? pad(p.best) : "------";
  const wave = p && p.plays > 0 ? String(p.totals.bestWave).padStart(2, "0") : "00";
  const down = p ? p.totals.bosses : 0;
  return (
    <button type="button" className="unit" onClick={onStart} aria-label="Boot the unit and start ZEREBLAST">
      <i className="unit-screw" style={{ left: 6, top: 6 }} aria-hidden="true" />
      <i className="unit-screw" style={{ right: 6, top: 6 }} aria-hidden="true" />
      <i className="unit-screw" style={{ left: 6, bottom: 6 }} aria-hidden="true" />
      <i className="unit-screw" style={{ right: 6, bottom: 6 }} aria-hidden="true" />
      <div className="unit-head hud" style={{ fontSize: 7, letterSpacing: ".18em" }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8, color: "var(--bone-2)" }}>
          <span className="led" aria-hidden="true" /> ZB-03 · HANDHELD
        </span>
        <span className="num-tab" style={{ color: "var(--muted)" }}>{clock} UTC</span>
      </div>
      <div className="unit-screen">
        <div className="unit-scan" aria-hidden="true" />
        <div className="unit-readout top">
          <span>ENTITY DETECTED</span>
          <span style={{ color: "var(--red)" }}>WAVE {wave}</span>
        </div>
        <div className="unit-sigil" aria-hidden="true">
          <EntityMark size={128} color="var(--signal)" />
        </div>
        <div className="unit-band" aria-hidden="true" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/char-trimmed.png" alt="" className="unit-sprite" style={{ left: "8%", bottom: "11%", width: "17%" }} draggable={false} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/coin-trimmed.png" alt="" className="unit-sprite bob" style={{ right: "12%", top: "26%", width: "11%" }} draggable={false} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/powerup-trimmed.png" alt="" className="unit-sprite bob-2" style={{ right: "26%", bottom: "12%", width: "7%" }} draggable={false} />
        <div className="unit-readout bottom">
          <span>HI {best}</span>
          <span className="blink" style={{ color: "var(--amber)" }}>PRESS START</span>
        </div>
      </div>
      <div className="unit-controls" aria-hidden="true">
        <div className="dpad"><i /><i /><i /></div>
        <div className="hud" style={{ fontSize: 6, letterSpacing: ".18em", color: "var(--muted)", textAlign: "center", lineHeight: 2 }}>
          FIXED SHOOTER · 3 LIVES<br />ENTITY EVERY 4TH WAVE
        </div>
        <div className="ab"><span className="b">B</span><span className="a">A</span></div>
      </div>
      <div className="unit-foot">
        <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}><Bolt size={9} /> ZEREBLAST</span>
        <span style={{ color: "var(--signal)" }}>ENTITIES DOWN {String(down).padStart(3, "0")}</span>
      </div>
    </button>
  );
}
