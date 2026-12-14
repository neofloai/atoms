export type ValueFormat = 'text' | 'number' | 'currency' | 'percent' | 'date';

export interface FormatOptions {
  format?: ValueFormat;
  currency?: string;
  locale?: string;
}

/** Formats a cell or KPI value for display. Never throws. */
export function formatValue(value: unknown, { format = 'text', currency, locale }: FormatOptions = {}): string {
  if (value === null || value === undefined || value === '') return '—';
  try {
    if (format === 'number' && typeof value === 'number') return value.toLocaleString(locale);
    if (format === 'currency') {
      const n = typeof value === 'number' ? value : Number(value);
      if (Number.isFinite(n)) {
        return currency
          ? new Intl.NumberFormat(locale, { style: 'currency', currency }).format(n)
          : n.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      }
    }
    if (format === 'percent') {
      const n = typeof value === 'number' ? value : Number(value);
      if (Number.isFinite(n)) return new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 1 }).format(n);
    }
    if (format === 'date') {
      const d = new Date(value as string | number);
      if (!Number.isNaN(d.getTime())) return d.toLocaleDateString(locale, { year: 'numeric', month: 'short', day: 'numeric' });
    }
  } catch {
    // fall through to the plain rendering
  }
  if (typeof value === 'object') {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }
  return String(value);
}

/** How tool inputs read in the Figma ToolBlock: strings quoted, everything else as JSON. */
export function formatJsonish(value: unknown): string {
  if (typeof value === 'string') return JSON.stringify(value);
  if (value === undefined) return '—';
  try {
    const s = JSON.stringify(value);
    return s.length > 160 ? `${s.slice(0, 157)}…` : s;
  } catch {
    return String(value);
  }
}

const MAX_TRACE_CHARS = 20_000;

/** Strings that hold JSON, as a raw response body does, parsed so they indent with the rest. */
function expandJsonStrings(value: unknown): unknown {
  if (typeof value === 'string') {
    const s = value.trim();
    if (!s.startsWith('{') && !s.startsWith('[')) return value;
    try {
      return expandJsonStrings(JSON.parse(s));
    } catch {
      return value;
    }
  }
  if (Array.isArray(value)) return value.map(expandJsonStrings);
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, expandJsonStrings(v)]));
  }
  return value;
}

/**
 * Debug data, such as a tool's `http_trace`, as indented JSON. A string that holds JSON is
 * expanded so a response body reads as data, and the text is capped so one large body cannot
 * stall the page.
 */
export function formatTrace(value: unknown): string {
  let s: string;
  try {
    s = JSON.stringify(expandJsonStrings(value), null, 2) ?? String(value);
  } catch {
    s = String(value);
  }
  return s.length > MAX_TRACE_CHARS ? `${s.slice(0, MAX_TRACE_CHARS)}\n…` : s;
}

export function humanizeKey(key: string): string {
  return key.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim();
}
