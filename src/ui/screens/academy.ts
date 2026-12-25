/* Academy: tracks → lessons, with quizzes and progress. A lesson can open its "try it" prompt in Studio. */
import { h, ic, clear, md, toast } from '../dom';
import { t, tl, type Key } from '../i18n';
import { TRACKS, LESSONS, lessonsOf, lessonById } from '../../content';
import type { Lesson, Track } from '../../content/types';
import { progress, saveProgress, saveDoc, settings } from '../store';
import { emptyDoc, parse } from '../../engine/prompt';
import { go } from '../app';

export const trackDone = (id: string) => { const ls = lessonsOf(id); return { done: ls.filter((l) => progress.done[l.id]).length, total: ls.length }; };

export function academyScreen(root: HTMLElement, arg?: string) {
  const lesson = arg ? lessonById(arg) : undefined;
  const track = lesson ? TRACKS.find((x) => x.id === lesson.track) : TRACKS.find((x) => x.id === arg);
  const side = h('aside', { class: 'side' });
  const body = h('section', { class: 'centre reading' });
  root.append(h('div', { class: 'two' }, side, body));

  side.append(h('h6', {}, t('academy')));
  side.append(h('button', { class: 'tpl' + (!track ? ' on' : ''), onclick: () => go('academy') }, ic('cap', 15), h('span', { class: 'el' }, tl({ en: 'All tracks', ur: 'Tamaam tracks' })), h('small', {}, `${Object.keys(progress.done).length}/${LESSONS.length}`)));
  for (const tr of TRACKS) {
    const p = trackDone(tr.id);
    side.append(h('button', { class: 'tpl' + (track?.id === tr.id ? ' on' : ''), onclick: () => go('academy', tr.id) }, h('span', { class: 'dot', style: `background:${tr.colour}` }), h('span', { class: 'el' }, tl(tr.title)), h('small', {}, `${p.done}/${p.total}`)));
    if (track?.id === tr.id) for (const l of lessonsOf(tr.id)) side.append(h('button', { class: 'tpl sub' + (lesson?.id === l.id ? ' on' : ''), onclick: () => go('academy', l.id) }, h('span', { class: 'chk' + (progress.done[l.id] ? ' y' : '') }, progress.done[l.id] ? '✓' : ''), h('span', { class: 'el' }, tl(l.title))));
  }

  if (lesson) return drawLesson(body, lesson);
  if (track) return drawTrack(body, track);
  drawAll(body);
}

function drawAll(body: HTMLElement) {
  const total = LESSONS.length, done = LESSONS.filter((l) => progress.done[l.id]).length;
  body.append(h('div', { class: 'hd' }, h('div', {}, h('h1', {}, t('academy')), h('p', { class: 'mut' }, tl({ en: `${TRACKS.length} tracks, ${total} lessons, English and Roman Urdu. Start anywhere.`, ur: `${TRACKS.length} tracks, ${total} lessons, English aur Roman Urdu. Kahin se bhi shuru karein.` }))), h('div', { class: 'sp' }), h('div', { class: 'prog' }, h('b', {}, `${done}/${total}`), h('div', { class: 'bar' }, h('b', { style: `width:${(done / Math.max(1, total)) * 100}%;background:var(--grn)` })))));
  body.append(trackGrid());
}

export function trackGrid() {
  return h('div', { class: 'tracks' }, ...TRACKS.map((tr) => {
    const p = trackDone(tr.id); const mins = lessonsOf(tr.id).reduce((a, l) => a + l.minutes, 0);
    return h('button', { class: 'track', style: `--tc:${tr.colour}`, onclick: () => go('academy', tr.id) },
      h('div', { class: 'tic' }, ic(tr.icon, 22)), h('b', {}, tl(tr.title)), h('p', {}, tl(tr.blurb)),
      h('div', { class: 'row gap mut sm' }, `${p.total} ${t('lessons')}`, ' · ', `${mins} ${t('minutes')}`, h('div', { class: 'sp' }), p.done ? h('span', { class: 'good' }, `${p.done}/${p.total} ✓`) : null),
      h('div', { class: 'bar thin' }, h('b', { style: `width:${(p.done / Math.max(1, p.total)) * 100}%;background:${tr.colour}` })));
  }));
}

function drawTrack(body: HTMLElement, tr: Track) {
  const ls = lessonsOf(tr.id); const next = ls.find((l) => !progress.done[l.id]) ?? ls[0];
  body.append(h('div', { class: 'hd' }, h('div', { class: 'tic big', style: `--tc:${tr.colour}` }, ic(tr.icon, 26)), h('div', {}, h('h1', {}, tl(tr.title)), h('p', { class: 'mut' }, tl(tr.blurb))), h('div', { class: 'sp' }), next ? h('button', { class: 'btn pri', onclick: () => go('academy', next.id) }, ic('play', 15), trackDone(tr.id).done ? t('continue') : t('startLesson')) : null));
  body.append(h('div', { class: 'llist' }, ...ls.map((l, i) => h('button', { class: 'lrow', onclick: () => go('academy', l.id) },
    h('span', { class: 'num' + (progress.done[l.id] ? ' y' : '') }, progress.done[l.id] ? '✓' : String(i + 1)),
    h('div', { class: 'grow' }, h('b', {}, tl(l.title)), h('p', {}, tl(l.summary))),
    h('span', { class: 'chip' }, t(l.level as Key)), h('small', { class: 'mut' }, `${l.minutes} ${t('minutes')}`)))));
}

function drawLesson(body: HTMLElement, l: Lesson) {
  progress.last = l.id; saveProgress();
  const ls = lessonsOf(l.track); const i = ls.findIndex((x) => x.id === l.id); const tr = TRACKS.find((x) => x.id === l.track)!;
  const prev = ls[i - 1], next = ls[i + 1];
  const art = h('article', { class: 'lesson', html: md(tl(l.body)) });
  body.append(
    h('div', { class: 'crumb' }, h('button', { class: 'lnk', onclick: () => go('academy', tr.id) }, tl(tr.title)), ` · ${i + 1}/${ls.length}`),
    h('h1', {}, tl(l.title)),
    h('div', { class: 'row gap mut sm' }, h('span', { class: 'chip' }, t(l.level as Key)), `${l.minutes} ${t('minutes')}`, l.updated ? ` · ${tl({ en: 'checked', ur: 'check kiya' })} ${l.updated}` : '', h('div', { class: 'sp' }),
      h('div', { class: 'seg sm' }, h('button', { class: settings.lang === 'en' ? 'on' : '', onclick: () => swap('en') }, 'EN'), h('button', { class: settings.lang === 'ur' ? 'on' : '', onclick: () => swap('ur') }, 'Roman Urdu'))),
    h('p', { class: 'lead' }, tl(l.summary)), art);
  if (l.tryIt) body.append(h('div', { class: 'card tryit' }, h('h3', {}, ic('chat', 16), t('tryStudio')), h('pre', { class: 'prev sm' }, l.tryIt),
    h('button', { class: 'btn pri', onclick: () => { const d = emptyDoc(tl(l.title)); d.blocks = parse(l.tryIt!); d.folder = 'Lessons'; saveDoc(d); go('studio', d.id); } }, ic('chat', 15), t('openStudio'))));
  if (l.quiz?.length) body.append(quiz(l));
  if (l.sources?.length) body.append(h('div', { class: 'sources' }, h('b', {}, tl({ en: 'Official sources', ur: 'Official sources' })), ...l.sources.map((s) => h('a', { href: s }, s.replace(/^https:\/\//, '')))));
  const doneBtn = h('button', { class: 'btn' + (progress.done[l.id] ? '' : ' pri'), onclick: () => { if (progress.done[l.id]) delete progress.done[l.id]; else progress.done[l.id] = Date.now(); saveProgress(); toast(progress.done[l.id] ? t('done') + ' ✓' : '—'); go('academy', l.id); } }, progress.done[l.id] ? '✓ ' + t('done') : t('markDone'));
  body.append(h('div', { class: 'lnav' }, prev ? h('button', { class: 'btn', onclick: () => go('academy', prev.id) }, '← ', tl(prev.title)) : h('span'), doneBtn,
    next ? h('button', { class: 'btn pri', onclick: () => { progress.done[l.id] = progress.done[l.id] || Date.now(); saveProgress(); go('academy', next.id); } }, tl(next.title), ' →') : h('button', { class: 'btn', onclick: () => go('academy') }, t('academy'), ' →')));
  function swap(lang: 'en' | 'ur') { settings.lang = lang; localStorage.setItem('promita.settings', JSON.stringify(settings)); location.reload(); }
}

function quiz(l: Lesson) {
  const box = h('div', { class: 'card quiz' }, h('h3', {}, ic('quiz', 16), t('quiz')));
  l.quiz!.forEach((q, qi) => {
    const res = h('div', { class: 'qres' });
    const opts = h('div', { class: 'qopts' }, ...q.options.map((o, oi) => h('button', { class: 'qo', onclick: (e: MouseEvent) => {
      for (const b of opts.querySelectorAll('button')) b.classList.remove('y', 'n');
      const ok = oi === q.answer; (e.currentTarget as HTMLElement).classList.add(ok ? 'y' : 'n'); if (!ok) opts.children[q.answer]?.classList.add('y');
      res.className = 'qres ' + (ok ? 'good' : 'bad'); res.textContent = (ok ? t('correct') : t('wrong')) + ' ' + tl(q.why);
      progress.quiz[l.id + ':' + qi] = ok ? 1 : 0; saveProgress();
    } }, tl(o))));
    box.append(h('div', { class: 'q' }, h('b', {}, `${qi + 1}. ${tl(q.q)}`), opts, res));
  });
  return box;
}
