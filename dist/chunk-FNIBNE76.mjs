import { SELECTOR_BORDER_WIDTH_PX, SELECTOR_SIZE_PX, selectorTokens, selectorInsetPx } from './chunk-WZKZUSYQ.mjs';
import { SelectorFormControlLabel } from './chunk-VJAYMA2X.mjs';
import { paired } from './chunk-GMMLRHIJ.mjs';
import * as React from 'react';
import { Checkbox as Checkbox$1 } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx } from 'react/jsx-runtime';

var BOX_RADIUS_PX = 2;
var CHECK_GLYPH = {
  sm: {
    width: 7.2,
    height: 5.4,
    viewBox: "0 0 7.2 5.4",
    d: "M0.6 3L2.65717 4.6L6.6 0.6",
    strokeWidth: 1.2
  },
  md: {
    width: 9.5,
    height: 7.8375,
    viewBox: "0 0 9.5 7.8375",
    d: "M0.75 4.35L3.03572 6.75L8.75 0.75",
    strokeWidth: 1.5
  }
};
var DASH_GLYPH = {
  sm: {
    width: 7.5,
    height: 1.5,
    viewBox: "0 0 7.5 1.5",
    d: "M0.75 0.75H6.75",
    strokeWidth: 1.5
  },
  md: {
    width: 9.5,
    height: 1.5,
    viewBox: "0 0 9.5 1.5",
    d: "M0.75 0.75H8.75",
    strokeWidth: 1.5
  }
};
function CheckboxGlyph({ mark }) {
  return /* @__PURE__ */ jsx("span", { className: "NeofloCheckbox-box", children: mark && /* @__PURE__ */ jsx(
    "svg",
    {
      width: mark.width,
      height: mark.height,
      viewBox: mark.viewBox,
      fill: "none",
      "aria-hidden": "true",
      focusable: "false",
      children: /* @__PURE__ */ jsx(
        "path",
        {
          d: mark.d,
          stroke: "currentColor",
          strokeWidth: mark.strokeWidth,
          strokeLinecap: "round"
        }
      )
    }
  ) });
}
CheckboxGlyph.displayName = "CheckboxGlyph";
var StyledCheckbox = styled(Checkbox$1, {
  shouldForwardProp: (prop) => prop !== "neofloSize"
})(({ theme, neofloSize }) => ({
  padding: selectorInsetPx(neofloSize),
  "& .NeofloCheckbox-box": {
    // `border-box`, so the ring eats into the 16 rather than adding to
    // it — the sheet's symbol measures 16 with its stroke already in it.
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: SELECTOR_SIZE_PX[neofloSize],
    height: SELECTOR_SIZE_PX[neofloSize],
    borderRadius: BOX_RADIUS_PX,
    borderWidth: SELECTOR_BORDER_WIDTH_PX,
    borderStyle: "solid",
    ...paired(theme, {
      backgroundColor: selectorTokens.restingFill,
      borderColor: selectorTokens.restingBorder
    })
  },
  "&:hover .NeofloCheckbox-box": paired(theme, {
    backgroundColor: selectorTokens.hoverFill,
    borderColor: selectorTokens.hoverBorder
  }),
  // Checked and indeterminate are one cell on the sheet: the box fills
  // with the accent and the mark changes from a tick to a dash. The
  // border takes the fill's own colour rather than being dropped, so the
  // box stays 16 across all six states instead of gaining back the two
  // pixels the ring was eating.
  [`&.Mui-checked .NeofloCheckbox-box,
    &.MuiCheckbox-indeterminate .NeofloCheckbox-box`]: paired(theme, {
    backgroundColor: selectorTokens.accent,
    borderColor: selectorTokens.accent,
    color: selectorTokens.onAccent
  }),
  // Last, so it outranks the hover and checked rules at equal
  // specificity. MUI already stops the pointer on a disabled control,
  // so the hover half is ordering rather than a live conflict.
  "&.Mui-disabled .NeofloCheckbox-box": paired(theme, {
    backgroundColor: selectorTokens.disabledFill,
    borderColor: selectorTokens.disabledBorder,
    color: selectorTokens.disabledMark
  })
}));
var Checkbox = React.forwardRef(
  ({ label, size = "md", "aria-label": ariaLabel, ...rest }, ref) => {
    const control = /* @__PURE__ */ jsx(
      StyledCheckbox,
      {
        ref,
        neofloSize: size,
        icon: /* @__PURE__ */ jsx(CheckboxGlyph, {}),
        checkedIcon: /* @__PURE__ */ jsx(CheckboxGlyph, { mark: CHECK_GLYPH[size] }),
        indeterminateIcon: /* @__PURE__ */ jsx(CheckboxGlyph, { mark: DASH_GLYPH[size] }),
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
Checkbox.displayName = "Checkbox";

export { Checkbox };
//# sourceMappingURL=chunk-FNIBNE76.mjs.map
//# sourceMappingURL=chunk-FNIBNE76.mjs.map