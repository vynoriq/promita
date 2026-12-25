/* The prompt model: five blocks plus {{variables}}, and how it is written out for each AI. */
export type BlockKey = 'role' | 'task' | 'context' | 'examples' | 'format';
export const BLOCKS: BlockKey[] = ['role', 'task', 'context', 'examples', 'format'];

export interface PromptDoc {
  id: string; title: string; folder: string; tags: string[];
  blocks: Record<BlockKey, string>;
  vars: Record<string, string>;
  style: Style;
  created: number; updated: number;
  versions?: { at: number; blocks: Record<BlockKey, string> }[];
  fromTemplate?: string;
}

export type Style = 'claude' | 'chatgpt' | 'gemini' | 'plain';

export const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

export function emptyDoc(title = 'Untitled prompt'): PromptDoc {
  const now = Date.now();
  return { id: uid(), title, folder: 'My prompts', tags: [], blocks: { role: '', task: '', context: '', examples: '', format: '' }, vars: {}, style: 'claude', created: now, updated: now };
}

const VAR_RE = /\{\{\s*([a-zA-Z_][\w]*)\s*\}\}/g;
export function varsIn(text: string): string[] {
  const out: string[] = []; let m: RegExpExecArray | null; VAR_RE.lastIndex = 0;
  while ((m = VAR_RE.exec(text))) if (!out.includes(m[1]!)) out.push(m[1]!);
  return out;
}
export function docVars(d: PromptDoc): string[] { return varsIn(BLOCKS.map((k) => d.blocks[k]).join('\n')); }

export function fill(text: string, vars: Record<string, string>, keepEmpty = true): string {
  return text.replace(VAR_RE, (m, k: string) => (vars[k]?.trim() ? vars[k]! : keepEmpty ? m : ''));
}

const TAG: Record<BlockKey, string> = { role: 'role', task: 'task', context: 'context', examples: 'examples', format: 'output_format' };
const HEAD: Record<BlockKey, string> = { role: 'Role', task: 'Task', context: 'Context', examples: 'Examples', format: 'Output format' };

/** Write the prompt out. Claude: XML tags (Anthropic's guide recommends tags to separate parts).
 * ChatGPT and Gemini: short markdown headings. Plain: role sentence first, then the rest as paragraphs. */
export function render(d: PromptDoc, style: Style = d.style, vars: Record<string, string> = d.vars): string {
  const parts = BLOCKS.map((k) => [k, fill(d.blocks[k].trim(), vars)] as const).filter(([, v]) => v);
  if (!parts.length) return '';
  if (style === 'claude') {
    const role = parts.find(([k]) => k === 'role');
    const rest = parts.filter(([k]) => k !== 'role').map(([k, v]) => `<${TAG[k]}>\n${v}\n</${TAG[k]}>`);
    return [role ? role[1] : '', ...rest].filter(Boolean).join('\n\n');
  }
  if (style === 'plain') return parts.map(([, v]) => v).join('\n\n');
  return parts.map(([k, v]) => (k === 'role' ? v : `## ${HEAD[k]}\n${v}`)).join('\n\n');
}

/** Split a pasted prompt into blocks (best effort): XML tags, markdown headings, or "Role:" style labels. */
export function parse(text: string): Record<BlockKey, string> {
  const b: Record<BlockKey, string> = { role: '', task: '', context: '', examples: '', format: '' };
  const alias: Record<string, BlockKey> = { role: 'role', persona: 'role', task: 'task', instructions: 'task', instruction: 'task', goal: 'task', context: 'context', background: 'context', document: 'context', documents: 'context', data: 'context', examples: 'examples', example: 'examples', format: 'format', output: 'format', output_format: 'format', 'output format': 'format', rules: 'format', constraints: 'format' };
  let hit = false;
  text.replace(/<([a-z_ ]+)>\s*([\s\S]*?)\s*<\/\1>/gi, (m, tag: string, body: string) => { const k = alias[tag.toLowerCase()]; if (k) { b[k] += (b[k] ? '\n' : '') + body.trim(); hit = true; } return m; });
  if (hit) { const lead = text.split('<')[0]!.trim(); if (lead && !b.role) b.role = lead; return b; }
  const sec = text.split(/^\s*(?:#{1,4}\s*|\*\*)?([A-Za-z_ ]{3,16})(?:\*\*)?\s*:?\s*$|^\s*([A-Za-z_ ]{3,16}):\s+/m);
  if (sec.length > 1) {
    let cur: BlockKey = 'task'; const first = sec[0]!.trim(); if (first) b.role = first;
    for (let i = 1; i < sec.length; i += 3) {
      const name = (sec[i] || sec[i + 1] || '').trim().toLowerCase(); const body = (sec[i + 2] ?? '').trim();
      const k = alias[name]; if (k) { cur = k; hit = true; } else if (name) { b[cur] += (b[cur] ? '\n' : '') + name + ': ' + body; continue; }
      if (body) b[cur] += (b[cur] ? '\n' : '') + body;
    }
    if (hit) return b;
  }
  const t = text.trim(); const m = /^(you are[^.\n]*[.\n])\s*([\s\S]*)$/i.exec(t);
  if (m) { b.role = m[1]!.trim(); b.task = m[2]!.trim(); } else b.task = t;
  return b;
}
