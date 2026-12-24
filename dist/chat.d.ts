import { g as ContentBlock, H as HitlDecision, k as Source, j as SuggestedPrompt, A as Attachment } from './types-DIbFGuRy.js';
export { f as CancelResult, n as ChatCapabilities, C as ChatConfig, o as ChatLimits, p as CheckpointEvent, q as ConfigModel, r as ConfigSource, s as ConfigWorkflow, m as ConnectionState, t as ConnectionStatus, l as ContentBlockDelta, u as ContentBlockDeltaEvent, v as ContentBlockStartEvent, w as ContentBlockStopEvent, a as ConversationBootstrap, c as ConversationDetail, d as ConversationPatch, b as ConversationSummary, D as DefaultMessage, x as ERROR_CODES, y as ErrorCode, z as ErrorEnvelope, B as ErrorEvent, E as Ext, F as HitlMessage, I as ISODateString, M as MessageDeltaEvent, G as MessageRole, J as MessageStartEvent, K as MessageStopEvent, P as PROTOCOL_VERSION, L as STANDARD_REVISION, N as SUGGESTION_ICONS, S as SendMessageBody, O as StatusEvent, h as StopReason, e as StreamEvent, Q as StreamEventType, R as SuggestionIcon, U as UpdatedConversation, i as Usage, W as WireMessage, T as WorkflowContext, V as WorkflowName } from './types-DIbFGuRy.js';
import { FileRules, ChatRuntime, ThreadHandle, ChatRuntimeOptions, Store, SendOptions, RuntimeEvents, AddAttachmentsResult, ScopeSummary, UploadOptions } from './chat/core.js';
export { AttachmentOptions, CapabilityOverrides, ChatApiError, ChatError, ChatProtocolError, ChatStreamError, ChatTimeoutError, ConnectionRequiredInfo, ErrorCodeInput, ErrorEnvelopeFields, FileCheckResult, FileRejection, FileRejectionCode, Listener, MaybePromise, MemoryStorage, NEW_THREAD_KEY, ParseResult, PersistOptions, PersistenceOptions, Persister, PickedFile, ResolvedPersistence, RuntimeWarning, Scheduler, ScopeConfig, SessionState, SetStateOptions, SseMessage, SseParser, StorageAdapter, StorageKind, checkFiles, createChatRuntime, createMemoryStorage, createPersister, createSafeStorage, createStore, createWebStorage, defaultScopeToRequest, errorInfoFromCode, filterConversations, formatBytes, frameScheduler, groupConversations, groupKeyFor, isAbortError, isContentBlock, knownSources, matchesAccept, mergeWorkflowContexts, metaFromBootstrap, normalizeConfig, normalizeConversationDetail, normalizeMessages, parseStreamEvent, pickedFile, readErrorEnvelope, readSse, resolveCapabilities, scopeGroupsFromWorkflows, selectAll, selectedModelOf, sortConversations, stripCredentials, summarizeScope, syncScheduler, toConversationItem, toErrorInfo } from './chat/core.js';
import { C as ChatAdapter } from './adapter-kH2NvjXX.js';
export { P as ProtocolWarning, S as SendMessageOptions } from './adapter-kH2NvjXX.js';
export { D as DEFAULT_REST_PATHS, a as RestAdapterOptions, R as RestPaths, b as RetryOptions, U as UnauthorizedInfo, c as createRestAdapter } from './rest-adapter-DAT99itR.js';
import { C as ChatBlock, b as ChatMessage, L as LoadStatus, c as ChatErrorInfo, d as ConversationItem, e as ConversationGroup, f as Capabilities, g as ChatConfigState, h as ComposerAttachment, a as CheckpointState, R as RunState, S as ScopeGroup, i as ScopeSelection, T as ThreadState, j as ThreadMeta, M as MessageStatus } from './stream-reducer-BgiZ6t2c.js';
export { B as BlockStatus, k as CheckpointStatus, l as ComposerAttachmentStatus, m as ComposerState, n as ConfigStatus, o as ConversationGroupKey, p as ConversationsState, D as DeltaHandler, E as ErrorAction, P as PendingCheckpoint, q as ReduceContext, r as ScopeItem, s as ScopeState, t as TOOL_CALL_TYPES, u as createThreadState, v as defaultApplyDelta, w as emptyMeta, x as interruptRun, y as linkToolResults, z as reduceStreamEvent, A as textFieldOf } from './stream-reducer-BgiZ6t2c.js';
import { a as BlockDefinition, d as BlockRegistry, e as ChatAction, f as BlockActions, T as ToolCallData, B as BlockRenderProps, E as ErrorData, S as SourcesData, g as TextData, h as ThinkingData, A as ApprovalData, i as ChoiceData, j as ArtifactData, I as ImageData, P as PlanData, k as TableColumn, l as TableData } from './parsers-DP39-b4t.js';
export { m as BLOCK_TYPES, C as ChartData, b as ChartKind, c as ChartSeries, n as ChoiceOption, F as FallbackData, o as FormatOptions, q as PlanStep, r as PlanStepStatus, s as SourceItem, t as ToolResultItem, u as ToolStatus, V as ValueFormat, v as applyPlanDelta, w as formatJsonish, x as formatTrace, y as formatValue, z as humanizeKey, D as parseApproval, G as parseArtifact, p as parseChart, H as parseChoice, J as parseError, K as parseFallback, L as parseImage, M as parsePlan, N as parseSources, O as parseTable, Q as parseText, R as parseThinking, U as parseToolCall } from './parsers-DP39-b4t.js';
import * as react from 'react';
import { Component, ReactNode, ErrorInfo, TextareaHTMLAttributes, ComponentType, HTMLAttributes, ButtonHTMLAttributes } from 'react';
import * as react_jsx_runtime from 'react/jsx-runtime';
import * as _mui_material from '@mui/material';
import { BoxProps } from '@mui/material';
import { Icon } from '@phosphor-icons/react';
import { Components } from 'react-markdown';

/**
 * Declares how one kind of block renders. Register it through `blocks` on `ChatProvider` or
 * `AgenticChat`; later definitions win, so a product can override any built-in.
 *
 * ```tsx
 * const invoiceCard = defineBlock<InvoiceData>({
 *   type: 'invoice_card',
 *   parse: (b) => ({ number: String(b.number), total: Number(b.total) }),
 *   render: ({ data, actions }) => <InvoiceCard {...data} onOpen={() => actions.emit('open_invoice', data)} />,
 * });
 * ```
 */
declare function defineBlock<TData = ContentBlock>(definition: BlockDefinition<TData>): BlockDefinition<TData>;
/**
 * Resolution order: `match()` functions (latest first), then an exact `type`, then a
 * `category`, then the fallback. A product's own type (`<product>.<name>`) skips the category
 * step: a built-in must never render another product's card, so it goes to the fallback,
 * which shows the block's `fallback_text`.
 */
declare function createBlockRegistry(definitions: readonly BlockDefinition[], fallback?: BlockDefinition): BlockRegistry;

interface BlockErrorBoundaryProps {
    children: ReactNode;
    /** Rendered instead of a block that threw. */
    fallback: (error: Error) => ReactNode;
    /** Changing this resets the boundary (e.g. the block's data changed). */
    resetKey?: unknown;
    onError?: (error: Error, info: ErrorInfo) => void;
}
interface State {
    error: Error | null;
    resetKey: unknown;
}
/** Keeps one crashing card from taking the whole thread down. */
declare class BlockErrorBoundary extends Component<BlockErrorBoundaryProps, State> {
    state: State;
    static getDerivedStateFromError(error: Error): Partial<State>;
    static getDerivedStateFromProps(props: BlockErrorBoundaryProps, state: State): Partial<State> | null;
    componentDidCatch(error: Error, info: ErrorInfo): void;
    render(): ReactNode;
}

/** Every string the UI shows. Override any of them through `labels` for copy or translation. */
/** The kinds a file card tells apart, by extension or content type. */
type FileKind = 'spreadsheet' | 'pdf' | 'document' | 'image' | 'folder' | 'file';
interface ChatLabels {
    composerPlaceholder: string;
    composerAwaitingDecision: string;
    composerLabel: string;
    send: string;
    stop: string;
    attach: string;
    removeAttachment: (name: string) => string;
    uploading: string;
    uploadFailed: string;
    /** A file refused because the list is full. */
    filesTooMany: (max: number) => string;
    /** A file refused for its type. */
    fileWrongType: (name: string) => string;
    /** A file refused for its size. */
    fileTooLarge: (name: string, maxBytes: number) => string;
    /** A file refused because the files together would be too large. */
    filesTooLarge: (maxBytes: number) => string;
    scopeAll: string;
    scopeSome: (count: number) => string;
    scopeNone: string;
    scopeSelectAll: string;
    scopeDeselectAll: string;
    scopeLabel: string;
    /** A multiple-choice `ComposerPicker`'s trigger text, from its `name`. */
    pickerSummary: (name: string, selected: number, total: number) => string;
    /** A `ComposerPicker` group heading's action. */
    pickerSelectAll: string;
    pickerDeselectAll: string;
    newChat: string;
    history: string;
    openHistory: string;
    closeHistory: string;
    searchChats: string;
    rename: string;
    renameTitle: string;
    save: string;
    delete: string;
    deleteTitle: string;
    deleteBody: string;
    archive: string;
    unarchive: string;
    showArchived: string;
    hideArchived: string;
    cancel: string;
    moreActions: (title: string) => string;
    historyEmpty: string;
    historyNoResults: string;
    historyError: string;
    running: string;
    groupToday: string;
    groupYesterday: string;
    groupPrevious7: string;
    groupPrevious30: string;
    groupOlder: string;
    thinkingLive: string;
    thoughtFor: (seconds: number) => string;
    thought: string;
    toolRunning: string;
    toolFailed: string;
    toolInterrupted: string;
    toolResults: (count: number) => string;
    toolMoreResults: (count: number) => string;
    /** The tool card's view switch, for screen readers. */
    toolViews: string;
    toolViewJson: string;
    toolViewReadable: string;
    /** A JSON tree branch's size: "4 items". */
    jsonEntries: (count: number) => string;
    /** A long JSON tree branch's button for the entries it holds back. */
    jsonMoreEntries: (count: number) => string;
    rows: (count: number) => string;
    sources: (count: number) => string;
    sourcesTitle: string;
    approve: string;
    reject: string;
    approved: string;
    rejected: string;
    submit: string;
    submitted: string;
    selectAtLeast: (count: number) => string;
    selectAtMost: (count: number) => string;
    decisionFailed: string;
    tryAgain: string;
    tryAgainIn: (seconds: number) => string;
    /** The button on a `connection_required` / `connection_expired` error. */
    reconnect: (source?: string) => string;
    /** Under an error, for bug reports. */
    errorReference: (requestId: string) => string;
    messageTooLong: (max: number) => string;
    openFull: string;
    close: string;
    download: string;
    imageFailed: string;
    planRunning: string;
    copy: string;
    copied: string;
    jumpToLatest: string;
    loadError: string;
    reload: string;
    interrupted: string;
    stopped: string;
    unknownBlock: string;
    blockCrashed: string;
    welcomeTitle: string;
    /** The composer's placeholder on the empty chat, where it sits under the greeting. */
    welcomePlaceholder: string;
    /** The suggested prompts' list. */
    suggestionsLabel: string;
    /** The × on a suggested prompt. */
    dismissSuggestion: (label: string) => string;
    /** The composer's + button, which opens the menu. */
    composerMenu: string;
    /** The + menu's attach item. */
    menuAttach: string;
    /** The + menu's workflows item. */
    menuWorkflows: string;
    /** The search field at the top of a submenu. */
    menuSearch: string;
    /** A submenu search that matches nothing. */
    menuNoMatches: string;
    /** A folder in a menu, loading what is inside it. */
    menuLoading: string;
    /** A folder whose contents failed to load; choosing the row tries again. */
    menuLoadFailed: string;
    /** Under an answer: the thumbs-up button. */
    feedbackGood: string;
    /** Under an answer: the thumbs-down button. */
    feedbackBad: string;
    /** Under the newest answer: the button that asks its question again. */
    askAgain: string;
    /** The toast after feedback is sent. */
    feedbackThanksTitle: string;
    feedbackThanksMessage: string;
    /** The toast when `onFeedback` fails. */
    feedbackFailedTitle: string;
    feedbackFailedMessage: string;
    /** The thumbs-down dialog. */
    feedbackDialogTitle: string;
    feedbackIssueLabel: string;
    feedbackDetailsLabel: string;
    feedbackHint: string;
    /** The thumbs-up dialog's title, when `feedbackForms.good` gives it a form. */
    feedbackGoodDialogTitle: string;
    /** The feedback dialog while files are dragged over it, and its files field with the picker off. */
    feedbackDropHere: string;
    /** The line under a files field, from its rules: "PNG or JPG · up to 3 files · 5 MB each". Empty without rules. */
    feedbackAttachHint: (rules: Pick<FileRules, 'accept' | 'maxFiles' | 'maxSize' | 'maxTotalSize'>) => string;
    /** What a file card says a file is: "Spreadsheet", "PDF document", "Folder"… */
    fileKind: (kind: FileKind) => string;
    /** When an answer was given, under it: "just now", "40 mins ago", "Yesterday", "12 Nov". */
    timeAgo: (date: Date, now: Date) => string;
}
declare const defaultLabels: ChatLabels;

interface ChatContextValue {
    runtime: ChatRuntime;
    registry: BlockRegistry;
    labels: ChatLabels;
    onAction?: (action: ChatAction) => void;
}
declare const ChatContext: react.Context<ChatContextValue | null>;
/** Pins hooks to one conversation instead of the active one (galleries, side-by-side chats). */
declare const ThreadContext: react.Context<ThreadHandle | null>;
interface MessageContextValue {
    message: ChatMessage;
    /** The last message in the thread. */
    isLast: boolean;
}
declare const MessageContext: react.Context<MessageContextValue | null>;
interface BlockContextValue {
    block: ChatBlock;
    message: ChatMessage;
    definition?: BlockDefinition;
}
declare const BlockContext: react.Context<BlockContextValue | null>;
declare function useChatContext(): ChatContextValue;

interface ChatProviderProps extends Partial<Omit<ChatRuntimeOptions, 'adapter'>> {
    /** A runtime you created with `createChatRuntime`. Takes precedence over `adapter`. */
    runtime?: ChatRuntime;
    /** Shorthand: the provider creates (and later disposes) a runtime for this adapter. */
    adapter?: ChatAdapter;
    /** Block definitions. Later entries override earlier ones. */
    blocks?: readonly BlockDefinition[];
    /** Renders blocks nobody claims. */
    fallbackBlock?: BlockDefinition;
    /** Receives `actions.emit(...)` from cards: navigate, open a record, download… */
    onAction?: (action: ChatAction) => void;
    /** Override any UI string. */
    labels?: Partial<ChatLabels>;
    /** Controlled active conversation. `null` means a new chat. */
    conversationId?: string | null;
    onConversationChange?: (conversationId: string | null) => void;
    /** Rendered in place of a block whose renderer threw. */
    blockErrorFallback?: (error: Error, block: ChatBlock) => ReactNode;
    /** Start the runtime on mount (hydrate, load history, open a chat). @default true */
    autoStart?: boolean;
    children?: ReactNode;
}
/**
 * Connects the chat engine to React. Everything else in the library (hooks, primitives,
 * `AgenticChat`) reads from the nearest provider.
 */
declare function ChatProvider(props: ChatProviderProps): react_jsx_runtime.JSX.Element;
/** Pins the hooks and primitives below it to one conversation instead of the active one. */
declare function ThreadProvider({ conversationId, children }: {
    conversationId: string | null;
    children?: ReactNode;
}): react_jsx_runtime.JSX.Element;

declare function shallowEqual(a: unknown, b: unknown): boolean;
/**
 * Subscribes to a slice of a store. Re-renders only when the selected value changes
 * (by `isEqual`, `Object.is` by default).
 */
declare function useStoreSelector<S, T>(store: Store<S>, selector: (state: S) => T, isEqual?: (a: T, b: T) => boolean): T;

declare function useChatRuntime(): ChatRuntime;
/** The chat's labels, or the English defaults outside a `ChatProvider` (for a `FeedbackDialog` on a screen of its own). */
declare function useLabels(): ChatLabels;
/** The backend's config (endpoint 0): `status`, the normalized `config`, and the `capabilities` in effect. */
declare function useChatConfig(): ChatConfigState;
/** What the UI may use, after combining the backend's config with the host's switches. */
declare function useCapabilities(): Capabilities;
/** A source's display name from the config, falling back to its id. */
declare function useSourceLabel(sourceId: string | null | undefined): string | undefined;
declare function useActiveConversationId(): string | null;
/** The thread these hooks read: the one pinned by `ThreadProvider`, else the active one. */
declare function useThreadHandle(): ThreadHandle;
declare function useThread<T>(selector: (state: ThreadState) => T, isEqual?: (a: T, b: T) => boolean): T;
declare function useMessages(): ChatMessage[];
declare function useRun(): RunState;
declare function useThreadMeta(): ThreadMeta;
declare function useIsBusy(): boolean;
declare function useChatActions(): {
    send: (text: string, options?: Omit<SendOptions, "conversationId">) => Promise<void>;
    resume: (checkpointId: string, decision: HitlDecision) => Promise<void>;
    cancel: () => Promise<void>;
    retry: () => Promise<void>;
    canRetry: () => boolean;
    reconnect: () => Promise<boolean>;
    newConversation: () => Promise<string | null>;
    selectConversation: (id: string | null) => Promise<void>;
    renameConversation: (id: string, title: string) => Promise<void>;
    archiveConversation: (id: string, archived: boolean) => Promise<void>;
    deleteConversation: (id: string) => Promise<void>;
    setModel: (model: string) => Promise<void>;
    setDefaultSources: (sources: Source[]) => Promise<void>;
    emit: (name: string, payload?: unknown, extra?: Partial<ChatAction>) => void | undefined;
};
declare function useComposer(): {
    text: string;
    attachments: ComposerAttachment[];
    busy: boolean;
    cancelling: boolean;
    uploading: boolean;
    blockedByDecision: boolean;
    canSend: boolean;
    /** The backend's `max_message_chars`, when it sets one. */
    maxChars: number | undefined;
    /** The draft is longer than `maxChars`; sending is blocked. */
    tooLong: boolean;
    attachmentsEnabled: boolean;
    accept: string | undefined;
    setText: (text: string) => void;
    send: () => Promise<void>;
    cancel: () => Promise<void>;
    addFiles: (files: Iterable<File>) => AddAttachmentsResult;
    removeAttachment: (id: string) => void;
};
declare function usePreference<T>(key: string, fallback: T): [T, (value: T) => void];
declare function useConversations(): {
    status: LoadStatus;
    error: ChatErrorInfo | undefined;
    allItems: ConversationItem[];
    items: ConversationItem[];
    groups: ConversationGroup[];
    activeId: string | null;
    runningIds: string[];
    isRunning: (id: string) => boolean;
    query: string;
    setQuery: react.Dispatch<react.SetStateAction<string>>;
    showArchived: boolean;
    setShowArchived: (value: boolean) => void;
    /** The backend supports archiving (the `archive` capability). */
    canArchive: boolean;
    create: () => Promise<string | null>;
    select: (id: string) => Promise<void>;
    rename: (id: string, title: string) => Promise<void>;
    remove: (id: string) => Promise<void>;
    archive: (id: string, archived: boolean) => Promise<void>;
    refresh: () => Promise<void>;
};
type GroupSelectionState = 'all' | 'some' | 'none';
declare function useScope(): {
    /** A catalog exists (the host's `scope`, or the config's workflows) and the backend takes workflow context. */
    enabled: boolean;
    status: LoadStatus;
    groups: ScopeGroup[];
    selection: ScopeSelection;
    summary: ScopeSummary;
    isSelected: (groupId: string, itemId: string) => boolean;
    groupState: (groupId: string) => GroupSelectionState;
    toggle: (groupId: string, itemId: string) => void;
    setGroup: (groupId: string, selected: boolean) => void;
    setSelection: (selection: ScopeSelection) => void;
};
declare function useMessage(): MessageContextValue;
declare function useBlock(): BlockContextValue;
/** The HITL state of the block being rendered, and how to answer it. */
declare function useHitl(): {
    checkpoint: CheckpointState | undefined;
    status: string;
    requires: unknown;
    decision: HitlDecision | undefined;
    error: ChatErrorInfo | undefined;
    isPending: boolean;
    isSubmitting: boolean;
    isResolved: boolean;
    /** The card is the live question and the thread isn't busy. */
    canSubmit: boolean;
    submit: (decision: HitlDecision) => Promise<void>;
};
declare function useBlockActions(block: ChatBlock, message: ChatMessage): BlockActions;
/** Subscribes to runtime events (`event`, `error`, `warning`, `activeChange`). */
declare function useChatEvent<K extends keyof RuntimeEvents>(type: K, listener: (...args: RuntimeEvents[K]) => void): void;

type ComposerApi = ReturnType<typeof useComposer>;
declare function useComposerContext(): ComposerApi;
interface ComposerInputProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'value' | 'onChange'> {
    /** Enter sends, Shift+Enter adds a line. @default true */
    submitOnEnter?: boolean;
    /** @default 1 */
    minRows?: number;
    /** Grows up to this many rows, then scrolls. @default 8 */
    maxRows?: number;
    /** Focus when the thread becomes idle again (after a send or a decision). @default true */
    refocus?: boolean;
}
declare function ComposerAttachments({ children, }: {
    children: (attachment: ComposerAttachment, remove: () => void) => ReactNode;
}): react_jsx_runtime.JSX.Element | null;

interface ScrollController {
    atBottom: boolean;
    scrollToBottom: (behavior?: ScrollBehavior) => void;
    /** @internal */
    viewportRef: React.RefObject<HTMLDivElement | null>;
    /** @internal */
    contentRef: React.RefObject<HTMLDivElement | null>;
    /** @internal */
    onScroll: () => void;
}
declare function useThreadScroll(): ScrollController;
interface AsChildProps {
    asChild?: boolean;
}
interface ThreadViewportProps extends HTMLAttributes<HTMLDivElement> {
    /** Props for the inner element that wraps the messages. */
    contentProps?: HTMLAttributes<HTMLDivElement>;
}
interface MessageComponents {
    UserMessage?: ComponentType<{
        message: ChatMessage;
    }>;
    AssistantMessage?: ComponentType<{
        message: ChatMessage;
    }>;
}
interface ThreadMessagesProps {
    components?: MessageComponents;
    /** Full control: render each message yourself. */
    children?: (message: ChatMessage, index: number) => ReactNode;
}
/** Renders every message in the thread, each wrapped in a message context. */
declare function ThreadMessages({ components, children }: ThreadMessagesProps): react_jsx_runtime.JSX.Element;
/** Renders its children only while the thread has no messages (the welcome screen slot). */
declare function ThreadEmpty({ children }: {
    children?: ReactNode;
}): react_jsx_runtime.JSX.Element | null;
interface ThreadIfProps {
    empty?: boolean;
    running?: boolean;
    loading?: boolean;
    error?: boolean;
    paused?: boolean;
    children?: ReactNode;
}
/** Conditional rendering on thread state. Every condition given must hold. */
declare function ThreadIf({ empty, running, loading, error, paused, children }: ThreadIfProps): react_jsx_runtime.JSX.Element | null;
/** The transient status label (`status` event) while a turn runs. */
declare function ThreadStatus({ children }: {
    children?: (label: string) => ReactNode;
}): react_jsx_runtime.JSX.Element;

interface BlockRendererProps {
    block: ChatBlock;
    message: ChatMessage;
    /** The last block of a message that's still streaming. */
    isLast?: boolean;
}
declare function BlockRendererImpl({ block, message, isLast }: BlockRendererProps): react_jsx_runtime.JSX.Element | null;
/**
 * Renders one block through the registry, inside its own error boundary. Memoized so a delta
 * to one block doesn't re-render its siblings.
 */
declare const BlockRenderer: react.MemoExoticComponent<typeof BlockRendererImpl>;
interface MessageBlocksProps {
    /** Hide some blocks. */
    filter?: (block: ChatBlock) => boolean;
    /** Wraps consecutive blocks whose definitions share a `group`. */
    renderGroup?: (group: string, children: ReactNode, blocks: ChatBlock[]) => ReactNode;
    /** Wraps each block. */
    renderBlock?: (children: ReactNode, block: ChatBlock) => ReactNode;
}
/**
 * Renders the current message's blocks, grouping where definitions ask for it. A `tool_result`
 * shown inside its tool call's card is skipped, and so are approval and choice cards when the
 * backend has `hitl` off.
 */
declare function MessageBlocks({ filter, renderGroup, renderBlock }: MessageBlocksProps): react_jsx_runtime.JSX.Element;

interface MessageIfProps {
    role?: ChatMessage['role'];
    status?: MessageStatus | MessageStatus[];
    /** Only the last message. */
    last?: boolean;
    children?: ReactNode;
}
declare function MessageIf({ role, status, last, children }: MessageIfProps): react_jsx_runtime.JSX.Element | null;
/** Plain text of a message, for copy buttons. Uses each block's `toText` when it has one. */
declare function messageText(message: ChatMessage, toText?: (block: ChatMessage['blocks'][number]) => string | undefined): string;

/** Renders the conversation's suggested prompts (row 1), or `prompts` if given. */
declare function SuggestionsRoot({ prompts, children, }: {
    prompts?: SuggestedPrompt[];
    children: (prompt: SuggestedPrompt, index: number) => ReactNode;
}): react_jsx_runtime.JSX.Element | null;
declare function ConversationListRoot({ children }: {
    children: (api: ReturnType<typeof useConversations>) => ReactNode;
}): react_jsx_runtime.JSX.Element;
interface ChoiceState {
    multiple: boolean;
    selected: string[];
    toggle: (value: string) => void;
    hitl: ReturnType<typeof useHitl>;
}
declare function useHitlChoice(): ChoiceState;
/** Holds the selection for a choice card. Use `useHitl()` directly for approve/reject cards. */
declare function HitlRoot({ multiple, initial, children, }: {
    multiple?: boolean;
    initial?: string[];
    children?: ReactNode;
}): react_jsx_runtime.JSX.Element;

/** Headless building blocks. Unstyled; every part accepts normal HTML props. */
declare const Thread: {
    Root: react.ForwardRefExoticComponent<react.HTMLAttributes<HTMLDivElement> & AsChildProps & react.RefAttributes<HTMLDivElement>>;
    Viewport: react.ForwardRefExoticComponent<ThreadViewportProps & react.RefAttributes<HTMLDivElement>>;
    Messages: typeof ThreadMessages;
    Empty: typeof ThreadEmpty;
    If: typeof ThreadIf;
    Status: typeof ThreadStatus;
    ScrollToBottom: react.ForwardRefExoticComponent<react.HTMLAttributes<HTMLButtonElement> & AsChildProps & react.RefAttributes<HTMLButtonElement>>;
};
declare const Message: {
    Root: react.ForwardRefExoticComponent<react.HTMLAttributes<HTMLDivElement> & {
        asChild?: boolean;
    } & react.RefAttributes<HTMLDivElement>>;
    Blocks: typeof MessageBlocks;
    If: typeof MessageIf;
};
declare const Composer: {
    Root: react.ForwardRefExoticComponent<react.FormHTMLAttributes<HTMLFormElement> & {
        asChild?: boolean;
    } & react.RefAttributes<HTMLFormElement>>;
    Input: react.ForwardRefExoticComponent<ComposerInputProps & react.RefAttributes<HTMLTextAreaElement>>;
    Send: react.ForwardRefExoticComponent<react.ButtonHTMLAttributes<HTMLButtonElement> & {
        asChild?: boolean;
    } & react.RefAttributes<HTMLButtonElement>>;
    Cancel: react.ForwardRefExoticComponent<react.ButtonHTMLAttributes<HTMLButtonElement> & {
        asChild?: boolean;
    } & react.RefAttributes<HTMLButtonElement>>;
    AttachmentInput: react.ForwardRefExoticComponent<react.ButtonHTMLAttributes<HTMLButtonElement> & {
        asChild?: boolean;
    } & {
        multiple?: boolean;
    } & react.RefAttributes<HTMLButtonElement>>;
    Attachments: typeof ComposerAttachments;
};
declare const Suggestions: {
    Root: typeof SuggestionsRoot;
    Item: react.ForwardRefExoticComponent<react.ButtonHTMLAttributes<HTMLButtonElement> & {
        asChild?: boolean;
    } & {
        prompt: SuggestedPrompt;
    } & react.RefAttributes<HTMLButtonElement>>;
};
declare const ConversationList: {
    Root: typeof ConversationListRoot;
    Item: react.ForwardRefExoticComponent<react.ButtonHTMLAttributes<HTMLButtonElement> & {
        asChild?: boolean;
    } & {
        conversation: ConversationItem;
    } & react.RefAttributes<HTMLButtonElement>>;
    New: react.ForwardRefExoticComponent<react.ButtonHTMLAttributes<HTMLButtonElement> & {
        asChild?: boolean;
    } & react.RefAttributes<HTMLButtonElement>>;
};
declare const Hitl: {
    Root: typeof HitlRoot;
    Option: react.ForwardRefExoticComponent<react.ButtonHTMLAttributes<HTMLButtonElement> & {
        asChild?: boolean;
    } & {
        value: string;
    } & react.RefAttributes<HTMLButtonElement>>;
    Submit: react.ForwardRefExoticComponent<react.ButtonHTMLAttributes<HTMLButtonElement> & {
        asChild?: boolean;
    } & {
        toDecision?: (selected: string[]) => HitlDecision;
    } & react.RefAttributes<HTMLButtonElement>>;
};

interface ChatHistoryProps {
    /** Called after a conversation is picked (e.g. to close an overlay on small screens). */
    onSelect?: (conversationId: string) => void;
    /** Show the New chat button at the top. @default true */
    showNewChat?: boolean;
    /** Focus the search field when the panel opens, as the rail's search button does. */
    autoFocusSearch?: boolean;
}
/** The conversation list: search, recency groups, rename/archive/delete, archived toggle. */
declare function ChatHistory({ onSelect, showNewChat, autoFocusSearch }: ChatHistoryProps): react_jsx_runtime.JSX.Element;

/** A row's children: given up front, or loaded the first time its folder opens. */
type RowChildren<T> = readonly T[] | (() => Promise<readonly T[]>);

interface ComposerPickerItem {
    /** Unique across the whole picker: `value` is a list of these. */
    id: string;
    label: ReactNode;
    /** A second, quieter line under the label. */
    description?: ReactNode;
    /** A 16px glyph before the label. */
    icon?: ReactNode;
    /** Quiet text on the right, such as a count. */
    trailing?: ReactNode;
    /** What a search matches, when `label` isn't plain text. Defaults to the label. */
    searchText?: string;
    disabled?: boolean;
    /** Left out of the menu. */
    hidden?: boolean;
    /**
     * Makes the item a folder that opens in place, to any depth: its children, or a function that
     * loads them the first time it opens. Ticking a folder stands for everything in it, so its own
     * id goes in `value` and its children's don't.
     */
    children?: RowChildren<ComposerPickerItem>;
}
interface ComposerPickerGroup {
    id: string;
    /** Heading above the group's items. */
    label?: ReactNode;
    /**
     * Multiple selection only: the heading also selects or clears every item in the group, and says
     * which on its right ("Select all" / "Deselect all").
     */
    selectAll?: boolean;
    items: ComposerPickerItem[];
}
interface ComposerPickerProps {
    /** What is being picked, e.g. "Tools". The trigger's accessible name and the default summary use it. */
    name: string;
    /** The choices, in groups. */
    groups?: ComposerPickerGroup[];
    /** Shorthand for one group without a heading. */
    items?: ComposerPickerItem[];
    /** The ids of the selected items. */
    value: readonly string[];
    onChange: (value: string[]) => void;
    /** Checkboxes that stay open (default), or a single choice that closes the menu. @default true */
    multiple?: boolean;
    /**
     * The trigger's text. Defaults to `labels.pickerSummary(name, selected, total)` ("All tools",
     * "Tools (2)", "No tools") for multiple selection, and to the chosen item's label for single.
     */
    triggerLabel?: ReactNode;
    /** The heading's action text. @default labels.pickerSelectAll / labels.pickerDeselectAll */
    selectAllLabel?: string;
    deselectAllLabel?: string;
    /**
     * Under a rule at the bottom of the menu, e.g. a "Manage…" `MenuItem` that opens your own dialog.
     * A function receives `close` so it can shut the menu first.
     */
    footer?: ReactNode | ((close: () => void) => ReactNode);
    disabled?: boolean;
    /** The choices are loading: the trigger is disabled and marked busy. */
    loading?: boolean;
    /** @default 260 */
    menuMinWidth?: number;
    /** How deep folders open. @default no limit */
    maxDepth?: number;
}
/**
 * A pill in the composer that opens a menu of choices: workflows, tools, models, data sources, or
 * anything else a turn can be about. Controlled, and it knows nothing about what the items mean.
 * Figma: Composer-scope (the pill) and SourcePicker (the menu).
 * The built-in workflow picker (`ScopePicker`) is one of these; put your own in `ChatComposer`'s
 * `leadingActions` or `extraActions`.
 */
declare function ComposerPicker({ name, groups, items, value, onChange, multiple, triggerLabel, selectAllLabel, deselectAllLabel, footer, disabled, loading, menuMinWidth, maxDepth, }: ComposerPickerProps): react_jsx_runtime.JSX.Element;

/** One entry in the composer's + menu. */
interface ComposerMenuItem {
    /** Unique in the menu. The built-in items are `attach` and `workflows`. */
    id: string;
    label: ReactNode;
    /** A 16px glyph before the label. */
    icon?: ReactNode;
    /**
     * Items of different groups are ruled off from each other. The built-in attach item is `files`;
     * every other item, built-in or yours, defaults to `context`.
     */
    group?: string;
    /** Shown, but it can't be chosen. */
    disabled?: boolean;
    /** Left out of the menu altogether. */
    hidden?: boolean;
    /** Runs when the item is chosen. The menu closes first. */
    onSelect?: () => void;
    /** A second level, opened beside the item. Its own items can't open a third. */
    submenu?: ComposerSubmenu;
}
/**
 * An item inside a submenu. It doesn't open another flyout; it can hold `children` instead, which
 * open in place under it, to any depth: given up front, or loaded the first time it opens.
 */
type ComposerSubmenuItem = Omit<ComposerMenuItem, 'submenu' | 'group'> & {
    /** A second, quieter line under the label. */
    description?: ReactNode;
    /** Quiet text on the right, such as a count. */
    trailing?: ReactNode;
    /** What a search matches, when `label` isn't plain text. */
    searchText?: string;
    children?: RowChildren<ComposerSubmenuItem>;
};
/** A picker in a submenu, over a value you own: checkboxes, or one choice with `multiple: false`. */
interface ComposerSubmenuPicker {
    groups?: ComposerPickerGroup[];
    /** Shorthand for one group without a heading. */
    items?: ComposerPickerItem[];
    value: readonly string[];
    onChange: (value: string[]) => void;
    /** @default true */
    multiple?: boolean;
    /**
     * Show what is chosen as cards in the composer, beside the attachments, each with × to take it
     * out: files and folders a question is about. Not for a setting like the workflows.
     */
    cards?: boolean;
    selectAllLabel?: string;
    deselectAllLabel?: string;
}
/**
 * The panel an item opens: a list of actions, or a picker. Either can nest, with `children` that
 * open in place (folders and files, say), and either can carry a search field.
 */
type ComposerSubmenu = ({
    items: ComposerSubmenuItem[];
} | {
    picker: ComposerSubmenuPicker;
}) & {
    /** A search field over the labels, reaching into every folder that has been opened or given. */
    searchable?: boolean;
    /** The search field's placeholder, such as "Search 17 files". @default labels.menuSearch */
    searchPlaceholder?: string;
    /** How deep folders open; a folder at the limit can be ticked but not opened. @default no limit */
    maxDepth?: number;
    /** @default 240 */
    minWidth?: number;
};
/**
 * What the composer's `menu` prop takes. Leave it out for the built-in items. A function receives
 * them and returns the menu, so it can add, reorder, disable or hide any item; an array replaces
 * them; `false` turns the menu off, so + attaches directly and the workflow picker is a pill again.
 */
type ComposerMenuConfig = false | ComposerMenuItem[] | ((builtIns: ComposerMenuItem[]) => ComposerMenuItem[]);
interface ComposerMenuProps {
    /** See `ComposerMenuConfig`. `false` is handled by the composer, which then draws no menu. */
    menu?: Exclude<ComposerMenuConfig, false>;
    /** The + button: bare in the welcome composer, on a grey fill when docked. @default 'text' */
    appearance?: 'text' | 'contained';
}
/**
 * The composer's + button and its menu (Figma: the plus menu). Built in: attach files, then the
 * workflows as a submenu. Your own items join them through the composer's `menu` prop. Two levels
 * at most: an item can open a submenu, and a submenu's items can't open another.
 */
declare function ComposerMenu({ menu, appearance }: ComposerMenuProps): react_jsx_runtime.JSX.Element | null;

interface FileCardProps {
    name: string;
    /** Kept for the tooltip-free card: the size is not drawn, the kind is. */
    size?: number;
    contentType?: string;
    /** A folder rather than a file: the folder glyph and "Folder". */
    folder?: boolean;
    /** Overrides what the card says the file is ("Spreadsheet"). */
    kind?: ReactNode;
    /** Overrides the glyph in the tile. */
    icon?: ReactNode;
    status?: ComposerAttachment['status'];
    progress?: number;
    error?: string;
    onRemove?: () => void;
    href?: string;
}
/**
 * Figma FileCard: a file or folder in the composer or on a sent message — a tile with its type,
 * its name, what it is ("Spreadsheet", "PDF document", "Folder"), and × to take it out.
 */
declare function FileCard({ name, contentType, folder, kind, icon, status, progress, error, onRemove }: FileCardProps): react_jsx_runtime.JSX.Element;
/** A sent attachment, shown with the user's message. */
declare function AttachmentCard({ attachment }: {
    attachment: Attachment;
}): react_jsx_runtime.JSX.Element;

/**
 * Figma Composer-scope + SourcePicker: which workflows the question is about, as a pill. It is the
 * composer's when its + menu is off (`menu={false}`); otherwise the workflows are a submenu of +.
 * It hides itself when there is no catalog or the backend takes no workflow context.
 */
declare function ScopePicker(): react_jsx_runtime.JSX.Element | null;
/** Where the composer sits. `AgenticChat` sets it; a composer you place yourself is `docked`. */
type ChatComposerPlacement = 'docked' | 'welcome';
interface ChatComposerProps {
    /**
     * `welcome` is the empty chat's composer, under the greeting: it starts three lines tall and
     * takes the welcome placeholder. `docked` is the one under a conversation.
     * @default 'docked'
     */
    placement?: ChatComposerPlacement;
    /** Defaults to the labels' `welcomePlaceholder` on the empty chat and `composerPlaceholder` under a conversation. */
    placeholder?: string;
    /**
     * Controls on the left, after the attach button and the workflow picker: a `ComposerPicker` for
     * tools or data sources, a mode switch…
     */
    leadingActions?: ReactNode;
    /** Controls on the right, before the send button: a model picker, a mic… */
    extraActions?: ReactNode;
    /**
     * The + menu: attach files, then the workflows as a submenu, by default. A function receives
     * those items and returns the menu, to add your own (two levels at most), reorder, disable or
     * hide any of them; an array replaces them; `false` turns the menu off, so + attaches directly
     * and the workflows are a pill in the row again.
     */
    menu?: ComposerMenuConfig;
    /**
     * The workflow picker. Omit it for the built-in one: a submenu of +, or a pill when the menu is
     * off (either hides itself without a workflow catalog). Pass your own node to put it in the row,
     * or `false` to leave the workflows out altogether.
     */
    scopePicker?: ReactNode | false;
    /**
     * Under the composer: a disclaimer such as "Neo can make mistakes…". A string is set small and
     * centered. A function is given where the composer sits, to show one only under a conversation:
     * `(placement) => placement === 'docked' ? 'Neo can make mistakes…' : null`.
     */
    footer?: ReactNode | ((placement: ChatComposerPlacement) => ReactNode);
    /** Rows the input starts at. @default 3 on the empty chat, 1 under a conversation */
    minRows?: number;
    /** Rows the input grows to before it scrolls. @default 18 on the empty chat, 8 under a conversation */
    maxRows?: number;
    autoFocus?: boolean;
}
/**
 * Figma Composer: the input, attachments, the workflow picker, your own controls, and send/stop.
 * The card glows while someone is typing in it; the border only turns blue to take a dropped file.
 */
declare function ChatComposer({ placement, placeholder, menu, leadingActions, extraActions, scopePicker, footer, minRows, maxRows, autoFocus, }: ChatComposerProps): react_jsx_runtime.JSX.Element;

/** One choice in a `radio`, `select` or `checkboxes` field. */
interface FeedbackOption {
    id: string;
    label: string;
}
interface FeedbackFieldBase {
    /** Names the answer in `onFeedback`'s `answers`. Unique within the form. */
    id: string;
    /** The question over the field. */
    label: string;
    /** Submit stays disabled until the field has an answer. @default false */
    required?: boolean;
}
/** A question with set answers. */
interface FeedbackChoiceField extends FeedbackFieldBase {
    /** `radio`: one choice, all in view. `select`: one choice, in a dropdown. `checkboxes`: any number. */
    type: 'radio' | 'select' | 'checkboxes';
    options: FeedbackOption[];
}
/** A question answered in the person's own words. */
interface FeedbackTextField extends FeedbackFieldBase {
    type: 'text';
    placeholder?: string;
    /** A text area. `false` makes it a single line. @default true */
    multiline?: boolean;
    /** Shows a counter and stops input at the limit. */
    maxLength?: number;
}
/** Files attached to the feedback, under the app's rules. */
interface FeedbackFilesField extends Omit<FeedbackFieldBase, 'label'>, FileRules {
    type: 'files';
    /** The attach button's text. @default labels.attach ("Attach files") */
    label?: string;
    /** The most files at once. @default 5 */
    maxFiles?: number;
    /** How a person can add a file. @default { picker: true, drop: true, paste: true } */
    inputs?: {
        picker?: boolean;
        drop?: boolean;
        paste?: boolean;
    };
    /**
     * Upload each file as soon as it is added. Its card shows progress, × cancels it through
     * `signal`, and `onFeedback` gets `attachments`. Left out, `onFeedback` gets the picked `files`.
     */
    upload?: (file: File, options: UploadOptions) => Promise<Attachment>;
    /**
     * Called for a file that uploaded but won't be sent: removed with ×, or left when the dialog
     * closes without sending. Use it to delete the stored copy. Only used with `upload`.
     */
    discard?: (attachment: Attachment) => void;
}
type FeedbackField = FeedbackChoiceField | FeedbackTextField | FeedbackFilesField;
/** What a feedback dialog asks. */
interface FeedbackForm {
    /** @default labels.feedbackDialogTitle on thumbs down, labels.feedbackGoodDialogTitle on thumbs up */
    title?: string;
    /** The line under the fields. @default labels.feedbackHint. An empty string hides it. */
    hint?: string;
    /** @default labels.submit */
    submitLabel?: string;
    /** The fields, in the order they show. A form takes one `files` field; any after the first are left out. */
    fields: FeedbackField[];
}
/** An answer: an option id or the text, or option ids for `checkboxes`. */
type FeedbackAnswer = string | string[];
/** What a feedback dialog sends. */
interface FeedbackValues {
    /** By field id. Unanswered fields are absent; text is trimmed, and empty text counts as unanswered. */
    answers: Record<string, FeedbackAnswer>;
    /** A files field without `upload`: the files picked. Absent when there are none. */
    files?: File[];
    /** A files field with `upload`: the uploaded files. Absent when there are none. */
    attachments?: Attachment[];
}
interface FeedbackDialogProps {
    open: boolean;
    form: FeedbackForm;
    /**
     * Called with the answers on Submit. While it runs, the dialog waits with Submit loading.
     * Resolve and the dialog calls `onClose`; reject and it stays open with its answers, its files
     * and an error line, so the person can submit again.
     */
    onSubmit: (values: FeedbackValues) => void | Promise<void>;
    /** Cancel, × in the title, Escape or the backdrop, and after a successful `onSubmit`. */
    onClose: () => void;
    /** The icon by the title. @default ThumbsDownIcon */
    icon?: ReactNode;
}

/** What `onFeedback` receives. */
interface TurnFeedback {
    rating: 'good' | 'bad';
    messageId: string;
    conversationId: string | null;
    /** The run that wrote the answer, when the backend sent one. */
    runId?: string;
    /**
     * The dialog's answers by field id: an option id or the text, or option ids for checkboxes.
     * Unanswered fields are absent, and so is this when nothing was answered.
     */
    answers?: Record<string, FeedbackAnswer>;
    /** A files field without `upload`: the files picked. Absent when there are none. */
    files?: File[];
    /** A files field with `upload`: the uploaded files. Absent when there are none. */
    attachments?: Attachment[];
    /** The answer to a field with id `issueType`, which the default thumbs-down form asks: an issue type's `id`. */
    issueType?: string;
    /** The answer to a field with id `details`, which the default thumbs-down form asks. */
    details?: string;
}
/** What each thumb asks before it sends. */
interface FeedbackForms {
    /** Thumbs up. @default false: it sends at once */
    good?: FeedbackForm | false;
    /** Thumbs down. @default an issue type (with `feedbackIssueTypes`), then details */
    bad?: FeedbackForm | false;
}
/** The row under each answer, and what each of its buttons does. */
interface TurnActionsOptions {
    /**
     * Thumbs up and thumbs down, shown when this is set: the chat standard has no feedback
     * endpoint, so the feedback goes wherever you send it. Each thumb sends at once or asks first,
     * as `feedbackForms` says. The chat thanks the user when the promise resolves, and remembers
     * the rating on the device. Give `ratingOf` too, so it shows on the person's other devices.
     */
    onFeedback?: (feedback: TurnFeedback) => void | Promise<void>;
    /**
     * The rating your backend saved for an answer, so a reopened chat fills the thumb the person chose,
     * on any device. Usually read off `message.ext`, where a product's own fields arrive. A thumb
     * pressed since the chat opened wins over it; `undefined` falls back to what the device remembers.
     * It runs while rendering, so look the rating up rather than fetch it. Needs `onFeedback`.
     */
    ratingOf?: (message: ChatMessage) => TurnFeedback['rating'] | undefined;
    /**
     * The choices for "issue type" in the default thumbs-down dialog. Without any, it asks for
     * details only. Not used once `feedbackForms.bad` is set.
     */
    feedbackIssueTypes?: {
        id: string;
        label: string;
    }[];
    /**
     * What each thumb asks before it sends: a form in a dialog, or `false` to send at once. Left out,
     * thumbs up sends at once and thumbs down asks for an issue type and details. A dialog waits for
     * `onFeedback`: it closes and thanks the user when it resolves, and keeps the answers when it fails.
     */
    feedbackForms?: FeedbackForms;
    /** Copy the answer as text. @default true */
    copy?: boolean;
    /**
     * Ask again, under the newest answer. By default it asks the answer's question again, as a new turn
     * (the standard has no way to replace an answer). A function does your own thing instead;
     * `false` hides it.
     * @default true
     */
    retry?: boolean | ((message: ChatMessage) => void);
    /** When the answer was given, "40 mins ago". @default true */
    timestamp?: boolean;
    /** Your own buttons, after the built-in ones. `TurnActionButton` matches them. */
    extra?: (message: ChatMessage) => ReactNode;
    /** `always`, or `hover`: only while the pointer is over the answer, and always on the newest. @default 'always' */
    visibility?: 'always' | 'hover';
}

/**
 * A small icon button for the row under an answer (Figma: 14px glyphs on a 22px target). Use it
 * for buttons of your own in `turnActions.extra`, so they line up with the built-in ones.
 */
declare const TurnActionButton: react.ForwardRefExoticComponent<ButtonHTMLAttributes<HTMLButtonElement> & {
    label: string;
    pressed?: boolean;
    children: ReactNode;
} & react.RefAttributes<HTMLButtonElement>>;

/**
 * Holds what the row under each answer does, and draws what the feedback buttons open: the
 * feedback dialog and the thank-you toast. `AgenticChat` mounts it with its `turnActions` prop.
 */
declare function TurnActionsProvider({ options, children }: {
    options?: TurnActionsOptions | false;
    children: ReactNode;
}): react_jsx_runtime.JSX.Element;
/**
 * The row under an answer: thumbs up and down (with `onFeedback`), copy, ask again on the newest
 * answer, your own
 * buttons, then when it was given. Each part is set by `AgenticChat`'s `turnActions`.
 */
declare function TurnActions({ message }: {
    message: ChatMessage;
}): react_jsx_runtime.JSX.Element | null;

/** What a tool-card view is given: the parsed call, and the blocks it came from. */
interface ToolCallViewProps {
    data: ToolCallData;
    /** `block.data` is the call as it came on the wire, `block.toolResult?.data` its result. */
    block: ChatBlock;
}
/** A view of your own in the tool card's switch. */
interface ToolCallViewDefinition {
    /** Unique among the card's views. `readable` and `json` name the built-in ones. */
    id: string;
    /** The view's name in the switch. */
    label: string;
    render: (props: ToolCallViewProps) => ReactNode;
}
/**
 * The built-in views. `readable` is the rows the card has always shown: the inputs, what the
 * tool returned, any error and a debug trace. `json` is the call and its result as they came, as
 * a tree.
 */
type ToolCallBuiltInView = 'readable' | 'json';
type ToolCallView = ToolCallBuiltInView | ToolCallViewDefinition;
interface ToolCallOptions {
    /**
     * The views a tool card offers, in the switch's order; a card opens on the first. With two or
     * more the card shows a switch, with one it shows that view alone: `['readable']` is the card
     * without the tree.
     * @default ['readable', 'json']
     */
    views?: readonly ToolCallView[];
}
/**
 * Gives the tool cards below it their options. `<AgenticChat toolCalls={...}>` sets it, so it is
 * only needed in a chat assembled from the headless layer.
 */
declare function ToolCallOptionsProvider({ options, children, }: {
    options?: ToolCallOptions;
    children: ReactNode;
}): ReactNode;
/** The tool-card options in effect: the nearest `ToolCallOptionsProvider`'s, or none. */
declare function useToolCallOptions(): ToolCallOptions;

interface ChatHeaderProps {
    title?: ReactNode;
    /** Controls before the New chat button. */
    actions?: ReactNode;
    historyOpen?: boolean;
    onToggleHistory?: () => void;
}
/** The bar above the thread: history toggle, the conversation title, New chat. */
declare function ChatHeader({ title, actions, historyOpen, onToggleHistory }: ChatHeaderProps): react_jsx_runtime.JSX.Element;
interface ChatRailProps {
    /** Opens the history panel. */
    onOpenHistory: () => void;
    /** Opens the history panel with its search field focused. */
    onSearch: () => void;
    /** Your own buttons at the rail's foot, such as Help. */
    footer?: ReactNode;
}
/**
 * The narrow rail on the chat's right (`navigation="rail"`): New chat, History and Search, with
 * your own buttons at its foot. History opens in its place.
 */
declare function ChatRail({ onOpenHistory, onSearch, footer }: ChatRailProps): react_jsx_runtime.JSX.Element;
/** Slots: replace any part of the default UI with your own component. */
interface ChatComponents {
    /**
     * The empty-chat screen. Use hooks (`useThreadMeta`, `useChatActions`) inside it. The built-in one
     * holds the composer between its greeting and its prompts; with your own, the composer stays
     * docked under it.
     */
    Welcome: ComponentType;
    UserTurn: ComponentType<{
        message: ChatMessage;
    }>;
    AssistantTurn: ComponentType<{
        message: ChatMessage;
    }>;
    Header: ComponentType<ChatHeaderProps>;
    History: ComponentType<ChatHistoryProps>;
    Composer: ComponentType<ChatComposerProps>;
}
interface AgenticChatProps extends ChatProviderProps {
    /** Show the conversation history panel. @default true */
    history?: boolean;
    /**
     * How people reach the history and New chat. `header`: a bar over the thread with the history
     * toggle, the title and New chat, and the history on the left. `rail`: no bar, a narrow rail on
     * the right with New chat, History and Search, and the history opening on the right in its place
     * (your app bar shows the title: see `onTitleChange`).
     * @default 'header'
     */
    navigation?: 'header' | 'rail';
    /** With `navigation="rail"`: your own buttons at the rail's foot, such as Help. */
    railFooter?: ReactNode;
    /**
     * Initial state of the history panel on wide layouts (remembered afterwards).
     * @default true with the header, false with the rail
     */
    defaultHistoryOpen?: boolean;
    /** Show the header bar. @default true with `navigation="header"`, false with the rail */
    header?: boolean;
    /**
     * The row under each answer: thumbs up and down (give it `onFeedback`), copy, ask again, your
     * own buttons, and when it was given. Each can be turned off; `false` hides the row.
     */
    turnActions?: TurnActionsOptions | false;
    /**
     * The tool cards' views: `views` lists them in the switch's order, a card opening on the first.
     * Built in are `'readable'`, the rows, and `'json'`, the call and its result as a tree; add your
     * own as `{ id, label, render }`. One view shows no switch.
     * @default { views: ['readable', 'json'] }
     */
    toolCalls?: ToolCallOptions;
    /** Header title; defaults to the conversation title. */
    title?: ReactNode;
    /**
     * Called with the conversation's title whenever it changes, so your app bar can show it
     * (`navigation="rail"` has no header of its own). `conversationId` is `null` for a new chat that
     * hasn't been sent yet, when the title is still "New chat": show your own label then if you like.
     */
    onTitleChange?: (title: string, conversationId: string | null) => void;
    headerActions?: ReactNode;
    components?: Partial<ChatComponents>;
    composerProps?: ChatComposerProps;
    /** Reading-column width. @default 760 */
    maxWidth?: number;
    /** Below this container width the history panel overlays the chat. @default 720 */
    compactBelow?: number;
    className?: string;
    sx?: BoxProps['sx'];
}
/**
 * The complete chat: history, thread, composer and every built-in block, on Atoms. Mount it
 * inside `NeofloThemeProvider` and give it a sized container.
 *
 * ```tsx
 * <AgenticChat adapter={createRestAdapter({ baseUrl, headers })} />
 * ```
 */
declare function AgenticChat(props: AgenticChatProps): react_jsx_runtime.JSX.Element;

interface ThreadComponents {
    Welcome?: ComponentType;
    UserTurn?: ComponentType<{
        message: ChatMessage;
    }>;
    AssistantTurn?: ComponentType<{
        message: ChatMessage;
    }>;
}
interface ChatThreadProps {
    components?: ThreadComponents;
    /** Width of the reading column. @default 760 */
    maxWidth?: number;
    /**
     * A composer to set inside the built-in welcome, between the greeting and the suggested
     * prompts. `AgenticChat` passes it while the welcome is up. Ignored with your own `Welcome`.
     */
    welcomeComposer?: ReactNode;
}
/** The scrolling message list with the welcome screen, loading and error states. */
declare function ChatThread({ components, maxWidth, welcomeComposer }: ChatThreadProps): react_jsx_runtime.JSX.Element;

/**
 * A feedback form in a dialog: the fields the app lists, in order, then Cancel and Submit. The
 * thumbs under each answer open it, and an app that draws its own thumbs can open it too. Every
 * opening starts empty; Submit waits for `onSubmit`, closing when it resolves and keeping the
 * answers when it fails.
 */
declare function FeedbackDialog(props: FeedbackDialogProps): react_jsx_runtime.JSX.Element;

/**
 * Figma Turn (question): the user's message, right-aligned in a tinted bubble. The bubble stops at
 * 70% of the column (510px at the default width), so a long question wraps inside it and still
 * reads as the user's side of the conversation.
 */
declare function UserTurn({ message }: {
    message: ChatMessage;
}): react_jsx_runtime.JSX.Element;
/** Figma Turn (answer): the assistant's blocks, unbubbled, full width. */
declare function AssistantTurn({ message }: {
    message: ChatMessage;
}): react_jsx_runtime.JSX.Element;
/** Figma RunStatus: the live progress pill fed by `status` events. */
declare function RunStatus(): react_jsx_runtime.JSX.Element;
/** What shows under the last message while a turn is in flight or failed before starting. */
declare function PendingTurn(): react_jsx_runtime.JSX.Element;

/** The glyph for a prompt's `icon`: `sparkle` when it has none, or one this version doesn't know. */
declare function suggestionGlyph(name: string | undefined): Icon;
interface ChatSuggestionsProps {
    /** Prompts to show instead of the conversation's own. */
    prompts?: SuggestedPrompt[];
    /**
     * Show the × that removes a prompt. A removed prompt stays hidden in every new chat on this
     * device (it is a preference, so it follows the chat's `persist` settings).
     * @default true
     */
    removable?: boolean;
    sx?: BoxProps['sx'];
}
/**
 * Figma ChatSuggestions: the opening prompts, one row each with its icon, under the composer.
 * Clicking a row sends its prompt; its × removes it.
 */
declare function ChatSuggestions({ prompts, removable, sx }: ChatSuggestionsProps): react_jsx_runtime.JSX.Element | null;
interface WelcomeScreenProps {
    /**
     * The composer, set between the greeting and the suggested prompts. `AgenticChat` passes its own;
     * without one the screen is the greeting and the prompts alone, over a composer docked below.
     */
    composer?: ReactNode;
}
/**
 * The default empty chat: the Neoflo mark, the server's greeting, the composer and the suggested
 * prompts, in one centered column.
 */
declare function WelcomeScreen({ composer }: WelcomeScreenProps): react_jsx_runtime.JSX.Element;

declare function TextBlock({ data }: BlockRenderProps<TextData>): react_jsx_runtime.JSX.Element | null;
declare function ThinkingBlock({ data, status }: BlockRenderProps<ThinkingData>): react_jsx_runtime.JSX.Element;
declare function SourcesBlock({ data, actions }: BlockRenderProps<SourcesData>): react_jsx_runtime.JSX.Element;
declare function ErrorBlock({ data, actions }: BlockRenderProps<ErrorData>): react_jsx_runtime.JSX.Element;
/**
 * Blocks nobody claimed. A product's own block (`<product>.<name>`) carries `fallback_text`,
 * which renders as Markdown everywhere. Anything else shows raw JSON in development and
 * nothing in production.
 */
declare function UnknownBlock({ block }: BlockRenderProps): react_jsx_runtime.JSX.Element | null;
declare function BlockCrashNotice(): react_jsx_runtime.JSX.Element;

/**
 * A tool call and its result as one card, folded like thinking: the head says what ran and how it
 * went, the body is a click away. The body offers the views in `toolCalls.views` (by default the
 * readable rows, then the JSON tree) behind a switch.
 */
declare function ToolBlock({ data, block }: BlockRenderProps<ToolCallData>): react_jsx_runtime.JSX.Element;

/** Approve / reject (Figma ApprovalBlock). Sends `approve_value` / `reject_value`. */
declare function ApprovalBlock({ data }: BlockRenderProps<ApprovalData>): react_jsx_runtime.JSX.Element;
/** Single- or multi-select question. Sends a string or a string array. */
declare function ChoiceBlock({ data }: BlockRenderProps<ChoiceData>): react_jsx_runtime.JSX.Element;

/** Figma ArtifactBlock: a generated document with a preview, full view and download. */
declare function ArtifactBlock({ data, actions, status }: BlockRenderProps<ArtifactData>): react_jsx_runtime.JSX.Element;
/** Figma ImageBlock: a returned image with its caption; opens larger on click. */
declare function ImageBlock({ data, actions }: BlockRenderProps<ImageData>): react_jsx_runtime.JSX.Element;
/** Figma Plan: the agent's steps on an Atoms `Stepper`, each with an optional detail panel. */
declare function PlanBlock({ data }: BlockRenderProps<PlanData>): react_jsx_runtime.JSX.Element;

/** A sortable Atoms `Table`. Also renders markdown-free result sets from other blocks. */
declare function DataTable({ columns, rows, maxHeight, }: {
    columns: TableColumn[];
    rows: Record<string, unknown>[];
    maxHeight?: number;
}): react_jsx_runtime.JSX.Element;
/** Figma TableBlock: a titled result set with its row count. */
declare function TableBlock({ data }: BlockRenderProps<TableData>): react_jsx_runtime.JSX.Element;

type MarkdownSize = 'md' | 'sm';
interface MarkdownProps {
    children: string;
    size?: MarkdownSize;
    /** Extra react-markdown component overrides. */
    components?: Components;
}
/**
 * Markdown on the Atoms type scale. Raw HTML is never rendered and unsafe URLs are dropped
 * (react-markdown's default URL transform), so model output can't inject markup.
 */
declare const Markdown: react.NamedExoticComponent<MarkdownProps>;

declare const textBlock: BlockDefinition<TextData>;
declare const thinkingBlock: BlockDefinition<ThinkingData>;
declare const toolCallBlock: BlockDefinition<ToolCallData>;
declare const tableBlock: BlockDefinition<TableData>;
declare const sourcesBlock: BlockDefinition<SourcesData>;
declare const approvalBlock: BlockDefinition<ApprovalData>;
declare const choiceBlock: BlockDefinition<ChoiceData>;
declare const errorBlock: BlockDefinition<ErrorData>;
declare const artifactBlock: BlockDefinition<ArtifactData>;
declare const imageBlock: BlockDefinition<ImageData>;
declare const planBlock: BlockDefinition<PlanData>;
/** Renders blocks nobody claimed: `fallback_text` when the block has it, else JSON in development only. */
declare const unknownBlock: BlockDefinition<ContentBlock>;
/** Every built-in block except charts (import `chartBlock` from `@neofloai/atoms/chat/charts`). */
declare const defaultBlocks: readonly BlockDefinition[];

type BlockTone = 'default' | 'primary' | 'warning' | 'danger';
interface BlockShellProps {
    /** An 18px glyph from `@neofloai/atoms/icons`. */
    icon?: ReactNode;
    title: ReactNode;
    /** Right-aligned, quiet text: a duration, a row count. */
    meta?: ReactNode;
    /** Right-aligned controls (icon buttons). */
    actions?: ReactNode;
    collapsible?: boolean;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    /** Tints the card for blocks that need attention, from the role's subtle surface tokens. */
    tone?: BlockTone;
    /** Indent the body under the title (the default when there's an icon). */
    indent?: boolean;
    /** A row of buttons under the body. */
    footer?: ReactNode;
    busy?: boolean;
    /** Body content. */
    children?: ReactNode;
    'aria-label'?: string;
    /** Drop the body padding, for edge-to-edge content such as a table. */
    flushBody?: boolean;
}
/**
 * The card every block shares (Figma "div.Block"): a head of icon, title and meta or caret,
 * then a body indented under the title. Exported so custom cards look native.
 */
declare function BlockShell({ icon, title, meta, actions, collapsible, open, defaultOpen, onOpenChange, tone, indent, footer, busy, children, flushBody, 'aria-label': ariaLabel, }: BlockShellProps): react_jsx_runtime.JSX.Element;

interface KeyValueItem {
    key: string;
    label?: ReactNode;
    value: ReactNode;
}
/** Muted keys against values (Figma "Block-kv"), as a semantic description list. */
declare function KeyValueList({ items }: {
    items: KeyValueItem[];
}): react_jsx_runtime.JSX.Element | null;

interface JsonTreeProps {
    /** Any JSON value. Strings that hold JSON, as a raw response body does, are shown as data. */
    value: unknown;
    /** How many levels start open: `1` opens the top level, `0` starts folded. @default 1 */
    defaultExpandDepth?: number;
    'aria-label'?: string;
}
/**
 * A JSON value as a tree: each object and list folds open with Atoms' `Collapse` and says how many
 * entries it holds, the top levels open first. Strings that hold JSON are expanded, so a raw
 * response body reads as data.
 *
 * ```tsx
 * <JsonTree value={payload} defaultExpandDepth={2} aria-label="Payload" />
 * ```
 */
declare function JsonTree({ value, defaultExpandDepth, 'aria-label': ariaLabel }: JsonTreeProps): ReactNode;

/**
 * Surface semantic tokens.
 *
 * Generated from the Figma "component" collection DTCG export
 * (`light.tokens.json` + `dark.tokens.json`, 2026-08-11). Every leaf is
 * a `{ light, dark }` pair so components automatically pick up the right
 * value when the MUI colour scheme flips.
 *
 * Groups:
 *   - `layers`   -> page background + six nested card surfaces
 *                  (cards 4–6 are "on-color" inverse variants)
 *   - `default`  -> neutral surface + hover/pressed states
 *   - `soft`     -> tinted neutral surface, on the `primary` scale
 *   - `<role>`   -> primary, information, success, error, warning,
 *                  orange, purple — each with default/defaultHover/
 *                  defaultPressed plus subtle/subtleHover/subtlePressed
 *   - `disabled` -> single disabled surface
 *
 * `information` corresponds to MUI's `info` palette role; values are
 * sourced from the `blue` raw scale.
 *
 * The 2026-08-11 export renamed `default`'s three slots to bare tier
 * numbers and completed the `orange`/`purple` ladders, which previously
 * had only a `default` rung with `dark` mirroring `light` as a
 * placeholder. Both are now real per-mode values.
 *
 * Two rungs in that export read as slips rather than intent, and are
 * carried through verbatim rather than second-guessed: `purple.subtle`
 * aliases `primary/50` where every other purple rung sits on the
 * `purple` scale, and `soft`'s three dark values are all
 * `primary/1000` — a flat ladder. See DESIGNER_QUESTIONS.md #28.
 */
interface ModeToken {
    readonly light: string;
    readonly dark: string;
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

/** Text that's still arriving (Figma "Shimmer"): a slow sweep across muted ink. */
declare function Shimmer({ children, variant, bar, }: {
    children?: ReactNode;
    variant?: TypographyVariant;
    /** Also draw the sweeping bar under the text. */
    bar?: boolean;
}): react_jsx_runtime.JSX.Element;
/** The live dot on the RunStatus pill. */
declare function PulseDot(): react_jsx_runtime.JSX.Element;

/** True when the thread's last turn failed and can be retried. */
declare function useCanRetry(): boolean;
/** Allows http(s), mailto, relative URLs and blob:; `data:image/*` only when asked. */
declare function safeUrl(url: string | undefined, { allowDataImage }?: {
    allowDataImage?: boolean | undefined;
}): string | undefined;
declare function formatDuration(ms: number): string;
/** A Try again button that waits out `retry_after` first. */
declare function RetryButton({ retryAfter, onRetry }: {
    retryAfter?: number | null;
    onRetry: () => void;
}): react_jsx_runtime.JSX.Element;
/** The error card (Figma ErrorBlock), built on Atoms `Alert`. */
declare function ErrorNotice({ title, message, retryable, retryAfter, onRetry, action, requestId, }: {
    title: ReactNode;
    message?: ReactNode;
    retryable?: boolean;
    retryAfter?: number | null;
    onRetry?: () => void;
    /** Replaces the Try again button (for example Reconnect). */
    action?: ReactNode;
    /** Shown small under the message, for bug reports. */
    requestId?: string | null;
}): react_jsx_runtime.JSX.Element;
/**
 * An `ErrorNotice` for a turn's error: Try again (with the `retry_after` countdown), Reconnect
 * for a connection error, or no button when retrying can't help (sign in, access denied…).
 */
declare function TurnErrorNotice({ error, title, message }: {
    error: ChatErrorInfo;
    title?: ReactNode;
    message?: ReactNode;
}): react_jsx_runtime.JSX.Element;

/**
 * Neoflo MUI theme.
 *
 * Built from raw values in `src/tokens/`, through `neofloThemeOptions`
 * (`./options.ts`), which review mode's shadow-root theme also builds
 * from. Lives in a `'use client'` module so `createTheme` is evaluated in
 * a client context, preventing RSC serialisation errors when imported
 * from the root layout.
 *
 * Composition:
 *   - colour schemes: light + dark (palette derived from semantic tokens)
 *   - typography:     DM Sans, with MUI's `h1`-`h6` / `body1` / `body2` /
 *                     `caption` variants bound to the token ramp
 *                     (`headings.h1`-`h6`, `body.b1`/`b2`/`caption`).
 *                     The two vocabularies are not the same: `body1` is
 *                     `b1`. `display.d1` has no variant bound to it.
 *   - shadows:        small / medium / large mapped across MUI's 25 slots
 *   - shape:          `theme.shape.borderRadius` set to `radius.sm` (8px),
 *                     matching the design system's default control radius.
 *                     Components needing other radii should import the
 *                     `radius` token directly.
 *   - motion:         `reducedMotion: 'system'`, so every transition in
 *                     the library honours the OS preference (see below).
 *
 * ## Motion
 *
 * `theme.transitions` is left at MUI's Material durations and easings.
 * That is deliberate rather than an oversight: the Product Design
 * System specifies no motion at all — no durations, no curves, no
 * transition variants on any component sheet — so there is nothing to
 * map these to, and inventing values would put a brand decision in
 * code with no designer behind it. See `DESIGNER_QUESTIONS.md` #25.
 *
 * `motion.reducedMotion` is the one motion value this theme does set.
 * MUI 9 defaults it to `'never'`, which means every transition it
 * ships ignores `prefers-reduced-motion` unless the theme opts in.
 * `'system'` follows the OS setting, so `Fade`, `Grow`, `Slide`,
 * `Zoom`, and `Collapse` — plus the transitions inside `Menu` and
 * anything else built on MUI internals — complete instantly for a user
 * who has asked for less motion. The state change still happens; only
 * the tween is dropped. Individual transitions can opt out with
 * `disablePrefersReducedMotion`.
 *
 * This resolves the open item raised in `DESIGNER_QUESTIONS.md` #24.
 * `Skeleton` keeps its own hand-written reduced-motion rules on top of
 * this, so it stays correct for consumers who bring their own theme.
 */
declare const neofloTheme: _mui_material.Theme;

type AtomsTheme = typeof neofloTheme;
type StyleValue = ModeToken | string | number | undefined;
/**
 * Resolves Atoms `{ light, dark }` tokens for both colour schemes, the same way Atoms' own
 * components do: the light value inline, the dark one under `theme.applyStyles('dark')`.
 *
 * ```ts
 * sx={(theme) => mode(theme, { backgroundColor: surface.layers.card2, color: text.default.b1 })}
 * ```
 */
declare function mode(theme: AtomsTheme, styles: Record<string, StyleValue>): Record<string, unknown>;
declare const monoFont: "var(--font-dm-mono, \"DM Mono\"), ui-monospace, \"SF Mono\", Menlo, monospace";
/** Block head icon size; body text indents by this plus the head gap so it lines up with the title. */
declare const BLOCK_ICON_PX = 18;

export { AddAttachmentsResult, AgenticChat, type AgenticChatProps, ApprovalBlock, ApprovalData, ArtifactBlock, ArtifactData, AssistantTurn, type AtomsTheme, Attachment, AttachmentCard, BLOCK_ICON_PX, BlockRenderer as Block, BlockActions, BlockContext, BlockCrashNotice, BlockDefinition, BlockErrorBoundary, type BlockErrorBoundaryProps, BlockRegistry, BlockRenderProps, BlockShell, type BlockShellProps, type BlockTone, Capabilities, ChatAction, ChatAdapter, ChatBlock, type ChatComponents, ChatComposer, type ChatComposerPlacement, type ChatComposerProps, ChatConfigState, ChatContext, type ChatContextValue, ChatErrorInfo, ChatHeader, type ChatHeaderProps, ChatHistory, type ChatHistoryProps, type ChatLabels, ChatMessage, ChatProvider, type ChatProviderProps, ChatRail, type ChatRailProps, ChatRuntime, ChatRuntimeOptions, ChatSuggestions, type ChatSuggestionsProps, ChatThread, type ChatThreadProps, CheckpointState, ChoiceBlock, ChoiceData, Composer, ComposerAttachment, type ComposerInputProps, ComposerMenu, type ComposerMenuConfig, type ComposerMenuItem, type ComposerMenuProps, ComposerPicker, type ComposerPickerGroup, type ComposerPickerItem, type ComposerPickerProps, type ComposerSubmenu, type ComposerSubmenuItem, type ComposerSubmenuPicker, ContentBlock, ConversationGroup, ConversationItem, ConversationList, DataTable, ErrorBlock, ErrorData, ErrorNotice, type FeedbackAnswer, type FeedbackChoiceField, FeedbackDialog, type FeedbackDialogProps, type FeedbackField, type FeedbackFilesField, type FeedbackForm, type FeedbackForms, type FeedbackOption, type FeedbackTextField, type FeedbackValues, FileCard, type FileCardProps, type FileKind, FileRules, type GroupSelectionState, Hitl, HitlDecision, ImageBlock, ImageData, JsonTree, type JsonTreeProps, type KeyValueItem, KeyValueList, LoadStatus, Markdown, type MarkdownProps, type MarkdownSize, Message, MessageBlocks, type MessageComponents, MessageContext, MessageStatus, PendingTurn, PlanBlock, PlanData, PulseDot, RetryButton, RunState, RunStatus, RuntimeEvents, ScopeGroup, ScopePicker, ScopeSelection, ScopeSummary, type ScrollController, SendOptions, Shimmer, Source, SourcesBlock, SourcesData, Store, SuggestedPrompt, Suggestions, TableBlock, TableColumn, TableData, TextBlock, TextData, ThinkingBlock, ThinkingData, Thread, type ThreadComponents, ThreadContext, ThreadHandle, ThreadMeta, ThreadProvider, ThreadState, ToolBlock, type ToolCallBuiltInView, ToolCallData, type ToolCallOptions, ToolCallOptionsProvider, type ToolCallView, type ToolCallViewDefinition, type ToolCallViewProps, TurnActionButton, TurnActions, type TurnActionsOptions, TurnActionsProvider, TurnErrorNotice, type TurnFeedback, UnknownBlock, UploadOptions, UserTurn, WelcomeScreen, type WelcomeScreenProps, approvalBlock, artifactBlock, choiceBlock, createBlockRegistry, defaultBlocks, defaultLabels, defineBlock, errorBlock, formatDuration, imageBlock, messageText, mode, monoFont, planBlock, safeUrl, shallowEqual, sourcesBlock, suggestionGlyph, tableBlock, textBlock, thinkingBlock, toolCallBlock, unknownBlock, useActiveConversationId, useBlock, useBlockActions, useCanRetry, useCapabilities, useChatActions, useChatConfig, useChatContext, useChatEvent, useChatRuntime, useComposer, useComposerContext, useConversations, useHitl, useHitlChoice, useIsBusy, useLabels, useMessage, useMessages, usePreference, useRun, useScope, useSourceLabel, useStoreSelector, useThread, useThreadHandle, useThreadMeta, useThreadScroll, useToolCallOptions };
