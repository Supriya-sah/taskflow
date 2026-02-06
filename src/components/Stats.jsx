import { useTasks } from "../hooks/useTasks";

const Stats = () => {
  const { tasks } = useTasks();

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
      <div className="bg-white rounded-xl shadow p-4 text-center">
        <p className="text-sm text-gray-500">Total Tasks</p>
        <p className="text-2xl font-bold text-gray-900">{total}</p>
      </div>

      <div className="bg-green-50 rounded-xl shadow p-4 text-center">
        <p className="text-sm text-green-700">Completed</p>
        <p className="text-2xl font-bold text-green-800">{completed}</p>
      </div>

      <div className="bg-yellow-50 rounded-xl shadow p-4 text-center">
        <p className="text-sm text-yellow-700">Pending</p>
        <p className="text-2xl font-bold text-yellow-800">{pending}</p>
      </div>
    </div>
  );
};

export default Stats;
