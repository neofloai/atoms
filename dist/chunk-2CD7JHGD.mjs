import { paired } from './chunk-RXTKMZMT.mjs';
import { typography, spacing, radius, fontFamilies, fontWeights, border, surface, icon, text } from './chunk-DMWQFVEP.mjs';

// src/components/_shared/fieldStyles.ts
var FIELD_CONTENT_HEIGHT_PX = typography.body.b1.leading;
var ADORNMENT_GLYPH_PX = 16;
var ADORNMENT_BUTTON_PX = 28;
var ADORNMENT_PADDING_PX = (ADORNMENT_BUTTON_PX - ADORNMENT_GLYPH_PX) / 2;
var OVERHANG_PX = (ADORNMENT_BUTTON_PX - FIELD_CONTENT_HEIGHT_PX) / 2;
function adornmentButton(theme) {
  return {
    boxSizing: "border-box",
    width: ADORNMENT_BUTTON_PX,
    height: ADORNMENT_BUTTON_PX,
    minWidth: ADORNMENT_BUTTON_PX,
    minHeight: ADORNMENT_BUTTON_PX,
    padding: ADORNMENT_PADDING_PX,
    borderRadius: "50%",
    flexShrink: 0,
    // Collapse the overhang so the button cannot change the field's height.
    marginTop: -OVERHANG_PX,
    marginBottom: -OVERHANG_PX,
    // MUI hands its own end-adornment buttons `edge="end"`, whose -12px
    // right margin is sized for MUI's 14px field padding around a 24px
    // glyph in a 40px button. These fields pad by 12 around a 16px glyph,
    // so the pull would hang the button over the border.
    marginLeft: 0,
    marginRight: 0,
    ...paired(theme, { color: fieldInk.glyph }),
    // One glyph size regardless of what the caller's icon defaults to.
    "& svg": {
      width: ADORNMENT_GLYPH_PX,
      height: ADORNMENT_GLYPH_PX,
      fontSize: ADORNMENT_GLYPH_PX
    }
  };
}
function adornmentBox() {
  return {
    margin: 0,
    height: "auto",
    maxHeight: "none"
  };
}
var FIELD_HEIGHT_BY_SIZE = { md: 36, lg: 40 };
var FIELD_INSET_INLINE_PX = spacing.component.sm;
var FIELD_GAP_PX = spacing.component.xs;
var FIELD_ROW_INSET_PX = spacing.component.xs;
var FIELD_STACK_GAP_PX = spacing.component.xxs;
var FIELD_BOX_RADIUS = radius.xs;
var FIELD_MULTILINE_PADDING_BLOCK_PX = spacing.component.xs;
var FIELD_ROW_GLYPH_PX = 14;
var FIELD_CAPTION_TYPE = { size: 11, leading: 14 };
function fieldBlockPadding(size) {
  return (FIELD_HEIGHT_BY_SIZE[size] - FIELD_CONTENT_HEIGHT_PX) / 2;
}
var sans = fontFamilies.product.sans;
var fieldType = {
  input: {
    fontFamily: sans,
    fontSize: typography.body.b1.size,
    fontWeight: fontWeights.regular,
    lineHeight: `${typography.body.b1.leading}px`,
    letterSpacing: `${typography.body.b1.letterSpacing}em`
  },
  label: {
    fontFamily: sans,
    fontSize: typography.body.b2.size,
    fontWeight: fontWeights.medium,
    lineHeight: `${typography.body.b2.leading}px`,
    // `Sans/B2/Medium` carries -1% tracking where the Regular cut of the
    // same rung carries none, so the label cannot read it off `b2`.
    letterSpacing: "-0.01em"
  },
  helper: {
    fontFamily: sans,
    fontSize: FIELD_CAPTION_TYPE.size,
    fontWeight: fontWeights.medium,
    lineHeight: `${FIELD_CAPTION_TYPE.leading}px`,
    letterSpacing: 0
  },
  counter: {
    fontFamily: sans,
    fontSize: typography.body.caption.size,
    fontWeight: fontWeights.regular,
    lineHeight: `${typography.body.caption.leading}px`,
    letterSpacing: `${typography.body.caption.letterSpacing}em`
  }
};
var fieldInk = {
  label: text.default.b1,
  asterisk: text.error[3],
  counter: text.default.b3,
  value: text.default.b1,
  placeholder: text.default["placeholder on-color"],
  helper: text.default.b2,
  glyph: icon.default.b3,
  fill: surface.layers.card1,
  fillActive: surface.layers.card2,
  border: border.layers.card3,
  borderFocus: border.layers.card5OnColor,
  disabledInk: text.disabled.default,
  disabledGlyph: icon.disabled.default,
  disabledFill: surface.disabled.default,
  disabledBorder: border.default.default
};
var fieldStatusInk = {
  error: {
    fill: surface.error.subtle,
    border: border.error.focus,
    helper: text.error[4],
    glyph: icon.error[3]
  },
  success: {
    fill: surface.success.subtle,
    border: border.success.focus,
    helper: text.success[4],
    glyph: icon.success[3]
  },
  warning: {
    fill: surface.warning.subtle,
    border: border.warning.focus,
    helper: text.warning[2],
    glyph: icon.warning[2]
  }
};
function rowGlyph(theme, ink) {
  return {
    "& svg": {
      width: FIELD_ROW_GLYPH_PX,
      height: FIELD_ROW_GLYPH_PX,
      flexShrink: 0,
      ...ink && paired(theme, { color: ink })
    }
  };
}
function outlinedFieldStyles(theme, { status, size }) {
  const tone = status ? fieldStatusInk[status] : void 0;
  const restingBorder = tone ? tone.border : fieldInk.border;
  return {
    // Static label above the field, with the character counter
    // right-aligned on the same row (Figma's "1/100").
    "& .MuiInputLabel-root": {
      position: "static",
      transform: "none",
      maxWidth: "none",
      width: "100%",
      display: "flex",
      alignItems: "center",
      // Packed from the start, with the counter claiming the slack. MUI
      // renders the required asterisk as a *sibling* of the label text, so
      // `space-between` would throw it to the far edge of the field.
      justifyContent: "flex-start",
      gap: FIELD_STACK_GAP_PX,
      padding: `0 ${FIELD_ROW_INSET_PX}px`,
      marginBottom: FIELD_STACK_GAP_PX,
      ...fieldType.label,
      ...rowGlyph(theme, fieldInk.glyph),
      ...paired(theme, { color: fieldInk.label }),
      // MUI recolours its label on focus and on error from the theme
      // palette, one class deeper than the rule above. The sheet keeps the
      // label neutral in every state but disabled.
      "&.Mui-focused, &.Mui-error": paired(theme, { color: fieldInk.label }),
      "&.Mui-disabled": paired(theme, { color: fieldInk.disabledInk }),
      // The `gap` above spaces it: MUI's node is the string " *", and its
      // leading space collapses at the start of a flex item.
      "& .MuiFormLabel-asterisk": {
        fontWeight: fontWeights.regular,
        ...paired(theme, { color: fieldInk.asterisk })
      },
      "& .Neoflo-TextField-counter": {
        // MUI appends the asterisk after the label's children, so without
        // `order` a required field with a counter read "Label  1/100 *".
        order: 1,
        marginLeft: "auto",
        ...fieldType.counter,
        ...paired(theme, { color: fieldInk.counter })
      },
      "&.Mui-disabled .Neoflo-TextField-counter": paired(theme, {
        color: fieldInk.disabledInk
      })
    },
    "& .MuiOutlinedInput-root": {
      borderRadius: FIELD_BOX_RADIUS,
      paddingBlock: fieldBlockPadding(size),
      paddingInline: FIELD_INSET_INLINE_PX,
      gap: FIELD_GAP_PX,
      ...fieldType.input,
      ...paired(theme, {
        color: fieldInk.value,
        backgroundColor: tone ? tone.fill : fieldInk.fill
      }),
      "& .MuiOutlinedInput-notchedOutline": {
        borderWidth: 1,
        ...paired(theme, { borderColor: restingBorder }),
        // The label renders outside the field, so collapse the notch.
        "& legend": { width: 0 }
      },
      // MUI doubles the border on focus and recolours it on hover from the
      // theme; both are cancelled, and the neutral rule below decides.
      "&:hover .MuiOutlinedInput-notchedOutline, &.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderWidth: 1,
        ...paired(theme, { borderColor: restingBorder })
      },
      // A status keeps its own tint and hairline through hover and focus,
      // so the field never stops saying what is wrong with it.
      ...!tone && {
        "&:hover:not(.Mui-disabled), &.Mui-focused": paired(theme, {
          backgroundColor: fieldInk.fillActive
        }),
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderWidth: 1,
          ...paired(theme, { borderColor: fieldInk.borderFocus })
        }
      },
      // A glyph passed straight to `startAdornment` / `endAdornment`,
      // without an `InputAdornment` around it, lands here as a direct
      // child. Both forms are in use — the dashboard and invoice-queue
      // search fields pass the icon bare — so both are sized and inked
      // alike; a bare 24px Phosphor glyph grew a `md` field to 40.
      "& > svg": {
        width: ADORNMENT_GLYPH_PX,
        height: ADORNMENT_GLYPH_PX,
        flexShrink: 0,
        ...paired(theme, { color: tone ? tone.glyph : fieldInk.glyph })
      },
      "&.Mui-disabled > svg": paired(theme, { color: fieldInk.disabledGlyph }),
      "&.MuiInputBase-multiline": {
        alignItems: "flex-start",
        paddingBlock: FIELD_MULTILINE_PADDING_BLOCK_PX
      },
      "&.Mui-disabled": {
        ...paired(theme, {
          color: fieldInk.disabledInk,
          backgroundColor: fieldInk.disabledFill
        }),
        "& .MuiOutlinedInput-notchedOutline": paired(theme, {
          borderColor: fieldInk.disabledBorder
        }),
        "& .MuiInputAdornment-root": paired(theme, {
          color: fieldInk.disabledGlyph
        })
      }
    },
    "& .MuiOutlinedInput-input": {
      height: "auto",
      padding: 0,
      "&::placeholder": {
        opacity: 1,
        ...paired(theme, { color: fieldInk.placeholder })
      },
      "&.Mui-disabled": {
        ...paired(theme, { color: fieldInk.disabledInk }),
        WebkitTextFillColor: "unset"
      }
    },
    // Multiline padding lives on the root, not the textarea.
    "& .MuiInputBase-inputMultiline": { padding: 0 },
    "& .MuiInputAdornment-root": {
      ...adornmentBox(),
      ...paired(theme, { color: tone ? tone.glyph : fieldInk.glyph }),
      // The sheet draws every adornment glyph at 16. Phosphor's own default
      // is 24, which is taller than the 20px line box, so an unsized icon
      // grew a `md` field to 40 — the height of `lg`.
      "& > svg": { width: ADORNMENT_GLYPH_PX, height: ADORNMENT_GLYPH_PX }
    },
    // Any button in either adornment, wrapped in `InputAdornment` or not:
    // one circular target, one ripple, no effect on the field's height.
    "& .MuiInputAdornment-root .MuiIconButton-root, & .MuiOutlinedInput-root > .MuiIconButton-root": adornmentButton(theme),
    "& .MuiFormHelperText-root": {
      // `Scale/100` below the field, and `Scale/100` of padding on the row
      // itself top and bottom, as the sheet stacks them.
      margin: `${FIELD_STACK_GAP_PX}px 0 0`,
      padding: `${FIELD_STACK_GAP_PX}px ${FIELD_ROW_INSET_PX}px`,
      display: "flex",
      alignItems: "center",
      gap: FIELD_STACK_GAP_PX,
      ...fieldType.helper,
      ...rowGlyph(theme),
      ...paired(theme, { color: tone ? tone.helper : fieldInk.helper }),
      // MUI paints an error helper from the theme palette, one class deeper.
      "&.Mui-error": paired(theme, {
        color: tone ? tone.helper : fieldInk.helper
      }),
      "&.Mui-disabled": paired(theme, { color: fieldInk.disabledInk })
    }
  };
}

export { ADORNMENT_GLYPH_PX, FIELD_BOX_RADIUS, FIELD_CAPTION_TYPE, FIELD_CONTENT_HEIGHT_PX, FIELD_GAP_PX, FIELD_HEIGHT_BY_SIZE, FIELD_INSET_INLINE_PX, FIELD_MULTILINE_PADDING_BLOCK_PX, FIELD_ROW_GLYPH_PX, FIELD_ROW_INSET_PX, FIELD_STACK_GAP_PX, adornmentBox, adornmentButton, fieldBlockPadding, fieldInk, fieldStatusInk, fieldType, outlinedFieldStyles, rowGlyph };
//# sourceMappingURL=chunk-2CD7JHGD.mjs.map
//# sourceMappingURL=chunk-2CD7JHGD.mjs.map