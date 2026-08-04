import { NextRequest, NextResponse } from "next/server";
import { archiveTask, getTask, updateTask } from "../../../../db/queries";

function parseId(idParam: string): number | null {
  const id = Number(idParam);
  return Number.isInteger(id) ? id : null;
}

export async function GET(_request: NextRequest, { params }: { params: { id: string } }) {
  const id = parseId(params.id);
  if (id === null) return NextResponse.json({ error: "invalid id" }, { status: 400 });

  const task = getTask(id);
  if (!task) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json({ task });
}

export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  const id = parseId(params.id);
  if (id === null) return NextResponse.json({ error: "invalid id" }, { status: 400 });

  const body = await request.json();
  const task = updateTask(id, {
    title: body.title,
    description: body.description,
    due_date: body.due_date,
    topic: body.topic,
    status: body.status,
  });

  if (!task) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json({ task });
}

// Archiving is a distinct, single-purpose action rather than an edit —
// PATCH here only ever archives. There is deliberately no unarchive or
// delete endpoint: the brief requires tasks stay viewable forever.
export async function PATCH(_request: NextRequest, { params }: { params: { id: string } }) {
  const id = parseId(params.id);
  if (id === null) return NextResponse.json({ error: "invalid id" }, { status: 400 });

  const task = archiveTask(id);
  if (!task) return NextResponse.json({ error: "not found" }, { status: 404 });
  return NextResponse.json({ task });
}
