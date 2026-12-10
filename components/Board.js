"use client";

import { useCallback, useState } from "react";
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  closestCorners,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { COLUMNS } from "@/lib/constants";
import { useBoardStore } from "@/store/useBoardStore";
import { useHydration } from "@/store/useHydration";
import Column from "./Column";
import { TaskCardView } from "./TaskCard";
import TaskModal from "./TaskModal";

export default function Board() {
  const hydrated = useHydration();
  const tasks = useBoardStore((s) => s.tasks);
  const { addTask, updateTask, deleteTask, moveTask, reorderTask } = useBoardStore.getState();

  const [activeId, setActiveId] = useState(null); // card being dragged
  const [modal, setModal] = useState(null); // { mode: "create", columnId } | { mode: "edit", taskId }

  const sensors = useSensors(
    // Mouse: start dragging after moving 5px, so a plain click still opens the editor.
    useSensor(MouseSensor, { activationConstraint: { distance: 5 } }),
    // Touch: press and hold briefly, so the page can still scroll on phones.
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 6 } }),
    // Keyboard: Space to pick up / drop, arrows to move, Escape to cancel.
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
      keyboardCodes: { start: ["Space"], cancel: ["Escape"], end: ["Space"] },
    })
  );

  // Always read the latest columns from the store (avoids stale values mid-drag).
  const findColumn = (id) => useBoardStore.getState().findColumn(id);

  const handleDragStart = ({ active }) => setActiveId(active.id);

  // While dragging over another column, move the card there so the list updates live.
  const handleDragOver = ({ active, over }) => {
    if (!over) return;
    const from = findColumn(active.id);
    const to = findColumn(over.id);
    if (!from || !to || from === to) return;

    const targetIds = useBoardStore.getState().columns[to];
    const overIndex = targetIds.indexOf(over.id);
    const index = overIndex === -1 ? targetIds.length : overIndex;
    moveTask(active.id, from, to, index);
  };

  // On drop, finish reordering inside the column the card ended up in.
  const handleDragEnd = ({ active, over }) => {
    setActiveId(null);
    if (!over) return;
    const column = findColumn(active.id);
    if (!column || column !== findColumn(over.id)) return;

    const ids = useBoardStore.getState().columns[column];
    const from = ids.indexOf(active.id);
    const to = ids.indexOf(over.id);
    if (from !== to && to !== -1) reorderTask(column, from, to);
  };

  const closeModal = useCallback(() => setModal(null), []);

  const handleSave = (data, columnId) => {
    if (modal.mode === "create") addTask(columnId, data);
    else updateTask(modal.taskId, data);
    closeModal();
  };

  if (!hydrated) {
    return <div className="p-8 text-slate-500">Loading your board…</div>;
  }

  return (
    <div className="p-4 sm:p-8">
      <div className="mb-6 flex justify-end">
        <button
          type="button"
          onClick={() => setModal({ mode: "create", columnId: "todo" })}
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        >
          + New task
        </button>
      </div>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
        onDragCancel={() => setActiveId(null)}
      >
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {COLUMNS.map((column) => (
            <Column
              key={column.id}
              column={column}
              onAddTask={(columnId) => setModal({ mode: "create", columnId })}
              onEditTask={(taskId) => setModal({ mode: "edit", taskId })}
            />
          ))}
        </div>

        {/* A floating copy of the card that follows the pointer while dragging */}
        <DragOverlay>
          {activeId && tasks[activeId] ? <TaskCardView task={tasks[activeId]} isOverlay /> : null}
        </DragOverlay>
      </DndContext>

      {modal && (
        <TaskModal
          mode={modal.mode}
          task={modal.mode === "edit" ? tasks[modal.taskId] : null}
          defaultColumn={modal.columnId}
          onSave={handleSave}
          onDelete={() => {
            deleteTask(modal.taskId);
            closeModal();
          }}
          onClose={closeModal}
        />
      )}
    </div>
  );
}
