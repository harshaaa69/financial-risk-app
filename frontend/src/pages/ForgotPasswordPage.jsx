import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/client";

function ForgotPasswordPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    new_password: "",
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
      const res = await API.post("/auth/forgot-password", form);
      alert(res.data.message);
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.detail || "Password reset failed");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-10">
      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 p-8">
        <h1 className="mb-6 text-3xl font-semibold text-white">Forgot Password</h1>

        <form className="space-y-5" onSubmit={handleSubmit}>
          <input
            name="email"
            type="email"
            onChange={handleChange}
            placeholder="Registered Email"
            className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white outline-none"
          />

          <input
            name="new_password"
            type="password"
            onChange={handleChange}
            placeholder="New Password"
            className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-white outline-none"
          />

          <button className="w-full rounded-2xl bg-cyan-500 py-3 font-medium text-black">
            Reset Password
          </button>
        </form>

        <p className="mt-4 text-sm text-slate-400">
          Back to{" "}
          <Link to="/login" className="text-cyan-400">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;