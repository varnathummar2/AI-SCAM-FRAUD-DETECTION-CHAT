import {
  CircularProgressbar,
  buildStyles,
} from "react-circular-progressbar";

import "react-circular-progressbar/dist/styles.css";

function ResultCard({ result }) {
  if (!result) return null;

  const levelColor =
    result.level === "HIGH"
      ? "text-red-400"
      : result.level === "MEDIUM"
      ? "text-yellow-400"
      : "text-green-400";

  const progressColor =
    result.level === "HIGH"
      ? "#ef4444"
      : result.level === "MEDIUM"
      ? "#facc15"
      : "#22c55e";

  return (
    <div className="bg-gray-900 mt-8 p-8 rounded-2xl border border-gray-800">

      <h2 className="text-3xl font-bold text-center mb-8">
        Investigation Report
      </h2>

      {/* Risk Meter */}
      <div className="w-40 h-40 mx-auto mb-6">

        <CircularProgressbar
          value={result.score}
          text={`${result.score}`}
          styles={buildStyles({
            pathColor: progressColor,
            textColor: "#ffffff",
            trailColor: "#1f2937",
          })}
        />

      </div>

      <div className="text-center">

        <h3
          className={`text-2xl font-bold ${levelColor}`}
        >
          {result.level} RISK
        </h3>

        <p className="mt-3 text-lg">
          Scam Type:
          <span className="ml-2 font-semibold text-blue-400">
            {result.scamType}
          </span>
        </p>

      </div>

      {/* Threats */}
      <div className="mt-8">

        <h3 className="text-xl font-semibold mb-4">
          Detected Threats
        </h3>

        <ul className="space-y-3">

          {result.threats?.map((item, index) => (
            <li
              key={index}
              className="bg-gray-800 p-3 rounded-lg"
            >
              ⚠️ {item}
            </li>
          ))}

        </ul>

      </div>

      {/* Explanation */}
      <div className="mt-8">

        <h3 className="text-xl font-semibold mb-4">
          AI Explanation
        </h3>

        <div className="bg-gray-800 p-4 rounded-lg">
          <p className="text-gray-300 leading-relaxed">
            {result.explanation}
          </p>
        </div>

      </div>

    </div>
  );
}

export default ResultCard;