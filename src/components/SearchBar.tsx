import React, { useState, useEffect, useRef } from 'react';
import { FaSearch, FaMicrophone, FaTimes, FaVolumeUp } from 'react-icons/fa';
import { toast } from 'react-hot-toast';
import { getSuggestions } from '../services/api';
import { debounce } from '../utils/helpers';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  const debouncedGetSuggestions = useRef(
    debounce(async (searchQuery: string) => {
      if (searchQuery.length > 2) {
        try {
          const results = await getSuggestions(searchQuery);
          setSuggestions(results);
          setShowSuggestions(true);
        } catch (error) {
          console.error('Error fetching suggestions:', error);
        }
      } else {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, 300)
  ).current;

  useEffect(() => {
    debouncedGetSuggestions(query);
  }, [query, debouncedGetSuggestions]);

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query.trim());
      setShowSuggestions(false);
    } else {
      toast.error('Please enter a search term');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      inputRef.current?.blur();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setQuery(suggestion);
    onSearch(suggestion);
    setShowSuggestions(false);
    toast.success(`Searching for "${suggestion}"`);
  };

  const handleVoiceSearch = async () => {
    if (isListening) return;

    try {
      setIsListening(true);
      toast.loading('Listening... Speak now');
      
      const { startVoiceRecognition } = await import('../utils/helpers');
      const transcript = await startVoiceRecognition();
      
      if (transcript) {
        setQuery(transcript);
        onSearch(transcript);
        toast.success(`Voice search: "${transcript}"`);
      } else {
        toast.error('No speech detected');
      }
    } catch (error) {
      console.error('Voice recognition error:', error);
      toast.error('Voice recognition is not supported in this browser');
    } finally {
      setIsListening(false);
    }
  };

  const clearQuery = () => {
    setQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
    inputRef.current?.focus();
    toast.success('Search cleared');
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <div className="relative flex items-center">
          <FaSearch className="absolute left-3 sm:left-4 text-gray-400 text-base sm:text-lg" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyPress={handleKeyPress}
            onFocus={() => setShowSuggestions(suggestions.length > 0)}
            placeholder="Search anything... like React, AI, India"
            className="search-input pl-10 sm:pl-12 pr-16 sm:pr-20 bg-white dark:bg-gray-800 dark:text-white dark:border-gray-600 text-sm sm:text-base"
            disabled={isLoading}
          />
          <div className="absolute right-1 sm:right-2 flex items-center space-x-1 sm:space-x-2">
            {query && (
              <button
                onClick={clearQuery}
                className="p-1.5 sm:p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                disabled={isLoading}
              >
                <FaTimes className="text-sm sm:text-base" />
              </button>
            )}
            <button
              onClick={handleVoiceSearch}
              className={`p-1.5 sm:p-2 rounded-full transition-all duration-200 ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse'
                  : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
              }`}
              disabled={isLoading}
              title="Voice Search"
            >
              {isListening ? <FaVolumeUp className="text-sm sm:text-base" /> : <FaMicrophone className="text-sm sm:text-base" />}
            </button>
            <button
              onClick={handleSearch}
              disabled={!query.trim() || isLoading}
              className="search-button text-xs sm:text-sm md:text-base px-2 sm:px-3 md:px-6 py-1.5 sm:py-2 md:py-3"
            >
              {isLoading ? (
                <div className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                'Search'
              )}
            </button>
          </div>
        </div>

        {/* Enhanced Suggestions Dropdown */}
        {showSuggestions && suggestions.length > 0 && (
          <div 
            ref={suggestionsRef}
            className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 max-h-60 overflow-y-auto"
          >
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full px-3 sm:px-4 py-2 sm:py-3 text-left hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors border-b border-gray-100 dark:border-gray-700 last:border-b-0 focus:outline-none focus:bg-gray-100 dark:focus:bg-gray-700"
              >
                <div className="flex items-center">
                  <FaSearch className="text-gray-400 mr-2 sm:mr-3 text-xs sm:text-sm" />
                  <span className="text-gray-700 dark:text-gray-300 text-xs sm:text-sm md:text-base truncate">{suggestion}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBar; 