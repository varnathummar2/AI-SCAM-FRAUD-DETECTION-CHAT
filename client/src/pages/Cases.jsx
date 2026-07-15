import { useEffect, useState } from "react";
import { getCases } from "../services/caseApi";
import Navbar from "../components/Navbar";

function Cases() {
  const [cases, setCases] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCases();
  }, []);

  const fetchCases = async () => {
    try {
      const response = await getCases();
      setCases(response.data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        Loading Cases...
      </div>
    );
  }

  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-black text-white p-8">

      <h1 className="text-4xl font-bold mb-8">
        Investigation History
      </h1>

      <div className="overflow-x-auto bg-gray-900 rounded-xl border border-gray-800">

        <table className="w-full">

          <thead>
            <tr className="border-b border-gray-800">
              <th className="p-4 text-left">Case ID</th>
              <th className="p-4 text-left">Risk Score</th>
              <th className="p-4 text-left">Threat Level</th>
              <th className="p-4 text-left">Scam Type</th>
              <th className="p-4 text-left">Date</th>
            </tr>
          </thead>

          <tbody>
            {cases.map((item) => (
              <tr
                key={item._id}
                className="border-b border-gray-800 hover:bg-gray-800"
              >
                <td className="p-4">
                  {item.caseId}
                </td>

                <td className="p-4">
                  {item.score}
                </td>

                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      item.level === "HIGH"
                        ? "bg-red-500/20 text-red-400"
                        : item.level === "MEDIUM"
                        ? "bg-yellow-500/20 text-yellow-400"
                        : "bg-green-500/20 text-green-400"
                    }`}
                  >
                    {item.level}
                  </span>

                </td>

                <td className="p-4">
                  {item.scamType}
                </td>

                <td className="p-4">
                  {new Date(
                    item.createdAt
                  ).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
    </>
  );
}

export default Cases;