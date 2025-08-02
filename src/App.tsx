import React, { useState, useEffect } from 'react';
import { FaBookmark, FaSearch, FaBars, FaTimes, FaStickyNote, FaPlus } from 'react-icons/fa';
import { Toaster, toast } from 'react-hot-toast';
import SearchBar from './components/SearchBar';
import SearchResults from './components/SearchResults';
import SearchCategories from './components/SearchCategories';
import RecentSearches from './components/RecentSearches';
import TrendingSearches from './components/TrendingSearches';
import DarkModeToggle from './components/DarkModeToggle';
import BookmarkManager from './components/BookmarkManager';
import Notepad from './components/Notepad';
import { SearchResult, SearchCategory } from './types';
import { searchDuckDuckGo } from './services/api';
import { addRecentSearch, getDarkMode, setDarkMode } from './utils/storage';

interface Note {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

function App() {
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [currentQuery, setCurrentQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [showBookmarks, setShowBookmarks] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [activeCategory, setActiveCategory] = useState<SearchCategory>('all');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showNotepad, setShowNotepad] = useState(false);
  const [recentNotes, setRecentNotes] = useState<Note[]>([]);

  useEffect(() => {
    // Initialize dark mode from localStorage
    const savedDarkMode = getDarkMode();
    setIsDark(savedDarkMode);
    
    // Apply dark mode class to document
    if (savedDarkMode) {
      document.documentElement.classList.add('dark');
    }

    // Load recent notes
    loadRecentNotes();
  }, []);

  const loadRecentNotes = () => {
    try {
      const savedNotes = localStorage.getItem('notepad_notes');
      if (savedNotes) {
        const notes = JSON.parse(savedNotes);
        setRecentNotes(notes.slice(0, 3)); // Show only 3 most recent notes
      }
    } catch (error) {
      console.error('Error loading recent notes:', error);
    }
  };

  const handleDarkModeToggle = () => {
    const newDarkMode = !isDark;
    setIsDark(newDarkMode);
    setDarkMode(newDarkMode);
    
    if (newDarkMode) {
      document.documentElement.classList.add('dark');
      toast.success('Dark mode enabled');
    } else {
      document.documentElement.classList.remove('dark');
      toast.success('Light mode enabled');
    }
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;

    setIsLoading(true);
    setCurrentQuery(query);
    setHasSearched(true);
    addRecentSearch(query);

    const searchToast = toast.loading(`Searching for "${query}"...`);

    try {
      const results = await searchDuckDuckGo(query, activeCategory);
      setSearchResults(results);
      toast.success(`Found ${results.length} results for "${query}"`, { id: searchToast });
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
      toast.error('Search failed. Please try again.', { id: searchToast });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearSearch = () => {
    setSearchResults([]);
    setCurrentQuery('');
    setHasSearched(false);
    setActiveCategory('all');
    toast.success('Search cleared');
  };

  const handleCategoryChange = async (category: SearchCategory) => {
    setActiveCategory(category);
    
    // If there's a current query, re-search with the new category
    if (currentQuery.trim()) {
      setIsLoading(true);
      const categoryToast = toast.loading(`Filtering by ${category}...`);
      
      try {
        const results = await searchDuckDuckGo(currentQuery, category);
        setSearchResults(results);
        toast.success(`Filtered to ${results.length} ${category} results`, { id: categoryToast });
      } catch (error) {
        console.error('Search error:', error);
        toast.error('Failed to filter results', { id: categoryToast });
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleNotepadOpen = () => {
    setShowNotepad(true);
    toast.success('Notepad opened');
  };

  const handleBookmarksOpen = () => {
    setShowBookmarks(true);
    toast.success('Bookmarks opened');
  };

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const filteredResults = searchResults.filter(result => {
    if (activeCategory === 'all') return true;
    return result.type === activeCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Toast Notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: isDark ? '#374151' : '#ffffff',
            color: isDark ? '#ffffff' : '#374151',
            border: isDark ? '1px solid #4B5563' : '1px solid #E5E7EB',
          },
          success: {
            iconTheme: {
              primary: '#10B981',
              secondary: '#ffffff',
            },
          },
          error: {
            iconTheme: {
              primary: '#EF4444',
              secondary: '#ffffff',
            },
          },
        }}
      />

      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Title */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="flex items-center space-x-2">
                <FaSearch className="text-primary-600 text-xl sm:text-2xl" />
                <h1 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                  Article Search
                </h1>
              </div>
            </div>
            
            {/* Desktop Actions */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={handleNotepadOpen}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                title="Notepad"
              >
                <FaStickyNote />
              </button>
              <button
                onClick={handleBookmarksOpen}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                title="Bookmarks"
              >
                <FaBookmark />
              </button>
              <DarkModeToggle isDark={isDark} onToggle={handleDarkModeToggle} />
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-1 sm:space-x-2">
              <button
                onClick={handleNotepadOpen}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                title="Notepad"
              >
                <FaStickyNote />
              </button>
              <button
                onClick={handleBookmarksOpen}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                title="Bookmarks"
              >
                <FaBookmark />
              </button>
              <button
                onClick={handleMobileMenuToggle}
                className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-center space-x-4">
                <DarkModeToggle isDark={isDark} onToggle={handleDarkModeToggle} />
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="max-w-6xl mx-auto">
          {/* Search Section */}
          <div className="text-center mb-6 sm:mb-8">
            <SearchBar onSearch={handleSearch} isLoading={isLoading} />
          </div>

          {/* Content Area */}
          {!hasSearched ? (
            // Home page with recent searches, trending topics, and recent notes
            <div className="space-y-6 sm:space-y-8">
              {/* Recent Searches and Trending Topics */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                <RecentSearches onSearch={handleSearch} onClear={handleClearSearch} />
                <TrendingSearches onSearch={handleSearch} />
              </div>

              {/* Recent Notes Section */}
              {recentNotes.length > 0 && (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white flex items-center">
                      <FaStickyNote className="mr-2 text-primary-600" />
                      Recent Notes
                    </h2>
                    <button
                      onClick={handleNotepadOpen}
                      className="flex items-center space-x-2 px-2 sm:px-3 py-1 text-xs sm:text-sm bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
                    >
                      <FaPlus className="text-xs" />
                      <span className="hidden sm:inline">View All</span>
                      <span className="sm:hidden">All</span>
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {recentNotes.map((note) => (
                      <div
                        key={note.id}
                        className="p-3 sm:p-4 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors cursor-pointer"
                        onClick={handleNotepadOpen}
                      >
                        <h3 className="font-medium text-gray-900 dark:text-white mb-2 line-clamp-1 text-sm sm:text-base">
                          {note.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 line-clamp-2 mb-2">
                          {note.content.replace(/<[^>]*>/g, '')}
                        </p>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(note.updatedAt).toLocaleDateString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            // Search results with categories
            <div className="space-y-4 sm:space-y-6">
              {/* Search Categories */}
              <SearchCategories 
                activeCategory={activeCategory} 
                onCategoryChange={handleCategoryChange} 
              />

              {/* Loading State */}
              {isLoading ? (
                <div className="text-center py-8 sm:py-12">
                  <div className="inline-block animate-spin rounded-full h-6 w-6 sm:h-8 sm:w-8 border-b-2 border-primary-600"></div>
                  <p className="mt-4 text-gray-500 dark:text-gray-400 text-sm sm:text-base">Searching...</p>
                </div>
              ) : (
                // Search Results
                <SearchResults results={filteredResults} query={currentQuery} />
              )}
            </div>
          )}
        </div>
      </main>

      {/* Notepad Modal */}
      <Notepad isOpen={showNotepad} onClose={() => {
        setShowNotepad(false);
        loadRecentNotes(); // Refresh recent notes when notepad closes
        toast.success('Notepad closed');
      }} />
      
      {/* Bookmark Manager Modal */}
      <BookmarkManager isOpen={showBookmarks} onClose={() => {
        setShowBookmarks(false);
        toast.success('Bookmarks closed');
      }} />
    </div>
  );
}

export default App;
