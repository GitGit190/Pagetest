import type { EChartsCoreOption } from "echarts/core";

const purple = "#6e39cb";
const lightPurple = "#d7bfff";
const muted = "#89868d";

const pageViews = [210, 188, 222, 199, 146, 236, 180, 155, 206, 151];
const previousPageViews = [293, 222, 270, 244, 169, 290, 227, 192, 246, 174];
const activitySegmentGap = 6;

export const activeUsers: EChartsCoreOption = {
  grid: { left: 56, right: 20, top: 38, bottom: 27 },
  tooltip: { trigger: "axis" },
  xAxis: {
    type: "category",
    show: false,
    data: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"],
  },
  yAxis: {
    type: "value",
    min: 100,
    max: 300,
    interval: 100,
    axisLabel: { color: "#3e235b" },
    splitLine: {
      lineStyle: { color: "rgba(255,255,255,.5)", type: "dashed" },
    },
  },
  series: [
    {
      name: "Page views",
      type: "bar",
      stack: "activity",
      barWidth: 4,
      data: pageViews,
      itemStyle: { color: "#fff", borderRadius: 2 },
    },
    {
      type: "bar",
      stack: "activity",
      data: pageViews.map(() => activitySegmentGap),
      itemStyle: { color: "transparent" },
      silent: true,
      tooltip: { show: false },
    },
    {
      name: "Previous",
      type: "bar",
      stack: "activity",
      data: previousPageViews.map((value, index) =>
        Math.max(0, value - pageViews[index] - activitySegmentGap),
      ),
      itemStyle: { color: purple, borderRadius: 2 },
      tooltip: {
        valueFormatter: (_value: unknown, index: number) =>
          String(previousPageViews[index]),
      },
      markPoint: {
        silent: true,
        symbol: "circle",
        symbolSize: 7,
        symbolOffset: [0, -7],
        label: { show: false },
        itemStyle: { color: purple, borderColor: "#fff", borderWidth: 2 },
        data: [{ coord: ["1", previousPageViews[0]] }],
      },
    },
  ],
};

export const activitySparkline: EChartsCoreOption = {
  grid: { left: 0, right: 2, top: 4, bottom: 4 },
  xAxis: { type: "category", show: false, boundaryGap: false },
  yAxis: { type: "value", show: false },
  series: [
    {
      type: "line",
      data: [12, 35, 36, 16, 17, 12, 10, 19],
      smooth: true,
      symbol: "none",
      lineStyle: { color: purple, width: 2 },
      areaStyle: { color: "rgba(110,57,203,.08)" },
    },
  ],
};

export const impressions: EChartsCoreOption = {
  grid: { left: 36, right: 8, top: 5, bottom: 31 },
  tooltip: { trigger: "axis" },
  xAxis: {
    type: "category",
    data: ["Mon", "Tue", "Wed", "Thu"],
    axisLabel: { color: muted, interval: 0 },
    axisTick: { show: false },
    axisLine: { lineStyle: { color: "#ebeaf0" } },
  },
  yAxis: {
    type: "value",
    min: 0,
    max: 35,
    interval: 10,
    axisLabel: { color: muted, showMaxLabel: false },
    splitLine: { show: false },
  },
  series: [
    {
      name: "Impressions",
      type: "bar",
      barMaxWidth: 25,
      data: [31, 7, { value: 25, itemStyle: { color: purple } }, 9],
      itemStyle: { color: lightPurple, borderRadius: [8, 8, 0, 0] },
    },
  ],
};
