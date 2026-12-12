import type { ButtonSize } from '../Button';

/** The signed-in user the ticket is raised for. */
export interface ReportIssueUser {
  /**
   * Sign-in address. It becomes the ticket's requester, which is what lets
   * the user find the ticket again under My issues.
   */
  readonly email: string;
  /** Full name, shown to the support agent beside the address. */
  readonly name?: string;
}

/**
 * Proof, from the app's backend, of who is reporting. The browser only
 * carries it: both parts are signed with keys the browser never sees.
 */
export interface ReportIssueSignedIdentity {
  /** Lets the widget open: Freshdesk refuses anyone without one. */
  readonly token: string;
  /**
   * The user's address and tenant, signed. It travels on the ticket, and the
   * backend writes the signed values over whatever the form submitted.
   */
  readonly stamp: string;
}

/** What a report carries besides the words the user types. */
export interface ReportIssueDetails {
  /** The signed-in user. Their address is sent, never asked for. */
  user: ReportIssueUser;
  /** The app the report comes from — `Collections`, `Invoice P2P`. */
  application: string;
  /** The tenant the user is working in. */
  tenantId?: string;
  /**
   * The screen the user is on. Keep it to a path: a query string can carry
   * personal data.
   *
   * @default window.location.pathname
   */
  page?: string;
  /**
   * Asks the app's backend to sign the user in to the report form — UMS
   * `POST /support/issue-token`, sent with the user's session and tenant.
   * Called on every press. If it rejects, the portal's own form opens
   * instead, where the user signs in.
   *
   * Without it the form opens for anyone and the ticket's address and tenant
   * are whatever the browser sent.
   */
  getSignedIdentity?: () => Promise<ReportIssueSignedIdentity>;
}

/** The words the component draws itself, for an app that is not in English. */
export interface ReportIssueLabels {
  /** @default 'Report an issue' */
  readonly report: string;
  /** @default 'My issues' */
  readonly myIssues: string;
}

/** Props for the Neoflo `ReportIssue`. */
export interface ReportIssueProps extends ReportIssueDetails {
  /**
   * Show the link to the user's own tickets beside the button. It opens the
   * support portal in a new tab, where the user signs in once.
   *
   * @default true
   */
  showMyIssues?: boolean;
  /**
   * Control height of the button, as on `Button`.
   *
   * @default 'md'
   */
  size?: ButtonSize;
  /** Replaces the words the component draws itself. Any subset; the rest stay English. */
  labels?: Partial<ReportIssueLabels>;
}

/** What `useReportIssue` returns. */
export interface UseReportIssueResult {
  /** Opens the report form. Safe to call again while it is opening. */
  open: () => void;
  /** True from the first call until the form is on screen. */
  loading: boolean;
}
