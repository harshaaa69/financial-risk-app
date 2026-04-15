import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/client";
import { useAuth } from "../context/AuthContext";

function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", form);

      login(res.data.access_token);
      localStorage.setItem("admin_email", res.data.email);
      localStorage.setItem("admin_username", res.data.username);
      localStorage.setItem("bank_name", res.data.bank_name);
      localStorage.setItem("branch_name", res.data.branch_name);

      const statusRes = await API.get("/upload/dataset-status", {
        headers: {
          "x-user-email": res.data.email,
        },
      });

      if (statusRes.data.dataset_available) {
        navigate("/dashboard");
      } else {
        navigate("/upload-dataset");
      }
    } catch (error) {
      alert(error.response?.data?.detail || "Invalid credentials");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
          >
            ← Back to Home
          </Link>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
          <h2 className="text-3xl font-semibold text-white">Admin Login</h2>

          <p className="mt-3 text-sm text-slate-400">
            Login to access your financial risk dashboard
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm text-slate-300">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-cyan-500 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
            >
              Login
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-400">
            Don&apos;t have an account?{" "}
            <Link to="/register" className="text-cyan-400 hover:underline">
              Register
            </Link>
          </p>

          <p className="mt-3 text-sm text-slate-400">
            Forgot password?{" "}
            <Link to="/forgot-password" className="text-cyan-400 hover:underline">
              Reset here
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;