// Lists every https link in the lesson files and checks that it answers (HEAD, then GET). Prints the broken ones.
import { readFileSync } from 'fs';
const files = ['lessons-prompt', 'lessons-setup', 'lessons-media'].map((f) => readFileSync(`src/content/${f}.ts`, 'utf8')).join('\n');
const urls = [...new Set([...files.matchAll(/https:\/\/[^\s'"`)\]\\<>]+/g)].map((m) => m[0].replace(/[.,;:]+$/, '')))];
const bad = [];
await Promise.all(urls.map(async (u) => {
  for (const method of ['HEAD', 'GET']) {
    try { const r = await fetch(u, { method, redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0 link-check' } }); if (r.status < 400 || r.status === 403 || r.status === 429) return; if (method === 'GET') bad.push(`${r.status} ${u}`); } catch (e) { if (method === 'GET') bad.push(`ERR ${u}`); }
  }
}));
console.log(`${urls.length} links, ${bad.length} broken`); console.log(bad.sort().join('\n'));
