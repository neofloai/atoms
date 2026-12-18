'use client';

import * as React from 'react';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

const subscribeNever = (): (() => void) => () => undefined;
const isMounted = (): boolean => Boolean(window.__atomsReview);

/** The key review mode reads to start switched on in this tab. */
const ON_KEY = 'atoms-review:on';

/**
 * Turns review mode on for the docs site, so a reader can draw on these
 * pages as a client would on a demo. Review mode loads only on the click,
 * so no other docs page carries it; once mounted it stays for the session
 * and follows the reader from page to page, as it does in an app.
 */
export function TryReview(): React.ReactElement {
  const [started, setState] = React.useState<'idle' | 'loading' | 'on'>('idle');
  // Mounted earlier in the session, from this page or before a navigation.
  const wasMounted = React.useSyncExternalStore(subscribeNever, isMounted, () => false);
  const state = wasMounted ? 'on' : started;

  const start = async () => {
    setState('loading');
    sessionStorage.setItem(ON_KEY, '1');
    const { mountReview } = await import('@/src/review/ui/mount');
    mountReview({ project: { id: 'atoms-docs', name: 'Atoms docs' } });
    setState('on');
  };

  return (
    <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ alignItems: { sm: 'center' } }}>
      <Button variant="contained" size="large" onClick={start} disabled={state !== 'idle'}>
        {state === 'on' ? 'Review mode is on' : state === 'loading' ? 'Starting…' : 'Try review mode on this site'}
      </Button>
      <Typography variant="body2" color="text.secondary">
        {state === 'on'
          ? 'Draw round anything on this page or any other. The Review button, bottom right, or Shift+R turns it on and off.'
          : 'Draw on these docs as a client would on a demo. Nothing leaves your browser.'}
      </Typography>
    </Stack>
  );
}
