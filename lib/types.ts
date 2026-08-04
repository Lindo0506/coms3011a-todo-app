export type TaskStatus = "Todo" | "In-Progress" | "Complete";

export interface Task {
  id: number;
  title: string;
  description: string;
  due_date: string | null;
  topic: string;
  status: TaskStatus;
  archived: 0 | 1;
  archived_at: string | null;
  created_at: string;
  updated_at: string;
}

// Derived, never stored — see docs/DATABASE_DESIGN.md for why.
export interface TaskWithOverdue extends Task {
  overdue: boolean;
}

export type SortBy = "topic" | "status" | "due_date";

export interface CreateTaskInput {
  title: string;
  description?: string;
  due_date?: string | null;
  topic: string;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  due_date?: string | null;
  topic?: string;
  status?: TaskStatus;
}
