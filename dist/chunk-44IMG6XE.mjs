import { IconButton } from './chunk-57P26ON4.mjs';
import { XIcon } from './chunk-GTTQ34DC.mjs';
import { paired, modePair, pairedFocusRing } from './chunk-GMMLRHIJ.mjs';
import { spacing, radius, border, surface, typography, text, fontWeights } from './chunk-DMWQFVEP.mjs';
import { Dialog as Dialog$1, dialogClasses, DialogTitle as DialogTitle$1, DialogContent as DialogContent$1, dialogContentClasses, dialogTitleClasses, DialogContentText as DialogContentText$1, DialogActions as DialogActions$1, dialogActionsClasses } from '@mui/material';
import { styled } from '@mui/material/styles';
import * as React from 'react';
import { jsxs, jsx } from 'react/jsx-runtime';

// src/components/Dialog/dialogRegions.ts
var DIALOG_PADDING_BLOCK_PX = 16;
var DIALOG_PADDING_INLINE_PX = spacing.component.md;
var DIALOG_TITLE_PADDING_TOP_PX = spacing.component.md;
var DIALOG_TITLE_PADDING_BOTTOM_PX = spacing.component.xs;
var DIALOG_RADIUS_PX = radius.lg;
var DIALOG_BORDER_WIDTH_PX = 1;
var DIALOG_ACTIONS_GAP_PX = spacing.component.xxs;
var DIALOG_TITLE_ICON_SIZE_PX = 44;
var DIALOG_TITLE_ICON_GLYPH_PX = 24;
var DIALOG_TITLE_GAP_PX = spacing.component.xs;

// src/components/Dialog/Dialog.tsx
var Dialog = styled(Dialog$1)(({ theme }) => ({
  [`& .${dialogClasses.paper}`]: {
    ...paired(theme, {
      backgroundColor: surface.layers.card1,
      borderColor: border.layers.card1
    }),
    borderWidth: DIALOG_BORDER_WIDTH_PX,
    borderStyle: "solid",
    borderRadius: DIALOG_RADIUS_PX,
    boxShadow: "none",
    backgroundImage: "none"
  },
  // MUI squares the corners when `fullScreen` is set, from a rule on the
  // paper's own class — one specificity rung below the descendant selector
  // above, which would otherwise put the 16px radius back on a panel that
  // has no outside edge to round. Restated at matching specificity and
  // declared after it so `fullScreen` still wins.
  [`& .${dialogClasses.paperFullScreen}`]: {
    borderRadius: 0
  }
}));
Dialog.displayName = "Dialog";
var titleType = typography.headings.h5;
var subtitleType = typography.body.b1;
var TitleRoot = styled(DialogTitle$1)({
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: DIALOG_PADDING_INLINE_PX,
  paddingTop: DIALOG_TITLE_PADDING_TOP_PX,
  paddingBottom: DIALOG_TITLE_PADDING_BOTTOM_PX,
  paddingLeft: DIALOG_PADDING_INLINE_PX,
  paddingRight: DIALOG_PADDING_INLINE_PX
  // Restated rather than inferred. `styled()` collapses MUI's
  // `OverridableComponent` generic down to its default root and drops
  // `component` altogether, so without this the `component="div"` below
  // fails to compile while still rendering a div at runtime — the same
  // cast `Card` and the picker panels use.
});
var LeadingBlock = styled("div")({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: DIALOG_TITLE_GAP_PX,
  minWidth: 0
});
var IconBadge = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  width: DIALOG_TITLE_ICON_SIZE_PX,
  height: DIALOG_TITLE_ICON_SIZE_PX,
  borderRadius: radius.sm,
  ...paired(theme, {
    backgroundColor: surface.primary.default,
    color: text.default["heading on-color"]
  }),
  // The consumer passes their own glyph, so its size is pinned here
  // rather than trusted to arrive at 24 — Phosphor's own default is 24,
  // but an icon from anywhere else would not be.
  "& > svg": {
    width: DIALOG_TITLE_ICON_GLYPH_PX,
    height: DIALOG_TITLE_ICON_GLYPH_PX
  }
}));
var closeFill = {
  rest: surface.layers.card2,
  hover: modePair(surface.default.defaultHover, surface.layers.card3),
  pressed: modePair(surface.default.defaultPressed, surface.layers.card3)
};
var CloseButton = styled(IconButton)(({ theme }) => ({
  "&&": {
    ...paired(theme, { backgroundColor: closeFill.rest }),
    "&:hover": paired(theme, { backgroundColor: closeFill.hover }),
    "&:active": paired(theme, { backgroundColor: closeFill.pressed }),
    "&.Mui-focusVisible": pairedFocusRing(
      theme,
      { backgroundColor: closeFill.hover },
      border.default.defaultPressed
    )
  }
}));
var TextBlock = styled("div")({
  display: "flex",
  flexDirection: "column",
  minWidth: 0
});
var TitleLine = styled("h2")(({ theme }) => ({
  margin: 0,
  fontSize: titleType.size,
  fontWeight: fontWeights.medium,
  lineHeight: `${titleType.leading}px`,
  letterSpacing: `${titleType.letterSpacing}em`,
  ...paired(theme, { color: text.default.heading })
}));
var SubtitleLine = styled("p")(({ theme }) => ({
  margin: 0,
  fontSize: subtitleType.size,
  fontWeight: fontWeights.regular,
  lineHeight: `${subtitleType.leading}px`,
  letterSpacing: `${subtitleType.letterSpacing}em`,
  ...paired(theme, { color: text.default.b1 })
}));
var DialogTitle = React.forwardRef(
  function DialogTitle2({ children, subtitle, icon, onClose, slotProps, ...rest }, ref) {
    return /* @__PURE__ */ jsxs(TitleRoot, { ref, component: "div", ...rest, children: [
      /* @__PURE__ */ jsxs(LeadingBlock, { children: [
        icon ? /* @__PURE__ */ jsx(IconBadge, { children: icon }) : null,
        /* @__PURE__ */ jsxs(TextBlock, { children: [
          /* @__PURE__ */ jsx(TitleLine, { children }),
          subtitle ? /* @__PURE__ */ jsx(SubtitleLine, { children: subtitle }) : null
        ] })
      ] }),
      onClose ? /* @__PURE__ */ jsx(
        CloseButton,
        {
          variant: "secondary",
          appearance: "contained",
          size: "sm",
          "aria-label": "Close",
          ...slotProps?.closeButton,
          onClick: onClose,
          children: /* @__PURE__ */ jsx(XIcon, {})
        }
      ) : null
    ] });
  }
);
DialogTitle.displayName = "DialogTitle";
var DialogContent = styled(DialogContent$1)(({ theme }) => ({
  paddingTop: DIALOG_PADDING_BLOCK_PX,
  paddingBottom: DIALOG_PADDING_BLOCK_PX,
  paddingLeft: DIALOG_PADDING_INLINE_PX,
  paddingRight: DIALOG_PADDING_INLINE_PX,
  // The doubled `&&` is deliberate. MUI's own rule for this selector is
  // written at the same specificity, and which of two equal rules wins
  // comes down to the order Emotion inserts them — which for a wrapper
  // around an already-styled component is not the order they are written
  // in. Doubling the class settles it without depending on insertion
  // order. Same fix the picker field uses on its focused outline.
  [`.${dialogTitleClasses.root} + &&`]: {
    paddingTop: DIALOG_PADDING_BLOCK_PX
  },
  [`&&.${dialogContentClasses.dividers}`]: {
    borderTopWidth: DIALOG_BORDER_WIDTH_PX,
    borderBottomWidth: DIALOG_BORDER_WIDTH_PX,
    borderTopStyle: "solid",
    borderBottomStyle: "solid",
    ...paired(theme, {
      borderTopColor: border.layers.card1,
      borderBottomColor: border.layers.card1
    })
  }
}));
DialogContent.displayName = "DialogContent";
var bodyType = typography.body.b1;
var DialogContentText = styled(DialogContentText$1)(({ theme }) => ({
  "&&": {
    fontSize: bodyType.size,
    fontWeight: fontWeights.regular,
    lineHeight: `${bodyType.leading}px`,
    letterSpacing: `${bodyType.letterSpacing}em`,
    ...paired(theme, { color: text.default.b1 })
  }
}));
DialogContentText.displayName = "DialogContentText";
var DialogActions = styled(DialogActions$1)(({ theme }) => ({
  // Whether a footer that carries a description in two of its three cells
  // is asking for more than a bare row is open — see DESIGNER_QUESTIONS.md
  // #44. Kept as a `//` note rather than in the JSDoc above, which ships
  // in `dist/index.d.ts`.
  paddingTop: DIALOG_PADDING_BLOCK_PX,
  paddingBottom: DIALOG_PADDING_BLOCK_PX,
  paddingLeft: DIALOG_PADDING_INLINE_PX,
  paddingRight: DIALOG_PADDING_INLINE_PX,
  borderTopWidth: DIALOG_BORDER_WIDTH_PX,
  borderTopStyle: "solid",
  ...paired(theme, { borderTopColor: border.layers.card1 }),
  // MUI writes its 8px gap as a margin on every child after the first,
  // scoped to the `spacing` class it drops when `disableSpacing` is set.
  // Restated at the same shape one class heavier, so 4px wins on
  // specificity rather than on Emotion's insertion order — and so
  // `disableSpacing` keeps working.
  [`&.${dialogActionsClasses.spacing} > :not(style) ~ :not(style)`]: {
    marginLeft: DIALOG_ACTIONS_GAP_PX
  }
}));
DialogActions.displayName = "DialogActions";

export { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle };
//# sourceMappingURL=chunk-44IMG6XE.mjs.map
//# sourceMappingURL=chunk-44IMG6XE.mjs.map