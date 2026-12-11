import type { ReactNode } from 'react';
import type { Attachment } from '../../core/protocol/types';
import type { FileRules } from '../../core/runtime/files';
import type { UploadOptions } from '../../core/runtime/runtime';

/** One choice in a `radio`, `select` or `checkboxes` field. */
export interface FeedbackOption {
  id: string;
  label: string;
}

interface FeedbackFieldBase {
  /** Names the answer in `onFeedback`'s `answers`. Unique within the form. */
  id: string;
  /** The question over the field. */
  label: string;
  /** Submit stays disabled until the field has an answer. @default false */
  required?: boolean;
}

/** A question with set answers. */
export interface FeedbackChoiceField extends FeedbackFieldBase {
  /** `radio`: one choice, all in view. `select`: one choice, in a dropdown. `checkboxes`: any number. */
  type: 'radio' | 'select' | 'checkboxes';
  options: FeedbackOption[];
}

/** A question answered in the person's own words. */
export interface FeedbackTextField extends FeedbackFieldBase {
  type: 'text';
  placeholder?: string;
  /** A text area. `false` makes it a single line. @default true */
  multiline?: boolean;
  /** Shows a counter and stops input at the limit. */
  maxLength?: number;
}

/** Files attached to the feedback, under the app's rules. */
export interface FeedbackFilesField extends Omit<FeedbackFieldBase, 'label'>, FileRules {
  type: 'files';
  /** The attach button's text. @default labels.attach ("Attach files") */
  label?: string;
  /** The most files at once. @default 5 */
  maxFiles?: number;
  /** How a person can add a file. @default { picker: true, drop: true, paste: true } */
  inputs?: { picker?: boolean; drop?: boolean; paste?: boolean };
  /**
   * Upload each file as soon as it is added. Its card shows progress, × cancels it through
   * `signal`, and `onFeedback` gets `attachments`. Left out, `onFeedback` gets the picked `files`.
   */
  upload?: (file: File, options: UploadOptions) => Promise<Attachment>;
  /**
   * Called for a file that uploaded but won't be sent: removed with ×, or left when the dialog
   * closes without sending. Use it to delete the stored copy. Only used with `upload`.
   */
  discard?: (attachment: Attachment) => void;
}

export type FeedbackField = FeedbackChoiceField | FeedbackTextField | FeedbackFilesField;

/** What a feedback dialog asks. */
export interface FeedbackForm {
  /** @default labels.feedbackDialogTitle on thumbs down, labels.feedbackGoodDialogTitle on thumbs up */
  title?: string;
  /** The line under the fields. @default labels.feedbackHint. An empty string hides it. */
  hint?: string;
  /** @default labels.submit */
  submitLabel?: string;
  /** The fields, in the order they show. A form takes one `files` field; any after the first are left out. */
  fields: FeedbackField[];
}

/** An answer: an option id or the text, or option ids for `checkboxes`. */
export type FeedbackAnswer = string | string[];

/** What a feedback dialog sends. */
export interface FeedbackValues {
  /** By field id. Unanswered fields are absent; text is trimmed, and empty text counts as unanswered. */
  answers: Record<string, FeedbackAnswer>;
  /** A files field without `upload`: the files picked. Absent when there are none. */
  files?: File[];
  /** A files field with `upload`: the uploaded files. Absent when there are none. */
  attachments?: Attachment[];
}

export interface FeedbackDialogProps {
  open: boolean;
  form: FeedbackForm;
  /**
   * Called with the answers on Submit. While it runs, the dialog waits with Submit loading.
   * Resolve and the dialog calls `onClose`; reject and it stays open with its answers, its files
   * and an error line, so the person can submit again.
   */
  onSubmit: (values: FeedbackValues) => void | Promise<void>;
  /** Cancel, × in the title, Escape or the backdrop, and after a successful `onSubmit`. */
  onClose: () => void;
  /** The icon by the title. @default ThumbsDownIcon */
  icon?: ReactNode;
}
