import * as react_jsx_runtime from 'react/jsx-runtime';
import * as React from 'react';
import { ReactNode, SyntheticEvent, ReactElement } from 'react';
import { useColorScheme as useColorScheme$1, SxProps, Theme, CSSObject } from '@mui/material/styles';
export { default as neofloTheme } from './theme.js';
import * as _mui_material_OverridableComponent from '@mui/material/OverridableComponent';
import { OverrideProps, OverridableComponent } from '@mui/material/OverridableComponent';
import { TypographyOwnProps as TypographyOwnProps$1 } from '@mui/material/Typography';
import { f as fontWeights, M as ModeToken } from './typography-C9DQriEU.js';
import * as _mui_material from '@mui/material';
import { AlertProps as AlertProps$1, SnackbarProps as SnackbarProps$1, SnackbarCloseReason as SnackbarCloseReason$1, SnackbarOrigin, AvatarProps as AvatarProps$1, BadgeProps as BadgeProps$1, DividerTypeMap as DividerTypeMap$1, DividerProps as DividerProps$1, ButtonProps as ButtonProps$1, IconButtonProps as IconButtonProps$1, ChipProps, LinkTypeMap as LinkTypeMap$1, InputAdornmentProps as InputAdornmentProps$1, TextFieldProps as TextFieldProps$1, CheckboxProps as CheckboxProps$1, PaperProps, PopoverProps, RadioProps as RadioProps$1, RadioGroupProps as RadioGroupProps$1, SwitchProps as SwitchProps$1, SliderProps as SliderProps$1, ToggleButtonProps as ToggleButtonProps$1, ToggleButtonGroupProps as ToggleButtonGroupProps$1, AccordionTypeMap as AccordionTypeMap$1, AccordionActionsProps as AccordionActionsProps$1, AccordionDetailsProps as AccordionDetailsProps$1, AccordionSummaryTypeMap as AccordionSummaryTypeMap$1, AccordionSummaryProps as AccordionSummaryProps$1, ExtendButtonBase, TabProps as TabProps$1, TabsProps as TabsProps$1, StepTypeMap as StepTypeMap$1, ButtonBaseProps, StepConnectorProps as StepConnectorProps$1, StepContentProps as StepContentProps$1, StepLabelProps as StepLabelProps$1, StepProps as StepProps$1, StepperTypeMap as StepperTypeMap$1, StepperProps as StepperProps$1, ListTypeMap as ListTypeMap$1, ListItemTypeMap as ListItemTypeMap$1, ListItemAvatarProps as ListItemAvatarProps$1, ListItemButtonTypeMap as ListItemButtonTypeMap$1, ListItemButtonProps as ListItemButtonProps$1, ListItemIconProps as ListItemIconProps$1, ListItemProps as ListItemProps$1, ListItemTextProps as ListItemTextProps$1, ListProps as ListProps$1, ListSubheaderTypeMap as ListSubheaderTypeMap$1, ListSubheaderProps as ListSubheaderProps$1, ListItemText as ListItemText$1, MenuProps as MenuProps$1, MenuItemTypeMap as MenuItemTypeMap$1, MenuItemProps as MenuItemProps$1, TooltipProps as TooltipProps$1, SkeletonTypeMap as SkeletonTypeMap$1, SkeletonProps as SkeletonProps$1, CircularProgressProps as CircularProgressProps$1, LinearProgressProps as LinearProgressProps$1, CardTypeMap as CardTypeMap$1, CardActionsProps as CardActionsProps$1, CardContentTypeMap as CardContentTypeMap$1, CardHeaderTypeMap as CardHeaderTypeMap$1, DialogActionsProps as DialogActionsProps$1, DialogContentProps as DialogContentProps$1, DialogContentTextProps as DialogContentTextProps$1, DialogProps as DialogProps$1, DialogTitleProps as DialogTitleProps$1, DrawerProps as DrawerProps$1, AppBarProps, ToolbarProps, TableProps as TableProps$1, TableBodyProps as TableBodyProps$1, TableCellProps as TableCellProps$1, TableContainerProps as TableContainerProps$1, TableHeadProps as TableHeadProps$1, TableRowProps as TableRowProps$1, TableSortLabelProps as TableSortLabelProps$1 } from '@mui/material';
export { Box, BoxProps, CardMedia, Collapse, CollapseProps, Container, ContainerProps, Fade, FadeProps, Grid, GridProps, Grow, GrowProps, InputAdornment, Slide, SlideProps, SnackbarOrigin, Stack, StackProps, Zoom, ZoomProps } from '@mui/material';
import { DatePickerProps as DatePickerProps$1, TimePickerProps as TimePickerProps$1 } from '@mui/x-date-pickers';
import * as _emotion_styled from '@emotion/styled';
import * as _mui_system from '@mui/system';
import { GridValidRowModel, DataGridProps as DataGridProps$1, GridRowClassNameParams } from '@mui/x-data-grid';
export { GridColDef } from '@mui/x-data-grid';
export { TransitionProps } from '@mui/material/transitions';

/**
 * Colour scheme the app starts in.
 *
 *   - `'system'`  follow the OS `prefers-color-scheme` (default)
 *   - `'light'`   always render the light palette
 *   - `'dark'`    always render the dark palette
 */
type NeofloColorMode = 'light' | 'dark' | 'system';
interface NeofloThemeProviderProps {
    children: React.ReactNode;
    /**
     * Initial colour scheme. Defaults to `'system'`. Pin to `'light'` or
     * `'dark'` when the host UI is designed for a single scheme.
     */
    defaultMode?: NeofloColorMode;
}
/**
 * Root client provider for Atoms.
 *
 * Framework-agnostic: applies the Neoflo MUI theme, `CssBaseline`, and the
 * Phosphor `IconContext` defaults so every icon imported from
 * `@neofloai/atoms/icons` inherits Neoflo defaults without per-call props.
 * Works in any React host (Vite, CRA, Next, etc.).
 *
 * SSR Emotion cache wiring is intentionally NOT included here so the library
 * stays decoupled from any framework. Host apps that need it add their own
 * cache provider around this one -- the Next.js docs site wraps it with
 * `AppRouterCacheProvider` in `app/layout.tsx`.
 *
 * MUI X's `LocalizationProvider` is included, pinned to the Day.js adapter,
 * so `DatePicker` works anywhere below this provider with nothing to
 * configure. Day.js is the date library Atoms standardises on -- see
 * `src/components/DatePicker/DatePicker.tsx` for why the adapter is fixed
 * rather than a prop, and note the cost: every consumer of this provider
 * carries Day.js (~7.5 KB gzipped with its adapter) whether or not they
 * render a picker.
 *
 * Re-exported from the package root so consumers can wrap their own apps.
 */
declare function NeofloThemeProvider({ children, defaultMode, }: NeofloThemeProviderProps): react_jsx_runtime.JSX.Element;
declare namespace NeofloThemeProvider {
    var displayName: string;
}

/**
 * Read and change the colour scheme the app is running in.
 *
 * `NeofloThemeProvider` sets the starting scheme through `defaultMode`,
 * which is a build-time decision. This is the runtime one: the hook an
 * in-app switch needs, so a consumer can offer light/dark without
 * importing from `@mui/material` and stepping outside the design system.
 *
 * Re-exported under MUI's own name rather than renamed. The rule about
 * showing a Neoflo API instead of a Material one exists to hide Material
 * vocabulary — `variant="contained"` — and there is none here: the
 * concept is the colour scheme, the name says so, and keeping it means
 * every answer written about `useColorScheme` still applies.
 *
 * Two things to know before using it:
 *
 *   - **`mode` is `undefined` on the first render**, before the stored
 *     preference has been read. Render the space rather than a guess, or
 *     the control visibly flips after hydration.
 *   - **The choice is persisted** to `localStorage` by the provider, so
 *     it survives a reload. That is a preference about the app rather
 *     than data inside it, which is why it is the one piece of stored
 *     state a prototype should keep.
 *
 * @example
 * const { mode, setMode } = useColorScheme();
 *
 * if (!mode) {
 *   return <IconButton aria-label="Colour scheme" sx={{ visibility: 'hidden' }} />;
 * }
 *
 * return (
 *   <IconButton
 *     variant="secondary"
 *     appearance="text"
 *     aria-label={mode === 'dark' ? 'Switch to light' : 'Switch to dark'}
 *     onClick={() => setMode(mode === 'dark' ? 'light' : 'dark')}
 *   >
 *     {mode === 'dark' ? <SunIcon /> : <MoonIcon />}
 *   </IconButton>
 * );
 */
declare function useColorScheme(): ReturnType<typeof useColorScheme$1>;

/**
 * The installed version, and how to read one out of whatever a caller
 * reports.
 *
 * Deliberately free of runtime imports. `ATOMS_VERSION` is re-exported
 * from the package entry, and a leaf module is what keeps the changelog
 * out of a consumer's bundle when they import it.
 *
 * `scripts/generate.ts` fails the build if `ATOMS_VERSION` and
 * `package.json`'s version disagree, so this constant cannot drift from
 * what npm installs.
 */
/**
 * The version of `@neofloai/atoms` this build is.
 *
 * Exported from the package so an app -- or an agent reading an app --
 * can answer "which version is in here" from code rather than from a
 * lockfile:
 *
 * @example
 * import { ATOMS_VERSION } from '@neofloai/atoms';
 * console.error(`Atoms ${ATOMS_VERSION}`);
 */
declare const ATOMS_VERSION = "4.11.0";

/**
 * Marks a region of a pattern for the inspector:
 * `<Stack {...atomsRegion('invoice-dashboard', 'toolbar')}>`.
 *
 * Returns `data-atoms-pattern` / `data-atoms-region` attributes in a
 * development build and an empty object otherwise, so a pasted pattern
 * ships nothing extra.
 */
declare function atomsRegion(pattern: string, region: string): {
    'data-atoms-pattern'?: string;
    'data-atoms-region'?: string;
};

type NeofloLogoVariant = 'mark' | 'full';
interface NeofloLogoProps {
    /** `mark` renders the icon only; `full` adds the neoflo wordmark. @default 'mark' */
    variant?: NeofloLogoVariant;
    /** Height of the icon mark in px; the wordmark scales from it. @default 24 */
    size?: number;
    /** Label for the logo. @default 'Neoflo' */
    title?: string;
}
/**
 * Neoflo brand logo. Monochrome and inheriting `currentColor`, so it
 * renders dark on light surfaces and light on dark surfaces from a
 * single source — no separate light/dark assets needed. Source:
 * Product Design System Figma (node 2080:23676).
 *
 * Set the colour by setting `color` on an ancestor (or via `sx`/CSS);
 * the mark follows `currentColor`.
 *
 * @example
 * <NeofloLogo />                          // icon mark, 24px
 * <NeofloLogo variant="full" size={28} /> // mark + wordmark
 */
declare function NeofloLogo({ variant, size, title, }: NeofloLogoProps): react_jsx_runtime.JSX.Element;
declare namespace NeofloLogo {
    var displayName: string;
}

/**
 * The type rungs this system actually defines.
 *
 * Narrower than MUI's on purpose, and the narrowing is the point of the
 * component. `src/theme/typography.ts` maps `h1`-`h6`, `body0`, `body1`,
 * `body2` and `caption` onto the type scale (`body0` is this system's
 * own rung, 14/22, one above `body1`); MUI's remaining four —
 * `subtitle1`, `subtitle2`, `button`, `overline` — are left at
 * Material's own numbers, because the design library does not define
 * them.
 *
 * Offering those from a Neoflo import would hand out Material metrics
 * under a Neoflo name, which is the one thing this component exists to
 * prevent. `variant="subtitle2"` renders at Material's 14px / 1.57 with
 * no token behind either number, and nothing about the result announces
 * that it left the system.
 *
 * A subtitle in this scale is not a separate rung — it is a body rung in
 * its Medium cut. See `TypographyWeight`.
 *
 * `inherit` is kept. It takes the surrounding type rather than setting
 * any of its own, so it is a way of *declining* the scale rather than a
 * value outside it.
 */
type TypographyVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body0' | 'body1' | 'body2' | 'caption' | 'inherit';
/**
 * Which cut of the rung to set.
 *
 * The type scale ships every rung twice — a Medium and a Regular with
 * identical size and leading, differing only in weight. The theme has to
 * pick one per variant, and it picks Medium for the headings and Regular
 * for body and caption, which leaves the other cut of every rung with no
 * way in. This is that way in.
 *
 * It resolves from `fontWeights`, so the three values it can produce are
 * the three weights DM Sans ships and nothing else. That is what makes
 * it better than the `sx={{ fontWeight: 600 }}` it replaces: a literal
 * there is on the ladder by luck rather than by reference, and 700 —
 * which DM Sans has no cut for — is the one a hand tends to reach for.
 *
 * Leave it off to take the variant's own cut.
 */
type TypographyWeight = keyof typeof fontWeights;
/**
 * The props this component owns, as opposed to the ones it inherits.
 *
 * `variant` is redeclared rather than inherited so the narrowed union
 * above is the one consumers see; `weight` is new. Everything else on
 * MUI's `Typography` — `color`, `align`, `noWrap`, `gutterBottom`,
 * `variantMapping`, `classes`, `sx`, `children` — passes through
 * untouched.
 *
 * `color` is deliberately left as MUI's. It resolves through the
 * palette, which this system already owns, so `color="text.secondary"`
 * is already a Neoflo value; narrowing it would be a second, unrelated
 * decision.
 */
interface TypographyOwnProps {
    /** Which rung of the type scale to set. */
    variant?: TypographyVariant;
    /** Which cut of that rung. Omit for the variant's own. */
    weight?: TypographyWeight;
}
/**
 * MUI's type map with the two changes above applied, so the component
 * can be declared as an `OverridableComponent` and keep its swappable
 * root.
 *
 * The root matters more here than on most components: the rung and the
 * element are separate decisions, and the pair that says so —
 * `variant="h5" component="h1"` — is the normal way to write a page
 * title that should not be set at 80px. A plain `forwardRef` wrapper
 * would pin the root at `span` and drop `component` from the type while
 * still honouring it at runtime.
 *
 * `AdditionalProps` defaults to `object` rather than MUI's `{}`, which
 * `@typescript-eslint/no-empty-object-type` rejects. The two are
 * equivalent as an intersection operand.
 */
interface TypographyTypeMap<AdditionalProps = object, RootComponent extends React.ElementType = 'span'> {
    props: AdditionalProps & Omit<TypographyOwnProps$1, 'variant'> & TypographyOwnProps;
    defaultComponent: RootComponent;
}
/**
 * Props for the Neoflo `Typography`.
 *
 * @example Typing a wrapper of your own
 * interface PageTitleProps extends TypographyProps<'h1'> {
 *   badge?: React.ReactNode;
 * }
 */
type TypographyProps<RootComponent extends React.ElementType = 'span', AdditionalProps = object> = OverrideProps<TypographyTypeMap<AdditionalProps, RootComponent>, RootComponent> & {
    component?: React.ElementType;
};

/**
 * Cast to MUI's declaration shape rather than left as the styled
 * component's inferred type, for the reason `Divider`, `Skeleton` and
 * `MenuItem` do the same: `styled()` collapses an `OverridableComponent`
 * down to its default-root props and drops `component` altogether.
 * Without this, `<Typography component="h1" />` fails to compile while
 * rendering an `h1` perfectly well at runtime.
 */
declare const Typography: OverridableComponent<TypographyTypeMap>;

/**
 * Semantic state of the alert, mapped from the Figma `state` axis
 * (node 973:3010). Drives both the colour and the default icon.
 */
type AlertSeverity = 'error' | 'warning' | 'success' | 'info';
/**
 * Props for the Neoflo `Alert`.
 *
 * Extends MUI's `AlertProps` minus the props we remap (`variant`,
 * `severity`, `color`) — `variant` is dropped entirely: the component
 * set (node 973:3010, resynced 2026-07-29) has only two axes, `state`
 * and `float`, both modelled below (`severity`, `floating`); there is
 * no `style`/emphasis axis in the design. Everything else — `action`,
 * `icon`, `iconMapping`, `onClose`, `slots`, `sx` — passes through.
 * Colours come from the token-built theme palette, never from inline
 * values.
 */
interface AlertProps extends Omit<AlertProps$1, 'variant' | 'severity' | 'color' | 'title'> {
    /** Semantic state driving colour and icon. @default 'info' */
    severity?: AlertSeverity;
    /**
     * Render as a floating/toast surface — tinted background, coloured
     * border, rounded corners, and no default icon — instead of the
     * plain inline surface. Mapped from the Figma `float` axis (node
     * 973:3010); pair with MUI's `Snackbar` for toast placement.
     * @default false
     */
    floating?: boolean;
    /** Optional bold title rendered above the message. */
    title?: ReactNode;
}

/**
 * Branded alert for non-blocking feedback. Wraps MUI `Alert` with the
 * Neoflo API from the Product Design System Figma (node 973:3010,
 * resynced 2026-08-18).
 *
 * The sheet's only two axes are `state` and `float`, and both are
 * modelled literally as `severity` and `floating`. There is no
 * `style`/emphasis axis, so there is no `variant` prop.
 *
 * ## The composition
 *
 * Icon, then a title with the message under it, then an action and a
 * close — in that order, at every severity, in both styles. The title
 * carries what happened at 13px and the message carries what it means at
 * 10px; the two are separated by size and colour, not by weight.
 *
 * The sheet no longer draws an untitled alert, so `title` is what this
 * component is built around even though the prop stays optional. Without
 * one, the message takes the title's own type slot rather than rendering
 * as a lone 10px line.
 *
 * ## The two styles
 *
 * `floating` is the sheet's `float=True`: a tinted surface, a 1px border
 * in the severity's own colour, and an 8px corner — a card sitting on top
 * of the page. That is what `Snackbar` uses it for.
 *
 * The default is `float=False`: a near-white tint of the same colour,
 * square, no border. It is drawn full-bleed, so it belongs to the region
 * it sits at the top of rather than to itself.
 *
 * Both styles show the icon. An earlier version of this component
 * suppressed it under `floating`; the resynced sheet draws it in both.
 *
 * Every colour resolves from the surface, border, text and icon token
 * groups, so all four severities are correct in light and dark without a
 * hardcoded value anywhere. MUI's `action`, `icon`, `iconMapping` and
 * `onClose` slots all still pass through.
 *
 * @example The composition the sheet draws
 * <Alert severity="success" title="Changes saved">
 *   Your edits are live for everyone on the team.
 * </Alert>
 *
 * @example A failure with somewhere to go
 * <Alert
 *   severity="error"
 *   title="Payment failed"
 *   action={<Button variant="secondary" size="sm">Update card</Button>}
 * >
 *   We could not charge the card on file.
 * </Alert>
 *
 * @example Dismissible, floating
 * <Alert
 *   severity="warning"
 *   floating
 *   title="Trial ending"
 *   onClose={handleDismiss}
 * >
 *   Three days left, then the workspace goes read-only.
 * </Alert>
 *
 * @see Related: Snackbar for the same alert as a transient toast, Button
 * and IconButton for what goes in `action`.
 */
declare const Alert: React.ForwardRefExoticComponent<Omit<AlertProps, "ref"> & React.RefAttributes<HTMLDivElement>>;

/**
 * Why the snackbar closed.
 *
 * MUI's three reasons plus `dismiss`, which its own union has no member
 * for: the close button belongs to the `Alert` inside, so a click on it
 * is neither a timeout, a click-away, nor an escape key. Without the
 * extra member a caller reading `reason` gets `undefined` for the one
 * case that is unambiguously a decision by the user.
 */
type SnackbarCloseReason = SnackbarCloseReason$1 | 'dismiss';
/**
 * The message itself, independent of how it reaches the screen.
 *
 * Shared by the component's props and the provider's queue, so a toast
 * fired from `useSnackbar` and one rendered declaratively cannot drift
 * into accepting different things.
 */
interface SnackbarContent {
    /**
     * Semantic state, passed through to the `Alert` inside — it sets the
     * colour and, with it, whether the message reads as a confirmation or
     * a failure.
     * @default 'info'
     */
    severity?: AlertSeverity;
    /**
     * The second line: what the outcome means. One sentence — a toast is
     * not a place to explain.
     */
    message: ReactNode;
    /**
     * The first line, in bold: what happened. Omitted, it falls back to
     * the severity's own word, so every toast is a titled alert without
     * every call site writing two strings. Pass one for anything worth
     * naming specifically, which is most errors — "Upload failed" and the
     * reason it failed are different sentences. Pass `null` for the rare
     * toast that genuinely wants a single line.
     * @default the severity — 'Success', 'Error', 'Warning', 'Heads up'
     */
    title?: ReactNode;
    /**
     * Element after the message — an `Undo` button, typically. Rendered
     * beside the close button rather than in place of it.
     */
    action?: ReactNode;
    /**
     * Milliseconds on screen before it dismisses itself. `null` keeps it
     * up until something takes it down, which is worth passing for an
     * error carrying a recovery step nobody can read in five seconds.
     * @default 5000
     */
    autoHideDuration?: number | null;
}
/**
 * The rest of a message, for the shorthand helpers on `useSnackbar` that
 * already take `message` and imply `severity`.
 */
type SnackbarOptions = Omit<SnackbarContent, 'message' | 'severity'>;
/**
 * Props for the Neoflo `Snackbar`.
 *
 * MUI's `SnackbarProps` minus the four we remap. `message`, `action` and
 * `title` are redeclared because they describe the `Alert` inside rather
 * than MUI's own `SnackbarContent`; `children` is dropped because the
 * content is not a slot — a Neoflo snackbar is an `Alert`, and arbitrary
 * markup floating in the corner of the page is not the same component.
 * `onClose` is redeclared only to widen its `reason`. Everything else —
 * `open`, `anchorOrigin`, `disableWindowBlurListener`, `slotProps`,
 * `sx`, `key` — passes through.
 */
interface SnackbarProps extends Omit<SnackbarProps$1, 'action' | 'autoHideDuration' | 'children' | 'message' | 'onClose' | 'title'>, SnackbarContent {
    /**
     * Render a close button on the alert, beside `action` when there is
     * one. Ignored when there is no `onClose` to call — a button that
     * cannot close anything is worse than no button.
     * @default true
     */
    dismissible?: boolean;
    /**
     * Fired when the snackbar asks to be closed, with the reason. Set
     * `open` from it. `clickaway` is worth ignoring: a click elsewhere on
     * the page is not a decision about the toast.
     */
    onClose?: (event: SyntheticEvent | Event, reason: SnackbarCloseReason) => void;
}
/** Props for `SnackbarProvider`. */
interface SnackbarProviderProps {
    /** The app. Toasts render above it, in MUI's portal. */
    children: ReactNode;
    /**
     * Where toasts appear.
     * @default { vertical: 'top', horizontal: 'right' }
     */
    anchorOrigin?: SnackbarOrigin;
    /**
     * Dismiss delay for every message that does not carry its own.
     * @default 5000
     */
    autoHideDuration?: number | null;
}
/**
 * One message in the provider's queue.
 *
 * The `key` is what keeps consecutive toasts separate mounts. Without
 * it the text swaps in place and the outgoing message's auto-hide timer
 * carries over to the one that replaced it.
 */
interface SnackbarMessage extends SnackbarContent {
    key: string;
}
/**
 * The imperative API returned by `useSnackbar`.
 *
 * Four shorthands because those are the four severities and a
 * confirmation should cost one line, plus `notify` for a message that
 * needs a title, an action, or its own dismiss delay.
 */
interface SnackbarApi {
    /** Queue a message with every field spelled out. */
    notify: (content: SnackbarContent) => void;
    /** Queue a `success` message. */
    success: (message: ReactNode, options?: SnackbarOptions) => void;
    /** Queue an `error` message. */
    error: (message: ReactNode, options?: SnackbarOptions) => void;
    /** Queue a `warning` message. */
    warning: (message: ReactNode, options?: SnackbarOptions) => void;
    /** Queue an `info` message. */
    info: (message: ReactNode, options?: SnackbarOptions) => void;
    /**
     * Take the current message down early. Anything queued behind it
     * still follows.
     */
    dismiss: () => void;
}

/**
 * Transient feedback in the corner of the page — the outcome of
 * something the user just did, reported without interrupting them.
 *
 * Renders an `Alert` in its `floating` treatment inside MUI's
 * `Snackbar`, anchored top right, sliding in from the right edge and
 * dismissing itself after five seconds. Both defaults are the point of
 * the component: the same message rendered by hand comes out in a
 * different corner with a different transition every time.
 *
 * Always the titled alert: the severity icon, a bold `title`, the
 * `message` under it, and an `action` — the same four parts `Alert`
 * already arranges, in the same order, so a toast and the inline alert
 * one screen over read as the same object. The title says what happened
 * and the message says what it means, which is the difference between
 * "Upload failed" and knowing the file was too large.
 *
 * The title falls back to the severity's own word when none is given, so
 * a one-argument `success('Your changes are live.')` still comes out as
 * two lines. Pass `title={null}` for the rare toast that wants one.
 *
 * This is the controlled primitive — you own `open`. For feedback fired
 * from an event handler, which is most of it, use `SnackbarProvider` and
 * `useSnackbar` instead and skip the state entirely.
 *
 * One message at a time. Two toasts stacked in a corner means the second
 * one covers the first, and the design system has no answer for which of
 * them mattered.
 *
 * @example Two lines, which is the shape to write for
 * const [open, setOpen] = React.useState(false);
 *
 * <Snackbar
 *   open={open}
 *   severity="success"
 *   title="Changes saved"
 *   message="Your edits are live for everyone on the team."
 *   onClose={() => setOpen(false)}
 * />
 *
 * @example An error that waits to be read
 * <Snackbar
 *   open={open}
 *   severity="error"
 *   title="Upload failed"
 *   message="The file was larger than the 25 MB limit."
 *   autoHideDuration={null}
 *   onClose={handleClose}
 * />
 *
 * @example Icon, title, message and an action, bottom left
 * <Snackbar
 *   open={open}
 *   severity="info"
 *   title="Item moved to trash"
 *   message="It stays recoverable for 30 days."
 *   anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
 *   action={<Button variant="secondary" size="sm" onClick={handleUndo}>Undo</Button>}
 *   onClose={handleClose}
 * />
 *
 * @see Related: Alert for the same message inline in the page,
 * SnackbarProvider and useSnackbar for the imperative form.
 */
declare const Snackbar: React.ForwardRefExoticComponent<Omit<SnackbarProps, "ref"> & React.RefAttributes<HTMLDivElement>>;

/**
 * Holds the one visible toast and the queue behind it, and puts
 * `useSnackbar` in reach of everything below it.
 *
 * Mount it once, inside `NeofloThemeProvider`. Nothing renders until
 * something is queued.
 *
 * The queue is why this exists rather than a `useState` pair at each call
 * site. Feedback arrives from event handlers, sometimes two at once — a
 * failed save that also cleared a filter — and two toasts in the same
 * corner means the second covers the first. So: one on screen, the next
 * promoted when it leaves, in the order they were fired.
 *
 * @example
 * <NeofloThemeProvider>
 *   <SnackbarProvider>
 *     <App />
 *   </SnackbarProvider>
 * </NeofloThemeProvider>
 *
 * @example Bottom left, and slower
 * <SnackbarProvider
 *   anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
 *   autoHideDuration={8000}
 * >
 *   <App />
 * </SnackbarProvider>
 *
 * @see Related: useSnackbar for firing messages, Snackbar for the
 * controlled form.
 */
declare function SnackbarProvider({ children, anchorOrigin, autoHideDuration, }: SnackbarProviderProps): React.JSX.Element;
declare namespace SnackbarProvider {
    var displayName: string;
}

/**
 * Fire a toast from anywhere below a `SnackbarProvider`.
 *
 * `success`, `error`, `warning` and `info` take a message and nothing
 * else; `notify` takes the whole thing when the message needs a title, an
 * action, or a dismiss delay of its own; `dismiss` takes the current one
 * down early.
 *
 * Feedback is fired from an event handler rather than rendered from
 * state, and that is what this replaces: a `useState` pair and a
 * `<Snackbar>` at every call site that reports anything, each one wired
 * slightly differently.
 *
 * Throws outside a provider rather than doing nothing. A toast that
 * silently never appears is the hardest kind of missing — the save looks
 * broken, and the save is fine.
 *
 * @example
 * const { success, error } = useSnackbar();
 *
 * async function handleSave() {
 *   try {
 *     await save(draft);
 *     success('Changes saved.');
 *   } catch (cause) {
 *     console.error('Save failed:', cause);
 *     error('Could not save your changes.');
 *   }
 * }
 *
 * @example A message that waits to be read
 * const { notify } = useSnackbar();
 *
 * notify({
 *   severity: 'error',
 *   title: 'Upload failed',
 *   message: 'The file was larger than the 25 MB limit.',
 *   autoHideDuration: null,
 * });
 *
 * @see Related: SnackbarProvider, which has to be above this in the tree.
 */
declare function useSnackbar(): SnackbarApi;

/**
 * Avatar diameter, mapped from the Figma `size` axis (node 978:17187):
 * `lg` = 44px, `md` = 36px, `sm` = 24px, `xs` = 20px. `xs` holds a
 * single initial — two letters do not fit at 10px in a 20px box.
 */
type AvatarSize = 'xs' | 'sm' | 'md' | 'lg';
/**
 * Corner treatment, mapped from the Figma `Shape` axis: `round` is the
 * sheet's `circle`, `mid` its `square` (4px corners) and `sharp` its
 * `sharp` (none).
 */
type AvatarShape = 'round' | 'mid' | 'sharp';
/**
 * Colour role for initials and icon avatars — a pale fill, a hairline a
 * rung deeper, and a dark ink, all from one hue. Ignored when an image
 * renders. Named as `Tag` names the same eight hues: the
 * sheet's blue is `information`, green `success`, yellow `warning`, red
 * `error` and grey `secondary`.
 */
type AvatarColor = 'primary' | 'purple' | 'information' | 'success' | 'warning' | 'orange' | 'error' | 'secondary';
/** Colour of the status `badge` dot. */
type AvatarBadgeColor = 'success' | 'error' | 'warning' | 'neutral';
/**
 * Props for the Neoflo `Avatar`.
 *
 * Extends MUI's `AvatarProps` minus the props we remap (`variant`).
 * Content is driven the MUI way: `src` / `srcSet` render an image,
 * otherwise `children` render initials or an icon.
 */
interface AvatarProps extends Omit<AvatarProps$1, 'variant'> {
    /** Diameter. @default 'md' */
    size?: AvatarSize;
    /** Corner treatment. @default 'round' */
    shape?: AvatarShape;
    /** Colour role for initials and icon content. @default 'primary' */
    color?: AvatarColor;
    /** Show a status dot at the bottom-right. @default false */
    badge?: boolean;
    /** Status dot colour. @default 'success' */
    badgeColor?: AvatarBadgeColor;
}

/**
 * Branded avatar for users and entities. Wraps MUI `Avatar` with the
 * Neoflo API from the Product Design System Figma (node 978:17187):
 * four sizes, three corner treatments, eight colour roles, an optional
 * status badge, and text / icon / image content.
 *
 * Content follows MUI conventions: pass `src` for a photo, otherwise
 * `children` render initials or an icon.
 *
 * @example Initials
 * <Avatar>OP</Avatar>
 *
 * @example A colour role
 * <Avatar color="purple">AV</Avatar>
 *
 * @example Photo with online badge
 * <Avatar src="/users/olivia.jpg" alt="Olivia Park" badge />
 *
 * @see Related: Tag
 */
declare const Avatar: React.ForwardRefExoticComponent<Omit<AvatarProps, "ref"> & React.RefAttributes<HTMLDivElement>>;

/**
 * Colour role of the badge, mapped onto the semantic token groups the
 * rest of the library uses.
 *
 * The five action roles (`primary`, `secondary`, `success`, `error`,
 * `warning`) are the same set `Button`, `IconButton`, and `Tag`
 * expose. `information` is added because MUI's `Badge` has an
 * `info` colour and the token set carries a full `information` ladder —
 * `Tag` already exposes it under that name.
 *
 * MUI's `'default'` has no entry here: its neutral grey badge is what
 * this system calls `secondary`.
 */
type BadgeColor = 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'information';
/**
 * Props for the Neoflo `Badge`.
 *
 * Extends MUI's `BadgeProps` with one substitution: `color` takes the
 * Neoflo colour-role names instead of MUI's palette names.
 *
 * ## Why the colour role is `color` and not `variant`
 *
 * Most controls in this library put the colour role on `variant`
 * (`<Button variant="error">`), because the MUI prop being renamed
 * there is an emphasis axis we call `appearance`. `Badge` is different:
 * MUI's `variant` is the *shape* axis — `'standard'` draws a counter,
 * `'dot'` draws an 8px mark — and there is nothing Material-specific
 * about either word, so it is kept verbatim. That leaves the colour
 * role on `color`, which is also where `Avatar` puts it (`Avatar`
 * renamed MUI's shape axis to `shape` for the same reason).
 *
 * ## Everything else is MUI's, unchanged
 *
 * `badgeContent`, `children`, `variant`, `max` (99), `showZero`,
 * `invisible`, `overlap`, `anchorOrigin`, `component`, `slots`,
 * `slotProps`, `classes`, `sx`, and every `span` attribute pass
 * straight through. So does the behaviour they drive: the count
 * clamping to `99+`, the scale-out transition when the badge goes
 * invisible, the four anchor corners with their circular/rectangular
 * offsets, and rendering standalone when there is no child to hang off.
 */
interface BadgeProps extends Omit<BadgeProps$1, 'color'> {
    /**
     * Colour role.
     *
     * Defaults to `'primary'` rather than MUI's `'default'`, matching the
     * `Tag` default — a badge is nearly always drawing attention to
     * something, and the neutral treatment is available as `'secondary'`.
     *
     * @default 'primary'
     */
    color?: BadgeColor;
}

/**
 * Count or status mark anchored to the corner of another element.
 *
 * Wraps MUI `Badge` unchanged apart from colour: `color` takes the
 * Neoflo role names (`information` for MUI's `info`, `secondary` for its
 * neutral `default`) and every role is painted from the semantic
 * surface / text / icon tokens. MUI keeps the whole of the rest — the
 * `standard` / `dot` shape axis, `max` clamping to `99+`, `showZero`,
 * `invisible` with its scale-out transition, the four `anchorOrigin`
 * corners and their `overlap` offsets, and rendering standalone when
 * there is no child.
 *
 * @example Count on an icon button
 * <Badge badgeContent={4} color="error">
 *   <IconButton aria-label="4 unread notifications">
 *     <BellIcon />
 *   </IconButton>
 * </Badge>
 *
 * @example Status dot over an avatar
 * <Badge variant="dot" color="success" overlap="circular">
 *   <Avatar>OP</Avatar>
 * </Badge>
 *
 * @example Standalone
 * <Badge badgeContent="Beta" color="information" />
 *
 * @see Related: Avatar, Tag, IconButton
 */
declare const Badge: React.ForwardRefExoticComponent<Omit<BadgeProps, "ref"> & React.RefAttributes<HTMLSpanElement>>;

/**
 * Props for the Neoflo `Divider`.
 *
 * Identical to MUI's `DividerProps` — nothing is remapped, removed, or
 * added. `orientation`, `flexItem`, and `textAlign` all name CSS
 * concepts rather than Material jargon, and `children` / `component` /
 * `sx` / `classes` behave exactly as documented for MUI `Divider`. The
 * wrapper exists to carry the token-correct hairline colour and the
 * branded export, not to change the API.
 *
 * The one prop that *is* Material vocabulary is `variant` — see
 * `Divider.tsx` for why its inset geometry was left on MUI's numbers
 * rather than replaced with values nobody specified.
 *
 * The type parameters exist for the same reason they do on `Skeleton`
 * and `MenuItem`: MUI declares `Divider` as an `OverridableComponent`,
 * so its root is swappable and the element's own props are type-checked
 * against it. A plain `forwardRef` wrapper would pin the root at `hr`
 * and silently drop those props, so `<Divider component="li" />` — the
 * form a divider inside a list has to take — would keep working at
 * runtime while failing to compile.
 *
 * `AdditionalProps` defaults to `object` rather than MUI's `{}`, which
 * the `@typescript-eslint/no-empty-object-type` rule rejects. The two
 * are equivalent as an intersection operand.
 *
 * @example Typing a wrapper of your own
 * interface SectionRuleProps extends DividerProps {
 *   label?: string;
 * }
 */
type DividerProps<RootComponent extends React.ElementType = 'hr', AdditionalProps = object> = DividerProps$1<RootComponent, AdditionalProps>;
/**
 * MUI's own type map for `Divider`, re-exported so the component can be
 * declared with the same `OverridableComponent<…>` shape MUI uses and
 * keep its polymorphic root.
 */
type DividerTypeMap<AdditionalProps = object, RootComponent extends React.ElementType = 'hr'> = DividerTypeMap$1<AdditionalProps, RootComponent>;
/**
 * Axis the rule runs along.
 *
 * Derived from MUI's own union rather than redeclared, so it cannot
 * drift from it. Exported for consumers typing their own separated
 * layouts.
 */
type DividerOrientation = NonNullable<DividerProps$1['orientation']>;
/**
 * How far the rule is inset from its container: `fullWidth` edge to
 * edge, `inset` indented from the leading edge only, `middle` indented
 * from both.
 *
 * Derived from MUI's union so module augmentation of
 * `DividerPropsVariantOverrides` still applies.
 */
type DividerVariant = NonNullable<DividerProps$1['variant']>;
/**
 * Where the label sits along the rule, when the divider has children.
 * Ignored on a vertical divider, which always centres.
 */
type DividerTextAlign = NonNullable<DividerProps$1['textAlign']>;

/**
 * Cast to MUI's own declaration shape rather than left as the styled
 * component's inferred type. `styled()` collapses an
 * `OverridableComponent` down to its default-root props and drops
 * `component` altogether: without this cast `<Divider component="li"
 * />` fails with "Property 'component' does not exist" while still
 * rendering an `li` at runtime. Restating the type map keeps the root
 * swappable *and* type-checks the element's own props — the same fix
 * `Skeleton` and `MenuItem` use.
 */
declare const Divider: OverridableComponent<DividerTypeMap>;

/**
 * Shared colour-role and state styling for action controls (`Button`,
 * `IconButton`). Both Figma component sets (nodes 983:17180 and
 * 983:16220) use identical type / style / state axes, so the token
 * mapping lives here once.
 *
 * They no longer agree on every *value*, though. The 11 August update
 * moved `Button`'s low-emphasis treatment and left `IconButton`'s
 * alone, and the 30 September redraw (node 4137:10437) moved `Button`'s
 * `outline` border on two roles while `button-icon` stayed on its
 * 10 August publish. So the low-emphasis half of every role is now
 * per-control: soft fills, the resting `outline` label, and the
 * `outline` border. Call sites pass their `ActionControl` so those stay
 * in this one table rather than leaking into the components. Every
 * `iconButton` value was read off `IconButton`'s own component set, not
 * assumed from `Button`'s.
 *
 * The third disagreement is closed by decision rather than by an
 * export: that update also had a hovered `text` Button mark itself with
 * an underline and no fill, where the IconButton set kept the soft
 * fill. Both controls now take the fill — see the `text` branch at the
 * bottom of `appearanceStyles`.
 *
 * Figma draws `IconButton`'s glyph from the `icon/*` variable group and
 * `Button`'s label from `text/*`. Every slot these two controls touch
 * holds the same value in both groups as of the 2026-08-11 export, so
 * the table reads from `text` throughout; only `icon.default.subtle`
 * and `icon.disabled['on-color']` differ, and neither control uses them.
 * If a later export splits the accent roles apart, this is the seam.
 */
/**
 * Colour role of an action control, mapped from the Figma `type` axis.
 * `secondary` renders on neutral grey surfaces; all others use their
 * semantic colour scale.
 */
type ActionVariant = 'primary' | 'secondary' | 'success' | 'error' | 'warning';
/**
 * Visual emphasis of an action control, mapped from the Figma `style`
 * axis: solid fill, 1px border, or bare label/glyph. Figma calls
 * `contained` "filled" on the Button set and "contained" on the
 * IconButton set; they are the same style.
 */
type ActionAppearance = 'contained' | 'outline' | 'text';

/**
 * Colour role of the button, mapped from the Figma `type` axis.
 * `secondary` renders on neutral grey surfaces; all others use their
 * semantic colour scale.
 */
type ButtonVariant = ActionVariant;
/**
 * Visual emphasis of the button. `contained`, `outline` and `text` come
 * from the Figma `style` axis; `social` sits outside the ladder
 * entirely.
 *
 *   - `contained` — solid fill, highest emphasis
 *   - `outline`   — 1px border, transparent fill
 *   - `text`      — label only, lowest emphasis
 *   - `social`    — near-white card inside a neutral hairline; the
 *                   sign-in CTA, neutral only
 *
 * Wider than `ActionAppearance` by exactly one value. That union is
 * shared with `IconButton`, and `social` is drawn for a labelled button
 * only, so it is added here rather than there.
 */
type ButtonAppearance = ActionAppearance | 'social';
/**
 * Control height: `sm` = 28px, `md` = 32px, `lg` = 40px, `xl` = 48px.
 *
 * `xl` is the page-level size — the one action a screen exists for,
 * beside its title. It is not a size for rows of controls.
 */
type ButtonSize = 'sm' | 'md' | 'lg' | 'xl';
/**
 * Props for the Neoflo `Button`.
 *
 * Extends MUI's `ButtonProps` minus the props we remap (`variant`,
 * `size`, `color`). Everything else — `onClick`, `startIcon`,
 * `endIcon`, `loading`, `disabled`, `href`, `sx` — passes through.
 */
interface ButtonProps extends Omit<ButtonProps$1, 'variant' | 'size' | 'color'> {
    /**
     * Colour role. Ignored when `appearance="social"`, which is drawn in
     * one neutral treatment only — it is the button a brand logo sits
     * inside, and a coloured one would compete with it.
     *
     * @default 'primary'
     */
    variant?: ButtonVariant;
    /** Visual emphasis. @default 'contained' */
    appearance?: ButtonAppearance;
    /**
     * Control size. `xl` is for the page's single call to action, beside
     * its title; `sm`–`lg` are the ladder a caller walks to fit a control
     * into a row.
     *
     * Defaults to `'lg'` when `appearance="social"`, the size the sign-in
     * button is drawn at; `'md'` for every other appearance.
     *
     * @default 'md' ('lg' for appearance="social")
     */
    size?: ButtonSize;
    /**
     * The menu's options, as `MenuItem`s. Passing it makes this a split
     * button: the label keeps its own action, and a caret beside it — a
     * second, separate button — opens the menu anchored to the whole
     * control. The menu closes when an option is chosen.
     *
     * Drawn for `primary` and `secondary`, `contained` and `outline`, at
     * `sm`, `md` and `lg`. Ignored when `appearance="social"`.
     *
     * With a menu, `onClick`, `href`, `type`, `loading`, `startIcon`,
     * `endIcon` and the rest of the MUI props belong to the label's
     * button, and `ref` points at it; `className`, `style` and `sx` land
     * on the control as a whole. `disabled` and `fullWidth` apply to both
     * halves.
     */
    menu?: ReactNode;
    /**
     * Label of the caret button, which has no text of its own.
     * Only read when `menu` is set.
     *
     * @default 'More options'
     */
    menuLabel?: string;
}

/**
 * Branded action button. Wraps MUI `Button` with the Neoflo API from
 * the Product Design System Figma: five colour roles, four emphasis
 * levels, four sizes, full hover / pressed / focus / disabled state
 * styling in both colour schemes.
 *
 * `size="xl"` is the page-level size — 48px with a heading-sized label,
 * for the one action a screen exists for, beside its title. It paints
 * like every other size: pick the role with `variant` and the emphasis
 * with `appearance`.
 *
 * `appearance="social"` is the sign-in CTA — a near-white card inside a
 * neutral hairline, sized to hold someone else's logo and wordmark.
 * `variant` has no effect on it, it defaults to `size="lg"`, and it
 * supplies the Google mark as its own `startIcon` unless the caller
 * passes one.
 *
 * Passing `menu` makes it a split button: the label keeps its action
 * and a caret beside it opens the menu, anchored to the whole control
 * and closed when an option is chosen. The two are separate buttons, so
 * each has its own hover, press and focus; the focus ring runs round
 * both.
 *
 * @example Primary call to action
 * <Button variant="primary">Submit</Button>
 *
 * @example The action a page exists for
 * <Button size="xl" startIcon={<UploadSimpleIcon />}>
 *   Add Invoice
 * </Button>
 *
 * @example Sign in with Google — the mark comes for free
 * <Button appearance="social" fullWidth>Continue with Google</Button>
 *
 * @example Sign in with someone else — pass their mark, or `null` for none
 * <Button appearance="social" fullWidth startIcon={<AppleLogoIcon />}>
 *   Continue with Apple
 * </Button>
 *
 * @example Low-emphasis destructive action
 * <Button variant="error" appearance="text">Delete account</Button>
 *
 * @example Split button — the label acts, the caret opens the menu
 * <Button
 *   startIcon={<HeartIcon />}
 *   onClick={save}
 *   menu={
 *     <>
 *       <MenuItem onClick={saveAs}>Save as…</MenuItem>
 *       <MenuItem onClick={saveCopy}>Save a copy</MenuItem>
 *     </>
 *   }
 * >
 *   Save
 * </Button>
 *
 * @see Related: IconButton, Menu
 */
declare const Button: React.ForwardRefExoticComponent<Omit<ButtonProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;

/**
 * Colour role of the icon button, mapped from the Figma `type` axis.
 * Mirrors `ButtonVariant` so the two controls compose consistently.
 */
type IconButtonVariant = ActionVariant;
/**
 * Visual emphasis of the icon button, mapped from the Figma `style`
 * axis: solid fill, 1px border, or bare glyph.
 */
type IconButtonAppearance = ActionAppearance;
/** Square control size: `sm` = 32px, `md` = 36px, `lg` = 44px. */
type IconButtonSize = 'sm' | 'md' | 'lg';
/**
 * Props for the Neoflo `IconButton`.
 *
 * Extends MUI's `IconButtonProps` minus the props we remap (`size`,
 * `color`). Everything else — `onClick`, `disabled`, `loading`,
 * `href`, `sx` — passes through.
 */
interface IconButtonProps extends Omit<IconButtonProps$1, 'size' | 'color'> {
    /** Colour role. @default 'primary' */
    variant?: IconButtonVariant;
    /** Visual emphasis. @default 'contained' */
    appearance?: IconButtonAppearance;
    /** Control size. @default 'md' */
    size?: IconButtonSize;
}

/**
 * Branded icon-only action button. Wraps MUI `IconButton` with the
 * Neoflo API from the Product Design System Figma (node 983:16220):
 * five colour roles, three emphasis levels, three square sizes, full
 * hover / pressed / focus / disabled state styling in both colour
 * schemes.
 *
 * @example Primary action
 * <IconButton aria-label="Save to favourites"><HeartIcon /></IconButton>
 *
 * @example Low-emphasis destructive action
 * <IconButton variant="error" appearance="text" aria-label="Delete"><TrashIcon /></IconButton>
 *
 * @see Related: Button
 */
declare const IconButton: React.ForwardRefExoticComponent<Omit<IconButtonProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;

/**
 * Colour role of the tag. Eight of them, named by meaning rather than
 * by hue, so a status is picked for what it says: `secondary` is the
 * grey, `warning` the yellow, `success` the green, `error` the red and
 * `information` the blue. `orange` and `purple` have no meaning of their
 * own and are for categories, not statuses.
 */
type TagVariant = 'secondary' | 'primary' | 'warning' | 'purple' | 'success' | 'orange' | 'error' | 'information';
/**
 * `contained` is the flat swatch; `outline` draws a 1px border in the
 * role's own border colour over the same fill.
 */
type TagAppearance = 'contained' | 'outline';
/** Tag height: `sm` = 18px, `md` = 20px. */
type TagSize = 'sm' | 'md';
/**
 * One colour on a `Tag`: a design token, which resolves per colour
 * scheme, or a plain CSS colour, which does not.
 */
type TagColorValue = ModeToken | string;
/**
 * The three colours a tag paints, for `Tag`'s `colors` prop. Each is
 * optional and falls back to the `variant`'s own.
 */
interface TagColors {
    /** The fill. */
    bg?: TagColorValue;
    /** The outline. Only visible with `appearance="outline"`. */
    border?: TagColorValue;
    /** The label, and any glyph that inherits `currentColor`. */
    text?: TagColorValue;
}
/**
 * Props for the Neoflo `Tag`.
 *
 * Extends MUI's `ChipProps` minus the props we remap (`variant`,
 * `size`, `color`) and the ones that would make it a control. A tag is
 * a label, not a button, so `onClick`, `onDelete`, `deleteIcon`,
 * `clickable`, `avatar` and `disabled` are not accepted. `label`,
 * `icon`, `component` and `sx` pass through.
 */
interface TagProps extends Omit<ChipProps, 'variant' | 'size' | 'color' | 'onClick' | 'onDelete' | 'deleteIcon' | 'clickable' | 'avatar' | 'disabled'> {
    /** Colour role. @default 'primary' */
    variant?: TagVariant;
    /** Visual emphasis. @default 'contained' */
    appearance?: TagAppearance;
    /** Tag height. @default 'md' */
    size?: TagSize;
    /**
     * A 12px glyph after the label, the trailing twin of `icon`. Like
     * `icon` it inherits the label's colour.
     */
    endIcon?: ReactElement;
    /**
     * The three colours of a tag, overriding whatever `variant` would
     * paint. Every key is optional — pass one and the other two still come
     * from the role.
     *
     * This is the escape hatch for a status that the roles do not have a
     * colour for. A value can be a design token, which is a
     * `{ light, dark }` pair and resolves per scheme, or a plain CSS
     * colour, which is used in both. **Prefer a token.** A bare hex is
     * light-mode only by definition, so it paints the same colour on a
     * near-black page.
     *
     * `border` only shows with `appearance="outline"`.
     *
     * @example A status the roles have no colour for
     * <Tag
     *   appearance="outline"
     *   label="Extraction"
     *   colors={{
     *     bg: surface.information.subtle,
     *     border: border.information.default,
     *     text: text.information[3],
     *   }}
     * />
     *
     * @default undefined
     */
    colors?: TagColors;
}

/**
 * Branded tag: a small coloured label for a status, a category or a
 * count. Wraps MUI `Chip` with the Neoflo API from the Product Design
 * System Figma (node 4648:16784): eight colour roles, `contained` or
 * `outline`, two heights, and an optional 12px glyph on either side.
 *
 * A tag is not a control. It has no hover, pressed, selected or
 * disabled state, and it takes no click or delete handler — reach for
 * `Button`, `ToggleButton` or `Checkbox` when the thing has to be
 * pressed.
 *
 * ## Colouring a status the roles have no colour for
 *
 * Reach for a role first. A status column is read by meaning, and the
 * roles are the vocabulary for it — `information` for in flight,
 * `success` for done, `error` for stuck. A reader cannot tell from a
 * decorative hue which of two statuses is the bad one.
 *
 * When the design genuinely has a colour the roles do not carry,
 * `colors` takes the three it paints, per key. Pass design tokens rather
 * than hexes: a token is a `{ light, dark }` pair and resolves per
 * scheme, where a bare hex is light-mode only by definition and paints
 * the same colour on a near-black page.
 *
 * @example Status tag
 * <Tag variant="success" label="Active" />
 *
 * @example A status in a table cell
 * <Tag variant="information" appearance="outline" label="Extraction" />
 *
 * @example With glyphs
 * <Tag
 *   variant="secondary"
 *   icon={<FilePdfIcon />}
 *   label="invoice.pdf"
 *   endIcon={<LockIcon />}
 * />
 *
 * @example A status the roles have no colour for
 * <Tag
 *   appearance="outline"
 *   label="Extraction"
 *   colors={{
 *     bg: surface.information.subtle,
 *     border: border.information.default,
 *     text: text.information[3],
 *   }}
 * />
 *
 * @see Related: Badge, Button, ToggleButton
 */
declare const Tag: React.ForwardRefExoticComponent<Omit<TagProps, "ref"> & React.RefAttributes<HTMLDivElement>>;

/**
 * Public API for `Link`.
 *
 * MUI's `Link` API with exactly one prop re-typed and nothing else
 * touched. The component wraps a plain `<a>`, and an anchor has no
 * Material vocabulary in it: `href`, `target`, `rel`, and `download` are
 * HTML, `underline` names a CSS declaration, and `component` is how MUI
 * hands the root to a router.
 *
 * `variant` is the one word that could mislead, and it stays MUI's. On
 * `Button` and `Tag` `variant` is the colour role; here it is the
 * *typography* rung, because `Link` is built on `Typography` and inherits
 * its props. That is the same call `Progress` makes, where `variant`
 * means determinate-or-not. Renaming it would break the inheritance MUI
 * documents, and the colour role sits on `color` — the name MUI already
 * uses for it here.
 */
/**
 * Colour role of a link.
 *
 * MUI's union with one rename (`information` for its `info`), the three
 * `text*` paths dropped, and `inherit` kept.
 *
 * The dropped values are `textPrimary` / `textSecondary` /
 * `textDisabled`, which point at `palette.text.*` — MUI's neutral ink
 * ladder rather than this system's. `secondary` covers the case they
 * exist for: a link that reads as body text and is marked only by its
 * underline. A disabled link is not one of the cases, because there is
 * no such thing — see `Link.tsx`.
 *
 * `inherit` is kept verbatim, and it is the one role with no token
 * behind it. It is how a link inside already-coloured copy stays that
 * colour: the message in an `Alert`, a caption in `text.default.b2`,
 * a heading. Dropping it would mean those links either fight their
 * surroundings or need `sx`.
 */
type LinkColor = 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'information' | 'inherit';
/**
 * When the underline is drawn. MUI's union, unchanged, because it names
 * CSS rather than Material.
 *
 * `always` is the default: colour alone is a weak signal, so a link in a
 * run of text needs the line. `hover` and `none` are for places where
 * something else already marks the link — a nav item, a card that is
 * entirely clickable, a footer column.
 */
type LinkUnderline = 'always' | 'hover' | 'none';
/**
 * MUI's `LinkTypeMap` with `color` re-typed to the Neoflo roles. The
 * polymorphic root is preserved, which matters more here than on most
 * components: `component={NextLink}` is the normal way to use this.
 */
interface LinkTypeMap<AdditionalProps = object, RootComponent extends React.ElementType = 'a'> {
    props: AdditionalProps & Omit<LinkTypeMap$1<object, RootComponent>['props'], 'color'> & {
        /**
         * Colour role.
         *
         * @default 'primary'
         */
        color?: LinkColor;
    };
    defaultComponent: RootComponent;
}
/**
 * Props for `Link`.
 *
 * MUI's props with `color` narrowed. Everything else is MUI's, including
 * the `Typography` props it inherits (`variant`, `align`, `noWrap`,
 * `gutterBottom`) and `TypographyClasses`.
 *
 * @example Typing a wrapper of your own
 * interface DocsLinkProps extends LinkProps {
 *   section: string;
 * }
 *
 * @example Typing a router link, so `href` is checked by the router
 * const to: LinkProps<typeof NextLink> = { href: { pathname: '/tokens' } };
 */
type LinkProps<RootComponent extends React.ElementType = 'a', AdditionalProps = object> = OverrideProps<LinkTypeMap<AdditionalProps, RootComponent>, RootComponent> & {
    component?: React.ElementType;
};

/**
 * Cast to an `OverridableComponent` for the reason `Card` and `Divider`
 * document: `forwardRef` alone pins the root at `a` and drops
 * `component`, so `<Link component={NextLink} />` would render correctly
 * and fail to compile. It matters more here than anywhere else in the
 * library, since handing the root to a router is the common case rather
 * than the exception.
 */
declare const Link: OverridableComponent<LinkTypeMap>;

/**
 * Props for `InputAdornment` — MUI's, unchanged, re-exported so a
 * consumer typing an adornment of their own never has to import from
 * `@mui/material` either. See `InputAdornment.tsx` for why the component
 * is a re-export rather than a wrapper.
 */
type InputAdornmentProps = InputAdornmentProps$1;
/** One rule a new password has to meet, for the password variant's checklist. */
interface PasswordRequirement {
    /** What the rule asks for, e.g. "At least one number". */
    label: React.ReactNode;
    /** Whether the current value meets it. */
    met: boolean;
}
/**
 * Validation status of the field, mapped from the Figma `type` axis
 * (error / success / warning variants). Colours the border and helper
 * text. Omit for the neutral state.
 */
type TextFieldStatus = 'error' | 'success' | 'warning';
/**
 * Field height: `md` = 36px, `lg` = 40px. Label, helper text and the
 * input's type are the same at both; only the field box grows.
 */
type TextFieldSize = 'md' | 'lg';
/**
 * Props for the Neoflo `TextField`.
 *
 * Extends MUI's `TextFieldProps` minus the props we remap or manage
 * internally (`variant`, `color`, `error`, `size`, `slotProps`) —
 * `size` is replaced by the Neoflo `md` / `lg` ladder.
 * Everything else — `label`, `placeholder`, `helperText`, `value`,
 * `onChange`, `multiline`, `rows`, `minRows`, `maxRows`, `fullWidth`,
 * `disabled`, `sx` — passes through.
 */
interface TextFieldProps extends Omit<TextFieldProps$1, 'variant' | 'color' | 'error' | 'size' | 'slotProps'> {
    /**
     * Validation status. Tints the field and colours its border, helper
     * text and adornment glyphs; the label stays neutral.
     */
    status?: TextFieldStatus;
    /** Field height. @default 'md' */
    size?: TextFieldSize;
    /** Element rendered at the start of the input, inside the border. */
    startAdornment?: React.ReactNode;
    /** Element rendered at the end of the input, inside the border. */
    endAdornment?: React.ReactNode;
    /**
     * Shows a live "length/max" counter next to the label (requires
     * `label`) and enforces it as the native HTML `maxlength`.
     */
    maxLength?: number;
    /**
     * Renders the field's skeleton in its place while its value loads: a
     * bar for the label, one for the field and one for the helper text,
     * each only when the loaded field has that row, and the field bar at
     * the loaded field's height so nothing moves when the value arrives.
     *
     * @default false
     */
    loading?: boolean;
    /**
     * The rules a new password has to meet, listed under the field with a
     * cross until each is met and a tick after. Pass it when the field
     * creates a password; leave it out when it signs someone in. The field
     * does not test the value — work out `met` from it, so the rules stay
     * yours to define. Only read when `type="password"`.
     */
    requirements?: readonly PasswordRequirement[];
    /**
     * Shown right-aligned under the field: the way back for someone who
     * has forgotten their password. Pass a `Link` with `color="secondary"`;
     * it takes the row's type. Only read when `type="password"`.
     */
    forgotPassword?: React.ReactNode;
    /** Whether the password shows as text. Controlled. Only read when `type="password"`. */
    visible?: boolean;
    /**
     * Whether the password starts out as text. Uncontrolled. Only read
     * when `type="password"`.
     *
     * @default false
     */
    defaultVisible?: boolean;
    /** Called with the new state when the toggle is pressed. */
    onVisibleChange?: (visible: boolean) => void;
    /** The toggle's label while the password is hidden. @default 'Show password' */
    showPasswordLabel?: string;
    /** The toggle's label while the password shows. @default 'Hide password' */
    hidePasswordLabel?: string;
}

/**
 * Branded text input. Wraps MUI `TextField` with the Neoflo API from
 * the Product Design System Figma (node 3179:106156): static label
 * above the field with an optional character counter, two heights
 * (`md` 36px, `lg` 40px), a 1px border with hover / focus / disabled
 * styling, validation statuses that tint the field and colour its
 * border and helper text, and single or multi-line input in both
 * colour schemes.
 *
 * Multi-line behaviour maps to the Figma variants: `minRows`/`maxRows`
 * grows with content (flexible), `rows` fixes the height and scrolls
 * overflow (inflexible / scroll).
 *
 * `type="password"` is the password variant (node 4680:7190): the same
 * field with a show / hide toggle at its end, plus, when asked for, a
 * checklist of the rules a new password must meet (`requirements`) and a
 * forgot-password row (`forgotPassword`). Every other prop behaves as it
 * does on any field. `autoComplete` defaults to `new-password` when
 * `requirements` is set and `current-password` otherwise, so a password
 * manager offers to generate one in the first case and fill one in the
 * second.
 *
 * @example Labelled field with helper text
 * <TextField label="Email" placeholder="you@neoflo.ai" helperText="Work email preferred" />
 *
 * @example The larger field
 * <TextField size="lg" label="Search invoices" />
 *
 * @example Validation error
 * <TextField label="Amount" status="error" helperText="Amount is required" />
 *
 * @example Character counter
 * <TextField label="Bio" maxLength={100} />
 *
 * @example Fixed-height multi-line
 * <TextField label="Notes" multiline rows={4} />
 *
 * @example While the value loads
 * <TextField label="Company name" helperText="As registered" loading={isLoading} />
 *
 * @example Signing in
 * <TextField
 *   type="password"
 *   label="Password"
 *   required
 *   forgotPassword={<Link color="secondary" underline="hover" href="/reset">Forgot password?</Link>}
 * />
 *
 * @example Creating a password
 * <TextField
 *   type="password"
 *   label="New password"
 *   value={value}
 *   onChange={(e) => setValue(e.target.value)}
 *   requirements={[
 *     { label: 'Minimum 8 letters', met: value.length >= 8 },
 *     { label: 'At least one number', met: /\d/.test(value) },
 *     { label: 'At least one special character', met: /[^A-Za-z0-9]/.test(value) },
 *   ]}
 * />
 *
 * @see Related: Select, Link
 */
declare const TextField: React.ForwardRefExoticComponent<Omit<TextFieldProps, "ref"> & React.RefAttributes<HTMLDivElement>>;

/**
 * Validation status of the field, mapped from the Figma `textFiled`
 * axis (error / success / warning variants). Tints the field and
 * colours its border, helper text and caret. Omit for the neutral state.
 */
type SelectStatus = 'error' | 'success' | 'warning';
/**
 * Field height: `md` = 36px, `lg` = 40px — the same two heights as
 * `TextField`, so a select and a text field line up in one form row.
 */
type SelectSize = 'md' | 'lg';
/**
 * Props for the Neoflo `Select`.
 *
 * Built on MUI's `<TextField select>` composition, so it inherits the
 * same label / helper text / status anatomy as `TextField`. Options
 * are passed as `children`, using MUI's `MenuItem` directly (there is
 * no separate `options` prop).
 *
 * Extends MUI's `TextFieldProps` minus the props we remap or manage
 * internally (`variant`, `color`, `error`, `size`, `slotProps`,
 * `select`) and the multi-line props, which don't apply to a select.
 */
interface SelectProps extends Omit<TextFieldProps$1, 'variant' | 'color' | 'error' | 'size' | 'slotProps' | 'select' | 'multiline' | 'rows' | 'minRows' | 'maxRows'> {
    /** Validation status. Tints the field and colours its border and helper text. */
    status?: SelectStatus;
    /** Field height. @default 'md' */
    size?: SelectSize;
    /** `MenuItem` options rendered in the dropdown. */
    children: React.ReactNode;
    /** Allows selecting more than one option; `value` must be an array. */
    multiple?: boolean;
    /**
     * Renders the selected value(s) instead of MUI's default (which
     * looks up the matching `MenuItem`'s children). Required when
     * `multiple` is set and a custom summary (e.g. comma-joined labels)
     * is wanted instead of MUI's default array-to-string conversion.
     */
    renderValue?: (value: unknown) => React.ReactNode;
}

/**
 * Branded select. Wraps MUI `TextField`'s `select` composition with
 * the Neoflo API from the Product Design System Figma (node
 * 3179:107344): exactly `TextField`'s field — the same two heights,
 * label row, states and statuses — with a Phosphor caret that flips on
 * open.
 *
 * Options are `MenuItem`s passed as children, same as MUI's own
 * `<TextField select>`.
 *
 * @example Basic select
 * <Select label="Country" defaultValue="us">
 *   <MenuItem value="us">United States</MenuItem>
 *   <MenuItem value="ca">Canada</MenuItem>
 * </Select>
 *
 * @example Validation error
 * <Select label="Plan" status="error" helperText="Choose a plan">
 *   <MenuItem value="pro">Pro</MenuItem>
 * </Select>
 *
 * @see Related: TextField
 */
declare const Select: React.ForwardRefExoticComponent<Omit<SelectProps, "ref"> & React.RefAttributes<HTMLDivElement>>;

/**
 * Public API for the date picker.
 *
 * MUI X's prop surface survives whole — every capability documented at
 * https://mui.com/x/react-date-pickers/date-picker/ is reachable, including
 * the ones this file does not name: `views`, `openTo`, `onViewChange`,
 * `minDate`, `maxDate`, `disableFuture`, `disablePast`, `shouldDisableDate`,
 * `shouldDisableMonth`, `shouldDisableYear`, `format`, `referenceDate`,
 * `timezone`, `open` / `onOpen` / `onClose`, `closeOnSelect`, `onAccept`,
 * `onError`, `loading`, `showDaysOutsideCurrentMonth`, `displayWeekNumber`,
 * `fixedWeekNumber`, `dayOfWeekFormatter`, `monthsPerRow`, `yearsPerRow`,
 * `reduceAnimations`, `desktopModeMediaQuery`, `localeText`, `viewRenderers`,
 * and the full `slots` / `slotProps` tree.
 *
 * Nothing is renamed and nothing is dropped. Four props are **lifted** —
 * they exist in MUI X, but two levels down inside `slotProps`, and three of
 * the four are top-level props on the house `TextField`, which is the
 * component this one's field is a copy of. A picker whose `helperText` had
 * to be written as `slotProps={{ textField: { helperText } }}` while the
 * text field beside it took `helperText` directly would be the same design
 * with two APIs.
 *
 * ## The one thing to know before using it
 *
 * The value is a **Day.js** object, not a native `Date`. Atoms standardises
 * on Day.js — see `src/components/DatePicker/DatePicker.tsx` — so
 * `value`, `defaultValue`, `minDate`, `maxDate` and the argument to
 * `onChange` are all `Dayjs`. Reach for `.toDate()` at the boundary where
 * you hand a date to something else.
 */
/**
 * Validation state of the field, mapped onto the same three statuses the
 * house `TextField` carries.
 *
 * MUI X models validity as a boolean `error` on the field slot, which is
 * one state where the design system has three, each with its own border and
 * its own label/helper ink. `status` is the house axis; `error` still works
 * underneath and is set for you when `status="error"`.
 */
type DatePickerStatus = 'error' | 'success' | 'warning';
/**
 * Field height: `md` = 36px, `lg` = 40px — `TextField`'s two heights, so
 * a picker lines up with the text fields beside it. Only the field grows;
 * the popover is the same at both.
 */
type DatePickerSize = 'md' | 'lg';
interface DatePickerProps extends DatePickerProps$1 {
    /**
     * Validation state — colours the field's border and its label and helper
     * text. The same three statuses, the same tokens, and the same treatment
     * as `TextField`.
     *
     * Lifted from `slotProps.textField.error`, which is a boolean. Setting
     * `status="error"` sets MUI's `error` too, so `onError` and the field's
     * own validation still behave as documented.
     */
    status?: DatePickerStatus;
    /** Field height. @default 'md' */
    size?: DatePickerSize;
    /**
     * Text under the field. Takes the status colour when `status` is set,
     * exactly as it does on `TextField`.
     *
     * Lifted from `slotProps.textField.helperText`.
     */
    helperText?: React.ReactNode;
    /**
     * Stretches the field to its container's width. Off by default, matching
     * both MUI and `TextField`.
     *
     * Lifted from `slotProps.textField.fullWidth`.
     *
     * @default false
     */
    fullWidth?: boolean;
    /**
     * Adds a clear button to the field, which empties the value and fires
     * `onChange` with `null`. The button only renders while there is
     * something to clear.
     *
     * Lifted from `slotProps.field.clearable`. Pair it with `onClear` — also
     * on `slotProps.field` — if you need to react to the clear itself rather
     * than to the resulting `onChange`.
     *
     * @default false
     */
    clearable?: boolean;
}

/**
 * Branded date picker. Wraps MUI X `DatePicker` — a field you can type a
 * date into, and a calendar in a popover on pointer devices or a modal on
 * touch ones.
 *
 * **The value is a Day.js object, not a native `Date`.** Atoms
 * standardises on Day.js: it is MUI X's own recommendation and the
 * smallest of the four supported libraries (~7.5 KB gzipped with its
 * adapter), and pinning one library rather than exposing the adapter as a
 * prop is what keeps every Neoflo app agreeing on a single date type. The
 * adapter is installed by `NeofloThemeProvider`, so there is nothing to
 * configure — but a picker rendered outside that provider will throw,
 * because MUI X reads its adapter from context.
 *
 * Every capability of MUI X's `DatePicker` survives, including the ones
 * this wrapper does not mention: `views`, `openTo`, `minDate` / `maxDate`,
 * `disableFuture` / `disablePast`, `shouldDisableDate`, `format`,
 * `timezone`, controlled `open`, `onAccept`, `onError`, and the whole
 * `slots` / `slotProps` tree. Only the responsive variants are not
 * exported separately: `DatePicker` already renders the desktop popover
 * or the mobile modal off `desktopModeMediaQuery`, which is MUI's own
 * switch and still a prop here.
 *
 * Four things are moved and one is swapped:
 *
 *   - `status`, `helperText` and `fullWidth` are lifted out of
 *     `slotProps.textField`, and `clearable` out of `slotProps.field`, so
 *     the picker reads like the house `TextField` it sits beside. Passing
 *     your own `slotProps` still works — the two are merged, and yours
 *     wins.
 *   - the five Material glyphs MUI X ships (the calendar button, the
 *     clear button, the view caret, and the two month arrows) are
 *     replaced with their Phosphor equivalents at 16px.
 *
 * The field is styled to match `TextField` exactly, with one divergence
 * it cannot reach: MUI X fades the `MM/DD/YYYY` placeholder with an
 * opacity it computes from `ownerState`, so no selector can swap it for
 * the house placeholder ink. It resolves to a near-identical grey.
 *
 * @example A labelled picker
 * <DatePicker label="Departure" />
 *
 * @example Controlled, with a range it will accept
 * const [date, setDate] = React.useState<Dayjs | null>(null);
 *
 * <DatePicker
 *   label="Departure"
 *   value={date}
 *   onChange={setDate}
 *   minDate={dayjs()}
 *   maxDate={dayjs().add(1, 'year')}
 * />
 *
 * @example Validation, in the house statuses
 * <DatePicker label="Departure" status="error" helperText="Pick a date" />
 *
 * @example Month and year only
 * <DatePicker label="Expires" views={['year', 'month']} format="MM/YYYY" />
 *
 * @see Related: TimePicker, TextField, Select, Menu
 */
declare const DatePicker: React.ForwardRefExoticComponent<DatePickerProps & React.RefAttributes<HTMLDivElement>>;

/**
 * Public API for the time picker.
 *
 * MUI X's prop surface survives whole — every capability documented at
 * https://mui.com/x/react-date-pickers/time-picker/ is reachable, including
 * the ones this file does not name: `views`, `openTo`, `onViewChange`,
 * `ampm`, `ampmInClock`, `minTime`, `maxTime`, `minutesStep`,
 * `shouldDisableTime`, `disableIgnoringDatePartForTimeValidation`,
 * `disableFuture`, `disablePast`, `timeSteps`, `skipDisabled`,
 * `thresholdToRenderTimeInASingleColumn`, `format`, `referenceDate`,
 * `timezone`, `open` / `onOpen` / `onClose`, `closeOnSelect`, `onAccept`,
 * `onError`, `desktopModeMediaQuery`, `localeText`, `viewRenderers`, and
 * the full `slots` / `slotProps` tree.
 *
 * Nothing is renamed and nothing is dropped. Four props are **lifted** —
 * they exist in MUI X, but two levels down inside `slotProps`, and three of
 * the four are top-level props on the house `TextField`, which is the
 * component this one's field is a copy of. They are the same four
 * `DatePicker` lifts, so the two pickers and the text field beside them all
 * read the same way.
 *
 * ## The two things to know before using it
 *
 * The value is a **Day.js** object, not a native `Date`, and it is a full
 * date-time rather than a bare time — a time on its own has no
 * representation in Day.js. An untouched picker fills the date part from
 * today (or from `referenceDate`), so read the time off the value and
 * ignore the rest, or set `referenceDate` to the day the time belongs to.
 * The same applies to `minTime` / `maxTime`, whose date part MUI X ignores
 * unless `disableIgnoringDatePartForTimeValidation` is set.
 *
 * The picker renders **two different clocks**. On a pointer device it opens
 * scrolling columns of hours and minutes; on a touch device it opens a
 * modal with an analog clock face. Both are MUI's own defaults, kept
 * deliberately — `viewRenderers` moves the line if an app wants one of them
 * everywhere.
 */
/**
 * Validation state of the field, mapped onto the same three statuses the
 * house `TextField` carries.
 *
 * MUI X models validity as a boolean `error` on the field slot, which is
 * one state where the design system has three, each with its own border and
 * its own label/helper ink. `status` is the house axis; `error` still works
 * underneath and is set for you when `status="error"`.
 */
type TimePickerStatus = 'error' | 'success' | 'warning';
/**
 * Field height: `md` = 36px, `lg` = 40px — `TextField`'s two heights, so
 * a picker lines up with the text fields beside it. Only the field grows;
 * the popover is the same at both.
 */
type TimePickerSize = 'md' | 'lg';
interface TimePickerProps extends TimePickerProps$1 {
    /**
     * Validation state — colours the field's border and its label and helper
     * text. The same three statuses, the same tokens, and the same treatment
     * as `TextField` and `DatePicker`.
     *
     * Lifted from `slotProps.textField.error`, which is a boolean. Setting
     * `status="error"` sets MUI's `error` too, so `onError` and the field's
     * own validation still behave as documented.
     */
    status?: TimePickerStatus;
    /** Field height. @default 'md' */
    size?: TimePickerSize;
    /**
     * Text under the field. Takes the status colour when `status` is set,
     * exactly as it does on `TextField`.
     *
     * Lifted from `slotProps.textField.helperText`.
     */
    helperText?: React.ReactNode;
    /**
     * Stretches the field to its container's width. Off by default, matching
     * both MUI and `TextField`.
     *
     * Lifted from `slotProps.textField.fullWidth`.
     *
     * @default false
     */
    fullWidth?: boolean;
    /**
     * Adds a clear button to the field, which empties the value and fires
     * `onChange` with `null`. The button only renders while there is
     * something to clear.
     *
     * Lifted from `slotProps.field.clearable`. Pair it with `onClear` — also
     * on `slotProps.field` — if you need to react to the clear itself rather
     * than to the resulting `onChange`.
     *
     * @default false
     */
    clearable?: boolean;
}

/**
 * Branded time picker. Wraps MUI X `TimePicker` — a field you can type a
 * time into, and a clock in a popover on pointer devices or a modal on
 * touch ones. Built the same way as `DatePicker` and sharing its field and
 * panel, so the two read identically in a form.
 *
 * **The value is a Day.js object, and it carries a date as well as a
 * time.** Day.js has no time-only type, so an untouched picker fills the
 * date part from today (or from `referenceDate`): read the time off the
 * value and ignore the rest, or set `referenceDate` to the day the time
 * belongs to. `minTime` / `maxTime` are the same shape, and MUI X ignores
 * their date part unless `disableIgnoringDatePartForTimeValidation` is set.
 * The Day.js adapter is installed by `NeofloThemeProvider`, so there is
 * nothing to configure — but a picker rendered outside that provider will
 * throw, because MUI X reads its adapter from context.
 *
 * **It opens two different clocks.** On a pointer device the popover holds
 * scrolling columns — hours, minutes, and AM/PM where the locale uses it.
 * On a touch device a modal holds an analog face with a draggable hand.
 * Both are MUI's own defaults and both are styled here; `viewRenderers`
 * moves the line if an app wants one of them everywhere.
 *
 * Which *digital* renderer appears depends on how many options `timeSteps`
 * produces — `1440 / (timeSteps.hours * timeSteps.minutes)` — measured
 * against `thresholdToRenderTimeInASingleColumn`, 24 by default: at or below
 * it the popover holds one list of times, above it separate columns. So the
 * default 5-minute step gives 288 and renders columns, `{ minutes: 60 }`
 * gives 24 and renders a list, and a half-hour step gives 48, which stays on
 * columns until the threshold is raised to match.
 *
 * One difference from `DatePicker` is worth expecting: the popover carries a
 * **Cancel / OK** row on the desktop, where the calendar has none. MUI
 * defaults `closeOnSelect` to `true` for a desktop date picker and leaves it
 * unset for a time picker, which is the right call — picking an hour should
 * not dismiss the popover before the minutes have been picked. Pass
 * `closeOnSelect` to change it.
 *
 * Every capability of MUI X's `TimePicker` survives, including the ones
 * this wrapper does not mention: `views`, `openTo`, `ampm`, `ampmInClock`,
 * `minTime` / `maxTime`, `minutesStep`, `shouldDisableTime`,
 * `disableFuture` / `disablePast`, `skipDisabled`, `format`, `timezone`,
 * controlled `open`, `onAccept`, `onError`, and the whole `slots` /
 * `slotProps` tree. Only the responsive variants are not exported
 * separately: `TimePicker` already chooses between the two clocks off
 * `desktopModeMediaQuery`, which is MUI's own switch and still a prop here.
 *
 * Four things are moved and one is swapped:
 *
 *   - `status`, `helperText` and `fullWidth` are lifted out of
 *     `slotProps.textField`, and `clearable` out of `slotProps.field`, so
 *     the picker reads like the house `TextField` it sits beside. Passing
 *     your own `slotProps` still works — the two are merged, and yours
 *     wins.
 *   - the four Material glyphs MUI X ships (the clock button, the clear
 *     button, and the two view arrows) are replaced with their Phosphor
 *     equivalents at 16px.
 *
 * The field is styled to match `TextField` exactly, with one divergence it
 * cannot reach: MUI X fades the `hh:mm aa` placeholder with an opacity it
 * computes from `ownerState`, so no selector can swap it for the house
 * placeholder ink. It resolves to a near-identical grey.
 *
 * @example A labelled picker
 * <TimePicker label="Starts at" />
 *
 * @example Controlled, on a 24-hour clock
 * const [time, setTime] = React.useState<Dayjs | null>(null);
 *
 * <TimePicker label="Starts at" value={time} onChange={setTime} ampm={false} />
 *
 * @example Validation, in the house statuses
 * <TimePicker label="Starts at" status="error" helperText="Pick a time" />
 *
 * @example Hourly slots, which renders one list instead of columns
 * <TimePicker label="Slot" timeSteps={{ minutes: 60 }} />
 *
 * @see Related: DatePicker, TextField, Select, Menu
 */
declare const TimePicker: React.ForwardRefExoticComponent<TimePickerProps & React.RefAttributes<HTMLDivElement>>;

/**
 * Geometry and colour shared by the two selectors, `Checkbox` and
 * `Radio`.
 *
 * They are drawn as two frames of one Figma sheet — `checkbox` (node
 * 3205:121943) and `radio-button` (node 3653:28080), sitting side by
 * side in `small-components` (3648:26397) — with the same two sizes,
 * the same state axis, and the same colour ladder. So the mapping lives
 * here once, and a change to the resting ring cannot reach one control
 * without reaching the other.
 *
 * That is not only tidiness. The two frames disagree in four places,
 * each by a single rung, and read as slips rather than intent:
 *
 *   - the resting fill is `surface.layers.card1` on the checkbox and
 *     `card 2` on the radio;
 *   - "selected" is `surface.primary.default` (`primary/500`) on the
 *     checkbox and `icon/primary/4` (`primary/400`) on the radio;
 *   - a disabled checkbox drops its border, a disabled radio keeps one;
 *   - the mark on a disabled control is `border/disabled/default`
 *     (`grey/300`) on the checkbox and `icon/disabled/default`
 *     (`grey/500`) on the radio.
 *
 * Two controls that appear in the same form, one above the other,
 * cannot shade differently for the same reason. Each disagreement is
 * settled once below and flagged in DESIGNER_QUESTIONS.md #50.
 */
/**
 * Control size, from the `Small` boolean both frames carry: `md` is 16
 * (`Scale/300`), `sm` is 12 (`Scale/250`).
 */
type SelectorSize = 'sm' | 'md';

/**
 * Control size, from the `Small` boolean on the Figma checkbox set:
 * `md` is 16 (`Small=False`), `sm` is 12 (`Small=True`). The same ramp
 * `Radio` takes — they are one sheet.
 */
type CheckboxSize = SelectorSize;
/**
 * Props for the Neoflo `Checkbox`.
 *
 * Extends MUI's `CheckboxProps` minus the props we manage internally
 * (`color`, and the icon slots — the design system fixes the glyphs)
 * and with `size` remapped from MUI's `small`/`medium` to the house
 * `sm`/`md` ramp. Everything else — `checked`, `defaultChecked`,
 * `onChange`, `indeterminate`, `disabled`, `sx` — passes through to the
 * control.
 */
interface CheckboxProps extends Omit<CheckboxProps$1, 'color' | 'size' | 'icon' | 'checkedIcon' | 'indeterminateIcon'> {
    /**
     * Visible label rendered beside the control.
     */
    label?: React.ReactNode;
    /** Control size. @default 'md' */
    size?: CheckboxSize;
}

/**
 * Branded checkbox. Wraps MUI `Checkbox` with the box from the Product
 * Design System `checkbox` set (node 3205:121943): a 1px ring on a
 * `card 1` fill, tinting to `primary/subtle` under the pointer, filling
 * solid with the brand accent and a white tick when checked — a dash in
 * the same box when indeterminate — and going flat grey when disabled.
 *
 * `size` is the sheet's `Small` axis — `md` is a 16px box, `sm` is 12.
 * Both sit in the same 32px target, so a mixed column still lines up
 * and the hover halo does not shrink with the box.
 *
 * Every colour is shared with `Radio` through `selectorStyles.ts`, so
 * the two controls cannot drift apart in a form that uses both.
 *
 * Pass `label` to render a clickable label beside the control.
 *
 * @example Labelled checkbox
 * <Checkbox label="Remember me" defaultChecked />
 *
 * @example The smaller control
 * <Checkbox size="sm" label="Include archived" />
 *
 * @example Controlled, no visible label
 * <Checkbox aria-label="Select row" checked={isSelected} onChange={handleToggle} />
 */
declare const Checkbox: React.ForwardRefExoticComponent<Omit<CheckboxProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;

/**
 * One selectable row in a group's option list.
 */
interface FilterOption {
    /**
     * Stable identity for the row. This is what lands in `FilterValue`,
     * so it should be the id the query uses, not the display text.
     */
    readonly value: string;
    /**
     * Row content beside the checkbox. Plain text, or a node — a status
     * `Tag`, an `Avatar` next to a name — when the option carries more
     * than a label.
     */
    readonly label: React.ReactNode;
    /**
     * What the search box matches against, case-insensitively.
     *
     * Defaults to `label` when `label` is a string. Supply it whenever
     * `label` is a node: a node has no text to search, so without this the
     * row vanishes as soon as anything is typed.
     */
    readonly searchText?: string;
    /**
     * Disables the row. `Select all` skips it.
     *
     * @default false
     */
    readonly disabled?: boolean;
}
/**
 * One category in the rail, plus whatever the pane shows when it is the
 * active one.
 *
 * A group is either a list of checkbox options or a pane of its own —
 * supply `options` or `content`, not both. `content` is the escape hatch
 * for a category that is not a multi-select at all: a date range, a
 * numeric bound, a pair of pickers.
 */
interface FilterGroup {
    /** Stable identity. Keys this group's entry in `FilterValue`. */
    readonly id: string;
    /** Rail label, and the default noun in the search placeholder. */
    readonly label: string;
    /** Checkbox options. Omit when supplying `content`. */
    readonly options?: readonly FilterOption[];
    /**
     * Arbitrary pane content, replacing the search field, the option
     * list, and the bulk-action bar. Selection for a group like this is
     * the caller's to hold; report how much of it is active through
     * `count` so the rail still shows a badge.
     */
    readonly content?: React.ReactNode;
    /** Search placeholder. @default `Search ${label}` */
    readonly searchPlaceholder?: string;
    /**
     * Hides the search field. Worth setting on a short, fixed list where
     * a search box is more chrome than help.
     *
     * @default false
     */
    readonly disableSearch?: boolean;
    /**
     * Hides the `Select all` / `Clear all` bar at the foot of the pane.
     *
     * @default false
     */
    readonly disableBulkActions?: boolean;
    /**
     * Rail badge count. Defaults to the number of selected options, which
     * is what a `options` group wants; set it explicitly for a `content`
     * group, whose selection the panel cannot see.
     */
    readonly count?: number;
}
/**
 * Selected option values, keyed by group id.
 *
 * Groups with nothing selected may be absent or hold an empty array —
 * the panel treats the two the same, and `Clear all filter` produces
 * the empty object rather than a map of empty arrays.
 */
type FilterValue = Readonly<Record<string, readonly string[]>>;
/**
 * The four strings the panel writes itself, for translation or for
 * house wording that differs from the defaults.
 */
interface FilterLabels {
    /** Top-bar action, clearing every group. @default 'Clear all filter' */
    readonly clearAll?: string;
    /** Pane action, selecting the visible rows. @default 'Select all' */
    readonly selectAll?: string;
    /** Pane action, clearing the visible rows. @default 'Clear all' */
    readonly clearGroup?: string;
    /** Shown when a search matches nothing. @default 'No matches' */
    readonly noResults?: string;
}
/**
 * Props for the Neoflo `Filter`.
 *
 * Extends MUI's `PaperProps` minus the props the panel manages itself
 * (`variant` and `elevation`, which are the panel's own treatment;
 * `children`, since the content comes from `groups`) and three that are
 * remapped from their HTML meanings: `title` is the panel heading
 * rather than a browser tooltip, and `value` / `defaultValue` /
 * `onChange` describe the selection rather than a form control.
 */
interface FilterProps extends Omit<PaperProps, 'children' | 'defaultValue' | 'elevation' | 'onChange' | 'title' | 'value' | 'variant'> {
    /** Categories down the rail, in the order shown. */
    groups: readonly FilterGroup[];
    /** Selected values, keyed by group id. Makes the panel controlled. */
    value?: FilterValue;
    /** Initial selection when the panel is uncontrolled. @default {} */
    defaultValue?: FilterValue;
    /** Fires with the whole next selection, not just the group that moved. */
    onChange?: (value: FilterValue) => void;
    /** Active category. Makes the rail controlled. */
    activeGroupId?: string;
    /** Initially active category. @default the first group's id */
    defaultActiveGroupId?: string;
    /** Fires when the rail selection moves. */
    onActiveGroupChange?: (groupId: string) => void;
    /**
     * Fires after `Clear all filter`, in addition to `onChange` with the
     * empty selection. Use it to reset the state of `content` groups,
     * which the panel does not hold.
     */
    onClearAll?: () => void;
    /** Panel heading. @default 'Filter' */
    title?: string;
    /** Overrides for the strings the panel writes itself. */
    labels?: FilterLabels;
    /**
     * Anchors the panel in a popover.
     *
     * Passing this switches the panel from an in-flow surface to a
     * floating one positioned against the element — a `Filter` button in
     * a toolbar, typically. `open` and `onClose` then apply; without it
     * all three are ignored and the panel renders where it sits.
     */
    anchorEl?: PopoverProps['anchorEl'];
    /** Whether the popover is showing. Only read with `anchorEl`. */
    open?: boolean;
    /** Fires on backdrop click or Escape. Only read with `anchorEl`. */
    onClose?: PopoverProps['onClose'];
    /**
     * Which point of the anchor the panel hangs from.
     *
     * @default { vertical: 'bottom', horizontal: 'left' }
     */
    anchorOrigin?: PopoverProps['anchorOrigin'];
    /**
     * Which corner of the panel meets that point — and, because the two
     * should agree, the corner the open animation grows out of.
     *
     * Set `horizontal: 'right'` for a trigger sitting at the right end of
     * a toolbar: a left-aligned panel wide enough to leave the viewport
     * gets pushed back in, and a panel that has been pushed no longer
     * lines up with anything.
     *
     * @default { vertical: 'top', horizontal: 'left' }
     */
    transformOrigin?: PopoverProps['transformOrigin'];
}

/**
 * The two-column filter panel: a rail of categories, and the options for
 * whichever one is active.
 *
 * The panel is described rather than composed — `groups` carries the
 * rail and the panes together, because the two are one thing and
 * splitting them across children invites a rail row with no pane behind
 * it. Every part it draws is a component from this library: the rail
 * badges are `Tag`, the option rows are `Checkbox`, the
 * search field is `TextField`, and the three actions are text `Button`s.
 *
 * ## Selection
 *
 * `value` is a map of group id to selected option values, and `onChange`
 * fires with the whole next map rather than a delta, so it drops
 * straight into a query. Groups with nothing selected are absent from
 * the map instead of holding an empty array. Leave `value` off and the
 * panel holds its own.
 *
 * ## A group is a list, or a pane of its own
 *
 * Most categories are a searchable list of checkboxes and need only
 * `options`. A category that is not a multi-select at all — a date
 * range, a numeric bound — supplies `content` instead and owns its own
 * state; tell the rail how much of it is active through `count`, and
 * reset it from `onClearAll`.
 *
 * ## Bulk actions act on what you can see
 *
 * `Select all` and `Clear all` at the foot of the pane both operate on
 * the rows the current search leaves visible, not the whole group. With
 * an empty search that is everything, and with a search running it is
 * the only reading where the two actions agree with each other.
 * `Clear all filter` in the title bar is the unscoped one.
 *
 * ## Anchoring
 *
 * `anchorEl` floats the panel under a trigger. It hangs from the
 * anchor's bottom-left by default and grows out of its own top-left
 * corner, which is right for a trigger on the left of a toolbar. Move
 * both to `right` for one on the right: at 594px wide, a left-aligned
 * panel there leaves the viewport and gets pushed back in, and a pushed
 * panel lines up with nothing.
 *
 * @example A controlled panel
 * <Filter
 *   groups={groups}
 *   value={selection}
 *   onChange={setSelection}
 * />
 *
 * @example Anchored under a toolbar button
 * <Filter
 *   groups={groups}
 *   value={selection}
 *   onChange={setSelection}
 *   anchorEl={anchorEl}
 *   open={isOpen}
 *   onClose={handleClose}
 * />
 *
 * @see Related: Tag, Checkbox, TextField, Button, Drawer
 */
declare const Filter: React.ForwardRefExoticComponent<Omit<FilterProps, "ref"> & React.RefAttributes<HTMLDivElement>>;

/**
 * How many filters are active across the whole panel — the sum of every
 * rail badge.
 *
 * This is the number a trigger button carries, and reading it from the
 * same arithmetic the rail uses is the point: the badge on the button
 * and the badges inside the panel it opens cannot then disagree.
 *
 * It takes `groups` and not just `value` because a `content` group
 * declares its own `count` — the panel never held that group's state,
 * so summing `value` by hand silently misses it.
 *
 * @example
 * const activeCount = countActiveFilters(groups, selection);
 */
declare function countActiveFilters(groups: readonly FilterGroup[], value: FilterValue): number;

/**
 * Control diameter, from the `Small` boolean on the Figma radio set:
 * `md` is 16 (`Small=False`), `sm` is 12 (`Small=True`). The same ramp
 * `Checkbox` takes — they are one sheet.
 */
type RadioSize = SelectorSize;
/**
 * Props for the Neoflo `Radio`.
 *
 * Extends MUI's `RadioProps` minus the props we manage internally
 * (`color`, and the icon slots — the design system fixes the glyphs)
 * and with `size` remapped from MUI's `small`/`medium` to the house
 * `sm`/`md` ramp. Everything else — `checked`, `value`, `onChange`,
 * `disabled`, `sx` — passes through to the control.
 */
interface RadioProps extends Omit<RadioProps$1, 'color' | 'size' | 'icon' | 'checkedIcon'> {
    /**
     * Visible label rendered beside the control.
     */
    label?: React.ReactNode;
    /** Control diameter. @default 'md' */
    size?: RadioSize;
}
/**
 * Props for the Neoflo `RadioGroup`. Direct passthrough of MUI's
 * `RadioGroupProps` — the group is pure behaviour (shared `name`,
 * single selection, keyboard navigation) with no visual styling.
 */
type RadioGroupProps = RadioGroupProps$1;

/**
 * Branded radio button. Wraps MUI `Radio` with the ring from the
 * Product Design System `radio-button` set (node 3653:28080): a 1px
 * ring on a `card 1` fill, stepping a rung darker and tinting to
 * `primary/subtle` on hover and while selected, with a brand-accent dot
 * centred inside it and a flat grey fill when disabled.
 *
 * `size` is the sheet's `Small` axis — `md` is a 16px control, `sm` is
 * 12. Both sit in the same 32px round target, so a mixed column still
 * lines up and the hover halo does not shrink with the dot.
 *
 * Every colour is shared with `Checkbox` through `selectorStyles.ts`,
 * so the two controls cannot drift apart in a form that uses both.
 *
 * Place radios inside a `RadioGroup` to get single selection and
 * keyboard navigation. Pass `label` to render a clickable label beside
 * the control.
 *
 * @example Inside a group
 * <RadioGroup value={plan} onChange={handlePlanChange}>
 *   <Radio value="starter" label="Starter" />
 *   <Radio value="pro" label="Pro" />
 * </RadioGroup>
 *
 * @example The smaller control
 * <Radio size="sm" value="compact" label="Compact" />
 *
 * @example Standalone, no visible label
 * <Radio value="row-1" aria-label="Select row" checked={isSelected} onChange={handleSelect} />
 */
declare const Radio: React.ForwardRefExoticComponent<Omit<RadioProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;

/**
 * Groups `Radio` controls into a single-selection set. Wraps MUI
 * `RadioGroup` unchanged — it is pure behaviour (shared `name`, one
 * selected value, arrow-key navigation) with no visual styling, so
 * there is nothing to rebrand.
 *
 * @example
 * <RadioGroup value={plan} onChange={handlePlanChange}>
 *   <Radio value="starter" label="Starter" />
 *   <Radio value="pro" label="Pro" />
 * </RadioGroup>
 */
declare const RadioGroup: React.ForwardRefExoticComponent<Omit<_mui_material.RadioGroupProps, "ref"> & React.RefAttributes<HTMLDivElement>>;

/**
 * Props for the Neoflo `Switch`.
 *
 * Extends MUI's `SwitchProps` minus `color` — the design system fixes
 * the track/thumb colours. `size` stays MUI's own (`medium` /
 * `small`); the design system only maps colour, not geometry.
 * Everything else — `checked`, `defaultChecked`, `onChange`,
 * `disabled`, `edge`, `sx` — passes through to the control.
 */
interface SwitchProps extends Omit<SwitchProps$1, 'color'> {
    /**
     * Visible label rendered beside the control.
     */
    label?: React.ReactNode;
}

/**
 * Branded switch. Wraps MUI `Switch` with the track/thumb colours from
 * the Product Design System Figma switch set (node 3650:26506) —
 * muted grey track and thumb off, primary-filled track with a primary
 * thumb on, and disabled styling in both colour schemes. The default
 * `size="medium"` runs on a 28x12 track with a 16px thumb, tighter than
 * MUI's own 34x14 / 20px; every other measurement is derived from those
 * so the parts stay in MUI's own proportions. Interaction behaviour —
 * keyboard toggling, the ripple, the sliding transition, the thumb
 * shadow — is MUI default throughout.
 *
 * Pass `label` to render a clickable label beside the control.
 *
 * @example Labelled switch
 * <Switch label="Enable notifications" defaultChecked />
 *
 * @example Controlled, no visible label
 * <Switch aria-label="Enable notifications" checked={enabled} onChange={handleToggle} />
 */
declare const Switch: React.ForwardRefExoticComponent<Omit<SwitchProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;

/**
 * Slider size, mapped onto MUI's own ramp: `md` = a 4px bar with a 20px
 * thumb, `sm` = 2px with a 12px thumb (and no drop shadow under it).
 */
type SliderSize = 'sm' | 'md';
/**
 * Props for the Neoflo `Slider`.
 *
 * Extends MUI's `SliderProps` minus three props:
 *
 * - `orientation` — Atoms ships the horizontal slider only, so the
 *   vertical variant MUI also supports is not exposed. A vertical
 *   slider needs a height on every call site and reads its value
 *   bottom-to-top, and no Neoflo surface asks for one; leaving the prop
 *   out keeps that decision in one place instead of in each consumer.
 * - `color` — the design system fixes the rail/track/thumb colours.
 * - `size` — remapped from MUI's `small`/`medium` to the house
 *   `sm`/`md` ramp.
 *
 * Everything else passes through untouched: `value`, `defaultValue`,
 * `onChange`, `onChangeCommitted`, `min`, `max`, `step`, `shiftStep`,
 * `marks`, `scale`, `track`, `disabled`, `disableSwap`,
 * `valueLabelDisplay`, `valueLabelFormat`, `getAriaLabel`,
 * `getAriaValueText`, `name`, `slots`, `slotProps`, and `sx`.
 *
 * Pass an array to `value` / `defaultValue` for a range slider — that is
 * MUI's own two-thumb mode, not a separate component.
 */
interface SliderProps extends Omit<SliderProps$1, 'orientation' | 'color' | 'size'> {
    /** Bar thickness and thumb size. @default 'md' */
    size?: SliderSize;
}

/**
 * Branded slider for choosing a number, or a range, from a continuous
 * or stepped scale. Wraps MUI `Slider` with the Neoflo colours for the
 * rail, filled track, thumb, and value label in both colour schemes;
 * every dimension and all interaction behaviour — drag, click-to-seek,
 * arrow/Home/End keys, the hover and active halos, the value bubble —
 * is MUI's own.
 *
 * Horizontal only. MUI's `orientation="vertical"` is not part of this
 * API. Pass an array to `value` / `defaultValue` for a two-thumb range.
 *
 * @example Single value
 * <Slider aria-label="Volume" defaultValue={40} />
 *
 * @example Range, stepped, with a value bubble
 * <Slider
 *   getAriaLabel={(index) => (index === 0 ? 'Minimum price' : 'Maximum price')}
 *   defaultValue={[20, 60]}
 *   step={10}
 *   marks
 *   valueLabelDisplay="auto"
 * />
 *
 * @see Related: Switch, TextField
 */
declare const Slider: React.ForwardRefExoticComponent<Omit<SliderProps, "ref"> & React.RefAttributes<HTMLSpanElement>>;

/**
 * Public API for the toggle family — `ToggleButton` and
 * `ToggleButtonGroup`, the two components MUI documents on one page.
 *
 * MUI's prop surface survives whole; three props are renamed and one is
 * added.
 *
 * ## Renamed
 *
 * - `color` takes the house role names. MUI's neutral role is called
 *   `standard`; here it is `secondary`, matching `Badge` and `Progress`,
 *   and MUI's `info` is `information`. Note what `color` means on this
 *   component: MUI documents it as "the color of the button when it is
 *   in an active state", and its own styles only reach the selected
 *   state — an unselected toggle is neutral whatever `color` says. That
 *   is mirrored here rather than corrected.
 * - `size` is `sm` / `md` rather than `small` / `medium`, per the house
 *   naming convention.
 * - `appearance` replaces the Figma component's `border` boolean — see
 *   below.
 *
 * ## Dropped
 *
 * MUI's `size="large"`. The Figma component set (node 3763:4790) draws
 * two sizes and no third, so there is no 44px toggle to name. `Tag`
 * has the same two-value ladder for the same reason.
 *
 * ## Added
 *
 * `appearance`, which is the Figma `border` axis under the house name
 * for that axis. `Button`, `IconButton`, and `Tag` all call the
 * "how much chrome does this control carry" axis `appearance`, so this
 * reuses that word instead of introducing a `border` or `disableBorder`
 * prop of its own. Figma ships exactly two of the three house values —
 * `outline` (the bordered toggle and every grouped toggle) and `text`
 * (the borderless toggle used inside the floating toolbar sample). MUI
 * expresses the same thing by restyling the group, which is what its
 * own "Customized dividers" demo does; this makes it a prop so the
 * toolbar does not need a `styled()` call at every call site.
 *
 * `segmented` is the third value, from a later component (node
 * 4272:15006): a labelled toggle group drawn as a track with the
 * selected button raised out of it. It is a different object from the
 * joined `outline` group rather than a redraw of it — the icon toggles
 * and their joined groups are still on the sheet beside it — so it is
 * added as an appearance instead of replacing one.
 */
/**
 * Colour role of the *selected* state. `secondary` is the neutral
 * treatment and the default — the only role the Figma component set
 * draws. See `toggleButtonTokens.ts` for where the other five get their
 * values.
 */
type ToggleButtonColor = 'secondary' | 'primary' | 'success' | 'error' | 'warning' | 'information';
/**
 * Control size. `md` is a 36px box with a 20px glyph, `sm` is 32px with
 * 16px — both from node 3763:4790, and both the same heights
 * `IconButton` uses.
 */
type ToggleButtonSize = 'sm' | 'md';
/**
 * How much chrome the control carries at rest.
 *
 *   - `outline`   — the 1px neutral border; grouped, the buttons share
 *                   one outline and one hairline between each
 *   - `text`      — no border, relying on the selected fill alone, which
 *                   is how the toolbar sample stacks toggles beside a
 *                   divider
 *   - `segmented` — a grey track holding the buttons, the selected one
 *                   raised out of it as a white thumb with a hairline.
 *                   Labelled, one size (a 28px track around 24px
 *                   buttons), neutral only. Set it on the group; the
 *                   track is drawn by the group, so a standalone toggle
 *                   at `segmented` is only a thumb
 */
type ToggleButtonAppearance = 'outline' | 'text' | 'segmented';
/**
 * `ToggleButton` props. Everything not listed here is MUI's, unchanged:
 * `value` (required, and how a group identifies which button changed),
 * `selected`, `onChange`, `onClick`, `disabled`, `fullWidth`,
 * `disableRipple`, `disableFocusRipple`, plus `sx` / `classes` /
 * `component` and the rest of `ButtonBase`.
 */
interface ToggleButtonProps extends Omit<ToggleButtonProps$1, 'color' | 'size'> {
    /**
     * Colour of the selected state. Ignored at `appearance="segmented"`,
     * which is drawn neutral only.
     *
     * Inherited from a parent `ToggleButtonGroup` when not set here.
     *
     * @default 'secondary'
     */
    color?: ToggleButtonColor;
    /**
     * Control size. Ignored at `appearance="segmented"`, which is drawn at
     * one size.
     *
     * Inherited from a parent `ToggleButtonGroup` when not set here.
     *
     * @default 'md'
     */
    size?: ToggleButtonSize;
    /**
     * Resting chrome.
     *
     * Inherited from a parent `ToggleButtonGroup` when not set here.
     *
     * @default 'outline'
     */
    appearance?: ToggleButtonAppearance;
}
/**
 * `ToggleButtonGroup` props. MUI's selection model is untouched:
 * `value` + `onChange(event, value)`, with `exclusive` deciding whether
 * `value` is one item or an array, `orientation` for the vertical
 * stack, and `fullWidth` / `disabled` behaving as documented.
 *
 * `color`, `size`, and `appearance` set the default for every child.
 * MUI already passes `color` and `size` down through its own context;
 * this component adds `appearance` to that flow, and a child's own prop
 * always wins over the group's — MUI's own precedence rule.
 */
interface ToggleButtonGroupProps extends Omit<ToggleButtonGroupProps$1, 'color' | 'size'> {
    /**
     * Colour of the selected state, for every child. Ignored at
     * `appearance="segmented"`.
     *
     * @default 'secondary'
     */
    color?: ToggleButtonColor;
    /**
     * Control size, for every child. Ignored at `appearance="segmented"`.
     *
     * @default 'md'
     */
    size?: ToggleButtonSize;
    /**
     * Resting chrome, for every child. `text` also spaces the children
     * 4px apart and gives each one its own corners back, since there are
     * no borders left to share. `segmented` does the same inside a track
     * the group draws around them.
     *
     * @default 'outline'
     */
    appearance?: ToggleButtonAppearance;
}

/**
 * A control that stays pressed — bold on a toolbar, a view that is
 * currently showing, a filter that is on. Wraps MUI `ToggleButton` with
 * the Neoflo API from the Product Design System Figma (node 3763:4790).
 *
 * `value` is required and `selected` is what draws it pressed. Inside a
 * `ToggleButtonGroup` the group owns selection and matches it against
 * `value`, so `selected` is not passed by hand there.
 *
 * One thing worth knowing: **selection is carried by the glyph, not only
 * the fill.** The fill under the pointer is the same fill selection uses;
 * the ink is what differs. That is a consequence of where the design put
 * the selected fill — see `toggleButtonTokens.ts`.
 *
 * @example Standalone
 * <ToggleButton value="bold" selected={bold} onChange={() => setBold(!bold)} aria-label="Bold">
 *   <TextBIcon />
 * </ToggleButton>
 *
 * @example Borderless, for a toolbar
 * <ToggleButton value="italic" appearance="text" aria-label="Italic"><TextItalicIcon /></ToggleButton>
 *
 * `appearance="segmented"` is set on the group, which draws the track;
 * see `ToggleButtonGroup`.
 *
 * @see Related: ToggleButtonGroup, IconButton, Tag, Checkbox
 */
declare const ToggleButton: React.ForwardRefExoticComponent<Omit<ToggleButtonProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;

/**
 * A row or column of `ToggleButton`s that share one selection. Wraps MUI
 * `ToggleButtonGroup` with the Neoflo API from the Product Design System
 * Figma (node 3763:5334), plus the segmented track from node 4272:15006.
 *
 * MUI's selection model is untouched, and it is the whole point of the
 * component: `value` plus `onChange(event, value)`, with `exclusive`
 * deciding the shape of `value` — one item (or `null`) when exclusive,
 * an array (possibly empty) when not. `color`, `size`, and `appearance`
 * set the default for every child, and a child can still override any of
 * them.
 *
 * @example One of several — text alignment
 * <ToggleButtonGroup
 *   exclusive
 *   value={align}
 *   onChange={(_, next) => next && setAlign(next)}
 *   aria-label="Text alignment"
 * >
 *   <ToggleButton value="left" aria-label="Align left"><TextAlignLeftIcon /></ToggleButton>
 *   <ToggleButton value="center" aria-label="Align centre"><TextAlignCenterIcon /></ToggleButton>
 * </ToggleButtonGroup>
 *
 * @example A segmented control — labelled, on a track
 * <ToggleButtonGroup
 *   appearance="segmented"
 *   exclusive
 *   value={range}
 *   onChange={(_, next) => next && setRange(next)}
 *   aria-label="Reporting window"
 * >
 *   <ToggleButton value="7d">7d</ToggleButton>
 *   <ToggleButton value="30d">30d</ToggleButton>
 * </ToggleButtonGroup>
 *
 * @example Any number at once
 * <ToggleButtonGroup value={marks} onChange={(_, next) => setMarks(next)} aria-label="Text formatting">
 *   <ToggleButton value="bold" aria-label="Bold"><TextBIcon /></ToggleButton>
 *   <ToggleButton value="italic" aria-label="Italic"><TextItalicIcon /></ToggleButton>
 * </ToggleButtonGroup>
 *
 * @see Related: ToggleButton, Divider, Card
 */
declare const ToggleButtonGroup: React.ForwardRefExoticComponent<Omit<ToggleButtonGroupProps, "ref"> & React.RefAttributes<HTMLDivElement>>;

/**
 * Public API for the accordion family, from the Figma
 * `accordion-list-items` component set (node 3653:30452).
 *
 * ## Nothing is renamed and nothing is added
 *
 * Unusual for this repo, and worth saying plainly. Every other wrapper
 * here translates Material vocabulary into house words — `Button`'s
 * `appearance`, `Tag`'s `variant`, `Progress`'s `information`. This one
 * has nothing to translate. The Figma set's only axis is `Property 1`
 * with four values (`closed`, `open`, `open-button`, `stack`), and not
 * one of them is a prop:
 *
 *   - `closed` / `open` are the two ends of `expanded`, which MUI
 *     already models both controlled and uncontrolled.
 *   - `open-button` is `open` plus an action row — composition, via
 *     `AccordionActions`, exactly as MUI documents it.
 *   - `stack` is five items as siblings. No wrapper component, no
 *     `AccordionGroup`: the design's stack has zero gap and no shared
 *     chrome, so a `<div>` (or nothing at all) is the container.
 *
 * So the API is MUI's, minus the five props below that the design
 * contradicts. The house work is all in the styling.
 *
 * ## What is locked
 *
 * `Accordion`'s root is a `Paper`, and `Paper` offers four ways to
 * change how a surface is drawn. The design draws one: `surface/layers/
 * card-1`, a 1px `border/layers/card-1` hairline along the bottom edge
 * only, square corners, no shadow. So `variant`, `elevation`, `raised`,
 * and `square` come off the type — the same call `Card` makes, for the
 * same reason (`Card.types.ts`). Each would type-check, resolve to a
 * `box-shadow` or `border-radius` the wrapper overwrites, render no
 * change, and send the caller looking for the bug in their own code.
 *
 * `disableGutters` comes off for a different reason: it is not a
 * decoration, it is a layout mode, and the design picks one. With
 * gutters on — MUI's default — an expanded item grows a 16px margin top
 * and bottom, and the summary's floor rises from 48px to 64px. The
 * `stack` variant measures 333px for four closed items and one open one,
 * which is 4 × 53 + 121 exactly: no margin anywhere, and a 52px summary.
 * Since gutters are permanently off, the prop is removed rather than
 * left as a way to break the layout. `sx={{ my: 2 }}` still spaces items
 * out if a composition wants that.
 *
 * The removals are typed as an `Omit`, so they fail at compile time.
 */
type LockedAccordionProp = 'variant' | 'elevation' | 'raised' | 'square' | 'disableGutters';
/**
 * MUI's `AccordionTypeMap` with the five locked props removed, so the
 * component keeps its polymorphic root while refusing the props that
 * would silently do nothing.
 */
interface AccordionTypeMap<AdditionalProps = object, RootComponent extends React.ElementType = 'div'> {
    props: AdditionalProps & Omit<AccordionTypeMap$1<object, RootComponent>['props'], LockedAccordionProp>;
    defaultComponent: RootComponent;
}
/**
 * Props for the Neoflo `Accordion` — the item shell and the thing that
 * owns `expanded`.
 *
 * MUI's `AccordionProps` minus `variant` / `elevation` / `raised` /
 * `square` / `disableGutters` (see `LockedAccordionProp`), and nothing
 * added. `expanded`, `defaultExpanded`, `onChange`, `disabled`,
 * `children`, `slots`, `slotProps`, `sx`, and `component` all behave as
 * MUI documents them.
 *
 * The type parameters exist so the root stays swappable and
 * type-checked, as on `Card` and `Divider`. It matters here: a group of
 * accordions is often a `<section>`, and each item's shell is a
 * reasonable `<article>`.
 *
 * @example Typing a wrapper of your own
 * interface FaqItemProps extends AccordionProps {
 *   question: string;
 * }
 */
type AccordionProps<RootComponent extends React.ElementType = 'div', AdditionalProps = object> = OverrideProps<AccordionTypeMap<AdditionalProps, RootComponent>, RootComponent> & {
    component?: React.ElementType;
};
/**
 * Props for `AccordionSummary` — the always-visible header row, and the
 * button that toggles the item.
 *
 * MUI's own props, unchanged. One default differs: `expandIcon` starts
 * as a 16px `CaretDown`, because the design draws a caret in all four
 * variants and no accordion here should need the caller to import an
 * icon to look right. Pass a different node to replace it, or
 * `expandIcon={null}` to drop it — see `AccordionSummary.tsx` for why
 * `null` works and why the rotation MUI applies is the design's second
 * glyph exactly.
 */
type AccordionSummaryProps<RootComponent extends React.ElementType = 'div', AdditionalProps = object> = AccordionSummaryProps$1<RootComponent, AdditionalProps>;
/**
 * MUI's `AccordionSummaryTypeMap`, re-exported so the summary can be
 * typed as `ExtendButtonBase` the way MUI types it, keeping the
 * polymorphic root and `ButtonBase`'s own props.
 *
 * `AdditionalProps` defaults to `object` rather than MUI's `{}`, which
 * this repo's lint config rejects; the two are equivalent as an
 * intersection operand.
 */
type AccordionSummaryTypeMap<AdditionalProps = object, RootComponent extends React.ElementType = 'div'> = AccordionSummaryTypeMap$1<AdditionalProps, RootComponent>;
/**
 * Props for `AccordionDetails` — the body that the summary reveals.
 *
 * MUI's own props, unchanged. The wrapper supplies the design's type and
 * colour (13/20 in `text/default/b2`) and its padding, so a plain string
 * child is already correct; anything richer composes normally.
 */
type AccordionDetailsProps = AccordionDetailsProps$1;
/**
 * Props for `AccordionActions` — the trailing button row from the
 * `open-button` variant (node 3653:30450).
 *
 * MUI's own props, unchanged, `disableSpacing` included. MUI's default
 * spacing between two buttons is already 8px, which is the `Scale/200`
 * the design specifies, so the only thing the wrapper changes is the
 * padding.
 */
type AccordionActionsProps = AccordionActionsProps$1;

/**
 * Cast to an `OverridableComponent` for the reason `Card` documents:
 * `forwardRef` alone pins the root at `div` and drops `component`, so
 * `<Accordion component="article">` would render correctly and fail to
 * compile. Restating the type map keeps the root swappable and
 * type-checks the swapped element's own props.
 */
declare const Accordion: OverridableComponent<AccordionTypeMap>;

/**
 * The trailing button row at the bottom of an expanded item — the
 * `open-button` variant of the Figma set (node 3653:30450). Wraps MUI
 * `AccordionActions`.
 *
 * Only the padding changes. Everything else MUI already draws the way
 * the design does:
 *
 *   - `justify-content: flex-end` matches Figma's `justify-end`.
 *   - the 8px between two buttons, which MUI applies as
 *     `& > :not(style) ~ :not(style) { margin-left: 8 }`, is exactly the
 *     `Scale/200` the row specifies. `disableSpacing` still turns it off.
 *   - `align-items: center`, as in the design's row.
 *
 * The padding goes from MUI's uniform 8 to `0 16px 16px`: the sides and
 * bottom join the item's 16px box, and the top is dropped because the
 * details above already ends in 16px of padding — which is the
 * `Scale/300` gap the variant puts between the body and the buttons. Used
 * without a details, the summary's own relaxed bottom padding keeps it
 * 8px clear of the title.
 *
 * The two buttons in the design are a `secondary` and a `primary`, both
 * 32px tall — `<Button size="sm">`. That is the composition, not
 * something this component enforces.
 *
 * ## The leading edge
 *
 * `flex-end` is right for the row the design draws and wrong the moment
 * an item wants one action on each side. Figma does not draw that, so no
 * prop is invented for it, the same call `CardActions` makes: reach for
 * `sx={{ justifyContent: 'space-between' }}`.
 *
 * @example The Figma row
 * <AccordionActions>
 *   <Button variant="secondary" size="sm">Cancel</Button>
 *   <Button size="sm">Save</Button>
 * </AccordionActions>
 *
 * @see Related: Accordion, AccordionSummary, AccordionDetails, Button, CardActions
 */
declare const AccordionActions: _emotion_styled.StyledComponent<_mui_material.AccordionActionsProps & _mui_system.MUIStyledCommonProps<_mui_material.Theme>, {}, {}>;

/**
 * The body an accordion reveals. Wraps MUI `AccordionDetails`.
 *
 * Two things the design specifies and MUI leaves to the caller:
 *
 *   - **the type.** 13/20 regular in `text/default/b2` — the same rung
 *     as the summary's title, a step lighter in colour. MUI's details is
 *     an unstyled `div` that inherits whatever the page gives it, which
 *     in this theme is neither. Setting it here means a plain string is
 *     already right: `<AccordionDetails>Ships in two days.</...>` needs
 *     no `Typography` around it.
 *   - **the padding.** `0 16px 16px`, not MUI's `8px 16px 16px`. The 8
 *     has not gone anywhere — it moved up to the summary, whose bottom
 *     padding relaxes to `Scale/200` when the item opens. That keeps the
 *     gap on the element that paints hover, and means the gap is there
 *     whichever part comes first, including an `AccordionActions` with no
 *     details above it. See `AccordionSummary.tsx`.
 *
 * The 16px bottom padding does double duty, and deliberately: on the
 * last part in an item it is the item's bottom inset, and when an
 * `AccordionActions` follows it is the `Scale/300` gap the
 * `open-button` variant puts between the body and the buttons (node
 * 3653:30450). One value, both jobs, no `:last-child` rule.
 *
 * Anything richer than text composes normally — the colour is set on
 * this element, so a nested component with its own colour keeps it.
 *
 * @example
 * <AccordionDetails>
 *   Orders placed before 2pm ship the same day.
 * </AccordionDetails>
 *
 * @see Related: Accordion, AccordionSummary, AccordionActions
 */
declare const AccordionDetails: _emotion_styled.StyledComponent<_mui_material.AccordionDetailsProps & _mui_system.MUIStyledCommonProps<_mui_material.Theme>, {}, {}>;

/**
 * Typed as `ExtendButtonBase` — MUI's own declaration shape for this
 * component — so the root stays polymorphic and `ButtonBase`'s props
 * survive the wrapper. A plain `forwardRef` would pin the root at
 * `button` and drop `component`, which matters for the one composition
 * that needs it: a summary with its own interactive control inside
 * cannot legally be a `<button>`.
 */
declare const AccordionSummary: ExtendButtonBase<AccordionSummaryTypeMap>;

/**
 * Public API for the tab family — `Tabs` and `Tab`, the two components
 * MUI documents on one page.
 *
 * MUI's prop surface survives almost whole. Two props are dropped, two
 * are added, and nothing is renamed.
 *
 * ## Dropped
 *
 * - `textColor`. MUI uses it to pick which palette colour the label
 *   takes. This design has no such axis: the label is neutral in every
 *   state (`text/default/heading` selected, `b3` unselected) and there
 *   is no accent on the bar at all. Leaving the prop in would let a
 *   caller set a value the wrapper then paints over.
 * - `indicatorColor`. Same reason, from the other end — there is one
 *   indicator colour (`border/layers/card 5`), so there is nothing to
 *   choose between. `Divider` and `Progress` narrow their MUI props the
 *   same way when the design ships a single value.
 *
 * ## Added
 *
 * - `divider` on `Tabs`, which turns off the bar's own bottom rule for
 *   a bar dropped into a container that already draws one. Not a Figma
 *   axis — Figma never draws the container — but a real composition
 *   problem, and the first thing a consuming app had to override.
 * - `disabled` on `Tabs`, which is the Figma `enabled` axis of the bar
 *   (node 3463:12630 draws the whole row disabled, not one tab). It
 *   cascades to every child through context, and a child can still
 *   disable itself on its own. MUI has the same bar-level flag on
 *   `ToggleButtonGroup`; it just never added one to `Tabs`.
 * - `count` on `Tab`, which is the Figma `tag` axis — the small pill of
 *   numbers beside the label. Figma models it as a boolean plus a
 *   nested `chip-small` instance; here the value *is* the prop, so
 *   `count={12}` turns it on.
 *
 * ## Kept, with a note
 *
 * `variant` on `Tabs` stays MUI's word for the overflow behaviour
 * (`standard` / `scrollable` / `fullWidth`), not the house meaning of
 * "colour role" it carries on `Button` and `Tag`. There is no colour
 * role on this component for it to collide with, and renaming it would
 * put the docs out of step with MUI's own Tabs page for no gain —
 * the same call `Link` made for its `variant`.
 */
/**
 * `Tabs` props. Everything not listed here is MUI's, unchanged: `value`
 * + `onChange(event, value)` for the selection model, `orientation`,
 * `variant`, `centered`, `scrollButtons`, `allowScrollButtonsMobile`,
 * `visibleScrollbar`, `selectionFollowsFocus`, `action`, `slots` /
 * `slotProps`, plus `sx` / `classes` / `component`.
 */
interface TabsProps extends Omit<TabsProps$1, 'textColor' | 'indicatorColor'> {
    /**
     * Disables every tab in the bar, and dims the indicator with it. This
     * is the Figma `enabled` axis. A child `Tab` can also carry its own
     * `disabled`; the two are OR-ed, so the bar can never re-enable a tab
     * that opted out.
     *
     * @default false
     */
    disabled?: boolean;
    /**
     * Draws the bar's own hairline along its bottom edge.
     *
     * Turn it off when the bar sits inside something that already draws
     * that border — a `Card`, a panel, a `Box` with its own
     * `borderBottom`. Two hairlines on one edge do not stack into a
     * visibly double line; they read as one line of the wrong weight,
     * which is harder to spot and harder to explain.
     *
     * The selected tab's indicator is unaffected: it belongs to the tab,
     * not to the strip, and is drawn whether or not there is a rule for
     * it to sit on.
     *
     * @default true
     */
    divider?: boolean;
}
/**
 * `Tab` props. Everything not listed here is MUI's, unchanged: `label`,
 * `value`, `disabled`, `icon`, `iconPosition`, `wrapped`,
 * `disableFocusRipple`, plus `sx` / `classes` / `component` and the rest
 * of `ButtonBase`.
 *
 * `Tabs` clones its children to hand them `value`, `selected`,
 * `onChange` and the indicator, so a `Tab` only works inside one — the
 * same contract MUI documents.
 */
interface TabProps extends TabProps$1 {
    /**
     * A count shown after the label in a small pill — how many rows,
     * matches, or unread items sit behind this tab.
     *
     * Rendered as `Tag`, which is the component Figma nests
     * here, so the pill is the same one used everywhere else.
     */
    count?: React.ReactNode;
}

/**
 * A row of tabs that switches which panel is showing. Wraps MUI `Tabs`
 * with the Neoflo API.
 *
 * The bar is deliberately plain: a hairline along the bottom, labels at
 * 16/20 in one weight, and a 1px dark rule under whichever tab is
 * selected, running the tab's full width rather than the label's. No
 * fills, no pills, and no weight change — selection is carried by that
 * rule and by two rungs of ink, which is what lets the row hold its
 * width as selection moves along it.
 *
 * The pointer is answered separately, by a `surface/layers/card 2` fill
 * on the tab under it. Hover and selection are two different signals
 * and are drawn two different ways on purpose.
 *
 * MUI's selection model is untouched and is the point of the component:
 * `value` plus `onChange(event, value)`, matched against each child's
 * `value`.
 *
 * Two things worth knowing:
 *
 * - **`Tabs` renders the tab list, not the panels.** MUI's material
 *   package has no `TabPanel`, and this design system has no Figma node
 *   for one, so the panels stay yours: render the selected panel next to
 *   the bar and swap it on `onChange`. The docs page shows the wiring.
 * - **`variant` here is MUI's overflow behaviour**, not the house
 *   "colour role" meaning it has on `Button` and `Tag`. Use
 *   `variant="scrollable"` when the tabs can outgrow their container.
 * - **`divider={false}` when the container draws the line.** The bar
 *   owns its bottom edge by default; inside a panel that already has a
 *   `borderBottom`, hand the edge over rather than painting a second
 *   hairline on it.
 *
 * @example
 * <Tabs value={tab} onChange={(_, next) => setTab(next)}>
 *   <Tab label="All" value="all" />
 *   <Tab label="Open" value="open" count={12} />
 *   <Tab label="Paid" value="paid" />
 * </Tabs>
 *
 * @example Inside a panel that draws its own bottom border
 * <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
 *   <Tabs value={tab} onChange={handleChange} divider={false}>
 *     <Tab label="Open" value="open" />
 *     <Tab label="Closed" value="closed" />
 *   </Tabs>
 * </Box>
 *
 * @example Too many to fit
 * <Tabs value={tab} onChange={handleChange} variant="scrollable">
 *   {regions.map((r) => <Tab key={r.id} label={r.name} value={r.id} />)}
 * </Tabs>
 *
 * @see Related: Tab, Divider, Card, ToggleButtonGroup
 */
declare const Tabs: React.ForwardRefExoticComponent<Omit<TabsProps, "ref"> & React.RefAttributes<HTMLDivElement>>;

/**
 * One tab in a `Tabs` bar. Wraps MUI `Tab` with the Neoflo API.
 *
 * `label` is the text and `value` is what `Tabs` matches its own `value`
 * against. A tab only works inside a `Tabs` — that is where selection,
 * keyboard handling, and the indicator come from.
 *
 * Two things worth knowing:
 *
 * - **`count` renders a `Tag`**, which is the component Figma
 *   nests here, so the pill is the same one used everywhere else. It is
 *   the neutral one in every state; its label darkens on the selected
 *   tab and lightens on the rest, as the tab's own label does.
 * - **`disabled` is inherited from the bar and cannot be undone.**
 *   `Tabs disabled` disables every tab; a tab can add its own on top,
 *   but not opt back in.
 * - **The tab has no height of its own.** It is 12 of padding, its
 *   label's 20px line, and 12 more — 44, and no floor under it, so a
 *   bar set in something smaller is smaller.
 *
 * @example
 * <Tab label="Overview" value="overview" />
 *
 * @example With a count
 * <Tab label="Open" value="open" count={12} />
 *
 * @example With a glyph
 * <Tab label="Activity" value="activity" icon={<PulseIcon />} iconPosition="start" />
 *
 * @see Related: Tabs, Tag, Divider
 */
declare const Tab: React.ForwardRefExoticComponent<Omit<TabProps, "ref"> & React.RefAttributes<HTMLDivElement>>;

/**
 * The height a tab comes out at: 12 + 20 + 12.
 *
 * Computed rather than imposed, and nothing in the component sets it as
 * a `min-height` — the correction asks for no floor at all, so the box
 * is exactly its padding plus its content, and a bar whose labels are
 * shorter is shorter.
 *
 * Which is why it ships: with no floor, this number exists only as the
 * outcome of an arithmetic a caller would otherwise have to redo. The
 * layout problem is the same one `NAVBAR_HEIGHT_PX` answers — a panel
 * that has to reserve the strip's height before the strip has rendered,
 * or a sibling that has to line up with it.
 */
declare const TABS_HEIGHT_PX: number;

/**
 * Public API for the stepper family, from the Product Design System Figma
 * (node 3663:40573).
 *
 * MUI's prop surface survives whole. Nothing is renamed, nothing is
 * dropped, and one default moves — `orientation`. The reason is that the
 * two axes Figma draws map onto things MUI already has:
 *
 * - **`done` / `not-done`** is MUI's own step state. In a linear stepper
 *   it falls out of `activeStep`: the steps before it are `completed`,
 *   the one at it is `active`, the rest are `disabled`. `done` covers
 *   `active` and `completed` together, because a step you are standing on
 *   has been reached. Set `completed` per step for a timeline whose order
 *   is not an index.
 * - **`title` / `text` / `action`** is content, not state. A step is a
 *   `StepLabel` for the header plus, optionally, a `StepContent` holding
 *   the description and any buttons. `title` is the label on its own;
 *   `text` and `action` are the same component with more inside it.
 * - **`last`** is MUI's `last`, which `Stepper` already sets on its final
 *   child. It swaps the dot for a pin and drops the line — and MUI
 *   already drops the line, via `.MuiStepContent-last`.
 *
 * Which leaves `collapse` as the only cell MUI has no component for. See
 * `StepCollapseProps`.
 *
 * ## The one thing to know before using it
 *
 * `StepContent` renders only while its step is `active` — that is MUI's
 * wizard behaviour, and it is right for a form. Figma draws a timeline
 * instead, with every description visible at once. The switch for that is
 * MUI's, not ours: put `expanded` on each `Step`.
 */
/**
 * `Stepper` props. Everything not listed here is MUI's, unchanged:
 * `activeStep`, `children`, `nonLinear`, `alternativeLabel`, `connector`,
 * plus `sx` / `classes` / `component`.
 */
interface StepperProps extends StepperProps$1 {
    /**
     * Which way the steps run.
     *
     * **This is the one MUI default this family moves** — MUI ships
     * `'horizontal'`. Every cell in the Figma set is vertical: a 12px
     * indicator column with a 2px rule down it and the text 16px to its
     * right. A horizontal stepper is not drawn anywhere in the design
     * system, so `'horizontal'` still works and still reads from these
     * tokens, but it is derived rather than specified — the dot, the line
     * and the type are the vertical set's, turned on their side.
     *
     * @default 'vertical'
     */
    orientation?: StepperProps$1['orientation'];
}
/**
 * MUI's `StepperTypeMap`, restated so the wrapper keeps its polymorphic
 * root. `forwardRef` alone pins the root at MUI's declared default and
 * drops `component`, which would make `<Stepper component="section">`
 * render correctly and fail to compile — the reason `Card` and
 * `Accordion` restate theirs.
 */
interface StepperTypeMap<AdditionalProps = object, RootComponent extends React.ElementType = 'div'> {
    props: AdditionalProps & StepperTypeMap$1<object, RootComponent>['props'];
    defaultComponent: RootComponent;
}
/** MUI's `StepTypeMap`, restated for the same reason. */
interface StepTypeMap<AdditionalProps = object, RootComponent extends React.ElementType = 'div'> {
    props: AdditionalProps & StepTypeMap$1<object, RootComponent>['props'];
    defaultComponent: RootComponent;
}
/**
 * `Step` props. Everything is MUI's, unchanged: `active`, `completed`,
 * `disabled`, `expanded`, `index`, `last`, plus `sx` / `classes` /
 * `component`.
 *
 * `index` and `last` are injected by the parent `Stepper`, which clones
 * its children to hand them out. Passing either explicitly wins over the
 * injected value — that is MUI's precedence, not something added here.
 */
interface StepProps extends StepProps$1 {
    /**
     * Keeps this step's `StepContent` mounted and open regardless of
     * whether the step is active.
     *
     * Called out because it is what turns a wizard into the timeline Figma
     * draws. Without it only the active step shows its description.
     *
     * @default false
     */
    expanded?: boolean;
}
/**
 * `StepLabel` props. Everything is MUI's, unchanged: `children` for the
 * header, `error`, `icon`, `optional`, `slots` / `slotProps`, plus `sx` /
 * `classes`.
 *
 * The `stepIcon` slot is filled in with the house indicator — the 8px
 * dot, or the pin on the last step. Replacing `slots.stepIcon` replaces
 * it; passing `icon` keeps the house indicator's box and puts your node
 * inside it, which is how the collapse row gets its vertical ellipsis.
 */
interface StepLabelProps extends StepLabelProps$1 {
    /**
     * Marks the step as failed. Not drawn in the Figma set — the dot takes
     * the house `error` fill and the header its caption ink, derived the
     * same way `Button`'s error role is.
     *
     * @default false
     */
    error?: boolean;
}
/**
 * `StepContent` props. Everything is MUI's, unchanged: `children`,
 * `transitionDuration`, `slots` / `slotProps` for the transition, plus
 * `sx` / `classes`.
 *
 * This is the region beside the line — the description in Figma's `text`
 * cell and the description plus buttons in `action`. Stack what goes in
 * it with 16px gaps (`Stack spacing={2}`) to match the design, and note
 * that MUI mounts it only while the step is `active` unless the `Step`
 * carries `expanded`.
 */
type StepContentProps = StepContentProps$1;
/**
 * `StepConnector` props — MUI's, unchanged. `Stepper` already supplies a
 * house-styled one, so this is only needed to pass `sx` or `classes` to a
 * connector you are placing yourself.
 */
type StepConnectorProps = StepConnectorProps$1;
/**
 * `StepCollapse` props.
 *
 * This is the Figma set's `collapse` cell (nodes 3663:40572 and
 * 3663:40568) and the one part of it MUI has no component for: a step-
 * shaped row that hides or reveals the steps around it, drawn as a
 * vertical ellipsis in the indicator column and a bare primary-ink label
 * beside it.
 *
 * It invents no behaviour. The disclosure is `expanded` plus
 * `onChange(event, expanded)` — the same controlled pair `Accordion`
 * uses — and the row itself is a MUI `ButtonBase`, so focus, keyboard
 * activation and the ripple are MUI's. It is a `Step` child like any
 * other, so the lines above and below it come from the connectors either
 * side rather than from anything here.
 */
interface StepCollapseProps extends Omit<ButtonBaseProps, 'children' | 'onChange'> {
    /**
     * Whether the steps this row controls are showing. Controlled — hold it
     * in state and flip it from `onChange`.
     *
     * @default false
     */
    expanded?: boolean;
    /**
     * How many steps are hidden while collapsed, which is what the default
     * collapsed label counts: `count={3}` renders "+ 3 more events". Left
     * out, the row reads "Show more events" instead. Either way it is
     * ignored once `expanded` is true, and ignored entirely if you pass
     * `children`.
     */
    count?: number;
    /**
     * Fired when the row is activated, with the state it is moving *to* as
     * the second argument.
     */
    onChange?: (event: React.MouseEvent<HTMLButtonElement>, expanded: boolean) => void;
    /**
     * Replaces the label. The default follows Figma — "+ N more events"
     * collapsed, "Collapse events" expanded — which names a domain the rest
     * of this library does not, so anything that is not a feed of events
     * should pass its own noun.
     */
    children?: React.ReactNode;
}

/**
 * One step in a `Stepper`: a `StepLabel`, and optionally a `StepContent`
 * beside the line. Wraps MUI `Step`.
 *
 * A passthrough by design — the whole step is drawn by its children, and
 * MUI's vertical `Step` adds no geometry of its own for the design to
 * disagree with. It is wrapped anyway so the family imports from one place
 * and `index`, `last`, `active`, `completed` and `disabled` keep MUI's
 * exact meanings.
 *
 * Two of those are injected rather than passed. `Stepper` clones its
 * children to hand each one its `index` and whether it is `last`, and
 * publishes them on MUI's `StepContext` — which is where the last step's
 * pin comes from, and why the last step draws no line under it. Passing
 * either explicitly overrides the injected value, as it does in MUI.
 *
 * Cast to an `OverridableComponent` so the root stays swappable, the call
 * `Card` and `Accordion` both document.
 *
 * @example
 * <Step>
 *   <StepLabel>Review and publish</StepLabel>
 * </Step>
 *
 * @example Keep the content open whether or not the step is active
 * <Step expanded completed>
 *   <StepLabel>Budget set</StepLabel>
 *   <StepContent>Capped at 200 a day.</StepContent>
 * </Step>
 *
 * @see Related: Stepper, StepLabel, StepContent, StepCollapse
 */
declare const Step: OverridableComponent<StepTypeMap>;

/**
 * A step-shaped row that hides or reveals the steps around it — the Figma
 * set's `collapse` cell (nodes 3663:40572 and 3663:40568).
 *
 * Drawn as a vertical ellipsis where the dot would be and a bare
 * primary-ink label beside it, on the same 28px margin as every other
 * row. Goes inside a `Step`, in place of a `StepLabel`, so the lines above
 * and below come from the connectors either side of it and nothing here
 * has to draw them.
 *
 * ## The one cell MUI has no component for
 *
 * The rest of this family is MUI's, renamed. This is not: MUI's stepper
 * has no notion of a row that folds the run up. What it does have is the
 * pieces — `ButtonBase` for the control, so focus, keyboard activation
 * and the ripple are MUI's, and `expanded` plus `onChange(event, expanded)`
 * for the disclosure, which is the controlled pair `Accordion` uses. No
 * behaviour is invented here, only assembled.
 *
 * ## The Figma axis is not step state
 *
 * `Property 2` means `done` / `not-done` on the other eight cells. On
 * these two it encodes collapsed against expanded instead — `done` draws
 * "+ 3 more events" with a right caret, `not-done` draws "Collapse
 * events" with a down one. The ellipsis is `surface.primary.default` in
 * both, so unlike a dot, this indicator does not move with anything.
 *
 * @example
 * const [open, setOpen] = React.useState(false);
 *
 * <Stepper activeStep={-1}>
 *   <Step expanded completed>
 *     <StepLabel>Invoice paid</StepLabel>
 *   </Step>
 *   <Step>
 *     <StepCollapse
 *       expanded={open}
 *       count={3}
 *       onChange={(_, next) => setOpen(next)}
 *     />
 *   </Step>
 *   {open && hidden.map((event) => (
 *     <Step key={event.id} expanded completed>
 *       <StepLabel>{event.title}</StepLabel>
 *     </Step>
 *   ))}
 * </Stepper>
 *
 * @see Related: Stepper, Step, StepLabel, StepContent, Collapse
 */
declare const StepCollapse: React.ForwardRefExoticComponent<Omit<StepCollapseProps, "ref"> & React.RefAttributes<HTMLButtonElement>>;

declare const StepConnector: React.ForwardRefExoticComponent<Omit<_mui_material.StepConnectorProps, "ref"> & React.RefAttributes<HTMLDivElement>>;

/**
 * The region beside the line: a step's description, and any buttons under
 * it. Wraps MUI `StepContent`.
 *
 * This is what separates Figma's three content cells from each other —
 * `title` has no `StepContent`, `text` has a description in one, `action`
 * has a description and buttons. There is no prop for which of the three
 * you get; it is what you put in here.
 *
 * ## It is hidden until the step is active
 *
 * That is MUI's behaviour and it is kept: `StepContent` mounts inside a
 * `Collapse` that opens when its step becomes active, which is what a
 * wizard wants. Figma draws a timeline instead, every description visible
 * at once — for that, put `expanded` on each `Step`. The switch is MUI's
 * own, so nothing here needed inventing.
 *
 * ## Spacing inside it
 *
 * Figma stacks the description and the button row 16px apart. That is
 * `Stack spacing={2}`, and it is left to the caller rather than imposed
 * here: MUI wraps these children in a `Collapse`, so a gap set on this
 * element would not reach them.
 *
 * @example Figma's `text` cell
 * <Step expanded>
 *   <StepLabel>Set a budget</StepLabel>
 *   <StepContent>
 *     For each ad campaign that you create, control how much you are
 *     willing to spend.
 *   </StepContent>
 * </Step>
 *
 * @example Figma's `action` cell
 * <Step expanded>
 *   <StepLabel>Set a budget</StepLabel>
 *   <StepContent>
 *     <Stack spacing={2}>
 *       <span>Control how much you are willing to spend.</span>
 *       <Stack direction="row" spacing={1}>
 *         <Button size="sm">Continue</Button>
 *         <Button size="sm" variant="secondary">Back</Button>
 *       </Stack>
 *     </Stack>
 *   </StepContent>
 * </Step>
 *
 * @see Related: Stepper, Step, StepLabel, StepCollapse
 */
declare const StepContent: React.ForwardRefExoticComponent<Omit<_mui_material.StepContentProps, "ref"> & React.RefAttributes<HTMLDivElement>>;

declare const StepLabel: React.ForwardRefExoticComponent<Omit<StepLabelProps, "ref"> & React.RefAttributes<HTMLSpanElement>>;

/**
 * A run of steps down the page, with a line threading them together.
 * Wraps MUI `Stepper` with the Neoflo API from the Product Design System
 * Figma (node 3663:40573).
 *
 * A step is a 12px indicator column — an 8px dot, or a tapered pin on the
 * last one — with a 2px rule running down it, and everything else 16px to
 * its right on a single 28px margin. Colour is the only thing that moves:
 * the dot and the line go from `surface.primary.default` to
 * `surface/default/2` at the point the run stops being done. The header
 * stays the same ink and weight the whole way down.
 *
 * MUI's model is untouched and is the point of the component. `activeStep`
 * drives the states in a linear flow — the steps before it complete, the
 * one at it active, the rest not yet reached — and `completed` on a step
 * takes over when the order is not an index.
 *
 * Two things worth knowing:
 *
 * - **`orientation` defaults to `'vertical'` here**, where MUI defaults to
 *   `'horizontal'`. Every cell in the design is vertical; horizontal is
 *   not drawn anywhere, so it still works and still reads from the same
 *   tokens, but it is the vertical set turned on its side rather than a
 *   specified treatment. This is the only MUI default the family moves.
 * - **`StepContent` is hidden until its step is active.** That is MUI's
 *   wizard behaviour. For the timeline the design draws — every
 *   description visible at once — put `expanded` on each `Step`.
 *
 * @example A wizard: one description at a time, driven by activeStep
 * <Stepper activeStep={step}>
 *   <Step>
 *     <StepLabel>Campaign settings</StepLabel>
 *     <StepContent>Name it and pick a budget.</StepContent>
 *   </Step>
 *   <Step>
 *     <StepLabel>Ad group</StepLabel>
 *     <StepContent>Choose who sees it.</StepContent>
 *   </Step>
 *   <Step>
 *     <StepLabel>Review</StepLabel>
 *   </Step>
 * </Stepper>
 *
 * @example A timeline: everything visible, states set per step
 * <Stepper activeStep={-1}>
 *   {events.map((event) => (
 *     <Step key={event.id} expanded completed={event.done}>
 *       <StepLabel>{event.title}</StepLabel>
 *       <StepContent>{event.detail}</StepContent>
 *     </Step>
 *   ))}
 * </Stepper>
 *
 * Cast to an `OverridableComponent` so the root stays swappable, the call
 * `Card` and `Accordion` both document.
 *
 * @see Related: Step, StepLabel, StepContent, StepCollapse, Divider
 */
declare const Stepper: OverridableComponent<StepperTypeMap>;

/**
 * Public API for the list family, from the Figma `list` frame (node
 * 3653:29671).
 *
 * ## Nothing is renamed and nothing is added
 *
 * The sheet has four axes and 120 symbols, and not one of the four
 * becomes a prop, because MUI already models every one of them as
 * composition:
 *
 *   - **`Type`** (`icon` / `text` / `avatar`) is which leading slot you
 *     write — `ListItemIcon`, `ListItemAvatar`, or neither. The sheet
 *     settles this itself: its `icon` cells hold a 32px icon button and
 *     its `avatar` cells hold an `Avatar`, at 24px on a one-line row and
 *     36px on a two-line one. A slot whose contents change size between
 *     rows is a slot, not a variant.
 *   - **`Action`** (`plain` / `icon-button` / `button` / `switch` /
 *     `radio`) is `secondaryAction`, and every one of those five cells
 *     is an instance of a component this system already ships.
 *   - **`2-line`** is whether you pass `secondary` to `ListItemText`.
 *   - **`State`** (`enabled` / `hovered` / `focused` / `disabled`) is
 *     CSS, plus MUI's own `disabled` on `ListItemButton`.
 *
 * So the API is MUI's, minus the three props below that the design
 * contradicts. The house work is all in the styling.
 *
 * ## What is locked
 *
 * `divider` comes off `ListItem` and `ListItemButton`. The hairline is
 * not optional here: all 120 symbols carry it, and its colour is a state
 * indicator — it goes `border/primary/3` when the row is focused and
 * `border/disabled/default` when the row is disabled. A rule that
 * changes colour with the row's state belongs to the row, so it is drawn
 * unconditionally and the prop that would have asked for it is removed
 * rather than left as a no-op. This is the same call `Accordion` makes
 * about the same hairline, in the same design language.
 *
 * The faithful consequence is that the *last* row in a list keeps its
 * hairline, so a list ends on a rule rather than on nothing —
 * `Accordion` inherits that too, and `sx={{ '&:last-of-type': {
 * borderBottom: 'none' } }}` removes it where that is not wanted.
 *
 * `disablePadding` comes off `List` for a different reason: it is a
 * layout mode, and the design picks one. MUI pads the list itself by 8px
 * top and bottom; this design pads the *rows* by 16 and stacks them
 * flush, so a list-level gutter would push the first row off the top of
 * whatever contains it. It is forced on and removed from the type rather
 * than left as a way to break the rhythm.
 *
 * The removals are typed as an `Omit`, so they fail at compile time.
 *
 * ## The nav treatment
 *
 * `variant="nav"` is the one prop added, and it is a treatment rather
 * than a new part: the same `ListItemButton`, `ListItemIcon`,
 * `ListItemText` and `ListSubheader`, composed the way MUI composes a
 * navigation drawer, drawn as the navigation sheet's sidebar instead of
 * as the list frame's bands. It travels through context like `dense`, so
 * a nested `List` under a parent row inherits it and draws the branch.
 * See `List.tsx`.
 *
 * ## The subheader
 *
 * `ListSubheader` was left out while no design drew one. The navigation
 * sheet (4564:6085) now does — a mono section label over the switcher's
 * rows and the sidebar's — so it is wrapped, and `List`'s `subheader`
 * prop takes it. See `ListSubheader.tsx`.
 */
/** Removed from `List`. Documented above. */
type LockedListProp = 'disablePadding';
/**
 * The list's treatment.
 *
 *   - `default` — the list frame: 16px bands under a hairline, for an
 *     index of rows inside a page.
 *   - `nav` — the sidebar: 28px rows on 4px corners, 4px apart, for app
 *     navigation inside a `Drawer`.
 */
type ListVariant = 'default' | 'nav';
/** The props `List` adds to MUI's. */
interface ListOwnProps {
    /**
     * The treatment — the list frame's bands, or the sidebar's rows.
     * Inherited by a nested `List`, the way `dense` is.
     *
     * @default 'default'
     */
    variant?: ListVariant;
}
/** Removed from `ListItem` and `ListItemButton`. Documented above. */
type LockedRowProp = 'divider';
/**
 * MUI's `ListTypeMap` with the locked prop removed, so the component
 * keeps its polymorphic root while refusing the prop that would
 * silently do nothing.
 */
interface ListTypeMap<AdditionalProps = object, RootComponent extends React.ElementType = 'ul'> {
    props: AdditionalProps & ListOwnProps & Omit<ListTypeMap$1<object, RootComponent>['props'], LockedListProp>;
    defaultComponent: RootComponent;
}
/**
 * Props for the Neoflo `List`.
 *
 * `dense`, `subheader`, `component`, `sx`, and `classes` all behave
 * exactly as documented for MUI `List`. `dense` still reaches every row
 * through MUI's list context; it changes the type rather than the row's
 * 16px inset, which the design holds at both densities.
 */
type ListProps<RootComponent extends React.ElementType = 'ul', AdditionalProps = object> = Omit<ListProps$1<RootComponent, AdditionalProps>, LockedListProp> & ListOwnProps;
/**
 * MUI's `ListItemTypeMap` with `divider` removed, keeping the
 * polymorphic root.
 */
interface ListItemTypeMap<AdditionalProps = object, RootComponent extends React.ElementType = 'li'> {
    props: AdditionalProps & Omit<ListItemTypeMap$1<object, RootComponent>['props'], LockedRowProp>;
    defaultComponent: RootComponent;
}
/**
 * Props for the Neoflo `ListItem` — a row that displays but does not
 * respond.
 *
 * `secondaryAction` is the sheet's whole `Action` axis. Unlike MUI's, it
 * is laid out in flow rather than absolutely positioned, so the row's
 * text shortens to make room for it instead of running underneath — see
 * `ListItem.tsx`.
 */
type ListItemProps<RootComponent extends React.ElementType = 'li', AdditionalProps = object> = Omit<ListItemProps$1<RootComponent, AdditionalProps>, LockedRowProp>;
/**
 * MUI's `ListItemButtonTypeMap` with `divider` removed, keeping the
 * polymorphic root and `ButtonBase`'s bare-`href` shorthand.
 */
type ListItemButtonTypeMap<AdditionalProps = object, RootComponent extends React.ElementType = 'div'> = {
    props: AdditionalProps & Omit<ListItemButtonTypeMap$1<object, RootComponent>['props'], LockedRowProp>;
    defaultComponent: RootComponent;
};
/**
 * Props for the Neoflo `ListItemButton` — a row that responds to the
 * pointer and the keyboard.
 *
 * This is the element that carries the sheet's `State` axis: `hovered`
 * and `focused` are CSS, and `disabled` is MUI's own prop. `selected` is
 * MUI's too, and the one state the sheet does not draw — see
 * `ListItemButton.tsx`.
 */
type ListItemButtonProps<RootComponent extends React.ElementType = 'div', AdditionalProps = object> = Omit<ListItemButtonProps$1<RootComponent, AdditionalProps>, LockedRowProp>;
/**
 * Props for the Neoflo `ListItemText` — the row's title and optional
 * subtitle.
 *
 * Identical to MUI's. The generics are MUI's own, kept so
 * `slots.primary` / `slots.secondary` still type-check against the
 * element each is swapped for.
 */
type ListItemTextProps<PrimaryTypographyComponent extends React.ElementType = 'span', SecondaryTypographyComponent extends React.ElementType = 'p'> = ListItemTextProps$1<PrimaryTypographyComponent, SecondaryTypographyComponent>;
/**
 * Props for the Neoflo `ListItemIcon` — the leading glyph slot.
 * Identical to MUI's.
 */
type ListItemIconProps = ListItemIconProps$1;
/**
 * Props for the Neoflo `ListItemAvatar` — the leading avatar slot.
 * Identical to MUI's.
 */
type ListItemAvatarProps = ListItemAvatarProps$1;
/** Removed from `ListSubheader`. See `ListSubheader.tsx`. */
type LockedSubheaderProp = 'color';
/**
 * MUI's `ListSubheaderTypeMap` with `color` removed, keeping the
 * polymorphic root.
 */
interface ListSubheaderTypeMap<AdditionalProps = object, RootComponent extends React.ElementType = 'li'> {
    props: AdditionalProps & Omit<ListSubheaderTypeMap$1<object, RootComponent>['props'], LockedSubheaderProp>;
    defaultComponent: RootComponent;
}
/**
 * Props for the Neoflo `ListSubheader` — the label over a group of rows.
 *
 * MUI's, minus `color`. `disableSticky`, `disableGutters`, `inset`,
 * `component`, and `sx` all behave as documented for MUI.
 */
type ListSubheaderProps<RootComponent extends React.ElementType = 'li', AdditionalProps = object> = Omit<ListSubheaderProps$1<RootComponent, AdditionalProps>, LockedSubheaderProp>;

/**
 * Cast to an `OverridableComponent` for the reason `Card` and
 * `Accordion` document: `forwardRef` alone pins the root at `ul` and
 * drops `component`, so `<List component="nav">` — the form a
 * navigation list has to take — would render correctly and fail to
 * compile. Restating the type map keeps the root swappable and
 * type-checks the element's own props.
 */
declare const List: OverridableComponent<ListTypeMap>;

/**
 * Cast to an `OverridableComponent` for the reason `Card` documents:
 * `styled()` collapses the generic to its default-root props and drops
 * `component`, so `<ListItem component="div">` — the form a row inside a
 * non-`ul` container has to take — would render correctly and fail to
 * compile.
 */
declare const ListItem: OverridableComponent<ListItemTypeMap>;

/**
 * The leading avatar slot.
 *
 * MUI reserves a 56px column here — Material's avatar-plus-gutter — and
 * the sheet reserves nothing: the avatar sits `Scale/200` from the text,
 * which the row already spends as its `gap`. The column comes off so the
 * gap is the only thing between them.
 *
 * The avatar's own size stays the caller's, and it is meant to change
 * from row to row: `size="sm"` (24px) beside one line, `size="md"`
 * beside two. Both land the row on `16 + content + 16` — 56 and 68 —
 * and the two-line case does so whatever the avatar's size, because the
 * text block is 36 tall on its own.
 *
 * @example
 * <ListItemAvatar><Avatar size="md">OP</Avatar></ListItemAvatar>
 *
 * @see Related: ListItemIcon, ListItem, Avatar
 */
declare const ListItemAvatar: _emotion_styled.StyledComponent<_mui_material.ListItemAvatarProps & _mui_system.MUIStyledCommonProps<_mui_material.Theme>, {}, {}>;

/**
 * Cast to `ExtendButtonBase<…>` — MUI's own declaration shape for
 * `ListItemButton` — rather than left as the styled component's inferred
 * type, which pins the root at `div` and drops the element's own props.
 * `<ListItemButton component="a" href="…">` would otherwise keep working
 * at runtime while failing to compile, and `ButtonBase`'s bare-`href`
 * shorthand would go with it. The same fix `MenuItem` uses.
 */
declare const ListItemButton: ExtendButtonBase<ListItemButtonTypeMap>;

/**
 * The leading glyph slot.
 *
 * A positioning slot and nothing more, which is what the sheet says it
 * is: its `Type=icon` cells hold a 32px icon button, its `Type=avatar`
 * cells hold an `Avatar` — 24px on a one-line row, 36px on a two-line
 * one. Content that changes size from row to row cannot be chrome, so no
 * size is forced on whatever is passed.
 *
 * Two of MUI's defaults go, both of them Material's rather than this
 * design's:
 *
 *   - **the 36px column.** MUI reserves one so glyphs align down a list
 *     regardless of width. The sheet spaces the glyph from the text with
 *     `Scale/200` instead, which the row already spends as its `gap`.
 *     `ListItemText inset` still indents a row that has no glyph, for
 *     lists that want the column back.
 *   - **`palette.action.active`.** The glyph takes the row's ink, so a
 *     disabled row dims it without a second rule — Phosphor icons paint
 *     with `currentColor`.
 *
 * The same two corrections `MenuItem` makes to the same slot.
 *
 * @example
 * <ListItemIcon><FolderIcon size={16} /></ListItemIcon>
 *
 * @see Related: ListItemAvatar, ListItem, ListItemButton
 */
declare const ListItemIcon: _emotion_styled.StyledComponent<_mui_material.ListItemIconProps & _mui_system.MUIStyledCommonProps<_mui_material.Theme>, {}, {}>;

/**
 * Cast back to MUI's own declaration. `ListItemText` is generic over the
 * two elements its slots render as, and `styled()` collapses those
 * generics to their defaults — so `slots={{ primary: MyHeading }}` would
 * stop type-checking the props it is handed. The cast keeps them.
 */
declare const ListItemText: typeof ListItemText$1;

/**
 * The label over a group of rows — "Workspaces" above the switcher's
 * rows, "Workflows" above a run of sidebar items.
 *
 * Wraps MUI `ListSubheader` with the navigation sheet's section label
 * (4564:6085): DM Mono Medium at 12/16, in `text/default/b3`. MUI's is a
 * 48px Material caption in `text.secondary`, which is the one thing this
 * replaces. A mono label reads as a name for the rows rather than one of
 * them.
 *
 * It goes wherever MUI's does: as a child of a `Menu`, which aligns it
 * with the item labels and fills it with the panel, or as a `List`'s
 * `subheader`, where it takes the rows' 16px inset.
 *
 * `color` is removed from the type. MUI's `primary` paints the label in
 * `palette.primary.main`, which this wrapper's own ink would override —
 * the prop would type-check and do nothing.
 *
 * Sticky by default, as MUI's is, so a long list keeps its label in
 * view. The label takes its container's fill to cover the rows passing
 * under it; on a container with no fill of its own, pass `disableSticky`.
 *
 * Cast to an `OverridableComponent` for the reason `ListItem` documents:
 * `styled()` drops `component`, and `component="div"` is the form a label
 * needs outside a `ul`.
 *
 * @example Heading a menu's rows
 * <Menu anchorEl={anchorEl} open={open} onClose={close}>
 *   <ListSubheader>Workspaces</ListSubheader>
 *   <MenuItem selected onClick={close}>Finance</MenuItem>
 *   <MenuItem onClick={close}>Procurement</MenuItem>
 * </Menu>
 *
 * @example Heading a list
 * <List subheader={<ListSubheader component="div">Recent</ListSubheader>}>
 *   <ListItem>…</ListItem>
 * </List>
 *
 * @example A sidebar section that folds away under its label
 * <List variant="nav">
 *   <ListSubheader component="button" onClick={toggle} aria-expanded={open}>
 *     Workflows
 *     <CaretDownIcon size={14} />
 *   </ListSubheader>
 *   <Collapse in={open}>{rows}</Collapse>
 * </List>
 *
 * @see Related: Menu, MenuItem, List
 */
declare const ListSubheader: OverridableComponent<ListSubheaderTypeMap>;

/**
 * Branded menu surface. Wraps MUI `Menu` with the floating panel the
 * navigation flyouts draw (node 4564:6122): a near-white surface, a 1px
 * `card 2` border, 8px corners, a 4px inset around the items, 4px
 * between them, and the `Shadow/medium` elevation.
 *
 * Every MUI prop survives, because there is nothing to rename. The
 * panel has no variant axis in Figma, so this is styling only —
 * positioning (`anchorEl`, `anchorOrigin`, `transformOrigin`), focus
 * behaviour (`autoFocus`, `disableAutoFocusItem`, MUI's own `variant`),
 * the transition, and `slots` / `slotProps` all behave exactly as
 * documented for MUI `Menu`. Options are `MenuItem`s passed as
 * children, and everything MUI composes inside a menu — `Divider`,
 * `ListSubheader`, `ListItemIcon`, `ListItemText` — still works.
 *
 * Values that come off the token scale rather than MUI's defaults:
 *
 *   - the fill is `surface.layers.page` in light and `card 2` in dark
 *     (see `PANEL_FILL`), and the border `border.layers.card2`
 *   - 8px corners (`radius.sm` / Figma `Scale/200`), against the 16px
 *     the earlier menu sheet drew
 *   - a 4px inset (`spacing.component.xxs` / `Scale/100`) on the panel,
 *     with the list's own padding zeroed, and the same 4px between
 *     items — the flyout stacks its rows with `Scale/100`
 *   - a `Divider` between groups gets 4px either side, which with the
 *     list's gap puts the rule 8px from the rows around it, as drawn
 *   - a `ListSubheader` — the house one, the sheet's mono section label —
 *     lines up with the item labels below and takes the panel's fill
 *   - `elevation.medium` rather than MUI's `theme.shadows[8]`. The
 *     flyout draws a deeper, unnamed shadow; the house rung for a
 *     dropdown is kept until that is named (DESIGNER_QUESTIONS.md #71)
 *
 * Overriding the panel needs a descendant selector, because these
 * styles are one specificity step above a slot's own `sx`:
 *
 *   <Menu sx={{ [`& .${menuClasses.paper}`]: { width: 240 } }} />
 *
 * @example Anchored to a button
 * const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
 *
 * <Button onClick={(e) => setAnchorEl(e.currentTarget)}>Actions</Button>
 * <Menu
 *   anchorEl={anchorEl}
 *   open={Boolean(anchorEl)}
 *   onClose={() => setAnchorEl(null)}
 * >
 *   <MenuItem onClick={() => setAnchorEl(null)}>Rename</MenuItem>
 *   <MenuItem variant="action" onClick={() => setAnchorEl(null)}>
 *     New folder
 *   </MenuItem>
 * </Menu>
 *
 * @example A labelled section
 * <Menu anchorEl={anchorEl} open={open} onClose={close}>
 *   <ListSubheader>Workspaces</ListSubheader>
 *   <MenuItem selected onClick={close}>Finance</MenuItem>
 *   <MenuItem onClick={close}>Procurement</MenuItem>
 * </Menu>
 *
 * @see Related: MenuItem, Select
 */
declare const Menu: _emotion_styled.StyledComponent<_mui_material.MenuProps & _mui_system.MUIStyledCommonProps<_mui_material.Theme>, {}, {}>;

/**
 * Props for the Neoflo `Menu`.
 *
 * Identical to MUI's `MenuProps` — nothing is remapped, nothing is
 * removed, nothing is added. The Figma panel (node 3228:62331) has a
 * single appearance with no variant axis of its own, so there is no
 * Neoflo vocabulary to put in front of MUI's. `open`, `anchorEl`,
 * `onClose`, the `anchorOrigin` / `transformOrigin` positioning props
 * inherited from `Popover`, `slots` / `slotProps`, `transitionDuration`,
 * `autoFocus`, `disableAutoFocusItem`, and MUI's own focus `variant`
 * (`'menu' | 'selectedMenu'`) all pass through untouched. The wrapper
 * exists to carry the surface styling, not to change the API.
 *
 * Declared as an alias rather than an empty `interface … extends` so it
 * tracks MUI's declaration exactly, including props added in future
 * MUI releases. Consumers can still extend it:
 *
 *   interface RowActionsMenuProps extends MenuProps {
 *     onDelete: () => void;
 *   }
 */
type MenuProps = MenuProps$1;

/**
 * Tone of a menu item, mapped from the Figma `menu-item` component set
 * (node 3204:121756).
 *
 * That set puts five values on one `Property 1` axis — `primary`,
 * `secondary`, `action`, `hover`, `selected` — which conflates two
 * different kinds of thing. `hover` and `selected` are *states* MUI
 * already models (the CSS `:hover` pseudo-class and the `selected`
 * prop), and the house rule is to reuse MUI's own machinery rather
 * than invent a prop for behaviour it already expresses
 * (`.cursor/rules/10-mui-usage.mdc`). So they are styled here but not
 * repeated in the API. What is left on the axis is the item's tone,
 * and that is what this union carries:
 *
 *   - `primary`   — the default. Body-strength label
 *                   (`text/default/b1`).
 *   - `secondary` — de-emphasised label (`text/default/b2`), for a row
 *                   that reads as supporting rather than actionable.
 *   - `action`    — accent label (`text/primary/3`), for the row that
 *                   creates something: "New folder", "Invite member".
 *                   One per menu, the way `Button variant="primary"` is
 *                   one per section.
 *   - `error`     — destructive label (`text/error/4`), for the row that
 *                   ends or removes something: "Sign out", "Delete".
 *                   From the account flyout in the navigation sheet
 *                   (node 4564:6199), which is a later component than
 *                   the item set and adds the tone that set lacked.
 */
type MenuItemVariant = 'primary' | 'secondary' | 'action' | 'error';
/**
 * The one prop this wrapper adds to MUI's `MenuItem`.
 *
 * Additive, not a remap: MUI has no `variant` on `MenuItem`. It does
 * have one on `Menu`, where it means something else entirely — MUI's
 * `variant` selects focus behaviour, this one selects a label tone:
 *
 *   <Menu variant="menu">                MUI's focus behaviour
 *     <MenuItem variant="action" />      the Neoflo tone
 *   </Menu>
 */
interface MenuItemOwnProps {
    /** Tone of the item. @default 'primary' */
    variant?: MenuItemVariant;
}
/**
 * Props for the Neoflo `MenuItem` — MUI's `MenuItemProps` plus
 * `variant`, with the same two type parameters MUI declares, so the
 * root element stays polymorphic.
 *
 * Nothing is omitted. `selected`, `disabled`, `dense`, `divider`,
 * `disableGutters`, `autoFocus`, `onClick`, `component`, `sx`, and the
 * inherited `ButtonBase` props all apply.
 *
 * The type parameter is what keeps `component` honest. A plain
 * `forwardRef` wrapper would fix the root at `li` and silently drop the
 * element's own props — `<MenuItem component="a" href="…">` would stop
 * type-checking even though it still worked at runtime. Threading
 * `RootComponent` through, and typing the component itself as
 * `ExtendButtonBase` the way MUI does, keeps both the `component` route
 * and `ButtonBase`'s bare-`href` shorthand:
 *
 *   const link: MenuItemProps<'a'> = { href: '/tokens', variant: 'action' };
 */
type MenuItemProps<RootComponent extends React.ElementType = 'li', AdditionalProps = object> = MenuItemProps$1<RootComponent, AdditionalProps & MenuItemOwnProps>;
/**
 * MUI's `MenuItemTypeMap` with `variant` folded into its props, for
 * typing the component as `ExtendButtonBase<MenuItemTypeMap>` — the
 * same declaration shape MUI gives its own `MenuItem`.
 *
 * `AdditionalProps` defaults to `object` rather than MUI's `{}`, which
 * this repo's lint config rejects. Equivalent for every use here: both
 * contribute no members to the intersection.
 */
type MenuItemTypeMap<AdditionalProps = object, RootComponent extends React.ElementType = 'li'> = MenuItemTypeMap$1<AdditionalProps & MenuItemOwnProps, RootComponent>;

declare const MenuItem: ExtendButtonBase<MenuItemTypeMap>;

/**
 * Props for the Neoflo `Tooltip`.
 *
 * MUI's `TooltipProps` with one changed default and nothing removed.
 * The Figma component set (node 3223:54057) has a single axis —
 * `tipPosition`, six values — and that axis is MUI's `placement`, so
 * there is no Neoflo vocabulary to put in front of MUI's API. `title`,
 * `placement`, `open` / `onOpen` / `onClose`, every `enter*` / `leave*`
 * delay, `followCursor`, `describeChild`, `disableFocusListener` /
 * `disableHoverListener` / `disableTouchListener` /
 * `disableInteractive`, and `slots` / `slotProps` all behave exactly as
 * documented for MUI `Tooltip`.
 *
 * Two behaviours differ from a bare MUI `Tooltip`, both because of how
 * MUI's own component is built rather than by choice:
 *
 *   - `arrow` defaults to `true`. Every variant on the sheet draws the
 *     tip, so it is part of the design rather than an opt-in.
 *   - `className` and `sx` land on the **popper**, not on the trigger.
 *     MUI forwards a `Tooltip`'s `className` to `children`, and the
 *     bubble is portalled out of the trigger's subtree, so the popper
 *     is the only seam a wrapper can style through — this is MUI's own
 *     documented recipe. Style the trigger directly instead; it is your
 *     own element.
 *
 * Note that MUI types `title` as required and treats an empty string,
 * `null`, `undefined`, or `false` as "render the child, show nothing" —
 * that is how you disable a tooltip conditionally.
 */
interface TooltipProps extends TooltipProps$1 {
    /**
     * If `true`, draws the tip pointing at the trigger.
     *
     * Defaults to `true` here, against MUI's `false`: all six variants on
     * the sheet have a tip. Pass `false` for a plain bubble.
     *
     * @default true
     */
    arrow?: boolean;
}

/**
 * Branded tooltip. Wraps MUI `Tooltip` with the bubble from the Product
 * Design System Figma (node 3223:54057): an inverse `card 6` surface,
 * 8px corners, 8x12 padding, a 300px text column, and the 12px tip.
 *
 * Everything else is MUI's. Positioning is Popper's, including the flip
 * and shift that move a tooltip back on screen near an edge; the six
 * `tipPosition` variants on the sheet are `placement="top"` /
 * `"bottom"` with Popper's own arrow offset, and MUI's other six
 * placements (`top-start`, `left`, and so on) keep working even though
 * the sheet does not draw them. Hover, focus, and long-press triggers,
 * the `enterDelay` / `leaveDelay` timing, the hysteresis that skips the
 * delay between neighbouring tooltips, `followCursor`, the Grow
 * transition, and the `aria-label` / `aria-describedby` wiring are all
 * untouched.
 *
 * The surface is one of the design system's inverse layers, so it
 * flips with the colour scheme rather than staying dark: a near-black
 * bubble with near-white text on a light page, and the reverse on a
 * dark one. `Slider`'s value bubble uses the same construction one rung
 * up (`card 4`).
 *
 * Overriding the bubble needs a descendant selector, because `sx` on
 * this component lands on the popper:
 *
 *   <Tooltip
 *     title="Longer copy"
 *     sx={{ [`& .${tooltipClasses.tooltip}`]: { maxWidth: 200 } }}
 *   >
 *
 * @example Default
 * <Tooltip title="Archive this thread">
 *   <IconButton aria-label="Archive"><ArchiveIcon /></IconButton>
 * </Tooltip>
 *
 * @example Placed above, as a description
 * <Tooltip title="We only use this to sign you in." placement="top" describeChild>
 *   <Button>Email address</Button>
 * </Tooltip>
 *
 * @see Related: IconButton, Menu, Slider
 */
declare const Tooltip: _emotion_styled.StyledComponent<TooltipProps & _mui_system.MUIStyledCommonProps<_mui_material.Theme>, {}, {}>;

/**
 * Props for the Neoflo `Skeleton`.
 *
 * Identical to MUI's `SkeletonProps` — nothing is remapped, removed, or
 * added. There is no Neoflo vocabulary to put in front of MUI's here:
 * `variant` already names shapes (`text` / `rectangular` / `rounded` /
 * `circular`) rather than Material jargon, and `animation` names a
 * behaviour. Renaming either would be reinvention, which
 * `.cursor/rules/10-mui-usage.mdc` rules out. The wrapper exists to
 * carry the reduced-motion behaviour and the branded export, not to
 * change the API.
 *
 * The type parameters exist for the same reason they do on `MenuItem`:
 * MUI declares `Skeleton` as an `OverridableComponent`, so its root is
 * swappable and the element's own props are type-checked against it. A
 * plain `forwardRef` wrapper would pin the root at `span` and silently
 * drop those props, so `<Skeleton component="div" />` would keep
 * working at runtime while failing to compile.
 *
 * `AdditionalProps` defaults to `object` rather than MUI's `{}`, which
 * the `@typescript-eslint/no-empty-object-type` rule rejects. The two
 * are equivalent as an intersection operand.
 *
 * @example Typing a wrapper of your own
 * interface RowSkeletonProps extends SkeletonProps {
 *   rows?: number;
 * }
 */
type SkeletonProps<RootComponent extends React.ElementType = 'span', AdditionalProps = object> = SkeletonProps$1<RootComponent, AdditionalProps>;
/**
 * MUI's own type map for `Skeleton`, re-exported so the component can be
 * declared with the same `OverridableComponent<…>` shape MUI uses and
 * keep its polymorphic root.
 */
type SkeletonTypeMap<AdditionalProps = object, RootComponent extends React.ElementType = 'span'> = SkeletonTypeMap$1<AdditionalProps, RootComponent>;
/**
 * Shape of the placeholder.
 *
 * Derived from MUI's own union rather than redeclared, so it cannot
 * drift from it and so module augmentation of
 * `SkeletonPropsVariantOverrides` still applies. Exported for consumers
 * typing their own loading-state components.
 */
type SkeletonVariant = NonNullable<SkeletonProps$1['variant']>;
/**
 * Animation of the placeholder — `'pulse'`, `'wave'`, or `false` for a
 * static block. Derived from MUI's union, as `SkeletonVariant` is.
 */
type SkeletonAnimation = NonNullable<SkeletonProps$1['animation']>;

/**
 * Cast to MUI's own declaration shape rather than left as the styled
 * component's inferred type. `styled()` collapses an
 * `OverridableComponent` down to its default-root props, and measurably
 * drops `component` altogether: without this cast, even `<Skeleton
 * component="div" />` fails with "Property 'component' does not exist",
 * while still rendering a `div` at runtime. Restating the type map
 * keeps the root swappable *and* type-checks the element's own props
 * (`<Skeleton component="li" value={1} />`) — the same fix `MenuItem`
 * uses with `ExtendButtonBase`.
 */
declare const Skeleton: OverridableComponent<SkeletonTypeMap>;

/**
 * Colour role shared by both progress indicators.
 *
 * MUI's own union with one rename — `information` for its `info` — plus
 * `inherit`, which is kept verbatim because it is the mechanism MUI
 * itself uses to put a spinner inside a filled control: MUI `Button`'s
 * default `loadingIndicator` is `<CircularProgress color="inherit"
 * size={16} />`, so the arc picks up the button's label colour instead
 * of the brand blue. Dropping it would break that composition.
 *
 * `inherit` is the one role with no token behind it. The six named
 * roles paint from `icon.<role>.accent`; `inherit` deliberately keeps
 * MUI's `currentColor` behaviour, including the 30%-opacity track a
 * `LinearProgress` draws for it.
 */
type ProgressColor = 'primary' | 'secondary' | 'success' | 'error' | 'warning' | 'information' | 'inherit';
/**
 * Props for `CircularProgress`.
 *
 * MUI's props with `color` re-typed to the Neoflo roles. Nothing else
 * is renamed, removed, or re-defaulted:
 *
 *   - `variant` — `'indeterminate'` (default) or `'determinate'`. This
 *     is not the emphasis axis `variant` names on `Button` / `Tag`:
 *     MUI uses the word here for *whether a value is known*, which is
 *     behaviour rather than styling, so it stays as MUI wrote it and
 *     the colour role sits on `color`.
 *   - `value`, `min`, `max` — the determinate value and its scale.
 *     `min` / `max` are MUI 9 additions and default to `0` / `100`.
 *   - `size` — a raw dimension in px (or any CSS length as a string),
 *     default `40`. Kept numeric rather than folded into the house
 *     `sm` / `md` / `lg` ladder: MUI never names sizes here, so there
 *     is no Material word to rename, and the useful values are set by
 *     whatever the spinner sits inside — 16px in a `Button`, 20px in a
 *     dense table row.
 *   - `thickness` — stroke width in the 44-unit viewBox, default
 *     `3.6`, so it scales with `size` rather than staying a fixed
 *     px count.
 *   - `enableTrackSlot` — mounts the unfilled ring behind the arc.
 *     MUI 9 addition, still `false` by default here; the wrapper only
 *     recolours it.
 *   - `disableShrink` — stops the indeterminate arc from breathing,
 *     leaving a constant-length arc that only rotates.
 *   - `classes`, `sx`, `className`, `style`, and every `span`
 *     attribute.
 */
interface CircularProgressProps extends Omit<CircularProgressProps$1, 'color'> {
    /**
     * Colour role.
     *
     * @default 'primary'
     */
    color?: ProgressColor;
}
/**
 * Props for `LinearProgress`.
 *
 * MUI's props with `color` re-typed to the Neoflo roles. Nothing else
 * is renamed, removed, or re-defaulted:
 *
 *   - `variant` — `'indeterminate'` (default), `'determinate'`,
 *     `'buffer'`, or `'query'`. As on `CircularProgress` this names
 *     behaviour, not emphasis.
 *   - `value`, `min`, `max` — the determinate value and its scale.
 *   - `valueBuffer` — the second, further-ahead value the `buffer`
 *     variant draws behind the main bar.
 *   - `classes`, `sx`, `className`, `style`, and every `span`
 *     attribute.
 *
 * There is no `size` prop, by MUI's design and left that way: the bar
 * is 4px tall and as wide as its container, so height comes from `sx`
 * and width from the layout around it.
 */
interface LinearProgressProps extends Omit<LinearProgressProps$1, 'color'> {
    /**
     * Colour role.
     *
     * @default 'primary'
     */
    color?: ProgressColor;
}

/**
 * Circular progress indicator. Wraps MUI `CircularProgress` for the
 * spinner case — a wait with no useful percentage — and for a
 * determinate ring when there is one.
 *
 * Reach for `LinearProgress` instead when the wait belongs to a
 * *region* rather than a control: a bar spanning the top of a panel
 * reads as "this panel is loading", where a spinner in the middle of it
 * reads as "something is happening somewhere".
 *
 * ## No Figma source
 *
 * The Product Design System file has no progress, spinner, or loader
 * component, so nothing here was transcribed from a sheet. The colours
 * are composed from existing semantic tokens and the geometry is MUI's.
 *
 * @example A wait with no percentage
 * <CircularProgress />
 *
 * @example A known percentage
 * <CircularProgress variant="determinate" value={72} enableTrackSlot />
 *
 * @example Inside a control, taking the control's colour
 * <CircularProgress color="inherit" size={16} />
 *
 * @see Related: LinearProgress, Skeleton, Button
 */
declare const CircularProgress: React.ForwardRefExoticComponent<Omit<CircularProgressProps, "ref"> & React.RefAttributes<HTMLSpanElement>>;

/**
 * Linear progress indicator. Wraps MUI `LinearProgress` — a 4px bar,
 * full width of its container, for a wait that belongs to a region: the
 * top of a panel, the head of a table, under a file being uploaded.
 *
 * Reach for `CircularProgress` when the wait belongs to a single
 * control, and for `Skeleton` when the shape of the content that is
 * coming is already known.
 *
 * ## No Figma source
 *
 * The Product Design System file has no progress, spinner, or loader
 * component, so nothing here was transcribed from a sheet. The colours
 * are composed from existing semantic tokens and the geometry is MUI's.
 *
 * @example A wait with no percentage
 * <LinearProgress />
 *
 * @example A known percentage
 * <LinearProgress variant="determinate" value={72} />
 *
 * @example Streaming, with a buffered position behind the real one
 * <LinearProgress variant="buffer" value={48} valueBuffer={64} />
 *
 * @see Related: CircularProgress, Skeleton, Slider
 */
declare const LinearProgress: React.ForwardRefExoticComponent<Omit<LinearProgressProps, "ref"> & React.RefAttributes<HTMLSpanElement>>;

/**
 * Surface props the card locks shut.
 *
 * `Card` extends MUI `Paper`, which exposes four ways to change how the
 * surface is drawn. The Figma component set (node 3648:24947) draws
 * exactly one card — `surface/layers/card-1` behind a 1px
 * `border/layers/card-1`, corners at `Scale/300`, no shadow — across all
 * eight symbols. There is no elevated card, no square card, and no
 * shadowed card in the design.
 *
 * They are removed from the type rather than left to be ignored.
 * `variant`, `elevation`, and `raised` all resolve to a `box-shadow`
 * that the wrapper overwrites with `none`, and `square` resolves to a
 * `border-radius` the wrapper overwrites with 16 — so every one of them
 * would type-check, render no change, and leave the caller looking for
 * the bug in their own code. A compiler error is the better failure.
 *
 * If an elevated card is wanted, it needs a Figma cell first.
 */
type LockedSurfaceProp = 'variant' | 'elevation' | 'raised' | 'square';
/**
 * MUI's `CardTypeMap` with the four locked surface props removed, so the
 * component can keep its polymorphic root while refusing the props that
 * would silently do nothing.
 */
interface CardTypeMap<AdditionalProps = object, RootComponent extends React.ElementType = 'div'> {
    props: AdditionalProps & Omit<CardTypeMap$1<object, RootComponent>['props'], LockedSurfaceProp>;
    defaultComponent: RootComponent;
}
/**
 * Props for the Neoflo `Card` — the shell. MUI's `CardProps` minus
 * `variant` / `elevation` / `raised` / `square` (see
 * `LockedSurfaceProp`), and nothing added.
 *
 * The type parameters exist for the same reason they do on `Divider` and
 * `Skeleton`: MUI declares `Card` as an `OverridableComponent`, so its
 * root is swappable and the element's own props are type-checked against
 * it. That matters here more than on most components — a card is very
 * often an `<article>` or a `<section>` rather than a bare `<div>`, and
 * a plain `forwardRef` wrapper would pin the root and drop the swapped
 * element's props while still rendering it at runtime.
 *
 * `AdditionalProps` defaults to `object` rather than MUI's `{}`, which
 * the `@typescript-eslint/no-empty-object-type` rule rejects. The two
 * are equivalent as an intersection operand.
 *
 * @example Typing a wrapper of your own
 * interface MetricCardProps extends CardProps {
 *   metric: string;
 * }
 */
type CardProps<RootComponent extends React.ElementType = 'div', AdditionalProps = object> = OverrideProps<CardTypeMap<AdditionalProps, RootComponent>, RootComponent> & {
    component?: React.ElementType;
};
/**
 * MUI's type map for `CardHeader`, re-exported so the wrapper keeps its
 * polymorphic root (`component="header"`).
 *
 * MUI's own declaration carries two further generics for the title and
 * subheader Typography components. They are dropped here: this wrapper
 * styles the two lines through their classes rather than through
 * `slotProps`, so the generics would only ever type a slot override the
 * design does not ask for.
 */
type CardHeaderTypeMap<AdditionalProps = object, RootComponent extends React.ElementType = 'div'> = CardHeaderTypeMap$1<AdditionalProps, RootComponent>;
/**
 * Props for the Neoflo `CardHeader` — the title-and-description block.
 *
 * Identical to MUI's: `title`, `subheader`, `avatar`, `action`,
 * `disableTypography`, plus the usual `component` / `sx` / `classes` /
 * `slots` / `slotProps`. Nothing is remapped. The wrapper carries the
 * type ramp and the two text colours, not a new API.
 *
 * Figma's `text` header (node 3653:30103) is exactly `title` +
 * `subheader`, which is why this maps one-to-one. Its `info` header
 * (node 3653:30106) does not — the badge there sits directly beside the
 * metric rather than pushed to the far edge, so that layout is a
 * composition inside `CardContent`, not this component with an
 * `action`. See `CardHeader.tsx`.
 */
type CardHeaderProps<RootComponent extends React.ElementType = 'div', AdditionalProps = object> = OverrideProps<CardHeaderTypeMap<AdditionalProps, RootComponent>, RootComponent> & {
    component?: React.ElementType;
};
/**
 * MUI's type map for `CardContent`, re-exported so the wrapper keeps its
 * polymorphic root.
 */
type CardContentTypeMap<AdditionalProps = object, RootComponent extends React.ElementType = 'div'> = CardContentTypeMap$1<AdditionalProps, RootComponent>;
/**
 * Props for the Neoflo `CardContent` — a padded region for body content.
 *
 * Identical to MUI's. The wrapper changes two numbers and no props: the
 * padding comes off `Scale/300` on all four sides, and Material's
 * 24px-when-last bottom padding is dropped.
 */
type CardContentProps<RootComponent extends React.ElementType = 'div', AdditionalProps = object> = OverrideProps<CardContentTypeMap<AdditionalProps, RootComponent>, RootComponent> & {
    component?: React.ElementType;
};
/**
 * Props for the Neoflo `CardActions` — the trailing row of buttons.
 *
 * Identical to MUI's `CardActionsProps`, which is not polymorphic: MUI
 * declares this one as a plain `div` with no `component` prop, so there
 * is no type map to restate. `disableSpacing` still turns off the 8px
 * gap between children.
 */
type CardActionsProps = CardActionsProps$1;

/**
 * Cast to an `OverridableComponent` rather than left as the styled
 * component's inferred type. `styled()` collapses the generic down to
 * its default-root props and drops `component` altogether: without this
 * cast `<Card component="article" />` fails to compile while still
 * rendering an `article` at runtime. Restating the type map keeps the
 * root swappable *and* type-checks the element's own props — the same
 * fix `Divider`, `Skeleton`, and `MenuItem` use.
 */
declare const Card: OverridableComponent<CardTypeMap>;

/**
 * Cast for the same reason as `Card` — see the note there. Keeps
 * `component="header"` type-checked instead of silently dropped.
 */
declare const CardHeader: OverridableComponent<CardHeaderTypeMap>;

/**
 * Cast for the same reason as `Card` — see the note there.
 */
declare const CardContent: OverridableComponent<CardContentTypeMap>;

/**
 * The trailing row of actions in a card. Wraps MUI `CardActions`.
 *
 * Present in all four of Figma's `text` cells (nodes 3653:30108,
 * 3653:30107, 3653:30105 and the `display` cell), always as the same
 * shape: two buttons at 32px, pushed to the trailing edge, 8px apart.
 * None of the `info` cells has one.
 *
 * ## What this wrapper adds
 *
 * Two properties, no props.
 *
 *   - **alignment.** Figma wraps the row in a column set to `items-end`,
 *     which puts the buttons at the trailing edge. MUI leaves
 *     `justify-content` at its initial `flex-start`, so an unstyled
 *     `CardActions` sits at the leading edge — the mirror image of the
 *     design. Set to `flex-end` here.
 *   - **padding.** MUI's is 8 on all sides, a Material number chosen to
 *     let a `text` button's own padding reach the card edge. Figma's
 *     action row lives in the same 16px box as the header, so this uses
 *     16 with the top dropped when it follows another padded region —
 *     which puts exactly 16 between the description and the buttons. See
 *     `cardRegions.ts`.
 *
 * MUI's 8px gap between children is kept as it is: it comes from
 * `& > :not(style) ~ :not(style) { margin-left: 8 }`, and 8 is what
 * Figma specifies (`Scale/200`). `disableSpacing` still turns it off.
 *
 * ## A note on the leading edge
 *
 * `flex-end` is right for the two-button row the design draws, and wrong
 * the moment a card needs one action on each side — a "Learn more" link
 * left, a "Dismiss" right. Figma does not draw that card, so no prop is
 * invented for it. Reach for `sx={{ justifyContent: 'space-between' }}`,
 * or put a `Box sx={{ flex: 1 }}` between the two children.
 *
 * @example The Figma row: secondary then primary, trailing edge
 * <CardActions>
 *   <Button appearance="outline" variant="secondary">Share</Button>
 *   <Button>Learn more</Button>
 * </CardActions>
 *
 * @example One action per edge, which the design does not cover
 * <CardActions sx={{ justifyContent: 'space-between' }}>
 *   <Button appearance="text">Learn more</Button>
 *   <Button variant="secondary">Dismiss</Button>
 * </CardActions>
 *
 * @see Related: Card, CardHeader, CardContent, Button
 */
declare const CardActions: _emotion_styled.StyledComponent<_mui_material.CardActionsProps & _mui_system.MUIStyledCommonProps<_mui_material.Theme>, {}, {}>;

/**
 * A modal panel that interrupts the page to ask for a decision. Wraps MUI
 * `Dialog` and supplies the shell Figma draws (node 3500:30638) —
 * `surface/layers/card-1` behind a 1px `border/layers/card-1`, corners at
 * 16px, no shadow — then leaves what goes inside to `DialogTitle`,
 * `DialogContent`, and `DialogActions`.
 *
 * Everything MUI `Dialog` does survives, including the parts this wrapper
 * does not mention: `open` / `onClose`, `fullScreen`, `fullWidth`,
 * `maxWidth`, `scroll`, `role="alertdialog"`, `disableEscapeKeyDown`, the
 * `transition` slot, and the whole `slots` / `slotProps` tree.
 *
 * ## The panel is Card's shell, to the token
 *
 * All three values — fill, border, radius — are the ones node 3648:24947
 * draws on a card, so this reads the same tokens `Card.tsx` does. Worth
 * stating because it means a dialog and a card sitting on the same page
 * cannot drift apart, and because it makes the *absence* below deliberate
 * rather than an oversight.
 *
 * ## What this wrapper changes
 *
 * Three of MUI's values, no props:
 *
 *   - **the surface.** MUI paints the paper from
 *     `palette.background.paper` (`grey/25` light, `grey/1050` dark). The
 *     design's panel is `surface.layers.card1` — `grey/75` and
 *     `grey/1000`. Left alone a dialog would sit a rung off every card in
 *     the system.
 *   - **the border.** MUI's paper has none. Figma strokes the panel at
 *     1px in `border/layers/card-1`, the matched edge for that fill in
 *     both schemes — not `palette.divider`, which in dark mode is
 *     `grey/1000`, exactly the colour of the dark panel it would sit on.
 *   - **the shadow.** MUI renders the paper at `elevation={24}`, which is
 *     the heaviest shadow in the scale plus, in dark mode, a lightening
 *     `background-image` overlay. Figma draws neither, so both are
 *     overwritten with `none`.
 *
 * ## Why the panel is flat
 *
 * A dialog usually earns a shadow because it has to read as floating above
 * the page. Here the *backdrop* does that job — it dims everything behind
 * the panel, which separates the two far more strongly than a shadow
 * would, and it is the reason the design can get away with the same flat
 * edge a card uses. Elevation is left at MUI's `24` in the DOM rather than
 * forced to `0`, so a caller who does want the lift can put it back with
 * `slotProps={{ paper: { sx: { boxShadow: 3 } } }}` without fighting a
 * prop that has been locked.
 *
 * The backdrop is MUI's, unchanged — black at 50%, which reads correctly
 * in both colour schemes. `slotProps.backdrop` is the seam if a dialog
 * needs a different scrim.
 *
 * ## Width
 *
 * `maxWidth` / `fullWidth` / `fullScreen` are MUI's, untouched, and the
 * default (`'sm'`, 600px) stands. Set `fullWidth` on any dialog with
 * fields in it so the panel holds one width instead of resizing as the
 * content changes, and drive `fullScreen` from `useMediaQuery` rather than
 * setting it outright.
 *
 * @example A confirmation
 * <Dialog open={open} onClose={handleClose}>
 *   <DialogTitle onClose={handleClose}>Delete workspace?</DialogTitle>
 *   <DialogContent>
 *     <DialogContentText>
 *       Everything in it is removed permanently. This cannot be undone.
 *     </DialogContentText>
 *   </DialogContent>
 *   <DialogActions>
 *     <Button appearance="text" variant="secondary" size="sm" onClick={handleClose}>Cancel</Button>
 *     <Button size="sm" variant="error" onClick={handleDelete}>Delete</Button>
 *   </DialogActions>
 * </Dialog>
 *
 * @example A form, at the width its fields need
 * <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
 *   <DialogTitle subtitle="They will get an email invitation." onClose={handleClose}>
 *     Invite a teammate
 *   </DialogTitle>
 *   <DialogContent>
 *     <TextField label="Email" fullWidth />
 *   </DialogContent>
 *   <DialogActions>
 *     <Button size="sm" onClick={handleSend}>Send invite</Button>
 *   </DialogActions>
 * </Dialog>
 *
 * @example Full screen on small viewports
 * const fullScreen = useMediaQuery(theme.breakpoints.down('sm'));
 *
 * <Dialog open={open} onClose={handleClose} fullScreen={fullScreen}>…</Dialog>
 *
 * @see Related: DialogTitle, DialogContent, DialogContentText, DialogActions, Card, Button
 */
declare const Dialog: _emotion_styled.StyledComponent<_mui_material.DialogProps & _mui_system.MUIStyledCommonProps<_mui_material.Theme>, {}, {}>;

/**
 * Props for the Neoflo `Dialog` — the modal panel.
 *
 * Identical to MUI's `DialogProps`, with nothing added and nothing
 * removed. The wrapper changes three values on the paper — fill, border,
 * shadow — and no part of the API, so `open`, `onClose`, `maxWidth`,
 * `fullWidth`, `fullScreen`, `scroll`, `role`, and the `slots` /
 * `slotProps` tree all behave exactly as documented by MUI.
 *
 * Unlike `Card`, nothing is locked shut here. The paper's `elevation` is
 * reachable through `slotProps.paper` and is left working on purpose —
 * see the note on shadows in `Dialog.tsx`.
 */
type DialogProps = DialogProps$1;
/**
 * Typography props the dialog title locks shut.
 *
 * `component` and `variant` would both type-check and then break the
 * structure the title composes: the root has to stay a `div` because it
 * contains an `h2`, a `p` and a button, and the type ramp is applied to
 * those children rather than to the root, so a `variant` on the root
 * would style nothing. `ref` goes with them because this wrapper is a
 * `forwardRef` and supplies its own.
 */
type LockedTitleProp = 'component' | 'variant' | 'ref';
/**
 * Props for the Neoflo `DialogTitle` — the heading block.
 *
 * MUI's `DialogTitleProps` minus the three locked props (see
 * `LockedTitleProp`), plus the three content slots Figma's `modal-title`
 * set draws in every cell and MUI's single `Typography` has no room for.
 *
 * `children` stays the title, as in MUI. Everything else Typography
 * accepts — `sx`, `className`, `classes`, `align`, `noWrap` — still works.
 */
interface DialogTitleProps extends Omit<DialogTitleProps$1, LockedTitleProp> {
    /**
     * The second line, under the title. Figma's `2-line` cell (node
     * 3500:30050); omit it for the `1-line` cell.
     *
     * Named for the layer Figma names rather than `CardHeader`'s
     * `subheader` — a dialog title is not a header, and MUI itself has no
     * one convention here (`CardHeader` says `subheader`, `ListItemText`
     * says `secondary`).
     */
    subtitle?: React.ReactNode;
    /**
     * A glyph, shown in a 44px primary badge above the title. Figma's
     * `icon` cell (node 3500:30048). Pass the icon itself, not a button —
     * the badge around it is drawn by the title, and it is decoration
     * rather than a control. See `IconBadge` in `DialogTitle.tsx`.
     */
    icon?: React.ReactNode;
    /**
     * Renders the close button at the trailing edge and fires when it is
     * clicked. Omit it and no button renders — the same way `Alert`
     * decides whether to show its own close affordance.
     *
     * Usually the same handler `Dialog`'s `onClose` gets. That one is
     * called with a `reason` as its second argument, and this one is not,
     * so a handler written for `Dialog` can be passed straight in.
     */
    onClose?: React.MouseEventHandler<HTMLButtonElement>;
    /**
     * Props forwarded to the close button, for the cases its defaults do
     * not cover — a translated label, or a `tabIndex`. It is an
     * `IconButton`, so it takes the full house API.
     *
     * `onClick` is not overridable: it is `onClose`.
     */
    slotProps?: {
        closeButton?: Partial<Omit<IconButtonProps, 'onClick'>>;
    };
}
/**
 * Props for the Neoflo `DialogContent` — the body region.
 *
 * Identical to MUI's. The wrapper changes the block padding, puts back
 * the top padding MUI drops after a title, and recolours `dividers`; it
 * adds no props. `dividers` still works.
 */
type DialogContentProps = DialogContentProps$1;
/**
 * Props for the Neoflo `DialogContentText` — a paragraph of body copy.
 *
 * Identical to MUI's. The wrapper carries the type ramp and the colour,
 * not a new API.
 */
type DialogContentTextProps = DialogContentTextProps$1;
/**
 * Props for the Neoflo `DialogActions` — the footer row.
 *
 * Identical to MUI's `DialogActionsProps`, which is not polymorphic: MUI
 * declares it as a plain `div` with no `component` prop. `disableSpacing`
 * still turns off the gap between children.
 */
type DialogActionsProps = DialogActionsProps$1;

/**
 * The heading at the top of a dialog. Wraps MUI `DialogTitle` and maps
 * one-to-one onto Figma's three `modal-title` cells (node 3500:30051):
 * `1-line` is a title on its own, `2-line` adds `subtitle`, and `icon`
 * adds a badge above both. Every cell carries the close button, which
 * `onClose` renders.
 *
 * ## What this wrapper adds
 *
 * The three content slots and the type ramp. MUI's `DialogTitle` is a
 * single `Typography` — `variant="h6"` on an `h2`, padded `16px 24px` —
 * with no room in it for a second line, a badge, or a close button. All
 * three are things Figma draws in every cell, and MUI's own answer is to
 * compose them inside the title by hand (its customization demo puts an
 * absolutely positioned `IconButton` there). This does that composition
 * once, so a dialog does not have to rebuild it:
 *
 *   - **`children`** is the title, as in MUI. `Sans/H5/Medium` — 20/28 at
 *     weight 500 — in `text.default.heading`. MUI's `h6` resolves to 16px
 *     here, a rung short of the design.
 *   - **`subtitle`** is the 13px line under it, in `text/default/b1`.
 *     Named for the layer Figma names, rather than `CardHeader`'s
 *     `subheader`: a dialog title is not a header, and MUI has no single
 *     convention to follow here anyway (`CardHeader` says `subheader`,
 *     `ListItemText` says `secondary`).
 *   - **`icon`** is the glyph inside the 44px primary badge. See
 *     `IconBadge` for why it is not a button.
 *   - **`onClose`** renders the 32px close button at the trailing edge,
 *     which is `IconButton` at `secondary` / `contained` / `sm` — the
 *     house component, with one correction to its resting fill so the box
 *     reads on this panel in dark mode as well as light (see
 *     `closeFill`). Omit it and no button renders, exactly as `Alert`
 *     behaves.
 *
 * ## The root is a `div`
 *
 * MUI renders `DialogTitle` as an `h2` and points the dialog's
 * `aria-labelledby` at it. A subtitle is a `<p>`, and a `<p>` inside an
 * `<h2>` is invalid markup that browsers will unnest, so the root becomes
 * a `div` and the `h2` moves inside it. MUI's own id wiring is untouched —
 * it is applied before the overriding `component`, so the dialog is still
 * labelled by this element.
 *
 * `component` and `variant` are removed from the type for that reason:
 * both would silently break the structure this composes, and a compiler
 * error is the better failure. `sx`, `className`, `classes` and every
 * other Typography prop still work.
 *
 * @example The `1-line` cell
 * <DialogTitle onClose={handleClose}>Delete workspace?</DialogTitle>
 *
 * @example The `2-line` cell
 * <DialogTitle subtitle="They will get an email invitation." onClose={handleClose}>
 *   Invite a teammate
 * </DialogTitle>
 *
 * @example The `icon` cell
 * <DialogTitle
 *   icon={<WarningIcon />}
 *   subtitle="This removes every project in the workspace."
 *   onClose={handleClose}
 * >
 *   Delete workspace?
 * </DialogTitle>
 *
 * @example No close button — a decision that has to be made
 * <DialogTitle subtitle="Accept the terms to continue.">Terms updated</DialogTitle>
 *
 * @see Related: Dialog, DialogContent, DialogActions, IconButton
 */
declare const DialogTitle: React.ForwardRefExoticComponent<DialogTitleProps & React.RefAttributes<HTMLDivElement>>;

/**
 * The body of a dialog — the region between the title and the actions.
 * Wraps MUI `DialogContent`.
 *
 * Figma's content region (node 3500:30637) is a bare padded box: 24px
 * inline, 16px block, no border, no fill of its own. What goes in it is
 * the `modal-items` set beside the modal — a dropdown, a text field, a
 * tag row, an alert, an upload area — which is to say, existing
 * components. So this region carries padding and nothing else, and the
 * cells of that set are composition rather than props here.
 *
 * ## What this wrapper adds
 *
 * Two numbers and one colour, no props:
 *
 *   - **the padding.** MUI's is `20px 24px`; Figma's block axis is
 *     `Scale/300`. The inline axis already agrees.
 *   - **the padding above, after a title.** MUI zeroes it — its own
 *     `DialogTitle` closes with 16px, so 16 + 20 would be too much of a
 *     gap. Figma closes the title with `Scale/200` (8px) instead and keeps
 *     the content's own 16, which puts 24px between a subtitle and the
 *     first field under it. So the rule is put back rather than inherited.
 *   - **the `dividers` rules.** MUI draws them in `palette.divider`,
 *     which in dark mode is `grey/1000` — the exact colour of the dark
 *     panel they would be drawn on, so they do not render at all. They
 *     use `border/layers/card-1` here, the matched edge for that fill in
 *     both schemes and the same token the panel's own hairline and the
 *     footer's rule use. This is the third component to need that
 *     correction, after `Card` and `Divider`.
 *
 * `dividers` itself is left alone as a capability. Figma does not draw a
 * dialog with a rule above its content — the only rule in the set is the
 * footer's — but a long scrolling body is exactly what the prop is for,
 * and a wrong colour was a better thing to fix than a working prop was to
 * remove.
 *
 * @example A body with text in it
 * <DialogContent>
 *   <DialogContentText>
 *     Everything in this workspace is removed permanently.
 *   </DialogContentText>
 * </DialogContent>
 *
 * @example A body with fields in it
 * <DialogContent>
 *   <Stack spacing={3}>
 *     <TextField label="Name" fullWidth />
 *     <TextField label="Email" fullWidth />
 *   </Stack>
 * </DialogContent>
 *
 * @example A long body that scrolls between two rules
 * <DialogContent dividers>{rows}</DialogContent>
 *
 * @see Related: Dialog, DialogTitle, DialogContentText, DialogActions
 */
declare const DialogContent: _emotion_styled.StyledComponent<_mui_material.DialogContentProps & _mui_system.MUIStyledCommonProps<_mui_material.Theme>, {}, {}>;

/**
 * A paragraph of body copy inside `DialogContent`. Wraps MUI
 * `DialogContentText`.
 *
 * Use it for the sentence or two that explains what a dialog is asking —
 * the "Everything in it is removed permanently" under a "Delete
 * workspace?" title. Anything that is not prose (fields, a list, a table)
 * goes straight into `DialogContent` without this.
 *
 * ## What this wrapper adds
 *
 * The type ramp and the colour, no props. MUI renders a `<p>` at
 * `variant="body1"` in `palette.text.secondary`, and neither is the
 * design's: `body1` is 16px against Figma's 13, and the descriptive copy
 * in the modal set is `text/default/b1` — `grey/800` light, `grey/300`
 * dark — a rung darker than `text.secondary` in light mode and four rungs
 * off in dark.
 *
 * Figma has no cell for this text: the `modal-items` set covers fields and
 * tags and an alert, not prose. But both places the set *does* set a
 * sentence — the title's subtitle and the footer's description — use
 * `Sans/B1/Regular`, so that is the rung a dialog's own body copy takes
 * rather than a new one.
 *
 * The colour is written at doubled specificity because MUI applies its own
 * through Typography's `color` prop, which lands in a different class at
 * the same weight; which one wins would otherwise come down to the order
 * Emotion inserts the two.
 *
 * @example Under a title
 * <DialogContent>
 *   <DialogContentText>
 *     Everything in this workspace is removed permanently. This cannot be undone.
 *   </DialogContentText>
 * </DialogContent>
 *
 * @see Related: Dialog, DialogTitle, DialogContent, Typography
 */
declare const DialogContentText: _emotion_styled.StyledComponent<_mui_material.DialogContentTextOwnProps & _mui_material_OverridableComponent.CommonProps & Omit<React.DetailedHTMLProps<React.HTMLAttributes<HTMLSpanElement>, HTMLSpanElement>, "className" | "style" | "classes" | "align" | "children" | "color" | "gutterBottom" | "noWrap" | "sx" | "variant" | "variantMapping"> & _mui_system.MUIStyledCommonProps<_mui_material.Theme>, {}, {}>;

/**
 * The footer of a dialog — the row that closes it. Wraps MUI
 * `DialogActions`.
 *
 * ## What this wrapper adds
 *
 * Three properties, no props:
 *
 *   - **the rule above it.** Figma is the only place in the modal set
 *     that draws a border: 1px across the top of the footer, in
 *     `border/layers/card-1` (nodes 3500:30052, 3500:30053, 3500:30054).
 *     MUI has none. It separates the footer from a body that may have
 *     scrolled under it, which is why the design puts it here and nowhere
 *     else.
 *   - **the padding.** MUI's is 8 on all four sides, a Material number
 *     chosen so a `text` button's own padding can reach the dialog edge.
 *     Figma's footer sits in the same 24px gutter as the title and the
 *     content, with `Scale/300` on the block axis.
 *   - **the gap.** 4px rather than MUI's 8 — see `DIALOG_ACTIONS_GAP_PX`
 *     for why the design halves it here. Written against MUI's own
 *     `spacing` class so `disableSpacing` still turns it off.
 *
 * `justifyContent` is left at MUI's `flex-end`, which is where Figma puts
 * the buttons.
 *
 * ## The leading description is a composition
 *
 * Two of Figma's three footer cells put text at the leading edge — one
 * line in `1-line` and `icon-button`, two in `2-line` — with the actions
 * pushed to the far side. That is not a prop here. MUI's `DialogActions`
 * is a flex row and has no slot for a label, so the row is built the way
 * MUI builds every other split row: put the text in first and open the
 * space up.
 *
 * Reach for `sx={{ justifyContent: 'space-between' }}`, which is what the
 * examples below do, and group the buttons so the 4px between them
 * survives.
 *
 * @example The `1-line` cell, actions only
 * <DialogActions>
 *   <Button appearance="text" variant="secondary" size="sm" onClick={handleClose}>Cancel</Button>
 *   <Button size="sm" onClick={handleSave}>Save changes</Button>
 * </DialogActions>
 *
 * @example The same cell with its description
 * <DialogActions sx={{ justifyContent: 'space-between' }}>
 *   <Typography variant="body2" color="text.secondary">Last saved 4 minutes ago</Typography>
 *   <Stack direction="row" spacing={0.5}>
 *     <Button appearance="text" variant="secondary" size="sm" onClick={handleClose}>Cancel</Button>
 *     <Button size="sm" onClick={handleSave}>Save changes</Button>
 *   </Stack>
 * </DialogActions>
 *
 * @example The `icon-button` cell
 * <DialogActions sx={{ justifyContent: 'space-between' }}>
 *   <Typography variant="body2" color="text.secondary">Invoice #4021</Typography>
 *   <Stack direction="row" spacing={0.5}>
 *     <IconButton variant="secondary" size="sm" aria-label="Duplicate"><CopySimpleIcon /></IconButton>
 *     <IconButton variant="secondary" size="sm" aria-label="Delete"><TrashSimpleIcon /></IconButton>
 *     <IconButton variant="secondary" size="sm" aria-label="Send"><PaperPlaneTiltIcon /></IconButton>
 *   </Stack>
 * </DialogActions>
 *
 * @see Related: Dialog, DialogTitle, DialogContent, Button, IconButton
 */
declare const DialogActions: _emotion_styled.StyledComponent<_mui_material.DialogActionsProps & _mui_system.MUIStyledCommonProps<_mui_material.Theme>, {}, {}>;

/**
 * Edge the drawer belongs to. MUI's own union, re-exported under the
 * house name so a consumer typing a wrapper of their own does not have
 * to reach into `@mui/material` for it.
 */
type DrawerAnchor = NonNullable<DrawerProps$1['anchor']>;
/**
 * How the drawer relates to the page: floating over it, pushing it
 * aside, or permanently beside it.
 *
 * MUI's union, kept verbatim. `variant` on a Neoflo component usually
 * means a colour role, and here it does not — but these three words
 * describe structure rather than a Material treatment, they are what
 * anyone who has used MUI's Drawer already knows them as, and `Divider`
 * has the same structural `variant` for the same reason. Renaming would
 * cost recognition and buy nothing.
 */
type DrawerVariant = NonNullable<DrawerProps$1['variant']>;
/**
 * Named panel widths. Three shipped numbers rather than an invented
 * ladder — see `DRAWER_WIDTH_PX` in `drawerMetrics.ts` for where each
 * comes from. `size` also takes a raw pixel number, for the two widths
 * that are states rather than rungs: a collapsed rail and a resized
 * sheet.
 */
type DrawerSize = 'sm' | 'md' | 'lg';
/**
 * Props for the Neoflo `Drawer` — a panel anchored to an edge of the
 * viewport.
 *
 * MUI's `DrawerProps` with nothing removed and one prop added. The
 * wrapper changes values (surface, edge, shadow) and supplies the width
 * MUI leaves to every call site; it changes no behaviour, so `anchor`,
 * `variant`, `open` / `onClose`, `transitionDuration`, `hideBackdrop`,
 * `keepMounted` via `slotProps.root`, and the whole `slots` /
 * `slotProps` tree all behave exactly as MUI documents.
 *
 * `elevation` is left reachable rather than locked, for the same reason
 * it is on `Dialog`: the panel is drawn flat, and a caller who wants the
 * lift back can put it on the paper directly. See `Drawer.tsx`.
 */
interface DrawerProps extends DrawerProps$1 {
    /**
     * Width of the panel — a name off the scale, or pixels.
     *
     * It lands in two places: the panel itself, and the space a docked
     * drawer reserves in the layout. That is why the width is a prop
     * rather than something to put on `slotProps.paper` — half of it
     * would be missing, and a rule written from inside the component
     * outranks a caller's `sx` anyway.
     *
     * Changes to it animate, so a rail that folds is
     * `size={collapsed ? 64 : 'sm'}` and nothing else.
     *
     * Ignored on `top` and `bottom` anchors, where the height follows the
     * content — MUI's own behaviour, and the right one: a bottom sheet is
     * as tall as what is in it.
     *
     * @default 'md'
     */
    size?: DrawerSize | number;
    /**
     * Turn off the width animation.
     *
     * For a drawer whose width is dragged rather than switched — a resize
     * handle on the panel's leading edge. A transition there lags the
     * pointer by a frame and the sheet feels loose, so a drag sets this
     * while it is in progress and clears it afterwards, keeping the
     * animation for any width change that is not a drag.
     *
     * It is a prop rather than something to put on `slotProps.paper`, for
     * the same reason `size` is: the rule it turns off is a descendant
     * selector, which an `sx` cannot outrank.
     *
     * @default false
     */
    disableSizeTransition?: boolean;
}

/**
 * A panel anchored to an edge of the viewport. Wraps MUI `Drawer` and
 * supplies the treatment the design draws — `surface/layers/card-2`, a
 * 1px `border/layers/card-2` hairline on the edge facing the page, no
 * shadow — plus the one thing MUI leaves to every call site: a width.
 *
 * Everything MUI `Drawer` does survives, including the parts this
 * wrapper does not mention: `anchor`, `variant`, `open` / `onClose`,
 * `transitionDuration`, `hideBackdrop`, and the whole `slots` /
 * `slotProps` tree. A `temporary` drawer is a `Modal`, so it brings the
 * focus trap, the `Escape` handler and the scroll lock with it.
 *
 * ## Chrome sits a rung above content
 *
 * A drawer is not a card, and the design does not paint it like one.
 * `Card` and `Dialog` are `card 1`; the rail and the bar above it are
 * `card 2` — one rung further up the neutral ladder, so a card on the
 * page reads as sitting *on* the app rather than beside it. `Navbar`
 * takes the same pair, which is what lets a bar and a rail meet at the
 * corner with no seam.
 *
 * Read off the shell's own frames: the sidebar binds
 * `surface.layers.card2` and `border.layers.card2`, and so does the
 * top bar, independently. The corners are the one thing MUI already
 * gets right — it renders the paper `square`, because a panel flush
 * against the viewport has no outside corner to round.
 *
 * ## What this wrapper changes
 *
 * Three values and one dimension:
 *
 *   - **the surface.** MUI paints the paper from
 *     `palette.background.paper` (`grey/25` light, `grey/1050` dark).
 *     The design's panel is `surface.layers.card2` — `grey/100` and
 *     `grey/950`. Left alone a drawer would sit two rungs off the
 *     design's own value and, in dark mode, read lighter than the page.
 *   - **the edge.** MUI's paper has none, so a docked drawer meets the
 *     content with nothing between them. This draws 1px of
 *     `border.layers.card2` on whichever edge faces the page — the
 *     matched edge for that fill in both schemes, not `palette.divider`,
 *     which in dark mode is `grey/1000` and would read as a shade of the
 *     panel rather than a line on it.
 *   - **the shadow.** MUI renders a `temporary` paper at
 *     `elevation={16}`, plus a lightening `background-image` overlay in
 *     dark mode. Both are overwritten with `none`, on the same reasoning
 *     `Dialog` uses: the backdrop is what separates a temporary panel
 *     from the page, far more strongly than a shadow would, and the
 *     hairline closes the edge. The docked variants were already flat —
 *     MUI passes them `elevation={0}` itself.
 *   - **the width**, which MUI does not set at all. See `size`.
 *
 * `elevation` is left working in the DOM rather than forced to `0`, so a
 * drawer that does want the lift can put it back with
 * `slotProps={{ paper: { sx: { boxShadow: 3 } } }}` without fighting a
 * locked prop.
 *
 * ## Width, and the two places it has to land
 *
 * A drawer with no width is unusable, and MUI ships none — its own demos
 * set one at every call site, on the root *and* on the paper, because
 * the paper is `position: fixed` and reserves no space in the layout.
 * Miss the root and a permanent rail overlaps the page instead of
 * sitting beside it.
 *
 * `size` does both: the paper gets the width, and the docked root gets
 * it too so a `permanent` or `persistent` drawer occupies the space it
 * takes up. A `temporary` root is the modal overlay and is deliberately
 * left alone.
 *
 * It takes pixels as well as the three names, which is what a collapsing
 * rail needs — the folded width is a state, not a fourth rung, and it
 * has to land on both boxes exactly as the named widths do. Changes
 * animate, so `size={collapsed ? 64 : 'sm'}` is the whole mechanism.
 *
 * ## A closed `persistent` drawer gives its space back
 *
 * MUI slides a closed `persistent` panel away but leaves the space it
 * reserved, and its own demo moves the page back over by hand with a
 * negative margin on the content. Here the reserved space closes with the
 * panel, on the timings that demo uses, so the page beside it reflows on
 * its own: `open` is the whole mechanism. Do not add the demo's margin as
 * well — the page would move twice.
 *
 * ## Resizing
 *
 * MUI has no resize handle, so a drawer takes one as a child: any element
 * carrying `data-drawer-resize-handle`, which `useSidebarToggle` spreads
 * for the app sidebar. The panel places it along the edge that faces the
 * page and draws its grip on hover; the drag itself drives `size`, with
 * `disableSizeTransition` on while it lasts.
 *
 * Do not put the width on `slotProps.paper` instead. Both rules here are
 * descendant selectors, which outrank the single class an `sx` generates
 * — the panel would keep its `size` width and only the reserved space
 * would move.
 *
 * ## A permanent drawer is a viewport-edge element
 *
 * MUI keeps `position: fixed` on the paper for every variant, so a
 * `permanent` drawer pins itself to the edge of the *window*, not of its
 * container. That is right for an app shell and wrong inside a panel;
 * for an in-flow rail, put the paper back in flow with
 * `slotProps={{ paper: { sx: { position: 'relative' } } }}`.
 *
 * @example A detail sheet over the page
 * <Drawer anchor="right" open={selectedId !== null} onClose={handleClose}>
 *   <DrawerHeaderOfYourOwn />
 * </Drawer>
 *
 * @example A permanent nav rail beside the content
 * <Stack direction="row">
 *   <Drawer variant="permanent" size="sm">
 *     <NavOfYourOwn />
 *   </Drawer>
 *   <Box sx={{ flex: 1 }}>{children}</Box>
 * </Stack>
 *
 * @example A rail that folds to icons
 * <Drawer variant="permanent" size={collapsed ? 64 : 'sm'}>
 *   <NavOfYourOwn collapsed={collapsed} />
 * </Drawer>
 *
 * @example A panel that pushes the page aside
 * <Drawer variant="persistent" open={filtersOpen}>
 *   <FiltersOfYourOwn />
 * </Drawer>
 *
 * @example A bottom sheet, as tall as its content
 * <Drawer anchor="bottom" open={open} onClose={handleClose}>
 *   <Stack sx={{ p: 3 }}>{actions}</Stack>
 * </Drawer>
 *
 * @see Related: Navbar, Dialog, Card, Menu, Slide
 */
declare const Drawer: _emotion_styled.StyledComponent<_mui_material.DrawerProps & _mui_system.MUIStyledCommonProps<_mui_material.Theme> & {
    size?: DrawerSize | number;
    disableSizeTransition?: boolean;
}, {}, {}>;

/**
 * How far the app sidebar can be dragged. It never goes narrower than the
 * `sm` it is drawn at — below that a workflow's name and its caret stop
 * fitting — and stops at 320px, past which it takes width the page needs
 * more than a longer label does.
 */
declare const SIDEBAR_MIN_WIDTH_PX = 216;
declare const SIDEBAR_MAX_WIDTH_PX = 320;

/**
 * How long the peek survives the pointer leaving the toggle or the panel.
 *
 * The panel floats clear of the toggle — under the bar, 8px in — so the
 * pointer crosses ground that belongs to neither on its way down. A timer
 * carries it across: long enough for a deliberate move, short enough that
 * the panel does not hang about once the pointer has gone.
 */
declare const SIDEBAR_PEEK_GRACE_MS = 300;
interface UseSidebarToggleOptions {
    /**
     * Start with the sidebar hidden.
     *
     * @default false
     */
    defaultHidden?: boolean;
    /**
     * How far below the top of the screen — or of `container` — the peek
     * starts: the height of the bar it hangs under.
     *
     * @default NAVBAR_HEIGHT_PX.sm
     */
    offsetTop?: number;
    /**
     * Render the peek inside this element rather than over the whole
     * window — a preview box, a panel. The element needs
     * `position: relative`.
     */
    container?: HTMLElement | null;
    /**
     * The width the sidebar starts at. Held between `minWidth` and
     * `maxWidth`.
     *
     * @default 216 — `size="sm"`
     */
    defaultWidth?: number;
    /** @default SIDEBAR_MIN_WIDTH_PX (216) */
    minWidth?: number;
    /** @default SIDEBAR_MAX_WIDTH_PX (320) */
    maxWidth?: number;
}
/**
 * Props for the sidebar's resize handle — spread them on an empty element
 * inside the docked `Drawer`. The drawer places and draws it.
 */
interface SidebarResizeHandleProps {
    'data-drawer-resize-handle': '';
    'data-resizing'?: '';
    role: 'separator';
    'aria-orientation': 'vertical';
    'aria-label': string;
    'aria-valuenow': number;
    'aria-valuemin': number;
    'aria-valuemax': number;
    tabIndex: number;
    onPointerDown: (event: React.PointerEvent<HTMLElement>) => void;
    onPointerMove: (event: React.PointerEvent<HTMLElement>) => void;
    onPointerUp: (event: React.PointerEvent<HTMLElement>) => void;
    onPointerCancel: (event: React.PointerEvent<HTMLElement>) => void;
    onKeyDown: (event: React.KeyboardEvent<HTMLElement>) => void;
}
/** Props for the sidebar toggle — spread them on its `IconButton`. */
interface SidebarToggleProps {
    'aria-label': string;
    onClick: () => void;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
}
interface UseSidebarToggleResult {
    /** The docked sidebar is closed. */
    hidden: boolean;
    setHidden: React.Dispatch<React.SetStateAction<boolean>>;
    /** The sidebar's current width, docked and peeking alike. */
    width: number;
    setWidth: (width: number) => void;
    /** Spread on the toggle in the bar. */
    toggleProps: SidebarToggleProps;
    /**
     * Spread on the docked `Drawer`: `persistent`, open while not hidden,
     * at the current width. Keep it mounted — it slides away and gives its
     * space back when the toggle hides it.
     */
    dockProps: DrawerProps;
    /** Spread on an empty element inside the docked `Drawer`. */
    resizeHandleProps: SidebarResizeHandleProps;
    /**
     * Spread on a `Tooltip` wrapping the handle: "Click to collapse / Drag
     * to resize", to its right. Controlled, so it stays shut while the
     * handle is being dragged.
     */
    resizeTooltipProps: Omit<TooltipProps, 'children'>;
    /**
     * Spread on a second `Drawer` holding the same navigation — the peek,
     * at the same width as the docked one.
     */
    peekProps: DrawerProps;
    /** Close the peek — call it when a page is picked from it. */
    closePeek: () => void;
}
/**
 * The app sidebar's toggle and its width: press to hide, hover to peek,
 * drag the edge to resize.
 *
 * Pressed, the toggle closes the docked sidebar the way MUI's persistent
 * drawer closes — the panel slides out and the bar and the page reflow
 * into its space — and pressing it again slides it back. While it is
 * hidden, hovering the toggle floats the same navigation in under the
 * bar: a `temporary` drawer on 12px corners with a border all round and a
 * shadow, 8px in from the edge. It leaves when the pointer does, after a
 * short grace that lets the pointer cross from the toggle to the panel,
 * or as soon as a page is picked.
 *
 * The peek is a look, not a mode. It has no backdrop and no focus trap,
 * and the pointer passes through everywhere but the panel, so the page
 * under it stays live.
 *
 * Docked, the sidebar's trailing edge is a handle with two gestures:
 * click it to collapse the sidebar, as the toggle does, or drag it to
 * resize between 216 and 320px. Hovered, it shows a grip and a tooltip
 * naming both. The arrow keys step the width, and Enter collapses. The
 * width is the peek's too, so the sidebar floats in at the size it was
 * docked at.
 *
 * It is a hook rather than a component because the behaviour spans three
 * things a page already composes — the docked `Drawer`, the toggle in the
 * `Navbar`, and the drawer that peeks — and it returns MUI's own props for
 * each, so none of them changes.
 *
 * @example
 * const sidebar = useSidebarToggle();
 *
 * <Stack direction="row" sx={{ height: '100vh' }}>
 *   <Drawer {...sidebar.dockProps}>
 *     <AppNav />
 *     <Tooltip {...sidebar.resizeTooltipProps}>
 *       <Box {...sidebar.resizeHandleProps} />
 *     </Tooltip>
 *   </Drawer>
 *   <Stack sx={{ flex: 1, minWidth: 0 }}>
 *     <Navbar>
 *       <IconButton variant="secondary" appearance="text" size="sm" {...sidebar.toggleProps}>
 *         <SidebarSimpleIcon />
 *       </IconButton>
 *     </Navbar>
 *     {children}
 *   </Stack>
 *   <Drawer {...sidebar.peekProps}>
 *     <AppNav onNavigate={sidebar.closePeek} />
 *   </Drawer>
 * </Stack>
 *
 * @see Related: Drawer, Navbar, List
 */
declare function useSidebarToggle({ defaultHidden, offsetTop, container, minWidth, maxWidth, defaultWidth, }?: UseSidebarToggleOptions): UseSidebarToggleResult;

/**
 * How the bar is positioned. MUI's own union, unchanged — only the
 * default moves (see `Navbar.tsx`).
 */
type NavbarPosition = NonNullable<AppBarProps['position']>;
/**
 * How tall the bar is, and therefore what kind of bar it is.
 *
 * `sm` is the app bar: one row, 48px, the chrome that spans a screen and
 * holds controls belonging to the whole app. `md` is the page header:
 * 72px, tall enough for a title with a line of context under it plus the
 * actions that apply to the record on screen.
 *
 * Two rungs rather than a `variant`, because the difference really is
 * the height and the gutter — the surface, the rule and the row are
 * identical, and what fills them is composition either way.
 */
type NavbarSize = 'sm' | 'md';
/**
 * Props the navbar locks shut.
 *
 * All five would type-check and then render no change, because the bar's
 * surface is one locked treatment:
 *
 *   - `color` and `enableColorOnDark` only set the `--AppBar-*` custom
 *     properties that MUI's own fill reads. This bar is painted from
 *     tokens instead, so nothing consumes them.
 *   - `variant` is `Paper`'s. `outlined` would draw a full border in
 *     `palette.divider`, fighting the single bottom hairline the design
 *     draws — and in dark mode that token is invisible against this
 *     surface anyway.
 *   - `square` toggles a corner radius that MUI's `AppBar` already
 *     hardcodes off.
 *   - `ref` goes with them because this wrapper is a `forwardRef` and
 *     supplies its own.
 *
 * `elevation` is deliberately *not* locked. It is overwritten with a
 * flat `box-shadow`, but `sx` reaches past that, so a bar that needs to
 * lift off a scrolling page can still say `sx={{ boxShadow: 2 }}` — the
 * same seam `Dialog` and `Drawer` leave open.
 */
type LockedBarProp = 'color' | 'enableColorOnDark' | 'variant' | 'square' | 'ref';
/**
 * Props for the Neoflo `Navbar` — the bar across the top of an app.
 *
 * MUI's `AppBarProps` minus the five locked props (see `LockedBarProp`),
 * plus the two that belong to the row inside it. `children` are the row's
 * contents, as they are on MUI's `Toolbar`.
 *
 * `position` keeps MUI's full union and everything else `AppBar` accepts
 * still works, `component` included — the root is a `header` by default,
 * which is MUI's choice and the right one.
 */
interface NavbarProps extends Omit<AppBarProps, LockedBarProp> {
    /**
     * Height of the bar: `sm` for the 48px app bar, `md` for the 72px page
     * header. See `NavbarSize`.
     *
     * @default 'sm'
     */
    size?: NavbarSize;
    /**
     * Drop the inline gutter — 16px at `sm`, 24px at `md` — for a bar whose first and last children
     * should sit flush with the page edge. MUI's `Toolbar` prop, forwarded.
     *
     * @default false
     */
    disableGutters?: boolean;
    /**
     * Props for the row inside the bar — the seam for giving it a semantic
     * element (`component="nav"`) or an id.
     *
     * `variant` is not forwardable: the bar's height is pinned, so MUI's
     * `regular` / `dense` toolbar heights have nothing to say here.
     */
    slotProps?: {
        toolbar?: Partial<Omit<ToolbarProps, 'variant' | 'disableGutters'>>;
    };
}
/**
 * One item in a `NavbarTitle`'s line of context — a glyph and a label.
 *
 * The glyph is optional and the label is not, because an item with no
 * label is a control rather than a fact about the record, and controls
 * belong in the bar's action group instead.
 */
interface NavbarMetaItem {
    /**
     * A 16px glyph before the label. Pass the icon itself — it inherits the
     * row's muted ink through `currentColor`, so it needs no colour of its
     * own. `NAVBAR_META_ICON_PX` is the size to give it.
     */
    icon?: React.ReactNode;
    /** The fact itself — a reference, a name, a date. */
    label: React.ReactNode;
}
/**
 * Props for the Neoflo `NavbarTitle` — the bar's title, and in the page
 * header the line of context under it.
 *
 * A plain `div` underneath, so `sx`, `className` and the usual DOM props
 * all apply. `children` is the title, as it is on `DialogTitle`.
 */
interface NavbarTitleProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
    /**
     * Declared explicitly because the root is a `styled('div')`, which
     * accepts `sx` at runtime while a plain `HTMLAttributes` type does not
     * mention it. Usually an inline margin, to set the block clear of a
     * navigation toggle before it.
     */
    sx?: SxProps<Theme>;
    /**
     * The title: whatever the app passes — a page name, a record, the
     * conversation on screen. In a `md` bar it is an `h1` at the `h5` ramp;
     * in a `sm` app bar, one line at `b0`. Either way it truncates rather
     * than wraps.
     */
    children?: React.ReactNode;
    /**
     * The line under the title — references, names, dates. Rendered as a
     * row with a vertical rule between each pair; omit it for a bar with
     * nothing but a title. Only the `md` bar has room for it; a `sm` bar
     * leaves it out.
     */
    meta?: readonly NavbarMetaItem[];
    /**
     * Which bar's style to take. Inside a `Navbar` it follows that bar's
     * `size`, so leave it unset there; outside one it defaults to `md`.
     */
    size?: NavbarSize;
}

/**
 * Height of the bar, in pixels, per `size`.
 *
 * `sm` is the navigation sheet's top bar (4564:6105): a 24px control
 * with 12px above and below it. `md` is the page header from the UI experiment
 * frame — 12px above and below a 48px block, which is what a 28px title
 * over a 16px line of context needs.
 *
 * Both are flat across every breakpoint, which is a departure from MUI:
 * `theme.mixins.toolbar` steps 56 up to 64 at `sm`, and MUI's `dense`
 * toolbar is the one that holds 48 everywhere. That is why the row below
 * renders `dense` — at `sm` the two then agree, so nothing is fighting a
 * media query it cannot outrank, and at `md` one flat override is enough.
 *
 * Exported because two layout problems need the number and cannot read
 * it off the DOM:
 *
 *   - a `fixed` or `absolute` bar is out of flow, so the page under it
 *     needs a spacer of exactly this height, and
 *   - anything that has to share a baseline with the bar's contents —
 *     the first row of a rail beside it, typically the brand mark — has
 *     to be this tall too.
 *
 * Both would otherwise be a hardcoded number in every app.
 */
declare const NAVBAR_HEIGHT_PX: Record<NavbarSize, number>;
/**
 * The bar across the top of an app — brand, page context, and the
 * actions that belong to the whole screen rather than to anything on it.
 *
 * Wraps MUI `AppBar` with its `Toolbar` folded in, because the two are
 * never useful apart: `AppBar` is a `Paper` that knows how to stick to
 * the top, and `Toolbar` is the row that gives its children a height, a
 * gutter and a baseline. Children go in the row.
 *
 * ## One locked treatment, no colour axis
 *
 * MUI's `AppBar` defaults to a saturated `primary` fill with white
 * content, which is Material's signature and not this design's. The bar
 * is `surface.layers.card2` closed by a 1px `border.layers.card2` rule
 * along the bottom and nothing else — both read straight off the shell's
 * own bar frame.
 *
 * That is a rung above the `card 1` a `Card` or a `Dialog` takes, and
 * deliberately so: chrome sits above content on the neutral ladder, so a
 * card on the page reads as sitting *on* the app. `Drawer` binds the same
 * pair — its own frame names them independently — which is what lets a
 * bar and a rail meet at the corner with no seam.
 *
 * That is one treatment rather than a prop, the same way `Card` has no
 * variant: `color`, `enableColorOnDark`, `variant` and `square` are
 * removed from the type rather than left to type-check and render
 * nothing. See `LockedBarProp` in `Navbar.types.ts`.
 *
 * The shadow goes with them — `box-shadow: none`, plus `none` for the
 * lightening `background-image` MUI's `Paper` adds in dark mode. The rule
 * does the separating. `elevation` is not locked, though: `sx={{
 * boxShadow: 2 }}` still lifts the bar off a page scrolling under it,
 * which is the one case a flat bar reads badly.
 *
 * ## It does not float by default
 *
 * `position` defaults to `static`, not MUI's `fixed`. A fixed bar is out
 * of flow, so the page needs a spacer of exactly the bar's height under
 * it or the first paragraph starts behind the bar — a footgun to inherit
 * as a default. `static` puts the bar in flow above the content, which is
 * what an app shell wants; `sticky` is the one to reach for when the bar
 * should stay put as the page scrolls. MUI's full union still works.
 *
 * ## Laying out the row
 *
 * The row is a flex container with no gap of its own, as MUI's is —
 * spacing between children is composition, so a brand on the left and a
 * cluster of actions on the right is a `Box sx={{ flex: 1 }}` or an
 * `sx={{ ml: 'auto' }}` between them, and a tight group of icon buttons
 * chooses its own gap rather than inheriting one meant for a brand.
 *
 * @example An app bar: sidebar toggle, title, trailing actions
 * <Navbar>
 *   <Stack direction="row" sx={{ flex: 1, minWidth: 0, alignItems: 'center', gap: 2 }}>
 *     <IconButton variant="secondary" appearance="text" size="sm" aria-label="Hide sidebar">
 *       <SidebarSimpleIcon />
 *     </IconButton>
 *     <NavbarTitle>{pageTitle}</NavbarTitle>
 *     <Box sx={{ flex: 1 }} />
 *     <IconButton variant="primary" appearance="outline" size="sm" aria-label="Ask Neo">
 *       <StarFourIcon />
 *     </IconButton>
 *     <Avatar size="sm" color="error">JD</Avatar>
 *   </Stack>
 * </Navbar>
 *
 * @example Staying put as the page scrolls
 * <Navbar position="sticky" sx={{ boxShadow: 2 }}>…</Navbar>
 *
 * @example A real nav landmark, flush to the page edge
 * <Navbar disableGutters slotProps={{ toolbar: { component: 'nav' } }}>…</Navbar>
 *
 * @see Related: NavbarTitle, Drawer, Tabs, IconButton, Avatar, Menu
 */
declare const Navbar: React.ForwardRefExoticComponent<NavbarProps & React.RefAttributes<HTMLElement>>;

/** Glyph size in the meta row — the house small glyph. */
declare const NAVBAR_META_ICON_PX = 16;
/**
 * The bar's title. Its children are whatever the app passes — a page name,
 * a record, the conversation on screen — and it takes the style of the bar
 * it sits in:
 *
 *   - in a `sm` app bar, one line of body type after the sidebar toggle;
 *   - in a `md` page header, a page title with an optional line of context
 *     under it (`meta`).
 *
 * The one part of a page header that is geometry rather than composition,
 * which is why it is a component: the `h5` title, the 4px gap, and a meta
 * row whose items are 16px glyphs 4px clear of a `b2` label, separated by
 * 12px and a vertical rule. Assembling that by hand at every call site is
 * how two page headers drift apart — the same reason `DialogTitle` exists
 * rather than a stack of `Typography`.
 *
 * The whole block is one flex column that centres itself, so it can sit
 * directly in the bar's row beside a toggle and a group of actions.
 *
 * ## What it does not own
 *
 * The actions. Those are `Button`s the caller puts in the bar after this
 * block, because their roles are decisions about the page rather than
 * about the header — a destructive action is `variant="error"`, a
 * confirmation is `contained`, and no header can know which it has.
 *
 * @example A record header
 * <Navbar size="md">
 *   <IconButton variant="secondary" appearance="text" size="sm" aria-label="Open navigation">
 *     <ListIcon />
 *   </IconButton>
 *   <NavbarTitle
 *     meta={[
 *       { icon: <TicketIcon size={16} />, label: '#345' },
 *       { icon: <UserIcon size={16} />, label: 'Nike Sales' },
 *       { icon: <CalendarBlankIcon size={16} />, label: '05 Jun 2025' },
 *     ]}
 *   >
 *     Matching
 *   </NavbarTitle>
 *   <Box sx={{ flex: 1 }} />
 *   <Button variant="error" appearance="outline" size="sm">Reject</Button>
 *   <Button size="sm" endIcon={<ArrowRightIcon size={16} />}>Validate</Button>
 * </Navbar>
 *
 * @example Title only
 * <Navbar size="md">
 *   <NavbarTitle>Vendor details</NavbarTitle>
 * </Navbar>
 *
 * @example The app bar's title: whatever the app is on
 * <Navbar>
 *   <Stack direction="row" sx={{ flex: 1, minWidth: 0, alignItems: 'center', gap: 2 }}>
 *     <IconButton variant="secondary" appearance="text" size="sm" {...sidebar.toggleProps}>
 *       <SidebarSimpleIcon />
 *     </IconButton>
 *     <NavbarTitle>{pageTitle}</NavbarTitle>
 *     <Box sx={{ flex: 1 }} />
 *     <AccountMenu user={user} onSignOut={signOut} />
 *   </Stack>
 * </Navbar>
 *
 * @see Related: Navbar, Drawer, Button, IconButton
 */
declare const NavbarTitle: React.ForwardRefExoticComponent<NavbarTitleProps & React.RefAttributes<HTMLDivElement>>;

/** The signed-in user the menu belongs to. */
interface AccountMenuUser {
    /** Full name — the header's first line, and where the initials come from. */
    readonly name: string;
    /** Sign-in address, under the name in caption ink. Omit to leave the line out. */
    readonly email?: string;
    /** Role or plan — `Tenant Owner`, `Admin` — as a small grey tag under the address. */
    readonly role?: string;
    /**
     * The avatar's letters. Derived from `name` when omitted: the first
     * letter of the first and last words, so `John Doe` reads `JD`.
     */
    readonly initials?: string;
    /** A photo for the avatar. The initials show when it is omitted or fails to load. */
    readonly avatarSrc?: string;
}
/** The words the menu draws itself, for an app that is not in English. */
interface AccountMenuLabels {
    /** The trigger's accessible name. @default 'Account' */
    readonly trigger: string;
    /** The theme row's label, and the switch's accessible name. @default 'Theme' */
    readonly theme: string;
    /** @default 'System' */
    readonly system: string;
    /** @default 'Light' */
    readonly light: string;
    /** @default 'Dark' */
    readonly dark: string;
    /** @default 'Sign out' */
    readonly signOut: string;
}
/** Props for the Neoflo `AccountMenu`. */
interface AccountMenuProps {
    /** The signed-in user: the avatar on the trigger, and the panel's header. */
    user: AccountMenuUser;
    /**
     * The rows between the header and the theme switch — `MenuItem`s, with a
     * `Divider` between groups. Choosing a row closes the menu, so a row's
     * `onClick` only does its own work. Pass the rows themselves, not a
     * `Fragment` around them: a menu reads its options as direct children.
     */
    children?: React.ReactNode;
    /** Fired by the Sign out row, which closes the menu as it does. Omit it to leave Sign out out. */
    onSignOut?: () => void;
    /**
     * Show the System / Light / Dark switch on a row of its own. It is wired
     * to `NeofloThemeProvider`'s colour scheme, so it needs nothing else.
     *
     * @default true
     */
    showThemeSwitch?: boolean;
    /**
     * Colour role of the avatar, on the trigger and in the header.
     *
     * @default 'error'
     */
    avatarColor?: AvatarColor;
    /** Replaces the words the menu draws itself. Any subset; the rest stay English. */
    labels?: Partial<AccountMenuLabels>;
}

/**
 * The account menu: the signed-in user's avatar at the trailing edge of
 * the app bar, and the dropdown it opens.
 *
 * The panel is the user — avatar, name, address and role — then the rows
 * you pass as `children`, the System / Light / Dark theme switch on a row
 * of its own, and Sign out last in the `error` tone, each group behind a
 * rule. It is 240px wide and opens right-aligned under the avatar, so it
 * drops into the page rather than off its edge.
 *
 * It renders its own trigger and holds its own open state, so it is one
 * element in the `Navbar`'s row. Choosing any row closes it; the rows'
 * `onClick` only does the row's own work.
 *
 * @example In the app bar
 * <Navbar>
 *   <Box sx={{ flex: 1 }} />
 *   <AccountMenu
 *     user={{ name: 'John Doe', email: 'john.doe@neo.com', role: 'Tenant Owner' }}
 *     onSignOut={signOut}
 *   >
 *     <MenuItem onClick={() => navigate('/settings')}>
 *       <GearSixIcon size={16} />
 *       Settings
 *     </MenuItem>
 *     <Divider />
 *     <MenuItem onClick={openHelp}>
 *       <QuestionIcon size={16} />
 *       Help
 *     </MenuItem>
 *   </AccountMenu>
 * </Navbar>
 *
 * @see Related: Navbar, WorkspaceSwitcher, Menu
 */
declare const AccountMenu: React.ForwardRefExoticComponent<AccountMenuProps & React.RefAttributes<HTMLButtonElement>>;

/** One workspace the user can switch to. */
interface WorkspaceOption {
    /** Stable identity — what `value` holds and `onChange` reports. */
    readonly id: string;
    /** Display name, on the trigger and on the workspace's row. */
    readonly name: string;
    /**
     * The square avatar's letters. Derived from `name` when omitted: the
     * first letters of its first two words, or a one-word name's first two
     * letters — `Accounts Payable` reads `AP`, `Finance` reads `FI`.
     */
    readonly initials?: string;
    /**
     * Colour role of the square avatar. Give each workspace its own, so the
     * trigger says which one you are in at a glance.
     *
     * @default 'primary'
     */
    readonly color?: AvatarColor;
}
/** The words the switcher draws itself, for an app that is not in English. */
interface WorkspaceSwitcherLabels {
    /** The label heading the list. @default 'Workspaces' */
    readonly heading: string;
    /** The row `onCreate` adds. @default 'Create workspace' */
    readonly create: string;
}
/** Props for the Neoflo `WorkspaceSwitcher`. */
interface WorkspaceSwitcherProps {
    /** Every workspace the user can switch to, in the order the list shows them. */
    workspaces: readonly WorkspaceOption[];
    /**
     * The current workspace's `id`, for a switcher whose state you hold.
     * Pair it with `onChange`. Omit both and use `defaultValue` to let the
     * switcher hold it.
     */
    value?: string;
    /**
     * The workspace it starts on when it holds its own state.
     *
     * @default the first workspace
     */
    defaultValue?: string;
    /** Fired with the chosen workspace's `id` when the user picks one. */
    onChange?: (id: string) => void;
    /** Fired by the Create workspace row. Omit it to leave the row out. */
    onCreate?: () => void;
    /**
     * The folded rail: the trigger is the avatar alone on the rail's axis,
     * with the name in a tooltip. Pass the rail's own collapsed state.
     *
     * @default false
     */
    collapsed?: boolean;
    /** Replaces the words the switcher draws itself. Any subset; the rest stay English. */
    labels?: Partial<WorkspaceSwitcherLabels>;
}

/**
 * The workspace switcher at the foot of the sidebar, and the menu it
 * opens upwards.
 *
 * The trigger is the current workspace — its square avatar, its name, and
 * an up-down caret saying a list opens from it. The menu stands 8px clear
 * of it: a `Workspaces` label, a row per workspace with the current one
 * filled and checked in the success tone, and Create workspace behind a
 * rule when `onCreate` is given.
 *
 * It is the rail's footer as well as its control: it draws the rule above
 * itself and the inset around it, so it goes last in a `Drawer`, after a
 * nav that takes the slack (`flex: 1`) and pins it to the bottom edge.
 * Folded, pass `collapsed` and the trigger is the avatar alone, with the
 * name in a tooltip.
 *
 * Controlled with `value` and `onChange`, or left to hold its own state
 * from `defaultValue` (the first workspace when that is omitted too).
 *
 * @example At the foot of the rail
 * <Drawer variant="permanent" size="sm">
 *   <List variant="nav" component="nav" sx={{ flex: 1, p: 1.5 }}>…</List>
 *   <WorkspaceSwitcher
 *     workspaces={[
 *       { id: 'finance', name: 'Finance', color: 'primary' },
 *       { id: 'procurement', name: 'Procurement', color: 'success' },
 *     ]}
 *     value={workspaceId}
 *     onChange={setWorkspaceId}
 *     onCreate={openCreateWorkspace}
 *   />
 * </Drawer>
 *
 * @see Related: Drawer, List, AccountMenu, Menu
 */
declare const WorkspaceSwitcher: React.ForwardRefExoticComponent<WorkspaceSwitcherProps & React.RefAttributes<HTMLDivElement>>;

/**
 * Public API for the table family, from the Figma `table-rows` section
 * (node 3215:52225).
 *
 * The design's two axes land in two different places. `Size` — small,
 * medium, large — is one prop on the table, because a table is one
 * density throughout. `State` is not a prop at all: four of its six
 * values are things MUI's row already models (`hover`, `selected`,
 * `disabled`, and plain), and the two that are left are outcomes the
 * data carries rather than interactions, so they arrive as `state` on
 * the row.
 *
 * Everything else is composition. The design's twelve cell variants —
 * tag, person, amount, attachment, toggle, loader — are `Tag`,
 * `Avatar`, `Switch` and `Skeleton` inside a cell, not props on it. Two
 * of the twelve are geometry rather than content, and those two are
 * props: a leading slot 8px clear of the text (`icon`), and a muted
 * second line under it (`secondary`).
 */
/** The Figma `Size` axis — 48, 56 and 64px rows. */
type TableSize = 'sm' | 'md' | 'lg';
/**
 * The two `State` values that describe the data rather than the pointer:
 * a row that failed validation and a row that passed it.
 *
 * `hover`, `selected` and `disabled` are separate props, because they
 * can each combine with these two — a failed row is still selectable —
 * and because MUI already owns the first two.
 */
type TableRowState = 'default' | 'error' | 'success';
/**
 * MUI's table-level `padding`, removed.
 *
 * It is a cascade: `padding="checkbox"` on the table reaches each cell
 * through MUI's own `TableContext`, which is not exported. This wrapper
 * draws its own paddings, so it would have to read that context to
 * honour the table-level value and cannot. Rather than leave a prop that
 * type-checks and changes nothing, it comes off — set `padding` on the
 * cells that need it, which is how the design uses it anyway (one
 * checkbox column, not a whole table of them).
 *
 * `size` is replaced rather than removed: MUI's holds two values and the
 * design has three.
 */
type LockedTableProp = 'padding' | 'size';
/**
 * Props for `Table` — the `<table>` itself, and the thing that owns
 * density for everything inside it.
 *
 * @example A table of records
 * <Table size="sm">
 *   <TableHead>
 *     <TableRow>
 *       <TableCell>Invoice</TableCell>
 *       <TableCell align="right">Amount</TableCell>
 *     </TableRow>
 *   </TableHead>
 *   <TableBody>
 *     {invoices.map((invoice) => (
 *       <TableRow key={invoice.id} hover>
 *         <TableCell>{invoice.number}</TableCell>
 *         <TableCell align="right">{invoice.total}</TableCell>
 *       </TableRow>
 *     ))}
 *   </TableBody>
 * </Table>
 */
interface TableProps extends Omit<TableProps$1, LockedTableProp> {
    /**
     * Row height: `sm` 48, `md` 56, `lg` 64.
     *
     * The header stays 40 in all three — it is a label strip rather than a
     * row of data, and the design holds it while the data breathes.
     *
     * @default 'md'
     */
    size?: TableSize;
}
/**
 * Props for `TableContainer` — the box that scrolls when a table is
 * wider or taller than its column.
 *
 * MUI's own props, unchanged. It draws no surface, no border and no
 * radius, because the design's table has none of those either: it is a
 * stack of bands that takes the colour of whatever it is dropped onto.
 * Put it in a `Card` to give it an edge.
 */
type TableContainerProps = TableContainerProps$1;
/**
 * Props for `TableHead` — the `<thead>`, and the 32px label strip.
 *
 * MUI's own props, unchanged.
 */
type TableHeadProps = TableHeadProps$1;
/**
 * Props for `TableBody` — the `<tbody>`.
 *
 * MUI's own props, unchanged.
 */
type TableBodyProps = TableBodyProps$1;
/**
 * Props for `TableRow` — the band, and everything the design's `State`
 * axis puts on it.
 *
 * `hover` is MUI's and stays opt-in: a table that is only being read
 * should not light up under the pointer. `selected` is MUI's too, and
 * the design gives it more than a fill — see `TableRow.tsx` for the two
 * hairlines and which element ends up drawing them.
 */
interface TableRowProps extends TableRowProps$1 {
    /**
     * A validation outcome carried by the row: `error` tints it
     * `surface.error.subtle`, `success` tints it `surface.success.subtle`.
     *
     * @default 'default'
     */
    state?: TableRowState;
    /**
     * Greys the row's ink and its hairline, and stops it responding to the
     * pointer.
     *
     * Visual only, as it is in Figma. Controls inside the row — a
     * checkbox, a button — keep their own `disabled`, because a row cannot
     * disable a descendant it does not own.
     *
     * @default false
     */
    disabled?: boolean;
}
/**
 * MUI's cell props that this wrapper draws itself.
 *
 * `size` because density belongs to the table here, and MUI's two rungs
 * do not cover the design's three; `variant` because a cell's ink and
 * type come from the row group it is in, which the wrapper already
 * knows, so setting `variant="head"` on a body cell would change a class
 * name and nothing a reader can see.
 */
type LockedTableCellProp = 'size' | 'variant';
/**
 * Props for `TableCell` — one field of one record.
 *
 * MUI's props minus the two the wrapper owns, plus the design's two
 * pieces of cell geometry.
 *
 * @example A two-line cell with a leading glyph
 * <TableCell icon={<UploadSimpleIcon size={16} />} secondary="14 Feb 2026 · 21:38">
 *   #1008
 * </TableCell>
 *
 * @example An amount
 * <TableCell align="right">$ 14,509.32</TableCell>
 */
interface TableCellProps extends Omit<TableCellProps$1, LockedTableCellProp> {
    /**
     * A node 8px clear of the text, vertically centred against the whole
     * cell — the design's leading glyph, and the avatar in its person
     * cell.
     *
     * Under `align="right"` it moves to the other side of the text with
     * the text, so a right-aligned column reads inward from its edge.
     */
    icon?: React.ReactNode;
    /**
     * A muted second line, immediately under the first with no gap
     * between them — 12/16 in `text/default/b3` against the cell's 13/20.
     *
     * Two lines come to 36, so they fit every row height including the
     * 48px `sm`.
     */
    secondary?: React.ReactNode;
}
/**
 * MUI's sort glyph, removed.
 *
 * MUI models sorting with one arrow it rotates 180°, so the unsorted and
 * ascending states differ only by that rotation. The design's unsorted
 * glyph is a two-headed arrow, which rotation cannot distinguish from
 * itself, so the wrapper picks the glyph from `active` and `direction`
 * instead — see `TableSortLabel.tsx`. A caller's own `IconComponent`
 * would be used for all three states and lose that distinction.
 */
type LockedSortLabelProp = 'IconComponent';
/**
 * Props for `TableSortLabel` — the affordance that makes a header
 * sortable.
 *
 * MUI's props minus `IconComponent`. `active`, `direction`, `onClick`
 * and `hideSortIcon` behave as MUI documents them, so the sort state
 * itself stays the caller's to hold.
 *
 * @example
 * <TableCell sortDirection={order}>
 *   <TableSortLabel active direction={order} onClick={toggle}>
 *     Vendor
 *   </TableSortLabel>
 * </TableCell>
 */
type TableSortLabelProps = Omit<TableSortLabelProps$1, LockedSortLabelProp>;

/**
 * A table of records: a 40px strip of column labels over rows of one
 * height, separated by hairlines. Wraps MUI `Table` with the geometry
 * the Figma `table-rows` section draws (node 3215:52225) and leaves the
 * groups, rows and cells inside it to `TableHead`, `TableBody`,
 * `TableRow` and `TableCell`.
 *
 * ## When this and when the grid
 *
 * This is the simple one, and it is the right default. It renders the
 * markup you write, so a cell can hold anything — a `Tag`, an `Avatar`,
 * a `Switch`, two lines of text — and it ships nothing you are not
 * using. Reach for it for a fixed or short list of records: a summary on
 * a dashboard, the lines of one invoice, a settings matrix.
 *
 * `DataGrid` is the one to reach for when the table is the screen's work
 * rather than one of its panels:
 * thousands of rows that need virtualising, sorting and filtering and
 * pagination that you would otherwise write by hand, inline editing,
 * column resizing, CSV export, server-side data. Every one of those is
 * a reason to switch; none of them is a reason to grow this component.
 *
 * ## The design is a stack of bands, not a card
 *
 * There is no outer border, no radius, no shadow, and no fill of its
 * own. `3223:61897` is 320 tall for a header and six `sm` rows, which is
 * `32 + 6 × 48` exactly — no padding around the set and no gap between
 * rows, and an edge around it is the `Card`'s job rather than this
 * component's.
 *
 * It does paint its own bands: `surface.layers.card2` on the strip and
 * `surface.layers.page` on every row, so a table no longer shows the
 * colour of what it was dropped onto. The hairline between them is
 * `border.layers.card3`, and the last row has none — a rule divides two
 * rows, and the row with nothing under it has nothing to be divided
 * from. `Accordion` and `List` still end on a rule; this one does
 * not.
 *
 * ## What the wrapper corrects in MUI
 *
 * Almost nothing on this element, and a great deal on the four below it.
 * MUI's `<table>` is already `width: 100%` with collapsed borders and no
 * fill, which is what the design wants. What it gets here is the two
 * things its own children cannot work out for themselves:
 *
 *   - **the density**, passed down as context rather than through MUI's
 *     `size`, which holds two values where the design has three.
 *   - **the top edge of a selected row**, which no row can draw for
 *     itself. See below.
 *
 * ## Why the selected row's own cells cannot draw its top hairline
 *
 * The design brackets a selected row between two `border/primary/2`
 * lines. The lower one is easy — it is the row's own hairline in a
 * different colour. The upper one is the *previous* row's hairline, and
 * under `border-collapse: collapse` the two rows share that edge:
 * exactly one border is painted there, and when a top and a bottom
 * border compete at the same width and style, CSS gives it to the cell
 * further up the table. A `border-top` on the selected row would lose
 * that tie every time and never appear.
 *
 * So the rule below reaches the row *above* a selected one and recolours
 * the hairline it already owns. Two consequences worth knowing:
 *
 *   - A selected first row keeps a grey line above it, because `<thead>`
 *     and `<tbody>` are separate groups and `+` does not cross between
 *     them. The header's own underline turning primary would read as the
 *     whole table being selected, so this is left alone.
 *   - The rule is `:has()`, so it costs one selector rather than a
 *     `useState` and a second render, and a browser without `:has()`
 *     simply keeps the grey line.
 *
 * @example Inside a card, with a scroll box
 * <Card>
 *   <TableContainer sx={{ maxHeight: 320 }}>
 *     <Table size="sm" stickyHeader>
 *       ...
 *     </Table>
 *   </TableContainer>
 * </Card>
 *
 * @see Related: TableContainer, TableHead, TableBody, TableRow, TableCell, TableSortLabel, Card, Tag
 */
declare const Table: React.ForwardRefExoticComponent<Omit<TableProps, "ref"> & React.RefAttributes<HTMLTableElement>>;

/**
 * The `<tbody>` — the rows of data.
 *
 * Carries no styling and, unlike `TableHead`, changes nothing about its
 * children either: a row is a data row by default, so this is what the
 * rows inside a `Table` already are. It is here so that the whole family
 * can be imported from one place, and so that a body nested under a head
 * — a header row and its data in one `<table>` inside another cell —
 * puts its rows back to a data height rather than inheriting 32.
 *
 * @example
 * <TableBody>
 *   {invoices.map((invoice) => (
 *     <TableRow key={invoice.id} hover>
 *       <TableCell>{invoice.number}</TableCell>
 *     </TableRow>
 *   ))}
 * </TableBody>
 *
 * @see Related: Table, TableHead, TableRow, TableCell
 */
declare const TableBody: React.ForwardRefExoticComponent<Omit<TableBodyProps, "ref"> & React.RefAttributes<HTMLTableSectionElement>>;

/**
 * One field of one record. Wraps MUI `TableCell` with the design's
 * paddings, type and ink, and adds the two pieces of cell geometry that
 * are worth not rebuilding per call site.
 *
 * ## What the wrapper corrects in MUI
 *
 * Four things, and the first two are the ones that make a MUI table look
 * like a MUI table:
 *
 *   - **the padding.** MUI pads a cell 16 on all four sides (6 and 16 at
 *     `size="small"`). The design pads 16 either side and nothing top
 *     or bottom, and leaves the height to the row — the two agree on
 *     the inline number and on nothing else.
 *   - **the hairline.** MUI derives it by lightening `palette.divider`
 *     88% — a computed grey. The design names one:
 *     `border.layers.card3`, under the header and between the rows
 *     alike, and none under the last row.
 *   - **the type.** `theme.typography.body2` for a data cell, and for a
 *     header cell a 24px leading at medium weight. The design uses
 *     `Sans/B1` at Medium for data and DM Mono Medium 12/16 for a
 *     header, so a header is told from its data by face and colour
 *     rather than by weight — both are Medium.
 *   - **the header's fill.** MUI gives the strip none, and reaches for
 *     `background.default` — the page — only once it is pinned. The
 *     design fills it either way, with `surface.layers.card2`, so a
 *     pinned header is opaque because every header is. Body rows carry
 *     `surface.layers.page` for the same reason: the table paints its
 *     own bands rather than showing what is behind them.
 *
 * ## The two props
 *
 * The design draws twelve cell variants, and ten of them are content —
 * a `Tag`, an `Avatar`, a `Switch`, a `Skeleton`, a `Button`, an
 * amount. Those compose, and no prop should stand between a caller and
 * putting a component in a cell.
 *
 * The other two are geometry, and geometry is what drifts when every
 * call site rebuilds it: a leading node 6px clear of the text and
 * centred against the row (`icon`), and a muted 11/13 second line 2px
 * under the first (`secondary`). `NavbarTitle` exists for the same
 * reason.
 *
 * The two interact, and four things change at once. Given both, the
 * glyph tops out rather than centring, drops 2px onto the first line's
 * cap height, takes 8px of gap rather than 6, and goes one rung quieter
 * (`icon/default/b3` against `b2`). A glyph beside one line is part of
 * that line and reads with it; beside two it is a marker on a block and
 * should not compete with the line it is aligned to. Only the 14px size
 * is the same in both.
 *
 * `tableAmountType` is the third piece of geometry and is not a prop,
 * because a money column is content: put it on the cell's contents with
 * `sx` and pair it with `align="right"`.
 *
 * @example An attachment
 * <TableCell icon={<PaperclipIcon size={TABLE_CELL_ICON_PX} />}>
 *   invoice-attachment
 * </TableCell>
 *
 * @example A record with its timestamp under it
 * <TableCell secondary="14 Feb 2026 · 21:38">#1008</TableCell>
 *
 * @example An amount
 * <TableCell align="right" sx={tableAmountType}>12,780.50</TableCell>
 *
 * @example A person
 * <TableCell icon={<Avatar size="sm">OP</Avatar>} secondary="administrator">
 *   Kaustav
 * </TableCell>
 *
 * @example A checkbox column
 * <TableCell padding="checkbox">
 *   <Checkbox checked={selected} />
 * </TableCell>
 *
 * @see Related: Table, TableRow, TableSortLabel, Tag, Avatar, Checkbox
 */
declare const TableCell: React.ForwardRefExoticComponent<Omit<TableCellProps, "ref"> & React.RefAttributes<HTMLTableCellElement>>;

/**
 * The box a table scrolls inside.
 *
 * MUI's own component, unchanged, and deliberately so: it is a
 * `Paper`-less `<div>` with `width: 100%; overflow-x: auto`, which is
 * exactly what the design needs. A table here draws no surface, no
 * border and no radius of its own, so there is nothing for this element
 * to correct — the edge around a table is a `Card`'s to draw.
 *
 * It is wrapped rather than re-exported so that the whole family arrives
 * from one import and no call site has to reach into `@mui/material` for
 * one of five pieces.
 *
 * Two reasons to use it. Horizontally, it keeps a table with more columns
 * than room from widening the page — without it the layout around the
 * table stretches instead. Vertically, `maxHeight` plus
 * `<Table stickyHeader>` is what pins the header, because sticky
 * positions against the nearest scrolling ancestor and this is it.
 *
 * @example A wide table
 * <TableContainer>
 *   <Table>...</Table>
 * </TableContainer>
 *
 * @example A tall table with a pinned header
 * <TableContainer sx={{ maxHeight: 320 }}>
 *   <Table stickyHeader>...</Table>
 * </TableContainer>
 *
 * @see Related: Table, Card
 */
declare const TableContainer: React.ForwardRefExoticComponent<Omit<TableContainerProps, "ref"> & React.RefAttributes<HTMLDivElement>>;

/**
 * The `<thead>` — the design's 40px strip of column labels.
 *
 * Carries no styling of its own. It exists because the three things
 * that make a header row look like one belong to the row and the cell,
 * and neither can tell which group it is in: the flat 40px height
 * regardless of the table's size, the `surface/layers/card 2` fill
 * over a `border/layers/card 3` hairline,
 * and the muted DM Mono 12/16 `text/default/b3` label. This component
 * is what tells them.
 *
 * MUI's `TableHead` is left to do its own job underneath, which is real:
 * it is what makes each cell render `<th scope="col">` instead of
 * `<td>`.
 *
 * @example
 * <TableHead>
 *   <TableRow>
 *     <TableCell>Invoice</TableCell>
 *     <TableCell>Vendor</TableCell>
 *     <TableCell align="right">Amount</TableCell>
 *   </TableRow>
 * </TableHead>
 *
 * @see Related: Table, TableBody, TableRow, TableCell, TableSortLabel
 */
declare const TableHead: React.ForwardRefExoticComponent<Omit<TableHeadProps, "ref"> & React.RefAttributes<HTMLTableSectionElement>>;

/**
 * One band of the table. Wraps MUI `TableRow` with the design's row
 * heights and the four fills its `State` axis draws.
 *
 * ## What the wrapper corrects in MUI
 *
 * Every colour, and the height. MUI tints `hover` with
 * `palette.action.hover` and `selected` with the primary colour at 8%
 * alpha — both translucent blacks and blues mixed against whatever is
 * behind them, where the design names two opaque surfaces
 * (`surface.layers.card1` for both, as it happens) and distinguishes
 * selection some other way. See below.
 *
 * ## Height lives here, and vertical padding does not
 *
 * The row is what the design fixes — 48, 56 or 64, from the table's
 * `size`, and a flat 40 in the header regardless of it. So the height is
 * set on the `<tr>` and the cells inside it carry no vertical padding at
 * all: they inherit `vertical-align: middle` from this element, which
 * centres one line or two without either being told which it is. A cell
 * with a 20px line, `Scale/100`, and a 16px one under it comes to 40
 * and centres in all three heights, which is how the design's two-line
 * variants fit a 48px row.
 *
 * ## Selection is a bracket, not a fill
 *
 * `selected` paints the same `card 1` as `hover` — on its own it would
 * be indistinguishable from the pointer passing over. What tells them
 * apart is a `border/primary/2` line above and below the row. The lower
 * one is this row's own hairline, recoloured here. The upper one belongs
 * to the row above and is recoloured by `Table`, because under collapsed
 * borders the two rows share that edge and the upper cell wins it —
 * `Table.tsx` has the details.
 *
 * A selected row keeps its fill under the pointer rather than deepening,
 * because the design gives selection and hover the same surface and only
 * one of them can be an answer to the pointer.
 *
 * @example A selectable row
 * <TableRow hover selected={isSelected} onClick={toggle}>
 *   <TableCell padding="checkbox">
 *     <Checkbox checked={isSelected} />
 *   </TableCell>
 *   <TableCell>inv-mds1203</TableCell>
 * </TableRow>
 *
 * @example A row that failed validation
 * <TableRow state="error">
 *   <TableCell>inv-mds1204</TableCell>
 *   <TableCell>Vendor not on file</TableCell>
 * </TableRow>
 *
 * @see Related: Table, TableCell, TableHead, TableBody, Checkbox
 */
declare const TableRow: React.ForwardRefExoticComponent<Omit<TableRowProps, "ref"> & React.RefAttributes<HTMLTableRowElement>>;

/**
 * Makes a header label sortable: the label, a glyph that appears beside
 * it, and a tint under both while the pointer is on it.
 *
 * ## What the wrapper corrects in MUI
 *
 * The glyph, and everything about how the affordance is drawn.
 *
 * MUI shows one arrow at `opacity: 0`, brings it to `0.5` on hover and
 * `1` when the column is sorted, and rotates it 180° for the other
 * direction. So its resting and ascending states are the same glyph, and
 * a half-transparent arrow is doing the work of saying "you could sort
 * this".
 *
 * The design says it with a tint instead — `surface/default/1` behind the
 * label, 20 tall, 4px radius — and uses a two-headed `ArrowsDownUp` for
 * "sortable, not sorted". Rotating that glyph produces itself, which is
 * why `IconComponent` is off the props: the glyph is picked from `active`
 * and `direction` here, and MUI's rotation is switched off so a single
 * arrow points the way it is drawn.
 *
 * The glyph appears with the tint rather than fading in ahead of it: the
 * design draws it in both hover variants and in neither resting one, so a
 * sortable column is told apart by reaching it. It holds its space
 * throughout, so nothing moves when it arrives, and it arrives at the
 * label's own `text/default/b3` rather than MUI's 50%.
 *
 * The one thing that follows from that and is worth knowing: on a touch
 * screen there is no hover, so nothing marks a column as sortable. Pass
 * `active` on the column you sort by default and its arrow is visible from
 * the first paint, which is the only resting glyph the design gives.
 *
 * ## Why the type is set here
 *
 * The root is a `ButtonBase`, which renders a native `<button>`, and a
 * native button inherits neither `font-family` nor `font-size` from the
 * cell around it. Left alone the label would come out in the UA's
 * 13.333px system font next to its 12px neighbours. `AccordionSummary`
 * sets its own type for the same reason.
 *
 * ## The one thing it does not own
 *
 * The sort state. `active`, `direction` and `onClick` are the caller's,
 * because sorting is the caller's data — this component is the
 * affordance, not the mechanism. Put `sortDirection` on the cell around
 * it so the column announces its own order.
 *
 * @example A sortable column
 * const [order, setOrder] = React.useState<'asc' | 'desc'>('asc');
 *
 * <TableCell sortDirection={order}>
 *   <TableSortLabel
 *     active
 *     direction={order}
 *     onClick={() => setOrder(order === 'asc' ? 'desc' : 'asc')}
 *   >
 *     Vendor
 *   </TableSortLabel>
 * </TableCell>
 *
 * @example An unsorted column, showing the two-headed glyph
 * <TableCell>
 *   <TableSortLabel onClick={sortByAmount}>Amount</TableSortLabel>
 * </TableCell>
 *
 * @see Related: Table, TableCell, TableHead
 */
declare const TableSortLabel: React.ForwardRefExoticComponent<Omit<TableSortLabelProps, "ref"> & React.RefAttributes<HTMLSpanElement>>;

/**
 * Geometry and type shared by the parts of the table.
 *
 * Two sheets feed this file. The row heights, the hairline and the sort
 * affordance come from the Product Design System `table-rows` section
 * (node 3215:52225) — the row set 3215:43435, the cell set `table-body`
 * 3206:122297, the header set `table-header` 3206:122038. The cell
 * padding, the header strip and the header's fill were redrawn by the
 * Revamp UI assembled table (node 879:22095), and where the two
 * disagree the newer one wins.
 *
 * The whole design falls out of four numbers, and every measurement in
 * every variant was checked against them:
 *
 *   - `Scale/300` (16) — padding either side of a cell's content.
 *   - `Scale/200` (8)  — the row's own inset on top of that, left and
 *                        right, which lands the edge columns at 24.
 *   - `Scale/100` (4)  — the gap between a cell's glyph and its text,
 *                        between a two-line cell's two lines, and
 *                        inside a sortable header's hover tint.
 *   - three row heights — 48 / 56 / 64, one per size, under a flat 40px
 *                         header.
 *
 * Which makes the assembled table arithmetic rather than opinion:
 * 879:22095 stacks a 40px header on fourteen 56px rows, and every
 * column boundary in it falls on a multiple of those two paddings. No
 * gap between rows, no padding around the set, and no outer border or
 * radius — a table here is a stack of bands on whatever surface it is
 * dropped onto.
 *
 * ## What the 11 September redraw moved
 *
 * Four things, and none of them is a colour on the data:
 *
 *   - **the cell's inline padding doubled**, 8 to 16. Adjacent columns
 *     are now 32 apart where they were 16.
 *   - **the row's inset halved**, 16 to 8, so the two edge columns land
 *     at the same 24 they always did. The air moved inward rather than
 *     outward: the table is no wider, its columns are further apart.
 *   - **the header strip grew**, 32 to 40, and **took a fill**.
 *   - **a two-line cell's two lines separated** by `Scale/100`, where
 *     they used to sit hard against each other on their leadings alone.
 *
 * ## Where the row's inset goes
 *
 * Onto the first and last cell, added to their own 16. Figma's row is
 * an auto-layout frame holding cells that carry their own padding, and
 * its edge cells are drawn 8 wider on the outside — `pl-24` on the
 * first header cell, `pr-24` on the last body cell. An HTML `<tr>`
 * cannot be padded — the only elements in a table row that take padding
 * are the cells — so the inset is spent on the two cells that touch the
 * edge. Same pixels, different owner.
 */
/**
 * Row height, per size. The Figma `Size` axis: small 48, medium 56,
 * large 64.
 *
 * Height rather than vertical padding, because it is the row that is
 * fixed and the content that centres inside it. All three sizes hold
 * the same cell — the `table-body` instances are 200 × 48 in a small
 * row and 200 × 56 in a medium one, with the text's own box unchanged
 * at 20 tall — so nothing about a cell varies with size except how much
 * room it is given.
 */
declare const TABLE_ROW_HEIGHT_PX: Record<TableSize, number>;
/**
 * Height of the header row — 40, and the same 40 whatever the table's
 * `size` is.
 *
 * `size` does not scale the header. It is a label strip rather than a
 * row of data, and the design holds it at one height while the data
 * breathes — that much is unchanged from the original sheet, where the
 * three `State=header` symbols (3215:52223, 3223:59801, 3223:59857) are
 * identical boxes.
 *
 * What changed is the number. It was 32; the Revamp UI header cell is
 * `Scale/250` above and below a 16px label box, which is 40, and the
 * frame's first row starts at y=40. The label itself did not grow — the
 * strip did, and it now has room for the 32px controls a header cell
 * sometimes holds without them touching the hairline.
 */
declare const TABLE_HEADER_ROW_HEIGHT_PX = 40;
/**
 * The glyph in a cell's leading slot — 14.
 *
 * Exported because a caller fills that slot and has to size what goes
 * in it; `<PaperclipIcon size={TABLE_CELL_ICON_PX} />` is the whole of
 * it. The cell does not impose the size, because the slot also takes an
 * `Avatar`, which carries its own.
 *
 * It was 16, from the `cell-body` component. The report says 14 for
 * every one of the four cell shapes it identifies, and the frame's own
 * ad-hoc cells draw 14 too — so 16 was the outlier and this is the
 * majority of three readings rather than a new value.
 */
declare const TABLE_CELL_ICON_PX = 14;
/**
 * An amount, for the column every invoice table has on its right.
 *
 * Not a prop and not a variant — a cell holds whatever you put in it,
 * and this is the type to put on it. It is exported for the reason
 * `TableCell`'s two props exist at all: this is geometry, and geometry
 * is what drifts when every call site rebuilds it. Three patterns in
 * this repo had each written their own version of it before this
 * existed.
 *
 * Two things in it are the point:
 *
 *   - **the mono face**, which is what makes a column of figures line
 *     up on its decimal without anything being told to.
 *   - **`tabular-nums`**, which pins every digit to one advance width.
 *     DM Mono is monospaced so this is belt and braces, but the rule
 *     survives a caller swapping the family and costs nothing.
 *
 * Pair it with `align="right"`. The currency symbol is set separately,
 * in `text/default/b3`, so the eye lands on the figure rather than on a
 * column of repeated `$`.
 */
declare const tableAmountType: CSSObject;

/**
 * `sx` on the popper a column menu opens in.
 *
 * MUI X types its base slots against its own minimal prop shapes rather
 * than against Material's components, so `basePopper` has no `sx` in the
 * types even though the Material adapter forwards every unrecognised prop
 * straight to Material's `Popper`, which has one. `*PropsOverrides` is the
 * extension point MUI X provides for precisely this, and the declaration
 * is additive: one optional prop that already works at runtime.
 *
 * It is how the menu panel gets the house surface — see
 * `dataGridMenuPanelStyles`. A portal renders outside the grid, so no
 * selector rooted at the grid can reach it.
 */
declare module '@mui/x-data-grid' {
    interface BasePopperPropsOverrides {
        sx?: SxProps<Theme>;
    }
}
/**
 * Row height, matching the table's `size` exactly: `sm` 48, `md` 56,
 * `lg` 64. The header strip stays 40 in all three.
 *
 * The same three values the Figma `Size` axis lists (3215:43435), and the
 * same prop name the table uses, so moving a screen from one to the other
 * does not change how dense it looks.
 */
type DataGridSize = 'sm' | 'md' | 'lg';
/**
 * An outcome a row's own data carries, drawn by the Figma row set as
 * `State=error` / `State=success` / `State=disabled`.
 *
 * Not the same kind of thing as hover or selection, which are about the
 * reader rather than the record — those the grid already models itself.
 */
type DataGridRowState = 'default' | 'error' | 'success' | 'disabled';
/**
 * MUI props the wrapper owns, and why each one is gone rather than
 * renamed.
 *
 * All three are the same fact stated three ways — how tall a row is — and
 * the design states it once. `size` sets `rowHeight` and
 * `columnHeaderHeight` together, which is what keeps a 48px row under a
 * 32px header instead of under a 56px one; `density` then multiplies both
 * behind the wrapper's back, so a grid could come out at 48 × 1.3 and
 * agree with nothing else on the page.
 */
type LockedDataGridProp = 'rowHeight' | 'columnHeaderHeight' | 'density';
/**
 * Props for the Neoflo `DataGrid`.
 *
 * Everything MUI X's community grid documents survives except the three
 * above — the sorting, filtering, pagination, editing, selection and
 * export APIs are all MUI's, unchanged, because they are the reason to
 * reach for a grid at all.
 */
interface DataGridProps<R extends GridValidRowModel = GridValidRowModel> extends Omit<DataGridProps$1<R>, LockedDataGridProp> {
    /**
     * Row height: `sm` 48, `md` 56, `lg` 64. The header stays 32.
     * @default 'md'
     */
    size?: DataGridSize;
    /**
     * An outcome to tint a row with, read off the row's own data. Return
     * `error` for a record that failed, `success` for one that cleared,
     * `disabled` to grey it, or nothing for the ordinary case.
     *
     * A grid has no per-row markup to hang a prop on, so this is a function
     * of the row rather than a value — the same shape as
     * `getRowClassName`, which it composes with rather than replaces.
     *
     * `disabled` is ink only. Whether a greyed row can still be picked or
     * edited is `isRowSelectable` and `isCellEditable`'s to say, because a
     * row that only *looks* unavailable but still answers the keyboard is
     * worse than one that looks ordinary.
     *
     * @default undefined
     */
    rowState?: (params: GridRowClassNameParams<R>) => DataGridRowState | undefined;
    /**
     * What the footer calls a row — "1–20 of 278 **transactions**".
     *
     * The design writes a domain noun rather than "rows" (3206:122300), and
     * a plural is all it ever shows, so this takes one string. Pass the
     * empty string for a bare count.
     *
     * @default 'rows'
     */
    rowNoun?: string;
}

/**
 * The generic that `forwardRef` drops.
 *
 * `React.forwardRef` cannot carry a type parameter through, so the row
 * type would collapse to the default and `valueGetter` callbacks would
 * stop knowing what a row is. Restating the call signature keeps
 * `<DataGrid<Invoice> rows={invoices} />` inferring properly — the same
 * shape MUI X declares for its own grid, and the same move `Skeleton`
 * makes to keep `component` alive through `styled()`.
 */
interface DataGridComponent {
    <R extends GridValidRowModel = GridValidRowModel>(props: DataGridProps<R> & React.RefAttributes<HTMLDivElement>): React.JSX.Element;
}
/**
 * A grid of records: the table's design, with MUI X's machinery behind
 * it. Wraps the community `DataGrid` in the geometry and ink of the Figma
 * `table-rows` section (node 3215:52225), so a screen can move from
 * `Table` to this one without the rows changing height or the header
 * changing colour.
 *
 * ## This one, or the table
 *
 * Reach for this when the table is the screen's work rather than one of
 * its panels: thousands of rows that need virtualising, sorting and
 * filtering and pagination you would otherwise write by hand, inline
 * editing, column resizing, CSV export, server-side data. All of that is
 * MUI X's and passes through untouched — it is the reason to be here.
 *
 * Reach for `Table` when the data is short and fixed and the cells are
 * whatever you want to put in them. It ships nothing you are not using;
 * this ships a grid engine.
 *
 * ## What the wrapper changes
 *
 * Four things, and the first is the one that makes a MUI grid look like a
 * MUI grid:
 *
 *   - **the frame.** MUI draws a 1px border with a radius around the
 *     whole grid and fills it with `background.paper`. The design draws a
 *     stack of bands: no border and no radius, a hairline between rows
 *     and none under the last, and a 40px label strip on top. An edge
 *     around it is a `Card`'s to draw.
 *   - **the density.** `size` sets the row height and the header height
 *     together — 48 / 56 / 64 over a flat 40 — where MUI has a 52px row
 *     under a 56px header and a separate `density` multiplier on top.
 *   - **the footer.** MUI's is `TablePagination`: a rows-per-page
 *     `Select`, a count, two bare arrows. The design's is a count and
 *     three filled 32px buttons, with the jump-to-start appearing only
 *     once you have left the first page.
 *   - **the parts.** The selection checkbox, the menu rows, the sort
 *     glyphs and the loading bars are all the house components, so a grid
 *     is built out of the same pieces as the page around it.
 *
 * ## Two things worth knowing
 *
 * A grid needs a height. MUI's root is `height: 100%`, which resolves to
 * nothing in a parent that has no height of its own, and a grid that
 * renders as a 1px line is almost always this. Say which of the two you
 * mean: put it in a sized box, or pass `autoHeight` to let it grow with
 * its rows.
 *
 * Sorting is on by default and paginating is not, which is MUI's split
 * and worth keeping — `pagination` is what brings up the designed footer.
 *
 * @example A grid of records
 * <Box sx={{ height: 420 }}>
 *   <DataGrid rows={invoices} columns={columns} size="sm" rowNoun="invoices" />
 * </Box>
 *
 * @example Paginated, selectable, sorted on arrival
 * <DataGrid
 *   rows={invoices}
 *   columns={columns}
 *   pagination
 *   checkboxSelection
 *   initialState={{
 *     pagination: { paginationModel: { pageSize: 10 } },
 *     sorting: { sortModel: [{ field: 'amount', sort: 'desc' }] },
 *   }}
 * />
 *
 * @example Tinting rows from their own data
 * <DataGrid
 *   rows={invoices}
 *   columns={columns}
 *   rowState={({ row }) => (row.failed ? 'error' : undefined)}
 * />
 *
 * @see Related: Table, Card, Checkbox, MenuItem, IconButton, Tag
 */
declare const DataGrid: DataGridComponent;

/**
 * Geometry for the data grid, from the same Figma section as the table
 * (`table-rows`, node 3215:52225).
 *
 * The numbers the two components share are imported from
 * `tableTokens.ts` rather than measured again, and that is the point: a
 * grid and a table render the same design. A row is 48 / 56 / 64, the
 * header strip is a filled 40, a cell is padded 16 either side with the
 * row's 8 spent on the two that touch the edge, the hairline is 1px,
 * and the type is `Sans/B1` at Medium for data under a DM Mono Medium
 * header. If one of those ever moves it moves for both, which is what a
 * single source is for — the Revamp UI redraw (node 879:22095) moved
 * four of them at once and this file needed no arithmetic for any.
 *
 * What is measured here is the three pieces the plain table left alone
 * because they belong to a grid: the pagination strip under the rows,
 * the bar a loading row draws, and the footer band that holds them.
 */
/**
 * Row height per size, and the header's flat 40.
 *
 * Re-exported under grid names because a caller sizing the box around a
 * grid needs them — `height: 40 + rows * DATA_GRID_ROW_HEIGHT_PX.sm` —
 * and should not have to import a table constant to size a grid. Same
 * objects, so the two can never drift.
 */
declare const DATA_GRID_ROW_HEIGHT_PX: Record<TableSize, number>;
declare const DATA_GRID_HEADER_HEIGHT_PX = 40;

/**
 * Direction a `Slide` enters from.
 *
 * Derived from MUI's own union rather than redeclared, so it cannot
 * drift. Exported for consumers typing a component that takes a
 * direction and forwards it.
 */
type SlideDirection = NonNullable<_mui_material.SlideProps['direction']>;

/**
 * Axis a `Collapse` animates along.
 *
 * Derived from MUI's own union rather than redeclared, so it cannot
 * drift.
 */
type CollapseOrientation = NonNullable<_mui_material.CollapseProps['orientation']>;

export { ATOMS_VERSION, Accordion, AccordionActions, type AccordionActionsProps, AccordionDetails, type AccordionDetailsProps, type AccordionProps, AccordionSummary, type AccordionSummaryProps, type AccordionSummaryTypeMap, type AccordionTypeMap, AccountMenu, type AccountMenuLabels, type AccountMenuProps, type AccountMenuUser, Alert, type AlertProps, type AlertSeverity, Avatar, type AvatarBadgeColor, type AvatarColor, type AvatarProps, type AvatarShape, type AvatarSize, Badge, type BadgeColor, type BadgeProps, Button, type ButtonAppearance, type ButtonProps, type ButtonSize, type ButtonVariant, Card, CardActions, type CardActionsProps, CardContent, type CardContentProps, type CardContentTypeMap, CardHeader, type CardHeaderProps, type CardHeaderTypeMap, type CardProps, type CardTypeMap, Checkbox, type CheckboxProps, type CheckboxSize, CircularProgress, type CircularProgressProps, type CollapseOrientation, DATA_GRID_HEADER_HEIGHT_PX, DATA_GRID_ROW_HEIGHT_PX, DataGrid, type DataGridProps, type DataGridRowState, type DataGridSize, DatePicker, type DatePickerProps, type DatePickerSize, type DatePickerStatus, Dialog, DialogActions, type DialogActionsProps, DialogContent, type DialogContentProps, DialogContentText, type DialogContentTextProps, type DialogProps, DialogTitle, type DialogTitleProps, Divider, type DividerOrientation, type DividerProps, type DividerTextAlign, type DividerTypeMap, type DividerVariant, Drawer, type DrawerAnchor, type DrawerProps, type DrawerSize, type DrawerVariant, Filter, type FilterGroup, type FilterLabels, type FilterOption, type FilterProps, type FilterValue, IconButton, type IconButtonAppearance, type IconButtonProps, type IconButtonSize, type IconButtonVariant, type InputAdornmentProps, LinearProgress, type LinearProgressProps, Link, type LinkColor, type LinkProps, type LinkTypeMap, type LinkUnderline, List, ListItem, ListItemAvatar, type ListItemAvatarProps, ListItemButton, type ListItemButtonProps, type ListItemButtonTypeMap, ListItemIcon, type ListItemIconProps, type ListItemProps, ListItemText, type ListItemTextProps, type ListItemTypeMap, type ListProps, ListSubheader, type ListSubheaderProps, type ListSubheaderTypeMap, type ListTypeMap, type ListVariant, Menu, MenuItem, type MenuItemProps, type MenuItemVariant, type MenuProps, NAVBAR_HEIGHT_PX, NAVBAR_META_ICON_PX, Navbar, type NavbarMetaItem, type NavbarPosition, type NavbarProps, type NavbarSize, NavbarTitle, type NavbarTitleProps, type NeofloColorMode, NeofloLogo, type NeofloLogoProps, type NeofloLogoVariant, NeofloThemeProvider, type PasswordRequirement, type ProgressColor, Radio, RadioGroup, type RadioGroupProps, type RadioProps, type RadioSize, SIDEBAR_MAX_WIDTH_PX, SIDEBAR_MIN_WIDTH_PX, SIDEBAR_PEEK_GRACE_MS, Select, type SelectProps, type SelectSize, type SelectStatus, type SidebarResizeHandleProps, type SidebarToggleProps, Skeleton, type SkeletonAnimation, type SkeletonProps, type SkeletonVariant, type SlideDirection, Slider, type SliderProps, type SliderSize, Snackbar, type SnackbarApi, type SnackbarCloseReason, type SnackbarContent, type SnackbarMessage, type SnackbarOptions, type SnackbarProps, SnackbarProvider, type SnackbarProviderProps, Step, StepCollapse, type StepCollapseProps, StepConnector, type StepConnectorProps, StepContent, type StepContentProps, StepLabel, type StepLabelProps, type StepProps, type StepTypeMap, Stepper, type StepperProps, type StepperTypeMap, Switch, type SwitchProps, TABLE_CELL_ICON_PX, TABLE_HEADER_ROW_HEIGHT_PX, TABLE_ROW_HEIGHT_PX, TABS_HEIGHT_PX, Tab, type TabProps, Table, TableBody, type TableBodyProps, TableCell, type TableCellProps, TableContainer, type TableContainerProps, TableHead, type TableHeadProps, type TableProps, TableRow, type TableRowProps, type TableRowState, type TableSize, TableSortLabel, type TableSortLabelProps, Tabs, type TabsProps, Tag, type TagAppearance, type TagColorValue, type TagColors, type TagProps, type TagSize, type TagVariant, TextField, type TextFieldProps, type TextFieldSize, type TextFieldStatus, TimePicker, type TimePickerProps, type TimePickerSize, type TimePickerStatus, ToggleButton, type ToggleButtonAppearance, type ToggleButtonColor, ToggleButtonGroup, type ToggleButtonGroupProps, type ToggleButtonProps, type ToggleButtonSize, Tooltip, type TooltipProps, Typography, type TypographyOwnProps, type TypographyProps, type TypographyTypeMap, type TypographyVariant, type TypographyWeight, type UseSidebarToggleOptions, type UseSidebarToggleResult, type WorkspaceOption, WorkspaceSwitcher, type WorkspaceSwitcherLabels, type WorkspaceSwitcherProps, atomsRegion, countActiveFilters, tableAmountType, useColorScheme, useSidebarToggle, useSnackbar };
