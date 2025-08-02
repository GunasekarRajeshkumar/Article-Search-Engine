import axios from 'axios';
import { DuckDuckGoResponse, SearchResult } from '../types';

const DUCKDUCKGO_API_URL = 'https://api.duckduckgo.com/';
const WIKIPEDIA_API_URL = 'https://en.wikipedia.org/api/rest_v1/page/summary/';

// Enhanced mock results with article-style content
const generateArticleResults = (query: string): SearchResult[] => {
  const mockResults: SearchResult[] = [
    {
      title: `Complete Guide to ${query} - Everything You Need to Know`,
      description: `Discover comprehensive information about ${query}. This detailed guide covers definitions, examples, best practices, and real-world applications. Perfect for beginners and experts alike.`,
      url: `https://www.google.com/search?q=${encodeURIComponent(query)}`,
      source: 'Search Engine',
      type: 'article',
      imageUrl: `https://picsum.photos/400/200?random=${Math.floor(Math.random() * 1000)}`,
      publishDate: new Date().toISOString(),
      author: 'Search Team',
      readingTime: '5 min read',
      category: 'Technology',
      tags: [query, 'guide', 'tutorial', 'information'],
    },
    {
      title: `${query} - Latest News and Updates`,
      description: `Stay updated with the latest news, developments, and trends related to ${query}. Get real-time updates, expert opinions, and breaking stories from reliable sources.`,
      url: `https://news.google.com/search?q=${encodeURIComponent(query)}`,
      source: 'Google News',
      type: 'news',
      imageUrl: `https://picsum.photos/400/200?random=${Math.floor(Math.random() * 1000) + 1}`,
      publishDate: new Date().toISOString(),
      author: 'News Team',
      readingTime: '3 min read',
      category: 'News',
      tags: [query, 'news', 'updates', 'trends'],
    },
    {
      title: `${query} - Definition and Meaning`,
      description: `Learn the precise definition, etymology, and usage of ${query}. Understand its meaning in different contexts and how it's used in modern language.`,
      url: `https://www.merriam-webster.com/dictionary/${encodeURIComponent(query.toLowerCase())}`,
      source: 'Merriam-Webster',
      type: 'definition',
      imageUrl: `https://picsum.photos/400/200?random=${Math.floor(Math.random() * 1000) + 2}`,
      publishDate: new Date().toISOString(),
      author: 'Dictionary Team',
      readingTime: '2 min read',
      category: 'Education',
      tags: [query, 'definition', 'meaning', 'language'],
    },
    {
      title: `${query} - Visual Gallery and Images`,
      description: `Explore a curated collection of high-quality images, photos, and visual content related to ${query}. Find illustrations, diagrams, and visual representations.`,
      url: `https://www.google.com/search?q=${encodeURIComponent(query)}&tbm=isch`,
      source: 'Google Images',
      type: 'image',
      imageUrl: `https://picsum.photos/400/200?random=${Math.floor(Math.random() * 1000) + 3}`,
      publishDate: new Date().toISOString(),
      author: 'Visual Team',
      readingTime: '1 min read',
      category: 'Visual',
      tags: [query, 'images', 'photos', 'visual'],
    },
    {
      title: `${query} - Video Collection`,
      description: `Watch videos, tutorials, and multimedia content about ${query}. Find educational videos, demonstrations, and visual guides.`,
      url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`,
      source: 'YouTube',
      type: 'video',
      imageUrl: `https://picsum.photos/400/200?random=${Math.floor(Math.random() * 1000) + 4}`,
      publishDate: new Date().toISOString(),
      author: 'Video Team',
      readingTime: '10 min watch',
      category: 'Video',
      tags: [query, 'video', 'tutorial', 'multimedia'],
    },
    {
      title: `${query} - Wikipedia Encyclopedia`,
      description: `Comprehensive encyclopedia article about ${query}. Learn about its history, background, significance, and related topics from the world's largest free encyclopedia.`,
      url: `https://en.wikipedia.org/wiki/${encodeURIComponent(query.replace(/\s+/g, '_'))}`,
      source: 'Wikipedia',
      type: 'article',
      imageUrl: `https://picsum.photos/400/200?random=${Math.floor(Math.random() * 1000) + 5}`,
      publishDate: new Date().toISOString(),
      author: 'Wikipedia Contributors',
      readingTime: '8 min read',
      category: 'Education',
      tags: [query, 'encyclopedia', 'knowledge', 'research'],
    },
  ];

  return mockResults;
};

// Generate specific type results
const generateTypeResults = (query: string, type: string): SearchResult[] => {
  const baseResults = generateArticleResults(query);
  
  if (type === 'images') {
    return baseResults.filter(result => result.type === 'image');
  } else if (type === 'videos') {
    return baseResults.filter(result => result.type === 'video');
  } else if (type === 'news') {
    return baseResults.filter(result => result.type === 'news');
  } else if (type === 'definitions') {
    return baseResults.filter(result => result.type === 'definition');
  } else if (type === 'articles') {
    return baseResults.filter(result => result.type === 'article');
  }
  
  return baseResults;
};

// Wikipedia search fallback with enhanced content
const searchWikipedia = async (query: string): Promise<SearchResult[]> => {
  try {
    const response = await axios.get(`${WIKIPEDIA_API_URL}${encodeURIComponent(query)}`);
    const data = response.data as any;
    
    if (data.title && data.extract) {
      return [{
        title: data.title,
        description: data.extract,
        url: data.content_urls?.desktop?.page || `https://en.wikipedia.org/wiki/${encodeURIComponent(query)}`,
        source: 'Wikipedia',
        type: 'article',
        imageUrl: data.thumbnail?.source || `https://picsum.photos/400/200?random=${Math.floor(Math.random() * 1000)}`,
        publishDate: new Date().toISOString(),
        author: 'Wikipedia Contributors',
        readingTime: '5 min read',
        category: 'Education',
        tags: [query, 'wikipedia', 'encyclopedia', 'knowledge'],
      }];
    }
    return [];
  } catch (error) {
    console.error('Wikipedia search error:', error);
    return [];
  }
};

export const searchDuckDuckGo = async (query: string, category?: string): Promise<SearchResult[]> => {
  try {
    const response = await axios.get(DUCKDUCKGO_API_URL, {
      params: {
        q: query,
        format: 'json',
        no_html: '1',
        skip_disambig: '1',
      },
    });

    const data = response.data as DuckDuckGoResponse;
    const results: SearchResult[] = [];

    // Add abstract if available
    if (data.Abstract && data.AbstractText) {
      results.push({
        title: data.AbstractText,
        description: data.Abstract,
        url: data.AbstractURL,
        source: data.AbstractSource,
        type: 'article',
        imageUrl: data.Image || `https://picsum.photos/400/200?random=${Math.floor(Math.random() * 1000)}`,
        publishDate: new Date().toISOString(),
        author: data.AbstractSource,
        readingTime: '3 min read',
        category: 'Information',
        tags: [query, 'abstract', 'summary'],
      });
    }

    // Add related topics
    if (data.RelatedTopics && data.RelatedTopics.length > 0) {
      data.RelatedTopics.forEach((topic) => {
        if (topic.Text && topic.FirstURL) {
          results.push({
            title: topic.Text,
            description: topic.Result || topic.Text,
            url: topic.FirstURL,
            source: 'DuckDuckGo',
            type: 'article',
            imageUrl: `https://picsum.photos/400/200?random=${Math.floor(Math.random() * 1000)}`,
            publishDate: new Date().toISOString(),
            author: 'DuckDuckGo',
            readingTime: '2 min read',
            category: 'Related',
            tags: [query, 'related', 'topic'],
          });
        }
      });
    }

    // Add regular results
    if (data.Results && data.Results.length > 0) {
      data.Results.forEach((result) => {
        if (result.Text && result.FirstURL) {
          results.push({
            title: result.Text,
            description: result.Result || result.Text,
            url: result.FirstURL,
            source: 'DuckDuckGo',
            type: 'article',
            imageUrl: `https://picsum.photos/400/200?random=${Math.floor(Math.random() * 1000)}`,
            publishDate: new Date().toISOString(),
            author: 'DuckDuckGo',
            readingTime: '3 min read',
            category: 'Search Results',
            tags: [query, 'search', 'result'],
          });
        }
      });
    }

    // If we have results from DuckDuckGo, filter by category if specified
    if (results.length > 0) {
      if (category && category !== 'all') {
        return generateTypeResults(query, category);
      }
      return results;
    }

    // Try Wikipedia as fallback
    const wikiResults = await searchWikipedia(query);
    if (wikiResults.length > 0) {
      if (category && category !== 'all') {
        return generateTypeResults(query, category);
      }
      return wikiResults;
    }

    // If still no results, return enhanced article results
    if (category && category !== 'all') {
      return generateTypeResults(query, category);
    }
    return generateArticleResults(query);

  } catch (error) {
    console.error('Error fetching search results:', error);
    
    // Try Wikipedia as fallback
    try {
      const wikiResults = await searchWikipedia(query);
      if (wikiResults.length > 0) {
        if (category && category !== 'all') {
          return generateTypeResults(query, category);
        }
        return wikiResults;
      }
    } catch (wikiError) {
      console.error('Wikipedia fallback error:', wikiError);
    }

    // Return enhanced article results as final fallback
    if (category && category !== 'all') {
      return generateTypeResults(query, category);
    }
    return generateArticleResults(query);
  }
};

export const getSuggestions = async (query: string): Promise<string[]> => {
  try {
    const response = await axios.get(DUCKDUCKGO_API_URL, {
      params: {
        q: query,
        format: 'json',
        no_html: '1',
        skip_disambig: '1',
      },
    });

    const data = response.data as DuckDuckGoResponse;
    const suggestions: string[] = [];

    if (data.RelatedTopics && data.RelatedTopics.length > 0) {
      data.RelatedTopics.slice(0, 5).forEach((topic) => {
        if (topic.Text) {
          suggestions.push(topic.Text);
        }
      });
    }

    // If no suggestions from DuckDuckGo, provide enhanced ones
    if (suggestions.length === 0) {
      const enhancedSuggestions = [
        `${query} guide`,
        `${query} tutorial`,
        `${query} examples`,
        `${query} best practices`,
        `${query} latest news`,
        `${query} definition`,
        `${query} meaning`,
        `${query} how to`,
      ];
      suggestions.push(...enhancedSuggestions);
    }

    return suggestions;
  } catch (error) {
    console.error('Error fetching suggestions:', error);
    // Return enhanced suggestions as fallback
    return [
      `${query} guide`,
      `${query} tutorial`,
      `${query} examples`,
      `${query} best practices`,
      `${query} latest news`,
      `${query} definition`,
      `${query} meaning`,
      `${query} how to`,
    ];
  }
}; 