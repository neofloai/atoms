import { ToggleButtonGroup, ToggleButton } from './chunk-LL6NYHD4.mjs';
import { Avatar } from './chunk-4ZJ45PBP.mjs';
import { Tag } from './chunk-THWAVRTU.mjs';
import { MenuItem } from './chunk-IULAZUL5.mjs';
import { IconButton } from './chunk-TXTYSGHC.mjs';
import { Divider } from './chunk-SJJ7MFDF.mjs';
import { Menu } from './chunk-FB33PY74.mjs';
import { SignOutIcon, DesktopIcon, SunIcon, MoonIcon } from './chunk-GTTQ34DC.mjs';
import { useColorScheme } from './chunk-SZTY72QR.mjs';
import { paired } from './chunk-RXTKMZMT.mjs';
import { fontWeights, text } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { menuClasses, Box, Stack, Typography } from '@mui/material';
import { jsxs, jsx, Fragment } from 'react/jsx-runtime';

function AccountHeader({
  user,
  initials,
  avatarColor
}) {
  return /* @__PURE__ */ jsxs(Box, { sx: { display: "flex", gap: 1.5, px: 1, py: 1.5 }, children: [
    /* @__PURE__ */ jsx(Avatar, { size: "md", color: avatarColor, src: user.avatarSrc, alt: user.name, children: initials }),
    /* @__PURE__ */ jsxs(Stack, { sx: { gap: 1, minWidth: 0, alignItems: "flex-start" }, children: [
      /* @__PURE__ */ jsxs(Stack, { sx: { gap: 0.25, minWidth: 0, maxWidth: "100%" }, children: [
        /* @__PURE__ */ jsx(
          Typography,
          {
            variant: "body1",
            noWrap: true,
            sx: (theme) => ({
              fontWeight: fontWeights.medium,
              ...paired(theme, { color: text.default.b1 })
            }),
            children: user.name
          }
        ),
        user.email && /* @__PURE__ */ jsx(
          Typography,
          {
            variant: "body2",
            noWrap: true,
            sx: (theme) => ({
              fontWeight: fontWeights.medium,
              ...paired(theme, { color: text.default.b3 })
            }),
            children: user.email
          }
        )
      ] }),
      user.role && /* @__PURE__ */ jsx(Tag, { variant: "secondary", label: user.role })
    ] })
  ] });
}
AccountHeader.displayName = "AccountHeader";
function ThemeRow({
  labels
}) {
  const { mode, setMode } = useColorScheme();
  return /* @__PURE__ */ jsxs(
    Box,
    {
      sx: (theme) => ({
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        minHeight: 28,
        px: 1,
        typography: "body1",
        fontWeight: fontWeights.medium,
        ...paired(theme, { color: text.default.b1 })
      }),
      children: [
        labels.theme,
        /* @__PURE__ */ jsxs(
          ToggleButtonGroup,
          {
            appearance: "segmented",
            exclusive: true,
            "aria-label": labels.theme,
            value: mode ?? "system",
            onChange: (_, next) => {
              if (next) setMode(next);
            },
            children: [
              /* @__PURE__ */ jsx(ToggleButton, { value: "system", "aria-label": labels.system, children: /* @__PURE__ */ jsx(DesktopIcon, {}) }),
              /* @__PURE__ */ jsx(ToggleButton, { value: "light", "aria-label": labels.light, children: /* @__PURE__ */ jsx(SunIcon, {}) }),
              /* @__PURE__ */ jsx(ToggleButton, { value: "dark", "aria-label": labels.dark, children: /* @__PURE__ */ jsx(MoonIcon, {}) })
            ]
          }
        )
      ]
    }
  );
}
ThemeRow.displayName = "ThemeRow";
function initialsOf(name) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const first = Array.from(words[0])[0] ?? "";
  const last = words.length > 1 ? Array.from(words[words.length - 1])[0] ?? "" : "";
  return `${first}${last}`.toUpperCase();
}
var PANEL_WIDTH_PX = 240;
var PANEL_OFFSET = 1.5;
var ROW_GLYPH_PX = 16;
var DEFAULT_LABELS = {
  trigger: "Account",
  theme: "Theme",
  system: "System",
  light: "Light",
  dark: "Dark",
  signOut: "Sign out"
};
var AccountMenu = React.forwardRef(
  function AccountMenu2({
    user,
    children,
    onSignOut,
    showThemeSwitch = true,
    avatarColor = "error",
    labels: labelsProp
  }, ref) {
    const [anchorEl, setAnchorEl] = React.useState(null);
    const menuId = React.useId();
    const isOpen = Boolean(anchorEl);
    const labels = { ...DEFAULT_LABELS, ...labelsProp };
    const initials = user.initials ?? initialsOf(user.name);
    const close = () => setAnchorEl(null);
    const handleListClick = (event) => {
      const row = event.target.closest('[role="menuitem"]');
      if (row && row.getAttribute("aria-disabled") !== "true") close();
    };
    const rows = React.Children.toArray(children);
    const sections = [
      [/* @__PURE__ */ jsx(AccountHeader, { user, initials, avatarColor }, "header")]
    ];
    if (rows.length > 0) sections.push(rows);
    if (showThemeSwitch) sections.push([/* @__PURE__ */ jsx(ThemeRow, { labels }, "theme")]);
    if (onSignOut) {
      sections.push([
        /* @__PURE__ */ jsxs(MenuItem, { variant: "error", onClick: onSignOut, children: [
          /* @__PURE__ */ jsx(SignOutIcon, { size: ROW_GLYPH_PX }),
          labels.signOut
        ] }, "sign-out")
      ]);
    }
    const panel = sections.flatMap(
      (section, index) => index === 0 ? section : [/* @__PURE__ */ jsx(Divider, {}, `rule-${index}`), ...section]
    );
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(
        IconButton,
        {
          ref,
          variant: "secondary",
          appearance: "text",
          size: "sm",
          "aria-label": labels.trigger,
          "aria-haspopup": "menu",
          "aria-expanded": isOpen,
          "aria-controls": isOpen ? menuId : void 0,
          onClick: (event) => setAnchorEl(event.currentTarget),
          children: /* @__PURE__ */ jsx(Avatar, { size: "sm", color: avatarColor, src: user.avatarSrc, alt: user.name, children: initials })
        }
      ),
      /* @__PURE__ */ jsx(
        Menu,
        {
          id: menuId,
          anchorEl,
          open: isOpen,
          onClose: close,
          anchorOrigin: { vertical: "bottom", horizontal: "right" },
          transformOrigin: { vertical: "top", horizontal: "right" },
          variant: "menu",
          slotProps: { list: { onClick: handleListClick } },
          sx: {
            [`& .${menuClasses.paper}`]: {
              width: PANEL_WIDTH_PX,
              mt: PANEL_OFFSET
            }
          },
          children: panel
        }
      )
    ] });
  }
);
AccountMenu.displayName = "AccountMenu";

export { AccountMenu };
//# sourceMappingURL=chunk-HFAYHWCA.mjs.map
//# sourceMappingURL=chunk-HFAYHWCA.mjs.map