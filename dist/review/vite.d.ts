import { Plugin } from 'vite';

/** The demo being reviewed, as the Vite plugin describes it. */
interface ReviewProject {
    /** Scopes storage, so two demos on one origin keep separate reviews. */
    id: string;
    name: string;
    version?: string;
    commit?: string;
    builtAt?: string;
}
/** What `mountReview` takes. The Vite plugin fills it in from `package.json` and git. */
interface MountReviewOptions {
    /** The app under review. `id` scopes this browser's storage; it defaults to the name. */
    project: Omit<ReviewProject, 'id'> & {
        id?: string;
    };
    /**
     * Hosts review mode may run on, `*` matching any run of characters:
     * `['*.vercel.app', 'demo.neoflo.ai']`. Anywhere else it stays dormant.
     * A second guard for a review build deployed by mistake; the first is
     * that a production build has no review code at all.
     */
    hosts?: readonly string[];
}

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
