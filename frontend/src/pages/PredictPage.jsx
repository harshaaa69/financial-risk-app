import { useState } from "react";
import API from "../api/client";
import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

function PredictPage() {
  const [form, setForm] = useState({
    income: "",
    loan: "",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await API.post("/predict/", {
      income: Number(form.income),
      loan: Number(form.loan),
    });

    setResult(res.data);
  };

  const chartData = result
    ? [
        { name: "Risk", value: result.probability * 100 },
      ]
    : [];

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="w-full max-w-lg bg-white/5 p-8 rounded-3xl">
        <h1 className="text-2xl mb-6 text-center">Risk Prediction</h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="income"
            placeholder="Income"
            onChange={handleChange}
            className="w-full p-3 bg-slate-800 rounded-xl"
          />

          <input
            name="loan"
            placeholder="Loan Amount"
            onChange={handleChange}
            className="w-full p-3 bg-slate-800 rounded-xl"
          />

          <button className="w-full bg-cyan-500 py-3 rounded-xl text-black">
            Predict
          </button>
        </form>

        {result && (
          <div className="mt-6">
            <div className="bg-slate-800 p-4 rounded-xl text-center">
              <p>Risk Level: {result.risk_level}</p>
              <p>Probability: {result.probability}</p>
            </div>

            <div className="mt-6 flex justify-center">
              <BarChart width={300} height={200} data={chartData}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" />
              </BarChart>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PredictPage;