/* Setup hub: one card per AI tool, each opening its step-by-step guide in the Academy. */
import { h, ic } from '../dom';
import { t, tl } from '../i18n';
import { lessonsOf, lessonById } from '../../content';
import type { L } from '../../content/types';
import { progress } from '../store';
import { go } from '../app';
import { openSite } from './studio';

interface Tool { name: string; track: string; colour: string; icon: string; what: L; site: string; picks: string[] }
const TOOLS: Tool[] = [
  { name: 'Claude', track: 'claude', colour: 'var(--tint)', icon: 'chat', what: { en: 'Chat on the web and phone, the desktop app, Projects and Claude Code for coding.', ur: 'Web aur phone par chat, desktop app, Projects aur coding ke liye Claude Code.' }, site: 'https://claude.ai', picks: [] },
  { name: 'Claude Code', track: 'claude', colour: 'var(--tint)', icon: 'code', what: { en: 'An AI that works in your code folder: install, sign in, CLAUDE.md, saving tokens.', ur: 'Aisa AI jo aapke code folder mein kaam kare: install, sign in, CLAUDE.md, tokens bachana.' }, site: 'https://code.claude.com/docs', picks: ['code'] },
  { name: 'ChatGPT', track: 'chatgpt', colour: 'var(--tint)', icon: 'bolt', what: { en: 'Account, custom instructions, memory, Projects, GPTs and the OpenAI API.', ur: 'Account, custom instructions, memory, Projects, GPTs aur OpenAI API.' }, site: 'https://chatgpt.com', picks: [] },
  { name: 'Gemini', track: 'gemini', colour: 'var(--tint)', icon: 'sparkle', what: { en: 'Gemini app, Gems, a free API key from Google AI Studio, and NotebookLM.', ur: 'Gemini app, Gems, Google AI Studio se free API key, aur NotebookLM.' }, site: 'https://gemini.google.com', picks: [] },
  { name: tl({ en: 'Other platforms', ur: 'Dusre platforms' }), track: 'platforms', colour: 'var(--tint)', icon: 'globe', what: { en: 'Copilot, Perplexity, Meta AI, DeepSeek, Grok, Mistral, and which tool to pick.', ur: 'Copilot, Perplexity, Meta AI, DeepSeek, Grok, Mistral, aur kaunsa tool chunein.' }, site: '', picks: [] },
  { name: tl({ en: 'Images and video', ur: 'Tasveerein aur video' }), track: 'media', colour: 'var(--tint)', icon: 'video', what: { en: 'Midjourney, Gemini and ChatGPT images, Veo, Sora and a full video workflow.', ur: 'Midjourney, Gemini aur ChatGPT images, Veo, Sora aur poori video ka tareeqa.' }, site: '', picks: [] },
];

export function setupScreen(root: HTMLElement) {
  root.append(h('div', { class: 'page' },
    h('div', { class: 'hd' }, h('div', {}, h('h1', {}, t('setupT')), h('p', { class: 'mut' }, t('setupB')))),
    h('div', { class: 'setup' }, ...TOOLS.map((tool) => {
      let ls = lessonsOf(tool.track);
      if (tool.picks.length) ls = ls.filter((l) => tool.picks.some((p) => l.id.includes(p)));
      else if (tool.track === 'claude') ls = ls.filter((l) => !l.id.includes('code'));
      const done = ls.filter((l) => progress.done[l.id]).length;
      return h('div', { class: 'scard', style: `--tc:${tool.colour}` },
        h('div', { class: 'row gap' }, h('div', { class: 'tic' }, ic(tool.icon, 22)), h('div', {}, h('b', {}, tool.name), h('small', { class: 'mut' }, `${done}/${ls.length} ${t('lessons')}`)), h('div', { class: 'sp' }), tool.site ? h('button', { class: 'ib', title: tool.site, onclick: () => openSite(tool.site) }, ic('ext', 16)) : null),
        h('p', {}, tl(tool.what)),
        h('ol', { class: 'steps' }, ...ls.slice(0, 6).map((l) => h('li', {}, h('button', { class: 'lnk' + (progress.done[l.id] ? ' y' : ''), onclick: () => go('academy', l.id) }, (progress.done[l.id] ? '✓ ' : '') + tl(l.title))))),
        ls[0] ? h('button', { class: 'btn pri', onclick: () => go('academy', (ls.find((l) => !progress.done[l.id]) ?? ls[0]!).id) }, ic('play', 14), done ? t('continue') : t('startLesson')) : null);
    })),
    h('div', { class: 'card' }, h('h3', {}, ic('key', 16), tl({ en: 'Use AI inside this app', ur: 'Is app ke andar AI use karein' })),
      h('p', { class: 'mut' }, tl({ en: 'For "Improve with AI" and "Test run", add your own API key in Settings. Claude, OpenAI and Google keys work. Google AI Studio gives a free key.', ur: '"AI se behtar karein" aur "Test chalayein" ke liye Settings mein apni API key daalein. Claude, OpenAI aur Google ki keys chalti hain. Google AI Studio free key deta hai.' })),
      h('div', { class: 'row gap' }, h('button', { class: 'btn pri', onclick: () => go('settings') }, ic('key', 15), t('apiKeys')), lessonById('gemini-ai-studio-key') ? h('button', { class: 'btn', onclick: () => go('academy', 'gemini-ai-studio-key') }, tl({ en: 'How to get a free Gemini key', ur: 'Free Gemini key kaise lein' })) : null))));
}
