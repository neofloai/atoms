import { Box } from '@/src/components/Box';
import { Snackbar } from '@/src/components/Snackbar';
import { Stack } from '@/src/components/Stack';
import { Typography } from '@/src/components/Typography';
import {
  ArrowClockwiseIcon,
  CheckIcon,
  CopyIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
} from '@/src/icons/glyphs';
import { text } from '@/src/tokens';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { ChatRuntime } from '../../core/runtime/runtime';
import type { ChatMessage } from '../../core/store/types';
import { useChatContext } from '../../react/context';
import { useChatActions, useLabels, usePreference, useThread } from '../../react/hooks';
import { messageText } from '../../react/primitives';
import { FeedbackDialog } from '../feedback/FeedbackDialog';
import type { FeedbackValues } from '../feedback/types';
import { mode, type AtomsTheme } from '../kit/tokens';
import { TurnActionButton } from './TurnActionButton';
import { formFor, legacyAnswers, type TurnActionsOptions, type TurnFeedback } from './turnActionsOptions';

export { TurnActionButton } from './TurnActionButton';
export type { FeedbackForms, TurnActionsOptions, TurnFeedback } from './turnActionsOptions';

interface TurnActionsContextValue {
  options: TurnActionsOptions | false;
  now: Date;
  /** The thumb to fill in under this answer. */
  ratingFor: (message: ChatMessage) => TurnFeedback['rating'] | undefined;
  /** A thumb under this answer: sends at once, or opens its form. */
  rate: (message: ChatMessage, rating: TurnFeedback['rating']) => void;
}

const TurnActionsContext = createContext<TurnActionsContextValue | null>(null);

type Ratings = Record<string, TurnFeedback['rating']>;

/** The ratings this device gave, by message id. Capped so it can't grow forever. */
const RATINGS_KEY = 'feedback.ratings';
const RATINGS_LIMIT = 200;
/**
 * The ratings given since each runtime started. They are newer than the messages it loaded, which
 * `ratingOf` reads. Held per runtime, as the messages are, so closing the chat's panel keeps both.
 */
const givenSinceLoad = new WeakMap<ChatRuntime, Ratings>();

/** Re-renders once a minute, so "40 mins ago" keeps up. */
function useNow(): Date {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

/**
 * Holds what the row under each answer does, and draws what the feedback buttons open: the
 * feedback dialog and the thank-you toast. `AgenticChat` mounts it with its `turnActions` prop.
 */
export function TurnActionsProvider({ options = {}, children }: { options?: TurnActionsOptions | false; children: ReactNode }) {
  const labels = useLabels();
  const now = useNow();
  const [ratings, setRatings] = usePreference<Ratings>(RATINGS_KEY, {});
  const { runtime } = useChatContext();
  const [given, setGiven] = useState<Ratings>(() => givenSinceLoad.get(runtime) ?? {});
  const [toast, setToast] = useState<'thanks' | 'failed' | null>(null);
  // The answer and thumb the dialog is about. Kept after it closes, so it fades out with its form.
  const [asking, setAsking] = useState<{ message: ChatMessage; rating: TurnFeedback['rating'] } | null>(null);
  const [open, setOpen] = useState(false);
  const conversationId = useThread((s) => s.conversationId);
  const onFeedback = options ? options.onFeedback : undefined;
  const ratingOf = options ? options.ratingOf : undefined;

  const remember = useCallback(
    (messageId: string, rating: TurnFeedback['rating']) => {
      const entries = Object.entries({ ...ratings, [messageId]: rating }).slice(-RATINGS_LIMIT);
      setRatings(Object.fromEntries(entries));
      const next = { ...givenSinceLoad.get(runtime), [messageId]: rating };
      givenSinceLoad.set(runtime, next);
      setGiven(next);
    },
    [ratings, setRatings, runtime],
  );

  // The backend's copy beats the device's, which may be older than a change made elsewhere.
  const ratingFor = useCallback(
    (message: ChatMessage) => given[message.id] ?? ratingOf?.(message) ?? ratings[message.id],
    [given, ratingOf, ratings],
  );

  const value = useMemo<TurnActionsContextValue>(() => {
    // Without a dialog: remembered at once, thanked (or told it failed) when it settles.
    const send = (feedback: TurnFeedback) => {
      if (!onFeedback) return;
      remember(feedback.messageId, feedback.rating);
      let result: void | Promise<void>;
      try {
        result = onFeedback(feedback);
      } catch (error) {
        result = Promise.reject(error);
      }
      Promise.resolve(result).then(
        () => setToast('thanks'),
        () => setToast('failed'),
      );
    };
    return {
      options,
      now,
      ratingFor,
      rate: (message, rating) => {
        if (!onFeedback) return;
        if (formFor(options, rating, labels) !== false) {
          setAsking({ message, rating });
          setOpen(true);
          return;
        }
        if (ratingFor(message) === rating) return;
        send({ rating, messageId: message.id, conversationId, runId: message.runId });
      },
    };
  }, [options, now, onFeedback, ratingFor, remember, labels, conversationId]);

  // The dialog's Submit: waits for `onFeedback`, so a failure keeps the dialog and its answers.
  const submit = async ({ answers, files, attachments }: FeedbackValues) => {
    if (!asking || !onFeedback) return;
    const { message, rating } = asking;
    await onFeedback({
      rating,
      messageId: message.id,
      conversationId,
      runId: message.runId,
      ...(Object.keys(answers).length ? { answers } : {}),
      ...(files ? { files } : {}),
      ...(attachments ? { attachments } : {}),
      ...legacyAnswers(answers),
    });
    remember(message.id, rating);
    setToast('thanks');
  };

  const form = asking ? formFor(options, asking.rating, labels) : false;
  return (
    <TurnActionsContext.Provider value={value}>
      {children}
      {onFeedback ? (
        <>
          {asking && form ? (
            <FeedbackDialog
              open={open}
              form={form}
              onSubmit={submit}
              onClose={() => setOpen(false)}
              icon={asking.rating === 'good' ? <ThumbsUpIcon /> : <ThumbsDownIcon />}
            />
          ) : null}
          <Snackbar
            open={toast !== null}
            onClose={() => setToast(null)}
            severity={toast === 'failed' ? 'error' : 'info'}
            title={toast === 'failed' ? labels.feedbackFailedTitle : labels.feedbackThanksTitle}
            message={toast === 'failed' ? labels.feedbackFailedMessage : labels.feedbackThanksMessage}
            anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            autoHideDuration={4000}
          />
        </>
      ) : null}
    </TurnActionsContext.Provider>
  );
}

/** The options in effect: the provider's, or the defaults for a turn rendered on its own. */
export function useTurnActionsOptions(): TurnActionsOptions | false {
  return useContext(TurnActionsContext)?.options ?? {};
}

function blockText(message: ChatMessage, registry: ReturnType<typeof useChatContext>['registry']) {
  return messageText(message, (block) => {
    const def = registry.resolve(block.data);
    if (!def?.toText) return undefined;
    try {
      return def.toText(def.parse ? def.parse(block.data, block) : block.data, block);
    } catch {
      return undefined;
    }
  });
}

function CopyAction({ message }: { message: ChatMessage }) {
  const labels = useLabels();
  const { registry } = useChatContext();
  const [copied, setCopied] = useState(false);
  const value = blockText(message, registry);
  if (!value || typeof navigator === 'undefined' || !navigator.clipboard) return null;
  return (
    <TurnActionButton
      label={copied ? labels.copied : labels.copy}
      onClick={() => {
        void navigator.clipboard.writeText(value).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        });
      }}
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
    </TurnActionButton>
  );
}

/**
 * The row under an answer: thumbs up and down (with `onFeedback`), copy, ask again on the newest
 * answer, your own
 * buttons, then when it was given. Each part is set by `AgenticChat`'s `turnActions`.
 */
export function TurnActions({ message }: { message: ChatMessage }) {
  const labels = useLabels();
  const ctx = useContext(TurnActionsContext);
  const options = ctx?.options ?? {};
  const { send } = useChatActions();
  const state = useThread(
    (s) => {
      const index = s.messages.findIndex((m) => m.id === message.id);
      const newest = s.messages.slice(index + 1).every((m) => m.role !== 'assistant');
      const question = [...s.messages.slice(0, index)].reverse().find((m) => m.role === 'user');
      return { newest, idle: s.run.status === 'idle' || s.run.status === 'error', question };
    },
    (a, b) => a.newest === b.newest && a.idle === b.idle && a.question === b.question,
  );
  if (options === false) return null;
  const rating = ctx?.ratingFor(message);
  const retry = options.retry ?? true;
  const question = state.question ? messageText(state.question) : '';
  const now = ctx?.now ?? new Date();
  const when = options.timestamp === false ? '' : labels.timeAgo(new Date(message.createdAt), now);
  const hover = options.visibility === 'hover' && !state.newest;

  return (
    <Stack
      direction="row"
      spacing={1.25}
      className={hover ? 'acu-turn-actions' : undefined}
      sx={{ alignItems: 'center', ml: -0.5 }}
    >
      <Stack direction="row" sx={{ alignItems: 'center' }}>
        {options.onFeedback && ctx ? (
          <>
            <TurnActionButton label={labels.feedbackGood} pressed={rating === 'good'} onClick={() => ctx.rate(message, 'good')}>
              <ThumbsUpIcon weight={rating === 'good' ? 'fill' : 'regular'} />
            </TurnActionButton>
            <TurnActionButton label={labels.feedbackBad} pressed={rating === 'bad'} onClick={() => ctx.rate(message, 'bad')}>
              <ThumbsDownIcon weight={rating === 'bad' ? 'fill' : 'regular'} />
            </TurnActionButton>
          </>
        ) : null}
        {options.copy !== false ? <CopyAction message={message} /> : null}
        {retry && state.newest && state.idle && (typeof retry === 'function' || question) ? (
          <TurnActionButton
            label={labels.askAgain}
            onClick={() => (typeof retry === 'function' ? retry(message) : void send(question).catch(() => undefined))}
          >
            <ArrowClockwiseIcon />
          </TurnActionButton>
        ) : null}
        {options.extra?.(message)}
      </Stack>
      {when ? (
        <Typography
          variant="caption"
          component="span"
          sx={(t: AtomsTheme) => ({ display: 'inline-flex', gap: 1.25, ...mode(t, { color: text.default.subtle }) })}
        >
          <span aria-hidden>•</span>
          <Box component="time" dateTime={message.createdAt}>
            {when}
          </Box>
        </Typography>
      ) : null}
    </Stack>
  );
}
