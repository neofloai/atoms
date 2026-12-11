import { TABLE_CHECKBOX_CELL_WIDTH_PX, TABLE_CELL_PADDING_INLINE_PX, TABLE_BORDER_WIDTH_PX, tableHeaderType, tableCellType, tableHeaderFill, tableRule, TABLE_CELL_GAP_TWO_LINE_PX, TABLE_CELL_GAP_PX, TABLE_CELL_ICON_OFFSET_PX, tableIconInk, TABLE_CELL_SECONDARY_GAP_PX, tableSecondaryType, tableRowFill, TABLE_HEADER_ROW_HEIGHT_PX, TABLE_ROW_HEIGHT_PX, TABLE_SORT_ICON_PX, TABLE_SORT_TINT_RADIUS_PX, TABLE_SORT_TINT_PADDING_PX, TABLE_SORT_TINT_HEIGHT_PX, TABLE_EDGE_INSET_PX } from './chunk-EESLEZN5.mjs';
import { ArrowDownIcon, ArrowUpIcon, ArrowsDownUpIcon } from './chunk-GTTQ34DC.mjs';
import { paired } from './chunk-GMMLRHIJ.mjs';
import { border, text, surface } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { Table as Table$1, tableRowClasses, tableCellClasses, TableBody as TableBody$1, TableCell as TableCell$1, TableContainer as TableContainer$1, TableHead as TableHead$1, TableRow as TableRow$1, TableSortLabel as TableSortLabel$1, tableSortLabelClasses } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx, jsxs } from 'react/jsx-runtime';

var TableContext = React.createContext({
  size: "md",
  region: "body",
  stickyHeader: false
});
function useTableContext() {
  return React.useContext(TableContext);
}
var TableRoot = styled(Table$1)(({ theme }) => ({
  [`& .${tableRowClasses.root}:has(+ .${tableRowClasses.selected}) .${tableCellClasses.root}`]: paired(theme, { borderBottomColor: border.primary.defaultHover })
}));
var Table = React.forwardRef(
  function Table2({ size = "md", stickyHeader = false, ...rest }, ref) {
    const context = React.useMemo(
      () => ({ size, region: "body", stickyHeader }),
      [size, stickyHeader]
    );
    return /* @__PURE__ */ jsx(TableContext.Provider, { value: context, children: /* @__PURE__ */ jsx(TableRoot, { ref, stickyHeader, ...rest }) });
  }
);
Table.displayName = "Table";
var TableBody = React.forwardRef(function TableBody2(props, ref) {
  const { size, stickyHeader } = useTableContext();
  const context = React.useMemo(
    () => ({ size, region: "body", stickyHeader }),
    [size, stickyHeader]
  );
  return /* @__PURE__ */ jsx(TableContext.Provider, { value: context, children: /* @__PURE__ */ jsx(TableBody$1, { ref, ...props }) });
});
TableBody.displayName = "TableBody";
function edgeInsetStyles(inset) {
  const edge = inset ? TABLE_CELL_PADDING_INLINE_PX + TABLE_EDGE_INSET_PX : 0;
  return {
    "&:first-child": { paddingInlineStart: edge },
    "&:last-child": { paddingInlineEnd: edge }
  };
}
var CellRoot = styled(TableCell$1, {
  shouldForwardProp: (prop) => prop !== "neofloRegion"
})(({ theme, neofloRegion, padding, align }) => {
  const head = neofloRegion === "head";
  const bare = padding === "none";
  return {
    ...head ? tableHeaderType : tableCellType,
    ...paired(theme, {
      color: head ? text.default.b3 : text.default.b1,
      borderBottomColor: tableRule
    }),
    borderBottomStyle: "solid",
    borderBottomWidth: TABLE_BORDER_WIDTH_PX,
    // No vertical padding at all: the row fixes the height and
    // `vertical-align: middle` centres whatever is in here, which is what
    // lets one line and two lines share a row without either knowing.
    paddingBlock: 0,
    // One line, because the row is one height. A wrapping cell is the one
    // thing that can break the design: `height` on a `<tr>` is a floor
    // rather than a ceiling, so a second line pushes that row taller than
    // its neighbours and the table stops reading as a grid. The design has
    // no wrapping cell anywhere — its long-text variant truncates, and the
    // only two-line cell is a deliberate `secondary`.
    //
    // A column that genuinely needs prose says so:
    // `sx={{ whiteSpace: 'normal' }}`, and pairs it with a `maxWidth` or an
    // ellipsis.
    whiteSpace: "nowrap",
    paddingInline: bare ? 0 : TABLE_CELL_PADDING_INLINE_PX,
    ...edgeInsetStyles(!bare),
    // A selection column is as narrow as its control, with the cell's own
    // padding either side and nothing else. The control's padding goes, which is
    // the same move MUI makes for its dense tables: it is a touch target
    // on a form, and here it is 9px of dead space in a 32px column.
    //
    // `&&` rather than `&`, to raise the rule to two classes. At one class
    // it ties with the control's own, and a tie is settled by which
    // emotion class was inserted first — which depends on render order, so
    // the header's checkbox kept its padding and the body's lost it.
    ...padding === "checkbox" && {
      width: TABLE_CHECKBOX_CELL_WIDTH_PX,
      "&& > *": { padding: 0 }
    },
    // Inherited by the layout row below, the way MUI has
    // `align="right"` reach `TableSortLabel` through `flex-direction`.
    ...align === "center" && { justifyContent: "center" },
    // The header strip's fill, whether or not it is pinned. It has to be
    // opaque while it is — rows would otherwise scroll through it — and
    // the design now gives it a fill regardless, so `stickyHeader` no
    // longer changes how the strip looks, only where it sits.
    ...head && paired(theme, { backgroundColor: tableHeaderFill })
  };
});
var CellLayout = styled("span", {
  shouldForwardProp: (prop) => prop !== "neofloTwoLine"
})(({ neofloTwoLine }) => ({
  display: "flex",
  flexDirection: "inherit",
  justifyContent: "inherit",
  // A glyph beside one line centres against it, because there the line
  // box and the text are the same thing. Beside two lines it aligns to
  // the top and is nudged down onto the first line's cap height —
  // centred against a 35px block it floats between the two and reads as
  // belonging to neither.
  alignItems: neofloTwoLine ? "flex-start" : "center",
  gap: neofloTwoLine ? TABLE_CELL_GAP_TWO_LINE_PX : TABLE_CELL_GAP_PX,
  minWidth: 0
}));
var LeadingSlot = styled("span", {
  shouldForwardProp: (prop) => prop !== "neofloTwoLine"
})(({ theme, neofloTwoLine }) => ({
  display: "inline-flex",
  alignItems: "center",
  flexShrink: 0,
  // The 2 that lands a top-aligned glyph on the first line's cap
  // height rather than on its line box.
  marginBlockStart: neofloTwoLine ? TABLE_CELL_ICON_OFFSET_PX : 0,
  ...paired(theme, {
    color: neofloTwoLine ? tableIconInk.twoLine : tableIconInk.oneLine
  })
}));
var TextColumn = styled("span")({
  display: "flex",
  flexDirection: "column",
  gap: TABLE_CELL_SECONDARY_GAP_PX,
  minWidth: 0
});
var SecondaryLine = styled("span")(({ theme }) => ({
  ...tableSecondaryType,
  ...paired(theme, { color: text.default.b3 })
}));
var TableCell = React.forwardRef(
  function TableCell2({ icon, secondary, children, ...rest }, ref) {
    const { region } = useTableContext();
    const twoLine = secondary != null;
    const textBlock = twoLine ? /* @__PURE__ */ jsxs(TextColumn, { children: [
      children,
      /* @__PURE__ */ jsx(SecondaryLine, { "data-neoflo-table-secondary": true, children: secondary })
    ] }) : children;
    return /* @__PURE__ */ jsx(CellRoot, { ref, neofloRegion: region, ...rest, children: icon != null ? /* @__PURE__ */ jsxs(CellLayout, { neofloTwoLine: twoLine, children: [
      /* @__PURE__ */ jsx(LeadingSlot, { neofloTwoLine: twoLine, "data-neoflo-table-icon": true, children: icon }),
      textBlock
    ] }) : textBlock });
  }
);
TableCell.displayName = "TableCell";
var TableContainer = React.forwardRef(function TableContainer2(props, ref) {
  return /* @__PURE__ */ jsx(TableContainer$1, { ref, ...props });
});
TableContainer.displayName = "TableContainer";
var TableHead = React.forwardRef(function TableHead2(props, ref) {
  const { size, stickyHeader } = useTableContext();
  const context = React.useMemo(
    () => ({ size, region: "head", stickyHeader }),
    [size, stickyHeader]
  );
  return /* @__PURE__ */ jsx(TableContext.Provider, { value: context, children: /* @__PURE__ */ jsx(TableHead$1, { ref, ...props }) });
});
TableHead.displayName = "TableHead";
var STATE_FILL = {
  default: tableRowFill,
  error: surface.error.subtle,
  success: surface.success.subtle
};
var STATE_HOVER_FILL = {
  default: surface.layers.card1,
  error: surface.error.subtleHover,
  success: surface.success.subtleHover
};
function rowStateStyles(theme, state) {
  return {
    ...paired(theme, { backgroundColor: STATE_FILL[state] }),
    // MUI's hover rule is two classes and a pseudo-class deep, so it
    // outranks the plain fill above no matter which is written first.
    // Both have to be answered, and `state` has to answer both.
    [`&.${tableRowClasses.hover}:hover`]: paired(theme, {
      backgroundColor: STATE_HOVER_FILL[state]
    })
  };
}
var RowRoot = styled(TableRow$1, {
  shouldForwardProp: (prop) => prop !== "neofloHeight" && prop !== "neofloState" && prop !== "neofloDisabled" && prop !== "neofloLastRule"
})(
  ({
    theme,
    neofloHeight,
    neofloState,
    neofloDisabled,
    neofloLastRule
  }) => ({
    height: neofloHeight,
    ...rowStateStyles(theme, neofloState),
    // The table closes on its last row rather than on a rule. The
    // hairline is a divider between two rows, so the row with nothing
    // under it has nothing to be divided from; a line there reads as an
    // underline on the table instead. Reached through the cells because
    // that is where the border is drawn.
    //
    // Body rows only. A header row is also the last child of its own
    // section, and the line under the strip is the one hairline that is
    // not a divider between two rows — it is what makes the strip a
    // strip.
    ...neofloLastRule && {
      "&:last-child": {
        [`& .${tableCellClasses.root}`]: { borderBottomWidth: 0 }
      }
    },
    [`&.${tableRowClasses.selected}`]: {
      ...paired(theme, { backgroundColor: surface.layers.card1 }),
      "&:hover": paired(theme, { backgroundColor: surface.layers.card1 }),
      // The lower half of the bracket. It reaches into the cells because
      // that is where the hairline is drawn; the row's own `border-bottom`
      // would lose the collapse to it.
      [`& .${tableCellClasses.root}`]: paired(theme, {
        borderBottomColor: border.primary.defaultHover
      })
    },
    // Last, so it holds against `selected` and `hover` alike: a disabled
    // row is disabled whatever else is true of it.
    ...neofloDisabled && {
      pointerEvents: "none",
      // Back to the resting fill, not to transparent. A disabled row
      // drops whatever its `state` or its selection was painting, but a
      // row is opaque now — a transparent one would show the card
      // behind it while every row around it shows `layers/page`.
      [`&, &.${tableRowClasses.hover}:hover, &.${tableRowClasses.selected}`]: paired(theme, { backgroundColor: tableRowFill }),
      [`& .${tableCellClasses.root}`]: paired(theme, {
        color: text.disabled.default,
        borderBottomColor: border.disabled.default
      }),
      // A cell's second line and its leading glyph both paint their own
      // ink, so neither inherits this one — and both of those inks are
      // *darker* than the disabled grey, which would leave a greyed row
      // with its quietest parts the loudest things in it.
      "& [data-neoflo-table-secondary], & [data-neoflo-table-icon]": paired(
        theme,
        { color: text.disabled.default }
      )
    }
  })
);
var TableRow = React.forwardRef(
  function TableRow2({ state = "default", disabled = false, ...rest }, ref) {
    const { size, region } = useTableContext();
    return /* @__PURE__ */ jsx(
      RowRoot,
      {
        ref,
        neofloHeight: region === "head" ? TABLE_HEADER_ROW_HEIGHT_PX : TABLE_ROW_HEIGHT_PX[size],
        neofloState: state,
        neofloDisabled: disabled,
        neofloLastRule: region === "body",
        "aria-disabled": disabled || void 0,
        ...rest
      }
    );
  }
);
TableRow.displayName = "TableRow";
var SortLabelRoot = styled(TableSortLabel$1)(({ theme }) => ({
  // The header's own type, not the cell's. This element sits inside the
  // header cell and sets `font-family` itself, so anything but the
  // header type here leaves a sortable column in the sans while the
  // column beside it is in the mono.
  ...tableHeaderType,
  minHeight: TABLE_SORT_TINT_HEIGHT_PX,
  paddingInline: TABLE_SORT_TINT_PADDING_PX,
  gap: TABLE_SORT_TINT_PADDING_PX,
  borderRadius: TABLE_SORT_TINT_RADIUS_PX,
  // The cell's ink, held through every state. MUI moves the label to
  // `text.secondary` on hover and focus and `text.primary` when active;
  // the design keeps one colour and changes the background instead.
  color: "inherit",
  // The tint used to be `surface/default/default` against a header with
  // no fill of its own. The strip now carries `surface/layers/card 2`,
  // which is the same colour in light, so the affordance had to move off
  // it or it would paint the header its own shade and disappear. It goes
  // one rung along its own interactive ladder, which is also the ladder
  // the strip is deliberately *not* on — see `tableHeaderFill`.
  "&:hover": {
    color: "inherit",
    ...paired(theme, { backgroundColor: surface.default.defaultHover }),
    // Restated under `:hover` because MUI fades the glyph to 50% there,
    // and that rule is a class more specific than the one below — left
    // alone, the glyph would be full strength at rest and washed out in
    // the one state the design draws it in.
    [`& .${tableSortLabelClasses.icon}`]: { opacity: 1 }
  },
  "&:focus-visible": {
    color: "inherit",
    ...paired(theme, { backgroundColor: surface.default.defaultHover })
  },
  [`&.${tableSortLabelClasses.active}`]: {
    // A sorted column earns the darker ink. The design does not draw a
    // sorted header — see DESIGNER_QUESTIONS.md #48.
    ...paired(theme, { color: text.default.b1 }),
    [`& .${tableSortLabelClasses.icon}`]: { color: "inherit" }
  },
  [`& .${tableSortLabelClasses.icon}`]: {
    // MUI's `opacity: 0` at rest is left standing: the design draws a sort
    // glyph in its two hover variants and in neither resting one, so a
    // sortable column looks like any other until the pointer reaches it.
    // The glyph still occupies its space, so nothing moves when it
    // appears. What is corrected is the strength — MUI fades it to 50% on
    // hover, and the design draws it in the label's own ink.
    //
    // MUI's 18px glyph and its 4px margins go with it: the gap above puts
    // the same 4 between label and glyph in either order.
    //
    // Sized with `width`/`height` rather than MUI's `font-size`, because
    // the glyph is a Phosphor SVG carrying its own 24px width and height
    // attributes from `IconContext` — a font size would not reach it.
    width: TABLE_SORT_ICON_PX,
    height: TABLE_SORT_ICON_PX,
    flexShrink: 0,
    color: "inherit",
    marginInline: 0,
    // MUI rotates one arrow to mean two directions. Two glyphs are used
    // instead, so the rotation would undo them.
    transform: "none"
  }
}));
var SORTED_GLYPH = { asc: ArrowUpIcon, desc: ArrowDownIcon };
var TableSortLabel = React.forwardRef(function TableSortLabel2({ active = false, direction = "asc", ...rest }, ref) {
  const Glyph = active ? SORTED_GLYPH[direction] : ArrowsDownUpIcon;
  return /* @__PURE__ */ jsx(
    SortLabelRoot,
    {
      ref,
      active,
      direction,
      IconComponent: Glyph,
      ...rest
    }
  );
});
TableSortLabel.displayName = "TableSortLabel";

export { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel };
//# sourceMappingURL=chunk-EH3RF4UK.mjs.map
//# sourceMappingURL=chunk-EH3RF4UK.mjs.map