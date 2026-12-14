// Локальний сервер для перегляду (з gzip): node tools/serve.mjs [port]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { gzipSync } from 'node:zlib';

const root = new URL('../public/', import.meta.url).pathname;
const port = Number(process.argv[2] || 8080);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
const compressible = new Set(['.html', '.css', '.js', '.svg', '.xml', '.txt']);

createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.endsWith('/')) p += 'index.html';
  const file = normalize(join(root, p));
  if (!file.startsWith(root)) return res.writeHead(403).end();
  let status = 200;
  let data;
  try { data = await readFile(file); } catch { status = 404; data = await readFile(join(root, '404.html')).catch(() => Buffer.from('Not found')); }
  const ext = status === 404 ? '.html' : extname(file);
  const headers = { 'Content-Type': types[ext] || 'application/octet-stream', 'Cache-Control': ext === '.html' ? 'no-cache' : 'public, max-age=31536000, immutable' };
  if (compressible.has(ext) && /gzip/.test(req.headers['accept-encoding'] || '')) { data = gzipSync(data); headers['Content-Encoding'] = 'gzip'; }
  res.writeHead(status, headers).end(data);
}).listen(port, () => console.log(`http://localhost:${port}`));
