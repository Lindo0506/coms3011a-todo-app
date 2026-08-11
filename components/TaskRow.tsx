"use client";

import { useState } from "react";
import type { TaskStatus, TaskWithOverdue } from "../lib/types";

const STATUSES: TaskStatus[] = ["Todo", "In-Progress", "Complete"];

// Matches the .task-row.removing opacity/transform transition duration in
// globals.css — the row visually fades out before the parent's refetch
// actually removes it from the list.
const ARCHIVE_ANIMATION_MS = 250;

export default function TaskRow({
  task,
  onChanged,
}: {
  task: TaskWithOverdue;
  onChanged: () => void;
}) {
  const [removing, setRemoving] = useState(false);

  async function handleStatusChange(status: TaskStatus) {
    await fetch(`/api/tasks/${task.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    onChanged();
  }

  async function handleArchive() {
    setRemoving(true);
    await fetch(`/api/tasks/${task.id}`, { method: "PATCH" });
    setTimeout(onChanged, ARCHIVE_ANIMATION_MS);
  }

  return (
    <div className={`task-row${task.overdue ? " overdue" : ""}${removing ? " removing" : ""}`}>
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
