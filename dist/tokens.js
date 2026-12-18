'use strict';

// src/tokens/colors.ts
var colors = {
  grey: {
    25: "#fefefd",
    50: "#fdfdfc",
    75: "#fafaf9",
    100: "#f5f5f3",
    125: "#f7f7f6",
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
    900: "#151837",
    1e3: "#111322",
    1100: "#0f1017"
  },
  blue: {
    25: "#f9fafc",
    50: "#f2f5fb",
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
    1e3: "#0f1422",
    1100: "#0e1117"
  },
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
    25: "#fdfcf8",
    50: "#fdfbf2",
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
    25: "#fdfbf8",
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
    25: "#fbfafc",
    50: "#f7f5fc",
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
    1e3: "#0c1712",
    1100: "#0c120f"
  }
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
    none: 0,
    xxs: 4,
    xs: 8,
    sm: 12,
    md: 24,
    lg: 48,
    xl: 64,
    xxl: 96
  }
};

// src/tokens/responsive.ts
var responsive = {
  desktop: {
    frameWidth: 1440,
    headings: {
      display: { size: 120, leading: 128, paragraphSpacing: 128 },
      h1: { size: 80, leading: 100, paragraphSpacing: 100 },
      h2: { size: 56, leading: 80, paragraphSpacing: 80 },
      h3: { size: 36, leading: 52, paragraphSpacing: 52 },
      h4: { size: 24, leading: 36, paragraphSpacing: 36 }
    },
    body: {
      b1: { size: 16, leading: 24, paragraphSpacing: 24 },
      b2: { size: 14, leading: 24, paragraphSpacing: 24 },
      caption: { size: 12, leading: 16, paragraphSpacing: 16 }
    },
    spacing: {
      none: 0,
      xxs: 4,
      xs: 8,
      s: 24,
      m: 48,
      l: 64,
      xl: 96,
      xxl: 128
    }
  },
  mobile: {
    frameWidth: 440,
    headings: {
      display: { size: 80, leading: 96, paragraphSpacing: 96 },
      h1: { size: 56, leading: 72, paragraphSpacing: 72 },
      h2: { size: 40, leading: 52, paragraphSpacing: 52 },
      h3: { size: 28, leading: 40, paragraphSpacing: 40 },
      h4: { size: 20, leading: 28, paragraphSpacing: 28 }
    },
    body: {
      b1: { size: 16, leading: 24, paragraphSpacing: 24 },
      b2: { size: 14, leading: 20, paragraphSpacing: 20 },
      caption: { size: 12, leading: 16, paragraphSpacing: 16 }
    },
    spacing: {
      none: 0,
      xxs: 4,
      xs: 8,
      s: 16,
      m: 32,
      l: 48,
      xl: 96,
      xxl: 128
    }
  }
};

// src/tokens/typography.ts
var fontFamilies = {
  product: {
    sans: 'var(--font-dm-sans, "DM Sans"), system-ui, -apple-system, sans-serif',
    serif: 'var(--font-instrument-serif, "Instrument Serif"), Georgia, "Times New Roman", serif',
    /**
     * Self-hosted via `@fontsource` (see `src/theme/fonts.ts`), which is
     * new — this used to name Space Mono and fall through to whatever
     * monospace the machine had. Ships Regular and Medium only, so a
     * call site wanting emphasis has 500 and nothing above it.
     */
    mono: 'var(--font-dm-mono, "DM Mono"), ui-monospace, "SF Mono", Menlo, monospace',
    /**
     * Scope One, the display serif: type set large to greet rather than to
     * be read, like the chat's "Good morning" line at `h3` size. Ships
     * Regular only, so pair it with `weight="regular"` — the headings'
     * own Medium cut has no face here and the browser would fake one.
     */
    display: 'var(--font-scope-one, "Scope One"), Georgia, "Times New Roman", serif'
  },
  marketing: {
    sans: '"Clash Grotesk", var(--font-dm-sans, "DM Sans"), system-ui, sans-serif',
    serif: 'var(--font-instrument-serif, "Instrument Serif"), Georgia, "Times New Roman", serif'
  }
};
var fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600
};
var typography = {
  display: {
    d1: { size: 120, leading: 128, letterSpacing: -0.01 }
  },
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
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999
};

exports.border = border;
exports.colors = colors;
exports.elevation = elevation;
exports.fontFamilies = fontFamilies;
exports.fontWeights = fontWeights;
exports.icon = icon;
exports.radius = radius;
exports.responsive = responsive;
exports.spacing = spacing;
exports.surface = surface;
exports.text = text;
exports.typography = typography;
//# sourceMappingURL=tokens.js.map
//# sourceMappingURL=tokens.js.map