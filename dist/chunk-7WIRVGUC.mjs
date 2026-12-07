import { Avatar } from './chunk-4ZJ45PBP.mjs';
import { ListSubheader } from './chunk-SD56WDIF.mjs';
import { Tooltip } from './chunk-ENNBL74H.mjs';
import { MenuItem } from './chunk-IULAZUL5.mjs';
import { Divider } from './chunk-SJJ7MFDF.mjs';
import { Menu } from './chunk-FB33PY74.mjs';
import { CaretUpDownIcon, CheckCircleIcon, PlusIcon } from './chunk-GTTQ34DC.mjs';
import { paired } from './chunk-RXTKMZMT.mjs';
import { radius, fontWeights, typography, fontFamilies, icon, surface, text, border } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { ButtonBase, Box, menuClasses } from '@mui/material';
import { useControlled } from '@mui/material/utils';
import { jsxs, jsx, Fragment } from 'react/jsx-runtime';

var ROW_PX = 40;
var ROW_INSET_PX = 8;
var BLOCK_INSET_INLINE_PX = 4;
var BLOCK_INSET_BLOCK_PX = 8;
var ROW_GAP_PX = 12;
var GLYPH_PX = 16;
var PANEL_WIDTH_PX = 240;
var PANEL_OFFSET_PX = 8;
var DEFAULT_LABELS = {
  heading: "Workspaces",
  create: "Create workspace"
};
function initialsOf(space) {
  if (space.initials) return space.initials;
  const words = space.name.trim().split(/\s+/).filter(Boolean);
  const letters = words.length > 1 ? words.slice(0, 2).map((word) => Array.from(word)[0] ?? "") : Array.from(words[0] ?? "").slice(0, 2);
  return letters.join("").toUpperCase();
}
var WorkspaceSwitcher = React.forwardRef(
  function WorkspaceSwitcher2({
    workspaces,
    value: valueProp,
    defaultValue,
    onChange,
    onCreate,
    collapsed = false,
    labels: labelsProp
  }, ref) {
    const [value, setValue] = useControlled({
      controlled: valueProp,
      default: defaultValue ?? workspaces[0]?.id,
      name: "WorkspaceSwitcher",
      state: "value"
    });
    const [anchorEl, setAnchorEl] = React.useState(null);
    const menuId = React.useId();
    const isOpen = Boolean(anchorEl);
    const labels = { ...DEFAULT_LABELS, ...labelsProp };
    const current = workspaces.find((space) => space.id === value) ?? workspaces[0];
    const close = () => setAnchorEl(null);
    const choose = (id) => {
      close();
      if (id === value) return;
      setValue(id);
      onChange?.(id);
    };
    if (!current) return null;
    const trigger = /* @__PURE__ */ jsxs(
      ButtonBase,
      {
        onClick: (event) => setAnchorEl(event.currentTarget),
        "aria-haspopup": "menu",
        "aria-expanded": isOpen,
        "aria-controls": isOpen ? menuId : void 0,
        "aria-label": collapsed ? current.name : void 0,
        sx: (theme) => ({
          fontFamily: fontFamilies.product.sans,
          fontSize: typography.body.b1.size,
          lineHeight: `${typography.body.b1.leading}px`,
          letterSpacing: `${typography.body.b1.letterSpacing}em`,
          fontWeight: fontWeights.medium,
          width: collapsed ? ROW_PX : "100%",
          height: ROW_PX,
          p: collapsed ? 0 : `${ROW_INSET_PX}px`,
          gap: `${ROW_GAP_PX}px`,
          justifyContent: collapsed ? "center" : "flex-start",
          borderRadius: `${radius.xs}px`,
          whiteSpace: "nowrap",
          ...paired(theme, { color: text.default.b1 }),
          '&:hover, &.Mui-focusVisible, &[aria-expanded="true"]': paired(theme, {
            backgroundColor: surface.layers.card3
          })
        }),
        children: [
          /* @__PURE__ */ jsx(Avatar, { size: "sm", shape: "mid", color: current.color ?? "primary", sx: { flexShrink: 0 }, children: initialsOf(current) }),
          !collapsed && /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx(
              Box,
              {
                component: "span",
                sx: {
                  flex: 1,
                  minWidth: 0,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  textAlign: "left"
                },
                children: current.name
              }
            ),
            /* @__PURE__ */ jsx(
              Box,
              {
                component: "span",
                sx: (theme) => ({
                  display: "flex",
                  flexShrink: 0,
                  ...paired(theme, { color: icon.default.b3 })
                }),
                children: /* @__PURE__ */ jsx(CaretUpDownIcon, { size: GLYPH_PX })
              }
            )
          ] })
        ]
      }
    );
    return /* @__PURE__ */ jsxs(
      Box,
      {
        ref,
        sx: (theme) => ({
          flexShrink: 0,
          display: "flex",
          justifyContent: "center",
          px: collapsed ? 0 : `${BLOCK_INSET_INLINE_PX}px`,
          py: `${BLOCK_INSET_BLOCK_PX}px`,
          borderTop: "1px solid",
          // `card 3`'s edge: a rung darker than the rail's own `card 2`
          // edge in dark mode, so the rule reads there.
          ...paired(theme, { borderColor: border.layers.card3 })
        }),
        children: [
          collapsed ? /* @__PURE__ */ jsx(Tooltip, { title: current.name, placement: "right", children: trigger }) : trigger,
          /* @__PURE__ */ jsxs(
            Menu,
            {
              id: menuId,
              anchorEl,
              open: isOpen,
              onClose: close,
              anchorOrigin: { vertical: "top", horizontal: "left" },
              transformOrigin: { vertical: "bottom", horizontal: "left" },
              sx: {
                [`& .${menuClasses.paper}`]: {
                  width: PANEL_WIDTH_PX,
                  mt: `-${PANEL_OFFSET_PX}px`,
                  ml: `${PANEL_OFFSET_PX}px`
                }
              },
              children: [
                /* @__PURE__ */ jsx(ListSubheader, { children: labels.heading }),
                workspaces.map((space) => {
                  const isCurrent = space.id === current.id;
                  return /* @__PURE__ */ jsxs(MenuItem, { selected: isCurrent, onClick: () => choose(space.id), children: [
                    /* @__PURE__ */ jsx(Avatar, { size: "sm", shape: "mid", color: space.color ?? "primary", children: initialsOf(space) }),
                    /* @__PURE__ */ jsx(Box, { component: "span", sx: { flex: 1, minWidth: 0 }, children: space.name }),
                    isCurrent && /* @__PURE__ */ jsx(
                      Box,
                      {
                        component: "span",
                        sx: (theme) => ({
                          display: "flex",
                          ...paired(theme, { color: icon.success[4] })
                        }),
                        children: /* @__PURE__ */ jsx(CheckCircleIcon, { size: GLYPH_PX })
                      }
                    )
                  ] }, space.id);
                }),
                onCreate && /* @__PURE__ */ jsx(Divider, {}),
                onCreate && /* @__PURE__ */ jsxs(
                  MenuItem,
                  {
                    onClick: () => {
                      close();
                      onCreate();
                    },
                    children: [
                      /* @__PURE__ */ jsx(PlusIcon, { size: GLYPH_PX }),
                      labels.create
                    ]
                  }
                )
              ]
            }
          )
        ]
      }
    );
  }
);
WorkspaceSwitcher.displayName = "WorkspaceSwitcher";

export { WorkspaceSwitcher };
//# sourceMappingURL=chunk-7WIRVGUC.mjs.map
//# sourceMappingURL=chunk-7WIRVGUC.mjs.map