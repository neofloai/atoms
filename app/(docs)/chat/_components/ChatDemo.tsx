'use client';

import * as React from 'react';

import { AgenticChat, type Attachment, type FeedbackForm, type ScopeGroup, type ToolCallBuiltInView } from '@/src/chat';
import { chartBlock } from '@/src/chat/charts';
import type { MockAdapter } from '@/src/chat/mock';

/** The workflow picker's catalogue in the demo. Shared with the gallery. */
export const SCOPE_GROUPS: ScopeGroup[] = [
  {
    id: 'ws_finance',
    label: 'Finance',
    items: [
      { id: 'ip', label: 'Invoice Processing' },
      { id: 'col', label: 'Collections' },
    ],
  },
  {
    id: 'ws_ap',
    label: 'Accounts Payable',
    items: [
      { id: 'ip', label: 'Invoice Processing' },
      { id: 'sa', label: 'Spend Analytics' },
    ],
  },
];

/** The line under the composer: what the demo is, and what to ask it. */
export const DEMO_FOOTER =
  'Demo backend with sample data. Try the suggestions, or ask it to post, reconcile, chart, pick, fail, show a scan or search invoice processing.';

const FEEDBACK_ISSUES = [
  { id: 'wrong', label: 'Wrong or made-up numbers' },
  { id: 'missed', label: 'Didn’t answer the question' },
  { id: 'slow', label: 'Too slow' },
];

/** The composer's file rules. Shown in the playground's code as they are. */
export const COMPOSER_FILES = {
  accept: '.pdf,.xlsx,.xls,.csv,.png,.jpg,.jpeg,.txt,.md',
  maxSize: 10 * 1024 * 1024,
} as const;

/** The thumbs-down dialog's questions, as the default dialog words them. */
export const FEEDBACK_LABELS = {
  issueType: 'Select your issue type (optional)',
  details: 'Please provide details (optional)',
} as const;

/** The thumbs-down dialog's files field. Shown in the playground's code as it is. */
export const FEEDBACK_FILES = {
  accept: 'image/png,image/jpeg,.pdf',
  maxFiles: 3,
  maxSize: 5 * 1024 * 1024,
} as const;

/** Pretends to upload: reports progress for a second, then returns a local object URL. */
async function demoUpload(
  file: File,
  { signal, onProgress }: { signal: AbortSignal; onProgress: (p: number) => void }
): Promise<Attachment> {
  for (let i = 1; i <= 10; i++) {
    await new Promise((resolve) => setTimeout(resolve, 100));
    if (signal.aborted) throw new DOMException('Aborted', 'AbortError');
    onProgress(i / 10);
  }
  return { url: URL.createObjectURL(file), filename: file.name, content_type: file.type, size: file.size, meta: {} };
}

/**
 * Thumbs down with files: the dialog's two default fields, then screenshots,
 * uploaded as they are added. A file removed or left behind is discarded.
 */
const FEEDBACK_FORM_WITH_FILES: FeedbackForm = {
  fields: [
    { type: 'select', id: 'issueType', label: FEEDBACK_LABELS.issueType, options: FEEDBACK_ISSUES },
    { type: 'text', id: 'details', label: FEEDBACK_LABELS.details },
    {
      type: 'files',
      id: 'screenshots',
      ...FEEDBACK_FILES,
      upload: demoUpload,
      discard: (attachment) => URL.revokeObjectURL(attachment.url),
    },
  ],
};

/** The tool cards' views the playground offers, each a `toolCalls.views` value. */
export const TOOL_VIEWS = {
  'readable-json': { label: 'Readable first', views: ['readable', 'json'] },
  'json-readable': { label: 'JSON first', views: ['json', 'readable'] },
  json: { label: 'JSON only', views: ['json'] },
  readable: { label: 'Readable only', views: ['readable'] },
} as const satisfies Record<string, { label: string; views: readonly ToolCallBuiltInView[] }>;

export type ToolViewsSetting = keyof typeof TOOL_VIEWS;

/** What the playground can switch. Each maps to one prop of `<AgenticChat>`. */
export interface ChatDemoSettings {
  navigation: 'header' | 'rail';
  history: boolean;
  /** The row under each answer. */
  turnActions: boolean;
  /** Thumbs up and down in that row, which need `onFeedback`. */
  feedback: boolean;
  /** Screenshots on the thumbs-down dialog, through `feedbackForms`. */
  feedbackFiles: boolean;
  /** The + menu; off brings back the paperclip and the workflow pill. */
  menu: boolean;
  attachments: boolean;
  footer: boolean;
  /** The tool cards' views, through `toolCalls`. */
  toolViews: ToolViewsSetting;
}

export const DEFAULT_DEMO_SETTINGS: ChatDemoSettings = {
  navigation: 'rail',
  history: true,
  turnActions: true,
  feedback: true,
  feedbackFiles: true,
  menu: true,
  attachments: true,
  footer: true,
  toolViews: 'readable-json',
};

/**
 * The whole chat on the mock backend, as the playground configures it.
 *
 * `attachments` is read when the chat starts, so the playground remounts this
 * when it changes; every other setting applies live.
 */
export function ChatDemo({
  adapter,
  settings,
  onTitleChange,
}: {
  adapter: MockAdapter;
  settings: ChatDemoSettings;
  onTitleChange?: (title: string, conversationId: string | null) => void;
}) {
  return (
    <AgenticChat
      adapter={adapter}
      // The mock keeps the conversations itself, so the chat needs no cache of its own.
      persistence={false}
      blocks={[chartBlock]}
      scope={{ groups: SCOPE_GROUPS }}
      navigation={settings.navigation}
      history={settings.history}
      // A saved setting from an older playground may name no view: it falls back to the default.
      toolCalls={{ views: (TOOL_VIEWS[settings.toolViews] ?? TOOL_VIEWS['readable-json']).views }}
      onTitleChange={onTitleChange}
      attachments={
        settings.attachments
          ? { upload: demoUpload, ...COMPOSER_FILES }
          : undefined
      }
      // A real app hands the credential to its backend here (PUT /v1/connections/{sourceId}).
      onConnectionRequired={async ({ sourceId }) => {
        if (!sourceId) return false;
        await new Promise((resolve) => setTimeout(resolve, 600));
        adapter.connect(sourceId);
        return true;
      }}
      turnActions={
        settings.turnActions
          ? settings.feedback
            ? {
                // The standard has no feedback endpoint: a real app sends this to its own API.
                onFeedback: () => new Promise((resolve) => setTimeout(resolve, 300)),
                ...(settings.feedbackFiles
                  ? { feedbackForms: { bad: FEEDBACK_FORM_WITH_FILES } }
                  : { feedbackIssueTypes: FEEDBACK_ISSUES }),
              }
            : {}
          : false
      }
      composerProps={{
        menu: settings.menu ? undefined : false,
        footer: settings.footer ? DEMO_FOOTER : undefined,
      }}
    />
  );
}
