// Automated Playwright QA sweep across all 86 prototype routes at 390px and 1440px.
// Run via: npm run build && npm run qa  (or npm run check)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const distDir = path.resolve('dist');
if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  console.error('Missing dist/index.html — run `npm run build` first.');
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
  '.otf': 'font/otf',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
  '.xml': 'application/xml',
};

const ROUTES = [
  'home', 'products', 'about', 'client-resources', 'insights', 'faq',
  'blog', 'professional-blog', 'blog-annuity-timing', 'blog-retirement-protection-agent', 'blog-retirement-protection-client',
  'leadership', 'board', 'newsroom', 'white-papers', 'case-studies', 'retirement-risk', 'life-events',
  'downloads', 'brochures', 'our-story', 'individuals', 'state-approval',
  'rrs-market-risk', 'rrs-inflation-risk', 'rrs-longevity-risk', 'rrs-interest-rate-risk',
  'les-approaching-retirement', 'les-market-volatility', 'les-financial-windfall', 'les-career-transitions',
  'professionals', 'sales-tools', 'agent-faqs', 'contact', 'lpl-landing', 'cetera-landing',
  'national-senior-games', 'protection-for-whats-next', 'alzheimers-awareness', 'renewal-rates', 'home-v2',
  'harbourview-currentrate-myga-comparison', 'caplock-harbourview-fia-comparison', 'how-oceanview-mygas-compare',
  'compliance-corner', 'rates', 'disclaimers', 'privacy', 'terms', 'accessibility', 'agent-portal',
  'design', 'nav-dropdowns', 'product-tab-examples',
  'harbourview-myga', 'horizon-myga', 'sky-harbourview-myga', 'current-rate-fia', 'harbourview-fia',
  'caplock', 'levelcap', 'topsider', 'fia-overview', 'sp500-strategy', 'russell-strategy', 'nasdaq-strategy',
  'cetera-advisor-resources', 'conversion', 'fia-myga-sales-tools', 'get-appointed-now',
  'harbourview-myga-or-currentrate-myga', 'join-our-email-list', 'leave-a-legacy', 'lpl-advisor-resources',
  'myga-sales-tools', 'pickleball', 'equal-weight-allocation', 'fixed-interest-strategy-fia-oceanview',
  'msci-world-fixed-indexed-annuity', 'fia-annuity-rates', 'thought-leadership-lp',
  'thought-leadership-navigating-your-retirement', 'topsider-fia-contact-page', 'topsider-fia-illustration-page',
  'webinar-karen-hao',
];

const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  if (urlPath.startsWith('/oceanview/')) urlPath = urlPath.slice('/oceanview'.length);
  if (urlPath === '/oceanview') urlPath = '/';
  let filePath = path.join(distDir, urlPath === '/' ? 'index.html' : urlPath);
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(distDir, 'index.html');
  }
  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
  fs.createReadStream(filePath).pipe(res);
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const baseUrl = `http://127.0.0.1:${server.address().port}/oceanview/`;

const browser = await chromium.launch();
const failures = [];

async function sweepWidth(width, height, checkTapTargets) {
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(`console: ${m.text()}`); });

  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.waitForSelector('header', { timeout: 5000 });

  for (const r of ROUTES) {
    await page.evaluate((hash) => { window.location.hash = '#' + hash; }, r);
    const loaded = await page.waitForFunction(() => {
      const m = document.getElementById('main-content');
      return m && m.innerText.trim().length > 20;
    }, null, { timeout: 5000 }).then(() => true).catch(() => false);

    if (!loaded) {
      failures.push(`[${width}px] #${r}: lazy content failed to render`);
      continue;
    }
    await page.waitForTimeout(30);

    const res = await page.evaluate((doTapCheck) => {
      const vw = window.innerWidth;
      const overflow = document.documentElement.scrollWidth > vw + 1;
      const h1Nodes = [...document.querySelectorAll('h1')];
      const h1s = h1Nodes.length;
      const badH1 = h1Nodes.flatMap((el) => {
        const issues = [];
        const cs = getComputedStyle(el);
        if (cs.fontWeight !== '800') issues.push(`h1 weight=${cs.fontWeight}`);
        for (const em of el.querySelectorAll('em')) {
          const ecs = getComputedStyle(em);
          if (ecs.fontWeight !== '800' || ecs.fontStyle !== 'italic') {
            issues.push(`h1 em=${ecs.fontWeight} ${ecs.fontStyle}`);
          }
        }
        return issues;
      });
      const mains = document.querySelectorAll('main').length;
      const brokenImgs = [...document.querySelectorAll('img')]
        .filter((i) => i.complete && i.naturalWidth === 0)
        .map((i) => i.getAttribute('src'));

      const unlabeled = [...document.querySelectorAll('input:not([type="hidden"]):not([type="submit"]), select, textarea')]
        .filter((el) => {
          const s = getComputedStyle(el);
          if (s.display === 'none' || s.visibility === 'hidden') return false;
          const id = el.id;
          return !((id && document.querySelector(`label[for="${CSS.escape(id)}"]`)) || el.closest('label') || el.getAttribute('aria-label') || el.getAttribute('aria-labelledby'));
        })
        .map((el) => `${el.tagName.toLowerCase()}[${el.placeholder || el.type}]`);

      const emptyCtrl = [...document.querySelectorAll('button, a')].filter((el) => {
        const s = getComputedStyle(el);
        if (s.display === 'none' || s.visibility === 'hidden') return false;
        const txt = (el.textContent || '').trim();
        const aria = (el.getAttribute('aria-label') || el.getAttribute('title') || '').trim();
        const imgAlt = el.querySelector('img[alt]:not([alt=""])');
        return !txt && !aria && !imgAlt;
      }).length;

      const smallTargets = [];
      if (doTapCheck) {
        for (const el of document.querySelectorAll('button, a, [role="button"], input:not([type="hidden"]), select, textarea')) {
          const s = getComputedStyle(el);
          if (s.display === 'none' || s.visibility === 'hidden' || parseFloat(s.opacity) === 0) continue;
          if (el.classList.contains('ov-skip-link')) continue;
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;
          if (rect.right <= 0 || rect.left >= vw) continue;
          if (el.tagName === 'A' && s.display === 'inline') continue;
          if (rect.width < 44 || rect.height < 44) {
            smallTargets.push(`${el.tagName.toLowerCase()}(${Math.round(rect.width)}x${Math.round(rect.height)})`);
          }
        }
      }
      return { overflow, h1s, badH1, mains, brokenImgs, unlabeled, emptyCtrl, smallTargets };
    }, checkTapTargets);

    if (res.overflow) failures.push(`[${width}px] #${r}: horizontal overflow`);
    if (res.h1s !== 1) failures.push(`[${width}px] #${r}: h1 count=${res.h1s}`);
    if (res.badH1.length) failures.push(`[${width}px] #${r}: ${res.badH1.join(', ')}`);
    if (res.mains !== 1) failures.push(`[${width}px] #${r}: main landmark count=${res.mains}`);
    if (res.brokenImgs.length) failures.push(`[${width}px] #${r}: broken images (${res.brokenImgs.join(', ')})`);
    if (res.unlabeled.length) failures.push(`[${width}px] #${r}: unlabeled controls (${res.unlabeled.join(', ')})`);
    if (res.emptyCtrl) failures.push(`[${width}px] #${r}: ${res.emptyCtrl} empty button/link controls`);
    if (res.smallTargets.length) failures.push(`[${width}px] #${r}: <44px targets (${res.smallTargets.slice(0, 5).join(', ')})`);
  }

  for (const err of errors) failures.push(`[${width}px] ${err}`);
  await context.close();
}

await sweepWidth(1440, 900, false);
await sweepWidth(390, 844, true);

await browser.close();
server.close();

if (failures.length) {
  console.error(`QA sweep FAILED (${failures.length} issues across ${ROUTES.length} routes):`);
  for (const f of failures) console.error('  -', f);
  process.exit(1);
}

console.log(`QA sweep PASSED: ${ROUTES.length} routes x [1440px, 390px] — 0 errors, 0 overflow, 0 broken images, 0 landmark/label issues, 0 <44px mobile targets.`);
