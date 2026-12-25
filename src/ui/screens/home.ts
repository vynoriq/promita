/* Home: welcome, quick start, continue learning, popular templates. */
import { h, ic } from '../dom';
import { t, tl } from '../i18n';
import { LESSONS, TEMPLATES, lessonById } from '../../content';
import { progress, allDocs, settings, saveSettings } from '../store';
import { go } from '../app';
import { trackGrid } from './academy';
import { templateToDoc } from './templates';
import { ago } from './studio';

const POPULAR = ['email-polite-reply', 'rewrite-simple', 'claude-code-task', 'youtube-script', 'img-photo-realistic', 'cv-improve', 'excel-formula', 'whatsapp-business-reply'];

export function homeScreen(root: HTMLElement) {
  const last = progress.last ? lessonById(progress.last) : undefined;
  const done = Object.keys(progress.done).length;
  const quick: [string, string, string, () => void][] = [
    ['chat', tl({ en: 'Build a prompt', ur: 'Prompt banayein' }), tl({ en: 'Five simple blocks, live score', ur: 'Paanch asaan blocks, live score' }), () => go('studio')],
    ['checkCircle', t('checkerT'), tl({ en: 'Paste a prompt, see what to fix', ur: 'Prompt paste karein, kami dekhein' }), () => go('checker')],
    ['coin', tl({ en: 'Save tokens', ur: 'Tokens bachayein' }), tl({ en: 'Count, clean and price a prompt', ur: 'Ginein, saaf karein, kharcha dekhein' }), () => go('tokens')],
    ['settings', tl({ en: 'Set up Claude', ur: 'Claude set karein' }), tl({ en: 'Web, desktop and Claude Code', ur: 'Web, desktop aur Claude Code' }), () => go('setup')],
  ];
  const pop = POPULAR.map((id) => TEMPLATES.find((x) => x.id === id)).filter(Boolean).concat(TEMPLATES.slice(0, 8)).filter((x, i, a) => a.indexOf(x) === i).slice(0, 8);
  root.append(h('div', { class: 'page' },
    h('div', { class: 'hero' },
      h('div', { class: 'grow' }, h('h1', {}, t('welcomeT')), h('p', {}, t('welcomeB')),
        h('div', { class: 'row gap' }, h('button', { class: 'btn pri', onclick: () => go('academy', last?.id ?? 'start') }, ic('cap', 16), last ? t('continue') + ': ' + tl(last.title) : tl({ en: 'Start learning', ur: 'Seekhna shuru karein' })), h('button', { class: 'btn', onclick: () => go('studio') }, ic('chat', 16), t('newPrompt')))),
      h('div', { class: 'hstats' }, stat(String(LESSONS.length), t('lessons')), stat(String(TEMPLATES.length), t('templates')), stat(`${done}`, tl({ en: 'done', ur: 'mukammal' })))),
    h('h2', {}, t('quickStart')),
    h('div', { class: 'quick' }, ...quick.map(([i, a, b, f]) => h('button', { class: 'qcard', onclick: f }, h('div', { class: 'tic' }, ic(i, 20)), h('b', {}, a), h('small', {}, b)))),
    h('h2', {}, t('academy')), trackGrid(),
    h('div', { class: 'cols2' },
      h('div', {}, h('h2', {}, t('popular')), h('div', { class: 'plist' }, ...pop.map((tp) => h('button', { class: 'tpl', onclick: () => go('studio', templateToDoc(tp!).id) }, ic('grid', 14), h('span', { class: 'el' }, tl(tp!.title)), h('small', {}, tl(tp!.desc).slice(0, 48)))))),
      h('div', {}, h('h2', {}, t('myPrompts')), h('div', { class: 'plist' }, ...(allDocs().length ? allDocs().slice(0, 8).map((d) => h('button', { class: 'tpl', onclick: () => go('studio', d.id) }, ic('chat', 14), h('span', { class: 'el' }, d.title), h('small', {}, ago(d.updated)))) : [h('p', { class: 'mut' }, t('empty'))]))))));
  if (!settings.welcomed) { settings.welcomed = true; saveSettings(); }
}
const stat = (a: string, b: string) => h('div', { class: 'hst' }, h('b', {}, a), h('small', {}, b));
