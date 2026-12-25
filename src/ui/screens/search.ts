/* Ctrl K: one search box over lessons, templates and the user's prompts. */
import { h, ic, clear } from '../dom';
import { t, tl } from '../i18n';
import { LESSONS, TEMPLATES } from '../../content';
import { allDocs } from '../store';
import { go } from '../app';
import { templateToDoc } from './templates';

export function openSearch() {
  if (document.querySelector('.palette')) return;
  const inp = h('input', { placeholder: t('searchAll'), 'aria-label': t('search') }) as HTMLInputElement;
  const list = h('div', { class: 'pl' });
  const close = () => wrap.remove();
  const wrap = h('div', { class: 'scrim', onclick: (e: MouseEvent) => { if (e.target === wrap) close(); } }, h('div', { class: 'palette' }, h('div', { class: 'row gap' }, ic('search', 18), inp, h('kbd', {}, 'Esc')), list));
  let items: { icon: string; a: string; b: string; go: () => void }[] = []; let sel = 0;
  const draw = () => {
    const q = inp.value.toLowerCase().trim(); const m = (s: string) => !q || s.toLowerCase().includes(q);
    items = [
      ...allDocs().filter((d) => m(d.title + ' ' + d.blocks.task)).slice(0, 5).map((d) => ({ icon: 'chat', a: d.title, b: t('myPrompts'), go: () => go('studio', d.id) })),
      ...LESSONS.filter((l) => m(l.title.en + ' ' + l.title.ur + ' ' + l.summary.en)).slice(0, 8).map((l) => ({ icon: 'cap', a: tl(l.title), b: t('academy'), go: () => go('academy', l.id) })),
      ...TEMPLATES.filter((x) => m(x.title.en + ' ' + x.title.ur + ' ' + x.tags.join(' '))).slice(0, 8).map((x) => ({ icon: 'grid', a: tl(x.title), b: t('templates'), go: () => go('studio', templateToDoc(x).id) })),
    ];
    sel = Math.min(sel, Math.max(0, items.length - 1)); clear(list);
    items.forEach((it, i) => list.append(h('button', { class: 'pi' + (i === sel ? ' on' : ''), onclick: () => { close(); it.go(); } }, ic(it.icon, 15), h('span', { class: 'el' }, it.a), h('small', {}, it.b))));
    if (!items.length) list.append(h('p', { class: 'mut' }, t('empty')));
  };
  inp.addEventListener('input', () => { sel = 0; draw(); });
  inp.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowDown') { sel = Math.min(items.length - 1, sel + 1); draw(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { sel = Math.max(0, sel - 1); draw(); e.preventDefault(); }
    else if (e.key === 'Enter' && items[sel]) { close(); items[sel]!.go(); }
  });
  document.body.append(wrap); draw(); inp.focus();
}
