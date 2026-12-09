import type { ReportIssueDetails, ReportIssueSignedIdentity } from './ReportIssue.types';

/**
 * Neoflo's support desk. One Freshdesk widget serves every app, so these
 * are constants rather than props. None of them is a secret: Freshdesk
 * hands the same values to any page that embeds the widget.
 */
const HOST = 'https://neoflo.freshdesk.com';
const TOKEN = '01KFZMEDG325DE2SZKDRHP63GZ';
const WIDGET_ID = '01M9CZFXSAJVJ17QN3E8QQ0P7F';
const FORM_ID = 1120000110172;
const SCRIPT_ID = 'Freshdesk-js-sdk';

/** Form fields the user never fills: support sets them, or we send them. */
const HIDDEN_FIELDS = ['name', 'ticket_type', 'priority', 'cf_reference_number'];

/** The portal page listing the signed-in user's own tickets. */
export const MY_ISSUES_URL = `${HOST}/support/tickets`;

/** Where a report goes when the widget cannot load (a blocked script). */
const FALLBACK_URL = `${HOST}/support/tickets/new`;

/** How long the widget gets to report itself loaded before we give up. */
const LOAD_TIMEOUT_MS = 10_000;

/** The part of Freshdesk's `fdWidget` global this component calls. */
interface FreshdeskWidget {
  init: (config: { token: string; host: string; widgetId: string; jwtAuthToken?: string }) => void;
  /** Signs the widget's user in again with a fresh token. */
  authenticate?: (jwtAuthToken: string) => void;
  on: (event: string, listener: () => void) => void;
  hide: () => void;
  show: () => void;
  ticket: (command: string, payload: Record<string, unknown>) => void;
}

declare global {
  interface Window {
    fdWidget?: FreshdeskWidget;
  }
}

let widget: Promise<FreshdeskWidget> | null = null;
/** The token the widget was started with, so a later one is sent only when it differs. */
let startedWith: string | undefined;

/**
 * Loads Freshdesk's script once per page and resolves when the widget is
 * ready, with its own launcher bubble hidden: the app's button is the way in.
 */
function loadWidget(jwtAuthToken?: string): Promise<FreshdeskWidget> {
  widget ??= new Promise<FreshdeskWidget>((resolve, reject) => {
    // The host app embedded Freshdesk's snippet itself: use its widget.
    if (window.fdWidget) {
      resolve(window.fdWidget);
      return;
    }
    const script = document.createElement('script');
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = `${HOST}/webchat/js/widget.js`;
    const fail = (): void => {
      clearTimeout(timer);
      widget = null;
      script.remove();
      reject(new Error('The Freshdesk widget did not load'));
    };
    const timer = setTimeout(fail, LOAD_TIMEOUT_MS);
    script.onerror = fail;
    script.onload = (): void => {
      const loaded = window.fdWidget;
      if (!loaded) {
        fail();
        return;
      }
      loaded.on('widget:loaded', () => {
        clearTimeout(timer);
        loaded.hide();
        resolve(loaded);
      });
      // Closing the form brings Freshdesk's launcher back; keep it hidden.
      loaded.on('widget:closed', () => loaded.hide());
      startedWith = jwtAuthToken;
      loaded.init({
        token: TOKEN,
        host: HOST,
        widgetId: WIDGET_ID,
        ...(jwtAuthToken ? { jwtAuthToken } : {}),
      });
    };
    document.head.appendChild(script);
  });
  return widget;
}

/** Opens the portal's own form in a new tab: the way in when the widget is not. */
export function openPortalForm(): void {
  window.open(FALLBACK_URL, '_blank', 'noopener,noreferrer');
}

/**
 * Opens the report form with everything the app already knows filled in
 * and out of sight, so the user types a subject and a description only.
 * Resolves `'unsigned'` when the backend would not sign the user, which a
 * later press may get past, and `'unavailable'` when the widget itself
 * could not be used — a blocked script, a timeout. Either way the caller
 * falls back to the portal.
 */
export async function openReportIssue(
  details: ReportIssueDetails
): Promise<'opened' | 'unsigned' | 'unavailable'> {
  const { user, application, tenantId, page = window.location.pathname } = details;
  let identity: ReportIssueSignedIdentity | undefined;
  try {
    // A fresh one per report: the stamp is only good for a ticket raised soon after.
    identity = details.getSignedIdentity ? await details.getSignedIdentity() : undefined;
  } catch {
    return 'unsigned';
  }
  try {
    const loaded = await loadWidget(identity?.token);
    if (identity && identity.token !== startedWith) {
      loaded.authenticate?.(identity.token);
    }
    loaded.ticket('prefill_ticket_form', {
      formId: FORM_ID,
      name: user.name ?? user.email,
      email: user.email,
      customFields: {
        cf_application: application,
        ...(tenantId ? { cf_tenant_id: tenantId } : {}),
        cf_screen: page,
        ...(identity ? { cf_identity_stamp: identity.stamp } : {}),
      },
    });
    loaded.ticket('hide_fields', { formId: FORM_ID, fields: HIDDEN_FIELDS });
    // `requester` is the address field; locked, the widget's CSS hides it.
    loaded.ticket('disable_fields', { formId: FORM_ID, fields: ['requester'] });
    loaded.show();
    loaded.ticket('open_ticket_form', { formId: FORM_ID });
    return 'opened';
  } catch {
    return 'unavailable';
  }
}
