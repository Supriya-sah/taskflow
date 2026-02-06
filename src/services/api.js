const BASE_URL = "http://localhost:4000/tasks";

// GET all tasks
export const fetchTasks = async () => {
  const res = await fetch(BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch tasks");
  return res.json();
};

// ADD task
export const createTask = async (title) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title,
      completed: false,
    }),
  });

  if (!res.ok) throw new Error("Failed to add task");
  return res.json();
};

// DELETE task
export const deleteTaskApi = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Failed to delete task");
};

// TOGGLE task
export const toggleTaskApi = async (task) => {
  const res = await fetch(`${BASE_URL}/${task.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      completed: !task.completed,
    }),
  });

  if (!res.ok) throw new Error("Failed to update task");
  return res.json();
};
