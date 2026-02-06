import { useTasks } from "../hooks/useTasks";

const TaskFilters = () => {
  const { filter, setFilter } = useTasks();

  const baseBtn =
    "px-4 py-2 rounded-md text-sm font-medium transition";
  const activeBtn =
    "bg-indigo-600 text-white cursor-default";
  const inactiveBtn =
    "bg-gray-100 text-gray-700 hover:bg-gray-200";

  return (
    <div className="flex gap-3 my-6">
      <button
        onClick={() => setFilter("all")}
        disabled={filter === "all"}
        className={`${baseBtn} ${
          filter === "all" ? activeBtn : inactiveBtn
        }`}
      >
        All
      </button>

      <button
        onClick={() => setFilter("completed")}
        disabled={filter === "completed"}
        className={`${baseBtn} ${
          filter === "completed" ? activeBtn : inactiveBtn
        }`}
      >
        Completed
      </button>

      <button
        onClick={() => setFilter("pending")}
        disabled={filter === "pending"}
        className={`${baseBtn} ${
          filter === "pending" ? activeBtn : inactiveBtn
        }`}
      >
        Pending
      </button>
    </div>
  );
};

export default TaskFilters;
