import AppLayout from "../components/layout/AppLayout";

function AnalyticsPage() {
  const featureData = [
    { name: "Income", value: 37 },
    { name: "Age", value: 29 },
    { name: "Credit Score", value: 28 },
    { name: "Loan", value: 6 },
  ];

  const monthlyData = [
    { month: "Jan", value: 34 },
    { month: "Feb", value: 41 },
    { month: "Mar", value: 39 },
    { month: "Apr", value: 52 },
    { month: "May", value: 48 },
    { month: "Jun", value: 61 },
  ];

  return (
    <AppLayout
      title="Analytics and Insights"
      subtitle="Explore portfolio-level patterns, feature contributions, and model-driven observations across the institution."
    >
      <section className="grid gap-6 md:grid-cols-3">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <p className="text-sm text-slate-400">Total Profiles</p>
          <p className="mt-3 text-4xl font-semibold text-white">1,284</p>
          <p className="mt-2 text-sm text-slate-500">
            Total customer records currently considered in the analytics workspace.
          </p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <p className="text-sm text-slate-400">High-Risk Segment</p>
          <p className="mt-3 text-4xl font-semibold text-red-400">318</p>
          <p className="mt-2 text-sm text-slate-500">
            Customers needing closer investigation or stricter approval handling.
          </p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-6">
          <p className="text-sm text-slate-400">Average Probability</p>
          <p className="mt-3 text-4xl font-semibold text-cyan-400">42%</p>
          <p className="mt-2 text-sm text-slate-500">
            Average estimated default probability based on recent model runs.
          </p>
        </div>
      </section>

      <section className="mt-8 grid gap-6 xl:grid-cols-[1fr_1fr]">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <h3 className="text-2xl font-semibold text-white">Feature Contribution Overview</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            This section shows which customer variables carry the strongest influence in model prediction patterns.
          </p>

          <div className="mt-8 space-y-5">
            {featureData.map((item) => (
              <div key={item.name}>
                <div className="mb-2 flex items-center justify-between text-sm">
                  <span className="text-slate-300">{item.name}</span>
                  <span className="text-white">{item.value}%</span>
                </div>
                <div className="h-4 rounded-full bg-slate-800">
                  <div
                    className="h-4 rounded-full bg-cyan-400"
                    style={{ width: `${item.value}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm leading-6 text-slate-400">
            Income and age appear to have the strongest relative importance in this model snapshot, with credit score also contributing strongly to risk separation.
          </p>
        </div>

        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <h3 className="text-2xl font-semibold text-white">Monthly Risk Trend</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            A simple trend representation of how estimated institution exposure changes over time.
          </p>

          <div className="mt-10 flex h-64 items-end gap-4">
            {monthlyData.map((item) => (
              <div key={item.month} className="flex flex-1 flex-col items-center justify-end gap-3">
                <div
                  className="w-full rounded-t-2xl bg-cyan-400"
                  style={{ height: `${item.value * 2}px` }}
                />
                <div className="text-xs text-slate-400">{item.month}</div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm leading-6 text-slate-400">
            The chart indicates an upward drift in exposure, which may signal a growing concentration of medium and high-risk applicants over the observed period.
          </p>
        </div>
      </section>

      <section className="mt-8 rounded-[28px] border border-white/10 bg-white/5 p-8">
        <h3 className="text-2xl font-semibold text-white">Interpretation Notes</h3>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
            <h4 className="text-lg font-medium text-white">Low Risk Zone</h4>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              Profiles in this group generally combine stronger income strength, lower debt load, and healthier repayment indicators.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
            <h4 className="text-lg font-medium text-white">Medium Risk Zone</h4>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              These cases may still be viable, but they benefit from manual checks because the model detects mixed or borderline signals.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
            <h4 className="text-lg font-medium text-white">High Risk Zone</h4>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              This group is more heavily associated with default-like historical patterns and may significantly increase overall institutional vulnerability.
            </p>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}

export default AnalyticsPage;