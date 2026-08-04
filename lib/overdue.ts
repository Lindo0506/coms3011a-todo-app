import type { Task } from "./types";

/**
 * A task is overdue if it has a due date in the past, is not archived, and
 * has not been marked Complete. This is deliberately NOT a stored column —
 * "overdue" changes on its own every midnight even if nobody touches the
 * row, so persisting it would let it go stale. Deriving it at read time
 * means it is always correct and there is nothing to keep in sync.
 */
export function isOverdue(task: Pick<Task, "due_date" | "status" | "archived">, now: Date = new Date()): boolean {
  if (!task.due_date) return false;
  if (task.archived) return false;
  if (task.status === "Complete") return false;

  const today = now.toISOString().slice(0, 10); // 'YYYY-MM-DD'
  return task.due_date < today;
}
