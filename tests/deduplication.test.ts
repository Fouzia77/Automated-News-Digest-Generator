import { deduplicateArticles, normalizeUrl } from '../src/deduplication';
import { Article } from '../src/types';

describe('deduplication', () => {
  const sampleArticles: Article[] = [
    {
      title: 'First Article',
      url: 'http://a.com/news/story-1',
    },
    {
      title: 'Duplicate via HTTPS and www',
      url: 'https://www.a.com/news/story-1',
    },
    {
      title: 'Second Article',
      url: 'https://b.com/article',
    },
    {
      title: 'Duplicate with trailing slash',
      url: 'https://b.com/article/',
    },
    {
      title: 'Third Article',
      url: 'https://c.com/report',
    },
  ];

  it('removes duplicate articles based on normalized URLs', () => {
    const uniqueArticles = deduplicateArticles(sampleArticles);

    expect(uniqueArticles).toHaveLength(3);
    expect(uniqueArticles.map((article) => article.title)).toEqual([
      'First Article',
      'Second Article',
      'Third Article',
    ]);
  });

  it('normalizes URLs by removing protocol, www, and trailing slashes', () => {
    expect(normalizeUrl('http://a.com')).toBe('a.com/');
    expect(normalizeUrl('https://www.a.com/')).toBe('a.com/');
    expect(normalizeUrl('HTTPS://WWW.Example.COM/path/')).toBe(
      'example.com/path'
    );
  });

  it('returns an empty array when given no articles', () => {
    expect(deduplicateArticles([])).toEqual([]);
  });
});
