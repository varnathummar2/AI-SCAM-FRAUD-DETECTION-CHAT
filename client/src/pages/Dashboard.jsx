import { useState } from "react";
import axios from "axios";
import AnalyzeBox from "../components/AnalyzeBox";
import ResultCard from "../components/ResultCard";
import generatePdf from "../utils/generatePdf";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const analyzeMessage = async (message) => {
    if (!message.trim()) return;

    try {
      setLoading(true);
      setError("");
   const token = localStorage.getItem("token");

     const response = await axios.post(
  "http://localhost:5000/api/analyze",
  { message },
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);
      console.log("API Response:", response.data);

      setResult(response.data);

    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Failed to analyze message"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
     <Navbar />
    <div className="min-h-screen bg-black text-white p-8">

      <h1 className="text-4xl font-bold mb-8">
        Fraud Investigation Dashboard
      </h1>

      <AnalyzeBox onAnalyze={analyzeMessage} />

      {loading && (
        <div className="mt-6 bg-gray-900 p-6 rounded-xl border border-blue-500 animate-pulse">
          🔍 AI is scanning for scam patterns...
        </div>
      )}

      {error && (
        <div className="mt-6 bg-red-500/20 border border-red-500 p-4 rounded-xl text-red-300">
          {error}
        </div>
      )}

      {result?.analysis && (
        <>
          <ResultCard result={result.analysis} />

          <button
            onClick={() =>
              generatePdf({
                ...result.analysis,
                caseId: result.caseId,
              })
            }
            className="mt-4 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg"
          >
            Download PDF Report
          </button>
        </>
      )}

    </div>
    </>
  );
}

export default Dashboard;