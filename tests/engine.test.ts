import { clean } from '../src/engine/cleaner';
import { check, quickFix } from '../src/engine/checker';
import { parse, render, emptyDoc, varsIn, fill } from '../src/engine/prompt';
import { cost, DEFAULT_PRICES } from '../src/engine/pricing';
import { countExact, stats } from '../src/engine/tokens';
import { parseImproved } from '../src/engine/ai';
import { LESSONS, TEMPLATES, TRACKS } from '../src/content';
import { md } from '../src/ui/dom';

describe('cleaner', () => {
  it('removes filler, repeats, spaces and keeps meaning', () => {
    const r = clean('  Could you please kindly write a summary?  Thank you so much!\n\n\n\nKeep every number.\nKeep every number.\n');
    expect(r.text).toBe('Write a summary?\n\nKeep every number.');
    expect(r.changes.map((c) => c.key)).toEqual(expect.arrayContaining(['filler', 'repeats', 'blank']));
  });
  it('turns smart quotes into plain ones', () => { expect(clean('“Hi” – ok…').text).toBe('"Hi" - ok...'); });
  it('leaves a clean prompt alone', () => { const s = 'Write 5 bullet points about solar panels for a beginner.'; expect(clean(s).text).toBe(s); });
  it('saves tokens', () => { const a = 'I would like you to please write, in order to help me, a list.'; expect(countExact(clean(a).text)).toBeLessThan(countExact(a)); });
});

describe('checker', () => {
  it('scores an empty prompt 0', () => { expect(check(emptyDoc().blocks).score).toBe(0); });
  it('scores a weak prompt low and a full prompt high', () => {
    const weak = check(parse('write a good post about my bakery')).score;
    const strong = check({ role: 'You are a social media writer for a small bakery.', task: 'Write one Instagram caption that announces our new chocolate cake.', context: 'The bakery is in Lahore. Readers are families and students. The cake costs Rs 1,200 and is sold from Friday.', examples: 'Fresh from the oven: our soft milk bread is back!', format: 'Under 40 words, 2 emojis, end with a question.' }).score;
    expect(weak).toBeLessThan(40); expect(strong).toBeGreaterThanOrEqual(85);
  });
  it('flags vague words and missing format', () => {
    const r = check({ role: '', task: 'Write a nice short email', context: '', examples: '', format: '' });
    expect(r.findings.find((f) => f.id === 'vague')!.level).not.toBe('ok');
    expect(r.findings.find((f) => f.id === 'role')!.level).toBe('bad');
  });
  it('quickFix fills the gaps with variables, never facts', () => {
    const b = quickFix({ role: '', task: 'a poem', context: '', examples: '', format: '' });
    expect(b.task).toMatch(/^Write a poem/); expect(varsIn(b.context).length).toBeGreaterThan(0);
  });
});

describe('prompt', () => {
  const d = emptyDoc(); d.blocks = { role: 'You are a tutor.', task: 'Explain {{topic}}.', context: 'For a beginner.', examples: '', format: '3 bullets.' };
  it('renders Claude style with XML tags', () => { expect(render(d, 'claude')).toBe('You are a tutor.\n\n<task>\nExplain {{topic}}.\n</task>\n\n<context>\nFor a beginner.\n</context>\n\n<output_format>\n3 bullets.\n</output_format>'); });
  it('renders markdown style and fills variables', () => { expect(render(d, 'chatgpt', { topic: 'tokens' })).toContain('## Task\nExplain tokens.'); });
  it('parses XML, headings and labels back into blocks', () => {
    expect(parse(render(d, 'claude')).task).toBe('Explain {{topic}}.');
    const p = parse('Role: You are a chef.\nTask: Give me a recipe.\nFormat: 5 steps');
    expect(p.role).toBe('You are a chef.'); expect(p.task).toBe('Give me a recipe.'); expect(p.format).toBe('5 steps');
    const m = parse(render(d, 'gemini')); expect(m.context).toBe('For a beginner.');
    const plain = parse('You are a coach. Make me a 4-week plan.'); expect(plain.role).toBe('You are a coach.'); expect(plain.task).toBe('Make me a 4-week plan.');
  });
  it('finds and fills variables', () => { expect(varsIn('{{a}} and {{ b_2 }} and {{a}}')).toEqual(['a', 'b_2']); expect(fill('Hi {{name}}', { name: 'Sara' })).toBe('Hi Sara'); });
});

describe('pricing and tokens', () => {
  const sonnet = DEFAULT_PRICES.find((p) => p.id === 'claude-sonnet-5-6')!;
  it('computes cost per million tokens', () => { expect(cost(sonnet, { inTok: 1_000_000, outTok: 0, runs: 1 })).toBeCloseTo(2); expect(cost(sonnet, { inTok: 0, outTok: 1_000_000, runs: 1 })).toBeCloseTo(10); });
  it('applies batch and cache discounts', () => { expect(cost(sonnet, { inTok: 1e6, outTok: 1e6, runs: 1, batch: true })).toBeCloseTo(6); expect(cost(sonnet, { inTok: 1e6, outTok: 0, runs: 1, cachedShare: 1 })).toBeCloseTo(0.1); });
  it('counts tokens', () => { expect(countExact('hello world')).toBe(2); const s = stats('one two three'); expect(s.words).toBe(3); expect(s.tokens.claude).toBeGreaterThanOrEqual(s.tokens.openai); });
});

describe('AI answer parsing', () => {
  it('reads JSON even with extra text', () => { const r = parseImproved('Here:\n{"role":"R","task":"T","context":"","examples":"","format":"F","why":["a"]}'); expect(r?.blocks.task).toBe('T'); expect(r?.why).toEqual(['a']); });
  it('rejects bad answers', () => { expect(parseImproved('no json')).toBeNull(); expect(parseImproved('{"role":"x"}')).toBeNull(); });
});

describe('content', () => {
  it('has unique ids and valid tracks', () => {
    const ids = LESSONS.map((l) => l.id); expect(new Set(ids).size).toBe(ids.length);
    const tids = TEMPLATES.map((t) => t.id); expect(new Set(tids).size).toBe(tids.length);
    for (const l of LESSONS) expect(TRACKS.some((t) => t.id === l.track)).toBe(true);
    for (const tr of TRACKS) expect(LESSONS.filter((l) => l.track === tr.id).length).toBeGreaterThan(0);
  });
  it('every lesson has both languages and valid quizzes', () => {
    for (const l of LESSONS) {
      expect(l.title.en && l.title.ur && l.body.en.length > 200 && l.body.ur.length > 200, l.id).toBeTruthy();
      for (const q of l.quiz ?? []) { expect(q.answer, l.id).toBeGreaterThanOrEqual(0); expect(q.answer, l.id).toBeLessThan(q.options.length); }
    }
  });
  it('has no banned words and no Urdu script or Devanagari', () => {
    const all = JSON.stringify([LESSONS, TEMPLATES]);
    expect(all.toLowerCase()).not.toContain(['du', 'bai'].join('')); expect(all).not.toMatch(/[\u0600-\u06ff\u0900-\u097f]/);
  });
  it('renders lesson markdown without raw HTML', () => {
    for (const l of LESSONS) { const out = md(l.body.en); expect(out, l.id).not.toMatch(/<script|<img|onerror/i); }
    expect(md('<b>x</b> **y**')).toBe('<p>&lt;b&gt;x&lt;/b&gt; <b>y</b></p>');
  });
});
