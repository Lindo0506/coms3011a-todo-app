import { NextRequest, NextResponse } from "next/server";
import { createTask, listTasks } from "../../../db/queries";
import type { SortBy } from "../../../lib/types";

const VALID_SORTS: SortBy[] = ["topic", "status", "due_date"];

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const sortParam = searchParams.get("sort");
  const sortBy = VALID_SORTS.includes(sortParam as SortBy) ? (sortParam as SortBy) : "due_date";
  const includeArchived = searchParams.get("archived") === "true";

  const tasks = listTasks({ sortBy, includeArchived });
  return NextResponse.json({ tasks });
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  if (!body.title || !body.topic) {
    return NextResponse.json({ error: "title and topic are required" }, { status: 400 });
  }

  const task = createTask({
    title: body.title,
    description: body.description,
    due_date: body.due_date ?? null,
    topic: body.topic,
  });

  return NextResponse.json({ task }, { status: 201 });
}
