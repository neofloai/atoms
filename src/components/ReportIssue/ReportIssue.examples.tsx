import type { ComponentExamplesData } from '@/src/types/docs';

/**
 * Docs + MCP data for `ReportIssue`. Read by `scripts/generate.ts` and
 * served through the MCP `get_component` tool and the docs site.
 *
 * No `figmaUrl`: the control is a `Button` and a `Link`, and the form it
 * opens is Freshdesk's widget, styled on the Freshdesk side.
 */
export const data: ComponentExamplesData = {
  name: 'ReportIssue',
  category: 'Feedback',
  tagline:
    'The one way a user reports a problem from any Neoflo app and finds their reports again — a button that opens the support form over the page with the user, app, tenant and screen already filled in, and a My issues link to the support portal.',
  keywords: [
    'report an issue',
    'report issue',
    'report a bug',
    'bug report',
    'feedback',
    'support',
    'support ticket',
    'raise a ticket',
    'help desk',
    'helpdesk',
    'freshdesk',
    'my issues',
    'my tickets',
    'contact support',
  ],
  props: [
    {
      name: 'user',
      type: '{ email: string; name?: string }',
      default: '—',
      description:
        'Required. The signed-in user. The address becomes the ticket\'s requester — it is sent, never asked for — and is what lets the user find the ticket under My issues.',
    },
    {
      name: 'application',
      type: 'string',
      default: '—',
      description:
        'Required. The app the report comes from — `Collections`, `Invoice P2P`. Support sees it on the ticket.',
    },
    {
      name: 'tenantId',
      type: 'string',
      default: '—',
      description: 'The tenant the user is working in. Support sees it on the ticket.',
    },
    {
      name: 'page',
      type: 'string',
      default: 'window.location.pathname',
      description:
        'The screen the user is on. Keep it to a path: a query string can carry personal data.',
    },
    {
      name: 'showMyIssues',
      type: 'boolean',
      default: 'true',
      description:
        'The My issues link beside the button. It opens the support portal\'s ticket list in a new tab, where the user signs in once.',
    },
    {
      name: 'size',
      type: "'sm' | 'md' | 'lg' | 'xl'",
      default: "'md'",
      description: 'Control height of the button, as on `Button`.',
    },
    {
      name: 'labels',
      type: 'Partial<{ report, myIssues }>',
      default: '—',
      description:
        'Replaces the words the component draws itself. Any subset; the rest stay English.',
    },
    {
      name: 'ref',
      type: 'Ref<HTMLButtonElement>',
      default: '—',
      description: 'Forwarded to the button.',
    },
  ],
  examples: [
    {
      title: 'Button and My issues',
      description:
        'Pass what the app already knows. The user types a subject and a description; everything else rides along out of sight.',
      code: [
        'import { ReportIssue } from "@neofloai/atoms";',
        '',
        '<ReportIssue',
        '  user={{ email: "john.doe@neo.com", name: "John Doe" }}',
        '  application="Collections"',
        '  tenantId={tenant.id}',
        '/>',
      ].join('\n'),
    },
    {
      title: 'A row in the account menu',
      description:
        '`useReportIssue` opens the same form from a control of your own. `open` is stable, and `loading` is true until the form is on screen.',
      code: [
        'import { AccountMenu, MenuItem, useReportIssue } from "@neofloai/atoms";',
        'import { BugIcon } from "@neofloai/atoms/icons";',
        '',
        'const { open } = useReportIssue({ user, application: "Collections", tenantId });',
        '',
        '<AccountMenu user={user} onSignOut={signOut}>',
        '  <MenuItem onClick={open}>',
        '    <BugIcon size={16} />',
        '    Report an issue',
        '  </MenuItem>',
        '</AccountMenu>',
      ].join('\n'),
    },
    {
      title: 'The button alone',
      code: '<ReportIssue user={user} application="Invoice P2P" showMyIssues={false} />',
    },
  ],
  dos: [
    'Pass the signed-in user\'s address as `user.email` — it is the only thing that ties the ticket to them under My issues',
    'Pass the same `application` name everywhere in one app, so support can filter by it',
    'Use `useReportIssue` when the trigger is a `MenuItem` or another control of your own',
    'Mount it once per screen — one help menu, one footer — rather than beside every error',
  ],
  donts: [
    'Don\'t embed Freshdesk\'s widget script yourself — this component loads it once and hides its launcher bubble',
    'Don\'t pass a URL with a query string as `page` — a path is enough, and a query can carry personal data',
    'Don\'t build a second report form for one app — every app reports through this one',
    'Don\'t render it for a signed-out visitor — there is no address to raise the ticket under',
  ],
  relatedComponents: ['AccountMenu', 'Button', 'Link'],
};
