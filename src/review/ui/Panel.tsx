'use client';

import * as React from 'react';

import { Box } from '@/src/components/Box';
import { Button } from '@/src/components/Button';
import { Divider } from '@/src/components/Divider';
import { Drawer } from '@/src/components/Drawer';
import { IconButton } from '@/src/components/IconButton';
import { Stack } from '@/src/components/Stack';
import { Tab, Tabs } from '@/src/components/Tabs';
import { ToggleButton, ToggleButtonGroup } from '@/src/components/ToggleButton';
import { Tooltip } from '@/src/components/Tooltip';
import { Typography } from '@/src/components/Typography';
import { ExportIcon, XIcon } from '@/src/icons/glyphs';

import { groupByPage, appItems } from '../core/export/document';
import { pageKey } from '../core/route';
import { FEEDBACK_TYPES } from '../core/vocabulary';
import { PanelItem } from './PanelItem';
import { TYPE_ICONS } from './tools';

import type { FeedbackType, ReviewItem } from '../core/schema';
import type { ReviewSession } from '../core/session';

interface PanelProps {
  open: boolean;
  session: ReviewSession;
  items: readonly ReviewItem[];
  /** The page the reviewer is on, as `pageKey` gives it. */
  pageNow: string;
  missing: ReadonlySet<string>;
  onClose: () => void;
  onHover: (id: string | null) => void;
  onGo: (item: ReviewItem) => void;
  onEdit: (item: ReviewItem) => void;
  onCopy: (item: ReviewItem) => void;
  onDelete: (item: ReviewItem) => void;
  onExport: () => void;
  onClear: () => void;
}

/**
 * Every item in the review, beside the page. "This page" is what the
 * markers show; "All" groups the rest by page, so a reviewer can go back
 * to anything. Persistent rather than modal: the page stays usable, and
 * drawing goes on while the list is open.
 */
export function Panel({ open, session, items, pageNow, missing, onClose, onHover, onGo, onEdit, onCopy, onDelete, onExport, onClear }: PanelProps) {
  const [tab, setTab] = React.useState<'page' | 'all'>('page');
  const [types, setTypes] = React.useState<FeedbackType[]>([]);

  const shown = types.length ? items.filter((item) => types.includes(item.type)) : items;
  const onThisPage = shown.filter((item) => item.scope !== 'app' && pageKey(item.page.path) === pageNow);
  const groups = tab === 'all' ? [...groupByPage(shown).map((g) => ({ title: g.page.title, items: g.items })), { title: 'Whole app', items: appItems(shown) }].filter((g) => g.items.length) : [{ title: '', items: onThisPage }];
  const isEmpty = groups.every((g) => g.items.length === 0);

  const row = (item: ReviewItem) => (
    <PanelItem
      key={item.id}
      item={item}
      session={session}
      isMissing={item.scope === 'element' && pageKey(item.page.path) === pageNow && missing.has(item.id)}
      onHover={onHover}
      onGo={onGo}
      onEdit={onEdit}
      onCopy={onCopy}
      onDelete={onDelete}
    />
  );

  return (
    <Box sx={{ pointerEvents: 'auto' }}>
      <Drawer anchor="right" variant="persistent" size="md" open={open}>
        <Stack sx={{ height: '100%' }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', px: 2, pt: 2, pb: 1 }}>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6">Feedback</Typography>
              <Typography variant="caption" color="text.secondary">
                {items.length === 1 ? '1 item' : `${items.length} items`} · kept in this browser until you export
              </Typography>
            </Box>
            <IconButton variant="secondary" appearance="text" size="sm" aria-label="Close the list" onClick={onClose}>
              <XIcon size={16} />
            </IconButton>
          </Stack>
          <Tabs value={tab} onChange={(_, next: 'page' | 'all') => setTab(next)} aria-label="Which items">
            <Tab label="This page" value="page" count={items.filter((i) => i.scope !== 'app' && pageKey(i.page.path) === pageNow).length} />
            <Tab label="All" value="all" count={items.length} />
          </Tabs>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'center', px: 2, py: 1 }}>
            <Typography variant="caption" color="text.secondary">
              Show
            </Typography>
            <ToggleButtonGroup size="sm" appearance="outline" color="primary" value={types} onChange={(_, next: FeedbackType[]) => setTypes(next)} aria-label="Filter by kind">
              {FEEDBACK_TYPES.map((type) => {
                const Glyph = TYPE_ICONS[type.id];
                return (
                  <Tooltip key={type.id} title={type.label}>
                    <ToggleButton value={type.id} aria-label={type.label}>
                      <Glyph size={16} />
                    </ToggleButton>
                  </Tooltip>
                );
              })}
            </ToggleButtonGroup>
          </Stack>
          <Divider />
          <Box sx={{ flex: 1, overflowY: 'auto', px: 1, py: 1 }}>
            {isEmpty && (
              <Typography variant="body2" color="text.secondary" sx={{ p: 2 }}>
                {items.length ? 'Nothing here with this filter.' : 'Nothing yet. Press R and drag around anything you would change, then write what you think.'}
              </Typography>
            )}
            {groups.map((group) => (
              <Box key={group.title || 'page'} sx={{ mb: 1 }}>
                {group.title && (
                  <Typography variant="caption" color="text.secondary" component="p" sx={{ px: 1.5, pt: 1.5, pb: 0.5 }}>
                    {group.title}
                  </Typography>
                )}
                {group.items.map(row)}
              </Box>
            ))}
          </Box>
          <Divider />
          <Stack direction="row" spacing={1} sx={{ p: 2 }}>
            <Button variant="secondary" appearance="text" size="sm" onClick={onClear} disabled={!items.length}>
              Clear review
            </Button>
            <Box sx={{ flex: 1 }} />
            <Button variant="primary" size="sm" startIcon={<ExportIcon size={16} />} onClick={onExport} disabled={!items.length}>
              Export
            </Button>
          </Stack>
        </Stack>
      </Drawer>
    </Box>
  );
}

Panel.displayName = 'Panel';
