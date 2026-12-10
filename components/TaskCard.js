"use client";

import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { CARD_COLORS } from "@/lib/constants";
import { formatDueDate } from "@/lib/utils";
import PriorityBadge from "./PriorityBadge";

// Pure presentation: how a card looks. Used both in the list and in the drag overlay.
export function TaskCardView({ task, isOverlay = false }) {
  return (
    <div
      className={`rounded-xl p-4 text-left ${CARD_COLORS[task.color] ?? CARD_COLORS.blue} ${
        isOverlay ? "rotate-2 shadow-xl ring-1 ring-slate-300" : "shadow-sm"
      }`}
    >
      <h3 className="text-[17px] font-semibold leading-snug text-slate-900 break-words">
        {task.title}
      </h3>
      {task.description && (
        <p className="mt-1 line-clamp-2 text-sm text-slate-600 break-words">{task.description}</p>
      )}
      {task.dueDate && (
        <p className="mt-2 text-[15px] text-slate-600">{formatDueDate(task.dueDate)}</p>
      )}
      <div className="mt-3">
        <PriorityBadge priority={task.priority} />
      </div>
    </div>
  );
}

// Sortable wrapper: makes the card draggable and clickable (click = edit).
export default function TaskCard({ task, onEdit }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={() => onEdit(task.id)}
      onKeyDown={(e) => {
        // Let dnd-kit use Space for keyboard dragging; Enter opens the editor.
        if (e.key === "Enter" && !isDragging) {
          onEdit(task.id);
          return;
        }
        listeners?.onKeyDown?.(e);
      }}
      aria-label={`${task.title}. Press Enter to edit, Space to move.`}
      className={`cursor-grab rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-blue-500 active:cursor-grabbing ${
        isDragging ? "opacity-40" : ""
      }`}
    >
      <TaskCardView task={task} />
    </li>
  );
}
