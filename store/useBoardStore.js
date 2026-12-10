import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { arrayMove } from "@dnd-kit/sortable";
import { createId } from "@/lib/utils";
import { seedTasks, seedColumns } from "./seedData";

/*
  State shape (normalized):
    tasks:   { [taskId]: { id, title, description, priority, dueDate, color } }
    columns: { todo: [taskId, ...], inprogress: [...], done: [...] }

  Task details live in one place (tasks); the order of cards lives in columns.
  Moving a card only touches the id arrays, never the task objects.
*/

export const useBoardStore = create()(
  persist(
    (set, get) => ({
      tasks: seedTasks,
      columns: seedColumns,

      addTask: (columnId, data) => {
        const id = createId();
        set((state) => ({
          tasks: { ...state.tasks, [id]: { id, ...data } },
          columns: {
            ...state.columns,
            [columnId]: [...state.columns[columnId], id],
          },
        }));
      },

      updateTask: (id, data) =>
        set((state) => ({
          tasks: { ...state.tasks, [id]: { ...state.tasks[id], ...data } },
        })),

      deleteTask: (id) =>
        set((state) => {
          const { [id]: _removed, ...tasks } = state.tasks;
          const columns = {};
          for (const [colId, ids] of Object.entries(state.columns)) {
            columns[colId] = ids.filter((taskId) => taskId !== id);
          }
          return { tasks, columns };
        }),

      // Returns the column id a task (or column) id belongs to.
      findColumn: (id) => {
        const { columns } = get();
        if (id in columns) return id;
        return Object.keys(columns).find((colId) => columns[colId].includes(id));
      },

      // Move a task into another column at a given position.
      moveTask: (taskId, fromColumn, toColumn, toIndex) =>
        set((state) => {
          const from = state.columns[fromColumn].filter((id) => id !== taskId);
          const to = [...state.columns[toColumn]];
          to.splice(toIndex, 0, taskId);
          return {
            columns: { ...state.columns, [fromColumn]: from, [toColumn]: to },
          };
        }),

      // Reorder a task within the same column.
      reorderTask: (columnId, fromIndex, toIndex) =>
        set((state) => ({
          columns: {
            ...state.columns,
            [columnId]: arrayMove(state.columns[columnId], fromIndex, toIndex),
          },
        })),
    }),
    {
      name: "mini-trello-board", // LocalStorage key
      storage: createJSONStorage(() => localStorage),
      // Only save data, not functions.
      partialize: (state) => ({ tasks: state.tasks, columns: state.columns }),
      // We rehydrate manually after mount to avoid a server/client mismatch.
      skipHydration: true,
    }
  )
);
