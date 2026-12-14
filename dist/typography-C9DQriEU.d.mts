/**
 * Surface semantic tokens.
 *
 * Generated from the Figma "component" collection DTCG export
 * (`light.tokens.json` + `dark.tokens.json`, 2026-08-11). Every leaf is
 * a `{ light, dark }` pair so components automatically pick up the right
 * value when the MUI colour scheme flips.
 *
 * Groups:
 *   - `layers`   -> page background + six nested card surfaces
 *                  (cards 4–6 are "on-color" inverse variants)
 *   - `default`  -> neutral surface + hover/pressed states
 *   - `soft`     -> tinted neutral surface, on the `primary` scale
 *   - `<role>`   -> primary, information, success, error, warning,
 *                  orange, purple — each with default/defaultHover/
 *                  defaultPressed plus subtle/subtleHover/subtlePressed
 *   - `disabled` -> single disabled surface
 *
 * `information` corresponds to MUI's `info` palette role; values are
 * sourced from the `blue` raw scale.
 *
 * The 2026-08-11 export renamed `default`'s three slots to bare tier
 * numbers and completed the `orange`/`purple` ladders, which previously
 * had only a `default` rung with `dark` mirroring `light` as a
 * placeholder. Both are now real per-mode values.
 *
 * Two rungs in that export read as slips rather than intent, and are
 * carried through verbatim rather than second-guessed: `purple.subtle`
 * aliases `primary/50` where every other purple rung sits on the
 * `purple` scale, and `soft`'s three dark values are all
 * `primary/1000` — a flat ladder. See DESIGNER_QUESTIONS.md #28.
 */
interface ModeToken {
    readonly light: string;
    readonly dark: string;
}
declare const surface: {
    readonly layers: {
        readonly page: {
            readonly light: "#fdfdfc";
            readonly dark: "#0f0f0d";
        };
        readonly card1: {
            readonly light: "#fafaf9";
            readonly dark: "#171716";
        };
        readonly card2: {
            readonly light: "#f5f5f3";
            readonly dark: "#1c1c1a";
        };
        readonly card3: {
            readonly light: "#eeeeec";
            readonly dark: "#242421";
        };
        readonly card4OnColor: {
            readonly light: "#171716";
            readonly dark: "#e5e4e1";
        };
        readonly card5OnColor: {
            readonly light: "#242421";
            readonly dark: "#cccac6";
        };
        readonly card6OnColor: {
            readonly light: "#31302e";
            readonly dark: "#bfbcb7";
        };
    };
    readonly default: {
        readonly default: {
            readonly light: "#f5f5f3";
            readonly dark: "#171716";
        };
        readonly defaultHover: {
            readonly light: "#e5e4e1";
            readonly dark: "#1c1c1a";
        };
        readonly defaultPressed: {
            readonly light: "#cccac6";
            readonly dark: "#242421";
        };
    };
    readonly soft: {
        readonly default: {
            readonly light: "#f9f9fc";
            readonly dark: "#111322";
        };
        readonly defaultHover: {
            readonly light: "#f3f4fb";
            readonly dark: "#111322";
        };
        readonly defaultPressed: {
            readonly light: "#e9ebfa";
            readonly dark: "#111322";
        };
    };
    readonly primary: {
        readonly default: {
            readonly light: "#4949dc";
            readonly dark: "#343eb3";
        };
        readonly defaultHover: {
            readonly light: "#5f6aea";
            readonly dark: "#262f8e";
        };
        readonly defaultPressed: {
            readonly light: "#aeb3f3";
            readonly dark: "#1e2363";
        };
        readonly subtle: {
            readonly light: "#f3f4fb";
            readonly dark: "#1e2363";
        };
        readonly subtleHover: {
            readonly light: "#e9ebfa";
            readonly dark: "#262f8e";
        };
        readonly subtlePressed: {
            readonly light: "#d5d8f7";
            readonly dark: "#343eb3";
        };
    };
    readonly information: {
        readonly default: {
            readonly light: "#e7ecfa";
            readonly dark: "#142a66";
        };
        readonly defaultHover: {
            readonly light: "#d1dcf9";
            readonly dark: "#183992";
        };
        readonly defaultPressed: {
            readonly light: "#a4baf6";
            readonly dark: "#1c47bf";
        };
        readonly subtle: {
            readonly light: "#d1dcf9";
            readonly dark: "#0f1422";
        };
        readonly subtleHover: {
            readonly light: "#a4baf6";
            readonly dark: "#111c39";
        };
        readonly subtlePressed: {
            readonly light: "#7899f2";
            readonly dark: "#142a66";
        };
    };
    readonly success: {
        readonly default: {
            readonly light: "#cbe1d7";
            readonly dark: "#0b2117";
        };
        readonly defaultHover: {
            readonly light: "#b1d2c4";
            readonly dark: "#092a1d";
        };
        readonly defaultPressed: {
            readonly light: "#98c4b2";
            readonly dark: "#073e28";
        };
        readonly subtle: {
            readonly light: "#f8faf8";
            readonly dark: "#0c1712";
        };
        readonly subtleHover: {
            readonly light: "#ebf4f0";
            readonly dark: "#0b2117";
        };
        readonly subtlePressed: {
            readonly light: "#cbe1d7";
            readonly dark: "#092a1d";
        };
    };
    readonly error: {
        readonly default: {
            readonly light: "#f7e4ec";
            readonly dark: "#430925";
        };
        readonly defaultHover: {
            readonly light: "#f1cadd";
            readonly dark: "#55082e";
        };
        readonly defaultPressed: {
            readonly light: "#e598be";
            readonly dark: "#78053e";
        };
        readonly subtle: {
            readonly light: "#fcf8f9";
            readonly dark: "#1f0c14";
        };
        readonly subtleHover: {
            readonly light: "#faf0f4";
            readonly dark: "#310a1d";
        };
        readonly subtlePressed: {
            readonly light: "#f7e4ec";
            readonly dark: "#430925";
        };
    };
    readonly warning: {
        readonly default: {
            readonly light: "#fdecac";
            readonly dark: "#3d3414";
        };
        readonly defaultHover: {
            readonly light: "#fee384";
            readonly dark: "#6d5c1c";
        };
        readonly defaultPressed: {
            readonly light: "#fedb5c";
            readonly dark: "#9e8324";
        };
        readonly subtle: {
            readonly light: "#fdf9e8";
            readonly dark: "#19170e";
        };
        readonly subtleHover: {
            readonly light: "#fdf4d4";
            readonly dark: "#252110";
        };
        readonly subtlePressed: {
            readonly light: "#fdecac";
            readonly dark: "#3d3414";
        };
    };
    readonly orange: {
        readonly default: {
            readonly light: "#fde9d4";
            readonly dark: "#3d2914";
        };
        readonly defaultHover: {
            readonly light: "#fdd5ac";
            readonly dark: "#6d451c";
        };
        readonly defaultPressed: {
            readonly light: "#fec184";
            readonly dark: "#9e6124";
        };
        readonly subtle: {
            readonly light: "#fdf8f2";
            readonly dark: "#19140e";
        };
        readonly subtleHover: {
            readonly light: "#fdf3e8";
            readonly dark: "#251b10";
        };
        readonly subtlePressed: {
            readonly light: "#fde9d4";
            readonly dark: "#3d2914";
        };
    };
    readonly purple: {
        readonly default: {
            readonly light: "#f1edfc";
            readonly dark: "#241d3d";
        };
        readonly defaultHover: {
            readonly light: "#e4ddfd";
            readonly dark: "#3b2d6d";
        };
        readonly defaultPressed: {
            readonly light: "#cbbdfd";
            readonly dark: "#533e9e";
        };
        readonly subtle: {
            readonly light: "#f3f4fb";
            readonly dark: "#131118";
        };
        readonly subtleHover: {
            readonly light: "#f1edfc";
            readonly dark: "#191524";
        };
        readonly subtlePressed: {
            readonly light: "#e4ddfd";
            readonly dark: "#241d3d";
        };
    };
    readonly disabled: {
        readonly default: {
            readonly light: "#e5e4e1";
            readonly dark: "#242421";
        };
    };
};
type SurfaceTokens = typeof surface;

/**
 * Typography tokens — the *component*-scale ramp.
 *
 * This is what every component in the library measures against, and it
 * is hand-maintained: it comes from Figma's text styles, which the
 * variable-collection sync (`scripts/sync-design-tokens.mjs`) does not
 * read.
 *
 * `./responsive.ts` carries a second ramp, from the "responsive" variable
 * collection, that reuses these slot names (`b1`, `b2`, `caption`,
 * `h1`-`h4`) at page scale — `b1` is 13px here and 16px there, and the
 * headings all run looser leading. The two are treated as separate ramps;
 * whether they are meant to be is open, see DESIGNER_QUESTIONS.md #27.
 * Nothing here changed in the 2026-08-11 sync.
 *
 * Sourced from the Neoflo Product Design System Figma file
 * (`iDCodnA5uZ14EdttjSMCT1`), synced from the Figma "styles" +
 * "primitive" export (2026-07-29). That sync replaced the product
 * sans (Plus Jakarta Sans) with DM Sans and resolved the type scale
 * that was previously a placeholder — see DESIGNER_QUESTIONS.md #7.
 *
 *   Font families (primitive collection)
 *     - Product:    DM Sans            (Regular, Medium, SemiBold)
 *                   Instrument Serif   (Regular, Italic)
 *                   Scope One          (Regular) — the display serif,
 *                                      added for the chat's greeting in
 *                                      the Revamp UI file
 *     - Mono:       DM Mono            (Regular, Medium) — and this one
 *                   parts company with the primitive collection, which
 *                   still names Space Mono. Space Mono was never hosted,
 *                   so `fontFamilies.product.mono` has been rendering
 *                   the system monospace everywhere it is used; the
 *                   table and grid headers the 11 September sheet redrew
 *                   in DM Mono are the first thing in the system to name
 *                   a monospace and mean it. One mono, self-hosted,
 *                   rather than a declared face and a real one — see
 *                   DESIGNER_QUESTIONS.md #58.
 *     - Marketing:  Clash Grotesk      (Regular, Medium, Bold)
 *                   Instrument Serif   (Regular, Italic)
 *
 *   Type scale (`styles.textStyles`, all DM Sans) — each rung ships a
 *   Medium and Regular cut with identical size/leading; only weight
 *   (and occasionally letter-spacing) differs between the two. The
 *   values below pick whichever cut this system already uses for that
 *   rung (Medium for headings, Regular for body/caption).
 */
/**
 * CSS font-family strings, ready to drop into a theme or `font-family`
 * declaration. The first family in each list is the brand font; the
 * rest are sensible system fallbacks.
 *
 * DM Sans, DM Mono, Instrument Serif and Scope One are all available on
 * Google Fonts and are self-hosted via `@fontsource` (see
 * `src/theme/fonts.ts`). Clash Grotesk is currently hosted on Fontshare
 * (not Google Fonts); it is intentionally not yet wired into
 * `next/font`, so its fallback chain now points at DM Sans (the
 * self-hosted product sans) rather than the retired Plus Jakarta Sans.
 *
 * Each `var()` carries a literal font-name fallback (e.g.
 * `var(--font-dm-sans, "DM Sans")`). The Next.js docs site defines
 * these CSS variables via `next/font`, but other hosts (Vite, CRA) may
 * not. Without the inner fallback an undefined variable makes the
 * whole `font-family` declaration invalid, so the browser drops to its
 * serif default; the literal name keeps the brand font working when
 * the consumer loads it by family name, and otherwise degrades cleanly
 * to the system stack.
 */
declare const fontFamilies: {
    readonly product: {
        readonly sans: "var(--font-dm-sans, \"DM Sans\"), system-ui, -apple-system, sans-serif";
        readonly serif: "var(--font-instrument-serif, \"Instrument Serif\"), Georgia, \"Times New Roman\", serif";
        /**
         * Self-hosted via `@fontsource` (see `src/theme/fonts.ts`), which is
         * new — this used to name Space Mono and fall through to whatever
         * monospace the machine had. Ships Regular and Medium only, so a
         * call site wanting emphasis has 500 and nothing above it.
         */
        readonly mono: "var(--font-dm-mono, \"DM Mono\"), ui-monospace, \"SF Mono\", Menlo, monospace";
        /**
         * Scope One, the display serif: type set large to greet rather than to
         * be read, like the chat's "Good morning" line at `h3` size. Ships
         * Regular only, so pair it with `weight="regular"` — the headings'
         * own Medium cut has no face here and the browser would fake one.
         */
        readonly display: "var(--font-scope-one, \"Scope One\"), Georgia, \"Times New Roman\", serif";
    };
    readonly marketing: {
        readonly sans: "\"Clash Grotesk\", var(--font-dm-sans, \"DM Sans\"), system-ui, sans-serif";
        readonly serif: "var(--font-instrument-serif, \"Instrument Serif\"), Georgia, \"Times New Roman\", serif";
    };
};
/**
 * Numeric font-weight values. Names match the Figma weight variables
 * exactly so designers and engineers share vocabulary. DM Sans ships
 * Regular/Medium/SemiBold (no Bold cut), replacing the old
 * Regular/Medium/Bold ladder.
 */
declare const fontWeights: {
    readonly regular: 400;
    readonly medium: 500;
    readonly semibold: 600;
};
/**
 * Typography slot scale. Sizes are pixels; `letterSpacing` is `em`.
 *
 * Confirmed against the live Figma `styles.textStyles` export — no
 * longer a placeholder (previously DESIGNER_QUESTIONS.md #7).
 */
declare const typography: {
    readonly display: {
        readonly d1: {
            readonly size: 120;
            readonly leading: 128;
            readonly letterSpacing: -0.01;
        };
    };
    readonly headings: {
        readonly h1: {
            readonly size: 80;
            readonly leading: 80;
            readonly letterSpacing: 0;
        };
        readonly h2: {
            readonly size: 56;
            readonly leading: 64;
            readonly letterSpacing: 0;
        };
        readonly h3: {
            readonly size: 36;
            readonly leading: 48;
            readonly letterSpacing: 0;
        };
        readonly h4: {
            readonly size: 24;
            readonly leading: 32;
            readonly letterSpacing: -0.01;
        };
        readonly h5: {
            readonly size: 20;
            readonly leading: 28;
            readonly letterSpacing: -0.01;
        };
        readonly h6: {
            readonly size: 16;
            readonly leading: 24;
            readonly letterSpacing: -0.01;
        };
    };
    readonly body: {
        /**
         * One rung above `b1`, for text a person reads or writes at length in
         * a conversation: the chat's composer, its suggested prompts and the
         * user's own message. Comes from the Revamp UI chat frames, which set
         * this text at 14/22 with -1% tracking, the same tracking as `b1`.
         */
        readonly b0: {
            readonly size: 14;
            readonly leading: 22;
            readonly letterSpacing: -0.01;
        };
        readonly b1: {
            readonly size: 13;
            readonly leading: 20;
            readonly letterSpacing: -0.01;
        };
        readonly b2: {
            readonly size: 12;
            readonly leading: 16;
            readonly letterSpacing: 0;
        };
        readonly caption: {
            readonly size: 10;
            readonly leading: 12;
            readonly letterSpacing: 0.002;
        };
    };
};
type FontFamilies = typeof fontFamilies;
type FontWeights = typeof fontWeights;
type TypographyTokens = typeof typography;

export { type FontFamilies as F, type ModeToken as M, type SurfaceTokens as S, type TypographyTokens as T, type FontWeights as a, fontFamilies as b, fontWeights as f, surface as s, typography as t };
