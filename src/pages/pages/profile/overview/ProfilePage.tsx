import { useLocale } from "@/i18n/useLocale";
import { useTranslation } from "react-i18next";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import HelpIcon from "@/assets/help.svg?react";
import SettingIcon from "@/assets/setting.svg?react";
import UserIcon from "@/assets/user.svg?react";
import { Avatar } from "@/component/Avatar";
import { useUser } from "@/context/UserContext";
import { EChart, type ChartOptions } from "@/component/EChart";
import { PageChart } from "@/component/PageChart";
import {
  chartLight,
  chartPurple,
  genderChartWithMarker,
  seriesChart,
} from "@/mock-data/page-charts";
import "./ProfilePage.css";

const dates = ["25.02", "26.02", "27.02", "28.02", "29.02"];
const followersChart = seriesChart(
  dates,
  [
    [120, 80, 60, 100, 55],
    [165, 100, 215, 165, 100],
  ],
  "line",
);
const followersOptions = {
  ...followersChart,
  grid: { ...followersChart.grid, top: 36 },
  legend: { top: 0, right: 12 },
};

const interactionChart = seriesChart(
  dates,
  [
    [20, 120, 50, 110, 45],
    [44, 190, 100, 80, 135],
    [55, 140, 80, 140, 70],
  ],
  "line",
);
const interactionOptions = {
  ...interactionChart,
  series: interactionChart.series.map((series) => ({
    ...series,
    lineStyle: { ...series.lineStyle, type: "dashed" },
  })),
};

const defaultBarGapRatio = 0.1;

function originalBarWidth(
  chart: ReturnType<typeof seriesChart>,
  width: number,
) {
  const bandWidth =
    (width - chart.grid.left - chart.grid.right) / chart.xAxis.data.length;
  const paired = chart.series.length === 2;
  // ECharts reserves 27% of the band for category spacing with two series and 31% with one.
  const availableWidth = bandWidth * (paired ? 0.73 : 0.69);

  return Math.min(
    chart.series[0].barMaxWidth,
    availableWidth / (paired ? 2 + defaultBarGapRatio : 1),
  );
}

function bestTimeChart(labels: string[], values: number[]): ChartOptions {
  const chart = seriesChart(labels, [values], "bar");
  return ({ width }) => {
    const barWidth = Math.max(1, originalBarWidth(chart, width) - 3);
    return {
      ...chart,
      color: [chartLight],
      series: chart.series.map((series) => ({
        ...series,
        barWidth,
        selectedMode: "single",
        emphasis: { itemStyle: { color: chartPurple } },
        select: { itemStyle: { color: chartPurple, borderWidth: 0 } },
      })),
    };
  };
}

const bestTimeOptions = {
  Days: bestTimeChart(
    ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    [28, 5, 11, 8, 21, 6, 15],
  ),
  Hours: bestTimeChart(
    ["8:00", "10:00", "12:00", "14:00", "16:00", "18:00"],
    [9, 18, 22, 13, 17, 10],
  ),
};
const ages = ["13-17", "18-24", "25-34", "35-44", "45-54", "55-64", "65+"];

function ageRangeChart(groups: number[][]): ChartOptions {
  const chart = seriesChart(ages, groups, "bar");
  const paired = groups.length === 2;

  return ({ width }) => {
    const originalWidth = originalBarWidth(chart, width);
    const barWidth = Math.max(1, originalWidth - 6);
    // ECharts measures the gap as a ratio of the new bar width.
    const barGap = (originalWidth * defaultBarGapRatio + 2) / barWidth;

    return {
      ...chart,
      series: chart.series.map((series) => ({
        ...series,
        barWidth,
        barGap: paired ? barGap : undefined,
        itemStyle: { ...series.itemStyle, borderRadius: barWidth / 2 },
      })),
    };
  };
}

const metrics = [
  {
    name: "Average Likes",
    value: "635",
    change: "+21.01%",
    points: [4, 7, 5, 15, 4, 8, 4, 10],
  },
  {
    name: "Comments received",
    value: "123",
    change: "+4.399%",
    points: [3, 6, 5, 17, 9, 14, 7, 12],
  },
  {
    name: "Av. Engagement rate",
    value: "23%",
    change: "-7.9%",
    points: [2, 6, 5, 13, 7, 15, 7, 10],
  },
];
const actions = [
  ["Profile visits", 250],
  ["Website clicks", 115],
  ["Calls", 67],
  ["Get direction", 164],
  ["Emails", 170],
] as const;
const tags = [
  { name: "Sport & Health", tags: ["#sport", "#fit", "#health"] },
  { name: "Animals", tags: ["#animal", "#nature"] },
  { name: "Beauty", tags: ["#beauty", "#makeup", "#fashion"] },
  { name: "Art", tags: ["#art", "#artist", "#love"] },
];

export default function ProfilePage() {
  const { t } = useTranslation("pages");
  const locale = useLocale();
  const { user } = useUser();
  const number = new Intl.NumberFormat(locale);
  const compact = new Intl.NumberFormat(locale, { notation: "compact" });
  const percent = new Intl.NumberFormat(locale, {
    style: "percent",
    maximumFractionDigits: 3,
  });
  const delta = new Intl.NumberFormat(locale, {
    style: "percent",
    maximumFractionDigits: 3,
    signDisplay: "always",
  });
  const [time, setTime] = useState<"Days" | "Hours">("Days");
  const [audience, setAudience] = useState<"All" | "Men" | "Women">("All");

  const ageValues = [
    [23, 12, 20, 18, 27, 4, 19],
    [16, 21, 17, 18, 13, 14, 19],
  ];
  const groups =
    audience === "All" ? ageValues : [ageValues[audience === "Men" ? 0 : 1]];

  return (
    <div className="page-stack profile-layout">
      <div className="profile-main">
        {/* Chỉ số tương tác của hồ sơ với sparkline. */}
        <div className="profile-metrics">
          {metrics.map(({ name, value, change, points }) => (
            <section className="surface-card profile-metric" key={name}>
              <div className="profile-spark">
                <EChart
                  label={t("metricTrend", { name: t("profile." + name) })}
                  options={{
                    grid: { left: 0, right: 0, top: 1, bottom: 1 },
                    xAxis: { type: "category", show: false },
                    yAxis: { type: "value", show: false },
                    series: [
                      {
                        type: "line",
                        symbol: "none",
                        data: points,
                        lineStyle: {
                          color: change.startsWith("-")
                            ? "#22b7df"
                            : name === "Average Likes"
                              ? "#6e39cb"
                              : "#25b45c",
                        },
                      },
                    ],
                  }}
                />
              </div>
              <div>
                <strong>
                  {value.endsWith("%")
                    ? percent.format(parseFloat(value) / 100)
                    : compact.format(Number(value.replaceAll(",", "")))}
                </strong>{" "}
                <small data-decrease={change.startsWith("-")}>
                  {delta.format(parseFloat(change) / 100)}
                </small>
                <p>{t("profile." + name)}</p>
              </div>
            </section>
          ))}
        </div>

        {/* Biểu đồ Followers và các hành động của người xem. */}
        <div className="profile-followers">
          <PageChart title={t("followers")} options={followersOptions} />
          <section className="page-panel profile-actions">
            <header className="profile-actions-header">
              <h2 className="section-heading">{t("actions")}</h2>
              <HelpIcon className="profile-help-icon" aria-hidden="true" />
            </header>
            <dl>
              {actions.map(([label, count]) => (
                <div key={label}>
                  <dt>{t("profile." + label)}</dt>
                  <dd>{number.format(count)}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        {/* Biểu đồ thời điểm và thống kê người xem. */}
        <div className="profile-pair">
          <PageChart
            title={t("interaction")}
            size="compact"
            controls={
              <HelpIcon className="profile-help-icon" aria-hidden="true" />
            }
            options={interactionOptions}
            lineWidth={1.5}
          />
          <PageChart
            title={t("bestTime")}
            size="compact"
            options={bestTimeOptions[time]}
            showHorizontalLines={false}
            showYAxis={false}
            controls={
              <div className="profile-filters">
                {(["Days", "Hours"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={time === item}
                    onClick={() => setTime(item)}
                  >
                    {t("filter." + item)}
                  </button>
                ))}
                <HelpIcon className="profile-help-icon" aria-hidden="true" />
              </div>
            }
          />
        </div>
        <div className="profile-audience">
          <PageChart
            title={t("gender")}
            chartLabel={t("genderChart", {
              men: percent.format(0.35),
              women: percent.format(0.45),
            })}
            size="compact"
            options={genderChartWithMarker}
            controls={
              <HelpIcon className="profile-help-icon" aria-hidden="true" />
            }
          />
          <PageChart
            title={t("ageRange")}
            size="compact"
            options={ageRangeChart(groups)}
            showHorizontalLines={false}
            showYAxis={false}
            textSize="text-small"
            controls={
              <div className="profile-filters">
                {(["All", "Men", "Women"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={audience === item}
                    onClick={() => setAudience(item)}
                  >
                    {t("filter." + item)}
                  </button>
                ))}
                <HelpIcon className="profile-help-icon" aria-hidden="true" />
              </div>
            }
          />
        </div>
      </div>

      {/* Thông tin cá nhân và bộ hashtag. */}
      <aside className="page-panel profile">
        <div className="page-heading-row">
          <h2>{t("myProfile")}</h2>
          <span className="profile-quick-links">
            <Link to="/team" aria-label={t("team")}>
              <UserIcon aria-hidden="true" />
            </Link>
            <Link to="/settings" aria-label={t("settings")}>
              <SettingIcon aria-hidden="true" />
            </Link>
          </span>
        </div>
        <div className="profile-identity text-subtitle">
          <Avatar
            name={user ? `${user.firstName} ${user.lastName}` : "Alice Turner"}
            image={user?.image}
          />
          <strong>{user?.username ?? "Alice_turner"}</strong>
        </div>
        <div>
          <strong className="text-large">{t("vipTrainingCourse")}</strong>
          <label className="profile-progress">
            <span>10%</span>
            <progress
              value={10}
              max={100}
              aria-label={t("vipTrainingCourseProgress")}
            />
          </label>
        </div>
        <div className="profile-tags-heading">
          <h3 className="profile-tags-title">{t("hashtagsSets")}</h3>
          <Link
            to="/settings"
            className="profile-tags-settings"
            aria-label={t("settings")}
          >
            <SettingIcon aria-hidden="true" />
          </Link>
        </div>
        {tags.map(({ name, tags: values }) => (
          <details key={name} className="profile-tags" open>
            <summary>
              {t("profile." + name)}
              <ChevronDown
                className="profile-tags-chevron"
                size={18}
                aria-hidden="true"
              />
            </summary>
            <div className="flex gap-5">
              {values.map((value) => (
                <p key={value}>{value}</p>
              ))}
            </div>
          </details>
        ))}
      </aside>
    </div>
  );
}
