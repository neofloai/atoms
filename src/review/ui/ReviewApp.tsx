'use client';

import * as React from 'react';

import { Box } from '@/src/components/Box';
import { Button } from '@/src/components/Button';
import { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from '@/src/components/Dialog';

import { boundsOf } from '../core/anchor';
import { reviewTitle } from '../core/export/document';
import { pageKey } from '../core/route';
import { Composer } from './Composer';
import { marksNow } from './draft';
import { DrawLayer } from './DrawLayer';
import { ExportDialog } from './ExportDialog';
import { useViewportTick } from './hooks';
import { Launcher } from './Launcher';
import { Markers, usePlacedItems } from './Markers';
import { Panel } from './Panel';
import { ShapePaths } from './ShapePaths';
import { Toolbar } from './Toolbar';
import { isDrawingTool } from './tools';
import { useReview } from './useReview';
import { useShortcuts } from './useShortcuts';
import { WelcomeDialog } from './WelcomeDialog';

import type { ReviewSession } from '../core/session';

/** Width of the frame round the viewport that says review mode is on. */
const FRAME_WIDTH_PX = 2;

interface ReviewAppProps {
  session: ReviewSession;
  /** Whether the launcher shows while review mode is off (`?review=off` hides it). */
  hasLauncher: boolean;
}

/**
 * Review mode: off, a button in the corner; on, the page becomes a canvas
 * with a toolbar, markers for every saved item, and the composer beside
 * whatever was just drawn.
 */
export function ReviewApp({ session, hasLauncher }: ReviewAppProps) {
  const review = useReview(session);
  useShortcuts(review);
  const { state, draft, isOn, tool, page } = review;
  const tick = useViewportTick(isOn);

  const onThisPage = React.useMemo(() => state.items.filter((item) => item.scope === 'element' && pageKey(item.page.path) === page), [state.items, page]);
  const { placed, missing } = usePlacedItems(onThisPage, tick);
  const visible = placed.filter(({ item }) => item.id !== draft?.editingId);

  if (!state.isLoaded) return null;
  if (!isOn) return hasLauncher ? <Launcher count={state.items.length} onOpen={review.turnOn} /> : null;

  void tick;
  const draftMarks = draft ? marksNow(draft.shapes) : [];
  const near = draftMarks.length ? boundsOf(draftMarks.flatMap((m) => m.points)) : null;
  const canDraw = !review.isExportOpen && !review.isWelcomeOpen && !review.isClearOpen;

  return (
    <>
      <Box sx={{ position: 'fixed', inset: 0, pointerEvents: 'none', border: FRAME_WIDTH_PX, borderColor: 'primary.main' }} />
      {!review.areMarkersHidden && <Markers placed={visible} highlightId={review.highlightId} onOpen={review.openItem} />}
      {canDraw && isDrawingTool(tool) && <DrawLayer tool={tool} onDrawn={review.handleDrawn} />}
      {draftMarks.length > 0 && (
        <Box component="svg" width="100%" height="100%" sx={{ position: 'fixed', inset: 0, pointerEvents: 'none', color: 'primary.main', overflow: 'visible', '& [data-pin]': { stroke: 'background.paper' } }}>
          <ShapePaths marks={draftMarks} isEmphasized />
        </Box>
      )}
      <Toolbar
        tool={draft && draft.scope !== 'element' ? 'note' : tool}
        count={state.items.length}
        areMarkersHidden={review.areMarkersHidden}
        isPanelOpen={review.isPanelOpen}
        onTool={review.handleTool}
        onTogglePanel={() => review.setPanelOpen(!review.isPanelOpen)}
        onToggleMarkers={() => review.setMarkersHidden(!review.areMarkersHidden)}
        onExport={() => review.setExportOpen(true)}
        onExit={review.turnOff}
      />
      {draft && (
        <Composer
          key={draft.editingId ?? 'new'}
          draft={draft}
          near={near}
          isCapturing={review.isCapturing}
          isSaving={review.isSaving}
          onChange={review.setDraft}
          onSave={() => void review.save()}
          onCancel={review.cancel}
          onDelete={
            draft.editingId
              ? () => {
                  const item = state.items.find((entry) => entry.id === draft.editingId);
                  if (item) void review.removeItem(item);
                }
              : undefined
          }
        />
      )}
      <Panel
        open={review.isPanelOpen}
        session={session}
        items={state.items}
        pageNow={page}
        missing={missing}
        onClose={() => review.setPanelOpen(false)}
        onHover={review.setHighlightId}
        onGo={(item) => void review.goToItem(item)}
        onEdit={review.openItem}
        onCopy={(item) => void review.copyItem(item)}
        onDelete={(item) => void review.removeItem(item)}
        onExport={() => review.setExportOpen(true)}
        onClear={() => review.setClearOpen(true)}
      />
      <WelcomeDialog
        open={review.isWelcomeOpen}
        projectName={session.project.name}
        isPersistent={state.isPersistent}
        onStart={review.startReviewing}
        onClose={() => review.setWelcomeOpen(false)}
      />
      <ExportDialog
        open={review.isExportOpen}
        meta={state.meta}
        items={state.items}
        defaultTitle={reviewTitle(session.project, { ...state.meta, title: undefined })}
        busy={review.busy}
        onMeta={(patch) => void session.updateMeta(patch)}
        onExport={(format) => void review.exportAs(format)}
        onClose={() => review.setExportOpen(false)}
      />
      <Dialog open={review.isClearOpen} onClose={() => review.setClearOpen(false)} role="alertdialog" maxWidth="xs">
        <DialogTitle onClose={() => review.setClearOpen(false)}>Clear the whole review?</DialogTitle>
        <DialogContent>
          <DialogContentText>Every item and screenshot in this browser is deleted. Export first if you want to keep them.</DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button variant="secondary" appearance="text" size="sm" onClick={() => review.setClearOpen(false)}>
            Keep it
          </Button>
          <Button variant="error" size="sm" onClick={() => void review.clearReview()}>
            Clear review
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

ReviewApp.displayName = 'ReviewApp';
