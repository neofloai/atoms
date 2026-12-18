'use client';

import * as React from 'react';

import { isTyping } from './hooks';
import { TOOLS } from './tools';

import type { ReviewController } from './useReview';

/**
 * Review mode's keys. Shift+R turns it on and off from anywhere; the rest
 * work while it is on. None fire while the reviewer types — in the app's
 * own fields or in the composer — or while a dialog is open, and none use
 * a modifier other than Shift, so they never take a shortcut from the
 * browser or the app.
 */
export function useShortcuts(review: ReviewController): void {
  const latest = React.useRef(review);
  React.useLayoutEffect(() => {
    latest.current = review;
  });

  React.useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const r = latest.current;
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || isTyping(event)) return;
      const key = event.key.toLowerCase();
      if (event.shiftKey && key === 'r') {
        event.preventDefault();
        if (r.isOn) r.turnOff();
        else r.turnOn();
        return;
      }
      if (!r.isOn || event.shiftKey || r.isExportOpen || r.isWelcomeOpen || r.isClearOpen) return;
      if (key === 'escape') {
        if (r.draft) {
          // Escape never throws away words: with something written, only Cancel does.
          if (!r.draft.comment.trim() && !r.draft.wording?.suggested.trim()) r.cancel();
        } else if (r.isPanelOpen) r.setPanelOpen(false);
        else if (r.tool !== 'browse') r.handleTool('browse');
        else r.turnOff();
        return;
      }
      const tool = TOOLS.find((entry) => entry.key.toLowerCase() === key);
      if (tool) {
        event.preventDefault();
        r.handleTool(tool.id);
        return;
      }
      if (key === 'l') r.setPanelOpen(!r.isPanelOpen);
      else if (key === 'h') r.setMarkersHidden(!r.areMarkersHidden);
      else if (key === 'e' && r.state.items.length) r.setExportOpen(true);
      else return;
      event.preventDefault();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}
