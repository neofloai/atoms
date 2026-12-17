import { describe, expect, it } from 'vitest';

import { exportName, handoffZip, peopleMarkdown } from '@/src/review/core/export/bundle';
import { buildDocument, describeShape, groupByPage, screenshotFile } from '@/src/review/core/export/document';
import { itemMarkdown, reviewMarkdown } from '@/src/review/core/export/markdown';
import { escapeHtml, reportHtml } from '@/src/review/core/export/report';
import { REVIEW_FORMAT, REVIEW_FORMAT_VERSION } from '@/src/review/core/schema';

import { buttonAnchor, bytesOf, makeItem, META, PROJECT, rectAround } from './fixtures';

const NOW = new Date('2026-12-17T15:00:00.000Z');
const URL_ = 'https://demo.example.com';

/** A small review across two pages, the whole app and a keep. */
function review() {
  const items = [
    makeItem({ number: 1, priority: 'should', comment: 'Approve is hard to find.\nMake it the main button.' }),
    makeItem({
      number: 2,
      type: 'wording',
      priority: 'could',
      comment: '',
      wording: { current: 'Submit', suggested: 'Send for approval' },
      page: { path: '/invoices?status=open', title: 'Invoices' },
    }),
    makeItem({ number: 3, scope: 'app', type: 'add', priority: 'must', comment: 'Bulk export to CSV.', shapes: [] }),
    makeItem({ number: 4, type: 'keep', priority: undefined, comment: 'Love the status pills.' }),
    makeItem({
      number: 5,
      type: 'question',
      priority: undefined,
      comment: 'Can approvers see the audit trail?',
      screenshot: { id: 'shot-5', width: 1440, height: 900, marks: [] },
    }),
  ];
  return { project: PROJECT, meta: { ...META, summary: 'Strong start. Approvals need work.' }, items, url: URL_, now: NOW };
}

describe('review.json', () => {
  it('is versioned and names screenshots by file, not by id', () => {
    const doc = buildDocument(review());
    expect(doc.format).toBe(REVIEW_FORMAT);
    expect(doc.version).toBe(REVIEW_FORMAT_VERSION);
    expect(doc.project).toMatchObject({ name: 'Acme invoices', url: URL_ });
    expect(doc.review).toMatchObject({ reviewer: { name: 'Priya Shah', company: 'Acme' }, exportedAt: NOW.toISOString() });
    const five = doc.items.find((item) => item.number === 5)!;
    expect(five.screenshot).toEqual({ width: 1440, height: 900, marks: [], file: 'screenshots/05-invoice-inv-0042.png' });
    expect(JSON.stringify(doc)).not.toContain('shot-5');
  });

  it('lists pages in the order they were first reviewed, ignoring the query', () => {
    const groups = groupByPage([
      makeItem({ number: 7, page: { path: '/b?x=1', title: 'B' } }),
      makeItem({ number: 6, page: { path: '/a', title: 'A' } }),
      makeItem({ number: 8, page: { path: '/b?x=2', title: 'B' } }),
    ]);
    expect(groups.map((g) => [g.key, g.items.map((i) => i.number)])).toEqual([
      ['/a', [6]],
      ['/b', [7, 8]],
    ]);
  });

  it('names screenshot files by number and page', () => {
    expect(screenshotFile(makeItem({ number: 3, page: { path: '/x', title: 'Invoice detail' } }))).toBe('screenshots/03-invoice-detail.png');
  });
});

describe('shapes in words', () => {
  it('names the element, its props and the components around it', () => {
    expect(describeShape(rectAround('Approve'))).toBe('Box around `Button` "Approve" (appearance=outline) in `InvoiceActions`');
  });

  it('says where an arrow goes from and to', () => {
    const arrow = {
      kind: 'arrow' as const,
      points: [],
      from: buttonAnchor('Reject', { selector: 'main > button:nth-of-type(1)' }),
      anchor: buttonAnchor('More', { selector: 'main > button:nth-of-type(3)', components: [] }),
    };
    expect(describeShape(arrow)).toBe('Arrow from `Button` "Reject" (appearance=outline) in `InvoiceActions` to `<button>` "More"');
  });
});

describe('REVIEW.md', () => {
  const md = reviewMarkdown(buildDocument(review()), 'agent');

  it('opens with who, when, which build and how much', () => {
    expect(md).toContain('# Client review: Acme invoices review');
    expect(md).toContain('Priya Shah (Acme) · 17 Dec 2026 · build 0.3.0 (a1b2c3d) · https://demo.example.com');
    expect(md).toContain('5 items: 1 must have, 1 should have, 1 nice to have · 1 question · 1 to keep');
    expect(md).toContain('## How to work through this review');
    expect(md).toContain('> Strong start. Approvals need work.');
  });

  it('lists items as a checklist under their page, with what an agent needs', () => {
    expect(md).toContain('## Invoice INV-0042 · `/invoices/INV-0042`');
    expect(md).toContain('### [ ] 1. Should have · Change\n\n> Approve is hard to find.\n> Make it the main button.');
    expect(md).toContain('  Selector: `main > button:nth-of-type(2)`');
    expect(md).toContain('- Text now: "Submit"\n- Text wanted: "Send for approval"');
    expect(md).toContain('### [ ] 5. Question');
    expect(md).toContain('- Screenshot: screenshots/05-invoice-inv-0042.png');
  });

  it('puts whole-app items and keeps in sections of their own', () => {
    expect(md).toContain('## Whole app\n\n### [ ] 3. Must have · Add');
    expect(md).toContain('## Keep (do not change)');
    expect(md).toMatch(/- \*\*4\.\*\* Invoice INV-0042 \(`\/invoices\/INV-0042`\)\. Box around .* Love the status pills\./);
    expect(md).not.toContain('### [ ] 4.');
  });

  it('copies one item for an agent without its screenshot', () => {
    const one = itemMarkdown(review().items[4], URL_);
    expect(one).toContain('Review feedback on `/invoices/INV-0042` (Invoice INV-0042) at https://demo.example.com');
    expect(one).toContain('### 5. Question');
    expect(one).not.toContain('Screenshot');
  });
});

describe('Markdown for people', () => {
  it('has the items without selectors or instructions', () => {
    const md = peopleMarkdown(review());
    expect(md).toContain('# Acme invoices review');
    expect(md).toContain('- **1. Should have · Change**: Approve is hard to find. Make it the main button.');
    expect(md).not.toContain('Selector');
    expect(md).not.toContain('How to work through');
  });
});

describe('the report', () => {
  it('escapes what the reviewer typed', () => {
    expect(escapeHtml(`<img src=x onerror="alert('x')">&`)).toBe('&lt;img src=x onerror=&quot;alert(&#39;x&#39;)&quot;&gt;&amp;');
    const input = review();
    input.items[0] = { ...input.items[0], comment: '<script>alert(1)</script>' };
    const html = reportHtml(buildDocument(input), new Map());
    expect(html).not.toContain('<script>alert(1)</script>');
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;');
  });

  it('has a section per page, then the whole app, then keeps, with screenshots where there are any', () => {
    const html = reportHtml(buildDocument(review()), new Map([[5, 'data:image/png;base64,AAAA']]));
    const order = ['<h2>Invoice INV-0042</h2>', '<h2>Invoices</h2>', '<h2>Whole app</h2>', '<h2>Keep</h2>'].map((h) => html.indexOf(h));
    expect(order.every((at) => at > 0)).toBe(true);
    expect([...order].sort((a, b) => a - b)).toEqual(order);
    expect(html).toContain('data:image/png;base64,AAAA');
    expect(html).toContain('@page');
  });
});

describe('the handoff zip', () => {
  it('holds REVIEW.md and review.json in a dated folder', async () => {
    const input = { ...review(), items: review().items.filter((item) => !item.screenshot) };
    expect(exportName(input)).toBe('acme-invoices-review-2026-12-17');
    const archive = await handoffZip(input, async () => null);
    const names = await zipNames(archive);
    expect(names).toEqual(['acme-invoices-review-2026-12-17/REVIEW.md', 'acme-invoices-review-2026-12-17/review.json']);
  });
});

/** The file names in a zip, read from its central directory. */
async function zipNames(archive: Blob): Promise<string[]> {
  const bytes = await bytesOf(archive);
  const view = new DataView(bytes.buffer);
  const end = bytes.length - 22;
  const count = view.getUint16(end + 10, true);
  let at = view.getUint32(end + 16, true);
  const names: string[] = [];
  for (let i = 0; i < count; i += 1) {
    const nameLength = view.getUint16(at + 28, true);
    const extra = view.getUint16(at + 30, true);
    const comment = view.getUint16(at + 32, true);
    names.push(new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + nameLength)));
    at += 46 + nameLength + extra + comment;
  }
  return names;
}

