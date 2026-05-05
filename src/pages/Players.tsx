import React from 'react';
import SEO from '../components/SEO';

interface Player {
  id: string;
  name: string;
  team: string;
  position: string;
  country: string;
  goals: number;
  assists: number;
  appearances: number;
  image?: string;
}

const Players: React.FC = () => {
  const topPlayers: Player[] = [
    {
      id: '1',
      name: 'Themba Zwane',
      team: 'Mamelodi Sundowns',
      position: 'Midfielder',
      country: 'South Africa',
      goals: 8,
      assists: 12,
      appearances: 24,
      image: 'https://via.placeholder.com/150?text=T+Zwane',
    },
    {
      id: '2',
      name: 'Knowledge Musona',
      team: 'Kaizer Chiefs',
      position: 'Forward',
      country: 'Zimbabwe',
      goals: 12,
      assists: 5,
      appearances: 20,
      image: 'https://via.placeholder.com/150?text=K+Musona',
    },
    {
      id: '3',
      name: 'Peter Shalulile',
      team: 'Mamelodi Sundowns',
      position: 'Forward',
      country: 'Namibia',
      goals: 15,
      assists: 7,
      appearances: 25,
      image: 'https://via.placeholder.com/150?text=P+Shalulile',
    },
    {
      id: '4',
      name: 'Khama Billiat',
      team: 'SuperSport United',
      position: 'Winger',
      country: 'Zimbabwe',
      goals: 10,
      assists: 8,
      appearances: 22,
      image: 'https://via.placeholder.com/150?text=K+Billiat',
    },
    {
      id: '5',
      name: 'Telford Vice',
      team: 'Orlando Pirates',
      position: 'Midfielder',
      country: 'South Africa',
      goals: 6,
      assists: 10,
      appearances: 23,
      image: 'https://via.placeholder.com/150?text=T+Vice',
    },
    {
      id: '6',
      name: 'Fashion Sakala',
      team: 'Zanaco FC',
      position: 'Forward',
      country: 'Zambia',
      goals: 9,
      assists: 4,
      appearances: 19,
      image: 'https://via.placeholder.com/150?text=F+Sakala',
    },
  ];

  return (
    <>
      <SEO
        title="Player Profiles & Stats"
        description="African football star profiles, statistics and career information. Discover top players from SADC leagues and teams."
        keywords="player profiles, football stats, African players, player statistics, SADC players"
        url="/players"
        type="website"
      />
      <div className="min-h-screen pb-12">
        <div className="px-4 max-w-7xl mx-auto pt-24">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-[#222] mb-2">Top SADC Players</h2>
            <p className="text-lg text-gray-600">Star performers from Southern African football leagues</p>
          </div>

          {/* Players Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topPlayers.map((player) => (
              <div
                key={player.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                {/* Player Image */}
                <div className="bg-gradient-to-r from-[#ffb300] to-yellow-500 p-6 flex justify-center">
                  <img
                    src={player.image}
                    alt={player.name}
                    className="w-24 h-24 rounded-full border-4 border-white"
                  />
                </div>

                {/* Player Info */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#222] mb-1">{player.name}</h3>
                  <p className="text-sm text-[#ffb300] font-semibold mb-3">{player.team}</p>
                  
                  <div className="space-y-2 mb-4 border-t pt-3">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Position:</span>
                      <span className="font-semibold text-[#222]">{player.position}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Country:</span>
                      <span className="font-semibold text-[#222]">{player.country}</span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 border-t pt-3">
                    <div className="text-center">
                      <p className="text-2xl font-bold text-[#ffb300]">{player.goals}</p>
                      <p className="text-xs text-gray-600">Goals</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-[#ffb300]">{player.assists}</p>
                      <p className="text-xs text-gray-600">Assists</p>
                    </div>
                    <div className="text-center">
                      <p className="text-2xl font-bold text-[#ffb300]">{player.appearances}</p>
                      <p className="text-xs text-gray-600">Apps</p>
                    </div>
                  </div>

                  <button className="mt-4 w-full bg-[#ffb300] text-[#222] py-2 rounded font-semibold hover:bg-yellow-400 transition-colors">
                    View Profile
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Players;
