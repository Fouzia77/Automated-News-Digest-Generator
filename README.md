# Automated News Digest Generator

A command-line application that fetches top news headlines from the [NewsAPI](https://newsapi.org/) REST API, deduplicates articles, and generates a daily HTML digest. The project demonstrates **Singleton** (configuration management) and **Builder** (HTML document construction) design patterns.

## Setup

1. Clone or download this repository.
2. Ensure [Node.js](https://nodejs.org/) (v18 or later) is installed.
3. Install dependencies:

```bash
npm install
```

## Configuration

1. Copy the example configuration file to create your own config:

```bash
cp config.json.example config.json
```

On Windows (PowerShell):

```powershell
Copy-Item config.json.example config.json
```

2. Open `config.json` and replace `"your-api-key-here"` with a valid [NewsAPI](https://newsapi.org/register) API key.
3. Optionally adjust the `categories` array (must contain **exactly 5** category strings) and the `outputFile` path.

Example `config.json`:

```json
{
  "apiKey": "your-actual-api-key",
  "categories": [
    "business",
    "entertainment",
    "general",
    "health",
    "science"
  ],
  "outputFile": "output/digest.html"
}
```

Supported NewsAPI categories include: `business`, `entertainment`, `general`, `health`, `science`, `sports`, and `technology`.

## Running the Application

Generate the daily news digest HTML file:

```bash
npm start
```

The application reads `config.json`, fetches headlines for each category, deduplicates articles by URL, and writes the digest to the path specified by `outputFile` (creating directories as needed).

## Running Tests

Execute the full unit test suite (no real network calls are made):

```bash
npm test
```

## Project Structure

```
├── config.json.example     # Configuration template
├── config.json             # Your local configuration
├── src/
│   ├── index.ts            # Application entry point
│   ├── ConfigService.ts    # Singleton for config management
│   ├── HTMLBuilder.ts      # Builder pattern for HTML output
│   ├── deduplication.ts    # URL-based article deduplication
│   ├── apiClient.ts        # NewsAPI REST client
│   └── types.ts            # Shared TypeScript interfaces
└── tests/
    ├── ConfigService.test.ts
    ├── HTMLBuilder.test.ts
    ├── deduplication.test.ts
    └── main.test.ts        # Integration test with mocked API
```

## Design Patterns

- **Singleton (`ConfigService`)**: Ensures a single shared instance loads and validates `config.json` across the application.
- **Builder (`HTMLBuilder`)**: Constructs the HTML digest incrementally via chained methods (`addHeader`, `addSection`, `build`).
