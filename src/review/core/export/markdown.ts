/**
 * The review as Markdown, for two readers.
 *
 *   - `REVIEW.md`, for an AI agent working in the app's repo: the items as
 *     a checklist, each with its page, the elements it was drawn on, a
 *     selector hint and its screenshot, under instructions on how to work
 *     through them. Keep items are constraints, not tasks, so they get a
 *     section of their own.
 *   - "Copy as Markdown", for people in Slack or email: the same items,
 *     without selectors, file paths or instructions.
 */
import { pageKey } from '../route';
import { isRanked, priorityLabel, typeLabel } from '../vocabulary';
import { appItems, countItems, describeShape, formatDate, groupByPage } from './document';

import type { ReviewDocument, ReviewItem } from '../schema';

type DocumentItem = ReviewDocument['items'][number];

/** Who the Markdown is for. */
export type MarkdownAudience = 'agent' | 'people';

const plural = (n: number, one: string, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

/** "3. Must have · Change", or "5. Question" for an unranked type. */
function heading(item: DocumentItem): string {
  const ranked = isRanked(item.type) && item.priority ? `${priorityLabel(item.priority)} · ` : '';
  return `${item.number}. ${ranked}${typeLabel(item.type)}`;
}

/** The reviewer's words as a quote, or a note that there are none. */
function quote(text: string): string {
  const body = text.trim();
  return body ? body.split('\n').map((line) => `> ${line}`).join('\n') : '> (no comment)';
}

/** One line per thing an agent needs to act on the item. */
function agentDetails(item: DocumentItem): string[] {
  const lines: string[] = [];
  for (const shape of item.shapes) {
    lines.push(`- ${describeShape(shape)}`);
    lines.push(`  Selector: \`${shape.anchor.selector}\``);
  }
  if (item.wording) lines.push(`- Text now: "${item.wording.current}"`, `- Text wanted: "${item.wording.suggested}"`);
  if (item.screenshot) lines.push(`- Screenshot: ${item.screenshot.file}`);
  lines.push(`- Viewport: ${item.context.viewport.width} × ${item.context.viewport.height}, ${item.context.colorMode} mode`);
  return lines;
}

/** An item as a REVIEW.md checklist entry. */
function agentItem(item: DocumentItem): string {
  return [`### [ ] ${heading(item)}`, '', quote(item.comment), '', ...agentDetails(item)].join('\n');
}

/** An item as a line a person reads. */
function peopleItem(item: DocumentItem): string {
  const words = item.comment.trim().replace(/\n+/g, ' ') || '(no comment)';
  const wording = item.wording ? ` Text now: "${item.wording.current}". Wanted: "${item.wording.suggested}".` : '';
  return `- **${heading(item)}**: ${words}${wording}`;
}

const AGENT_INSTRUCTIONS = `## How to work through this review

This review was drawn on the running app with Atoms Review. Each item is one piece of feedback: what the reviewer drew, on which page and element, and what they wrote.

- Work through the items one at a time: Must have first, then Should have, then Nice to have. Tick an item's box when it is done.
- Find each element from its route, its component names and the text in quotes. The selector is how review mode found it in the browser: a hint, not something to search the code for.
- Open the item's screenshot. The reviewer's drawing and the item's number are on it.
- A Wording item gives the text now and the text wanted. Change that text and nothing else.
- A Question needs an answer, not a code change. Write the answer under the item.
- Never change anything listed under Keep.
- If an item cannot be found, or two items contradict each other, list them and stop rather than guess.`;

/** The lines under the title: who, when, what was reviewed, how much. */
function header(doc: ReviewDocument): string[] {
  const { reviewer } = doc.review;
  const who = reviewer.company ? `${reviewer.name} (${reviewer.company})` : reviewer.name;
  const build = [doc.project.version, doc.project.commit && `(${doc.project.commit})`].filter(Boolean).join(' ');
  const line = [who, formatDate(doc.review.exportedAt), build && `build ${build}`, doc.project.url].filter(Boolean).join(' · ');
  const counts = countItems(doc.items as ReviewItem[]);
  const ranked = [
    counts.byPriority.must && `${counts.byPriority.must} must have`,
    counts.byPriority.should && `${counts.byPriority.should} should have`,
    counts.byPriority.could && `${counts.byPriority.could} nice to have`,
  ].filter(Boolean);
  const tally = [
    `${plural(counts.total, 'item')}${ranked.length ? `: ${ranked.join(', ')}` : ''}`,
    counts.byType.question && plural(counts.byType.question, 'question'),
    counts.byType.keep && `${counts.byType.keep} to keep`,
  ].filter(Boolean);
  return [line, '', tally.join(' · ')];
}

/** The review as Markdown for `audience`. */
export function reviewMarkdown(doc: ReviewDocument, audience: MarkdownAudience): string {
  const items = doc.items as DocumentItem[];
  const isAgent = audience === 'agent';
  const render = isAgent ? agentItem : peopleItem;
  const gap = isAgent ? '\n\n' : '\n';
  const out: string[] = [`# ${isAgent ? 'Client review: ' : ''}${doc.review.title}`, '', ...header(doc)];
  if (doc.review.summary) out.push('', '## Overall notes', '', quote(doc.review.summary));
  if (isAgent) out.push('', AGENT_INSTRUCTIONS);

  const tasks = items.filter((item) => item.type !== 'keep');
  for (const group of groupByPage(tasks as ReviewItem[])) {
    out.push('', `## ${group.page.title} · \`${group.key}\``, '', group.items.map((item) => render(item as DocumentItem)).join(gap));
  }
  const app = appItems(tasks as ReviewItem[]);
  if (app.length) out.push('', '## Whole app', '', app.map((item) => render(item as DocumentItem)).join(gap));

  const keep = items.filter((item) => item.type === 'keep');
  if (keep.length) {
    out.push('', isAgent ? '## Keep (do not change)' : '## Keep', '');
    for (const item of keep) {
      const where = item.scope === 'app' ? 'Whole app' : `${item.page.title} (\`${pageKey(item.page.path)}\`)`;
      const what = isAgent && item.shapes[0] ? ` ${describeShape(item.shapes[0])}.` : '';
      out.push(`- **${item.number}.** ${where}.${what} ${item.comment.trim() || '(no comment)'}`.replace(/\s+$/, ''));
    }
  }
  return `${out.join('\n')}\n`;
}

/** One item, ready to paste into an agent: its page, elements and words, without a screenshot. */
export function itemMarkdown(item: ReviewItem, url: string): string {
  const where = item.scope === 'app' ? 'the whole app' : `\`${pageKey(item.page.path)}\` (${item.page.title}) at ${url}`;
  const withoutShot: DocumentItem = { ...item, screenshot: undefined };
  return [`Review feedback on ${where}:`, '', agentItem(withoutShot).replace('### [ ] ', '### ')].join('\n');
}
