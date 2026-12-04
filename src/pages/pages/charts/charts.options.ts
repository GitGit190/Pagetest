import type { EChartsCoreOption } from "echarts/core";
import type { ChartLayout } from "../../../component/EChart";
import {
  chartLight,
  chartPurple,
  genderChart,
  seriesChart,
} from "../../../mock-data/page-charts";
import { salesByAge } from "../../../mock-data/sales-by-age-chart";
import {
  salesOptions,
  type SalesPeriod,
} from "../../../mock-data/sales-funnel-chart";

const muted = "#89868d";
const divider = "#e2e2ed";

export const lineChart: EChartsCoreOption = {
  ...salesByAge,
  grid: { left: 57, right: 1, top: 12, bottom: 56 },
  xAxis: {
    ...salesByAge.xAxis,
    axisLabel: { color: muted, interval: 0, hideOverlap: true, fontSize: 10 },
    axisLine: { show: false },
  },
  yAxis: {
    ...salesByAge.yAxis,
    axisLabel: { ...salesByAge.yAxis.axisLabel, fontSize: 10, margin: 18 },
  },
  series: [
    {
      ...salesByAge.series[0],
      data: [
        null,
        0.02,
        1,
        0.83,
        2.58,
        1.62,
        2.85,
        1.37,
        1.62,
        0.75,
        0.68,
        1.62,
        0.18,
        null,
      ],
      lineStyle: { color: chartPurple, width: 3 },
    },
  ],
};

export function pieChart(layout: ChartLayout): EChartsCoreOption {
  const { width, height, bodyTextStyle } = layout;
  const source = genderChart(layout);
  const outer = Math.min(width * 0.375, height * 0.67);
  const inner = outer * 0.85;
  const centerX = width / 2;
  const centerY = height * 0.72;
  const middle = (outer + inner) / 2;
  const angle = -Math.PI + (Math.PI * 35) / 80;
  const dot = Math.min(15, width * 0.04);
  const legendY = height - 35;
  const legend = [
    { name: "Men", value: "35%", color: chartPurple, x: centerX - outer + dot },
    {
      name: "Women",
      value: "45%",
      color: chartLight,
      x: centerX + outer - Math.min(84, outer * 0.55),
    },
  ];

  return {
    ...source,
    series: [
      {
        ...source.series[0],
        center: [centerX, centerY],
        radius: [inner, outer],
        itemStyle: { borderRadius: 7 },
      },
    ],
    graphic: [
      {
        type: "circle",
        silent: true,
        z: 10,
        shape: {
          cx: centerX + middle * Math.cos(angle),
          cy: centerY + middle * Math.sin(angle),
          r: Math.min(21, outer * 0.14),
        },
        style: {
          fill: chartPurple,
          stroke: "#fff",
          lineWidth: 4,
          shadowBlur: 6,
          shadowOffsetY: 4,
          shadowColor: "#0002",
        },
      },
      ...legend.flatMap(({ name, value, color, x }) => [
        {
          type: "circle",
          silent: true,
          shape: { cx: x, cy: legendY + 4, r: dot },
          style: { fill: color },
        },
        {
          type: "text",
          silent: true,
          x: x + dot + 12,
          y: legendY - 16,
          style: {
            text: "{value|" + value + "}\n{label|" + name + "}",
            fontFamily: bodyTextStyle.fontFamily,
            rich: {
              value: { fontSize: 22, lineHeight: 25, fill: "#3a3541" },
              label: { fontSize: 15, lineHeight: 19, fill: muted },
            },
          },
        },
      ]),
    ],
  };
}

const bars = seriesChart(
  ["5Nov", "8Nov", "11Nov", "14Nov", "17Nov", "20Nov", "23Nov"],
  [
    [1150, 480, 790, 790, 1600, 850, 1040],
    [1380, 1700, 2250, 1830, 1470, 1430, 2250],
  ],
  "bar",
  true,
);

export const barChart: EChartsCoreOption = {
  ...bars,
  grid: { left: 25, right: 0, top: 0, bottom: 27 },
  xAxis: {
    ...bars.xAxis,
    axisLabel: {
      margin: 16,
      interval: 0,
      fontSize: 10,
      formatter: (date: string, index: number) => (index === 0 ? date : ""),
    },
  },
  yAxis: {
    ...bars.yAxis,
    min: 0,
    max: 3350,
    interval: 1000,
    axisLabel: {
      fontSize: 14,
      showMaxLabel: false,
      formatter: (value: number) => (value ? value / 1000 + "k" : "0"),
    },
    splitLine: {
      showMaxLine: false,
      lineStyle: { color: divider, type: "dashed" },
    },
  },
  series: bars.series.map((series, index) => ({
    ...series,
    name: index === 0 ? "Income" : "Additional income",
    barMaxWidth: 26,
    itemStyle: { borderRadius: index === 0 ? 0 : [7, 7, 0, 0] },
  })),
};

export function gradientChart(period: SalesPeriod): EChartsCoreOption {
  const options = salesOptions(period);
  const series = options.series[0];
  const data = [...series.data];
  [data[6], data[7]] = [data[7], data[6]];

  return {
    ...options,
    grid: { left: 40, right: 0, top: 8, bottom: 35 },
    xAxis: {
      ...options.xAxis,
      axisLabel: { ...options.xAxis.axisLabel, fontSize: 8 },
    },
    yAxis: {
      ...options.yAxis,
      axisLabel: { ...options.yAxis.axisLabel, fontSize: 8 },
    },
    series: [
      {
        ...series,
        data,
        lineStyle: { ...series.lineStyle, width: 1.4 },
        markPoint: {
          ...series.markPoint,
          data: [
            { coord: ["17", data[7]], value: data[7].toLocaleString("en-US") },
          ],
        },
        markLine: {
          ...series.markLine,
          data: [[{ coord: ["17", 40000] }, { coord: ["17", data[7]] }]],
        },
      },
    ],
  };
}
