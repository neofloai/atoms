'use client';

import * as React from 'react';

import { Box } from '@/src/components/Box';
import { Stack } from '@/src/components/Stack';
import { ToggleButton, ToggleButtonGroup } from '@/src/components/ToggleButton';
import { Typography } from '@/src/components/Typography';

import { FEEDBACK_TYPES, PRIORITIES } from '../core/vocabulary';
import { TYPE_ICONS } from './tools';

import type { FeedbackType, ItemScope, Priority } from '../core/schema';

/** The six feedback types as chips, each with its icon. Wraps onto two rows in the composer. */
export function TypePicker({ value, onChange }: { value: FeedbackType; onChange: (type: FeedbackType) => void }) {
  return (
    <Box role="radiogroup" aria-label="Kind of feedback" sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
      {FEEDBACK_TYPES.map((type) => {
        const Glyph = TYPE_ICONS[type.id];
        return (
          <ToggleButton
            key={type.id}
            value={type.id}
            size="sm"
            color="primary"
            selected={value === type.id}
            role="radio"
            aria-checked={value === type.id}
            onChange={() => onChange(type.id)}
          >
            <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
              <Glyph size={16} />
              <span>{type.label}</span>
            </Stack>
          </ToggleButton>
        );
      })}
    </Box>
  );
}

TypePicker.displayName = 'TypePicker';

/** Must have, Should have, Nice to have. */
export function PriorityPicker({ value, onChange }: { value: Priority; onChange: (priority: Priority) => void }) {
  return (
    <Stack spacing={0.5}>
      <Typography variant="caption" color="text.secondary">
        How much does it matter?
      </Typography>
      <ToggleButtonGroup
        exclusive
        appearance="segmented"
        value={value}
        onChange={(_, next: Priority | null) => next && onChange(next)}
        aria-label="Priority"
      >
        {PRIORITIES.map((priority) => (
          <ToggleButton key={priority.id} value={priority.id}>
            {priority.label}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Stack>
  );
}

PriorityPicker.displayName = 'PriorityPicker';

/** For a note: this page, or the app as a whole. */
export function ScopePicker({ value, onChange }: { value: ItemScope; onChange: (scope: ItemScope) => void }) {
  return (
    <ToggleButtonGroup
      exclusive
      appearance="segmented"
      value={value}
      onChange={(_, next: ItemScope | null) => next && onChange(next)}
      aria-label="What the note is about"
    >
      <ToggleButton value="page">This page</ToggleButton>
      <ToggleButton value="app">Whole app</ToggleButton>
    </ToggleButtonGroup>
  );
}

ScopePicker.displayName = 'ScopePicker';
