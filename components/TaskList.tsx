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
    return (
      <p className="empty-state notice">
        WARNING!!!!No tasks yet.Type something in the box above to get started..
      </p>
    );
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskRow key={task.id} task={task} onChanged={onChanged} />
      ))}
    </div>
  );
}
