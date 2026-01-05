import { useEffect, useState } from "react";
import { getEligibilityDashboard } from "../services/api";

const EligibilityDashboard = () => {
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getEligibilityDashboard();
                setRecords(data);
            } catch (err) {
                setError("Failed to fetch records");
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    if (loading) return <p className="text-yellow-300 text-center mt-4">Loading dashboard...</p>;
    if (error) return <p className="text-red-500 text-center mt-4">{error}</p>;

    return (
        <div className="max-w-5xl mx-auto px-6 py-8">
            <h2 className="text-2xl font-bold text-yellow-400 mb-4 text-center">
                Eligibility Dashboard
            </h2>
            <div className="overflow-x-auto bg-gray-900 rounded-lg border border-yellow-400">
                <table className="min-w-full divide-y divide-gray-700">
                    <thead className="bg-gray-800">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                Institution Type
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                Level
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">
                                Eligible
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-700">
                        {records.map((r, idx) => (
                            <tr key={idx} className="hover:bg-gray-800">
                                <td className="px-6 py-4 whitespace-nowrap">{r.institution_type}</td>
                                <td className="px-6 py-4 whitespace-nowrap">{r.level}</td>
                                <td className={`px-6 py-4 whitespace-nowrap ${r.eligible ? "text-green-400" : "text-red-400"}`}>
                                    {r.eligible ? "Yes" : "No"}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default EligibilityDashboard;
