import { Skeleton as Skeleton$1, skeletonClasses } from '@mui/material';
import { styled } from '@mui/material/styles';

// src/components/Skeleton/Skeleton.tsx
var StyledSkeleton = styled(Skeleton$1)({
  "@media (prefers-reduced-motion: reduce)": {
    // Matches MUI's own reduced-motion styles for this component: the
    // pulse stops, and the wave's sweeping overlay is both stopped and
    // removed. Both selectors carry the variant class, so they outrank
    // MUI's animation rules, which land on the bare root class.
    [`&.${skeletonClasses.pulse}`]: {
      animation: "none"
    },
    [`&.${skeletonClasses.wave}`]: {
      "&::after": {
        animation: "none",
        display: "none"
      }
    }
  }
});
StyledSkeleton.displayName = "Skeleton";
var Skeleton = StyledSkeleton;

export { Skeleton };
//# sourceMappingURL=chunk-PBG7R2PW.mjs.map
//# sourceMappingURL=chunk-PBG7R2PW.mjs.map