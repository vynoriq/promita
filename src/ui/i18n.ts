/* Interface words in English and Roman Urdu. Lesson and template text carries its own two languages. */
import type { L } from '../content/types';
import { settings } from './store';

const S = {
  home: ['Home', 'Home'], studio: ['Studio', 'Studio'], templates: ['Templates', 'Templates'], checker: ['Checker', 'Checker'], tokens: ['Tokens', 'Tokens'],
  academy: ['Academy', 'Academy'], setup: ['Setup', 'Setup'], library: ['Library', 'Library'], settings: ['Preferences', 'Preferences'],
  search: ['Search', 'Talash'], searchAll: ['Search prompts, templates and lessons…', 'Prompts, templates aur lessons talash karein…'],
  newPrompt: ['New prompt', 'Naya prompt'], copy: ['Copy prompt', 'Prompt copy'], copied: ['Copied', 'Copy ho gaya'], save: ['Save', 'Save'], saved: ['Saved', 'Save ho gaya'],
  role: ['Role', 'Role'], task: ['Task', 'Task'], context: ['Context', 'Context'], examples: ['Examples', 'Examples'], format: ['Output format', 'Output format'],
  roleQ: ['Who should the AI be?', 'AI kaun ban kar jawab de?'], taskQ: ['What exactly should it do?', 'Isay bilkul kya karna hai?'], contextQ: ['What does it need to know?', 'Isay kya jaanna zaroori hai?'],
  examplesQ: ['Show one good answer (optional)', 'Aik achha jawab dikhayein (zaroori nahi)'], formatQ: ['How should the answer look?', 'Jawab kis shakal mein ho?'],
  rolePh: ['You are an experienced… who…', 'You are an experienced… who…'], taskPh: ['Write / Explain / List / Fix … (one clear job)', 'Write / Explain / List / Fix … (aik saaf kaam)'],
  contextPh: ['Audience, goal, facts, the text to work on. Use {{variables}} for parts you change.', 'Audience, maqsad, facts, jis text par kaam ho. Badalne wali cheezon ke liye {{variables}}.'],
  examplesPh: ['Paste a short example of an answer you like.', 'Pasand ke jawab ka chhota example paste karein.'], formatPh: ['e.g. 5 bullet points, under 120 words, plain text.', 'Jaise: 5 bullet points, 120 words se kam, plain text.'],
  variables: ['Variables', 'Variables'], finalPrompt: ['Final prompt', 'Final prompt'], score: ['Prompt score', 'Prompt score'], improveAI: ['Improve with AI', 'AI se behtar karein'], fixOffline: ['Fill gaps', 'Kami poori karein'],
  testRun: ['Test run', 'Test chalayein'], compare: ['Compare A/B', 'A/B muqabla'], history: ['History', 'History'], export: ['Export', 'Export'], import: ['Import', 'Import'], delete: ['Delete', 'Delete'],
  openIn: ['Open in', 'Kholein'], useTemplate: ['Use this template', 'Ye template use karein'], startLesson: ['Start', 'Shuru'], continue: ['Continue', 'Jaari rakhein'],
  done: ['Done', 'Mukammal'], markDone: ['Mark as done', 'Mukammal mark karein'], next: ['Next lesson', 'Agla lesson'], prev: ['Previous', 'Pichhla'], tryStudio: ['Try it in Studio', 'Studio mein try karein'],
  quiz: ['Quick quiz', 'Chhota quiz'], correct: ['Correct!', 'Sahi!'], wrong: ['Not quite.', 'Theek nahi.'], minutes: ['min', 'min'], lessons: ['lessons', 'lessons'],
  beginner: ['Beginner', 'Beginner'], intermediate: ['Intermediate', 'Intermediate'], advanced: ['Advanced', 'Advanced'],
  counter: ['Token counter', 'Token counter'], cleaner: ['Prompt cleaner', 'Prompt cleaner'], cost: ['Cost calculator', 'Kharcha calculator'],
  pasteHere: ['Paste your prompt or any text here…', 'Apna prompt ya koi bhi text yahan paste karein…'], cleaned: ['Cleaned', 'Saaf kiya hua'], tokensSaved: ['tokens saved', 'tokens bache'],
  words: ['words', 'words'], chars: ['characters', 'characters'], estimate: ['estimate', 'andaza'], exact: ['exact', 'bilkul sahi'],
  language: ['Language', 'Zabaan'], theme: ['Theme', 'Theme'], dark: ['Dark', 'Dark'], light: ['Light', 'Light'], system: ['System', 'System'],
  apiKeys: ['Your own AI keys', 'Apni AI keys'], keySaved: ['Key saved', 'Key save ho gayi'], getKey: ['Get a key', 'Key hasil karein'], model: ['Model', 'Model'], chooseModel: ['Load models', 'Models load karein'],
  noKey: ['Add your API key in Settings to use AI. Everything else works without it.', 'AI ke liye Settings mein apni API key daalein. Baaqi sab key ke baghair chalta hai.'],
  privacy: ['Keys stay on this PC, encrypted by Windows. Prompts go only to the AI you choose. Nothing goes to Vynoriq.', 'Keys isi PC par Windows ki encryption ke saath rehti hain. Prompts sirf aapke chune hue AI ko jaate hain. Vynoriq ko kuch nahi jaata.'],
  free: ['Free and open source', 'Free aur open source'], all: ['All', 'Sab'], myPrompts: ['My prompts', 'Mere prompts'], empty: ['Nothing here yet.', 'Abhi yahan kuch nahi.'],
  welcomeT: ['Welcome to Vynoriq Promita', 'Vynoriq Promita mein khush aamdeed'],
  welcomeB: ['Learn AI step by step, write better prompts, and spend fewer tokens. Free, open source, and it works offline.', 'AI qadam ba qadam seekhein, behtar prompts likhein aur kam tokens kharch karein. Free, open source, aur offline bhi chalta hai.'],
  updates: ['Updates', 'Updates'], checkUpdates: ['Check for updates', 'Updates check karein'], about: ['About', 'Baare mein'],
  yourProgress: ['Your progress', 'Aapki progress'], quickStart: ['Quick start', 'Jaldi shuru karein'], popular: ['Popular templates', 'Mashhoor templates'],
  answer: ['Answer', 'Jawab'], running: ['Working…', 'Kaam ho raha hai…'], apply: ['Use this version', 'Ye version use karein'], cancel: ['Cancel', 'Cancel'],
  title: ['Title', 'Unwaan'], folder: ['Folder', 'Folder'], rename: ['Rename', 'Naam badlein'], duplicate: ['Duplicate', 'Copy banayein'],
  style: ['Write for', 'Kis ke liye'], plain: ['Plain', 'Saada'], perRun: ['per run', 'fi run'], runs: ['Runs', 'Runs'], outTokens: ['Answer tokens', 'Jawab ke tokens'],
  cacheShare: ['Part read from cache', 'Cache se parha hissa'], batch: ['Batch (50% off)', 'Batch (50% kam)'], prices: ['Prices', 'Qeematein'], checked: ['checked', 'check ki gayin'],
  setupT: ['Set up your AI tools', 'Apne AI tools set karein'], setupB: ['Pick a tool. Each guide goes step by step, from account to first good answer.', 'Aik tool chunein. Har guide account se pehle achhe jawab tak qadam ba qadam hai.'],
  checkerT: ['Prompt checker', 'Prompt checker'], checkerB: ['Paste any prompt. See its score, what is missing and how to fix it.', 'Koi bhi prompt paste karein. Score, kami aur theek karne ka tareeqa dekhein.'],
  openStudio: ['Open in Studio', 'Studio mein kholein'], fixes: ['What to fix', 'Kya theek karein'],
} as const;

export type Key = keyof typeof S;
export const t = (k: Key): string => S[k][settings.lang === 'ur' ? 1 : 0];
export const tl = (l: L | undefined): string => (l ? (settings.lang === 'ur' ? l.ur || l.en : l.en || l.ur) : '');
