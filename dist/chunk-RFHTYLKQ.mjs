import { XIcon, WarningDiamondIcon } from './chunk-GTTQ34DC.mjs';
import { paired } from './chunk-RXTKMZMT.mjs';
import { text, icon, surface, border, spacing, fontWeights, typography } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { Alert as Alert$1, AlertTitle } from '@mui/material';
import { jsx, jsxs } from 'react/jsx-runtime';
import { styled } from '@mui/material/styles';

var ICON_SIZE_PX = 20;
var CLOSE_SIZE_PX = 16;
var ALERT_ICON = /* @__PURE__ */ jsx(WarningDiamondIcon, { weight: "fill", size: ICON_SIZE_PX });
var AlertCloseIcon = React.forwardRef(function AlertCloseIcon2(props, ref) {
  const { ownerState, ...rest } = props;
  return /* @__PURE__ */ jsx(XIcon, { ref, size: CLOSE_SIZE_PX, ...rest });
});
AlertCloseIcon.displayName = "AlertCloseIcon";
var roleTokens = {
  error: {
    floatBg: surface.error.default,
    floatBorder: border.error.default,
    fillBg: surface.error.subtle,
    title: text.error[1],
    body: text.error[2],
    glyph: icon.error[2],
    action: text.error[2]
  },
  warning: {
    floatBg: surface.warning.default,
    floatBorder: border.warning.default,
    fillBg: surface.warning.subtle,
    title: text.warning[0],
    body: text.warning[2],
    glyph: icon.warning[2],
    action: text.warning[2]
  },
  success: {
    floatBg: surface.success.default,
    floatBorder: border.success.default,
    fillBg: surface.success.subtle,
    title: text.success[1],
    body: text.success[2],
    glyph: icon.success[3],
    action: text.success[2]
  },
  info: {
    floatBg: surface.information.default,
    floatBorder: border.information.default,
    // `surface.primary.subtle`, not `information/subtle`. The latter is
    // `blue/100` (`#d1dcf9`), several rungs louder than the near-white
    // fills the other three take, so the sheet's choice is also the one
    // that keeps all four fills at one lightness.
    fillBg: surface.primary.subtle,
    title: text.primary[1],
    body: text.primary[2],
    glyph: icon.information[2],
    action: text.information[2]
  }
};
var PADDING_PX = spacing.component.md;
var GAP_PX = spacing.component.xs;
var TITLE_GAP_PX = spacing.component.xxs;
var RADIUS_PX = spacing.component.xs;
var StyledAlert = styled(Alert$1, {
  shouldForwardProp: (prop) => prop !== "neofloFloating" && prop !== "neofloHasTitle"
})(({ theme, severity, neofloFloating, neofloHasTitle }) => {
  const role = roleTokens[severity ?? "info"];
  const surfaceTokens = {
    backgroundColor: neofloFloating ? role.floatBg : role.fillBg,
    color: role.body
  };
  if (neofloFloating) {
    surfaceTokens.borderColor = role.floatBorder;
  }
  return {
    // MUI stretches `.MuiAlert-icon`/`.MuiAlert-message`/`.MuiAlert-action`
    // to match whichever is tallest (e.g. the close button), then only
    // `.MuiAlert-message` re-centres itself inside that extra height — the
    // icon stays pinned near its own top padding, so the gap grows with
    // however much taller the action makes the row. `flex-start` keeps
    // every child at its own natural height, which is also the sheet's
    // `items-start`.
    alignItems: "flex-start",
    padding: PADDING_PX,
    ...paired(theme, surfaceTokens),
    ...neofloFloating ? { borderWidth: 1, borderStyle: "solid", borderRadius: RADIUS_PX } : (
      // The flat style is drawn full-bleed and square: it belongs to the
      // region it sits at the top of, not to itself.
      { borderRadius: 0 }
    ),
    "& .MuiAlert-icon": {
      // MUI's own 7px vertical padding is tuned for its 22px Material
      // glyph. The sheet's 20px box against the title's 20px line-height
      // needs none: both start at the same edge and align exactly.
      padding: 0,
      marginRight: GAP_PX,
      ...paired(theme, { color: role.glyph })
    },
    "& .MuiAlert-message": {
      padding: 0,
      // Lets the text column shrink so a long message wraps instead of
      // pushing the action out of the box.
      minWidth: 0,
      ...neofloHasTitle ? {
        fontSize: typography.body.caption.size,
        lineHeight: `${typography.body.caption.leading}px`,
        letterSpacing: `${typography.body.caption.letterSpacing}em`
      } : (
        // The sheet only draws the titled composition, where the message
        // is the 10px second line under a 13px first one. With no title
        // that line is the whole alert, and 10px alone reads as a
        // caption that lost its heading — so it takes the title's own
        // slot instead. An extrapolation, not a transcription:
        // DESIGNER_QUESTIONS.md #52 asks for the case to be drawn.
        {
          fontSize: typography.body.b1.size,
          lineHeight: `${typography.body.b1.leading}px`,
          letterSpacing: `${typography.body.b1.letterSpacing}em`
        }
      )
    },
    "& .MuiAlertTitle-root": {
      margin: `0 0 ${TITLE_GAP_PX}px`,
      fontSize: typography.body.b1.size,
      lineHeight: `${typography.body.b1.leading}px`,
      letterSpacing: `${typography.body.b1.letterSpacing}em`,
      // Regular, not MUI's 500. The sheet separates the two lines by size
      // and colour and leaves both at the same weight.
      fontWeight: fontWeights.regular,
      ...paired(theme, { color: role.title })
    },
    "& .MuiAlert-action": {
      padding: 0,
      margin: 0,
      marginLeft: "auto",
      paddingLeft: PADDING_PX,
      gap: GAP_PX,
      alignItems: "center",
      ...paired(theme, { color: role.action })
    }
  };
});
var defaultIconMapping = {
  error: ALERT_ICON,
  warning: ALERT_ICON,
  success: ALERT_ICON,
  info: ALERT_ICON
};
var Alert = React.forwardRef(
  ({
    severity = "info",
    floating = false,
    title,
    icon: icon2,
    iconMapping,
    slots,
    children,
    ...rest
  }, ref) => /* @__PURE__ */ jsxs(
    StyledAlert,
    {
      ref,
      severity,
      neofloFloating: floating,
      neofloHasTitle: title !== void 0 && title !== null,
      icon: icon2,
      iconMapping: { ...defaultIconMapping, ...iconMapping },
      slots: { closeIcon: AlertCloseIcon, ...slots },
      ...rest,
      children: [
        title ? /* @__PURE__ */ jsx(AlertTitle, { children: title }) : null,
        children
      ]
    }
  )
);
Alert.displayName = "Alert";

export { Alert, AlertCloseIcon };
//# sourceMappingURL=chunk-RFHTYLKQ.mjs.map
//# sourceMappingURL=chunk-RFHTYLKQ.mjs.map