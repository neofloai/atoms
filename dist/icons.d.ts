export * from '@phosphor-icons/react';
import * as react_jsx_runtime from 'react/jsx-runtime';
import { SVGProps } from 'react';

/**
 * Google's four-colour "G", for the sign-in button that carries it.
 *
 * ## Why this is not a Phosphor icon
 *
 * Phosphor ships a `GoogleLogoIcon`, and it is the wrong mark for this
 * job: a single monochrome path that takes `currentColor`, drawn to sit
 * in a row of interface glyphs. A "Continue with Google" button has to
 * show the actual brand mark in the actual brand colours — that is the
 * point of it, and it is what Google's own sign-in guidance requires.
 * So this is a hand-held asset rather than a barrel export, and its
 * four fills are literals rather than tokens: they are someone else's
 * colours and the theme has no business moving them.
 *
 * It is also why the name is `GoogleLogoColorIcon` rather than
 * `GoogleLogoIcon`. The Phosphor name is still exported from this
 * subpath and still resolves; shadowing it would have made
 * `import { GoogleLogoIcon }` mean two different marks depending on
 * which version a consumer had.
 *
 * The paths are the Figma asset unmodified (node 4149:5559). The viewBox
 * is not the asset's, though, and that is deliberate: the Figma icon is
 * a frame with the mark inset 1/12 of its size on every side, so a 16px
 * icon shows a 13.33px G with 1.33px of air around it. The exported
 * vector is tight to its paths, and shipping it as-is made the G fill
 * its slot edge to edge — visibly larger than the sheet, and crowding
 * the label. So the paths keep their 16.667-unit extents and the viewBox
 * puts them back in a 20-unit frame, `20 / 12` in from each edge: the
 * same construction the Figma component uses and that every Phosphor
 * icon carries in its own 256 grid.
 *
 * ## Sizing
 *
 * `size` is a convenience for a bare call site. Inside a `Button` it is
 * overridden: the control sets `width` and `height` on whatever sits in
 * its icon slot, so the mark follows the button's own ladder without
 * the caller passing anything.
 *
 * @example
 * <Button appearance="social" fullWidth startIcon={<GoogleLogoColorIcon />}>
 *   Continue with Google
 * </Button>
 */
declare function GoogleLogoColorIcon({ size, ...rest }: Omit<SVGProps<SVGSVGElement>, 'children'> & {
    /** Width and height in pixels. @default 24 */
    size?: number | string;
}): react_jsx_runtime.JSX.Element;
declare namespace GoogleLogoColorIcon {
    var displayName: string;
}

export { GoogleLogoColorIcon };
