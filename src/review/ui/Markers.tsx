'use client';

import * as React from 'react';

import { Box } from '@/src/components/Box';
import { Tooltip } from '@/src/components/Tooltip';
import { fontWeights } from '@/src/tokens';

import { anchorTracker, boxOf, toViewport } from '../core/anchor';
import { BADGE_RADIUS, badgeAnchor } from '../core/shapes';
import { typeLabel } from '../core/vocabulary';
import { ShapePaths } from './ShapePaths';

import type { ReviewItem, ShapeMark } from '../core/schema';

/** An item drawn on the page now: where its shapes are on screen. */
export interface PlacedItem {
  item: ReviewItem;
  marks: ShapeMark[];
}

/** Retry finding a missing element at most this often: the fallback search reads the whole page. */
const RETRY_MS = 500;

/**
 * Where each element-scope item's shapes are on screen, recomputed every
 * `tick`. An item none of whose elements can be found is `missing`: drawn
 * on a version of the page that has since changed, or on a dialog that is
 * closed now.
 */
export function usePlacedItems(items: readonly ReviewItem[], tick: number): { placed: PlacedItem[]; missing: Set<string> } {
  const [tracker] = React.useState(() => anchorTracker(RETRY_MS));
  return React.useMemo(() => {
    void tick;
    const placed: PlacedItem[] = [];
    const missing = new Set<string>();
    for (const item of items) {
      if (item.scope !== 'element') continue;
      const marks: ShapeMark[] = [];
      item.shapes.forEach((shape, index) => {
        const element = tracker.find(`${item.id}:${index}`, shape.anchor);
        if (!element) return;
        const box = boxOf(element);
        if (box.w === 0 && box.h === 0) return;
        marks.push({ kind: shape.kind, points: toViewport(shape.points, shape.anchor.box, box) });
      });
      if (marks.length) placed.push({ item, marks });
      else missing.add(item.id);
    }
    return { placed, missing };
  }, [items, tick, tracker]);
}

interface MarkersProps {
  placed: readonly PlacedItem[];
  highlightId: string | null;
  onOpen: (item: ReviewItem) => void;
}

/** Saved items on the page: their shapes, and a numbered badge that opens each one. */
export function Markers({ placed, highlightId, onOpen }: MarkersProps) {
  return (
    <>
      <Box component="svg" width="100%" height="100%" sx={{ position: 'fixed', inset: 0, color: 'primary.main', pointerEvents: 'none', overflow: 'visible', '& [data-pin]': { stroke: 'background.paper' } }}>
        {placed.map(({ item, marks }) => (
          <g key={item.id} opacity={highlightId && highlightId !== item.id ? 0.35 : 1}>
            <ShapePaths marks={marks} isEmphasized={highlightId === item.id} />
          </g>
        ))}
      </Box>
      {placed.map(({ item, marks }) => {
        const at = badgeAnchor(marks[0].kind, marks[0].points);
        const preview = item.comment.trim() || item.wording?.suggested || typeLabel(item.type);
        return (
          <Tooltip key={item.id} title={`${typeLabel(item.type)}: ${preview.slice(0, 120)}`} placement="top">
            <Box
              component="button"
              type="button"
              aria-label={`Open item ${item.number}`}
              onClick={() => onOpen(item)}
              sx={{
                position: 'fixed',
                left: at.x - BADGE_RADIUS,
                top: at.y - BADGE_RADIUS,
                width: BADGE_RADIUS * 2,
                height: BADGE_RADIUS * 2,
                p: 0,
                borderRadius: '50%',
                border: 2,
                borderColor: 'background.paper',
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                typography: 'caption',
                fontWeight: fontWeights.semibold,
                cursor: 'pointer',
                pointerEvents: 'auto',
                boxShadow: 2,
                transform: highlightId === item.id ? 'scale(1.25)' : 'none',
                transition: (theme) => theme.transitions.create('transform', { duration: theme.transitions.duration.shortest }),
              }}
            >
              {item.number}
            </Box>
          </Tooltip>
        );
      })}
    </>
  );
}

Markers.displayName = 'Markers';
