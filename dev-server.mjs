// Local dev server for the Ryvont static site.
// Mirrors the production Vercel config (vercel.json): serve src/ and rewrite
// every unknown path to /index.html so deep links and reloads work, exactly
// like they do in production.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, normalize, extname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)), 'src');
const PORT = Number(process.env.PORT || 3000);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.otf': 'font/otf',
  '.ttf': 'font/ttf',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.mp4': 'video/mp4',
  '.glb': 'model/gltf-binary'
};

const safePath = urlPath => {
  const clean = decodeURIComponent(urlPath.split('?')[0].split('#')[0]);
  const target = resolve(ROOT, normalize(clean).replace(/^([/\\])+/, ''));
  // Keep every request inside ROOT; anything else falls through to the SPA index.
  return target.startsWith(ROOT) ? target : null;
};

const send = (res, status, type, body) => {
  res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store' });
  res.end(body);
};

createServer(async (req, res) => {
  try {
    let filePath = safePath(req.url || '/');

    // Directory paths resolve to their index.html.
    if (filePath && /\/$/.test(req.url || '')) filePath = join(filePath, 'index.html');

    const info = filePath ? await stat(filePath).catch(() => null) : null;
    if (info && info.isFile()) {
      const body = await readFile(filePath);
      return send(res, 200, MIME[extname(filePath).toLowerCase()] || 'application/octet-stream', body);
    }

    // SPA fallback (same as the vercel.json rewrite): unknown paths serve the app.
    const index = await readFile(join(ROOT, 'index.html'));
    return send(res, 200, MIME['.html'], index);
  } catch (err) {
    try {
      const index = await readFile(join(ROOT, 'index.html'));
      return send(res, 200, MIME['.html'], index);
    } catch {
      return send(res, 500, 'text/plain; charset=utf-8', 'Server error');
    }
  }
}).listen(PORT, () => {
  console.log(`Ryvont dev server running at http://localhost:${PORT}`);
});