import { useState } from "react";
import axios from "axios";
import Tesseract from "tesseract.js";
import ResultCard from "../components/ResultCard";
import generatePdf from "../utils/generatePdf";
import Navbar from "../components/Navbar";

function OCRAnalyzer() {
  const [image, setImage] = useState(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const handleImage = async (e) => {
    const file = e.target.files[0];

    if (!file) return;

    setImage(URL.createObjectURL(file));
    setLoading(true);

    const token = localStorage.getItem("token");
    try {
      const result = await Tesseract.recognize(
        file,
        "eng"
      );

      const extractedText = result.data.text;

      setText(extractedText);

       const response = await axios.post(
  "http://localhost:5000/api/analyze",
  { 
    message : extractedText
  },
  {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  }
);

      console.log(response.data);

      setAnalysis(response.data);

    } catch (error) {
      console.error("OCR Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-black text-white p-8">

      <h1 className="text-4xl font-bold mb-8">
        Screenshot Analyzer
      </h1>

      <input
        type="file"
        accept="image/*"
        onChange={handleImage}
        className="mb-6"
      />

      {loading && (
        <div className="bg-gray-900 p-4 rounded-xl">
          🔍 Extracting text and analyzing...
        </div>
      )}

      {image && (
        <img
          src={image}
          alt="preview"
          className="mt-6 rounded-xl max-w-md"
        />
      )}

      {text && (
        <div className="mt-6 bg-gray-900 p-6 rounded-xl">
          <h2 className="font-bold mb-2">
            Extracted Text
          </h2>

          <p className="whitespace-pre-wrap">
            {text}
          </p>
        </div>
      )}

      {analysis?.analysis && (
        <>
          <ResultCard
            result={analysis.analysis}
          />

          <button
            onClick={() =>
              generatePdf({
                caseId: analysis.caseId,
                score: analysis.analysis.score,
                level: analysis.analysis.level,
                scamType:
                  analysis.analysis.scamType,
                threats:
                  analysis.analysis.threats,
                explanation:
                  analysis.analysis.explanation,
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

export default OCRAnalyzer;