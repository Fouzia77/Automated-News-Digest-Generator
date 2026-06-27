import { Article } from './types';

const NEWS_API_BASE = 'https://newsapi.org/v2/top-headlines';

interface NewsApiArticle {
  title?: string;
  url?: string;
  source?: { name?: string };
}

interface NewsApiResponse {
  status: string;
  articles?: NewsApiArticle[];
  message?: string;
}

export async function fetchNewsByCategory(
  category: string,
  apiKey: string
): Promise<Article[]> {
  const url = new URL(NEWS_API_BASE);
  url.searchParams.set('country', 'us');
  url.searchParams.set('category', category);
  url.searchParams.set('pageSize', '10');
  url.searchParams.set('apiKey', apiKey);

  const response = await fetch(url.toString());

  if (!response.ok) {
    throw new Error(
      `Failed to fetch news for category "${category}": HTTP ${response.status}`
    );
  }

  const data = (await response.json()) as NewsApiResponse;

  if (data.status !== 'ok') {
    throw new Error(
      data.message ??
        `News API returned an error for category "${category}".`
    );
  }

  return (data.articles ?? [])
    .filter((item) => item.title && item.url)
    .map((item) => ({
      title: item.title as string,
      url: item.url as string,
      source: item.source?.name,
    }));
}

export async function fetchAllCategories(
  categories: string[],
  apiKey: string
): Promise<Map<string, Article[]>> {
  const results = new Map<string, Article[]>();

  for (const category of categories) {
    const articles = await fetchNewsByCategory(category, apiKey);
    results.set(category, articles);
  }

  return results;
}
