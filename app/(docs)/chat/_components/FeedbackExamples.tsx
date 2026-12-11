'use client';

import { Box } from '@/src/components/Box';
import { Button } from '@/src/components/Button';
import { Stack } from '@/src/components/Stack';
import { Typography } from '@/src/components/Typography';
import { text } from '@/src/tokens';
import { FeedbackDialog, mode, type AtomsTheme, type FeedbackForm, type FeedbackValues } from '@/src/chat';
import { useState } from 'react';

/** The forms on the feedback page, each opened by its own button. */
export const FEEDBACK_EXAMPLES: { id: string; title: string; note: string; form: FeedbackForm }[] = [
  {
    id: 'text',
    title: 'Details only',
    note: 'one required text area with a limit',
    form: { fields: [{ type: 'text', id: 'details', label: 'What went wrong?', required: true, maxLength: 2000 }] },
  },
  {
    id: 'radio',
    title: 'Issue type, then details',
    note: 'a required choice as radios',
    form: {
      fields: [
        {
          type: 'radio',
          id: 'issueType',
          label: 'What went wrong?',
          required: true,
          options: [
            { id: 'inaccurate', label: 'The answer is inaccurate' },
            { id: 'incomplete', label: 'The answer could have been better' },
            { id: 'in_sources', label: 'The sources had the answer' },
            { id: 'other', label: 'Something else' },
          ],
        },
        { type: 'text', id: 'details', label: 'Tell us more (optional)' },
      ],
    },
  },
  {
    id: 'files',
    title: 'Issue type, details and screenshots',
    note: 'files picked, dropped or pasted, under their rules',
    form: {
      fields: [
        {
          type: 'select',
          id: 'issueType',
          label: 'Issue type',
          options: [
            { id: 'wrong', label: 'Wrong numbers' },
            { id: 'missing', label: 'Something is missing' },
          ],
        },
        { type: 'text', id: 'details', label: 'Details', required: true },
        { type: 'files', id: 'screenshots', accept: 'image/png,image/jpeg', maxFiles: 3, maxSize: 5 * 1024 * 1024 },
      ],
    },
  },
];

/** A button that opens the form, and what the form sent last, so the gallery shows both ends. */
export function FeedbackExample({ form }: { form: FeedbackForm }) {
  const [open, setOpen] = useState(false);
  const [sent, setSent] = useState<FeedbackValues | null>(null);
  return (
    <Stack spacing={1.5} sx={{ alignItems: 'flex-start' }}>
      <Button variant="secondary" appearance="outline" onClick={() => setOpen(true)}>
        Open the form
      </Button>
      {sent ? (
        <Box
          component="pre"
          sx={(t: AtomsTheme) => ({ m: 0, fontSize: 12, whiteSpace: 'pre-wrap', ...mode(t, { color: text.default.b2 }) })}
        >
          {JSON.stringify({ ...sent, files: sent.files?.map((f) => f.name) }, null, 2)}
        </Box>
      ) : (
        <Typography variant="body2" sx={(t: AtomsTheme) => mode(t, { color: text.default.b3 })}>
          What it sends shows here.
        </Typography>
      )}
      <FeedbackDialog
        open={open}
        form={form}
        onSubmit={async (values) => {
          await new Promise((resolve) => setTimeout(resolve, 600));
          setSent(values);
        }}
        onClose={() => setOpen(false)}
      />
    </Stack>
  );
}
