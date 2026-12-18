/* ==========================================================================
   BridgeLocal Platform Redesign — SEO Projects Detail & Keyword Tracking
   1:1 Prod Structure · Full Charts, Sparklines, Sub-Tabs & Report Builder
   ========================================================================== */

window.BL_PAGES_SEO_DETAIL = (function () {
  const dState = {
    seoFilter: 'All (49)',
    selectedProject: null, // null = list, object = detail
    projPrimaryTab: 'gsc', // 'gsc' | 'reports'
    gscSubTab: 'overview', // 'overview' | 'top10' | 'queries' | 'map'
    gscTimeframe: '1M',
    gscQueriesRange: '28d',
    mapGridSize: '7x7',
    kwDynMetric: 'Avg position',
    kwMatrixTab: 'All keywords'
  };

  const SEO_PROJECTS = [
    {
      id: 'encounter-studios',
      initial: 'E',
      coverImage: 'assets/cover-windows.jpg',
      name: 'Encounter Studios',
      url: 'sc-domain:encounterstudios.ca',
      city: 'North York, CA',
      lastCheck: '08.12.2026',
      gsc: 'GSC: Full User',
      gscTone: 'info',
      sched: '○ Auto-snap',
      kw: '228', pos: '32.8', clicks: '23', clicksDelta: 8.4,
      spark: '2,18 14,15 26,17 38,11 50,12 64,6',
      sparkColor: '#2E88F4',
      integrations: ['Ads', 'GA', 'GMB', 'GSC', 'KW'],
      activeIntegrations: ['GA', 'GMB', 'GSC', 'KW'],
      reports: '20 reports'
    },
    {
      id: 'brave-homes',
      initial: 'B',
      coverImage: 'assets/cover-roofing.jpg',
      name: 'Brave Homes Inc | General Contractor & Garage Builder Calgary',
      url: 'https://bravehomes.ca/',
      city: 'Calgary, CA',
      lastCheck: '08.12.2026',
      gsc: 'GSC: Full User',
      gscTone: 'info',
      sched: '○ Auto-snap',
      kw: '332', pos: '27.1', clicks: '36', clicksDelta: 14.2,
      spark: '2,19 14,17 26,14 38,15 50,9 64,5',
      sparkColor: '#8B5CF6',
      integrations: ['Ads', 'GA', 'GMB', 'GSC', 'KW'],
      activeIntegrations: ['Ads', 'GA', 'GSC', 'KW'],
      reports: '10 reports'
    },
    {
      id: 'quinn-advisory',
      initial: 'Q',
      coverImage: 'assets/cover-aquatech.jpg',
      name: 'Quinn Advisory Group',
      url: 'https://quinnadvisory.ca/',
      city: 'Calgary, CA',
      lastCheck: '08.12.2026',
      gsc: 'GSC: Owner',
      gscTone: 'success',
      sched: '● Weekly',
      kw: '208', pos: '20.3', clicks: '64', clicksDelta: 21.5,
      spark: '2,20 14,16 26,15 38,10 50,8 64,3',
      sparkColor: '#16A34A',
      integrations: ['Ads', 'GA', 'GMB', 'GSC', 'KW'],
      activeIntegrations: ['GA', 'GMB', 'GSC', 'KW'],
      reports: '20 reports'
    }
  ];

  function bindToasts(root, ctx) {
    root.querySelectorAll('[data-toast]').forEach(el => {
      el.addEventListener('click', e => {
        e.stopPropagation();
        ctx.showToast(el.dataset.toast);
      });
    });
  }

  function miniSparkline(color, pts) {
    return `<svg width="64" height="22" viewBox="0 0 64 22"><polyline fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" points="${pts}" /></svg>`;
  }

  function miniSixWeekBars(vals) {
    return `<div style="display:inline-flex;align-items:flex-end;gap:3px;height:18px;">${vals.map(v => `<span style="width:5px;height:${v}px;border-radius:2px;background:${v >= 14 ? 'var(--bl-green-500)' : v >= 9 ? 'var(--bl-blue-500)' : 'var(--bl-amber-500)'};"></span>`).join('')}</div>`;
  }

  /* ------------------------------------------------------------------------
     1. SEO PROJECTS LIST & DETAIL (/app/seo)
     ------------------------------------------------------------------------ */
  function renderSeoProjects(root, ctx) {
    if (dState.selectedProject) {
      return renderSeoProjectDetail(root, ctx, dState.selectedProject);
    }

    ctx.setTopbar('SEO Projects');
    const q = (dState.seoSearch || '').trim().toLowerCase();
    const list = SEO_PROJECTS.filter(p => !q || p.name.toLowerCase().includes(q) || p.url.toLowerCase().includes(q));
    root.innerHTML = `
      <div class="row-between" style="flex-wrap: wrap; gap: 10px;">
        <div class="row-wrap" style="gap: 14px;">
          <h2 class="bl-h2">SEO Projects</h2>
          <div class="bl-segmented">
            ${['All (49)', '★ Active (41)'].map(f => `
              <button class="bl-segmented-btn ${dState.seoFilter === f ? 'is-active' : ''}" data-seof="${f}" style="padding: 5px 12px; font-size: 12px;">${f}</button>
            `).join('')}
          </div>
        </div>
        <div class="row-wrap" style="gap: 8px;">
          <div class="bl-search-pill" style="width: 220px; height: 34px;">
            <span class="bl-search-pill-icon">${window.blIcon('search', 14)}</span>
            <input id="seo-proj-search" type="search" value="${dState.seoSearch || ''}" placeholder="Search projects..." />
          </div>
          <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Add SEO Project (local preview)">+ Add Project</button>
        </div>
      </div>

      <section class="proj-grid" aria-label="SEO Projects">
        ${list.map(p => `
          <article class="proj-rich-card" data-open-seo="${p.id}">
            <div class="proj-card-banner ${p.coverImage ? 'has-photo' : ''}" ${p.coverImage ? `style="background-image: linear-gradient(180deg, rgba(17,22,40,0.34) 0%, rgba(17,22,40,0.06) 100%), url('${p.coverImage}');"` : ''}>
              <div class="row-wrap" style="gap: 6px; position: relative; z-index: 2;">
                <span class="bl-badge ${p.gscTone === 'success' ? 'bl-badge-success' : 'bl-badge-dark'}" style="font-size: 11px; padding: 4px 10px;">${p.gsc}</span>
                <span class="proj-rating-pill">${p.sched}</span>
              </div>
              <span class="proj-monogram-wrap">
                <span class="proj-monogram">${p.initial || p.name.charAt(0)}</span>
              </span>
            </div>

            <div class="proj-card-body">
              <div style="min-width: 0;">
                <h3 class="proj-card-title" title="${p.name}">&#9733; ${p.name}</h3>
                <div class="proj-card-addr" title="${p.url}">${p.url}</div>
                <div class="proj-card-submeta">${p.city} &middot; ${p.lastCheck}</div>
              </div>

              <div class="proj-pills-row">
                ${p.integrations.map(ig => {
                  const isActive = (p.activeIntegrations || []).includes(ig);
                  return `
                    <span class="proj-loc-chip" title="${ig}: ${isActive ? 'Connected' : 'Not connected'}" style="gap: 5px; ${isActive ? 'background: rgba(185, 131, 255, 0.14); color: var(--text-primary); font-weight: 600;' : 'opacity: 0.48; color: var(--text-muted);'}">
                      <span style="width: 6px; height: 6px; border-radius: 9999px; ${isActive ? 'background: var(--bl-purple-500);' : 'border: 1.5px solid currentColor;'} display: inline-block;"></span>
                      <span>${ig}</span>
                    </span>
                  `;
                }).join('')}
              </div>

              <div class="biz-metrics-row">
                <div class="biz-metric-box is-posts">
                  <span class="biz-metric-label">KEYWORDS</span>
                  <span class="biz-metric-num">${p.kw}</span>
                </div>
                <div class="biz-metric-box is-replies">
                  <span class="biz-metric-label">AVG POS</span>
                  <span class="biz-metric-num">${p.pos}</span>
                </div>
              </div>

              <div class="proj-impr-row">
                <div style="min-width: 0;">
                  <div class="proj-impr-caption">CLICKS &middot; 28D</div>
                  <div class="row-wrap" style="gap: 6px; margin-top: 2px;">
                    <strong style="font-size: 17px; line-height: 1.15;">${p.clicks}</strong>
                    <span class="proj-delta-up">&#9650;${p.clicksDelta || 0}%</span>
                  </div>
                  <div class="bl-body-sm" style="font-size: 11.5px; margin-top: 4px;">
                    ${p.kw} tracked keywords &middot; ${p.reports}
                  </div>
                </div>
                <svg width="68" height="24" viewBox="0 0 68 24" aria-hidden="true" style="flex-shrink: 0;">
                  <polyline fill="none" stroke="${p.sparkColor || '#2E88F4'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" points="${p.spark || '2,18 14,15 26,17 38,11 50,12 64,6'}" />
                </svg>
              </div>

              <div class="stack-md" style="gap: 6px;">
                <span class="bl-kpi-label" style="font-size: 10px;">Quick scans</span>
                <div class="proj-quick-actions" style="flex-wrap: wrap; gap: 5px;">
                  <button class="proj-quick-btn" type="button" data-nav="keyword-tracking" data-seo-scan-nav="keyword-tracking">Keyword Tracking</button>
                  <button class="proj-quick-btn" type="button" data-nav="ai-visibility" data-seo-scan-nav="ai-visibility">AI Visibility</button>
                  <button class="proj-quick-btn" type="button" data-nav="ai-readiness" data-seo-scan-nav="ai-readiness">AI Readiness</button>
                  <button class="proj-quick-btn" type="button" data-nav="ai-prompt-studio" data-seo-scan-nav="ai-prompt-studio">AI Prompt Studio</button>
                </div>
              </div>

              <div class="proj-card-footer">
                <span class="bl-badge bl-badge-tint biz-cat-pill">${p.reports}</span>
                <div class="proj-quick-actions">
                  <button class="proj-quick-btn" type="button" data-seo-jump="${p.id}:gsc">GSC</button>
                  <button class="proj-quick-btn" type="button" data-seo-jump="${p.id}:reports">Reports</button>
                  <button class="proj-quick-btn" type="button" data-toast="Remove ${p.name} (local preview)">Remove</button>
                </div>
              </div>
            </div>
          </article>
        `).join('')}
      </section>
    `;

    const seoSearchInp = document.getElementById('seo-proj-search');
    if (seoSearchInp) {
      seoSearchInp.addEventListener('input', e => {
        dState.seoSearch = e.target.value;
        renderSeoProjects(root, ctx);
        const again = document.getElementById('seo-proj-search');
        if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      });
    }
    root.querySelectorAll('[data-seof]').forEach(b => b.addEventListener('click', () => { dState.seoFilter = b.dataset.seof; renderSeoProjects(root, ctx); }));
    root.querySelectorAll('[data-seo-scan-nav]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const target = btn.dataset.seoScanNav;
        if (window.BL_NAVIGATE) window.BL_NAVIGATE(target);
      });
    });
    root.querySelectorAll('[data-seo-jump]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const [id, tab] = btn.dataset.seoJump.split(':');
        dState.selectedProject = SEO_PROJECTS.find(x => x.id === id) || SEO_PROJECTS[0];
        dState.projPrimaryTab = tab || 'gsc';
        dState.gscSubTab = 'overview';
        renderSeoProjects(root, ctx);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    root.querySelectorAll('[data-open-seo]').forEach(card => {
      card.addEventListener('click', () => {
        dState.selectedProject = SEO_PROJECTS.find(x => x.id === card.dataset.openSeo) || SEO_PROJECTS[0];
        dState.projPrimaryTab = 'gsc';
        dState.gscSubTab = 'overview';
        renderSeoProjects(root, ctx);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    bindToasts(root, ctx);
  }

  function renderSeoProjectDetail(root, ctx, proj) {
    ctx.setTopbar(proj.name);

    const tabLabel = dState.projPrimaryTab === 'reports' ? 'Reports' : 'Google Search Console';
    const crumbItems = [
      { label: 'SEO Projects', id: 'btn-seo-back', nav: 'seo-projects' },
      { label: proj.name },
      { label: tabLabel }
    ];
    if (dState.projPrimaryTab === 'gsc' && dState.gscSubTab) {
      const subMap = { overview: 'Overview', top10: 'Top 10', queries: 'Queries', map: 'Map' };
      crumbItems.push({ label: subMap[dState.gscSubTab] || dState.gscSubTab });
    }
    root.innerHTML = `
      <div class="row-between">
        ${window.blBreadcrumbs ? window.blBreadcrumbs(crumbItems) : `<button class="back-link" id="btn-seo-back">&lsaquo; SEO Projects / ${proj.name}</button>`}
        <div class="row-wrap" style="gap: 8px;">
          <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Edit project (local preview)">Edit project</button>
          <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Add Project (local preview)">+ Add Project</button>
        </div>
      </div>

      <section class="biz-hero-card">
        <div class="biz-hero-top">
          <div>
            <h2 class="bl-h3">${proj.name}</h2>
            <p class="bl-body-sm" style="margin-top: 4px;">${proj.url} &bull; ${proj.city} &middot; Last check: ${proj.lastCheck}</p>
          </div>
          <div class="row-wrap" style="gap: 8px;">
            <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Discover Keywords (local preview)">Discover Keywords</button>
            <button class="bl-btn bl-btn-accent bl-btn-sm" data-toast="Check Now (local preview)">Check Now</button>
            <button class="bl-btn bl-btn-outline bl-btn-sm" disabled>Send Report</button>
          </div>
        </div>

        <nav class="biz-tabs">
          <button class="biz-tab-btn ${dState.projPrimaryTab === 'gsc' ? 'is-active' : ''}" data-seopt="gsc">Google Search Console</button>
          <button class="biz-tab-btn ${dState.projPrimaryTab === 'reports' ? 'is-active' : ''}" data-seopt="reports">Reports</button>
        </nav>
      </section>

      <div id="seo-proj-body" class="stack-md"></div>
    `;

    document.getElementById('btn-seo-back').addEventListener('click', () => {
      dState.selectedProject = null;
      renderSeoProjects(root, ctx);
    });
    root.querySelectorAll('[data-seopt]').forEach(b => {
      b.addEventListener('click', () => {
        dState.projPrimaryTab = b.dataset.seopt;
        renderSeoProjectDetail(root, ctx, proj);
      });
    });

    const body = document.getElementById('seo-proj-body');
    if (dState.projPrimaryTab === 'gsc') renderGscTab(body, ctx, proj);
    else renderReportsTab(body, ctx, proj);
    bindToasts(root, ctx);
  }

  function renderGscTab(body, ctx, proj) {
    const subTabs = [
      { id: 'overview', label: 'Overview' },
      { id: 'top10', label: 'Top 10' },
      { id: 'queries', label: 'Top Queries & Pages' },
      { id: 'map', label: 'Position Map' }
    ];

    let inner = '';
    if (dState.gscSubTab === 'overview') {
      inner = `
        <!-- 6 KPI Cards -->
        <div class="grid-6">
          ${[
            ['Visibility', '3.3', '+0 vs last month', 'flat'],
            ['Avg Position', '32.8', '-1.1 improved', 'up'],
            ['Top 3', '3', '+0 keywords', 'flat'],
            ['Top 10', '9', '+0 keywords', 'flat'],
            ['Clicks', '23', '+5 vs last month', 'up'],
            ['Impressions', '1,216', '+85 vs last month', 'up']
          ].map(([l, v, s, tn]) => `
            <div class="bl-kpi-card">
              <span class="bl-kpi-label">${l}</span>
              <span style="font-size: 22px; font-weight: 700;">${v}</span>
              <span class="proj-delta-${tn}" style="font-size: 11px;">${s}</span>
            </div>
          `).join('')}
        </div>

        <!-- Keyword Position Trend Chart -->
        <div class="bl-card stack-md">
          <div class="row-between">
            <div>
              <h3 class="bl-h4">Keyword position trend</h3>
              <div class="bl-rank-legend" style="margin-top: 6px;">
                <span class="bl-rank-legend-item"><span class="bl-dot bl-dot-success"></span>Top 3</span>
                <span class="bl-rank-legend-item"><span class="bl-dot" style="background: var(--bl-blue-500);"></span>4–10</span>
                <span class="bl-rank-legend-item"><span class="bl-dot bl-dot-warning"></span>11–20</span>
                <span class="bl-rank-legend-item"><span class="bl-dot" style="background: var(--bl-gray-400);"></span>21+</span>
              </div>
            </div>
            <div class="bl-segmented">
              ${['1W', '1M', '3M', '1Y'].map(tf => `
                <button class="bl-segmented-btn ${dState.gscTimeframe === tf ? 'is-active' : ''}" data-gsctf="${tf}" style="padding: 4px 11px; font-size: 12px;">${tf}</button>
              `).join('')}
            </div>
          </div>
          <svg viewBox="0 0 640 130" width="100%" height="130" preserveAspectRatio="none">
            <defs>
              <linearGradient id="gscPosGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#2E88F4" stop-opacity="0.22" />
                <stop offset="100%" stop-color="#2E88F4" stop-opacity="0.0" />
              </linearGradient>
            </defs>
            <path d="M20,96 L110,88 L200,82 L290,74 L380,78 L470,62 L560,54 L620,46 L620,124 L20,124 Z" fill="url(#gscPosGrad)" />
            <polyline fill="none" stroke="#2E88F4" stroke-width="2.5" points="20,96 110,88 200,82 290,74 380,78 470,62 560,54 620,46" />
            ${[[20,96],[110,88],[200,82],[290,74],[380,78],[470,62],[560,54],[620,46]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#2E88F4" />`).join('')}
          </svg>
          <div class="row-between bl-body-sm" style="font-size: 11px;">
            <span>11-09</span><span>11-16</span><span>11-23</span><span>11-30</span><span>12-08</span>
          </div>
        </div>

        <!-- Scan History Strip -->
        <div class="bl-card row-wrap" style="padding: 14px 18px; gap: 8px;">
          <span class="bl-caption" style="margin-right: 6px;">Scan history</span>
          ${['Dec 8', 'Dec 7', 'Dec 4', 'Dec 1', 'Nov 28', 'Nov 24', 'Nov 19'].map((d, i) => `
            <span class="bl-chip ${i === 0 ? 'is-active' : ''}">${d}</span>
          `).join('')}
        </div>

        <!-- Organic Search Positions Table -->
        <div class="bl-card stack-md">
          <div class="row-between">
            <div>
              <h3 class="bl-h4">Organic search positions <span class="bl-body-sm">(228 keywords)</span></h3>
              <div class="row-wrap" style="gap: 6px; margin-top: 8px;">
                <span class="bl-chip">Positions &darr;</span>
                <span class="bl-chip">Intent &darr;</span>
                <span class="bl-chip">Volume &darr;</span>
                <span class="bl-chip">SERP features &darr;</span>
                <span class="bl-chip">Advanced filters</span>
              </div>
            </div>
            <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Fetch Volumes (local preview)">Fetch Volumes</button>
          </div>
          <div class="bl-table-wrap">
            <table class="bl-table">
              <thead><tr><th>Keyword</th><th>Position</th><th>Volume</th><th>Traffic</th><th>KD%</th><th>CTR</th><th>Change</th></tr></thead>
              <tbody>
                <tr><td><strong>encounter studios</strong></td><td><span class="bl-rank-pill" style="background: var(--bl-green-500);">1.2</span></td><td>210</td><td>14</td><td>18%</td><td>6.7%</td><td class="proj-delta-up">+1.0</td></tr>
                <tr><td><strong>film studio rental north york</strong></td><td><span class="bl-rank-pill" style="background: var(--bl-green-500);">2.4</span></td><td>140</td><td>6</td><td>29%</td><td>4.2%</td><td class="proj-delta-up">+3.2</td></tr>
                <tr><td><strong>av production company toronto</strong></td><td><span class="bl-rank-pill" style="background: var(--bl-blue-500);">7.8</span></td><td>320</td><td>3</td><td>44%</td><td>1.1%</td><td class="proj-delta-up">+1.5</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (dState.gscSubTab === 'top10') {
      inner = `
        <div class="bl-card stack-md">
          <div><h3 class="bl-h4">Top 10 Keywords</h3><p class="bl-body-sm">Last 7 days &middot; 285 queries in GSC</p></div>
          <div class="bl-table-wrap">
            <table class="bl-table">
              <thead><tr><th>Rank</th><th>Keyword</th><th>Position</th><th>Clicks</th><th>Impressions</th><th>CTR</th></tr></thead>
              <tbody>
                ${[
                  [1, 'encounter studios', '1.2', 14, 182, '7.7%'],
                  [2, 'encounter studios toronto', '1.6', 5, 96, '5.2%'],
                  [3, 'film studio rental north york', '2.4', 4, 128, '3.1%'],
                  [4, 'voice over studio toronto', '5.8', 2, 164, '1.2%']
                ].map(([rk, kw, pos, cl, imp, ctr]) => `
                  <tr>
                    <td><span class="bl-rank-pill" style="min-width: 26px;">${rk}</span></td>
                    <td><strong>${kw}</strong></td>
                    <td><span class="bl-badge ${Number(pos) <= 3 ? 'bl-badge-success' : 'bl-badge-warning'}">${pos}</span></td>
                    <td><strong>${cl}</strong></td>
                    <td>${imp}</td>
                    <td>${ctr}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (dState.gscSubTab === 'queries') {
      inner = `
        <div class="row-between">
          <span class="bl-body-sm">Google Search Console &middot; sorted by clicks (highest first)</span>
          <div class="bl-segmented">
            ${['7d', '28d', '90d'].map(r => `<button class="bl-segmented-btn ${dState.gscQueriesRange === r ? 'is-active' : ''}" data-gscqr="${r}" style="padding: 4px 12px; font-size: 12px;">${r}</button>`).join('')}
          </div>
        </div>
        <div class="grid-2">
          <div class="bl-table-wrap">
            <table class="bl-table">
              <thead><tr><th>Top queries (510)</th><th>&darr; Clicks</th><th>Impr.</th></tr></thead>
              <tbody>
                <tr><td><strong>encounter studios</strong></td><td>14</td><td>182</td></tr>
                <tr><td><strong>film studio north york</strong></td><td>6</td><td>148</td></tr>
                <tr><td><strong>sound stage rental toronto</strong></td><td>3</td><td>219</td></tr>
              </tbody>
            </table>
          </div>
          <div class="bl-table-wrap">
            <table class="bl-table">
              <thead><tr><th>Top pages (19)</th><th>&darr; Clicks</th><th>Impr.</th></tr></thead>
              <tbody>
                <tr><td><strong>https://encounterstudios.ca/</strong></td><td>16</td><td>640</td></tr>
                <tr><td><strong>https://encounterstudios.ca/studio-rental</strong></td><td>5</td><td>312</td></tr>
                <tr><td><strong>https://encounterstudios.ca/voice-over</strong></td><td>2</td><td>198</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else {
      const pins = [1,2,1,3,4,6,8, 1,1,2,2,3,5,7, 2,1,1,1,2,4,6, 3,2,1,1,2,3,5, 4,3,2,2,3,4,6, 6,4,3,3,4,5,8, 9,7,5,4,6,8,11];
      inner = `
        <div class="bl-card stack-md">
          <div class="row-between">
            <div class="row-wrap" style="gap: 8px;">
              <select class="bl-select" style="width: auto; height: 34px; font-size: 12.5px;"><option>av production company toronto</option><option>film studio rental north york</option></select>
              <div class="bl-segmented">
                ${['3x3', '5x5', '7x7', '9x9'].map(g => `<button class="bl-segmented-btn ${dState.mapGridSize === g ? 'is-active' : ''}" data-mgs="${g}" style="padding: 4px 10px; font-size: 12px;">${g}</button>`).join('')}
              </div>
              <span class="bl-chip is-active">Google</span>
              <span class="bl-chip">Satellite</span>
            </div>
            <button class="bl-btn bl-btn-accent bl-btn-sm" data-toast="Check Position Map (local preview)">Check Now</button>
          </div>
          <div class="bl-rank-legend">
            <span class="bl-rank-legend-item"><span class="bl-dot bl-dot-success"></span>Top 3</span>
            <span class="bl-rank-legend-item"><span class="bl-dot bl-dot-warning"></span>Top 10</span>
            <span class="bl-rank-legend-item"><span class="bl-dot" style="background:#F97316;"></span>Top 20</span>
            <span class="bl-rank-legend-item"><span class="bl-dot bl-dot-danger"></span>20+</span>
            <span class="bl-rank-legend-item"><span class="bl-dot" style="background:var(--bl-gray-400);"></span>No data</span>
          </div>
          <div class="footprint-map" style="height: auto; padding: 26px;">
            <div style="display: grid; grid-template-columns: repeat(7, 34px); gap: 10px;">
              ${pins.map(n => `<span class="bl-pin ${n <= 3 ? 'bl-pin-top' : n <= 10 ? 'bl-pin-mid' : 'bl-pin-low'}" style="width: 34px; height: 34px; font-size: 12px;">${n}</span>`).join('')}
            </div>
          </div>
        </div>
      `;
    }

    body.innerHTML = `
      <div class="bl-chip-group">
        ${subTabs.map(s => `<button class="bl-chip ${dState.gscSubTab === s.id ? 'is-active' : ''}" data-gscst="${s.id}">${s.label}</button>`).join('')}
      </div>
      ${inner}
    `;

    body.querySelectorAll('[data-gscst]').forEach(b => b.addEventListener('click', () => { dState.gscSubTab = b.dataset.gscst; renderGscTab(body, ctx, proj); }));
    body.querySelectorAll('[data-gsctf]').forEach(b => b.addEventListener('click', () => { dState.gscTimeframe = b.dataset.gsctf; renderGscTab(body, ctx, proj); }));
    body.querySelectorAll('[data-gscqr]').forEach(b => b.addEventListener('click', () => { dState.gscQueriesRange = b.dataset.gscqr; renderGscTab(body, ctx, proj); }));
    body.querySelectorAll('[data-mgs]').forEach(b => b.addEventListener('click', () => { dState.mapGridSize = b.dataset.mgs; renderGscTab(body, ctx, proj); }));
    bindToasts(body, ctx);
  }

  function renderReportsTab(body, ctx, proj) {
    body.innerHTML = `
      <div class="grid-asymmetric">
        <div class="stack-md">
          <div class="bl-card stack-md">
            <span class="bl-caption">&bull; Report settings</span>
            <div class="row-between">
              <label class="bl-switch"><input type="checkbox" /><span>Hide negative change indicators</span></label>
              <div class="bl-segmented">
                <button class="bl-segmented-btn" style="padding: 4px 12px; font-size: 12px;">Weekly (7d)</button>
                <button class="bl-segmented-btn is-active" style="padding: 4px 12px; font-size: 12px;">Monthly</button>
              </div>
            </div>
          </div>

          <div class="bl-card stack-md">
            <span class="bl-caption">1 Cover &middot; Business profile &amp; 2 Analytics / Leads / Keywords / AI Visibility</span>
            <div class="stack-md" style="gap: 8px;">
              <label class="bl-switch"><input type="checkbox" checked /><span>1 Cover · Business profile (From Google)</span></label>
              <label class="bl-switch"><input type="checkbox" checked /><span>2 Google Analytics · Include performance-health summary</span></label>
              <label class="bl-switch"><input type="checkbox" checked /><span>2b Organic Leads · Include Organic Leads page</span></label>
              <label class="bl-switch"><input type="checkbox" checked /><span>3 Keyword Tracking · Include 15 keywords (★ Starred)</span></label>
              <label class="bl-switch"><input type="checkbox" checked /><span>★ AI Visibility · Include latest scan (38% visible)</span></label>
            </div>
          </div>

          <!-- 5 Position Trend Chart Live Print Preview -->
          <div class="bl-card stack-md">
            <div class="row-between">
              <label class="bl-switch"><input type="checkbox" checked /><span><strong>5 Position trend chart</strong> (8-day GSC trend)</span></label>
              <span class="bl-badge bl-badge-success">avg #37.2 &middot; &#9650; 7.8 better</span>
            </div>
            <div style="padding: 16px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);">
              <div class="row-between" style="font-size: 11.5px; margin-bottom: 8px;">
                <strong>GSC POSITION TREND &mdash; site-wide &middot; last 8 days</strong>
                <span class="bl-body-sm">22 clicks &middot; 2,120 impressions total</span>
              </div>
              <svg viewBox="0 0 560 90" width="100%" height="90" preserveAspectRatio="none">
                <polyline fill="none" stroke="#2E88F4" stroke-width="2.5" points="10,74 90,62 170,56 250,48 330,44 410,36 490,28 550,22" />
                <polyline fill="none" stroke="#B983FF" stroke-width="2" stroke-dasharray="4 4" points="10,68 90,64 170,58 250,52 330,48 410,44 490,40 550,34" />
              </svg>
            </div>
          </div>

          <div class="bl-card stack-md">
            <span class="bl-caption">6 Maps &middot; 7 Work summary &middot; 8 Custom pages</span>
            <div class="bl-field"><label class="bl-label">GBP Work Done (0 posts · 0 replies · 0 photos)</label><textarea class="bl-textarea" style="min-height: 68px;" placeholder="Summary of GBP, Content, Links, Ads, and SEO work this period..."></textarea></div>
            <div class="row-between">
              <label class="bl-switch"><input type="checkbox" checked /><span>Auto-save report after generation</span></label>
              <button class="bl-btn bl-btn-primary" data-toast="Generated PDF report (local preview)">Generate Report</button>
            </div>
          </div>
        </div>

        <!-- Sticky Right Sidebar -->
        <div class="stack-md">
          <div class="bl-card stack-md">
            <span class="bl-caption">Current SEO Data</span>
            <div class="kv-list">
              <div class="kv-row"><span class="kv-key">Keywords</span><span class="kv-val">${proj.kw}</span></div>
              <div class="kv-row"><span class="kv-key">Avg Position</span><span class="kv-val">${proj.pos}</span></div>
              <div class="kv-row"><span class="kv-key">Clicks (30d)</span><span class="kv-val">${proj.clicks}</span></div>
            </div>
          </div>
          <div class="bl-card stack-md">
            <span class="bl-caption">Past Reports (${proj.reports})</span>
            <div class="kv-list">
              <div class="kv-row"><span><strong>Nov 2026 Monthly</strong></span><span class="row-wrap" style="gap: 6px;"><button class="bl-btn bl-btn-ghost bl-btn-sm" data-toast="View Nov 2026 report">View</button><button class="bl-btn bl-btn-ghost bl-btn-sm" data-toast="Edit report">Edit</button></span></div>
              <div class="kv-row"><span><strong>Oct 2026 Monthly</strong></span><span class="row-wrap" style="gap: 6px;"><button class="bl-btn bl-btn-ghost bl-btn-sm" data-toast="View Oct 2026 report">View</button><button class="bl-btn bl-btn-ghost bl-btn-sm" data-toast="Edit report">Edit</button></span></div>
            </div>
          </div>
        </div>
      </div>
    `;
    bindToasts(body, ctx);
  }

  /* ------------------------------------------------------------------------
     2. KEYWORD TRACKING (/app/tracking — 1:1 Prod Structure & All 15 Keywords)
     ------------------------------------------------------------------------ */
  function renderKeywordTracking(root, ctx) {
    ctx.setTopbar('Keyword Tracking');
    const topKpis = [
      { l: 'Total Keywords', v: '15', sub: 'across 0 categories', c: '#B983FF', pts: '2,14 16,14 32,12 48,10 62,10' },
      { l: 'Average Position', v: '2.5', sub: '↑ +1.2 this week', c: '#2E88F4', pts: '2,18 16,15 32,12 48,9 62,5' },
      { l: 'Visibility', v: '36%', sub: '↑ +5 this week', c: '#22C55E', pts: '2,18 16,16 32,12 48,8 62,6' },
      { l: 'Top 3 Keywords', v: '12', sub: '↑ +3 this week', c: '#B983FF', pts: '2,18 16,14 32,11 48,8 62,4' },
      { l: 'Top 10 Keywords', v: '12', sub: '↑ +3 this week', c: '#F59E0B', pts: '2,16 16,13 32,10 48,7 62,5' },
      { l: 'Local Pack', v: '12', sub: '↑ +3 this week', c: '#22C55E', pts: '2,17 16,14 32,11 48,7 62,4' }
    ];

    const matrixTabs = ['All keywords', '★ Starred (5)', 'History', 'Organic', 'Local pack', 'AI Overview (13)', 'Competitors', 'GBP visibility'];
    const kwRows = [
      { kw: 'film studio rental North York', starred: true, type: 'Local pack', pos: '3', prev: '2', chg: '↓ -1', bars: [12,14,15,16,16,13], serp: 'Map pack #3', ai: 'AI Overview shown · not cited' },
      { kw: 'film studio Toronto', starred: true, type: 'Local pack', pos: '2', prev: '3', chg: '↑ +1', bars: [10,12,13,14,14,16], serp: 'Map pack #2', ai: 'AI Overview shown · cited' },
      { kw: 'recording studio Toronto', starred: true, type: 'Organic', pos: '—', prev: '—', chg: '— no change', bars: [2,2,2,2,2,2], serp: 'Google Search', ai: 'AI Overview shown · not cited' },
      { kw: 'post production Toronto', starred: true, type: 'Local pack', pos: '3', prev: '3', chg: '— no change', bars: [13,13,13,13,13,13], serp: 'Map pack #3', ai: 'AI Overview shown · not cited' },
      { kw: 'music production Toronto', starred: true, type: 'Local pack', pos: '3', prev: '—', chg: '+ New', bars: [2,2,2,2,12,14], serp: 'Map pack #3', ai: 'AI Overview shown · not cited' },
      { kw: 'film studios', starred: false, type: 'Local pack', pos: '3', prev: '3', chg: '— no change', bars: [13,13,13,13,13,13], serp: 'Map pack #3', ai: 'AI Overview shown · not cited' },
      { kw: 'post production services', starred: false, type: 'Local pack', pos: '3', prev: '17', chg: '↑ +14', bars: [4,5,6,6,8,14], serp: 'Map pack #3', ai: 'AI Overview shown · not cited' },
      { kw: 'post production studio', starred: false, type: 'Local pack', pos: '3', prev: '3', chg: '— no change', bars: [12,12,13,13,13,13], serp: 'Map pack #3', ai: 'AI Overview shown · not cited' },
      { kw: 'music production studio', starred: false, type: 'Local pack', pos: '3', prev: '—', chg: '+ New', bars: [2,2,2,2,12,13], serp: 'Map pack #3', ai: 'AI Overview shown · not cited' },
      { kw: 'voice over studio', starred: false, type: 'Local pack', pos: '2', prev: '2', chg: '— no change', bars: [15,15,16,16,16,16], serp: 'Map pack #2', ai: 'AI Overview shown · cited' },
      { kw: 'post production North York', starred: false, type: 'Local pack', pos: '3', prev: '2', chg: '↓ -1', bars: [15,15,15,15,15,13], serp: 'Map pack #3', ai: 'AI Overview shown · not cited' },
      { kw: 'film studio North York', starred: false, type: 'Local pack', pos: '1', prev: '1', chg: '— no change', bars: [18,18,18,18,18,18], serp: 'Map pack #1', ai: 'AI Overview shown · cited' },
      { kw: 'film studio rental Toronto', starred: false, type: 'Local pack', pos: '1', prev: '1', chg: '— no change', bars: [18,18,18,18,18,18], serp: 'Map pack #1', ai: 'AI Overview shown · cited' },
      { kw: 'commercial video production Toronto', starred: false, type: 'Organic', pos: '—', prev: '—', chg: '— no change', bars: [2,2,2,2,2,2], serp: 'Google Search', ai: '—' },
      { kw: 'video production company Toronto', starred: false, type: 'Organic', pos: '—', prev: '—', chg: '— no change', bars: [2,2,2,2,2,2], serp: 'Google Search', ai: '—' }
    ];

    let matrixContent = '';
    if (dState.kwMatrixTab === 'Competitors') {
      matrixContent = `
        <div class="bl-table-wrap">
          <table class="bl-table">
            <thead><tr><th>Competitor</th><th>Keywords Ranked</th><th>Avg Position</th><th>Best Position</th></tr></thead>
            <tbody>
              <tr style="background: var(--bl-purple-50);"><td><strong>sc-domain:encounterstudios.ca</strong></td><td>12</td><td>2.5</td><td><span class="bl-rank-pill">#1</span></td></tr>
              <tr><td>facebook.com</td><td>9</td><td>6.6</td><td><span class="bl-rank-pill" style="background:var(--bl-gray-400);">#3</span></td></tr>
              <tr><td>canpages.ca</td><td>8</td><td>2.9</td><td><span class="bl-rank-pill">#1</span></td></tr>
            </tbody>
          </table>
        </div>
      `;
    } else if (dState.kwMatrixTab === 'GBP visibility') {
      matrixContent = `
        <div class="grid-3">
          <div class="bl-kpi-card"><span class="bl-kpi-label">In Google map pack</span><span class="bl-kpi-value">12 / 15</span></div>
          <div class="bl-kpi-card"><span class="bl-kpi-label">Local Pack visibility</span><span class="bl-kpi-value">80%</span></div>
          <div class="bl-kpi-card"><span class="bl-kpi-label">Avg map pack position</span><span class="bl-kpi-value">#2.5</span></div>
        </div>
        <div class="bl-table-wrap">
          <table class="bl-table">
            <thead><tr><th>Keyword</th><th>Map Pack Position</th><th>SERP Feature</th></tr></thead>
            <tbody>
              ${kwRows.filter(r => r.type === 'Local pack').map(r => `<tr><td><strong>${r.kw}</strong></td><td><span class="bl-rank-pill">#${r.pos}</span></td><td>${r.serp}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else {
      const filtered = kwRows.filter(r => {
        if (dState.kwMoveFilter === 'improved' && !r.chg.includes('+')) return false;
        if (dState.kwMoveFilter === 'declined' && !r.chg.includes('-')) return false;
        if (dState.kwMoveFilter === 'new' && r.chg !== 'New') return false;
        if (dState.kwMatrixTab.includes('Starred')) return r.starred;
        if (dState.kwMatrixTab === 'Organic') return r.type === 'Organic';
        if (dState.kwMatrixTab === 'Local pack') return r.type === 'Local pack';
        return true;
      });
      const isAiTab = dState.kwMatrixTab.includes('AI Overview');
      matrixContent = `
        <div class="bl-table-wrap">
          <table class="bl-table">
            <thead>
              <tr>
                <th>Keyword</th><th>Type</th><th>Position</th><th>Last Week</th><th>Change</th><th>6-Week Trend</th><th>${isAiTab ? 'AI Overview' : 'SERP Feature'}</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(r => `
                <tr style="${r.starred ? 'background: var(--bl-purple-50);' : ''}">
                  <td><strong>${r.starred ? '&#9733; ' : ''}${r.kw}</strong></td>
                  <td><span class="bl-badge ${r.type === 'Local pack' ? 'bl-badge-success' : 'bl-badge-info'}">${r.type}</span></td>
                  <td>${r.pos === '—' ? '<span class="bl-body-sm">—</span>' : `<span class="bl-rank-pill" style="background: var(--bl-green-500);">${r.pos}</span>`}</td>
                  <td class="bl-body-sm">${r.prev}</td>
                  <td><span class="${r.chg.includes('↑') || r.chg.includes('New') ? 'proj-delta-up' : r.chg.includes('↓') ? 'proj-delta-down' : 'proj-delta-flat'}">${r.chg}</span></td>
                  <td>${miniSixWeekBars(r.bars)}</td>
                  <td><span class="bl-badge ${r.serp.includes('Map pack') ? 'bl-badge-success' : 'bl-badge-neutral'}">${isAiTab ? r.ai : r.serp}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="row-between">
        <div>
          <h2 class="bl-h2">Keyword Tracking</h2>
          <p class="bl-body-sm" style="margin-top: 4px;">Track live Google positions for your manual keywords &mdash; organic, local pack &amp; SERP features.</p>
        </div>
        <div class="row-wrap" style="gap: 8px;">
          <select class="bl-select" style="width: auto; height: 36px; font-size: 13px;"><option>★ Encounter Studios</option></select>
          <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Find on Google (local preview)">+ Find on Google</button>
        </div>
      </div>

      <div class="row-between">
        <div class="row-wrap" style="gap: 10px;">
          <span class="bl-body-sm">Live Google positions via DataForSEO &middot; scanned weekly (or on demand)</span>
          <select class="bl-select" style="width: auto; height: 34px; font-size: 12px;"><option>Latest scan (Dec 07, 2026, 14:45)</option></select>
          <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Edit Date">Date</button>
        </div>
        <div class="row-wrap" style="gap: 8px;">
          <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Add keywords">+ Add keywords</button>
          <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Redo scan">${window.blIcon('refresh', 13)} Redo scan</button>
          <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Scan now (local preview)">&#9654; Scan now (15 kw &middot; ~$0.14)</button>
        </div>
      </div>

      <!-- Row 1: All 6 Sparkline KPI Cards in 1 Row -->
      <div class="grid-6">
        ${topKpis.map(k => `
          <div class="bl-kpi-card" style="padding: 14px 16px;">
            <span class="bl-kpi-label" style="font-size: 10px;">${k.l}</span>
            <div class="row-between" style="align-items: flex-end; margin-top: 4px; gap: 6px;">
              <div>
                <div style="font-size: 22px; font-weight: 700; line-height: 1.1;">${k.v}</div>
                <div class="${k.sub.includes('↑') ? 'proj-delta-up' : 'bl-body-sm'}" style="font-size: 10.5px; margin-top: 4px;">${k.sub}</div>
              </div>
              ${miniSparkline(k.c, k.pts)}
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Row 2: 4 Clickable Movement Cards -->
      <div class="grid-4">
        <button type="button" data-kwmove="improved" class="bl-card dash-kpi-card ${dState.kwMoveFilter === 'improved' ? 'is-selected' : ''} row-between" style="border:none; cursor:pointer; padding: 12px 16px; width:100%;"><span class="proj-delta-up">&uarr; Improved</span><strong>2</strong></button>
        <button type="button" data-kwmove="declined" class="bl-card dash-kpi-card ${dState.kwMoveFilter === 'declined' ? 'is-selected' : ''} row-between" style="border:none; cursor:pointer; padding: 12px 16px; width:100%;"><span class="proj-delta-down">&darr; Declined</span><strong>2</strong></button>
        <button type="button" data-kwmove="new" class="bl-card dash-kpi-card ${dState.kwMoveFilter === 'new' ? 'is-selected' : ''} row-between" style="border:none; cursor:pointer; padding: 12px 16px; width:100%;"><span style="color: var(--bl-blue-500); font-weight: 600; font-size: 12px;">&#10022; New Rankings</span><strong>2</strong></button>
        <button type="button" data-kwmove="all" class="bl-card dash-kpi-card row-between" style="border:none; cursor:pointer; padding: 12px 16px; width:100%;"><span class="bl-body-sm">&times; Lost Rankings</span><strong>0</strong></button>
      </div>

      <!-- Row 3: Position Distribution Donut + Avg Position Trend -->
      <div class="grid-2">
        <div class="bl-card stack-md">
          <h3 class="bl-h4">Position Distribution</h3>
          <div class="row-wrap" style="gap: 22px;">
            <div class="scan-ring" style="width: 96px; height: 96px; background: conic-gradient(var(--bl-green-500) 0% 80%, var(--bg-surface-subtle) 80% 100%);">
              <div class="scan-ring-inner" style="width: 68px; height: 68px; font-size: 16px;">80%</div>
            </div>
            <div class="kv-list" style="flex: 1; gap: 6px;">
              <div class="kv-row" style="padding-bottom: 5px;"><span class="kv-key"><span class="bl-dot bl-dot-success"></span> Top 3</span><span class="kv-val">12 <span class="bl-body-sm">80%</span></span></div>
              <div class="kv-row" style="padding-bottom: 5px;"><span class="kv-key"><span class="bl-dot" style="background:var(--bl-blue-500);"></span> 4–10</span><span class="kv-val">0 <span class="bl-body-sm">0%</span></span></div>
              <div class="kv-row" style="padding-bottom: 5px;"><span class="kv-key"><span class="bl-dot bl-dot-warning"></span> 11–20 / 21–100</span><span class="kv-val">0 <span class="bl-body-sm">0%</span></span></div>
              <div class="kv-row" style="padding-bottom: 5px;"><span class="kv-key"><span class="bl-dot" style="background:var(--bl-gray-400);"></span> Not ranked</span><span class="kv-val">3 <span class="bl-body-sm">20%</span></span></div>
              <div class="kv-row" style="padding-bottom: 0;"><span class="kv-key"><strong>Total</strong></span><span class="kv-val">15</span></div>
            </div>
          </div>
        </div>

        <div class="bl-card stack-md">
          <div><h3 class="bl-h4">Average Position Trend</h3><p class="bl-body-sm">across the last 6 scans &middot; lower is better</p></div>
          <svg viewBox="0 0 420 110" width="100%" height="110" preserveAspectRatio="none">
            <polyline fill="none" stroke="#2E88F4" stroke-width="2.5" points="40,74 115,62 190,82 265,30 340,26 400,24" />
            ${[[40,74],[115,62],[190,82],[265,30],[340,26],[400,24]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="4" fill="#2E88F4" />`).join('')}
          </svg>
        </div>
      </div>

      <!-- Row 4: Full-Width Dynamics Dual-Line Chart + Inline Starred Matrix -->
      <div class="bl-card stack-md">
        <div class="row-between">
          <div>
            <h3 class="bl-h4">Dynamics</h3>
            <p class="bl-body-sm">Avg position across 20 scans &middot; all keywords vs your &#9733; starred money keywords</p>
          </div>
          <div class="bl-segmented">
            ${['Avg position', '% in top 3', '% in top 10'].map(m => `
              <button class="bl-segmented-btn ${dState.kwDynMetric === m ? 'is-active' : ''}" data-kwm="${m}" style="padding: 5px 12px; font-size: 12px;">${m}</button>
            `).join('')}
          </div>
        </div>

        <div class="row-wrap" style="gap: 14px; font-size: 12px;">
          <span><span class="bl-dot" style="background: #2E88F4;"></span> All keywords (<strong>#2.5</strong>)</span>
          <span><span class="bl-dot bl-dot-warning"></span> &#9733; Starred (<strong>#2.8</strong>)</span>
        </div>

        <svg viewBox="0 0 640 120" width="100%" height="120" preserveAspectRatio="none">
          <polyline fill="none" stroke="#2E88F4" stroke-width="2.2" points="16,66 72,48 128,58 184,46 240,56 296,42 352,48 408,44 464,46 520,48 576,20 624,18" />
          <polyline fill="none" stroke="#D97706" stroke-width="2.2" points="16,108 72,82 128,60 184,38 240,18 296,18 352,18 408,18 464,18 520,42 576,18 624,18" />
          ${[[16,66],[72,48],[128,58],[184,46],[240,56],[296,42],[352,48],[408,44],[464,46],[520,48],[576,20],[624,18]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#2E88F4" />`).join('')}
          ${[[16,108],[72,82],[128,60],[184,38],[240,18],[296,18],[352,18],[408,18],[464,18],[520,42],[576,18],[624,18]].map(([x,y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="#D97706" />`).join('')}
        </svg>
        <div class="row-between bl-body-sm" style="font-size: 11px;">
          <span>Jul 13</span><span>Jul 20</span><span>Aug 17</span><span>Sep 29</span><span>Oct 30</span><span>Nov 12</span><span>Nov 30</span><span>Dec 07</span>
        </div>

        <!-- Inline Starred Matrix inside Dynamics -->
        <div class="bl-table-wrap" style="margin-top: 4px;">
          <table class="bl-table" style="font-size: 12px;">
            <thead>
              <tr><th>&#9733; Keyword</th><th>Change</th><th>Jul 13</th><th>Jul 20</th><th>Jul 27</th><th>Sep 29</th><th>Oct 30</th><th>Nov 12</th><th>Nov 30</th><th>Dec 07</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>&#9733; film studio rental North York</strong></td><td class="proj-delta-up">+35</td><td>38</td><td>—</td><td>29</td><td>2</td><td>2</td><td>2</td><td>2</td><td><strong class="proj-delta-up">3</strong></td></tr>
              <tr><td><strong>&#9733; film studio Toronto</strong></td><td class="proj-delta-up">+1</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>3</td><td><strong class="proj-delta-up">2</strong></td></tr>
              <tr><td><strong>&#9733; recording studio Toronto</strong></td><td class="bl-body-sm">—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td></tr>
              <tr><td><strong>&#9733; post production Toronto</strong></td><td class="bl-body-sm">—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>3</td><td>3</td></tr>
              <tr><td><strong>&#9733; music production Toronto</strong></td><td class="proj-delta-up">+23</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td><strong class="proj-delta-up">3</strong></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Row 5: Biggest Winners & Biggest Losers Tables -->
      <div class="grid-2">
        <div class="bl-card stack-md">
          <h3 class="bl-h4">Biggest Winners</h3>
          <div class="bl-table-wrap">
            <table class="bl-table" style="font-size: 12.5px;">
              <thead><tr><th>Keyword</th><th>Current</th><th>Previous</th><th>Change</th><th>Volume</th></tr></thead>
              <tbody>
                <tr><td><strong>post production services</strong></td><td>3</td><td>17</td><td class="proj-delta-up">&uarr; +14</td><td>480</td></tr>
                <tr><td><strong>film studio Toronto</strong></td><td>2</td><td>3</td><td class="proj-delta-up">&uarr; +1</td><td>—</td></tr>
              </tbody>
            </table>
          </div>
        </div>
        <div class="bl-card stack-md">
          <h3 class="bl-h4">Biggest Losers</h3>
          <div class="bl-table-wrap">
            <table class="bl-table" style="font-size: 12.5px;">
              <thead><tr><th>Keyword</th><th>Current</th><th>Previous</th><th>Change</th><th>Volume</th></tr></thead>
              <tbody>
                <tr><td><strong>post production North York</strong></td><td>3</td><td>2</td><td class="proj-delta-down">&darr; -1</td><td>—</td></tr>
                <tr><td><strong>film studio rental North York</strong></td><td>3</td><td>2</td><td class="proj-delta-down">&darr; -1</td><td>—</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Row 6: 8 Rankings Matrix Sub-Tabs + All 15 Keywords -->
      <div class="stack-md">
        <nav class="biz-tabs" style="border-top: none; padding-top: 0;">
          ${matrixTabs.map(tb => `<button class="biz-tab-btn ${dState.kwMatrixTab === tb ? 'is-active' : ''}" data-kwtab="${tb}">${tb}</button>`).join('')}
        </nav>
        ${matrixContent}
      </div>
    `;

    root.querySelectorAll('[data-kwm]').forEach(b => b.addEventListener('click', () => { dState.kwDynMetric = b.dataset.kwm; renderKeywordTracking(root, ctx); }));
    root.querySelectorAll('[data-kwmove]').forEach(b => b.addEventListener('click', () => {
      const val = b.dataset.kwmove;
      dState.kwMoveFilter = (val === 'all' || dState.kwMoveFilter === val) ? null : val;
      renderKeywordTracking(root, ctx);
    }));
    root.querySelectorAll('[data-kwtab]').forEach(b => b.addEventListener('click', () => { dState.kwMatrixTab = b.dataset.kwtab; renderKeywordTracking(root, ctx); }));
    bindToasts(root, ctx);
  }

  return { renderSeoProjects, renderKeywordTracking };
})();
