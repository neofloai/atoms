import { OUTLINE_BORDER_WIDTH_PX, paired, focusRing, pairedFocusRing } from './chunk-RXTKMZMT.mjs';
import { spacing, typography, border, icon, surface, text, radius, fontWeights, fontFamilies } from './chunk-DMWQFVEP.mjs';
import * as React2 from 'react';
import { ToggleButton as ToggleButton$1, toggleButtonGroupClasses, ToggleButtonGroup as ToggleButtonGroup$1, toggleButtonClasses } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx } from 'react/jsx-runtime';

var ToggleButtonGroupContext = React2.createContext({});

// src/components/ToggleButton/toggleButtonTokens.ts
var muiColorMap = {
  secondary: "standard",
  primary: "primary",
  success: "success",
  error: "error",
  warning: "warning",
  information: "info"
};
var muiSizeMap = {
  sm: "small",
  md: "medium"
};
var TOGGLE_PADDING_PX = spacing.component.xs;
var glyphSizePx = {
  md: 20,
  sm: 16
};
var labelType = {
  md: typography.body.b1,
  sm: typography.body.b2
};
var TOGGLE_BORDER_TOKEN = border.layers.card1;
var UNSELECTED_INK = icon.default.subtle;
var HOVER_BG = surface.layers.card2;
var PRESSED_BG = surface.layers.card3;
var roleTokens = {
  secondary: {
    selectedBg: surface.layers.card2,
    selectedBgHover: surface.layers.card3,
    selectedInk: icon.default.b1,
    focusRing: border.default.defaultPressed
  },
  primary: {
    selectedBg: surface.primary.subtle,
    selectedBgHover: surface.primary.subtleHover,
    selectedInk: icon.primary[2],
    focusRing: border.primary.focus
  },
  success: {
    selectedBg: surface.success.subtle,
    selectedBgHover: surface.success.subtleHover,
    selectedInk: icon.success[2],
    focusRing: border.success.focus
  },
  error: {
    selectedBg: surface.error.subtle,
    selectedBgHover: surface.error.subtleHover,
    selectedInk: icon.error[2],
    focusRing: border.error.focus
  },
  warning: {
    selectedBg: surface.warning.subtle,
    selectedBgHover: surface.warning.subtleHover,
    selectedInk: icon.warning[2],
    focusRing: border.warning.focus
  },
  information: {
    selectedBg: surface.information.subtle,
    selectedBgHover: surface.information.subtleHover,
    selectedInk: icon.information[2],
    focusRing: border.information.focus
  }
};
var SEGMENTED = {
  /** Track inset — `Scale/50`, which has no rung on the component ladder. */
  trackInsetPx: 2,
  trackGapPx: spacing.component.xxs,
  trackBg: surface.layers.card3,
  trackBorder: border.layers.card3,
  paddingBlockPx: spacing.component.xxs,
  paddingInlinePx: spacing.component.xs,
  gapPx: spacing.component.xs,
  glyphPx: 14,
  label: typography.body.b2,
  /** Sans/B2/Medium's -1%, on the selected label only. */
  selectedTrackingEm: -0.01,
  ink: text.default.b3,
  selectedInk: text.default.b1,
  thumbBg: surface.layers.page,
  thumbBorder: border.layers.card3,
  /**
   * Composed, not transcribed — the component draws only `Default` and
   * `Active`. Under the pointer an off button's label steps one rung
   * toward the selected ink, and held it reaches it; the thumb stays the
   * one signal for "on", so nothing but the selected button is filled.
   */
  hoverInk: text.default.b2,
  pressedInk: text.default.b1,
  focusRing: border.default.defaultPressed
};
function sizeStyles(size) {
  const type = labelType[size];
  const glyph = glyphSizePx[size];
  return {
    padding: TOGGLE_PADDING_PX - OUTLINE_BORDER_WIDTH_PX,
    // 4px (`Scale/100`), following `Button` — the two are the same class
    // of control and a toggle sits beside a button often enough that a
    // half-step difference in corner reads as a bug (#57).
    borderRadius: radius.xs,
    borderWidth: OUTLINE_BORDER_WIDTH_PX,
    borderStyle: "solid",
    // Only reached by a toggle holding both a glyph and a label, which
    // Figma does not draw. `Tag` spaces its icon from its label the
    // same way.
    gap: spacing.component.xxs,
    fontFamily: fontFamilies.product.sans,
    fontWeight: fontWeights.medium,
    fontSize: type.size,
    lineHeight: `${type.leading}px`,
    letterSpacing: `${type.letterSpacing}em`,
    // Direct children only, so a nested glyph inside a label keeps its
    // own size.
    "& > svg": { width: glyph, height: glyph }
  };
}
function stateStyles(theme, color, appearance) {
  const role = roleTokens[color];
  const bordered = appearance === "outline";
  const rest = { color: UNSELECTED_INK };
  const disabled = { color: text.disabled.default };
  if (bordered) {
    rest.borderColor = TOGGLE_BORDER_TOKEN;
    disabled.borderColor = border.disabled.default;
  }
  return {
    backgroundColor: "transparent",
    // A literal, so `text` stays borderless in *both* schemes rather
    // than only in light. `outline` overwrites it from the token above.
    borderColor: "transparent",
    ...paired(theme, rest),
    "&:hover": paired(theme, { backgroundColor: HOVER_BG }),
    "&:active": paired(theme, { backgroundColor: PRESSED_BG }),
    // Ring only. Filling on focus would make a focused toggle look
    // selected, which is the one thing this control cannot afford.
    "&.Mui-focusVisible": focusRing(theme, role.focusRing),
    [`&.${toggleButtonClasses.selected}`]: {
      ...paired(theme, {
        backgroundColor: role.selectedBg,
        color: role.selectedInk
      }),
      "&:hover": paired(theme, { backgroundColor: role.selectedBgHover }),
      "&:active": paired(theme, { backgroundColor: role.selectedBgHover }),
      "&.Mui-focusVisible": pairedFocusRing(
        theme,
        { backgroundColor: role.selectedBgHover },
        role.focusRing
      )
    },
    [`&.${toggleButtonClasses.disabled}`]: {
      backgroundColor: "transparent",
      borderColor: "transparent",
      ...paired(theme, disabled)
    },
    // A disabled toggle that is still on keeps a fill, or it would read
    // as off. One class more specific than the rule above, so it wins
    // whichever order Emotion emits them in.
    [`&.${toggleButtonClasses.disabled}.${toggleButtonClasses.selected}`]: paired(theme, { backgroundColor: surface.disabled.default })
  };
}
function segmentedStyles(theme) {
  const label = SEGMENTED.label;
  return {
    "&&": {
      // The border is reserved at rest so selecting a button does not
      // move it, and comes out of the padding — Figma strokes inside the
      // 24px box. 3 + 1 + 16 + 1 + 3 = 24.
      paddingBlock: SEGMENTED.paddingBlockPx - OUTLINE_BORDER_WIDTH_PX,
      paddingInline: SEGMENTED.paddingInlinePx - OUTLINE_BORDER_WIDTH_PX,
      border: `${OUTLINE_BORDER_WIDTH_PX}px solid transparent`,
      borderRadius: radius.xs,
      gap: SEGMENTED.gapPx,
      fontFamily: fontFamilies.product.sans,
      fontWeight: fontWeights.regular,
      fontSize: label.size,
      lineHeight: `${label.leading}px`,
      letterSpacing: `${label.letterSpacing}em`,
      // MUI's `button` ramp uppercases; the design's labels keep their
      // case, and a unit like `7d` means something else as `7D`.
      textTransform: "none",
      whiteSpace: "nowrap",
      backgroundColor: "transparent",
      "& > svg": { width: SEGMENTED.glyphPx, height: SEGMENTED.glyphPx },
      ...paired(theme, { color: SEGMENTED.ink }),
      "&:hover": {
        backgroundColor: "transparent",
        ...paired(theme, { color: SEGMENTED.hoverInk })
      },
      "&:active": paired(theme, { color: SEGMENTED.pressedInk }),
      "&.Mui-focusVisible": focusRing(theme, SEGMENTED.focusRing),
      [`&.${toggleButtonClasses.selected}`]: {
        fontWeight: fontWeights.medium,
        letterSpacing: `${SEGMENTED.selectedTrackingEm}em`,
        ...paired(theme, {
          backgroundColor: SEGMENTED.thumbBg,
          borderColor: SEGMENTED.thumbBorder,
          color: SEGMENTED.selectedInk
        }),
        // The thumb is already the strongest state a button can reach,
        // so the pointer leaves it alone.
        "&:hover": paired(theme, {
          backgroundColor: SEGMENTED.thumbBg,
          color: SEGMENTED.selectedInk
        })
      },
      [`&.${toggleButtonClasses.disabled}`]: paired(theme, {
        color: text.disabled.default
      }),
      // A disabled button that is still on keeps its thumb, or it would
      // read as off; only the ink and the hairline go grey.
      [`&.${toggleButtonClasses.disabled}.${toggleButtonClasses.selected}`]: paired(theme, {
        borderColor: border.disabled.default,
        color: text.disabled.default
      })
    }
  };
}
var StyledToggleButton = styled(ToggleButton$1, {
  shouldForwardProp: (prop) => prop !== "neofloColor" && prop !== "neofloSize" && prop !== "neofloAppearance"
})(
  ({ theme, neofloColor, neofloSize, neofloAppearance }) => neofloAppearance === "segmented" ? segmentedStyles(theme) : {
    ...sizeStyles(neofloSize),
    ...stateStyles(theme, neofloColor, neofloAppearance)
  }
);
var ToggleButton = React2.forwardRef(({ color, size, appearance, ...rest }, ref) => {
  const group = React2.useContext(ToggleButtonGroupContext);
  const resolvedColor = color ?? group.color ?? "secondary";
  const resolvedSize = size ?? group.size ?? "md";
  const resolvedAppearance = appearance ?? group.appearance ?? "outline";
  return /* @__PURE__ */ jsx(
    StyledToggleButton,
    {
      ref,
      color: muiColorMap[resolvedColor],
      size: muiSizeMap[resolvedSize],
      neofloColor: resolvedColor,
      neofloSize: resolvedSize,
      neofloAppearance: resolvedAppearance,
      ...rest
    }
  );
});
ToggleButton.displayName = "ToggleButton";
var ungroupedChildren = {
  [[
    `& .${toggleButtonGroupClasses.firstButton}`,
    `& .${toggleButtonGroupClasses.middleButton}`,
    `& .${toggleButtonGroupClasses.lastButton}`
  ].join(", ")]: {
    borderRadius: radius.xs,
    marginLeft: 0,
    marginTop: 0
  }
};
function segmentedTrackStyles(theme) {
  const adjacentSelected = `& .${toggleButtonGroupClasses.grouped}.${toggleButtonClasses.selected} + .${toggleButtonGroupClasses.grouped}.${toggleButtonClasses.selected}`;
  return {
    borderRadius: radius.xs,
    gap: SEGMENTED.trackGapPx,
    padding: SEGMENTED.trackInsetPx - OUTLINE_BORDER_WIDTH_PX,
    border: `${OUTLINE_BORDER_WIDTH_PX}px solid`,
    ...paired(theme, {
      backgroundColor: SEGMENTED.trackBg,
      borderColor: SEGMENTED.trackBorder
    }),
    ...ungroupedChildren,
    [adjacentSelected]: {
      borderWidth: OUTLINE_BORDER_WIDTH_PX,
      borderStyle: "solid",
      marginLeft: 0,
      marginTop: 0,
      ...paired(theme, { borderColor: SEGMENTED.thumbBorder })
    }
  };
}
var StyledToggleButtonGroup = styled(ToggleButtonGroup$1, {
  shouldForwardProp: (prop) => prop !== "neofloAppearance"
})(({ theme, neofloAppearance }) => {
  if (neofloAppearance === "segmented") {
    return segmentedTrackStyles(theme);
  }
  const base = { borderRadius: radius.xs };
  if (neofloAppearance !== "text") {
    return base;
  }
  return {
    ...base,
    gap: spacing.component.xxs,
    ...ungroupedChildren
  };
});
var ToggleButtonGroup = React2.forwardRef(
  ({ color = "secondary", size = "md", appearance = "outline", ...rest }, ref) => {
    const groupDefaults = React2.useMemo(
      () => ({ color, size, appearance }),
      [color, size, appearance]
    );
    return /* @__PURE__ */ jsx(ToggleButtonGroupContext.Provider, { value: groupDefaults, children: /* @__PURE__ */ jsx(
      StyledToggleButtonGroup,
      {
        ref,
        color: muiColorMap[color],
        size: muiSizeMap[size],
        neofloAppearance: appearance,
        ...rest
      }
    ) });
  }
);
ToggleButtonGroup.displayName = "ToggleButtonGroup";

export { ToggleButton, ToggleButtonGroup };
//# sourceMappingURL=chunk-LL6NYHD4.mjs.map
//# sourceMappingURL=chunk-LL6NYHD4.mjs.map