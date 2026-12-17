/**
 * The brand fonts, for review mode's UI. The same list as
 * `src/theme/fonts.ts`; `test/review/fonts.test.ts` keeps the two equal.
 *
 * Review mode cannot import that module. A module two package entries
 * import becomes a shared chunk in the build, and a chunk with no exports
 * is dropped by the app's bundler, because the package declares only
 * `fonts.ts` and CSS as side effects. Then every app that imports a
 * component without the provider (`Button` alone) would lose its fonts.
 * Imported only by review mode, this module stays inside its entry.
 *
 * `@font-face` is document-wide, so these reach the shadow root. In an
 * Atoms app the stylesheets are already loaded, and the app's bundler
 * includes each one once.
 */

import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import '@fontsource/dm-mono/400.css';
import '@fontsource/dm-mono/500.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/scope-one/400.css';
