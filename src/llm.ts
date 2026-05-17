import dotenv from 'dotenv';
import OpenAI from 'openai';

dotenv.config();

const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) {
  throw new Error('OPENAI_API_KEY is required in your environment');
}

const client = new OpenAI({ apiKey });

export async function summarizeText(text: string): Promise<string> {
  const response = await client.responses.create({
    model: 'gpt-4o-mini',
    input: `Summarize the following text in one short sentence:\n\n${text}`,
  });

  if (!response.output || response.output.length === 0) {
    throw new Error('LLM returned no output');
  }

  return String(response.output[0].content ?? '').trim();
}
