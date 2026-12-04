import type { EChartsCoreOption } from "echarts/core";

const purple = "#6e39cb";
const muted = "#89868d";
const divider = "#ebeaf0";

const sales = [
  60000, 60000, 70000, 60000, 66000, 65300, 80234, 61700, 64300, 73000, 70500,
  63000, 69000, 64100, 67200,
];

export type SalesPeriod = "This Month" | "Last Month";

export function gradient(color: string) {
  return {
    type: "linear",
    x: 0,
    y: 0,
    x2: 0,
    y2: 1,
    colorStops: [
      { offset: 0, color },
      { offset: 1, color: "#ffffff00" },
    ],
  };
}

export function categoryAxis(labels: string[]) {
  return {
    type: "category",
    boundaryGap: false,
    data: labels,
    axisLabel: { color: muted, hideOverlap: true },
    axisLine: { lineStyle: { color: divider } },
    axisTick: { show: false },
  };
}

export function salesOptions(period: SalesPeriod) {
  const labels = sales.map((_, index) => String(index + 10));
  const data =
    period === "This Month"
      ? sales
      : sales.map((amount, index) =>
          Math.round(amount * (0.86 + (index % 4) * 0.024)),
        );

  return {
    grid: { left: 52, right: 4, top: 19, bottom: 34 },
    tooltip: { trigger: "axis" },
    xAxis: categoryAxis(labels),
    yAxis: {
      type: "value",
      min: 40000,
      max: 100000,
      interval: 20000,
      axisLabel: {
        color: muted,
        formatter: (value: number) => value / 1000 + "k",
      },
      splitLine: { lineStyle: { color: divider, type: "dashed" } },
    },
    series: [
      {
        name: "Sales",
        type: "line",
        symbol: "none",
        data,
        lineStyle: { color: purple, width: 2 },
        itemStyle: { color: purple },
        areaStyle: { color: gradient("#6e39cb55") },
        markPoint: {
          symbol: "circle",
          symbolSize: 6,
          data: [
            { coord: ["17", data[7]], value: data[7]?.toLocaleString("en-US") },
          ],
          label: {
            show: true,
            position: "top",
            padding: [3, 6],
            backgroundColor: purple,
            borderRadius: 4,
            color: "#fff",
          },
        },
        markLine: {
          silent: true,
          symbol: "none",
          label: { show: false },
          lineStyle: { color: purple, opacity: 0.45 },
          data: [[{ coord: ["17", 40000] }, { coord: ["17", data[7]] }]],
        },
      },
    ],
  } satisfies EChartsCoreOption;
}
