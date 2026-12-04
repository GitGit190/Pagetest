import type { EChartsCoreOption } from "echarts/core";

const purple = "#6e39cb";
const muted = "#89868d";

export const salesByAge = {
  grid: { left: 94, right: 18, top: 10, bottom: 38 },
  tooltip: { trigger: "axis" },
  xAxis: {
    type: "category",
    boundaryGap: false,
    data: [
      "10",
      "20",
      "30",
      "40",
      "50",
      "60",
      "70",
      "80",
      "90",
      "100",
      "200",
      "300",
      "400",
      "500",
    ],
    axisLabel: { color: muted, interval: 0, hideOverlap: true },
    axisTick: { show: false },
    axisLine: { lineStyle: { color: "#ebeaf0" } },
  },
  yAxis: {
    type: "value",
    min: 0,
    max: 5,
    interval: 1,
    axisLabel: {
      color: muted,
      formatter: (value: number) =>
        [
          "10 to 15",
          "15 to 20",
          "20 to 25",
          "25 to 30",
          "30 to 35",
          "35 to 40",
        ][value],
    },
    splitLine: { lineStyle: { color: "#ebeaf0" } },
  },
  series: [
    {
      name: "Sales",
      type: "line",
      smooth: 0.48,
      symbol: "none",
      data: [
        null,
        0.05,
        1.58,
        1.55,
        4.47,
        2.75,
        4.93,
        2.3,
        2.64,
        1.19,
        1.2,
        2.78,
        0.59,
        0.08,
      ],
      lineStyle: { color: purple, width: 4 },
      itemStyle: { color: purple },
      areaStyle: {
        color: {
          type: "linear",
          x: 0,
          y: 0,
          x2: 0,
          y2: 1,
          colorStops: [
            { offset: 0, color: "rgba(110,57,203,.17)" },
            { offset: 1, color: "rgba(110,57,203,0)" },
          ],
        },
      },
    },
  ],
} satisfies EChartsCoreOption;
