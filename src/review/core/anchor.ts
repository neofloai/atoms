/**
 * Anchors: which element a shape is about, how to describe it, and how to
 * find it again after a reload, a scroll or a redeploy.
 *
 * A shape is stored relative to its anchor element and redrawn from that
 * element's current box, so a marker stays on the button it circled when
 * the page scrolls or the window narrows. When the element cannot be found
 * again, the item still has its screenshot; it is shown as "not on this
 * page now" instead of floating where the button used to be.
 */
import { componentChain } from './fiber';
import { REVIEW_HOST_TAG } from './schema';

import type { Anchor, Box, Point, ShapeKind } from './schema';

/** Longest text kept on an anchor. */
const TEXT_LIMIT = 80;

/** Longest text read for a wording suggestion. */
const WORDING_LIMIT = 500;

/** How many levels a selector climbs before it gives up on being unique. */
const SELECTOR_DEPTH = 10;

/** Below this overlap a drawn box is "an area", not "that element". */
const MATCH_THRESHOLD = 0.35;

/** Collapses whitespace and shortens. */
function clip(value: string, limit: number): string {
  const flat = value.replace(/\s+/g, ' ').trim();
  return flat.length > limit ? `${flat.slice(0, limit - 1)}…` : flat;
}

/** The visible text of an element, flattened. */
export function textOf(element: Element, limit = TEXT_LIMIT): string {
  // `innerText` skips hidden text; environments without layout lack it.
  const raw = element instanceof HTMLElement && typeof element.innerText === 'string' ? element.innerText : element.textContent;
  return clip(raw ?? '', limit);
}

/** The text a wording item starts from: the element's own text, longer than an anchor keeps. */
export function wordingOf(element: Element): string {
  return textOf(element, WORDING_LIMIT);
}

/** A DOMRect as a Box. */
export function boxOf(element: Element): Box {
  const r = element.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height };
}

/** The box around a set of points. */
export function boundsOf(points: readonly Point[]): Box {
  const xs = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const x = Math.min(...xs);
  const y = Math.min(...ys);
  return { x, y, w: Math.max(...xs) - x, h: Math.max(...ys) - y };
}

/** Overlap of two boxes, as a share of their union (0 to 1). */
function overlap(a: Box, b: Box): number {
  const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  if (w <= 0 || h <= 0) return 0;
  const shared = w * h;
  return shared / (a.w * a.h + b.w * b.h - shared);
}

/** Whether `outer` holds `inner`, give or take a few pixels. */
function holds(outer: Box, inner: Box, slack = 6): boolean {
  return (
    outer.x - slack <= inner.x &&
    outer.y - slack <= inner.y &&
    outer.x + outer.w + slack >= inner.x + inner.w &&
    outer.y + outer.h + slack >= inner.y + inner.h
  );
}

/** The page's own element at a point, looking through review mode's layer. */
export function pageElementAt(x: number, y: number): Element | null {
  for (const el of document.elementsFromPoint(x, y)) {
    if (el.localName === REVIEW_HOST_TAG) continue;
    if (el === document.documentElement) return document.body;
    // An icon's path or a glyph inside a button: the button is the thing.
    let target: Element = el;
    while (target.parentElement && target instanceof SVGElement && target.localName !== 'svg') target = target.parentElement;
    if (target.localName === 'svg' && target.parentElement) target = target.parentElement;
    return target;
  }
  return null;
}

/** The elements from `start` up to `<body>`. */
function ancestry(start: Element): Element[] {
  const chain: Element[] = [];
  for (let el: Element | null = start; el && el !== document.documentElement; el = el.parentElement) chain.push(el);
  return chain;
}

/**
 * The element a shape is about.
 *
 * A pin, and an arrow's head, point at the element under them. A box,
 * circle or drawing is about the element it best outlines — the reviewer
 * circles a button a little wider than the button — and, when it outlines
 * no single element, the smallest one that holds the whole area.
 */
export function elementForShape(kind: ShapeKind, points: readonly Point[]): Element | null {
  if (kind === 'pin') return pageElementAt(points[0].x, points[0].y);
  if (kind === 'arrow') return pageElementAt(points[points.length - 1].x, points[points.length - 1].y);
  const area = boundsOf(points);
  const start = pageElementAt(area.x + area.w / 2, area.y + area.h / 2);
  if (!start) return null;
  const chain = ancestry(start);
  let best: Element | null = null;
  let bestScore = 0;
  for (const el of chain) {
    const score = overlap(boxOf(el), area);
    if (score > bestScore) {
      best = el;
      bestScore = score;
    }
  }
  if (best && bestScore >= MATCH_THRESHOLD) return best;
  return chain.find((el) => holds(boxOf(el), area)) ?? document.body;
}

/** An id worth putting in a selector: not one a library generated. */
function isStableId(id: string): boolean {
  return /^[A-Za-z][\w-]*$/.test(id) && !/^(mui|:r|r\d|radix|headlessui)/i.test(id) && !/\d{3,}/.test(id);
}

/** One step of a selector: the tag, MUI's stable root class, and a position when siblings share both. */
function step(el: Element): string {
  const testId = el.getAttribute('data-testid');
  if (testId) return `[data-testid="${CSS.escape(testId)}"]`;
  if (el.id && isStableId(el.id)) return `#${CSS.escape(el.id)}`;
  const muiRoot = [...el.classList].find((c) => /^Mui[A-Za-z]+-root$/.test(c));
  let part = el.localName + (muiRoot ? `.${muiRoot}` : '');
  const parent = el.parentElement;
  if (parent) {
    const same = [...parent.children].filter((s) => s.localName === el.localName);
    if (same.length > 1) part += `:nth-of-type(${same.indexOf(el) + 1})`;
  }
  return part;
}

/** A selector that finds `element`, as short as stays unique in the page. */
export function selectorFor(element: Element): string {
  const parts: string[] = [];
  for (let el: Element | null = element, depth = 0; el && el !== document.documentElement && depth < SELECTOR_DEPTH; el = el.parentElement, depth += 1) {
    parts.unshift(step(el));
    const selector = parts.join(' > ');
    try {
      if (document.querySelectorAll(selector).length === 1) return selector;
    } catch {
      // A step the browser cannot parse: keep climbing, the next one may be unique.
    }
    if (parts[0].startsWith('#') || parts[0].startsWith('[data-testid')) break;
  }
  return parts.join(' > ');
}

/** Everything needed to describe `element` and find it again. */
export function anchorFor(element: Element): Anchor {
  const label =
    element.getAttribute('aria-label') ??
    element.getAttribute('title') ??
    element.getAttribute('placeholder') ??
    element.getAttribute('alt') ??
    undefined;
  const text = textOf(element);
  const anchor: Anchor = {
    selector: selectorFor(element),
    tag: element.localName,
    components: componentChain(element),
    box: boxOf(element),
  };
  if (text) anchor.text = text;
  if (label) anchor.label = clip(label, TEXT_LIMIT);
  const role = element.getAttribute('role');
  if (role) anchor.role = role;
  const testId = element.getAttribute('data-testid');
  if (testId) anchor.testId = testId;
  return anchor;
}

/**
 * The element an anchor points at today, or null.
 *
 * The selector is trusted when it finds an element with the same tag:
 * data in a demo moves, and a row whose amount changed is still the row.
 * Without it, an element of the same tag and text is looked for, the
 * innermost component's name breaking a tie.
 */
export function resolveAnchor(anchor: Anchor): Element | null {
  try {
    const found = document.querySelector(anchor.selector);
    if (found && found.localName === anchor.tag) return found;
  } catch {
    // An unparseable stored selector falls through to the text search.
  }
  if (anchor.testId) {
    const byTestId = document.querySelector(`[data-testid="${CSS.escape(anchor.testId)}"]`);
    if (byTestId) return byTestId;
  }
  if (!anchor.text) return null;
  const candidates = [...document.querySelectorAll(anchor.tag)].filter(
    (el) => !el.closest(REVIEW_HOST_TAG) && textOf(el) === anchor.text,
  );
  if (candidates.length <= 1) return candidates[0] ?? null;
  const inner = anchor.components[0]?.name;
  return candidates.find((el) => componentChain(el)[0]?.name === inner) ?? candidates[0];
}

/** Finds the elements shapes were drawn on, again and again as the page changes. */
export interface AnchorTracker {
  /**
   * The element for `anchor` now, or `null` when it is not on the page.
   * `key` names the shape, so a found element is reused while it stays
   * connected.
   */
  find: (key: string, anchor: Anchor) => Element | null;
}

/**
 * A tracker for markers that are redrawn on every scroll and resize. A
 * found element is kept while it stays in the document. A missing one is
 * looked for again at most every `retryMs`, because the fallback search
 * reads every element with the anchor's tag.
 */
export function anchorTracker(retryMs: number): AnchorTracker {
  const known = new Map<string, { element: Element | null; at: number }>();
  return {
    find(key, anchor) {
      const last = known.get(key);
      if (last?.element?.isConnected) return last.element;
      const now = performance.now();
      if (last && now - last.at <= retryMs) return null;
      const element = resolveAnchor(anchor);
      known.set(key, { element, at: now });
      return element;
    },
  };
}

/** Points drawn in the viewport, made relative to an anchor's box. */
export function toAnchorSpace(points: readonly Point[], box: Box): Point[] {
  return points.map((p) => ({ x: p.x - box.x, y: p.y - box.y }));
}

/**
 * Anchor-relative points placed on the anchor's box today. They scale
 * with the element, so a pin at a button's right edge stays at its right
 * edge when the button grows.
 */
export function toViewport(points: readonly Point[], drawnOn: Box, now: Box): Point[] {
  const sx = drawnOn.w > 0 ? now.w / drawnOn.w : 1;
  const sy = drawnOn.h > 0 ? now.h / drawnOn.h : 1;
  return points.map((p) => ({ x: now.x + p.x * sx, y: now.y + p.y * sy }));
}
