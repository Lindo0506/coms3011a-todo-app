"use client";

import TaskRow from "./TaskRow";
import type { SortBy, TaskWithOverdue } from "../lib/types";

export default function TaskList({
  tasks,
  sortBy,
  onChanged,
}: {
  tasks: TaskWithOverdue[];
  sortBy: SortBy;
  onChanged: () => void;
}) {
  if (tasks.length === 0) {
    return <p className="empty-state">No tasks yet — add one above.</p>;
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskRow key={task.id} task={task} onChanged={onChanged} />
      ))}
    </div>
  );
}
