import React, { useState, useEffect } from 'react';
import SEO from '../components/SEO';
import useBackgroundSync from '../hooks/useBackgroundSync';

interface StandingsEntry {
  position: number;
  team: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  points: number;
  logo?: string;
}

const Football: React.FC = () => {
  const [selectedCountry, setSelectedCountry] = useState<string>('South Africa');

  // Fetch countries with background sync
  const { data: countries, loading: countriesLoading } = useBackgroundSync(
    async () => {
      const response = await fetch('http://localhost:3001/api/standings');
      if (!response.ok) throw new Error('Failed to fetch countries');
      return response.json();
    },
    { interval: 60000, defaultValue: ['South Africa'] }
  );

  // Update selected country if countries list changes and current selection not available
  useEffect(() => {
    if (Array.isArray(countries) && countries.length > 0 && !countries.includes(selectedCountry)) {
      setSelectedCountry(countries[0]);
    }
  }, [countries]);

  // Fetch standings for selected country
  const {
    data: standings,
    loading,
    lastUpdated,
    isUpdating,
  } = useBackgroundSync(
    async () => {
      const response = await fetch(`http://localhost:3001/api/standings/${selectedCountry}`);
      if (!response.ok) {
        // If API fails, return empty array instead of null
        return [];
      }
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
        title="Football Standings"
        description="Latest SADC league standings and team statistics from South Africa, Angola, Zambia, Zimbabwe and across Southern Africa."
        keywords="football standings, SADC league, African football standings, team stats"
        url="/football"
        type="website"
      />
      <div className="px-4 max-w-7xl mx-auto pt-24">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-3xl font-bold text-[#222] mb-2">Football Standings</h2>
            <p className="text-lg text-gray-600">Latest news, results, and standings on SADC football leagues and teams.</p>
          </div>
          <div className="text-sm text-gray-500 text-right">
            {lastUpdated && (
              <p>Last updated: <span className={isUpdating ? 'animate-pulse' : ''}>{formatTime(lastUpdated)}</span></p>
            )}
          </div>
        </div>
      
      {countries.length > 0 && (
        <div className="mb-6">
          <label className="block text-sm font-semibold text-[#222] mb-2">Select Country:</label>
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#ffb300]"
            disabled={countriesLoading}
          >
            {Array.isArray(countries) && countries.map((country: string) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>
      )}

      {loading && <p className="text-gray-500">Loading standings...</p>}

      {Array.isArray(standings) && standings.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-[#ffb300]">
                <th className="border border-gray-300 p-3 text-center">Pos</th>
                <th className="border border-gray-300 p-3 text-left">Team</th>
                <th className="border border-gray-300 p-3 text-center">P</th>
                <th className="border border-gray-300 p-3 text-center">W</th>
                <th className="border border-gray-300 p-3 text-center">D</th>
                <th className="border border-gray-300 p-3 text-center">L</th>
                <th className="border border-gray-300 p-3 text-center font-bold">Pts</th>
              </tr>
            </thead>
            <tbody>
              {standings.map((entry) => (
                <tr key={entry.position} className="hover:bg-yellow-50 transition-colors">
                  <td className="border border-gray-300 p-3 text-center font-bold text-lg">{entry.position}</td>
                  <td className="border border-gray-300 p-3">
                    <div className="flex items-center gap-3">
                      {entry.logo && (
                        <img 
                          src={entry.logo} 
                          alt={entry.team} 
                          className="w-8 h-8 object-contain flex-shrink-0"
                          onError={(e) => { e.currentTarget.style.display = 'none'; }}
                        />
                      )}
                      <span className="font-semibold text-[#222]">{entry.team}</span>
                    </div>
                  </td>
                  <td className="border border-gray-300 p-3 text-center">{entry.played}</td>
                  <td className="border border-gray-300 p-3 text-center text-green-600 font-semibold">{entry.wins}</td>
                  <td className="border border-gray-300 p-3 text-center text-yellow-600 font-semibold">{entry.draws}</td>
                  <td className="border border-gray-300 p-3 text-center text-red-600 font-semibold">{entry.losses}</td>
                  <td className="border border-gray-300 p-3 text-center font-bold text-lg bg-[#ffb300]/10">{entry.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      </div>
    </>
  );
};

export default Football;
