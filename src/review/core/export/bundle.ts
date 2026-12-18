/**
 * The two files an export produces.
 *
 *   - The Claude handoff: one folder, zipped — `REVIEW.md`, `review.json`
 *     and `screenshots/` with each item's drawing burned in. A developer
 *     unzips it into the app's repo and tells the agent to work through
 *     `REVIEW.md`.
 *   - The PDF report: an HTML document opened in a new tab, which prints
 *     itself to PDF (see `report.ts`).
 */
import { fontFamilies, spacing } from '@/src/tokens';

import { composeScreenshot } from '../compose';
import { zip } from '../zip';
import { buildDocument, screenshotFile, slug } from './document';
import { reviewMarkdown } from './markdown';
import { fontFaceCss, reportHtml } from './report';

import type { ZipEntry } from '../zip';
import type { ExportInput } from './document';
import type { ReviewItem } from '../schema';

/** Reads a stored screenshot by id. */
export type ShotReader = (id: string) => Promise<Blob | null>;

/** `acme-portal-review-2026-12-17`: the folder and file name of an export. */
export function exportName(input: ExportInput): string {
  const day = (input.now ?? new Date()).toISOString().slice(0, 10);
  return `${slug(input.project.name)}-review-${day}`;
}

/** Each item's screenshot with its drawing and number burned in, by item number. */
async function markedScreenshots(items: readonly ReviewItem[], readShot: ShotReader): Promise<Map<number, Blob>> {
  const out = new Map<number, Blob>();
  await Promise.all(
    items.map(async (item) => {
      if (!item.screenshot) return;
      const image = await readShot(item.screenshot.id);
      if (!image) return;
      out.set(item.number, await composeScreenshot(image, item.screenshot.width, item.screenshot.marks, item.number));
    }),
  );
  return out;
}

function dataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(reader.error ?? new Error('The screenshot could not be read.'));
    reader.readAsDataURL(blob);
  });
}

/** The Claude handoff zip. */
export async function handoffZip(input: ExportInput, readShot: ShotReader): Promise<Blob> {
  const doc = buildDocument(input);
  const folder = exportName(input);
  const images = await markedScreenshots(input.items, readShot);
  const files: ZipEntry[] = [
    { name: `${folder}/REVIEW.md`, data: reviewMarkdown(doc, 'agent') },
    { name: `${folder}/review.json`, data: `${JSON.stringify(doc, null, 2)}\n` },
  ];
  for (const item of input.items) {
    const image = images.get(item.number);
    if (image) files.push({ name: `${folder}/${screenshotFile(item)}`, data: image });
  }
  return zip(files);
}

/** The PDF report's HTML, screenshots inlined. */
export async function reportDocument(input: ExportInput, readShot: ShotReader): Promise<string> {
  const doc = buildDocument(input);
  const blobs = await markedScreenshots(input.items, readShot);
  const images = new Map<number, string>();
  await Promise.all([...blobs].map(async ([number, blob]) => images.set(number, await dataUrl(blob))));
  return reportHtml(doc, images, fontFaceCss());
}

/** The review as Markdown for people (Slack, email): no images, no file paths. */
export function peopleMarkdown(input: ExportInput): string {
  return reviewMarkdown(buildDocument(input), 'people');
}

/** Saves a file through the browser's download flow. */
export function download(blob: Blob, name: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
}

/**
 * Opens the report in a new tab. The tab is opened before the report is
 * built — inside the click — because a browser blocks a window opened
 * after an `await`. It shows a line of text until the report arrives.
 */
export function openReportWindow(): Window | null {
  const win = window.open('', '_blank');
  if (win) {
    win.document.write(`<p style='font-family: ${fontFamilies.product.sans}; padding: ${spacing.component.md}px'>Preparing the report…</p>`);
  }
  return win;
}

/** Puts the report into the tab `openReportWindow` opened. Falls back to a download when the tab was blocked. */
export function showReport(win: Window | null, html: string, name: string): void {
  const blob = new Blob([html], { type: 'text/html' });
  if (win && !win.closed) {
    const url = URL.createObjectURL(blob);
    win.location.href = url;
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    return;
  }
  download(blob, `${name}.html`);
}

/** Puts text on the clipboard, falling back to the old way on plain-http pages that have no async clipboard. */
export async function copyText(value: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const area = document.createElement('textarea');
  area.value = value;
  area.style.cssText = 'position:fixed;opacity:0;';
  document.body.appendChild(area);
  area.select();
  const isCopied = document.execCommand('copy');
  area.remove();
  if (!isCopied) throw new Error('The browser blocked the clipboard.');
}
