import { useTasks } from "../hooks/useTasks";
import TaskItem from "./TaskItem";

const TaskList = () => {
  const { tasks, loading, error } = useTasks();

  if (loading)
    return <p className="text-gray-500 mt-4">Loading tasks...</p>;

  if (error)
    return <p className="text-red-600 mt-4">{error}</p>;

  if (tasks.length === 0)
    return <p className="text-gray-400 mt-4">No tasks yet</p>;

  return (
    <ul className="space-y-2 mt-4">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} />
      ))}
    </ul>
  );
};

export default TaskList;
