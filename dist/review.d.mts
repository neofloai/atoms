import { M as MountReviewOptions } from './schema-DZ-pKB1T.mjs';
export { A as Anchor, B as Box, C as ComponentRef, F as FeedbackType, I as ItemContext, a as ItemScope, P as PageRef, b as Point, c as Priority, R as REVIEW_FORMAT, d as REVIEW_FORMAT_VERSION, e as REVIEW_HOST_TAG, f as ReviewDocument, g as ReviewItem, h as ReviewProject, i as Reviewer, S as ScreenshotRef, j as Shape, k as ShapeKind, l as ShapeMark } from './schema-DZ-pKB1T.mjs';

declare global {
    interface Window {
        __atomsReview?: {
            unmount: () => void;
        };
    }
}
/** Whether `hostname` matches one of the patterns. */
declare function isAllowedHost(hostname: string, hosts: readonly string[]): boolean;
/**
 * Starts review mode on this page and returns the function that removes
 * it. Called once, by the script the Vite plugin injects into a review
 * build; a second call returns the first one's `unmount`.
 *
 * Everything review mode draws lives in a shadow root on
 * `<atoms-review-root>`, a child of `<html>`: the app's CSS cannot reach
 * it, it writes nothing onto the app's elements, and the screenshot leaves
 * it out.
 */
declare function mountReview({ project, hosts }: MountReviewOptions): () => void;

export { MountReviewOptions, isAllowedHost, mountReview };
