/**
 * The review's data: what a reviewer draws and writes, as it is stored in
 * the browser and as `review.json` carries it out.
 *
 * Every coordinate is in CSS pixels. A shape is stored relative to the
 * element it was drawn on (its anchor), so it follows that element when
 * the page scrolls, resizes or reflows; the screenshot keeps its own copy
 * of the shapes in the picture's coordinates, because the picture never
 * moves.
 *
 * `REVIEW_FORMAT_VERSION` is bumped on any change a reader of
 * `review.json` would trip over.
 */

/** The value of `format` in every `review.json`. */
export const REVIEW_FORMAT = 'atoms-review';

/** The `review.json` schema version. */
export const REVIEW_FORMAT_VERSION = 1;

/**
 * The custom element review mode mounts its UI in. It doubles as the
 * marker the Vite plugin looks for: a production bundle that contains
 * this string contains review code, and the build fails.
 */
export const REVIEW_HOST_TAG = 'atoms-review-root';

/** A tool on the review toolbar. */
export type ReviewTool = 'browse' | 'rect' | 'ellipse' | 'arrow' | 'pin' | 'pen' | 'note';

/** A drawable shape. */
export type ShapeKind = 'rect' | 'ellipse' | 'arrow' | 'pin' | 'pen';

/** What kind of feedback an item is. */
export type FeedbackType = 'change' | 'add' | 'bug' | 'wording' | 'question' | 'keep';

/** How much an item matters to the reviewer. */
export type Priority = 'must' | 'should' | 'could';

/**
 * What an item is about: something drawn on the page (`element`), the
 * page as a whole, or the whole app.
 */
export type ItemScope = 'element' | 'page' | 'app';

/** A point in CSS pixels. */
export interface Point {
  x: number;
  y: number;
}

/** A box in CSS pixels. */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** A named component on the way up from an element, with the string props its caller wrote. */
export interface ComponentRef {
  name: string;
  props?: Record<string, string>;
}

/**
 * How an element is found again. `selector` is tried first; `tag` and
 * `text` confirm the match, and `components` plus `text` find the element
 * when the selector has stopped matching.
 */
export interface Anchor {
  selector: string;
  tag: string;
  /** The element's visible text, trimmed and shortened. */
  text?: string;
  /** `aria-label`, `title`, `placeholder` or `alt`: the element's name when it has no text. */
  label?: string;
  role?: string;
  /** `data-testid`, when the element carries one. */
  testId?: string;
  /** Named components from the element up, innermost first. */
  components: ComponentRef[];
  /** The element's box in the viewport when the shape was drawn. */
  box: Box;
}

/**
 * A shape, its points relative to its anchor's top-left corner.
 *
 * `rect` and `ellipse` hold two corners, `arrow` its tail then its head,
 * `pin` one point, and `pen` the stroke's points.
 */
export interface Shape {
  kind: ShapeKind;
  points: Point[];
  /** The element the shape is about: the one it outlines, or the one an arrow points at. */
  anchor: Anchor;
  /** For an arrow: the element its tail starts on ("move this", before "there"). */
  from?: Anchor;
}

/** A shape as drawn on the screenshot, in the picture's CSS pixels. */
export interface ShapeMark {
  kind: ShapeKind;
  points: Point[];
}

/** The page an item was made on. */
export interface PageRef {
  /** `pathname + search`, without the origin. */
  path: string;
  title: string;
}

/** The viewport picture taken when a shape was drawn. The image itself is stored apart, by `id`. */
export interface ScreenshotRef {
  id: string;
  /** Size in CSS pixels. The image is larger by the device pixel ratio. */
  width: number;
  height: number;
  marks: ShapeMark[];
}

/** Where and how the item was made. */
export interface ItemContext {
  viewport: { width: number; height: number };
  colorMode: 'light' | 'dark';
  userAgent: string;
}

/** One piece of feedback. */
export interface ReviewItem {
  id: string;
  /** The number the reviewer sees on the marker. Stable once given. */
  number: number;
  scope: ItemScope;
  type: FeedbackType;
  /** Absent for `question` and `keep`, which are not ranked. */
  priority?: Priority;
  comment: string;
  /** For `wording`: the text on the page now, and the text the reviewer wants. */
  wording?: { current: string; suggested: string };
  page: PageRef;
  shapes: Shape[];
  screenshot?: ScreenshotRef;
  context: ItemContext;
  createdAt: string;
  updatedAt: string;
}

/** Who is reviewing. */
export interface Reviewer {
  name: string;
  company?: string;
}

/** The demo being reviewed, as the Vite plugin describes it. */
export interface ReviewProject {
  /** Scopes storage, so two demos on one origin keep separate reviews. */
  id: string;
  name: string;
  version?: string;
  commit?: string;
  builtAt?: string;
}

/** What `mountReview` takes. The Vite plugin fills it in from `package.json` and git. */
export interface MountReviewOptions {
  /** The app under review. `id` scopes this browser's storage; it defaults to the name. */
  project: Omit<ReviewProject, 'id'> & { id?: string };
  /**
   * Hosts review mode may run on, `*` matching any run of characters:
   * `['*.vercel.app', 'demo.neoflo.ai']`. Anywhere else it stays dormant.
   * A second guard for a review build deployed by mistake; the first is
   * that a production build has no review code at all.
   */
  hosts?: readonly string[];
}

/** What is stored once per project besides the items. */
export interface ReviewMeta {
  reviewer?: Reviewer;
  title?: string;
  summary?: string;
  startedAt: string;
  /** When the items last changed. */
  changedAt?: string;
  /** When they were last exported; a later `changedAt` means unsaved work. */
  exportedAt?: string;
  nextNumber: number;
}

/** `review.json`: the whole review, as exported. */
export interface ReviewDocument {
  format: typeof REVIEW_FORMAT;
  version: typeof REVIEW_FORMAT_VERSION;
  project: ReviewProject & { url: string };
  review: {
    title: string;
    reviewer: Reviewer;
    summary?: string;
    startedAt: string;
    exportedAt: string;
  };
  /** Every page that has an item, in the order they were first reviewed. */
  pages: PageRef[];
  /** Items with their screenshot's file name in place of its id. */
  items: (Omit<ReviewItem, 'screenshot'> & { screenshot?: Omit<ScreenshotRef, 'id'> & { file: string } })[];
}

/** A short random id. Not a UUID: it only has to be unique within one browser's review. */
export function newId(): string {
  return `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}
