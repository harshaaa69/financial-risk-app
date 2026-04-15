import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AppLayout from "../components/layout/AppLayout";
import API from "../api/client";

function UploadDatasetPage() {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [datasetInfo, setDatasetInfo] = useState({
    dataset_available: false,
    dataset_source: null,
    dataset_rows: 0,
  });

  const loadDatasetStatus = async () => {
    try {
      const res = await API.get("/upload/dataset-status");
      setDatasetInfo(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadDatasetStatus();
  }, []);

  const handleFileChange = (e) => {
    setFile(e.target.files[0] || null);
    setStatus("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) {
      setStatus("Please select a CSV file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    setLoading(true);
    setStatus("");

    try {
      const res = await API.post("/upload/dataset", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      setStatus(res.data.message);
      setDatasetInfo({
        dataset_available: res.data.dataset_available,
        dataset_source: res.data.dataset_source,
        dataset_rows: res.data.dataset_rows,
      });

      setTimeout(() => {
        navigate("/dashboard");
      }, 1000);
    } catch (error) {
      setStatus(error.response?.data?.detail || "Upload failed");
    }

    setLoading(false);
  };

  return (
    <AppLayout
      title="Upload Dataset"
      subtitle="Upload a CSV dataset for your institution so the platform can use your own records for future analysis."
    >
      <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
          <h3 className="text-2xl font-semibold text-white">Dataset Upload</h3>
          <p className="mt-3 text-sm leading-7 text-slate-400">
            Upload a CSV file containing financial records. This file will be stored for the currently logged-in admin workspace.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="mb-2 block text-sm text-slate-300">Choose CSV File</label>
              <input
                type="file"
                accept=".csv"
                onChange={handleFileChange}
                className="block w-full rounded-2xl border border-white/10 bg-slate-900 px-4 py-3 text-sm text-slate-300"
              />
            </div>

            <button
              type="submit"
              className="rounded-2xl bg-cyan-500 px-6 py-3 font-medium text-slate-950 transition hover:bg-cyan-400"
            >
              {loading ? "Uploading..." : "Upload Dataset"}
            </button>
          </form>

          {status && (
            <div className="mt-6 rounded-2xl border border-white/10 bg-slate-900/70 px-4 py-4 text-sm text-slate-300">
              {status}
            </div>
          )}
        </div>

        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8">
          <h3 className="text-2xl font-semibold text-white">Current Dataset Status</h3>
          <p className="mt-3 text-sm leading-7 text-slate-400">
            This panel shows whether the current admin already has data available for analysis.
          </p>

          <div className="mt-8 space-y-4">
            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
              <p className="text-sm text-slate-400">Dataset Available</p>
              <p className="mt-2 text-xl font-semibold text-white">
                {datasetInfo.dataset_available ? "Yes" : "No"}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
              <p className="text-sm text-slate-400">Dataset Source</p>
              <p className="mt-2 text-xl font-semibold text-white">
                {datasetInfo.dataset_source || "None"}
              </p>
            </div>

            <div className="rounded-3xl border border-white/10 bg-slate-900/70 p-5">
              <p className="text-sm text-slate-400">Row Count</p>
              <p className="mt-2 text-xl font-semibold text-white">
                {datasetInfo.dataset_rows}
              </p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

export default UploadDatasetPage;