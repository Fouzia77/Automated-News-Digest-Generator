import { HTMLBuilder } from '../src/HTMLBuilder';

describe('HTMLBuilder', () => {
  it('builds HTML incrementally with header and section methods', () => {
    const builder = new HTMLBuilder();

    const html = builder
      .addHeader('Daily News Digest')
      .addSection('Technology', [
        { title: 'AI Breakthrough', url: 'https://example.com/ai' },
        { title: 'New Gadget Released', url: 'https://example.com/gadget' },
      ])
      .addSection('Business', [
        { title: 'Market Update', url: 'https://example.com/market' },
      ])
      .build();

    expect(html).toContain('<h1>Daily News Digest</h1>');
    expect(html).toContain('<h2>Technology</h2>');
    expect(html).toContain('<h2>Business</h2>');
    expect(html).toContain('<ul>');
    expect(html).toContain('<li>');
    expect(html).toContain(
      '<a href="https://example.com/ai" target="_blank" rel="noopener noreferrer">AI Breakthrough</a>'
    );
    expect(html).toContain('<!DOCTYPE html>');
    expect(html).toContain('</html>');
  });

  it('escapes HTML special characters in titles', () => {
    const html = new HTMLBuilder()
      .addHeader('Test & Digest')
      .addSection('General', [
        { title: 'Story <script>alert("x")</script>', url: 'https://example.com/story' },
      ])
      .build();

    expect(html).toContain('<h1>Test &amp; Digest</h1>');
    expect(html).not.toContain('<script>');
  });
});
