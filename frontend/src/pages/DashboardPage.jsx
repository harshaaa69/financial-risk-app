import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function DashboardPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 px-6 text-white">
      <div className="rounded-3xl border border-white/10 bg-white/5 p-10 text-center w-full max-w-md">
        <h1 className="text-4xl font-semibold">Dashboard</h1>
        <p className="mt-3 text-slate-400">
          You are logged in successfully.
        </p>

        <Link
          to="/predict"
          className="mt-6 block bg-cyan-500 px-6 py-3 rounded-xl text-black font-medium"
        >
          Go to Prediction
        </Link>

        <button
          onClick={handleLogout}
          className="mt-4 w-full bg-red-500 py-2 rounded-xl"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default DashboardPage;