import { colors, elevation, fontWeights, typography, fontFamilies, radius } from './chunk-DMWQFVEP.mjs';

// src/theme/palette.ts
var lightPalette = {
  mode: "light",
  primary: {
    light: colors.primary[400],
    main: colors.primary[500],
    dark: colors.primary[600]
  },
  secondary: {
    light: colors.grey[50],
    main: colors.grey[75],
    dark: colors.grey[100]
  },
  error: {
    light: colors.red[400],
    main: colors.red[500],
    dark: colors.red[600]
  },
  warning: {
    light: colors.yellow[400],
    main: colors.yellow[500],
    dark: colors.yellow[600]
  },
  info: {
    light: colors.blue[400],
    main: colors.blue[500],
    dark: colors.blue[600]
  },
  success: {
    light: colors.green[400],
    main: colors.green[500],
    dark: colors.green[600]
  },
  background: {
    default: colors.grey[100],
    paper: colors.grey[25]
  },
  text: {
    primary: colors.grey[1100],
    secondary: colors.grey[700],
    disabled: colors.grey[500]
  },
  divider: colors.grey[200]
};
var darkPalette = {
  mode: "dark",
  primary: {
    light: colors.primary[200],
    main: colors.primary[400],
    dark: colors.primary[600]
  },
  secondary: {
    light: colors.grey[900],
    main: colors.grey[1e3],
    dark: colors.grey[1100]
  },
  error: {
    light: colors.red[200],
    main: colors.red[300],
    dark: colors.red[500]
  },
  warning: {
    light: colors.yellow[400],
    main: colors.yellow[500],
    dark: colors.yellow[600]
  },
  info: {
    light: colors.blue[400],
    main: colors.blue[500],
    dark: colors.blue[600]
  },
  success: {
    light: colors.green[400],
    main: colors.green[500],
    dark: colors.green[600]
  },
  background: {
    default: colors.grey[1200],
    paper: colors.grey[1050]
  },
  text: {
    primary: colors.grey[25],
    secondary: colors.grey[200],
    disabled: colors.grey[500]
  },
  divider: colors.grey[1e3]
};

// src/theme/shadows.ts
var neofloShadows = ["none"];
neofloShadows.push(elevation.small);
for (let i = 2; i <= 8; i++) {
  neofloShadows.push(elevation.medium);
}
for (let i = 9; i <= 24; i++) {
  neofloShadows.push(elevation.large);
}
var shadows = neofloShadows;

// src/theme/typography.ts
var neofloTypography = {
  fontFamily: fontFamilies.product.sans,
  fontWeightRegular: fontWeights.regular,
  fontWeightMedium: fontWeights.medium,
  fontWeightBold: fontWeights.semibold,
  h1: {
    fontSize: typography.headings.h1.size,
    lineHeight: `${typography.headings.h1.leading}px`,
    letterSpacing: `${typography.headings.h1.letterSpacing}em`,
    fontWeight: fontWeights.medium
  },
  h2: {
    fontSize: typography.headings.h2.size,
    lineHeight: `${typography.headings.h2.leading}px`,
    letterSpacing: `${typography.headings.h2.letterSpacing}em`,
    fontWeight: fontWeights.medium
  },
  h3: {
    fontSize: typography.headings.h3.size,
    lineHeight: `${typography.headings.h3.leading}px`,
    letterSpacing: `${typography.headings.h3.letterSpacing}em`,
    fontWeight: fontWeights.medium
  },
  h4: {
    fontSize: typography.headings.h4.size,
    lineHeight: `${typography.headings.h4.leading}px`,
    letterSpacing: `${typography.headings.h4.letterSpacing}em`,
    fontWeight: fontWeights.medium
  },
  h5: {
    fontSize: typography.headings.h5.size,
    lineHeight: `${typography.headings.h5.leading}px`,
    letterSpacing: `${typography.headings.h5.letterSpacing}em`,
    fontWeight: fontWeights.medium
  },
  h6: {
    fontSize: typography.headings.h6.size,
    lineHeight: `${typography.headings.h6.leading}px`,
    letterSpacing: `${typography.headings.h6.letterSpacing}em`,
    fontWeight: fontWeights.medium
  },
  body0: {
    fontSize: typography.body.b0.size,
    lineHeight: `${typography.body.b0.leading}px`,
    letterSpacing: `${typography.body.b0.letterSpacing}em`,
    fontWeight: fontWeights.regular
  },
  body1: {
    fontSize: typography.body.b1.size,
    lineHeight: `${typography.body.b1.leading}px`,
    letterSpacing: `${typography.body.b1.letterSpacing}em`,
    fontWeight: fontWeights.regular
  },
  body2: {
    fontSize: typography.body.b2.size,
    lineHeight: `${typography.body.b2.leading}px`,
    letterSpacing: `${typography.body.b2.letterSpacing}em`,
    fontWeight: fontWeights.regular
  },
  caption: {
    fontSize: typography.body.caption.size,
    lineHeight: `${typography.body.caption.leading}px`,
    letterSpacing: `${typography.body.caption.letterSpacing}em`,
    fontWeight: fontWeights.regular
  }
};

// src/theme/options.ts
var neofloThemeOptions = {
  cssVariables: {
    colorSchemeSelector: "data"
  },
  defaultColorScheme: "light",
  motion: {
    reducedMotion: "system"
  },
  colorSchemes: {
    light: {
      palette: lightPalette
    },
    dark: {
      palette: darkPalette
    }
  },
  typography: neofloTypography,
  components: {
    MuiTypography: {
      defaultProps: {
        // MUI maps the variants it knows to an element and anything else
        // to a `span`. `body0` is body copy like `body1`, so it gets the
        // same paragraph. MUI falls back to its own map for every other
        // variant, so this one entry is the whole override.
        variantMapping: { body0: "p" }
      }
    }
  },
  shadows,
  shape: {
    borderRadius: radius.sm
  }
};
var NEOFLO_ICON_DEFAULTS = {
  size: 24,
  weight: "regular",
  color: "currentColor",
  mirrored: false
};

export { NEOFLO_ICON_DEFAULTS, neofloThemeOptions };
//# sourceMappingURL=chunk-C7T6WEEU.mjs.map
//# sourceMappingURL=chunk-C7T6WEEU.mjs.map