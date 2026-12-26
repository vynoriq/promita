/* Studio: build a prompt in five blocks, see it written for Claude / ChatGPT / Gemini, score it, count tokens,
 * improve it with the user's own AI key, test it, compare two versions. */
import { h, ic, clear, toast, copyText, modal, esc } from '../dom';
import { t, tl, type Key } from '../i18n';
import { settings, saveSettings, currentDoc, saveDoc, setCurrent, allDocs, snapshot, getDoc, exportDocs } from '../store';
import { BLOCKS, type BlockKey, render, docVars, emptyDoc, type PromptDoc, type Style, parse, fill } from '../../engine/prompt';
import { check, quickFix, type Report } from '../../engine/checker';
import { stats } from '../../engine/tokens';
import { cost, money } from '../../engine/pricing';
import { bridge, IMPROVE_SYSTEM, parseImproved, PROVIDER_NAME } from '../../engine/ai';
import { go } from '../app';

const COL: Record<BlockKey, string> = { role: 'var(--chip)', task: 'var(--chip)', context: 'var(--chip)', examples: 'var(--chip)', format: 'var(--chip)' };
const OPEN: Record<string, string> = { claude: 'https://claude.ai/new', chatgpt: 'https://chatgpt.com/', gemini: 'https://gemini.google.com/app' };

export function ring(score: number, size = 84) {
  const col = score >= 85 ? 'var(--grn)' : score >= 70 ? 'var(--acc2)' : score >= 50 ? 'var(--amb2)' : 'var(--red)';
  return h('div', { class: 'ring', style: `--p:${score};--c:${col};width:${size}px;height:${size}px` }, h('b', {}, String(score)));
}

export function findingsList(rep: Report, onBlock?: (k: BlockKey) => void) {
  return h('div', { class: 'finds' }, ...rep.findings.filter((f) => f.points > 0 || f.level !== 'ok').map((f) =>
    h('div', { class: 'fd ' + f.level },
      h('i', {}, f.level === 'ok' ? '✓' : '!'),
      h('div', {}, h('div', {}, tl(f.label)), f.fix ? h('small', {}, tl(f.fix)) : null,
        f.fix && f.block && onBlock ? h('button', { class: 'lnk', onclick: () => onBlock(f.block!) }, '→ ' + t(f.block as Key)) : null))));
}

export function studioScreen(root: HTMLElement, arg?: string) {
  let doc: PromptDoc = (arg && getDoc(arg)) || currentDoc(); setCurrent(doc.id);
  const areas: Partial<Record<BlockKey, HTMLTextAreaElement>> = {};

  /* ---------- left: my prompts ---------- */
  const side = h('aside', { class: 'side' });
  function drawSide() {
    clear(side);
    side.append(h('button', { class: 'btn pri wide', 'data-act': 'new', onclick: () => { snapshot(doc); saveDoc(doc); const n = emptyDoc(); n.style = settings.style; saveDoc(n); go('studio', n.id); } }, ic('plus', 16), t('newPrompt')),
      h('h6', {}, t('myPrompts')));
    const list = allDocs().slice(0, 40);
    for (const d of list) side.append(h('button', { class: 'tpl' + (d.id === doc.id ? ' on' : ''), onclick: () => { snapshot(doc); saveDoc(doc); go('studio', d.id); } },
      h('span', { class: 'dot', style: `background:${d.fromTemplate ? 'var(--vi)' : 'var(--acc)'}` }), h('span', { class: 'el' }, d.title || 'Untitled'), h('small', {}, ago(d.updated))));
    side.append(h('h6', {}, t('templates')), h('button', { class: 'tpl', onclick: () => go('templates') }, ic('grid', 15), h('span', {}, '200+ ' + t('templates').toLowerCase())),
      h('button', { class: 'tpl', onclick: () => go('academy', 'prompt') }, ic('cap', 15), h('span', {}, tl({ en: 'Learn prompt engineering', ur: 'Prompt engineering seekhein' }))));
  }

  /* ---------- centre: blocks ---------- */
  const titleIn = h('input', { class: 'ttl', value: doc.title, 'aria-label': t('title'), oninput: () => { doc.title = titleIn.value; saveDoc(doc, false); } }) as HTMLInputElement;
  titleIn.addEventListener('change', drawSide);
  const styleSel = h('div', { class: 'seg sm' });
  const drawStyle = () => { clear(styleSel); for (const [v, l] of [['claude', 'Claude'], ['chatgpt', 'ChatGPT'], ['gemini', 'Gemini'], ['plain', t('plain')]] as [Style, string][]) styleSel.append(h('button', { class: doc.style === v ? 'on' : '', onclick: () => { doc.style = v; settings.style = v; saveSettings(); saveDoc(doc); drawStyle(); update(); } }, l)); };

  const blocksEl = h('div', { class: 'blocks' });
  const marks: Partial<Record<BlockKey, HTMLElement>> = {};
  BLOCKS.forEach((k, i) => {
    const ta = h('textarea', { class: 'bta', rows: k === 'context' ? 3 : 2, placeholder: t((k + 'Ph') as Key), spellcheck: 'true' }) as HTMLTextAreaElement;
    ta.value = doc.blocks[k]; areas[k] = ta;
    ta.addEventListener('input', () => { doc.blocks[k] = ta.value; grow(ta); saveDoc(doc, false); update(); });
    ta.addEventListener('blur', () => { snapshot(doc); saveDoc(doc); });
    marks[k] = h('span', { class: 'mk' });
    blocksEl.append(h('div', { class: 'blk', id: 'blk-' + k },
      h('div', { class: 't' }, h('span', { class: 'n', style: `background:${COL[k]}` }, String(i + 1)), h('b', {}, t(k as Key)), h('em', {}, t((k + 'Q') as Key)), marks[k]!), ta));
  });

  const varsEl = h('div', { class: 'vars' });
  const preview = h('pre', { class: 'prev' });
  const head = h('div', { class: 'hd' }, titleIn, h('div', { class: 'sp' }), h('span', { class: 'lbl' }, t('style')), styleSel);
  const tools = h('div', { class: 'row gap' },
    h('button', { class: 'btn', 'data-act': 'split', onclick: pasteSplit, title: tl({ en: 'Paste a whole prompt and split it into the five blocks', ur: 'Pura prompt paste karein, ye paanch blocks mein bant jayega' }) }, ic('upload', 15), tl({ en: 'Paste & split', ur: 'Paste & split' })),
    h('button', { class: 'btn', 'data-act': 'compare', onclick: compare }, ic('split', 15), t('compare')),
    h('button', { class: 'btn', 'data-act': 'history', onclick: showHistory }, ic('history', 15), t('history')),
    h('button', { class: 'btn', 'data-act': 'export', onclick: async () => { const r = await saveFile(doc.title, exportDocs([doc]), '.vprompt'); if (r) toast(t('saved')); } }, ic('download', 15), t('export')),
    h('div', { class: 'sp' }),
    h('button', { class: 'btn pri', 'data-act': 'copy', onclick: async () => { if (await copyText(render(doc))) toast(t('copied')); } }, ic('copy', 15), t('copy')));
  const centre = h('section', { class: 'centre' }, head, blocksEl, varsEl, h('div', { class: 'prevh' }, h('b', {}, t('finalPrompt')), h('span', { id: 'pv-tok', class: 'mut' })), preview, tools);

  /* ---------- right: score, tokens, AI ---------- */
  const scoreCard = h('div', { class: 'card' });
  const tokCard = h('div', { class: 'card' });
  const aiCard = h('div', { class: 'card' });
  const right = h('aside', { class: 'right' }, scoreCard, tokCard, aiCard);

  root.append(h('div', { class: 'studio' }, side, centre, right));
  drawSide(); drawStyle(); for (const k of BLOCKS) grow(areas[k]!);
  drawAI(); update();

  function update() {
    const rep = check(filled());
    for (const k of BLOCKS) {
      const fs = rep.findings.filter((f) => f.block === k); const bad = fs.find((f) => f.level === 'bad'); const warn = fs.find((f) => f.level === 'warn');
      const m = marks[k]!; m.className = 'mk ' + (bad ? 'bad' : warn ? 'warn' : doc.blocks[k].trim() ? 'ok' : '');
      m.textContent = bad ? '! ' + tl(bad.label) : warn ? '! ' + tl(warn.label) : doc.blocks[k].trim() ? '✓' : '';
    }
    // variables
    const vs = docVars(doc); clear(varsEl);
    if (vs.length) {
      varsEl.append(h('b', {}, `${t('variables')} {${vs.length}}`));
      for (const v of vs) {
        const inp = h('input', { value: doc.vars[v] ?? '', placeholder: v.replace(/_/g, ' '), oninput: () => { doc.vars[v] = inp.value; saveDoc(doc, false); preview.innerHTML = colour(render(doc)); tokens(); }, onchange: () => update() }) as HTMLInputElement;
        varsEl.append(h('label', {}, h('span', {}, `{{${v}}}`), inp));
      }
    }
    preview.innerHTML = colour(render(doc)) || `<span class="mut">${esc(tl({ en: 'Your finished prompt appears here as you type.', ur: 'Aapka mukammal prompt yahan likhte waqt nazar aayega.' }))}</span>`;
    // score
    clear(scoreCard).append(h('h3', {}, t('score'), h('span', {}, tl(rep.grade))),
      h('div', { class: 'score' }, ring(rep.score), findingsList({ ...rep, findings: rep.findings.filter((f) => f.level !== 'ok').slice(0, 4).concat(rep.findings.filter((f) => f.level === 'ok').slice(0, Math.max(0, 4 - rep.findings.filter((f) => f.level !== 'ok').length))) }, focus)),
      h('div', { class: 'row gap' }, h('button', { class: 'btn pri grow', 'data-act': 'improve', onclick: improve }, ic('wand', 15), t('improveAI')), h('button', { class: 'btn', 'data-act': 'fill', onclick: () => { doc.blocks = quickFix(doc.blocks); fillAreas(); saveDoc(doc); update(); }, title: tl({ en: 'Add the missing blocks as fill-in lines (offline)', ur: 'Ghayab blocks ko bharne wali lines ke saath daalein (offline)' }) }, t('fixOffline'))));
    document.getElementById('st-right')!.textContent = `Score ${rep.score}/100`;
    tokens();
  }

  function tokens() {
    const text = render(doc); const s = stats(text);
    const p = settings.prices.find((x) => x.id === settings.priceModel) ?? settings.prices[0]!;
    const fam = p.family === 'openai' ? 'openai' : p.family === 'gemini' ? 'gemini' : 'claude';
    const inTok = s.tokens[fam];
    const out = settings.maxTokens;
    document.getElementById('pv-tok')!.textContent = `${inTok.toLocaleString()} tokens · ${s.words} ${t('words')}`;
    clear(tokCard).append(h('h3', {}, t('tokens'), h('span', {}, p.name)),
      kv(tl({ en: 'This prompt', ur: 'Ye prompt' }), `${inTok.toLocaleString()} tokens`, fam === 'openai' ? t('exact') : '≈ ' + t('estimate')),
      h('div', { class: 'bar' }, h('b', { style: `width:${Math.min(100, (inTok / 2000) * 100)}%;background:${inTok > 2000 ? 'var(--acc)' : 'var(--grn)'}` })),
      kv(tl({ en: 'One run (prompt + answer up to ' + out + ' tokens)', ur: 'Aik run (prompt + ' + out + ' tokens tak jawab)' }), money(cost(p, { inTok, outTok: out, runs: 1 }))),
      kv(tl({ en: '1,000 runs', ur: '1,000 runs' }), money(cost(p, { inTok, outTok: out, runs: 1000 }))),
      h('div', { class: 'row gap' }, h('button', { class: 'btn grow', onclick: () => go('tokens', 'doc') }, ic('broom', 15), tl({ en: 'Clean & save tokens', ur: 'Saaf karein, tokens bachayein' }))));
  }

  function drawAI() {
    const prov = settings.provider;
    clear(aiCard).append(h('h3', {}, t('testRun'), h('span', {}, PROVIDER_NAME[prov])),
      h('p', { class: 'mut sm' }, tl({ en: 'Run this prompt with your own key and see the real answer and token use.', ur: 'Apni key se ye prompt chalayein, asal jawab aur tokens dekhein.' })),
      h('div', { class: 'row gap wrap' },
        h('button', { class: 'btn pri', 'data-act': 'test', onclick: testRun }, ic('play', 15), t('testRun')),
        ...(['claude', 'chatgpt', 'gemini'] as const).map((k) => h('button', { class: 'btn', title: tl({ en: 'Copies the prompt and opens the site. Paste it there.', ur: 'Prompt copy ho kar site khul jayegi. Wahan paste karein.' }), onclick: async () => { await copyText(render(doc)); toast(t('copied')); openSite(OPEN[k]!); } }, ic('ext', 14), k === 'claude' ? 'Claude' : k === 'chatgpt' ? 'ChatGPT' : 'Gemini'))),
      h('p', { class: 'mut xs' }, t('privacy')));
  }

  function filled() { const b = { ...doc.blocks }; for (const k of BLOCKS) b[k] = fill(b[k], doc.vars); return b; }
  function focus(k: BlockKey) { const ta = areas[k]!; ta.focus(); document.getElementById('blk-' + k)?.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  function fillAreas() { for (const k of BLOCKS) { areas[k]!.value = doc.blocks[k]; grow(areas[k]!); } }

  async function improve() {
    const text = render(doc, 'plain'); if (!text.trim()) { toast(tl({ en: 'Write a task first.', ur: 'Pehle task likhein.' }), 'bad'); return; }
    const model = settings.models[settings.provider];
    if (!model) { toast(t('noKey'), 'info'); go('settings'); return; }
    const busy = modal(t('improveAI'), h('div', { class: 'busy' }, h('div', { class: 'spin' }), t('running')));
    const r = await bridge().aiCall({ provider: settings.provider, model, system: IMPROVE_SYSTEM, prompt: 'Improve this prompt:\n\n' + text, maxTokens: 2000 });
    busy();
    if (r.error) { if (r.needKey) { toast(t('noKey'), 'info'); go('settings'); } else toast(r.error, 'bad'); return; }
    const imp = parseImproved(r.text || ''); if (!imp) { toast(tl({ en: 'The AI answer was not in the expected shape. Try again.', ur: 'AI ka jawab sahi shakal mein nahi tha. Dobara try karein.' }), 'bad'); return; }
    const before = check(doc.blocks).score, after = check(imp.blocks).score;
    const body = h('div', { class: 'cmp' },
      h('div', { class: 'row gap' }, ring(before, 56), h('span', { class: 'arrow' }, '→'), ring(after, 56), h('span', { class: 'mut' }, `${r.inTok ?? '?'} + ${r.outTok ?? '?'} tokens`)),
      imp.why.length ? h('ul', {}, ...imp.why.map((w) => h('li', {}, w))) : null,
      h('pre', { class: 'prev sm', html: colour(render({ ...doc, blocks: imp.blocks })) }));
    modal(t('improveAI'), body, [{ label: t('cancel') }, { label: t('apply'), primary: true, onClick: () => { snapshot(doc); doc.blocks = imp.blocks; saveDoc(doc); fillAreas(); update(); toast(t('saved')); } }]);
  }

  async function testRun() {
    const text = render(doc); if (!text.trim()) return;
    const model = settings.models[settings.provider]; if (!model) { toast(t('noKey'), 'info'); go('settings'); return; }
    const out = h('div', { class: 'answer' }, h('div', { class: 'busy' }, h('div', { class: 'spin' }), t('running')));
    modal(`${t('answer')} · ${model}`, out, [{ label: 'OK', primary: true }]);
    const r = await bridge().aiCall({ provider: settings.provider, model, prompt: text, maxTokens: settings.maxTokens });
    clear(out);
    if (r.error) { out.append(h('div', { class: 'callout warn' }, r.error)); return; }
    const p = settings.prices.find((x) => x.id === model);
    out.append(h('div', { class: 'row gap mut sm' }, `${r.inTok ?? '?'} in + ${r.outTok ?? '?'} out tokens`, p && r.inTok != null ? ' · ' + money(cost(p, { inTok: r.inTok, outTok: r.outTok ?? 0, runs: 1 })) : '', r.stop === 'max_tokens' || r.stop === 'length' || r.stop === 'MAX_TOKENS' ? ' · ' + tl({ en: 'cut off at the token limit', ur: 'token limit par ruk gaya' }) : ''),
      h('pre', { class: 'ans' }, r.text || ''), h('button', { class: 'btn', onclick: async () => { await copyText(r.text || ''); toast(t('copied')); } }, ic('copy', 14), 'Copy'));
  }

  function pasteSplit() {
    const ta = h('textarea', { rows: 10, class: 'bta', placeholder: t('pasteHere') }) as HTMLTextAreaElement;
    modal(tl({ en: 'Paste a whole prompt', ur: 'Pura prompt paste karein' }), ta, [{ label: t('cancel') }, { label: tl({ en: 'Split into blocks', ur: 'Blocks mein baantein' }), primary: true, onClick: () => { if (!ta.value.trim()) return false; snapshot(doc); doc.blocks = parse(ta.value); saveDoc(doc); fillAreas(); update(); } }]);
  }

  function compare() {
    const other = allDocs().filter((d) => d.id !== doc.id);
    const sel = h('select', {}, h('option', { value: '' }, tl({ en: '— an earlier version of this prompt —', ur: '— isi prompt ka pichhla version —' })), ...other.map((d) => h('option', { value: d.id }, d.title))) as HTMLSelectElement;
    const grid = h('div', { class: 'ab' });
    const draw = () => {
      const b: PromptDoc = sel.value ? getDoc(sel.value)! : { ...doc, blocks: doc.versions?.[doc.versions.length - 2]?.blocks ?? doc.blocks };
      clear(grid);
      for (const [name, d] of [['A', doc], ['B', b]] as const) {
        const rep = check(d.blocks); const tk = stats(render(d)).tokens.claude;
        grid.append(h('div', { class: 'abc' }, h('div', { class: 'row gap' }, h('b', { class: 'abn' }, name), ring(rep.score, 52), h('span', { class: 'mut' }, `${tk} tokens`)), h('pre', { class: 'prev sm', html: colour(render(d)) })));
      }
    };
    sel.addEventListener('change', draw); draw();
    modal(t('compare'), h('div', {}, sel, grid), [{ label: 'OK', primary: true }]);
  }

  function showHistory() {
    const v = (doc.versions ?? []).slice().reverse();
    const body = h('div', { class: 'hist' }, ...(v.length ? v.map((x) => h('button', { class: 'tpl', onclick: () => { snapshot(doc); doc.blocks = { ...x.blocks }; saveDoc(doc); fillAreas(); update(); toast(t('saved')); } }, ic('history', 14), h('span', { class: 'el' }, new Date(x.at).toLocaleString()), h('small', {}, (x.blocks.task || '').slice(0, 40)))) : [h('p', { class: 'mut' }, t('empty'))]));
    modal(t('history'), body);
  }
}

/* ---------- helpers shared by screens ---------- */
export function colour(s: string): string {
  return esc(s).replace(/&lt;(\/?)([a-z_]+)&gt;/g, '<span class="k">&lt;$1$2&gt;</span>').replace(/^(## .*)$/gm, '<span class="k">$1</span>').replace(/\{\{\s*\w+\s*\}\}/g, (m) => `<span class="var">${m}</span>`);
}
export function kv(a: string, b: string, note?: string) { return h('div', { class: 'kv' }, h('span', {}, a), h('b', {}, b, note ? h('small', {}, ' ' + note) : null)); }
export function grow(ta: HTMLTextAreaElement) { ta.style.height = 'auto'; ta.style.height = Math.min(420, ta.scrollHeight + 2) + 'px'; }
export function ago(ts: number) { const m = (Date.now() - ts) / 60000; return m < 1 ? 'now' : m < 60 ? Math.round(m) + 'm' : m < 1440 ? Math.round(m / 60) + 'h' : Math.round(m / 1440) + 'd'; }
export function openSite(url: string) { if (window.promita) window.promita.openSite(url); else window.open(url, '_blank', 'noopener'); }
export async function saveFile(name: string, text: string, ext: '.vprompt' | '.md' | '.txt' | '.json'): Promise<boolean> {
  if (window.promita) return !!(await window.promita.saveText(name, text, ext));
  const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/plain' })), download: (name || 'prompt') + ext }); document.body.append(a); a.click(); a.remove(); return true;
}
