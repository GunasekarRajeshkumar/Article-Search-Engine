import React from 'react';
import { FaHistory, FaTimes } from 'react-icons/fa';
import { getRecentSearches } from '../utils/storage';

interface RecentSearchesProps {
  onSearch: (query: string) => void;
  onClear: () => void;
}

const RecentSearches: React.FC<RecentSearchesProps> = ({ onSearch, onClear }) => {
  const [recentSearches, setRecentSearches] = React.useState<string[]>([]);

  React.useEffect(() => {
    setRecentSearches(getRecentSearches());
  }, []);

  const handleSearchClick = (query: string) => {
    onSearch(query);
  };

  const handleClearRecent = () => {
    localStorage.removeItem('recent_searches');
    setRecentSearches([]);
    onClear();
  };

  if (recentSearches.length === 0) {
    return null;
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <FaHistory className="text-gray-400" />
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
            Recent Searches
          </h3>
        </div>
        <button
          onClick={handleClearRecent}
          className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          title="Clear recent searches"
        >
          <FaTimes />
        </button>
      </div>
      
      <div className="space-y-2">
        {recentSearches.map((search, index) => (
          <button
            key={index}
            onClick={() => handleSearchClick(search)}
            className="w-full text-left px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
          >
            {search}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RecentSearches; 