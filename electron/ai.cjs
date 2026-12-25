/* AI, main-process side. The user's own API keys (Anthropic, OpenAI, Google) are stored encrypted with Windows DPAPI
 * (Electron safeStorage) in the user's profile: never in a prompt file, never sent to the window, never logged.
 * Requests go only to the three official API hosts below. There is no Vynoriq server. */
const fs = require('fs');
const path = require('path');
const { safeStorage } = require('electron');

const PROVIDERS = ['anthropic', 'openai', 'gemini'];
const MODEL_RE = /^[A-Za-z0-9._:-]{2,100}$/;
const KEY_RE = { anthropic: /^sk-ant-[A-Za-z0-9_-]{20,300}$/, openai: /^sk-[A-Za-z0-9_-]{20,300}$/, gemini: /^[A-Za-z0-9_-]{20,200}$/ };
const NAME = { anthropic: 'Anthropic (Claude)', openai: 'OpenAI (ChatGPT)', gemini: 'Google (Gemini)' };
let file = null;
const read = () => { try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch { return {}; } };
const write = (o) => { fs.writeFileSync(file + '.tmp', JSON.stringify(o)); fs.renameSync(file + '.tmp', file); };

function init(userData) { file = path.join(userData, 'ai-keys.json'); }
const available = () => safeStorage.isEncryptionAvailable();
const okProvider = (p) => PROVIDERS.includes(p);
function setKey(provider, key) {
  if (!okProvider(provider)) throw new Error('Unknown provider.');
  if (!available()) throw new Error('Windows encryption is not available on this PC, so the key cannot be stored safely.');
  const k = String(key || '').trim(); const o = read();
  if (k) { if (!KEY_RE[provider].test(k)) throw new Error(`This does not look like a ${NAME[provider]} API key. Copy it again.`); o[provider] = safeStorage.encryptString(k).toString('base64'); } else delete o[provider];
  write(o); return status();
}
function getKey(p) { const v = read()[p]; if (!v) return ''; try { return safeStorage.decryptString(Buffer.from(v, 'base64')); } catch { return ''; } }
function status() { const o = read(); return { encryption: available(), keys: Object.fromEntries(PROVIDERS.map((p) => [p, !!o[p]])) }; }
const clean = (msg, key) => String(msg || 'Request failed').split(key || '\u0000').join('***').slice(0, 400);

function friendly(p, s, msg) {
  if (s === 401 || (s === 400 && /api key not valid|invalid.*key/i.test(msg))) return `${NAME[p]} says this API key is not valid. Copy it again and save it in Settings.`;
  if (s === 403) return `This key is not allowed to use this model. Check your ${NAME[p]} account.`;
  if (s === 404) return 'This model is not available for your key. Choose another model in Settings.';
  if (s === 429) return 'Rate limit or credit limit reached. Wait a minute, or check your billing page.';
  if (s === 529 || s >= 500) return 'The AI service is busy. Please try again in a moment.';
  return msg;
}

async function req(p, url, init) {
  const key = getKey(p); if (!key) return { error: `Add your own ${NAME[p]} API key in Settings first.`, needKey: true };
  const h = { 'content-type': 'application/json' };
  if (p === 'anthropic') Object.assign(h, { 'x-api-key': key, 'anthropic-version': '2026-10-21' });
  if (p === 'openai') h.authorization = 'Bearer ' + key;
  if (p === 'gemini') h['x-goog-api-key'] = key;
  try {
    const res = await fetch(url, { ...init, headers: h, signal: AbortSignal.timeout(180000) });
    const json = await res.json().catch(() => ({}));
    if (!res.ok) return { error: clean(friendly(p, res.status, json.error?.message || `HTTP ${res.status}`), key) };
    return { json };
  } catch (e) {
    if (e && e.name === 'TimeoutError') return { error: 'The AI took too long to answer. Try a shorter prompt.' };
    return { error: clean(/fetch failed|ENOTFOUND|ECONN/i.test(String(e && e.message)) ? 'No internet connection. The AI needs the internet; everything else works offline.' : e && e.message, key) };
  }
}

/** One chat request. Returns { text, inTok, outTok } or { error }. */
async function call({ provider, model, system, prompt, maxTokens }) {
  if (!okProvider(provider)) return { error: 'Choose a provider.' };
  if (!MODEL_RE.test(String(model || ''))) return { error: 'Choose a model in Settings.' };
  const max = Math.max(16, Math.min(16000, +maxTokens || 2000)); const sys = String(system || ''); const text = String(prompt || '').slice(0, 400000);
  if (provider === 'anthropic') {
    const r = await req(provider, 'https://api.anthropic.com/v1/messages', { method: 'POST', body: JSON.stringify({ model, max_tokens: max, ...(sys ? { system: sys } : {}), messages: [{ role: 'user', content: text }] }) });
    if (r.error) return r; const j = r.json;
    return { text: (j.content || []).filter((c) => c.type === 'text').map((c) => c.text).join(''), inTok: j.usage?.input_tokens, outTok: j.usage?.output_tokens, stop: j.stop_reason };
  }
  if (provider === 'openai') {
    const r = await req(provider, 'https://api.openai.com/v1/chat/completions', { method: 'POST', body: JSON.stringify({ model, max_completion_tokens: max, messages: [...(sys ? [{ role: 'system', content: sys }] : []), { role: 'user', content: text }] }) });
    if (r.error) return r; const j = r.json;
    return { text: j.choices?.[0]?.message?.content || '', inTok: j.usage?.prompt_tokens, outTok: j.usage?.completion_tokens, stop: j.choices?.[0]?.finish_reason };
  }
  const r = await req(provider, `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, { method: 'POST', body: JSON.stringify({ ...(sys ? { systemInstruction: { parts: [{ text: sys }] } } : {}), contents: [{ role: 'user', parts: [{ text }] }], generationConfig: { maxOutputTokens: max } }) });
  if (r.error) return r; const j = r.json;
  return { text: (j.candidates?.[0]?.content?.parts || []).map((x) => x.text || '').join(''), inTok: j.usageMetadata?.promptTokenCount, outTok: j.usageMetadata?.candidatesTokenCount, stop: j.candidates?.[0]?.finishReason };
}

/** Exact token count from the provider's own counter (Claude and Gemini have free counting endpoints). */
async function countTokens({ provider, model, text }) {
  if (!MODEL_RE.test(String(model || ''))) return { error: 'Choose a model.' };
  if (provider === 'anthropic') { const r = await req(provider, 'https://api.anthropic.com/v1/messages/count_tokens', { method: 'POST', body: JSON.stringify({ model, messages: [{ role: 'user', content: String(text || ' ') }] }) }); return r.error ? r : { tokens: r.json.input_tokens }; }
  if (provider === 'gemini') { const r = await req(provider, `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:countTokens`, { method: 'POST', body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: String(text || ' ') }] }] }) }); return r.error ? r : { tokens: r.json.totalTokens }; }
  return { error: 'OpenAI counts are exact offline already.' };
}

/** Models this key can use, straight from the provider, so the list never goes out of date. */
async function models(provider) {
  if (!okProvider(provider)) return { error: 'Unknown provider.' };
  if (provider === 'anthropic') { const r = await req(provider, 'https://api.anthropic.com/v1/models?limit=100', { method: 'GET' }); return r.error ? r : { models: (r.json.data || []).map((m) => ({ id: m.id, label: m.display_name || m.id })) }; }
  if (provider === 'openai') { const r = await req(provider, 'https://api.openai.com/v1/models', { method: 'GET' }); if (r.error) return r; const SKIP = /(embed|tts|whisper|dall-e|image|audio|realtime|moderation|transcribe|search|davinci|babbage)/i; return { models: (r.json.data || []).filter((m) => !SKIP.test(m.id)).sort((a, b) => (b.created || 0) - (a.created || 0)).map((m) => ({ id: m.id, label: m.id })) }; }
  const r = await req(provider, 'https://generativelanguage.googleapis.com/v1beta/models?pageSize=200', { method: 'GET' }); if (r.error) return r;
  const SKIP = /(embed|tts|audio|live|image|imagen|veo|aqa|robotics|computer-use|learnlm|gemma|vision|native)/i;
  return { models: (r.json.models || []).filter((m) => (m.supportedGenerationMethods || []).includes('generateContent') && !SKIP.test(m.name)).map((m) => ({ id: m.name.replace(/^models\//, ''), label: m.displayName || m.name })) };
}

module.exports = { init, status, setKey, call, countTokens, models };
