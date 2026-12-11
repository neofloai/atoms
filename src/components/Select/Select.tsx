'use client';

import * as React from 'react';
import { TextField as MuiTextField } from '@mui/material';
import { styled } from '@mui/material/styles';

import { CaretDownIcon } from '@/src/icons/glyphs';

import { paired } from '../_shared/actionStyles';
import {
  ADORNMENT_GLYPH_PX,
  FIELD_GAP_PX,
  FIELD_INSET_INLINE_PX,
  fieldBlockPadding,
  fieldInk,
  fieldStatusInk,
  outlinedFieldStyles,
} from '../_shared/fieldStyles';

import type { CSSObject } from '@mui/material/styles';
import type { SelectProps, SelectSize, SelectStatus } from './Select.types';

interface StyledSelectProps {
  neofloStatus?: SelectStatus;
  neofloSize: SelectSize;
}

/**
 * The field is `TextField`'s, outright: both are MUI `TextField`s, so
 * `outlinedFieldStyles` styles this one without restating anything. What
 * follows is only what a select adds — its caret, a pointer cursor, and the
 * field's padding on the value slot so a press anywhere in it opens the menu.
 *
 * Two things this used to do differently are gone with the 1 October
 * redraw, because the field they belonged to is gone: the resting value
 * read a step lighter (`b2`) than a text field's, and an open select
 * squared off its bottom corners and drew a primary underline to join
 * the menu below. The value now reads `b1` and focus is the same full
 * dark hairline every field uses. The sheet for `Select` itself (node
 * 3179:107344) has not been redrawn — DESIGNER_QUESTIONS.md #67.
 */
const StyledSelect = styled(MuiTextField, {
  shouldForwardProp: (prop) => prop !== 'neofloStatus' && prop !== 'neofloSize',
})<StyledSelectProps>(({ theme, neofloStatus, neofloSize }) => {
  const styles = outlinedFieldStyles(theme, {
    status: neofloStatus,
    size: neofloSize,
  });
  const root = styles['& .MuiOutlinedInput-root'] as CSSObject;
  const tone = neofloStatus ? fieldStatusInk[neofloStatus] : undefined;

  return {
    ...styles,
    // MUI opens the menu only from a press on the value slot, and closes it
    // again on a release outside that slot's box. So the slot must be the
    // whole field: the root's padding moves onto it, and the caret sits over
    // its right end with MUI's own `pointer-events: none`, letting a press on
    // the caret or the field's edge land on the slot. Laid out beside the
    // slot, as it once was, the caret and the padding opened nothing.
    '& .MuiOutlinedInput-root': {
      ...root,
      paddingBlock: 0,
      paddingInline: 0,
      cursor: 'pointer',
      '&.Mui-disabled': {
        ...(root['&.Mui-disabled'] as CSSObject),
        cursor: 'default',
      },
    },
    // The field's own insets, plus room at the end for the caret and the
    // gap before it, so a long value stops short of the caret. Three
    // classes because MUI's own end padding (32px) uses three of its own
    // and is inserted after this sheet: at equal weight it won.
    '& .MuiSelect-select.MuiSelect-select.MuiSelect-select': {
      boxSizing: 'border-box',
      paddingBlock: fieldBlockPadding(neofloSize),
      paddingLeft: FIELD_INSET_INLINE_PX,
      paddingRight: FIELD_INSET_INLINE_PX + ADORNMENT_GLYPH_PX + FIELD_GAP_PX,
      minHeight: 'auto',
      display: 'flex',
      alignItems: 'center',
    },
    // Centred by `top` rather than a transform, which MUI's 180deg
    // open-state rotation already uses.
    '& .MuiSelect-icon': {
      position: 'absolute',
      top: `calc(50% - ${ADORNMENT_GLYPH_PX / 2}px)`,
      right: FIELD_INSET_INLINE_PX,
      width: ADORNMENT_GLYPH_PX,
      height: ADORNMENT_GLYPH_PX,
      ...paired(theme, { color: tone ? tone.glyph : fieldInk.glyph }),
      '&.Mui-disabled': paired(theme, { color: fieldInk.disabledGlyph }),
    },
  };
});

/**
 * Branded select. Wraps MUI `TextField`'s `select` composition with
 * the Neoflo API from the Product Design System Figma (node
 * 3179:107344): exactly `TextField`'s field — the same two heights,
 * label row, states and statuses — with a Phosphor caret that flips on
 * open.
 *
 * Options are `MenuItem`s passed as children, same as MUI's own
 * `<TextField select>`.
 *
 * @example Basic select
 * <Select label="Country" defaultValue="us">
 *   <MenuItem value="us">United States</MenuItem>
 *   <MenuItem value="ca">Canada</MenuItem>
 * </Select>
 *
 * @example Validation error
 * <Select label="Plan" status="error" helperText="Choose a plan">
 *   <MenuItem value="pro">Pro</MenuItem>
 * </Select>
 *
 * @see Related: TextField
 */
export const Select = React.forwardRef<HTMLDivElement, SelectProps>(
  (
    {
      status,
      size = 'md',
      value,
      defaultValue,
      onChange,
      children,
      multiple,
      renderValue,
      ...rest
    },
    ref
  ) => {
    return (
      <StyledSelect
        ref={ref}
        select
        variant="outlined"
        error={status === 'error'}
        neofloStatus={status}
        neofloSize={size}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        slotProps={{
          inputLabel: { shrink: true, disableAnimation: true },
          select: { IconComponent: CaretDownIcon, multiple, renderValue },
        }}
        {...rest}
      >
        {children}
      </StyledSelect>
    );
  }
);

Select.displayName = 'Select';
