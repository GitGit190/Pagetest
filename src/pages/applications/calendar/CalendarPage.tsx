import { Select } from "@/component/Select";
import { useState } from "react";
import {
  EllipsisVertical
} from "lucide-react";
import "./CalendarPage.css";
import CalendarIcon from "@/assets/calendar.svg?react";
import LeftIcon from "@/assets/left.svg?react";
import RightIcon from "@/assets/right.svg?react";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const monthLabel = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
});
const dayLabel = new Intl.DateTimeFormat("en-US", { dateStyle: "full" });
const shortDate = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "short",
  day: "numeric",
  year: "numeric",
});

const events = [
  {
    name: "Festival",
    label: "Weekend festival",
    place: "Berlin",
    start: 4,
    end: 7,
    color: "cyan",
  },
  {
    name: "Exam",
    label: "Exam",
    place: "France",
    start: 4,
    end: 4,
    color: "green",
  },
  {
    name: "Eid festival",
    label: "Eid festival",
    place: "Germany",
    start: 13,
    end: 13,
    color: "blue",
  },
  {
    name: "Conference",
    label: "Weekend festival",
    place: "UK",
    start: 9,
    end: 10,
    color: "green",
  },
  {
    name: "Design Review",
    label: "Design conference",
    place: "Berlin",
    start: 18,
    end: 18,
    color: "purple",
  },
  {
    name: "Glastobury",
    label: "Glastonbury festival",
    place: "Sweden",
    start: 21,
    end: 21,
    color: "orange",
  },
  {
    name: "Sport",
    label: "Glastonbury festival",
    place: "Switzerland",
    start: 27,
    end: 28,
    color: "red",
  },
  {
    name: "Design Review",
    label: "Design conference",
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
        <h2>Details Day</h2>
        <p>
          {selected
            ? shortDate.format(selected)
            : "Don't miss scheduled events"}
        </p>
        <div className="calendar-event-list">
          {listed.map((event) => (
            <article
              className="calendar-event"
              key={event.name + event.place}
              data-color={event.color}
            >
              <header>
                <h3>{event.name}</h3>
                <small>12am to 2pm</small>
              </header>
              <p>{event.place}</p>
              <footer>
                <CalendarIcon aria-hidden="true" />
                {shortDate.format(new Date(2022, 0, event.start))}
              </footer>
            </article>
          ))}
          {!listed.length && <p>No events scheduled.</p>}
        </div>
      </aside>
      <section className="page-panel calendar-month" aria-label="Calendar">
        <header className="calendar-toolbar">
          <div className="calendar-period">
            <button aria-label="Previous period" onClick={() => move(-1)}>
              <LeftIcon />
            </button>
            <h2>{monthLabel.format(anchor)}</h2>
            <button aria-label="Next period" onClick={() => move(1)}>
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
            Today
          </button>
          <label>
            Sort By:{" "}
            <Select
              aria-label="Calendar view"
              value={view}
              onValueChange={(value) => {
                setView(value);
                setAnchor(selected ?? anchor);
                setSelected(null);
              }}
              options={["Month", "Week"]}
            />
          </label>
          <details className="calendar-options">
            <summary aria-label="Calendar options">
              <EllipsisVertical size={18} />
            </summary>
            <button
              onClick={(event) => {
                event.currentTarget.closest("details")!.open = false;
                window.print();
              }}
            >
              Print calendar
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
                        {event.label}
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
