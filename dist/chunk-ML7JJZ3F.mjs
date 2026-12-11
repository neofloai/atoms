import { paired } from './chunk-GMMLRHIJ.mjs';
import { spacing, border, text, surface } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { AppBar, Toolbar } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx } from 'react/jsx-runtime';

var NavbarSizeContext = React.createContext(null);
var NAVBAR_HEIGHT_PX = {
  sm: 48,
  md: 72
};
var NAVBAR_PADDING_INLINE_PX = {
  sm: 16,
  md: spacing.component.md
};
var NAVBAR_BORDER_WIDTH_PX = 1;
var NavbarRoot = styled(AppBar)(({ theme }) => ({
  ...paired(theme, {
    backgroundColor: surface.layers.card2,
    color: text.default.b1,
    borderColor: border.layers.card2
  }),
  borderStyle: "solid",
  borderWidth: 0,
  borderBottomWidth: NAVBAR_BORDER_WIDTH_PX,
  boxShadow: "none",
  backgroundImage: "none"
}));
var NavbarToolbar = styled(Toolbar, {
  shouldForwardProp: (prop) => prop !== "neofloGutters" && prop !== "neofloSize"
})(({ neofloGutters = true, neofloSize = "sm" }) => ({
  minHeight: NAVBAR_HEIGHT_PX[neofloSize],
  paddingInline: neofloGutters ? NAVBAR_PADDING_INLINE_PX[neofloSize] : 0
}));
var Navbar = React.forwardRef(
  ({
    position = "static",
    size = "sm",
    disableGutters = false,
    slotProps,
    children,
    ...rest
  }, ref) => /* @__PURE__ */ jsx(
    NavbarRoot,
    {
      ref,
      position,
      color: "inherit",
      elevation: 0,
      ...rest,
      children: /* @__PURE__ */ jsx(
        NavbarToolbar,
        {
          variant: "dense",
          disableGutters: true,
          neofloGutters: !disableGutters,
          neofloSize: size,
          ...slotProps?.toolbar,
          children: /* @__PURE__ */ jsx(NavbarSizeContext.Provider, { value: size, children })
        }
      )
    }
  )
);
Navbar.displayName = "Navbar";

export { NAVBAR_HEIGHT_PX, Navbar, NavbarSizeContext };
//# sourceMappingURL=chunk-ML7JJZ3F.mjs.map
//# sourceMappingURL=chunk-ML7JJZ3F.mjs.map