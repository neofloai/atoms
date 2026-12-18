'use strict';

var material = require('@mui/material');
var styles = require('@mui/material/styles');

// src/chat/registry/registry.ts
var toList = (v) => v === void 0 ? [] : typeof v === "string" ? [v] : v;
function defineBlock(definition) {
  const render = definition?.render;
  if (!render || typeof render !== "function" && typeof render !== "object") {
    throw new Error("[agentic-chat] defineBlock needs a `render` component.");
  }
  if (!definition.type && !definition.category && !definition.match) {
    throw new Error("[agentic-chat] defineBlock needs a `type`, `category` or `match`.");
  }
  return definition;
}
function createBlockRegistry(definitions, fallback) {
  const reversed = [...definitions].reverse();
  const matchers = reversed.filter((d) => typeof d.match === "function");
  const byType = /* @__PURE__ */ new Map();
  const byCategory = /* @__PURE__ */ new Map();
  for (const d of definitions) {
    for (const t of toList(d.type)) byType.set(t, d);
    for (const c of toList(d.category)) byCategory.set(c, d);
  }
  const resolve = (block) => {
    for (const d of matchers) {
      try {
        if (d.match(block)) return d;
      } catch {
      }
    }
    const exact = byType.get(block.type);
    if (exact) return exact;
    if (block.type.includes(".")) return fallback;
    return byCategory.get(block.category) ?? fallback;
  };
  return {
    definitions,
    fallback,
    resolve,
    deltaResolver: (block) => resolve(block)?.applyDelta
  };
}

// src/chat/blocks/parsers.ts
var BLOCK_TYPES = {
  text: ["text", "markdown"],
  thinking: ["thinking", "reasoning"],
  /** `tool_result` renders inside its tool call's card; one with no matching call gets its own. */
  toolCall: ["tool_call", "tool_use", "tool", "tool_result"],
  table: ["table", "data_table"],
  sources: ["sources", "citations"],
  approval: ["approval", "hitl_approval", "confirmation"],
  choice: ["choice", "hitl_choice", "selection"],
  error: ["error"],
  artifact: ["artifact", "document"],
  image: ["image"],
  plan: ["plan", "steps"],
  chart: ["chart"]
};
var obj = (v) => v && typeof v === "object" && !Array.isArray(v) ? v : {};
var arr = (v) => Array.isArray(v) ? v : [];
var str = (v, fallback = "") => typeof v === "string" ? v : typeof v === "number" ? String(v) : fallback;
var optStr = (v) => typeof v === "string" && v.trim() ? v : void 0;
var num = (v) => typeof v === "number" && Number.isFinite(v) ? v : void 0;
var first = (...vals) => vals.find((v) => v !== void 0 && v !== null);
function elapsed(cb) {
  return cb?.startedAt && cb.completedAt && cb.completedAt >= cb.startedAt ? cb.completedAt - cb.startedAt : void 0;
}
var parseText = (b) => ({ text: str(first(b.text, b.markdown, b.content)) });
var parseThinking = (b, cb) => ({
  text: str(first(b.thinking, b.text)),
  durationMs: num(b.duration_ms) ?? elapsed(cb)
});
function parsePartialJson(v) {
  if (typeof v !== "string" || !v.trim()) return {};
  try {
    return obj(JSON.parse(v));
  } catch {
    return {};
  }
}
function inlineStatus(b, cb) {
  const rawStatus = str(b.status).toLowerCase();
  if (rawStatus === "error" || rawStatus === "failed" || b.is_error === true || optStr(b.error)) return "error";
  if (rawStatus === "running" || rawStatus === "in_progress" || cb?.status === "streaming" && rawStatus !== "success") {
    return "running";
  }
  return "success";
}
function resultItems(v) {
  if (!Array.isArray(v)) return void 0;
  return v.flatMap((raw) => {
    const o = typeof raw === "string" ? { title: raw } : obj(raw);
    const title = optStr(first(o.title, o.label, o.name));
    const snippet = optStr(first(o.snippet, o.description, o.text));
    if (!title && !snippet) return [];
    return [
      { title: title ?? snippet, ...title && snippet ? { snippet } : {}, ...optStr(o.url) ? { url: optStr(o.url) } : {} }
    ];
  });
}
var parseToolCall = (b, cb) => {
  const ownResult = b.type === "tool_result";
  const paired2 = cb?.toolResult;
  const r = paired2?.data ?? (ownResult ? b : void 0);
  const input = ownResult ? {} : obj(first(b.input, b.arguments, b.args, b.parameters));
  const inputEntries = Object.entries(Object.keys(input).length ? input : parsePartialJson(b.partial_json));
  let status;
  if (r) {
    const failed = r.is_error === true || ["error", "failed"].includes(str(r.status).toLowerCase());
    status = paired2?.status === "streaming" ? "running" : failed ? "error" : "success";
  } else if (cb?.toolResultMissing) {
    status = "interrupted";
  } else if (b.type === "tool_use" && b.status === void 0 && b.output === void 0 && b.result === void 0) {
    status = b.is_error === true ? "error" : "running";
  } else {
    status = inlineStatus(b, cb);
  }
  const results = r ? resultItems(r.results) : void 0;
  const httpTrace = first(r?.http_trace, b.http_trace);
  const errorText = status === "error" ? optStr(first(r?.error, r?.message, b.error)) ?? optStr(first(r?.error_code, b.error_code)) : optStr(b.error);
  const durationMs = num(first(r?.duration_ms, b.duration_ms)) ?? (paired2?.completedAt && cb?.startedAt && paired2.completedAt >= cb.startedAt ? paired2.completedAt - cb.startedAt : r ? void 0 : elapsed(cb));
  return {
    name: str(first(b.name, b.tool_name, b.tool, r?.tool, r?.tool_name), "tool"),
    title: optStr(b.title),
    status,
    input: inputEntries,
    output: r ? results ? void 0 : first(r.output, r.content, r.result) : first(b.output, b.result),
    summary: optStr(first(r?.result_summary, r?.summary, b.result_summary, b.summary)),
    ...results ? { results } : {},
    ...r && num(r.result_count) !== void 0 ? { resultCount: num(r.result_count) } : {},
    durationMs,
    error: errorText,
    ...httpTrace !== void 0 ? { httpTrace } : {}
  };
};
var parseFallback = (b) => ({ text: optStr(b.fallback_text) });
var NUMERIC = /* @__PURE__ */ new Set(["number", "currency", "percent"]);
var parseTable = (b) => {
  let columns = arr(b.columns).map((c, i) => {
    if (typeof c === "string") return { key: c, label: c, align: "left" };
    const o = obj(c);
    const key = str(first(o.key, o.id, o.field, o.name), `col_${i}`);
    const format = optStr(o.format);
    const align = optStr(o.align) ?? (format && NUMERIC.has(format) ? "right" : "left");
    return { key, label: str(first(o.label, o.title, o.header), key), align, format, currency: optStr(o.currency) };
  });
  const rawRows = arr(b.rows);
  const rows = rawRows.map((r) => {
    if (Array.isArray(r)) return Object.fromEntries(columns.map((c, i) => [c.key, r[i]]));
    return obj(r);
  });
  if (!columns.length && rows[0]) {
    columns = Object.keys(rows[0]).map((k) => ({
      key: k,
      label: k,
      align: typeof rows[0][k] === "number" ? "right" : "left"
    }));
  }
  return { title: optStr(b.title), columns, rows, totalRows: num(first(b.total_rows, b.row_count)) ?? rows.length };
};
var parseSources = (b) => {
  const items = arr(first(b.items, b.sources, b.citations)).map((raw, i) => {
    const o = typeof raw === "string" ? { label: raw } : obj(raw);
    return {
      id: str(first(o.id, o.source_id), String(i)),
      label: str(first(o.label, o.title, o.name), `Source ${i + 1}`),
      description: optStr(first(o.description, o.snippet, o.subtitle)),
      url: optStr(first(o.url, o.href)),
      kind: optStr(first(o.kind, o.type)),
      selected: typeof first(o.selected, o.used) === "boolean" ? Boolean(first(o.selected, o.used)) : void 0
    };
  });
  return {
    title: optStr(b.title),
    selectable: b.selectable === true || items.some((i) => i.selected !== void 0),
    items
  };
};
var parseApproval = (b) => {
  const tone = str(first(b.tone, b.severity));
  return {
    title: str(first(b.title, b.question, b.prompt), ""),
    description: optStr(first(b.description, b.body, b.message, b.text)),
    approveLabel: optStr(first(b.approve_label, b.confirm_label)),
    rejectLabel: optStr(first(b.reject_label, b.cancel_label)),
    approveValue: first(b.approve_value) ?? "approve",
    rejectValue: first(b.reject_value) ?? "reject",
    tone: tone === "danger" || tone === "error" ? "danger" : tone === "warning" ? "warning" : "default",
    details: Object.entries(obj(b.details))
  };
};
var parseChoice = (b, cb) => {
  const requires = obj(cb?.checkpoint?.requires);
  const options = arr(first(b.options, requires.options)).map((raw) => {
    if (typeof raw === "string") return { value: raw, label: raw };
    const o = obj(raw);
    const value = str(first(o.value, o.id), "");
    return { value, label: str(first(o.label, o.title), value), description: optStr(o.description) };
  });
  const multiple = Boolean(first(b.multiple, b.multi_select, requires.multiple));
  return {
    title: str(first(b.title, b.question, b.prompt), ""),
    description: optStr(first(b.description, b.body)),
    options: options.filter((o) => o.value !== ""),
    multiple,
    min: num(first(b.min, b.min_selections, requires.min)) ?? 1,
    max: num(first(b.max, b.max_selections, requires.max)) ?? (multiple ? void 0 : 1),
    submitLabel: optStr(b.submit_label)
  };
};
var parseError = (b) => ({
  title: str(first(b.title, b.error_type), "Something went wrong"),
  message: optStr(first(b.message, b.detail, b.text)),
  retryable: b.retryable !== false,
  retryAfter: num(b.retry_after),
  code: optStr(first(b.code, b.error_type))
});
var EXT_FORMAT = { md: "markdown", markdown: "markdown", txt: "text", json: "json", csv: "csv" };
var parseArtifact = (b) => {
  const title = str(first(b.filename, b.title, b.name), "Untitled");
  const ext = title.includes(".") ? title.split(".").pop().toLowerCase() : "";
  return {
    title,
    format: str(first(b.format, b.language), EXT_FORMAT[ext] ?? (ext || "text")),
    content: optStr(first(b.content, b.text)) ?? (typeof b.content === "string" ? b.content : void 0),
    url: optStr(b.url),
    mimeType: optStr(first(b.mime_type, b.content_type)),
    size: num(b.size)
  };
};
var parseImage = (b) => {
  const src = str(first(b.url, b.src));
  if (!src) throw new Error("image block has no url");
  return {
    src,
    alt: str(first(b.alt, b.caption), ""),
    caption: optStr(b.caption),
    width: num(b.width),
    height: num(b.height)
  };
};
var STEP_STATUS = {
  pending: "pending",
  todo: "pending",
  queued: "pending",
  running: "running",
  in_progress: "running",
  active: "running",
  done: "done",
  completed: "done",
  complete: "done",
  success: "done",
  failed: "failed",
  error: "failed",
  skipped: "skipped"
};
var parsePlan = (b) => ({
  title: optStr(b.title),
  steps: arr(b.steps).map((raw, i) => {
    const o = typeof raw === "string" ? { title: raw } : obj(raw);
    const detail = o.detail ?? o.details;
    return {
      id: str(o.id, String(i)),
      title: str(first(o.title, o.label, o.name), `Step ${i + 1}`),
      status: STEP_STATUS[str(o.status).toLowerCase()] ?? "pending",
      detail: typeof detail === "string" ? detail : detail && typeof detail === "object" ? Object.entries(obj(detail)) : void 0
    };
  })
});
function applyPlanDelta(block, _delta, snapshot) {
  if (Array.isArray(snapshot)) return { ...block, steps: snapshot };
  return void 0;
}
var KIND = { bar: "bar", column: "bar", line: "line", area: "area", donut: "donut", pie: "donut" };
var parseChart = (b) => {
  const data = arr(b.data).map(obj);
  const xKey = str(first(b.x_key, b.xKey, b.category_key), "label");
  let series = arr(b.series).map((s) => {
    if (typeof s === "string") return { key: s, label: s };
    const o = obj(s);
    const key = str(first(o.key, o.id, o.field), "value");
    return { key, label: str(first(o.label, o.name), key), color: optStr(o.color) };
  });
  if (!series.length && data[0]) {
    series = Object.keys(data[0]).filter((k) => k !== xKey && typeof data[0][k] === "number").map((k) => ({ key: k, label: k }));
  }
  const total = obj(b.total);
  return {
    kind: KIND[str(first(b.chart_type, b.kind, b.variant)).toLowerCase()] ?? "bar",
    title: optStr(b.title),
    subtitle: optStr(b.subtitle),
    xKey,
    series,
    data,
    stacked: b.stacked === true,
    total: total.value !== void 0 ? { value: str(total.value), label: optStr(total.label) } : void 0,
    valueFormat: optStr(b.value_format),
    currency: optStr(b.currency)
  };
};

// src/chat/blocks/format.ts
function formatValue(value, { format = "text", currency, locale } = {}) {
  if (value === null || value === void 0 || value === "") return "\u2014";
  try {
    if (format === "number" && typeof value === "number") return value.toLocaleString(locale);
    if (format === "currency") {
      const n = typeof value === "number" ? value : Number(value);
      if (Number.isFinite(n)) {
        return currency ? new Intl.NumberFormat(locale, { style: "currency", currency }).format(n) : n.toLocaleString(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      }
    }
    if (format === "percent") {
      const n = typeof value === "number" ? value : Number(value);
      if (Number.isFinite(n)) return new Intl.NumberFormat(locale, { style: "percent", maximumFractionDigits: 1 }).format(n);
    }
    if (format === "date") {
      const d = new Date(value);
      if (!Number.isNaN(d.getTime())) return d.toLocaleDateString(locale, { year: "numeric", month: "short", day: "numeric" });
    }
  } catch {
  }
  if (typeof value === "object") {
    try {
      return JSON.stringify(value);
    } catch {
      return String(value);
    }
  }
  return String(value);
}
function formatJsonish(value) {
  if (typeof value === "string") return JSON.stringify(value);
  if (value === void 0) return "\u2014";
  try {
    const s = JSON.stringify(value);
    return s.length > 160 ? `${s.slice(0, 157)}\u2026` : s;
  } catch {
    return String(value);
  }
}
var MAX_TRACE_CHARS = 2e4;
function expandJsonStrings(value) {
  if (typeof value === "string") {
    const s = value.trim();
    if (!s.startsWith("{") && !s.startsWith("[")) return value;
    try {
      return expandJsonStrings(JSON.parse(s));
    } catch {
      return value;
    }
  }
  if (Array.isArray(value)) return value.map(expandJsonStrings);
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, expandJsonStrings(v)]));
  }
  return value;
}
function formatTrace(value) {
  let s;
  try {
    s = JSON.stringify(expandJsonStrings(value), null, 2) ?? String(value);
  } catch {
    s = String(value);
  }
  return s.length > MAX_TRACE_CHARS ? `${s.slice(0, MAX_TRACE_CHARS)}
\u2026` : s;
}
function humanizeKey(key) {
  return key.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
}

// src/tokens/colors.ts
var colors = {
  grey: {
    25: "#fefefd",
    50: "#fdfdfc",
    75: "#fafaf9",
    100: "#f5f5f3",
    125: "#f7f7f6",
    150: "#eeeeec",
    200: "#e5e4e1",
    300: "#cccac6",
    400: "#bfbcb7",
    500: "#aeaba4",
    600: "#a3a19b",
    625: "#848280",
    650: "#6d6b68",
    700: "#43403c",
    800: "#31302e",
    900: "#242421",
    950: "#1c1c1a",
    1e3: "#171716",
    1050: "#121211",
    1075: "#0f0f0d",
    1100: "#0d0d0c",
    1200: "#030303"
  },
  primary: {
    25: "#f9f9fc",
    50: "#f3f4fb",
    75: "#e9ebfa",
    100: "#d5d8f7",
    200: "#aeb3f3",
    300: "#868fee",
    400: "#5f6aea",
    500: "#4949dc",
    600: "#343eb3",
    700: "#262f8e",
    800: "#1e2363",
    900: "#151837",
    1e3: "#111322",
    1100: "#0f1017"
  },
  blue: {
    25: "#f9fafc",
    50: "#f2f5fb",
    75: "#e7ecfa",
    100: "#d1dcf9",
    200: "#a4baf6",
    300: "#7899f2",
    400: "#4c77ef",
    500: "#1f56ec",
    600: "#1c47bf",
    700: "#183992",
    800: "#142a66",
    900: "#111c39",
    1e3: "#0f1422",
    1100: "#0e1117"
  },
  red: {
    25: "#fcf8f9",
    50: "#faf0f4",
    75: "#f7e4ec",
    100: "#f1cadd",
    200: "#e598be",
    300: "#d8659e",
    400: "#cc337f",
    500: "#c00060",
    600: "#9c034f",
    700: "#78053e",
    800: "#55082e",
    900: "#430925",
    1e3: "#310a1d",
    1100: "#1f0c14"
  },
  yellow: {
    25: "#fdfcf8",
    50: "#fdfbf2",
    75: "#fdf9e8",
    100: "#fdf4d4",
    200: "#fdecac",
    300: "#fee384",
    400: "#fedb5c",
    500: "#fed234",
    600: "#ceab2c",
    700: "#9e8324",
    800: "#6d5c1c",
    900: "#3d3414",
    1e3: "#252110",
    1100: "#19170e"
  },
  orange: {
    25: "#fdfbf8",
    50: "#fdf8f2",
    75: "#fdf3e8",
    100: "#fde9d4",
    200: "#fdd5ac",
    300: "#fec184",
    400: "#fead5c",
    500: "#fe9934",
    600: "#ce7d2c",
    700: "#9e6124",
    800: "#6d451c",
    900: "#3d2914",
    1e3: "#251b10",
    1100: "#19140e"
  },
  purple: {
    25: "#fbfafc",
    50: "#f7f5fc",
    75: "#f1edfc",
    100: "#e4ddfd",
    200: "#cbbdfd",
    300: "#b39efe",
    400: "#9a7efe",
    500: "#815eff",
    600: "#6a4ece",
    700: "#533e9e",
    800: "#3b2d6d",
    900: "#241d3d",
    1e3: "#191524",
    1100: "#131118"
  },
  green: {
    25: "#f8faf8",
    50: "#ebf4f0",
    75: "#cbe1d7",
    100: "#b1d2c4",
    200: "#98c4b2",
    300: "#66a88d",
    400: "#338b68",
    500: "#016f43",
    600: "#035b38",
    700: "#073e28",
    800: "#092a1d",
    900: "#0b2117",
    1e3: "#0c1712",
    1100: "#0c120f"
  }
};

// src/tokens/surface.ts
var surface = {
  layers: {
    page: { light: colors.grey[50], dark: colors.grey[1075] },
    card1: { light: colors.grey[75], dark: colors.grey[1e3] },
    card2: { light: colors.grey[100], dark: colors.grey[950] },
    card3: { light: colors.grey[150], dark: colors.grey[900] },
    card4OnColor: { light: colors.grey[1e3], dark: colors.grey[200] },
    card5OnColor: { light: colors.grey[900], dark: colors.grey[300] },
    card6OnColor: { light: colors.grey[800], dark: colors.grey[400] }
  },
  default: {
    default: { light: colors.grey[100], dark: colors.grey[1e3] },
    defaultHover: { light: colors.grey[200], dark: colors.grey[950] },
    defaultPressed: { light: colors.grey[300], dark: colors.grey[900] }
  },
  soft: {
    default: { light: colors.primary[25], dark: colors.primary[1e3] },
    defaultHover: { light: colors.primary[50], dark: colors.primary[1e3] },
    defaultPressed: { light: colors.primary[75], dark: colors.primary[1e3] }
  },
  primary: {
    default: { light: colors.primary[500], dark: colors.primary[600] },
    defaultHover: { light: colors.primary[400], dark: colors.primary[700] },
    defaultPressed: { light: colors.primary[200], dark: colors.primary[800] },
    subtle: { light: colors.primary[50], dark: colors.primary[800] },
    subtleHover: { light: colors.primary[75], dark: colors.primary[700] },
    subtlePressed: { light: colors.primary[100], dark: colors.primary[600] }
  },
  information: {
    default: { light: colors.blue[75], dark: colors.blue[800] },
    defaultHover: { light: colors.blue[100], dark: colors.blue[700] },
    defaultPressed: { light: colors.blue[200], dark: colors.blue[600] },
    subtle: { light: colors.blue[100], dark: colors.blue[1e3] },
    subtleHover: { light: colors.blue[200], dark: colors.blue[900] },
    subtlePressed: { light: colors.blue[300], dark: colors.blue[800] }
  },
  success: {
    default: { light: colors.green[75], dark: colors.green[900] },
    defaultHover: { light: colors.green[100], dark: colors.green[800] },
    defaultPressed: { light: colors.green[200], dark: colors.green[700] },
    subtle: { light: colors.green[25], dark: colors.green[1e3] },
    subtleHover: { light: colors.green[50], dark: colors.green[900] },
    subtlePressed: { light: colors.green[75], dark: colors.green[800] }
  },
  error: {
    default: { light: colors.red[75], dark: colors.red[900] },
    defaultHover: { light: colors.red[100], dark: colors.red[800] },
    defaultPressed: { light: colors.red[200], dark: colors.red[700] },
    subtle: { light: colors.red[25], dark: colors.red[1100] },
    subtleHover: { light: colors.red[50], dark: colors.red[1e3] },
    subtlePressed: { light: colors.red[75], dark: colors.red[900] }
  },
  warning: {
    default: { light: colors.yellow[200], dark: colors.yellow[900] },
    defaultHover: { light: colors.yellow[300], dark: colors.yellow[800] },
    defaultPressed: { light: colors.yellow[400], dark: colors.yellow[700] },
    subtle: { light: colors.yellow[75], dark: colors.yellow[1100] },
    subtleHover: { light: colors.yellow[100], dark: colors.yellow[1e3] },
    subtlePressed: { light: colors.yellow[200], dark: colors.yellow[900] }
  },
  orange: {
    default: { light: colors.orange[100], dark: colors.orange[900] },
    defaultHover: { light: colors.orange[200], dark: colors.orange[800] },
    defaultPressed: { light: colors.orange[300], dark: colors.orange[700] },
    subtle: { light: colors.orange[50], dark: colors.orange[1100] },
    subtleHover: { light: colors.orange[75], dark: colors.orange[1e3] },
    subtlePressed: { light: colors.orange[100], dark: colors.orange[900] }
  },
  purple: {
    default: { light: colors.purple[75], dark: colors.purple[900] },
    defaultHover: { light: colors.purple[100], dark: colors.purple[800] },
    defaultPressed: { light: colors.purple[200], dark: colors.purple[700] },
    subtle: { light: colors.primary[50], dark: colors.purple[1100] },
    subtleHover: { light: colors.purple[75], dark: colors.purple[1e3] },
    subtlePressed: { light: colors.purple[100], dark: colors.purple[900] }
  },
  disabled: {
    default: { light: colors.grey[200], dark: colors.grey[900] }
  }
};

// src/tokens/border.ts
var border = {
  layers: {
    page: { light: colors.grey[75], dark: colors.grey[1100] },
    card1: { light: colors.grey[150], dark: colors.grey[950] },
    card2: { light: colors.grey[200], dark: colors.grey[900] },
    card3: { light: colors.grey[200], dark: colors.grey[800] },
    card4OnColor: { light: colors.grey[800], dark: colors.grey[300] },
    card5OnColor: { light: colors.grey[700], dark: colors.grey[400] },
    card6OnColor: { light: colors.grey[600], dark: colors.grey[500] }
  },
  default: {
    default: { light: colors.grey[300], dark: colors.grey[700] },
    defaultHover: { light: colors.grey[400], dark: colors.grey[600] },
    defaultPressed: { light: colors.grey[500], dark: colors.grey[500] }
  },
  soft: {
    default: { light: colors.primary[50], dark: colors.grey[900] },
    defaultHover: { light: colors.primary[100], dark: colors.grey[900] },
    focus: { light: colors.primary[300], dark: colors.grey[900] }
  },
  primary: {
    default: { light: colors.primary[100], dark: colors.primary[800] },
    defaultHover: { light: colors.primary[200], dark: colors.primary[700] },
    focus: { light: colors.primary[300], dark: colors.primary[600] }
  },
  information: {
    default: { light: colors.blue[100], dark: colors.blue[700] },
    defaultHover: { light: colors.blue[200], dark: colors.blue[600] },
    focus: { light: colors.blue[300], dark: colors.blue[700] }
  },
  success: {
    default: { light: colors.green[100], dark: colors.green[700] },
    defaultHover: { light: colors.green[200], dark: colors.green[600] },
    focus: { light: colors.green[300], dark: colors.green[700] }
  },
  error: {
    default: { light: colors.red[100], dark: colors.red[800] },
    defaultHover: { light: colors.red[200], dark: colors.red[700] },
    focus: { light: colors.red[300], dark: colors.red[800] }
  },
  warning: {
    default: { light: colors.yellow[400], dark: colors.yellow[900] },
    defaultHover: { light: colors.yellow[500], dark: colors.yellow[800] },
    focus: { light: colors.yellow[600], dark: colors.yellow[800] }
  },
  disabled: {
    default: { light: colors.grey[300], dark: colors.grey[900] }
  }
};

// src/tokens/text.ts
var text = {
  default: {
    heading: { light: colors.grey[1200], dark: colors.grey[25] },
    b1: { light: colors.grey[800], dark: colors.grey[300] },
    b2: { light: colors.grey[650], dark: colors.grey[600] },
    b3: { light: colors.grey[625], dark: colors.grey[650] },
    subtle: { light: colors.grey[600], dark: colors.grey[600] },
    "heading on-color": { light: colors.grey[25], dark: colors.grey[1100] },
    "body on-color": { light: colors.grey[100], dark: colors.grey[900] },
    "caption on-color": { light: colors.grey[300], dark: colors.grey[700] },
    "placeholder on-color": { light: colors.grey[500], dark: colors.grey[600] }
  },
  primary: {
    1: { light: colors.primary[700], dark: colors.primary[200] },
    2: { light: colors.primary[600], dark: colors.primary[300] },
    3: { light: colors.primary[500], dark: colors.primary[400] },
    4: { light: colors.primary[400], dark: colors.primary[500] }
  },
  information: {
    1: { light: colors.blue[700], dark: colors.blue[200] },
    2: { light: colors.blue[600], dark: colors.blue[300] },
    3: { light: colors.blue[500], dark: colors.blue[400] },
    4: { light: colors.blue[400], dark: colors.blue[500] }
  },
  success: {
    1: { light: colors.green[700], dark: colors.green[100] },
    2: { light: colors.green[600], dark: colors.green[200] },
    3: { light: colors.green[500], dark: colors.green[300] },
    4: { light: colors.green[400], dark: colors.green[400] }
  },
  error: {
    1: { light: colors.red[700], dark: colors.red[100] },
    2: { light: colors.red[600], dark: colors.red[200] },
    3: { light: colors.red[500], dark: colors.red[300] },
    4: { light: colors.red[400], dark: colors.red[400] }
  },
  warning: {
    0: { light: colors.yellow[800], dark: colors.yellow[300] },
    2: { light: colors.yellow[700], dark: colors.yellow[400] },
    3: { light: colors.yellow[600], dark: colors.yellow[500] },
    4: { light: colors.yellow[500], dark: colors.yellow[600] }
  },
  orange: {
    0: { light: colors.orange[800], dark: colors.orange[100] },
    2: { light: colors.orange[700], dark: colors.orange[200] },
    3: { light: colors.orange[600], dark: colors.orange[300] },
    4: { light: colors.orange[500], dark: colors.orange[400] }
  },
  purple: {
    1: { light: colors.purple[700], dark: colors.purple[200] },
    2: { light: colors.purple[600], dark: colors.purple[300] },
    3: { light: colors.purple[500], dark: colors.purple[400] },
    4: { light: colors.purple[400], dark: colors.purple[500] }
  },
  disabled: {
    default: { light: colors.grey[500], dark: colors.grey[700] },
    "on-color": { light: colors.grey[500], dark: colors.grey[800] }
  }
};

// src/tokens/icon.ts
var icon = {
  default: {
    heading: { light: colors.grey[1200], dark: colors.grey[25] },
    b1: { light: colors.grey[800], dark: colors.grey[300] },
    b2: { light: colors.grey[650], dark: colors.grey[600] },
    b3: { light: colors.grey[625], dark: colors.grey[650] },
    subtle: { light: colors.grey[500], dark: colors.grey[700] },
    "heading on-color": { light: colors.grey[25], dark: colors.grey[1100] },
    "body on-color": { light: colors.grey[100], dark: colors.grey[900] },
    "caption on-color": { light: colors.grey[300], dark: colors.grey[700] },
    "placeholder on-color": { light: colors.grey[500], dark: colors.grey[600] }
  },
  primary: {
    1: { light: colors.primary[700], dark: colors.primary[200] },
    2: { light: colors.primary[600], dark: colors.primary[300] },
    3: { light: colors.primary[500], dark: colors.primary[400] },
    4: { light: colors.primary[400], dark: colors.primary[500] }
  },
  information: {
    1: { light: colors.blue[700], dark: colors.blue[200] },
    2: { light: colors.blue[600], dark: colors.blue[300] },
    3: { light: colors.blue[500], dark: colors.blue[400] },
    4: { light: colors.blue[400], dark: colors.blue[500] }
  },
  success: {
    1: { light: colors.green[700], dark: colors.green[100] },
    2: { light: colors.green[600], dark: colors.green[200] },
    3: { light: colors.green[500], dark: colors.green[300] },
    4: { light: colors.green[400], dark: colors.green[400] }
  },
  error: {
    1: { light: colors.red[700], dark: colors.red[100] },
    2: { light: colors.red[600], dark: colors.red[200] },
    3: { light: colors.red[500], dark: colors.red[300] },
    4: { light: colors.red[400], dark: colors.red[400] }
  },
  warning: {
    1: { light: colors.yellow[800], dark: colors.yellow[300] },
    2: { light: colors.yellow[700], dark: colors.yellow[400] },
    3: { light: colors.yellow[600], dark: colors.yellow[500] },
    4: { light: colors.yellow[500], dark: colors.yellow[500] }
  },
  orange: {
    0: { light: colors.orange[800], dark: colors.orange[100] },
    2: { light: colors.orange[700], dark: colors.orange[200] },
    3: { light: colors.orange[600], dark: colors.orange[300] },
    4: { light: colors.orange[500], dark: colors.orange[400] }
  },
  purple: {
    1: { light: colors.purple[700], dark: colors.purple[200] },
    2: { light: colors.purple[600], dark: colors.purple[300] },
    3: { light: colors.purple[500], dark: colors.purple[400] },
    4: { light: colors.purple[400], dark: colors.purple[500] }
  },
  disabled: {
    default: { light: colors.grey[500], dark: colors.grey[700] },
    "on-color": { light: colors.grey[500], dark: colors.grey[600] }
  }
};

// src/tokens/spacing.ts
var spacing = {
  component: {
    none: 0,
    xxs: 4,
    xs: 8,
    sm: 12,
    md: 24,
    lg: 48,
    xl: 64,
    xxl: 96
  }
};

// src/tokens/typography.ts
var fontFamilies = {
  product: {
    sans: 'var(--font-dm-sans, "DM Sans"), system-ui, -apple-system, sans-serif',
    serif: 'var(--font-instrument-serif, "Instrument Serif"), Georgia, "Times New Roman", serif',
    /**
     * Self-hosted via `@fontsource` (see `src/theme/fonts.ts`), which is
     * new — this used to name Space Mono and fall through to whatever
     * monospace the machine had. Ships Regular and Medium only, so a
     * call site wanting emphasis has 500 and nothing above it.
     */
    mono: 'var(--font-dm-mono, "DM Mono"), ui-monospace, "SF Mono", Menlo, monospace',
    /**
     * Scope One, the display serif: type set large to greet rather than to
     * be read, like the chat's "Good morning" line at `h3` size. Ships
     * Regular only, so pair it with `weight="regular"` — the headings'
     * own Medium cut has no face here and the browser would fake one.
     */
    display: 'var(--font-scope-one, "Scope One"), Georgia, "Times New Roman", serif'
  },
  marketing: {
    sans: '"Clash Grotesk", var(--font-dm-sans, "DM Sans"), system-ui, sans-serif',
    serif: 'var(--font-instrument-serif, "Instrument Serif"), Georgia, "Times New Roman", serif'
  }
};
var fontWeights = {
  regular: 400,
  medium: 500,
  semibold: 600
};
var typography = {
  display: {
    d1: { size: 120, leading: 128, letterSpacing: -0.01 }
  },
  headings: {
    h1: { size: 80, leading: 80, letterSpacing: 0 },
    h2: { size: 56, leading: 64, letterSpacing: 0 },
    h3: { size: 36, leading: 48, letterSpacing: 0 },
    h4: { size: 24, leading: 32, letterSpacing: -0.01 },
    h5: { size: 20, leading: 28, letterSpacing: -0.01 },
    h6: { size: 16, leading: 24, letterSpacing: -0.01 }
  },
  body: {
    /**
     * One rung above `b1`, for text a person reads or writes at length in
     * a conversation: the chat's composer, its suggested prompts and the
     * user's own message. Comes from the Revamp UI chat frames, which set
     * this text at 14/22 with -1% tracking, the same tracking as `b1`.
     */
    b0: { size: 14, leading: 22, letterSpacing: -0.01 },
    b1: { size: 13, leading: 20, letterSpacing: -0.01 },
    b2: { size: 12, leading: 16, letterSpacing: 0 },
    caption: { size: 10, leading: 12, letterSpacing: 2e-3 }
  }
};

// src/tokens/elevation.ts
var elevation = {
  small: "0px 1px 2px 0px rgba(22, 22, 20, 0.08), 0px 2px 4px 0px rgba(22, 22, 20, 0.04)",
  medium: "0px 2px 4px 0px rgba(22, 22, 20, 0.08), 0px 4px 8px 0px rgba(22, 22, 20, 0.04)",
  large: "0px 2px 4px 0px rgba(22, 22, 20, 0.16), 0px 8px 4px 0px rgba(22, 22, 20, 0.04)"
};

// src/tokens/radius.ts
var radius = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999
};

// src/chat/ui/kit/tokens.ts
var isModeToken = (v) => typeof v === "object" && v !== null && "light" in v && "dark" in v;
function mode(theme, styles) {
  const light = {};
  const dark = {};
  for (const [key, value] of Object.entries(styles)) {
    if (value === void 0) continue;
    if (isModeToken(value)) {
      light[key] = value.light;
      dark[key] = value.dark;
    } else {
      light[key] = value;
    }
  }
  return Object.keys(dark).length ? { ...light, ...theme.applyStyles("dark", dark) } : light;
}
var monoFont = fontFamilies.product.mono;
var BLOCK_ICON_PX = 18;
var visuallyHidden = {
  position: "absolute",
  width: 1,
  height: 1,
  p: 0,
  m: -1,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0
};
var { xs, sm, lg } = spacing.component;
var composerGlow = {
  rest: {
    light: `0 ${xs}px ${sm}px ${surface.primary.subtle.light}`,
    dark: `0 ${xs}px ${sm}px ${surface.primary.subtle.dark}`
  },
  active: {
    light: `0 ${xs}px ${lg}px ${surface.primary.subtlePressed.light}`,
    dark: `0 ${xs}px ${lg}px ${surface.primary.subtle.dark}`
  }
};
var StyledTypography = styles.styled(material.Typography, {
  // The public prop is `weight` rather than an internal `neofloWeight`
  // like `Tag` and `Alert` carry, because there is no wrapper component
  // here to rename it in: keeping the polymorphic root means `styled()`
  // plus a cast, so whatever the style function reads is also what the
  // consumer writes. MUI's `Typography` has no `weight` of its own, so
  // nothing collides.
  //
  // It still has to be filtered. It drives a style and is not an HTML
  // attribute, so forwarding it would put `weight="medium"` on the
  // rendered element.
  shouldForwardProp: (prop) => prop !== "weight"
})(
  ({ weight }) => weight === void 0 ? {} : { fontWeight: fontWeights[weight] }
);
StyledTypography.displayName = "Typography";
var Typography = StyledTypography;

// src/tokens/paths.ts
function pathSegment(key) {
  if (/^\d+$/.test(key)) return `[${key}]`;
  if (/^[A-Za-z_$][\w$]*$/.test(key)) return `.${key}`;
  return `['${key}']`;
}
function isModeToken2(node) {
  const record = node;
  return !!record && typeof record === "object" && typeof record.light === "string" && typeof record.dark === "string";
}
function walk(node, path, category, out) {
  if (isModeToken2(node)) {
    out.push({ path, category, token: node });
    return;
  }
  if (!node || typeof node !== "object") return;
  for (const [key, child] of Object.entries(node)) {
    walk(child, path + pathSegment(key), category, out);
  }
}
function namedColorTokens() {
  const out = [];
  walk(surface, "surface", "surface", out);
  walk(border, "border", "border", out);
  walk(text, "text", "text", out);
  walk(icon, "icon", "icon", out);
  return out;
}

// src/release/version.ts
var ATOMS_VERSION = "4.10.0";

// src/components/_shared/devMarks.ts
function modePair(lightFrom, darkFrom, lightHalf = "light", darkHalf = "dark") {
  const pair = { light: lightFrom[lightHalf], dark: darkFrom[darkHalf] };
  return process.env.NODE_ENV === "development" ? rememberPair(pair, lightFrom, darkFrom, lightHalf, darkHalf) : pair;
}
function tokenMarks(styles) {
  return process.env.NODE_ENV === "development" ? devTokenMarks(styles) : {};
}
function focusRingMark(ring) {
  return process.env.NODE_ENV === "development" ? devFocusRingMark(ring) : {};
}
var names = null;
var composed = null;
function nameOf(token) {
  if (!names) {
    names = /* @__PURE__ */ new WeakMap();
    for (const entry of namedColorTokens()) names.set(entry.token, entry.path);
  }
  return names.get(token) ?? composed?.get(token);
}
function rememberPair(pair, lightFrom, darkFrom, lightHalf, darkHalf) {
  const light = nameOf(lightFrom);
  const dark = nameOf(darkFrom);
  if (light && dark) {
    composed ??= /* @__PURE__ */ new WeakMap();
    composed.set(
      pair,
      `${light}${lightHalf === "light" ? "" : "@dark"}|${dark}${darkHalf === "dark" ? "" : "@light"}`
    );
  }
  return pair;
}
var kebab = (property) => property.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
var declaredName = (token) => `"${nameOf(token) ?? "raw"}"`;
function devTokenMarks(styles) {
  const marks = { "--atoms-v": `"${ATOMS_VERSION}"` };
  for (const [property, token] of Object.entries(styles)) {
    if (property.startsWith("--")) continue;
    marks[`--atoms-${kebab(property)}`] = declaredName(token);
  }
  return marks;
}
function devFocusRingMark(ring) {
  return { "--atoms-v": `"${ATOMS_VERSION}"`, "--atoms-focus-ring": declaredName(ring) };
}

// src/components/_shared/actionStyles.ts
var FOCUS_RING_WIDTH_PX = 3;
var OUTLINE_BORDER_WIDTH_PX = 1;
function bothControls(spec) {
  return { button: spec, iconButton: spec };
}
var roleTokens = {
  primary: {
    containedBg: surface.primary.default,
    containedBgHover: surface.primary.defaultHover,
    containedBgPressed: surface.primary.defaultPressed,
    containedText: text.default["heading on-color"],
    accentText: text.primary[2],
    focusRing: border.primary.focus,
    // The role where the two sets disagree most. Button's soft fills
    // sit one rung lighter than IconButton's, and its `outline` rests
    // on the darker `body` label before lightening to `caption` on
    // interaction (nodes 983:17174 resting, 983:17166 hovered).
    //
    // The September redraw then darkened Button's `outline` border one
    // rung, from `border/primary/1` to `border/primary/2` — a 1px
    // #d5d8f7 hairline was close enough to the page to read as no
    // border at all. `IconButton` still draws the lighter one.
    soft: {
      button: {
        hover: surface.primary.subtle,
        pressed: surface.primary.subtleHover,
        outlineText: text.primary[1],
        outlineBorder: border.primary.defaultHover,
        outlineBorderPressed: border.primary.defaultHover
      },
      iconButton: {
        hover: surface.primary.subtleHover,
        pressed: surface.primary.subtlePressed,
        outlineText: text.primary[2],
        // The one role IconButton already kept its own border on.
        outlineBorderPressed: border.primary.default,
        outlineBorder: border.primary.default
      }
    }
  },
  secondary: {
    containedBg: surface.default.default,
    containedBgHover: surface.default.defaultHover,
    containedBgPressed: surface.default.defaultPressed,
    containedText: text.default.b1,
    accentText: text.default.b1,
    focusRing: border.default.defaultPressed,
    // The neutral group has no separate `subtle` ladder, and its first
    // rung is already the *filled* resting fill — so the soft states
    // start one rung further in to stay distinguishable from it.
    //
    // Dark mode has to start one rung further still. `defaultHover` is
    // `grey/950`, which sits directly against the `grey/1000` that both
    // `Card` and `Dialog` use as their surface: a hovered `secondary`
    // `text` button measured `rgb(28,28,26)` on `rgb(23,23,22)` there,
    // a shade you cannot see. So hover drops onto the pressed rung in
    // dark mode only — light is untouched. The two states then coincide
    // in dark, which is the same price #44 paid on the dialog's close
    // button and for the same reason: below `grey/900` the neutral scale
    // jumps to `grey/800`. Two components now short a rung.
    soft: bothControls({
      hover: modePair(surface.default.defaultHover, surface.default.defaultPressed),
      pressed: surface.default.defaultPressed,
      outlineText: text.default.b1,
      outlineBorder: border.default.default,
      // Already the neutral border, so the pressed swap was a no-op here
      // and the two controls never differed.
      outlineBorderPressed: border.default.default
    })
  },
  success: {
    containedBg: surface.success.default,
    containedBgHover: surface.success.defaultHover,
    containedBgPressed: surface.success.defaultPressed,
    containedText: text.success[2],
    accentText: text.success[2],
    focusRing: border.success.focus,
    soft: {
      button: {
        hover: surface.success.subtleHover,
        pressed: surface.success.subtlePressed,
        outlineText: text.success[2],
        outlineBorder: border.success.default,
        outlineBorderPressed: border.success.default
      },
      iconButton: {
        hover: surface.success.subtleHover,
        pressed: surface.success.subtlePressed,
        outlineText: text.success[2],
        outlineBorder: border.success.default,
        outlineBorderPressed: border.default.default
      }
    }
  },
  error: {
    containedBg: surface.error.default,
    containedBgHover: surface.error.defaultHover,
    containedBgPressed: surface.error.defaultPressed,
    containedText: text.error[2],
    accentText: text.error[2],
    focusRing: border.error.focus,
    soft: {
      button: {
        hover: surface.error.subtleHover,
        pressed: surface.error.subtlePressed,
        outlineText: text.error[2],
        outlineBorder: border.error.default,
        outlineBorderPressed: border.error.default
      },
      iconButton: {
        hover: surface.error.subtleHover,
        pressed: surface.error.subtlePressed,
        outlineText: text.error[2],
        outlineBorder: border.error.default,
        outlineBorderPressed: border.default.default
      }
    }
  },
  warning: {
    containedBg: surface.warning.default,
    containedBgHover: surface.warning.defaultHover,
    containedBgPressed: surface.warning.defaultPressed,
    containedText: text.warning[2],
    accentText: text.warning[2],
    focusRing: border.warning.focus,
    // The second role the September redraw moved, and it moved further
    // than `primary` did: `border/warning/1` (`yellow/400`, a pale
    // butter) to `border/warning/3` (`yellow/600`). Yellow is the one
    // ramp whose light rungs carry almost no contrast against a white
    // page, so an outlined warning button had a border you could only
    // find by looking for it. `IconButton` still draws `yellow/400`.
    soft: {
      button: {
        hover: surface.warning.subtleHover,
        pressed: surface.warning.subtlePressed,
        outlineText: text.warning[2],
        outlineBorder: border.warning.focus,
        outlineBorderPressed: border.warning.focus
      },
      iconButton: {
        hover: surface.warning.subtleHover,
        pressed: surface.warning.subtlePressed,
        outlineText: text.warning[2],
        outlineBorder: border.warning.default,
        outlineBorderPressed: border.default.default
      }
    }
  }
};
function splitModes(styles) {
  const light = {};
  const dark = {};
  for (const [property, token] of Object.entries(styles)) {
    light[property] = token.light;
    dark[property] = token.dark;
  }
  return [light, dark];
}
function paired(theme, styles) {
  const [light, dark] = splitModes(styles);
  return { ...light, ...tokenMarks(styles), ...theme.applyStyles("dark", dark) };
}
function ringShadow(color, placement) {
  const offset = placement === "inset" ? "inset " : "";
  return `${offset}0 0 0 ${FOCUS_RING_WIDTH_PX}px ${color}`;
}
function focusRing(theme, token, placement = "outer") {
  return {
    boxShadow: ringShadow(token.light, placement),
    ...focusRingMark(token),
    ...theme.applyStyles("dark", {
      boxShadow: ringShadow(token.dark, placement)
    })
  };
}
function pairedFocusRing(theme, styles, ring, placement = "outer") {
  const [light, dark] = splitModes(styles);
  light.boxShadow = ringShadow(ring.light, placement);
  dark.boxShadow = ringShadow(ring.dark, placement);
  return {
    ...light,
    ...tokenMarks(styles),
    ...focusRingMark(ring),
    ...theme.applyStyles("dark", dark)
  };
}
function appearanceStyles(theme, variant, appearance, control, options = {}) {
  const role = roleTokens[variant];
  const soft = role.soft[control];
  const { ring = true } = options;
  const focused = (styles) => ring ? pairedFocusRing(theme, styles, role.focusRing) : paired(theme, styles);
  if (appearance === "contained") {
    return {
      ...paired(theme, {
        backgroundColor: role.containedBg,
        color: role.containedText
      }),
      "&:hover": paired(theme, { backgroundColor: role.containedBgHover }),
      "&:active": paired(theme, { backgroundColor: role.containedBgPressed }),
      "&.Mui-focusVisible": focused({ backgroundColor: role.containedBgHover }),
      "&.Mui-disabled": paired(theme, {
        backgroundColor: surface.disabled.default,
        color: text.disabled.default
      })
    };
  }
  if (appearance === "outline") {
    return {
      backgroundColor: "transparent",
      borderWidth: OUTLINE_BORDER_WIDTH_PX,
      borderStyle: "solid",
      ...paired(theme, {
        color: soft.outlineText,
        borderColor: soft.outlineBorder
      }),
      "&:hover": paired(theme, {
        backgroundColor: soft.hover,
        color: role.accentText
      }),
      // On `iconButton` press is still the one state that moves the
      // border off the role — see `SoftSpec.outlineBorderPressed`.
      "&:active": paired(theme, {
        backgroundColor: soft.pressed,
        color: role.accentText,
        borderColor: soft.outlineBorderPressed
      }),
      "&.Mui-focusVisible": focused({
        backgroundColor: soft.hover,
        color: role.accentText
      }),
      "&.Mui-disabled": paired(theme, {
        color: text.disabled.default,
        borderColor: border.disabled.default
      })
    };
  }
  return {
    backgroundColor: "transparent",
    ...paired(theme, { color: role.accentText }),
    "&:hover": paired(theme, { backgroundColor: soft.hover }),
    "&:active": paired(theme, { backgroundColor: soft.pressed }),
    "&.Mui-focusVisible": focused({ backgroundColor: soft.hover }),
    "&.Mui-disabled": paired(theme, { color: text.disabled.default })
  };
}
var SPLIT_DIVIDER_WIDTH_PX = 1;
function splitDividerStyles(theme, variant, appearance, height) {
  const soft = roleTokens[variant].soft.button;
  let rest = soft.outlineBorder;
  let pressed = soft.outlineBorderPressed;
  if (appearance === "contained" && variant === "primary") {
    rest = border.primary.defaultHover;
    pressed = border.primary.default;
  } else if (appearance === "contained" && variant === "secondary") {
    rest = border.default.default;
    pressed = border.default.default;
  }
  return {
    "&::before": {
      content: '""',
      position: "absolute",
      insetInlineStart: 0,
      top: "50%",
      width: SPLIT_DIVIDER_WIDTH_PX,
      height,
      transform: "translateY(-50%)",
      ...paired(theme, { backgroundColor: rest })
    },
    "&:active::before": paired(theme, { backgroundColor: pressed }),
    "&.Mui-disabled::before": paired(theme, {
      backgroundColor: border.disabled.default
    })
  };
}
function splitRingStyles(theme, variant) {
  return {
    "&:has(.Mui-focusVisible)": focusRing(theme, roleTokens[variant].focusRing)
  };
}
function socialStyles(theme) {
  return {
    borderWidth: OUTLINE_BORDER_WIDTH_PX,
    borderStyle: "solid",
    ...paired(theme, {
      backgroundColor: surface.layers.card1,
      borderColor: border.default.default,
      color: text.default.b1
    }),
    "&:hover": paired(theme, {
      backgroundColor: surface.default.defaultHover
    }),
    "&:active": paired(theme, {
      backgroundColor: surface.default.defaultPressed
    }),
    "&.Mui-focusVisible": pairedFocusRing(
      theme,
      { backgroundColor: surface.default.defaultHover },
      border.default.defaultPressed
    ),
    "&.Mui-disabled": paired(theme, {
      backgroundColor: surface.layers.card1,
      borderColor: border.layers.card2,
      color: text.disabled.default
    })
  };
}

// src/components/Card/cardRegions.ts
var CARD_PADDING_PX = 16;
var CARD_RADIUS_PX = radius.lg;
var CARD_BORDER_WIDTH_PX = 1;
var cardRegionPadding = {
  padding: CARD_PADDING_PX,
  ".MuiCardHeader-root + &, .MuiCardContent-root + &, .MuiCardActions-root + &": {
    paddingTop: 0
  }
};

// src/components/Card/Card.tsx
var StyledCard = styles.styled(material.Card)(({ theme }) => ({
  ...paired(theme, {
    backgroundColor: surface.layers.card1,
    borderColor: border.layers.card1
  }),
  borderWidth: CARD_BORDER_WIDTH_PX,
  borderStyle: "solid",
  borderRadius: CARD_RADIUS_PX,
  boxShadow: "none",
  backgroundImage: "none"
}));
StyledCard.displayName = "Card";
var Card = StyledCard;
var titleType = typography.headings.h6;
var descriptionType = typography.body.b1;
var StyledCardHeader = styles.styled(material.CardHeader)(({ theme }) => ({
  ...cardRegionPadding,
  "& .MuiCardHeader-title": {
    fontSize: titleType.size,
    fontWeight: fontWeights.medium,
    lineHeight: `${titleType.leading}px`,
    letterSpacing: `${titleType.letterSpacing}em`,
    ...paired(theme, { color: text.default.heading })
  },
  "& .MuiCardHeader-subheader": {
    fontSize: descriptionType.size,
    fontWeight: fontWeights.regular,
    lineHeight: `${descriptionType.leading}px`,
    letterSpacing: `${descriptionType.letterSpacing}em`,
    ...paired(theme, { color: text.default.b2 })
  }
}));
StyledCardHeader.displayName = "CardHeader";
var CardHeader = StyledCardHeader;
var StyledCardContent = styles.styled(material.CardContent)({
  ...cardRegionPadding,
  "&:last-child": {
    paddingBottom: CARD_PADDING_PX
  }
});
StyledCardContent.displayName = "CardContent";
var CardContent = StyledCardContent;

Object.defineProperty(exports, "Box", {
  enumerable: true,
  get: function () { return material.Box; }
});
Object.defineProperty(exports, "Stack", {
  enumerable: true,
  get: function () { return material.Stack; }
});
exports.BLOCK_ICON_PX = BLOCK_ICON_PX;
exports.BLOCK_TYPES = BLOCK_TYPES;
exports.Card = Card;
exports.CardContent = CardContent;
exports.CardHeader = CardHeader;
exports.FOCUS_RING_WIDTH_PX = FOCUS_RING_WIDTH_PX;
exports.OUTLINE_BORDER_WIDTH_PX = OUTLINE_BORDER_WIDTH_PX;
exports.Typography = Typography;
exports.appearanceStyles = appearanceStyles;
exports.applyPlanDelta = applyPlanDelta;
exports.border = border;
exports.colors = colors;
exports.composerGlow = composerGlow;
exports.createBlockRegistry = createBlockRegistry;
exports.defineBlock = defineBlock;
exports.elevation = elevation;
exports.expandJsonStrings = expandJsonStrings;
exports.focusRing = focusRing;
exports.fontFamilies = fontFamilies;
exports.fontWeights = fontWeights;
exports.formatJsonish = formatJsonish;
exports.formatTrace = formatTrace;
exports.formatValue = formatValue;
exports.humanizeKey = humanizeKey;
exports.icon = icon;
exports.mode = mode;
exports.modePair = modePair;
exports.monoFont = monoFont;
exports.paired = paired;
exports.pairedFocusRing = pairedFocusRing;
exports.parseApproval = parseApproval;
exports.parseArtifact = parseArtifact;
exports.parseChart = parseChart;
exports.parseChoice = parseChoice;
exports.parseError = parseError;
exports.parseFallback = parseFallback;
exports.parseImage = parseImage;
exports.parsePlan = parsePlan;
exports.parseSources = parseSources;
exports.parseTable = parseTable;
exports.parseText = parseText;
exports.parseThinking = parseThinking;
exports.parseToolCall = parseToolCall;
exports.radius = radius;
exports.socialStyles = socialStyles;
exports.spacing = spacing;
exports.splitDividerStyles = splitDividerStyles;
exports.splitRingStyles = splitRingStyles;
exports.surface = surface;
exports.text = text;
exports.tokenMarks = tokenMarks;
exports.typography = typography;
exports.visuallyHidden = visuallyHidden;
//# sourceMappingURL=chunk-GRF63W66.js.map
//# sourceMappingURL=chunk-GRF63W66.js.map