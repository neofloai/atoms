'use client';

import * as React from 'react';
import { createRoot } from 'react-dom/client';

import { SnackbarProvider } from '@/src/components/Snackbar';
import { ShadowThemeProvider } from '@/src/theme/ShadowThemeProvider';

import { slug } from '../core/export/document';
import { REVIEW_HOST_TAG } from '../core/schema';
import { ReviewSession } from '../core/session';
import { openReviewStore } from '../core/store';
import { usePageScheme } from './hooks';
import { ReviewApp } from './ReviewApp';
import './fonts';

import type { MountReviewOptions } from '../core/schema';

declare global {
  interface Window {
    __atomsReview?: { unmount: () => void };
  }
}

/** Per tab: `?review=off` hides the launcher, for a screen-share; `?review=on` brings it back. */
const LAUNCHER_KEY = 'atoms-review:launcher';

function hasLauncher(): boolean {
  try {
    const asked = new URLSearchParams(location.search).get('review');
    if (asked === 'off' || asked === 'on') sessionStorage.setItem(LAUNCHER_KEY, asked);
    return sessionStorage.getItem(LAUNCHER_KEY) !== 'off';
  } catch {
    return true;
  }
}

/** Whether `hostname` matches one of the patterns. */
export function isAllowedHost(hostname: string, hosts: readonly string[]): boolean {
  return hosts.some((pattern) => new RegExp(`^${pattern.split('*').map((part) => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('.*')}$`, 'i').test(hostname));
}

function Root({ shadowRoot, container, session, isLauncherShown }: { shadowRoot: ShadowRoot; container: HTMLElement; session: ReviewSession; isLauncherShown: boolean }) {
  const scheme = usePageScheme();
  return (
    <ShadowThemeProvider shadowRoot={shadowRoot} container={container} mode={scheme}>
      <SnackbarProvider>
        <ReviewApp session={session} hasLauncher={isLauncherShown} />
      </SnackbarProvider>
    </ShadowThemeProvider>
  );
}

Root.displayName = 'ReviewRoot';

/**
 * Starts review mode on this page and returns the function that removes
 * it. Called once, by the script the Vite plugin injects into a review
 * build; a second call returns the first one's `unmount`.
 *
 * Everything review mode draws lives in a shadow root on
 * `<atoms-review-root>`, a child of `<html>`: the app's CSS cannot reach
 * it, it writes nothing onto the app's elements, and the screenshot leaves
 * it out.
 */
export function mountReview({ project, hosts }: MountReviewOptions): () => void {
  if (typeof window === 'undefined') return () => undefined;
  if (window.__atomsReview) return window.__atomsReview.unmount;
  if (hosts?.length && !isAllowedHost(location.hostname, hosts)) return () => undefined;

  const host = document.createElement(REVIEW_HOST_TAG);
  // Zero-sized and above everything: every part inside is fixed-positioned
  // on its own, so the host never covers the page.
  host.style.cssText = 'all: initial; position: fixed; top: 0; left: 0; width: 0; height: 0; z-index: 2147483000;';
  const shadowRoot = host.attachShadow({ mode: 'open' });
  const container = document.createElement('div');
  shadowRoot.appendChild(container);
  document.documentElement.appendChild(host);

  const session = new ReviewSession({ ...project, id: project.id ?? slug(project.name) }, openReviewStore);
  session.load().catch((error: unknown) => console.error('Atoms Review: the review could not be loaded.', error));

  const root = createRoot(container);
  root.render(<Root shadowRoot={shadowRoot} container={container} session={session} isLauncherShown={hasLauncher()} />);

  const unmount = () => {
    root.unmount();
    host.remove();
    delete window.__atomsReview;
  };
  window.__atomsReview = { unmount };
  return unmount;
}
