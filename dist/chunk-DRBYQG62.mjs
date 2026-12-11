import { NAVBAR_HEIGHT_PX } from './chunk-ML7JJZ3F.mjs';
import { paired } from './chunk-GMMLRHIJ.mjs';
import { border, surface, spacing, elevation, radius } from './chunk-DMWQFVEP.mjs';
import { Drawer as Drawer$1, drawerClasses } from '@mui/material';
import { styled } from '@mui/material/styles';
import * as React from 'react';

// src/components/Drawer/drawerMetrics.ts
var DRAWER_BORDER_WIDTH_PX = 1;
var RESIZE_HANDLE_PX = 6;
var RESIZE_GRIP_WIDTH_PX = 4;
var RESIZE_GRIP_HEIGHT_PX = 32;
var SIDEBAR_MIN_WIDTH_PX = 216;
var SIDEBAR_MAX_WIDTH_PX = 320;
var DRAWER_WIDTH_PX = {
  sm: 216,
  md: 400,
  lg: 520
};
function drawerWidth(size) {
  return typeof size === "number" ? size : DRAWER_WIDTH_PX[size];
}

// src/components/Drawer/Drawer.tsx
var CONTENT_EDGE_WIDTH = {
  left: "borderRightWidth",
  right: "borderLeftWidth",
  top: "borderBottomWidth",
  bottom: "borderTopWidth"
};
function isHorizontal(anchor) {
  return anchor === "left" || anchor === "right";
}
var Drawer = styled(Drawer$1, {
  shouldForwardProp: (prop) => prop !== "size" && prop !== "disableSizeTransition"
})(
  ({
    theme,
    anchor = "left",
    variant = "temporary",
    open = false,
    size = "md",
    disableSizeTransition = false
  }) => {
    const width = drawerWidth(size);
    const horizontal = isHorizontal(anchor);
    const shut = variant === "persistent" && !open;
    const widthTransition = disableSizeTransition ? "none" : variant === "persistent" ? theme.transitions.create("width", {
      easing: open ? theme.transitions.easing.easeOut : theme.transitions.easing.sharp,
      duration: open ? theme.transitions.duration.enteringScreen : theme.transitions.duration.leavingScreen
    }) : theme.transitions.create("width");
    return {
      // The docked class is on the root for `permanent` and `persistent`
      // only; a `temporary` root carries `modal` instead and is the
      // full-screen overlay, which must not be narrowed.
      ...horizontal && {
        [`&.${drawerClasses.docked}`]: {
          width: shut ? 0 : width,
          flexShrink: 0,
          transition: widthTransition,
          // The panel keeps its width while the space under it closes, so
          // the space clips it rather than letting it lie over the page.
          ...variant === "persistent" && { overflow: "hidden" }
        }
      },
      [`& .${drawerClasses.paper}`]: {
        ...paired(theme, {
          backgroundColor: surface.layers.card2,
          borderColor: border.layers.card2
        }),
        borderStyle: "solid",
        borderWidth: 0,
        [CONTENT_EDGE_WIDTH[anchor]]: DRAWER_BORDER_WIDTH_PX,
        boxShadow: "none",
        backgroundImage: "none",
        // `border-box` so the hairline is inside the declared width and a
        // rail measures 216 rather than 217 against the layout beside it.
        // `overflow-x: hidden` so a label wider than a folded rail is
        // clipped by it instead of pushing the panel back open.
        //
        // `max-width` is the guard the scale cannot give: every rung is a
        // fixed pixel width, so a 520px sheet on a 375px screen would run
        // off it. 100% resolves against the viewport for the `fixed` paper
        // MUI ships and against the container for one put back in flow, so
        // it is right in both cases.
        ...horizontal && {
          width,
          maxWidth: "100%",
          boxSizing: "border-box",
          overflowX: "hidden",
          transition: widthTransition
        }
      },
      // A resize handle: an element carrying `data-drawer-resize-handle`,
      // which `useSidebarToggle` hands out. A full-height strip on the
      // edge that faces the page, inside the panel — the paper clips its
      // overflow — so the edge is easy to catch anywhere along it. Hovered,
      // held or focused, it shows a short grip at its middle, over the
      // hairline: the one mark that says the edge does something.
      ...horizontal && {
        [`& .${drawerClasses.paper} [data-drawer-resize-handle]`]: {
          position: "absolute",
          top: 0,
          bottom: 0,
          [anchor === "left" ? "right" : "left"]: 0,
          width: RESIZE_HANDLE_PX,
          zIndex: 1,
          cursor: "col-resize",
          touchAction: "none",
          outline: "none",
          "&::after": {
            content: '""',
            position: "absolute",
            top: "50%",
            [anchor === "left" ? "right" : "left"]: 0,
            width: RESIZE_GRIP_WIDTH_PX,
            height: RESIZE_GRIP_HEIGHT_PX,
            marginTop: -RESIZE_GRIP_HEIGHT_PX / 2,
            borderRadius: RESIZE_GRIP_WIDTH_PX,
            opacity: 0,
            transition: theme.transitions.create(
              ["opacity", "background-color"],
              { duration: theme.transitions.duration.shortest }
            ),
            ...paired(theme, { backgroundColor: border.default.default })
          },
          "&:hover::after, &:focus-visible::after, &[data-resizing]::after": {
            opacity: 1
          },
          "&:focus-visible::after, &[data-resizing]::after": paired(theme, {
            backgroundColor: border.default.defaultHover
          })
        }
      }
    };
  }
);
Drawer.displayName = "Drawer";
var SIDEBAR_PEEK_GRACE_MS = 300;
var PEEK_INSET_PX = spacing.component.xs;
var RESIZE_STEP_PX = spacing.component.xs;
var DRAG_THRESHOLD_PX = 3;
var RESIZE_HANDLE_HINT = React.createElement(
  React.Fragment,
  null,
  "Click to collapse",
  React.createElement("br"),
  "Drag to resize"
);
function useSidebarToggle({
  defaultHidden = false,
  offsetTop = NAVBAR_HEIGHT_PX.sm,
  container,
  minWidth = SIDEBAR_MIN_WIDTH_PX,
  maxWidth = SIDEBAR_MAX_WIDTH_PX,
  defaultWidth = DRAWER_WIDTH_PX.sm
} = {}) {
  const [hidden, setHidden] = React.useState(defaultHidden);
  const [peeking, setPeeking] = React.useState(false);
  const clamp = React.useCallback(
    (value) => Math.min(maxWidth, Math.max(minWidth, value)),
    [minWidth, maxWidth]
  );
  const [width, setRawWidth] = React.useState(() => clamp(defaultWidth));
  const setWidth = React.useCallback(
    (value) => setRawWidth(clamp(Math.round(value))),
    [clamp]
  );
  const drag = React.useRef(null);
  const [resizing, setResizing] = React.useState(false);
  const [hinting, setHinting] = React.useState(false);
  React.useEffect(() => {
    if (!resizing) return void 0;
    const { style } = document.body;
    const previous = { cursor: style.cursor, userSelect: style.userSelect };
    style.cursor = "col-resize";
    style.userSelect = "none";
    return () => {
      style.cursor = previous.cursor;
      style.userSelect = previous.userSelect;
    };
  }, [resizing]);
  const endPress = (event) => {
    if (!drag.current) return;
    const clicked = event.type === "pointerup" && !drag.current.moved;
    drag.current = null;
    setResizing(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (clicked) {
      setHinting(false);
      setHidden(true);
    }
  };
  const timer = React.useRef(void 0);
  const showPeek = React.useCallback(() => {
    clearTimeout(timer.current);
    setPeeking(true);
  }, []);
  const holdPeek = React.useCallback(() => {
    clearTimeout(timer.current);
  }, []);
  const closePeek = React.useCallback(() => {
    clearTimeout(timer.current);
    setPeeking(false);
  }, []);
  const closePeekSoon = React.useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPeeking(false), SIDEBAR_PEEK_GRACE_MS);
  }, []);
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const toggleProps = {
    "aria-label": hidden ? "Show sidebar" : "Hide sidebar",
    onClick: () => {
      setHidden((previous) => !previous);
      closePeek();
    },
    // Hover only means something while there is a sidebar to peek at.
    onMouseEnter: hidden ? showPeek : void 0,
    onMouseLeave: hidden ? closePeekSoon : void 0
  };
  const dockProps = {
    variant: "persistent",
    open: !hidden,
    size: width,
    // A transition would trail the pointer by a frame and the edge would
    // feel loose, so it is off while the handle is held.
    disableSizeTransition: resizing
  };
  const resizeHandleProps = {
    "data-drawer-resize-handle": "",
    ...resizing && { "data-resizing": "" },
    role: "separator",
    "aria-orientation": "vertical",
    "aria-label": "Resize sidebar",
    "aria-valuenow": width,
    "aria-valuemin": minWidth,
    "aria-valuemax": maxWidth,
    tabIndex: 0,
    onPointerDown: (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = { x: event.clientX, width, moved: false };
    },
    onPointerMove: (event) => {
      const press = drag.current;
      if (!press) return;
      const travel = event.clientX - press.x;
      if (!press.moved) {
        if (Math.abs(travel) < DRAG_THRESHOLD_PX) return;
        press.moved = true;
        setResizing(true);
      }
      setWidth(press.width + travel);
    },
    onPointerUp: endPress,
    onPointerCancel: endPress,
    onKeyDown: (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setHidden(true);
        return;
      }
      const next = {
        ArrowLeft: width - RESIZE_STEP_PX,
        ArrowRight: width + RESIZE_STEP_PX,
        Home: minWidth,
        End: maxWidth
      }[event.key];
      if (next === void 0) return;
      event.preventDefault();
      setWidth(next);
    }
  };
  const resizeTooltipProps = {
    title: RESIZE_HANDLE_HINT,
    placement: "right",
    open: hinting && !resizing && !hidden,
    onOpen: () => setHinting(true),
    onClose: () => setHinting(false)
  };
  const peekProps = {
    variant: "temporary",
    size: width,
    open: hidden && peeking,
    onClose: closePeek,
    hideBackdrop: true,
    // The modal's root covers the region under the bar and lets the
    // pointer through; the panel takes it back. Written through the
    // drawer's own paper selector, which outranks the edge and corners
    // `Drawer` draws for a docked panel.
    sx: {
      top: offsetTop,
      pointerEvents: "none",
      ...container && { position: "absolute" },
      [`& .${drawerClasses.paper}`]: {
        position: "absolute",
        pointerEvents: "auto",
        margin: `${PEEK_INSET_PX}px`,
        height: `calc(100% - ${PEEK_INSET_PX * 2}px)`,
        borderWidth: 1,
        borderRadius: `${radius.md}px`,
        boxShadow: elevation.large
      }
    },
    slotProps: {
      root: {
        ...container && { container },
        // Not something the reader committed to opening, so it neither
        // takes focus nor holds it.
        disableAutoFocus: true,
        disableEnforceFocus: true,
        disableRestoreFocus: true
      },
      paper: {
        onMouseEnter: holdPeek,
        onMouseLeave: closePeekSoon
      }
    }
  };
  return {
    hidden,
    setHidden,
    width,
    setWidth,
    toggleProps,
    dockProps,
    resizeHandleProps,
    resizeTooltipProps,
    peekProps,
    closePeek
  };
}

export { Drawer, SIDEBAR_MAX_WIDTH_PX, SIDEBAR_MIN_WIDTH_PX, SIDEBAR_PEEK_GRACE_MS, useSidebarToggle };
//# sourceMappingURL=chunk-DRBYQG62.mjs.map
//# sourceMappingURL=chunk-DRBYQG62.mjs.map