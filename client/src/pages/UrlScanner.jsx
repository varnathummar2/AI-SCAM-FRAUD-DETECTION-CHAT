import { useState } from "react";
import axios from "axios";
import ResultCard from "../components/ResultCard";
import generatePdf from "../utils/generatePdf";
import Navbar from "../components/Navbar";

function UrlScanner() {
  const [url, setUrl] = useState("");
  const [result, setResult] = useState(null);
  const [caseId, setCaseId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const scanUrl = async () => {
    if (!url.trim()) {
      alert("Please enter a URL");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");
    const response = await axios.post(
  "http://localhost:5000/api/url",
  { url },
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

      console.log("URL Response:", response.data);

      setResult(response.data.analysis);
      setCaseId(response.data.caseId);

    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        "Failed to analyze URL"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-black text-white p-8">

      <h1 className="text-4xl font-bold mb-8">
        URL Intelligence Scanner
      </h1>

      <div className="bg-gray-900 p-6 rounded-xl">

        <input
          type="text"
          placeholder="Enter URL..."
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full bg-gray-800 p-4 rounded-lg"
        />

        <button
          onClick={scanUrl}
          disabled={loading}
          className="mt-4 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg disabled:opacity-50"
        >
          {loading ? "Analyzing..." : "Analyze URL"}
        </button>

      </div>

      {loading && (
        <div className="mt-6 bg-gray-900 p-6 rounded-xl border border-blue-500 animate-pulse">
          🔍 Analyzing URL...
        </div>
      )}

      {error && (
        <div className="mt-6 bg-red-500/20 border border-red-500 text-red-300 p-4 rounded-xl">
          {error}
        </div>
      )}

      {caseId && (
        <div className="mt-4 text-sm text-gray-400">
          Case ID: {caseId}
        </div>
      )}

      {result && (
        <>
          <ResultCard result={result} />

          <button
            onClick={() =>
              generatePdf({
                caseId,
                ...result,
              })
            }
            className="mt-4 bg-green-600 hover:bg-green-700 px-5 py-3 rounded-lg"
          >
            Download PDF Report
          </button>
        </>
      )}

    </div>
    </>
  );
}

export default UrlScanner;