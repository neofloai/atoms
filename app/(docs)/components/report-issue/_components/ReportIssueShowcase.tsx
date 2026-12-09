'use client';

import * as React from 'react';
import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { Button } from '@/src/components/Button';
import { ReportIssue, useReportIssue } from '@/src/components/ReportIssue';

/** A stand-in user. Pressing Submit in the form raises a real ticket under this address. */
const USER = { email: 'docs.preview@example.com', name: 'Docs Preview' };

function PreviewCard({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <Stack spacing={1.5}>
      <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
        {title}
      </Typography>
      {description && (
        <Typography variant="body2" color="text.secondary">
          {description}
        </Typography>
      )}
      <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
        {children}
      </Paper>
    </Stack>
  );
}

PreviewCard.displayName = 'PreviewCard';

function OwnTrigger() {
  const { open, loading } = useReportIssue({ user: USER, application: 'Atoms docs' });
  return (
    <Button variant="primary" appearance="text" loading={loading} onClick={open}>
      Something wrong on this page?
    </Button>
  );
}

OwnTrigger.displayName = 'OwnTrigger';

/**
 * Two previews: the component as it ships, and the hook behind a control
 * of the page's own. Both open the live support form, so look without
 * pressing Submit.
 */
export function ReportIssueShowcase() {
  return (
    <Stack spacing={4}>
      <PreviewCard
        title="Button and My issues"
        description="Press the button: the support form opens over the page asking for a subject and a description only. This is the live form — close it without submitting. My issues opens the support portal in a new tab."
      >
        <ReportIssue user={USER} application="Atoms docs" />
      </PreviewCard>

      <PreviewCard
        title="From a control of your own"
        description="useReportIssue opens the same form from any trigger — here a text button, in an app usually a row in the AccountMenu."
      >
        <OwnTrigger />
      </PreviewCard>
    </Stack>
  );
}

ReportIssueShowcase.displayName = 'ReportIssueShowcase';
