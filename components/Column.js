"use client";

import { useDroppable } from "@dnd-kit/core";
import { SortableContext, verticalListSortingStrategy } from "@dnd-kit/sortable";
import { useBoardStore } from "@/store/useBoardStore";
import TaskCard from "./TaskCard";

export default function Column({ column, onAddTask, onEditTask }) {
  const taskIds = useBoardStore((s) => s.columns[column.id]);
  const tasks = useBoardStore((s) => s.tasks);

  // Makes the column itself a drop target, so empty columns accept cards.
  const { setNodeRef, isOver } = useDroppable({ id: column.id });

  return (
    <section className="flex flex-col">
      <div className="mb-3 flex items-baseline justify-between px-1">
        <h2 className="text-xl font-bold text-slate-900">{column.title}</h2>
        <span className="text-sm text-slate-500">{taskIds.length}</span>
      </div>

      <div
        className={`flex flex-1 flex-col rounded-2xl bg-white p-3 shadow-sm transition-colors sm:p-4 ${
          isOver ? "bg-blue-50/60 ring-2 ring-blue-200" : ""
        }`}
      >
        <SortableContext items={taskIds} strategy={verticalListSortingStrategy}>
          <ul ref={setNodeRef} className="flex min-h-24 flex-1 flex-col gap-3">
            {taskIds.map((id) => (
              <TaskCard key={id} task={tasks[id]} onEdit={onEditTask} />
            ))}
            {taskIds.length === 0 && (
              <li className="grid flex-1 place-items-center rounded-xl border-2 border-dashed border-slate-200 p-4 text-sm text-slate-400">
                Drop a task here
              </li>
            )}
          </ul>
        </SortableContext>

        <button
          type="button"
          onClick={() => onAddTask(column.id)}
          className="mt-3 rounded-xl px-3 py-2 text-left text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-blue-500"
        >
          + Add task
        </button>
      </div>
    </section>
  );
}
