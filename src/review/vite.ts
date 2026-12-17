/**
 * `@neofloai/atoms/review/vite` — the only way review mode gets into an app.
 *
 * ```ts
 * // vite.config.ts
 * import { atomsReview } from '@neofloai/atoms/review/vite';
 * export default defineConfig({ plugins: [react(), atomsReview()] });
 * ```
 *
 * The build decides, not the running app. With `ATOMS_REVIEW=on` in the
 * environment, or `--mode review` (`npm run build:review`), the plugin adds
 * one inline script to `index.html` that imports `@neofloai/atoms/review`
 * and mounts it. Without either, it adds nothing — the app's own code
 * never imports review mode — so the production bundle has none of it.
 * The plugin then checks that: a production build whose output contains
 * review mode's marker fails, naming the file.
 *
 * Runs in Node, inside Vite. Imports no React and nothing from the
 * browser half of review mode except the marker string.
 */
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { REVIEW_HOST_TAG } from './core/schema';

import type { Plugin } from 'vite';
import type { MountReviewOptions } from './core/schema';

/** What `atomsReview()` takes. All optional. */
export interface AtomsReviewOptions {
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

const VIRTUAL_ID = 'virtual:atoms-review';
const RESOLVED_ID = `\0${VIRTUAL_ID}`;

/** Whether the environment asks for a review build. */
export function isReviewRequested(mode: string, env: Record<string, string | undefined> = process.env): boolean {
  return mode === 'review' || /^(on|1|true|yes)$/i.test(env.ATOMS_REVIEW ?? '');
}

/** The commit being built: the CI's variable when there is one, else git, else nothing. */
function commitOf(root: string): string | undefined {
  const fromCi = process.env.VERCEL_GIT_COMMIT_SHA ?? process.env.GITHUB_SHA ?? process.env.CODEBUILD_RESOLVED_SOURCE_VERSION ?? process.env.COMMIT_REF;
  if (fromCi) return fromCi.slice(0, 7);
  try {
    return execSync('git rev-parse --short HEAD', { cwd: root, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim() || undefined;
  } catch {
    // Not a git checkout (a zip, a container without .git): the report leaves the commit out.
    return undefined;
  }
}

/** What the report and storage know about the app: its name, version and commit. */
export function describeProject(root: string, options: AtomsReviewOptions = {}): MountReviewOptions['project'] {
  let pkg: { name?: string; version?: string } = {};
  try {
    pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')) as typeof pkg;
  } catch {
    // No package.json at the root: fall back to the folder's name below.
  }
  const name = options.name ?? pkg.name ?? root.split(/[\\/]/).pop() ?? 'app';
  const project: MountReviewOptions['project'] = { name, builtAt: new Date().toISOString() };
  if (pkg.version && pkg.version !== '0.0.0') project.version = pkg.version;
  const commit = commitOf(root);
  if (commit) project.commit = commit;
  return project;
}

/** Review mode for a Vite app: in review builds only, and proven absent from every other. */
export function atomsReview(options: AtomsReviewOptions = {}): Plugin {
  let isOn = false;
  let isBuild = false;
  let mountOptions: MountReviewOptions = { project: { name: 'app' } };

  return {
    name: 'atoms-review',

    config(_config, env) {
      isOn = options.enabled ?? isReviewRequested(env.mode);
      isBuild = env.command === 'build';
      if (!isOn) return undefined;
      // Function names survive minification in a review build, so an item
      // can say it was drawn on `InvoiceActions`, not on `t`.
      return { build: { rolldownOptions: { output: { keepNames: true } } } };
    },

    configResolved(config) {
      if (!isOn) return;
      mountOptions = { project: describeProject(config.root, options), ...(options.hosts?.length ? { hosts: options.hosts } : {}) };
      config.logger.info(`\n  Atoms Review is ON: this ${isBuild ? 'build' : 'server'} includes review mode. Deploy it as a demo, never as production.\n`);
    },

    resolveId(id) {
      return isOn && id === VIRTUAL_ID ? RESOLVED_ID : undefined;
    },

    load(id) {
      if (id !== RESOLVED_ID) return undefined;
      return `import { mountReview } from '@neofloai/atoms/review';\nmountReview(${JSON.stringify(mountOptions)});\n`;
    },

    transformIndexHtml: {
      // Before Vite reads the page's scripts, so it bundles this one like the app's own.
      order: 'pre',
      handler() {
        if (!isOn) return undefined;
        return [{ tag: 'script', attrs: { type: 'module' }, children: `import '${VIRTUAL_ID}';`, injectTo: 'body' }];
      },
    },

    generateBundle(_output, bundle) {
      if (isOn || !isBuild) return;
      for (const file of Object.values(bundle)) {
        const text = file.type === 'chunk' ? file.code : typeof file.source === 'string' ? file.source : '';
        if (text.includes(REVIEW_HOST_TAG)) {
          this.error(
            `${file.fileName} contains Atoms Review, but this is not a review build. Review mode reaches an app only through ` +
              `atomsReview(): something in the app imports '@neofloai/atoms/review' directly. Remove that import.`,
          );
        }
      }
    },
  };
}
