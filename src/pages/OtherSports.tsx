import React from 'react';
import SEO from '../components/SEO';

interface Sport {
  id: string;
  name: string;
  icon: string;
  featured: string;
  description: string;
  events: string[];
}

const OtherSports: React.FC = () => {
  const sports: Sport[] = [
    {
      id: '1',
      name: 'Athletics',
      icon: '🏃',
      featured: 'IAAF Diamond League',
      description: 'Track and field excellence from Southern Africa',
      events: ['100m Sprint', 'Marathon', 'Long Jump', 'Hurdles'],
    },
    {
      id: '2',
      name: 'Basketball',
      icon: '🏀',
      featured: 'AfroBasket Championship',
      description: 'Fast-paced action and rising young talent',
      events: ['Men\'s League', 'Women\'s League', 'Continental Cup', 'All-Star Game'],
    },
    {
      id: '3',
      name: 'Rugby',
      icon: '🏉',
      featured: 'Rugby Championship',
      description: 'South African rugby dominance and regional development',
      events: ['Super Rugby', 'Currie Cup', 'National Team', 'Youth Development'],
    },
    {
      id: '4',
      name: 'Tennis',
      icon: '🎾',
      featured: 'Southern African Open',
      description: 'Grand Slam aspirations and emerging talent',
      events: ['ATP Tour', 'WTA Tour', 'Juniors', 'Doubles'],
    },
    {
      id: '5',
      name: 'Cricket',
      icon: '🏏',
      featured: 'Test & ODI Series',
      description: 'International cricket matches and domestic leagues',
      events: ['Test Series', 'ODIs', 'T20 League', 'World Cup Qualifiers'],
    },
    {
      id: '6',
      name: 'Netball',
      icon: '🎯',
      featured: 'Netball World Cup',
      description: 'Women\'s sport excellence in Southern Africa',
      events: ['National League', 'Regional Championships', 'International Matches', 'Youth Development'],
    },
  ];

  const latestNews = [
    {
      title: 'South African Sprinter Qualifies for Olympics',
      date: 'May 4, 2026',
      sport: 'Athletics',
    },
    {
      title: 'Springboks Dominate Rugby Championship',
      date: 'May 3, 2026',
      sport: 'Rugby',
    },
    {
      title: 'Zimbabwe Basketball Team Eyes World Cup',
      date: 'May 2, 2026',
      sport: 'Basketball',
    },
  ];

  return (
    <>
      <SEO
        title="African Sports Coverage"
        description="Coverage of athletics, basketball, rugby and more across Africa. Follow African sports news beyond football."
        keywords="African sports, athletics, basketball, rugby, African news, SADC sports"
        url="/other-sports"
        type="website"
      />
      <div className="min-h-screen pb-12">
        {/* Hero */}
        <div className="bg-gradient-to-r from-[#222] to-gray-900 text-white px-4 md:px-8 py-12">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-4xl font-bold mb-3">Beyond Football</h1>
            <p className="text-lg text-gray-300">
              Comprehensive coverage of athletics, basketball, rugby, tennis, cricket, and netball across Southern Africa
            </p>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 md:px-8 py-12">
          {/* Sports Grid */}
          <h2 className="text-3xl font-bold text-[#222] mb-8">Featured Sports</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {sports.map((sport) => (
              <div
                key={sport.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                {/* Header */}
                <div className="bg-gradient-to-r from-[#ffb300] to-yellow-500 p-4 flex items-center gap-3">
                  <span className="text-4xl">{sport.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold text-[#222]">{sport.name}</h3>
                    <p className="text-sm text-gray-700">{sport.featured}</p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <p className="text-gray-600 text-sm mb-4">{sport.description}</p>
                  
                  {/* Events */}
                  <div className="border-t pt-4">
                    <p className="text-xs font-bold text-gray-600 mb-3">FEATURED EVENTS</p>
                    <ul className="space-y-2">
                      {sport.events.map((event, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-700">
                          <span className="w-2 h-2 bg-[#ffb300] rounded-full mr-2"></span>
                          {event}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button className="w-full bg-[#ffb300]/10 text-[#222] font-semibold py-3 hover:bg-[#ffb300]/20 transition-colors">
                  View Coverage →
                </button>
              </div>
            ))}
          </div>

          {/* Latest News */}
          <section>
            <h2 className="text-3xl font-bold text-[#222] mb-6">Latest News</h2>
            <div className="space-y-4">
              {latestNews.map((news, idx) => (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-[#222] mb-2 hover:text-[#ffb300]">
                        {news.title}
                      </h3>
                      <p className="text-gray-600 text-sm">{news.date}</p>
                    </div>
                    <span className="bg-[#ffb300] text-[#222] px-3 py-1 rounded text-xs font-bold ml-4 flex-shrink-0">
                      {news.sport}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default OtherSports;
