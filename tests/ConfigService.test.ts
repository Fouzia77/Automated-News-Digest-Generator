import * as path from 'path';
import { ConfigService } from '../src/ConfigService';

describe('ConfigService', () => {
  const fixturePath = path.resolve(__dirname, 'fixtures', 'config.json');

  beforeEach(() => {
    ConfigService.resetInstance();
  });

  afterEach(() => {
    ConfigService.resetInstance();
  });

  it('returns the same instance on multiple getInstance calls (Singleton)', () => {
    const firstInstance = ConfigService.getInstance(fixturePath);
    const secondInstance = ConfigService.getInstance(fixturePath);

    expect(firstInstance).toBe(secondInstance);
  });

  it('loads configuration values from config.json', () => {
    const service = ConfigService.getInstance(fixturePath);
    const config = service.getConfig();

    expect(config.apiKey).toBe('test-api-key');
    expect(config.categories).toHaveLength(5);
    expect(config.outputFile).toBe('output/test-digest.html');
  });

  it('throws when categories array does not contain exactly 5 elements', () => {
    const invalidPath = path.resolve(__dirname, 'fixtures', 'invalid-config.json');

    expect(() => ConfigService.getInstance(invalidPath)).toThrow(
      'config.json "categories" must be an array containing exactly 5 string elements.'
    );
  });
});
