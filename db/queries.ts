import { getDb } from "./client";
import { isOverdue } from "../lib/overdue";
import type { CreateTaskInput, SortBy, Task, TaskWithOverdue, UpdateTaskInput } from "../lib/types";

function attachOverdue(task: Task): TaskWithOverdue {
  return { ...task, overdue: isOverdue(task) };
}

// SQL ORDER BY clauses per sort option. Status gets an explicit CASE so it
// sorts by workflow order (Todo -> In-Progress -> Complete) rather than
// alphabetically, which would put Complete before In-Progress.
const ORDER_CLAUSES: Record<SortBy, string> = {
  topic: "topic COLLATE NOCASE ASC, due_date IS NULL, due_date ASC",
  status: `CASE status
             WHEN 'Todo' THEN 0
             WHEN 'In-Progress' THEN 1
             WHEN 'Complete' THEN 2
           END ASC, due_date IS NULL, due_date ASC`,
  due_date: "due_date IS NULL, due_date ASC, topic COLLATE NOCASE ASC",
};

export function listTasks(options: { sortBy?: SortBy; includeArchived?: boolean } = {}): TaskWithOverdue[] {
  const { sortBy = "due_date", includeArchived = false } = options;
  const db = getDb();

  const where = includeArchived ? "" : "WHERE archived = 0";
  const order = ORDER_CLAUSES[sortBy];

  const rows = db.prepare(`SELECT * FROM tasks ${where} ORDER BY ${order}`).all() as Task[];
  return rows.map(attachOverdue);
}

export function getTask(id: number): TaskWithOverdue | undefined {
  const db = getDb();
  const row = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id) as Task | undefined;
  return row ? attachOverdue(row) : undefined;
}

export function createTask(input: CreateTaskInput): TaskWithOverdue {
  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO tasks (title, description, due_date, topic)
       VALUES (@title, @description, @due_date, @topic)`
    )
    .run({
      title: input.title,
      description: input.description ?? "",
      due_date: input.due_date ?? null,
      topic: input.topic,
    });

  return getTask(Number(result.lastInsertRowid))!;
}

export function updateTask(id: number, input: UpdateTaskInput): TaskWithOverdue | undefined {
  const db = getDb();
  const existing = getTask(id);
  if (!existing) return undefined;

  db.prepare(
    `UPDATE tasks
     SET title = @title,
         description = @description,
         due_date = @due_date,
         topic = @topic,
         status = @status,
         updated_at = datetime('now')
     WHERE id = @id`
  ).run({
    id,
    title: input.title ?? existing.title,
    description: input.description ?? existing.description,
    due_date: input.due_date !== undefined ? input.due_date : existing.due_date,
    topic: input.topic ?? existing.topic,
    status: input.status ?? existing.status,
  });

  return getTask(id);
}

// Tasks are never deleted, only flagged — this is what "archive, don't
// delete" means at the schema level. archived_at records when, for display
// or future auditing, but nothing reads it to decide behaviour today.
export function archiveTask(id: number): TaskWithOverdue | undefined {
  const db = getDb();
  const existing = getTask(id);
  if (!existing) return undefined;

  db.prepare(
    `UPDATE tasks
     SET archived = 1, archived_at = datetime('now'), updated_at = datetime('now')
     WHERE id = ?`
  ).run(id);

  return getTask(id);
}
