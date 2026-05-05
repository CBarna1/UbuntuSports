import React from 'react';
import SEO from '../components/SEO';
import useBackgroundSync from '../hooks/useBackgroundSync';

interface Match {
  id: string;
  team1: string;
  team2: string;
  score1: number;
  score2: number;
  status: string;
  minute: string;
  logo1?: string;
  logo2?: string;
}

const LiveScores: React.FC = () => {
  // Fetch live scores with background sync (30 second interval for live data)
  const { data: matches = [], loading, lastUpdated, isUpdating } = useBackgroundSync(
    async () => {
      const response = await fetch('http://localhost:3001/api/live-scores');
      if (!response.ok) return [];
      return response.json();
    },
    { interval: 30000, defaultValue: [] }
  );

  const formatTime = (date: Date | null) => {
    if (!date) return 'Never';
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    if (diffSecs < 60) return `${diffSecs}s ago`;
    if (diffMins === 1) return '1 min ago';
    return `${diffMins} mins ago`;
  };

  return (
    <>
      <SEO
        title="Live Football Scores"
        description="Real-time live scores from African football matches. Track live updates from SADC competitions, leagues and tournaments across Southern Africa."
        keywords="live scores, football scores, live updates, SADC matches, African football"
        url="/live-scores"
        type="website"
      />
      <div className="px-4 max-w-7xl mx-auto pt-24">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-3xl font-bold text-[#222] mb-2">Live Scores</h2>
            <p className="text-lg text-gray-600">Real-time scores from ongoing matches. Updates every 30 seconds.</p>
          </div>
          <div className="text-sm text-gray-500 text-right">
            {lastUpdated && (
              <p>Last updated: <span className={isUpdating ? 'animate-pulse' : ''}>{formatTime(lastUpdated)}</span></p>
            )}
          </div>
        </div>
      
      {loading && <p className="text-gray-500">Loading scores...</p>}
      
      {Array.isArray(matches) && matches.length > 0 && (
        <div className="space-y-4">
          {matches.map((match) => (
            <div key={match.id} className="border border-gray-300 rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white">
              <div className="grid grid-cols-3 items-center">
                {/* Team 1 */}
                <div className="p-4 flex flex-col items-center text-center border-r">
                  {match.logo1 && (
                    <img 
                      src={match.logo1} 
                      alt={match.team1} 
                      className="w-12 h-12 object-contain mb-2"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  )}
                  <p className="font-semibold text-sm text-[#222]">{match.team1}</p>
                </div>

                {/* Score & Status */}
                <div className="p-4 flex flex-col items-center bg-[#ffb300]/10">
                  <div className="text-3xl font-bold text-[#222] mb-2">
                    {match.score1} - {match.score2}
                  </div>
                  <span className={`px-3 py-1 rounded text-white text-xs font-bold ${
                    match.status === 'Live' ? 'bg-red-500' : 'bg-blue-500'
                  }`}>
                    {match.status} {match.minute}'
                  </span>
                </div>

                {/* Team 2 */}
                <div className="p-4 flex flex-col items-center text-center border-l">
                  {match.logo2 && (
                    <img 
                      src={match.logo2} 
                      alt={match.team2} 
                      className="w-12 h-12 object-contain mb-2"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  )}
                  <p className="font-semibold text-sm text-[#222]">{match.team2}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      </div>
    </>
  );
};

export default LiveScores;
