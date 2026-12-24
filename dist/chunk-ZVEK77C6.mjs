import { fontWeights } from './chunk-DMWQFVEP.mjs';
import { Typography as Typography$1 } from '@mui/material';
import { styled } from '@mui/material/styles';

var StyledTypography = styled(Typography$1, {
  // The public prop is `weight` rather than an internal `neofloWeight`
  // like `Tag` and `Alert` carry, because there is no wrapper component
  // here to rename it in: keeping the polymorphic root means `styled()`
  // plus a cast, so whatever the style function reads is also what the
  // consumer writes. MUI's `Typography` has no `weight` of its own, so
  // nothing collides.
  //
  // It still has to be filtered. It drives a style and is not an HTML
  // attribute, so forwarding it would put `weight="medium"` on the
  // rendered element.
  shouldForwardProp: (prop) => prop !== "weight"
})(
  ({ weight }) => weight === void 0 ? {} : { fontWeight: fontWeights[weight] }
);
StyledTypography.displayName = "Typography";
var Typography = StyledTypography;

export { Typography };
//# sourceMappingURL=chunk-ZVEK77C6.mjs.map
//# sourceMappingURL=chunk-ZVEK77C6.mjs.map