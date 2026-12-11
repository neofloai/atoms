export { F as FontFamilies, a as FontWeights, M as ModeToken, S as SurfaceTokens, T as TypographyTokens, b as fontFamilies, f as fontWeights, s as surface, t as typography } from './typography-C9DQriEU.mjs';

/**
 * Neoflo raw colour scales — the canonical source of truth.
 *
 * Each scale is a single mode (the designer's "Mode 1"). Light/dark
 * variations of *semantic* tokens (surface, border, text, icon) live in
 * `./surface.ts`, `./border.ts`, `./icon.ts`, and `./text.ts` and
 * reference these raw values — they should never hardcode hex.
 *
 * Scale names match the designer's Figma library exactly, including
 * `red` (not `error`) and `blue` (not `info`). The MUI palette role
 * mapping in `src/theme/palette.ts` translates these scales to the
 * `error`, `info`, etc. roles.
 *
 * Token files are intentionally framework-free: no React, no MUI
 * imports, no `'use client'`. Safe to read from Node scripts
 * (`scripts/generate.ts`).
 */
declare const colors: {
    readonly grey: {
        readonly 25: "#fefefd";
        readonly 50: "#fdfdfc";
        readonly 75: "#fafaf9";
        readonly 100: "#f5f5f3";
        readonly 125: "#f7f7f6";
        readonly 150: "#eeeeec";
        readonly 200: "#e5e4e1";
        readonly 300: "#cccac6";
        readonly 400: "#bfbcb7";
        readonly 500: "#aeaba4";
        readonly 600: "#a3a19b";
        readonly 625: "#848280";
        readonly 650: "#6d6b68";
        readonly 700: "#43403c";
        readonly 800: "#31302e";
        readonly 900: "#242421";
        readonly 950: "#1c1c1a";
        readonly 1000: "#171716";
        readonly 1050: "#121211";
        readonly 1075: "#0f0f0d";
        readonly 1100: "#0d0d0c";
        readonly 1200: "#030303";
    };
    readonly primary: {
        readonly 25: "#f9f9fc";
        readonly 50: "#f3f4fb";
        readonly 75: "#e9ebfa";
        readonly 100: "#d5d8f7";
        readonly 200: "#aeb3f3";
        readonly 300: "#868fee";
        readonly 400: "#5f6aea";
        readonly 500: "#4949dc";
        readonly 600: "#343eb3";
        readonly 700: "#262f8e";
        readonly 800: "#1e2363";
        readonly 900: "#151837";
        readonly 1000: "#111322";
        readonly 1100: "#0f1017";
    };
    readonly blue: {
        readonly 25: "#f9fafc";
        readonly 50: "#f2f5fb";
        readonly 75: "#e7ecfa";
        readonly 100: "#d1dcf9";
        readonly 200: "#a4baf6";
        readonly 300: "#7899f2";
        readonly 400: "#4c77ef";
        readonly 500: "#1f56ec";
        readonly 600: "#1c47bf";
        readonly 700: "#183992";
        readonly 800: "#142a66";
        readonly 900: "#111c39";
        readonly 1000: "#0f1422";
        readonly 1100: "#0e1117";
    };
    readonly red: {
        readonly 25: "#fcf8f9";
        readonly 50: "#faf0f4";
        readonly 75: "#f7e4ec";
        readonly 100: "#f1cadd";
        readonly 200: "#e598be";
        readonly 300: "#d8659e";
        readonly 400: "#cc337f";
        readonly 500: "#c00060";
        readonly 600: "#9c034f";
        readonly 700: "#78053e";
        readonly 800: "#55082e";
        readonly 900: "#430925";
        readonly 1000: "#310a1d";
        readonly 1100: "#1f0c14";
    };
    readonly yellow: {
        readonly 25: "#fdfcf8";
        readonly 50: "#fdfbf2";
        readonly 75: "#fdf9e8";
        readonly 100: "#fdf4d4";
        readonly 200: "#fdecac";
        readonly 300: "#fee384";
        readonly 400: "#fedb5c";
        readonly 500: "#fed234";
        readonly 600: "#ceab2c";
        readonly 700: "#9e8324";
        readonly 800: "#6d5c1c";
        readonly 900: "#3d3414";
        readonly 1000: "#252110";
        readonly 1100: "#19170e";
    };
    readonly orange: {
        readonly 25: "#fdfbf8";
        readonly 50: "#fdf8f2";
        readonly 75: "#fdf3e8";
        readonly 100: "#fde9d4";
        readonly 200: "#fdd5ac";
        readonly 300: "#fec184";
        readonly 400: "#fead5c";
        readonly 500: "#fe9934";
        readonly 600: "#ce7d2c";
        readonly 700: "#9e6124";
        readonly 800: "#6d451c";
        readonly 900: "#3d2914";
        readonly 1000: "#251b10";
        readonly 1100: "#19140e";
    };
    readonly purple: {
        readonly 25: "#fbfafc";
        readonly 50: "#f7f5fc";
        readonly 75: "#f1edfc";
        readonly 100: "#e4ddfd";
        readonly 200: "#cbbdfd";
        readonly 300: "#b39efe";
        readonly 400: "#9a7efe";
        readonly 500: "#815eff";
        readonly 600: "#6a4ece";
        readonly 700: "#533e9e";
        readonly 800: "#3b2d6d";
        readonly 900: "#241d3d";
        readonly 1000: "#191524";
        readonly 1100: "#131118";
    };
    readonly green: {
        readonly 25: "#f8faf8";
        readonly 50: "#ebf4f0";
        readonly 75: "#cbe1d7";
        readonly 100: "#b1d2c4";
        readonly 200: "#98c4b2";
        readonly 300: "#66a88d";
        readonly 400: "#338b68";
        readonly 500: "#016f43";
        readonly 600: "#035b38";
        readonly 700: "#073e28";
        readonly 800: "#092a1d";
        readonly 900: "#0b2117";
        readonly 1000: "#0c1712";
        readonly 1100: "#0c120f";
    };
};
type ColorScale = keyof typeof colors;
type ColorShade<S extends ColorScale> = keyof (typeof colors)[S];
type ColorToken = (typeof colors)[ColorScale][keyof (typeof colors)[ColorScale]];

/**
 * Border semantic tokens.
 *
 * Mirrors the shape of `surface` — same groups (`layers`, `default`,
 * `soft`, per-role, `disabled`). Interaction states end on a focus ring
 * rather than a pressed state (`default` / `defaultHover` / `focus`);
 * the neutral `default` group is the exception and keeps
 * `defaultPressed`, matching its `surface` counterpart.
 *
 * Generated from the Figma "component" collection DTCG export
 * (2026-08-11), which renamed every slot to a bare tier number and added
 * the `soft` group. `soft`'s three dark values are all `grey/900` — a
 * flat ladder, carried through verbatim. See DESIGNER_QUESTIONS.md #28.
 */

declare const border: {
    readonly layers: {
        readonly page: {
            readonly light: "#fafaf9";
            readonly dark: "#0d0d0c";
        };
        readonly card1: {
            readonly light: "#eeeeec";
            readonly dark: "#1c1c1a";
        };
        readonly card2: {
            readonly light: "#e5e4e1";
            readonly dark: "#242421";
        };
        readonly card3: {
            readonly light: "#e5e4e1";
            readonly dark: "#31302e";
        };
        readonly card4OnColor: {
            readonly light: "#31302e";
            readonly dark: "#cccac6";
        };
        readonly card5OnColor: {
            readonly light: "#43403c";
            readonly dark: "#bfbcb7";
        };
        readonly card6OnColor: {
            readonly light: "#a3a19b";
            readonly dark: "#aeaba4";
        };
    };
    readonly default: {
        readonly default: {
            readonly light: "#cccac6";
            readonly dark: "#43403c";
        };
        readonly defaultHover: {
            readonly light: "#bfbcb7";
            readonly dark: "#a3a19b";
        };
        readonly defaultPressed: {
            readonly light: "#aeaba4";
            readonly dark: "#aeaba4";
        };
    };
    readonly soft: {
        readonly default: {
            readonly light: "#f3f4fb";
            readonly dark: "#242421";
        };
        readonly defaultHover: {
            readonly light: "#d5d8f7";
            readonly dark: "#242421";
        };
        readonly focus: {
            readonly light: "#868fee";
            readonly dark: "#242421";
        };
    };
    readonly primary: {
        readonly default: {
            readonly light: "#d5d8f7";
            readonly dark: "#1e2363";
        };
        readonly defaultHover: {
            readonly light: "#aeb3f3";
            readonly dark: "#262f8e";
        };
        readonly focus: {
            readonly light: "#868fee";
            readonly dark: "#343eb3";
        };
    };
    readonly information: {
        readonly default: {
            readonly light: "#d1dcf9";
            readonly dark: "#183992";
        };
        readonly defaultHover: {
            readonly light: "#a4baf6";
            readonly dark: "#1c47bf";
        };
        readonly focus: {
            readonly light: "#7899f2";
            readonly dark: "#183992";
        };
    };
    readonly success: {
        readonly default: {
            readonly light: "#b1d2c4";
            readonly dark: "#073e28";
        };
        readonly defaultHover: {
            readonly light: "#98c4b2";
            readonly dark: "#035b38";
        };
        readonly focus: {
            readonly light: "#66a88d";
            readonly dark: "#073e28";
        };
    };
    readonly error: {
        readonly default: {
            readonly light: "#f1cadd";
            readonly dark: "#55082e";
        };
        readonly defaultHover: {
            readonly light: "#e598be";
            readonly dark: "#78053e";
        };
        readonly focus: {
            readonly light: "#d8659e";
            readonly dark: "#55082e";
        };
    };
    readonly warning: {
        readonly default: {
            readonly light: "#fedb5c";
            readonly dark: "#3d3414";
        };
        readonly defaultHover: {
            readonly light: "#fed234";
            readonly dark: "#6d5c1c";
        };
        readonly focus: {
            readonly light: "#ceab2c";
            readonly dark: "#6d5c1c";
        };
    };
    readonly disabled: {
        readonly default: {
            readonly light: "#cccac6";
            readonly dark: "#242421";
        };
    };
};
type BorderTokens = typeof border;

/**
 * Text semantic tokens — font colours.
 *
 * **Every key is the Figma variable name, verbatim.** A designer saying
 * "make this text/default/b2" is naming `text.default.b2`. Drop the
 * category prefix, turn the slashes into property access, and that is
 * the token — nothing is translated on the way in, so nothing can be
 * translated wrongly:
 *
 *   text/default/b2              ->  text.default.b2
 *   text/primary/3               ->  text.primary[3]
 *   text/default/body on-color   ->  text.default['body on-color']
 *   text/disabled/on-color       ->  text.disabled['on-color']
 *
 * The shape, as Figma draws it:
 *
 *   text.default.{ heading, b1, b2, b3, subtle,
 *                  'heading on-color', 'body on-color',
 *                  'caption on-color', 'placeholder on-color' }
 *   text.<role>[1..4]     (`0` in place of `1` on warning and orange)
 *   text.disabled.{ default, 'on-color' }
 *
 * `<role>` is primary, information, success, error, warning, orange, or
 * purple — each a four-rung ladder, darkest first. In light mode rungs
 * 1-4 resolve to shades 700/600/500/400 (800/700/600/500 for the two
 * warm scales, which need an extra rung of contrast against a light
 * page); dark mode walks the same ladder from the other end.
 *
 * The numbers are Figma's, so they carry Figma's quirks: `warning` and
 * `orange` start at `0` and skip `1` entirely, running `0, 2, 3, 4`.
 * It is the same darkest rung either way. `icon` starts `warning` at
 * `1`, so the two categories genuinely disagree there — see
 * DESIGNER_QUESTIONS.md #56.
 *
 * Generated from the Figma "component" collection DTCG export
 * (2026-09-09) — never hand-edit.
 *
 * Releases up to 1.0.1 renamed these slots on the way in, to
 * `body`/`caption`/`accent`/`onColorHover`. That mapping is gone. It
 * was a translation layer nobody asked for: it meant the name a designer
 * handed over did not exist in the code they got back, and twice running
 * that produced the wrong colour in a review. The rename is a breaking
 * change to `@neofloai/atoms/tokens` and needs a major version before it
 * ships; `.cursor/rules/20-tokens.mdc` carries the before/after table.
 */

declare const text: {
    readonly default: {
        readonly heading: {
            readonly light: "#030303";
            readonly dark: "#fefefd";
        };
        readonly b1: {
            readonly light: "#31302e";
            readonly dark: "#cccac6";
        };
        readonly b2: {
            readonly light: "#6d6b68";
            readonly dark: "#a3a19b";
        };
        readonly b3: {
            readonly light: "#848280";
            readonly dark: "#6d6b68";
        };
        readonly subtle: {
            readonly light: "#a3a19b";
            readonly dark: "#a3a19b";
        };
        readonly "heading on-color": {
            readonly light: "#fefefd";
            readonly dark: "#0d0d0c";
        };
        readonly "body on-color": {
            readonly light: "#f5f5f3";
            readonly dark: "#242421";
        };
        readonly "caption on-color": {
            readonly light: "#cccac6";
            readonly dark: "#43403c";
        };
        readonly "placeholder on-color": {
            readonly light: "#aeaba4";
            readonly dark: "#a3a19b";
        };
    };
    readonly primary: {
        readonly 1: {
            readonly light: "#262f8e";
            readonly dark: "#aeb3f3";
        };
        readonly 2: {
            readonly light: "#343eb3";
            readonly dark: "#868fee";
        };
        readonly 3: {
            readonly light: "#4949dc";
            readonly dark: "#5f6aea";
        };
        readonly 4: {
            readonly light: "#5f6aea";
            readonly dark: "#4949dc";
        };
    };
    readonly information: {
        readonly 1: {
            readonly light: "#183992";
            readonly dark: "#a4baf6";
        };
        readonly 2: {
            readonly light: "#1c47bf";
            readonly dark: "#7899f2";
        };
        readonly 3: {
            readonly light: "#1f56ec";
            readonly dark: "#4c77ef";
        };
        readonly 4: {
            readonly light: "#4c77ef";
            readonly dark: "#1f56ec";
        };
    };
    readonly success: {
        readonly 1: {
            readonly light: "#073e28";
            readonly dark: "#b1d2c4";
        };
        readonly 2: {
            readonly light: "#035b38";
            readonly dark: "#98c4b2";
        };
        readonly 3: {
            readonly light: "#016f43";
            readonly dark: "#66a88d";
        };
        readonly 4: {
            readonly light: "#338b68";
            readonly dark: "#338b68";
        };
    };
    readonly error: {
        readonly 1: {
            readonly light: "#78053e";
            readonly dark: "#f1cadd";
        };
        readonly 2: {
            readonly light: "#9c034f";
            readonly dark: "#e598be";
        };
        readonly 3: {
            readonly light: "#c00060";
            readonly dark: "#d8659e";
        };
        readonly 4: {
            readonly light: "#cc337f";
            readonly dark: "#cc337f";
        };
    };
    readonly warning: {
        readonly 0: {
            readonly light: "#6d5c1c";
            readonly dark: "#fee384";
        };
        readonly 2: {
            readonly light: "#9e8324";
            readonly dark: "#fedb5c";
        };
        readonly 3: {
            readonly light: "#ceab2c";
            readonly dark: "#fed234";
        };
        readonly 4: {
            readonly light: "#fed234";
            readonly dark: "#ceab2c";
        };
    };
    readonly orange: {
        readonly 0: {
            readonly light: "#6d451c";
            readonly dark: "#fde9d4";
        };
        readonly 2: {
            readonly light: "#9e6124";
            readonly dark: "#fdd5ac";
        };
        readonly 3: {
            readonly light: "#ce7d2c";
            readonly dark: "#fec184";
        };
        readonly 4: {
            readonly light: "#fe9934";
            readonly dark: "#fead5c";
        };
    };
    readonly purple: {
        readonly 1: {
            readonly light: "#533e9e";
            readonly dark: "#cbbdfd";
        };
        readonly 2: {
            readonly light: "#6a4ece";
            readonly dark: "#b39efe";
        };
        readonly 3: {
            readonly light: "#815eff";
            readonly dark: "#9a7efe";
        };
        readonly 4: {
            readonly light: "#9a7efe";
            readonly dark: "#815eff";
        };
    };
    readonly disabled: {
        readonly default: {
            readonly light: "#aeaba4";
            readonly dark: "#43403c";
        };
        readonly "on-color": {
            readonly light: "#aeaba4";
            readonly dark: "#31302e";
        };
    };
};
type TextTokens = typeof text;

/**
 * Icon semantic tokens.
 *
 * Same Figma-verbatim naming as `text` — see `./text.ts` for how a
 * variable name maps to a property path — and the same shape, so an
 * icon beside a body string takes the matching rung:
 * `icon.default.b2` sits next to `text.default.b2`.
 *
 * As of this export the accent ladders hold identical *values* to their
 * text counterparts; only `default.subtle` and `disabled['on-color']`
 * differ. The one naming difference is `warning`, which starts at `1`
 * here and `0` on `text` (DESIGNER_QUESTIONS.md #56).
 *
 * Generated from the Figma "component" collection DTCG export
 * (2026-09-09) — never hand-edit.
 */

declare const icon: {
    readonly default: {
        readonly heading: {
            readonly light: "#030303";
            readonly dark: "#fefefd";
        };
        readonly b1: {
            readonly light: "#31302e";
            readonly dark: "#cccac6";
        };
        readonly b2: {
            readonly light: "#6d6b68";
            readonly dark: "#a3a19b";
        };
        readonly b3: {
            readonly light: "#848280";
            readonly dark: "#6d6b68";
        };
        readonly subtle: {
            readonly light: "#aeaba4";
            readonly dark: "#43403c";
        };
        readonly "heading on-color": {
            readonly light: "#fefefd";
            readonly dark: "#0d0d0c";
        };
        readonly "body on-color": {
            readonly light: "#f5f5f3";
            readonly dark: "#242421";
        };
        readonly "caption on-color": {
            readonly light: "#cccac6";
            readonly dark: "#43403c";
        };
        readonly "placeholder on-color": {
            readonly light: "#aeaba4";
            readonly dark: "#a3a19b";
        };
    };
    readonly primary: {
        readonly 1: {
            readonly light: "#262f8e";
            readonly dark: "#aeb3f3";
        };
        readonly 2: {
            readonly light: "#343eb3";
            readonly dark: "#868fee";
        };
        readonly 3: {
            readonly light: "#4949dc";
            readonly dark: "#5f6aea";
        };
        readonly 4: {
            readonly light: "#5f6aea";
            readonly dark: "#4949dc";
        };
    };
    readonly information: {
        readonly 1: {
            readonly light: "#183992";
            readonly dark: "#a4baf6";
        };
        readonly 2: {
            readonly light: "#1c47bf";
            readonly dark: "#7899f2";
        };
        readonly 3: {
            readonly light: "#1f56ec";
            readonly dark: "#4c77ef";
        };
        readonly 4: {
            readonly light: "#4c77ef";
            readonly dark: "#1f56ec";
        };
    };
    readonly success: {
        readonly 1: {
            readonly light: "#073e28";
            readonly dark: "#b1d2c4";
        };
        readonly 2: {
            readonly light: "#035b38";
            readonly dark: "#98c4b2";
        };
        readonly 3: {
            readonly light: "#016f43";
            readonly dark: "#66a88d";
        };
        readonly 4: {
            readonly light: "#338b68";
            readonly dark: "#338b68";
        };
    };
    readonly error: {
        readonly 1: {
            readonly light: "#78053e";
            readonly dark: "#f1cadd";
        };
        readonly 2: {
            readonly light: "#9c034f";
            readonly dark: "#e598be";
        };
        readonly 3: {
            readonly light: "#c00060";
            readonly dark: "#d8659e";
        };
        readonly 4: {
            readonly light: "#cc337f";
            readonly dark: "#cc337f";
        };
    };
    readonly warning: {
        readonly 1: {
            readonly light: "#6d5c1c";
            readonly dark: "#fee384";
        };
        readonly 2: {
            readonly light: "#9e8324";
            readonly dark: "#fedb5c";
        };
        readonly 3: {
            readonly light: "#ceab2c";
            readonly dark: "#fed234";
        };
        readonly 4: {
            readonly light: "#fed234";
            readonly dark: "#fed234";
        };
    };
    readonly orange: {
        readonly 0: {
            readonly light: "#6d451c";
            readonly dark: "#fde9d4";
        };
        readonly 2: {
            readonly light: "#9e6124";
            readonly dark: "#fdd5ac";
        };
        readonly 3: {
            readonly light: "#ce7d2c";
            readonly dark: "#fec184";
        };
        readonly 4: {
            readonly light: "#fe9934";
            readonly dark: "#fead5c";
        };
    };
    readonly purple: {
        readonly 1: {
            readonly light: "#533e9e";
            readonly dark: "#cbbdfd";
        };
        readonly 2: {
            readonly light: "#6a4ece";
            readonly dark: "#b39efe";
        };
        readonly 3: {
            readonly light: "#815eff";
            readonly dark: "#9a7efe";
        };
        readonly 4: {
            readonly light: "#9a7efe";
            readonly dark: "#815eff";
        };
    };
    readonly disabled: {
        readonly default: {
            readonly light: "#aeaba4";
            readonly dark: "#43403c";
        };
        readonly "on-color": {
            readonly light: "#aeaba4";
            readonly dark: "#a3a19b";
        };
    };
};
type IconTokens = typeof icon;

/**
 * Component spacing tokens — aliased to the primitive "Scale" set in
 * Figma, and unchanged since the first sync.
 *
 * Numeric values are pixels and map directly to MUI's spacing helper
 * via the theme. Use these tokens in components/sx rather than raw
 * pixel numbers so future changes propagate cleanly.
 *
 * This is the *component*-scale ladder (4-96px). The page-scale ladder,
 * which resolves differently per breakpoint, lives in `./responsive.ts`.
 *
 * Generated from `light.tokens.json` (Figma DTCG export); kept in
 * sync via the design hand-off process.
 */
declare const spacing: {
    readonly component: {
        readonly none: 0;
        readonly xxs: 4;
        readonly xs: 8;
        readonly sm: 12;
        readonly md: 24;
        readonly lg: 48;
        readonly xl: 64;
        readonly xxl: 96;
    };
};
type SpacingTokens = typeof spacing;

/**
 * Breakpoint-scoped tokens — the Figma "responsive" variable collection,
 * whose two modes are Desktop (1440px frame) and Mobile (440px).
 *
 * Two ladders resolve differently per breakpoint:
 *
 *   - `headings` / `body` — the *page*-scale type ramp used by marketing
 *     and long-form layouts, where a heading shrinks on small screens
 *     (H1 is 80px on desktop, 56px on mobile). Sizes, leading, and
 *     paragraph spacing are all pixels.
 *   - `spacing` — the *page*-scale gap ladder, aliased to the primitive
 *     "Scale" set. The mid rungs halve on mobile (`m` is 48px on
 *     desktop, 32px on mobile); `none`/`xxs`/`xs`/`xl`/`xxl` are shared.
 *
 * Neither replaces its component-scale counterpart: `./typography.ts`
 * holds the component type ramp (13px `b1`, and the `h5`/`h6` rungs this
 * collection has no equivalent for) and `./spacing.ts` the component gap
 * ladder. The two ramps disagree on the shared `b1`/`b2`/`caption` names
 * and on heading leading — see DESIGNER_QUESTIONS.md #27.
 *
 * Generated from the Figma DTCG export (`Desktop.tokens.json` +
 * `Mobile.tokens.json`) — never hand-edit.
 */
declare const responsive: {
    readonly desktop: {
        readonly frameWidth: 1440;
        readonly headings: {
            readonly display: {
                readonly size: 120;
                readonly leading: 128;
                readonly paragraphSpacing: 128;
            };
            readonly h1: {
                readonly size: 80;
                readonly leading: 100;
                readonly paragraphSpacing: 100;
            };
            readonly h2: {
                readonly size: 56;
                readonly leading: 80;
                readonly paragraphSpacing: 80;
            };
            readonly h3: {
                readonly size: 36;
                readonly leading: 52;
                readonly paragraphSpacing: 52;
            };
            readonly h4: {
                readonly size: 24;
                readonly leading: 36;
                readonly paragraphSpacing: 36;
            };
        };
        readonly body: {
            readonly b1: {
                readonly size: 16;
                readonly leading: 24;
                readonly paragraphSpacing: 24;
            };
            readonly b2: {
                readonly size: 14;
                readonly leading: 24;
                readonly paragraphSpacing: 24;
            };
            readonly caption: {
                readonly size: 12;
                readonly leading: 16;
                readonly paragraphSpacing: 16;
            };
        };
        readonly spacing: {
            readonly none: 0;
            readonly xxs: 4;
            readonly xs: 8;
            readonly s: 24;
            readonly m: 48;
            readonly l: 64;
            readonly xl: 96;
            readonly xxl: 128;
        };
    };
    readonly mobile: {
        readonly frameWidth: 440;
        readonly headings: {
            readonly display: {
                readonly size: 80;
                readonly leading: 96;
                readonly paragraphSpacing: 96;
            };
            readonly h1: {
                readonly size: 56;
                readonly leading: 72;
                readonly paragraphSpacing: 72;
            };
            readonly h2: {
                readonly size: 40;
                readonly leading: 52;
                readonly paragraphSpacing: 52;
            };
            readonly h3: {
                readonly size: 28;
                readonly leading: 40;
                readonly paragraphSpacing: 40;
            };
            readonly h4: {
                readonly size: 20;
                readonly leading: 28;
                readonly paragraphSpacing: 28;
            };
        };
        readonly body: {
            readonly b1: {
                readonly size: 16;
                readonly leading: 24;
                readonly paragraphSpacing: 24;
            };
            readonly b2: {
                readonly size: 14;
                readonly leading: 20;
                readonly paragraphSpacing: 20;
            };
            readonly caption: {
                readonly size: 12;
                readonly leading: 16;
                readonly paragraphSpacing: 16;
            };
        };
        readonly spacing: {
            readonly none: 0;
            readonly xxs: 4;
            readonly xs: 8;
            readonly s: 16;
            readonly m: 32;
            readonly l: 48;
            readonly xl: 96;
            readonly xxl: 128;
        };
    };
};
type Breakpoint = keyof typeof responsive;
type ResponsiveTokens = typeof responsive;

/**
 * Elevation / shadow tokens.
 *
 * Three Figma effect styles — `Shadow/small`, `Shadow/medium`,
 * `Shadow/large` — re-read from the `shadows` sheet (node 2080:23678,
 * swatches 953:3033-3035) on 2026-08-16. See DESIGNER_QUESTIONS.md #10:
 *
 *   - `small`  buttons, input focus, slight elevation
 *   - `medium` dropdowns, tooltips, floating elements
 *   - `large`  modals, dialogs, popovers
 *
 * Each is two stacked drop shadows of the same ink, `#161614`: a tight
 * contact layer and a looser ambient one below it. Both are written
 * contact-first, which is Figma's own effect order and also the
 * conventional CSS reading. Order is only a convention here — two
 * translucent layers of one colour composite to the same result either
 * way — so it is worth nothing beyond legibility.
 *
 * Figma stores the alpha as the last byte of an 8-digit hex, so the
 * values are `0x14 = 0.078`, `0x0A = 0.039` and `0x29 = 0.161`. They are
 * rounded to two places, matching how the rest of this file reads.
 *
 * ## The ladder is not geometric, and that is deliberate
 *
 * `small` to `medium` doubles cleanly — every offset and every radius
 * twice the last, both alphas held. `large` does not continue it. It
 * keeps `medium`'s contact geometry and doubles that layer's *ink*
 * instead (0.08 -> 0.16), then drops the ambient layer lower (y4 -> y8)
 * while tightening it (r8 -> r4).
 *
 * So `large`'s widest blur is 4px against `medium`'s 8px, which looks
 * like a transposition and is not one — it is what the sheet draws, and
 * the swatch renders as a darker, more grounded edge rather than a
 * bigger cloud. The rungs climb in contact, not in diffusion. Anyone
 * "fixing" the blur back to 16 would be reverting the design.
 */
declare const elevation: {
    readonly small: "0px 1px 2px 0px rgba(22, 22, 20, 0.08), 0px 2px 4px 0px rgba(22, 22, 20, 0.04)";
    readonly medium: "0px 2px 4px 0px rgba(22, 22, 20, 0.08), 0px 4px 8px 0px rgba(22, 22, 20, 0.04)";
    readonly large: "0px 2px 4px 0px rgba(22, 22, 20, 0.16), 0px 8px 4px 0px rgba(22, 22, 20, 0.04)";
};
type ElevationTokens = typeof elevation;

/**
 * Border-radius tokens.
 *
 * Per the design team, Figma does not define a *semantic* radius
 * layer (no `radius.sm / radius.md / radius.lg`). Designers apply
 * corner radius directly using values from the shared `Scale/*`
 * primitive collection (same one that backs spacing/gap).
 *
 * To give engineers a memorable named scale on top of those raw
 * primitives, this file exposes the same numeric ladder as `spacing`
 * (so both keep parity with Figma's `Scale/*`) plus a `full` token
 * for pill-shaped controls.
 *
 * Note that this ladder is *not* the same set as `spacing.component`
 * despite the shared names: `radius.lg` is 16 and there is no 16 on the
 * spacing ladder at all. That gap is why `Card` carries its 16px padding
 * as a literal rather than a token — see DESIGNER_QUESTIONS.md #31.
 *
 * Confirmed from Figma (node 953:3035):
 *   - card corner radius = 24px (Scale/400)  ->  `radius.xl`
 *
 * That line is contradicted by the Card component set (node 3648:24947,
 * read 11 August), where all eight symbols use `Scale/300` — 16px,
 * `radius.lg`. `Card` follows the component set, on the grounds that a
 * component sheet outranks a swatch board for that component's own
 * geometry. 953:3035 may well be a modal or a panel rather than a card;
 * both readings are recorded here until a designer settles it, and
 * neither number has been deleted from the ladder.
 *
 * Values are pixels.
 */
declare const radius: {
    readonly none: 0;
    readonly xs: 4;
    readonly sm: 8;
    readonly md: 12;
    readonly lg: 16;
    readonly xl: 24;
    readonly full: 9999;
};
type RadiusTokens = typeof radius;
type RadiusKey = keyof typeof radius;

export { type BorderTokens, type Breakpoint, type ColorScale, type ColorShade, type ColorToken, type ElevationTokens, type IconTokens, type RadiusKey, type RadiusTokens, type ResponsiveTokens, type SpacingTokens, type TextTokens, border, colors, elevation, icon, radius, responsive, spacing, text };
