import { Slide } from './chunk-OZW4W5A3.mjs';
import { IconButton } from './chunk-57P26ON4.mjs';
import { Alert, AlertCloseIcon } from './chunk-VH2RIAFX.mjs';
import { Stack } from './chunk-XMATPOXD.mjs';
import { elevation } from './chunk-DMWQFVEP.mjs';
import * as React2 from 'react';
import { Snackbar as Snackbar$1 } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx, jsxs } from 'react/jsx-runtime';

var DEFAULT_ANCHOR_ORIGIN = {
  vertical: "top",
  horizontal: "right"
};
var DEFAULT_AUTO_HIDE_MS = 5e3;
var DEFAULT_TITLES = {
  success: "Success",
  error: "Error",
  warning: "Warning",
  info: "Heads up"
};
var MIN_WIDTH_PX = 288;
var MAX_WIDTH_PX = 440;
function slideFrom(direction) {
  function SnackbarSlide(props) {
    return /* @__PURE__ */ jsx(Slide, { ...props, direction });
  }
  SnackbarSlide.displayName = `SnackbarSlide(${direction})`;
  return SnackbarSlide;
}
var SLIDE_TRANSITIONS = {
  down: slideFrom("down"),
  left: slideFrom("left"),
  right: slideFrom("right"),
  up: slideFrom("up")
};
function transitionFor(anchorOrigin) {
  if (anchorOrigin.horizontal === "center") {
    return anchorOrigin.vertical === "top" ? SLIDE_TRANSITIONS.down : SLIDE_TRANSITIONS.up;
  }
  return anchorOrigin.horizontal === "right" ? SLIDE_TRANSITIONS.left : SLIDE_TRANSITIONS.right;
}
var StyledSnackbar = styled(Snackbar$1)({
  minWidth: MIN_WIDTH_PX,
  maxWidth: MAX_WIDTH_PX,
  "& .MuiAlert-root": {
    // The Alert is the whole visible surface, so it takes the width the
    // root was given rather than shrinking to its text inside it.
    width: "100%",
    // The shadow goes here rather than on `Alert` itself: `floating` is
    // a colour treatment, and depth is the separate job of lifting a
    // toast off whatever page content it happens to cover. `medium` is
    // the token for floating surfaces, and what Menu and Tooltip use.
    boxShadow: elevation.medium
  }
});
var Snackbar = React2.forwardRef(
  ({
    severity = "info",
    message,
    title,
    action,
    dismissible = true,
    autoHideDuration = DEFAULT_AUTO_HIDE_MS,
    anchorOrigin = DEFAULT_ANCHOR_ORIGIN,
    onClose,
    slots,
    ...rest
  }, ref) => {
    const handleAlertClose = React2.useCallback(
      (event) => {
        onClose?.(event, "dismiss");
      },
      [onClose]
    );
    const isDismissible = dismissible && onClose !== void 0;
    const resolvedTitle = title !== void 0 ? title : DEFAULT_TITLES[severity];
    const composedAction = action !== void 0 && isDismissible ? /* @__PURE__ */ jsxs(Stack, { direction: "row", spacing: 0.5, sx: { alignItems: "center" }, children: [
      action,
      /* @__PURE__ */ jsx(
        IconButton,
        {
          appearance: "text",
          variant: "secondary",
          size: "sm",
          "aria-label": "Dismiss",
          onClick: handleAlertClose,
          sx: { color: "inherit" },
          children: /* @__PURE__ */ jsx(AlertCloseIcon, {})
        }
      )
    ] }) : action;
    return /* @__PURE__ */ jsx(
      StyledSnackbar,
      {
        ref,
        anchorOrigin,
        autoHideDuration,
        onClose,
        slots: { transition: transitionFor(anchorOrigin), ...slots },
        ...rest,
        children: /* @__PURE__ */ jsx(
          Alert,
          {
            severity,
            floating: true,
            title: resolvedTitle,
            action: composedAction,
            onClose: isDismissible && action === void 0 ? handleAlertClose : void 0,
            children: message
          }
        )
      }
    );
  }
);
Snackbar.displayName = "Snackbar";
var SnackbarContext = React2.createContext(null);
var QUEUED_AUTO_HIDE_MS = 2e3;
var EMPTY_STATE = { queue: [], isClosing: false };
function resolveDuration(message, fallback, hasWaiting) {
  const own = message.autoHideDuration !== void 0 ? message.autoHideDuration : fallback;
  if (!hasWaiting || own === null) {
    return own;
  }
  return own === void 0 ? QUEUED_AUTO_HIDE_MS : Math.min(own, QUEUED_AUTO_HIDE_MS);
}
function SnackbarProvider({
  children,
  anchorOrigin,
  autoHideDuration
}) {
  const [state, setState] = React2.useState(EMPTY_STATE);
  const lastKey = React2.useRef(0);
  const notify = React2.useCallback((content) => {
    lastKey.current += 1;
    const message = {
      ...content,
      // Identity, so consecutive messages are separate mounts. Without
      // it the text swaps in place and the outgoing message's auto-hide
      // timer carries over to the one that replaced it.
      key: String(lastKey.current)
    };
    setState((prev) => ({
      queue: [...prev.queue, message],
      // Nothing is on screen when the queue is empty, so nothing can be
      // mid-exit either, and a stale `true` here would hold the arriving
      // message shut with no exit coming to clear it.
      isClosing: prev.queue.length > 0 && prev.isClosing
    }));
  }, []);
  const closeCurrent = React2.useCallback(() => {
    setState(
      (prev) => prev.queue.length > 0 ? { ...prev, isClosing: true } : prev
    );
  }, []);
  const api = React2.useMemo(() => {
    function shorthand(severity) {
      return (message, options) => {
        notify({ ...options, severity, message });
      };
    }
    return {
      notify,
      success: shorthand("success"),
      error: shorthand("error"),
      warning: shorthand("warning"),
      info: shorthand("info"),
      dismiss: closeCurrent
    };
  }, [closeCurrent, notify]);
  const handleClose = React2.useCallback(
    (_event, reason) => {
      if (reason === "clickaway") {
        return;
      }
      closeCurrent();
    },
    [closeCurrent]
  );
  const handleExited = React2.useCallback(() => {
    setState((prev) => ({ queue: prev.queue.slice(1), isClosing: false }));
  }, []);
  const current = state.queue[0];
  return /* @__PURE__ */ jsxs(SnackbarContext.Provider, { value: api, children: [
    children,
    current ? /* @__PURE__ */ jsx(
      Snackbar,
      {
        open: !state.isClosing,
        severity: current.severity,
        message: current.message,
        title: current.title,
        action: current.action,
        autoHideDuration: resolveDuration(
          current,
          autoHideDuration,
          state.queue.length > 1
        ),
        anchorOrigin,
        onClose: handleClose,
        slotProps: { transition: { onExited: handleExited } }
      },
      current.key
    ) : null
  ] });
}
SnackbarProvider.displayName = "SnackbarProvider";
function useSnackbar() {
  const api = React2.useContext(SnackbarContext);
  if (api === null) {
    throw new Error(
      "useSnackbar was called outside a SnackbarProvider. Wrap the app in <SnackbarProvider>, inside NeofloThemeProvider."
    );
  }
  return api;
}

export { Snackbar, SnackbarProvider, useSnackbar };
//# sourceMappingURL=chunk-K3FHEZCF.mjs.map
//# sourceMappingURL=chunk-K3FHEZCF.mjs.map