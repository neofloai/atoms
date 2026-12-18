// @vitest-environment node
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { describe, expect, it } from 'vitest';

import { REVIEW_HOST_TAG } from '@/src/review/core/schema';
import { atomsReview, describeProject, isReviewRequested } from '@/src/review/vite';

import type { Plugin } from 'vite';

/** A hook as a plain function, whether the plugin wrote it as one or as `{ handler }`. */
function hook(plugin: Plugin, name: keyof Plugin): (...args: unknown[]) => unknown {
  const value = plugin[name] as unknown;
  const fn = typeof value === 'function' ? value : (value as { handler: (...args: unknown[]) => unknown }).handler;
  return (...args) => fn.apply(context, args);
}

/** Enough of Rollup's plugin context for `generateBundle`: `error` throws, as Rollup's does. */
const context = {
  error(message: string): never {
    throw new Error(message);
  },
};

function appRoot(): string {
  const root = mkdtempSync(join(tmpdir(), 'atoms-review-'));
  writeFileSync(join(root, 'package.json'), JSON.stringify({ name: 'acme-portal', version: '0.3.0' }));
  return root;
}

/** Runs the plugin's setup hooks as Vite would for `command` in `mode`. */
function setUp(command: 'build' | 'serve', mode: string, options: Parameters<typeof atomsReview>[0] = {}) {
  const plugin = atomsReview(options);
  const logged: string[] = [];
  const config = hook(plugin, 'config')({}, { command, mode });
  hook(plugin, 'configResolved')({ root: appRoot(), logger: { info: (line: string) => logged.push(line) } });
  return { plugin, config, logged };
}

const chunk = (code: string) => ({ 'assets/index.js': { type: 'chunk', fileName: 'assets/index.js', code } });

describe('isReviewRequested', () => {
  it('is on for the review mode or ATOMS_REVIEW, and off otherwise', () => {
    expect(isReviewRequested('review', {})).toBe(true);
    for (const value of ['on', '1', 'true', 'YES']) expect(isReviewRequested('production', { ATOMS_REVIEW: value })).toBe(true);
    for (const value of [undefined, '', 'off', '0', 'false']) expect(isReviewRequested('production', { ATOMS_REVIEW: value })).toBe(false);
  });
});

describe('describeProject', () => {
  it('reads the name and version from package.json, and takes a name override', () => {
    const root = appRoot();
    expect(describeProject(root)).toMatchObject({ name: 'acme-portal', version: '0.3.0' });
    expect(describeProject(root, { name: 'Acme portal' }).name).toBe('Acme portal');
  });
});

describe('a production build', () => {
  const { plugin, config, logged } = setUp('build', 'production', { enabled: false });

  it('injects nothing and serves no review module', () => {
    expect(config).toBeUndefined();
    expect(logged).toEqual([]);
    expect(hook(plugin, 'transformIndexHtml')('<html></html>')).toBeUndefined();
    expect(hook(plugin, 'resolveId')('virtual:atoms-review')).toBeUndefined();
  });

  it('fails when review mode is in the output, naming the file', () => {
    expect(() => hook(plugin, 'generateBundle')({}, chunk(`customElements.get("${REVIEW_HOST_TAG}")`))).toThrow(
      /assets\/index\.js contains Atoms Review, but this is not a review build/,
    );
  });

  it('passes when it is not', () => {
    expect(() => hook(plugin, 'generateBundle')({}, chunk('console.info("app")'))).not.toThrow();
  });
});

describe('a review build', () => {
  const { plugin, config, logged } = setUp('build', 'review', { hosts: ['*.vercel.app'] });

  it('keeps function names, so items name the app’s components', () => {
    expect(config).toEqual({ build: { rolldownOptions: { output: { keepNames: true } } } });
  });

  it('says loudly that it includes review mode', () => {
    expect(logged.join('')).toMatch(/Atoms Review is ON: this build includes review mode/);
  });

  it('adds one script that mounts review mode with the project and hosts', () => {
    const tags = hook(plugin, 'transformIndexHtml')('<html></html>') as { tag: string; children: string }[];
    expect(tags).toHaveLength(1);
    expect(tags[0]).toMatchObject({ tag: 'script', attrs: { type: 'module' }, children: "import 'virtual:atoms-review';" });

    const id = hook(plugin, 'resolveId')('virtual:atoms-review') as string;
    const code = hook(plugin, 'load')(id) as string;
    expect(code).toContain("import { mountReview } from '@neofloai/atoms/review';");
    const options = JSON.parse(code.slice(code.indexOf('mountReview(') + 'mountReview('.length, code.lastIndexOf(')')));
    expect(options).toMatchObject({ project: { name: 'acme-portal', version: '0.3.0' }, hosts: ['*.vercel.app'] });
  });

  it('does not fail on its own marker', () => {
    expect(() => hook(plugin, 'generateBundle')({}, chunk(REVIEW_HOST_TAG))).not.toThrow();
  });
});

describe('the dev server', () => {
  it('never fails a bundle, since it writes none', () => {
    const { plugin } = setUp('serve', 'development', { enabled: false });
    expect(() => hook(plugin, 'generateBundle')({}, chunk(REVIEW_HOST_TAG))).not.toThrow();
  });
});

describe('the review fonts', () => {
  it('load the same stylesheets as the theme', () => {
    const imports = (file: string) => readFileSync(file, 'utf8').match(/^import '@fontsource\/[^']+';$/gm);
    expect(imports('src/review/ui/fonts.ts')).toEqual(imports('src/theme/fonts.ts'));
    expect(imports('src/theme/fonts.ts')?.length).toBeGreaterThan(0);
  });
});
