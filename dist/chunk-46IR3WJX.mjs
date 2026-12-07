import { paired } from './chunk-RXTKMZMT.mjs';
import { radius, border, surface, text } from './chunk-DMWQFVEP.mjs';
import * as React from 'react';
import { Slider as Slider$1, sliderClasses } from '@mui/material';
import { styled } from '@mui/material/styles';
import { jsx } from 'react/jsx-runtime';

var muiSizeMap = {
  sm: "small",
  md: "medium"
};
var StyledSlider = styled(Slider$1)(({ theme }) => ({
  /*
   * The unfilled bar. `border.default.default` rather than the
   * `surface.default.defaultPressed` that `Switch`'s off-track uses:
   * the two are the same grey in light mode, but the surface token
   * resolves to grey/900 in dark, which all but disappears against a
   * card. A switch can afford that — its thumb still marks the control
   * — but the rail is the only thing telling you how long a slider's
   * scale is, so it has to stay visible in both schemes.
   */
  [`& .${sliderClasses.rail}`]: {
    opacity: 1,
    ...paired(theme, { backgroundColor: border.default.default })
  },
  /*
   * MUI strokes the filled bar with `1px solid currentColor` so it stays
   * visible under forced colours, and the root is `content-box` — so at
   * `md` the track measures 6px against the rail's 4px, reading as a
   * slight emphasis on the filled side. (At `sm` MUI drops the border
   * outside forced-colours mode, so both are 2px.) That is MUI's own
   * rendering and is left alone; the border only gets recoloured, so it
   * tracks the same token as the fill instead of the palette's
   * `currentColor`. See DESIGNER_QUESTIONS.md #33.
   */
  [`& .${sliderClasses.track}`]: paired(theme, {
    backgroundColor: surface.primary.default,
    borderColor: surface.primary.default
  }),
  [`& .${sliderClasses.thumb}`]: paired(theme, {
    backgroundColor: surface.primary.default
  }),
  /*
   * `track="inverted"` swaps which side of the thumb carries the
   * emphasis: MUI lifts the rail to full strength and drops the track to
   * a pale tint of the same colour. It expresses that as a tint computed
   * from the palette, which the two rules above outrank — so without
   * these it would render identically to `track="normal"`. Both tokens
   * stay on the primary ladder, far enough apart to read in either
   * scheme (500 vs 200 light, 600 vs 800 dark).
   */
  [`&.${sliderClasses.trackInverted} .${sliderClasses.rail}`]: paired(theme, {
    backgroundColor: surface.primary.default
  }),
  [`&.${sliderClasses.trackInverted} .${sliderClasses.track}`]: paired(theme, {
    backgroundColor: surface.primary.defaultPressed,
    borderColor: surface.primary.defaultPressed
  }),
  /*
   * MUI's bubble is `grey[600]` with white text in both schemes, which
   * inverts badly on a dark page. The `card4OnColor` surface is the
   * design system's inverse layer and flips with the scheme, so the
   * bubble stays legible in both. Its arrow inherits the fill.
   */
  [`& .${sliderClasses.valueLabel}`]: {
    borderRadius: radius.xs,
    ...paired(theme, {
      backgroundColor: surface.layers.card4OnColor,
      color: text.default["heading on-color"]
    })
  },
  /*
   * MUI expresses the disabled state as one `color: grey[400]` on the
   * root and lets `currentColor` carry it into every slot. The rules
   * above pin explicit backgrounds, so `currentColor` no longer reaches
   * the bar or the thumb and each has to be muted on its own. Marks are
   * left alone — they still read `currentColor`, so they grey out with
   * the root for free.
   *
   * These sit last because they tie with the `trackInverted` rules above
   * on specificity, and a disabled inverted slider should read as
   * disabled: on a tie the later rule wins.
   */
  [`&.${sliderClasses.disabled} .${sliderClasses.rail}`]: paired(theme, {
    // One rung dimmer than the resting rail in both schemes, so a
    // disabled slider recedes rather than just losing its colour.
    backgroundColor: surface.disabled.default
  }),
  [`&.${sliderClasses.disabled} .${sliderClasses.track}`]: paired(theme, {
    backgroundColor: border.default.defaultHover,
    borderColor: border.default.defaultHover
  }),
  [`&.${sliderClasses.disabled} .${sliderClasses.thumb}`]: paired(theme, {
    backgroundColor: border.default.defaultHover
  })
}));
var Slider = React.forwardRef(
  ({ size = "md", ...rest }, ref) => /* @__PURE__ */ jsx(
    StyledSlider,
    {
      ref,
      ...rest,
      color: "primary",
      orientation: "horizontal",
      size: muiSizeMap[size]
    }
  )
);
Slider.displayName = "Slider";

export { Slider };
//# sourceMappingURL=chunk-46IR3WJX.mjs.map
//# sourceMappingURL=chunk-46IR3WJX.mjs.map