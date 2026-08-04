"use client";

import type { TaskStatus, TaskWithOverdue } from "../lib/types";

const STATUSES: TaskStatus[] = ["Todo", "In-Progress", "Complete"];

export default function TaskRow({
  task,
  onChanged,
}: {
  task: TaskWithOverdue;
  onChanged: () => void;
}) {
  async function handleStatusChange(status: TaskStatus) {
    await fetch(`/api/tasks/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    onChanged();
  }

  async function handleArchive() {
    await fetch(`/api/tasks/${task.id}`, { method: "PATCH" });
    onChanged();
  }

  return (
    <div className={`task-row${task.overdue ? " overdue" : ""}`}>
      <div className="task-main">
        <span className="task-title">
          {task.title}
          {task.overdue && <span className="overdue-badge">Overdue</span>}
        </span>
        <span className="task-meta">
          {task.topic}
          {task.due_date ? ` · due ${task.due_date}` : ""}
          {task.description ? ` · ${task.description}` : ""}
        </span>
      </div>

      <div className="task-actions">
        {!task.archived && (
          <>
            <select
              value={task.status}
              onChange={(e) => handleStatusChange(e.target.value as TaskStatus)}
            >
              {STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
            <button onClick={handleArchive} type="button">
              Archive
            </button>
          </>
        )}
        {!!task.archived && <span className="task-meta">Archived</span>}
      </div>
    </div>
  );
}
