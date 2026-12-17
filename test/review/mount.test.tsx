import { act, fireEvent, waitFor, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { isAllowedHost, mountReview } from '@/src/review/ui/mount';
import { REVIEW_HOST_TAG } from '@/src/review/core/schema';

/** The review UI's root inside its shadow root, for queries that cannot pierce it. */
function reviewRoot(): HTMLElement {
  const host = document.querySelector(REVIEW_HOST_TAG);
  expect(host?.shadowRoot).toBeTruthy();
  // Emotion prepends its styles to the shadow root; the UI is the container after them.
  return [...host!.shadowRoot!.children].find((child) => child.localName === 'div') as HTMLElement;
}

let unmount: (() => void) | undefined;

afterEach(() => {
  act(() => unmount?.());
  unmount = undefined;
});

describe('mountReview', () => {
  it('adds one host with a shadow root and shows the Review button', async () => {
    // jsdom has no IndexedDB: the store falls back to memory and says so.
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    act(() => {
      unmount = mountReview({ project: { name: 'Acme portal' } });
    });
    expect(document.querySelectorAll(REVIEW_HOST_TAG)).toHaveLength(1);
    expect(mountReview({ project: { name: 'Acme portal' } })).toBe(unmount);
    expect(await within(reviewRoot()).findByRole('button', { name: /review/i })).toBeTruthy();
    // Nothing of review mode's styling reaches the page's head.
    expect(document.head.querySelector('style[data-emotion^="atoms-shadow"]')).toBeNull();
  });

  it('asks a first-time reviewer for their name, then opens the canvas', async () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    act(() => {
      unmount = mountReview({ project: { name: 'Acme portal' } });
    });
    const root = within(reviewRoot());
    fireEvent.click(await root.findByRole('button', { name: /review/i }));
    const name = await root.findByLabelText(/your name/i);
    fireEvent.change(name, { target: { value: 'Priya Shah' } });
    fireEvent.click(root.getByRole('button', { name: /start reviewing/i }));
    await waitFor(() => expect(root.getByRole('button', { name: /export/i })).toBeTruthy());
  });

  it('leaves the page alone and unmounts cleanly', () => {
    vi.spyOn(console, 'warn').mockImplementation(() => undefined);
    act(() => {
      unmount = mountReview({ project: { name: 'Acme portal' } });
    });
    act(() => unmount?.());
    unmount = undefined;
    expect(document.querySelector(REVIEW_HOST_TAG)).toBeNull();
    expect(window.__atomsReview).toBeUndefined();
  });

  it('stays dormant on a host the build does not list', () => {
    expect(mountReview({ project: { name: 'Acme portal' }, hosts: ['demo.example.com'] })()).toBeUndefined();
    expect(document.querySelector(REVIEW_HOST_TAG)).toBeNull();
  });
});

describe('isAllowedHost', () => {
  it('matches exact hosts and * wildcards', () => {
    expect(isAllowedHost('acme-git-main.vercel.app', ['*.vercel.app'])).toBe(true);
    expect(isAllowedHost('demo.neoflo.ai', ['*.vercel.app', 'demo.neoflo.ai'])).toBe(true);
    expect(isAllowedHost('app.neoflo.ai', ['*.vercel.app', 'demo.neoflo.ai'])).toBe(false);
    expect(isAllowedHost('evil.com', ['*.vercel.app'])).toBe(false);
  });
});
