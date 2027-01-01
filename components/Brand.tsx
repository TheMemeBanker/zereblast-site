"use client";

import { useId } from "react";

/**
 * ZEREBLAST brand v7 — PRINT RUN.
 *
 * Mark: the Burst. A twelve-point comic explosion in fluoro yellow with a
 * heavy ink keyline, its pink plate printed a few points off-register behind
 * it, and a slab Z in riso blue punched through the middle. Reads at 16 px
 * (yellow star + blue Z), holds at 512 px.
 * Emblem: the Burst inside action lines and a halftone halo, for the CTA,
 * the token card and the OG card.
 * Wordmark: Bowlby One caps. ZERE in ink (or paper on ink), BLAST in pink
 * with its blue plate slipped down-right, and a yellow full stop.
 *
 * Palette: ink #16131F · paper #FFF4DE · pink #FF3D8B · blue #2B59FF ·
 * yellow #FFD331 · teal #00C2A8.
 */

export const INK = "#16131F";
export const PAPER = "#FFF4DE";
export const PINK = "#FF3D8B";
export const BLUE = "#2B59FF";
export const YELLOW = "#FFD331";
export const TEAL = "#00C2A8";

/* 64-grid geometry, shared by the Mark, the Emblem, icon.svg and the OG card */
export const BURST =
  "32,2 37,13.2 45.8,8.2 46.5,17.5 58.4,16.8 50.4,27.1 60,32 52.3,37.4 58.8,47.5 46,46 45.5,55.4 37.2,51.5 32,62 27,50.5 17.8,56.7 17.3,46.7 5.2,47.5 13.1,37.1 4.5,32 12.3,26.7 5.8,16.9 18.4,18.4 18,7.8 26.7,12.1";
export const Z_SLAB = "M20.5 20 H44 V26.6 L31.2 38.2 H44 V45 H20.5 V38.4 L33.3 26.8 H20.5 Z";
export const Z_SHINE = "M23 22.2 H41.5 V23.8 H23 Z";

/** The Burst. `tone="ink"` swaps the ink keyline for paper so it holds on dark grounds. */
export function Mark({ size = 40, className, tone = "paper", title }: { size?: number; className?: string; tone?: "paper" | "ink" | "dark" | "light"; title?: string }) {
  const key = tone === "ink" ? PAPER : INK;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className={className} role={title ? "img" : undefined} aria-label={title} aria-hidden={title ? undefined : true}>
      <polygon points={BURST} fill={PINK} transform="translate(2.6 2.6)" />
      <polygon points={BURST} fill={YELLOW} stroke={key} strokeWidth={2.6} strokeLinejoin="round" />
      <path d={Z_SLAB} fill={BLUE} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <path d={Z_SHINE} fill={PAPER} opacity={0.85} />
    </svg>
  );
}

/** The Burst inside action lines and a halftone halo. Decorative. */
export function Emblem({ size = 320, className, spin = false }: { size?: number; className?: string; spin?: boolean }) {
  const id = "zbe" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const rays = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <svg width={size} height={size} viewBox="-48 -48 160 160" className={className} aria-hidden="true" style={{ overflow: "visible" }}>
      <defs>
        <pattern id={`${id}-dots`} width="4" height="4" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.9" fill={BLUE} />
        </pattern>
      </defs>
      <circle cx={32} cy={32} r={54} fill={`url(#${id}-dots)`} opacity={0.55} />
      <g className={spin ? "emb-spin" : undefined} style={{ transformOrigin: "32px 32px" }}>
        {rays.map((a, i) => (
          <path
            key={a}
            d={i % 2 ? "M31 -26 L33 -26 L32.6 -6 L31.4 -6 Z" : "M30.4 -40 L33.6 -40 L32.8 -8 L31.2 -8 Z"}
            fill={i % 3 === 0 ? PINK : INK}
            transform={`rotate(${a} 32 32)`}
          />
        ))}
      </g>
      <circle cx={32} cy={32} r={40} fill="none" stroke={INK} strokeWidth={1.4} strokeDasharray="1 4" strokeLinecap="round" />
      <polygon points={BURST} fill={PINK} transform="translate(3 3)" />
      <polygon points={BURST} fill={YELLOW} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      <path d={Z_SLAB} fill={BLUE} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <path d={Z_SHINE} fill={PAPER} opacity={0.85} />
    </svg>
  );
}

/** ZERE + BLAST. Bowlby One; BLAST in off-register pink, a yellow full stop after it. */
export function Wordmark({ size = 24, tone = "paper", className, style, slug = true }: { size?: number; tone?: "paper" | "ink" | "dark" | "light"; className?: string; style?: React.CSSProperties; slug?: boolean }) {
  return (
    <span className={`wordmark ${tone === "ink" ? "wm-paper" : ""} ${className ?? ""}`} style={{ fontSize: size, ...style }} role="img" aria-label="ZEREBLAST">
      <span aria-hidden="true">ZERE</span>
      <span className="wm-blast" aria-hidden="true">BLAST</span>
      {slug && <span className="wm-slug" aria-hidden="true" />}
    </span>
  );
}

/* ------------------------------------------------------------- icons
 * 24-grid, flat fluoro fills, ink keylines so they hold on paper and ink. */

export function Bolt({ size = 18, color = YELLOW }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 1.5 3.5 14H11l-1.5 8.5L20.5 9.5H13z" fill={color} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
    </svg>
  );
}

export function Coin({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx={13} cy={13} r={9.5} fill={INK} />
      <circle cx={11.5} cy={11.5} r={9.5} fill={YELLOW} stroke={INK} strokeWidth={1.8} />
      <path d="M8 7.6h7v1.8l-4.3 4.5H15v1.8H8v-1.8l4.3-4.5H8z" fill={INK} />
    </svg>
  );
}

export function Flame({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1.5c1.2 4 6.5 6.2 6.5 12.3a6.5 6.5 0 0 1-13 0c0-3.1 2-5.2 3.1-6.3.1 2 1 3.2 2.2 3.3-.3-4.2-.6-6.4 1.2-9.3z" fill={PINK} stroke={INK} strokeWidth={1.8} strokeLinejoin="round" />
      <path d="M12 12.5c1.1 1.6 3.2 2.6 3.2 4.9a3.2 3.2 0 0 1-6.4 0c0-1.7 1.6-2.7 3.2-4.9z" fill={YELLOW} stroke={INK} strokeWidth={1.2} />
    </svg>
  );
}

export function Star({ size = 20, color = YELLOW }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 1.5 14.6 9.4 22.5 12 14.6 14.6 12 22.5 9.4 14.6 1.5 12 9.4 9.4z" fill={color} stroke={INK} strokeWidth={1.6} strokeLinejoin="round" />
    </svg>
  );
}

export function Lock({ size = 18, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <rect x={4.5} y={10.5} width={15} height={11} rx={2.5} fill="none" stroke={color} strokeWidth={2.2} />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" fill="none" stroke={color} strokeWidth={2.2} />
      <circle cx={12} cy={16} r={1.6} fill={color} />
    </svg>
  );
}

export function Check({ size = 18, bg = PINK }: { size?: number; bg?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx={12} cy={12} r={10.2} fill={bg} stroke={INK} strokeWidth={1.8} />
      <path d="m7.2 12.4 3.2 3.2 6.4-7" fill="none" stroke={INK} strokeWidth={2.8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Arrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" aria-hidden="true" className="arr">
      <path d="M1 8h11.5M8.5 3.5 13 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** A small dot bullet (kept under its v6 name so call sites stay put). */
export function Hex({ size = 14, fill = PINK, stroke }: { size?: number; fill?: string; stroke?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flex: "none" }}>
      <circle cx={12} cy={12} r={9.5} fill={fill} stroke={stroke ?? INK} strokeWidth={2.2} />
    </svg>
  );
}

/**
 * The Daily Crate: a printed loot box with a question-mark seal. Closed it
 * rattles; `.open` on the parent button flips the lid and lets the burst out
 * (see globals.css .cache).
 */
export function Cache({ size = 220 }: { size?: number }) {
  const u = "zbc" + useId().replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg width={size} height={size} viewBox="0 0 220 220" aria-hidden="true" style={{ overflow: "visible" }}>
      <defs>
        <pattern id={`${u}-dots`} width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="3.5" cy="3.5" r="1.4" fill={INK} opacity="0.22" />
        </pattern>
      </defs>
      {/* what comes out */}
      <g className="vent">
        <g transform="translate(110 70) scale(1.7) translate(-32 -32)">
          <polygon points={BURST} fill={PINK} transform="translate(3 3)" />
          <polygon points={BURST} fill={YELLOW} stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
        </g>
        <text x="110" y="82" textAnchor="middle" fontSize="30" fill={INK} style={{ fontFamily: "var(--font-display), Impact, sans-serif" }}>XP!</text>
      </g>
      {/* floor shadow */}
      <ellipse cx="116" cy="206" rx="88" ry="9" fill={INK} opacity="0.18" />
      {/* body */}
      <rect x="44" y="106" width="140" height="96" rx="6" fill={INK} />
      <rect x="36" y="98" width="140" height="96" rx="6" fill={PINK} stroke={INK} strokeWidth="4" />
      <rect x="36" y="98" width="140" height="96" rx="6" fill={`url(#${u}-dots)`} />
      <path d="M36 130 H176 M36 162 H176" stroke={INK} strokeWidth="3" />
      <path d="M68 98 V194 M144 98 V194" stroke={INK} strokeWidth="3" opacity="0.5" />
      {/* seal */}
      <circle className="core" cx="106" cy="146" r="30" fill={YELLOW} opacity="0.55" />
      <circle cx="106" cy="146" r="23" fill={YELLOW} stroke={INK} strokeWidth="4" />
      <text x="106" y="159" textAnchor="middle" fontSize="36" fill={BLUE} stroke={INK} strokeWidth="1.5" style={{ fontFamily: "var(--font-display), Impact, sans-serif", paintOrder: "stroke fill" }}>?</text>
      {/* lid */}
      <g className="cap">
        <rect x="32" y="74" width="148" height="30" rx="6" fill={INK} transform="translate(6 6)" />
        <rect x="26" y="74" width="148" height="30" rx="6" fill={BLUE} stroke={INK} strokeWidth="4" />
        <rect x="90" y="66" width="32" height="14" rx="4" fill={YELLOW} stroke={INK} strokeWidth="3.5" />
        <path d="M34 82 H80" stroke={PAPER} strokeWidth="3" strokeLinecap="round" opacity="0.8" />
      </g>
    </svg>
  );
}
