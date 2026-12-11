import { paired, tokenMarks } from './chunk-GMMLRHIJ.mjs';
import { icon, surface, radius } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { CircularProgress as CircularProgress$1, circularProgressClasses, LinearProgress as LinearProgress$1, linearProgressClasses } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx } from 'react/jsx-runtime';

// src/components/Progress/progressTokens.ts
var muiColorMap = {
  primary: "primary",
  secondary: "secondary",
  success: "success",
  error: "error",
  warning: "warning",
  information: "info"
};
var indicatorTokens = {
  primary: icon.primary[3],
  secondary: icon.default.b1,
  success: icon.success[3],
  error: icon.error[3],
  warning: icon.warning[3],
  information: icon.information[3]
};
var TRACK_TOKEN = surface.default.defaultPressed;
var StyledCircularProgress = styled(CircularProgress$1, {
  shouldForwardProp: (prop) => prop !== "neofloColor"
})(({ theme, neofloColor }) => {
  const caps = {
    [`& .${circularProgressClasses.circle}`]: {
      strokeLinecap: "round"
    }
  };
  if (neofloColor === "inherit") return caps;
  return {
    ...caps,
    /*
     * `&.root` (0,2,0) rather than a bare declaration, so this outranks
     * the prop-keyed `variants` MUI declares inside the root slot's own
     * class (0,1,0) regardless of the order Emotion emits them in.
     */
    [`&.${circularProgressClasses.root}`]: paired(theme, {
      color: indicatorTokens[neofloColor]
    }),
    /*
     * Only mounted when `enableTrackSlot` is set. `opacity: 1` because
     * the token is already the colour the design system wants — MUI's
     * 12% of `currentColor` would fade a real token down to nothing.
     */
    [`& .${circularProgressClasses.track}`]: {
      opacity: 1,
      ...paired(theme, { stroke: TRACK_TOKEN })
    }
  };
});
var CircularProgress = React.forwardRef(({ color = "primary", ...rest }, ref) => /* @__PURE__ */ jsx(
  StyledCircularProgress,
  {
    ref,
    color: color === "inherit" ? "inherit" : muiColorMap[color],
    neofloColor: color,
    ...rest
  }
));
CircularProgress.displayName = "CircularProgress";
var dashedDots = (color) => `radial-gradient(${color} 0%, ${color} 16%, transparent 42%)`;
var StyledLinearProgress = styled(LinearProgress$1, {
  shouldForwardProp: (prop) => prop !== "neofloColor"
})(({ theme, neofloColor }) => {
  const rounding = {
    [`& .${linearProgressClasses.bar}`]: {
      borderRadius: radius.full
    }
  };
  if (neofloColor === "inherit") {
    return {
      ...rounding,
      [`&.${linearProgressClasses.root}`]: { borderRadius: radius.full }
    };
  }
  const indicator = indicatorTokens[neofloColor];
  return {
    ...rounding,
    /*
     * `&.root` (0,2,0) rather than a bare declaration, so this outranks
     * the prop-keyed `variants` MUI declares inside the root slot's own
     * class (0,1,0) regardless of the order Emotion emits them in. The
     * same applies to every rule below: a wrapper's descendant selector
     * is (0,2,0) against MUI's (0,1,0).
     */
    [`&.${linearProgressClasses.root}`]: {
      borderRadius: radius.full,
      ...paired(theme, { backgroundColor: TRACK_TOKEN })
    },
    /*
     * `buffer` is the one variant whose root is *not* the track: MUI
     * makes it transparent and draws the remainder as dots instead, so
     * the rule above has to be taken back. (0,3,0) rather than relying
     * on source order, because the rule it has to beat carries a dark
     * block of its own.
     */
    [`&.${linearProgressClasses.buffer}.${linearProgressClasses.root}`]: {
      backgroundColor: "transparent"
    },
    [`& .${linearProgressClasses.dashed}`]: {
      ...paired(theme, {
        backgroundImage: {
          light: dashedDots(TRACK_TOKEN.light),
          dark: dashedDots(TRACK_TOKEN.dark)
        }
      }),
      // The dots are drawn from the track token; name it for the inspector.
      ...tokenMarks({ backgroundImage: TRACK_TOKEN })
    },
    /*
     * The filled bar. `bar1` is the value in every variant; `bar2` is
     * the second indeterminate sweep, so it takes the same colour —
     * except under `buffer`, where it is the buffered-but-not-yet-real
     * portion and drops to the track token. Solid track colour against
     * dotted track colour is MUI's own distinction, and it works: a
     * solid bar reads as further along than a dotted one at the same
     * colour.
     */
    [`& .${linearProgressClasses.bar1}, & .${linearProgressClasses.bar2}`]: paired(theme, { backgroundColor: indicator }),
    [`&.${linearProgressClasses.buffer} .${linearProgressClasses.bar2}`]: paired(theme, { backgroundColor: TRACK_TOKEN })
  };
});
var LinearProgress = React.forwardRef(({ color = "primary", ...rest }, ref) => /* @__PURE__ */ jsx(
  StyledLinearProgress,
  {
    ref,
    color: color === "inherit" ? "inherit" : muiColorMap[color],
    neofloColor: color,
    ...rest
  }
));
LinearProgress.displayName = "LinearProgress";

export { CircularProgress, LinearProgress };
//# sourceMappingURL=chunk-WMRFQNDO.mjs.map
//# sourceMappingURL=chunk-WMRFQNDO.mjs.map