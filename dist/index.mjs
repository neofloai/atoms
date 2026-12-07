export { TimePicker } from './chunk-2YDT3KSZ.mjs';
export { WorkspaceSwitcher } from './chunk-7WIRVGUC.mjs';
export { Zoom } from './chunk-W7PTCF2D.mjs';
export { Slider } from './chunk-46IR3WJX.mjs';
export { TABS_HEIGHT_PX, Tab, Tabs } from './chunk-I5BWAFO7.mjs';
export { NAVBAR_META_ICON_PX, NavbarTitle } from './chunk-7BECBB5Y.mjs';
export { Drawer, SIDEBAR_MAX_WIDTH_PX, SIDEBAR_MIN_WIDTH_PX, SIDEBAR_PEEK_GRACE_MS, useSidebarToggle } from './chunk-H273GDEM.mjs';
export { NAVBAR_HEIGHT_PX, Navbar } from './chunk-NIWZVD3D.mjs';
export { Filter, countActiveFilters } from './chunk-OYU6FQY6.mjs';
export { Grid } from './chunk-3CLXOABQ.mjs';
export { Grow } from './chunk-MDZYTPL7.mjs';
export { Container } from './chunk-QF3FZBN3.mjs';
export { DATA_GRID_HEADER_HEIGHT_PX, DATA_GRID_ROW_HEIGHT_PX, DataGrid } from './chunk-RMM7DIAN.mjs';
export { DatePicker } from './chunk-D7VMQ3RZ.mjs';
import './chunk-Q45HAG2B.mjs';
export { Accordion, AccordionActions, AccordionDetails, AccordionSummary } from './chunk-3WC7ZUHQ.mjs';
export { AccountMenu } from './chunk-HFAYHWCA.mjs';
export { ToggleButton, ToggleButtonGroup } from './chunk-LL6NYHD4.mjs';
export { Avatar } from './chunk-4ZJ45PBP.mjs';
export { Badge } from './chunk-TSUAK7LD.mjs';
import { neofloTheme } from './chunk-SW7LCRO6.mjs';
export { neofloTheme } from './chunk-SW7LCRO6.mjs';
export { NeofloLogo } from './chunk-QD7WN3WQ.mjs';
export { Snackbar, SnackbarProvider, useSnackbar } from './chunk-VJSSX5O2.mjs';
export { Step, StepCollapse, StepConnector, StepContent, StepLabel, Stepper } from './chunk-4PAPTX7B.mjs';
export { Switch } from './chunk-TIDNCP2M.mjs';
export { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel } from './chunk-IOY35UDQ.mjs';
export { CircularProgress, LinearProgress } from './chunk-HJFHQXJ6.mjs';
export { Radio, RadioGroup } from './chunk-OK442LAD.mjs';
export { Select } from './chunk-BT6MA6KZ.mjs';
export { Slide } from './chunk-OZW4W5A3.mjs';
export { Fade } from './chunk-E7B57RL7.mjs';
export { InputAdornment, TextField } from './chunk-TUQAERFI.mjs';
export { Skeleton } from './chunk-PBG7R2PW.mjs';
export { Link } from './chunk-MTGECXEN.mjs';
export { List, ListItem, ListItemAvatar, ListItemButton, ListItemIcon, ListItemText, ListSubheader } from './chunk-SD56WDIF.mjs';
export { Collapse } from './chunk-PT67AJQD.mjs';
export { Tooltip } from './chunk-ENNBL74H.mjs';
export { TABLE_CELL_ICON_PX, TABLE_HEADER_ROW_HEIGHT_PX, TABLE_ROW_HEIGHT_PX, tableAmountType } from './chunk-EESLEZN5.mjs';
export { Checkbox } from './chunk-B6WSO555.mjs';
import './chunk-FGQAXLCL.mjs';
import './chunk-6VXDGGMF.mjs';
import './chunk-2CD7JHGD.mjs';
export { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from './chunk-ILYH5GOV.mjs';
export { Tag } from './chunk-THWAVRTU.mjs';
export { MenuItem } from './chunk-IULAZUL5.mjs';
export { IconButton } from './chunk-TXTYSGHC.mjs';
export { Divider } from './chunk-SJJ7MFDF.mjs';
export { Alert } from './chunk-RFHTYLKQ.mjs';
export { Button } from './chunk-K4PKN2KR.mjs';
export { Menu } from './chunk-FB33PY74.mjs';
import { IconContext } from './chunk-GTTQ34DC.mjs';
import './chunk-M6SRSI3J.mjs';
export { useColorScheme } from './chunk-SZTY72QR.mjs';
export { Typography } from './chunk-ZVEK77C6.mjs';
export { Stack } from './chunk-XMATPOXD.mjs';
export { Card, CardActions, CardContent, CardHeader, CardMedia } from './chunk-NFB3B5BF.mjs';
export { Box } from './chunk-UVOLAC6I.mjs';
export { ATOMS_VERSION, atomsRegion } from './chunk-RXTKMZMT.mjs';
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