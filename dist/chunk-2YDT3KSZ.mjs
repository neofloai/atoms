import { glyph, cellType, HAIRLINE_WIDTH_PX, cell, panel, panelSurface, pickerFieldStyles, mergeSlotProps, CELL_RADIUS } from './chunk-Q45HAG2B.mjs';
import { CaretRightIcon, CaretLeftIcon, XIcon, ClockIcon } from './chunk-GTTQ34DC.mjs';
import { paired, pairedFocusRing } from './chunk-RXTKMZMT.mjs';
import { surface, spacing } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { iconButtonClasses, menuItemClasses } from '@mui/material';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import { timeClockClasses, clockClasses, clockNumberClasses, clockPointerClasses, multiSectionDigitalClockSectionClasses, digitalClockClasses, multiSectionDigitalClockClasses, TimePicker as TimePicker$1 } from '@mui/x-date-pickers';
import { jsx } from 'react/jsx-runtime';

// src/components/TimePicker/timePickerTokens.ts
var clockFace = {
  background: surface.layers.card3
};
var HOUSE_ICONS = {
  openPickerIcon: glyph(ClockIcon, "TimePickerOpenIcon"),
  clearIcon: glyph(XIcon, "TimePickerClearIcon"),
  leftArrowIcon: glyph(CaretLeftIcon, "TimePickerLeftArrowIcon"),
  rightArrowIcon: glyph(CaretRightIcon, "TimePickerRightArrowIcon")
};
function clockItem(theme) {
  return {
    ...cellType,
    borderRadius: CELL_RADIUS,
    padding: spacing.component.xs,
    // Flush vertically; the 4px each side is the panel's own inset, carried
    // in on the item because the scrolling column cannot pad itself.
    margin: `0 ${spacing.component.xxs}px`,
    // MUI's `&:first-of-type { marginTop: 4 }` on top of the panel's inset
    // would double it.
    "&:first-of-type": { marginTop: 0 },
    // MUI floors menu rows at 48px below the `sm` breakpoint, which would
    // make a column taller on a narrow window than on a wide one.
    minHeight: "auto",
    ...paired(theme, { color: cell.ink }),
    "&:hover": paired(theme, { backgroundColor: cell.hover }),
    "&:active": paired(theme, { backgroundColor: cell.pressed }),
    [`&.${menuItemClasses.focusVisible}`]: pairedFocusRing(
      theme,
      { backgroundColor: cell.hover },
      cell.focusRing,
      "inset"
    ),
    [`&.${menuItemClasses.selected}`]: {
      ...paired(theme, {
        backgroundColor: cell.selectedBackground,
        color: cell.selectedInk
      }),
      "&:hover": paired(theme, {
        backgroundColor: cell.selectedBackgroundHover,
        color: cell.selectedInk
      }),
      // MUI X scrolls the selected value into view and focuses it as the
      // clock opens, so a focused-selected row has to keep the selected fill
      // rather than picking up hover. It also has to restate the ring rather
      // than inherit the one above, which is a primary border drawn inside a
      // primary fill — see `cell.selectedFocusRing`.
      [`&.${menuItemClasses.focusVisible}`]: pairedFocusRing(
        theme,
        {
          backgroundColor: cell.selectedBackground,
          color: cell.selectedInk
        },
        cell.selectedFocusRing,
        "inset"
      )
    },
    // MUI fades a disabled row to 38% opacity; the house has a disabled ink,
    // which keeps the value legible-but-inert like every other control here.
    [`&.${menuItemClasses.disabled}`]: {
      opacity: 1,
      ...paired(theme, { color: cell.disabledInk })
    }
  };
}
var PanelPaper = styled(Paper)(({ theme }) => ({
  ...panelSurface(theme),
  /* --- Pointer devices: scrolling columns of values --- */
  [`& .${multiSectionDigitalClockClasses.root}`]: {
    // MUI rules off the bottom of the columns with `palette.divider`, which
    // in dark mode is a rung *darker* than the panel it sits on and reads
    // as a smudge rather than a line — the same correction `Menu` makes to
    // a standalone `Divider`.
    borderBottomWidth: HAIRLINE_WIDTH_PX,
    ...paired(theme, { borderBottomColor: panel.border })
  },
  // The hairline between the hours, minutes and meridiem columns, on the
  // same token for the same reason.
  [`& .${multiSectionDigitalClockSectionClasses.root}:not(:first-of-type)`]: {
    borderLeftWidth: HAIRLINE_WIDTH_PX,
    ...paired(theme, { borderLeftColor: panel.border })
  },
  // Both digital renderers share one item treatment. Which of the two MUI X
  // picks depends on how many options `timeSteps` produces —
  // `1440 / (hours * minutes)` — against
  // `thresholdToRenderTimeInASingleColumn`, 24 by default: at or below it one
  // list, above it separate columns. The default 5-minute step gives 288.
  [`& .${multiSectionDigitalClockSectionClasses.item}, & .${digitalClockClasses.item}`]: clockItem(theme),
  /* --- Touch devices: the analog face in the modal --- */
  [`& .${clockClasses.clock}`]: paired(theme, {
    backgroundColor: clockFace.background
  }),
  // The hand, and the dot it pivots on, both take the selected fill — the
  // face has exactly one selected value and the hand is what marks it.
  [`& .${clockClasses.pin}, & .${clockPointerClasses.root}`]: paired(theme, {
    backgroundColor: cell.selectedBackground
  }),
  // The ring at the end of the hand: on-colour ink inside, selected fill
  // around it, so the numeral it circles stays readable through the middle.
  [`& .${clockPointerClasses.thumb}`]: paired(theme, {
    backgroundColor: cell.selectedInk,
    borderColor: cell.selectedBackground
  }),
  [`& .${clockNumberClasses.root}`]: {
    ...cellType,
    ...paired(theme, { color: cell.ink }),
    [`&.${clockNumberClasses.selected}`]: paired(theme, {
      color: cell.selectedInk
    }),
    [`&.${clockNumberClasses.disabled}`]: paired(theme, {
      color: cell.disabledInk
    })
  },
  // AM / PM on the face itself, which only renders when the caller sets
  // `ampmInClock` — the mobile default puts the meridiem in the toolbar
  // instead, and the toolbar is coloured by `panelSurface`.
  [`& .${clockClasses.amButton}, & .${clockClasses.pmButton}`]: {
    ...paired(theme, { color: cell.ink }),
    "&:hover": paired(theme, { backgroundColor: cell.hover }),
    [`&.${clockClasses.selected}`]: {
      ...paired(theme, {
        backgroundColor: cell.selectedBackground,
        color: cell.selectedInk
      }),
      "&:hover": paired(theme, {
        backgroundColor: cell.selectedBackgroundHover,
        color: cell.selectedInk
      })
    }
  },
  [`& .${clockClasses.meridiemText}`]: cellType,
  // The hours/minutes arrows above the face, which are MUI `IconButton`s
  // rather than the house one.
  [`& .${timeClockClasses.arrowSwitcher} .${iconButtonClasses.root}`]: {
    ...paired(theme, { color: cell.glyph }),
    "&:hover": paired(theme, { backgroundColor: cell.hover }),
    [`&.${iconButtonClasses.disabled}`]: paired(theme, {
      color: cell.disabledInk
    })
  }
}));
var StyledTimePicker = styled(TimePicker$1, {
  shouldForwardProp: (prop) => prop !== "neofloStatus" && prop !== "neofloSize"
})(
  ({ theme, neofloStatus, neofloSize }) => pickerFieldStyles(theme, { status: neofloStatus, size: neofloSize })
);
var TimePicker = React.forwardRef(
  function TimePicker2({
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
      StyledTimePicker,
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
TimePicker.displayName = "TimePicker";

export { TimePicker };
//# sourceMappingURL=chunk-2YDT3KSZ.mjs.map
//# sourceMappingURL=chunk-2YDT3KSZ.mjs.map