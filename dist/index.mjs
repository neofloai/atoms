export { TimePicker } from './chunk-MSYRMO7H.mjs';
export { WorkspaceSwitcher } from './chunk-DIIVQ45J.mjs';
export { Zoom } from './chunk-W7PTCF2D.mjs';
export { Slider } from './chunk-SQYMLUX5.mjs';
export { TABS_HEIGHT_PX, Tab, Tabs } from './chunk-AQADU5GV.mjs';
export { NAVBAR_META_ICON_PX, NavbarTitle } from './chunk-J4BH2HPB.mjs';
export { Drawer, SIDEBAR_MAX_WIDTH_PX, SIDEBAR_MIN_WIDTH_PX, SIDEBAR_PEEK_GRACE_MS, useSidebarToggle } from './chunk-MFCNRER5.mjs';
export { NAVBAR_HEIGHT_PX, Navbar } from './chunk-DL4IE3BQ.mjs';
export { Filter, countActiveFilters } from './chunk-MLNNTJIK.mjs';
export { Grid } from './chunk-3CLXOABQ.mjs';
export { Grow } from './chunk-MDZYTPL7.mjs';
export { Container } from './chunk-QF3FZBN3.mjs';
export { DATA_GRID_HEADER_HEIGHT_PX, DATA_GRID_ROW_HEIGHT_PX, DataGrid } from './chunk-HMQP3SKM.mjs';
export { DatePicker } from './chunk-WSQQ7T55.mjs';
import './chunk-OMESMVMW.mjs';
export { Accordion, AccordionActions, AccordionDetails, AccordionSummary } from './chunk-IRR4TDLS.mjs';
export { AccountMenu } from './chunk-ABY3N5JG.mjs';
export { Avatar } from './chunk-G5UDRWMW.mjs';
export { Badge } from './chunk-YPU7IJIO.mjs';
import { neofloTheme } from './chunk-SW7LCRO6.mjs';
export { neofloTheme } from './chunk-SW7LCRO6.mjs';
export { NeofloLogo } from './chunk-QD7WN3WQ.mjs';
export { Snackbar, SnackbarProvider, useSnackbar } from './chunk-BYXV4BLO.mjs';
export { Step, StepCollapse, StepConnector, StepContent, StepLabel, Stepper } from './chunk-TLRLGIJN.mjs';
export { Switch } from './chunk-WYUA3QTH.mjs';
export { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel } from './chunk-5NK2PN2S.mjs';
export { CircularProgress, LinearProgress } from './chunk-5VVQSOQF.mjs';
export { Radio, RadioGroup } from './chunk-AJHZ6265.mjs';
export { Select } from './chunk-JTFWHSHR.mjs';
export { Slide } from './chunk-OZW4W5A3.mjs';
export { Fade } from './chunk-E7B57RL7.mjs';
export { InputAdornment, TextField } from './chunk-MMAO6OKC.mjs';
export { Skeleton } from './chunk-PBG7R2PW.mjs';
export { Link } from './chunk-RYJ3WKJH.mjs';
export { List, ListItem, ListItemAvatar, ListItemButton, ListItemIcon, ListItemText, ListSubheader } from './chunk-CLZJBCBO.mjs';
export { Collapse } from './chunk-PT67AJQD.mjs';
export { Tooltip } from './chunk-CHV2WOZX.mjs';
export { TABLE_CELL_ICON_PX, TABLE_HEADER_ROW_HEIGHT_PX, TABLE_ROW_HEIGHT_PX, tableAmountType } from './chunk-EESLEZN5.mjs';
export { Checkbox } from './chunk-3OPLUBAE.mjs';
import './chunk-XX37QKDL.mjs';
import './chunk-NVS2UYBJ.mjs';
import './chunk-5JKEU6OO.mjs';
export { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from './chunk-RPJS54JY.mjs';
export { ToggleButton, ToggleButtonGroup } from './chunk-5W46TGDG.mjs';
export { Tag } from './chunk-N5PKBQCV.mjs';
export { MenuItem } from './chunk-CDS7CIBJ.mjs';
export { IconButton } from './chunk-335IMKET.mjs';
export { Divider } from './chunk-EYAUFSR2.mjs';
export { Alert } from './chunk-FO6ER4XV.mjs';
export { Button } from './chunk-JQX2DD5M.mjs';
export { Menu } from './chunk-PCAMUYWL.mjs';
import { IconContext } from './chunk-GTTQ34DC.mjs';
import './chunk-M6SRSI3J.mjs';
export { useColorScheme } from './chunk-SZTY72QR.mjs';
export { Typography } from './chunk-ZVEK77C6.mjs';
export { Stack } from './chunk-XMATPOXD.mjs';
export { Card, CardActions, CardContent, CardHeader, CardMedia } from './chunk-DGBRYBG7.mjs';
export { Box } from './chunk-UVOLAC6I.mjs';
export { ATOMS_VERSION, atomsRegion } from './chunk-Z2MLRXKA.mjs';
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