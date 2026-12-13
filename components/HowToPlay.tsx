import EntityMark from "./EntityMark";

function Key({ k }: { k: string }) {
  return <kbd className="key">{k}</kbd>;
}

/** A glitch block as the game draws it: coloured shell, dark core, flickering cells. */
function Block({ color, size = 34, big }: { color: string; size?: number; big?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="0" y="0" width="14" height="14" fill={color} />
      <rect x="2" y="2" width="10" height="10" fill="#08080a" />
      <rect x="3" y="3" width="2" height="2" fill={color} />
      <rect x="7" y="3" width="2" height="2" fill={color} />
      <rect x="5" y="6" width="2" height="2" fill={color} />
      <rect x="9" y="6" width="2" height="2" fill={color} />
      <rect x="3" y="9" width="2" height="2" fill={color} />
      <rect x="8" y="9" width="3" height="2" fill={color} />
      {big && <rect x="1" y="0" width="11" height="1" fill="#fff" />}
    </svg>
  );
}

const STEPS = [
  { n: "01", title: "HIT PLAY", body: "The game opens right here. No account, no download, no wallet. Keyboard or touch." },
  { n: "02", title: "COMBO & UPGRADE", body: "You fire on your own. Chain kills for up to x4 points, and pick a new upgrade every third wave to build your run." },
  { n: "03", title: "CLIMB", body: "Every point is XP. Contracts, honors and the supply drop stack on top. Levels move you up the ladder." },
];

const ROSTER: { name: string; what: string; pts: string; icon: React.ReactNode }[] = [
  { name: "GLITCH BLOCK", what: "Falls and sways. One shot.", pts: "100 PTS · MORE EVERY 2 WAVES", icon: <Block color="#8a5cff" /> },
  { name: "BIG BLOCK", what: "Three shots, heavier. From wave 2.", pts: "350 PTS · MORE EVERY 2 WAVES", icon: <Block color="#ff3b2f" big /> },
  // eslint-disable-next-line @next/next/no-img-element
  { name: "Z COIN", what: "Drops from kills. Catch it.", pts: "+500 PTS", icon: <img src="/coin-trimmed.png" alt="" width={34} height={34} style={{ imageRendering: "pixelated" }} /> },
  // eslint-disable-next-line @next/next/no-img-element
  { name: "POWER UP", what: "Spread shot + double fire rate for 8 s. One is guaranteed early.", pts: "", icon: <img src="/powerup-trimmed.png" alt="" width={24} height={34} style={{ imageRendering: "pixelated" }} /> },
  { name: "THE ENTITY", what: "Breaches every 4th wave and drops blocks from the top. Touching it costs a life.", pts: "2,500 PTS × WAVE + COIN SHOWER", icon: <EntityMark size={36} /> },
];

export default function HowToPlay() {
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: 1, border: "2px solid var(--jet)", background: "var(--line)" }}>
        {STEPS.map((s) => (
          <div key={s.n} style={{ padding: "22px 22px 24px", background: "var(--paper)" }}>
            <div className="step-num">STEP {s.n}</div>
            <div className="step-big" style={{ marginTop: 10 }}>
              {s.title.split(" ")[0]}
              {s.title.includes(" ") && <i> {s.title.split(" ").slice(1).join(" ")}</i>}
            </div>
            <p style={{ margin: "12px 0 0", lineHeight: 1.5, color: "var(--ink-2)" }}>{s.body}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))", gap: 16 }}>
        <div className="panel" style={{ padding: 22 }}>
          <div className="display" style={{ fontSize: 30 }}>CONTROLS</div>
          <div style={{ marginTop: 14, display: "grid", gap: 12, fontWeight: 600 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}><Key k="←" /><Key k="→" /> or <Key k="A" /><Key k="D" /> move</div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}><Key k="P" /> pause <Key k="ESC" /> quit</div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}><Key k="TOUCH" /> drag anywhere on the screen to steer</div>
          </div>
          <div className="display" style={{ fontSize: 30, marginTop: 24 }}>RULES</div>
          <ol style={{ margin: "12px 0 0", padding: 0, listStyle: "none", display: "grid", gap: 10, color: "var(--ink-2)", lineHeight: 1.5 }}>
            {[
              <>Three lives. A hit costs one, and so does a block that reaches the floor.</>,
              <>A new wave every 15 seconds: faster, denser, bigger.</>,
              <>Every fourth wave, the Entity breaches.</>,
              <><b style={{ color: "var(--jet)" }}>Combos:</b> chain kills fast. Every 5 in a row adds x0.5 to your points, up to x4. Getting hit resets it.</>,
              <><b style={{ color: "var(--jet)" }}>Upgrades:</b> every third wave, pick 1 of 3: rapid fire, twin shot, piercing, coin magnet, extra life or turbo. They stack.</>,
            ].map((li, i) => (
              <li key={i} style={{ display: "grid", gridTemplateColumns: "28px 1fr", gap: 8 }}>
                <span className="mono" style={{ fontWeight: 700, fontSize: 12, color: "var(--muted)", paddingTop: 3 }}>{String(i + 1).padStart(2, "0")}</span>
                <span>{li}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="panel" style={{ padding: 22 }}>
          <div className="display" style={{ fontSize: 30 }}>THE ROSTER</div>
          <div style={{ marginTop: 8 }}>
            {ROSTER.map((r, i) => (
              <div key={r.name} style={{ display: "grid", gridTemplateColumns: "56px 1fr", gap: 14, alignItems: "center", padding: "12px 0", borderTop: i ? "1px solid var(--line)" : "none" }}>
                <div style={{ display: "grid", placeItems: "center", width: 56, height: 56, background: "#08080a" }}>{r.icon}</div>
                <div>
                  <div className="display" style={{ fontSize: 21 }}>{r.name}</div>
                  <div style={{ fontSize: 14, lineHeight: 1.4, color: "var(--ink-2)", marginTop: 3 }}>{r.what}</div>
                  {r.pts && <div className="mono" style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".08em", color: "var(--muted)", marginTop: 4 }}>{r.pts}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
