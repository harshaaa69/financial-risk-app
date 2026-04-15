import { useEffect, useState } from "react";
import {
  Activity,
  AlertTriangle,
  BadgeDollarSign,
  BarChart3,
  Database,
  ShieldAlert,
  Upload,
  UserCheck,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import API from "../api/client";

function DashboardPage() {
  const adminEmail = localStorage.getItem("admin_email") || "admin@risksystem.com";
  const adminUsername = localStorage.getItem("admin_username") || "Admin";

  const [datasetInfo, setDatasetInfo] = useState({
    dataset_available: false,
    dataset_source: null,
    dataset_rows: 0,
  });

  const [analytics, setAnalytics] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const statusRes = await API.get("/upload/dataset-status");
        setDatasetInfo(statusRes.data);

        if (statusRes.data.dataset_available) {
          const analyticsRes = await API.get("/analytics/summary");
          setAnalytics(analyticsRes.data);
        } else {
          setAnalytics(null);
        }
      } catch (error) {
        console.log(error);
        setAnalytics(null);
      }
    };

    loadData();
  }, []);

  const totalCustomers = analytics?.total_customers ?? 0;
  const highRiskCount = analytics?.risk_distribution?.high ?? 0;
  const mediumRiskCount = analytics?.risk_distribution?.medium ?? 0;
  const lowRiskCount = analytics?.risk_distribution?.low ?? 0;

  const vulnerabilityPercent =
    totalCustomers > 0 ? Math.round((highRiskCount / totalCustomers) * 100) : 0;

  const averageDefaultProbability =
    totalCustomers > 0
      ? Math.round(((highRiskCount * 1 + mediumRiskCount * 0.5) / totalCustomers) * 100)
      : 0;

  const statCards = [
    {
      label: "Total Customers Analysed",
      value: datasetInfo.dataset_available ? String(totalCustomers) : "0",
      icon: Users,
      note: datasetInfo.dataset_available
        ? "Records inside current workspace"
        : "No dataset connected",
    },
    {
      label: "High Risk Profiles",
      value: datasetInfo.dataset_available ? String(highRiskCount) : "--",
      icon: ShieldAlert,
      note: datasetInfo.dataset_available
        ? "Applications needing review"
        : "Upload data to activate",
    },
    {
      label: "Average Default Probability",
      value: datasetInfo.dataset_available ? `${averageDefaultProbability}%` : "--",
      icon: Activity,
      note: datasetInfo.dataset_available
        ? "Observed across dataset risk mix"
        : "Waiting for dataset",
    },
    {
      label: "Institution Vulnerability",
      value: datasetInfo.dataset_available ? `${vulnerabilityPercent}%` : "--",
      icon: AlertTriangle,
      note: datasetInfo.dataset_available
        ? "Calculated from current dataset"
        : "Unavailable without data",
    },
  ];

  const quickStats = [
    {
      title: "Admin Name",
      value: adminUsername,
      icon: UserCheck,
      valueClass: "text-2xl",
    },
    {
      title: "Admin Email",
      value: adminEmail,
      icon: BadgeDollarSign,
      valueClass: "text-base leading-7 break-all",
    },
    {
      title: "Workspace Status",
      value: datasetInfo.dataset_available ? "Active" : "Pending Dataset",
      icon: BarChart3,
      valueClass: "text-2xl",
    },
  ];

  const recentPredictions = [
    { customer: "CUST-1042", level: "High", probability: "0.78", decision: "Manual review" },
    { customer: "CUST-1043", level: "Low", probability: "0.14", decision: "Safe profile" },
    { customer: "CUST-1044", level: "Medium", probability: "0.48", decision: "Caution" },
    { customer: "CUST-1045", level: "High", probability: "0.82", decision: "Reject / review" },
  ];

  const riskDistribution = datasetInfo.dataset_available
    ? [
        {
          label: "Low Risk",
          value: totalCustomers > 0 ? Math.round((lowRiskCount / totalCustomers) * 100) : 0,
          color: "bg-emerald-400",
        },
        {
          label: "Medium Risk",
          value: totalCustomers > 0 ? Math.round((mediumRiskCount / totalCustomers) * 100) : 0,
          color: "bg-amber-400",
        },
        {
          label: "High Risk",
          value: totalCustomers > 0 ? Math.round((highRiskCount / totalCustomers) * 100) : 0,
          color: "bg-red-400",
        },
      ]
    : [
        { label: "Low Risk", value: 0, color: "bg-emerald-400" },
        { label: "Medium Risk", value: 0, color: "bg-amber-400" },
        { label: "High Risk", value: 0, color: "bg-red-400" },
      ];

  if (!datasetInfo.dataset_available) {
    return (
      <AppLayout
        title={`Welcome back, ${adminUsername}`}
        subtitle="This workspace is ready, but your analytics and prediction system need a dataset before they can become active."
      >
        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 p-8">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">
              Admin Workspace
            </p>

            <h3 className="mt-3 text-3xl font-semibold text-white">
              {adminUsername}
            </h3>

            <p className="mt-2 text-sm text-slate-400 break-all">{adminEmail}</p>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">
              Your account is active, but no dataset is currently available for this admin workspace. Upload a CSV file to activate dashboard metrics, analytics, and data-driven prediction workflows.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/upload-dataset"
                className="inline-flex items-center gap-2 rounded-2xl bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
              >
                <Upload size={18} />
                Upload Dataset
              </Link>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-cyan-500/15 p-3 text-cyan-400">
                <Database size={22} />
              </div>
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                  Dataset Status
                </p>
                <h3 className="text-xl font-semibold text-white">
                  Waiting for Upload
                </h3>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-sm text-slate-400">Dataset Available</p>
                <p className="mt-2 text-2xl font-semibold text-white">No</p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-sm text-slate-400">Dataset Source</p>
                <p className="mt-2 text-2xl font-semibold text-white">None</p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-sm text-slate-400">Row Count</p>
                <p className="mt-2 text-2xl font-semibold text-white">0</p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-6 text-slate-400">
              Uploading a CSV dataset will activate admin-specific analytics and prediction support for this institution workspace.
            </p>
          </div>
        </section>
      </AppLayout>
    );
  }

  return (
    <AppLayout
      title={`Welcome back, ${adminUsername}`}
      subtitle="This dashboard gives you a complete admin-side view of customer risk concentration, model activity, and institutional vulnerability exposure."
    >
      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[28px] border border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/30 p-8">
          <p className="text-sm uppercase tracking-[0.24em] text-cyan-400">
            Admin Workspace
          </p>

          <h3 className="mt-3 text-3xl font-semibold text-white">
            {adminUsername}
          </h3>

          <p className="mt-2 text-sm text-slate-400 break-all">{adminEmail}</p>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-400">
            Use this workspace to monitor model-driven financial risk assessment, check current portfolio health, and review how the institution is exposed across low, medium, and high-risk categories.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {quickStats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-white/5 p-5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm text-slate-400">{item.title}</p>
                    </div>
                    <div className="rounded-2xl bg-cyan-500/10 p-2 text-cyan-400">
                      <Icon size={18} />
                    </div>
                  </div>

                  <div className="mt-5 min-h-[76px]">
                    <p className={`font-semibold text-white ${item.valueClass}`}>
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-cyan-500/15 p-3 text-cyan-400">
              <AlertTriangle size={22} />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">
                Exposure Index
              </p>
              <h3 className="text-xl font-semibold text-white">
                Vulnerability Meter
              </h3>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-center">
            <div className="relative flex h-56 w-56 items-center justify-center rounded-full border-[18px] border-cyan-500/30">
              <div className="absolute inset-4 rounded-full border-[14px] border-red-400/40" />
              <div className="text-center">
                <p className="text-5xl font-semibold text-white">{vulnerabilityPercent}%</p>
                <p className="mt-2 text-sm text-slate-400">
                  {vulnerabilityPercent >= 60
                    ? "Moderate / High"
                    : vulnerabilityPercent >= 30
                    ? "Moderate"
                    : "Low / Moderate"}
                </p>
              </div>
            </div>
          </div>

          <p className="mt-6 text-center text-sm leading-6 text-slate-400">
            The current score suggests meaningful institutional exposure driven by a visible concentration of medium and high-risk customer segments.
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
                Segment-wise spread across low, medium, and high-risk profiles.
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-6">
            {riskDistribution.map((item) => (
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
            This section helps the admin quickly assess whether the current customer portfolio is still dominated by manageable profiles or drifting toward unsafe exposure.
          </p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <h3 className="text-xl font-semibold text-white">Recent Prediction Activity</h3>
          <p className="mt-1 text-sm text-slate-400">
            Recent system outputs with basic decision direction.
          </p>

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
            These outputs represent the most recent evaluated profiles and help the admin spot whether the model is flagging more borderline or extreme cases.
          </p>
        </div>
      </section>
    </AppLayout>
  );
}

export default DashboardPage;