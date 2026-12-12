'use client';

import * as React from 'react';

import { Button } from '../Button';
import { Link } from '../Link';
import { Stack } from '../Stack';
import { MY_ISSUES_URL, openPortalForm, openReportIssue } from './freshdeskWidget';

import type {
  ReportIssueDetails,
  ReportIssueLabels,
  ReportIssueProps,
  UseReportIssueResult,
} from './ReportIssue.types';

const DEFAULT_LABELS: ReportIssueLabels = {
  report: 'Report an issue',
  myIssues: 'My issues',
};

/**
 * Opens Neoflo's report form from a control of your own — a row in the
 * `AccountMenu`, a command, a shortcut. `ReportIssue` is this hook behind
 * a button.
 *
 * @example A row in the account menu
 * const { open } = useReportIssue({ user, application: 'Collections', tenantId });
 *
 * <MenuItem onClick={open}>
 *   <BugIcon size={16} />
 *   Report an issue
 * </MenuItem>
 */
export function useReportIssue(details: ReportIssueDetails): UseReportIssueResult {
  const [loading, setLoading] = React.useState(false);
  // The latest details, so `open` stays one stable function.
  const latest = React.useRef(details);
  React.useEffect(() => {
    latest.current = details;
  });

  // Set once the widget has failed here, so later presses go straight to
  // the portal while the press is still a user gesture a browser will honour.
  const unavailable = React.useRef(false);

  const open = React.useCallback((): void => {
    if (unavailable.current) {
      openPortalForm();
      return;
    }
    setLoading(true);
    void openReportIssue(latest.current).then((result) => {
      setLoading(false);
      if (result === 'opened') return;
      // Only a widget that cannot load is given up on; signing is tried again.
      unavailable.current = result === 'unavailable';
      openPortalForm();
    });
  }, []);

  return { open, loading };
}

/**
 * The one way a user reports a problem from any Neoflo app, and finds
 * their reports again.
 *
 * The button opens the support form over the page. The app passes what it
 * already knows — who the user is, which app and tenant, which screen —
 * so the user types a subject and a description and nothing else. The
 * link beside it opens the support portal in a new tab, where the user
 * signs in once and sees every ticket raised under their address.
 *
 * The form is Freshdesk's widget, loaded on the first press and styled on
 * the Freshdesk side to match Atoms. If a browser blocks it, the portal's
 * own form opens in a new tab instead; should the browser block that tab
 * too, the next press opens it directly.
 *
 * @example In a help menu or page footer
 * <ReportIssue
 *   user={{ email: 'john.doe@neo.com', name: 'John Doe' }}
 *   application="Collections"
 *   tenantId={tenant.id}
 * />
 *
 * @example The button alone
 * <ReportIssue user={user} application="Invoice P2P" showMyIssues={false} />
 *
 * @see Related: AccountMenu, Button, Link
 */
export const ReportIssue = React.forwardRef<HTMLButtonElement, ReportIssueProps>(
  function ReportIssue(
    { showMyIssues = true, size = 'md', labels: labelsProp, ...details },
    ref
  ) {
    const labels = { ...DEFAULT_LABELS, ...labelsProp };
    const { open, loading } = useReportIssue(details);

    return (
      <Stack direction="row" sx={{ alignItems: 'center', gap: 2 }}>
        <Button
          ref={ref}
          variant="secondary"
          appearance="outline"
          size={size}
          loading={loading}
          onClick={open}
        >
          {labels.report}
        </Button>
        {showMyIssues && (
          <Link href={MY_ISSUES_URL} target="_blank" rel="noreferrer" variant="body2">
            {labels.myIssues}
          </Link>
        )}
      </Stack>
    );
  }
);

ReportIssue.displayName = 'ReportIssue';
