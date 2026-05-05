import React, { useState } from 'react';
import SEO from '../components/SEO';

const Home: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch('http://localhost:3001/api/newsletter/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: data.message });
        setEmail('');
      } else {
        setMessage({ type: 'error', text: data.error });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to subscribe. Please try again.' });
    } finally {
      setLoading(false);
    }
  };
  const featuredStories = [
    {
      title: 'Mamelodi Sundowns stretch unbeaten run in continental qualifier',
      league: 'South Africa',
      time: '12 min ago',
    },
    {
      title: 'Young Buffaloes edge Mbabane Highlanders in dramatic stoppage winner',
      league: 'Eswatini',
      time: '38 min ago',
    },
    {
      title: 'Petro de Luanda and Sagrada split points in title race showdown',
      league: 'Angola',
      time: '1 hr ago',
    },
  ];

  const upcomingFixtures = [
    { match: 'Kaizer Chiefs vs Orlando Pirates', competition: 'DStv Premiership', time: 'Today, 19:30' },
    { match: 'Power Dynamos vs Nkana FC', competition: 'Zambia Super League', time: 'Today, 17:00' },
    { match: 'Simba Bhora vs Dynamos Harare', competition: 'Zimbabwe Premier Soccer League', time: 'Tomorrow, 15:00' },
  ];

  return (
    <>
      <SEO
        title="SADC Football Pulse"
        description="Breaking news, fixtures, live scores and analysis from Southern African football. Follow your favorite teams from Angola, South Africa, Zambia, Zimbabwe and across SADC."
        keywords="SADC football, African football, Southern Africa sports, soccer news, live scores"
        url="/"
        type="website"
      />
      <div className="min-h-screen pb-12">
        {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#222] to-gray-900 text-white px-4 md:px-8 py-16 md:py-24">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <p className="text-[#ffb300] text-sm md:text-base font-semibold tracking-wider uppercase mb-4">Live from Southern Africa</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">SADC Football Pulse</h1>
            <p className="text-gray-300 text-lg md:text-xl max-w-2xl">
              Matchday updates, transfer headlines, and table movement from every corner of the region.
            </p>
          </div>
          <div className="bg-[#222] bg-opacity-50 border-l-4 border-[#ffb300] p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-[#ffb300] mb-2">Top Story</h2>
            <p className="text-gray-200">CAF qualifiers tighten as three SADC clubs secure away goals before second legs.</p>
            <span className="text-gray-400 text-sm mt-2 inline-block">Updated 5 minutes ago</span>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="max-w-6xl mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Breaking Headlines */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="bg-[#ffb300] text-[#222] px-6 py-4 font-bold text-lg">
                Breaking Headlines
              </div>
              <ul className="divide-y">
                {featuredStories.map((story) => (
                  <li key={story.title} className="p-6 hover:bg-gray-50 transition-colors cursor-pointer border-b">
                    <p className="text-lg font-semibold text-[#222] mb-2">{story.title}</p>
                    <div className="text-sm text-gray-600">
                      <span className="font-medium">{story.league}</span> • <span>{story.time}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Sidebar */}
          <div>
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h3 className="text-xl font-bold text-[#222] mb-4">Regional Watch</h3>
              <p className="text-gray-600 text-sm">
                Track momentum shifts across Angola, Botswana, Eswatini, Lesotho, Malawi, Mozambique, Namibia, South Africa, Tanzania, Zambia, and Zimbabwe.
              </p>
            </div>
          </div>
        </div>

        {/* Upcoming Fixtures */}
        <div className="mt-12 bg-gradient-to-r from-[#ffb300] to-yellow-500 rounded-lg shadow-lg overflow-hidden">
          <div className="bg-[#ffb300] text-[#222] px-6 py-4 font-bold text-lg">
            Upcoming Fixtures
          </div>
          <ul className="divide-y">
            {upcomingFixtures.map((fixture) => (
              <li key={fixture.match} className="p-6 hover:bg-gray-50 transition-colors border-b bg-white">
                <p className="text-lg font-semibold text-[#222] mb-1">{fixture.match}</p>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{fixture.competition}</span>
                  <span className="font-bold text-[#ffb300]">{fixture.time}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 bg-gradient-to-r from-[#ffb300] to-yellow-500 rounded-lg shadow-lg p-8 md:p-12">
          <h2 className="text-3xl font-bold text-[#222] mb-2">Get Bi-Weekly SADC Updates</h2>
          <p className="text-[#222] mb-6">Subscribe to our newsletter and receive comprehensive football coverage every two weeks, delivered straight to your inbox.</p>
          
          {message && (
            <div className={`mb-4 p-4 rounded-lg ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
              {message.text}
            </div>
          )}
          
          <form className="flex flex-col sm:flex-row gap-4" onSubmit={handleNewsletterSubmit}>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 rounded-lg text-[#222] placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#222]"
              required
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-[#222] text-[#ffb300] font-bold px-8 py-3 rounded-lg hover:bg-gray-800 disabled:bg-gray-600 transition-colors whitespace-nowrap"
            >
              {loading ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>
        </div>
      </section>
      </div>
    </>
  );
};

export default Home;
