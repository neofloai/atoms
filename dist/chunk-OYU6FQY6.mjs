import { TextField } from './chunk-TUQAERFI.mjs';
import { Checkbox } from './chunk-B6WSO555.mjs';
import { selectorInsetPx } from './chunk-FGQAXLCL.mjs';
import { Tag } from './chunk-THWAVRTU.mjs';
import { Button } from './chunk-K4PKN2KR.mjs';
import { MagnifyingGlassIcon } from './chunk-GTTQ34DC.mjs';
import { paired, focusRing } from './chunk-RXTKMZMT.mjs';
import { spacing, typography, radius, surface, text, fontFamilies, elevation, border, fontWeights } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { ButtonBase, Paper, Popover } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsxs, jsx } from 'react/jsx-runtime';

// src/components/Filter/filterTokens.ts
var FILTER_RAIL_WIDTH_PX = 234;
var FILTER_PANE_WIDTH_PX = 360;
var FILTER_WIDTH_PX = FILTER_RAIL_WIDTH_PX + FILTER_PANE_WIDTH_PX;
var FILTER_BAR_HEIGHT_PX = 48;
var FILTER_BODY_HEIGHT_PX = 380;
var FILTER_ROW_HEIGHT_PX = 32;
var FILTER_INSET_PX = 16;
var FILTER_GAP_PX = spacing.component.sm;
var filterLabelType = typography.body.b1;
var filterTitleType = typography.headings.h6;
var OPTION_LIST_INSET_PX = FILTER_INSET_PX - selectorInsetPx("md");
var PaneBody = styled("div")({
  display: "flex",
  flex: 1,
  flexDirection: "column",
  gap: FILTER_GAP_PX,
  // Without this a flex child refuses to shrink below its content, and
  // the list grows the panel instead of scrolling inside it.
  minHeight: 0,
  paddingBlock: FILTER_INSET_PX
});
PaneBody.displayName = "PaneBody";
var SearchRow = styled("div")({
  paddingInline: FILTER_INSET_PX
});
SearchRow.displayName = "SearchRow";
var OptionList = styled("ul")({
  display: "flex",
  flex: 1,
  flexDirection: "column",
  gap: 0,
  minHeight: 0,
  margin: 0,
  paddingBlock: 0,
  paddingInline: OPTION_LIST_INSET_PX,
  listStyle: "none",
  overflowY: "auto"
});
OptionList.displayName = "OptionList";
var OptionRow = styled("li")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  borderRadius: radius.xs,
  "&:hover": paired(theme, {
    backgroundColor: surface.default.defaultHover
  }),
  // The label is the row: clicking anywhere along it should toggle, not
  // just the words themselves.
  "& .MuiFormControlLabel-root": { flex: 1, minWidth: 0 },
  "& .MuiFormControlLabel-label": { flex: 1, minWidth: 0 }
}));
OptionRow.displayName = "OptionRow";
var EmptyMessage = styled("p")(({ theme }) => ({
  margin: 0,
  paddingInline: FILTER_INSET_PX,
  fontSize: filterLabelType.size,
  lineHeight: `${filterLabelType.leading}px`,
  letterSpacing: `${filterLabelType.letterSpacing}em`,
  ...paired(theme, { color: text.default.b3 })
}));
EmptyMessage.displayName = "EmptyMessage";
function FilterOptionPane({
  options,
  selected,
  onToggle,
  search,
  onSearchChange,
  searchPlaceholder,
  showSearch,
  noResultsLabel
}) {
  return /* @__PURE__ */ jsxs(PaneBody, { children: [
    showSearch && /* @__PURE__ */ jsx(SearchRow, { children: /* @__PURE__ */ jsx(
      TextField,
      {
        fullWidth: true,
        value: search,
        placeholder: searchPlaceholder,
        onChange: (event) => onSearchChange(event.target.value),
        startAdornment: /* @__PURE__ */ jsx(MagnifyingGlassIcon, {})
      }
    ) }),
    options.length === 0 ? /* @__PURE__ */ jsx(EmptyMessage, { children: noResultsLabel }) : /* @__PURE__ */ jsx(OptionList, { children: options.map((option) => /* @__PURE__ */ jsx(OptionRow, { children: /* @__PURE__ */ jsx(
      Checkbox,
      {
        label: option.label,
        checked: selected.includes(option.value),
        disabled: option.disabled,
        onChange: () => onToggle(option.value)
      }
    ) }, option.value)) })
  ] });
}
FilterOptionPane.displayName = "FilterOptionPane";
function tabStyles(theme, isSelected) {
  const resting = {
    color: isSelected ? text.default.heading : text.default.b2
  };
  if (isSelected) {
    resting.backgroundColor = surface.layers.card3;
  }
  return {
    // Reserved so the literal holds in both schemes; `paired` only
    // writes a fill on the active row.
    backgroundColor: "transparent",
    fontWeight: isSelected ? fontWeights.medium : fontWeights.regular,
    ...paired(theme, resting),
    ...isSelected ? {} : {
      "&:hover": paired(theme, {
        backgroundColor: surface.default.defaultHover
      })
    },
    /*
     * Inset, unlike the house default. Rows stack flush at 32px with no
     * gap between them, so a 3px ring outside the box would paint over
     * the neighbours above and below rather than around this row.
     */
    "&.Mui-focusVisible": focusRing(theme, border.primary.focus, "inset")
  };
}
var StyledFilterTab = styled(ButtonBase, {
  shouldForwardProp: (prop) => prop !== "neofloSelected"
})(({ theme, neofloSelected }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: spacing.component.xs,
  width: "100%",
  minHeight: FILTER_ROW_HEIGHT_PX,
  paddingInline: spacing.component.xs,
  borderRadius: radius.xs,
  fontFamily: fontFamilies.product.sans,
  fontSize: filterLabelType.size,
  lineHeight: `${filterLabelType.leading}px`,
  letterSpacing: `${filterLabelType.letterSpacing}em`,
  textAlign: "left",
  // The badge is part of the row's accessible name, not a control of its
  // own, so it must not draw its own pointer.
  "& .MuiChip-root": { cursor: "inherit" },
  ...tabStyles(theme, neofloSelected)
}));
var FilterTabLabel = styled("span")({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap"
});
FilterTabLabel.displayName = "FilterTabLabel";
function FilterTab({
  label,
  count,
  selected,
  onSelect
}) {
  const hasCount = count !== void 0 && count > 0;
  return /* @__PURE__ */ jsxs(
    StyledFilterTab,
    {
      role: "tab",
      "aria-selected": selected,
      neofloSelected: selected,
      onClick: onSelect,
      children: [
        /* @__PURE__ */ jsx(FilterTabLabel, { children: label }),
        hasCount && /* @__PURE__ */ jsx(
          Tag,
          {
            variant: selected ? "primary" : "secondary",
            component: "span",
            label: count
          }
        )
      ]
    }
  );
}
FilterTab.displayName = "FilterTab";
var RULE_WIDTH_PX = 1;
function rule(theme, side) {
  return {
    borderStyle: "solid",
    borderWidth: 0,
    [`border${side}Width`]: RULE_WIDTH_PX,
    ...paired(theme, { borderColor: border.layers.card2 })
  };
}
var BAR_ACTION_INSET_PX = FILTER_INSET_PX - spacing.component.xs;
var FilterPanel = styled(Paper)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  width: FILTER_WIDTH_PX,
  maxWidth: "100%",
  overflow: "hidden",
  borderRadius: radius.lg,
  borderWidth: RULE_WIDTH_PX,
  borderStyle: "solid",
  boxShadow: elevation.medium,
  fontFamily: fontFamilies.product.sans,
  // MUI's `Paper` lightens itself in dark mode with a gradient keyed off
  // elevation; the surface token already carries the dark value.
  backgroundImage: "none",
  ...paired(theme, {
    backgroundColor: surface.layers.card2,
    borderColor: border.layers.card2
  })
}));
FilterPanel.displayName = "FilterPanel";
var FilterTopBar = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: spacing.component.xs,
  minHeight: FILTER_BAR_HEIGHT_PX,
  paddingLeft: FILTER_INSET_PX,
  paddingRight: BAR_ACTION_INSET_PX,
  ...rule(theme, "Bottom")
}));
FilterTopBar.displayName = "FilterTopBar";
var FilterTitle = styled("h2")(({ theme }) => ({
  margin: 0,
  fontSize: filterTitleType.size,
  fontWeight: fontWeights.medium,
  lineHeight: `${filterTitleType.leading}px`,
  letterSpacing: `${filterTitleType.letterSpacing}em`,
  ...paired(theme, { color: text.default.heading })
}));
FilterTitle.displayName = "FilterTitle";
var FilterBody = styled("div")({
  display: "flex",
  height: FILTER_BODY_HEIGHT_PX,
  minHeight: 0
});
FilterBody.displayName = "FilterBody";
var FilterRail = styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  flexShrink: 0,
  width: FILTER_RAIL_WIDTH_PX,
  paddingBlock: FILTER_GAP_PX,
  paddingInline: FILTER_INSET_PX,
  overflowY: "auto",
  ...rule(theme, "Right")
}));
FilterRail.displayName = "FilterRail";
var FilterPane = styled("div")({
  display: "flex",
  flex: 1,
  flexDirection: "column",
  minWidth: 0,
  minHeight: 0
});
FilterPane.displayName = "FilterPane";
var FilterBottomBar = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  minHeight: FILTER_BAR_HEIGHT_PX,
  paddingInline: BAR_ACTION_INSET_PX,
  ...rule(theme, "Top")
}));
FilterBottomBar.displayName = "FilterBottomBar";

// src/components/Filter/filterSelection.ts
function withGroup(value, groupId, next) {
  const result = { ...value };
  if (next.length === 0) {
    delete result[groupId];
  } else {
    result[groupId] = next;
  }
  return result;
}
function toggleOption(value, groupId, optionValue) {
  const current = value[groupId] ?? [];
  const next = current.includes(optionValue) ? current.filter((entry) => entry !== optionValue) : [...current, optionValue];
  return withGroup(value, groupId, next);
}
function selectVisible(value, groupId, visible) {
  const current = value[groupId] ?? [];
  const additions = visible.filter((option) => !option.disabled).map((option) => option.value);
  return withGroup(value, groupId, [.../* @__PURE__ */ new Set([...current, ...additions])]);
}
function unselectVisible(value, groupId, visible) {
  const current = value[groupId] ?? [];
  const removals = new Set(visible.map((option) => option.value));
  return withGroup(
    value,
    groupId,
    current.filter((entry) => !removals.has(entry))
  );
}
function searchTextOf(option) {
  if (option.searchText !== void 0) {
    return option.searchText;
  }
  return typeof option.label === "string" ? option.label : "";
}
function matchesSearch(option, search) {
  const query = search.trim().toLowerCase();
  if (query === "") {
    return true;
  }
  return searchTextOf(option).toLowerCase().includes(query);
}
function countFor(group, value) {
  return group.count ?? (value[group.id]?.length ?? 0);
}
function countActiveFilters(groups, value) {
  return groups.reduce((total, group) => total + countFor(group, value), 0);
}
var DEFAULT_VALUE = {};
var DEFAULT_LABELS = {
  clearAll: "Clear all filter",
  selectAll: "Select all",
  clearGroup: "Clear all",
  noResults: "No matches"
};
var DEFAULT_ANCHOR_ORIGIN = {
  vertical: "bottom",
  horizontal: "left"
};
var DEFAULT_TRANSFORM_ORIGIN = {
  vertical: "top",
  horizontal: "left"
};
function originToCss(origin) {
  const axis = (value) => typeof value === "number" ? `${value}px` : value;
  return `${axis(origin.horizontal)} ${axis(origin.vertical)}`;
}
function useControllable(controlled, initial) {
  const [internal, setInternal] = React.useState(initial);
  const isControlled = controlled !== void 0;
  const set = React.useCallback(
    (next) => {
      if (!isControlled) {
        setInternal(next);
      }
    },
    [isControlled]
  );
  return [isControlled ? controlled : internal, set];
}
var Filter = React.forwardRef(
  ({
    groups,
    value: valueProp,
    defaultValue = DEFAULT_VALUE,
    onChange,
    activeGroupId: activeGroupIdProp,
    defaultActiveGroupId,
    onActiveGroupChange,
    onClearAll,
    title = "Filter",
    labels,
    anchorEl,
    open,
    onClose,
    anchorOrigin = DEFAULT_ANCHOR_ORIGIN,
    transformOrigin = DEFAULT_TRANSFORM_ORIGIN,
    ...rest
  }, ref) => {
    const strings = { ...DEFAULT_LABELS, ...labels };
    const firstGroupId = groups[0]?.id ?? "";
    const [value, setValue] = useControllable(valueProp, defaultValue);
    const [activeGroupId, setActiveGroupId] = useControllable(
      activeGroupIdProp,
      defaultActiveGroupId ?? firstGroupId
    );
    const [searchState, setSearchState] = React.useState({
      groupId: activeGroupId,
      text: ""
    });
    const search = searchState.groupId === activeGroupId ? searchState.text : "";
    const activeGroup = groups.find((group) => group.id === activeGroupId) ?? groups[0];
    const options = activeGroup?.options ?? [];
    const visible = options.filter((option) => matchesSearch(option, search));
    const selected = activeGroup ? value[activeGroup.id] ?? [] : [];
    const hasSelection = groups.some((group) => countFor(group, value) > 0);
    function commit(next) {
      setValue(next);
      onChange?.(next);
    }
    function handleActiveGroupChange(groupId) {
      setActiveGroupId(groupId);
      onActiveGroupChange?.(groupId);
    }
    function handleClearAll() {
      commit(DEFAULT_VALUE);
      onClearAll?.();
    }
    const showBulkActions = activeGroup !== void 0 && activeGroup.content === void 0 && !activeGroup.disableBulkActions;
    const panel = /* @__PURE__ */ jsxs(FilterPanel, { ref, elevation: 0, ...rest, children: [
      /* @__PURE__ */ jsxs(FilterTopBar, { children: [
        /* @__PURE__ */ jsx(FilterTitle, { children: title }),
        /* @__PURE__ */ jsx(
          Button,
          {
            size: "sm",
            variant: "secondary",
            appearance: "text",
            disabled: !hasSelection,
            onClick: handleClearAll,
            children: strings.clearAll
          }
        )
      ] }),
      /* @__PURE__ */ jsxs(FilterBody, { children: [
        /* @__PURE__ */ jsx(FilterRail, { role: "tablist", "aria-orientation": "vertical", children: groups.map((group) => /* @__PURE__ */ jsx(
          FilterTab,
          {
            label: group.label,
            count: countFor(group, value),
            selected: group.id === activeGroup?.id,
            onSelect: () => handleActiveGroupChange(group.id)
          },
          group.id
        )) }),
        /* @__PURE__ */ jsxs(FilterPane, { role: "tabpanel", "aria-label": activeGroup?.label, children: [
          activeGroup?.content ?? /* @__PURE__ */ jsx(
            FilterOptionPane,
            {
              options: visible,
              selected,
              onToggle: (optionValue) => {
                if (activeGroup) {
                  commit(toggleOption(value, activeGroup.id, optionValue));
                }
              },
              search,
              onSearchChange: (text2) => setSearchState({ groupId: activeGroupId, text: text2 }),
              searchPlaceholder: activeGroup?.searchPlaceholder ?? `Search ${activeGroup?.label ?? ""}`.trim(),
              showSearch: activeGroup !== void 0 && !activeGroup.disableSearch,
              noResultsLabel: strings.noResults
            }
          ),
          showBulkActions && /* @__PURE__ */ jsxs(FilterBottomBar, { children: [
            /* @__PURE__ */ jsx(
              Button,
              {
                size: "sm",
                variant: "secondary",
                appearance: "text",
                disabled: visible.length === 0,
                onClick: () => commit(selectVisible(value, activeGroup.id, visible)),
                children: strings.selectAll
              }
            ),
            /* @__PURE__ */ jsx(
              Button,
              {
                size: "sm",
                variant: "secondary",
                appearance: "text",
                disabled: selected.length === 0,
                onClick: () => commit(unselectVisible(value, activeGroup.id, visible)),
                children: strings.clearGroup
              }
            )
          ] })
        ] })
      ] })
    ] });
    if (anchorEl === void 0) {
      return panel;
    }
    return /* @__PURE__ */ jsx(
      Popover,
      {
        open: open ?? false,
        anchorEl,
        onClose,
        anchorOrigin,
        transformOrigin,
        slotProps: {
          paper: {
            elevation: 0,
            sx: {
              // The panel is the surface. MUI's own paper would
              // otherwise draw a second one behind it — its own fill,
              // its own elevation shadow, and square corners poking out
              // past our 16px ones.
              backgroundColor: "transparent",
              backgroundImage: "none",
              boxShadow: "none",
              borderRadius: `${radius.lg}px`,
              overflow: "visible",
              /*
               * The corner the panel grows from, pinned.
               *
               * MUI writes `transform-origin` inline from
               * `transformOrigin`, then *moves* it whenever it nudges a
               * panel back inside the viewport, so the growth keeps
               * pointing at the anchor. For a 594px panel near the right
               * edge that shift is a few hundred pixels, which lands the
               * origin near the middle and reads as the panel inflating
               * out of nowhere. Pinning it keeps the animation starting
               * at the corner that was asked for. `!important` because
               * MUI's value is an inline style, which `sx` cannot
               * otherwise outrank.
               */
              transformOrigin: `${originToCss(transformOrigin)} !important`
            }
          }
        },
        children: panel
      }
    );
  }
);
Filter.displayName = "Filter";

export { Filter, countActiveFilters };
//# sourceMappingURL=chunk-OYU6FQY6.mjs.map
//# sourceMappingURL=chunk-OYU6FQY6.mjs.map