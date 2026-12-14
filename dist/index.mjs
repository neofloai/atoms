export { TimePicker } from './chunk-FXE5X2LH.mjs';
export { WorkspaceSwitcher } from './chunk-HLG3MF34.mjs';
export { Zoom } from './chunk-W7PTCF2D.mjs';
export { Slider } from './chunk-2LU5M4SE.mjs';
export { TABS_HEIGHT_PX, Tab, Tabs } from './chunk-OPQWUJJ2.mjs';
export { NAVBAR_META_ICON_PX, NavbarTitle } from './chunk-IPI4XYGR.mjs';
export { Drawer, SIDEBAR_MAX_WIDTH_PX, SIDEBAR_MIN_WIDTH_PX, SIDEBAR_PEEK_GRACE_MS, useSidebarToggle } from './chunk-ZK2ZEVR7.mjs';
export { NAVBAR_HEIGHT_PX, Navbar } from './chunk-CS3HR6YM.mjs';
export { Filter, countActiveFilters } from './chunk-Y6CPPCFE.mjs';
export { Grid } from './chunk-3CLXOABQ.mjs';
export { Grow } from './chunk-MDZYTPL7.mjs';
export { Container } from './chunk-QF3FZBN3.mjs';
export { DATA_GRID_HEADER_HEIGHT_PX, DATA_GRID_ROW_HEIGHT_PX, DataGrid } from './chunk-U3327QV3.mjs';
export { DatePicker } from './chunk-E22UAEVA.mjs';
import './chunk-3MMIF37B.mjs';
export { Accordion, AccordionActions, AccordionDetails, AccordionSummary } from './chunk-SNMTEOTJ.mjs';
export { AccountMenu } from './chunk-7ORQTW5R.mjs';
export { ToggleButton, ToggleButtonGroup } from './chunk-5GEOF57X.mjs';
export { Avatar } from './chunk-CVIDP7UG.mjs';
export { Badge } from './chunk-QDIUUNBH.mjs';
import { neofloTheme } from './chunk-SW7LCRO6.mjs';
export { neofloTheme } from './chunk-SW7LCRO6.mjs';
export { NeofloLogo } from './chunk-QD7WN3WQ.mjs';
export { Snackbar, SnackbarProvider, useSnackbar } from './chunk-3BRHYWM7.mjs';
export { Step, StepCollapse, StepConnector, StepContent, StepLabel, Stepper } from './chunk-7ZGJ5EHJ.mjs';
export { Switch } from './chunk-JBPKLN6D.mjs';
export { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel } from './chunk-GEW4YDWO.mjs';
export { CircularProgress, LinearProgress } from './chunk-RRGRSE2Y.mjs';
export { Radio, RadioGroup } from './chunk-V6Z3UHPV.mjs';
export { Select } from './chunk-6PVBOJK5.mjs';
export { Slide } from './chunk-OZW4W5A3.mjs';
export { Fade } from './chunk-E7B57RL7.mjs';
export { InputAdornment, TextField } from './chunk-CKJVG5JV.mjs';
export { Skeleton } from './chunk-PBG7R2PW.mjs';
export { Link } from './chunk-6BY3HOE6.mjs';
export { List, ListItem, ListItemAvatar, ListItemButton, ListItemIcon, ListItemText, ListSubheader } from './chunk-DCRQHNZ3.mjs';
export { Collapse } from './chunk-PT67AJQD.mjs';
export { Tooltip } from './chunk-QHLSAKQB.mjs';
export { TABLE_CELL_ICON_PX, TABLE_HEADER_ROW_HEIGHT_PX, TABLE_ROW_HEIGHT_PX, tableAmountType } from './chunk-EESLEZN5.mjs';
export { Checkbox } from './chunk-S3XBY3MO.mjs';
import './chunk-UIXBQNHE.mjs';
import './chunk-H5RPN2LC.mjs';
import './chunk-OHY2XXBO.mjs';
export { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from './chunk-3SY6JT4B.mjs';
export { Tag } from './chunk-6XG63RZ2.mjs';
export { MenuItem } from './chunk-QZZPBTEV.mjs';
export { IconButton } from './chunk-QHRN2BYS.mjs';
export { Divider } from './chunk-OFS3SX4E.mjs';
export { Alert } from './chunk-MDG3PXD3.mjs';
export { Button } from './chunk-GWBR7CCF.mjs';
export { Menu } from './chunk-2ZTG2I2K.mjs';
import { IconContext } from './chunk-GTTQ34DC.mjs';
import './chunk-M6SRSI3J.mjs';
export { useColorScheme } from './chunk-SZTY72QR.mjs';
export { Typography } from './chunk-ZVEK77C6.mjs';
export { Stack } from './chunk-XMATPOXD.mjs';
export { Card, CardActions, CardContent, CardHeader, CardMedia } from './chunk-4VDDJLLC.mjs';
export { Box } from './chunk-UVOLAC6I.mjs';
export { ATOMS_VERSION, atomsRegion } from './chunk-NKJW5PDF.mjs';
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