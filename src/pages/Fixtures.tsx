import React from 'react';
import SEO from '../components/SEO';
import useBackgroundSync from '../hooks/useBackgroundSync';

interface Fixture {
  id: string;
  team1: string;
  team2: string;
  date: string;
  time: string;
  league: string;
  logo1?: string;
  logo2?: string;
}

const Fixtures: React.FC = () => {
  // Fetch fixtures with background sync (1 minute interval)
  const { data: fixtures = [], loading, lastUpdated, isUpdating } = useBackgroundSync(
    async () => {
      const response = await fetch('http://localhost:3001/api/fixtures');
      if (!response.ok) return [];
      return response.json();
    },
    { interval: 60000, defaultValue: [] }
  );

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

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
        title="Football Fixtures & Results"
        description="Upcoming football fixtures and match results from SADC competitions. Get fixtures from South Africa, Zambia, Zimbabwe, Angola and across Southern Africa with live updates."
        keywords="football fixtures, match results, upcoming matches, SADC fixtures, African football"
        url="/fixtures"
        type="website"
      />
      <div className="px-4 max-w-7xl mx-auto pt-24">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-3xl font-bold text-[#222] mb-2">Fixtures & Results</h2>
            <p className="text-lg text-gray-600">Upcoming matches from African competitions. Updates every minute.</p>
          </div>
          <div className="text-sm text-gray-500 text-right">
            {lastUpdated && (
              <p>Last updated: <span className={isUpdating ? 'animate-pulse' : ''}>{formatTime(lastUpdated)}</span></p>
            )}
          </div>
        </div>\n      
      {loading && <p className="text-gray-500">Loading fixtures...</p>}
      
      {Array.isArray(fixtures) && fixtures.length > 0 && (
        <div className="space-y-4">
          {fixtures.map((fixture) => (
            <div key={fixture.id} className="border border-gray-300 rounded-lg overflow-hidden hover:shadow-lg transition-shadow bg-white p-4">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                {/* Team 1 */}
                <div className="flex items-center gap-3 md:col-span-2">
                  {fixture.logo1 && (
                    <img 
                      src={fixture.logo1} 
                      alt={fixture.team1} 
                      className="w-10 h-10 object-contain flex-shrink-0"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  )}
                  <p className="font-semibold text-[#222]">{fixture.team1}</p>
                </div>

                {/* VS and Date */}
                <div className="flex flex-col items-center">
                  <p className="text-xs text-gray-500 font-bold">VS</p>
                  <p className="text-sm font-semibold text-gray-700">{formatDate(fixture.date)}</p>
                </div>

                {/* Team 2 */}
                <div className="flex items-center gap-3 justify-end md:col-span-2">
                  <p className="font-semibold text-[#222]">{fixture.team2}</p>
                  {fixture.logo2 && (
                    <img 
                      src={fixture.logo2} 
                      alt={fixture.team2} 
                      className="w-10 h-10 object-contain flex-shrink-0"
                      onError={(e) => { e.currentTarget.style.display = 'none'; }}
                    />
                  )}
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-gray-200 flex justify-between text-sm text-gray-600">
                <span className="font-bold text-[#ffb300]">{fixture.time}</span>
                <span className="text-xs">{fixture.league}</span>
              </div>
            </div>
          ))}
        </div>
      )}
      </div>
    </>
  );
};

export default Fixtures;
