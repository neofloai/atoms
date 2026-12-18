'use client';

import * as React from 'react';

import { Box } from '@/src/components/Box';

import { MIN_DRAG, dragPoints } from '../core/shapes';
import { ShapePaths } from './ShapePaths';

import type { Point, ShapeKind } from '../core/schema';

interface DrawLayerProps {
  tool: ShapeKind;
  /** A finished shape, in viewport points. A click with any tool is a pin. */
  onDrawn: (kind: ShapeKind, points: Point[]) => void;
}

interface Stroke {
  start: Point;
  points: Point[];
}

/**
 * The page as a canvas. While a drawing tool is picked this layer covers
 * the viewport and takes the pointer, so drawing never clicks the app
 * underneath; Browse removes it and the app works again.
 *
 * Shift squares a box, rounds a circle and snaps an arrow to 45 degrees.
 * Escape drops a drag in progress.
 */
export function DrawLayer({ tool, onDrawn }: DrawLayerProps) {
  const [stroke, setStroke] = React.useState<Stroke | null>(null);
  const strokeRef = React.useRef<Stroke | null>(null);

  const update = (next: Stroke | null) => {
    strokeRef.current = next;
    setStroke(next);
  };

  React.useEffect(() => {
    if (!stroke) return undefined;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        update(null);
      }
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [stroke]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const start = { x: event.clientX, y: event.clientY };
    update({ start, points: [start, start] });
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const current = strokeRef.current;
    if (!current) return;
    const at = { x: event.clientX, y: event.clientY };
    if (tool === 'pen') {
      const last = current.points[current.points.length - 1];
      if (Math.hypot(at.x - last.x, at.y - last.y) < 2) return;
      update({ ...current, points: [...current.points, at] });
      return;
    }
    update({ ...current, points: dragPoints(tool, current.start, at, event.shiftKey) });
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const current = strokeRef.current;
    update(null);
    if (!current) return;
    const end = { x: event.clientX, y: event.clientY };
    const travelled = Math.max(...current.points.map((p) => Math.hypot(p.x - current.start.x, p.y - current.start.y)));
    if (tool === 'pin' || travelled < MIN_DRAG) {
      onDrawn('pin', [end]);
      return;
    }
    onDrawn(tool, current.points);
  };

  const live = stroke && tool !== 'pin' ? [{ kind: tool, points: stroke.points }] : [];

  return (
    <Box
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => update(null)}
      sx={{ position: 'fixed', inset: 0, pointerEvents: 'auto', cursor: 'crosshair', touchAction: 'none', userSelect: 'none' }}
    >
      <Box component="svg" width="100%" height="100%" sx={{ display: 'block', color: 'primary.main', overflow: 'visible' }}>
        <ShapePaths marks={live} isEmphasized />
      </Box>
    </Box>
  );
}

DrawLayer.displayName = 'DrawLayer';
