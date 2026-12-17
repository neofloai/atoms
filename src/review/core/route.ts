/**
 * Which page the reviewer is on.
 *
 * An app built on React Router changes pages without a load, so the page
 * is read from `location` and watched. The watch polls `location.href`
 * rather than patching `history.pushState`: review mode must not change
 * how the app it reviews navigates, and a quarter-second check of one
 * string costs nothing.
 */
import type { PageRef } from './schema';

const POLL_MS = 250;

/** The page key items are grouped and shown by: the path, without its query. */
export function pageKey(path: string): string {
  return path.split(/[?#]/)[0] || '/';
}

/** A page's name: its first heading, else the document title, else its path. */
function pageTitle(path: string): string {
  const heading = document.querySelector('h1');
  const text = heading instanceof HTMLElement ? heading.innerText.replace(/\s+/g, ' ').trim() : '';
  if (text) return text.slice(0, 80);
  return document.title.trim() || path;
}

/** The page the reviewer is on now. */
export function currentPage(): PageRef {
  const path = `${location.pathname}${location.search}`;
  return { path, title: pageTitle(path) };
}

/** Calls `onChange` whenever the app moves to another page. Returns the stop function. */
export function watchNavigation(onChange: () => void): () => void {
  let last = location.href;
  const check = () => {
    if (location.href === last) return;
    last = location.href;
    onChange();
  };
  const timer = window.setInterval(check, POLL_MS);
  window.addEventListener('popstate', check);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener('popstate', check);
  };
}
