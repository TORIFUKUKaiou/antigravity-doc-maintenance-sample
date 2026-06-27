let nextId = 3;

export const tasks = [
  {
    id: 1,
    title: "仕様書に闘魂を注入する",
    status: "todo",
    priority: "high",
    dueDate: "2026-07-01"
  },
  {
    id: 2,
    title: "Antigravity SDKへの一歩を踏み出す",
    status: "done",
    priority: "medium",
    dueDate: "2026-07-03"
  }
];

export function listTasks({ status } = {}) {
  if (!status) return tasks;
  return tasks.filter((task) => task.status === status);
}

export function createTask({ title, priority = "medium", dueDate = null }) {
  if (!title || title.trim() === "") {
    throw new Error("title is required");
  }

  const task = {
    id: nextId++,
    title,
    status: "todo",
    priority,
    dueDate
  };

  tasks.push(task);
  return task;
}

export function completeTask(id) {
  const task = tasks.find((item) => item.id === Number(id));

  if (!task) {
    return null;
  }

  task.status = "done";
  return task;
}
