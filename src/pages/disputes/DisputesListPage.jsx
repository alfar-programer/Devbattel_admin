import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

const DisputesListPage = () => {
  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDisputes();
  }, []);

  const fetchDisputes = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/disputes');
      if (response.data.success) {
        setDisputes(response.data.data);
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      setError('Failed to fetch disputes');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-400">Loading disputes...</div>;
  if (error) return <div className="p-8 text-center text-red-400">Error: {error}</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-white">Disputed Battles</h1>
        <button 
          onClick={fetchDisputes}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
        >
          Refresh
        </button>
      </div>

      <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-800 text-gray-300 uppercase text-xs">
            <tr>
              <th className="px-6 py-4 font-semibold">Battle ID</th>
              <th className="px-6 py-4 font-semibold">Players</th>
              <th className="px-6 py-4 font-semibold">Submissions</th>
              <th className="px-6 py-4 font-semibold">Disputed At</th>
              <th className="px-6 py-4 font-semibold">Reason</th>
              <th className="px-6 py-4 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {disputes.length === 0 ? (
              <tr>
                <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                  No active disputes found.
                </td>
              </tr>
            ) : (
              disputes.map((dispute) => (
                <tr key={dispute.id} className="hover:bg-gray-800/50 transition">
                  <td className="px-6 py-4 text-sm font-mono text-indigo-400">
                    {dispute.id.split('-')[0]}...
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col text-sm text-gray-300">
                      <span>{dispute.player1.username} ({dispute.player1.rating})</span>
                      <span className="text-gray-500">vs</span>
                      <span>{dispute.player2?.username || 'Unknown'} ({dispute.player2?.rating || '?'})</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">
                    {dispute._count.submissions}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">
                    {new Date(dispute.updatedAt).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400 max-w-xs truncate">
                    {dispute.disputeReason}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <Link 
                      to={`/disputes/${dispute.id}`}
                      className="text-indigo-400 hover:text-indigo-300 font-medium"
                    >
                      Review
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DisputesListPage;
