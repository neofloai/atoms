import { beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { anchorFor, anchorTracker, resolveAnchor, selectorFor, toAnchorSpace, toViewport } from '@/src/review/core/anchor';
import { REVIEW_HOST_TAG } from '@/src/review/core/schema';

// jsdom has no `CSS.escape`; every browser review mode runs in does.
beforeAll(() => {
  const scope = globalThis as unknown as { CSS?: { escape?: (value: string) => string } };
  if (!scope.CSS?.escape) scope.CSS = { ...scope.CSS, escape: (value: string) => value.replace(/["\\#.:[\]]/g, '\\$&') };
});

beforeEach(() => {
  document.body.innerHTML = '';
});

describe('anchors', () => {
  it('builds a selector that finds the element and nothing else', () => {
    document.body.innerHTML = `
      <main>
        <button class="MuiButton-root">Reject</button>
        <button class="MuiButton-root">Approve</button>
      </main>`;
    const approve = document.querySelectorAll('button')[1];
    const selector = selectorFor(approve);
    expect(document.querySelectorAll(selector)).toHaveLength(1);
    expect(document.querySelector(selector)).toBe(approve);
  });

  it('prefers a test id and a stable id to a position', () => {
    document.body.innerHTML = `
      <section id="invoice-actions"><button>Approve</button></section>
      <footer><button>Help</button></footer>
      <div><span data-testid="total">$1,200</span></div>`;
    expect(selectorFor(document.querySelector('[data-testid]')!)).toBe('[data-testid="total"]');
    expect(selectorFor(document.querySelector('button')!)).toBe('#invoice-actions > button');
  });

  it('records what the element says and is called', () => {
    document.body.innerHTML = `<main><button aria-label="Close" data-testid="close" role="button">  Close  </button></main>`;
    const anchor = anchorFor(document.querySelector('button')!);
    expect(anchor).toMatchObject({ tag: 'button', text: 'Close', label: 'Close', role: 'button', testId: 'close' });
  });

  it('finds the element again after the page changes around it', () => {
    document.body.innerHTML = `
      <main>
        <button>Reject</button>
        <button>Approve</button>
      </main>`;
    const anchor = anchorFor(document.querySelectorAll('button')[1]);

    // A new first button: the stored nth-of-type now names "Reject".
    document.querySelector('main')!.insertAdjacentHTML('afterbegin', '<button>Export</button>');
    const found = resolveAnchor(anchor);
    expect(found?.textContent).toBe('Reject');

    // The selector still lands on a button, so it is trusted; text is the
    // fallback only when the selector finds nothing of that tag.
    document.body.innerHTML = '<div><p><button>Approve</button></p></div>';
    expect(resolveAnchor(anchor)?.textContent).toBe('Approve');
  });

  it('finds an element by its test id when its place has changed', () => {
    document.body.innerHTML = '<main><span data-testid="total">$1,200</span></main>';
    const anchor = { ...anchorFor(document.querySelector('span')!), selector: 'aside > span' };
    document.body.innerHTML = '<aside><b data-testid="total">$1,350</b></aside>';
    expect(resolveAnchor(anchor)?.textContent).toBe('$1,350');
  });

  it('never resolves to review mode’s own UI', () => {
    document.body.innerHTML = '<main><button>Save</button></main>';
    const anchor = anchorFor(document.querySelector('button')!);
    document.body.innerHTML = `<${REVIEW_HOST_TAG}><button>Save</button></${REVIEW_HOST_TAG}>`;
    expect(resolveAnchor({ ...anchor, selector: 'nav > button' })).toBeNull();
  });

  it('survives a stored selector the browser cannot parse', () => {
    document.body.innerHTML = '<main><button>Approve</button></main>';
    const anchor = { ...anchorFor(document.querySelector('button')!), selector: 'button:::' };
    expect(resolveAnchor(anchor)?.textContent).toBe('Approve');
  });
});

describe('anchor geometry', () => {
  it('keeps a shape on its element when the element moves and grows', () => {
    const drawnOn = { x: 100, y: 200, w: 100, h: 40 };
    const points = toAnchorSpace([{ x: 100, y: 200 }, { x: 200, y: 240 }], drawnOn);
    expect(points).toEqual([{ x: 0, y: 0 }, { x: 100, y: 40 }]);
    const now = { x: 50, y: 20, w: 200, h: 40 };
    expect(toViewport(points, drawnOn, now)).toEqual([{ x: 50, y: 20 }, { x: 250, y: 60 }]);
  });
});

describe('anchor tracker', () => {
  it('reuses a found element and looks for a missing one again only after the wait', () => {
    document.body.innerHTML = '<main><button>Approve</button></main>';
    const anchor = anchorFor(document.querySelector('button')!);
    const tracker = anchorTracker(60_000);
    const first = tracker.find('a', anchor);
    expect(first?.textContent).toBe('Approve');
    expect(tracker.find('a', anchor)).toBe(first);

    document.body.innerHTML = '';
    expect(tracker.find('a', anchor)).toBeNull();
    // Back on the page, but inside the wait: not looked for yet.
    document.body.innerHTML = '<main><button>Approve</button></main>';
    expect(tracker.find('a', anchor)).toBeNull();
    expect(anchorTracker(0).find('a', anchor)?.textContent).toBe('Approve');
  });
});
