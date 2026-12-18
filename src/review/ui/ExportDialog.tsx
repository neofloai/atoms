'use client';

import * as React from 'react';

import { Box } from '@/src/components/Box';
import { Button } from '@/src/components/Button';
import { Dialog, DialogContent, DialogTitle } from '@/src/components/Dialog';
import { Stack } from '@/src/components/Stack';
import { Tag } from '@/src/components/Tag';
import { TextField } from '@/src/components/TextField';
import { Typography } from '@/src/components/Typography';
import { FilePdfIcon, FileZipIcon, MarkdownLogoIcon } from '@/src/icons/glyphs';
import { radius } from '@/src/tokens';

import { countItems } from '../core/export/document';
import { PRIORITIES } from '../core/vocabulary';

import type { Icon } from '@/src/icons/glyphs';
import type { ReviewItem, ReviewMeta } from '../core/schema';

/** The three ways out. */
export type ExportFormat = 'pdf' | 'zip' | 'markdown';

interface ExportDialogProps {
  open: boolean;
  meta: ReviewMeta;
  items: readonly ReviewItem[];
  defaultTitle: string;
  /** The format being produced, while it is. */
  busy: ExportFormat | null;
  onMeta: (patch: Partial<Pick<ReviewMeta, 'reviewer' | 'title' | 'summary'>>) => void;
  onExport: (format: ExportFormat) => void;
  onClose: () => void;
}

const FORMATS: readonly { id: ExportFormat; icon: Icon; title: string; body: string; action: string }[] = [
  {
    id: 'pdf',
    icon: FilePdfIcon,
    title: 'PDF report',
    body: 'For your team: a cover with the totals, then every item with its screenshot, page by page. Choose "Save as PDF" when the print window opens.',
    action: 'Open report',
  },
  {
    id: 'zip',
    icon: FileZipIcon,
    title: 'File for the developers',
    body: 'A zip with every item, its screenshot and where it is in the app, ready to hand to Claude Code to make the changes.',
    action: 'Download .zip',
  },
  {
    id: 'markdown',
    icon: MarkdownLogoIcon,
    title: 'Copy as text',
    body: 'Every item as a list, to paste into an email or Slack. No screenshots.',
    action: 'Copy',
  },
];

/**
 * Wrapping up: the title and overall notes the report opens with, then
 * the formats. The reviewer's name is here too, so a review started by
 * someone else on a shared laptop can be put right before it goes out.
 */
export function ExportDialog({ open, meta, items, defaultTitle, busy, onMeta, onExport, onClose }: ExportDialogProps) {
  const counts = countItems(items);
  const reviewer = meta.reviewer ?? { name: '' };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle subtitle={`${items.length === 1 ? '1 item' : `${items.length} items`} on ${new Set(items.map((i) => i.page.path.split('?')[0])).size} pages`} onClose={onClose}>
        Export the review
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2.5}>
          <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: 'wrap' }}>
            {PRIORITIES.map((p) => (counts.byPriority[p.id] ? <Tag key={p.id} size="md" variant={p.role} label={`${counts.byPriority[p.id]} ${p.label.toLowerCase()}`} /> : null))}
            {counts.byType.question ? <Tag size="md" variant="warning" appearance="outline" label={`${counts.byType.question} questions`} /> : null}
            {counts.byType.keep ? <Tag size="md" variant="success" appearance="outline" label={`${counts.byType.keep} to keep`} /> : null}
          </Stack>
          <Stack direction="row" spacing={1.5}>
            <TextField label="Your name" value={reviewer.name} onChange={(event) => onMeta({ reviewer: { ...reviewer, name: event.target.value } })} sx={{ flex: 1 }} />
            <TextField label="Company" value={reviewer.company ?? ''} onChange={(event) => onMeta({ reviewer: { ...reviewer, company: event.target.value } })} sx={{ flex: 1 }} />
          </Stack>
          <TextField label="Title" placeholder={defaultTitle} value={meta.title ?? ''} onChange={(event) => onMeta({ title: event.target.value })} />
          <TextField
            label="Overall notes"
            placeholder="Your overall impression, and what matters most to you"
            multiline
            minRows={3}
            maxRows={8}
            value={meta.summary ?? ''}
            onChange={(event) => onMeta({ summary: event.target.value })}
          />
          <Stack spacing={1}>
            {FORMATS.map((format) => {
              const Glyph = format.icon;
              return (
                <Stack
                  key={format.id}
                  direction="row"
                  spacing={1.5}
                  sx={{ alignItems: 'center', p: 1.5, border: 1, borderColor: 'divider', borderRadius: `${radius.md}px` }}
                >
                  <Box sx={{ color: 'primary.main', display: 'flex' }}>
                    <Glyph />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <Typography variant="body1" weight="medium">
                      {format.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {format.body}
                    </Typography>
                  </Box>
                  <Button
                    variant={format.id === 'pdf' ? 'primary' : 'secondary'}
                    appearance={format.id === 'pdf' ? 'contained' : 'outline'}
                    size="sm"
                    loading={busy === format.id}
                    disabled={!items.length || (busy !== null && busy !== format.id)}
                    onClick={() => onExport(format.id)}
                    sx={{ flex: 'none' }}
                  >
                    {format.action}
                  </Button>
                </Stack>
              );
            })}
          </Stack>
        </Stack>
      </DialogContent>
    </Dialog>
  );
}

ExportDialog.displayName = 'ExportDialog';
