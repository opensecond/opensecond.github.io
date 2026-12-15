// Small geometry helpers shared by the concept illustrations. Every drawing uses a 240 × 120 canvas.

/** An open arrowhead whose tip sits at (x, y), pointing along `deg` (0 = right, 90 = down). */
export function chev(x: number, y: number, deg: number, size = 4.5): string {
  const a = (deg * Math.PI) / 180;
  const bx = -Math.cos(a);
  const by = -Math.sin(a);
  const px = -Math.sin(a);
  const py = Math.cos(a);
  const r = (n: number) => Math.round(n * 100) / 100;
  const p1 = [r(x + size * bx + 0.62 * size * px), r(y + size * by + 0.62 * size * py)];
  const p2 = [r(x + size * bx - 0.62 * size * px), r(y + size * by - 0.62 * size * py)];
  return `M${p1[0]} ${p1[1]}L${r(x)} ${r(y)}L${p2[0]} ${p2[1]}`;
}

/** Short vertical ticks of the given heights standing on a baseline: a visual fingerprint. */
export function ticks(x0: number, baseline: number, heights: number[], step = 4): string {
  return heights.map((h, i) => `M${x0 + i * step} ${baseline}V${baseline - h}`).join('');
}

/** The fingerprint every identity-flavoured drawing shares, so matching names look identical. */
export const PRINT = [6, 11, 4, 9, 13, 5, 10, 7];
