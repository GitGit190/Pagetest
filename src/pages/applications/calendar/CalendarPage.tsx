import { useLocale } from "@/i18n/useLocale";
import { useTranslation } from "react-i18next";
import { Select } from "@/component/Select";
import { useState } from "react";
import { EllipsisVertical } from "lucide-react";
import "./CalendarPage.css";
import CalendarIcon from "@/assets/calendar.svg?react";
import LeftIcon from "@/assets/left.svg?react";
import RightIcon from "@/assets/right.svg?react";

const events = [
  {
    name: "event.festival",
    label: "event.weekendFestival",
    place: "Berlin",
    start: 4,
    end: 7,
    color: "cyan",
  },
  {
    name: "event.exam",
    label: "event.exam",
    place: "France",
    start: 4,
    end: 4,
    color: "green",
  },
  {
    name: "event.eidFestival",
    label: "event.eidFestival",
    place: "Germany",
    start: 13,
    end: 13,
    color: "blue",
  },
  {
    name: "event.conference",
    label: "event.weekendFestival",
    place: "UK",
    start: 9,
    end: 10,
    color: "green",
  },
  {
    name: "event.designReview",
    label: "event.designConference",
    place: "Berlin",
    start: 18,
    end: 18,
    color: "purple",
  },
  {
    name: "event.glastobury",
    label: "event.glastonburyFestival",
    place: "Sweden",
    start: 21,
    end: 21,
    color: "orange",
  },
  {
    name: "event.sport",
    label: "event.glastonburyFestival",
    place: "Switzerland",
    start: 27,
    end: 28,
    color: "red",
  },
  {
    name: "event.designReview",
    label: "event.designConference",
    place: "China",
    start: 23,
    end: 24,
    color: "gold",
  },
];

function shiftDate(date: Date, days: number) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
}

export default function CalendarPage() {
  const { t } = useTranslation("applications");
  const locale = useLocale();
  const weekdayLabel = new Intl.DateTimeFormat(locale, {
    weekday: "short",
    timeZone: "UTC",
  });
  const weekdays = Array.from({ length: 7 }, (_, index) =>
    weekdayLabel.format(Date.UTC(2022, 0, 2 + index)),
  );
  const monthLabel = new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
  });
  const dayLabel = new Intl.DateTimeFormat(locale, { dateStyle: "full" });
  const shortDate = new Intl.DateTimeFormat(locale, {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const [anchor, setAnchor] = useState(new Date(2022, 0, 1));
  const [selected, setSelected] = useState<Date | null>(null);
  const [view, setView] = useState("Month");
  const year = anchor.getFullYear();
  const month = anchor.getMonth();
  const first = view === "Month" ? new Date(year, month, 1) : anchor;
  const gridStart = shiftDate(first, -first.getDay());
  const weekCount =
    view === "Week"
      ? 1
      : Math.ceil(
          (first.getDay() + new Date(year, month + 1, 0).getDate()) / 7,
        );
  const rangeStart = selected ?? (view === "Month" ? first : gridStart);
  const rangeEnd =
    selected ??
    (view === "Month" ? new Date(year, month + 1, 0) : shiftDate(gridStart, 6));
  const listed = events.filter(
    (event) =>
      new Date(2022, 0, event.start) <= rangeEnd &&
      new Date(2022, 0, event.end) >= rangeStart,
  );

  function move(direction: number) {
    setAnchor(
      view === "Month"
        ? new Date(year, month + direction, 1)
        : shiftDate(anchor, direction * 7),
    );
    setSelected(null);
  }

  return (
    <div className="page-stack calendar-layout">
      <aside className="page-panel calendar-events">
        <h2>{t("detailsDay")}</h2>
        <p>
          {selected ? shortDate.format(selected) : t("dontMissScheduledEvents")}
        </p>
        <div className="calendar-event-list">
          {listed.map((event) => (
            <article
              className="calendar-event"
              key={event.name + event.place}
              data-color={event.color}
            >
              <header>
                <h3>{t(event.name)}</h3>
                <small>{t("12amTo2pm")}</small>
              </header>
              <p>{event.place}</p>
              <footer>
                <CalendarIcon aria-hidden="true" />
                {shortDate.format(new Date(2022, 0, event.start))}
              </footer>
            </article>
          ))}
          {!listed.length && <p>{t("noEventsScheduled")}</p>}
        </div>
      </aside>
      <section className="page-panel calendar-month" aria-label={t("calendar")}>
        <header className="calendar-toolbar">
          <div className="calendar-period">
            <button aria-label={t("previousPeriod")} onClick={() => move(-1)}>
              <LeftIcon />
            </button>
            <h2>{monthLabel.format(anchor)}</h2>
            <button aria-label={t("nextPeriod")} onClick={() => move(1)}>
              <RightIcon />
            </button>
          </div>
          <button
            className="calendar-today"
            onClick={() => {
              const today = new Date();
              today.setHours(0, 0, 0, 0);
              setAnchor(today);
              setSelected(today);
            }}
          >
            {t("today")}
          </button>
          <label>
            {t("sortBy")}{" "}
            <Select
              aria-label={t("calendarView")}
              value={view}
              onValueChange={(value) => {
                setView(value);
                setAnchor(selected ?? anchor);
                setSelected(null);
              }}
              options={[
                { value: "Month", label: t("option.month") },
                { value: "Week", label: t("option.week") },
              ]}
            />
          </label>
          <details className="calendar-options">
            <summary aria-label={t("calendarOptions")}>
              <EllipsisVertical size={18} />
            </summary>
            <button
              onClick={(event) => {
                event.currentTarget.closest("details")!.open = false;
                window.print();
              }}
            >
              {t("printCalendar")}
            </button>
          </details>
        </header>
        <div className="calendar-grid">
          <div className="calendar-weekdays">
            {weekdays.map((day) => (
              <span key={day}>{day}</span>
            ))}
          </div>
          {Array.from({ length: weekCount }, (_, week) => {
            const dates = Array.from({ length: 7 }, (_, i) =>
              shiftDate(gridStart, week * 7 + i),
            );
            return (
              <div className="calendar-week" key={dates[0].getTime()}>
                {dates.map((date) => (
                  <button
                    key={date.getTime()}
                    className="calendar-date"
                    disabled={view === "Month" && date.getMonth() !== month}
                    aria-label={dayLabel.format(date)}
                    aria-pressed={selected?.getTime() === date.getTime()}
                    onClick={() =>
                      setSelected(
                        selected?.getTime() === date.getTime() ? null : date,
                      )
                    }
                  >
                    {date.getDate()}
                  </button>
                ))}
                <div className="calendar-bars" aria-hidden="true">
                  {events.map((event) => {
                    const columns = dates.flatMap((date, i) =>
                      date.getFullYear() === 2022 &&
                      date.getMonth() === 0 &&
                      date.getDate() >= event.start &&
                      date.getDate() <= event.end
                        ? [i + 1]
                        : [],
                    );
                    if (!columns.length) return null;
                    return (
                      <span
                        key={event.name + event.place}
                        data-color={event.color}
                        style={{
                          gridColumn: columns[0] + " / span " + columns.length,
                        }}
                      >
                        {t(event.label)}
                      </span>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
