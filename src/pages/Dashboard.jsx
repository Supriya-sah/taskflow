import { useTasks } from "../hooks/useTasks";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import TaskFilters from "../components/TaskFilters";
import Stats from "../components/Stats";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const { loading, error } = useTasks();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-purple-100 p-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">Dashboard</h2>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      <p className="mt-2">Welcome, {user?.name}</p>

      <Stats />
      <TaskFilters />
      <TaskForm />

      {/* 🔹 LOADING */}
      {loading && (
        <p className="text-blue-600 mt-4">Loading tasks...</p>
      )}

      {/* 🔹 ERROR */}
      {error && (
        <p className="text-red-600 mt-4">{error}</p>
      )}

      <TaskList />
    </div>
  );
};

export default Dashboard;
