import { CaretDownIcon, CaretRightIcon } from './chunk-GTTQ34DC.mjs';
import { paired, focusRing } from './chunk-RXTKMZMT.mjs';
import { radius, typography, fontWeights, fontFamilies, surface, icon, border, text, spacing } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { Step, ButtonBase, buttonBaseClasses, StepConnector as StepConnector$1, stepConnectorClasses, StepContent as StepContent$1, stepContentClasses, useStepContext, StepLabel as StepLabel$1, stepLabelClasses, Stepper } from '@mui/material';
import { jsx, jsxs, Fragment } from 'react/jsx-runtime';
import { styled } from '@mui/material/styles';

var StepBase = React.forwardRef(function Step$1(props, ref) {
  return /* @__PURE__ */ jsx(Step, { ref, ...props });
});
StepBase.displayName = "Step";
var Step2 = StepBase;

// src/components/Stepper/stepperTokens.ts
var INDICATOR_COLUMN_PX = 12;
var DOT_SIZE_PX = 8;
var PIN_SIZE_PX = INDICATOR_COLUMN_PX;
var LINE_WIDTH_PX = 2;
var STEP_GAP_PX = 16;
var LINE_INSET_PX = (INDICATOR_COLUMN_PX - LINE_WIDTH_PX) / 2;
var CONTENT_INSET_PX = INDICATOR_COLUMN_PX + STEP_GAP_PX;
var CONTENT_PADDING_LEFT_PX = CONTENT_INSET_PX - LINE_INSET_PX - LINE_WIDTH_PX;
var COLLAPSE_ROW_HEIGHT_PX = 32;
var COLLAPSE_ICON_SIZE_PX = 16;
var DOT_RADIUS = radius.full;
var labelType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.medium,
  fontSize: typography.body.b1.size,
  lineHeight: `${typography.body.b1.leading}px`,
  letterSpacing: `${typography.body.b1.letterSpacing}em`
};
var descriptionType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.regular,
  fontSize: typography.body.b2.size,
  lineHeight: `${typography.body.b2.leading}px`,
  letterSpacing: `${typography.body.b2.letterSpacing}em`
};
var collapseType = labelType;
var dot = {
  done: surface.primary.default,
  pending: surface.disabled.default
};
var pin = {
  done: icon.primary[4],
  pending: icon.default["caption on-color"]
};
var line = {
  done: border.primary.focus,
  pending: border.layers.card1
};
var ink = {
  label: text.default.b1,
  description: text.default.b3,
  /** The collapse row's label and its caret, both `#343eb3`. */
  collapse: text.primary[2],
  collapseGlyph: icon.primary[2]
};
var collapseDots = surface.primary.default;
var errorState = {
  dot: surface.error.default,
  label: text.error[2]
};
var ELLIPSIS_DOTS = 3;
var CollapseRoot = styled("span")({
  display: "flex",
  alignItems: "center",
  height: COLLAPSE_ROW_HEIGHT_PX
});
var EllipsisColumn = styled("span")({
  width: CONTENT_INSET_PX,
  paddingRight: STEP_GAP_PX,
  flexShrink: 0,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: LINE_WIDTH_PX
});
var EllipsisDot = styled("span")(({ theme }) => ({
  width: LINE_WIDTH_PX,
  height: LINE_WIDTH_PX,
  borderRadius: DOT_RADIUS,
  ...paired(theme, { backgroundColor: collapseDots })
}));
var CollapseButton = styled(ButtonBase)(({ theme }) => ({
  ...collapseType,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: spacing.component.xs,
  height: COLLAPSE_ROW_HEIGHT_PX,
  padding: 0,
  borderRadius: radius.sm,
  // The caret is `icon/primary/2` and the label `text/primary/2`, which
  // hold the same value in both modes — so one colour, inherited.
  ...paired(theme, { color: ink.collapse }),
  "&:hover": {
    textDecorationLine: "underline",
    textDecorationThickness: "from-font",
    textUnderlinePosition: "from-font"
  },
  [`&.${buttonBaseClasses.focusVisible}`]: focusRing(
    theme,
    border.primary.focus
  ),
  "& svg": { flexShrink: 0 }
}));
var StepCollapse = React.forwardRef(({ expanded = false, count, onChange, onClick, children, ...rest }, ref) => {
  const handleClick = (event) => {
    onClick?.(event);
    onChange?.(event, !expanded);
  };
  const label = children ?? (expanded ? "Collapse events" : count == null ? "Show more events" : `+ ${count} more events`);
  const Caret = expanded ? CaretDownIcon : CaretRightIcon;
  return /* @__PURE__ */ jsxs(CollapseRoot, { children: [
    /* @__PURE__ */ jsx(EllipsisColumn, { "aria-hidden": true, children: Array.from({ length: ELLIPSIS_DOTS }, (_unused, index) => /* @__PURE__ */ jsx(EllipsisDot, {}, index)) }),
    /* @__PURE__ */ jsxs(CollapseButton, { ref, onClick: handleClick, ...rest, children: [
      label,
      /* @__PURE__ */ jsx(Caret, { size: COLLAPSE_ICON_SIZE_PX })
    ] })
  ] });
});
StepCollapse.displayName = "StepCollapse";
var StyledStepConnector = styled(StepConnector$1)(({ theme }) => ({
  [`&.${stepConnectorClasses.vertical}`]: {
    marginLeft: LINE_INSET_PX,
    padding: 0
  },
  [`& .${stepConnectorClasses.line}`]: {
    ...paired(theme, { borderColor: line.pending })
  },
  [`&.${stepConnectorClasses.vertical} .${stepConnectorClasses.line}`]: {
    borderLeftWidth: LINE_WIDTH_PX,
    minHeight: STEP_GAP_PX
  },
  [`&.${stepConnectorClasses.horizontal} .${stepConnectorClasses.line}`]: {
    borderTopWidth: LINE_WIDTH_PX
  },
  [`&.${stepConnectorClasses.active} .${stepConnectorClasses.line}`]: paired(
    theme,
    { borderColor: line.done }
  ),
  [`&.${stepConnectorClasses.completed} .${stepConnectorClasses.line}`]: paired(
    theme,
    { borderColor: line.done }
  )
}));
var StepConnector = React.forwardRef(
  (props, ref) => /* @__PURE__ */ jsx(StyledStepConnector, { ref, ...props })
);
StepConnector.displayName = "StepConnector";
var StyledStepContent = styled(StepContent$1, {
  shouldForwardProp: (prop) => prop !== "neofloDone"
})(({ theme, neofloDone }) => ({
  /*
   * The line beside the content, and the content's own inset. The border
   * starts at 5px so it continues the connector's rule exactly, spends
   * 2px on itself, and the 21px of padding lands the text on the same
   * 28px as the header above it.
   */
  marginLeft: LINE_INSET_PX,
  paddingLeft: CONTENT_PADDING_LEFT_PX,
  paddingRight: 0,
  borderLeftStyle: "solid",
  borderLeftWidth: LINE_WIDTH_PX,
  ...descriptionType,
  ...paired(theme, {
    borderLeftColor: neofloDone ? line.done : line.pending,
    color: ink.description
  }),
  /*
   * No line under the last step — the pin's taper is the end of it.
   *
   * MUI already does this, via a `last` variant that sets
   * `borderLeft: none`. Restated because that variant lives inside MUI's
   * own class while the 2px longhand above lives in this wrapper's, which
   * is injected afterwards and would otherwise put the border back.
   */
  [`&.${stepContentClasses.last}`]: {
    borderLeftWidth: 0
  }
}));
var StepContent = React.forwardRef(
  (props, ref) => {
    const stepContext = useStepContext();
    const neofloDone = "active" in stepContext ? stepContext.active || stepContext.completed : false;
    return /* @__PURE__ */ jsx(StyledStepContent, { ref, neofloDone, ...props });
  }
);
StepContent.displayName = "StepContent";
var PIN_PATH = "M10 4C10 8.20914 6.20914 12 6 12C5.79086 12 2 8.20914 2 4C2 1.79086 3.79086 0 6 0C8.20914 0 10 1.79086 10 4Z";
function markerColor({ neofloDone, neofloError }, tokens) {
  if (neofloError) return errorState.dot;
  return neofloDone ? tokens.done : tokens.pending;
}
var forwardState = (prop) => prop !== "neofloDone" && prop !== "neofloError";
var Dot = styled("span", { shouldForwardProp: forwardState })(
  ({ theme, ...state }) => ({
    display: "block",
    flexShrink: 0,
    width: DOT_SIZE_PX,
    height: DOT_SIZE_PX,
    borderRadius: DOT_RADIUS,
    ...paired(theme, { backgroundColor: markerColor(state, dot) })
  })
);
var Pin = styled("svg", { shouldForwardProp: forwardState })(
  ({ theme, ...state }) => ({
    display: "block",
    flexShrink: 0,
    width: PIN_SIZE_PX,
    height: PIN_SIZE_PX,
    ...paired(theme, { color: markerColor(state, pin) })
  })
);
function StepIndicator({
  active = false,
  completed = false,
  error = false,
  icon: icon2,
  className
}) {
  const stepContext = useStepContext();
  const isLast = "last" in stepContext ? stepContext.last : false;
  if (React.isValidElement(icon2)) {
    return /* @__PURE__ */ jsx(Fragment, { children: icon2 });
  }
  const state = { neofloDone: active || completed, neofloError: error };
  return isLast ? /* @__PURE__ */ jsx(Pin, { className, viewBox: `0 0 ${PIN_SIZE_PX} ${PIN_SIZE_PX}`, ...state, children: /* @__PURE__ */ jsx("path", { d: PIN_PATH, fill: "currentColor" }) }) : /* @__PURE__ */ jsx(Dot, { className, ...state });
}
StepIndicator.displayName = "StepIndicator";
var StyledStepLabel = styled(StepLabel$1)(({ theme }) => ({
  // Figma's row is the height of its label. MUI pads it 8px top and
  // bottom in vertical orientation, which would add 16px to every step.
  [`&.${stepLabelClasses.vertical}`]: {
    padding: 0
  },
  /*
   * The indicator column plus the gap, as one box: 28px wide with 16px of
   * it padding, which leaves a 12px content area for the dot to centre
   * in. Stated as the total rather than as `width: 12` because
   * `box-sizing: border-box` would otherwise subtract the padding from
   * the 12 and squeeze the dot.
   */
  [`& .${stepLabelClasses.iconContainer}`]: {
    width: CONTENT_INSET_PX,
    paddingRight: STEP_GAP_PX,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0
  },
  /*
   * Anything in the label container that is not the header — which means
   * `optional` — is a description, so it takes the description's type and
   * ink and the header overrides both. Saves the caller wrapping the
   * caption in a `Typography` to get the design's small text.
   */
  [`& .${stepLabelClasses.labelContainer}`]: {
    ...descriptionType,
    ...paired(theme, { color: ink.description }),
    [`& .${stepLabelClasses.label}`]: {
      ...labelType,
      ...paired(theme, { color: ink.label }),
      // Pinned against MUI's three state overrides, all of which move the
      // header this design keeps still.
      [`&.${stepLabelClasses.active}, &.${stepLabelClasses.completed}, &.${stepLabelClasses.disabled}`]: {
        ...labelType,
        ...paired(theme, { color: ink.label })
      },
      // `error` is the one state that does move it — see `errorState`.
      [`&.${stepLabelClasses.error}`]: paired(theme, {
        color: errorState.label
      })
    }
  }
}));
var StepLabelBase = React.forwardRef(
  ({ slots, ...rest }, ref) => /* @__PURE__ */ jsx(
    StyledStepLabel,
    {
      ref,
      ...rest,
      slots: { stepIcon: StepIndicator, ...slots }
    }
  )
);
StepLabelBase.displayName = "StepLabel";
var StepLabel = StepLabelBase;
var StepperBase = React.forwardRef(function Stepper$1({
  orientation = "vertical",
  connector = /* @__PURE__ */ jsx(StepConnector, {}),
  ...rest
}, ref) {
  return /* @__PURE__ */ jsx(
    Stepper,
    {
      ref,
      orientation,
      connector,
      ...rest
    }
  );
});
StepperBase.displayName = "Stepper";
var Stepper2 = StepperBase;

export { Step2 as Step, StepCollapse, StepConnector, StepContent, StepLabel, Stepper2 as Stepper };
//# sourceMappingURL=chunk-4PAPTX7B.mjs.map
//# sourceMappingURL=chunk-4PAPTX7B.mjs.map