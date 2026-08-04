import { describe, expect, it } from "vitest";
import { archiveTask, createTask, getTask, listTasks } from "../db/queries";

describe("archiving", () => {
  it("removes a task from the active list but keeps it retrievable by id", () => {
    const task = createTask({ title: "Old task", topic: "Uni" });

    archiveTask(task.id);

    const active = listTasks(); // default: archived excluded
    expect(active.find((t) => t.id === task.id)).toBeUndefined();

    const stillViewable = getTask(task.id);
    expect(stillViewable).toBeDefined();
    expect(stillViewable?.archived).toBe(1);
  });

  it("never deletes the row — the archived task still appears when explicitly included", () => {
    const task = createTask({ title: "Old task", topic: "Uni" });
    archiveTask(task.id);

    const all = listTasks({ includeArchived: true });
    expect(all.some((t) => t.id === task.id)).toBe(true);
  });
});
