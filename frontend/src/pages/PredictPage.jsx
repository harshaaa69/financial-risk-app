import { useState } from "react";
import { AlertTriangle, BadgeCheck, BrainCircuit, ShieldAlert } from "lucide-react";
import API from "../api/client";
import AppLayout from "../components/layout/AppLayout";

function PredictPage() {
  const [form, setForm] = useState({
    income: "",
    loan: "",
    age: "",
    credit_score: "",
  });

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await API.post("/predict/", {
        income: Number(form.income),
        loan: Number(form.loan),
        age: Number(form.age),
        credit_score: Number(form.credit_score),
      });

      setResult(res.data);
    } catch (error) {
      alert("Prediction failed");
    }

    setLoading(false);
  };

  const getRiskStyles = () => {
    if (!result) {
      return {
        badge: "bg-slate-700 text-slate-200",
        icon: BrainCircuit,
        advice: "Run a prediction to see model interpretation and suggested action.",
      };
    }

    if (result.risk_level === "HIGH") {
      return {
        badge: "bg-red-500/15 text-red-300",
        icon: ShieldAlert,
        advice: "This profile shows elevated risk exposure. Manual verification or rejection should be considered.",
      };
    }

    if (result.risk_level === "MEDIUM") {
      return {
        badge: "bg-amber-500/15 text-amber-300",
        icon: AlertTriangle,
        advice: "This profile falls into a caution range. Additional checks are recommended before decisioning.",
      };
    }

    return {
      badge: "bg-emerald-500/15 text-emerald-300",
      icon: BadgeCheck,
      advice: "This profile appears relatively stable based on the current model inputs and learned patterns.",
    };
  };

  const riskStyles = getRiskStyles();
  const RiskIcon = riskStyles.icon;

  const explanationItems = result?.explanation || [];

  return (
    <AppLayout
      title="Prediction Studio"
      subtitle="Enter customer financial details to assess risk class, default probability, and explanation factors influencing the model's output."
    >
      <section className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <h3 className="text-2xl font-semibold text-white">Customer Input Profile</h3>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            Provide the core financial indicators required for model evaluation. The system uses these values to estimate repayment risk and assign a customer risk class.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm text-slate-300">Annual Income</label>
              <input
                name="income"
                value={form.income}
                onChange={handleChange}
                placeholder="Enter annual income"
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-slate-300">Loan Amount</label>
              <input
                name="loan"
                value={form.loan}
                onChange={handleChange}
                placeholder="Enter requested loan amount"
                className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm text-slate-300">Age</label>
                <input
                  name="age"
                  value={form.age}
                  onChange={handleChange}
                  placeholder="Enter age"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm text-slate-300">Credit Score</label>
                <input
                  name="credit_score"
                  value={form.credit_score}
                  onChange={handleChange}
                  placeholder="Enter credit score"
                  className="w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-white outline-none transition focus:border-cyan-400"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full rounded-2xl bg-cyan-500 px-4 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
            >
              {loading ? "Running Prediction..." : "Run Prediction"}
            </button>
          </form>
        </div>

        <div className="space-y-6">
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-slate-500">Prediction Outcome</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Risk Assessment</h3>
              </div>

              <div className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${riskStyles.badge}`}>
                <RiskIcon size={16} />
                <span>{result ? result.risk_level : "Pending"}</span>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-sm text-slate-400">Default Probability</p>
                <p className="mt-3 text-4xl font-semibold text-white">
                  {result ? `${Math.round(result.probability * 100)}%` : "--"}
                </p>
              </div>

              <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                <p className="text-sm text-slate-400">Decision Guidance</p>
                <p className="mt-3 text-lg font-medium text-white">
                  {result
                    ? result.risk_level === "HIGH"
                      ? "Manual Review / Reject"
                      : result.risk_level === "MEDIUM"
                      ? "Proceed With Caution"
                      : "Lower Risk Profile"
                    : "Awaiting prediction"}
                </p>
              </div>
            </div>

            <p className="mt-6 text-sm leading-7 text-slate-400">{riskStyles.advice}</p>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
            <h3 className="text-2xl font-semibold text-white">Why the Model Predicted This</h3>
            <p className="mt-2 text-sm leading-6 text-slate-400">
              Feature importance gives a simple explanation of which factors influenced the model most strongly during decision making.
            </p>

            {!result && (
              <div className="mt-6 rounded-3xl border border-dashed border-white/10 bg-slate-900/50 p-6 text-sm text-slate-500">
                No prediction explanation is available yet. Run the model to view feature influence and interpretation.
              </div>
            )}

            {result && (
              <div className="mt-6 space-y-4">
                {explanationItems.map((item, index) => {
                  const [feature, contribution] = item.split(" contributed ");
                  const percentage = contribution?.replace("%", "") || "0";

                  return (
                    <div key={index} className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
                      <div className="mb-3 flex items-center justify-between gap-4">
                        <p className="text-sm font-medium capitalize text-white">
                          {feature.replace("_", " ")}
                        </p>
                        <p className="text-sm text-cyan-400">{contribution}</p>
                      </div>
                      <div className="h-3 rounded-full bg-slate-800">
                        <div
                          className="h-3 rounded-full bg-cyan-400"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </AppLayout>
  );
}

export default PredictPage;