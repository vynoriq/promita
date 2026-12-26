import type { Lesson, Track, TemplateCat, L } from './types';
import { LESSONS_PROMPT } from './lessons-prompt';
import { LESSONS_SETUP } from './lessons-setup';
import { LESSONS_MEDIA } from './lessons-media';
import { TEMPLATES } from './templates';

export const TRACKS: Track[] = [
  { id: 'start', title: { en: 'AI basics', ur: 'AI ki bunyaad' }, blurb: { en: 'What AI chat can do, tokens, plans and staying safe.', ur: 'AI chat kya kar sakta hai, tokens, plans aur hifazat.' }, icon: 'rocket', colour: 'var(--tint)' },
  { id: 'prompt', title: { en: 'Prompt engineering', ur: 'Prompt engineering' }, blurb: { en: 'Write prompts that get great answers the first time.', ur: 'Aise prompts likhein jo pehli baar mein behtareen jawab dein.' }, icon: 'wand', colour: 'var(--tint)' },
  { id: 'claude', title: { en: 'Claude: set up and use', ur: 'Claude: setup aur istemal' }, blurb: { en: 'Web, desktop app, Projects, Claude Code and the API.', ur: 'Web, desktop app, Projects, Claude Code aur API.' }, icon: 'chat', colour: 'var(--tint)' },
  { id: 'tokens', title: { en: 'Save tokens and money', ur: 'Tokens aur paise bachayein' }, blurb: { en: 'Make limits last longer and spend less on the API.', ur: 'Limits zyada der chalayein aur API par kam kharch karein.' }, icon: 'coin', colour: 'var(--tint)' },
  { id: 'chatgpt', title: { en: 'ChatGPT', ur: 'ChatGPT' }, blurb: { en: 'Account, custom instructions, Projects, GPTs and the API.', ur: 'Account, custom instructions, Projects, GPTs aur API.' }, icon: 'bolt', colour: 'var(--tint)' },
  { id: 'gemini', title: { en: 'Gemini and Google AI', ur: 'Gemini aur Google AI' }, blurb: { en: 'Gemini, Gems, AI Studio free key and NotebookLM.', ur: 'Gemini, Gems, AI Studio ki free key aur NotebookLM.' }, icon: 'sparkle', colour: 'var(--tint)' },
  { id: 'platforms', title: { en: 'Other big AI platforms', ur: 'Dusre bare AI platforms' }, blurb: { en: 'Copilot, Perplexity, Meta AI, DeepSeek, Grok and how to choose.', ur: 'Copilot, Perplexity, Meta AI, DeepSeek, Grok aur sahi tool kaise chunein.' }, icon: 'globe', colour: 'var(--tint)' },
  { id: 'media', title: { en: 'AI images and videos', ur: 'AI tasveerein aur videos' }, blurb: { en: 'Image and video prompts, Midjourney, Veo and a full video workflow.', ur: 'Image aur video prompts, Midjourney, Veo aur poori video banane ka tareeqa.' }, icon: 'video', colour: 'var(--tint)' },
  { id: 'earn', title: { en: 'Earn with AI', ur: 'AI se kamai' }, blurb: { en: 'Honest ways to earn: freelancing, content, products, local clients.', ur: 'Kamai ke sachay tareeqe: freelancing, content, products, local clients.' }, icon: 'money', colour: 'var(--tint)' },
];

export const LESSONS: Lesson[] = [...LESSONS_PROMPT, ...LESSONS_SETUP, ...LESSONS_MEDIA];
export { TEMPLATES };

export const CATS: { id: TemplateCat; title: L; colour: string }[] = [
  { id: 'writing', title: { en: 'Writing and email', ur: 'Likhai aur email' }, colour: 'var(--tint)' },
  { id: 'coding', title: { en: 'Coding and Claude Code', ur: 'Coding aur Claude Code' }, colour: 'var(--tint)' },
  { id: 'study', title: { en: 'Study and explain', ur: 'Parhai aur samjhana' }, colour: 'var(--tint)' },
  { id: 'business', title: { en: 'Business', ur: 'Karobar' }, colour: 'var(--tint)' },
  { id: 'marketing', title: { en: 'Marketing and social', ur: 'Marketing aur social' }, colour: 'var(--tint)' },
  { id: 'media', title: { en: 'Images and video', ur: 'Tasveerein aur video' }, colour: 'var(--tint)' },
  { id: 'data', title: { en: 'Data and Excel', ur: 'Data aur Excel' }, colour: 'var(--tint)' },
  { id: 'urdu', title: { en: 'Urdu content', ur: 'Urdu content' }, colour: 'var(--tint)' },
  { id: 'agents', title: { en: 'System prompts and agents', ur: 'System prompts aur agents' }, colour: 'var(--tint)' },
  { id: 'career', title: { en: 'Career and jobs', ur: 'Career aur naukri' }, colour: 'var(--tint)' },
  { id: 'daily', title: { en: 'Daily life', ur: 'Rozmarra zindagi' }, colour: 'var(--tint)' },
];

export const lessonsOf = (track: string) => LESSONS.filter((l) => l.track === track);
export const lessonById = (id: string) => LESSONS.find((l) => l.id === id);
