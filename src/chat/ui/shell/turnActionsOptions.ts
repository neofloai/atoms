import type { ReactNode } from 'react';
import type { Attachment } from '../../core/protocol/types';
import type { ChatMessage } from '../../core/store/types';
import type { ChatLabels } from '../../react/labels';
import { defaultFeedbackForm } from '../feedback/form';
import type { FeedbackAnswer, FeedbackForm } from '../feedback/types';

/** What `onFeedback` receives. */
export interface TurnFeedback {
  rating: 'good' | 'bad';
  messageId: string;
  conversationId: string | null;
  /** The run that wrote the answer, when the backend sent one. */
  runId?: string;
  /**
   * The dialog's answers by field id: an option id or the text, or option ids for checkboxes.
   * Unanswered fields are absent, and so is this when nothing was answered.
   */
  answers?: Record<string, FeedbackAnswer>;
  /** A files field without `upload`: the files picked. Absent when there are none. */
  files?: File[];
  /** A files field with `upload`: the uploaded files. Absent when there are none. */
  attachments?: Attachment[];
  /** The answer to a field with id `issueType`, which the default thumbs-down form asks: an issue type's `id`. */
  issueType?: string;
  /** The answer to a field with id `details`, which the default thumbs-down form asks. */
  details?: string;
}

/** What each thumb asks before it sends. */
export interface FeedbackForms {
  /** Thumbs up. @default false: it sends at once */
  good?: FeedbackForm | false;
  /** Thumbs down. @default an issue type (with `feedbackIssueTypes`), then details */
  bad?: FeedbackForm | false;
}

/** The row under each answer, and what each of its buttons does. */
export interface TurnActionsOptions {
  /**
   * Thumbs up and thumbs down, shown when this is set: the chat standard has no feedback
   * endpoint, so the feedback goes wherever you send it. Each thumb sends at once or asks first,
   * as `feedbackForms` says. The chat thanks the user when the promise resolves, and remembers
   * the rating on the device. Give `ratingOf` too, so it shows on the person's other devices.
   */
  onFeedback?: (feedback: TurnFeedback) => void | Promise<void>;
  /**
   * The rating your backend saved for an answer, so a reopened chat fills the thumb the person chose,
   * on any device. Usually read off `message.ext`, where a product's own fields arrive. A thumb
   * pressed since the chat opened wins over it; `undefined` falls back to what the device remembers.
   * It runs while rendering, so look the rating up rather than fetch it. Needs `onFeedback`.
   */
  ratingOf?: (message: ChatMessage) => TurnFeedback['rating'] | undefined;
  /**
   * The choices for "issue type" in the default thumbs-down dialog. Without any, it asks for
   * details only. Not used once `feedbackForms.bad` is set.
   */
  feedbackIssueTypes?: { id: string; label: string }[];
  /**
   * What each thumb asks before it sends: a form in a dialog, or `false` to send at once. Left out,
   * thumbs up sends at once and thumbs down asks for an issue type and details. A dialog waits for
   * `onFeedback`: it closes and thanks the user when it resolves, and keeps the answers when it fails.
   */
  feedbackForms?: FeedbackForms;
  /** Copy the answer as text. @default true */
  copy?: boolean;
  /**
   * Ask again, under the newest answer. By default it asks the answer's question again, as a new turn
   * (the standard has no way to replace an answer). A function does your own thing instead;
   * `false` hides it.
   * @default true
   */
  retry?: boolean | ((message: ChatMessage) => void);
  /** When the answer was given, "40 mins ago". @default true */
  timestamp?: boolean;
  /** Your own buttons, after the built-in ones. `TurnActionButton` matches them. */
  extra?: (message: ChatMessage) => ReactNode;
  /** `always`, or `hover`: only while the pointer is over the answer, and always on the newest. @default 'always' */
  visibility?: 'always' | 'hover';
}

/** The form a thumb opens, or `false` when it sends at once. */
export function formFor(
  options: TurnActionsOptions | false,
  rating: TurnFeedback['rating'],
  labels: ChatLabels,
): FeedbackForm | false {
  const configured = options ? options.feedbackForms?.[rating] : undefined;
  if (configured === false) return false;
  if (configured) {
    return { ...configured, title: configured.title ?? (rating === 'good' ? labels.feedbackGoodDialogTitle : labels.feedbackDialogTitle) };
  }
  return rating === 'good' ? false : defaultFeedbackForm((options && options.feedbackIssueTypes) || [], labels);
}

/** The keys a 4.6 handler reads, from the default form's field ids. */
export function legacyAnswers(answers: Record<string, FeedbackAnswer>): Pick<TurnFeedback, 'issueType' | 'details'> {
  const { issueType, details } = answers;
  return {
    ...(typeof issueType === 'string' ? { issueType } : {}),
    ...(typeof details === 'string' ? { details } : {}),
  };
}
