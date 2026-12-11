import { outlinedFieldStyles, fieldStatusInk, ADORNMENT_GLYPH_PX, FIELD_INSET_INLINE_PX, fieldInk, FIELD_GAP_PX, fieldBlockPadding } from './chunk-M5W6F3BH.mjs';
import { CaretDownIcon } from './chunk-GTTQ34DC.mjs';
import { paired } from './chunk-GMMLRHIJ.mjs';
import * as React from 'react';
import { TextField } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx } from 'react/jsx-runtime';

var StyledSelect = styled(TextField, {
  shouldForwardProp: (prop) => prop !== "neofloStatus" && prop !== "neofloSize"
})(({ theme, neofloStatus, neofloSize }) => {
  const styles = outlinedFieldStyles(theme, {
    status: neofloStatus,
    size: neofloSize
  });
  const root = styles["& .MuiOutlinedInput-root"];
  const tone = neofloStatus ? fieldStatusInk[neofloStatus] : void 0;
  return {
    ...styles,
    // MUI opens the menu only from a press on the value slot, and closes it
    // again on a release outside that slot's box. So the slot must be the
    // whole field: the root's padding moves onto it, and the caret sits over
    // its right end with MUI's own `pointer-events: none`, letting a press on
    // the caret or the field's edge land on the slot. Laid out beside the
    // slot, as it once was, the caret and the padding opened nothing.
    "& .MuiOutlinedInput-root": {
      ...root,
      paddingBlock: 0,
      paddingInline: 0,
      cursor: "pointer",
      "&.Mui-disabled": {
        ...root["&.Mui-disabled"],
        cursor: "default"
      }
    },
    // The field's own insets, plus room at the end for the caret and the
    // gap before it, so a long value stops short of the caret. Three
    // classes because MUI's own end padding (32px) uses three of its own
    // and is inserted after this sheet: at equal weight it won.
    "& .MuiSelect-select.MuiSelect-select.MuiSelect-select": {
      boxSizing: "border-box",
      paddingBlock: fieldBlockPadding(neofloSize),
      paddingLeft: FIELD_INSET_INLINE_PX,
      paddingRight: FIELD_INSET_INLINE_PX + ADORNMENT_GLYPH_PX + FIELD_GAP_PX,
      minHeight: "auto",
      display: "flex",
      alignItems: "center"
    },
    // Centred by `top` rather than a transform, which MUI's 180deg
    // open-state rotation already uses.
    "& .MuiSelect-icon": {
      position: "absolute",
      top: `calc(50% - ${ADORNMENT_GLYPH_PX / 2}px)`,
      right: FIELD_INSET_INLINE_PX,
      width: ADORNMENT_GLYPH_PX,
      height: ADORNMENT_GLYPH_PX,
      ...paired(theme, { color: tone ? tone.glyph : fieldInk.glyph }),
      "&.Mui-disabled": paired(theme, { color: fieldInk.disabledGlyph })
    }
  };
});
var Select = React.forwardRef(
  ({
    status,
    size = "md",
    value,
    defaultValue,
    onChange,
    children,
    multiple,
    renderValue,
    ...rest
  }, ref) => {
    return /* @__PURE__ */ jsx(
      StyledSelect,
      {
        ref,
        select: true,
        variant: "outlined",
        error: status === "error",
        neofloStatus: status,
        neofloSize: size,
        value,
        defaultValue,
        onChange,
        slotProps: {
          inputLabel: { shrink: true, disableAnimation: true },
          select: { IconComponent: CaretDownIcon, multiple, renderValue }
        },
        ...rest,
        children
      }
    );
  }
);
Select.displayName = "Select";

export { Select };
//# sourceMappingURL=chunk-YWFBQY5W.mjs.map
//# sourceMappingURL=chunk-YWFBQY5W.mjs.map