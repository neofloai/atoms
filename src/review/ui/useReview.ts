'use client';

import * as React from 'react';

import { useSnackbar } from '@/src/components/Snackbar';

import { boxOf, resolveAnchor } from '../core/anchor';
import { captureViewport } from '../core/capture';
import { copyText, download, exportName, handoffZip, openReportWindow, peopleMarkdown, reportDocument, showReport } from '../core/export/bundle';
import { itemMarkdown } from '../core/export/markdown';
import { currentPage, pageKey, watchNavigation } from '../core/route';
import { drawnShape, draftFromItem, itemFromDraft, marksNow, newDraft, withShape } from './draft';
import { useSessionState } from './hooks';
import { FIRST_TOOL } from './tools';

import type { ExportFormat } from './ExportDialog';
import type { Draft, DraftShape } from './draft';
import type { ExportInput } from '../core/export/document';
import type { Point, ReviewItem, ReviewTool, Reviewer, ScreenshotRef, ShapeKind } from '../core/schema';
import type { ReviewSession } from '../core/session';

/** Remembers, per tab, whether review mode was on, so a reload keeps the reviewer where they were. */
const ON_KEY = 'atoms-review:on';

/** How long to wait for an item's element after moving to its page. */
const FIND_TIMEOUT_MS = 3000;

function readOn(): boolean {
  try {
    return sessionStorage.getItem(ON_KEY) === '1';
  } catch {
    return false;
  }
}

function writeOn(isOn: boolean) {
  try {
    sessionStorage.setItem(ON_KEY, isOn ? '1' : '0');
  } catch {
    // Storage refused: review mode simply starts off after a reload.
  }
}

/**
 * Moves the app to `path` the way its own links do: a history entry and a
 * `popstate`, which React Router listens for. No reload, so the demo keeps
 * its state.
 */
function navigate(path: string) {
  if (`${location.pathname}${location.search}` === path) return;
  history.pushState(history.state, '', path);
  window.dispatchEvent(new PopStateEvent('popstate', { state: history.state }));
}

/** The element an item is on, once it appears (after a navigation, it takes a render or two). */
async function waitForElement(item: ReviewItem): Promise<Element | null> {
  const anchor = item.shapes[0]?.anchor;
  if (!anchor) return null;
  const started = performance.now();
  while (performance.now() - started < FIND_TIMEOUT_MS) {
    const element = resolveAnchor(anchor);
    if (element) return element;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  return null;
}

/** Everything review mode does, for `ReviewApp` to draw. */
export function useReview(session: ReviewSession) {
  const state = useSessionState(session);
  const snackbar = useSnackbar();
  const [isOn, setOn] = React.useState(readOn);
  const [tool, setTool] = React.useState<ReviewTool>(FIRST_TOOL);
  const [draft, setDraft] = React.useState<Draft | null>(null);
  const [isCapturing, setCapturing] = React.useState(false);
  const [isSaving, setSaving] = React.useState(false);
  const [isPanelOpen, setPanelOpen] = React.useState(false);
  const [isExportOpen, setExportOpen] = React.useState(false);
  const [isWelcomeOpen, setWelcomeOpen] = React.useState(false);
  const [isClearOpen, setClearOpen] = React.useState(false);
  const [areMarkersHidden, setMarkersHidden] = React.useState(false);
  const [highlightId, setHighlightId] = React.useState<string | null>(null);
  const [busy, setBusy] = React.useState<ExportFormat | null>(null);
  const [page, setPage] = React.useState(() => pageKey(currentPage().path));

  // The screenshot being taken for the open draft, and every one taken for
  // it, so the ones not kept are deleted when the draft closes.
  const capture = React.useRef<Promise<ScreenshotRef | null> | null>(null);
  const shotsMade = React.useRef(new Set<string>());

  React.useEffect(() => watchNavigation(() => setPage(pageKey(currentPage().path))), []);

  React.useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (!session.hasUnexportedChanges()) return;
      event.preventDefault();
      event.returnValue = '';
    };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [session]);

  const startCapture = React.useCallback(
    (shapes: DraftShape[]) => {
      const marks = marksNow(shapes);
      setCapturing(true);
      const run = (async (): Promise<ScreenshotRef | null> => {
        // Let the composer paint first; the capture is heavy.
        await new Promise((resolve) => setTimeout(resolve, 60));
        try {
          const shot = await captureViewport();
          const id = await session.saveShot(shot.blob);
          shotsMade.current.add(id);
          return { id, width: shot.width, height: shot.height, marks };
        } catch (error) {
          console.error('Atoms Review: the screenshot failed.', error);
          snackbar.warning('The screenshot could not be taken. The feedback is saved without one.');
          return null;
        }
      })();
      capture.current = run;
      void run.then((shot) => {
        if (capture.current !== run) return;
        setCapturing(false);
        if (shot) setDraft((current) => (current ? { ...current, shot } : current));
      });
    },
    [session, snackbar],
  );

  /** Closes the draft, deleting every screenshot taken for it except `kept`. */
  const closeDraft = React.useCallback(
    (kept?: string) => {
      for (const id of shotsMade.current) if (id !== kept) void session.discardShot(id);
      shotsMade.current = new Set();
      capture.current = null;
      setCapturing(false);
      setDraft(null);
    },
    [session],
  );

  const handleDrawn = (kind: ShapeKind, points: Point[]) => {
    const added = drawnShape(kind, points);
    const next = !draft ? newDraft('element', [added]) : draft.scope === 'element' ? withShape(draft, added) : { ...draft, scope: 'element' as const, shapes: [added] };
    setDraft(next);
    startCapture(next.shapes);
  };

  const openNote = () => {
    if (draft) return;
    const note = newDraft('page');
    setDraft(note);
    startCapture([]);
  };

  const handleTool = (next: ReviewTool) => {
    if (next === 'note') openNote();
    else setTool(next);
  };

  const save = async () => {
    if (!draft || isSaving) return;
    setSaving(true);
    try {
      let shot = draft.shot;
      if (capture.current) shot = (await capture.current) ?? shot;
      const kept = draft.isScreenshotOn ? shot : undefined;
      const item = { ...itemFromDraft(draft), screenshot: kept };
      if (draft.editingId) await session.updateItem(draft.editingId, item);
      else await session.addItem(item);
      closeDraft(kept?.id);
    } catch (error) {
      console.error('Atoms Review: the item could not be saved.', error);
      snackbar.error('This item could not be saved. Try again.');
    } finally {
      setSaving(false);
    }
  };

  const openItem = (item: ReviewItem) => {
    if (draft) closeDraft();
    setDraft(draftFromItem(item));
  };

  const removeItem = async (item: ReviewItem) => {
    if (draft?.editingId === item.id) closeDraft();
    await session.removeItem(item.id);
    snackbar.info(`Item ${item.number} deleted.`);
  };

  const goToItem = async (item: ReviewItem) => {
    if (item.scope === 'app') return openItem(item);
    navigate(item.page.path);
    const element = await waitForElement(item);
    if (!element) return;
    const box = boxOf(element);
    if (box.y < 0 || box.y + box.h > window.innerHeight) element.scrollIntoView({ block: 'center', behavior: 'smooth' });
    setHighlightId(item.id);
    setTimeout(() => setHighlightId((current) => (current === item.id ? null : current)), 1600);
  };

  const copyItem = async (item: ReviewItem) => {
    try {
      await copyText(itemMarkdown(item, location.origin));
      snackbar.success(`Item ${item.number} copied. Paste it into Claude.`);
    } catch (error) {
      console.error('Atoms Review: copying failed.', error);
      snackbar.error('The browser blocked the clipboard.');
    }
  };

  const turnOn = () => {
    setOn(true);
    writeOn(true);
    setTool(FIRST_TOOL);
    if (!state.meta.reviewer) setWelcomeOpen(true);
  };

  const turnOff = () => {
    if (draft) closeDraft();
    setPanelOpen(false);
    setExportOpen(false);
    setOn(false);
    writeOn(false);
  };

  const startReviewing = (reviewer: Reviewer) => {
    void session.updateMeta({ reviewer });
    setWelcomeOpen(false);
  };

  const exportAs = async (format: ExportFormat) => {
    const input: ExportInput = { project: session.project, meta: state.meta, items: state.items, url: location.origin };
    const readShot = (id: string) => session.shot(id);
    // Opened inside the click: a window opened after an await is blocked.
    const reportWindow = format === 'pdf' ? openReportWindow() : null;
    setBusy(format);
    try {
      if (format === 'pdf') showReport(reportWindow, await reportDocument(input, readShot), exportName(input));
      if (format === 'zip') download(await handoffZip(input, readShot), `${exportName(input)}.zip`);
      if (format === 'markdown') {
        await copyText(peopleMarkdown(input));
        snackbar.success('Copied. Paste it into an email or a message.');
      }
      await session.markExported();
    } catch (error) {
      reportWindow?.close();
      console.error('Atoms Review: the export failed.', error);
      snackbar.error('The export did not work. Try again.');
    } finally {
      setBusy(null);
    }
  };

  const clearReview = async () => {
    if (draft) closeDraft();
    setClearOpen(false);
    await session.clear();
    snackbar.info('The review was cleared.');
  };

  return {
    state,
    page,
    isOn,
    tool,
    draft,
    isCapturing,
    isSaving,
    isPanelOpen,
    isExportOpen,
    isWelcomeOpen,
    isClearOpen,
    areMarkersHidden,
    highlightId,
    busy,
    setDraft,
    setPanelOpen,
    setExportOpen,
    setWelcomeOpen,
    setClearOpen,
    setMarkersHidden,
    setHighlightId,
    handleTool,
    handleDrawn,
    save,
    cancel: () => closeDraft(),
    openItem,
    removeItem,
    goToItem,
    copyItem,
    turnOn,
    turnOff,
    startReviewing,
    exportAs,
    clearReview,
  };
}

/** What `useReview` returns. */
export type ReviewController = ReturnType<typeof useReview>;
