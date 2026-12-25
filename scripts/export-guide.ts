// Writes the Academy as Markdown into guide/ so the whole guide can be read on GitHub without the app.
// Run: npm run guide
import { mkdirSync, writeFileSync } from 'fs';
import { TRACKS, LESSONS, TEMPLATES, CATS } from '../src/content';

const out = process.argv[2] || 'guide';
const fix = (s: string) => s.replace(/^!> ?(.*)$/gm, '> **Warning:** $1').replace(/^> (?!\*\*Warning)(.*)$/gm, '> **Tip:** $1');
for (const lang of ['en', 'ur'] as const) {
  const dir = `${out}/${lang === 'en' ? 'english' : 'roman-urdu'}`; mkdirSync(dir, { recursive: true });
  const idx: string[] = [`# ${lang === 'en' ? 'Vynoriq Promita – AI guide' : 'Vynoriq Promita – AI guide (Roman Urdu)'}`, '', lang === 'en' ? 'Every lesson from the app, as plain pages. Facts were checked in the month shown on each page.' : 'App ke tamaam lessons, saada pages ki shakal mein. Har page par likha mahina wo hai jab facts check kiye gaye.', ''];
  TRACKS.forEach((tr, ti) => {
    const ls = LESSONS.filter((l) => l.track === tr.id);
    idx.push(`## ${ti + 1}. ${tr.title[lang]}`, '', tr.blurb[lang], '');
    ls.forEach((l, i) => {
      const file = `${String(ti + 1).padStart(2, '0')}-${String(i + 1).padStart(2, '0')}-${l.id}.md`;
      idx.push(`${i + 1}. [${l.title[lang]}](${file}) · ${l.minutes} min`);
      const quiz = (l.quiz ?? []).map((q, qi) => `${qi + 1}. ${q.q[lang]}\n${q.options.map((o, oi) => `   - ${oi === q.answer ? '**' + o[lang] + '** ✓' : o[lang]}`).join('\n')}\n   - ${q.why[lang]}`).join('\n');
      writeFileSync(`${dir}/${file}`, [`# ${l.title[lang]}`, '', `*${tr.title[lang]} · ${l.level} · ${l.minutes} min · checked ${l.updated}*`, '', `**${l.summary[lang]}**`, '', fix(l.body[lang]), '',
        l.tryIt ? `## ${lang === 'en' ? 'Try it' : 'Try karein'}\n\n\`\`\`\n${l.tryIt}\n\`\`\`\n` : '', quiz ? `## Quiz\n\n${quiz}\n` : '', l.sources?.length ? `## Sources\n\n${l.sources.map((s) => `- ${s}`).join('\n')}\n` : ''].join('\n'));
    });
    idx.push('');
  });
  writeFileSync(`${dir}/README.md`, idx.join('\n'));
}
const t: string[] = ['# Prompt templates', '', `${TEMPLATES.length} ready prompts in the five-block shape (role, task, context, examples, format). Fill the {{variables}}.`, ''];
for (const c of CATS) {
  t.push(`## ${c.title.en}`, '');
  for (const x of TEMPLATES.filter((y) => y.cat === c.id)) t.push(`### ${x.title.en}`, '', x.desc.en, '', '```', [x.role, x.task, x.context && 'Context: ' + x.context, x.examples && 'Example: ' + x.examples, x.format && 'Format: ' + x.format].filter(Boolean).join('\n\n'), '```', '');
}
writeFileSync(`${out}/templates.md`, t.join('\n'));
console.log(`guide written: ${LESSONS.length} lessons x 2 languages, ${TEMPLATES.length} templates`);
