'use client';

import * as React from 'react';

import { Box } from '@/src/components/Box';
import { Button } from '@/src/components/Button';
import { Card } from '@/src/components/Card';
import { Checkbox } from '@/src/components/Checkbox';
import { IconButton } from '@/src/components/IconButton';
import { CircularProgress } from '@/src/components/Progress';
import { Stack } from '@/src/components/Stack';
import { TextField } from '@/src/components/TextField';
import { Tooltip } from '@/src/components/Tooltip';
import { Typography } from '@/src/components/Typography';
import { TrashIcon, XIcon } from '@/src/icons/glyphs';
import { radius } from '@/src/tokens';

import { FEEDBACK_TYPES, isRanked } from '../core/vocabulary';
import { canSave, withType } from './draft';
import { isTyping } from './hooks';
import { PriorityPicker, ScopePicker, TypePicker } from './ComposerPickers';

import type { Box as Area } from '../core/schema';
import type { Draft } from './draft';

const WIDTH = 360;
const GAP = 12;
const MARGIN = 12;
/** Room the toolbar takes at the top of the viewport. */
const TOOLBAR_ROOM = 72;

interface ComposerProps {
  draft: Draft;
  /** What the card sits beside: the shapes' box on screen, or null to sit under the toolbar. */
  near: Area | null;
  isCapturing: boolean;
  isSaving: boolean;
  onChange: (draft: Draft) => void;
  onSave: () => void;
  onCancel: () => void;
  onDelete?: () => void;
}

/** Beside `near` where it fits — right, then left, then below — and always on screen. */
function place(near: Area | null, height: number): { left: number; top: number } {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const clampTop = (top: number) => Math.max(TOOLBAR_ROOM, Math.min(top, vh - height - MARGIN));
  if (!near) return { left: (vw - WIDTH) / 2, top: TOOLBAR_ROOM };
  if (near.x + near.w + GAP + WIDTH + MARGIN <= vw) return { left: near.x + near.w + GAP, top: clampTop(near.y) };
  if (near.x - GAP - WIDTH >= MARGIN) return { left: near.x - GAP - WIDTH, top: clampTop(near.y) };
  const left = Math.max(MARGIN, Math.min(near.x, vw - WIDTH - MARGIN));
  const below = near.y + near.h + GAP;
  return { left, top: below + height + MARGIN <= vh ? below : clampTop(near.y - height - GAP) };
}

/**
 * The card that opens beside a drawing: what kind of feedback it is, the
 * reviewer's words, and how much it matters. Drawing again while it is
 * open adds the new shape to the same item, so "move this there" is a
 * circle and an arrow under one comment.
 *
 * ⌘/Ctrl+Enter saves. 1 to 6 pick the type when the cursor is not in a
 * field. Escape cancels only while nothing has been written.
 */
export function Composer({ draft, near, isCapturing, isSaving, onChange, onSave, onCancel, onDelete }: ComposerProps) {
  const cardRef = React.useRef<HTMLDivElement>(null);
  const [height, setHeight] = React.useState(320);
  const info = FEEDBACK_TYPES.find((t) => t.id === draft.type) ?? FEEDBACK_TYPES[0];
  const isSavable = canSave(draft);

  // The card grows as the reviewer types and as wording fields appear;
  // placing it needs its real height.
  React.useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(() => setHeight(card.offsetHeight));
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      if (isSavable) onSave();
      return;
    }
    if (event.key === 'Escape') {
      // Escape never throws away words: with something written, only Cancel does.
      event.stopPropagation();
      if (!draft.comment.trim() && !draft.wording?.suggested.trim()) onCancel();
      return;
    }
    const index = Number(event.key) - 1;
    if (!isTyping(event.nativeEvent) && index >= 0 && index < FEEDBACK_TYPES.length) onChange(withType(draft, FEEDBACK_TYPES[index].id));
  };

  const { left, top } = place(near, height);
  const isNote = draft.scope !== 'element';
  const title = draft.editingId ? `Item ${draft.number}` : isNote ? 'Note' : 'New feedback';

  return (
    <Box ref={cardRef} onKeyDown={handleKeyDown} sx={{ position: 'fixed', left, top, width: WIDTH, pointerEvents: 'auto', borderRadius: `${radius.lg}px`, boxShadow: 12 }}>
      <Card>
        <Stack spacing={1.5} sx={{ p: 2 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography variant="h6">{title}</Typography>
              <Typography variant="caption" color="text.secondary" noWrap component="p">
                {draft.scope === 'app' ? 'The whole app' : draft.page.title}
              </Typography>
            </Box>
            <IconButton variant="secondary" appearance="text" size="sm" aria-label="Cancel" onClick={onCancel}>
              <XIcon size={16} />
            </IconButton>
          </Stack>

          <TypePicker value={draft.type} onChange={(type) => onChange(withType(draft, type))} />
          <Typography variant="caption" color="text.secondary">
            {info.hint}
          </Typography>

          {draft.type === 'wording' && draft.wording && (
            <>
              <TextField
                label="Text now"
                multiline
                maxRows={3}
                value={draft.wording.current}
                onChange={(event) => onChange({ ...draft, wording: { ...draft.wording!, current: event.target.value } })}
              />
              <TextField
                label="Text wanted"
                multiline
                maxRows={3}
                autoFocus
                value={draft.wording.suggested}
                onChange={(event) => onChange({ ...draft, wording: { ...draft.wording!, suggested: event.target.value } })}
              />
            </>
          )}

          <TextField
            multiline
            minRows={3}
            maxRows={8}
            autoFocus={draft.type !== 'wording'}
            placeholder={info.placeholder}
            value={draft.comment}
            onChange={(event) => onChange({ ...draft, comment: event.target.value })}
            label="Feedback"
          />

          {isRanked(draft.type) && <PriorityPicker value={draft.priority} onChange={(priority) => onChange({ ...draft, priority })} />}
          {isNote && <ScopePicker value={draft.scope} onChange={(scope) => onChange({ ...draft, scope })} />}
          {!isNote && !draft.editingId && (
            <Typography variant="caption" color="text.secondary">
              Draw again to add another shape to this item.
            </Typography>
          )}

          <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
            <Checkbox
              label="Screenshot"
              checked={draft.isScreenshotOn}
              onChange={(_, checked) => onChange({ ...draft, isScreenshotOn: checked })}
            />
            {isCapturing && draft.isScreenshotOn && <CircularProgress size={14} aria-label="Taking the screenshot" />}
            <Box sx={{ flex: 1 }} />
            {onDelete && (
              <Tooltip title="Delete this item">
                <IconButton variant="error" appearance="text" size="sm" aria-label="Delete this item" onClick={onDelete}>
                  <TrashIcon size={16} />
                </IconButton>
              </Tooltip>
            )}
            <Button variant="secondary" appearance="text" size="sm" onClick={onCancel}>
              Cancel
            </Button>
            <Tooltip title="⌘ Enter" describeChild>
              <span>
                <Button variant="primary" size="sm" disabled={!isSavable} loading={isSaving} onClick={onSave}>
                  Save
                </Button>
              </span>
            </Tooltip>
          </Stack>
        </Stack>
      </Card>
    </Box>
  );
}

Composer.displayName = 'Composer';
