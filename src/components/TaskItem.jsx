import { useTasks } from "../hooks/useTasks";

const TaskItem = ({ task }) => {
  const { deleteTask, toggleTask } = useTasks();

  return (
    <li
      className="flex items-center justify-between bg-white rounded-lg 
                 shadow-sm p-3 mb-3 border border-gray-200"
    >
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => toggleTask(task.id)}
          className="w-4 h-4 accent-indigo-600 cursor-pointer"
        />

        <span
          className={`text-gray-700 ${
            task.completed ? "line-through text-gray-400" : ""
          }`}
        >
          {task.title}
        </span>
      </div>

      <button
        onClick={() => deleteTask(task.id)}
        className="text-red-500 hover:text-red-700 
                   transition text-lg"
        title="Delete task"
      >
        ❌
      </button>
    </li>
  );
};

export default TaskItem;
