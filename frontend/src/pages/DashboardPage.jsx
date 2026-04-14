import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";

function DashboardPage() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const vulnerability = Math.floor(Math.random() * 100);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white/5 p-8 rounded-3xl text-center">
        <h1 className="text-3xl font-semibold">Dashboard</h1>

        <div className="mt-6 bg-slate-800 p-6 rounded-xl">
          <p className="text-sm text-slate-400">
            Institution Vulnerability
          </p>
          <p className="text-4xl font-bold text-cyan-400">
            {vulnerability}%
          </p>
        </div>

        <Link
          to="/predict"
          className="mt-6 block bg-cyan-500 px-6 py-3 rounded-xl text-black"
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