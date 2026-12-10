// Single source of truth for the board's columns and the look of each option.

export const COLUMNS = [
  { id: "todo", title: "To Do" },
  { id: "inprogress", title: "In Progress" },
  { id: "done", title: "Done" },
];

export const PRIORITIES = {
  high: { label: "High", className: "bg-red-100 text-red-700" },
  medium: { label: "Medium", className: "bg-emerald-100 text-emerald-800" },
  low: { label: "Low", className: "bg-slate-200/70 text-slate-700" },
};

export const CARD_COLORS = {
  blue: "bg-sky-50",
  green: "bg-emerald-50",
  yellow: "bg-amber-50",
  red: "bg-rose-50",
};
