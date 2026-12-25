/* Prompt cleaner. The first four clean-ups are the same as the Vynoriq "Prompt Cleaner" web tool; the rest are
 * new: filler phrases, repeated lines and repeated sentences. Each clean-up is reported, so the user sees what changed. */
export interface CleanOpts { spaces: boolean; blank: boolean; quotes: boolean; markdown: boolean; filler: boolean; repeats: boolean }
export const DEFAULT_CLEAN: CleanOpts = { spaces: true, blank: true, quotes: true, markdown: false, filler: true, repeats: true };

/** Polite or empty phrases that add tokens but no meaning. Matched case-insensitively at word boundaries. */
export const FILLERS: [RegExp, string][] = [
  [/\b(could|can|would) you (please )?(kindly )?/gi, ''],
  [/\bI would (really )?like you to\b\s*/gi, ''],
  [/\bI want you to\b\s*/gi, ''],
  [/\bplease (kindly )?/gi, ''],
  [/\bkindly\s+/gi, ''],
  [/\bif (it'?s|it is) (not too much trouble|possible),?\s*/gi, ''],
  [/\b(thank you|thanks)( so much| a lot)?( in advance)?[.!]*/gi, ''],
  [/\bbasically,?\s*/gi, ''],
  [/\bactually,?\s*/gi, ''],
  [/\bjust\s+(?=(write|make|give|tell|create|list|explain|fix|add)\b)/gi, ''],
  [/\bin order to\b/gi, 'to'],
  [/\bdue to the fact that\b/gi, 'because'],
  [/\bat this point in time\b/gi, 'now'],
  [/\bfor the purpose of\b/gi, 'for'],
  [/\bmake sure that you\b/gi, ''],
  [/\bit is (very )?important (that|to note that)\s*/gi, ''],
  [/\bas an AI( language model)?,?\s*/gi, ''],
];

export interface CleanResult { text: string; changes: { key: keyof CleanOpts; count: number }[] }

function apply(s: string, re: RegExp, to: string, tally: { n: number }): string {
  return s.replace(re, (...m) => { tally.n++; return typeof to === 'string' ? to.replace(/\$(\d)/g, (_x, d) => String(m[+d] ?? '')) : to; });
}

export function clean(src: string, o: CleanOpts = DEFAULT_CLEAN): CleanResult {
  const changes: CleanResult['changes'] = [];
  const run = (key: keyof CleanOpts, f: (s: string, t: { n: number }) => string) => { const t = { n: 0 }; s = f(s, t); if (t.n) changes.push({ key, count: t.n }); };
  let s = src.replace(/\r\n?/g, '\n').replace(/[\u200b-\u200d\u2060\ufeff]/g, '').replace(/\u00a0/g, ' ');
  if (o.quotes) run('quotes', (x, t) => apply(apply(apply(apply(x, /[‘’]/g, "'", t), /[“”]/g, '"', t), /[–—]/g, '-', t), /…/g, '...', t));
  if (o.markdown) run('markdown', (x, t) => apply(apply(apply(apply(x, /^#{1,6}\s+/gm, '', t), /(\*\*|__)(.+?)\1/g, '$2', t), /(^|[^*])\*(?!\s)([^*\n]+?)\*(?!\*)/g, '$1$2', t), /`([^`\n]+)`/g, '$1', t));
  if (o.filler) run('filler', (x, t) => {
    for (const [re, to] of FILLERS) x = apply(x, re, to, t);
    // capitalise a sentence start that lost its first words
    return x.replace(/(^|[.!?]\s+|\n)([a-z])/g, (_m, a: string, b: string) => a + b.toUpperCase());
  });
  if (o.repeats) run('repeats', (x, t) => {
    const seen = new Set<string>();
    const lines = x.split('\n').filter((l) => { const k = l.trim().toLowerCase().replace(/\s+/g, ' '); if (k.length < 12) return true; if (seen.has(k)) { t.n++; return false; } seen.add(k); return true; });
    return lines.join('\n').replace(/([^.!?\n]{12,}[.!?])(\s+\1)+/g, (m, a: string) => { t.n++; return a; });
  });
  if (o.spaces) run('spaces', (x, t) => apply(apply(x, /[ \t]{2,}/g, ' ', t), /[ \t]+\n|\n[ \t]+(?=\S)/g, '\n', t));
  if (o.blank) run('blank', (x, t) => apply(x, /\n{3,}/g, '\n\n', t));
  s = s.replace(/ +([,.;:!?])/g, '$1').trim();
  if (o.filler) s = s.replace(/(^|\n[ \t]*)([a-z])/g, (_m, a: string, b: string) => a + b.toUpperCase());
  return { text: s, changes };
}
