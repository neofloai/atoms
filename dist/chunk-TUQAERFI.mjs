import { Skeleton } from './chunk-PBG7R2PW.mjs';
import { FIELD_STACK_GAP_PX, FIELD_ROW_GLYPH_PX, fieldType, FIELD_ROW_INSET_PX, outlinedFieldStyles, FIELD_CAPTION_TYPE, FIELD_BOX_RADIUS, FIELD_HEIGHT_BY_SIZE, FIELD_CONTENT_HEIGHT_PX, FIELD_MULTILINE_PADDING_BLOCK_PX } from './chunk-2CD7JHGD.mjs';
import { IconButton } from './chunk-TXTYSGHC.mjs';
import { EyeSlashIcon, EyeIcon, CheckIcon, XIcon } from './chunk-GTTQ34DC.mjs';
import { paired } from './chunk-RXTKMZMT.mjs';
import { icon, text } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { TextField as TextField$1, InputAdornment } from '@mui/material';
export { InputAdornment } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsxs, jsx } from 'react/jsx-runtime';

var PasswordStack = styled("div", {
  shouldForwardProp: (prop) => prop !== "neofloFullWidth"
})(({ neofloFullWidth }) => ({
  display: neofloFullWidth ? "flex" : "inline-flex",
  flexDirection: "column",
  gap: FIELD_STACK_GAP_PX,
  verticalAlign: "top",
  width: neofloFullWidth ? "100%" : void 0
}));
function PasswordToggle({
  visible,
  onToggle,
  disabled,
  controls,
  showLabel,
  hideLabel
}) {
  return /* @__PURE__ */ jsx(InputAdornment, { position: "end", children: /* @__PURE__ */ jsx(
    IconButton,
    {
      appearance: "text",
      variant: "secondary",
      size: "sm",
      "aria-label": visible ? hideLabel : showLabel,
      "aria-controls": controls,
      disabled,
      onClick: onToggle,
      onMouseDown: (event) => event.preventDefault(),
      children: visible ? /* @__PURE__ */ jsx(EyeSlashIcon, {}) : /* @__PURE__ */ jsx(EyeIcon, {})
    }
  ) });
}
PasswordToggle.displayName = "PasswordToggle";
var List = styled("ul")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: FIELD_STACK_GAP_PX,
  margin: 0,
  padding: `${FIELD_STACK_GAP_PX}px ${FIELD_ROW_INSET_PX}px`,
  listStyle: "none",
  ...fieldType.helper,
  "& > li": {
    display: "flex",
    alignItems: "center",
    gap: FIELD_STACK_GAP_PX,
    ...paired(theme, { color: text.default.b2 })
  },
  "& > li > svg": {
    width: FIELD_ROW_GLYPH_PX,
    height: FIELD_ROW_GLYPH_PX,
    flexShrink: 0,
    ...paired(theme, { color: icon.default.b3 })
  },
  '& > li[data-met="true"]': paired(theme, { color: text.success[4] }),
  '& > li[data-met="true"] > svg': paired(theme, { color: icon.success[4] })
}));
var Announce = styled("span")({
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap"
});
function PasswordRequirements({
  requirements
}) {
  return /* @__PURE__ */ jsx(List, { "aria-live": "polite", children: requirements.map((rule, index) => /* @__PURE__ */ jsxs("li", { "data-met": rule.met, children: [
    rule.met ? /* @__PURE__ */ jsx(CheckIcon, { "aria-hidden": true }) : /* @__PURE__ */ jsx(XIcon, { "aria-hidden": true }),
    /* @__PURE__ */ jsx("span", { children: rule.label }),
    /* @__PURE__ */ jsx(Announce, { children: rule.met ? ", met" : ", not met" })
  ] }, index)) });
}
PasswordRequirements.displayName = "PasswordRequirements";
var ForgotPasswordRow = styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "flex-end",
  padding: `0 ${FIELD_ROW_INSET_PX}px`,
  ...fieldType.label,
  ...paired(theme, { color: text.default.b1 })
}));
var StyledTextField = styled(TextField$1, {
  shouldForwardProp: (prop) => prop !== "neofloStatus" && prop !== "neofloSize"
})(
  ({ theme, neofloStatus, neofloSize }) => outlinedFieldStyles(theme, { status: neofloStatus, size: neofloSize })
);
var SKELETON_FIELD_WIDTH_PX = 160;
var SKELETON_BAR_HEIGHT_PX = 16;
var FIELD_HELPER_ROW_HEIGHT_PX = FIELD_CAPTION_TYPE.leading + 2 * FIELD_STACK_GAP_PX;
var SkeletonStack = styled("div", {
  shouldForwardProp: (prop) => prop !== "neofloFullWidth"
})(({ neofloFullWidth }) => ({
  display: "inline-flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: FIELD_STACK_GAP_PX,
  verticalAlign: "top",
  width: neofloFullWidth ? "100%" : SKELETON_FIELD_WIDTH_PX,
  maxWidth: "100%"
}));
var FieldBar = styled(Skeleton)({ borderRadius: FIELD_BOX_RADIUS });
var HelperSlot = styled("div")({
  paddingBlock: (FIELD_HELPER_ROW_HEIGHT_PX - SKELETON_BAR_HEIGHT_PX) / 2
});
function fieldBoxHeight(size, multiline, rows, minRows) {
  if (!multiline) return FIELD_HEIGHT_BY_SIZE[size];
  const lines = Number(rows ?? minRows ?? 1);
  return lines * FIELD_CONTENT_HEIGHT_PX + 2 * FIELD_MULTILINE_PADDING_BLOCK_PX;
}
var TextField = React.forwardRef(
  ({
    status,
    size = "md",
    startAdornment,
    endAdornment,
    maxLength,
    label,
    value,
    defaultValue,
    onChange,
    loading = false,
    type,
    requirements,
    forgotPassword,
    visible: visibleProp,
    defaultVisible = false,
    onVisibleChange,
    showPasswordLabel = "Show password",
    hidePasswordLabel = "Hide password",
    autoComplete,
    ...rest
  }, ref) => {
    const isPassword = type === "password";
    const [uncontrolledVisible, setUncontrolledVisible] = React.useState(defaultVisible);
    const visible = visibleProp ?? uncontrolledVisible;
    const isControlled = value !== void 0;
    const [uncontrolledLength, setUncontrolledLength] = React.useState(
      () => String(defaultValue ?? "").length
    );
    const length = isControlled ? String(value ?? "").length : uncontrolledLength;
    if (loading) {
      const { helperText, fullWidth, multiline, rows: rows2, minRows, className: className2, style: style2, sx: sx2 } = rest;
      return /* @__PURE__ */ jsxs(
        SkeletonStack,
        {
          ref,
          "aria-busy": "true",
          className: className2,
          style: style2,
          sx: sx2,
          neofloFullWidth: fullWidth,
          children: [
            label && /* @__PURE__ */ jsx(
              Skeleton,
              {
                variant: "rounded",
                width: 48,
                height: SKELETON_BAR_HEIGHT_PX
              }
            ),
            /* @__PURE__ */ jsx(
              FieldBar,
              {
                variant: "rounded",
                width: "100%",
                height: fieldBoxHeight(size, multiline, rows2, minRows)
              }
            ),
            helperText && /* @__PURE__ */ jsx(HelperSlot, { children: /* @__PURE__ */ jsx(
              Skeleton,
              {
                variant: "rounded",
                width: 80,
                height: SKELETON_BAR_HEIGHT_PX
              }
            ) })
          ]
        }
      );
    }
    const toggleVisible = () => {
      if (visibleProp === void 0) setUncontrolledVisible(!visible);
      onVisibleChange?.(!visible);
    };
    const handleChange = (event) => {
      if (!isControlled) setUncontrolledLength(event.target.value.length);
      onChange?.(event);
    };
    const end = isPassword ? /* @__PURE__ */ jsxs(React.Fragment, { children: [
      endAdornment,
      /* @__PURE__ */ jsx(
        PasswordToggle,
        {
          visible,
          onToggle: toggleVisible,
          disabled: rest.disabled,
          controls: rest.id,
          showLabel: showPasswordLabel,
          hideLabel: hidePasswordLabel
        }
      )
    ] }) : endAdornment;
    const rows = isPassword && (requirements?.length || forgotPassword) ? /* @__PURE__ */ jsxs(React.Fragment, { children: [
      requirements && requirements.length > 0 && /* @__PURE__ */ jsx(PasswordRequirements, { requirements }),
      forgotPassword && /* @__PURE__ */ jsx(ForgotPasswordRow, { children: forgotPassword })
    ] }) : null;
    const { className, style, sx, ...fieldRest } = rest;
    const field = /* @__PURE__ */ jsx(
      StyledTextField,
      {
        ref,
        variant: "outlined",
        type: isPassword && visible ? "text" : type,
        autoComplete: autoComplete ?? (isPassword ? requirements ? "new-password" : "current-password" : void 0),
        error: status === "error",
        neofloStatus: status,
        neofloSize: size,
        value,
        defaultValue,
        onChange: handleChange,
        label: maxLength === void 0 || !label ? label : /* @__PURE__ */ jsxs(React.Fragment, { children: [
          label,
          /* @__PURE__ */ jsxs("span", { className: "Neoflo-TextField-counter", children: [
            length,
            "/",
            maxLength
          ] })
        ] }),
        slotProps: {
          inputLabel: { shrink: true, disableAnimation: true },
          input: { notched: false, startAdornment, endAdornment: end },
          htmlInput: maxLength === void 0 ? void 0 : { maxLength }
        },
        className: rows ? void 0 : className,
        style: rows ? void 0 : style,
        sx: rows ? void 0 : sx,
        ...fieldRest
      }
    );
    if (!rows) return field;
    return /* @__PURE__ */ jsxs(
      PasswordStack,
      {
        className,
        style,
        sx,
        neofloFullWidth: rest.fullWidth,
        children: [
          field,
          rows
        ]
      }
    );
  }
);
TextField.displayName = "TextField";

export { TextField };
//# sourceMappingURL=chunk-TUQAERFI.mjs.map
//# sourceMappingURL=chunk-TUQAERFI.mjs.map