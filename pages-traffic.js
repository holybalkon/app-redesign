/* ==========================================================================
   BridgeLocal Platform Redesign — Traffic & Ads + Utilities (1:1 Prod)
   Ads (Google/Meta/LSA), Google Analytics, Organic Conversions,
   Tools, Admin Tools, Kobzza Docs, Settings
   ========================================================================== */

window.BL_PAGES_TRAFFIC = (function () {
  const tState = {
    adsPlatform: 'Google Ads',
    adsSubTab: 'Overview',
    gaPeriod: '7d',
    ocPeriod: '28d',
    selectedDoc: 'Local SEO - GMB - 2026',
    settingsTone: 'Professional'
  };

  function bindToasts(root, ctx) {
    root.querySelectorAll('[data-toast]').forEach(el => {
      el.addEventListener('click', () => ctx.showToast(el.dataset.toast));
    });
  }

  /* ---- 1. TRAFFIC & ADS -> ADS (/app/ads) ---- */
  function renderAds(root, ctx) {
    ctx.setTopbar('Ads');
    const gSubTabs = ['AI Agent (104)', 'Overview', 'Campaigns', 'Ad Groups', 'Daily Stats', 'Months', 'Keywords', 'Search Terms', 'Goals', 'Day × Hour', 'Demographics', 'Locations', 'Auction'];

    let bodyHtml = '';
    if (tState.adsPlatform === 'Google Ads') {
      bodyHtml = `
        <div class="bl-card stack-md" style="padding: 16px 20px;">
          <div class="row-between">
            <div class="row-wrap" style="gap: 8px;">
              <span class="bl-badge bl-badge-info">ads@kobzza.com</span>
              <select class="bl-select" style="width: auto; height: 34px; font-size: 12px;"><option>MCC: All accounts</option></select>
              <select class="bl-select" style="width: auto; height: 34px; font-size: 12px;"><option>(LSA) MSJD Services Inc. / Matt Smith · ID: 3538669672 · CAD</option></select>
            </div>
            <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Generate Ads Report">Report</button>
          </div>
          <div class="bl-chip-group">
            ${['Today', 'Yesterday', '7 days', '30 days', '90 days', 'This month', 'Last month'].map((d, i) => `
              <span class="bl-chip ${i === 3 ? 'is-active' : ''}">${d}</span>
            `).join('')}
          </div>
          <nav class="biz-tabs" style="padding-top: 4px;">
            ${gSubTabs.map(st => `<button class="biz-tab-btn ${tState.adsSubTab === st ? 'is-active' : ''}" data-adsub="${st}">${st}</button>`).join('')}
          </nav>
        </div>

        <!-- Overview Hero Conversions + 7 Metrics -->
        <div class="grid-3">
          <div class="bl-kpi-card">
            <span class="bl-kpi-label">Conversions</span>
            <span class="bl-kpi-value">52.0</span>
          </div>
          <div class="bl-kpi-card">
            <span class="bl-kpi-label">Leads</span>
            <div class="row-wrap" style="margin-top: 4px; gap: 10px;">
              <span class="bl-badge bl-badge-neutral">0 Forms</span>
              <span class="bl-badge bl-badge-success">20 Calls PRIMARY</span>
            </div>
          </div>
          <div class="bl-kpi-card">
            <span class="bl-kpi-label">Other conversions</span>
            <div class="row-wrap" style="margin-top: 4px; gap: 10px;">
              <span class="bl-badge bl-badge-tint">32 Email PRIMARY</span>
              <span class="bl-badge bl-badge-neutral">0 Get directions</span>
            </div>
          </div>
        </div>

        <div class="grid-4">
          <div class="bl-kpi-card"><span class="bl-kpi-label">Spend</span><span style="font-size: 22px; font-weight: 700;">$1.6k</span></div>
          <div class="bl-kpi-card"><span class="bl-kpi-label">Daily budget</span><span style="font-size: 22px; font-weight: 700;">$50.00</span></div>
          <div class="bl-kpi-card"><span class="bl-kpi-label">Impressions</span><span style="font-size: 22px; font-weight: 700;">6,897</span></div>
          <div class="bl-kpi-card"><span class="bl-kpi-label">Clicks</span><span style="font-size: 22px; font-weight: 700;">736</span></div>
          <div class="bl-kpi-card"><span class="bl-kpi-label">CTR</span><span style="font-size: 22px; font-weight: 700;">10.67%</span></div>
          <div class="bl-kpi-card"><span class="bl-kpi-label">Avg CPC</span><span style="font-size: 22px; font-weight: 700;">$2.22</span></div>
          <div class="bl-kpi-card"><span class="bl-kpi-label">Cost / Conv</span><span style="font-size: 22px; font-weight: 700;">$31.41</span></div>
        </div>

        <!-- AI Campaign Analyst -->
        <div class="bl-card row-between">
          <div>
            <h3 class="bl-h4">AI Campaign Analyst</h3>
            <p class="bl-body-sm" style="margin-top: 4px;">Audit wasted spend, search term intent, and bid efficiency across active campaigns.</p>
          </div>
          <button class="bl-btn bl-btn-accent btn-sm" data-toast="AI Campaign Analyst (local preview)">&#10022; Analyze my campaigns</button>
        </div>

        <!-- Top Campaigns Table -->
        <div class="bl-table-wrap">
          <table class="bl-table">
            <thead>
              <tr><th>Campaign</th><th>Status</th><th>Spend</th><th>Clicks</th><th>CTR</th><th>Conv</th><th>Cost/Conv</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>LocalServicesCampaign:SystemGenerated:0006027dd5e12262</strong></td>
                <td><span class="bl-badge bl-badge-success">Active</span></td>
                <td>$1,633.22</td>
                <td>736</td>
                <td>10.67%</td>
                <td><strong>52.0</strong></td>
                <td>$31.41</td>
              </tr>
            </tbody>
          </table>
        </div>
      `;
    } else if (tState.adsPlatform === 'Meta Ads') {
      bodyHtml = `
        <div class="grid-asymmetric">
          <div class="bl-card stack-md">
            <div class="row-wrap" style="gap: 10px;">
              <h3 class="bl-h4">Connect Meta Ads</h3>
              <span class="bl-badge bl-badge-warning">NOT CONNECTED</span>
            </div>
            <div class="bl-field"><label class="bl-label">App ID</label><input class="bl-input" type="text" placeholder="Meta App ID" /></div>
            <div class="bl-field"><label class="bl-label">App Secret</label><input class="bl-input" type="password" placeholder="App Secret" /></div>
            <div class="bl-field"><label class="bl-label">System User access token</label><input class="bl-input" type="password" placeholder="EAAG..." /></div>
            <div><button class="bl-btn bl-btn-primary" data-toast="Connect Meta Ads (local preview)">Connect</button></div>
          </div>
          <div class="bl-card bl-card-tint stack-md">
            <span class="bl-caption" style="color: var(--bl-purple-700);">5-Step Setup Guide</span>
            ${['Open Business Portfolio in Meta Business Suite', 'Create a Business App with Marketing API', 'Create a System User with Admin role', 'Generate an ads_read access token', 'Complete Business Verification & paste credentials'].map((s, i) => `
              <div style="font-size: 13.5px;"><span class="bl-step-index">0${i + 1}&rarr;</span> ${s}</div>
            `).join('')}
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="bl-card stack-md">
          <div class="row-between">
            <div class="row-wrap" style="gap: 8px;">
              <span class="bl-badge bl-badge-info">ads@kobzza.com &middot; 12</span>
              <span class="bl-badge bl-badge-info">eric@kobzza.com &middot; 16</span>
              <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Add Google account">+ Add Google account</button>
            </div>
            <div class="row-wrap" style="gap: 8px;">
              <div class="bl-segmented">
                <button class="bl-segmented-btn is-active" style="padding: 5px 12px; font-size: 12px;">30d</button>
                <button class="bl-segmented-btn" style="padding: 5px 12px; font-size: 12px;">7d</button>
                <button class="bl-segmented-btn" style="padding: 5px 12px; font-size: 12px;">90d</button>
              </div>
              <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Find LSA accounts">${window.blIcon('refresh', 14)} Find accounts (28 of 28)</button>
            </div>
          </div>
        </div>
        <div class="grid-6">
          ${[
            ['Leads', '353', '↓ -7% · 381 before', 'down'],
            ['Cost per lead', '$31.08', '+6% · spend ÷ charged', 'down'],
            ['Spend', '$9,137.36', '+2% · $8,980 before', 'flat'],
            ['Charged', '294', '↓ -4% · 83% of leads', 'flat'],
            ['Calls / messages', '196 / 157', 'by lead type', 'flat'],
            ['Credited back', '4', 'disputes refunded', 'up']
          ].map(([l, v, sub, tone]) => `
            <div class="bl-kpi-card">
              <span class="bl-kpi-label">${l}</span>
              <span style="font-size: 20px; font-weight: 700;">${v}</span>
              <span class="proj-delta-${tone}" style="font-size: 11px;">${sub}</span>
            </div>
          `).join('')}
        </div>

        <div class="bl-card stack-md">
          <div class="row-between">
            <div><h3 class="bl-h4">Leads per day</h3><p class="bl-body-sm">Calls 196 &middot; Messages 157</p></div>
            <div class="bl-segmented">
              <button class="bl-segmented-btn is-active" style="padding: 4px 12px; font-size: 12px;">Leads</button>
              <button class="bl-segmented-btn" style="padding: 4px 12px; font-size: 12px;">Spend</button>
            </div>
          </div>
          <svg viewBox="0 0 600 90" width="100%" height="90" preserveAspectRatio="none">
            <polyline fill="none" stroke="#2E88F4" stroke-width="2.5" points="0,58 75,44 150,52 225,36 300,48 375,30 450,38 525,24 600,32" />
          </svg>
        </div>

        <div class="grid-3">
          <div class="bl-card stack-md">
            <span class="bl-caption">Categories</span>
            <div class="kv-list">
              ${[['Cleaning service', 134], ['Carpet cleaning', 87], ['Lawn care', 74], ['Tree service', 29], ['Water damage', 11], ['Roofer', 9]].map(([k, v]) => `
                <div class="kv-row"><span class="kv-key">${k}</span><span class="kv-val">${v}</span></div>
              `).join('')}
            </div>
          </div>
          <div class="bl-card stack-md">
            <span class="bl-caption">Jobs asked for</span>
            <div class="kv-list">
              ${[['Standard clean', 81], ['Lawn care', 70], ['Clean carpet', 57], ['Moving clean', 22], ['Cleaning service', 19]].map(([k, v]) => `
                <div class="kv-row"><span class="kv-key">${k}</span><span class="kv-val">${v}</span></div>
              `).join('')}
            </div>
          </div>
          <div class="bl-card stack-md">
            <span class="bl-caption">What happened to them</span>
            <div class="kv-list">
              ${[['In conversation', 317], ['New', 31], ['Consumer declined', 3], ['Booked', 2], ['Declined', 1]].map(([k, v]) => `
                <div class="kv-row"><span class="kv-key">${k}</span><span class="kv-val">${v}</span></div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="bl-segmented" style="align-self: flex-start;">
        ${['Google Ads', 'Meta Ads', 'Local Services'].map(pl => `
          <button class="bl-segmented-btn ${tState.adsPlatform === pl ? 'is-active' : ''}" data-adpl="${pl}">${pl}</button>
        `).join('')}
      </div>
      ${bodyHtml}
    `;

    root.querySelectorAll('[data-adpl]').forEach(b => b.addEventListener('click', () => { tState.adsPlatform = b.dataset.adpl; renderAds(root, ctx); }));
    root.querySelectorAll('[data-adsub]').forEach(b => b.addEventListener('click', () => { tState.adsSubTab = b.dataset.adsub; renderAds(root, ctx); }));
    bindToasts(root, ctx);
  }

  /* ---- 2. TRAFFIC & ADS -> GOOGLE ANALYTICS (/app/analytics — Full Loaded GA4) ---- */
  function renderAnalytics(root, ctx) {
    ctx.setTopbar('Google Analytics');
    const kpis = [
      ['Sessions', '935'], ['Users', '643'], ['New users', '643'], ['Returning users', '48'],
      ['Page views', '3.1k'], ['Engagement rate', '97.6%'], ['Avg session', '2m 36s'], ['Conversions', '4.8k']
    ];
    const channels = [
      ['Direct', 748, 79], ['Organic Search', 155, 16], ['Organic Social', 16, 2],
      ['Referral', 9, 1], ['Unassigned', 9, 1], ['AI Assistant', 6, 1], ['Paid Search', 1, 0]
    ];

    root.innerHTML = `
      <div class="row-between">
        <div class="row-wrap" style="gap: 10px;">
          <span class="bl-body-sm" style="font-weight: 600;">Property</span>
          <select class="bl-select" style="width: auto; height: 36px;"><option>My City Movers (New) - GA4 · My City Movers (New)</option></select>
        </div>
        <div class="row-wrap" style="gap: 8px;">
          <div class="bl-segmented">
            ${['7d', '28d', '90d', 'Custom'].map(p => `
              <button class="bl-segmented-btn ${tState.gaPeriod === p ? 'is-active' : ''}" data-gap="${p}" style="padding: 5px 12px; font-size: 12px;">${p}</button>
            `).join('')}
          </div>
          <button class="icon-btn" data-toast="Refreshed GA4">${window.blIcon('refresh', 14)}</button>
        </div>
      </div>

      <!-- Health Banner -->
      <div class="bl-card row-between" style="padding: 16px 20px; background: var(--bl-green-50);">
        <div>
          <strong style="color: var(--bl-green-700);">Performance is acceptable</strong>
          <div class="bl-body-sm">Based on engagement rate, avg session duration &amp; traffic trend</div>
        </div>
        <div class="row-wrap" style="gap: 12px;">
          <span class="bl-badge bl-badge-success">Engagement 98%</span>
          <span class="bl-badge bl-badge-info">Avg session 2m 36s</span>
          <span class="bl-badge bl-badge-danger">Traffic &darr; -23%</span>
        </div>
      </div>

      <!-- 8 KPI Cards -->
      <div class="grid-4">
        ${kpis.map(([l, v]) => `
          <div class="bl-kpi-card"><span class="bl-kpi-label">${l}</span><span style="font-size: 22px; font-weight: 700;">${v}</span></div>
        `).join('')}
      </div>

      <!-- Traffic Trend -->
      <div class="bl-card stack-md">
        <div class="row-between">
          <div><h3 class="bl-h4">Traffic trend</h3><p class="bl-body-sm">Sessions, users &amp; page views &middot; last ${tState.gaPeriod}</p></div>
          <div class="row-wrap" style="gap: 10px; font-size: 12px;">
            <span><span class="bl-dot" style="background: var(--bl-blue-500);"></span> Sessions</span>
            <span><span class="bl-dot bl-dot-accent"></span> Users</span>
            <span><span class="bl-dot bl-dot-success"></span> Page views</span>
          </div>
        </div>
        <svg viewBox="0 0 640 100" width="100%" height="100" preserveAspectRatio="none">
          <polyline fill="none" stroke="#22C55E" stroke-width="2" points="0,35 106,25 212,40 318,22 424,38 530,30 640,42" />
          <polyline fill="none" stroke="#2E88F4" stroke-width="2.5" points="0,60 106,52 212,64 318,48 424,62 530,58 640,68" />
          <polyline fill="none" stroke="#B983FF" stroke-width="2" points="0,72 106,66 212,76 318,62 424,74 530,70 640,78" />
        </svg>
      </div>

      <!-- Channels + Devices -->
      <div class="grid-2">
        <div class="bl-card stack-md">
          <h3 class="bl-h4">Traffic by channel</h3>
          <div class="bar-list">
            ${channels.map(([ch, val, pct]) => `
              <div class="bar-row">
                <div class="bar-row-head"><span>${ch}</span><strong>${val} <span class="bl-body-sm">${pct}%</span></strong></div>
                <div class="bl-progress"><div class="bl-progress-bar is-blue" style="width: ${Math.max(2, pct)}%;"></div></div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="bl-card stack-md">
          <h3 class="bl-h4">Devices &amp; New vs Returning</h3>
          <div class="bar-list">
            <div class="bar-row"><div class="bar-row-head"><span>Desktop</span><strong>805 <span class="bl-body-sm">86%</span></strong></div><div class="bl-progress"><div class="bl-progress-bar" style="width: 86%;"></div></div></div>
            <div class="bar-row"><div class="bar-row-head"><span>Mobile</span><strong>129 <span class="bl-body-sm">14%</span></strong></div><div class="bl-progress"><div class="bl-progress-bar is-blue" style="width: 14%;"></div></div></div>
            <div class="bar-row"><div class="bar-row-head"><span>Smart TV</span><strong>2 <span class="bl-body-sm">0%</span></strong></div><div class="bl-progress"><div class="bl-progress-bar" style="width: 2%;"></div></div></div>
          </div>
          <div class="row-between" style="padding-top: 10px; border-top: 1px solid var(--border-subtle);">
            <span class="bl-badge bl-badge-info">New 93% (643 users)</span>
            <span class="bl-badge bl-badge-tint">Returning 7% (48 users)</span>
          </div>
        </div>
      </div>

      <!-- Sources, Events, Countries, Cities -->
      <div class="grid-2">
        <div class="bl-card stack-md">
          <h3 class="bl-h4">Traffic by source</h3>
          <div class="kv-list">
            ${[['(direct)', 748], ['google', 153], ['my.wordpress.com', 10], ['(not set)', 7], ['chatgpt.com', 6]].map(([k, v]) => `
              <div class="kv-row"><span class="kv-key">${k}</span><span class="kv-val">${v}</span></div>
            `).join('')}
          </div>
        </div>
        <div class="bl-card stack-md">
          <h3 class="bl-h4">Top events</h3>
          <div class="kv-list">
            ${[['page_view', '3.1k'], ['session_start', '1.4k'], ['first_visit', '1.2k'], ['user_engagement', '904'], ['scroll', '192'], ['free_estimate_form_submit', '36']].map(([k, v]) => `
              <div class="kv-row"><span class="kv-key">${k}</span><span class="kv-val">${v}</span></div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="bl-card stack-md">
          <h3 class="bl-h4">Top countries</h3>
          <div class="kv-list">
            ${[['United States', 265], ['Canada', 186], ['Brazil', 62], ['United Kingdom', 60]].map(([k, v]) => `
              <div class="kv-row"><span class="kv-key">${k}</span><span class="kv-val">${v}</span></div>
            `).join('')}
          </div>
        </div>
        <div class="bl-card stack-md">
          <h3 class="bl-h4">Top cities</h3>
          <div class="kv-list">
            ${[['Vancouver', 40], ['Mission', 29], ['Calgary', 28], ['Surrey', 16]].map(([k, v]) => `
              <div class="kv-row"><span class="kv-key">${k}</span><span class="kv-val">${v}</span></div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Top Landing Pages -->
      <div class="bl-table-wrap">
        <table class="bl-table">
          <thead><tr><th>Top landing pages</th><th>Sessions</th><th>Users</th><th>Engagement</th></tr></thead>
          <tbody>
            <tr><td><strong>/</strong></td><td>193</td><td>125</td><td>99.0%</td></tr>
            <tr><td><strong>/contact-us</strong></td><td>28</td><td>23</td><td>100.0%</td></tr>
            <tr><td><strong>/product/small-1-5-cube-moving-box</strong></td><td>23</td><td>16</td><td>100.0%</td></tr>
          </tbody>
        </table>
      </div>

      <p class="bl-body-sm" style="font-size: 12px;">Data from Google Analytics 4 &middot; GA4 reports usually have a 24–48h processing delay.</p>
    `;

    root.querySelectorAll('[data-gap]').forEach(b => b.addEventListener('click', () => { tState.gaPeriod = b.dataset.gap; renderAnalytics(root, ctx); }));
    bindToasts(root, ctx);
  }

  /* ---- 3. TRAFFIC & ADS -> ORGANIC CONVERSIONS (/app/organic-conversions) ---- */
  function renderOrganicConversions(root, ctx) {
    ctx.setTopbar('Organic Conversions');

    root.innerHTML = `
      <div class="row-between">
        <div>
          <div class="row-wrap" style="gap: 10px;">
            <h2 class="bl-h2">Organic Conversions</h2>
            <span class="bl-badge bl-badge-success">GA4 370534589 &middot; access OK</span>
          </div>
          <p class="bl-body-sm" style="margin-top: 4px;">Organic search leads combined with Google Business Profile actions.</p>
        </div>
        <div class="row-wrap" style="gap: 8px;">
          <select class="bl-select" style="width: auto; height: 34px; font-size: 12.5px;"><option>★ Aquatech Basement Waterproofing Toronto · aquatechwaterproofing.ca</option></select>
          <div class="bl-segmented">
            ${['7d', '28d', '90d', 'Custom'].map(p => `
              <button class="bl-segmented-btn ${tState.ocPeriod === p ? 'is-active' : ''}" data-ocp="${p}" style="padding: 5px 12px; font-size: 12px;">${p}</button>
            `).join('')}
          </div>
          <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Edit GA4 conversion events">Edit events</button>
        </div>
      </div>

      <!-- Leads from every source -->
      <div class="bl-card stack-md">
        <div class="row-between">
          <div>
            <span class="bl-caption">Leads from every source</span>
            <div class="row-wrap" style="gap: 10px; margin-top: 4px; align-items: baseline;">
              <span style="font-size: 32px; font-weight: 700;">91</span>
              <span class="proj-delta-down">&darr; 43.1%</span>
            </div>
          </div>
          <span class="bl-body-sm">Not counted as leads: direction requests 52</span>
        </div>

        <div class="stacked-bar">
          <div style="width: 66%; background: var(--bl-blue-500);"></div>
          <div style="width: 34%; background: var(--bl-purple-400);"></div>
        </div>

        <div class="grid-2">
          <div style="padding: 14px 16px; border-radius: var(--radius-block); background: var(--bl-blue-50);">
            <span class="bl-kpi-label">Website</span>
            <div class="row-between" style="margin-top: 4px;">
              <strong style="font-size: 20px;">60 <span class="bl-body-sm">66%</span></strong>
              <span class="proj-delta-down">&darr; 49.2%</span>
            </div>
          </div>
          <div style="padding: 14px 16px; border-radius: var(--radius-block); background: var(--bl-purple-50);">
            <span class="bl-kpi-label">Google Business Profile</span>
            <div class="row-between" style="margin-top: 4px;">
              <strong style="font-size: 20px;">31 <span class="bl-body-sm">34%</span></strong>
              <span class="proj-delta-down">&darr; 26.2%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- 4 Organic Conversion KPIs -->
      <div class="grid-4">
        <div class="bl-kpi-card"><span class="bl-kpi-label">Organic conversions</span><span class="bl-kpi-value">60</span></div>
        <div class="bl-kpi-card"><span class="bl-kpi-label">Form Submission</span><span class="bl-kpi-value">32</span></div>
        <div class="bl-kpi-card"><span class="bl-kpi-label">Call</span><span class="bl-kpi-value">15</span></div>
        <div class="bl-kpi-card"><span class="bl-kpi-label">Email</span><span class="bl-kpi-value">13</span></div>
      </div>

      <!-- 3 Rate Summary Cards -->
      <div class="grid-3">
        <div class="bl-kpi-card"><span class="bl-kpi-label">Organic conversion rate</span><span class="bl-kpi-value">4.93%</span><span class="bl-body-sm">60 of 1,217 organic sessions</span></div>
        <div class="bl-kpi-card"><span class="bl-kpi-label">Organic sessions</span><span class="bl-kpi-value">1,217</span><span class="proj-delta-down">&darr; 26.3%</span></div>
        <div class="bl-kpi-card"><span class="bl-kpi-label">Organic share of conversions</span><span class="bl-kpi-value">11%</span><span class="bl-body-sm">60 organic of 530 total</span></div>
      </div>

      <!-- ROI Funnel: What these leads are worth -->
      <div class="bl-card stack-md">
        <div class="row-between">
          <div>
            <span class="bl-caption">What these leads are worth</span>
            <h3 class="bl-h4" id="oc-roi-headline" style="margin-top: 4px;">91 conversions tracked &rarr; 71 people &rarr; ${Math.round(71 * ((tState.roiClose || 30) / 100) * 10) / 10} customers &rarr; CAD ${Math.round(71 * ((tState.roiClose || 30) / 100) * (tState.roiDeal || 4000)).toLocaleString()} revenue</h3>
          </div>
          <div class="row-wrap" style="gap: 8px;">
            <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Account manager explanation">I'm an account manager — explain</button>
            <button class="bl-btn bl-btn-outline bl-btn-sm" id="btn-oc-assumptions">Assumptions</button>
          </div>
        </div>
        ${tState.ocEditRoi ? `
          <div class="row-wrap" style="gap: 12px; padding: 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);">
            <label class="bl-body-sm" style="display:flex;align-items:center;gap:6px;">Close rate % <input id="oc-close-inp" class="bl-input" type="number" min="1" max="100" value="${tState.roiClose || 30}" style="width:72px;height:32px;" /></label>
            <label class="bl-body-sm" style="display:flex;align-items:center;gap:6px;">Avg deal (CAD) <input id="oc-deal-inp" class="bl-input" type="number" min="100" step="250" value="${tState.roiDeal || 4000}" style="width:100px;height:32px;" /></label>
            <button class="bl-btn bl-btn-primary bl-btn-sm" id="btn-oc-apply">Apply</button>
          </div>
        ` : ''}

        <div class="grid-3">
          <div style="padding: 16px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);">
            <span class="bl-kpi-label">Conservative</span>
            <div style="font-size: 22px; font-weight: 700; margin-top: 4px;">CAD 59,640</div>
          </div>
          <div style="padding: 16px; border-radius: var(--radius-block); background: var(--bl-purple-100);">
            <span class="bl-kpi-label" style="color: var(--bl-purple-700);">Expected</span>
            <div style="font-size: 22px; font-weight: 700; margin-top: 4px;">CAD 85,200</div>
          </div>
          <div style="padding: 16px; border-radius: var(--radius-block); background: var(--bl-green-50);">
            <span class="bl-kpi-label" style="color: var(--bl-green-700);">Optimistic</span>
            <div style="font-size: 22px; font-weight: 700; margin-top: 4px;">CAD 110,760</div>
          </div>
        </div>

        <div class="row-between">
          <span class="bl-body-sm">Revenue / month: <strong>CAD 92,625</strong></span>
          <button class="bl-btn bl-btn-ghost bl-btn-sm" style="color: var(--bl-purple-600);" data-toast="Add monthly fee">Cost per customer: Add the monthly fee &rarr;</button>
        </div>
      </div>

      <!-- If we grew these leads (3 Scenario Cards) -->
      <div class="bl-card stack-md">
        <span class="bl-caption">If we grew these leads</span>
        <div class="grid-3">
          <div style="padding: 16px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);">
            <span class="bl-badge bl-badge-info">+25% leads</span>
            <div style="font-size: 20px; font-weight: 700; margin-top: 8px;">+CAD 23,156/mo</div>
            <div class="bl-body-sm" style="margin-top: 4px;">+5.3 customers &middot; +CAD 277,874/yr if held</div>
          </div>
          <div style="padding: 16px; border-radius: var(--radius-block); background: var(--bl-purple-50);">
            <span class="bl-badge bl-badge-accent">+50% leads</span>
            <div style="font-size: 20px; font-weight: 700; margin-top: 8px;">+CAD 46,312/mo</div>
            <div class="bl-body-sm" style="margin-top: 4px;">+10.7 customers &middot; +CAD 555,747/yr if held</div>
          </div>
          <div style="padding: 16px; border-radius: var(--radius-block); background: var(--bl-green-50);">
            <span class="bl-badge bl-badge-success">2&times; leads</span>
            <div style="font-size: 20px; font-weight: 700; margin-top: 8px;">+CAD 92,625/mo</div>
            <div class="bl-body-sm" style="margin-top: 4px;">+21.3 customers &middot; +CAD 1,111,495/yr if held</div>
          </div>
        </div>
        <div style="padding: 12px 14px; border-radius: var(--radius-block); background: var(--bl-amber-50); font-size: 12.5px; color: var(--bl-amber-600);">
          66.4% of all conversions (352 of 530) are in GA4's Unassigned channel — every organic figure here is a floor rather than an upper count.
        </div>
        <span class="bl-body-sm" style="font-size: 11.5px;">How this is calculated: 91 organic conversions from 71 people &middot; 30% close = 21.3 customers &middot; &times; CAD 4,000 average job.</span>
      </div>

      <!-- Where conversions came from + Per event -->
      <div class="grid-2">
        <div class="bl-card stack-md">
          <h3 class="bl-h4">Where the conversions came from</h3>
          <div class="bar-list">
            ${[['Unassigned', 352, 66], ['Organic Search', 60, 11], ['Direct', 38, 7], ['Paid Search', 29, 5], ['Cross-network', 26, 5], ['Referral', 13, 2]].map(([ch, cnt, pct]) => `
              <div class="bar-row">
                <div class="bar-row-head"><span>${ch}</span><strong>${cnt} <span class="bl-body-sm">(${pct}%)</span></strong></div>
                <div class="bl-progress"><div class="bl-progress-bar ${ch === 'Organic Search' ? '' : 'is-blue'}" style="width: ${Math.max(4, pct)}%;"></div></div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="bl-card stack-md">
          <h3 class="bl-h4">Per event, organic only</h3>
          <div class="stack-md" style="gap: 10px;">
            <div class="row-between" style="padding: 12px 14px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span><strong>Form Submission</strong> <code style="font-size: 11px;">form_submit</code></span><strong>32</strong></div>
            <div class="row-between" style="padding: 12px 14px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span><strong>Call</strong> <code style="font-size: 11px;">phone_call</code></span><strong>15</strong></div>
            <div class="row-between" style="padding: 12px 14px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);"><span><strong>Email</strong> <code style="font-size: 11px;">click_email</code></span><strong>13</strong></div>
          </div>
          <div style="padding-top: 8px;">
            <span class="bl-caption" style="display: block; margin-bottom: 8px;">Events firing but not counted</span>
            <div class="row-wrap" style="gap: 6px;">
              ${['page_view 46,207', 'session_start 34,323', 'form_start 585', 'sms 106', 'call_click_0312 11'].map(ev => `<span class="bl-badge bl-badge-neutral">${ev}</span>`).join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- Landing Pages That Converted -->
      <div class="bl-table-wrap">
        <table class="bl-table">
          <thead><tr><th>Landing pages that converted (organic)</th><th>Form Submission</th><th>Call</th><th>Email</th><th>Total</th></tr></thead>
          <tbody>
            <tr><td><strong>/</strong></td><td>10</td><td>15</td><td>1</td><td><strong>26</strong></td></tr>
            <tr><td><strong>/types-of-waterproofing-materials</strong></td><td>0</td><td>0</td><td>8</td><td><strong>8</strong></td></tr>
            <tr><td><strong>/burlington</strong></td><td>3</td><td>0</td><td>1</td><td><strong>4</strong></td></tr>
          </tbody>
        </table>
      </div>
    `;

    root.querySelectorAll('[data-ocp]').forEach(b => b.addEventListener('click', () => { tState.ocPeriod = b.dataset.ocp; renderOrganicConversions(root, ctx); }));
    const ocBtn = document.getElementById('btn-oc-assumptions');
    if (ocBtn) ocBtn.addEventListener('click', () => { tState.ocEditRoi = !tState.ocEditRoi; renderOrganicConversions(root, ctx); });
    const ocApply = document.getElementById('btn-oc-apply');
    if (ocApply) ocApply.addEventListener('click', () => {
      tState.roiClose = Number(document.getElementById('oc-close-inp').value) || 30;
      tState.roiDeal = Number(document.getElementById('oc-deal-inp').value) || 4000;
      tState.ocEditRoi = false;
      ctx.showToast('ROI assumptions updated');
      renderOrganicConversions(root, ctx);
    });
    bindToasts(root, ctx);
  }

  /* ---- 4. TOOLS (/app/tools) ---- */
  function renderTools(root, ctx) {
    ctx.setTopbar('Tools');
    const tools = [
      { title: 'Money Keywords', sub: 'What this site should rank for, priced in dollars', agent: true, desc: 'Discovers high-intent commercial keywords and estimates monthly revenue potential.' },
      { title: 'On-Page Audit', sub: '28-point checklist, every finding photographed', agent: true, desc: 'Inspects H1s, schema, Core Web Vitals, internal links, and local landing page signals.' },
      { title: 'Backlinks AI Analyzer', sub: 'Competitor link gap → a dated plan', agent: true, desc: 'Compares referring domains against top local pack competitors and generates an outreach schedule.' },
      { title: 'SEO Snapshot', sub: 'One project, four signals, one screen', agent: false, desc: 'Instant executive summary of rankings, traffic, GBP health, and AI Visibility.' }
    ];

    root.innerHTML = `
      <div>
        <h2 class="bl-h2">Tools</h2>
        <p class="bl-body-sm" style="margin-top: 4px;">Standalone utilities that work on any URL — no location or Google connection required.</p>
      </div>
      <div class="grid-2">
        ${tools.map(tl => `
          <div class="bl-card stack-md" style="justify-content: space-between;">
            <div class="stack-md" style="gap: 8px;">
              <div class="row-between">
                <h3 class="bl-h4">${tl.title}</h3>
                ${tl.agent ? `<span class="bl-badge bl-badge-accent">Agent</span>` : `<span class="bl-badge bl-badge-neutral">Utility</span>`}
              </div>
              <div class="bl-body-sm" style="font-weight: 600; color: var(--bl-purple-600);">${tl.sub}</div>
              <p class="bl-body-sm">${tl.desc}</p>
            </div>
            <div><button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Open ${tl.title} (local preview)">Open tool &rarr;</button></div>
          </div>
        `).join('')}
      </div>
    `;
    bindToasts(root, ctx);
  }

  /* ---- 5. ADMIN TOOLS (/app/admin-tools) ---- */
  function renderAdminTools(root, ctx) {
    ctx.setTopbar('Admin Tools');
    root.innerHTML = `
      <div class="bl-card stack-md" style="max-width: 440px; margin: 40px auto;">
        <div>
          <h2 class="bl-h3">Admin Tools</h2>
          <p class="bl-body-sm" style="margin-top: 6px;">Enter the shared password to unlock this section for your browser.</p>
        </div>
        <div class="bl-field">
          <label class="bl-label" for="admin-pass">Password</label>
          <input id="admin-pass" class="bl-input" type="password" placeholder="Enter shared admin password" />
        </div>
        <button class="bl-btn bl-btn-primary bl-btn-block" data-toast="Admin unlock (local preview)">Unlock</button>
        <p class="bl-body-sm" style="font-size: 12px; text-align: center;">Stays unlocked for 60 minutes, in this browser only.</p>
      </div>
    `;
    bindToasts(root, ctx);
  }

  /* ---- 6. KOBZZA DOCS (/app/docs) ---- */
  function renderDocs(root, ctx) {
    ctx.setTopbar('Kobzza Docs');
    const files = [
      { title: 'Local SEO - GMB - 2026', size: '2.8 MB', date: 'Jul 17, 2026' },
      { title: 'For Designers', size: '23.4 MB', date: 'Jul 17, 2026' },
      { title: 'KOBZZA SEO SYSTEM v2 2026', size: '128 KB', date: 'Jul 17, 2026' }
    ];

    root.innerHTML = `
      <div class="row-between">
        <div>
          <h2 class="bl-h2">Kobzza Docs</h2>
          <p class="bl-body-sm" style="margin-top: 4px;">Internal documentation — upload PDFs or keep editable notes. Drag &amp; drop a PDF anywhere on this page.</p>
        </div>
        <div class="row-wrap" style="gap: 8px;">
          <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="New note (local preview)">New note</button>
          <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Upload PDF (local preview)">Upload PDF</button>
        </div>
      </div>

      <div class="split-pane">
        <div class="bl-card stack-md" style="padding: 14px;">
          <span class="bl-caption" style="padding: 4px 8px;">Documents (${files.length})</span>
          <div class="list-picker">
            ${files.map(f => `
              <button class="list-picker-item ${tState.selectedDoc === f.title ? 'is-active' : ''}" data-doc="${f.title}" style="flex-direction: column; align-items: flex-start; gap: 4px;">
                <strong style="font-size: 13px;">${f.title}</strong>
                <span class="bl-body-sm" style="font-size: 11px;">PDF &middot; ${f.size} &middot; ${f.date}</span>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="bl-card stack-md" style="min-height: 460px;">
          <div class="row-between">
            <input class="bl-input" style="max-width: 360px; font-weight: 600;" value="${tState.selectedDoc}" />
            <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Open PDF in new tab">Open in new tab &nearr;</button>
          </div>
          <div class="dropzone" style="flex: 1; justify-content: center;">
            <span class="bl-badge bl-badge-tint">PDF Preview</span>
            <strong>${tState.selectedDoc}.pdf</strong>
            <span class="bl-body-sm">Embedded document viewer area</span>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-doc]').forEach(b => b.addEventListener('click', () => { tState.selectedDoc = b.dataset.doc; renderDocs(root, ctx); }));
    bindToasts(root, ctx);
  }

  /* ---- 7. SETTINGS (/app/settings) ---- */
  function renderSettings(root, ctx) {
    ctx.setTopbar('Settings');
    const tones = ['Professional', 'Friendly', 'Formal', 'Empathetic', 'Enthusiastic', 'Concise'];

    root.innerHTML = `
      <h2 class="bl-h2">Settings</h2>

      <!-- 1. General -->
      <div class="bl-card stack-md">
        <span class="bl-caption">General</span>
        <div class="kv-list">
          <div class="kv-row"><span class="kv-key">Interface Language</span><span class="kv-val">EN / UA</span></div>
          <div class="kv-row"><span class="kv-key">Theme</span><span class="kv-val">Light / Dark</span></div>
          <div class="kv-row"><span class="kv-key">Keyword tracking display</span><span class="kv-val">Kobzza mode</span></div>
          <div class="kv-row"><span class="kv-key">Hidden report elements</span><span class="kv-val">Hidden</span></div>
          <div class="kv-row"><span class="kv-key">Grid Scan cost</span><span class="kv-val">Shown</span></div>
          <div class="kv-row"><span class="kv-key">Scan credit balance</span><span class="kv-val">info@kobzza.com &middot; $1,124 topped up &middot; 0/1000 today &middot; <strong>$47.51</strong></span></div>
          <div class="kv-row"><span class="kv-key">Keyword Tracking scan</span><span class="kv-val">Monthly</span></div>
        </div>
      </div>

      <!-- 2. Business Scan -->
      <div class="bl-card stack-md">
        <span class="bl-caption">Business Scan</span>
        <div class="kv-list">
          <div class="kv-row"><span class="kv-key">Test view</span><button type="button" class="bl-toggle ${tState.setTestView ? 'is-on' : ''}" data-set-toggle="setTestView" aria-label="Toggle Test view"></button></div>
          <div class="kv-row"><span class="kv-key">TEST-DATA bar on scan page</span><button type="button" class="bl-toggle ${tState.setTestBar ? 'is-on' : ''}" data-set-toggle="setTestBar" aria-label="Toggle TEST-DATA bar"></button></div>
          <div class="kv-row"><span class="kv-key">"We turned on Yext" bar</span><button type="button" class="bl-toggle ${tState.setYextBar ? 'is-on' : ''}" data-set-toggle="setYextBar" aria-label="Toggle Yext bar"></button></div>
        </div>
        <div style="margin-top: 6px; padding-top: 12px; border-top: 1px solid var(--border-subtle);" class="stack-md">
          <div class="row-between">
            <strong style="font-size: 13px;">Scans adjustment</strong>
            <div class="bl-segmented">
              <button class="bl-segmented-btn is-active" style="padding: 4px 10px; font-size: 11.5px;">Test scans</button>
              <button class="bl-segmented-btn" style="padding: 4px 10px; font-size: 11.5px;">All scans</button>
            </div>
          </div>
          <div class="kv-row">
            <span class="kv-key"><strong>Paramount Moving</strong> <span class="bl-body-sm" style="font-size: 11.5px;">Dec 10, 2026</span></span>
            <span class="row-wrap" style="gap: 8px;">
              <input type="range" min="0" max="100" value="76" style="width: 90px; accent-color: var(--bl-purple-500);" />
              <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Edit scan scores (local preview)">Scores</button>
              <button class="bl-btn bl-btn-ghost bl-btn-sm" style="color: var(--bl-red-600);" data-toast="Delete test scan (local preview)">Delete</button>
            </span>
          </div>
        </div>
      </div>

      <!-- 3. Admin — Review reply log -->
      <div class="bl-card stack-md">
        <div class="row-between">
          <div>
            <span class="bl-caption">Admin &mdash; Review reply log</span>
            <p class="bl-body-sm" style="margin-top: 2px;">Last 50 automated and manual Google review replies</p>
          </div>
          <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Refreshed reply log">${window.blIcon('refresh', 14)} Refresh</button>
        </div>
        <div class="kv-list">
          <div class="kv-row">
            <span class="row-wrap" style="gap: 8px;">
              <span class="bl-body-sm">Dec 8, 02:21 p.m.</span>
              <span class="bl-badge bl-badge-accent">AUTO</span>
              <strong>Quality Appliance Repair Calgary</strong>
              <span class="bl-stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
              <span class="bl-body-sm">Amie Hautz</span>
            </span>
            <span class="bl-body-sm">${window.blIcon('chevronDown', 13)}</span>
          </div>
        </div>
      </div>

      <!-- 4. Review Auto-Reply -->
      <div class="bl-card stack-md">
        <span class="bl-caption">Review Auto-Reply Defaults</span>
        <div>
          <div class="bl-label" style="margin-bottom: 8px;">Default Tone</div>
          <div class="bl-chip-group">
            ${tones.map(tn => `<button class="bl-chip ${tState.settingsTone === tn ? 'is-active' : ''}" data-stone="${tn}">${tn}</button>`).join('')}
          </div>
        </div>
        <div class="grid-2">
          <div class="bl-field"><label class="bl-label">Default Signature</label><input class="bl-input" type="text" placeholder="e.g. Alex" /></div>
          <div class="bl-field"><label class="bl-label">Default Business Name</label><input class="bl-input" type="text" placeholder="e.g. Coffee House" /></div>
        </div>
      </div>

      <!-- 5. Account & About -->
      <div class="bl-card row-between">
        <div>
          <span class="bl-caption">Account &amp; About</span>
          <div style="font-weight: 700; margin-top: 6px;">Anna Shovkoplyas &middot; <span class="bl-body-sm">holy@kobzza.com</span></div>
          <div class="bl-body-sm" style="margin-top: 2px;">BridgeLocal &middot; Version 1.0.0</div>
        </div>
        <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Log out (local preview)">Log out</button>
      </div>
    `;

    root.querySelectorAll('[data-stone]').forEach(b => b.addEventListener('click', () => { tState.settingsTone = b.dataset.stone; renderSettings(root, ctx); }));
    root.querySelectorAll('[data-set-toggle]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.setToggle;
      tState[k] = !tState[k];
      ctx.showToast(`Updated setting (${tState[k] ? 'On' : 'Off'})`);
      renderSettings(root, ctx);
    }));
    bindToasts(root, ctx);
  }

  return {
    renderAds,
    renderAnalytics,
    renderOrganicConversions,
    renderTools,
    renderAdminTools,
    renderDocs,
    renderSettings
  };
})();
