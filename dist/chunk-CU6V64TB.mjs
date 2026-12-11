import { Tag } from './chunk-ZR66PN5V.mjs';
import { CaretRightIcon, CaretLeftIcon } from './chunk-GTTQ34DC.mjs';
import { paired, FOCUS_RING_WIDTH_PX } from './chunk-GMMLRHIJ.mjs';
import { spacing, typography, text, surface, border, fontWeights, fontFamilies, radius } from './chunk-DMWQFVEP.mjs';
import * as React2 from 'react';
import { Tabs as Tabs$1, tabClasses, Tab as Tab$1, tabsClasses } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx, jsxs } from 'react/jsx-runtime';

var TabsContext = React2.createContext({});

// src/components/Tabs/tabTokens.ts
var TAB_PADDING_BLOCK_PX = spacing.component.sm;
var TAB_PADDING_INLINE_PX = 16;
var TAB_COUNT_GAP_PX = spacing.component.sm;
var TAB_LABEL_LEADING_PX = 20;
var labelType = typography.headings.h6;
var TABS_HEIGHT_PX = TAB_LABEL_LEADING_PX + TAB_PADDING_BLOCK_PX * 2;
var TAB_LIST_GAP_PX = 0;
var INDICATOR_WIDTH_PX = 1;
var RULE_WIDTH_PX = 1;
var labelWeight = "regular";
var ink = {
  /** `text/default/heading` — the darkest rung, on the selected tab. */
  selected: text.default.heading,
  /** `text/default/b3`, the correction's "caption / b3". */
  unselected: text.default.b3,
  /**
   * Hover leaves the ink alone — "unchanged from unselected". The
   * pointer is answered by a fill instead, which is new; see
   * `hoverFill`.
   */
  hover: text.default.b3,
  disabled: text.disabled.default
};
var hoverFill = surface.layers.card2;
var countInk = {
  selected: text.default.b1,
  unselected: text.default.subtle,
  disabled: text.disabled.default
};
var rule = border.layers.card2;
var indicator = border.layers.card5OnColor;
var indicatorDisabled = border.disabled.default;
var SCROLL_GLYPH_PX = 16;
function barStyles(theme, disabled, divider) {
  return {
    position: "relative",
    // No floor. MUI puts 48 here; the bar is as tall as its tabs, which
    // are as tall as their padding and their label.
    minHeight: 0,
    /*
     * The rule under the whole bar, as a pseudo-element rather than a
     * `border-bottom`.
     *
     * A border sits outside the root's padding box, which puts it
     * *below* the indicator instead of behind it: the selected tab would
     * show its rule with a grey one stacked under it, reading as one
     * thick line that changes weight at the selection. `::before` is
     * inserted ahead of the scroller in paint order, so the indicator
     * covers it with no z-index needed, and the bar measures what its
     * tabs measure rather than one pixel more.
     *
     * `divider={false}` drops it entirely, for a bar inside a container
     * that draws its own bottom border — two hairlines on one edge read
     * as a single slightly wrong line.
     */
    ...divider && {
      "&::before": {
        content: '""',
        position: "absolute",
        inset: "auto 0 0 0",
        height: RULE_WIDTH_PX,
        ...paired(theme, { backgroundColor: rule })
      }
    },
    [`& .${tabsClasses.list}`]: { gap: TAB_LIST_GAP_PX },
    /*
     * MUI measures the indicator from the tab's box, so the 16px of
     * padding either side of a label is what sets its width — nothing
     * here has to compute it.
     *
     * `borderRadius: 0` is explicit: the correction asks for square
     * corners flush to the strip's bottom edge, and at 1px a rounded
     * cap would render as a faded end rather than a curve.
     */
    [`& .${tabsClasses.indicator}`]: {
      height: INDICATOR_WIDTH_PX,
      borderRadius: 0,
      ...paired(theme, {
        backgroundColor: disabled ? indicatorDisabled : indicator
      })
    },
    [`& .${tabsClasses.scrollButtons} svg`]: {
      width: SCROLL_GLYPH_PX,
      height: SCROLL_GLYPH_PX
    },
    /*
     * Vertical is not drawn in Figma. Rather than invent a treatment, it
     * keeps every colour and size and rotates the layout: the rule moves
     * to the inline-end edge and the labels left-align, because a column
     * of centred text has no edge to read down. See
     * DESIGNER_QUESTIONS.md #40.
     */
    [`&.${tabsClasses.vertical}`]: {
      minHeight: 0,
      "&::before": {
        inset: "0 0 0 auto",
        width: RULE_WIDTH_PX,
        height: "auto"
      },
      [`& .${tabsClasses.indicator}`]: {
        // MUI sets `height` inline here and `width` from the stylesheet,
        // the opposite of the horizontal case.
        width: INDICATOR_WIDTH_PX
      },
      // Reached from the bar rather than set in `Tab.tsx`, because a tab
      // cannot see which way its parent runs. The two paddings swap: the
      // 16 that sets a horizontal tab's width becomes the distance from
      // the rule, and the 8 becomes the space between stacked labels.
      [`& .${tabClasses.root}`]: {
        padding: `${TAB_PADDING_BLOCK_PX}px ${TAB_PADDING_INLINE_PX}px`,
        // A column of centred text has no edge to read down.
        alignItems: "flex-start",
        textAlign: "start"
      }
    }
  };
}
var StyledTabs = styled(Tabs$1, {
  shouldForwardProp: (prop) => prop !== "neofloDisabled" && prop !== "neofloDivider"
})(
  ({ theme, neofloDisabled, neofloDivider }) => barStyles(theme, neofloDisabled, neofloDivider)
);
var StartCaret = () => /* @__PURE__ */ jsx(CaretLeftIcon, {});
StartCaret.displayName = "TabsStartCaret";
var EndCaret = () => /* @__PURE__ */ jsx(CaretRightIcon, {});
EndCaret.displayName = "TabsEndCaret";
var Tabs = React2.forwardRef(
  ({ disabled = false, divider = true, slots, ...rest }, ref) => {
    const barDefaults = React2.useMemo(() => ({ disabled }), [disabled]);
    return /* @__PURE__ */ jsx(TabsContext.Provider, { value: barDefaults, children: /* @__PURE__ */ jsx(
      StyledTabs,
      {
        ref,
        neofloDisabled: disabled,
        neofloDivider: divider,
        ...rest,
        slots: {
          startScrollButtonIcon: StartCaret,
          endScrollButtonIcon: EndCaret,
          ...slots
        }
      }
    ) });
  }
);
Tabs.displayName = "Tabs";
var geometry = {
  minHeight: 0,
  // MUI reserves 90px per tab and caps it at 360. The sheet's is as wide
  // as its label plus 16 either side and no wider (73px for "Open"), and
  // the bar's rhythm comes out of it — a long row wants
  // `variant="scrollable"`, or `wrapped` below.
  minWidth: 0,
  maxWidth: "none",
  padding: `${TAB_PADDING_BLOCK_PX}px ${TAB_PADDING_INLINE_PX}px`,
  // Rounds the ripple, the focus ring and the hover fill. The
  // indicator is not rounded with it: it is drawn by the bar, outside
  // this box, and the correction asks for square corners flush to the
  // strip's bottom edge.
  borderRadius: radius.xs,
  textTransform: "none",
  fontFamily: fontFamilies.product.sans,
  // One weight in every state — selection is carried by ink alone.
  fontWeight: fontWeights[labelWeight],
  fontSize: labelType.size,
  lineHeight: `${TAB_LABEL_LEADING_PX}px`,
  letterSpacing: `${labelType.letterSpacing}em`,
  // One row that scrolls, rather than tabs that wrap and break the 40px
  // box. MUI's `wrapped` opts back in where a long label needs it, and
  // brings back the 360px it needs something to wrap against.
  whiteSpace: "nowrap",
  [`&.${tabClasses.wrapped}`]: { whiteSpace: "normal", maxWidth: 360 },
  // A count pill sits in the tab's accessible name, not on top of it, so
  // it must not swallow the pointer or draw its own text cursor.
  "& .MuiChip-root": { cursor: "inherit" }
};
function stateStyles(theme) {
  return {
    ...paired(theme, { color: ink.unselected }),
    "&:hover": paired(theme, {
      color: ink.hover,
      backgroundColor: hoverFill
    }),
    /*
     * Ring only, and inset.
     *
     * `currentColor` rather than the house ring token: a tab sits
     * directly on the page with nothing behind it, where
     * `border/default/defaultPressed` measures 2.19:1 (DESIGNER_QUESTIONS
     * .md #38) while the tab's own ink clears 3:1 in both schemes.
     * `Link` made the same call for the same reason.
     *
     * Inset rather than the house `outer` placement because a tab spans
     * the bar's full height: an outer ring would have nothing above or
     * below to sit in, and `variant="scrollable"` would clip it. The
     * 8px of vertical and 16px of horizontal padding are what keep a 3px
     * ring clear of the glyphs.
     */
    "&.Mui-focusVisible": {
      boxShadow: `inset 0 0 0 ${FOCUS_RING_WIDTH_PX}px currentColor`
    },
    // No fill on the selected tab, under the pointer or otherwise: the
    // indicator is what says which tab this is, and a fill here would
    // make hover and selection the same signal again.
    [`&.${tabClasses.selected}`]: {
      ...paired(theme, { color: ink.selected }),
      "&:hover": { backgroundColor: "transparent" }
    },
    [`&.${tabClasses.disabled}`]: {
      ...paired(theme, { color: ink.disabled }),
      "&:hover": { backgroundColor: "transparent" }
    }
  };
}
var StyledTab = styled(Tab$1)(({ theme }) => ({
  ...geometry,
  ...stateStyles(theme)
}));
var TabLabel = styled("span")({
  display: "inline-flex",
  alignItems: "center",
  gap: TAB_COUNT_GAP_PX
});
var Tab = React2.forwardRef(
  ({ count, label, disabled, ...rest }, ref) => {
    const bar = React2.useContext(TabsContext);
    const isDisabled = Boolean(disabled) || Boolean(bar.disabled);
    const { selected } = rest;
    const content = count === void 0 || count === null ? label : /* @__PURE__ */ jsxs(TabLabel, { children: [
      label,
      /* @__PURE__ */ jsx(
        Tag,
        {
          variant: "secondary",
          colors: {
            text: isDisabled ? countInk.disabled : selected ? countInk.selected : countInk.unselected
          },
          component: "span",
          label: count
        }
      )
    ] });
    return /* @__PURE__ */ jsx(StyledTab, { ref, disabled: isDisabled, label: content, ...rest });
  }
);
Tab.displayName = "Tab";

export { TABS_HEIGHT_PX, Tab, Tabs };
//# sourceMappingURL=chunk-CU6V64TB.mjs.map
//# sourceMappingURL=chunk-CU6V64TB.mjs.map