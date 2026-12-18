// Gera uma versão .md de cada página HTML do build (dist/**/index.html -> index.md),
// usada pela Pages Function quando o agente envia "Accept: text/markdown".
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { NodeHtmlMarkdown } from 'node-html-markdown';

const DIST = new URL('../dist/', import.meta.url).pathname;
const nhm = new NodeHtmlMarkdown({ ignore: ['script', 'style', 'svg', 'noscript', 'form', 'button'] });

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else if (e.name === 'index.html') yield p;
  }
}

const meta = (html, re) => (html.match(re)?.[1] ?? '').replace(/&amp;/g, '&').replace(/&quot;/g, '"').trim();

let n = 0;
for await (const file of walk(DIST)) {
  const html = await readFile(file, 'utf8');
  if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html)) continue; // ex.: 404
  const title = meta(html, /<title>([^<]*)<\/title>/i);
  const desc = meta(html, /<meta\s+name="description"\s+content="([^"]*)"/i);
  const main = html.match(/<main[\s\S]*?<\/main>/i)?.[0] ?? html;
  const body = nhm.translate(main).replace(/\n{3,}/g, '\n\n').trim();
  const md = `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(desc)}\n---\n\n${body}\n`;
  await writeFile(file.replace(/index\.html$/, 'index.md'), md);
  n++;
}
console.log(`[markdown] ${n} páginas convertidas`);
