import { PRIORITIES } from "@/lib/constants";

export default function PriorityBadge({ priority }) {
  const p = PRIORITIES[priority] ?? PRIORITIES.medium;
  return (
    <span className={`inline-block rounded-md px-2.5 py-1 text-sm font-medium ${p.className}`}>
      {p.label}
    </span>
  );
}
