import { useEffect, useState } from 'react';
import { newsAPI } from '../services/api';

export default function NewsPanel() {
  const [news, setNews] = useState<any[]>([]);
  const [breaking, setBreaking] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('all');

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const [newsRes, breakingRes] = await Promise.all([
          newsAPI.getAll(),
          newsAPI.getBreaking(),
        ]);

        setNews(newsRes.data);
        setBreaking(breakingRes.data);
      } catch (error) {
        console.error('Failed to fetch news:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
    const interval = setInterval(fetchNews, 60000);
    return () => clearInterval(interval);
  }, []);

  const filteredNews = filter === 'all' 
    ? news 
    : news.filter(item => item.category === filter);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-dark-700 border-t-cyan-400 rounded-full mx-auto mb-4"></div>
          <p className="text-dark-400">Loading news...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Breaking News */}
      {breaking.length > 0 && (
        <div className="bg-red-900 border border-red-700 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">🚨</span>
            <h2 className="text-xl font-bold">BREAKING NEWS</h2>
          </div>
          <div className="space-y-2">
            {breaking.slice(0, 3).map((item) => (
              <div key={item.id} className="bg-red-800 bg-opacity-50 p-3 rounded">
                <h3 className="font-semibold text-red-100">{item.title}</h3>
                <p className="text-sm text-red-200 mt-1">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {['all', 'military', 'conflict', 'geopolitical', 'disaster', 'economy', 'tech'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
              filter === cat
                ? 'bg-cyan-500 text-dark-950'
                : 'bg-dark-800 text-dark-300 hover:bg-dark-700'
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </div>

      {/* News List */}
      <div className="space-y-4">
        {filteredNews.map((item) => (
          <div
            key={item.id}
            className="bg-dark-900 rounded-lg border border-dark-700 p-4 hover:border-dark-600 transition-colors"
          >
            <div className="flex gap-4">
              {item.imageUrl && (
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-24 h-24 rounded object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              )}
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h3 className="font-bold text-lg text-white">{item.title}</h3>
                    <div className="flex gap-2 mt-1">
                      <span
                        className="text-xs px-2 py-1 rounded"
                        style={{ backgroundColor: item.sourceColor + '20', color: item.sourceColor }}
                      >
                        {item.source}
                      </span>
                      <span className="text-xs bg-dark-800 px-2 py-1 rounded text-dark-400">
                        {item.region}
                      </span>
                    </div>
                  </div>
                  {item.isBreaking && (
                    <span className="bg-red-600 text-white text-xs px-2 py-1 rounded">
                      BREAKING
                    </span>
                  )}
                </div>
                <p className="text-dark-300 text-sm mb-2">{item.summary}</p>
                <div className="flex justify-between items-center">
                  <span className="text-xs text-dark-500">{item.publishedAt}</span>
                  {item.url && (
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-cyan-400 hover:text-cyan-300 text-sm"
                    >
                      Read More →
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
