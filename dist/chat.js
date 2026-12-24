'use strict';

var chunkDEG3CCYD_js = require('./chunk-DEG3CCYD.js');
var chunkYUVSZDAL_js = require('./chunk-YUVSZDAL.js');
var chunk7TQ6IAA3_js = require('./chunk-7TQ6IAA3.js');
var chunkAZUDLWGX_js = require('./chunk-AZUDLWGX.js');
var chunkBMAFFD5K_js = require('./chunk-BMAFFD5K.js');
var React35 = require('react');
var jsxRuntime = require('react/jsx-runtime');
var reactSlot = require('@radix-ui/react-slot');
var material = require('@mui/material');
var styles = require('@mui/material/styles');
var react = require('@phosphor-icons/react');
var ReactMarkdown = require('react-markdown');
var remarkGfm = require('remark-gfm');
var Box2 = require('@mui/material/Box');

function _interopDefault (e) { return e && e.__esModule ? e : { default: e }; }

function _interopNamespace(e) {
  if (e && e.__esModule) return e;
  var n = Object.create(null);
  if (e) {
    Object.keys(e).forEach(function (k) {
      if (k !== 'default') {
        var d = Object.getOwnPropertyDescriptor(e, k);
        Object.defineProperty(n, k, d.get ? d : {
          enumerable: true,
          get: function () { return e[k]; }
        });
      }
    });
  }
  n.default = e;
  return Object.freeze(n);
}

var React35__namespace = /*#__PURE__*/_interopNamespace(React35);
var ReactMarkdown__default = /*#__PURE__*/_interopDefault(ReactMarkdown);
var remarkGfm__default = /*#__PURE__*/_interopDefault(remarkGfm);
var Box2__default = /*#__PURE__*/_interopDefault(Box2);

var BlockErrorBoundary = class extends React35.Component {
  state = { error: null, resetKey: this.props.resetKey };
  static getDerivedStateFromError(error) {
    return { error };
  }
  static getDerivedStateFromProps(props, state) {
    if (props.resetKey !== state.resetKey) return { error: null, resetKey: props.resetKey };
    return null;
  }
  componentDidCatch(error, info) {
    this.props.onError?.(error, info);
  }
  render() {
    return this.state.error ? this.props.fallback(this.state.error) : this.props.children;
  }
};

// src/chat/core/runtime/env.ts
function isDev() {
  try {
    return process.env.NODE_ENV !== "production";
  } catch {
    return false;
  }
}
var ChatContext = React35.createContext(null);
var ThreadContext = React35.createContext(null);
var MessageContext = React35.createContext(null);
var BlockContext = React35.createContext(null);
function useChatContext() {
  const ctx = React35.useContext(ChatContext);
  if (!ctx) {
    throw new Error(
      "[agentic-chat] This component must be rendered inside <ChatProvider> (or <AgenticChat>, which includes one)."
    );
  }
  return ctx;
}
var useIsomorphicLayoutEffect = typeof window !== "undefined" ? React35.useLayoutEffect : React35.useEffect;
function shallowEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (typeof a !== "object" || typeof b !== "object" || !a || !b) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const ka = Object.keys(a);
  const kb = Object.keys(b);
  if (ka.length !== kb.length) return false;
  for (const k of ka) {
    if (!Object.prototype.hasOwnProperty.call(b, k) || !Object.is(a[k], b[k])) {
      return false;
    }
  }
  return true;
}
function useStoreSelector(store, selector, isEqual = Object.is) {
  const cache = React35.useRef(null);
  const selectorRef = React35.useRef(selector);
  const equalRef = React35.useRef(isEqual);
  selectorRef.current = selector;
  equalRef.current = isEqual;
  const getSnapshot = () => {
    const state = store.getState();
    const sel = selectorRef.current;
    const c = cache.current;
    if (c && c.state === state && c.selector === sel) return c.value;
    const value = sel(state);
    if (c && equalRef.current(c.value, value)) {
      cache.current = { state, selector: sel, value: c.value };
      return c.value;
    }
    cache.current = { state, selector: sel, value };
    return value;
  };
  return React35.useSyncExternalStore(store.subscribe, getSnapshot, getSnapshot);
}
function useStableArray(value) {
  const ref = React35.useRef(value);
  if (!shallowEqual(ref.current, value)) ref.current = value;
  return ref.current;
}
function useStableObject(value) {
  const ref = React35.useRef(value);
  if (!shallowEqual(ref.current, value)) ref.current = value;
  return ref.current;
}

// src/chat/react/labels.ts
var FILE_KINDS = {
  spreadsheet: "Spreadsheet",
  pdf: "PDF document",
  document: "Document",
  image: "Image",
  folder: "Folder",
  file: "File"
};
var TYPE_NAMES = {
  jpeg: "JPG",
  plain: "TXT",
  msword: "DOC",
  "vnd.ms-excel": "XLS",
  "vnd.openxmlformats-officedocument.spreadsheetml.sheet": "XLSX",
  "vnd.openxmlformats-officedocument.wordprocessingml.document": "DOCX",
  "vnd.openxmlformats-officedocument.presentationml.presentation": "PPTX"
};
function acceptSummary(accept) {
  const names = accept.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean).map((t) => {
    if (t.startsWith(".")) return t.slice(1).toUpperCase();
    const [kind, sub = "*"] = t.split("/");
    if (sub === "*") return kind === "image" ? "images" : kind === "video" ? "videos" : kind === "audio" ? "audio" : `${kind} files`;
    return TYPE_NAMES[sub] ?? sub.replace(/^x-/, "").toUpperCase();
  });
  const unique = [...new Set(names)];
  if (!unique.length) return "";
  const list = unique.length === 1 ? unique[0] : `${unique.slice(0, -1).join(", ")} or ${unique[unique.length - 1]}`;
  return list.charAt(0).toUpperCase() + list.slice(1);
}
function attachHint({ accept, maxFiles, maxSize, maxTotalSize }) {
  return [
    accept ? acceptSummary(accept) : "",
    typeof maxFiles === "number" ? `up to ${maxFiles} ${maxFiles === 1 ? "file" : "files"}` : "",
    maxSize ? `${chunkDEG3CCYD_js.formatBytes(maxSize)} each` : "",
    maxTotalSize ? `${chunkDEG3CCYD_js.formatBytes(maxTotalSize)} total` : ""
  ].filter(Boolean).join(" \xB7 ");
}
function timeAgo(date, now) {
  const mins = Math.floor((now.getTime() - date.getTime()) / 6e4);
  if (!Number.isFinite(mins)) return "";
  if (mins < 1) return "just now";
  if (mins < 60) return mins === 1 ? "1 min ago" : `${mins} mins ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return hrs === 1 ? "1 hr ago" : `${hrs} hrs ago`;
  const days = Math.floor(hrs / 24);
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  return date.toLocaleDateString(void 0, {
    day: "numeric",
    month: "short",
    ...date.getFullYear() === now.getFullYear() ? {} : { year: "numeric" }
  });
}
var defaultLabels = {
  composerPlaceholder: "Ask anything",
  composerAwaitingDecision: "Respond to the card above to continue",
  composerLabel: "Message",
  send: "Send",
  stop: "Stop",
  attach: "Attach files",
  removeAttachment: (name) => `Remove ${name}`,
  uploading: "Uploading\u2026",
  uploadFailed: "Upload failed",
  filesTooMany: (max) => `You can attach up to ${max} ${max === 1 ? "file" : "files"}.`,
  fileWrongType: (name) => `${name} isn't a supported file type.`,
  fileTooLarge: (name, maxBytes) => `${name} is larger than ${chunkDEG3CCYD_js.formatBytes(maxBytes)}.`,
  filesTooLarge: (maxBytes) => `Files can add up to ${chunkDEG3CCYD_js.formatBytes(maxBytes)} in total.`,
  scopeAll: "All workflows",
  scopeSome: (n) => n === 1 ? "1 workflow" : `${n} workflows`,
  scopeNone: "No workflows",
  scopeSelectAll: "Select all",
  scopeDeselectAll: "Deselect all",
  scopeLabel: "Choose which workflows to ask about",
  pickerSummary: (name, selected, total) => selected === total ? `All ${name.toLowerCase()}` : selected === 0 ? `No ${name.toLowerCase()}` : `${name} (${selected})`,
  pickerSelectAll: "Select all",
  pickerDeselectAll: "Deselect all",
  newChat: "New chat",
  history: "History",
  openHistory: "Show chat history",
  closeHistory: "Hide chat history",
  searchChats: "Search chats",
  rename: "Rename",
  renameTitle: "Rename chat",
  save: "Save",
  delete: "Delete",
  deleteTitle: "Delete this chat?",
  deleteBody: "The conversation and its messages are removed. This can\u2019t be undone.",
  archive: "Archive",
  unarchive: "Unarchive",
  showArchived: "Show archived",
  hideArchived: "Hide archived",
  cancel: "Cancel",
  moreActions: (title) => `More actions for ${title}`,
  historyEmpty: "No chats yet",
  historyNoResults: "No chats match your search",
  historyError: "Couldn\u2019t load your chats.",
  running: "Replying\u2026",
  groupToday: "Today",
  groupYesterday: "Yesterday",
  groupPrevious7: "Previous 7 days",
  groupPrevious30: "Previous 30 days",
  groupOlder: "Older",
  thinkingLive: "Thinking\u2026",
  thoughtFor: (s) => s < 1 ? "Thought for a moment" : `Thought for ${s} ${s === 1 ? "second" : "seconds"}`,
  thought: "Thought",
  toolRunning: "Running\u2026",
  toolFailed: "Failed",
  toolInterrupted: "Interrupted",
  toolResults: (n) => n === 1 ? "1 result" : `${n.toLocaleString()} results`,
  toolMoreResults: (n) => `and ${n.toLocaleString()} more`,
  toolViews: "View",
  toolViewJson: "JSON",
  toolViewReadable: "Readable",
  jsonEntries: (n) => n === 1 ? "1 item" : `${n.toLocaleString()} items`,
  jsonMoreEntries: (n) => `Show ${n.toLocaleString()} more`,
  rows: (n) => n === 1 ? "1 row" : `${n.toLocaleString()} rows`,
  sources: (n) => n === 1 ? "1 source" : `${n} sources`,
  sourcesTitle: "Sources",
  approve: "Approve",
  reject: "Not now",
  approved: "Approved",
  rejected: "Declined",
  submit: "Submit",
  submitted: "Submitted",
  selectAtLeast: (n) => `Choose at least ${n}.`,
  selectAtMost: (n) => `Choose up to ${n}.`,
  decisionFailed: "Your answer didn\u2019t go through.",
  tryAgain: "Try again",
  tryAgainIn: (s) => `Try again in ${s}s`,
  reconnect: (source) => source ? `Reconnect ${source}` : "Reconnect",
  errorReference: (id) => `Reference: ${id}`,
  messageTooLong: (max) => `Messages can be up to ${max.toLocaleString()} characters.`,
  openFull: "Open",
  close: "Close",
  download: "Download",
  imageFailed: "The image couldn\u2019t be loaded.",
  planRunning: "In progress",
  copy: "Copy",
  copied: "Copied",
  jumpToLatest: "Jump to latest",
  loadError: "Couldn\u2019t load this chat.",
  reload: "Reload",
  interrupted: "The reply was interrupted.",
  stopped: "Stopped",
  unknownBlock: "Unsupported content",
  blockCrashed: "This part of the answer couldn\u2019t be displayed.",
  welcomeTitle: "What can I help you with?",
  welcomePlaceholder: "How can I help you today?",
  suggestionsLabel: "Suggested prompts",
  dismissSuggestion: (label) => `Remove \u201C${label}\u201D`,
  composerMenu: "Add to your message",
  menuAttach: "Add files & photos",
  menuWorkflows: "Workflows",
  menuSearch: "Search\u2026",
  menuNoMatches: "Nothing matches",
  menuLoading: "Loading\u2026",
  menuLoadFailed: "Couldn\u2019t load this. Try again",
  feedbackGood: "Good response",
  feedbackBad: "Bad response",
  askAgain: "Ask again",
  feedbackThanksTitle: "Thanks for the feedback!",
  feedbackThanksMessage: "Your response has been recorded",
  feedbackFailedTitle: "Couldn\u2019t send your feedback",
  feedbackFailedMessage: "Please try again in a moment.",
  feedbackDialogTitle: "Give negative feedback",
  feedbackIssueLabel: "Select your issue type (optional)",
  feedbackDetailsLabel: "Please provide details (optional)",
  feedbackHint: "Your feedback helps us improve our responses.",
  feedbackGoodDialogTitle: "Give positive feedback",
  feedbackDropHere: "Drop files here to attach them",
  feedbackAttachHint: attachHint,
  fileKind: (kind) => FILE_KINDS[kind],
  timeAgo
};
function devWarn(w) {
  if (!isDev()) return;
  if (w.code === "unknown_event" || w.code === "busy" || w.code === "awaiting_decision") return;
  console.warn(`[agentic-chat] ${w.message}`, w.data ?? "");
}
function ChatProvider(props) {
  const latest = React35.useRef(props);
  latest.current = props;
  const [owned] = React35.useState(() => {
    if (props.runtime) return null;
    if (!props.adapter) throw new Error("[agentic-chat] <ChatProvider> needs a `runtime` or an `adapter`.");
    const {
      runtime: _r,
      adapter,
      blocks: _b,
      fallbackBlock: _f,
      onAction: _a,
      labels: _l,
      conversationId: _c,
      onConversationChange: _o,
      blockErrorFallback: _e,
      autoStart: _s,
      children: _ch,
      ...options
    } = props;
    return chunkDEG3CCYD_js.createChatRuntime({
      ...options,
      adapter,
      // Callbacks read the latest props so a re-render never needs a new runtime.
      workflowContext: () => {
        const w = latest.current.workflowContext;
        return typeof w === "function" ? w() : w;
      },
      onEvent: (e, c) => latest.current.onEvent?.(e, c),
      onError: (e, r) => latest.current.onError?.(e, r),
      onConnectionRequired: options.onConnectionRequired ? async (info) => await latest.current.onConnectionRequired?.(info) ?? false : void 0,
      onWarning: (w) => latest.current.onWarning ? latest.current.onWarning(w) : devWarn(w)
    });
  });
  const runtime = props.runtime ?? owned;
  const mounted = React35.useRef(false);
  React35.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (owned) {
        setTimeout(() => {
          if (!mounted.current) owned.dispose();
        }, 0);
      }
    };
  }, [owned]);
  const autoStart = props.autoStart ?? true;
  React35.useEffect(() => {
    if (!autoStart) return;
    let cancelled = false;
    const initial = latest.current.conversationId;
    if (typeof initial === "string") void runtime.selectConversation(initial);
    void runtime.start().then(() => {
      if (cancelled) return;
      const want = latest.current.conversationId;
      if (want !== void 0 && runtime.session.getState().activeId !== want) void runtime.selectConversation(want);
    });
    return () => {
      cancelled = true;
    };
  }, [runtime, autoStart]);
  const firstControlled = React35.useRef(true);
  React35.useEffect(() => {
    if (firstControlled.current) {
      firstControlled.current = false;
      return;
    }
    const want = props.conversationId;
    if (want === void 0) return;
    if (runtime.session.getState().activeId !== want) void runtime.selectConversation(want);
  }, [props.conversationId, runtime]);
  React35.useEffect(() => runtime.on("activeChange", (id) => latest.current.onConversationChange?.(id)), [runtime]);
  const blocks = useStableArray(props.blocks);
  const registry = React35.useMemo(() => chunkYUVSZDAL_js.createBlockRegistry(blocks ?? [], props.fallbackBlock), [blocks, props.fallbackBlock]);
  React35.useEffect(() => {
    runtime.setDeltaResolver(registry.deltaResolver);
  }, [runtime, registry]);
  const labelOverrides = useStableObject(props.labels);
  const labels = React35.useMemo(() => ({ ...defaultLabels, ...labelOverrides }), [labelOverrides]);
  const onActionRef = React35.useRef(void 0);
  onActionRef.current = props.onAction;
  const onAction = React35.useMemo(() => (a) => onActionRef.current?.(a), []);
  const fallbackRef = React35.useRef(props.blockErrorFallback);
  fallbackRef.current = props.blockErrorFallback;
  const hasFallback = Boolean(props.blockErrorFallback);
  const value = React35.useMemo(
    () => ({
      runtime,
      registry,
      labels,
      onAction,
      blockErrorFallback: hasFallback ? (e, b) => fallbackRef.current?.(e, b) : void 0
    }),
    [runtime, registry, labels, onAction, hasFallback]
  );
  return /* @__PURE__ */ jsxRuntime.jsx(ChatContext.Provider, { value, children: props.children });
}
function ThreadProvider({ conversationId, children }) {
  const { runtime } = useChatContext();
  const handle = React35.useMemo(() => runtime.getThread(conversationId), [runtime, conversationId]);
  return /* @__PURE__ */ jsxRuntime.jsx(ThreadContext.Provider, { value: handle, children });
}
var BUSY = /* @__PURE__ */ new Set(["submitting", "streaming", "cancelling"]);
function useChatRuntime() {
  return useChatContext().runtime;
}
function useLabels() {
  return React35.useContext(ChatContext)?.labels ?? defaultLabels;
}
function useChatConfig() {
  const runtime = useChatRuntime();
  return useStoreSelector(runtime.chatConfig, (s) => s);
}
function useCapabilities() {
  const runtime = useChatRuntime();
  return useStoreSelector(runtime.chatConfig, (s) => s.capabilities);
}
function useSourceLabel(sourceId) {
  const runtime = useChatRuntime();
  return useStoreSelector(
    runtime.chatConfig,
    (s) => sourceId ? s.config?.sources.find((x) => x.id === sourceId)?.label ?? sourceId : void 0
  );
}
function useActiveConversationId() {
  const runtime = useChatRuntime();
  return useStoreSelector(runtime.session, (s) => s.activeId);
}
function useThreadHandle() {
  const runtime = useChatRuntime();
  const pinned = React35.useContext(ThreadContext);
  const activeKey = useStoreSelector(runtime.session, (s) => s.activeKey);
  const activeId = useStoreSelector(runtime.session, (s) => s.activeId);
  return React35.useMemo(() => pinned ?? runtime.getThread(activeId), [pinned, runtime, activeKey, activeId]);
}
function useThread(selector, isEqual) {
  const handle = useThreadHandle();
  return useStoreSelector(handle.store, selector, isEqual);
}
function useMessages() {
  return useThread((s) => s.messages);
}
function useRun() {
  return useThread((s) => s.run, shallowEqual);
}
function useThreadMeta() {
  return useThread((s) => s.meta);
}
function useIsBusy() {
  return useThread((s) => BUSY.has(s.run.status));
}
function useChatActions() {
  const runtime = useChatRuntime();
  const handle = useThreadHandle();
  const { onAction } = useChatContext();
  return React35.useMemo(() => {
    const cid = () => handle.store.getState().conversationId;
    return {
      send: (text2, options) => runtime.send(text2, { ...options, conversationId: cid() }),
      resume: (checkpointId, decision) => runtime.resume(checkpointId, decision, { conversationId: cid() ?? void 0 }),
      cancel: () => runtime.cancel(cid()),
      retry: () => runtime.retry(cid()),
      canRetry: () => runtime.canRetry(cid()),
      reconnect: () => runtime.reconnect(cid()),
      newConversation: () => runtime.newConversation(),
      selectConversation: (id) => runtime.selectConversation(id),
      renameConversation: (id, title) => runtime.renameConversation(id, title),
      archiveConversation: (id, archived) => runtime.archiveConversation(id, archived),
      deleteConversation: (id) => runtime.deleteConversation(id),
      setModel: (model) => runtime.setModel(model, cid() ?? void 0),
      setDefaultSources: (sources) => runtime.setDefaultSources(sources, cid() ?? void 0),
      emit: (name, payload, extra) => onAction?.({ name, payload, conversationId: cid(), ...extra })
    };
  }, [runtime, handle, onAction]);
}
function useComposer() {
  const runtime = useChatRuntime();
  const handle = useThreadHandle();
  const composer = useStoreSelector(handle.composer, (s) => s);
  const status = useStoreSelector(handle.store, (s) => s.run.status);
  const paused = useStoreSelector(handle.store, (s) => Boolean(s.pendingCheckpoint));
  const loadStatus = useStoreSelector(handle.store, (s) => s.loadStatus);
  const attachmentsAllowed = useStoreSelector(runtime.chatConfig, (s) => s.capabilities.attachments);
  const limits = useStoreSelector(runtime.chatConfig, (s) => s.config?.limits);
  const busy = BUSY.has(status);
  const uploading = composer.attachments.some((a) => a.status === "uploading");
  const blockedByDecision = paused && runtime.config.composerWhilePaused === "disabled";
  const hasContent = composer.text.trim().length > 0 || composer.attachments.some((a) => a.status === "ready");
  const maxChars = limits?.max_message_chars || void 0;
  const tooLong = maxChars !== void 0 && composer.text.trim().length > maxChars;
  const canSend = !busy && !uploading && !blockedByDecision && hasContent && !tooLong && loadStatus !== "loading";
  const serverTypes = limits?.attachment_types?.length ? limits.attachment_types.join(",") : void 0;
  const cid = React35.useCallback(() => handle.store.getState().conversationId, [handle]);
  return {
    text: composer.text,
    attachments: composer.attachments,
    busy,
    cancelling: status === "cancelling",
    uploading,
    blockedByDecision,
    canSend,
    /** The backend's `max_message_chars`, when it sets one. */
    maxChars,
    /** The draft is longer than `maxChars`; sending is blocked. */
    tooLong,
    attachmentsEnabled: Boolean(runtime.config.attachments) && attachmentsAllowed,
    accept: runtime.config.attachments?.accept ?? serverTypes,
    setText: (text2) => runtime.setDraft(text2, cid()),
    send: () => canSend ? runtime.send(handle.composer.getState().text, { conversationId: cid() }) : Promise.resolve(),
    cancel: () => runtime.cancel(cid()),
    addFiles: (files) => runtime.addAttachments(files, cid()),
    removeAttachment: (id) => runtime.removeAttachment(id, cid())
  };
}
function usePreference(key, fallback) {
  const runtime = useChatRuntime();
  const value = useStoreSelector(runtime.preferences, (p) => key in p ? p[key] : fallback);
  const set = React35.useCallback((v) => runtime.setPreference(key, v), [runtime, key]);
  return [value, set];
}
function useConversations() {
  const runtime = useChatRuntime();
  const state = useStoreSelector(runtime.conversations, (s) => s);
  const activeId = useStoreSelector(runtime.session, (s) => s.activeId);
  const [query, setQuery] = React35.useState("");
  const canArchive = useStoreSelector(runtime.chatConfig, (s) => s.capabilities.archive);
  const [archivedPref, setShowArchived] = usePreference("history.showArchived", false);
  const showArchived = canArchive && archivedPref;
  const items = React35.useMemo(
    () => chunkDEG3CCYD_js.filterConversations(
      state.items.filter((i) => showArchived || !i.archived),
      query
    ),
    [state.items, showArchived, query]
  );
  const groups = React35.useMemo(() => chunkDEG3CCYD_js.groupConversations(items), [items]);
  return {
    status: state.status,
    error: state.error,
    allItems: state.items,
    items,
    groups,
    activeId,
    runningIds: state.runningIds,
    isRunning: (id) => state.runningIds.includes(id),
    query,
    setQuery,
    showArchived,
    setShowArchived,
    /** The backend supports archiving (the `archive` capability). */
    canArchive,
    create: () => runtime.newConversation(),
    select: (id) => runtime.selectConversation(id),
    rename: (id, title) => runtime.renameConversation(id, title),
    remove: (id) => runtime.deleteConversation(id),
    archive: (id, archived) => runtime.archiveConversation(id, archived),
    refresh: () => runtime.refreshConversations()
  };
}
function useScope() {
  const runtime = useChatRuntime();
  const scope = useStoreSelector(runtime.scope, (s) => s);
  const allowed = useStoreSelector(runtime.chatConfig, (s) => s.capabilities.workflowContext);
  const summary = React35.useMemo(() => chunkDEG3CCYD_js.summarizeScope(scope.selection, scope.groups), [scope.selection, scope.groups]);
  const current = () => runtime.scope.getState();
  return {
    /** A catalog exists (the host's `scope`, or the config's workflows) and the backend takes workflow context. */
    enabled: (runtime.config.hasScope || scope.origin === "config") && allowed,
    status: scope.status,
    groups: scope.groups,
    selection: scope.selection,
    summary,
    isSelected: (groupId, itemId) => (scope.selection[groupId] ?? []).includes(itemId),
    groupState: (groupId) => {
      const g = scope.groups.find((x) => x.id === groupId);
      const n = (scope.selection[groupId] ?? []).length;
      if (!g || n === 0) return "none";
      return n >= g.items.length ? "all" : "some";
    },
    toggle: (groupId, itemId) => {
      const s = current();
      const set = new Set(s.selection[groupId] ?? []);
      if (set.has(itemId)) set.delete(itemId);
      else set.add(itemId);
      runtime.setScopeSelection({ ...s.selection, [groupId]: [...set] });
    },
    setGroup: (groupId, selected) => {
      const s = current();
      const g = s.groups.find((x) => x.id === groupId);
      if (!g) return;
      runtime.setScopeSelection({ ...s.selection, [groupId]: selected ? g.items.map((i) => i.id) : [] });
    },
    setSelection: runtime.setScopeSelection.bind(runtime)
  };
}
function useMessage() {
  const ctx = React35.useContext(MessageContext);
  if (!ctx) throw new Error("[agentic-chat] useMessage must be used inside a message (Message.Root / Thread.Messages).");
  return ctx;
}
function useBlock() {
  const ctx = React35.useContext(BlockContext);
  if (!ctx) throw new Error("[agentic-chat] useBlock must be used inside a rendered block.");
  return ctx;
}
function useHitl() {
  const runtime = useChatRuntime();
  const handle = useThreadHandle();
  const ctx = React35.useContext(BlockContext);
  const checkpoint = ctx?.block.checkpoint;
  const pendingId = useStoreSelector(handle.store, (s) => s.pendingCheckpoint?.checkpointId);
  const busy = useStoreSelector(handle.store, (s) => BUSY.has(s.run.status));
  const status = checkpoint?.status ?? "none";
  const canSubmit2 = Boolean(checkpoint) && (status === "pending" || status === "failed") && pendingId === checkpoint?.id && !busy;
  return {
    checkpoint,
    status,
    requires: checkpoint?.requires,
    decision: checkpoint?.decision,
    error: checkpoint?.error,
    isPending: status === "pending" || status === "failed",
    isSubmitting: status === "submitting",
    isResolved: status === "resolved",
    /** The card is the live question and the thread isn't busy. */
    canSubmit: canSubmit2,
    submit: (decision) => checkpoint && canSubmit2 ? runtime.resume(checkpoint.id, decision, { conversationId: handle.store.getState().conversationId ?? void 0 }) : Promise.resolve()
  };
}
function useBlockActions(block, message) {
  const runtime = useChatRuntime();
  const handle = useThreadHandle();
  const { onAction } = useChatContext();
  return React35.useMemo(() => {
    const cid = () => handle.store.getState().conversationId;
    return {
      send: (text2) => void runtime.send(text2, { conversationId: cid() }),
      resume: (decision) => block.checkpoint ? runtime.resume(block.checkpoint.id, decision, { conversationId: cid() ?? void 0 }) : Promise.resolve(),
      emit: (name, payload) => onAction?.({ name, payload, block, message, conversationId: cid() }),
      retry: () => void runtime.retry(cid())
    };
  }, [runtime, handle, onAction, block, message]);
}
function useChatEvent(type, listener) {
  const runtime = useChatRuntime();
  const ref = React35.useRef(listener);
  ref.current = listener;
  React35.useEffect(() => runtime.on(type, (...args) => ref.current(...args)), [runtime, type]);
}
function DefaultCrash() {
  const { labels } = useChatContext();
  return /* @__PURE__ */ jsxRuntime.jsx("div", { role: "note", "data-block-error": "", children: labels.blockCrashed });
}
function BlockRendererImpl({ block, message, isLast = false }) {
  const ctx = React35.useContext(ChatContext);
  if (!ctx) throw new Error("[agentic-chat] <Block> must be rendered inside <ChatProvider>.");
  const { registry } = ctx;
  const definition = registry.resolve(block.data);
  const actions = useBlockActions(block, message);
  const parsed = React35.useMemo(() => {
    if (!definition?.parse) return { ok: true, data: block.data };
    try {
      return { ok: true, data: definition.parse(block.data, block) };
    } catch (error) {
      return { ok: false, error };
    }
  }, [definition, block]);
  const Render = parsed.ok ? definition?.render : registry.fallback?.render;
  const blockContext = React35.useMemo(() => ({ block, message, definition }), [block, message, definition]);
  if (!Render) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(BlockContext.Provider, { value: blockContext, children: /* @__PURE__ */ jsxRuntime.jsx(
    BlockErrorBoundary,
    {
      resetKey: block.data,
      fallback: (error) => ctx.blockErrorFallback ? ctx.blockErrorFallback(error, block) : /* @__PURE__ */ jsxRuntime.jsx(DefaultCrash, {}),
      children: /* @__PURE__ */ jsxRuntime.jsx("div", { "data-block-id": block.id, "data-block-type": block.type, "data-block-status": block.status, style: { minWidth: 0 }, children: /* @__PURE__ */ jsxRuntime.jsx(
        Render,
        {
          block,
          data: parsed.ok ? parsed.data : block.data,
          status: block.status,
          checkpoint: block.checkpoint,
          message,
          actions,
          isLast
        }
      ) })
    }
  ) });
}
var BlockRenderer = React35.memo(
  BlockRendererImpl,
  (a, b) => a.block === b.block && a.isLast === b.isLast && a.message.id === b.message.id && a.message.status === b.message.status
);
function MessageBlocks({ filter, renderGroup, renderBlock }) {
  const msg = React35.useContext(MessageContext);
  const { registry, runtime } = useChatContext();
  const hitl = useStoreSelector(runtime.chatConfig, (s) => s.capabilities.hitl);
  if (!msg) throw new Error("[agentic-chat] <Message.Blocks> must be inside <Message.Root>.");
  const { message } = msg;
  const visible = message.blocks.filter((b) => !b.pairedWith && (hitl || b.category !== "hitl"));
  const blocks = filter ? visible.filter(filter) : visible;
  const streaming = message.status === "streaming";
  const segments = [];
  for (const b of blocks) {
    const group = registry.resolve(b.data)?.group;
    const last = segments[segments.length - 1];
    if (group && last && last.group === group) last.blocks.push(b);
    else segments.push({ group, blocks: [b] });
  }
  return /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children: segments.map((seg, i) => {
    const children = seg.blocks.map((b, j) => {
      const node = /* @__PURE__ */ jsxRuntime.jsx(
        BlockRenderer,
        {
          block: b,
          message,
          isLast: streaming && i === segments.length - 1 && j === seg.blocks.length - 1
        },
        b.id
      );
      return renderBlock ? /* @__PURE__ */ jsxRuntime.jsx(React35.Fragment, { children: renderBlock(node, b) }, b.id) : node;
    });
    const key = seg.blocks[0].id;
    return /* @__PURE__ */ jsxRuntime.jsx(React35.Fragment, { children: seg.group && renderGroup ? renderGroup(seg.group, children, seg.blocks) : children }, key);
  }) });
}
var ComposerContext = React35.createContext(null);
function useComposerContext() {
  const ctx = React35.useContext(ComposerContext);
  if (!ctx) throw new Error("[agentic-chat] Composer parts must be inside <Composer.Root>.");
  return ctx;
}
var ComposerRoot = React35.forwardRef(
  function ComposerRoot2({ asChild, onSubmit, ...props }, ref) {
    const composer = useComposer();
    const Comp = asChild ? reactSlot.Slot : "form";
    return /* @__PURE__ */ jsxRuntime.jsx(ComposerContext.Provider, { value: composer, children: /* @__PURE__ */ jsxRuntime.jsx(
      Comp,
      {
        ref,
        "data-busy": composer.busy ? "" : void 0,
        "data-blocked": composer.blockedByDecision ? "" : void 0,
        onSubmit: (e) => {
          e.preventDefault();
          onSubmit?.(e);
          void composer.send();
        },
        ...props
      }
    ) });
  }
);
var ComposerInput = React35.forwardRef(function ComposerInput2({ submitOnEnter = true, minRows = 1, maxRows = 8, refocus = true, onKeyDown, placeholder, disabled, style, ...props }, ref) {
  const c = useComposerContext();
  const labels = useLabels();
  const inner = React35.useRef(null);
  React35.useImperativeHandle(ref, () => inner.current, []);
  useIsomorphicLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const cs = typeof getComputedStyle === "function" ? getComputedStyle(el) : null;
    const line2 = cs ? parseFloat(cs.lineHeight) || 20 : 20;
    const pad = cs ? parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) : 0;
    el.style.height = "auto";
    const max = line2 * maxRows + pad;
    const min = line2 * minRows + pad;
    el.style.height = `${Math.max(min, Math.min(el.scrollHeight, max))}px`;
    el.style.overflowY = el.scrollHeight > max ? "auto" : "hidden";
  }, [c.text, minRows, maxRows]);
  const wasBusy = React35.useRef(c.busy);
  useIsomorphicLayoutEffect(() => {
    if (refocus && wasBusy.current && !c.busy) inner.current?.focus({ preventScroll: true });
    wasBusy.current = c.busy;
  }, [c.busy, refocus]);
  const blocked = c.blockedByDecision;
  return /* @__PURE__ */ jsxRuntime.jsx(
    "textarea",
    {
      ref: inner,
      rows: minRows,
      "aria-label": labels.composerLabel,
      placeholder: blocked ? labels.composerAwaitingDecision : placeholder ?? labels.composerPlaceholder,
      value: c.text,
      disabled: disabled || blocked,
      onChange: (e) => c.setText(e.target.value),
      onKeyDown: (e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented || !submitOnEnter) return;
        if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing && e.keyCode !== 229) {
          e.preventDefault();
          void c.send();
        }
      },
      onPaste: (e) => {
        if (!c.attachmentsEnabled) return;
        const files = [...e.clipboardData.files];
        if (files.length) {
          e.preventDefault();
          c.addFiles(files);
        }
      },
      style: { resize: "none", ...style },
      ...props
    }
  );
});
var ComposerSend = React35.forwardRef(function ComposerSend2({ asChild, disabled, ...props }, ref) {
  const c = useComposerContext();
  const labels = useLabels();
  const Comp = asChild ? reactSlot.Slot : "button";
  return /* @__PURE__ */ jsxRuntime.jsx(Comp, { ref, type: "submit", "aria-label": labels.send, disabled: disabled || !c.canSend, ...props });
});
var ComposerCancel = React35.forwardRef(function ComposerCancel2({ asChild, onClick, ...props }, ref) {
  const c = useComposerContext();
  const labels = useLabels();
  if (!c.busy) return null;
  const Comp = asChild ? reactSlot.Slot : "button";
  return /* @__PURE__ */ jsxRuntime.jsx(
    Comp,
    {
      ref,
      type: "button",
      "aria-label": labels.stop,
      disabled: c.cancelling,
      onClick: (e) => {
        onClick?.(e);
        void c.cancel();
      },
      ...props
    }
  );
});
var ComposerAttachmentInput = React35.forwardRef(
  function ComposerAttachmentInput2({ asChild, multiple = true, onClick, ...props }, ref) {
    const c = useComposerContext();
    const labels = useLabels();
    const input = React35.useRef(null);
    if (!c.attachmentsEnabled) return null;
    const Comp = asChild ? reactSlot.Slot : "button";
    return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        "input",
        {
          ref: input,
          type: "file",
          hidden: true,
          multiple,
          accept: c.accept,
          onChange: (e) => {
            const files = e.target.files ? [...e.target.files] : [];
            if (files.length) c.addFiles(files);
            e.target.value = "";
          }
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        Comp,
        {
          ref,
          type: "button",
          "aria-label": labels.attach,
          onClick: (e) => {
            onClick?.(e);
            input.current?.click();
          },
          ...props
        }
      )
    ] });
  }
);
function ComposerAttachments({
  children
}) {
  const c = useComposerContext();
  if (!c.attachments.length) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children: c.attachments.map((a) => children(a, () => c.removeAttachment(a.id))) });
}
var MessageRoot = React35.forwardRef(
  function MessageRoot2({ asChild, ...props }, ref) {
    const ctx = React35.useContext(MessageContext);
    const Comp = asChild ? reactSlot.Slot : "div";
    return /* @__PURE__ */ jsxRuntime.jsx(
      Comp,
      {
        ref,
        "data-message-id": ctx?.message.id,
        "data-role": ctx?.message.role,
        "data-status": ctx?.message.status,
        ...props
      }
    );
  }
);
function MessageIf({ role, status, last, children }) {
  const ctx = React35.useContext(MessageContext);
  if (!ctx) return null;
  if (role && ctx.message.role !== role) return null;
  if (status && !(Array.isArray(status) ? status : [status]).includes(ctx.message.status)) return null;
  if (last !== void 0 && ctx.isLast !== last) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children });
}
function messageText(message, toText) {
  return message.blocks.filter((b) => !b.pairedWith).map((b) => {
    const custom = toText?.(b);
    if (custom !== void 0) return custom;
    const d = b.data;
    return typeof d.text === "string" ? d.text : "";
  }).filter(Boolean).join("\n\n");
}
function SuggestionsRoot({
  prompts,
  children
}) {
  const meta = useThreadMeta();
  const list = prompts ?? meta.suggestedPrompts;
  if (!list.length) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children: list.map((p, i) => children(p, i)) });
}
var SuggestionItem = React35.forwardRef(function SuggestionItem2({ asChild, prompt, onClick, children, ...props }, ref) {
  const { send } = useChatActions();
  const Comp = asChild ? reactSlot.Slot : "button";
  return /* @__PURE__ */ jsxRuntime.jsx(
    Comp,
    {
      ref,
      type: "button",
      onClick: (e) => {
        onClick?.(e);
        void send(prompt.prompt);
      },
      ...props,
      children: children ?? prompt.label
    }
  );
});
function ConversationListRoot({ children }) {
  const api = useConversations();
  return /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children: children(api) });
}
var ConversationListItem = React35.forwardRef(
  function ConversationListItem2({ asChild, conversation, onClick, children, ...props }, ref) {
    const { activeId } = useConversations();
    const { selectConversation } = useChatActions();
    const Comp = asChild ? reactSlot.Slot : "button";
    const active = activeId === conversation.id;
    return /* @__PURE__ */ jsxRuntime.jsx(
      Comp,
      {
        ref,
        type: "button",
        "aria-current": active ? "page" : void 0,
        "data-active": active ? "" : void 0,
        onClick: (e) => {
          onClick?.(e);
          void selectConversation(conversation.id);
        },
        ...props,
        children: children ?? conversation.title
      }
    );
  }
);
var ConversationListNew = React35.forwardRef(function ConversationListNew2({ asChild, onClick, ...props }, ref) {
  const { newConversation } = useChatActions();
  const Comp = asChild ? reactSlot.Slot : "button";
  return /* @__PURE__ */ jsxRuntime.jsx(
    Comp,
    {
      ref,
      type: "button",
      onClick: (e) => {
        onClick?.(e);
        void newConversation().catch(() => void 0);
      },
      ...props
    }
  );
});
var ChoiceContext = React35.createContext(null);
function useHitlChoice() {
  const ctx = React35.useContext(ChoiceContext);
  if (!ctx) throw new Error("[agentic-chat] Hitl parts must be inside <Hitl.Root>.");
  return ctx;
}
function HitlRoot({
  multiple = false,
  initial = [],
  children
}) {
  const hitl = useHitl();
  const resolved = hitl.decision;
  const [selected, setSelected] = React35.useState(
    Array.isArray(resolved) ? resolved.map(String) : typeof resolved === "string" ? [resolved] : initial
  );
  const toggle = (value) => setSelected((prev) => multiple ? prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value] : [value]);
  return /* @__PURE__ */ jsxRuntime.jsx(ChoiceContext.Provider, { value: { multiple, selected, toggle, hitl }, children });
}
var HitlOption = React35.forwardRef(function HitlOption2({ asChild, value, onClick, ...props }, ref) {
  const { selected, toggle, multiple, hitl } = useHitlChoice();
  const Comp = asChild ? reactSlot.Slot : "button";
  const checked = selected.includes(value);
  return /* @__PURE__ */ jsxRuntime.jsx(
    Comp,
    {
      ref,
      type: "button",
      role: multiple ? "checkbox" : "radio",
      "aria-checked": checked,
      "data-checked": checked ? "" : void 0,
      disabled: !hitl.canSubmit,
      onClick: (e) => {
        onClick?.(e);
        toggle(value);
      },
      ...props
    }
  );
});
var HitlSubmit = React35.forwardRef(
  function HitlSubmit2({ asChild, toDecision, disabled, onClick, ...props }, ref) {
    const { selected, multiple, hitl } = useHitlChoice();
    const Comp = asChild ? reactSlot.Slot : "button";
    return /* @__PURE__ */ jsxRuntime.jsx(
      Comp,
      {
        ref,
        type: "button",
        disabled: disabled || !hitl.canSubmit || selected.length === 0,
        onClick: (e) => {
          onClick?.(e);
          void hitl.submit(toDecision ? toDecision(selected) : multiple ? selected : selected[0] ?? "");
        },
        ...props
      }
    );
  }
);
var ScrollContext = React35.createContext(null);
function useThreadScroll() {
  const ctx = React35.useContext(ScrollContext);
  if (!ctx) throw new Error("[agentic-chat] useThreadScroll must be used inside <Thread.Root>.");
  return ctx;
}
var BOTTOM_THRESHOLD = 48;
var isAtBottom = (el) => el.scrollHeight - el.scrollTop - el.clientHeight < BOTTOM_THRESHOLD;
function useScrollController() {
  const viewportRef = React35.useRef(null);
  const contentRef = React35.useRef(null);
  const atBottomRef = React35.useRef(true);
  const [atBottom, setAtBottom] = React35.useState(true);
  const onScroll = React35.useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const next = isAtBottom(el);
    atBottomRef.current = next;
    setAtBottom(next);
  }, []);
  const scrollToBottom = React35.useCallback((behavior = "smooth") => {
    const el = viewportRef.current;
    if (!el) return;
    atBottomRef.current = true;
    setAtBottom(true);
    if (typeof el.scrollTo === "function") el.scrollTo({ top: el.scrollHeight, behavior });
    else el.scrollTop = el.scrollHeight;
  }, []);
  useIsomorphicLayoutEffect(() => {
    const content = contentRef.current;
    const el = viewportRef.current;
    if (!content || !el || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      if (atBottomRef.current) el.scrollTop = el.scrollHeight;
      else if (isAtBottom(el)) {
        atBottomRef.current = true;
        setAtBottom(true);
      }
    });
    ro.observe(content);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return React35.useMemo(() => ({ atBottom, scrollToBottom, viewportRef, contentRef, onScroll }), [atBottom, scrollToBottom, onScroll]);
}
var ThreadRoot = React35.forwardRef(function ThreadRoot2({ asChild, ...props }, ref) {
  const controller = useScrollController();
  const Comp = asChild ? reactSlot.Slot : "div";
  return /* @__PURE__ */ jsxRuntime.jsx(ScrollContext.Provider, { value: controller, children: /* @__PURE__ */ jsxRuntime.jsx(Comp, { ref, "data-chat-thread": "", ...props }) });
});
var ThreadViewport = React35.forwardRef(function ThreadViewport2({ children, style, onScroll, contentProps, ...props }, ref) {
  const c = useThreadScroll();
  const setRef = (el) => {
    c.viewportRef.current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) ref.current = el;
  };
  return /* @__PURE__ */ jsxRuntime.jsx(
    "div",
    {
      ref: setRef,
      role: "log",
      "aria-live": "off",
      "data-at-bottom": c.atBottom ? "" : void 0,
      onScroll: (e) => {
        c.onScroll();
        onScroll?.(e);
      },
      style: { overflowY: "auto", overscrollBehavior: "contain", ...style },
      ...props,
      children: /* @__PURE__ */ jsxRuntime.jsx("div", { ref: c.contentRef, ...contentProps, children })
    }
  );
});
function DefaultMessage() {
  return /* @__PURE__ */ jsxRuntime.jsx(MessageBlocks, {});
}
function ThreadMessages({ components, children }) {
  const messages = useThread((s) => s.messages);
  return /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children: messages.map((m, i) => {
    const isLast = i === messages.length - 1;
    const Custom = m.role === "user" ? components?.UserMessage : components?.AssistantMessage;
    return /* @__PURE__ */ jsxRuntime.jsx(MessageContext.Provider, { value: { message: m, isLast }, children: children ? children(m, i) : Custom ? /* @__PURE__ */ jsxRuntime.jsx(Custom, { message: m }) : /* @__PURE__ */ jsxRuntime.jsx(DefaultMessage, {}) }, m.id);
  }) });
}
function ThreadEmpty({ children }) {
  const show = useThread((s) => s.messages.length === 0 && s.loadStatus !== "loading" && s.loadStatus !== "error");
  return show ? /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children }) : null;
}
function ThreadIf({ empty, running, loading, error, paused, children }) {
  const ok = useThread((s) => {
    const isRunning = s.run.status === "submitting" || s.run.status === "streaming" || s.run.status === "cancelling";
    if (empty !== void 0 && s.messages.length === 0 !== empty) return false;
    if (running !== void 0 && isRunning !== running) return false;
    if (loading !== void 0 && s.loadStatus === "loading" !== loading) return false;
    if (error !== void 0 && (s.loadStatus === "error" || s.run.status === "error") !== error) return false;
    if (paused !== void 0 && Boolean(s.pendingCheckpoint) !== paused) return false;
    return true;
  });
  return ok ? /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children }) : null;
}
function ThreadStatus({ children }) {
  const label = useThread(
    (s) => s.run.status === "streaming" || s.run.status === "submitting" || s.run.status === "cancelling" ? s.run.statusLabel ?? "" : ""
  );
  return /* @__PURE__ */ jsxRuntime.jsx("div", { "aria-live": "polite", "aria-atomic": "true", "data-chat-status": "", children: label ? children ? children(label) : label : null });
}
var ThreadScrollToBottom = React35.forwardRef(
  function ThreadScrollToBottom2({ asChild, onClick, ...props }, ref) {
    const c = useThreadScroll();
    if (c.atBottom) return null;
    const Comp = asChild ? reactSlot.Slot : "button";
    return /* @__PURE__ */ jsxRuntime.jsx(
      Comp,
      {
        ref,
        type: "button",
        onClick: (e) => {
          c.scrollToBottom();
          onClick?.(e);
        },
        ...props
      }
    );
  }
);

// src/chat/react/primitives/index.ts
var Thread = {
  Root: ThreadRoot,
  Viewport: ThreadViewport,
  Messages: ThreadMessages,
  Empty: ThreadEmpty,
  If: ThreadIf,
  Status: ThreadStatus,
  ScrollToBottom: ThreadScrollToBottom
};
var Message = {
  Root: MessageRoot,
  Blocks: MessageBlocks,
  If: MessageIf
};
var Composer = {
  Root: ComposerRoot,
  Input: ComposerInput,
  Send: ComposerSend,
  Cancel: ComposerCancel,
  AttachmentInput: ComposerAttachmentInput,
  Attachments: ComposerAttachments
};
var Suggestions = {
  Root: SuggestionsRoot,
  Item: SuggestionItem
};
var ConversationList = {
  Root: ConversationListRoot,
  Item: ConversationListItem,
  New: ConversationListNew
};
var Hitl = {
  Root: HitlRoot,
  Option: HitlOption,
  Submit: HitlSubmit
};
var sizeStyles = {
  lg: {
    width: 44,
    height: 44,
    padding: 0
  },
  md: {
    width: 36,
    height: 36,
    padding: 0
  },
  sm: {
    width: 32,
    height: 32,
    padding: 0
  }
};
var iconSizeStyles = {
  lg: { width: 24, height: 24 },
  md: { width: 24, height: 24 },
  sm: { width: 16, height: 16 }
};
var StyledIconButton = styles.styled(material.IconButton, {
  shouldForwardProp: (prop) => prop !== "neofloVariant" && prop !== "neofloAppearance" && prop !== "neofloSize"
})(
  ({ theme, neofloVariant, neofloAppearance, neofloSize }) => ({
    // 8px (`Scale/200`), matching Button. Its own component set moved
    // off the circle in the same 11 August update (node 983:17629),
    // so this is not just inherited from Button's shape.
    borderRadius: chunkYUVSZDAL_js.radius.sm,
    ...sizeStyles[neofloSize],
    // Direct-child selector only -- the loading spinner's `<svg>` is
    // nested several levels deep and must keep its own default size.
    "& > svg": iconSizeStyles[neofloSize],
    ...chunkYUVSZDAL_js.appearanceStyles(theme, neofloVariant, neofloAppearance, "iconButton"),
    // MUI hides the glyph behind the spinner via `color: transparent`
    // on this class, but it loses to the `&.Mui-disabled` colour above
    // (loading also sets `disabled`) since both rules tie on
    // specificity and this one is declared first. Re-declaring it last
    // restores the intended precedence.
    "&.MuiIconButton-loading": { color: "transparent" }
  })
);
var IconButton = React35__namespace.forwardRef(
  ({ variant = "primary", appearance = "contained", size = "md", ...rest }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
    StyledIconButton,
    {
      ref,
      neofloVariant: variant,
      neofloAppearance: appearance,
      neofloSize: size,
      ...rest
    }
  )
);
IconButton.displayName = "IconButton";
var BUBBLE_TYPE = {
  size: chunkYUVSZDAL_js.typography.body.b2.size,
  leading: chunkYUVSZDAL_js.typography.body.b1.leading,
  /** Not on the ladder. 0.48px at 12px, straight off the sheet. */
  letterSpacing: 0.04
};
var MAX_WIDTH = 300 + 2 * chunkYUVSZDAL_js.spacing.component.sm;
var ARROW_WIDTH = chunkYUVSZDAL_js.spacing.component.sm;
function TooltipBase({ arrow = true, className, classes, ...rest }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    material.Tooltip,
    {
      ...rest,
      arrow,
      classes: {
        ...classes,
        popper: [classes?.popper, className].filter(Boolean).join(" ")
      }
    }
  );
}
TooltipBase.displayName = "TooltipBase";
var Tooltip = styles.styled(TooltipBase)(({ theme }) => ({
  [`& .${material.tooltipClasses.tooltip}`]: {
    maxWidth: MAX_WIDTH,
    padding: `${chunkYUVSZDAL_js.spacing.component.xs}px ${chunkYUVSZDAL_js.spacing.component.sm}px`,
    borderRadius: chunkYUVSZDAL_js.radius.sm,
    /*
     * The sheet draws three stacked 1-2px shadows at 6-10% off the
     * `shadow/tint/*` variables, which read as a hairline edge rather
     * than elevation and are not on the token scale. `elevation.medium`
     * is the effect style the design team named for "dropdowns,
     * tooltips, floating elements" (DESIGNER_QUESTIONS.md #10) and is
     * what `Menu` already floats on, so the two overlay surfaces agree.
     * The conflict between the two designer sources is #34.
     */
    boxShadow: chunkYUVSZDAL_js.elevation.medium,
    fontSize: BUBBLE_TYPE.size,
    lineHeight: `${BUBBLE_TYPE.leading}px`,
    letterSpacing: `${BUBBLE_TYPE.letterSpacing}em`,
    // The sheet sets 55 Roman; MUI's default is `fontWeightMedium`.
    fontWeight: chunkYUVSZDAL_js.fontWeights.regular,
    ...chunkYUVSZDAL_js.paired(theme, {
      backgroundColor: chunkYUVSZDAL_js.surface.layers.card6OnColor,
      color: chunkYUVSZDAL_js.text.default["heading on-color"]
    })
  },
  /*
   * The tip paints from `currentColor`, so it takes `color` rather than
   * a background and stays welded to the bubble's fill in both schemes.
   */
  [`& .${material.tooltipClasses.arrow}`]: {
    fontSize: ARROW_WIDTH,
    ...chunkYUVSZDAL_js.paired(theme, { color: chunkYUVSZDAL_js.surface.layers.card6OnColor })
  }
}));
Tooltip.displayName = "Tooltip";
var ICON_SIZE_PX = 20;
var CLOSE_SIZE_PX = 16;
var ALERT_ICON = /* @__PURE__ */ jsxRuntime.jsx(react.WarningDiamondIcon, { weight: "fill", size: ICON_SIZE_PX });
var AlertCloseIcon = React35__namespace.forwardRef(function AlertCloseIcon2(props, ref) {
  const { ownerState, ...rest } = props;
  return /* @__PURE__ */ jsxRuntime.jsx(react.XIcon, { ref, size: CLOSE_SIZE_PX, ...rest });
});
AlertCloseIcon.displayName = "AlertCloseIcon";
var roleTokens = {
  error: {
    floatBg: chunkYUVSZDAL_js.surface.error.default,
    floatBorder: chunkYUVSZDAL_js.border.error.default,
    fillBg: chunkYUVSZDAL_js.surface.error.subtle,
    title: chunkYUVSZDAL_js.text.error[1],
    body: chunkYUVSZDAL_js.text.error[2],
    glyph: chunkYUVSZDAL_js.icon.error[2],
    action: chunkYUVSZDAL_js.text.error[2]
  },
  warning: {
    floatBg: chunkYUVSZDAL_js.surface.warning.default,
    floatBorder: chunkYUVSZDAL_js.border.warning.default,
    fillBg: chunkYUVSZDAL_js.surface.warning.subtle,
    title: chunkYUVSZDAL_js.text.warning[0],
    body: chunkYUVSZDAL_js.text.warning[2],
    glyph: chunkYUVSZDAL_js.icon.warning[2],
    action: chunkYUVSZDAL_js.text.warning[2]
  },
  success: {
    floatBg: chunkYUVSZDAL_js.surface.success.default,
    floatBorder: chunkYUVSZDAL_js.border.success.default,
    fillBg: chunkYUVSZDAL_js.surface.success.subtle,
    title: chunkYUVSZDAL_js.text.success[1],
    body: chunkYUVSZDAL_js.text.success[2],
    glyph: chunkYUVSZDAL_js.icon.success[3],
    action: chunkYUVSZDAL_js.text.success[2]
  },
  info: {
    floatBg: chunkYUVSZDAL_js.surface.information.default,
    floatBorder: chunkYUVSZDAL_js.border.information.default,
    // `surface.primary.subtle`, not `information/subtle`. The latter is
    // `blue/100` (`#d1dcf9`), several rungs louder than the near-white
    // fills the other three take, so the sheet's choice is also the one
    // that keeps all four fills at one lightness.
    fillBg: chunkYUVSZDAL_js.surface.primary.subtle,
    title: chunkYUVSZDAL_js.text.primary[1],
    body: chunkYUVSZDAL_js.text.primary[2],
    glyph: chunkYUVSZDAL_js.icon.information[2],
    action: chunkYUVSZDAL_js.text.information[2]
  }
};
var PADDING_PX = chunkYUVSZDAL_js.spacing.component.md;
var GAP_PX = chunkYUVSZDAL_js.spacing.component.xs;
var TITLE_GAP_PX = chunkYUVSZDAL_js.spacing.component.xxs;
var RADIUS_PX = chunkYUVSZDAL_js.spacing.component.xs;
var StyledAlert = styles.styled(material.Alert, {
  shouldForwardProp: (prop) => prop !== "neofloFloating" && prop !== "neofloHasTitle"
})(({ theme, severity, neofloFloating, neofloHasTitle }) => {
  const role = roleTokens[severity ?? "info"];
  const surfaceTokens = {
    backgroundColor: neofloFloating ? role.floatBg : role.fillBg,
    color: role.body
  };
  if (neofloFloating) {
    surfaceTokens.borderColor = role.floatBorder;
  }
  return {
    // MUI stretches `.MuiAlert-icon`/`.MuiAlert-message`/`.MuiAlert-action`
    // to match whichever is tallest (e.g. the close button), then only
    // `.MuiAlert-message` re-centres itself inside that extra height — the
    // icon stays pinned near its own top padding, so the gap grows with
    // however much taller the action makes the row. `flex-start` keeps
    // every child at its own natural height, which is also the sheet's
    // `items-start`.
    alignItems: "flex-start",
    padding: PADDING_PX,
    ...chunkYUVSZDAL_js.paired(theme, surfaceTokens),
    ...neofloFloating ? { borderWidth: 1, borderStyle: "solid", borderRadius: RADIUS_PX } : (
      // The flat style is drawn full-bleed and square: it belongs to the
      // region it sits at the top of, not to itself.
      { borderRadius: 0 }
    ),
    "& .MuiAlert-icon": {
      // MUI's own 7px vertical padding is tuned for its 22px Material
      // glyph. The sheet's 20px box against the title's 20px line-height
      // needs none: both start at the same edge and align exactly.
      padding: 0,
      marginRight: GAP_PX,
      ...chunkYUVSZDAL_js.paired(theme, { color: role.glyph })
    },
    "& .MuiAlert-message": {
      padding: 0,
      // Lets the text column shrink so a long message wraps instead of
      // pushing the action out of the box.
      minWidth: 0,
      ...neofloHasTitle ? {
        fontSize: chunkYUVSZDAL_js.typography.body.caption.size,
        lineHeight: `${chunkYUVSZDAL_js.typography.body.caption.leading}px`,
        letterSpacing: `${chunkYUVSZDAL_js.typography.body.caption.letterSpacing}em`
      } : (
        // The sheet only draws the titled composition, where the message
        // is the 10px second line under a 13px first one. With no title
        // that line is the whole alert, and 10px alone reads as a
        // caption that lost its heading — so it takes the title's own
        // slot instead. An extrapolation, not a transcription:
        // DESIGNER_QUESTIONS.md #52 asks for the case to be drawn.
        {
          fontSize: chunkYUVSZDAL_js.typography.body.b1.size,
          lineHeight: `${chunkYUVSZDAL_js.typography.body.b1.leading}px`,
          letterSpacing: `${chunkYUVSZDAL_js.typography.body.b1.letterSpacing}em`
        }
      )
    },
    "& .MuiAlertTitle-root": {
      margin: `0 0 ${TITLE_GAP_PX}px`,
      fontSize: chunkYUVSZDAL_js.typography.body.b1.size,
      lineHeight: `${chunkYUVSZDAL_js.typography.body.b1.leading}px`,
      letterSpacing: `${chunkYUVSZDAL_js.typography.body.b1.letterSpacing}em`,
      // Regular, not MUI's 500. The sheet separates the two lines by size
      // and colour and leaves both at the same weight.
      fontWeight: chunkYUVSZDAL_js.fontWeights.regular,
      ...chunkYUVSZDAL_js.paired(theme, { color: role.title })
    },
    "& .MuiAlert-action": {
      padding: 0,
      margin: 0,
      marginLeft: "auto",
      paddingLeft: PADDING_PX,
      gap: GAP_PX,
      alignItems: "center",
      ...chunkYUVSZDAL_js.paired(theme, { color: role.action })
    }
  };
});
var defaultIconMapping = {
  error: ALERT_ICON,
  warning: ALERT_ICON,
  success: ALERT_ICON,
  info: ALERT_ICON
};
var Alert = React35__namespace.forwardRef(
  ({
    severity = "info",
    floating = false,
    title,
    icon: icon2,
    iconMapping,
    slots,
    children,
    ...rest
  }, ref) => /* @__PURE__ */ jsxRuntime.jsxs(
    StyledAlert,
    {
      ref,
      severity,
      neofloFloating: floating,
      neofloHasTitle: title !== void 0 && title !== null,
      icon: icon2,
      iconMapping: { ...defaultIconMapping, ...iconMapping },
      slots: { closeIcon: AlertCloseIcon, ...slots },
      ...rest,
      children: [
        title ? /* @__PURE__ */ jsxRuntime.jsx(material.AlertTitle, { children: title }) : null,
        children
      ]
    }
  )
);
Alert.displayName = "Alert";

// src/components/_shared/selectorStyles.ts
var SELECTOR_SIZE_PX = {
  sm: 12,
  md: 16
};
var SELECTOR_BORDER_WIDTH_PX = 1;
var SELECTOR_TARGET_SIZE_PX = 32;
function selectorInsetPx(size) {
  return (SELECTOR_TARGET_SIZE_PX - SELECTOR_SIZE_PX[size]) / 2;
}
var onAccent = chunkYUVSZDAL_js.modePair(
  chunkYUVSZDAL_js.icon.default["heading on-color"],
  chunkYUVSZDAL_js.icon.default["heading on-color"],
  "light",
  "light"
);
var selectorTokens = {
  restingFill: chunkYUVSZDAL_js.surface.layers.card1,
  restingBorder: chunkYUVSZDAL_js.border.primary.default,
  hoverFill: chunkYUVSZDAL_js.surface.primary.subtle,
  hoverBorder: chunkYUVSZDAL_js.border.primary.defaultHover,
  accent: chunkYUVSZDAL_js.surface.primary.default,
  onAccent,
  disabledFill: chunkYUVSZDAL_js.surface.disabled.default,
  disabledBorder: chunkYUVSZDAL_js.border.disabled.default,
  disabledMark: chunkYUVSZDAL_js.icon.disabled.default
};
var SelectorFormControlLabel = styles.styled(material.FormControlLabel)(
  ({ theme }) => ({
    marginLeft: 0,
    marginRight: 0,
    "& .MuiFormControlLabel-label": {
      fontFamily: theme.typography.fontFamily,
      fontSize: chunkYUVSZDAL_js.typography.body.b1.size,
      fontWeight: chunkYUVSZDAL_js.fontWeights.medium,
      lineHeight: `${chunkYUVSZDAL_js.typography.body.b1.leading}px`,
      ...chunkYUVSZDAL_js.paired(theme, { color: chunkYUVSZDAL_js.text.default.b1 }),
      "&.Mui-disabled": chunkYUVSZDAL_js.paired(theme, { color: chunkYUVSZDAL_js.text.disabled.default })
    }
  })
);
var BOX_RADIUS_PX = 2;
var CHECK_GLYPH = {
  sm: {
    width: 7.2,
    height: 5.4,
    viewBox: "0 0 7.2 5.4",
    d: "M0.6 3L2.65717 4.6L6.6 0.6",
    strokeWidth: 1.2
  },
  md: {
    width: 9.5,
    height: 7.8375,
    viewBox: "0 0 9.5 7.8375",
    d: "M0.75 4.35L3.03572 6.75L8.75 0.75",
    strokeWidth: 1.5
  }
};
var DASH_GLYPH = {
  sm: {
    width: 7.5,
    height: 1.5,
    viewBox: "0 0 7.5 1.5",
    d: "M0.75 0.75H6.75",
    strokeWidth: 1.5
  },
  md: {
    width: 9.5,
    height: 1.5,
    viewBox: "0 0 9.5 1.5",
    d: "M0.75 0.75H8.75",
    strokeWidth: 1.5
  }
};
function CheckboxGlyph({ mark }) {
  return /* @__PURE__ */ jsxRuntime.jsx("span", { className: "NeofloCheckbox-box", children: mark && /* @__PURE__ */ jsxRuntime.jsx(
    "svg",
    {
      width: mark.width,
      height: mark.height,
      viewBox: mark.viewBox,
      fill: "none",
      "aria-hidden": "true",
      focusable: "false",
      children: /* @__PURE__ */ jsxRuntime.jsx(
        "path",
        {
          d: mark.d,
          stroke: "currentColor",
          strokeWidth: mark.strokeWidth,
          strokeLinecap: "round"
        }
      )
    }
  ) });
}
CheckboxGlyph.displayName = "CheckboxGlyph";
var StyledCheckbox = styles.styled(material.Checkbox, {
  shouldForwardProp: (prop) => prop !== "neofloSize"
})(({ theme, neofloSize }) => ({
  padding: selectorInsetPx(neofloSize),
  "& .NeofloCheckbox-box": {
    // `border-box`, so the ring eats into the 16 rather than adding to
    // it — the sheet's symbol measures 16 with its stroke already in it.
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: SELECTOR_SIZE_PX[neofloSize],
    height: SELECTOR_SIZE_PX[neofloSize],
    borderRadius: BOX_RADIUS_PX,
    borderWidth: SELECTOR_BORDER_WIDTH_PX,
    borderStyle: "solid",
    ...chunkYUVSZDAL_js.paired(theme, {
      backgroundColor: selectorTokens.restingFill,
      borderColor: selectorTokens.restingBorder
    })
  },
  "&:hover .NeofloCheckbox-box": chunkYUVSZDAL_js.paired(theme, {
    backgroundColor: selectorTokens.hoverFill,
    borderColor: selectorTokens.hoverBorder
  }),
  // Checked and indeterminate are one cell on the sheet: the box fills
  // with the accent and the mark changes from a tick to a dash. The
  // border takes the fill's own colour rather than being dropped, so the
  // box stays 16 across all six states instead of gaining back the two
  // pixels the ring was eating.
  [`&.Mui-checked .NeofloCheckbox-box,
    &.MuiCheckbox-indeterminate .NeofloCheckbox-box`]: chunkYUVSZDAL_js.paired(theme, {
    backgroundColor: selectorTokens.accent,
    borderColor: selectorTokens.accent,
    color: selectorTokens.onAccent
  }),
  // Last, so it outranks the hover and checked rules at equal
  // specificity. MUI already stops the pointer on a disabled control,
  // so the hover half is ordering rather than a live conflict.
  "&.Mui-disabled .NeofloCheckbox-box": chunkYUVSZDAL_js.paired(theme, {
    backgroundColor: selectorTokens.disabledFill,
    borderColor: selectorTokens.disabledBorder,
    color: selectorTokens.disabledMark
  })
}));
var Checkbox = React35__namespace.forwardRef(
  ({ label, size = "md", "aria-label": ariaLabel, ...rest }, ref) => {
    const control = /* @__PURE__ */ jsxRuntime.jsx(
      StyledCheckbox,
      {
        ref,
        neofloSize: size,
        icon: /* @__PURE__ */ jsxRuntime.jsx(CheckboxGlyph, {}),
        checkedIcon: /* @__PURE__ */ jsxRuntime.jsx(CheckboxGlyph, { mark: CHECK_GLYPH[size] }),
        indeterminateIcon: /* @__PURE__ */ jsxRuntime.jsx(CheckboxGlyph, { mark: DASH_GLYPH[size] }),
        slotProps: { input: { "aria-label": ariaLabel } },
        ...rest
      }
    );
    if (label === void 0 || label === null) {
      return control;
    }
    return /* @__PURE__ */ jsxRuntime.jsx(SelectorFormControlLabel, { control, label });
  }
);
Checkbox.displayName = "Checkbox";
var ListVariantContext = React35__namespace.createContext(
  { variant: "default", depth: 0 }
);

// src/components/List/listTokens.ts
var LIST_ROW_PADDING_PX = 16;
var LIST_CONTENT_GAP_PX = chunkYUVSZDAL_js.spacing.component.xs;
var LIST_ACTION_GAP_PX = chunkYUVSZDAL_js.spacing.component.xxs;
var LIST_BORDER_WIDTH_PX = 1;
var listPrimaryType = {
  fontFamily: chunkYUVSZDAL_js.fontFamilies.product.sans,
  fontWeight: chunkYUVSZDAL_js.fontWeights.regular,
  fontSize: chunkYUVSZDAL_js.typography.body.b1.size,
  lineHeight: `${chunkYUVSZDAL_js.typography.body.b1.leading}px`,
  letterSpacing: `${chunkYUVSZDAL_js.typography.body.b1.letterSpacing}em`
};
var listSecondaryType = {
  fontFamily: chunkYUVSZDAL_js.fontFamilies.product.sans,
  fontWeight: chunkYUVSZDAL_js.fontWeights.regular,
  fontSize: chunkYUVSZDAL_js.typography.body.b2.size,
  lineHeight: `${chunkYUVSZDAL_js.typography.body.b2.leading}px`,
  letterSpacing: `${chunkYUVSZDAL_js.typography.body.b2.letterSpacing}em`
};
function listRowSurface(theme) {
  return {
    borderBottomStyle: "solid",
    borderBottomWidth: LIST_BORDER_WIDTH_PX,
    backgroundClip: "padding-box",
    ...chunkYUVSZDAL_js.paired(theme, {
      backgroundColor: chunkYUVSZDAL_js.surface.layers.card1,
      borderBottomColor: chunkYUVSZDAL_js.border.layers.card1
    })
  };
}
var listRowState = {
  hoverFill: chunkYUVSZDAL_js.surface.layers.card2,
  focusRule: chunkYUVSZDAL_js.border.primary.focus,
  selectedFill: chunkYUVSZDAL_js.surface.primary.subtle,
  selectedHoverFill: chunkYUVSZDAL_js.surface.primary.subtleHover,
  disabledFill: chunkYUVSZDAL_js.surface.disabled.default,
  disabledRule: chunkYUVSZDAL_js.border.disabled.default,
  disabledInk: chunkYUVSZDAL_js.text.disabled.default
};
var NAV_ROW_PX = 28;
var NAV_ROW_INSET_PX = chunkYUVSZDAL_js.spacing.component.xs;
var NAV_GLYPH_GAP_PX = chunkYUVSZDAL_js.spacing.component.sm;
var NAV_ROW_GAP_PX = chunkYUVSZDAL_js.spacing.component.xxs;
var NAV_BRANCH_RULE_PX = 16;
var NAV_BRANCH_INDENT_PX = 40;
var navRowState = {
  ink: chunkYUVSZDAL_js.text.default.b2,
  glyph: chunkYUVSZDAL_js.icon.default.b2,
  currentInk: chunkYUVSZDAL_js.text.default.b1,
  currentGlyph: chunkYUVSZDAL_js.icon.default.b1,
  hoverFill: chunkYUVSZDAL_js.surface.layers.card3,
  selectedFill: chunkYUVSZDAL_js.modePair(
    chunkYUVSZDAL_js.surface.default.defaultHover,
    chunkYUVSZDAL_js.surface.default.defaultPressed
  ),
  disabledInk: chunkYUVSZDAL_js.text.disabled.default,
  branchRule: chunkYUVSZDAL_js.border.default.default
};
var listRowBox = {
  boxSizing: "border-box",
  gap: LIST_CONTENT_GAP_PX
};
var COLLAPSE = `.${material.collapseClasses.root}`;
var INNER = `.${material.collapseClasses.wrapper} > .${material.collapseClasses.wrapperInner}`;
var NavList = styles.styled(material.List, {
  shouldForwardProp: (prop) => prop !== "nested"
})(({ theme, nested }) => ({
  display: "flex",
  flexDirection: "column",
  gap: NAV_ROW_GAP_PX,
  // Two levels deep, because a section that folds away under its label
  // is itself a `Collapse`, and a group's `Collapse` sits inside it.
  [`& > ${COLLAPSE}, & > ${COLLAPSE} > ${INNER} > ${COLLAPSE}`]: {
    marginTop: -NAV_ROW_GAP_PX
  },
  [`& > ${COLLAPSE} > ${INNER}, & > ${COLLAPSE} > ${INNER} > ${COLLAPSE} > ${INNER}`]: {
    display: "flex",
    flexDirection: "column",
    gap: NAV_ROW_GAP_PX,
    paddingTop: NAV_ROW_GAP_PX
  },
  ...nested && {
    position: "relative",
    paddingLeft: NAV_BRANCH_INDENT_PX,
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      bottom: 0,
      left: NAV_BRANCH_RULE_PX,
      borderLeftWidth: 1,
      borderLeftStyle: "solid",
      ...chunkYUVSZDAL_js.paired(theme, { borderLeftColor: navRowState.branchRule })
    }
  }
}));
var ListBase = React35__namespace.forwardRef(function List({ variant: variantProp, ...props }, ref) {
  const parent = React35__namespace.useContext(ListVariantContext);
  const variant = variantProp ?? parent.variant;
  const nav = variant === "nav";
  const depth = nav && parent.variant === "nav" ? parent.depth + 1 : 0;
  const context = React35__namespace.useMemo(() => ({ variant, depth }), [variant, depth]);
  return /* @__PURE__ */ jsxRuntime.jsx(ListVariantContext.Provider, { value: context, children: nav ? /* @__PURE__ */ jsxRuntime.jsx(NavList, { ref, nested: depth > 0, ...props, disablePadding: true }) : /* @__PURE__ */ jsxRuntime.jsx(material.List, { ref, ...props, disablePadding: true }) });
});
ListBase.displayName = "List";
var List2 = ListBase;
var StyledListItem = styles.styled(material.ListItem)(({ theme }) => ({
  ...listRowBox,
  ...listRowSurface(theme),
  // MUI couples its two padding classes: `padding` carries 8px block,
  // and `gutters` only carries its 16px inline when `padding` is on too.
  // The coupling is kept — `disablePadding` has to strip both, or the
  // nested-button composition would indent by 32 — and only the block
  // value changes, 8 -> `Scale/300`.
  [`&.${material.listItemClasses.padding}`]: {
    paddingBlock: LIST_ROW_PADDING_PX,
    [`&.${material.listItemClasses.gutters}`]: {
      paddingInline: LIST_ROW_PADDING_PX
    }
  },
  // The trailing control, returned to normal flow. `marginInlineStart`
  // tops the row's 8px `gap` up to the `Scale/300` the sheet draws,
  // rather than restating 16 and fighting the gap.
  //
  // It is a flex line of its own because the sheet's `icon-button` cell
  // holds *two* controls, `Scale/100` apart. MUI leaves the slot a bare
  // block, which stacks them vertically and — since they are the same
  // filled shape — leaves them touching, reading as one tall control.
  // `flexShrink: 0` is the other half of the layout the sheet draws:
  // the control keeps its size and the title shortens around it.
  [`& > .${material.listItemClasses.secondaryAction}`]: {
    position: "static",
    transform: "none",
    display: "flex",
    alignItems: "center",
    flexShrink: 0,
    gap: LIST_ACTION_GAP_PX,
    marginInlineStart: LIST_CONTENT_GAP_PX
  },
  // When the row delegates its padding to a nested button, the button
  // cannot also own the trailing inset — so the action carries it.
  [`&:not(.${material.listItemClasses.padding}) > .${material.listItemClasses.secondaryAction}`]: {
    marginInlineEnd: LIST_ROW_PADDING_PX
  },
  // Two rules on the nested button, both cancelling MUI's 48px reserve.
  // Written against `&.${listItemClasses.root}` so they outrank it on
  // specificity rather than on insertion order — the ambiguity
  // `MenuItem` documents for MUI's `dense` padding.
  //
  // The first restores the button's own gutter; the second takes it away
  // again when an action follows, because then the 16px between the two
  // is the row's gap rather than the button's padding.
  [`&.${material.listItemClasses.root} > .${material.listItemButtonClasses.gutters}`]: {
    paddingInlineEnd: LIST_ROW_PADDING_PX
  },
  [`&.${material.listItemClasses.root}:has(> .${material.listItemClasses.secondaryAction}) > .${material.listItemButtonClasses.root}`]: {
    paddingInlineEnd: 0
  },
  // ## The row paints the state of the button inside it
  //
  // A nested `ListItemButton` is only as wide as the row minus its
  // trailing control, so a fill painted by the button would stop short
  // and leave the control sitting on an untinted strip. Figma tints the
  // whole band. So the button gives up its fill (`ListItemButton.tsx`)
  // and these five rules put it back here, one class further out.
  //
  // Every selector below resolves to the same specificity — `:has()`
  // takes the specificity of its argument, and each argument is two
  // classes — so the cascade among them is source order, and they are
  // written in priority order with `disabled` last.
  [`&:has(> .${material.listItemButtonClasses.root}:hover)`]: chunkYUVSZDAL_js.paired(theme, {
    backgroundColor: listRowState.hoverFill
  }),
  [`&:has(> .${material.listItemButtonClasses.root}.${material.listItemButtonClasses.selected})`]: chunkYUVSZDAL_js.paired(theme, { backgroundColor: listRowState.selectedFill }),
  [`&:has(> .${material.listItemButtonClasses.selected}:hover)`]: chunkYUVSZDAL_js.paired(theme, {
    backgroundColor: listRowState.selectedHoverFill
  }),
  [`&:has(> .${material.listItemButtonClasses.root}.${material.listItemButtonClasses.focusVisible})`]: chunkYUVSZDAL_js.paired(theme, {
    backgroundColor: listRowState.hoverFill,
    borderBottomColor: listRowState.focusRule
  }),
  [`&:has(> .${material.listItemButtonClasses.root}.${material.listItemButtonClasses.disabled})`]: chunkYUVSZDAL_js.paired(theme, {
    backgroundColor: listRowState.disabledFill,
    borderBottomColor: listRowState.disabledRule
  })
}));
StyledListItem.displayName = "ListItem";
var ListItem = StyledListItem;
var StyledListItemButton = styles.styled(material.ListItemButton)(({ theme }) => ({
  ...listRowBox,
  ...listRowSurface(theme),
  // MUI's 8px block padding -> the sheet's `Scale/300`. Held at both
  // densities: the design draws one row, and `dense` changes the type
  // through MUI's list context rather than the inset — the same call
  // `MenuItem` makes about its own 8px.
  [`&.${material.listItemButtonClasses.root}`]: {
    paddingBlock: LIST_ROW_PADDING_PX
  },
  [`&.${material.listItemButtonClasses.root}:hover`]: {
    ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: listRowState.hoverFill }),
    // Matches MUI: a touch device has no hover to leave behind. Back to
    // the resting fill rather than to `transparent`, because this row
    // paints its own surface.
    "@media (hover: none)": chunkYUVSZDAL_js.paired(theme, {
      backgroundColor: chunkYUVSZDAL_js.surface.layers.card1
    })
  },
  [`&.${material.listItemButtonClasses.root}.${material.listItemButtonClasses.selected}`]: chunkYUVSZDAL_js.paired(
    theme,
    { backgroundColor: listRowState.selectedFill }
  ),
  [`&.${material.listItemButtonClasses.selected}:hover`]: {
    ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: listRowState.selectedHoverFill }),
    "@media (hover: none)": chunkYUVSZDAL_js.paired(theme, {
      backgroundColor: listRowState.selectedFill
    })
  },
  [`&.${material.listItemButtonClasses.root}.${material.listItemButtonClasses.focusVisible}`]: chunkYUVSZDAL_js.paired(theme, {
    backgroundColor: listRowState.hoverFill,
    borderBottomColor: listRowState.focusRule
  }),
  // Last, so it outranks every state above it at equal specificity.
  // MUI fades the whole row to 38% opacity; this system has disabled
  // surface, border, and text tokens, which keep the row legible-but-
  // inert and match every other disabled control here.
  [`&.${material.listItemButtonClasses.root}.${material.listItemButtonClasses.disabled}`]: {
    opacity: 1,
    ...chunkYUVSZDAL_js.paired(theme, {
      backgroundColor: listRowState.disabledFill,
      borderBottomColor: listRowState.disabledRule,
      // Reaches any leading glyph too: `ListItemIcon` inherits colour
      // here, and Phosphor icons paint with `currentColor`.
      color: listRowState.disabledInk
    }),
    [`& .${material.listItemTextClasses.primary}, & .${material.listItemTextClasses.secondary}`]: chunkYUVSZDAL_js.paired(theme, { color: listRowState.disabledInk })
  },
  // Hands the band over to the `ListItem` above, when there is one.
  // Equal specificity to the state rules and written last, so it wins.
  [`.${material.listItemClasses.root} &.${material.listItemButtonClasses.root}`]: {
    backgroundColor: "transparent",
    borderBottom: "none"
  }
}));
StyledListItemButton.displayName = "ListItemButton";
var NavListItemButton = styles.styled(material.ListItemButton)(({ theme }) => ({
  ...listPrimaryType,
  boxSizing: "border-box",
  flexGrow: 0,
  height: NAV_ROW_PX,
  minHeight: NAV_ROW_PX,
  gap: NAV_GLYPH_GAP_PX,
  borderRadius: chunkYUVSZDAL_js.radius.xs,
  whiteSpace: "nowrap",
  ...chunkYUVSZDAL_js.paired(theme, { color: navRowState.ink }),
  [`&.${material.listItemButtonClasses.root}`]: {
    paddingInline: NAV_ROW_INSET_PX,
    paddingBlock: 0
  },
  // The glyph, in `ListItemIcon` or passed bare.
  [`& .${material.listItemIconClasses.root}, & > svg`]: {
    flexShrink: 0,
    ...chunkYUVSZDAL_js.paired(theme, { color: navRowState.glyph })
  },
  // `ListItemText` sets its own title ink and type for the list frame;
  // in a nav row the row decides both, so the title follows the row's
  // state.
  [`& .${material.listItemTextClasses.root}`]: {
    margin: 0,
    minWidth: 0
  },
  [`&.${material.listItemButtonClasses.root} .${material.listItemTextClasses.primary}`]: {
    color: "inherit",
    fontWeight: "inherit",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  },
  [`&.${material.listItemButtonClasses.root}:hover, &.${material.listItemButtonClasses.root}.${material.listItemButtonClasses.focusVisible}`]: chunkYUVSZDAL_js.paired(theme, { backgroundColor: navRowState.hoverFill }),
  [`&.${material.listItemButtonClasses.root}[aria-current="true"], &.${material.listItemButtonClasses.root}.${material.listItemButtonClasses.selected}`]: {
    fontWeight: chunkYUVSZDAL_js.fontWeights.medium,
    ...chunkYUVSZDAL_js.paired(theme, { color: navRowState.currentInk }),
    [`& .${material.listItemIconClasses.root}, & > svg`]: chunkYUVSZDAL_js.paired(theme, {
      color: navRowState.currentGlyph
    })
  },
  [`&.${material.listItemButtonClasses.root}.${material.listItemButtonClasses.selected}, &.${material.listItemButtonClasses.root}.${material.listItemButtonClasses.selected}:hover`]: chunkYUVSZDAL_js.paired(theme, { backgroundColor: navRowState.selectedFill }),
  [`&.${material.listItemButtonClasses.root}.${material.listItemButtonClasses.disabled}`]: {
    opacity: 1,
    ...chunkYUVSZDAL_js.paired(theme, { color: navRowState.disabledInk }),
    [`& .${material.listItemIconClasses.root}, & > svg`]: chunkYUVSZDAL_js.paired(theme, {
      color: navRowState.disabledInk
    })
  }
}));
NavListItemButton.displayName = "ListItemButton";
var ListItemButtonBase = React35__namespace.forwardRef(function ListItemButton(props, ref) {
  const { variant } = React35__namespace.useContext(ListVariantContext);
  const Row = variant === "nav" ? NavListItemButton : StyledListItemButton;
  return /* @__PURE__ */ jsxRuntime.jsx(Row, { ref, ...props });
});
ListItemButtonBase.displayName = "ListItemButton";
var ListItemButton2 = ListItemButtonBase;
var ListItemIcon = styles.styled(material.ListItemIcon)({
  minWidth: 0,
  marginRight: 0,
  color: "inherit"
});
ListItemIcon.displayName = "ListItemIcon";
var StyledListItemText = styles.styled(material.ListItemText)(({ theme }) => ({
  margin: 0,
  minWidth: 0,
  [`& .${material.listItemTextClasses.primary}`]: {
    ...listPrimaryType,
    wordBreak: "break-word",
    ...chunkYUVSZDAL_js.paired(theme, { color: chunkYUVSZDAL_js.text.default.b1 })
  },
  [`& .${material.listItemTextClasses.secondary}`]: {
    ...listSecondaryType,
    wordBreak: "break-word",
    ...chunkYUVSZDAL_js.paired(theme, { color: chunkYUVSZDAL_js.text.default.b2 })
  }
}));
StyledListItemText.displayName = "ListItemText";
var ListItemText = StyledListItemText;
var PRIMARY_TINT = { light: chunkYUVSZDAL_js.surface.primary.subtle.light, dark: chunkYUVSZDAL_js.surface.soft.default.dark };
var TONES = {
  primary: { bg: PRIMARY_TINT, line: chunkYUVSZDAL_js.border.primary.default, glyph: chunkYUVSZDAL_js.icon.primary[3] },
  warning: { bg: chunkYUVSZDAL_js.surface.warning.subtle, line: chunkYUVSZDAL_js.border.warning.default, glyph: chunkYUVSZDAL_js.icon.warning[3] },
  danger: { bg: chunkYUVSZDAL_js.surface.error.subtle, line: chunkYUVSZDAL_js.border.error.default, glyph: chunkYUVSZDAL_js.icon.error[3] }
};
function BlockShell({
  icon: icon2,
  title,
  meta,
  actions,
  collapsible,
  open,
  defaultOpen = true,
  onOpenChange,
  tone = "default",
  indent,
  footer,
  busy,
  children,
  flushBody,
  "aria-label": ariaLabel
}) {
  const [innerOpen, setInnerOpen] = React35.useState(defaultOpen);
  const isOpen = open ?? innerOpen;
  const bodyId = React35.useId();
  const toggle = () => {
    const next = !isOpen;
    if (open === void 0) setInnerOpen(next);
    onOpenChange?.(next);
  };
  const hasBody = children !== void 0 && children !== null && children !== false;
  const indentBody = !flushBody && (indent ?? Boolean(icon2));
  const toneSpec = tone === "default" ? void 0 : TONES[tone];
  const bodySx = (theme) => ({
    pt: flushBody ? 1.5 : 1.25,
    pl: indentBody ? `calc(${chunkYUVSZDAL_js.BLOCK_ICON_PX}px + ${theme.spacing(1.25)})` : 0,
    mx: flushBody ? -2 : 0,
    mb: flushBody ? -2 : 0,
    minWidth: 0
  });
  return /* @__PURE__ */ jsxRuntime.jsx(
    chunkYUVSZDAL_js.Card,
    {
      component: "section",
      "aria-label": ariaLabel,
      "aria-busy": busy || void 0,
      sx: (theme) => ({
        overflow: "hidden",
        ...toneSpec ? chunkYUVSZDAL_js.mode(theme, { backgroundColor: toneSpec.bg, borderColor: toneSpec.line }) : {}
      }),
      children: /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.CardContent, { children: [
        /* @__PURE__ */ jsxRuntime.jsxs(
          chunkYUVSZDAL_js.Stack,
          {
            direction: "row",
            spacing: 1.25,
            onClick: collapsible ? toggle : void 0,
            sx: {
              alignItems: "center",
              minHeight: 20,
              cursor: collapsible ? "pointer" : void 0,
              userSelect: collapsible ? "none" : void 0
            },
            children: [
              icon2 ? /* @__PURE__ */ jsxRuntime.jsx(
                chunkYUVSZDAL_js.Box,
                {
                  "aria-hidden": true,
                  sx: (theme) => ({
                    display: "inline-flex",
                    flexShrink: 0,
                    "& svg": { width: chunkYUVSZDAL_js.BLOCK_ICON_PX, height: chunkYUVSZDAL_js.BLOCK_ICON_PX },
                    ...chunkYUVSZDAL_js.mode(theme, { color: toneSpec?.glyph ?? chunkYUVSZDAL_js.icon.default.b2 })
                  }),
                  children: icon2
                }
              ) : null,
              /* @__PURE__ */ jsxRuntime.jsx(
                chunkYUVSZDAL_js.Typography,
                {
                  variant: "body1",
                  weight: "medium",
                  component: "div",
                  sx: (theme) => ({
                    flex: 1,
                    minWidth: 0,
                    overflowWrap: "anywhere",
                    ...chunkYUVSZDAL_js.mode(theme, { color: chunkYUVSZDAL_js.text.default.heading })
                  }),
                  children: title
                }
              ),
              meta !== void 0 && meta !== null ? /* @__PURE__ */ jsxRuntime.jsx(
                chunkYUVSZDAL_js.Typography,
                {
                  variant: "body2",
                  component: "div",
                  sx: (theme) => ({ flexShrink: 0, whiteSpace: "nowrap", ...chunkYUVSZDAL_js.mode(theme, { color: chunkYUVSZDAL_js.text.default.b3 }) }),
                  children: meta
                }
              ) : null,
              actions ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Stack, { direction: "row", spacing: 0.5, sx: { flexShrink: 0 }, onClick: (e) => e.stopPropagation(), children: actions }) : null,
              collapsible ? /* @__PURE__ */ jsxRuntime.jsx(
                IconButton,
                {
                  size: "sm",
                  variant: "secondary",
                  appearance: "text",
                  "aria-expanded": isOpen,
                  "aria-controls": bodyId,
                  "aria-label": typeof title === "string" ? title : "Toggle details",
                  onClick: (e) => {
                    e.stopPropagation();
                    toggle();
                  },
                  sx: { my: -0.75, mr: -0.75 },
                  children: /* @__PURE__ */ jsxRuntime.jsx(react.CaretDownIcon, { style: { transition: "transform 150ms ease", transform: isOpen ? "rotate(180deg)" : void 0 } })
                }
              ) : null
            ]
          }
        ),
        hasBody ? collapsible ? /* @__PURE__ */ jsxRuntime.jsx(material.Collapse, { in: isOpen, children: /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { id: bodyId, sx: bodySx, children }) }) : /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { sx: bodySx, children }) : null,
        footer ? /* @__PURE__ */ jsxRuntime.jsx(
          chunkYUVSZDAL_js.Stack,
          {
            direction: "row",
            spacing: 1,
            sx: (theme) => ({
              mt: 1.5,
              flexWrap: "wrap",
              alignItems: "center",
              pl: indentBody ? `calc(${chunkYUVSZDAL_js.BLOCK_ICON_PX}px + ${theme.spacing(1.25)})` : 0
            }),
            children: footer
          }
        ) : null
      ] })
    }
  );
}
function GoogleLogoColorIcon({
  size = 24,
  ...rest
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "-1.6667 -1.6667 20 20",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      ...rest,
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M16.5046 6.70125H15.8333V6.66667H8.33333V10H13.0429C12.3558 11.9404 10.5096 13.3333 8.33333 13.3333C5.57208 13.3333 3.33333 11.0946 3.33333 8.33333C3.33333 5.57208 5.57208 3.33333 8.33333 3.33333C9.60792 3.33333 10.7675 3.81417 11.6504 4.59958L14.0075 2.2425C12.5192 0.855417 10.5283 0 8.33333 0C3.73125 0 0 3.73125 0 8.33333C0 12.9354 3.73125 16.6667 8.33333 16.6667C12.9354 16.6667 16.6667 12.9354 16.6667 8.33333C16.6667 7.77458 16.6092 7.22917 16.5046 6.70125Z",
            fill: "#FFC107"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M0.961914 4.45458L3.69983 6.4625C4.44066 4.62833 6.23483 3.33333 8.33441 3.33333C9.609 3.33333 10.7686 3.81417 11.6515 4.59958L14.0086 2.2425C12.5202 0.855417 10.5294 0 8.33441 0C5.13358 0 2.35775 1.80708 0.961914 4.45458Z",
            fill: "#FF3D00"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M8.33184 16.6671C10.4843 16.6671 12.4402 15.8433 13.9189 14.5037L11.3398 12.3212C10.5031 12.955 9.46309 13.3337 8.33184 13.3337C6.16434 13.3337 4.32392 11.9516 3.63059 10.0229L0.913086 12.1166C2.29225 14.8154 5.09309 16.6671 8.33184 16.6671Z",
            fill: "#4CAF50"
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          "path",
          {
            d: "M16.5062 6.70115H15.835V6.66656H8.33496V9.9999H13.0445C12.7145 10.932 12.115 11.7357 11.3416 12.3211L11.3429 12.3203L13.922 14.5028C13.7395 14.6686 16.6683 12.4999 16.6683 8.33323C16.6683 7.77448 16.6108 7.22906 16.5062 6.70115Z",
            fill: "#1976D2"
          }
        )
      ]
    }
  );
}
GoogleLogoColorIcon.displayName = "GoogleLogoColorIcon";
var PANEL_FILL = chunkYUVSZDAL_js.modePair(chunkYUVSZDAL_js.surface.layers.page, chunkYUVSZDAL_js.surface.layers.card2);
var Menu = styles.styled(material.Menu)(({ theme }) => ({
  [`& .${material.menuClasses.paper}`]: {
    borderRadius: chunkYUVSZDAL_js.radius.sm,
    padding: chunkYUVSZDAL_js.spacing.component.xxs,
    borderWidth: 1,
    borderStyle: "solid",
    boxShadow: chunkYUVSZDAL_js.elevation.medium,
    // MUI tints elevated `Paper` in dark mode with an overlay
    // gradient keyed off the elevation. Our surface token already
    // carries its own dark value, so the overlay would double-tint it.
    backgroundImage: "none",
    ...chunkYUVSZDAL_js.paired(theme, {
      backgroundColor: PANEL_FILL,
      borderColor: chunkYUVSZDAL_js.border.layers.card2
    })
  },
  // The inset lives on the panel, so MUI's `8px 0` on the list goes.
  // The 4px between rows is a flex gap rather than a margin on each
  // item, so it cannot double up against a divider's own margin.
  [`& .${material.menuClasses.list}`]: {
    padding: 0,
    display: "flex",
    flexDirection: "column",
    gap: chunkYUVSZDAL_js.spacing.component.xxs
  },
  // A standalone `Divider` between groups is MUI's own component, so it
  // paints from `palette.divider`. In dark mode that token is *darker*
  // than the panel it sits on (`grey/1000` on `grey/950`), so the rule
  // reads as a smudge rather than a line. The panel's own border token
  // is the right hairline here, and it makes a standalone `Divider`
  // agree with `<MenuItem divider />`, which is styled to match.
  //
  // MUI gives a divider after an item 8px above and below; with the
  // list's 4px gap on either side that would be 12. 4 + 4 is the 8 the
  // flyout draws.
  [`& .${material.menuClasses.list} .${material.dividerClasses.root}`]: {
    marginBlock: chunkYUVSZDAL_js.spacing.component.xxs,
    ...chunkYUVSZDAL_js.paired(theme, { borderColor: chunkYUVSZDAL_js.border.layers.card2 })
  },
  // The section label — "Workspaces" over the switcher's rows. Its type
  // is `ListSubheader`'s own; what changes inside a panel is where it
  // sits. 12px from the panel's edge (4 of inset + 8 here) lines it up
  // with the item labels' 8px gutter, where a list's rows sit 16 in, and
  // the 8px under it plus the list gap is the sheet's 12 between the
  // label and the first row.
  //
  // Through the list's class as well as the label's, so this outranks
  // the component's own `gutters` padding rather than tying with it.
  // Filled with the panel, so a long list scrolls *under* a sticky label
  // rather than through it.
  [`& .${material.menuClasses.list} .${material.listSubheaderClasses.root}`]: {
    padding: `${chunkYUVSZDAL_js.spacing.component.xxs}px ${chunkYUVSZDAL_js.spacing.component.xs}px ${chunkYUVSZDAL_js.spacing.component.xs}px`,
    ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: PANEL_FILL })
  }
}));
Menu.displayName = "Menu";
var muiVariantMap = {
  contained: "contained",
  outline: "outlined",
  // `social` carries a border, so it takes the outlined variant's box
  // even though it also paints a fill.
  social: "outlined",
  text: "text"
};
var muiSizeMap = {
  sm: "small",
  md: "medium",
  lg: "large",
  // MUI stops at `large`; the geometry is all ours either way.
  xl: "large"
};
var INLINE_INSET_LG_PX = 16;
var sizeMetrics = {
  // The page-level size: the 48px button that sits beside a page title.
  // It began life as a gradient `prominent` appearance (Revamp UI sheet,
  // node 1367:48486); the gradient was dropped and the geometry kept, so
  // it is now just the top rung — 12 + 24 + 12 on the h6 leading, the
  // same arithmetic as the rest — and takes every role and appearance.
  xl: {
    height: 48,
    inline: chunkYUVSZDAL_js.spacing.component.sm,
    icon: 20,
    label: chunkYUVSZDAL_js.typography.headings.h6
  },
  lg: {
    height: 40,
    inline: INLINE_INSET_LG_PX,
    icon: 20,
    label: chunkYUVSZDAL_js.typography.headings.h6
  },
  md: {
    height: 32,
    inline: chunkYUVSZDAL_js.spacing.component.sm,
    icon: 16,
    label: chunkYUVSZDAL_js.typography.body.b1
  },
  sm: {
    height: 28,
    inline: chunkYUVSZDAL_js.spacing.component.xs,
    icon: 16,
    label: chunkYUVSZDAL_js.typography.body.b1
  }
};
function blockPaddingFor(size) {
  const { height, label } = sizeMetrics[size];
  return (height - label.leading) / 2;
}
var TEXT_PADDING_INLINE_PX = chunkYUVSZDAL_js.spacing.component.xs;
function isBordered(appearance) {
  return appearance === "outline" || appearance === "social";
}
function paddingFor(size, appearance) {
  const inset = isBordered(appearance) ? chunkYUVSZDAL_js.OUTLINE_BORDER_WIDTH_PX : 0;
  const inline = appearance === "text" ? TEXT_PADDING_INLINE_PX : sizeMetrics[size].inline;
  return {
    paddingBlock: blockPaddingFor(size) - inset,
    paddingInline: inline - inset
  };
}
var SOCIAL_ICON_PX = 16;
function iconPxFor(size, appearance) {
  if (appearance === "social") return SOCIAL_ICON_PX;
  return sizeMetrics[size].icon;
}
function metricsFor(size, appearance) {
  const { height, label } = sizeMetrics[size];
  const icon2 = iconPxFor(size, appearance);
  return {
    minHeight: height,
    label,
    icon: { width: icon2, height: icon2 }
  };
}
function splitGeometry(size, appearance, half) {
  const inline = appearance === "text" ? TEXT_PADDING_INLINE_PX : sizeMetrics[size].inline;
  const inset = isBordered(appearance) ? chunkYUVSZDAL_js.OUTLINE_BORDER_WIDTH_PX : 0;
  if (half === "start") {
    return {
      box: {
        borderStartEndRadius: 0,
        borderEndEndRadius: 0,
        paddingInlineEnd: inline
      },
      borders: inset ? { borderInlineEndWidth: 0 } : {}
    };
  }
  return {
    box: {
      borderStartStartRadius: 0,
      borderEndStartRadius: 0,
      minWidth: 0,
      flexShrink: 0,
      paddingInlineStart: inline,
      paddingInlineEnd: inline - inset
    },
    borders: inset ? { borderInlineStartWidth: 0 } : {}
  };
}
var StyledButton = styles.styled(material.Button, {
  shouldForwardProp: (prop) => prop !== "neofloVariant" && prop !== "neofloAppearance" && prop !== "neofloSize" && prop !== "neofloSplit"
})(({
  theme,
  neofloVariant,
  neofloAppearance,
  neofloSize,
  neofloSplit
}) => {
  const { minHeight, label, icon: icon2 } = metricsFor(neofloSize, neofloAppearance);
  const split = neofloSplit && splitGeometry(neofloSize, neofloAppearance, neofloSplit);
  const colours = appearanceFor(
    theme,
    neofloVariant,
    neofloAppearance,
    neofloSplit !== void 0
  );
  return {
    // 4px (`Scale/100`). The 11 August update took both action controls
    // off the stadium radius this shipped with (DESIGNER_QUESTIONS.md
    // #19); this tightens it one more rung, to the radius `Tag` draws.
    // `IconButton` and `ToggleButton` still sit at 8px, so a square icon
    // button beside a button no longer matches — see #57.
    borderRadius: chunkYUVSZDAL_js.radius.xs,
    fontFamily: chunkYUVSZDAL_js.fontFamilies.product.sans,
    fontSize: label.size,
    fontWeight: chunkYUVSZDAL_js.fontWeights.medium,
    lineHeight: `${label.leading}px`,
    letterSpacing: `${label.letterSpacing}em`,
    textTransform: "none",
    boxShadow: "none",
    gap: chunkYUVSZDAL_js.spacing.component.xs,
    "&:hover": { boxShadow: "none" },
    "& .MuiButton-startIcon, & .MuiButton-endIcon": {
      margin: 0
    },
    "& .MuiButton-startIcon > *, & .MuiButton-endIcon > *": { ...icon2 },
    minHeight,
    ...paddingFor(neofloSize, neofloAppearance),
    ...colours,
    // After the colours: `outline` sets all four border widths, and the
    // halves take theirs back.
    ...split && {
      ...split.box,
      ...split.borders,
      "&.Mui-disabled": {
        ...colours["&.Mui-disabled"],
        ...split.borders
      }
    },
    ...neofloSplit === "end" && {
      ...chunkYUVSZDAL_js.splitDividerStyles(
        theme,
        neofloVariant,
        neofloAppearance,
        icon2.height
      ),
      // The menu's backdrop takes the pointer while it is open, so the
      // caret would drop back to rest under it. Holding the hover fill
      // keeps it reading as the thing that opened the menu.
      '&[aria-expanded="true"]': colours["&:hover"]
    }
  };
});
var SplitGroup = styles.styled("div", {
  shouldForwardProp: (prop) => prop !== "neofloVariant" && prop !== "neofloFullWidth"
})(
  ({ theme, neofloVariant, neofloFullWidth }) => ({
    display: neofloFullWidth ? "flex" : "inline-flex",
    verticalAlign: "middle",
    width: neofloFullWidth ? "100%" : void 0,
    borderRadius: chunkYUVSZDAL_js.radius.xs,
    ...chunkYUVSZDAL_js.splitRingStyles(theme, neofloVariant)
  })
);
function appearanceFor(theme, variant, appearance, split) {
  if (appearance === "social") return chunkYUVSZDAL_js.socialStyles(theme);
  return chunkYUVSZDAL_js.appearanceStyles(theme, variant, appearance, "button", {
    ring: !split
  });
}
function defaultSizeFor(appearance) {
  return appearance === "social" ? "lg" : "md";
}
function leadingIconFor(appearance, startIcon) {
  if (appearance !== "social" || startIcon !== void 0) return startIcon;
  return /* @__PURE__ */ jsxRuntime.jsx(GoogleLogoColorIcon, {});
}
var Button = React35__namespace.forwardRef(
  ({
    variant = "primary",
    appearance = "contained",
    size: sizeProp,
    startIcon,
    menu,
    menuLabel = "More options",
    ...rest
  }, ref) => {
    const size = sizeProp ?? defaultSizeFor(appearance);
    const [open, setOpen] = React35__namespace.useState(false);
    const groupRef = React35__namespace.useRef(null);
    const menuId = React35__namespace.useId();
    const shared = {
      variant: muiVariantMap[appearance],
      size: muiSizeMap[size],
      disableElevation: true,
      neofloVariant: variant,
      neofloAppearance: appearance,
      neofloSize: size
    };
    if (!menu || appearance === "social") {
      return /* @__PURE__ */ jsxRuntime.jsx(
        StyledButton,
        {
          ref,
          ...shared,
          startIcon: leadingIconFor(appearance, startIcon),
          ...rest
        }
      );
    }
    const { className, style, sx, fullWidth, disabled, ...action } = rest;
    return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
      /* @__PURE__ */ jsxRuntime.jsxs(
        SplitGroup,
        {
          ref: groupRef,
          className,
          style,
          sx,
          neofloVariant: variant,
          neofloFullWidth: fullWidth,
          children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              StyledButton,
              {
                ref,
                ...shared,
                neofloSplit: "start",
                startIcon,
                fullWidth,
                disabled,
                ...action
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              StyledButton,
              {
                ...shared,
                neofloSplit: "end",
                startIcon: /* @__PURE__ */ jsxRuntime.jsx(react.CaretDownIcon, {}),
                "aria-label": menuLabel,
                "aria-haspopup": "menu",
                "aria-expanded": open,
                "aria-controls": open ? menuId : void 0,
                disabled: disabled || Boolean(action.loading),
                onClick: () => setOpen(true)
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        Menu,
        {
          id: menuId,
          anchorEl: groupRef.current,
          open,
          onClose: () => setOpen(false),
          onClick: (event) => {
            const target = event.target;
            if (target.closest('[role="menuitem"]:not([aria-disabled="true"])')) {
              setOpen(false);
            }
          },
          anchorOrigin: { vertical: "bottom", horizontal: "right" },
          transformOrigin: { vertical: "top", horizontal: "right" },
          children: menu
        }
      )
    ] });
  }
);
Button.displayName = "Button";
var BUSY2 = /* @__PURE__ */ new Set(["submitting", "streaming", "cancelling"]);
function useCanRetry() {
  return useThread((s) => {
    if (BUSY2.has(s.run.status)) return false;
    const last = s.messages[s.messages.length - 1];
    return s.run.status === "error" || last?.status === "error" || last?.status === "interrupted";
  });
}
function safeUrl(url, { allowDataImage = false } = {}) {
  if (!url) return void 0;
  const trimmed = url.trim();
  if (/^(https?:|mailto:|blob:)/i.test(trimmed)) return trimmed;
  if (allowDataImage && /^data:image\/(png|jpe?g|gif|webp|avif|svg\+xml)[;,]/i.test(trimmed)) return trimmed;
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return void 0;
  return trimmed;
}
function formatDuration(ms) {
  if (!Number.isFinite(ms) || ms < 0) return "";
  if (ms < 6e4) return `${(ms / 1e3).toFixed(ms < 1e4 ? 1 : 0)}s`;
  return `${Math.round(ms / 6e4)}m`;
}
function RetryButton({ retryAfter, onRetry }) {
  const labels = useLabels();
  const [left, setLeft] = React35.useState(() => Math.ceil(retryAfter ?? 0));
  React35.useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((n) => n - 1), 1e3);
    return () => clearTimeout(t);
  }, [left]);
  return /* @__PURE__ */ jsxRuntime.jsx(Button, { size: "sm", variant: "error", appearance: "text", disabled: left > 0, onClick: onRetry, children: left > 0 ? labels.tryAgainIn(left) : labels.tryAgain });
}
function ErrorNotice({
  title,
  message,
  retryable = true,
  retryAfter,
  onRetry,
  action,
  requestId
}) {
  const labels = useLabels();
  const canRetry = useCanRetry();
  const { retry } = useChatActions();
  const handler = onRetry ?? (() => void retry());
  return /* @__PURE__ */ jsxRuntime.jsxs(
    Alert,
    {
      severity: "error",
      floating: true,
      title,
      action: action ?? (retryable && (onRetry || canRetry) ? /* @__PURE__ */ jsxRuntime.jsx(RetryButton, { retryAfter, onRetry: handler }) : void 0),
      children: [
        message,
        requestId ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", sx: (t) => ({ display: "block", mt: 0.5, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 }) }), children: labels.errorReference(requestId) }) : null
      ]
    }
  );
}
function ReconnectButton({ sourceId }) {
  const labels = useLabels();
  const { reconnect } = useChatActions();
  const sourceLabel = useSourceLabel(sourceId);
  const [busy, setBusy] = React35.useState(false);
  return /* @__PURE__ */ jsxRuntime.jsx(
    Button,
    {
      size: "sm",
      variant: "error",
      appearance: "text",
      loading: busy,
      onClick: () => {
        setBusy(true);
        void reconnect().finally(() => setBusy(false));
      },
      children: labels.reconnect(sourceLabel)
    }
  );
}
function TurnErrorNotice({ error, title, message }) {
  const runtime = useChatRuntime();
  const reconnect = error.action === "reconnect" && runtime.config.canReconnect;
  return /* @__PURE__ */ jsxRuntime.jsx(
    ErrorNotice,
    {
      title: title ?? error.message,
      message,
      retryable: error.action ? error.action === "retry" : error.retryable !== false,
      retryAfter: error.retryAfter,
      action: reconnect ? /* @__PURE__ */ jsxRuntime.jsx(ReconnectButton, { sourceId: error.sourceId }) : void 0,
      requestId: error.requestId
    }
  );
}
var gradient = (from, to) => `linear-gradient(90deg, ${from} 0%, ${to} 45%, ${from} 90%)`;
function Shimmer({
  children,
  variant = "body1",
  bar = false
}) {
  const sweep = {
    light: gradient(chunkYUVSZDAL_js.text.default.b3.light, chunkYUVSZDAL_js.text.default.b1.light),
    dark: gradient(chunkYUVSZDAL_js.text.default.b3.dark, chunkYUVSZDAL_js.text.default.b1.dark)
  };
  return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { role: "status", "aria-live": "polite", sx: { minWidth: 0 }, children: [
    children ? /* @__PURE__ */ jsxRuntime.jsx(
      chunkYUVSZDAL_js.Typography,
      {
        variant,
        component: "div",
        sx: (theme) => ({
          display: "inline-block",
          backgroundSize: "220% 100%",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          color: "transparent",
          "@keyframes acu-shimmer": { from: { backgroundPosition: "120% 0" }, to: { backgroundPosition: "-120% 0" } },
          animation: "acu-shimmer 1.8s linear infinite",
          ...chunkYUVSZDAL_js.mode(theme, { backgroundImage: sweep }),
          "@media (prefers-reduced-motion: reduce)": {
            animation: "none",
            ...chunkYUVSZDAL_js.mode(theme, { color: chunkYUVSZDAL_js.text.default.b2 })
          }
        }),
        children
      }
    ) : null,
    bar ? /* @__PURE__ */ jsxRuntime.jsx(
      chunkYUVSZDAL_js.Box,
      {
        "aria-hidden": true,
        sx: (theme) => ({
          mt: 1.25,
          height: 8,
          borderRadius: 999,
          overflow: "hidden",
          position: "relative",
          ...chunkYUVSZDAL_js.mode(theme, { backgroundColor: chunkYUVSZDAL_js.surface.layers.card3 }),
          "&::after": {
            content: '""',
            position: "absolute",
            inset: 0,
            width: "40%",
            "@keyframes acu-bar": { from: { transform: "translateX(-100%)" }, to: { transform: "translateX(250%)" } },
            animation: "acu-bar 1.6s ease-in-out infinite",
            ...chunkYUVSZDAL_js.mode(theme, {
              backgroundImage: {
                light: `linear-gradient(90deg, transparent, ${chunkYUVSZDAL_js.surface.layers.page.light}, transparent)`,
                dark: `linear-gradient(90deg, transparent, ${chunkYUVSZDAL_js.surface.layers.card6OnColor.dark}, transparent)`
              }
            }),
            "@media (prefers-reduced-motion: reduce)": { animation: "none" }
          }
        })
      }
    ) : null
  ] });
}
function PulseDot() {
  return /* @__PURE__ */ jsxRuntime.jsx(
    chunkYUVSZDAL_js.Box,
    {
      component: "span",
      "aria-hidden": true,
      sx: (theme) => ({
        display: "inline-block",
        width: 6,
        height: 6,
        borderRadius: "50%",
        flexShrink: 0,
        ...chunkYUVSZDAL_js.mode(theme, { backgroundColor: chunkYUVSZDAL_js.surface.primary.default }),
        "@keyframes acu-pulse": { "0%, 100%": { opacity: 1 }, "50%": { opacity: 0.35 } },
        animation: "acu-pulse 1.2s ease-in-out infinite",
        "@media (prefers-reduced-motion: reduce)": { animation: "none" }
      })
    }
  );
}
var StyledDivider = styles.styled(material.Divider)(({ theme }) => ({
  // Covers both axes at once: MUI zeroes every border and re-adds a
  // single side (`borderBottomWidth` horizontal, `borderRightWidth`
  // vertical), so colouring all four sides colours whichever one is
  // actually drawn.
  ...chunkYUVSZDAL_js.paired(theme, { borderColor: chunkYUVSZDAL_js.border.default.default }),
  // The labelled form draws its two rules on the pseudo-elements
  // instead, and MUI writes them with the `borderTop` / `borderLeft`
  // shorthand — which re-specifies the colour, so the rule above does
  // not reach them.
  "&::before, &::after": chunkYUVSZDAL_js.paired(theme, {
    borderColor: chunkYUVSZDAL_js.border.default.default
  })
}));
StyledDivider.displayName = "Divider";
var Divider = StyledDivider;
var roleTokens2 = {
  primary: { rest: chunkYUVSZDAL_js.text.primary[1], hover: chunkYUVSZDAL_js.text.primary[2] },
  secondary: { rest: chunkYUVSZDAL_js.text.default.b1, hover: chunkYUVSZDAL_js.text.default.b2 },
  success: { rest: chunkYUVSZDAL_js.text.success[1], hover: chunkYUVSZDAL_js.text.success[2] },
  error: { rest: chunkYUVSZDAL_js.text.error[1], hover: chunkYUVSZDAL_js.text.error[2] },
  warning: { rest: chunkYUVSZDAL_js.text.warning[0], hover: chunkYUVSZDAL_js.text.warning[2] },
  information: {
    rest: chunkYUVSZDAL_js.text.information[1],
    hover: chunkYUVSZDAL_js.text.information[2]
  }
};
var muiColorMap = {
  primary: "primary",
  secondary: "secondary",
  success: "success",
  error: "error",
  warning: "warning",
  information: "info",
  inherit: "inherit"
};
var FOCUS_RING_OFFSET_PX = 2;
var UNDERLINE_REST_OPACITY_PCT = 40;
var RESTING_UNDERLINE = `color-mix(in srgb, currentColor ${UNDERLINE_REST_OPACITY_PCT}%, transparent)`;
var INK_VAR = "--neoflo-link-ink";
function linkStyles(theme, color) {
  const role = color === "inherit" ? null : roleTokens2[color];
  return {
    ...role ? { ...chunkYUVSZDAL_js.paired(theme, { [INK_VAR]: role.rest }), color: `var(${INK_VAR})` } : null,
    textDecorationColor: RESTING_UNDERLINE,
    // `from-font` takes the thickness and the offset the typeface itself
    // specifies, which keeps the line clear of descenders at 13px.
    textDecorationThickness: "from-font",
    textUnderlinePosition: "from-font",
    "&:hover": {
      ...role ? chunkYUVSZDAL_js.paired(theme, { [INK_VAR]: role.hover }) : null,
      // The hover signal: the line firms up to the link's own ink.
      //
      // MUI writes this as `textDecorationColor: inherit`, which lands in
      // the same place by a longer route — the parent's computed value is
      // normally the `currentcolor` keyword, and inheriting a keyword
      // re-resolves it against this element. Measured, MUI's hovered line
      // is its own ink, not the paragraph's. It is restated as
      // `currentColor` for two reasons: it says what it means, and it
      // does not quietly pick up an ancestor that set an explicit
      // `text-decoration-color`. It is also load-bearing for
      // `underline="hover"`, where MUI adds the line but no colour rule,
      // so without this the line would appear at 40% and stay there.
      textDecorationColor: "currentColor"
    },
    [`&.${material.linkClasses.focusVisible}`]: {
      outline: `${chunkYUVSZDAL_js.FOCUS_RING_WIDTH_PX}px solid currentColor`,
      outlineOffset: `${FOCUS_RING_OFFSET_PX}px`,
      // A string, not `radius.xs`. In `sx`, `borderRadius` is a system
      // prop and a bare number is a *multiplier* of
      // `theme.shape.borderRadius` — `4` would render 32px.
      borderRadius: `${chunkYUVSZDAL_js.radius.xs}px`
    }
  };
}
var LinkBase = React35__namespace.forwardRef(function Link({ color = "primary", sx, ...rest }, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    material.Link,
    {
      ref,
      color: muiColorMap[color],
      ...rest,
      sx: [(t) => linkStyles(t, color), ...Array.isArray(sx) ? sx : [sx]]
    }
  );
});
LinkBase.displayName = "Link";
var Link2 = LinkBase;
var TableContext = React35__namespace.createContext({
  size: "md",
  region: "body",
  stickyHeader: false
});
function useTableContext() {
  return React35__namespace.useContext(TableContext);
}
var TableRoot = styles.styled(material.Table)(({ theme }) => ({
  [`& .${material.tableRowClasses.root}:has(+ .${material.tableRowClasses.selected}) .${material.tableCellClasses.root}`]: chunkYUVSZDAL_js.paired(theme, { borderBottomColor: chunkYUVSZDAL_js.border.primary.defaultHover })
}));
var Table = React35__namespace.forwardRef(
  function Table2({ size = "md", stickyHeader = false, ...rest }, ref) {
    const context = React35__namespace.useMemo(
      () => ({ size, region: "body", stickyHeader }),
      [size, stickyHeader]
    );
    return /* @__PURE__ */ jsxRuntime.jsx(TableContext.Provider, { value: context, children: /* @__PURE__ */ jsxRuntime.jsx(TableRoot, { ref, stickyHeader, ...rest }) });
  }
);
Table.displayName = "Table";
var TableBody = React35__namespace.forwardRef(function TableBody2(props, ref) {
  const { size, stickyHeader } = useTableContext();
  const context = React35__namespace.useMemo(
    () => ({ size, region: "body", stickyHeader }),
    [size, stickyHeader]
  );
  return /* @__PURE__ */ jsxRuntime.jsx(TableContext.Provider, { value: context, children: /* @__PURE__ */ jsxRuntime.jsx(material.TableBody, { ref, ...props }) });
});
TableBody.displayName = "TableBody";

// src/components/Table/tableTokens.ts
var TABLE_ROW_HEIGHT_PX = {
  sm: 48,
  md: 56,
  lg: 64
};
var TABLE_HEADER_ROW_HEIGHT_PX = 40;
var TABLE_CELL_PADDING_INLINE_PX = 16;
var TABLE_EDGE_INSET_PX = chunkYUVSZDAL_js.spacing.component.xs;
var TABLE_BORDER_WIDTH_PX = 1;
var TABLE_CELL_GAP_PX = 6;
var TABLE_CELL_GAP_TWO_LINE_PX = chunkYUVSZDAL_js.spacing.component.xs;
var TABLE_CELL_ICON_OFFSET_PX = 2;
var TABLE_CELL_SECONDARY_GAP_PX = 2;
var tableIconInk = {
  oneLine: chunkYUVSZDAL_js.icon.default.b2,
  twoLine: chunkYUVSZDAL_js.icon.default.b3
};
var TABLE_CHECKBOX_CELL_WIDTH_PX = 48;
var tableRowFill = chunkYUVSZDAL_js.surface.layers.page;
var TABLE_HEADER_LETTER_SPACING_PX = -0.12;
var tableHeaderFill = chunkYUVSZDAL_js.surface.layers.card2;
var tableRule = chunkYUVSZDAL_js.border.layers.card3;
var TABLE_SORT_ICON_PX = 16;
var TABLE_SORT_TINT_HEIGHT_PX = 20;
var TABLE_SORT_TINT_PADDING_PX = chunkYUVSZDAL_js.spacing.component.xxs;
var TABLE_SORT_TINT_RADIUS_PX = chunkYUVSZDAL_js.radius.xs;
var tableCellType = {
  fontFamily: chunkYUVSZDAL_js.fontFamilies.product.sans,
  fontWeight: chunkYUVSZDAL_js.fontWeights.medium,
  fontSize: chunkYUVSZDAL_js.typography.body.b1.size,
  lineHeight: `${chunkYUVSZDAL_js.typography.body.b1.leading}px`,
  letterSpacing: `${chunkYUVSZDAL_js.typography.body.b1.letterSpacing}em`
};
var TABLE_SECONDARY_SIZE_PX = 11;
var TABLE_SECONDARY_LEADING_PX = 13;
var tableSecondaryType = {
  fontFamily: chunkYUVSZDAL_js.fontFamilies.product.sans,
  fontWeight: chunkYUVSZDAL_js.fontWeights.regular,
  fontSize: TABLE_SECONDARY_SIZE_PX,
  lineHeight: `${TABLE_SECONDARY_LEADING_PX}px`
};
var tableAmountType = {
  fontFamily: chunkYUVSZDAL_js.fontFamilies.product.mono,
  fontWeight: chunkYUVSZDAL_js.fontWeights.regular,
  fontSize: chunkYUVSZDAL_js.typography.body.b1.size,
  lineHeight: `${chunkYUVSZDAL_js.typography.body.b1.leading}px`,
  letterSpacing: `${chunkYUVSZDAL_js.typography.body.b1.letterSpacing}em`,
  fontVariantNumeric: "tabular-nums"
};
({
  fontFamily: chunkYUVSZDAL_js.fontFamilies.product.sans,
  fontWeight: chunkYUVSZDAL_js.fontWeights.regular,
  fontSize: chunkYUVSZDAL_js.typography.body.b2.size,
  lineHeight: `${chunkYUVSZDAL_js.typography.body.b2.leading}px`,
  letterSpacing: `${chunkYUVSZDAL_js.typography.body.b2.letterSpacing}em`
});
var tableHeaderType = {
  fontFamily: chunkYUVSZDAL_js.fontFamilies.product.mono,
  fontWeight: chunkYUVSZDAL_js.fontWeights.medium,
  fontSize: chunkYUVSZDAL_js.typography.body.b2.size,
  lineHeight: `${chunkYUVSZDAL_js.typography.body.b2.leading}px`,
  letterSpacing: `${TABLE_HEADER_LETTER_SPACING_PX}px`,
  overflow: "hidden",
  textOverflow: "ellipsis"
};
function edgeInsetStyles(inset) {
  const edge = inset ? TABLE_CELL_PADDING_INLINE_PX + TABLE_EDGE_INSET_PX : 0;
  return {
    "&:first-child": { paddingInlineStart: edge },
    "&:last-child": { paddingInlineEnd: edge }
  };
}
var CellRoot = styles.styled(material.TableCell, {
  shouldForwardProp: (prop) => prop !== "neofloRegion"
})(({ theme, neofloRegion, padding, align: align2 }) => {
  const head = neofloRegion === "head";
  const bare = padding === "none";
  return {
    ...head ? tableHeaderType : tableCellType,
    ...chunkYUVSZDAL_js.paired(theme, {
      color: head ? chunkYUVSZDAL_js.text.default.b3 : chunkYUVSZDAL_js.text.default.b1,
      borderBottomColor: tableRule
    }),
    borderBottomStyle: "solid",
    borderBottomWidth: TABLE_BORDER_WIDTH_PX,
    // No vertical padding at all: the row fixes the height and
    // `vertical-align: middle` centres whatever is in here, which is what
    // lets one line and two lines share a row without either knowing.
    paddingBlock: 0,
    // One line, because the row is one height. A wrapping cell is the one
    // thing that can break the design: `height` on a `<tr>` is a floor
    // rather than a ceiling, so a second line pushes that row taller than
    // its neighbours and the table stops reading as a grid. The design has
    // no wrapping cell anywhere — its long-text variant truncates, and the
    // only two-line cell is a deliberate `secondary`.
    //
    // A column that genuinely needs prose says so:
    // `sx={{ whiteSpace: 'normal' }}`, and pairs it with a `maxWidth` or an
    // ellipsis.
    whiteSpace: "nowrap",
    paddingInline: bare ? 0 : TABLE_CELL_PADDING_INLINE_PX,
    ...edgeInsetStyles(!bare),
    // A selection column is as narrow as its control, with the cell's own
    // padding either side and nothing else. The control's padding goes, which is
    // the same move MUI makes for its dense tables: it is a touch target
    // on a form, and here it is 9px of dead space in a 32px column.
    //
    // `&&` rather than `&`, to raise the rule to two classes. At one class
    // it ties with the control's own, and a tie is settled by which
    // emotion class was inserted first — which depends on render order, so
    // the header's checkbox kept its padding and the body's lost it.
    ...padding === "checkbox" && {
      width: TABLE_CHECKBOX_CELL_WIDTH_PX,
      "&& > *": { padding: 0 }
    },
    // Inherited by the layout row below, the way MUI has
    // `align="right"` reach `TableSortLabel` through `flex-direction`.
    ...align2 === "center" && { justifyContent: "center" },
    // The header strip's fill, whether or not it is pinned. It has to be
    // opaque while it is — rows would otherwise scroll through it — and
    // the design now gives it a fill regardless, so `stickyHeader` no
    // longer changes how the strip looks, only where it sits.
    ...head && chunkYUVSZDAL_js.paired(theme, { backgroundColor: tableHeaderFill })
  };
});
var CellLayout = styles.styled("span", {
  shouldForwardProp: (prop) => prop !== "neofloTwoLine"
})(({ neofloTwoLine }) => ({
  display: "flex",
  flexDirection: "inherit",
  justifyContent: "inherit",
  // A glyph beside one line centres against it, because there the line
  // box and the text are the same thing. Beside two lines it aligns to
  // the top and is nudged down onto the first line's cap height —
  // centred against a 35px block it floats between the two and reads as
  // belonging to neither.
  alignItems: neofloTwoLine ? "flex-start" : "center",
  gap: neofloTwoLine ? TABLE_CELL_GAP_TWO_LINE_PX : TABLE_CELL_GAP_PX,
  minWidth: 0
}));
var LeadingSlot = styles.styled("span", {
  shouldForwardProp: (prop) => prop !== "neofloTwoLine"
})(({ theme, neofloTwoLine }) => ({
  display: "inline-flex",
  alignItems: "center",
  flexShrink: 0,
  // The 2 that lands a top-aligned glyph on the first line's cap
  // height rather than on its line box.
  marginBlockStart: neofloTwoLine ? TABLE_CELL_ICON_OFFSET_PX : 0,
  ...chunkYUVSZDAL_js.paired(theme, {
    color: neofloTwoLine ? tableIconInk.twoLine : tableIconInk.oneLine
  })
}));
var TextColumn = styles.styled("span")({
  display: "flex",
  flexDirection: "column",
  gap: TABLE_CELL_SECONDARY_GAP_PX,
  minWidth: 0
});
var SecondaryLine = styles.styled("span")(({ theme }) => ({
  ...tableSecondaryType,
  ...chunkYUVSZDAL_js.paired(theme, { color: chunkYUVSZDAL_js.text.default.b3 })
}));
var TableCell = React35__namespace.forwardRef(
  function TableCell2({ icon: icon2, secondary, children, ...rest }, ref) {
    const { region } = useTableContext();
    const twoLine = secondary != null;
    const textBlock2 = twoLine ? /* @__PURE__ */ jsxRuntime.jsxs(TextColumn, { children: [
      children,
      /* @__PURE__ */ jsxRuntime.jsx(SecondaryLine, { "data-neoflo-table-secondary": true, children: secondary })
    ] }) : children;
    return /* @__PURE__ */ jsxRuntime.jsx(CellRoot, { ref, neofloRegion: region, ...rest, children: icon2 != null ? /* @__PURE__ */ jsxRuntime.jsxs(CellLayout, { neofloTwoLine: twoLine, children: [
      /* @__PURE__ */ jsxRuntime.jsx(LeadingSlot, { neofloTwoLine: twoLine, "data-neoflo-table-icon": true, children: icon2 }),
      textBlock2
    ] }) : textBlock2 });
  }
);
TableCell.displayName = "TableCell";
var TableContainer = React35__namespace.forwardRef(function TableContainer2(props, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(material.TableContainer, { ref, ...props });
});
TableContainer.displayName = "TableContainer";
var TableHead = React35__namespace.forwardRef(function TableHead2(props, ref) {
  const { size, stickyHeader } = useTableContext();
  const context = React35__namespace.useMemo(
    () => ({ size, region: "head", stickyHeader }),
    [size, stickyHeader]
  );
  return /* @__PURE__ */ jsxRuntime.jsx(TableContext.Provider, { value: context, children: /* @__PURE__ */ jsxRuntime.jsx(material.TableHead, { ref, ...props }) });
});
TableHead.displayName = "TableHead";
var STATE_FILL = {
  default: tableRowFill,
  error: chunkYUVSZDAL_js.surface.error.subtle,
  success: chunkYUVSZDAL_js.surface.success.subtle
};
var STATE_HOVER_FILL = {
  default: chunkYUVSZDAL_js.surface.layers.card1,
  error: chunkYUVSZDAL_js.surface.error.subtleHover,
  success: chunkYUVSZDAL_js.surface.success.subtleHover
};
function rowStateStyles(theme, state) {
  return {
    ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: STATE_FILL[state] }),
    // MUI's hover rule is two classes and a pseudo-class deep, so it
    // outranks the plain fill above no matter which is written first.
    // Both have to be answered, and `state` has to answer both.
    [`&.${material.tableRowClasses.hover}:hover`]: chunkYUVSZDAL_js.paired(theme, {
      backgroundColor: STATE_HOVER_FILL[state]
    })
  };
}
var RowRoot = styles.styled(material.TableRow, {
  shouldForwardProp: (prop) => prop !== "neofloHeight" && prop !== "neofloState" && prop !== "neofloDisabled" && prop !== "neofloLastRule"
})(
  ({
    theme,
    neofloHeight,
    neofloState,
    neofloDisabled,
    neofloLastRule
  }) => ({
    height: neofloHeight,
    ...rowStateStyles(theme, neofloState),
    // The table closes on its last row rather than on a rule. The
    // hairline is a divider between two rows, so the row with nothing
    // under it has nothing to be divided from; a line there reads as an
    // underline on the table instead. Reached through the cells because
    // that is where the border is drawn.
    //
    // Body rows only. A header row is also the last child of its own
    // section, and the line under the strip is the one hairline that is
    // not a divider between two rows — it is what makes the strip a
    // strip.
    ...neofloLastRule && {
      "&:last-child": {
        [`& .${material.tableCellClasses.root}`]: { borderBottomWidth: 0 }
      }
    },
    [`&.${material.tableRowClasses.selected}`]: {
      ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: chunkYUVSZDAL_js.surface.layers.card1 }),
      "&:hover": chunkYUVSZDAL_js.paired(theme, { backgroundColor: chunkYUVSZDAL_js.surface.layers.card1 }),
      // The lower half of the bracket. It reaches into the cells because
      // that is where the hairline is drawn; the row's own `border-bottom`
      // would lose the collapse to it.
      [`& .${material.tableCellClasses.root}`]: chunkYUVSZDAL_js.paired(theme, {
        borderBottomColor: chunkYUVSZDAL_js.border.primary.defaultHover
      })
    },
    // Last, so it holds against `selected` and `hover` alike: a disabled
    // row is disabled whatever else is true of it.
    ...neofloDisabled && {
      pointerEvents: "none",
      // Back to the resting fill, not to transparent. A disabled row
      // drops whatever its `state` or its selection was painting, but a
      // row is opaque now — a transparent one would show the card
      // behind it while every row around it shows `layers/page`.
      [`&, &.${material.tableRowClasses.hover}:hover, &.${material.tableRowClasses.selected}`]: chunkYUVSZDAL_js.paired(theme, { backgroundColor: tableRowFill }),
      [`& .${material.tableCellClasses.root}`]: chunkYUVSZDAL_js.paired(theme, {
        color: chunkYUVSZDAL_js.text.disabled.default,
        borderBottomColor: chunkYUVSZDAL_js.border.disabled.default
      }),
      // A cell's second line and its leading glyph both paint their own
      // ink, so neither inherits this one — and both of those inks are
      // *darker* than the disabled grey, which would leave a greyed row
      // with its quietest parts the loudest things in it.
      "& [data-neoflo-table-secondary], & [data-neoflo-table-icon]": chunkYUVSZDAL_js.paired(
        theme,
        { color: chunkYUVSZDAL_js.text.disabled.default }
      )
    }
  })
);
var TableRow = React35__namespace.forwardRef(
  function TableRow2({ state = "default", disabled = false, ...rest }, ref) {
    const { size, region } = useTableContext();
    return /* @__PURE__ */ jsxRuntime.jsx(
      RowRoot,
      {
        ref,
        neofloHeight: region === "head" ? TABLE_HEADER_ROW_HEIGHT_PX : TABLE_ROW_HEIGHT_PX[size],
        neofloState: state,
        neofloDisabled: disabled,
        neofloLastRule: region === "body",
        "aria-disabled": disabled || void 0,
        ...rest
      }
    );
  }
);
TableRow.displayName = "TableRow";
var SortLabelRoot = styles.styled(material.TableSortLabel)(({ theme }) => ({
  // The header's own type, not the cell's. This element sits inside the
  // header cell and sets `font-family` itself, so anything but the
  // header type here leaves a sortable column in the sans while the
  // column beside it is in the mono.
  ...tableHeaderType,
  minHeight: TABLE_SORT_TINT_HEIGHT_PX,
  paddingInline: TABLE_SORT_TINT_PADDING_PX,
  gap: TABLE_SORT_TINT_PADDING_PX,
  borderRadius: TABLE_SORT_TINT_RADIUS_PX,
  // The cell's ink, held through every state. MUI moves the label to
  // `text.secondary` on hover and focus and `text.primary` when active;
  // the design keeps one colour and changes the background instead.
  color: "inherit",
  // The tint used to be `surface/default/default` against a header with
  // no fill of its own. The strip now carries `surface/layers/card 2`,
  // which is the same colour in light, so the affordance had to move off
  // it or it would paint the header its own shade and disappear. It goes
  // one rung along its own interactive ladder, which is also the ladder
  // the strip is deliberately *not* on — see `tableHeaderFill`.
  "&:hover": {
    color: "inherit",
    ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: chunkYUVSZDAL_js.surface.default.defaultHover }),
    // Restated under `:hover` because MUI fades the glyph to 50% there,
    // and that rule is a class more specific than the one below — left
    // alone, the glyph would be full strength at rest and washed out in
    // the one state the design draws it in.
    [`& .${material.tableSortLabelClasses.icon}`]: { opacity: 1 }
  },
  "&:focus-visible": {
    color: "inherit",
    ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: chunkYUVSZDAL_js.surface.default.defaultHover })
  },
  [`&.${material.tableSortLabelClasses.active}`]: {
    // A sorted column earns the darker ink. The design does not draw a
    // sorted header — see DESIGNER_QUESTIONS.md #48.
    ...chunkYUVSZDAL_js.paired(theme, { color: chunkYUVSZDAL_js.text.default.b1 }),
    [`& .${material.tableSortLabelClasses.icon}`]: { color: "inherit" }
  },
  [`& .${material.tableSortLabelClasses.icon}`]: {
    // MUI's `opacity: 0` at rest is left standing: the design draws a sort
    // glyph in its two hover variants and in neither resting one, so a
    // sortable column looks like any other until the pointer reaches it.
    // The glyph still occupies its space, so nothing moves when it
    // appears. What is corrected is the strength — MUI fades it to 50% on
    // hover, and the design draws it in the label's own ink.
    //
    // MUI's 18px glyph and its 4px margins go with it: the gap above puts
    // the same 4 between label and glyph in either order.
    //
    // Sized with `width`/`height` rather than MUI's `font-size`, because
    // the glyph is a Phosphor SVG carrying its own 24px width and height
    // attributes from `IconContext` — a font size would not reach it.
    width: TABLE_SORT_ICON_PX,
    height: TABLE_SORT_ICON_PX,
    flexShrink: 0,
    color: "inherit",
    marginInline: 0,
    // MUI rotates one arrow to mean two directions. Two glyphs are used
    // instead, so the rotation would undo them.
    transform: "none"
  }
}));
var SORTED_GLYPH = { asc: react.ArrowUpIcon, desc: react.ArrowDownIcon };
var TableSortLabel = React35__namespace.forwardRef(function TableSortLabel2({ active = false, direction = "asc", ...rest }, ref) {
  const Glyph = active ? SORTED_GLYPH[direction] : react.ArrowsDownUpIcon;
  return /* @__PURE__ */ jsxRuntime.jsx(
    SortLabelRoot,
    {
      ref,
      active,
      direction,
      IconComponent: Glyph,
      ...rest
    }
  );
});
TableSortLabel.displayName = "TableSortLabel";
var isExternal = (href) => Boolean(href && /^https?:\/\//i.test(href));
function align(a) {
  return a === "left" || a === "center" || a === "right" ? a : void 0;
}
function buildComponents(size) {
  const body = size === "md" ? { variant: "body0" } : { variant: "body1" };
  const spaced = { "&:not(:last-child)": { mb: size === "md" ? 1.5 : 1 } };
  return {
    p: ({ children }) => /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { ...body, component: "p", sx: (t) => ({ ...spaced, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b1 }) }), children }),
    h1: ({ children }) => /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "h5", component: "h3", sx: { mt: 2, mb: 1, "&:first-of-type": { mt: 0 } }, children }),
    h2: ({ children }) => /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "h6", component: "h4", sx: { mt: 2, mb: 1, "&:first-of-type": { mt: 0 } }, children }),
    h3: ({ children }) => /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body1", weight: "semibold", component: "h5", sx: { mt: 1.5, mb: 0.75 }, children }),
    h4: ({ children }) => /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body1", weight: "semibold", component: "h6", sx: { mt: 1.5, mb: 0.75 }, children }),
    h5: ({ children }) => /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body1", weight: "medium", component: "h6", sx: { mt: 1, mb: 0.5 }, children }),
    h6: ({ children }) => /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body1", weight: "medium", component: "h6", sx: { mt: 1, mb: 0.5 }, children }),
    a: ({ href, children }) => /* @__PURE__ */ jsxRuntime.jsx(
      Link2,
      {
        href,
        target: isExternal(href) ? "_blank" : void 0,
        rel: isExternal(href) ? "noopener noreferrer" : void 0,
        children
      }
    ),
    ul: ({ children }) => /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "ul", sx: { pl: 3, my: 0, ...spaced }, children }),
    ol: ({ children, start }) => /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "ol", start, sx: { pl: 3, my: 0, ...spaced }, children }),
    li: ({ children }) => /* @__PURE__ */ jsxRuntime.jsx(
      chunkYUVSZDAL_js.Typography,
      {
        ...body,
        component: "li",
        sx: (t) => ({ "&:not(:last-child)": { mb: 0.5 }, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b1 }) }),
        children
      }
    ),
    blockquote: ({ children }) => /* @__PURE__ */ jsxRuntime.jsx(
      chunkYUVSZDAL_js.Box,
      {
        component: "blockquote",
        sx: (t) => ({
          m: 0,
          pl: 1.5,
          borderLeft: "2px solid",
          ...spaced,
          ...chunkYUVSZDAL_js.mode(t, { borderColor: chunkYUVSZDAL_js.border.layers.card3, color: chunkYUVSZDAL_js.text.default.b2 })
        }),
        children
      }
    ),
    hr: () => /* @__PURE__ */ jsxRuntime.jsx(Divider, { sx: { my: 2 } }),
    code: ({ className, children }) => {
      const block = /language-/.test(className ?? "") || String(children ?? "").includes("\n");
      if (block) return /* @__PURE__ */ jsxRuntime.jsx("code", { className, children });
      return /* @__PURE__ */ jsxRuntime.jsx(
        chunkYUVSZDAL_js.Box,
        {
          component: "code",
          sx: (t) => ({
            fontFamily: chunkYUVSZDAL_js.monoFont,
            fontSize: "0.9em",
            px: 0.5,
            py: 0.125,
            borderRadius: 0.5,
            ...chunkYUVSZDAL_js.mode(t, { backgroundColor: chunkYUVSZDAL_js.surface.layers.card2, color: chunkYUVSZDAL_js.text.default.heading })
          }),
          children
        }
      );
    },
    pre: ({ children }) => /* @__PURE__ */ jsxRuntime.jsx(
      chunkYUVSZDAL_js.Box,
      {
        component: "pre",
        sx: (t) => ({
          m: 0,
          p: 1.5,
          overflowX: "auto",
          borderRadius: 1,
          border: "1px solid",
          fontFamily: chunkYUVSZDAL_js.monoFont,
          fontSize: t.typography.body2.fontSize,
          lineHeight: t.typography.body2.lineHeight,
          ...spaced,
          ...chunkYUVSZDAL_js.mode(t, { backgroundColor: chunkYUVSZDAL_js.surface.layers.card2, borderColor: chunkYUVSZDAL_js.border.layers.card2, color: chunkYUVSZDAL_js.text.default.heading }),
          "& code": { fontFamily: "inherit" }
        }),
        children
      }
    ),
    table: ({ children }) => /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Card, { sx: { ...spaced }, children: /* @__PURE__ */ jsxRuntime.jsx(TableContainer, { children: /* @__PURE__ */ jsxRuntime.jsx(Table, { size: "sm", children }) }) }),
    thead: ({ children }) => /* @__PURE__ */ jsxRuntime.jsx(TableHead, { children }),
    tbody: ({ children }) => /* @__PURE__ */ jsxRuntime.jsx(TableBody, { children }),
    tr: ({ children }) => /* @__PURE__ */ jsxRuntime.jsx(TableRow, { children }),
    th: ({ children, style }) => /* @__PURE__ */ jsxRuntime.jsx(TableCell, { align: align(style?.textAlign), children }),
    td: ({ children, style }) => /* @__PURE__ */ jsxRuntime.jsx(TableCell, { align: align(style?.textAlign), children }),
    img: ({ src, alt }) => typeof src === "string" ? /* @__PURE__ */ jsxRuntime.jsx(
      chunkYUVSZDAL_js.Box,
      {
        component: "img",
        src,
        alt: alt ?? "",
        loading: "lazy",
        sx: { maxWidth: "100%", borderRadius: 1, display: "block", ...spaced }
      }
    ) : null
  };
}
var COMPONENTS = { md: buildComponents("md"), sm: buildComponents("sm") };
var Markdown = React35.memo(function Markdown2({ children, size = "md", components }) {
  return /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { sx: { minWidth: 0, overflowWrap: "anywhere" }, children: /* @__PURE__ */ jsxRuntime.jsx(
    ReactMarkdown__default.default,
    {
      remarkPlugins: [remarkGfm__default.default],
      components: components ? { ...COMPONENTS[size], ...components } : COMPONENTS[size],
      children
    }
  ) });
});
function TextBlock({ data }) {
  if (!data.text) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(Markdown, { children: data.text });
}
function ThinkingBlock({ data, status }) {
  const labels = useLabels();
  const streaming = status === "streaming";
  const [open, setOpen] = React35.useState(streaming);
  React35.useEffect(() => {
    if (!streaming) setOpen(false);
  }, [streaming]);
  const seconds = data.durationMs !== void 0 ? Math.round(data.durationMs / 1e3) : void 0;
  const title = streaming ? /* @__PURE__ */ jsxRuntime.jsx(Shimmer, { children: labels.thinkingLive }) : seconds !== void 0 ? labels.thoughtFor(seconds) : labels.thought;
  return /* @__PURE__ */ jsxRuntime.jsx(BlockShell, { icon: /* @__PURE__ */ jsxRuntime.jsx(react.BrainIcon, {}), title, collapsible: true, open, onOpenChange: setOpen, busy: streaming, children: data.text ? /* @__PURE__ */ jsxRuntime.jsx(
    chunkYUVSZDAL_js.Typography,
    {
      variant: "body1",
      component: "div",
      sx: (t) => ({ whiteSpace: "pre-wrap", ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b2 }) }),
      children: data.text
    }
  ) : null });
}
function SourcesBlock({ data, actions }) {
  const labels = useLabels();
  const [checked, setChecked] = React35.useState(
    () => Object.fromEntries(data.items.map((i) => [i.id, i.selected ?? false]))
  );
  const title = data.title ?? labels.sources(data.items.length);
  return /* @__PURE__ */ jsxRuntime.jsx(BlockShell, { icon: /* @__PURE__ */ jsxRuntime.jsx(react.FilesIcon, {}), title, flushBody: true, children: /* @__PURE__ */ jsxRuntime.jsx(List2, { dense: true, children: data.items.map((item) => {
    const href = safeUrl(item.url);
    const primary = item.label;
    if (data.selectable) {
      return /* @__PURE__ */ jsxRuntime.jsx(ListItem, { disablePadding: true, children: /* @__PURE__ */ jsxRuntime.jsxs(
        ListItemButton2,
        {
          role: "checkbox",
          "aria-checked": Boolean(checked[item.id]),
          onClick: () => {
            const next = !checked[item.id];
            setChecked((c) => ({ ...c, [item.id]: next }));
            actions.emit("source_toggle", { ...item, selected: next });
          },
          children: [
            /* @__PURE__ */ jsxRuntime.jsx(ListItemIcon, { children: /* @__PURE__ */ jsxRuntime.jsx(Checkbox, { size: "sm", checked: Boolean(checked[item.id]), tabIndex: -1, "aria-hidden": true }) }),
            /* @__PURE__ */ jsxRuntime.jsx(ListItemText, { primary, secondary: item.description })
          ]
        }
      ) }, item.id);
    }
    return /* @__PURE__ */ jsxRuntime.jsx(ListItem, { disablePadding: true, children: /* @__PURE__ */ jsxRuntime.jsxs(
      ListItemButton2,
      {
        ...href ? { component: "a", href, target: "_blank", rel: "noopener noreferrer" } : {},
        onClick: () => actions.emit("open_source", item),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(ListItemIcon, { children: /* @__PURE__ */ jsxRuntime.jsx(react.FileTextIcon, { size: 14 }) }),
          /* @__PURE__ */ jsxRuntime.jsx(ListItemText, { primary, secondary: item.description })
        ]
      }
    ) }, item.id);
  }) }) });
}
function ErrorBlock({ data, actions }) {
  const canRetry = useCanRetry();
  return /* @__PURE__ */ jsxRuntime.jsx(
    ErrorNotice,
    {
      title: data.title,
      message: data.message,
      retryable: data.retryable && canRetry,
      retryAfter: data.retryAfter,
      onRetry: canRetry ? actions.retry : void 0
    }
  );
}
function UnknownBlock({ block }) {
  const labels = useLabels();
  const fallback = chunkYUVSZDAL_js.parseFallback(block.data).text;
  if (fallback) return /* @__PURE__ */ jsxRuntime.jsx(Markdown, { children: fallback });
  if (!isDev()) return null;
  const json = (() => {
    try {
      return JSON.stringify(block.data, null, 2).slice(0, 4e3);
    } catch {
      return String(block.data);
    }
  })();
  return /* @__PURE__ */ jsxRuntime.jsx(Alert, { severity: "warning", floating: true, title: `${labels.unknownBlock}: ${block.type}`, children: /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "pre", sx: { m: 0, fontFamily: chunkYUVSZDAL_js.monoFont, whiteSpace: "pre-wrap", maxHeight: 240, overflow: "auto" }, children: json }) });
}
function BlockCrashNotice() {
  const labels = useLabels();
  return /* @__PURE__ */ jsxRuntime.jsx(Alert, { severity: "warning", floating: true, title: labels.blockCrashed });
}

// src/components/Progress/progressTokens.ts
var muiColorMap2 = {
  primary: "primary",
  secondary: "secondary",
  success: "success",
  error: "error",
  warning: "warning",
  information: "info"
};
var indicatorTokens = {
  primary: chunkYUVSZDAL_js.icon.primary[3],
  secondary: chunkYUVSZDAL_js.icon.default.b1,
  success: chunkYUVSZDAL_js.icon.success[3],
  error: chunkYUVSZDAL_js.icon.error[3],
  warning: chunkYUVSZDAL_js.icon.warning[3],
  information: chunkYUVSZDAL_js.icon.information[3]
};
var TRACK_TOKEN = chunkYUVSZDAL_js.surface.default.defaultPressed;
var StyledCircularProgress = styles.styled(material.CircularProgress, {
  shouldForwardProp: (prop) => prop !== "neofloColor"
})(({ theme, neofloColor }) => {
  const caps = {
    [`& .${material.circularProgressClasses.circle}`]: {
      strokeLinecap: "round"
    }
  };
  if (neofloColor === "inherit") return caps;
  return {
    ...caps,
    /*
     * `&.root` (0,2,0) rather than a bare declaration, so this outranks
     * the prop-keyed `variants` MUI declares inside the root slot's own
     * class (0,1,0) regardless of the order Emotion emits them in.
     */
    [`&.${material.circularProgressClasses.root}`]: chunkYUVSZDAL_js.paired(theme, {
      color: indicatorTokens[neofloColor]
    }),
    /*
     * Only mounted when `enableTrackSlot` is set. `opacity: 1` because
     * the token is already the colour the design system wants — MUI's
     * 12% of `currentColor` would fade a real token down to nothing.
     */
    [`& .${material.circularProgressClasses.track}`]: {
      opacity: 1,
      ...chunkYUVSZDAL_js.paired(theme, { stroke: TRACK_TOKEN })
    }
  };
});
var CircularProgress = React35__namespace.forwardRef(({ color = "primary", ...rest }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  StyledCircularProgress,
  {
    ref,
    color: color === "inherit" ? "inherit" : muiColorMap2[color],
    neofloColor: color,
    ...rest
  }
));
CircularProgress.displayName = "CircularProgress";
var dashedDots = (color) => `radial-gradient(${color} 0%, ${color} 16%, transparent 42%)`;
var StyledLinearProgress = styles.styled(material.LinearProgress, {
  shouldForwardProp: (prop) => prop !== "neofloColor"
})(({ theme, neofloColor }) => {
  const rounding = {
    [`& .${material.linearProgressClasses.bar}`]: {
      borderRadius: chunkYUVSZDAL_js.radius.full
    }
  };
  if (neofloColor === "inherit") {
    return {
      ...rounding,
      [`&.${material.linearProgressClasses.root}`]: { borderRadius: chunkYUVSZDAL_js.radius.full }
    };
  }
  const indicator = indicatorTokens[neofloColor];
  return {
    ...rounding,
    /*
     * `&.root` (0,2,0) rather than a bare declaration, so this outranks
     * the prop-keyed `variants` MUI declares inside the root slot's own
     * class (0,1,0) regardless of the order Emotion emits them in. The
     * same applies to every rule below: a wrapper's descendant selector
     * is (0,2,0) against MUI's (0,1,0).
     */
    [`&.${material.linearProgressClasses.root}`]: {
      borderRadius: chunkYUVSZDAL_js.radius.full,
      ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: TRACK_TOKEN })
    },
    /*
     * `buffer` is the one variant whose root is *not* the track: MUI
     * makes it transparent and draws the remainder as dots instead, so
     * the rule above has to be taken back. (0,3,0) rather than relying
     * on source order, because the rule it has to beat carries a dark
     * block of its own.
     */
    [`&.${material.linearProgressClasses.buffer}.${material.linearProgressClasses.root}`]: {
      backgroundColor: "transparent"
    },
    [`& .${material.linearProgressClasses.dashed}`]: {
      ...chunkYUVSZDAL_js.paired(theme, {
        backgroundImage: {
          light: dashedDots(TRACK_TOKEN.light),
          dark: dashedDots(TRACK_TOKEN.dark)
        }
      }),
      // The dots are drawn from the track token; name it for the inspector.
      ...chunkYUVSZDAL_js.tokenMarks({ backgroundImage: TRACK_TOKEN })
    },
    /*
     * The filled bar. `bar1` is the value in every variant; `bar2` is
     * the second indeterminate sweep, so it takes the same colour —
     * except under `buffer`, where it is the buffered-but-not-yet-real
     * portion and drops to the track token. Solid track colour against
     * dotted track colour is MUI's own distinction, and it works: a
     * solid bar reads as further along than a dotted one at the same
     * colour.
     */
    [`& .${material.linearProgressClasses.bar1}, & .${material.linearProgressClasses.bar2}`]: chunkYUVSZDAL_js.paired(theme, { backgroundColor: indicator }),
    [`&.${material.linearProgressClasses.buffer} .${material.linearProgressClasses.bar2}`]: chunkYUVSZDAL_js.paired(theme, { backgroundColor: TRACK_TOKEN })
  };
});
var LinearProgress = React35__namespace.forwardRef(({ color = "primary", ...rest }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
  StyledLinearProgress,
  {
    ref,
    color: color === "inherit" ? "inherit" : muiColorMap2[color],
    neofloColor: color,
    ...rest
  }
));
LinearProgress.displayName = "LinearProgress";
var TAG_BORDER_WIDTH_PX = 1;
var TAG_ICON_PX = 12;
var MD_LABEL_TRACKING_EM = -0.01;
var SM_LABEL_TYPE = { size: 11, leading: 14 };
var SM_PADDING_Y_PX = 2;
var sizeStyles2 = {
  md: {
    height: 20,
    paddingBlock: chunkYUVSZDAL_js.spacing.component.xxs - TAG_BORDER_WIDTH_PX,
    fontSize: chunkYUVSZDAL_js.typography.body.b2.size,
    lineHeight: `${chunkYUVSZDAL_js.typography.body.b2.leading}px`,
    letterSpacing: `${MD_LABEL_TRACKING_EM}em`
  },
  sm: {
    height: 18,
    paddingBlock: SM_PADDING_Y_PX - TAG_BORDER_WIDTH_PX,
    fontSize: SM_LABEL_TYPE.size,
    lineHeight: `${SM_LABEL_TYPE.leading}px`,
    letterSpacing: 0
  }
};
var roleTokens3 = {
  secondary: {
    bg: chunkYUVSZDAL_js.surface.layers.card3,
    text: chunkYUVSZDAL_js.text.default.b2,
    border: chunkYUVSZDAL_js.border.default.default
  },
  primary: {
    bg: chunkYUVSZDAL_js.surface.primary.subtleHover,
    text: chunkYUVSZDAL_js.text.primary[3],
    border: chunkYUVSZDAL_js.border.primary.defaultHover
  },
  warning: {
    bg: chunkYUVSZDAL_js.surface.warning.subtleHover,
    text: chunkYUVSZDAL_js.text.warning[0],
    border: chunkYUVSZDAL_js.border.warning.defaultHover
  },
  purple: {
    bg: chunkYUVSZDAL_js.surface.purple.default,
    text: chunkYUVSZDAL_js.text.purple[2],
    border: chunkYUVSZDAL_js.surface.purple.defaultPressed
  },
  success: {
    bg: chunkYUVSZDAL_js.surface.success.subtleHover,
    text: chunkYUVSZDAL_js.text.success[4],
    outlineText: chunkYUVSZDAL_js.text.success[3],
    border: chunkYUVSZDAL_js.border.success.defaultHover
  },
  orange: {
    bg: chunkYUVSZDAL_js.surface.orange.default,
    text: chunkYUVSZDAL_js.text.orange[2],
    border: chunkYUVSZDAL_js.surface.orange.defaultPressed
  },
  error: {
    bg: chunkYUVSZDAL_js.surface.error.subtlePressed,
    text: chunkYUVSZDAL_js.text.error[4],
    outlineText: chunkYUVSZDAL_js.text.error[3],
    border: chunkYUVSZDAL_js.border.error.defaultHover
  },
  information: {
    bg: chunkYUVSZDAL_js.surface.information.default,
    text: chunkYUVSZDAL_js.text.information[3],
    border: chunkYUVSZDAL_js.border.information.defaultHover
  }
};
function asModeToken(value) {
  return typeof value === "string" ? { light: value, dark: value } : value;
}
function colourStyles(theme, variant, appearance, colors) {
  const role = roleTokens3[variant];
  const outline = appearance === "outline";
  const roleInk = outline ? role.outlineText ?? role.text : role.text;
  const fill = colors?.bg ? asModeToken(colors.bg) : role.bg;
  const ink2 = colors?.text ? asModeToken(colors.text) : roleInk;
  const line2 = colors?.border ? asModeToken(colors.border) : role.border;
  return {
    // Left out of `paired` when contained, so the literal holds in both
    // schemes rather than only in light.
    borderColor: "transparent",
    ...chunkYUVSZDAL_js.paired(theme, {
      backgroundColor: fill,
      color: ink2,
      ...outline ? { borderColor: line2 } : {}
    })
  };
}
var StyledTag = styles.styled(material.Chip, {
  shouldForwardProp: (prop) => prop !== "neofloVariant" && prop !== "neofloAppearance" && prop !== "neofloSize" && prop !== "neofloColors"
})(
  ({ theme, neofloVariant, neofloAppearance, neofloSize, neofloColors }) => ({
    fontFamily: chunkYUVSZDAL_js.fontFamilies.product.sans,
    fontWeight: chunkYUVSZDAL_js.fontWeights.medium,
    paddingInline: chunkYUVSZDAL_js.spacing.component.xxs - TAG_BORDER_WIDTH_PX,
    gap: chunkYUVSZDAL_js.spacing.component.xxs,
    borderRadius: chunkYUVSZDAL_js.radius.xs,
    borderWidth: TAG_BORDER_WIDTH_PX,
    borderStyle: "solid",
    ...sizeStyles2[neofloSize],
    "& .MuiChip-label": {
      display: "inline-flex",
      alignItems: "center",
      gap: chunkYUVSZDAL_js.spacing.component.xxs,
      padding: 0
    },
    "& .MuiChip-icon": {
      width: TAG_ICON_PX,
      height: TAG_ICON_PX,
      margin: 0,
      color: "inherit"
    },
    ...colourStyles(theme, neofloVariant, neofloAppearance, neofloColors)
  })
);
var TagText = styles.styled("span")({
  overflow: "hidden",
  textOverflow: "ellipsis"
});
var TagEndIcon = styles.styled("span")({
  display: "inline-flex",
  flexShrink: 0,
  color: "inherit",
  "& > svg": { width: TAG_ICON_PX, height: TAG_ICON_PX }
});
var Tag = React35__namespace.forwardRef(
  ({
    variant = "primary",
    appearance = "contained",
    size = "md",
    colors,
    label,
    endIcon,
    ...rest
  }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
    StyledTag,
    {
      ref,
      neofloVariant: variant,
      neofloAppearance: appearance,
      neofloSize: size,
      neofloColors: colors,
      label: endIcon ? /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
        /* @__PURE__ */ jsxRuntime.jsx(TagText, { children: label }),
        /* @__PURE__ */ jsxRuntime.jsx(TagEndIcon, { "aria-hidden": true, children: endIcon })
      ] }) : label,
      ...rest
    }
  )
);
Tag.displayName = "Tag";
var ToggleButtonGroupContext = React35__namespace.createContext({});

// src/components/ToggleButton/toggleButtonTokens.ts
var muiColorMap3 = {
  secondary: "standard",
  primary: "primary",
  success: "success",
  error: "error",
  warning: "warning",
  information: "info"
};
var muiSizeMap2 = {
  sm: "small",
  md: "medium"
};
var TOGGLE_PADDING_PX = chunkYUVSZDAL_js.spacing.component.xs;
var glyphSizePx = {
  md: 20,
  sm: 16
};
var labelType = {
  md: chunkYUVSZDAL_js.typography.body.b1,
  sm: chunkYUVSZDAL_js.typography.body.b2
};
var TOGGLE_BORDER_TOKEN = chunkYUVSZDAL_js.border.layers.card1;
var UNSELECTED_INK = chunkYUVSZDAL_js.icon.default.subtle;
var HOVER_BG = chunkYUVSZDAL_js.surface.layers.card2;
var PRESSED_BG = chunkYUVSZDAL_js.surface.layers.card3;
var roleTokens4 = {
  secondary: {
    selectedBg: chunkYUVSZDAL_js.surface.layers.card2,
    selectedBgHover: chunkYUVSZDAL_js.surface.layers.card3,
    selectedInk: chunkYUVSZDAL_js.icon.default.b1,
    focusRing: chunkYUVSZDAL_js.border.default.defaultPressed
  },
  primary: {
    selectedBg: chunkYUVSZDAL_js.surface.primary.subtle,
    selectedBgHover: chunkYUVSZDAL_js.surface.primary.subtleHover,
    selectedInk: chunkYUVSZDAL_js.icon.primary[2],
    focusRing: chunkYUVSZDAL_js.border.primary.focus
  },
  success: {
    selectedBg: chunkYUVSZDAL_js.surface.success.subtle,
    selectedBgHover: chunkYUVSZDAL_js.surface.success.subtleHover,
    selectedInk: chunkYUVSZDAL_js.icon.success[2],
    focusRing: chunkYUVSZDAL_js.border.success.focus
  },
  error: {
    selectedBg: chunkYUVSZDAL_js.surface.error.subtle,
    selectedBgHover: chunkYUVSZDAL_js.surface.error.subtleHover,
    selectedInk: chunkYUVSZDAL_js.icon.error[2],
    focusRing: chunkYUVSZDAL_js.border.error.focus
  },
  warning: {
    selectedBg: chunkYUVSZDAL_js.surface.warning.subtle,
    selectedBgHover: chunkYUVSZDAL_js.surface.warning.subtleHover,
    selectedInk: chunkYUVSZDAL_js.icon.warning[2],
    focusRing: chunkYUVSZDAL_js.border.warning.focus
  },
  information: {
    selectedBg: chunkYUVSZDAL_js.surface.information.subtle,
    selectedBgHover: chunkYUVSZDAL_js.surface.information.subtleHover,
    selectedInk: chunkYUVSZDAL_js.icon.information[2],
    focusRing: chunkYUVSZDAL_js.border.information.focus
  }
};
var SEGMENTED = {
  /** Track inset — `Scale/50`, which has no rung on the component ladder. */
  trackInsetPx: 2,
  trackGapPx: chunkYUVSZDAL_js.spacing.component.xxs,
  trackBg: chunkYUVSZDAL_js.surface.layers.card3,
  trackBorder: chunkYUVSZDAL_js.border.layers.card3,
  paddingBlockPx: chunkYUVSZDAL_js.spacing.component.xxs,
  paddingInlinePx: chunkYUVSZDAL_js.spacing.component.xs,
  gapPx: chunkYUVSZDAL_js.spacing.component.xs,
  glyphPx: 14,
  label: chunkYUVSZDAL_js.typography.body.b2,
  /** Sans/B2/Medium's -1%, on the selected label only. */
  selectedTrackingEm: -0.01,
  ink: chunkYUVSZDAL_js.text.default.b3,
  selectedInk: chunkYUVSZDAL_js.text.default.b1,
  thumbBg: chunkYUVSZDAL_js.surface.layers.page,
  thumbBorder: chunkYUVSZDAL_js.border.layers.card3,
  /**
   * Composed, not transcribed — the component draws only `Default` and
   * `Active`. Under the pointer an off button's label steps one rung
   * toward the selected ink, and held it reaches it; the thumb stays the
   * one signal for "on", so nothing but the selected button is filled.
   */
  hoverInk: chunkYUVSZDAL_js.text.default.b2,
  pressedInk: chunkYUVSZDAL_js.text.default.b1,
  focusRing: chunkYUVSZDAL_js.border.default.defaultPressed
};
function sizeStyles3(size) {
  const type = labelType[size];
  const glyph2 = glyphSizePx[size];
  return {
    padding: TOGGLE_PADDING_PX - chunkYUVSZDAL_js.OUTLINE_BORDER_WIDTH_PX,
    // 4px (`Scale/100`), following `Button` — the two are the same class
    // of control and a toggle sits beside a button often enough that a
    // half-step difference in corner reads as a bug (#57).
    borderRadius: chunkYUVSZDAL_js.radius.xs,
    borderWidth: chunkYUVSZDAL_js.OUTLINE_BORDER_WIDTH_PX,
    borderStyle: "solid",
    // Only reached by a toggle holding both a glyph and a label, which
    // Figma does not draw. `Tag` spaces its icon from its label the
    // same way.
    gap: chunkYUVSZDAL_js.spacing.component.xxs,
    fontFamily: chunkYUVSZDAL_js.fontFamilies.product.sans,
    fontWeight: chunkYUVSZDAL_js.fontWeights.medium,
    fontSize: type.size,
    lineHeight: `${type.leading}px`,
    letterSpacing: `${type.letterSpacing}em`,
    // Direct children only, so a nested glyph inside a label keeps its
    // own size.
    "& > svg": { width: glyph2, height: glyph2 }
  };
}
function stateStyles(theme, color, appearance) {
  const role = roleTokens4[color];
  const bordered = appearance === "outline";
  const rest = { color: UNSELECTED_INK };
  const disabled = { color: chunkYUVSZDAL_js.text.disabled.default };
  if (bordered) {
    rest.borderColor = TOGGLE_BORDER_TOKEN;
    disabled.borderColor = chunkYUVSZDAL_js.border.disabled.default;
  }
  return {
    backgroundColor: "transparent",
    // A literal, so `text` stays borderless in *both* schemes rather
    // than only in light. `outline` overwrites it from the token above.
    borderColor: "transparent",
    ...chunkYUVSZDAL_js.paired(theme, rest),
    "&:hover": chunkYUVSZDAL_js.paired(theme, { backgroundColor: HOVER_BG }),
    "&:active": chunkYUVSZDAL_js.paired(theme, { backgroundColor: PRESSED_BG }),
    // Ring only. Filling on focus would make a focused toggle look
    // selected, which is the one thing this control cannot afford.
    "&.Mui-focusVisible": chunkYUVSZDAL_js.focusRing(theme, role.focusRing),
    [`&.${material.toggleButtonClasses.selected}`]: {
      ...chunkYUVSZDAL_js.paired(theme, {
        backgroundColor: role.selectedBg,
        color: role.selectedInk
      }),
      "&:hover": chunkYUVSZDAL_js.paired(theme, { backgroundColor: role.selectedBgHover }),
      "&:active": chunkYUVSZDAL_js.paired(theme, { backgroundColor: role.selectedBgHover }),
      "&.Mui-focusVisible": chunkYUVSZDAL_js.pairedFocusRing(
        theme,
        { backgroundColor: role.selectedBgHover },
        role.focusRing
      )
    },
    [`&.${material.toggleButtonClasses.disabled}`]: {
      backgroundColor: "transparent",
      borderColor: "transparent",
      ...chunkYUVSZDAL_js.paired(theme, disabled)
    },
    // A disabled toggle that is still on keeps a fill, or it would read
    // as off. One class more specific than the rule above, so it wins
    // whichever order Emotion emits them in.
    [`&.${material.toggleButtonClasses.disabled}.${material.toggleButtonClasses.selected}`]: chunkYUVSZDAL_js.paired(theme, { backgroundColor: chunkYUVSZDAL_js.surface.disabled.default })
  };
}
function segmentedStyles(theme) {
  const label = SEGMENTED.label;
  return {
    "&&": {
      // The border is reserved at rest so selecting a button does not
      // move it, and comes out of the padding — Figma strokes inside the
      // 24px box. 3 + 1 + 16 + 1 + 3 = 24.
      paddingBlock: SEGMENTED.paddingBlockPx - chunkYUVSZDAL_js.OUTLINE_BORDER_WIDTH_PX,
      paddingInline: SEGMENTED.paddingInlinePx - chunkYUVSZDAL_js.OUTLINE_BORDER_WIDTH_PX,
      border: `${chunkYUVSZDAL_js.OUTLINE_BORDER_WIDTH_PX}px solid transparent`,
      borderRadius: chunkYUVSZDAL_js.radius.xs,
      gap: SEGMENTED.gapPx,
      fontFamily: chunkYUVSZDAL_js.fontFamilies.product.sans,
      fontWeight: chunkYUVSZDAL_js.fontWeights.regular,
      fontSize: label.size,
      lineHeight: `${label.leading}px`,
      letterSpacing: `${label.letterSpacing}em`,
      // MUI's `button` ramp uppercases; the design's labels keep their
      // case, and a unit like `7d` means something else as `7D`.
      textTransform: "none",
      whiteSpace: "nowrap",
      backgroundColor: "transparent",
      "& > svg": { width: SEGMENTED.glyphPx, height: SEGMENTED.glyphPx },
      ...chunkYUVSZDAL_js.paired(theme, { color: SEGMENTED.ink }),
      "&:hover": {
        backgroundColor: "transparent",
        ...chunkYUVSZDAL_js.paired(theme, { color: SEGMENTED.hoverInk })
      },
      "&:active": chunkYUVSZDAL_js.paired(theme, { color: SEGMENTED.pressedInk }),
      "&.Mui-focusVisible": chunkYUVSZDAL_js.focusRing(theme, SEGMENTED.focusRing),
      [`&.${material.toggleButtonClasses.selected}`]: {
        fontWeight: chunkYUVSZDAL_js.fontWeights.medium,
        letterSpacing: `${SEGMENTED.selectedTrackingEm}em`,
        ...chunkYUVSZDAL_js.paired(theme, {
          backgroundColor: SEGMENTED.thumbBg,
          borderColor: SEGMENTED.thumbBorder,
          color: SEGMENTED.selectedInk
        }),
        // The thumb is already the strongest state a button can reach,
        // so the pointer leaves it alone.
        "&:hover": chunkYUVSZDAL_js.paired(theme, {
          backgroundColor: SEGMENTED.thumbBg,
          color: SEGMENTED.selectedInk
        })
      },
      [`&.${material.toggleButtonClasses.disabled}`]: chunkYUVSZDAL_js.paired(theme, {
        color: chunkYUVSZDAL_js.text.disabled.default
      }),
      // A disabled button that is still on keeps its thumb, or it would
      // read as off; only the ink and the hairline go grey.
      [`&.${material.toggleButtonClasses.disabled}.${material.toggleButtonClasses.selected}`]: chunkYUVSZDAL_js.paired(theme, {
        borderColor: chunkYUVSZDAL_js.border.disabled.default,
        color: chunkYUVSZDAL_js.text.disabled.default
      })
    }
  };
}
var StyledToggleButton = styles.styled(material.ToggleButton, {
  shouldForwardProp: (prop) => prop !== "neofloColor" && prop !== "neofloSize" && prop !== "neofloAppearance"
})(
  ({ theme, neofloColor, neofloSize, neofloAppearance }) => neofloAppearance === "segmented" ? segmentedStyles(theme) : {
    ...sizeStyles3(neofloSize),
    ...stateStyles(theme, neofloColor, neofloAppearance)
  }
);
var ToggleButton = React35__namespace.forwardRef(({ color, size, appearance, ...rest }, ref) => {
  const group = React35__namespace.useContext(ToggleButtonGroupContext);
  const resolvedColor = color ?? group.color ?? "secondary";
  const resolvedSize = size ?? group.size ?? "md";
  const resolvedAppearance = appearance ?? group.appearance ?? "outline";
  return /* @__PURE__ */ jsxRuntime.jsx(
    StyledToggleButton,
    {
      ref,
      color: muiColorMap3[resolvedColor],
      size: muiSizeMap2[resolvedSize],
      neofloColor: resolvedColor,
      neofloSize: resolvedSize,
      neofloAppearance: resolvedAppearance,
      ...rest
    }
  );
});
ToggleButton.displayName = "ToggleButton";
var ungroupedChildren = {
  [[
    `& .${material.toggleButtonGroupClasses.firstButton}`,
    `& .${material.toggleButtonGroupClasses.middleButton}`,
    `& .${material.toggleButtonGroupClasses.lastButton}`
  ].join(", ")]: {
    borderRadius: chunkYUVSZDAL_js.radius.xs,
    marginLeft: 0,
    marginTop: 0
  }
};
function segmentedTrackStyles(theme) {
  const adjacentSelected = `& .${material.toggleButtonGroupClasses.grouped}.${material.toggleButtonClasses.selected} + .${material.toggleButtonGroupClasses.grouped}.${material.toggleButtonClasses.selected}`;
  return {
    borderRadius: chunkYUVSZDAL_js.radius.xs,
    gap: SEGMENTED.trackGapPx,
    padding: SEGMENTED.trackInsetPx - chunkYUVSZDAL_js.OUTLINE_BORDER_WIDTH_PX,
    border: `${chunkYUVSZDAL_js.OUTLINE_BORDER_WIDTH_PX}px solid`,
    ...chunkYUVSZDAL_js.paired(theme, {
      backgroundColor: SEGMENTED.trackBg,
      borderColor: SEGMENTED.trackBorder
    }),
    ...ungroupedChildren,
    [adjacentSelected]: {
      borderWidth: chunkYUVSZDAL_js.OUTLINE_BORDER_WIDTH_PX,
      borderStyle: "solid",
      marginLeft: 0,
      marginTop: 0,
      ...chunkYUVSZDAL_js.paired(theme, { borderColor: SEGMENTED.thumbBorder })
    }
  };
}
var StyledToggleButtonGroup = styles.styled(material.ToggleButtonGroup, {
  shouldForwardProp: (prop) => prop !== "neofloAppearance"
})(({ theme, neofloAppearance }) => {
  if (neofloAppearance === "segmented") {
    return segmentedTrackStyles(theme);
  }
  const base = { borderRadius: chunkYUVSZDAL_js.radius.xs };
  if (neofloAppearance !== "text") {
    return base;
  }
  return {
    ...base,
    gap: chunkYUVSZDAL_js.spacing.component.xxs,
    ...ungroupedChildren
  };
});
var ToggleButtonGroup = React35__namespace.forwardRef(
  ({ color = "secondary", size = "md", appearance = "outline", ...rest }, ref) => {
    const groupDefaults = React35__namespace.useMemo(
      () => ({ color, size, appearance }),
      [color, size, appearance]
    );
    return /* @__PURE__ */ jsxRuntime.jsx(ToggleButtonGroupContext.Provider, { value: groupDefaults, children: /* @__PURE__ */ jsxRuntime.jsx(
      StyledToggleButtonGroup,
      {
        ref,
        color: muiColorMap3[color],
        size: muiSizeMap2[size],
        neofloAppearance: appearance,
        ...rest
      }
    ) });
  }
);
ToggleButtonGroup.displayName = "ToggleButtonGroup";
var MAX_ENTRIES_SHOWN = 100;
var isBranch = (value) => typeof value === "object" && value !== null;
var entriesOf = (value) => Array.isArray(value) ? value.map((v, i) => [String(i), v]) : Object.entries(value);
var caretSx = (isOpen) => (t) => ({
  display: "inline-flex",
  flexShrink: 0,
  transform: isOpen === false ? "rotate(-90deg)" : "none",
  transition: t.transitions.create("transform", { duration: t.transitions.duration.shorter }),
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
  ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 })
});
var rowSx = { display: "flex", alignItems: "baseline", gap: 0.5, minWidth: 0 };
function Key({ name }) {
  return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { component: "span", sx: (t) => ({ flexShrink: 0, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 }) }), children: [
    name,
    ":"
  ] });
}
function Leaf({ value }) {
  const isLiteral = typeof value === "number" || typeof value === "boolean";
  const shown = typeof value === "string" ? `"${value}"` : value === void 0 ? "undefined" : String(value);
  const color = value === null || value === void 0 ? chunkYUVSZDAL_js.text.default.subtle : isLiteral ? chunkYUVSZDAL_js.text.primary[2] : chunkYUVSZDAL_js.text.default.b1;
  return /* @__PURE__ */ jsxRuntime.jsx(
    chunkYUVSZDAL_js.Box,
    {
      component: "span",
      sx: (t) => ({ minWidth: 0, whiteSpace: "pre-wrap", overflowWrap: "anywhere", ...chunkYUVSZDAL_js.mode(t, { color }) }),
      children: shown
    }
  );
}
function JsonNode({ name, value, depth, openDepth }) {
  const labels = useLabels();
  const [isOpen, setIsOpen] = React35.useState(depth < openDepth);
  const [isShowingAll, setIsShowingAll] = React35.useState(false);
  if (!isBranch(value)) {
    return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { component: "li", sx: { ...rowSx, listStyle: "none" }, children: [
      /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", "aria-hidden": true, sx: caretSx(void 0), children: /* @__PURE__ */ jsxRuntime.jsx(react.CaretDownIcon, { size: 12, style: { visibility: "hidden" } }) }),
      name !== void 0 ? /* @__PURE__ */ jsxRuntime.jsx(Key, { name }) : null,
      /* @__PURE__ */ jsxRuntime.jsx(Leaf, { value })
    ] });
  }
  const entries = entriesOf(value);
  const shown = isShowingAll ? entries : entries.slice(0, MAX_ENTRIES_SHOWN);
  const [opening, closing] = Array.isArray(value) ? ["[", "]"] : ["{", "}"];
  return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { component: "li", sx: { listStyle: "none" }, children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      chunkYUVSZDAL_js.Box,
      {
        component: "button",
        type: "button",
        "aria-expanded": isOpen,
        onClick: () => setIsOpen((open) => !open),
        sx: (t) => ({
          ...rowSx,
          p: 0,
          m: 0,
          border: 0,
          borderRadius: 0.5,
          background: "none",
          font: "inherit",
          color: "inherit",
          textAlign: "left",
          cursor: "pointer",
          "&:focus-visible": { outline: "2px solid", outlineOffset: 1, ...chunkYUVSZDAL_js.mode(t, { outlineColor: chunkYUVSZDAL_js.border.primary.focus }) }
        }),
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", "aria-hidden": true, sx: caretSx(isOpen), children: /* @__PURE__ */ jsxRuntime.jsx(react.CaretDownIcon, { size: 12 }) }),
          name !== void 0 ? /* @__PURE__ */ jsxRuntime.jsx(Key, { name }) : null,
          /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 }), children: `${opening} ${labels.jsonEntries(entries.length)} ${closing}` })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(material.Collapse, { in: isOpen, unmountOnExit: true, children: /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { component: "ul", sx: { m: 0, p: 0, pl: 2 }, children: [
      shown.map(([key, child]) => /* @__PURE__ */ jsxRuntime.jsx(JsonNode, { name: key, value: child, depth: depth + 1, openDepth }, key)),
      entries.length > shown.length ? /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { component: "li", sx: { ...rowSx, listStyle: "none" }, children: [
        /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", "aria-hidden": true, sx: caretSx(void 0), children: /* @__PURE__ */ jsxRuntime.jsx(react.CaretDownIcon, { size: 12, style: { visibility: "hidden" } }) }),
        /* @__PURE__ */ jsxRuntime.jsx(Link2, { component: "button", type: "button", onClick: () => setIsShowingAll(true), children: labels.jsonMoreEntries(entries.length - shown.length) })
      ] }) : null
    ] }) })
  ] });
}
function JsonTree({ value, defaultExpandDepth = 1, "aria-label": ariaLabel }) {
  const data = React35.useMemo(() => chunkYUVSZDAL_js.expandJsonStrings(value), [value]);
  return /* @__PURE__ */ jsxRuntime.jsx(
    chunkYUVSZDAL_js.Typography,
    {
      variant: "body2",
      component: "ul",
      "aria-label": ariaLabel,
      sx: { m: 0, p: 0, fontFamily: chunkYUVSZDAL_js.monoFont, display: "flex", flexDirection: "column" },
      children: /* @__PURE__ */ jsxRuntime.jsx(JsonNode, { value: data, depth: 0, openDepth: defaultExpandDepth })
    }
  );
}
function KeyValueList({ items }) {
  if (!items.length) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(
    chunkYUVSZDAL_js.Box,
    {
      component: "dl",
      sx: {
        display: "grid",
        gridTemplateColumns: "minmax(56px, max-content) minmax(0, 1fr)",
        columnGap: 1.25,
        rowGap: 1,
        m: 0
      },
      children: items.map((item) => /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { sx: { display: "contents" }, children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          chunkYUVSZDAL_js.Typography,
          {
            variant: "body2",
            component: "dt",
            sx: (theme) => ({ minWidth: 0, overflowWrap: "anywhere", ...chunkYUVSZDAL_js.mode(theme, { color: chunkYUVSZDAL_js.text.default.b3 }) }),
            children: item.label ?? item.key
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(
          chunkYUVSZDAL_js.Typography,
          {
            variant: "body2",
            component: "dd",
            sx: (theme) => ({
              m: 0,
              minWidth: 0,
              overflowWrap: "anywhere",
              ...chunkYUVSZDAL_js.mode(theme, { color: chunkYUVSZDAL_js.text.default.b1 })
            }),
            children: item.value
          }
        )
      ] }, item.key))
    }
  );
}
var NO_OPTIONS = {};
var ToolCallOptionsContext = React35.createContext(NO_OPTIONS);
function ToolCallOptionsProvider({
  options,
  children
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(ToolCallOptionsContext.Provider, { value: options ?? NO_OPTIONS, children });
}
function useToolCallOptions() {
  return React35.useContext(ToolCallOptionsContext);
}
var MAX_RESULTS_SHOWN = 5;
var DEFAULT_VIEWS = ["readable", "json"];
var TRACE_MAX_HEIGHT = 240;
var JSON_VIEW_MAX_HEIGHT = 360;
var PLUMBING = /* @__PURE__ */ new Set(["id", "type", "category", "tool_use_id"]);
function ToolResults({ results, total }) {
  const labels = useLabels();
  const [isExpanded, setIsExpanded] = React35.useState(false);
  const shown = isExpanded ? results : results.slice(0, MAX_RESULTS_SHOWN);
  const more = Math.max(0, total - shown.length);
  const canExpand = shown.length < results.length;
  return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { component: "span", sx: { display: "flex", flexDirection: "column", gap: 0.5 }, children: [
    /* @__PURE__ */ jsxRuntime.jsx("span", { children: labels.toolResults(total) }),
    shown.map((r, i) => {
      const href = safeUrl(r.url);
      return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { component: "span", sx: { display: "block" }, children: [
        href ? /* @__PURE__ */ jsxRuntime.jsx(Link2, { href, target: "_blank", rel: "noopener noreferrer", children: r.title }) : r.title,
        r.snippet ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", sx: (t) => ({ display: "block", ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 }) }), children: r.snippet }) : null
      ] }, `${r.title}:${i}`);
    }),
    more && canExpand ? /* @__PURE__ */ jsxRuntime.jsx(
      Link2,
      {
        component: "button",
        type: "button",
        onClick: () => setIsExpanded(true),
        sx: { alignSelf: "flex-start", textAlign: "left" },
        children: labels.toolMoreResults(more)
      }
    ) : more ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 }), children: labels.toolMoreResults(more) }) : null
  ] });
}
function toolRows(data) {
  const items = data.input.map(([k, v]) => ({ key: k, label: chunkYUVSZDAL_js.humanizeKey(k), value: chunkYUVSZDAL_js.formatJsonish(v) }));
  if (data.results) {
    const total = data.resultCount ?? data.results.length;
    items.push({ key: "__returned", label: "returned", value: /* @__PURE__ */ jsxRuntime.jsx(ToolResults, { results: data.results, total }) });
  } else if (data.summary) items.push({ key: "__returned", label: "returned", value: data.summary });
  else if (data.output !== void 0 && data.status !== "running")
    items.push({ key: "__returned", label: "returned", value: chunkYUVSZDAL_js.formatJsonish(data.output) });
  if (data.error) {
    items.push({
      key: "__error",
      label: "error",
      value: /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.error[3] }), children: data.error })
    });
  }
  if (data.httpTrace !== void 0) {
    items.push({
      key: "__trace",
      label: "http trace",
      value: /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { sx: { maxHeight: TRACE_MAX_HEIGHT, overflow: "auto" }, children: /* @__PURE__ */ jsxRuntime.jsx(JsonTree, { value: data.httpTrace }) })
    });
  }
  return items;
}
function wirePayload(block) {
  return Object.fromEntries(
    Object.entries(block).filter(([k, v]) => !PLUMBING.has(k) && !(k === "http_trace" && v === null))
  );
}
function rawToolCall(block) {
  if (block.data.type === "tool_result") return { result: wirePayload(block.data) };
  const call = wirePayload(block.data);
  return block.toolResult ? { call, result: wirePayload(block.toolResult.data) } : { call };
}
function ToolJson({ block }) {
  const labels = useLabels();
  const raw = React35.useMemo(() => rawToolCall(block), [block]);
  return /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { sx: { maxHeight: JSON_VIEW_MAX_HEIGHT, overflow: "auto" }, children: /* @__PURE__ */ jsxRuntime.jsx(JsonTree, { value: raw, defaultExpandDepth: 2, "aria-label": labels.toolViewJson }) });
}
function resolveViews(views, labels, rows) {
  const readable = {
    id: "readable",
    label: labels.toolViewReadable,
    render: () => rows.length ? /* @__PURE__ */ jsxRuntime.jsx(KeyValueList, { items: rows }) : null
  };
  const json = {
    id: "json",
    label: labels.toolViewJson,
    render: ({ block }) => /* @__PURE__ */ jsxRuntime.jsx(ToolJson, { block })
  };
  const seen = /* @__PURE__ */ new Set();
  const resolved = [];
  for (const view of views?.length ? views : DEFAULT_VIEWS) {
    const definition = view === "readable" ? readable : view === "json" ? json : typeof view === "object" ? view : void 0;
    if (!definition || seen.has(definition.id)) continue;
    seen.add(definition.id);
    resolved.push(definition);
  }
  const [first, ...rest] = resolved;
  return first ? [first, ...rest] : [readable];
}
function toolMeta(data, labels) {
  if (data.status === "running") {
    return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { component: "span", sx: { display: "inline-flex", alignItems: "center", gap: 0.75 }, children: [
      /* @__PURE__ */ jsxRuntime.jsx(CircularProgress, { size: 12, color: "secondary" }),
      labels.toolRunning
    ] });
  }
  if (data.status === "error") return /* @__PURE__ */ jsxRuntime.jsx(Tag, { variant: "error", label: labels.toolFailed });
  if (data.status === "interrupted") return /* @__PURE__ */ jsxRuntime.jsx(Tag, { variant: "warning", label: labels.toolInterrupted });
  return data.durationMs !== void 0 ? formatDuration(data.durationMs) : void 0;
}
function ToolBlock({ data, block }) {
  const labels = useLabels();
  const { views: configured } = useToolCallOptions();
  const [chosen, setChosen] = React35.useState(null);
  const rows = toolRows(data);
  const views = resolveViews(configured, labels, rows);
  const current = views.find((v) => v.id === chosen) ?? views[0];
  const hasSwitch = views.length > 1;
  const hasBody = hasSwitch || current.id !== "readable" || rows.length > 0;
  return /* @__PURE__ */ jsxRuntime.jsx(
    BlockShell,
    {
      icon: /* @__PURE__ */ jsxRuntime.jsx(react.WrenchIcon, {}),
      title: data.title ?? data.name,
      meta: toolMeta(data, labels),
      busy: data.status === "running",
      "aria-label": data.name,
      collapsible: hasBody,
      defaultOpen: false,
      children: !hasBody ? null : hasSwitch ? /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { spacing: 1.5, children: [
        /* @__PURE__ */ jsxRuntime.jsx(
          ToggleButtonGroup,
          {
            appearance: "segmented",
            exclusive: true,
            value: current.id,
            onChange: (_event, next) => {
              if (next) setChosen(next);
            },
            "aria-label": labels.toolViews,
            sx: { alignSelf: "flex-end" },
            children: views.map((v) => /* @__PURE__ */ jsxRuntime.jsx(ToggleButton, { value: v.id, children: v.label }, v.id))
          }
        ),
        /* @__PURE__ */ jsxRuntime.jsx(material.Fade, { in: true, children: /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { children: current.render({ data, block }) }) }, current.id)
      ] }) : current.render({ data, block })
    }
  );
}
var DOT_GAP_PX = 2;
function dotSizePx(size) {
  return SELECTOR_SIZE_PX[size] - 2 * (SELECTOR_BORDER_WIDTH_PX + DOT_GAP_PX);
}
function RadioGlyph() {
  return /* @__PURE__ */ jsxRuntime.jsx("span", { className: "NeofloRadio-ring", children: /* @__PURE__ */ jsxRuntime.jsx("span", { className: "NeofloRadio-dot" }) });
}
RadioGlyph.displayName = "RadioGlyph";
var ringGlyph = /* @__PURE__ */ jsxRuntime.jsx(RadioGlyph, {});
var StyledRadio = styles.styled(material.Radio, {
  shouldForwardProp: (prop) => prop !== "neofloSize"
})(({ theme, neofloSize }) => ({
  padding: selectorInsetPx(neofloSize),
  "& .NeofloRadio-ring": {
    // `border-box`, so the 1px stroke eats into the 16 rather than
    // adding to it — Figma strokes inside the frame, and the sheet's
    // symbol measures 16 with the ring already in it.
    boxSizing: "border-box",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: SELECTOR_SIZE_PX[neofloSize],
    height: SELECTOR_SIZE_PX[neofloSize],
    borderRadius: "50%",
    borderWidth: SELECTOR_BORDER_WIDTH_PX,
    borderStyle: "solid",
    ...chunkYUVSZDAL_js.paired(theme, {
      backgroundColor: selectorTokens.restingFill,
      borderColor: selectorTokens.restingBorder
    })
  },
  // The dot grows in and shrinks out, on MUI's own curve for exactly
  // this — `easeIn` on the way out, `easeOut` on the way in, both at
  // `shortest`, which is what `RadioButtonIcon` uses. The library adds
  // no motion of its own (DESIGNER_QUESTIONS.md #25), and this is not
  // an addition: it is the animation a MUI radio already had, kept
  // through the change of glyph.
  "& .NeofloRadio-dot": {
    width: dotSizePx(neofloSize),
    height: dotSizePx(neofloSize),
    borderRadius: "50%",
    transform: "scale(0)",
    transition: theme.transitions.create("transform", {
      easing: theme.transitions.easing.easeIn,
      duration: theme.transitions.duration.shortest
    }),
    ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: selectorTokens.accent })
  },
  "&.Mui-checked .NeofloRadio-dot": {
    transform: "scale(1)",
    transition: theme.transitions.create("transform", {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.shortest
    })
  },
  // Hover and selected are one cell on the sheet — the ring steps up a
  // rung and the surface behind it tints — so a selected radio and a
  // hovered one are the same ring, and the dot is the only thing that
  // says which is which. Unlike the checkbox, the fill never goes solid:
  // a ring with a hole in it is what makes a radio a radio.
  "&:hover .NeofloRadio-ring, &.Mui-checked .NeofloRadio-ring": chunkYUVSZDAL_js.paired(theme, {
    backgroundColor: selectorTokens.hoverFill,
    borderColor: selectorTokens.hoverBorder
  }),
  // Last, so it outranks the hover rule above at the same specificity.
  // MUI already stops the pointer on a disabled control, so this is
  // ordering rather than a live conflict.
  "&.Mui-disabled .NeofloRadio-ring": chunkYUVSZDAL_js.paired(theme, {
    backgroundColor: selectorTokens.disabledFill,
    borderColor: selectorTokens.disabledBorder
  }),
  "&.Mui-disabled .NeofloRadio-dot": chunkYUVSZDAL_js.paired(theme, {
    backgroundColor: selectorTokens.disabledMark
  })
}));
var Radio = React35__namespace.forwardRef(
  ({ label, size = "md", "aria-label": ariaLabel, ...rest }, ref) => {
    const control = /* @__PURE__ */ jsxRuntime.jsx(
      StyledRadio,
      {
        ref,
        neofloSize: size,
        icon: ringGlyph,
        checkedIcon: ringGlyph,
        slotProps: { input: { "aria-label": ariaLabel } },
        ...rest
      }
    );
    if (label === void 0 || label === null) {
      return control;
    }
    return /* @__PURE__ */ jsxRuntime.jsx(SelectorFormControlLabel, { control, label });
  }
);
Radio.displayName = "Radio";
var RadioGroup = React35__namespace.forwardRef(
  (props, ref) => /* @__PURE__ */ jsxRuntime.jsx(material.RadioGroup, { ref, ...props })
);
RadioGroup.displayName = "RadioGroup";
var same = (a, b) => {
  try {
    return JSON.stringify(a) === JSON.stringify(b);
  } catch {
    return a === b;
  }
};
function DecisionError() {
  const labels = useLabels();
  return /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body2", component: "span", sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.error[3] }), children: labels.decisionFailed });
}
function ApprovalBlock({ data }) {
  const labels = useLabels();
  const hitl = useHitl();
  const [clicked, setClicked] = React35.useState(null);
  const decide = async (which) => {
    setClicked(which);
    try {
      await hitl.submit(which === "approve" ? data.approveValue : data.rejectValue);
    } finally {
      setClicked(null);
    }
  };
  const resolvedAs = hitl.isResolved ? same(hitl.decision, data.rejectValue) ? "reject" : "approve" : null;
  const live = hitl.isPending || hitl.isSubmitting;
  const tone = live ? data.tone === "danger" ? "danger" : data.tone === "warning" ? "warning" : "primary" : "default";
  let footer = null;
  if (resolvedAs) {
    footer = /* @__PURE__ */ jsxRuntime.jsx(
      Tag,
      {
        variant: resolvedAs === "approve" ? "success" : "secondary",
        label: resolvedAs === "approve" ? labels.approved : labels.rejected
      }
    );
  } else if (live) {
    footer = /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        Button,
        {
          size: "sm",
          variant: "secondary",
          appearance: "text",
          disabled: !hitl.canSubmit,
          loading: hitl.isSubmitting && clicked === "reject",
          onClick: () => void decide("reject"),
          children: data.rejectLabel ?? labels.reject
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        Button,
        {
          size: "sm",
          variant: data.tone === "danger" ? "error" : "primary",
          disabled: !hitl.canSubmit,
          loading: hitl.isSubmitting && clicked === "approve",
          onClick: () => void decide("approve"),
          children: data.approveLabel ?? labels.approve
        }
      ),
      hitl.status === "failed" ? /* @__PURE__ */ jsxRuntime.jsx(DecisionError, {}) : null
    ] });
  }
  return /* @__PURE__ */ jsxRuntime.jsx(BlockShell, { icon: /* @__PURE__ */ jsxRuntime.jsx(react.WarningIcon, {}), title: data.title, tone, footer, busy: hitl.isSubmitting, children: data.description || data.details.length ? /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { spacing: 1.5, children: [
    data.description ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body1", component: "div", sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b1 }), children: data.description }) : null,
    data.details.length ? /* @__PURE__ */ jsxRuntime.jsx(
      KeyValueList,
      {
        items: data.details.map(([k, v]) => ({
          key: k,
          label: chunkYUVSZDAL_js.humanizeKey(k),
          value: typeof v === "string" ? v : chunkYUVSZDAL_js.formatJsonish(v)
        }))
      }
    ) : null
  ] }) : null });
}
function initialSelection(decision) {
  if (Array.isArray(decision)) return decision.map(String);
  if (typeof decision === "string") return [decision];
  return [];
}
function ChoiceBlock({ data }) {
  const labels = useLabels();
  const hitl = useHitl();
  const [selected, setSelected] = React35.useState(() => initialSelection(hitl.decision));
  const locked = !hitl.canSubmit;
  const tooFew = selected.length < data.min;
  const tooMany = data.max !== void 0 && selected.length > data.max;
  const live = hitl.isPending || hitl.isSubmitting;
  const toggle = (value) => setSelected((prev) => prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]);
  const footer = hitl.isResolved ? /* @__PURE__ */ jsxRuntime.jsx(Tag, { variant: "success", label: labels.submitted }) : live ? /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      Button,
      {
        size: "sm",
        disabled: locked || tooFew || tooMany,
        loading: hitl.isSubmitting,
        onClick: () => void hitl.submit(data.multiple ? selected : selected[0] ?? ""),
        children: data.submitLabel ?? labels.submit
      }
    ),
    tooMany && data.max !== void 0 ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body2", component: "span", sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.error[3] }), children: labels.selectAtMost(data.max) }) : data.multiple && data.min > 1 && tooFew ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body2", component: "span", sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 }), children: labels.selectAtLeast(data.min) }) : null,
    hitl.status === "failed" ? /* @__PURE__ */ jsxRuntime.jsx(DecisionError, {}) : null
  ] }) : null;
  return /* @__PURE__ */ jsxRuntime.jsx(
    BlockShell,
    {
      icon: /* @__PURE__ */ jsxRuntime.jsx(react.ListChecksIcon, {}),
      title: data.title,
      tone: live ? "primary" : "default",
      footer,
      busy: hitl.isSubmitting,
      children: /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { spacing: 1, children: [
        data.description ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body1", component: "div", sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b1 }), children: data.description }) : null,
        data.multiple ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { role: "group", "aria-label": data.title, sx: { display: "flex", flexDirection: "column", gap: 0.25 }, children: data.options.map((o) => /* @__PURE__ */ jsxRuntime.jsx(
          Checkbox,
          {
            label: o.label,
            checked: selected.includes(o.value),
            disabled: locked,
            onChange: () => toggle(o.value)
          },
          o.value
        )) }) : /* @__PURE__ */ jsxRuntime.jsx(RadioGroup, { "aria-label": data.title, value: selected[0] ?? "", onChange: (_, value) => setSelected([value]), children: data.options.map((o) => /* @__PURE__ */ jsxRuntime.jsx(Radio, { value: o.value, label: o.label, disabled: locked }, o.value)) })
      ] })
    }
  );
}

// src/components/Dialog/dialogRegions.ts
var DIALOG_PADDING_BLOCK_PX = 16;
var DIALOG_PADDING_INLINE_PX = chunkYUVSZDAL_js.spacing.component.md;
var DIALOG_TITLE_PADDING_TOP_PX = chunkYUVSZDAL_js.spacing.component.md;
var DIALOG_TITLE_PADDING_BOTTOM_PX = chunkYUVSZDAL_js.spacing.component.xs;
var DIALOG_RADIUS_PX = chunkYUVSZDAL_js.radius.lg;
var DIALOG_BORDER_WIDTH_PX = 1;
var DIALOG_ACTIONS_GAP_PX = chunkYUVSZDAL_js.spacing.component.xxs;
var DIALOG_TITLE_ICON_SIZE_PX = 44;
var DIALOG_TITLE_ICON_GLYPH_PX = 24;
var DIALOG_TITLE_GAP_PX = chunkYUVSZDAL_js.spacing.component.xs;

// src/components/Dialog/Dialog.tsx
var Dialog = styles.styled(material.Dialog)(({ theme }) => ({
  [`& .${material.dialogClasses.paper}`]: {
    ...chunkYUVSZDAL_js.paired(theme, {
      backgroundColor: chunkYUVSZDAL_js.surface.layers.card1,
      borderColor: chunkYUVSZDAL_js.border.layers.card1
    }),
    borderWidth: DIALOG_BORDER_WIDTH_PX,
    borderStyle: "solid",
    borderRadius: DIALOG_RADIUS_PX,
    boxShadow: "none",
    backgroundImage: "none"
  },
  // MUI squares the corners when `fullScreen` is set, from a rule on the
  // paper's own class — one specificity rung below the descendant selector
  // above, which would otherwise put the 16px radius back on a panel that
  // has no outside edge to round. Restated at matching specificity and
  // declared after it so `fullScreen` still wins.
  [`& .${material.dialogClasses.paperFullScreen}`]: {
    borderRadius: 0
  }
}));
Dialog.displayName = "Dialog";
var titleType = chunkYUVSZDAL_js.typography.headings.h5;
var subtitleType = chunkYUVSZDAL_js.typography.body.b1;
var TitleRoot = styles.styled(material.DialogTitle)({
  display: "flex",
  alignItems: "flex-start",
  justifyContent: "space-between",
  gap: DIALOG_PADDING_INLINE_PX,
  paddingTop: DIALOG_TITLE_PADDING_TOP_PX,
  paddingBottom: DIALOG_TITLE_PADDING_BOTTOM_PX,
  paddingLeft: DIALOG_PADDING_INLINE_PX,
  paddingRight: DIALOG_PADDING_INLINE_PX
  // Restated rather than inferred. `styled()` collapses MUI's
  // `OverridableComponent` generic down to its default root and drops
  // `component` altogether, so without this the `component="div"` below
  // fails to compile while still rendering a div at runtime — the same
  // cast `Card` and the picker panels use.
});
var LeadingBlock = styles.styled("div")({
  display: "flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: DIALOG_TITLE_GAP_PX,
  minWidth: 0
});
var IconBadge = styles.styled("div")(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  flexShrink: 0,
  width: DIALOG_TITLE_ICON_SIZE_PX,
  height: DIALOG_TITLE_ICON_SIZE_PX,
  borderRadius: chunkYUVSZDAL_js.radius.sm,
  ...chunkYUVSZDAL_js.paired(theme, {
    backgroundColor: chunkYUVSZDAL_js.surface.primary.default,
    color: chunkYUVSZDAL_js.text.default["heading on-color"]
  }),
  // The consumer passes their own glyph, so its size is pinned here
  // rather than trusted to arrive at 24 — Phosphor's own default is 24,
  // but an icon from anywhere else would not be.
  "& > svg": {
    width: DIALOG_TITLE_ICON_GLYPH_PX,
    height: DIALOG_TITLE_ICON_GLYPH_PX
  }
}));
var closeFill = {
  rest: chunkYUVSZDAL_js.surface.layers.card2,
  hover: chunkYUVSZDAL_js.modePair(chunkYUVSZDAL_js.surface.default.defaultHover, chunkYUVSZDAL_js.surface.layers.card3),
  pressed: chunkYUVSZDAL_js.modePair(chunkYUVSZDAL_js.surface.default.defaultPressed, chunkYUVSZDAL_js.surface.layers.card3)
};
var CloseButton = styles.styled(IconButton)(({ theme }) => ({
  "&&": {
    ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: closeFill.rest }),
    "&:hover": chunkYUVSZDAL_js.paired(theme, { backgroundColor: closeFill.hover }),
    "&:active": chunkYUVSZDAL_js.paired(theme, { backgroundColor: closeFill.pressed }),
    "&.Mui-focusVisible": chunkYUVSZDAL_js.pairedFocusRing(
      theme,
      { backgroundColor: closeFill.hover },
      chunkYUVSZDAL_js.border.default.defaultPressed
    )
  }
}));
var TextBlock2 = styles.styled("div")({
  display: "flex",
  flexDirection: "column",
  minWidth: 0
});
var TitleLine = styles.styled("h2")(({ theme }) => ({
  margin: 0,
  fontSize: titleType.size,
  fontWeight: chunkYUVSZDAL_js.fontWeights.medium,
  lineHeight: `${titleType.leading}px`,
  letterSpacing: `${titleType.letterSpacing}em`,
  ...chunkYUVSZDAL_js.paired(theme, { color: chunkYUVSZDAL_js.text.default.heading })
}));
var SubtitleLine = styles.styled("p")(({ theme }) => ({
  margin: 0,
  fontSize: subtitleType.size,
  fontWeight: chunkYUVSZDAL_js.fontWeights.regular,
  lineHeight: `${subtitleType.leading}px`,
  letterSpacing: `${subtitleType.letterSpacing}em`,
  ...chunkYUVSZDAL_js.paired(theme, { color: chunkYUVSZDAL_js.text.default.b1 })
}));
var DialogTitle = React35__namespace.forwardRef(
  function DialogTitle2({ children, subtitle, icon: icon2, onClose, slotProps, ...rest }, ref) {
    return /* @__PURE__ */ jsxRuntime.jsxs(TitleRoot, { ref, component: "div", ...rest, children: [
      /* @__PURE__ */ jsxRuntime.jsxs(LeadingBlock, { children: [
        icon2 ? /* @__PURE__ */ jsxRuntime.jsx(IconBadge, { children: icon2 }) : null,
        /* @__PURE__ */ jsxRuntime.jsxs(TextBlock2, { children: [
          /* @__PURE__ */ jsxRuntime.jsx(TitleLine, { children }),
          subtitle ? /* @__PURE__ */ jsxRuntime.jsx(SubtitleLine, { children: subtitle }) : null
        ] })
      ] }),
      onClose ? /* @__PURE__ */ jsxRuntime.jsx(
        CloseButton,
        {
          variant: "secondary",
          appearance: "contained",
          size: "sm",
          "aria-label": "Close",
          ...slotProps?.closeButton,
          onClick: onClose,
          children: /* @__PURE__ */ jsxRuntime.jsx(react.XIcon, {})
        }
      ) : null
    ] });
  }
);
DialogTitle.displayName = "DialogTitle";
var DialogContent = styles.styled(material.DialogContent)(({ theme }) => ({
  paddingTop: DIALOG_PADDING_BLOCK_PX,
  paddingBottom: DIALOG_PADDING_BLOCK_PX,
  paddingLeft: DIALOG_PADDING_INLINE_PX,
  paddingRight: DIALOG_PADDING_INLINE_PX,
  // The doubled `&&` is deliberate. MUI's own rule for this selector is
  // written at the same specificity, and which of two equal rules wins
  // comes down to the order Emotion inserts them — which for a wrapper
  // around an already-styled component is not the order they are written
  // in. Doubling the class settles it without depending on insertion
  // order. Same fix the picker field uses on its focused outline.
  [`.${material.dialogTitleClasses.root} + &&`]: {
    paddingTop: DIALOG_PADDING_BLOCK_PX
  },
  [`&&.${material.dialogContentClasses.dividers}`]: {
    borderTopWidth: DIALOG_BORDER_WIDTH_PX,
    borderBottomWidth: DIALOG_BORDER_WIDTH_PX,
    borderTopStyle: "solid",
    borderBottomStyle: "solid",
    ...chunkYUVSZDAL_js.paired(theme, {
      borderTopColor: chunkYUVSZDAL_js.border.layers.card1,
      borderBottomColor: chunkYUVSZDAL_js.border.layers.card1
    })
  }
}));
DialogContent.displayName = "DialogContent";
var bodyType = chunkYUVSZDAL_js.typography.body.b1;
var DialogContentText = styles.styled(material.DialogContentText)(({ theme }) => ({
  "&&": {
    fontSize: bodyType.size,
    fontWeight: chunkYUVSZDAL_js.fontWeights.regular,
    lineHeight: `${bodyType.leading}px`,
    letterSpacing: `${bodyType.letterSpacing}em`,
    ...chunkYUVSZDAL_js.paired(theme, { color: chunkYUVSZDAL_js.text.default.b1 })
  }
}));
DialogContentText.displayName = "DialogContentText";
var DialogActions = styles.styled(material.DialogActions)(({ theme }) => ({
  // Whether a footer that carries a description in two of its three cells
  // is asking for more than a bare row is open — see DESIGNER_QUESTIONS.md
  // #44. Kept as a `//` note rather than in the JSDoc above, which ships
  // in `dist/index.d.ts`.
  paddingTop: DIALOG_PADDING_BLOCK_PX,
  paddingBottom: DIALOG_PADDING_BLOCK_PX,
  paddingLeft: DIALOG_PADDING_INLINE_PX,
  paddingRight: DIALOG_PADDING_INLINE_PX,
  borderTopWidth: DIALOG_BORDER_WIDTH_PX,
  borderTopStyle: "solid",
  ...chunkYUVSZDAL_js.paired(theme, { borderTopColor: chunkYUVSZDAL_js.border.layers.card1 }),
  // MUI writes its 8px gap as a margin on every child after the first,
  // scoped to the `spacing` class it drops when `disableSpacing` is set.
  // Restated at the same shape one class heavier, so 4px wins on
  // specificity rather than on Emotion's insertion order — and so
  // `disableSpacing` keeps working.
  [`&.${material.dialogActionsClasses.spacing} > :not(style) ~ :not(style)`]: {
    marginLeft: DIALOG_ACTIONS_GAP_PX
  }
}));
DialogActions.displayName = "DialogActions";
var StyledSkeleton = styles.styled(material.Skeleton)({
  "@media (prefers-reduced-motion: reduce)": {
    // Matches MUI's own reduced-motion styles for this component: the
    // pulse stops, and the wave's sweeping overlay is both stopped and
    // removed. Both selectors carry the variant class, so they outrank
    // MUI's animation rules, which land on the bare root class.
    [`&.${material.skeletonClasses.pulse}`]: {
      animation: "none"
    },
    [`&.${material.skeletonClasses.wave}`]: {
      "&::after": {
        animation: "none",
        display: "none"
      }
    }
  }
});
StyledSkeleton.displayName = "Skeleton";
var Skeleton = StyledSkeleton;
var StepBase = React35__namespace.forwardRef(function Step(props, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(material.Step, { ref, ...props });
});
StepBase.displayName = "Step";
var Step2 = StepBase;

// src/components/Stepper/stepperTokens.ts
var INDICATOR_COLUMN_PX = 12;
var DOT_SIZE_PX = 8;
var PIN_SIZE_PX = INDICATOR_COLUMN_PX;
var LINE_WIDTH_PX = 2;
var STEP_GAP_PX = 16;
var LINE_INSET_PX = (INDICATOR_COLUMN_PX - LINE_WIDTH_PX) / 2;
var CONTENT_INSET_PX = INDICATOR_COLUMN_PX + STEP_GAP_PX;
var CONTENT_PADDING_LEFT_PX = CONTENT_INSET_PX - LINE_INSET_PX - LINE_WIDTH_PX;
var DOT_RADIUS = chunkYUVSZDAL_js.radius.full;
var labelType2 = {
  fontFamily: chunkYUVSZDAL_js.fontFamilies.product.sans,
  fontWeight: chunkYUVSZDAL_js.fontWeights.medium,
  fontSize: chunkYUVSZDAL_js.typography.body.b1.size,
  lineHeight: `${chunkYUVSZDAL_js.typography.body.b1.leading}px`,
  letterSpacing: `${chunkYUVSZDAL_js.typography.body.b1.letterSpacing}em`
};
var descriptionType = {
  fontFamily: chunkYUVSZDAL_js.fontFamilies.product.sans,
  fontWeight: chunkYUVSZDAL_js.fontWeights.regular,
  fontSize: chunkYUVSZDAL_js.typography.body.b2.size,
  lineHeight: `${chunkYUVSZDAL_js.typography.body.b2.leading}px`,
  letterSpacing: `${chunkYUVSZDAL_js.typography.body.b2.letterSpacing}em`
};
var dot = {
  done: chunkYUVSZDAL_js.surface.primary.default,
  pending: chunkYUVSZDAL_js.surface.disabled.default
};
var pin = {
  done: chunkYUVSZDAL_js.icon.primary[4],
  pending: chunkYUVSZDAL_js.icon.default["caption on-color"]
};
var line = {
  done: chunkYUVSZDAL_js.border.primary.focus,
  pending: chunkYUVSZDAL_js.border.layers.card1
};
var ink = {
  label: chunkYUVSZDAL_js.text.default.b1,
  description: chunkYUVSZDAL_js.text.default.b3,
  /** The collapse row's label and its caret, both `#343eb3`. */
  collapse: chunkYUVSZDAL_js.text.primary[2],
  collapseGlyph: chunkYUVSZDAL_js.icon.primary[2]
};
chunkYUVSZDAL_js.surface.primary.default;
var errorState = {
  dot: chunkYUVSZDAL_js.surface.error.default,
  label: chunkYUVSZDAL_js.text.error[2]
};
var StyledStepConnector = styles.styled(material.StepConnector)(({ theme }) => ({
  [`&.${material.stepConnectorClasses.vertical}`]: {
    marginLeft: LINE_INSET_PX,
    padding: 0
  },
  [`& .${material.stepConnectorClasses.line}`]: {
    ...chunkYUVSZDAL_js.paired(theme, { borderColor: line.pending })
  },
  [`&.${material.stepConnectorClasses.vertical} .${material.stepConnectorClasses.line}`]: {
    borderLeftWidth: LINE_WIDTH_PX,
    minHeight: STEP_GAP_PX
  },
  [`&.${material.stepConnectorClasses.horizontal} .${material.stepConnectorClasses.line}`]: {
    borderTopWidth: LINE_WIDTH_PX
  },
  [`&.${material.stepConnectorClasses.active} .${material.stepConnectorClasses.line}`]: chunkYUVSZDAL_js.paired(
    theme,
    { borderColor: line.done }
  ),
  [`&.${material.stepConnectorClasses.completed} .${material.stepConnectorClasses.line}`]: chunkYUVSZDAL_js.paired(
    theme,
    { borderColor: line.done }
  )
}));
var StepConnector = React35__namespace.forwardRef(
  (props, ref) => /* @__PURE__ */ jsxRuntime.jsx(StyledStepConnector, { ref, ...props })
);
StepConnector.displayName = "StepConnector";
var StyledStepContent = styles.styled(material.StepContent, {
  shouldForwardProp: (prop) => prop !== "neofloDone"
})(({ theme, neofloDone }) => ({
  /*
   * The line beside the content, and the content's own inset. The border
   * starts at 5px so it continues the connector's rule exactly, spends
   * 2px on itself, and the 21px of padding lands the text on the same
   * 28px as the header above it.
   */
  marginLeft: LINE_INSET_PX,
  paddingLeft: CONTENT_PADDING_LEFT_PX,
  paddingRight: 0,
  borderLeftStyle: "solid",
  borderLeftWidth: LINE_WIDTH_PX,
  ...descriptionType,
  ...chunkYUVSZDAL_js.paired(theme, {
    borderLeftColor: neofloDone ? line.done : line.pending,
    color: ink.description
  }),
  /*
   * No line under the last step — the pin's taper is the end of it.
   *
   * MUI already does this, via a `last` variant that sets
   * `borderLeft: none`. Restated because that variant lives inside MUI's
   * own class while the 2px longhand above lives in this wrapper's, which
   * is injected afterwards and would otherwise put the border back.
   */
  [`&.${material.stepContentClasses.last}`]: {
    borderLeftWidth: 0
  }
}));
var StepContent = React35__namespace.forwardRef(
  (props, ref) => {
    const stepContext = material.useStepContext();
    const neofloDone = "active" in stepContext ? stepContext.active || stepContext.completed : false;
    return /* @__PURE__ */ jsxRuntime.jsx(StyledStepContent, { ref, neofloDone, ...props });
  }
);
StepContent.displayName = "StepContent";
var PIN_PATH = "M10 4C10 8.20914 6.20914 12 6 12C5.79086 12 2 8.20914 2 4C2 1.79086 3.79086 0 6 0C8.20914 0 10 1.79086 10 4Z";
function markerColor({ neofloDone, neofloError }, tokens) {
  if (neofloError) return errorState.dot;
  return neofloDone ? tokens.done : tokens.pending;
}
var forwardState = (prop) => prop !== "neofloDone" && prop !== "neofloError";
var Dot = styles.styled("span", { shouldForwardProp: forwardState })(
  ({ theme, ...state }) => ({
    display: "block",
    flexShrink: 0,
    width: DOT_SIZE_PX,
    height: DOT_SIZE_PX,
    borderRadius: DOT_RADIUS,
    ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: markerColor(state, dot) })
  })
);
var Pin = styles.styled("svg", { shouldForwardProp: forwardState })(
  ({ theme, ...state }) => ({
    display: "block",
    flexShrink: 0,
    width: PIN_SIZE_PX,
    height: PIN_SIZE_PX,
    ...chunkYUVSZDAL_js.paired(theme, { color: markerColor(state, pin) })
  })
);
function StepIndicator({
  active = false,
  completed = false,
  error = false,
  icon: icon2,
  className
}) {
  const stepContext = material.useStepContext();
  const isLast = "last" in stepContext ? stepContext.last : false;
  if (React35__namespace.isValidElement(icon2)) {
    return /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children: icon2 });
  }
  const state = { neofloDone: active || completed, neofloError: error };
  return isLast ? /* @__PURE__ */ jsxRuntime.jsx(Pin, { className, viewBox: `0 0 ${PIN_SIZE_PX} ${PIN_SIZE_PX}`, ...state, children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: PIN_PATH, fill: "currentColor" }) }) : /* @__PURE__ */ jsxRuntime.jsx(Dot, { className, ...state });
}
StepIndicator.displayName = "StepIndicator";
var StyledStepLabel = styles.styled(material.StepLabel)(({ theme }) => ({
  // Figma's row is the height of its label. MUI pads it 8px top and
  // bottom in vertical orientation, which would add 16px to every step.
  [`&.${material.stepLabelClasses.vertical}`]: {
    padding: 0
  },
  /*
   * The indicator column plus the gap, as one box: 28px wide with 16px of
   * it padding, which leaves a 12px content area for the dot to centre
   * in. Stated as the total rather than as `width: 12` because
   * `box-sizing: border-box` would otherwise subtract the padding from
   * the 12 and squeeze the dot.
   */
  [`& .${material.stepLabelClasses.iconContainer}`]: {
    width: CONTENT_INSET_PX,
    paddingRight: STEP_GAP_PX,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0
  },
  /*
   * Anything in the label container that is not the header — which means
   * `optional` — is a description, so it takes the description's type and
   * ink and the header overrides both. Saves the caller wrapping the
   * caption in a `Typography` to get the design's small text.
   */
  [`& .${material.stepLabelClasses.labelContainer}`]: {
    ...descriptionType,
    ...chunkYUVSZDAL_js.paired(theme, { color: ink.description }),
    [`& .${material.stepLabelClasses.label}`]: {
      ...labelType2,
      ...chunkYUVSZDAL_js.paired(theme, { color: ink.label }),
      // Pinned against MUI's three state overrides, all of which move the
      // header this design keeps still.
      [`&.${material.stepLabelClasses.active}, &.${material.stepLabelClasses.completed}, &.${material.stepLabelClasses.disabled}`]: {
        ...labelType2,
        ...chunkYUVSZDAL_js.paired(theme, { color: ink.label })
      },
      // `error` is the one state that does move it — see `errorState`.
      [`&.${material.stepLabelClasses.error}`]: chunkYUVSZDAL_js.paired(theme, {
        color: errorState.label
      })
    }
  }
}));
var StepLabelBase = React35__namespace.forwardRef(
  ({ slots, ...rest }, ref) => /* @__PURE__ */ jsxRuntime.jsx(
    StyledStepLabel,
    {
      ref,
      ...rest,
      slots: { stepIcon: StepIndicator, ...slots }
    }
  )
);
StepLabelBase.displayName = "StepLabel";
var StepLabel = StepLabelBase;
var StepperBase = React35__namespace.forwardRef(function Stepper({
  orientation = "vertical",
  connector = /* @__PURE__ */ jsxRuntime.jsx(StepConnector, {}),
  ...rest
}, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    material.Stepper,
    {
      ref,
      orientation,
      connector,
      ...rest
    }
  );
});
StepperBase.displayName = "Stepper";
var Stepper2 = StepperBase;
var PREVIEW_LINES = 6;
var FORMAT_LABEL = { markdown: "Markdown", text: "Text", json: "JSON", csv: "CSV", code: "Code" };
function download(data) {
  if (typeof document === "undefined") return;
  const href = safeUrl(data.url);
  const a = document.createElement("a");
  if (href) {
    a.href = href;
  } else if (data.content !== void 0) {
    a.href = URL.createObjectURL(new Blob([data.content], { type: data.mimeType ?? "text/plain" }));
  } else return;
  a.download = data.title;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  if (!href) setTimeout(() => URL.revokeObjectURL(a.href), 1e3);
}
function ArtifactBlock({ data, actions, status }) {
  const labels = useLabels();
  const [open, setOpen] = React35.useState(false);
  const content = data.content ?? "";
  const lines = content.split("\n");
  const truncated = lines.length > PREVIEW_LINES;
  const canDownload = Boolean(safeUrl(data.url) || data.content !== void 0);
  const openFull = () => {
    setOpen(true);
    actions.emit("open_artifact", data);
  };
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      BlockShell,
      {
        icon: /* @__PURE__ */ jsxRuntime.jsx(react.FileTextIcon, {}),
        title: data.title,
        busy: status === "streaming",
        actions: /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
          /* @__PURE__ */ jsxRuntime.jsx(Tag, { variant: "secondary", label: FORMAT_LABEL[data.format] ?? data.format }),
          content ? /* @__PURE__ */ jsxRuntime.jsx(Tooltip, { title: labels.openFull, children: /* @__PURE__ */ jsxRuntime.jsx(IconButton, { size: "sm", variant: "secondary", appearance: "text", "aria-label": labels.openFull, onClick: openFull, children: /* @__PURE__ */ jsxRuntime.jsx(react.ArrowsOutSimpleIcon, {}) }) }) : null,
          canDownload ? /* @__PURE__ */ jsxRuntime.jsx(Tooltip, { title: labels.download, children: /* @__PURE__ */ jsxRuntime.jsx(
            IconButton,
            {
              size: "sm",
              variant: "secondary",
              appearance: "text",
              "aria-label": labels.download,
              onClick: () => download(data),
              children: /* @__PURE__ */ jsxRuntime.jsx(react.DownloadSimpleIcon, {})
            }
          ) }) : null
        ] }),
        children: content ? /* @__PURE__ */ jsxRuntime.jsx(
          chunkYUVSZDAL_js.Box,
          {
            component: "pre",
            sx: (t) => ({
              m: 0,
              fontFamily: chunkYUVSZDAL_js.monoFont,
              fontSize: t.typography.body2.fontSize,
              lineHeight: "22px",
              whiteSpace: "pre-wrap",
              overflowWrap: "anywhere",
              ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b2 }),
              ...truncated ? {
                maskImage: "linear-gradient(to bottom, black 60%, transparent)",
                WebkitMaskImage: "linear-gradient(to bottom, black 60%, transparent)"
              } : {}
            }),
            children: lines.slice(0, PREVIEW_LINES).join("\n")
          }
        ) : null
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsxs(Dialog, { open, onClose: () => setOpen(false), fullWidth: true, maxWidth: "md", scroll: "paper", children: [
      /* @__PURE__ */ jsxRuntime.jsx(DialogTitle, { onClose: () => setOpen(false), slotProps: { closeButton: { "aria-label": labels.close } }, children: data.title }),
      /* @__PURE__ */ jsxRuntime.jsx(DialogContent, { dividers: true, children: data.format === "markdown" ? /* @__PURE__ */ jsxRuntime.jsx(Markdown, { size: "sm", children: content }) : /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "pre", sx: { m: 0, fontFamily: chunkYUVSZDAL_js.monoFont, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }, children: content }) })
    ] })
  ] });
}
function ImageBlock({ data, actions }) {
  const labels = useLabels();
  const src = safeUrl(data.src, { allowDataImage: true });
  const [state, setState] = React35.useState(src ? "loading" : "error");
  const [open, setOpen] = React35.useState(false);
  return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { component: "figure", sx: { m: 0, maxWidth: 480 }, children: [
    /* @__PURE__ */ jsxRuntime.jsxs(
      chunkYUVSZDAL_js.Box,
      {
        component: "button",
        type: "button",
        disabled: state !== "ready",
        "aria-label": data.alt || data.caption || labels.openFull,
        onClick: () => {
          setOpen(true);
          actions.emit("open_image", data);
        },
        sx: (t) => ({
          display: "block",
          width: "100%",
          p: 0,
          border: "1px solid",
          borderRadius: 1.5,
          overflow: "hidden",
          cursor: state === "ready" ? "zoom-in" : "default",
          position: "relative",
          minHeight: state === "ready" ? void 0 : 168,
          ...chunkYUVSZDAL_js.mode(t, { backgroundColor: chunkYUVSZDAL_js.surface.layers.card2, borderColor: chunkYUVSZDAL_js.border.layers.card1 })
        }),
        children: [
          src && state !== "error" ? /* @__PURE__ */ jsxRuntime.jsx(
            chunkYUVSZDAL_js.Box,
            {
              component: "img",
              src,
              alt: data.alt,
              loading: "lazy",
              onLoad: () => setState("ready"),
              onError: () => setState("error"),
              sx: { display: "block", width: "100%", maxHeight: 360, objectFit: "contain", opacity: state === "ready" ? 1 : 0 }
            }
          ) : null,
          state === "loading" ? /* @__PURE__ */ jsxRuntime.jsx(Skeleton, { variant: "rectangular", sx: { position: "absolute", inset: 0, height: "100%" } }) : null,
          state === "error" ? /* @__PURE__ */ jsxRuntime.jsxs(
            chunkYUVSZDAL_js.Stack,
            {
              spacing: 1,
              sx: (t) => ({
                position: "absolute",
                inset: 0,
                alignItems: "center",
                justifyContent: "center",
                ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.icon.default.b3 })
              }),
              children: [
                /* @__PURE__ */ jsxRuntime.jsx(react.ImageBrokenIcon, { size: 28 }),
                /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body2", children: labels.imageFailed })
              ]
            }
          ) : null
        ]
      }
    ),
    data.caption ? /* @__PURE__ */ jsxRuntime.jsx(
      chunkYUVSZDAL_js.Typography,
      {
        variant: "body2",
        component: "figcaption",
        sx: (t) => ({ mt: 1, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 }) }),
        children: data.caption
      }
    ) : null,
    /* @__PURE__ */ jsxRuntime.jsxs(Dialog, { open, onClose: () => setOpen(false), maxWidth: "lg", children: [
      /* @__PURE__ */ jsxRuntime.jsx(DialogTitle, { onClose: () => setOpen(false), slotProps: { closeButton: { "aria-label": labels.close } }, children: data.caption ?? data.alt ?? "" }),
      /* @__PURE__ */ jsxRuntime.jsx(DialogContent, { children: src ? /* @__PURE__ */ jsxRuntime.jsx(
        chunkYUVSZDAL_js.Box,
        {
          component: "img",
          src,
          alt: data.alt,
          sx: { display: "block", maxWidth: "100%", maxHeight: "75vh", mx: "auto" }
        }
      ) : null })
    ] })
  ] });
}
function StepStatusIcon({ step }) {
  if (step.status === "running") return /* @__PURE__ */ jsxRuntime.jsx(CircularProgress, { size: 12 });
  const glyph2 = step.status === "done" ? /* @__PURE__ */ jsxRuntime.jsx(react.CheckIcon, { size: 14 }) : step.status === "failed" ? /* @__PURE__ */ jsxRuntime.jsx(react.XIcon, { size: 14 }) : step.status === "skipped" ? /* @__PURE__ */ jsxRuntime.jsx(react.MinusIcon, { size: 14 }) : null;
  if (!glyph2) return null;
  const color = step.status === "failed" ? chunkYUVSZDAL_js.icon.error[3] : chunkYUVSZDAL_js.icon.default.b3;
  return /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", "aria-hidden": true, sx: (t) => ({ display: "inline-flex", ...chunkYUVSZDAL_js.mode(t, { color }) }), children: glyph2 });
}
function PlanBlock({ data }) {
  const labels = useLabels();
  const [openIds, setOpenIds] = React35.useState(
    () => new Set(data.steps.filter((s) => (s.status === "running" || s.status === "failed") && s.detail).map((s) => s.id))
  );
  const toggle = (id) => setOpenIds((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  });
  return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { "aria-label": data.title ?? labels.planRunning, children: [
    data.title ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body1", weight: "medium", component: "div", sx: { mb: 1 }, children: data.title }) : null,
    /* @__PURE__ */ jsxRuntime.jsx(Stepper2, { activeStep: -1, children: data.steps.map((step) => {
      const hasDetail = Boolean(step.detail && (typeof step.detail === "string" || step.detail.length));
      const expanded = hasDetail && openIds.has(step.id);
      const label = step.status === "running" ? /* @__PURE__ */ jsxRuntime.jsx(Shimmer, { children: step.title }) : /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", children: step.title });
      return /* @__PURE__ */ jsxRuntime.jsxs(Step2, { completed: step.status === "done", active: step.status === "running", expanded, children: [
        /* @__PURE__ */ jsxRuntime.jsx(StepLabel, { error: step.status === "failed", children: /* @__PURE__ */ jsxRuntime.jsxs(
          chunkYUVSZDAL_js.Box,
          {
            component: hasDetail ? "button" : "span",
            type: hasDetail ? "button" : void 0,
            "aria-expanded": hasDetail ? expanded : void 0,
            onClick: hasDetail ? () => toggle(step.id) : void 0,
            sx: {
              display: "flex",
              alignItems: "center",
              gap: 1,
              width: "100%",
              p: 0,
              border: 0,
              background: "none",
              font: "inherit",
              color: "inherit",
              textAlign: "left",
              cursor: hasDetail ? "pointer" : "default"
            },
            children: [
              /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", sx: { flex: 1, minWidth: 0 }, children: label }),
              /* @__PURE__ */ jsxRuntime.jsx(StepStatusIcon, { step })
            ]
          }
        ) }),
        hasDetail ? /* @__PURE__ */ jsxRuntime.jsx(StepContent, { children: /* @__PURE__ */ jsxRuntime.jsx(
          chunkYUVSZDAL_js.Box,
          {
            sx: (t) => ({
              p: 1.5,
              borderRadius: 1,
              border: "1px solid",
              ...chunkYUVSZDAL_js.mode(t, { backgroundColor: chunkYUVSZDAL_js.surface.layers.card2, borderColor: chunkYUVSZDAL_js.border.layers.card2 })
            }),
            children: typeof step.detail === "string" ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body2", children: step.detail }) : /* @__PURE__ */ jsxRuntime.jsx(
              KeyValueList,
              {
                items: (step.detail ?? []).map(([k, v]) => ({
                  key: k,
                  label: chunkYUVSZDAL_js.humanizeKey(k),
                  value: typeof v === "string" ? v : chunkYUVSZDAL_js.formatJsonish(v)
                }))
              }
            )
          }
        ) }) : null
      ] }, step.id);
    }) })
  ] });
}
var MAX_RENDERED_ROWS = 500;
function compare(a, b) {
  if (typeof a === "number" && typeof b === "number") return a - b;
  const na = Number(a);
  const nb = Number(b);
  if (a !== "" && b !== "" && Number.isFinite(na) && Number.isFinite(nb)) return na - nb;
  return String(a ?? "").localeCompare(String(b ?? ""), void 0, { numeric: true, sensitivity: "base" });
}
function DataTable({
  columns,
  rows,
  maxHeight = 360
}) {
  const [sort, setSort] = React35.useState(null);
  const sorted = React35.useMemo(() => {
    const limited = rows.slice(0, MAX_RENDERED_ROWS);
    if (!sort) return limited;
    const out = [...limited].sort((x, y) => compare(x[sort.key], y[sort.key]));
    return sort.dir === "desc" ? out.reverse() : out;
  }, [rows, sort]);
  const onSort = (key) => setSort((s) => s?.key !== key ? { key, dir: "asc" } : s.dir === "asc" ? { key, dir: "desc" } : null);
  return /* @__PURE__ */ jsxRuntime.jsx(TableContainer, { sx: { maxHeight }, children: /* @__PURE__ */ jsxRuntime.jsxs(Table, { size: "sm", stickyHeader: true, children: [
    /* @__PURE__ */ jsxRuntime.jsx(TableHead, { children: /* @__PURE__ */ jsxRuntime.jsx(TableRow, { children: columns.map((c) => /* @__PURE__ */ jsxRuntime.jsx(TableCell, { align: c.align, sortDirection: sort?.key === c.key ? sort.dir : false, children: /* @__PURE__ */ jsxRuntime.jsx(
      TableSortLabel,
      {
        active: sort?.key === c.key,
        direction: sort?.key === c.key ? sort.dir : "asc",
        onClick: () => onSort(c.key),
        children: c.label
      }
    ) }, c.key)) }) }),
    /* @__PURE__ */ jsxRuntime.jsx(TableBody, { children: sorted.map((row, i) => /* @__PURE__ */ jsxRuntime.jsx(TableRow, { children: columns.map((c) => {
      const value = chunkYUVSZDAL_js.formatValue(row[c.key], { format: c.format, currency: c.currency });
      const numeric = c.format === "currency" || c.format === "number" || c.format === "percent";
      return /* @__PURE__ */ jsxRuntime.jsx(TableCell, { align: c.align, children: numeric ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", sx: tableAmountType, children: value }) : value }, c.key);
    }) }, i)) })
  ] }) });
}
function TableBlock({ data }) {
  const labels = useLabels();
  return /* @__PURE__ */ jsxRuntime.jsx(BlockShell, { icon: /* @__PURE__ */ jsxRuntime.jsx(react.TableIcon, {}), title: data.title ?? "", meta: labels.rows(data.totalRows), flushBody: true, children: data.columns.length ? /* @__PURE__ */ jsxRuntime.jsx(DataTable, { columns: data.columns, rows: data.rows }) : null });
}
function tableToText(data) {
  const head = data.columns.map((c) => c.label).join("	");
  const body = data.rows.map(
    (r) => data.columns.map((c) => chunkYUVSZDAL_js.formatValue(r[c.key], { format: c.format, currency: c.currency })).join("	")
  );
  return [data.title, head, ...body].filter(Boolean).join("\n");
}

// src/chat/ui/blocks/index.ts
var choiceTypes = chunkYUVSZDAL_js.BLOCK_TYPES.choice;
var approvalTypes = chunkYUVSZDAL_js.BLOCK_TYPES.approval;
var textBlock = chunkYUVSZDAL_js.defineBlock({
  name: "text",
  type: chunkYUVSZDAL_js.BLOCK_TYPES.text,
  category: "content",
  parse: chunkYUVSZDAL_js.parseText,
  render: TextBlock,
  toText: (d) => d.text
});
var thinkingBlock = chunkYUVSZDAL_js.defineBlock({
  name: "thinking",
  type: chunkYUVSZDAL_js.BLOCK_TYPES.thinking,
  category: ["reasoning", "thinking"],
  parse: chunkYUVSZDAL_js.parseThinking,
  render: ThinkingBlock,
  toText: () => ""
});
var toolCallBlock = chunkYUVSZDAL_js.defineBlock({
  name: "tool_call",
  type: chunkYUVSZDAL_js.BLOCK_TYPES.toolCall,
  category: "tool",
  parse: chunkYUVSZDAL_js.parseToolCall,
  render: ToolBlock,
  toText: () => ""
});
var tableBlock = chunkYUVSZDAL_js.defineBlock({
  name: "table",
  type: chunkYUVSZDAL_js.BLOCK_TYPES.table,
  parse: chunkYUVSZDAL_js.parseTable,
  render: TableBlock,
  toText: tableToText
});
var sourcesBlock = chunkYUVSZDAL_js.defineBlock({
  name: "sources",
  type: chunkYUVSZDAL_js.BLOCK_TYPES.sources,
  category: ["citation", "sources"],
  parse: chunkYUVSZDAL_js.parseSources,
  render: SourcesBlock,
  toText: () => ""
});
var approvalBlock = chunkYUVSZDAL_js.defineBlock({
  name: "approval",
  type: chunkYUVSZDAL_js.BLOCK_TYPES.approval,
  // Any other HITL block without options reads best as an approval.
  category: "hitl",
  parse: chunkYUVSZDAL_js.parseApproval,
  render: ApprovalBlock,
  toText: (d) => [d.title, d.description].filter(Boolean).join("\n")
});
var choiceBlock = chunkYUVSZDAL_js.defineBlock({
  name: "choice",
  type: chunkYUVSZDAL_js.BLOCK_TYPES.choice,
  // An unknown HITL type that carries options is a choice, not an approval.
  match: (b) => b.category === "hitl" && Array.isArray(b.options) && !approvalTypes.includes(b.type) && !choiceTypes.includes(b.type),
  parse: chunkYUVSZDAL_js.parseChoice,
  render: ChoiceBlock,
  toText: (d) => d.title
});
var errorBlock = chunkYUVSZDAL_js.defineBlock({
  name: "error",
  type: chunkYUVSZDAL_js.BLOCK_TYPES.error,
  category: "error",
  parse: chunkYUVSZDAL_js.parseError,
  render: ErrorBlock,
  toText: (d) => [d.title, d.message].filter(Boolean).join(": ")
});
var artifactBlock = chunkYUVSZDAL_js.defineBlock({
  name: "artifact",
  type: chunkYUVSZDAL_js.BLOCK_TYPES.artifact,
  parse: chunkYUVSZDAL_js.parseArtifact,
  render: ArtifactBlock,
  toText: (d) => d.content ?? d.title
});
var imageBlock = chunkYUVSZDAL_js.defineBlock({
  name: "image",
  type: chunkYUVSZDAL_js.BLOCK_TYPES.image,
  parse: chunkYUVSZDAL_js.parseImage,
  render: ImageBlock,
  toText: (d) => d.caption ?? d.alt
});
var planBlock = chunkYUVSZDAL_js.defineBlock({
  name: "plan",
  type: chunkYUVSZDAL_js.BLOCK_TYPES.plan,
  category: "plan",
  parse: chunkYUVSZDAL_js.parsePlan,
  applyDelta: chunkYUVSZDAL_js.applyPlanDelta,
  render: PlanBlock,
  toText: () => ""
});
var unknownBlock = chunkYUVSZDAL_js.defineBlock({
  name: "unknown",
  match: () => false,
  render: UnknownBlock,
  toText: (_d, block) => chunkYUVSZDAL_js.parseFallback(block.data).text ?? ""
});
var defaultBlocks = [
  textBlock,
  thinkingBlock,
  toolCallBlock,
  tableBlock,
  sourcesBlock,
  approvalBlock,
  choiceBlock,
  errorBlock,
  artifactBlock,
  imageBlock,
  planBlock
];
var toneTokens = {
  primary: chunkYUVSZDAL_js.text.default.b1,
  secondary: chunkYUVSZDAL_js.text.default.b2,
  action: chunkYUVSZDAL_js.text.primary[3],
  error: chunkYUVSZDAL_js.text.error[4]
};
var SELECTED_FILL = chunkYUVSZDAL_js.modePair(
  chunkYUVSZDAL_js.surface.default.defaultHover,
  chunkYUVSZDAL_js.surface.default.defaultPressed
);
var StyledMenuItem = styles.styled(material.MenuItem, {
  shouldForwardProp: (prop) => prop !== "neofloVariant"
})(({ theme, neofloVariant }) => ({
  borderRadius: chunkYUVSZDAL_js.radius.xs,
  // `Scale/250` between the glyph and the label. MUI does it with a 36px
  // `ListItemIcon` column instead, which is neutralised below so both
  // compositions land on the same 12px gap.
  gap: chunkYUVSZDAL_js.spacing.component.sm,
  // A 28px row: 4 + 20 (B1 leading) + 4. The flyout (4564:6122) draws
  // `Scale/200` padding inside a fixed 28px box, which a 20px line
  // cannot honour on the block axis — the box wins, so the 8px is
  // horizontal only and 4px is what is left above and below.
  //
  // `minHeight: auto` because MUI floors items at 48px and only releases
  // that from `sm` up, so without it the row would be 20px taller on a
  // phone than in the spec.
  paddingBlock: chunkYUVSZDAL_js.spacing.component.xxs,
  minHeight: "auto",
  // Every row in the flyout is `Sans/B1/Medium`. The theme's `body1` —
  // which MUI gives a menu item — is the Regular rung of the same size.
  fontWeight: chunkYUVSZDAL_js.fontWeights.medium,
  // Figma gives the label `word-break: break-word` over `min-width: 0`,
  // so a long label wraps inside the panel. MUI defaults to `nowrap`,
  // which instead widens the panel to fit — and cannot be rescued with
  // `text-overflow: ellipsis` because of a long-standing flexbox bug
  // that MUI documents as a Menu limitation. Following the design here
  // is both faithful and the better behaviour; `sx={{ whiteSpace:
  // 'nowrap' }}` puts MUI's back if a menu needs it.
  whiteSpace: "normal",
  wordBreak: "break-word",
  backgroundColor: "transparent",
  ...chunkYUVSZDAL_js.paired(theme, { color: toneTokens[neofloVariant] }),
  // Horizontal inset stays on MUI's `gutters` class so `disableGutters`
  // keeps working; only the value changes, 16px -> `Scale/200`.
  [`&.${material.menuItemClasses.gutters}`]: {
    paddingInline: chunkYUVSZDAL_js.spacing.component.xs
  },
  // The design specifies one density, so `dense` is MUI's knob rather
  // than a Neoflo variant, and it changes the type only: the 4px block
  // inset is held at both densities, which lands a dense row on 4 + 16 +
  // 4 = 24px.
  //
  // Asserted explicitly, and against two selectors, for two reasons.
  // Without it the result would depend on stylesheet insertion order
  // against MUI's own `dense` padding. And MUI 9.2.0 derives the two
  // halves of `dense` from different places — `MenuItem.js` builds
  // `ownerState.dense` from the inherited list context (line 204) but
  // computes the class names from the raw props (line 208) — so a row
  // that inherits `dense` from `slotProps={{ list: { dense: true } }}`
  // gets the dense *styles* without the `MuiMenuItem-dense` *class*.
  // Matching on the list's class as well covers the inherited case, so
  // both routes produce the same row.
  [`&.${material.menuItemClasses.dense}, .${material.listClasses.dense} &`]: {
    paddingBlock: chunkYUVSZDAL_js.spacing.component.xxs
  },
  // A row that leads with an avatar — a workspace, a person — takes the
  // full `Scale/200` inset on every side, as the switcher draws it
  // (4564:6374): 8 + 24 + 8 = 40. The 28px text row only gives up its
  // block padding because a 20px line cannot fill it; a 24px avatar can.
  [`&:has(> .${material.avatarClasses.root})`]: {
    paddingBlock: chunkYUVSZDAL_js.spacing.component.xs
  },
  // MUI draws `divider` from `palette.divider`, which in dark mode is
  // darker than the panel it sits on and reads as a smudge rather than
  // a line; the panel's own border token is the right hairline. The
  // full shorthand is restated rather than just the colour, so the rule
  // stands on its own instead of depending on being inserted after
  // MUI's `borderBottom` shorthand. `Menu` styles a standalone
  // `Divider` with the same token, so the two agree.
  [`&.${material.menuItemClasses.divider}`]: {
    borderBottomStyle: "solid",
    borderBottomWidth: 1,
    backgroundClip: "padding-box",
    ...chunkYUVSZDAL_js.paired(theme, { borderBottomColor: chunkYUVSZDAL_js.border.layers.card2 })
  },
  // Hover is `card 3`, one layer above whatever the panel is. The
  // navigation flyouts draw no hover at all, and the older `menu-item`
  // sheet tinted it with `card 2` — the panel's own dark fill, so it
  // vanished inside a Menu. `card 3` keeps the intent (hover is one rung
  // above its surface) on both the flyout's near-white and the dark
  // `card 2`. Tracked in DESIGNER_QUESTIONS.md #23.
  "&:hover": {
    ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: chunkYUVSZDAL_js.surface.layers.card3 }),
    // Matches MUI: a touch device has no hover to leave behind.
    "@media (hover: none)": { backgroundColor: "transparent" }
  },
  // Keyboard focus is not drawn in Figma, but arrow-key navigation is
  // how a menu is meant to be operated, so it cannot be left unstyled.
  // It borrows hover's tint rather than the 3px ring the action
  // controls use, which would be clipped by the panel's 4px inset.
  [`&.${material.menuItemClasses.focusVisible}`]: chunkYUVSZDAL_js.paired(theme, {
    backgroundColor: chunkYUVSZDAL_js.surface.layers.card3
  }),
  // Selected is a neutral fill, not a primary tint: the flyout marks the
  // current workspace with `surface/default/2` and a trailing check, and
  // the rail marks the current page with the same fill. The fill holds
  // under the pointer — a selected row does not have a hover state of
  // its own in the design, and dropping back to the hover tint would read
  // as the selection going away.
  [`&.${material.menuItemClasses.selected}`]: {
    ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: SELECTED_FILL }),
    [`&:hover, &.${material.menuItemClasses.focusVisible}`]: {
      ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: SELECTED_FILL })
    }
  },
  // MUI fades the whole row to 38% opacity. This system has a disabled
  // text token, which keeps the label legible-but-inert and matches
  // every other disabled control here.
  [`&.${material.menuItemClasses.disabled}`]: {
    opacity: 1,
    ...chunkYUVSZDAL_js.paired(theme, { color: chunkYUVSZDAL_js.text.disabled.default })
  },
  // MUI's icon slot reserves a 36px column and paints from
  // `palette.action.active`. The design puts the glyph 12px from the
  // label (the root `gap` above) and tints it with the item's tone.
  [`& .${material.listItemIconClasses.root}`]: {
    minWidth: 0,
    marginRight: 0,
    color: "inherit"
  },
  [`& .${material.listItemTextClasses.root}`]: {
    margin: 0
  }
}));
var MenuItemBase = React35__namespace.forwardRef(function MenuItem({ variant = "primary", ...rest }, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(StyledMenuItem, { ref, neofloVariant: variant, ...rest });
});
MenuItemBase.displayName = "MenuItem";
var MenuItem2 = MenuItemBase;
var THUMB_SIZE_PX = 16;
var TRACK_WIDTH_PX = 28;
var TRACK_HEIGHT_PX = 12;
var SWITCH_BASE_PADDING_PX = 7;
var THUMB_OVERHANG_PX = (THUMB_SIZE_PX - TRACK_HEIGHT_PX) / 2;
var ROOT_PADDING_X_PX = SWITCH_BASE_PADDING_PX + THUMB_OVERHANG_PX;
var ROOT_PADDING_Y_PX = SWITCH_BASE_PADDING_PX + THUMB_OVERHANG_PX;
var ROOT_WIDTH_PX = TRACK_WIDTH_PX + ROOT_PADDING_X_PX * 2;
var ROOT_HEIGHT_PX = TRACK_HEIGHT_PX + ROOT_PADDING_Y_PX * 2;
var CHECKED_TRANSLATE_X_PX = ROOT_WIDTH_PX - THUMB_SIZE_PX - SWITCH_BASE_PADDING_PX * 2;
var StyledSwitch = styles.styled(material.Switch)(({ theme }) => ({
  width: ROOT_WIDTH_PX,
  height: ROOT_HEIGHT_PX,
  padding: `${ROOT_PADDING_Y_PX}px ${ROOT_PADDING_X_PX}px`,
  [`& .${material.switchClasses.switchBase}`]: {
    padding: SWITCH_BASE_PADDING_PX
  },
  [`& .${material.switchClasses.track}`]: {
    opacity: 1,
    ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: chunkYUVSZDAL_js.surface.default.defaultPressed })
  },
  [`& .${material.switchClasses.thumb}`]: {
    width: THUMB_SIZE_PX,
    height: THUMB_SIZE_PX,
    ...chunkYUVSZDAL_js.paired(theme, {
      backgroundColor: chunkYUVSZDAL_js.surface.default.default,
      borderColor: chunkYUVSZDAL_js.border.primary.defaultHover
    })
  },
  /*
   * MUI's own switchBase carries an unconditional
   * `&.checked {transform:translateX(20px)}`, declared directly on
   * switchBase's own generated class — an equal-specificity tie
   * against a same-shape selector here, which resolved in MUI's
   * favour in earlier testing (its default 20px overshot a narrower
   * root and clipped the thumb behind `overflow: hidden`). Repeating
   * `.switchBase` below adds one more class than MUI's own rule can
   * match, so this wins outright regardless of stylesheet insertion
   * order.
   */
  [`& .${material.switchClasses.switchBase}.${material.switchClasses.checked}`]: {
    transform: `translateX(${CHECKED_TRANSLATE_X_PX}px)`
  },
  /*
   * MUI's own switchBase carries an unconditional
   * `&.checked + .track {opacity:.5}` (and the disabled equivalent),
   * declared directly on switchBase's own generated class — an
   * equal-specificity tie against a same-shape selector here that
   * resolved in MUI's favour in testing, leaving the checked/disabled
   * track visibly washed out. Repeating `.switchBase` in the selectors
   * below adds one more class than MUI's own rule can match, so these
   * win outright instead of depending on stylesheet insertion order.
   * Checked is declared before disabled so a disabled + checked switch
   * falls through to the muted disabled colours instead of the primary
   * ones (both ties on specificity; later wins).
   */
  [`& .${material.switchClasses.switchBase}.${material.switchClasses.checked} + .${material.switchClasses.track}`]: {
    opacity: 1,
    ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: chunkYUVSZDAL_js.surface.primary.defaultPressed })
  },
  [`& .${material.switchClasses.switchBase}.${material.switchClasses.checked} .${material.switchClasses.thumb}`]: chunkYUVSZDAL_js.paired(theme, {
    backgroundColor: chunkYUVSZDAL_js.surface.primary.defaultHover,
    borderColor: chunkYUVSZDAL_js.surface.soft.defaultPressed
  }),
  [`& .${material.switchClasses.switchBase}.${material.switchClasses.disabled} + .${material.switchClasses.track}`]: {
    opacity: 1,
    ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: chunkYUVSZDAL_js.surface.default.defaultPressed })
  },
  [`& .${material.switchClasses.switchBase}.${material.switchClasses.disabled} .${material.switchClasses.thumb}`]: {
    ...chunkYUVSZDAL_js.paired(theme, { backgroundColor: chunkYUVSZDAL_js.border.default.defaultHover }),
    borderColor: "transparent"
  }
}));
var Switch = React35__namespace.forwardRef(
  ({ label, "aria-label": ariaLabel, ...rest }, ref) => {
    const control = /* @__PURE__ */ jsxRuntime.jsx(
      StyledSwitch,
      {
        ref,
        color: "default",
        slotProps: { input: { "aria-label": ariaLabel } },
        ...rest
      }
    );
    if (label === void 0 || label === null) {
      return control;
    }
    return /* @__PURE__ */ jsxRuntime.jsx(SelectorFormControlLabel, { control, label });
  }
);
Switch.displayName = "Switch";

// src/components/_shared/fieldStyles.ts
var FIELD_CONTENT_HEIGHT_PX = chunkYUVSZDAL_js.typography.body.b1.leading;
var ADORNMENT_GLYPH_PX = 16;
var ADORNMENT_BUTTON_PX = 28;
var ADORNMENT_PADDING_PX = (ADORNMENT_BUTTON_PX - ADORNMENT_GLYPH_PX) / 2;
var OVERHANG_PX = (ADORNMENT_BUTTON_PX - FIELD_CONTENT_HEIGHT_PX) / 2;
function adornmentButton(theme) {
  return {
    boxSizing: "border-box",
    width: ADORNMENT_BUTTON_PX,
    height: ADORNMENT_BUTTON_PX,
    minWidth: ADORNMENT_BUTTON_PX,
    minHeight: ADORNMENT_BUTTON_PX,
    padding: ADORNMENT_PADDING_PX,
    borderRadius: "50%",
    flexShrink: 0,
    // Collapse the overhang so the button cannot change the field's height.
    marginTop: -OVERHANG_PX,
    marginBottom: -OVERHANG_PX,
    // MUI hands its own end-adornment buttons `edge="end"`, whose -12px
    // right margin is sized for MUI's 14px field padding around a 24px
    // glyph in a 40px button. These fields pad by 12 around a 16px glyph,
    // so the pull would hang the button over the border.
    marginLeft: 0,
    marginRight: 0,
    ...chunkYUVSZDAL_js.paired(theme, { color: fieldInk.glyph }),
    // One glyph size regardless of what the caller's icon defaults to.
    "& svg": {
      width: ADORNMENT_GLYPH_PX,
      height: ADORNMENT_GLYPH_PX,
      fontSize: ADORNMENT_GLYPH_PX
    }
  };
}
function adornmentBox() {
  return {
    margin: 0,
    height: "auto",
    maxHeight: "none"
  };
}
var FIELD_HEIGHT_BY_SIZE = { md: 36, lg: 40 };
var FIELD_INSET_INLINE_PX = chunkYUVSZDAL_js.spacing.component.sm;
var FIELD_GAP_PX = chunkYUVSZDAL_js.spacing.component.xs;
var FIELD_ROW_INSET_PX = chunkYUVSZDAL_js.spacing.component.xs;
var FIELD_STACK_GAP_PX = chunkYUVSZDAL_js.spacing.component.xxs;
var FIELD_BOX_RADIUS = chunkYUVSZDAL_js.radius.xs;
var FIELD_MULTILINE_PADDING_BLOCK_PX = chunkYUVSZDAL_js.spacing.component.xs;
var FIELD_ROW_GLYPH_PX = 14;
var FIELD_CAPTION_TYPE = { size: 11, leading: 14 };
function fieldBlockPadding(size) {
  return (FIELD_HEIGHT_BY_SIZE[size] - FIELD_CONTENT_HEIGHT_PX) / 2;
}
var sans = chunkYUVSZDAL_js.fontFamilies.product.sans;
var fieldType = {
  input: {
    fontFamily: sans,
    fontSize: chunkYUVSZDAL_js.typography.body.b1.size,
    fontWeight: chunkYUVSZDAL_js.fontWeights.regular,
    lineHeight: `${chunkYUVSZDAL_js.typography.body.b1.leading}px`,
    letterSpacing: `${chunkYUVSZDAL_js.typography.body.b1.letterSpacing}em`
  },
  label: {
    fontFamily: sans,
    fontSize: chunkYUVSZDAL_js.typography.body.b2.size,
    fontWeight: chunkYUVSZDAL_js.fontWeights.medium,
    lineHeight: `${chunkYUVSZDAL_js.typography.body.b2.leading}px`,
    // `Sans/B2/Medium` carries -1% tracking where the Regular cut of the
    // same rung carries none, so the label cannot read it off `b2`.
    letterSpacing: "-0.01em"
  },
  helper: {
    fontFamily: sans,
    fontSize: FIELD_CAPTION_TYPE.size,
    fontWeight: chunkYUVSZDAL_js.fontWeights.medium,
    lineHeight: `${FIELD_CAPTION_TYPE.leading}px`,
    letterSpacing: 0
  },
  counter: {
    fontFamily: sans,
    fontSize: chunkYUVSZDAL_js.typography.body.caption.size,
    fontWeight: chunkYUVSZDAL_js.fontWeights.regular,
    lineHeight: `${chunkYUVSZDAL_js.typography.body.caption.leading}px`,
    letterSpacing: `${chunkYUVSZDAL_js.typography.body.caption.letterSpacing}em`
  }
};
var fieldInk = {
  label: chunkYUVSZDAL_js.text.default.b1,
  asterisk: chunkYUVSZDAL_js.text.error[3],
  counter: chunkYUVSZDAL_js.text.default.b3,
  value: chunkYUVSZDAL_js.text.default.b1,
  placeholder: chunkYUVSZDAL_js.text.default["placeholder on-color"],
  helper: chunkYUVSZDAL_js.text.default.b2,
  glyph: chunkYUVSZDAL_js.icon.default.b3,
  fill: chunkYUVSZDAL_js.surface.layers.card1,
  fillActive: chunkYUVSZDAL_js.surface.layers.card2,
  border: chunkYUVSZDAL_js.border.layers.card3,
  borderFocus: chunkYUVSZDAL_js.border.layers.card5OnColor,
  disabledInk: chunkYUVSZDAL_js.text.disabled.default,
  disabledGlyph: chunkYUVSZDAL_js.icon.disabled.default,
  disabledFill: chunkYUVSZDAL_js.surface.disabled.default,
  disabledBorder: chunkYUVSZDAL_js.border.default.default
};
var fieldStatusInk = {
  error: {
    fill: chunkYUVSZDAL_js.surface.error.subtle,
    border: chunkYUVSZDAL_js.border.error.focus,
    helper: chunkYUVSZDAL_js.text.error[4],
    glyph: chunkYUVSZDAL_js.icon.error[3]
  },
  success: {
    fill: chunkYUVSZDAL_js.surface.success.subtle,
    border: chunkYUVSZDAL_js.border.success.focus,
    helper: chunkYUVSZDAL_js.text.success[4],
    glyph: chunkYUVSZDAL_js.icon.success[3]
  },
  warning: {
    fill: chunkYUVSZDAL_js.surface.warning.subtle,
    border: chunkYUVSZDAL_js.border.warning.focus,
    helper: chunkYUVSZDAL_js.text.warning[2],
    glyph: chunkYUVSZDAL_js.icon.warning[2]
  }
};
function rowGlyph(theme, ink2) {
  return {
    "& svg": {
      width: FIELD_ROW_GLYPH_PX,
      height: FIELD_ROW_GLYPH_PX,
      flexShrink: 0,
      ...ink2 && chunkYUVSZDAL_js.paired(theme, { color: ink2 })
    }
  };
}
function outlinedFieldStyles(theme, { status, size }) {
  const tone = status ? fieldStatusInk[status] : void 0;
  const restingBorder = tone ? tone.border : fieldInk.border;
  return {
    // Static label above the field, with the character counter
    // right-aligned on the same row (Figma's "1/100").
    "& .MuiInputLabel-root": {
      position: "static",
      transform: "none",
      maxWidth: "none",
      width: "100%",
      display: "flex",
      alignItems: "center",
      // Packed from the start, with the counter claiming the slack. MUI
      // renders the required asterisk as a *sibling* of the label text, so
      // `space-between` would throw it to the far edge of the field.
      justifyContent: "flex-start",
      gap: FIELD_STACK_GAP_PX,
      padding: `0 ${FIELD_ROW_INSET_PX}px`,
      marginBottom: FIELD_STACK_GAP_PX,
      ...fieldType.label,
      ...rowGlyph(theme, fieldInk.glyph),
      ...chunkYUVSZDAL_js.paired(theme, { color: fieldInk.label }),
      // MUI recolours its label on focus and on error from the theme
      // palette, one class deeper than the rule above. The sheet keeps the
      // label neutral in every state but disabled.
      "&.Mui-focused, &.Mui-error": chunkYUVSZDAL_js.paired(theme, { color: fieldInk.label }),
      "&.Mui-disabled": chunkYUVSZDAL_js.paired(theme, { color: fieldInk.disabledInk }),
      // The `gap` above spaces it: MUI's node is the string " *", and its
      // leading space collapses at the start of a flex item.
      "& .MuiFormLabel-asterisk": {
        fontWeight: chunkYUVSZDAL_js.fontWeights.regular,
        ...chunkYUVSZDAL_js.paired(theme, { color: fieldInk.asterisk })
      },
      "& .Neoflo-TextField-counter": {
        // MUI appends the asterisk after the label's children, so without
        // `order` a required field with a counter read "Label  1/100 *".
        order: 1,
        marginLeft: "auto",
        ...fieldType.counter,
        ...chunkYUVSZDAL_js.paired(theme, { color: fieldInk.counter })
      },
      "&.Mui-disabled .Neoflo-TextField-counter": chunkYUVSZDAL_js.paired(theme, {
        color: fieldInk.disabledInk
      })
    },
    "& .MuiOutlinedInput-root": {
      borderRadius: FIELD_BOX_RADIUS,
      paddingBlock: fieldBlockPadding(size),
      paddingInline: FIELD_INSET_INLINE_PX,
      gap: FIELD_GAP_PX,
      ...fieldType.input,
      ...chunkYUVSZDAL_js.paired(theme, {
        color: fieldInk.value,
        backgroundColor: tone ? tone.fill : fieldInk.fill
      }),
      "& .MuiOutlinedInput-notchedOutline": {
        borderWidth: 1,
        ...chunkYUVSZDAL_js.paired(theme, { borderColor: restingBorder }),
        // The label renders outside the field, so collapse the notch.
        "& legend": { width: 0 }
      },
      // MUI doubles the border on focus and recolours it on hover from the
      // theme; both are cancelled, and the neutral rule below decides.
      "&:hover .MuiOutlinedInput-notchedOutline, &.Mui-focused .MuiOutlinedInput-notchedOutline": {
        borderWidth: 1,
        ...chunkYUVSZDAL_js.paired(theme, { borderColor: restingBorder })
      },
      // A status keeps its own tint and hairline through hover and focus,
      // so the field never stops saying what is wrong with it.
      ...!tone && {
        "&:hover:not(.Mui-disabled), &.Mui-focused": chunkYUVSZDAL_js.paired(theme, {
          backgroundColor: fieldInk.fillActive
        }),
        "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
          borderWidth: 1,
          ...chunkYUVSZDAL_js.paired(theme, { borderColor: fieldInk.borderFocus })
        }
      },
      // A glyph passed straight to `startAdornment` / `endAdornment`,
      // without an `InputAdornment` around it, lands here as a direct
      // child. Both forms are in use — the dashboard and invoice-queue
      // search fields pass the icon bare — so both are sized and inked
      // alike; a bare 24px Phosphor glyph grew a `md` field to 40.
      "& > svg": {
        width: ADORNMENT_GLYPH_PX,
        height: ADORNMENT_GLYPH_PX,
        flexShrink: 0,
        ...chunkYUVSZDAL_js.paired(theme, { color: tone ? tone.glyph : fieldInk.glyph })
      },
      "&.Mui-disabled > svg": chunkYUVSZDAL_js.paired(theme, { color: fieldInk.disabledGlyph }),
      "&.MuiInputBase-multiline": {
        alignItems: "flex-start",
        paddingBlock: FIELD_MULTILINE_PADDING_BLOCK_PX
      },
      "&.Mui-disabled": {
        ...chunkYUVSZDAL_js.paired(theme, {
          color: fieldInk.disabledInk,
          backgroundColor: fieldInk.disabledFill
        }),
        "& .MuiOutlinedInput-notchedOutline": chunkYUVSZDAL_js.paired(theme, {
          borderColor: fieldInk.disabledBorder
        }),
        "& .MuiInputAdornment-root": chunkYUVSZDAL_js.paired(theme, {
          color: fieldInk.disabledGlyph
        })
      }
    },
    "& .MuiOutlinedInput-input": {
      height: "auto",
      padding: 0,
      "&::placeholder": {
        opacity: 1,
        ...chunkYUVSZDAL_js.paired(theme, { color: fieldInk.placeholder })
      },
      "&.Mui-disabled": {
        ...chunkYUVSZDAL_js.paired(theme, { color: fieldInk.disabledInk }),
        WebkitTextFillColor: "unset"
      }
    },
    // Multiline padding lives on the root, not the textarea.
    "& .MuiInputBase-inputMultiline": { padding: 0 },
    "& .MuiInputAdornment-root": {
      ...adornmentBox(),
      ...chunkYUVSZDAL_js.paired(theme, { color: tone ? tone.glyph : fieldInk.glyph }),
      // The sheet draws every adornment glyph at 16. Phosphor's own default
      // is 24, which is taller than the 20px line box, so an unsized icon
      // grew a `md` field to 40 — the height of `lg`.
      "& > svg": { width: ADORNMENT_GLYPH_PX, height: ADORNMENT_GLYPH_PX }
    },
    // Any button in either adornment, wrapped in `InputAdornment` or not:
    // one circular target, one ripple, no effect on the field's height.
    "& .MuiInputAdornment-root .MuiIconButton-root, & .MuiOutlinedInput-root > .MuiIconButton-root": adornmentButton(theme),
    "& .MuiFormHelperText-root": {
      // `Scale/100` below the field, and `Scale/100` of padding on the row
      // itself top and bottom, as the sheet stacks them.
      margin: `${FIELD_STACK_GAP_PX}px 0 0`,
      padding: `${FIELD_STACK_GAP_PX}px ${FIELD_ROW_INSET_PX}px`,
      display: "flex",
      alignItems: "center",
      gap: FIELD_STACK_GAP_PX,
      ...fieldType.helper,
      ...rowGlyph(theme),
      ...chunkYUVSZDAL_js.paired(theme, { color: tone ? tone.helper : fieldInk.helper }),
      // MUI paints an error helper from the theme palette, one class deeper.
      "&.Mui-error": chunkYUVSZDAL_js.paired(theme, {
        color: tone ? tone.helper : fieldInk.helper
      }),
      "&.Mui-disabled": chunkYUVSZDAL_js.paired(theme, { color: fieldInk.disabledInk })
    }
  };
}
var PasswordStack = styles.styled("div", {
  shouldForwardProp: (prop) => prop !== "neofloFullWidth"
})(({ neofloFullWidth }) => ({
  display: neofloFullWidth ? "flex" : "inline-flex",
  flexDirection: "column",
  gap: FIELD_STACK_GAP_PX,
  verticalAlign: "top",
  width: neofloFullWidth ? "100%" : void 0
}));
function PasswordToggle({
  visible,
  onToggle,
  disabled,
  controls,
  showLabel,
  hideLabel
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(material.InputAdornment, { position: "end", children: /* @__PURE__ */ jsxRuntime.jsx(
    IconButton,
    {
      appearance: "text",
      variant: "secondary",
      size: "sm",
      "aria-label": visible ? hideLabel : showLabel,
      "aria-controls": controls,
      disabled,
      onClick: onToggle,
      onMouseDown: (event) => event.preventDefault(),
      children: visible ? /* @__PURE__ */ jsxRuntime.jsx(react.EyeSlashIcon, {}) : /* @__PURE__ */ jsxRuntime.jsx(react.EyeIcon, {})
    }
  ) });
}
PasswordToggle.displayName = "PasswordToggle";
var List3 = styles.styled("ul")(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  gap: FIELD_STACK_GAP_PX,
  margin: 0,
  padding: `${FIELD_STACK_GAP_PX}px ${FIELD_ROW_INSET_PX}px`,
  listStyle: "none",
  ...fieldType.helper,
  "& > li": {
    display: "flex",
    alignItems: "center",
    gap: FIELD_STACK_GAP_PX,
    ...chunkYUVSZDAL_js.paired(theme, { color: chunkYUVSZDAL_js.text.default.b2 })
  },
  "& > li > svg": {
    width: FIELD_ROW_GLYPH_PX,
    height: FIELD_ROW_GLYPH_PX,
    flexShrink: 0,
    ...chunkYUVSZDAL_js.paired(theme, { color: chunkYUVSZDAL_js.icon.default.b3 })
  },
  '& > li[data-met="true"]': chunkYUVSZDAL_js.paired(theme, { color: chunkYUVSZDAL_js.text.success[4] }),
  '& > li[data-met="true"] > svg': chunkYUVSZDAL_js.paired(theme, { color: chunkYUVSZDAL_js.icon.success[4] })
}));
var Announce = styles.styled("span")({
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap"
});
function PasswordRequirements({
  requirements
}) {
  return /* @__PURE__ */ jsxRuntime.jsx(List3, { "aria-live": "polite", children: requirements.map((rule, index) => /* @__PURE__ */ jsxRuntime.jsxs("li", { "data-met": rule.met, children: [
    rule.met ? /* @__PURE__ */ jsxRuntime.jsx(react.CheckIcon, { "aria-hidden": true }) : /* @__PURE__ */ jsxRuntime.jsx(react.XIcon, { "aria-hidden": true }),
    /* @__PURE__ */ jsxRuntime.jsx("span", { children: rule.label }),
    /* @__PURE__ */ jsxRuntime.jsx(Announce, { children: rule.met ? ", met" : ", not met" })
  ] }, index)) });
}
PasswordRequirements.displayName = "PasswordRequirements";
var ForgotPasswordRow = styles.styled("div")(({ theme }) => ({
  display: "flex",
  justifyContent: "flex-end",
  padding: `0 ${FIELD_ROW_INSET_PX}px`,
  ...fieldType.label,
  ...chunkYUVSZDAL_js.paired(theme, { color: chunkYUVSZDAL_js.text.default.b1 })
}));
var StyledTextField = styles.styled(material.TextField, {
  shouldForwardProp: (prop) => prop !== "neofloStatus" && prop !== "neofloSize"
})(
  ({ theme, neofloStatus, neofloSize }) => outlinedFieldStyles(theme, { status: neofloStatus, size: neofloSize })
);
var SKELETON_FIELD_WIDTH_PX = 160;
var SKELETON_BAR_HEIGHT_PX = 16;
var FIELD_HELPER_ROW_HEIGHT_PX = FIELD_CAPTION_TYPE.leading + 2 * FIELD_STACK_GAP_PX;
var SkeletonStack = styles.styled("div", {
  shouldForwardProp: (prop) => prop !== "neofloFullWidth"
})(({ neofloFullWidth }) => ({
  display: "inline-flex",
  flexDirection: "column",
  alignItems: "flex-start",
  gap: FIELD_STACK_GAP_PX,
  verticalAlign: "top",
  width: neofloFullWidth ? "100%" : SKELETON_FIELD_WIDTH_PX,
  maxWidth: "100%"
}));
var FieldBar = styles.styled(Skeleton)({ borderRadius: FIELD_BOX_RADIUS });
var HelperSlot = styles.styled("div")({
  paddingBlock: (FIELD_HELPER_ROW_HEIGHT_PX - SKELETON_BAR_HEIGHT_PX) / 2
});
function fieldBoxHeight(size, multiline, rows, minRows) {
  if (!multiline) return FIELD_HEIGHT_BY_SIZE[size];
  const lines = Number(rows ?? minRows ?? 1);
  return lines * FIELD_CONTENT_HEIGHT_PX + 2 * FIELD_MULTILINE_PADDING_BLOCK_PX;
}
var TextField = React35__namespace.forwardRef(
  ({
    status,
    size = "md",
    startAdornment,
    endAdornment,
    maxLength,
    label,
    value,
    defaultValue,
    onChange,
    loading = false,
    type,
    requirements,
    forgotPassword,
    visible: visibleProp,
    defaultVisible = false,
    onVisibleChange,
    showPasswordLabel = "Show password",
    hidePasswordLabel = "Hide password",
    autoComplete,
    ...rest
  }, ref) => {
    const isPassword = type === "password";
    const [uncontrolledVisible, setUncontrolledVisible] = React35__namespace.useState(defaultVisible);
    const visible = visibleProp ?? uncontrolledVisible;
    const isControlled = value !== void 0;
    const [uncontrolledLength, setUncontrolledLength] = React35__namespace.useState(
      () => String(defaultValue ?? "").length
    );
    const length = isControlled ? String(value ?? "").length : uncontrolledLength;
    if (loading) {
      const { helperText, fullWidth, multiline, rows: rows2, minRows, className: className2, style: style2, sx: sx2 } = rest;
      return /* @__PURE__ */ jsxRuntime.jsxs(
        SkeletonStack,
        {
          ref,
          "aria-busy": "true",
          className: className2,
          style: style2,
          sx: sx2,
          neofloFullWidth: fullWidth,
          children: [
            label && /* @__PURE__ */ jsxRuntime.jsx(
              Skeleton,
              {
                variant: "rounded",
                width: 48,
                height: SKELETON_BAR_HEIGHT_PX
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(
              FieldBar,
              {
                variant: "rounded",
                width: "100%",
                height: fieldBoxHeight(size, multiline, rows2, minRows)
              }
            ),
            helperText && /* @__PURE__ */ jsxRuntime.jsx(HelperSlot, { children: /* @__PURE__ */ jsxRuntime.jsx(
              Skeleton,
              {
                variant: "rounded",
                width: 80,
                height: SKELETON_BAR_HEIGHT_PX
              }
            ) })
          ]
        }
      );
    }
    const toggleVisible = () => {
      if (visibleProp === void 0) setUncontrolledVisible(!visible);
      onVisibleChange?.(!visible);
    };
    const handleChange = (event) => {
      if (!isControlled) setUncontrolledLength(event.target.value.length);
      onChange?.(event);
    };
    const end = isPassword ? /* @__PURE__ */ jsxRuntime.jsxs(React35__namespace.Fragment, { children: [
      endAdornment,
      /* @__PURE__ */ jsxRuntime.jsx(
        PasswordToggle,
        {
          visible,
          onToggle: toggleVisible,
          disabled: rest.disabled,
          controls: rest.id,
          showLabel: showPasswordLabel,
          hideLabel: hidePasswordLabel
        }
      )
    ] }) : endAdornment;
    const rows = isPassword && (requirements?.length || forgotPassword) ? /* @__PURE__ */ jsxRuntime.jsxs(React35__namespace.Fragment, { children: [
      requirements && requirements.length > 0 && /* @__PURE__ */ jsxRuntime.jsx(PasswordRequirements, { requirements }),
      forgotPassword && /* @__PURE__ */ jsxRuntime.jsx(ForgotPasswordRow, { children: forgotPassword })
    ] }) : null;
    const { className, style, sx, ...fieldRest } = rest;
    const field = /* @__PURE__ */ jsxRuntime.jsx(
      StyledTextField,
      {
        ref,
        variant: "outlined",
        type: isPassword && visible ? "text" : type,
        autoComplete: autoComplete ?? (isPassword ? requirements ? "new-password" : "current-password" : void 0),
        error: status === "error",
        neofloStatus: status,
        neofloSize: size,
        value,
        defaultValue,
        onChange: handleChange,
        label: maxLength === void 0 || !label ? label : /* @__PURE__ */ jsxRuntime.jsxs(React35__namespace.Fragment, { children: [
          label,
          /* @__PURE__ */ jsxRuntime.jsxs("span", { className: "Neoflo-TextField-counter", children: [
            length,
            "/",
            maxLength
          ] })
        ] }),
        slotProps: {
          inputLabel: { shrink: true, disableAnimation: true },
          input: { notched: false, startAdornment, endAdornment: end },
          htmlInput: maxLength === void 0 ? void 0 : { maxLength }
        },
        className: rows ? void 0 : className,
        style: rows ? void 0 : style,
        sx: rows ? void 0 : sx,
        ...fieldRest
      }
    );
    if (!rows) return field;
    return /* @__PURE__ */ jsxRuntime.jsxs(
      PasswordStack,
      {
        className,
        style,
        sx,
        neofloFullWidth: rest.fullWidth,
        children: [
          field,
          rows
        ]
      }
    );
  }
);
TextField.displayName = "TextField";
var GROUP_LABEL = {
  today: "groupToday",
  yesterday: "groupYesterday",
  previous7: "groupPrevious7",
  previous30: "groupPrevious30",
  older: "groupOlder"
};
function RenameDialog({ item, onClose }) {
  const labels = useLabels();
  const { renameConversation } = useChatActions();
  const [value, setValue] = React35.useState(item.title);
  const [saving, setSaving] = React35.useState(false);
  const submit = async () => {
    if (!value.trim()) return;
    setSaving(true);
    try {
      await renameConversation(item.id, value);
      onClose();
    } catch {
      setSaving(false);
    }
  };
  return /* @__PURE__ */ jsxRuntime.jsxs(Dialog, { open: true, onClose, fullWidth: true, maxWidth: "xs", children: [
    /* @__PURE__ */ jsxRuntime.jsx(DialogTitle, { onClose, slotProps: { closeButton: { "aria-label": labels.close } }, children: labels.renameTitle }),
    /* @__PURE__ */ jsxRuntime.jsx(DialogContent, { children: /* @__PURE__ */ jsxRuntime.jsx(
      chunkYUVSZDAL_js.Box,
      {
        component: "form",
        onSubmit: (e) => {
          e.preventDefault();
          void submit();
        },
        children: /* @__PURE__ */ jsxRuntime.jsx(
          TextField,
          {
            autoFocus: true,
            fullWidth: true,
            label: labels.rename,
            value,
            maxLength: 200,
            onChange: (e) => setValue(e.target.value)
          }
        )
      }
    ) }),
    /* @__PURE__ */ jsxRuntime.jsxs(DialogActions, { children: [
      /* @__PURE__ */ jsxRuntime.jsx(Button, { appearance: "text", variant: "secondary", size: "sm", onClick: onClose, children: labels.cancel }),
      /* @__PURE__ */ jsxRuntime.jsx(Button, { size: "sm", loading: saving, disabled: !value.trim(), onClick: () => void submit(), children: labels.save })
    ] })
  ] });
}
function DeleteDialog({ item, onClose }) {
  const labels = useLabels();
  const { deleteConversation } = useChatActions();
  const [busy, setBusy] = React35.useState(false);
  return /* @__PURE__ */ jsxRuntime.jsxs(Dialog, { open: true, onClose, role: "alertdialog", maxWidth: "xs", children: [
    /* @__PURE__ */ jsxRuntime.jsx(DialogTitle, { subtitle: item.title, onClose, slotProps: { closeButton: { "aria-label": labels.close } }, children: labels.deleteTitle }),
    /* @__PURE__ */ jsxRuntime.jsx(DialogContent, { children: /* @__PURE__ */ jsxRuntime.jsx(DialogContentText, { children: labels.deleteBody }) }),
    /* @__PURE__ */ jsxRuntime.jsxs(DialogActions, { children: [
      /* @__PURE__ */ jsxRuntime.jsx(Button, { appearance: "text", variant: "secondary", size: "sm", onClick: onClose, children: labels.cancel }),
      /* @__PURE__ */ jsxRuntime.jsx(
        Button,
        {
          variant: "error",
          size: "sm",
          loading: busy,
          onClick: () => {
            setBusy(true);
            deleteConversation(item.id).then(onClose, () => setBusy(false));
          },
          children: labels.delete
        }
      )
    ] })
  ] });
}
function ChatHistory({ onSelect, showNewChat = true, autoFocusSearch }) {
  const labels = useLabels();
  const history = useConversations();
  const searchId = React35.useId();
  const [menu, setMenu] = React35.useState(null);
  const [renaming, setRenaming] = React35.useState(null);
  const [deleting, setDeleting] = React35.useState(null);
  const closeMenu = () => setMenu(null);
  const loading = history.status === "loading" && history.allItems.length === 0;
  const failed = history.status === "error" && history.allItems.length === 0;
  return /* @__PURE__ */ jsxRuntime.jsxs(
    chunkYUVSZDAL_js.Box,
    {
      component: "nav",
      "aria-label": labels.history,
      sx: { display: "flex", flexDirection: "column", height: "100%", minHeight: 0 },
      children: [
        /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { spacing: 1.25, sx: { p: 1.5 }, children: [
          showNewChat ? /* @__PURE__ */ jsxRuntime.jsx(
            Button,
            {
              size: "sm",
              variant: "secondary",
              appearance: "outline",
              startIcon: /* @__PURE__ */ jsxRuntime.jsx(react.NotePencilIcon, {}),
              fullWidth: true,
              onClick: () => void history.create().catch(() => void 0),
              children: labels.newChat
            }
          ) : null,
          /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { sx: { position: "relative" }, children: [
            /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "label", htmlFor: searchId, sx: chunkYUVSZDAL_js.visuallyHidden, children: labels.searchChats }),
            /* @__PURE__ */ jsxRuntime.jsx(
              TextField,
              {
                id: searchId,
                fullWidth: true,
                type: "search",
                placeholder: labels.searchChats,
                autoFocus: autoFocusSearch,
                value: history.query,
                onChange: (e) => history.setQuery(e.target.value),
                startAdornment: /* @__PURE__ */ jsxRuntime.jsx(react.MagnifyingGlassIcon, { size: 16 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { sx: { flex: 1, minHeight: 0, overflowY: "auto", px: 0.5, pb: 1 }, children: [
          loading ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Stack, { spacing: 1, sx: { px: 1 }, "aria-hidden": true, children: Array.from({ length: 6 }, (_, i) => /* @__PURE__ */ jsxRuntime.jsx(Skeleton, { variant: "rounded", height: 36 }, i)) }) : null,
          failed ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { sx: { px: 1 }, children: /* @__PURE__ */ jsxRuntime.jsx(
            Alert,
            {
              severity: "error",
              title: labels.historyError,
              action: /* @__PURE__ */ jsxRuntime.jsx(Button, { size: "sm", variant: "error", appearance: "text", onClick: () => void history.refresh(), children: labels.tryAgain }),
              children: history.error?.message
            }
          ) }) : null,
          !loading && !failed && history.items.length === 0 ? /* @__PURE__ */ jsxRuntime.jsx(
            chunkYUVSZDAL_js.Typography,
            {
              variant: "body1",
              sx: (t) => ({ px: 1.5, py: 3, textAlign: "center", ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 }) }),
              children: history.query ? labels.historyNoResults : labels.historyEmpty
            }
          ) : null,
          history.groups.map((group) => /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { component: "section", "aria-label": labels[GROUP_LABEL[group.key]], sx: { mb: 1 }, children: [
            /* @__PURE__ */ jsxRuntime.jsx(
              chunkYUVSZDAL_js.Typography,
              {
                variant: "caption",
                component: "h3",
                sx: (t) => ({ px: 1.5, pt: 1.5, pb: 0.5, m: 0, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 }) }),
                children: labels[GROUP_LABEL[group.key]]
              }
            ),
            /* @__PURE__ */ jsxRuntime.jsx(List2, { dense: true, children: group.items.map((item) => {
              const active = item.id === history.activeId;
              const running = history.isRunning(item.id);
              return /* @__PURE__ */ jsxRuntime.jsx(
                ListItem,
                {
                  disablePadding: true,
                  secondaryAction: /* @__PURE__ */ jsxRuntime.jsx(
                    IconButton,
                    {
                      size: "sm",
                      variant: "secondary",
                      appearance: "text",
                      "aria-label": labels.moreActions(item.title),
                      "aria-haspopup": "menu",
                      onClick: (e) => setMenu({ anchor: e.currentTarget, item }),
                      children: /* @__PURE__ */ jsxRuntime.jsx(react.DotsThreeIcon, {})
                    }
                  ),
                  children: /* @__PURE__ */ jsxRuntime.jsx(
                    ListItemButton2,
                    {
                      selected: active,
                      "aria-current": active ? "page" : void 0,
                      onClick: () => {
                        void history.select(item.id);
                        onSelect?.(item.id);
                      },
                      children: /* @__PURE__ */ jsxRuntime.jsx(
                        ListItemText,
                        {
                          primary: item.title,
                          secondary: running ? labels.running : item.archived ? labels.archive : void 0,
                          slotProps: { primary: { noWrap: true } }
                        }
                      )
                    }
                  )
                },
                item.id
              );
            }) })
          ] }, group.key))
        ] }),
        history.canArchive ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { sx: (t) => ({ px: 2, py: 1, borderTop: "1px solid", ...chunkYUVSZDAL_js.mode(t, { borderColor: chunkYUVSZDAL_js.border.layers.card1 }) }), children: /* @__PURE__ */ jsxRuntime.jsx(
          Switch,
          {
            size: "small",
            label: labels.showArchived,
            checked: history.showArchived,
            onChange: (_, checked) => history.setShowArchived(checked)
          }
        ) }) : null,
        /* @__PURE__ */ jsxRuntime.jsxs(
          Menu,
          {
            anchorEl: menu?.anchor ?? null,
            open: Boolean(menu),
            onClose: closeMenu,
            anchorOrigin: { vertical: "bottom", horizontal: "right" },
            transformOrigin: { vertical: "top", horizontal: "right" },
            children: [
              /* @__PURE__ */ jsxRuntime.jsxs(
                MenuItem2,
                {
                  onClick: () => {
                    if (menu) setRenaming(menu.item);
                    closeMenu();
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntime.jsx(react.PencilSimpleIcon, { size: 16 }),
                    labels.rename
                  ]
                }
              ),
              history.canArchive ? /* @__PURE__ */ jsxRuntime.jsxs(
                MenuItem2,
                {
                  onClick: () => {
                    if (menu) void history.archive(menu.item.id, !menu.item.archived).catch(() => void 0);
                    closeMenu();
                  },
                  children: [
                    menu?.item.archived ? /* @__PURE__ */ jsxRuntime.jsx(react.ArrowUUpLeftIcon, { size: 16 }) : /* @__PURE__ */ jsxRuntime.jsx(react.ArchiveIcon, { size: 16 }),
                    menu?.item.archived ? labels.unarchive : labels.archive
                  ]
                }
              ) : null,
              /* @__PURE__ */ jsxRuntime.jsxs(
                MenuItem2,
                {
                  onClick: () => {
                    if (menu) setDeleting(menu.item);
                    closeMenu();
                  },
                  children: [
                    /* @__PURE__ */ jsxRuntime.jsx(react.TrashIcon, { size: 16 }),
                    labels.delete
                  ]
                }
              )
            ]
          }
        ),
        renaming ? /* @__PURE__ */ jsxRuntime.jsx(RenameDialog, { item: renaming, onClose: () => setRenaming(null) }) : null,
        deleting ? /* @__PURE__ */ jsxRuntime.jsx(DeleteDialog, { item: deleting, onClose: () => setDeleting(null) }) : null
      ]
    }
  );
}
var SPREADSHEET = /* @__PURE__ */ new Set(["xls", "xlsx", "xlsm", "ods", "numbers", "tsv"]);
var DOCUMENT = /* @__PURE__ */ new Set(["doc", "docx", "odt", "rtf", "txt", "md", "pages"]);
var IMAGE = /* @__PURE__ */ new Set(["png", "jpg", "jpeg", "gif", "webp", "svg", "heic", "bmp", "tif", "tiff"]);
function fileKindOf(name, contentType) {
  const ext = name.includes(".") ? name.split(".").pop().toLowerCase() : "";
  const type = contentType?.toLowerCase() ?? "";
  if (ext === "csv" || type === "text/csv") return { kind: "spreadsheet", glyph: react.FileCsvIcon };
  if (SPREADSHEET.has(ext) || type.includes("spreadsheet") || type.includes("excel")) return { kind: "spreadsheet", glyph: react.FileXlsIcon };
  if (ext === "pdf" || type === "application/pdf") return { kind: "pdf", glyph: react.FilePdfIcon };
  if (IMAGE.has(ext) || type.startsWith("image/")) return { kind: "image", glyph: react.FileImageIcon };
  if (DOCUMENT.has(ext) || type.includes("word") || type.startsWith("text/")) return { kind: "document", glyph: react.FileDocIcon };
  return { kind: "file", glyph: react.FileIcon };
}
function FileCard({ name, contentType, folder, kind, icon: icon2, status = "ready", progress, error, onRemove }) {
  const labels = useLabels();
  const found = folder ? { kind: "folder", glyph: react.FolderIcon } : fileKindOf(name, contentType);
  const Glyph = found.glyph;
  const detail = status === "uploading" ? labels.uploading : status === "error" ? error ?? labels.uploadFailed : kind ?? labels.fileKind(found.kind);
  return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Card, { component: "article", "aria-label": name, sx: { width: 240, maxWidth: "100%" }, children: [
    /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { direction: "row", spacing: 1.5, sx: { alignItems: "center", p: 1.5 }, children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        chunkYUVSZDAL_js.Box,
        {
          "aria-hidden": true,
          sx: (t) => ({
            width: 32,
            height: 32,
            flexShrink: 0,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: `${chunkYUVSZDAL_js.radius.xs}px`,
            border: "1px solid",
            "& svg": { width: 16, height: 16 },
            ...chunkYUVSZDAL_js.mode(t, { backgroundColor: chunkYUVSZDAL_js.surface.layers.card2, borderColor: chunkYUVSZDAL_js.border.layers.card3, color: chunkYUVSZDAL_js.icon.default.b1 })
          }),
          children: icon2 ?? /* @__PURE__ */ jsxRuntime.jsx(Glyph, {})
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { sx: { flex: 1, minWidth: 0 }, children: [
        /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body0", noWrap: true, component: "div", sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b1 }), children: name }),
        /* @__PURE__ */ jsxRuntime.jsx(
          chunkYUVSZDAL_js.Typography,
          {
            variant: "body1",
            noWrap: true,
            component: "div",
            sx: (t) => chunkYUVSZDAL_js.mode(t, { color: status === "error" ? chunkYUVSZDAL_js.text.error[3] : chunkYUVSZDAL_js.text.default.b3 }),
            children: detail
          }
        )
      ] }),
      onRemove ? /* @__PURE__ */ jsxRuntime.jsx(IconButton, { size: "sm", variant: "secondary", appearance: "text", "aria-label": labels.removeAttachment(name), onClick: onRemove, children: /* @__PURE__ */ jsxRuntime.jsx(react.XIcon, {}) }) : null
    ] }),
    status === "uploading" ? /* @__PURE__ */ jsxRuntime.jsx(LinearProgress, { variant: progress ? "determinate" : "indeterminate", value: (progress ?? 0) * 100 }) : null
  ] });
}
function AttachmentCard({ attachment }) {
  return /* @__PURE__ */ jsxRuntime.jsx(FileCard, { name: attachment.filename, size: attachment.size, contentType: attachment.content_type });
}

// src/chat/ui/shell/pickerTree.ts
function checkState(node, selected, inherited, childrenOf) {
  if (inherited || selected.has(node.id)) return "on";
  const children = childrenOf(node);
  if (!children?.length) return "off";
  const states = children.map((child) => checkState(child, selected, false, childrenOf));
  if (states.every((s) => s === "on")) return "on";
  return states.some((s) => s !== "off") ? "mixed" : "off";
}
function removeDescendants(node, set, childrenOf) {
  for (const child of childrenOf(node) ?? []) {
    set.delete(child.id);
    removeDescendants(child, set, childrenOf);
  }
}
function toggleInTree(path, value, childrenOf) {
  const node = path[path.length - 1];
  if (!node) return [...value];
  const set = new Set(value);
  const chosenAt = path.findIndex((p) => set.has(p.id));
  if (chosenAt === path.length - 1) {
    set.delete(node.id);
  } else if (chosenAt !== -1) {
    set.delete(path[chosenAt].id);
    for (let i = chosenAt; i < path.length - 1; i++) {
      for (const sibling of childrenOf(path[i]) ?? []) {
        if (sibling.id !== path[i + 1].id && !sibling.disabled) set.add(sibling.id);
      }
    }
  } else if (checkState(node, set, false, childrenOf) === "on") {
    removeDescendants(node, set, childrenOf);
  } else {
    removeDescendants(node, set, childrenOf);
    set.add(node.id);
    for (let i = path.length - 2; i >= 0; i--) {
      const siblings = childrenOf(path[i]);
      if (!siblings?.length || !siblings.every((s) => set.has(s.id))) break;
      for (const s of siblings) set.delete(s.id);
      set.add(path[i].id);
    }
  }
  return [...value.filter((v) => set.has(v)), ...[...set].filter((v) => !value.includes(v))];
}
function filterTree(nodes, matches, childrenOf, open = /* @__PURE__ */ new Set()) {
  const kept = [];
  for (const node of nodes) {
    const children = childrenOf(node);
    const inner = children ? filterTree(children, matches, childrenOf, open).nodes : [];
    if (inner.length) open.add(node.id);
    if (inner.length || matches(node)) kept.push(node);
  }
  return { nodes: kept, open };
}
var GROUP_INDENT = 3.25;
var ROW_INSET = 1;
var LEVEL_INDENT = 2.5;
function PickerMenuRows({
  groups,
  value = [],
  onChange,
  multiple = true,
  close,
  labels,
  selectAllLabel,
  deselectAllLabel,
  query,
  maxDepth = Number.POSITIVE_INFINITY,
  autoFocus,
  onLoaded
}) {
  const [expanded, setExpanded] = React35.useState(() => /* @__PURE__ */ new Set());
  const [loaded, setLoaded] = React35.useState({});
  const rows = React35.useRef(/* @__PURE__ */ new Map());
  const picking = Boolean(onChange);
  const selected = new Set(value);
  const q = query?.trim().toLowerCase() ?? "";
  const childrenOf = (node) => {
    const all = typeof node.children === "function" ? loaded[node.id]?.status === "ready" ? loaded[node.id].items : void 0 : node.children;
    return all?.filter((c) => !c.hidden);
  };
  const matches = (node) => (node.searchText ?? (typeof node.label === "string" ? node.label : "")).toLowerCase().includes(q);
  const load = (node, again = false) => {
    const fetchChildren = node.children;
    if (typeof fetchChildren !== "function") return;
    const status = loaded[node.id]?.status;
    if (!again && (status === "loading" || status === "ready")) return;
    setLoaded((prev) => ({ ...prev, [node.id]: { status: "loading", items: [] } }));
    Promise.resolve().then(fetchChildren).then(
      (items) => {
        onLoaded?.(items);
        setLoaded((prev) => ({ ...prev, [node.id]: { status: "ready", items } }));
      },
      () => setLoaded((prev) => ({ ...prev, [node.id]: { status: "error", items: [] } }))
    );
  };
  const setOpen = (node, open) => {
    if (open) load(node);
    setExpanded((prev) => {
      const next = new Set(prev);
      if (open) next.add(node.id);
      else next.delete(node.id);
      return next;
    });
  };
  const pick = (path) => {
    if (!onChange) return;
    onChange(toggleInTree(path, value, childrenOf));
  };
  const choose = (id) => {
    close();
    if (!selected.has(id) || value.length !== 1) onChange?.([id]);
  };
  const forced = q ? filterTree(
    groups.flatMap((g) => g.items.filter((i) => !i.hidden)),
    matches,
    childrenOf
  ).open : /* @__PURE__ */ new Set();
  const out = [];
  let first = true;
  const renderRows = (items, depth, path, inherited, showAll, base) => {
    const visible = items.filter((i) => !i.hidden);
    const list = q && !showAll ? filterTree(visible, matches, childrenOf).nodes : visible;
    for (const item of list) {
      const itemPath = [...path, item];
      const folder = item.children !== void 0 && depth < maxDepth;
      const open = folder && (expanded.has(item.id) || forced.has(item.id));
      const state = picking ? checkState(item, selected, inherited, childrenOf) : "off";
      const autoFocusThis = Boolean(autoFocus) && first && !item.disabled;
      if (!item.disabled) first = false;
      const onKeyDown = (e) => {
        const parent = path[path.length - 1];
        if (e.key === "ArrowRight" && folder && !open) {
          e.preventDefault();
          e.stopPropagation();
          setOpen(item, true);
        } else if (e.key === "ArrowLeft" && folder && open) {
          e.preventDefault();
          e.stopPropagation();
          setOpen(item, false);
        } else if (e.key === "ArrowLeft" && parent) {
          e.preventDefault();
          e.stopPropagation();
          rows.current.get(parent.id)?.focus();
        } else if (e.key === " " && folder && picking && multiple) {
          e.preventDefault();
          e.stopPropagation();
          pick(itemPath);
        }
      };
      out.push(
        /* @__PURE__ */ jsxRuntime.jsxs(
          MenuItem2,
          {
            ref: (el) => {
              if (el) rows.current.set(item.id, el);
              else rows.current.delete(item.id);
            },
            autoFocus: autoFocusThis,
            disabled: item.disabled,
            role: picking ? multiple ? "menuitemcheckbox" : "menuitemradio" : "menuitem",
            "aria-checked": picking ? state === "mixed" ? "mixed" : state === "on" : void 0,
            "aria-expanded": folder ? open : void 0,
            selected: picking && !multiple && state === "on",
            onKeyDown,
            onClick: () => {
              if (folder) setOpen(item, !open);
              else if (!picking) {
                close();
                item.onSelect?.();
              } else if (multiple) pick(itemPath);
              else choose(item.id);
            },
            sx: { pl: base + depth * LEVEL_INDENT },
            children: [
              picking && multiple ? /* @__PURE__ */ jsxRuntime.jsx(
                Checkbox,
                {
                  size: "sm",
                  checked: state === "on",
                  indeterminate: state === "mixed",
                  tabIndex: -1,
                  "aria-hidden": true,
                  onClick: folder ? (e) => {
                    e.stopPropagation();
                    pick(itemPath);
                  } : void 0,
                  sx: { p: 0, mr: 1.25 }
                }
              ) : null,
              item.icon ? /* @__PURE__ */ jsxRuntime.jsx(
                chunkYUVSZDAL_js.Box,
                {
                  component: "span",
                  "aria-hidden": true,
                  sx: (t) => ({ display: "inline-flex", mr: 1, "& svg": { width: 16, height: 16 }, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.icon.default.b2 }) }),
                  children: item.icon
                }
              ) : null,
              /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { component: "span", sx: { flex: 1, minWidth: 0 }, children: [
                /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", sx: { display: "block" }, children: item.label }),
                item.description ? /* @__PURE__ */ jsxRuntime.jsx(
                  chunkYUVSZDAL_js.Typography,
                  {
                    variant: "caption",
                    component: "span",
                    sx: (t) => ({ display: "block", whiteSpace: "normal", ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 }) }),
                    children: item.description
                  }
                ) : null
              ] }),
              item.trailing !== void 0 ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body2", component: "span", sx: (t) => ({ ml: 1.5, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 }) }), children: item.trailing }) : null,
              folder ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", "aria-hidden": true, sx: (t) => ({ display: "inline-flex", ml: 1, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.icon.default.b3 }) }), children: open ? /* @__PURE__ */ jsxRuntime.jsx(react.CaretDownIcon, { size: 14 }) : /* @__PURE__ */ jsxRuntime.jsx(react.CaretRightIcon, { size: 14 }) }) : null
            ]
          },
          `${path.map((p) => p.id).join("/")}/${item.id}`
        )
      );
      if (!open) continue;
      const status = typeof item.children === "function" ? loaded[item.id]?.status : "ready";
      const pad = { pl: base + (depth + 1) * LEVEL_INDENT };
      if (status === "loading" || status === void 0) {
        out.push(
          /* @__PURE__ */ jsxRuntime.jsxs(MenuItem2, { disabled: true, sx: pad, children: [
            /* @__PURE__ */ jsxRuntime.jsx(CircularProgress, { size: 12 }),
            /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", sx: { ml: 1 }, children: labels.menuLoading })
          ] }, `${item.id}:loading`)
        );
      } else if (status === "error") {
        out.push(
          /* @__PURE__ */ jsxRuntime.jsx(MenuItem2, { onClick: () => load(item, true), sx: pad, children: /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.error[3] }), children: labels.menuLoadFailed }) }, `${item.id}:error`)
        );
      } else {
        renderRows(childrenOf(item) ?? [], depth + 1, itemPath, inherited || selected.has(item.id), showAll || Boolean(q) && matches(item), base);
      }
    }
  };
  groups.forEach((group, index) => {
    const items = group.items.filter((i) => !i.hidden);
    const shown = q ? filterTree(items, matches, childrenOf).nodes : items;
    if (!shown.length) return;
    if (index > 0 && out.length) {
      out.push(
        group.label ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { role: "presentation", sx: { height: 8 } }, `d:${group.id}`) : /* @__PURE__ */ jsxRuntime.jsx(Divider, { sx: { my: 0.5 } }, `d:${group.id}`)
      );
    }
    if (picking && multiple && group.selectAll && !q) {
      const enabled = items.filter((i) => !i.disabled);
      const all = enabled.length > 0 && enabled.every((i) => checkState(i, selected, false, childrenOf) === "on");
      const action = all ? deselectAllLabel ?? labels.pickerDeselectAll : selectAllLabel ?? labels.pickerSelectAll;
      out.push(
        /* @__PURE__ */ jsxRuntime.jsxs(
          MenuItem2,
          {
            variant: "secondary",
            disabled: enabled.length === 0,
            "aria-label": typeof group.label === "string" ? `${group.label}: ${action}` : action,
            onClick: () => {
              const ids = /* @__PURE__ */ new Set();
              const collect = (n) => {
                ids.add(n.id);
                childrenOf(n)?.forEach(collect);
              };
              enabled.forEach(collect);
              const rest = value.filter((v) => !ids.has(v));
              onChange?.(all ? rest : [...rest, ...enabled.map((i) => i.id)]);
            },
            children: [
              /* @__PURE__ */ jsxRuntime.jsx(
                chunkYUVSZDAL_js.Typography,
                {
                  variant: "body2",
                  weight: "medium",
                  component: "span",
                  sx: (t) => ({ flex: 1, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b1 }) }),
                  children: group.label
                }
              ),
              /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body2", component: "span", sx: (t) => ({ ml: 2, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.primary[3] }) }), children: action })
            ]
          },
          `h:${group.id}`
        )
      );
    } else if (group.label) {
      out.push(
        /* @__PURE__ */ jsxRuntime.jsx(
          chunkYUVSZDAL_js.Typography,
          {
            role: "presentation",
            variant: "body2",
            weight: "medium",
            component: "div",
            sx: (t) => ({ px: 1.25, py: 0.75, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b1 }) }),
            children: group.label
          },
          `h:${group.id}`
        )
      );
    }
    renderRows(items, 0, [], false, false, group.label ? GROUP_INDENT : ROW_INSET);
  });
  if (!out.length && q) {
    out.push(
      /* @__PURE__ */ jsxRuntime.jsx(
        chunkYUVSZDAL_js.Typography,
        {
          role: "presentation",
          variant: "body2",
          component: "div",
          sx: (t) => ({ px: 1, py: 0.75, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 }) }),
          children: labels.menuNoMatches
        },
        "none"
      )
    );
  }
  return /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children: out });
}
var SCOPE_SEP = "";
function useScopePicker() {
  const scope = useScope();
  const value = Object.entries(scope.selection).flatMap(([groupId, ids]) => ids.map((id) => groupId + SCOPE_SEP + id));
  return {
    scope,
    groups: scope.groups.map(
      (g) => ({
        id: g.id,
        label: g.label,
        selectAll: true,
        items: g.items.map((item) => ({ id: g.id + SCOPE_SEP + item.id, label: item.label }))
      })
    ),
    value,
    onChange: (next) => {
      const selection = Object.fromEntries(scope.groups.map((g) => [g.id, []]));
      for (const key of next) {
        const [groupId, id] = key.split(SCOPE_SEP);
        (selection[groupId] ??= []).push(id);
      }
      scope.setSelection(selection);
    }
  };
}
function useMenuItems(menu, onAttach) {
  const c = useComposerContext();
  const labels = useLabels();
  const workflows = useScopePicker();
  const builtIns = [
    {
      id: "attach",
      label: labels.menuAttach,
      icon: /* @__PURE__ */ jsxRuntime.jsx(react.PaperclipIcon, {}),
      group: "files",
      hidden: !c.attachmentsEnabled,
      onSelect: onAttach
    },
    {
      id: "workflows",
      label: labels.menuWorkflows,
      icon: /* @__PURE__ */ jsxRuntime.jsx(react.FlowArrowIcon, {}),
      hidden: !workflows.scope.enabled,
      disabled: workflows.scope.status === "loading",
      submenu: { picker: { groups: workflows.groups, value: workflows.value, onChange: workflows.onChange }, searchable: true }
    }
  ];
  return (typeof menu === "function" ? menu(builtIns) : menu ?? builtIns).filter((item) => !item.hidden);
}
var loadedRows = /* @__PURE__ */ new Map();
var loadedKey = (menuItemId, rowId) => `${menuItemId}${rowId}`;
function remember(menuItemId, rows) {
  for (const row of rows) loadedRows.set(loadedKey(menuItemId, row.id), row);
}
function findRow(menuItemId, picker, id) {
  const walk = (rows) => {
    for (const row of rows ?? []) {
      if (row.id === id) return row;
      const inner = typeof row.children === "function" ? void 0 : walk(row.children);
      if (inner) return inner;
    }
    return void 0;
  };
  return walk([...(picker.groups ?? []).flatMap((g) => g.items), ...picker.items ?? []]) ?? loadedRows.get(loadedKey(menuItemId, id));
}
function ComposerChosen({ menu }) {
  const items = useMenuItems(menu, () => void 0);
  const cards = [];
  for (const item of items) {
    const sub = item.submenu;
    if (!sub || !("picker" in sub) || !sub.picker.cards) continue;
    const picker = sub.picker;
    for (const id of picker.value) {
      const row = findRow(item.id, picker, id);
      const name = row?.searchText ?? (typeof row?.label === "string" ? row.label : id);
      cards.push(
        /* @__PURE__ */ jsxRuntime.jsx(
          FileCard,
          {
            name,
            folder: row?.children !== void 0,
            onRemove: () => picker.onChange(picker.value.filter((v) => v !== id))
          },
          `${item.id}:${id}`
        )
      );
    }
  }
  return /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children: cards });
}
var glyph = (node) => node ? /* @__PURE__ */ jsxRuntime.jsx(
  chunkYUVSZDAL_js.Box,
  {
    component: "span",
    "aria-hidden": true,
    sx: (t) => ({ display: "inline-flex", mr: 1, "& svg": { width: 16, height: 16 }, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.icon.default.b2 }) }),
    children: node
  }
) : null;
function ComposerMenu({ menu, appearance = "text" }) {
  const c = useComposerContext();
  const labels = useLabels();
  const fileInput = React35.useRef(null);
  const [anchor, setAnchor] = React35.useState(null);
  const [sub, setSub] = React35.useState(null);
  const [query, setQuery] = React35.useState("");
  const searchId = React35.useId();
  const items = useMenuItems(menu, () => fileInput.current?.click());
  const closeSub = (refocus) => {
    if (refocus) sub?.el.focus();
    setSub(null);
    setQuery("");
  };
  const closeAll = () => {
    setSub(null);
    setQuery("");
    setAnchor(null);
  };
  const openSub = (item, el, focus) => {
    if (sub?.id === item.id) {
      if (focus && !sub.focus) setSub({ ...sub, focus });
      return;
    }
    setQuery("");
    setSub({ id: item.id, el, focus });
  };
  if (!items.length) return null;
  const rows = [];
  items.forEach((item, index) => {
    const prev = items[index - 1];
    if (prev && (prev.group ?? "context") !== (item.group ?? "context")) rows.push(/* @__PURE__ */ jsxRuntime.jsx(Divider, {}, `rule:${item.id}`));
    rows.push(
      /* @__PURE__ */ jsxRuntime.jsxs(
        MenuItem2,
        {
          disabled: item.disabled,
          "aria-haspopup": item.submenu ? "menu" : void 0,
          "aria-expanded": item.submenu ? sub?.id === item.id : void 0,
          selected: Boolean(item.submenu) && sub?.id === item.id,
          onMouseEnter: (e) => {
            if (item.submenu) openSub(item, e.currentTarget, false);
            else if (sub) closeSub(false);
          },
          onKeyDown: (e) => {
            if (item.submenu && e.key === "ArrowRight") {
              e.preventDefault();
              openSub(item, e.currentTarget, true);
            }
          },
          onClick: (e) => {
            if (item.submenu) {
              openSub(item, e.currentTarget, e.detail === 0);
              return;
            }
            closeAll();
            item.onSelect?.();
          },
          children: [
            glyph(item.icon),
            /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", sx: { flex: 1, minWidth: 0 }, children: item.label }),
            item.submenu ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", "aria-hidden": true, sx: (t) => ({ display: "inline-flex", ml: 1, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.icon.default.b3 }) }), children: /* @__PURE__ */ jsxRuntime.jsx(react.CaretRightIcon, { size: 14 }) }) : null
          ]
        },
        item.id
      )
    );
  });
  const open = items.find((item) => item.id === sub?.id);
  const submenu = open?.submenu;
  const subRows = submenu && "picker" in submenu ? /* @__PURE__ */ jsxRuntime.jsx(
    PickerMenuRows,
    {
      groups: submenu.picker.groups ?? (submenu.picker.items ? [{ id: "", items: submenu.picker.items }] : []),
      value: submenu.picker.value,
      onChange: submenu.picker.onChange,
      multiple: submenu.picker.multiple ?? true,
      close: closeAll,
      labels,
      selectAllLabel: submenu.picker.selectAllLabel,
      deselectAllLabel: submenu.picker.deselectAllLabel,
      query,
      maxDepth: submenu.maxDepth,
      onLoaded: (children) => remember(open.id, children)
    },
    `rows:${open.id}`
  ) : submenu ? /* @__PURE__ */ jsxRuntime.jsx(
    PickerMenuRows,
    {
      groups: [{ id: "", items: submenu.items }],
      close: closeAll,
      labels,
      query,
      maxDepth: submenu.maxDepth
    },
    `rows:${open.id}`
  ) : null;
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    c.attachmentsEnabled ? /* @__PURE__ */ jsxRuntime.jsx(
      "input",
      {
        ref: fileInput,
        type: "file",
        hidden: true,
        multiple: true,
        accept: c.accept,
        onChange: (e) => {
          const files = e.target.files ? [...e.target.files] : [];
          if (files.length) c.addFiles(files);
          e.target.value = "";
        }
      }
    ) : null,
    /* @__PURE__ */ jsxRuntime.jsx(
      IconButton,
      {
        size: "sm",
        variant: "secondary",
        appearance,
        "aria-label": labels.composerMenu,
        "aria-haspopup": "menu",
        "aria-expanded": Boolean(anchor),
        onClick: (e) => setAnchor(e.currentTarget),
        children: /* @__PURE__ */ jsxRuntime.jsx(react.PlusIcon, {})
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      Menu,
      {
        anchorEl: anchor,
        open: Boolean(anchor),
        onClose: closeAll,
        variant: "menu",
        anchorOrigin: { vertical: "top", horizontal: "left" },
        transformOrigin: { vertical: "bottom", horizontal: "left" },
        sx: { "& .MuiMenu-paper": { minWidth: 176, mt: -1 } },
        children: rows
      }
    ),
    sub && submenu ? /* @__PURE__ */ jsxRuntime.jsxs(
      Menu,
      {
        anchorEl: sub.el,
        open: true,
        onClose: (_e, reason) => reason === "backdropClick" ? closeAll() : closeSub(true),
        variant: "menu",
        autoFocus: sub.focus,
        disableAutoFocusItem: !sub.focus || Boolean(submenu.searchable),
        hideBackdrop: true,
        disableEnforceFocus: true,
        disableRestoreFocus: true,
        anchorOrigin: { vertical: "bottom", horizontal: "right" },
        transformOrigin: { vertical: "bottom", horizontal: "left" },
        slotProps: {
          list: {
            onKeyDown: (e) => {
              if (e.key === "ArrowLeft") {
                e.preventDefault();
                closeSub(true);
              }
            }
          }
        },
        sx: {
          pointerEvents: "none",
          "& .MuiMenu-paper": { pointerEvents: "auto", minWidth: submenu.minWidth ?? 240, maxHeight: 360, ml: 0.5 }
        },
        children: [
          submenu.searchable ? /* @__PURE__ */ jsxRuntime.jsxs(
            chunkYUVSZDAL_js.Box,
            {
              sx: { pb: 0.5 },
              onKeyDown: (e) => {
                if (e.key !== "Escape" && e.key !== "ArrowDown") e.stopPropagation();
              },
              children: [
                /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "label", htmlFor: searchId, sx: chunkYUVSZDAL_js.visuallyHidden, children: labels.menuSearch }),
                /* @__PURE__ */ jsxRuntime.jsx(
                  TextField,
                  {
                    id: searchId,
                    size: "md",
                    fullWidth: true,
                    value: query,
                    onChange: (e) => setQuery(e.target.value),
                    placeholder: submenu.searchPlaceholder ?? labels.menuSearch,
                    autoFocus: sub.focus,
                    startAdornment: /* @__PURE__ */ jsxRuntime.jsx(react.MagnifyingGlassIcon, {})
                  }
                )
              ]
            },
            "search"
          ) : null,
          subRows
        ]
      }
    ) : null
  ] });
}
function ComposerPicker({
  name,
  groups,
  items,
  value,
  onChange,
  multiple = true,
  triggerLabel,
  selectAllLabel,
  deselectAllLabel,
  footer,
  disabled,
  loading,
  menuMinWidth = 260,
  maxDepth
}) {
  const labels = React35.useContext(ChatContext)?.labels ?? defaultLabels;
  const [anchor, setAnchor] = React35.useState(null);
  const close = () => setAnchor(null);
  const sections = groups ?? (items ? [{ id: "", items }] : []);
  const options = sections.flatMap((g) => g.items);
  const selected = new Set(value);
  const count = options.filter((o) => selected.has(o.id)).length;
  const summary = triggerLabel ?? (multiple ? labels.pickerSummary(name, count, options.length) : options.find((o) => selected.has(o.id))?.label ?? name);
  const children = [
    /* @__PURE__ */ jsxRuntime.jsx(
      PickerMenuRows,
      {
        groups: sections,
        value,
        onChange,
        multiple,
        close,
        labels,
        selectAllLabel,
        deselectAllLabel,
        maxDepth
      },
      "rows"
    )
  ];
  const footerContent = typeof footer === "function" ? footer(close) : footer;
  if (footerContent) {
    children.push(/* @__PURE__ */ jsxRuntime.jsx(Divider, { sx: { my: 0.5 } }, "footer-rule"));
    children.push(/* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { children: footerContent }, "footer"));
  }
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(
      Button,
      {
        size: "md",
        variant: "secondary",
        appearance: "outline",
        startIcon: /* @__PURE__ */ jsxRuntime.jsx(react.CaretDownIcon, {}),
        "aria-haspopup": "menu",
        "aria-expanded": Boolean(anchor),
        "aria-label": typeof summary === "string" ? `${name}: ${summary}` : name,
        "aria-busy": loading || void 0,
        disabled: disabled || loading || options.length === 0,
        onClick: (e) => setAnchor(e.currentTarget),
        sx: { flexShrink: 0, borderRadius: `${chunkYUVSZDAL_js.radius.full}px` },
        children: summary
      }
    ),
    /* @__PURE__ */ jsxRuntime.jsx(
      Menu,
      {
        anchorEl: anchor,
        open: Boolean(anchor),
        onClose: close,
        variant: "menu",
        anchorOrigin: { vertical: "top", horizontal: "left" },
        transformOrigin: { vertical: "bottom", horizontal: "left" },
        sx: { "& .MuiMenu-paper": { minWidth: menuMinWidth, maxHeight: 420, mt: -1 } },
        children
      }
    )
  ] });
}

// src/chat/ui/shell/fileInput.ts
function rejectionMessage(rejection, labels) {
  const { code, file, limit } = rejection;
  if (code === "too_many" && limit !== void 0) return labels.filesTooMany(limit);
  if (code === "wrong_type") return labels.fileWrongType(file.name);
  if (code === "too_large" && limit !== void 0) return labels.fileTooLarge(file.name, limit);
  if (code === "total_too_large" && limit !== void 0) return labels.filesTooLarge(limit);
  return rejection.reason;
}
function fileDropHandlers({ enabled, onFiles, onDragChange }) {
  return {
    onDragOver: (e) => {
      if (!enabled || !e.dataTransfer.types.includes("Files")) return;
      e.preventDefault();
      onDragChange(true);
    },
    // Moving onto a child fires a leave too; only leaving the area itself ends the highlight.
    onDragLeave: (e) => {
      if (e.relatedTarget instanceof Node && e.currentTarget.contains(e.relatedTarget)) return;
      onDragChange(false);
    },
    onDrop: (e) => {
      onDragChange(false);
      if (!enabled || !e.dataTransfer.files.length) return;
      e.preventDefault();
      onFiles([...e.dataTransfer.files]);
    }
  };
}
function ScopePicker() {
  const labels = useLabels();
  const { scope, groups, value, onChange } = useScopePicker();
  if (!scope.enabled) return null;
  const { selected, allSelected } = scope.summary;
  const summary = scope.status !== "ready" || allSelected ? labels.scopeAll : selected === 0 ? labels.scopeNone : labels.scopeSome(selected);
  return /* @__PURE__ */ jsxRuntime.jsx(
    ComposerPicker,
    {
      name: labels.scopeLabel,
      triggerLabel: summary,
      selectAllLabel: labels.scopeSelectAll,
      deselectAllLabel: labels.scopeDeselectAll,
      loading: scope.status === "loading",
      groups,
      value,
      onChange
    }
  );
}
function TooLongNotice() {
  const labels = useLabels();
  const { tooLong, maxChars } = useComposer();
  if (!tooLong || !maxChars) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { role: "alert", variant: "body2", sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.error[3] }), children: labels.messageTooLong(maxChars) });
}
function RejectedNotice() {
  const labels = useLabels();
  const [rejected, setRejected] = React35.useState(null);
  useChatEvent("warning", (w) => {
    if (w.code === "attachment_rejected" && Array.isArray(w.data)) setRejected(w.data);
  });
  React35.useEffect(() => {
    if (!rejected) return;
    const t = setTimeout(() => setRejected(null), 5e3);
    return () => clearTimeout(t);
  }, [rejected]);
  if (!rejected?.length) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { role: "alert", variant: "body2", sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.error[3] }), children: rejected.map((r) => rejectionMessage(r, labels)).join(" ") });
}
function SendOrStop() {
  const c = useComposerContext();
  const labels = useLabels();
  if (c.busy) {
    return /* @__PURE__ */ jsxRuntime.jsx(Composer.Cancel, { asChild: true, children: /* @__PURE__ */ jsxRuntime.jsx(IconButton, { size: "sm", variant: "secondary", "aria-label": labels.stop, children: /* @__PURE__ */ jsxRuntime.jsx(react.StopIcon, { weight: "fill" }) }) });
  }
  if (!c.canSend) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(Composer.Send, { asChild: true, children: /* @__PURE__ */ jsxRuntime.jsx(IconButton, { size: "sm", "aria-label": labels.send, children: /* @__PURE__ */ jsxRuntime.jsx(react.ArrowElbowDownLeftIcon, {}) }) });
}
function ComposerBody({ placement, input, menu, scopePicker, leadingActions, extraActions }) {
  const labels = useLabels();
  const docked = placement === "docked";
  const config = menu === false ? void 0 : scopePicker === false ? (builtIns) => {
    const withoutWorkflows = builtIns.filter((item) => item.id !== "workflows");
    return typeof menu === "function" ? menu(withoutWorkflows) : menu ?? withoutWorkflows;
  } : menu;
  const plus = menu === false ? /* @__PURE__ */ jsxRuntime.jsx(Composer.AttachmentInput, { asChild: true, children: /* @__PURE__ */ jsxRuntime.jsx(IconButton, { size: "sm", variant: "secondary", appearance: docked ? "contained" : "text", "aria-label": labels.attach, children: /* @__PURE__ */ jsxRuntime.jsx(react.PlusIcon, {}) }) }) : /* @__PURE__ */ jsxRuntime.jsx(ComposerMenu, { menu: config, appearance: docked ? "contained" : "text" });
  const pill = scopePicker === void 0 ? menu === false ? /* @__PURE__ */ jsxRuntime.jsx(ScopePicker, {}) : null : scopePicker || null;
  const field = /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Stack, { direction: "row", sx: { flexWrap: "wrap", gap: 1, "&:empty": { display: "none" } }, children: /* @__PURE__ */ jsxRuntime.jsx(ComposerAttachmentRow, { menu: menu === false ? void 0 : config }) }),
    input
  ] });
  if (docked) {
    return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { direction: "row", spacing: 1.5, sx: { alignItems: "flex-end", p: 1 }, children: [
      plus,
      /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { sx: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 1, "& textarea": { py: "5px" } }, children: field }),
      pill || leadingActions || extraActions ? /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { direction: "row", spacing: 1, sx: { alignItems: "center", flexShrink: 0 }, children: [
        pill,
        leadingActions,
        extraActions
      ] }) : null,
      /* @__PURE__ */ jsxRuntime.jsx(SendOrStop, {})
    ] });
  }
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { sx: { display: "flex", flexDirection: "column", gap: 1.5, px: 1.5, pt: 1, pb: 0.5 }, children: field }),
    /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { sx: { px: 1, pb: 1 }, children: /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { direction: "row", spacing: 1, sx: { alignItems: "center", minHeight: 32 }, children: [
      plus,
      pill,
      leadingActions,
      /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { sx: { flex: 1 } }),
      extraActions,
      /* @__PURE__ */ jsxRuntime.jsx(SendOrStop, {})
    ] }) })
  ] });
}
function ComposerAttachmentRow({ menu }) {
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(Composer.Attachments, { children: (a, remove) => /* @__PURE__ */ jsxRuntime.jsx(
      FileCard,
      {
        name: a.name,
        size: a.size,
        contentType: a.contentType,
        status: a.status,
        progress: a.progress,
        error: a.error,
        onRemove: remove
      },
      a.id
    ) }),
    /* @__PURE__ */ jsxRuntime.jsx(ComposerChosen, { menu })
  ] });
}
var ROWS = {
  welcome: { min: 3, max: 18 },
  docked: { min: 1, max: 8 }
};
function ChatComposer({
  placement = "docked",
  placeholder,
  menu,
  leadingActions,
  extraActions,
  scopePicker,
  footer,
  minRows = ROWS[placement].min,
  maxRows = ROWS[placement].max,
  autoFocus
}) {
  const labels = useLabels();
  const [dragging, setDragging] = React35.useState(false);
  const hintId = React35.useId();
  const shown = typeof footer === "function" ? footer(placement) : footer;
  return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(Composer.Root, { asChild: true, children: /* @__PURE__ */ jsxRuntime.jsx(DropZone, { onDragChange: setDragging, children: /* @__PURE__ */ jsxRuntime.jsx(
      chunkYUVSZDAL_js.Box,
      {
        "data-placement": placement,
        sx: (t) => ({
          display: "flex",
          flexDirection: "column",
          gap: 0.25,
          borderRadius: `${chunkYUVSZDAL_js.radius.sm}px`,
          border: "1px solid",
          overflow: "hidden",
          transition: "border-color 120ms ease, box-shadow 160ms ease",
          ...chunkYUVSZDAL_js.mode(t, {
            backgroundColor: chunkYUVSZDAL_js.surface.layers.card1,
            borderColor: dragging ? chunkYUVSZDAL_js.border.primary.focus : chunkYUVSZDAL_js.border.layers.card3,
            boxShadow: chunkYUVSZDAL_js.composerGlow.rest
          }),
          "&:focus-within": chunkYUVSZDAL_js.mode(t, { boxShadow: chunkYUVSZDAL_js.composerGlow.active }),
          "& textarea": {
            display: "block",
            width: "100%",
            border: 0,
            outline: 0,
            p: 0,
            m: 0,
            background: "transparent",
            fontFamily: "inherit",
            ...t.typography.body0,
            ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b1 }),
            // Past `maxRows` the text scrolls inside the card, on a slim bar rather than the
            // platform's full-width one.
            scrollbarWidth: "thin",
            ...chunkYUVSZDAL_js.mode(t, { scrollbarColor: { light: `${chunkYUVSZDAL_js.border.default.default.light} transparent`, dark: `${chunkYUVSZDAL_js.border.default.default.dark} transparent` } }),
            "&::-webkit-scrollbar": { width: 8 },
            "&::-webkit-scrollbar-thumb": { borderRadius: 100, ...chunkYUVSZDAL_js.mode(t, { backgroundColor: chunkYUVSZDAL_js.border.default.default }) }
          },
          "& textarea::placeholder": { opacity: 1, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default["placeholder on-color"] }) },
          "& textarea:disabled": { cursor: "not-allowed" }
        }),
        children: /* @__PURE__ */ jsxRuntime.jsx(
          ComposerBody,
          {
            placement,
            menu,
            scopePicker,
            leadingActions,
            extraActions,
            input: /* @__PURE__ */ jsxRuntime.jsx(jsxRuntime.Fragment, { children: /* @__PURE__ */ jsxRuntime.jsx(
              Composer.Input,
              {
                placeholder: placeholder ?? (placement === "welcome" ? labels.welcomePlaceholder : void 0),
                minRows,
                maxRows,
                autoFocus,
                "aria-describedby": hintId
              }
            ) })
          }
        )
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntime.jsxs(
      chunkYUVSZDAL_js.Box,
      {
        id: hintId,
        sx: { mt: 1.5, display: "flex", flexDirection: "column", gap: 0.5, alignItems: "center", "&:empty": { display: "none" } },
        children: [
          /* @__PURE__ */ jsxRuntime.jsx(RejectedNotice, {}),
          /* @__PURE__ */ jsxRuntime.jsx(TooLongNotice, {}),
          typeof shown === "string" ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body2", component: "p", sx: (t) => ({ m: 0, textAlign: "center", ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b2 }) }), children: shown }) : shown
        ]
      }
    )
  ] });
}
var DropZone = React35.forwardRef(function DropZone2({ children, onDragChange, ...props }, ref) {
  const c = useComposerContext();
  return /* @__PURE__ */ jsxRuntime.jsx(
    chunkYUVSZDAL_js.Box,
    {
      component: "form",
      ref,
      noValidate: true,
      ...props,
      ...fileDropHandlers({ enabled: c.attachmentsEnabled, onFiles: c.addFiles, onDragChange }),
      children
    }
  );
});
var DEFAULT_ANCHOR_ORIGIN = {
  vertical: "top",
  horizontal: "right"
};
var DEFAULT_AUTO_HIDE_MS = 5e3;
var DEFAULT_TITLES = {
  success: "Success",
  error: "Error",
  warning: "Warning",
  info: "Heads up"
};
var MIN_WIDTH_PX = 288;
var MAX_WIDTH_PX = 440;
function slideFrom(direction) {
  function SnackbarSlide(props) {
    return /* @__PURE__ */ jsxRuntime.jsx(material.Slide, { ...props, direction });
  }
  SnackbarSlide.displayName = `SnackbarSlide(${direction})`;
  return SnackbarSlide;
}
var SLIDE_TRANSITIONS = {
  down: slideFrom("down"),
  left: slideFrom("left"),
  right: slideFrom("right"),
  up: slideFrom("up")
};
function transitionFor(anchorOrigin) {
  if (anchorOrigin.horizontal === "center") {
    return anchorOrigin.vertical === "top" ? SLIDE_TRANSITIONS.down : SLIDE_TRANSITIONS.up;
  }
  return anchorOrigin.horizontal === "right" ? SLIDE_TRANSITIONS.left : SLIDE_TRANSITIONS.right;
}
var StyledSnackbar = styles.styled(material.Snackbar)({
  minWidth: MIN_WIDTH_PX,
  maxWidth: MAX_WIDTH_PX,
  "& .MuiAlert-root": {
    // The Alert is the whole visible surface, so it takes the width the
    // root was given rather than shrinking to its text inside it.
    width: "100%",
    // The shadow goes here rather than on `Alert` itself: `floating` is
    // a colour treatment, and depth is the separate job of lifting a
    // toast off whatever page content it happens to cover. `medium` is
    // the token for floating surfaces, and what Menu and Tooltip use.
    boxShadow: chunkYUVSZDAL_js.elevation.medium
  }
});
var Snackbar = React35__namespace.forwardRef(
  ({
    severity = "info",
    message,
    title,
    action,
    dismissible = true,
    autoHideDuration = DEFAULT_AUTO_HIDE_MS,
    anchorOrigin = DEFAULT_ANCHOR_ORIGIN,
    onClose,
    slots,
    ...rest
  }, ref) => {
    const handleAlertClose = React35__namespace.useCallback(
      (event) => {
        onClose?.(event, "dismiss");
      },
      [onClose]
    );
    const isDismissible = dismissible && onClose !== void 0;
    const resolvedTitle = title !== void 0 ? title : DEFAULT_TITLES[severity];
    const composedAction = action !== void 0 && isDismissible ? /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { direction: "row", spacing: 0.5, sx: { alignItems: "center" }, children: [
      action,
      /* @__PURE__ */ jsxRuntime.jsx(
        IconButton,
        {
          appearance: "text",
          variant: "secondary",
          size: "sm",
          "aria-label": "Dismiss",
          onClick: handleAlertClose,
          sx: { color: "inherit" },
          children: /* @__PURE__ */ jsxRuntime.jsx(AlertCloseIcon, {})
        }
      )
    ] }) : action;
    return /* @__PURE__ */ jsxRuntime.jsx(
      StyledSnackbar,
      {
        ref,
        anchorOrigin,
        autoHideDuration,
        onClose,
        slots: { transition: transitionFor(anchorOrigin), ...slots },
        ...rest,
        children: /* @__PURE__ */ jsxRuntime.jsx(
          Alert,
          {
            severity,
            floating: true,
            title: resolvedTitle,
            action: composedAction,
            onClose: isDismissible && action === void 0 ? handleAlertClose : void 0,
            children: message
          }
        )
      }
    );
  }
);
Snackbar.displayName = "Snackbar";
var StyledSelect = styles.styled(material.TextField, {
  shouldForwardProp: (prop) => prop !== "neofloStatus" && prop !== "neofloSize"
})(({ theme, neofloStatus, neofloSize }) => {
  const styles = outlinedFieldStyles(theme, {
    status: neofloStatus,
    size: neofloSize
  });
  const root = styles["& .MuiOutlinedInput-root"];
  const tone = neofloStatus ? fieldStatusInk[neofloStatus] : void 0;
  return {
    ...styles,
    // MUI opens the menu only from a press on the value slot, and closes it
    // again on a release outside that slot's box. So the slot must be the
    // whole field: the root's padding moves onto it, and the caret sits over
    // its right end with MUI's own `pointer-events: none`, letting a press on
    // the caret or the field's edge land on the slot. Laid out beside the
    // slot, as it once was, the caret and the padding opened nothing.
    "& .MuiOutlinedInput-root": {
      ...root,
      paddingBlock: 0,
      paddingInline: 0,
      cursor: "pointer",
      "&.Mui-disabled": {
        ...root["&.Mui-disabled"],
        cursor: "default"
      }
    },
    // The field's own insets, plus room at the end for the caret and the
    // gap before it, so a long value stops short of the caret. Three
    // classes because MUI's own end padding (32px) uses three of its own
    // and is inserted after this sheet: at equal weight it won.
    "& .MuiSelect-select.MuiSelect-select.MuiSelect-select": {
      boxSizing: "border-box",
      paddingBlock: fieldBlockPadding(neofloSize),
      paddingLeft: FIELD_INSET_INLINE_PX,
      paddingRight: FIELD_INSET_INLINE_PX + ADORNMENT_GLYPH_PX + FIELD_GAP_PX,
      minHeight: "auto",
      display: "flex",
      alignItems: "center"
    },
    // Centred by `top` rather than a transform, which MUI's 180deg
    // open-state rotation already uses.
    "& .MuiSelect-icon": {
      position: "absolute",
      top: `calc(50% - ${ADORNMENT_GLYPH_PX / 2}px)`,
      right: FIELD_INSET_INLINE_PX,
      width: ADORNMENT_GLYPH_PX,
      height: ADORNMENT_GLYPH_PX,
      ...chunkYUVSZDAL_js.paired(theme, { color: tone ? tone.glyph : fieldInk.glyph }),
      "&.Mui-disabled": chunkYUVSZDAL_js.paired(theme, { color: fieldInk.disabledGlyph })
    }
  };
});
var Select = React35__namespace.forwardRef(
  ({
    status,
    size = "md",
    value,
    defaultValue,
    onChange,
    children,
    multiple,
    renderValue,
    ...rest
  }, ref) => {
    return /* @__PURE__ */ jsxRuntime.jsx(
      StyledSelect,
      {
        ref,
        select: true,
        variant: "outlined",
        error: status === "error",
        neofloStatus: status,
        neofloSize: size,
        value,
        defaultValue,
        onChange,
        slotProps: {
          inputLabel: { shrink: true, disableAnimation: true },
          select: { IconComponent: react.CaretDownIcon, multiple, renderValue }
        },
        ...rest,
        children
      }
    );
  }
);
Select.displayName = "Select";
function GroupLabel({ id, label, required }) {
  return /* @__PURE__ */ jsxRuntime.jsxs(
    chunkYUVSZDAL_js.Typography,
    {
      id,
      variant: "body2",
      component: "div",
      sx: (t) => ({ mb: 0.5, fontWeight: chunkYUVSZDAL_js.fontWeights.medium, letterSpacing: "-0.01em", ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b1 }) }),
      children: [
        label,
        required ? /* @__PURE__ */ jsxRuntime.jsx(
          chunkYUVSZDAL_js.Box,
          {
            component: "span",
            "aria-hidden": true,
            sx: (t) => ({ ml: 0.5, fontWeight: chunkYUVSZDAL_js.fontWeights.regular, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.error[3] }) }),
            children: "*"
          }
        ) : null
      ]
    }
  );
}
function RadioField({ field, value, onChange, disabled }) {
  const labelId = React35.useId();
  return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { children: [
    /* @__PURE__ */ jsxRuntime.jsx(GroupLabel, { id: labelId, label: field.label, required: field.required }),
    /* @__PURE__ */ jsxRuntime.jsx(
      RadioGroup,
      {
        "aria-labelledby": labelId,
        "aria-required": field.required || void 0,
        name: field.id,
        value: typeof value === "string" ? value : "",
        onChange: (_, next) => onChange(next),
        children: field.options.map((o) => /* @__PURE__ */ jsxRuntime.jsx(Radio, { value: o.id, label: o.label, disabled }, o.id))
      }
    )
  ] });
}
function CheckboxesField({ field, value, onChange, disabled }) {
  const labelId = React35.useId();
  const checked = Array.isArray(value) ? value : [];
  return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { role: "group", "aria-labelledby": labelId, children: [
    /* @__PURE__ */ jsxRuntime.jsx(GroupLabel, { id: labelId, label: field.label, required: field.required }),
    /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Stack, { children: field.options.map((o) => /* @__PURE__ */ jsxRuntime.jsx(
      Checkbox,
      {
        label: o.label,
        checked: checked.includes(o.id),
        disabled,
        onChange: (_, on) => onChange(on ? [...checked, o.id] : checked.filter((id) => id !== o.id))
      },
      o.id
    )) })
  ] });
}
function SelectField({ field, value, onChange, disabled }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    Select,
    {
      label: field.label,
      required: field.required,
      value: typeof value === "string" ? value : "",
      onChange: (e) => onChange(String(e.target.value)),
      disabled,
      fullWidth: true,
      children: field.options.map((o) => /* @__PURE__ */ jsxRuntime.jsx(MenuItem2, { value: o.id, children: o.label }, o.id))
    }
  );
}
function TextAnswerField({ field, value, onChange, disabled }) {
  const multiline = field.multiline !== false;
  return /* @__PURE__ */ jsxRuntime.jsx(
    TextField,
    {
      label: field.label,
      required: field.required,
      placeholder: field.placeholder,
      maxLength: field.maxLength,
      value: typeof value === "string" ? value : "",
      onChange: (e) => onChange(e.target.value),
      disabled,
      multiline,
      minRows: multiline ? 4 : void 0,
      fullWidth: true
    }
  );
}
function FeedbackFieldView({ field, ...props }) {
  if (field.type === "text") return /* @__PURE__ */ jsxRuntime.jsx(TextAnswerField, { field, ...props });
  if (field.type === "radio") return /* @__PURE__ */ jsxRuntime.jsx(RadioField, { field, ...props });
  if (field.type === "checkboxes") return /* @__PURE__ */ jsxRuntime.jsx(CheckboxesField, { field, ...props });
  return /* @__PURE__ */ jsxRuntime.jsx(SelectField, { field, ...props });
}

// src/chat/ui/feedback/form.ts
var FEEDBACK_MAX_FILES = 5;
function defaultFeedbackForm(issueTypes, labels) {
  const fields = [];
  if (issueTypes.length) {
    fields.push({ type: "select", id: "issueType", label: labels.feedbackIssueLabel, options: [...issueTypes] });
  }
  fields.push({ type: "text", id: "details", label: labels.feedbackDetailsLabel });
  return { fields };
}
function takesFiles(field) {
  const { picker, drop, paste } = field.inputs ?? {};
  return picker !== false || drop !== false || paste !== false;
}
function shownFields(form) {
  let seenFiles = false;
  return form.fields.filter((field) => {
    if (field.type !== "files") return true;
    if (seenFiles) return false;
    seenFiles = true;
    return takesFiles(field);
  });
}
function filesFieldOf(form) {
  return shownFields(form).find((f) => f.type === "files");
}
function answered(answer) {
  return Array.isArray(answer) ? answer.length > 0 : typeof answer === "string" && answer.trim() !== "";
}
function canSubmit(form, answers, files) {
  return shownFields(form).every((field) => {
    if (field.type === "files") return files.every((f) => f.status === "ready") && (!field.required || files.length > 0);
    return !field.required || answered(answers[field.id]);
  });
}
function feedbackValues(form, answers, files) {
  const out = {};
  let filesField;
  for (const field of shownFields(form)) {
    const answer = answers[field.id];
    if (field.type === "files") filesField = field;
    else if (field.type === "checkboxes") {
      const ids = field.options.map((o) => o.id).filter((id) => Array.isArray(answer) && answer.includes(id));
      if (ids.length) out[field.id] = ids;
    } else if (typeof answer === "string" && answer.trim()) {
      out[field.id] = field.type === "text" ? answer.trim() : answer;
    }
  }
  const values = { answers: out };
  if (filesField && files.length) {
    if (filesField.upload) {
      const attachments = files.flatMap((f) => f.attachment ? [f.attachment] : []);
      if (attachments.length) values.attachments = attachments;
    } else {
      values.files = files.map((f) => f.file);
    }
  }
  return values;
}
function FeedbackFiles({ field, entries, rejected, disabled, onAdd, onRemove }) {
  const labels = useLabels();
  const input = React35.useRef(null);
  const maxFiles = field.maxFiles ?? FEEDBACK_MAX_FILES;
  const hint = labels.feedbackAttachHint({ accept: field.accept, maxFiles, maxSize: field.maxSize, maxTotalSize: field.maxTotalSize });
  const quiet = (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 });
  return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { spacing: 1, children: [
    field.inputs?.picker !== false ? /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { children: [
      /* @__PURE__ */ jsxRuntime.jsx(
        "input",
        {
          ref: input,
          type: "file",
          hidden: true,
          multiple: maxFiles > 1,
          accept: field.accept,
          onChange: (e) => {
            const files = e.target.files ? [...e.target.files] : [];
            e.target.value = "";
            if (files.length) onAdd(files);
          }
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(
        Button,
        {
          variant: "secondary",
          appearance: "outline",
          startIcon: /* @__PURE__ */ jsxRuntime.jsx(react.PaperclipIcon, {}),
          disabled: disabled || entries.length >= maxFiles,
          onClick: () => input.current?.click(),
          children: field.label ?? labels.attach
        }
      )
    ] }) : /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body2", sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b1 }), children: field.label ?? labels.feedbackDropHere }),
    hint ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body2", sx: quiet, children: hint }) : null,
    entries.length ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Stack, { direction: "row", sx: { flexWrap: "wrap", gap: 1 }, children: entries.map((e) => /* @__PURE__ */ jsxRuntime.jsx(
      FileCard,
      {
        name: e.file.name,
        size: e.file.size,
        contentType: e.file.type,
        status: e.status,
        progress: e.progress,
        error: e.error,
        onRemove: disabled ? void 0 : () => onRemove(e.id)
      },
      e.id
    )) }) : null,
    rejected.length ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { role: "alert", children: rejected.map((r, i) => /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body2", sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.error[3] }), children: rejectionMessage(r, labels) }, `${r.file.name}-${i}`)) }) : null
  ] });
}
function FeedbackDialog(props) {
  const [session, setSession] = React35.useState(0);
  const [wasOpen, setWasOpen] = React35.useState(props.open);
  if (props.open !== wasOpen) {
    setWasOpen(props.open);
    if (props.open) setSession((n) => n + 1);
  }
  return /* @__PURE__ */ jsxRuntime.jsx(FeedbackSession, { ...props }, session);
}
function FeedbackSession({ open, form, onSubmit, onClose, icon: icon2 }) {
  const labels = useLabels();
  const [answers, setAnswers] = React35.useState({});
  const [entries, setEntries] = React35.useState([]);
  const [rejected, setRejected] = React35.useState([]);
  const [sending, setSending] = React35.useState(false);
  const [failed, setFailed] = React35.useState(false);
  const [dragging, setDragging] = React35.useState(false);
  const fields = shownFields(form);
  const filesField = filesFieldOf(form);
  const live = React35.useRef({ entries, filesField, sent: false, cleaned: false });
  live.current.entries = entries;
  live.current.filesField = filesField;
  const uploads = React35.useRef(/* @__PURE__ */ new Map());
  const cleanUp = React35.useCallback(() => {
    const l = live.current;
    if (l.sent || l.cleaned) return;
    l.cleaned = true;
    for (const controller of uploads.current.values()) controller.abort();
    uploads.current.clear();
    const discard = l.filesField?.discard;
    if (discard) {
      for (const e of l.entries) if (e.attachment) discard(e.attachment);
    }
  }, []);
  React35.useEffect(() => {
    if (!open) cleanUp();
  }, [open, cleanUp]);
  React35.useEffect(() => {
    live.current.cleaned = false;
    return cleanUp;
  }, [cleanUp]);
  const update = (id, patch) => setEntries((list) => list.map((e) => e.id === id ? { ...e, ...patch } : e));
  const addFiles = (files) => {
    if (!filesField || sending) return;
    const current = live.current.entries.map((e) => chunkDEG3CCYD_js.pickedFile(e.file));
    const checked = chunkDEG3CCYD_js.checkFiles(files, { ...filesField, maxFiles: filesField.maxFiles ?? FEEDBACK_MAX_FILES }, current);
    setRejected(checked.rejected);
    if (!checked.accepted.length) return;
    const { upload, discard } = filesField;
    const added = checked.accepted.map(
      (file) => ({ id: chunkDEG3CCYD_js.uid("fb_"), file, status: upload ? "uploading" : "ready", progress: 0 })
    );
    live.current.entries = [...live.current.entries, ...added];
    setEntries((list) => [...list, ...added]);
    if (!upload) return;
    for (const entry of added) {
      const controller = new AbortController();
      uploads.current.set(entry.id, controller);
      Promise.resolve().then(
        () => upload(entry.file, {
          signal: controller.signal,
          onProgress: (p) => {
            if (!controller.signal.aborted) update(entry.id, { progress: Math.max(0, Math.min(1, Number(p) || 0)) });
          }
        })
      ).then((attachment) => {
        if (controller.signal.aborted) discard?.(attachment);
        else update(entry.id, { status: "ready", progress: 1, attachment });
      }).catch((error) => {
        if (!controller.signal.aborted) update(entry.id, { status: "error", error: chunkDEG3CCYD_js.toErrorInfo(error).message });
      }).finally(() => uploads.current.delete(entry.id));
    }
  };
  const removeFile = (id) => {
    const entry = live.current.entries.find((e) => e.id === id);
    uploads.current.get(id)?.abort();
    uploads.current.delete(id);
    if (entry?.attachment) filesField?.discard?.(entry.attachment);
    live.current.entries = live.current.entries.filter((e) => e.id !== id);
    setEntries((list) => list.filter((e) => e.id !== id));
  };
  const close = () => {
    if (!sending) onClose();
  };
  const ready = canSubmit(form, answers, entries);
  const submit = async () => {
    if (!ready || sending) return;
    setSending(true);
    setFailed(false);
    live.current.sent = true;
    try {
      await onSubmit(feedbackValues(form, answers, entries));
    } catch {
      live.current.sent = false;
      setSending(false);
      setFailed(true);
      return;
    }
    onClose();
  };
  const takes = (input) => Boolean(filesField) && filesField?.inputs?.[input] !== false && !sending;
  const onPaste = (e) => {
    if (!takes("paste")) return;
    const files = [...e.clipboardData.files];
    if (!files.length) return;
    e.preventDefault();
    addFiles(files);
  };
  return /* @__PURE__ */ jsxRuntime.jsxs(Dialog, { open, onClose: close, maxWidth: "xs", fullWidth: true, children: [
    /* @__PURE__ */ jsxRuntime.jsx(DialogTitle, { icon: icon2 ?? /* @__PURE__ */ jsxRuntime.jsx(react.ThumbsDownIcon, {}), onClose: close, slotProps: { closeButton: { disabled: sending } }, children: form.title ?? labels.feedbackDialogTitle }),
    /* @__PURE__ */ jsxRuntime.jsx(DialogContent, { children: /* @__PURE__ */ jsxRuntime.jsxs(
      chunkYUVSZDAL_js.Box,
      {
        ...fileDropHandlers({ enabled: takes("drop"), onFiles: addFiles, onDragChange: setDragging }),
        onPaste,
        sx: { position: "relative" },
        children: [
          /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { spacing: 2, children: [
            fields.map(
              (field) => field.type === "files" ? /* @__PURE__ */ jsxRuntime.jsx(
                FeedbackFiles,
                {
                  field,
                  entries,
                  rejected,
                  disabled: sending,
                  onAdd: addFiles,
                  onRemove: removeFile
                },
                field.id
              ) : /* @__PURE__ */ jsxRuntime.jsx(
                FeedbackFieldView,
                {
                  field,
                  value: answers[field.id],
                  onChange: (value) => setAnswers((a) => ({ ...a, [field.id]: value })),
                  disabled: sending
                },
                field.id
              )
            ),
            failed ? /* @__PURE__ */ jsxRuntime.jsx(Alert, { severity: "error", title: labels.feedbackFailedTitle, children: labels.feedbackFailedMessage }) : null,
            form.hint ?? labels.feedbackHint ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body2", sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 }), children: form.hint ?? labels.feedbackHint }) : null
          ] }),
          dragging ? /* @__PURE__ */ jsxRuntime.jsx(DropOverlay, { label: labels.feedbackDropHere }) : null
        ]
      }
    ) }),
    /* @__PURE__ */ jsxRuntime.jsxs(DialogActions, { children: [
      /* @__PURE__ */ jsxRuntime.jsx(Button, { variant: "secondary", appearance: "outline", onClick: close, disabled: sending, children: labels.cancel }),
      /* @__PURE__ */ jsxRuntime.jsx(Button, { onClick: () => void submit(), disabled: !ready, loading: sending, children: form.submitLabel ?? labels.submit })
    ] })
  ] });
}
function DropOverlay({ label }) {
  return /* @__PURE__ */ jsxRuntime.jsx(
    chunkYUVSZDAL_js.Box,
    {
      "aria-hidden": true,
      sx: (t) => ({
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: `${chunkYUVSZDAL_js.radius.sm}px`,
        border: "2px dashed",
        pointerEvents: "none",
        ...chunkYUVSZDAL_js.mode(t, { borderColor: chunkYUVSZDAL_js.border.primary.focus, backgroundColor: chunkYUVSZDAL_js.surface.layers.card1, color: chunkYUVSZDAL_js.text.default.b1 })
      }),
      children: /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body2", children: label })
    }
  );
}
var TurnActionButton = React35.forwardRef(function TurnActionButton2({ label, pressed, children, ...props }, ref) {
  return /* @__PURE__ */ jsxRuntime.jsx(Tooltip, { title: label, children: /* @__PURE__ */ jsxRuntime.jsx(
    chunkYUVSZDAL_js.Box,
    {
      component: "button",
      ref,
      type: "button",
      "aria-label": label,
      "aria-pressed": pressed,
      ...props,
      sx: (t) => ({
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        p: 0.5,
        m: 0,
        border: 0,
        borderRadius: `${chunkYUVSZDAL_js.radius.xs}px`,
        background: "transparent",
        cursor: "pointer",
        "& svg": { width: 14, height: 14 },
        ...chunkYUVSZDAL_js.mode(t, { color: pressed ? chunkYUVSZDAL_js.icon.default.b1 : chunkYUVSZDAL_js.icon.default.b2 }),
        "&:hover": chunkYUVSZDAL_js.mode(t, { backgroundColor: chunkYUVSZDAL_js.surface.default.default, color: chunkYUVSZDAL_js.icon.default.b1 }),
        "&:focus-visible": { outline: "2px solid", outlineOffset: 0, ...chunkYUVSZDAL_js.mode(t, { outlineColor: chunkYUVSZDAL_js.border.primary.focus }) }
      }),
      children
    }
  ) });
});

// src/chat/ui/shell/turnActionsOptions.ts
function formFor(options, rating, labels) {
  const configured = options ? options.feedbackForms?.[rating] : void 0;
  if (configured === false) return false;
  if (configured) {
    return { ...configured, title: configured.title ?? (rating === "good" ? labels.feedbackGoodDialogTitle : labels.feedbackDialogTitle) };
  }
  return rating === "good" ? false : defaultFeedbackForm(options && options.feedbackIssueTypes || [], labels);
}
function legacyAnswers(answers) {
  const { issueType, details } = answers;
  return {
    ...typeof issueType === "string" ? { issueType } : {},
    ...typeof details === "string" ? { details } : {}
  };
}
var TurnActionsContext = React35.createContext(null);
var RATINGS_KEY = "feedback.ratings";
var givenSinceLoad = /* @__PURE__ */ new WeakMap();
function useNow() {
  const [now, setNow] = React35.useState(() => /* @__PURE__ */ new Date());
  React35.useEffect(() => {
    const id = setInterval(() => setNow(/* @__PURE__ */ new Date()), 6e4);
    return () => clearInterval(id);
  }, []);
  return now;
}
function TurnActionsProvider({ options = {}, children }) {
  const labels = useLabels();
  const now = useNow();
  const [ratings, setRatings] = usePreference(RATINGS_KEY, {});
  const { runtime } = useChatContext();
  const [given, setGiven] = React35.useState(() => givenSinceLoad.get(runtime) ?? {});
  const [toast, setToast] = React35.useState(null);
  const [asking, setAsking] = React35.useState(null);
  const [open, setOpen] = React35.useState(false);
  const conversationId = useThread((s) => s.conversationId);
  const onFeedback = options ? options.onFeedback : void 0;
  const ratingOf = options ? options.ratingOf : void 0;
  const remember2 = React35.useCallback(
    (messageId, rating) => {
      const entries = Object.entries({ ...ratings, [messageId]: rating }).slice(-200);
      setRatings(Object.fromEntries(entries));
      const next = { ...givenSinceLoad.get(runtime), [messageId]: rating };
      givenSinceLoad.set(runtime, next);
      setGiven(next);
    },
    [ratings, setRatings, runtime]
  );
  const ratingFor = React35.useCallback(
    (message) => given[message.id] ?? ratingOf?.(message) ?? ratings[message.id],
    [given, ratingOf, ratings]
  );
  const value = React35.useMemo(() => {
    const send = (feedback) => {
      if (!onFeedback) return;
      remember2(feedback.messageId, feedback.rating);
      let result;
      try {
        result = onFeedback(feedback);
      } catch (error) {
        result = Promise.reject(error);
      }
      Promise.resolve(result).then(
        () => setToast("thanks"),
        () => setToast("failed")
      );
    };
    return {
      options,
      now,
      ratingFor,
      rate: (message, rating) => {
        if (!onFeedback) return;
        if (formFor(options, rating, labels) !== false) {
          setAsking({ message, rating });
          setOpen(true);
          return;
        }
        if (ratingFor(message) === rating) return;
        send({ rating, messageId: message.id, conversationId, runId: message.runId });
      }
    };
  }, [options, now, onFeedback, ratingFor, remember2, labels, conversationId]);
  const submit = async ({ answers, files, attachments }) => {
    if (!asking || !onFeedback) return;
    const { message, rating } = asking;
    await onFeedback({
      rating,
      messageId: message.id,
      conversationId,
      runId: message.runId,
      ...Object.keys(answers).length ? { answers } : {},
      ...files ? { files } : {},
      ...attachments ? { attachments } : {},
      ...legacyAnswers(answers)
    });
    remember2(message.id, rating);
    setToast("thanks");
  };
  const form = asking ? formFor(options, asking.rating, labels) : false;
  return /* @__PURE__ */ jsxRuntime.jsxs(TurnActionsContext.Provider, { value, children: [
    children,
    onFeedback ? /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
      asking && form ? /* @__PURE__ */ jsxRuntime.jsx(
        FeedbackDialog,
        {
          open,
          form,
          onSubmit: submit,
          onClose: () => setOpen(false),
          icon: asking.rating === "good" ? /* @__PURE__ */ jsxRuntime.jsx(react.ThumbsUpIcon, {}) : /* @__PURE__ */ jsxRuntime.jsx(react.ThumbsDownIcon, {})
        }
      ) : null,
      /* @__PURE__ */ jsxRuntime.jsx(
        Snackbar,
        {
          open: toast !== null,
          onClose: () => setToast(null),
          severity: toast === "failed" ? "error" : "info",
          title: toast === "failed" ? labels.feedbackFailedTitle : labels.feedbackThanksTitle,
          message: toast === "failed" ? labels.feedbackFailedMessage : labels.feedbackThanksMessage,
          anchorOrigin: { vertical: "top", horizontal: "right" },
          autoHideDuration: 4e3
        }
      )
    ] }) : null
  ] });
}
function blockText(message, registry) {
  return messageText(message, (block) => {
    const def = registry.resolve(block.data);
    if (!def?.toText) return void 0;
    try {
      return def.toText(def.parse ? def.parse(block.data, block) : block.data, block);
    } catch {
      return void 0;
    }
  });
}
function CopyAction({ message }) {
  const labels = useLabels();
  const { registry } = useChatContext();
  const [copied, setCopied] = React35.useState(false);
  const value = blockText(message, registry);
  if (!value || typeof navigator === "undefined" || !navigator.clipboard) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(
    TurnActionButton,
    {
      label: copied ? labels.copied : labels.copy,
      onClick: () => {
        void navigator.clipboard.writeText(value).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        });
      },
      children: copied ? /* @__PURE__ */ jsxRuntime.jsx(react.CheckIcon, {}) : /* @__PURE__ */ jsxRuntime.jsx(react.CopyIcon, {})
    }
  );
}
function TurnActions({ message }) {
  const labels = useLabels();
  const ctx = React35.useContext(TurnActionsContext);
  const options = ctx?.options ?? {};
  const { send } = useChatActions();
  const state = useThread(
    (s) => {
      const index = s.messages.findIndex((m) => m.id === message.id);
      const newest = s.messages.slice(index + 1).every((m) => m.role !== "assistant");
      const question2 = [...s.messages.slice(0, index)].reverse().find((m) => m.role === "user");
      return { newest, idle: s.run.status === "idle" || s.run.status === "error", question: question2 };
    },
    (a, b) => a.newest === b.newest && a.idle === b.idle && a.question === b.question
  );
  if (options === false) return null;
  const rating = ctx?.ratingFor(message);
  const retry = options.retry ?? true;
  const question = state.question ? messageText(state.question) : "";
  const now = ctx?.now ?? /* @__PURE__ */ new Date();
  const when = options.timestamp === false ? "" : labels.timeAgo(new Date(message.createdAt), now);
  const hover = options.visibility === "hover" && !state.newest;
  return /* @__PURE__ */ jsxRuntime.jsxs(
    chunkYUVSZDAL_js.Stack,
    {
      direction: "row",
      spacing: 1.25,
      className: hover ? "acu-turn-actions" : void 0,
      sx: { alignItems: "center", ml: -0.5 },
      children: [
        /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { direction: "row", sx: { alignItems: "center" }, children: [
          options.onFeedback && ctx ? /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
            /* @__PURE__ */ jsxRuntime.jsx(TurnActionButton, { label: labels.feedbackGood, pressed: rating === "good", onClick: () => ctx.rate(message, "good"), children: /* @__PURE__ */ jsxRuntime.jsx(react.ThumbsUpIcon, { weight: rating === "good" ? "fill" : "regular" }) }),
            /* @__PURE__ */ jsxRuntime.jsx(TurnActionButton, { label: labels.feedbackBad, pressed: rating === "bad", onClick: () => ctx.rate(message, "bad"), children: /* @__PURE__ */ jsxRuntime.jsx(react.ThumbsDownIcon, { weight: rating === "bad" ? "fill" : "regular" }) })
          ] }) : null,
          options.copy !== false ? /* @__PURE__ */ jsxRuntime.jsx(CopyAction, { message }) : null,
          retry && state.newest && state.idle && (typeof retry === "function" || question) ? /* @__PURE__ */ jsxRuntime.jsx(
            TurnActionButton,
            {
              label: labels.askAgain,
              onClick: () => typeof retry === "function" ? retry(message) : void send(question).catch(() => void 0),
              children: /* @__PURE__ */ jsxRuntime.jsx(react.ArrowClockwiseIcon, {})
            }
          ) : null,
          options.extra?.(message)
        ] }),
        when ? /* @__PURE__ */ jsxRuntime.jsxs(
          chunkYUVSZDAL_js.Typography,
          {
            variant: "caption",
            component: "span",
            sx: (t) => ({ display: "inline-flex", gap: 1.25, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.subtle }) }),
            children: [
              /* @__PURE__ */ jsxRuntime.jsx("span", { "aria-hidden": true, children: "\u2022" }),
              /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "time", dateTime: message.createdAt, children: when })
            ]
          }
        ) : null
      ]
    }
  );
}
var BUSY3 = /* @__PURE__ */ new Set(["submitting", "streaming", "cancelling"]);
function UserTurn({ message }) {
  const body = messageText(message);
  return /* @__PURE__ */ jsxRuntime.jsx(Message.Root, { asChild: true, children: /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { sx: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 1 }, children: [
    message.attachments?.length ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Stack, { direction: "row", sx: { flexWrap: "wrap", gap: 1, justifyContent: "flex-end" }, children: message.attachments.map((a, i) => /* @__PURE__ */ jsxRuntime.jsx(AttachmentCard, { attachment: a }, `${a.url}:${i}`)) }) : null,
    body ? /* @__PURE__ */ jsxRuntime.jsx(
      chunkYUVSZDAL_js.Box,
      {
        sx: (t) => ({
          maxWidth: "min(70%, 510px)",
          px: 1.5,
          py: 1,
          borderRadius: `${chunkYUVSZDAL_js.radius.sm}px`,
          whiteSpace: "pre-wrap",
          overflowWrap: "anywhere",
          ...chunkYUVSZDAL_js.mode(t, {
            backgroundColor: chunkYUVSZDAL_js.surface.primary.subtleHover,
            color: chunkYUVSZDAL_js.text.default.b1
          })
        }),
        children: /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body0", component: "div", children: body })
      }
    ) : null
  ] }) });
}
function AssistantTurn({ message }) {
  const labels = useLabels();
  const waiting = message.status === "streaming" && message.blocks.length === 0;
  const failed = message.status === "interrupted" || message.status === "error" && message.error;
  return /* @__PURE__ */ jsxRuntime.jsx(Message.Root, { asChild: true, children: /* @__PURE__ */ jsxRuntime.jsxs(
    chunkYUVSZDAL_js.Box,
    {
      sx: {
        display: "flex",
        flexDirection: "column",
        gap: 2,
        minWidth: 0,
        "& .acu-turn-actions": { opacity: 0, transition: "opacity 120ms ease" },
        "&:hover .acu-turn-actions, & .acu-turn-actions:focus-within": { opacity: 1 }
      },
      children: [
        /* @__PURE__ */ jsxRuntime.jsx(MessageBlocks, {}),
        waiting ? /* @__PURE__ */ jsxRuntime.jsx(Shimmer, { children: labels.thinkingLive }) : null,
        failed && message.error ? /* @__PURE__ */ jsxRuntime.jsx(
          TurnErrorNotice,
          {
            error: message.error,
            title: message.status === "interrupted" ? labels.interrupted : message.error.message,
            message: message.status === "interrupted" ? message.error.message : void 0
          }
        ) : failed ? /* @__PURE__ */ jsxRuntime.jsx(ErrorNotice, { title: labels.interrupted }) : null,
        message.status === "cancelled" ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body2", sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 }), children: labels.stopped }) : null,
        message.status !== "streaming" ? /* @__PURE__ */ jsxRuntime.jsx(TurnActions, { message }) : null
      ]
    }
  ) });
}
function RunStatus() {
  const label = useThread((s) => BUSY3.has(s.run.status) ? s.run.statusLabel : void 0);
  return /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { "aria-live": "polite", "aria-atomic": "true", sx: { minHeight: 0 }, children: /* @__PURE__ */ jsxRuntime.jsx(material.Fade, { in: Boolean(label), unmountOnExit: true, children: /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { sx: { display: "inline-flex" }, children: /* @__PURE__ */ jsxRuntime.jsx(
    Tag,
    {
      appearance: "outline",
      variant: "secondary",
      icon: /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", sx: { display: "inline-flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ jsxRuntime.jsx(PulseDot, {}) }),
      label: label ?? ""
    }
  ) }) }) });
}
function PendingTurn() {
  const labels = useLabels();
  const state = useThread(
    (s) => {
      const last = s.messages[s.messages.length - 1];
      const awaitingReply = last?.role === "user" || !last;
      return {
        submitting: s.run.status === "submitting" && awaitingReply,
        failedBeforeReply: s.run.status === "error" && last?.role === "user" ? s.run.error : void 0
      };
    },
    (a, b) => a.submitting === b.submitting && a.failedBeforeReply === b.failedBeforeReply
  );
  return /* @__PURE__ */ jsxRuntime.jsxs(jsxRuntime.Fragment, { children: [
    state.submitting ? /* @__PURE__ */ jsxRuntime.jsx(Shimmer, { children: labels.thinkingLive }) : null,
    /* @__PURE__ */ jsxRuntime.jsx(RunStatus, {}),
    state.failedBeforeReply ? /* @__PURE__ */ jsxRuntime.jsx(TurnErrorNotice, { error: state.failedBeforeReply }) : null
  ] });
}
var MARK_PATH = "M18.2629 13.5504C18.332 13.6374 18.4114 13.716 18.4993 13.7844C19.6383 14.67 21.2216 13.4748 20.6595 12.1537L17.9008 5.66977C17.548 4.84067 17.7377 3.88274 18.3804 3.24663L21.0063 0.64805C21.8795 -0.216016 23.2951 -0.216017 24.1683 0.64805L30.449 6.86349C31.2312 7.63754 31.3238 8.86125 30.6669 9.74198L27.2981 14.2586C25.6235 16.5039 26.0549 19.6597 28.2723 21.3839L31.1455 23.6182C32.1995 24.4377 32.2929 25.9845 31.3451 26.9225L27.0042 31.2182C26.0564 32.1562 24.4934 32.0637 23.6652 31.0208L13.7263 18.5037C13.6584 18.4182 13.5804 18.341 13.494 18.2739C12.375 17.4039 10.8197 18.5781 11.3719 19.8759L14.132 26.3628C14.4848 27.1919 14.2952 28.1499 13.6524 28.786L11.0594 31.352C10.1863 32.216 8.77063 32.216 7.89749 31.352L1.61603 25.1358C0.834169 24.3621 0.741252 23.139 1.39743 22.2582L4.71144 17.8102C6.38438 15.5648 5.95218 12.4103 3.73544 10.6868L0.854577 8.44698C-0.199478 7.62746 -0.292956 6.0806 0.654891 5.14261L4.99554 0.847088C5.94339 -0.0909086 7.50651 0.00160266 8.33463 1.04471L18.2629 13.5504Z";
function NeofloLogo({
  variant = "mark",
  size = 24,
  title = "Neoflo"
}) {
  const isFull = variant === "full";
  const mark = /* @__PURE__ */ jsxRuntime.jsx(
    Box2__default.default,
    {
      component: "svg",
      viewBox: "0 0 32 32",
      ...isFull ? { "aria-hidden": true } : { role: "img", "aria-label": title },
      sx: {
        width: size,
        height: size,
        display: "block",
        flexShrink: 0,
        color: "inherit"
      },
      children: /* @__PURE__ */ jsxRuntime.jsx("path", { d: MARK_PATH, fill: "currentColor" })
    }
  );
  if (!isFull) return mark;
  return /* @__PURE__ */ jsxRuntime.jsxs(
    Box2__default.default,
    {
      sx: {
        display: "inline-flex",
        alignItems: "center",
        gap: `${size * 0.25}px`,
        color: "inherit"
      },
      children: [
        mark,
        /* @__PURE__ */ jsxRuntime.jsx(
          Box2__default.default,
          {
            component: "span",
            sx: {
              fontFamily: chunkYUVSZDAL_js.fontFamilies.marketing.sans,
              fontWeight: chunkYUVSZDAL_js.fontWeights.medium,
              fontSize: size * 1.125,
              lineHeight: 1,
              letterSpacing: "-0.03em",
              color: "currentColor"
            },
            children: "neoflo"
          }
        )
      ]
    }
  );
}
NeofloLogo.displayName = "NeofloLogo";
var WELCOME_WIDTH = 640;
var SUGGESTION_GLYPHS = {
  sparkle: react.SparkleIcon,
  inbox: react.TrayIcon,
  warning: react.WarningIcon,
  chart: react.ChartBarIcon,
  trend: react.ChartLineIcon,
  document: react.FileTextIcon,
  receipt: react.ReceiptIcon,
  money: react.CurrencyCircleDollarIcon,
  vendor: react.StorefrontIcon,
  calendar: react.CalendarBlankIcon,
  clock: react.ClockIcon,
  check: react.CheckCircleIcon,
  search: react.MagnifyingGlassIcon
};
function suggestionGlyph(name) {
  return (name && Object.prototype.hasOwnProperty.call(SUGGESTION_GLYPHS, name) ? SUGGESTION_GLYPHS[name] : void 0) ?? react.SparkleIcon;
}
var REMOVED_KEY = "suggestions.removed";
function ChatSuggestions({ prompts, removable = true, sx }) {
  const labels = useLabels();
  const meta = useThreadMeta();
  const [removed, setRemoved] = usePreference(REMOVED_KEY, []);
  const list = (prompts ?? meta.suggestedPrompts).filter((p) => !removed.includes(p.prompt));
  const rows = React35.useRef([]);
  const [refocus, setRefocus] = React35.useState(null);
  React35.useEffect(() => {
    if (refocus === null) return;
    const next = rows.current.slice(0, list.length);
    next[Math.min(refocus, next.length - 1)]?.focus();
    setRefocus(null);
  }, [refocus, list.length]);
  if (!list.length) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(
    chunkYUVSZDAL_js.Box,
    {
      component: "ul",
      "aria-label": labels.suggestionsLabel,
      sx: [
        { listStyle: "none", m: 0, px: 1, py: 0, width: "100%", display: "flex", flexDirection: "column", gap: 0.5 },
        ...Array.isArray(sx) ? sx : sx ? [sx] : []
      ],
      children: /* @__PURE__ */ jsxRuntime.jsx(Suggestions.Root, { prompts: list, children: (p, i) => {
        const Glyph = suggestionGlyph(p.icon);
        return /* @__PURE__ */ jsxRuntime.jsxs(
          chunkYUVSZDAL_js.Box,
          {
            component: "li",
            sx: (t) => ({
              display: "flex",
              alignItems: "center",
              borderRadius: `${chunkYUVSZDAL_js.radius.sm}px`,
              transition: "background-color 120ms ease",
              "&:hover, &:focus-within": chunkYUVSZDAL_js.mode(t, { backgroundColor: chunkYUVSZDAL_js.surface.default.default }),
              "& [data-remove]": { opacity: 0, transition: "opacity 120ms ease" },
              "&:hover [data-remove], &:focus-within [data-remove]": { opacity: 1 },
              "@media (hover: none)": { "& [data-remove]": { opacity: 1 } }
            }),
            children: [
              /* @__PURE__ */ jsxRuntime.jsx(Suggestions.Item, { prompt: p, asChild: true, children: /* @__PURE__ */ jsxRuntime.jsxs(
                chunkYUVSZDAL_js.Box,
                {
                  component: "button",
                  ref: (el) => {
                    rows.current[i] = el;
                  },
                  sx: (t) => ({
                    flex: 1,
                    minWidth: 0,
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    p: 1,
                    m: 0,
                    border: 0,
                    borderRadius: `${chunkYUVSZDAL_js.radius.sm}px`,
                    background: "transparent",
                    cursor: "pointer",
                    textAlign: "left",
                    fontFamily: "inherit",
                    ...t.typography.body0,
                    ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 }),
                    "&:focus-visible": { outline: "2px solid", outlineOffset: -2, ...chunkYUVSZDAL_js.mode(t, { outlineColor: chunkYUVSZDAL_js.border.primary.focus }) },
                    "& svg": { flexShrink: 0, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.icon.default.b3 }) }
                  }),
                  children: [
                    /* @__PURE__ */ jsxRuntime.jsx(Glyph, { size: 16, "aria-hidden": true }),
                    /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { component: "span", sx: { flex: 1, minWidth: 0 }, children: p.label })
                  ]
                }
              ) }),
              removable ? /* @__PURE__ */ jsxRuntime.jsx(
                IconButton,
                {
                  "data-remove": "",
                  size: "sm",
                  variant: "secondary",
                  appearance: "text",
                  "aria-label": labels.dismissSuggestion(p.label),
                  onClick: () => {
                    setRemoved([...removed.filter((x) => x !== p.prompt), p.prompt].slice(-100));
                    setRefocus(i);
                  },
                  sx: { mr: 0.5 },
                  children: /* @__PURE__ */ jsxRuntime.jsx(react.XIcon, {})
                }
              ) : null
            ]
          },
          `${p.prompt}:${i}`
        );
      } })
    }
  );
}
function WelcomeScreen({ composer }) {
  const labels = useLabels();
  const meta = useThreadMeta();
  const creating = useThread((s) => s.loadStatus === "loading");
  return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { sx: { alignItems: "center", width: "100%", maxWidth: WELCOME_WIDTH, mx: "auto", pt: 6, pb: 3 }, children: [
    /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { spacing: 1.5, sx: { alignItems: "center", textAlign: "center" }, children: [
      /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { "aria-hidden": true, sx: (t) => ({ display: "inline-flex", p: 0.75, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.heading }) }), children: /* @__PURE__ */ jsxRuntime.jsx(NeofloLogo, { size: 28 }) }),
      creating ? /* @__PURE__ */ jsxRuntime.jsx(Skeleton, { variant: "text", width: 320, height: 48 }) : /* @__PURE__ */ jsxRuntime.jsx(
        chunkYUVSZDAL_js.Typography,
        {
          variant: "h3",
          component: "h2",
          weight: "regular",
          sx: (t) => ({ m: 0, fontFamily: chunkYUVSZDAL_js.fontFamilies.product.display, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b1 }) }),
          children: meta.greeting || labels.welcomeTitle
        }
      )
    ] }),
    composer ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { sx: { width: "100%", mt: 4 }, children: composer }) : null,
    /* @__PURE__ */ jsxRuntime.jsx(ChatSuggestions, { sx: { mt: composer ? 2.5 : 4 } })
  ] });
}
function ThreadSkeleton() {
  return /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { spacing: 3, "aria-hidden": true, children: [
    /* @__PURE__ */ jsxRuntime.jsx(Skeleton, { variant: "rounded", height: 48, width: "45%", sx: { alignSelf: "flex-end" } }),
    /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { spacing: 1, children: [
      /* @__PURE__ */ jsxRuntime.jsx(Skeleton, { variant: "text", width: "90%" }),
      /* @__PURE__ */ jsxRuntime.jsx(Skeleton, { variant: "text", width: "75%" }),
      /* @__PURE__ */ jsxRuntime.jsx(Skeleton, { variant: "text", width: "60%" })
    ] })
  ] });
}
function FollowOnSend() {
  const { scrollToBottom } = useThreadScroll();
  const lastUserId = useThread((s) => {
    const last = s.messages[s.messages.length - 1];
    return last?.role === "user" ? last.id : void 0;
  });
  const prev = React35.useRef(lastUserId);
  React35.useEffect(() => {
    if (lastUserId && lastUserId !== prev.current) scrollToBottom("auto");
    prev.current = lastUserId;
  }, [lastUserId, scrollToBottom]);
  return null;
}
function LoadError() {
  const labels = useLabels();
  const error = useThread((s) => s.loadError);
  const id = useThread((s) => s.conversationId);
  const { selectConversation, newConversation } = useChatActions();
  return /* @__PURE__ */ jsxRuntime.jsx(
    ErrorNotice,
    {
      title: labels.loadError,
      message: error?.message,
      onRetry: () => void (id ? selectConversation(id) : newConversation().catch(() => void 0))
    }
  );
}
function useWelcomeOpen() {
  return useThread(
    (s) => s.messages.length === 0 && (s.loadStatus === "loading" ? s.conversationId === null : s.loadStatus !== "error")
  );
}
function ChatThread({ components, maxWidth = 760, welcomeComposer }) {
  const labels = useLabels();
  const loadStatus = useThread((s) => s.loadStatus);
  const empty = useThread((s) => s.messages.length === 0);
  const creating = useThread((s) => s.loadStatus === "loading" && s.conversationId === null);
  const Welcome = components?.Welcome ?? WelcomeScreen;
  const centered = welcomeComposer !== void 0 && !components?.Welcome;
  return /* @__PURE__ */ jsxRuntime.jsx(Thread.Root, { asChild: true, children: /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { sx: { position: "relative", flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }, children: [
    /* @__PURE__ */ jsxRuntime.jsx(FollowOnSend, {}),
    /* @__PURE__ */ jsxRuntime.jsx(Thread.Viewport, { style: { flex: 1, minHeight: 0 }, children: /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { sx: { maxWidth, mx: "auto", px: 2, pt: 3, pb: 2, display: "flex", flexDirection: "column", gap: 4.5 }, children: [
      loadStatus === "loading" && empty && !(centered && creating) ? /* @__PURE__ */ jsxRuntime.jsx(ThreadSkeleton, {}) : null,
      loadStatus === "error" ? /* @__PURE__ */ jsxRuntime.jsx(LoadError, {}) : null,
      centered ? /* @__PURE__ */ jsxRuntime.jsx(WelcomeScreen, { composer: welcomeComposer }) : /* @__PURE__ */ jsxRuntime.jsx(Thread.Empty, { children: /* @__PURE__ */ jsxRuntime.jsx(Welcome, {}) }),
      /* @__PURE__ */ jsxRuntime.jsx(
        Thread.Messages,
        {
          components: {
            UserMessage: components?.UserTurn ?? UserTurn,
            AssistantMessage: components?.AssistantTurn ?? AssistantTurn
          }
        }
      ),
      /* @__PURE__ */ jsxRuntime.jsx(PendingTurn, {})
    ] }) }),
    /* @__PURE__ */ jsxRuntime.jsx(Thread.ScrollToBottom, { asChild: true, children: /* @__PURE__ */ jsxRuntime.jsx(
      IconButton,
      {
        size: "sm",
        variant: "secondary",
        appearance: "outline",
        "aria-label": labels.jumpToLatest,
        sx: (t) => ({
          position: "absolute",
          bottom: 12,
          left: "50%",
          transform: "translateX(-50%)",
          boxShadow: chunkYUVSZDAL_js.elevation.medium,
          ...chunkYUVSZDAL_js.mode(t, { backgroundColor: chunkYUVSZDAL_js.surface.layers.card1 })
        }),
        children: /* @__PURE__ */ jsxRuntime.jsx(react.ArrowDownIcon, {})
      }
    ) })
  ] }) });
}
function ChatHeader({ title, actions, historyOpen, onToggleHistory }) {
  const labels = useLabels();
  const meta = useThreadMeta();
  const { newConversation } = useChatActions();
  return /* @__PURE__ */ jsxRuntime.jsxs(
    chunkYUVSZDAL_js.Stack,
    {
      component: "header",
      direction: "row",
      spacing: 1,
      sx: (t) => ({
        alignItems: "center",
        px: 1.5,
        py: 1,
        minHeight: 52,
        borderBottom: "1px solid",
        ...chunkYUVSZDAL_js.mode(t, { borderColor: chunkYUVSZDAL_js.border.layers.card1 })
      }),
      children: [
        onToggleHistory ? /* @__PURE__ */ jsxRuntime.jsx(Tooltip, { title: historyOpen ? labels.closeHistory : labels.openHistory, children: /* @__PURE__ */ jsxRuntime.jsx(
          IconButton,
          {
            size: "sm",
            variant: "secondary",
            appearance: "text",
            "aria-label": historyOpen ? labels.closeHistory : labels.openHistory,
            "aria-expanded": historyOpen,
            onClick: onToggleHistory,
            children: /* @__PURE__ */ jsxRuntime.jsx(react.SidebarSimpleIcon, {})
          }
        ) }) : null,
        /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { sx: { flex: 1, minWidth: 0 }, children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            chunkYUVSZDAL_js.Typography,
            {
              variant: "body1",
              weight: "medium",
              component: "h1",
              noWrap: true,
              sx: (t) => ({ m: 0, ...chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.heading }) }),
              children: title ?? meta.title
            }
          ),
          meta.subtitle ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Typography, { variant: "body2", component: "div", noWrap: true, sx: (t) => chunkYUVSZDAL_js.mode(t, { color: chunkYUVSZDAL_js.text.default.b3 }), children: meta.subtitle }) : null
        ] }),
        actions,
        /* @__PURE__ */ jsxRuntime.jsx(Tooltip, { title: labels.newChat, children: /* @__PURE__ */ jsxRuntime.jsx(
          IconButton,
          {
            size: "sm",
            variant: "secondary",
            appearance: "text",
            "aria-label": labels.newChat,
            onClick: () => void newConversation().catch(() => void 0),
            children: /* @__PURE__ */ jsxRuntime.jsx(react.NotePencilIcon, {})
          }
        ) })
      ]
    }
  );
}
function ChatRail({ onOpenHistory, onSearch, footer }) {
  const labels = useLabels();
  const { newConversation } = useChatActions();
  const button = (label, icon2, onClick) => /* @__PURE__ */ jsxRuntime.jsx(Tooltip, { title: label, placement: "left", children: /* @__PURE__ */ jsxRuntime.jsx(IconButton, { size: "sm", variant: "secondary", appearance: "text", "aria-label": label, onClick, children: icon2 }) });
  return /* @__PURE__ */ jsxRuntime.jsxs(
    chunkYUVSZDAL_js.Box,
    {
      component: "nav",
      "aria-label": labels.history,
      sx: (t) => ({
        width: 48,
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "space-between",
        py: 1.5,
        borderLeft: "1px solid",
        ...chunkYUVSZDAL_js.mode(t, { borderColor: chunkYUVSZDAL_js.border.layers.card2, backgroundColor: chunkYUVSZDAL_js.surface.layers.page })
      }),
      children: [
        /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Stack, { spacing: 1, sx: { alignItems: "center" }, children: [
          button(labels.newChat, /* @__PURE__ */ jsxRuntime.jsx(react.PlusIcon, {}), () => void newConversation().catch(() => void 0)),
          button(labels.openHistory, /* @__PURE__ */ jsxRuntime.jsx(react.ClockCounterClockwiseIcon, {}), onOpenHistory),
          button(labels.searchChats, /* @__PURE__ */ jsxRuntime.jsx(react.MagnifyingGlassIcon, {}), onSearch)
        ] }),
        footer ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Stack, { spacing: 1, sx: { alignItems: "center" }, children: footer }) : null
      ]
    }
  );
}
var warnedTheme = false;
function checkTheme(theme) {
  if (warnedTheme) return;
  if (isDev() && !theme.vars) {
    warnedTheme = true;
    console.warn(
      "[agentic-chat] Wrap your app in <NeofloThemeProvider> from @neofloai/atoms; the chat renders with the wrong theme without it."
    );
  }
}
function useContainerWidth() {
  const ref = React35.useRef(null);
  const [width, setWidth] = React35.useState(null);
  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(el.getBoundingClientRect().width);
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(([entry]) => entry && setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width];
}
function useReportTitle(onTitleChange) {
  const title = useThread((s) => s.meta.title);
  const conversationId = useThread((s) => s.conversationId);
  const id = useWelcomeOpen() ? null : conversationId;
  const report = React35.useRef(onTitleChange);
  useIsomorphicLayoutEffect(() => {
    report.current = onTitleChange;
  });
  React35.useEffect(() => {
    report.current?.(title, id);
  }, [title, id]);
}
function ChatLayout({
  history = true,
  navigation = "header",
  railFooter,
  defaultHistoryOpen = navigation !== "rail",
  header = navigation !== "rail",
  turnActions,
  toolCalls,
  title,
  onTitleChange,
  headerActions,
  components,
  composerProps,
  maxWidth = 760,
  compactBelow = 720,
  className,
  sx
}) {
  const labels = useLabels();
  useReportTitle(onTitleChange);
  const [rootRef, width] = useContainerWidth();
  const compact = width !== null && width < compactBelow;
  const [wideOpen, setWideOpen] = usePreference("historyOpen", defaultHistoryOpen);
  const [overlayOpen, setOverlayOpen] = React35.useState(false);
  const historyOpen = history && (compact ? overlayOpen : wideOpen);
  const toggleHistory = () => compact ? setOverlayOpen((o) => !o) : setWideOpen(!wideOpen);
  const rail = navigation === "rail";
  const [searching, setSearching] = React35.useState(false);
  const openHistory = (search) => {
    setSearching(search);
    if (compact) setOverlayOpen(true);
    else setWideOpen(true);
  };
  const Header = components?.Header ?? ChatHeader;
  const History = components?.History ?? ChatHistory;
  const ComposerSlot = components?.Composer ?? ChatComposer;
  const centered = useWelcomeOpen() && !components?.Welcome;
  const [wasCentered, setWasCentered] = React35.useState(centered);
  const [moved, setMoved] = React35.useState(false);
  if (wasCentered !== centered) {
    setWasCentered(centered);
    setMoved(true);
  }
  const composer = (placement) => /* @__PURE__ */ jsxRuntime.jsx(ComposerSlot, { ...composerProps, placement, autoFocus: composerProps?.autoFocus || moved });
  return /* @__PURE__ */ jsxRuntime.jsxs(
    chunkYUVSZDAL_js.Box,
    {
      ref: rootRef,
      className,
      "data-agentic-chat": "",
      sx: [
        (t) => {
          checkTheme(t);
          return {
            display: "flex",
            height: "100%",
            minHeight: 0,
            position: "relative",
            overflow: "hidden",
            ...chunkYUVSZDAL_js.mode(t, { backgroundColor: chunkYUVSZDAL_js.surface.layers.page, color: chunkYUVSZDAL_js.text.default.b1 })
          };
        },
        ...Array.isArray(sx) ? sx : sx ? [sx] : []
      ],
      children: [
        historyOpen && !rail ? /* @__PURE__ */ jsxRuntime.jsx(
          chunkYUVSZDAL_js.Box,
          {
            sx: (t) => ({
              width: compact ? "min(320px, 85%)" : 280,
              flexShrink: 0,
              borderRight: "1px solid",
              ...chunkYUVSZDAL_js.mode(t, { borderColor: chunkYUVSZDAL_js.border.layers.card1, backgroundColor: chunkYUVSZDAL_js.surface.layers.card1 }),
              ...compact ? { position: "absolute", top: 0, bottom: 0, left: 0, zIndex: 2, boxShadow: chunkYUVSZDAL_js.elevation.large } : {}
            }),
            children: /* @__PURE__ */ jsxRuntime.jsx(History, { onSelect: compact ? () => setOverlayOpen(false) : void 0 })
          }
        ) : null,
        compact && historyOpen ? /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { "aria-hidden": true, onClick: () => setOverlayOpen(false), sx: { position: "absolute", inset: 0, zIndex: 1 } }) : null,
        /* @__PURE__ */ jsxRuntime.jsx(TurnActionsProvider, { options: turnActions, children: /* @__PURE__ */ jsxRuntime.jsx(ToolCallOptionsProvider, { options: toolCalls, children: /* @__PURE__ */ jsxRuntime.jsxs(chunkYUVSZDAL_js.Box, { sx: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
          header ? /* @__PURE__ */ jsxRuntime.jsx(
            Header,
            {
              title,
              actions: headerActions,
              historyOpen,
              onToggleHistory: history && !rail ? toggleHistory : void 0
            }
          ) : null,
          /* @__PURE__ */ jsxRuntime.jsx(ChatThread, { components, maxWidth, welcomeComposer: centered ? composer("welcome") : void 0 }),
          centered ? null : (
            // The same column as the thread, padding included, so the composer's edges line up with
            // the messages above it.
            /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { sx: { pb: 2, pt: 0.5 }, children: /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { sx: { maxWidth, mx: "auto", px: 2 }, children: composer("docked") }) })
          )
        ] }) }) }),
        rail && history && historyOpen ? /* @__PURE__ */ jsxRuntime.jsxs(
          chunkYUVSZDAL_js.Box,
          {
            sx: (t) => ({
              width: compact ? "min(320px, 85%)" : 232,
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              borderLeft: "1px solid",
              ...chunkYUVSZDAL_js.mode(t, { borderColor: chunkYUVSZDAL_js.border.layers.card2, backgroundColor: chunkYUVSZDAL_js.surface.layers.page }),
              ...compact ? { position: "absolute", top: 0, bottom: 0, right: 0, zIndex: 2, boxShadow: chunkYUVSZDAL_js.elevation.large } : {}
            }),
            children: [
              /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { sx: { display: "flex", justifyContent: "flex-end", px: 1, pt: 1 }, children: /* @__PURE__ */ jsxRuntime.jsx(Tooltip, { title: labels.closeHistory, children: /* @__PURE__ */ jsxRuntime.jsx(
                IconButton,
                {
                  size: "sm",
                  variant: "secondary",
                  appearance: "text",
                  "aria-label": labels.closeHistory,
                  "aria-expanded": true,
                  onClick: () => compact ? setOverlayOpen(false) : setWideOpen(false),
                  children: /* @__PURE__ */ jsxRuntime.jsx(react.CaretDoubleRightIcon, {})
                }
              ) }) }),
              /* @__PURE__ */ jsxRuntime.jsx(chunkYUVSZDAL_js.Box, { sx: { flex: 1, minHeight: 0 }, children: /* @__PURE__ */ jsxRuntime.jsx(History, { onSelect: compact ? () => setOverlayOpen(false) : void 0, autoFocusSearch: searching }) })
            ]
          }
        ) : rail && history ? /* @__PURE__ */ jsxRuntime.jsx(ChatRail, { onOpenHistory: () => openHistory(false), onSearch: () => openHistory(true), footer: railFooter }) : null
      ]
    }
  );
}
function AgenticChat(props) {
  const {
    history,
    navigation,
    railFooter,
    turnActions,
    toolCalls,
    defaultHistoryOpen,
    header,
    title,
    onTitleChange,
    headerActions,
    components,
    composerProps,
    maxWidth,
    compactBelow,
    className,
    sx,
    blocks,
    fallbackBlock,
    blockErrorFallback,
    ...provider
  } = props;
  const allBlocks = React35.useMemo(() => [...defaultBlocks, ...blocks ?? []], [blocks]);
  return /* @__PURE__ */ jsxRuntime.jsx(
    ChatProvider,
    {
      ...provider,
      blocks: allBlocks,
      fallbackBlock: fallbackBlock ?? unknownBlock,
      blockErrorFallback: blockErrorFallback ?? (() => /* @__PURE__ */ jsxRuntime.jsx(BlockCrashNotice, {})),
      children: /* @__PURE__ */ jsxRuntime.jsx(
        ChatLayout,
        {
          history,
          navigation,
          railFooter,
          turnActions,
          toolCalls,
          defaultHistoryOpen,
          header,
          title,
          onTitleChange,
          headerActions,
          components,
          composerProps,
          maxWidth,
          compactBelow,
          className,
          sx
        }
      )
    }
  );
}

Object.defineProperty(exports, "NEW_THREAD_KEY", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.NEW_THREAD_KEY; }
});
Object.defineProperty(exports, "TOOL_CALL_TYPES", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.TOOL_CALL_TYPES; }
});
Object.defineProperty(exports, "checkFiles", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.checkFiles; }
});
Object.defineProperty(exports, "createChatRuntime", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.createChatRuntime; }
});
Object.defineProperty(exports, "createMemoryStorage", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.createMemoryStorage; }
});
Object.defineProperty(exports, "createPersister", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.createPersister; }
});
Object.defineProperty(exports, "createSafeStorage", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.createSafeStorage; }
});
Object.defineProperty(exports, "createStore", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.createStore; }
});
Object.defineProperty(exports, "createThreadState", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.createThreadState; }
});
Object.defineProperty(exports, "createWebStorage", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.createWebStorage; }
});
Object.defineProperty(exports, "defaultApplyDelta", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.defaultApplyDelta; }
});
Object.defineProperty(exports, "defaultScopeToRequest", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.defaultScopeToRequest; }
});
Object.defineProperty(exports, "emptyMeta", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.emptyMeta; }
});
Object.defineProperty(exports, "errorInfoFromCode", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.errorInfoFromCode; }
});
Object.defineProperty(exports, "filterConversations", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.filterConversations; }
});
Object.defineProperty(exports, "formatBytes", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.formatBytes; }
});
Object.defineProperty(exports, "frameScheduler", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.frameScheduler; }
});
Object.defineProperty(exports, "groupConversations", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.groupConversations; }
});
Object.defineProperty(exports, "groupKeyFor", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.groupKeyFor; }
});
Object.defineProperty(exports, "interruptRun", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.interruptRun; }
});
Object.defineProperty(exports, "linkToolResults", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.linkToolResults; }
});
Object.defineProperty(exports, "matchesAccept", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.matchesAccept; }
});
Object.defineProperty(exports, "mergeWorkflowContexts", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.mergeWorkflowContexts; }
});
Object.defineProperty(exports, "metaFromBootstrap", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.metaFromBootstrap; }
});
Object.defineProperty(exports, "normalizeConversationDetail", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.normalizeConversationDetail; }
});
Object.defineProperty(exports, "normalizeMessages", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.normalizeMessages; }
});
Object.defineProperty(exports, "pickedFile", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.pickedFile; }
});
Object.defineProperty(exports, "reduceStreamEvent", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.reduceStreamEvent; }
});
Object.defineProperty(exports, "selectAll", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.selectAll; }
});
Object.defineProperty(exports, "selectedModelOf", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.selectedModelOf; }
});
Object.defineProperty(exports, "sortConversations", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.sortConversations; }
});
Object.defineProperty(exports, "summarizeScope", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.summarizeScope; }
});
Object.defineProperty(exports, "syncScheduler", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.syncScheduler; }
});
Object.defineProperty(exports, "textFieldOf", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.textFieldOf; }
});
Object.defineProperty(exports, "toConversationItem", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.toConversationItem; }
});
Object.defineProperty(exports, "toErrorInfo", {
  enumerable: true,
  get: function () { return chunkDEG3CCYD_js.toErrorInfo; }
});
Object.defineProperty(exports, "BLOCK_ICON_PX", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.BLOCK_ICON_PX; }
});
Object.defineProperty(exports, "BLOCK_TYPES", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.BLOCK_TYPES; }
});
Object.defineProperty(exports, "applyPlanDelta", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.applyPlanDelta; }
});
Object.defineProperty(exports, "createBlockRegistry", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.createBlockRegistry; }
});
Object.defineProperty(exports, "defineBlock", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.defineBlock; }
});
Object.defineProperty(exports, "formatJsonish", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.formatJsonish; }
});
Object.defineProperty(exports, "formatTrace", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.formatTrace; }
});
Object.defineProperty(exports, "formatValue", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.formatValue; }
});
Object.defineProperty(exports, "humanizeKey", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.humanizeKey; }
});
Object.defineProperty(exports, "mode", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.mode; }
});
Object.defineProperty(exports, "monoFont", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.monoFont; }
});
Object.defineProperty(exports, "parseApproval", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.parseApproval; }
});
Object.defineProperty(exports, "parseArtifact", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.parseArtifact; }
});
Object.defineProperty(exports, "parseChart", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.parseChart; }
});
Object.defineProperty(exports, "parseChoice", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.parseChoice; }
});
Object.defineProperty(exports, "parseError", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.parseError; }
});
Object.defineProperty(exports, "parseFallback", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.parseFallback; }
});
Object.defineProperty(exports, "parseImage", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.parseImage; }
});
Object.defineProperty(exports, "parsePlan", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.parsePlan; }
});
Object.defineProperty(exports, "parseSources", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.parseSources; }
});
Object.defineProperty(exports, "parseTable", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.parseTable; }
});
Object.defineProperty(exports, "parseText", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.parseText; }
});
Object.defineProperty(exports, "parseThinking", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.parseThinking; }
});
Object.defineProperty(exports, "parseToolCall", {
  enumerable: true,
  get: function () { return chunkYUVSZDAL_js.parseToolCall; }
});
Object.defineProperty(exports, "knownSources", {
  enumerable: true,
  get: function () { return chunk7TQ6IAA3_js.knownSources; }
});
Object.defineProperty(exports, "normalizeConfig", {
  enumerable: true,
  get: function () { return chunk7TQ6IAA3_js.normalizeConfig; }
});
Object.defineProperty(exports, "resolveCapabilities", {
  enumerable: true,
  get: function () { return chunk7TQ6IAA3_js.resolveCapabilities; }
});
Object.defineProperty(exports, "scopeGroupsFromWorkflows", {
  enumerable: true,
  get: function () { return chunk7TQ6IAA3_js.scopeGroupsFromWorkflows; }
});
Object.defineProperty(exports, "stripCredentials", {
  enumerable: true,
  get: function () { return chunk7TQ6IAA3_js.stripCredentials; }
});
Object.defineProperty(exports, "DEFAULT_REST_PATHS", {
  enumerable: true,
  get: function () { return chunkAZUDLWGX_js.DEFAULT_REST_PATHS; }
});
Object.defineProperty(exports, "ERROR_CODES", {
  enumerable: true,
  get: function () { return chunkAZUDLWGX_js.ERROR_CODES; }
});
Object.defineProperty(exports, "PROTOCOL_VERSION", {
  enumerable: true,
  get: function () { return chunkAZUDLWGX_js.PROTOCOL_VERSION; }
});
Object.defineProperty(exports, "STANDARD_REVISION", {
  enumerable: true,
  get: function () { return chunkAZUDLWGX_js.STANDARD_REVISION; }
});
Object.defineProperty(exports, "SUGGESTION_ICONS", {
  enumerable: true,
  get: function () { return chunkAZUDLWGX_js.SUGGESTION_ICONS; }
});
Object.defineProperty(exports, "SseParser", {
  enumerable: true,
  get: function () { return chunkAZUDLWGX_js.SseParser; }
});
Object.defineProperty(exports, "createRestAdapter", {
  enumerable: true,
  get: function () { return chunkAZUDLWGX_js.createRestAdapter; }
});
Object.defineProperty(exports, "isContentBlock", {
  enumerable: true,
  get: function () { return chunkAZUDLWGX_js.isContentBlock; }
});
Object.defineProperty(exports, "parseStreamEvent", {
  enumerable: true,
  get: function () { return chunkAZUDLWGX_js.parseStreamEvent; }
});
Object.defineProperty(exports, "readSse", {
  enumerable: true,
  get: function () { return chunkAZUDLWGX_js.readSse; }
});
Object.defineProperty(exports, "ChatApiError", {
  enumerable: true,
  get: function () { return chunkBMAFFD5K_js.ChatApiError; }
});
Object.defineProperty(exports, "ChatError", {
  enumerable: true,
  get: function () { return chunkBMAFFD5K_js.ChatError; }
});
Object.defineProperty(exports, "ChatProtocolError", {
  enumerable: true,
  get: function () { return chunkBMAFFD5K_js.ChatProtocolError; }
});
Object.defineProperty(exports, "ChatStreamError", {
  enumerable: true,
  get: function () { return chunkBMAFFD5K_js.ChatStreamError; }
});
Object.defineProperty(exports, "ChatTimeoutError", {
  enumerable: true,
  get: function () { return chunkBMAFFD5K_js.ChatTimeoutError; }
});
Object.defineProperty(exports, "isAbortError", {
  enumerable: true,
  get: function () { return chunkBMAFFD5K_js.isAbortError; }
});
Object.defineProperty(exports, "readErrorEnvelope", {
  enumerable: true,
  get: function () { return chunkBMAFFD5K_js.readErrorEnvelope; }
});
exports.AgenticChat = AgenticChat;
exports.ApprovalBlock = ApprovalBlock;
exports.ArtifactBlock = ArtifactBlock;
exports.AssistantTurn = AssistantTurn;
exports.AttachmentCard = AttachmentCard;
exports.Block = BlockRenderer;
exports.BlockContext = BlockContext;
exports.BlockCrashNotice = BlockCrashNotice;
exports.BlockErrorBoundary = BlockErrorBoundary;
exports.BlockShell = BlockShell;
exports.ChatComposer = ChatComposer;
exports.ChatContext = ChatContext;
exports.ChatHeader = ChatHeader;
exports.ChatHistory = ChatHistory;
exports.ChatProvider = ChatProvider;
exports.ChatRail = ChatRail;
exports.ChatSuggestions = ChatSuggestions;
exports.ChatThread = ChatThread;
exports.ChoiceBlock = ChoiceBlock;
exports.Composer = Composer;
exports.ComposerMenu = ComposerMenu;
exports.ComposerPicker = ComposerPicker;
exports.ConversationList = ConversationList;
exports.DataTable = DataTable;
exports.ErrorBlock = ErrorBlock;
exports.ErrorNotice = ErrorNotice;
exports.FeedbackDialog = FeedbackDialog;
exports.FileCard = FileCard;
exports.Hitl = Hitl;
exports.ImageBlock = ImageBlock;
exports.JsonTree = JsonTree;
exports.KeyValueList = KeyValueList;
exports.Markdown = Markdown;
exports.Message = Message;
exports.MessageBlocks = MessageBlocks;
exports.MessageContext = MessageContext;
exports.PendingTurn = PendingTurn;
exports.PlanBlock = PlanBlock;
exports.PulseDot = PulseDot;
exports.RetryButton = RetryButton;
exports.RunStatus = RunStatus;
exports.ScopePicker = ScopePicker;
exports.Shimmer = Shimmer;
exports.SourcesBlock = SourcesBlock;
exports.Suggestions = Suggestions;
exports.TableBlock = TableBlock;
exports.TextBlock = TextBlock;
exports.ThinkingBlock = ThinkingBlock;
exports.Thread = Thread;
exports.ThreadContext = ThreadContext;
exports.ThreadProvider = ThreadProvider;
exports.ToolBlock = ToolBlock;
exports.ToolCallOptionsProvider = ToolCallOptionsProvider;
exports.TurnActionButton = TurnActionButton;
exports.TurnActions = TurnActions;
exports.TurnActionsProvider = TurnActionsProvider;
exports.TurnErrorNotice = TurnErrorNotice;
exports.UnknownBlock = UnknownBlock;
exports.UserTurn = UserTurn;
exports.WelcomeScreen = WelcomeScreen;
exports.approvalBlock = approvalBlock;
exports.artifactBlock = artifactBlock;
exports.choiceBlock = choiceBlock;
exports.defaultBlocks = defaultBlocks;
exports.defaultLabels = defaultLabels;
exports.errorBlock = errorBlock;
exports.formatDuration = formatDuration;
exports.imageBlock = imageBlock;
exports.messageText = messageText;
exports.planBlock = planBlock;
exports.safeUrl = safeUrl;
exports.shallowEqual = shallowEqual;
exports.sourcesBlock = sourcesBlock;
exports.suggestionGlyph = suggestionGlyph;
exports.tableBlock = tableBlock;
exports.textBlock = textBlock;
exports.thinkingBlock = thinkingBlock;
exports.toolCallBlock = toolCallBlock;
exports.unknownBlock = unknownBlock;
exports.useActiveConversationId = useActiveConversationId;
exports.useBlock = useBlock;
exports.useBlockActions = useBlockActions;
exports.useCanRetry = useCanRetry;
exports.useCapabilities = useCapabilities;
exports.useChatActions = useChatActions;
exports.useChatConfig = useChatConfig;
exports.useChatContext = useChatContext;
exports.useChatEvent = useChatEvent;
exports.useChatRuntime = useChatRuntime;
exports.useComposer = useComposer;
exports.useComposerContext = useComposerContext;
exports.useConversations = useConversations;
exports.useHitl = useHitl;
exports.useHitlChoice = useHitlChoice;
exports.useIsBusy = useIsBusy;
exports.useLabels = useLabels;
exports.useMessage = useMessage;
exports.useMessages = useMessages;
exports.usePreference = usePreference;
exports.useRun = useRun;
exports.useScope = useScope;
exports.useSourceLabel = useSourceLabel;
exports.useStoreSelector = useStoreSelector;
exports.useThread = useThread;
exports.useThreadHandle = useThreadHandle;
exports.useThreadMeta = useThreadMeta;
exports.useThreadScroll = useThreadScroll;
exports.useToolCallOptions = useToolCallOptions;
//# sourceMappingURL=chat.js.map
//# sourceMappingURL=chat.js.map