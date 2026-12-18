/**
 * The named components an element sits inside, read off React's fiber
 * tree, so `REVIEW.md` can say "`Button` "Approve" in `InvoiceActions`"
 * and an agent can find the code.
 *
 * The same reading the Atoms Inspector does
 * (`extension/src/inspector/react.ts`), cut down to what a review needs:
 * names and string props, innermost first. It cannot import that file —
 * nothing under `src/` imports from `extension/` — and it has no build-time
 * list of Atoms names, so it tells components apart by how they are named:
 *
 *   - An explicit `displayName` is an Atoms component (every one sets it)
 *     or an app component that chose a name. Both are kept.
 *   - A function's own `name` survives only in a build that keeps names,
 *     which the review build does. That surfaces the app's components and
 *     MUI's internals alike, so MUI's well-known wrappers, framework
 *     plumbing and anything that looks minified are skipped.
 *
 * Fibers live on an expando key (`__reactFiber$<random>`). React does not
 * document it, so every read here tolerates its absence: a page that is
 * not React, or a React that renamed the key, gets an empty chain and the
 * selector and text still locate the element.
 */
import type { ComponentRef } from './schema';

interface Fiber {
  type: unknown;
  return: Fiber | null;
  memoizedProps: Record<string, unknown> | null;
}

/** At most this many components are kept; the innermost carry the most meaning. */
const MAX_COMPONENTS = 6;

/** At most this many string props per component. */
const MAX_PROPS = 4;

/**
 * Names that are plumbing rather than something a person built: MUI's
 * internal parts, React's and React Router's wrappers. Only skipped when
 * the name came from the function itself; an Atoms component with the
 * same name sets `displayName` and is kept.
 */
const PLUMBING = new Set([
  'Backdrop', 'BasePopper', 'ButtonBase', 'ClickAwayListener', 'Collapse', 'Fade', 'FilledInput', 'FocusTrap',
  'FormControl', 'FormHelperText', 'FormLabel', 'GlobalStyles', 'Grow', 'IconBase', 'Input', 'InputAdornment',
  'InputBase', 'InputLabel', 'List', 'ListItem', 'ListItemButton', 'ListItemIcon', 'ListItemText', 'MenuList',
  'Modal', 'NotchedOutline', 'OutlinedInput', 'Paper', 'Popover', 'Popper', 'PopperTooltip', 'Portal', 'Ripple',
  'ScrollbarSize', 'SelectInput', 'Slide', 'SvgIcon', 'SwitchBase', 'TabIndicator', 'TabScrollButton',
  'TextareaAutosize', 'TouchRipple', 'Transition', 'TransitionGroup', 'TrapFocus', 'Typography', 'Zoom',
  'Await', 'DataRoutes', 'DefaultErrorComponent', 'Outlet', 'RenderErrorBoundary', 'RenderedRoute', 'Router',
  'RouterProvider', 'Routes', 'Fragment', 'Profiler', 'StrictMode', 'Suspense',
]);

/** The fiber React keeps on a DOM node, or null. */
function fiberOf(node: Element): Fiber | null {
  for (const key of Object.keys(node)) {
    if (key.startsWith('__reactFiber$') || key.startsWith('__reactInternalInstance$')) {
      return (node as unknown as Record<string, Fiber>)[key];
    }
  }
  return null;
}

/** A component's name and whether it was given one on purpose. */
function nameOf(type: unknown): { name: string; isExplicit: boolean } | null {
  if (!type || typeof type === 'string') return null;
  const t = type as {
    displayName?: string;
    name?: string;
    render?: { displayName?: string; name?: string };
    type?: { displayName?: string; name?: string };
  };
  const explicit = t.displayName ?? t.render?.displayName ?? t.type?.displayName;
  if (explicit) return { name: explicit, isExplicit: true };
  const own = t.name || t.render?.name || t.type?.name;
  return own ? { name: own, isExplicit: false } : null;
}

/** Whether a name from a function's own `name` is worth showing. */
function isMeaningful(name: string): boolean {
  if (PLUMBING.has(name)) return false;
  // Minified (`E`, `Ae2`), lowercase (not a component) or internal (`$`, `_`).
  if (!/^[A-Z][A-Za-z0-9]{2,}$/.test(name)) return false;
  return !/(Provider|Consumer|Context|Root|Styled|Boundary)$/.test(name) && !name.startsWith('Mui');
}

/** The string, number and boolean props a caller wrote, minus the noisy ones. */
function propsOf(fiber: Fiber): Record<string, string> | undefined {
  const props = fiber.memoizedProps;
  if (!props) return undefined;
  const out: Record<string, string> = {};
  let count = 0;
  for (const [key, value] of Object.entries(props)) {
    if (count >= MAX_PROPS) break;
    if (key === 'children' || key === 'className' || key === 'style' || key === 'sx' || key.startsWith('on')) continue;
    if (typeof value === 'string' && value.length <= 60) out[key] = value;
    else if (typeof value === 'number' || typeof value === 'boolean') out[key] = String(value);
    else continue;
    count += 1;
  }
  return count ? out : undefined;
}

/**
 * The named components `element` sits inside, innermost first. A
 * `memo(forwardRef())` shows up as two fibers of one name; the outer one
 * is kept, because it holds the props the caller wrote.
 */
export function componentChain(element: Element): ComponentRef[] {
  const found: (ComponentRef & { fiber: Fiber })[] = [];
  let fiber: Fiber | null;
  try {
    fiber = fiberOf(element);
  } catch {
    // A page that locks down its nodes' properties: no chain, nothing broken.
    return [];
  }
  for (let hops = 0; fiber && hops < 400; fiber = fiber.return, hops += 1) {
    const named = nameOf(fiber.type);
    if (!named) continue;
    if (!named.isExplicit && !isMeaningful(named.name)) continue;
    const last = found[found.length - 1];
    if (last && last.name === named.name) {
      last.fiber = fiber;
      last.props = propsOf(fiber);
      continue;
    }
    if (found.length >= MAX_COMPONENTS) break;
    found.push({ name: named.name, props: propsOf(fiber), fiber });
  }
  return found.map(({ name, props }) => (props ? { name, props } : { name }));
}
