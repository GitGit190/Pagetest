import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "./CalendarPage.css";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const events = [
  { day: 9, title: "Weekend festival", time: "10:00 AM" },
  { day: 16, title: "Eid festival", time: "9:00 AM" },
  { day: 19, title: "Design conference", time: "11:00 AM" },
  { day: 22, title: "Team meetup", time: "2:00 PM" },
  { day: 25, title: "Product review", time: "3:00 PM" },
  { day: 27, title: "Planning session", time: "9:30 AM" },
  { day: 30, title: "Monthly wrap-up", time: "4:00 PM" },
];

const monthLabel = new Intl.DateTimeFormat("en-US", {
  month: "long",
  year: "numeric",
});
const dayLabel = new Intl.DateTimeFormat("en-US", { dateStyle: "full" });

// Lịch xem theo tháng và danh sách sự kiện.
export default function CalendarPage() {
  const [month, setMonth] = useState(new Date(2022, 0, 1));
  const [selected, setSelected] = useState<number>();
  const year = month.getFullYear();
  const monthIndex = month.getMonth();
  const offset = month.getDay();
  const monthEvents = year === 2022 && monthIndex === 0 ? events : [];
  const listed = selected
    ? monthEvents.filter(({ day }) => day === selected)
    : monthEvents;

  function changeMonth(change: number) {
    setMonth(new Date(year, monthIndex + change, 1));
    setSelected(undefined);
  }

  return (
    <div className="page-stack calendar-layout">
      <section className="page-panel calendar-month">
        <header className="page-heading-row">
          <h2 className="section-heading">{monthLabel.format(month)}</h2>
          <div className="page-actions">
            <button
              type="button"
              className="page-button"
              data-variant="outline"
              aria-label="Previous month"
              onClick={() => changeMonth(-1)}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="page-button"
              data-variant="outline"
              aria-label="Next month"
              onClick={() => changeMonth(1)}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </header>
        <div className="calendar-grid">
          {weekdays.map((day) => (
            <strong key={day}>{day}</strong>
          ))}
          {Array.from({ length: 42 }, (_, index) => {
            const date = new Date(year, monthIndex, index - offset + 1);
            const day = date.getDate();
            const isCurrentMonth = date.getMonth() === monthIndex;
            const event = isCurrentMonth
              ? monthEvents.find((item) => item.day === day)
              : undefined;
            return (
              <button
                key={date.getTime()}
                type="button"
                disabled={!isCurrentMonth}
                aria-label={dayLabel.format(date)}
                aria-pressed={isCurrentMonth && day === selected}
                onClick={() => setSelected(day === selected ? undefined : day)}
              >
                {day}
                {event && <span>{event.title}</span>}
              </button>
            );
          })}
        </div>
      </section>
      <aside className="page-panel calendar-events">
        <h2 className="section-heading">
          {selected ? "Events on " + selected : "Events"}
        </h2>
        {listed.length ? (
          listed.map((event) => (
            <article className="surface-card calendar-event" key={event.day}>
              <strong>{event.title}</strong>
              <p>
                {event.time} · January {event.day}
              </p>
            </article>
          ))
        ) : (
          <p className="page-caption">No events scheduled.</p>
        )}
      </aside>
    </div>
  );
}
