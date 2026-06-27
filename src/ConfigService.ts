import * as fs from 'fs';
import * as path from 'path';
import { AppConfig } from './types';

export class ConfigService {
  private static instance: ConfigService | null = null;
  private readonly config: AppConfig;

  private constructor(configPath?: string) {
    const resolvedPath =
      configPath ?? path.resolve(process.cwd(), 'config.json');

    if (!fs.existsSync(resolvedPath)) {
      throw new Error(
        `Configuration file not found at ${resolvedPath}. Copy config.json.example to config.json and add your API key.`
      );
    }

    const raw = fs.readFileSync(resolvedPath, 'utf-8');
    const parsed: AppConfig = JSON.parse(raw);

    this.validateConfig(parsed);
    this.config = parsed;
  }

  static getInstance(configPath?: string): ConfigService {
    if (!ConfigService.instance) {
      ConfigService.instance = new ConfigService(configPath);
    }
    return ConfigService.instance;
  }

  /** Resets the singleton instance. Intended for testing only. */
  static resetInstance(): void {
    ConfigService.instance = null;
  }

  getConfig(): AppConfig {
    return this.config;
  }

  getApiKey(): string {
    return this.config.apiKey;
  }

  getCategories(): string[] {
    return this.config.categories;
  }

  getOutputFile(): string {
    return this.config.outputFile;
  }

  private validateConfig(config: AppConfig): void {
    if (!config.apiKey || typeof config.apiKey !== 'string') {
      throw new Error('config.json must contain a valid "apiKey" string.');
    }

    if (!Array.isArray(config.categories) || config.categories.length !== 5) {
      throw new Error(
        'config.json "categories" must be an array containing exactly 5 string elements.'
      );
    }

    if (
      !config.categories.every(
        (category) => typeof category === 'string' && category.trim().length > 0
      )
    ) {
      throw new Error('Each category in config.json must be a non-empty string.');
    }

    if (!config.outputFile || typeof config.outputFile !== 'string') {
      throw new Error('config.json must contain a valid "outputFile" string.');
    }
  }
}
