import { modePair, paired } from './chunk-GMMLRHIJ.mjs';
import { radius, typography, text, border, surface, icon, fontWeights } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { Avatar as Avatar$1, avatarClasses, Badge, badgeClasses } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx } from 'react/jsx-runtime';

var muiVariantMap = {
  round: "circular",
  mid: "rounded",
  sharp: "square"
};
var cornerRadius = {
  round: "50%",
  mid: radius.xs,
  sharp: 0
};
var HAIRLINE_PX = 0.5;
var sizeStyles = {
  lg: {
    box: 44,
    type: typography.headings.h6,
    glyph: 24,
    dot: 8,
    ring: 1,
    dotInset: { round: 1.5, cornered: -0.5 }
  },
  md: {
    box: 36,
    type: { ...typography.body.b1, size: 14 },
    glyph: 16,
    dot: 8,
    ring: 1,
    dotInset: { round: -0.5, cornered: -0.5 }
  },
  sm: {
    box: 24,
    type: typography.body.caption,
    glyph: 16,
    dot: 6,
    ring: 0.5,
    dotInset: { round: -0.25, cornered: -0.25 }
  },
  xs: {
    box: 20,
    type: typography.body.caption,
    glyph: 14,
    dot: 4,
    ring: 0.5,
    dotInset: { round: 0.75, cornered: -0.25 }
  }
};
var colorTokens = {
  primary: {
    bg: modePair(surface.primary.subtlePressed, surface.primary.subtle),
    line: modePair(border.primary.focus, surface.primary.subtleHover),
    ink: text.primary[1]
  },
  purple: {
    bg: surface.purple.defaultHover,
    line: surface.purple.defaultPressed,
    ink: text.purple[1]
  },
  information: {
    bg: modePair(surface.information.subtle, surface.information.default),
    line: border.information.focus,
    ink: text.primary[1]
  },
  success: {
    bg: surface.success.defaultHover,
    line: border.success.focus,
    ink: text.success[1]
  },
  warning: {
    bg: modePair(surface.warning.default, surface.warning.defaultHover),
    line: modePair(surface.warning.defaultHover, surface.warning.defaultPressed),
    ink: text.warning[0]
  },
  orange: {
    bg: surface.orange.defaultHover,
    line: surface.orange.defaultPressed,
    ink: text.orange[0]
  },
  error: {
    bg: surface.error.defaultHover,
    line: modePair(border.error.focus, surface.error.defaultPressed),
    ink: text.error[1]
  },
  secondary: {
    bg: surface.default.defaultHover,
    line: border.default.default,
    ink: text.default.b3
  }
};
var badgeColorTokens = {
  success: icon.success[4],
  error: icon.error[4],
  warning: icon.warning[4],
  neutral: icon.default.subtle
};
var StyledAvatar = styled(Avatar$1, {
  shouldForwardProp: (prop) => prop !== "neofloSize" && prop !== "neofloShape" && prop !== "neofloColor"
})(({ theme, neofloSize, neofloShape, neofloColor }) => {
  const size = sizeStyles[neofloSize];
  const role = colorTokens[neofloColor];
  return {
    boxSizing: "border-box",
    width: size.box,
    height: size.box,
    borderRadius: cornerRadius[neofloShape],
    border: `${HAIRLINE_PX}px solid`,
    fontFamily: theme.typography.fontFamily,
    fontSize: size.type.size,
    fontWeight: fontWeights.medium,
    lineHeight: `${size.type.leading}px`,
    letterSpacing: `${size.type.letterSpacing}em`,
    // A photo sits inside a neutral hairline and nothing else.
    ...paired(theme, { borderColor: border.default.default }),
    "& svg": { width: size.glyph, height: size.glyph },
    // MUI marks the avatar `colorDefault` whenever no image is showing —
    // initials, an icon, or a photo that failed to load — so the role
    // colours land exactly when there is no picture to cover them.
    [`&.${avatarClasses.colorDefault}`]: paired(theme, {
      backgroundColor: role.bg,
      borderColor: role.line,
      color: role.ink
    })
  };
});
var StyledBadge = styled(Badge, {
  shouldForwardProp: (prop) => prop !== "neofloSize" && prop !== "neofloShape" && prop !== "neofloBadgeColor"
})(({ theme, neofloSize, neofloShape, neofloBadgeColor }) => {
  const size = sizeStyles[neofloSize];
  const inset = neofloShape === "round" ? size.dotInset.round : size.dotInset.cornered;
  return {
    [`& .${badgeClasses.badge}`]: {
      boxSizing: "border-box",
      minWidth: size.dot,
      width: size.dot,
      height: size.dot,
      padding: 0,
      bottom: inset,
      right: inset,
      transform: "none",
      borderRadius: "50%",
      border: `${size.ring}px solid`,
      ...paired(theme, {
        backgroundColor: badgeColorTokens[neofloBadgeColor],
        borderColor: border.layers.page
      })
    }
  };
});
var Avatar = React.forwardRef(
  ({
    size = "md",
    shape = "round",
    color = "primary",
    badge = false,
    badgeColor = "success",
    ...rest
  }, ref) => {
    const avatar = /* @__PURE__ */ jsx(
      StyledAvatar,
      {
        ref,
        variant: muiVariantMap[shape],
        neofloSize: size,
        neofloShape: shape,
        neofloColor: color,
        ...rest
      }
    );
    if (!badge) return avatar;
    return /* @__PURE__ */ jsx(
      StyledBadge,
      {
        overlap: shape === "round" ? "circular" : "rectangular",
        variant: "dot",
        anchorOrigin: { vertical: "bottom", horizontal: "right" },
        neofloSize: size,
        neofloShape: shape,
        neofloBadgeColor: badgeColor,
        children: avatar
      }
    );
  }
);
Avatar.displayName = "Avatar";

export { Avatar };
//# sourceMappingURL=chunk-G5PT2WVV.mjs.map
//# sourceMappingURL=chunk-G5PT2WVV.mjs.map