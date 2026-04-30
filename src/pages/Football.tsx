import React, { useState, useEffect } from 'react';

interface StandingsEntry {
  position: number;
  team: string;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  points: number;
}

const Football: React.FC = () => {
  const [countries, setCountries] = useState<string[]>([]);
  const [standings, setStandings] = useState<StandingsEntry[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<string>('South Africa');
  const [loading, setLoading] = useState(true);

  const fetchCountries = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/standings');
      const data = await response.json();
      setCountries(data);
      if (data.length > 0) {
        setSelectedCountry(data[0]);
      }
    } catch (error) {
      console.error('Error fetching countries:', error);
    }
  };

  const fetchStandings = async (country: string) => {
    setLoading(true);
    try {
      const response = await fetch(`http://localhost:3001/api/standings/${country}`);
      const data = await response.json();
      setStandings(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching standings:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  useEffect(() => {
    fetchStandings(selectedCountry);
    const interval = setInterval(() => fetchStandings(selectedCountry), 20000);
    return () => clearInterval(interval);
  }, [selectedCountry]);

  return (
    <div className="px-4 max-w-7xl mx-auto pt-24">
      <h2 className="text-3xl font-bold text-[#222] mb-2">Football Standings</h2>
      <p className="text-lg text-gray-600 mb-6">Latest news, results, and standings on SADC football leagues and teams.</p>
      
      {countries.length > 0 && (
        <div className="mb-6">
          <label className="block text-sm font-semibold text-[#222] mb-2">Select Country:</label>
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-[#ffb300]"
          >
            {countries.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>
      )}

      {loading && <p className="text-gray-500">Loading standings...</p>}

      {standings.length > 0 && (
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
                  <td className="border border-gray-300 p-3 text-center font-bold">{entry.position}</td>
                  <td className="border border-gray-300 p-3">{entry.team}</td>
                  <td className="border border-gray-300 p-3 text-center">{entry.played}</td>
                  <td className="border border-gray-300 p-3 text-center text-green-600">{entry.wins}</td>
                  <td className="border border-gray-300 p-3 text-center text-yellow-600">{entry.draws}</td>
                  <td className="border border-gray-300 p-3 text-center text-red-600">{entry.losses}</td>
                  <td className="border border-gray-300 p-3 text-center font-bold text-lg">{entry.points}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Football;
