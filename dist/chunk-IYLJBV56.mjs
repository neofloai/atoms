import { CaretDownIcon } from './chunk-GTTQ34DC.mjs';
import { paired, pairedFocusRing } from './chunk-GMMLRHIJ.mjs';
import { spacing, typography, fontWeights, fontFamilies, surface, border, text, icon } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { Accordion, accordionClasses, AccordionActions as AccordionActions$1, AccordionDetails as AccordionDetails$1, AccordionSummary, accordionSummaryClasses } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx } from 'react/jsx-runtime';

// src/components/Accordion/accordionTokens.ts
var ACCORDION_PADDING_PX = 16;
var ACCORDION_GAP_PX = spacing.component.xs;
var ACCORDION_BORDER_WIDTH_PX = 1;
var EXPAND_ICON_SIZE_PX = 16;
var accordionType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.regular,
  fontSize: typography.body.b1.size,
  lineHeight: `${typography.body.b1.leading}px`,
  letterSpacing: `${typography.body.b1.letterSpacing}em`
};
var StyledAccordion = styled(Accordion)(({ theme }) => ({
  ...paired(theme, {
    backgroundColor: surface.layers.card1,
    borderBottomColor: border.layers.card1
  }),
  borderBottomStyle: "solid",
  borderBottomWidth: ACCORDION_BORDER_WIDTH_PX,
  boxShadow: "none",
  backgroundImage: "none",
  // MUI's separator, disabled — see the header comment.
  "&::before": { display: "none" },
  // Undoes `action.disabledBackground`. Same specificity as MUI's rule,
  // and `styled(MuiAccordion)` merges the wrapper's declarations after
  // MUI's own into one class, so this wins on order.
  [`&.${accordionClasses.disabled}`]: paired(theme, {
    backgroundColor: surface.layers.card1
  })
}));
var AccordionBase = React.forwardRef(function Accordion(props, ref) {
  return /* @__PURE__ */ jsx(StyledAccordion, { ref, ...props, square: true, disableGutters: true });
});
AccordionBase.displayName = "Accordion";
var Accordion2 = AccordionBase;
var AccordionActions = styled(AccordionActions$1)({
  padding: `0 ${ACCORDION_PADDING_PX}px ${ACCORDION_PADDING_PX}px`
});
AccordionActions.displayName = "AccordionActions";
var AccordionDetails = styled(AccordionDetails$1)(({ theme }) => ({
  ...accordionType,
  padding: `0 ${ACCORDION_PADDING_PX}px ${ACCORDION_PADDING_PX}px`,
  ...paired(theme, { color: text.default.b2 })
}));
AccordionDetails.displayName = "AccordionDetails";
var StyledAccordionSummary = styled(AccordionSummary)(({ theme }) => ({
  ...accordionType,
  padding: ACCORDION_PADDING_PX,
  gap: ACCORDION_GAP_PX,
  // MUI floors the row at 48px — 4px taller than the design's closed
  // item on its own, before the padding is counted.
  minHeight: 0,
  ...paired(theme, { color: text.default.b1 }),
  transition: theme.transitions.create(
    ["padding-bottom", "background-color"],
    { duration: theme.transitions.duration.shortest }
  ),
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
  "&:hover": paired(theme, { backgroundColor: surface.layers.card2 }),
  "&:active": paired(theme, { backgroundColor: surface.layers.card3 }),
  [`&.${accordionSummaryClasses.focusVisible}`]: pairedFocusRing(
    theme,
    { backgroundColor: surface.layers.card2 },
    border.default.defaultPressed,
    "inset"
  ),
  [`&.${accordionSummaryClasses.expanded}`]: {
    paddingBottom: ACCORDION_GAP_PX
  },
  [`&.${accordionSummaryClasses.disabled}`]: {
    opacity: 1,
    ...paired(theme, { color: text.disabled.default })
  },
  // MUI's content carries 12px vertical margins that grow to 20px when
  // expanded, on top of the row's own padding. The design's spacing is
  // all padding, so the margins go.
  [`& .${accordionSummaryClasses.content}`]: {
    margin: 0,
    // Figma gives the title `word-break: break-word` over a `min-width`
    // floor, so a long title wraps inside the row instead of pushing the
    // caret out of it.
    minWidth: 0,
    wordBreak: "break-word",
    [`&.${accordionSummaryClasses.expanded}`]: { margin: 0 }
  },
  // MUI paints the caret from `palette.action.active`; the design names
  // `icon/default/b1`, the same value as the title. `flex-shrink` is
  // Figma's `shrink-0` — without it a wrapping title squashes the glyph.
  [`& .${accordionSummaryClasses.expandIconWrapper}`]: {
    flexShrink: 0,
    ...paired(theme, { color: icon.default.b1 })
  }
}));
var AccordionSummaryBase = React.forwardRef(function AccordionSummary({
  expandIcon = /* @__PURE__ */ jsx(CaretDownIcon, { size: EXPAND_ICON_SIZE_PX }),
  ...rest
}, ref) {
  return /* @__PURE__ */ jsx(StyledAccordionSummary, { ref, expandIcon, ...rest });
});
AccordionSummaryBase.displayName = "AccordionSummary";
var AccordionSummary2 = AccordionSummaryBase;

export { Accordion2 as Accordion, AccordionActions, AccordionDetails, AccordionSummary2 as AccordionSummary };
//# sourceMappingURL=chunk-IYLJBV56.mjs.map
//# sourceMappingURL=chunk-IYLJBV56.mjs.map