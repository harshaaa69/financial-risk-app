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

      navigate("/dashboard");
    } catch (error) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-10">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8">
        <h1 className="mb-6 text-3xl font-semibold text-white">Admin Login</h1>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <input
            name="email"
            onChange={handleChange}
            placeholder="Email"
            className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white outline-none"
          />

          <input
            name="password"
            type="password"
            onChange={handleChange}
            placeholder="Password"
            className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white outline-none"
          />

          <button className="w-full rounded-2xl bg-cyan-500 py-3 font-medium text-black">
            Login
          </button>
        </form>

        <div className="mt-4 flex items-center justify-between text-sm">
          <Link to="/register" className="text-cyan-400">
            Register
          </Link>
          <Link to="/forgot-password" className="text-slate-400 hover:text-cyan-400">
            Forgot password?
          </Link>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;