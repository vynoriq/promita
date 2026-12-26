/* Settings: language, theme, the user's own AI keys and models, prices, updates, about and credits. */
import { h, ic, clear, toast, modal } from '../dom';
import { t, tl } from '../i18n';
import { settings, saveSettings } from '../store';
import { bridge, PROVIDERS, PROVIDER_NAME, KEY_PAGE, isDesktop, type Provider } from '../../engine/ai';
import { DEFAULT_PRICES, PRICES_CHECKED, type Price } from '../../engine/pricing';
import { applyTheme, mount } from '../app';
import { openSite } from './studio';

export function settingsScreen(root: HTMLElement) {
  const keysCard = h('div', { class: 'card' }); const priceCard = h('div', { class: 'card' }); const upd = h('div', { class: 'card' });
  const seg = (items: [string, string][], val: string, on: (v: string) => void) => h('div', { class: 'seg' }, ...items.map(([v, l]) => h('button', { class: v === val ? 'on' : '', onclick: () => on(v) }, l)));
  root.append(h('div', { class: 'page' }, h('div', { class: 'hd' }, h('h1', {}, t('settings'))),
    h('div', { class: 'cols2' },
      h('div', { class: 'stack' },
        h('div', { class: 'card' }, h('h3', {}, ic('lang', 16), t('language')), seg([['en', 'English'], ['ur', 'Roman Urdu']], settings.lang, (v) => { settings.lang = v as 'en' | 'ur'; saveSettings(); mount(document.getElementById('root')!); }),
          h('h3', {}, ic('sun', 16), t('theme')), seg([['dark', t('dark')], ['light', t('light')], ['system', t('system')]], settings.theme, (v) => { settings.theme = v as 'dark'; saveSettings(); applyTheme(); root.replaceChildren(); settingsScreen(root); }),
          h('h3', {}, tl({ en: 'Accent colour', ur: 'Accent rang' })), seg([['blue', tl({ en: 'Vynoriq blue', ur: 'Vynoriq neela' })], ['steel', tl({ en: 'Steel blue', ur: 'Steel neela' })], ['graphite', tl({ en: 'Graphite', ur: 'Graphite' })]], settings.accent || 'steel', (v) => { settings.accent = v as 'blue'; saveSettings(); applyTheme(); root.replaceChildren(); settingsScreen(root); }),
          h('h3', {}, tl({ en: 'Longest answer for test runs', ur: 'Test run ka sab se lamba jawab' })), (() => { const i = h('input', { type: 'number', min: 100, max: 16000, step: 100, value: settings.maxTokens }) as HTMLInputElement; i.addEventListener('change', () => { settings.maxTokens = Math.max(100, Math.min(16000, +i.value || 1500)); saveSettings(); }); return h('label', { class: 'inl' }, i, ' tokens'); })()),
        keysCard),
      h('div', { class: 'stack' }, priceCard, upd, about()))));
  drawKeys(); drawPrices(); drawUpdate();

  async function drawKeys() {
    const st = await bridge().aiStatus();
    clear(keysCard).append(h('h3', {}, ic('key', 16), t('apiKeys')), h('p', { class: 'mut sm' }, isDesktop() ? t('privacy') : tl({ en: 'Web version: the key is kept only in this browser. Use a key with a low spending limit.', ur: 'Web version: key sirf isi browser mein rehti hai. Kam limit wali key use karein.' })));
    const provSeg = seg(PROVIDERS.map((p) => [p, PROVIDER_NAME[p].split(' ')[0]!] as [string, string]), settings.provider, (v) => { settings.provider = v as Provider; saveSettings(); drawKeys(); });
    keysCard.append(h('div', { class: 'row gap' }, h('span', { class: 'lbl' }, tl({ en: 'Use for AI', ur: 'AI ke liye' })), provSeg));
    for (const p of PROVIDERS) {
      const inp = h('input', { type: 'password', placeholder: st.keys[p] ? '•••••••• ' + t('keySaved') : tl({ en: 'Paste your API key', ur: 'Apni API key paste karein' }), autocomplete: 'off' }) as HTMLInputElement;
      const modelSel = h('select', {}, h('option', { value: settings.models[p] }, settings.models[p] || '—')) as HTMLSelectElement;
      modelSel.addEventListener('change', () => { settings.models[p] = modelSel.value; saveSettings(); });
      const msg = h('small', { class: 'mut' });
      const load = async () => { msg.textContent = t('running'); const r = await bridge().aiModels(p); if (r.error) { msg.textContent = r.error; return; } clear(modelSel); for (const m of r.models ?? []) modelSel.append(h('option', { value: m.id }, m.label)); if (settings.models[p] && r.models?.some((m) => m.id === settings.models[p])) modelSel.value = settings.models[p]; else if (r.models?.[0]) { modelSel.value = r.models[0].id; settings.models[p] = modelSel.value; saveSettings(); } msg.textContent = `${r.models?.length ?? 0} models`; };
      keysCard.append(h('div', { class: 'keyrow' + (settings.provider === p ? ' on' : '') },
        h('div', { class: 'row gap' }, h('b', {}, PROVIDER_NAME[p]), st.keys[p] ? h('span', { class: 'chip ok' }, '✓ ' + t('keySaved')) : null, h('div', { class: 'sp' }), h('button', { class: 'lnk', onclick: () => openSite(KEY_PAGE[p]) }, t('getKey'), ' ↗')),
        h('div', { class: 'row gap' }, inp, h('button', { class: 'btn', onclick: async () => { const r = await bridge().aiSetKey(p, inp.value); if (!r.ok) { toast(r.error || 'Error', 'bad'); return; } toast(inp.value ? t('keySaved') : '—'); inp.value = ''; drawKeys(); } }, t('save')),
          st.keys[p] ? h('button', { class: 'ib danger', title: t('delete'), onclick: async () => { await bridge().aiSetKey(p, ''); drawKeys(); } }, ic('trash', 15)) : null),
        h('div', { class: 'row gap' }, h('span', { class: 'lbl' }, t('model')), modelSel, h('button', { class: 'btn', onclick: load, disabled: !st.keys[p] }, t('chooseModel')), msg)));
    }
  }

  function drawPrices() {
    clear(priceCard).append(h('h3', {}, ic('money', 16), t('prices'), h('span', {}, `${t('checked')} ${PRICES_CHECKED}`)),
      h('p', { class: 'mut sm' }, tl({ en: 'US$ per 1 million tokens. Claude prices come from the official pricing page. Add any other model with its own prices.', ur: 'US$ fi 10 lakh tokens. Claude ki qeematein official pricing page se. Koi bhi aur model apni qeemat ke saath add karein.' })));
    const tb = h('tbody');
    settings.prices.forEach((p, i) => {
      const f = (k: 'input' | 'output', v: number) => { const x = h('input', { type: 'number', step: '0.01', min: 0, value: v }) as HTMLInputElement; x.addEventListener('change', () => { settings.prices[i]![k] = Math.max(0, +x.value || 0); saveSettings(); }); return x; };
      const radio = h('input', { type: 'radio', name: 'pm' }) as HTMLInputElement; radio.checked = settings.priceModel === p.id; radio.addEventListener('change', () => { settings.priceModel = p.id; saveSettings(); });
      tb.append(h('tr', {}, h('td', {}, radio), h('td', {}, p.name, p.note ? h('small', { class: 'mut', title: p.note }, ' ⓘ') : null), h('td', {}, f('input', p.input)), h('td', {}, f('output', p.output)),
        h('td', {}, p.family === 'custom' ? h('button', { class: 'ib danger', onclick: () => { settings.prices.splice(i, 1); saveSettings(); drawPrices(); } }, ic('trash', 14)) : null)));
    });
    priceCard.append(h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, h('th', {}, ''), h('th', {}, t('model')), h('th', {}, 'In'), h('th', {}, 'Out'), h('th', {}, ''))), tb),
      h('div', { class: 'row gap' }, h('button', { class: 'btn', onclick: () => { const nm = h('input', { value: tl({ en: 'My model', ur: 'Mera model' }) }) as HTMLInputElement; modal(tl({ en: 'Model name', ur: 'Model ka naam' }), nm, [{ label: t('cancel') }, { label: t('save'), primary: true, onClick: () => { if (!nm.value.trim()) return false; const n: Price = { id: 'custom-' + Date.now().toString(36), name: nm.value.trim(), family: 'custom', input: 1, output: 4 }; settings.prices.push(n); saveSettings(); drawPrices(); } }]); } }, ic('plus', 14), tl({ en: 'Add model', ur: 'Model add karein' })),
        h('button', { class: 'btn', onclick: () => { settings.prices = structuredClone(DEFAULT_PRICES); saveSettings(); drawPrices(); } }, tl({ en: 'Reset', ur: 'Reset' }))),
      h('small', { class: 'mut' }, tl({ en: 'The ticked model is used for costs in Studio.', ur: 'Tick wala model Studio mein kharcha dikhane ke liye use hota hai.' })));
  }

  async function drawUpdate() {
    clear(upd).append(h('h3', {}, ic('download', 16), t('updates')));
    if (!window.vyUpdate) { upd.append(h('p', { class: 'mut sm' }, tl({ en: 'The web version is always the latest.', ur: 'Web version hamesha naya hota hai.' }))); return; }
    const s = await window.vyUpdate.status().catch(() => null); const msg = h('small', { class: 'mut' }, s?.error ? String(s.error) : s?.available ? `${s.available.version}` : '');
    upd.append(h('div', { class: 'row gap' }, h('button', { class: 'btn', onclick: async () => { msg.textContent = t('running'); const r = await window.vyUpdate.check(); msg.textContent = r?.error ? String(r.error) : r?.available ? `${tl({ en: 'New version', ur: 'Naya version' })} ${r.available.version}` : tl({ en: 'You have the latest version.', ur: 'Aapke paas naya version hai.' }); } }, t('checkUpdates')), msg),
      h('p', { class: 'mut xs' }, tl({ en: 'The update check only asks vynoriq.com for the latest version number. It sends no prompts or data.', ur: 'Update check sirf vynoriq.com se naya version number poochta hai. Koi prompt ya data nahi bhejta.' })));
  }
}

function about() {
  return h('div', { class: 'card', id: 'about' }, h('h3', {}, ic('info', 16), t('about')),
    h('div', { class: 'row gap' }, h('img', { src: './icon.png', class: 'abic', alt: '' }), h('div', {}, h('b', {}, 'Vynoriq Promita 0.1.0'), h('p', { class: 'mut sm' }, t('free') + ' · MIT'))),
    h('p', { class: 'sm' }, tl({ en: 'Built on open work by others. Thank you to:', ur: 'Dusron ke open kaam par bana hai. Shukriya:' })),
    h('ul', { class: 'sm credits' },
      h('li', {}, h('a', { href: 'https://github.com/niieani/gpt-tokenizer' }, 'gpt-tokenizer'), ' (MIT): token counting'),
      h('li', {}, 'Inter, JetBrains Mono (SIL OFL) fonts via Fontsource'),
      h('li', {}, tl({ en: 'Ideas from ChainForge, promptfoo, pezzo and prompty (MIT / Apache-2.0). No code copied.', ur: 'ChainForge, promptfoo, pezzo aur prompty se ideas (MIT / Apache-2.0). Code copy nahi kiya.' })),
      h('li', {}, tl({ en: 'Prompt advice follows the public prompt guides of Anthropic, OpenAI and Google.', ur: 'Prompt ki tips Anthropic, OpenAI aur Google ki public guides ke mutabiq hain.' }))),
    h('div', { class: 'row gap' }, h('button', { class: 'btn', onclick: () => openSite('https://github.com/vynoriq/promita') }, ic('code', 15), 'GitHub'), h('button', { class: 'btn', onclick: () => openSite('https://vynoriq.com/') }, 'vynoriq.com')));
}
