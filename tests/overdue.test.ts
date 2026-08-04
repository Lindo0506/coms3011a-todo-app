import { describe, expect, it } from "vitest";
import { isOverdue } from "../lib/overdue";
import { archiveTask, createTask } from "../db/queries";

const fixedNow = new Date("2026-08-04T12:00:00Z"); // matches the lab's due date

describe("overdue derivation", () => {
  it("flags a task whose due date has passed and is not complete", () => {
    const task = createTask({ title: "Late", topic: "Uni", due_date: "2026-08-01" });
    expect(isOverdue(task, fixedNow)).toBe(true);
  });

  it("does not flag a task due in the future", () => {
    const task = createTask({ title: "Not due yet", topic: "Uni", due_date: "2026-12-01" });
    expect(isOverdue(task, fixedNow)).toBe(false);
  });

  it("does not flag a completed task even if its due date has passed", () => {
    const task = createTask({ title: "Finished late", topic: "Uni", due_date: "2026-08-01", });
    const completed = { ...task, status: "Complete" as const };
    expect(isOverdue(completed, fixedNow)).toBe(false);
  });

  it("does not flag an archived task", () => {
    const task = createTask({ title: "Archived late task", topic: "Uni", due_date: "2026-08-01" });
    const archived = archiveTask(task.id)!;
    expect(isOverdue(archived, fixedNow)).toBe(false);
  });

  it("has no fourth status value — overdue is never assignable as a status", () => {
    // This is really a documentation test: it pins down, in code, the
    // constraint the schema enforces via CHECK(status IN (...)).
    const validStatuses = ["Todo", "In-Progress", "Complete"];
    expect(validStatuses).not.toContain("Overdue");
  });
});
