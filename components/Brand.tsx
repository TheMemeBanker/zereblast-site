/**
 * ZEREBLAST brand v4 — BLAST PASS.
 *
 * Mark: a gold starburst medal with a grape core and a white Z, ink outlines.
 * Wordmark: sticker lettering, ZERE in gold and BLAST in hot pink.
 * Small icons used across the lobby (coin, bolt, flame, star, lock, chest).
 */

const INK = "var(--ink)";

function burst(points: number, outer: number, inner: number, cx = 32, cy = 32) {
  const out: string[] = [];
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outer : inner;
    const a = (Math.PI * i) / points - Math.PI / 2;
    out.push(`${(cx + r * Math.cos(a)).toFixed(2)},${(cy + r * Math.sin(a)).toFixed(2)}`);
  }
  return out.join(" ");
}
const BURST = burst(14, 30, 25);

export function Mark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} aria-hidden="true">
      <polygon points={BURST} fill="var(--gold)" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      <circle cx={32} cy={32} r={19} fill="var(--grape)" stroke={INK} strokeWidth={3} />
      <path d="M22 22 h20 v5 L30 38 h12 v5 H22 v-5 l12 -11 H22 z" fill="#fff" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <path d="M17 24 a17 17 0 0 1 9 -9" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth={3} strokeLinecap="round" />
    </svg>
  );
}

export function Wordmark({ size = 28, className, style }: { size?: number; className?: string; style?: React.CSSProperties }) {
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "baseline", fontSize: size, lineHeight: 1, whiteSpace: "nowrap", ...style }} aria-label="ZEREBLAST">
      <span className="sticker" style={{ ["--fill" as string]: "var(--gold)" }} aria-hidden="true">ZERE</span>
      <span className="sticker" style={{ ["--fill" as string]: "var(--pink)", display: "inline-block", transform: "rotate(-3deg) translateY(-0.04em)", marginLeft: "0.04em" }} aria-hidden="true">BLAST</span>
    </span>
  );
}

export function Bolt({ size = 18, color = "var(--gold)" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 2 4 14h7l-1 8 10-12h-7z" fill={color} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
    </svg>
  );
}

export function Coin({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx={12} cy={12} r={10} fill="var(--gold)" stroke={INK} strokeWidth={2} />
      <circle cx={12} cy={12} r={6.5} fill="none" stroke="var(--gold-deep)" strokeWidth={1.6} />
      <path d="M9 8.5h6v1.6L11.2 14H15v1.5H9v-1.6l3.8-3.9H9z" fill={INK} />
    </svg>
  );
}

export function Flame({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2c1 4 6 6 6 12a6 6 0 0 1-12 0c0-3 2-5 3-6 0 2 1 3 2 3 0-4-1-6 1-9z" fill="var(--tomato)" stroke={INK} strokeWidth={2} strokeLinejoin="round" />
      <path d="M12 13c1 1.5 3 2.5 3 4.5a3 3 0 0 1-6 0c0-1.5 1.5-2.5 3-4.5z" fill="var(--gold)" />
    </svg>
  );
}

export function Star({ size = 20, color = "var(--gold)" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="m12 2 2.9 6.2 6.8.8-5 4.6 1.4 6.7L12 17l-6.1 3.3 1.4-6.7-5-4.6 6.8-.8z" fill={color} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
    </svg>
  );
}

export function Lock({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x={4} y={10} width={16} height={12} rx={3} fill="var(--paper-2)" stroke={INK} strokeWidth={2} />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke={INK} strokeWidth={2} />
      <circle cx={12} cy={16} r={1.8} fill={INK} />
    </svg>
  );
}

export function Check({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx={12} cy={12} r={10} fill="var(--mint)" stroke={INK} strokeWidth={2} />
      <path d="m7.5 12.5 3 3 6-6.5" fill="none" stroke={INK} strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Loot chest. `open` lifts the lid; colours follow the brand. */
export function Chest({ open = false, size = 190 }: { open?: boolean; size?: number }) {
  const h = (size * 170) / 190;
  return (
    <svg width={size} height={h} viewBox="0 0 190 170" aria-hidden="true" style={{ overflow: "visible" }}>
      {open && (
        <g>
          <ellipse cx={95} cy={78} rx={62} ry={30} fill="var(--gold-hi)" opacity={0.85} />
          {[...Array(9)].map((_, i) => (
            <rect key={i} x={93} y={20} width={4} height={46} rx={2} fill="var(--gold-hi)" transform={`rotate(${-64 + i * 16} 95 78)`} opacity={0.9} />
          ))}
        </g>
      )}
      <g>
        <rect x={22} y={78} width={146} height={78} rx={12} fill="var(--grape)" stroke={INK} strokeWidth={4} />
        <rect x={22} y={78} width={146} height={16} fill="var(--grape-deep)" stroke={INK} strokeWidth={4} />
        <rect x={40} y={78} width={16} height={78} fill="var(--gold)" stroke={INK} strokeWidth={3} />
        <rect x={134} y={78} width={16} height={78} fill="var(--gold)" stroke={INK} strokeWidth={3} />
        <rect x={81} y={98} width={28} height={30} rx={6} fill="var(--gold)" stroke={INK} strokeWidth={3} />
        <circle cx={95} cy={111} r={4} fill={INK} />
        <rect x={93} y={112} width={4} height={9} fill={INK} />
      </g>
      <g className="lid">
        <path d="M22 80 V58 a30 30 0 0 1 30 -30 h86 a30 30 0 0 1 30 30 V80 z" fill="var(--grape-hi)" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
        <rect x={40} y={29} width={16} height={51} fill="var(--gold)" stroke={INK} strokeWidth={3} />
        <rect x={134} y={29} width={16} height={51} fill="var(--gold)" stroke={INK} strokeWidth={3} />
        <path d="M36 48 a20 20 0 0 1 14 -12" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth={5} strokeLinecap="round" />
      </g>
    </svg>
  );
}
