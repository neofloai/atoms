'use strict';

var chunkISI6BBSQ_js = require('../chunk-ISI6BBSQ.js');
var react = require('react');
var recharts = require('recharts');
var jsxRuntime = require('react/jsx-runtime');
var styles = require('@mui/material/styles');

function ChartLegend({ items, direction = "row" }) {
  if (!items.length) return null;
  return /* @__PURE__ */ jsxRuntime.jsx(chunkISI6BBSQ_js.Stack, { component: "ul", direction, sx: { listStyle: "none", m: 0, p: 0, flexWrap: "wrap", columnGap: 2, rowGap: 1 }, children: items.map((item, i) => /* @__PURE__ */ jsxRuntime.jsxs(chunkISI6BBSQ_js.Stack, { component: "li", direction: "row", spacing: 0.75, sx: { alignItems: "center" }, children: [
    /* @__PURE__ */ jsxRuntime.jsx(chunkISI6BBSQ_js.Box, { "aria-hidden": true, sx: { width: 8, height: 8, borderRadius: 0.25, backgroundColor: item.color, flexShrink: 0 } }),
    /* @__PURE__ */ jsxRuntime.jsx(chunkISI6BBSQ_js.Typography, { variant: "body2", component: "span", sx: (t) => chunkISI6BBSQ_js.mode(t, { color: chunkISI6BBSQ_js.text.default.b2 }), children: item.label }),
    item.value !== void 0 ? /* @__PURE__ */ jsxRuntime.jsx(chunkISI6BBSQ_js.Typography, { variant: "body2", component: "span", sx: (t) => chunkISI6BBSQ_js.mode(t, { color: chunkISI6BBSQ_js.text.default.b1 }), children: item.value }) : null
  ] }, i)) });
}
function ChartCard({
  title,
  subtitle,
  legend,
  children,
  height = 180,
  "aria-label": ariaLabel
}) {
  return /* @__PURE__ */ jsxRuntime.jsxs(chunkISI6BBSQ_js.Card, { component: "figure", "aria-label": ariaLabel, sx: { m: 0, maxWidth: 560 }, children: [
    title || subtitle ? /* @__PURE__ */ jsxRuntime.jsx(chunkISI6BBSQ_js.CardHeader, { title, subheader: subtitle }) : null,
    /* @__PURE__ */ jsxRuntime.jsxs(chunkISI6BBSQ_js.CardContent, { children: [
      /* @__PURE__ */ jsxRuntime.jsx(chunkISI6BBSQ_js.Box, { sx: { width: "100%", height, position: "relative" }, children }),
      legend ? /* @__PURE__ */ jsxRuntime.jsx(chunkISI6BBSQ_js.Box, { sx: { mt: 2 }, children: legend }) : null
    ] })
  ] });
}
function ChartTooltipContent({
  active,
  label,
  payload,
  palette,
  format
}) {
  if (!active || !payload?.length) return null;
  return /* @__PURE__ */ jsxRuntime.jsxs(
    chunkISI6BBSQ_js.Box,
    {
      sx: { px: 1.5, py: 1.25, borderRadius: 1, minWidth: 140, backgroundColor: palette.tooltipBg, color: palette.tooltipText },
      children: [
        label !== void 0 && label !== "" ? /* @__PURE__ */ jsxRuntime.jsx(chunkISI6BBSQ_js.Typography, { variant: "body2", weight: "medium", component: "div", sx: { color: palette.tooltipText, mb: 0.5 }, children: label }) : null,
        payload.map((row, i) => /* @__PURE__ */ jsxRuntime.jsxs(chunkISI6BBSQ_js.Stack, { direction: "row", spacing: 0.75, sx: { alignItems: "center", py: 0.25 }, children: [
          /* @__PURE__ */ jsxRuntime.jsx(chunkISI6BBSQ_js.Box, { "aria-hidden": true, sx: { width: 8, height: 8, borderRadius: 0.25, backgroundColor: row.color, flexShrink: 0 } }),
          /* @__PURE__ */ jsxRuntime.jsx(chunkISI6BBSQ_js.Typography, { variant: "body2", component: "span", sx: { flex: 1, color: palette.tooltipMuted }, children: row.name }),
          /* @__PURE__ */ jsxRuntime.jsx(chunkISI6BBSQ_js.Typography, { variant: "body2", component: "span", sx: { color: palette.tooltipText, ml: 2 }, children: format(row.value) })
        ] }, i))
      ]
    }
  );
}
function useColorScheme() {
  return styles.useColorScheme();
}
var CHART_SERIES = {
  light: [chunkISI6BBSQ_js.colors.primary[500], chunkISI6BBSQ_js.colors.blue[200], chunkISI6BBSQ_js.colors.green[200], chunkISI6BBSQ_js.colors.orange[400], chunkISI6BBSQ_js.colors.purple[300], chunkISI6BBSQ_js.colors.grey[400]],
  dark: [chunkISI6BBSQ_js.colors.primary[400], chunkISI6BBSQ_js.colors.blue[300], chunkISI6BBSQ_js.colors.green[300], chunkISI6BBSQ_js.colors.orange[400], chunkISI6BBSQ_js.colors.purple[400], chunkISI6BBSQ_js.colors.grey[500]]
};
function useResolvedScheme() {
  const { mode: mode2, systemMode } = useColorScheme();
  const resolved = mode2 === "system" ? systemMode : mode2;
  return resolved === "dark" ? "dark" : "light";
}
function chartPalette(scheme) {
  return {
    series: CHART_SERIES[scheme],
    grid: chunkISI6BBSQ_js.border.layers.card1[scheme],
    axis: chunkISI6BBSQ_js.text.default.b3[scheme],
    track: chunkISI6BBSQ_js.surface.layers.card2[scheme],
    tooltipBg: chunkISI6BBSQ_js.surface.layers.card4OnColor[scheme],
    tooltipText: chunkISI6BBSQ_js.text.default["heading on-color"][scheme],
    tooltipMuted: chunkISI6BBSQ_js.text.default["caption on-color"][scheme]
  };
}
function useChartPalette() {
  const scheme = useResolvedScheme();
  return react.useMemo(() => chartPalette(scheme), [scheme]);
}
var TICK = chunkISI6BBSQ_js.typography.body.caption.size + 1;
function subscribeMotion(cb) {
  if (typeof window === "undefined" || !window.matchMedia) return () => void 0;
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener?.("change", cb);
  return () => mq.removeEventListener?.("change", cb);
}
var reducedMotion = () => typeof window !== "undefined" && Boolean(window.matchMedia?.("(prefers-reduced-motion: reduce)").matches);
function usePrefersReducedMotion() {
  return react.useSyncExternalStore(subscribeMotion, reducedMotion, () => false);
}
function ChartBlockImpl({ data }) {
  const palette = useChartPalette();
  const still = usePrefersReducedMotion();
  const color = (i, override) => override ?? palette.series[i % palette.series.length];
  const fmt = (v) => chunkISI6BBSQ_js.formatValue(v, { format: data.valueFormat ?? "number", currency: data.currency });
  const tooltip = (props) => /* @__PURE__ */ jsxRuntime.jsx(
    ChartTooltipContent,
    {
      active: props.active,
      label: props.label,
      payload: props.payload,
      palette,
      format: fmt
    }
  );
  const legendItems = data.series.map((s, i) => ({ label: s.label, color: color(i, s.color) }));
  const axis = { tickLine: false, axisLine: false, tick: { fill: palette.axis, fontSize: TICK } };
  const lastIndex = data.data.length - 1;
  const donutRows = react.useMemo(() => {
    if (data.kind !== "donut") return [];
    const key = data.series[0]?.key ?? "value";
    return data.data.map((d, i) => ({ name: String(d[data.xKey] ?? ""), value: Number(d[key]) || 0, color: color(i) }));
  }, [data, palette]);
  if (!data.data.length) return null;
  if (data.kind === "donut") {
    return /* @__PURE__ */ jsxRuntime.jsx(ChartCard, { title: data.title, subtitle: data.subtitle, height: 140, "aria-label": data.title, children: /* @__PURE__ */ jsxRuntime.jsxs(chunkISI6BBSQ_js.Stack, { direction: "row", spacing: 2.5, sx: { alignItems: "center", height: "100%" }, children: [
      /* @__PURE__ */ jsxRuntime.jsxs(chunkISI6BBSQ_js.Box, { sx: { position: "relative", width: 140, height: 140, flexShrink: 0 }, children: [
        /* @__PURE__ */ jsxRuntime.jsx(recharts.ResponsiveContainer, { children: /* @__PURE__ */ jsxRuntime.jsxs(recharts.PieChart, { children: [
          /* @__PURE__ */ jsxRuntime.jsx(
            recharts.Pie,
            {
              data: donutRows,
              dataKey: "value",
              nameKey: "name",
              innerRadius: "74%",
              outerRadius: "100%",
              startAngle: 90,
              endAngle: -270,
              stroke: "none",
              isAnimationActive: !still,
              animationDuration: 600,
              children: donutRows.map((r) => /* @__PURE__ */ jsxRuntime.jsx(recharts.Cell, { fill: r.color }, r.name))
            }
          ),
          /* @__PURE__ */ jsxRuntime.jsx(recharts.Tooltip, { content: tooltip })
        ] }) }),
        data.total ? /* @__PURE__ */ jsxRuntime.jsxs(
          chunkISI6BBSQ_js.Stack,
          {
            sx: { position: "absolute", inset: 0, alignItems: "center", justifyContent: "center", pointerEvents: "none" },
            children: [
              /* @__PURE__ */ jsxRuntime.jsx(chunkISI6BBSQ_js.Typography, { variant: "h5", component: "div", children: data.total.value }),
              data.total.label ? /* @__PURE__ */ jsxRuntime.jsx(chunkISI6BBSQ_js.Typography, { variant: "caption", component: "div", children: data.total.label }) : null
            ]
          }
        ) : null
      ] }),
      /* @__PURE__ */ jsxRuntime.jsx(
        ChartLegend,
        {
          direction: "column",
          items: donutRows.map((r) => ({ label: r.name, color: r.color, value: fmt(r.value) }))
        }
      )
    ] }) });
  }
  if (data.kind === "line" || data.kind === "area") {
    return /* @__PURE__ */ jsxRuntime.jsx(
      ChartCard,
      {
        title: data.title,
        subtitle: data.subtitle,
        "aria-label": data.title,
        legend: data.series.length > 1 ? /* @__PURE__ */ jsxRuntime.jsx(ChartLegend, { items: legendItems }) : void 0,
        children: /* @__PURE__ */ jsxRuntime.jsx(recharts.ResponsiveContainer, { children: /* @__PURE__ */ jsxRuntime.jsxs(recharts.AreaChart, { data: data.data, margin: { top: 8, right: 8, bottom: 0, left: 0 }, children: [
          /* @__PURE__ */ jsxRuntime.jsx(recharts.CartesianGrid, { vertical: false, stroke: palette.grid }),
          /* @__PURE__ */ jsxRuntime.jsx(recharts.XAxis, { dataKey: data.xKey, ...axis }),
          /* @__PURE__ */ jsxRuntime.jsx(recharts.YAxis, { ...axis, width: 36, tickFormatter: (v) => fmt(v) }),
          /* @__PURE__ */ jsxRuntime.jsx(recharts.Tooltip, { content: tooltip, cursor: { stroke: palette.grid } }),
          data.series.map((s, i) => /* @__PURE__ */ jsxRuntime.jsx(
            recharts.Area,
            {
              type: "linear",
              dataKey: s.key,
              name: s.label,
              stroke: color(i, s.color),
              strokeWidth: 2,
              fill: color(i, s.color),
              fillOpacity: data.kind === "area" || data.series.length === 1 ? 0.12 : 0,
              stackId: data.stacked ? "a" : void 0,
              isAnimationActive: !still,
              animationDuration: 600,
              activeDot: { r: 4 },
              dot: (p) => p.index === lastIndex && p.cx !== void 0 && p.cy !== void 0 ? /* @__PURE__ */ jsxRuntime.jsx("circle", { cx: p.cx, cy: p.cy, r: 4, fill: color(i, s.color) }, `end-${s.key}`) : /* @__PURE__ */ jsxRuntime.jsx("g", {}, `dot-${s.key}-${p.index}`)
            },
            s.key
          ))
        ] }) })
      }
    );
  }
  return /* @__PURE__ */ jsxRuntime.jsx(ChartCard, { title: data.title, subtitle: data.subtitle, "aria-label": data.title, legend: /* @__PURE__ */ jsxRuntime.jsx(ChartLegend, { items: legendItems }), children: /* @__PURE__ */ jsxRuntime.jsx(recharts.ResponsiveContainer, { children: /* @__PURE__ */ jsxRuntime.jsxs(recharts.BarChart, { data: data.data, margin: { top: 8, right: 8, bottom: 0, left: 0 }, barGap: 4, children: [
    /* @__PURE__ */ jsxRuntime.jsx(recharts.CartesianGrid, { vertical: false, stroke: palette.grid }),
    /* @__PURE__ */ jsxRuntime.jsx(recharts.XAxis, { dataKey: data.xKey, ...axis }),
    /* @__PURE__ */ jsxRuntime.jsx(recharts.YAxis, { ...axis, width: 36, tickFormatter: (v) => fmt(v) }),
    /* @__PURE__ */ jsxRuntime.jsx(recharts.Tooltip, { content: tooltip, cursor: { fill: palette.track } }),
    data.series.map((s, i) => /* @__PURE__ */ jsxRuntime.jsx(
      recharts.Bar,
      {
        dataKey: s.key,
        name: s.label,
        fill: color(i, s.color),
        radius: [2, 2, 0, 0],
        maxBarSize: 24,
        stackId: data.stacked ? "a" : void 0,
        isAnimationActive: !still,
        animationDuration: 600
      },
      s.key
    ))
  ] }) }) });
}
var ChartBlock = react.memo(ChartBlockImpl, (a, b) => a.data === b.data);
var chartBlock = chunkISI6BBSQ_js.defineBlock({
  name: "chart",
  type: chunkISI6BBSQ_js.BLOCK_TYPES.chart,
  parse: chunkISI6BBSQ_js.parseChart,
  render: ChartBlock,
  toText: (d) => [d.title, d.subtitle].filter(Boolean).join(" \u2014 ")
});

Object.defineProperty(exports, "parseChart", {
  enumerable: true,
  get: function () { return chunkISI6BBSQ_js.parseChart; }
});
exports.CHART_SERIES = CHART_SERIES;
exports.ChartBlock = ChartBlock;
exports.ChartCard = ChartCard;
exports.ChartLegend = ChartLegend;
exports.ChartTooltipContent = ChartTooltipContent;
exports.chartBlock = chartBlock;
exports.chartPalette = chartPalette;
exports.useChartPalette = useChartPalette;
exports.useResolvedScheme = useResolvedScheme;
//# sourceMappingURL=charts.js.map
//# sourceMappingURL=charts.js.map