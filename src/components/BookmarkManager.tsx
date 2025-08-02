import React, { useState, useEffect } from 'react';
import { FaBookmark, FaTrash, FaExternalLinkAlt, FaShare, FaCopy } from 'react-icons/fa';
import { Bookmark } from '../types';
import { getBookmarks, removeBookmark } from '../utils/storage';
import { copyToClipboard, shareContent, formatUrl } from '../utils/helpers';

interface BookmarkManagerProps {
  isOpen: boolean;
  onClose: () => void;
}

const BookmarkManager: React.FC<BookmarkManagerProps> = ({ isOpen, onClose }) => {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);

  useEffect(() => {
    if (isOpen) {
      setBookmarks(getBookmarks());
    }
  }, [isOpen]);

  const handleRemoveBookmark = (url: string) => {
    removeBookmark(url);
    setBookmarks(getBookmarks());
  };

  const handleShare = async (bookmark: Bookmark) => {
    const success = await shareContent(bookmark.title, bookmark.url);
    if (success) {
      alert('Shared successfully!');
    } else {
      alert('Failed to share');
    }
  };

  const handleCopyUrl = async (url: string) => {
    const success = await copyToClipboard(url);
    if (success) {
      alert('URL copied to clipboard!');
    } else {
      alert('Failed to copy URL');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[80vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-2">
            <FaBookmark className="text-yellow-500" />
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Bookmarks
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            ×
          </button>
        </div>
        
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {bookmarks.length === 0 ? (
            <div className="text-center py-8">
              <FaBookmark className="text-gray-400 text-4xl mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">
                No bookmarks yet. Start searching and bookmark your favorite results!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookmarks.map((bookmark) => (
                <div key={bookmark.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                          <a
                            href={bookmark.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            {bookmark.title}
                          </a>
                        </h3>
                        <FaExternalLinkAlt className="text-gray-400 text-xs" />
                      </div>
                      
                      <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">
                        {bookmark.description}
                      </p>
                      
                      <div className="flex items-center space-x-4 text-xs text-gray-500 dark:text-gray-400">
                        <span className="font-medium">{formatUrl(bookmark.url)}</span>
                        <span>• {new Date(bookmark.timestamp).toLocaleDateString()}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2 ml-4">
                      <button
                        onClick={() => handleShare(bookmark)}
                        className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-full transition-colors"
                        title="Share"
                      >
                        <FaShare />
                      </button>
                      
                      <button
                        onClick={() => handleCopyUrl(bookmark.url)}
                        className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-full transition-colors"
                        title="Copy URL"
                      >
                        <FaCopy />
                      </button>
                      
                      <button
                        onClick={() => handleRemoveBookmark(bookmark.url)}
                        className="p-2 text-red-400 hover:text-red-600 rounded-full transition-colors"
                        title="Remove bookmark"
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookmarkManager; 