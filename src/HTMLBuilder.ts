import { Article } from './types';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export class HTMLBuilder {
  private readonly sections: string[] = [];
  private headerTitle = '';

  addHeader(title: string): this {
    this.headerTitle = title;
    return this;
  }

  addSection(category: string, articles: Article[]): this {
    const listItems = articles
      .map(
        (article) =>
          `    <li><a href="${escapeHtml(article.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(article.title)}</a></li>`
      )
      .join('\n');

    const section = [
      `  <h2>${escapeHtml(category)}</h2>`,
      '  <ul>',
      listItems || '    <li>No articles available.</li>',
      '  </ul>',
    ].join('\n');

    this.sections.push(section);
    return this;
  }

  build(): string {
    const bodyContent = [
      `  <h1>${escapeHtml(this.headerTitle)}</h1>`,
      ...this.sections,
    ].join('\n');

    return [
      '<!DOCTYPE html>',
      '<html lang="en">',
      '<head>',
      '  <meta charset="UTF-8">',
      '  <meta name="viewport" content="width=device-width, initial-scale=1.0">',
      `  <title>${escapeHtml(this.headerTitle)}</title>`,
      '  <style>',
      '    body { font-family: Arial, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; }',
      '    h1 { color: #333; border-bottom: 2px solid #333; padding-bottom: 10px; }',
      '    h2 { color: #555; margin-top: 30px; }',
      '    ul { list-style-type: disc; padding-left: 20px; }',
      '    li { margin-bottom: 8px; }',
      '    a { color: #0066cc; text-decoration: none; }',
      '    a:hover { text-decoration: underline; }',
      '  </style>',
      '</head>',
      '<body>',
      bodyContent,
      '</body>',
      '</html>',
    ].join('\n');
  }
}
