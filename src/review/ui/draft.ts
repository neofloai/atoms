/**
 * The item being written: what the composer edits before Save turns it
 * into a `ReviewItem`, or what it edits when an existing item is reopened.
 *
 * A draft keeps the live elements its shapes were drawn on, so shapes it
 * already has can be placed on a new screenshot when another is added.
 */
import { anchorFor, boxOf, elementForShape, pageElementAt, resolveAnchor, toAnchorSpace, toViewport, wordingOf } from '../core/anchor';
import { currentPage } from '../core/route';
import { simplify } from '../core/shapes';
import { DEFAULT_PRIORITY, DEFAULT_TYPE, isRanked } from '../core/vocabulary';

import type { ItemDraft } from '../core/session';
import type { FeedbackType, ItemScope, PageRef, Point, Priority, ReviewItem, ScreenshotRef, Shape, ShapeKind, ShapeMark } from '../core/schema';

/** A shape and the element it is on, when that element is on the page. */
export interface DraftShape {
  shape: Shape;
  element: Element | null;
}

/** What the composer is editing. */
export interface Draft {
  /** Set when an existing item was reopened. */
  editingId?: string;
  number?: number;
  scope: ItemScope;
  shapes: DraftShape[];
  type: FeedbackType;
  priority: Priority;
  comment: string;
  wording?: { current: string; suggested: string };
  isScreenshotOn: boolean;
  /** The latest screenshot, once taken. */
  shot?: ScreenshotRef;
  page: PageRef;
}

/** A shape drawn just now, in viewport points, anchored to the element it is about. */
export function drawnShape(kind: ShapeKind, viewportPoints: readonly Point[]): DraftShape {
  const points = kind === 'pen' ? simplify(viewportPoints) : [...viewportPoints];
  const element = elementForShape(kind, points) ?? document.body;
  const anchor = anchorFor(element);
  const shape: Shape = { kind, points: toAnchorSpace(points, anchor.box), anchor };
  if (kind === 'arrow') {
    const tail = pageElementAt(points[0].x, points[0].y);
    if (tail && tail !== element) shape.from = anchorFor(tail);
  }
  return { shape, element };
}

/** Where a draft's shapes are on screen now. Shapes whose element is gone are left out. */
export function marksNow(shapes: readonly DraftShape[]): ShapeMark[] {
  const marks: ShapeMark[] = [];
  for (const { shape, element } of shapes) {
    if (!element?.isConnected) continue;
    marks.push({ kind: shape.kind, points: toViewport(shape.points, shape.anchor.box, boxOf(element)) });
  }
  return marks;
}

/** A fresh draft. */
export function newDraft(scope: ItemScope, shapes: DraftShape[] = []): Draft {
  return { scope, shapes, type: DEFAULT_TYPE, priority: DEFAULT_PRIORITY, comment: '', isScreenshotOn: true, page: currentPage() };
}

/** Adds a shape; a Wording draft picks up the text under the first one. */
export function withShape(draft: Draft, added: DraftShape): Draft {
  return { ...draft, shapes: [...draft.shapes, added] };
}

/** Changes the type, filling in the text under the shape the first time Wording is picked. */
export function withType(draft: Draft, type: FeedbackType): Draft {
  if (type !== 'wording' || draft.wording) return { ...draft, type };
  const element = draft.shapes[0]?.element;
  return { ...draft, type, wording: { current: element ? wordingOf(element) : '', suggested: '' } };
}

/** Reopens a saved item for editing. */
export function draftFromItem(item: ReviewItem): Draft {
  return {
    editingId: item.id,
    number: item.number,
    scope: item.scope,
    shapes: item.shapes.map((shape) => ({ shape, element: resolveAnchor(shape.anchor) })),
    type: item.type,
    priority: item.priority ?? DEFAULT_PRIORITY,
    comment: item.comment,
    wording: item.wording,
    isScreenshotOn: !!item.screenshot,
    shot: item.screenshot,
    page: item.page,
  };
}

/** Whether Save has something to save. */
export function canSave(draft: Draft): boolean {
  if (draft.type === 'wording' && draft.wording?.suggested.trim()) return true;
  return draft.comment.trim().length > 0 || (draft.scope === 'element' && draft.type === 'keep');
}

/** The draft as an item, without the screenshot (the caller decides on that). */
export function itemFromDraft(draft: Draft): Omit<ItemDraft, 'screenshot'> {
  const item: Omit<ItemDraft, 'screenshot'> = {
    scope: draft.scope,
    type: draft.type,
    comment: draft.comment.trim(),
    page: draft.page,
    shapes: draft.scope === 'element' ? draft.shapes.map((s) => s.shape) : [],
    context: {
      viewport: { width: window.innerWidth, height: window.innerHeight },
      colorMode: document.documentElement.hasAttribute('data-dark') ? 'dark' : 'light',
      userAgent: navigator.userAgent,
    },
  };
  if (isRanked(draft.type)) item.priority = draft.priority;
  if (draft.type === 'wording' && draft.wording) item.wording = { current: draft.wording.current.trim(), suggested: draft.wording.suggested.trim() };
  return item;
}
