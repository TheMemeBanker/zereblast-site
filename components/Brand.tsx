/**
 * ZEREBLAST brand v5 — BLAST LEAGUE.
 *
 * Mark: a volt number plate, slanted like a race number, with a jet Z cut
 * by a speed notch and a reticle dot. Reads at 16 px.
 * Wordmark: condensed caps, slanted; ZERE in ink and BLAST knocked out of a
 * volt plate. `tone="dark"` flips the ink to white for jet backgrounds.
 * Small icons used across the site (bolt, coin, flame, star, lock, check,
 * the supply crate). Flat fills, jet strokes, no gradients.
 */

const JET = "var(--jet)";

/** The plate: a parallelogram leaning forward, one corner chamfered. */
const PLATE = "M14 6 H60 L50 58 H4 Z";

export function Mark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d={PLATE} fill="var(--volt)" stroke={JET} strokeWidth={3} strokeLinejoin="miter" />
      {/* Z: top bar, diagonal, bottom bar, sheared to match the plate */}
      <path d="M20 15 H47 L45.6 22 L28.5 42 H42 L40.6 49 H13.5 L15 42 L32 22 H18.6 Z" fill={JET} />
      {/* speed notch through the diagonal */}
      <path d="M12.5 31.5 H52" stroke="var(--volt)" strokeWidth={3} />
      {/* reticle dot */}
      <circle cx={51.5} cy={14.5} r={3.2} fill={JET} />
    </svg>
  );
}

export function Wordmark({ size = 28, tone = "light", className, style }: { size?: number; tone?: "light" | "dark"; className?: string; style?: React.CSSProperties }) {
  const ink = tone === "dark" ? "#fff" : "var(--jet)";
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", fontSize: size, lineHeight: 1, whiteSpace: "nowrap", transform: "skewX(-8deg)", ...style }} aria-label="ZEREBLAST" role="img">
      <span className="display" style={{ color: ink, lineHeight: 0.9, letterSpacing: "0.01em" }} aria-hidden="true">ZERE</span>
      <span className="display" style={{ background: "var(--volt)", color: "var(--jet)", padding: "0.06em 0.12em 0.04em", marginLeft: "0.06em", lineHeight: 0.9, letterSpacing: "0.01em", boxShadow: tone === "dark" ? "none" : "inset 0 0 0 0.045em var(--jet)" }} aria-hidden="true">
        BLAST
      </span>
    </span>
  );
}

export function Bolt({ size = 18, color = "var(--volt)" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 2 4 14h7l-1 8 10-12h-7z" fill={color} stroke={JET} strokeWidth={1.8} strokeLinejoin="miter" />
    </svg>
  );
}

export function Coin({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx={12} cy={12} r={10} fill="var(--amber)" stroke={JET} strokeWidth={1.8} />
      <circle cx={12} cy={12} r={6.6} fill="none" stroke={JET} strokeWidth={1} opacity={0.5} />
      <path d="M9 8.5h6v1.6L11.2 14H15v1.5H9v-1.6l3.8-3.9H9z" fill={JET} />
    </svg>
  );
}

export function Flame({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="var(--signal)" stroke={JET} strokeWidth={1.8} strokeLinejoin="round" />
      <path d="M12 13c1 1.5 3 2.5 3 4.5a3 3 0 0 1-6 0c0-1.5 1.5-2.5 3-4.5z" fill="var(--amber)" />
    </svg>
  );
}

export function Star({ size = 20, color = "var(--volt)" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 2 2.9 6.2 6.8.8-5 4.6 1.4 6.7L12 17l-6.1 3.3 1.4-6.7-5-4.6 6.8-.8z" fill={color} stroke={JET} strokeWidth={1.8} strokeLinejoin="miter" />
    </svg>
  );
}

export function Lock({ size = 18, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x={5} y={10.5} width={14} height={11} fill="none" stroke={color} strokeWidth={2} />
      <path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" fill="none" stroke={color} strokeWidth={2} />
      <rect x={11} y={14} width={2} height={4} fill={color} />
    </svg>
  );
}

export function Check({ size = 18, bg = "var(--volt)" }: { size?: number; bg?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x={2} y={2} width={20} height={20} fill={bg} stroke={JET} strokeWidth={1.8} />
      <path d="m7 12.5 3.2 3.2L17 8.6" fill="none" stroke={JET} strokeWidth={2.6} strokeLinecap="square" />
    </svg>
  );
}

export function Arrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="arr">
      <path d="M1 8h11M8 3.5 12.5 8 8 12.5" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="square" />
    </svg>
  );
}

/** Supply crate. `open` swings the lid and lights the beam. */
export function Crate({ size = 210 }: { size?: number }) {
  const h = (size * 190) / 210;
  return (
    <svg width={size} height={h} viewBox="0 0 210 190" aria-hidden="true" style={{ overflow: "visible" }}>
      {/* light beam out of the open crate */}
      <g className="beam">
        <path d="M44 92 L4 -40 H206 L166 92 Z" fill="var(--volt)" opacity={0.22} />
        <path d="M70 92 L52 -40 H158 L140 92 Z" fill="var(--volt)" opacity={0.35} />
      </g>
      {/* body */}
      <g>
        <rect x={26} y={92} width={158} height={84} fill="var(--jet-3)" stroke={JET} strokeWidth={3} />
        <path d="M26 92 L184 176 M184 92 L26 176" stroke="#2f2f36" strokeWidth={8} />
        <rect x={26} y={92} width={158} height={84} fill="none" stroke={JET} strokeWidth={3} />
        <rect x={26} y={92} width={20} height={84} fill="#2a2a30" stroke={JET} strokeWidth={3} />
        <rect x={164} y={92} width={20} height={84} fill="#2a2a30" stroke={JET} strokeWidth={3} />
        {/* hazard band */}
        <rect x={46} y={124} width={118} height={20} fill="var(--volt)" stroke={JET} strokeWidth={3} />
        <path d="M58 124 l-12 20 M78 124 l-12 20 M98 124 l-12 20 M118 124 l-12 20 M138 124 l-12 20 M158 124 l-12 20" stroke={JET} strokeWidth={6} />
        <rect x={46} y={124} width={118} height={20} fill="none" stroke={JET} strokeWidth={3} />
        {/* stencil plate */}
        <rect x={83} y={150} width={44} height={18} fill="var(--jet)" />
        <text x={105} y={163.5} textAnchor="middle" fontFamily="var(--font-jetbrains), monospace" fontWeight={700} fontSize={11} fill="var(--volt)" letterSpacing="1.5">S01</text>
      </g>
      {/* lid */}
      <g className="lid">
        <rect x={20} y={70} width={170} height={24} fill="#2a2a30" stroke={JET} strokeWidth={3} />
        <rect x={20} y={70} width={170} height={7} fill="#3a3a42" />
        <rect x={20} y={70} width={170} height={24} fill="none" stroke={JET} strokeWidth={3} />
        <rect x={93} y={76} width={24} height={12} fill="var(--volt)" stroke={JET} strokeWidth={2.5} />
      </g>
    </svg>
  );
}
