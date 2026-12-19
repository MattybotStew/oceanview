// Syncs a 100% pixel-exact static HTML/CSS/JS/image clone of https://oceanview.local/ into wp-mirror/.
// Run via: npm run mirror:sync
import fs from 'node:fs';
import path from 'node:path';
import https from 'node:https';
import { execFileSync } from 'node:child_process';

const WP_PUBLIC = process.env.OV_WP_PUBLIC || '/Users/matthewstewart/Local Sites/oceanview/app/public';
const OUT_DIR = path.resolve('wp-mirror');
const ORIGIN = 'https://oceanview.local';
const CONCURRENCY = 8;

const agent = new https.Agent({ rejectUnauthorized: false, keepAlive: true, maxSockets: CONCURRENCY * 2 });

function findLocalPhp() {
  const base = path.join(process.env.HOME || '', 'Library/Application Support/Local/lightning-services');
  if (fs.existsSync(base)) {
    const dirs = fs.readdirSync(base).filter((d) => d.startsWith('php-')).sort();
    for (const d of dirs.reverse()) {
      for (const arch of ['darwin-arm64', 'darwin']) {
        const bin = path.join(base, d, 'bin', arch, 'bin/php');
        if (fs.existsSync(bin)) return bin;
      }
    }
  }
  return 'php';
}

function findLocalMysqlSocket() {
  const runDir = path.join(process.env.HOME || '', 'Library/Application Support/Local/run');
  if (!fs.existsSync(runDir)) return null;
  for (const id of fs.readdirSync(runDir)) {
    const nginxConf = path.join(runDir, id, 'conf/nginx/site.conf');
    const sock = path.join(runDir, id, 'mysql/mysqld.sock');
    if (fs.existsSync(sock) && fs.existsSync(nginxConf)) {
      const conf = fs.readFileSync(nginxConf, 'utf8');
      if (conf.includes('oceanview')) return sock;
    }
  }
  return null;
}

function listWpUrls() {
  const php = findLocalPhp();
  const sock = findLocalMysqlSocket();
  const args = ['-d', 'memory_limit=512M'];
  if (sock) args.push('-d', `mysqli.default_socket=${sock}`);
  args.push('-r', `
    require ${JSON.stringify(path.join(WP_PUBLIC, 'wp-load.php'))};
    $types = ['page', 'blog', 'professional-blog', 'press_releases_list', 'prof_training_videos'];
    $out = [];
    foreach ($types as $t) {
      $posts = get_posts(['post_type' => $t, 'post_status' => 'publish', 'numberposts' => -1, 'orderby' => 'title', 'order' => 'ASC']);
      foreach ($posts as $p) {
        $u = get_permalink($p->ID);
        $path = wp_parse_url($u, PHP_URL_PATH) ?: '/';
        $out[] = ['id' => $p->ID, 'type' => $t, 'path' => $path, 'title' => html_entity_decode(get_the_title($p->ID), ENT_QUOTES, 'UTF-8')];
      }
    }
    echo json_encode($out);
  `);
  const raw = execFileSync(php, args, { maxBuffer: 20 * 1024 * 1024 }).toString('utf8');
  return JSON.parse(raw);
}

function fetchHtml(urlPath, redirects = 0) {
  return new Promise((resolve, reject) => {
    const req = https.get(ORIGIN + urlPath, { agent, timeout: 20000 }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirects < 3) {
        res.resume();
        const next = res.headers.location.replace(/^https?:\/\/oceanview\.local/i, '');
        if (next.startsWith('/')) return resolve(fetchHtml(next, redirects + 1));
        return resolve({ status: res.statusCode, html: '', redirectedTo: res.headers.location });
      }
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => resolve({ status: res.statusCode, html: Buffer.concat(chunks).toString('utf8') }));
    });
    req.on('error', reject);
    req.on('timeout', () => { req.destroy(); reject(new Error(`Timeout fetching ${urlPath}`)); });
  });
}

function normalizeAssetPath(raw) {
  if (!raw) return null;
  let clean = raw
    .replace(/\\\//g, '/')
    .replace(/^https?:\/\/(oceanview\.local|oceanviewstg\.wpengine\.com)/i, '')
    .split('#')[0]
    .split('?')[0]
    .trim();
  if (!clean.startsWith('/wp-content/') && !clean.startsWith('/wp-includes/')) return null;
  try { clean = decodeURIComponent(clean); } catch {}
  return clean;
}

function extractAssetsFromText(text, assetSet) {
  // Direct /wp-content/... and /wp-includes/... paths (plain or JSON-escaped \/)
  const re = /(?:https?:\\?\/\\?\/(?:oceanview\.local|oceanviewstg\.wpengine\.com))?\\?\/(wp-(?:content|includes)\\?\/[^\s"'<>()\\]+(?:\.[a-zA-Z0-9]{1,8}))/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    const p = normalizeAssetPath('/' + m[1]);
    if (p) assetSet.add(p);
  }
}

function extractRelativeCssUrls(cssText, cssRelPath, assetSet) {
  const cssDir = path.posix.dirname(cssRelPath);
  const re = /url\(\s*(['"]?)([^)'"\s]+)\1\s*\)/g;
  let m;
  while ((m = re.exec(cssText)) !== null) {
    const target = m[2];
    if (!target || target.startsWith('data:') || target.startsWith('http://') || target.startsWith('https://') || target.startsWith('//') || target.startsWith('#')) continue;
    const cleanTarget = target.split('#')[0].split('?')[0];
    const resolved = cleanTarget.startsWith('/') ? cleanTarget : path.posix.normalize(path.posix.join(cssDir, cleanTarget));
    const p = normalizeAssetPath(resolved);
    if (p) assetSet.add(p);
  }
}

function rewriteHtml(html) {
  return html
    // Root-relative local WP origins (plain and JSON-escaped)
    .replace(/https?:\/\/oceanview\.local(?=[/"'\\?\s&>]|$)/gi, '')
    .replace(/https?:\\\/\\\/oceanview\.local/gi, '')
    // Keep internal staging links inside the local mirror
    .replace(/https?:\/\/oceanviewstg\.wpengine\.com(?=\/)/gi, '')
    .replace(/https?:\\\/\\\/oceanviewstg\.wpengine\.com(?=\\\/)/gi, '');
}

function rewriteCss(css) {
  return css
    .replace(/https?:\/\/oceanview\.local(?=\/)/gi, '')
    .replace(/https?:\/\/oceanviewstg\.wpengine\.com(?=\/)/gi, '');
}

function copyDirRecursive(srcDir, dstDir) {
  if (!fs.existsSync(srcDir)) return 0;
  let count = 0;
  for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
    if (entry.name === '.DS_Store' || entry.name === 'AGENTS.md') continue;
    const s = path.join(srcDir, entry.name);
    const d = path.join(dstDir, entry.name);
    if (entry.isDirectory()) {
      count += copyDirRecursive(s, d);
    } else {
      fs.mkdirSync(path.dirname(d), { recursive: true });
      fs.copyFileSync(s, d);
      count++;
    }
  }
  return count;
}

console.log('1. Listing published Local WP URLs...');
const urls = listWpUrls();
console.log(`   Found ${urls.length} published URLs across 5 post types.`);

// Fresh mirror output directory
fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

console.log('2. Fetching rendered HTML from https://oceanview.local/ ...');
const assets = new Set();
const mirrored = [];
const skipped = [];
let idx = 0;

async function fetchWorker() {
  while (true) {
    const i = idx++;
    if (i >= urls.length) break;
    const item = urls[i];
    try {
      const { status, html } = await fetchHtml(item.path);
      if (status !== 200 || !html) {
        skipped.push({ ...item, status });
        continue;
      }
      extractAssetsFromText(html, assets);
      const rewritten = rewriteHtml(html);
      const relOut = item.path === '/' ? 'index.html' : path.join(item.path.replace(/^\/|\/$/g, ''), 'index.html');
      const fullOut = path.join(OUT_DIR, relOut);
      fs.mkdirSync(path.dirname(fullOut), { recursive: true });
      fs.writeFileSync(fullOut, rewritten, 'utf8');
      mirrored.push({ ...item, file: relOut, bytes: Buffer.byteLength(rewritten) });
    } catch (err) {
      skipped.push({ ...item, error: err.message });
    }
  }
}

await Promise.all(Array.from({ length: CONCURRENCY }, () => fetchWorker()));
mirrored.sort((a, b) => a.path.localeCompare(b.path));
console.log(`   Mirrored ${mirrored.length} HTML pages (skipped ${skipped.length}).`);

console.log('3. Copying referenced local assets & resolving nested CSS assets...');
const copied = new Set();
const missing = [];
const queue = [...assets];

while (queue.length) {
  const rel = queue.shift();
  if (copied.has(rel)) continue;
  copied.add(rel);
  const src = path.join(WP_PUBLIC, rel.replace(/^\//, ''));
  if (!fs.existsSync(src) || fs.statSync(src).isDirectory()) {
    missing.push(rel);
    continue;
  }
  const dst = path.join(OUT_DIR, rel.replace(/^\//, ''));
  fs.mkdirSync(path.dirname(dst), { recursive: true });

  if (rel.toLowerCase().endsWith('.css')) {
    const cssText = fs.readFileSync(src, 'utf8');
    const nested = new Set();
    extractAssetsFromText(cssText, nested);
    extractRelativeCssUrls(cssText, rel, nested);
    for (const n of nested) {
      if (!copied.has(n)) queue.push(n);
    }
    fs.writeFileSync(dst, rewriteCss(cssText), 'utf8');
  } else {
    fs.copyFileSync(src, dst);
  }
}

// Always copy theme fonts + images so webfonts & icons are guaranteed available
let extraThemeFiles = 0;
extraThemeFiles += copyDirRecursive(
  path.join(WP_PUBLIC, 'wp-content/themes/oceanviewlife/fonts'),
  path.join(OUT_DIR, 'wp-content/themes/oceanviewlife/fonts')
);
extraThemeFiles += copyDirRecursive(
  path.join(WP_PUBLIC, 'wp-content/themes/oceanviewlife/library/fonts'),
  path.join(OUT_DIR, 'wp-content/themes/oceanviewlife/library/fonts')
);
extraThemeFiles += copyDirRecursive(
  path.join(WP_PUBLIC, 'wp-content/themes/oceanviewlife/library/images'),
  path.join(OUT_DIR, 'wp-content/themes/oceanviewlife/library/images')
);
extraThemeFiles += copyDirRecursive(
  path.join(WP_PUBLIC, 'wp-content/plugins/gravityforms/assets/js/dist'),
  path.join(OUT_DIR, 'wp-content/plugins/gravityforms/assets/js/dist')
);

// Build searchable _directory.html for exploring every single mirrored page
const groups = {};
for (const m of mirrored) {
  (groups[m.type] ||= []).push(m);
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const directoryHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>Oceanview Local WP Mirror Directory (${mirrored.length} pages)</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif; margin: 0; background: #F5F7FA; color: #0D1F4E; }
  header { background: #001F54; color: #fff; padding: 24px 32px; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }
  header h1 { margin: 0; font-size: 22px; font-weight: 600; }
  header p { margin: 4px 0 0; font-size: 13px; opacity: .75; }
  header a { color: #70BABF; font-weight: 600; text-decoration: none; }
  main { max-width: 1120px; margin: 28px auto 64px; padding: 0 24px; }
  input { width: 100%; box-sizing: border-box; padding: 12px 16px; font-size: 15px; border: 1.5px solid rgba(13,31,78,.18); border-radius: 10px; margin-bottom: 24px; background: #fff; }
  h2 { font-size: 14px; text-transform: uppercase; letter-spacing: .08em; color: #2494C1; margin: 28px 0 12px; }
  ul { list-style: none; padding: 0; margin: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 10px; }
  li a { display: block; padding: 12px 14px; background: #fff; border: 1px solid rgba(13,31,78,.08); border-radius: 10px; text-decoration: none; color: #0D1F4E; transition: border-color .15s, background .15s; }
  li a:hover { border-color: #2494C1; background: #F2FCFF; }
  .t { font-weight: 600; font-size: 14px; display: block; }
  .p { font-family: ui-monospace, monospace; font-size: 12px; color: #4A5568; margin-top: 3px; display: block; word-break: break-all; }
</style>
</head>
<body>
<header>
  <div>
    <h1>Oceanview Local WP Exact Mirror</h1>
    <p>${mirrored.length} rendered pages synced from oceanview.local on ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC</p>
  </div>
  <a href="/">Open Homepage →</a>
</header>
<main>
  <input id="q" type="search" placeholder="Filter ${mirrored.length} pages by title or URL path…" autofocus />
  ${Object.entries(groups).map(([type, items]) => `
  <section data-group>
    <h2>${esc(type)} (${items.length})</h2>
    <ul>
      ${items.map((it) => `<li data-item data-search="${esc((it.title + ' ' + it.path).toLowerCase())}"><a href="${esc(it.path)}"><span class="t">${esc(it.title)}</span><span class="p">${esc(it.path)}</span></a></li>`).join('\n      ')}
    </ul>
  </section>`).join('')}
</main>
<script>
  const q = document.getElementById('q');
  q.addEventListener('input', () => {
    const v = q.value.trim().toLowerCase();
    document.querySelectorAll('[data-item]').forEach(li => {
      li.style.display = !v || li.dataset.search.includes(v) ? '' : 'none';
    });
  });
</script>
</body>
</html>`;

fs.writeFileSync(path.join(OUT_DIR, '_directory.html'), directoryHtml, 'utf8');
fs.writeFileSync(
  path.join(OUT_DIR, '_manifest.json'),
  JSON.stringify({
    syncedAt: new Date().toISOString(),
    source: ORIGIN,
    pagesMirrored: mirrored.length,
    pagesSkipped: skipped.length,
    assetsCopied: copied.size - missing.length,
    extraThemeFiles,
    missingAssetsCount: missing.length,
    missingAssetsSample: missing.slice(0, 20),
    skipped,
    pages: mirrored.map(({ id, type, path: p, title }) => ({ id, type, path: p, title })),
  }, null, 2),
  'utf8'
);

console.log(`4. Done!`);
console.log(`   Pages mirrored : ${mirrored.length}`);
console.log(`   Assets copied  : ${copied.size - missing.length} (+${extraThemeFiles} theme font/image files)`);
console.log(`   Missing assets : ${missing.length}`);
console.log(`   Directory page : wp-mirror/_directory.html`);
