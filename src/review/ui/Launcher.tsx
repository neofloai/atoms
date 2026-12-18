'use client';

import * as React from 'react';

import { Box } from '@/src/components/Box';
import { Button } from '@/src/components/Button';
import { ChatCircleTextIcon } from '@/src/icons/glyphs';
import { radius, spacing } from '@/src/tokens';

interface LauncherProps {
  count: number;
  onOpen: () => void;
}

/**
 * The one thing review mode shows while it is off: a button in the corner
 * that turns it on, with how many items the review already has.
 */
export function Launcher({ count, onOpen }: LauncherProps) {
  return (
    <Box sx={{ position: 'fixed', right: spacing.component.md, bottom: spacing.component.md, pointerEvents: 'auto', borderRadius: `${radius.sm}px`, boxShadow: 12 }}>
      <Button variant="primary" startIcon={<ChatCircleTextIcon size={18} />} onClick={onOpen}>
        {count ? `Review · ${count}` : 'Review'}
      </Button>
    </Box>
  );
}

Launcher.displayName = 'Launcher';
