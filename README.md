# PlaywrightLLMAI

A starter project combining Playwright automation with an LLM integration using OpenAI.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Install Playwright browsers:
   ```bash
   npm run playwright:install
   ```

3. Create a `.env` file with your OpenAI API key:
   ```env
   OPENAI_API_KEY=your-api-key-here
   ```

## Scripts

- `npm run build` — compile TypeScript to `dist`
- `npm test` — run Playwright tests
- `npm run playwright:install` — install Playwright browser binaries
- `npm start` — run the compiled app

## Example

The sample app opens `https://example.com`, extracts the page title, and sends it to the LLM for a short summary.
