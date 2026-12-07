import { Menu } from './chunk-FB33PY74.mjs';
import { CaretDownIcon } from './chunk-GTTQ34DC.mjs';
import { GoogleLogoColorIcon } from './chunk-M6SRSI3J.mjs';
import { splitDividerStyles, splitRingStyles, socialStyles, appearanceStyles, OUTLINE_BORDER_WIDTH_PX } from './chunk-RXTKMZMT.mjs';
import { typography, spacing, fontWeights, fontFamilies, radius } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { Button as Button$1 } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx, jsxs, Fragment } from 'react/jsx-runtime';

var muiVariantMap = {
  contained: "contained",
  outline: "outlined",
  // `social` carries a border, so it takes the outlined variant's box
  // even though it also paints a fill.
  social: "outlined",
  text: "text"
};
var muiSizeMap = {
  sm: "small",
  md: "medium",
  lg: "large",
  // MUI stops at `large`; the geometry is all ours either way.
  xl: "large"
};
var INLINE_INSET_LG_PX = 16;
var sizeMetrics = {
  // The page-level size: the 48px button that sits beside a page title.
  // It began life as a gradient `prominent` appearance (Revamp UI sheet,
  // node 1367:48486); the gradient was dropped and the geometry kept, so
  // it is now just the top rung — 12 + 24 + 12 on the h6 leading, the
  // same arithmetic as the rest — and takes every role and appearance.
  xl: {
    height: 48,
    inline: spacing.component.sm,
    icon: 20,
    label: typography.headings.h6
  },
  lg: {
    height: 40,
    inline: INLINE_INSET_LG_PX,
    icon: 20,
    label: typography.headings.h6
  },
  md: {
    height: 32,
    inline: spacing.component.sm,
    icon: 16,
    label: typography.body.b1
  },
  sm: {
    height: 28,
    inline: spacing.component.xs,
    icon: 16,
    label: typography.body.b1
  }
};
function blockPaddingFor(size) {
  const { height, label } = sizeMetrics[size];
  return (height - label.leading) / 2;
}
var TEXT_PADDING_INLINE_PX = spacing.component.xs;
function isBordered(appearance) {
  return appearance === "outline" || appearance === "social";
}
function paddingFor(size, appearance) {
  const inset = isBordered(appearance) ? OUTLINE_BORDER_WIDTH_PX : 0;
  const inline = appearance === "text" ? TEXT_PADDING_INLINE_PX : sizeMetrics[size].inline;
  return {
    paddingBlock: blockPaddingFor(size) - inset,
    paddingInline: inline - inset
  };
}
var SOCIAL_ICON_PX = 16;
function iconPxFor(size, appearance) {
  if (appearance === "social") return SOCIAL_ICON_PX;
  return sizeMetrics[size].icon;
}
function metricsFor(size, appearance) {
  const { height, label } = sizeMetrics[size];
  const icon = iconPxFor(size, appearance);
  return {
    minHeight: height,
    label,
    icon: { width: icon, height: icon }
  };
}
function splitGeometry(size, appearance, half) {
  const inline = appearance === "text" ? TEXT_PADDING_INLINE_PX : sizeMetrics[size].inline;
  const inset = isBordered(appearance) ? OUTLINE_BORDER_WIDTH_PX : 0;
  if (half === "start") {
    return {
      box: {
        borderStartEndRadius: 0,
        borderEndEndRadius: 0,
        paddingInlineEnd: inline
      },
      borders: inset ? { borderInlineEndWidth: 0 } : {}
    };
  }
  return {
    box: {
      borderStartStartRadius: 0,
      borderEndStartRadius: 0,
      minWidth: 0,
      flexShrink: 0,
      paddingInlineStart: inline,
      paddingInlineEnd: inline - inset
    },
    borders: inset ? { borderInlineStartWidth: 0 } : {}
  };
}
var StyledButton = styled(Button$1, {
  shouldForwardProp: (prop) => prop !== "neofloVariant" && prop !== "neofloAppearance" && prop !== "neofloSize" && prop !== "neofloSplit"
})(({
  theme,
  neofloVariant,
  neofloAppearance,
  neofloSize,
  neofloSplit
}) => {
  const { minHeight, label, icon } = metricsFor(neofloSize, neofloAppearance);
  const split = neofloSplit && splitGeometry(neofloSize, neofloAppearance, neofloSplit);
  const colours = appearanceFor(
    theme,
    neofloVariant,
    neofloAppearance,
    neofloSplit !== void 0
  );
  return {
    // 4px (`Scale/100`). The 11 August update took both action controls
    // off the stadium radius this shipped with (DESIGNER_QUESTIONS.md
    // #19); this tightens it one more rung, to the radius `Tag` draws.
    // `IconButton` and `ToggleButton` still sit at 8px, so a square icon
    // button beside a button no longer matches — see #57.
    borderRadius: radius.xs,
    fontFamily: fontFamilies.product.sans,
    fontSize: label.size,
    fontWeight: fontWeights.medium,
    lineHeight: `${label.leading}px`,
    letterSpacing: `${label.letterSpacing}em`,
    textTransform: "none",
    boxShadow: "none",
    gap: spacing.component.xs,
    "&:hover": { boxShadow: "none" },
    "& .MuiButton-startIcon, & .MuiButton-endIcon": {
      margin: 0
    },
    "& .MuiButton-startIcon > *, & .MuiButton-endIcon > *": { ...icon },
    minHeight,
    ...paddingFor(neofloSize, neofloAppearance),
    ...colours,
    // After the colours: `outline` sets all four border widths, and the
    // halves take theirs back.
    ...split && {
      ...split.box,
      ...split.borders,
      "&.Mui-disabled": {
        ...colours["&.Mui-disabled"],
        ...split.borders
      }
    },
    ...neofloSplit === "end" && {
      ...splitDividerStyles(
        theme,
        neofloVariant,
        neofloAppearance,
        icon.height
      ),
      // The menu's backdrop takes the pointer while it is open, so the
      // caret would drop back to rest under it. Holding the hover fill
      // keeps it reading as the thing that opened the menu.
      '&[aria-expanded="true"]': colours["&:hover"]
    }
  };
});
var SplitGroup = styled("div", {
  shouldForwardProp: (prop) => prop !== "neofloVariant" && prop !== "neofloFullWidth"
})(
  ({ theme, neofloVariant, neofloFullWidth }) => ({
    display: neofloFullWidth ? "flex" : "inline-flex",
    verticalAlign: "middle",
    width: neofloFullWidth ? "100%" : void 0,
    borderRadius: radius.xs,
    ...splitRingStyles(theme, neofloVariant)
  })
);
function appearanceFor(theme, variant, appearance, split) {
  if (appearance === "social") return socialStyles(theme);
  return appearanceStyles(theme, variant, appearance, "button", {
    ring: !split
  });
}
function defaultSizeFor(appearance) {
  return appearance === "social" ? "lg" : "md";
}
function leadingIconFor(appearance, startIcon) {
  if (appearance !== "social" || startIcon !== void 0) return startIcon;
  return /* @__PURE__ */ jsx(GoogleLogoColorIcon, {});
}
var Button = React.forwardRef(
  ({
    variant = "primary",
    appearance = "contained",
    size: sizeProp,
    startIcon,
    menu,
    menuLabel = "More options",
    ...rest
  }, ref) => {
    const size = sizeProp ?? defaultSizeFor(appearance);
    const [open, setOpen] = React.useState(false);
    const groupRef = React.useRef(null);
    const menuId = React.useId();
    const shared = {
      variant: muiVariantMap[appearance],
      size: muiSizeMap[size],
      disableElevation: true,
      neofloVariant: variant,
      neofloAppearance: appearance,
      neofloSize: size
    };
    if (!menu || appearance === "social") {
      return /* @__PURE__ */ jsx(
        StyledButton,
        {
          ref,
          ...shared,
          startIcon: leadingIconFor(appearance, startIcon),
          ...rest
        }
      );
    }
    const { className, style, sx, fullWidth, disabled, ...action } = rest;
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsxs(
        SplitGroup,
        {
          ref: groupRef,
          className,
          style,
          sx,
          neofloVariant: variant,
          neofloFullWidth: fullWidth,
          children: [
            /* @__PURE__ */ jsx(
              StyledButton,
              {
                ref,
                ...shared,
                neofloSplit: "start",
                startIcon,
                fullWidth,
                disabled,
                ...action
              }
            ),
            /* @__PURE__ */ jsx(
              StyledButton,
              {
                ...shared,
                neofloSplit: "end",
                startIcon: /* @__PURE__ */ jsx(CaretDownIcon, {}),
                "aria-label": menuLabel,
                "aria-haspopup": "menu",
                "aria-expanded": open,
                "aria-controls": open ? menuId : void 0,
                disabled: disabled || Boolean(action.loading),
                onClick: () => setOpen(true)
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsx(
        Menu,
        {
          id: menuId,
          anchorEl: groupRef.current,
          open,
          onClose: () => setOpen(false),
          onClick: (event) => {
            const target = event.target;
            if (target.closest('[role="menuitem"]:not([aria-disabled="true"])')) {
              setOpen(false);
            }
          },
          anchorOrigin: { vertical: "bottom", horizontal: "right" },
          transformOrigin: { vertical: "top", horizontal: "right" },
          children: menu
        }
      )
    ] });
  }
);
Button.displayName = "Button";

export { Button };
//# sourceMappingURL=chunk-K4PKN2KR.mjs.map
//# sourceMappingURL=chunk-K4PKN2KR.mjs.map