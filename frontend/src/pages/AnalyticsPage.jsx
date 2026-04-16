import { useEffect, useMemo, useState } from "react";
import AppLayout from "../components/layout/AppLayout";
import API from "../api/client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

function AnalyticsPage() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await API.get("/analytics/summary");
        setData(res.data);
      } catch (error) {
        console.log(error);
        setData(null);
      }
      setLoading(false);
    };

    fetchAnalytics();
  }, []);

  const analytics = useMemo(() => {
    if (!data) return null;

    const total = data.total_customers || 0;
    const high = data.risk_distribution?.high || 0;
    const medium = data.risk_distribution?.medium || 0;
    const low = data.risk_distribution?.low || 0;

    const highPercent = total > 0 ? Math.round((high / total) * 100) : 0;
    const mediumPercent = total > 0 ? Math.round((medium / total) * 100) : 0;
    const lowPercent = total > 0 ? Math.round((low / total) * 100) : 0;

    const exposureScore = highPercent;
    const safeProfiles = low;
    const riskyProfiles = high + medium;
    const safePercent = total > 0 ? Math.round((safeProfiles / total) * 100) : 0;
    const riskyPercent = total > 0 ? Math.round((riskyProfiles / total) * 100) : 0;

    const benchmarkIncome = 75000;
    const benchmarkCredit = 750;

    const incomeBenchmarkPercent = Math.min(
      100,
      Math.round((data.avg_income / benchmarkIncome) * 100)
    );

    const creditBenchmarkPercent = Math.min(
      100,
      Math.round((data.avg_credit_score / benchmarkCredit) * 100)
    );

    const customerMixBars = [
      {
        label: "Low Risk",
        count: low,
        percent: lowPercent,
        color: "bg-emerald-400",
      },
      {
        label: "Medium Risk",
        count: medium,
        percent: mediumPercent,
        color: "bg-amber-400",
      },
      {
        label: "High Risk",
        count: high,
        percent: highPercent,
        color: "bg-rose-400",
      },
    ];

    const comparisonBars = [
      {
        label: "Safe Profiles",
        value: safePercent,
        subValue: `${safeProfiles} customers`,
        color: "bg-cyan-400",
      },
      {
        label: "Risky Profiles",
        value: riskyPercent,
        subValue: `${riskyProfiles} customers`,
        color: "bg-fuchsia-400",
      },
    ];

    const performanceBars = [
      {
        label: "Income Strength",
        value: incomeBenchmarkPercent,
        raw: `₹${data.avg_income}`,
        color: "bg-sky-400",
      },
      {
        label: "Credit Strength",
        value: creditBenchmarkPercent,
        raw: `${data.avg_credit_score}`,
        color: "bg-violet-400",
      },
      {
        label: "Risk Exposure",
        value: exposureScore,
        raw: `${exposureScore}%`,
        color: "bg-rose-400",
      },
    ];

    return {
      total,
      high,
      medium,
      low,
      highPercent,
      mediumPercent,
      lowPercent,
      exposureScore,
      safeProfiles,
      riskyProfiles,
      safePercent,
      riskyPercent,
      incomeBenchmarkPercent,
      creditBenchmarkPercent,
      customerMixBars,
      comparisonBars,
      performanceBars,
      chartData: [
  { name: "Low", value: low },
  { name: "Medium", value: medium },
  { name: "High", value: high },
],
    };
  }, [data]);

  if (loading) {
    return (
      <AppLayout title="Analytics" subtitle="Loading analytics...">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 text-slate-300">
          Fetching data...
        </div>
      </AppLayout>
    );
  }

  if (!data || !analytics) {
    return (
      <AppLayout
        title="Analytics"
        subtitle="No dataset found for this user"
      >
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8 text-slate-300">
          Please upload a dataset to view analytics.
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout
      title="Analytics"
      subtitle="Deep insights based on uploaded dataset"
    >
      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <p className="text-sm text-slate-400">Total Customers</p>
          <p className="mt-4 text-4xl font-semibold text-white">
            {data.total_customers}
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Total records available in this admin workspace
          </p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <p className="text-sm text-slate-400">Average Income</p>
          <p className="mt-4 text-4xl font-semibold text-white">
            ₹{data.avg_income}
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Mean income observed from uploaded customer data
          </p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <p className="text-sm text-slate-400">Average Credit Score</p>
          <p className="mt-4 text-4xl font-semibold text-white">
            {data.avg_credit_score}
          </p>
          <p className="mt-3 text-sm text-slate-500">
            Average credit health across the current dataset
          </p>
        </div>
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <h3 className="text-2xl font-semibold text-white">Risk Distribution</h3>

          <div className="mt-8 space-y-8">
            {analytics.customerMixBars.map((item) => (
              <div key={item.label}>
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-lg font-medium text-white">{item.label}</p>
                    <p className="text-sm text-slate-500">{item.count} customers</p>
                  </div>
                  <p className="text-lg font-semibold text-white">{item.percent}%</p>
                </div>

                <div className="h-5 rounded-full bg-slate-800">
                  <div
                    className={`${item.color} h-5 rounded-full`}
                    style={{ width: `${item.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm leading-7 text-slate-400">
            This section helps identify how risk is distributed across the current dataset uploaded by the admin.
          </p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <h3 className="text-2xl font-semibold text-white">Exposure Summary</h3>

          <div className="mt-8 flex items-center justify-center">
            <div className="relative flex h-60 w-60 items-center justify-center rounded-full border-[18px] border-cyan-500/25">
              <div className="absolute inset-5 rounded-full border-[14px] border-rose-400/35" />
              <div className="text-center">
                <p className="text-5xl font-semibold text-white">
                  {analytics.exposureScore}%
                </p>
                <p className="mt-2 text-base text-slate-400">
                  {analytics.exposureScore >= 60
                    ? "High Exposure"
                    : analytics.exposureScore >= 30
                    ? "Moderate Exposure"
                    : "Low Exposure"}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-5">
              <p className="text-sm text-slate-400">Safe Profiles</p>
              <p className="mt-2 text-3xl font-semibold text-white">
                {analytics.safeProfiles}
              </p>
              <p className="mt-2 text-sm text-slate-500">
                {analytics.safePercent}% of total customers
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-5">
              <p className="text-sm text-slate-400">Risky Profiles</p>
              <p className="mt-2 text-3xl font-semibold text-white">
                {analytics.riskyProfiles}
              </p>
              <p className="mt-2 text-sm text-slate-500">
                {analytics.riskyPercent}% of total customers
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-2">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <h3 className="text-2xl font-semibold text-white">Portfolio Comparison</h3>

          <div className="mt-8 space-y-8">
            {analytics.comparisonBars.map((item) => (
              <div key={item.label}>
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-lg font-medium text-white">{item.label}</p>
                    <p className="text-sm text-slate-500">{item.subValue}</p>
                  </div>
                  <p className="text-lg font-semibold text-white">{item.value}%</p>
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

          <p className="mt-8 text-sm leading-7 text-slate-400">
            This bar comparison quickly shows whether the current portfolio is more stable or more exposed.
          </p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <h3 className="text-2xl font-semibold text-white">Performance Indicators</h3>

          <div className="mt-8 space-y-8">
            {analytics.performanceBars.map((item) => (
              <div key={item.label}>
                <div className="mb-3 flex items-center justify-between">
                  <div>
                    <p className="text-lg font-medium text-white">{item.label}</p>
                    <p className="text-sm text-slate-500">{item.raw}</p>
                  </div>
                  <p className="text-lg font-semibold text-white">{item.value}%</p>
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

          <p className="mt-8 text-sm leading-7 text-slate-400">
            These indicators compare income strength, credit quality, and current exposure level using simple visual measures.
          </p>
        </div>
      </section>

      <section className="mt-8 rounded-[28px] border border-white/10 bg-white/5 p-8">
        <h3 className="text-2xl font-semibold text-white">Risk Count Breakdown</h3>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
            <p className="text-sm text-slate-400">Low Risk Customers</p>
            <p className="mt-3 text-4xl font-semibold text-white">{analytics.low}</p>
            <div className="mt-4 h-3 rounded-full bg-slate-800">
              <div
                className="h-3 rounded-full bg-emerald-400"
                style={{ width: `${analytics.lowPercent}%` }}
              />
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
            <p className="text-sm text-slate-400">Medium Risk Customers</p>
            <p className="mt-3 text-4xl font-semibold text-white">{analytics.medium}</p>
            <div className="mt-4 h-3 rounded-full bg-slate-800">
              <div
                className="h-3 rounded-full bg-amber-400"
                style={{ width: `${analytics.mediumPercent}%` }}
              />
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/60 p-6">
            <p className="text-sm text-slate-400">High Risk Customers</p>
            <p className="mt-3 text-4xl font-semibold text-white">{analytics.high}</p>
            <div className="mt-4 h-3 rounded-full bg-slate-800">
              <div
                className="h-3 rounded-full bg-rose-400"
                style={{ width: `${analytics.highPercent}%` }}
              />
            </div>
          </div>
        </div>
      </section>
      <section className="mt-8 grid gap-6 xl:grid-cols-2">

  <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
    <h3 className="text-2xl font-semibold text-white">Bar Chart</h3>

    <div className="mt-8 h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={analytics.chartData}>
          <XAxis dataKey="name" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip />
          <Bar dataKey="value" fill="#22c55e" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  </div>

  <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
    <h3 className="text-2xl font-semibold text-white">Pie Chart</h3>

    <div className="mt-8 h-[300px] flex items-center justify-center">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={analytics.chartData} dataKey="value" outerRadius={100} label>
            <Cell fill="#22c55e" />
            <Cell fill="#facc15" />
            <Cell fill="#f43f5e" />
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
  </div>

</section>
    </AppLayout>
  );
}

export default AnalyticsPage;