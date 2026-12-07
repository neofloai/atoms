import { outlinedFieldStyles, fieldStatusInk, ADORNMENT_GLYPH_PX, fieldInk } from './chunk-2CD7JHGD.mjs';
import { CaretDownIcon } from './chunk-GTTQ34DC.mjs';
import { paired } from './chunk-RXTKMZMT.mjs';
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
    "& .MuiOutlinedInput-root": {
      ...root,
      cursor: "pointer",
      "&.Mui-disabled": {
        ...root["&.Mui-disabled"],
        cursor: "default"
      }
    },
    // MUI reserves fixed padding on the value slot for the arrow icon;
    // the caret flows through the root's `gap` instead, so it's zeroed.
    "& .MuiSelect-select.MuiSelect-select": {
      padding: 0,
      minHeight: "auto",
      display: "flex",
      alignItems: "center"
    },
    // MUI absolutely positions the arrow at the box edge; static lets it
    // sit in the flex flow after the value, spaced by the root's `gap`
    // like any other adornment, and in the same ink. The built-in 180deg
    // open-state rotation still applies.
    "& .MuiSelect-icon": {
      position: "static",
      top: "auto",
      right: "auto",
      width: ADORNMENT_GLYPH_PX,
      height: ADORNMENT_GLYPH_PX,
      // The value slot takes the row's full width, so without this the
      // caret was the flex item that gave way — 12px at `md`, 14 at `lg`.
      flexShrink: 0,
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
//# sourceMappingURL=chunk-BT6MA6KZ.mjs.map
//# sourceMappingURL=chunk-BT6MA6KZ.mjs.map