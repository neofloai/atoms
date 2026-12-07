/**
 * Prints the GitHub release for one version, from its changelog entry.
 *
 * The Release workflow calls it once the version is tagged:
 *
 *   node scripts/release-notes.mjs 4.6.1 --title   # v4.6.1 — installing a release ...
 *   node scripts/release-notes.mjs 4.6.1           # the notes, as Markdown
 *
 * It reads `data/release.json`, which `npm run generate` writes from
 * `src/release/changelog.ts` and CI keeps in sync, so the notes on GitHub,
 * the docs changelog and the MCP's `check_version` say the same thing.
 * Nothing to install: plain Node reads the JSON.
 */

import { readFile } from 'node:fs/promises';

/** Sections in the order a reader deciding to upgrade needs them. */
const SECTIONS = [
  ['breaking', 'Breaking'],
  ['added', 'Added'],
  ['changed', 'Changed'],
  ['fixed', 'Fixed'],
  ['removed', 'Removed'],
];

function fail(message) {
  console.error(message);
  process.exit(1);
}

const [version, flag] = process.argv.slice(2);
if (!version || (flag && flag !== '--title')) {
  fail('usage: node scripts/release-notes.mjs <version> [--title]');
}

const guide = JSON.parse(await readFile(new URL('../data/release.json', import.meta.url), 'utf8'));
const entry = guide.releases.find((release) => release.version === version);
if (!entry) {
  fail(`No changelog entry for ${version} in data/release.json. Run npm run generate after adding it.`);
}

if (flag === '--title') {
  if (!entry.title) fail(`The changelog entry for ${version} has no title.`);
  console.log(`${entry.tag} — ${entry.title}`);
  process.exit(0);
}

const lines = [entry.headline, '', entry.summary];
for (const [kind, heading] of SECTIONS) {
  const changes = entry.changes.filter((change) => change.kind === kind);
  if (changes.length > 0) {
    lines.push('', `## ${heading}`, ...changes.map((change) => `- ${change.summary}`));
  }
}
if (entry.migration?.length) {
  lines.push('', '## Migration', ...entry.migration.map((step) => `- ${step}`));
}
lines.push('', '## Install', '```', `npm install github:${guide.repo}#semver:^${entry.version}`, '```');

console.log(lines.join('\n'));
