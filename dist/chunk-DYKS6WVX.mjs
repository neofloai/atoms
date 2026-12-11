import { NavbarSizeContext } from './chunk-ML7JJZ3F.mjs';
import { paired } from './chunk-GMMLRHIJ.mjs';
import { spacing, typography, fontWeights, text, border } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { styled } from '@mui/material/styles';
import { jsx, jsxs } from 'react/jsx-runtime';

var TITLE_GAP_PX = spacing.component.xxs;
var META_SEPARATOR_GAP_PX = spacing.component.sm;
var META_ICON_GAP_PX = spacing.component.xxs;
var NAVBAR_META_ICON_PX = 16;
var TitleRoot = styled("div")({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  gap: TITLE_GAP_PX,
  minWidth: 0
});
var TitleLine = styled("h1")(({ theme }) => ({
  margin: 0,
  fontFamily: theme.typography.fontFamily,
  fontSize: typography.headings.h5.size,
  fontWeight: fontWeights.medium,
  lineHeight: `${typography.headings.h5.leading}px`,
  letterSpacing: `${typography.headings.h5.letterSpacing}em`,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  ...paired(theme, { color: text.default.heading })
}));
var AppBarTitleLine = styled("div")(({ theme }) => ({
  margin: 0,
  fontFamily: theme.typography.fontFamily,
  fontSize: typography.body.b0.size,
  fontWeight: fontWeights.regular,
  lineHeight: `${typography.body.b0.leading}px`,
  letterSpacing: `${typography.body.b0.letterSpacing}em`,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  ...paired(theme, { color: text.default.b1 })
}));
var MetaRow = styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  minWidth: 0,
  fontFamily: theme.typography.fontFamily,
  fontSize: typography.body.b2.size,
  fontWeight: fontWeights.medium,
  lineHeight: `${typography.body.b2.leading}px`,
  letterSpacing: `${typography.body.b2.letterSpacing}em`,
  // One muted ink for the row, glyphs included — the icons inherit it
  // through `currentColor`, which is how a Phosphor icon takes its colour.
  ...paired(theme, { color: text.default.b2 })
}));
var MetaItem = styled("span")({
  display: "inline-flex",
  alignItems: "center",
  gap: META_ICON_GAP_PX,
  minWidth: 0,
  whiteSpace: "nowrap",
  "& svg": { flexShrink: 0 }
});
var MetaSeparator = styled("span")(({ theme }) => ({
  alignSelf: "stretch",
  marginInline: META_SEPARATOR_GAP_PX,
  borderLeftWidth: 1,
  borderLeftStyle: "solid",
  ...paired(theme, { borderColor: border.default.default })
}));
var NavbarTitle = React.forwardRef(
  ({ meta, size, children, ...rest }, ref) => {
    const barSize = React.useContext(NavbarSizeContext);
    if ((size ?? barSize) === "sm") {
      return /* @__PURE__ */ jsx(TitleRoot, { ref, ...rest, children: /* @__PURE__ */ jsx(AppBarTitleLine, { children }) });
    }
    return /* @__PURE__ */ jsxs(TitleRoot, { ref, ...rest, children: [
      /* @__PURE__ */ jsx(TitleLine, { children }),
      meta && meta.length > 0 && /* @__PURE__ */ jsx(MetaRow, { children: meta.map((item, index) => /* @__PURE__ */ jsxs(React.Fragment, { children: [
        index > 0 && /* @__PURE__ */ jsx(MetaSeparator, { "aria-hidden": true }),
        /* @__PURE__ */ jsxs(MetaItem, { children: [
          item.icon,
          item.label
        ] })
      ] }, index)) })
    ] });
  }
);
NavbarTitle.displayName = "NavbarTitle";

export { NAVBAR_META_ICON_PX, NavbarTitle };
//# sourceMappingURL=chunk-DYKS6WVX.mjs.map
//# sourceMappingURL=chunk-DYKS6WVX.mjs.map