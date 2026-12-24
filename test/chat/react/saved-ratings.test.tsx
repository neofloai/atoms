import { NeofloThemeProvider } from '@/src/theme/ThemeProvider';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AgenticChat, type ChatMessage, type TurnActionsOptions } from '@/src/chat/index';
import { createChatRuntime, type ConversationDetail } from '@/src/chat/core';
import { createMockAdapter } from '@/src/chat/mock';
import { detail } from '../fixtures';

const CONVERSATION = 'h8k2mfa931';

/** A conversation the backend already has, whose answer carries the product's saved rating in `ext`. */
function conversation(saved?: 'up' | 'down'): ConversationDetail {
  const base = detail(CONVERSATION);
  return {
    ...base,
    messages: base.messages.map((m) => (m.role === 'assistant' && saved ? { ...m, ext: { acme: { rating: saved } } } : m)),
  };
}

/** How an app maps its own field to a thumb. */
function ratingOf(message: ChatMessage): 'good' | 'bad' | undefined {
  const acme = message.ext?.acme as { rating?: 'up' | 'down' } | undefined;
  if (!acme?.rating) return undefined;
  return acme.rating === 'up' ? 'good' : 'bad';
}

/** A device opening the conversation: its own runtime, over whatever this browser has stored. */
function openChat(saved: 'up' | 'down' | undefined, turnActions: TurnActionsOptions) {
  const runtime = createChatRuntime({
    adapter: createMockAdapter({ latency: 0, speed: 0, seed: [conversation(saved)] }),
    persistence: { storage: 'session', scope: 'u1', debounceMs: 0 },
  });
  const view = () =>
    render(
      <NeofloThemeProvider defaultMode="light">
        <div style={{ height: 800 }}>
          <AgenticChat runtime={runtime} conversationId={CONVERSATION} refreshOnFocus={false} turnActions={turnActions} />
        </div>
      </NeofloThemeProvider>,
    );
  return { runtime, view };
}

const thumb = (name: 'Good response' | 'Bad response') => screen.findByRole('button', { name });
const pressed = async (name: 'Good response' | 'Bad response') => (await thumb(name)).getAttribute('aria-pressed');

describe('turnActions.ratingOf', () => {
  beforeEach(() => sessionStorage.clear());

  it('fills the thumb the backend saved on a device that never gave it, and does not send it again', async () => {
    const onFeedback = vi.fn();
    openChat('up', { onFeedback, ratingOf }).view();
    expect(await pressed('Good response')).toBe('true');
    expect(await pressed('Bad response')).toBe('false');
    fireEvent.click(await thumb('Good response'));
    expect(onFeedback).not.toHaveBeenCalled();
  });

  it('shows a thumb pressed since over the saved one, also after the chat closes and opens on its runtime', async () => {
    const onFeedback = vi.fn();
    const { view } = openChat('down', { onFeedback, ratingOf });
    const first = view();
    expect(await pressed('Bad response')).toBe('true');
    fireEvent.click(await thumb('Good response'));
    expect(onFeedback).toHaveBeenLastCalledWith(expect.objectContaining({ rating: 'good', conversationId: CONVERSATION }));
    await waitFor(async () => expect(await pressed('Good response')).toBe('true'));
    expect(await pressed('Bad response')).toBe('false');
    first.unmount();
    view();
    expect(await pressed('Good response')).toBe('true');
    expect(await pressed('Bad response')).toBe('false');
  });

  it('believes the backend over an older rating on the device, and the device when the backend has none', async () => {
    const onFeedback = vi.fn();
    const before = openChat(undefined, { onFeedback, ratingOf });
    const first = before.view();
    fireEvent.click(await thumb('Good response'));
    await waitFor(async () => expect(await pressed('Good response')).toBe('true'));
    await before.runtime.persistence.flush();
    first.unmount();

    // Reopened with nothing saved: the device still remembers.
    const second = openChat(undefined, { onFeedback, ratingOf }).view();
    expect(await pressed('Good response')).toBe('true');
    second.unmount();

    // Changed to thumbs down on another device in the meantime.
    openChat('down', { onFeedback, ratingOf }).view();
    expect(await pressed('Bad response')).toBe('true');
    expect(await pressed('Good response')).toBe('false');
  });
});
