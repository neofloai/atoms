import { NeofloLogo } from './chunk-QD7WN3WQ.mjs';
import { Stepper, Step, StepLabel, StepContent } from './chunk-KYYJWJY4.mjs';
import { Switch } from './chunk-UOYDG5LA.mjs';
import { TableCell, TableRow, TableBody, TableHead, TableContainer, Table, TableSortLabel } from './chunk-MOQGJS6A.mjs';
import { Link } from './chunk-NNU7YW3C.mjs';
import { List, ListItem, ListItemButton, ListItemIcon, ListItemText } from './chunk-5RZ43IFP.mjs';
import { RadioGroup, Radio } from './chunk-ERKNOLMB.mjs';
import { Select } from './chunk-UZ6VPFRS.mjs';
import { Fade } from './chunk-E7B57RL7.mjs';
import { Collapse } from './chunk-PT67AJQD.mjs';
import { tableAmountType } from './chunk-EESLEZN5.mjs';
import { Snackbar } from './chunk-CU3CURBJ.mjs';
import './chunk-OZW4W5A3.mjs';
import { CircularProgress, LinearProgress } from './chunk-JXDSY4EV.mjs';
import { Dialog, DialogTitle, DialogContent, DialogActions, DialogContentText } from './chunk-7OFUUUTY.mjs';
import { TextField } from './chunk-BBUGZRXE.mjs';
import { Skeleton } from './chunk-PBG7R2PW.mjs';
import { Button } from './chunk-RC57ITQZ.mjs';
import { Tooltip } from './chunk-QRVYEYEP.mjs';
import { Checkbox } from './chunk-7TUIAE26.mjs';
import './chunk-UUZUVMGU.mjs';
import './chunk-R4W77IMF.mjs';
import './chunk-KXSHGXB2.mjs';
import { ToggleButtonGroup, ToggleButton } from './chunk-JSKTCMU2.mjs';
import { Divider } from './chunk-MQEXVKBY.mjs';
import { Tag } from './chunk-GWEPGTXN.mjs';
import { Menu } from './chunk-DN5JFNZL.mjs';
import { MenuItem } from './chunk-3U6QHWAH.mjs';
import { IconButton } from './chunk-QCY6SYJS.mjs';
import { Alert } from './chunk-2UFKG5M5.mjs';
import { BrainIcon, WrenchIcon, TableIcon, FileTextIcon, FilesIcon, WarningIcon, ListChecksIcon, ArrowsOutSimpleIcon, DownloadSimpleIcon, ImageBrokenIcon, CaretDownIcon, CheckIcon, XIcon, MinusIcon, NotePencilIcon, MagnifyingGlassIcon, DotsThreeIcon, PencilSimpleIcon, ArrowUUpLeftIcon, ArchiveIcon, TrashIcon, FolderIcon, CaretRightIcon, PlusIcon, ThumbsDownIcon, ThumbsUpIcon, ArrowClockwiseIcon, CheckCircleIcon, ClockIcon, CalendarBlankIcon, StorefrontIcon, CurrencyCircleDollarIcon, ReceiptIcon, ChartLineIcon, ChartBarIcon, TrayIcon, SparkleIcon, ArrowDownIcon, SidebarSimpleIcon, ClockCounterClockwiseIcon, FileCsvIcon, FileXlsIcon, FilePdfIcon, FileImageIcon, FileDocIcon, FileIcon, PaperclipIcon, FlowArrowIcon, CopyIcon, CaretDoubleRightIcon, StopIcon, ArrowElbowDownLeftIcon } from './chunk-R646FV3W.mjs';
import './chunk-M6SRSI3J.mjs';
import { filterConversations, groupConversations, formatBytes, createChatRuntime, summarizeScope, pickedFile, checkFiles, uid, toErrorInfo } from './chunk-CC7GGHCE.mjs';
export { NEW_THREAD_KEY, TOOL_CALL_TYPES, checkFiles, createChatRuntime, createMemoryStorage, createPersister, createSafeStorage, createStore, createThreadState, createWebStorage, defaultApplyDelta, defaultScopeToRequest, emptyMeta, errorInfoFromCode, filterConversations, formatBytes, frameScheduler, groupConversations, groupKeyFor, interruptRun, linkToolResults, matchesAccept, mergeWorkflowContexts, metaFromBootstrap, normalizeConversationDetail, normalizeMessages, pickedFile, reduceStreamEvent, selectAll, selectedModelOf, sortConversations, summarizeScope, syncScheduler, textFieldOf, toConversationItem, toErrorInfo } from './chunk-CC7GGHCE.mjs';
export { DEFAULT_REST_PATHS, ERROR_CODES, PROTOCOL_VERSION, STANDARD_REVISION, SUGGESTION_ICONS, SseParser, createRestAdapter, isContentBlock, parseStreamEvent, readSse } from './chunk-B7Z3M2NW.mjs';
import { BLOCK_TYPES, defineBlock, parseText, parseThinking, parseToolCall, parseTable, parseSources, parseApproval, parseChoice, parseError, parseArtifact, parseImage, applyPlanDelta, parsePlan, parseFallback, mode, formatValue, formatJsonish, humanizeKey, monoFont, BLOCK_ICON_PX, expandJsonStrings, createBlockRegistry, visuallyHidden, composerGlow } from './chunk-VGIF546S.mjs';
export { BLOCK_ICON_PX, BLOCK_TYPES, applyPlanDelta, createBlockRegistry, defineBlock, formatJsonish, formatTrace, formatValue, humanizeKey, mode, monoFont, parseApproval, parseArtifact, parseChart, parseChoice, parseError, parseFallback, parseImage, parsePlan, parseSources, parseTable, parseText, parseThinking, parseToolCall } from './chunk-VGIF546S.mjs';
import { Typography } from './chunk-ZVEK77C6.mjs';
import { Stack } from './chunk-XMATPOXD.mjs';
import { Box } from './chunk-UVOLAC6I.mjs';
import { Card, CardContent } from './chunk-FOG72GHG.mjs';
import './chunk-KAQ76S5F.mjs';
import { surface, icon, border, radius, text, fontFamilies, elevation, fontWeights } from './chunk-DMWQFVEP.mjs';
export { knownSources, normalizeConfig, resolveCapabilities, scopeGroupsFromWorkflows, stripCredentials } from './chunk-23AQRVOF.mjs';
export { ChatApiError, ChatError, ChatProtocolError, ChatStreamError, ChatTimeoutError, isAbortError, readErrorEnvelope } from './chunk-L7R65VWR.mjs';
import { createContext, memo, forwardRef, useRef, useImperativeHandle, useContext, useMemo, useCallback, useLayoutEffect, useEffect, useState, Component, useSyncExternalStore, useId, Fragment as Fragment$1 } from 'react';
import { jsx, jsxs, Fragment } from 'react/jsx-runtime';
import { Slot } from '@radix-ui/react-slot';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

var BlockErrorBoundary = class extends Component {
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
var ChatContext = createContext(null);
var ThreadContext = createContext(null);
var MessageContext = createContext(null);
var BlockContext = createContext(null);
function useChatContext() {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error(
      "[agentic-chat] This component must be rendered inside <ChatProvider> (or <AgenticChat>, which includes one)."
    );
  }
  return ctx;
}
var useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;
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
  const cache = useRef(null);
  const selectorRef = useRef(selector);
  const equalRef = useRef(isEqual);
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
  return useSyncExternalStore(store.subscribe, getSnapshot, getSnapshot);
}
function useStableArray(value) {
  const ref = useRef(value);
  if (!shallowEqual(ref.current, value)) ref.current = value;
  return ref.current;
}
function useStableObject(value) {
  const ref = useRef(value);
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
    maxSize ? `${formatBytes(maxSize)} each` : "",
    maxTotalSize ? `${formatBytes(maxTotalSize)} total` : ""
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
  fileTooLarge: (name, maxBytes) => `${name} is larger than ${formatBytes(maxBytes)}.`,
  filesTooLarge: (maxBytes) => `Files can add up to ${formatBytes(maxBytes)} in total.`,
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
  const latest = useRef(props);
  latest.current = props;
  const [owned] = useState(() => {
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
    return createChatRuntime({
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
  const mounted = useRef(false);
  useEffect(() => {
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
  useEffect(() => {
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
  const firstControlled = useRef(true);
  useEffect(() => {
    if (firstControlled.current) {
      firstControlled.current = false;
      return;
    }
    const want = props.conversationId;
    if (want === void 0) return;
    if (runtime.session.getState().activeId !== want) void runtime.selectConversation(want);
  }, [props.conversationId, runtime]);
  useEffect(() => runtime.on("activeChange", (id) => latest.current.onConversationChange?.(id)), [runtime]);
  const blocks = useStableArray(props.blocks);
  const registry = useMemo(() => createBlockRegistry(blocks ?? [], props.fallbackBlock), [blocks, props.fallbackBlock]);
  useEffect(() => {
    runtime.setDeltaResolver(registry.deltaResolver);
  }, [runtime, registry]);
  const labelOverrides = useStableObject(props.labels);
  const labels = useMemo(() => ({ ...defaultLabels, ...labelOverrides }), [labelOverrides]);
  const onActionRef = useRef(void 0);
  onActionRef.current = props.onAction;
  const onAction = useMemo(() => (a) => onActionRef.current?.(a), []);
  const fallbackRef = useRef(props.blockErrorFallback);
  fallbackRef.current = props.blockErrorFallback;
  const hasFallback = Boolean(props.blockErrorFallback);
  const value = useMemo(
    () => ({
      runtime,
      registry,
      labels,
      onAction,
      blockErrorFallback: hasFallback ? (e, b) => fallbackRef.current?.(e, b) : void 0
    }),
    [runtime, registry, labels, onAction, hasFallback]
  );
  return /* @__PURE__ */ jsx(ChatContext.Provider, { value, children: props.children });
}
function ThreadProvider({ conversationId, children }) {
  const { runtime } = useChatContext();
  const handle = useMemo(() => runtime.getThread(conversationId), [runtime, conversationId]);
  return /* @__PURE__ */ jsx(ThreadContext.Provider, { value: handle, children });
}
var BUSY = /* @__PURE__ */ new Set(["submitting", "streaming", "cancelling"]);
function useChatRuntime() {
  return useChatContext().runtime;
}
function useLabels() {
  return useContext(ChatContext)?.labels ?? defaultLabels;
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
  const pinned = useContext(ThreadContext);
  const activeKey = useStoreSelector(runtime.session, (s) => s.activeKey);
  const activeId = useStoreSelector(runtime.session, (s) => s.activeId);
  return useMemo(() => pinned ?? runtime.getThread(activeId), [pinned, runtime, activeKey, activeId]);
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
  return useMemo(() => {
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
  const cid = useCallback(() => handle.store.getState().conversationId, [handle]);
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
  const set = useCallback((v) => runtime.setPreference(key, v), [runtime, key]);
  return [value, set];
}
function useConversations() {
  const runtime = useChatRuntime();
  const state = useStoreSelector(runtime.conversations, (s) => s);
  const activeId = useStoreSelector(runtime.session, (s) => s.activeId);
  const [query, setQuery] = useState("");
  const canArchive = useStoreSelector(runtime.chatConfig, (s) => s.capabilities.archive);
  const [archivedPref, setShowArchived] = usePreference("history.showArchived", false);
  const showArchived = canArchive && archivedPref;
  const items = useMemo(
    () => filterConversations(
      state.items.filter((i) => showArchived || !i.archived),
      query
    ),
    [state.items, showArchived, query]
  );
  const groups = useMemo(() => groupConversations(items), [items]);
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
  const summary = useMemo(() => summarizeScope(scope.selection, scope.groups), [scope.selection, scope.groups]);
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
  const ctx = useContext(MessageContext);
  if (!ctx) throw new Error("[agentic-chat] useMessage must be used inside a message (Message.Root / Thread.Messages).");
  return ctx;
}
function useBlock() {
  const ctx = useContext(BlockContext);
  if (!ctx) throw new Error("[agentic-chat] useBlock must be used inside a rendered block.");
  return ctx;
}
function useHitl() {
  const runtime = useChatRuntime();
  const handle = useThreadHandle();
  const ctx = useContext(BlockContext);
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
  return useMemo(() => {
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
  const ref = useRef(listener);
  ref.current = listener;
  useEffect(() => runtime.on(type, (...args) => ref.current(...args)), [runtime, type]);
}
function DefaultCrash() {
  const { labels } = useChatContext();
  return /* @__PURE__ */ jsx("div", { role: "note", "data-block-error": "", children: labels.blockCrashed });
}
function BlockRendererImpl({ block, message, isLast = false }) {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error("[agentic-chat] <Block> must be rendered inside <ChatProvider>.");
  const { registry } = ctx;
  const definition = registry.resolve(block.data);
  const actions = useBlockActions(block, message);
  const parsed = useMemo(() => {
    if (!definition?.parse) return { ok: true, data: block.data };
    try {
      return { ok: true, data: definition.parse(block.data, block) };
    } catch (error) {
      return { ok: false, error };
    }
  }, [definition, block]);
  const Render = parsed.ok ? definition?.render : registry.fallback?.render;
  const blockContext = useMemo(() => ({ block, message, definition }), [block, message, definition]);
  if (!Render) return null;
  return /* @__PURE__ */ jsx(BlockContext.Provider, { value: blockContext, children: /* @__PURE__ */ jsx(
    BlockErrorBoundary,
    {
      resetKey: block.data,
      fallback: (error) => ctx.blockErrorFallback ? ctx.blockErrorFallback(error, block) : /* @__PURE__ */ jsx(DefaultCrash, {}),
      children: /* @__PURE__ */ jsx("div", { "data-block-id": block.id, "data-block-type": block.type, "data-block-status": block.status, style: { minWidth: 0 }, children: /* @__PURE__ */ jsx(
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
var BlockRenderer = memo(
  BlockRendererImpl,
  (a, b) => a.block === b.block && a.isLast === b.isLast && a.message.id === b.message.id && a.message.status === b.message.status
);
function MessageBlocks({ filter, renderGroup, renderBlock }) {
  const msg = useContext(MessageContext);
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
  return /* @__PURE__ */ jsx(Fragment, { children: segments.map((seg, i) => {
    const children = seg.blocks.map((b, j) => {
      const node = /* @__PURE__ */ jsx(
        BlockRenderer,
        {
          block: b,
          message,
          isLast: streaming && i === segments.length - 1 && j === seg.blocks.length - 1
        },
        b.id
      );
      return renderBlock ? /* @__PURE__ */ jsx(Fragment$1, { children: renderBlock(node, b) }, b.id) : node;
    });
    const key = seg.blocks[0].id;
    return /* @__PURE__ */ jsx(Fragment$1, { children: seg.group && renderGroup ? renderGroup(seg.group, children, seg.blocks) : children }, key);
  }) });
}
var ComposerContext = createContext(null);
function useComposerContext() {
  const ctx = useContext(ComposerContext);
  if (!ctx) throw new Error("[agentic-chat] Composer parts must be inside <Composer.Root>.");
  return ctx;
}
var ComposerRoot = forwardRef(
  function ComposerRoot2({ asChild, onSubmit, ...props }, ref) {
    const composer = useComposer();
    const Comp = asChild ? Slot : "form";
    return /* @__PURE__ */ jsx(ComposerContext.Provider, { value: composer, children: /* @__PURE__ */ jsx(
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
var ComposerInput = forwardRef(function ComposerInput2({ submitOnEnter = true, minRows = 1, maxRows = 8, refocus = true, onKeyDown, placeholder, disabled, style, ...props }, ref) {
  const c = useComposerContext();
  const labels = useLabels();
  const inner = useRef(null);
  useImperativeHandle(ref, () => inner.current, []);
  useIsomorphicLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const cs = typeof getComputedStyle === "function" ? getComputedStyle(el) : null;
    const line = cs ? parseFloat(cs.lineHeight) || 20 : 20;
    const pad = cs ? parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) : 0;
    el.style.height = "auto";
    const max = line * maxRows + pad;
    const min = line * minRows + pad;
    el.style.height = `${Math.max(min, Math.min(el.scrollHeight, max))}px`;
    el.style.overflowY = el.scrollHeight > max ? "auto" : "hidden";
  }, [c.text, minRows, maxRows]);
  const wasBusy = useRef(c.busy);
  useIsomorphicLayoutEffect(() => {
    if (refocus && wasBusy.current && !c.busy) inner.current?.focus({ preventScroll: true });
    wasBusy.current = c.busy;
  }, [c.busy, refocus]);
  const blocked = c.blockedByDecision;
  return /* @__PURE__ */ jsx(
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
var ComposerSend = forwardRef(function ComposerSend2({ asChild, disabled, ...props }, ref) {
  const c = useComposerContext();
  const labels = useLabels();
  const Comp = asChild ? Slot : "button";
  return /* @__PURE__ */ jsx(Comp, { ref, type: "submit", "aria-label": labels.send, disabled: disabled || !c.canSend, ...props });
});
var ComposerCancel = forwardRef(function ComposerCancel2({ asChild, onClick, ...props }, ref) {
  const c = useComposerContext();
  const labels = useLabels();
  if (!c.busy) return null;
  const Comp = asChild ? Slot : "button";
  return /* @__PURE__ */ jsx(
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
var ComposerAttachmentInput = forwardRef(
  function ComposerAttachmentInput2({ asChild, multiple = true, onClick, ...props }, ref) {
    const c = useComposerContext();
    const labels = useLabels();
    const input = useRef(null);
    if (!c.attachmentsEnabled) return null;
    const Comp = asChild ? Slot : "button";
    return /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(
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
      /* @__PURE__ */ jsx(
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
  return /* @__PURE__ */ jsx(Fragment, { children: c.attachments.map((a) => children(a, () => c.removeAttachment(a.id))) });
}
var MessageRoot = forwardRef(
  function MessageRoot2({ asChild, ...props }, ref) {
    const ctx = useContext(MessageContext);
    const Comp = asChild ? Slot : "div";
    return /* @__PURE__ */ jsx(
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
  const ctx = useContext(MessageContext);
  if (!ctx) return null;
  if (role && ctx.message.role !== role) return null;
  if (status && !(Array.isArray(status) ? status : [status]).includes(ctx.message.status)) return null;
  if (last !== void 0 && ctx.isLast !== last) return null;
  return /* @__PURE__ */ jsx(Fragment, { children });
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
  return /* @__PURE__ */ jsx(Fragment, { children: list.map((p, i) => children(p, i)) });
}
var SuggestionItem = forwardRef(function SuggestionItem2({ asChild, prompt, onClick, children, ...props }, ref) {
  const { send } = useChatActions();
  const Comp = asChild ? Slot : "button";
  return /* @__PURE__ */ jsx(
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
  return /* @__PURE__ */ jsx(Fragment, { children: children(api) });
}
var ConversationListItem = forwardRef(
  function ConversationListItem2({ asChild, conversation, onClick, children, ...props }, ref) {
    const { activeId } = useConversations();
    const { selectConversation } = useChatActions();
    const Comp = asChild ? Slot : "button";
    const active = activeId === conversation.id;
    return /* @__PURE__ */ jsx(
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
var ConversationListNew = forwardRef(function ConversationListNew2({ asChild, onClick, ...props }, ref) {
  const { newConversation } = useChatActions();
  const Comp = asChild ? Slot : "button";
  return /* @__PURE__ */ jsx(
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
var ChoiceContext = createContext(null);
function useHitlChoice() {
  const ctx = useContext(ChoiceContext);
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
  const [selected, setSelected] = useState(
    Array.isArray(resolved) ? resolved.map(String) : typeof resolved === "string" ? [resolved] : initial
  );
  const toggle = (value) => setSelected((prev) => multiple ? prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value] : [value]);
  return /* @__PURE__ */ jsx(ChoiceContext.Provider, { value: { multiple, selected, toggle, hitl }, children });
}
var HitlOption = forwardRef(function HitlOption2({ asChild, value, onClick, ...props }, ref) {
  const { selected, toggle, multiple, hitl } = useHitlChoice();
  const Comp = asChild ? Slot : "button";
  const checked = selected.includes(value);
  return /* @__PURE__ */ jsx(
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
var HitlSubmit = forwardRef(
  function HitlSubmit2({ asChild, toDecision, disabled, onClick, ...props }, ref) {
    const { selected, multiple, hitl } = useHitlChoice();
    const Comp = asChild ? Slot : "button";
    return /* @__PURE__ */ jsx(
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
var ScrollContext = createContext(null);
function useThreadScroll() {
  const ctx = useContext(ScrollContext);
  if (!ctx) throw new Error("[agentic-chat] useThreadScroll must be used inside <Thread.Root>.");
  return ctx;
}
var BOTTOM_THRESHOLD = 48;
var isAtBottom = (el) => el.scrollHeight - el.scrollTop - el.clientHeight < BOTTOM_THRESHOLD;
function useScrollController() {
  const viewportRef = useRef(null);
  const contentRef = useRef(null);
  const atBottomRef = useRef(true);
  const [atBottom, setAtBottom] = useState(true);
  const onScroll = useCallback(() => {
    const el = viewportRef.current;
    if (!el) return;
    const next = isAtBottom(el);
    atBottomRef.current = next;
    setAtBottom(next);
  }, []);
  const scrollToBottom = useCallback((behavior = "smooth") => {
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
  return useMemo(() => ({ atBottom, scrollToBottom, viewportRef, contentRef, onScroll }), [atBottom, scrollToBottom, onScroll]);
}
var ThreadRoot = forwardRef(function ThreadRoot2({ asChild, ...props }, ref) {
  const controller = useScrollController();
  const Comp = asChild ? Slot : "div";
  return /* @__PURE__ */ jsx(ScrollContext.Provider, { value: controller, children: /* @__PURE__ */ jsx(Comp, { ref, "data-chat-thread": "", ...props }) });
});
var ThreadViewport = forwardRef(function ThreadViewport2({ children, style, onScroll, contentProps, ...props }, ref) {
  const c = useThreadScroll();
  const setRef = (el) => {
    c.viewportRef.current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) ref.current = el;
  };
  return /* @__PURE__ */ jsx(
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
      children: /* @__PURE__ */ jsx("div", { ref: c.contentRef, ...contentProps, children })
    }
  );
});
function DefaultMessage() {
  return /* @__PURE__ */ jsx(MessageBlocks, {});
}
function ThreadMessages({ components, children }) {
  const messages = useThread((s) => s.messages);
  return /* @__PURE__ */ jsx(Fragment, { children: messages.map((m, i) => {
    const isLast = i === messages.length - 1;
    const Custom = m.role === "user" ? components?.UserMessage : components?.AssistantMessage;
    return /* @__PURE__ */ jsx(MessageContext.Provider, { value: { message: m, isLast }, children: children ? children(m, i) : Custom ? /* @__PURE__ */ jsx(Custom, { message: m }) : /* @__PURE__ */ jsx(DefaultMessage, {}) }, m.id);
  }) });
}
function ThreadEmpty({ children }) {
  const show = useThread((s) => s.messages.length === 0 && s.loadStatus !== "loading" && s.loadStatus !== "error");
  return show ? /* @__PURE__ */ jsx(Fragment, { children }) : null;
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
  return ok ? /* @__PURE__ */ jsx(Fragment, { children }) : null;
}
function ThreadStatus({ children }) {
  const label = useThread(
    (s) => s.run.status === "streaming" || s.run.status === "submitting" || s.run.status === "cancelling" ? s.run.statusLabel ?? "" : ""
  );
  return /* @__PURE__ */ jsx("div", { "aria-live": "polite", "aria-atomic": "true", "data-chat-status": "", children: label ? children ? children(label) : label : null });
}
var ThreadScrollToBottom = forwardRef(
  function ThreadScrollToBottom2({ asChild, onClick, ...props }, ref) {
    const c = useThreadScroll();
    if (c.atBottom) return null;
    const Comp = asChild ? Slot : "button";
    return /* @__PURE__ */ jsx(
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
var PRIMARY_TINT = { light: surface.primary.subtle.light, dark: surface.soft.default.dark };
var TONES = {
  primary: { bg: PRIMARY_TINT, line: border.primary.default, glyph: icon.primary[3] },
  warning: { bg: surface.warning.subtle, line: border.warning.default, glyph: icon.warning[3] },
  danger: { bg: surface.error.subtle, line: border.error.default, glyph: icon.error[3] }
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
  const [innerOpen, setInnerOpen] = useState(defaultOpen);
  const isOpen = open ?? innerOpen;
  const bodyId = useId();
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
    pl: indentBody ? `calc(${BLOCK_ICON_PX}px + ${theme.spacing(1.25)})` : 0,
    mx: flushBody ? -2 : 0,
    mb: flushBody ? -2 : 0,
    minWidth: 0
  });
  return /* @__PURE__ */ jsx(
    Card,
    {
      component: "section",
      "aria-label": ariaLabel,
      "aria-busy": busy || void 0,
      sx: (theme) => ({
        overflow: "hidden",
        ...toneSpec ? mode(theme, { backgroundColor: toneSpec.bg, borderColor: toneSpec.line }) : {}
      }),
      children: /* @__PURE__ */ jsxs(CardContent, { children: [
        /* @__PURE__ */ jsxs(
          Stack,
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
              icon2 ? /* @__PURE__ */ jsx(
                Box,
                {
                  "aria-hidden": true,
                  sx: (theme) => ({
                    display: "inline-flex",
                    flexShrink: 0,
                    "& svg": { width: BLOCK_ICON_PX, height: BLOCK_ICON_PX },
                    ...mode(theme, { color: toneSpec?.glyph ?? icon.default.b2 })
                  }),
                  children: icon2
                }
              ) : null,
              /* @__PURE__ */ jsx(
                Typography,
                {
                  variant: "body1",
                  weight: "medium",
                  component: "div",
                  sx: (theme) => ({
                    flex: 1,
                    minWidth: 0,
                    overflowWrap: "anywhere",
                    ...mode(theme, { color: text.default.heading })
                  }),
                  children: title
                }
              ),
              meta !== void 0 && meta !== null ? /* @__PURE__ */ jsx(
                Typography,
                {
                  variant: "body2",
                  component: "div",
                  sx: (theme) => ({ flexShrink: 0, whiteSpace: "nowrap", ...mode(theme, { color: text.default.b3 }) }),
                  children: meta
                }
              ) : null,
              actions ? /* @__PURE__ */ jsx(Stack, { direction: "row", spacing: 0.5, sx: { flexShrink: 0 }, onClick: (e) => e.stopPropagation(), children: actions }) : null,
              collapsible ? /* @__PURE__ */ jsx(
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
                  children: /* @__PURE__ */ jsx(CaretDownIcon, { style: { transition: "transform 150ms ease", transform: isOpen ? "rotate(180deg)" : void 0 } })
                }
              ) : null
            ]
          }
        ),
        hasBody ? collapsible ? /* @__PURE__ */ jsx(Collapse, { in: isOpen, children: /* @__PURE__ */ jsx(Box, { id: bodyId, sx: bodySx, children }) }) : /* @__PURE__ */ jsx(Box, { sx: bodySx, children }) : null,
        footer ? /* @__PURE__ */ jsx(
          Stack,
          {
            direction: "row",
            spacing: 1,
            sx: (theme) => ({
              mt: 1.5,
              flexWrap: "wrap",
              alignItems: "center",
              pl: indentBody ? `calc(${BLOCK_ICON_PX}px + ${theme.spacing(1.25)})` : 0
            }),
            children: footer
          }
        ) : null
      ] })
    }
  );
}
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
  const [left, setLeft] = useState(() => Math.ceil(retryAfter ?? 0));
  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((n) => n - 1), 1e3);
    return () => clearTimeout(t);
  }, [left]);
  return /* @__PURE__ */ jsx(Button, { size: "sm", variant: "error", appearance: "text", disabled: left > 0, onClick: onRetry, children: left > 0 ? labels.tryAgainIn(left) : labels.tryAgain });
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
  return /* @__PURE__ */ jsxs(
    Alert,
    {
      severity: "error",
      floating: true,
      title,
      action: action ?? (retryable && (onRetry || canRetry) ? /* @__PURE__ */ jsx(RetryButton, { retryAfter, onRetry: handler }) : void 0),
      children: [
        message,
        requestId ? /* @__PURE__ */ jsx(Box, { component: "span", sx: (t) => ({ display: "block", mt: 0.5, ...mode(t, { color: text.default.b3 }) }), children: labels.errorReference(requestId) }) : null
      ]
    }
  );
}
function ReconnectButton({ sourceId }) {
  const labels = useLabels();
  const { reconnect } = useChatActions();
  const sourceLabel = useSourceLabel(sourceId);
  const [busy, setBusy] = useState(false);
  return /* @__PURE__ */ jsx(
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
  return /* @__PURE__ */ jsx(
    ErrorNotice,
    {
      title: title ?? error.message,
      message,
      retryable: error.action ? error.action === "retry" : error.retryable !== false,
      retryAfter: error.retryAfter,
      action: reconnect ? /* @__PURE__ */ jsx(ReconnectButton, { sourceId: error.sourceId }) : void 0,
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
    light: gradient(text.default.b3.light, text.default.b1.light),
    dark: gradient(text.default.b3.dark, text.default.b1.dark)
  };
  return /* @__PURE__ */ jsxs(Box, { role: "status", "aria-live": "polite", sx: { minWidth: 0 }, children: [
    children ? /* @__PURE__ */ jsx(
      Typography,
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
          ...mode(theme, { backgroundImage: sweep }),
          "@media (prefers-reduced-motion: reduce)": {
            animation: "none",
            ...mode(theme, { color: text.default.b2 })
          }
        }),
        children
      }
    ) : null,
    bar ? /* @__PURE__ */ jsx(
      Box,
      {
        "aria-hidden": true,
        sx: (theme) => ({
          mt: 1.25,
          height: 8,
          borderRadius: 999,
          overflow: "hidden",
          position: "relative",
          ...mode(theme, { backgroundColor: surface.layers.card3 }),
          "&::after": {
            content: '""',
            position: "absolute",
            inset: 0,
            width: "40%",
            "@keyframes acu-bar": { from: { transform: "translateX(-100%)" }, to: { transform: "translateX(250%)" } },
            animation: "acu-bar 1.6s ease-in-out infinite",
            ...mode(theme, {
              backgroundImage: {
                light: `linear-gradient(90deg, transparent, ${surface.layers.page.light}, transparent)`,
                dark: `linear-gradient(90deg, transparent, ${surface.layers.card6OnColor.dark}, transparent)`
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
  return /* @__PURE__ */ jsx(
    Box,
    {
      component: "span",
      "aria-hidden": true,
      sx: (theme) => ({
        display: "inline-block",
        width: 6,
        height: 6,
        borderRadius: "50%",
        flexShrink: 0,
        ...mode(theme, { backgroundColor: surface.primary.default }),
        "@keyframes acu-pulse": { "0%, 100%": { opacity: 1 }, "50%": { opacity: 0.35 } },
        animation: "acu-pulse 1.2s ease-in-out infinite",
        "@media (prefers-reduced-motion: reduce)": { animation: "none" }
      })
    }
  );
}
var isExternal = (href) => Boolean(href && /^https?:\/\//i.test(href));
function align(a) {
  return a === "left" || a === "center" || a === "right" ? a : void 0;
}
function buildComponents(size) {
  const body = size === "md" ? { variant: "body0" } : { variant: "body1" };
  const spaced = { "&:not(:last-child)": { mb: size === "md" ? 1.5 : 1 } };
  return {
    p: ({ children }) => /* @__PURE__ */ jsx(Typography, { ...body, component: "p", sx: (t) => ({ ...spaced, ...mode(t, { color: text.default.b1 }) }), children }),
    h1: ({ children }) => /* @__PURE__ */ jsx(Typography, { variant: "h5", component: "h3", sx: { mt: 2, mb: 1, "&:first-of-type": { mt: 0 } }, children }),
    h2: ({ children }) => /* @__PURE__ */ jsx(Typography, { variant: "h6", component: "h4", sx: { mt: 2, mb: 1, "&:first-of-type": { mt: 0 } }, children }),
    h3: ({ children }) => /* @__PURE__ */ jsx(Typography, { variant: "body1", weight: "semibold", component: "h5", sx: { mt: 1.5, mb: 0.75 }, children }),
    h4: ({ children }) => /* @__PURE__ */ jsx(Typography, { variant: "body1", weight: "semibold", component: "h6", sx: { mt: 1.5, mb: 0.75 }, children }),
    h5: ({ children }) => /* @__PURE__ */ jsx(Typography, { variant: "body1", weight: "medium", component: "h6", sx: { mt: 1, mb: 0.5 }, children }),
    h6: ({ children }) => /* @__PURE__ */ jsx(Typography, { variant: "body1", weight: "medium", component: "h6", sx: { mt: 1, mb: 0.5 }, children }),
    a: ({ href, children }) => /* @__PURE__ */ jsx(
      Link,
      {
        href,
        target: isExternal(href) ? "_blank" : void 0,
        rel: isExternal(href) ? "noopener noreferrer" : void 0,
        children
      }
    ),
    ul: ({ children }) => /* @__PURE__ */ jsx(Box, { component: "ul", sx: { pl: 3, my: 0, ...spaced }, children }),
    ol: ({ children, start }) => /* @__PURE__ */ jsx(Box, { component: "ol", start, sx: { pl: 3, my: 0, ...spaced }, children }),
    li: ({ children }) => /* @__PURE__ */ jsx(
      Typography,
      {
        ...body,
        component: "li",
        sx: (t) => ({ "&:not(:last-child)": { mb: 0.5 }, ...mode(t, { color: text.default.b1 }) }),
        children
      }
    ),
    blockquote: ({ children }) => /* @__PURE__ */ jsx(
      Box,
      {
        component: "blockquote",
        sx: (t) => ({
          m: 0,
          pl: 1.5,
          borderLeft: "2px solid",
          ...spaced,
          ...mode(t, { borderColor: border.layers.card3, color: text.default.b2 })
        }),
        children
      }
    ),
    hr: () => /* @__PURE__ */ jsx(Divider, { sx: { my: 2 } }),
    code: ({ className, children }) => {
      const block = /language-/.test(className ?? "") || String(children ?? "").includes("\n");
      if (block) return /* @__PURE__ */ jsx("code", { className, children });
      return /* @__PURE__ */ jsx(
        Box,
        {
          component: "code",
          sx: (t) => ({
            fontFamily: monoFont,
            fontSize: "0.9em",
            px: 0.5,
            py: 0.125,
            borderRadius: 0.5,
            ...mode(t, { backgroundColor: surface.layers.card2, color: text.default.heading })
          }),
          children
        }
      );
    },
    pre: ({ children }) => /* @__PURE__ */ jsx(
      Box,
      {
        component: "pre",
        sx: (t) => ({
          m: 0,
          p: 1.5,
          overflowX: "auto",
          borderRadius: 1,
          border: "1px solid",
          fontFamily: monoFont,
          fontSize: t.typography.body2.fontSize,
          lineHeight: t.typography.body2.lineHeight,
          ...spaced,
          ...mode(t, { backgroundColor: surface.layers.card2, borderColor: border.layers.card2, color: text.default.heading }),
          "& code": { fontFamily: "inherit" }
        }),
        children
      }
    ),
    table: ({ children }) => /* @__PURE__ */ jsx(Card, { sx: { ...spaced }, children: /* @__PURE__ */ jsx(TableContainer, { children: /* @__PURE__ */ jsx(Table, { size: "sm", children }) }) }),
    thead: ({ children }) => /* @__PURE__ */ jsx(TableHead, { children }),
    tbody: ({ children }) => /* @__PURE__ */ jsx(TableBody, { children }),
    tr: ({ children }) => /* @__PURE__ */ jsx(TableRow, { children }),
    th: ({ children, style }) => /* @__PURE__ */ jsx(TableCell, { align: align(style?.textAlign), children }),
    td: ({ children, style }) => /* @__PURE__ */ jsx(TableCell, { align: align(style?.textAlign), children }),
    img: ({ src, alt }) => typeof src === "string" ? /* @__PURE__ */ jsx(
      Box,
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
var Markdown = memo(function Markdown2({ children, size = "md", components }) {
  return /* @__PURE__ */ jsx(Box, { sx: { minWidth: 0, overflowWrap: "anywhere" }, children: /* @__PURE__ */ jsx(
    ReactMarkdown,
    {
      remarkPlugins: [remarkGfm],
      components: components ? { ...COMPONENTS[size], ...components } : COMPONENTS[size],
      children
    }
  ) });
});
function TextBlock({ data }) {
  if (!data.text) return null;
  return /* @__PURE__ */ jsx(Markdown, { children: data.text });
}
function ThinkingBlock({ data, status }) {
  const labels = useLabels();
  const streaming = status === "streaming";
  const [open, setOpen] = useState(streaming);
  useEffect(() => {
    if (!streaming) setOpen(false);
  }, [streaming]);
  const seconds = data.durationMs !== void 0 ? Math.round(data.durationMs / 1e3) : void 0;
  const title = streaming ? /* @__PURE__ */ jsx(Shimmer, { children: labels.thinkingLive }) : seconds !== void 0 ? labels.thoughtFor(seconds) : labels.thought;
  return /* @__PURE__ */ jsx(BlockShell, { icon: /* @__PURE__ */ jsx(BrainIcon, {}), title, collapsible: true, open, onOpenChange: setOpen, busy: streaming, children: data.text ? /* @__PURE__ */ jsx(
    Typography,
    {
      variant: "body1",
      component: "div",
      sx: (t) => ({ whiteSpace: "pre-wrap", ...mode(t, { color: text.default.b2 }) }),
      children: data.text
    }
  ) : null });
}
function SourcesBlock({ data, actions }) {
  const labels = useLabels();
  const [checked, setChecked] = useState(
    () => Object.fromEntries(data.items.map((i) => [i.id, i.selected ?? false]))
  );
  const title = data.title ?? labels.sources(data.items.length);
  return /* @__PURE__ */ jsx(BlockShell, { icon: /* @__PURE__ */ jsx(FilesIcon, {}), title, flushBody: true, children: /* @__PURE__ */ jsx(List, { dense: true, children: data.items.map((item) => {
    const href = safeUrl(item.url);
    const primary = item.label;
    if (data.selectable) {
      return /* @__PURE__ */ jsx(ListItem, { disablePadding: true, children: /* @__PURE__ */ jsxs(
        ListItemButton,
        {
          role: "checkbox",
          "aria-checked": Boolean(checked[item.id]),
          onClick: () => {
            const next = !checked[item.id];
            setChecked((c) => ({ ...c, [item.id]: next }));
            actions.emit("source_toggle", { ...item, selected: next });
          },
          children: [
            /* @__PURE__ */ jsx(ListItemIcon, { children: /* @__PURE__ */ jsx(Checkbox, { size: "sm", checked: Boolean(checked[item.id]), tabIndex: -1, "aria-hidden": true }) }),
            /* @__PURE__ */ jsx(ListItemText, { primary, secondary: item.description })
          ]
        }
      ) }, item.id);
    }
    return /* @__PURE__ */ jsx(ListItem, { disablePadding: true, children: /* @__PURE__ */ jsxs(
      ListItemButton,
      {
        ...href ? { component: "a", href, target: "_blank", rel: "noopener noreferrer" } : {},
        onClick: () => actions.emit("open_source", item),
        children: [
          /* @__PURE__ */ jsx(ListItemIcon, { children: /* @__PURE__ */ jsx(FileTextIcon, { size: 14 }) }),
          /* @__PURE__ */ jsx(ListItemText, { primary, secondary: item.description })
        ]
      }
    ) }, item.id);
  }) }) });
}
function ErrorBlock({ data, actions }) {
  const canRetry = useCanRetry();
  return /* @__PURE__ */ jsx(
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
  const fallback = parseFallback(block.data).text;
  if (fallback) return /* @__PURE__ */ jsx(Markdown, { children: fallback });
  if (!isDev()) return null;
  const json = (() => {
    try {
      return JSON.stringify(block.data, null, 2).slice(0, 4e3);
    } catch {
      return String(block.data);
    }
  })();
  return /* @__PURE__ */ jsx(Alert, { severity: "warning", floating: true, title: `${labels.unknownBlock}: ${block.type}`, children: /* @__PURE__ */ jsx(Box, { component: "pre", sx: { m: 0, fontFamily: monoFont, whiteSpace: "pre-wrap", maxHeight: 240, overflow: "auto" }, children: json }) });
}
function BlockCrashNotice() {
  const labels = useLabels();
  return /* @__PURE__ */ jsx(Alert, { severity: "warning", floating: true, title: labels.blockCrashed });
}
var MAX_ENTRIES_SHOWN = 100;
var isBranch = (value) => typeof value === "object" && value !== null;
var entriesOf = (value) => Array.isArray(value) ? value.map((v, i) => [String(i), v]) : Object.entries(value);
var caretSx = (isOpen) => (t) => ({
  display: "inline-flex",
  flexShrink: 0,
  transform: isOpen === false ? "rotate(-90deg)" : "none",
  transition: t.transitions.create("transform", { duration: t.transitions.duration.shorter }),
  "@media (prefers-reduced-motion: reduce)": { transition: "none" },
  ...mode(t, { color: text.default.b3 })
});
var rowSx = { display: "flex", alignItems: "baseline", gap: 0.5, minWidth: 0 };
function Key({ name }) {
  return /* @__PURE__ */ jsxs(Box, { component: "span", sx: (t) => ({ flexShrink: 0, ...mode(t, { color: text.default.b3 }) }), children: [
    name,
    ":"
  ] });
}
function Leaf({ value }) {
  const isLiteral = typeof value === "number" || typeof value === "boolean";
  const shown = typeof value === "string" ? `"${value}"` : value === void 0 ? "undefined" : String(value);
  const color = value === null || value === void 0 ? text.default.subtle : isLiteral ? text.primary[2] : text.default.b1;
  return /* @__PURE__ */ jsx(
    Box,
    {
      component: "span",
      sx: (t) => ({ minWidth: 0, whiteSpace: "pre-wrap", overflowWrap: "anywhere", ...mode(t, { color }) }),
      children: shown
    }
  );
}
function JsonNode({ name, value, depth, openDepth }) {
  const labels = useLabels();
  const [isOpen, setIsOpen] = useState(depth < openDepth);
  const [isShowingAll, setIsShowingAll] = useState(false);
  if (!isBranch(value)) {
    return /* @__PURE__ */ jsxs(Box, { component: "li", sx: { ...rowSx, listStyle: "none" }, children: [
      /* @__PURE__ */ jsx(Box, { component: "span", "aria-hidden": true, sx: caretSx(void 0), children: /* @__PURE__ */ jsx(CaretDownIcon, { size: 12, style: { visibility: "hidden" } }) }),
      name !== void 0 ? /* @__PURE__ */ jsx(Key, { name }) : null,
      /* @__PURE__ */ jsx(Leaf, { value })
    ] });
  }
  const entries = entriesOf(value);
  const shown = isShowingAll ? entries : entries.slice(0, MAX_ENTRIES_SHOWN);
  const [opening, closing] = Array.isArray(value) ? ["[", "]"] : ["{", "}"];
  return /* @__PURE__ */ jsxs(Box, { component: "li", sx: { listStyle: "none" }, children: [
    /* @__PURE__ */ jsxs(
      Box,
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
          "&:focus-visible": { outline: "2px solid", outlineOffset: 1, ...mode(t, { outlineColor: border.primary.focus }) }
        }),
        children: [
          /* @__PURE__ */ jsx(Box, { component: "span", "aria-hidden": true, sx: caretSx(isOpen), children: /* @__PURE__ */ jsx(CaretDownIcon, { size: 12 }) }),
          name !== void 0 ? /* @__PURE__ */ jsx(Key, { name }) : null,
          /* @__PURE__ */ jsx(Box, { component: "span", sx: (t) => mode(t, { color: text.default.b3 }), children: `${opening} ${labels.jsonEntries(entries.length)} ${closing}` })
        ]
      }
    ),
    /* @__PURE__ */ jsx(Collapse, { in: isOpen, unmountOnExit: true, children: /* @__PURE__ */ jsxs(Box, { component: "ul", sx: { m: 0, p: 0, pl: 2 }, children: [
      shown.map(([key, child]) => /* @__PURE__ */ jsx(JsonNode, { name: key, value: child, depth: depth + 1, openDepth }, key)),
      entries.length > shown.length ? /* @__PURE__ */ jsxs(Box, { component: "li", sx: { ...rowSx, listStyle: "none" }, children: [
        /* @__PURE__ */ jsx(Box, { component: "span", "aria-hidden": true, sx: caretSx(void 0), children: /* @__PURE__ */ jsx(CaretDownIcon, { size: 12, style: { visibility: "hidden" } }) }),
        /* @__PURE__ */ jsx(Link, { component: "button", type: "button", onClick: () => setIsShowingAll(true), children: labels.jsonMoreEntries(entries.length - shown.length) })
      ] }) : null
    ] }) })
  ] });
}
function JsonTree({ value, defaultExpandDepth = 1, "aria-label": ariaLabel }) {
  const data = useMemo(() => expandJsonStrings(value), [value]);
  return /* @__PURE__ */ jsx(
    Typography,
    {
      variant: "body2",
      component: "ul",
      "aria-label": ariaLabel,
      sx: { m: 0, p: 0, fontFamily: monoFont, display: "flex", flexDirection: "column" },
      children: /* @__PURE__ */ jsx(JsonNode, { value: data, depth: 0, openDepth: defaultExpandDepth })
    }
  );
}
function KeyValueList({ items }) {
  if (!items.length) return null;
  return /* @__PURE__ */ jsx(
    Box,
    {
      component: "dl",
      sx: {
        display: "grid",
        gridTemplateColumns: "minmax(56px, max-content) minmax(0, 1fr)",
        columnGap: 1.25,
        rowGap: 1,
        m: 0
      },
      children: items.map((item) => /* @__PURE__ */ jsxs(Box, { sx: { display: "contents" }, children: [
        /* @__PURE__ */ jsx(
          Typography,
          {
            variant: "body2",
            component: "dt",
            sx: (theme) => ({ minWidth: 0, overflowWrap: "anywhere", ...mode(theme, { color: text.default.b3 }) }),
            children: item.label ?? item.key
          }
        ),
        /* @__PURE__ */ jsx(
          Typography,
          {
            variant: "body2",
            component: "dd",
            sx: (theme) => ({
              m: 0,
              minWidth: 0,
              overflowWrap: "anywhere",
              ...mode(theme, { color: text.default.b1 })
            }),
            children: item.value
          }
        )
      ] }, item.key))
    }
  );
}
var NO_OPTIONS = {};
var ToolCallOptionsContext = createContext(NO_OPTIONS);
function ToolCallOptionsProvider({
  options,
  children
}) {
  return /* @__PURE__ */ jsx(ToolCallOptionsContext.Provider, { value: options ?? NO_OPTIONS, children });
}
function useToolCallOptions() {
  return useContext(ToolCallOptionsContext);
}
var MAX_RESULTS_SHOWN = 5;
var DEFAULT_VIEWS = ["readable", "json"];
var TRACE_MAX_HEIGHT = 240;
var JSON_VIEW_MAX_HEIGHT = 360;
var PLUMBING = /* @__PURE__ */ new Set(["id", "type", "category", "tool_use_id"]);
function ToolResults({ results, total }) {
  const labels = useLabels();
  const [isExpanded, setIsExpanded] = useState(false);
  const shown = isExpanded ? results : results.slice(0, MAX_RESULTS_SHOWN);
  const more = Math.max(0, total - shown.length);
  const canExpand = shown.length < results.length;
  return /* @__PURE__ */ jsxs(Box, { component: "span", sx: { display: "flex", flexDirection: "column", gap: 0.5 }, children: [
    /* @__PURE__ */ jsx("span", { children: labels.toolResults(total) }),
    shown.map((r, i) => {
      const href = safeUrl(r.url);
      return /* @__PURE__ */ jsxs(Box, { component: "span", sx: { display: "block" }, children: [
        href ? /* @__PURE__ */ jsx(Link, { href, target: "_blank", rel: "noopener noreferrer", children: r.title }) : r.title,
        r.snippet ? /* @__PURE__ */ jsx(Box, { component: "span", sx: (t) => ({ display: "block", ...mode(t, { color: text.default.b3 }) }), children: r.snippet }) : null
      ] }, `${r.title}:${i}`);
    }),
    more && canExpand ? /* @__PURE__ */ jsx(
      Link,
      {
        component: "button",
        type: "button",
        onClick: () => setIsExpanded(true),
        sx: { alignSelf: "flex-start", textAlign: "left" },
        children: labels.toolMoreResults(more)
      }
    ) : more ? /* @__PURE__ */ jsx(Box, { component: "span", sx: (t) => mode(t, { color: text.default.b3 }), children: labels.toolMoreResults(more) }) : null
  ] });
}
function toolRows(data) {
  const items = data.input.map(([k, v]) => ({ key: k, label: humanizeKey(k), value: formatJsonish(v) }));
  if (data.results) {
    const total = data.resultCount ?? data.results.length;
    items.push({ key: "__returned", label: "returned", value: /* @__PURE__ */ jsx(ToolResults, { results: data.results, total }) });
  } else if (data.summary) items.push({ key: "__returned", label: "returned", value: data.summary });
  else if (data.output !== void 0 && data.status !== "running")
    items.push({ key: "__returned", label: "returned", value: formatJsonish(data.output) });
  if (data.error) {
    items.push({
      key: "__error",
      label: "error",
      value: /* @__PURE__ */ jsx(Box, { component: "span", sx: (t) => mode(t, { color: text.error[3] }), children: data.error })
    });
  }
  if (data.httpTrace !== void 0) {
    items.push({
      key: "__trace",
      label: "http trace",
      value: /* @__PURE__ */ jsx(Box, { sx: { maxHeight: TRACE_MAX_HEIGHT, overflow: "auto" }, children: /* @__PURE__ */ jsx(JsonTree, { value: data.httpTrace }) })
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
  const raw = useMemo(() => rawToolCall(block), [block]);
  return /* @__PURE__ */ jsx(Box, { sx: { maxHeight: JSON_VIEW_MAX_HEIGHT, overflow: "auto" }, children: /* @__PURE__ */ jsx(JsonTree, { value: raw, defaultExpandDepth: 2, "aria-label": labels.toolViewJson }) });
}
function resolveViews(views, labels, rows) {
  const readable = {
    id: "readable",
    label: labels.toolViewReadable,
    render: () => rows.length ? /* @__PURE__ */ jsx(KeyValueList, { items: rows }) : null
  };
  const json = {
    id: "json",
    label: labels.toolViewJson,
    render: ({ block }) => /* @__PURE__ */ jsx(ToolJson, { block })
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
    return /* @__PURE__ */ jsxs(Box, { component: "span", sx: { display: "inline-flex", alignItems: "center", gap: 0.75 }, children: [
      /* @__PURE__ */ jsx(CircularProgress, { size: 12, color: "secondary" }),
      labels.toolRunning
    ] });
  }
  if (data.status === "error") return /* @__PURE__ */ jsx(Tag, { variant: "error", label: labels.toolFailed });
  if (data.status === "interrupted") return /* @__PURE__ */ jsx(Tag, { variant: "warning", label: labels.toolInterrupted });
  return data.durationMs !== void 0 ? formatDuration(data.durationMs) : void 0;
}
function ToolBlock({ data, block }) {
  const labels = useLabels();
  const { views: configured } = useToolCallOptions();
  const [chosen, setChosen] = useState(null);
  const rows = toolRows(data);
  const views = resolveViews(configured, labels, rows);
  const current = views.find((v) => v.id === chosen) ?? views[0];
  const hasSwitch = views.length > 1;
  const hasBody = hasSwitch || current.id !== "readable" || rows.length > 0;
  return /* @__PURE__ */ jsx(
    BlockShell,
    {
      icon: /* @__PURE__ */ jsx(WrenchIcon, {}),
      title: data.title ?? data.name,
      meta: toolMeta(data, labels),
      busy: data.status === "running",
      "aria-label": data.name,
      collapsible: hasBody,
      defaultOpen: false,
      children: !hasBody ? null : hasSwitch ? /* @__PURE__ */ jsxs(Stack, { spacing: 1.5, children: [
        /* @__PURE__ */ jsx(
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
            children: views.map((v) => /* @__PURE__ */ jsx(ToggleButton, { value: v.id, children: v.label }, v.id))
          }
        ),
        /* @__PURE__ */ jsx(Fade, { in: true, children: /* @__PURE__ */ jsx(Box, { children: current.render({ data, block }) }) }, current.id)
      ] }) : current.render({ data, block })
    }
  );
}
var same = (a, b) => {
  try {
    return JSON.stringify(a) === JSON.stringify(b);
  } catch {
    return a === b;
  }
};
function DecisionError() {
  const labels = useLabels();
  return /* @__PURE__ */ jsx(Typography, { variant: "body2", component: "span", sx: (t) => mode(t, { color: text.error[3] }), children: labels.decisionFailed });
}
function ApprovalBlock({ data }) {
  const labels = useLabels();
  const hitl = useHitl();
  const [clicked, setClicked] = useState(null);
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
    footer = /* @__PURE__ */ jsx(
      Tag,
      {
        variant: resolvedAs === "approve" ? "success" : "secondary",
        label: resolvedAs === "approve" ? labels.approved : labels.rejected
      }
    );
  } else if (live) {
    footer = /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(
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
      /* @__PURE__ */ jsx(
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
      hitl.status === "failed" ? /* @__PURE__ */ jsx(DecisionError, {}) : null
    ] });
  }
  return /* @__PURE__ */ jsx(BlockShell, { icon: /* @__PURE__ */ jsx(WarningIcon, {}), title: data.title, tone, footer, busy: hitl.isSubmitting, children: data.description || data.details.length ? /* @__PURE__ */ jsxs(Stack, { spacing: 1.5, children: [
    data.description ? /* @__PURE__ */ jsx(Typography, { variant: "body1", component: "div", sx: (t) => mode(t, { color: text.default.b1 }), children: data.description }) : null,
    data.details.length ? /* @__PURE__ */ jsx(
      KeyValueList,
      {
        items: data.details.map(([k, v]) => ({
          key: k,
          label: humanizeKey(k),
          value: typeof v === "string" ? v : formatJsonish(v)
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
  const [selected, setSelected] = useState(() => initialSelection(hitl.decision));
  const locked = !hitl.canSubmit;
  const tooFew = selected.length < data.min;
  const tooMany = data.max !== void 0 && selected.length > data.max;
  const live = hitl.isPending || hitl.isSubmitting;
  const toggle = (value) => setSelected((prev) => prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]);
  const footer = hitl.isResolved ? /* @__PURE__ */ jsx(Tag, { variant: "success", label: labels.submitted }) : live ? /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Button,
      {
        size: "sm",
        disabled: locked || tooFew || tooMany,
        loading: hitl.isSubmitting,
        onClick: () => void hitl.submit(data.multiple ? selected : selected[0] ?? ""),
        children: data.submitLabel ?? labels.submit
      }
    ),
    tooMany && data.max !== void 0 ? /* @__PURE__ */ jsx(Typography, { variant: "body2", component: "span", sx: (t) => mode(t, { color: text.error[3] }), children: labels.selectAtMost(data.max) }) : data.multiple && data.min > 1 && tooFew ? /* @__PURE__ */ jsx(Typography, { variant: "body2", component: "span", sx: (t) => mode(t, { color: text.default.b3 }), children: labels.selectAtLeast(data.min) }) : null,
    hitl.status === "failed" ? /* @__PURE__ */ jsx(DecisionError, {}) : null
  ] }) : null;
  return /* @__PURE__ */ jsx(
    BlockShell,
    {
      icon: /* @__PURE__ */ jsx(ListChecksIcon, {}),
      title: data.title,
      tone: live ? "primary" : "default",
      footer,
      busy: hitl.isSubmitting,
      children: /* @__PURE__ */ jsxs(Stack, { spacing: 1, children: [
        data.description ? /* @__PURE__ */ jsx(Typography, { variant: "body1", component: "div", sx: (t) => mode(t, { color: text.default.b1 }), children: data.description }) : null,
        data.multiple ? /* @__PURE__ */ jsx(Box, { role: "group", "aria-label": data.title, sx: { display: "flex", flexDirection: "column", gap: 0.25 }, children: data.options.map((o) => /* @__PURE__ */ jsx(
          Checkbox,
          {
            label: o.label,
            checked: selected.includes(o.value),
            disabled: locked,
            onChange: () => toggle(o.value)
          },
          o.value
        )) }) : /* @__PURE__ */ jsx(RadioGroup, { "aria-label": data.title, value: selected[0] ?? "", onChange: (_, value) => setSelected([value]), children: data.options.map((o) => /* @__PURE__ */ jsx(Radio, { value: o.value, label: o.label, disabled: locked }, o.value)) })
      ] })
    }
  );
}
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
  const [open, setOpen] = useState(false);
  const content = data.content ?? "";
  const lines = content.split("\n");
  const truncated = lines.length > PREVIEW_LINES;
  const canDownload = Boolean(safeUrl(data.url) || data.content !== void 0);
  const openFull = () => {
    setOpen(true);
    actions.emit("open_artifact", data);
  };
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      BlockShell,
      {
        icon: /* @__PURE__ */ jsx(FileTextIcon, {}),
        title: data.title,
        busy: status === "streaming",
        actions: /* @__PURE__ */ jsxs(Fragment, { children: [
          /* @__PURE__ */ jsx(Tag, { variant: "secondary", label: FORMAT_LABEL[data.format] ?? data.format }),
          content ? /* @__PURE__ */ jsx(Tooltip, { title: labels.openFull, children: /* @__PURE__ */ jsx(IconButton, { size: "sm", variant: "secondary", appearance: "text", "aria-label": labels.openFull, onClick: openFull, children: /* @__PURE__ */ jsx(ArrowsOutSimpleIcon, {}) }) }) : null,
          canDownload ? /* @__PURE__ */ jsx(Tooltip, { title: labels.download, children: /* @__PURE__ */ jsx(
            IconButton,
            {
              size: "sm",
              variant: "secondary",
              appearance: "text",
              "aria-label": labels.download,
              onClick: () => download(data),
              children: /* @__PURE__ */ jsx(DownloadSimpleIcon, {})
            }
          ) }) : null
        ] }),
        children: content ? /* @__PURE__ */ jsx(
          Box,
          {
            component: "pre",
            sx: (t) => ({
              m: 0,
              fontFamily: monoFont,
              fontSize: t.typography.body2.fontSize,
              lineHeight: "22px",
              whiteSpace: "pre-wrap",
              overflowWrap: "anywhere",
              ...mode(t, { color: text.default.b2 }),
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
    /* @__PURE__ */ jsxs(Dialog, { open, onClose: () => setOpen(false), fullWidth: true, maxWidth: "md", scroll: "paper", children: [
      /* @__PURE__ */ jsx(DialogTitle, { onClose: () => setOpen(false), slotProps: { closeButton: { "aria-label": labels.close } }, children: data.title }),
      /* @__PURE__ */ jsx(DialogContent, { dividers: true, children: data.format === "markdown" ? /* @__PURE__ */ jsx(Markdown, { size: "sm", children: content }) : /* @__PURE__ */ jsx(Box, { component: "pre", sx: { m: 0, fontFamily: monoFont, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }, children: content }) })
    ] })
  ] });
}
function ImageBlock({ data, actions }) {
  const labels = useLabels();
  const src = safeUrl(data.src, { allowDataImage: true });
  const [state, setState] = useState(src ? "loading" : "error");
  const [open, setOpen] = useState(false);
  return /* @__PURE__ */ jsxs(Box, { component: "figure", sx: { m: 0, maxWidth: 480 }, children: [
    /* @__PURE__ */ jsxs(
      Box,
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
          ...mode(t, { backgroundColor: surface.layers.card2, borderColor: border.layers.card1 })
        }),
        children: [
          src && state !== "error" ? /* @__PURE__ */ jsx(
            Box,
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
          state === "loading" ? /* @__PURE__ */ jsx(Skeleton, { variant: "rectangular", sx: { position: "absolute", inset: 0, height: "100%" } }) : null,
          state === "error" ? /* @__PURE__ */ jsxs(
            Stack,
            {
              spacing: 1,
              sx: (t) => ({
                position: "absolute",
                inset: 0,
                alignItems: "center",
                justifyContent: "center",
                ...mode(t, { color: icon.default.b3 })
              }),
              children: [
                /* @__PURE__ */ jsx(ImageBrokenIcon, { size: 28 }),
                /* @__PURE__ */ jsx(Typography, { variant: "body2", children: labels.imageFailed })
              ]
            }
          ) : null
        ]
      }
    ),
    data.caption ? /* @__PURE__ */ jsx(
      Typography,
      {
        variant: "body2",
        component: "figcaption",
        sx: (t) => ({ mt: 1, ...mode(t, { color: text.default.b3 }) }),
        children: data.caption
      }
    ) : null,
    /* @__PURE__ */ jsxs(Dialog, { open, onClose: () => setOpen(false), maxWidth: "lg", children: [
      /* @__PURE__ */ jsx(DialogTitle, { onClose: () => setOpen(false), slotProps: { closeButton: { "aria-label": labels.close } }, children: data.caption ?? data.alt ?? "" }),
      /* @__PURE__ */ jsx(DialogContent, { children: src ? /* @__PURE__ */ jsx(
        Box,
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
  if (step.status === "running") return /* @__PURE__ */ jsx(CircularProgress, { size: 12 });
  const glyph2 = step.status === "done" ? /* @__PURE__ */ jsx(CheckIcon, { size: 14 }) : step.status === "failed" ? /* @__PURE__ */ jsx(XIcon, { size: 14 }) : step.status === "skipped" ? /* @__PURE__ */ jsx(MinusIcon, { size: 14 }) : null;
  if (!glyph2) return null;
  const color = step.status === "failed" ? icon.error[3] : icon.default.b3;
  return /* @__PURE__ */ jsx(Box, { component: "span", "aria-hidden": true, sx: (t) => ({ display: "inline-flex", ...mode(t, { color }) }), children: glyph2 });
}
function PlanBlock({ data }) {
  const labels = useLabels();
  const [openIds, setOpenIds] = useState(
    () => new Set(data.steps.filter((s) => (s.status === "running" || s.status === "failed") && s.detail).map((s) => s.id))
  );
  const toggle = (id) => setOpenIds((prev) => {
    const next = new Set(prev);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    return next;
  });
  return /* @__PURE__ */ jsxs(Box, { "aria-label": data.title ?? labels.planRunning, children: [
    data.title ? /* @__PURE__ */ jsx(Typography, { variant: "body1", weight: "medium", component: "div", sx: { mb: 1 }, children: data.title }) : null,
    /* @__PURE__ */ jsx(Stepper, { activeStep: -1, children: data.steps.map((step) => {
      const hasDetail = Boolean(step.detail && (typeof step.detail === "string" || step.detail.length));
      const expanded = hasDetail && openIds.has(step.id);
      const label = step.status === "running" ? /* @__PURE__ */ jsx(Shimmer, { children: step.title }) : /* @__PURE__ */ jsx(Box, { component: "span", children: step.title });
      return /* @__PURE__ */ jsxs(Step, { completed: step.status === "done", active: step.status === "running", expanded, children: [
        /* @__PURE__ */ jsx(StepLabel, { error: step.status === "failed", children: /* @__PURE__ */ jsxs(
          Box,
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
              /* @__PURE__ */ jsx(Box, { component: "span", sx: { flex: 1, minWidth: 0 }, children: label }),
              /* @__PURE__ */ jsx(StepStatusIcon, { step })
            ]
          }
        ) }),
        hasDetail ? /* @__PURE__ */ jsx(StepContent, { children: /* @__PURE__ */ jsx(
          Box,
          {
            sx: (t) => ({
              p: 1.5,
              borderRadius: 1,
              border: "1px solid",
              ...mode(t, { backgroundColor: surface.layers.card2, borderColor: border.layers.card2 })
            }),
            children: typeof step.detail === "string" ? /* @__PURE__ */ jsx(Typography, { variant: "body2", children: step.detail }) : /* @__PURE__ */ jsx(
              KeyValueList,
              {
                items: (step.detail ?? []).map(([k, v]) => ({
                  key: k,
                  label: humanizeKey(k),
                  value: typeof v === "string" ? v : formatJsonish(v)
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
  const [sort, setSort] = useState(null);
  const sorted = useMemo(() => {
    const limited = rows.slice(0, MAX_RENDERED_ROWS);
    if (!sort) return limited;
    const out = [...limited].sort((x, y) => compare(x[sort.key], y[sort.key]));
    return sort.dir === "desc" ? out.reverse() : out;
  }, [rows, sort]);
  const onSort = (key) => setSort((s) => s?.key !== key ? { key, dir: "asc" } : s.dir === "asc" ? { key, dir: "desc" } : null);
  return /* @__PURE__ */ jsx(TableContainer, { sx: { maxHeight }, children: /* @__PURE__ */ jsxs(Table, { size: "sm", stickyHeader: true, children: [
    /* @__PURE__ */ jsx(TableHead, { children: /* @__PURE__ */ jsx(TableRow, { children: columns.map((c) => /* @__PURE__ */ jsx(TableCell, { align: c.align, sortDirection: sort?.key === c.key ? sort.dir : false, children: /* @__PURE__ */ jsx(
      TableSortLabel,
      {
        active: sort?.key === c.key,
        direction: sort?.key === c.key ? sort.dir : "asc",
        onClick: () => onSort(c.key),
        children: c.label
      }
    ) }, c.key)) }) }),
    /* @__PURE__ */ jsx(TableBody, { children: sorted.map((row, i) => /* @__PURE__ */ jsx(TableRow, { children: columns.map((c) => {
      const value = formatValue(row[c.key], { format: c.format, currency: c.currency });
      const numeric = c.format === "currency" || c.format === "number" || c.format === "percent";
      return /* @__PURE__ */ jsx(TableCell, { align: c.align, children: numeric ? /* @__PURE__ */ jsx(Box, { component: "span", sx: tableAmountType, children: value }) : value }, c.key);
    }) }, i)) })
  ] }) });
}
function TableBlock({ data }) {
  const labels = useLabels();
  return /* @__PURE__ */ jsx(BlockShell, { icon: /* @__PURE__ */ jsx(TableIcon, {}), title: data.title ?? "", meta: labels.rows(data.totalRows), flushBody: true, children: data.columns.length ? /* @__PURE__ */ jsx(DataTable, { columns: data.columns, rows: data.rows }) : null });
}
function tableToText(data) {
  const head = data.columns.map((c) => c.label).join("	");
  const body = data.rows.map(
    (r) => data.columns.map((c) => formatValue(r[c.key], { format: c.format, currency: c.currency })).join("	")
  );
  return [data.title, head, ...body].filter(Boolean).join("\n");
}

// src/chat/ui/blocks/index.ts
var choiceTypes = BLOCK_TYPES.choice;
var approvalTypes = BLOCK_TYPES.approval;
var textBlock = defineBlock({
  name: "text",
  type: BLOCK_TYPES.text,
  category: "content",
  parse: parseText,
  render: TextBlock,
  toText: (d) => d.text
});
var thinkingBlock = defineBlock({
  name: "thinking",
  type: BLOCK_TYPES.thinking,
  category: ["reasoning", "thinking"],
  parse: parseThinking,
  render: ThinkingBlock,
  toText: () => ""
});
var toolCallBlock = defineBlock({
  name: "tool_call",
  type: BLOCK_TYPES.toolCall,
  category: "tool",
  parse: parseToolCall,
  render: ToolBlock,
  toText: () => ""
});
var tableBlock = defineBlock({
  name: "table",
  type: BLOCK_TYPES.table,
  parse: parseTable,
  render: TableBlock,
  toText: tableToText
});
var sourcesBlock = defineBlock({
  name: "sources",
  type: BLOCK_TYPES.sources,
  category: ["citation", "sources"],
  parse: parseSources,
  render: SourcesBlock,
  toText: () => ""
});
var approvalBlock = defineBlock({
  name: "approval",
  type: BLOCK_TYPES.approval,
  // Any other HITL block without options reads best as an approval.
  category: "hitl",
  parse: parseApproval,
  render: ApprovalBlock,
  toText: (d) => [d.title, d.description].filter(Boolean).join("\n")
});
var choiceBlock = defineBlock({
  name: "choice",
  type: BLOCK_TYPES.choice,
  // An unknown HITL type that carries options is a choice, not an approval.
  match: (b) => b.category === "hitl" && Array.isArray(b.options) && !approvalTypes.includes(b.type) && !choiceTypes.includes(b.type),
  parse: parseChoice,
  render: ChoiceBlock,
  toText: (d) => d.title
});
var errorBlock = defineBlock({
  name: "error",
  type: BLOCK_TYPES.error,
  category: "error",
  parse: parseError,
  render: ErrorBlock,
  toText: (d) => [d.title, d.message].filter(Boolean).join(": ")
});
var artifactBlock = defineBlock({
  name: "artifact",
  type: BLOCK_TYPES.artifact,
  parse: parseArtifact,
  render: ArtifactBlock,
  toText: (d) => d.content ?? d.title
});
var imageBlock = defineBlock({
  name: "image",
  type: BLOCK_TYPES.image,
  parse: parseImage,
  render: ImageBlock,
  toText: (d) => d.caption ?? d.alt
});
var planBlock = defineBlock({
  name: "plan",
  type: BLOCK_TYPES.plan,
  category: "plan",
  parse: parsePlan,
  applyDelta: applyPlanDelta,
  render: PlanBlock,
  toText: () => ""
});
var unknownBlock = defineBlock({
  name: "unknown",
  match: () => false,
  render: UnknownBlock,
  toText: (_d, block) => parseFallback(block.data).text ?? ""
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
  const [value, setValue] = useState(item.title);
  const [saving, setSaving] = useState(false);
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
  return /* @__PURE__ */ jsxs(Dialog, { open: true, onClose, fullWidth: true, maxWidth: "xs", children: [
    /* @__PURE__ */ jsx(DialogTitle, { onClose, slotProps: { closeButton: { "aria-label": labels.close } }, children: labels.renameTitle }),
    /* @__PURE__ */ jsx(DialogContent, { children: /* @__PURE__ */ jsx(
      Box,
      {
        component: "form",
        onSubmit: (e) => {
          e.preventDefault();
          void submit();
        },
        children: /* @__PURE__ */ jsx(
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
    /* @__PURE__ */ jsxs(DialogActions, { children: [
      /* @__PURE__ */ jsx(Button, { appearance: "text", variant: "secondary", size: "sm", onClick: onClose, children: labels.cancel }),
      /* @__PURE__ */ jsx(Button, { size: "sm", loading: saving, disabled: !value.trim(), onClick: () => void submit(), children: labels.save })
    ] })
  ] });
}
function DeleteDialog({ item, onClose }) {
  const labels = useLabels();
  const { deleteConversation } = useChatActions();
  const [busy, setBusy] = useState(false);
  return /* @__PURE__ */ jsxs(Dialog, { open: true, onClose, role: "alertdialog", maxWidth: "xs", children: [
    /* @__PURE__ */ jsx(DialogTitle, { subtitle: item.title, onClose, slotProps: { closeButton: { "aria-label": labels.close } }, children: labels.deleteTitle }),
    /* @__PURE__ */ jsx(DialogContent, { children: /* @__PURE__ */ jsx(DialogContentText, { children: labels.deleteBody }) }),
    /* @__PURE__ */ jsxs(DialogActions, { children: [
      /* @__PURE__ */ jsx(Button, { appearance: "text", variant: "secondary", size: "sm", onClick: onClose, children: labels.cancel }),
      /* @__PURE__ */ jsx(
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
  const searchId = useId();
  const [menu, setMenu] = useState(null);
  const [renaming, setRenaming] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const closeMenu = () => setMenu(null);
  const loading = history.status === "loading" && history.allItems.length === 0;
  const failed = history.status === "error" && history.allItems.length === 0;
  return /* @__PURE__ */ jsxs(
    Box,
    {
      component: "nav",
      "aria-label": labels.history,
      sx: { display: "flex", flexDirection: "column", height: "100%", minHeight: 0 },
      children: [
        /* @__PURE__ */ jsxs(Stack, { spacing: 1.25, sx: { p: 1.5 }, children: [
          showNewChat ? /* @__PURE__ */ jsx(
            Button,
            {
              size: "sm",
              variant: "secondary",
              appearance: "outline",
              startIcon: /* @__PURE__ */ jsx(NotePencilIcon, {}),
              fullWidth: true,
              onClick: () => void history.create().catch(() => void 0),
              children: labels.newChat
            }
          ) : null,
          /* @__PURE__ */ jsxs(Box, { sx: { position: "relative" }, children: [
            /* @__PURE__ */ jsx(Box, { component: "label", htmlFor: searchId, sx: visuallyHidden, children: labels.searchChats }),
            /* @__PURE__ */ jsx(
              TextField,
              {
                id: searchId,
                fullWidth: true,
                type: "search",
                placeholder: labels.searchChats,
                autoFocus: autoFocusSearch,
                value: history.query,
                onChange: (e) => history.setQuery(e.target.value),
                startAdornment: /* @__PURE__ */ jsx(MagnifyingGlassIcon, { size: 16 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxs(Box, { sx: { flex: 1, minHeight: 0, overflowY: "auto", px: 0.5, pb: 1 }, children: [
          loading ? /* @__PURE__ */ jsx(Stack, { spacing: 1, sx: { px: 1 }, "aria-hidden": true, children: Array.from({ length: 6 }, (_, i) => /* @__PURE__ */ jsx(Skeleton, { variant: "rounded", height: 36 }, i)) }) : null,
          failed ? /* @__PURE__ */ jsx(Box, { sx: { px: 1 }, children: /* @__PURE__ */ jsx(
            Alert,
            {
              severity: "error",
              title: labels.historyError,
              action: /* @__PURE__ */ jsx(Button, { size: "sm", variant: "error", appearance: "text", onClick: () => void history.refresh(), children: labels.tryAgain }),
              children: history.error?.message
            }
          ) }) : null,
          !loading && !failed && history.items.length === 0 ? /* @__PURE__ */ jsx(
            Typography,
            {
              variant: "body1",
              sx: (t) => ({ px: 1.5, py: 3, textAlign: "center", ...mode(t, { color: text.default.b3 }) }),
              children: history.query ? labels.historyNoResults : labels.historyEmpty
            }
          ) : null,
          history.groups.map((group) => /* @__PURE__ */ jsxs(Box, { component: "section", "aria-label": labels[GROUP_LABEL[group.key]], sx: { mb: 1 }, children: [
            /* @__PURE__ */ jsx(
              Typography,
              {
                variant: "caption",
                component: "h3",
                sx: (t) => ({ px: 1.5, pt: 1.5, pb: 0.5, m: 0, ...mode(t, { color: text.default.b3 }) }),
                children: labels[GROUP_LABEL[group.key]]
              }
            ),
            /* @__PURE__ */ jsx(List, { dense: true, children: group.items.map((item) => {
              const active = item.id === history.activeId;
              const running = history.isRunning(item.id);
              return /* @__PURE__ */ jsx(
                ListItem,
                {
                  disablePadding: true,
                  secondaryAction: /* @__PURE__ */ jsx(
                    IconButton,
                    {
                      size: "sm",
                      variant: "secondary",
                      appearance: "text",
                      "aria-label": labels.moreActions(item.title),
                      "aria-haspopup": "menu",
                      onClick: (e) => setMenu({ anchor: e.currentTarget, item }),
                      children: /* @__PURE__ */ jsx(DotsThreeIcon, {})
                    }
                  ),
                  children: /* @__PURE__ */ jsx(
                    ListItemButton,
                    {
                      selected: active,
                      "aria-current": active ? "page" : void 0,
                      onClick: () => {
                        void history.select(item.id);
                        onSelect?.(item.id);
                      },
                      children: /* @__PURE__ */ jsx(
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
        history.canArchive ? /* @__PURE__ */ jsx(Box, { sx: (t) => ({ px: 2, py: 1, borderTop: "1px solid", ...mode(t, { borderColor: border.layers.card1 }) }), children: /* @__PURE__ */ jsx(
          Switch,
          {
            size: "small",
            label: labels.showArchived,
            checked: history.showArchived,
            onChange: (_, checked) => history.setShowArchived(checked)
          }
        ) }) : null,
        /* @__PURE__ */ jsxs(
          Menu,
          {
            anchorEl: menu?.anchor ?? null,
            open: Boolean(menu),
            onClose: closeMenu,
            anchorOrigin: { vertical: "bottom", horizontal: "right" },
            transformOrigin: { vertical: "top", horizontal: "right" },
            children: [
              /* @__PURE__ */ jsxs(
                MenuItem,
                {
                  onClick: () => {
                    if (menu) setRenaming(menu.item);
                    closeMenu();
                  },
                  children: [
                    /* @__PURE__ */ jsx(PencilSimpleIcon, { size: 16 }),
                    labels.rename
                  ]
                }
              ),
              history.canArchive ? /* @__PURE__ */ jsxs(
                MenuItem,
                {
                  onClick: () => {
                    if (menu) void history.archive(menu.item.id, !menu.item.archived).catch(() => void 0);
                    closeMenu();
                  },
                  children: [
                    menu?.item.archived ? /* @__PURE__ */ jsx(ArrowUUpLeftIcon, { size: 16 }) : /* @__PURE__ */ jsx(ArchiveIcon, { size: 16 }),
                    menu?.item.archived ? labels.unarchive : labels.archive
                  ]
                }
              ) : null,
              /* @__PURE__ */ jsxs(
                MenuItem,
                {
                  onClick: () => {
                    if (menu) setDeleting(menu.item);
                    closeMenu();
                  },
                  children: [
                    /* @__PURE__ */ jsx(TrashIcon, { size: 16 }),
                    labels.delete
                  ]
                }
              )
            ]
          }
        ),
        renaming ? /* @__PURE__ */ jsx(RenameDialog, { item: renaming, onClose: () => setRenaming(null) }) : null,
        deleting ? /* @__PURE__ */ jsx(DeleteDialog, { item: deleting, onClose: () => setDeleting(null) }) : null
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
  if (ext === "csv" || type === "text/csv") return { kind: "spreadsheet", glyph: FileCsvIcon };
  if (SPREADSHEET.has(ext) || type.includes("spreadsheet") || type.includes("excel")) return { kind: "spreadsheet", glyph: FileXlsIcon };
  if (ext === "pdf" || type === "application/pdf") return { kind: "pdf", glyph: FilePdfIcon };
  if (IMAGE.has(ext) || type.startsWith("image/")) return { kind: "image", glyph: FileImageIcon };
  if (DOCUMENT.has(ext) || type.includes("word") || type.startsWith("text/")) return { kind: "document", glyph: FileDocIcon };
  return { kind: "file", glyph: FileIcon };
}
function FileCard({ name, contentType, folder, kind, icon: icon2, status = "ready", progress, error, onRemove }) {
  const labels = useLabels();
  const found = folder ? { kind: "folder", glyph: FolderIcon } : fileKindOf(name, contentType);
  const Glyph = found.glyph;
  const detail = status === "uploading" ? labels.uploading : status === "error" ? error ?? labels.uploadFailed : kind ?? labels.fileKind(found.kind);
  return /* @__PURE__ */ jsxs(Card, { component: "article", "aria-label": name, sx: { width: 240, maxWidth: "100%" }, children: [
    /* @__PURE__ */ jsxs(Stack, { direction: "row", spacing: 1.5, sx: { alignItems: "center", p: 1.5 }, children: [
      /* @__PURE__ */ jsx(
        Box,
        {
          "aria-hidden": true,
          sx: (t) => ({
            width: 32,
            height: 32,
            flexShrink: 0,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: `${radius.xs}px`,
            border: "1px solid",
            "& svg": { width: 16, height: 16 },
            ...mode(t, { backgroundColor: surface.layers.card2, borderColor: border.layers.card3, color: icon.default.b1 })
          }),
          children: icon2 ?? /* @__PURE__ */ jsx(Glyph, {})
        }
      ),
      /* @__PURE__ */ jsxs(Box, { sx: { flex: 1, minWidth: 0 }, children: [
        /* @__PURE__ */ jsx(Typography, { variant: "body0", noWrap: true, component: "div", sx: (t) => mode(t, { color: text.default.b1 }), children: name }),
        /* @__PURE__ */ jsx(
          Typography,
          {
            variant: "body1",
            noWrap: true,
            component: "div",
            sx: (t) => mode(t, { color: status === "error" ? text.error[3] : text.default.b3 }),
            children: detail
          }
        )
      ] }),
      onRemove ? /* @__PURE__ */ jsx(IconButton, { size: "sm", variant: "secondary", appearance: "text", "aria-label": labels.removeAttachment(name), onClick: onRemove, children: /* @__PURE__ */ jsx(XIcon, {}) }) : null
    ] }),
    status === "uploading" ? /* @__PURE__ */ jsx(LinearProgress, { variant: progress ? "determinate" : "indeterminate", value: (progress ?? 0) * 100 }) : null
  ] });
}
function AttachmentCard({ attachment }) {
  return /* @__PURE__ */ jsx(FileCard, { name: attachment.filename, size: attachment.size, contentType: attachment.content_type });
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
  const [expanded, setExpanded] = useState(() => /* @__PURE__ */ new Set());
  const [loaded, setLoaded] = useState({});
  const rows = useRef(/* @__PURE__ */ new Map());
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
        /* @__PURE__ */ jsxs(
          MenuItem,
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
              picking && multiple ? /* @__PURE__ */ jsx(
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
              item.icon ? /* @__PURE__ */ jsx(
                Box,
                {
                  component: "span",
                  "aria-hidden": true,
                  sx: (t) => ({ display: "inline-flex", mr: 1, "& svg": { width: 16, height: 16 }, ...mode(t, { color: icon.default.b2 }) }),
                  children: item.icon
                }
              ) : null,
              /* @__PURE__ */ jsxs(Box, { component: "span", sx: { flex: 1, minWidth: 0 }, children: [
                /* @__PURE__ */ jsx(Box, { component: "span", sx: { display: "block" }, children: item.label }),
                item.description ? /* @__PURE__ */ jsx(
                  Typography,
                  {
                    variant: "caption",
                    component: "span",
                    sx: (t) => ({ display: "block", whiteSpace: "normal", ...mode(t, { color: text.default.b3 }) }),
                    children: item.description
                  }
                ) : null
              ] }),
              item.trailing !== void 0 ? /* @__PURE__ */ jsx(Typography, { variant: "body2", component: "span", sx: (t) => ({ ml: 1.5, ...mode(t, { color: text.default.b3 }) }), children: item.trailing }) : null,
              folder ? /* @__PURE__ */ jsx(Box, { component: "span", "aria-hidden": true, sx: (t) => ({ display: "inline-flex", ml: 1, ...mode(t, { color: icon.default.b3 }) }), children: open ? /* @__PURE__ */ jsx(CaretDownIcon, { size: 14 }) : /* @__PURE__ */ jsx(CaretRightIcon, { size: 14 }) }) : null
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
          /* @__PURE__ */ jsxs(MenuItem, { disabled: true, sx: pad, children: [
            /* @__PURE__ */ jsx(CircularProgress, { size: 12 }),
            /* @__PURE__ */ jsx(Box, { component: "span", sx: { ml: 1 }, children: labels.menuLoading })
          ] }, `${item.id}:loading`)
        );
      } else if (status === "error") {
        out.push(
          /* @__PURE__ */ jsx(MenuItem, { onClick: () => load(item, true), sx: pad, children: /* @__PURE__ */ jsx(Box, { component: "span", sx: (t) => mode(t, { color: text.error[3] }), children: labels.menuLoadFailed }) }, `${item.id}:error`)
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
        group.label ? /* @__PURE__ */ jsx(Box, { role: "presentation", sx: { height: 8 } }, `d:${group.id}`) : /* @__PURE__ */ jsx(Divider, { sx: { my: 0.5 } }, `d:${group.id}`)
      );
    }
    if (picking && multiple && group.selectAll && !q) {
      const enabled = items.filter((i) => !i.disabled);
      const all = enabled.length > 0 && enabled.every((i) => checkState(i, selected, false, childrenOf) === "on");
      const action = all ? deselectAllLabel ?? labels.pickerDeselectAll : selectAllLabel ?? labels.pickerSelectAll;
      out.push(
        /* @__PURE__ */ jsxs(
          MenuItem,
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
              /* @__PURE__ */ jsx(
                Typography,
                {
                  variant: "body2",
                  weight: "medium",
                  component: "span",
                  sx: (t) => ({ flex: 1, ...mode(t, { color: text.default.b1 }) }),
                  children: group.label
                }
              ),
              /* @__PURE__ */ jsx(Typography, { variant: "body2", component: "span", sx: (t) => ({ ml: 2, ...mode(t, { color: text.primary[3] }) }), children: action })
            ]
          },
          `h:${group.id}`
        )
      );
    } else if (group.label) {
      out.push(
        /* @__PURE__ */ jsx(
          Typography,
          {
            role: "presentation",
            variant: "body2",
            weight: "medium",
            component: "div",
            sx: (t) => ({ px: 1.25, py: 0.75, ...mode(t, { color: text.default.b1 }) }),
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
      /* @__PURE__ */ jsx(
        Typography,
        {
          role: "presentation",
          variant: "body2",
          component: "div",
          sx: (t) => ({ px: 1, py: 0.75, ...mode(t, { color: text.default.b3 }) }),
          children: labels.menuNoMatches
        },
        "none"
      )
    );
  }
  return /* @__PURE__ */ jsx(Fragment, { children: out });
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
      icon: /* @__PURE__ */ jsx(PaperclipIcon, {}),
      group: "files",
      hidden: !c.attachmentsEnabled,
      onSelect: onAttach
    },
    {
      id: "workflows",
      label: labels.menuWorkflows,
      icon: /* @__PURE__ */ jsx(FlowArrowIcon, {}),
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
        /* @__PURE__ */ jsx(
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
  return /* @__PURE__ */ jsx(Fragment, { children: cards });
}
var glyph = (node) => node ? /* @__PURE__ */ jsx(
  Box,
  {
    component: "span",
    "aria-hidden": true,
    sx: (t) => ({ display: "inline-flex", mr: 1, "& svg": { width: 16, height: 16 }, ...mode(t, { color: icon.default.b2 }) }),
    children: node
  }
) : null;
function ComposerMenu({ menu, appearance = "text" }) {
  const c = useComposerContext();
  const labels = useLabels();
  const fileInput = useRef(null);
  const [anchor, setAnchor] = useState(null);
  const [sub, setSub] = useState(null);
  const [query, setQuery] = useState("");
  const searchId = useId();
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
    if (prev && (prev.group ?? "context") !== (item.group ?? "context")) rows.push(/* @__PURE__ */ jsx(Divider, {}, `rule:${item.id}`));
    rows.push(
      /* @__PURE__ */ jsxs(
        MenuItem,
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
            /* @__PURE__ */ jsx(Box, { component: "span", sx: { flex: 1, minWidth: 0 }, children: item.label }),
            item.submenu ? /* @__PURE__ */ jsx(Box, { component: "span", "aria-hidden": true, sx: (t) => ({ display: "inline-flex", ml: 1, ...mode(t, { color: icon.default.b3 }) }), children: /* @__PURE__ */ jsx(CaretRightIcon, { size: 14 }) }) : null
          ]
        },
        item.id
      )
    );
  });
  const open = items.find((item) => item.id === sub?.id);
  const submenu = open?.submenu;
  const subRows = submenu && "picker" in submenu ? /* @__PURE__ */ jsx(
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
  ) : submenu ? /* @__PURE__ */ jsx(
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
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    c.attachmentsEnabled ? /* @__PURE__ */ jsx(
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
    /* @__PURE__ */ jsx(
      IconButton,
      {
        size: "sm",
        variant: "secondary",
        appearance,
        "aria-label": labels.composerMenu,
        "aria-haspopup": "menu",
        "aria-expanded": Boolean(anchor),
        onClick: (e) => setAnchor(e.currentTarget),
        children: /* @__PURE__ */ jsx(PlusIcon, {})
      }
    ),
    /* @__PURE__ */ jsx(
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
    sub && submenu ? /* @__PURE__ */ jsxs(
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
          submenu.searchable ? /* @__PURE__ */ jsxs(
            Box,
            {
              sx: { pb: 0.5 },
              onKeyDown: (e) => {
                if (e.key !== "Escape" && e.key !== "ArrowDown") e.stopPropagation();
              },
              children: [
                /* @__PURE__ */ jsx(Box, { component: "label", htmlFor: searchId, sx: visuallyHidden, children: labels.menuSearch }),
                /* @__PURE__ */ jsx(
                  TextField,
                  {
                    id: searchId,
                    size: "md",
                    fullWidth: true,
                    value: query,
                    onChange: (e) => setQuery(e.target.value),
                    placeholder: submenu.searchPlaceholder ?? labels.menuSearch,
                    autoFocus: sub.focus,
                    startAdornment: /* @__PURE__ */ jsx(MagnifyingGlassIcon, {})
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
  const labels = useContext(ChatContext)?.labels ?? defaultLabels;
  const [anchor, setAnchor] = useState(null);
  const close = () => setAnchor(null);
  const sections = groups ?? (items ? [{ id: "", items }] : []);
  const options = sections.flatMap((g) => g.items);
  const selected = new Set(value);
  const count = options.filter((o) => selected.has(o.id)).length;
  const summary = triggerLabel ?? (multiple ? labels.pickerSummary(name, count, options.length) : options.find((o) => selected.has(o.id))?.label ?? name);
  const children = [
    /* @__PURE__ */ jsx(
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
    children.push(/* @__PURE__ */ jsx(Divider, { sx: { my: 0.5 } }, "footer-rule"));
    children.push(/* @__PURE__ */ jsx(Box, { children: footerContent }, "footer"));
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(
      Button,
      {
        size: "md",
        variant: "secondary",
        appearance: "outline",
        startIcon: /* @__PURE__ */ jsx(CaretDownIcon, {}),
        "aria-haspopup": "menu",
        "aria-expanded": Boolean(anchor),
        "aria-label": typeof summary === "string" ? `${name}: ${summary}` : name,
        "aria-busy": loading || void 0,
        disabled: disabled || loading || options.length === 0,
        onClick: (e) => setAnchor(e.currentTarget),
        sx: { flexShrink: 0, borderRadius: `${radius.full}px` },
        children: summary
      }
    ),
    /* @__PURE__ */ jsx(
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
  return /* @__PURE__ */ jsx(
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
  return /* @__PURE__ */ jsx(Typography, { role: "alert", variant: "body2", sx: (t) => mode(t, { color: text.error[3] }), children: labels.messageTooLong(maxChars) });
}
function RejectedNotice() {
  const labels = useLabels();
  const [rejected, setRejected] = useState(null);
  useChatEvent("warning", (w) => {
    if (w.code === "attachment_rejected" && Array.isArray(w.data)) setRejected(w.data);
  });
  useEffect(() => {
    if (!rejected) return;
    const t = setTimeout(() => setRejected(null), 5e3);
    return () => clearTimeout(t);
  }, [rejected]);
  if (!rejected?.length) return null;
  return /* @__PURE__ */ jsx(Typography, { role: "alert", variant: "body2", sx: (t) => mode(t, { color: text.error[3] }), children: rejected.map((r) => rejectionMessage(r, labels)).join(" ") });
}
function SendOrStop() {
  const c = useComposerContext();
  const labels = useLabels();
  if (c.busy) {
    return /* @__PURE__ */ jsx(Composer.Cancel, { asChild: true, children: /* @__PURE__ */ jsx(IconButton, { size: "sm", variant: "secondary", "aria-label": labels.stop, children: /* @__PURE__ */ jsx(StopIcon, { weight: "fill" }) }) });
  }
  if (!c.canSend) return null;
  return /* @__PURE__ */ jsx(Composer.Send, { asChild: true, children: /* @__PURE__ */ jsx(IconButton, { size: "sm", "aria-label": labels.send, children: /* @__PURE__ */ jsx(ArrowElbowDownLeftIcon, {}) }) });
}
function ComposerBody({ placement, input, menu, scopePicker, leadingActions, extraActions }) {
  const labels = useLabels();
  const docked = placement === "docked";
  const config = menu === false ? void 0 : scopePicker === false ? (builtIns) => {
    const withoutWorkflows = builtIns.filter((item) => item.id !== "workflows");
    return typeof menu === "function" ? menu(withoutWorkflows) : menu ?? withoutWorkflows;
  } : menu;
  const plus = menu === false ? /* @__PURE__ */ jsx(Composer.AttachmentInput, { asChild: true, children: /* @__PURE__ */ jsx(IconButton, { size: "sm", variant: "secondary", appearance: docked ? "contained" : "text", "aria-label": labels.attach, children: /* @__PURE__ */ jsx(PlusIcon, {}) }) }) : /* @__PURE__ */ jsx(ComposerMenu, { menu: config, appearance: docked ? "contained" : "text" });
  const pill = scopePicker === void 0 ? menu === false ? /* @__PURE__ */ jsx(ScopePicker, {}) : null : scopePicker || null;
  const field = /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Stack, { direction: "row", sx: { flexWrap: "wrap", gap: 1, "&:empty": { display: "none" } }, children: /* @__PURE__ */ jsx(ComposerAttachmentRow, { menu: menu === false ? void 0 : config }) }),
    input
  ] });
  if (docked) {
    return /* @__PURE__ */ jsxs(Stack, { direction: "row", spacing: 1.5, sx: { alignItems: "flex-end", p: 1 }, children: [
      plus,
      /* @__PURE__ */ jsx(Box, { sx: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column", gap: 1, "& textarea": { py: "5px" } }, children: field }),
      pill || leadingActions || extraActions ? /* @__PURE__ */ jsxs(Stack, { direction: "row", spacing: 1, sx: { alignItems: "center", flexShrink: 0 }, children: [
        pill,
        leadingActions,
        extraActions
      ] }) : null,
      /* @__PURE__ */ jsx(SendOrStop, {})
    ] });
  }
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Box, { sx: { display: "flex", flexDirection: "column", gap: 1.5, px: 1.5, pt: 1, pb: 0.5 }, children: field }),
    /* @__PURE__ */ jsx(Box, { sx: { px: 1, pb: 1 }, children: /* @__PURE__ */ jsxs(Stack, { direction: "row", spacing: 1, sx: { alignItems: "center", minHeight: 32 }, children: [
      plus,
      pill,
      leadingActions,
      /* @__PURE__ */ jsx(Box, { sx: { flex: 1 } }),
      extraActions,
      /* @__PURE__ */ jsx(SendOrStop, {})
    ] }) })
  ] });
}
function ComposerAttachmentRow({ menu }) {
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    /* @__PURE__ */ jsx(Composer.Attachments, { children: (a, remove) => /* @__PURE__ */ jsx(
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
    /* @__PURE__ */ jsx(ComposerChosen, { menu })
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
  const [dragging, setDragging] = useState(false);
  const hintId = useId();
  const shown = typeof footer === "function" ? footer(placement) : footer;
  return /* @__PURE__ */ jsxs(Box, { children: [
    /* @__PURE__ */ jsx(Composer.Root, { asChild: true, children: /* @__PURE__ */ jsx(DropZone, { onDragChange: setDragging, children: /* @__PURE__ */ jsx(
      Box,
      {
        "data-placement": placement,
        sx: (t) => ({
          display: "flex",
          flexDirection: "column",
          gap: 0.25,
          borderRadius: `${radius.sm}px`,
          border: "1px solid",
          overflow: "hidden",
          transition: "border-color 120ms ease, box-shadow 160ms ease",
          ...mode(t, {
            backgroundColor: surface.layers.card1,
            borderColor: dragging ? border.primary.focus : border.layers.card3,
            boxShadow: composerGlow.rest
          }),
          "&:focus-within": mode(t, { boxShadow: composerGlow.active }),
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
            ...mode(t, { color: text.default.b1 }),
            // Past `maxRows` the text scrolls inside the card, on a slim bar rather than the
            // platform's full-width one.
            scrollbarWidth: "thin",
            ...mode(t, { scrollbarColor: { light: `${border.default.default.light} transparent`, dark: `${border.default.default.dark} transparent` } }),
            "&::-webkit-scrollbar": { width: 8 },
            "&::-webkit-scrollbar-thumb": { borderRadius: 100, ...mode(t, { backgroundColor: border.default.default }) }
          },
          "& textarea::placeholder": { opacity: 1, ...mode(t, { color: text.default["placeholder on-color"] }) },
          "& textarea:disabled": { cursor: "not-allowed" }
        }),
        children: /* @__PURE__ */ jsx(
          ComposerBody,
          {
            placement,
            menu,
            scopePicker,
            leadingActions,
            extraActions,
            input: /* @__PURE__ */ jsx(Fragment, { children: /* @__PURE__ */ jsx(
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
    /* @__PURE__ */ jsxs(
      Box,
      {
        id: hintId,
        sx: { mt: 1.5, display: "flex", flexDirection: "column", gap: 0.5, alignItems: "center", "&:empty": { display: "none" } },
        children: [
          /* @__PURE__ */ jsx(RejectedNotice, {}),
          /* @__PURE__ */ jsx(TooLongNotice, {}),
          typeof shown === "string" ? /* @__PURE__ */ jsx(Typography, { variant: "body2", component: "p", sx: (t) => ({ m: 0, textAlign: "center", ...mode(t, { color: text.default.b2 }) }), children: shown }) : shown
        ]
      }
    )
  ] });
}
var DropZone = forwardRef(function DropZone2({ children, onDragChange, ...props }, ref) {
  const c = useComposerContext();
  return /* @__PURE__ */ jsx(
    Box,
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
function GroupLabel({ id, label, required }) {
  return /* @__PURE__ */ jsxs(
    Typography,
    {
      id,
      variant: "body2",
      component: "div",
      sx: (t) => ({ mb: 0.5, fontWeight: fontWeights.medium, letterSpacing: "-0.01em", ...mode(t, { color: text.default.b1 }) }),
      children: [
        label,
        required ? /* @__PURE__ */ jsx(
          Box,
          {
            component: "span",
            "aria-hidden": true,
            sx: (t) => ({ ml: 0.5, fontWeight: fontWeights.regular, ...mode(t, { color: text.error[3] }) }),
            children: "*"
          }
        ) : null
      ]
    }
  );
}
function RadioField({ field, value, onChange, disabled }) {
  const labelId = useId();
  return /* @__PURE__ */ jsxs(Box, { children: [
    /* @__PURE__ */ jsx(GroupLabel, { id: labelId, label: field.label, required: field.required }),
    /* @__PURE__ */ jsx(
      RadioGroup,
      {
        "aria-labelledby": labelId,
        "aria-required": field.required || void 0,
        name: field.id,
        value: typeof value === "string" ? value : "",
        onChange: (_, next) => onChange(next),
        children: field.options.map((o) => /* @__PURE__ */ jsx(Radio, { value: o.id, label: o.label, disabled }, o.id))
      }
    )
  ] });
}
function CheckboxesField({ field, value, onChange, disabled }) {
  const labelId = useId();
  const checked = Array.isArray(value) ? value : [];
  return /* @__PURE__ */ jsxs(Box, { role: "group", "aria-labelledby": labelId, children: [
    /* @__PURE__ */ jsx(GroupLabel, { id: labelId, label: field.label, required: field.required }),
    /* @__PURE__ */ jsx(Stack, { children: field.options.map((o) => /* @__PURE__ */ jsx(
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
  return /* @__PURE__ */ jsx(
    Select,
    {
      label: field.label,
      required: field.required,
      value: typeof value === "string" ? value : "",
      onChange: (e) => onChange(String(e.target.value)),
      disabled,
      fullWidth: true,
      children: field.options.map((o) => /* @__PURE__ */ jsx(MenuItem, { value: o.id, children: o.label }, o.id))
    }
  );
}
function TextAnswerField({ field, value, onChange, disabled }) {
  const multiline = field.multiline !== false;
  return /* @__PURE__ */ jsx(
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
  if (field.type === "text") return /* @__PURE__ */ jsx(TextAnswerField, { field, ...props });
  if (field.type === "radio") return /* @__PURE__ */ jsx(RadioField, { field, ...props });
  if (field.type === "checkboxes") return /* @__PURE__ */ jsx(CheckboxesField, { field, ...props });
  return /* @__PURE__ */ jsx(SelectField, { field, ...props });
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
  const input = useRef(null);
  const maxFiles = field.maxFiles ?? FEEDBACK_MAX_FILES;
  const hint = labels.feedbackAttachHint({ accept: field.accept, maxFiles, maxSize: field.maxSize, maxTotalSize: field.maxTotalSize });
  const quiet = (t) => mode(t, { color: text.default.b3 });
  return /* @__PURE__ */ jsxs(Stack, { spacing: 1, children: [
    field.inputs?.picker !== false ? /* @__PURE__ */ jsxs(Box, { children: [
      /* @__PURE__ */ jsx(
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
      /* @__PURE__ */ jsx(
        Button,
        {
          variant: "secondary",
          appearance: "outline",
          startIcon: /* @__PURE__ */ jsx(PaperclipIcon, {}),
          disabled: disabled || entries.length >= maxFiles,
          onClick: () => input.current?.click(),
          children: field.label ?? labels.attach
        }
      )
    ] }) : /* @__PURE__ */ jsx(Typography, { variant: "body2", sx: (t) => mode(t, { color: text.default.b1 }), children: field.label ?? labels.feedbackDropHere }),
    hint ? /* @__PURE__ */ jsx(Typography, { variant: "body2", sx: quiet, children: hint }) : null,
    entries.length ? /* @__PURE__ */ jsx(Stack, { direction: "row", sx: { flexWrap: "wrap", gap: 1 }, children: entries.map((e) => /* @__PURE__ */ jsx(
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
    rejected.length ? /* @__PURE__ */ jsx(Box, { role: "alert", children: rejected.map((r, i) => /* @__PURE__ */ jsx(Typography, { variant: "body2", sx: (t) => mode(t, { color: text.error[3] }), children: rejectionMessage(r, labels) }, `${r.file.name}-${i}`)) }) : null
  ] });
}
function FeedbackDialog(props) {
  const [session, setSession] = useState(0);
  const [wasOpen, setWasOpen] = useState(props.open);
  if (props.open !== wasOpen) {
    setWasOpen(props.open);
    if (props.open) setSession((n) => n + 1);
  }
  return /* @__PURE__ */ jsx(FeedbackSession, { ...props }, session);
}
function FeedbackSession({ open, form, onSubmit, onClose, icon: icon2 }) {
  const labels = useLabels();
  const [answers, setAnswers] = useState({});
  const [entries, setEntries] = useState([]);
  const [rejected, setRejected] = useState([]);
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState(false);
  const [dragging, setDragging] = useState(false);
  const fields = shownFields(form);
  const filesField = filesFieldOf(form);
  const live = useRef({ entries, filesField, sent: false, cleaned: false });
  live.current.entries = entries;
  live.current.filesField = filesField;
  const uploads = useRef(/* @__PURE__ */ new Map());
  const cleanUp = useCallback(() => {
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
  useEffect(() => {
    if (!open) cleanUp();
  }, [open, cleanUp]);
  useEffect(() => {
    live.current.cleaned = false;
    return cleanUp;
  }, [cleanUp]);
  const update = (id, patch) => setEntries((list) => list.map((e) => e.id === id ? { ...e, ...patch } : e));
  const addFiles = (files) => {
    if (!filesField || sending) return;
    const current = live.current.entries.map((e) => pickedFile(e.file));
    const checked = checkFiles(files, { ...filesField, maxFiles: filesField.maxFiles ?? FEEDBACK_MAX_FILES }, current);
    setRejected(checked.rejected);
    if (!checked.accepted.length) return;
    const { upload, discard } = filesField;
    const added = checked.accepted.map(
      (file) => ({ id: uid("fb_"), file, status: upload ? "uploading" : "ready", progress: 0 })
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
        if (!controller.signal.aborted) update(entry.id, { status: "error", error: toErrorInfo(error).message });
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
  return /* @__PURE__ */ jsxs(Dialog, { open, onClose: close, maxWidth: "xs", fullWidth: true, children: [
    /* @__PURE__ */ jsx(DialogTitle, { icon: icon2 ?? /* @__PURE__ */ jsx(ThumbsDownIcon, {}), onClose: close, slotProps: { closeButton: { disabled: sending } }, children: form.title ?? labels.feedbackDialogTitle }),
    /* @__PURE__ */ jsx(DialogContent, { children: /* @__PURE__ */ jsxs(
      Box,
      {
        ...fileDropHandlers({ enabled: takes("drop"), onFiles: addFiles, onDragChange: setDragging }),
        onPaste,
        sx: { position: "relative" },
        children: [
          /* @__PURE__ */ jsxs(Stack, { spacing: 2, children: [
            fields.map(
              (field) => field.type === "files" ? /* @__PURE__ */ jsx(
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
              ) : /* @__PURE__ */ jsx(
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
            failed ? /* @__PURE__ */ jsx(Alert, { severity: "error", title: labels.feedbackFailedTitle, children: labels.feedbackFailedMessage }) : null,
            form.hint ?? labels.feedbackHint ? /* @__PURE__ */ jsx(Typography, { variant: "body2", sx: (t) => mode(t, { color: text.default.b3 }), children: form.hint ?? labels.feedbackHint }) : null
          ] }),
          dragging ? /* @__PURE__ */ jsx(DropOverlay, { label: labels.feedbackDropHere }) : null
        ]
      }
    ) }),
    /* @__PURE__ */ jsxs(DialogActions, { children: [
      /* @__PURE__ */ jsx(Button, { variant: "secondary", appearance: "outline", onClick: close, disabled: sending, children: labels.cancel }),
      /* @__PURE__ */ jsx(Button, { onClick: () => void submit(), disabled: !ready, loading: sending, children: form.submitLabel ?? labels.submit })
    ] })
  ] });
}
function DropOverlay({ label }) {
  return /* @__PURE__ */ jsx(
    Box,
    {
      "aria-hidden": true,
      sx: (t) => ({
        position: "absolute",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: `${radius.sm}px`,
        border: "2px dashed",
        pointerEvents: "none",
        ...mode(t, { borderColor: border.primary.focus, backgroundColor: surface.layers.card1, color: text.default.b1 })
      }),
      children: /* @__PURE__ */ jsx(Typography, { variant: "body2", children: label })
    }
  );
}
var TurnActionButton = forwardRef(function TurnActionButton2({ label, pressed, children, ...props }, ref) {
  return /* @__PURE__ */ jsx(Tooltip, { title: label, children: /* @__PURE__ */ jsx(
    Box,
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
        borderRadius: `${radius.xs}px`,
        background: "transparent",
        cursor: "pointer",
        "& svg": { width: 14, height: 14 },
        ...mode(t, { color: pressed ? icon.default.b1 : icon.default.b2 }),
        "&:hover": mode(t, { backgroundColor: surface.default.default, color: icon.default.b1 }),
        "&:focus-visible": { outline: "2px solid", outlineOffset: 0, ...mode(t, { outlineColor: border.primary.focus }) }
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
var TurnActionsContext = createContext(null);
var RATINGS_KEY = "feedback.ratings";
var givenSinceLoad = /* @__PURE__ */ new WeakMap();
function useNow() {
  const [now, setNow] = useState(() => /* @__PURE__ */ new Date());
  useEffect(() => {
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
  const [given, setGiven] = useState(() => givenSinceLoad.get(runtime) ?? {});
  const [toast, setToast] = useState(null);
  const [asking, setAsking] = useState(null);
  const [open, setOpen] = useState(false);
  const conversationId = useThread((s) => s.conversationId);
  const onFeedback = options ? options.onFeedback : void 0;
  const ratingOf = options ? options.ratingOf : void 0;
  const remember2 = useCallback(
    (messageId, rating) => {
      const entries = Object.entries({ ...ratings, [messageId]: rating }).slice(-200);
      setRatings(Object.fromEntries(entries));
      const next = { ...givenSinceLoad.get(runtime), [messageId]: rating };
      givenSinceLoad.set(runtime, next);
      setGiven(next);
    },
    [ratings, setRatings, runtime]
  );
  const ratingFor = useCallback(
    (message) => given[message.id] ?? ratingOf?.(message) ?? ratings[message.id],
    [given, ratingOf, ratings]
  );
  const value = useMemo(() => {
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
  return /* @__PURE__ */ jsxs(TurnActionsContext.Provider, { value, children: [
    children,
    onFeedback ? /* @__PURE__ */ jsxs(Fragment, { children: [
      asking && form ? /* @__PURE__ */ jsx(
        FeedbackDialog,
        {
          open,
          form,
          onSubmit: submit,
          onClose: () => setOpen(false),
          icon: asking.rating === "good" ? /* @__PURE__ */ jsx(ThumbsUpIcon, {}) : /* @__PURE__ */ jsx(ThumbsDownIcon, {})
        }
      ) : null,
      /* @__PURE__ */ jsx(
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
  const [copied, setCopied] = useState(false);
  const value = blockText(message, registry);
  if (!value || typeof navigator === "undefined" || !navigator.clipboard) return null;
  return /* @__PURE__ */ jsx(
    TurnActionButton,
    {
      label: copied ? labels.copied : labels.copy,
      onClick: () => {
        void navigator.clipboard.writeText(value).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        });
      },
      children: copied ? /* @__PURE__ */ jsx(CheckIcon, {}) : /* @__PURE__ */ jsx(CopyIcon, {})
    }
  );
}
function TurnActions({ message }) {
  const labels = useLabels();
  const ctx = useContext(TurnActionsContext);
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
  return /* @__PURE__ */ jsxs(
    Stack,
    {
      direction: "row",
      spacing: 1.25,
      className: hover ? "acu-turn-actions" : void 0,
      sx: { alignItems: "center", ml: -0.5 },
      children: [
        /* @__PURE__ */ jsxs(Stack, { direction: "row", sx: { alignItems: "center" }, children: [
          options.onFeedback && ctx ? /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx(TurnActionButton, { label: labels.feedbackGood, pressed: rating === "good", onClick: () => ctx.rate(message, "good"), children: /* @__PURE__ */ jsx(ThumbsUpIcon, { weight: rating === "good" ? "fill" : "regular" }) }),
            /* @__PURE__ */ jsx(TurnActionButton, { label: labels.feedbackBad, pressed: rating === "bad", onClick: () => ctx.rate(message, "bad"), children: /* @__PURE__ */ jsx(ThumbsDownIcon, { weight: rating === "bad" ? "fill" : "regular" }) })
          ] }) : null,
          options.copy !== false ? /* @__PURE__ */ jsx(CopyAction, { message }) : null,
          retry && state.newest && state.idle && (typeof retry === "function" || question) ? /* @__PURE__ */ jsx(
            TurnActionButton,
            {
              label: labels.askAgain,
              onClick: () => typeof retry === "function" ? retry(message) : void send(question).catch(() => void 0),
              children: /* @__PURE__ */ jsx(ArrowClockwiseIcon, {})
            }
          ) : null,
          options.extra?.(message)
        ] }),
        when ? /* @__PURE__ */ jsxs(
          Typography,
          {
            variant: "caption",
            component: "span",
            sx: (t) => ({ display: "inline-flex", gap: 1.25, ...mode(t, { color: text.default.subtle }) }),
            children: [
              /* @__PURE__ */ jsx("span", { "aria-hidden": true, children: "\u2022" }),
              /* @__PURE__ */ jsx(Box, { component: "time", dateTime: message.createdAt, children: when })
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
  return /* @__PURE__ */ jsx(Message.Root, { asChild: true, children: /* @__PURE__ */ jsxs(Box, { sx: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 1 }, children: [
    message.attachments?.length ? /* @__PURE__ */ jsx(Stack, { direction: "row", sx: { flexWrap: "wrap", gap: 1, justifyContent: "flex-end" }, children: message.attachments.map((a, i) => /* @__PURE__ */ jsx(AttachmentCard, { attachment: a }, `${a.url}:${i}`)) }) : null,
    body ? /* @__PURE__ */ jsx(
      Box,
      {
        sx: (t) => ({
          maxWidth: "min(70%, 510px)",
          px: 1.5,
          py: 1,
          borderRadius: `${radius.sm}px`,
          whiteSpace: "pre-wrap",
          overflowWrap: "anywhere",
          ...mode(t, {
            backgroundColor: surface.primary.subtleHover,
            color: text.default.b1
          })
        }),
        children: /* @__PURE__ */ jsx(Typography, { variant: "body0", component: "div", children: body })
      }
    ) : null
  ] }) });
}
function AssistantTurn({ message }) {
  const labels = useLabels();
  const waiting = message.status === "streaming" && message.blocks.length === 0;
  const failed = message.status === "interrupted" || message.status === "error" && message.error;
  return /* @__PURE__ */ jsx(Message.Root, { asChild: true, children: /* @__PURE__ */ jsxs(
    Box,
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
        /* @__PURE__ */ jsx(MessageBlocks, {}),
        waiting ? /* @__PURE__ */ jsx(Shimmer, { children: labels.thinkingLive }) : null,
        failed && message.error ? /* @__PURE__ */ jsx(
          TurnErrorNotice,
          {
            error: message.error,
            title: message.status === "interrupted" ? labels.interrupted : message.error.message,
            message: message.status === "interrupted" ? message.error.message : void 0
          }
        ) : failed ? /* @__PURE__ */ jsx(ErrorNotice, { title: labels.interrupted }) : null,
        message.status === "cancelled" ? /* @__PURE__ */ jsx(Typography, { variant: "body2", sx: (t) => mode(t, { color: text.default.b3 }), children: labels.stopped }) : null,
        message.status !== "streaming" ? /* @__PURE__ */ jsx(TurnActions, { message }) : null
      ]
    }
  ) });
}
function RunStatus() {
  const label = useThread((s) => BUSY3.has(s.run.status) ? s.run.statusLabel : void 0);
  return /* @__PURE__ */ jsx(Box, { "aria-live": "polite", "aria-atomic": "true", sx: { minHeight: 0 }, children: /* @__PURE__ */ jsx(Fade, { in: Boolean(label), unmountOnExit: true, children: /* @__PURE__ */ jsx(Box, { sx: { display: "inline-flex" }, children: /* @__PURE__ */ jsx(
    Tag,
    {
      appearance: "outline",
      variant: "secondary",
      icon: /* @__PURE__ */ jsx(Box, { component: "span", sx: { display: "inline-flex", alignItems: "center", justifyContent: "center" }, children: /* @__PURE__ */ jsx(PulseDot, {}) }),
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
  return /* @__PURE__ */ jsxs(Fragment, { children: [
    state.submitting ? /* @__PURE__ */ jsx(Shimmer, { children: labels.thinkingLive }) : null,
    /* @__PURE__ */ jsx(RunStatus, {}),
    state.failedBeforeReply ? /* @__PURE__ */ jsx(TurnErrorNotice, { error: state.failedBeforeReply }) : null
  ] });
}
var WELCOME_WIDTH = 640;
var SUGGESTION_GLYPHS = {
  sparkle: SparkleIcon,
  inbox: TrayIcon,
  warning: WarningIcon,
  chart: ChartBarIcon,
  trend: ChartLineIcon,
  document: FileTextIcon,
  receipt: ReceiptIcon,
  money: CurrencyCircleDollarIcon,
  vendor: StorefrontIcon,
  calendar: CalendarBlankIcon,
  clock: ClockIcon,
  check: CheckCircleIcon,
  search: MagnifyingGlassIcon
};
function suggestionGlyph(name) {
  return (name && Object.prototype.hasOwnProperty.call(SUGGESTION_GLYPHS, name) ? SUGGESTION_GLYPHS[name] : void 0) ?? SparkleIcon;
}
var REMOVED_KEY = "suggestions.removed";
function ChatSuggestions({ prompts, removable = true, sx }) {
  const labels = useLabels();
  const meta = useThreadMeta();
  const [removed, setRemoved] = usePreference(REMOVED_KEY, []);
  const list = (prompts ?? meta.suggestedPrompts).filter((p) => !removed.includes(p.prompt));
  const rows = useRef([]);
  const [refocus, setRefocus] = useState(null);
  useEffect(() => {
    if (refocus === null) return;
    const next = rows.current.slice(0, list.length);
    next[Math.min(refocus, next.length - 1)]?.focus();
    setRefocus(null);
  }, [refocus, list.length]);
  if (!list.length) return null;
  return /* @__PURE__ */ jsx(
    Box,
    {
      component: "ul",
      "aria-label": labels.suggestionsLabel,
      sx: [
        { listStyle: "none", m: 0, px: 1, py: 0, width: "100%", display: "flex", flexDirection: "column", gap: 0.5 },
        ...Array.isArray(sx) ? sx : sx ? [sx] : []
      ],
      children: /* @__PURE__ */ jsx(Suggestions.Root, { prompts: list, children: (p, i) => {
        const Glyph = suggestionGlyph(p.icon);
        return /* @__PURE__ */ jsxs(
          Box,
          {
            component: "li",
            sx: (t) => ({
              display: "flex",
              alignItems: "center",
              borderRadius: `${radius.sm}px`,
              transition: "background-color 120ms ease",
              "&:hover, &:focus-within": mode(t, { backgroundColor: surface.default.default }),
              "& [data-remove]": { opacity: 0, transition: "opacity 120ms ease" },
              "&:hover [data-remove], &:focus-within [data-remove]": { opacity: 1 },
              "@media (hover: none)": { "& [data-remove]": { opacity: 1 } }
            }),
            children: [
              /* @__PURE__ */ jsx(Suggestions.Item, { prompt: p, asChild: true, children: /* @__PURE__ */ jsxs(
                Box,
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
                    borderRadius: `${radius.sm}px`,
                    background: "transparent",
                    cursor: "pointer",
                    textAlign: "left",
                    fontFamily: "inherit",
                    ...t.typography.body0,
                    ...mode(t, { color: text.default.b3 }),
                    "&:focus-visible": { outline: "2px solid", outlineOffset: -2, ...mode(t, { outlineColor: border.primary.focus }) },
                    "& svg": { flexShrink: 0, ...mode(t, { color: icon.default.b3 }) }
                  }),
                  children: [
                    /* @__PURE__ */ jsx(Glyph, { size: 16, "aria-hidden": true }),
                    /* @__PURE__ */ jsx(Box, { component: "span", sx: { flex: 1, minWidth: 0 }, children: p.label })
                  ]
                }
              ) }),
              removable ? /* @__PURE__ */ jsx(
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
                  children: /* @__PURE__ */ jsx(XIcon, {})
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
  return /* @__PURE__ */ jsxs(Stack, { sx: { alignItems: "center", width: "100%", maxWidth: WELCOME_WIDTH, mx: "auto", pt: 6, pb: 3 }, children: [
    /* @__PURE__ */ jsxs(Stack, { spacing: 1.5, sx: { alignItems: "center", textAlign: "center" }, children: [
      /* @__PURE__ */ jsx(Box, { "aria-hidden": true, sx: (t) => ({ display: "inline-flex", p: 0.75, ...mode(t, { color: text.default.heading }) }), children: /* @__PURE__ */ jsx(NeofloLogo, { size: 28 }) }),
      creating ? /* @__PURE__ */ jsx(Skeleton, { variant: "text", width: 320, height: 48 }) : /* @__PURE__ */ jsx(
        Typography,
        {
          variant: "h3",
          component: "h2",
          weight: "regular",
          sx: (t) => ({ m: 0, fontFamily: fontFamilies.product.display, ...mode(t, { color: text.default.b1 }) }),
          children: meta.greeting || labels.welcomeTitle
        }
      )
    ] }),
    composer ? /* @__PURE__ */ jsx(Box, { sx: { width: "100%", mt: 4 }, children: composer }) : null,
    /* @__PURE__ */ jsx(ChatSuggestions, { sx: { mt: composer ? 2.5 : 4 } })
  ] });
}
function ThreadSkeleton() {
  return /* @__PURE__ */ jsxs(Stack, { spacing: 3, "aria-hidden": true, children: [
    /* @__PURE__ */ jsx(Skeleton, { variant: "rounded", height: 48, width: "45%", sx: { alignSelf: "flex-end" } }),
    /* @__PURE__ */ jsxs(Stack, { spacing: 1, children: [
      /* @__PURE__ */ jsx(Skeleton, { variant: "text", width: "90%" }),
      /* @__PURE__ */ jsx(Skeleton, { variant: "text", width: "75%" }),
      /* @__PURE__ */ jsx(Skeleton, { variant: "text", width: "60%" })
    ] })
  ] });
}
function FollowOnSend() {
  const { scrollToBottom } = useThreadScroll();
  const lastUserId = useThread((s) => {
    const last = s.messages[s.messages.length - 1];
    return last?.role === "user" ? last.id : void 0;
  });
  const prev = useRef(lastUserId);
  useEffect(() => {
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
  return /* @__PURE__ */ jsx(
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
  return /* @__PURE__ */ jsx(Thread.Root, { asChild: true, children: /* @__PURE__ */ jsxs(Box, { sx: { position: "relative", flex: 1, minHeight: 0, display: "flex", flexDirection: "column" }, children: [
    /* @__PURE__ */ jsx(FollowOnSend, {}),
    /* @__PURE__ */ jsx(Thread.Viewport, { style: { flex: 1, minHeight: 0 }, children: /* @__PURE__ */ jsxs(Box, { sx: { maxWidth, mx: "auto", px: 2, pt: 3, pb: 2, display: "flex", flexDirection: "column", gap: 4.5 }, children: [
      loadStatus === "loading" && empty && !(centered && creating) ? /* @__PURE__ */ jsx(ThreadSkeleton, {}) : null,
      loadStatus === "error" ? /* @__PURE__ */ jsx(LoadError, {}) : null,
      centered ? /* @__PURE__ */ jsx(WelcomeScreen, { composer: welcomeComposer }) : /* @__PURE__ */ jsx(Thread.Empty, { children: /* @__PURE__ */ jsx(Welcome, {}) }),
      /* @__PURE__ */ jsx(
        Thread.Messages,
        {
          components: {
            UserMessage: components?.UserTurn ?? UserTurn,
            AssistantMessage: components?.AssistantTurn ?? AssistantTurn
          }
        }
      ),
      /* @__PURE__ */ jsx(PendingTurn, {})
    ] }) }),
    /* @__PURE__ */ jsx(Thread.ScrollToBottom, { asChild: true, children: /* @__PURE__ */ jsx(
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
          boxShadow: elevation.medium,
          ...mode(t, { backgroundColor: surface.layers.card1 })
        }),
        children: /* @__PURE__ */ jsx(ArrowDownIcon, {})
      }
    ) })
  ] }) });
}
function ChatHeader({ title, actions, historyOpen, onToggleHistory }) {
  const labels = useLabels();
  const meta = useThreadMeta();
  const { newConversation } = useChatActions();
  return /* @__PURE__ */ jsxs(
    Stack,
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
        ...mode(t, { borderColor: border.layers.card1 })
      }),
      children: [
        onToggleHistory ? /* @__PURE__ */ jsx(Tooltip, { title: historyOpen ? labels.closeHistory : labels.openHistory, children: /* @__PURE__ */ jsx(
          IconButton,
          {
            size: "sm",
            variant: "secondary",
            appearance: "text",
            "aria-label": historyOpen ? labels.closeHistory : labels.openHistory,
            "aria-expanded": historyOpen,
            onClick: onToggleHistory,
            children: /* @__PURE__ */ jsx(SidebarSimpleIcon, {})
          }
        ) }) : null,
        /* @__PURE__ */ jsxs(Box, { sx: { flex: 1, minWidth: 0 }, children: [
          /* @__PURE__ */ jsx(
            Typography,
            {
              variant: "body1",
              weight: "medium",
              component: "h1",
              noWrap: true,
              sx: (t) => ({ m: 0, ...mode(t, { color: text.default.heading }) }),
              children: title ?? meta.title
            }
          ),
          meta.subtitle ? /* @__PURE__ */ jsx(Typography, { variant: "body2", component: "div", noWrap: true, sx: (t) => mode(t, { color: text.default.b3 }), children: meta.subtitle }) : null
        ] }),
        actions,
        /* @__PURE__ */ jsx(Tooltip, { title: labels.newChat, children: /* @__PURE__ */ jsx(
          IconButton,
          {
            size: "sm",
            variant: "secondary",
            appearance: "text",
            "aria-label": labels.newChat,
            onClick: () => void newConversation().catch(() => void 0),
            children: /* @__PURE__ */ jsx(NotePencilIcon, {})
          }
        ) })
      ]
    }
  );
}
function ChatRail({ onOpenHistory, onSearch, footer }) {
  const labels = useLabels();
  const { newConversation } = useChatActions();
  const button = (label, icon2, onClick) => /* @__PURE__ */ jsx(Tooltip, { title: label, placement: "left", children: /* @__PURE__ */ jsx(IconButton, { size: "sm", variant: "secondary", appearance: "text", "aria-label": label, onClick, children: icon2 }) });
  return /* @__PURE__ */ jsxs(
    Box,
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
        ...mode(t, { borderColor: border.layers.card2, backgroundColor: surface.layers.page })
      }),
      children: [
        /* @__PURE__ */ jsxs(Stack, { spacing: 1, sx: { alignItems: "center" }, children: [
          button(labels.newChat, /* @__PURE__ */ jsx(PlusIcon, {}), () => void newConversation().catch(() => void 0)),
          button(labels.openHistory, /* @__PURE__ */ jsx(ClockCounterClockwiseIcon, {}), onOpenHistory),
          button(labels.searchChats, /* @__PURE__ */ jsx(MagnifyingGlassIcon, {}), onSearch)
        ] }),
        footer ? /* @__PURE__ */ jsx(Stack, { spacing: 1, sx: { alignItems: "center" }, children: footer }) : null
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
  const ref = useRef(null);
  const [width, setWidth] = useState(null);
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
  const report = useRef(onTitleChange);
  useIsomorphicLayoutEffect(() => {
    report.current = onTitleChange;
  });
  useEffect(() => {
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
  const [overlayOpen, setOverlayOpen] = useState(false);
  const historyOpen = history && (compact ? overlayOpen : wideOpen);
  const toggleHistory = () => compact ? setOverlayOpen((o) => !o) : setWideOpen(!wideOpen);
  const rail = navigation === "rail";
  const [searching, setSearching] = useState(false);
  const openHistory = (search) => {
    setSearching(search);
    if (compact) setOverlayOpen(true);
    else setWideOpen(true);
  };
  const Header = components?.Header ?? ChatHeader;
  const History = components?.History ?? ChatHistory;
  const ComposerSlot = components?.Composer ?? ChatComposer;
  const centered = useWelcomeOpen() && !components?.Welcome;
  const [wasCentered, setWasCentered] = useState(centered);
  const [moved, setMoved] = useState(false);
  if (wasCentered !== centered) {
    setWasCentered(centered);
    setMoved(true);
  }
  const composer = (placement) => /* @__PURE__ */ jsx(ComposerSlot, { ...composerProps, placement, autoFocus: composerProps?.autoFocus || moved });
  return /* @__PURE__ */ jsxs(
    Box,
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
            ...mode(t, { backgroundColor: surface.layers.page, color: text.default.b1 })
          };
        },
        ...Array.isArray(sx) ? sx : sx ? [sx] : []
      ],
      children: [
        historyOpen && !rail ? /* @__PURE__ */ jsx(
          Box,
          {
            sx: (t) => ({
              width: compact ? "min(320px, 85%)" : 280,
              flexShrink: 0,
              borderRight: "1px solid",
              ...mode(t, { borderColor: border.layers.card1, backgroundColor: surface.layers.card1 }),
              ...compact ? { position: "absolute", top: 0, bottom: 0, left: 0, zIndex: 2, boxShadow: elevation.large } : {}
            }),
            children: /* @__PURE__ */ jsx(History, { onSelect: compact ? () => setOverlayOpen(false) : void 0 })
          }
        ) : null,
        compact && historyOpen ? /* @__PURE__ */ jsx(Box, { "aria-hidden": true, onClick: () => setOverlayOpen(false), sx: { position: "absolute", inset: 0, zIndex: 1 } }) : null,
        /* @__PURE__ */ jsx(TurnActionsProvider, { options: turnActions, children: /* @__PURE__ */ jsx(ToolCallOptionsProvider, { options: toolCalls, children: /* @__PURE__ */ jsxs(Box, { sx: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
          header ? /* @__PURE__ */ jsx(
            Header,
            {
              title,
              actions: headerActions,
              historyOpen,
              onToggleHistory: history && !rail ? toggleHistory : void 0
            }
          ) : null,
          /* @__PURE__ */ jsx(ChatThread, { components, maxWidth, welcomeComposer: centered ? composer("welcome") : void 0 }),
          centered ? null : (
            // The same column as the thread, padding included, so the composer's edges line up with
            // the messages above it.
            /* @__PURE__ */ jsx(Box, { sx: { pb: 2, pt: 0.5 }, children: /* @__PURE__ */ jsx(Box, { sx: { maxWidth, mx: "auto", px: 2 }, children: composer("docked") }) })
          )
        ] }) }) }),
        rail && history && historyOpen ? /* @__PURE__ */ jsxs(
          Box,
          {
            sx: (t) => ({
              width: compact ? "min(320px, 85%)" : 232,
              flexShrink: 0,
              display: "flex",
              flexDirection: "column",
              borderLeft: "1px solid",
              ...mode(t, { borderColor: border.layers.card2, backgroundColor: surface.layers.page }),
              ...compact ? { position: "absolute", top: 0, bottom: 0, right: 0, zIndex: 2, boxShadow: elevation.large } : {}
            }),
            children: [
              /* @__PURE__ */ jsx(Box, { sx: { display: "flex", justifyContent: "flex-end", px: 1, pt: 1 }, children: /* @__PURE__ */ jsx(Tooltip, { title: labels.closeHistory, children: /* @__PURE__ */ jsx(
                IconButton,
                {
                  size: "sm",
                  variant: "secondary",
                  appearance: "text",
                  "aria-label": labels.closeHistory,
                  "aria-expanded": true,
                  onClick: () => compact ? setOverlayOpen(false) : setWideOpen(false),
                  children: /* @__PURE__ */ jsx(CaretDoubleRightIcon, {})
                }
              ) }) }),
              /* @__PURE__ */ jsx(Box, { sx: { flex: 1, minHeight: 0 }, children: /* @__PURE__ */ jsx(History, { onSelect: compact ? () => setOverlayOpen(false) : void 0, autoFocusSearch: searching }) })
            ]
          }
        ) : rail && history ? /* @__PURE__ */ jsx(ChatRail, { onOpenHistory: () => openHistory(false), onSearch: () => openHistory(true), footer: railFooter }) : null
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
  const allBlocks = useMemo(() => [...defaultBlocks, ...blocks ?? []], [blocks]);
  return /* @__PURE__ */ jsx(
    ChatProvider,
    {
      ...provider,
      blocks: allBlocks,
      fallbackBlock: fallbackBlock ?? unknownBlock,
      blockErrorFallback: blockErrorFallback ?? (() => /* @__PURE__ */ jsx(BlockCrashNotice, {})),
      children: /* @__PURE__ */ jsx(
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

export { AgenticChat, ApprovalBlock, ArtifactBlock, AssistantTurn, AttachmentCard, BlockRenderer as Block, BlockContext, BlockCrashNotice, BlockErrorBoundary, BlockShell, ChatComposer, ChatContext, ChatHeader, ChatHistory, ChatProvider, ChatRail, ChatSuggestions, ChatThread, ChoiceBlock, Composer, ComposerMenu, ComposerPicker, ConversationList, DataTable, ErrorBlock, ErrorNotice, FeedbackDialog, FileCard, Hitl, ImageBlock, JsonTree, KeyValueList, Markdown, Message, MessageBlocks, MessageContext, PendingTurn, PlanBlock, PulseDot, RetryButton, RunStatus, ScopePicker, Shimmer, SourcesBlock, Suggestions, TableBlock, TextBlock, ThinkingBlock, Thread, ThreadContext, ThreadProvider, ToolBlock, ToolCallOptionsProvider, TurnActionButton, TurnActions, TurnActionsProvider, TurnErrorNotice, UnknownBlock, UserTurn, WelcomeScreen, approvalBlock, artifactBlock, choiceBlock, defaultBlocks, defaultLabels, errorBlock, formatDuration, imageBlock, messageText, planBlock, safeUrl, shallowEqual, sourcesBlock, suggestionGlyph, tableBlock, textBlock, thinkingBlock, toolCallBlock, unknownBlock, useActiveConversationId, useBlock, useBlockActions, useCanRetry, useCapabilities, useChatActions, useChatConfig, useChatContext, useChatEvent, useChatRuntime, useComposer, useComposerContext, useConversations, useHitl, useHitlChoice, useIsBusy, useLabels, useMessage, useMessages, usePreference, useRun, useScope, useSourceLabel, useStoreSelector, useThread, useThreadHandle, useThreadMeta, useThreadScroll, useToolCallOptions };
//# sourceMappingURL=chat.mjs.map
//# sourceMappingURL=chat.mjs.map