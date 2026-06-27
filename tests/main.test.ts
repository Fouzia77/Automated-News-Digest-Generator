import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { ConfigService } from '../src/ConfigService';
import { generateDigest } from '../src/index';
import { Article } from '../src/types';

jest.mock('../src/apiClient');

import { fetchAllCategories } from '../src/apiClient';

const mockedFetchAllCategories = fetchAllCategories as jest.MockedFunction<
  typeof fetchAllCategories
>;

describe('generateDigest', () => {
  let tempDir: string;
  let configPath: string;
  let outputFile: string;

  const mockArticles: Map<string, Article[]> = new Map([
    [
      'business',
      [
        { title: 'Business Story One', url: 'https://news.com/business/1' },
        { title: 'Business Story Two', url: 'https://news.com/business/2' },
      ],
    ],
    [
      'entertainment',
      [{ title: 'Entertainment Story', url: 'https://news.com/ent/1' }],
    ],
    [
      'general',
      [{ title: 'General Story', url: 'https://news.com/general/1' }],
    ],
    [
      'health',
      [{ title: 'Health Story', url: 'https://news.com/health/1' }],
    ],
    [
      'science',
      [{ title: 'Science Story', url: 'https://news.com/science/1' }],
    ],
  ]);

  beforeEach(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'news-digest-test-'));
    configPath = path.join(tempDir, 'config.json');
    outputFile = path.join(tempDir, 'output', 'digest.html');

    fs.writeFileSync(
      configPath,
      JSON.stringify(
        {
          apiKey: 'mock-api-key',
          categories: [
            'business',
            'entertainment',
            'general',
            'health',
            'science',
          ],
          outputFile,
        },
        null,
        2
      )
    );

    ConfigService.resetInstance();
    mockedFetchAllCategories.mockResolvedValue(mockArticles);
  });

  afterEach(() => {
    ConfigService.resetInstance();
    jest.clearAllMocks();

    if (fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it('generates a well-formed HTML digest without making real network calls', async () => {
    const configService = ConfigService.getInstance(configPath);
    const resultPath = await generateDigest(configService);

    expect(mockedFetchAllCategories).toHaveBeenCalledWith(
      ['business', 'entertainment', 'general', 'health', 'science'],
      'mock-api-key'
    );
    expect(resultPath).toBe(path.resolve(outputFile));
    expect(fs.existsSync(resultPath)).toBe(true);

    const html = fs.readFileSync(resultPath, 'utf-8');

    expect(html.match(/<h1>/g)).toHaveLength(1);
    expect(html.match(/<h2>/gi)).toHaveLength(5);

    const h2Matches = [...html.matchAll(/<h2>(.*?)<\/h2>/gi)].map((match) =>
      match[1].toLowerCase()
    );
    expect(h2Matches).toEqual([
      'business',
      'entertainment',
      'general',
      'health',
      'science',
    ]);

    const listMatches = html.match(/<ul>[\s\S]*?<\/ul>/g);
    expect(listMatches).toHaveLength(5);

    for (const list of listMatches ?? []) {
      expect(list).toMatch(/<li>/);
      expect(list).toMatch(/<a href="[^"]+"/);
    }
  });
});
