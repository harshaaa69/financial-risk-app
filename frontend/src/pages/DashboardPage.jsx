import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function DashboardPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center">
        <h1 className="text-4xl font-semibold text-white">Dashboard</h1>
        <p className="mt-3 text-slate-400">You are logged in.</p>

        <button
          onClick={handleLogout}
          className="mt-6 px-6 py-2 bg-red-500 rounded-xl text-white"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default DashboardPage;