import * as fs from 'fs';
import * as path from 'path';
import { fetchAllCategories } from './apiClient';
import { ConfigService } from './ConfigService';
import { deduplicateArticles } from './deduplication';
import { HTMLBuilder } from './HTMLBuilder';
import { CategoryArticles } from './types';

function formatDigestDate(): string {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export async function generateDigest(
  configService?: ConfigService
): Promise<string> {
  const config = (configService ?? ConfigService.getInstance()).getConfig();
  const categoryArticles = await fetchAllCategories(
    config.categories,
    config.apiKey
  );

  const sections: CategoryArticles[] = config.categories.map((category) => ({
    category,
    articles: deduplicateArticles(categoryArticles.get(category) ?? []),
  }));

  const builder = new HTMLBuilder();
  builder.addHeader(`Daily News Digest - ${formatDigestDate()}`);

  for (const section of sections) {
    builder.addSection(section.category, section.articles);
  }

  const html = builder.build();
  const outputPath = path.resolve(process.cwd(), config.outputFile);
  const outputDir = path.dirname(outputPath);

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  fs.writeFileSync(outputPath, html, 'utf-8');
  return outputPath;
}

async function main(): Promise<void> {
  try {
    const outputPath = await generateDigest();
    console.log(`News digest generated successfully: ${outputPath}`);
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unknown error occurred.';
    console.error(`Error generating news digest: ${message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}
