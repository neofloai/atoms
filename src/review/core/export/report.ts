/**
 * The PDF report: a standalone HTML document the browser prints to PDF.
 *
 * Written for the client's own stakeholders, who were not in the demo: a
 * cover saying who reviewed what and how much they found, a one-line
 * table of every item, then a section per page with each item's words and
 * its marked-up screenshot, then what to keep and the notes about the
 * whole app.
 *
 * Built as a string, not with React, so it costs the review build nothing
 * extra and the file stands on its own: screenshots are inlined as data
 * URLs, and the app's own brand fonts are carried across by copying its
 * `@font-face` rules with absolute URLs.
 */
import { pageKey } from '../route';
import { FEEDBACK_TYPES, PRIORITIES, isRanked, priorityLabel, priorityRole, typeLabel, typeRole } from '../vocabulary';
import { appItems, countItems, describeShape, formatDate, groupByPage } from './document';
import { REPORT_CSS } from './reportStyles';

import type { ReviewDocument, ReviewItem } from '../schema';

type DocumentItem = ReviewDocument['items'][number];

/** Escapes text for HTML. Everything the reviewer typed goes through it. */
export function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);
}

const e = escapeHtml;

/**
 * The page's `@font-face` rules with their URLs made absolute, so the
 * report — a document of its own — draws in the app's fonts. Stylesheets
 * from another origin cannot be read and are skipped.
 */
export function fontFaceCss(): string {
  const rules: string[] = [];
  for (const sheet of Array.from(document.styleSheets)) {
    let list: CSSRuleList;
    try {
      list = sheet.cssRules;
    } catch {
      continue;
    }
    const base = sheet.href ?? document.baseURI;
    for (const rule of Array.from(list)) {
      if (rule.constructor.name !== 'CSSFontFaceRule' && !rule.cssText.startsWith('@font-face')) continue;
      rules.push(rule.cssText.replace(/url\((['"]?)([^'")]+)\1\)/g, (_, quote: string, url: string) => `url(${quote}${new URL(url, base).href}${quote})`));
    }
  }
  return rules.join('\n');
}

function tags(item: DocumentItem): string {
  const type = `<span class="tag tag-${typeRole(item.type)}">${e(typeLabel(item.type))}</span>`;
  const priority = isRanked(item.type) && item.priority ? ` <span class="tag tag-${priorityRole(item.priority)}">${e(priorityLabel(item.priority))}</span>` : '';
  return type + priority;
}

function itemCard(item: DocumentItem, images: ReadonlyMap<number, string>): string {
  const wording = item.wording
    ? `<dl class="wording"><dt>Text now</dt><dd>${e(item.wording.current)}</dd><dt>Text wanted</dt><dd><strong>${e(item.wording.suggested)}</strong></dd></dl>`
    : '';
  const where = item.shapes.length ? `<p class="where">${item.shapes.map((s) => e(describeShape(s).replace(/`/g, ''))).join('<br>')}</p>` : '';
  const image = images.get(item.number);
  const shot = image ? `<img class="shot" src="${image}" alt="Screenshot for item ${item.number}">` : '';
  const context = `${item.context.viewport.width} × ${item.context.viewport.height} · ${item.context.colorMode} mode · ${formatDate(item.createdAt)}`;
  return `<article class="item" id="item-${item.number}">
  <div class="item-head"><span class="number">${item.number}</span>${tags(item)}<span class="muted" style="margin-left:auto">${e(context)}</span></div>
  <p class="comment">${e(item.comment.trim() || '(no comment)')}</p>${wording}${where}${shot}
</article>`;
}

function cover(doc: ReviewDocument): string {
  const counts = countItems(doc.items as ReviewItem[]);
  const { reviewer } = doc.review;
  const build = [doc.project.version, doc.project.commit && `(${doc.project.commit})`].filter(Boolean).join(' ');
  const facts: [string, string][] = [
    ['Reviewed by', reviewer.company ? `${reviewer.name}, ${reviewer.company}` : reviewer.name],
    ['Date', formatDate(doc.review.exportedAt)],
    ['Reviewed at', doc.project.url],
  ];
  if (build) facts.push(['Build', build]);
  const stats = [
    ['Items', counts.total],
    ...PRIORITIES.map((p) => [p.label, counts.byPriority[p.id]] as const),
    ...FEEDBACK_TYPES.filter((t) => !t.isRanked).map((t) => [t.id === 'keep' ? 'To keep' : `${t.label}s`, counts.byType[t.id]] as const),
  ];
  return `<header class="cover">
  <p class="eyebrow">${e(doc.project.name)} · Review</p>
  <h1>${e(doc.review.title)}</h1>
  <dl class="facts">${facts.map(([k, v]) => `<dt>${e(k)}</dt><dd>${e(v)}</dd>`).join('')}</dl>
  <div class="stats">${stats.map(([k, v]) => `<div class="stat"><strong>${v}</strong>${e(String(k))}</div>`).join('')}</div>
  ${doc.review.summary ? `<div class="summary">${e(doc.review.summary)}</div>` : ''}
</header>`;
}

function summaryTable(items: readonly DocumentItem[]): string {
  const rows = items
    .map(
      (item) =>
        `<tr><td><a href="#item-${item.number}">${item.number}</a></td><td>${e(item.scope === 'app' ? 'Whole app' : item.page.title)}</td><td>${tags(item)}</td><td>${e(item.comment.trim().split('\n')[0].slice(0, 120) || '(no comment)')}</td></tr>`,
    )
    .join('');
  return `<section><h2>All items</h2><p class="muted">In the order they appear below.</p>
<table><thead><tr><th>#</th><th>Page</th><th>Type</th><th>Feedback</th></tr></thead><tbody>${rows}</tbody></table></section>`;
}

/** The report as a complete HTML document. `images` maps item numbers to marked-up screenshots (data URLs). */
export function reportHtml(doc: ReviewDocument, images: ReadonlyMap<number, string>, fonts = ''): string {
  const items = doc.items as DocumentItem[];
  const tasks = items.filter((item) => item.type !== 'keep');
  const groups = groupByPage(tasks as ReviewItem[]);
  const app = appItems(tasks as ReviewItem[]) as DocumentItem[];
  const keep = items.filter((item) => item.type === 'keep');
  const ordered = [...groups.flatMap((g) => g.items as DocumentItem[]), ...app, ...keep];

  const pages = groups
    .map(
      (g) => `<section class="page-section"><h2>${e(g.page.title)}</h2><p class="muted mono">${e(g.key)}</p>
${g.items.map((item) => itemCard(item as DocumentItem, images)).join('\n')}</section>`,
    )
    .join('\n');
  const appSection = app.length
    ? `<section class="page-section"><h2>Whole app</h2><p class="muted">Feedback about the app as a whole, not one page.</p>${app.map((item) => itemCard(item, images)).join('\n')}</section>`
    : '';
  const keepSection = keep.length
    ? `<section class="page-section"><h2>Keep</h2><p class="muted">What works well and should stay as it is.</p>${keep
        .map((item) => itemCard(item, images).replace('<article class="item"', `<article class="item" data-page="${e(item.scope === 'app' ? 'Whole app' : pageKey(item.page.path))}"`))
        .join('\n')}</section>`
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(doc.review.title)}</title>
<style>${fonts}\n${REPORT_CSS}</style>
</head>
<body>
<div class="toolbar"><span class="muted">Choose "Save as PDF" as the destination.</span><button type="button" onclick="window.print()">Save as PDF</button></div>
<main>
${cover(doc)}
${summaryTable(ordered)}
${pages}
${appSection}
${keepSection}
</main>
<script>
  window.addEventListener('load', function () {
    var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    ready.then(function () { setTimeout(function () { window.print(); }, 300); });
  });
</script>
</body>
</html>`;
}
