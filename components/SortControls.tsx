"use client";

import type { SortBy } from "../lib/types";

const OPTIONS: { value: SortBy; label: string }[] = [
  { value: "due_date", label: "Due date" },
  { value: "topic", label: "Topic" },
  { value: "status", label: "Status" },
];

export default function SortControls({
  sortBy,
  onChange,
}: {
  sortBy: SortBy;
  onChange: (sort: SortBy) => void;
}) {
  return (
    <div className="sort-controls">
      {OPTIONS.map((opt) => (
        <button
          key={opt.value}
          className={opt.value === sortBy ? "active" : ""}
          onClick={() => onChange(opt.value)}
          type="button"
        >
          Sort: {opt.label}
        </button>
      ))}
    </div>
  );
}
