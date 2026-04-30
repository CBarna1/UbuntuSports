import React, { useState, useEffect } from 'react';

interface Fixture {
  id: string;
  team1: string;
  team2: string;
  date: string;
  time: string;
  league: string;
}

const Fixtures: React.FC = () => {
  const [fixtures, setFixtures] = useState<Fixture[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFixtures = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/fixtures');
      const data = await response.json();
      setFixtures(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching fixtures:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFixtures(); // Initial fetch
    
    // Fetch new fixtures every 10 seconds
    const interval = setInterval(fetchFixtures, 10000);
    
    return () => clearInterval(interval);
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <div className="px-4 max-w-7xl mx-auto pt-24">
      <h2 className="text-3xl font-bold text-[#222] mb-2">Fixtures & Results</h2>
      <p className="text-lg text-gray-600 mb-6">Upcoming matches from African competitions. Updates every 10 seconds.</p>
      
      {loading && <p className="text-gray-500">Loading fixtures...</p>}
      
      {fixtures.length > 0 && (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-[#ffb300]">
                <th className="border border-gray-300 p-3 text-left">Team 1</th>
                <th className="border border-gray-300 p-3 text-left">Team 2</th>
                <th className="border border-gray-300 p-3 text-center">Date</th>
                <th className="border border-gray-300 p-3 text-center">Time</th>
                <th className="border border-gray-300 p-3 text-left">League</th>
              </tr>
            </thead>
            <tbody>
              {fixtures.map((fixture) => (
                <tr key={fixture.id} className="hover:bg-yellow-50 transition-colors">
                  <td className="border border-gray-300 p-3">{fixture.team1}</td>
                  <td className="border border-gray-300 p-3">{fixture.team2}</td>
                  <td className="border border-gray-300 p-3 text-center">{formatDate(fixture.date)}</td>
                  <td className="border border-gray-300 p-3 text-center font-semibold">{fixture.time}</td>
                  <td className="border border-gray-300 p-3 text-sm text-gray-600">{fixture.league}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Fixtures;
