// UI smoke test in a fake browser: every screen draws, and the main buttons work.
import { mount, go } from '../src/ui/app';
import { allDocs, settings } from '../src/ui/store';
import { LESSONS, TEMPLATES } from '../src/content';
import { openSearch } from '../src/ui/screens/search';

const $ = (s: string) => document.querySelector(s) as HTMLElement | null;
const $$ = (s: string) => [...document.querySelectorAll(s)] as HTMLElement[];
const btn = (text: string) => $$('button').find((b) => b.textContent?.trim().includes(text));

beforeAll(() => {
  Object.defineProperty(navigator, 'clipboard', { value: { writeText: async () => {} }, configurable: true });
  window.matchMedia = window.matchMedia || ((() => ({ matches: true, addEventListener() {}, removeEventListener() {} })) as any);
  document.body.innerHTML = '<div id="root"></div>';
  mount(document.getElementById('root')!);
});

describe('screens', () => {
  for (const r of ['home', 'studio', 'templates', 'checker', 'tokens', 'academy', 'setup', 'library', 'settings'] as const) {
    it(`draws ${r}`, () => { go(r); expect($('main')!.children.length).toBeGreaterThan(0); expect($('main')!.textContent!.length).toBeGreaterThan(50); });
  }
});

describe('studio', () => {
  it('typing updates the final prompt and the score', () => {
    go('studio');
    const tas = $$('.bta') as HTMLTextAreaElement[];
    tas[1]!.value = 'Write 5 bullet points about saving water at home for children aged 8.'; tas[1]!.dispatchEvent(new Event('input'));
    expect($('.prev')!.textContent).toContain('saving water');
    expect(Number($('.ring b')!.textContent)).toBeGreaterThan(20);
  });
  it('variables appear and fill the preview', () => {
    const tas = $$('.bta') as HTMLTextAreaElement[];
    tas[2]!.value = 'The school is {{school_name}}.'; tas[2]!.dispatchEvent(new Event('input'));
    const v = $('.vars input') as HTMLInputElement; expect(v).toBeTruthy();
    v.value = 'Beaconhouse'; v.dispatchEvent(new Event('input'));
    expect($('.prev')!.textContent).toContain('Beaconhouse');
  });
  it('fill gaps adds a role', () => { btn(settings.lang === 'ur' ? 'Kami' : 'Fill gaps')!.click(); expect(($$('.bta')[0] as HTMLTextAreaElement).value).toMatch(/You are/); });
  it('style switch changes the output', () => { btn('ChatGPT')!.click(); expect($('.prev')!.textContent).toContain('## Task'); btn('Claude')!.click(); expect($('.prev')!.textContent).toContain('<task>'); });
  it('new prompt makes a new doc', () => { const n = allDocs().length; btn('New prompt')!.click(); expect(allDocs().length).toBe(n + 1); });
});

describe('templates, academy, search', () => {
  it('opens a template in studio', () => {
    go('templates'); expect($$('.tcard').length).toBe(TEMPLATES.length);
    $$('.tcard')[0]!.click(); btn('Use this template')!.click();
    expect(location.hash).toMatch(/^#studio\//); expect(($$('.bta')[1] as HTMLTextAreaElement).value).toBe(TEMPLATES[0]!.task);
  });
  it('filters templates by category', () => { go('templates', 'coding'); expect($$('.tcard').length).toBe(TEMPLATES.filter((t) => t.cat === 'coding').length); });
  it('shows a lesson with quiz and marks it done', () => {
    const l = LESSONS.find((x) => x.quiz?.length)!; go('academy', l.id);
    expect($('.lesson')!.innerHTML.length).toBeGreaterThan(200);
    const q = $$('.qo')[l.quiz![0]!.answer]!; q.click(); expect(q.classList.contains('y')).toBe(true);
    btn('Mark as done')!.click(); expect(btn('Done')).toBeTruthy();
  });
  it('every lesson renders', () => { for (const l of LESSONS) { go('academy', l.id); expect($('.lesson')!.textContent!.length, l.id).toBeGreaterThan(150); } });
  it('Ctrl K search finds lessons and templates', () => {
    openSearch(); const inp = $('.palette input') as HTMLInputElement; inp.value = 'claude'; inp.dispatchEvent(new Event('input'));
    expect($$('.pi').length).toBeGreaterThan(3); inp.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); expect($('.palette')).toBeNull();
  });
});

describe('tokens and checker', () => {
  it('cleaner saves tokens on the sample', () => { go('tokens'); expect($('.card h3 .good')?.textContent).toMatch(/tokens saved/); });
  it('checker scores the pasted prompt', () => { go('checker'); const ta = $('textarea.big') as HTMLTextAreaElement; ta.value = 'You are a tutor.\nTask: Explain photosynthesis to a 10-year-old in 5 bullet points under 80 words.'; ta.dispatchEvent(new Event('input')); expect(Number($('.ring b')!.textContent)).toBeGreaterThan(50); });
});

describe('language', () => {
  it('switches to Roman Urdu', () => { btn('Roman Urdu')!.click(); expect($('.tbsearch')!.textContent).toMatch(/talash/i); go('studio'); expect(btn('Naya prompt')).toBeTruthy(); });
});

describe('menu bar', () => {
  it('has File, Edit, View, Prompt, Window, Help in order', () => {
    btn('English')?.click(); go('home');
    expect($$('.mb>button').map((b) => b.textContent)).toEqual(['File', 'Edit', 'View', 'Prompt', 'Window', 'Help']);
  });
  it('opens a grouped menu with shortcuts and runs an item', async () => {
    $$('.mb>button')[0]!.click();
    const items = $$('.dd>button');
    expect(items[0]!.textContent).toContain('New prompt');
    expect(items[0]!.querySelector('kbd')!.textContent).toBe('Ctrl+N');
    expect($$('.dd .dsep').length).toBeGreaterThan(0);
    const n = allDocs().length;
    items[0]!.click();
    expect($('.dd')).toBeNull();
    await new Promise((res) => setTimeout(res, 60));
    expect(allDocs().length).toBe(n + 1);
  });
  it('Preferences sits in Edit and opens settings; About sits in Help', () => {
    $$('.mb>button')[1]!.click();
    const pref = $$('.dd>button').find((b) => b.textContent!.includes('Preferences'))!;
    expect(pref).toBeTruthy();
    pref.click();
    expect(location.hash).toMatch(/^#settings/);
    $$('.mb>button')[5]!.click();
    expect($$('.dd>button').some((b) => b.textContent!.includes('About'))).toBe(true);
    document.body.click();
  });
});
