'use client';

import * as React from 'react';

import { Badge } from '@/src/components/Badge';
import { Box } from '@/src/components/Box';
import { Button } from '@/src/components/Button';
import { Card } from '@/src/components/Card';
import { Divider } from '@/src/components/Divider';
import { IconButton } from '@/src/components/IconButton';
import { Stack } from '@/src/components/Stack';
import { ToggleButton, ToggleButtonGroup } from '@/src/components/ToggleButton';
import { Tooltip } from '@/src/components/Tooltip';
import { ExportIcon, EyeIcon, EyeSlashIcon, ListBulletsIcon, XIcon } from '@/src/icons/glyphs';
import { radius, spacing } from '@/src/tokens';

import { TOOLS } from './tools';

import type { ReviewTool } from '../core/schema';

interface ToolbarProps {
  tool: ReviewTool;
  count: number;
  areMarkersHidden: boolean;
  isPanelOpen: boolean;
  onTool: (tool: ReviewTool) => void;
  onTogglePanel: () => void;
  onToggleMarkers: () => void;
  onExport: () => void;
  onExit: () => void;
}

/**
 * The bar across the top of the page while review mode is on: the drawing
 * tools first, because drawing is the point, then the list, the export and
 * the way out. Every control names its key in its tooltip.
 */
export function Toolbar({ tool, count, areMarkersHidden, isPanelOpen, onTool, onTogglePanel, onToggleMarkers, onExport, onExit }: ToolbarProps) {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: spacing.component.sm,
        left: '50%',
        transform: 'translateX(-50%)',
        pointerEvents: 'auto',
        borderRadius: `${radius.lg}px`,
        boxShadow: 12,
      }}
    >
      <Card>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center', px: 1, py: 0.75 }}>
          <ToggleButtonGroup
            exclusive
            appearance="text"
            color="primary"
            value={tool}
            onChange={(_, next: ReviewTool | null) => next && onTool(next)}
            aria-label="Review tools"
          >
            {TOOLS.map((entry) => {
              const Glyph = entry.icon;
              return (
                <Tooltip key={entry.id} title={`${entry.label} (${entry.key})`}>
                  <ToggleButton value={entry.id} aria-label={entry.label}>
                    <Glyph />
                  </ToggleButton>
                </Tooltip>
              );
            })}
          </ToggleButtonGroup>
          <Divider orientation="vertical" flexItem />
          <Tooltip title={`${isPanelOpen ? 'Hide' : 'Show'} all feedback (L)`}>
            <IconButton variant="secondary" appearance="text" aria-label="All feedback" aria-pressed={isPanelOpen} onClick={onTogglePanel}>
              <Badge badgeContent={count} color="primary" max={99}>
                <ListBulletsIcon />
              </Badge>
            </IconButton>
          </Tooltip>
          <Tooltip title={`${areMarkersHidden ? 'Show' : 'Hide'} markers (H)`}>
            <IconButton variant="secondary" appearance="text" aria-label={areMarkersHidden ? 'Show markers' : 'Hide markers'} onClick={onToggleMarkers}>
              {areMarkersHidden ? <EyeSlashIcon /> : <EyeIcon />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Export the review (E)" describeChild>
            <span>
              <Button variant="primary" size="sm" startIcon={<ExportIcon size={16} />} disabled={count === 0} onClick={onExport}>
                Export
              </Button>
            </span>
          </Tooltip>
          <Tooltip title="Leave review mode (Shift+R)">
            <IconButton variant="secondary" appearance="text" aria-label="Leave review mode" onClick={onExit}>
              <XIcon />
            </IconButton>
          </Tooltip>
        </Stack>
      </Card>
    </Box>
  );
}

Toolbar.displayName = 'Toolbar';
