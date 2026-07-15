import { useEffect, useState } from "react";
import { getAnalytics } from "../services/analyticsApi";
import Navbar from "../components/Navbar";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
} from "recharts";

function Analytics() {
  const [cases, setCases] = useState([]);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const data = await getAnalytics();
      setCases(data);
    } catch (error) {
      console.error(error);
    }
  };

  const totalCases = cases.length;

  const highRisk = cases.filter(
    (item) => item.level === "HIGH"
  ).length;

  const mediumRisk = cases.filter(
    (item) => item.level === "MEDIUM"
  ).length;

  const lowRisk = cases.filter(
    (item) => item.level === "LOW"
  ).length;

  const riskData = [
    { name: "High", value: highRisk },
    { name: "Medium", value: mediumRisk },
    { name: "Low", value: lowRisk },
  ];

  const scamMap = {};

  cases.forEach((item) => {
    scamMap[item.scamType] =
      (scamMap[item.scamType] || 0) + 1;
  });

  const scamData = Object.keys(scamMap).map(
    (key) => ({
      name: key,
      count: scamMap[key],
    })
  );

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-black text-white p-8">

      <h1 className="text-4xl font-bold mb-8">
        Threat Analytics
      </h1>

      {/* KPI Cards */}

      <div className="grid md:grid-cols-4 gap-4 mb-10">

        <div className="bg-gray-900 p-5 rounded-xl">
          <h3>Total Cases</h3>
          <p className="text-3xl font-bold mt-2">
            {totalCases}
          </p>
        </div>

        <div className="bg-gray-900 p-5 rounded-xl">
          <h3>High Risk</h3>
          <p className="text-3xl font-bold text-red-400 mt-2">
            {highRisk}
          </p>
        </div>

        <div className="bg-gray-900 p-5 rounded-xl">
          <h3>Medium Risk</h3>
          <p className="text-3xl font-bold text-yellow-400 mt-2">
            {mediumRisk}
          </p>
        </div>

        <div className="bg-gray-900 p-5 rounded-xl">
          <h3>Low Risk</h3>
          <p className="text-3xl font-bold text-green-400 mt-2">
            {lowRisk}
          </p>
        </div>

      </div>

      {/* Charts */}

      <div className="grid lg:grid-cols-2 gap-8">

        <div className="bg-gray-900 p-6 rounded-xl">

          <h2 className="text-xl font-semibold mb-6">
            Risk Distribution
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>
              <Pie
                data={riskData}
                dataKey="value"
                outerRadius={100}
              >
                <Cell fill="#ef4444" />
                <Cell fill="#facc15" />
                <Cell fill="#22c55e" />
              </Pie>

              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

        </div>

        <div className="bg-gray-900 p-6 rounded-xl">

          <h2 className="text-xl font-semibold mb-6">
            Scam Types
          </h2>

          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <BarChart data={scamData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />

              <Bar dataKey="count" />
            </BarChart>
          </ResponsiveContainer>

        </div>

      </div>

    </div>
    </>
  );
}

export default Analytics;