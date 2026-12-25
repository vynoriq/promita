/* Token counting. OpenAI models: exact count with gpt-tokenizer (o200k_base, MIT). Claude and Gemini use their own
 * tokenizers that are not public for offline use, so their numbers are estimates made from the same count.
 * Claude's newer tokenizer makes about 30% more tokens than older ones for the same text (Claude docs, Dec 2026). */
import { encode } from 'gpt-tokenizer/encoding/o200k_base';

export type Family = 'openai' | 'claude' | 'gemini';

export function countExact(text: string): number {
  if (!text) return 0;
  try { return encode(text).length; } catch { return Math.ceil([...text].length / 4); }
}

/** Ratio to the o200k count. Estimates only, shown with a ± range in the app. */
const RATIO: Record<Family, number> = { openai: 1, claude: 1.25, gemini: 1.05 };
export const RANGE: Record<Family, number> = { openai: 0, claude: 0.15, gemini: 0.15 };

export function count(text: string, fam: Family = 'claude'): number {
  const n = countExact(text);
  return fam === 'openai' ? n : Math.round(n * RATIO[fam]);
}

export interface TextStats { tokens: Record<Family, number>; words: number; chars: number; lines: number }
export function stats(text: string): TextStats {
  const n = countExact(text);
  return {
    tokens: { openai: n, claude: Math.round(n * RATIO.claude), gemini: Math.round(n * RATIO.gemini) },
    words: (text.match(/\S+/g) ?? []).length,
    chars: [...text].length,
    lines: text ? text.split('\n').length : 0,
  };
}
