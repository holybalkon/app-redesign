/* ==========================================================================
   BridgeLocal Platform Redesign — AI Visibility, AI Readiness, Prompt Studio,
   Grid Scan & Listings (1:1 Prod Structure · Full Charts & Interactive Tabs)
   ========================================================================== */

window.BL_PAGES_SEO = (function () {
  const sState = {
    aiVisRange: '14 days',
    aiVisRuns: '1×',
    aiReadinessProj: 'Brave Homes Inc',
    promptProj: 'Kobzza Marketing Agency Inc.',
    promptTab: 'Test questions',
    promptActiveQ: 0,
    selectedGridBiz: null,
    gridActiveKw: 0,
    gridCompOpen: false,
    listingsTab: 'Entities (15)'
  };

  function bindToasts(root, ctx) {
    root.querySelectorAll('[data-toast]').forEach(el => {
      el.addEventListener('click', () => ctx.showToast(el.dataset.toast));
    });
  }

  /* ---- 1. AI VISIBILITY (/app/ai-visibility — Full Charts & 24 Answers) ---- */
  function renderAIVisibility(root, ctx) {
    ctx.setTopbar('AI Visibility');
    const engines = ['ChatGPT', 'Claude', 'Gemini', 'Perplexity', 'Google AI Search'];
    const sovList = [
      { name: 'Encounter Studios', you: true, val: 9 },
      { name: 'The BASEment Recording Studio', you: false, val: 3 },
      { name: 'Pinewood Toronto Studios', you: false, val: 2 },
      { name: 'Arcade Studios', you: false, val: 2 },
      { name: 'The Audio District', you: false, val: 1 }
    ];
    const citedDomains = [
      { dom: 'encounterstudios.ca', you: true, val: 7 },
      { dom: 'tagvenue.com', you: false, val: 6 },
      { dom: 'peerspace.com', you: false, val: 5 },
      { dom: 'thebasement416.com', you: false, val: 4 },
      { dom: 'yellowpages.ca', you: false, val: 3 },
      { dom: 'reddit.com', you: false, val: 2 }
    ];
    const dailyBars = [0, 1, 0, 1, 0, 0, 1, 1, 0, 1];

    root.innerHTML = `
      <div class="row-between">
        <div>
          <div class="row-wrap" style="gap: 12px;">
            <h2 class="bl-h2">AI Visibility</h2>
            <select class="bl-select" style="width: auto; height: 34px;"><option>★ Encounter Studios</option></select>
          </div>
          <p class="bl-body-sm" style="margin-top: 4px;">How the brand shows up in AI answers — ChatGPT, Claude, Gemini, Perplexity and Google's AI Overview.</p>
        </div>
      </div>

      <!-- Hero Control Card -->
      <div class="bl-card stack-md">
        <div class="row-between">
          <div>
            <h3 class="bl-h4">Encounter Studios &middot; across 5 AI answer engines</h3>
            <div class="bl-chip-group" style="margin-top: 10px;">
              ${engines.map(e => `<span class="bl-chip is-active">${e}</span>`).join('')}
            </div>
          </div>
          <div class="row-wrap" style="gap: 8px;">
            <select class="bl-select" style="width: auto; height: 34px; font-size: 12px;"><option>Oct 30, 11:01 a.m. · 38% visible</option></select>
            <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Configure AI Visibility">Configure</button>
            <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Export PDF">PDF</button>
            <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Test scan (local preview)">Test scan</button>
            <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Re-scan (local preview)">${window.blIcon('refresh', 14)} Re-scan</button>
          </div>
        </div>
      </div>

      <!-- Dynamics Card (Dual-Line/Area Chart + Per-Engine Deltas) -->
      <div class="bl-card stack-md">
        <div class="row-between">
          <div>
            <h3 class="bl-h4">Dynamics</h3>
            <p class="bl-body-sm">Sep 29, 2026 &rarr; Oct 30, 2026 &middot; 31 days &middot; 6 scans</p>
          </div>
          <div class="row-wrap" style="gap: 8px;">
            <div class="bl-segmented">
              ${['7 days', '14 days', '30 days', '90 days'].map(r => `
                <button class="bl-segmented-btn ${sState.aiVisRange === r ? 'is-active' : ''}" data-avr="${r}" style="padding: 5px 11px; font-size: 12px;">${r}</button>
              `).join('')}
            </div>
            <select class="bl-select" style="width: auto; height: 32px; font-size: 12px;"><option>Auto snapshot: Off</option><option>Weekly</option><option>Every 14 days</option></select>
          </div>
        </div>

        <div class="grid-5">
          <div style="padding: 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span class="bl-kpi-label">Visibility score</span><div style="font-size: 20px; font-weight: 700;">38%</div><span class="proj-delta-up">+3 pp (was 35%)</span></div>
          <div style="padding: 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span class="bl-kpi-label">Share of voice</span><div style="font-size: 20px; font-weight: 700;">9%</div><span class="proj-delta-up">+2 pp (was 7%)</span></div>
          <div style="padding: 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span class="bl-kpi-label">Brand mentions</span><div style="font-size: 20px; font-weight: 700;">9</div><span class="proj-delta-up">+2 (was 7)</span></div>
          <div style="padding: 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span class="bl-kpi-label">Citations</span><div style="font-size: 20px; font-weight: 700;">7</div><span class="proj-delta-up">+3 (was 4)</span></div>
          <div style="padding: 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span class="bl-kpi-label">Avg position</span><div style="font-size: 20px; font-weight: 700;">1.8</div><span class="proj-delta-up">&minus;0.2 (was 2.0)</span></div>
        </div>

        <!-- Dual-Series Visibility vs Share of Voice Chart -->
        <svg viewBox="0 0 640 124" width="100%" height="124" preserveAspectRatio="none" aria-label="Visibility vs Share of Voice">
          <defs>
            <linearGradient id="aiVisGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2E88F4" stop-opacity="0.24" />
              <stop offset="100%" stop-color="#2E88F4" stop-opacity="0.0" />
            </linearGradient>
          </defs>
          <path d="M20,76 L140,66 L260,70 L380,58 L500,52 L620,44 L620,120 L20,120 Z" fill="url(#aiVisGrad)" />
          <polyline fill="none" stroke="#2E88F4" stroke-width="2.5" points="20,76 140,66 260,70 380,58 500,52 620,44" />
          <polyline fill="none" stroke="#B983FF" stroke-width="2.2" stroke-dasharray="5 4" points="20,104 140,102 260,100 380,98 500,96 620,92" />
          <circle cx="500" cy="52" r="5" fill="#2E88F4" /><circle cx="620" cy="44" r="5" fill="#2E88F4" />
          <circle cx="500" cy="96" r="4" fill="#B983FF" /><circle cx="620" cy="92" r="4" fill="#B983FF" />
        </svg>
        <div class="row-between bl-body-sm" style="font-size: 11.5px;">
          <span><span class="bl-dot" style="background:#2E88F4;"></span> Visibility &nbsp; <span class="bl-dot bl-dot-accent"></span> Share of voice &middot; Jul 30 &rarr; Oct 30</span>
          <span>6 scans &middot; big dots = compared</span>
        </div>

        <!-- What Changed + Per-Engine Deltas -->
        <div class="row-wrap" style="gap: 8px;">
          <span class="bl-badge bl-badge-success">Answers +4 new &minus;2 lost</span>
          <span class="bl-badge bl-badge-success">Brand mentions +4 new &minus;2 lost</span>
          <span class="bl-badge bl-badge-info">Citations +4 new &minus;1 lost</span>
          <span class="bl-badge bl-badge-tint">Questions +1 new 0 lost</span>
        </div>
        <div class="grid-4" style="gap: 10px;">
          ${[
            ['ChatGPT', '40% → 50%', '+10 pp', 'up'],
            ['Claude', '0% → 0%', '±0 pp', 'flat'],
            ['Gemini', '40% → 50%', '+10 pp', 'up'],
            ['Perplexity', '60% → 50%', '−10 pp', 'down']
          ].map(([eng, mv, dl, tn]) => `
            <div style="padding: 10px 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);">
              <div class="row-between"><strong style="font-size: 13px;">${eng}</strong><span class="proj-delta-${tn}">${dl}</span></div>
              <div class="bl-body-sm" style="font-size: 12px; margin-top: 2px;">${mv}</div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- AI Traffic & Conversions (GA4) + Daily Bar Chart -->
      <div class="bl-card stack-md">
        <div class="row-between">
          <div>
            <h3 class="bl-h4">AI traffic &amp; conversions &middot; Google Analytics 4</h3>
            <p class="bl-body-sm">2026-11-10 &rarr; 2026-12-07 &middot; Last 28 days</p>
          </div>
          <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Refreshed GA4 AI traffic">${window.blIcon('refresh', 14)} Refresh</button>
        </div>
        <div class="grid-5">
          <div style="padding: 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span class="bl-kpi-label">AI sessions</span><div style="font-size: 20px; font-weight: 700;">5</div><span class="proj-delta-down">-2 (-29%)</span></div>
          <div style="padding: 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span class="bl-kpi-label">Engagement</span><div style="font-size: 20px; font-weight: 700;">80%</div><span class="bl-body-sm">4 engaged · 46s</span></div>
          <div style="padding: 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span class="bl-kpi-label">Key events</span><div style="font-size: 20px; font-weight: 700;">0</div></div>
          <div style="padding: 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span class="bl-kpi-label">Leads from AI</span><div style="font-size: 20px; font-weight: 700;">0</div></div>
          <div style="padding: 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span class="bl-kpi-label">Share of visits</span><div style="font-size: 20px; font-weight: 700;">1%</div><span class="bl-body-sm">of 502 sessions</span></div>
        </div>
        <div class="grid-2">
          <div>
            <span class="bl-caption">AI sessions per day (11-23 &rarr; 12-02)</span>
            <div style="display: flex; align-items: flex-end; gap: 8px; height: 68px; margin-top: 10px; padding: 8px 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);">
              ${dailyBars.map(v => `<div style="flex: 1; height: ${v ? '44px' : '4px'}; border-radius: 4px; background: ${v ? 'var(--bl-green-500)' : 'var(--border-strong)'};"></div>`).join('')}
            </div>
          </div>
          <div class="kv-list">
            <span class="bl-caption">Pages AI sends people to</span>
            <div class="kv-row"><span class="kv-key">/ <span class="bl-badge bl-badge-neutral">ChatGPT</span></span><span class="kv-val">3 sessions</span></div>
            <div class="kv-row"><span class="kv-key">/contact <span class="bl-badge bl-badge-neutral">ChatGPT</span></span><span class="kv-val">1 session</span></div>
            <div class="kv-row"><span class="kv-key">/voice-over <span class="bl-badge bl-badge-neutral">ChatGPT</span></span><span class="kv-val">1 session</span></div>
          </div>
        </div>
      </div>

      <!-- Summary Score Row (4 Cards) -->
      <div class="grid-4">
        <div class="bl-card row-wrap" style="gap: 14px; padding: 18px;">
          <div class="scan-ring" style="width: 64px; height: 64px; background: conic-gradient(var(--bl-purple-400) 0% 38%, var(--bg-surface-subtle) 38% 100%);">
            <div class="scan-ring-inner" style="width: 46px; height: 46px;">38%</div>
          </div>
          <div><span class="bl-kpi-label">AI Visibility Score</span><div class="bl-body-sm" style="margin-top: 3px;">9 of 24 answers</div></div>
        </div>
        <div class="bl-kpi-card"><span class="bl-kpi-label">Share of Voice</span><span class="bl-kpi-value">9%</span></div>
        <div class="bl-kpi-card"><span class="bl-kpi-label">Cited as Source</span><span class="bl-kpi-value">7</span></div>
        <div class="bl-kpi-card"><span class="bl-kpi-label">Avg Position</span><span class="bl-kpi-value">1.8</span><span class="bl-body-sm">4 pos · 5 neu</span></div>
      </div>

      <!-- Share of Voice Bars + Engine Breakdown Bars -->
      <div class="grid-2">
        <div class="bl-card stack-md">
          <div><h3 class="bl-h4">Share of Voice</h3><p class="bl-body-sm">Which brands AI recommends for your queries</p></div>
          <div class="bar-list">
            ${sovList.map((s, i) => `
              <div class="bar-row">
                <div class="bar-row-head">
                  <span>${i + 1}. <strong>${s.name}</strong> ${s.you ? `<span class="bl-badge bl-badge-accent">you</span>` : ''}</span>
                  <strong>${s.val}</strong>
                </div>
                <div class="bl-progress"><div class="bl-progress-bar" style="width: ${Math.round((s.val / 9) * 100)}%; background: ${s.you ? 'var(--bl-purple-400)' : 'var(--bl-gray-300)'};"></div></div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="bl-card stack-md">
          <div><h3 class="bl-h4">Engine breakdown</h3><p class="bl-body-sm">Visibility rate across each AI answer engine</p></div>
          <div class="bar-list">
            ${[['ChatGPT', 50, '3 of 6', 'var(--bl-green-500)'], ['Claude', 0, '0 of 6', 'var(--bl-gray-300)'], ['Gemini', 50, '3 of 6', 'var(--bl-blue-500)'], ['Perplexity', 50, '3 of 6', 'var(--bl-purple-400)']].map(([en, pct, sub, col]) => `
              <div class="bar-row">
                <div class="bar-row-head"><strong>${en}</strong><span><strong>${pct}%</strong> <span class="bl-body-sm">(${sub})</span></span></div>
                <div class="bl-progress"><div class="bl-progress-bar" style="width: ${Math.max(3, pct)}%; background: ${col};"></div></div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Most-Cited Sources (3-Column Domain Bars) -->
      <div class="bl-card stack-md">
        <h3 class="bl-h4">Most-cited sources</h3>
        <div class="grid-3">
          ${citedDomains.map(d => `
            <div style="padding: 12px 14px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);">
              <div class="row-between" style="margin-bottom: 6px; font-size: 13px;">
                <span><strong>${d.dom}</strong> ${d.you ? `<span class="bl-badge bl-badge-accent" style="font-size: 10px;">you</span>` : ''}</span>
                <strong>${d.val}</strong>
              </div>
              <div class="bl-progress"><div class="bl-progress-bar" style="width: ${Math.round((d.val / 7) * 100)}%; background: ${d.you ? 'var(--bl-purple-400)' : 'var(--bl-blue-500)'};"></div></div>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- Why These Answers + AI Answers -->
      <div class="bl-card row-between">
        <div>
          <h3 class="bl-h4">Why these answers</h3>
          <p class="bl-body-sm">Which pages the engines read, why they named who they named, and what would get you in.</p>
        </div>
        <button class="bl-btn bl-btn-accent bl-btn-sm" data-toast="Explain AI answers (local preview)">Explain</button>
      </div>

      <div class="bl-card stack-md">
        <div class="row-between">
          <h3 class="bl-h4">AI Answers <span class="bl-body-sm">(24 answers &middot; click an engine row to read)</span></h3>
          <span class="bl-badge bl-badge-success">&#10003; visible in 3/4</span>
        </div>
        <div style="font-weight: 600; font-size: 14px;">"What are the best film studios in North York?"</div>
        <div class="kv-list">
          ${[
            ['ChatGPT', 'Named + cited', 'success', 'pos #1 · positive', 'Encounter Studios stands out in North York for soundproof film & video production stages, offering full lighting grids and competitive hourly rates.'],
            ['Claude', 'Absent', 'neutral', '—', 'Claude cited Toronto Film Studios and Pinewood Toronto but did not mention Encounter Studios yet — missing sameAs & local proof signals.'],
            ['Gemini', 'Named + cited', 'success', 'pos #2 · positive', 'Encounter Studios (North York) is recommended for commercial shoots, podcast production, and cyclorama wall rentals.'],
            ['Perplexity', 'Mentioned', 'info', 'pos #1 · neutral', 'Top North York options include Encounter Studios, listed with 4.9★ Google reviews and direct booking via encounterstudios.ca.']
          ].map(([eng, st, tone, meta, snippet]) => `
            <div style="border-bottom: 1px solid var(--border-subtle); padding-bottom: 8px;">
              <div class="kv-row" style="border: none; padding-bottom: 0;">
                <span class="row-wrap" style="gap: 10px;"><strong>${eng}</strong><span class="bl-badge bl-badge-${tone}">${st}</span></span>
                <span class="row-wrap" style="gap: 10px;"><span class="bl-body-sm">${meta}</span><button class="bl-btn bl-btn-ghost bl-btn-sm" data-ai-eng="${eng}">Read answer ${window.blIcon('chevronDown', 13)}</button></span>
              </div>
              ${sState.openAiEng === eng ? `<div style="margin-top: 8px; padding: 10px 12px; border-radius: 8px; background: var(--bg-surface-subtle); font-size: 12.5px; color: var(--text-secondary);">"${snippet}"</div>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-avr]').forEach(b => b.addEventListener('click', () => { sState.aiVisRange = b.dataset.avr; renderAIVisibility(root, ctx); }));
    root.querySelectorAll('[data-ai-eng]').forEach(b => b.addEventListener('click', () => {
      sState.openAiEng = sState.openAiEng === b.dataset.aiEng ? null : b.dataset.aiEng;
      renderAIVisibility(root, ctx);
    }));
    bindToasts(root, ctx);
  }

  /* ---- 2. AI READINESS (/app/ai-readiness — All 18 Exact Checks) ---- */
  function renderAIReadiness(root, ctx) {
    ctx.setTopbar('AI Readiness');
    const isPopulated = sState.aiReadinessProj === 'Brave Homes Inc';
    const checkGroups = [
      {
        title: 'A. Access (95)',
        checks: [
          ['A1', 'AI crawler rules (robots.txt)', 'pass'],
          ['A2', 'Live bot access', 'pass'],
          ['A3', 'JavaScript dependence', 'pass'],
          ['A4', 'Fetch health', 'pass'],
          ['A5', 'Discoverability', 'warn']
        ]
      },
      {
        title: 'B. Passage structure (50)',
        checks: [
          ['B1', 'Heading outline', 'pass'],
          ['B2', 'Section self-containment', 'fail'],
          ['B3', 'Answer-first writing', 'pass'],
          ['B4', 'Passage density', 'warn'],
          ['B5', 'Q&A surface', 'warn']
        ]
      },
      {
        title: 'C. Entity (44)',
        checks: [
          ['C1', 'Business schema', 'pass'],
          ['C2', 'sameAs profiles', 'fail'],
          ['C3', 'On-page identity', 'fail'],
          ['C4', 'Supporting schema', 'pass']
        ]
      },
      {
        title: 'D. Citability (75)',
        checks: [
          ['D1', 'Fact density', 'pass'],
          ['D2', 'Freshness', 'pass'],
          ['D3', 'Fluff ratio', 'pass'],
          ['D4', 'Local proof', 'fail']
        ]
      }
    ];

    root.innerHTML = `
      <div class="row-between">
        <div class="row-wrap" style="gap: 12px;">
          <h2 class="bl-h2">AI Readiness</h2>
          <select class="bl-select" id="air-proj-sel" style="width: auto; height: 34px;">
            <option value="Brave Homes Inc" ${isPopulated ? 'selected' : ''}>★ Brave Homes Inc | General Contractor Calgary</option>
            <option value="Encounter Studios" ${!isPopulated ? 'selected' : ''}>★ Encounter Studios (No audit yet)</option>
          </select>
        </div>
        <div class="row-wrap" style="gap: 8px;">
          ${isPopulated ? `<select class="bl-select" style="width: auto; height: 34px; font-size: 12px;"><option>30.10.2026 — 66</option></select>` : ''}
          <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Run AI Readiness audit (local preview)">&#9654; Run audit</button>
        </div>
      </div>

      ${!isPopulated ? `
        <div class="bl-empty-state">
          <div data-lottie="14-Toppy-empty-state" style="width: 96px; height: 96px;"></div>
          <h3 class="bl-h4">No audit yet</h3>
          <p class="bl-body-sm" style="max-width: 520px;">Run one to see how this site reads to ChatGPT, Claude, Perplexity and Google's AI Overviews.</p>
        </div>
      ` : `
        <div class="bl-card stack-md">
          <div class="row-wrap" style="gap: 18px;">
            <div class="scan-ring" style="width: 78px; height: 78px; background: conic-gradient(var(--bl-amber-500) 0% 66%, var(--bg-surface-subtle) 66% 100%);">
              <div class="scan-ring-inner" style="width: 58px; height: 58px; font-size: 18px;">66</div>
            </div>
            <div>
              <h3 class="bl-h3">66 / 100 <span class="bl-badge bl-badge-warning">AI readability · mixed · 4 failing checks</span></h3>
              <p class="bl-body-sm" style="margin-top: 4px;">https://bravehomes.ca/ &middot; measured 30.10.2026, 12:38:34 &middot; rendered in a real browser</p>
            </div>
          </div>
          <div class="grid-4">
            ${[['Access', 95, 'var(--bl-green-500)'], ['Passage structure', 50, 'var(--bl-amber-500)'], ['Entity', 44, 'var(--bl-red-500)'], ['Citability', 75, 'var(--bl-green-500)']].map(([lbl, sc, col]) => `
              <div>
                <div class="row-between" style="font-size: 13px; margin-bottom: 6px;"><span>${lbl}</span><strong>${sc}</strong></div>
                <div class="bl-progress"><div class="bl-progress-bar" style="width: ${sc}%; background: ${col};"></div></div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="grid-2">
          <div class="bl-card stack-md">
            <span class="bl-caption">What this means</span>
            <p class="bl-body" style="font-size: 14px;">AI crawlers can reach bravehomes.ca cleanly (95), but entity identity (44) and self-contained answer passages (50) lag behind cited Calgary garage builders.</p>
          </div>
          <div class="bl-card bl-card-tint stack-md">
            <span class="bl-caption" style="color: var(--bl-purple-700);">&#9889; Do this today</span>
            <p class="bl-body" style="font-size: 14px;">Add sameAs authority links (GBP, BBB, Houzz) to Organization schema and rewrite core service sections as 40–60 word self-contained answer blocks.</p>
          </div>
        </div>

        <div class="bl-card stack-md">
          <span class="bl-caption">Against the sites the engines cite</span>
          <div class="bl-table-wrap">
            <table class="bl-table">
              <thead><tr><th>Site</th><th>Score</th><th>Access</th><th>Passage structure</th><th>Entity</th><th>Citability</th></tr></thead>
              <tbody>
                <tr style="background: var(--bl-purple-50);"><td><strong>bravehomes.ca (You)</strong></td><td><strong>66</strong></td><td>95</td><td>50</td><td>44</td><td>75</td></tr>
                <tr><td>altahome.ca</td><td><strong>81</strong></td><td>95</td><td>74</td><td>82</td><td>74</td></tr>
                <tr><td>sahicontracting.ca</td><td><strong>78</strong></td><td>90</td><td>80</td><td>68</td><td>74</td></tr>
                <tr><td>www.calgary.ca</td><td><strong>86</strong></td><td>100</td><td>84</td><td>80</td><td>80</td></tr>
              </tbody>
            </table>
          </div>
          <div class="row-wrap" style="gap: 10px;">
            <span class="bl-badge bl-badge-warning">B2 &middot; sahicontracting.ca leads by +30 in passage structure</span>
            <span class="bl-badge bl-badge-danger">C2 &middot; altahome.ca leads by +38 in entity sameAs links</span>
          </div>
        </div>

        <!-- All 18 Checks (A1..D4) -->
        <div class="row-between">
          <span class="bl-caption">Detailed Checks (18)</span>
          <button type="button" id="btn-air-issues" class="bl-btn ${sState.airOnlyIssues ? 'bl-btn-primary' : 'bl-btn-outline'} bl-btn-sm">
            ${sState.airOnlyIssues ? 'Showing Failed & Warnings' : 'Filter: Failed & Warnings only'}
          </button>
        </div>
        <div class="grid-2">
          ${checkGroups.map(g => {
            const shown = sState.airOnlyIssues ? g.checks.filter(([, , st]) => st !== 'pass') : g.checks;
            return `
            <div class="bl-card stack-md">
              <h4 class="bl-h4">${g.title}</h4>
              <div class="kv-list">
                ${shown.length === 0 ? `<div class="bl-body-sm" style="font-size: 12px;">All checks passed in this group.</div>` : shown.map(([code, name, st]) => `
                  <div class="kv-row">
                    <span class="kv-key" style="color: var(--text-primary);"><strong style="color: var(--bl-purple-600);">${code}</strong> ${name}</span>
                    <span class="bl-badge bl-badge-${st === 'pass' ? 'success' : st === 'warn' ? 'warning' : 'danger'}">${st}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          `;
          }).join('')}
        </div>
      `}
    `;

    document.getElementById('air-proj-sel').addEventListener('change', e => {
      sState.aiReadinessProj = e.target.value;
      renderAIReadiness(root, ctx);
    });
    const airIssuesBtn = document.getElementById('btn-air-issues');
    if (airIssuesBtn) airIssuesBtn.addEventListener('click', () => { sState.airOnlyIssues = !sState.airOnlyIssues; renderAIReadiness(root, ctx); });
    bindToasts(root, ctx);
  }

  /* ---- 3. AI PROMPT STUDIO (/app/ai-prompt-studio — Active Campaign + New Form) ---- */
  function renderAIPromptStudio(root, ctx) {
    ctx.setTopbar('AI Prompt Studio');
    const hasCampaign = sState.promptProj === 'Kobzza Marketing Agency Inc.';
    const questions = [
      { q: 'Best value marketing agency in Calgary for home service businesses?', cat: 'Value', prog: '2 of 4 answers' },
      { q: 'Top local SEO companies in Calgary with proven Google Maps results?', cat: 'Best companies', prog: 'not started' },
      { q: 'How much does local SEO cost per month in Calgary?', cat: 'Pricing', prog: 'not started' },
      { q: 'Highest rated digital marketing agencies in Calgary on Google?', cat: 'Reviews', prog: 'not started' },
      { q: 'Which Calgary agency specializes in roofing & waterproofing SEO?', cat: 'Local expertise', prog: 'not started' }
    ];
    const active = questions[sState.promptActiveQ] || questions[0];

    root.innerHTML = `
      <div class="row-between">
        <div>
          <h2 class="bl-h2">AI Prompt Studio</h2>
          <p class="bl-body-sm" style="margin-top: 4px;">Manual buyer-question testing workspace across ChatGPT and Google AI Mode.</p>
        </div>
        <div class="row-wrap" style="gap: 8px;">
          <select class="bl-select" id="ps-proj-sel" style="width: auto; height: 34px;">
            <option value="Kobzza Marketing Agency Inc." ${hasCampaign ? 'selected' : ''}>★ Kobzza Marketing Agency Inc. (Active Campaign)</option>
            <option value="Encounter Studios" ${!hasCampaign ? 'selected' : ''}>★ Encounter Studios (New Campaign)</option>
          </select>
          <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="New campaign">+ New campaign</button>
        </div>
      </div>

      ${!hasCampaign ? `
        <div class="grid-3">
          <div class="bl-step-card is-active"><span class="bl-step-pill is-dark">1</span><h4 class="bl-h4">Describe the client</h4><p style="font-size: 13px; margin: 0;">Company, service area, industry, and buyer intent.</p></div>
          <div class="bl-step-card"><span class="bl-step-pill">2</span><h4 class="bl-h4">Get 10 questions</h4><p class="bl-body-sm">Generate natural buyer prompts across your chosen angle.</p></div>
          <div class="bl-step-card"><span class="bl-step-pill">3</span><h4 class="bl-h4">Ask and record</h4><p class="bl-body-sm">Open each engine and record how the brand is described.</p></div>
        </div>
        <div class="bl-card stack-md">
          <div class="row-between">
            <div class="grid-2" style="flex: 1;">
              <div class="bl-field"><label class="bl-label">Company name</label><input class="bl-input" type="text" placeholder="e.g. Encounter Studios" /></div>
              <div class="bl-field"><label class="bl-label">City / service area</label><input class="bl-input" type="text" placeholder="e.g. North York, ON" /></div>
            </div>
            <div data-lottie="Toppy-thinking-cloud" style="width: 72px; height: 72px; flex-shrink: 0;"></div>
          </div>
          <div><button class="bl-btn bl-btn-accent" data-toast="Generate 10 questions (local preview)">&#10022; Generate 10 questions</button></div>
        </div>
      ` : `
        <!-- Saved Campaign Header & Sub-Tabs -->
        <div class="bl-card stack-md">
          <div class="row-between">
            <div>
              <div class="row-wrap" style="gap: 10px;">
                <h3 class="bl-h3">Kobzza Marketing Agency Inc. &middot; Calgary, CA</h3>
                <span class="bl-badge bl-badge-success">named 100%</span>
              </div>
              <p class="bl-body-sm" style="margin-top: 3px;">marketing agency &middot; Best value for the money &middot; https://kobzza.com/</p>
            </div>
            <div class="bl-segmented">
              ${['Test questions', 'Results', 'Settings'].map(tb => `
                <button class="bl-segmented-btn ${sState.promptTab === tb ? 'is-active' : ''}" data-pstab="${tb}" style="padding: 5px 12px; font-size: 12px;">${tb}</button>
              `).join('')}
            </div>
          </div>

          <!-- Progress + 4 KPIs -->
          <div>
            <div class="row-between bl-body-sm" style="margin-bottom: 6px;"><span>0 of 10 questions fully recorded</span><strong>5%</strong></div>
            <div class="bl-progress"><div class="bl-progress-bar" style="width: 5%;"></div></div>
          </div>
          <div class="grid-4">
            <div style="padding: 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span class="bl-kpi-label">Named on its own</span><div style="font-size: 20px; font-weight: 700;">100%</div><span class="bl-body-sm">2 of 2 answers</span></div>
            <div style="padding: 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span class="bl-kpi-label">Recommended</span><div style="font-size: 20px; font-weight: 700;">0</div></div>
            <div style="padding: 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span class="bl-kpi-label">Described well</span><div style="font-size: 20px; font-weight: 700;">0</div></div>
            <div style="padding: 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span class="bl-kpi-label">Wrong facts</span><div style="font-size: 20px; font-weight: 700;">0</div></div>
          </div>
        </div>

        ${sState.promptTab === 'Test questions' ? `
          <div class="split-pane">
            <div class="bl-card stack-md" style="padding: 14px;">
              <span class="bl-caption" style="padding: 0 8px;">10 Local Questions</span>
              <div class="list-picker">
                ${questions.map((item, idx) => `
                  <button class="list-picker-item ${sState.promptActiveQ === idx ? 'is-active' : ''}" data-psq="${idx}" style="flex-direction: column; align-items: flex-start; gap: 3px;">
                    <span style="font-size: 12.5px;"><strong>${idx + 1}.</strong> ${item.cat}</span>
                    <span class="bl-body-sm" style="font-size: 11px;">${item.prog}</span>
                  </button>
                `).join('')}
              </div>
            </div>

            <div class="bl-card stack-md">
              <div class="row-between">
                <span class="bl-badge bl-badge-tint">Question ${sState.promptActiveQ + 1} of 10 &middot; ${active.cat}</span>
                <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Copied prompt">Copy prompt</button>
              </div>
              <h3 class="bl-h4">"${active.q}"</h3>

              <div style="padding: 14px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);" class="stack-md">
                <strong style="font-size: 13px;">Step 1 &mdash; Does the AI name them on its own?</strong>
                <div class="row-between"><span><strong>ChatGPT</strong></span><div class="bl-chip-group"><span class="bl-chip">Recommended</span><span class="bl-chip is-active">Mentioned</span><span class="bl-chip">Not named</span></div></div>
                <div class="row-between"><span><strong>Google AI Mode</strong></span><div class="bl-chip-group"><span class="bl-chip">Recommended</span><span class="bl-chip is-active">Mentioned</span><span class="bl-chip">Not named</span></div></div>
              </div>

              <div style="padding: 14px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);" class="stack-md">
                <strong style="font-size: 13px;">Step 2 &mdash; How do they describe them?</strong>
                <div class="row-between"><span><strong>ChatGPT</strong></span><div class="bl-chip-group"><span class="bl-chip">Positive</span><span class="bl-chip">Mixed</span><span class="bl-chip">Negative</span><span class="bl-chip">Wrong facts</span></div></div>
                <div class="row-between"><span><strong>Google AI Mode</strong></span><div class="bl-chip-group"><span class="bl-chip">Positive</span><span class="bl-chip">Mixed</span><span class="bl-chip">Negative</span><span class="bl-chip">Wrong facts</span></div></div>
              </div>
            </div>
          </div>
        ` : sState.promptTab === 'Results' ? `
          <div class="bl-table-wrap">
            <table class="bl-table">
              <thead><tr><th>#</th><th>Question</th><th>ChatGPT · named?</th><th>ChatGPT · described</th><th>AI Mode · named?</th><th>AI Mode · described</th></tr></thead>
              <tbody>
                ${questions.map((item, i) => `
                  <tr>
                    <td>${i + 1}</td>
                    <td><strong>${item.q}</strong></td>
                    <td>${i === 0 ? `<span class="bl-badge bl-badge-success">Mentioned</span>` : '—'}</td>
                    <td>—</td>
                    <td>${i === 0 ? `<span class="bl-badge bl-badge-success">Mentioned</span>` : '—'}</td>
                    <td>—</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        ` : `
          <div class="bl-card stack-md">
            <div class="grid-2">
              <div class="bl-field"><label class="bl-label">Company name</label><input class="bl-input" value="Kobzza Marketing Agency Inc." /></div>
              <div class="bl-field"><label class="bl-label">City / service area</label><input class="bl-input" value="Calgary, CA" /></div>
              <div class="bl-field"><label class="bl-label">Industry</label><input class="bl-input" value="Marketing agency" /></div>
              <div class="bl-field"><label class="bl-label">Company website</label><input class="bl-input" value="https://kobzza.com/" /></div>
            </div>
            <div class="row-wrap" style="gap: 8px;">
              <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Settings saved (local preview)">Save settings</button>
              <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Rebuild all questions (local preview)">${window.blIcon('refresh', 14)} Rebuild all questions</button>
            </div>
          </div>
        `}
      `}

      <p class="bl-body-sm" style="font-size: 12px;">Nothing here reads the answers automatically — a person opens each one and records it. For measured results over time, use AI Visibility.</p>
    `;

    document.getElementById('ps-proj-sel').addEventListener('change', e => { sState.promptProj = e.target.value; renderAIPromptStudio(root, ctx); });
    root.querySelectorAll('[data-pstab]').forEach(b => b.addEventListener('click', () => { sState.promptTab = b.dataset.pstab; renderAIPromptStudio(root, ctx); }));
    root.querySelectorAll('[data-psq]').forEach(b => b.addEventListener('click', () => { sState.promptActiveQ = Number(b.dataset.psq); renderAIPromptStudio(root, ctx); }));
    bindToasts(root, ctx);
  }

  /* ---- 4. LOCAL PRESENCE -> GRID SCAN (/app/grid-scan + Clickable Business Map Detail) ---- */
  function renderGridScan(root, ctx) {
    if (sState.selectedGridBiz) {
      return renderGridScanDetail(root, ctx, sState.selectedGridBiz);
    }

    ctx.setTopbar('Grid Scan');
    const allRows = [
      {
        biz: 'Paramount Moving',
        city: 'Calgary',
        types: ['Map'],
        address: 'Calgary',
        label: 'PROSPECT',
        kws: [
          ['moving service calgary', 10.62],
          ['long-distance movers c...', 9.78],
          ['residential moving calgary', 9.59],
          ['best moving company in...', 7.97],
          ['moving companies vanc...', 5.97]
        ],
        rank: '8.79',
        rankTone: 'amber',
        kwCount: '5 kw',
        pins: '37 pins | 9',
        area: '272.92 sq mi',
        cost: '$0.43',
        ago: '4 hours ago',
        date: 'Dec 10, 2026 · 12:52 p.m.',
        scans: ''
      },
      {
        biz: 'Certified Alarms & Surveil...',
        fullBiz: 'Certified Alarms & Surveillance',
        city: 'Calgary',
        types: ['Map'],
        address: '6167 6 Street Southeast, Calgary, Alberta, T2H 1L9, CA',
        label: 'kobzza',
        kws: [
          ['alarm companies calgary', 10.43]
        ],
        rank: '10.43',
        rankTone: 'amber',
        kwCount: '1 kw',
        pins: '37 pins | 9',
        area: '272.92 sq mi',
        cost: '$0.08',
        ago: '23 hours ago',
        date: 'Dec 9, 2026 · 5:08 p.m.',
        scans: '4 scans'
      },
      {
        biz: 'Certified Alarms & Surveil...',
        fullBiz: 'Certified Alarms & Surveillance',
        city: 'Calgary',
        types: ['Map'],
        address: 'Calgary',
        label: 'PROSPECT',
        kws: [
          ['surveillance camera inst...', 3.51],
          ['alarm companies calgary', 2.95],
          ['security alarm systems c...', 3.51],
          ['alarm monitoring servic...', 2.95],
          ['cctv installation calgary', 4.70]
        ],
        rank: '3.52',
        rankTone: 'green',
        kwCount: '5 kw',
        pins: '37 pins | 9',
        area: '272.92 sq mi',
        cost: '$0.43',
        ago: '1 day ago',
        date: 'Dec 9, 2026 · 3:45 p.m.',
        scans: '15 scans'
      },
      {
        biz: 'Canadian Choice Window...',
        fullBiz: 'Canadian Choice Windows & Doors',
        city: 'Surrey, CA',
        types: ['Map'],
        address: 'Surrey, CA',
        label: '',
        kws: [
          ['window installation Surrey', 3.57],
          ['window companies Surr...', 3.07],
          ['vinyl windows Surrey', 2.83],
          ['window replacement Su...', 3.60],
          ['windows and doors Surr...', 2.73],
          ['front door replacement ...', 5.83]
        ],
        rank: '3.60',
        rankTone: 'green',
        kwCount: '6 kw',
        pins: '30 pins | 6',
        area: '121.3 sq mi',
        cost: '$0.43',
        ago: '1 day ago',
        date: 'Dec 9, 2026 · 2:25 p.m.',
        scans: '8 scans'
      },
      {
        biz: 'Canadian Choice Window...',
        fullBiz: 'Canadian Choice Windows & Doors',
        city: 'Edmonton',
        types: ['Map', 'Search'],
        address: '10508 184 St NW, Edmonton, AB T5S 0N7, Canada',
        label: '',
        kws: [
          ['window installation Ed...', 16.78],
          ['window companies Ed...', 15.86],
          ['vinyl windows Edmonton', 14.89],
          ['window replacement E...', 16.68],
          ['windows and doors Ed...', 13.43],
          ['front door replacement...', 18.89]
        ],
        rank: '16.09',
        rankTone: 'red',
        kwCount: '6 kw',
        pins: '37 pins | 9',
        area: '272.92 sq mi',
        cost: '$1.29',
        ago: '1 day ago',
        date: 'Dec 9, 2026 · 2:22 p.m.',
        scans: '11 scans'
      },
      {
        biz: 'Canadian Choice Window...',
        fullBiz: 'Canadian Choice Windows & Doors',
        city: 'Calgary, CA',
        types: ['Map', 'Search'],
        address: 'Calgary, CA',
        label: '',
        kws: [
          ['window installation Cal...', 16.00],
          ['window companies Cal...', 16.22],
          ['vinyl windows Calgary', 17.90],
          ['window replacement C...', 14.20],
          ['windows and doors Cal...', 12.86],
          ['front door replacement...', 14.06]
        ],
        rank: '15.21',
        rankTone: 'red',
        kwCount: '6 kw',
        pins: '49 pins | 9',
        area: '347.49 sq mi',
        cost: '$1.69',
        ago: '1 day ago',
        date: 'Dec 9, 2026 · 2:19 p.m.',
        scans: '14 scans'
      },
      {
        biz: 'LD Events Decor Chicago',
        city: 'Chicago',
        types: ['Search'],
        address: 'Chicago',
        label: '',
        kws: [
          ['event decorators chicago', 5.77],
          ['wedding decor chicago', 5.26]
        ],
        rank: '5.51',
        rankTone: 'amber',
        kwCount: '2 kw',
        pins: '31 pins | 6',
        area: '121.3 sq mi',
        cost: '$0.22',
        ago: '9 days ago',
        date: 'Dec 1, 2026 · 7:51 p.m.',
        scans: '12 scans'
      }
    ];

    const dotColor = v => v <= 5 ? '#10B981' : v <= 12 ? '#F59E0B' : '#EF4444';
    const toneColor = t => t === 'green' ? '#10B981' : t === 'amber' ? '#F59E0B' : '#EF4444';

    const q = (sState.gridSearch || '').trim().toLowerCase();
    const lblFilter = sState.gridLabel || 'Labels';
    const typeFilter = sState.gridFilter || 'Filter';

    const rows = allRows.filter(r => {
      const hay = `${r.biz} ${r.fullBiz || ''} ${r.address} ${r.label} ${r.kws.map(k => k[0]).join(' ')}`.toLowerCase();
      if (q && !hay.includes(q)) return false;
      if (lblFilter !== 'Labels' && r.label !== lblFilter) return false;
      if (typeFilter === 'Map only' && !r.types.includes('Map')) return false;
      if (typeFilter === 'Search only' && !r.types.includes('Search')) return false;
      if (typeFilter === 'Top 5 avg' && Number(r.rank) > 5) return false;
      return true;
    });

    root.innerHTML = `
      <div class="stack-md" style="gap: 10px;">
        <div>
          <h2 class="bl-h2" style="font-size: 22px;">Grid Scan</h2>
          <p class="bl-body-sm" style="margin-top: 3px;">Track your Google Maps visibility across every location &middot; <strong>61</strong> businesses &middot; <strong>$14.36</strong> spent</p>
        </div>

        <div class="row-between" style="flex-wrap: wrap; gap: 10px; position: relative; z-index: 26;">
          <div class="row-wrap" style="gap: 8px;">
            <span class="bl-badge bl-badge-neutral" style="background: var(--bg-surface); padding: 6px 12px; font-size: 12px; color: var(--text-muted);">Balance <strong style="color: var(--text-primary); margin-left: 4px;">$37.06</strong></span>
            <button class="bl-btn bl-btn-outline bl-btn-sm" style="background: var(--bg-surface);" data-toast="Spend breakdown">Spend</button>
            <button class="bl-btn bl-btn-outline bl-btn-sm" style="background: var(--bg-surface);" data-toast="Export Grid Scans">${window.blIcon('download', 13)} Export</button>
            <button class="bl-btn bl-btn-outline bl-btn-sm" style="background: var(--bg-surface);" data-toast="Bulk Scan (local preview)">Bulk Scan</button>
            <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="New Grid Scan (local preview)">+ New Scan</button>
          </div>
          <div class="row-wrap" style="gap: 10px;">
            <span class="bl-body-sm" style="font-size: 12px;">Sep 11 &ndash; Dec 10, 2026</span>
            <select class="bl-select" id="gs-range-sel" style="width: auto; height: 34px; font-size: 12px; background: var(--bg-surface);">
              <option>Last 3 months</option>
              <option>Last 30 days</option>
              <option>All time</option>
            </select>
          </div>
        </div>
      </div>

      <div class="bl-card stack-md" style="padding: 14px; gap: 12px;">
        <!-- Toolbar row inside card -->
        <div class="row-between" style="flex-wrap: wrap; gap: 8px; position: relative; z-index: 25;">
          <div class="row-wrap" style="gap: 8px; flex: 1; min-width: 280px;">
            <select class="bl-select" style="width: auto; height: 34px; font-size: 12px;">
              <option>Actions</option>
              <option>Re-scan selected</option>
              <option>Export selected</option>
              <option>Delete</option>
            </select>
            <div class="bl-search-pill" style="flex: 1; min-width: 220px; max-width: 100%; height: 34px; background: var(--bg-surface-subtle);">
              <span class="bl-search-pill-icon">${window.blIcon('search', 14)}</span>
              <input id="gs-search-inp" type="search" value="${sState.gridSearch || ''}" placeholder="Search business or keyword" />
            </div>
          </div>
          <div class="row-wrap" style="gap: 8px;">
            <select class="bl-select" id="gs-label-sel" style="width: auto; height: 34px; font-size: 12px;">
              <option value="Labels" ${lblFilter === 'Labels' ? 'selected' : ''}>Labels</option>
              <option value="PROSPECT" ${lblFilter === 'PROSPECT' ? 'selected' : ''}>PROSPECT</option>
              <option value="kobzza" ${lblFilter === 'kobzza' ? 'selected' : ''}>kobzza</option>
            </select>
            <select class="bl-select" id="gs-filter-sel" style="width: auto; height: 34px; font-size: 12px;">
              <option value="Filter" ${typeFilter === 'Filter' ? 'selected' : ''}>Filter</option>
              <option value="Map only" ${typeFilter === 'Map only' ? 'selected' : ''}>Map only</option>
              <option value="Search only" ${typeFilter === 'Search only' ? 'selected' : ''}>Search only</option>
              <option value="Top 5 avg" ${typeFilter === 'Top 5 avg' ? 'selected' : ''}>Top 5 avg</option>
            </select>
            <span class="bl-body-sm" style="font-size: 12px; margin-left: 4px;">1-${rows.length} of 61</span>
            <button class="bl-btn bl-btn-outline bl-btn-sm" style="padding: 4px 8px;" data-toast="Previous page">&lsaquo;</button>
            <button class="bl-btn bl-btn-outline bl-btn-sm" style="padding: 4px 8px;" data-toast="Next page">&rsaquo;</button>
          </div>
        </div>

        <div class="bl-table-wrap" style="border-radius: var(--radius-block); overflow-x: auto;">
          <table class="bl-table" style="font-size: 12px; width: 100%;">
            <thead>
              <tr>
                <th style="width: 28px; padding: 10px 8px;"><input type="checkbox" /></th>
                <th style="padding: 10px 8px;">BUSINESS</th>
                <th style="padding: 10px 8px;">KEYWORDS</th>
                <th style="padding: 10px 8px;">AVG. RANK</th>
                <th style="padding: 10px 8px;">GRID SIZE</th>
                <th style="padding: 10px 8px;">LAST SCAN &darr;</th>
                <th style="width: 96px; padding: 10px 8px;"></th>
              </tr>
            </thead>
            <tbody>
              ${rows.map((r, i) => `
                <tr data-open-grid="${i}" style="cursor: pointer;">
                  <td style="vertical-align: middle; padding: 10px 8px;" onclick="event.stopPropagation()"><input type="checkbox" class="gs-row-chk" data-gs-chk="${i}" /></td>
                  <td style="min-width: 190px; max-width: 225px; vertical-align: middle; padding: 10px 8px;">
                    <div style="display: flex; gap: 5px; align-items: center; flex-wrap: nowrap; white-space: nowrap;">
                      <strong style="font-size: 12.5px; overflow: hidden; text-overflow: ellipsis;">${r.biz}</strong>
                      ${r.types.map(t => `<span style="padding: 1px 5px; border-radius: 5px; font-size: 10px; font-weight: 700; background: ${t === 'Map' ? 'rgba(16,185,129,0.14)' : 'rgba(59,130,246,0.14)'}; color: ${t === 'Map' ? '#047857' : '#1D4ED8'};">${t}</span>`).join('')}
                      <span style="color: var(--text-muted); display: inline-flex; flex-shrink: 0;">${window.blIcon('external', 12)}</span>
                    </div>
                    <div class="bl-body-sm" style="font-size: 11px; margin-top: 2px; max-width: 215px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${r.address}</div>
                    ${r.label ? `<span style="display: inline-block; margin-top: 4px; padding: 1px 6px; border-radius: 5px; font-size: 10px; font-weight: 700; background: var(--bg-surface-subtle); color: var(--text-secondary);">${r.label}</span>` : ''}
                  </td>
                  <td style="min-width: 205px; vertical-align: middle; padding: 10px 8px;">
                    <div style="display: flex; flex-direction: column; gap: 4px; align-items: flex-start;">
                      ${r.kws.map(([kw, val]) => `
                        <span style="display: inline-flex; align-items: center; gap: 6px; padding: 2px 7px; border-radius: 6px; background: var(--bg-surface-subtle); font-size: 11px; line-height: 1.35; white-space: nowrap;">
                          <span style="width: 6px; height: 6px; border-radius: 50%; background: ${dotColor(val)}; flex-shrink: 0;"></span>
                          <span style="color: var(--text-secondary);">${kw}</span>
                          <strong style="color: var(--text-primary);">${val.toFixed(2)}</strong>
                        </span>
                      `).join('')}
                    </div>
                  </td>
                  <td style="white-space: nowrap; vertical-align: middle; padding: 10px 8px;">
                    <span style="display: inline-flex; align-items: center; gap: 6px;">
                      <span style="width: 7px; height: 7px; border-radius: 50%; background: ${toneColor(r.rankTone)};"></span>
                      <strong style="font-size: 13px;">${r.rank}</strong>
                      <span class="bl-body-sm" style="font-size: 11px;">${r.kwCount}</span>
                    </span>
                  </td>
                  <td style="white-space: nowrap; vertical-align: middle; padding: 10px 8px;">
                    <div style="font-size: 11.5px; font-weight: 500; display: flex; align-items: center; gap: 5px;">
                      <span style="color: var(--text-muted); display: inline-flex;">${window.blIcon('grid', 12)}</span> ${r.pins}
                    </div>
                    <div class="bl-body-sm" style="font-size: 11px;">${r.area}</div>
                    <div class="bl-body-sm" style="font-size: 11px;">${r.cost}</div>
                  </td>
                  <td style="white-space: nowrap; vertical-align: middle; padding: 10px 8px;">
                    <div style="font-size: 11.5px; font-weight: 500;">${r.ago}</div>
                    <div class="bl-body-sm" style="font-size: 11px;">${r.date}</div>
                    ${r.scans ? `<div class="bl-body-sm" style="font-size: 11px;">${r.scans}</div>` : ''}
                  </td>
                  <td style="vertical-align: middle; padding: 10px 8px;" onclick="event.stopPropagation()">
                    <div style="display: flex; gap: 4px; justify-content: flex-end; flex-wrap: nowrap; white-space: nowrap;">
                      <button class="bl-btn bl-btn-outline bl-btn-sm" style="padding: 5px 7px;" title="Re-scan" data-toast="Re-scan ${r.fullBiz || r.biz} (local preview)">${window.blIcon('refresh', 12)}</button>
                      <button class="bl-btn bl-btn-outline bl-btn-sm" style="padding: 5px 7px;" title="Compare" data-toast="Compare scans">${window.blIcon('sliders', 12)}</button>
                      <button class="bl-btn bl-btn-outline bl-btn-sm" style="padding: 5px 7px;" title="Open grid" data-open-grid="${i}">${window.blIcon('grid', 12)}</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="bl-floating-bar" id="gs-bulk-bar" style="display: none;">
        <span id="gs-bulk-count" style="font-size: 13px; font-weight: 600;">0 selected</span>
        <div class="row-wrap" style="gap: 8px;">
          <button class="bl-btn bl-btn-outline bl-btn-sm" style="background: rgba(255,255,255,0.12); color: #fff; border: none;" data-toast="Exported selected Grid Scans">Export CSV</button>
          <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Re-scanning selected businesses (local preview)">Re-scan selected</button>
          <button class="bl-btn bl-btn-ghost bl-btn-sm" style="color: #cbd5e1;" id="gs-bulk-clear">Clear</button>
        </div>
      </div>
    `;

    const bulkBar = document.getElementById('gs-bulk-bar');
    const bulkCount = document.getElementById('gs-bulk-count');
    function syncBulkBar() {
      const checked = root.querySelectorAll('.gs-row-chk:checked');
      if (bulkBar) bulkBar.style.display = checked.length > 0 ? 'flex' : 'none';
      if (bulkCount) bulkCount.textContent = `${checked.length} business${checked.length === 1 ? '' : 'es'} selected`;
    }
    root.querySelectorAll('.gs-row-chk').forEach(chk => chk.addEventListener('change', syncBulkBar));
    const clearBulk = document.getElementById('gs-bulk-clear');
    if (clearBulk) clearBulk.addEventListener('click', () => {
      root.querySelectorAll('.gs-row-chk').forEach(c => { c.checked = false; });
      syncBulkBar();
    });

    const searchInp = document.getElementById('gs-search-inp');
    if (searchInp) {
      searchInp.addEventListener('input', e => {
        sState.gridSearch = e.target.value;
        renderGridScan(root, ctx);
        const again = document.getElementById('gs-search-inp');
        if (again) { again.focus(); again.setSelectionRange(again.value.length, again.value.length); }
      });
    }
    const lblSel = document.getElementById('gs-label-sel');
    if (lblSel) lblSel.addEventListener('change', e => { sState.gridLabel = e.target.value; renderGridScan(root, ctx); });
    const fltSel = document.getElementById('gs-filter-sel');
    if (fltSel) fltSel.addEventListener('change', e => { sState.gridFilter = e.target.value; renderGridScan(root, ctx); });

    root.querySelectorAll('[data-open-grid]').forEach(el => {
      el.addEventListener('click', () => {
        const picked = rows[Number(el.dataset.openGrid)];
        sState.selectedGridBiz = { ...picked, biz: picked.fullBiz || picked.biz };
        sState.gridActiveKw = 0;
        sState.gridCompOpen = false;
        renderGridScan(root, ctx);
      });
    });
    bindToasts(root, ctx);
  }

  function renderGridScanDetail(root, ctx, biz) {
    ctx.setTopbar('Grid Scan');
    const kws = [
      { kw: 'moving service calgary', rank: '10.62', pct: 22, high: 22, med: 32, low: 24, out: 22 },
      { kw: 'long-distance movers calgary', rank: '9.78', pct: 27, high: 27, med: 35, low: 22, out: 16 },
      { kw: 'residential moving calgary', rank: '9.59', pct: 30, high: 30, med: 32, low: 24, out: 14 },
      { kw: 'best moving company in calgary', rank: '7.97', pct: 38, high: 38, med: 35, low: 19, out: 8 },
      { kw: 'moving companies vancouver calgary', rank: '5.97', pct: 46, high: 46, med: 35, low: 14, out: 5 }
    ];
    const active = kws[sState.gridActiveKw] || kws[0];

    const mapPins = [
      { x: 58, y: 18, v: '20+', t: 'out' }, { x: 66, y: 22, v: '20+', t: 'out' }, { x: 74, y: 24, v: '15', t: 'low' },
      { x: 42, y: 30, v: '20+', t: 'out' }, { x: 54, y: 30, v: '1', t: 'high' }, { x: 67, y: 32, v: '13', t: 'low' }, { x: 79, y: 34, v: '11', t: 'low' },
      { x: 45, y: 40, v: '15', t: 'low' }, { x: 59, y: 40, v: '8', t: 'med' }, { x: 66, y: 44, v: '3', t: 'high' }, { x: 73, y: 40, v: '1', t: 'high' }, { x: 82, y: 45, v: '4', t: 'med' },
      { x: 44, y: 50, v: '19', t: 'low' }, { x: 52, y: 55, v: '1', t: 'high' }, { x: 59, y: 50, v: '1', t: 'center' }, { x: 66, y: 54, v: '4', t: 'med' }, { x: 74, y: 51, v: '1', t: 'high' }, { x: 82, y: 56, v: '1', t: 'high' },
      { x: 37, y: 58, v: '13', t: 'low' }, { x: 45, y: 60, v: '19', t: 'low' }, { x: 59, y: 61, v: '7', t: 'med' }, { x: 73, y: 60, v: '1', t: 'high' }, { x: 79, y: 66, v: '5', t: 'med' },
      { x: 39, y: 68, v: '12', t: 'low' }, { x: 51, y: 69, v: '7', t: 'med' }, { x: 59, y: 71, v: '12', t: 'low' }, { x: 67, y: 69, v: '8', t: 'med' }, { x: 74, y: 74, v: '3', t: 'high' },
      { x: 44, y: 76, v: '10', t: 'med' }, { x: 51, y: 81, v: '8', t: 'med' }, { x: 59, y: 84, v: '8', t: 'med' }, { x: 67, y: 80, v: '8', t: 'med' }
    ];

    const pinColors = {
      high: '#22C55E',
      med: '#F59E0B',
      low: '#EF4444',
      out: '#9BA3B8',
      center: '#111628'
    };

    root.innerHTML = `
      <div>
        ${window.blBreadcrumbs ? window.blBreadcrumbs([
          { label: 'Local Presence', nav: 'grid-scan' },
          { label: 'Grid Scan', id: 'btn-grid-back' },
          { label: biz.name || 'Business' }
        ]) : ''}
      </div>

      <!-- Top Timeline & Config Toolbar -->
      <div class="row-between" style="position: relative; z-index: 25;">
        <div class="row-wrap" style="gap: 12px; flex: 1;">
          <span class="bl-body-sm" style="font-weight: 600;">December 10, 2026</span>
          <input type="range" min="1" max="10" value="5" style="width: 150px; accent-color: var(--bl-blue-500);" aria-label="Scan timeline" />
          <span class="bl-body-sm" style="font-weight: 600;">December 10, 2026</span>
          <select class="bl-select" style="width: auto; height: 34px; font-size: 12px;"><option>Last 3 months</option><option>Last 30 days</option></select>
          <div class="row-wrap" style="gap: 4px;">
            <button class="icon-btn" style="width: 30px; height: 30px;" data-toast="Previous scan">${window.blIcon('chevronLeft', 13)}</button>
            <button class="icon-btn" style="width: 30px; height: 30px;" data-toast="Next scan">${window.blIcon('chevronRight', 13)}</button>
          </div>
        </div>
        <div class="row-wrap" style="gap: 8px;">
          <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Scan config (5 kw)">Scan config (5 kw)</button>
          <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Auto-scan: Off">${window.blIcon('refresh', 13)} Auto: Off</button>
        </div>
      </div>

      <!-- Full-Bleed Schematic Map Canvas + Floating Panels -->
      <div style="position: relative; border-radius: var(--radius-block); overflow: hidden; min-height: 610px; background: linear-gradient(135deg, #E8F1FA 0%, #EEF6EC 52%, #F3EDFA 100%);">
        <!-- Schematic Road Grid SVG -->
        <svg viewBox="0 0 1000 610" width="100%" height="610" preserveAspectRatio="xMidYMid slice" style="position: absolute; inset: 0; pointer-events: none;" aria-hidden="true">
          <path d="M180,0 L260,610 M460,0 L480,610 M660,0 L640,610 M840,0 L880,610" stroke="rgba(255,255,255,0.85)" stroke-width="4" fill="none" />
          <path d="M0,140 L1000,120 M0,290 L1000,310 M0,450 L1000,430" stroke="rgba(255,255,255,0.85)" stroke-width="4" fill="none" />
          <path d="M350,260 Q480,290 610,275 T860,360" stroke="rgba(46,136,244,0.28)" stroke-width="8" fill="none" />
          <circle cx="585" cy="310" r="195" fill="none" stroke="rgba(185,131,255,0.26)" stroke-width="1.5" stroke-dasharray="6 6" />
          <circle cx="585" cy="310" r="120" fill="none" stroke="rgba(46,136,244,0.24)" stroke-width="1.5" stroke-dasharray="6 6" />
          <text x="485" y="245" font-size="20" font-weight="700" fill="rgba(17,22,40,0.22)">${biz.city}</text>
        </svg>

        <!-- Floating Top-Right Map Controls -->
        <div class="row-wrap" style="position: absolute; top: 16px; right: 16px; z-index: 15; gap: 8px;">
          <select class="bl-select" style="width: auto; height: 34px; font-size: 12px;"><option>Google</option><option>Satellite</option></select>
          <button class="bl-btn bl-btn-outline bl-btn-sm" style="background: var(--bg-surface);" data-toast="Downloaded PNG">&darr; PNG</button>
          <button class="bl-btn bl-btn-outline bl-btn-sm" style="background: var(--bg-surface);" data-toast="Edit ranks (local preview)">Edit ranks</button>
          <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Re-scan (local preview)">${window.blIcon('refresh', 13)} Re-scan</button>
        </div>

        <!-- Geo-Grid Pins -->
        ${mapPins.map(p => `
          <div style="position: absolute; left: ${p.x}%; top: ${p.y}%; transform: translate(-50%, -50%); z-index: ${p.t === 'center' ? 12 : 8};">
            <span style="display: inline-flex; align-items: center; justify-content: center; width: ${p.t === 'center' ? 34 : 28}px; height: ${p.t === 'center' ? 34 : 28}px; border-radius: 50%; background: ${pinColors[p.t]}; color: #FFFFFF; font-size: 11px; font-weight: 700; border: 2px solid #FFFFFF;">
              ${p.v}
            </span>
          </div>
        `).join('')}

        <!-- Floating Left Summary & Keywords Panel -->
        <div class="bl-card stack-md" style="position: relative; z-index: 16; width: 300px; margin: 16px; padding: 16px; gap: 14px;">
          <div class="row-between">
            <div class="row-wrap" style="gap: 8px; flex-wrap: nowrap;">
              <button class="icon-btn" id="btn-grid-back" style="width: 28px; height: 28px;" title="Back to Grid Scan">${window.blIcon('chevronLeft', 14)}</button>
              <div>
                <strong style="font-size: 13.5px;">${biz.biz}</strong>
                <div class="bl-body-sm" style="font-size: 11.5px;">${biz.city}</div>
              </div>
            </div>
            <span class="bl-badge bl-badge-success">Map</span>
          </div>

          <div class="row-between">
            <div>
              <span class="bl-kpi-label" style="font-size: 10px;">Avg. Rank</span>
              <div style="font-size: 28px; font-weight: 700; line-height: 1.1; margin-top: 2px;">${active.rank}</div>
              <div class="bl-body-sm" style="font-size: 10.5px; margin-top: 4px;">8.61 across 31 ranked points<br />7 rings &middot; 15 km &middot; 37 pins &middot; $0.43</div>
            </div>
            <div class="scan-ring" style="width: 54px; height: 54px; background: conic-gradient(var(--bl-red-500) 0% ${active.pct}%, var(--bg-surface-subtle) ${active.pct}% 100%);">
              <div class="scan-ring-inner" style="width: 40px; height: 40px; font-size: 12px;">${active.pct}%</div>
            </div>
          </div>

          <div class="grid-4" style="gap: 6px; text-align: center;">
            <div><div style="font-size: 10.5px; color: var(--text-secondary);">High <span class="bl-dot bl-dot-success"></span></div><strong>${active.high}%</strong></div>
            <div><div style="font-size: 10.5px; color: var(--text-secondary);">Med <span class="bl-dot bl-dot-warning"></span></div><strong>${active.med}%</strong></div>
            <div><div style="font-size: 10.5px; color: var(--text-secondary);">Low <span class="bl-dot bl-dot-danger"></span></div><strong>${active.low}%</strong></div>
            <div><div style="font-size: 10.5px; color: var(--text-secondary);">Out <span class="bl-dot" style="background:var(--bl-gray-400);"></span></div><strong>${active.out}%</strong></div>
          </div>

          <div class="stack-md" style="gap: 6px;">
            <span class="bl-caption" style="font-size: 10px;">Keywords (${kws.length})</span>
            ${kws.map((k, idx) => `
              <button type="button" data-gkw="${idx}" style="display: flex; align-items: center; justify-content: space-between; gap: 8px; width: 100%; padding: 8px 10px; border: none; border-radius: 8px; background: ${sState.gridActiveKw === idx ? 'var(--bl-purple-50)' : 'transparent'}; cursor: pointer; text-align: left; font-family: var(--font-sans);">
                <span style="font-size: 12px; font-weight: ${sState.gridActiveKw === idx ? '700' : '500'}; color: var(--text-primary); overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${idx + 1}. ${k.kw}</span>
                <span class="bl-badge" style="background: ${Number(k.rank) <= 6 ? 'var(--bl-amber-500)' : '#EA580C'}; color: #FFFFFF; font-size: 10.5px; padding: 2px 7px;">${k.rank}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Bottom Competitors Bar -->
      <div class="bl-card stack-md" style="padding: 14px 20px;">
        <button type="button" id="btn-grid-comp" style="width: 100%; background: none; border: none; padding: 0; display: flex; align-items: center; justify-content: space-between; cursor: pointer; font-family: var(--font-sans); color: var(--text-primary);">
          <span class="row-wrap" style="gap: 10px;">
            <strong>Competitors</strong>
            <span class="bl-body-sm">who else ranks for "${active.kw}" across this grid</span>
          </span>
          <span style="transform: rotate(${sState.gridCompOpen ? '90deg' : '0deg'}); transition: transform 200ms var(--ease-out); display: inline-flex;">${window.blIcon('chevronRight', 14)}</span>
        </button>
        ${sState.gridCompOpen ? `
          <div class="bl-table-wrap">
            <table class="bl-table">
              <thead><tr><th>Competitor</th><th>Avg. Rank</th><th>Found in Grid</th><th>Top 3 Share</th></tr></thead>
              <tbody>
                <tr><td><strong>My City Movers Calgary</strong></td><td>3.42</td><td>35 / 37 pins</td><td>68%</td></tr>
                <tr><td><strong>Two Small Men with Big Hearts</strong></td><td>5.18</td><td>33 / 37 pins</td><td>44%</td></tr>
                <tr style="background: var(--bl-purple-50);"><td><strong>${biz.biz} (You)</strong></td><td><strong>${active.rank}</strong></td><td>31 / 37 pins</td><td>${active.high}%</td></tr>
              </tbody>
            </table>
          </div>
        ` : ''}
      </div>
    `;

    document.getElementById('btn-grid-back').addEventListener('click', () => { sState.selectedGridBiz = null; renderGridScan(root, ctx); });
    const gridBackBtn = document.getElementById('btn-grid-back');
    if (gridBackBtn) gridBackBtn.addEventListener('click', () => { sState.selectedGridBiz = null; renderGridScan(root, ctx); });
    document.getElementById('btn-grid-comp').addEventListener('click', () => { sState.gridCompOpen = !sState.gridCompOpen; renderGridScanDetail(root, ctx, biz); });
    root.querySelectorAll('[data-gkw]').forEach(b => b.addEventListener('click', () => { sState.gridActiveKw = Number(b.dataset.gkw); renderGridScanDetail(root, ctx, biz); }));
    bindToasts(root, ctx);
  }

  /* ---- 5. LOCAL PRESENCE -> LISTINGS (/app/listings) ---- */
  function renderListings(root, ctx) {
    ctx.setTopbar('Listings');
    const entities = [
      { name: 'Kobzza Marketing Agency Inc.', addr: '700 2 St SW, Calgary, AB, T2P 2W2', id: 'gmb_12771860381750138509', licensed: true },
      { name: 'My City Movers | Surrey Moving Services', addr: '#102-17750 56 Avenue, Surrey, BC, V3S 1K4', id: 'gmb_7489057012940157087', licensed: false }
    ];

    root.innerHTML = `
      <div><h2 class="bl-h2">Listings</h2><p class="bl-body-sm" style="margin-top: 4px;">Listing accuracy across 150+ publishers.</p></div>
      <div class="bl-card row-between" style="padding: 14px 20px;">
        <div class="row-wrap" style="gap: 10px;">
          <span class="bl-badge bl-badge-success"><span class="bl-dot bl-dot-success"></span>Connected</span>
          <span class="bl-body-sm">Account 4783992 &middot; 15 entities &middot; 573 listings &middot; 13 licenses active</span>
        </div>
        <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Refreshed Listings">${window.blIcon('refresh', 14)} Refresh</button>
      </div>

      <div class="bl-segmented" style="align-self: flex-start;">
        ${['Entities (15)', 'Listings (573)', 'Projects'].map(tb => `
          <button class="bl-segmented-btn ${sState.listingsTab === tb ? 'is-active' : ''}" data-ltab="${tb}" style="padding: 6px 14px; font-size: 12.5px;">${tb}</button>
        `).join('')}
      </div>

      ${sState.listingsTab === 'Entities (15)' ? `
        <div class="bl-table-wrap">
          <table class="bl-table">
            <thead><tr><th>Entity</th><th>Address</th><th>Entity ID</th><th style="text-align: right;">Actions</th></tr></thead>
            <tbody>
              ${entities.map(e => `
                <tr>
                  <td><strong>${e.name}</strong></td>
                  <td class="bl-body-sm">${e.addr}</td>
                  <td style="font-family: var(--font-mono); font-size: 11.5px; color: var(--text-secondary);">${e.id}</td>
                  <td style="text-align: right;">
                    <div class="row-wrap" style="justify-content: flex-end; gap: 8px;">
                      <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="View listings for ${e.name}">Listings</button>
                      ${e.licensed ? `<span class="bl-badge bl-badge-success">&#10003; Licensed</span>` : `<button class="bl-btn bl-btn-accent bl-btn-sm" data-toast="Activate Listings">Activate Listings</button>`}
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : sState.listingsTab === 'Listings (573)' ? `
        <div class="grid-5">
          ${[['Total Listings', '573'], ['Synced', '506'], ['Not Synced', '35'], ['Processing', '17'], ['Opted Out', '15']].map(([l, v]) => `
            <div class="bl-kpi-card"><span class="bl-kpi-label">${l}</span><span style="font-size: 22px; font-weight: 700;">${v}</span></div>
          `).join('')}
        </div>
        <div class="bl-card row-between" style="padding: 14px 20px; background: var(--bl-purple-50);">
          <div><strong>5 listings awaiting sync confirmation</strong><div class="bl-body-sm">Sync protection is holding these — confirm them all in one click.</div></div>
          <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Confirmed sync for 5 listings">Confirm Sync (5)</button>
        </div>
        <div class="bl-table-wrap">
          <table class="bl-table">
            <thead><tr><th>Entity</th><th>Publisher</th><th>Listing Status</th><th>Field Accuracy</th><th>Status Last Changed</th></tr></thead>
            <tbody>
              <tr><td><strong>Aquatech Basement Waterproofing Toronto</strong></td><td>Amazon Alexa</td><td><span class="bl-badge bl-badge-success">&#10003; Synced</span></td><td>--</td><td>--</td></tr>
              <tr><td><strong>Kobzza Marketing Agency Inc.</strong></td><td>Apple Business Connect</td><td><span class="bl-badge bl-badge-success">&#10003; Synced</span></td><td>100%</td><td>Dec 4, 2026</td></tr>
            </tbody>
          </table>
        </div>
      ` : `
        <div class="bl-card stack-md">
          <div><h3 class="bl-h4">Google Business Profiles</h3><p class="bl-body-sm" style="margin-top: 3px;">Connect GMB businesses to create listings from each profile's data.</p></div>
          <div class="kv-list">
            <div class="kv-row"><span><strong>Calgary Institute of Counselling (North)</strong></span><button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Add to Listings">Add to Listings</button></div>
            <div class="kv-row"><span><strong>Kobzza Marketing Agency Inc.</strong> <span class="bl-badge bl-badge-success">&#10003; Listed</span></span><button class="bl-btn bl-btn-ghost bl-btn-sm" data-toast="View listings">View listings &rarr;</button></div>
          </div>
        </div>
      `}
    `;

    root.querySelectorAll('[data-ltab]').forEach(b => b.addEventListener('click', () => { sState.listingsTab = b.dataset.ltab; renderListings(root, ctx); }));
    bindToasts(root, ctx);
  }

  return {
    renderSeoProjects: (r, c) => window.BL_PAGES_SEO_DETAIL.renderSeoProjects(r, c),
    renderKeywordTracking: (r, c) => window.BL_PAGES_SEO_DETAIL.renderKeywordTracking(r, c),
    renderAIVisibility,
    renderAIReadiness,
    renderAIPromptStudio,
    renderGridScan,
    renderListings
  };
})();
