/**
 * ZEREBLAST brand marks, v3 "the signal".
 *
 * THE BOLT — the Z drawn as a lightning strike. 5x7 cells, the same glyph that opens the wordmark.
 * THE MARK — the bolt on a void tile with a hairline frame and one lit corner (favicon to hero).
 * THE WORDMARK — ZEREBLAST hand-set on a 5x7 pixel grid, rendered as crisp SVG rects: the Z in
 * signal green, the rest in bone, a one-cell violet drop behind it. Scales without blur.
 */

const GLYPHS: Record<string, string[]> = {
  Z: ["#####", "....#", "...#.", ".###.", ".#...", "#....", "#####"],
  E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
  R: ["####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"],
  B: ["####.", "#...#", "#...#", "####.", "#...#", "#...#", "####."],
  L: ["#....", "#....", "#....", "#....", "#....", "#....", "#####"],
  A: [".###.", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  S: [".####", "#....", "#....", ".###.", "....#", "....#", "####."],
  T: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."],
  $: ["..#..", ".####", "#.#..", ".###.", "..#.#", "####.", "..#.."],
};
const GW = 5;
const GH = 7;
const GAP = 1;

export const BOLT_ROWS: readonly string[] = GLYPHS.Z;
export const BOLT_W = GW;
export const BOLT_H = GH;

function cells(rows: readonly string[], ox: number, oy: number, fill: string, key: string) {
  const out: React.ReactNode[] = [];
  rows.forEach((row, y) => [...row].forEach((c, x) => { if (c === "#") out.push(<rect key={`${key}${x}-${y}`} x={ox + x} y={oy + y} width={1} height={1} fill={fill} />); }));
  return out;
}

export function Bolt({ color = "var(--signal)", size = 20, className }: { color?: string; size?: number; className?: string }) {
  const s = size / GH;
  return (
    <svg width={GW * s} height={size} viewBox={`0 0 ${GW} ${GH}`} shapeRendering="crispEdges" className={className} aria-hidden="true">
      {cells(GLYPHS.Z, 0, 0, color, "z")}
    </svg>
  );
}

/** The tile mark: 12x12 units. Void face, hairline frame, the bolt, one lit corner. */
export function Mark({ size = 36, className, title = "ZEREBLAST" }: { size?: number; className?: string; title?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 12 12" shapeRendering="crispEdges" className={className} role="img" aria-label={title}>
      <rect x="0" y="0" width="12" height="12" fill="var(--void)" />
      <rect x="0.5" y="0.5" width="11" height="11" fill="none" stroke="var(--line-2)" strokeWidth="1" />
      <rect x="0" y="0" width="3" height="1" fill="var(--signal)" />
      <rect x="0" y="0" width="1" height="3" fill="var(--signal)" />
      <rect x="9" y="11" width="3" height="1" fill="var(--signal)" />
      <rect x="11" y="9" width="1" height="3" fill="var(--signal)" />
      <g transform="translate(3.5 2.5)">{cells(GLYPHS.Z, 0, 0, "var(--signal)", "m")}</g>
    </svg>
  );
}

/** Bitmap wordmark. `height` in px; width follows the grid. `text` may include "$". */
export function Wordmark({ className = "", as: Tag = "span", height = 22, text = "ZEREBLAST", tone = "var(--bone)", drop = "var(--violet)" }: { className?: string; as?: "span" | "h1" | "div"; height?: number; text?: string; tone?: string; drop?: string }) {
  const letters = [...text].filter((c) => GLYPHS[c]);
  const w = letters.length * (GW + GAP) - GAP + 1;
  const h = GH + 1;
  const s = height / h;
  return (
    <Tag className={`wordmark ${className}`} translate="no" aria-label={text}>
      <svg width={w * s} height={height} viewBox={`0 0 ${w} ${h}`} shapeRendering="crispEdges" aria-hidden="true">
        {letters.map((c, i) => cells(GLYPHS[c], i * (GW + GAP) + 1, 1, drop, `d${i}`))}
        {letters.map((c, i) => cells(GLYPHS[c], i * (GW + GAP), 0, c === "Z" ? "var(--signal)" : tone, `t${i}`))}
      </svg>
    </Tag>
  );
}
