import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { projectRoot, publishEntries } from './site-files.mjs';

const args = process.argv.slice(2);
const option = (name, fallback) => args.includes(name) ? args[args.indexOf(name) + 1] : fallback;
const root = path.resolve(projectRoot, option('--root', '.'));
const port = Number(option('--port', process.env.PORT || '3000'));
const host = option('--host', '127.0.0.1');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.woff2': 'font/woff2', '.pdf': 'application/pdf' };
const server = http.createServer(async (request, response) => {
  const send = (status, type, body) => {
    response.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff' });
    response.end(request.method === 'HEAD' ? undefined : body);
  };
  if (!['GET', 'HEAD'].includes(request.method)) return send(405, 'text/plain', 'Method not allowed');
  try {
    const url = new URL(request.url, 'http://localhost');
    const pathname = decodeURIComponent(url.pathname);
    const parts = pathname.split('/').filter(Boolean);
    if (pathname.includes('\\') || parts.some(part => part.startsWith('.')) || (parts.length && !publishEntries.includes(parts[0]))) {
      return send(404, 'text/plain', 'Not found');
    }
    let target = path.resolve(root, '.' + pathname);
    if (!target.startsWith(root + path.sep) && target !== root) return send(404, 'text/plain', 'Not found');
    if ((await stat(target)).isDirectory()) {
      if (!pathname.endsWith('/')) {
        response.writeHead(308, { Location: url.pathname + '/' + url.search });
        return response.end();
      }
      target = path.join(target, 'index.html');
    }
    return send(200, types[path.extname(target)] || 'application/octet-stream', await readFile(target));
  } catch {
    const html = await readFile(path.join(root, '404.html'), 'utf8').catch(() => '<h1>404 — Page not found</h1>');
    // A base URL makes 404 assets work even for deeply nested invalid addresses.
    return send(404, 'text/html; charset=utf-8', html.replace('<head>', '<head><base href="/">'));
  }
});
server.on('error', error => { console.error(error.message); process.exitCode = 1; });
server.listen(port, host, () => console.log(`Portfolio: http://${host}:${port}\nServing only website files from ${root}`));
