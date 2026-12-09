import EntityMark from "./EntityMark";

function Key({ k }: { k: string }) {
  return <kbd className="key">{k}</kbd>;
}

/** A glitch block as the game draws it: coloured shell, dark core, flickering cells. */
function Block({ color, size = 34, big }: { color: string; size?: number; big?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="0" y="0" width="14" height="14" fill={color} />
      <rect x="2" y="2" width="10" height="10" fill="#140636" />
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
  { n: "1", bg: "var(--gold)", title: "HIT PLAY", body: "The game opens right here. No account, no download, no wallet. Keyboard or touch." },
  { n: "2", bg: "var(--pink)", title: "COMBO & UPGRADE", body: "You fire on your own. Chain kills for up to x4 points, and pick a new upgrade every third wave to build your run." },
  { n: "3", bg: "var(--mint)", title: "LOOT & LEVEL", body: "Every point is XP. Quests, trophies and the daily drop stack on top. Levels unlock the Blast Pass." },
];

const ROSTER: { name: string; what: string; pts: string; icon: React.ReactNode }[] = [
  { name: "GLITCH BLOCK", what: "Falls and sways. One shot.", pts: "100 PTS · MORE EVERY 2 WAVES", icon: <Block color="#ff3d7f" /> },
  { name: "BIG BLOCK", what: "Three shots, heavier. From wave 2.", pts: "350 PTS · MORE EVERY 2 WAVES", icon: <Block color="#ff5a36" big /> },
  // eslint-disable-next-line @next/next/no-img-element
  { name: "Z COIN", what: "Drops from kills. Catch it.", pts: "+500 PTS", icon: <img src="/coin-trimmed.png" alt="" width={34} height={34} style={{ imageRendering: "pixelated" }} /> },
  // eslint-disable-next-line @next/next/no-img-element
  { name: "POWER UP", what: "Spread shot + double fire rate for 8 s. One is guaranteed early.", pts: "", icon: <img src="/powerup-trimmed.png" alt="" width={24} height={34} style={{ imageRendering: "pixelated" }} /> },
  { name: "THE ENTITY", what: "Breaches every 4th wave and drops blocks from the top. Touching it costs a life.", pts: "2,500 PTS × WAVE + COIN SHOWER", icon: <EntityMark size={36} /> },
];

export default function HowToPlay() {
  return (
    <div style={{ display: "grid", gap: 22 }}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 250px), 1fr))", gap: 18 }}>
        {STEPS.map((s, i) => (
          <div key={s.n} className="card" style={{ padding: 22, transform: `rotate(${[-1, 0.8, -0.6][i]}deg)` }}>
            <div className="step-num" style={{ background: s.bg }}>{s.n}</div>
            <div className="display" style={{ fontSize: 28, marginTop: 14 }}>{s.title}</div>
            <p style={{ margin: "8px 0 0", lineHeight: 1.5, color: "var(--ink-2)" }}>{s.body}</p>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 18 }}>
        <div className="card" style={{ padding: 22 }}>
          <div className="display" style={{ fontSize: 24 }}>CONTROLS</div>
          <div style={{ marginTop: 14, display: "grid", gap: 12, fontWeight: 600 }}>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}><Key k="←" /><Key k="→" /> or <Key k="A" /><Key k="D" /> move</div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}><Key k="P" /> pause <Key k="ESC" /> quit</div>
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}><Key k="TOUCH" /> drag anywhere on the screen to steer</div>
          </div>
          <div className="display" style={{ fontSize: 24, marginTop: 22 }}>RULES</div>
          <ul style={{ margin: "10px 0 0", paddingLeft: 20, lineHeight: 1.65, color: "var(--ink-2)", listStyle: "disc" }}>
            <li>Three lives. A hit costs one, and so does a block that reaches the floor.</li>
            <li>A new wave every 15 seconds: faster, denser, bigger.</li>
            <li>Every fourth wave, the Entity breaches.</li>
            <li><b>Combos:</b> chain kills fast. Every 5 in a row adds x0.5 to your points, up to x4. Getting hit resets it.</li>
            <li><b>Upgrades:</b> every third wave, pick 1 of 3: rapid fire, twin shot, piercing, coin magnet, extra life or turbo. They stack.</li>
          </ul>
        </div>
        <div className="card" style={{ padding: 22 }}>
          <div className="display" style={{ fontSize: 24 }}>WHO&apos;S WHO</div>
          <div style={{ marginTop: 6 }}>
            {ROSTER.map((r, i) => (
              <div key={r.name} style={{ display: "grid", gridTemplateColumns: "54px 1fr", gap: 14, alignItems: "center", padding: "12px 0", borderTop: i ? "2px dashed rgba(27,11,58,.15)" : "none" }}>
                <div style={{ display: "grid", placeItems: "center", width: 54, height: 54, borderRadius: 14, background: "#140636", border: "3px solid var(--ink)" }}>{r.icon}</div>
                <div>
                  <div className="display" style={{ fontSize: 18 }}>{r.name}</div>
                  <div style={{ fontSize: 14, lineHeight: 1.4, color: "var(--ink-2)", marginTop: 2 }}>{r.what}</div>
                  {r.pts && <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".06em", color: "var(--grape)", marginTop: 3 }}>{r.pts}</div>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
