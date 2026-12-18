/**
 * `@neofloai/atoms/review` — review mode: a client draws on the running
 * app, writes what they would change, and exports a PDF report and a
 * handoff for Claude Code. Everything stays in their browser until then.
 *
 * Never imported by app code. The Vite plugin (`@neofloai/atoms/review/vite`)
 * injects `mountReview` into review builds only, so a production build has
 * none of it:
 *
 * ```ts
 * // vite.config.ts
 * import { atomsReview } from '@neofloai/atoms/review/vite';
 * export default defineConfig({ plugins: [react(), atomsReview()] });
 * ```
 *
 * Its own subpath, never the root barrel: the screenshot library it loads
 * belongs in review builds and nowhere else.
 */
export { mountReview, isAllowedHost } from './ui/mount';
export { REVIEW_FORMAT, REVIEW_FORMAT_VERSION, REVIEW_HOST_TAG } from './core/schema';
export type {
  Anchor,
  Box,
  ComponentRef,
  FeedbackType,
  ItemContext,
  ItemScope,
  MountReviewOptions,
  PageRef,
  Point,
  Priority,
  ReviewDocument,
  ReviewItem,
  ReviewProject,
  Reviewer,
  ScreenshotRef,
  Shape,
  ShapeKind,
  ShapeMark,
} from './core/schema';
