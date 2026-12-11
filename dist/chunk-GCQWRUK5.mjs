import { paired } from './chunk-GMMLRHIJ.mjs';
import { border } from './chunk-DMWQFVEP.mjs';
import { Divider as Divider$1 } from '@mui/material';
import { styled } from '@mui/material/styles';

var StyledDivider = styled(Divider$1)(({ theme }) => ({
  // Covers both axes at once: MUI zeroes every border and re-adds a
  // single side (`borderBottomWidth` horizontal, `borderRightWidth`
  // vertical), so colouring all four sides colours whichever one is
  // actually drawn.
  ...paired(theme, { borderColor: border.default.default }),
  // The labelled form draws its two rules on the pseudo-elements
  // instead, and MUI writes them with the `borderTop` / `borderLeft`
  // shorthand — which re-specifies the colour, so the rule above does
  // not reach them.
  "&::before, &::after": paired(theme, {
    borderColor: border.default.default
  })
}));
StyledDivider.displayName = "Divider";
var Divider = StyledDivider;

export { Divider };
//# sourceMappingURL=chunk-GCQWRUK5.mjs.map
//# sourceMappingURL=chunk-GCQWRUK5.mjs.map