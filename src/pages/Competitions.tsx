import React from 'react';
import SEO from '../components/SEO';
import useBackgroundSync from '../hooks/useBackgroundSync';

interface Competition {
  id: string;
  name: string;
  country: string;
  teams: number;
  season: string;
  logo?: string;
  flag?: string;
}

const Competitions: React.FC = () => {
  // Fetch competitions with background sync (1 minute interval)
  const { data: competitions = [], loading, lastUpdated, isUpdating } = useBackgroundSync(
    async () => {
      const response = await fetch('http://localhost:3001/api/competitions');
      if (!response.ok) return [];
      return response.json();
    },
    { interval: 60000, defaultValue: [] }
  );

  const formatTime = (date: Date | null) => {
    if (!date) return 'Never';
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    if (diffMins < 1) return 'Just now';
    if (diffMins === 1) return '1 min ago';
    return `${diffMins} mins ago`;
  };

  return (
    <>
      <SEO
        title="African Football Competitions"
        description="CAF and SADC football competition information, tournaments and league details from across Southern Africa."
        keywords="CAF competitions, SADC tournaments, African football leagues, competitions"
        url="/competitions"
        type="website"
      />
      <div className="px-4 max-w-7xl mx-auto pt-24">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-3xl font-bold text-[#222] mb-2">Competitions</h2>
            <p className="text-lg text-gray-600">Information on SADC football tournaments and leagues.</p>
          </div>
          <div className="text-sm text-gray-500 text-right">
            {lastUpdated && (
              <p>Last updated: <span className={isUpdating ? 'animate-pulse' : ''}>{formatTime(lastUpdated)}</span></p>
            )}
          </div>
        </div>
      
      {loading && <p className="text-gray-500">Loading competitions...</p>}
      
      {Array.isArray(competitions) && competitions.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {competitions.map((comp) => (
            <div key={comp.id} className="border border-gray-300 rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white">
              {/* Header with flag */}
              <div className="bg-[#ffb300]/20 p-4 flex items-start justify-between">
                <div>
                  {comp.logo && (
                    <img 
                      src={comp.logo} 
                      alt={comp.name} 
                      className="w-12 h-12 object-contain mb-2"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  )}
                  <h3 className="text-lg font-bold text-[#222]">{comp.name}</h3>
                </div>
                {comp.flag && (
                  <img 
                    src={comp.flag} 
                    alt={comp.country} 
                    className="w-10 h-10 object-contain rounded"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                )}
              </div>

              {/* Details */}
              <div className="p-4 space-y-3 text-sm text-gray-700">
                <div className="flex justify-between">
                  <span className="font-semibold">Country:</span>
                  <span className="text-[#222]">{comp.country}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Teams:</span>
                  <span className="text-[#222] font-bold">{comp.teams}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold">Season:</span>
                  <span className="text-[#222]">{comp.season}</span>
                </div>
              </div>

              {/* Button */}
              <div className="p-4 border-t border-gray-200">
                <button className="w-full bg-[#ffb300] text-[#222] py-2 rounded font-semibold hover:bg-yellow-400 transition-colors">
                  View Standings
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      </div>
    </>
  );
};

export default Competitions;
