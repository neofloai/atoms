import { paired } from './chunk-GMMLRHIJ.mjs';
import { icon, text, surface, typography, fontWeights, fontFamilies, radius, spacing } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { Badge as Badge$1, badgeClasses } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx } from 'react/jsx-runtime';

var muiColorMap = {
  primary: "primary",
  secondary: "secondary",
  success: "success",
  error: "error",
  warning: "warning",
  information: "info"
};
var roleTokens = {
  primary: {
    fill: surface.primary.default,
    ink: text.default["heading on-color"],
    mark: icon.primary[3]
  },
  secondary: {
    fill: surface.default.default,
    ink: text.default.b1,
    mark: icon.default.b1
  },
  success: {
    fill: surface.success.default,
    ink: text.success[2],
    mark: icon.success[3]
  },
  error: {
    fill: surface.error.default,
    ink: text.error[2],
    mark: icon.error[3]
  },
  warning: {
    fill: surface.warning.default,
    ink: text.warning[2],
    mark: icon.warning[3]
  },
  information: {
    fill: surface.information.default,
    ink: text.information[2],
    mark: icon.information[3]
  }
};
var COUNT_SIZE_PX = 20;
var DOT_SIZE_PX = 8;
var StyledBadge = styled(Badge$1, {
  shouldForwardProp: (prop) => prop !== "neofloColor"
})(({ theme, neofloColor }) => {
  const role = roleTokens[neofloColor];
  return {
    // Only the badge itself is restyled. The root stays MUI's
    // `inline-flex` wrapper, and the badge keeps MUI's absolute
    // positioning, its `--Badge-inset` / `--Badge-translate` variables
    // (written as inline styles from `anchorOrigin` + `overlap`), its
    // `zIndex: 1`, and its scale-out transition for `invisible`.
    [`& .${badgeClasses.badge}`]: {
      height: COUNT_SIZE_PX,
      minWidth: COUNT_SIZE_PX,
      // MUI pads `0 6px`; 6 is not on the spacing ladder, and at 4 a
      // two-digit count still clears `minWidth`.
      padding: `0 ${spacing.component.xxs}px`,
      borderRadius: radius.full,
      fontFamily: fontFamilies.product.sans,
      fontSize: typography.body.b2.size,
      fontWeight: fontWeights.medium,
      letterSpacing: `${typography.body.b2.letterSpacing}em`,
      ...paired(theme, { backgroundColor: role.fill, color: role.ink })
    },
    // Same (0,2,0) weight as the rule above, so this would win on order
    // alone; the extra class makes it (0,3,0) and independent of the
    // order Emotion happens to emit them in.
    [`& .${badgeClasses.badge}.${badgeClasses.dot}`]: {
      height: DOT_SIZE_PX,
      minWidth: DOT_SIZE_PX,
      padding: 0,
      ...paired(theme, { backgroundColor: role.mark })
    }
  };
});
var Badge = React.forwardRef(
  ({ color = "primary", ...rest }, ref) => /* @__PURE__ */ jsx(
    StyledBadge,
    {
      ref,
      color: muiColorMap[color],
      neofloColor: color,
      ...rest
    }
  )
);
Badge.displayName = "Badge";

export { Badge };
//# sourceMappingURL=chunk-BM6ZYFL4.mjs.map
//# sourceMappingURL=chunk-BM6ZYFL4.mjs.map