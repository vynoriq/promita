/* Everything the app keeps: settings, the user's prompts and lesson progress. Stored in this app's own storage on
 * this PC (or this browser for the web version). Nothing is uploaded. */
import { emptyDoc, type PromptDoc, type Style } from '../engine/prompt';
import type { Provider } from '../engine/ai';
import { DEFAULT_PRICES, type Price } from '../engine/pricing';
import type { Family } from '../engine/tokens';

export type Lang = 'en' | 'ur';
export type Theme = 'dark' | 'light' | 'system';
export interface Settings {
  lang: Lang; theme: Theme; accent?: 'blue' | 'steel' | 'graphite'; style: Style; family: Family;
  provider: Provider; models: Record<Provider, string>;
  prices: Price[]; priceModel: string; maxTokens: number; welcomed: boolean;
}
export interface Progress { done: Record<string, number>; quiz: Record<string, number>; last?: string }

const K = { s: 'promita.settings', d: 'promita.docs', p: 'promita.progress', cur: 'promita.current' };
const get = <T>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? { ...d, ...JSON.parse(v) } : d; } catch { return d; } };
const getArr = <T>(k: string): T[] => { try { const v = JSON.parse(localStorage.getItem(k) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } };

const DEF: Settings = { lang: 'en', theme: 'dark', style: 'claude', family: 'claude', provider: 'anthropic', models: { anthropic: 'claude-sonnet-5-6', openai: '', gemini: '' }, prices: DEFAULT_PRICES, priceModel: 'claude-sonnet-5-6', maxTokens: 1500, welcomed: false };

export const settings: Settings = get(K.s, DEF);
if (!Array.isArray(settings.prices) || !settings.prices.length) settings.prices = DEFAULT_PRICES;
export const saveSettings = () => localStorage.setItem(K.s, JSON.stringify(settings));

export const progress: Progress = get(K.p, { done: {}, quiz: {} });
export const saveProgress = () => localStorage.setItem(K.p, JSON.stringify(progress));

let docs: PromptDoc[] = getArr<PromptDoc>(K.d);
export const allDocs = () => docs.slice().sort((a, b) => b.updated - a.updated);
export const getDoc = (id: string) => docs.find((d) => d.id === id);
let saveT = 0;
export function saveDoc(d: PromptDoc, now = true) {
  d.updated = Date.now();
  const i = docs.findIndex((x) => x.id === d.id); if (i < 0) docs.push(d); else docs[i] = d;
  clearTimeout(saveT);
  const w = () => { try { localStorage.setItem(K.d, JSON.stringify(docs)); } catch { /* storage full */ } };
  if (now) w(); else saveT = window.setTimeout(w, 400);
}
export function deleteDoc(id: string) { docs = docs.filter((d) => d.id !== id); localStorage.setItem(K.d, JSON.stringify(docs)); }
export function snapshot(d: PromptDoc) {
  const v = d.versions ?? (d.versions = []); const last = v[v.length - 1];
  if (last && JSON.stringify(last.blocks) === JSON.stringify(d.blocks)) return;
  v.push({ at: Date.now(), blocks: { ...d.blocks } }); if (v.length > 30) v.shift();
}
export function currentDoc(): PromptDoc {
  const id = localStorage.getItem(K.cur); const d = id ? getDoc(id) : undefined;
  if (d) return d;
  const n = emptyDoc(); n.style = settings.style; saveDoc(n); setCurrent(n.id); return n;
}
export const setCurrent = (id: string) => localStorage.setItem(K.cur, id);

export function importDocs(text: string): number {
  const j = JSON.parse(text); const list: any[] = Array.isArray(j) ? j : Array.isArray(j?.prompts) ? j.prompts : [j];
  let n = 0;
  for (const x of list) {
    if (!x || typeof x !== 'object' || !x.blocks) continue;
    const d = emptyDoc(String(x.title || 'Imported prompt'));
    for (const k of ['role', 'task', 'context', 'examples', 'format'] as const) d.blocks[k] = String(x.blocks[k] ?? '');
    d.vars = typeof x.vars === 'object' && x.vars ? Object.fromEntries(Object.entries(x.vars).map(([a, b]) => [a, String(b)])) : {};
    d.folder = String(x.folder || 'Imported'); d.tags = Array.isArray(x.tags) ? x.tags.map(String) : [];
    saveDoc(d); n++;
  }
  return n;
}
export const exportDocs = (list: PromptDoc[]) => JSON.stringify({ app: 'Vynoriq Promita', version: 1, prompts: list.map(({ versions, ...d }) => d) }, null, 2);
