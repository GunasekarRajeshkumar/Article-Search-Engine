export interface SearchResult {
  title: string;
  description: string;
  url: string;
  source: string;
  type?: 'article' | 'news' | 'definition' | 'image' | 'video' | 'general';
  imageUrl?: string;
  publishDate?: string;
  author?: string;
  readingTime?: string;
  category?: string;
  tags?: string[];
}

export interface DuckDuckGoResponse {
  Abstract: string;
  AbstractText: string;
  AbstractSource: string;
  AbstractURL: string;
  Image: string;
  ImageIsLogo: string;
  ImageWidth: string;
  ImageHeight: string;
  RelatedTopics: Array<{
    FirstURL: string;
    Icon: {
      Height: string;
      URL: string;
      Width: string;
    };
    Result: string;
    Text: string;
  }>;
  Results: Array<{
    FirstURL: string;
    Icon: {
      Height: string;
      URL: string;
      Width: string;
    };
    Result: string;
    Text: string;
  }>;
  Type: string;
  meta: {
    src_id: number;
    src_name: string;
    src_url: string;
  };
}

export interface Bookmark {
  id: string;
  title: string;
  url: string;
  description: string;
  timestamp: number;
  type?: string;
  imageUrl?: string;
}

export type SearchCategory = 'all' | 'articles' | 'news' | 'images' | 'videos' | 'definitions';

export interface TrendingSearch {
  query: string;
  category: string;
  trend?: 'up' | 'down' | 'stable';
}

export interface ArticleResult {
  title: string;
  excerpt: string;
  url: string;
  source: string;
  imageUrl?: string;
  publishDate: string;
  author?: string;
  readingTime?: string;
  category: string;
  tags: string[];
} 