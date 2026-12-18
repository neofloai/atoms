/**
 * Shape geometry, as SVG path data.
 *
 * One description serves both places a shape is drawn: the live overlay
 * renders it as an SVG `<path>`, and the export burns it into the
 * screenshot through `Path2D`, which takes the same path string. So a
 * circle in the PDF is the circle the reviewer saw.
 */
import { boundsOf } from './anchor';

import type { Point, ShapeKind } from './schema';

/** Stroke width of every shape, in CSS pixels. */
export const STROKE_WIDTH = 3;

/** Radius of a pin's dot. */
export const PIN_RADIUS = 7;

/** Radius of the numbered badge on a saved item. */
export const BADGE_RADIUS = 11;

/** Shorter than this, a drag is treated as a click (and drops a pin). */
export const MIN_DRAG = 6;

/** How closely a simplified pen stroke follows the hand, in CSS pixels. */
const PEN_TOLERANCE = 1.5;

const fmt = (n: number) => Math.round(n * 10) / 10;

/** The arrowhead's two barbs, for a line from `a` to `b`. */
function arrowHead(a: Point, b: Point): [Point, Point] {
  const angle = Math.atan2(b.y - a.y, b.x - a.x);
  const length = Math.min(18, Math.hypot(b.x - a.x, b.y - a.y) / 2);
  const spread = Math.PI / 7;
  return [
    { x: b.x - length * Math.cos(angle - spread), y: b.y - length * Math.sin(angle - spread) },
    { x: b.x - length * Math.cos(angle + spread), y: b.y - length * Math.sin(angle + spread) },
  ];
}

/** A smooth path through a stroke's points (quadratic curves through midpoints). */
function smooth(points: readonly Point[]): string {
  if (points.length < 3) return points.map((p, i) => `${i ? 'L' : 'M'}${fmt(p.x)} ${fmt(p.y)}`).join(' ');
  let d = `M${fmt(points[0].x)} ${fmt(points[0].y)}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const mid = { x: (points[i].x + points[i + 1].x) / 2, y: (points[i].y + points[i + 1].y) / 2 };
    d += ` Q${fmt(points[i].x)} ${fmt(points[i].y)} ${fmt(mid.x)} ${fmt(mid.y)}`;
  }
  const last = points[points.length - 1];
  return `${d} L${fmt(last.x)} ${fmt(last.y)}`;
}

/** Path data for a shape. `isFilled` says whether it takes the light fill (boxes and circles do). */
export function shapePath(kind: ShapeKind, points: readonly Point[]): { d: string; isFilled: boolean } {
  if (kind === 'pin') {
    const { x, y } = points[0];
    const r = PIN_RADIUS;
    return { d: `M${fmt(x - r)} ${fmt(y)} A${r} ${r} 0 1 0 ${fmt(x + r)} ${fmt(y)} A${r} ${r} 0 1 0 ${fmt(x - r)} ${fmt(y)} Z`, isFilled: true };
  }
  if (kind === 'arrow') {
    const a = points[0];
    const b = points[points.length - 1];
    const [l, r] = arrowHead(a, b);
    return {
      d: `M${fmt(a.x)} ${fmt(a.y)} L${fmt(b.x)} ${fmt(b.y)} M${fmt(l.x)} ${fmt(l.y)} L${fmt(b.x)} ${fmt(b.y)} L${fmt(r.x)} ${fmt(r.y)}`,
      isFilled: false,
    };
  }
  if (kind === 'pen') return { d: smooth(points), isFilled: false };
  const { x, y, w, h } = boundsOf(points);
  if (kind === 'rect') {
    return { d: `M${fmt(x)} ${fmt(y)} H${fmt(x + w)} V${fmt(y + h)} H${fmt(x)} Z`, isFilled: true };
  }
  const rx = w / 2;
  const ry = h / 2;
  const cx = x + rx;
  const cy = y + ry;
  return {
    d: `M${fmt(cx - rx)} ${fmt(cy)} A${fmt(rx)} ${fmt(ry)} 0 1 0 ${fmt(cx + rx)} ${fmt(cy)} A${fmt(rx)} ${fmt(ry)} 0 1 0 ${fmt(cx - rx)} ${fmt(cy)} Z`,
    isFilled: true,
  };
}

/**
 * Where an item's number sits: on the first shape's top-left corner, the
 * tail of an arrow, or just above a pin.
 */
export function badgeAnchor(kind: ShapeKind, points: readonly Point[]): Point {
  if (kind === 'pin') return { x: points[0].x + PIN_RADIUS + 4, y: points[0].y - PIN_RADIUS - 4 };
  if (kind === 'arrow' || kind === 'pen') return points[0];
  const { x, y } = boundsOf(points);
  return { x, y };
}

/** The two corners of a drag, as a box's points, with Shift making it square or round. */
export function dragPoints(kind: ShapeKind, start: Point, end: Point, isConstrained: boolean): Point[] {
  if (!isConstrained || kind === 'pen' || kind === 'pin') return [start, end];
  if (kind === 'arrow') {
    // Snap to the nearest 45 degrees.
    const angle = Math.round(Math.atan2(end.y - start.y, end.x - start.x) / (Math.PI / 4)) * (Math.PI / 4);
    const length = Math.hypot(end.x - start.x, end.y - start.y);
    return [start, { x: start.x + length * Math.cos(angle), y: start.y + length * Math.sin(angle) }];
  }
  const side = Math.max(Math.abs(end.x - start.x), Math.abs(end.y - start.y));
  return [start, { x: start.x + Math.sign(end.x - start.x || 1) * side, y: start.y + Math.sign(end.y - start.y || 1) * side }];
}

/** Squared distance from `p` to the segment `a`–`b`. */
function segmentDistance(p: Point, a: Point, b: Point): number {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = dx * dx + dy * dy;
  const t = length ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / length)) : 0;
  const x = a.x + t * dx - p.x;
  const y = a.y + t * dy - p.y;
  return x * x + y * y;
}

/**
 * A pen stroke with the points that add nothing removed
 * (Ramer–Douglas–Peucker), so a long scribble stores tens of points,
 * not hundreds.
 */
export function simplify(points: readonly Point[], tolerance = PEN_TOLERANCE): Point[] {
  if (points.length <= 2) return [...points];
  const keep = new Uint8Array(points.length);
  keep[0] = 1;
  keep[points.length - 1] = 1;
  const stack: [number, number][] = [[0, points.length - 1]];
  const limit = tolerance * tolerance;
  while (stack.length) {
    const [first, last] = stack.pop()!;
    let index = -1;
    let furthest = limit;
    for (let i = first + 1; i < last; i += 1) {
      const distance = segmentDistance(points[i], points[first], points[last]);
      if (distance > furthest) {
        furthest = distance;
        index = i;
      }
    }
    if (index !== -1) {
      keep[index] = 1;
      stack.push([first, index], [index, last]);
    }
  }
  return points.filter((_, i) => keep[i]);
}
