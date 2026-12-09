import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { NeofloThemeProvider } from '@/src/theme/ThemeProvider';

const FORM_ID = 1120000110172;

type Listener = () => void;

/** Stands in for Freshdesk's script: defines `fdWidget` and reports itself loaded. */
function fakeFreshdesk(): Record<
  'init' | 'on' | 'hide' | 'show' | 'ticket' | 'authenticate',
  ReturnType<typeof vi.fn>
> {
  const listeners = new Map<string, Listener>();
  const fd = {
    init: vi.fn(() => listeners.get('widget:loaded')?.()),
    on: vi.fn((event: string, listener: Listener) => listeners.set(event, listener)),
    hide: vi.fn(),
    show: vi.fn(),
    ticket: vi.fn(),
    authenticate: vi.fn(),
  };
  window.fdWidget = fd;
  return fd;
}

function scripts(): HTMLScriptElement[] {
  return [...document.head.querySelectorAll<HTMLScriptElement>('script#Freshdesk-js-sdk')];
}

type SignedIdentity = { token: string; stamp: string };

async function renderReportIssue(
  getSignedIdentity?: () => Promise<SignedIdentity>
): Promise<void> {
  // A fresh module per test: the loader keeps the widget for the page's life.
  vi.resetModules();
  const { ReportIssue } = await import('@/src/components/ReportIssue');
  render(
    <NeofloThemeProvider>
      <ReportIssue
        user={{ email: 'john.doe@neo.com', name: 'John Doe' }}
        application="Collections"
        tenantId="tenant-1"
        page="/invoices"
        getSignedIdentity={getSignedIdentity}
      />
    </NeofloThemeProvider>
  );
}

describe('ReportIssue', () => {
  beforeEach(() => {
    scripts().forEach((script) => script.remove());
    delete window.fdWidget;
  });

  it('loads the widget once and opens the form with the app details filled in', async () => {
    await renderReportIssue();
    expect(scripts()).toHaveLength(0);

    fireEvent.click(screen.getByRole('button', { name: 'Report an issue' }));
    const fd = fakeFreshdesk();
    scripts()[0].onload?.(new Event('load'));

    await waitFor(() =>
      expect(fd.ticket).toHaveBeenCalledWith('open_ticket_form', { formId: FORM_ID })
    );
    expect(fd.ticket).toHaveBeenCalledWith('prefill_ticket_form', {
      formId: FORM_ID,
      name: 'John Doe',
      email: 'john.doe@neo.com',
      customFields: {
        cf_application: 'Collections',
        cf_tenant_id: 'tenant-1',
        cf_screen: '/invoices',
      },
    });
    expect(fd.ticket).toHaveBeenCalledWith('disable_fields', {
      formId: FORM_ID,
      fields: ['requester'],
    });
    expect(fd.hide).toHaveBeenCalled();

    fireEvent.click(screen.getByRole('button', { name: 'Report an issue' }));
    await waitFor(() =>
      expect(
        fd.ticket.mock.calls.filter(([command]) => command === 'open_ticket_form')
      ).toHaveLength(2)
    );
    expect(scripts()).toHaveLength(1);
  });

  it('opens the portal form when the widget script is blocked', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    await renderReportIssue();

    fireEvent.click(screen.getByRole('button', { name: 'Report an issue' }));
    scripts()[0].onerror?.(new Event('error'));

    await waitFor(() =>
      expect(open).toHaveBeenCalledWith(
        'https://neoflo.freshdesk.com/support/tickets/new',
        '_blank',
        'noopener,noreferrer'
      )
    );
    expect(scripts()).toHaveLength(0);

    // The widget failed once: the next press goes to the portal without retrying.
    fireEvent.click(screen.getByRole('button', { name: 'Report an issue' }));
    expect(open).toHaveBeenCalledTimes(2);
    expect(scripts()).toHaveLength(0);
  });

  it('falls back to the portal when the widget never reports itself loaded', async () => {
    vi.useFakeTimers();
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    await renderReportIssue();

    fireEvent.click(screen.getByRole('button', { name: 'Report an issue' }));
    window.fdWidget = { init: vi.fn(), on: vi.fn(), hide: vi.fn(), show: vi.fn(), ticket: vi.fn() };
    scripts()[0].onload?.(new Event('load'));
    await vi.advanceTimersByTimeAsync(10_000);
    vi.useRealTimers();

    await waitFor(() => expect(open).toHaveBeenCalledTimes(1));
  });

  it('falls back to the portal when the widget rejects a call', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    await renderReportIssue();

    fireEvent.click(screen.getByRole('button', { name: 'Report an issue' }));
    const fd = fakeFreshdesk();
    fd.ticket.mockImplementation(() => {
      throw new Error('unknown command');
    });
    scripts()[0].onload?.(new Event('load'));

    await waitFor(() => expect(open).toHaveBeenCalledTimes(1));
  });

  it('starts the widget signed in and sends the stamp with the report', async () => {
    const getSignedIdentity = vi
      .fn<() => Promise<SignedIdentity>>()
      .mockResolvedValueOnce({ token: 'token-1', stamp: 'stamp-1' })
      .mockResolvedValueOnce({ token: 'token-2', stamp: 'stamp-2' });
    await renderReportIssue(getSignedIdentity);

    fireEvent.click(screen.getByRole('button', { name: 'Report an issue' }));
    await waitFor(() => expect(scripts()).toHaveLength(1));
    const fd = fakeFreshdesk();
    scripts()[0].onload?.(new Event('load'));

    await waitFor(() =>
      expect(fd.ticket).toHaveBeenCalledWith('open_ticket_form', { formId: FORM_ID })
    );
    expect(fd.init).toHaveBeenCalledWith(expect.objectContaining({ jwtAuthToken: 'token-1' }));
    expect(fd.authenticate).not.toHaveBeenCalled();
    expect(fd.ticket).toHaveBeenCalledWith(
      'prefill_ticket_form',
      expect.objectContaining({
        customFields: expect.objectContaining({ cf_identity_stamp: 'stamp-1' }),
      })
    );

    // A later report signs in again with its own token and stamp.
    fireEvent.click(screen.getByRole('button', { name: 'Report an issue' }));
    await waitFor(() => expect(fd.authenticate).toHaveBeenCalledWith('token-2'));
    expect(fd.ticket).toHaveBeenCalledWith(
      'prefill_ticket_form',
      expect.objectContaining({
        customFields: expect.objectContaining({ cf_identity_stamp: 'stamp-2' }),
      })
    );
  });

  it('opens the portal form when the backend will not sign the user', async () => {
    const open = vi.spyOn(window, 'open').mockReturnValue(null);
    const getSignedIdentity = vi
      .fn<() => Promise<SignedIdentity>>()
      .mockRejectedValueOnce(new Error('503'))
      .mockResolvedValueOnce({ token: 'token-1', stamp: 'stamp-1' });
    await renderReportIssue(getSignedIdentity);

    fireEvent.click(screen.getByRole('button', { name: 'Report an issue' }));

    await waitFor(() => expect(open).toHaveBeenCalledTimes(1));
    expect(scripts()).toHaveLength(0);

    // One refusal is not final: the next press asks again and loads the widget.
    fireEvent.click(screen.getByRole('button', { name: 'Report an issue' }));
    await waitFor(() => expect(scripts()).toHaveLength(1));
    expect(open).toHaveBeenCalledTimes(1);
  });

  it('links My issues to the portal ticket list in a new tab', async () => {
    await renderReportIssue();
    const link = screen.getByRole('link', { name: 'My issues' });
    expect(link.getAttribute('href')).toBe('https://neoflo.freshdesk.com/support/tickets');
    expect(link.getAttribute('target')).toBe('_blank');
  });
});
