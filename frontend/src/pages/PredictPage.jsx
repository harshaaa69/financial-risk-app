import { useState } from "react";
import API from "../api/client";

function PredictPage() {
  const [form, setForm] = useState({
    income: "",
    loan: "",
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
    setResult(null);

    try {
      const res = await API.post("/predict/", {
        income: Number(form.income),
        loan: Number(form.loan),
      });

      setResult(res.data);
    } catch (err) {
      alert("Prediction failed");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="w-full max-w-lg bg-white/5 p-8 rounded-3xl border border-white/10">
        <h1 className="text-3xl font-semibold mb-6 text-center">
          Risk Prediction
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          <input
            name="income"
            placeholder="Enter Income"
            onChange={handleChange}
            className="w-full p-3 rounded-xl bg-slate-900 text-white"
          />

          <input
            name="loan"
            placeholder="Enter Loan Amount"
            onChange={handleChange}
            className="w-full p-3 rounded-xl bg-slate-900 text-white"
          />

          <button
            className="w-full bg-cyan-500 py-3 rounded-xl text-black font-medium"
          >
            {loading ? "Predicting..." : "Predict Risk"}
          </button>
        </form>

        {result && (
          <div className="mt-6 p-5 bg-slate-800 rounded-xl text-center">
            <p className="text-lg">
              Risk Level:{" "}
              <span className="font-semibold text-cyan-400">
                {result.risk_level}
              </span>
            </p>

            <p className="mt-2">
              Risk Score:{" "}
              <span className="text-white">{result.risk_score}</span>
            </p>

            <p className="mt-2 text-sm text-slate-400">
              {result.message}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default PredictPage;