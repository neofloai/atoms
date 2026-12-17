'use client';

import { radius } from '@/src/tokens';
import { darkPalette, lightPalette } from './palette';
import { shadows } from './shadows';
import { neofloTypography } from './typography';

import type { createTheme } from '@mui/material/styles';

/** What `createTheme` takes. */
export type NeofloThemeOptions = NonNullable<Parameters<typeof createTheme>[0]>;

/**
 * The options the Neoflo theme is built from. `neofloTheme` (`./index.ts`)
 * is `createTheme(neofloThemeOptions)`; it is kept apart so an internal
 * consumer that needs the same theme somewhere else — review mode's UI,
 * inside a shadow root (`ShadowThemeProvider.tsx`) — builds it from the
 * same source instead of a copy. Internal: not exported from the package.
 *
 * Why each option is what it is: see the comment on `neofloTheme`.
 */
export const neofloThemeOptions: NeofloThemeOptions = {
  cssVariables: {
    colorSchemeSelector: 'data',
  },
  defaultColorScheme: 'light',
  motion: {
    reducedMotion: 'system',
  },
  colorSchemes: {
    light: {
      palette: lightPalette,
    },
    dark: {
      palette: darkPalette,
    },
  },
  typography: neofloTypography,
  components: {
    MuiTypography: {
      defaultProps: {
        // MUI maps the variants it knows to an element and anything else
        // to a `span`. `body0` is body copy like `body1`, so it gets the
        // same paragraph. MUI falls back to its own map for every other
        // variant, so this one entry is the whole override.
        variantMapping: { body0: 'p' },
      },
    },
  },
  shadows,
  shape: {
    borderRadius: radius.sm,
  },
};

/**
 * Defaults applied to every Phosphor icon rendered inside Neoflo apps.
 *
 *   - `size: 24`     matches `radius.xl` and the design system's default
 *                    control glyph size.
 *   - `weight: regular`  is Phosphor's default and matches the design.
 *   - `color: currentColor`  lets icons inherit the parent text colour,
 *                    which is already driven by MUI palette/text tokens.
 *
 * Consumers can override per-instance (`<ShieldCheckIcon size={16} />`) or
 * scope a different default by nesting another `IconContext.Provider`.
 */
export const NEOFLO_ICON_DEFAULTS = {
  size: 24,
  weight: 'regular',
  color: 'currentColor',
  mirrored: false,
} as const;
