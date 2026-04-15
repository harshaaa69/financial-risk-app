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
          <h2 className="text-3xl font-semibold text-white">Forgot Password</h2>

          <p className="mt-3 text-sm text-slate-400">
            Enter your registered email and set a new password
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
              <label className="mb-2 block text-sm text-slate-300">New Password</label>
              <input
                type="password"
                name="new_password"
                value={form.new_password}
                onChange={handleChange}
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-cyan-500 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
            >
              Reset Password
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-400">
            Back to{" "}
            <Link to="/login" className="text-cyan-400 hover:underline">
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ForgotPasswordPage;