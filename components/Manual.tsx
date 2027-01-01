import EntityMark from "./EntityMark";
import { PERKS } from "@/lib/perks";

function Key({ k }: { k: string }) {
  return <kbd className="key">{k}</kbd>;
}

/** A glitch block as the game draws it: coloured shell, dark core, flickering cells. */
function Block({ color, size = 38, big }: { color: string; size?: number; big?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 14 14" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="0" y="0" width="14" height="14" fill={color} />
      <rect x="2" y="2" width="10" height="10" fill="#0a0605" />
      <rect x="3" y="3" width="2" height="2" fill={color} />
      <rect x="7" y="3" width="2" height="2" fill={color} />
      <rect x="5" y="6" width="2" height="2" fill={color} />
      <rect x="9" y="6" width="2" height="2" fill={color} />
      <rect x="3" y="9" width="2" height="2" fill={color} />
      <rect x="8" y="9" width="3" height="2" fill={color} />
      {big && <rect x="1" y="0" width="11" height="1" fill="#ffffff" />}
    </svg>
  );
}

export const STEPS = [
  { n: "01", title: "PRESS START", body: "The game opens over whatever page you're on. No account, no download, no wallet. Keyboard or touch." },
  { n: "02", title: "CHAIN + BUILD", body: "You fire on your own. Chain kills for up to x4 points and pick an upgrade every third wave to build the run." },
  { n: "03", title: "CLIMB", body: "Every point is XP. Dares, badges and the daily crate stack on top. Levels unlock blasters, titles and frames." },
];

export function Steps() {
  return (
    <div className="loop">
      {STEPS.map((s) => (
        <div key={s.n} className="plate plate-hot">
          <div className="step-n heat-text">{s.n}</div>
          <div className="step-t">{s.title}</div>
          <p>{s.body}</p>
        </div>
      ))}
    </div>
  );
}

export function Controls() {
  return (
    <div className="plate pad">
      <div className="display" style={{ fontSize: 28 }}>CONTROLS</div>
      <div style={{ marginTop: 18, display: "grid", gap: 14, fontWeight: 500 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}><Key k="←" /><Key k="→" /> or <Key k="A" /><Key k="D" /> move</div>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}><Key k="1" /><Key k="2" /><Key k="3" /> pick an upgrade</div>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}><Key k="P" /> pause <Key k="ESC" /> quit</div>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 6 }}><Key k="TOUCH" /> drag anywhere on the screen to steer</div>
      </div>
      <div className="display" style={{ fontSize: 28, marginTop: 30 }}>RULES</div>
      <ol style={{ margin: "16px 0 0", padding: 0, listStyle: "none", display: "grid", gap: 12, color: "var(--fg-2)", lineHeight: 1.55 }}>
        {[
          <>Three lives. A hit costs one, and so does a block that reaches the floor.</>,
          <>A new wave every 15 seconds: faster, denser, bigger.</>,
          <>Every fourth wave, the Entity breaches.</>,
          <><b style={{ color: "var(--fg)" }}>Combos:</b> chain kills fast. Every 5 in a row adds x0.5 to your points, up to x4. Getting hit resets it.</>,
          <><b style={{ color: "var(--fg)" }}>Upgrades:</b> every third wave, pick 1 of 3. They stack for the rest of the run.</>,
        ].map((li, i) => (
          <li key={i} style={{ display: "grid", gridTemplateColumns: "30px 1fr", gap: 8 }}>
            <span className="mono" style={{ fontWeight: 600, fontSize: 12, color: "var(--flare)", paddingTop: 3 }}>{String(i + 1).padStart(2, "0")}</span>
            <span>{li}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

const ROSTER: { name: string; what: string; pts: string; icon: React.ReactNode }[] = [
  { name: "GLITCH BLOCK", what: "Falls and sways. One shot.", pts: "100 PTS · MORE EVERY 2 WAVES", icon: <Block color="#ff3d8b" /> },
  { name: "BIG BLOCK", what: "Three shots, heavier. From wave 2.", pts: "350 PTS · MORE EVERY 2 WAVES", icon: <Block color="#2b59ff" big /> },
  // eslint-disable-next-line @next/next/no-img-element
  { name: "Z COIN", what: "Drops from kills. Catch it.", pts: "+500 PTS", icon: <img src="/coin-trimmed.png" alt="" width={36} height={36} style={{ imageRendering: "pixelated" }} /> },
  // eslint-disable-next-line @next/next/no-img-element
  { name: "POWER UP", what: "Spread shot + double fire rate for 8 s. One is guaranteed early.", pts: "", icon: <img src="/powerup-trimmed.png" alt="" width={26} height={36} style={{ imageRendering: "pixelated" }} /> },
  { name: "THE ENTITY", what: "Breaches every 4th wave and drops blocks from the top. Touching it costs a life.", pts: "2,500 PTS × WAVE + COIN SHOWER", icon: <EntityMark size={40} /> },
];

export function Roster() {
  return (
    <div className="plate pad">
      <div className="display" style={{ fontSize: 28 }}>THE CAST</div>
      <div style={{ marginTop: 10 }}>
        {ROSTER.map((r) => (
          <div key={r.name} className="roster-row">
            <div className="roster-icon">{r.icon}</div>
            <div>
              <div className="display display-8" style={{ fontSize: 17 }}>{r.name}</div>
              <div style={{ fontSize: 15, lineHeight: 1.45, color: "var(--fg-2)", marginTop: 4 }}>{r.what}</div>
              {r.pts && <div className="mono" style={{ fontSize: 11, fontWeight: 600, letterSpacing: ".1em", color: "var(--flare)", marginTop: 6 }}>{r.pts}</div>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function Perks() {
  return (
    <div className="perks">
      {PERKS.map((p) => (
        <div key={p.id} className="plate perk">
          <span className="sw" style={{ background: p.color }} aria-hidden="true" />
          <div>
            <div className="display display-8" style={{ fontSize: 16 }}>{p.name}</div>
            <div style={{ fontSize: 14, color: "var(--fg-2)", marginTop: 4, lineHeight: 1.45 }}>{p.desc}</div>
            <div className="mono" style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: ".14em", color: "var(--muted)", marginTop: 8 }}>
              {p.max >= 99 ? "STACKS · CAPPED AT 5 LIVES" : `STACKS UP TO ${p.max}`}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ScoreTable() {
  const rows: [string, string][] = [
    ["Glitch block", "100 + more every 2 waves"],
    ["Big block", "350 + more every 2 waves"],
    ["Z coin", "+500"],
    ["The Entity", "2,500 × wave scaling"],
    ["Combo", "x0.5 per 5-kill chain, max x4"],
    ["XP from a run", "1 XP per point scored"],
    ["Each dare done", "+300 XP"],
    ["Clean sheet (all 3 dares)", "+500 XP"],
    ["Daily crate", "+150 to 450 XP (1 in 20: 1,000)"],
  ];
  return (
    <div className="plate pad">
      <div className="display" style={{ fontSize: 28 }}>SCORING + XP</div>
      <table className="score-table" style={{ marginTop: 12 }}>
        <tbody>
          {rows.map(([a, b]) => (
            <tr key={a}>
              <td>{a}</td>
              <td>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export const FAQ: [string, string][] = [
  ["Do I need an account or a wallet?", "No. ZEREBLAST runs in your browser. There is no sign-up, no download and nothing to connect to play."],
  ["Where are my records stored?", "In this browser's local storage, and nowhere else. Clearing site data, switching browsers or using a private window starts you fresh. Nothing is uploaded."],
  ["Can I buy XP or unlocks?", "No. Every level, blaster, title, frame and badge comes from playing. There is nothing for sale in the game."],
  ["When do the dares and the crate reset?", "Every day at 00:00 UTC. The countdown in the top bar shows exactly how long is left."],
  ["What keeps my streak alive?", "Finishing at least one run on a UTC day. Opening the daily crate tops up XP but does not count toward the streak."],
  ["What is the $ZEREBRO reserve?", "A wallet of $ZEREBRO set aside for holders and daily players, planned to be claimed on-chain at game launch. The Reserve page reads the balance live from the chain. It is a plan, not a guarantee."],
];

export function Faq() {
  return (
    <div className="faq">
      {FAQ.map(([q, a]) => (
        <details key={q}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
