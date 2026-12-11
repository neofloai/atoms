import { paired } from './chunk-GMMLRHIJ.mjs';
import { typography, fontWeights, text } from './chunk-DMWQFVEP.mjs';
import { FormControlLabel } from '@mui/material';
import { styled } from '@mui/material/styles';

var SelectorFormControlLabel = styled(FormControlLabel)(
  ({ theme }) => ({
    marginLeft: 0,
    marginRight: 0,
    "& .MuiFormControlLabel-label": {
      fontFamily: theme.typography.fontFamily,
      fontSize: typography.body.b1.size,
      fontWeight: fontWeights.medium,
      lineHeight: `${typography.body.b1.leading}px`,
      ...paired(theme, { color: text.default.b1 }),
      "&.Mui-disabled": paired(theme, { color: text.disabled.default })
    }
  })
);

export { SelectorFormControlLabel };
//# sourceMappingURL=chunk-VJAYMA2X.mjs.map
//# sourceMappingURL=chunk-VJAYMA2X.mjs.map