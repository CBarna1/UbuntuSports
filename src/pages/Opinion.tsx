import React from 'react';
import SEO from '../components/SEO';

interface Article {
  id: string;
  title: string;
  author: string;
  date: string;
  excerpt: string;
  category: string;
  readTime: number;
}

const Opinion: React.FC = () => {
  const articles: Article[] = [
    {
      id: '1',
      title: 'Mamelodi Sundowns: Building a Legacy or Just Buying Success?',
      author: 'Thembi Mkhize',
      date: 'May 3, 2026',
      excerpt: 'The PSL champions continue their spending spree, but does money guarantee continental success? An analysis of their transfer strategy.',
      category: 'Analysis',
      readTime: 5,
    },
    {
      id: '2',
      title: 'CAF Champions League: Is This Finally Zimbabwe\'s Year?',
      author: 'James Chitambo',
      date: 'May 2, 2026',
      excerpt: 'With strong performances from Dynamos and Highlanders, Zimbabwe could be poised for a breakthrough in African club football.',
      category: 'Commentary',
      readTime: 4,
    },
    {
      id: '3',
      title: 'The Rise of Young Talent in South African Football',
      author: 'Naledi Okafor',
      date: 'May 1, 2026',
      excerpt: 'A generation of talented youth is emerging in the PSL. Are they the future saviors of South African football?',
      category: 'Feature',
      readTime: 6,
    },
    {
      id: '4',
      title: 'Orlando Pirates: Redemption Arc or False Dawn?',
      author: 'Sipho Dlamini',
      date: 'Apr 29, 2026',
      excerpt: 'After a disappointing season, the Pirates look to rebuild. Can they challenge for the title again?',
      category: 'Analysis',
      readTime: 5,
    },
    {
      id: '5',
      title: 'Women\'s Football in SADC: Progress and Challenges',
      author: 'Zinhle Ngubane',
      date: 'Apr 28, 2026',
      excerpt: 'While investment is growing, women\'s football still faces significant hurdles in the region.',
      category: 'Opinion',
      readTime: 7,
    },
    {
      id: '6',
      title: 'The Case for VAR in South African Football',
      author: 'Bongani Mthembu',
      date: 'Apr 26, 2026',
      excerpt: 'Controversial decisions have plagued the PSL. Is it time to embrace technology?',
      category: 'Debate',
      readTime: 4,
    },
  ];

  return (
    <>
      <SEO
        title="Opinion & Analysis"
        description="Expert opinions, analysis and commentary on African football. In-depth insights into SADC sports and competitions."
        keywords="opinion, analysis, sports commentary, football analysis, African sports"
        url="/opinion"
        type="website"
      />
      <div className="min-h-screen pb-12">
        <div className="px-4 max-w-7xl mx-auto pt-24">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-[#222] mb-2">Opinion & Analysis</h2>
            <p className="text-lg text-gray-600">Expert insights and commentary on SADC football</p>
          </div>

          {/* Articles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {articles.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow cursor-pointer"
              >
                <div className="p-6">
                  {/* Category & Date */}
                  <div className="flex justify-between items-start mb-3">
                    <span className="inline-block bg-[#ffb300] text-[#222] px-3 py-1 rounded text-xs font-bold">
                      {article.category}
                    </span>
                    <span className="text-xs text-gray-500">{article.date}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-[#222] mb-3 leading-tight hover:text-[#ffb300] transition-colors">
                    {article.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {article.excerpt}
                  </p>

                  {/* Footer */}
                  <div className="flex justify-between items-center border-t pt-3">
                    <span className="text-xs text-gray-600 font-semibold">By {article.author}</span>
                    <span className="text-xs text-gray-500">{article.readTime} min read</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default Opinion;
