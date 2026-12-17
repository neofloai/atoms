'use client';

import * as React from 'react';

import { STROKE_WIDTH, shapePath } from '../core/shapes';

import type { ShapeMark } from '../core/schema';

interface ShapePathsProps {
  marks: readonly ShapeMark[];
  /** Drawn heavier: the item hovered in the panel, or the one being written. */
  isEmphasized?: boolean;
}

/**
 * Shapes as SVG paths, in the current colour. The same path data the
 * export burns into screenshots (`core/shapes.ts`), so the PDF shows what
 * the reviewer saw. Render inside an `<svg>` whose `color` is set.
 */
export function ShapePaths({ marks, isEmphasized = false }: ShapePathsProps) {
  return (
    <>
      {marks.map((mark, index) => {
        const { d, isFilled } = shapePath(mark.kind, mark.points);
        const isPin = mark.kind === 'pin';
        return (
          <path
            key={index}
            d={d}
            data-pin={isPin || undefined}
            fill={isFilled ? 'currentColor' : 'none'}
            fillOpacity={isPin ? 1 : isEmphasized ? 0.2 : 0.12}
            stroke="currentColor"
            strokeWidth={isPin ? 2 : STROKE_WIDTH + (isEmphasized ? 1 : 0)}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        );
      })}
    </>
  );
}

ShapePaths.displayName = 'ShapePaths';
