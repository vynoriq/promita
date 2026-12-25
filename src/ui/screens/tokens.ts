/* Tokens: counter for Claude / ChatGPT / Gemini, the prompt cleaner, a cost calculator and quick saving tips. */
import { h, ic, clear, toast, copyText } from '../dom';
import { t, tl } from '../i18n';
import { stats, countExact, RANGE, type Family } from '../../engine/tokens';
import { clean, DEFAULT_CLEAN, type CleanOpts } from '../../engine/cleaner';
import { cost, money, PRICES_CHECKED } from '../../engine/pricing';
import { settings, saveSettings, currentDoc } from '../store';
import { render } from '../../engine/prompt';
import { bridge } from '../../engine/ai';
import { go } from '../app';

const CLEAN_LABEL: Record<keyof CleanOpts, [string, string]> = {
  spaces: ['Remove extra spaces', 'Faltu spaces hatayein'], blank: ['Collapse empty lines', 'Khaali lines kam karein'], quotes: ['Plain quotes and dashes', 'Saada quotes aur dashes'],
  markdown: ['Strip markdown marks', 'Markdown nishan hatayein'], filler: ['Remove filler phrases ("could you please…")', 'Faltu phrases hatayein ("could you please…")'], repeats: ['Remove repeated lines', 'Dohrai hui lines hatayein'],
};
const TIPS: [string, string][] = [
  ['Start a new chat for each new topic. Long chats re-read everything on every message.', 'Har naye topic ke liye nayi chat. Lambi chat har message par sab kuch dobara parhti hai.'],
  ['Edit your last message instead of sending "no, I meant…" follow-ups.', '"Nahi, mera matlab tha…" bhejne ke bajaye apna pichhla message edit karein.'],
  ['Put files you use often in a Claude Project instead of pasting them every time.', 'Jo files baar baar chahiye, unhein Claude Project mein rakhein, har baar paste na karein.'],
  ['Ask for a length: "under 150 words". Answer tokens cost the most.', 'Lambai batayein: "under 150 words". Jawab ke tokens sab se mehnge hote hain.'],
  ['Use a smaller model (Haiku / Sonnet) for simple jobs.', 'Asaan kaam ke liye chhota model (Haiku / Sonnet) use karein.'],
  ['In Claude Code use /clear between tasks and /compact in long sessions.', 'Claude Code mein tasks ke darmiyan /clear aur lambe session mein /compact chalayein.'],
];

export function tokensScreen(root: HTMLElement, arg?: string) {
  const ta = h('textarea', { class: 'big', placeholder: t('pasteHere'), spellcheck: 'false' }) as HTMLTextAreaElement;
  ta.value = arg === 'doc' ? render(currentDoc()) : sessionStorage.getItem('promita.tok') ?? '  Could you please kindly write a short summary of the report below?  Thank you so much in advance!!\n\n\n\nI want you to keep every number exact.\nI want you to keep every number exact.\n\n';
  const opts: CleanOpts = { ...DEFAULT_CLEAN };
  const counter = h('div', { class: 'card' }); const cleaner = h('div', { class: 'card' }); const calc = h('div', { class: 'card' });
  const exactBox = h('div', { class: 'mut sm' });
  ta.addEventListener('input', () => { sessionStorage.setItem('promita.tok', ta.value); draw(); });
  root.append(h('div', { class: 'page' },
    h('div', { class: 'hd' }, h('div', {}, h('h1', {}, t('tokens')), h('p', { class: 'mut' }, tl({ en: 'Count tokens, clean a prompt and see what it costs. Counts run on your PC.', ur: 'Tokens ginein, prompt saaf karein aur kharcha dekhein. Ginti aapke PC par hoti hai.' })))),
    h('div', { class: 'cols2' }, h('div', { class: 'stack' }, h('div', { class: 'card' }, h('h3', {}, t('counter')), ta, exactBox), counter), h('div', { class: 'stack' }, cleaner, calc)),
    h('div', { class: 'card' }, h('h3', {}, tl({ en: 'Quick ways to spend fewer tokens', ur: 'Kam tokens kharch karne ke tareeqe' }), h('button', { class: 'lnk', onclick: () => go('academy', 'tokens') }, t('academy') + ' →')),
      h('div', { class: 'tips' }, ...TIPS.map(([en, ur]) => h('div', { class: 'tip' }, ic('bolt', 15), h('span', {}, tl({ en, ur }))))))));

  function draw() {
    const s = stats(ta.value);
    const fam: [Family, string][] = [['claude', 'Claude'], ['openai', 'ChatGPT / OpenAI'], ['gemini', 'Gemini']];
    clear(counter).append(h('h3', {}, tl({ en: 'Tokens by AI', ur: 'Har AI ke tokens' })),
      h('div', { class: 'toks' }, ...fam.map(([f, n]) => h('div', { class: 'tk' + (settings.family === f ? ' on' : ''), onclick: () => { settings.family = f; saveSettings(); draw(); } }, h('small', {}, n), h('b', {}, s.tokens[f].toLocaleString()), h('small', { class: 'mut' }, RANGE[f] ? `≈ ±${RANGE[f] * 100}% ${t('estimate')}` : t('exact'))))),
      h('div', { class: 'row gap mut sm' }, `${s.words.toLocaleString()} ${t('words')}`, ' · ', `${s.chars.toLocaleString()} ${t('chars')}`, ' · ', `${s.lines} lines`),
      h('p', { class: 'mut xs' }, tl({ en: 'OpenAI counts use the real o200k tokenizer. Claude and Gemini tokenizers are not public offline, so those are estimates. With your API key you can get the exact Claude or Gemini count.', ur: 'OpenAI ki ginti asal o200k tokenizer se hai. Claude aur Gemini ke tokenizer offline nahi milte, is liye wo andaza hai. API key ho to Claude ya Gemini ki bilkul sahi ginti le sakte hain.' })),
      h('button', { class: 'btn', onclick: exact }, ic('target', 15), tl({ en: 'Exact count with my key', ur: 'Apni key se sahi ginti' })));

    const r = clean(ta.value, opts); const a = countExact(ta.value), b = countExact(r.text); const saved = Math.max(0, a - b);
    const out = h('pre', { class: 'prev sm' }, r.text);
    clear(cleaner).append(h('h3', {}, t('cleaner'), h('span', { class: saved ? 'good' : '' }, saved ? `−${saved} ${t('tokensSaved')} (${a ? Math.round((saved / a) * 100) : 0}%)` : '')),
      h('div', { class: 'checks' }, ...(Object.keys(CLEAN_LABEL) as (keyof CleanOpts)[]).map((k) => { const cb = h('input', { type: 'checkbox' }) as HTMLInputElement; cb.checked = opts[k]; cb.addEventListener('change', () => { opts[k] = cb.checked; draw(); }); const n = r.changes.find((c) => c.key === k)?.count; return h('label', {}, cb, h('span', {}, tl({ en: CLEAN_LABEL[k][0], ur: CLEAN_LABEL[k][1] })), n ? h('small', { class: 'chip' }, String(n)) : null); })),
      out, h('div', { class: 'row gap' }, h('button', { class: 'btn pri', onclick: async () => { await copyText(r.text); toast(t('copied')); } }, ic('copy', 15), 'Copy'), h('button', { class: 'btn', onclick: () => { ta.value = r.text; sessionStorage.setItem('promita.tok', ta.value); draw(); } }, tl({ en: 'Use cleaned text', ur: 'Saaf text use karein' }))));

    drawCalc(settings.family === 'openai' ? s.tokens.openai : settings.family === 'gemini' ? s.tokens.gemini : s.tokens.claude);
  }

  let runs = 1000, outTok = 500, cache = 0, batch = false;
  function drawCalc(inTok: number) {
    const num = (v: number, set: (n: number) => void, min = 0, max = 1e9, step = 1) => { const i = h('input', { type: 'number', value: v, min, max, step }) as HTMLInputElement; i.addEventListener('change', () => { set(Math.max(min, Math.min(max, +i.value || 0))); draw(); }); return i; };
    const cb = h('input', { type: 'checkbox' }) as HTMLInputElement; cb.checked = batch; cb.addEventListener('change', () => { batch = cb.checked; draw(); });
    const rows = settings.prices.map((p) => { const c = cost(p, { inTok, outTok, runs, cachedShare: cache / 100, batch }); return h('tr', {}, h('td', {}, p.name), h('td', {}, `$${p.input} / $${p.output}`), h('td', { class: 'r' }, money(c / Math.max(1, runs))), h('td', { class: 'r' }, h('b', {}, money(c)))); });
    clear(calc).append(h('h3', {}, t('cost'), h('span', {}, `${t('prices')} ${t('checked')} ${PRICES_CHECKED}`)),
      h('div', { class: 'form4' }, h('label', {}, h('span', {}, tl({ en: 'Prompt tokens', ur: 'Prompt tokens' })), h('b', {}, inTok.toLocaleString())), h('label', {}, h('span', {}, t('outTokens')), num(outTok, (n) => (outTok = n), 0, 200000, 50)), h('label', {}, h('span', {}, t('runs')), num(runs, (n) => (runs = n), 1, 1e8, 100)), h('label', {}, h('span', {}, t('cacheShare') + ' %'), num(cache, (n) => (cache = n), 0, 100, 5))),
      h('label', { class: 'inl' }, cb, t('batch')),
      h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, h('th', {}, t('model')), h('th', {}, '$ / 1M in / out'), h('th', { class: 'r' }, t('perRun')), h('th', { class: 'r' }, `${runs.toLocaleString()} ${t('runs').toLowerCase()}`))), h('tbody', {}, ...rows)),
      h('p', { class: 'mut xs' }, tl({ en: 'Claude API prices from the official pricing page. Prices change: edit them in Settings. Chat plans (Free / Pro) are not charged per token.', ur: 'Claude API ki qeematein official pricing page se. Qeematein badalti hain: Settings mein badal sakte hain. Chat plans (Free / Pro) per token charge nahi hote.' })));
  }

  async function exact() {
    const prov = settings.provider === 'openai' ? 'anthropic' : settings.provider; const model = settings.models[prov];
    if (!model) { toast(t('noKey'), 'info'); return; }
    exactBox.textContent = t('running');
    const r = await bridge().aiCount({ provider: prov, model, text: ta.value });
    exactBox.textContent = r.error ? r.error : `${model}: ${r.tokens?.toLocaleString()} tokens (${t('exact')})`;
  }
  draw();
}
