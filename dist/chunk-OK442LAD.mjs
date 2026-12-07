import { SELECTOR_BORDER_WIDTH_PX, SELECTOR_SIZE_PX, selectorTokens, selectorInsetPx } from './chunk-FGQAXLCL.mjs';
import { SelectorFormControlLabel } from './chunk-6VXDGGMF.mjs';
import { paired } from './chunk-RXTKMZMT.mjs';
import * as React from 'react';
import { Radio as Radio$1, RadioGroup as RadioGroup$1 } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx } from 'react/jsx-runtime';

var DOT_GAP_PX = 2;
function dotSizePx(size) {
  return SELECTOR_SIZE_PX[size] - 2 * (SELECTOR_BORDER_WIDTH_PX + DOT_GAP_PX);
}
function RadioGlyph() {
  return /* @__PURE__ */ jsx("span", { className: "NeofloRadio-ring", children: /* @__PURE__ */ jsx("span", { className: "NeofloRadio-dot" }) });
}
RadioGlyph.displayName = "RadioGlyph";
var ringGlyph = /* @__PURE__ */ jsx(RadioGlyph, {});
var StyledRadio = styled(Radio$1, {
  shouldForwardProp: (prop) => prop !== "neofloSize"
})(({ theme, neofloSize }) => ({
  padding: selectorInsetPx(neofloSize),
  "& .NeofloRadio-ring": {
    // `border-box`, so the 1px stroke eats into the 16 rather than
    // adding to it — Figma strokes inside the frame, and the sheet's
    // symbol measures 16 with the ring already in it.
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: SELECTOR_SIZE_PX[neofloSize],
    height: SELECTOR_SIZE_PX[neofloSize],
    borderRadius: "50%",
    borderWidth: SELECTOR_BORDER_WIDTH_PX,
    borderStyle: "solid",
    ...paired(theme, {
      backgroundColor: selectorTokens.restingFill,
      borderColor: selectorTokens.restingBorder
    })
  },
  // The dot grows in and shrinks out, on MUI's own curve for exactly
  // this — `easeIn` on the way out, `easeOut` on the way in, both at
  // `shortest`, which is what `RadioButtonIcon` uses. The library adds
  // no motion of its own (DESIGNER_QUESTIONS.md #25), and this is not
  // an addition: it is the animation a MUI radio already had, kept
  // through the change of glyph.
  "& .NeofloRadio-dot": {
    width: dotSizePx(neofloSize),
    height: dotSizePx(neofloSize),
    borderRadius: "50%",
    transform: "scale(0)",
    transition: theme.transitions.create("transform", {
      easing: theme.transitions.easing.easeIn,
      duration: theme.transitions.duration.shortest
    }),
    ...paired(theme, { backgroundColor: selectorTokens.accent })
  },
  "&.Mui-checked .NeofloRadio-dot": {
    transform: "scale(1)",
    transition: theme.transitions.create("transform", {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.shortest
    })
  },
  // Hover and selected are one cell on the sheet — the ring steps up a
  // rung and the surface behind it tints — so a selected radio and a
  // hovered one are the same ring, and the dot is the only thing that
  // says which is which. Unlike the checkbox, the fill never goes solid:
  // a ring with a hole in it is what makes a radio a radio.
  "&:hover .NeofloRadio-ring, &.Mui-checked .NeofloRadio-ring": paired(theme, {
    backgroundColor: selectorTokens.hoverFill,
    borderColor: selectorTokens.hoverBorder
  }),
  // Last, so it outranks the hover rule above at the same specificity.
  // MUI already stops the pointer on a disabled control, so this is
  // ordering rather than a live conflict.
  "&.Mui-disabled .NeofloRadio-ring": paired(theme, {
    backgroundColor: selectorTokens.disabledFill,
    borderColor: selectorTokens.disabledBorder
  }),
  "&.Mui-disabled .NeofloRadio-dot": paired(theme, {
    backgroundColor: selectorTokens.disabledMark
  })
}));
var Radio = React.forwardRef(
  ({ label, size = "md", "aria-label": ariaLabel, ...rest }, ref) => {
    const control = /* @__PURE__ */ jsx(
      StyledRadio,
      {
        ref,
        neofloSize: size,
        icon: ringGlyph,
        checkedIcon: ringGlyph,
        slotProps: { input: { "aria-label": ariaLabel } },
        ...rest
      }
    );
    if (label === void 0 || label === null) {
      return control;
    }
    return /* @__PURE__ */ jsx(SelectorFormControlLabel, { control, label });
  }
);
Radio.displayName = "Radio";
var RadioGroup = React.forwardRef(
  (props, ref) => /* @__PURE__ */ jsx(RadioGroup$1, { ref, ...props })
);
RadioGroup.displayName = "RadioGroup";

export { Radio, RadioGroup };
//# sourceMappingURL=chunk-OK442LAD.mjs.map
//# sourceMappingURL=chunk-OK442LAD.mjs.map