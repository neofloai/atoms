import { fieldStatusInk, fieldInk, fieldType, FIELD_STACK_GAP_PX, FIELD_ROW_INSET_PX, FIELD_CONTENT_HEIGHT_PX, FIELD_GAP_PX, FIELD_INSET_INLINE_PX, FIELD_BOX_RADIUS, adornmentButton, adornmentBox, rowGlyph, fieldBlockPadding, ADORNMENT_GLYPH_PX } from './chunk-M5W6F3BH.mjs';
import { appearanceStyles, paired } from './chunk-GMMLRHIJ.mjs';
import { radius, spacing, elevation, typography, fontWeights, fontFamilies, border, surface, text } from './chunk-DMWQFVEP.mjs';
import { buttonClasses, iconButtonClasses, inputAdornmentClasses, formHelperTextClasses, inputLabelClasses, formLabelClasses } from '@mui/material';
import { pickersLayoutClasses, pickersOutlinedInputClasses, pickersInputBaseClasses } from '@mui/x-date-pickers';
import { jsx } from 'react/jsx-runtime';

// src/components/_shared/pickerTokens.ts
var CELL_RADIUS = radius.sm;
var PANEL_RADIUS = radius.lg;
var PANEL_PADDING_PX = spacing.component.xxs;
var PANEL_ELEVATION = elevation.medium;
var HAIRLINE_WIDTH_PX = 1;
var cellType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.regular,
  fontSize: typography.body.b1.size,
  lineHeight: `${typography.body.b1.leading}px`,
  letterSpacing: `${typography.body.b1.letterSpacing}em`
};
var cellLabelType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.regular,
  fontSize: typography.body.b2.size,
  lineHeight: `${typography.body.b2.leading}px`
};
var headerType = {
  ...cellType,
  fontWeight: fontWeights.medium
};
var panel = {
  background: surface.layers.card2,
  border: border.layers.card2
};
var cell = {
  /** A panel heading, and the number in an enabled cell. */
  ink: text.default.b1,
  /** Weekday initials, a day in the neighbouring month, an inner clock numeral. */
  muted: text.default.b3,
  /** Carets and arrows in a panel header. */
  glyph: text.default.b2,
  hover: surface.layers.card3,
  pressed: surface.primary.subtle,
  /** A selected cell — `Button` `primary` `contained`. */
  selectedBackground: surface.primary.default,
  selectedBackgroundHover: surface.primary.defaultHover,
  selectedInk: text.default["heading on-color"],
  /** A cell outside the accepted range, or refused by a `shouldDisable*` prop. */
  disabledInk: text.disabled.default,
  /** Keyboard focus on a cell. */
  focusRing: border.primary.focus,
  /**
   * Keyboard focus on a cell that is already *selected*, where `focusRing`
   * cannot be used: it is a primary border drawn inside a primary fill. In
   * light mode that reads as an unintended second outline, and in dark mode
   * `border/primary/3` and `surface.primary.default` are the same rung of the
   * scale, so the ring disappears entirely and a focused selection looks
   * exactly like an unfocused one.
   *
   * The on-colour ink is the token the system already uses for anything drawn
   * *on* a primary fill, so it is guaranteed to read against it in both
   * schemes. Logged in DESIGNER_QUESTIONS.md #43.
   */
  selectedFocusRing: text.default["heading on-color"]
};
function glyph(Icon, displayName) {
  const Adapted = ({ className }) => /* @__PURE__ */ jsx(Icon, { className, size: ADORNMENT_GLYPH_PX });
  Adapted.displayName = displayName;
  return Adapted;
}
function panelSurface(theme) {
  return {
    borderRadius: PANEL_RADIUS,
    padding: PANEL_PADDING_PX,
    borderWidth: HAIRLINE_WIDTH_PX,
    borderStyle: "solid",
    boxShadow: PANEL_ELEVATION,
    // Both of these are MUI X's own, on the `MuiPickerPopper-paper` this
    // slot replaces, and both have to be restated because replacing the
    // slot replaces the component that carried them.
    //
    // `transformOrigin` is the one that shows: the popper is positioned
    // `bottom-start` against the field, but the `Grow` transition scales the
    // paper from its `transform-origin`, and a `Paper` on its own defaults
    // to `center center` — so the panel grew out of its own middle instead
    // of unfolding from the field's edge. MUI flips it to the bottom when
    // the popper has no room below and lands above the field instead, which
    // it signals with `data-popper-placement` on the popper root; matching
    // on that attribute keeps this a plain style function rather than one
    // that has to be handed `ownerState`.
    outline: 0,
    transformOrigin: "top center",
    '[data-popper-placement^="top"] &': {
      transformOrigin: "bottom center"
    },
    // MUI tints elevated `Paper` in dark mode with an overlay gradient
    // keyed off the elevation, which would double-tint a surface token
    // that already carries its own dark value — `Menu` cancels the same.
    backgroundImage: "none",
    ...paired(theme, {
      backgroundColor: panel.background,
      borderColor: panel.border
    }),
    // The layout owns no chrome of its own; the paper above is the surface.
    [`& .${pickersLayoutClasses.contentWrapper}`]: paired(theme, {
      color: cell.ink
    }),
    // The mobile modal's toolbar: the current value, with the segment
    // being edited carried at full strength and the rest muted. MUI draws
    // it from `palette.text.secondary` / `text.primary`, which are close
    // to these but are not the tokens the rest of the panel reads from.
    [`& .${pickersLayoutClasses.toolbar}`]: {
      ...paired(theme, { color: cell.muted }),
      "& .Mui-selected": paired(theme, { color: cell.ink })
    },
    // The Cancel / OK row — the mobile modal's, and the desktop time
    // popover's. MUI renders these as its own text `Button`s, so they arrive
    // on `palette.primary` rather than on the house text-button treatment;
    // `appearanceStyles` is the same table `Button variant="primary"
    // appearance="text"` reads from.
    [`& .${pickersLayoutClasses.actionBar} .${buttonClasses.root}`]: appearanceStyles(theme, "primary", "text", "button")
  };
}
function pickerFieldStyles(theme, { status, size }) {
  const tone = status ? fieldStatusInk[status] : void 0;
  const restingBorder = tone ? tone.border : fieldInk.border;
  const root = pickersOutlinedInputClasses.root;
  const outline = pickersOutlinedInputClasses.notchedOutline;
  const focused = pickersOutlinedInputClasses.focused;
  const disabled = pickersOutlinedInputClasses.disabled;
  return {
    // Static label above the field rather than MUI's floating one.
    [`& .${inputLabelClasses.root}`]: {
      position: "static",
      transform: "none",
      maxWidth: "none",
      display: "flex",
      alignItems: "center",
      gap: FIELD_STACK_GAP_PX,
      padding: `0 ${FIELD_ROW_INSET_PX}px`,
      marginBottom: FIELD_STACK_GAP_PX,
      ...fieldType.label,
      ...rowGlyph(theme, fieldInk.glyph),
      ...paired(theme, { color: fieldInk.label }),
      // MUI colours a focused or errored label from the theme palette; the
      // house label stays neutral in every state but disabled.
      [`&.${inputLabelClasses.focused}, &.${inputLabelClasses.error}`]: paired(theme, { color: fieldInk.label }),
      [`&.${inputLabelClasses.disabled}`]: paired(theme, {
        color: fieldInk.disabledInk
      }),
      [`& .${formLabelClasses.asterisk}`]: {
        fontWeight: fontWeights.regular,
        ...paired(theme, { color: fieldInk.asterisk })
      }
    },
    [`& .${root}`]: {
      borderRadius: FIELD_BOX_RADIUS,
      paddingBlock: fieldBlockPadding(size),
      paddingInline: FIELD_INSET_INLINE_PX,
      gap: FIELD_GAP_PX,
      ...fieldType.input,
      ...paired(theme, {
        color: fieldInk.value,
        backgroundColor: tone ? tone.fill : fieldInk.fill
      }),
      [`& .${outline}`]: {
        borderWidth: HAIRLINE_WIDTH_PX,
        ...paired(theme, { borderColor: restingBorder }),
        // The label sits outside the field, so there is no notch to cut.
        "& legend": { width: 0 }
      },
      // MUI X doubles the border on focus and recolours it from the theme.
      // `.Mui-focused` is repeated to break a specificity tie: MUI X's own
      // rule is `&.Mui-focused:not(.Mui-error) .notchedOutline`, whose
      // `:not()` contributes its argument's weight — four classes, the same
      // as a single `.Mui-focused` here, so MUI X won on injection order.
      [`&:hover .${outline}, &.${focused}.${focused} .${outline}`]: {
        borderWidth: HAIRLINE_WIDTH_PX,
        ...paired(theme, { borderColor: restingBorder })
      },
      // Neutral hover and focus: one step down the layer ladder, and on
      // focus a full-strength hairline on all four sides. A status keeps its
      // own tint and border through both.
      ...!tone && {
        [`&:hover:not(.${disabled}), &.${focused}`]: paired(theme, {
          backgroundColor: fieldInk.fillActive
        }),
        [`&.${focused}.${focused} .${outline}`]: {
          borderWidth: HAIRLINE_WIDTH_PX,
          ...paired(theme, { borderColor: fieldInk.borderFocus })
        }
      },
      [`&.${disabled}`]: {
        ...paired(theme, {
          color: fieldInk.disabledInk,
          backgroundColor: fieldInk.disabledFill
        }),
        [`& .${outline}`]: paired(theme, {
          borderColor: fieldInk.disabledBorder
        })
      },
      // v9 underlines the section being edited. The house field carries its
      // focus on the border instead, and two accents read as a fault.
      [`& .${pickersInputBaseClasses.activeBar}`]: { display: "none" }
    },
    // MUI X pads the sections container to make room for a floating label;
    // the padding is on the root here, as it is on `TextField`. Its line
    // height is restated because MUI X's `1.4375em` resolves to 20.13px at
    // 14px and would leave the field a fraction taller than the text field
    // beside it.
    [`& .${pickersInputBaseClasses.sectionsContainer}`]: {
      padding: 0,
      height: FIELD_CONTENT_HEIGHT_PX,
      lineHeight: `${FIELD_CONTENT_HEIGHT_PX}px`
    },
    [`& .${pickersInputBaseClasses.root}`]: fieldType.input,
    [`& .${formHelperTextClasses.root}`]: {
      margin: `${FIELD_STACK_GAP_PX}px 0 0`,
      padding: `${FIELD_STACK_GAP_PX}px ${FIELD_ROW_INSET_PX}px`,
      display: "flex",
      alignItems: "center",
      gap: FIELD_STACK_GAP_PX,
      ...fieldType.helper,
      ...rowGlyph(theme),
      ...paired(theme, { color: tone ? tone.helper : fieldInk.helper }),
      [`&.${formHelperTextClasses.error}`]: paired(theme, {
        color: tone ? tone.helper : fieldInk.helper
      }),
      [`&.${formHelperTextClasses.disabled}`]: paired(theme, {
        color: fieldInk.disabledInk
      })
    },
    [`& .${inputAdornmentClasses.root}`]: {
      ...adornmentBox(),
      ...paired(theme, { color: tone ? tone.glyph : fieldInk.glyph })
    },
    // The open-picker button and the clear button beside it, on exactly the
    // geometry `TextField`'s adornment buttons use — same circular target,
    // same ripple, and no effect on the field's height.
    [`& .${iconButtonClasses.root}`]: {
      ...adornmentButton(theme),
      ...tone && paired(theme, { color: tone.glyph }),
      "&:hover": paired(theme, { backgroundColor: cell.hover }),
      [`&.${iconButtonClasses.disabled}`]: paired(theme, {
        color: fieldInk.disabledGlyph
      })
    }
  };
}
function mergeSlotProps(defaults, callerProps) {
  if (callerProps === void 0) return defaults;
  if (typeof callerProps === "function") {
    return (ownerState) => ({
      ...defaults,
      ...callerProps(ownerState)
    });
  }
  return { ...defaults, ...callerProps };
}

export { CELL_RADIUS, HAIRLINE_WIDTH_PX, cell, cellLabelType, cellType, glyph, headerType, mergeSlotProps, panel, panelSurface, pickerFieldStyles };
//# sourceMappingURL=chunk-PZCC3YNT.mjs.map
//# sourceMappingURL=chunk-PZCC3YNT.mjs.map