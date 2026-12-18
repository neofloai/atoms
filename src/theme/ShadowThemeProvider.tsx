'use client';

import * as React from 'react';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import ScopedCssBaseline from '@mui/material/ScopedCssBaseline';
import { createTheme, ThemeProvider as MuiThemeProvider, useColorScheme } from '@mui/material/styles';
import { IconContext } from '@/src/icons/glyphs';
import { NEOFLO_ICON_DEFAULTS, neofloThemeOptions } from './options';

interface ShadowThemeProviderProps {
  /** The shadow root the UI renders in. Emotion writes its styles here. */
  shadowRoot: ShadowRoot;
  /**
   * The element inside the shadow root everything renders under. Popovers,
   * menus, tooltips and dialogs portal into it, and it carries the colour
   * scheme attribute.
   */
  container: HTMLElement;
  /** The scheme to render in. Follows whatever the caller passes. */
  mode: 'light' | 'dark';
  children: React.ReactNode;
}

/**
 * The theme uses CSS variables, so MUI's provider takes the colour-scheme
 * node at runtime; its types only offer it for a theme typed that way.
 * Same cast as Studio's canvas (`extension/src/studio/render.tsx`).
 */
const VarsThemeProvider = MuiThemeProvider as unknown as React.ComponentType<
  Record<string, unknown> & { children: React.ReactNode }
>;

/** Keeps the scheme in step with `mode` after the first render. */
function SchemeSync({ mode }: { mode: 'light' | 'dark' }) {
  const { setMode } = useColorScheme();
  React.useEffect(() => setMode(mode), [mode, setMode]);
  return null;
}

/**
 * The Neoflo theme for UI that lives in a shadow root inside someone
 * else's page — review mode's toolbar, composer and panel. Internal: not
 * exported from the package.
 *
 * A shadow root keeps the page's CSS out of the UI and the UI's out of the
 * page, but MUI and Emotion assume the document. Each assumption is moved
 * inside the root:
 *
 *   - **Styles.** Emotion's cache inserts into the shadow root, so nothing
 *     is added to the page's `<head>`.
 *   - **CSS variables.** The theme's variables are declared on `:host`
 *     rather than `:root`. On `:root` they would reach the page — and an
 *     app on a different Atoms version would be repainted by them.
 *   - **Colour scheme.** The `data-light` / `data-dark` attribute goes on
 *     `container`, not `<html>`, and `storageManager={null}` stops the
 *     choice being written to `localStorage`, where it would flip the app's
 *     own scheme on its next load.
 *   - **Portals.** Popover, Popper and Modal (and so Menu, Tooltip, Select
 *     and Dialog) portal into `container`. In `<body>` they would render
 *     outside the shadow root, where none of their styles exist. Poppers
 *     (tooltips) position as `fixed`: the host the UI hangs from has no
 *     size, and an absolute popper inside it is squeezed to no width.
 *   - **Baseline.** `ScopedCssBaseline` instead of `CssBaseline`: the
 *     reset applies under the UI's own root, not to the page's `<body>`.
 *
 * The fonts are the page's: `@font-face` is document-wide, so the brand
 * fonts the app already loads (and the caller loads otherwise) reach the
 * shadow tree.
 */
export function ShadowThemeProvider({ shadowRoot, container, mode, children }: ShadowThemeProviderProps) {
  const cache = React.useMemo(() => createCache({ key: 'atoms-shadow', container: shadowRoot, prepend: true }), [shadowRoot]);
  const theme = React.useMemo(
    () =>
      createTheme({
        ...neofloThemeOptions,
        cssVariables: { colorSchemeSelector: 'data', rootSelector: ':host' },
        components: {
          ...neofloThemeOptions.components,
          MuiPopover: { defaultProps: { container } },
          // Fixed, not absolute: the host is a zero-size box, and an
          // absolute popper sized inside it wraps after every word.
          MuiPopper: { defaultProps: { container, popperOptions: { strategy: 'fixed' } } },
          // A tooltip passes its own popper options, so it needs the same
          // strategy through its popper slot.
          MuiTooltip: { defaultProps: { slotProps: { popper: { popperOptions: { strategy: 'fixed' } } } } },
          MuiModal: { defaultProps: { container } },
        },
      }),
    [container],
  );
  return (
    <CacheProvider value={cache}>
      <VarsThemeProvider
        theme={theme}
        defaultMode={mode}
        storageManager={null}
        colorSchemeNode={container}
        disableTransitionOnChange
      >
        <SchemeSync mode={mode} />
        <ScopedCssBaseline>
          <IconContext.Provider value={NEOFLO_ICON_DEFAULTS}>{children}</IconContext.Provider>
        </ScopedCssBaseline>
      </VarsThemeProvider>
    </CacheProvider>
  );
}

ShadowThemeProvider.displayName = 'ShadowThemeProvider';
