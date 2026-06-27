export interface AppConfig {
  apiKey: string;
  categories: string[];
  outputFile: string;
}

export interface Article {
  title: string;
  url: string;
  source?: string;
}

export interface CategoryArticles {
  category: string;
  articles: Article[];
}
