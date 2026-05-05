import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import SEO from '../components/SEO';

interface SearchResult {
  id: string;
  title: string;
  description: string;
  category: string;
  path: string;
}

const Search: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';

  // All searchable content
  const allContent: SearchResult[] = [
    // Football
    {
      id: 'football-1',
      title: 'Mamelodi Sundowns Lead SADC League',
      description: 'South African champions continue their dominance in the region',
      category: 'Football',
      path: '/football',
    },
    {
      id: 'football-2',
      title: 'League Standings & Fixtures',
      description: 'View current standings and upcoming matches',
      category: 'Football',
      path: '/football',
    },
    // Fixtures
    {
      id: 'fixtures-1',
      title: 'Upcoming Fixtures & Schedule',
      description: 'Check all upcoming matches from the region',
      category: 'Fixtures',
      path: '/fixtures',
    },
    {
      id: 'fixtures-2',
      title: 'Match Schedule Updates',
      description: 'Latest fixture announcements and rescheduled matches',
      category: 'Fixtures',
      path: '/fixtures',
    },
    // Live Scores
    {
      id: 'scores-1',
      title: 'Live Match Scores',
      description: 'Real-time updates from ongoing matches',
      category: 'Live Scores',
      path: '/live-scores',
    },
    {
      id: 'scores-2',
      title: 'Yesterday\'s Results',
      description: 'Review all completed matches',
      category: 'Live Scores',
      path: '/live-scores',
    },
    // Competitions
    {
      id: 'comp-1',
      title: 'CAF Champions League',
      description: 'African club football\'s premier competition',
      category: 'Competitions',
      path: '/competitions',
    },
    {
      id: 'comp-2',
      title: 'SADC Club Championships',
      description: 'Southern African regional tournaments',
      category: 'Competitions',
      path: '/competitions',
    },
    // Players
    {
      id: 'player-1',
      title: 'Top SADC Players Profile',
      description: 'Discover African football stars and their statistics',
      category: 'Players',
      path: '/players',
    },
    {
      id: 'player-2',
      title: 'Themba Zwane - Mamelodi Sundowns',
      description: 'Star midfielder with impressive assists record',
      category: 'Players',
      path: '/players',
    },
    {
      id: 'player-3',
      title: 'Peter Shalulile - Leading Scorer',
      description: 'Namibian forward leading the goal charts',
      category: 'Players',
      path: '/players',
    },
    // Opinion
    {
      id: 'opinion-1',
      title: 'Mamelodi Sundowns: Building Legacy or Buying Success?',
      description: 'Analysis of championship transfer strategies',
      category: 'Opinion',
      path: '/opinion',
    },
    {
      id: 'opinion-2',
      title: 'CAF Champions League: Is This Finally Zimbabwe\'s Year?',
      description: 'Commentary on regional club football progress',
      category: 'Opinion',
      path: '/opinion',
    },
    {
      id: 'opinion-3',
      title: 'Women\'s Football in SADC: Progress and Challenges',
      description: 'Examining growth and obstacles in women\'s football',
      category: 'Opinion',
      path: '/opinion',
    },
    // Other Sports
    {
      id: 'sports-1',
      title: 'African Athletics Coverage',
      description: 'Track and field from IAAF Diamond League',
      category: 'Other Sports',
      path: '/other-sports',
    },
    {
      id: 'sports-2',
      title: 'Basketball AfroBasket Updates',
      description: 'Continental championship coverage',
      category: 'Other Sports',
      path: '/other-sports',
    },
    {
      id: 'sports-3',
      title: 'Rugby Championship',
      description: 'South African rugby dominance',
      category: 'Other Sports',
      path: '/other-sports',
    },
    {
      id: 'sports-4',
      title: 'Tennis & Cricket Coverage',
      description: 'Grand Slam and international cricket matches',
      category: 'Other Sports',
      path: '/other-sports',
    },
    {
      id: 'sports-5',
      title: 'Netball World Cup Coverage',
      description: 'Women\'s netball excellence in Southern Africa',
      category: 'Other Sports',
      path: '/other-sports',
    },
    // Home
    {
      id: 'home-1',
      title: 'Latest Sports News',
      description: 'Today\'s top stories from UbuntuSports',
      category: 'Home',
      path: '/',
    },
    // About
    {
      id: 'about-1',
      title: 'About UbuntuSports',
      description: 'Learn our mission to cover African sports',
      category: 'About',
      path: '/about',
    },
  ];

  // Filter results based on search query
  const results = useMemo(() => {
    if (!query.trim()) return [];
    
    const lowerQuery = query.toLowerCase();
    return allContent.filter(
      (item) =>
        item.title.toLowerCase().includes(lowerQuery) ||
        item.description.toLowerCase().includes(lowerQuery) ||
        item.category.toLowerCase().includes(lowerQuery)
    );
  }, [query]);

  return (
    <>
      <SEO
        title={`Search Results for "${query}" | UbuntuSports`}
        description={`Search results for "${query}" on UbuntuSports`}
        keywords="search, results"
        url={`/search?q=${encodeURIComponent(query)}`}
        type="website"
      />
      <div className="min-h-screen pb-12 pt-24">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          {/* Search Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-[#222] mb-2">
              Search Results
            </h1>
            <p className="text-gray-600">
              {query ? (
                <>
                  Showing results for <span className="font-semibold text-[#222]">"{query}"</span>
                  <span className="ml-2">({results.length} result{results.length !== 1 ? 's' : ''})</span>
                </>
              ) : (
                'Enter a search term to find content'
              )}
            </p>
          </div>

          {/* Results */}
          {results.length > 0 ? (
            <div className="space-y-4">
              {results.map((result) => (
                <a
                  key={result.id}
                  href={result.path}
                  className="block bg-white rounded-lg shadow hover:shadow-lg transition-shadow p-5 border-l-4 border-[#ffb300] hover:border-[#ffb300]"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h2 className="text-lg font-bold text-[#222] hover:text-[#ffb300] transition-colors flex-1">
                      {result.title}
                    </h2>
                    <span className="ml-3 inline-block bg-[#ffb300] text-[#222] px-3 py-1 rounded text-xs font-bold flex-shrink-0">
                      {result.category}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm">{result.description}</p>
                </a>
              ))}
            </div>
          ) : query ? (
            <div className="bg-white rounded-lg shadow-lg p-12 text-center">
              <p className="text-2xl text-gray-500 mb-4">No results found</p>
              <p className="text-gray-600">
                Try searching with different keywords or browse our sections
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-lg p-12 text-center">
              <p className="text-lg text-gray-500">Use the search bar to find content</p>
            </div>
          )}

          {/* Browse Sections */}
          {query && results.length === 0 && (
            <div className="mt-12 pt-8 border-t">
              <h3 className="text-xl font-bold text-[#222] mb-4">Browse All Sections</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  { name: 'Football', path: '/football' },
                  { name: 'Fixtures', path: '/fixtures' },
                  { name: 'Live Scores', path: '/live-scores' },
                  { name: 'Competitions', path: '/competitions' },
                  { name: 'Players', path: '/players' },
                  { name: 'Opinion', path: '/opinion' },
                  { name: 'Other Sports', path: '/other-sports' },
                  { name: 'About', path: '/about' },
                ].map((section) => (
                  <a
                    key={section.path}
                    href={section.path}
                    className="bg-[#ffb300] text-[#222] px-4 py-3 rounded text-center font-semibold hover:bg-yellow-400 transition-colors"
                  >
                    {section.name}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Search;
