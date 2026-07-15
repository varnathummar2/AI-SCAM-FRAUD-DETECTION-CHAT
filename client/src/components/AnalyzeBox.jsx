import { useState } from "react";

function AnalyzeBox({ onAnalyze }) {
  const [message, setMessage] = useState("");

  return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">

      <h2 className="text-2xl font-semibold mb-4">
        Analyze Suspicious Message
      </h2>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Paste WhatsApp, SMS, Email or Chat message..."
        className="w-full h-40 bg-gray-800 rounded-xl p-4 outline-none"
      />

      <button
        onClick={() => onAnalyze(message)}
        className="mt-4 bg-blue-600 px-6 py-3 rounded-xl hover:bg-blue-700 transition"
      >
        Analyze Threat
      </button>

    </div>
  );
}

export default AnalyzeBox;