// Visible menu bar in the title bar: File, Edit, View, Prompt, Window, Help.
// Items are grouped with separators and show their shortcut on the right. The same ids come from the
// hidden native menu (it owns the shortcuts in the desktop app), so both run through runAction().
import { h, modal } from './dom';
import { go, applyTheme, type Route } from './app';
import { settings, saveSettings } from './store';
import { openSearch } from './screens/search';
import { openSite } from './screens/studio';
import { tl } from './i18n';
import { LESSONS } from '../content';

type Item = { id: string; label: string; key?: string; desktop?: boolean } | '-';
const VIEWS: [Route, string, string][] = [['home', 'Home', 'Home'], ['studio', 'Studio', 'Studio'], ['templates', 'Templates', 'Templates'], ['checker', 'Checker', 'Checker'], ['tokens', 'Tokens', 'Tokens'], ['academy', 'Academy', 'Academy'], ['setup', 'Setup guides', 'Setup guides'], ['library', 'Library', 'Library']];

function menus(): [string, Item[]][] {
  const L = (en: string, ur: string) => tl({ en, ur });
  return [
    [L('File', 'File'), [{ id: 'new', label: L('New prompt', 'Naya prompt'), key: 'Ctrl+N' }, { id: 'open', label: L('Open…', 'Kholein…'), key: 'Ctrl+O' }, { id: 'export', label: L('Save a copy…', 'Copy save karein…'), key: 'Ctrl+S' }, '-',
      { id: 'import', label: L('Import prompts…', 'Prompts import karein…') }, { id: 'exportAll', label: L('Export all prompts…', 'Saare prompts export karein…') }, '-', { id: 'exit', label: L('Exit', 'Band karein'), key: 'Alt+F4', desktop: true }]],
    [L('Edit', 'Edit'), [{ id: 'undo', label: L('Undo', 'Undo'), key: 'Ctrl+Z' }, { id: 'redo', label: L('Redo', 'Redo'), key: 'Ctrl+Y' }, '-', { id: 'cut', label: L('Cut', 'Cut'), key: 'Ctrl+X' }, { id: 'copyText', label: L('Copy', 'Copy'), key: 'Ctrl+C' }, { id: 'paste', label: L('Paste', 'Paste'), key: 'Ctrl+V' }, { id: 'selectAll', label: L('Select all', 'Sab select karein'), key: 'Ctrl+A' }, '-',
      { id: 'copy', label: L('Copy prompt', 'Prompt copy karein'), key: 'Ctrl+Shift+C' }, { id: 'search', label: L('Find…', 'Talash…'), key: 'Ctrl+K' }, '-', { id: 'settings', label: L('Preferences…', 'Preferences…'), key: 'Ctrl+,' }]],
    [L('View', 'View'), [...VIEWS.map(([r, en, ur], i): Item => ({ id: 'go:' + r, label: L(en, ur), key: 'Ctrl+' + (i + 1) })), '-',
      { id: 'theme', label: L('Light / dark theme', 'Light / dark theme'), key: 'Ctrl+Shift+L' }, { id: 'lang', label: settings.lang === 'en' ? 'Roman Urdu' : 'English' }, '-',
      { id: 'zin', label: L('Zoom in', 'Zoom in'), key: 'Ctrl+=', desktop: true }, { id: 'zout', label: L('Zoom out', 'Zoom out'), key: 'Ctrl+-', desktop: true }, { id: 'z0', label: L('Actual size', 'Asal size'), key: 'Ctrl+0', desktop: true }]],
    [L('Prompt', 'Prompt'), [{ id: 'fill', label: L('Fill gaps', 'Kami poori karein'), key: 'Ctrl+Shift+F' }, { id: 'improve', label: L('Improve with AI', 'AI se behtar karein'), key: 'Ctrl+Shift+I' }, { id: 'test', label: L('Test run', 'Test chalayein'), key: 'Ctrl+Enter' }, '-',
      { id: 'split', label: L('Paste and split', 'Paste aur split') }, { id: 'compare', label: L('Compare A/B', 'A/B muqabla') }, { id: 'history', label: L('History', 'History'), key: 'Ctrl+H' }, '-', { id: 'clean', label: L('Clean and save tokens', 'Saaf karein, tokens bachayein') }]],
    [L('Window', 'Window'), [{ id: 'min', label: L('Minimize', 'Chhota karein'), desktop: true }, { id: 'full', label: L('Full screen', 'Poori screen'), key: 'F11', desktop: true }]],
    [L('Help', 'Madad'), [{ id: 'start', label: L('Getting started', 'Shuru kaise karein'), key: 'F1' }, { id: 'keys', label: L('Keyboard shortcuts', 'Keyboard shortcuts') }, '-',
      { id: 'update', label: L('Check for updates', 'Updates check karein'), desktop: true }, { id: 'github', label: L('Source code on GitHub', 'GitHub par source code') }, '-', { id: 'about', label: L('About Vynoriq Promita', 'Vynoriq Promita ke baare mein') }]],
  ];
}

const desk = () => !!window.promita;
const clickAct = (act: string) => { const b = document.querySelector(`[data-act="${act}"]`) as HTMLElement | null; if (b) { b.click(); return true; } return false; };
const inStudio = (act: string) => { if (clickAct(act)) return; go('studio'); setTimeout(() => clickAct(act), 30); };
const inLibrary = (act: string) => { if (clickAct(act)) return; go('library'); setTimeout(() => clickAct(act), 30); };

export function runAction(id: string) {
  if (id.startsWith('go:')) return go(id.slice(3) as Route);
  switch (id) {
    case 'new': return inStudio('new');
    case 'open': case 'import': return inLibrary('import');
    case 'export': return inStudio('export');
    case 'exportAll': return inLibrary('exportAll');
    case 'exit': return window.promita?.win?.('close');
    case 'undo': case 'redo': case 'cut': case 'paste': case 'selectAll': return void document.execCommand(id);
    case 'copyText': return void document.execCommand('copy');
    case 'copy': return inStudio('copy');
    case 'search': return openSearch();
    case 'settings': case 'update': return go('settings');
    case 'about': go('settings'); return setTimeout(() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }), 40);
    case 'theme': settings.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; saveSettings(); return applyTheme();
    case 'lang': settings.lang = settings.lang === 'en' ? 'ur' : 'en'; saveSettings(); return location.reload();
    case 'zin': case 'zout': case 'z0': case 'min': case 'full': return window.promita?.win?.(id);
    case 'fill': case 'improve': case 'test': case 'split': case 'compare': case 'history': return inStudio(id);
    case 'clean': return go('tokens', 'doc');
    case 'start': return go('academy', LESSONS[0]!.id);
    case 'github': return openSite('https://github.com/vynoriq/promita');
    case 'keys': return showKeys();
  }
}

function showKeys() {
  const rows: [string, string][] = [];
  for (const [name, items] of menus()) for (const it of items) if (it !== '-' && it.key && (!it.desktop || desk())) rows.push([`${name} › ${it.label}`, it.key]);
  modal(tl({ en: 'Keyboard shortcuts', ur: 'Keyboard shortcuts' }), h('table', { class: 'tbl keys' }, ...rows.map(([a, k]) => h('tr', {}, h('td', {}, a), h('td', { class: 'r' }, h('kbd', {}, k))))), [{ label: 'OK', primary: true }]);
}

let open: HTMLElement | null = null;
const close = () => { open?.remove(); open = null; document.querySelectorAll('.mb>button.on').forEach((b) => b.classList.remove('on')); };

export function menubar(): HTMLElement {
  const bar = h('nav', { class: 'mb', role: 'menubar' });
  const list = menus();
  list.forEach(([name, items], idx) => {
    const btn = h('button', { role: 'menuitem', 'aria-haspopup': 'true' }, name);
    const show = () => {
      close(); btn.classList.add('on');
      const dd = h('div', { class: 'dd', role: 'menu' });
      for (const it of items) {
        if (it === '-') { if (dd.lastElementChild && !dd.lastElementChild.classList.contains('dsep')) dd.append(h('div', { class: 'dsep' })); continue; }
        if (it.desktop && !desk()) continue;
        dd.append(h('button', { role: 'menuitem', onclick: () => { close(); runAction(it.id); } }, h('span', {}, it.label), it.key ? h('kbd', {}, it.key) : null));
      }
      if (dd.lastElementChild?.classList.contains('dsep')) dd.lastElementChild.remove();
      const r = btn.getBoundingClientRect(); dd.style.left = `${r.left}px`; dd.style.top = `${r.bottom + 2}px`;
      document.body.append(dd); open = dd;
    };
    btn.onclick = (e) => { e.stopPropagation(); if (btn.classList.contains('on')) close(); else show(); };
    btn.onmouseenter = () => { if (open && !btn.classList.contains('on')) show(); };
    btn.onkeydown = (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const all = [...bar.children] as HTMLElement[]; const n = all[(idx + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length]!; n.focus(); if (open) n.click(); } };
    bar.append(btn);
  });
  return bar;
}

document.addEventListener('click', (e) => { if (open && !(e.target as HTMLElement).closest('.dd')) close(); });
window.addEventListener('blur', close);
window.addEventListener('resize', close);
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && open) { close(); return; }
  if (desk()) return; // the desktop app's hidden native menu already owns these shortcuts
  const k = (e.ctrlKey || e.metaKey ? 'Ctrl+' : '') + (e.shiftKey ? 'Shift+' : '') + (e.key.length === 1 ? e.key.toUpperCase() : e.key);
  const map: Record<string, string> = { 'Ctrl+N': 'new', 'Ctrl+S': 'export', 'Ctrl+O': 'open', 'Ctrl+,': 'settings', 'Ctrl+Shift+C': 'copy', 'Ctrl+Shift+L': 'theme', 'Ctrl+Shift+F': 'fill', 'Ctrl+Shift+I': 'improve', 'Ctrl+Enter': 'test', 'Ctrl+H': 'history', F1: 'start' };
  for (let i = 1; i <= VIEWS.length; i++) map['Ctrl+' + i] = 'go:' + VIEWS[i - 1]![0];
  const id = map[k]; if (id) { e.preventDefault(); runAction(id); }
});
