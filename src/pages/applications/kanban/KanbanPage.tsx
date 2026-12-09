import { Select } from "@/component/Select";
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { MessageCircle, Paperclip, Users } from "lucide-react";
import ClockIcon from "@/assets/clock.svg?react";
import SearchIcon from "@/assets/search.svg?react";
import CalendarIcon from "@/assets/calendar.svg?react";
import FilterIcon from "@/assets/filter.svg?react";
import ShareIcon from "@/assets/share.svg?react";
import MoreIcon from "@/assets/more.svg?react";
import PlusIcon from "@/assets/plus.svg?react";
import {
  columns,
  members,
  initialTasks,
  type Task,
  type Column,
} from "./tasks";
import "./KanbanPage.css";

function Portrait({ id }: { id: number }) {
  const member = members[id];
  return (
    <img
      className="kanban-portrait"
      alt={member.name}
      title={member.name}
      src={
        import.meta.env.BASE_URL + "product-avatars/" + member.photo + ".png"
      }
    />
  );
}

const pageSize = 12;

export default function KanbanPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [params, setParams] = useSearchParams();
  const [adding, setAdding] = useState<Column | null>(null);
  const [shareMessage, setShareMessage] = useState("");
  const query = params.get("q") ?? "";
  const date = params.get("date") ?? "";
  const member = params.get("member") ?? "";
  const filtered = tasks.filter(
    (task) =>
      (task.title + " " + task.team)
        .toLowerCase()
        .includes(query.toLowerCase()) &&
      (!date || task.date === date) &&
      (!member || task.members.includes(Number(member))),
  );
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const page = Math.min(
    pages,
    Math.max(1, Math.trunc(Number(params.get("page"))) || 1),
  );
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  function pageParams(next: number) {
    const result = new URLSearchParams(params);
    if (next === 1) result.delete("page");
    else result.set("page", String(next));
    return result;
  }

  function updateTask(id: string, changes: Partial<Task>) {
    setTasks((previous) =>
      previous.map((task) => (task.id === id ? { ...task, ...changes } : task)),
    );
  }

  return (
    <div className="page-stack">
      <section className="page-panel kanban-panel">
        <header className="kanban-heading">
          <div>
            <h2>Overview</h2>
            <p>Edit or modify all card as you want</p>
          </div>
          <div className="kanban-team">
            <h2>Teams Members:</h2>
            <div className="kanban-members">
              {members.map((person, id) => (
                <button
                  key={person.name}
                  aria-label={"Filter by " + person.name}
                  aria-pressed={member === String(id)}
                  onClick={() => {
                    const next = pageParams(1);
                    if (member === String(id)) next.delete("member");
                    else next.set("member", String(id));
                    setParams(next);
                  }}
                >
                  <Portrait id={id} />
                </button>
              ))}
              <button
                className="kanban-icon"
                aria-label="Copy board link"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(location.href);
                    setShareMessage("Link copied");
                  } catch {
                    setShareMessage(
                      "Copy the address from your browser to share this board.",
                    );
                  }
                }}
              >
                <ShareIcon />
              </button>
            </div>
            {shareMessage && <small role="status">{shareMessage}</small>}
          </div>
        </header>
        <form
          className="kanban-filters"
          key={JSON.stringify([query, date])}
          onSubmit={(event) => {
            event.preventDefault();
            const values = new FormData(event.currentTarget);
            const next = pageParams(1);
            for (const field of ["q", "date"]) {
              const value = String(values.get(field) ?? "").trim();
              if (value) next.set(field, value);
              else next.delete(field);
            }
            setParams(next);
          }}
        >
          <label>
            <SearchIcon />
            <input
              type="search"
              name="q"
              defaultValue={query}
              aria-label="Search projects"
              placeholder="Search projects"
            />
          </label>
          <label>
            <CalendarIcon />
            <input
              type="date"
              name="date"
              aria-label="Project date"
              defaultValue={date}
            />
          </label>
          <button className="kanban-apply">
            <span className="kanban-icon">
              <FilterIcon />
            </span>
            Apply Filter
          </button>
        </form>
        <div className="kanban-frame">
          <div className="kanban-board">
            {columns.map((column) => (
              <section
                className="kanban-column"
                key={column}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  updateTask(event.dataTransfer.getData("text/plain"), {
                    column,
                  });
                }}
              >
                <header>
                  <h3>{column}</h3>
                  <details className="kanban-menu">
                    <summary aria-label={"Options for " + column}>
                      <MoreIcon />
                    </summary>
                    <button
                      onClick={(event) => {
                        event.currentTarget.closest("details")!.open = false;
                        setAdding(column);
                      }}
                    >
                      Add task
                    </button>
                  </details>
                </header>
                <div className="kanban-column-body">
                  {column === columns[0] && adding !== column && (
                    <button
                      className="kanban-add"
                      aria-label="Add task"
                      onClick={() => setAdding(column)}
                    >
                      <PlusIcon />
                    </button>
                  )}
                  {adding === column && (
                    <form
                      className="kanban-create"
                      onSubmit={(event) => {
                        event.preventDefault();
                        const title = String(
                          new FormData(event.currentTarget).get("title") ?? "",
                        ).trim();
                        if (!title) return;
                        setTasks((previous) => [
                          {
                            id: crypto.randomUUID(),
                            title,
                            column,
                            team: "Design Team",
                            date: date || "2021-04-12",
                            days: 1,
                            attachments: 0,
                            comments: 0,
                            members: [Number(member) || 0],
                          },
                          ...previous,
                        ]);
                        const next = pageParams(1);
                        next.delete("q");
                        setParams(next);
                        setAdding(null);
                      }}
                    >
                      <input
                        name="title"
                        required
                        autoFocus
                        aria-label="Task title"
                        placeholder="Task title"
                      />
                      <button>Add</button>
                      <button type="button" onClick={() => setAdding(null)}>
                        Cancel
                      </button>
                    </form>
                  )}
                  {visible
                    .filter((task) => task.column === column)
                    .map((task) => (
                      <article
                        className="kanban-task"
                        draggable
                        key={task.id}
                        onDragStart={(event) =>
                          event.dataTransfer.setData("text/plain", task.id)
                        }
                      >
                        <div className="kanban-title">
                          <strong>{task.title}</strong>
                          <span>
                            <ClockIcon aria-hidden="true" />
                            {task.days} Days
                          </span>
                        </div>
                        <p>
                          <Users />
                          {task.team}
                        </p>
                        <footer>
                          <span aria-label={task.attachments + " attachments"}>
                            <Paperclip />
                            {task.attachments}
                          </span>
                          <span aria-label={task.comments + " comments"}>
                            <MessageCircle />
                            {task.comments}
                          </span>
                          <details className="kanban-task-menu">
                            <summary
                              className="kanban-icon"
                              aria-label={"Manage " + task.title}
                            >
                              <PlusIcon />
                            </summary>
                            <div>
                              <label>
                                Move to
                                <Select
                                  value={column}
                                  onValueChange={(value) =>
                                    updateTask(task.id, {
                                      column: value as Column,
                                    })
                                  }
                                  options={columns}
                                />
                              </label>
                              {members.map((person, id) => (
                                <label key={person.name}>
                                  <input
                                    type="checkbox"
                                    checked={task.members.includes(id)}
                                    onChange={(event) =>
                                      updateTask(task.id, {
                                        members: event.target.checked
                                          ? [...task.members, id]
                                          : task.members.filter(
                                              (value) => value !== id,
                                            ),
                                      })
                                    }
                                  />
                                  {person.name}
                                </label>
                              ))}
                            </div>
                          </details>
                          <div className="kanban-members">
                            {task.members.map((id) => (
                              <Portrait id={id} key={id} />
                            ))}
                          </div>
                        </footer>
                      </article>
                    ))}
                </div>
              </section>
            ))}
          </div>
          {!filtered.length && <p role="status">No matching projects.</p>}
          {pages > 1 && (
            <nav className="kanban-pagination" aria-label="Board pages">
              {Array.from({ length: pages }, (_, index) => (
                <Link
                  key={index}
                  to={{ search: pageParams(index + 1).toString() }}
                  aria-current={page === index + 1 ? "page" : undefined}
                  aria-label={"Page " + (index + 1)}
                />
              ))}
            </nav>
          )}
        </div>
      </section>
    </div>
  );
}
