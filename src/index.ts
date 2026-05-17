import dotenv from 'dotenv';
import { chromium } from '@playwright/test';
import { summarizeText } from './llm.js';

dotenv.config();

async function run() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://example.com');

  const title = await page.title();
  console.log(`Page title: ${title}`);

  const summary = await summarizeText(`The page title is: ${title}`);
  console.log('LLM summary:', summary);

  await browser.close();
}

run().catch((error) => {
  console.error('Application error:', error);
  process.exit(1);
});
