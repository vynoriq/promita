/* Templates: 200 ready prompts in the five-block shape. Open one in Studio with one click. */
import { h, ic, clear, toast, copyText, modal } from '../dom';
import { t, tl } from '../i18n';
import { TEMPLATES, CATS } from '../../content';
import type { Template } from '../../content/types';
import { emptyDoc, render, varsIn } from '../../engine/prompt';
import { settings, saveDoc } from '../store';
import { colour } from './studio';
import { go } from '../app';

export function templateToDoc(tp: Template) {
  const d = emptyDoc(tl(tp.title)); d.style = settings.style; d.fromTemplate = tp.id; d.folder = 'Templates';
  d.blocks = { role: tp.role ?? '', task: tp.task, context: tp.context ?? '', examples: tp.examples ?? '', format: tp.format ?? '' }; d.tags = [...tp.tags];
  saveDoc(d); return d;
}

export function templatesScreen(root: HTMLElement, arg?: string) {
  let cat = arg && CATS.some((c) => c.id === arg) ? arg : 'all'; let q = '';
  const side = h('aside', { class: 'side' });
  const grid = h('div', { class: 'tgrid' });
  const search = h('input', { class: 'search-in', placeholder: t('search') + '…', oninput: () => { q = search.value.toLowerCase(); draw(); } }) as HTMLInputElement;
  const count = h('span', { class: 'mut' });
  root.append(h('div', { class: 'two' }, side, h('section', { class: 'centre' }, h('div', { class: 'hd' }, h('h1', {}, t('templates')), count, h('div', { class: 'sp' }), search), grid)));

  function drawSide() {
    clear(side).append(h('h6', {}, t('templates')));
    const item = (id: string, label: string, colourV: string, n: number) => h('button', { class: 'tpl' + (cat === id ? ' on' : ''), onclick: () => { cat = id; drawSide(); draw(); } }, h('span', { class: 'dot', style: `background:${colourV}` }), h('span', { class: 'el' }, label), h('small', {}, String(n)));
    side.append(item('all', t('all'), 'var(--txt2)', TEMPLATES.length));
    for (const c of CATS) side.append(item(c.id, tl(c.title), c.colour, TEMPLATES.filter((x) => x.cat === c.id).length));
  }
  function draw() {
    const list = TEMPLATES.filter((x) => (cat === 'all' || x.cat === cat) && (!q || (x.title.en + ' ' + x.title.ur + ' ' + x.desc.en + ' ' + x.tags.join(' ') + ' ' + x.task).toLowerCase().includes(q)));
    count.textContent = `${list.length}`;
    clear(grid);
    for (const tp of list) {
      const c = CATS.find((x) => x.id === tp.cat)!;
      const nv = varsIn([tp.role, tp.task, tp.context, tp.examples, tp.format].join(' ')).length;
      grid.append(h('button', { class: 'tcard', onclick: () => preview(tp) },
        h('div', { class: 'row gap' }, h('span', { class: 'dot', style: `background:${c.colour}` }), h('small', { class: 'mut' }, tl(c.title)), h('div', { class: 'sp' }), nv ? h('small', { class: 'chip' }, `{${nv}}`) : null),
        h('b', {}, tl(tp.title)), h('p', {}, tl(tp.desc))));
    }
    if (!list.length) grid.append(h('p', { class: 'mut' }, t('empty')));
  }
  function preview(tp: Template) {
    const doc = { ...emptyDoc(), blocks: { role: tp.role ?? '', task: tp.task, context: tp.context ?? '', examples: tp.examples ?? '', format: tp.format ?? '' }, style: settings.style };
    const body = h('div', { class: 'tprev' }, h('p', {}, tl(tp.desc)), h('pre', { class: 'prev', html: colour(render(doc)) }), h('small', { class: 'mut' }, (settings.lang === 'ur' ? 'Source: ' : 'Source: ') + tp.source));
    modal(tl(tp.title), body, [
      { label: 'Copy', onClick: async () => { await copyText(render(doc)); toast(t('copied')); } },
      { label: t('useTemplate'), primary: true, onClick: () => { const d = templateToDoc(tp); go('studio', d.id); } }]);
  }
  drawSide(); draw();
  void ic;
}
