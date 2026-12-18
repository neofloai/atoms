import { REVIEW_HOST_TAG, newId, REVIEW_FORMAT_VERSION, REVIEW_FORMAT } from './chunk-KUCCNV4Q.mjs';
export { REVIEW_FORMAT, REVIEW_FORMAT_VERSION, REVIEW_HOST_TAG } from './chunk-KUCCNV4Q.mjs';
import { Tabs, Tab } from './chunk-ILWWMO33.mjs';
import { Drawer } from './chunk-UWZ6Y6SD.mjs';
import './chunk-5UMBHGPR.mjs';
import { Badge } from './chunk-J5RAZBQB.mjs';
import { neofloThemeOptions, NEOFLO_ICON_DEFAULTS } from './chunk-C7T6WEEU.mjs';
import { SnackbarProvider, useSnackbar } from './chunk-USJHUTWM.mjs';
import './chunk-OZW4W5A3.mjs';
import { CircularProgress } from './chunk-UYKOFLCJ.mjs';
import { Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions } from './chunk-VHVFLO3K.mjs';
import { TextField } from './chunk-QTZ64MKL.mjs';
import './chunk-PBG7R2PW.mjs';
import { Button } from './chunk-CUSQ2NJ7.mjs';
import { Tooltip } from './chunk-2E3T7SNW.mjs';
import { Checkbox } from './chunk-PNB3OGWO.mjs';
import './chunk-2CXBY6JC.mjs';
import './chunk-23OQCHH4.mjs';
import './chunk-PB4JANUG.mjs';
import { ToggleButtonGroup, ToggleButton } from './chunk-DR2LA3SV.mjs';
import { Divider } from './chunk-V23G7EBC.mjs';
import { Tag } from './chunk-NWM4MG2V.mjs';
import { Menu } from './chunk-VGW5Y3A4.mjs';
import { MenuItem } from './chunk-VUKQMXQC.mjs';
import { IconButton } from './chunk-IB2SNZ5D.mjs';
import './chunk-GCR3GWMF.mjs';
import { IconContext, ChatCircleTextIcon, CursorIcon, SquareIcon, CircleIcon, ArrowUpRightIcon, ScribbleIcon, MapPinIcon, NoteIcon, ListBulletsIcon, EyeSlashIcon, EyeIcon, ExportIcon, XIcon, TrashIcon, HeartIcon, QuestionIcon, TextTIcon, BugIcon, PlusCircleIcon, PencilSimpleIcon, FilePdfIcon, FileZipIcon, MarkdownLogoIcon, DotsThreeVerticalIcon, CopyIcon } from './chunk-R646FV3W.mjs';
import './chunk-M6SRSI3J.mjs';
import { Typography } from './chunk-ZVEK77C6.mjs';
import { Stack } from './chunk-XMATPOXD.mjs';
import { Box } from './chunk-UVOLAC6I.mjs';
import { Card } from './chunk-64LY4BCR.mjs';
import './chunk-MK77UKOH.mjs';
import { surface, text, spacing, typography, fontFamilies, fontWeights, border, radius } from './chunk-DMWQFVEP.mjs';
import { createRoot } from 'react-dom/client';
import * as React8 from 'react';
import createCache from '@emotion/cache';
import { CacheProvider } from '@emotion/react';
import ScopedCssBaseline from '@mui/material/ScopedCssBaseline';
import { createTheme, ThemeProvider, useColorScheme } from '@mui/material/styles';
import { jsx, jsxs, Fragment } from 'react/jsx-runtime';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import '@fontsource/dm-mono/400.css';
import '@fontsource/dm-mono/500.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/scope-one/400.css';

var VarsThemeProvider = ThemeProvider;
function SchemeSync({ mode }) {
  const { setMode } = useColorScheme();
  React8.useEffect(() => setMode(mode), [mode, setMode]);
  return null;
}
function ShadowThemeProvider({ shadowRoot, container, mode, children }) {
  const cache = React8.useMemo(() => createCache({ key: "atoms-shadow", container: shadowRoot, prepend: true }), [shadowRoot]);
  const theme = React8.useMemo(
    () => createTheme({
      ...neofloThemeOptions,
      cssVariables: { colorSchemeSelector: "data", rootSelector: ":host" },
      components: {
        ...neofloThemeOptions.components,
        MuiPopover: { defaultProps: { container } },
        // Fixed, not absolute: the host is a zero-size box, and an
        // absolute popper sized inside it wraps after every word.
        MuiPopper: { defaultProps: { container, popperOptions: { strategy: "fixed" } } },
        // A tooltip passes its own popper options, so it needs the same
        // strategy through its popper slot.
        MuiTooltip: { defaultProps: { slotProps: { popper: { popperOptions: { strategy: "fixed" } } } } },
        MuiModal: { defaultProps: { container } }
      }
    }),
    [container]
  );
  return /* @__PURE__ */ jsx(CacheProvider, { value: cache, children: /* @__PURE__ */ jsxs(
    VarsThemeProvider,
    {
      theme,
      defaultMode: mode,
      storageManager: null,
      colorSchemeNode: container,
      disableTransitionOnChange: true,
      children: [
        /* @__PURE__ */ jsx(SchemeSync, { mode }),
        /* @__PURE__ */ jsx(ScopedCssBaseline, { children: /* @__PURE__ */ jsx(IconContext.Provider, { value: NEOFLO_ICON_DEFAULTS, children }) })
      ]
    }
  ) });
}
ShadowThemeProvider.displayName = "ShadowThemeProvider";

// src/review/core/route.ts
var POLL_MS = 250;
function pageKey(path) {
  return path.split(/[?#]/)[0] || "/";
}
function pageTitle(path) {
  const heading2 = document.querySelector("h1");
  const text2 = heading2 instanceof HTMLElement ? heading2.innerText.replace(/\s+/g, " ").trim() : "";
  if (text2) return text2.slice(0, 80);
  return document.title.trim() || path;
}
function currentPage() {
  const path = `${location.pathname}${location.search}`;
  return { path, title: pageTitle(path) };
}
function watchNavigation(onChange) {
  let last = location.href;
  const check = () => {
    if (location.href === last) return;
    last = location.href;
    onChange();
  };
  const timer = window.setInterval(check, POLL_MS);
  window.addEventListener("popstate", check);
  return () => {
    window.clearInterval(timer);
    window.removeEventListener("popstate", check);
  };
}

// src/review/core/vocabulary.ts
var FEEDBACK_TYPES = [
  {
    id: "change",
    role: "primary",
    label: "Change",
    hint: "Something here should be different",
    placeholder: "What should be different, and why?",
    isRanked: true
  },
  {
    id: "add",
    role: "purple",
    label: "Add",
    hint: "Something is missing",
    placeholder: "What did you expect to find here?",
    isRanked: true
  },
  {
    id: "bug",
    role: "error",
    label: "Bug",
    hint: "Something is broken or wrong",
    placeholder: "What happened, and what did you expect?",
    isRanked: true
  },
  {
    id: "wording",
    role: "information",
    label: "Wording",
    hint: "Labels, text or terms",
    placeholder: "Anything to add about the wording? (optional)",
    isRanked: true
  },
  {
    id: "question",
    role: "warning",
    label: "Question",
    hint: "Something is unclear",
    placeholder: "What would you like to know?",
    isRanked: false
  },
  {
    id: "keep",
    role: "success",
    label: "Keep",
    hint: "This works well, leave it as it is",
    placeholder: "What do you like about it?",
    isRanked: false
  }
];
var PRIORITIES = [
  { id: "must", label: "Must have", role: "error" },
  { id: "should", label: "Should have", role: "warning" },
  { id: "could", label: "Nice to have", role: "secondary" }
];
var DEFAULT_PRIORITY = "should";
var DEFAULT_TYPE = "change";
function typeLabel(type) {
  return FEEDBACK_TYPES.find((entry) => entry.id === type)?.label ?? type;
}
function priorityLabel(priority) {
  return PRIORITIES.find((entry) => entry.id === priority)?.label ?? priority;
}
function isRanked(type) {
  return FEEDBACK_TYPES.find((entry) => entry.id === type)?.isRanked ?? true;
}
function typeRole(type) {
  return FEEDBACK_TYPES.find((entry) => entry.id === type)?.role ?? "secondary";
}
function priorityRole(priority) {
  return PRIORITIES.find((entry) => entry.id === priority)?.role ?? "secondary";
}

// src/review/core/export/document.ts
function formatDate(iso) {
  const date = typeof iso === "string" ? new Date(iso) : iso;
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
function reviewTitle(project, meta, now = /* @__PURE__ */ new Date()) {
  return meta.title?.trim() || `${project.name} review, ${formatDate(now)}`;
}
function slug(value) {
  return value.toLowerCase().normalize("NFKD").replace(/[^\w\s-]/g, "").trim().replace(/[\s_-]+/g, "-").slice(0, 40) || "page";
}
function screenshotFile(item) {
  return `screenshots/${String(item.number).padStart(2, "0")}-${slug(item.page.title || item.page.path)}.png`;
}
function groupByPage(items) {
  const groups = /* @__PURE__ */ new Map();
  for (const item of [...items].sort((a, b) => a.number - b.number)) {
    if (item.scope === "app") continue;
    const key = pageKey(item.page.path);
    const group = groups.get(key) ?? { key, page: item.page, items: [] };
    group.items.push(item);
    groups.set(key, group);
  }
  return [...groups.values()];
}
function appItems(items) {
  return items.filter((item) => item.scope === "app").sort((a, b) => a.number - b.number);
}
function countItems(items) {
  const byPriority = Object.fromEntries(PRIORITIES.map((p) => [p.id, 0]));
  const byType = Object.fromEntries(FEEDBACK_TYPES.map((t) => [t.id, 0]));
  for (const item of items) {
    byType[item.type] += 1;
    if (item.priority) byPriority[item.priority] += 1;
  }
  return { total: items.length, byPriority, byType };
}
function buildDocument({ project, meta, items, url, now = /* @__PURE__ */ new Date() }) {
  const groups = groupByPage(items);
  const ordered = [...groups.flatMap((g) => g.items), ...appItems(items)];
  return {
    format: REVIEW_FORMAT,
    version: REVIEW_FORMAT_VERSION,
    project: { ...project, url },
    review: {
      title: reviewTitle(project, meta, now),
      reviewer: meta.reviewer ?? { name: "Reviewer" },
      ...meta.summary?.trim() ? { summary: meta.summary.trim() } : {},
      startedAt: meta.startedAt,
      exportedAt: now.toISOString()
    },
    pages: groups.map((g) => g.page),
    items: ordered.map(
      ({ screenshot, ...item }) => screenshot ? { ...item, screenshot: { width: screenshot.width, height: screenshot.height, marks: screenshot.marks, file: screenshotFile({ ...item}) } } : item
    )
  };
}

// src/review/core/session.ts
var freshMeta = () => ({ startedAt: (/* @__PURE__ */ new Date()).toISOString(), nextNumber: 1 });
var ReviewSession = class {
  constructor(project, openStore) {
    this.project = project;
    this.openStore = openStore;
  }
  project;
  openStore;
  state = { isLoaded: false, isPersistent: true, items: [], meta: freshMeta() };
  listeners = /* @__PURE__ */ new Set();
  urls = /* @__PURE__ */ new Map();
  store = null;
  /** Opens the store and reads what this browser already has for the project. */
  async load() {
    this.store = await this.openStore();
    const stored = await this.store.load(this.project.id);
    this.set({ isLoaded: true, isPersistent: this.store.isPersistent, items: stored.items, meta: stored.meta ?? freshMeta() });
  }
  subscribe = (listener) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };
  getSnapshot = () => this.state;
  set(patch) {
    this.state = { ...this.state, ...patch };
    for (const listener of this.listeners) listener();
  }
  get db() {
    if (!this.store) throw new Error("The review is not loaded yet.");
    return this.store;
  }
  async writeMeta(meta) {
    this.set({ meta });
    await this.db.saveMeta(this.project.id, meta);
  }
  /** Changes the reviewer, title or summary. */
  async updateMeta(patch) {
    await this.writeMeta({ ...this.state.meta, ...patch });
  }
  async touched() {
    await this.writeMeta({ ...this.state.meta, changedAt: (/* @__PURE__ */ new Date()).toISOString() });
  }
  /** Stores a screenshot and returns its id. */
  async saveShot(image) {
    const id = newId();
    await this.db.saveShot(this.project.id, id, image);
    return id;
  }
  /** Forgets a screenshot nobody will use (a cancelled draft, a replaced picture). */
  async discardShot(id) {
    const url = this.urls.get(id);
    if (url) URL.revokeObjectURL(url);
    this.urls.delete(id);
    await this.db.deleteShot(id);
  }
  /** A screenshot's image. */
  async shot(id) {
    return this.db.getShot(id);
  }
  /** An object URL for a screenshot, made once and reused. */
  async shotUrl(id) {
    const known = this.urls.get(id);
    if (known) return known;
    const image = await this.db.getShot(id);
    if (!image) return null;
    const url = URL.createObjectURL(image);
    this.urls.set(id, url);
    return url;
  }
  /** Saves a new item under the next number. */
  async addItem(draft) {
    const now = (/* @__PURE__ */ new Date()).toISOString();
    const item = { ...draft, id: newId(), number: this.state.meta.nextNumber, createdAt: now, updatedAt: now };
    this.set({ items: [...this.state.items, item] });
    await this.db.saveItem(this.project.id, item);
    await this.writeMeta({ ...this.state.meta, nextNumber: item.number + 1, changedAt: now });
    return item;
  }
  /** Changes an item. A screenshot it no longer uses is discarded. */
  async updateItem(id, patch) {
    const before = this.state.items.find((item2) => item2.id === id);
    if (!before) return;
    const item = { ...before, ...patch, updatedAt: (/* @__PURE__ */ new Date()).toISOString() };
    this.set({ items: this.state.items.map((entry) => entry.id === id ? item : entry) });
    await this.db.saveItem(this.project.id, item);
    if (before.screenshot && before.screenshot.id !== item.screenshot?.id) await this.discardShot(before.screenshot.id);
    await this.touched();
  }
  /** Deletes an item and its screenshot. Numbers are not reused, so the numbers in a sent report stay true. */
  async removeItem(id) {
    const item = this.state.items.find((entry) => entry.id === id);
    if (!item) return;
    this.set({ items: this.state.items.filter((entry) => entry.id !== id) });
    await this.db.deleteItem(id);
    if (item.screenshot) await this.discardShot(item.screenshot.id);
    await this.touched();
  }
  /** Whether there are changes the reviewer has not exported. */
  hasUnexportedChanges() {
    const { changedAt, exportedAt } = this.state.meta;
    return this.state.items.length > 0 && !!changedAt && (!exportedAt || changedAt > exportedAt);
  }
  /** Records an export, so closing the tab stops warning. */
  async markExported() {
    await this.writeMeta({ ...this.state.meta, exportedAt: (/* @__PURE__ */ new Date()).toISOString() });
  }
  /** Deletes the whole review: items, screenshots, reviewer and title. */
  async clear() {
    for (const url of this.urls.values()) URL.revokeObjectURL(url);
    this.urls.clear();
    await this.db.clear(this.project.id);
    this.set({ items: [], meta: { ...freshMeta(), reviewer: this.state.meta.reviewer } });
    await this.db.saveMeta(this.project.id, this.state.meta);
  }
};

// src/review/core/store.ts
var DB_NAME = "atoms-review";
var DB_VERSION = 1;
function done(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("IndexedDB request failed"));
  });
}
function finished(tx) {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onabort = () => reject(tx.error ?? new Error("IndexedDB transaction aborted"));
    tx.onerror = () => reject(tx.error ?? new Error("IndexedDB transaction failed"));
  });
}
function openDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      db.createObjectStore("items").createIndex("project", "project");
      db.createObjectStore("shots").createIndex("project", "project");
      db.createObjectStore("meta");
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error("IndexedDB could not be opened"));
    request.onblocked = () => reject(new Error("IndexedDB is blocked by another tab"));
  });
}
async function indexedDbStore() {
  const db = await openDatabase();
  const run = async (stores, mode, work) => {
    const tx = db.transaction(stores, mode);
    work(tx);
    await finished(tx);
  };
  const keysOf = async (store, project) => done(db.transaction(store).objectStore(store).index("project").getAllKeys(project));
  return {
    isPersistent: true,
    async load(project) {
      const tx = db.transaction(["items", "meta"]);
      const [records, meta] = await Promise.all([
        done(tx.objectStore("items").index("project").getAll(project)),
        done(tx.objectStore("meta").get(project))
      ]);
      return { meta: meta ?? null, items: records.map((r) => r.item).sort((a, b) => a.number - b.number) };
    },
    saveItem: (project, item) => run(["items"], "readwrite", (tx) => tx.objectStore("items").put({ project, item }, item.id)),
    deleteItem: (id) => run(["items"], "readwrite", (tx) => tx.objectStore("items").delete(id)),
    saveMeta: (project, meta) => run(["meta"], "readwrite", (tx) => tx.objectStore("meta").put(meta, project)),
    saveShot: (project, id, image) => run(["shots"], "readwrite", (tx) => tx.objectStore("shots").put({ project, image }, id)),
    async getShot(id) {
      const record = await done(db.transaction("shots").objectStore("shots").get(id));
      return record?.image ?? null;
    },
    deleteShot: (id) => run(["shots"], "readwrite", (tx) => tx.objectStore("shots").delete(id)),
    async clear(project) {
      const [items, shots] = await Promise.all([keysOf("items", project), keysOf("shots", project)]);
      await run(["items", "shots", "meta"], "readwrite", (tx) => {
        for (const key of items) tx.objectStore("items").delete(key);
        for (const key of shots) tx.objectStore("shots").delete(key);
        tx.objectStore("meta").delete(project);
      });
    }
  };
}
function memoryStore() {
  const items = /* @__PURE__ */ new Map();
  const shots = /* @__PURE__ */ new Map();
  const metas = /* @__PURE__ */ new Map();
  return {
    isPersistent: false,
    async load(project) {
      const own = [...items.values()].filter((r) => r.project === project).map((r) => structuredClone(r.item));
      return { meta: metas.has(project) ? structuredClone(metas.get(project)) : null, items: own.sort((a, b) => a.number - b.number) };
    },
    async saveItem(project, item) {
      items.set(item.id, { project, item: structuredClone(item) });
    },
    async deleteItem(id) {
      items.delete(id);
    },
    async saveMeta(project, meta) {
      metas.set(project, structuredClone(meta));
    },
    async saveShot(project, id, image) {
      shots.set(id, { project, image });
    },
    async getShot(id) {
      return shots.get(id)?.image ?? null;
    },
    async deleteShot(id) {
      shots.delete(id);
    },
    async clear(project) {
      for (const [id, record] of items) if (record.project === project) items.delete(id);
      for (const [id, record] of shots) if (record.project === project) shots.delete(id);
      metas.delete(project);
    }
  };
}
async function openReviewStore() {
  if (typeof indexedDB === "undefined") return memoryStore();
  try {
    return await indexedDbStore();
  } catch (error) {
    console.warn("Atoms Review: IndexedDB is unavailable, so this review lasts only until the page closes.", error);
    return memoryStore();
  }
}
function useSessionState(session) {
  return React8.useSyncExternalStore(session.subscribe, session.getSnapshot, session.getSnapshot);
}
function useViewportTick(isActive) {
  const [tick, setTick] = React8.useState(0);
  React8.useEffect(() => {
    if (!isActive) return void 0;
    let frame = 0;
    const bump = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setTick((n) => n + 1);
      });
    };
    window.addEventListener("scroll", bump, true);
    window.addEventListener("resize", bump);
    const observer = new MutationObserver(bump);
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", bump, true);
      window.removeEventListener("resize", bump);
      observer.disconnect();
    };
  }, [isActive]);
  return tick;
}
function usePageScheme() {
  const read = () => {
    const root = document.documentElement;
    return root.hasAttribute("data-dark") || root.getAttribute("data-mui-color-scheme") === "dark" || root.classList.contains("dark") ? "dark" : "light";
  };
  const [scheme, setScheme] = React8.useState(read);
  React8.useEffect(() => {
    const observer = new MutationObserver(() => setScheme(read()));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-dark", "data-light", "data-mui-color-scheme"] });
    return () => observer.disconnect();
  }, []);
  return scheme;
}
function isTyping(event) {
  const target = event.composedPath()[0];
  if (!(target instanceof HTMLElement)) return false;
  return target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
}

// src/review/core/fiber.ts
var MAX_COMPONENTS = 6;
var MAX_PROPS = 4;
var PLUMBING = /* @__PURE__ */ new Set([
  "Backdrop",
  "BasePopper",
  "ButtonBase",
  "ClickAwayListener",
  "Collapse",
  "Fade",
  "FilledInput",
  "FocusTrap",
  "FormControl",
  "FormHelperText",
  "FormLabel",
  "GlobalStyles",
  "Grow",
  "IconBase",
  "Input",
  "InputAdornment",
  "InputBase",
  "InputLabel",
  "List",
  "ListItem",
  "ListItemButton",
  "ListItemIcon",
  "ListItemText",
  "MenuList",
  "Modal",
  "NotchedOutline",
  "OutlinedInput",
  "Paper",
  "Popover",
  "Popper",
  "PopperTooltip",
  "Portal",
  "Ripple",
  "ScrollbarSize",
  "SelectInput",
  "Slide",
  "SvgIcon",
  "SwitchBase",
  "TabIndicator",
  "TabScrollButton",
  "TextareaAutosize",
  "TouchRipple",
  "Transition",
  "TransitionGroup",
  "TrapFocus",
  "Typography",
  "Zoom",
  "Await",
  "DataRoutes",
  "DefaultErrorComponent",
  "Outlet",
  "RenderErrorBoundary",
  "RenderedRoute",
  "Router",
  "RouterProvider",
  "Routes",
  "Fragment",
  "Profiler",
  "StrictMode",
  "Suspense"
]);
function fiberOf(node) {
  for (const key of Object.keys(node)) {
    if (key.startsWith("__reactFiber$") || key.startsWith("__reactInternalInstance$")) {
      return node[key];
    }
  }
  return null;
}
function nameOf(type) {
  if (!type || typeof type === "string") return null;
  const t = type;
  const explicit = t.displayName ?? t.render?.displayName ?? t.type?.displayName;
  if (explicit) return { name: explicit, isExplicit: true };
  const own = t.name || t.render?.name || t.type?.name;
  return own ? { name: own, isExplicit: false } : null;
}
function isMeaningful(name) {
  if (PLUMBING.has(name)) return false;
  if (!/^[A-Z][A-Za-z0-9]{2,}$/.test(name)) return false;
  return !/(Provider|Consumer|Context|Root|Styled|Boundary)$/.test(name) && !name.startsWith("Mui");
}
function propsOf(fiber) {
  const props = fiber.memoizedProps;
  if (!props) return void 0;
  const out = {};
  let count = 0;
  for (const [key, value] of Object.entries(props)) {
    if (count >= MAX_PROPS) break;
    if (key === "children" || key === "className" || key === "style" || key === "sx" || key.startsWith("on")) continue;
    if (typeof value === "string" && value.length <= 60) out[key] = value;
    else if (typeof value === "number" || typeof value === "boolean") out[key] = String(value);
    else continue;
    count += 1;
  }
  return count ? out : void 0;
}
function componentChain(element) {
  const found = [];
  let fiber;
  try {
    fiber = fiberOf(element);
  } catch {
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
  return found.map(({ name, props }) => props ? { name, props } : { name });
}

// src/review/core/anchor.ts
var TEXT_LIMIT = 80;
var WORDING_LIMIT = 500;
var SELECTOR_DEPTH = 10;
var MATCH_THRESHOLD = 0.35;
function clip(value, limit) {
  const flat = value.replace(/\s+/g, " ").trim();
  return flat.length > limit ? `${flat.slice(0, limit - 1)}\u2026` : flat;
}
function textOf(element, limit = TEXT_LIMIT) {
  const raw = element instanceof HTMLElement && typeof element.innerText === "string" ? element.innerText : element.textContent;
  return clip(raw ?? "", limit);
}
function wordingOf(element) {
  return textOf(element, WORDING_LIMIT);
}
function boxOf(element) {
  const r = element.getBoundingClientRect();
  return { x: r.left, y: r.top, w: r.width, h: r.height };
}
function boundsOf(points) {
  const xs2 = points.map((p) => p.x);
  const ys = points.map((p) => p.y);
  const x = Math.min(...xs2);
  const y = Math.min(...ys);
  return { x, y, w: Math.max(...xs2) - x, h: Math.max(...ys) - y };
}
function overlap(a, b) {
  const w = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
  const h = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
  if (w <= 0 || h <= 0) return 0;
  const shared = w * h;
  return shared / (a.w * a.h + b.w * b.h - shared);
}
function holds(outer, inner, slack = 6) {
  return outer.x - slack <= inner.x && outer.y - slack <= inner.y && outer.x + outer.w + slack >= inner.x + inner.w && outer.y + outer.h + slack >= inner.y + inner.h;
}
function pageElementAt(x, y) {
  for (const el of document.elementsFromPoint(x, y)) {
    if (el.localName === REVIEW_HOST_TAG) continue;
    if (el === document.documentElement) return document.body;
    let target = el;
    while (target.parentElement && target instanceof SVGElement && target.localName !== "svg") target = target.parentElement;
    if (target.localName === "svg" && target.parentElement) target = target.parentElement;
    return target;
  }
  return null;
}
function ancestry(start) {
  const chain = [];
  for (let el = start; el && el !== document.documentElement; el = el.parentElement) chain.push(el);
  return chain;
}
function elementForShape(kind, points) {
  if (kind === "pin") return pageElementAt(points[0].x, points[0].y);
  if (kind === "arrow") return pageElementAt(points[points.length - 1].x, points[points.length - 1].y);
  const area = boundsOf(points);
  const start = pageElementAt(area.x + area.w / 2, area.y + area.h / 2);
  if (!start) return null;
  const chain = ancestry(start);
  let best = null;
  let bestScore = 0;
  for (const el of chain) {
    const score = overlap(boxOf(el), area);
    if (score > bestScore) {
      best = el;
      bestScore = score;
    }
  }
  if (best && bestScore >= MATCH_THRESHOLD) return best;
  return chain.find((el) => holds(boxOf(el), area)) ?? document.body;
}
function isStableId(id) {
  return /^[A-Za-z][\w-]*$/.test(id) && !/^(mui|:r|r\d|radix|headlessui)/i.test(id) && !/\d{3,}/.test(id);
}
function step(el) {
  const testId = el.getAttribute("data-testid");
  if (testId) return `[data-testid="${CSS.escape(testId)}"]`;
  if (el.id && isStableId(el.id)) return `#${CSS.escape(el.id)}`;
  const muiRoot = [...el.classList].find((c) => /^Mui[A-Za-z]+-root$/.test(c));
  let part = el.localName + (muiRoot ? `.${muiRoot}` : "");
  const parent = el.parentElement;
  if (parent) {
    const same = [...parent.children].filter((s) => s.localName === el.localName);
    if (same.length > 1) part += `:nth-of-type(${same.indexOf(el) + 1})`;
  }
  return part;
}
function selectorFor(element) {
  const parts = [];
  for (let el = element, depth = 0; el && el !== document.documentElement && depth < SELECTOR_DEPTH; el = el.parentElement, depth += 1) {
    parts.unshift(step(el));
    const selector = parts.join(" > ");
    try {
      if (document.querySelectorAll(selector).length === 1) return selector;
    } catch {
    }
    if (parts[0].startsWith("#") || parts[0].startsWith("[data-testid")) break;
  }
  return parts.join(" > ");
}
function anchorFor(element) {
  const label = element.getAttribute("aria-label") ?? element.getAttribute("title") ?? element.getAttribute("placeholder") ?? element.getAttribute("alt") ?? void 0;
  const text2 = textOf(element);
  const anchor = {
    selector: selectorFor(element),
    tag: element.localName,
    components: componentChain(element),
    box: boxOf(element)
  };
  if (text2) anchor.text = text2;
  if (label) anchor.label = clip(label, TEXT_LIMIT);
  const role = element.getAttribute("role");
  if (role) anchor.role = role;
  const testId = element.getAttribute("data-testid");
  if (testId) anchor.testId = testId;
  return anchor;
}
function resolveAnchor(anchor) {
  try {
    const found = document.querySelector(anchor.selector);
    if (found && found.localName === anchor.tag) return found;
  } catch {
  }
  if (anchor.testId) {
    const byTestId = document.querySelector(`[data-testid="${CSS.escape(anchor.testId)}"]`);
    if (byTestId) return byTestId;
  }
  if (!anchor.text) return null;
  const candidates = [...document.querySelectorAll(anchor.tag)].filter(
    (el) => !el.closest(REVIEW_HOST_TAG) && textOf(el) === anchor.text
  );
  if (candidates.length <= 1) return candidates[0] ?? null;
  const inner = anchor.components[0]?.name;
  return candidates.find((el) => componentChain(el)[0]?.name === inner) ?? candidates[0];
}
function anchorTracker(retryMs) {
  const known = /* @__PURE__ */ new Map();
  return {
    find(key, anchor) {
      const last = known.get(key);
      if (last?.element?.isConnected) return last.element;
      const now = performance.now();
      if (last && now - last.at <= retryMs) return null;
      const element = resolveAnchor(anchor);
      known.set(key, { element, at: now });
      return element;
    }
  };
}
function toAnchorSpace(points, box) {
  return points.map((p) => ({ x: p.x - box.x, y: p.y - box.y }));
}
function toViewport(points, drawnOn, now) {
  const sx = drawnOn.w > 0 ? now.w / drawnOn.w : 1;
  const sy = drawnOn.h > 0 ? now.h / drawnOn.h : 1;
  return points.map((p) => ({ x: now.x + p.x * sx, y: now.y + p.y * sy }));
}

// src/review/core/shapes.ts
var STROKE_WIDTH = 3;
var PIN_RADIUS = 7;
var BADGE_RADIUS = 11;
var MIN_DRAG = 6;
var PEN_TOLERANCE = 1.5;
var fmt = (n) => Math.round(n * 10) / 10;
function arrowHead(a, b) {
  const angle = Math.atan2(b.y - a.y, b.x - a.x);
  const length = Math.min(18, Math.hypot(b.x - a.x, b.y - a.y) / 2);
  const spread = Math.PI / 7;
  return [
    { x: b.x - length * Math.cos(angle - spread), y: b.y - length * Math.sin(angle - spread) },
    { x: b.x - length * Math.cos(angle + spread), y: b.y - length * Math.sin(angle + spread) }
  ];
}
function smooth(points) {
  if (points.length < 3) return points.map((p, i) => `${i ? "L" : "M"}${fmt(p.x)} ${fmt(p.y)}`).join(" ");
  let d = `M${fmt(points[0].x)} ${fmt(points[0].y)}`;
  for (let i = 1; i < points.length - 1; i += 1) {
    const mid = { x: (points[i].x + points[i + 1].x) / 2, y: (points[i].y + points[i + 1].y) / 2 };
    d += ` Q${fmt(points[i].x)} ${fmt(points[i].y)} ${fmt(mid.x)} ${fmt(mid.y)}`;
  }
  const last = points[points.length - 1];
  return `${d} L${fmt(last.x)} ${fmt(last.y)}`;
}
function shapePath(kind, points) {
  if (kind === "pin") {
    const { x: x2, y: y2 } = points[0];
    const r = PIN_RADIUS;
    return { d: `M${fmt(x2 - r)} ${fmt(y2)} A${r} ${r} 0 1 0 ${fmt(x2 + r)} ${fmt(y2)} A${r} ${r} 0 1 0 ${fmt(x2 - r)} ${fmt(y2)} Z`, isFilled: true };
  }
  if (kind === "arrow") {
    const a = points[0];
    const b = points[points.length - 1];
    const [l, r] = arrowHead(a, b);
    return {
      d: `M${fmt(a.x)} ${fmt(a.y)} L${fmt(b.x)} ${fmt(b.y)} M${fmt(l.x)} ${fmt(l.y)} L${fmt(b.x)} ${fmt(b.y)} L${fmt(r.x)} ${fmt(r.y)}`,
      isFilled: false
    };
  }
  if (kind === "pen") return { d: smooth(points), isFilled: false };
  const { x, y, w, h } = boundsOf(points);
  if (kind === "rect") {
    return { d: `M${fmt(x)} ${fmt(y)} H${fmt(x + w)} V${fmt(y + h)} H${fmt(x)} Z`, isFilled: true };
  }
  const rx = w / 2;
  const ry = h / 2;
  const cx = x + rx;
  const cy = y + ry;
  return {
    d: `M${fmt(cx - rx)} ${fmt(cy)} A${fmt(rx)} ${fmt(ry)} 0 1 0 ${fmt(cx + rx)} ${fmt(cy)} A${fmt(rx)} ${fmt(ry)} 0 1 0 ${fmt(cx - rx)} ${fmt(cy)} Z`,
    isFilled: true
  };
}
function badgeAnchor(kind, points) {
  if (kind === "pin") return { x: points[0].x + PIN_RADIUS + 4, y: points[0].y - PIN_RADIUS - 4 };
  if (kind === "arrow" || kind === "pen") return points[0];
  const { x, y } = boundsOf(points);
  return { x, y };
}
function dragPoints(kind, start, end, isConstrained) {
  if (!isConstrained || kind === "pen" || kind === "pin") return [start, end];
  if (kind === "arrow") {
    const angle = Math.round(Math.atan2(end.y - start.y, end.x - start.x) / (Math.PI / 4)) * (Math.PI / 4);
    const length = Math.hypot(end.x - start.x, end.y - start.y);
    return [start, { x: start.x + length * Math.cos(angle), y: start.y + length * Math.sin(angle) }];
  }
  const side = Math.max(Math.abs(end.x - start.x), Math.abs(end.y - start.y));
  return [start, { x: start.x + Math.sign(end.x - start.x || 1) * side, y: start.y + Math.sign(end.y - start.y || 1) * side }];
}
function segmentDistance(p, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = dx * dx + dy * dy;
  const t = length ? Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / length)) : 0;
  const x = a.x + t * dx - p.x;
  const y = a.y + t * dy - p.y;
  return x * x + y * y;
}
function simplify(points, tolerance = PEN_TOLERANCE) {
  if (points.length <= 2) return [...points];
  const keep = new Uint8Array(points.length);
  keep[0] = 1;
  keep[points.length - 1] = 1;
  const stack = [[0, points.length - 1]];
  const limit = tolerance * tolerance;
  while (stack.length) {
    const [first, last] = stack.pop();
    let index = -1;
    let furthest = limit;
    for (let i = first + 1; i < last; i += 1) {
      const distance = segmentDistance(points[i], points[first], points[last]);
      if (distance > furthest) {
        furthest = distance;
        index = i;
      }
    }
    if (index !== -1) {
      keep[index] = 1;
      stack.push([first, index], [index, last]);
    }
  }
  return points.filter((_, i) => keep[i]);
}

// src/review/ui/draft.ts
function drawnShape(kind, viewportPoints) {
  const points = kind === "pen" ? simplify(viewportPoints) : [...viewportPoints];
  const element = elementForShape(kind, points) ?? document.body;
  const anchor = anchorFor(element);
  const shape = { kind, points: toAnchorSpace(points, anchor.box), anchor };
  if (kind === "arrow") {
    const tail = pageElementAt(points[0].x, points[0].y);
    if (tail && tail !== element) shape.from = anchorFor(tail);
  }
  return { shape, element };
}
function marksNow(shapes) {
  const marks = [];
  for (const { shape, element } of shapes) {
    if (!element?.isConnected) continue;
    marks.push({ kind: shape.kind, points: toViewport(shape.points, shape.anchor.box, boxOf(element)) });
  }
  return marks;
}
function newDraft(scope, shapes = []) {
  return { scope, shapes, type: DEFAULT_TYPE, priority: DEFAULT_PRIORITY, comment: "", isScreenshotOn: true, page: currentPage() };
}
function withShape(draft, added) {
  return { ...draft, shapes: [...draft.shapes, added] };
}
function withType(draft, type) {
  if (type !== "wording" || draft.wording) return { ...draft, type };
  const element = draft.shapes[0]?.element;
  return { ...draft, type, wording: { current: element ? wordingOf(element) : "", suggested: "" } };
}
function draftFromItem(item) {
  return {
    editingId: item.id,
    number: item.number,
    scope: item.scope,
    shapes: item.shapes.map((shape) => ({ shape, element: resolveAnchor(shape.anchor) })),
    type: item.type,
    priority: item.priority ?? DEFAULT_PRIORITY,
    comment: item.comment,
    wording: item.wording,
    isScreenshotOn: !!item.screenshot,
    shot: item.screenshot,
    page: item.page
  };
}
function canSave(draft) {
  if (draft.type === "wording" && draft.wording?.suggested.trim()) return true;
  return draft.comment.trim().length > 0 || draft.scope === "element" && draft.type === "keep";
}
function itemFromDraft(draft) {
  const item = {
    scope: draft.scope,
    type: draft.type,
    comment: draft.comment.trim(),
    page: draft.page,
    shapes: draft.scope === "element" ? draft.shapes.map((s) => s.shape) : [],
    context: {
      viewport: { width: window.innerWidth, height: window.innerHeight },
      colorMode: document.documentElement.hasAttribute("data-dark") ? "dark" : "light",
      userAgent: navigator.userAgent
    }
  };
  if (isRanked(draft.type)) item.priority = draft.priority;
  if (draft.type === "wording" && draft.wording) item.wording = { current: draft.wording.current.trim(), suggested: draft.wording.suggested.trim() };
  return item;
}

// src/review/ui/tools.ts
var TOOLS = [
  { id: "browse", label: "Browse the app", key: "V", icon: CursorIcon },
  { id: "rect", label: "Rectangle", key: "R", icon: SquareIcon },
  { id: "ellipse", label: "Circle", key: "O", icon: CircleIcon },
  { id: "arrow", label: "Arrow", key: "A", icon: ArrowUpRightIcon },
  { id: "pen", label: "Pen", key: "D", icon: ScribbleIcon },
  { id: "pin", label: "Pin", key: "P", icon: MapPinIcon },
  { id: "note", label: "Note on the page", key: "N", icon: NoteIcon }
];
var FIRST_TOOL = "rect";
function isDrawingTool(tool) {
  return tool !== "browse" && tool !== "note";
}
var TYPE_ICONS = {
  change: PencilSimpleIcon,
  add: PlusCircleIcon,
  bug: BugIcon,
  wording: TextTIcon,
  question: QuestionIcon,
  keep: HeartIcon
};
function TypePicker({ value, onChange }) {
  return /* @__PURE__ */ jsx(Box, { role: "radiogroup", "aria-label": "Kind of feedback", sx: { display: "flex", flexWrap: "wrap", gap: 0.75 }, children: FEEDBACK_TYPES.map((type) => {
    const Glyph = TYPE_ICONS[type.id];
    return /* @__PURE__ */ jsx(
      ToggleButton,
      {
        value: type.id,
        size: "sm",
        color: "primary",
        selected: value === type.id,
        role: "radio",
        "aria-checked": value === type.id,
        onChange: () => onChange(type.id),
        children: /* @__PURE__ */ jsxs(Stack, { direction: "row", spacing: 0.5, sx: { alignItems: "center" }, children: [
          /* @__PURE__ */ jsx(Glyph, { size: 16 }),
          /* @__PURE__ */ jsx("span", { children: type.label })
        ] })
      },
      type.id
    );
  }) });
}
TypePicker.displayName = "TypePicker";
function PriorityPicker({ value, onChange }) {
  return /* @__PURE__ */ jsxs(Stack, { spacing: 0.5, children: [
    /* @__PURE__ */ jsx(Typography, { variant: "caption", color: "text.secondary", children: "How much does it matter?" }),
    /* @__PURE__ */ jsx(
      ToggleButtonGroup,
      {
        exclusive: true,
        appearance: "segmented",
        value,
        onChange: (_, next) => next && onChange(next),
        "aria-label": "Priority",
        children: PRIORITIES.map((priority) => /* @__PURE__ */ jsx(ToggleButton, { value: priority.id, children: priority.label }, priority.id))
      }
    )
  ] });
}
PriorityPicker.displayName = "PriorityPicker";
function ScopePicker({ value, onChange }) {
  return /* @__PURE__ */ jsxs(
    ToggleButtonGroup,
    {
      exclusive: true,
      appearance: "segmented",
      value,
      onChange: (_, next) => next && onChange(next),
      "aria-label": "What the note is about",
      children: [
        /* @__PURE__ */ jsx(ToggleButton, { value: "page", children: "This page" }),
        /* @__PURE__ */ jsx(ToggleButton, { value: "app", children: "Whole app" })
      ]
    }
  );
}
ScopePicker.displayName = "ScopePicker";
var WIDTH = 360;
var GAP = 12;
var MARGIN = 12;
var TOOLBAR_ROOM = 72;
function place(near, height) {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const clampTop = (top) => Math.max(TOOLBAR_ROOM, Math.min(top, vh - height - MARGIN));
  if (!near) return { left: (vw - WIDTH) / 2, top: TOOLBAR_ROOM };
  if (near.x + near.w + GAP + WIDTH + MARGIN <= vw) return { left: near.x + near.w + GAP, top: clampTop(near.y) };
  if (near.x - GAP - WIDTH >= MARGIN) return { left: near.x - GAP - WIDTH, top: clampTop(near.y) };
  const left = Math.max(MARGIN, Math.min(near.x, vw - WIDTH - MARGIN));
  const below = near.y + near.h + GAP;
  return { left, top: below + height + MARGIN <= vh ? below : clampTop(near.y - height - GAP) };
}
function Composer({ draft, near, isCapturing, isSaving, onChange, onSave, onCancel, onDelete }) {
  const cardRef = React8.useRef(null);
  const [height, setHeight] = React8.useState(320);
  const info = FEEDBACK_TYPES.find((t) => t.id === draft.type) ?? FEEDBACK_TYPES[0];
  const isSavable = canSave(draft);
  React8.useLayoutEffect(() => {
    const card = cardRef.current;
    if (!card || typeof ResizeObserver === "undefined") return void 0;
    const observer = new ResizeObserver(() => setHeight(card.offsetHeight));
    observer.observe(card);
    return () => observer.disconnect();
  }, []);
  const handleKeyDown = (event) => {
    if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
      event.preventDefault();
      if (isSavable) onSave();
      return;
    }
    if (event.key === "Escape") {
      event.stopPropagation();
      if (!draft.comment.trim() && !draft.wording?.suggested.trim()) onCancel();
      return;
    }
    const index = Number(event.key) - 1;
    if (!isTyping(event.nativeEvent) && index >= 0 && index < FEEDBACK_TYPES.length) onChange(withType(draft, FEEDBACK_TYPES[index].id));
  };
  const { left, top } = place(near, height);
  const isNote = draft.scope !== "element";
  const title = draft.editingId ? `Item ${draft.number}` : isNote ? "Note" : "New feedback";
  return /* @__PURE__ */ jsx(Box, { ref: cardRef, onKeyDown: handleKeyDown, sx: { position: "fixed", left, top, width: WIDTH, pointerEvents: "auto", borderRadius: `${radius.lg}px`, boxShadow: 12 }, children: /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsxs(Stack, { spacing: 1.5, sx: { p: 2 }, children: [
    /* @__PURE__ */ jsxs(Stack, { direction: "row", spacing: 1, sx: { alignItems: "flex-start" }, children: [
      /* @__PURE__ */ jsxs(Box, { sx: { flex: 1, minWidth: 0 }, children: [
        /* @__PURE__ */ jsx(Typography, { variant: "h6", children: title }),
        /* @__PURE__ */ jsx(Typography, { variant: "caption", color: "text.secondary", noWrap: true, component: "p", children: draft.scope === "app" ? "The whole app" : draft.page.title })
      ] }),
      /* @__PURE__ */ jsx(IconButton, { variant: "secondary", appearance: "text", size: "sm", "aria-label": "Cancel", onClick: onCancel, children: /* @__PURE__ */ jsx(XIcon, { size: 16 }) })
    ] }),
    /* @__PURE__ */ jsx(TypePicker, { value: draft.type, onChange: (type) => onChange(withType(draft, type)) }),
    /* @__PURE__ */ jsx(Typography, { variant: "caption", color: "text.secondary", children: info.hint }),
    draft.type === "wording" && draft.wording && /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(
        TextField,
        {
          label: "Text now",
          multiline: true,
          maxRows: 3,
          value: draft.wording.current,
          onChange: (event) => onChange({ ...draft, wording: { ...draft.wording, current: event.target.value } })
        }
      ),
      /* @__PURE__ */ jsx(
        TextField,
        {
          label: "Text wanted",
          multiline: true,
          maxRows: 3,
          autoFocus: true,
          value: draft.wording.suggested,
          onChange: (event) => onChange({ ...draft, wording: { ...draft.wording, suggested: event.target.value } })
        }
      )
    ] }),
    /* @__PURE__ */ jsx(
      TextField,
      {
        multiline: true,
        minRows: 3,
        maxRows: 8,
        autoFocus: draft.type !== "wording",
        placeholder: info.placeholder,
        value: draft.comment,
        onChange: (event) => onChange({ ...draft, comment: event.target.value }),
        label: "Feedback"
      }
    ),
    isRanked(draft.type) && /* @__PURE__ */ jsx(PriorityPicker, { value: draft.priority, onChange: (priority) => onChange({ ...draft, priority }) }),
    isNote && /* @__PURE__ */ jsx(ScopePicker, { value: draft.scope, onChange: (scope) => onChange({ ...draft, scope }) }),
    !isNote && !draft.editingId && /* @__PURE__ */ jsx(Typography, { variant: "caption", color: "text.secondary", children: "Draw again to add another shape to this item." }),
    /* @__PURE__ */ jsxs(Stack, { direction: "row", spacing: 1, sx: { alignItems: "center" }, children: [
      /* @__PURE__ */ jsx(
        Checkbox,
        {
          label: "Screenshot",
          checked: draft.isScreenshotOn,
          onChange: (_, checked) => onChange({ ...draft, isScreenshotOn: checked })
        }
      ),
      isCapturing && draft.isScreenshotOn && /* @__PURE__ */ jsx(CircularProgress, { size: 14, "aria-label": "Taking the screenshot" }),
      /* @__PURE__ */ jsx(Box, { sx: { flex: 1 } }),
      onDelete && /* @__PURE__ */ jsx(Tooltip, { title: "Delete this item", children: /* @__PURE__ */ jsx(IconButton, { variant: "error", appearance: "text", size: "sm", "aria-label": "Delete this item", onClick: onDelete, children: /* @__PURE__ */ jsx(TrashIcon, { size: 16 }) }) }),
      /* @__PURE__ */ jsx(Button, { variant: "secondary", appearance: "text", size: "sm", onClick: onCancel, children: "Cancel" }),
      /* @__PURE__ */ jsx(Tooltip, { title: "\u2318 Enter", describeChild: true, children: /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Button, { variant: "primary", size: "sm", disabled: !isSavable, loading: isSaving, onClick: onSave, children: "Save" }) }) })
    ] })
  ] }) }) });
}
Composer.displayName = "Composer";
function ShapePaths({ marks, isEmphasized = false }) {
  return /* @__PURE__ */ jsx(Fragment, { children: marks.map((mark, index) => {
    const { d, isFilled } = shapePath(mark.kind, mark.points);
    const isPin = mark.kind === "pin";
    return /* @__PURE__ */ jsx(
      "path",
      {
        d,
        "data-pin": isPin || void 0,
        fill: isFilled ? "currentColor" : "none",
        fillOpacity: isPin ? 1 : isEmphasized ? 0.2 : 0.12,
        stroke: "currentColor",
        strokeWidth: isPin ? 2 : STROKE_WIDTH + (isEmphasized ? 1 : 0),
        strokeLinecap: "round",
        strokeLinejoin: "round"
      },
      index
    );
  }) });
}
ShapePaths.displayName = "ShapePaths";
function DrawLayer({ tool, onDrawn }) {
  const [stroke, setStroke] = React8.useState(null);
  const strokeRef = React8.useRef(null);
  const update = (next) => {
    strokeRef.current = next;
    setStroke(next);
  };
  React8.useEffect(() => {
    if (!stroke) return void 0;
    const onKey = (event) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        update(null);
      }
    };
    window.addEventListener("keydown", onKey, true);
    return () => window.removeEventListener("keydown", onKey, true);
  }, [stroke]);
  const handlePointerDown = (event) => {
    if (event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const start = { x: event.clientX, y: event.clientY };
    update({ start, points: [start, start] });
  };
  const handlePointerMove = (event) => {
    const current = strokeRef.current;
    if (!current) return;
    const at = { x: event.clientX, y: event.clientY };
    if (tool === "pen") {
      const last = current.points[current.points.length - 1];
      if (Math.hypot(at.x - last.x, at.y - last.y) < 2) return;
      update({ ...current, points: [...current.points, at] });
      return;
    }
    update({ ...current, points: dragPoints(tool, current.start, at, event.shiftKey) });
  };
  const handlePointerUp = (event) => {
    const current = strokeRef.current;
    update(null);
    if (!current) return;
    const end = { x: event.clientX, y: event.clientY };
    const travelled = Math.max(...current.points.map((p) => Math.hypot(p.x - current.start.x, p.y - current.start.y)));
    if (tool === "pin" || travelled < MIN_DRAG) {
      onDrawn("pin", [end]);
      return;
    }
    onDrawn(tool, current.points);
  };
  const live = stroke && tool !== "pin" ? [{ kind: tool, points: stroke.points }] : [];
  return /* @__PURE__ */ jsx(
    Box,
    {
      onPointerDown: handlePointerDown,
      onPointerMove: handlePointerMove,
      onPointerUp: handlePointerUp,
      onPointerCancel: () => update(null),
      sx: { position: "fixed", inset: 0, pointerEvents: "auto", cursor: "crosshair", touchAction: "none", userSelect: "none" },
      children: /* @__PURE__ */ jsx(Box, { component: "svg", width: "100%", height: "100%", sx: { display: "block", color: "primary.main", overflow: "visible" }, children: /* @__PURE__ */ jsx(ShapePaths, { marks: live, isEmphasized: true }) })
    }
  );
}
DrawLayer.displayName = "DrawLayer";
var FORMATS = [
  {
    id: "pdf",
    icon: FilePdfIcon,
    title: "PDF report",
    body: 'For your team: a cover with the totals, then every item with its screenshot, page by page. Choose "Save as PDF" when the print window opens.',
    action: "Open report"
  },
  {
    id: "zip",
    icon: FileZipIcon,
    title: "File for the developers",
    body: "A zip with every item, its screenshot and where it is in the app, ready to hand to Claude Code to make the changes.",
    action: "Download .zip"
  },
  {
    id: "markdown",
    icon: MarkdownLogoIcon,
    title: "Copy as text",
    body: "Every item as a list, to paste into an email or Slack. No screenshots.",
    action: "Copy"
  }
];
function ExportDialog({ open, meta, items, defaultTitle, busy, onMeta, onExport, onClose }) {
  const counts = countItems(items);
  const reviewer = meta.reviewer ?? { name: "" };
  return /* @__PURE__ */ jsxs(Dialog, { open, onClose, fullWidth: true, maxWidth: "sm", children: [
    /* @__PURE__ */ jsx(DialogTitle, { subtitle: `${items.length === 1 ? "1 item" : `${items.length} items`} on ${new Set(items.map((i) => i.page.path.split("?")[0])).size} pages`, onClose, children: "Export the review" }),
    /* @__PURE__ */ jsx(DialogContent, { children: /* @__PURE__ */ jsxs(Stack, { spacing: 2.5, children: [
      /* @__PURE__ */ jsxs(Stack, { direction: "row", spacing: 0.75, useFlexGap: true, sx: { flexWrap: "wrap" }, children: [
        PRIORITIES.map((p) => counts.byPriority[p.id] ? /* @__PURE__ */ jsx(Tag, { size: "md", variant: p.role, label: `${counts.byPriority[p.id]} ${p.label.toLowerCase()}` }, p.id) : null),
        counts.byType.question ? /* @__PURE__ */ jsx(Tag, { size: "md", variant: "warning", appearance: "outline", label: `${counts.byType.question} questions` }) : null,
        counts.byType.keep ? /* @__PURE__ */ jsx(Tag, { size: "md", variant: "success", appearance: "outline", label: `${counts.byType.keep} to keep` }) : null
      ] }),
      /* @__PURE__ */ jsxs(Stack, { direction: "row", spacing: 1.5, children: [
        /* @__PURE__ */ jsx(TextField, { label: "Your name", value: reviewer.name, onChange: (event) => onMeta({ reviewer: { ...reviewer, name: event.target.value } }), sx: { flex: 1 } }),
        /* @__PURE__ */ jsx(TextField, { label: "Company", value: reviewer.company ?? "", onChange: (event) => onMeta({ reviewer: { ...reviewer, company: event.target.value } }), sx: { flex: 1 } })
      ] }),
      /* @__PURE__ */ jsx(TextField, { label: "Title", placeholder: defaultTitle, value: meta.title ?? "", onChange: (event) => onMeta({ title: event.target.value }) }),
      /* @__PURE__ */ jsx(
        TextField,
        {
          label: "Overall notes",
          placeholder: "Your overall impression, and what matters most to you",
          multiline: true,
          minRows: 3,
          maxRows: 8,
          value: meta.summary ?? "",
          onChange: (event) => onMeta({ summary: event.target.value })
        }
      ),
      /* @__PURE__ */ jsx(Stack, { spacing: 1, children: FORMATS.map((format) => {
        const Glyph = format.icon;
        return /* @__PURE__ */ jsxs(
          Stack,
          {
            direction: "row",
            spacing: 1.5,
            sx: { alignItems: "center", p: 1.5, border: 1, borderColor: "divider", borderRadius: `${radius.md}px` },
            children: [
              /* @__PURE__ */ jsx(Box, { sx: { color: "primary.main", display: "flex" }, children: /* @__PURE__ */ jsx(Glyph, {}) }),
              /* @__PURE__ */ jsxs(Box, { sx: { flex: 1 }, children: [
                /* @__PURE__ */ jsx(Typography, { variant: "body1", weight: "medium", children: format.title }),
                /* @__PURE__ */ jsx(Typography, { variant: "body2", color: "text.secondary", children: format.body })
              ] }),
              /* @__PURE__ */ jsx(
                Button,
                {
                  variant: format.id === "pdf" ? "primary" : "secondary",
                  appearance: format.id === "pdf" ? "contained" : "outline",
                  size: "sm",
                  loading: busy === format.id,
                  disabled: !items.length || busy !== null && busy !== format.id,
                  onClick: () => onExport(format.id),
                  sx: { flex: "none" },
                  children: format.action
                }
              )
            ]
          },
          format.id
        );
      }) })
    ] }) })
  ] });
}
ExportDialog.displayName = "ExportDialog";
function Launcher({ count, onOpen }) {
  return /* @__PURE__ */ jsx(Box, { sx: { position: "fixed", right: spacing.component.md, bottom: spacing.component.md, pointerEvents: "auto", borderRadius: `${radius.sm}px`, boxShadow: 12 }, children: /* @__PURE__ */ jsx(Button, { variant: "primary", startIcon: /* @__PURE__ */ jsx(ChatCircleTextIcon, { size: 18 }), onClick: onOpen, children: count ? `Review \xB7 ${count}` : "Review" }) });
}
Launcher.displayName = "Launcher";
var RETRY_MS = 500;
function usePlacedItems(items, tick) {
  const [tracker] = React8.useState(() => anchorTracker(RETRY_MS));
  return React8.useMemo(() => {
    const placed = [];
    const missing = /* @__PURE__ */ new Set();
    for (const item of items) {
      if (item.scope !== "element") continue;
      const marks = [];
      item.shapes.forEach((shape, index) => {
        const element = tracker.find(`${item.id}:${index}`, shape.anchor);
        if (!element) return;
        const box = boxOf(element);
        if (box.w === 0 && box.h === 0) return;
        marks.push({ kind: shape.kind, points: toViewport(shape.points, shape.anchor.box, box) });
      });
      if (marks.length) placed.push({ item, marks });
      else missing.add(item.id);
    }
    return { placed, missing };
  }, [items, tick, tracker]);
}
function Markers({ placed, highlightId, onOpen }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Box, { component: "svg", width: "100%", height: "100%", sx: { position: "fixed", inset: 0, color: "primary.main", pointerEvents: "none", overflow: "visible", "& [data-pin]": { stroke: "background.paper" } }, children: placed.map(({ item, marks }) => /* @__PURE__ */ jsx("g", { opacity: highlightId && highlightId !== item.id ? 0.35 : 1, children: /* @__PURE__ */ jsx(ShapePaths, { marks, isEmphasized: highlightId === item.id }) }, item.id)) }),
    placed.map(({ item, marks }) => {
      const at = badgeAnchor(marks[0].kind, marks[0].points);
      const preview = item.comment.trim() || item.wording?.suggested || typeLabel(item.type);
      return /* @__PURE__ */ jsx(Tooltip, { title: `${typeLabel(item.type)}: ${preview.slice(0, 120)}`, placement: "top", children: /* @__PURE__ */ jsx(
        Box,
        {
          component: "button",
          type: "button",
          "aria-label": `Open item ${item.number}`,
          onClick: () => onOpen(item),
          sx: {
            position: "fixed",
            left: at.x - BADGE_RADIUS,
            top: at.y - BADGE_RADIUS,
            width: BADGE_RADIUS * 2,
            height: BADGE_RADIUS * 2,
            p: 0,
            borderRadius: "50%",
            border: 2,
            borderColor: "background.paper",
            bgcolor: "primary.main",
            color: "primary.contrastText",
            typography: "caption",
            fontWeight: fontWeights.semibold,
            cursor: "pointer",
            pointerEvents: "auto",
            boxShadow: 2,
            transform: highlightId === item.id ? "scale(1.25)" : "none",
            transition: (theme) => theme.transitions.create("transform", { duration: theme.transitions.duration.shortest })
          },
          children: item.number
        }
      ) }, item.id);
    })
  ] });
}
Markers.displayName = "Markers";
function useShotUrl(session, id) {
  const [loaded, setLoaded] = React8.useState(null);
  React8.useEffect(() => {
    if (!id) return void 0;
    let isCurrent = true;
    void session.shotUrl(id).then((url) => {
      if (isCurrent) setLoaded({ id, url });
    });
    return () => {
      isCurrent = false;
    };
  }, [session, id]);
  return id && loaded?.id === id ? loaded.url : null;
}
function PanelItem({ item, session, isMissing, onHover, onGo, onEdit, onCopy, onDelete }) {
  const [menuAnchor, setMenuAnchor] = React8.useState(null);
  const thumbnail = useShotUrl(session, item.screenshot?.id);
  const words = item.comment.trim() || (item.wording ? `"${item.wording.current}" to "${item.wording.suggested}"` : "(no comment)");
  const closeMenu = () => setMenuAnchor(null);
  return /* @__PURE__ */ jsxs(
    Box,
    {
      role: "button",
      tabIndex: 0,
      onClick: () => onGo(item),
      onKeyDown: (event) => {
        if (event.key === "Enter") onGo(item);
      },
      onMouseEnter: () => onHover(item.id),
      onMouseLeave: () => onHover(null),
      sx: {
        display: "flex",
        gap: 1.5,
        p: 1.5,
        borderRadius: `${radius.md}px`,
        cursor: "pointer",
        "&:hover, &:focus-visible": { bgcolor: "action.hover", outline: "none" }
      },
      children: [
        /* @__PURE__ */ jsx(
          Box,
          {
            sx: {
              flex: "none",
              width: 22,
              height: 22,
              borderRadius: "50%",
              bgcolor: "primary.main",
              color: "primary.contrastText",
              typography: "caption",
              fontWeight: fontWeights.semibold,
              display: "grid",
              placeItems: "center"
            },
            children: item.number
          }
        ),
        /* @__PURE__ */ jsxs(Stack, { spacing: 0.75, sx: { flex: 1, minWidth: 0 }, children: [
          /* @__PURE__ */ jsxs(Stack, { direction: "row", spacing: 0.5, useFlexGap: true, sx: { flexWrap: "wrap" }, children: [
            /* @__PURE__ */ jsx(Tag, { size: "sm", variant: typeRole(item.type), label: typeLabel(item.type) }),
            isRanked(item.type) && item.priority && /* @__PURE__ */ jsx(Tag, { size: "sm", variant: priorityRole(item.priority), appearance: "outline", label: priorityLabel(item.priority) })
          ] }),
          /* @__PURE__ */ jsx(Typography, { variant: "body2", sx: { display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden", wordBreak: "break-word" }, children: words }),
          isMissing && /* @__PURE__ */ jsx(Typography, { variant: "caption", color: "text.secondary", children: "Not on the page now. The screenshot shows where it was." })
        ] }),
        thumbnail && /* @__PURE__ */ jsx(
          Box,
          {
            component: "img",
            src: thumbnail,
            alt: "",
            sx: { flex: "none", width: 64, height: 44, objectFit: "cover", objectPosition: "top left", borderRadius: `${radius.xs}px`, border: 1, borderColor: "divider" }
          }
        ),
        /* @__PURE__ */ jsxs(Box, { onClick: (event) => event.stopPropagation(), sx: { flex: "none" }, children: [
          /* @__PURE__ */ jsx(IconButton, { variant: "secondary", appearance: "text", size: "sm", "aria-label": `Actions for item ${item.number}`, onClick: (event) => setMenuAnchor(event.currentTarget), children: /* @__PURE__ */ jsx(DotsThreeVerticalIcon, { size: 16 }) }),
          /* @__PURE__ */ jsxs(Menu, { anchorEl: menuAnchor, open: !!menuAnchor, onClose: closeMenu, children: [
            /* @__PURE__ */ jsxs(MenuItem, { onClick: () => {
              closeMenu();
              onEdit(item);
            }, children: [
              /* @__PURE__ */ jsx(PencilSimpleIcon, { size: 16 }),
              "Edit"
            ] }),
            /* @__PURE__ */ jsxs(MenuItem, { onClick: () => {
              closeMenu();
              onCopy(item);
            }, children: [
              /* @__PURE__ */ jsx(CopyIcon, { size: 16 }),
              "Copy for Claude"
            ] }),
            /* @__PURE__ */ jsxs(MenuItem, { variant: "error", onClick: () => {
              closeMenu();
              onDelete(item);
            }, children: [
              /* @__PURE__ */ jsx(TrashIcon, { size: 16 }),
              "Delete"
            ] })
          ] })
        ] })
      ]
    }
  );
}
PanelItem.displayName = "PanelItem";
function Panel({ open, session, items, pageNow, missing, onClose, onHover, onGo, onEdit, onCopy, onDelete, onExport, onClear }) {
  const [tab, setTab] = React8.useState("page");
  const [types, setTypes] = React8.useState([]);
  const shown = types.length ? items.filter((item) => types.includes(item.type)) : items;
  const onThisPage = shown.filter((item) => item.scope !== "app" && pageKey(item.page.path) === pageNow);
  const groups = tab === "all" ? [...groupByPage(shown).map((g) => ({ title: g.page.title, items: g.items })), { title: "Whole app", items: appItems(shown) }].filter((g) => g.items.length) : [{ title: "", items: onThisPage }];
  const isEmpty = groups.every((g) => g.items.length === 0);
  const row = (item) => /* @__PURE__ */ jsx(
    PanelItem,
    {
      item,
      session,
      isMissing: item.scope === "element" && pageKey(item.page.path) === pageNow && missing.has(item.id),
      onHover,
      onGo,
      onEdit,
      onCopy,
      onDelete
    },
    item.id
  );
  return /* @__PURE__ */ jsx(Box, { sx: { pointerEvents: "auto" }, children: /* @__PURE__ */ jsx(Drawer, { anchor: "right", variant: "persistent", size: "md", open, children: /* @__PURE__ */ jsxs(Stack, { sx: { height: "100%" }, children: [
    /* @__PURE__ */ jsxs(Stack, { direction: "row", spacing: 1, sx: { alignItems: "center", px: 2, pt: 2, pb: 1 }, children: [
      /* @__PURE__ */ jsxs(Box, { sx: { flex: 1 }, children: [
        /* @__PURE__ */ jsx(Typography, { variant: "h6", children: "Feedback" }),
        /* @__PURE__ */ jsxs(Typography, { variant: "caption", color: "text.secondary", children: [
          items.length === 1 ? "1 item" : `${items.length} items`,
          " \xB7 kept in this browser until you export"
        ] })
      ] }),
      /* @__PURE__ */ jsx(IconButton, { variant: "secondary", appearance: "text", size: "sm", "aria-label": "Close the list", onClick: onClose, children: /* @__PURE__ */ jsx(XIcon, { size: 16 }) })
    ] }),
    /* @__PURE__ */ jsxs(Tabs, { value: tab, onChange: (_, next) => setTab(next), "aria-label": "Which items", children: [
      /* @__PURE__ */ jsx(Tab, { label: "This page", value: "page", count: items.filter((i) => i.scope !== "app" && pageKey(i.page.path) === pageNow).length }),
      /* @__PURE__ */ jsx(Tab, { label: "All", value: "all", count: items.length })
    ] }),
    /* @__PURE__ */ jsxs(Stack, { direction: "row", spacing: 1, sx: { alignItems: "center", px: 2, py: 1 }, children: [
      /* @__PURE__ */ jsx(Typography, { variant: "caption", color: "text.secondary", children: "Show" }),
      /* @__PURE__ */ jsx(ToggleButtonGroup, { size: "sm", appearance: "outline", color: "primary", value: types, onChange: (_, next) => setTypes(next), "aria-label": "Filter by kind", children: FEEDBACK_TYPES.map((type) => {
        const Glyph = TYPE_ICONS[type.id];
        return /* @__PURE__ */ jsx(Tooltip, { title: type.label, children: /* @__PURE__ */ jsx(ToggleButton, { value: type.id, "aria-label": type.label, children: /* @__PURE__ */ jsx(Glyph, { size: 16 }) }) }, type.id);
      }) })
    ] }),
    /* @__PURE__ */ jsx(Divider, {}),
    /* @__PURE__ */ jsxs(Box, { sx: { flex: 1, overflowY: "auto", px: 1, py: 1 }, children: [
      isEmpty && /* @__PURE__ */ jsx(Typography, { variant: "body2", color: "text.secondary", sx: { p: 2 }, children: items.length ? "Nothing here with this filter." : "Nothing yet. Press R and drag around anything you would change, then write what you think." }),
      groups.map((group) => /* @__PURE__ */ jsxs(Box, { sx: { mb: 1 }, children: [
        group.title && /* @__PURE__ */ jsx(Typography, { variant: "caption", color: "text.secondary", component: "p", sx: { px: 1.5, pt: 1.5, pb: 0.5 }, children: group.title }),
        group.items.map(row)
      ] }, group.title || "page"))
    ] }),
    /* @__PURE__ */ jsx(Divider, {}),
    /* @__PURE__ */ jsxs(Stack, { direction: "row", spacing: 1, sx: { p: 2 }, children: [
      /* @__PURE__ */ jsx(Button, { variant: "secondary", appearance: "text", size: "sm", onClick: onClear, disabled: !items.length, children: "Clear review" }),
      /* @__PURE__ */ jsx(Box, { sx: { flex: 1 } }),
      /* @__PURE__ */ jsx(Button, { variant: "primary", size: "sm", startIcon: /* @__PURE__ */ jsx(ExportIcon, { size: 16 }), onClick: onExport, disabled: !items.length, children: "Export" })
    ] })
  ] }) }) });
}
Panel.displayName = "Panel";
function Toolbar({ tool, count, areMarkersHidden, isPanelOpen, onTool, onTogglePanel, onToggleMarkers, onExport, onExit }) {
  return /* @__PURE__ */ jsx(
    Box,
    {
      sx: {
        position: "fixed",
        top: spacing.component.sm,
        left: "50%",
        transform: "translateX(-50%)",
        pointerEvents: "auto",
        borderRadius: `${radius.lg}px`,
        boxShadow: 12
      },
      children: /* @__PURE__ */ jsx(Card, { children: /* @__PURE__ */ jsxs(Stack, { direction: "row", spacing: 1, sx: { alignItems: "center", px: 1, py: 0.75 }, children: [
        /* @__PURE__ */ jsx(
          ToggleButtonGroup,
          {
            exclusive: true,
            appearance: "text",
            color: "primary",
            value: tool,
            onChange: (_, next) => next && onTool(next),
            "aria-label": "Review tools",
            children: TOOLS.map((entry) => {
              const Glyph = entry.icon;
              return /* @__PURE__ */ jsx(Tooltip, { title: `${entry.label} (${entry.key})`, children: /* @__PURE__ */ jsx(ToggleButton, { value: entry.id, "aria-label": entry.label, children: /* @__PURE__ */ jsx(Glyph, {}) }) }, entry.id);
            })
          }
        ),
        /* @__PURE__ */ jsx(Divider, { orientation: "vertical", flexItem: true }),
        /* @__PURE__ */ jsx(Tooltip, { title: `${isPanelOpen ? "Hide" : "Show"} all feedback (L)`, children: /* @__PURE__ */ jsx(IconButton, { variant: "secondary", appearance: "text", "aria-label": "All feedback", "aria-pressed": isPanelOpen, onClick: onTogglePanel, children: /* @__PURE__ */ jsx(Badge, { badgeContent: count, color: "primary", max: 99, children: /* @__PURE__ */ jsx(ListBulletsIcon, {}) }) }) }),
        /* @__PURE__ */ jsx(Tooltip, { title: `${areMarkersHidden ? "Show" : "Hide"} markers (H)`, children: /* @__PURE__ */ jsx(IconButton, { variant: "secondary", appearance: "text", "aria-label": areMarkersHidden ? "Show markers" : "Hide markers", onClick: onToggleMarkers, children: areMarkersHidden ? /* @__PURE__ */ jsx(EyeSlashIcon, {}) : /* @__PURE__ */ jsx(EyeIcon, {}) }) }),
        /* @__PURE__ */ jsx(Tooltip, { title: "Export the review (E)", describeChild: true, children: /* @__PURE__ */ jsx("span", { children: /* @__PURE__ */ jsx(Button, { variant: "primary", size: "sm", startIcon: /* @__PURE__ */ jsx(ExportIcon, { size: 16 }), disabled: count === 0, onClick: onExport, children: "Export" }) }) }),
        /* @__PURE__ */ jsx(Tooltip, { title: "Leave review mode (Shift+R)", children: /* @__PURE__ */ jsx(IconButton, { variant: "secondary", appearance: "text", "aria-label": "Leave review mode", onClick: onExit, children: /* @__PURE__ */ jsx(XIcon, {}) }) })
      ] }) })
    }
  );
}
Toolbar.displayName = "Toolbar";

// src/review/core/capture.ts
var MAX_SCALE = 2;
var CAPTURE_TIMEOUT_MS = 15e3;
function pageBackground() {
  for (const el of [document.body, document.documentElement]) {
    const color = getComputedStyle(el).backgroundColor;
    if (color && color !== "transparent" && !/rgba\(.*,\s*0\)$/.test(color)) return color;
  }
  return null;
}
async function captureViewport() {
  const { domToBlob } = await import('modern-screenshot');
  const width = window.innerWidth;
  const height = window.innerHeight;
  const blob = await domToBlob(document.documentElement, {
    width,
    height,
    scale: Math.min(window.devicePixelRatio || 1, MAX_SCALE),
    type: "image/png",
    backgroundColor: pageBackground(),
    timeout: CAPTURE_TIMEOUT_MS,
    filter: (node) => !(node instanceof Element && node.localName === REVIEW_HOST_TAG),
    features: { restoreScrollPosition: true }
  });
  return { blob, width, height };
}

// src/review/core/compose.ts
var MARK = surface.primary.default.light;
var MARK_TEXT = text.default["heading on-color"].light;
function withAlpha(hex, alpha) {
  const value = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16));
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
function drawMarks(ctx, marks, number) {
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  for (const mark of marks) {
    const { d, isFilled } = shapePath(mark.kind, mark.points);
    const path = new Path2D(d);
    if (isFilled) {
      ctx.fillStyle = mark.kind === "pin" ? MARK : withAlpha(MARK, 0.12);
      ctx.fill(path);
    }
    ctx.strokeStyle = mark.kind === "pin" ? MARK_TEXT : MARK;
    ctx.lineWidth = mark.kind === "pin" ? 2 : STROKE_WIDTH;
    ctx.stroke(path);
  }
  const first = marks[0];
  if (!first) return;
  const at = badgeAnchor(first.kind, first.points);
  ctx.beginPath();
  ctx.arc(at.x, at.y, BADGE_RADIUS, 0, Math.PI * 2);
  ctx.fillStyle = MARK;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = MARK_TEXT;
  ctx.stroke();
  ctx.fillStyle = MARK_TEXT;
  ctx.font = `600 ${number > 99 ? 9 : 12}px "DM Sans", system-ui, sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(String(number), at.x, at.y + 0.5);
}
async function composeScreenshot(image, width, marks, number) {
  const bitmap = await createImageBitmap(image);
  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("The browser could not draw the screenshot.");
  ctx.drawImage(bitmap, 0, 0);
  bitmap.close();
  const scale = canvas.width / width;
  ctx.scale(scale, scale);
  drawMarks(ctx, marks, number);
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("The screenshot could not be encoded.");
  return blob;
}

// src/review/core/zip.ts
var CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n += 1) {
    let c = n;
    for (let k = 0; k < 8; k += 1) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();
function crc32(bytes) {
  let crc = 4294967295;
  for (const byte of bytes) crc = CRC_TABLE[(crc ^ byte) & 255] ^ crc >>> 8;
  return (crc ^ 4294967295) >>> 0;
}
function dosDateTime(date) {
  const time = date.getHours() << 11 | date.getMinutes() << 5 | Math.floor(date.getSeconds() / 2);
  const day = date.getFullYear() - 1980 << 9 | date.getMonth() + 1 << 5 | date.getDate();
  return [time, day];
}
async function zip(files) {
  const encoder = new TextEncoder();
  const [time, day] = dosDateTime(/* @__PURE__ */ new Date());
  const parts = [];
  const central = [];
  let offset = 0;
  let size = 0;
  for (const file of files) {
    const name = new Uint8Array(encoder.encode(file.name));
    const data = typeof file.data === "string" ? new Uint8Array(encoder.encode(file.data)) : new Uint8Array(await file.data.arrayBuffer());
    const crc = crc32(data);
    const local = new DataView(new ArrayBuffer(30));
    local.setUint32(0, 67324752, true);
    local.setUint16(4, 20, true);
    local.setUint16(6, 2048, true);
    local.setUint16(8, 0, true);
    local.setUint16(10, time, true);
    local.setUint16(12, day, true);
    local.setUint32(14, crc, true);
    local.setUint32(18, data.length, true);
    local.setUint32(22, data.length, true);
    local.setUint16(26, name.length, true);
    parts.push(local.buffer, name, data);
    const entry = new DataView(new ArrayBuffer(46));
    entry.setUint32(0, 33639248, true);
    entry.setUint16(4, 20, true);
    entry.setUint16(6, 20, true);
    entry.setUint16(8, 2048, true);
    entry.setUint16(10, 0, true);
    entry.setUint16(12, time, true);
    entry.setUint16(14, day, true);
    entry.setUint32(16, crc, true);
    entry.setUint32(20, data.length, true);
    entry.setUint32(24, data.length, true);
    entry.setUint16(28, name.length, true);
    entry.setUint32(42, offset, true);
    central.push(entry.buffer, name);
    size += 46 + name.length;
    offset += 30 + name.length + data.length;
  }
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 101010256, true);
  end.setUint16(8, files.length, true);
  end.setUint16(10, files.length, true);
  end.setUint32(12, size, true);
  end.setUint32(16, offset, true);
  return new Blob([...parts, ...central, end.buffer], { type: "application/zip" });
}

// src/review/core/export/markdown.ts
var plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
function heading(item) {
  const ranked = isRanked(item.type) && item.priority ? `${priorityLabel(item.priority)} \xB7 ` : "";
  return `${item.number}. ${ranked}${typeLabel(item.type)}`;
}
function quote(text2) {
  const body = text2.trim();
  return body ? body.split("\n").map((line) => `> ${line}`).join("\n") : "> (no comment)";
}
function agentDetails(item) {
  const lines = [];
  if (item.wording) lines.push(`- Text now: "${item.wording.current}"`, `- Text wanted: "${item.wording.suggested}"`);
  if (item.screenshot) lines.push(`- Screenshot: ${item.screenshot.file}`);
  lines.push(`- Viewport: ${item.context.viewport.width} \xD7 ${item.context.viewport.height}, ${item.context.colorMode} mode`);
  return lines;
}
function agentItem(item) {
  return [`### [ ] ${heading(item)}`, "", quote(item.comment), "", ...agentDetails(item)].join("\n");
}
function peopleItem(item) {
  const words = item.comment.trim().replace(/\n+/g, " ") || "(no comment)";
  const wording = item.wording ? ` Text now: "${item.wording.current}". Wanted: "${item.wording.suggested}".` : "";
  return `- **${heading(item)}**: ${words}${wording}`;
}
var AGENT_INSTRUCTIONS = `## How to work through this review

This review was drawn on the running app with Atoms Review. Each item is one piece of feedback: the page it is on, what the reviewer wrote, and a screenshot of what they drew.

- Work through the items one at a time: Must have first, then Should have, then Nice to have. Tick an item's box when it is done.
- Open the item's screenshot. The reviewer's drawing and the item's number on it show what the item is about. Find that part of the page in the code from the page's route.
- A Wording item gives the text now and the text wanted. Change that text and nothing else.
- A Question needs an answer, not a code change. Write the answer under the item.
- Never change anything listed under Keep.
- If an item cannot be found, or two items contradict each other, list them and stop rather than guess.`;
function header(doc) {
  const { reviewer } = doc.review;
  const who = reviewer.company ? `${reviewer.name} (${reviewer.company})` : reviewer.name;
  const build = [doc.project.version, doc.project.commit && `(${doc.project.commit})`].filter(Boolean).join(" ");
  const line = [who, formatDate(doc.review.exportedAt), build && `build ${build}`, doc.project.url].filter(Boolean).join(" \xB7 ");
  const counts = countItems(doc.items);
  const ranked = [
    counts.byPriority.must && `${counts.byPriority.must} must have`,
    counts.byPriority.should && `${counts.byPriority.should} should have`,
    counts.byPriority.could && `${counts.byPriority.could} nice to have`
  ].filter(Boolean);
  const tally = [
    `${plural(counts.total, "item")}${ranked.length ? `: ${ranked.join(", ")}` : ""}`,
    counts.byType.question && plural(counts.byType.question, "question"),
    counts.byType.keep && `${counts.byType.keep} to keep`
  ].filter(Boolean);
  return [line, "", tally.join(" \xB7 ")];
}
function reviewMarkdown(doc, audience) {
  const items = doc.items;
  const isAgent = audience === "agent";
  const render = isAgent ? agentItem : peopleItem;
  const gap = isAgent ? "\n\n" : "\n";
  const out = [`# ${isAgent ? "Client review: " : ""}${doc.review.title}`, "", ...header(doc)];
  if (doc.review.summary) out.push("", "## Overall notes", "", quote(doc.review.summary));
  if (isAgent) out.push("", AGENT_INSTRUCTIONS);
  const tasks = items.filter((item) => item.type !== "keep");
  for (const group of groupByPage(tasks)) {
    out.push("", `## ${group.page.title} \xB7 \`${group.key}\``, "", group.items.map((item) => render(item)).join(gap));
  }
  const app = appItems(tasks);
  if (app.length) out.push("", "## Whole app", "", app.map((item) => render(item)).join(gap));
  const keep = items.filter((item) => item.type === "keep");
  if (keep.length) {
    out.push("", isAgent ? "## Keep (do not change)" : "## Keep", "");
    for (const item of keep) {
      const where = item.scope === "app" ? "Whole app" : `${item.page.title} (\`${pageKey(item.page.path)}\`)`;
      out.push(`- **${item.number}.** ${where}. ${item.comment.trim() || "(no comment)"}`);
    }
  }
  return `${out.join("\n")}
`;
}
function itemMarkdown(item, url) {
  const where = item.scope === "app" ? "the whole app" : `\`${pageKey(item.page.path)}\` (${item.page.title}) at ${url}`;
  const withoutShot = { ...item, screenshot: void 0 };
  return [`Review feedback on ${where}:`, "", agentItem(withoutShot).replace("### [ ] ", "### ")].join("\n");
}

// src/review/core/export/reportStyles.ts
var px = (n) => `${n}px`;
var { xxs, xs, sm, md, lg } = spacing.component;
var { h3, h4, h5, h6 } = typography.headings;
var { b0, b1, b2 } = typography.body;
function roleColors(role) {
  switch (role) {
    case "secondary":
      return { bg: surface.default.default.light, fg: text.default.b1.light };
    case "primary":
      return { bg: surface.primary.subtle.light, fg: text.primary[1].light };
    case "warning":
      return { bg: surface.warning.default.light, fg: text.warning[0].light };
    default:
      return { bg: surface[role].default.light, fg: text[role][1].light };
  }
}
var ROLES = ["primary", "purple", "error", "information", "warning", "success", "secondary"];
var tagRules = ROLES.map((role) => {
  const { bg, fg } = roleColors(role);
  return `.tag-${role} { background: ${bg}; color: ${fg}; }`;
}).join("\n");
var REPORT_CSS = `
@page { size: A4; margin: 16mm 14mm; }
* { box-sizing: border-box; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body {
  margin: 0; background: ${surface.layers.page.light}; color: ${text.default.b1.light};
  font-family: ${fontFamilies.product.sans}; font-size: ${px(b0.size)}; line-height: ${px(b0.leading)};
}
main { max-width: 860px; margin: 0 auto; padding: ${px(md)} ${px(md)} ${px(lg)}; }
h1, h2, h3 { color: ${text.default.heading.light}; font-weight: ${fontWeights.medium}; margin: 0; }
h1 { font-size: ${px(h3.size)}; line-height: ${px(h3.leading)}; }
h2 { font-size: ${px(h4.size)}; line-height: ${px(h4.leading)}; letter-spacing: ${h4.letterSpacing}em; }
h3 { font-size: ${px(h6.size)}; line-height: ${px(h6.leading)}; letter-spacing: ${h6.letterSpacing}em; }
p { margin: 0; }
.muted { color: ${text.default.b2.light}; }
.mono { font-family: ${fontFamilies.product.mono}; font-size: ${px(b2.size)}; }
.toolbar {
  position: sticky; top: 0; z-index: 1; display: flex; gap: ${px(sm)}; align-items: center; justify-content: flex-end;
  padding: ${px(xs)} ${px(md)}; background: ${surface.layers.card1.light}; border-bottom: 1px solid ${border.default.default.light};
}
.toolbar button {
  font: inherit; font-weight: ${fontWeights.medium}; cursor: pointer; border: 0; border-radius: ${px(radius.sm)};
  padding: ${px(xs)} ${px(sm)}; background: ${surface.primary.default.light}; color: ${text.default["heading on-color"].light};
}
.cover { padding: ${px(lg)} 0 ${px(md)}; border-bottom: 1px solid ${border.default.default.light}; }
.eyebrow { font-size: ${px(b1.size)}; color: ${text.primary[2].light}; font-weight: ${fontWeights.medium}; margin-bottom: ${px(xs)}; }
.facts { display: grid; grid-template-columns: max-content 1fr; gap: ${px(xxs)} ${px(md)}; margin-top: ${px(md)}; }
.facts dt { color: ${text.default.b2.light}; }
.facts dd { margin: 0; }
.stats { display: flex; flex-wrap: wrap; gap: ${px(sm)}; margin-top: ${px(md)}; }
.stat { min-width: 110px; padding: ${px(sm)}; border-radius: ${px(radius.md)}; background: ${surface.layers.card1.light}; border: 1px solid ${border.default.default.light}; }
.stat strong { display: block; font-size: ${px(h5.size)}; line-height: ${px(h5.leading)}; color: ${text.default.heading.light}; font-weight: ${fontWeights.medium}; }
.summary { margin-top: ${px(md)}; padding: ${px(sm)} ${px(md)}; border-left: 3px solid ${surface.primary.default.light}; background: ${surface.layers.card1.light}; white-space: pre-wrap; }
section { margin-top: ${px(lg)}; }
section > h2 { margin-bottom: ${px(xxs)}; }
section > .muted { margin-bottom: ${px(md)}; }
table { width: 100%; border-collapse: collapse; margin-top: ${px(sm)}; font-size: ${px(b1.size)}; }
th { text-align: left; font-weight: ${fontWeights.medium}; color: ${text.default.b2.light}; }
th, td { padding: ${px(xs)} ${px(xs)}; border-bottom: 1px solid ${border.default.default.light}; vertical-align: top; }
.item { margin-top: ${px(md)}; padding: ${px(md)}; border-radius: ${px(radius.md)}; background: ${surface.layers.card1.light}; border: 1px solid ${border.default.default.light}; break-inside: avoid; }
.item-head { display: flex; align-items: center; gap: ${px(xs)}; margin-bottom: ${px(sm)}; }
.number {
  display: inline-flex; align-items: center; justify-content: center; min-width: 24px; height: 24px; border-radius: ${px(radius.full)};
  background: ${surface.primary.default.light}; color: ${text.default["heading on-color"].light}; font-size: ${px(b2.size)}; font-weight: ${fontWeights.semibold};
}
.tag { display: inline-block; padding: 0 ${px(xs)}; border-radius: ${px(radius.xs)}; font-size: ${px(b2.size)}; line-height: 20px; font-weight: ${fontWeights.medium}; }
${tagRules}
.comment { white-space: pre-wrap; color: ${text.default.heading.light}; }
.wording { display: grid; grid-template-columns: max-content 1fr; gap: ${px(xxs)} ${px(sm)}; margin-top: ${px(sm)}; }
.wording dt { color: ${text.default.b2.light}; }
.wording dd { margin: 0; }
.shot { display: block; width: 100%; margin-top: ${px(sm)}; border-radius: ${px(radius.sm)}; border: 1px solid ${border.default.default.light}; }
.keep li { margin-top: ${px(xs)}; }
@media print {
  body { background: ${surface.layers.card1.light}; }
  .toolbar { display: none; }
  main { padding: 0; max-width: none; }
  .page-section { break-before: page; }
  .item { background: none; }
}
`;

// src/review/core/export/report.ts
function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}
var e = escapeHtml;
function fontFaceCss() {
  const rules = [];
  for (const sheet of Array.from(document.styleSheets)) {
    let list;
    try {
      list = sheet.cssRules;
    } catch {
      continue;
    }
    const base = sheet.href ?? document.baseURI;
    for (const rule of Array.from(list)) {
      if (rule.constructor.name !== "CSSFontFaceRule" && !rule.cssText.startsWith("@font-face")) continue;
      rules.push(rule.cssText.replace(/url\((['"]?)([^'")]+)\1\)/g, (_, quote2, url) => `url(${quote2}${new URL(url, base).href}${quote2})`));
    }
  }
  return rules.join("\n");
}
function tags(item) {
  const type = `<span class="tag tag-${typeRole(item.type)}">${e(typeLabel(item.type))}</span>`;
  const priority = isRanked(item.type) && item.priority ? ` <span class="tag tag-${priorityRole(item.priority)}">${e(priorityLabel(item.priority))}</span>` : "";
  return type + priority;
}
function itemCard(item, images) {
  const wording = item.wording ? `<dl class="wording"><dt>Text now</dt><dd>${e(item.wording.current)}</dd><dt>Text wanted</dt><dd><strong>${e(item.wording.suggested)}</strong></dd></dl>` : "";
  const image = images.get(item.number);
  const shot = image ? `<img class="shot" src="${image}" alt="Screenshot for item ${item.number}">` : "";
  const context = `${item.context.viewport.width} \xD7 ${item.context.viewport.height} \xB7 ${item.context.colorMode} mode \xB7 ${formatDate(item.createdAt)}`;
  return `<article class="item" id="item-${item.number}">
  <div class="item-head"><span class="number">${item.number}</span>${tags(item)}<span class="muted" style="margin-left:auto">${e(context)}</span></div>
  <p class="comment">${e(item.comment.trim() || "(no comment)")}</p>${wording}${shot}
</article>`;
}
function cover(doc) {
  const counts = countItems(doc.items);
  const { reviewer } = doc.review;
  const build = [doc.project.version, doc.project.commit && `(${doc.project.commit})`].filter(Boolean).join(" ");
  const facts = [
    ["Reviewed by", reviewer.company ? `${reviewer.name}, ${reviewer.company}` : reviewer.name],
    ["Date", formatDate(doc.review.exportedAt)],
    ["Reviewed at", doc.project.url]
  ];
  if (build) facts.push(["Build", build]);
  const stats = [
    ["Items", counts.total],
    ...PRIORITIES.map((p) => [p.label, counts.byPriority[p.id]]),
    ...FEEDBACK_TYPES.filter((t) => !t.isRanked).map((t) => [t.id === "keep" ? "To keep" : `${t.label}s`, counts.byType[t.id]])
  ];
  return `<header class="cover">
  <p class="eyebrow">${e(doc.project.name)} \xB7 Review</p>
  <h1>${e(doc.review.title)}</h1>
  <dl class="facts">${facts.map(([k, v]) => `<dt>${e(k)}</dt><dd>${e(v)}</dd>`).join("")}</dl>
  <div class="stats">${stats.map(([k, v]) => `<div class="stat"><strong>${v}</strong>${e(String(k))}</div>`).join("")}</div>
  ${doc.review.summary ? `<div class="summary">${e(doc.review.summary)}</div>` : ""}
</header>`;
}
function summaryTable(items) {
  const rows = items.map(
    (item) => `<tr><td><a href="#item-${item.number}">${item.number}</a></td><td>${e(item.scope === "app" ? "Whole app" : item.page.title)}</td><td>${tags(item)}</td><td>${e(item.comment.trim().split("\n")[0].slice(0, 120) || "(no comment)")}</td></tr>`
  ).join("");
  return `<section><h2>All items</h2><p class="muted">In the order they appear below.</p>
<table><thead><tr><th>#</th><th>Page</th><th>Type</th><th>Feedback</th></tr></thead><tbody>${rows}</tbody></table></section>`;
}
function reportHtml(doc, images, fonts = "") {
  const items = doc.items;
  const tasks = items.filter((item) => item.type !== "keep");
  const groups = groupByPage(tasks);
  const app = appItems(tasks);
  const keep = items.filter((item) => item.type === "keep");
  const ordered = [...groups.flatMap((g) => g.items), ...app, ...keep];
  const pages = groups.map(
    (g) => `<section class="page-section"><h2>${e(g.page.title)}</h2><p class="muted mono">${e(g.key)}</p>
${g.items.map((item) => itemCard(item, images)).join("\n")}</section>`
  ).join("\n");
  const appSection = app.length ? `<section class="page-section"><h2>Whole app</h2><p class="muted">Feedback about the app as a whole, not one page.</p>${app.map((item) => itemCard(item, images)).join("\n")}</section>` : "";
  const keepSection = keep.length ? `<section class="page-section"><h2>Keep</h2><p class="muted">What works well and should stay as it is.</p>${keep.map((item) => itemCard(item, images).replace('<article class="item"', `<article class="item" data-page="${e(item.scope === "app" ? "Whole app" : pageKey(item.page.path))}"`)).join("\n")}</section>` : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(doc.review.title)}</title>
<style>${fonts}
${REPORT_CSS}</style>
</head>
<body>
<div class="toolbar"><span class="muted">Choose "Save as PDF" as the destination.</span><button type="button" onclick="window.print()">Save as PDF</button></div>
<main>
${cover(doc)}
${summaryTable(ordered)}
${pages}
${appSection}
${keepSection}
</main>
<script>
  window.addEventListener('load', function () {
    var ready = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    ready.then(function () { setTimeout(function () { window.print(); }, 300); });
  });
</script>
</body>
</html>`;
}

// src/review/core/export/bundle.ts
function exportName(input) {
  const day = (input.now ?? /* @__PURE__ */ new Date()).toISOString().slice(0, 10);
  return `${slug(input.project.name)}-review-${day}`;
}
async function markedScreenshots(items, readShot) {
  const out = /* @__PURE__ */ new Map();
  await Promise.all(
    items.map(async (item) => {
      if (!item.screenshot) return;
      const image = await readShot(item.screenshot.id);
      if (!image) return;
      out.set(item.number, await composeScreenshot(image, item.screenshot.width, item.screenshot.marks, item.number));
    })
  );
  return out;
}
function dataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error ?? new Error("The screenshot could not be read."));
    reader.readAsDataURL(blob);
  });
}
async function handoffZip(input, readShot) {
  const doc = buildDocument(input);
  const folder = exportName(input);
  const images = await markedScreenshots(input.items, readShot);
  const files = [
    { name: `${folder}/REVIEW.md`, data: reviewMarkdown(doc, "agent") },
    { name: `${folder}/review.json`, data: `${JSON.stringify(doc, null, 2)}
` }
  ];
  for (const item of input.items) {
    const image = images.get(item.number);
    if (image) files.push({ name: `${folder}/${screenshotFile(item)}`, data: image });
  }
  return zip(files);
}
async function reportDocument(input, readShot) {
  const doc = buildDocument(input);
  const blobs = await markedScreenshots(input.items, readShot);
  const images = /* @__PURE__ */ new Map();
  await Promise.all([...blobs].map(async ([number, blob]) => images.set(number, await dataUrl(blob))));
  return reportHtml(doc, images, fontFaceCss());
}
function peopleMarkdown(input) {
  return reviewMarkdown(buildDocument(input), "people");
}
function download(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 3e4);
}
function openReportWindow() {
  const win = window.open("", "_blank");
  if (win) {
    win.document.write(`<p style='font-family: ${fontFamilies.product.sans}; padding: ${spacing.component.md}px'>Preparing the report\u2026</p>`);
  }
  return win;
}
function showReport(win, html, name) {
  const blob = new Blob([html], { type: "text/html" });
  if (win && !win.closed) {
    const url = URL.createObjectURL(blob);
    win.location.href = url;
    setTimeout(() => URL.revokeObjectURL(url), 6e4);
    return;
  }
  download(blob, `${name}.html`);
}
async function copyText(value) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }
  const area = document.createElement("textarea");
  area.value = value;
  area.style.cssText = "position:fixed;opacity:0;";
  document.body.appendChild(area);
  area.select();
  const isCopied = document.execCommand("copy");
  area.remove();
  if (!isCopied) throw new Error("The browser blocked the clipboard.");
}

// src/review/ui/useReview.ts
var ON_KEY = "atoms-review:on";
var FIND_TIMEOUT_MS = 3e3;
function readOn() {
  try {
    return sessionStorage.getItem(ON_KEY) === "1";
  } catch {
    return false;
  }
}
function writeOn(isOn) {
  try {
    sessionStorage.setItem(ON_KEY, isOn ? "1" : "0");
  } catch {
  }
}
function navigate(path) {
  if (`${location.pathname}${location.search}` === path) return;
  history.pushState(history.state, "", path);
  window.dispatchEvent(new PopStateEvent("popstate", { state: history.state }));
}
async function waitForElement(item) {
  const anchor = item.shapes[0]?.anchor;
  if (!anchor) return null;
  const started = performance.now();
  while (performance.now() - started < FIND_TIMEOUT_MS) {
    const element = resolveAnchor(anchor);
    if (element) return element;
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  return null;
}
function useReview(session) {
  const state = useSessionState(session);
  const snackbar = useSnackbar();
  const [isOn, setOn] = React8.useState(readOn);
  const [tool, setTool] = React8.useState(FIRST_TOOL);
  const [draft, setDraft] = React8.useState(null);
  const [isCapturing, setCapturing] = React8.useState(false);
  const [isSaving, setSaving] = React8.useState(false);
  const [isPanelOpen, setPanelOpen] = React8.useState(false);
  const [isExportOpen, setExportOpen] = React8.useState(false);
  const [isWelcomeOpen, setWelcomeOpen] = React8.useState(false);
  const [isClearOpen, setClearOpen] = React8.useState(false);
  const [areMarkersHidden, setMarkersHidden] = React8.useState(false);
  const [highlightId, setHighlightId] = React8.useState(null);
  const [busy, setBusy] = React8.useState(null);
  const [page, setPage] = React8.useState(() => pageKey(currentPage().path));
  const capture = React8.useRef(null);
  const shotsMade = React8.useRef(/* @__PURE__ */ new Set());
  React8.useEffect(() => watchNavigation(() => setPage(pageKey(currentPage().path))), []);
  React8.useEffect(() => {
    const warn = (event) => {
      if (!session.hasUnexportedChanges()) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [session]);
  const startCapture = React8.useCallback(
    (shapes) => {
      const marks = marksNow(shapes);
      setCapturing(true);
      const run = (async () => {
        await new Promise((resolve) => setTimeout(resolve, 60));
        try {
          const shot = await captureViewport();
          const id = await session.saveShot(shot.blob);
          shotsMade.current.add(id);
          return { id, width: shot.width, height: shot.height, marks };
        } catch (error) {
          console.error("Atoms Review: the screenshot failed.", error);
          snackbar.warning("The screenshot could not be taken. The feedback is saved without one.");
          return null;
        }
      })();
      capture.current = run;
      void run.then((shot) => {
        if (capture.current !== run) return;
        setCapturing(false);
        if (shot) setDraft((current) => current ? { ...current, shot } : current);
      });
    },
    [session, snackbar]
  );
  const closeDraft = React8.useCallback(
    (kept) => {
      for (const id of shotsMade.current) if (id !== kept) void session.discardShot(id);
      shotsMade.current = /* @__PURE__ */ new Set();
      capture.current = null;
      setCapturing(false);
      setDraft(null);
    },
    [session]
  );
  const handleDrawn = (kind, points) => {
    const added = drawnShape(kind, points);
    const next = !draft ? newDraft("element", [added]) : draft.scope === "element" ? withShape(draft, added) : { ...draft, scope: "element", shapes: [added] };
    setDraft(next);
    startCapture(next.shapes);
  };
  const openNote = () => {
    if (draft) return;
    const note = newDraft("page");
    setDraft(note);
    startCapture([]);
  };
  const handleTool = (next) => {
    if (next === "note") openNote();
    else setTool(next);
  };
  const save = async () => {
    if (!draft || isSaving) return;
    setSaving(true);
    try {
      let shot = draft.shot;
      if (capture.current) shot = await capture.current ?? shot;
      const kept = draft.isScreenshotOn ? shot : void 0;
      const item = { ...itemFromDraft(draft), screenshot: kept };
      if (draft.editingId) await session.updateItem(draft.editingId, item);
      else await session.addItem(item);
      closeDraft(kept?.id);
    } catch (error) {
      console.error("Atoms Review: the item could not be saved.", error);
      snackbar.error("This item could not be saved. Try again.");
    } finally {
      setSaving(false);
    }
  };
  const openItem = (item) => {
    if (draft) closeDraft();
    setDraft(draftFromItem(item));
  };
  const removeItem = async (item) => {
    if (draft?.editingId === item.id) closeDraft();
    await session.removeItem(item.id);
    snackbar.info(`Item ${item.number} deleted.`);
  };
  const goToItem = async (item) => {
    if (item.scope === "app") return openItem(item);
    navigate(item.page.path);
    const element = await waitForElement(item);
    if (!element) return;
    const box = boxOf(element);
    if (box.y < 0 || box.y + box.h > window.innerHeight) element.scrollIntoView({ block: "center", behavior: "smooth" });
    setHighlightId(item.id);
    setTimeout(() => setHighlightId((current) => current === item.id ? null : current), 1600);
  };
  const copyItem = async (item) => {
    try {
      await copyText(itemMarkdown(item, location.origin));
      snackbar.success(`Item ${item.number} copied. Paste it into Claude.`);
    } catch (error) {
      console.error("Atoms Review: copying failed.", error);
      snackbar.error("The browser blocked the clipboard.");
    }
  };
  const turnOn = () => {
    setOn(true);
    writeOn(true);
    setTool(FIRST_TOOL);
    if (!state.meta.reviewer) setWelcomeOpen(true);
  };
  const turnOff = () => {
    if (draft) closeDraft();
    setPanelOpen(false);
    setExportOpen(false);
    setOn(false);
    writeOn(false);
  };
  const startReviewing = (reviewer) => {
    void session.updateMeta({ reviewer });
    setWelcomeOpen(false);
  };
  const exportAs = async (format) => {
    const input = { project: session.project, meta: state.meta, items: state.items, url: location.origin };
    const readShot = (id) => session.shot(id);
    const reportWindow = format === "pdf" ? openReportWindow() : null;
    setBusy(format);
    try {
      if (format === "pdf") showReport(reportWindow, await reportDocument(input, readShot), exportName(input));
      if (format === "zip") download(await handoffZip(input, readShot), `${exportName(input)}.zip`);
      if (format === "markdown") {
        await copyText(peopleMarkdown(input));
        snackbar.success("Copied. Paste it into an email or a message.");
      }
      await session.markExported();
    } catch (error) {
      reportWindow?.close();
      console.error("Atoms Review: the export failed.", error);
      snackbar.error("The export did not work. Try again.");
    } finally {
      setBusy(null);
    }
  };
  const clearReview = async () => {
    if (draft) closeDraft();
    setClearOpen(false);
    await session.clear();
    snackbar.info("The review was cleared.");
  };
  return {
    state,
    page,
    isOn,
    tool,
    draft,
    isCapturing,
    isSaving,
    isPanelOpen,
    isExportOpen,
    isWelcomeOpen,
    isClearOpen,
    areMarkersHidden,
    highlightId,
    busy,
    setDraft,
    setPanelOpen,
    setExportOpen,
    setWelcomeOpen,
    setClearOpen,
    setMarkersHidden,
    setHighlightId,
    handleTool,
    handleDrawn,
    save,
    cancel: () => closeDraft(),
    openItem,
    removeItem,
    goToItem,
    copyItem,
    turnOn,
    turnOff,
    startReviewing,
    exportAs,
    clearReview
  };
}
function useShortcuts(review) {
  const latest = React8.useRef(review);
  React8.useLayoutEffect(() => {
    latest.current = review;
  });
  React8.useEffect(() => {
    const onKey = (event) => {
      const r = latest.current;
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || isTyping(event)) return;
      const key = event.key.toLowerCase();
      if (event.shiftKey && key === "r") {
        event.preventDefault();
        if (r.isOn) r.turnOff();
        else r.turnOn();
        return;
      }
      if (!r.isOn || event.shiftKey || r.isExportOpen || r.isWelcomeOpen || r.isClearOpen) return;
      if (key === "escape") {
        if (r.draft) {
          if (!r.draft.comment.trim() && !r.draft.wording?.suggested.trim()) r.cancel();
        } else if (r.isPanelOpen) r.setPanelOpen(false);
        else if (r.tool !== "browse") r.handleTool("browse");
        else r.turnOff();
        return;
      }
      const tool = TOOLS.find((entry) => entry.key.toLowerCase() === key);
      if (tool) {
        event.preventDefault();
        r.handleTool(tool.id);
        return;
      }
      if (key === "l") r.setPanelOpen(!r.isPanelOpen);
      else if (key === "h") r.setMarkersHidden(!r.areMarkersHidden);
      else if (key === "e" && r.state.items.length) r.setExportOpen(true);
      else return;
      event.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
}
var STEPS = [
  ["Draw", "Drag a box or a circle around anything you would change, or point at it with an arrow."],
  ["Write", "Say what you would like instead, and how much it matters. Save, and draw the next one."],
  ["Export", "When you are done, export a PDF for your team and a file for ours."]
];
function WelcomeDialog({ open, projectName, isPersistent, onStart, onClose }) {
  const [name, setName] = React8.useState("");
  const [company, setCompany] = React8.useState("");
  const handleStart = () => {
    if (!name.trim()) return;
    onStart(company.trim() ? { name: name.trim(), company: company.trim() } : { name: name.trim() });
  };
  return /* @__PURE__ */ jsxs(Dialog, { open, onClose, fullWidth: true, maxWidth: "xs", children: [
    /* @__PURE__ */ jsx(DialogTitle, { icon: /* @__PURE__ */ jsx(ChatCircleTextIcon, {}), subtitle: projectName, onClose, children: "Review this app" }),
    /* @__PURE__ */ jsx(DialogContent, { children: /* @__PURE__ */ jsxs(Stack, { spacing: 2, children: [
      /* @__PURE__ */ jsx(Stack, { spacing: 1.5, children: STEPS.map(([title, body], index) => /* @__PURE__ */ jsxs(Stack, { direction: "row", spacing: 1.5, children: [
        /* @__PURE__ */ jsx(
          Box,
          {
            sx: {
              flex: "none",
              width: 24,
              height: 24,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              bgcolor: "primary.main",
              color: "primary.contrastText",
              typography: "caption",
              fontWeight: fontWeights.semibold
            },
            children: index + 1
          }
        ),
        /* @__PURE__ */ jsxs(Box, { children: [
          /* @__PURE__ */ jsx(Typography, { variant: "body1", weight: "medium", children: title }),
          /* @__PURE__ */ jsx(Typography, { variant: "body2", color: "text.secondary", children: body })
        ] })
      ] }, title)) }),
      /* @__PURE__ */ jsx(
        TextField,
        {
          label: "Your name",
          autoFocus: true,
          required: true,
          value: name,
          onChange: (event) => setName(event.target.value),
          onKeyDown: (event) => {
            if (event.key === "Enter") handleStart();
          }
        }
      ),
      /* @__PURE__ */ jsx(TextField, { label: "Company (optional)", value: company, onChange: (event) => setCompany(event.target.value) }),
      /* @__PURE__ */ jsx(Typography, { variant: "caption", color: "text.secondary", children: isPersistent ? "Your notes stay in this browser, and nobody sees them until you export." : "This browser is not keeping data for this site, so export before you close the tab." })
    ] }) }),
    /* @__PURE__ */ jsx(DialogActions, { children: /* @__PURE__ */ jsx(Button, { variant: "primary", size: "sm", disabled: !name.trim(), onClick: handleStart, children: "Start reviewing" }) })
  ] });
}
WelcomeDialog.displayName = "WelcomeDialog";
var FRAME_WIDTH_PX = 2;
function ReviewApp({ session, hasLauncher: hasLauncher2 }) {
  const review = useReview(session);
  useShortcuts(review);
  const { state, draft, isOn, tool, page } = review;
  const tick = useViewportTick(isOn);
  const onThisPage = React8.useMemo(() => state.items.filter((item) => item.scope === "element" && pageKey(item.page.path) === page), [state.items, page]);
  const { placed, missing } = usePlacedItems(onThisPage, tick);
  const visible = placed.filter(({ item }) => item.id !== draft?.editingId);
  if (!state.isLoaded) return null;
  if (!isOn) return hasLauncher2 ? /* @__PURE__ */ jsx(Launcher, { count: state.items.length, onOpen: review.turnOn }) : null;
  const draftMarks = draft ? marksNow(draft.shapes) : [];
  const near = draftMarks.length ? boundsOf(draftMarks.flatMap((m) => m.points)) : null;
  const canDraw = !review.isExportOpen && !review.isWelcomeOpen && !review.isClearOpen;
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Box, { sx: { position: "fixed", inset: 0, pointerEvents: "none", border: FRAME_WIDTH_PX, borderColor: "primary.main" } }),
    !review.areMarkersHidden && /* @__PURE__ */ jsx(Markers, { placed: visible, highlightId: review.highlightId, onOpen: review.openItem }),
    canDraw && isDrawingTool(tool) && /* @__PURE__ */ jsx(DrawLayer, { tool, onDrawn: review.handleDrawn }),
    draftMarks.length > 0 && /* @__PURE__ */ jsx(Box, { component: "svg", width: "100%", height: "100%", sx: { position: "fixed", inset: 0, pointerEvents: "none", color: "primary.main", overflow: "visible", "& [data-pin]": { stroke: "background.paper" } }, children: /* @__PURE__ */ jsx(ShapePaths, { marks: draftMarks, isEmphasized: true }) }),
    /* @__PURE__ */ jsx(
      Toolbar,
      {
        tool: draft && draft.scope !== "element" ? "note" : tool,
        count: state.items.length,
        areMarkersHidden: review.areMarkersHidden,
        isPanelOpen: review.isPanelOpen,
        onTool: review.handleTool,
        onTogglePanel: () => review.setPanelOpen(!review.isPanelOpen),
        onToggleMarkers: () => review.setMarkersHidden(!review.areMarkersHidden),
        onExport: () => review.setExportOpen(true),
        onExit: review.turnOff
      }
    ),
    draft && /* @__PURE__ */ jsx(
      Composer,
      {
        draft,
        near,
        isCapturing: review.isCapturing,
        isSaving: review.isSaving,
        onChange: review.setDraft,
        onSave: () => void review.save(),
        onCancel: review.cancel,
        onDelete: draft.editingId ? () => {
          const item = state.items.find((entry) => entry.id === draft.editingId);
          if (item) void review.removeItem(item);
        } : void 0
      },
      draft.editingId ?? "new"
    ),
    /* @__PURE__ */ jsx(
      Panel,
      {
        open: review.isPanelOpen,
        session,
        items: state.items,
        pageNow: page,
        missing,
        onClose: () => review.setPanelOpen(false),
        onHover: review.setHighlightId,
        onGo: (item) => void review.goToItem(item),
        onEdit: review.openItem,
        onCopy: (item) => void review.copyItem(item),
        onDelete: (item) => void review.removeItem(item),
        onExport: () => review.setExportOpen(true),
        onClear: () => review.setClearOpen(true)
      }
    ),
    /* @__PURE__ */ jsx(
      WelcomeDialog,
      {
        open: review.isWelcomeOpen,
        projectName: session.project.name,
        isPersistent: state.isPersistent,
        onStart: review.startReviewing,
        onClose: () => review.setWelcomeOpen(false)
      }
    ),
    /* @__PURE__ */ jsx(
      ExportDialog,
      {
        open: review.isExportOpen,
        meta: state.meta,
        items: state.items,
        defaultTitle: reviewTitle(session.project, { ...state.meta, title: void 0 }),
        busy: review.busy,
        onMeta: (patch) => void session.updateMeta(patch),
        onExport: (format) => void review.exportAs(format),
        onClose: () => review.setExportOpen(false)
      }
    ),
    /* @__PURE__ */ jsxs(Dialog, { open: review.isClearOpen, onClose: () => review.setClearOpen(false), role: "alertdialog", maxWidth: "xs", children: [
      /* @__PURE__ */ jsx(DialogTitle, { onClose: () => review.setClearOpen(false), children: "Clear the whole review?" }),
      /* @__PURE__ */ jsx(DialogContent, { children: /* @__PURE__ */ jsx(DialogContentText, { children: "Every item and screenshot in this browser is deleted. Export first if you want to keep them." }) }),
      /* @__PURE__ */ jsxs(DialogActions, { children: [
        /* @__PURE__ */ jsx(Button, { variant: "secondary", appearance: "text", size: "sm", onClick: () => review.setClearOpen(false), children: "Keep it" }),
        /* @__PURE__ */ jsx(Button, { variant: "error", size: "sm", onClick: () => void review.clearReview(), children: "Clear review" })
      ] })
    ] })
  ] });
}
ReviewApp.displayName = "ReviewApp";
var LAUNCHER_KEY = "atoms-review:launcher";
function hasLauncher() {
  try {
    const asked = new URLSearchParams(location.search).get("review");
    if (asked === "off" || asked === "on") sessionStorage.setItem(LAUNCHER_KEY, asked);
    return sessionStorage.getItem(LAUNCHER_KEY) !== "off";
  } catch {
    return true;
  }
}
function isAllowedHost(hostname, hosts) {
  return hosts.some((pattern) => new RegExp(`^${pattern.split("*").map((part) => part.replace(/[.+?^${}()|[\]\\]/g, "\\$&")).join(".*")}$`, "i").test(hostname));
}
function Root({ shadowRoot, container, session, isLauncherShown }) {
  const scheme = usePageScheme();
  return /* @__PURE__ */ jsx(ShadowThemeProvider, { shadowRoot, container, mode: scheme, children: /* @__PURE__ */ jsx(SnackbarProvider, { children: /* @__PURE__ */ jsx(ReviewApp, { session, hasLauncher: isLauncherShown }) }) });
}
Root.displayName = "ReviewRoot";
function mountReview({ project, hosts }) {
  if (typeof window === "undefined") return () => void 0;
  if (window.__atomsReview) return window.__atomsReview.unmount;
  if (hosts?.length && !isAllowedHost(location.hostname, hosts)) return () => void 0;
  const host = document.createElement(REVIEW_HOST_TAG);
  host.style.cssText = "all: initial; position: fixed; top: 0; left: 0; width: 0; height: 0; z-index: 2147483000;";
  const shadowRoot = host.attachShadow({ mode: "open" });
  const container = document.createElement("div");
  shadowRoot.appendChild(container);
  document.documentElement.appendChild(host);
  const session = new ReviewSession({ ...project, id: project.id ?? slug(project.name) }, openReviewStore);
  session.load().catch((error) => console.error("Atoms Review: the review could not be loaded.", error));
  const root = createRoot(container);
  root.render(/* @__PURE__ */ jsx(Root, { shadowRoot, container, session, isLauncherShown: hasLauncher() }));
  const unmount = () => {
    root.unmount();
    host.remove();
    delete window.__atomsReview;
  };
  window.__atomsReview = { unmount };
  return unmount;
}

export { isAllowedHost, mountReview };
//# sourceMappingURL=review.mjs.map
//# sourceMappingURL=review.mjs.map