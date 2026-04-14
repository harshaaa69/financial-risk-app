import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/client";
import { useAuth } from "../context/AuthContext";

function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    username: "",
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
      const res = await API.post("/auth/register", form);

      login(res.data.access_token);

      navigate("/dashboard");
    } catch (err) {
      alert(err.response?.data?.detail || "Registration failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8">
        <h1 className="text-3xl font-semibold text-white mb-6">
          Create Admin Account
        </h1>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <input
            name="username"
            onChange={handleChange}
            placeholder="Username"
            className="w-full rounded-2xl px-4 py-3 bg-slate-900 text-white"
          />

          <input
            name="email"
            type="email"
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
            Register
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-400">
          Already have an account?{" "}
          <Link to="/login" className="text-cyan-400">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default RegisterPage;