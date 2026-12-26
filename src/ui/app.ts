/* App shell: title bar, left rail, router. Each screen is a function that fills the main area. */
import { menubar } from './menubar';
import { h, ic, clear, toast, copyText } from './dom';
import { t } from './i18n';
import { settings, saveSettings } from './store';
import { isDesktop } from '../engine/ai';
import { homeScreen } from './screens/home';
import { studioScreen } from './screens/studio';
import { templatesScreen } from './screens/templates';
import { checkerScreen } from './screens/checker';
import { tokensScreen } from './screens/tokens';
import { academyScreen } from './screens/academy';
import { setupScreen } from './screens/setup';
import { libraryScreen } from './screens/library';
import { settingsScreen } from './screens/settings';
import { openSearch } from './screens/search';

export type Route = 'home' | 'studio' | 'templates' | 'checker' | 'tokens' | 'academy' | 'setup' | 'library' | 'settings';
const SCREENS: Record<Route, (root: HTMLElement, arg?: string) => void> = { home: homeScreen, studio: studioScreen, templates: templatesScreen, checker: checkerScreen, tokens: tokensScreen, academy: academyScreen, setup: setupScreen, library: libraryScreen, settings: settingsScreen };
const RAIL: [Route, string][] = [['home', 'home'], ['studio', 'chat'], ['templates', 'grid'], ['checker', 'checkCircle'], ['tokens', 'coin'], ['academy', 'cap'], ['setup', 'settings'], ['library', 'folder']];

let main: HTMLElement; let rail: HTMLElement; let current: Route = 'home';

export function go(r: Route, arg?: string) {
  current = r; location.hash = arg ? `${r}/${encodeURIComponent(arg)}` : r;
  for (const b of rail.querySelectorAll('[data-r]')) b.classList.toggle('on', (b as HTMLElement).dataset.r === r);
  clear(main); main.scrollTop = 0; const st = document.getElementById('st-right'); if (st) st.textContent = ''; main.className = 'main scr-' + r;
  SCREENS[r](main, arg);
}
export const refresh = () => { const [r, a] = location.hash.slice(1).split('/'); go((r as Route) in SCREENS ? (r as Route) : current, a ? decodeURIComponent(a) : undefined); };

export function applyTheme() {
  const dark = settings.theme === 'dark' || (settings.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  document.documentElement.dataset.accent = settings.accent || 'steel';
  document.documentElement.lang = settings.lang === 'ur' ? 'ur-Latn' : 'en';
  window.promita?.setTheme?.(dark);
}

function buildRail() {
  rail = h('nav', { class: 'rail', 'aria-label': 'Main' });
  for (const [r, i] of RAIL) rail.append(h('button', { class: 'rb', 'data-r': r, title: t(r), onclick: () => go(r) }, ic(i, 20), h('span', {}, t(r))));
  rail.append(h('div', { class: 'sp' }), h('button', { class: 'rb', 'data-r': 'settings', title: t('settings'), onclick: () => go('settings') }, ic('settings', 20), h('span', {}, t('settings'))));
}

function seg(items: [string, string][], val: string, on: (v: string) => void) {
  return h('div', { class: 'seg' }, ...items.map(([v, label]) => h('button', { class: v === val ? 'on' : '', onclick: () => on(v) }, label)));
}

export function mount(root: HTMLElement) {
  applyTheme(); clear(root);
  buildRail();
  const bar = h('header', { class: 'tb' + (isDesktop() ? ' desk' : '') },
    h('img', { src: './icon.png', class: 'appic', alt: '' }),
    h('b', { class: 'appname' }, 'Vynoriq ', h('span', {}, 'Promita')),
    menubar(),
    h('button', { class: 'tbsearch', onclick: () => openSearch(), title: t('search') + ' (Ctrl K)' }, ic('search', 15), h('span', {}, t('searchAll')), h('kbd', {}, 'Ctrl K')),
    h('div', { class: 'sp' }),
    seg([['en', 'English'], ['ur', 'Roman Urdu']], settings.lang, (v) => { settings.lang = v as 'en' | 'ur'; saveSettings(); mount(root); }),
    h('button', { class: 'ib', title: t('theme'), onclick: () => { settings.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; saveSettings(); applyTheme(); } }, ic(settings.theme === 'light' ? 'moon' : 'sun', 17)),
    h('img', { src: './v.png', class: 'vlogo', alt: 'Vynoriq', title: 'Vynoriq' }));
  main = h('main', { class: 'main' });
  const status = h('footer', { class: 'status' }, h('span', { class: 'g' }, '● ', t('free')), h('span', { class: 'sp' }), h('span', { id: 'st-right' }), h('span', {}, 'MIT · v0.1.0'));
  root.append(bar, h('div', { class: 'body' }, rail, main), status);
  refresh();
}

window.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
});
// copy buttons inside lessons and external links (open in the user's browser)
document.addEventListener('click', async (e) => {
  const el = e.target as HTMLElement;
  const cp = el.closest('[data-copy]') as HTMLElement | null;
  if (cp) { const pre = cp.parentElement?.querySelector('pre'); if (pre && (await copyText(pre.textContent || ''))) toast(t('copied')); return; }
  const a = el.closest('a[href^="https://"]') as HTMLAnchorElement | null;
  if (a) { e.preventDefault(); if (window.promita) window.promita.openSite(a.href); else window.open(a.href, '_blank', 'noopener'); }
});
window.addEventListener('hashchange', () => { const r = location.hash.slice(1).split('/')[0]; if (r && r !== current) refresh(); });
