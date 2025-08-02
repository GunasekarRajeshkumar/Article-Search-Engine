import React from 'react';
import { FaFire } from 'react-icons/fa';

interface TrendingSearchesProps {
  onSearch: (query: string) => void;
}

const TrendingSearches: React.FC<TrendingSearchesProps> = ({ onSearch }) => {
  const trendingSearches = [
    { query: 'React vs Angular', category: 'Technology' },
    { query: 'JavaScript tutorial', category: 'Programming' },
    { query: 'Elon Musk age', category: 'People' },
    { query: 'Top universities in India', category: 'Education' },
    { query: 'AI and machine learning', category: 'Technology' },
    { query: 'Climate change 2024', category: 'Environment' },
    { query: 'Best programming languages', category: 'Technology' },
    { query: 'Space exploration news', category: 'Science' },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
              <div className="flex items-center space-x-2 mb-4">
          <FaFire className="text-orange-500" />
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Trending Searches
          </h3>
        </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
        {trendingSearches.map((search, index) => (
          <button
            key={index}
            onClick={() => onSearch(search.query)}
            className="flex items-center justify-between p-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors group"
          >
            <span className="truncate">{search.query}</span>
            <span className="text-xs text-gray-400 group-hover:text-gray-600 dark:group-hover:text-gray-300">
              {search.category}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default TrendingSearches; 