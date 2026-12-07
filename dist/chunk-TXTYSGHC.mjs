import { appearanceStyles } from './chunk-RXTKMZMT.mjs';
import { radius } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { IconButton as IconButton$1 } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx } from 'react/jsx-runtime';

var sizeStyles = {
  lg: {
    width: 44,
    height: 44,
    padding: 0
  },
  md: {
    width: 36,
    height: 36,
    padding: 0
  },
  sm: {
    width: 32,
    height: 32,
    padding: 0
  }
};
var iconSizeStyles = {
  lg: { width: 24, height: 24 },
  md: { width: 24, height: 24 },
  sm: { width: 16, height: 16 }
};
var StyledIconButton = styled(IconButton$1, {
  shouldForwardProp: (prop) => prop !== "neofloVariant" && prop !== "neofloAppearance" && prop !== "neofloSize"
})(
  ({ theme, neofloVariant, neofloAppearance, neofloSize }) => ({
    // 8px (`Scale/200`), matching Button. Its own component set moved
    // off the circle in the same 11 August update (node 983:17629),
    // so this is not just inherited from Button's shape.
    borderRadius: radius.sm,
    ...sizeStyles[neofloSize],
    // Direct-child selector only -- the loading spinner's `<svg>` is
    // nested several levels deep and must keep its own default size.
    "& > svg": iconSizeStyles[neofloSize],
    ...appearanceStyles(theme, neofloVariant, neofloAppearance, "iconButton"),
    // MUI hides the glyph behind the spinner via `color: transparent`
    // on this class, but it loses to the `&.Mui-disabled` colour above
    // (loading also sets `disabled`) since both rules tie on
    // specificity and this one is declared first. Re-declaring it last
    // restores the intended precedence.
    "&.MuiIconButton-loading": { color: "transparent" }
  })
);
var IconButton = React.forwardRef(
  ({ variant = "primary", appearance = "contained", size = "md", ...rest }, ref) => /* @__PURE__ */ jsx(
    StyledIconButton,
    {
      ref,
      neofloVariant: variant,
      neofloAppearance: appearance,
      neofloSize: size,
      ...rest
    }
  )
);
IconButton.displayName = "IconButton";

export { IconButton };
//# sourceMappingURL=chunk-TXTYSGHC.mjs.map
//# sourceMappingURL=chunk-TXTYSGHC.mjs.map