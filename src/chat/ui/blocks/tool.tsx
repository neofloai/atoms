import { Box } from '@/src/components/Box';
import { Fade } from '@/src/components/Fade';
import { Link } from '@/src/components/Link';
import { CircularProgress } from '@/src/components/Progress';
import { Stack } from '@/src/components/Stack';
import { Tag } from '@/src/components/Tag';
import { ToggleButton, ToggleButtonGroup } from '@/src/components/ToggleButton';
import { WrenchIcon } from '@/src/icons/glyphs';
import { text } from '@/src/tokens';
import { useMemo, useState, type ReactNode } from 'react';
import type { ToolCallData } from '../../blocks/parsers';
import { formatJsonish, humanizeKey } from '../../blocks/format';
import type { ContentBlock } from '../../core/protocol/types';
import type { ChatBlock } from '../../core/store/types';
import { useLabels } from '../../react/hooks';
import type { ChatLabels } from '../../react/labels';
import type { BlockRenderProps } from '../../registry/types';
import { BlockShell } from '../kit/BlockShell';
import { formatDuration, safeUrl } from '../kit/helpers';
import { JsonTree } from '../kit/JsonTree';
import { KeyValueList, type KeyValueItem } from '../kit/KeyValueList';
import { mode, type AtomsTheme } from '../kit/tokens';
import { useToolCallOptions, type ToolCallView, type ToolCallViewDefinition } from './tool-options';

const MAX_RESULTS_SHOWN = 5;
const DEFAULT_VIEWS: readonly ToolCallView[] = ['readable', 'json'];
/** Each scrolls in a box of its own, so a long payload leaves the rest of the card in view. */
const TRACE_MAX_HEIGHT = 240;
const JSON_VIEW_MAX_HEIGHT = 360;
/** Wire fields that pair and route blocks, which say nothing about the call. */
const PLUMBING = new Set(['id', 'type', 'category', 'tool_use_id']);

function ToolResults({ results, total }: { results: NonNullable<ToolCallData['results']>; total: number }) {
  const labels = useLabels();
  const [isExpanded, setIsExpanded] = useState(false);
  const shown = isExpanded ? results : results.slice(0, MAX_RESULTS_SHOWN);
  const more = Math.max(0, total - shown.length);
  // "and N more" opens what the block carries. Results only counted (`result_count` above the
  // list's length) were never sent, so they are said, not offered.
  const canExpand = shown.length < results.length;
  return (
    <Box component="span" sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
      <span>{labels.toolResults(total)}</span>
      {shown.map((r, i) => {
        const href = safeUrl(r.url);
        return (
          <Box component="span" key={`${r.title}:${i}`} sx={{ display: 'block' }}>
            {href ? (
              <Link href={href} target="_blank" rel="noopener noreferrer">
                {r.title}
              </Link>
            ) : (
              r.title
            )}
            {r.snippet ? (
              <Box component="span" sx={(t: AtomsTheme) => ({ display: 'block', ...mode(t, { color: text.default.b3 }) })}>
                {r.snippet}
              </Box>
            ) : null}
          </Box>
        );
      })}
      {more && canExpand ? (
        <Link
          component="button"
          type="button"
          onClick={() => setIsExpanded(true)}
          sx={{ alignSelf: 'flex-start', textAlign: 'left' }}
        >
          {labels.toolMoreResults(more)}
        </Link>
      ) : more ? (
        <Box component="span" sx={(t: AtomsTheme) => mode(t, { color: text.default.b3 })}>
          {labels.toolMoreResults(more)}
        </Box>
      ) : null}
    </Box>
  );
}

/** The readable view: inputs, what the tool returned, any error, and a debug trace last. */
function toolRows(data: ToolCallData): KeyValueItem[] {
  const items: KeyValueItem[] = data.input.map(([k, v]) => ({ key: k, label: humanizeKey(k), value: formatJsonish(v) }));
  if (data.results) {
    const total = data.resultCount ?? data.results.length;
    items.push({ key: '__returned', label: 'returned', value: <ToolResults results={data.results} total={total} /> });
  } else if (data.summary) items.push({ key: '__returned', label: 'returned', value: data.summary });
  else if (data.output !== undefined && data.status !== 'running')
    items.push({ key: '__returned', label: 'returned', value: formatJsonish(data.output) });
  if (data.error) {
    items.push({
      key: '__error',
      label: 'error',
      value: (
        <Box component="span" sx={(t: AtomsTheme) => mode(t, { color: text.error[3] })}>
          {data.error}
        </Box>
      ),
    });
  }
  // Only a debug backend sends one.
  if (data.httpTrace !== undefined) {
    items.push({
      key: '__trace',
      label: 'http trace',
      value: (
        <Box sx={{ maxHeight: TRACE_MAX_HEIGHT, overflow: 'auto' }}>
          <JsonTree value={data.httpTrace} />
        </Box>
      ),
    });
  }
  return items;
}

function wirePayload(block: ContentBlock): Record<string, unknown> {
  return Object.fromEntries(
    Object.entries(block).filter(([k, v]) => !PLUMBING.has(k) && !(k === 'http_trace' && v === null)),
  );
}

/** The call and its result as they came, for the JSON view. A result with no call stands alone. */
function rawToolCall(block: ChatBlock): Record<string, unknown> {
  if (block.data.type === 'tool_result') return { result: wirePayload(block.data) };
  const call = wirePayload(block.data);
  return block.toolResult ? { call, result: wirePayload(block.toolResult.data) } : { call };
}

function ToolJson({ block }: { block: ChatBlock }) {
  const labels = useLabels();
  const raw = useMemo(() => rawToolCall(block), [block]);
  return (
    <Box sx={{ maxHeight: JSON_VIEW_MAX_HEIGHT, overflow: 'auto' }}>
      <JsonTree value={raw} defaultExpandDepth={2} aria-label={labels.toolViewJson} />
    </Box>
  );
}

type Views = [ToolCallViewDefinition, ...ToolCallViewDefinition[]];

/** The configured views as definitions, in order, the first of a repeated id kept. */
function resolveViews(views: readonly ToolCallView[] | undefined, labels: ChatLabels, rows: KeyValueItem[]): Views {
  const readable: ToolCallViewDefinition = {
    id: 'readable',
    label: labels.toolViewReadable,
    render: () => (rows.length ? <KeyValueList items={rows} /> : null),
  };
  const json: ToolCallViewDefinition = {
    id: 'json',
    label: labels.toolViewJson,
    render: ({ block }) => <ToolJson block={block} />,
  };
  const seen = new Set<string>();
  const resolved: ToolCallViewDefinition[] = [];
  for (const view of views?.length ? views : DEFAULT_VIEWS) {
    const definition = view === 'readable' ? readable : view === 'json' ? json : typeof view === 'object' ? view : undefined;
    if (!definition || seen.has(definition.id)) continue;
    seen.add(definition.id);
    resolved.push(definition);
  }
  const [first, ...rest] = resolved;
  return first ? [first, ...rest] : [readable];
}

/** The head's right side: running, failed or interrupted, else how long it took. */
function toolMeta(data: ToolCallData, labels: ChatLabels): ReactNode {
  if (data.status === 'running') {
    return (
      <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75 }}>
        <CircularProgress size={12} color="secondary" />
        {labels.toolRunning}
      </Box>
    );
  }
  if (data.status === 'error') return <Tag variant="error" label={labels.toolFailed} />;
  if (data.status === 'interrupted') return <Tag variant="warning" label={labels.toolInterrupted} />;
  return data.durationMs !== undefined ? formatDuration(data.durationMs) : undefined;
}

/**
 * A tool call and its result as one card, folded like thinking: the head says what ran and how it
 * went, the body is a click away. The body offers the views in `toolCalls.views` (by default the
 * readable rows, then the JSON tree) behind a switch.
 */
export function ToolBlock({ data, block }: BlockRenderProps<ToolCallData>) {
  const labels = useLabels();
  const { views: configured } = useToolCallOptions();
  const [chosen, setChosen] = useState<string | null>(null);
  const rows = toolRows(data);
  const views = resolveViews(configured, labels, rows);
  const current = views.find((v) => v.id === chosen) ?? views[0];
  const hasSwitch = views.length > 1;
  const hasBody = hasSwitch || current.id !== 'readable' || rows.length > 0;
  return (
    <BlockShell
      icon={<WrenchIcon />}
      title={data.title ?? data.name}
      meta={toolMeta(data, labels)}
      busy={data.status === 'running'}
      aria-label={data.name}
      collapsible={hasBody}
      defaultOpen={false}
    >
      {!hasBody ? null : hasSwitch ? (
        <Stack spacing={1.5}>
          <ToggleButtonGroup
            appearance="segmented"
            exclusive
            value={current.id}
            onChange={(_event, next: string | null) => {
              if (next) setChosen(next);
            }}
            aria-label={labels.toolViews}
            sx={{ alignSelf: 'flex-end' }}
          >
            {views.map((v) => (
              <ToggleButton key={v.id} value={v.id}>
                {v.label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
          <Fade in key={current.id}>
            <Box>{current.render({ data, block })}</Box>
          </Fade>
        </Stack>
      ) : (
        current.render({ data, block })
      )}
    </BlockShell>
  );
}
