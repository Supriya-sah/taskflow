import { useState } from "react";
import { useTasks } from "../hooks/useTasks";

const TaskForm = () => {
  const [title, setTitle] = useState("");
  const { addTask, loading } = useTasks();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    addTask(title);
    setTitle("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 bg-white p-4 rounded-lg shadow flex gap-4"
    >
      <input
        type="text"
        placeholder="Enter task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
        disabled={loading}
      />

      <button
        type="submit"
        disabled={loading}
        className="bg-purple-600 text-white px-6 py-2 rounded font-semibold hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Adding..." : "Add Task"}
      </button>
    </form>
  );
};

export default TaskForm;
