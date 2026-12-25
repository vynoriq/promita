/* AI bridge for the window. In the desktop app every request goes through the main process, which holds the keys
 * (encrypted). In the web version the key stays in this browser only (localStorage) and requests go straight from the
 * browser to the provider. Nothing is ever sent to Vynoriq. */
export type Provider = 'anthropic' | 'openai' | 'gemini';
export const PROVIDERS: Provider[] = ['anthropic', 'openai', 'gemini'];
export const PROVIDER_NAME: Record<Provider, string> = { anthropic: 'Claude (Anthropic)', openai: 'ChatGPT (OpenAI)', gemini: 'Gemini (Google)' };
export const KEY_PAGE: Record<Provider, string> = { anthropic: 'https://platform.claude.com/settings/keys', openai: 'https://platform.openai.com/api-keys', gemini: 'https://aistudio.google.com/apikey' };
export const DEFAULT_MODEL: Record<Provider, string> = { anthropic: 'claude-sonnet-5-6', openai: '', gemini: '' };

export interface CallReq { provider: Provider; model: string; system?: string; prompt: string; maxTokens?: number }
export interface CallRes { text?: string; inTok?: number; outTok?: number; stop?: string; error?: string; needKey?: boolean }
export interface Status { encryption: boolean; keys: Record<Provider, boolean>; web?: boolean }

interface Bridge {
  aiStatus(): Promise<Status>; aiSetKey(p: Provider, k: string): Promise<Status & { ok: boolean; error?: string }>;
  aiModels(p: Provider): Promise<{ models?: { id: string; label: string }[]; error?: string }>;
  aiCall(r: CallReq): Promise<CallRes>; aiCount(r: { provider: Provider; model: string; text: string }): Promise<{ tokens?: number; error?: string }>;
}
declare global { interface Window { promita?: Bridge & Record<string, any>; vyUpdate?: any } }

export const isDesktop = () => typeof window !== 'undefined' && !!window.promita;

/* ---------- web fallback ---------- */
const LS = 'promita.keys';
const webKeys = (): Partial<Record<Provider, string>> => { try { return JSON.parse(localStorage.getItem(LS) || '{}'); } catch { return {}; } };
const webStatus = (): Status => { const k = webKeys(); return { encryption: false, web: true, keys: { anthropic: !!k.anthropic, openai: !!k.openai, gemini: !!k.gemini } }; };
async function webReq(p: Provider, url: string, init: RequestInit): Promise<{ json?: any; error?: string; needKey?: boolean }> {
  const key = webKeys()[p]; if (!key) return { error: 'Add your own API key in Settings first.', needKey: true };
  const h: Record<string, string> = { 'content-type': 'application/json' };
  if (p === 'anthropic') Object.assign(h, { 'x-api-key': key, 'anthropic-version': '2026-10-21', 'anthropic-dangerous-direct-browser-access': 'true' });
  if (p === 'openai') h.authorization = 'Bearer ' + key;
  if (p === 'gemini') h['x-goog-api-key'] = key;
  try {
    const res = await fetch(url, { ...init, headers: h });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) return { error: (json?.error?.message || `HTTP ${res.status}`).split(key).join('***') };
    return { json };
  } catch { return { error: 'No internet connection, or the browser blocked the request.' }; }
}
const web: Bridge = {
  async aiStatus() { return webStatus(); },
  async aiSetKey(p, k) { const o = webKeys(); if (k.trim()) o[p] = k.trim(); else delete o[p]; localStorage.setItem(LS, JSON.stringify(o)); return { ok: true, ...webStatus() }; },
  async aiModels(p) {
    if (p === 'anthropic') { const r = await webReq(p, 'https://api.anthropic.com/v1/models?limit=100', { method: 'GET' }); return r.error ? r : { models: (r.json.data || []).map((m: any) => ({ id: m.id, label: m.display_name || m.id })) }; }
    if (p === 'openai') { const r = await webReq(p, 'https://api.openai.com/v1/models', { method: 'GET' }); return r.error ? r : { models: (r.json.data || []).filter((m: any) => !/(embed|tts|whisper|dall-e|image|audio|realtime|moderation|transcribe|search)/i.test(m.id)).map((m: any) => ({ id: m.id, label: m.id })) }; }
    const r = await webReq(p, 'https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { method: 'GET' });
    return r.error ? r : { models: (r.json.models || []).filter((m: any) => (m.supportedGenerationMethods || []).includes('generateContent') && !/(embed|tts|audio|live|image|imagen|veo|aqa|gemma)/i.test(m.name)).map((m: any) => ({ id: m.name.replace(/^models\//, ''), label: m.displayName || m.name })) };
  },
  async aiCall({ provider: p, model, system, prompt, maxTokens }) {
    const max = Math.max(16, Math.min(16000, maxTokens || 2000));
    if (p === 'anthropic') { const r = await webReq(p, 'https://api.anthropic.com/v1/messages', { method: 'POST', body: JSON.stringify({ model, max_tokens: max, ...(system ? { system } : {}), messages: [{ role: 'user', content: prompt }] }) }); if (r.error) return r; const j = r.json; return { text: (j.content || []).filter((c: any) => c.type === 'text').map((c: any) => c.text).join(''), inTok: j.usage?.input_tokens, outTok: j.usage?.output_tokens, stop: j.stop_reason }; }
    if (p === 'openai') { const r = await webReq(p, 'https://api.openai.com/v1/chat/completions', { method: 'POST', body: JSON.stringify({ model, max_completion_tokens: max, messages: [...(system ? [{ role: 'system', content: system }] : []), { role: 'user', content: prompt }] }) }); if (r.error) return r; const j = r.json; return { text: j.choices?.[0]?.message?.content || '', inTok: j.usage?.prompt_tokens, outTok: j.usage?.completion_tokens }; }
    const r = await webReq(p, `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, { method: 'POST', body: JSON.stringify({ ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}), contents: [{ role: 'user', parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: max } }) });
    if (r.error) return r; const j = r.json; return { text: (j.candidates?.[0]?.content?.parts || []).map((x: any) => x.text || '').join(''), inTok: j.usageMetadata?.promptTokenCount, outTok: j.usageMetadata?.candidatesTokenCount };
  },
  async aiCount({ provider: p, model, text }) {
    if (p === 'anthropic') { const r = await webReq(p, 'https://api.anthropic.com/v1/messages/count_tokens', { method: 'POST', body: JSON.stringify({ model, messages: [{ role: 'user', content: text || ' ' }] }) }); return r.error ? r : { tokens: r.json.input_tokens }; }
    if (p === 'gemini') { const r = await webReq(p, `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:countTokens`, { method: 'POST', body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: text || ' ' }] }] }) }); return r.error ? r : { tokens: r.json.totalTokens }; }
    return { error: 'OpenAI counts are exact offline already.' };
  },
};

export const bridge = (): Bridge => (window.promita as Bridge | undefined) ?? web;

/* ---------- the "Improve with AI" request ---------- */
export const IMPROVE_SYSTEM = `You are a prompt engineering expert. You rewrite a user's prompt so an AI model gives a better answer.
Keep the user's goal and every fact they gave. Never invent facts: where something important is missing, add a {{snake_case_variable}} the user can fill in.
Use five parts: role (one sentence: who the AI should be), task (one clear job, starting with a verb), context (audience, goal, facts), examples (only if the user gave one, else empty), format (shape and length of the answer).
Be specific and measurable (word limits, number of bullets, tone). Keep it short: no filler, no "please".
Reply with JSON only, no code fence: {"role":"","task":"","context":"","examples":"","format":"","why":["short reason 1","short reason 2","short reason 3"]}`;

export function parseImproved(text: string): { blocks: Record<'role' | 'task' | 'context' | 'examples' | 'format', string>; why: string[] } | null {
  const m = /\{[\s\S]*\}/.exec(text || ''); if (!m) return null;
  try {
    const j = JSON.parse(m[0]); const s = (v: unknown) => (typeof v === 'string' ? v : Array.isArray(v) ? v.join('\n') : '');
    if (!s(j.task)) return null;
    return { blocks: { role: s(j.role), task: s(j.task), context: s(j.context), examples: s(j.examples), format: s(j.format) }, why: Array.isArray(j.why) ? j.why.map(String).slice(0, 5) : [] };
  } catch { return null; }
}
