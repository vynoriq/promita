/* Checker: paste any prompt, get a score with fixes. Works offline. */
import { h, ic, clear } from '../dom';
import { t, tl } from '../i18n';
import { parse, emptyDoc } from '../../engine/prompt';
import { check } from '../../engine/checker';
import { stats } from '../../engine/tokens';
import { saveDoc } from '../store';
import { ring, findingsList } from './studio';
import { go } from '../app';

const SAMPLE = 'write a good post about my bakery';

export function checkerScreen(root: HTMLElement) {
  const ta = h('textarea', { class: 'big', placeholder: t('pasteHere'), spellcheck: 'true' }) as HTMLTextAreaElement;
  ta.value = sessionStorage.getItem('promita.check') ?? SAMPLE;
  const out = h('div', { class: 'card' });
  ta.addEventListener('input', () => { sessionStorage.setItem('promita.check', ta.value); draw(); });
  root.append(h('div', { class: 'page' },
    h('div', { class: 'hd' }, h('div', {}, h('h1', {}, t('checkerT')), h('p', { class: 'mut' }, t('checkerB')))),
    h('div', { class: 'cols2' }, h('div', { class: 'card' }, ta, h('div', { class: 'row gap' }, h('span', { id: 'ck-st', class: 'mut' }), h('div', { class: 'sp' }),
      h('button', { class: 'btn pri', onclick: () => { const d = emptyDoc(tl({ en: 'Checked prompt', ur: 'Check kiya prompt' })); d.blocks = parse(ta.value); saveDoc(d); go('studio', d.id); } }, ic('chat', 15), t('openStudio')))), out)));
  function draw() {
    const blocks = parse(ta.value); const rep = check(blocks); const s = stats(ta.value);
    document.getElementById('ck-st')!.textContent = `${s.tokens.claude} tokens (Claude ≈) · ${s.words} ${t('words')}`;
    const found = (['role', 'task', 'context', 'examples', 'format'] as const).map((k) => h('span', { class: 'chip' + (blocks[k].trim() ? ' ok' : '') }, (blocks[k].trim() ? '✓ ' : '○ ') + t(k)));
    clear(out).append(h('h3', {}, t('score'), h('span', {}, tl(rep.grade))), h('div', { class: 'score' }, ring(rep.score, 110), h('div', { class: 'chips' }, ...found)), h('h3', {}, t('fixes')), findingsList(rep));
  }
  draw();
}
