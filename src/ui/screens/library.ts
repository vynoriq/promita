/* Library: all saved prompts, folders, search, import/export, delete. */
import { h, ic, clear, toast, modal } from '../dom';
import { t, tl } from '../i18n';
import { allDocs, deleteDoc, saveDoc, importDocs, exportDocs } from '../store';
import { render } from '../../engine/prompt';
import { check } from '../../engine/checker';
import { go } from '../app';
import { ago, saveFile } from './studio';

export function libraryScreen(root: HTMLElement) {
  let folder = 'all'; let q = '';
  const side = h('aside', { class: 'side' }); const list = h('div', { class: 'lib' });
  const search = h('input', { class: 'search-in', placeholder: t('search') + '…', oninput: () => { q = search.value.toLowerCase(); draw(); } }) as HTMLInputElement;
  root.append(h('div', { class: 'two' }, side, h('section', { class: 'centre' },
    h('div', { class: 'hd' }, h('h1', {}, t('library')), h('div', { class: 'sp' }), search,
      h('button', { class: 'btn', 'data-act': 'import', onclick: doImport }, ic('upload', 15), t('import')),
      h('button', { class: 'btn', 'data-act': 'exportAll', onclick: async () => { if (await saveFile('Promita prompts', exportDocs(allDocs()), '.vprompt')) toast(t('saved')); } }, ic('download', 15), t('export'))), list)));

  function drawSide() {
    const folders = [...new Set(allDocs().map((d) => d.folder || 'My prompts'))];
    clear(side).append(h('h6', {}, t('folder')), h('button', { class: 'tpl' + (folder === 'all' ? ' on' : ''), onclick: () => { folder = 'all'; drawSide(); draw(); } }, ic('folder', 15), h('span', { class: 'el' }, t('all')), h('small', {}, String(allDocs().length))),
      ...folders.map((f) => h('button', { class: 'tpl' + (folder === f ? ' on' : ''), onclick: () => { folder = f; drawSide(); draw(); } }, ic('folder', 15), h('span', { class: 'el' }, f), h('small', {}, String(allDocs().filter((d) => (d.folder || 'My prompts') === f).length)))));
  }
  function draw() {
    const docs = allDocs().filter((d) => (folder === 'all' || (d.folder || 'My prompts') === folder) && (!q || (d.title + ' ' + render(d)).toLowerCase().includes(q)));
    clear(list);
    if (!docs.length) { list.append(h('p', { class: 'mut' }, t('empty'))); return; }
    for (const d of docs) {
      const sc = check(d.blocks).score;
      list.append(h('div', { class: 'lrow' },
        h('span', { class: 'num', style: `color:${sc >= 70 ? 'var(--grn)' : 'var(--acc2)'}` }, String(sc)),
        h('button', { class: 'grow lnk-row', onclick: () => go('studio', d.id) }, h('b', {}, d.title || 'Untitled'), h('p', {}, (d.blocks.task || '').slice(0, 110))),
        h('small', { class: 'chip' }, d.folder || 'My prompts'), h('small', { class: 'mut' }, ago(d.updated)),
        h('button', { class: 'ib', title: t('rename'), onclick: () => rename(d.id) }, ic('edit', 15)),
        h('button', { class: 'ib', title: t('duplicate'), onclick: () => { const c = { ...structuredClone(d), id: Math.random().toString(36).slice(2), title: d.title + ' (2)', created: Date.now() }; saveDoc(c); drawSide(); draw(); } }, ic('copy', 15)),
        h('button', { class: 'ib danger', title: t('delete'), onclick: () => modal(t('delete'), h('p', {}, tl({ en: `Delete "${d.title}"? This cannot be undone.`, ur: `"${d.title}" delete karein? Ye wapas nahi hoga.` })), [{ label: t('cancel') }, { label: t('delete'), primary: true, onClick: () => { deleteDoc(d.id); drawSide(); draw(); } }]) }, ic('trash', 15))));
    }
  }
  function rename(id: string) {
    const d = allDocs().find((x) => x.id === id)!; const a = h('input', { value: d.title }) as HTMLInputElement; const b = h('input', { value: d.folder }) as HTMLInputElement;
    modal(t('rename'), h('div', { class: 'form' }, h('label', {}, h('span', {}, t('title')), a), h('label', {}, h('span', {}, t('folder')), b)), [{ label: t('cancel') }, { label: t('save'), primary: true, onClick: () => { d.title = a.value.trim() || d.title; d.folder = b.value.trim() || 'My prompts'; saveDoc(d); drawSide(); draw(); } }]);
  }
  async function doImport() {
    let text = '';
    if (window.promita) { const r = await window.promita.openText(); if (!r) return; if (r.error) { toast(r.error, 'bad'); return; } text = r.text; }
    else { const inp = h('input', { type: 'file', accept: '.vprompt,.json' }) as HTMLInputElement; inp.click(); await new Promise((res) => inp.addEventListener('change', res, { once: true })); const f = inp.files?.[0]; if (!f) return; text = await f.text(); }
    try { const n = importDocs(text); toast(`${n} ${t('import').toLowerCase()} ✓`); drawSide(); draw(); } catch { toast(tl({ en: 'This is not a Promita prompt file.', ur: 'Ye Promita prompt file nahi hai.' }), 'bad'); }
  }
  drawSide(); draw();
}
