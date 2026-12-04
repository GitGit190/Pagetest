import type { EChartsCoreOption } from "echarts/core";
import type { ChartLayout } from "../component/EChart";

export const chartPurple = "#6e39cb";
export const chartLight = "#cdb2ff";
const chartGrid = "#ebeaf0";
const muted = "#89868d";

export function seriesChart(
  labels: string[],
  values: number[][],
  kind: "line" | "bar",
  stacked = false,
) {
  return {
    grid: { left: 38, right: 12, top: 14, bottom: 32 },
    tooltip: { trigger: "axis" },
    xAxis: {
      type: "category",
      data: labels,
      axisTick: { show: false },
      axisLabel: { color: muted, hideOverlap: true },
      axisLine: { lineStyle: { color: chartGrid } },
    },
    yAxis: {
      type: "value",
      axisLabel: { color: muted },
      splitLine: { lineStyle: { color: chartGrid } },
    },
    color: [chartPurple, chartLight, "#f27681"],
    series: values.map((data, index) => ({
      name: "Series " + (index + 1),
      type: kind,
      data,
      smooth: kind === "line",
      showSymbol: false,
      barMaxWidth: 30,
      stack: stacked ? "total" : undefined,
      itemStyle: kind === "bar" ? { borderRadius: [4, 4, 0, 0] } : undefined,
      lineStyle: kind === "line" ? { width: 3 } : undefined,
    })),
  };
}

const men = 35;
const women = 45;
const genderCenter = [50, 69] as const;
const genderRadius = [67, 84] as const;
const genderStartAngle = 180;
const genderLabels = [
  {
    type: "text",
    left: "22%",
    bottom: 8,
    style: { text: `${men}%  Men`, fill: chartPurple },
  },
  {
    type: "text",
    right: "20%",
    bottom: 8,
    style: { text: `${women}%  Women`, fill: muted },
  },
];

const genderChartOptions = {
  color: [chartPurple, chartLight],
  tooltip: { trigger: "item" },
  series: [
    {
      type: "pie",
      radius: genderRadius.map((value) => `${value}%`),
      center: genderCenter.map((value) => `${value}%`),
      startAngle: genderStartAngle,
      label: { show: false },
      itemStyle: { borderRadius: 4 },
      data: [
        { name: "Men", value: men },
        { name: "Women", value: women },
        {
          name: "Spacer",
          value: men + women,
          tooltip: { show: false },
          itemStyle: { color: "transparent" },
          emphasis: { disabled: true },
        },
      ],
    },
  ],
} satisfies EChartsCoreOption;

export function genderChart({ bodyTextStyle }: ChartLayout) {
  return {
    ...genderChartOptions,
    graphic: genderLabels.map((label) => ({
      ...label,
      style: { ...label.style, ...bodyTextStyle },
    })),
  };
}

// Núm tròn ở điểm nối hai cung trong card Gender.
export function genderChartWithMarker(layout: ChartLayout): EChartsCoreOption {
  const { width, height, bodyTextStyle } = layout;
  const centerX = width / 2;
  const centerY = Math.max(0, height - 49);
  const outerRadius = Math.max(0, Math.min(width * 0.41, centerY - 10));
  const innerRadius = outerRadius - Math.min(18, outerRadius * 0.15);
  const radius = (innerRadius + outerRadius) / 2;
  const angle =
    (-genderStartAngle + (180 * men) / (men + women)) * (Math.PI / 180);
  const legendInset = Math.max(0, centerX - outerRadius);
  const legend = [
    { name: "Men", value: men, color: chartPurple, left: legendInset },
    { name: "Women", value: women, color: chartLight, right: legendInset },
  ];

  return {
    ...genderChartOptions,
    series: genderChartOptions.series.map((series) => ({
      ...series,
      radius: [innerRadius, outerRadius],
      center: [centerX, centerY],
    })),
    graphic: [
      ...legend.map(({ name, value, color, left, right }) => ({
        type: "group",
        left,
        right,
        bottom: 0,
        silent: true,
        children: [
          {
            type: "circle",
            shape: { cx: 10, cy: 12, r: 10 },
            style: { fill: color },
          },
          {
            type: "text",
            style: {
              ...bodyTextStyle,
              x: 30,
              text: `${value}%`,
              fill: "#38313e",
            },
          },
          {
            type: "text",
            style: {
              fontFamily: bodyTextStyle.fontFamily,
              fontSize: 10,
              x: 30,
              y: 16,
              text: name,
              fill: muted,
            },
          },
        ],
      })),
      {
        type: "circle",
        silent: true,
        z: 10,
        shape: {
          cx: centerX + radius * Math.cos(angle),
          cy: centerY + radius * Math.sin(angle),
          r: 12,
        },
        style: {
          fill: chartPurple,
          stroke: "#fff",
          lineWidth: 3,
          shadowColor: "rgba(0, 0, 0, 0.15)",
          shadowBlur: 5,
          shadowOffsetY: 2,
        },
      },
    ],
  };
}
