import React, { useState, useEffect } from 'react';

interface Competition {
  id: string;
  name: string;
  country: string;
  teams: number;
  season: string;
}

const Competitions: React.FC = () => {
  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCompetitions = async () => {
    try {
      const response = await fetch('http://localhost:3001/api/competitions');
      const data = await response.json();
      setCompetitions(data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching competitions:', error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCompetitions(); // Initial fetch
    
    // Fetch competitions every 30 seconds
    const interval = setInterval(fetchCompetitions, 30000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="px-4 max-w-7xl mx-auto pt-24">
      <h2 className="text-3xl font-bold text-[#222] mb-2">Competitions</h2>
      <p className="text-lg text-gray-600 mb-6">Information on SADC football tournaments and leagues.</p>
      
      {loading && <p className="text-gray-500">Loading competitions...</p>}
      
      {competitions.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {competitions.map((comp) => (
            <div key={comp.id} className="border border-gray-300 rounded-lg p-4 hover:shadow-lg transition-shadow bg-white">
              <h3 className="text-lg font-bold text-[#222] mb-2">{comp.name}</h3>
              <div className="space-y-2 text-sm text-gray-700">
                <p><span className="font-semibold">Country:</span> {comp.country}</p>
                <p><span className="font-semibold">Teams:</span> {comp.teams}</p>
                <p><span className="font-semibold">Season:</span> {comp.season}</p>
              </div>
              <button className="mt-4 w-full bg-[#ffb300] text-[#222] py-2 rounded font-semibold hover:bg-yellow-400 transition-colors">
                View Standings
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Competitions;
