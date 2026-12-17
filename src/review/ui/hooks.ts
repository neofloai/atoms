'use client';

import * as React from 'react';

import type { ReviewSession, SessionState } from '../core/session';

/** The session's current state, re-rendering on every change. */
export function useSessionState(session: ReviewSession): SessionState {
  return React.useSyncExternalStore(session.subscribe, session.getSnapshot, session.getSnapshot);
}

/**
 * A number that changes whenever what is on screen may have moved: a
 * scroll anywhere (scrolled containers included, hence the capture phase),
 * a resize, or a change to the page's DOM. Markers recompute their
 * positions from it. At most once a frame.
 *
 * The observer watches `<body>`; review mode lives under `<html>`, outside
 * it, so its own redraws never trigger another.
 */
export function useViewportTick(isActive: boolean): number {
  const [tick, setTick] = React.useState(0);
  React.useEffect(() => {
    if (!isActive) return undefined;
    let frame = 0;
    const bump = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setTick((n) => n + 1);
      });
    };
    window.addEventListener('scroll', bump, true);
    window.addEventListener('resize', bump);
    const observer = new MutationObserver(bump);
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', bump, true);
      window.removeEventListener('resize', bump);
      observer.disconnect();
    };
  }, [isActive]);
  return tick;
}

/** The page's colour scheme, as the Atoms theme marks it on `<html>`, followed live. */
export function usePageScheme(): 'light' | 'dark' {
  const read = (): 'light' | 'dark' => {
    const root = document.documentElement;
    return root.hasAttribute('data-dark') || root.getAttribute('data-mui-color-scheme') === 'dark' || root.classList.contains('dark') ? 'dark' : 'light';
  };
  const [scheme, setScheme] = React.useState(read);
  React.useEffect(() => {
    const observer = new MutationObserver(() => setScheme(read()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-dark', 'data-light', 'data-mui-color-scheme'] });
    return () => observer.disconnect();
  }, []);
  return scheme;
}

/** Whether a key event was typed into a field, on the page or in review mode's own UI. */
export function isTyping(event: KeyboardEvent): boolean {
  const target = event.composedPath()[0];
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
}
