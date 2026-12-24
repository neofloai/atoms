'use strict';

var styles = require('@mui/material/styles');
var CssBaseline = require('@mui/material/CssBaseline');
var xDatePickers = require('@mui/x-date-pickers');
var AdapterDayjs = require('@mui/x-date-pickers/AdapterDayjs');
var react = require('@phosphor-icons/react');
require('@fontsource/dm-sans/400.css');
require('@fontsource/dm-sans/500.css');
require('@fontsource/dm-sans/600.css');
require('@fontsource/dm-mono/400.css');
require('@fontsource/dm-mono/500.css');
require('@fontsource/instrument-serif/400.css');
require('@fontsource/instrument-serif/400-italic.css');
require('@fontsource/scope-one/400.css');
var jsxRuntime = require('react/jsx-runtime');
var Box = require('@mui/material/Box');
var material = require('@mui/material');
var React47 = require('react');
var Paper = require('@mui/material/Paper');
var utils = require('@mui/material/utils');
var xDataGrid = require('@mui/x-data-grid');

function _interopDefault (e) { return e && e.__esModule ? e : { default: e }; }

function _interopNamespace(e) {
  if (e && e.__esModule) return e;
  var n = Object.create(null);
  if (e) {
    Object.keys(e).forEach(function (k) {
      if (k !== 'default') {
        var d = Object.getOwnPropertyDescriptor(e, k);
        Object.defineProperty(n, k, d.get ? d : {
          enumerable: true,
          get: function () { return e[k]; }
        });
      }
    });
  }
  n.default = e;
  return Object.freeze(n);
}

var CssBaseline__default = /*#__PURE__*/_interopDefault(CssBaseline);
var Box__default = /*#__PURE__*/_interopDefault(Box);
var React47__namespace = /*#__PURE__*/_interopNamespace(React47);
var Paper__default = /*#__PURE__*/_interopDefault(Paper);

// src/theme/ThemeProvider.tsx

// src/tokens/colors.ts
var colors = {
  grey: {
    25: "#fefefd",
    50: "#fdfdfc",
    75: "#fafaf9",
    100: "#f5f5f3",
    150: "#eeeeec",
    200: "#e5e4e1",
    300: "#cccac6",
    400: "#bfbcb7",
    500: "#aeaba4",
    600: "#a3a19b",
    625: "#848280",
    650: "#6d6b68",
    700: "#43403c",
    800: "#31302e",
    900: "#242421",
    950: "#1c1c1a",
    1e3: "#171716",
    1050: "#121211",
    1075: "#0f0f0d",
    1100: "#0d0d0c",
    1200: "#030303"
  },
  primary: {
    25: "#f9f9fc",
    50: "#f3f4fb",
    75: "#e9ebfa",
    100: "#d5d8f7",
    200: "#aeb3f3",
    300: "#868fee",
    400: "#5f6aea",
    500: "#4949dc",
    600: "#343eb3",
    700: "#262f8e",
    800: "#1e2363",
    1e3: "#111322"},
  blue: {
    75: "#e7ecfa",
    100: "#d1dcf9",
    200: "#a4baf6",
    300: "#7899f2",
    400: "#4c77ef",
    500: "#1f56ec",
    600: "#1c47bf",
    700: "#183992",
    800: "#142a66",
    900: "#111c39",
    1e3: "#0f1422"},
  red: {
    25: "#fcf8f9",
    50: "#faf0f4",
    75: "#f7e4ec",
    100: "#f1cadd",
    200: "#e598be",
    300: "#d8659e",
    400: "#cc337f",
    500: "#c00060",
    600: "#9c034f",
    700: "#78053e",
    800: "#55082e",
    900: "#430925",
    1e3: "#310a1d",
    1100: "#1f0c14"
  },
  yellow: {
    75: "#fdf9e8",
    100: "#fdf4d4",
    200: "#fdecac",
    300: "#fee384",
    400: "#fedb5c",
    500: "#fed234",
    600: "#ceab2c",
    700: "#9e8324",
    800: "#6d5c1c",
    900: "#3d3414",
    1e3: "#252110",
    1100: "#19170e"
  },
  orange: {
    50: "#fdf8f2",
    75: "#fdf3e8",
    100: "#fde9d4",
    200: "#fdd5ac",
    300: "#fec184",
    400: "#fead5c",
    500: "#fe9934",
    600: "#ce7d2c",
    700: "#9e6124",
    800: "#6d451c",
    900: "#3d2914",
    1e3: "#251b10",
    1100: "#19140e"
  },
  purple: {
    75: "#f1edfc",
    100: "#e4ddfd",
    200: "#cbbdfd",
    300: "#b39efe",
    400: "#9a7efe",
    500: "#815eff",
    600: "#6a4ece",
    700: "#533e9e",
    800: "#3b2d6d",
    900: "#241d3d",
    1e3: "#191524",
    1100: "#131118"
  },
  green: {
    25: "#f8faf8",
    50: "#ebf4f0",
    75: "#cbe1d7",
    100: "#b1d2c4",
    200: "#98c4b2",
    300: "#66a88d",
    400: "#338b68",
    500: "#016f43",
    600: "#035b38",
    700: "#073e28",
    800: "#092a1d",
    900: "#0b2117",
    1e3: "#0c1712"}
};

// src/tokens/surface.ts
var surface = {
  layers: {
    page: { light: colors.grey[50], dark: colors.grey[1075] },
    card1: { light: colors.grey[75], dark: colors.grey[1e3] },
    card2: { light: colors.grey[100], dark: colors.grey[950] },
    card3: { light: colors.grey[150], dark: colors.grey[900] },
    card4OnColor: { light: colors.grey[1e3], dark: colors.grey[200] },
    card5OnColor: { light: colors.grey[900], dark: colors.grey[300] },
    card6OnColor: { light: colors.grey[800], dark: colors.grey[400] }
  },
  default: {
    default: { light: colors.grey[100], dark: colors.grey[1e3] },
    defaultHover: { light: colors.grey[200], dark: colors.grey[950] },
    defaultPressed: { light: colors.grey[300], dark: colors.grey[900] }
  },
  soft: {
    default: { light: colors.primary[25], dark: colors.primary[1e3] },
    defaultHover: { light: colors.primary[50], dark: colors.primary[1e3] },
    defaultPressed: { light: colors.primary[75], dark: colors.primary[1e3] }
  },
  primary: {
    default: { light: colors.primary[500], dark: colors.primary[600] },
    defaultHover: { light: colors.primary[400], dark: colors.primary[700] },
    defaultPressed: { light: colors.primary[200], dark: colors.primary[800] },
    subtle: { light: colors.primary[50], dark: colors.primary[800] },
    subtleHover: { light: colors.primary[75], dark: colors.primary[700] },
    subtlePressed: { light: colors.primary[100], dark: colors.primary[600] }
  },
  information: {
    default: { light: colors.blue[75], dark: colors.blue[800] },
    defaultHover: { light: colors.blue[100], dark: colors.blue[700] },
    defaultPressed: { light: colors.blue[200], dark: colors.blue[600] },
    subtle: { light: colors.blue[100], dark: colors.blue[1e3] },
    subtleHover: { light: colors.blue[200], dark: colors.blue[900] },
    subtlePressed: { light: colors.blue[300], dark: colors.blue[800] }
  },
  success: {
    default: { light: colors.green[75], dark: colors.green[900] },
    defaultHover: { light: colors.green[100], dark: colors.green[800] },
    defaultPressed: { light: colors.green[200], dark: colors.green[700] },
    subtle: { light: colors.green[25], dark: colors.green[1e3] },
    subtleHover: { light: colors.green[50], dark: colors.green[900] },
    subtlePressed: { light: colors.green[75], dark: colors.green[800] }
  },
  error: {
    default: { light: colors.red[75], dark: colors.red[900] },
    defaultHover: { light: colors.red[100], dark: colors.red[800] },
    defaultPressed: { light: colors.red[200], dark: colors.red[700] },
    subtle: { light: colors.red[25], dark: colors.red[1100] },
    subtleHover: { light: colors.red[50], dark: colors.red[1e3] },
    subtlePressed: { light: colors.red[75], dark: colors.red[900] }
  },
  warning: {
    default: { light: colors.yellow[200], dark: colors.yellow[900] },
    defaultHover: { light: colors.yellow[300], dark: colors.yellow[800] },
    defaultPressed: { light: colors.yellow[400], dark: colors.yellow[700] },
    subtle: { light: colors.yellow[75], dark: colors.yellow[1100] },
    subtleHover: { light: colors.yellow[100], dark: colors.yellow[1e3] },
    subtlePressed: { light: colors.yellow[200], dark: colors.yellow[900] }
  },
  orange: {
    default: { light: colors.orange[100], dark: colors.orange[900] },
    defaultHover: { light: colors.orange[200], dark: colors.orange[800] },
    defaultPressed: { light: colors.orange[300], dark: colors.orange[700] },
    subtle: { light: colors.orange[50], dark: colors.orange[1100] },
    subtleHover: { light: colors.orange[75], dark: colors.orange[1e3] },
    subtlePressed: { light: colors.orange[100], dark: colors.orange[900] }
  },
  purple: {
    default: { light: colors.purple[75], dark: colors.purple[900] },
    defaultHover: { light: colors.purple[100], dark: colors.purple[800] },
    defaultPressed: { light: colors.purple[200], dark: colors.purple[700] },
    subtle: { light: colors.primary[50], dark: colors.purple[1100] },
    subtleHover: { light: colors.purple[75], dark: colors.purple[1e3] },
    subtlePressed: { light: colors.purple[100], dark: colors.purple[900] }
  },
  disabled: {
    default: { light: colors.grey[200], dark: colors.grey[900] }
  }
};

// src/tokens/border.ts
var border = {
  layers: {
    page: { light: colors.grey[75], dark: colors.grey[1100] },
    card1: { light: colors.grey[150], dark: colors.grey[950] },
    card2: { light: colors.grey[200], dark: colors.grey[900] },
    card3: { light: colors.grey[200], dark: colors.grey[800] },
    card4OnColor: { light: colors.grey[800], dark: colors.grey[300] },
    card5OnColor: { light: colors.grey[700], dark: colors.grey[400] },
    card6OnColor: { light: colors.grey[600], dark: colors.grey[500] }
  },
  default: {
    default: { light: colors.grey[300], dark: colors.grey[700] },
    defaultHover: { light: colors.grey[400], dark: colors.grey[600] },
    defaultPressed: { light: colors.grey[500], dark: colors.grey[500] }
  },
  soft: {
    default: { light: colors.primary[50], dark: colors.grey[900] },
    defaultHover: { light: colors.primary[100], dark: colors.grey[900] },
    focus: { light: colors.primary[300], dark: colors.grey[900] }
  },
  primary: {
    default: { light: colors.primary[100], dark: colors.primary[800] },
    defaultHover: { light: colors.primary[200], dark: colors.primary[700] },
    focus: { light: colors.primary[300], dark: colors.primary[600] }
  },
  information: {
    default: { light: colors.blue[100], dark: colors.blue[700] },
    defaultHover: { light: colors.blue[200], dark: colors.blue[600] },
    focus: { light: colors.blue[300], dark: colors.blue[700] }
  },
  success: {
    default: { light: colors.green[100], dark: colors.green[700] },
    defaultHover: { light: colors.green[200], dark: colors.green[600] },
    focus: { light: colors.green[300], dark: colors.green[700] }
  },
  error: {
    default: { light: colors.red[100], dark: colors.red[800] },
    defaultHover: { light: colors.red[200], dark: colors.red[700] },
    focus: { light: colors.red[300], dark: colors.red[800] }
  },
  warning: {
    default: { light: colors.yellow[400], dark: colors.yellow[900] },
    defaultHover: { light: colors.yellow[500], dark: colors.yellow[800] },
    focus: { light: colors.yellow[600], dark: colors.yellow[800] }
  },
  disabled: {
    default: { light: colors.grey[300], dark: colors.grey[900] }
  }
};

// src/tokens/text.ts
var text = {
  default: {
    heading: { light: colors.grey[1200], dark: colors.grey[25] },
    b1: { light: colors.grey[800], dark: colors.grey[300] },
    b2: { light: colors.grey[650], dark: colors.grey[600] },
    b3: { light: colors.grey[625], dark: colors.grey[650] },
    subtle: { light: colors.grey[600], dark: colors.grey[600] },
    "heading on-color": { light: colors.grey[25], dark: colors.grey[1100] },
    "body on-color": { light: colors.grey[100], dark: colors.grey[900] },
    "caption on-color": { light: colors.grey[300], dark: colors.grey[700] },
    "placeholder on-color": { light: colors.grey[500], dark: colors.grey[600] }
  },
  primary: {
    1: { light: colors.primary[700], dark: colors.primary[200] },
    2: { light: colors.primary[600], dark: colors.primary[300] },
    3: { light: colors.primary[500], dark: colors.primary[400] },
    4: { light: colors.primary[400], dark: colors.primary[500] }
  },
  information: {
    1: { light: colors.blue[700], dark: colors.blue[200] },
    2: { light: colors.blue[600], dark: colors.blue[300] },
    3: { light: colors.blue[500], dark: colors.blue[400] },
    4: { light: colors.blue[400], dark: colors.blue[500] }
  },
  success: {
    1: { light: colors.green[700], dark: colors.green[100] },
    2: { light: colors.green[600], dark: colors.green[200] },
    3: { light: colors.green[500], dark: colors.green[300] },
    4: { light: colors.green[400], dark: colors.green[400] }
  },
  error: {
    1: { light: colors.red[700], dark: colors.red[100] },
    2: { light: colors.red[600], dark: colors.red[200] },
    3: { light: colors.red[500], dark: colors.red[300] },
    4: { light: colors.red[400], dark: colors.red[400] }
  },
  warning: {
    0: { light: colors.yellow[800], dark: colors.yellow[300] },
    2: { light: colors.yellow[700], dark: colors.yellow[400] },
    3: { light: colors.yellow[600], dark: colors.yellow[500] },
    4: { light: colors.yellow[500], dark: colors.yellow[600] }
  },
  orange: {
    0: { light: colors.orange[800], dark: colors.orange[100] },
    2: { light: colors.orange[700], dark: colors.orange[200] },
    3: { light: colors.orange[600], dark: colors.orange[300] },
    4: { light: colors.orange[500], dark: colors.orange[400] }
  },
  purple: {
    1: { light: colors.purple[700], dark: colors.purple[200] },
    2: { light: colors.purple[600], dark: colors.purple[300] },
    3: { light: colors.purple[500], dark: colors.purple[400] },
    4: { light: colors.purple[400], dark: colors.purple[500] }
  },
  disabled: {
    default: { light: colors.grey[500], dark: colors.grey[700] },
    "on-color": { light: colors.grey[500], dark: colors.grey[800] }
  }
};

// src/tokens/icon.ts
var icon = {
  default: {
    heading: { light: colors.grey[1200], dark: colors.grey[25] },
    b1: { light: colors.grey[800], dark: colors.grey[300] },
    b2: { light: colors.grey[650], dark: colors.grey[600] },
    b3: { light: colors.grey[625], dark: colors.grey[650] },
    subtle: { light: colors.grey[500], dark: colors.grey[700] },
    "heading on-color": { light: colors.grey[25], dark: colors.grey[1100] },
    "body on-color": { light: colors.grey[100], dark: colors.grey[900] },
    "caption on-color": { light: colors.grey[300], dark: colors.grey[700] },
    "placeholder on-color": { light: colors.grey[500], dark: colors.grey[600] }
  },
  primary: {
    1: { light: colors.primary[700], dark: colors.primary[200] },
    2: { light: colors.primary[600], dark: colors.primary[300] },
    3: { light: colors.primary[500], dark: colors.primary[400] },
    4: { light: colors.primary[400], dark: colors.primary[500] }
  },
  information: {
    1: { light: colors.blue[700], dark: colors.blue[200] },
    2: { light: colors.blue[600], dark: colors.blue[300] },
    3: { light: colors.blue[500], dark: colors.blue[400] },
    4: { light: colors.blue[400], dark: colors.blue[500] }
  },
  success: {
    1: { light: colors.green[700], dark: colors.green[100] },
    2: { light: colors.green[600], dark: colors.green[200] },
    3: { light: colors.green[500], dark: colors.green[300] },
    4: { light: colors.green[400], dark: colors.green[400] }
  },
  error: {
    1: { light: colors.red[700], dark: colors.red[100] },
    2: { light: colors.red[600], dark: colors.red[200] },
    3: { light: colors.red[500], dark: colors.red[300] },
    4: { light: colors.red[400], dark: colors.red[400] }
  },
  warning: {
    1: { light: colors.yellow[800], dark: colors.yellow[300] },
    2: { light: colors.yellow[700], dark: colors.yellow[400] },
    3: { light: colors.yellow[600], dark: colors.yellow[500] },
    4: { light: colors.yellow[500], dark: colors.yellow[500] }
  },
  orange: {
    0: { light: colors.orange[800], dark: colors.orange[100] },
    2: { light: colors.orange[700], dark: colors.orange[200] },
    3: { light: colors.orange[600], dark: colors.orange[300] },
    4: { light: colors.orange[500], dark: colors.orange[400] }
  },
  purple: {
    1: { light: colors.purple[700], dark: colors.purple[200] },
    2: { light: colors.purple[600], dark: colors.purple[300] },
    3: { light: colors.purple[500], dark: colors.purple[400] },
    4: { light: colors.purple[400], dark: colors.purple[500] }
  },
  disabled: {
    default: { light: colors.grey[500], dark: colors.grey[700] },
    "on-color": { light: colors.grey[500], dark: colors.grey[600] }
  }
};

// src/tokens/spacing.ts
var spacing = {
  component: {
    xxs: 4,
    xs: 8,
    sm: 12,
    md: 24}
};

// src/tokens/typography.ts
var fontFamilies = {
  product: {
    sans: 'var(--font-dm-sans, "DM Sans"), system-ui, -apple-system, sans-serif',
    /**
     * Self-hosted via `@fontsource` (see `src/theme/fonts.ts`), which is
     * new — this used to name Space Mono and fall through to whatever
     * monospace the machine had. Ships Regular and Medium only, so a
     * call site wanting emphasis has 500 and nothing above it.
     */
    mono: 'var(--font-dm-mono, "DM Mono"), ui-monospace, "SF Mono", Menlo, monospace'},
  marketing: {
    sans: '"Clash Grotesk", var(--font-dm-sans, "DM Sans"), system-ui, sans-serif'}
};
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
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  full: 9999
};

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

// src/theme/index.ts
var neofloTheme = styles.createTheme(neofloThemeOptions);
function NeofloThemeProvider({
  children,
  defaultMode = "system"
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs(styles.ThemeProvider, { theme: neofloTheme, defaultMode, disableTransitionOnChange: true, children: [
    /* @__PURE__ */ jsxRuntime.jsx(CssBaseline__default.default, {}),
    /* @__PURE__ */ jsxRuntime.jsx(xDatePickers.LocalizationProvider, { dateAdapter: AdapterDayjs.AdapterDayjs, children: /* @__PURE__ */ jsxRuntime.jsx(react.IconContext.Provider, { value: NEOFLO_ICON_DEFAULTS, children }) })
  ] });
}
NeofloThemeProvider.displayName = "NeofloThemeProvider";
function useColorScheme() {
  return styles.useColorScheme();
}

// src/release/version.ts
var ATOMS_VERSION = "4.11.0";

// src/tokens/paths.ts
function pathSegment(key) {
  if (/^\d+$/.test(key)) return `[${key}]`;
  if (/^[A-Za-z_$][\w$]*$/.test(key)) return `.${key}`;
  return `['${key}']`;
}
function isModeToken(node) {
  const record = node;
  return !!record && typeof record === "object" && typeof record.light === "string" && typeof record.dark === "string";
}
function walk(node, path, category, out) {
  if (isModeToken(node)) {
    out.push({ path, category, token: node });
    return;
  }
  if (!node || typeof node !== "object") return;
  for (const [key, child] of Object.entries(node)) {
    walk(child, path + pathSegment(key), category, out);
  }
}
function namedColorTokens() {
  const out = [];
  walk(surface, "surface", "surface", out);
  walk(border, "border", "border", out);
  walk(text, "text", "text", out);
  walk(icon, "icon", "icon", out);
  return out;
}

// src/components/_shared/devMarks.ts
function modePair(lightFrom, darkFrom, lightHalf = "light", darkHalf = "dark") {
  const pair = { light: lightFrom[lightHalf], dark: darkFrom[darkHalf] };
  return process.env.NODE_ENV === "development" ? rememberPair(pair, lightFrom, darkFrom, lightHalf, darkHalf) : pair;
}
function tokenMarks(styles) {
  return process.env.NODE_ENV === "development" ? devTokenMarks(styles) : {};
}
function focusRingMark(ring) {
  return process.env.NODE_ENV === "development" ? devFocusRingMark(ring) : {};
}
function atomsRegion(pattern, region) {
  return process.env.NODE_ENV === "development" ? { "data-atoms-pattern": pattern, "data-atoms-region": region } : {};
}
var names = null;
var composed = null;
function nameOf(token) {
  if (!names) {
    names = /* @__PURE__ */ new WeakMap();
    for (const entry of namedColorTokens()) names.set(entry.token, entry.path);
  }
  return names.get(token) ?? composed?.get(token);
}
function rememberPair(pair, lightFrom, darkFrom, lightHalf, darkHalf) {
  const light = nameOf(lightFrom);
  const dark = nameOf(darkFrom);
  if (light && dark) {
    composed ??= /* @__PURE__ */ new WeakMap();
    composed.set(
      pair,
      `${light}${lightHalf === "light" ? "" : "@dark"}|${dark}${darkHalf === "dark" ? "" : "@light"}`
    );
  }
  return pair;
}
var kebab = (property) => property.replace(/[A-Z]/g, (c2) => `-${c2.toLowerCase()}`);
var declaredName = (token) => `"${nameOf(token) ?? "raw"}"`;
function devTokenMarks(styles) {
  const marks = { "--atoms-v": `"${ATOMS_VERSION}"` };
  for (const [property, token] of Object.entries(styles)) {
    if (property.startsWith("--")) continue;
    marks[`--atoms-${kebab(property)}`] = declaredName(token);
  }
  return marks;
}
function devFocusRingMark(ring) {
  return { "--atoms-v": `"${ATOMS_VERSION}"`, "--atoms-focus-ring": declaredName(ring) };
}
var MARK_PATH = "M18.2629 13.5504C18.332 13.6374 18.4114 13.716 18.4993 13.7844C19.6383 14.67 21.2216 13.4748 20.6595 12.1537L17.9008 5.66977C17.548 4.84067 17.7377 3.88274 18.3804 3.24663L21.0063 0.64805C21.8795 -0.216016 23.2951 -0.216017 24.1683 0.64805L30.449 6.86349C31.2312 7.63754 31.3238 8.86125 30.6669 9.74198L27.2981 14.2586C25.6235 16.5039 26.0549 19.6597 28.2723 21.3839L31.1455 23.6182C32.1995 24.4377 32.2929 25.9845 31.3451 26.9225L27.0042 31.2182C26.0564 32.1562 24.4934 32.0637 23.6652 31.0208L13.7263 18.5037C13.6584 18.4182 13.5804 18.341 13.494 18.2739C12.375 17.4039 10.8197 18.5781 11.3719 19.8759L14.132 26.3628C14.4848 27.1919 14.2952 28.1499 13.6524 28.786L11.0594 31.352C10.1863 32.216 8.77063 32.216 7.89749 31.352L1.61603 25.1358C0.834169 24.3621 0.741252 23.139 1.39743 22.2582L4.71144 17.8102C6.38438 15.5648 5.95218 12.4103 3.73544 10.6868L0.854577 8.44698C-0.199478 7.62746 -0.292956 6.0806 0.654891 5.14261L4.99554 0.847088C5.94339 -0.0909086 7.50651 0.00160266 8.33463 1.04471L18.2629 13.5504Z";
function NeofloLogo({
  variant = "mark",
  size = 24,
  title = "Neoflo"
}) {
  const isFull = variant === "full";
  const mark = /* @__PURE__ */ jsxRuntime.jsx(
    Box__default.default,
    {
      component: "svg",
      viewBox: "0 0 32 32",
      ...isFull ? { "aria-hidden": true } : { role: "img", "aria-label": title },
      sx: {
        width: size,
        height: size,
        display: "block",
        flexShrink: 0,
        color: "inherit"
      },
      children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: MARK_PATH, fill: "currentColor" })
    }
  );
  if (!isFull) return mark;
  return /* @__PURE__ */ jsxRuntime.jsxs(
    Box__default.default,
    {
      sx: {
        display: "inline-flex",
        alignItems: "center",
        gap: `${size * 0.25}px`,
        color: "inherit"
      },
      children: [
        mark,
        /* @__PURE__ */ jsxRuntime.jsx(
          Box__default.default,
          {
            component: "span",
            sx: {
              fontFamily: fontFamilies.marketing.sans,
              fontWeight: fontWeights.medium,
              fontSize: size * 1.125,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              color: "currentColor"
            },
            children: "neoflo"
          }
        )
      ]
    }
  );
}
NeofloLogo.displayName = "NeofloLogo";
var StyledTypography = styles.styled(material.Typography, {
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
var ICON_SIZE_PX = 20;
var CLOSE_SIZE_PX = 16;
var ALERT_ICON = /* @__PURE__ */ jsxRuntime.jsx(react.WarningDiamondIcon, { weight: "fill", size: ICON_SIZE_PX });
var AlertCloseIcon = React47__namespace.forwardRef(function AlertCloseIcon2(props, ref) {
  const { ownerState, ...rest } = props;
  return /* @__PURE__ */ jsxRuntime.jsx(react.XIcon, { ref, size: CLOSE_SIZE_PX, ...rest });
});
AlertCloseIcon.displayName = "AlertCloseIcon";

// src/components/_shared/actionStyles.ts
var FOCUS_RING_WIDTH_PX = 3;
var OUTLINE_BORDER_WIDTH_PX = 1;
function bothControls(spec) {
  return { button: spec, iconButton: spec };
}
var roleTokens = {
  primary: {
    containedBg: surface.primary.default,
    containedBgHover: surface.primary.defaultHover,
    containedBgPressed: surface.primary.defaultPressed,
    containedText: text.default["heading on-color"],
    accentText: text.primary[2],
    focusRing: border.primary.focus,
    // The role where the two sets disagree most. Button's soft fills
    // sit one rung lighter than IconButton's, and its `outline` rests
    // on the darker `body` label before lightening to `caption` on
    // interaction (nodes 983:17174 resting, 983:17166 hovered).
    //
    // The September redraw then darkened Button's `outline` border one
    // rung, from `border/primary/1` to `border/primary/2` — a 1px
    // #d5d8f7 hairline was close enough to the page to read as no
    // border at all. `IconButton` still draws the lighter one.
    soft: {
      button: {
        hover: surface.primary.subtle,
        pressed: surface.primary.subtleHover,
        outlineText: text.primary[1],
        outlineBorder: border.primary.defaultHover,
        outlineBorderPressed: border.primary.defaultHover
      },
      iconButton: {
        hover: surface.primary.subtleHover,
        pressed: surface.primary.subtlePressed,
        outlineText: text.primary[2],
        // The one role IconButton already kept its own border on.
        outlineBorderPressed: border.primary.default,
        outlineBorder: border.primary.default
      }
    }
  },
  secondary: {
    containedBg: surface.default.default,
    containedBgHover: surface.default.defaultHover,
    containedBgPressed: surface.default.defaultPressed,
    containedText: text.default.b1,
    accentText: text.default.b1,
    focusRing: border.default.defaultPressed,
    // The neutral group has no separate `subtle` ladder, and its first
    // rung is already the *filled* resting fill — so the soft states
    // start one rung further in to stay distinguishable from it.
    //
    // Dark mode has to start one rung further still. `defaultHover` is
    // `grey/950`, which sits directly against the `grey/1000` that both
    // `Card` and `Dialog` use as their surface: a hovered `secondary`
    // `text` button measured `rgb(28,28,26)` on `rgb(23,23,22)` there,
    // a shade you cannot see. So hover drops onto the pressed rung in
    // dark mode only — light is untouched. The two states then coincide
    // in dark, which is the same price #44 paid on the dialog's close
    // button and for the same reason: below `grey/900` the neutral scale
    // jumps to `grey/800`. Two components now short a rung.
    soft: bothControls({
      hover: modePair(surface.default.defaultHover, surface.default.defaultPressed),
      pressed: surface.default.defaultPressed,
      outlineText: text.default.b1,
      outlineBorder: border.default.default,
      // Already the neutral border, so the pressed swap was a no-op here
      // and the two controls never differed.
      outlineBorderPressed: border.default.default
    })
  },
  success: {
    containedBg: surface.success.default,
    containedBgHover: surface.success.defaultHover,
    containedBgPressed: surface.success.defaultPressed,
    containedText: text.success[2],
    accentText: text.success[2],
    focusRing: border.success.focus,
    soft: {
      button: {
        hover: surface.success.subtleHover,
        pressed: surface.success.subtlePressed,
        outlineText: text.success[2],
        outlineBorder: border.success.default,
        outlineBorderPressed: border.success.default
      },
      iconButton: {
        hover: surface.success.subtleHover,
        pressed: surface.success.subtlePressed,
        outlineText: text.success[2],
        outlineBorder: border.success.default,
        outlineBorderPressed: border.default.default
      }
    }
  },
  error: {
    containedBg: surface.error.default,
    containedBgHover: surface.error.defaultHover,
    containedBgPressed: surface.error.defaultPressed,
    containedText: text.error[2],
    accentText: text.error[2],
    focusRing: border.error.focus,
    soft: {
      button: {
        hover: surface.error.subtleHover,
        pressed: surface.error.subtlePressed,
        outlineText: text.error[2],
        outlineBorder: border.error.default,
        outlineBorderPressed: border.error.default
      },
      iconButton: {
        hover: surface.error.subtleHover,
        pressed: surface.error.subtlePressed,
        outlineText: text.error[2],
        outlineBorder: border.error.default,
        outlineBorderPressed: border.default.default
      }
    }
  },
  warning: {
    containedBg: surface.warning.default,
    containedBgHover: surface.warning.defaultHover,
    containedBgPressed: surface.warning.defaultPressed,
    containedText: text.warning[2],
    accentText: text.warning[2],
    focusRing: border.warning.focus,
    // The second role the September redraw moved, and it moved further
    // than `primary` did: `border/warning/1` (`yellow/400`, a pale
    // butter) to `border/warning/3` (`yellow/600`). Yellow is the one
    // ramp whose light rungs carry almost no contrast against a white
    // page, so an outlined warning button had a border you could only
    // find by looking for it. `IconButton` still draws `yellow/400`.
    soft: {
      button: {
        hover: surface.warning.subtleHover,
        pressed: surface.warning.subtlePressed,
        outlineText: text.warning[2],
        outlineBorder: border.warning.focus,
        outlineBorderPressed: border.warning.focus
      },
      iconButton: {
        hover: surface.warning.subtleHover,
        pressed: surface.warning.subtlePressed,
        outlineText: text.warning[2],
        outlineBorder: border.warning.default,
        outlineBorderPressed: border.default.default
      }
    }
  }
};
function splitModes(styles) {
  const light = {};
  const dark = {};
  for (const [property, token] of Object.entries(styles)) {
    light[property] = token.light;
    dark[property] = token.dark;
  }
  return [light, dark];
}
function paired(theme, styles) {
  const [light, dark] = splitModes(styles);
  return { ...light, ...tokenMarks(styles), ...theme.applyStyles("dark", dark) };
}
function ringShadow(color, placement) {
  const offset = placement === "inset" ? "inset " : "";
  return `${offset}0 0 0 ${FOCUS_RING_WIDTH_PX}px ${color}`;
}
function focusRing(theme, token, placement = "outer") {
  return {
    boxShadow: ringShadow(token.light, placement),
    ...focusRingMark(token),
    ...theme.applyStyles("dark", {
      boxShadow: ringShadow(token.dark, placement)
    })
  };
}
function pairedFocusRing(theme, styles, ring, placement = "outer") {
  const [light, dark] = splitModes(styles);
  light.boxShadow = ringShadow(ring.light, placement);
  dark.boxShadow = ringShadow(ring.dark, placement);
  return {
    ...light,
    ...tokenMarks(styles),
    ...focusRingMark(ring),
    ...theme.applyStyles("dark", dark)
  };
}
function appearanceStyles(theme, variant, appearance, control, options = {}) {
  const role = roleTokens[variant];
  const soft = role.soft[control];
  const { ring = true } = options;
  const focused = (styles) => ring ? pairedFocusRing(theme, styles, role.focusRing) : paired(theme, styles);
  if (appearance === "contained") {
    return {
      ...paired(theme, {
        backgroundColor: role.containedBg,
        color: role.containedText
      }),
      "&:hover": paired(theme, { backgroundColor: role.containedBgHover }),
      "&:active": paired(theme, { backgroundColor: role.containedBgPressed }),
      "&.Mui-focusVisible": focused({ backgroundColor: role.containedBgHover }),
      "&.Mui-disabled": paired(theme, {
        backgroundColor: surface.disabled.default,
        color: text.disabled.default
      })
    };
  }
  if (appearance === "outline") {
    return {
      backgroundColor: "transparent",
      borderWidth: OUTLINE_BORDER_WIDTH_PX,
      borderStyle: "solid",
      ...paired(theme, {
        color: soft.outlineText,
        borderColor: soft.outlineBorder
      }),
      "&:hover": paired(theme, {
        backgroundColor: soft.hover,
        color: role.accentText
      }),
      // On `iconButton` press is still the one state that moves the
      // border off the role — see `SoftSpec.outlineBorderPressed`.
      "&:active": paired(theme, {
        backgroundColor: soft.pressed,
        color: role.accentText,
        borderColor: soft.outlineBorderPressed
      }),
      "&.Mui-focusVisible": focused({
        backgroundColor: soft.hover,
        color: role.accentText
      }),
      "&.Mui-disabled": paired(theme, {
        color: text.disabled.default,
        borderColor: border.disabled.default
      })
    };
  }
  return {
    backgroundColor: "transparent",
    ...paired(theme, { color: role.accentText }),
    "&:hover": paired(theme, { backgroundColor: soft.hover }),
    "&:active": paired(theme, { backgroundColor: soft.pressed }),
    "&.Mui-focusVisible": focused({ backgroundColor: soft.hover }),
    "&.Mui-disabled": paired(theme, { color: text.disabled.default })
  };
}
var SPLIT_DIVIDER_WIDTH_PX = 1;
function splitDividerStyles(theme, variant, appearance, height) {
  const soft = roleTokens[variant].soft.button;
  let rest = soft.outlineBorder;
  let pressed = soft.outlineBorderPressed;
  if (appearance === "contained" && variant === "primary") {
    rest = border.primary.defaultHover;
    pressed = border.primary.default;
  } else if (appearance === "contained" && variant === "secondary") {
    rest = border.default.default;
    pressed = border.default.default;
  }
  return {
    "&::before": {
      content: '""',
      position: "absolute",
      insetInlineStart: 0,
      top: "50%",
      width: SPLIT_DIVIDER_WIDTH_PX,
      height,
      transform: "translateY(-50%)",
      ...paired(theme, { backgroundColor: rest })
    },
    "&:active::before": paired(theme, { backgroundColor: pressed }),
    "&.Mui-disabled::before": paired(theme, {
      backgroundColor: border.disabled.default
    })
  };
}
function splitRingStyles(theme, variant) {
  return {
    "&:has(.Mui-focusVisible)": focusRing(theme, roleTokens[variant].focusRing)
  };
}
function socialStyles(theme) {
  return {
    borderWidth: OUTLINE_BORDER_WIDTH_PX,
    borderStyle: "solid",
    ...paired(theme, {
      backgroundColor: surface.layers.card1,
      borderColor: border.default.default,
      color: text.default.b1
    }),
    "&:hover": paired(theme, {
      backgroundColor: surface.default.defaultHover
    }),
    "&:active": paired(theme, {
      backgroundColor: surface.default.defaultPressed
    }),
    "&.Mui-focusVisible": pairedFocusRing(
      theme,
      { backgroundColor: surface.default.defaultHover },
      border.default.defaultPressed
    ),
    "&.Mui-disabled": paired(theme, {
      backgroundColor: surface.layers.card1,
      borderColor: border.layers.card2,
      color: text.disabled.default
    })
  };
}

// src/components/Alert/alertStyles.ts
var roleTokens2 = {
  error: {
    floatBg: surface.error.default,
    floatBorder: border.error.default,
    fillBg: surface.error.subtle,
    title: text.error[1],
    body: text.error[2],
    glyph: icon.error[2],
    action: text.error[2]
  },
  warning: {
    floatBg: surface.warning.default,
    floatBorder: border.warning.default,
    fillBg: surface.warning.subtle,
    title: text.warning[0],
    body: text.warning[2],
    glyph: icon.warning[2],
    action: text.warning[2]
  },
  success: {
    floatBg: surface.success.default,
    floatBorder: border.success.default,
    fillBg: surface.success.subtle,
    title: text.success[1],
    body: text.success[2],
    glyph: icon.success[3],
    action: text.success[2]
  },
  info: {
    floatBg: surface.information.default,
    floatBorder: border.information.default,
    // `surface.primary.subtle`, not `information/subtle`. The latter is
    // `blue/100` (`#d1dcf9`), several rungs louder than the near-white
    // fills the other three take, so the sheet's choice is also the one
    // that keeps all four fills at one lightness.
    fillBg: surface.primary.subtle,
    title: text.primary[1],
    body: text.primary[2],
    glyph: icon.information[2],
    action: text.information[2]
  }
};
var PADDING_PX = spacing.component.md;
var GAP_PX = spacing.component.xs;
var TITLE_GAP_PX = spacing.component.xxs;
var RADIUS_PX = spacing.component.xs;
var StyledAlert = styles.styled(material.Alert, {
  shouldForwardProp: (prop) => prop !== "neofloFloating" && prop !== "neofloHasTitle"
})(({ theme, severity, neofloFloating, neofloHasTitle }) => {
  const role = roleTokens2[severity ?? "info"];
  const surfaceTokens = {
    backgroundColor: neofloFloating ? role.floatBg : role.fillBg,
    color: role.body
  };
  if (neofloFloating) {
    surfaceTokens.borderColor = role.floatBorder;
  }
  return {
    // MUI stretches `.MuiAlert-icon`/`.MuiAlert-message`/`.MuiAlert-action`
    // to match whichever is tallest (e.g. the close button), then only
    // `.MuiAlert-message` re-centres itself inside that extra height — the
    // icon stays pinned near its own top padding, so the gap grows with
    // however much taller the action makes the row. `flex-start` keeps
    // every child at its own natural height, which is also the sheet's
    // `items-start`.
    alignItems: "flex-start",
    padding: PADDING_PX,
    ...paired(theme, surfaceTokens),
    ...neofloFloating ? { borderWidth: 1, borderStyle: "solid", borderRadius: RADIUS_PX } : (
      // The flat style is drawn full-bleed and square: it belongs to the
      // region it sits at the top of, not to itself.
      { borderRadius: 0 }
    ),
    "& .MuiAlert-icon": {
      // MUI's own 7px vertical padding is tuned for its 22px Material
      // glyph. The sheet's 20px box against the title's 20px line-height
      // needs none: both start at the same edge and align exactly.
      padding: 0,
      marginRight: GAP_PX,
      ...paired(theme, { color: role.glyph })
    },
    "& .MuiAlert-message": {
      padding: 0,
      // Lets the text column shrink so a long message wraps instead of
      // pushing the action out of the box.
      minWidth: 0,
      ...neofloHasTitle ? {
        fontSize: typography.body.caption.size,
        lineHeight: `${typography.body.caption.leading}px`,
        letterSpacing: `${typography.body.caption.letterSpacing}em`
      } : (
        // The sheet only draws the titled composition, where the message
        // is the 10px second line under a 13px first one. With no title
        // that line is the whole alert, and 10px alone reads as a
        // caption that lost its heading — so it takes the title's own
        // slot instead. An extrapolation, not a transcription:
        // DESIGNER_QUESTIONS.md #52 asks for the case to be drawn.
        {
          fontSize: typography.body.b1.size,
          lineHeight: `${typography.body.b1.leading}px`,
          letterSpacing: `${typography.body.b1.letterSpacing}em`
        }
      )
    },
    "& .MuiAlertTitle-root": {
      margin: `0 0 ${TITLE_GAP_PX}px`,
      fontSize: typography.body.b1.size,
      lineHeight: `${typography.body.b1.leading}px`,
      letterSpacing: `${typography.body.b1.letterSpacing}em`,
      // Regular, not MUI's 500. The sheet separates the two lines by size
      // and colour and leaves both at the same weight.
      fontWeight: fontWeights.regular,
      ...paired(theme, { color: role.title })
    },
    "& .MuiAlert-action": {
      padding: 0,
      margin: 0,
      marginLeft: "auto",
      paddingLeft: PADDING_PX,
      gap: GAP_PX,
      alignItems: "center",
      ...paired(theme, { color: role.action })
    }
  };
});
var defaultIconMapping = {
  error: ALERT_ICON,
  warning: ALERT_ICON,
  success: ALERT_ICON,
  info: ALERT_ICON
};
var Alert = React47__namespace.forwardRef(
  ({
    severity = "info",
    floating = false,
    title,
    icon: icon2,
    iconMapping,
    slots,
    children,
    ...rest
  }, ref) => /* @__PURE__ */ jsxRuntime.jsxs(
    StyledAlert,
    {
      ref,
      severity,
      neofloFloating: floating,
      neofloHasTitle: title !== void 0 && title !== null,
      icon: icon2,
      iconMapping: { ...defaultIconMapping, ...iconMapping },
      slots: { closeIcon: AlertCloseIcon, ...slots },
      ...rest,
      children: [
        title ? /* @__PURE__ */ jsxRuntime.jsx(material.AlertTitle, { children: title }) : null,
        children
      ]
    }
  )
);
Alert.displayName = "Alert";
var sizeStyles = {
  lg: {
    width: 44,
    height: 44,
    padding: 0
  },
  md: {
    width: 36,
    height: 36,
    padding: 0
  },
  sm: {
    width: 32,
    height: 32,
    padding: 0
  }
};
var iconSizeStyles = {
  lg: { width: 24, height: 24 },
  md: { width: 24, height: 24 },
  sm: { width: 16, height: 16 }
};
var StyledIconButton = styles.styled(material.IconButton, {
  shouldForwardProp: (prop) => prop !== "neofloVariant" && prop !== "neofloAppearance" && prop !== "neofloSize"
})(
  ({ theme, neofloVariant, neofloAppearance, neofloSize }) => ({
    // 8px (`Scale/200`), matching Button. Its own component set moved
    // off the circle in the same 11 August update (node 983:17629),
    // so this is not just inherited from Button's shape.
    borderRadius: radius.sm,
    ...sizeStyles[neofloSize],
    // Direct-child selector only -- the loading spinner's `<svg>` is
    // nested several levels deep and must keep its own default size.
    "& > svg": iconSizeStyles[neofloSize],
    ...appearanceStyles(theme, neofloVariant, neofloAppearance, "iconButton"),
    // MUI hides the glyph behind the spinner via `color: transparent`
    // on this class, but it loses to the `&.Mui-disabled` colour above
    // (loading also sets `disabled`) since both rules tie on
    // specificity and this one is declared first. Re-declaring it last
    // restores the intended precedence.
    "&.MuiIconButton-loading": { color: "transparent" }
  })
);
var IconButton = React47__namespace.forwardRef(
  ({ variant = "primary", appearance = "contained", size = "md", ...rest }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
    StyledIconButton,
    {
      ref,
      neofloVariant: variant,
      neofloAppearance: appearance,
      neofloSize: size,
      ...rest
    }
  )
);
IconButton.displayName = "IconButton";
var DEFAULT_ANCHOR_ORIGIN = {
  vertical: "top",
  horizontal: "right"
};
var DEFAULT_AUTO_HIDE_MS = 5e3;
var DEFAULT_TITLES = {
  success: "Success",
  error: "Error",
  warning: "Warning",
  info: "Heads up"
};
var MIN_WIDTH_PX = 288;
var MAX_WIDTH_PX = 440;
function slideFrom(direction) {
  function SnackbarSlide(props) {
    return /* @__PURE__ */ jsxRuntime.jsx(material.Slide, { ...props, direction });
  }
  SnackbarSlide.displayName = `SnackbarSlide(${direction})`;
  return SnackbarSlide;
}
var SLIDE_TRANSITIONS = {
  down: slideFrom("down"),
  left: slideFrom("left"),
  right: slideFrom("right"),
  up: slideFrom("up")
};
function transitionFor(anchorOrigin) {
  if (anchorOrigin.horizontal === "center") {
    return anchorOrigin.vertical === "top" ? SLIDE_TRANSITIONS.down : SLIDE_TRANSITIONS.up;
  }
  return anchorOrigin.horizontal === "right" ? SLIDE_TRANSITIONS.left : SLIDE_TRANSITIONS.right;
}
var StyledSnackbar = styles.styled(material.Snackbar)({
  minWidth: MIN_WIDTH_PX,
  maxWidth: MAX_WIDTH_PX,
  "& .MuiAlert-root": {
    // The Alert is the whole visible surface, so it takes the width the
    // root was given rather than shrinking to its text inside it.
    width: "100%",
    // The shadow goes here rather than on `Alert` itself: `floating` is
    // a colour treatment, and depth is the separate job of lifting a
    // toast off whatever page content it happens to cover. `medium` is
    // the token for floating surfaces, and what Menu and Tooltip use.
    boxShadow: elevation.medium
  }
});
var Snackbar = React47__namespace.forwardRef(
  ({
    severity = "info",
    message,
    title,
    action,
    dismissible = true,
    autoHideDuration = DEFAULT_AUTO_HIDE_MS,
    anchorOrigin = DEFAULT_ANCHOR_ORIGIN,
    onClose,
    slots,
    ...rest
  }, ref) => {
    const handleAlertClose = React47__namespace.useCallback(
      (event) => {
        onClose?.(event, "dismiss");
      },
      [onClose]
    );
    const isDismissible = dismissible && onClose !== void 0;
    const resolvedTitle = title !== void 0 ? title : DEFAULT_TITLES[severity];
    const composedAction = action !== void 0 && isDismissible ? /* @__PURE__ */ jsxRuntime.jsxs(material.Stack, { direction: "row", spacing: 0.5, sx: { alignItems: "center" }, children: [
      action,
      /* @__PURE__ */ jsxRuntime.jsx(
        IconButton,
        {
          appearance: "text",
          variant: "secondary",
          size: "sm",
          "aria-label": "Dismiss",
          onClick: handleAlertClose,
          sx: { color: "inherit" },
          children: /* @__PURE__ */ jsxRuntime.jsx(AlertCloseIcon, {})
        }
      )
    ] }) : action;
    return /* @__PURE__ */ jsxRuntime.jsx(
      StyledSnackbar,
      {
        ref,
        anchorOrigin,
        autoHideDuration,
        onClose,
        slots: { transition: transitionFor(anchorOrigin), ...slots },
        ...rest,
        children: /* @__PURE__ */ jsxRuntime.jsx(
          Alert,
          {
            severity,
            floating: true,
            title: resolvedTitle,
            action: composedAction,
            onClose: isDismissible && action === void 0 ? handleAlertClose : void 0,
            children: message
          }
        )
      }
    );
  }
);
Snackbar.displayName = "Snackbar";
var SnackbarContext = React47__namespace.createContext(null);
var QUEUED_AUTO_HIDE_MS = 2e3;
var EMPTY_STATE = { queue: [], isClosing: false };
function resolveDuration(message, fallback, hasWaiting) {
  const own = message.autoHideDuration !== void 0 ? message.autoHideDuration : fallback;
  if (!hasWaiting || own === null) {
    return own;
  }
  return own === void 0 ? QUEUED_AUTO_HIDE_MS : Math.min(own, QUEUED_AUTO_HIDE_MS);
}
function SnackbarProvider({
  children,
  anchorOrigin,
  autoHideDuration
}) {
  const [state, setState] = React47__namespace.useState(EMPTY_STATE);
  const lastKey = React47__namespace.useRef(0);
  const notify = React47__namespace.useCallback((content) => {
    lastKey.current += 1;
    const message = {
      ...content,
      // Identity, so consecutive messages are separate mounts. Without
      // it the text swaps in place and the outgoing message's auto-hide
      // timer carries over to the one that replaced it.
      key: String(lastKey.current)
    };
    setState((prev) => ({
      queue: [...prev.queue, message],
      // Nothing is on screen when the queue is empty, so nothing can be
      // mid-exit either, and a stale `true` here would hold the arriving
      // message shut with no exit coming to clear it.
      isClosing: prev.queue.length > 0 && prev.isClosing
    }));
  }, []);
  const closeCurrent = React47__namespace.useCallback(() => {
    setState(
      (prev) => prev.queue.length > 0 ? { ...prev, isClosing: true } : prev
    );
  }, []);
  const api = React47__namespace.useMemo(() => {
    function shorthand(severity) {
      return (message, options) => {
        notify({ ...options, severity, message });
      };
    }
    return {
      notify,
      success: shorthand("success"),
      error: shorthand("error"),
      warning: shorthand("warning"),
      info: shorthand("info"),
      dismiss: closeCurrent
    };
  }, [closeCurrent, notify]);
  const handleClose = React47__namespace.useCallback(
    (_event, reason) => {
      if (reason === "clickaway") {
        return;
      }
      closeCurrent();
    },
    [closeCurrent]
  );
  const handleExited = React47__namespace.useCallback(() => {
    setState((prev) => ({ queue: prev.queue.slice(1), isClosing: false }));
  }, []);
  const current = state.queue[0];
  return /* @__PURE__ */ jsxRuntime.jsxs(SnackbarContext.Provider, { value: api, children: [
    children,
    current ? /* @__PURE__ */ jsxRuntime.jsx(
      Snackbar,
      {
        open: !state.isClosing,
        severity: current.severity,
        message: current.message,
        title: current.title,
        action: current.action,
        autoHideDuration: resolveDuration(
          current,
          autoHideDuration,
          state.queue.length > 1
        ),
        anchorOrigin,
        onClose: handleClose,
        slotProps: { transition: { onExited: handleExited } }
      },
      current.key
    ) : null
  ] });
}
SnackbarProvider.displayName = "SnackbarProvider";
function useSnackbar() {
  const api = React47__namespace.useContext(SnackbarContext);
  if (api === null) {
    throw new Error(
      "useSnackbar was called outside a SnackbarProvider. Wrap the app in <SnackbarProvider>, inside NeofloThemeProvider."
    );
  }
  return api;
}
var muiVariantMap = {
  round: "circular",
  mid: "rounded",
  sharp: "square"
};
var cornerRadius = {
  round: "50%",
  mid: radius.xs,
  sharp: 0
};
var HAIRLINE_PX = 0.5;
var sizeStyles2 = {
  lg: {
    box: 44,
    type: typography.headings.h6,
    glyph: 24,
    dot: 8,
    ring: 1,
    dotInset: { round: 1.5, cornered: -0.5 }
  },
  md: {
    box: 36,
    type: { ...typography.body.b1, size: 14 },
    glyph: 16,
    dot: 8,
    ring: 1,
    dotInset: { round: -0.5, cornered: -0.5 }
  },
  sm: {
    box: 24,
    type: typography.body.caption,
    glyph: 16,
    dot: 6,
    ring: 0.5,
    dotInset: { round: -0.25, cornered: -0.25 }
  },
  xs: {
    box: 20,
    type: typography.body.caption,
    glyph: 14,
    dot: 4,
    ring: 0.5,
    dotInset: { round: 0.75, cornered: -0.25 }
  }
};
var colorTokens = {
  primary: {
    bg: modePair(surface.primary.subtlePressed, surface.primary.subtle),
    line: modePair(border.primary.focus, surface.primary.subtleHover),
    ink: text.primary[1]
  },
  purple: {
    bg: surface.purple.defaultHover,
    line: surface.purple.defaultPressed,
    ink: text.purple[1]
  },
  information: {
    bg: modePair(surface.information.subtle, surface.information.default),
    line: border.information.focus,
    ink: text.primary[1]
  },
  success: {
    bg: surface.success.defaultHover,
    line: border.success.focus,
    ink: text.success[1]
  },
  warning: {
    bg: modePair(surface.warning.default, surface.warning.defaultHover),
    line: modePair(surface.warning.defaultHover, surface.warning.defaultPressed),
    ink: text.warning[0]
  },
  orange: {
    bg: surface.orange.defaultHover,
    line: surface.orange.defaultPressed,
    ink: text.orange[0]
  },
  error: {
    bg: surface.error.defaultHover,
    line: modePair(border.error.focus, surface.error.defaultPressed),
    ink: text.error[1]
  },
  secondary: {
    bg: surface.default.defaultHover,
    line: border.default.default,
    ink: text.default.b3
  }
};
var badgeColorTokens = {
  success: icon.success[4],
  error: icon.error[4],
  warning: icon.warning[4],
  neutral: icon.default.subtle
};
var StyledAvatar = styles.styled(material.Avatar, {
  shouldForwardProp: (prop) => prop !== "neofloSize" && prop !== "neofloShape" && prop !== "neofloColor"
})(({ theme, neofloSize, neofloShape, neofloColor }) => {
  const size = sizeStyles2[neofloSize];
  const role = colorTokens[neofloColor];
  return {
    boxSizing: "border-box",
    width: size.box,
    height: size.box,
    borderRadius: cornerRadius[neofloShape],
    border: `${HAIRLINE_PX}px solid`,
    fontFamily: theme.typography.fontFamily,
    fontSize: size.type.size,
    fontWeight: fontWeights.medium,
    lineHeight: `${size.type.leading}px`,
    letterSpacing: `${size.type.letterSpacing}em`,
    // A photo sits inside a neutral hairline and nothing else.
    ...paired(theme, { borderColor: border.default.default }),
    "& svg": { width: size.glyph, height: size.glyph },
    // MUI marks the avatar `colorDefault` whenever no image is showing —
    // initials, an icon, or a photo that failed to load — so the role
    // colours land exactly when there is no picture to cover them.
    [`&.${material.avatarClasses.colorDefault}`]: paired(theme, {
      backgroundColor: role.bg,
      borderColor: role.line,
      color: role.ink
    })
  };
});
var StyledBadge = styles.styled(material.Badge, {
  shouldForwardProp: (prop) => prop !== "neofloSize" && prop !== "neofloShape" && prop !== "neofloBadgeColor"
})(({ theme, neofloSize, neofloShape, neofloBadgeColor }) => {
  const size = sizeStyles2[neofloSize];
  const inset = neofloShape === "round" ? size.dotInset.round : size.dotInset.cornered;
  return {
    [`& .${material.badgeClasses.badge}`]: {
      boxSizing: "border-box",
      minWidth: size.dot,
      width: size.dot,
      height: size.dot,
      padding: 0,
      bottom: inset,
      right: inset,
      transform: "none",
      borderRadius: "50%",
      border: `${size.ring}px solid`,
      ...paired(theme, {
        backgroundColor: badgeColorTokens[neofloBadgeColor],
        borderColor: border.layers.page
      })
    }
  };
});
var Avatar = React47__namespace.forwardRef(
  ({
    size = "md",
    shape = "round",
    color = "primary",
    badge = false,
    badgeColor = "success",
    ...rest
  }, ref) => {
    const avatar = /* @__PURE__ */ jsxRuntime.jsx(
      StyledAvatar,
      {
        ref,
        variant: muiVariantMap[shape],
        neofloSize: size,
        neofloShape: shape,
        neofloColor: color,
        ...rest
      }
    );
    if (!badge) return avatar;
    return /* @__PURE__ */ jsxRuntime.jsx(
      StyledBadge,
      {
        overlap: shape === "round" ? "circular" : "rectangular",
        variant: "dot",
        anchorOrigin: { vertical: "bottom", horizontal: "right" },
        neofloSize: size,
        neofloShape: shape,
        neofloBadgeColor: badgeColor,
        children: avatar
      }
    );
  }
);
Avatar.displayName = "Avatar";
var muiColorMap = {
  primary: "primary",
  secondary: "secondary",
  success: "success",
  error: "error",
  warning: "warning",
  information: "info"
};
var roleTokens3 = {
  primary: {
    fill: surface.primary.default,
    ink: text.default["heading on-color"],
    mark: icon.primary[3]
  },
  secondary: {
    fill: surface.default.default,
    ink: text.default.b1,
    mark: icon.default.b1
  },
  success: {
    fill: surface.success.default,
    ink: text.success[2],
    mark: icon.success[3]
  },
  error: {
    fill: surface.error.default,
    ink: text.error[2],
    mark: icon.error[3]
  },
  warning: {
    fill: surface.warning.default,
    ink: text.warning[2],
    mark: icon.warning[3]
  },
  information: {
    fill: surface.information.default,
    ink: text.information[2],
    mark: icon.information[3]
  }
};
var COUNT_SIZE_PX = 20;
var DOT_SIZE_PX = 8;
var StyledBadge2 = styles.styled(material.Badge, {
  shouldForwardProp: (prop) => prop !== "neofloColor"
})(({ theme, neofloColor }) => {
  const role = roleTokens3[neofloColor];
  return {
    // Only the badge itself is restyled. The root stays MUI's
    // `inline-flex` wrapper, and the badge keeps MUI's absolute
    // positioning, its `--Badge-inset` / `--Badge-translate` variables
    // (written as inline styles from `anchorOrigin` + `overlap`), its
    // `zIndex: 1`, and its scale-out transition for `invisible`.
    [`& .${material.badgeClasses.badge}`]: {
      height: COUNT_SIZE_PX,
      minWidth: COUNT_SIZE_PX,
      // MUI pads `0 6px`; 6 is not on the spacing ladder, and at 4 a
      // two-digit count still clears `minWidth`.
      padding: `0 ${spacing.component.xxs}px`,
      borderRadius: radius.full,
      fontFamily: fontFamilies.product.sans,
      fontSize: typography.body.b2.size,
      fontWeight: fontWeights.medium,
      letterSpacing: `${typography.body.b2.letterSpacing}em`,
      ...paired(theme, { backgroundColor: role.fill, color: role.ink })
    },
    // Same (0,2,0) weight as the rule above, so this would win on order
    // alone; the extra class makes it (0,3,0) and independent of the
    // order Emotion happens to emit them in.
    [`& .${material.badgeClasses.badge}.${material.badgeClasses.dot}`]: {
      height: DOT_SIZE_PX,
      minWidth: DOT_SIZE_PX,
      padding: 0,
      ...paired(theme, { backgroundColor: role.mark })
    }
  };
});
var Badge = React47__namespace.forwardRef(
  ({ color = "primary", ...rest }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
    StyledBadge2,
    {
      ref,
      color: muiColorMap[color],
      neofloColor: color,
      ...rest
    }
  )
);
Badge.displayName = "Badge";
var StyledDivider = styles.styled(material.Divider)(({ theme }) => ({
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
function GoogleLogoColorIcon({
  size = 24,
  ...rest
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "-1.6667 -1.6667 20 20",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...rest,
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M16.5046 6.70125H15.8333V6.66667H8.33333V10H13.0429C12.3558 11.9404 10.5096 13.3333 8.33333 13.3333C5.57208 13.3333 3.33333 11.0946 3.33333 8.33333C3.33333 5.57208 5.57208 3.33333 8.33333 3.33333C9.60792 3.33333 10.7675 3.81417 11.6504 4.59958L14.0075 2.2425C12.5192 0.855417 10.5283 0 8.33333 0C3.73125 0 0 3.73125 0 8.33333C0 12.9354 3.73125 16.6667 8.33333 16.6667C12.9354 16.6667 16.6667 12.9354 16.6667 8.33333C16.6667 7.77458 16.6092 7.22917 16.5046 6.70125Z",
            fill: "#FFC107"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M0.961914 4.45458L3.69983 6.4625C4.44066 4.62833 6.23483 3.33333 8.33441 3.33333C9.609 3.33333 10.7686 3.81417 11.6515 4.59958L14.0086 2.2425C12.5202 0.855417 10.5294 0 8.33441 0C5.13358 0 2.35775 1.80708 0.961914 4.45458Z",
            fill: "#FF3D00"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M8.33184 16.6671C10.4843 16.6671 12.4402 15.8433 13.9189 14.5037L11.3398 12.3212C10.5031 12.955 9.46309 13.3337 8.33184 13.3337C6.16434 13.3337 4.32392 11.9516 3.63059 10.0229L0.913086 12.1166C2.29225 14.8154 5.09309 16.6671 8.33184 16.6671Z",
            fill: "#4CAF50"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M16.5062 6.70115H15.835V6.66656H8.33496V9.9999H13.0445C12.7145 10.932 12.115 11.7357 11.3416 12.3211L11.3429 12.3203L13.922 14.5028C13.7395 14.6686 16.6683 12.4999 16.6683 8.33323C16.6683 7.77448 16.6108 7.22906 16.5062 6.70115Z",
            fill: "#1976D2"
          }
        )
      ]
    }
  );
}
GoogleLogoColorIcon.displayName = "GoogleLogoColorIcon";
var PANEL_FILL = modePair(surface.layers.page, surface.layers.card2);
var Menu = styles.styled(material.Menu)(({ theme }) => ({
  [`& .${material.menuClasses.paper}`]: {
    borderRadius: radius.sm,
    padding: spacing.component.xxs,
    borderWidth: 1,
    borderStyle: "solid",
    boxShadow: elevation.medium,
    // MUI tints elevated `Paper` in dark mode with an overlay
    // gradient keyed off the elevation. Our surface token already
    // carries its own dark value, so the overlay would double-tint it.
    backgroundImage: "none",
    ...paired(theme, {
      backgroundColor: PANEL_FILL,
      borderColor: border.layers.card2
    })
  },
  // The inset lives on the panel, so MUI's `8px 0` on the list goes.
  // The 4px between rows is a flex gap rather than a margin on each
  // item, so it cannot double up against a divider's own margin.
  [`& .${material.menuClasses.list}`]: {
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: spacing.component.xxs
  },
  // A standalone `Divider` between groups is MUI's own component, so it
  // paints from `palette.divider`. In dark mode that token is *darker*
  // than the panel it sits on (`grey/1000` on `grey/950`), so the rule
  // reads as a smudge rather than a line. The panel's own border token
  // is the right hairline here, and it makes a standalone `Divider`
  // agree with `<MenuItem divider />`, which is styled to match.
  //
  // MUI gives a divider after an item 8px above and below; with the
  // list's 4px gap on either side that would be 12. 4 + 4 is the 8 the
  // flyout draws.
  [`& .${material.menuClasses.list} .${material.dividerClasses.root}`]: {
    marginBlock: spacing.component.xxs,
    ...paired(theme, { borderColor: border.layers.card2 })
  },
  // The section label — "Workspaces" over the switcher's rows. Its type
  // is `ListSubheader`'s own; what changes inside a panel is where it
  // sits. 12px from the panel's edge (4 of inset + 8 here) lines it up
  // with the item labels' 8px gutter, where a list's rows sit 16 in, and
  // the 8px under it plus the list gap is the sheet's 12 between the
  // label and the first row.
  //
  // Through the list's class as well as the label's, so this outranks
  // the component's own `gutters` padding rather than tying with it.
  // Filled with the panel, so a long list scrolls *under* a sticky label
  // rather than through it.
  [`& .${material.menuClasses.list} .${material.listSubheaderClasses.root}`]: {
    padding: `${spacing.component.xxs}px ${spacing.component.xs}px ${spacing.component.xs}px`,
    ...paired(theme, { backgroundColor: PANEL_FILL })
  }
}));
Menu.displayName = "Menu";
var muiVariantMap2 = {
  contained: "contained",
  outline: "outlined",
  // `social` carries a border, so it takes the outlined variant's box
  // even though it also paints a fill.
  social: "outlined",
  text: "text"
};
var muiSizeMap = {
  sm: "small",
  md: "medium",
  lg: "large",
  // MUI stops at `large`; the geometry is all ours either way.
  xl: "large"
};
var INLINE_INSET_LG_PX = 16;
var sizeMetrics = {
  // The page-level size: the 48px button that sits beside a page title.
  // It began life as a gradient `prominent` appearance (Revamp UI sheet,
  // node 1367:48486); the gradient was dropped and the geometry kept, so
  // it is now just the top rung — 12 + 24 + 12 on the h6 leading, the
  // same arithmetic as the rest — and takes every role and appearance.
  xl: {
    height: 48,
    inline: spacing.component.sm,
    icon: 20,
    label: typography.headings.h6
  },
  lg: {
    height: 40,
    inline: INLINE_INSET_LG_PX,
    icon: 20,
    label: typography.headings.h6
  },
  md: {
    height: 32,
    inline: spacing.component.sm,
    icon: 16,
    label: typography.body.b1
  },
  sm: {
    height: 28,
    inline: spacing.component.xs,
    icon: 16,
    label: typography.body.b1
  }
};
function blockPaddingFor(size) {
  const { height, label } = sizeMetrics[size];
  return (height - label.leading) / 2;
}
var TEXT_PADDING_INLINE_PX = spacing.component.xs;
function isBordered(appearance) {
  return appearance === "outline" || appearance === "social";
}
function paddingFor(size, appearance) {
  const inset = isBordered(appearance) ? OUTLINE_BORDER_WIDTH_PX : 0;
  const inline = appearance === "text" ? TEXT_PADDING_INLINE_PX : sizeMetrics[size].inline;
  return {
    paddingBlock: blockPaddingFor(size) - inset,
    paddingInline: inline - inset
  };
}
var SOCIAL_ICON_PX = 16;
function iconPxFor(size, appearance) {
  if (appearance === "social") return SOCIAL_ICON_PX;
  return sizeMetrics[size].icon;
}
function metricsFor(size, appearance) {
  const { height, label } = sizeMetrics[size];
  const icon2 = iconPxFor(size, appearance);
  return {
    minHeight: height,
    label,
    icon: { width: icon2, height: icon2 }
  };
}
function splitGeometry(size, appearance, half) {
  const inline = appearance === "text" ? TEXT_PADDING_INLINE_PX : sizeMetrics[size].inline;
  const inset = isBordered(appearance) ? OUTLINE_BORDER_WIDTH_PX : 0;
  if (half === "start") {
    return {
      box: {
        borderStartEndRadius: 0,
        borderEndEndRadius: 0,
        paddingInlineEnd: inline
      },
      borders: inset ? { borderInlineEndWidth: 0 } : {}
    };
  }
  return {
    box: {
      borderStartStartRadius: 0,
      borderEndStartRadius: 0,
      minWidth: 0,
      flexShrink: 0,
      paddingInlineStart: inline,
      paddingInlineEnd: inline - inset
    },
    borders: inset ? { borderInlineStartWidth: 0 } : {}
  };
}
var StyledButton = styles.styled(material.Button, {
  shouldForwardProp: (prop) => prop !== "neofloVariant" && prop !== "neofloAppearance" && prop !== "neofloSize" && prop !== "neofloSplit"
})(({
  theme,
  neofloVariant,
  neofloAppearance,
  neofloSize,
  neofloSplit
}) => {
  const { minHeight, label, icon: icon2 } = metricsFor(neofloSize, neofloAppearance);
  const split = neofloSplit && splitGeometry(neofloSize, neofloAppearance, neofloSplit);
  const colours = appearanceFor(
    theme,
    neofloVariant,
    neofloAppearance,
    neofloSplit !== void 0
  );
  return {
    // 4px (`Scale/100`). The 11 August update took both action controls
    // off the stadium radius this shipped with (DESIGNER_QUESTIONS.md
    // #19); this tightens it one more rung, to the radius `Tag` draws.
    // `IconButton` and `ToggleButton` still sit at 8px, so a square icon
    // button beside a button no longer matches — see #57.
    borderRadius: radius.xs,
    fontFamily: fontFamilies.product.sans,
    fontSize: label.size,
    fontWeight: fontWeights.medium,
    lineHeight: `${label.leading}px`,
    letterSpacing: `${label.letterSpacing}em`,
    textTransform: "none",
    boxShadow: "none",
    gap: spacing.component.xs,
    "&:hover": { boxShadow: "none" },
    "& .MuiButton-startIcon, & .MuiButton-endIcon": {
      margin: 0
    },
    "& .MuiButton-startIcon > *, & .MuiButton-endIcon > *": { ...icon2 },
    minHeight,
    ...paddingFor(neofloSize, neofloAppearance),
    ...colours,
    // After the colours: `outline` sets all four border widths, and the
    // halves take theirs back.
    ...split && {
      ...split.box,
      ...split.borders,
      "&.Mui-disabled": {
        ...colours["&.Mui-disabled"],
        ...split.borders
      }
    },
    ...neofloSplit === "end" && {
      ...splitDividerStyles(
        theme,
        neofloVariant,
        neofloAppearance,
        icon2.height
      ),
      // The menu's backdrop takes the pointer while it is open, so the
      // caret would drop back to rest under it. Holding the hover fill
      // keeps it reading as the thing that opened the menu.
      '&[aria-expanded="true"]': colours["&:hover"]
    }
  };
});
var SplitGroup = styles.styled("div", {
  shouldForwardProp: (prop) => prop !== "neofloVariant" && prop !== "neofloFullWidth"
})(
  ({ theme, neofloVariant, neofloFullWidth }) => ({
    display: neofloFullWidth ? "flex" : "inline-flex",
    verticalAlign: "middle",
    width: neofloFullWidth ? "100%" : void 0,
    borderRadius: radius.xs,
    ...splitRingStyles(theme, neofloVariant)
  })
);
function appearanceFor(theme, variant, appearance, split) {
  if (appearance === "social") return socialStyles(theme);
  return appearanceStyles(theme, variant, appearance, "button", {
    ring: !split
  });
}
function defaultSizeFor(appearance) {
  return appearance === "social" ? "lg" : "md";
}
function leadingIconFor(appearance, startIcon) {
  if (appearance !== "social" || startIcon !== void 0) return startIcon;
  return /* @__PURE__ */ jsxRuntime.jsx(GoogleLogoColorIcon, {});
}
var Button = React47__namespace.forwardRef(
  ({
    variant = "primary",
    appearance = "contained",
    size: sizeProp,
    startIcon,
    menu,
    menuLabel = "More options",
    ...rest
  }, ref) => {
    const size = sizeProp ?? defaultSizeFor(appearance);
    const [open, setOpen] = React47__namespace.useState(false);
    const groupRef = React47__namespace.useRef(null);
    const menuId = React47__namespace.useId();
    const shared = {
      variant: muiVariantMap2[appearance],
      size: muiSizeMap[size],
      disableElevation: true,
      neofloVariant: variant,
      neofloAppearance: appearance,
      neofloSize: size
    };
    if (!menu || appearance === "social") {
      return /* @__PURE__ */ jsxRuntime.jsx(
        StyledButton,
        {
          ref,
          ...shared,
          startIcon: leadingIconFor(appearance, startIcon),
          ...rest
        }
      );
    }
    const { className, style, sx, fullWidth, disabled, ...action } = rest;
    return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
      /* @__PURE__ */ jsxRuntime.jsxs(
        SplitGroup,
        {
          ref: groupRef,
          className,
          style,
          sx,
          neofloVariant: variant,
          neofloFullWidth: fullWidth,
          children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              StyledButton,
              {
                ref,
                ...shared,
                neofloSplit: "start",
                startIcon,
                fullWidth,
                disabled,
                ...action
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              StyledButton,
              {
                ...shared,
                neofloSplit: "end",
                startIcon: /* @__PURE__ */ jsxRuntime.jsx(react.CaretDownIcon, {}),
                "aria-label": menuLabel,
                "aria-haspopup": "menu",
                "aria-expanded": open,
                "aria-controls": open ? menuId : void 0,
                disabled: disabled || Boolean(action.loading),
                onClick: () => setOpen(true)
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        Menu,
        {
          id: menuId,
          anchorEl: groupRef.current,
          open,
          onClose: () => setOpen(false),
          onClick: (event) => {
            const target = event.target;
            if (target.closest('[role="menuitem"]:not([aria-disabled="true"])')) {
              setOpen(false);
            }
          },
          anchorOrigin: { vertical: "bottom", horizontal: "right" },
          transformOrigin: { vertical: "top", horizontal: "right" },
          children: menu
        }
      )
    ] });
  }
);
Button.displayName = "Button";
var TAG_BORDER_WIDTH_PX = 1;
var TAG_ICON_PX = 12;
var MD_LABEL_TRACKING_EM = -0.01;
var SM_LABEL_TYPE = { size: 11, leading: 14 };
var SM_PADDING_Y_PX = 2;
var sizeStyles3 = {
  md: {
    height: 20,
    paddingBlock: spacing.component.xxs - TAG_BORDER_WIDTH_PX,
    fontSize: typography.body.b2.size,
    lineHeight: `${typography.body.b2.leading}px`,
    letterSpacing: `${MD_LABEL_TRACKING_EM}em`
  },
  sm: {
    height: 18,
    paddingBlock: SM_PADDING_Y_PX - TAG_BORDER_WIDTH_PX,
    fontSize: SM_LABEL_TYPE.size,
    lineHeight: `${SM_LABEL_TYPE.leading}px`,
    letterSpacing: 0
  }
};
var roleTokens4 = {
  secondary: {
    bg: surface.layers.card3,
    text: text.default.b2,
    border: border.default.default
  },
  primary: {
    bg: surface.primary.subtleHover,
    text: text.primary[3],
    border: border.primary.defaultHover
  },
  warning: {
    bg: surface.warning.subtleHover,
    text: text.warning[0],
    border: border.warning.defaultHover
  },
  purple: {
    bg: surface.purple.default,
    text: text.purple[2],
    border: surface.purple.defaultPressed
  },
  success: {
    bg: surface.success.subtleHover,
    text: text.success[4],
    outlineText: text.success[3],
    border: border.success.defaultHover
  },
  orange: {
    bg: surface.orange.default,
    text: text.orange[2],
    border: surface.orange.defaultPressed
  },
  error: {
    bg: surface.error.subtlePressed,
    text: text.error[4],
    outlineText: text.error[3],
    border: border.error.defaultHover
  },
  information: {
    bg: surface.information.default,
    text: text.information[3],
    border: border.information.defaultHover
  }
};
function asModeToken(value) {
  return typeof value === "string" ? { light: value, dark: value } : value;
}
function colourStyles(theme, variant, appearance, colors2) {
  const role = roleTokens4[variant];
  const outline = appearance === "outline";
  const roleInk = outline ? role.outlineText ?? role.text : role.text;
  const fill = colors2?.bg ? asModeToken(colors2.bg) : role.bg;
  const ink3 = colors2?.text ? asModeToken(colors2.text) : roleInk;
  const line2 = colors2?.border ? asModeToken(colors2.border) : role.border;
  return {
    // Left out of `paired` when contained, so the literal holds in both
    // schemes rather than only in light.
    borderColor: "transparent",
    ...paired(theme, {
      backgroundColor: fill,
      color: ink3,
      ...outline ? { borderColor: line2 } : {}
    })
  };
}
var StyledTag = styles.styled(material.Chip, {
  shouldForwardProp: (prop) => prop !== "neofloVariant" && prop !== "neofloAppearance" && prop !== "neofloSize" && prop !== "neofloColors"
})(
  ({ theme, neofloVariant, neofloAppearance, neofloSize, neofloColors }) => ({
    fontFamily: fontFamilies.product.sans,
    fontWeight: fontWeights.medium,
    paddingInline: spacing.component.xxs - TAG_BORDER_WIDTH_PX,
    gap: spacing.component.xxs,
    borderRadius: radius.xs,
    borderWidth: TAG_BORDER_WIDTH_PX,
    borderStyle: "solid",
    ...sizeStyles3[neofloSize],
    "& .MuiChip-label": {
      display: "inline-flex",
      alignItems: "center",
      gap: spacing.component.xxs,
      padding: 0
    },
    "& .MuiChip-icon": {
      width: TAG_ICON_PX,
      height: TAG_ICON_PX,
      margin: 0,
      color: "inherit"
    },
    ...colourStyles(theme, neofloVariant, neofloAppearance, neofloColors)
  })
);
var TagText = styles.styled("span")({
  overflow: "hidden",
  textOverflow: "ellipsis"
});
var TagEndIcon = styles.styled("span")({
  display: "inline-flex",
  flexShrink: 0,
  color: "inherit",
  "& > svg": { width: TAG_ICON_PX, height: TAG_ICON_PX }
});
var Tag = React47__namespace.forwardRef(
  ({
    variant = "primary",
    appearance = "contained",
    size = "md",
    colors: colors2,
    label,
    endIcon,
    ...rest
  }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
    StyledTag,
    {
      ref,
      neofloVariant: variant,
      neofloAppearance: appearance,
      neofloSize: size,
      neofloColors: colors2,
      label: endIcon ? /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
        /* @__PURE__ */ jsxRuntime.jsx(TagText, { children: label }),
        /* @__PURE__ */ jsxRuntime.jsx(TagEndIcon, { "aria-hidden": true, children: endIcon })
      ] }) : label,
      ...rest
    }
  )
);
Tag.displayName = "Tag";
var roleTokens5 = {
  primary: { rest: text.primary[1], hover: text.primary[2] },
  secondary: { rest: text.default.b1, hover: text.default.b2 },
  success: { rest: text.success[1], hover: text.success[2] },
  error: { rest: text.error[1], hover: text.error[2] },
  warning: { rest: text.warning[0], hover: text.warning[2] },
  information: {
    rest: text.information[1],
    hover: text.information[2]
  }
};
var muiColorMap2 = {
  primary: "primary",
  secondary: "secondary",
  success: "success",
  error: "error",
  warning: "warning",
  information: "info",
  inherit: "inherit"
};
var FOCUS_RING_OFFSET_PX = 2;
var UNDERLINE_REST_OPACITY_PCT = 40;
var RESTING_UNDERLINE = `color-mix(in srgb, currentColor ${UNDERLINE_REST_OPACITY_PCT}%, transparent)`;
var INK_VAR = "--neoflo-link-ink";
function linkStyles(theme, color) {
  const role = color === "inherit" ? null : roleTokens5[color];
  return {
    ...role ? { ...paired(theme, { [INK_VAR]: role.rest }), color: `var(${INK_VAR})` } : null,
    textDecorationColor: RESTING_UNDERLINE,
    // `from-font` takes the thickness and the offset the typeface itself
    // specifies, which keeps the line clear of descenders at 13px.
    textDecorationThickness: "from-font",
    textUnderlinePosition: "from-font",
    "&:hover": {
      ...role ? paired(theme, { [INK_VAR]: role.hover }) : null,
      // The hover signal: the line firms up to the link's own ink.
      //
      // MUI writes this as `textDecorationColor: inherit`, which lands in
      // the same place by a longer route — the parent's computed value is
      // normally the `currentcolor` keyword, and inheriting a keyword
      // re-resolves it against this element. Measured, MUI's hovered line
      // is its own ink, not the paragraph's. It is restated as
      // `currentColor` for two reasons: it says what it means, and it
      // does not quietly pick up an ancestor that set an explicit
      // `text-decoration-color`. It is also load-bearing for
      // `underline="hover"`, where MUI adds the line but no colour rule,
      // so without this the line would appear at 40% and stay there.
      textDecorationColor: "currentColor"
    },
    [`&.${material.linkClasses.focusVisible}`]: {
      outline: `${FOCUS_RING_WIDTH_PX}px solid currentColor`,
      outlineOffset: `${FOCUS_RING_OFFSET_PX}px`,
      // A string, not `radius.xs`. In `sx`, `borderRadius` is a system
      // prop and a bare number is a *multiplier* of
      // `theme.shape.borderRadius` — `4` would render 32px.
      borderRadius: `${radius.xs}px`
    }
  };
}
var LinkBase = React47__namespace.forwardRef(function Link({ color = "primary", sx, ...rest }, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    material.Link,
    {
      ref,
      color: muiColorMap2[color],
      ...rest,
      sx: [(t) => linkStyles(t, color), ...Array.isArray(sx) ? sx : [sx]]
    }
  );
});
LinkBase.displayName = "Link";
var Link2 = LinkBase;

// src/components/_shared/fieldStyles.ts
var FIELD_CONTENT_HEIGHT_PX = typography.body.b1.leading;
var ADORNMENT_GLYPH_PX = 16;
var ADORNMENT_BUTTON_PX = 28;
var ADORNMENT_PADDING_PX = (ADORNMENT_BUTTON_PX - ADORNMENT_GLYPH_PX) / 2;
function adornmentButton(theme) {
  return {
    boxSizing: "border-box",
    width: ADORNMENT_BUTTON_PX,
    height: ADORNMENT_BUTTON_PX,
    minWidth: ADORNMENT_BUTTON_PX,
    minHeight: ADORNMENT_BUTTON_PX,
    padding: ADORNMENT_PADDING_PX,
    borderRadius: "50%",
    flexShrink: 0,
    // Collapse the overhang so the button cannot change the field's height.
    marginTop: -4,
    marginBottom: -4,
    // MUI hands its own end-adornment buttons `edge="end"`, whose -12px
    // right margin is sized for MUI's 14px field padding around a 24px
    // glyph in a 40px button. These fields pad by 12 around a 16px glyph,
    // so the pull would hang the button over the border.
    marginLeft: 0,
    marginRight: 0,
    ...paired(theme, { color: fieldInk.glyph }),
    // One glyph size regardless of what the caller's icon defaults to.
    "& svg": {
      width: ADORNMENT_GLYPH_PX,
      height: ADORNMENT_GLYPH_PX,
      fontSize: ADORNMENT_GLYPH_PX
    }
  };
}
function adornmentBox() {
  return {
    margin: 0,
    height: "auto",
    maxHeight: "none"
  };
}
var FIELD_HEIGHT_BY_SIZE = { md: 36, lg: 40 };
var FIELD_INSET_INLINE_PX = spacing.component.sm;
var FIELD_GAP_PX = spacing.component.xs;
var FIELD_ROW_INSET_PX = spacing.component.xs;
var FIELD_STACK_GAP_PX = spacing.component.xxs;
var FIELD_BOX_RADIUS = radius.xs;
var FIELD_MULTILINE_PADDING_BLOCK_PX = spacing.component.xs;
var FIELD_ROW_GLYPH_PX = 14;
var FIELD_CAPTION_TYPE = { size: 11, leading: 14 };
function fieldBlockPadding(size) {
  return (FIELD_HEIGHT_BY_SIZE[size] - FIELD_CONTENT_HEIGHT_PX) / 2;
}
var sans = fontFamilies.product.sans;
var fieldType = {
  input: {
    fontFamily: sans,
    fontSize: typography.body.b1.size,
    fontWeight: fontWeights.regular,
    lineHeight: `${typography.body.b1.leading}px`,
    letterSpacing: `${typography.body.b1.letterSpacing}em`
  },
  label: {
    fontFamily: sans,
    fontSize: typography.body.b2.size,
    fontWeight: fontWeights.medium,
    lineHeight: `${typography.body.b2.leading}px`,
    // `Sans/B2/Medium` carries -1% tracking where the Regular cut of the
    // same rung carries none, so the label cannot read it off `b2`.
    letterSpacing: "-0.01em"
  },
  helper: {
    fontFamily: sans,
    fontSize: FIELD_CAPTION_TYPE.size,
    fontWeight: fontWeights.medium,
    lineHeight: `${FIELD_CAPTION_TYPE.leading}px`,
    letterSpacing: 0
  },
  counter: {
    fontFamily: sans,
    fontSize: typography.body.caption.size,
    fontWeight: fontWeights.regular,
    lineHeight: `${typography.body.caption.leading}px`,
    letterSpacing: `${typography.body.caption.letterSpacing}em`
  }
};
var fieldInk = {
  label: text.default.b1,
  asterisk: text.error[3],
  counter: text.default.b3,
  value: text.default.b1,
  placeholder: text.default["placeholder on-color"],
  helper: text.default.b2,
  glyph: icon.default.b3,
  fill: surface.layers.card1,
  fillActive: surface.layers.card2,
  border: border.layers.card3,
  borderFocus: border.layers.card5OnColor,
  disabledInk: text.disabled.default,
  disabledGlyph: icon.disabled.default,
  disabledFill: surface.disabled.default,
  disabledBorder: border.default.default
};
var fieldStatusInk = {
  error: {
    fill: surface.error.subtle,
    border: border.error.focus,
    helper: text.error[4],
    glyph: icon.error[3]
  },
  success: {
    fill: surface.success.subtle,
    border: border.success.focus,
    helper: text.success[4],
    glyph: icon.success[3]
  },
  warning: {
    fill: surface.warning.subtle,
    border: border.warning.focus,
    helper: text.warning[2],
    glyph: icon.warning[2]
  }
};
function rowGlyph(theme, ink3) {
  return {
    "& svg": {
      width: FIELD_ROW_GLYPH_PX,
      height: FIELD_ROW_GLYPH_PX,
      flexShrink: 0,
      ...ink3 && paired(theme, { color: ink3 })
    }
  };
}
function outlinedFieldStyles(theme, { status, size }) {
  const tone = status ? fieldStatusInk[status] : void 0;
  const restingBorder = tone ? tone.border : fieldInk.border;
  return {
    // Static label above the field, with the character counter
    // right-aligned on the same row (Figma's "1/100").
    "& .MuiInputLabel-root": {
      position: "static",
      transform: "none",
      maxWidth: "none",
      width: "100%",
      display: "flex",
      alignItems: "center",
      // Packed from the start, with the counter claiming the slack. MUI
      // renders the required asterisk as a *sibling* of the label text, so
      // `space-between` would throw it to the far edge of the field.
      justifyContent: "flex-start",
      gap: FIELD_STACK_GAP_PX,
      padding: `0 ${FIELD_ROW_INSET_PX}px`,
      marginBottom: FIELD_STACK_GAP_PX,
      ...fieldType.label,
      ...rowGlyph(theme, fieldInk.glyph),
      ...paired(theme, { color: fieldInk.label }),
      // MUI recolours its label on focus and on error from the theme
      // palette, one class deeper than the rule above. The sheet keeps the
      // label neutral in every state but disabled.
      "&.Mui-focused, &.Mui-error": paired(theme, { color: fieldInk.label }),
      "&.Mui-disabled": paired(theme, { color: fieldInk.disabledInk }),
      // The `gap` above spaces it: MUI's node is the string " *", and its
      // leading space collapses at the start of a flex item.
      "& .MuiFormLabel-asterisk": {
        fontWeight: fontWeights.regular,
        ...paired(theme, { color: fieldInk.asterisk })
      },
      "& .Neoflo-TextField-counter": {
        // MUI appends the asterisk after the label's children, so without
        // `order` a required field with a counter read "Label  1/100 *".
        order: 1,
        marginLeft: "auto",
        ...fieldType.counter,
        ...paired(theme, { color: fieldInk.counter })
      },
      "&.Mui-disabled .Neoflo-TextField-counter": paired(theme, {
        color: fieldInk.disabledInk
      })
    },
    "& .MuiOutlinedInput-root": {
      borderRadius: FIELD_BOX_RADIUS,
      paddingBlock: fieldBlockPadding(size),
      paddingInline: FIELD_INSET_INLINE_PX,
      gap: FIELD_GAP_PX,
      ...fieldType.input,
      ...paired(theme, {
        color: fieldInk.value,
        backgroundColor: tone ? tone.fill : fieldInk.fill
      }),
      "& .MuiOutlinedInput-notchedOutline": {
        borderWidth: 1,
        ...paired(theme, { borderColor: restingBorder }),
        // The label renders outside the field, so collapse the notch.
        "& legend": { width: 0 }
      },
      // MUI doubles the border on focus and recolours it on hover from the
      // theme; both are cancelled, and the neutral rule below decides.
      "&:hover .MuiOutlinedInput-notchedOutline, &.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderWidth: 1,
        ...paired(theme, { borderColor: restingBorder })
      },
      // A status keeps its own tint and hairline through hover and focus,
      // so the field never stops saying what is wrong with it.
      ...!tone && {
        "&:hover:not(.Mui-disabled), &.Mui-focused": paired(theme, {
          backgroundColor: fieldInk.fillActive
        }),
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderWidth: 1,
          ...paired(theme, { borderColor: fieldInk.borderFocus })
        }
      },
      // A glyph passed straight to `startAdornment` / `endAdornment`,
      // without an `InputAdornment` around it, lands here as a direct
      // child. Both forms are in use — the dashboard and invoice-queue
      // search fields pass the icon bare — so both are sized and inked
      // alike; a bare 24px Phosphor glyph grew a `md` field to 40.
      "& > svg": {
        width: ADORNMENT_GLYPH_PX,
        height: ADORNMENT_GLYPH_PX,
        flexShrink: 0,
        ...paired(theme, { color: tone ? tone.glyph : fieldInk.glyph })
      },
      "&.Mui-disabled > svg": paired(theme, { color: fieldInk.disabledGlyph }),
      "&.MuiInputBase-multiline": {
        alignItems: "flex-start",
        paddingBlock: FIELD_MULTILINE_PADDING_BLOCK_PX
      },
      "&.Mui-disabled": {
        ...paired(theme, {
          color: fieldInk.disabledInk,
          backgroundColor: fieldInk.disabledFill
        }),
        "& .MuiOutlinedInput-notchedOutline": paired(theme, {
          borderColor: fieldInk.disabledBorder
        }),
        "& .MuiInputAdornment-root": paired(theme, {
          color: fieldInk.disabledGlyph
        })
      }
    },
    "& .MuiOutlinedInput-input": {
      height: "auto",
      padding: 0,
      "&::placeholder": {
        opacity: 1,
        ...paired(theme, { color: fieldInk.placeholder })
      },
      "&.Mui-disabled": {
        ...paired(theme, { color: fieldInk.disabledInk }),
        WebkitTextFillColor: "unset"
      }
    },
    // Multiline padding lives on the root, not the textarea.
    "& .MuiInputBase-inputMultiline": { padding: 0 },
    "& .MuiInputAdornment-root": {
      ...adornmentBox(),
      ...paired(theme, { color: tone ? tone.glyph : fieldInk.glyph }),
      // The sheet draws every adornment glyph at 16. Phosphor's own default
      // is 24, which is taller than the 20px line box, so an unsized icon
      // grew a `md` field to 40 — the height of `lg`.
      "& > svg": { width: ADORNMENT_GLYPH_PX, height: ADORNMENT_GLYPH_PX }
    },
    // Any button in either adornment, wrapped in `InputAdornment` or not:
    // one circular target, one ripple, no effect on the field's height.
    "& .MuiInputAdornment-root .MuiIconButton-root, & .MuiOutlinedInput-root > .MuiIconButton-root": adornmentButton(theme),
    "& .MuiFormHelperText-root": {
      // `Scale/100` below the field, and `Scale/100` of padding on the row
      // itself top and bottom, as the sheet stacks them.
      margin: `${FIELD_STACK_GAP_PX}px 0 0`,
      padding: `${FIELD_STACK_GAP_PX}px ${FIELD_ROW_INSET_PX}px`,
      display: "flex",
      alignItems: "center",
      gap: FIELD_STACK_GAP_PX,
      ...fieldType.helper,
      ...rowGlyph(theme),
      ...paired(theme, { color: tone ? tone.helper : fieldInk.helper }),
      // MUI paints an error helper from the theme palette, one class deeper.
      "&.Mui-error": paired(theme, {
        color: tone ? tone.helper : fieldInk.helper
      }),
      "&.Mui-disabled": paired(theme, { color: fieldInk.disabledInk })
    }
  };
}
var StyledSkeleton = styles.styled(material.Skeleton)({
  "@media (prefers-reduced-motion: reduce)": {
    // Matches MUI's own reduced-motion styles for this component: the
    // pulse stops, and the wave's sweeping overlay is both stopped and
    // removed. Both selectors carry the variant class, so they outrank
    // MUI's animation rules, which land on the bare root class.
    [`&.${material.skeletonClasses.pulse}`]: {
      animation: "none"
    },
    [`&.${material.skeletonClasses.wave}`]: {
      "&::after": {
        animation: "none",
        display: "none"
      }
    }
  }
});
StyledSkeleton.displayName = "Skeleton";
var Skeleton = StyledSkeleton;
var PasswordStack = styles.styled("div", {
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
  return /* @__PURE__ */ jsxRuntime.jsx(material.InputAdornment, { position: "end", children: /* @__PURE__ */ jsxRuntime.jsx(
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
      children: visible ? /* @__PURE__ */ jsxRuntime.jsx(react.EyeSlashIcon, {}) : /* @__PURE__ */ jsxRuntime.jsx(react.EyeIcon, {})
    }
  ) });
}
PasswordToggle.displayName = "PasswordToggle";
var List = styles.styled("ul")(({ theme }) => ({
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
var Announce = styles.styled("span")({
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
  return /* @__PURE__ */ jsxRuntime.jsx(List, { "aria-live": "polite", children: requirements.map((rule3, index) => /* @__PURE__ */ jsxRuntime.jsxs("li", { "data-met": rule3.met, children: [
    rule3.met ? /* @__PURE__ */ jsxRuntime.jsx(react.CheckIcon, { "aria-hidden": true }) : /* @__PURE__ */ jsxRuntime.jsx(react.XIcon, { "aria-hidden": true }),
    /* @__PURE__ */ jsxRuntime.jsx("span", { children: rule3.label }),
    /* @__PURE__ */ jsxRuntime.jsx(Announce, { children: rule3.met ? ", met" : ", not met" })
  ] }, index)) });
}
PasswordRequirements.displayName = "PasswordRequirements";
var ForgotPasswordRow = styles.styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "flex-end",
  padding: `0 ${FIELD_ROW_INSET_PX}px`,
  ...fieldType.label,
  ...paired(theme, { color: text.default.b1 })
}));
var StyledTextField = styles.styled(material.TextField, {
  shouldForwardProp: (prop) => prop !== "neofloStatus" && prop !== "neofloSize"
})(
  ({ theme, neofloStatus, neofloSize }) => outlinedFieldStyles(theme, { status: neofloStatus, size: neofloSize })
);
var SKELETON_FIELD_WIDTH_PX = 160;
var SKELETON_BAR_HEIGHT_PX = 16;
var FIELD_HELPER_ROW_HEIGHT_PX = FIELD_CAPTION_TYPE.leading + 2 * FIELD_STACK_GAP_PX;
var SkeletonStack = styles.styled("div", {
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
var FieldBar = styles.styled(Skeleton)({ borderRadius: FIELD_BOX_RADIUS });
var HelperSlot = styles.styled("div")({
  paddingBlock: (FIELD_HELPER_ROW_HEIGHT_PX - SKELETON_BAR_HEIGHT_PX) / 2
});
function fieldBoxHeight(size, multiline, rows, minRows) {
  if (!multiline) return FIELD_HEIGHT_BY_SIZE[size];
  const lines = Number(rows ?? minRows ?? 1);
  return lines * FIELD_CONTENT_HEIGHT_PX + 2 * FIELD_MULTILINE_PADDING_BLOCK_PX;
}
var TextField = React47__namespace.forwardRef(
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
    const [uncontrolledVisible, setUncontrolledVisible] = React47__namespace.useState(defaultVisible);
    const visible = visibleProp ?? uncontrolledVisible;
    const isControlled = value !== void 0;
    const [uncontrolledLength, setUncontrolledLength] = React47__namespace.useState(
      () => String(defaultValue ?? "").length
    );
    const length = isControlled ? String(value ?? "").length : uncontrolledLength;
    if (loading) {
      const { helperText, fullWidth, multiline, rows: rows2, minRows, className: className2, style: style2, sx: sx2 } = rest;
      return /* @__PURE__ */ jsxRuntime.jsxs(
        SkeletonStack,
        {
          ref,
          "aria-busy": "true",
          className: className2,
          style: style2,
          sx: sx2,
          neofloFullWidth: fullWidth,
          children: [
            label && /* @__PURE__ */ jsxRuntime.jsx(
              Skeleton,
              {
                variant: "rounded",
                width: 48,
                height: SKELETON_BAR_HEIGHT_PX
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              FieldBar,
              {
                variant: "rounded",
                width: "100%",
                height: fieldBoxHeight(size, multiline, rows2, minRows)
              }
            ),
            helperText && /* @__PURE__ */ jsxRuntime.jsx(HelperSlot, { children: /* @__PURE__ */ jsxRuntime.jsx(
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
    const end = isPassword ? /* @__PURE__ */ jsxRuntime.jsxs(React47__namespace.Fragment, { children: [
      endAdornment,
      /* @__PURE__ */ jsxRuntime.jsx(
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
    const rows = isPassword && (requirements?.length || forgotPassword) ? /* @__PURE__ */ jsxRuntime.jsxs(React47__namespace.Fragment, { children: [
      requirements && requirements.length > 0 && /* @__PURE__ */ jsxRuntime.jsx(PasswordRequirements, { requirements }),
      forgotPassword && /* @__PURE__ */ jsxRuntime.jsx(ForgotPasswordRow, { children: forgotPassword })
    ] }) : null;
    const { className, style, sx, ...fieldRest } = rest;
    const field = /* @__PURE__ */ jsxRuntime.jsx(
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
        label: maxLength === void 0 || !label ? label : /* @__PURE__ */ jsxRuntime.jsxs(React47__namespace.Fragment, { children: [
          label,
          /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "Neoflo-TextField-counter", children: [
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
    return /* @__PURE__ */ jsxRuntime.jsxs(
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
var StyledSelect = styles.styled(material.TextField, {
  shouldForwardProp: (prop) => prop !== "neofloStatus" && prop !== "neofloSize"
})(({ theme, neofloStatus, neofloSize }) => {
  const styles = outlinedFieldStyles(theme, {
    status: neofloStatus,
    size: neofloSize
  });
  const root = styles["& .MuiOutlinedInput-root"];
  const tone = neofloStatus ? fieldStatusInk[neofloStatus] : void 0;
  return {
    ...styles,
    // MUI opens the menu only from a press on the value slot, and closes it
    // again on a release outside that slot's box. So the slot must be the
    // whole field: the root's padding moves onto it, and the caret sits over
    // its right end with MUI's own `pointer-events: none`, letting a press on
    // the caret or the field's edge land on the slot. Laid out beside the
    // slot, as it once was, the caret and the padding opened nothing.
    "& .MuiOutlinedInput-root": {
      ...root,
      paddingBlock: 0,
      paddingInline: 0,
      cursor: "pointer",
      "&.Mui-disabled": {
        ...root["&.Mui-disabled"],
        cursor: "default"
      }
    },
    // The field's own insets, plus room at the end for the caret and the
    // gap before it, so a long value stops short of the caret. Three
    // classes because MUI's own end padding (32px) uses three of its own
    // and is inserted after this sheet: at equal weight it won.
    "& .MuiSelect-select.MuiSelect-select.MuiSelect-select": {
      boxSizing: "border-box",
      paddingBlock: fieldBlockPadding(neofloSize),
      paddingLeft: FIELD_INSET_INLINE_PX,
      paddingRight: FIELD_INSET_INLINE_PX + ADORNMENT_GLYPH_PX + FIELD_GAP_PX,
      minHeight: "auto",
      display: "flex",
      alignItems: "center"
    },
    // Centred by `top` rather than a transform, which MUI's 180deg
    // open-state rotation already uses.
    "& .MuiSelect-icon": {
      position: "absolute",
      top: `calc(50% - ${ADORNMENT_GLYPH_PX / 2}px)`,
      right: FIELD_INSET_INLINE_PX,
      width: ADORNMENT_GLYPH_PX,
      height: ADORNMENT_GLYPH_PX,
      ...paired(theme, { color: tone ? tone.glyph : fieldInk.glyph }),
      "&.Mui-disabled": paired(theme, { color: fieldInk.disabledGlyph })
    }
  };
});
var Select = React47__namespace.forwardRef(
  ({
    status,
    size = "md",
    value,
    defaultValue,
    onChange,
    children,
    multiple,
    renderValue,
    ...rest
  }, ref) => {
    return /* @__PURE__ */ jsxRuntime.jsx(
      StyledSelect,
      {
        ref,
        select: true,
        variant: "outlined",
        error: status === "error",
        neofloStatus: status,
        neofloSize: size,
        value,
        defaultValue,
        onChange,
        slotProps: {
          inputLabel: { shrink: true, disableAnimation: true },
          select: { IconComponent: react.CaretDownIcon, multiple, renderValue }
        },
        ...rest,
        children
      }
    );
  }
);
Select.displayName = "Select";

// src/components/_shared/pickerTokens.ts
var CELL_RADIUS = radius.sm;
var PANEL_RADIUS = radius.lg;
var PANEL_PADDING_PX = spacing.component.xxs;
var PANEL_ELEVATION = elevation.medium;
var HAIRLINE_WIDTH_PX = 1;
var cellType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.regular,
  fontSize: typography.body.b1.size,
  lineHeight: `${typography.body.b1.leading}px`,
  letterSpacing: `${typography.body.b1.letterSpacing}em`
};
var cellLabelType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.regular,
  fontSize: typography.body.b2.size,
  lineHeight: `${typography.body.b2.leading}px`
};
var headerType = {
  ...cellType,
  fontWeight: fontWeights.medium
};
var panel = {
  background: surface.layers.card2,
  border: border.layers.card2
};
var cell = {
  /** A panel heading, and the number in an enabled cell. */
  ink: text.default.b1,
  /** Weekday initials, a day in the neighbouring month, an inner clock numeral. */
  muted: text.default.b3,
  /** Carets and arrows in a panel header. */
  glyph: text.default.b2,
  hover: surface.layers.card3,
  pressed: surface.primary.subtle,
  /** A selected cell — `Button` `primary` `contained`. */
  selectedBackground: surface.primary.default,
  selectedBackgroundHover: surface.primary.defaultHover,
  selectedInk: text.default["heading on-color"],
  /** A cell outside the accepted range, or refused by a `shouldDisable*` prop. */
  disabledInk: text.disabled.default,
  /** Keyboard focus on a cell. */
  focusRing: border.primary.focus,
  /**
   * Keyboard focus on a cell that is already *selected*, where `focusRing`
   * cannot be used: it is a primary border drawn inside a primary fill. In
   * light mode that reads as an unintended second outline, and in dark mode
   * `border/primary/3` and `surface.primary.default` are the same rung of the
   * scale, so the ring disappears entirely and a focused selection looks
   * exactly like an unfocused one.
   *
   * The on-colour ink is the token the system already uses for anything drawn
   * *on* a primary fill, so it is guaranteed to read against it in both
   * schemes. Logged in DESIGNER_QUESTIONS.md #43.
   */
  selectedFocusRing: text.default["heading on-color"]
};
function glyph(Icon, displayName) {
  const Adapted = ({ className }) => /* @__PURE__ */ jsxRuntime.jsx(Icon, { className, size: ADORNMENT_GLYPH_PX });
  Adapted.displayName = displayName;
  return Adapted;
}
function panelSurface(theme) {
  return {
    borderRadius: PANEL_RADIUS,
    padding: PANEL_PADDING_PX,
    borderWidth: HAIRLINE_WIDTH_PX,
    borderStyle: "solid",
    boxShadow: PANEL_ELEVATION,
    // Both of these are MUI X's own, on the `MuiPickerPopper-paper` this
    // slot replaces, and both have to be restated because replacing the
    // slot replaces the component that carried them.
    //
    // `transformOrigin` is the one that shows: the popper is positioned
    // `bottom-start` against the field, but the `Grow` transition scales the
    // paper from its `transform-origin`, and a `Paper` on its own defaults
    // to `center center` — so the panel grew out of its own middle instead
    // of unfolding from the field's edge. MUI flips it to the bottom when
    // the popper has no room below and lands above the field instead, which
    // it signals with `data-popper-placement` on the popper root; matching
    // on that attribute keeps this a plain style function rather than one
    // that has to be handed `ownerState`.
    outline: 0,
    transformOrigin: "top center",
    '[data-popper-placement^="top"] &': {
      transformOrigin: "bottom center"
    },
    // MUI tints elevated `Paper` in dark mode with an overlay gradient
    // keyed off the elevation, which would double-tint a surface token
    // that already carries its own dark value — `Menu` cancels the same.
    backgroundImage: "none",
    ...paired(theme, {
      backgroundColor: panel.background,
      borderColor: panel.border
    }),
    // The layout owns no chrome of its own; the paper above is the surface.
    [`& .${xDatePickers.pickersLayoutClasses.contentWrapper}`]: paired(theme, {
      color: cell.ink
    }),
    // The mobile modal's toolbar: the current value, with the segment
    // being edited carried at full strength and the rest muted. MUI draws
    // it from `palette.text.secondary` / `text.primary`, which are close
    // to these but are not the tokens the rest of the panel reads from.
    [`& .${xDatePickers.pickersLayoutClasses.toolbar}`]: {
      ...paired(theme, { color: cell.muted }),
      "& .Mui-selected": paired(theme, { color: cell.ink })
    },
    // The Cancel / OK row — the mobile modal's, and the desktop time
    // popover's. MUI renders these as its own text `Button`s, so they arrive
    // on `palette.primary` rather than on the house text-button treatment;
    // `appearanceStyles` is the same table `Button variant="primary"
    // appearance="text"` reads from.
    [`& .${xDatePickers.pickersLayoutClasses.actionBar} .${material.buttonClasses.root}`]: appearanceStyles(theme, "primary", "text", "button")
  };
}
function pickerFieldStyles(theme, { status, size }) {
  const tone = status ? fieldStatusInk[status] : void 0;
  const restingBorder = tone ? tone.border : fieldInk.border;
  const root = xDatePickers.pickersOutlinedInputClasses.root;
  const outline = xDatePickers.pickersOutlinedInputClasses.notchedOutline;
  const focused = xDatePickers.pickersOutlinedInputClasses.focused;
  const disabled = xDatePickers.pickersOutlinedInputClasses.disabled;
  return {
    // Static label above the field rather than MUI's floating one.
    [`& .${material.inputLabelClasses.root}`]: {
      position: "static",
      transform: "none",
      maxWidth: "none",
      display: "flex",
      alignItems: "center",
      gap: FIELD_STACK_GAP_PX,
      padding: `0 ${FIELD_ROW_INSET_PX}px`,
      marginBottom: FIELD_STACK_GAP_PX,
      ...fieldType.label,
      ...rowGlyph(theme, fieldInk.glyph),
      ...paired(theme, { color: fieldInk.label }),
      // MUI colours a focused or errored label from the theme palette; the
      // house label stays neutral in every state but disabled.
      [`&.${material.inputLabelClasses.focused}, &.${material.inputLabelClasses.error}`]: paired(theme, { color: fieldInk.label }),
      [`&.${material.inputLabelClasses.disabled}`]: paired(theme, {
        color: fieldInk.disabledInk
      }),
      [`& .${material.formLabelClasses.asterisk}`]: {
        fontWeight: fontWeights.regular,
        ...paired(theme, { color: fieldInk.asterisk })
      }
    },
    [`& .${root}`]: {
      borderRadius: FIELD_BOX_RADIUS,
      paddingBlock: fieldBlockPadding(size),
      paddingInline: FIELD_INSET_INLINE_PX,
      gap: FIELD_GAP_PX,
      ...fieldType.input,
      ...paired(theme, {
        color: fieldInk.value,
        backgroundColor: tone ? tone.fill : fieldInk.fill
      }),
      [`& .${outline}`]: {
        borderWidth: HAIRLINE_WIDTH_PX,
        ...paired(theme, { borderColor: restingBorder }),
        // The label sits outside the field, so there is no notch to cut.
        "& legend": { width: 0 }
      },
      // MUI X doubles the border on focus and recolours it from the theme.
      // `.Mui-focused` is repeated to break a specificity tie: MUI X's own
      // rule is `&.Mui-focused:not(.Mui-error) .notchedOutline`, whose
      // `:not()` contributes its argument's weight — four classes, the same
      // as a single `.Mui-focused` here, so MUI X won on injection order.
      [`&:hover .${outline}, &.${focused}.${focused} .${outline}`]: {
        borderWidth: HAIRLINE_WIDTH_PX,
        ...paired(theme, { borderColor: restingBorder })
      },
      // Neutral hover and focus: one step down the layer ladder, and on
      // focus a full-strength hairline on all four sides. A status keeps its
      // own tint and border through both.
      ...!tone && {
        [`&:hover:not(.${disabled}), &.${focused}`]: paired(theme, {
          backgroundColor: fieldInk.fillActive
        }),
        [`&.${focused}.${focused} .${outline}`]: {
          borderWidth: HAIRLINE_WIDTH_PX,
          ...paired(theme, { borderColor: fieldInk.borderFocus })
        }
      },
      [`&.${disabled}`]: {
        ...paired(theme, {
          color: fieldInk.disabledInk,
          backgroundColor: fieldInk.disabledFill
        }),
        [`& .${outline}`]: paired(theme, {
          borderColor: fieldInk.disabledBorder
        })
      },
      // v9 underlines the section being edited. The house field carries its
      // focus on the border instead, and two accents read as a fault.
      [`& .${xDatePickers.pickersInputBaseClasses.activeBar}`]: { display: "none" }
    },
    // MUI X pads the sections container to make room for a floating label;
    // the padding is on the root here, as it is on `TextField`. Its line
    // height is restated because MUI X's `1.4375em` resolves to 20.13px at
    // 14px and would leave the field a fraction taller than the text field
    // beside it.
    [`& .${xDatePickers.pickersInputBaseClasses.sectionsContainer}`]: {
      padding: 0,
      height: FIELD_CONTENT_HEIGHT_PX,
      lineHeight: `${FIELD_CONTENT_HEIGHT_PX}px`
    },
    [`& .${xDatePickers.pickersInputBaseClasses.root}`]: fieldType.input,
    [`& .${material.formHelperTextClasses.root}`]: {
      margin: `${FIELD_STACK_GAP_PX}px 0 0`,
      padding: `${FIELD_STACK_GAP_PX}px ${FIELD_ROW_INSET_PX}px`,
      display: "flex",
      alignItems: "center",
      gap: FIELD_STACK_GAP_PX,
      ...fieldType.helper,
      ...rowGlyph(theme),
      ...paired(theme, { color: tone ? tone.helper : fieldInk.helper }),
      [`&.${material.formHelperTextClasses.error}`]: paired(theme, {
        color: tone ? tone.helper : fieldInk.helper
      }),
      [`&.${material.formHelperTextClasses.disabled}`]: paired(theme, {
        color: fieldInk.disabledInk
      })
    },
    [`& .${material.inputAdornmentClasses.root}`]: {
      ...adornmentBox(),
      ...paired(theme, { color: tone ? tone.glyph : fieldInk.glyph })
    },
    // The open-picker button and the clear button beside it, on exactly the
    // geometry `TextField`'s adornment buttons use — same circular target,
    // same ripple, and no effect on the field's height.
    [`& .${material.iconButtonClasses.root}`]: {
      ...adornmentButton(theme),
      ...tone && paired(theme, { color: tone.glyph }),
      "&:hover": paired(theme, { backgroundColor: cell.hover }),
      [`&.${material.iconButtonClasses.disabled}`]: paired(theme, {
        color: fieldInk.disabledGlyph
      })
    }
  };
}
function mergeSlotProps(defaults, callerProps) {
  if (callerProps === void 0) return defaults;
  if (typeof callerProps === "function") {
    return (ownerState) => ({
      ...defaults,
      ...callerProps(ownerState)
    });
  }
  return { ...defaults, ...callerProps };
}

// src/components/DatePicker/datePickerTokens.ts
var today = {
  background: surface.primary.subtle,
  border: border.primary.focus
};
var HOUSE_ICONS = {
  openPickerIcon: glyph(react.CalendarBlankIcon, "DatePickerOpenIcon"),
  clearIcon: glyph(react.XIcon, "DatePickerClearIcon"),
  switchViewIcon: glyph(react.CaretDownIcon, "DatePickerSwitchViewIcon"),
  leftArrowIcon: glyph(react.CaretLeftIcon, "DatePickerLeftArrowIcon"),
  rightArrowIcon: glyph(react.CaretRightIcon, "DatePickerRightArrowIcon")
};
var PanelPaper = styles.styled(Paper__default.default)(({ theme }) => ({
  ...panelSurface(theme),
  // --- Month header: the label, its caret, and the two arrows ---
  [`& .${xDatePickers.pickersCalendarHeaderClasses.root}`]: {
    // MUI's default header reserves a 30px top margin for a floating
    // label the house field does not have.
    paddingLeft: spacing.component.xs,
    paddingRight: spacing.component.xs,
    marginTop: spacing.component.xxs,
    marginBottom: spacing.component.xxs,
    [`& .${xDatePickers.pickersCalendarHeaderClasses.label}`]: {
      ...headerType,
      ...paired(theme, { color: cell.ink })
    },
    [`& .${xDatePickers.pickersCalendarHeaderClasses.switchViewIcon}`]: paired(theme, {
      color: cell.glyph
    }),
    // The arrow buttons and the view-switch button, which are MUI
    // `IconButton`s rather than the house one, so they are recoloured
    // here instead of inheriting.
    [`& .${material.iconButtonClasses.root}`]: {
      ...paired(theme, { color: cell.glyph }),
      "&:hover": paired(theme, { backgroundColor: cell.hover }),
      [`&.${material.iconButtonClasses.disabled}`]: paired(theme, {
        color: cell.disabledInk
      })
    }
  },
  // --- The weekday row ---
  [`& .${xDatePickers.dayCalendarClasses.weekDayLabel}`]: {
    ...cellLabelType,
    ...paired(theme, { color: cell.muted })
  },
  [`& .${xDatePickers.dayCalendarClasses.weekNumberLabel}, & .${xDatePickers.dayCalendarClasses.weekNumber}`]: {
    ...cellLabelType,
    ...paired(theme, { color: cell.muted })
  },
  // --- Day cells ---
  [`& .${xDatePickers.pickerDayClasses.root}`]: {
    ...cellType,
    ...paired(theme, { color: cell.ink }),
    "&:hover": paired(theme, { backgroundColor: cell.hover }),
    "&:active": paired(theme, { backgroundColor: cell.pressed }),
    // `pairedFocusRing` rather than `paired` + `focusRing`, which would
    // drop one of the two dark blocks — see `actionStyles.ts`.
    "&:focus-visible": pairedFocusRing(
      theme,
      { backgroundColor: cell.hover },
      cell.focusRing,
      "inset"
    ),
    // Today, while it is not the selected day. The fill and the ring go in
    // one `paired` call so neither discards the other's dark block, and it
    // replaces MUI X's own `alpha(primary, 0.12)` — see `today`.
    [`&.${xDatePickers.pickerDayClasses.today}:not(.${xDatePickers.pickerDayClasses.selected})`]: {
      borderWidth: HAIRLINE_WIDTH_PX,
      borderStyle: "solid",
      ...paired(theme, {
        backgroundColor: today.background,
        borderColor: today.border
      })
    },
    [`&.${xDatePickers.pickerDayClasses.dayOutsideMonth}`]: paired(theme, {
      color: cell.muted
    }),
    // MUI keys the selected day off the theme's primary palette; the
    // house fill and its on-colour ink go on together so neither
    // `paired` call discards the other's dark block.
    [`&.${xDatePickers.pickerDayClasses.selected}`]: {
      ...paired(theme, {
        backgroundColor: cell.selectedBackground,
        color: cell.selectedInk
      }),
      // `:hover` only, deliberately not `:focus`. MUI X moves focus to the
      // selected day as the calendar opens, so pairing the two would show
      // every freshly opened picker's selection in the hover fill.
      "&:hover": paired(theme, {
        backgroundColor: cell.selectedBackgroundHover,
        color: cell.selectedInk
      }),
      // Restated rather than inherited from the `:focus-visible` above,
      // whose ring is a primary border drawn inside a primary fill — see
      // `cell.selectedFocusRing`.
      "&:focus-visible": pairedFocusRing(
        theme,
        {
          backgroundColor: cell.selectedBackground,
          color: cell.selectedInk
        },
        cell.selectedFocusRing,
        "inset"
      )
    },
    [`&.${xDatePickers.pickerDayClasses.disabled}`]: paired(theme, {
      color: cell.disabledInk
    })
  },
  // --- Month and year cells, in the `month` and `year` views ---
  [`& .${xDatePickers.monthCalendarClasses.button}, & .${xDatePickers.yearCalendarClasses.button}`]: {
    ...cellType,
    borderRadius: CELL_RADIUS,
    ...paired(theme, { color: cell.ink }),
    "&:hover": paired(theme, { backgroundColor: cell.hover }),
    "&:active": paired(theme, { backgroundColor: cell.pressed }),
    "&:focus-visible": pairedFocusRing(
      theme,
      { backgroundColor: cell.hover },
      cell.focusRing,
      "inset"
    ),
    [`&.${xDatePickers.monthCalendarClasses.selected}, &.${xDatePickers.yearCalendarClasses.selected}`]: {
      ...paired(theme, {
        backgroundColor: cell.selectedBackground,
        color: cell.selectedInk
      }),
      // `:hover` and the restated ring, both for the reasons given on the
      // selected day above.
      "&:hover": paired(theme, {
        backgroundColor: cell.selectedBackgroundHover,
        color: cell.selectedInk
      }),
      "&:focus-visible": pairedFocusRing(
        theme,
        {
          backgroundColor: cell.selectedBackground,
          color: cell.selectedInk
        },
        cell.selectedFocusRing,
        "inset"
      )
    },
    [`&.${xDatePickers.monthCalendarClasses.disabled}, &.${xDatePickers.yearCalendarClasses.disabled}`]: paired(theme, { color: cell.disabledInk })
  },
  [`& .${xDatePickers.dateCalendarClasses.root}`]: {
    // MUI caps the calendar at 336px; the panel's own 4px inset would
    // otherwise be swallowed by the grid's fixed width.
    maxWidth: "100%"
  }
}));
var StyledDatePicker = styles.styled(xDatePickers.DatePicker, {
  shouldForwardProp: (prop) => prop !== "neofloStatus" && prop !== "neofloSize"
})(
  ({ theme, neofloStatus, neofloSize }) => pickerFieldStyles(theme, { status: neofloStatus, size: neofloSize })
);
var DatePicker = React47__namespace.forwardRef(
  function DatePicker2({
    status,
    size = "md",
    helperText,
    fullWidth,
    clearable,
    slots,
    slotProps,
    ...rest
  }, ref) {
    return /* @__PURE__ */ jsxRuntime.jsx(
      StyledDatePicker,
      {
        ref,
        neofloStatus: status,
        neofloSize: size,
        slots: {
          desktopPaper: PanelPaper,
          mobilePaper: PanelPaper,
          ...HOUSE_ICONS,
          // Spread last so a caller replacing any slot — including the
          // paper or an icon — still wins.
          ...slots
        },
        slotProps: {
          ...slotProps,
          textField: mergeSlotProps(
            {
              error: status === "error",
              helperText,
              fullWidth,
              // `shrink` pins the label above the field and, with the
              // zeroed legend in the styles, keeps the notch closed.
              slotProps: {
                inputLabel: { shrink: true, disableAnimation: true }
              }
            },
            slotProps?.textField
          ),
          field: mergeSlotProps({ clearable }, slotProps?.field)
        },
        ...rest
      }
    );
  }
);
DatePicker.displayName = "DatePicker";

// src/components/TimePicker/timePickerTokens.ts
var clockFace = {
  background: surface.layers.card3
};
var HOUSE_ICONS2 = {
  openPickerIcon: glyph(react.ClockIcon, "TimePickerOpenIcon"),
  clearIcon: glyph(react.XIcon, "TimePickerClearIcon"),
  leftArrowIcon: glyph(react.CaretLeftIcon, "TimePickerLeftArrowIcon"),
  rightArrowIcon: glyph(react.CaretRightIcon, "TimePickerRightArrowIcon")
};
function clockItem(theme) {
  return {
    ...cellType,
    borderRadius: CELL_RADIUS,
    padding: spacing.component.xs,
    // Flush vertically; the 4px each side is the panel's own inset, carried
    // in on the item because the scrolling column cannot pad itself.
    margin: `0 ${spacing.component.xxs}px`,
    // MUI's `&:first-of-type { marginTop: 4 }` on top of the panel's inset
    // would double it.
    "&:first-of-type": { marginTop: 0 },
    // MUI floors menu rows at 48px below the `sm` breakpoint, which would
    // make a column taller on a narrow window than on a wide one.
    minHeight: "auto",
    ...paired(theme, { color: cell.ink }),
    "&:hover": paired(theme, { backgroundColor: cell.hover }),
    "&:active": paired(theme, { backgroundColor: cell.pressed }),
    [`&.${material.menuItemClasses.focusVisible}`]: pairedFocusRing(
      theme,
      { backgroundColor: cell.hover },
      cell.focusRing,
      "inset"
    ),
    [`&.${material.menuItemClasses.selected}`]: {
      ...paired(theme, {
        backgroundColor: cell.selectedBackground,
        color: cell.selectedInk
      }),
      "&:hover": paired(theme, {
        backgroundColor: cell.selectedBackgroundHover,
        color: cell.selectedInk
      }),
      // MUI X scrolls the selected value into view and focuses it as the
      // clock opens, so a focused-selected row has to keep the selected fill
      // rather than picking up hover. It also has to restate the ring rather
      // than inherit the one above, which is a primary border drawn inside a
      // primary fill — see `cell.selectedFocusRing`.
      [`&.${material.menuItemClasses.focusVisible}`]: pairedFocusRing(
        theme,
        {
          backgroundColor: cell.selectedBackground,
          color: cell.selectedInk
        },
        cell.selectedFocusRing,
        "inset"
      )
    },
    // MUI fades a disabled row to 38% opacity; the house has a disabled ink,
    // which keeps the value legible-but-inert like every other control here.
    [`&.${material.menuItemClasses.disabled}`]: {
      opacity: 1,
      ...paired(theme, { color: cell.disabledInk })
    }
  };
}
var PanelPaper2 = styles.styled(Paper__default.default)(({ theme }) => ({
  ...panelSurface(theme),
  /* --- Pointer devices: scrolling columns of values --- */
  [`& .${xDatePickers.multiSectionDigitalClockClasses.root}`]: {
    // MUI rules off the bottom of the columns with `palette.divider`, which
    // in dark mode is a rung *darker* than the panel it sits on and reads
    // as a smudge rather than a line — the same correction `Menu` makes to
    // a standalone `Divider`.
    borderBottomWidth: HAIRLINE_WIDTH_PX,
    ...paired(theme, { borderBottomColor: panel.border })
  },
  // The hairline between the hours, minutes and meridiem columns, on the
  // same token for the same reason.
  [`& .${xDatePickers.multiSectionDigitalClockSectionClasses.root}:not(:first-of-type)`]: {
    borderLeftWidth: HAIRLINE_WIDTH_PX,
    ...paired(theme, { borderLeftColor: panel.border })
  },
  // Both digital renderers share one item treatment. Which of the two MUI X
  // picks depends on how many options `timeSteps` produces —
  // `1440 / (hours * minutes)` — against
  // `thresholdToRenderTimeInASingleColumn`, 24 by default: at or below it one
  // list, above it separate columns. The default 5-minute step gives 288.
  [`& .${xDatePickers.multiSectionDigitalClockSectionClasses.item}, & .${xDatePickers.digitalClockClasses.item}`]: clockItem(theme),
  /* --- Touch devices: the analog face in the modal --- */
  [`& .${xDatePickers.clockClasses.clock}`]: paired(theme, {
    backgroundColor: clockFace.background
  }),
  // The hand, and the dot it pivots on, both take the selected fill — the
  // face has exactly one selected value and the hand is what marks it.
  [`& .${xDatePickers.clockClasses.pin}, & .${xDatePickers.clockPointerClasses.root}`]: paired(theme, {
    backgroundColor: cell.selectedBackground
  }),
  // The ring at the end of the hand: on-colour ink inside, selected fill
  // around it, so the numeral it circles stays readable through the middle.
  [`& .${xDatePickers.clockPointerClasses.thumb}`]: paired(theme, {
    backgroundColor: cell.selectedInk,
    borderColor: cell.selectedBackground
  }),
  [`& .${xDatePickers.clockNumberClasses.root}`]: {
    ...cellType,
    ...paired(theme, { color: cell.ink }),
    [`&.${xDatePickers.clockNumberClasses.selected}`]: paired(theme, {
      color: cell.selectedInk
    }),
    [`&.${xDatePickers.clockNumberClasses.disabled}`]: paired(theme, {
      color: cell.disabledInk
    })
  },
  // AM / PM on the face itself, which only renders when the caller sets
  // `ampmInClock` — the mobile default puts the meridiem in the toolbar
  // instead, and the toolbar is coloured by `panelSurface`.
  [`& .${xDatePickers.clockClasses.amButton}, & .${xDatePickers.clockClasses.pmButton}`]: {
    ...paired(theme, { color: cell.ink }),
    "&:hover": paired(theme, { backgroundColor: cell.hover }),
    [`&.${xDatePickers.clockClasses.selected}`]: {
      ...paired(theme, {
        backgroundColor: cell.selectedBackground,
        color: cell.selectedInk
      }),
      "&:hover": paired(theme, {
        backgroundColor: cell.selectedBackgroundHover,
        color: cell.selectedInk
      })
    }
  },
  [`& .${xDatePickers.clockClasses.meridiemText}`]: cellType,
  // The hours/minutes arrows above the face, which are MUI `IconButton`s
  // rather than the house one.
  [`& .${xDatePickers.timeClockClasses.arrowSwitcher} .${material.iconButtonClasses.root}`]: {
    ...paired(theme, { color: cell.glyph }),
    "&:hover": paired(theme, { backgroundColor: cell.hover }),
    [`&.${material.iconButtonClasses.disabled}`]: paired(theme, {
      color: cell.disabledInk
    })
  }
}));
var StyledTimePicker = styles.styled(xDatePickers.TimePicker, {
  shouldForwardProp: (prop) => prop !== "neofloStatus" && prop !== "neofloSize"
})(
  ({ theme, neofloStatus, neofloSize }) => pickerFieldStyles(theme, { status: neofloStatus, size: neofloSize })
);
var TimePicker = React47__namespace.forwardRef(
  function TimePicker2({
    status,
    size = "md",
    helperText,
    fullWidth,
    clearable,
    slots,
    slotProps,
    ...rest
  }, ref) {
    return /* @__PURE__ */ jsxRuntime.jsx(
      StyledTimePicker,
      {
        ref,
        neofloStatus: status,
        neofloSize: size,
        slots: {
          desktopPaper: PanelPaper2,
          mobilePaper: PanelPaper2,
          ...HOUSE_ICONS2,
          // Spread last so a caller replacing any slot — including the
          // paper or an icon — still wins.
          ...slots
        },
        slotProps: {
          ...slotProps,
          textField: mergeSlotProps(
            {
              error: status === "error",
              helperText,
              fullWidth,
              // `shrink` pins the label above the field and, with the
              // zeroed legend in the styles, keeps the notch closed.
              slotProps: {
                inputLabel: { shrink: true, disableAnimation: true }
              }
            },
            slotProps?.textField
          ),
          field: mergeSlotProps({ clearable }, slotProps?.field)
        },
        ...rest
      }
    );
  }
);
TimePicker.displayName = "TimePicker";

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
var SelectorFormControlLabel = styles.styled(material.FormControlLabel)(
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
var BOX_RADIUS_PX = 2;
var CHECK_GLYPH = {
  sm: {
    width: 7.2,
    height: 5.4,
    viewBox: "0 0 7.2 5.4",
    d: "M0.6 3L2.65717 4.6L6.6 0.6",
    strokeWidth: 1.2
  },
  md: {
    width: 9.5,
    height: 7.8375,
    viewBox: "0 0 9.5 7.8375",
    d: "M0.75 4.35L3.03572 6.75L8.75 0.75",
    strokeWidth: 1.5
  }
};
var DASH_GLYPH = {
  sm: {
    width: 7.5,
    height: 1.5,
    viewBox: "0 0 7.5 1.5",
    d: "M0.75 0.75H6.75",
    strokeWidth: 1.5
  },
  md: {
    width: 9.5,
    height: 1.5,
    viewBox: "0 0 9.5 1.5",
    d: "M0.75 0.75H8.75",
    strokeWidth: 1.5
  }
};
function CheckboxGlyph({ mark }) {
  return /* @__PURE__ */ jsxRuntime.jsx("span", { className: "NeofloCheckbox-box", children: mark && /* @__PURE__ */ jsxRuntime.jsx(
    "svg",
    {
      width: mark.width,
      height: mark.height,
      viewBox: mark.viewBox,
      fill: "none",
      "aria-hidden": "true",
      focusable: "false",
      children: /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          d: mark.d,
          stroke: "currentColor",
          strokeWidth: mark.strokeWidth,
          strokeLinecap: "round"
        }
      )
    }
  ) });
}
CheckboxGlyph.displayName = "CheckboxGlyph";
var StyledCheckbox = styles.styled(material.Checkbox, {
  shouldForwardProp: (prop) => prop !== "neofloSize"
})(({ theme, neofloSize }) => ({
  padding: selectorInsetPx(neofloSize),
  "& .NeofloCheckbox-box": {
    // `border-box`, so the ring eats into the 16 rather than adding to
    // it — the sheet's symbol measures 16 with its stroke already in it.
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: SELECTOR_SIZE_PX[neofloSize],
    height: SELECTOR_SIZE_PX[neofloSize],
    borderRadius: BOX_RADIUS_PX,
    borderWidth: SELECTOR_BORDER_WIDTH_PX,
    borderStyle: "solid",
    ...paired(theme, {
      backgroundColor: selectorTokens.restingFill,
      borderColor: selectorTokens.restingBorder
    })
  },
  "&:hover .NeofloCheckbox-box": paired(theme, {
    backgroundColor: selectorTokens.hoverFill,
    borderColor: selectorTokens.hoverBorder
  }),
  // Checked and indeterminate are one cell on the sheet: the box fills
  // with the accent and the mark changes from a tick to a dash. The
  // border takes the fill's own colour rather than being dropped, so the
  // box stays 16 across all six states instead of gaining back the two
  // pixels the ring was eating.
  [`&.Mui-checked .NeofloCheckbox-box,
    &.MuiCheckbox-indeterminate .NeofloCheckbox-box`]: paired(theme, {
    backgroundColor: selectorTokens.accent,
    borderColor: selectorTokens.accent,
    color: selectorTokens.onAccent
  }),
  // Last, so it outranks the hover and checked rules at equal
  // specificity. MUI already stops the pointer on a disabled control,
  // so the hover half is ordering rather than a live conflict.
  "&.Mui-disabled .NeofloCheckbox-box": paired(theme, {
    backgroundColor: selectorTokens.disabledFill,
    borderColor: selectorTokens.disabledBorder,
    color: selectorTokens.disabledMark
  })
}));
var Checkbox = React47__namespace.forwardRef(
  ({ label, size = "md", "aria-label": ariaLabel, ...rest }, ref) => {
    const control = /* @__PURE__ */ jsxRuntime.jsx(
      StyledCheckbox,
      {
        ref,
        neofloSize: size,
        icon: /* @__PURE__ */ jsxRuntime.jsx(CheckboxGlyph, {}),
        checkedIcon: /* @__PURE__ */ jsxRuntime.jsx(CheckboxGlyph, { mark: CHECK_GLYPH[size] }),
        indeterminateIcon: /* @__PURE__ */ jsxRuntime.jsx(CheckboxGlyph, { mark: DASH_GLYPH[size] }),
        slotProps: { input: { "aria-label": ariaLabel } },
        ...rest
      }
    );
    if (label === void 0 || label === null) {
      return control;
    }
    return /* @__PURE__ */ jsxRuntime.jsx(SelectorFormControlLabel, { control, label });
  }
);
Checkbox.displayName = "Checkbox";

// src/components/Filter/filterTokens.ts
var FILTER_RAIL_WIDTH_PX = 234;
var FILTER_PANE_WIDTH_PX = 360;
var FILTER_WIDTH_PX = FILTER_RAIL_WIDTH_PX + FILTER_PANE_WIDTH_PX;
var FILTER_BAR_HEIGHT_PX = 48;
var FILTER_BODY_HEIGHT_PX = 380;
var FILTER_ROW_HEIGHT_PX = 32;
var FILTER_INSET_PX = 16;
var FILTER_GAP_PX = spacing.component.sm;
var filterLabelType = typography.body.b1;
var filterTitleType = typography.headings.h6;
var OPTION_LIST_INSET_PX = FILTER_INSET_PX - selectorInsetPx("md");
var PaneBody = styles.styled("div")({
  display: "flex",
  flex: 1,
  flexDirection: "column",
  gap: FILTER_GAP_PX,
  // Without this a flex child refuses to shrink below its content, and
  // the list grows the panel instead of scrolling inside it.
  minHeight: 0,
  paddingBlock: FILTER_INSET_PX
});
PaneBody.displayName = "PaneBody";
var SearchRow = styles.styled("div")({
  paddingInline: FILTER_INSET_PX
});
SearchRow.displayName = "SearchRow";
var OptionList = styles.styled("ul")({
  display: "flex",
  flex: 1,
  flexDirection: "column",
  gap: 0,
  minHeight: 0,
  margin: 0,
  paddingBlock: 0,
  paddingInline: OPTION_LIST_INSET_PX,
  listStyle: "none",
  overflowY: "auto"
});
OptionList.displayName = "OptionList";
var OptionRow = styles.styled("li")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  borderRadius: radius.xs,
  "&:hover": paired(theme, {
    backgroundColor: surface.default.defaultHover
  }),
  // The label is the row: clicking anywhere along it should toggle, not
  // just the words themselves.
  "& .MuiFormControlLabel-root": { flex: 1, minWidth: 0 },
  "& .MuiFormControlLabel-label": { flex: 1, minWidth: 0 }
}));
OptionRow.displayName = "OptionRow";
var EmptyMessage = styles.styled("p")(({ theme }) => ({
  margin: 0,
  paddingInline: FILTER_INSET_PX,
  fontSize: filterLabelType.size,
  lineHeight: `${filterLabelType.leading}px`,
  letterSpacing: `${filterLabelType.letterSpacing}em`,
  ...paired(theme, { color: text.default.b3 })
}));
EmptyMessage.displayName = "EmptyMessage";
function FilterOptionPane({
  options,
  selected,
  onToggle,
  search,
  onSearchChange,
  searchPlaceholder,
  showSearch,
  noResultsLabel
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs(PaneBody, { children: [
    showSearch && /* @__PURE__ */ jsxRuntime.jsx(SearchRow, { children: /* @__PURE__ */ jsxRuntime.jsx(
      TextField,
      {
        fullWidth: true,
        value: search,
        placeholder: searchPlaceholder,
        onChange: (event) => onSearchChange(event.target.value),
        startAdornment: /* @__PURE__ */ jsxRuntime.jsx(react.MagnifyingGlassIcon, {})
      }
    ) }),
    options.length === 0 ? /* @__PURE__ */ jsxRuntime.jsx(EmptyMessage, { children: noResultsLabel }) : /* @__PURE__ */ jsxRuntime.jsx(OptionList, { children: options.map((option) => /* @__PURE__ */ jsxRuntime.jsx(OptionRow, { children: /* @__PURE__ */ jsxRuntime.jsx(
      Checkbox,
      {
        label: option.label,
        checked: selected.includes(option.value),
        disabled: option.disabled,
        onChange: () => onToggle(option.value)
      }
    ) }, option.value)) })
  ] });
}
FilterOptionPane.displayName = "FilterOptionPane";
function tabStyles(theme, isSelected) {
  const resting = {
    color: isSelected ? text.default.heading : text.default.b2
  };
  if (isSelected) {
    resting.backgroundColor = surface.layers.card3;
  }
  return {
    // Reserved so the literal holds in both schemes; `paired` only
    // writes a fill on the active row.
    backgroundColor: "transparent",
    fontWeight: isSelected ? fontWeights.medium : fontWeights.regular,
    ...paired(theme, resting),
    ...isSelected ? {} : {
      "&:hover": paired(theme, {
        backgroundColor: surface.default.defaultHover
      })
    },
    /*
     * Inset, unlike the house default. Rows stack flush at 32px with no
     * gap between them, so a 3px ring outside the box would paint over
     * the neighbours above and below rather than around this row.
     */
    "&.Mui-focusVisible": focusRing(theme, border.primary.focus, "inset")
  };
}
var StyledFilterTab = styles.styled(material.ButtonBase, {
  shouldForwardProp: (prop) => prop !== "neofloSelected"
})(({ theme, neofloSelected }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: spacing.component.xs,
  width: "100%",
  minHeight: FILTER_ROW_HEIGHT_PX,
  paddingInline: spacing.component.xs,
  borderRadius: radius.xs,
  fontFamily: fontFamilies.product.sans,
  fontSize: filterLabelType.size,
  lineHeight: `${filterLabelType.leading}px`,
  letterSpacing: `${filterLabelType.letterSpacing}em`,
  textAlign: "left",
  // The badge is part of the row's accessible name, not a control of its
  // own, so it must not draw its own pointer.
  "& .MuiChip-root": { cursor: "inherit" },
  ...tabStyles(theme, neofloSelected)
}));
var FilterTabLabel = styles.styled("span")({
  overflow: "hidden",
  textOverflow: "ellipsis",
  whiteSpace: "nowrap"
});
FilterTabLabel.displayName = "FilterTabLabel";
function FilterTab({
  label,
  count,
  selected,
  onSelect
}) {
  const hasCount = count !== void 0 && count > 0;
  return /* @__PURE__ */ jsxRuntime.jsxs(
    StyledFilterTab,
    {
      role: "tab",
      "aria-selected": selected,
      neofloSelected: selected,
      onClick: onSelect,
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(FilterTabLabel, { children: label }),
        hasCount && /* @__PURE__ */ jsxRuntime.jsx(
          Tag,
          {
            variant: selected ? "primary" : "secondary",
            component: "span",
            label: count
          }
        )
      ]
    }
  );
}
FilterTab.displayName = "FilterTab";
var RULE_WIDTH_PX = 1;
function rule(theme, side) {
  return {
    borderStyle: "solid",
    borderWidth: 0,
    [`border${side}Width`]: RULE_WIDTH_PX,
    ...paired(theme, { borderColor: border.layers.card2 })
  };
}
var BAR_ACTION_INSET_PX = FILTER_INSET_PX - spacing.component.xs;
var FilterPanel = styles.styled(material.Paper)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  width: FILTER_WIDTH_PX,
  maxWidth: "100%",
  overflow: "hidden",
  borderRadius: radius.lg,
  borderWidth: RULE_WIDTH_PX,
  borderStyle: "solid",
  boxShadow: elevation.medium,
  fontFamily: fontFamilies.product.sans,
  // MUI's `Paper` lightens itself in dark mode with a gradient keyed off
  // elevation; the surface token already carries the dark value.
  backgroundImage: "none",
  ...paired(theme, {
    backgroundColor: surface.layers.card2,
    borderColor: border.layers.card2
  })
}));
FilterPanel.displayName = "FilterPanel";
var FilterTopBar = styles.styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  gap: spacing.component.xs,
  minHeight: FILTER_BAR_HEIGHT_PX,
  paddingLeft: FILTER_INSET_PX,
  paddingRight: BAR_ACTION_INSET_PX,
  ...rule(theme, "Bottom")
}));
FilterTopBar.displayName = "FilterTopBar";
var FilterTitle = styles.styled("h2")(({ theme }) => ({
  margin: 0,
  fontSize: filterTitleType.size,
  fontWeight: fontWeights.medium,
  lineHeight: `${filterTitleType.leading}px`,
  letterSpacing: `${filterTitleType.letterSpacing}em`,
  ...paired(theme, { color: text.default.heading })
}));
FilterTitle.displayName = "FilterTitle";
var FilterBody = styles.styled("div")({
  display: "flex",
  height: FILTER_BODY_HEIGHT_PX,
  minHeight: 0
});
FilterBody.displayName = "FilterBody";
var FilterRail = styles.styled("div")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  flexShrink: 0,
  width: FILTER_RAIL_WIDTH_PX,
  paddingBlock: FILTER_GAP_PX,
  paddingInline: FILTER_INSET_PX,
  overflowY: "auto",
  ...rule(theme, "Right")
}));
FilterRail.displayName = "FilterRail";
var FilterPane = styles.styled("div")({
  display: "flex",
  flex: 1,
  flexDirection: "column",
  minWidth: 0,
  minHeight: 0
});
FilterPane.displayName = "FilterPane";
var FilterBottomBar = styles.styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  minHeight: FILTER_BAR_HEIGHT_PX,
  paddingInline: BAR_ACTION_INSET_PX,
  ...rule(theme, "Top")
}));
FilterBottomBar.displayName = "FilterBottomBar";

// src/components/Filter/filterSelection.ts
function withGroup(value, groupId, next) {
  const result = { ...value };
  if (next.length === 0) {
    delete result[groupId];
  } else {
    result[groupId] = next;
  }
  return result;
}
function toggleOption(value, groupId, optionValue) {
  const current = value[groupId] ?? [];
  const next = current.includes(optionValue) ? current.filter((entry) => entry !== optionValue) : [...current, optionValue];
  return withGroup(value, groupId, next);
}
function selectVisible(value, groupId, visible) {
  const current = value[groupId] ?? [];
  const additions = visible.filter((option) => !option.disabled).map((option) => option.value);
  return withGroup(value, groupId, [.../* @__PURE__ */ new Set([...current, ...additions])]);
}
function unselectVisible(value, groupId, visible) {
  const current = value[groupId] ?? [];
  const removals = new Set(visible.map((option) => option.value));
  return withGroup(
    value,
    groupId,
    current.filter((entry) => !removals.has(entry))
  );
}
function searchTextOf(option) {
  if (option.searchText !== void 0) {
    return option.searchText;
  }
  return typeof option.label === "string" ? option.label : "";
}
function matchesSearch(option, search) {
  const query = search.trim().toLowerCase();
  if (query === "") {
    return true;
  }
  return searchTextOf(option).toLowerCase().includes(query);
}
function countFor(group, value) {
  return group.count ?? (value[group.id]?.length ?? 0);
}
function countActiveFilters(groups, value) {
  return groups.reduce((total, group) => total + countFor(group, value), 0);
}
var DEFAULT_VALUE = {};
var DEFAULT_LABELS = {
  clearAll: "Clear all filter",
  selectAll: "Select all",
  clearGroup: "Clear all",
  noResults: "No matches"
};
var DEFAULT_ANCHOR_ORIGIN2 = {
  vertical: "bottom",
  horizontal: "left"
};
var DEFAULT_TRANSFORM_ORIGIN = {
  vertical: "top",
  horizontal: "left"
};
function originToCss(origin) {
  const axis = (value) => typeof value === "number" ? `${value}px` : value;
  return `${axis(origin.horizontal)} ${axis(origin.vertical)}`;
}
function useControllable(controlled, initial) {
  const [internal, setInternal] = React47__namespace.useState(initial);
  const isControlled = controlled !== void 0;
  const set = React47__namespace.useCallback(
    (next) => {
      if (!isControlled) {
        setInternal(next);
      }
    },
    [isControlled]
  );
  return [isControlled ? controlled : internal, set];
}
var Filter = React47__namespace.forwardRef(
  ({
    groups,
    value: valueProp,
    defaultValue = DEFAULT_VALUE,
    onChange,
    activeGroupId: activeGroupIdProp,
    defaultActiveGroupId,
    onActiveGroupChange,
    onClearAll,
    title = "Filter",
    labels,
    anchorEl,
    open,
    onClose,
    anchorOrigin = DEFAULT_ANCHOR_ORIGIN2,
    transformOrigin = DEFAULT_TRANSFORM_ORIGIN,
    ...rest
  }, ref) => {
    const strings = { ...DEFAULT_LABELS, ...labels };
    const firstGroupId = groups[0]?.id ?? "";
    const [value, setValue] = useControllable(valueProp, defaultValue);
    const [activeGroupId, setActiveGroupId] = useControllable(
      activeGroupIdProp,
      defaultActiveGroupId ?? firstGroupId
    );
    const [searchState, setSearchState] = React47__namespace.useState({
      groupId: activeGroupId,
      text: ""
    });
    const search = searchState.groupId === activeGroupId ? searchState.text : "";
    const activeGroup = groups.find((group) => group.id === activeGroupId) ?? groups[0];
    const options = activeGroup?.options ?? [];
    const visible = options.filter((option) => matchesSearch(option, search));
    const selected = activeGroup ? value[activeGroup.id] ?? [] : [];
    const hasSelection = groups.some((group) => countFor(group, value) > 0);
    function commit(next) {
      setValue(next);
      onChange?.(next);
    }
    function handleActiveGroupChange(groupId) {
      setActiveGroupId(groupId);
      onActiveGroupChange?.(groupId);
    }
    function handleClearAll() {
      commit(DEFAULT_VALUE);
      onClearAll?.();
    }
    const showBulkActions = activeGroup !== void 0 && activeGroup.content === void 0 && !activeGroup.disableBulkActions;
    const panel2 = /* @__PURE__ */ jsxRuntime.jsxs(FilterPanel, { ref, elevation: 0, ...rest, children: [
      /* @__PURE__ */ jsxRuntime.jsxs(FilterTopBar, { children: [
        /* @__PURE__ */ jsxRuntime.jsx(FilterTitle, { children: title }),
        /* @__PURE__ */ jsxRuntime.jsx(
          Button,
          {
            size: "sm",
            variant: "secondary",
            appearance: "text",
            disabled: !hasSelection,
            onClick: handleClearAll,
            children: strings.clearAll
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntime.jsxs(FilterBody, { children: [
        /* @__PURE__ */ jsxRuntime.jsx(FilterRail, { role: "tablist", "aria-orientation": "vertical", children: groups.map((group) => /* @__PURE__ */ jsxRuntime.jsx(
          FilterTab,
          {
            label: group.label,
            count: countFor(group, value),
            selected: group.id === activeGroup?.id,
            onSelect: () => handleActiveGroupChange(group.id)
          },
          group.id
        )) }),
        /* @__PURE__ */ jsxRuntime.jsxs(FilterPane, { role: "tabpanel", "aria-label": activeGroup?.label, children: [
          activeGroup?.content ?? /* @__PURE__ */ jsxRuntime.jsx(
            FilterOptionPane,
            {
              options: visible,
              selected,
              onToggle: (optionValue) => {
                if (activeGroup) {
                  commit(toggleOption(value, activeGroup.id, optionValue));
                }
              },
              search,
              onSearchChange: (text2) => setSearchState({ groupId: activeGroupId, text: text2 }),
              searchPlaceholder: activeGroup?.searchPlaceholder ?? `Search ${activeGroup?.label ?? ""}`.trim(),
              showSearch: activeGroup !== void 0 && !activeGroup.disableSearch,
              noResultsLabel: strings.noResults
            }
          ),
          showBulkActions && /* @__PURE__ */ jsxRuntime.jsxs(FilterBottomBar, { children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              Button,
              {
                size: "sm",
                variant: "secondary",
                appearance: "text",
                disabled: visible.length === 0,
                onClick: () => commit(selectVisible(value, activeGroup.id, visible)),
                children: strings.selectAll
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              Button,
              {
                size: "sm",
                variant: "secondary",
                appearance: "text",
                disabled: selected.length === 0,
                onClick: () => commit(unselectVisible(value, activeGroup.id, visible)),
                children: strings.clearGroup
              }
            )
          ] })
        ] })
      ] })
    ] });
    if (anchorEl === void 0) {
      return panel2;
    }
    return /* @__PURE__ */ jsxRuntime.jsx(
      material.Popover,
      {
        open: open ?? false,
        anchorEl,
        onClose,
        anchorOrigin,
        transformOrigin,
        slotProps: {
          paper: {
            elevation: 0,
            sx: {
              // The panel is the surface. MUI's own paper would
              // otherwise draw a second one behind it — its own fill,
              // its own elevation shadow, and square corners poking out
              // past our 16px ones.
              backgroundColor: "transparent",
              backgroundImage: "none",
              boxShadow: "none",
              borderRadius: `${radius.lg}px`,
              overflow: "visible",
              /*
               * The corner the panel grows from, pinned.
               *
               * MUI writes `transform-origin` inline from
               * `transformOrigin`, then *moves* it whenever it nudges a
               * panel back inside the viewport, so the growth keeps
               * pointing at the anchor. For a 594px panel near the right
               * edge that shift is a few hundred pixels, which lands the
               * origin near the middle and reads as the panel inflating
               * out of nowhere. Pinning it keeps the animation starting
               * at the corner that was asked for. `!important` because
               * MUI's value is an inline style, which `sx` cannot
               * otherwise outrank.
               */
              transformOrigin: `${originToCss(transformOrigin)} !important`
            }
          }
        },
        children: panel2
      }
    );
  }
);
Filter.displayName = "Filter";
var DOT_GAP_PX = 2;
function dotSizePx(size) {
  return SELECTOR_SIZE_PX[size] - 2 * (SELECTOR_BORDER_WIDTH_PX + DOT_GAP_PX);
}
function RadioGlyph() {
  return /* @__PURE__ */ jsxRuntime.jsx("span", { className: "NeofloRadio-ring", children: /* @__PURE__ */ jsxRuntime.jsx("span", { className: "NeofloRadio-dot" }) });
}
RadioGlyph.displayName = "RadioGlyph";
var ringGlyph = /* @__PURE__ */ jsxRuntime.jsx(RadioGlyph, {});
var StyledRadio = styles.styled(material.Radio, {
  shouldForwardProp: (prop) => prop !== "neofloSize"
})(({ theme, neofloSize }) => ({
  padding: selectorInsetPx(neofloSize),
  "& .NeofloRadio-ring": {
    // `border-box`, so the 1px stroke eats into the 16 rather than
    // adding to it — Figma strokes inside the frame, and the sheet's
    // symbol measures 16 with the ring already in it.
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: SELECTOR_SIZE_PX[neofloSize],
    height: SELECTOR_SIZE_PX[neofloSize],
    borderRadius: "50%",
    borderWidth: SELECTOR_BORDER_WIDTH_PX,
    borderStyle: "solid",
    ...paired(theme, {
      backgroundColor: selectorTokens.restingFill,
      borderColor: selectorTokens.restingBorder
    })
  },
  // The dot grows in and shrinks out, on MUI's own curve for exactly
  // this — `easeIn` on the way out, `easeOut` on the way in, both at
  // `shortest`, which is what `RadioButtonIcon` uses. The library adds
  // no motion of its own (DESIGNER_QUESTIONS.md #25), and this is not
  // an addition: it is the animation a MUI radio already had, kept
  // through the change of glyph.
  "& .NeofloRadio-dot": {
    width: dotSizePx(neofloSize),
    height: dotSizePx(neofloSize),
    borderRadius: "50%",
    transform: "scale(0)",
    transition: theme.transitions.create("transform", {
      easing: theme.transitions.easing.easeIn,
      duration: theme.transitions.duration.shortest
    }),
    ...paired(theme, { backgroundColor: selectorTokens.accent })
  },
  "&.Mui-checked .NeofloRadio-dot": {
    transform: "scale(1)",
    transition: theme.transitions.create("transform", {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.shortest
    })
  },
  // Hover and selected are one cell on the sheet — the ring steps up a
  // rung and the surface behind it tints — so a selected radio and a
  // hovered one are the same ring, and the dot is the only thing that
  // says which is which. Unlike the checkbox, the fill never goes solid:
  // a ring with a hole in it is what makes a radio a radio.
  "&:hover .NeofloRadio-ring, &.Mui-checked .NeofloRadio-ring": paired(theme, {
    backgroundColor: selectorTokens.hoverFill,
    borderColor: selectorTokens.hoverBorder
  }),
  // Last, so it outranks the hover rule above at the same specificity.
  // MUI already stops the pointer on a disabled control, so this is
  // ordering rather than a live conflict.
  "&.Mui-disabled .NeofloRadio-ring": paired(theme, {
    backgroundColor: selectorTokens.disabledFill,
    borderColor: selectorTokens.disabledBorder
  }),
  "&.Mui-disabled .NeofloRadio-dot": paired(theme, {
    backgroundColor: selectorTokens.disabledMark
  })
}));
var Radio = React47__namespace.forwardRef(
  ({ label, size = "md", "aria-label": ariaLabel, ...rest }, ref) => {
    const control = /* @__PURE__ */ jsxRuntime.jsx(
      StyledRadio,
      {
        ref,
        neofloSize: size,
        icon: ringGlyph,
        checkedIcon: ringGlyph,
        slotProps: { input: { "aria-label": ariaLabel } },
        ...rest
      }
    );
    if (label === void 0 || label === null) {
      return control;
    }
    return /* @__PURE__ */ jsxRuntime.jsx(SelectorFormControlLabel, { control, label });
  }
);
Radio.displayName = "Radio";
var RadioGroup = React47__namespace.forwardRef(
  (props, ref) => /* @__PURE__ */ jsxRuntime.jsx(material.RadioGroup, { ref, ...props })
);
RadioGroup.displayName = "RadioGroup";
var THUMB_SIZE_PX = 16;
var TRACK_WIDTH_PX = 28;
var TRACK_HEIGHT_PX = 12;
var SWITCH_BASE_PADDING_PX = 7;
var THUMB_OVERHANG_PX = (THUMB_SIZE_PX - TRACK_HEIGHT_PX) / 2;
var ROOT_PADDING_X_PX = SWITCH_BASE_PADDING_PX + THUMB_OVERHANG_PX;
var ROOT_PADDING_Y_PX = SWITCH_BASE_PADDING_PX + THUMB_OVERHANG_PX;
var ROOT_WIDTH_PX = TRACK_WIDTH_PX + ROOT_PADDING_X_PX * 2;
var ROOT_HEIGHT_PX = TRACK_HEIGHT_PX + ROOT_PADDING_Y_PX * 2;
var CHECKED_TRANSLATE_X_PX = ROOT_WIDTH_PX - THUMB_SIZE_PX - SWITCH_BASE_PADDING_PX * 2;
var StyledSwitch = styles.styled(material.Switch)(({ theme }) => ({
  width: ROOT_WIDTH_PX,
  height: ROOT_HEIGHT_PX,
  padding: `${ROOT_PADDING_Y_PX}px ${ROOT_PADDING_X_PX}px`,
  [`& .${material.switchClasses.switchBase}`]: {
    padding: SWITCH_BASE_PADDING_PX
  },
  [`& .${material.switchClasses.track}`]: {
    opacity: 1,
    ...paired(theme, { backgroundColor: surface.default.defaultPressed })
  },
  [`& .${material.switchClasses.thumb}`]: {
    width: THUMB_SIZE_PX,
    height: THUMB_SIZE_PX,
    ...paired(theme, {
      backgroundColor: surface.default.default,
      borderColor: border.primary.defaultHover
    })
  },
  /*
   * MUI's own switchBase carries an unconditional
   * `&.checked {transform:translateX(20px)}`, declared directly on
   * switchBase's own generated class — an equal-specificity tie
   * against a same-shape selector here, which resolved in MUI's
   * favour in earlier testing (its default 20px overshot a narrower
   * root and clipped the thumb behind `overflow: hidden`). Repeating
   * `.switchBase` below adds one more class than MUI's own rule can
   * match, so this wins outright regardless of stylesheet insertion
   * order.
   */
  [`& .${material.switchClasses.switchBase}.${material.switchClasses.checked}`]: {
    transform: `translateX(${CHECKED_TRANSLATE_X_PX}px)`
  },
  /*
   * MUI's own switchBase carries an unconditional
   * `&.checked + .track {opacity:.5}` (and the disabled equivalent),
   * declared directly on switchBase's own generated class — an
   * equal-specificity tie against a same-shape selector here that
   * resolved in MUI's favour in testing, leaving the checked/disabled
   * track visibly washed out. Repeating `.switchBase` in the selectors
   * below adds one more class than MUI's own rule can match, so these
   * win outright instead of depending on stylesheet insertion order.
   * Checked is declared before disabled so a disabled + checked switch
   * falls through to the muted disabled colours instead of the primary
   * ones (both ties on specificity; later wins).
   */
  [`& .${material.switchClasses.switchBase}.${material.switchClasses.checked} + .${material.switchClasses.track}`]: {
    opacity: 1,
    ...paired(theme, { backgroundColor: surface.primary.defaultPressed })
  },
  [`& .${material.switchClasses.switchBase}.${material.switchClasses.checked} .${material.switchClasses.thumb}`]: paired(theme, {
    backgroundColor: surface.primary.defaultHover,
    borderColor: surface.soft.defaultPressed
  }),
  [`& .${material.switchClasses.switchBase}.${material.switchClasses.disabled} + .${material.switchClasses.track}`]: {
    opacity: 1,
    ...paired(theme, { backgroundColor: surface.default.defaultPressed })
  },
  [`& .${material.switchClasses.switchBase}.${material.switchClasses.disabled} .${material.switchClasses.thumb}`]: {
    ...paired(theme, { backgroundColor: border.default.defaultHover }),
    borderColor: "transparent"
  }
}));
var Switch = React47__namespace.forwardRef(
  ({ label, "aria-label": ariaLabel, ...rest }, ref) => {
    const control = /* @__PURE__ */ jsxRuntime.jsx(
      StyledSwitch,
      {
        ref,
        color: "default",
        slotProps: { input: { "aria-label": ariaLabel } },
        ...rest
      }
    );
    if (label === void 0 || label === null) {
      return control;
    }
    return /* @__PURE__ */ jsxRuntime.jsx(SelectorFormControlLabel, { control, label });
  }
);
Switch.displayName = "Switch";
var muiSizeMap2 = {
  sm: "small",
  md: "medium"
};
var StyledSlider = styles.styled(material.Slider)(({ theme }) => ({
  /*
   * The unfilled bar. `border.default.default` rather than the
   * `surface.default.defaultPressed` that `Switch`'s off-track uses:
   * the two are the same grey in light mode, but the surface token
   * resolves to grey/900 in dark, which all but disappears against a
   * card. A switch can afford that — its thumb still marks the control
   * — but the rail is the only thing telling you how long a slider's
   * scale is, so it has to stay visible in both schemes.
   */
  [`& .${material.sliderClasses.rail}`]: {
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
  [`& .${material.sliderClasses.track}`]: paired(theme, {
    backgroundColor: surface.primary.default,
    borderColor: surface.primary.default
  }),
  [`& .${material.sliderClasses.thumb}`]: paired(theme, {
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
  [`&.${material.sliderClasses.trackInverted} .${material.sliderClasses.rail}`]: paired(theme, {
    backgroundColor: surface.primary.default
  }),
  [`&.${material.sliderClasses.trackInverted} .${material.sliderClasses.track}`]: paired(theme, {
    backgroundColor: surface.primary.defaultPressed,
    borderColor: surface.primary.defaultPressed
  }),
  /*
   * MUI's bubble is `grey[600]` with white text in both schemes, which
   * inverts badly on a dark page. The `card4OnColor` surface is the
   * design system's inverse layer and flips with the scheme, so the
   * bubble stays legible in both. Its arrow inherits the fill.
   */
  [`& .${material.sliderClasses.valueLabel}`]: {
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
  [`&.${material.sliderClasses.disabled} .${material.sliderClasses.rail}`]: paired(theme, {
    // One rung dimmer than the resting rail in both schemes, so a
    // disabled slider recedes rather than just losing its colour.
    backgroundColor: surface.disabled.default
  }),
  [`&.${material.sliderClasses.disabled} .${material.sliderClasses.track}`]: paired(theme, {
    backgroundColor: border.default.defaultHover,
    borderColor: border.default.defaultHover
  }),
  [`&.${material.sliderClasses.disabled} .${material.sliderClasses.thumb}`]: paired(theme, {
    backgroundColor: border.default.defaultHover
  })
}));
var Slider = React47__namespace.forwardRef(
  ({ size = "md", ...rest }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
    StyledSlider,
    {
      ref,
      ...rest,
      color: "primary",
      orientation: "horizontal",
      size: muiSizeMap2[size]
    }
  )
);
Slider.displayName = "Slider";
var ToggleButtonGroupContext = React47__namespace.createContext({});

// src/components/ToggleButton/toggleButtonTokens.ts
var muiColorMap3 = {
  secondary: "standard",
  primary: "primary",
  success: "success",
  error: "error",
  warning: "warning",
  information: "info"
};
var muiSizeMap3 = {
  sm: "small",
  md: "medium"
};
var TOGGLE_PADDING_PX = spacing.component.xs;
var glyphSizePx = {
  md: 20,
  sm: 16
};
var labelType = {
  md: typography.body.b1,
  sm: typography.body.b2
};
var TOGGLE_BORDER_TOKEN = border.layers.card1;
var UNSELECTED_INK = icon.default.subtle;
var HOVER_BG = surface.layers.card2;
var PRESSED_BG = surface.layers.card3;
var roleTokens6 = {
  secondary: {
    selectedBg: surface.layers.card2,
    selectedBgHover: surface.layers.card3,
    selectedInk: icon.default.b1,
    focusRing: border.default.defaultPressed
  },
  primary: {
    selectedBg: surface.primary.subtle,
    selectedBgHover: surface.primary.subtleHover,
    selectedInk: icon.primary[2],
    focusRing: border.primary.focus
  },
  success: {
    selectedBg: surface.success.subtle,
    selectedBgHover: surface.success.subtleHover,
    selectedInk: icon.success[2],
    focusRing: border.success.focus
  },
  error: {
    selectedBg: surface.error.subtle,
    selectedBgHover: surface.error.subtleHover,
    selectedInk: icon.error[2],
    focusRing: border.error.focus
  },
  warning: {
    selectedBg: surface.warning.subtle,
    selectedBgHover: surface.warning.subtleHover,
    selectedInk: icon.warning[2],
    focusRing: border.warning.focus
  },
  information: {
    selectedBg: surface.information.subtle,
    selectedBgHover: surface.information.subtleHover,
    selectedInk: icon.information[2],
    focusRing: border.information.focus
  }
};
var SEGMENTED = {
  /** Track inset — `Scale/50`, which has no rung on the component ladder. */
  trackInsetPx: 2,
  trackGapPx: spacing.component.xxs,
  trackBg: surface.layers.card3,
  trackBorder: border.layers.card3,
  paddingBlockPx: spacing.component.xxs,
  paddingInlinePx: spacing.component.xs,
  gapPx: spacing.component.xs,
  glyphPx: 14,
  label: typography.body.b2,
  /** Sans/B2/Medium's -1%, on the selected label only. */
  selectedTrackingEm: -0.01,
  ink: text.default.b3,
  selectedInk: text.default.b1,
  thumbBg: surface.layers.page,
  thumbBorder: border.layers.card3,
  /**
   * Composed, not transcribed — the component draws only `Default` and
   * `Active`. Under the pointer an off button's label steps one rung
   * toward the selected ink, and held it reaches it; the thumb stays the
   * one signal for "on", so nothing but the selected button is filled.
   */
  hoverInk: text.default.b2,
  pressedInk: text.default.b1,
  focusRing: border.default.defaultPressed
};
function sizeStyles4(size) {
  const type = labelType[size];
  const glyph2 = glyphSizePx[size];
  return {
    padding: TOGGLE_PADDING_PX - OUTLINE_BORDER_WIDTH_PX,
    // 4px (`Scale/100`), following `Button` — the two are the same class
    // of control and a toggle sits beside a button often enough that a
    // half-step difference in corner reads as a bug (#57).
    borderRadius: radius.xs,
    borderWidth: OUTLINE_BORDER_WIDTH_PX,
    borderStyle: "solid",
    // Only reached by a toggle holding both a glyph and a label, which
    // Figma does not draw. `Tag` spaces its icon from its label the
    // same way.
    gap: spacing.component.xxs,
    fontFamily: fontFamilies.product.sans,
    fontWeight: fontWeights.medium,
    fontSize: type.size,
    lineHeight: `${type.leading}px`,
    letterSpacing: `${type.letterSpacing}em`,
    // Direct children only, so a nested glyph inside a label keeps its
    // own size.
    "& > svg": { width: glyph2, height: glyph2 }
  };
}
function stateStyles(theme, color, appearance) {
  const role = roleTokens6[color];
  const bordered = appearance === "outline";
  const rest = { color: UNSELECTED_INK };
  const disabled = { color: text.disabled.default };
  if (bordered) {
    rest.borderColor = TOGGLE_BORDER_TOKEN;
    disabled.borderColor = border.disabled.default;
  }
  return {
    backgroundColor: "transparent",
    // A literal, so `text` stays borderless in *both* schemes rather
    // than only in light. `outline` overwrites it from the token above.
    borderColor: "transparent",
    ...paired(theme, rest),
    "&:hover": paired(theme, { backgroundColor: HOVER_BG }),
    "&:active": paired(theme, { backgroundColor: PRESSED_BG }),
    // Ring only. Filling on focus would make a focused toggle look
    // selected, which is the one thing this control cannot afford.
    "&.Mui-focusVisible": focusRing(theme, role.focusRing),
    [`&.${material.toggleButtonClasses.selected}`]: {
      ...paired(theme, {
        backgroundColor: role.selectedBg,
        color: role.selectedInk
      }),
      "&:hover": paired(theme, { backgroundColor: role.selectedBgHover }),
      "&:active": paired(theme, { backgroundColor: role.selectedBgHover }),
      "&.Mui-focusVisible": pairedFocusRing(
        theme,
        { backgroundColor: role.selectedBgHover },
        role.focusRing
      )
    },
    [`&.${material.toggleButtonClasses.disabled}`]: {
      backgroundColor: "transparent",
      borderColor: "transparent",
      ...paired(theme, disabled)
    },
    // A disabled toggle that is still on keeps a fill, or it would read
    // as off. One class more specific than the rule above, so it wins
    // whichever order Emotion emits them in.
    [`&.${material.toggleButtonClasses.disabled}.${material.toggleButtonClasses.selected}`]: paired(theme, { backgroundColor: surface.disabled.default })
  };
}
function segmentedStyles(theme) {
  const label = SEGMENTED.label;
  return {
    "&&": {
      // The border is reserved at rest so selecting a button does not
      // move it, and comes out of the padding — Figma strokes inside the
      // 24px box. 3 + 1 + 16 + 1 + 3 = 24.
      paddingBlock: SEGMENTED.paddingBlockPx - OUTLINE_BORDER_WIDTH_PX,
      paddingInline: SEGMENTED.paddingInlinePx - OUTLINE_BORDER_WIDTH_PX,
      border: `${OUTLINE_BORDER_WIDTH_PX}px solid transparent`,
      borderRadius: radius.xs,
      gap: SEGMENTED.gapPx,
      fontFamily: fontFamilies.product.sans,
      fontWeight: fontWeights.regular,
      fontSize: label.size,
      lineHeight: `${label.leading}px`,
      letterSpacing: `${label.letterSpacing}em`,
      // MUI's `button` ramp uppercases; the design's labels keep their
      // case, and a unit like `7d` means something else as `7D`.
      textTransform: "none",
      whiteSpace: "nowrap",
      backgroundColor: "transparent",
      "& > svg": { width: SEGMENTED.glyphPx, height: SEGMENTED.glyphPx },
      ...paired(theme, { color: SEGMENTED.ink }),
      "&:hover": {
        backgroundColor: "transparent",
        ...paired(theme, { color: SEGMENTED.hoverInk })
      },
      "&:active": paired(theme, { color: SEGMENTED.pressedInk }),
      "&.Mui-focusVisible": focusRing(theme, SEGMENTED.focusRing),
      [`&.${material.toggleButtonClasses.selected}`]: {
        fontWeight: fontWeights.medium,
        letterSpacing: `${SEGMENTED.selectedTrackingEm}em`,
        ...paired(theme, {
          backgroundColor: SEGMENTED.thumbBg,
          borderColor: SEGMENTED.thumbBorder,
          color: SEGMENTED.selectedInk
        }),
        // The thumb is already the strongest state a button can reach,
        // so the pointer leaves it alone.
        "&:hover": paired(theme, {
          backgroundColor: SEGMENTED.thumbBg,
          color: SEGMENTED.selectedInk
        })
      },
      [`&.${material.toggleButtonClasses.disabled}`]: paired(theme, {
        color: text.disabled.default
      }),
      // A disabled button that is still on keeps its thumb, or it would
      // read as off; only the ink and the hairline go grey.
      [`&.${material.toggleButtonClasses.disabled}.${material.toggleButtonClasses.selected}`]: paired(theme, {
        borderColor: border.disabled.default,
        color: text.disabled.default
      })
    }
  };
}
var StyledToggleButton = styles.styled(material.ToggleButton, {
  shouldForwardProp: (prop) => prop !== "neofloColor" && prop !== "neofloSize" && prop !== "neofloAppearance"
})(
  ({ theme, neofloColor, neofloSize, neofloAppearance }) => neofloAppearance === "segmented" ? segmentedStyles(theme) : {
    ...sizeStyles4(neofloSize),
    ...stateStyles(theme, neofloColor, neofloAppearance)
  }
);
var ToggleButton = React47__namespace.forwardRef(({ color, size, appearance, ...rest }, ref) => {
  const group = React47__namespace.useContext(ToggleButtonGroupContext);
  const resolvedColor = color ?? group.color ?? "secondary";
  const resolvedSize = size ?? group.size ?? "md";
  const resolvedAppearance = appearance ?? group.appearance ?? "outline";
  return /* @__PURE__ */ jsxRuntime.jsx(
    StyledToggleButton,
    {
      ref,
      color: muiColorMap3[resolvedColor],
      size: muiSizeMap3[resolvedSize],
      neofloColor: resolvedColor,
      neofloSize: resolvedSize,
      neofloAppearance: resolvedAppearance,
      ...rest
    }
  );
});
ToggleButton.displayName = "ToggleButton";
var ungroupedChildren = {
  [[
    `& .${material.toggleButtonGroupClasses.firstButton}`,
    `& .${material.toggleButtonGroupClasses.middleButton}`,
    `& .${material.toggleButtonGroupClasses.lastButton}`
  ].join(", ")]: {
    borderRadius: radius.xs,
    marginLeft: 0,
    marginTop: 0
  }
};
function segmentedTrackStyles(theme) {
  const adjacentSelected = `& .${material.toggleButtonGroupClasses.grouped}.${material.toggleButtonClasses.selected} + .${material.toggleButtonGroupClasses.grouped}.${material.toggleButtonClasses.selected}`;
  return {
    borderRadius: radius.xs,
    gap: SEGMENTED.trackGapPx,
    padding: SEGMENTED.trackInsetPx - OUTLINE_BORDER_WIDTH_PX,
    border: `${OUTLINE_BORDER_WIDTH_PX}px solid`,
    ...paired(theme, {
      backgroundColor: SEGMENTED.trackBg,
      borderColor: SEGMENTED.trackBorder
    }),
    ...ungroupedChildren,
    [adjacentSelected]: {
      borderWidth: OUTLINE_BORDER_WIDTH_PX,
      borderStyle: "solid",
      marginLeft: 0,
      marginTop: 0,
      ...paired(theme, { borderColor: SEGMENTED.thumbBorder })
    }
  };
}
var StyledToggleButtonGroup = styles.styled(material.ToggleButtonGroup, {
  shouldForwardProp: (prop) => prop !== "neofloAppearance"
})(({ theme, neofloAppearance }) => {
  if (neofloAppearance === "segmented") {
    return segmentedTrackStyles(theme);
  }
  const base = { borderRadius: radius.xs };
  if (neofloAppearance !== "text") {
    return base;
  }
  return {
    ...base,
    gap: spacing.component.xxs,
    ...ungroupedChildren
  };
});
var ToggleButtonGroup = React47__namespace.forwardRef(
  ({ color = "secondary", size = "md", appearance = "outline", ...rest }, ref) => {
    const groupDefaults = React47__namespace.useMemo(
      () => ({ color, size, appearance }),
      [color, size, appearance]
    );
    return /* @__PURE__ */ jsxRuntime.jsx(ToggleButtonGroupContext.Provider, { value: groupDefaults, children: /* @__PURE__ */ jsxRuntime.jsx(
      StyledToggleButtonGroup,
      {
        ref,
        color: muiColorMap3[color],
        size: muiSizeMap3[size],
        neofloAppearance: appearance,
        ...rest
      }
    ) });
  }
);
ToggleButtonGroup.displayName = "ToggleButtonGroup";

// src/components/Accordion/accordionTokens.ts
var ACCORDION_PADDING_PX = 16;
var ACCORDION_GAP_PX = spacing.component.xs;
var ACCORDION_BORDER_WIDTH_PX = 1;
var EXPAND_ICON_SIZE_PX = 16;
var accordionType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.regular,
  fontSize: typography.body.b1.size,
  lineHeight: `${typography.body.b1.leading}px`,
  letterSpacing: `${typography.body.b1.letterSpacing}em`
};
var StyledAccordion = styles.styled(material.Accordion)(({ theme }) => ({
  ...paired(theme, {
    backgroundColor: surface.layers.card1,
    borderBottomColor: border.layers.card1
  }),
  borderBottomStyle: "solid",
  borderBottomWidth: ACCORDION_BORDER_WIDTH_PX,
  boxShadow: "none",
  backgroundImage: "none",
  // MUI's separator, disabled — see the header comment.
  "&::before": { display: "none" },
  // Undoes `action.disabledBackground`. Same specificity as MUI's rule,
  // and `styled(MuiAccordion)` merges the wrapper's declarations after
  // MUI's own into one class, so this wins on order.
  [`&.${material.accordionClasses.disabled}`]: paired(theme, {
    backgroundColor: surface.layers.card1
  })
}));
var AccordionBase = React47__namespace.forwardRef(function Accordion(props, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(StyledAccordion, { ref, ...props, square: true, disableGutters: true });
});
AccordionBase.displayName = "Accordion";
var Accordion2 = AccordionBase;
var AccordionActions = styles.styled(material.AccordionActions)({
  padding: `0 ${ACCORDION_PADDING_PX}px ${ACCORDION_PADDING_PX}px`
});
AccordionActions.displayName = "AccordionActions";
var AccordionDetails = styles.styled(material.AccordionDetails)(({ theme }) => ({
  ...accordionType,
  padding: `0 ${ACCORDION_PADDING_PX}px ${ACCORDION_PADDING_PX}px`,
  ...paired(theme, { color: text.default.b2 })
}));
AccordionDetails.displayName = "AccordionDetails";
var StyledAccordionSummary = styles.styled(material.AccordionSummary)(({ theme }) => ({
  ...accordionType,
  padding: ACCORDION_PADDING_PX,
  gap: ACCORDION_GAP_PX,
  // MUI floors the row at 48px — 4px taller than the design's closed
  // item on its own, before the padding is counted.
  minHeight: 0,
  ...paired(theme, { color: text.default.b1 }),
  transition: theme.transitions.create(
    ["padding-bottom", "background-color"],
    { duration: theme.transitions.duration.shortest }
  ),
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
  "&:hover": paired(theme, { backgroundColor: surface.layers.card2 }),
  "&:active": paired(theme, { backgroundColor: surface.layers.card3 }),
  [`&.${material.accordionSummaryClasses.focusVisible}`]: pairedFocusRing(
    theme,
    { backgroundColor: surface.layers.card2 },
    border.default.defaultPressed,
    "inset"
  ),
  [`&.${material.accordionSummaryClasses.expanded}`]: {
    paddingBottom: ACCORDION_GAP_PX
  },
  [`&.${material.accordionSummaryClasses.disabled}`]: {
    opacity: 1,
    ...paired(theme, { color: text.disabled.default })
  },
  // MUI's content carries 12px vertical margins that grow to 20px when
  // expanded, on top of the row's own padding. The design's spacing is
  // all padding, so the margins go.
  [`& .${material.accordionSummaryClasses.content}`]: {
    margin: 0,
    // Figma gives the title `word-break: break-word` over a `min-width`
    // floor, so a long title wraps inside the row instead of pushing the
    // caret out of it.
    minWidth: 0,
    wordBreak: "break-word",
    [`&.${material.accordionSummaryClasses.expanded}`]: { margin: 0 }
  },
  // MUI paints the caret from `palette.action.active`; the design names
  // `icon/default/b1`, the same value as the title. `flex-shrink` is
  // Figma's `shrink-0` — without it a wrapping title squashes the glyph.
  [`& .${material.accordionSummaryClasses.expandIconWrapper}`]: {
    flexShrink: 0,
    ...paired(theme, { color: icon.default.b1 })
  }
}));
var AccordionSummaryBase = React47__namespace.forwardRef(function AccordionSummary({
  expandIcon = /* @__PURE__ */ jsxRuntime.jsx(react.CaretDownIcon, { size: EXPAND_ICON_SIZE_PX }),
  ...rest
}, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(StyledAccordionSummary, { ref, expandIcon, ...rest });
});
AccordionSummaryBase.displayName = "AccordionSummary";
var AccordionSummary2 = AccordionSummaryBase;
var TabsContext = React47__namespace.createContext({});

// src/components/Tabs/tabTokens.ts
var TAB_PADDING_BLOCK_PX = spacing.component.sm;
var TAB_PADDING_INLINE_PX = 16;
var TAB_COUNT_GAP_PX = spacing.component.sm;
var TAB_LABEL_LEADING_PX = 20;
var labelType2 = typography.headings.h6;
var TABS_HEIGHT_PX = TAB_LABEL_LEADING_PX + TAB_PADDING_BLOCK_PX * 2;
var TAB_LIST_GAP_PX = 0;
var INDICATOR_WIDTH_PX = 1;
var RULE_WIDTH_PX2 = 1;
var labelWeight = "regular";
var ink = {
  /** `text/default/heading` — the darkest rung, on the selected tab. */
  selected: text.default.heading,
  /** `text/default/b3`, the correction's "caption / b3". */
  unselected: text.default.b3,
  /**
   * Hover leaves the ink alone — "unchanged from unselected". The
   * pointer is answered by a fill instead, which is new; see
   * `hoverFill`.
   */
  hover: text.default.b3,
  disabled: text.disabled.default
};
var hoverFill = surface.layers.card2;
var countInk = {
  selected: text.default.b1,
  unselected: text.default.subtle,
  disabled: text.disabled.default
};
var rule2 = border.layers.card2;
var indicator = border.layers.card5OnColor;
var indicatorDisabled = border.disabled.default;
var SCROLL_GLYPH_PX = 16;
function barStyles(theme, disabled, divider) {
  return {
    position: "relative",
    // No floor. MUI puts 48 here; the bar is as tall as its tabs, which
    // are as tall as their padding and their label.
    minHeight: 0,
    /*
     * The rule under the whole bar, as a pseudo-element rather than a
     * `border-bottom`.
     *
     * A border sits outside the root's padding box, which puts it
     * *below* the indicator instead of behind it: the selected tab would
     * show its rule with a grey one stacked under it, reading as one
     * thick line that changes weight at the selection. `::before` is
     * inserted ahead of the scroller in paint order, so the indicator
     * covers it with no z-index needed, and the bar measures what its
     * tabs measure rather than one pixel more.
     *
     * `divider={false}` drops it entirely, for a bar inside a container
     * that draws its own bottom border — two hairlines on one edge read
     * as a single slightly wrong line.
     */
    ...divider && {
      "&::before": {
        content: '""',
        position: "absolute",
        inset: "auto 0 0 0",
        height: RULE_WIDTH_PX2,
        ...paired(theme, { backgroundColor: rule2 })
      }
    },
    [`& .${material.tabsClasses.list}`]: { gap: TAB_LIST_GAP_PX },
    /*
     * MUI measures the indicator from the tab's box, so the 16px of
     * padding either side of a label is what sets its width — nothing
     * here has to compute it.
     *
     * `borderRadius: 0` is explicit: the correction asks for square
     * corners flush to the strip's bottom edge, and at 1px a rounded
     * cap would render as a faded end rather than a curve.
     */
    [`& .${material.tabsClasses.indicator}`]: {
      height: INDICATOR_WIDTH_PX,
      borderRadius: 0,
      ...paired(theme, {
        backgroundColor: disabled ? indicatorDisabled : indicator
      })
    },
    [`& .${material.tabsClasses.scrollButtons} svg`]: {
      width: SCROLL_GLYPH_PX,
      height: SCROLL_GLYPH_PX
    },
    /*
     * Vertical is not drawn in Figma. Rather than invent a treatment, it
     * keeps every colour and size and rotates the layout: the rule moves
     * to the inline-end edge and the labels left-align, because a column
     * of centred text has no edge to read down. See
     * DESIGNER_QUESTIONS.md #40.
     */
    [`&.${material.tabsClasses.vertical}`]: {
      minHeight: 0,
      "&::before": {
        inset: "0 0 0 auto",
        width: RULE_WIDTH_PX2,
        height: "auto"
      },
      [`& .${material.tabsClasses.indicator}`]: {
        // MUI sets `height` inline here and `width` from the stylesheet,
        // the opposite of the horizontal case.
        width: INDICATOR_WIDTH_PX
      },
      // Reached from the bar rather than set in `Tab.tsx`, because a tab
      // cannot see which way its parent runs. The two paddings swap: the
      // 16 that sets a horizontal tab's width becomes the distance from
      // the rule, and the 8 becomes the space between stacked labels.
      [`& .${material.tabClasses.root}`]: {
        padding: `${TAB_PADDING_BLOCK_PX}px ${TAB_PADDING_INLINE_PX}px`,
        // A column of centred text has no edge to read down.
        alignItems: "flex-start",
        textAlign: "start"
      }
    }
  };
}
var StyledTabs = styles.styled(material.Tabs, {
  shouldForwardProp: (prop) => prop !== "neofloDisabled" && prop !== "neofloDivider"
})(
  ({ theme, neofloDisabled, neofloDivider }) => barStyles(theme, neofloDisabled, neofloDivider)
);
var StartCaret = () => /* @__PURE__ */ jsxRuntime.jsx(react.CaretLeftIcon, {});
StartCaret.displayName = "TabsStartCaret";
var EndCaret = () => /* @__PURE__ */ jsxRuntime.jsx(react.CaretRightIcon, {});
EndCaret.displayName = "TabsEndCaret";
var Tabs = React47__namespace.forwardRef(
  ({ disabled = false, divider = true, slots, ...rest }, ref) => {
    const barDefaults = React47__namespace.useMemo(() => ({ disabled }), [disabled]);
    return /* @__PURE__ */ jsxRuntime.jsx(TabsContext.Provider, { value: barDefaults, children: /* @__PURE__ */ jsxRuntime.jsx(
      StyledTabs,
      {
        ref,
        neofloDisabled: disabled,
        neofloDivider: divider,
        ...rest,
        slots: {
          startScrollButtonIcon: StartCaret,
          endScrollButtonIcon: EndCaret,
          ...slots
        }
      }
    ) });
  }
);
Tabs.displayName = "Tabs";
var geometry = {
  minHeight: 0,
  // MUI reserves 90px per tab and caps it at 360. The sheet's is as wide
  // as its label plus 16 either side and no wider (73px for "Open"), and
  // the bar's rhythm comes out of it — a long row wants
  // `variant="scrollable"`, or `wrapped` below.
  minWidth: 0,
  maxWidth: "none",
  padding: `${TAB_PADDING_BLOCK_PX}px ${TAB_PADDING_INLINE_PX}px`,
  // Rounds the ripple, the focus ring and the hover fill. The
  // indicator is not rounded with it: it is drawn by the bar, outside
  // this box, and the correction asks for square corners flush to the
  // strip's bottom edge.
  borderRadius: radius.xs,
  textTransform: "none",
  fontFamily: fontFamilies.product.sans,
  // One weight in every state — selection is carried by ink alone.
  fontWeight: fontWeights[labelWeight],
  fontSize: labelType2.size,
  lineHeight: `${TAB_LABEL_LEADING_PX}px`,
  letterSpacing: `${labelType2.letterSpacing}em`,
  // One row that scrolls, rather than tabs that wrap and break the 40px
  // box. MUI's `wrapped` opts back in where a long label needs it, and
  // brings back the 360px it needs something to wrap against.
  whiteSpace: "nowrap",
  [`&.${material.tabClasses.wrapped}`]: { whiteSpace: "normal", maxWidth: 360 },
  // A count pill sits in the tab's accessible name, not on top of it, so
  // it must not swallow the pointer or draw its own text cursor.
  "& .MuiChip-root": { cursor: "inherit" }
};
function stateStyles2(theme) {
  return {
    ...paired(theme, { color: ink.unselected }),
    "&:hover": paired(theme, {
      color: ink.hover,
      backgroundColor: hoverFill
    }),
    /*
     * Ring only, and inset.
     *
     * `currentColor` rather than the house ring token: a tab sits
     * directly on the page with nothing behind it, where
     * `border/default/defaultPressed` measures 2.19:1 (DESIGNER_QUESTIONS
     * .md #38) while the tab's own ink clears 3:1 in both schemes.
     * `Link` made the same call for the same reason.
     *
     * Inset rather than the house `outer` placement because a tab spans
     * the bar's full height: an outer ring would have nothing above or
     * below to sit in, and `variant="scrollable"` would clip it. The
     * 8px of vertical and 16px of horizontal padding are what keep a 3px
     * ring clear of the glyphs.
     */
    "&.Mui-focusVisible": {
      boxShadow: `inset 0 0 0 ${FOCUS_RING_WIDTH_PX}px currentColor`
    },
    // No fill on the selected tab, under the pointer or otherwise: the
    // indicator is what says which tab this is, and a fill here would
    // make hover and selection the same signal again.
    [`&.${material.tabClasses.selected}`]: {
      ...paired(theme, { color: ink.selected }),
      "&:hover": { backgroundColor: "transparent" }
    },
    [`&.${material.tabClasses.disabled}`]: {
      ...paired(theme, { color: ink.disabled }),
      "&:hover": { backgroundColor: "transparent" }
    }
  };
}
var StyledTab = styles.styled(material.Tab)(({ theme }) => ({
  ...geometry,
  ...stateStyles2(theme)
}));
var TabLabel = styles.styled("span")({
  display: "inline-flex",
  alignItems: "center",
  gap: TAB_COUNT_GAP_PX
});
var Tab = React47__namespace.forwardRef(
  ({ count, label, disabled, ...rest }, ref) => {
    const bar = React47__namespace.useContext(TabsContext);
    const isDisabled = Boolean(disabled) || Boolean(bar.disabled);
    const { selected } = rest;
    const content = count === void 0 || count === null ? label : /* @__PURE__ */ jsxRuntime.jsxs(TabLabel, { children: [
      label,
      /* @__PURE__ */ jsxRuntime.jsx(
        Tag,
        {
          variant: "secondary",
          colors: {
            text: isDisabled ? countInk.disabled : selected ? countInk.selected : countInk.unselected
          },
          component: "span",
          label: count
        }
      )
    ] });
    return /* @__PURE__ */ jsxRuntime.jsx(StyledTab, { ref, disabled: isDisabled, label: content, ...rest });
  }
);
Tab.displayName = "Tab";
var StepBase = React47__namespace.forwardRef(function Step(props, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(material.Step, { ref, ...props });
});
StepBase.displayName = "Step";
var Step2 = StepBase;

// src/components/Stepper/stepperTokens.ts
var INDICATOR_COLUMN_PX = 12;
var DOT_SIZE_PX2 = 8;
var PIN_SIZE_PX = INDICATOR_COLUMN_PX;
var LINE_WIDTH_PX = 2;
var STEP_GAP_PX = 16;
var LINE_INSET_PX = (INDICATOR_COLUMN_PX - LINE_WIDTH_PX) / 2;
var CONTENT_INSET_PX = INDICATOR_COLUMN_PX + STEP_GAP_PX;
var CONTENT_PADDING_LEFT_PX = CONTENT_INSET_PX - LINE_INSET_PX - LINE_WIDTH_PX;
var COLLAPSE_ROW_HEIGHT_PX = 32;
var COLLAPSE_ICON_SIZE_PX = 16;
var DOT_RADIUS = radius.full;
var labelType3 = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.medium,
  fontSize: typography.body.b1.size,
  lineHeight: `${typography.body.b1.leading}px`,
  letterSpacing: `${typography.body.b1.letterSpacing}em`
};
var descriptionType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.regular,
  fontSize: typography.body.b2.size,
  lineHeight: `${typography.body.b2.leading}px`,
  letterSpacing: `${typography.body.b2.letterSpacing}em`
};
var collapseType = labelType3;
var dot = {
  done: surface.primary.default,
  pending: surface.disabled.default
};
var pin = {
  done: icon.primary[4],
  pending: icon.default["caption on-color"]
};
var line = {
  done: border.primary.focus,
  pending: border.layers.card1
};
var ink2 = {
  label: text.default.b1,
  description: text.default.b3,
  /** The collapse row's label and its caret, both `#343eb3`. */
  collapse: text.primary[2],
  collapseGlyph: icon.primary[2]
};
var collapseDots = surface.primary.default;
var errorState = {
  dot: surface.error.default,
  label: text.error[2]
};
var ELLIPSIS_DOTS = 3;
var CollapseRoot = styles.styled("span")({
  display: "flex",
  alignItems: "center",
  height: COLLAPSE_ROW_HEIGHT_PX
});
var EllipsisColumn = styles.styled("span")({
  width: CONTENT_INSET_PX,
  paddingRight: STEP_GAP_PX,
  flexShrink: 0,
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: LINE_WIDTH_PX
});
var EllipsisDot = styles.styled("span")(({ theme }) => ({
  width: LINE_WIDTH_PX,
  height: LINE_WIDTH_PX,
  borderRadius: DOT_RADIUS,
  ...paired(theme, { backgroundColor: collapseDots })
}));
var CollapseButton = styles.styled(material.ButtonBase)(({ theme }) => ({
  ...collapseType,
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  gap: spacing.component.xs,
  height: COLLAPSE_ROW_HEIGHT_PX,
  padding: 0,
  borderRadius: radius.sm,
  // The caret is `icon/primary/2` and the label `text/primary/2`, which
  // hold the same value in both modes — so one colour, inherited.
  ...paired(theme, { color: ink2.collapse }),
  "&:hover": {
    textDecorationLine: "underline",
    textDecorationThickness: "from-font",
    textUnderlinePosition: "from-font"
  },
  [`&.${material.buttonBaseClasses.focusVisible}`]: focusRing(
    theme,
    border.primary.focus
  ),
  "& svg": { flexShrink: 0 }
}));
var StepCollapse = React47__namespace.forwardRef(({ expanded = false, count, onChange, onClick, children, ...rest }, ref) => {
  const handleClick = (event) => {
    onClick?.(event);
    onChange?.(event, !expanded);
  };
  const label = children ?? (expanded ? "Collapse events" : count == null ? "Show more events" : `+ ${count} more events`);
  const Caret = expanded ? react.CaretDownIcon : react.CaretRightIcon;
  return /* @__PURE__ */ jsxRuntime.jsxs(CollapseRoot, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(EllipsisColumn, { "aria-hidden": true, children: Array.from({ length: ELLIPSIS_DOTS }, (_unused, index) => /* @__PURE__ */ jsxRuntime.jsx(EllipsisDot, {}, index)) }),
    /* @__PURE__ */ jsxRuntime.jsxs(CollapseButton, { ref, onClick: handleClick, ...rest, children: [
      label,
      /* @__PURE__ */ jsxRuntime.jsx(Caret, { size: COLLAPSE_ICON_SIZE_PX })
    ] })
  ] });
});
StepCollapse.displayName = "StepCollapse";
var StyledStepConnector = styles.styled(material.StepConnector)(({ theme }) => ({
  [`&.${material.stepConnectorClasses.vertical}`]: {
    marginLeft: LINE_INSET_PX,
    padding: 0
  },
  [`& .${material.stepConnectorClasses.line}`]: {
    ...paired(theme, { borderColor: line.pending })
  },
  [`&.${material.stepConnectorClasses.vertical} .${material.stepConnectorClasses.line}`]: {
    borderLeftWidth: LINE_WIDTH_PX,
    minHeight: STEP_GAP_PX
  },
  [`&.${material.stepConnectorClasses.horizontal} .${material.stepConnectorClasses.line}`]: {
    borderTopWidth: LINE_WIDTH_PX
  },
  [`&.${material.stepConnectorClasses.active} .${material.stepConnectorClasses.line}`]: paired(
    theme,
    { borderColor: line.done }
  ),
  [`&.${material.stepConnectorClasses.completed} .${material.stepConnectorClasses.line}`]: paired(
    theme,
    { borderColor: line.done }
  )
}));
var StepConnector = React47__namespace.forwardRef(
  (props, ref) => /* @__PURE__ */ jsxRuntime.jsx(StyledStepConnector, { ref, ...props })
);
StepConnector.displayName = "StepConnector";
var StyledStepContent = styles.styled(material.StepContent, {
  shouldForwardProp: (prop) => prop !== "neofloDone"
})(({ theme, neofloDone }) => ({
  /*
   * The line beside the content, and the content's own inset. The border
   * starts at 5px so it continues the connector's rule exactly, spends
   * 2px on itself, and the 21px of padding lands the text on the same
   * 28px as the header above it.
   */
  marginLeft: LINE_INSET_PX,
  paddingLeft: CONTENT_PADDING_LEFT_PX,
  paddingRight: 0,
  borderLeftStyle: "solid",
  borderLeftWidth: LINE_WIDTH_PX,
  ...descriptionType,
  ...paired(theme, {
    borderLeftColor: neofloDone ? line.done : line.pending,
    color: ink2.description
  }),
  /*
   * No line under the last step — the pin's taper is the end of it.
   *
   * MUI already does this, via a `last` variant that sets
   * `borderLeft: none`. Restated because that variant lives inside MUI's
   * own class while the 2px longhand above lives in this wrapper's, which
   * is injected afterwards and would otherwise put the border back.
   */
  [`&.${material.stepContentClasses.last}`]: {
    borderLeftWidth: 0
  }
}));
var StepContent = React47__namespace.forwardRef(
  (props, ref) => {
    const stepContext = material.useStepContext();
    const neofloDone = "active" in stepContext ? stepContext.active || stepContext.completed : false;
    return /* @__PURE__ */ jsxRuntime.jsx(StyledStepContent, { ref, neofloDone, ...props });
  }
);
StepContent.displayName = "StepContent";
var PIN_PATH = "M10 4C10 8.20914 6.20914 12 6 12C5.79086 12 2 8.20914 2 4C2 1.79086 3.79086 0 6 0C8.20914 0 10 1.79086 10 4Z";
function markerColor({ neofloDone, neofloError }, tokens) {
  if (neofloError) return errorState.dot;
  return neofloDone ? tokens.done : tokens.pending;
}
var forwardState = (prop) => prop !== "neofloDone" && prop !== "neofloError";
var Dot = styles.styled("span", { shouldForwardProp: forwardState })(
  ({ theme, ...state }) => ({
    display: "block",
    flexShrink: 0,
    width: DOT_SIZE_PX2,
    height: DOT_SIZE_PX2,
    borderRadius: DOT_RADIUS,
    ...paired(theme, { backgroundColor: markerColor(state, dot) })
  })
);
var Pin = styles.styled("svg", { shouldForwardProp: forwardState })(
  ({ theme, ...state }) => ({
    display: "block",
    flexShrink: 0,
    width: PIN_SIZE_PX,
    height: PIN_SIZE_PX,
    ...paired(theme, { color: markerColor(state, pin) })
  })
);
function StepIndicator({
  active = false,
  completed = false,
  error = false,
  icon: icon2,
  className
}) {
  const stepContext = material.useStepContext();
  const isLast = "last" in stepContext ? stepContext.last : false;
  if (React47__namespace.isValidElement(icon2)) {
    return /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children: icon2 });
  }
  const state = { neofloDone: active || completed, neofloError: error };
  return isLast ? /* @__PURE__ */ jsxRuntime.jsx(Pin, { className, viewBox: `0 0 ${PIN_SIZE_PX} ${PIN_SIZE_PX}`, ...state, children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: PIN_PATH, fill: "currentColor" }) }) : /* @__PURE__ */ jsxRuntime.jsx(Dot, { className, ...state });
}
StepIndicator.displayName = "StepIndicator";
var StyledStepLabel = styles.styled(material.StepLabel)(({ theme }) => ({
  // Figma's row is the height of its label. MUI pads it 8px top and
  // bottom in vertical orientation, which would add 16px to every step.
  [`&.${material.stepLabelClasses.vertical}`]: {
    padding: 0
  },
  /*
   * The indicator column plus the gap, as one box: 28px wide with 16px of
   * it padding, which leaves a 12px content area for the dot to centre
   * in. Stated as the total rather than as `width: 12` because
   * `box-sizing: border-box` would otherwise subtract the padding from
   * the 12 and squeeze the dot.
   */
  [`& .${material.stepLabelClasses.iconContainer}`]: {
    width: CONTENT_INSET_PX,
    paddingRight: STEP_GAP_PX,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0
  },
  /*
   * Anything in the label container that is not the header — which means
   * `optional` — is a description, so it takes the description's type and
   * ink and the header overrides both. Saves the caller wrapping the
   * caption in a `Typography` to get the design's small text.
   */
  [`& .${material.stepLabelClasses.labelContainer}`]: {
    ...descriptionType,
    ...paired(theme, { color: ink2.description }),
    [`& .${material.stepLabelClasses.label}`]: {
      ...labelType3,
      ...paired(theme, { color: ink2.label }),
      // Pinned against MUI's three state overrides, all of which move the
      // header this design keeps still.
      [`&.${material.stepLabelClasses.active}, &.${material.stepLabelClasses.completed}, &.${material.stepLabelClasses.disabled}`]: {
        ...labelType3,
        ...paired(theme, { color: ink2.label })
      },
      // `error` is the one state that does move it — see `errorState`.
      [`&.${material.stepLabelClasses.error}`]: paired(theme, {
        color: errorState.label
      })
    }
  }
}));
var StepLabelBase = React47__namespace.forwardRef(
  ({ slots, ...rest }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
    StyledStepLabel,
    {
      ref,
      ...rest,
      slots: { stepIcon: StepIndicator, ...slots }
    }
  )
);
StepLabelBase.displayName = "StepLabel";
var StepLabel = StepLabelBase;
var StepperBase = React47__namespace.forwardRef(function Stepper({
  orientation = "vertical",
  connector = /* @__PURE__ */ jsxRuntime.jsx(StepConnector, {}),
  ...rest
}, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    material.Stepper,
    {
      ref,
      orientation,
      connector,
      ...rest
    }
  );
});
StepperBase.displayName = "Stepper";
var Stepper2 = StepperBase;
var ListVariantContext = React47__namespace.createContext(
  { variant: "default", depth: 0 }
);

// src/components/List/listTokens.ts
var LIST_ROW_PADDING_PX = 16;
var LIST_CONTENT_GAP_PX = spacing.component.xs;
var LIST_ACTION_GAP_PX = spacing.component.xxs;
var LIST_BORDER_WIDTH_PX = 1;
var listPrimaryType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.regular,
  fontSize: typography.body.b1.size,
  lineHeight: `${typography.body.b1.leading}px`,
  letterSpacing: `${typography.body.b1.letterSpacing}em`
};
var listSecondaryType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.regular,
  fontSize: typography.body.b2.size,
  lineHeight: `${typography.body.b2.leading}px`,
  letterSpacing: `${typography.body.b2.letterSpacing}em`
};
function listRowSurface(theme) {
  return {
    borderBottomStyle: "solid",
    borderBottomWidth: LIST_BORDER_WIDTH_PX,
    backgroundClip: "padding-box",
    ...paired(theme, {
      backgroundColor: surface.layers.card1,
      borderBottomColor: border.layers.card1
    })
  };
}
var listRowState = {
  hoverFill: surface.layers.card2,
  focusRule: border.primary.focus,
  selectedFill: surface.primary.subtle,
  selectedHoverFill: surface.primary.subtleHover,
  disabledFill: surface.disabled.default,
  disabledRule: border.disabled.default,
  disabledInk: text.disabled.default
};
var NAV_ROW_PX = 28;
var NAV_ROW_INSET_PX = spacing.component.xs;
var NAV_GLYPH_GAP_PX = spacing.component.sm;
var NAV_ROW_GAP_PX = spacing.component.xxs;
var NAV_BRANCH_RULE_PX = 16;
var NAV_BRANCH_INDENT_PX = 40;
var navRowState = {
  ink: text.default.b2,
  glyph: icon.default.b2,
  currentInk: text.default.b1,
  currentGlyph: icon.default.b1,
  hoverFill: surface.layers.card3,
  selectedFill: modePair(
    surface.default.defaultHover,
    surface.default.defaultPressed
  ),
  disabledInk: text.disabled.default,
  branchRule: border.default.default
};
var listRowBox = {
  boxSizing: "border-box",
  gap: LIST_CONTENT_GAP_PX
};
var COLLAPSE = `.${material.collapseClasses.root}`;
var INNER = `.${material.collapseClasses.wrapper} > .${material.collapseClasses.wrapperInner}`;
var NavList = styles.styled(material.List, {
  shouldForwardProp: (prop) => prop !== "nested"
})(({ theme, nested }) => ({
  display: "flex",
  flexDirection: "column",
  gap: NAV_ROW_GAP_PX,
  // Two levels deep, because a section that folds away under its label
  // is itself a `Collapse`, and a group's `Collapse` sits inside it.
  [`& > ${COLLAPSE}, & > ${COLLAPSE} > ${INNER} > ${COLLAPSE}`]: {
    marginTop: -NAV_ROW_GAP_PX
  },
  [`& > ${COLLAPSE} > ${INNER}, & > ${COLLAPSE} > ${INNER} > ${COLLAPSE} > ${INNER}`]: {
    display: "flex",
    flexDirection: "column",
    gap: NAV_ROW_GAP_PX,
    paddingTop: NAV_ROW_GAP_PX
  },
  ...nested && {
    position: "relative",
    paddingLeft: NAV_BRANCH_INDENT_PX,
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      bottom: 0,
      left: NAV_BRANCH_RULE_PX,
      borderLeftWidth: 1,
      borderLeftStyle: "solid",
      ...paired(theme, { borderLeftColor: navRowState.branchRule })
    }
  }
}));
var ListBase = React47__namespace.forwardRef(function List2({ variant: variantProp, ...props }, ref) {
  const parent = React47__namespace.useContext(ListVariantContext);
  const variant = variantProp ?? parent.variant;
  const nav = variant === "nav";
  const depth = nav && parent.variant === "nav" ? parent.depth + 1 : 0;
  const context = React47__namespace.useMemo(() => ({ variant, depth }), [variant, depth]);
  return /* @__PURE__ */ jsxRuntime.jsx(ListVariantContext.Provider, { value: context, children: nav ? /* @__PURE__ */ jsxRuntime.jsx(NavList, { ref, nested: depth > 0, ...props, disablePadding: true }) : /* @__PURE__ */ jsxRuntime.jsx(material.List, { ref, ...props, disablePadding: true }) });
});
ListBase.displayName = "List";
var List3 = ListBase;
var StyledListItem = styles.styled(material.ListItem)(({ theme }) => ({
  ...listRowBox,
  ...listRowSurface(theme),
  // MUI couples its two padding classes: `padding` carries 8px block,
  // and `gutters` only carries its 16px inline when `padding` is on too.
  // The coupling is kept — `disablePadding` has to strip both, or the
  // nested-button composition would indent by 32 — and only the block
  // value changes, 8 -> `Scale/300`.
  [`&.${material.listItemClasses.padding}`]: {
    paddingBlock: LIST_ROW_PADDING_PX,
    [`&.${material.listItemClasses.gutters}`]: {
      paddingInline: LIST_ROW_PADDING_PX
    }
  },
  // The trailing control, returned to normal flow. `marginInlineStart`
  // tops the row's 8px `gap` up to the `Scale/300` the sheet draws,
  // rather than restating 16 and fighting the gap.
  //
  // It is a flex line of its own because the sheet's `icon-button` cell
  // holds *two* controls, `Scale/100` apart. MUI leaves the slot a bare
  // block, which stacks them vertically and — since they are the same
  // filled shape — leaves them touching, reading as one tall control.
  // `flexShrink: 0` is the other half of the layout the sheet draws:
  // the control keeps its size and the title shortens around it.
  [`& > .${material.listItemClasses.secondaryAction}`]: {
    position: "static",
    transform: "none",
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
    gap: LIST_ACTION_GAP_PX,
    marginInlineStart: LIST_CONTENT_GAP_PX
  },
  // When the row delegates its padding to a nested button, the button
  // cannot also own the trailing inset — so the action carries it.
  [`&:not(.${material.listItemClasses.padding}) > .${material.listItemClasses.secondaryAction}`]: {
    marginInlineEnd: LIST_ROW_PADDING_PX
  },
  // Two rules on the nested button, both cancelling MUI's 48px reserve.
  // Written against `&.${listItemClasses.root}` so they outrank it on
  // specificity rather than on insertion order — the ambiguity
  // `MenuItem` documents for MUI's `dense` padding.
  //
  // The first restores the button's own gutter; the second takes it away
  // again when an action follows, because then the 16px between the two
  // is the row's gap rather than the button's padding.
  [`&.${material.listItemClasses.root} > .${material.listItemButtonClasses.gutters}`]: {
    paddingInlineEnd: LIST_ROW_PADDING_PX
  },
  [`&.${material.listItemClasses.root}:has(> .${material.listItemClasses.secondaryAction}) > .${material.listItemButtonClasses.root}`]: {
    paddingInlineEnd: 0
  },
  // ## The row paints the state of the button inside it
  //
  // A nested `ListItemButton` is only as wide as the row minus its
  // trailing control, so a fill painted by the button would stop short
  // and leave the control sitting on an untinted strip. Figma tints the
  // whole band. So the button gives up its fill (`ListItemButton.tsx`)
  // and these five rules put it back here, one class further out.
  //
  // Every selector below resolves to the same specificity — `:has()`
  // takes the specificity of its argument, and each argument is two
  // classes — so the cascade among them is source order, and they are
  // written in priority order with `disabled` last.
  [`&:has(> .${material.listItemButtonClasses.root}:hover)`]: paired(theme, {
    backgroundColor: listRowState.hoverFill
  }),
  [`&:has(> .${material.listItemButtonClasses.root}.${material.listItemButtonClasses.selected})`]: paired(theme, { backgroundColor: listRowState.selectedFill }),
  [`&:has(> .${material.listItemButtonClasses.selected}:hover)`]: paired(theme, {
    backgroundColor: listRowState.selectedHoverFill
  }),
  [`&:has(> .${material.listItemButtonClasses.root}.${material.listItemButtonClasses.focusVisible})`]: paired(theme, {
    backgroundColor: listRowState.hoverFill,
    borderBottomColor: listRowState.focusRule
  }),
  [`&:has(> .${material.listItemButtonClasses.root}.${material.listItemButtonClasses.disabled})`]: paired(theme, {
    backgroundColor: listRowState.disabledFill,
    borderBottomColor: listRowState.disabledRule
  })
}));
StyledListItem.displayName = "ListItem";
var ListItem = StyledListItem;
var ListItemAvatar = styles.styled(material.ListItemAvatar)({
  minWidth: 0
});
ListItemAvatar.displayName = "ListItemAvatar";
var StyledListItemButton = styles.styled(material.ListItemButton)(({ theme }) => ({
  ...listRowBox,
  ...listRowSurface(theme),
  // MUI's 8px block padding -> the sheet's `Scale/300`. Held at both
  // densities: the design draws one row, and `dense` changes the type
  // through MUI's list context rather than the inset — the same call
  // `MenuItem` makes about its own 8px.
  [`&.${material.listItemButtonClasses.root}`]: {
    paddingBlock: LIST_ROW_PADDING_PX
  },
  [`&.${material.listItemButtonClasses.root}:hover`]: {
    ...paired(theme, { backgroundColor: listRowState.hoverFill }),
    // Matches MUI: a touch device has no hover to leave behind. Back to
    // the resting fill rather than to `transparent`, because this row
    // paints its own surface.
    "@media (hover: none)": paired(theme, {
      backgroundColor: surface.layers.card1
    })
  },
  [`&.${material.listItemButtonClasses.root}.${material.listItemButtonClasses.selected}`]: paired(
    theme,
    { backgroundColor: listRowState.selectedFill }
  ),
  [`&.${material.listItemButtonClasses.selected}:hover`]: {
    ...paired(theme, { backgroundColor: listRowState.selectedHoverFill }),
    "@media (hover: none)": paired(theme, {
      backgroundColor: listRowState.selectedFill
    })
  },
  [`&.${material.listItemButtonClasses.root}.${material.listItemButtonClasses.focusVisible}`]: paired(theme, {
    backgroundColor: listRowState.hoverFill,
    borderBottomColor: listRowState.focusRule
  }),
  // Last, so it outranks every state above it at equal specificity.
  // MUI fades the whole row to 38% opacity; this system has disabled
  // surface, border, and text tokens, which keep the row legible-but-
  // inert and match every other disabled control here.
  [`&.${material.listItemButtonClasses.root}.${material.listItemButtonClasses.disabled}`]: {
    opacity: 1,
    ...paired(theme, {
      backgroundColor: listRowState.disabledFill,
      borderBottomColor: listRowState.disabledRule,
      // Reaches any leading glyph too: `ListItemIcon` inherits colour
      // here, and Phosphor icons paint with `currentColor`.
      color: listRowState.disabledInk
    }),
    [`& .${material.listItemTextClasses.primary}, & .${material.listItemTextClasses.secondary}`]: paired(theme, { color: listRowState.disabledInk })
  },
  // Hands the band over to the `ListItem` above, when there is one.
  // Equal specificity to the state rules and written last, so it wins.
  [`.${material.listItemClasses.root} &.${material.listItemButtonClasses.root}`]: {
    backgroundColor: "transparent",
    borderBottom: "none"
  }
}));
StyledListItemButton.displayName = "ListItemButton";
var NavListItemButton = styles.styled(material.ListItemButton)(({ theme }) => ({
  ...listPrimaryType,
  boxSizing: "border-box",
  flexGrow: 0,
  height: NAV_ROW_PX,
  minHeight: NAV_ROW_PX,
  gap: NAV_GLYPH_GAP_PX,
  borderRadius: radius.xs,
  whiteSpace: "nowrap",
  ...paired(theme, { color: navRowState.ink }),
  [`&.${material.listItemButtonClasses.root}`]: {
    paddingInline: NAV_ROW_INSET_PX,
    paddingBlock: 0
  },
  // The glyph, in `ListItemIcon` or passed bare.
  [`& .${material.listItemIconClasses.root}, & > svg`]: {
    flexShrink: 0,
    ...paired(theme, { color: navRowState.glyph })
  },
  // `ListItemText` sets its own title ink and type for the list frame;
  // in a nav row the row decides both, so the title follows the row's
  // state.
  [`& .${material.listItemTextClasses.root}`]: {
    margin: 0,
    minWidth: 0
  },
  [`&.${material.listItemButtonClasses.root} .${material.listItemTextClasses.primary}`]: {
    color: "inherit",
    fontWeight: "inherit",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  },
  [`&.${material.listItemButtonClasses.root}:hover, &.${material.listItemButtonClasses.root}.${material.listItemButtonClasses.focusVisible}`]: paired(theme, { backgroundColor: navRowState.hoverFill }),
  [`&.${material.listItemButtonClasses.root}[aria-current="true"], &.${material.listItemButtonClasses.root}.${material.listItemButtonClasses.selected}`]: {
    fontWeight: fontWeights.medium,
    ...paired(theme, { color: navRowState.currentInk }),
    [`& .${material.listItemIconClasses.root}, & > svg`]: paired(theme, {
      color: navRowState.currentGlyph
    })
  },
  [`&.${material.listItemButtonClasses.root}.${material.listItemButtonClasses.selected}, &.${material.listItemButtonClasses.root}.${material.listItemButtonClasses.selected}:hover`]: paired(theme, { backgroundColor: navRowState.selectedFill }),
  [`&.${material.listItemButtonClasses.root}.${material.listItemButtonClasses.disabled}`]: {
    opacity: 1,
    ...paired(theme, { color: navRowState.disabledInk }),
    [`& .${material.listItemIconClasses.root}, & > svg`]: paired(theme, {
      color: navRowState.disabledInk
    })
  }
}));
NavListItemButton.displayName = "ListItemButton";
var ListItemButtonBase = React47__namespace.forwardRef(function ListItemButton(props, ref) {
  const { variant } = React47__namespace.useContext(ListVariantContext);
  const Row = variant === "nav" ? NavListItemButton : StyledListItemButton;
  return /* @__PURE__ */ jsxRuntime.jsx(Row, { ref, ...props });
});
ListItemButtonBase.displayName = "ListItemButton";
var ListItemButton2 = ListItemButtonBase;
var ListItemIcon = styles.styled(material.ListItemIcon)({
  minWidth: 0,
  marginRight: 0,
  color: "inherit"
});
ListItemIcon.displayName = "ListItemIcon";
var StyledListItemText = styles.styled(material.ListItemText)(({ theme }) => ({
  margin: 0,
  minWidth: 0,
  [`& .${material.listItemTextClasses.primary}`]: {
    ...listPrimaryType,
    wordBreak: "break-word",
    ...paired(theme, { color: text.default.b1 })
  },
  [`& .${material.listItemTextClasses.secondary}`]: {
    ...listSecondaryType,
    wordBreak: "break-word",
    ...paired(theme, { color: text.default.b2 })
  }
}));
StyledListItemText.displayName = "ListItemText";
var ListItemText = StyledListItemText;
var StyledListSubheader = styles.styled(material.ListSubheader)(({ theme }) => ({
  fontFamily: fontFamilies.product.mono,
  fontSize: typography.body.b2.size,
  fontWeight: fontWeights.medium,
  lineHeight: `${typography.body.b2.leading}px`,
  letterSpacing: `${typography.body.b2.letterSpacing}em`,
  paddingBlock: spacing.component.xs,
  // MUI paints the label's band in `palette.background.paper` so a sticky
  // label hides the rows scrolling under it. That is `grey/25`, which
  // would sit as a pale slab on any other surface; `inherit` takes the
  // fill of whatever the label is in.
  backgroundColor: "inherit",
  ...paired(theme, { color: text.default.b3 }),
  // On MUI's `gutters` class, so `disableGutters` keeps working. The
  // list's own row inset, so the label lines up with the row text below.
  [`&.${material.listSubheaderClasses.gutters}`]: {
    paddingInline: LIST_ROW_PADDING_PX
  }
}));
StyledListSubheader.displayName = "ListSubheader";
var NavListSubheader = styles.styled(StyledListSubheader)(({ theme }) => ({
  position: "static",
  display: "flex",
  alignItems: "center",
  gap: NAV_ROW_GAP_PX,
  paddingBlock: NAV_ROW_GAP_PX,
  // With the list's 4px gap, the 8px the sheet puts between a section's
  // label and its first row — whether the rows follow it directly or sit
  // in a `Collapse`, which trades the gap for 4px inside itself.
  marginBottom: NAV_ROW_GAP_PX,
  borderRadius: radius.xs,
  [`&.${material.listSubheaderClasses.gutters}`]: {
    paddingInline: NAV_ROW_INSET_PX
  },
  "&:is(button)": {
    width: "100%",
    // Not `margin: 0` — the label's own bottom margin has to survive the
    // reset.
    marginTop: 0,
    marginInline: 0,
    border: 0,
    background: "none",
    cursor: "pointer",
    textAlign: "left",
    outline: "none",
    "&:hover, &:focus-visible": paired(theme, {
      backgroundColor: navRowState.hoverFill
    })
  }
}));
NavListSubheader.displayName = "ListSubheader";
var ListSubheaderBase = React47__namespace.forwardRef(function ListSubheader(props, ref) {
  const { variant } = React47__namespace.useContext(ListVariantContext);
  const Label = variant === "nav" ? NavListSubheader : StyledListSubheader;
  return /* @__PURE__ */ jsxRuntime.jsx(Label, { ref, ...props });
});
ListSubheaderBase.displayName = "ListSubheader";
var ListSubheader2 = ListSubheaderBase;
var toneTokens = {
  primary: text.default.b1,
  secondary: text.default.b2,
  action: text.primary[3],
  error: text.error[4]
};
var SELECTED_FILL = modePair(
  surface.default.defaultHover,
  surface.default.defaultPressed
);
var StyledMenuItem = styles.styled(material.MenuItem, {
  shouldForwardProp: (prop) => prop !== "neofloVariant"
})(({ theme, neofloVariant }) => ({
  borderRadius: radius.xs,
  // `Scale/250` between the glyph and the label. MUI does it with a 36px
  // `ListItemIcon` column instead, which is neutralised below so both
  // compositions land on the same 12px gap.
  gap: spacing.component.sm,
  // A 28px row: 4 + 20 (B1 leading) + 4. The flyout (4564:6122) draws
  // `Scale/200` padding inside a fixed 28px box, which a 20px line
  // cannot honour on the block axis — the box wins, so the 8px is
  // horizontal only and 4px is what is left above and below.
  //
  // `minHeight: auto` because MUI floors items at 48px and only releases
  // that from `sm` up, so without it the row would be 20px taller on a
  // phone than in the spec.
  paddingBlock: spacing.component.xxs,
  minHeight: "auto",
  // Every row in the flyout is `Sans/B1/Medium`. The theme's `body1` —
  // which MUI gives a menu item — is the Regular rung of the same size.
  fontWeight: fontWeights.medium,
  // Figma gives the label `word-break: break-word` over `min-width: 0`,
  // so a long label wraps inside the panel. MUI defaults to `nowrap`,
  // which instead widens the panel to fit — and cannot be rescued with
  // `text-overflow: ellipsis` because of a long-standing flexbox bug
  // that MUI documents as a Menu limitation. Following the design here
  // is both faithful and the better behaviour; `sx={{ whiteSpace:
  // 'nowrap' }}` puts MUI's back if a menu needs it.
  whiteSpace: "normal",
  wordBreak: "break-word",
  backgroundColor: "transparent",
  ...paired(theme, { color: toneTokens[neofloVariant] }),
  // Horizontal inset stays on MUI's `gutters` class so `disableGutters`
  // keeps working; only the value changes, 16px -> `Scale/200`.
  [`&.${material.menuItemClasses.gutters}`]: {
    paddingInline: spacing.component.xs
  },
  // The design specifies one density, so `dense` is MUI's knob rather
  // than a Neoflo variant, and it changes the type only: the 4px block
  // inset is held at both densities, which lands a dense row on 4 + 16 +
  // 4 = 24px.
  //
  // Asserted explicitly, and against two selectors, for two reasons.
  // Without it the result would depend on stylesheet insertion order
  // against MUI's own `dense` padding. And MUI 9.2.0 derives the two
  // halves of `dense` from different places — `MenuItem.js` builds
  // `ownerState.dense` from the inherited list context (line 204) but
  // computes the class names from the raw props (line 208) — so a row
  // that inherits `dense` from `slotProps={{ list: { dense: true } }}`
  // gets the dense *styles* without the `MuiMenuItem-dense` *class*.
  // Matching on the list's class as well covers the inherited case, so
  // both routes produce the same row.
  [`&.${material.menuItemClasses.dense}, .${material.listClasses.dense} &`]: {
    paddingBlock: spacing.component.xxs
  },
  // A row that leads with an avatar — a workspace, a person — takes the
  // full `Scale/200` inset on every side, as the switcher draws it
  // (4564:6374): 8 + 24 + 8 = 40. The 28px text row only gives up its
  // block padding because a 20px line cannot fill it; a 24px avatar can.
  [`&:has(> .${material.avatarClasses.root})`]: {
    paddingBlock: spacing.component.xs
  },
  // MUI draws `divider` from `palette.divider`, which in dark mode is
  // darker than the panel it sits on and reads as a smudge rather than
  // a line; the panel's own border token is the right hairline. The
  // full shorthand is restated rather than just the colour, so the rule
  // stands on its own instead of depending on being inserted after
  // MUI's `borderBottom` shorthand. `Menu` styles a standalone
  // `Divider` with the same token, so the two agree.
  [`&.${material.menuItemClasses.divider}`]: {
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
    backgroundClip: "padding-box",
    ...paired(theme, { borderBottomColor: border.layers.card2 })
  },
  // Hover is `card 3`, one layer above whatever the panel is. The
  // navigation flyouts draw no hover at all, and the older `menu-item`
  // sheet tinted it with `card 2` — the panel's own dark fill, so it
  // vanished inside a Menu. `card 3` keeps the intent (hover is one rung
  // above its surface) on both the flyout's near-white and the dark
  // `card 2`. Tracked in DESIGNER_QUESTIONS.md #23.
  "&:hover": {
    ...paired(theme, { backgroundColor: surface.layers.card3 }),
    // Matches MUI: a touch device has no hover to leave behind.
    "@media (hover: none)": { backgroundColor: "transparent" }
  },
  // Keyboard focus is not drawn in Figma, but arrow-key navigation is
  // how a menu is meant to be operated, so it cannot be left unstyled.
  // It borrows hover's tint rather than the 3px ring the action
  // controls use, which would be clipped by the panel's 4px inset.
  [`&.${material.menuItemClasses.focusVisible}`]: paired(theme, {
    backgroundColor: surface.layers.card3
  }),
  // Selected is a neutral fill, not a primary tint: the flyout marks the
  // current workspace with `surface/default/2` and a trailing check, and
  // the rail marks the current page with the same fill. The fill holds
  // under the pointer — a selected row does not have a hover state of
  // its own in the design, and dropping back to the hover tint would read
  // as the selection going away.
  [`&.${material.menuItemClasses.selected}`]: {
    ...paired(theme, { backgroundColor: SELECTED_FILL }),
    [`&:hover, &.${material.menuItemClasses.focusVisible}`]: {
      ...paired(theme, { backgroundColor: SELECTED_FILL })
    }
  },
  // MUI fades the whole row to 38% opacity. This system has a disabled
  // text token, which keeps the label legible-but-inert and matches
  // every other disabled control here.
  [`&.${material.menuItemClasses.disabled}`]: {
    opacity: 1,
    ...paired(theme, { color: text.disabled.default })
  },
  // MUI's icon slot reserves a 36px column and paints from
  // `palette.action.active`. The design puts the glyph 12px from the
  // label (the root `gap` above) and tints it with the item's tone.
  [`& .${material.listItemIconClasses.root}`]: {
    minWidth: 0,
    marginRight: 0,
    color: "inherit"
  },
  [`& .${material.listItemTextClasses.root}`]: {
    margin: 0
  }
}));
var MenuItemBase = React47__namespace.forwardRef(function MenuItem({ variant = "primary", ...rest }, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(StyledMenuItem, { ref, neofloVariant: variant, ...rest });
});
MenuItemBase.displayName = "MenuItem";
var MenuItem2 = MenuItemBase;
var BUBBLE_TYPE = {
  size: typography.body.b2.size,
  leading: typography.body.b1.leading,
  /** Not on the ladder. 0.48px at 12px, straight off the sheet. */
  letterSpacing: 0.04
};
var MAX_WIDTH = 300 + 2 * spacing.component.sm;
var ARROW_WIDTH = spacing.component.sm;
function TooltipBase({ arrow = true, className, classes, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    material.Tooltip,
    {
      ...rest,
      arrow,
      classes: {
        ...classes,
        popper: [classes?.popper, className].filter(Boolean).join(" ")
      }
    }
  );
}
TooltipBase.displayName = "TooltipBase";
var Tooltip = styles.styled(TooltipBase)(({ theme }) => ({
  [`& .${material.tooltipClasses.tooltip}`]: {
    maxWidth: MAX_WIDTH,
    padding: `${spacing.component.xs}px ${spacing.component.sm}px`,
    borderRadius: radius.sm,
    /*
     * The sheet draws three stacked 1-2px shadows at 6-10% off the
     * `shadow/tint/*` variables, which read as a hairline edge rather
     * than elevation and are not on the token scale. `elevation.medium`
     * is the effect style the design team named for "dropdowns,
     * tooltips, floating elements" (DESIGNER_QUESTIONS.md #10) and is
     * what `Menu` already floats on, so the two overlay surfaces agree.
     * The conflict between the two designer sources is #34.
     */
    boxShadow: elevation.medium,
    fontSize: BUBBLE_TYPE.size,
    lineHeight: `${BUBBLE_TYPE.leading}px`,
    letterSpacing: `${BUBBLE_TYPE.letterSpacing}em`,
    // The sheet sets 55 Roman; MUI's default is `fontWeightMedium`.
    fontWeight: fontWeights.regular,
    ...paired(theme, {
      backgroundColor: surface.layers.card6OnColor,
      color: text.default["heading on-color"]
    })
  },
  /*
   * The tip paints from `currentColor`, so it takes `color` rather than
   * a background and stays welded to the bubble's fill in both schemes.
   */
  [`& .${material.tooltipClasses.arrow}`]: {
    fontSize: ARROW_WIDTH,
    ...paired(theme, { color: surface.layers.card6OnColor })
  }
}));
Tooltip.displayName = "Tooltip";

// src/components/Progress/progressTokens.ts
var muiColorMap4 = {
  primary: "primary",
  secondary: "secondary",
  success: "success",
  error: "error",
  warning: "warning",
  information: "info"
};
var indicatorTokens = {
  primary: icon.primary[3],
  secondary: icon.default.b1,
  success: icon.success[3],
  error: icon.error[3],
  warning: icon.warning[3],
  information: icon.information[3]
};
var TRACK_TOKEN = surface.default.defaultPressed;
var StyledCircularProgress = styles.styled(material.CircularProgress, {
  shouldForwardProp: (prop) => prop !== "neofloColor"
})(({ theme, neofloColor }) => {
  const caps = {
    [`& .${material.circularProgressClasses.circle}`]: {
      strokeLinecap: "round"
    }
  };
  if (neofloColor === "inherit") return caps;
  return {
    ...caps,
    /*
     * `&.root` (0,2,0) rather than a bare declaration, so this outranks
     * the prop-keyed `variants` MUI declares inside the root slot's own
     * class (0,1,0) regardless of the order Emotion emits them in.
     */
    [`&.${material.circularProgressClasses.root}`]: paired(theme, {
      color: indicatorTokens[neofloColor]
    }),
    /*
     * Only mounted when `enableTrackSlot` is set. `opacity: 1` because
     * the token is already the colour the design system wants — MUI's
     * 12% of `currentColor` would fade a real token down to nothing.
     */
    [`& .${material.circularProgressClasses.track}`]: {
      opacity: 1,
      ...paired(theme, { stroke: TRACK_TOKEN })
    }
  };
});
var CircularProgress = React47__namespace.forwardRef(({ color = "primary", ...rest }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  StyledCircularProgress,
  {
    ref,
    color: color === "inherit" ? "inherit" : muiColorMap4[color],
    neofloColor: color,
    ...rest
  }
));
CircularProgress.displayName = "CircularProgress";
var dashedDots = (color) => `radial-gradient(${color} 0%, ${color} 16%, transparent 42%)`;
var StyledLinearProgress = styles.styled(material.LinearProgress, {
  shouldForwardProp: (prop) => prop !== "neofloColor"
})(({ theme, neofloColor }) => {
  const rounding = {
    [`& .${material.linearProgressClasses.bar}`]: {
      borderRadius: radius.full
    }
  };
  if (neofloColor === "inherit") {
    return {
      ...rounding,
      [`&.${material.linearProgressClasses.root}`]: { borderRadius: radius.full }
    };
  }
  const indicator2 = indicatorTokens[neofloColor];
  return {
    ...rounding,
    /*
     * `&.root` (0,2,0) rather than a bare declaration, so this outranks
     * the prop-keyed `variants` MUI declares inside the root slot's own
     * class (0,1,0) regardless of the order Emotion emits them in. The
     * same applies to every rule below: a wrapper's descendant selector
     * is (0,2,0) against MUI's (0,1,0).
     */
    [`&.${material.linearProgressClasses.root}`]: {
      borderRadius: radius.full,
      ...paired(theme, { backgroundColor: TRACK_TOKEN })
    },
    /*
     * `buffer` is the one variant whose root is *not* the track: MUI
     * makes it transparent and draws the remainder as dots instead, so
     * the rule above has to be taken back. (0,3,0) rather than relying
     * on source order, because the rule it has to beat carries a dark
     * block of its own.
     */
    [`&.${material.linearProgressClasses.buffer}.${material.linearProgressClasses.root}`]: {
      backgroundColor: "transparent"
    },
    [`& .${material.linearProgressClasses.dashed}`]: {
      ...paired(theme, {
        backgroundImage: {
          light: dashedDots(TRACK_TOKEN.light),
          dark: dashedDots(TRACK_TOKEN.dark)
        }
      }),
      // The dots are drawn from the track token; name it for the inspector.
      ...tokenMarks({ backgroundImage: TRACK_TOKEN })
    },
    /*
     * The filled bar. `bar1` is the value in every variant; `bar2` is
     * the second indeterminate sweep, so it takes the same colour —
     * except under `buffer`, where it is the buffered-but-not-yet-real
     * portion and drops to the track token. Solid track colour against
     * dotted track colour is MUI's own distinction, and it works: a
     * solid bar reads as further along than a dotted one at the same
     * colour.
     */
    [`& .${material.linearProgressClasses.bar1}, & .${material.linearProgressClasses.bar2}`]: paired(theme, { backgroundColor: indicator2 }),
    [`&.${material.linearProgressClasses.buffer} .${material.linearProgressClasses.bar2}`]: paired(theme, { backgroundColor: TRACK_TOKEN })
  };
});
var LinearProgress = React47__namespace.forwardRef(({ color = "primary", ...rest }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  StyledLinearProgress,
  {
    ref,
    color: color === "inherit" ? "inherit" : muiColorMap4[color],
    neofloColor: color,
    ...rest
  }
));
LinearProgress.displayName = "LinearProgress";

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
var StyledCard = styles.styled(material.Card)(({ theme }) => ({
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
var descriptionType2 = typography.body.b1;
var StyledCardHeader = styles.styled(material.CardHeader)(({ theme }) => ({
  ...cardRegionPadding,
  "& .MuiCardHeader-title": {
    fontSize: titleType.size,
    fontWeight: fontWeights.medium,
    lineHeight: `${titleType.leading}px`,
    letterSpacing: `${titleType.letterSpacing}em`,
    ...paired(theme, { color: text.default.heading })
  },
  "& .MuiCardHeader-subheader": {
    fontSize: descriptionType2.size,
    fontWeight: fontWeights.regular,
    lineHeight: `${descriptionType2.leading}px`,
    letterSpacing: `${descriptionType2.letterSpacing}em`,
    ...paired(theme, { color: text.default.b2 })
  }
}));
StyledCardHeader.displayName = "CardHeader";
var CardHeader = StyledCardHeader;
var StyledCardContent = styles.styled(material.CardContent)({
  ...cardRegionPadding,
  "&:last-child": {
    paddingBottom: CARD_PADDING_PX
  }
});
StyledCardContent.displayName = "CardContent";
var CardContent = StyledCardContent;
var CardActions = styles.styled(material.CardActions)({
  ...cardRegionPadding,
  justifyContent: "flex-end"
});
CardActions.displayName = "CardActions";

// src/components/Dialog/dialogRegions.ts
var DIALOG_PADDING_BLOCK_PX = 16;
var DIALOG_PADDING_INLINE_PX = spacing.component.md;
var DIALOG_TITLE_PADDING_TOP_PX = spacing.component.md;
var DIALOG_TITLE_PADDING_BOTTOM_PX = spacing.component.xs;
var DIALOG_RADIUS_PX = radius.lg;
var DIALOG_BORDER_WIDTH_PX = 1;
var DIALOG_ACTIONS_GAP_PX = spacing.component.xxs;
var DIALOG_TITLE_ICON_SIZE_PX = 44;
var DIALOG_TITLE_ICON_GLYPH_PX = 24;
var DIALOG_TITLE_GAP_PX = spacing.component.xs;

// src/components/Dialog/Dialog.tsx
var Dialog = styles.styled(material.Dialog)(({ theme }) => ({
  [`& .${material.dialogClasses.paper}`]: {
    ...paired(theme, {
      backgroundColor: surface.layers.card1,
      borderColor: border.layers.card1
    }),
    borderWidth: DIALOG_BORDER_WIDTH_PX,
    borderStyle: "solid",
    borderRadius: DIALOG_RADIUS_PX,
    boxShadow: "none",
    backgroundImage: "none"
  },
  // MUI squares the corners when `fullScreen` is set, from a rule on the
  // paper's own class — one specificity rung below the descendant selector
  // above, which would otherwise put the 16px radius back on a panel that
  // has no outside edge to round. Restated at matching specificity and
  // declared after it so `fullScreen` still wins.
  [`& .${material.dialogClasses.paperFullScreen}`]: {
    borderRadius: 0
  }
}));
Dialog.displayName = "Dialog";
var titleType2 = typography.headings.h5;
var subtitleType = typography.body.b1;
var TitleRoot = styles.styled(material.DialogTitle)({
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: DIALOG_PADDING_INLINE_PX,
  paddingTop: DIALOG_TITLE_PADDING_TOP_PX,
  paddingBottom: DIALOG_TITLE_PADDING_BOTTOM_PX,
  paddingLeft: DIALOG_PADDING_INLINE_PX,
  paddingRight: DIALOG_PADDING_INLINE_PX
  // Restated rather than inferred. `styled()` collapses MUI's
  // `OverridableComponent` generic down to its default root and drops
  // `component` altogether, so without this the `component="div"` below
  // fails to compile while still rendering a div at runtime — the same
  // cast `Card` and the picker panels use.
});
var LeadingBlock = styles.styled("div")({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: DIALOG_TITLE_GAP_PX,
  minWidth: 0
});
var IconBadge = styles.styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  width: DIALOG_TITLE_ICON_SIZE_PX,
  height: DIALOG_TITLE_ICON_SIZE_PX,
  borderRadius: radius.sm,
  ...paired(theme, {
    backgroundColor: surface.primary.default,
    color: text.default["heading on-color"]
  }),
  // The consumer passes their own glyph, so its size is pinned here
  // rather than trusted to arrive at 24 — Phosphor's own default is 24,
  // but an icon from anywhere else would not be.
  "& > svg": {
    width: DIALOG_TITLE_ICON_GLYPH_PX,
    height: DIALOG_TITLE_ICON_GLYPH_PX
  }
}));
var closeFill = {
  rest: surface.layers.card2,
  hover: modePair(surface.default.defaultHover, surface.layers.card3),
  pressed: modePair(surface.default.defaultPressed, surface.layers.card3)
};
var CloseButton = styles.styled(IconButton)(({ theme }) => ({
  "&&": {
    ...paired(theme, { backgroundColor: closeFill.rest }),
    "&:hover": paired(theme, { backgroundColor: closeFill.hover }),
    "&:active": paired(theme, { backgroundColor: closeFill.pressed }),
    "&.Mui-focusVisible": pairedFocusRing(
      theme,
      { backgroundColor: closeFill.hover },
      border.default.defaultPressed
    )
  }
}));
var TextBlock = styles.styled("div")({
  display: "flex",
  flexDirection: "column",
  minWidth: 0
});
var TitleLine = styles.styled("h2")(({ theme }) => ({
  margin: 0,
  fontSize: titleType2.size,
  fontWeight: fontWeights.medium,
  lineHeight: `${titleType2.leading}px`,
  letterSpacing: `${titleType2.letterSpacing}em`,
  ...paired(theme, { color: text.default.heading })
}));
var SubtitleLine = styles.styled("p")(({ theme }) => ({
  margin: 0,
  fontSize: subtitleType.size,
  fontWeight: fontWeights.regular,
  lineHeight: `${subtitleType.leading}px`,
  letterSpacing: `${subtitleType.letterSpacing}em`,
  ...paired(theme, { color: text.default.b1 })
}));
var DialogTitle = React47__namespace.forwardRef(
  function DialogTitle2({ children, subtitle, icon: icon2, onClose, slotProps, ...rest }, ref) {
    return /* @__PURE__ */ jsxRuntime.jsxs(TitleRoot, { ref, component: "div", ...rest, children: [
      /* @__PURE__ */ jsxRuntime.jsxs(LeadingBlock, { children: [
        icon2 ? /* @__PURE__ */ jsxRuntime.jsx(IconBadge, { children: icon2 }) : null,
        /* @__PURE__ */ jsxRuntime.jsxs(TextBlock, { children: [
          /* @__PURE__ */ jsxRuntime.jsx(TitleLine, { children }),
          subtitle ? /* @__PURE__ */ jsxRuntime.jsx(SubtitleLine, { children: subtitle }) : null
        ] })
      ] }),
      onClose ? /* @__PURE__ */ jsxRuntime.jsx(
        CloseButton,
        {
          variant: "secondary",
          appearance: "contained",
          size: "sm",
          "aria-label": "Close",
          ...slotProps?.closeButton,
          onClick: onClose,
          children: /* @__PURE__ */ jsxRuntime.jsx(react.XIcon, {})
        }
      ) : null
    ] });
  }
);
DialogTitle.displayName = "DialogTitle";
var DialogContent = styles.styled(material.DialogContent)(({ theme }) => ({
  paddingTop: DIALOG_PADDING_BLOCK_PX,
  paddingBottom: DIALOG_PADDING_BLOCK_PX,
  paddingLeft: DIALOG_PADDING_INLINE_PX,
  paddingRight: DIALOG_PADDING_INLINE_PX,
  // The doubled `&&` is deliberate. MUI's own rule for this selector is
  // written at the same specificity, and which of two equal rules wins
  // comes down to the order Emotion inserts them — which for a wrapper
  // around an already-styled component is not the order they are written
  // in. Doubling the class settles it without depending on insertion
  // order. Same fix the picker field uses on its focused outline.
  [`.${material.dialogTitleClasses.root} + &&`]: {
    paddingTop: DIALOG_PADDING_BLOCK_PX
  },
  [`&&.${material.dialogContentClasses.dividers}`]: {
    borderTopWidth: DIALOG_BORDER_WIDTH_PX,
    borderBottomWidth: DIALOG_BORDER_WIDTH_PX,
    borderTopStyle: "solid",
    borderBottomStyle: "solid",
    ...paired(theme, {
      borderTopColor: border.layers.card1,
      borderBottomColor: border.layers.card1
    })
  }
}));
DialogContent.displayName = "DialogContent";
var bodyType = typography.body.b1;
var DialogContentText = styles.styled(material.DialogContentText)(({ theme }) => ({
  "&&": {
    fontSize: bodyType.size,
    fontWeight: fontWeights.regular,
    lineHeight: `${bodyType.leading}px`,
    letterSpacing: `${bodyType.letterSpacing}em`,
    ...paired(theme, { color: text.default.b1 })
  }
}));
DialogContentText.displayName = "DialogContentText";
var DialogActions = styles.styled(material.DialogActions)(({ theme }) => ({
  // Whether a footer that carries a description in two of its three cells
  // is asking for more than a bare row is open — see DESIGNER_QUESTIONS.md
  // #44. Kept as a `//` note rather than in the JSDoc above, which ships
  // in `dist/index.d.ts`.
  paddingTop: DIALOG_PADDING_BLOCK_PX,
  paddingBottom: DIALOG_PADDING_BLOCK_PX,
  paddingLeft: DIALOG_PADDING_INLINE_PX,
  paddingRight: DIALOG_PADDING_INLINE_PX,
  borderTopWidth: DIALOG_BORDER_WIDTH_PX,
  borderTopStyle: "solid",
  ...paired(theme, { borderTopColor: border.layers.card1 }),
  // MUI writes its 8px gap as a margin on every child after the first,
  // scoped to the `spacing` class it drops when `disableSpacing` is set.
  // Restated at the same shape one class heavier, so 4px wins on
  // specificity rather than on Emotion's insertion order — and so
  // `disableSpacing` keeps working.
  [`&.${material.dialogActionsClasses.spacing} > :not(style) ~ :not(style)`]: {
    marginLeft: DIALOG_ACTIONS_GAP_PX
  }
}));
DialogActions.displayName = "DialogActions";

// src/components/Drawer/drawerMetrics.ts
var DRAWER_BORDER_WIDTH_PX = 1;
var RESIZE_HANDLE_PX = 6;
var RESIZE_GRIP_WIDTH_PX = 4;
var RESIZE_GRIP_HEIGHT_PX = 32;
var SIDEBAR_MIN_WIDTH_PX = 216;
var SIDEBAR_MAX_WIDTH_PX = 320;
var DRAWER_WIDTH_PX = {
  sm: 216,
  md: 400,
  lg: 520
};
function drawerWidth(size) {
  return typeof size === "number" ? size : DRAWER_WIDTH_PX[size];
}

// src/components/Drawer/Drawer.tsx
var CONTENT_EDGE_WIDTH = {
  left: "borderRightWidth",
  right: "borderLeftWidth",
  top: "borderBottomWidth",
  bottom: "borderTopWidth"
};
function isHorizontal(anchor) {
  return anchor === "left" || anchor === "right";
}
var Drawer = styles.styled(material.Drawer, {
  shouldForwardProp: (prop) => prop !== "size" && prop !== "disableSizeTransition"
})(
  ({
    theme,
    anchor = "left",
    variant = "temporary",
    open = false,
    size = "md",
    disableSizeTransition = false
  }) => {
    const width = drawerWidth(size);
    const horizontal = isHorizontal(anchor);
    const shut = variant === "persistent" && !open;
    const widthTransition = disableSizeTransition ? "none" : variant === "persistent" ? theme.transitions.create("width", {
      easing: open ? theme.transitions.easing.easeOut : theme.transitions.easing.sharp,
      duration: open ? theme.transitions.duration.enteringScreen : theme.transitions.duration.leavingScreen
    }) : theme.transitions.create("width");
    return {
      // The docked class is on the root for `permanent` and `persistent`
      // only; a `temporary` root carries `modal` instead and is the
      // full-screen overlay, which must not be narrowed.
      ...horizontal && {
        [`&.${material.drawerClasses.docked}`]: {
          width: shut ? 0 : width,
          flexShrink: 0,
          transition: widthTransition,
          // The panel keeps its width while the space under it closes, so
          // the space clips it rather than letting it lie over the page.
          ...variant === "persistent" && { overflow: "hidden" }
        }
      },
      [`& .${material.drawerClasses.paper}`]: {
        ...paired(theme, {
          backgroundColor: surface.layers.card2,
          borderColor: border.layers.card2
        }),
        borderStyle: "solid",
        borderWidth: 0,
        [CONTENT_EDGE_WIDTH[anchor]]: DRAWER_BORDER_WIDTH_PX,
        boxShadow: "none",
        backgroundImage: "none",
        // `border-box` so the hairline is inside the declared width and a
        // rail measures 216 rather than 217 against the layout beside it.
        // `overflow-x: hidden` so a label wider than a folded rail is
        // clipped by it instead of pushing the panel back open.
        //
        // `max-width` is the guard the scale cannot give: every rung is a
        // fixed pixel width, so a 520px sheet on a 375px screen would run
        // off it. 100% resolves against the viewport for the `fixed` paper
        // MUI ships and against the container for one put back in flow, so
        // it is right in both cases.
        ...horizontal && {
          width,
          maxWidth: "100%",
          boxSizing: "border-box",
          overflowX: "hidden",
          transition: widthTransition
        }
      },
      // A resize handle: an element carrying `data-drawer-resize-handle`,
      // which `useSidebarToggle` hands out. A full-height strip on the
      // edge that faces the page, inside the panel — the paper clips its
      // overflow — so the edge is easy to catch anywhere along it. Hovered,
      // held or focused, it shows a short grip at its middle, over the
      // hairline: the one mark that says the edge does something.
      ...horizontal && {
        [`& .${material.drawerClasses.paper} [data-drawer-resize-handle]`]: {
          position: "absolute",
          top: 0,
          bottom: 0,
          [anchor === "left" ? "right" : "left"]: 0,
          width: RESIZE_HANDLE_PX,
          zIndex: 1,
          cursor: "col-resize",
          touchAction: "none",
          outline: "none",
          "&::after": {
            content: '""',
            position: "absolute",
            top: "50%",
            [anchor === "left" ? "right" : "left"]: 0,
            width: RESIZE_GRIP_WIDTH_PX,
            height: RESIZE_GRIP_HEIGHT_PX,
            marginTop: -RESIZE_GRIP_HEIGHT_PX / 2,
            borderRadius: RESIZE_GRIP_WIDTH_PX,
            opacity: 0,
            transition: theme.transitions.create(
              ["opacity", "background-color"],
              { duration: theme.transitions.duration.shortest }
            ),
            ...paired(theme, { backgroundColor: border.default.default })
          },
          "&:hover::after, &:focus-visible::after, &[data-resizing]::after": {
            opacity: 1
          },
          "&:focus-visible::after, &[data-resizing]::after": paired(theme, {
            backgroundColor: border.default.defaultHover
          })
        }
      }
    };
  }
);
Drawer.displayName = "Drawer";
var NavbarSizeContext = React47__namespace.createContext(null);
var NAVBAR_HEIGHT_PX = {
  sm: 48,
  md: 72
};
var NAVBAR_PADDING_INLINE_PX = {
  sm: 16,
  md: spacing.component.md
};
var NAVBAR_BORDER_WIDTH_PX = 1;
var NavbarRoot = styles.styled(material.AppBar)(({ theme }) => ({
  ...paired(theme, {
    backgroundColor: surface.layers.card2,
    color: text.default.b1,
    borderColor: border.layers.card2
  }),
  borderStyle: "solid",
  borderWidth: 0,
  borderBottomWidth: NAVBAR_BORDER_WIDTH_PX,
  boxShadow: "none",
  backgroundImage: "none"
}));
var NavbarToolbar = styles.styled(material.Toolbar, {
  shouldForwardProp: (prop) => prop !== "neofloGutters" && prop !== "neofloSize"
})(({ neofloGutters = true, neofloSize = "sm" }) => ({
  minHeight: NAVBAR_HEIGHT_PX[neofloSize],
  paddingInline: neofloGutters ? NAVBAR_PADDING_INLINE_PX[neofloSize] : 0
}));
var Navbar = React47__namespace.forwardRef(
  ({
    position = "static",
    size = "sm",
    disableGutters = false,
    slotProps,
    children,
    ...rest
  }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
    NavbarRoot,
    {
      ref,
      position,
      color: "inherit",
      elevation: 0,
      ...rest,
      children: /* @__PURE__ */ jsxRuntime.jsx(
        NavbarToolbar,
        {
          variant: "dense",
          disableGutters: true,
          neofloGutters: !disableGutters,
          neofloSize: size,
          ...slotProps?.toolbar,
          children: /* @__PURE__ */ jsxRuntime.jsx(NavbarSizeContext.Provider, { value: size, children })
        }
      )
    }
  )
);
Navbar.displayName = "Navbar";

// src/components/Drawer/useSidebarToggle.ts
var SIDEBAR_PEEK_GRACE_MS = 300;
var PEEK_INSET_PX = spacing.component.xs;
var RESIZE_STEP_PX = spacing.component.xs;
var DRAG_THRESHOLD_PX = 3;
var RESIZE_HANDLE_HINT = React47__namespace.createElement(
  React47__namespace.Fragment,
  null,
  "Click to collapse",
  React47__namespace.createElement("br"),
  "Drag to resize"
);
function useSidebarToggle({
  defaultHidden = false,
  offsetTop = NAVBAR_HEIGHT_PX.sm,
  container,
  minWidth = SIDEBAR_MIN_WIDTH_PX,
  maxWidth = SIDEBAR_MAX_WIDTH_PX,
  defaultWidth = DRAWER_WIDTH_PX.sm
} = {}) {
  const [hidden, setHidden] = React47__namespace.useState(defaultHidden);
  const [peeking, setPeeking] = React47__namespace.useState(false);
  const clamp = React47__namespace.useCallback(
    (value) => Math.min(maxWidth, Math.max(minWidth, value)),
    [minWidth, maxWidth]
  );
  const [width, setRawWidth] = React47__namespace.useState(() => clamp(defaultWidth));
  const setWidth = React47__namespace.useCallback(
    (value) => setRawWidth(clamp(Math.round(value))),
    [clamp]
  );
  const drag = React47__namespace.useRef(null);
  const [resizing, setResizing] = React47__namespace.useState(false);
  const [hinting, setHinting] = React47__namespace.useState(false);
  React47__namespace.useEffect(() => {
    if (!resizing) return void 0;
    const { style } = document.body;
    const previous = { cursor: style.cursor, userSelect: style.userSelect };
    style.cursor = "col-resize";
    style.userSelect = "none";
    return () => {
      style.cursor = previous.cursor;
      style.userSelect = previous.userSelect;
    };
  }, [resizing]);
  const endPress = (event) => {
    if (!drag.current) return;
    const clicked = event.type === "pointerup" && !drag.current.moved;
    drag.current = null;
    setResizing(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    if (clicked) {
      setHinting(false);
      setHidden(true);
    }
  };
  const timer = React47__namespace.useRef(void 0);
  const showPeek = React47__namespace.useCallback(() => {
    clearTimeout(timer.current);
    setPeeking(true);
  }, []);
  const holdPeek = React47__namespace.useCallback(() => {
    clearTimeout(timer.current);
  }, []);
  const closePeek = React47__namespace.useCallback(() => {
    clearTimeout(timer.current);
    setPeeking(false);
  }, []);
  const closePeekSoon = React47__namespace.useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPeeking(false), SIDEBAR_PEEK_GRACE_MS);
  }, []);
  React47__namespace.useEffect(() => () => clearTimeout(timer.current), []);
  const toggleProps = {
    "aria-label": hidden ? "Show sidebar" : "Hide sidebar",
    onClick: () => {
      setHidden((previous) => !previous);
      closePeek();
    },
    // Hover only means something while there is a sidebar to peek at.
    onMouseEnter: hidden ? showPeek : void 0,
    onMouseLeave: hidden ? closePeekSoon : void 0
  };
  const dockProps = {
    variant: "persistent",
    open: !hidden,
    size: width,
    // A transition would trail the pointer by a frame and the edge would
    // feel loose, so it is off while the handle is held.
    disableSizeTransition: resizing
  };
  const resizeHandleProps = {
    "data-drawer-resize-handle": "",
    ...resizing && { "data-resizing": "" },
    role: "separator",
    "aria-orientation": "vertical",
    "aria-label": "Resize sidebar",
    "aria-valuenow": width,
    "aria-valuemin": minWidth,
    "aria-valuemax": maxWidth,
    tabIndex: 0,
    onPointerDown: (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = { x: event.clientX, width, moved: false };
    },
    onPointerMove: (event) => {
      const press = drag.current;
      if (!press) return;
      const travel = event.clientX - press.x;
      if (!press.moved) {
        if (Math.abs(travel) < DRAG_THRESHOLD_PX) return;
        press.moved = true;
        setResizing(true);
      }
      setWidth(press.width + travel);
    },
    onPointerUp: endPress,
    onPointerCancel: endPress,
    onKeyDown: (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        setHidden(true);
        return;
      }
      const next = {
        ArrowLeft: width - RESIZE_STEP_PX,
        ArrowRight: width + RESIZE_STEP_PX,
        Home: minWidth,
        End: maxWidth
      }[event.key];
      if (next === void 0) return;
      event.preventDefault();
      setWidth(next);
    }
  };
  const resizeTooltipProps = {
    title: RESIZE_HANDLE_HINT,
    placement: "right",
    open: hinting && !resizing && !hidden,
    onOpen: () => setHinting(true),
    onClose: () => setHinting(false)
  };
  const peekProps = {
    variant: "temporary",
    size: width,
    open: hidden && peeking,
    onClose: closePeek,
    hideBackdrop: true,
    // The modal's root covers the region under the bar and lets the
    // pointer through; the panel takes it back. Written through the
    // drawer's own paper selector, which outranks the edge and corners
    // `Drawer` draws for a docked panel.
    sx: {
      top: offsetTop,
      pointerEvents: "none",
      ...container && { position: "absolute" },
      [`& .${material.drawerClasses.paper}`]: {
        position: "absolute",
        pointerEvents: "auto",
        margin: `${PEEK_INSET_PX}px`,
        height: `calc(100% - ${PEEK_INSET_PX * 2}px)`,
        borderWidth: 1,
        borderRadius: `${radius.md}px`,
        boxShadow: elevation.large
      }
    },
    slotProps: {
      root: {
        ...container && { container },
        // Not something the reader committed to opening, so it neither
        // takes focus nor holds it.
        disableAutoFocus: true,
        disableEnforceFocus: true,
        disableRestoreFocus: true
      },
      paper: {
        onMouseEnter: holdPeek,
        onMouseLeave: closePeekSoon
      }
    }
  };
  return {
    hidden,
    setHidden,
    width,
    setWidth,
    toggleProps,
    dockProps,
    resizeHandleProps,
    resizeTooltipProps,
    peekProps,
    closePeek
  };
}
var TITLE_GAP_PX2 = spacing.component.xxs;
var META_SEPARATOR_GAP_PX = spacing.component.sm;
var META_ICON_GAP_PX = spacing.component.xxs;
var NAVBAR_META_ICON_PX = 16;
var TitleRoot2 = styles.styled("div")({
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  gap: TITLE_GAP_PX2,
  minWidth: 0
});
var TitleLine2 = styles.styled("h1")(({ theme }) => ({
  margin: 0,
  fontFamily: theme.typography.fontFamily,
  fontSize: typography.headings.h5.size,
  fontWeight: fontWeights.medium,
  lineHeight: `${typography.headings.h5.leading}px`,
  letterSpacing: `${typography.headings.h5.letterSpacing}em`,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  ...paired(theme, { color: text.default.heading })
}));
var AppBarTitleLine = styles.styled("div")(({ theme }) => ({
  margin: 0,
  fontFamily: theme.typography.fontFamily,
  fontSize: typography.body.b0.size,
  fontWeight: fontWeights.regular,
  lineHeight: `${typography.body.b0.leading}px`,
  letterSpacing: `${typography.body.b0.letterSpacing}em`,
  whiteSpace: "nowrap",
  overflow: "hidden",
  textOverflow: "ellipsis",
  ...paired(theme, { color: text.default.b1 })
}));
var MetaRow = styles.styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  minWidth: 0,
  fontFamily: theme.typography.fontFamily,
  fontSize: typography.body.b2.size,
  fontWeight: fontWeights.medium,
  lineHeight: `${typography.body.b2.leading}px`,
  letterSpacing: `${typography.body.b2.letterSpacing}em`,
  // One muted ink for the row, glyphs included — the icons inherit it
  // through `currentColor`, which is how a Phosphor icon takes its colour.
  ...paired(theme, { color: text.default.b2 })
}));
var MetaItem = styles.styled("span")({
  display: "inline-flex",
  alignItems: "center",
  gap: META_ICON_GAP_PX,
  minWidth: 0,
  whiteSpace: "nowrap",
  "& svg": { flexShrink: 0 }
});
var MetaSeparator = styles.styled("span")(({ theme }) => ({
  alignSelf: "stretch",
  marginInline: META_SEPARATOR_GAP_PX,
  borderLeftWidth: 1,
  borderLeftStyle: "solid",
  ...paired(theme, { borderColor: border.default.default })
}));
var NavbarTitle = React47__namespace.forwardRef(
  ({ meta, size, children, ...rest }, ref) => {
    const barSize = React47__namespace.useContext(NavbarSizeContext);
    if ((size ?? barSize) === "sm") {
      return /* @__PURE__ */ jsxRuntime.jsx(TitleRoot2, { ref, ...rest, children: /* @__PURE__ */ jsxRuntime.jsx(AppBarTitleLine, { children }) });
    }
    return /* @__PURE__ */ jsxRuntime.jsxs(TitleRoot2, { ref, ...rest, children: [
      /* @__PURE__ */ jsxRuntime.jsx(TitleLine2, { children }),
      meta && meta.length > 0 && /* @__PURE__ */ jsxRuntime.jsx(MetaRow, { children: meta.map((item, index) => /* @__PURE__ */ jsxRuntime.jsxs(React47__namespace.Fragment, { children: [
        index > 0 && /* @__PURE__ */ jsxRuntime.jsx(MetaSeparator, { "aria-hidden": true }),
        /* @__PURE__ */ jsxRuntime.jsxs(MetaItem, { children: [
          item.icon,
          item.label
        ] })
      ] }, index)) })
    ] });
  }
);
NavbarTitle.displayName = "NavbarTitle";
function AccountHeader({
  user,
  initials,
  avatarColor
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs(material.Box, { sx: { display: "flex", gap: 1.5, px: 1, py: 1.5 }, children: [
    /* @__PURE__ */ jsxRuntime.jsx(Avatar, { size: "md", color: avatarColor, src: user.avatarSrc, alt: user.name, children: initials }),
    /* @__PURE__ */ jsxRuntime.jsxs(material.Stack, { sx: { gap: 1, minWidth: 0, alignItems: "flex-start" }, children: [
      /* @__PURE__ */ jsxRuntime.jsxs(material.Stack, { sx: { gap: 0.25, minWidth: 0, maxWidth: "100%" }, children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          material.Typography,
          {
            variant: "body1",
            noWrap: true,
            sx: (theme) => ({
              fontWeight: fontWeights.medium,
              ...paired(theme, { color: text.default.b1 })
            }),
            children: user.name
          }
        ),
        user.email && /* @__PURE__ */ jsxRuntime.jsx(
          material.Typography,
          {
            variant: "body2",
            noWrap: true,
            sx: (theme) => ({
              fontWeight: fontWeights.medium,
              ...paired(theme, { color: text.default.b3 })
            }),
            children: user.email
          }
        )
      ] }),
      user.role && /* @__PURE__ */ jsxRuntime.jsx(Tag, { variant: "secondary", label: user.role })
    ] })
  ] });
}
AccountHeader.displayName = "AccountHeader";
function ThemeRow({
  labels
}) {
  const { mode, setMode } = useColorScheme();
  return /* @__PURE__ */ jsxRuntime.jsxs(
    material.Box,
    {
      sx: (theme) => ({
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        minHeight: 28,
        px: 1,
        typography: "body1",
        fontWeight: fontWeights.medium,
        ...paired(theme, { color: text.default.b1 })
      }),
      children: [
        labels.theme,
        /* @__PURE__ */ jsxRuntime.jsxs(
          ToggleButtonGroup,
          {
            appearance: "segmented",
            exclusive: true,
            "aria-label": labels.theme,
            value: mode ?? "system",
            onChange: (_, next) => {
              if (next) setMode(next);
            },
            children: [
              /* @__PURE__ */ jsxRuntime.jsx(ToggleButton, { value: "system", "aria-label": labels.system, children: /* @__PURE__ */ jsxRuntime.jsx(react.DesktopIcon, {}) }),
              /* @__PURE__ */ jsxRuntime.jsx(ToggleButton, { value: "light", "aria-label": labels.light, children: /* @__PURE__ */ jsxRuntime.jsx(react.SunIcon, {}) }),
              /* @__PURE__ */ jsxRuntime.jsx(ToggleButton, { value: "dark", "aria-label": labels.dark, children: /* @__PURE__ */ jsxRuntime.jsx(react.MoonIcon, {}) })
            ]
          }
        )
      ]
    }
  );
}
ThemeRow.displayName = "ThemeRow";
function initialsOf(name) {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return "";
  const first = Array.from(words[0])[0] ?? "";
  const last = words.length > 1 ? Array.from(words[words.length - 1])[0] ?? "" : "";
  return `${first}${last}`.toUpperCase();
}
var PANEL_WIDTH_PX = 240;
var PANEL_OFFSET = 1.5;
var ROW_GLYPH_PX = 16;
var DEFAULT_LABELS2 = {
  trigger: "Account",
  theme: "Theme",
  system: "System",
  light: "Light",
  dark: "Dark",
  signOut: "Sign out"
};
var AccountMenu = React47__namespace.forwardRef(
  function AccountMenu2({
    user,
    children,
    onSignOut,
    showThemeSwitch = true,
    avatarColor = "error",
    labels: labelsProp
  }, ref) {
    const [anchorEl, setAnchorEl] = React47__namespace.useState(null);
    const menuId = React47__namespace.useId();
    const isOpen = Boolean(anchorEl);
    const labels = { ...DEFAULT_LABELS2, ...labelsProp };
    const initials = user.initials ?? initialsOf(user.name);
    const close = () => setAnchorEl(null);
    const handleListClick = (event) => {
      const row = event.target.closest('[role="menuitem"]');
      if (row && row.getAttribute("aria-disabled") !== "true") close();
    };
    const rows = React47__namespace.Children.toArray(children);
    const sections = [
      [/* @__PURE__ */ jsxRuntime.jsx(AccountHeader, { user, initials, avatarColor }, "header")]
    ];
    if (rows.length > 0) sections.push(rows);
    if (showThemeSwitch) sections.push([/* @__PURE__ */ jsxRuntime.jsx(ThemeRow, { labels }, "theme")]);
    if (onSignOut) {
      sections.push([
        /* @__PURE__ */ jsxRuntime.jsxs(MenuItem2, { variant: "error", onClick: onSignOut, children: [
          /* @__PURE__ */ jsxRuntime.jsx(react.SignOutIcon, { size: ROW_GLYPH_PX }),
          labels.signOut
        ] }, "sign-out")
      ]);
    }
    const panel2 = sections.flatMap(
      (section, index) => index === 0 ? section : [/* @__PURE__ */ jsxRuntime.jsx(Divider, {}, `rule-${index}`), ...section]
    );
    return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        IconButton,
        {
          ref,
          variant: "secondary",
          appearance: "text",
          size: "sm",
          "aria-label": labels.trigger,
          "aria-haspopup": "menu",
          "aria-expanded": isOpen,
          "aria-controls": isOpen ? menuId : void 0,
          onClick: (event) => setAnchorEl(event.currentTarget),
          children: /* @__PURE__ */ jsxRuntime.jsx(Avatar, { size: "sm", color: avatarColor, src: user.avatarSrc, alt: user.name, children: initials })
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        Menu,
        {
          id: menuId,
          anchorEl,
          open: isOpen,
          onClose: close,
          anchorOrigin: { vertical: "bottom", horizontal: "right" },
          transformOrigin: { vertical: "top", horizontal: "right" },
          variant: "menu",
          slotProps: { list: { onClick: handleListClick } },
          sx: {
            [`& .${material.menuClasses.paper}`]: {
              width: PANEL_WIDTH_PX,
              mt: PANEL_OFFSET
            }
          },
          children: panel2
        }
      )
    ] });
  }
);
AccountMenu.displayName = "AccountMenu";
var ROW_PX = 40;
var ROW_INSET_PX = 8;
var BLOCK_INSET_INLINE_PX = 4;
var BLOCK_INSET_BLOCK_PX = 8;
var ROW_GAP_PX = 12;
var GLYPH_PX = 16;
var PANEL_WIDTH_PX2 = 240;
var PANEL_OFFSET_PX = 8;
var DEFAULT_LABELS3 = {
  heading: "Workspaces",
  create: "Create workspace"
};
function initialsOf2(space) {
  if (space.initials) return space.initials;
  const words = space.name.trim().split(/\s+/).filter(Boolean);
  const letters = words.length > 1 ? words.slice(0, 2).map((word) => Array.from(word)[0] ?? "") : Array.from(words[0] ?? "").slice(0, 2);
  return letters.join("").toUpperCase();
}
var WorkspaceSwitcher = React47__namespace.forwardRef(
  function WorkspaceSwitcher2({
    workspaces,
    value: valueProp,
    defaultValue,
    onChange,
    onCreate,
    collapsed = false,
    labels: labelsProp
  }, ref) {
    const [value, setValue] = utils.useControlled({
      controlled: valueProp,
      default: defaultValue ?? workspaces[0]?.id,
      name: "WorkspaceSwitcher",
      state: "value"
    });
    const [anchorEl, setAnchorEl] = React47__namespace.useState(null);
    const menuId = React47__namespace.useId();
    const isOpen = Boolean(anchorEl);
    const labels = { ...DEFAULT_LABELS3, ...labelsProp };
    const current = workspaces.find((space) => space.id === value) ?? workspaces[0];
    const close = () => setAnchorEl(null);
    const choose = (id) => {
      close();
      if (id === value) return;
      setValue(id);
      onChange?.(id);
    };
    if (!current) return null;
    const trigger = /* @__PURE__ */ jsxRuntime.jsxs(
      material.ButtonBase,
      {
        onClick: (event) => setAnchorEl(event.currentTarget),
        "aria-haspopup": "menu",
        "aria-expanded": isOpen,
        "aria-controls": isOpen ? menuId : void 0,
        "aria-label": collapsed ? current.name : void 0,
        sx: (theme) => ({
          fontFamily: fontFamilies.product.sans,
          fontSize: typography.body.b1.size,
          lineHeight: `${typography.body.b1.leading}px`,
          letterSpacing: `${typography.body.b1.letterSpacing}em`,
          fontWeight: fontWeights.medium,
          width: collapsed ? ROW_PX : "100%",
          height: ROW_PX,
          p: collapsed ? 0 : `${ROW_INSET_PX}px`,
          gap: `${ROW_GAP_PX}px`,
          justifyContent: collapsed ? "center" : "flex-start",
          borderRadius: `${radius.xs}px`,
          whiteSpace: "nowrap",
          ...paired(theme, { color: text.default.b1 }),
          '&:hover, &.Mui-focusVisible, &[aria-expanded="true"]': paired(theme, {
            backgroundColor: surface.layers.card3
          })
        }),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(Avatar, { size: "sm", shape: "mid", color: current.color ?? "primary", sx: { flexShrink: 0 }, children: initialsOf2(current) }),
          !collapsed && /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              material.Box,
              {
                component: "span",
                sx: {
                  flex: 1,
                  minWidth: 0,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  textAlign: "left"
                },
                children: current.name
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              material.Box,
              {
                component: "span",
                sx: (theme) => ({
                  display: "flex",
                  flexShrink: 0,
                  ...paired(theme, { color: icon.default.b3 })
                }),
                children: /* @__PURE__ */ jsxRuntime.jsx(react.CaretUpDownIcon, { size: GLYPH_PX })
              }
            )
          ] })
        ]
      }
    );
    return /* @__PURE__ */ jsxRuntime.jsxs(
      material.Box,
      {
        ref,
        sx: (theme) => ({
          flexShrink: 0,
          display: "flex",
          justifyContent: "center",
          px: collapsed ? 0 : `${BLOCK_INSET_INLINE_PX}px`,
          py: `${BLOCK_INSET_BLOCK_PX}px`,
          borderTop: "1px solid",
          // `card 3`'s edge: a rung darker than the rail's own `card 2`
          // edge in dark mode, so the rule reads there.
          ...paired(theme, { borderColor: border.layers.card3 })
        }),
        children: [
          collapsed ? /* @__PURE__ */ jsxRuntime.jsx(Tooltip, { title: current.name, placement: "right", children: trigger }) : trigger,
          /* @__PURE__ */ jsxRuntime.jsxs(
            Menu,
            {
              id: menuId,
              anchorEl,
              open: isOpen,
              onClose: close,
              anchorOrigin: { vertical: "top", horizontal: "left" },
              transformOrigin: { vertical: "bottom", horizontal: "left" },
              sx: {
                [`& .${material.menuClasses.paper}`]: {
                  width: PANEL_WIDTH_PX2,
                  mt: `-${PANEL_OFFSET_PX}px`,
                  ml: `${PANEL_OFFSET_PX}px`
                }
              },
              children: [
                /* @__PURE__ */ jsxRuntime.jsx(ListSubheader2, { children: labels.heading }),
                workspaces.map((space) => {
                  const isCurrent = space.id === current.id;
                  return /* @__PURE__ */ jsxRuntime.jsxs(MenuItem2, { selected: isCurrent, onClick: () => choose(space.id), children: [
                    /* @__PURE__ */ jsxRuntime.jsx(Avatar, { size: "sm", shape: "mid", color: space.color ?? "primary", children: initialsOf2(space) }),
                    /* @__PURE__ */ jsxRuntime.jsx(material.Box, { component: "span", sx: { flex: 1, minWidth: 0 }, children: space.name }),
                    isCurrent && /* @__PURE__ */ jsxRuntime.jsx(
                      material.Box,
                      {
                        component: "span",
                        sx: (theme) => ({
                          display: "flex",
                          ...paired(theme, { color: icon.success[4] })
                        }),
                        children: /* @__PURE__ */ jsxRuntime.jsx(react.CheckCircleIcon, { size: GLYPH_PX })
                      }
                    )
                  ] }, space.id);
                }),
                onCreate && /* @__PURE__ */ jsxRuntime.jsx(Divider, {}),
                onCreate && /* @__PURE__ */ jsxRuntime.jsxs(
                  MenuItem2,
                  {
                    onClick: () => {
                      close();
                      onCreate();
                    },
                    children: [
                      /* @__PURE__ */ jsxRuntime.jsx(react.PlusIcon, { size: GLYPH_PX }),
                      labels.create
                    ]
                  }
                )
              ]
            }
          )
        ]
      }
    );
  }
);
WorkspaceSwitcher.displayName = "WorkspaceSwitcher";
var TableContext = React47__namespace.createContext({
  size: "md",
  region: "body",
  stickyHeader: false
});
function useTableContext() {
  return React47__namespace.useContext(TableContext);
}
var TableRoot = styles.styled(material.Table)(({ theme }) => ({
  [`& .${material.tableRowClasses.root}:has(+ .${material.tableRowClasses.selected}) .${material.tableCellClasses.root}`]: paired(theme, { borderBottomColor: border.primary.defaultHover })
}));
var Table = React47__namespace.forwardRef(
  function Table2({ size = "md", stickyHeader = false, ...rest }, ref) {
    const context = React47__namespace.useMemo(
      () => ({ size, region: "body", stickyHeader }),
      [size, stickyHeader]
    );
    return /* @__PURE__ */ jsxRuntime.jsx(TableContext.Provider, { value: context, children: /* @__PURE__ */ jsxRuntime.jsx(TableRoot, { ref, stickyHeader, ...rest }) });
  }
);
Table.displayName = "Table";
var TableBody = React47__namespace.forwardRef(function TableBody2(props, ref) {
  const { size, stickyHeader } = useTableContext();
  const context = React47__namespace.useMemo(
    () => ({ size, region: "body", stickyHeader }),
    [size, stickyHeader]
  );
  return /* @__PURE__ */ jsxRuntime.jsx(TableContext.Provider, { value: context, children: /* @__PURE__ */ jsxRuntime.jsx(material.TableBody, { ref, ...props }) });
});
TableBody.displayName = "TableBody";

// src/components/Table/tableTokens.ts
var TABLE_ROW_HEIGHT_PX = {
  sm: 48,
  md: 56,
  lg: 64
};
var TABLE_HEADER_ROW_HEIGHT_PX = 40;
var TABLE_CELL_PADDING_INLINE_PX = 16;
var TABLE_EDGE_INSET_PX = spacing.component.xs;
var TABLE_BORDER_WIDTH_PX = 1;
var TABLE_CELL_GAP_PX = 6;
var TABLE_CELL_GAP_TWO_LINE_PX = spacing.component.xs;
var TABLE_CELL_ICON_OFFSET_PX = 2;
var TABLE_CELL_SECONDARY_GAP_PX = 2;
var tableIconInk = {
  oneLine: icon.default.b2,
  twoLine: icon.default.b3
};
var TABLE_CELL_ICON_PX = 14;
var TABLE_CHECKBOX_CELL_WIDTH_PX = 48;
var tableRowFill = surface.layers.page;
var TABLE_HEADER_LETTER_SPACING_PX = -0.12;
var tableHeaderFill = surface.layers.card2;
var tableRule = border.layers.card3;
var TABLE_SORT_ICON_PX = 16;
var TABLE_SORT_TINT_HEIGHT_PX = 20;
var TABLE_SORT_TINT_PADDING_PX = spacing.component.xxs;
var TABLE_SORT_TINT_RADIUS_PX = radius.xs;
var tableCellType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.medium,
  fontSize: typography.body.b1.size,
  lineHeight: `${typography.body.b1.leading}px`,
  letterSpacing: `${typography.body.b1.letterSpacing}em`
};
var TABLE_SECONDARY_SIZE_PX = 11;
var TABLE_SECONDARY_LEADING_PX = 13;
var tableSecondaryType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.regular,
  fontSize: TABLE_SECONDARY_SIZE_PX,
  lineHeight: `${TABLE_SECONDARY_LEADING_PX}px`
};
var tableAmountType = {
  fontFamily: fontFamilies.product.mono,
  fontWeight: fontWeights.regular,
  fontSize: typography.body.b1.size,
  lineHeight: `${typography.body.b1.leading}px`,
  letterSpacing: `${typography.body.b1.letterSpacing}em`,
  fontVariantNumeric: "tabular-nums"
};
var tableCaptionType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.regular,
  fontSize: typography.body.b2.size,
  lineHeight: `${typography.body.b2.leading}px`,
  letterSpacing: `${typography.body.b2.letterSpacing}em`
};
var tableHeaderType = {
  fontFamily: fontFamilies.product.mono,
  fontWeight: fontWeights.medium,
  fontSize: typography.body.b2.size,
  lineHeight: `${typography.body.b2.leading}px`,
  letterSpacing: `${TABLE_HEADER_LETTER_SPACING_PX}px`,
  overflow: "hidden",
  textOverflow: "ellipsis"
};
function edgeInsetStyles(inset) {
  const edge = inset ? TABLE_CELL_PADDING_INLINE_PX + TABLE_EDGE_INSET_PX : 0;
  return {
    "&:first-child": { paddingInlineStart: edge },
    "&:last-child": { paddingInlineEnd: edge }
  };
}
var CellRoot = styles.styled(material.TableCell, {
  shouldForwardProp: (prop) => prop !== "neofloRegion"
})(({ theme, neofloRegion, padding, align }) => {
  const head = neofloRegion === "head";
  const bare = padding === "none";
  return {
    ...head ? tableHeaderType : tableCellType,
    ...paired(theme, {
      color: head ? text.default.b3 : text.default.b1,
      borderBottomColor: tableRule
    }),
    borderBottomStyle: "solid",
    borderBottomWidth: TABLE_BORDER_WIDTH_PX,
    // No vertical padding at all: the row fixes the height and
    // `vertical-align: middle` centres whatever is in here, which is what
    // lets one line and two lines share a row without either knowing.
    paddingBlock: 0,
    // One line, because the row is one height. A wrapping cell is the one
    // thing that can break the design: `height` on a `<tr>` is a floor
    // rather than a ceiling, so a second line pushes that row taller than
    // its neighbours and the table stops reading as a grid. The design has
    // no wrapping cell anywhere — its long-text variant truncates, and the
    // only two-line cell is a deliberate `secondary`.
    //
    // A column that genuinely needs prose says so:
    // `sx={{ whiteSpace: 'normal' }}`, and pairs it with a `maxWidth` or an
    // ellipsis.
    whiteSpace: "nowrap",
    paddingInline: bare ? 0 : TABLE_CELL_PADDING_INLINE_PX,
    ...edgeInsetStyles(!bare),
    // A selection column is as narrow as its control, with the cell's own
    // padding either side and nothing else. The control's padding goes, which is
    // the same move MUI makes for its dense tables: it is a touch target
    // on a form, and here it is 9px of dead space in a 32px column.
    //
    // `&&` rather than `&`, to raise the rule to two classes. At one class
    // it ties with the control's own, and a tie is settled by which
    // emotion class was inserted first — which depends on render order, so
    // the header's checkbox kept its padding and the body's lost it.
    ...padding === "checkbox" && {
      width: TABLE_CHECKBOX_CELL_WIDTH_PX,
      "&& > *": { padding: 0 }
    },
    // Inherited by the layout row below, the way MUI has
    // `align="right"` reach `TableSortLabel` through `flex-direction`.
    ...align === "center" && { justifyContent: "center" },
    // The header strip's fill, whether or not it is pinned. It has to be
    // opaque while it is — rows would otherwise scroll through it — and
    // the design now gives it a fill regardless, so `stickyHeader` no
    // longer changes how the strip looks, only where it sits.
    ...head && paired(theme, { backgroundColor: tableHeaderFill })
  };
});
var CellLayout = styles.styled("span", {
  shouldForwardProp: (prop) => prop !== "neofloTwoLine"
})(({ neofloTwoLine }) => ({
  display: "flex",
  flexDirection: "inherit",
  justifyContent: "inherit",
  // A glyph beside one line centres against it, because there the line
  // box and the text are the same thing. Beside two lines it aligns to
  // the top and is nudged down onto the first line's cap height —
  // centred against a 35px block it floats between the two and reads as
  // belonging to neither.
  alignItems: neofloTwoLine ? "flex-start" : "center",
  gap: neofloTwoLine ? TABLE_CELL_GAP_TWO_LINE_PX : TABLE_CELL_GAP_PX,
  minWidth: 0
}));
var LeadingSlot = styles.styled("span", {
  shouldForwardProp: (prop) => prop !== "neofloTwoLine"
})(({ theme, neofloTwoLine }) => ({
  display: "inline-flex",
  alignItems: "center",
  flexShrink: 0,
  // The 2 that lands a top-aligned glyph on the first line's cap
  // height rather than on its line box.
  marginBlockStart: neofloTwoLine ? TABLE_CELL_ICON_OFFSET_PX : 0,
  ...paired(theme, {
    color: neofloTwoLine ? tableIconInk.twoLine : tableIconInk.oneLine
  })
}));
var TextColumn = styles.styled("span")({
  display: "flex",
  flexDirection: "column",
  gap: TABLE_CELL_SECONDARY_GAP_PX,
  minWidth: 0
});
var SecondaryLine = styles.styled("span")(({ theme }) => ({
  ...tableSecondaryType,
  ...paired(theme, { color: text.default.b3 })
}));
var TableCell = React47__namespace.forwardRef(
  function TableCell2({ icon: icon2, secondary, children, ...rest }, ref) {
    const { region } = useTableContext();
    const twoLine = secondary != null;
    const textBlock = twoLine ? /* @__PURE__ */ jsxRuntime.jsxs(TextColumn, { children: [
      children,
      /* @__PURE__ */ jsxRuntime.jsx(SecondaryLine, { "data-neoflo-table-secondary": true, children: secondary })
    ] }) : children;
    return /* @__PURE__ */ jsxRuntime.jsx(CellRoot, { ref, neofloRegion: region, ...rest, children: icon2 != null ? /* @__PURE__ */ jsxRuntime.jsxs(CellLayout, { neofloTwoLine: twoLine, children: [
      /* @__PURE__ */ jsxRuntime.jsx(LeadingSlot, { neofloTwoLine: twoLine, "data-neoflo-table-icon": true, children: icon2 }),
      textBlock
    ] }) : textBlock });
  }
);
TableCell.displayName = "TableCell";
var TableContainer = React47__namespace.forwardRef(function TableContainer2(props, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(material.TableContainer, { ref, ...props });
});
TableContainer.displayName = "TableContainer";
var TableHead = React47__namespace.forwardRef(function TableHead2(props, ref) {
  const { size, stickyHeader } = useTableContext();
  const context = React47__namespace.useMemo(
    () => ({ size, region: "head", stickyHeader }),
    [size, stickyHeader]
  );
  return /* @__PURE__ */ jsxRuntime.jsx(TableContext.Provider, { value: context, children: /* @__PURE__ */ jsxRuntime.jsx(material.TableHead, { ref, ...props }) });
});
TableHead.displayName = "TableHead";
var STATE_FILL = {
  default: tableRowFill,
  error: surface.error.subtle,
  success: surface.success.subtle
};
var STATE_HOVER_FILL = {
  default: surface.layers.card1,
  error: surface.error.subtleHover,
  success: surface.success.subtleHover
};
function rowStateStyles(theme, state) {
  return {
    ...paired(theme, { backgroundColor: STATE_FILL[state] }),
    // MUI's hover rule is two classes and a pseudo-class deep, so it
    // outranks the plain fill above no matter which is written first.
    // Both have to be answered, and `state` has to answer both.
    [`&.${material.tableRowClasses.hover}:hover`]: paired(theme, {
      backgroundColor: STATE_HOVER_FILL[state]
    })
  };
}
var RowRoot = styles.styled(material.TableRow, {
  shouldForwardProp: (prop) => prop !== "neofloHeight" && prop !== "neofloState" && prop !== "neofloDisabled" && prop !== "neofloLastRule"
})(
  ({
    theme,
    neofloHeight,
    neofloState,
    neofloDisabled,
    neofloLastRule
  }) => ({
    height: neofloHeight,
    ...rowStateStyles(theme, neofloState),
    // The table closes on its last row rather than on a rule. The
    // hairline is a divider between two rows, so the row with nothing
    // under it has nothing to be divided from; a line there reads as an
    // underline on the table instead. Reached through the cells because
    // that is where the border is drawn.
    //
    // Body rows only. A header row is also the last child of its own
    // section, and the line under the strip is the one hairline that is
    // not a divider between two rows — it is what makes the strip a
    // strip.
    ...neofloLastRule && {
      "&:last-child": {
        [`& .${material.tableCellClasses.root}`]: { borderBottomWidth: 0 }
      }
    },
    [`&.${material.tableRowClasses.selected}`]: {
      ...paired(theme, { backgroundColor: surface.layers.card1 }),
      "&:hover": paired(theme, { backgroundColor: surface.layers.card1 }),
      // The lower half of the bracket. It reaches into the cells because
      // that is where the hairline is drawn; the row's own `border-bottom`
      // would lose the collapse to it.
      [`& .${material.tableCellClasses.root}`]: paired(theme, {
        borderBottomColor: border.primary.defaultHover
      })
    },
    // Last, so it holds against `selected` and `hover` alike: a disabled
    // row is disabled whatever else is true of it.
    ...neofloDisabled && {
      pointerEvents: "none",
      // Back to the resting fill, not to transparent. A disabled row
      // drops whatever its `state` or its selection was painting, but a
      // row is opaque now — a transparent one would show the card
      // behind it while every row around it shows `layers/page`.
      [`&, &.${material.tableRowClasses.hover}:hover, &.${material.tableRowClasses.selected}`]: paired(theme, { backgroundColor: tableRowFill }),
      [`& .${material.tableCellClasses.root}`]: paired(theme, {
        color: text.disabled.default,
        borderBottomColor: border.disabled.default
      }),
      // A cell's second line and its leading glyph both paint their own
      // ink, so neither inherits this one — and both of those inks are
      // *darker* than the disabled grey, which would leave a greyed row
      // with its quietest parts the loudest things in it.
      "& [data-neoflo-table-secondary], & [data-neoflo-table-icon]": paired(
        theme,
        { color: text.disabled.default }
      )
    }
  })
);
var TableRow = React47__namespace.forwardRef(
  function TableRow2({ state = "default", disabled = false, ...rest }, ref) {
    const { size, region } = useTableContext();
    return /* @__PURE__ */ jsxRuntime.jsx(
      RowRoot,
      {
        ref,
        neofloHeight: region === "head" ? TABLE_HEADER_ROW_HEIGHT_PX : TABLE_ROW_HEIGHT_PX[size],
        neofloState: state,
        neofloDisabled: disabled,
        neofloLastRule: region === "body",
        "aria-disabled": disabled || void 0,
        ...rest
      }
    );
  }
);
TableRow.displayName = "TableRow";
var SortLabelRoot = styles.styled(material.TableSortLabel)(({ theme }) => ({
  // The header's own type, not the cell's. This element sits inside the
  // header cell and sets `font-family` itself, so anything but the
  // header type here leaves a sortable column in the sans while the
  // column beside it is in the mono.
  ...tableHeaderType,
  minHeight: TABLE_SORT_TINT_HEIGHT_PX,
  paddingInline: TABLE_SORT_TINT_PADDING_PX,
  gap: TABLE_SORT_TINT_PADDING_PX,
  borderRadius: TABLE_SORT_TINT_RADIUS_PX,
  // The cell's ink, held through every state. MUI moves the label to
  // `text.secondary` on hover and focus and `text.primary` when active;
  // the design keeps one colour and changes the background instead.
  color: "inherit",
  // The tint used to be `surface/default/default` against a header with
  // no fill of its own. The strip now carries `surface/layers/card 2`,
  // which is the same colour in light, so the affordance had to move off
  // it or it would paint the header its own shade and disappear. It goes
  // one rung along its own interactive ladder, which is also the ladder
  // the strip is deliberately *not* on — see `tableHeaderFill`.
  "&:hover": {
    color: "inherit",
    ...paired(theme, { backgroundColor: surface.default.defaultHover }),
    // Restated under `:hover` because MUI fades the glyph to 50% there,
    // and that rule is a class more specific than the one below — left
    // alone, the glyph would be full strength at rest and washed out in
    // the one state the design draws it in.
    [`& .${material.tableSortLabelClasses.icon}`]: { opacity: 1 }
  },
  "&:focus-visible": {
    color: "inherit",
    ...paired(theme, { backgroundColor: surface.default.defaultHover })
  },
  [`&.${material.tableSortLabelClasses.active}`]: {
    // A sorted column earns the darker ink. The design does not draw a
    // sorted header — see DESIGNER_QUESTIONS.md #48.
    ...paired(theme, { color: text.default.b1 }),
    [`& .${material.tableSortLabelClasses.icon}`]: { color: "inherit" }
  },
  [`& .${material.tableSortLabelClasses.icon}`]: {
    // MUI's `opacity: 0` at rest is left standing: the design draws a sort
    // glyph in its two hover variants and in neither resting one, so a
    // sortable column looks like any other until the pointer reaches it.
    // The glyph still occupies its space, so nothing moves when it
    // appears. What is corrected is the strength — MUI fades it to 50% on
    // hover, and the design draws it in the label's own ink.
    //
    // MUI's 18px glyph and its 4px margins go with it: the gap above puts
    // the same 4 between label and glyph in either order.
    //
    // Sized with `width`/`height` rather than MUI's `font-size`, because
    // the glyph is a Phosphor SVG carrying its own 24px width and height
    // attributes from `IconContext` — a font size would not reach it.
    width: TABLE_SORT_ICON_PX,
    height: TABLE_SORT_ICON_PX,
    flexShrink: 0,
    color: "inherit",
    marginInline: 0,
    // MUI rotates one arrow to mean two directions. Two glyphs are used
    // instead, so the rotation would undo them.
    transform: "none"
  }
}));
var SORTED_GLYPH = { asc: react.ArrowUpIcon, desc: react.ArrowDownIcon };
var TableSortLabel = React47__namespace.forwardRef(function TableSortLabel2({ active = false, direction = "asc", ...rest }, ref) {
  const Glyph = active ? SORTED_GLYPH[direction] : react.ArrowsDownUpIcon;
  return /* @__PURE__ */ jsxRuntime.jsx(
    SortLabelRoot,
    {
      ref,
      active,
      direction,
      IconComponent: Glyph,
      ...rest
    }
  );
});
TableSortLabel.displayName = "TableSortLabel";
var DataGridContext = React47__namespace.createContext({
  rowNoun: "rows"
});
function useDataGridContext() {
  return React47__namespace.useContext(DataGridContext);
}
function DataGridMenuItem({
  iconStart,
  iconEnd,
  inert,
  children,
  ...rest
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs(MenuItem2, { ...rest, disableRipple: inert || rest.disableRipple, children: [
    iconStart,
    children,
    iconEnd
  ] });
}
DataGridMenuItem.displayName = "DataGridMenuItem";
function DataGridSortMenuItem(props) {
  const { colDef, onClick } = props;
  const apiRef = xDataGrid.useGridApiContext();
  const rootProps = xDataGrid.useGridRootProps();
  const sortModel = xDataGrid.useGridSelector(apiRef, xDataGrid.gridSortModelSelector);
  const sortBy = React47__namespace.useCallback(
    (next, event) => {
      onClick(event);
      apiRef.current.sortColumn(colDef.field, next);
    },
    [apiRef, colDef.field, onClick]
  );
  const direction = sortModel.find((item) => item.field === colDef.field)?.sort ?? null;
  if (!colDef.sortable) {
    return null;
  }
  const label = (key) => {
    const value = rootProps.localeText[key];
    return typeof value === "function" ? value(colDef) : value;
  };
  return /* @__PURE__ */ jsxRuntime.jsxs(React47__namespace.Fragment, { children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      MenuItem2,
      {
        selected: direction === "asc",
        onClick: (event) => sortBy("asc", event),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(react.ArrowUpIcon, { size: TABLE_SORT_ICON_PX }),
          label("columnMenuSortAsc")
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsxs(
      MenuItem2,
      {
        selected: direction === "desc",
        onClick: (event) => sortBy("desc", event),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(react.ArrowDownIcon, { size: TABLE_SORT_ICON_PX }),
          label("columnMenuSortDesc")
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsxs(
      MenuItem2,
      {
        disabled: direction === null,
        onClick: (event) => sortBy(null, event),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(react.XIcon, { size: TABLE_SORT_ICON_PX }),
          label("columnMenuUnsort")
        ]
      }
    )
  ] });
}
DataGridSortMenuItem.displayName = "DataGridSortMenuItem";

// src/components/DataGrid/dataGridTokens.ts
var DATA_GRID_ROW_HEIGHT_PX = TABLE_ROW_HEIGHT_PX;
var DATA_GRID_HEADER_HEIGHT_PX = TABLE_HEADER_ROW_HEIGHT_PX;
var dataGridCaptionType = tableCaptionType;
var dataGridHeaderType = tableHeaderType;
var dataGridCellType = {
  fontFamily: fontFamilies.product.sans,
  fontWeight: fontWeights.medium,
  fontSize: typography.body.b1.size,
  letterSpacing: `${typography.body.b1.letterSpacing}em`
};
var DATA_GRID_EDGE_INSET_CALC = `calc(${TABLE_CELL_PADDING_INLINE_PX}px + (1 - var(--DataGrid-hasScrollX, 0)) * ${TABLE_EDGE_INSET_PX}px)`;
var DATA_GRID_SKELETON_BAR_HEIGHT_PX = 20;
var DATA_GRID_SKELETON_BAR_RADIUS_PX = radius.xs;
var DATA_GRID_FOOTER_CONTROL_GAP_PX = spacing.component.xxs;
var DATA_GRID_FOOTER_LABEL_GAP_PX = spacing.component.xs;
var DATA_GRID_FOOTER_HEIGHT_PX = 48;
var DATA_GRID_CHECKBOX_INSET_PULL_PX = selectorInsetPx("md");
var Strip = styles.styled("div")({
  display: "flex",
  alignItems: "center",
  gap: DATA_GRID_FOOTER_LABEL_GAP_PX
});
var Count = styles.styled("span")(({ theme }) => ({
  ...dataGridCaptionType,
  ...paired(theme, { color: text.default.b2 }),
  whiteSpace: "nowrap"
}));
var Controls = styles.styled("div")({
  display: "flex",
  alignItems: "center",
  gap: DATA_GRID_FOOTER_CONTROL_GAP_PX
});
function isUnknown(rowCount) {
  return rowCount == null || rowCount < 0;
}
function DataGridPagination() {
  const apiRef = xDataGrid.useGridApiContext();
  const { rowNoun } = useDataGridContext();
  const { page, pageSize } = xDataGrid.useGridSelector(
    apiRef,
    xDataGrid.gridPaginationModelSelector
  );
  const rowCount = xDataGrid.useGridSelector(apiRef, xDataGrid.gridPaginationRowCountSelector);
  const pageCount = xDataGrid.useGridSelector(apiRef, xDataGrid.gridPageCountSelector);
  const unknownTotal = isUnknown(rowCount);
  const noun = rowNoun ? ` ${rowNoun}` : "";
  const from = page * pageSize + 1;
  const to = unknownTotal ? (page + 1) * pageSize : Math.min(rowCount, (page + 1) * pageSize);
  let label;
  if (!unknownTotal && rowCount === 0) {
    label = `0${noun}`;
  } else if (unknownTotal) {
    label = `${from}\u2013${to}`;
  } else {
    label = `${from}\u2013${to} of ${rowCount}${noun}`;
  }
  const atStart = page === 0;
  const atEnd = !unknownTotal && page >= pageCount - 1;
  return /* @__PURE__ */ jsxRuntime.jsxs(Strip, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(Count, { children: label }),
    /* @__PURE__ */ jsxRuntime.jsxs(Controls, { children: [
      !atStart && /* @__PURE__ */ jsxRuntime.jsx(
        IconButton,
        {
          variant: "secondary",
          size: "sm",
          "aria-label": "Go to first page",
          onClick: () => {
            apiRef.current.setPage(0);
          },
          children: /* @__PURE__ */ jsxRuntime.jsx(react.CaretDoubleLeftIcon, {})
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        IconButton,
        {
          variant: "secondary",
          size: "sm",
          "aria-label": "Go to previous page",
          disabled: atStart,
          onClick: () => {
            apiRef.current.setPage(page - 1);
          },
          children: /* @__PURE__ */ jsxRuntime.jsx(react.CaretLeftIcon, {})
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        IconButton,
        {
          variant: "secondary",
          size: "sm",
          "aria-label": "Go to next page",
          disabled: atEnd,
          onClick: () => {
            apiRef.current.setPage(page + 1);
          },
          children: /* @__PURE__ */ jsxRuntime.jsx(react.CaretRightIcon, {})
        }
      )
    ] })
  ] });
}
DataGridPagination.displayName = "DataGridPagination";
function gridGlyph(Glyph, name) {
  function DataGridGlyph({
    className
  }) {
    return /* @__PURE__ */ jsxRuntime.jsx(Glyph, { className, size: TABLE_SORT_ICON_PX });
  }
  DataGridGlyph.displayName = name;
  return DataGridGlyph;
}
var SkeletonBar = styles.styled("div")(({ theme }) => ({
  width: "100%",
  height: DATA_GRID_SKELETON_BAR_HEIGHT_PX,
  borderRadius: DATA_GRID_SKELETON_BAR_RADIUS_PX,
  ...paired(theme, { backgroundColor: surface.primary.subtle })
}));
function DataGridSkeletonBar() {
  return /* @__PURE__ */ jsxRuntime.jsx(SkeletonBar, { "aria-hidden": true });
}
DataGridSkeletonBar.displayName = "DataGridSkeletonBar";
var DataGridCheckbox = React47__namespace.forwardRef(function DataGridCheckbox2({ slotProps, material, density, fullWidth, size, ...rest }, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    Checkbox,
    {
      ...material,
      ...rest,
      ref,
      slotProps: { input: slotProps?.htmlInput }
    }
  );
});
DataGridCheckbox.displayName = "DataGridCheckbox";
function DataGridTooltip({
  material,
  ...rest
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(Tooltip, { ...material, ...rest });
}
DataGridTooltip.displayName = "DataGridTooltip";
var DATA_GRID_SLOTS = {
  pagination: DataGridPagination,
  baseCheckbox: DataGridCheckbox,
  baseTooltip: DataGridTooltip,
  baseMenuItem: DataGridMenuItem,
  baseSkeleton: DataGridSkeletonBar,
  columnUnsortedIcon: gridGlyph(react.ArrowsDownUpIcon, "DataGridUnsortedIcon"),
  columnSortedAscendingIcon: gridGlyph(react.ArrowUpIcon, "DataGridAscendingIcon"),
  columnSortedDescendingIcon: gridGlyph(
    react.ArrowDownIcon,
    "DataGridDescendingIcon"
  ),
  columnMenuIcon: gridGlyph(react.DotsThreeVerticalIcon, "DataGridMenuIcon"),
  columnMenuSortAscendingIcon: gridGlyph(react.ArrowUpIcon, "DataGridAscendingIcon"),
  columnMenuSortDescendingIcon: gridGlyph(
    react.ArrowDownIcon,
    "DataGridDescendingIcon"
  ),
  columnMenuFilterIcon: gridGlyph(react.FunnelIcon, "DataGridFilterIcon"),
  columnMenuHideIcon: gridGlyph(react.EyeSlashIcon, "DataGridHideIcon"),
  columnMenuManageColumnsIcon: gridGlyph(react.ColumnsIcon, "DataGridColumnsIcon")
};
var DATA_GRID_COLUMN_MENU_SLOTS = {
  columnMenuSortItem: DataGridSortMenuItem
};
var DATA_GRID_ROW_STATE_CLASS = {
  error: "NeofloDataGrid-row--error",
  success: "NeofloDataGrid-row--success",
  disabled: "NeofloDataGrid-row--disabled"
};
function dataGridStyles(theme) {
  const inset = DATA_GRID_EDGE_INSET_CALC;
  return {
    // One `paired()` call for everything mode-aware on this element, not
    // two: each call emits its dark half under the same nested selector
    // key, so a second one at the same level silently replaces the first.
    //
    // `--DataGrid-rowBorderColor` is the hairline every rule and cell
    // border in the grid reads, so the design's `border.layers.card1`
    // reaches all of them from here.
    ...paired(theme, {
      "--DataGrid-rowBorderColor": border.layers.card1,
      color: text.default.b1
    }),
    // A header label is told from its data by colour, not by weight.
    "--unstable_DataGrid-headWeight": fontWeights.regular,
    // ── A stack of bands, not a card ──────────────────────────────
    // The same call the table makes: no outer border, no radius, no fill
    // of its own, so a grid takes the colour of whatever it is dropped
    // onto and the edge around it belongs to a `Card`.
    border: "none",
    borderRadius: 0,
    backgroundColor: "transparent",
    // No `min-height` floor here, deliberately. MUI's grid is
    // `height: 100%`, and a floor looks like a kindness for the parent
    // that has no height of its own — but `height: 100%` of a 128px
    // parent is 128px, and a 320px floor beats it. Every container
    // shorter than the floor got a grid hanging out of the bottom of it,
    // rendering rows it had no room for. A grid takes the height it is
    // given; `autoHeight` is the answer for a parent that gives none.
    // ── Cells ─────────────────────────────────────────────────────
    // No leading here: the grid centres a cell's single line by setting
    // `line-height` to the row height, so the design's 20 is enforced by
    // the row instead. See `dataGridCellType`.
    [`& .${xDataGrid.gridClasses.cell}`]: {
      ...dataGridCellType,
      ...paired(theme, { color: text.default.b1 }),
      paddingInline: TABLE_CELL_PADDING_INLINE_PX
    },
    // Every row ends with an empty filler cell, and it carries the `cell`
    // class — so the padding above gave a zero-width element 16px of
    // width, the rows came out 16 wider than the columns the grid had
    // measured, and each one lost 16px off its right edge to a scroll it
    // did not know it had.
    [`& .${xDataGrid.gridClasses.cellEmpty}`]: { padding: 0 },
    // A selection column reads from its inset edge rather than from the
    // middle of a 50px box, so the control is pulled back onto that edge
    // by the padding it carries — see `DATA_GRID_CHECKBOX_INSET_PULL_PX`.
    // The halo itself is the control's own: `Checkbox` ships a 32px
    // target, which is the header's height exactly, so there is no
    // padding to set here any more.
    //
    // The control is reached by its own class rather than as a direct
    // child: in a body cell it is one, but a header cell wraps it in the
    // draggable and title containers, so `> *` would reach one and leave
    // the other alone.
    //
    // Where the column's own padding is settled is the edge inset at the
    // end of this object, not here.
    [`& .${xDataGrid.gridClasses.columnHeaderCheckbox} .${material.checkboxClasses.root},
      & .${xDataGrid.gridClasses.cellCheckbox} .${material.checkboxClasses.root}`]: {
      marginInlineStart: -DATA_GRID_CHECKBOX_INSET_PULL_PX
    },
    // And nothing in that column clips. A grid cell hides its overflow so
    // a long label ends in an ellipsis, but the pull above puts 8px of
    // the halo back over the inset, outside the cell's content box —
    // hidden here would slice that side of the ring off flat. Scoped to
    // the selection column, so every other cell keeps its ellipsis.
    [`& .${xDataGrid.gridClasses.columnHeaderCheckbox}, & .${xDataGrid.gridClasses.cellCheckbox},
      & .${xDataGrid.gridClasses.columnHeaderCheckbox} .${xDataGrid.gridClasses.columnHeaderDraggableContainer},
      & .${xDataGrid.gridClasses.columnHeaderCheckbox} .${xDataGrid.gridClasses.columnHeaderTitleContainer},
      & .${xDataGrid.gridClasses.columnHeaderCheckbox} .${xDataGrid.gridClasses.columnHeaderTitleContainerContent}`]: {
      overflow: "visible"
    },
    // ── Hairlines ─────────────────────────────────────────────────
    // The grid draws the rule as a `border-top` per cell with the first
    // row's set to transparent, and the last row gets nothing under it.
    // That is now what the table does too, so there is nothing to
    // correct: the hairline is a divider between two rows, and the row
    // with nothing under it has nothing to be divided from.
    //
    // This used to add a `border-bottom` to the last visible row,
    // because the Product Design System sheet ended its table on a
    // rule. The Self-Serve report ends it on the last row instead, and
    // is followed here for the same reason it is followed elsewhere on
    // this component. See DESIGNER_QUESTIONS.md #64.
    // The resting fill on a row. The strip above is `layers/card 2`,
    // a row is `layers/page`, and hover and selection are
    // `layers/card 1` between them.
    [`& .${xDataGrid.gridClasses.row}`]: paired(theme, { backgroundColor: tableRowFill }),
    // The design draws no vertical rules, and the grid draws one between
    // every pair of headers. They are also the handle a column is resized
    // by, so they are hidden rather than removed: nothing at rest, and
    // there as soon as the pointer is on the header it belongs to.
    [`& .${xDataGrid.gridClasses.columnSeparator}`]: {
      opacity: 0,
      ...paired(theme, { color: border.layers.card1 })
    },
    [`& .${xDataGrid.gridClasses.columnHeader}:hover .${xDataGrid.gridClasses.columnSeparator},
      & .${xDataGrid.gridClasses["columnSeparator--resizing"]}`]: { opacity: 1 },
    // The last column's separator has nothing on the other side of it, and
    // it is centred on the boundary — so it hangs 5px past the last column
    // and makes the grid think it has something to scroll to.
    [`& .${xDataGrid.gridClasses["columnHeader--last"]} .${xDataGrid.gridClasses.columnSeparator}`]: {
      display: "none"
    },
    // ── Rows ──────────────────────────────────────────────────────
    // Hover and selection are the same fill, which is what the design
    // draws; MUI blends both from `primary.main` at a few per cent, and
    // tells them apart by depth. Here the pair of primary hairlines does
    // that instead. Both lines are `border-top`s on separate elements —
    // the row's own and the next row's — so unlike the table there is no
    // collapsed border tie to lose, and a selected *first* row gets its
    // upper line too.
    [`& .${xDataGrid.gridClasses.row}:hover, & .${xDataGrid.gridClasses.row}.Mui-selected, & .${xDataGrid.gridClasses.row}.Mui-selected:hover`]: paired(theme, { backgroundColor: surface.layers.card1 }),
    [`& .${xDataGrid.gridClasses.row}.Mui-selected, & .${xDataGrid.gridClasses.row}.Mui-selected + .${xDataGrid.gridClasses.row}`]: paired(
      theme,
      { "--rowBorderColor": border.primary.defaultHover }
    ),
    // ── Row states, read off the row's own data ───────────────────
    [`& .${DATA_GRID_ROW_STATE_CLASS.error}`]: {
      ...paired(theme, { backgroundColor: surface.error.subtle }),
      "&:hover": paired(theme, { backgroundColor: surface.error.subtleHover })
    },
    [`& .${DATA_GRID_ROW_STATE_CLASS.success}`]: {
      ...paired(theme, { backgroundColor: surface.success.subtle }),
      "&:hover": paired(theme, {
        backgroundColor: surface.success.subtleHover
      })
    },
    [`& .${DATA_GRID_ROW_STATE_CLASS.disabled}`]: {
      ...paired(theme, { "--rowBorderColor": border.disabled.default }),
      [`& .${xDataGrid.gridClasses.cell}`]: paired(theme, { color: text.disabled.default })
    },
    // ── The header strip ──────────────────────────────────────────
    // Filled with the design's own header surface, which also answers
    // the practical requirement: a grid header is always pinned over a
    // scrolling body, and a transparent one would have rows moving
    // through it. Shared with `Table`, so the two strips match.
    [`& .${xDataGrid.gridClasses.columnHeaders}, & .${xDataGrid.gridClasses.columnHeader}`]: paired(theme, {
      backgroundColor: tableHeaderFill
    }),
    [`& .${xDataGrid.gridClasses.columnHeader}`]: {
      ...dataGridHeaderType,
      ...paired(theme, { color: text.default.b3 }),
      paddingInline: TABLE_CELL_PADDING_INLINE_PX
    },
    // The line under the strip, a rung darker than the ones between
    // rows. It is set on the header container rather than on each
    // header cell: the grid gives a cell its rule as a `border-top`, so
    // a bottom border per header would be a second line rather than a
    // recolouring of the first.
    [`& .${xDataGrid.gridClasses.columnHeaders}`]: {
      borderBottom: `${TABLE_BORDER_WIDTH_PX}px solid`,
      ...paired(theme, { borderBottomColor: tableRule })
    },
    // The label is its own element inside the header cell, and MUI styles
    // it directly -- `line-height: normal` and the grid's own font stack,
    // neither of which the rule above reaches. `normal` is close to 16 at
    // 12px and not equal to it, and the family has to be restated here or
    // the mono stops at the cell and the label renders in the sans.
    [`& .${xDataGrid.gridClasses.columnHeaderTitle}`]: {
      fontFamily: dataGridHeaderType.fontFamily,
      fontWeight: dataGridHeaderType.fontWeight,
      lineHeight: dataGridHeaderType.lineHeight,
      letterSpacing: dataGridHeaderType.letterSpacing
    },
    // The tint behind a sortable column's label while the pointer is on
    // it. `flex: 0 1 auto` is what makes it hug the label instead of
    // filling the cell — MUI gives the container `flex: 1` — and the auto
    // margin holds it against the side the column reads from.
    [`& .${xDataGrid.gridClasses["columnHeader--sortable"]} .${xDataGrid.gridClasses.columnHeaderTitleContainer}`]: {
      flex: "0 1 auto",
      gap: TABLE_SORT_TINT_PADDING_PX,
      minHeight: TABLE_SORT_TINT_HEIGHT_PX,
      paddingInline: TABLE_SORT_TINT_PADDING_PX,
      borderRadius: TABLE_SORT_TINT_RADIUS_PX,
      marginInlineEnd: "auto"
    },
    [`& .${xDataGrid.gridClasses["columnHeader--alignRight"]} .${xDataGrid.gridClasses.columnHeaderTitleContainer}`]: {
      marginInlineEnd: 0,
      marginInlineStart: "auto"
    },
    [`& .${xDataGrid.gridClasses["columnHeader--alignCenter"]} .${xDataGrid.gridClasses.columnHeaderTitleContainer}`]: {
      marginInline: "auto"
    },
    // One rung down from the strip's own fill, for the reason
    // `TableSortLabel` gives: the tint and the header used to be
    // different surfaces and are now the same one.
    [`& .${xDataGrid.gridClasses["columnHeader--sortable"]}:hover .${xDataGrid.gridClasses.columnHeaderTitleContainer}`]: paired(theme, { backgroundColor: surface.default.defaultHover }),
    // The glyphs inside that tint are the design's 16px ones with no
    // chrome of their own: the tint is the affordance, so a second hover
    // fill behind the arrow would read as a control inside a control.
    [`& .${xDataGrid.gridClasses.sortButton}, & .${xDataGrid.gridClasses.menuIconButton}`]: {
      padding: 0,
      borderRadius: TABLE_SORT_TINT_RADIUS_PX,
      color: "inherit",
      "&:hover": { backgroundColor: "transparent" }
    },
    [`& .${xDataGrid.gridClasses.sortIcon}, & .${xDataGrid.gridClasses.menuIcon} svg`]: {
      width: TABLE_SORT_ICON_PX,
      height: TABLE_SORT_ICON_PX,
      fontSize: TABLE_SORT_ICON_PX
    },
    // The ring a focused cell draws, on the design's focus border rather
    // than on `primary.main` at half opacity.
    [`& .${xDataGrid.gridClasses.cell}:focus, & .${xDataGrid.gridClasses.cell}:focus-within,
      & .${xDataGrid.gridClasses.columnHeader}:focus, & .${xDataGrid.gridClasses.columnHeader}:focus-within`]: paired(
      theme,
      { outlineColor: border.primary.focus }
    ),
    // ── The footer band ───────────────────────────────────────────
    // No border of its own: the last row's hairline is already there, and
    // two rules a pixel apart read as one thick one.
    [`& .${xDataGrid.gridClasses.footerContainer}`]: {
      minHeight: DATA_GRID_FOOTER_HEIGHT_PX,
      height: DATA_GRID_FOOTER_HEIGHT_PX,
      border: "none",
      paddingInline: inset
    },
    [`& .${xDataGrid.gridClasses.selectedRowCount}, & .${xDataGrid.gridClasses.rowCount}`]: {
      ...dataGridCaptionType,
      ...paired(theme, { color: text.default.b2 }),
      margin: 0
    },
    // ── Overlays ──────────────────────────────────────────────────
    [`& .${xDataGrid.gridClasses.overlay}`]: {
      ...dataGridCaptionType,
      ...paired(theme, { color: text.default.b2 }),
      backgroundColor: "transparent"
    },
    // ── The edge inset ────────────────────────────────────────────
    // The row's 8px, spent on the two columns that touch the edge
    // exactly as the table spends it. `[aria-colindex='1']` picks up the
    // first header and the first cell in one selector, including a
    // selection column, which the design also insets. The last cell is
    // found through the empty filler cell the grid always renders after
    // it, since `:last-child` would match that filler instead.
    //
    // Last on purpose. These are one class deep, the same as the cell and
    // header rules above that set `padding-inline` on both sides, and at
    // equal specificity the later rule wins — placed any earlier, the
    // header's shorthand would quietly undo the inset.
    // `data-colindex` alongside it for the loading state: a skeleton cell
    // carries that attribute rather than the aria one, and without it the
    // bars would sit 8 from the edge and then step to 24 when the rows
    // arrive.
    [`& [aria-colindex='1'], & [data-colindex='0']`]: {
      paddingInlineStart: inset
    },
    [`& .${xDataGrid.gridClasses["columnHeader--last"]}`]: { paddingInlineEnd: inset },
    [`& .${xDataGrid.gridClasses.cell}:has(+ .${xDataGrid.gridClasses.cellEmpty})`]: { paddingInlineEnd: inset },
    // And the selection column reads from its leading edge, last of all.
    // Without this the control is centred in the 50px box the grid
    // reserves and sits a couple of pixels off the column of cells below
    // it; the pull above only works from a known starting point.
    //
    // It has to be here, below the header rule, which sets the
    // `padding-inline` shorthand on every header at the same specificity.
    // And it has to be the column's only entry in this object: a second
    // one under the same key would look later but is not — a repeated key
    // keeps the position of the first and only replaces its value, which
    // is how the header once sat clipped while the body cell was fine.
    [`& .${xDataGrid.gridClasses.columnHeaderCheckbox}, & .${xDataGrid.gridClasses.cellCheckbox}`]: {
      justifyContent: "flex-start"
    },
    // The grid marks that header `align: center`, which would split the
    // two pixels the control does not use and leave the header's box a
    // pixel to the right of every box under it. It reads from the inset
    // like the column it heads.
    [`& .${xDataGrid.gridClasses.columnHeaderCheckbox} .${xDataGrid.gridClasses.columnHeaderTitleContainer}`]: {
      justifyContent: "flex-start",
      marginInline: 0
    }
  };
}
function dataGridMenuPanelStyles(theme) {
  return {
    [`& .${material.paperClasses.root}`]: {
      borderRadius: `${radius.lg}px`,
      padding: `${spacing.component.xxs}px`,
      borderWidth: "1px",
      borderStyle: "solid",
      boxShadow: elevation.medium,
      // MUI tints an elevated `Paper` in dark mode with an overlay
      // gradient keyed off the elevation, which would double-tint a
      // surface token that already carries its own dark value.
      backgroundImage: "none",
      ...paired(theme, {
        backgroundColor: surface.layers.card2,
        borderColor: border.layers.card2
      })
    },
    // Figma's inset is on the panel and the rows sit flush against each
    // other, so MUI's own list padding goes.
    [`& .${xDataGrid.gridClasses.menuList}`]: { padding: 0 }
  };
}
var GridRoot = styles.styled(xDataGrid.DataGrid)(({ theme }) => dataGridStyles(theme));
var SORT_ASCENDING_LABEL = {
  number: "Low to high",
  string: "A to Z",
  singleSelect: "A to Z",
  date: "Old to new",
  dateTime: "Old to new"
};
var SORT_DESCENDING_LABEL = {
  number: "High to low",
  string: "Z to A",
  singleSelect: "Z to A",
  date: "New to old",
  dateTime: "New to old"
};
var DEFAULT_LOCALE_TEXT = {
  columnMenuSortAsc: (colDef) => SORT_ASCENDING_LABEL[colDef.type ?? "string"] ?? "Ascending",
  columnMenuSortDesc: (colDef) => SORT_DESCENDING_LABEL[colDef.type ?? "string"] ?? "Descending",
  columnMenuUnsort: "Clear sort"
};
var DataGridRoot = React47__namespace.forwardRef(
  function DataGrid({
    size = "md",
    rowNoun = "rows",
    rowState,
    getRowClassName,
    localeText,
    slots,
    slotProps,
    columns,
    ...rest
  }, ref) {
    const context = React47__namespace.useMemo(
      () => ({ rowNoun }),
      [rowNoun]
    );
    const flexColumns = React47__namespace.useMemo(
      () => columns.map(
        (column) => column.renderCell && column.display === void 0 ? { ...column, display: "flex" } : column
      ),
      [columns]
    );
    const rowClassName = React47__namespace.useMemo(() => {
      if (!rowState) {
        return getRowClassName;
      }
      return (params) => {
        const state = rowState(params);
        return [
          state && state !== "default" ? DATA_GRID_ROW_STATE_CLASS[state] : void 0,
          getRowClassName?.(params)
        ].filter(Boolean).join(" ");
      };
    }, [rowState, getRowClassName]);
    return /* @__PURE__ */ jsxRuntime.jsx(DataGridContext.Provider, { value: context, children: /* @__PURE__ */ jsxRuntime.jsx(
      GridRoot,
      {
        ref,
        columns: flexColumns,
        rowHeight: DATA_GRID_ROW_HEIGHT_PX[size],
        columnHeaderHeight: DATA_GRID_HEADER_HEIGHT_PX,
        getRowClassName: rowClassName,
        localeText: { ...DEFAULT_LOCALE_TEXT, ...localeText },
        slots: { ...DATA_GRID_SLOTS, ...slots },
        slotProps: {
          basePopper: { sx: dataGridMenuPanelStyles },
          columnMenu: { slots: DATA_GRID_COLUMN_MENU_SLOTS },
          // The design's loading state is rows of bars, in both of the
          // cases MUI distinguishes: loading over existing rows, and
          // loading with none yet.
          loadingOverlay: { variant: "skeleton", noRowsVariant: "skeleton" },
          ...slotProps
        },
        ...rest
      }
    ) });
  }
);
DataGridRoot.displayName = "DataGrid";
var DataGrid2 = DataGridRoot;

Object.defineProperty(exports, "Box", {
  enumerable: true,
  get: function () { return material.Box; }
});
Object.defineProperty(exports, "CardMedia", {
  enumerable: true,
  get: function () { return material.CardMedia; }
});
Object.defineProperty(exports, "Collapse", {
  enumerable: true,
  get: function () { return material.Collapse; }
});
Object.defineProperty(exports, "Container", {
  enumerable: true,
  get: function () { return material.Container; }
});
Object.defineProperty(exports, "Fade", {
  enumerable: true,
  get: function () { return material.Fade; }
});
Object.defineProperty(exports, "Grid", {
  enumerable: true,
  get: function () { return material.Grid; }
});
Object.defineProperty(exports, "Grow", {
  enumerable: true,
  get: function () { return material.Grow; }
});
Object.defineProperty(exports, "InputAdornment", {
  enumerable: true,
  get: function () { return material.InputAdornment; }
});
Object.defineProperty(exports, "Slide", {
  enumerable: true,
  get: function () { return material.Slide; }
});
Object.defineProperty(exports, "Stack", {
  enumerable: true,
  get: function () { return material.Stack; }
});
Object.defineProperty(exports, "Zoom", {
  enumerable: true,
  get: function () { return material.Zoom; }
});
exports.ATOMS_VERSION = ATOMS_VERSION;
exports.Accordion = Accordion2;
exports.AccordionActions = AccordionActions;
exports.AccordionDetails = AccordionDetails;
exports.AccordionSummary = AccordionSummary2;
exports.AccountMenu = AccountMenu;
exports.Alert = Alert;
exports.Avatar = Avatar;
exports.Badge = Badge;
exports.Button = Button;
exports.Card = Card;
exports.CardActions = CardActions;
exports.CardContent = CardContent;
exports.CardHeader = CardHeader;
exports.Checkbox = Checkbox;
exports.CircularProgress = CircularProgress;
exports.DATA_GRID_HEADER_HEIGHT_PX = DATA_GRID_HEADER_HEIGHT_PX;
exports.DATA_GRID_ROW_HEIGHT_PX = DATA_GRID_ROW_HEIGHT_PX;
exports.DataGrid = DataGrid2;
exports.DatePicker = DatePicker;
exports.Dialog = Dialog;
exports.DialogActions = DialogActions;
exports.DialogContent = DialogContent;
exports.DialogContentText = DialogContentText;
exports.DialogTitle = DialogTitle;
exports.Divider = Divider;
exports.Drawer = Drawer;
exports.Filter = Filter;
exports.IconButton = IconButton;
exports.LinearProgress = LinearProgress;
exports.Link = Link2;
exports.List = List3;
exports.ListItem = ListItem;
exports.ListItemAvatar = ListItemAvatar;
exports.ListItemButton = ListItemButton2;
exports.ListItemIcon = ListItemIcon;
exports.ListItemText = ListItemText;
exports.ListSubheader = ListSubheader2;
exports.Menu = Menu;
exports.MenuItem = MenuItem2;
exports.NAVBAR_HEIGHT_PX = NAVBAR_HEIGHT_PX;
exports.NAVBAR_META_ICON_PX = NAVBAR_META_ICON_PX;
exports.Navbar = Navbar;
exports.NavbarTitle = NavbarTitle;
exports.NeofloLogo = NeofloLogo;
exports.NeofloThemeProvider = NeofloThemeProvider;
exports.Radio = Radio;
exports.RadioGroup = RadioGroup;
exports.SIDEBAR_MAX_WIDTH_PX = SIDEBAR_MAX_WIDTH_PX;
exports.SIDEBAR_MIN_WIDTH_PX = SIDEBAR_MIN_WIDTH_PX;
exports.SIDEBAR_PEEK_GRACE_MS = SIDEBAR_PEEK_GRACE_MS;
exports.Select = Select;
exports.Skeleton = Skeleton;
exports.Slider = Slider;
exports.Snackbar = Snackbar;
exports.SnackbarProvider = SnackbarProvider;
exports.Step = Step2;
exports.StepCollapse = StepCollapse;
exports.StepConnector = StepConnector;
exports.StepContent = StepContent;
exports.StepLabel = StepLabel;
exports.Stepper = Stepper2;
exports.Switch = Switch;
exports.TABLE_CELL_ICON_PX = TABLE_CELL_ICON_PX;
exports.TABLE_HEADER_ROW_HEIGHT_PX = TABLE_HEADER_ROW_HEIGHT_PX;
exports.TABLE_ROW_HEIGHT_PX = TABLE_ROW_HEIGHT_PX;
exports.TABS_HEIGHT_PX = TABS_HEIGHT_PX;
exports.Tab = Tab;
exports.Table = Table;
exports.TableBody = TableBody;
exports.TableCell = TableCell;
exports.TableContainer = TableContainer;
exports.TableHead = TableHead;
exports.TableRow = TableRow;
exports.TableSortLabel = TableSortLabel;
exports.Tabs = Tabs;
exports.Tag = Tag;
exports.TextField = TextField;
exports.TimePicker = TimePicker;
exports.ToggleButton = ToggleButton;
exports.ToggleButtonGroup = ToggleButtonGroup;
exports.Tooltip = Tooltip;
exports.Typography = Typography;
exports.WorkspaceSwitcher = WorkspaceSwitcher;
exports.atomsRegion = atomsRegion;
exports.countActiveFilters = countActiveFilters;
exports.neofloTheme = neofloTheme;
exports.tableAmountType = tableAmountType;
exports.useColorScheme = useColorScheme;
exports.useSidebarToggle = useSidebarToggle;
exports.useSnackbar = useSnackbar;
//# sourceMappingURL=index.js.map
//# sourceMappingURL=index.js.map