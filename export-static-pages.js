const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const { pathToFileURL } = require('url');

const ROOT = __dirname;
const WORKSPACE = path.join(ROOT, '..');
const OUT_DIR = path.join(ROOT, 'pages-html');
const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const INDEX_URL = pathToFileURL(path.join(ROOT, 'index.html')).href;
const CLIENT_URL = pathToFileURL(path.join(ROOT, 'client.html')).href;

const PAGES = [
  ['dashboard', 'Dashboard'],
  ['business', 'Business Detail'],
  ['projects', 'Projects'],
  ['project-detail', 'Project Detail'],
  ['client-portal', 'Client Portal'],
  ['client', 'Client View (/client?preview=3)'],
  ['chat', 'Chat'],
  ['leads', 'CRM — Leads'],
  ['forms', 'CRM — Forms'],
  ['form-insights', 'CRM — Form Insights'],
  ['business-scan', 'Business Scan'],
  ['scheduler', 'Scheduler'],
  ['seo-projects', 'Search & SEO — SEO Projects'],
  ['keyword-tracking', 'Search & SEO — Keyword Tracking'],
  ['ai-visibility', 'Search & SEO — AI Visibility'],
  ['ai-readiness', 'Search & SEO — AI Readiness'],
  ['ai-prompt-studio', 'Search & SEO — AI Prompt Studio'],
  ['grid-scan', 'Local Presence — Grid Scan'],
  ['listings', 'Local Presence — Listings'],
  ['ads', 'Traffic & Ads — Ads'],
  ['analytics', 'Traffic & Ads — Google Analytics'],
  ['organic-conversions', 'Traffic & Ads — Organic Conversions'],
  ['tools', 'Tools'],
  ['admin-tools', 'Admin Tools'],
  ['docs', 'Kobzza Docs'],
  ['settings', 'Settings']
];

fs.mkdirSync(OUT_DIR, { recursive: true });

const tokensCss = fs.readFileSync(path.join(WORKSPACE, 'design-system', 'tokens.css'), 'utf8');
const componentsCss = fs.readFileSync(path.join(WORKSPACE, 'design-system', 'components.css'), 'utf8');
const stylesCss = fs.readFileSync(path.join(ROOT, 'styles.css'), 'utf8');
const combinedCss = `/* Design System Tokens */\n${tokensCss}\n\n/* Design System Components */\n${componentsCss}\n\n/* BridgeLocal Redesign Styles */\n${stylesCss}`;

const assetMap = {};
const logoSvg = path.join(WORKSPACE, 'logo.svg');
const iconSvg = path.join(WORKSPACE, 'icon logo.svg');
if (fs.existsSync(logoSvg)) assetMap['../logo.svg'] = `data:image/svg+xml;base64,${fs.readFileSync(logoSvg).toString('base64')}`;
if (fs.existsSync(iconSvg)) assetMap['../icon logo.svg'] = `data:image/svg+xml;base64,${fs.readFileSync(iconSvg).toString('base64')}`;

const assetsDir = path.join(ROOT, 'assets');
if (fs.existsSync(assetsDir)) {
  for (const file of fs.readdirSync(assetsDir)) {
    const ext = path.extname(file).toLowerCase().slice(1);
    const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : ext === 'png' ? 'image/png' : ext === 'svg' ? 'image/svg+xml' : null;
    if (mime) {
      assetMap[`assets/${file}`] = `data:${mime};base64,${fs.readFileSync(path.join(assetsDir, file)).toString('base64')}`;
    }
  }
}

const onlySlugs = process.argv.slice(2);
const targetPages = onlySlugs.length ? PAGES.filter(([slug]) => onlySlugs.includes(slug)) : PAGES;

for (const [slug, label] of targetPages) {
  const url = slug === 'client'
    ? `${CLIENT_URL}?preview=3#reviews`
    : `${INDEX_URL}?page=${encodeURIComponent(slug)}`;
  const res = spawnSync(EDGE, [
    '--headless',
    '--disable-gpu',
    '--no-sandbox',
    '--dump-dom',
    url
  ], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 25 * 1024 * 1024 });
  let html = res.stdout || '';
  if (!html.includes('</html>')) {
    throw new Error(`Failed to dump ${slug}: status=${res.status}, err=${(res.stderr || '').slice(0, 300)}`);
  }

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>BridgeLocal — ${label}</title>`);
  html = html.replace(/<link[^>]+href=["'](?:\.\.\/design-system\/(?:tokens|components)\.css|styles\.css)(?:\?[^"']*)?["'][^>]*>/gi, '');
  html = html.replace(/href=["']\.\.\/design-system\/index\.html["']/gi, 'href="../../design-system/index.html"');
  html = html.replace(/<\/head>/i, `<style>\n${combinedCss}\n</style>\n</head>`);
  html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');

  const navScript = `<script>
(function(){
  document.querySelectorAll('[data-nav]').forEach(function(el){
    el.addEventListener('click',function(){ window.location.href = el.dataset.nav + '.html'; });
  });
  document.querySelectorAll('.nav-group-toggle').forEach(function(btn){
    btn.addEventListener('click',function(){ var g = btn.closest('.nav-group'); if(g) g.classList.toggle('is-open'); });
  });
  var logo = document.getElementById('logo-home');
  if(logo) logo.addEventListener('click',function(e){ e.preventDefault(); window.location.href = 'dashboard.html'; });
  var col = document.getElementById('btn-collapse');
  if(col) col.addEventListener('click',function(){ var sb = document.getElementById('app-sidebar'); if(sb) sb.classList.toggle('is-collapsed'); });
  var th = document.getElementById('btn-theme');
  if(th) th.addEventListener('click',function(){
    var d = document.documentElement;
    d.setAttribute('data-theme', d.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
  });
  document.querySelectorAll('[data-open-biz],[data-open-biz-tab]').forEach(function(el){
    el.addEventListener('click',function(e){ e.stopPropagation(); window.location.href = 'business.html'; });
  });
  document.querySelectorAll('[data-open-proj]').forEach(function(el){
    el.addEventListener('click',function(){ window.location.href = 'project-detail.html'; });
  });
  var bd = document.getElementById('btn-back-dash');
  if(bd) bd.addEventListener('click',function(){ window.location.href = 'dashboard.html'; });
  var ap = document.getElementById('btn-all-projects');
  if(ap) ap.addEventListener('click',function(){ window.location.href = 'projects.html'; });
  document.querySelectorAll('[data-jump-leads-stage]').forEach(function(el){
    el.addEventListener('click',function(){ window.location.href = 'leads.html'; });
  });
  document.querySelectorAll('[data-toast*="Open client view"]').forEach(function(el){
    el.addEventListener('click',function(e){ e.stopPropagation(); window.location.href = 'client.html'; });
  });
  document.querySelectorAll('.bl-dropdown-trigger').forEach(function(tr){
    tr.addEventListener('click',function(e){
      e.stopPropagation();
      var dd = tr.closest('.bl-dropdown');
      var open = dd && dd.classList.contains('is-open');
      document.querySelectorAll('.bl-dropdown').forEach(function(d){ d.classList.remove('is-open'); });
      if(dd && !open) dd.classList.add('is-open');
    });
  });
  document.addEventListener('click',function(){ document.querySelectorAll('.bl-dropdown').forEach(function(d){ d.classList.remove('is-open'); }); });
})();
</script>`;
  html = html.replace(/<\/body>/i, `${navScript}\n</body>`);

  for (const [relPath, dataUri] of Object.entries(assetMap)) {
    html = html.split(relPath).join(dataUri);
  }

  fs.writeFileSync(path.join(OUT_DIR, `${slug}.html`), html, 'utf8');
  console.log(`Exported ${slug}.html (${Math.round(html.length / 1024)} KB)`);
}

const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>BridgeLocal — Standalone HTML Pages (${PAGES.length})</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <style>
${combinedCss}
    body { padding: 32px; background: var(--bg-canvas); }
    .dir-wrap { max-width: 1100px; margin: 0 auto; display: flex; flex-direction: column; gap: 18px; }
    .dir-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 12px; }
    .dir-card { background: var(--bg-surface); border-radius: var(--radius-block); padding: 16px; text-decoration: none; color: var(--text-primary); display: flex; flex-direction: column; gap: 6px; transition: transform .15s ease, background .15s ease; }
    .dir-card:hover { transform: translateY(-2px); background: var(--bg-surface-subtle); }
    .dir-slug { font-size: 12px; color: var(--text-muted); font-family: monospace; }
  </style>
</head>
<body>
  <div class="dir-wrap">
    <div>
      <h1 class="bl-h2">BridgeLocal — Standalone HTML Pages (${PAGES.length})</h1>
      <p class="bl-body-sm" style="margin-top: 4px;">Each page is a 100% self-contained HTML file with inline CSS (&lt;style&gt;) and base64 assets — ready to open or import into Figma.</p>
    </div>
    <div class="dir-grid">
      ${PAGES.map(([slug, label]) => `
        <a class="dir-card" href="${slug}.html">
          <strong style="font-size: 14px;">${label}</strong>
          <span class="dir-slug">${slug}.html</span>
        </a>
      `).join('')}
    </div>
  </div>
</body>
</html>`;
fs.writeFileSync(path.join(OUT_DIR, 'index.html'), indexHtml, 'utf8');
console.log(`Done! Generated ${PAGES.length} standalone HTML files + index.html`);
