import type { StructureRecipe, StructureRule } from './structure';

/**
 * Client review in an Atoms app template: the rules, recipes and commands
 * both templates share. Rendered into each template's AGENTS.md by
 * `npm run generate`, through `./structure.ts` and `./prototypeStructure.ts`.
 *
 * Review mode is wired by `atomsReview()` in the template's `vite.config.ts`.
 * A review build (`npm run build:review`) carries it; every other build
 * carries none of it and fails if it does.
 */

/** What keeps review mode out of production, for the "Client review" rule group. */
export const REVIEW_RULES: readonly StructureRule[] = [
  {
    rule: 'Review mode reaches the app only through `atomsReview()` in `vite.config.ts`. Never import `@neofloai/atoms/review` from `src/`.',
    why: 'The plugin adds review mode to review builds only, and fails any other build that contains it. An import in `src/` would put it in every build, production included.',
    enforcedBy: 'oxlint',
  },
  {
    rule: 'Deploy a review build only where a client reviews it: a demo URL or a preview deployment. Production is built with `npm run build`.',
    why: 'The build decides, not the running app. A production build has no review code at all; a review build on a production URL would show real users the Review button.',
    enforcedBy: 'review',
  },
];

/** Sending a demo for review, and acting on what comes back. */
export const REVIEW_RECIPES: readonly StructureRecipe[] = [
  {
    task: 'Get feedback from a client',
    steps: [
      'Build with `npm run build:review` and deploy it to a demo URL. On Vercel or Netlify, set `ATOMS_REVIEW=on` for Preview deployments only, so every preview is a review link and production never is.',
      'Send the link. The client clicks Review (bottom right, or Shift+R), draws round what they mean, writes what they want and saves. Their notes stay in their browser until they export.',
      'They export a PDF report for their own team and a `.zip` for you. `?review=off` on the URL hides the Review button for a screen-share.',
    ],
  },
  {
    task: 'Work through a review export',
    steps: [
      'Unzip the export at the project root, outside `src/`: it is input, not code. Its `REVIEW.md` lists every item with its page, its element and its screenshot, and says how to work through them.',
      'Work one item at a time, Must have first. Find each element from its route, its component names and the text in quotes; the selector is a hint, not something to search for. Open the item\'s screenshot to see what was drawn.',
      'A Wording item changes that text and nothing else. A Question is answered under the item, not in code. Never change anything listed under Keep. If an item cannot be found or contradicts another, list it and stop.',
      'Tick each item\'s box as it is done. Then run `npm run check` and `npm run build`, and deploy a new review build so the client can check the changes.',
    ],
  },
];

/** The review scripts, for each template's command table. */
export const REVIEW_COMMANDS: readonly { command: string; does: string }[] = [
  { command: 'npm run dev:review', does: 'Dev server with review mode on, to try it before sending a demo.' },
  { command: 'npm run build:review', does: 'Review build into `dist/`: the app plus review mode. For a demo URL, never production.' },
];

/** What `search_docs` answers a question about client review with. */
export interface ReviewGuide {
  /** Curated, so a search for a word the text happens to use does not return it. */
  keywords: readonly string[];
  summary: string;
  /** The answer, inline: there is no tool of its own to call next. */
  details: string;
}

export const REVIEW_GUIDE: ReviewGuide = {
  keywords: [
    'client review',
    'review mode',
    'feedback',
    'client feedback',
    'demo feedback',
    'annotate',
    'annotation',
    'markup',
    'draw on page',
    'review export',
    'REVIEW.md',
    'atomsReview',
  ],
  summary: 'A client draws on a demo build and writes what they would change; they export a PDF report and a handoff Claude Code works through. Production builds carry none of it.',
  details: [
    'Wire it with the Vite plugin, never an import in `src/`: `import { atomsReview } from \'@neofloai/atoms/review/vite\'` and `plugins: [react(), atomsReview()]` in `vite.config.ts`. Apps from the Atoms templates already have it.',
    '`npm run build:review` (`vite build --mode review`, or `ATOMS_REVIEW=on`) builds the app plus review mode for a demo URL; `npm run build` builds production with none of it, and the plugin fails a production build that contains it. On Vercel or Netlify set `ATOMS_REVIEW=on` for Preview deployments only.',
    'An export unzips to `REVIEW.md`, `review.json` and `screenshots/`. Work through `REVIEW.md` as it says: Must have first, each element found by its route, component names and quoted text (the selector is a hint), Wording changes only that text, a Question is answered rather than coded, and nothing under Keep changes.',
    'The full guide is the Client review page of the Atoms docs (`/review`).',
  ].join(' '),
};
