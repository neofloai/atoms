import { Plugin } from 'vite';
import { M as MountReviewOptions } from '../schema-DZ-pKB1T.mjs';

/** What `atomsReview()` takes. All optional. */
interface AtomsReviewOptions {
    /**
     * Force review mode on or off, whatever the mode and environment say.
     * Leave it out: `ATOMS_REVIEW=on` or `--mode review` turns it on.
     */
    enabled?: boolean;
    /** The app's name on the report. Defaults to `name` in `package.json`. */
    name?: string;
    /** Hosts review mode may run on; elsewhere it stays dormant. See `MountReviewOptions.hosts`. */
    hosts?: string[];
}
/** Whether the environment asks for a review build. */
declare function isReviewRequested(mode: string, env?: Record<string, string | undefined>): boolean;
/** What the report and storage know about the app: its name, version and commit. */
declare function describeProject(root: string, options?: AtomsReviewOptions): MountReviewOptions['project'];
/** Review mode for a Vite app: in review builds only, and proven absent from every other. */
declare function atomsReview(options?: AtomsReviewOptions): Plugin;

export { type AtomsReviewOptions, atomsReview, describeProject, isReviewRequested };
