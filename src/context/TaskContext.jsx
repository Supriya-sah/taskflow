import { createContext, useContext, useEffect, useState } from "react";
import {
  fetchTasks,
  createTask,
  deleteTaskApi,
  toggleTaskApi,
} from "../services/api";

const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  // 🔹 NEW STATES
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // 🔹 FETCH TASKS
  useEffect(() => {
    const loadTasks = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchTasks();
        setTasks(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  // 🔹 ADD TASK
  const addTask = async (title) => {
    try {
      setLoading(true);
      const newTask = await createTask(title);
      setTasks((prev) => [...prev, newTask]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 DELETE TASK
  const deleteTask = async (id) => {
    try {
      setLoading(true);
      await deleteTaskApi(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 TOGGLE TASK
  const toggleTask = async (id) => {
    try {
      setLoading(true);
      const task = tasks.find((t) => t.id === id);
      const updated = await toggleTaskApi(task);

      setTasks((prev) =>
        prev.map((t) => (t.id === id ? updated : t))
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // 🔹 FILTERED TASKS
  const filteredTasks =
    filter === "completed"
      ? tasks.filter((t) => t.completed)
      : filter === "pending"
      ? tasks.filter((t) => !t.completed)
      : tasks;

  return (
    <TaskContext.Provider
      value={{
        tasks: filteredTasks,
        filter,
        setFilter,
        addTask,
        deleteTask,
        toggleTask,
        loading,
        error,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);
