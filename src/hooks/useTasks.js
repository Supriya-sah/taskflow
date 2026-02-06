import { useContext } from "react";
import { useTasks as useTasksFromContext } from "../context/TaskContext";

export const useTasks = () => useTasksFromContext();
