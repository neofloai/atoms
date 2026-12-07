import { promises as fs } from 'node:fs';
import path from 'node:path';

import { branding } from '../src/brand/branding';
import { CHAT_ALIASES, CHAT_TOPICS } from '../src/chat/guide';
import { installation } from '../src/install';
import { patterns as patternData } from '../src/patterns';
import {
  projectGuide,
  projectStructure,
  prototypeStructure,
  renderAgentsMd,
} from '../src/project';
import { release } from '../src/release';
import { ATOMS_VERSION } from '../src/release/version';
import {
  border,
  colors,
  elevation,
  fontFamilies,
  fontWeights,
  icon,
  radius,
  responsive,
  spacing,
  surface,
  text,
  typography,
} from '../src/tokens';

import type { ProjectStructure } from '../src/project';
import type {
  ComponentExamplesData,
  PatternExamplesData,
} from '../src/types/docs';

/**
 * Generates the JSON payloads consumed by the MCP server and docs site.
 *
 * Reads from `src/components/`, `src/tokens/`, `src/patterns/` and the
 * chat guide in `src/chat/guide/`, then writes the canonical shape to
 * `data/*.json`. Never edit those files
 * by hand — re-run `npm run generate` instead.
 *
 * Components are collected from `src/components/<Name>/<Name>.examples.tsx`
 * (each must export `data: ComponentExamplesData`). Tokens are emitted
 * from `src/tokens/`. Patterns come from the explicit array exported by
 * `src/patterns/index.ts` rather than from a directory scan — one screen
 * is one line there, and a half-written pattern stays out of the manifest
 * until it is added on purpose. The installation, brand and project
 * guides are hand-written modules serialized as they are.
 *
 * It also writes outside `data/`: each app template's AGENTS.md and
 * CLAUDE.md, and the Atoms range in its package.json (see
 * `writeTemplate`).
 */

const ROOT = path.resolve(__dirname, '..');
const DATA_DIR = path.join(ROOT, 'data');
const COMPONENTS_DIR = path.join(ROOT, 'src', 'components');

interface ComponentManifest {
  generatedAt: string;
  components: ComponentExamplesData[];
  exports: string[];
}

interface TokenManifest {
  generatedAt: string;
  tokens: Record<string, unknown>;
}

interface PatternManifest {
  generatedAt: string;
  patterns: PatternExamplesData[];
}

const CHAT_DIR = path.join(ROOT, 'src', 'chat');

/** The chat's public subpaths, and the module each one is. */
const CHAT_ENTRIES = [
  { entry: '@neofloai/atoms/chat', file: 'index.ts' },
  { entry: '@neofloai/atoms/chat/core', file: 'core.ts' },
  { entry: '@neofloai/atoms/chat/charts', file: 'charts.ts' },
  { entry: '@neofloai/atoms/chat/mock', file: 'mock.ts' },
  { entry: '@neofloai/atoms/chat/conformance', file: 'conformance.ts' },
] as const;

/**
 * The chat guide: each topic's metadata from `src/chat/guide/index.ts`
 * with its Markdown body read from the file beside it. A topic listed
 * without a file fails the build — the docs page and `get_chat` would
 * both be empty for it, and neither would say so.
 */
async function collectChatTopics() {
  return Promise.all(
    CHAT_TOPICS.map(async (topic) => {
      const file = path.join(CHAT_DIR, 'guide', `${topic.slug}.md`);
      const body = await fs.readFile(file, 'utf8').catch(() => {
        throw new Error(`src/chat/guide/index.ts lists "${topic.slug}", but ${path.relative(ROOT, file)} does not exist`);
      });
      return { ...topic, body: body.trim() };
    })
  );
}

/**
 * Every name the chat exports, with the subpath it comes from — read off
 * the entry files and the `export *` chains behind them, so it is the
 * list a consumer can import. `get_component` uses it to send an agent
 * that asked for `AgenticChat` or `ComposerPicker` to `get_chat` instead
 * of answering "not found".
 *
 * The first entry to export a name owns it: `@neofloai/atoms/chat`
 * re-exports the core types too, and that is the path to quote.
 */
async function collectChatExports(): Promise<{ name: string; entry: string }[]> {
  const owner = new Map<string, string>();

  async function namesIn(file: string, seen: Set<string>): Promise<string[]> {
    if (seen.has(file)) return [];
    seen.add(file);
    const source = await fs.readFile(file, 'utf8');
    const names: string[] = [];
    for (const match of source.matchAll(/export\s+(?:type\s+)?\{([^}]*)\}/g)) {
      for (const part of match[1].split(',')) {
        const name = part.replace(/\/\/.*$/gm, '').trim().replace(/^type\s+/, '').split(/\s+as\s+/).pop()?.trim();
        if (name && /^[A-Za-z_$][\w$]*$/.test(name)) names.push(name);
      }
    }
    for (const match of source.matchAll(/export\s+(?:declare\s+)?(?:async\s+)?(?:function\*?|const|let|class|interface|type|enum)\s+([A-Za-z_$][\w$]*)/g)) {
      names.push(match[1]);
    }
    for (const match of source.matchAll(/export\s+\*\s+from\s+'([^']+)'/g)) {
      const base = path.resolve(path.dirname(file), match[1]);
      const target = [`${base}.ts`, `${base}.tsx`, path.join(base, 'index.ts')];
      for (const candidate of target) {
        if (await fs.access(candidate).then(() => true, () => false)) {
          names.push(...(await namesIn(candidate, seen)));
          break;
        }
      }
    }
    return names;
  }

  for (const { entry, file } of CHAT_ENTRIES) {
    for (const name of await namesIn(path.join(CHAT_DIR, file), new Set())) {
      if (!owner.has(name)) owner.set(name, entry);
    }
  }
  return [...owner.entries()]
    .map(([name, entry]) => ({ name, entry }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

async function collectComponents(): Promise<ComponentExamplesData[]> {
  const entries = await fs.readdir(COMPONENTS_DIR, { withFileTypes: true });
  const components: ComponentExamplesData[] = [];

  for (const entry of entries) {
    // Underscore-prefixed folders hold shared internals, not components.
    if (!entry.isDirectory() || entry.name.startsWith('_')) continue;
    const examplesPath = path.join(
      COMPONENTS_DIR,
      entry.name,
      `${entry.name}.examples.tsx`
    );
    try {
      await fs.access(examplesPath);
    } catch {
      console.warn(`skipped ${entry.name}: no ${entry.name}.examples.tsx`);
      continue;
    }
    const mod = (await import(examplesPath)) as {
      data?: ComponentExamplesData;
    };
    if (!mod.data) {
      throw new Error(
        `${examplesPath} must export "data: ComponentExamplesData"`
      );
    }
    components.push(mod.data);
  }

  return components.sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Every component the package exports by name, sub-components included
 * (`Tab`, `MenuItem`, `NeofloLogo`) — read off the barrel, so it is the
 * same list a consumer can import. `build_from_json` checks an export's
 * component names against it.
 */
async function collectExports(): Promise<string[]> {
  const barrel = await fs.readFile(path.join(ROOT, 'src', 'index.ts'), 'utf8');
  const names = new Set<string>();
  for (const match of barrel.matchAll(/export\s*\{([^}]*)\}\s*from/g)) {
    for (const part of match[1].split(',')) {
      const name = part.replace(/\/\/.*$/gm, '').trim().split(/\s+as\s+/).pop()?.trim();
      if (name && !name.startsWith('type ') && /^[A-Z][a-z]/.test(name)) names.add(name);
    }
  }
  return [...names].sort();
}

/**
 * Writes a manifest, prepending a `generatedAt` timestamp.
 *
 * The write is idempotent: if the existing file's body (everything
 * except `generatedAt`) is unchanged, the previous timestamp is
 * preserved so re-running the generator produces no diff. The
 * timestamp only advances when the generated content actually changes.
 * This keeps `data/*.json` stable across runs (no timestamp-only diffs,
 * reproducible builds, and a meaningful CI freshness check).
 */
async function writeManifest(
  filename: string,
  body: Record<string, unknown>
): Promise<void> {
  const target = path.join(DATA_DIR, filename);
  await fs.mkdir(DATA_DIR, { recursive: true });

  let generatedAt = new Date().toISOString();
  try {
    const existingRaw = await fs.readFile(target, 'utf8');
    const { generatedAt: previous, ...existingBody } = JSON.parse(
      existingRaw
    ) as Record<string, unknown>;
    if (
      typeof previous === 'string' &&
      JSON.stringify(existingBody) === JSON.stringify(body)
    ) {
      generatedAt = previous;
    }
  } catch {
    // No existing file (or it is unreadable) — use a fresh timestamp.
  }

  const payload = { generatedAt, ...body };
  await fs.writeFile(target, `${JSON.stringify(payload, null, 2)}\n`, 'utf8');
  console.log(`wrote ${path.relative(ROOT, target)}`);
}

/**
 * Fails the build when the three places a version is written disagree.
 *
 * `package.json` is what npm installs, `ATOMS_VERSION` is what the
 * package reports about itself at runtime, and the newest changelog entry
 * is what the MCP tools compare a caller's install against. A release
 * where those differ is worse than one with no version at all: every tool
 * downstream states a version confidently, and one of them is lying.
 *
 * Checked here because this is the one script that has to run before
 * anything ships -- `prebuild` calls it.
 */
async function assertVersionsAgree(): Promise<void> {
  const packageJson = JSON.parse(
    await fs.readFile(path.join(ROOT, 'package.json'), 'utf8')
  ) as { version?: string };

  const mismatches: string[] = [];
  if (packageJson.version !== ATOMS_VERSION) {
    mismatches.push(
      `package.json version is ${packageJson.version}, src/release/version.ts ATOMS_VERSION is ${ATOMS_VERSION}`
    );
  }
  if (release.current !== ATOMS_VERSION) {
    mismatches.push(
      `newest changelog entry is ${release.current}, ATOMS_VERSION is ${ATOMS_VERSION}`
    );
  }

  if (mismatches.length > 0) {
    throw new Error(
      [
        'version mismatch:',
        ...mismatches.map((line) => `  - ${line}`),
        'A release bumps all three together: package.json, ATOMS_VERSION,',
        'and a new entry at the top of src/release/changelog.ts.',
      ].join('\n')
    );
  }
}

/**
 * Fails the build when the newest changelog entry has no `title`.
 *
 * The Release workflow publishes the GitHub release when a version bump
 * merges, and names it `v<version> — <title>` from this entry. Without a
 * title it would have to make one up, so the gap is caught here, in the
 * pull request, rather than after the merge.
 */
function assertNewestReleaseHasTitle(): void {
  const newest = release.releases[0];
  if (!newest?.title?.trim()) {
    throw new Error(
      [
        `the newest changelog entry (${newest?.version ?? 'none'}) has no title.`,
        'Add a short lowercase phrase as `title` in src/release/changelog.ts;',
        "the Release workflow names the GitHub release from it, e.g. 'the chat opens without a jump'.",
      ].join('\n')
    );
  }
}

async function main(): Promise<void> {
  await assertVersionsAgree();
  assertNewestReleaseHasTitle();

  const components: Omit<ComponentManifest, 'generatedAt'> = {
    components: await collectComponents(),
    exports: await collectExports(),
  };
  const tokens: Omit<TokenManifest, 'generatedAt'> = {
    tokens: {
      colors,
      surface,
      border,
      text,
      icon,
      spacing,
      typography: { fontFamilies, fontWeights, scale: typography },
      responsive,
      elevation,
      radius,
    },
  };
  const patterns: Omit<PatternManifest, 'generatedAt'> = {
    patterns: [...patternData].sort((a, b) => a.slug.localeCompare(b.slug)),
  };
  const chat = {
    entries: CHAT_ENTRIES.map(({ entry }) => entry),
    aliases: CHAT_ALIASES,
    topics: await collectChatTopics(),
    exports: await collectChatExports(),
  };

  await Promise.all([
    writeManifest('components.json', components),
    writeManifest('tokens.json', tokens),
    writeManifest('patterns.json', patterns),
    writeManifest('chat.json', chat),
    writeManifest('installation.json', { ...installation }),
    writeManifest('brand.json', { brand: branding }),
    writeManifest('project.json', { ...projectGuide }),
    writeManifest('release.json', { ...release }),
    writeTemplate(projectStructure),
    writeTemplate(prototypeStructure),
  ]);
}

/**
 * Keep an app template in step with the release it ships in.
 *
 * Its AGENTS.md is rendered from its structure in `src/project/`, so the
 * rules an agent reads in a scaffolded project are the ones
 * `scaffold_app` serves. Its Atoms dependency is set to the current
 * range, because the scaffolder copies the template at this release's tag
 * and a template that installed an older Atoms would build against the
 * wrong docs.
 */
async function writeTemplate(structure: ProjectStructure): Promise<void> {
  const dir = path.join(ROOT, structure.templatePath);
  await writeIfChanged(path.join(dir, 'AGENTS.md'), renderAgentsMd(structure));
  await writeIfChanged(
    path.join(dir, 'CLAUDE.md'),
    '<!-- Generated from src/project/ in neofloai/atoms. -->\n\n@AGENTS.md\n'
  );

  const pkgPath = path.join(dir, 'package.json');
  const raw = await fs.readFile(pkgPath, 'utf8');
  const range = `github:neofloai/atoms#semver:^${ATOMS_VERSION}`;
  const next = raw.replace(
    /("@neofloai\/atoms":\s*)"[^"]*"/,
    (_match, key: string) => `${key}"${range}"`
  );
  await writeIfChanged(pkgPath, next);
}

async function writeIfChanged(target: string, contents: string): Promise<void> {
  const current = await fs.readFile(target, 'utf8').catch(() => null);
  if (current !== contents) {
    await fs.writeFile(target, contents);
    console.log(`  wrote ${path.relative(ROOT, target)}`);
  }
}

main().catch((error: unknown) => {
  console.error('generate failed:', error);
  process.exit(1);
});
