/**
 * The words review mode uses, in one place: the screen, the PDF report
 * and `REVIEW.md` all read them from here, so a type is called the same
 * thing wherever a client or a developer meets it.
 *
 * Written for the client, not for the developer: "Add" rather than
 * "Missing feature", "Keep" rather than "Praise".
 */
import type { FeedbackType, Priority, ShapeKind } from './schema';

/**
 * The colour role an item's type or priority is shown in: one of the
 * semantic roles `Tag` takes, so the screen and the report agree.
 */
export type ReviewRole = 'primary' | 'purple' | 'error' | 'information' | 'warning' | 'success' | 'secondary';

/** One feedback type, as the composer offers it. */
export interface FeedbackTypeInfo {
  id: FeedbackType;
  label: string;
  /** One line under the chip, saying when to pick it. */
  hint: string;
  /** The textarea's placeholder while this type is picked. */
  placeholder: string;
  /** Whether a priority is asked for. Questions and Keeps are not ranked. */
  isRanked: boolean;
  role: ReviewRole;
}

/** Every feedback type, in the order the composer shows them. Keys 1 to 6 follow this order. */
export const FEEDBACK_TYPES: readonly FeedbackTypeInfo[] = [
  {
    id: 'change',
    role: 'primary',
    label: 'Change',
    hint: 'Something here should be different',
    placeholder: 'What should be different, and why?',
    isRanked: true,
  },
  {
    id: 'add',
    role: 'purple',
    label: 'Add',
    hint: 'Something is missing',
    placeholder: 'What did you expect to find here?',
    isRanked: true,
  },
  {
    id: 'bug',
    role: 'error',
    label: 'Bug',
    hint: 'Something is broken or wrong',
    placeholder: 'What happened, and what did you expect?',
    isRanked: true,
  },
  {
    id: 'wording',
    role: 'information',
    label: 'Wording',
    hint: 'Labels, text or terms',
    placeholder: 'Anything to add about the wording? (optional)',
    isRanked: true,
  },
  {
    id: 'question',
    role: 'warning',
    label: 'Question',
    hint: 'Something is unclear',
    placeholder: 'What would you like to know?',
    isRanked: false,
  },
  {
    id: 'keep',
    role: 'success',
    label: 'Keep',
    hint: 'This works well, leave it as it is',
    placeholder: 'What do you like about it?',
    isRanked: false,
  },
];

/** One priority, as the composer offers it. */
export interface PriorityInfo {
  id: Priority;
  label: string;
  role: ReviewRole;
}

/** Every priority, most important first. */
export const PRIORITIES: readonly PriorityInfo[] = [
  { id: 'must', label: 'Must have', role: 'error' },
  { id: 'should', label: 'Should have', role: 'warning' },
  { id: 'could', label: 'Nice to have', role: 'secondary' },
];

/** The priority a new item starts at. */
export const DEFAULT_PRIORITY: Priority = 'should';

/** The type a new item starts at. */
export const DEFAULT_TYPE: FeedbackType = 'change';

/** What each shape is called in exports. */
export const SHAPE_LABELS: Record<ShapeKind, string> = {
  rect: 'Rectangle',
  ellipse: 'Circle',
  arrow: 'Arrow',
  pin: 'Pin',
  pen: 'Drawing',
};

/** The label of a feedback type. */
export function typeLabel(type: FeedbackType): string {
  return FEEDBACK_TYPES.find((entry) => entry.id === type)?.label ?? type;
}

/** The label of a priority. */
export function priorityLabel(priority: Priority): string {
  return PRIORITIES.find((entry) => entry.id === priority)?.label ?? priority;
}

/** Whether a type carries a priority. */
export function isRanked(type: FeedbackType): boolean {
  return FEEDBACK_TYPES.find((entry) => entry.id === type)?.isRanked ?? true;
}

/** The colour role of a feedback type. */
export function typeRole(type: FeedbackType): ReviewRole {
  return FEEDBACK_TYPES.find((entry) => entry.id === type)?.role ?? 'secondary';
}

/** The colour role of a priority. */
export function priorityRole(priority: Priority): ReviewRole {
  return PRIORITIES.find((entry) => entry.id === priority)?.role ?? 'secondary';
}
