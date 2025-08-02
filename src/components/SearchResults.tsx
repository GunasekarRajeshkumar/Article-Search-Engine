import React from 'react';
import { FaBookmark, FaShare, FaExternalLinkAlt, FaCopy, FaClock, FaUser, FaTag, FaStickyNote } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { SearchResult } from '../types';
import { addBookmark, removeBookmark, isBookmarked } from '../utils/storage';
import { copyToClipboard, shareContent, formatUrl } from '../utils/helpers';

interface SearchResultsProps {
  results: SearchResult[];
  query: string;
}

const SearchResults: React.FC<SearchResultsProps> = ({ results, query }) => {
  const handleBookmark = (result: SearchResult) => {
    const bookmark = {
      id: Math.random().toString(36).substr(2, 9),
      title: result.title,
      url: result.url,
      description: result.description,
      timestamp: Date.now(),
      type: result.type,
      imageUrl: result.imageUrl,
    };

    if (isBookmarked(result.url)) {
      removeBookmark(result.url);
      toast.success('Removed from bookmarks');
    } else {
      addBookmark(bookmark);
      toast.success('Added to bookmarks');
    }
  };

  const handleSaveToNotes = (result: SearchResult) => {
    const noteContent = `
# ${result.title}

**Source:** ${result.source}
**URL:** ${result.url}
**Category:** ${result.category}
**Reading Time:** ${result.readingTime}

## Summary
${result.description}

## Tags
${result.tags?.join(', ') || 'No tags'}

---
*Saved from Article Search on ${new Date().toLocaleDateString()}*
    `;

    // Save to localStorage for notepad
    try {
      const existingNotes = JSON.parse(localStorage.getItem('notepad_notes') || '[]');
      const newNote = {
        id: Date.now().toString(),
        title: `Article: ${result.title}`,
        content: noteContent,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      existingNotes.unshift(newNote);
      localStorage.setItem('notepad_notes', JSON.stringify(existingNotes));
      
      toast.success('Article saved to notes!');
    } catch (error) {
      console.error('Error saving to notes:', error);
      toast.error('Failed to save to notes');
    }
  };

  const handleShare = async (result: SearchResult) => {
    const success = await shareContent(result.title, result.url);
    if (success) {
      toast.success('Shared successfully!');
    } else {
      toast.error('Failed to share');
    }
  };

  const handleCopyUrl = async (url: string) => {
    const success = await copyToClipboard(url);
    if (success) {
      toast.success('URL copied to clipboard!');
    } else {
      toast.error('Failed to copy URL');
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getTypeIcon = (type?: string) => {
    switch (type) {
      case 'news':
        return '📰';
      case 'article':
        return '📄';
      case 'definition':
        return '📚';
      case 'image':
        return '🖼️';
      case 'video':
        return '🎥';
      default:
        return '🔍';
    }
  };

  if (results.length === 0) {
    return (
      <div className="text-center py-8 sm:py-12">
        <div className="text-gray-500 dark:text-gray-400 text-base sm:text-lg mb-4">
          Searching for "{query}"...
        </div>
        <div className="text-gray-400 dark:text-gray-500 text-sm">
          Please wait while we find the best results for you
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="text-sm text-gray-500 dark:text-gray-400 mb-4 sm:mb-6">
        Found {results.length} result{results.length !== 1 ? 's' : ''} for "{query}"
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
        {results.map((result, index) => (
          <div key={index} className="result-card group bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden">
            {/* Image Section */}
            {result.imageUrl && (
              <div className="relative h-40 sm:h-48 overflow-hidden">
                <img
                  src={result.imageUrl}
                  alt={result.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
                <div className="absolute top-2 sm:top-3 left-2 sm:left-3">
                  <span className="text-xl sm:text-2xl">{getTypeIcon(result.type)}</span>
                </div>
              </div>
            )}

            {/* Content Section */}
            <div className="p-3 sm:p-4 md:p-6">
              <div className="flex items-start justify-between mb-2 sm:mb-3">
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors mb-2">
                    <a
                      href={result.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline line-clamp-2"
                    >
                      {result.title}
                    </a>
                  </h3>
                  
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 sm:mb-4 line-clamp-3">
                    {result.description}
                  </p>

                  {/* Meta Information */}
                  <div className="flex flex-wrap items-center gap-1 sm:gap-2 md:gap-4 text-xs text-gray-500 dark:text-gray-400 mb-3 sm:mb-4">
                    {result.author && (
                      <div className="flex items-center gap-1">
                        <FaUser className="text-xs" />
                        <span className="hidden sm:inline">{result.author}</span>
                      </div>
                    )}
                    {result.publishDate && (
                      <div className="flex items-center gap-1">
                        <FaClock className="text-xs" />
                        <span>{formatDate(result.publishDate)}</span>
                      </div>
                    )}
                    {result.readingTime && (
                      <div className="flex items-center gap-1">
                        <FaClock className="text-xs" />
                        <span>{result.readingTime}</span>
                      </div>
                    )}
                    {result.category && (
                      <div className="flex items-center gap-1">
                        <FaTag className="text-xs" />
                        <span className="bg-primary-100 dark:bg-primary-900 text-primary-800 dark:text-primary-200 px-2 py-1 rounded-full text-xs">
                          {result.category}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Tags */}
                  {result.tags && result.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 sm:gap-2 mb-3 sm:mb-4">
                      {result.tags.slice(0, 3).map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Source and URL */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-xs text-gray-500 dark:text-gray-400">
                      <span className="font-medium truncate">{formatUrl(result.url)}</span>
                      {result.source && (
                        <span className="hidden sm:inline">• {result.source}</span>
                      )}
                    </div>
                    <FaExternalLinkAlt className="text-gray-400 text-xs flex-shrink-0" />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-end space-x-1 sm:space-x-2 pt-3 sm:pt-4 border-t border-gray-100 dark:border-gray-700">
                <button
                  onClick={() => handleSaveToNotes(result)}
                  className="p-1.5 sm:p-2 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 rounded-full transition-colors"
                  title="Save to Notes"
                >
                  <FaStickyNote className="text-sm sm:text-base" />
                </button>
                <button
                  onClick={() => handleBookmark(result)}
                  className={`p-1.5 sm:p-2 rounded-full transition-colors ${
                    isBookmarked(result.url)
                      ? 'text-yellow-500 hover:text-yellow-600'
                      : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                  }`}
                  title={isBookmarked(result.url) ? 'Remove bookmark' : 'Add bookmark'}
                >
                  <FaBookmark className="text-sm sm:text-base" />
                </button>
                
                <button
                  onClick={() => handleShare(result)}
                  className="p-1.5 sm:p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-full transition-colors"
                  title="Share"
                >
                  <FaShare className="text-sm sm:text-base" />
                </button>
                
                <button
                  onClick={() => handleCopyUrl(result.url)}
                  className="p-1.5 sm:p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-full transition-colors"
                  title="Copy URL"
                >
                  <FaCopy className="text-sm sm:text-base" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchResults; 