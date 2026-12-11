import type { Attachment } from '../../core/protocol/types';
import type { ChatLabels } from '../../react/labels';
import type { FeedbackAnswer, FeedbackField, FeedbackFilesField, FeedbackForm, FeedbackOption, FeedbackValues } from './types';

/** How many files a files field takes when it sets no `maxFiles`. */
export const FEEDBACK_MAX_FILES = 5;

/** A file in the dialog's list. */
export interface FeedbackFileEntry {
  id: string;
  file: File;
  /** `ready` once uploaded, or at once without `upload`. */
  status: 'uploading' | 'ready' | 'error';
  progress: number;
  error?: string;
  attachment?: Attachment;
}

/** The form thumbs down shows when the app gives none: an issue type when there are any, then details. */
export function defaultFeedbackForm(issueTypes: readonly FeedbackOption[], labels: ChatLabels): FeedbackForm {
  const fields: FeedbackField[] = [];
  if (issueTypes.length) {
    fields.push({ type: 'select', id: 'issueType', label: labels.feedbackIssueLabel, options: [...issueTypes] });
  }
  fields.push({ type: 'text', id: 'details', label: labels.feedbackDetailsLabel });
  return { fields };
}

function takesFiles(field: FeedbackFilesField): boolean {
  const { picker, drop, paste } = field.inputs ?? {};
  return picker !== false || drop !== false || paste !== false;
}

/** The fields the dialog shows: one files field at most, and none whose inputs are all off. */
export function shownFields(form: FeedbackForm): FeedbackField[] {
  let seenFiles = false;
  return form.fields.filter((field) => {
    if (field.type !== 'files') return true;
    if (seenFiles) return false;
    seenFiles = true;
    return takesFiles(field);
  });
}

/** The form's files field, when it shows one. */
export function filesFieldOf(form: FeedbackForm): FeedbackFilesField | undefined {
  return shownFields(form).find((f): f is FeedbackFilesField => f.type === 'files');
}

function answered(answer: FeedbackAnswer | undefined): boolean {
  return Array.isArray(answer) ? answer.length > 0 : typeof answer === 'string' && answer.trim() !== '';
}

/** Whether Submit can go: every required field answered, and no upload running or failed. */
export function canSubmit(form: FeedbackForm, answers: Record<string, FeedbackAnswer>, files: readonly FeedbackFileEntry[]): boolean {
  return shownFields(form).every((field) => {
    if (field.type === 'files') return files.every((f) => f.status === 'ready') && (!field.required || files.length > 0);
    return !field.required || answered(answers[field.id]);
  });
}

/** What the dialog sends: answers by field id, trimmed and without the empty ones, and the files. */
export function feedbackValues(
  form: FeedbackForm,
  answers: Record<string, FeedbackAnswer>,
  files: readonly FeedbackFileEntry[],
): FeedbackValues {
  const out: Record<string, FeedbackAnswer> = {};
  let filesField: FeedbackFilesField | undefined;
  for (const field of shownFields(form)) {
    const answer = answers[field.id];
    if (field.type === 'files') filesField = field;
    else if (field.type === 'checkboxes') {
      const ids = field.options.map((o) => o.id).filter((id) => Array.isArray(answer) && answer.includes(id));
      if (ids.length) out[field.id] = ids;
    } else if (typeof answer === 'string' && answer.trim()) {
      out[field.id] = field.type === 'text' ? answer.trim() : answer;
    }
  }
  const values: FeedbackValues = { answers: out };
  if (filesField && files.length) {
    if (filesField.upload) {
      const attachments = files.flatMap((f) => (f.attachment ? [f.attachment] : []));
      if (attachments.length) values.attachments = attachments;
    } else {
      values.files = files.map((f) => f.file);
    }
  }
  return values;
}
