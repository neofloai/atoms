import { modePair, paired } from './chunk-RXTKMZMT.mjs';
import { spacing, typography, fontWeights, fontFamilies, text, border, surface, icon, radius } from './chunk-DMWQFVEP.mjs';
import * as React2 from 'react';
import { collapseClasses, List, ListItem as ListItem$1, listItemButtonClasses, listItemClasses, ListItemAvatar as ListItemAvatar$1, ListItemButton, listItemTextClasses, listItemIconClasses, ListItemIcon as ListItemIcon$1, ListItemText as ListItemText$1, ListSubheader, listSubheaderClasses } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx } from 'react/jsx-runtime';

var ListVariantContext = React2.createContext(
  { variant: "default", depth: 0 }
);

// src/components/List/listTokens.ts
var LIST_ROW_PADDING_PX = 16;
var LIST_CONTENT_GAP_PX = spacing.component.xs;
var LIST_ACTION_GAP_PX = spacing.component.xxs;
var LIST_BORDER_WIDTH_PX = 1;
var listPrimaryType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.regular,
  fontSize: typography.body.b1.size,
  lineHeight: `${typography.body.b1.leading}px`,
  letterSpacing: `${typography.body.b1.letterSpacing}em`
};
var listSecondaryType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.regular,
  fontSize: typography.body.b2.size,
  lineHeight: `${typography.body.b2.leading}px`,
  letterSpacing: `${typography.body.b2.letterSpacing}em`
};
function listRowSurface(theme) {
  return {
    borderBottomStyle: "solid",
    borderBottomWidth: LIST_BORDER_WIDTH_PX,
    backgroundClip: "padding-box",
    ...paired(theme, {
      backgroundColor: surface.layers.card1,
      borderBottomColor: border.layers.card1
    })
  };
}
var listRowState = {
  hoverFill: surface.layers.card2,
  focusRule: border.primary.focus,
  selectedFill: surface.primary.subtle,
  selectedHoverFill: surface.primary.subtleHover,
  disabledFill: surface.disabled.default,
  disabledRule: border.disabled.default,
  disabledInk: text.disabled.default
};
var NAV_ROW_PX = 28;
var NAV_ROW_INSET_PX = spacing.component.xs;
var NAV_GLYPH_GAP_PX = spacing.component.sm;
var NAV_ROW_GAP_PX = spacing.component.xxs;
var NAV_BRANCH_RULE_PX = 16;
var NAV_BRANCH_INDENT_PX = 40;
var navRowState = {
  ink: text.default.b2,
  glyph: icon.default.b2,
  currentInk: text.default.b1,
  currentGlyph: icon.default.b1,
  hoverFill: surface.layers.card3,
  selectedFill: modePair(
    surface.default.defaultHover,
    surface.default.defaultPressed
  ),
  disabledInk: text.disabled.default,
  branchRule: border.default.default
};
var listRowBox = {
  boxSizing: "border-box",
  gap: LIST_CONTENT_GAP_PX
};
var COLLAPSE = `.${collapseClasses.root}`;
var INNER = `.${collapseClasses.wrapper} > .${collapseClasses.wrapperInner}`;
var NavList = styled(List, {
  shouldForwardProp: (prop) => prop !== "nested"
})(({ theme, nested }) => ({
  display: "flex",
  flexDirection: "column",
  gap: NAV_ROW_GAP_PX,
  // Two levels deep, because a section that folds away under its label
  // is itself a `Collapse`, and a group's `Collapse` sits inside it.
  [`& > ${COLLAPSE}, & > ${COLLAPSE} > ${INNER} > ${COLLAPSE}`]: {
    marginTop: -NAV_ROW_GAP_PX
  },
  [`& > ${COLLAPSE} > ${INNER}, & > ${COLLAPSE} > ${INNER} > ${COLLAPSE} > ${INNER}`]: {
    display: "flex",
    flexDirection: "column",
    gap: NAV_ROW_GAP_PX,
    paddingTop: NAV_ROW_GAP_PX
  },
  ...nested && {
    position: "relative",
    paddingLeft: NAV_BRANCH_INDENT_PX,
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      bottom: 0,
      left: NAV_BRANCH_RULE_PX,
      borderLeftWidth: 1,
      borderLeftStyle: "solid",
      ...paired(theme, { borderLeftColor: navRowState.branchRule })
    }
  }
}));
var ListBase = React2.forwardRef(function List$1({ variant: variantProp, ...props }, ref) {
  const parent = React2.useContext(ListVariantContext);
  const variant = variantProp ?? parent.variant;
  const nav = variant === "nav";
  const depth = nav && parent.variant === "nav" ? parent.depth + 1 : 0;
  const context = React2.useMemo(() => ({ variant, depth }), [variant, depth]);
  return /* @__PURE__ */ jsx(ListVariantContext.Provider, { value: context, children: nav ? /* @__PURE__ */ jsx(NavList, { ref, nested: depth > 0, ...props, disablePadding: true }) : /* @__PURE__ */ jsx(List, { ref, ...props, disablePadding: true }) });
});
ListBase.displayName = "List";
var List2 = ListBase;
var StyledListItem = styled(ListItem$1)(({ theme }) => ({
  ...listRowBox,
  ...listRowSurface(theme),
  // MUI couples its two padding classes: `padding` carries 8px block,
  // and `gutters` only carries its 16px inline when `padding` is on too.
  // The coupling is kept — `disablePadding` has to strip both, or the
  // nested-button composition would indent by 32 — and only the block
  // value changes, 8 -> `Scale/300`.
  [`&.${listItemClasses.padding}`]: {
    paddingBlock: LIST_ROW_PADDING_PX,
    [`&.${listItemClasses.gutters}`]: {
      paddingInline: LIST_ROW_PADDING_PX
    }
  },
  // The trailing control, returned to normal flow. `marginInlineStart`
  // tops the row's 8px `gap` up to the `Scale/300` the sheet draws,
  // rather than restating 16 and fighting the gap.
  //
  // It is a flex line of its own because the sheet's `icon-button` cell
  // holds *two* controls, `Scale/100` apart. MUI leaves the slot a bare
  // block, which stacks them vertically and — since they are the same
  // filled shape — leaves them touching, reading as one tall control.
  // `flexShrink: 0` is the other half of the layout the sheet draws:
  // the control keeps its size and the title shortens around it.
  [`& > .${listItemClasses.secondaryAction}`]: {
    position: "static",
    transform: "none",
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
    gap: LIST_ACTION_GAP_PX,
    marginInlineStart: LIST_CONTENT_GAP_PX
  },
  // When the row delegates its padding to a nested button, the button
  // cannot also own the trailing inset — so the action carries it.
  [`&:not(.${listItemClasses.padding}) > .${listItemClasses.secondaryAction}`]: {
    marginInlineEnd: LIST_ROW_PADDING_PX
  },
  // Two rules on the nested button, both cancelling MUI's 48px reserve.
  // Written against `&.${listItemClasses.root}` so they outrank it on
  // specificity rather than on insertion order — the ambiguity
  // `MenuItem` documents for MUI's `dense` padding.
  //
  // The first restores the button's own gutter; the second takes it away
  // again when an action follows, because then the 16px between the two
  // is the row's gap rather than the button's padding.
  [`&.${listItemClasses.root} > .${listItemButtonClasses.gutters}`]: {
    paddingInlineEnd: LIST_ROW_PADDING_PX
  },
  [`&.${listItemClasses.root}:has(> .${listItemClasses.secondaryAction}) > .${listItemButtonClasses.root}`]: {
    paddingInlineEnd: 0
  },
  // ## The row paints the state of the button inside it
  //
  // A nested `ListItemButton` is only as wide as the row minus its
  // trailing control, so a fill painted by the button would stop short
  // and leave the control sitting on an untinted strip. Figma tints the
  // whole band. So the button gives up its fill (`ListItemButton.tsx`)
  // and these five rules put it back here, one class further out.
  //
  // Every selector below resolves to the same specificity — `:has()`
  // takes the specificity of its argument, and each argument is two
  // classes — so the cascade among them is source order, and they are
  // written in priority order with `disabled` last.
  [`&:has(> .${listItemButtonClasses.root}:hover)`]: paired(theme, {
    backgroundColor: listRowState.hoverFill
  }),
  [`&:has(> .${listItemButtonClasses.root}.${listItemButtonClasses.selected})`]: paired(theme, { backgroundColor: listRowState.selectedFill }),
  [`&:has(> .${listItemButtonClasses.selected}:hover)`]: paired(theme, {
    backgroundColor: listRowState.selectedHoverFill
  }),
  [`&:has(> .${listItemButtonClasses.root}.${listItemButtonClasses.focusVisible})`]: paired(theme, {
    backgroundColor: listRowState.hoverFill,
    borderBottomColor: listRowState.focusRule
  }),
  [`&:has(> .${listItemButtonClasses.root}.${listItemButtonClasses.disabled})`]: paired(theme, {
    backgroundColor: listRowState.disabledFill,
    borderBottomColor: listRowState.disabledRule
  })
}));
StyledListItem.displayName = "ListItem";
var ListItem = StyledListItem;
var ListItemAvatar = styled(ListItemAvatar$1)({
  minWidth: 0
});
ListItemAvatar.displayName = "ListItemAvatar";
var StyledListItemButton = styled(ListItemButton)(({ theme }) => ({
  ...listRowBox,
  ...listRowSurface(theme),
  // MUI's 8px block padding -> the sheet's `Scale/300`. Held at both
  // densities: the design draws one row, and `dense` changes the type
  // through MUI's list context rather than the inset — the same call
  // `MenuItem` makes about its own 8px.
  [`&.${listItemButtonClasses.root}`]: {
    paddingBlock: LIST_ROW_PADDING_PX
  },
  [`&.${listItemButtonClasses.root}:hover`]: {
    ...paired(theme, { backgroundColor: listRowState.hoverFill }),
    // Matches MUI: a touch device has no hover to leave behind. Back to
    // the resting fill rather than to `transparent`, because this row
    // paints its own surface.
    "@media (hover: none)": paired(theme, {
      backgroundColor: surface.layers.card1
    })
  },
  [`&.${listItemButtonClasses.root}.${listItemButtonClasses.selected}`]: paired(
    theme,
    { backgroundColor: listRowState.selectedFill }
  ),
  [`&.${listItemButtonClasses.selected}:hover`]: {
    ...paired(theme, { backgroundColor: listRowState.selectedHoverFill }),
    "@media (hover: none)": paired(theme, {
      backgroundColor: listRowState.selectedFill
    })
  },
  [`&.${listItemButtonClasses.root}.${listItemButtonClasses.focusVisible}`]: paired(theme, {
    backgroundColor: listRowState.hoverFill,
    borderBottomColor: listRowState.focusRule
  }),
  // Last, so it outranks every state above it at equal specificity.
  // MUI fades the whole row to 38% opacity; this system has disabled
  // surface, border, and text tokens, which keep the row legible-but-
  // inert and match every other disabled control here.
  [`&.${listItemButtonClasses.root}.${listItemButtonClasses.disabled}`]: {
    opacity: 1,
    ...paired(theme, {
      backgroundColor: listRowState.disabledFill,
      borderBottomColor: listRowState.disabledRule,
      // Reaches any leading glyph too: `ListItemIcon` inherits colour
      // here, and Phosphor icons paint with `currentColor`.
      color: listRowState.disabledInk
    }),
    [`& .${listItemTextClasses.primary}, & .${listItemTextClasses.secondary}`]: paired(theme, { color: listRowState.disabledInk })
  },
  // Hands the band over to the `ListItem` above, when there is one.
  // Equal specificity to the state rules and written last, so it wins.
  [`.${listItemClasses.root} &.${listItemButtonClasses.root}`]: {
    backgroundColor: "transparent",
    borderBottom: "none"
  }
}));
StyledListItemButton.displayName = "ListItemButton";
var NavListItemButton = styled(ListItemButton)(({ theme }) => ({
  ...listPrimaryType,
  boxSizing: "border-box",
  flexGrow: 0,
  height: NAV_ROW_PX,
  minHeight: NAV_ROW_PX,
  gap: NAV_GLYPH_GAP_PX,
  borderRadius: radius.xs,
  whiteSpace: "nowrap",
  ...paired(theme, { color: navRowState.ink }),
  [`&.${listItemButtonClasses.root}`]: {
    paddingInline: NAV_ROW_INSET_PX,
    paddingBlock: 0
  },
  // The glyph, in `ListItemIcon` or passed bare.
  [`& .${listItemIconClasses.root}, & > svg`]: {
    flexShrink: 0,
    ...paired(theme, { color: navRowState.glyph })
  },
  // `ListItemText` sets its own title ink and type for the list frame;
  // in a nav row the row decides both, so the title follows the row's
  // state.
  [`& .${listItemTextClasses.root}`]: {
    margin: 0,
    minWidth: 0
  },
  [`&.${listItemButtonClasses.root} .${listItemTextClasses.primary}`]: {
    color: "inherit",
    fontWeight: "inherit",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  },
  [`&.${listItemButtonClasses.root}:hover, &.${listItemButtonClasses.root}.${listItemButtonClasses.focusVisible}`]: paired(theme, { backgroundColor: navRowState.hoverFill }),
  [`&.${listItemButtonClasses.root}[aria-current="true"], &.${listItemButtonClasses.root}.${listItemButtonClasses.selected}`]: {
    fontWeight: fontWeights.medium,
    ...paired(theme, { color: navRowState.currentInk }),
    [`& .${listItemIconClasses.root}, & > svg`]: paired(theme, {
      color: navRowState.currentGlyph
    })
  },
  [`&.${listItemButtonClasses.root}.${listItemButtonClasses.selected}, &.${listItemButtonClasses.root}.${listItemButtonClasses.selected}:hover`]: paired(theme, { backgroundColor: navRowState.selectedFill }),
  [`&.${listItemButtonClasses.root}.${listItemButtonClasses.disabled}`]: {
    opacity: 1,
    ...paired(theme, { color: navRowState.disabledInk }),
    [`& .${listItemIconClasses.root}, & > svg`]: paired(theme, {
      color: navRowState.disabledInk
    })
  }
}));
NavListItemButton.displayName = "ListItemButton";
var ListItemButtonBase = React2.forwardRef(function ListItemButton(props, ref) {
  const { variant } = React2.useContext(ListVariantContext);
  const Row = variant === "nav" ? NavListItemButton : StyledListItemButton;
  return /* @__PURE__ */ jsx(Row, { ref, ...props });
});
ListItemButtonBase.displayName = "ListItemButton";
var ListItemButton2 = ListItemButtonBase;
var ListItemIcon = styled(ListItemIcon$1)({
  minWidth: 0,
  marginRight: 0,
  color: "inherit"
});
ListItemIcon.displayName = "ListItemIcon";
var StyledListItemText = styled(ListItemText$1)(({ theme }) => ({
  margin: 0,
  minWidth: 0,
  [`& .${listItemTextClasses.primary}`]: {
    ...listPrimaryType,
    wordBreak: "break-word",
    ...paired(theme, { color: text.default.b1 })
  },
  [`& .${listItemTextClasses.secondary}`]: {
    ...listSecondaryType,
    wordBreak: "break-word",
    ...paired(theme, { color: text.default.b2 })
  }
}));
StyledListItemText.displayName = "ListItemText";
var ListItemText = StyledListItemText;
var StyledListSubheader = styled(ListSubheader)(({ theme }) => ({
  fontFamily: fontFamilies.product.mono,
  fontSize: typography.body.b2.size,
  fontWeight: fontWeights.medium,
  lineHeight: `${typography.body.b2.leading}px`,
  letterSpacing: `${typography.body.b2.letterSpacing}em`,
  paddingBlock: spacing.component.xs,
  // MUI paints the label's band in `palette.background.paper` so a sticky
  // label hides the rows scrolling under it. That is `grey/25`, which
  // would sit as a pale slab on any other surface; `inherit` takes the
  // fill of whatever the label is in.
  backgroundColor: "inherit",
  ...paired(theme, { color: text.default.b3 }),
  // On MUI's `gutters` class, so `disableGutters` keeps working. The
  // list's own row inset, so the label lines up with the row text below.
  [`&.${listSubheaderClasses.gutters}`]: {
    paddingInline: LIST_ROW_PADDING_PX
  }
}));
StyledListSubheader.displayName = "ListSubheader";
var NavListSubheader = styled(StyledListSubheader)(({ theme }) => ({
  position: "static",
  display: "flex",
  alignItems: "center",
  gap: NAV_ROW_GAP_PX,
  paddingBlock: NAV_ROW_GAP_PX,
  // With the list's 4px gap, the 8px the sheet puts between a section's
  // label and its first row — whether the rows follow it directly or sit
  // in a `Collapse`, which trades the gap for 4px inside itself.
  marginBottom: NAV_ROW_GAP_PX,
  borderRadius: radius.xs,
  [`&.${listSubheaderClasses.gutters}`]: {
    paddingInline: NAV_ROW_INSET_PX
  },
  "&:is(button)": {
    width: "100%",
    // Not `margin: 0` — the label's own bottom margin has to survive the
    // reset.
    marginTop: 0,
    marginInline: 0,
    border: 0,
    background: "none",
    cursor: "pointer",
    textAlign: "left",
    outline: "none",
    "&:hover, &:focus-visible": paired(theme, {
      backgroundColor: navRowState.hoverFill
    })
  }
}));
NavListSubheader.displayName = "ListSubheader";
var ListSubheaderBase = React2.forwardRef(function ListSubheader(props, ref) {
  const { variant } = React2.useContext(ListVariantContext);
  const Label = variant === "nav" ? NavListSubheader : StyledListSubheader;
  return /* @__PURE__ */ jsx(Label, { ref, ...props });
});
ListSubheaderBase.displayName = "ListSubheader";
var ListSubheader2 = ListSubheaderBase;

export { List2 as List, ListItem, ListItemAvatar, ListItemButton2 as ListItemButton, ListItemIcon, ListItemText, ListSubheader2 as ListSubheader };
//# sourceMappingURL=chunk-SD56WDIF.mjs.map
//# sourceMappingURL=chunk-SD56WDIF.mjs.map