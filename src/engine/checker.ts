/* Offline prompt checker. Rules come from the public prompt guides of Anthropic, OpenAI and Google: say who the AI
 * is, give one clear task, give context, show an example, say the output format and length, avoid vague words.
 * Each rule has points; the score is the share of points earned. Text is English + Roman Urdu. */
import type { L } from '../content/types';
import { BLOCKS, type BlockKey } from './prompt';
import { FILLERS } from './cleaner';
import { countExact } from './tokens';

export type Level = 'ok' | 'warn' | 'bad';
export interface Finding { id: string; level: Level; points: number; earned: number; label: L; fix?: L; block?: BlockKey }
export interface Report { score: number; grade: L; findings: Finding[] }

const VAGUE = ['good', 'nice', 'better', 'best', 'some', 'stuff', 'things', 'etc', 'interesting', 'professional', 'engaging', 'amazing', 'awesome', 'proper', 'appropriate', 'various', 'a few', 'a bit', 'short', 'long', 'detailed', 'simple'];
const TASK_VERBS = /\b(write|create|make|draft|summari[sz]e|explain|list|translate|rewrite|fix|review|analy[sz]e|compare|plan|generate|design|classify|extract|convert|answer|suggest|find|build|describe|outline|edit|improve|check|teach|calculate|format|reply|respond|turn|give|tell|show|help|likho|banao|batao|samjhao)\b/i;
const FORMAT_HINT = /\b(bullet|list|table|json|markdown|csv|paragraph|steps?|numbered|heading|headings|words?|sentences?|lines?|characters?|under \d+|max(imum)?|at most|no more than|format|tone|style|plain text|code block|yaml|xml|email|subject line|title)\b/i;
const LENGTH_HINT = /\b(\d+\s*(words?|sentences?|lines?|bullets?|points?|paragraphs?|characters?|items?|tweets?|seconds?|minutes?|pages?)|under \d+|at most|no more than|max(imum)?|short|brief|one (line|sentence|paragraph))\b/i;
const AUDIENCE = /\b(for (a |an |my |the )?(beginner|kid|child|student|customer|client|boss|team|reader|audience|developer|manager|teacher|parent|friend|user|buyer|viewer)s?|audience|reader|aimed at|target)\b/i;
const MULTI = /\b(and also|also,|additionally|plus,|as well as|then also)\b/gi;

const T = (en: string, ur: string): L => ({ en, ur });

export function check(blocks: Record<BlockKey, string>): Report {
  const all = BLOCKS.map((k) => blocks[k]).join('\n');
  const f: Finding[] = [];
  const add = (id: string, ok: boolean | Level, points: number, label: L, fix?: L, block?: BlockKey, partial = 0.5) => {
    const level: Level = typeof ok === 'string' ? ok : ok ? 'ok' : 'bad';
    f.push({ id, level, points, earned: level === 'ok' ? points : level === 'warn' ? Math.round(points * partial) : 0, label, fix: level === 'ok' ? undefined : fix, block });
  };
  const words = (s: string) => (s.match(/\S+/g) ?? []).length;
  const { role, task, context, examples, format } = blocks;

  if (!all.trim()) return { score: 0, grade: T('Empty', 'Khali'), findings: [{ id: 'empty', level: 'bad', points: 1, earned: 0, label: T('The prompt is empty.', 'Prompt khali hai.'), fix: T('Start with the Task block: what should the AI do?', 'Task block se shuru karein: AI ko kya karna hai?'), block: 'task' }] };

  // 1. role
  add('role', role.trim() ? (words(role) >= 4 ? 'ok' : 'warn') : 'bad', 10,
    role.trim() ? T('A role is set.', 'Role diya gaya hai.') : T('No role: the AI does not know who to be.', 'Role nahi: AI ko pata nahi wo kaun ban kar jawab de.'),
    T('Add one line like "You are an experienced teacher who explains with simple examples."', 'Aik line likhein, jaise "You are an experienced teacher who explains with simple examples."'), 'role');

  // 2. task present + verb
  const hasVerb = TASK_VERBS.test(task);
  add('task', task.trim() ? (hasVerb && words(task) >= 8 ? 'ok' : 'warn') : 'bad', 22,
    task.trim() ? (hasVerb ? (words(task) >= 8 ? T('The task says clearly what to do.', 'Task saaf batata hai kya karna hai.') : T('The task is very short. Say more exactly what you want.', 'Task bohat chhota hai. Zara tafseel se likhein kya chahiye.')) : T('The task has no clear action word.', 'Task mein saaf action word nahi.')) : T('No task: say exactly what you want.', 'Task nahi: saaf likhein aapko kya chahiye.'),
    T('Start the task with a verb: Write, Explain, List, Fix, Compare…', 'Task ko verb se shuru karein: Write, Explain, List, Fix, Compare…'), 'task');

  // 3. one job
  const multi = (task.match(MULTI) ?? []).length + Math.max(0, (task.match(/\?/g) ?? []).length - 1);
  add('one-job', multi === 0 ? 'ok' : multi === 1 ? 'warn' : 'bad', 8,
    multi === 0 ? T('One clear job.', 'Aik hi saaf kaam.') : T('Many jobs in one task.', 'Aik task mein kai kaam.'),
    T('Split big jobs into steps or separate prompts (prompt chaining).', 'Bara kaam steps mein ya alag prompts mein torain (prompt chaining).'), 'task');

  // 4. context
  const cw = words(context);
  add('context', cw >= 12 ? 'ok' : cw > 0 ? 'warn' : 'bad', 16,
    cw >= 12 ? T('Context is given.', 'Context diya gaya hai.') : cw > 0 ? T('Context is very short.', 'Context bohat chhota hai.') : T('No context: who is it for, why, what facts?', 'Context nahi: kis ke liye, kyun, kaun se facts?'),
    T('Add the facts the AI needs: who it is for, the goal, names, numbers, the text to use.', 'Zaroori facts likhein: kis ke liye, maqsad, naam, numbers, jis text par kaam karna hai.'), 'context');

  // 5. audience
  add('audience', AUDIENCE.test(all) ? 'ok' : 'warn', 6, AUDIENCE.test(all) ? T('The reader is named.', 'Parhne wala bataya gaya hai.') : T('Who will read the answer is not said.', 'Jawab kaun parhega, ye nahi bataya.'),
    T('Say the audience: "for a beginner", "for my customer", "for a 10-year-old".', 'Audience batayein: "for a beginner", "for my customer", "for a 10-year-old".'), 'context', 0.3);

  // 6. examples
  add('examples', examples.trim() ? 'ok' : 'warn', 12, examples.trim() ? T('An example is given.', 'Example diya gaya hai.') : T('No example of a good answer.', 'Achhe jawab ka koi example nahi.'),
    T('Paste one short example of the answer you like. The AI copies its style.', 'Pasand ke jawab ka aik chhota example dein. AI uska style follow karta hai.'), 'examples', 0.25);

  // 7. format
  const fmtOk = FORMAT_HINT.test(format) || FORMAT_HINT.test(task);
  add('format', format.trim() ? (fmtOk ? 'ok' : 'warn') : fmtOk ? 'warn' : 'bad', 12,
    format.trim() || fmtOk ? T('The answer shape is described.', 'Jawab ki shakal batayi gayi hai.') : T('No output format.', 'Output format nahi diya.'),
    T('Say the shape: "5 bullet points", "a table with 3 columns", "JSON", "plain text, no headings".', 'Shakal batayein: "5 bullet points", "3 columns ki table", "JSON", "plain text, no headings".'), 'format');

  // 8. length
  add('length', LENGTH_HINT.test(all) ? 'ok' : 'warn', 6, LENGTH_HINT.test(all) ? T('A length limit is set.', 'Lambai ki had di gayi hai.') : T('No length limit (long answers cost more tokens).', 'Lambai ki had nahi (lambe jawab mein zyada tokens lagte hain).'),
    T('Add a limit: "under 120 words", "max 5 bullets".', 'Had likhein: "under 120 words", "max 5 bullets".'), 'format', 0.3);

  // 9. vague words
  const lower = ' ' + all.toLowerCase().replace(/[^a-z\s-]/g, ' ') + ' ';
  const vague = VAGUE.filter((w) => lower.includes(' ' + w + ' '));
  add('vague', vague.length === 0 ? 'ok' : vague.length <= 2 ? 'warn' : 'bad', 5,
    vague.length ? T(`Vague words: ${vague.slice(0, 5).map((w) => '"' + w + '"').join(', ')}.`, `Mubham alfaaz: ${vague.slice(0, 5).map((w) => '"' + w + '"').join(', ')}.`) : T('No vague words.', 'Koi mubham lafz nahi.'),
    T('Replace them with something you can measure: not "short" but "under 80 words"; not "professional" but "formal, no slang".', 'Inhein naapne wali baat se badlein: "short" ki jagah "under 80 words"; "professional" ki jagah "formal, no slang".'));

  // 10. filler
  let fill = 0; for (const [re] of FILLERS) fill += (all.match(new RegExp(re.source, 'gi')) ?? []).length;
  add('filler', fill === 0 ? 'ok' : fill <= 2 ? 'warn' : 'bad', 3, fill ? T(`${fill} filler phrase(s) like "please could you".`, `${fill} faltu phrase jaise "please could you".`) : T('No filler words.', 'Koi faltu alfaaz nahi.'),
    T('Use the cleaner in Tokens to remove them. The AI does not need them.', 'Tokens screen ka cleaner chalayein. AI ko inki zaroorat nahi.'));

  // 11. negative-only instructions
  const nots = (all.match(/\b(don'?t|do not|never|avoid|no)\b/gi) ?? []).length;
  add('positive', nots <= 3 ? 'ok' : 'warn', 3, nots <= 3 ? T('Rules are mostly positive.', 'Rules zyada tar positive hain.') : T('Many "don\'t" rules.', 'Bohat saare "don\'t" rules.'),
    T('Say what TO do: "write in plain text" works better than a long list of "don\'t use…".', 'Batayein kya KARNA hai: "write in plain text" lambi "don\'t use…" list se behtar hai.'));

  // 12. size
  const tok = countExact(all);
  add('size', tok <= 2500 ? 'ok' : tok <= 8000 ? 'warn' : 'bad', 3, tok <= 2500 ? T('Prompt size is fine.', 'Prompt ka size theek hai.') : T(`Long prompt (${tok.toLocaleString()} tokens).`, `Lamba prompt (${tok.toLocaleString()} tokens).`),
    T('Put big documents in a Project or file, and keep only the needed parts.', 'Bari files Project mein rakhein, sirf zaroori hissa dein.'));

  // 13. unfilled variables
  const empty = (all.match(/\{\{\s*\w+\s*\}\}/g) ?? []).length;
  if (empty) add('vars', 'warn', 0, T(`${empty} variable(s) still empty, like {{name}}.`, `${empty} variable abhi khali hain, jaise {{name}}.`), T('Fill them in the Variables box before you copy.', 'Copy se pehle Variables box mein bhar dein.'));

  const total = f.reduce((a, x) => a + x.points, 0), got = f.reduce((a, x) => a + x.earned, 0);
  const score = total ? Math.round((got / total) * 100) : 0;
  const grade = score >= 85 ? T('Excellent', 'Zabardast') : score >= 70 ? T('Good', 'Achha') : score >= 50 ? T('Needs work', 'Behtar ho sakta hai') : T('Weak', 'Kamzor');
  f.sort((a, b) => (a.level === b.level ? b.points - a.points : a.level === 'bad' ? -1 : b.level === 'bad' ? 1 : a.level === 'warn' ? -1 : 1));
  return { score, grade, findings: f };
}

/** Offline "fix": adds the missing blocks as fill-in lines so the user sees what to write. Never invents facts. */
export function quickFix(blocks: Record<BlockKey, string>): Record<BlockKey, string> {
  const b = { ...blocks };
  if (!b.role.trim()) b.role = 'You are an expert {{expert_type}} who explains clearly and simply.';
  if (b.task.trim() && !TASK_VERBS.test(b.task)) b.task = 'Write ' + b.task.trim().replace(/^[A-Z]/, (c) => c.toLowerCase());
  if (!b.context.trim()) b.context = 'Audience: {{audience}}\nGoal: {{goal}}\nKey facts: {{facts}}';
  if (!b.format.trim()) b.format = 'Answer in {{format}} (for example 5 bullet points), under {{word_limit}} words.';
  return b;
}
