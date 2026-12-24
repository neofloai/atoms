export { Zoom } from './chunk-W7PTCF2D.mjs';
export { TimePicker } from './chunk-5JTUKYE7.mjs';
export { WorkspaceSwitcher } from './chunk-45YK4OK6.mjs';
export { Slider } from './chunk-72LYR2SD.mjs';
export { NAVBAR_META_ICON_PX, NavbarTitle } from './chunk-R5Y3NB5Q.mjs';
export { Filter, countActiveFilters } from './chunk-QDRJYX5N.mjs';
export { Grid } from './chunk-3CLXOABQ.mjs';
export { Grow } from './chunk-MDZYTPL7.mjs';
export { Container } from './chunk-QF3FZBN3.mjs';
export { DATA_GRID_HEADER_HEIGHT_PX, DATA_GRID_ROW_HEIGHT_PX, DataGrid } from './chunk-UMGAZ5LN.mjs';
export { DatePicker } from './chunk-ZLIFCLMI.mjs';
import './chunk-AUQ3OJV2.mjs';
export { TABS_HEIGHT_PX, Tab, Tabs } from './chunk-ROAHXUJN.mjs';
export { Drawer, SIDEBAR_MAX_WIDTH_PX, SIDEBAR_MIN_WIDTH_PX, SIDEBAR_PEEK_GRACE_MS, useSidebarToggle } from './chunk-6YQNBHKO.mjs';
export { NAVBAR_HEIGHT_PX, Navbar } from './chunk-GGWDVPVW.mjs';
export { Accordion, AccordionActions, AccordionDetails, AccordionSummary } from './chunk-WZFL2A4R.mjs';
export { AccountMenu } from './chunk-PCEWJP3W.mjs';
export { Avatar } from './chunk-RQS3SSGB.mjs';
export { Badge } from './chunk-45R7VSE4.mjs';
import { neofloTheme } from './chunk-HTBPCLP6.mjs';
export { neofloTheme } from './chunk-HTBPCLP6.mjs';
import { NEOFLO_ICON_DEFAULTS } from './chunk-C7T6WEEU.mjs';
export { NeofloLogo } from './chunk-QD7WN3WQ.mjs';
export { Step, StepCollapse, StepConnector, StepContent, StepLabel, Stepper } from './chunk-KYYJWJY4.mjs';
export { Switch } from './chunk-UOYDG5LA.mjs';
export { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TableSortLabel } from './chunk-MOQGJS6A.mjs';
export { Link } from './chunk-NNU7YW3C.mjs';
export { List, ListItem, ListItemAvatar, ListItemButton, ListItemIcon, ListItemText, ListSubheader } from './chunk-5RZ43IFP.mjs';
export { Radio, RadioGroup } from './chunk-ERKNOLMB.mjs';
export { Select } from './chunk-UZ6VPFRS.mjs';
export { Fade } from './chunk-E7B57RL7.mjs';
export { Collapse } from './chunk-PT67AJQD.mjs';
export { TABLE_CELL_ICON_PX, TABLE_HEADER_ROW_HEIGHT_PX, TABLE_ROW_HEIGHT_PX, tableAmountType } from './chunk-EESLEZN5.mjs';
export { Snackbar, SnackbarProvider, useSnackbar } from './chunk-CU3CURBJ.mjs';
export { Slide } from './chunk-OZW4W5A3.mjs';
export { CircularProgress, LinearProgress } from './chunk-JXDSY4EV.mjs';
export { Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle } from './chunk-7OFUUUTY.mjs';
export { InputAdornment, TextField } from './chunk-BBUGZRXE.mjs';
export { Skeleton } from './chunk-PBG7R2PW.mjs';
export { Button } from './chunk-RC57ITQZ.mjs';
export { Tooltip } from './chunk-QRVYEYEP.mjs';
export { Checkbox } from './chunk-7TUIAE26.mjs';
import './chunk-UUZUVMGU.mjs';
import './chunk-R4W77IMF.mjs';
import './chunk-KXSHGXB2.mjs';
export { ToggleButton, ToggleButtonGroup } from './chunk-JSKTCMU2.mjs';
export { Divider } from './chunk-MQEXVKBY.mjs';
export { Tag } from './chunk-GWEPGTXN.mjs';
export { Menu } from './chunk-DN5JFNZL.mjs';
export { MenuItem } from './chunk-3U6QHWAH.mjs';
export { IconButton } from './chunk-QCY6SYJS.mjs';
export { Alert } from './chunk-2UFKG5M5.mjs';
import { IconContext } from './chunk-R646FV3W.mjs';
import './chunk-M6SRSI3J.mjs';
export { useColorScheme } from './chunk-SZTY72QR.mjs';
export { Typography } from './chunk-ZVEK77C6.mjs';
export { Stack } from './chunk-XMATPOXD.mjs';
export { Box } from './chunk-UVOLAC6I.mjs';
export { Card, CardActions, CardContent, CardHeader, CardMedia } from './chunk-FOG72GHG.mjs';
export { ATOMS_VERSION, atomsRegion } from './chunk-KAQ76S5F.mjs';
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