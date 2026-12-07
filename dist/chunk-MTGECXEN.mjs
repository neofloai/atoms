import { FOCUS_RING_WIDTH_PX, paired } from './chunk-RXTKMZMT.mjs';
import { text, radius } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { Link, linkClasses } from '@mui/material';
import { jsx } from 'react/jsx-runtime';

var roleTokens = {
  primary: { rest: text.primary[1], hover: text.primary[2] },
  secondary: { rest: text.default.b1, hover: text.default.b2 },
  success: { rest: text.success[1], hover: text.success[2] },
  error: { rest: text.error[1], hover: text.error[2] },
  warning: { rest: text.warning[0], hover: text.warning[2] },
  information: {
    rest: text.information[1],
    hover: text.information[2]
  }
};
var muiColorMap = {
  primary: "primary",
  secondary: "secondary",
  success: "success",
  error: "error",
  warning: "warning",
  information: "info",
  inherit: "inherit"
};
var FOCUS_RING_OFFSET_PX = 2;
var UNDERLINE_REST_OPACITY_PCT = 40;
var RESTING_UNDERLINE = `color-mix(in srgb, currentColor ${UNDERLINE_REST_OPACITY_PCT}%, transparent)`;
var INK_VAR = "--neoflo-link-ink";
function linkStyles(theme, color) {
  const role = color === "inherit" ? null : roleTokens[color];
  return {
    ...role ? { ...paired(theme, { [INK_VAR]: role.rest }), color: `var(${INK_VAR})` } : null,
    textDecorationColor: RESTING_UNDERLINE,
    // `from-font` takes the thickness and the offset the typeface itself
    // specifies, which keeps the line clear of descenders at 13px.
    textDecorationThickness: "from-font",
    textUnderlinePosition: "from-font",
    "&:hover": {
      ...role ? paired(theme, { [INK_VAR]: role.hover }) : null,
      // The hover signal: the line firms up to the link's own ink.
      //
      // MUI writes this as `textDecorationColor: inherit`, which lands in
      // the same place by a longer route — the parent's computed value is
      // normally the `currentcolor` keyword, and inheriting a keyword
      // re-resolves it against this element. Measured, MUI's hovered line
      // is its own ink, not the paragraph's. It is restated as
      // `currentColor` for two reasons: it says what it means, and it
      // does not quietly pick up an ancestor that set an explicit
      // `text-decoration-color`. It is also load-bearing for
      // `underline="hover"`, where MUI adds the line but no colour rule,
      // so without this the line would appear at 40% and stay there.
      textDecorationColor: "currentColor"
    },
    [`&.${linkClasses.focusVisible}`]: {
      outline: `${FOCUS_RING_WIDTH_PX}px solid currentColor`,
      outlineOffset: `${FOCUS_RING_OFFSET_PX}px`,
      // A string, not `radius.xs`. In `sx`, `borderRadius` is a system
      // prop and a bare number is a *multiplier* of
      // `theme.shape.borderRadius` — `4` would render 32px.
      borderRadius: `${radius.xs}px`
    }
  };
}
var LinkBase = React.forwardRef(function Link$1({ color = "primary", sx, ...rest }, ref) {
  return /* @__PURE__ */ jsx(
    Link,
    {
      ref,
      color: muiColorMap[color],
      ...rest,
      sx: [(t) => linkStyles(t, color), ...Array.isArray(sx) ? sx : [sx]]
    }
  );
});
LinkBase.displayName = "Link";
var Link2 = LinkBase;

export { Link2 as Link };
//# sourceMappingURL=chunk-MTGECXEN.mjs.map
//# sourceMappingURL=chunk-MTGECXEN.mjs.map