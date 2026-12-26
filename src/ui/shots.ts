/* Dev only (PROMITA_SHOTS): visit every screen with a demo prompt and save real screenshots of the app. */
import { go, applyTheme, mount } from './app';
import { emptyDoc } from '../engine/prompt';
import { saveDoc, setCurrent, settings, saveSettings, progress, saveProgress } from './store';
import { LESSONS } from '../content';

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function shots() {
  const d = emptyDoc('Customer reply email');
  d.blocks = {
    role: 'You are a friendly support agent for {{shop_name}}, an online shoe shop.',
    task: 'Write a reply to the customer email below. Say sorry for the late order and offer a 10% discount code.',
    context: 'Order {{order_id}} is 4 days late because of a courier delay. New delivery date: Monday. The reader is an upset customer.\nCustomer email: {{email_text}}',
    examples: '',
    format: 'Under 120 words. Plain text. Warm and short, like a real person. End with the code in bold.',
  };
  d.vars = { shop_name: 'Stride Shoes', order_id: '#4471', email_text: 'Hi, where is my order? It was meant to come last week.' };
  saveDoc(d); setCurrent(d.id);
  for (const l of LESSONS.slice(0, 5)) progress.done[l.id] = Date.now(); progress.last = LESSONS[5]?.id; saveProgress();
  const root = document.getElementById('root')!;
  const snap = async (name: string, route: Parameters<typeof go>[0], arg?: string) => { go(route, arg); await wait(700); await window.promita!.shot(name); };
  for (const lang of ['en', 'ur'] as const) {
    settings.lang = lang; settings.theme = 'dark'; saveSettings(); mount(root); await wait(300);
    const p = lang === 'en' ? '' : 'ur-';
    await snap(p + '01-home', 'home');
    await snap(p + '02-studio', 'studio', d.id);
    if (lang === 'ur') continue;
    await snap('03-templates', 'templates');
    await snap('04-checker', 'checker');
    await snap('05-tokens', 'tokens');
    await snap('06-academy', 'academy');
    await snap('07-lesson', 'academy', LESSONS.find((l) => l.track === 'prompt')?.id);
    await snap('08-setup', 'setup');
    await snap('09-library', 'library');
    await snap('10-settings', 'settings');
  }
  settings.lang = 'en'; settings.theme = 'light'; saveSettings(); applyTheme(); mount(root); await wait(300);
  await snap('11-studio-light', 'studio', d.id);
  await snap('12-lesson-light', 'academy', LESSONS.find((l) => l.track === 'claude')?.id);
  // accent options (dark and light studio) and an open menu
  for (const acc of ['blue', 'steel', 'graphite'] as const) {
    for (const th of ['dark', 'light'] as const) {
      settings.accent = acc; settings.theme = th; saveSettings(); applyTheme(); mount(root); await wait(250);
      await snap(`accent-${acc}-${th}`, 'studio', d.id);
    }
  }
  settings.accent = 'steel'; settings.theme = 'dark'; saveSettings(); applyTheme(); mount(root); go('studio', d.id); await wait(500);
  for (const [i, n] of [[0, 'file'], [1, 'edit'], [3, 'prompt'], [5, 'help']] as const) {
    (document.querySelectorAll('.mb>button')[i] as HTMLElement).click(); await wait(250); await window.promita!.shot('menu-' + n);
    document.body.click(); await wait(100);
  }
  settings.theme = 'dark'; saveSettings();
  await window.promita!.shotsDone();
}
