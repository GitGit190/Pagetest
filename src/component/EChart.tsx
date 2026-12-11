import { useTranslation } from "react-i18next";
import { localizeChart } from "@/i18n/localizeChart";
import { useLocale } from "@/i18n/useLocale";
import type { TFunction } from "i18next";
import type { EChartsOption } from "echarts";
import { BarChart, LineChart, PieChart } from "echarts/charts";
import {
  GraphicComponent,
  GridComponent,
  LegendComponent,
  MarkLineComponent,
  MarkPointComponent,
  TooltipComponent,
} from "echarts/components";
import {
  init,
  use as registerChartModules,
  type EChartsCoreOption,
  type EChartsType,
} from "echarts/core";
import { SVGRenderer } from "echarts/renderers";
import { useEffect, useEffectEvent, useRef } from "react";

registerChartModules([
  SVGRenderer,
  GraphicComponent,
  GridComponent,
  LegendComponent,
  TooltipComponent,
  MarkLineComponent,
  MarkPointComponent,
  BarChart,
  LineChart,
  PieChart,
]);

type ChartTextStyle = { fontFamily: string; fontSize: number };
type ChartTextSize =
  | "text-micro"
  | "text-small"
  | "text-body"
  | "text-large"
  | "text-subtitle"
  | "text-section-title"
  | "text-card-title"
  | "text-page-title"
  | "text-display"
  | "text-dashboard-metric"
  | "text-dashboard-earnings"
  | "text-dashboard-active-users";

export type ChartAxisProps = {
  showHorizontalLines?: boolean;
  showYAxis?: boolean;
  textSize?: ChartTextSize;
};

export type ChartLayout = {
  width: number;
  height: number;
  bodyTextStyle: ChartTextStyle;
};
export type ChartOptions =
  EChartsCoreOption | ((layout: ChartLayout) => EChartsCoreOption);
type ChartState = { instance: EChartsType; bodyTextStyle: ChartTextStyle };
type ChartAxis = Exclude<
  NonNullable<EChartsOption["xAxis"] | EChartsOption["yAxis"]>,
  unknown[]
>;
type ChartGrid = Exclude<NonNullable<EChartsOption["grid"]>, unknown[]>;

const defaultAxisTextSize: ChartTextSize = "text-large";

function mapAxes(
  axes: ChartAxis | ChartAxis[],
  update: (axis: ChartAxis) => object,
) {
  return Array.isArray(axes) ? axes.map(update) : update(axes);
}

function reclaimYAxisSpace(
  grid: ChartGrid | ChartGrid[],
  yAxis: ChartAxis | ChartAxis[],
) {
  const axes = Array.isArray(yAxis) ? yAxis : [yAxis];
  const updateGrid = (item: ChartGrid, index: number) => {
    const gridAxes = axes.filter((axis) =>
      axis.gridId != null
        ? axis.gridId === item.id
        : (axis.gridIndex ?? 0) === index,
    );
    return {
      ...item,
      ...(gridAxes.some((axis) => axis.position !== "right") && { left: 0 }),
      ...(gridAxes.some((axis) => axis.position === "right") && { right: 0 }),
    };
  };

  return Array.isArray(grid) ? grid.map(updateGrid) : updateGrid(grid, 0);
}

function configureAxes(
  options: EChartsCoreOption,
  { showHorizontalLines, showYAxis }: ChartAxisProps,
  fontSize?: number,
): EChartsCoreOption {
  const { grid, xAxis, yAxis } = options as EChartsOption;
  if (
    fontSize === undefined &&
    showHorizontalLines === undefined &&
    showYAxis === undefined
  ) {
    return options;
  }

  return {
    ...options,
    ...(showYAxis === false &&
      yAxis && {
        grid: reclaimYAxisSpace(grid ?? {}, yAxis),
      }),
    ...(xAxis &&
      fontSize !== undefined && {
        xAxis: mapAxes(xAxis, (axis) => ({
          ...axis,
          axisLabel: { ...axis.axisLabel, fontSize },
        })),
      }),
    ...(yAxis && {
      yAxis: mapAxes(yAxis, (axis) => {
        const axisVisible = showYAxis ?? axis.show;
        // ECharts hides split lines with the axis. Keep the grid enabled
        // separately from the axis labels, ticks, and line.
        const hideAxisDecorations = axisVisible === false;
        return {
          ...axis,
          show:
            showHorizontalLines === true || showYAxis === true
              ? true
              : axis.show,
          axisLabel: {
            ...axis.axisLabel,
            ...(fontSize !== undefined && { fontSize }),
            ...(hideAxisDecorations && { show: false }),
          },
          ...(hideAxisDecorations && {
            name: "",
            axisLine: { ...axis.axisLine, show: false },
            axisTick: { ...axis.axisTick, show: false },
            minorTick: { ...axis.minorTick, show: false },
          }),
          ...(showHorizontalLines !== undefined && {
            splitLine: { ...axis.splitLine, show: showHorizontalLines },
          }),
        };
      }),
    }),
  };
}

function setChartOptions(
  { instance, bodyTextStyle }: ChartState,
  options: ChartOptions,
  axisProps: ChartAxisProps,
  t: TFunction,
  locale: string,
  notMerge = true,
) {
  const resolvedOptions =
    typeof options === "function"
      ? options({
          width: instance.getWidth(),
          height: instance.getHeight(),
          bodyTextStyle,
        })
      : options;
  const fontSize =
    axisProps.textSize === undefined
      ? undefined
      : Number.parseFloat(
          getComputedStyle(instance.getDom()).getPropertyValue(
            `--${axisProps.textSize}`,
          ),
        );
  const configuredOptions = configureAxes(
    localizeChart(resolvedOptions, t, locale),
    axisProps,
    fontSize,
  );
  instance.setOption({ animation: false, ...configuredOptions }, { notMerge });
}

// Khung biểu đồ dùng chung cho Dashboard và Analytics.
export function EChart({
  label,
  options,
  showHorizontalLines,
  showYAxis,
  textSize,
}: ChartAxisProps & {
  label: string;
  options: ChartOptions;
}) {
  const { t } = useTranslation("charts");
  const locale = useLocale();
  const host = useRef<HTMLDivElement>(null);
  const chart = useRef<ChartState | null>(null);

  const resizeChart = useEffectEvent((state: ChartState) => {
    state.instance.resize();

    if (typeof options === "function") {
      setChartOptions(
        state,
        options,
        { showHorizontalLines, showYAxis, textSize },
        t,
        locale,
        false,
      );
    }
  });

  useEffect(() => {
    if (!host.current) return;

    const css = getComputedStyle(host.current);
    const fontFamily = css.getPropertyValue("--font-ui").trim();
    const captionTextStyle = {
      fontFamily,
      fontSize: Number.parseFloat(css.getPropertyValue("--text-small")),
    };
    const axisLabelStyle = {
      fontFamily,
      fontSize: Number.parseFloat(
        css.getPropertyValue(`--${defaultAxisTextSize}`),
      ),
    };
    const bodyTextStyle = {
      fontFamily,
      fontSize: Number.parseFloat(css.getPropertyValue("--text-body")),
    };
    const theme = {
      textStyle: captionTextStyle,
      categoryAxis: { axisLabel: axisLabelStyle },
      valueAxis: { axisLabel: axisLabelStyle },
      tooltip: { textStyle: bodyTextStyle },
    };

    const instance = init(host.current, theme, { renderer: "svg" });
    const state = { instance, bodyTextStyle };
    const observer = new ResizeObserver(() => resizeChart(state));

    observer.observe(host.current);
    chart.current = state;

    return () => {
      observer.disconnect();
      chart.current = null;
      instance.dispose();
    };
  }, []);

  useEffect(() => {
    if (chart.current) {
      setChartOptions(
        chart.current,
        options,
        { showHorizontalLines, showYAxis, textSize },
        t,
        locale,
      );
    }
  }, [options, showHorizontalLines, showYAxis, textSize, t, locale]);

  return (
    <div className="chart-host" ref={host} role="img" aria-label={label} />
  );
}
