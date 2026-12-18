// Negociação de conteúdo para agentes: "Accept: text/markdown" devolve a versão .md da página
// (gerada no build por scripts/build-markdown.mjs). O HTML continua sendo o padrão.
const prefersMarkdown = (accept = '') => {
  const q = (type) => {
    const m = accept.match(new RegExp(`${type.replace('/', '\\/')}\\s*(?:;\\s*q=([0-9.]+))?`, 'i'));
    return m ? (m[1] === undefined ? 1 : parseFloat(m[1])) : -1;
  };
  const md = q('text/markdown');
  return md > 0 && md >= Math.max(q('text/html'), 0);
};

export async function onRequest({ request, next, env }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return next();

  const url = new URL(request.url);
  const isPage = url.pathname.endsWith('/') || !/\.[a-z0-9]+$/i.test(url.pathname);

  if (isPage && prefersMarkdown(request.headers.get('Accept') || '')) {
    const path = url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`;
    const res = await env.ASSETS.fetch(new URL(`${path}index.md`, url));
    if (res.ok) {
      const md = await res.text();
      return new Response(request.method === 'HEAD' ? null : md, {
        headers: {
          'Content-Type': 'text/markdown; charset=utf-8',
          Vary: 'Accept',
          'Cache-Control': 'public, max-age=300',
          'X-Markdown-Tokens': String(Math.ceil(md.length / 4)),
        },
      });
    }
  }

  const res = await next();
  if (!isPage) return res;
  const out = new Response(res.body, res);
  out.headers.append('Vary', 'Accept');
  return out;
}
