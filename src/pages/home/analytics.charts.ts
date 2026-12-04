import type { EChartsCoreOption } from "echarts/core";
import { categoryAxis, gradient } from "../../mock-data/sales-funnel-chart";

const green = "#36bf78";
const orange = "#f5a91e";
const muted = "#89868d";
const divider = "#ebeaf0";

const watchlists = {
  Day: {
    labels: [
      "May 5",
      "May 6",
      "May 7",
      "May 8",
      "May 9",
      "May 10",
      "May 11",
      "May 12",
      "May 13",
      "May 14",
      "May 15",
    ],
    first: [224, 197, 183, 264, 340, 414, 278, 209, 218, 162, 132],
    second: [136, 143, 94, 130, 190, 252, 198, 103, 57, 91, 72],
  },
  Week: {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6"],
    first: [185, 249, 218, 331, 286, 365],
    second: [87, 128, 119, 171, 145, 219],
  },
  Month: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    first: [178, 244, 204, 320, 329, 398],
    second: [101, 149, 128, 195, 184, 269],
  },
};

export type WatchlistPeriod = keyof typeof watchlists;

export function watchlistOptions(period: WatchlistPeriod): EChartsCoreOption {
  const { labels, first, second } = watchlists[period];

  return {
    grid: { left: 48, right: 5, top: 17, bottom: 34 },
    tooltip: { trigger: "axis" },
    xAxis: categoryAxis(labels),
    yAxis: {
      type: "value",
      min: 0,
      max: 440,
      interval: 100,
      axisLabel: { color: muted, showMaxLabel: false },
      splitLine: { lineStyle: { color: divider } },
    },
    series: [
      {
        name: "Primary",
        type: "line",
        smooth: 0.46,
        symbol: "none",
        data: first,
        lineStyle: { color: green, width: 4 },
        itemStyle: { color: green },
        areaStyle: { color: gradient("#36bf7825") },
        markPoint:
          period === "Day"
            ? {
                symbol: "circle",
                symbolSize: 8,
                data: [{ coord: ["May 9", 340], value: 340 }],
                label: {
                  show: true,
                  position: "top",
                  padding: [3, 6],
                  backgroundColor: green,
                  borderRadius: 4,
                  color: "#fff",
                },
              }
            : undefined,
      },
      {
        name: "Secondary",
        type: "line",
        smooth: 0.46,
        symbol: "none",
        data: second,
        lineStyle: { color: orange, width: 4 },
        itemStyle: { color: orange },
        areaStyle: { color: gradient("#f5a91e25") },
      },
    ],
  };
}
