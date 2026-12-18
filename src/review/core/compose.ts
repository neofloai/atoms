/**
 * Burns an item's shapes and number into its screenshot, for the PDF
 * report and the Claude handoff. The stored screenshot stays clean; this
 * runs at export, so an item edited after it was drawn exports as it is
 * now.
 *
 * Colours come from tokens: the shapes in the primary surface, the number
 * in the on-colour heading text. Always the light values — the export is
 * a document, read on white.
 */
import { surface, text } from '@/src/tokens';

import { BADGE_RADIUS, STROKE_WIDTH, badgeAnchor, shapePath } from './shapes';

import type { ShapeMark } from './schema';

const MARK = surface.primary.default.light;
const MARK_TEXT = text.default['heading on-color'].light;

/** `#rrggbb` at an opacity, for the shapes' light fill. */
export function withAlpha(hex: string, alpha: number): string {
  const value = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16));
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

/** Draws the shapes and the item's number onto a 2D context in CSS-pixel space. */
export function drawMarks(ctx: CanvasRenderingContext2D, marks: readonly ShapeMark[], number: number): void {
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const mark of marks) {
    const { d, isFilled } = shapePath(mark.kind, mark.points);
    const path = new Path2D(d);
    if (isFilled) {
      ctx.fillStyle = mark.kind === 'pin' ? MARK : withAlpha(MARK, 0.12);
      ctx.fill(path);
    }
    ctx.strokeStyle = mark.kind === 'pin' ? MARK_TEXT : MARK;
    ctx.lineWidth = mark.kind === 'pin' ? 2 : STROKE_WIDTH;
    ctx.stroke(path);
  }
  const first = marks[0];
  if (!first) return;
  const at = badgeAnchor(first.kind, first.points);
  ctx.beginPath();
  ctx.arc(at.x, at.y, BADGE_RADIUS, 0, Math.PI * 2);
  ctx.fillStyle = MARK;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = MARK_TEXT;
  ctx.stroke();
  ctx.fillStyle = MARK_TEXT;
  ctx.font = `600 ${number > 99 ? 9 : 12}px "DM Sans", system-ui, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(number), at.x, at.y + 0.5);
}

/**
 * The screenshot with the item drawn on it, as a PNG. `width` is the
 * picture's width in CSS pixels; the image is larger by the device pixel
 * ratio it was taken at, and the marks are scaled to match.
 */
export async function composeScreenshot(image: Blob, width: number, marks: readonly ShapeMark[], number: number): Promise<Blob> {
  const bitmap = await createImageBitmap(image);
  const canvas = document.createElement('canvas');
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('The browser could not draw the screenshot.');
  ctx.drawImage(bitmap, 0, 0);
  bitmap.close();
  const scale = canvas.width / width;
  ctx.scale(scale, scale);
  drawMarks(ctx, marks, number);
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
  if (!blob) throw new Error('The screenshot could not be encoded.');
  return blob;
}
