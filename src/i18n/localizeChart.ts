import type { EChartsCoreOption } from "echarts/core";
import type { TFunction } from "i18next";

export function localizeChart(
  options: EChartsCoreOption,
  t: TFunction,
  locale: string,
): EChartsCoreOption {
  const number = new Intl.NumberFormat(locale);
  const weekday = new Intl.DateTimeFormat(locale, {
    weekday: "short",
    timeZone: "UTC",
  });
  const month = new Intl.DateTimeFormat(locale, {
    month: "short",
    timeZone: "UTC",
  });
  const dayOfMonth = new Intl.DateTimeFormat(locale, {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  function label(text: string): string {
    const day = weekdays.indexOf(text);
    if (day !== -1) return weekday.format(Date.UTC(2024, 0, 7 + day));
    const [first, second] = text.split(" ");
    const monthIndex = months.indexOf(first);
    if (monthIndex !== -1) {
      if (text === first) return month.format(Date.UTC(2024, monthIndex, 1));
      if (/^\d{1,2}$/.test(second))
        return dayOfMonth.format(Date.UTC(2024, monthIndex, Number(second)));
    }
    const numbered = /^(Series|Week) (\d+)$/.exec(text);
    if (numbered)
      return t(numbered[1], { number: number.format(Number(numbered[2])) });
    const range = /^(\d+) to (\d+)$/.exec(text);
    if (range) return t("charts:range", { from: range[1], to: range[2] });
    return t(text, { defaultValue: text });
  }

  function visit(value: unknown): unknown {
    if (Array.isArray(value)) return value.map(visit);
    if (!value || typeof value !== "object") return value;

    const node = value as Record<string, unknown>;
    const translated = Object.fromEntries(
      Object.entries(node).map(([key, item]) => [key, visit(item)]),
    );

    if (typeof node.name === "string") translated.name = label(node.name);
    if (typeof node.text === "string") {
      translated.text = node.text.replace(/\b(Men|Women)\b/g, label);
    }
    if (node.type === "category" && Array.isArray(node.data)) {
      translated.data = node.data.map((item) =>
        typeof item === "string" ? label(item) : item,
      );
    }
    if (Array.isArray(node.coord)) {
      if (typeof node.value === "number")
        translated.value = number.format(node.value);
      translated.coord = node.coord.map((item) =>
        typeof item === "string" ? label(item) : item,
      );
    }
    if (
      typeof node.trigger === "string" &&
      !node.valueFormatter &&
      !node.formatter
    ) {
      translated.valueFormatter = (item: unknown) =>
        typeof item === "number" ? number.format(item) : String(item ?? "");
    }
    if (node.axisLabel && typeof node.axisLabel === "object") {
      const axisLabel = node.axisLabel as {
        formatter?: (value: number, index: number) => unknown;
      };
      if (typeof axisLabel.formatter === "function") {
        const format = axisLabel.formatter;
        translated.axisLabel = {
          ...axisLabel,
          formatter: (value: number, index: number) => {
            const output = format(value, index);
            return typeof output === "string" ? label(output) : output;
          },
        };
      } else if (node.type === "value" && !axisLabel.formatter) {
        translated.axisLabel = {
          ...axisLabel,
          formatter: (value: number) => number.format(value),
        };
      }
    }
    return translated;
  }

  return visit(options) as EChartsCoreOption;
}
