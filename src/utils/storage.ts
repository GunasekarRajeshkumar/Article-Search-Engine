import { Bookmark } from '../types';

const RECENT_SEARCHES_KEY = 'recent_searches';
const BOOKMARKS_KEY = 'bookmarks';
const DARK_MODE_KEY = 'dark_mode';

export const getRecentSearches = (): string[] => {
  try {
    const searches = localStorage.getItem(RECENT_SEARCHES_KEY);
    return searches ? JSON.parse(searches) : [];
  } catch (error) {
    console.error('Error getting recent searches:', error);
    return [];
  }
};

export const addRecentSearch = (query: string): void => {
  try {
    const searches = getRecentSearches();
    const filteredSearches = searches.filter(search => search !== query);
    const updatedSearches = [query, ...filteredSearches].slice(0, 5);
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updatedSearches));
  } catch (error) {
    console.error('Error adding recent search:', error);
  }
};

export const getBookmarks = (): Bookmark[] => {
  try {
    const bookmarks = localStorage.getItem(BOOKMARKS_KEY);
    return bookmarks ? JSON.parse(bookmarks) : [];
  } catch (error) {
    console.error('Error getting bookmarks:', error);
    return [];
  }
};

export const addBookmark = (bookmark: Bookmark): void => {
  try {
    const bookmarks = getBookmarks();
    const existingIndex = bookmarks.findIndex(b => b.url === bookmark.url);
    
    if (existingIndex === -1) {
      bookmarks.unshift(bookmark);
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    }
  } catch (error) {
    console.error('Error adding bookmark:', error);
  }
};

export const removeBookmark = (url: string): void => {
  try {
    const bookmarks = getBookmarks();
    const filteredBookmarks = bookmarks.filter(b => b.url !== url);
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(filteredBookmarks));
  } catch (error) {
    console.error('Error removing bookmark:', error);
  }
};

export const isBookmarked = (url: string): boolean => {
  try {
    const bookmarks = getBookmarks();
    return bookmarks.some(b => b.url === url);
  } catch (error) {
    console.error('Error checking bookmark status:', error);
    return false;
  }
};

export const getDarkMode = (): boolean => {
  try {
    const darkMode = localStorage.getItem(DARK_MODE_KEY);
    return darkMode ? JSON.parse(darkMode) : false;
  } catch (error) {
    console.error('Error getting dark mode:', error);
    return false;
  }
};

export const setDarkMode = (isDark: boolean): void => {
  try {
    localStorage.setItem(DARK_MODE_KEY, JSON.stringify(isDark));
  } catch (error) {
    console.error('Error setting dark mode:', error);
  }
}; 