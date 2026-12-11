import { paired } from './chunk-GMMLRHIJ.mjs';
import { typography, spacing, fontWeights, elevation, radius, surface, text } from './chunk-DMWQFVEP.mjs';
import { tooltipClasses, Tooltip as Tooltip$1 } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx } from 'react/jsx-runtime';

var BUBBLE_TYPE = {
  size: typography.body.b2.size,
  leading: typography.body.b1.leading,
  /** Not on the ladder. 0.48px at 12px, straight off the sheet. */
  letterSpacing: 0.04
};
var MAX_WIDTH = 300 + 2 * spacing.component.sm;
var ARROW_WIDTH = spacing.component.sm;
function TooltipBase({ arrow = true, className, classes, ...rest }) {
  return /* @__PURE__ */ jsx(
    Tooltip$1,
    {
      ...rest,
      arrow,
      classes: {
        ...classes,
        popper: [classes?.popper, className].filter(Boolean).join(" ")
      }
    }
  );
}
TooltipBase.displayName = "TooltipBase";
var Tooltip = styled(TooltipBase)(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    maxWidth: MAX_WIDTH,
    padding: `${spacing.component.xs}px ${spacing.component.sm}px`,
    borderRadius: radius.sm,
    /*
     * The sheet draws three stacked 1-2px shadows at 6-10% off the
     * `shadow/tint/*` variables, which read as a hairline edge rather
     * than elevation and are not on the token scale. `elevation.medium`
     * is the effect style the design team named for "dropdowns,
     * tooltips, floating elements" (DESIGNER_QUESTIONS.md #10) and is
     * what `Menu` already floats on, so the two overlay surfaces agree.
     * The conflict between the two designer sources is #34.
     */
    boxShadow: elevation.medium,
    fontSize: BUBBLE_TYPE.size,
    lineHeight: `${BUBBLE_TYPE.leading}px`,
    letterSpacing: `${BUBBLE_TYPE.letterSpacing}em`,
    // The sheet sets 55 Roman; MUI's default is `fontWeightMedium`.
    fontWeight: fontWeights.regular,
    ...paired(theme, {
      backgroundColor: surface.layers.card6OnColor,
      color: text.default["heading on-color"]
    })
  },
  /*
   * The tip paints from `currentColor`, so it takes `color` rather than
   * a background and stays welded to the bubble's fill in both schemes.
   */
  [`& .${tooltipClasses.arrow}`]: {
    fontSize: ARROW_WIDTH,
    ...paired(theme, { color: surface.layers.card6OnColor })
  }
}));
Tooltip.displayName = "Tooltip";

export { Tooltip };
//# sourceMappingURL=chunk-FJUX7NXY.mjs.map
//# sourceMappingURL=chunk-FJUX7NXY.mjs.map