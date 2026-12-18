export { Zoom } from './chunk-W7PTCF2D.mjs';
export { TimePicker } from './chunk-H7ZFMAUD.mjs';
export { WorkspaceSwitcher } from './chunk-26BX5WDS.mjs';
export { Slider } from './chunk-DBZ3XXTP.mjs';
export { NAVBAR_META_ICON_PX, NavbarTitle } from './chunk-FB3OK33D.mjs';
export { Filter, countActiveFilters } from './chunk-Q2DZ42NY.mjs';
export { Grid } from './chunk-3CLXOABQ.mjs';
export { Grow } from './chunk-MDZYTPL7.mjs';
export { Container } from './chunk-QF3FZBN3.mjs';
export { DATA_GRID_HEADER_HEIGHT_PX, DATA_GRID_ROW_HEIGHT_PX, DataGrid } from './chunk-RECPBMY6.mjs';
export { DatePicker } from './chunk-WTWBJ4FY.mjs';
import './chunk-ACSD7HHB.mjs';
export { TABS_HEIGHT_PX, Tab, Tabs } from './chunk-ILWWMO33.mjs';
export { Drawer, SIDEBAR_MAX_WIDTH_PX, SIDEBAR_MIN_WIDTH_PX, SIDEBAR_PEEK_GRACE_MS, useSidebarToggle } from './chunk-UWZ6Y6SD.mjs';
export { NAVBAR_HEIGHT_PX, Navbar } from './chunk-5UMBHGPR.mjs';
export { Accordion, AccordionActions, AccordionDetails, AccordionSummary } from './chunk-B366KRZH.mjs';
export { AccountMenu } from './chunk-VOFRVB76.mjs';
export { Avatar } from './chunk-PHC3PXOE.mjs';
export { Badge } from './chunk-J5RAZBQB.mjs';
import { neofloTheme } from './chunk-HTBPCLP6.mjs';
export { neofloTheme } from './chunk-HTBPCLP6.mjs';
import { NEOFLO_ICON_DEFAULTS } from './chunk-C7T6WEEU.mjs';
export { NeofloLogo } from './chunk-QD7WN3WQ.mjs';
export { Step, StepCollapse, StepConnector, StepContent, StepLabel, Stepper } from './chunk-7TNZJPZ6.mjs';
export { Switch } from './chunk-2LEUX7TR.mjs';
export { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel } from './chunk-TICC3ZX6.mjs';
export { Link } from './chunk-2EMAKVA2.mjs';
export { List, ListItem, ListItemAvatar, ListItemButton, ListItemIcon, ListItemText, ListSubheader } from './chunk-WVQZ4VFR.mjs';
export { Radio, RadioGroup } from './chunk-CC2X35A4.mjs';
export { Select } from './chunk-I7ZCEG7O.mjs';
export { Fade } from './chunk-E7B57RL7.mjs';
export { Collapse } from './chunk-PT67AJQD.mjs';
export { TABLE_CELL_ICON_PX, TABLE_HEADER_ROW_HEIGHT_PX, TABLE_ROW_HEIGHT_PX, tableAmountType } from './chunk-EESLEZN5.mjs';
export { Snackbar, SnackbarProvider, useSnackbar } from './chunk-USJHUTWM.mjs';
export { Slide } from './chunk-OZW4W5A3.mjs';
export { CircularProgress, LinearProgress } from './chunk-UYKOFLCJ.mjs';
export { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from './chunk-VHVFLO3K.mjs';
export { InputAdornment, TextField } from './chunk-QTZ64MKL.mjs';
export { Skeleton } from './chunk-PBG7R2PW.mjs';
export { Button } from './chunk-CUSQ2NJ7.mjs';
export { Tooltip } from './chunk-2E3T7SNW.mjs';
export { Checkbox } from './chunk-PNB3OGWO.mjs';
import './chunk-2CXBY6JC.mjs';
import './chunk-23OQCHH4.mjs';
import './chunk-PB4JANUG.mjs';
export { ToggleButton, ToggleButtonGroup } from './chunk-DR2LA3SV.mjs';
export { Divider } from './chunk-V23G7EBC.mjs';
export { Tag } from './chunk-NWM4MG2V.mjs';
export { Menu } from './chunk-VGW5Y3A4.mjs';
export { MenuItem } from './chunk-VUKQMXQC.mjs';
export { IconButton } from './chunk-IB2SNZ5D.mjs';
export { Alert } from './chunk-GCR3GWMF.mjs';
import { IconContext } from './chunk-R646FV3W.mjs';
import './chunk-M6SRSI3J.mjs';
export { useColorScheme } from './chunk-SZTY72QR.mjs';
export { Typography } from './chunk-ZVEK77C6.mjs';
export { Stack } from './chunk-XMATPOXD.mjs';
export { Box } from './chunk-UVOLAC6I.mjs';
export { Card, CardActions, CardContent, CardHeader, CardMedia } from './chunk-64LY4BCR.mjs';
export { ATOMS_VERSION, atomsRegion } from './chunk-MK77UKOH.mjs';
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