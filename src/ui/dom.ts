/* Small DOM helpers and the lesson markdown renderer (safe: everything is escaped, only our own subset becomes HTML). */
import { icon } from './icons';

type Attrs = Record<string, string | number | boolean | ((e: any) => void) | undefined | null>;
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Attrs = {}, ...kids: (Node | string | null | undefined | false)[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v as EventListener);
    else if (k === 'html') el.innerHTML = String(v);
    else if (k === 'value' && 'value' in el) (el as HTMLInputElement).value = String(v);
    else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, String(v));
  }
  for (const c of kids) if (c !== null && c !== undefined && c !== false) el.append(c);
  return el;
}
export const ic = (name: string, size = 18, cls = '') => { const s = h('span', { class: 'icw', html: icon(name, size, cls) }); return s; };
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]!));
export const clear = (el: Element) => { while (el.firstChild) el.firstChild.remove(); return el; };

let toastT = 0;
export function toast(msg: string, kind: 'ok' | 'bad' | 'info' = 'ok') {
  let t = document.getElementById('toast');
  if (!t) { t = h('div', { id: 'toast', role: 'status' }); document.body.append(t); }
  t.className = 'show ' + kind; t.textContent = msg; clearTimeout(toastT);
  toastT = window.setTimeout(() => t!.classList.remove('show'), 2600);
}

export async function copyText(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const ta = h('textarea', { style: 'position:fixed;left:-9999px' }); ta.value = text; document.body.append(ta); ta.select();
    const ok = document.execCommand('copy'); ta.remove(); return ok;
  }
}

function inline(s: string): string {
  let o = esc(s);
  o = o.replace(/`([^`]+)`/g, '<code>$1</code>');
  o = o.replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>');
  o = o.replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g, (_m, t: string, u: string) => `<a href="${u}" data-ext="1">${t}</a>`);
  return o;
}

/** Lesson markdown subset → HTML. See content/types.ts for the allowed syntax. */
export function md(src: string): string {
  const out: string[] = []; const lines = src.replace(/\r/g, '').split('\n');
  let list: 'ul' | 'ol' | null = null; let para: string[] = [];
  const flushP = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; } };
  const flushL = () => { if (list) { out.push(`</${list}>`); list = null; } };
  for (let i = 0; i < lines.length; i++) {
    const l = lines[i]!;
    if (/^```/.test(l)) {
      flushP(); flushL(); const code: string[] = [];
      for (i++; i < lines.length && !/^```/.test(lines[i]!); i++) code.push(lines[i]!);
      out.push(`<div class="codebox"><pre>${esc(code.join('\n'))}</pre><button class="cpy" data-copy="1" title="Copy">${icon('copy', 15)}</button></div>`); continue;
    }
    let m: RegExpExecArray | null;
    if ((m = /^(#{2,3})\s+(.*)$/.exec(l))) { flushP(); flushL(); out.push(`<h${m[1]!.length + 1}>${inline(m[2]!)}</h${m[1]!.length + 1}>`); continue; }
    if ((m = /^!>\s?(.*)$/.exec(l))) { flushP(); flushL(); out.push(`<div class="callout warn">${icon('alert', 16)}<div>${inline(m[1]!)}</div></div>`); continue; }
    if ((m = /^>\s?(.*)$/.exec(l))) { flushP(); flushL(); out.push(`<div class="callout tip">${icon('sparkle', 16)}<div>${inline(m[1]!)}</div></div>`); continue; }
    if ((m = /^\s*[-*]\s+(.*)$/.exec(l))) { flushP(); if (list !== 'ul') { flushL(); out.push('<ul>'); list = 'ul'; } out.push(`<li>${inline(m[1]!)}</li>`); continue; }
    if ((m = /^\s*\d+[.)]\s+(.*)$/.exec(l))) { flushP(); if (list !== 'ol') { flushL(); out.push('<ol>'); list = 'ol'; } out.push(`<li>${inline(m[1]!)}</li>`); continue; }
    if (!l.trim()) { flushP(); flushL(); continue; }
    flushL(); para.push(l.trim());
  }
  flushP(); flushL();
  return out.join('\n');
}

export function modal(title: string, body: Node, actions: { label: string; primary?: boolean; onClick?: () => void | boolean | Promise<void | boolean> }[] = []): () => void {
  const close = () => wrap.remove();
  const wrap = h('div', { class: 'scrim', onclick: (e: MouseEvent) => { if (e.target === wrap) close(); } },
    h('div', { class: 'dlg', role: 'dialog', 'aria-label': title },
      h('div', { class: 'dlg-h' }, h('b', {}, title), h('button', { class: 'ib', title: 'Close', onclick: close, html: icon('x', 16) })),
      h('div', { class: 'dlg-b' }, body),
      actions.length ? h('div', { class: 'dlg-f' }, ...actions.map((a) => h('button', { class: 'btn' + (a.primary ? ' pri' : ''), onclick: async () => { const r = await a.onClick?.(); if (r !== false) close(); } }, a.label))) : null));
  document.body.append(wrap);
  wrap.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  (wrap.querySelector('input,textarea,button.pri') as HTMLElement | null)?.focus();
  return close;
}
