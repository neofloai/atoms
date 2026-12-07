import { modePair } from './chunk-RXTKMZMT.mjs';
import { icon, border, surface } from './chunk-DMWQFVEP.mjs';

// src/components/_shared/selectorStyles.ts
var SELECTOR_SIZE_PX = {
  sm: 12,
  md: 16
};
var SELECTOR_BORDER_WIDTH_PX = 1;
var SELECTOR_TARGET_SIZE_PX = 32;
function selectorInsetPx(size) {
  return (SELECTOR_TARGET_SIZE_PX - SELECTOR_SIZE_PX[size]) / 2;
}
var onAccent = modePair(
  icon.default["heading on-color"],
  icon.default["heading on-color"],
  "light",
  "light"
);
var selectorTokens = {
  restingFill: surface.layers.card1,
  restingBorder: border.primary.default,
  hoverFill: surface.primary.subtle,
  hoverBorder: border.primary.defaultHover,
  accent: surface.primary.default,
  onAccent,
  disabledFill: surface.disabled.default,
  disabledBorder: border.disabled.default,
  disabledMark: icon.disabled.default
};

export { SELECTOR_BORDER_WIDTH_PX, SELECTOR_SIZE_PX, selectorInsetPx, selectorTokens };
//# sourceMappingURL=chunk-FGQAXLCL.mjs.map
//# sourceMappingURL=chunk-FGQAXLCL.mjs.map