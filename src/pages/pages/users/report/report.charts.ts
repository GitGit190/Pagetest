import type { EChartsCoreOption } from "echarts/core";
import type { ChartLayout } from "../../../../component/EChart";
import { chartLight, chartPurple, seriesChart } from "../../../../mock-data/page-charts";

export const sales = [
  180, 214, 145, 87, 43, 117, 180, 88, 102, 176, 218, 173, 220, 285, 174, 302,
];

const people = [
  ["K", "cyan"],
  ["L", "rose"],
  ["P", "green"],
  ["L", "purple"],
  ["H", "gray"],
  ["P", "cyan"],
  ["A", "gray"],
  ["R", "sand"],
  ["H", "lavender"],
  ["K", "gray"],
  ["L", "sand"],
  ["W", "cyan"],
  ["W", "rose"],
  ["A", "purple"],
  ["A", "lavender"],
  ["R", "lilac"],
] as const;

const avatarColors = {
  cyan: "#2acafa",
  rose: "#efb9bb",
  green: "#b4dcab",
  purple: chartPurple,
  gray: "#d3dbe3",
  sand: "#e8cbb1",
  lavender: chartLight,
  lilac: "#deccfe",
};

const avatarStyles = Object.fromEntries(
  Object.entries(avatarColors).map(([tone, backgroundColor]) => [
    tone,
    {
      backgroundColor,
      borderRadius: 12,
      width: 24,
      height: 24,
      lineHeight: 24,
      align: "center",
      verticalAlign: "middle",
      fontSize: 10,
      color: tone === "purple" ? "#fff" : "#3a3541",
    },
  ]),
);

export function salesClosedOptions(values: number[]): EChartsCoreOption {
  const labels = people.map(([initial], index) => `${initial} · ${index + 1}`);
  const chart = seriesChart(labels, [values], "bar");
  const axisColor = "#dedce2";
  const max = Math.ceil((Math.max(...values) + 12) / 25) * 25;

  return {
    ...chart,
    grid: { left: 54, right: 0, top: 16, bottom: 37 },
    xAxis: {
      ...chart.xAxis,
      axisLine: { lineStyle: { color: axisColor } },
      axisLabel: {
        interval: 0,
        hideOverlap: true,
        margin: 11,
        formatter: (_label: string, index: number) => {
          const [initial, tone] = people[index];
          return `{${tone}|${initial}}`;
        },
        rich: avatarStyles,
      },
    },
    yAxis: {
      ...chart.yAxis,
      min: 0,
      max,
      interval: 100,
      axisLabel: { color: "#3a3541", fontSize: 12.6, showMaxLabel: false },
      splitLine: {
        showMaxLine: false,
        lineStyle: { color: axisColor, type: "dashed" },
      },
    },
    series: [
      {
        name: "Case closed",
        type: "bar",
        data: values,
        barWidth: 7,
        itemStyle: { color: chartLight, borderRadius: 4 },
        markPoint: {
          symbol: "circle",
          symbolSize: 13,
          silent: true,
          label: { show: false },
          itemStyle: { color: chartPurple, borderColor: "#fff", borderWidth: 2 },
          data: values.map((value, index) => ({ coord: [index, value] })),
        },
      },
    ],
  };
}

const paymentDates = ["1Nov", "5Nov", "8Nov", "12Nov", "16Nov", "20Nov"];
const loanDates = ["5Nov", "8Nov", "11Nov", "14Nov", "17Nov", "20Nov", "23Nov"];

function breakdownChart(
  dates: string[],
  series: number[][],
  interval: number,
  max: number,
  formatValue: (value: number) => string,
  showLastDate = false,
) {
  const chart = seriesChart(dates, series, "bar", true);
  const axisColor = "#dedce2";

  return {
    ...chart,
    grid: { left: 26, right: 0, top: 0, bottom: 24 },
    xAxis: {
      ...chart.xAxis,
      axisLine: { lineStyle: { color: axisColor } },
      axisLabel: {
        interval: 0,
        color: "#3a3541",
        fontSize: 10,
        margin: 14,
        formatter: (date: string, index: number) =>
          index === 0 || (showLastDate && index === dates.length - 1) ? date : "",
      },
    },
    yAxis: {
      ...chart.yAxis,
      min: 0,
      max,
      interval,
      axisLabel: {
        color: "#3a3541",
        fontSize: 12.6,
        showMaxLabel: false,
        formatter: formatValue,
      },
      splitLine: {
        showMaxLine: false,
        lineStyle: { color: axisColor, type: "dashed" },
      },
    },
  };
}

export function paymentsOptions(factor: number) {
  const values = [
    [3.1, 4.2, 3.7, 5.8, 3.8, 0.8],
    [1.1, 3.5, 2.1, 0.9, 1.1, 1.1],
  ].map((series) => series.map((value) => Number((value * factor).toFixed(1))));
  const chart = breakdownChart(
    paymentDates,
    values,
    2,
    Math.ceil(4 * factor) * 2 + 0.4,
    (value) => (value === 0 ? "0" : "$" + value),
    true,
  );

  return ({ width }: ChartLayout): EChartsCoreOption => {
    const barWidth = Math.max(
      1,
      Math.min(38, ((width - chart.grid.left) / paymentDates.length) * 0.6),
    );

    return {
      ...chart,
      series: [
        {
          ...chart.series[0],
          name: "Payments",
          barWidth,
          barMaxWidth: barWidth,
          itemStyle: { color: chartPurple, borderRadius: [0, 0, 10, 10] },
          markPoint: {
            silent: true,
            label: { show: false },
            symbol: "path://M0 0H38V3Q19 15 0 3Z",
            symbolSize: [barWidth, 9],
            symbolOffset: [0, 3],
            itemStyle: { color: chartLight },
            data: values[0].map((value, index) => ({ coord: [index, value] })),
          },
        },
        {
          ...chart.series[1],
          name: "Additional payments",
          barWidth,
          barMaxWidth: barWidth,
          itemStyle: { color: chartLight, borderRadius: [10, 10, 0, 0] },
        },
      ],
    };
  };
}

export function loanIncomeOptions(factor: number): EChartsCoreOption {
  const values = [
    [1150, 490, 800, 800, 1600, 850, 1050],
    [920, 800, 1150, 735, 980, 620, 850],
    [450, 885, 1120, 1130, 520, 800, 1400],
  ].map((series) => series.map((value) => Math.round(value * factor)));
  const chart = breakdownChart(
    loanDates,
    values,
    1000,
    Math.ceil((3450 * factor) / 100) * 100,
    (value) => (value === 0 ? "0" : value / 1000 + "k"),
  );
  const names = ["Loan income", "Additional income", "Other income"];
  const colors = [chartPurple, chartLight, "#ab77ff"];

  return {
    ...chart,
    series: chart.series.map((series, index) => ({
      ...series,
      name: names[index],
      barMaxWidth: 26,
      itemStyle: {
        color: colors[index],
        borderRadius: index === names.length - 1 ? [7, 7, 0, 0] : 0,
      },
    })),
  };
}
