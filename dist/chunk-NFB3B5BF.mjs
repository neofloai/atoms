import { paired } from './chunk-RXTKMZMT.mjs';
import { radius, border, surface, typography, fontWeights, text } from './chunk-DMWQFVEP.mjs';
import { Card as Card$1, CardHeader as CardHeader$1, CardContent as CardContent$1, CardActions as CardActions$1 } from '@mui/material';
export { CardMedia } from '@mui/material';
import { styled } from '@mui/material/styles';

// src/components/Card/cardRegions.ts
var CARD_PADDING_PX = 16;
var CARD_RADIUS_PX = radius.lg;
var CARD_BORDER_WIDTH_PX = 1;
var cardRegionPadding = {
  padding: CARD_PADDING_PX,
  ".MuiCardHeader-root + &, .MuiCardContent-root + &, .MuiCardActions-root + &": {
    paddingTop: 0
  }
};

// src/components/Card/Card.tsx
var StyledCard = styled(Card$1)(({ theme }) => ({
  ...paired(theme, {
    backgroundColor: surface.layers.card1,
    borderColor: border.layers.card1
  }),
  borderWidth: CARD_BORDER_WIDTH_PX,
  borderStyle: "solid",
  borderRadius: CARD_RADIUS_PX,
  boxShadow: "none",
  backgroundImage: "none"
}));
StyledCard.displayName = "Card";
var Card = StyledCard;
var titleType = typography.headings.h6;
var descriptionType = typography.body.b1;
var StyledCardHeader = styled(CardHeader$1)(({ theme }) => ({
  ...cardRegionPadding,
  "& .MuiCardHeader-title": {
    fontSize: titleType.size,
    fontWeight: fontWeights.medium,
    lineHeight: `${titleType.leading}px`,
    letterSpacing: `${titleType.letterSpacing}em`,
    ...paired(theme, { color: text.default.heading })
  },
  "& .MuiCardHeader-subheader": {
    fontSize: descriptionType.size,
    fontWeight: fontWeights.regular,
    lineHeight: `${descriptionType.leading}px`,
    letterSpacing: `${descriptionType.letterSpacing}em`,
    ...paired(theme, { color: text.default.b2 })
  }
}));
StyledCardHeader.displayName = "CardHeader";
var CardHeader = StyledCardHeader;
var StyledCardContent = styled(CardContent$1)({
  ...cardRegionPadding,
  "&:last-child": {
    paddingBottom: CARD_PADDING_PX
  }
});
StyledCardContent.displayName = "CardContent";
var CardContent = StyledCardContent;
var CardActions = styled(CardActions$1)({
  ...cardRegionPadding,
  justifyContent: "flex-end"
});
CardActions.displayName = "CardActions";

export { Card, CardActions, CardContent, CardHeader };
//# sourceMappingURL=chunk-NFB3B5BF.mjs.map
//# sourceMappingURL=chunk-NFB3B5BF.mjs.map