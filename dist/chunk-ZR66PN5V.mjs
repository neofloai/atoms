import { paired } from './chunk-GMMLRHIJ.mjs';
import { typography, spacing, border, text, surface, radius, fontWeights, fontFamilies } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { Chip } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx, jsxs, Fragment } from 'react/jsx-runtime';

var TAG_BORDER_WIDTH_PX = 1;
var TAG_ICON_PX = 12;
var MD_LABEL_TRACKING_EM = -0.01;
var SM_LABEL_TYPE = { size: 11, leading: 14 };
var SM_PADDING_Y_PX = 2;
var sizeStyles = {
  md: {
    height: 20,
    paddingBlock: spacing.component.xxs - TAG_BORDER_WIDTH_PX,
    fontSize: typography.body.b2.size,
    lineHeight: `${typography.body.b2.leading}px`,
    letterSpacing: `${MD_LABEL_TRACKING_EM}em`
  },
  sm: {
    height: 18,
    paddingBlock: SM_PADDING_Y_PX - TAG_BORDER_WIDTH_PX,
    fontSize: SM_LABEL_TYPE.size,
    lineHeight: `${SM_LABEL_TYPE.leading}px`,
    letterSpacing: 0
  }
};
var roleTokens = {
  secondary: {
    bg: surface.layers.card3,
    text: text.default.b2,
    border: border.default.default
  },
  primary: {
    bg: surface.primary.subtleHover,
    text: text.primary[3],
    border: border.primary.defaultHover
  },
  warning: {
    bg: surface.warning.subtleHover,
    text: text.warning[0],
    border: border.warning.defaultHover
  },
  purple: {
    bg: surface.purple.default,
    text: text.purple[2],
    border: surface.purple.defaultPressed
  },
  success: {
    bg: surface.success.subtleHover,
    text: text.success[4],
    outlineText: text.success[3],
    border: border.success.defaultHover
  },
  orange: {
    bg: surface.orange.default,
    text: text.orange[2],
    border: surface.orange.defaultPressed
  },
  error: {
    bg: surface.error.subtlePressed,
    text: text.error[4],
    outlineText: text.error[3],
    border: border.error.defaultHover
  },
  information: {
    bg: surface.information.default,
    text: text.information[3],
    border: border.information.defaultHover
  }
};
function asModeToken(value) {
  return typeof value === "string" ? { light: value, dark: value } : value;
}
function colourStyles(theme, variant, appearance, colors) {
  const role = roleTokens[variant];
  const outline = appearance === "outline";
  const roleInk = outline ? role.outlineText ?? role.text : role.text;
  const fill = colors?.bg ? asModeToken(colors.bg) : role.bg;
  const ink = colors?.text ? asModeToken(colors.text) : roleInk;
  const line = colors?.border ? asModeToken(colors.border) : role.border;
  return {
    // Left out of `paired` when contained, so the literal holds in both
    // schemes rather than only in light.
    borderColor: "transparent",
    ...paired(theme, {
      backgroundColor: fill,
      color: ink,
      ...outline ? { borderColor: line } : {}
    })
  };
}
var StyledTag = styled(Chip, {
  shouldForwardProp: (prop) => prop !== "neofloVariant" && prop !== "neofloAppearance" && prop !== "neofloSize" && prop !== "neofloColors"
})(
  ({ theme, neofloVariant, neofloAppearance, neofloSize, neofloColors }) => ({
    fontFamily: fontFamilies.product.sans,
    fontWeight: fontWeights.medium,
    paddingInline: spacing.component.xxs - TAG_BORDER_WIDTH_PX,
    gap: spacing.component.xxs,
    borderRadius: radius.xs,
    borderWidth: TAG_BORDER_WIDTH_PX,
    borderStyle: "solid",
    ...sizeStyles[neofloSize],
    "& .MuiChip-label": {
      display: "inline-flex",
      alignItems: "center",
      gap: spacing.component.xxs,
      padding: 0
    },
    "& .MuiChip-icon": {
      width: TAG_ICON_PX,
      height: TAG_ICON_PX,
      margin: 0,
      color: "inherit"
    },
    ...colourStyles(theme, neofloVariant, neofloAppearance, neofloColors)
  })
);
var TagText = styled("span")({
  overflow: "hidden",
  textOverflow: "ellipsis"
});
var TagEndIcon = styled("span")({
  display: "inline-flex",
  flexShrink: 0,
  color: "inherit",
  "& > svg": { width: TAG_ICON_PX, height: TAG_ICON_PX }
});
var Tag = React.forwardRef(
  ({
    variant = "primary",
    appearance = "contained",
    size = "md",
    colors,
    label,
    endIcon,
    ...rest
  }, ref) => /* @__PURE__ */ jsx(
    StyledTag,
    {
      ref,
      neofloVariant: variant,
      neofloAppearance: appearance,
      neofloSize: size,
      neofloColors: colors,
      label: endIcon ? /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(TagText, { children: label }),
        /* @__PURE__ */ jsx(TagEndIcon, { "aria-hidden": true, children: endIcon })
      ] }) : label,
      ...rest
    }
  )
);
Tag.displayName = "Tag";

export { Tag };
//# sourceMappingURL=chunk-ZR66PN5V.mjs.map
//# sourceMappingURL=chunk-ZR66PN5V.mjs.map