import { border, text, surface, icon } from './chunk-DMWQFVEP.mjs';

// src/release/version.ts
var ATOMS_VERSION = "4.10.0";

// src/tokens/paths.ts
function pathSegment(key) {
  if (/^\d+$/.test(key)) return `[${key}]`;
  if (/^[A-Za-z_$][\w$]*$/.test(key)) return `.${key}`;
  return `['${key}']`;
}
function isModeToken(node) {
  const record = node;
  return !!record && typeof record === "object" && typeof record.light === "string" && typeof record.dark === "string";
}
function walk(node, path, category, out) {
  if (isModeToken(node)) {
    out.push({ path, category, token: node });
    return;
  }
  if (!node || typeof node !== "object") return;
  for (const [key, child] of Object.entries(node)) {
    walk(child, path + pathSegment(key), category, out);
  }
}
function namedColorTokens() {
  const out = [];
  walk(surface, "surface", "surface", out);
  walk(border, "border", "border", out);
  walk(text, "text", "text", out);
  walk(icon, "icon", "icon", out);
  return out;
}

// src/components/_shared/devMarks.ts
function modePair(lightFrom, darkFrom, lightHalf = "light", darkHalf = "dark") {
  const pair = { light: lightFrom[lightHalf], dark: darkFrom[darkHalf] };
  return process.env.NODE_ENV === "development" ? rememberPair(pair, lightFrom, darkFrom, lightHalf, darkHalf) : pair;
}
function tokenMarks(styles) {
  return process.env.NODE_ENV === "development" ? devTokenMarks(styles) : {};
}
function focusRingMark(ring) {
  return process.env.NODE_ENV === "development" ? devFocusRingMark(ring) : {};
}
function atomsRegion(pattern, region) {
  return process.env.NODE_ENV === "development" ? { "data-atoms-pattern": pattern, "data-atoms-region": region } : {};
}
var names = null;
var composed = null;
function nameOf(token) {
  if (!names) {
    names = /* @__PURE__ */ new WeakMap();
    for (const entry of namedColorTokens()) names.set(entry.token, entry.path);
  }
  return names.get(token) ?? composed?.get(token);
}
function rememberPair(pair, lightFrom, darkFrom, lightHalf, darkHalf) {
  const light = nameOf(lightFrom);
  const dark = nameOf(darkFrom);
  if (light && dark) {
    composed ??= /* @__PURE__ */ new WeakMap();
    composed.set(
      pair,
      `${light}${lightHalf === "light" ? "" : "@dark"}|${dark}${darkHalf === "dark" ? "" : "@light"}`
    );
  }
  return pair;
}
var kebab = (property) => property.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
var declaredName = (token) => `"${nameOf(token) ?? "raw"}"`;
function devTokenMarks(styles) {
  const marks = { "--atoms-v": `"${ATOMS_VERSION}"` };
  for (const [property, token] of Object.entries(styles)) {
    if (property.startsWith("--")) continue;
    marks[`--atoms-${kebab(property)}`] = declaredName(token);
  }
  return marks;
}
function devFocusRingMark(ring) {
  return { "--atoms-v": `"${ATOMS_VERSION}"`, "--atoms-focus-ring": declaredName(ring) };
}

// src/components/_shared/actionStyles.ts
var FOCUS_RING_WIDTH_PX = 3;
var OUTLINE_BORDER_WIDTH_PX = 1;
function bothControls(spec) {
  return { button: spec, iconButton: spec };
}
var roleTokens = {
  primary: {
    containedBg: surface.primary.default,
    containedBgHover: surface.primary.defaultHover,
    containedBgPressed: surface.primary.defaultPressed,
    containedText: text.default["heading on-color"],
    accentText: text.primary[2],
    focusRing: border.primary.focus,
    // The role where the two sets disagree most. Button's soft fills
    // sit one rung lighter than IconButton's, and its `outline` rests
    // on the darker `body` label before lightening to `caption` on
    // interaction (nodes 983:17174 resting, 983:17166 hovered).
    //
    // The September redraw then darkened Button's `outline` border one
    // rung, from `border/primary/1` to `border/primary/2` — a 1px
    // #d5d8f7 hairline was close enough to the page to read as no
    // border at all. `IconButton` still draws the lighter one.
    soft: {
      button: {
        hover: surface.primary.subtle,
        pressed: surface.primary.subtleHover,
        outlineText: text.primary[1],
        outlineBorder: border.primary.defaultHover,
        outlineBorderPressed: border.primary.defaultHover
      },
      iconButton: {
        hover: surface.primary.subtleHover,
        pressed: surface.primary.subtlePressed,
        outlineText: text.primary[2],
        // The one role IconButton already kept its own border on.
        outlineBorderPressed: border.primary.default,
        outlineBorder: border.primary.default
      }
    }
  },
  secondary: {
    containedBg: surface.default.default,
    containedBgHover: surface.default.defaultHover,
    containedBgPressed: surface.default.defaultPressed,
    containedText: text.default.b1,
    accentText: text.default.b1,
    focusRing: border.default.defaultPressed,
    // The neutral group has no separate `subtle` ladder, and its first
    // rung is already the *filled* resting fill — so the soft states
    // start one rung further in to stay distinguishable from it.
    //
    // Dark mode has to start one rung further still. `defaultHover` is
    // `grey/950`, which sits directly against the `grey/1000` that both
    // `Card` and `Dialog` use as their surface: a hovered `secondary`
    // `text` button measured `rgb(28,28,26)` on `rgb(23,23,22)` there,
    // a shade you cannot see. So hover drops onto the pressed rung in
    // dark mode only — light is untouched. The two states then coincide
    // in dark, which is the same price #44 paid on the dialog's close
    // button and for the same reason: below `grey/900` the neutral scale
    // jumps to `grey/800`. Two components now short a rung.
    soft: bothControls({
      hover: modePair(surface.default.defaultHover, surface.default.defaultPressed),
      pressed: surface.default.defaultPressed,
      outlineText: text.default.b1,
      outlineBorder: border.default.default,
      // Already the neutral border, so the pressed swap was a no-op here
      // and the two controls never differed.
      outlineBorderPressed: border.default.default
    })
  },
  success: {
    containedBg: surface.success.default,
    containedBgHover: surface.success.defaultHover,
    containedBgPressed: surface.success.defaultPressed,
    containedText: text.success[2],
    accentText: text.success[2],
    focusRing: border.success.focus,
    soft: {
      button: {
        hover: surface.success.subtleHover,
        pressed: surface.success.subtlePressed,
        outlineText: text.success[2],
        outlineBorder: border.success.default,
        outlineBorderPressed: border.success.default
      },
      iconButton: {
        hover: surface.success.subtleHover,
        pressed: surface.success.subtlePressed,
        outlineText: text.success[2],
        outlineBorder: border.success.default,
        outlineBorderPressed: border.default.default
      }
    }
  },
  error: {
    containedBg: surface.error.default,
    containedBgHover: surface.error.defaultHover,
    containedBgPressed: surface.error.defaultPressed,
    containedText: text.error[2],
    accentText: text.error[2],
    focusRing: border.error.focus,
    soft: {
      button: {
        hover: surface.error.subtleHover,
        pressed: surface.error.subtlePressed,
        outlineText: text.error[2],
        outlineBorder: border.error.default,
        outlineBorderPressed: border.error.default
      },
      iconButton: {
        hover: surface.error.subtleHover,
        pressed: surface.error.subtlePressed,
        outlineText: text.error[2],
        outlineBorder: border.error.default,
        outlineBorderPressed: border.default.default
      }
    }
  },
  warning: {
    containedBg: surface.warning.default,
    containedBgHover: surface.warning.defaultHover,
    containedBgPressed: surface.warning.defaultPressed,
    containedText: text.warning[2],
    accentText: text.warning[2],
    focusRing: border.warning.focus,
    // The second role the September redraw moved, and it moved further
    // than `primary` did: `border/warning/1` (`yellow/400`, a pale
    // butter) to `border/warning/3` (`yellow/600`). Yellow is the one
    // ramp whose light rungs carry almost no contrast against a white
    // page, so an outlined warning button had a border you could only
    // find by looking for it. `IconButton` still draws `yellow/400`.
    soft: {
      button: {
        hover: surface.warning.subtleHover,
        pressed: surface.warning.subtlePressed,
        outlineText: text.warning[2],
        outlineBorder: border.warning.focus,
        outlineBorderPressed: border.warning.focus
      },
      iconButton: {
        hover: surface.warning.subtleHover,
        pressed: surface.warning.subtlePressed,
        outlineText: text.warning[2],
        outlineBorder: border.warning.default,
        outlineBorderPressed: border.default.default
      }
    }
  }
};
function splitModes(styles) {
  const light = {};
  const dark = {};
  for (const [property, token] of Object.entries(styles)) {
    light[property] = token.light;
    dark[property] = token.dark;
  }
  return [light, dark];
}
function paired(theme, styles) {
  const [light, dark] = splitModes(styles);
  return { ...light, ...tokenMarks(styles), ...theme.applyStyles("dark", dark) };
}
function ringShadow(color, placement) {
  const offset = placement === "inset" ? "inset " : "";
  return `${offset}0 0 0 ${FOCUS_RING_WIDTH_PX}px ${color}`;
}
function focusRing(theme, token, placement = "outer") {
  return {
    boxShadow: ringShadow(token.light, placement),
    ...focusRingMark(token),
    ...theme.applyStyles("dark", {
      boxShadow: ringShadow(token.dark, placement)
    })
  };
}
function pairedFocusRing(theme, styles, ring, placement = "outer") {
  const [light, dark] = splitModes(styles);
  light.boxShadow = ringShadow(ring.light, placement);
  dark.boxShadow = ringShadow(ring.dark, placement);
  return {
    ...light,
    ...tokenMarks(styles),
    ...focusRingMark(ring),
    ...theme.applyStyles("dark", dark)
  };
}
function appearanceStyles(theme, variant, appearance, control, options = {}) {
  const role = roleTokens[variant];
  const soft = role.soft[control];
  const { ring = true } = options;
  const focused = (styles) => ring ? pairedFocusRing(theme, styles, role.focusRing) : paired(theme, styles);
  if (appearance === "contained") {
    return {
      ...paired(theme, {
        backgroundColor: role.containedBg,
        color: role.containedText
      }),
      "&:hover": paired(theme, { backgroundColor: role.containedBgHover }),
      "&:active": paired(theme, { backgroundColor: role.containedBgPressed }),
      "&.Mui-focusVisible": focused({ backgroundColor: role.containedBgHover }),
      "&.Mui-disabled": paired(theme, {
        backgroundColor: surface.disabled.default,
        color: text.disabled.default
      })
    };
  }
  if (appearance === "outline") {
    return {
      backgroundColor: "transparent",
      borderWidth: OUTLINE_BORDER_WIDTH_PX,
      borderStyle: "solid",
      ...paired(theme, {
        color: soft.outlineText,
        borderColor: soft.outlineBorder
      }),
      "&:hover": paired(theme, {
        backgroundColor: soft.hover,
        color: role.accentText
      }),
      // On `iconButton` press is still the one state that moves the
      // border off the role — see `SoftSpec.outlineBorderPressed`.
      "&:active": paired(theme, {
        backgroundColor: soft.pressed,
        color: role.accentText,
        borderColor: soft.outlineBorderPressed
      }),
      "&.Mui-focusVisible": focused({
        backgroundColor: soft.hover,
        color: role.accentText
      }),
      "&.Mui-disabled": paired(theme, {
        color: text.disabled.default,
        borderColor: border.disabled.default
      })
    };
  }
  return {
    backgroundColor: "transparent",
    ...paired(theme, { color: role.accentText }),
    "&:hover": paired(theme, { backgroundColor: soft.hover }),
    "&:active": paired(theme, { backgroundColor: soft.pressed }),
    "&.Mui-focusVisible": focused({ backgroundColor: soft.hover }),
    "&.Mui-disabled": paired(theme, { color: text.disabled.default })
  };
}
var SPLIT_DIVIDER_WIDTH_PX = 1;
function splitDividerStyles(theme, variant, appearance, height) {
  const soft = roleTokens[variant].soft.button;
  let rest = soft.outlineBorder;
  let pressed = soft.outlineBorderPressed;
  if (appearance === "contained" && variant === "primary") {
    rest = border.primary.defaultHover;
    pressed = border.primary.default;
  } else if (appearance === "contained" && variant === "secondary") {
    rest = border.default.default;
    pressed = border.default.default;
  }
  return {
    "&::before": {
      content: '""',
      position: "absolute",
      insetInlineStart: 0,
      top: "50%",
      width: SPLIT_DIVIDER_WIDTH_PX,
      height,
      transform: "translateY(-50%)",
      ...paired(theme, { backgroundColor: rest })
    },
    "&:active::before": paired(theme, { backgroundColor: pressed }),
    "&.Mui-disabled::before": paired(theme, {
      backgroundColor: border.disabled.default
    })
  };
}
function splitRingStyles(theme, variant) {
  return {
    "&:has(.Mui-focusVisible)": focusRing(theme, roleTokens[variant].focusRing)
  };
}
function socialStyles(theme) {
  return {
    borderWidth: OUTLINE_BORDER_WIDTH_PX,
    borderStyle: "solid",
    ...paired(theme, {
      backgroundColor: surface.layers.card1,
      borderColor: border.default.default,
      color: text.default.b1
    }),
    "&:hover": paired(theme, {
      backgroundColor: surface.default.defaultHover
    }),
    "&:active": paired(theme, {
      backgroundColor: surface.default.defaultPressed
    }),
    "&.Mui-focusVisible": pairedFocusRing(
      theme,
      { backgroundColor: surface.default.defaultHover },
      border.default.defaultPressed
    ),
    "&.Mui-disabled": paired(theme, {
      backgroundColor: surface.layers.card1,
      borderColor: border.layers.card2,
      color: text.disabled.default
    })
  };
}

export { ATOMS_VERSION, FOCUS_RING_WIDTH_PX, OUTLINE_BORDER_WIDTH_PX, appearanceStyles, atomsRegion, focusRing, modePair, paired, pairedFocusRing, socialStyles, splitDividerStyles, splitRingStyles, tokenMarks };
//# sourceMappingURL=chunk-MK77UKOH.mjs.map
//# sourceMappingURL=chunk-MK77UKOH.mjs.map