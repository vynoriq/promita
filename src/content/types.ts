/** Content types for Vynoriq Promita. `en` = English, `ur` = Roman Urdu (Urdu in Latin letters, the way people
 * type on WhatsApp in Pakistan; keep technical words like prompt, token, API key in English). */
export interface L { en: string; ur: string }

export type TrackId = 'start' | 'prompt' | 'claude' | 'tokens' | 'chatgpt' | 'gemini' | 'platforms' | 'media' | 'earn';

export interface Track { id: TrackId; title: L; blurb: L; icon: string /* lucide icon name */; colour: string /* hex */ }

export interface Quiz { q: L; options: L[]; answer: number /* index into options */; why: L }

/** One lesson. `body` uses a small markdown subset ONLY:
 *  ## heading, ### sub-heading, blank-line paragraphs, "- " bullets, "1. " numbered steps, **bold**, `code`,
 *  ``` fenced code blocks ``` (no language tag needed), "> " tip lines, "!> " warning lines, [text](https://link).
 *  No HTML, no tables, no images. */
export interface Lesson {
  id: string;            // kebab-case, unique across all files, e.g. 'claude-desktop-setup'
  track: TrackId;
  title: L;
  minutes: number;       // reading time
  level: 'beginner' | 'intermediate' | 'advanced';
  summary: L;            // one sentence
  body: L;
  tryIt?: string;        // an English prompt the learner can open in Studio (may use {{variables}})
  quiz?: Quiz[];         // 2-3 questions
  updated: string;       // 'YYYY-MM' the facts were checked
  sources?: string[];    // official URLs used to check facts
}

export type TemplateCat = 'writing' | 'coding' | 'study' | 'business' | 'marketing' | 'media' | 'data' | 'urdu' | 'agents' | 'career' | 'daily';

export interface Template {
  id: string;            // kebab-case unique
  cat: TemplateCat;
  title: L;
  desc: L;
  /** The prompt in the 5-block shape. Every block is plain English text and may use {{variable}} slots. */
  role?: string; task: string; context?: string; examples?: string; format?: string;
  tags: string[];
  /** Where it came from: 'Vynoriq' for our own; for reused prompts the project + licence, e.g. 'prompts.chat (CC0)'. */
  source: string;
}
