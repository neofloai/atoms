import { Tooltip } from './chunk-ENNBL74H.mjs';
import { tableCaptionType, TABLE_HEADER_ROW_HEIGHT_PX, TABLE_ROW_HEIGHT_PX, TABLE_CELL_PADDING_INLINE_PX, TABLE_EDGE_INSET_PX, TABLE_SORT_ICON_PX, TABLE_SORT_TINT_RADIUS_PX, TABLE_SORT_TINT_PADDING_PX, TABLE_SORT_TINT_HEIGHT_PX, tableHeaderType, TABLE_BORDER_WIDTH_PX, tableRule, tableHeaderFill, tableRowFill } from './chunk-EESLEZN5.mjs';
import { Checkbox } from './chunk-B6WSO555.mjs';
import { selectorInsetPx } from './chunk-FGQAXLCL.mjs';
import { MenuItem } from './chunk-IULAZUL5.mjs';
import { IconButton } from './chunk-TXTYSGHC.mjs';
import { ArrowUpIcon, ArrowDownIcon, XIcon, CaretDoubleLeftIcon, CaretLeftIcon, CaretRightIcon, ColumnsIcon, EyeSlashIcon, FunnelIcon, DotsThreeVerticalIcon, ArrowsDownUpIcon } from './chunk-GTTQ34DC.mjs';
import { paired } from './chunk-RXTKMZMT.mjs';
import { typography, fontWeights, fontFamilies, radius, spacing, text, surface, border, elevation } from './chunk-DMWQFVEP.mjs';
import * as React4 from 'react';
import { styled } from '@mui/material/styles';
import { DataGrid, gridClasses, useGridApiContext, useGridRootProps, useGridSelector, gridSortModelSelector, gridPaginationModelSelector, gridPaginationRowCountSelector, gridPageCountSelector } from '@mui/x-data-grid';
import { jsx, jsxs } from 'react/jsx-runtime';
import { checkboxClasses, paperClasses } from '@mui/material';

var DataGridContext = React4.createContext({
  rowNoun: "rows"
});
function useDataGridContext() {
  return React4.useContext(DataGridContext);
}
function DataGridMenuItem({
  iconStart,
  iconEnd,
  inert,
  children,
  ...rest
}) {
  return /* @__PURE__ */ jsxs(MenuItem, { ...rest, disableRipple: inert || rest.disableRipple, children: [
    iconStart,
    children,
    iconEnd
  ] });
}
DataGridMenuItem.displayName = "DataGridMenuItem";
function DataGridSortMenuItem(props) {
  const { colDef, onClick } = props;
  const apiRef = useGridApiContext();
  const rootProps = useGridRootProps();
  const sortModel = useGridSelector(apiRef, gridSortModelSelector);
  const sortBy = React4.useCallback(
    (next, event) => {
      onClick(event);
      apiRef.current.sortColumn(colDef.field, next);
    },
    [apiRef, colDef.field, onClick]
  );
  const direction = sortModel.find((item) => item.field === colDef.field)?.sort ?? null;
  if (!colDef.sortable) {
    return null;
  }
  const label = (key) => {
    const value = rootProps.localeText[key];
    return typeof value === "function" ? value(colDef) : value;
  };
  return /* @__PURE__ */ jsxs(React4.Fragment, { children: [
    /* @__PURE__ */ jsxs(
      MenuItem,
      {
        selected: direction === "asc",
        onClick: (event) => sortBy("asc", event),
        children: [
          /* @__PURE__ */ jsx(ArrowUpIcon, { size: TABLE_SORT_ICON_PX }),
          label("columnMenuSortAsc")
        ]
      }
    ),
    /* @__PURE__ */ jsxs(
      MenuItem,
      {
        selected: direction === "desc",
        onClick: (event) => sortBy("desc", event),
        children: [
          /* @__PURE__ */ jsx(ArrowDownIcon, { size: TABLE_SORT_ICON_PX }),
          label("columnMenuSortDesc")
        ]
      }
    ),
    /* @__PURE__ */ jsxs(
      MenuItem,
      {
        disabled: direction === null,
        onClick: (event) => sortBy(null, event),
        children: [
          /* @__PURE__ */ jsx(XIcon, { size: TABLE_SORT_ICON_PX }),
          label("columnMenuUnsort")
        ]
      }
    )
  ] });
}
DataGridSortMenuItem.displayName = "DataGridSortMenuItem";

// src/components/DataGrid/dataGridTokens.ts
var DATA_GRID_ROW_HEIGHT_PX = TABLE_ROW_HEIGHT_PX;
var DATA_GRID_HEADER_HEIGHT_PX = TABLE_HEADER_ROW_HEIGHT_PX;
var dataGridCaptionType = tableCaptionType;
var dataGridHeaderType = tableHeaderType;
var dataGridCellType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.medium,
  fontSize: typography.body.b1.size,
  letterSpacing: `${typography.body.b1.letterSpacing}em`
};
var DATA_GRID_EDGE_INSET_CALC = `calc(${TABLE_CELL_PADDING_INLINE_PX}px + (1 - var(--DataGrid-hasScrollX, 0)) * ${TABLE_EDGE_INSET_PX}px)`;
var DATA_GRID_SKELETON_BAR_HEIGHT_PX = 20;
var DATA_GRID_SKELETON_BAR_RADIUS_PX = radius.xs;
var DATA_GRID_FOOTER_CONTROL_GAP_PX = spacing.component.xxs;
var DATA_GRID_FOOTER_LABEL_GAP_PX = spacing.component.xs;
var DATA_GRID_FOOTER_HEIGHT_PX = 48;
var DATA_GRID_CHECKBOX_INSET_PULL_PX = selectorInsetPx("md");
var Strip = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: DATA_GRID_FOOTER_LABEL_GAP_PX
});
var Count = styled("span")(({ theme }) => ({
  ...dataGridCaptionType,
  ...paired(theme, { color: text.default.b2 }),
  whiteSpace: "nowrap"
}));
var Controls = styled("div")({
  display: "flex",
  alignItems: "center",
  gap: DATA_GRID_FOOTER_CONTROL_GAP_PX
});
function isUnknown(rowCount) {
  return rowCount == null || rowCount < 0;
}
function DataGridPagination() {
  const apiRef = useGridApiContext();
  const { rowNoun } = useDataGridContext();
  const { page, pageSize } = useGridSelector(
    apiRef,
    gridPaginationModelSelector
  );
  const rowCount = useGridSelector(apiRef, gridPaginationRowCountSelector);
  const pageCount = useGridSelector(apiRef, gridPageCountSelector);
  const unknownTotal = isUnknown(rowCount);
  const noun = rowNoun ? ` ${rowNoun}` : "";
  const from = page * pageSize + 1;
  const to = unknownTotal ? (page + 1) * pageSize : Math.min(rowCount, (page + 1) * pageSize);
  let label;
  if (!unknownTotal && rowCount === 0) {
    label = `0${noun}`;
  } else if (unknownTotal) {
    label = `${from}\u2013${to}`;
  } else {
    label = `${from}\u2013${to} of ${rowCount}${noun}`;
  }
  const atStart = page === 0;
  const atEnd = !unknownTotal && page >= pageCount - 1;
  return /* @__PURE__ */ jsxs(Strip, { children: [
    /* @__PURE__ */ jsx(Count, { children: label }),
    /* @__PURE__ */ jsxs(Controls, { children: [
      !atStart && /* @__PURE__ */ jsx(
        IconButton,
        {
          variant: "secondary",
          size: "sm",
          "aria-label": "Go to first page",
          onClick: () => {
            apiRef.current.setPage(0);
          },
          children: /* @__PURE__ */ jsx(CaretDoubleLeftIcon, {})
        }
      ),
      /* @__PURE__ */ jsx(
        IconButton,
        {
          variant: "secondary",
          size: "sm",
          "aria-label": "Go to previous page",
          disabled: atStart,
          onClick: () => {
            apiRef.current.setPage(page - 1);
          },
          children: /* @__PURE__ */ jsx(CaretLeftIcon, {})
        }
      ),
      /* @__PURE__ */ jsx(
        IconButton,
        {
          variant: "secondary",
          size: "sm",
          "aria-label": "Go to next page",
          disabled: atEnd,
          onClick: () => {
            apiRef.current.setPage(page + 1);
          },
          children: /* @__PURE__ */ jsx(CaretRightIcon, {})
        }
      )
    ] })
  ] });
}
DataGridPagination.displayName = "DataGridPagination";
function gridGlyph(Glyph, name) {
  function DataGridGlyph({
    className
  }) {
    return /* @__PURE__ */ jsx(Glyph, { className, size: TABLE_SORT_ICON_PX });
  }
  DataGridGlyph.displayName = name;
  return DataGridGlyph;
}
var SkeletonBar = styled("div")(({ theme }) => ({
  width: "100%",
  height: DATA_GRID_SKELETON_BAR_HEIGHT_PX,
  borderRadius: DATA_GRID_SKELETON_BAR_RADIUS_PX,
  ...paired(theme, { backgroundColor: surface.primary.subtle })
}));
function DataGridSkeletonBar() {
  return /* @__PURE__ */ jsx(SkeletonBar, { "aria-hidden": true });
}
DataGridSkeletonBar.displayName = "DataGridSkeletonBar";
var DataGridCheckbox = React4.forwardRef(function DataGridCheckbox2({ slotProps, material, density, fullWidth, size, ...rest }, ref) {
  return /* @__PURE__ */ jsx(
    Checkbox,
    {
      ...material,
      ...rest,
      ref,
      slotProps: { input: slotProps?.htmlInput }
    }
  );
});
DataGridCheckbox.displayName = "DataGridCheckbox";
function DataGridTooltip({
  material,
  ...rest
}) {
  return /* @__PURE__ */ jsx(Tooltip, { ...material, ...rest });
}
DataGridTooltip.displayName = "DataGridTooltip";
var DATA_GRID_SLOTS = {
  pagination: DataGridPagination,
  baseCheckbox: DataGridCheckbox,
  baseTooltip: DataGridTooltip,
  baseMenuItem: DataGridMenuItem,
  baseSkeleton: DataGridSkeletonBar,
  columnUnsortedIcon: gridGlyph(ArrowsDownUpIcon, "DataGridUnsortedIcon"),
  columnSortedAscendingIcon: gridGlyph(ArrowUpIcon, "DataGridAscendingIcon"),
  columnSortedDescendingIcon: gridGlyph(
    ArrowDownIcon,
    "DataGridDescendingIcon"
  ),
  columnMenuIcon: gridGlyph(DotsThreeVerticalIcon, "DataGridMenuIcon"),
  columnMenuSortAscendingIcon: gridGlyph(ArrowUpIcon, "DataGridAscendingIcon"),
  columnMenuSortDescendingIcon: gridGlyph(
    ArrowDownIcon,
    "DataGridDescendingIcon"
  ),
  columnMenuFilterIcon: gridGlyph(FunnelIcon, "DataGridFilterIcon"),
  columnMenuHideIcon: gridGlyph(EyeSlashIcon, "DataGridHideIcon"),
  columnMenuManageColumnsIcon: gridGlyph(ColumnsIcon, "DataGridColumnsIcon")
};
var DATA_GRID_COLUMN_MENU_SLOTS = {
  columnMenuSortItem: DataGridSortMenuItem
};
var DATA_GRID_ROW_STATE_CLASS = {
  error: "NeofloDataGrid-row--error",
  success: "NeofloDataGrid-row--success",
  disabled: "NeofloDataGrid-row--disabled"
};
function dataGridStyles(theme) {
  const inset = DATA_GRID_EDGE_INSET_CALC;
  return {
    // One `paired()` call for everything mode-aware on this element, not
    // two: each call emits its dark half under the same nested selector
    // key, so a second one at the same level silently replaces the first.
    //
    // `--DataGrid-rowBorderColor` is the hairline every rule and cell
    // border in the grid reads, so the design's `border.layers.card1`
    // reaches all of them from here.
    ...paired(theme, {
      "--DataGrid-rowBorderColor": border.layers.card1,
      color: text.default.b1
    }),
    // A header label is told from its data by colour, not by weight.
    "--unstable_DataGrid-headWeight": fontWeights.regular,
    // ── A stack of bands, not a card ──────────────────────────────
    // The same call the table makes: no outer border, no radius, no fill
    // of its own, so a grid takes the colour of whatever it is dropped
    // onto and the edge around it belongs to a `Card`.
    border: "none",
    borderRadius: 0,
    backgroundColor: "transparent",
    // No `min-height` floor here, deliberately. MUI's grid is
    // `height: 100%`, and a floor looks like a kindness for the parent
    // that has no height of its own — but `height: 100%` of a 128px
    // parent is 128px, and a 320px floor beats it. Every container
    // shorter than the floor got a grid hanging out of the bottom of it,
    // rendering rows it had no room for. A grid takes the height it is
    // given; `autoHeight` is the answer for a parent that gives none.
    // ── Cells ─────────────────────────────────────────────────────
    // No leading here: the grid centres a cell's single line by setting
    // `line-height` to the row height, so the design's 20 is enforced by
    // the row instead. See `dataGridCellType`.
    [`& .${gridClasses.cell}`]: {
      ...dataGridCellType,
      ...paired(theme, { color: text.default.b1 }),
      paddingInline: TABLE_CELL_PADDING_INLINE_PX
    },
    // Every row ends with an empty filler cell, and it carries the `cell`
    // class — so the padding above gave a zero-width element 16px of
    // width, the rows came out 16 wider than the columns the grid had
    // measured, and each one lost 16px off its right edge to a scroll it
    // did not know it had.
    [`& .${gridClasses.cellEmpty}`]: { padding: 0 },
    // A selection column reads from its inset edge rather than from the
    // middle of a 50px box, so the control is pulled back onto that edge
    // by the padding it carries — see `DATA_GRID_CHECKBOX_INSET_PULL_PX`.
    // The halo itself is the control's own: `Checkbox` ships a 32px
    // target, which is the header's height exactly, so there is no
    // padding to set here any more.
    //
    // The control is reached by its own class rather than as a direct
    // child: in a body cell it is one, but a header cell wraps it in the
    // draggable and title containers, so `> *` would reach one and leave
    // the other alone.
    //
    // Where the column's own padding is settled is the edge inset at the
    // end of this object, not here.
    [`& .${gridClasses.columnHeaderCheckbox} .${checkboxClasses.root},
      & .${gridClasses.cellCheckbox} .${checkboxClasses.root}`]: {
      marginInlineStart: -DATA_GRID_CHECKBOX_INSET_PULL_PX
    },
    // And nothing in that column clips. A grid cell hides its overflow so
    // a long label ends in an ellipsis, but the pull above puts 8px of
    // the halo back over the inset, outside the cell's content box —
    // hidden here would slice that side of the ring off flat. Scoped to
    // the selection column, so every other cell keeps its ellipsis.
    [`& .${gridClasses.columnHeaderCheckbox}, & .${gridClasses.cellCheckbox},
      & .${gridClasses.columnHeaderCheckbox} .${gridClasses.columnHeaderDraggableContainer},
      & .${gridClasses.columnHeaderCheckbox} .${gridClasses.columnHeaderTitleContainer},
      & .${gridClasses.columnHeaderCheckbox} .${gridClasses.columnHeaderTitleContainerContent}`]: {
      overflow: "visible"
    },
    // ── Hairlines ─────────────────────────────────────────────────
    // The grid draws the rule as a `border-top` per cell with the first
    // row's set to transparent, and the last row gets nothing under it.
    // That is now what the table does too, so there is nothing to
    // correct: the hairline is a divider between two rows, and the row
    // with nothing under it has nothing to be divided from.
    //
    // This used to add a `border-bottom` to the last visible row,
    // because the Product Design System sheet ended its table on a
    // rule. The Self-Serve report ends it on the last row instead, and
    // is followed here for the same reason it is followed elsewhere on
    // this component. See DESIGNER_QUESTIONS.md #64.
    // The resting fill on a row. The strip above is `layers/card 2`,
    // a row is `layers/page`, and hover and selection are
    // `layers/card 1` between them.
    [`& .${gridClasses.row}`]: paired(theme, { backgroundColor: tableRowFill }),
    // The design draws no vertical rules, and the grid draws one between
    // every pair of headers. They are also the handle a column is resized
    // by, so they are hidden rather than removed: nothing at rest, and
    // there as soon as the pointer is on the header it belongs to.
    [`& .${gridClasses.columnSeparator}`]: {
      opacity: 0,
      ...paired(theme, { color: border.layers.card1 })
    },
    [`& .${gridClasses.columnHeader}:hover .${gridClasses.columnSeparator},
      & .${gridClasses["columnSeparator--resizing"]}`]: { opacity: 1 },
    // The last column's separator has nothing on the other side of it, and
    // it is centred on the boundary — so it hangs 5px past the last column
    // and makes the grid think it has something to scroll to.
    [`& .${gridClasses["columnHeader--last"]} .${gridClasses.columnSeparator}`]: {
      display: "none"
    },
    // ── Rows ──────────────────────────────────────────────────────
    // Hover and selection are the same fill, which is what the design
    // draws; MUI blends both from `primary.main` at a few per cent, and
    // tells them apart by depth. Here the pair of primary hairlines does
    // that instead. Both lines are `border-top`s on separate elements —
    // the row's own and the next row's — so unlike the table there is no
    // collapsed border tie to lose, and a selected *first* row gets its
    // upper line too.
    [`& .${gridClasses.row}:hover, & .${gridClasses.row}.Mui-selected, & .${gridClasses.row}.Mui-selected:hover`]: paired(theme, { backgroundColor: surface.layers.card1 }),
    [`& .${gridClasses.row}.Mui-selected, & .${gridClasses.row}.Mui-selected + .${gridClasses.row}`]: paired(
      theme,
      { "--rowBorderColor": border.primary.defaultHover }
    ),
    // ── Row states, read off the row's own data ───────────────────
    [`& .${DATA_GRID_ROW_STATE_CLASS.error}`]: {
      ...paired(theme, { backgroundColor: surface.error.subtle }),
      "&:hover": paired(theme, { backgroundColor: surface.error.subtleHover })
    },
    [`& .${DATA_GRID_ROW_STATE_CLASS.success}`]: {
      ...paired(theme, { backgroundColor: surface.success.subtle }),
      "&:hover": paired(theme, {
        backgroundColor: surface.success.subtleHover
      })
    },
    [`& .${DATA_GRID_ROW_STATE_CLASS.disabled}`]: {
      ...paired(theme, { "--rowBorderColor": border.disabled.default }),
      [`& .${gridClasses.cell}`]: paired(theme, { color: text.disabled.default })
    },
    // ── The header strip ──────────────────────────────────────────
    // Filled with the design's own header surface, which also answers
    // the practical requirement: a grid header is always pinned over a
    // scrolling body, and a transparent one would have rows moving
    // through it. Shared with `Table`, so the two strips match.
    [`& .${gridClasses.columnHeaders}, & .${gridClasses.columnHeader}`]: paired(theme, {
      backgroundColor: tableHeaderFill
    }),
    [`& .${gridClasses.columnHeader}`]: {
      ...dataGridHeaderType,
      ...paired(theme, { color: text.default.b3 }),
      paddingInline: TABLE_CELL_PADDING_INLINE_PX
    },
    // The line under the strip, a rung darker than the ones between
    // rows. It is set on the header container rather than on each
    // header cell: the grid gives a cell its rule as a `border-top`, so
    // a bottom border per header would be a second line rather than a
    // recolouring of the first.
    [`& .${gridClasses.columnHeaders}`]: {
      borderBottom: `${TABLE_BORDER_WIDTH_PX}px solid`,
      ...paired(theme, { borderBottomColor: tableRule })
    },
    // The label is its own element inside the header cell, and MUI styles
    // it directly -- `line-height: normal` and the grid's own font stack,
    // neither of which the rule above reaches. `normal` is close to 16 at
    // 12px and not equal to it, and the family has to be restated here or
    // the mono stops at the cell and the label renders in the sans.
    [`& .${gridClasses.columnHeaderTitle}`]: {
      fontFamily: dataGridHeaderType.fontFamily,
      fontWeight: dataGridHeaderType.fontWeight,
      lineHeight: dataGridHeaderType.lineHeight,
      letterSpacing: dataGridHeaderType.letterSpacing
    },
    // The tint behind a sortable column's label while the pointer is on
    // it. `flex: 0 1 auto` is what makes it hug the label instead of
    // filling the cell — MUI gives the container `flex: 1` — and the auto
    // margin holds it against the side the column reads from.
    [`& .${gridClasses["columnHeader--sortable"]} .${gridClasses.columnHeaderTitleContainer}`]: {
      flex: "0 1 auto",
      gap: TABLE_SORT_TINT_PADDING_PX,
      minHeight: TABLE_SORT_TINT_HEIGHT_PX,
      paddingInline: TABLE_SORT_TINT_PADDING_PX,
      borderRadius: TABLE_SORT_TINT_RADIUS_PX,
      marginInlineEnd: "auto"
    },
    [`& .${gridClasses["columnHeader--alignRight"]} .${gridClasses.columnHeaderTitleContainer}`]: {
      marginInlineEnd: 0,
      marginInlineStart: "auto"
    },
    [`& .${gridClasses["columnHeader--alignCenter"]} .${gridClasses.columnHeaderTitleContainer}`]: {
      marginInline: "auto"
    },
    // One rung down from the strip's own fill, for the reason
    // `TableSortLabel` gives: the tint and the header used to be
    // different surfaces and are now the same one.
    [`& .${gridClasses["columnHeader--sortable"]}:hover .${gridClasses.columnHeaderTitleContainer}`]: paired(theme, { backgroundColor: surface.default.defaultHover }),
    // The glyphs inside that tint are the design's 16px ones with no
    // chrome of their own: the tint is the affordance, so a second hover
    // fill behind the arrow would read as a control inside a control.
    [`& .${gridClasses.sortButton}, & .${gridClasses.menuIconButton}`]: {
      padding: 0,
      borderRadius: TABLE_SORT_TINT_RADIUS_PX,
      color: "inherit",
      "&:hover": { backgroundColor: "transparent" }
    },
    [`& .${gridClasses.sortIcon}, & .${gridClasses.menuIcon} svg`]: {
      width: TABLE_SORT_ICON_PX,
      height: TABLE_SORT_ICON_PX,
      fontSize: TABLE_SORT_ICON_PX
    },
    // The ring a focused cell draws, on the design's focus border rather
    // than on `primary.main` at half opacity.
    [`& .${gridClasses.cell}:focus, & .${gridClasses.cell}:focus-within,
      & .${gridClasses.columnHeader}:focus, & .${gridClasses.columnHeader}:focus-within`]: paired(
      theme,
      { outlineColor: border.primary.focus }
    ),
    // ── The footer band ───────────────────────────────────────────
    // No border of its own: the last row's hairline is already there, and
    // two rules a pixel apart read as one thick one.
    [`& .${gridClasses.footerContainer}`]: {
      minHeight: DATA_GRID_FOOTER_HEIGHT_PX,
      height: DATA_GRID_FOOTER_HEIGHT_PX,
      border: "none",
      paddingInline: inset
    },
    [`& .${gridClasses.selectedRowCount}, & .${gridClasses.rowCount}`]: {
      ...dataGridCaptionType,
      ...paired(theme, { color: text.default.b2 }),
      margin: 0
    },
    // ── Overlays ──────────────────────────────────────────────────
    [`& .${gridClasses.overlay}`]: {
      ...dataGridCaptionType,
      ...paired(theme, { color: text.default.b2 }),
      backgroundColor: "transparent"
    },
    // ── The edge inset ────────────────────────────────────────────
    // The row's 8px, spent on the two columns that touch the edge
    // exactly as the table spends it. `[aria-colindex='1']` picks up the
    // first header and the first cell in one selector, including a
    // selection column, which the design also insets. The last cell is
    // found through the empty filler cell the grid always renders after
    // it, since `:last-child` would match that filler instead.
    //
    // Last on purpose. These are one class deep, the same as the cell and
    // header rules above that set `padding-inline` on both sides, and at
    // equal specificity the later rule wins — placed any earlier, the
    // header's shorthand would quietly undo the inset.
    // `data-colindex` alongside it for the loading state: a skeleton cell
    // carries that attribute rather than the aria one, and without it the
    // bars would sit 8 from the edge and then step to 24 when the rows
    // arrive.
    [`& [aria-colindex='1'], & [data-colindex='0']`]: {
      paddingInlineStart: inset
    },
    [`& .${gridClasses["columnHeader--last"]}`]: { paddingInlineEnd: inset },
    [`& .${gridClasses.cell}:has(+ .${gridClasses.cellEmpty})`]: { paddingInlineEnd: inset },
    // And the selection column reads from its leading edge, last of all.
    // Without this the control is centred in the 50px box the grid
    // reserves and sits a couple of pixels off the column of cells below
    // it; the pull above only works from a known starting point.
    //
    // It has to be here, below the header rule, which sets the
    // `padding-inline` shorthand on every header at the same specificity.
    // And it has to be the column's only entry in this object: a second
    // one under the same key would look later but is not — a repeated key
    // keeps the position of the first and only replaces its value, which
    // is how the header once sat clipped while the body cell was fine.
    [`& .${gridClasses.columnHeaderCheckbox}, & .${gridClasses.cellCheckbox}`]: {
      justifyContent: "flex-start"
    },
    // The grid marks that header `align: center`, which would split the
    // two pixels the control does not use and leave the header's box a
    // pixel to the right of every box under it. It reads from the inset
    // like the column it heads.
    [`& .${gridClasses.columnHeaderCheckbox} .${gridClasses.columnHeaderTitleContainer}`]: {
      justifyContent: "flex-start",
      marginInline: 0
    }
  };
}
function dataGridMenuPanelStyles(theme) {
  return {
    [`& .${paperClasses.root}`]: {
      borderRadius: `${radius.lg}px`,
      padding: `${spacing.component.xxs}px`,
      borderWidth: "1px",
      borderStyle: "solid",
      boxShadow: elevation.medium,
      // MUI tints an elevated `Paper` in dark mode with an overlay
      // gradient keyed off the elevation, which would double-tint a
      // surface token that already carries its own dark value.
      backgroundImage: "none",
      ...paired(theme, {
        backgroundColor: surface.layers.card2,
        borderColor: border.layers.card2
      })
    },
    // Figma's inset is on the panel and the rows sit flush against each
    // other, so MUI's own list padding goes.
    [`& .${gridClasses.menuList}`]: { padding: 0 }
  };
}
var GridRoot = styled(DataGrid)(({ theme }) => dataGridStyles(theme));
var SORT_ASCENDING_LABEL = {
  number: "Low to high",
  string: "A to Z",
  singleSelect: "A to Z",
  date: "Old to new",
  dateTime: "Old to new"
};
var SORT_DESCENDING_LABEL = {
  number: "High to low",
  string: "Z to A",
  singleSelect: "Z to A",
  date: "New to old",
  dateTime: "New to old"
};
var DEFAULT_LOCALE_TEXT = {
  columnMenuSortAsc: (colDef) => SORT_ASCENDING_LABEL[colDef.type ?? "string"] ?? "Ascending",
  columnMenuSortDesc: (colDef) => SORT_DESCENDING_LABEL[colDef.type ?? "string"] ?? "Descending",
  columnMenuUnsort: "Clear sort"
};
var DataGridRoot = React4.forwardRef(
  function DataGrid({
    size = "md",
    rowNoun = "rows",
    rowState,
    getRowClassName,
    localeText,
    slots,
    slotProps,
    columns,
    ...rest
  }, ref) {
    const context = React4.useMemo(
      () => ({ rowNoun }),
      [rowNoun]
    );
    const flexColumns = React4.useMemo(
      () => columns.map(
        (column) => column.renderCell && column.display === void 0 ? { ...column, display: "flex" } : column
      ),
      [columns]
    );
    const rowClassName = React4.useMemo(() => {
      if (!rowState) {
        return getRowClassName;
      }
      return (params) => {
        const state = rowState(params);
        return [
          state && state !== "default" ? DATA_GRID_ROW_STATE_CLASS[state] : void 0,
          getRowClassName?.(params)
        ].filter(Boolean).join(" ");
      };
    }, [rowState, getRowClassName]);
    return /* @__PURE__ */ jsx(DataGridContext.Provider, { value: context, children: /* @__PURE__ */ jsx(
      GridRoot,
      {
        ref,
        columns: flexColumns,
        rowHeight: DATA_GRID_ROW_HEIGHT_PX[size],
        columnHeaderHeight: DATA_GRID_HEADER_HEIGHT_PX,
        getRowClassName: rowClassName,
        localeText: { ...DEFAULT_LOCALE_TEXT, ...localeText },
        slots: { ...DATA_GRID_SLOTS, ...slots },
        slotProps: {
          basePopper: { sx: dataGridMenuPanelStyles },
          columnMenu: { slots: DATA_GRID_COLUMN_MENU_SLOTS },
          // The design's loading state is rows of bars, in both of the
          // cases MUI distinguishes: loading over existing rows, and
          // loading with none yet.
          loadingOverlay: { variant: "skeleton", noRowsVariant: "skeleton" },
          ...slotProps
        },
        ...rest
      }
    ) });
  }
);
DataGridRoot.displayName = "DataGrid";
var DataGrid2 = DataGridRoot;

export { DATA_GRID_HEADER_HEIGHT_PX, DATA_GRID_ROW_HEIGHT_PX, DataGrid2 as DataGrid };
//# sourceMappingURL=chunk-RMM7DIAN.mjs.map
//# sourceMappingURL=chunk-RMM7DIAN.mjs.map