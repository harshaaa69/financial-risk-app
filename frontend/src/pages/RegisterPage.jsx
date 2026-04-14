import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/client";
import { useAuth } from "../context/AuthContext";

function RegisterPage() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    bank_name: "",
    branch_name: "",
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
      localStorage.setItem("admin_email", res.data.email);
      localStorage.setItem("admin_username", res.data.username);
      localStorage.setItem("bank_name", res.data.bank_name);
      localStorage.setItem("branch_name", res.data.branch_name);

      navigate("/dashboard");
    } catch (error) {
      alert(error.response?.data?.detail || "Registration failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-10">
      <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-white/5 p-8">
        <h1 className="mb-6 text-3xl font-semibold text-white">Create Admin Account</h1>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <input
            name="username"
            onChange={handleChange}
            placeholder="Username"
            className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white outline-none"
          />

          <input
            name="email"
            type="email"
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

          <input
            name="bank_name"
            onChange={handleChange}
            placeholder="Bank Name"
            className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white outline-none"
          />

          <input
            name="branch_name"
            onChange={handleChange}
            placeholder="Branch Name"
            className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white outline-none"
          />

          <button className="w-full rounded-2xl bg-cyan-500 py-3 font-medium text-black">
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