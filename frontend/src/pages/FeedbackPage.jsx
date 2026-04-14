import { MessageSquareText, Send, Star } from "lucide-react";
import { useState } from "react";
import AppLayout from "../components/layout/AppLayout";

function FeedbackPage() {
  const adminUsername = localStorage.getItem("admin_username") || "Admin";
  const bankName = localStorage.getItem("bank_name") || "Bank Not Set";

  const [form, setForm] = useState({
    category: "General",
    rating: "5",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const recentFeedback = [
    {
      category: "Prediction",
      rating: 4,
      subject: "Prediction output clarity",
      message: "The explanation section is useful, but it can include a more detailed recommendation summary.",
      date: "Today",
    },
    {
      category: "Dashboard",
      rating: 5,
      subject: "Dashboard experience",
      message: "The dashboard layout feels clean and provides a strong overview of risk insights.",
      date: "Yesterday",
    },
  ];

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setForm({
      category: "General",
      rating: "5",
      subject: "",
      message: "",
    });
  };

  return (
    <AppLayout
      title="Feedback Center"
      subtitle="Share platform feedback, improvement suggestions, usability issues, or dashboard experience notes from your admin workspace."
    >
      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-cyan-500/15 p-3 text-cyan-400">
              <MessageSquareText size={22} />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                Admin Feedback
              </p>
              <h3 className="text-2xl font-semibold text-white">Submit Your Feedback</h3>
            </div>
          </div>

          <p className="mt-5 text-sm leading-7 text-slate-400">
            Your feedback helps improve prediction quality, dashboard usability, analytics interpretation, and overall banking workflow experience for the admin portal.
          </p>

          <div className="mt-6 rounded-3xl border border-white/10 bg-slate-900/70 p-5">
            <p className="text-sm text-slate-400">Logged in Admin</p>
            <p className="mt-2 text-lg font-semibold text-white">{adminUsername}</p>
            <p className="mt-1 text-sm text-cyan-400">{bankName}</p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-slate-300">Category</label>
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
                >
                  <option>General</option>
                  <option>Dashboard</option>
                  <option>Prediction</option>
                  <option>Analytics</option>
                  <option>Profile</option>
                  <option>Performance</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">Rating</label>
                <select
                  name="rating"
                  value={form.rating}
                  onChange={handleChange}
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
                >
                  <option value="5">5 - Excellent</option>
                  <option value="4">4 - Good</option>
                  <option value="3">3 - Average</option>
                  <option value="2">2 - Poor</option>
                  <option value="1">1 - Very Poor</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">Subject</label>
              <input
                name="subject"
                value={form.subject}
                onChange={handleChange}
                placeholder="Enter feedback subject"
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="6"
                placeholder="Share your feedback or suggestion"
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none"
              />
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-500 px-4 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
            >
              <Send size={18} />
              Submit Feedback
            </button>
          </form>

          {submitted && (
            <div className="mt-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
              Feedback submitted successfully.
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
            <h3 className="text-2xl font-semibold text-white">Feedback Guidelines</h3>
            <div className="mt-6 grid gap-4">
              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-lg font-medium text-white">Be Specific</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Mention which page, feature, or workflow you are referring to so future changes can be more accurate.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-lg font-medium text-white">Describe the Impact</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Explain how the issue affects decision making, prediction understanding, or dashboard usability.
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-lg font-medium text-white">Suggest Improvements</p>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Useful feedback often includes an idea for how charts, forms, or risk explanations could be clearer.
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
            <h3 className="text-2xl font-semibold text-white">Recent Feedback Snapshot</h3>

            <div className="mt-6 space-y-4">
              {recentFeedback.map((item, index) => (
                <div
                  key={index}
                  className="rounded-3xl border border-white/10 bg-slate-900/70 p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm text-cyan-400">{item.category}</p>
                      <p className="mt-1 text-lg font-medium text-white">{item.subject}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex justify-end gap-1 text-amber-300">
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" />
                        ))}
                      </div>
                      <p className="mt-2 text-xs text-slate-500">{item.date}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-6 text-slate-400">{item.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}

export default FeedbackPage;