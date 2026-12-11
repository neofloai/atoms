export { TimePicker } from './chunk-WXDZXQ2L.mjs';
export { WorkspaceSwitcher } from './chunk-6Q5Y6N6N.mjs';
export { Zoom } from './chunk-W7PTCF2D.mjs';
export { Slider } from './chunk-EMGBXTVM.mjs';
export { TABS_HEIGHT_PX, Tab, Tabs } from './chunk-CU6V64TB.mjs';
export { NAVBAR_META_ICON_PX, NavbarTitle } from './chunk-DYKS6WVX.mjs';
export { Drawer, SIDEBAR_MAX_WIDTH_PX, SIDEBAR_MIN_WIDTH_PX, SIDEBAR_PEEK_GRACE_MS, useSidebarToggle } from './chunk-DRBYQG62.mjs';
export { NAVBAR_HEIGHT_PX, Navbar } from './chunk-ML7JJZ3F.mjs';
export { Filter, countActiveFilters } from './chunk-6ADJI3XJ.mjs';
export { Grid } from './chunk-3CLXOABQ.mjs';
export { Grow } from './chunk-MDZYTPL7.mjs';
export { Container } from './chunk-QF3FZBN3.mjs';
export { DATA_GRID_HEADER_HEIGHT_PX, DATA_GRID_ROW_HEIGHT_PX, DataGrid } from './chunk-AZ2BUVDE.mjs';
export { DatePicker } from './chunk-FJD43EXY.mjs';
import './chunk-PZCC3YNT.mjs';
export { Accordion, AccordionActions, AccordionDetails, AccordionSummary } from './chunk-IYLJBV56.mjs';
export { AccountMenu } from './chunk-OTS66ZD4.mjs';
export { ToggleButton, ToggleButtonGroup } from './chunk-RVKFGS3B.mjs';
export { Avatar } from './chunk-G5PT2WVV.mjs';
export { Badge } from './chunk-BM6ZYFL4.mjs';
import { neofloTheme } from './chunk-SW7LCRO6.mjs';
export { neofloTheme } from './chunk-SW7LCRO6.mjs';
export { NeofloLogo } from './chunk-QD7WN3WQ.mjs';
export { Snackbar, SnackbarProvider, useSnackbar } from './chunk-K3FHEZCF.mjs';
export { Step, StepCollapse, StepConnector, StepContent, StepLabel, Stepper } from './chunk-YL2VZRHL.mjs';
export { Switch } from './chunk-G7ERKVRM.mjs';
export { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel } from './chunk-EH3RF4UK.mjs';
export { CircularProgress, LinearProgress } from './chunk-WMRFQNDO.mjs';
export { Radio, RadioGroup } from './chunk-YKP3TO2W.mjs';
export { Select } from './chunk-YWFBQY5W.mjs';
export { Slide } from './chunk-OZW4W5A3.mjs';
export { Fade } from './chunk-E7B57RL7.mjs';
export { InputAdornment, TextField } from './chunk-M6SCGGN4.mjs';
export { Skeleton } from './chunk-PBG7R2PW.mjs';
export { Link } from './chunk-UOEUXE2S.mjs';
export { List, ListItem, ListItemAvatar, ListItemButton, ListItemIcon, ListItemText, ListSubheader } from './chunk-NG3DJTBX.mjs';
export { Collapse } from './chunk-PT67AJQD.mjs';
export { Tooltip } from './chunk-FJUX7NXY.mjs';
export { TABLE_CELL_ICON_PX, TABLE_HEADER_ROW_HEIGHT_PX, TABLE_ROW_HEIGHT_PX, tableAmountType } from './chunk-EESLEZN5.mjs';
export { Checkbox } from './chunk-FNIBNE76.mjs';
import './chunk-WZKZUSYQ.mjs';
import './chunk-VJAYMA2X.mjs';
import './chunk-M5W6F3BH.mjs';
export { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from './chunk-44IMG6XE.mjs';
export { Tag } from './chunk-ZR66PN5V.mjs';
export { MenuItem } from './chunk-7PETVT3A.mjs';
export { IconButton } from './chunk-57P26ON4.mjs';
export { Divider } from './chunk-GCQWRUK5.mjs';
export { Alert } from './chunk-VH2RIAFX.mjs';
export { Button } from './chunk-T226G3VU.mjs';
export { Menu } from './chunk-V23UCWVX.mjs';
import { IconContext } from './chunk-GTTQ34DC.mjs';
import './chunk-M6SRSI3J.mjs';
export { useColorScheme } from './chunk-SZTY72QR.mjs';
export { Typography } from './chunk-ZVEK77C6.mjs';
export { Stack } from './chunk-XMATPOXD.mjs';
export { Card, CardActions, CardContent, CardHeader, CardMedia } from './chunk-ODJK3XKW.mjs';
export { Box } from './chunk-UVOLAC6I.mjs';
export { ATOMS_VERSION, atomsRegion } from './chunk-GMMLRHIJ.mjs';
import './chunk-DMWQFVEP.mjs';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import '@fontsource/dm-mono/400.css';
import '@fontsource/dm-mono/500.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/scope-one/400.css';
import { jsxs, jsx } from 'react/jsx-runtime';

var NEOFLO_ICON_DEFAULTS = {
  size: 24,
  weight: "regular",
  color: "currentColor",
  mirrored: false
};
function NeofloThemeProvider({
  children,
  defaultMode = "system"
}) {
  return /* @__PURE__ */ jsxs(ThemeProvider, { theme: neofloTheme, defaultMode, disableTransitionOnChange: true, children: [
    /* @__PURE__ */ jsx(CssBaseline, {}),
    /* @__PURE__ */ jsx(LocalizationProvider, { dateAdapter: AdapterDayjs, children: /* @__PURE__ */ jsx(IconContext.Provider, { value: NEOFLO_ICON_DEFAULTS, children }) })
  ] });
}
NeofloThemeProvider.displayName = "NeofloThemeProvider";

export { NeofloThemeProvider };
//# sourceMappingURL=index.mjs.map
//# sourceMappingURL=index.mjs.map