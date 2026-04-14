import { Activity, AlertTriangle, BadgeDollarSign, BarChart3, ShieldAlert, Users } from "lucide-react";
import AppLayout from "../components/layout/AppLayout";

function DashboardPage() {
  const adminEmail = localStorage.getItem("admin_email") || "admin@risksystem.com";

  const statCards = [
    {
      label: "Total Customers Analysed",
      value: "1,284",
      icon: Users,
      note: "Active portfolio records",
    },
    {
      label: "High Risk Profiles",
      value: "318",
      icon: ShieldAlert,
      note: "Require immediate review",
    },
    {
      label: "Average Default Probability",
      value: "42%",
      icon: Activity,
      note: "Across recent assessments",
    },
    {
      label: "Institution Vulnerability",
      value: "67%",
      icon: AlertTriangle,
      note: "Moderate to high exposure",
    },
  ];

  const riskData = [
    { label: "Low Risk", value: 46, color: "bg-emerald-400" },
    { label: "Medium Risk", value: 29, color: "bg-amber-400" },
    { label: "High Risk", value: 25, color: "bg-red-400" },
  ];

  const recentPredictions = [
    { customer: "CUST-1042", level: "High", probability: "0.78", decision: "Manual review" },
    { customer: "CUST-1043", level: "Low", probability: "0.14", decision: "Safe profile" },
    { customer: "CUST-1044", level: "Medium", probability: "0.48", decision: "Caution" },
    { customer: "CUST-1045", level: "High", probability: "0.82", decision: "Reject / review" },
  ];

  return (
    <AppLayout
      title="Admin Control Dashboard"
      subtitle="Monitor institution health, review risk indicators, and track recent financial risk predictions from one central workspace."
    >
      <section className="grid gap-6 xl:grid-cols-[1.3fr_0.7fr]">
        <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 p-8">
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">Welcome back</p>
          <h3 className="mt-3 text-3xl font-semibold text-white">{adminEmail}</h3>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
            This workspace gives you a live overview of risk concentration, model activity, and current institutional vulnerability. Use the dashboard to move into prediction and analytics workflows faster.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Model Status</p>
              <p className="mt-2 text-2xl font-semibold text-white">Active</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Prediction Engine</p>
              <p className="mt-2 text-2xl font-semibold text-white">Ready</p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm text-slate-400">Review Priority</p>
              <p className="mt-2 text-2xl font-semibold text-red-400">Elevated</p>
            </div>
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-cyan-500/15 p-3 text-cyan-400">
              <BadgeDollarSign size={22} />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Institution Score</p>
              <h3 className="text-xl font-semibold text-white">Vulnerability Meter</h3>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center">
            <div className="relative flex h-56 w-56 items-center justify-center rounded-full border-[18px] border-cyan-500/30">
              <div className="absolute inset-4 rounded-full border-[14px] border-red-400/40" />
              <div className="text-center">
                <p className="text-5xl font-semibold text-white">67%</p>
                <p className="mt-2 text-sm text-slate-400">Moderate / High</p>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-sm leading-6 text-slate-400">
            Current vulnerability suggests a significant concentration of medium and high-risk customer profiles within the observed sample.
          </p>
        </div>
      </section>

      <section className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="rounded-[28px] border border-white/10 bg-white/5 p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-400">{card.label}</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{card.value}</p>
                  <p className="mt-2 text-sm text-slate-500">{card.note}</p>
                </div>
                <div className="rounded-2xl bg-cyan-500/10 p-3 text-cyan-400">
                  <Icon size={20} />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-cyan-500/10 p-3 text-cyan-400">
              <BarChart3 size={20} />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">Risk Distribution</h3>
              <p className="mt-1 text-sm text-slate-400">
                Share of customer profiles across low, medium, and high-risk categories.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-6">
            {riskData.map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-slate-300">{item.label}</span>
                  <span className="text-white">{item.value}%</span>
                </div>
                <div className="h-4 rounded-full bg-slate-800">
                  <div
                    className={`${item.color} h-4 rounded-full`}
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm leading-6 text-slate-400">
            This view helps admins quickly understand how much of the institution’s exposure is concentrated in safer versus riskier segments.
          </p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold text-white">Recent Prediction Activity</h3>
              <p className="mt-1 text-sm text-slate-400">
                Latest model outputs and suggested decision direction.
              </p>
            </div>
          </div>

          <div className="mt-6 overflow-hidden rounded-3xl border border-white/10">
            <table className="w-full text-left">
              <thead className="bg-white/5 text-sm text-slate-400">
                <tr>
                  <th className="px-5 py-4 font-medium">Customer</th>
                  <th className="px-5 py-4 font-medium">Risk</th>
                  <th className="px-5 py-4 font-medium">Probability</th>
                  <th className="px-5 py-4 font-medium">Decision</th>
                </tr>
              </thead>
              <tbody>
                {recentPredictions.map((row) => (
                  <tr key={row.customer} className="border-t border-white/10 text-sm">
                    <td className="px-5 py-4 text-white">{row.customer}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          row.level === "High"
                            ? "bg-red-500/15 text-red-300"
                            : row.level === "Medium"
                            ? "bg-amber-500/15 text-amber-300"
                            : "bg-emerald-500/15 text-emerald-300"
                        }`}
                      >
                        {row.level}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-300">{row.probability}</td>
                    <td className="px-5 py-4 text-slate-300">{row.decision}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 text-sm leading-6 text-slate-400">
            These recent outcomes help review how the system is classifying customer applications and whether more manual validation is needed for borderline cases.
          </p>
        </div>
      </section>
    </AppLayout>
  );
}

export default DashboardPage;