"use client";

import { useEffect, useRef, useState } from "react";
import { CARD_COLORS, COLUMNS, PRIORITIES } from "@/lib/constants";

const EMPTY_TASK = {
  title: "",
  description: "",
  priority: "medium",
  dueDate: "",
  color: "blue",
};

/*
  One modal for both creating and editing.
  - mode "create": shows a column picker, calls onSave(data, columnId)
  - mode "edit":   prefilled with `task`, also offers Delete
*/
export default function TaskModal({ mode, task, defaultColumn, onSave, onDelete, onClose }) {
  const [form, setForm] = useState(task ?? EMPTY_TASK);
  const [columnId, setColumnId] = useState(defaultColumn ?? "todo");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [error, setError] = useState("");
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    if (!title) {
      setError("Add a title to save the task.");
      titleRef.current?.focus();
      return;
    }
    onSave({ ...form, title, description: form.description.trim() }, columnId);
  };

  const isEdit = mode === "edit";
  const inputClass =
    "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100";

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <form
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="task-modal-title"
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      >
        <h2 id="task-modal-title" className="text-xl font-bold text-slate-900">
          {isEdit ? "Edit task" : "New task"}
        </h2>

        <div className="mt-5 space-y-4">
          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Title</span>
            <input
              ref={titleRef}
              value={form.title}
              onChange={(e) => {
                update("title")(e);
                setError("");
              }}
              maxLength={100}
              className={inputClass}
              placeholder="What needs to be done?"
            />
            {error && <span className="mt-1 block text-sm text-red-600">{error}</span>}
          </label>

          <label className="block">
            <span className="mb-1 block text-sm font-medium text-slate-700">Description</span>
            <textarea
              value={form.description}
              onChange={update("description")}
              rows={3}
              className={`${inputClass} resize-none`}
              placeholder="Optional details"
            />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-slate-700">Priority</span>
              <select value={form.priority} onChange={update("priority")} className={inputClass}>
                {Object.entries(PRIORITIES).map(([value, p]) => (
                  <option key={value} value={value}>{p.label}</option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-slate-700">Due date</span>
              <input type="date" value={form.dueDate} onChange={update("dueDate")} className={inputClass} />
            </label>
          </div>

          {!isEdit && (
            <label className="block">
              <span className="mb-1 block text-sm font-medium text-slate-700">Column</span>
              <select value={columnId} onChange={(e) => setColumnId(e.target.value)} className={inputClass}>
                {COLUMNS.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </label>
          )}

          <fieldset>
            <legend className="mb-1 text-sm font-medium text-slate-700">Card color</legend>
            <div className="flex gap-2">
              {Object.entries(CARD_COLORS).map(([name, bg]) => (
                <button
                  key={name}
                  type="button"
                  aria-label={name}
                  aria-pressed={form.color === name}
                  onClick={() => setForm({ ...form, color: name })}
                  className={`h-8 w-8 rounded-full border border-slate-300 ${bg} ${
                    form.color === name ? "ring-2 ring-blue-500 ring-offset-2" : ""
                  }`}
                />
              ))}
            </div>
          </fieldset>
        </div>

        <div className="mt-6 flex items-center gap-2">
          {isEdit &&
            (confirmDelete ? (
              <button type="button" onClick={onDelete} className="rounded-lg bg-red-600 px-3 py-2 text-sm font-medium text-white hover:bg-red-700">
                Confirm delete
              </button>
            ) : (
              <button type="button" onClick={() => setConfirmDelete(true)} className="rounded-lg px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50">
                Delete
              </button>
            ))}
          <div className="ml-auto flex gap-2">
            <button type="button" onClick={onClose} className="rounded-lg px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100">
              Cancel
            </button>
            <button type="submit" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
              {isEdit ? "Save changes" : "Create task"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
