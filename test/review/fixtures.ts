import type { Anchor, ReviewItem, ReviewMeta, ReviewProject, Shape } from '@/src/review/core/schema';

/** The demo every review test is about. */
export const PROJECT: ReviewProject = { id: 'acme-demo', name: 'Acme invoices', version: '0.3.0', commit: 'a1b2c3d' };

/** A reviewer who has started, on a fixed date. */
export const META: ReviewMeta = {
  reviewer: { name: 'Priya Shah', company: 'Acme' },
  startedAt: '2026-12-17T09:00:00.000Z',
  nextNumber: 1,
};

/** An anchor on a button, as `anchorFor` would build it. */
export function buttonAnchor(text: string, overrides: Partial<Anchor> = {}): Anchor {
  return {
    selector: 'main > button:nth-of-type(2)',
    tag: 'button',
    text,
    components: [{ name: 'Button', props: { appearance: 'outline' } }, { name: 'InvoiceActions' }],
    box: { x: 100, y: 200, w: 120, h: 40 },
    ...overrides,
  };
}

/** A rectangle drawn round a button. */
export function rectAround(text: string): Shape {
  return { kind: 'rect', points: [{ x: -4, y: -4 }, { x: 124, y: 44 }], anchor: buttonAnchor(text) };
}

let next = 1;

/** A saved item; every call gets the next number unless one is given. */
export function makeItem(overrides: Partial<ReviewItem> = {}): ReviewItem {
  const number = overrides.number ?? next++;
  return {
    id: `item-${number}`,
    number,
    scope: 'element',
    type: 'change',
    priority: 'should',
    comment: `Comment ${number}`,
    page: { path: '/invoices/INV-0042', title: 'Invoice INV-0042' },
    shapes: [rectAround('Approve')],
    context: { viewport: { width: 1440, height: 900 }, colorMode: 'light', userAgent: 'test' },
    createdAt: '2026-12-17T09:10:00.000Z',
    updatedAt: '2026-12-17T09:10:00.000Z',
    ...overrides,
  };
}

/** A blob's bytes. jsdom's `Blob` has no `arrayBuffer()`; its `FileReader` reads one. */
export function bytesOf(blob: Blob): Promise<Uint8Array> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(new Uint8Array(reader.result as ArrayBuffer));
    reader.onerror = () => reject(reader.error);
    reader.readAsArrayBuffer(blob);
  });
}
