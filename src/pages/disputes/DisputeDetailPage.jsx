import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';

const DisputeDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [battle, setBattle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [resolving, setResolving] = useState(false);
  const [winnerId, setWinnerId] = useState('');
  const [reason, setReason] = useState('');

  useEffect(() => {
    fetchBattleDetail();
  }, [id]);

  const fetchBattleDetail = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/admin/disputes/${id}`);
      if (response.data.success) {
        setBattle(response.data.data);
      } else {
        setError(response.data.message);
      }
    } catch (err) {
      setError('Failed to fetch battle details');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleResolve = async (e) => {
    e.preventDefault();
    if (!winnerId) return alert('Please select a winner or draw');

    try {
      setResolving(true);
      const response = await api.post('/admin/disputes/resolve', {
        battleId: id,
        winnerId: winnerId === 'draw' ? null : winnerId,
        reason
      });

      if (response.data.success) {
        alert('Dispute resolution enqueued successfully');
        navigate('/disputes');
      } else {
        alert(response.data.message);
      }
    } catch (err) {
      alert('Failed to resolve dispute');
      console.error(err);
    } finally {
      setResolving(false);
    }
  };

  if (loading) return <div className="p-8 text-center text-gray-400">Loading battle details...</div>;
  if (error) return <div className="p-8 text-center text-red-400">Error: {error}</div>;
  if (!battle) return <div className="p-8 text-center text-gray-500">Battle not found</div>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center mb-6">
        <button 
          onClick={() => navigate('/disputes')}
          className="mr-4 text-gray-400 hover:text-white"
        >
          ← Back
        </button>
        <h1 className="text-2xl font-bold text-white">Dispute Review: {battle.id}</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Context & Timeline */}
        <div className="lg:col-span-2 space-y-6">
          {/* Dispute Context */}
          <div className="bg-gray-900 p-5 rounded-lg border border-red-900/30">
            <h2 className="text-red-400 font-semibold mb-2 flex items-center">
              <span className="mr-2">⚠️</span> Dispute Details
            </h2>
            <p className="text-gray-300 bg-gray-950 p-3 rounded border border-gray-800 italic">
              "{battle.disputeReason || 'No reason provided'}"
            </p>
          </div>

          {/* Submission Timeline */}
          <div className="bg-gray-900 rounded-lg border border-gray-800 overflow-hidden">
            <div className="px-5 py-4 border-b border-gray-800">
              <h2 className="text-lg font-semibold text-white">Submission Timeline</h2>
            </div>
            <div className="p-0">
              <table className="w-full text-left text-sm">
                <thead className="bg-gray-800/50 text-gray-400 uppercase text-xs">
                  <tr>
                    <th className="px-5 py-3">Player</th>
                    <th className="px-5 py-3">Language</th>
                    <th className="px-5 py-3">Status</th>
                    <th className="px-5 py-3">Test Cases</th>
                    <th className="px-5 py-3">Time</th>
                    <th className="px-5 py-3">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {battle.submissions.length === 0 ? (
                    <tr>
                      <td colSpan="6" className="px-5 py-8 text-center text-gray-500">
                        No submissions recorded for this battle.
                      </td>
                    </tr>
                  ) : (
                    battle.submissions.map((sub) => (
                      <tr key={sub.id} className="hover:bg-gray-800/30">
                        <td className="px-5 py-3 text-white">
                          {sub.userId === battle.player1Id ? battle.player1.username : battle.player2.username}
                        </td>
                        <td className="px-5 py-3 text-gray-400">{sub.language}</td>
                        <td className="px-5 py-3">
                          <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            sub.status === 'ACCEPTED' ? 'bg-green-900/30 text-green-400' : 'bg-red-900/30 text-red-400'
                          }`}>
                            {sub.status}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-gray-300">
                          {sub.testCasesPassed} / {sub.testCasesTotal}
                        </td>
                        <td className="px-5 py-3 text-gray-400">
                          {sub.executionTime ? `${sub.executionTime}ms` : '-'}
                        </td>
                        <td className="px-5 py-3 text-gray-500">
                          {new Date(sub.createdAt).toLocaleTimeString()}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Resolution Panel */}
        <div className="space-y-6">
          <div className="bg-gray-900 p-6 rounded-lg border border-indigo-900/30 sticky top-6">
            <h2 className="text-xl font-bold text-white mb-6">Resolve Dispute</h2>
            
            <form onSubmit={handleResolve} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-3">
                  Assign Winner
                </label>
                <div className="space-y-3">
                  <label className="flex items-center p-3 rounded border border-gray-800 cursor-pointer hover:bg-gray-800 transition">
                    <input 
                      type="radio" 
                      name="winner" 
                      value={battle.player1Id}
                      checked={winnerId === battle.player1Id}
                      onChange={(e) => setWinnerId(e.target.value)}
                      className="w-4 h-4 text-indigo-600 bg-gray-700 border-gray-600"
                    />
                    <div className="ml-3">
                      <div className="text-sm font-medium text-white">{battle.player1.username}</div>
                      <div className="text-xs text-gray-500">Rating: {battle.player1.rating}</div>
                    </div>
                  </label>

                  <label className="flex items-center p-3 rounded border border-gray-800 cursor-pointer hover:bg-gray-800 transition">
                    <input 
                      type="radio" 
                      name="winner" 
                      value={battle.player2Id}
                      checked={winnerId === battle.player2Id}
                      onChange={(e) => setWinnerId(e.target.value)}
                      className="w-4 h-4 text-indigo-600 bg-gray-700 border-gray-600"
                    />
                    <div className="ml-3">
                      <div className="text-sm font-medium text-white">{battle.player2.username}</div>
                      <div className="text-xs text-gray-500">Rating: {battle.player2.rating}</div>
                    </div>
                  </label>

                  <label className="flex items-center p-3 rounded border border-gray-800 cursor-pointer hover:bg-gray-800 transition">
                    <input 
                      type="radio" 
                      name="winner" 
                      value="draw"
                      checked={winnerId === 'draw'}
                      onChange={(e) => setWinnerId(e.target.value)}
                      className="w-4 h-4 text-indigo-600 bg-gray-700 border-gray-600"
                    />
                    <div className="ml-3 text-sm font-medium text-white">Draw (No Winner)</div>
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">
                  Resolution Reason
                </label>
                <textarea 
                  rows="4"
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Explain why this decision was made..."
                  className="w-full bg-gray-950 border border-gray-800 rounded p-3 text-sm text-gray-300 focus:ring-1 focus:ring-indigo-500 outline-none"
                  required
                ></textarea>
              </div>

              <button 
                type="submit"
                disabled={resolving}
                className={`w-full py-3 rounded font-bold text-white transition ${
                  resolving ? 'bg-gray-700' : 'bg-indigo-600 hover:bg-indigo-500'
                }`}
              >
                {resolving ? 'Processing...' : 'Confirm Resolution'}
              </button>
              
              <p className="text-[10px] text-center text-gray-500 leading-relaxed">
                Confirming will update battle winner, revert previous rating changes, 
                and apply new Elo calculations based on this result.
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisputeDetailPage;
