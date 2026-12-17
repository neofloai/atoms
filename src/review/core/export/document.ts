/**
 * The review as an export reads it: grouped by page, counted, named, and
 * as `review.json`. Every export format starts here, so the PDF, the
 * Markdown and the JSON list the same items in the same order under the
 * same numbers.
 */
import { pageKey } from '../route';
import { REVIEW_FORMAT, REVIEW_FORMAT_VERSION } from '../schema';
import { PRIORITIES, FEEDBACK_TYPES } from '../vocabulary';

import type { Anchor, FeedbackType, PageRef, Priority, ReviewDocument, ReviewItem, ReviewMeta, ReviewProject, Shape } from '../schema';

/** What every export is built from. */
export interface ExportInput {
  project: ReviewProject;
  meta: ReviewMeta;
  items: readonly ReviewItem[];
  /** The demo's address, `location.origin` at export. */
  url: string;
  now?: Date;
}

/** One page's items, in marker order. */
export interface PageGroup {
  key: string;
  page: PageRef;
  items: ReviewItem[];
}

/** `17 Dec 2026`: unambiguous to a client in any country. */
export function formatDate(iso: string | Date): string {
  const date = typeof iso === 'string' ? new Date(iso) : iso;
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
}

/** The review's title: the reviewer's, or "<project> review, <date>". */
export function reviewTitle(project: ReviewProject, meta: ReviewMeta, now = new Date()): string {
  return meta.title?.trim() || `${project.name} review, ${formatDate(now)}`;
}

/** Lowercase words joined by hyphens, for file names. */
export function slug(value: string): string {
  return (
    value
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[^\w\s-]/g, '')
      .trim()
      .replace(/[\s_-]+/g, '-')
      .slice(0, 40) || 'page'
  );
}

/** An item's screenshot path inside the handoff zip, e.g. `screenshots/03-invoice-detail.png`. */
export function screenshotFile(item: ReviewItem): string {
  return `screenshots/${String(item.number).padStart(2, '0')}-${slug(item.page.title || item.page.path)}.png`;
}

/** Items about a page or an element, grouped by page, pages in the order they were first reviewed. */
export function groupByPage(items: readonly ReviewItem[]): PageGroup[] {
  const groups = new Map<string, PageGroup>();
  for (const item of [...items].sort((a, b) => a.number - b.number)) {
    if (item.scope === 'app') continue;
    const key = pageKey(item.page.path);
    const group = groups.get(key) ?? { key, page: item.page, items: [] };
    group.items.push(item);
    groups.set(key, group);
  }
  return [...groups.values()];
}

/** Items about the whole app. */
export function appItems(items: readonly ReviewItem[]): ReviewItem[] {
  return items.filter((item) => item.scope === 'app').sort((a, b) => a.number - b.number);
}

/** How many items there are of each priority and type. */
export function countItems(items: readonly ReviewItem[]): { total: number; byPriority: Record<Priority, number>; byType: Record<FeedbackType, number> } {
  const byPriority = Object.fromEntries(PRIORITIES.map((p) => [p.id, 0])) as Record<Priority, number>;
  const byType = Object.fromEntries(FEEDBACK_TYPES.map((t) => [t.id, 0])) as Record<FeedbackType, number>;
  for (const item of items) {
    byType[item.type] += 1;
    if (item.priority) byPriority[item.priority] += 1;
  }
  return { total: items.length, byPriority, byType };
}

/** An element in a sentence: `Button` "Approve" (appearance=outline) in `InvoiceActions` › `InvoiceDetailPage`. */
export function describeAnchor(anchor: Anchor): string {
  const [inner, ...outer] = anchor.components;
  const name = anchor.text || anchor.label;
  const quoted = name ? ` "${name}"` : '';
  if (!inner) return `\`<${anchor.tag}>\`${quoted}`;
  const props = inner.props
    ? ` (${Object.entries(inner.props)
        .map(([k, v]) => `${k}=${v}`)
        .join(', ')})`
    : '';
  const within = outer.length ? ` in ${outer.map((c) => `\`${c.name}\``).join(' › ')}` : '';
  return `\`${inner.name}\`${quoted}${props}${within}`;
}

/** A shape in a sentence: "Circle around …", "Arrow from … to …". */
export function describeShape(shape: Shape): string {
  const on = describeAnchor(shape.anchor);
  switch (shape.kind) {
    case 'rect':
      return `Box around ${on}`;
    case 'ellipse':
      return `Circle around ${on}`;
    case 'pin':
      return `Pin on ${on}`;
    case 'pen':
      return `Drawing over ${on}`;
    case 'arrow':
      return shape.from && shape.from.selector !== shape.anchor.selector ? `Arrow from ${describeAnchor(shape.from)} to ${on}` : `Arrow pointing at ${on}`;
  }
}

/** The whole review as `review.json`. */
export function buildDocument({ project, meta, items, url, now = new Date() }: ExportInput): ReviewDocument {
  const groups = groupByPage(items);
  const ordered = [...groups.flatMap((g) => g.items), ...appItems(items)];
  return {
    format: REVIEW_FORMAT,
    version: REVIEW_FORMAT_VERSION,
    project: { ...project, url },
    review: {
      title: reviewTitle(project, meta, now),
      reviewer: meta.reviewer ?? { name: 'Reviewer' },
      ...(meta.summary?.trim() ? { summary: meta.summary.trim() } : {}),
      startedAt: meta.startedAt,
      exportedAt: now.toISOString(),
    },
    pages: groups.map((g) => g.page),
    items: ordered.map(({ screenshot, ...item }) =>
      screenshot ? { ...item, screenshot: { width: screenshot.width, height: screenshot.height, marks: screenshot.marks, file: screenshotFile({ ...item, screenshot }) } } : item,
    ),
  };
}
