import { glyph, CELL_RADIUS, cellType, HAIRLINE_WIDTH_PX, cellLabelType, headerType, cell, panelSurface, pickerFieldStyles, mergeSlotProps } from './chunk-Q45HAG2B.mjs';
import { CaretRightIcon, CaretLeftIcon, CaretDownIcon, XIcon, CalendarBlankIcon } from './chunk-GTTQ34DC.mjs';
import { paired, pairedFocusRing } from './chunk-RXTKMZMT.mjs';
import { border, surface, spacing } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { iconButtonClasses } from '@mui/material';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import { dateCalendarClasses, monthCalendarClasses, yearCalendarClasses, pickerDayClasses, dayCalendarClasses, pickersCalendarHeaderClasses, DatePicker as DatePicker$1 } from '@mui/x-date-pickers';
import { jsx } from 'react/jsx-runtime';

// src/components/DatePicker/datePickerTokens.ts
var today = {
  background: surface.primary.subtle,
  border: border.primary.focus
};
var HOUSE_ICONS = {
  openPickerIcon: glyph(CalendarBlankIcon, "DatePickerOpenIcon"),
  clearIcon: glyph(XIcon, "DatePickerClearIcon"),
  switchViewIcon: glyph(CaretDownIcon, "DatePickerSwitchViewIcon"),
  leftArrowIcon: glyph(CaretLeftIcon, "DatePickerLeftArrowIcon"),
  rightArrowIcon: glyph(CaretRightIcon, "DatePickerRightArrowIcon")
};
var PanelPaper = styled(Paper)(({ theme }) => ({
  ...panelSurface(theme),
  // --- Month header: the label, its caret, and the two arrows ---
  [`& .${pickersCalendarHeaderClasses.root}`]: {
    // MUI's default header reserves a 30px top margin for a floating
    // label the house field does not have.
    paddingLeft: spacing.component.xs,
    paddingRight: spacing.component.xs,
    marginTop: spacing.component.xxs,
    marginBottom: spacing.component.xxs,
    [`& .${pickersCalendarHeaderClasses.label}`]: {
      ...headerType,
      ...paired(theme, { color: cell.ink })
    },
    [`& .${pickersCalendarHeaderClasses.switchViewIcon}`]: paired(theme, {
      color: cell.glyph
    }),
    // The arrow buttons and the view-switch button, which are MUI
    // `IconButton`s rather than the house one, so they are recoloured
    // here instead of inheriting.
    [`& .${iconButtonClasses.root}`]: {
      ...paired(theme, { color: cell.glyph }),
      "&:hover": paired(theme, { backgroundColor: cell.hover }),
      [`&.${iconButtonClasses.disabled}`]: paired(theme, {
        color: cell.disabledInk
      })
    }
  },
  // --- The weekday row ---
  [`& .${dayCalendarClasses.weekDayLabel}`]: {
    ...cellLabelType,
    ...paired(theme, { color: cell.muted })
  },
  [`& .${dayCalendarClasses.weekNumberLabel}, & .${dayCalendarClasses.weekNumber}`]: {
    ...cellLabelType,
    ...paired(theme, { color: cell.muted })
  },
  // --- Day cells ---
  [`& .${pickerDayClasses.root}`]: {
    ...cellType,
    ...paired(theme, { color: cell.ink }),
    "&:hover": paired(theme, { backgroundColor: cell.hover }),
    "&:active": paired(theme, { backgroundColor: cell.pressed }),
    // `pairedFocusRing` rather than `paired` + `focusRing`, which would
    // drop one of the two dark blocks — see `actionStyles.ts`.
    "&:focus-visible": pairedFocusRing(
      theme,
      { backgroundColor: cell.hover },
      cell.focusRing,
      "inset"
    ),
    // Today, while it is not the selected day. The fill and the ring go in
    // one `paired` call so neither discards the other's dark block, and it
    // replaces MUI X's own `alpha(primary, 0.12)` — see `today`.
    [`&.${pickerDayClasses.today}:not(.${pickerDayClasses.selected})`]: {
      borderWidth: HAIRLINE_WIDTH_PX,
      borderStyle: "solid",
      ...paired(theme, {
        backgroundColor: today.background,
        borderColor: today.border
      })
    },
    [`&.${pickerDayClasses.dayOutsideMonth}`]: paired(theme, {
      color: cell.muted
    }),
    // MUI keys the selected day off the theme's primary palette; the
    // house fill and its on-colour ink go on together so neither
    // `paired` call discards the other's dark block.
    [`&.${pickerDayClasses.selected}`]: {
      ...paired(theme, {
        backgroundColor: cell.selectedBackground,
        color: cell.selectedInk
      }),
      // `:hover` only, deliberately not `:focus`. MUI X moves focus to the
      // selected day as the calendar opens, so pairing the two would show
      // every freshly opened picker's selection in the hover fill.
      "&:hover": paired(theme, {
        backgroundColor: cell.selectedBackgroundHover,
        color: cell.selectedInk
      }),
      // Restated rather than inherited from the `:focus-visible` above,
      // whose ring is a primary border drawn inside a primary fill — see
      // `cell.selectedFocusRing`.
      "&:focus-visible": pairedFocusRing(
        theme,
        {
          backgroundColor: cell.selectedBackground,
          color: cell.selectedInk
        },
        cell.selectedFocusRing,
        "inset"
      )
    },
    [`&.${pickerDayClasses.disabled}`]: paired(theme, {
      color: cell.disabledInk
    })
  },
  // --- Month and year cells, in the `month` and `year` views ---
  [`& .${monthCalendarClasses.button}, & .${yearCalendarClasses.button}`]: {
    ...cellType,
    borderRadius: CELL_RADIUS,
    ...paired(theme, { color: cell.ink }),
    "&:hover": paired(theme, { backgroundColor: cell.hover }),
    "&:active": paired(theme, { backgroundColor: cell.pressed }),
    "&:focus-visible": pairedFocusRing(
      theme,
      { backgroundColor: cell.hover },
      cell.focusRing,
      "inset"
    ),
    [`&.${monthCalendarClasses.selected}, &.${yearCalendarClasses.selected}`]: {
      ...paired(theme, {
        backgroundColor: cell.selectedBackground,
        color: cell.selectedInk
      }),
      // `:hover` and the restated ring, both for the reasons given on the
      // selected day above.
      "&:hover": paired(theme, {
        backgroundColor: cell.selectedBackgroundHover,
        color: cell.selectedInk
      }),
      "&:focus-visible": pairedFocusRing(
        theme,
        {
          backgroundColor: cell.selectedBackground,
          color: cell.selectedInk
        },
        cell.selectedFocusRing,
        "inset"
      )
    },
    [`&.${monthCalendarClasses.disabled}, &.${yearCalendarClasses.disabled}`]: paired(theme, { color: cell.disabledInk })
  },
  [`& .${dateCalendarClasses.root}`]: {
    // MUI caps the calendar at 336px; the panel's own 4px inset would
    // otherwise be swallowed by the grid's fixed width.
    maxWidth: "100%"
  }
}));
var StyledDatePicker = styled(DatePicker$1, {
  shouldForwardProp: (prop) => prop !== "neofloStatus" && prop !== "neofloSize"
})(
  ({ theme, neofloStatus, neofloSize }) => pickerFieldStyles(theme, { status: neofloStatus, size: neofloSize })
);
var DatePicker = React.forwardRef(
  function DatePicker2({
    status,
    size = "md",
    helperText,
    fullWidth,
    clearable,
    slots,
    slotProps,
    ...rest
  }, ref) {
    return /* @__PURE__ */ jsx(
      StyledDatePicker,
      {
        ref,
        neofloStatus: status,
        neofloSize: size,
        slots: {
          desktopPaper: PanelPaper,
          mobilePaper: PanelPaper,
          ...HOUSE_ICONS,
          // Spread last so a caller replacing any slot — including the
          // paper or an icon — still wins.
          ...slots
        },
        slotProps: {
          ...slotProps,
          textField: mergeSlotProps(
            {
              error: status === "error",
              helperText,
              fullWidth,
              // `shrink` pins the label above the field and, with the
              // zeroed legend in the styles, keeps the notch closed.
              slotProps: {
                inputLabel: { shrink: true, disableAnimation: true }
              }
            },
            slotProps?.textField
          ),
          field: mergeSlotProps({ clearable }, slotProps?.field)
        },
        ...rest
      }
    );
  }
);
DatePicker.displayName = "DatePicker";

export { DatePicker };
//# sourceMappingURL=chunk-D7VMQ3RZ.mjs.map
//# sourceMappingURL=chunk-D7VMQ3RZ.mjs.map