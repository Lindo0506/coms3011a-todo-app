import { describe, expect, it } from "vitest";
import { createTask, getTask, listTasks, updateTask } from "../db/queries";

describe("creating and reading tasks", () => {
  it("creates a task with all four required fields and returns it with defaults", () => {
    const task = createTask({
      title: "Write COMS3011A report",
      description: "Cover the three doc sections",
      due_date: "2026-08-01",
      topic: "Coursework",
    });

    expect(task.title).toBe("Write COMS3011A report");
    expect(task.due_date).toBe("2026-08-01");
    expect(task.topic).toBe("Coursework");
    expect(task.status).toBe("Todo"); // default status for a new task
    expect(task.archived).toBe(0);
  });

  it("persists an edit so a fresh read reflects the change", () => {
    const created = createTask({ title: "Draft", topic: "Uni" });

    updateTask(created.id, { title: "Draft v2", status: "In-Progress" });

    const reloaded = getTask(created.id);
    expect(reloaded?.title).toBe("Draft v2");
    expect(reloaded?.status).toBe("In-Progress");
  });
});

describe("listing and sorting", () => {
  it("sorts by topic, by status, and by due date on request", () => {
    createTask({ title: "A", topic: "Zeta", due_date: "2026-09-01" });
    createTask({ title: "B", topic: "Alpha", due_date: "2026-08-01" });
    const c = createTask({ title: "C", topic: "Alpha", due_date: "2026-08-15" });
    updateTask(c.id, { status: "Complete" });

    const byTopic = listTasks({ sortBy: "topic" });
    expect(byTopic.map((t) => t.topic)).toEqual(["Alpha", "Alpha", "Zeta"]);

    const byStatus = listTasks({ sortBy: "status" });
    expect(byStatus[byStatus.length - 1].status).toBe("Complete");

    const byDueDate = listTasks({ sortBy: "due_date" });
    expect(byDueDate.map((t) => t.due_date)).toEqual(["2026-08-01", "2026-08-15", "2026-09-01"]);
  });
});
