// Sample tasks shown the very first time the app opens (before anything is saved).

export const seedTasks = {
  t1: { id: "t1", title: "Design new homepage", description: "Hero, features and footer sections.", priority: "high", dueDate: "2026-06-15", color: "blue" },
  t2: { id: "t2", title: "Prepare presentation", description: "", priority: "medium", dueDate: "2026-06-18", color: "green" },
  t3: { id: "t3", title: "Update user onboarding", description: "", priority: "low", dueDate: "2026-06-20", color: "yellow" },
  t4: { id: "t4", title: "Develop login feature", description: "", priority: "high", dueDate: "2026-06-12", color: "yellow" },
  t5: { id: "t5", title: "Fix bug #482", description: "Sidebar overlaps content on small screens.", priority: "high", dueDate: "2026-06-14", color: "red" },
  t6: { id: "t6", title: "Create dashboards", description: "", priority: "medium", dueDate: "2026-06-10", color: "green" },
  t7: { id: "t7", title: "Update user profile", description: "", priority: "low", dueDate: "2026-06-08", color: "blue" },
  t8: { id: "t8", title: "Organize files", description: "", priority: "low", dueDate: "2026-06-07", color: "yellow" },
};

export const seedColumns = {
  todo: ["t1", "t2", "t3"],
  inprogress: ["t4", "t5"],
  done: ["t6", "t7", "t8"],
};
