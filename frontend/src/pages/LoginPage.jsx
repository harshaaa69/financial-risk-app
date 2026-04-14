import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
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

      navigate("/dashboard");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8">
        <h1 className="text-3xl font-semibold text-white mb-6">
          Admin Login
        </h1>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <input
            name="email"
            onChange={handleChange}
            placeholder="Email"
            className="w-full rounded-2xl px-4 py-3 bg-slate-900 text-white"
          />

          <input
            name="password"
            type="password"
            onChange={handleChange}
            placeholder="Password"
            className="w-full rounded-2xl px-4 py-3 bg-slate-900 text-white"
          />

          <button className="w-full bg-cyan-500 py-3 rounded-2xl text-black">
            Login
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-400">
          No account?{" "}
          <Link to="/register" className="text-cyan-400">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;