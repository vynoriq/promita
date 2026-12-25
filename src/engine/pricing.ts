/* Model prices in US$ per million tokens. Claude prices are from the Claude platform pricing page
 * (platform.claude.com/docs/en/about-claude/pricing), checked December 2026. Prices change: the user can edit them
 * in Settings, and every screen shows the date they were checked. Other companies' prices are not built in because we
 * could not check them offline; the user can add any model with its own prices. */
export interface Price { id: string; name: string; family: 'claude' | 'openai' | 'gemini' | 'custom'; input: number; output: number; cacheRead?: number; note?: string }

export const PRICES_CHECKED = '2026-12';

export const DEFAULT_PRICES: Price[] = [
  { id: 'claude-haiku-5-5', name: 'Claude Haiku 5.5', family: 'claude', input: 0.10, output: 0.50, cacheRead: 0.01, note: 'Prompts up to 100K tokens. Over 100K: $0.50 in / $2.50 out.' },
  { id: 'claude-sonnet-5-6', name: 'Claude Sonnet 5.6', family: 'claude', input: 2, output: 10, cacheRead: 0.10 },
  { id: 'claude-opus-5-6', name: 'Claude Opus 5.6', family: 'claude', input: 4, output: 20, cacheRead: 0.20 },
  { id: 'claude-fable-5-2', name: 'Claude Fable 5.2', family: 'claude', input: 8, output: 40, cacheRead: 0.20 },
];

export interface CostInput { inTok: number; outTok: number; runs: number; cachedShare?: number /* 0..1 of input read from cache */; batch?: boolean }

/** Cost in US$ for `runs` requests. Batch = 50% off input and output (Claude docs). */
export function cost(p: Price, c: CostInput): number {
  const share = Math.max(0, Math.min(1, c.cachedShare ?? 0));
  const inCost = (c.inTok * (1 - share) * p.input + c.inTok * share * (p.cacheRead ?? p.input)) / 1e6;
  const outCost = (c.outTok * p.output) / 1e6;
  return (inCost + outCost) * Math.max(0, c.runs) * (c.batch ? 0.5 : 1);
}

export function money(v: number): string {
  if (!Number.isFinite(v)) return '-';
  if (v === 0) return '$0';
  if (v < 0.01) return '$' + v.toFixed(4);
  if (v < 1) return '$' + v.toFixed(3);
  return '$' + v.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
