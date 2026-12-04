import type { EChartsCoreOption } from "echarts/core";
import { useMemo, type ReactNode } from "react";
import { EChart, type ChartAxisProps, type ChartOptions } from "./EChart";
import "./PageChart.css";

export function PageChart({
  title,
  chartLabel = title,
  options,
  lineWidth,
  showHorizontalLines,
  showYAxis,
  textSize,
  controls,
  size,
}: ChartAxisProps & {
  title: string;
  chartLabel?: string;
  options: ChartOptions;
  lineWidth?: number;
  controls?: ReactNode;
  size?: "compact" | "expanded" | "tall";
}) {
  const chartOptions = useMemo<ChartOptions>(() => {
    if (lineWidth === undefined) return options;

    const applyLineWidth = (config: EChartsCoreOption): EChartsCoreOption => {
      if (!config.series) return config;

      const series = Array.isArray(config.series) ? config.series : [config.series];
      return {
        ...config,
        series: series.map((item) =>
          item?.type === "line"
            ? { ...item, lineStyle: { ...item.lineStyle, width: lineWidth } }
            : item,
        ),
      };
    };

    return typeof options === "function"
      ? (layout) => applyLineWidth(options(layout))
      : applyLineWidth(options);
  }, [options, lineWidth]);

  return (
    <section className="surface-card page-chart-card" data-size={size}>
      <header className="page-chart-heading">
        {title && <h2 className="section-heading">{title}</h2>}
        {controls}
      </header>
      <EChart
        label={chartLabel}
        options={chartOptions}
        showHorizontalLines={showHorizontalLines}
        showYAxis={showYAxis}
        textSize={textSize}
      />
    </section>
  );
}
