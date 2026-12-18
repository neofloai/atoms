'use strict';

Object.defineProperty(exports, '__esModule', { value: true });

var styles = require('@mui/material/styles');

// src/tokens/colors.ts
var colors = {
  grey: {
    25: "#fefefd",
    50: "#fdfdfc",
    75: "#fafaf9",
    100: "#f5f5f3",
    200: "#e5e4e1",
    500: "#aeaba4",
    700: "#43403c",
    900: "#242421",
    1e3: "#171716",
    1050: "#121211",
    1100: "#0d0d0c",
    1200: "#030303"
  },
  primary: {
    200: "#aeb3f3",
    400: "#5f6aea",
    500: "#4949dc",
    600: "#343eb3"},
  blue: {
    400: "#4c77ef",
    500: "#1f56ec",
    600: "#1c47bf"},
  red: {
    200: "#e598be",
    300: "#d8659e",
    400: "#cc337f",
    500: "#c00060",
    600: "#9c034f"},
  yellow: {
    400: "#fedb5c",
    500: "#fed234",
    600: "#ceab2c"},
  green: {
    400: "#338b68",
    500: "#016f43",
    600: "#035b38"}
};

// src/tokens/typography.ts
var fontFamilies = {
  product: {
    sans: 'var(--font-dm-sans, "DM Sans"), system-ui, -apple-system, sans-serif'}};
var fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600
};
var typography = {
  headings: {
    h1: { size: 80, leading: 80, letterSpacing: 0 },
    h2: { size: 56, leading: 64, letterSpacing: 0 },
    h3: { size: 36, leading: 48, letterSpacing: 0 },
    h4: { size: 24, leading: 32, letterSpacing: -0.01 },
    h5: { size: 20, leading: 28, letterSpacing: -0.01 },
    h6: { size: 16, leading: 24, letterSpacing: -0.01 }
  },
  body: {
    /**
     * One rung above `b1`, for text a person reads or writes at length in
     * a conversation: the chat's composer, its suggested prompts and the
     * user's own message. Comes from the Revamp UI chat frames, which set
     * this text at 14/22 with -1% tracking, the same tracking as `b1`.
     */
    b0: { size: 14, leading: 22, letterSpacing: -0.01 },
    b1: { size: 13, leading: 20, letterSpacing: -0.01 },
    b2: { size: 12, leading: 16, letterSpacing: 0 },
    caption: { size: 10, leading: 12, letterSpacing: 2e-3 }
  }
};

// src/tokens/elevation.ts
var elevation = {
  small: "0px 1px 2px 0px rgba(22, 22, 20, 0.08), 0px 2px 4px 0px rgba(22, 22, 20, 0.04)",
  medium: "0px 2px 4px 0px rgba(22, 22, 20, 0.08), 0px 4px 8px 0px rgba(22, 22, 20, 0.04)",
  large: "0px 2px 4px 0px rgba(22, 22, 20, 0.16), 0px 8px 4px 0px rgba(22, 22, 20, 0.04)"
};

// src/tokens/radius.ts
var radius = {
  sm: 8};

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

// src/theme/index.ts
var neofloTheme = styles.createTheme(neofloThemeOptions);
var theme_default = neofloTheme;

exports.default = theme_default;
exports.neofloTheme = neofloTheme;
//# sourceMappingURL=theme.js.map
//# sourceMappingURL=theme.js.map