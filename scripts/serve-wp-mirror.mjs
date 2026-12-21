// Serves the exact Local WP static mirror (wp-mirror/) with clean pretty URLs.
// Run via: npm run mirror:serve   (opens at http://localhost:4174/ and /_directory.html)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('wp-mirror');
const PORT = parseInt(process.env.PORT || '4174', 10);

if (!fs.existsSync(path.join(ROOT, 'index.html'))) {
  console.error('Missing wp-mirror/index.html — run `npm run mirror:sync` first.');
  process.exit(1);
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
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
  '.eot': 'application/vnd.ms-fontobject',
  '.pdf': 'application/pdf',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
};

const server = http.createServer((req, res) => {
  let reqPath = (req.url || '/').split('?')[0];
  try { reqPath = decodeURIComponent(reqPath); } catch {}

  const safeRel = path.posix.normalize(reqPath).replace(/^(\.\.(\/|\\|$))+/, '');
  let target = path.join(ROOT, safeRel === '/' ? 'index.html' : safeRel.replace(/^\//, ''));

  if (fs.existsSync(target) && fs.statSync(target).isDirectory()) {
    if (!reqPath.endsWith('/')) {
      res.writeHead(301, { Location: reqPath + '/' });
      res.end();
      return;
    }
    target = path.join(target, 'index.html');
  }

  if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`404 Not Found: ${reqPath}\nBrowse all mirrored pages at /_directory.html`);
    return;
  }

  const ext = path.extname(target).toLowerCase();
  if (ext === '.html') {
    let html = fs.readFileSync(target, 'utf8');
    // Hide the localhost-only reCAPTCHA "invalid site key" warning badge during local preview
    html = html.replace('</head>', '<style>.grecaptcha-badge{display:none!important}</style></head>');
    res.writeHead(200, {
      'Content-Type': MIME[ext],
      'Cache-Control': 'no-cache',
    });
    res.end(html);
    return;
  }
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': 'no-cache',
  });
  fs.createReadStream(target).pipe(res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Oceanview Local WP Mirror running at:`);
  console.log(`  Homepage  : http://localhost:${PORT}/`);
  console.log(`  Directory : http://localhost:${PORT}/_directory.html`);
});
