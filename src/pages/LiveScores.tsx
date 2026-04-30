import React, { useState, useEffect } from 'react';

interface Match {
  id: string;
  team1: string;
  team2: string;
  score1: number;
  score2: number;
  status: string;
  minute: string;
}

const LiveScores: React.FC = () => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchScores = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/live-scores');
      const data = await response.json();
      setMatches(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching scores:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScores(); // Initial fetch
    
    // Fetch new scores every 5 seconds
    const interval = setInterval(fetchScores, 5000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="px-4 max-w-7xl mx-auto pt-24">
      <h2 className="text-3xl font-bold text-[#222] mb-2">Live Scores</h2>
      <p className="text-lg text-gray-600 mb-6">Real-time scores from ongoing matches. Updates every 5 seconds.</p>
      
      {loading && <p className="text-gray-500">Loading scores...</p>}
      
      {matches.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-[#ffb300]">
                <th className="border border-gray-300 p-3 text-left">Team 1</th>
                <th className="border border-gray-300 p-3 text-center">Score</th>
                <th className="border border-gray-300 p-3 text-left">Team 2</th>
                <th className="border border-gray-300 p-3 text-center">Status</th>
                <th className="border border-gray-300 p-3 text-center">Min</th>
              </tr>
            </thead>
            <tbody>
              {matches.map((match) => (
                <tr key={match.id} className="hover:bg-yellow-50 transition-colors">
                  <td className="border border-gray-300 p-3">{match.team1}</td>
                  <td className="border border-gray-300 p-3 font-bold text-center text-lg">
                    {match.score1} - {match.score2}
                  </td>
                  <td className="border border-gray-300 p-3">{match.team2}</td>
                  <td className="border border-gray-300 p-3 text-center">
                    <span className={`px-3 py-1 rounded text-white text-sm ${
                      match.status === 'Live' ? 'bg-red-500' : 'bg-blue-500'
                    }`}>
                      {match.status}
                    </span>
                  </td>
                  <td className="border border-gray-300 p-3 text-center">{match.minute}'</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default LiveScores;
