import { useState, useEffect } from "react";
import { checkEligibility, getEligibilityDashboard } from "../services/api";

const EligibilityPage = () => {
  const [institutionType, setInstitutionType] = useState("Federal University");
  const [level, setLevel] = useState("100 Level");
  const [status, setStatus] = useState(null);
  const [dashboard, setDashboard] = useState([]);

  const handleCheck = async (e) => {
    e.preventDefault();
    try {
      const res = await checkEligibility(institutionType, level);
      setStatus(res);
      fetchDashboard();
    } catch (err) {
      setStatus({ eligible: false });
    }
  };

  const fetchDashboard = async () => {
    const data = await getEligibilityDashboard();
    setDashboard(data);
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-950 text-white px-4 py-8">
      <div className="w-full max-w-xl bg-gray-900 border border-yellow-400 rounded-xl p-6 mb-6">
        <h2 className="text-2xl font-bold text-yellow-400 mb-4 text-center">
          Eligibility Checker
        </h2>

        <form onSubmit={handleCheck} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm">Institution Type</label>
            <select
              value={institutionType}
              onChange={(e) => setInstitutionType(e.target.value)}
              className="w-full p-2 rounded bg-gray-800 border border-gray-600"
            >
              <option>Federal University</option>
              <option>State University</option>
              <option>Polytechnic</option>
              <option>College of Education</option>
            </select>
          </div>

          <div>
            <label className="block mb-1 text-sm">Level</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="w-full p-2 rounded bg-gray-800 border border-gray-600"
            >
              <option>100 Level</option>
              <option>200 Level</option>
              <option>300 Level</option>
              <option>400 Level</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-400 text-black py-2 rounded-lg font-semibold hover:bg-yellow-300 transition"
          >
            Check Eligibility
          </button>
        </form>

        {status && (
          <div
            className={`mt-4 p-3 rounded text-center ${
              status.eligible ? "bg-green-900 text-green-300" : "bg-red-900 text-red-300"
            }`}
          >
            {status.eligible
              ? "You are eligible for the NELFUND student loan."
              : "You are not eligible for the NELFUND student loan."}
          </div>
        )}
      </div>

      <div className="w-full max-w-xl bg-gray-900 border border-yellow-400 rounded-xl p-6">
        <h3 className="text-xl font-bold text-yellow-400 mb-4 text-center">Eligibility Dashboard</h3>
        <table className="w-full text-left border-collapse border border-gray-600">
          <thead>
            <tr>
              <th className="border px-2 py-1">Institution Type</th>
              <th className="border px-2 py-1">Level</th>
              <th className="border px-2 py-1">Eligible</th>
            </tr>
          </thead>
          <tbody>
            {dashboard.map((rec, idx) => (
              <tr key={idx}>
                <td className="border px-2 py-1">{rec.institution_type}</td>
                <td className="border px-2 py-1">{rec.level}</td>
                <td className="border px-2 py-1">{rec.eligible ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EligibilityPage;
