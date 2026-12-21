"use client";

import { useId } from "react";

/**
 * ZEREBLAST brand v6 — IGNITION.
 *
 * Mark: the Core. A pointy-top char hexagon, a heat-gradient inner ring and a
 * heavy Z whose diagonal is a white-hot shard split by a fracture line. Reads
 * at 16 px (ring + Z), holds at 512 px.
 * Emblem: the Core inside a shockwave (two rings + twelve blast rays), for the
 * hero, the token card and the OG card.
 * Wordmark: Unbounded Black caps. ZERE in bone (or char on light grounds),
 * BLAST in the heat gradient, a hot underline slug on the right.
 *
 * Palette: char #0C0807 · bone #F3EADC · magma #FF3B0F · flare #FF8A1F ·
 * solar #FFD84A · coolant #2EE6D6. Heat = magma → flare → solar.
 */

export const HEAT = ["#FF3B0F", "#FF8A1F", "#FFD84A"] as const;
export const CHAR = "#0C0807";
export const BONE = "#F3EADC";

/* 64-grid geometry, shared by the Mark, the Emblem, icon.svg and the OG card */
export const HEX_OUTER = "32,1.5 58.4,16.75 58.4,47.25 32,62.5 5.6,47.25 5.6,16.75";
export const HEX_RING = "32,8 52.8,20 52.8,44 32,56 11.2,44 11.2,20";
export const Z_TOP = "M19 19 H45 V25 H19 Z";
export const Z_BOT = "M19 39 H45 V45 H19 Z";
export const Z_DIAG = "M36 25 H45 L28 39 H19 Z";
export const Z_CUT = "M28.6 26.4 L35.4 37.6";

function HeatDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-ring`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={HEAT[2]} />
        <stop offset=".45" stopColor={HEAT[1]} />
        <stop offset="1" stopColor={HEAT[0]} />
      </linearGradient>
      <linearGradient id={`${id}-shard`} x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#FFF3C2" />
        <stop offset=".3" stopColor={HEAT[2]} />
        <stop offset=".7" stopColor={HEAT[1]} />
        <stop offset="1" stopColor={HEAT[0]} />
      </linearGradient>
    </defs>
  );
}

/** The Core. `tone="light"` keeps the char plate but adds a bone keyline for light grounds. */
export function Mark({ size = 40, className, tone = "dark", title }: { size?: number; className?: string; tone?: "dark" | "light"; title?: string }) {
  const id = "zbm" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <HeatDefs id={id} />
      <polygon points={HEX_OUTER} fill={CHAR} stroke={tone === "light" ? CHAR : "none"} strokeWidth={tone === "light" ? 1 : 0} />
      <polygon points={HEX_RING} fill="none" stroke={`url(#${id}-ring)`} strokeWidth={3} strokeLinejoin="miter" />
      <path d={Z_TOP} fill={BONE} />
      <path d={Z_BOT} fill={BONE} />
      <path d={Z_DIAG} fill={`url(#${id}-shard)`} />
      <path d={Z_CUT} stroke={CHAR} strokeWidth={1.8} strokeLinecap="butt" />
    </svg>
  );
}

/** The Core inside its shockwave: rings + twelve rays. Decorative. */
export function Emblem({ size = 320, className, spin = false }: { size?: number; className?: string; spin?: boolean }) {
  const id = "zbe" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const rays = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg width={size} height={size} viewBox="-48 -48 160 160" className={className} aria-hidden="true" style={{ overflow: "visible" }}>
      <HeatDefs id={id} />
      <radialGradient id={`${id}-glow`} cx="32" cy="32" r="72" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor={HEAT[1]} stopOpacity=".55" />
        <stop offset=".45" stopColor={HEAT[0]} stopOpacity=".18" />
        <stop offset="1" stopColor={HEAT[0]} stopOpacity="0" />
      </radialGradient>
      <circle cx={32} cy={32} r={76} fill={`url(#${id}-glow)`} />
      <g className={spin ? "emb-spin" : undefined} style={{ transformOrigin: "32px 32px" }}>
        {rays.map((a, i) => (
          <path
            key={a}
            d={i % 2 ? "M32 -30 L34 -16 L32 -12 L30 -16 Z" : "M32 -40 L35.2 -18 L32 -12 L28.8 -18 Z"}
            fill={i % 2 ? HEAT[1] : HEAT[2]}
            opacity={i % 2 ? 0.75 : 1}
            transform={`rotate(${a} 32 32)`}
          />
        ))}
      </g>
      <circle cx={32} cy={32} r={42} fill="none" stroke={HEAT[0]} strokeWidth={1.2} strokeDasharray="2 5" opacity={0.85} />
      <circle cx={32} cy={32} r={37} fill="none" stroke={BONE} strokeWidth={0.6} opacity={0.35} />
      <polygon points={HEX_OUTER} fill={CHAR} />
      <polygon points={HEX_RING} fill="none" stroke={`url(#${id}-ring)`} strokeWidth={3} strokeLinejoin="miter" />
      <path d={Z_TOP} fill={BONE} />
      <path d={Z_BOT} fill={BONE} />
      <path d={Z_DIAG} fill={`url(#${id}-shard)`} />
      <path d={Z_CUT} stroke={CHAR} strokeWidth={1.8} />
    </svg>
  );
}

/** ZERE + BLAST. Unbounded Black; BLAST in heat, a hot slug after it. */
export function Wordmark({ size = 24, tone = "dark", className, style, slug = true }: { size?: number; tone?: "dark" | "light"; className?: string; style?: React.CSSProperties; slug?: boolean }) {
  return (
    <span className={`wordmark ${tone === "light" ? "wm-light" : ""} ${className ?? ""}`} style={{ fontSize: size, ...style }} role="img" aria-label="ZEREBLAST">
      <span aria-hidden="true">ZERE</span>
      <span className="heat-text" aria-hidden="true">BLAST</span>
      {slug && <span className="wm-slug" aria-hidden="true" />}
    </span>
  );
}

/* ------------------------------------------------------------- icons
 * 24-grid, flat heat fills, char keylines so they hold on bone and char. */

export function Bolt({ size = 18, color = HEAT[2] }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 1.5 3.5 14H11l-1.5 8.5L20.5 9.5H13z" fill={color} stroke={CHAR} strokeWidth={1.6} strokeLinejoin="miter" />
    </svg>
  );
}

export function Coin({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="12,1.5 21.1,6.75 21.1,17.25 12,22.5 2.9,17.25 2.9,6.75" fill={HEAT[2]} stroke={CHAR} strokeWidth={1.6} />
      <path d="M8.5 8h7v1.7l-4.4 4.6h4.4V16h-7v-1.7l4.4-4.6H8.5z" fill={CHAR} />
    </svg>
  );
}

export function Flame({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1.5c1.2 4 6.5 6.2 6.5 12.3a6.5 6.5 0 0 1-13 0c0-3.1 2-5.2 3.1-6.3.1 2 1 3.2 2.2 3.3-.3-4.2-.6-6.4 1.2-9.3z" fill={HEAT[0]} stroke={CHAR} strokeWidth={1.6} strokeLinejoin="round" />
      <path d="M12 12.5c1.1 1.6 3.2 2.6 3.2 4.9a3.2 3.2 0 0 1-6.4 0c0-1.7 1.6-2.7 3.2-4.9z" fill={HEAT[2]} />
    </svg>
  );
}

export function Star({ size = 20, color = HEAT[2] }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1.5 14.6 9.4 22.5 12 14.6 14.6 12 22.5 9.4 14.6 1.5 12 9.4 9.4z" fill={color} stroke={CHAR} strokeWidth={1.4} strokeLinejoin="miter" />
    </svg>
  );
}

export function Lock({ size = 18, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x={4.5} y={10.5} width={15} height={11} fill="none" stroke={color} strokeWidth={2} />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" fill="none" stroke={color} strokeWidth={2} />
      <rect x={11} y={14} width={2} height={4} fill={color} />
    </svg>
  );
}

export function Check({ size = 18, bg = HEAT[1] }: { size?: number; bg?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="12,1.5 21.1,6.75 21.1,17.25 12,22.5 2.9,17.25 2.9,6.75" fill={bg} stroke={CHAR} strokeWidth={1.4} />
      <path d="m7.2 12.4 3.2 3.2 6.4-7" fill="none" stroke={CHAR} strokeWidth={2.6} strokeLinecap="square" />
    </svg>
  );
}

export function Arrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="arr">
      <path d="M1 8h11.5M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="square" />
    </svg>
  );
}

export function Hex({ size = 14, fill = HEAT[1], stroke }: { size?: number; fill?: string; stroke?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flex: "none" }}>
      <polygon points="12,1.5 21.1,6.75 21.1,17.25 12,22.5 2.9,17.25 2.9,6.75" fill={fill} stroke={stroke ?? "none"} strokeWidth={stroke ? 1.6 : 0} />
    </svg>
  );
}

/**
 * The Heat Cache: a hexagonal reactor capsule. Closed it hums; `.open` on the
 * parent button lifts the cap and vents the core (see globals.css .cache).
 */
export function Cache({ size = 220 }: { size?: number }) {
  const u = "zbc" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const h = size;
  return (
    <svg width={size} height={h} viewBox="0 0 220 220" aria-hidden="true" style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={`${u}-core`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF3C2" />
          <stop offset=".35" stopColor={HEAT[2]} />
          <stop offset=".75" stopColor={HEAT[1]} />
          <stop offset="1" stopColor={HEAT[0]} />
        </linearGradient>
        <linearGradient id={`${u}-steel`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1a1311" />
          <stop offset=".5" stopColor="#3a2c26" />
          <stop offset="1" stopColor="#1a1311" />
        </linearGradient>
      </defs>
      {/* vent plume */}
      <g className="vent">
        <path d="M78 86 L40 -50 H180 L142 86 Z" fill={HEAT[1]} opacity={0.16} />
        <path d="M94 86 L80 -50 H140 L126 86 Z" fill={HEAT[2]} opacity={0.32} />
      </g>
      {/* base plinth */}
      <path d="M40 196 H180 L196 212 H24 Z" fill="#1a1311" stroke={CHAR} strokeWidth={3} />
      {/* body hex */}
      <polygon points="110,64 172,100 172,172 110,208 48,172 48,100" fill={`url(#${u}-steel)`} stroke={CHAR} strokeWidth={4} />
      {/* core window */}
      <polygon points="110,96 142,114 142,158 110,176 78,158 78,114" fill={CHAR} stroke={CHAR} strokeWidth={3} />
      <polygon className="core" points="110,104 134,118 134,154 110,168 86,154 86,118" fill={`url(#${u}-core)`} />
      <path d="M96 124 H124 V130 H96 Z M96 142 H124 V148 H96 Z M114 130 H124 L106 142 H96 Z" fill={CHAR} opacity={0.85} />
      {/* bolts */}
      {[[62, 112], [158, 112], [62, 160], [158, 160]].map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={4} fill="#4a3a33" stroke={CHAR} strokeWidth={2} />
      ))}
      {/* hazard band */}
      <path d="M48 176 L110 212 L172 176 V184 L110 220 L48 184 Z" fill={HEAT[1]} stroke={CHAR} strokeWidth={2.5} opacity={0.95} />
      {/* cap */}
      <g className="cap">
        <polygon points="110,40 166,72 110,104 54,72" fill="#2c211d" stroke={CHAR} strokeWidth={4} />
        <polygon points="110,52 146,72 110,92 74,72" fill="#3d2f29" stroke={CHAR} strokeWidth={2} />
        <rect x={100} y={64} width={20} height={16} fill={HEAT[0]} stroke={CHAR} strokeWidth={2.5} />
      </g>
    </svg>
  );
}
