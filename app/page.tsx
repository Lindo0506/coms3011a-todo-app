"use client";

import { useCallback, useEffect, useState } from "react";
import TaskForm from "../components/TaskForm";
import SortControls from "../components/SortControls";
import TaskList from "../components/TaskList";
import type { SortBy, TaskWithOverdue } from "../lib/types";

export default function HomePage() {
  const [tasks, setTasks] = useState<TaskWithOverdue[]>([]);
  const [sortBy, setSortBy] = useState<SortBy>("due_date");
  const [showArchived, setShowArchived] = useState(false);

  const load = useCallback(async () => {
    const res = await fetch(`/api/tasks?sort=${sortBy}&archived=${showArchived}`);
    const data = await res.json();
    setTasks(data.tasks);
  }, [sortBy, showArchived]);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <main>
      <div className="page-header">
        <h1>Todo</h1>
        <span className="local-badge">local &amp; offline</span>
      </div>
      <TaskForm onCreated={load} />
      <SortControls sortBy={sortBy} onChange={setSortBy} />
      <label style={{ display: "block", marginBottom: "1rem", fontSize: "0.85rem" }}>
        <input
          type="checkbox"
          checked={showArchived}
          onChange={(e) => setShowArchived(e.target.checked)}
        />{" "}
        Show archived
      </label>
      <TaskList tasks={tasks} sortBy={sortBy} onChanged={load} />
    </main>
  );
}
