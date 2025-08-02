import React from 'react';
import { FaSearch, FaNewspaper, FaImage, FaVideo, FaBook, FaGlobe } from 'react-icons/fa';
import { SearchCategory } from '../types';

interface SearchCategoriesProps {
  activeCategory: SearchCategory;
  onCategoryChange: (category: SearchCategory) => void;
}

const SearchCategories: React.FC<SearchCategoriesProps> = ({ activeCategory, onCategoryChange }) => {
  const categories = [
    { id: 'all' as SearchCategory, name: 'All', icon: FaSearch },
    { id: 'articles' as SearchCategory, name: 'Articles', icon: FaGlobe },
    { id: 'news' as SearchCategory, name: 'News', icon: FaNewspaper },
    { id: 'images' as SearchCategory, name: 'Images', icon: FaImage },
    { id: 'videos' as SearchCategory, name: 'Videos', icon: FaVideo },
    { id: 'definitions' as SearchCategory, name: 'Definitions', icon: FaBook },
  ];

  return (
    <div className="mb-6">
      <div className="flex flex-wrap gap-2 md:gap-4 justify-center md:justify-start">
        {categories.map((category) => {
          const IconComponent = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeCategory === category.id
                  ? 'bg-primary-600 text-white shadow-md'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              <IconComponent className="text-sm" />
              <span className="hidden sm:inline">{category.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SearchCategories; 