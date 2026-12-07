import { SelectorFormControlLabel } from './chunk-6VXDGGMF.mjs';
import { paired } from './chunk-RXTKMZMT.mjs';
import { border, surface } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { Switch as Switch$1, switchClasses } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx } from 'react/jsx-runtime';

var THUMB_SIZE_PX = 16;
var TRACK_WIDTH_PX = 28;
var TRACK_HEIGHT_PX = 12;
var SWITCH_BASE_PADDING_PX = 7;
var THUMB_OVERHANG_PX = (THUMB_SIZE_PX - TRACK_HEIGHT_PX) / 2;
var ROOT_PADDING_X_PX = SWITCH_BASE_PADDING_PX + THUMB_OVERHANG_PX;
var ROOT_PADDING_Y_PX = SWITCH_BASE_PADDING_PX + THUMB_OVERHANG_PX;
var ROOT_WIDTH_PX = TRACK_WIDTH_PX + ROOT_PADDING_X_PX * 2;
var ROOT_HEIGHT_PX = TRACK_HEIGHT_PX + ROOT_PADDING_Y_PX * 2;
var CHECKED_TRANSLATE_X_PX = ROOT_WIDTH_PX - THUMB_SIZE_PX - SWITCH_BASE_PADDING_PX * 2;
var StyledSwitch = styled(Switch$1)(({ theme }) => ({
  width: ROOT_WIDTH_PX,
  height: ROOT_HEIGHT_PX,
  padding: `${ROOT_PADDING_Y_PX}px ${ROOT_PADDING_X_PX}px`,
  [`& .${switchClasses.switchBase}`]: {
    padding: SWITCH_BASE_PADDING_PX
  },
  [`& .${switchClasses.track}`]: {
    opacity: 1,
    ...paired(theme, { backgroundColor: surface.default.defaultPressed })
  },
  [`& .${switchClasses.thumb}`]: {
    width: THUMB_SIZE_PX,
    height: THUMB_SIZE_PX,
    ...paired(theme, {
      backgroundColor: surface.default.default,
      borderColor: border.primary.defaultHover
    })
  },
  /*
   * MUI's own switchBase carries an unconditional
   * `&.checked {transform:translateX(20px)}`, declared directly on
   * switchBase's own generated class — an equal-specificity tie
   * against a same-shape selector here, which resolved in MUI's
   * favour in earlier testing (its default 20px overshot a narrower
   * root and clipped the thumb behind `overflow: hidden`). Repeating
   * `.switchBase` below adds one more class than MUI's own rule can
   * match, so this wins outright regardless of stylesheet insertion
   * order.
   */
  [`& .${switchClasses.switchBase}.${switchClasses.checked}`]: {
    transform: `translateX(${CHECKED_TRANSLATE_X_PX}px)`
  },
  /*
   * MUI's own switchBase carries an unconditional
   * `&.checked + .track {opacity:.5}` (and the disabled equivalent),
   * declared directly on switchBase's own generated class — an
   * equal-specificity tie against a same-shape selector here that
   * resolved in MUI's favour in testing, leaving the checked/disabled
   * track visibly washed out. Repeating `.switchBase` in the selectors
   * below adds one more class than MUI's own rule can match, so these
   * win outright instead of depending on stylesheet insertion order.
   * Checked is declared before disabled so a disabled + checked switch
   * falls through to the muted disabled colours instead of the primary
   * ones (both ties on specificity; later wins).
   */
  [`& .${switchClasses.switchBase}.${switchClasses.checked} + .${switchClasses.track}`]: {
    opacity: 1,
    ...paired(theme, { backgroundColor: surface.primary.defaultPressed })
  },
  [`& .${switchClasses.switchBase}.${switchClasses.checked} .${switchClasses.thumb}`]: paired(theme, {
    backgroundColor: surface.primary.defaultHover,
    borderColor: surface.soft.defaultPressed
  }),
  [`& .${switchClasses.switchBase}.${switchClasses.disabled} + .${switchClasses.track}`]: {
    opacity: 1,
    ...paired(theme, { backgroundColor: surface.default.defaultPressed })
  },
  [`& .${switchClasses.switchBase}.${switchClasses.disabled} .${switchClasses.thumb}`]: {
    ...paired(theme, { backgroundColor: border.default.defaultHover }),
    borderColor: "transparent"
  }
}));
var Switch = React.forwardRef(
  ({ label, "aria-label": ariaLabel, ...rest }, ref) => {
    const control = /* @__PURE__ */ jsx(
      StyledSwitch,
      {
        ref,
        color: "default",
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
Switch.displayName = "Switch";

export { Switch };
//# sourceMappingURL=chunk-TIDNCP2M.mjs.map
//# sourceMappingURL=chunk-TIDNCP2M.mjs.map