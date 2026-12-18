/**
 * The toolbar's tools and the composer's type icons, with their keys.
 */
import {
  ArrowUpRightIcon,
  BugIcon,
  CircleIcon,
  CursorIcon,
  HeartIcon,
  MapPinIcon,
  NoteIcon,
  PencilSimpleIcon,
  PlusCircleIcon,
  QuestionIcon,
  ScribbleIcon,
  SquareIcon,
  TextTIcon,
} from '@/src/icons/glyphs';

import type { Icon } from '@/src/icons/glyphs';
import type { FeedbackType, ReviewTool, ShapeKind } from '../core/schema';

/** A tool on the toolbar. */
export interface ToolInfo {
  id: ReviewTool;
  label: string;
  /** The key that picks it, shown in its tooltip. */
  key: string;
  icon: Icon;
}

/** The tools, in toolbar order. */
export const TOOLS: readonly ToolInfo[] = [
  { id: 'browse', label: 'Browse the app', key: 'V', icon: CursorIcon },
  { id: 'rect', label: 'Rectangle', key: 'R', icon: SquareIcon },
  { id: 'ellipse', label: 'Circle', key: 'O', icon: CircleIcon },
  { id: 'arrow', label: 'Arrow', key: 'A', icon: ArrowUpRightIcon },
  { id: 'pen', label: 'Pen', key: 'D', icon: ScribbleIcon },
  { id: 'pin', label: 'Pin', key: 'P', icon: MapPinIcon },
  { id: 'note', label: 'Note on the page', key: 'N', icon: NoteIcon },
];

/** The tool a reviewer starts with: drawing straight away. */
export const FIRST_TOOL: ReviewTool = 'rect';

/** Whether a tool draws on the page (and so takes the pointer from it). */
export function isDrawingTool(tool: ReviewTool): tool is ShapeKind {
  return tool !== 'browse' && tool !== 'note';
}

/** The icon of each feedback type. */
export const TYPE_ICONS: Record<FeedbackType, Icon> = {
  change: PencilSimpleIcon,
  add: PlusCircleIcon,
  bug: BugIcon,
  wording: TextTIcon,
  question: QuestionIcon,
  keep: HeartIcon,
};
