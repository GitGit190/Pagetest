import { useState } from "react";
import PlusIcon from "../../../assets/plus.svg?react";
import { Avatar } from "../../../component/Avatar";
import "./KanbanPage.css";

const columns = ["To Do task", "In Progress", "Completed"] as const;
type Column = (typeof columns)[number];

const team = ["Arda Cruz", "Alice Turner", "Max Novak"];

const initialTasks = [
  {
    id: "1",
    title: "Design new dashboard",
    owner: team[0],
    column: columns[0],
  },
  {
    id: "2",
    title: "Review user feedback",
    owner: team[1],
    column: columns[0],
  },
  {
    id: "3",
    title: "Build the component library",
    owner: team[2],
    column: columns[0],
  },
  {
    id: "4",
    title: "Update the calendar layout",
    owner: team[1],
    column: columns[1],
  },
  {
    id: "5",
    title: "Design the product list",
    owner: team[0],
    column: columns[1],
  },
  { id: "6", title: "Collect references", owner: team[2], column: columns[2] },
  {
    id: "7",
    title: "Map application routes",
    owner: team[0],
    column: columns[2],
  },
];

type Task = (typeof initialTasks)[number];

// Bảng công việc với bộ lọc thành viên và thao tác chuyển cột.
export default function KanbanPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [member, setMember] = useState("");
  const [filter, setFilter] = useState("");
  const [newTask, setNewTask] = useState("");

  function addTask() {
    const title = newTask.trim();
    if (!title) return;
    setTasks((previous) => [
      {
        id: crypto.randomUUID(),
        title,
        owner: filter || team[0],
        column: columns[0],
      },
      ...previous,
    ]);
    setNewTask("");
  }

  function move(id: string, column: Column) {
    setTasks((previous) =>
      previous.map((task) => (task.id === id ? { ...task, column } : task)),
    );
  }

  return (
    <div className="page-stack">
      <section className="page-panel kanban-panel">
        <header className="page-heading-row">
          <div>
            <h2 className="section-heading">Overview</h2>
            <p className="page-caption">Edit or modify all card as you want</p>
          </div>
          <form
            className="page-actions"
            onSubmit={(event) => {
              event.preventDefault();
              setFilter(member);
            }}
          >
            <label>
              Teams Members:
              <select
                className="page-input"
                value={member}
                onChange={(event) => setMember(event.target.value)}
              >
                <option value="">All members</option>
                {team.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </select>
            </label>
            <button className="page-button" type="submit">
              Apply Filter
            </button>
          </form>
        </header>
        <form
          className="page-heading-row"
          onSubmit={(event) => {
            event.preventDefault();
            addTask();
          }}
        >
          <input
            aria-label="New task title"
            placeholder="Task title"
            className="page-input kanban-new-task"
            value={newTask}
            onChange={(event) => setNewTask(event.target.value)}
          />
          <button
            type="submit"
            className="page-button"
            disabled={!newTask.trim()}
          >
            <PlusIcon aria-hidden="true" />
            Add task
          </button>
        </form>
        <div className="kanban-board">
          {columns.map((column) => {
            const cards = tasks.filter(
              (task) =>
                task.column === column && (!filter || task.owner === filter),
            );
            return (
              <section
                className="kanban-column"
                key={column}
                onDragOver={(event) => event.preventDefault()}
                onDrop={(event) => {
                  event.preventDefault();
                  move(event.dataTransfer.getData("text/plain"), column);
                }}
              >
                <h3 className="section-heading">
                  {column} <small>({cards.length})</small>
                </h3>
                {cards.map((task) => (
                  <article
                    className="surface-card kanban-task"
                    key={task.id}
                    draggable
                    onDragStart={(event) =>
                      event.dataTransfer.setData("text/plain", task.id)
                    }
                  >
                    <strong>{task.title}</strong>
                    <span className="kanban-owner">
                      <Avatar name={task.owner} />
                      {task.owner}
                    </span>
                    <select
                      className="page-input"
                      aria-label={"Move " + task.title}
                      value={column}
                      onChange={(event) =>
                        move(task.id, event.target.value as Column)
                      }
                    >
                      {columns.map((target) => (
                        <option key={target}>{target}</option>
                      ))}
                    </select>
                  </article>
                ))}
              </section>
            );
          })}
        </div>
      </section>
    </div>
  );
}
