'use client';

import * as React from 'react';

import { Box } from '@/src/components/Box';
import { Button } from '@/src/components/Button';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@/src/components/Dialog';
import { Stack } from '@/src/components/Stack';
import { TextField } from '@/src/components/TextField';
import { Typography } from '@/src/components/Typography';
import { ChatCircleTextIcon } from '@/src/icons/glyphs';
import { fontWeights } from '@/src/tokens';

import type { Reviewer } from '../core/schema';

interface WelcomeDialogProps {
  open: boolean;
  projectName: string;
  isPersistent: boolean;
  onStart: (reviewer: Reviewer) => void;
  onClose: () => void;
}

const STEPS = [
  ['Draw', 'Drag a box or a circle around anything you would change, or point at it with an arrow.'],
  ['Write', 'Say what you would like instead, and how much it matters. Save, and draw the next one.'],
  ['Export', 'When you are done, export a PDF for your team and a file for ours.'],
] as const;

/**
 * The first time review mode opens: how it works in three lines, and who
 * is reviewing, so the report says whose feedback it is.
 */
export function WelcomeDialog({ open, projectName, isPersistent, onStart, onClose }: WelcomeDialogProps) {
  const [name, setName] = React.useState('');
  const [company, setCompany] = React.useState('');
  const handleStart = () => {
    if (!name.trim()) return;
    onStart(company.trim() ? { name: name.trim(), company: company.trim() } : { name: name.trim() });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle icon={<ChatCircleTextIcon />} subtitle={projectName} onClose={onClose}>
        Review this app
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2}>
          <Stack spacing={1.5}>
            {STEPS.map(([title, body], index) => (
              <Stack key={title} direction="row" spacing={1.5}>
                <Box
                  sx={{
                    flex: 'none',
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    display: 'grid',
                    placeItems: 'center',
                    bgcolor: 'primary.main',
                    color: 'primary.contrastText',
                    typography: 'caption',
                    fontWeight: fontWeights.semibold,
                  }}
                >
                  {index + 1}
                </Box>
                <Box>
                  <Typography variant="body1" weight="medium">
                    {title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {body}
                  </Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
          <TextField
            label="Your name"
            autoFocus
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') handleStart();
            }}
          />
          <TextField label="Company (optional)" value={company} onChange={(event) => setCompany(event.target.value)} />
          <Typography variant="caption" color="text.secondary">
            {isPersistent
              ? 'Your notes stay in this browser, and nobody sees them until you export.'
              : 'This browser is not keeping data for this site, so export before you close the tab.'}
          </Typography>
        </Stack>
      </DialogContent>
      <DialogActions>
        <Button variant="primary" size="sm" disabled={!name.trim()} onClick={handleStart}>
          Start reviewing
        </Button>
      </DialogActions>
    </Dialog>
  );
}

WelcomeDialog.displayName = 'WelcomeDialog';
