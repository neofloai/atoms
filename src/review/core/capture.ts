/**
 * The screenshot: the viewport as the reviewer sees it, without review
 * mode's own layer.
 *
 * A web page cannot photograph itself, so the page is redrawn from its
 * DOM by `modern-screenshot`. It is imported here and only here, with
 * `import()`, so the library is fetched the first time someone draws, and
 * — since review code only exists in review builds — a production bundle
 * never contains it.
 *
 * `restoreScrollPosition` keeps scrolled containers scrolled: the Atoms
 * app shell scrolls inside `main`, not the window, and without it every
 * screenshot would show the top of the page.
 */
import { REVIEW_HOST_TAG } from './schema';

/** A viewport picture and its size in CSS pixels. */
export interface Capture {
  blob: Blob;
  width: number;
  height: number;
}

/** Pictures are taken at most at 2x: sharp on a retina screen, without 3x files. */
const MAX_SCALE = 2;

const CAPTURE_TIMEOUT_MS = 15_000;

/** The page's own background, so transparent pages do not export as transparent PNGs. */
function pageBackground(): string | null {
  for (const el of [document.body, document.documentElement]) {
    const color = getComputedStyle(el).backgroundColor;
    if (color && color !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(color)) return color;
  }
  return null;
}

/** Takes the viewport as a PNG. */
export async function captureViewport(): Promise<Capture> {
  const { domToBlob } = await import('modern-screenshot');
  const width = window.innerWidth;
  const height = window.innerHeight;
  const blob = await domToBlob(document.documentElement, {
    width,
    height,
    scale: Math.min(window.devicePixelRatio || 1, MAX_SCALE),
    type: 'image/png',
    backgroundColor: pageBackground(),
    timeout: CAPTURE_TIMEOUT_MS,
    filter: (node) => !(node instanceof Element && node.localName === REVIEW_HOST_TAG),
    features: { restoreScrollPosition: true },
  });
  return { blob, width, height };
}
