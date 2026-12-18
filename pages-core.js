/* ==========================================================================
   BridgeLocal Platform Redesign — Core Pages Module (1:1 Prod Structure)
   Client Portal, Chat, CRM (Leads, Forms, Form Insights), Business Scan, Scheduler
   ========================================================================== */

window.BL_PAGES_CORE = (function () {
  const cState = {
    chatMessages: [],
    leadsStage: 'All',
    leadsPeriod: 'All time',
    leadsShowChart: true,
    leadsSearch: '',
    leadsClient: 'All clients',
    leadsForm: 'All forms',
    leadsSort: 'Newest first',
    leadsAdsFilter: 'All leads',
    formsSearch: '',
    formsCollapsed: {},
    fiClient: 'All clients',
    fiForm: 'All forms',
    fiPeriod: 'Last 30 days',
    fiLeadPeriodMode: 'Weekly',
    selectedScan: null,
    scanGridKw: 'movers calgary',
    scanDirFilter: 'All',
    schedulerTab: 'Upload',
    schedulerType: 'Photo',
    schedulerInterval: '3 d',
    schedulerLoc: 'My City Movers | Abbotsford Movers'
  };

  /* ------------------------------------------------------------------------
     1. CLIENT PORTAL (/app/client-portal)
     ------------------------------------------------------------------------ */
  function renderClientPortal(root, ctx) {
    ctx.setTopbar('Client Portal');
    if (cState.cpOpenId === undefined) {
      const qp = new URLSearchParams(window.location.search);
      cState.cpOpenId = qp.get('client') || null;
      if (qp.get('adminTab')) cState.cpTab = qp.get('adminTab');
    }
    if (!cState.cpTab) cState.cpTab = 'Photos from client';
    if (!cState.cpScanType) cState.cpScanType = 'Map rankings (Grid Scan)';
    if (!cState.cpPages) {
      let savedPages = null;
      try { savedPages = JSON.parse(localStorage.getItem('bl_cp_pages') || 'null'); } catch (_) {}
      cState.cpPages = savedPages || {
        Progress: false, Reviews: true, 'Google posts': true, 'Map rankings': true,
        'AI Visibility': false, 'AI Readiness': true, 'Local Engagement': true, Photos: true, Profile: true
      };
    }

    if (!cState.cpClients) {
      cState.cpClients = [
        {
          id: 'certified',
          name: 'Certified Alarms',
          email: 'ken@certifiedalarms.ca',
          gbp: 'Certified Alarms & Surveillance',
          seo: 'SEO: Certified Alarms & Surveillance #139',
          seoMissing: false,
          autoReply: 'Auto-reply on · set by client',
          autoTone: 'success',
          photosCount: 10,
          lastSignIn: '10 Dec 2026, 17:10'
        },
        {
          id: 'trademark',
          name: 'Trademark',
          email: 'devkobzza@gmail.com',
          gbp: 'Trademark Renovations | Renovation Company Calgary',
          seo: 'no SEO project linked',
          seoMissing: true,
          autoReply: 'Auto-reply on · set by client',
          autoTone: 'success',
          photosCount: 0,
          lastSignIn: '3 Dec 2026, 23:16'
        }
      ];
    }
    const clients = cState.cpClients;

    const cpTabs = [
      'Photos from client', 'Scans for client', 'Auto-replies', 'Auto-posts',
      'Routes', 'Pages', 'Weekly notes', 'Login & profiles'
    ];

    if (!cState.cpPendingPhotos) {
      cState.cpPendingPhotos = [
        { id: 'ph1', file: 'Van 2015-3.jpg', img: 'assets/cover-movers.jpg', time: '10 Dec 2026, 18:19', caption: '' },
        { id: 'ph2', file: 'Van 2015-1.jpg', img: 'assets/cover-movers.jpg', time: '10 Dec 2026, 18:16', caption: '“Protecting, people, property and profits.”' },
        { id: 'ph3', file: '2015 van.jpg', img: 'assets/cover-roofing.jpg', time: '10 Dec 2026, 18:16', caption: '“Protecting, people, property and profits.”' },
        { id: 'ph4', file: 'F150 Pick.jpg', img: 'assets/cover-windows.jpg', time: '10 Dec 2026, 18:16', caption: '“Protecting, people, property and profits.”' },
        { id: 'ph5', file: 'Fire panel 1.jpg', img: 'assets/cover-appliance.jpg', time: '10 Dec 2026, 18:16', caption: '“Protecting, people, property and profits.”' },
        { id: 'ph6', file: 'Fire panel 2.jpg', img: 'assets/cover-aquatech.jpg', time: '10 Dec 2026, 18:16', caption: '“Protecting, people, property and profits.”' },
        { id: 'ph7', file: 'Under Surveillance.jpg', img: 'assets/cover-waterproofing.jpg', time: '10 Dec 2026, 18:16', caption: '“Protecting, people, property and profits.”' },
        { id: 'ph8', file: 'Surveillance sticker.png', img: 'assets/cover-movers.jpg', time: '10 Dec 2026, 18:16', caption: '“Protecting, people, property and profits.”' },
        { id: 'ph9', file: 'CAI Logo PPPP.png', img: 'assets/cover-aquatech.jpg', time: '10 Dec 2026, 18:16', caption: '“Protecting, people, property and profits.”' },
        { id: 'ph10', file: 'CAI Logo.jpg', img: 'assets/cover-roofing.jpg', time: '10 Dec 2026, 18:16', caption: '“Protecting, people, property and profits.”' }
      ];
    }
    if (!cState.cpScanKeywords) {
      cState.cpScanKeywords = ['fire monitoring Calgary', 'fire alarm monitoring Calgary'];
    }
    if (!cState.cpWeeklyNotes) cState.cpWeeklyNotes = {};
    const pendingPhotos = cState.cpPendingPhotos;

    function renderSubPanel(c) {
      if (cState.cpTab === 'Photos from client') {
        if (c.photosCount === 0 || (c.id === 'certified' && pendingPhotos.length === 0)) {
          return `<div style="padding: 24px 0; text-align: center;"><div data-lottie="14-Toppy-empty-state" style="width: 92px; height: 92px; margin: 0 auto 6px;"></div><div class="bl-body-sm">No pending photos in queue.</div></div>`;
        }
        return `
          <div class="grid-4" style="gap: 12px;">
            ${pendingPhotos.map((ph, idx) => `
              <div style="background: var(--bg-surface-subtle); border-radius: var(--radius-block); padding: 12px; display: flex; flex-direction: column; gap: 8px;">
                <img src="${ph.img}" alt="${ph.file}" style="width: 100%; height: 112px; object-fit: cover; border-radius: 8px;" />
                <div class="bl-body-sm" style="font-size: 11px;">${ph.time} &middot; ${c.gbp}</div>
                ${ph.caption ? `<div style="font-size: 12px; color: var(--text-primary); font-style: italic;">${ph.caption}</div>` : `<div class="bl-body-sm" style="font-size: 11.5px;">No caption</div>`}
                <select class="bl-select" style="width: 100%; height: 32px; font-size: 12px;">
                  <option>additional</option><option>at work</option><option>exterior</option><option>interior</option><option>product</option><option>teams</option>
                </select>
                <input class="bl-input" type="text" placeholder="Publish time (empty = in 2m)" style="height: 32px; font-size: 11.5px;" />
                <div class="row-wrap" style="gap: 6px; margin-top: auto;">
                  <button class="bl-btn bl-btn-primary bl-btn-sm" style="flex: 1; font-size: 11.5px;" data-cp-photo-action="approve" data-cp-photo-id="${ph.id}">Approve &rarr; schedule</button>
                  <button class="bl-btn bl-btn-outline bl-btn-sm" style="font-size: 11.5px;" data-cp-photo-action="reject" data-cp-photo-id="${ph.id}">Reject</button>
                </div>
              </div>
            `).join('')}
          </div>
        `;
      }

      if (cState.cpTab === 'Scans for client') {
        return `
          <div class="stack-md">
            <p class="bl-body-sm">Share Grid Scan, AI Visibility, or AI Readiness reports with ${c.name} without showing internal credit costs.</p>
            <div style="padding: 14px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);" class="stack-md">
              <strong style="font-size: 13px;">Map keywords coming in the next scan</strong>
              <div class="row-wrap" style="gap: 8px;">
                <input class="bl-input" id="cp-scan-kw-input" style="flex: 1; max-width: 340px; height: 34px;" placeholder="e.g. emergency plumber, drain cleaning" />
                <button class="bl-btn bl-btn-primary bl-btn-sm" id="cp-scan-kw-add">Add</button>
              </div>
              <div class="row-wrap" style="gap: 6px;">
                ${cState.cpScanKeywords.map((kw, ki) => `
                  <span class="bl-badge bl-badge-success" style="cursor: pointer;" data-cp-kw-remove="${ki}">${kw} in scan &check; &times;</span>
                `).join('')}
              </div>
            </div>

            <div class="bl-segmented" style="align-self: flex-start;">
              ${['Map rankings (Grid Scan)', 'AI Visibility', 'AI Readiness'].map(st => `
                <button class="bl-segmented-btn ${cState.cpScanType === st ? 'is-active' : ''}" data-cpscan="${st}" style="padding: 5px 12px; font-size: 12px;">${st}</button>
              `).join('')}
            </div>

            <div class="kv-list">
              <label class="kv-row" style="cursor: pointer;">
                <span class="row-wrap" style="gap: 10px;">
                  <input type="radio" name="cp-scan-pick" checked />
                  <strong>${c.gbp}</strong>
                  <span class="bl-body-sm">7&times;15.0km &middot; avg rank 5.3 &middot; found 97%</span>
                  <span class="bl-badge bl-badge-success">shared</span>
                </span>
                <span class="bl-body-sm">9 Dec 2026, 16:02</span>
              </label>
              <label class="kv-row" style="cursor: pointer;">
                <span class="row-wrap" style="gap: 10px;">
                  <input type="radio" name="cp-scan-pick" />
                  <strong>${c.gbp}</strong>
                  <span class="bl-body-sm">7&times;15.0km &middot; avg rank 6.1 &middot; found 94%</span>
                </span>
                <span class="bl-body-sm">2 Dec 2026, 14:15</span>
              </label>
            </div>

            <textarea class="bl-textarea" style="min-height: 68px;" placeholder="Note for the client (optional) — e.g. &quot;Up from #9 to #4 since we fixed your categories&quot;"></textarea>
            <div class="row-wrap" style="gap: 8px;">
              <button class="bl-btn bl-btn-outline bl-btn-sm" data-open-client-view="${c.id}" data-client-view-tab="${cState.cpScanType === 'AI Readiness' ? 'ai-readiness' : cState.cpScanType === 'AI Visibility' ? 'ai-visibility' : 'maps'}">Preview as client &nearr;</button>
              <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Sent scan to ${c.name}">Send to client</button>
            </div>

            <div style="padding: 12px 14px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);" class="row-between">
              <div>
                <strong style="font-size: 13px;">Shared with ${c.name}</strong>
                <div class="bl-body-sm" style="font-size: 12px;">Map rankings &middot; ${c.gbp} &middot; surveillance camera installation calgary +6 &middot; avg rank 5.3 &middot; found 97%</div>
              </div>
              <div class="row-wrap" style="gap: 6px;">
                <button class="bl-btn bl-btn-outline bl-btn-sm" data-open-client-view="${c.id}" data-client-view-tab="maps">View as client &nearr;</button>
                <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Replace shared scan">Replace</button>
                <button class="bl-btn bl-btn-ghost bl-btn-sm" style="color: var(--bl-red-600);" data-toast="Removed shared scan">Delete</button>
              </div>
            </div>
          </div>
        `;
      }

      if (cState.cpTab === 'Auto-replies') {
        return `
          <div class="stack-md">
            <div class="row-wrap" style="gap: 10px;">
              <span class="bl-badge bl-badge-success">Auto-replies ON</span>
              <span class="bl-body-sm" style="color: var(--bl-amber-600);">Last change by the client ${c.email} &middot; 14 Dec 2026, 14:28 (1&ndash;2&#9733; reviews are never auto-answered)</span>
            </div>
            <div class="grid-3">
              <div class="bl-field"><label class="bl-label">Mode</label><select class="bl-select"><option selected>Auto</option><option>Semi-auto (team approves)</option><option>Manual</option><option>Off</option></select></div>
              <div class="bl-field"><label class="bl-label">Which reviews</label><select class="bl-select"><option selected>3-5 stars</option><option>4-5 stars</option><option>All (skips 1-2★)</option></select></div>
              <div class="bl-field"><label class="bl-label">Tone</label><select class="bl-select"><option>Professional</option><option selected>Friendly</option><option>Formal</option><option>Empathetic</option></select></div>
            </div>
            <div class="grid-2">
              <div class="bl-field"><label class="bl-label">Sign-off name</label><input class="bl-input" value="Ken, Owner" /></div>
              <div class="bl-field"><label class="bl-label">Business name</label><input class="bl-input" value="${c.gbp}" /></div>
            </div>
            <div class="row-between">
              <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Saved auto-reply settings for ${c.name}">Save for client</button>
              <span class="bl-body-sm">&#9656; Change history (2)</span>
            </div>
          </div>
        `;
      }

      if (cState.cpTab === 'Auto-posts') {
        return `
          <div class="stack-md">
            <div class="row-wrap" style="gap: 10px;">
              <span class="bl-badge bl-badge-success">Posts ON &middot; approve each &middot; with photo</span>
              <span class="bl-body-sm">Last change by ${c.email} &middot; 9 Dec 2026, 19:29</span>
            </div>
            <div class="grid-4">
              <div class="bl-field"><label class="bl-label">Status</label><select class="bl-select"><option selected>On</option><option>Off</option></select></div>
              <div class="bl-field"><label class="bl-label">Mode</label><select class="bl-select"><option selected>Approve each post</option><option>Auto-publish</option></select></div>
              <div class="bl-field"><label class="bl-label">Photo</label><select class="bl-select"><option selected>Random client photo</option><option>None</option></select></div>
              <div class="bl-field"><label class="bl-label">How often</label><select class="bl-select"><option selected>Weekly</option><option>Every 3 days</option></select></div>
            </div>
            <div class="bl-field"><label class="bl-label">Topics (comma-separated)</label><input class="bl-input" value="Security and Fire safety best practices" /></div>
            <div style="padding: 14px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);" class="stack-md">
              <div class="row-between"><strong style="font-size: 13px;">Next post &mdash; waiting for approval</strong><button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Published post (local preview)">Publish now</button></div>
              <p class="bl-body-sm" style="margin: 0;">Protecting your commercial property starts with 24/7 ULC fire alarm monitoring and smart HD surveillance across Calgary.</p>
            </div>
            <div class="row-between">
              <span class="bl-body-sm">Client photo library: ${c.photosCount} photo(s)</span>
              <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Saved auto-post settings">Save for client</button>
            </div>
          </div>
        `;
      }

      if (cState.cpTab === 'Routes') {
        const trips = [
          { day: 'Sunday 2026-12-20 · 7 trips · 7 scheduled', time: '09:15', area: 'SE Industrial, Calgary', kw: 'security camera installation calgary', mode: 'Browsing · Drive · 14.2 km', st: 'scheduled' },
          { day: 'Saturday 2026-12-19 · 8 trips · 8 scheduled', time: '11:40', area: 'Beltline, Calgary', kw: 'alarm monitoring calgary', mode: 'Inquiry · Drive · 9.6 km', st: 'scheduled' },
          { day: 'Friday 2026-12-18 · 14 trips · 14 scheduled', time: '14:05', area: 'Chinook, Calgary', kw: 'commercial fire alarm systems', mode: 'Urgent · Drive · 6.8 km', st: 'scheduled' }
        ];
        return `
          <div class="stack-md">
            <div class="row-between" style="flex-wrap: wrap; gap: 10px;">
              <div class="row-wrap" style="gap: 14px;">
                <label class="bl-switch"><input type="checkbox" checked /><strong>Plan routes</strong></label>
                <label class="bl-switch"><input type="checkbox" checked /><span>Show Local Engagement tab</span></label>
              </div>
              <div class="row-wrap" style="gap: 8px;">
                <span class="bl-body-sm">Last 14 days + ahead: <strong>77 scheduled, 110 completed</strong></span>
                <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Re-generated routes (local preview)">&#9889; Re-generate routes</button>
              </div>
            </div>
            <div class="kv-list">
              ${trips.map(t => `
                <div class="kv-row">
                  <div>
                    <div class="bl-body-sm" style="font-size: 11px;">${t.day}</div>
                    <strong>${t.time} &middot; ${t.area}</strong> &mdash; <span class="bl-body-sm">${t.kw}</span>
                  </div>
                  <div class="row-wrap" style="gap: 8px;">
                    <span class="bl-body-sm" style="font-size: 12px;">${t.mode}</span>
                    <span class="bl-badge bl-badge-info">${t.st}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      if (cState.cpTab === 'Pages') {
        const pageDescs = {
          Progress: 'weekly numbers + the team\'s notes',
          Reviews: 'reviews and their auto-reply switch',
          'Google posts': 'auto-posts and drafts',
          'Map rankings': 'shared grid scans, incl. Business Scan maps',
          'AI Visibility': 'shared AI Visibility scans',
          'AI Readiness': 'shared AI Readiness audits',
          'Local Engagement': 'also needs "Show Local Engagement tab" in Routes',
          Photos: 'photos the client sends us',
          Profile: 'the optimisation checklist and score'
        };
        return `
          <div class="stack-md">
            <p class="bl-body-sm">Instant auto-saved per-page visibility toggles for ${c.name}.</p>
            <div class="kv-list">
              ${Object.keys(cState.cpPages).map(pg => `
                <div class="kv-row">
                  <span><strong>${pg}</strong> <span class="bl-body-sm" style="font-size: 12px;">&mdash; ${pageDescs[pg]}</span></span>
                  <div class="row-wrap" style="gap: 8px;">
                    <span class="bl-badge ${cState.cpPages[pg] ? 'bl-badge-success' : 'bl-badge-neutral'}">${cState.cpPages[pg] ? 'On' : 'Off'}</span>
                    <button type="button" class="bl-toggle ${cState.cpPages[pg] ? 'is-on' : ''}" data-cppage="${pg}" aria-label="Toggle ${pg}"></button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        `;
      }

      if (cState.cpTab === 'Weekly notes') {
        const weeks = [
          'Week of 14 Dec – 20 Dec (this week)',
          'Week of 7 Dec – 13 Dec',
          'Week of 30 Nov – 6 Dec',
          'Week of 23 Nov – 29 Nov'
        ];
        return `
          <div class="stack-md">
            <div class="row-between">
              <p class="bl-body-sm" style="margin: 0;">Displayed on the client's Progress tab under each week.</p>
              <div class="row-wrap" style="gap: 8px;">
                ${cState.cpWeeklyDirty ? `<span class="bl-badge bl-badge-warn">Unsaved changes</span>` : ''}
                <button type="button" class="bl-btn bl-btn-primary bl-btn-sm" id="cp-weekly-save">Save notes</button>
              </div>
            </div>
            ${weeks.map((w, wi) => `
              <div class="bl-field">
                <label class="bl-label">${w}</label>
                <textarea class="bl-textarea" data-cp-week-idx="${wi}" style="min-height: 62px;" placeholder="e.g. Updated holiday hours, added 3 service areas, replied to the new 5★ review">${cState.cpWeeklyNotes[wi] || ''}</textarea>
              </div>
            `).join('')}
          </div>
        `;
      }

      // Login & profiles
      return `
        <div class="stack-md">
          <div class="grid-2">
            <div class="bl-field"><label class="bl-label">Client name</label><input class="bl-input" value="${c.name}" /></div>
            <div class="bl-field"><label class="bl-label">Email</label><input class="bl-input" value="${c.email}" /></div>
          </div>
          <div style="padding: 14px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);" class="stack-md">
            <strong style="font-size: 13px;">Linked GBP &amp; SEO project</strong>
            <div class="row-wrap" style="gap: 8px;">
              <span class="bl-badge bl-badge-tint">${c.gbp} &times;</span>
            </div>
            <input class="bl-input" value="${c.seoMissing ? '' : c.seo}" placeholder="Search SEO projects — name, domain, city or #id" />
          </div>
          <div style="padding: 14px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);" class="stack-md">
            <strong style="font-size: 13px;">Login details</strong>
            <div class="kv-row">
              <span class="kv-key">Sign-in URL: <code>https://app.bridgelocal.ai/client</code></span>
              <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Copied sign-in URL">Copy</button>
            </div>
            <div class="kv-row">
              <span class="kv-key">Email: <strong>${c.email}</strong></span>
              <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Copied email">Copy</button>
            </div>
            <div class="row-wrap" style="gap: 8px; margin-top: 4px;">
              <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Generated new password (local preview)">Generate new password</button>
              <input class="bl-input" style="max-width: 220px; height: 32px;" placeholder="or type one (8+ chars)" />
              <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Password updated (local preview)">Set this password</button>
            </div>
          </div>
          <div class="row-between" style="flex-wrap: wrap; gap: 8px;">
            <div class="row-wrap" style="gap: 8px;">
              <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Saved changes for ${c.name}">Save changes</button>
              <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Sent new sign-in link">New sign-in link (password reset)</button>
            </div>
            <div class="row-wrap" style="gap: 8px;">
              <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Switched off access">Switch off access</button>
              <button class="bl-btn bl-btn-ghost bl-btn-sm" style="color: var(--bl-red-600);" data-toast="Delete access (local preview)">Delete access</button>
            </div>
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <section class="row-between" style="align-items: flex-start;">
        <div style="max-width: 720px;">
          <h2 class="bl-h2">Client Portal</h2>
          <p class="bl-body-sm" style="margin-top: 6px;">
            Clients sign in at <code>https://app.bridgelocal.ai/client</code> to see their reviews, photos, profile score and weekly progress. They can send photos &mdash; nothing goes to Google until you approve it here.
          </p>
        </div>
        <div class="row-wrap" style="gap: 8px;">
          <button class="bl-btn bl-btn-outline bl-btn-sm" data-open-client-view="certified" data-client-view-tab="home" data-client-readonly="false">Client sign-in page &nearr;</button>
          <button class="bl-btn bl-btn-primary bl-btn-sm" id="cp-btn-new-login">+ New client login</button>
        </div>
      </section>

      <section class="stack-md">
        ${clients.map(c => {
          const isOpen = cState.cpOpenId === c.id;
          return `
            <div class="bl-card stack-md" style="padding: 20px 22px;">
              <div class="row-between" data-cp-toggle="${c.id}" style="cursor: pointer;">
                <div class="stack-md" style="gap: 6px;">
                  <div class="row-wrap" style="gap: 10px;">
                    <strong style="font-size: 15px;">${c.name}</strong>
                    <span class="bl-body-sm">${c.email}</span>
                    <span class="bl-badge bl-badge-${c.autoTone}">${c.autoReply}</span>
                    ${c.photosCount ? `<span class="bl-badge bl-badge-info">${c.photosCount} new photos</span>` : ''}
                  </div>
                  <div class="bl-body-sm">${c.gbp} &middot; <span style="${c.seoMissing ? 'color: var(--bl-amber-600); font-weight: 500;' : ''}">${c.seo}</span></div>
                  <div class="bl-body-sm" style="font-size: 12px;">Last sign-in ${c.lastSignIn}</div>
                </div>
                <div class="row-wrap" style="gap: 8px;" onclick="event.stopPropagation()">
                  <button class="bl-btn bl-btn-outline bl-btn-sm" data-open-client-view="${c.id}" data-client-view-tab="home">Open client view &nearr;</button>
                  <button class="bl-btn bl-btn-outline bl-btn-sm" style="color: var(--bl-red-600);" data-cp-delete="${c.id}">Delete access</button>
                </div>
              </div>

              ${isOpen ? `
                <div style="border-top: 1px solid var(--border-subtle); padding-top: 14px;" class="stack-md">
                  <nav class="biz-tabs" style="border-top: none; padding-top: 0;">
                    ${cpTabs.map(tb => `
                      <button class="biz-tab-btn ${cState.cpTab === tb ? 'is-active' : ''}" data-cptab="${tb}">${tb}</button>
                    `).join('')}
                  </nav>
                  ${renderSubPanel(c)}
                </div>
              ` : ''}
            </div>
          `;
        }).join('')}
      </section>
    `;

    root.querySelectorAll('[data-cp-toggle]').forEach(el => {
      el.addEventListener('click', () => {
        cState.cpOpenId = cState.cpOpenId === el.dataset.cpToggle ? null : el.dataset.cpToggle;
        renderClientPortal(root, ctx);
      });
    });
    root.querySelectorAll('[data-cptab]').forEach(b => b.addEventListener('click', () => { cState.cpTab = b.dataset.cptab; renderClientPortal(root, ctx); }));
    root.querySelectorAll('[data-cpscan]').forEach(b => b.addEventListener('click', () => { cState.cpScanType = b.dataset.cpscan; renderClientPortal(root, ctx); }));
    root.querySelectorAll('[data-cppage]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.cppage;
      cState.cpPages[k] = !cState.cpPages[k];
      try { localStorage.setItem('bl_cp_pages', JSON.stringify(cState.cpPages)); } catch (_) {}
      ctx.showToast(`${k}: ${cState.cpPages[k] ? 'On' : 'Off'}`);
      renderClientPortal(root, ctx);
    }));
    root.querySelectorAll('[data-open-client-view]').forEach(b => b.addEventListener('click', () => {
      const clientId = b.dataset.openClientView || 'certified';
      const tab = b.dataset.clientViewTab || 'reviews';
      const readOnly = b.dataset.clientReadonly === 'false' ? false : true;
      const previewNum = clientId === 'trademark' ? '4' : '3';
      const url = readOnly
        ? `client.html?preview=${previewNum}#${tab}`
        : `client.html?preview=${previewNum}&mode=client#${tab}`;
      window.open(url, '_blank', 'noopener');
    }));

    const newLoginBtn = document.getElementById('cp-btn-new-login');
    if (newLoginBtn && window.blModal) {
      newLoginBtn.addEventListener('click', () => {
        window.blModal({
          title: 'Create client login',
          confirmText: 'Create login',
          body: `
            <div class="bl-field"><label class="bl-label">Client / Business name</label><input class="bl-input" id="m-cp-name" placeholder="e.g. Aquatech Basement Waterproofing" /></div>
            <div class="bl-field"><label class="bl-label">Client email</label><input class="bl-input" id="m-cp-email" type="email" placeholder="owner@business.ca" /></div>
            <div class="bl-field"><label class="bl-label">Google Business Profile</label><input class="bl-input" id="m-cp-gbp" placeholder="Aquatech Waterproofing Toronto" /></div>
          `,
          onConfirm: bd => {
            const name = (bd.querySelector('#m-cp-name').value || '').trim();
            const email = (bd.querySelector('#m-cp-email').value || '').trim();
            const gbp = (bd.querySelector('#m-cp-gbp').value || '').trim() || name;
            if (!name || !email) { ctx.showToast('Please enter client name and email'); return false; }
            cState.cpClients.push({
              id: 'c_' + Date.now(),
              name, email, gbp,
              seo: 'no SEO project linked', seoMissing: true,
              autoReply: 'Auto-reply on · set by client', autoTone: 'success',
              photosCount: 0, lastSignIn: 'Just created'
            });
            ctx.showToast(`Created login for ${name}`);
            renderClientPortal(root, ctx);
          }
        });
      });
    }

    root.querySelectorAll('[data-cp-delete]').forEach(btn => btn.addEventListener('click', () => {
      const id = btn.dataset.cpDelete;
      const idx = cState.cpClients.findIndex(x => x.id === id);
      if (idx === -1 || !window.blModal) return;
      const target = cState.cpClients[idx];
      window.blModal({
        title: `Delete access for ${target.name}?`,
        body: `<p class="bl-body-sm" style="margin:0;">This revokes portal sign-in for <strong>${target.email}</strong>. You can undo right after.</p>`,
        confirmText: 'Delete access',
        danger: true,
        onConfirm: () => {
          const [removed] = cState.cpClients.splice(idx, 1);
          if (cState.cpOpenId === id) cState.cpOpenId = null;
          renderClientPortal(root, ctx);
          ctx.showToast(`Removed access for ${removed.name}`, () => {
            cState.cpClients.splice(idx, 0, removed);
            renderClientPortal(root, ctx);
          });
        }
      });
    }));

    root.querySelectorAll('[data-cp-photo-action]').forEach(btn => btn.addEventListener('click', () => {
      const act = btn.dataset.cpPhotoAction;
      const pid = btn.dataset.cpPhotoId;
      const idx = cState.cpPendingPhotos.findIndex(p => p.id === pid);
      if (idx === -1) return;
      const [removed] = cState.cpPendingPhotos.splice(idx, 1);
      const cert = cState.cpClients.find(x => x.id === 'certified');
      if (cert && cert.photosCount > 0) cert.photosCount -= 1;
      renderClientPortal(root, ctx);
      ctx.showToast(`${act === 'approve' ? 'Approved & scheduled' : 'Rejected'} ${removed.file}`, () => {
        cState.cpPendingPhotos.splice(idx, 0, removed);
        if (cert) cert.photosCount += 1;
        renderClientPortal(root, ctx);
      });
    }));

    const addKwBtn = document.getElementById('cp-scan-kw-add');
    const addKwInput = document.getElementById('cp-scan-kw-input');
    if (addKwBtn && addKwInput) {
      addKwBtn.addEventListener('click', () => {
        const val = addKwInput.value.trim();
        if (!val) { ctx.showToast('Enter a keyword first'); return; }
        cState.cpScanKeywords.push(val);
        ctx.showToast(`Added "${val}" to next scan`);
        renderClientPortal(root, ctx);
      });
    }
    root.querySelectorAll('[data-cp-kw-remove]').forEach(el => el.addEventListener('click', () => {
      const i = Number(el.dataset.cpKwRemove);
      cState.cpScanKeywords.splice(i, 1);
      renderClientPortal(root, ctx);
    }));

    root.querySelectorAll('[data-cp-week-idx]').forEach(ta => ta.addEventListener('input', () => {
      cState.cpWeeklyNotes[ta.dataset.cpWeekIdx] = ta.value;
      cState.cpWeeklyDirty = true;
    }));
    const saveWeeklyBtn = document.getElementById('cp-weekly-save');
    if (saveWeeklyBtn) {
      saveWeeklyBtn.addEventListener('click', () => {
        cState.cpWeeklyDirty = false;
        ctx.showToast('Weekly notes saved');
        renderClientPortal(root, ctx);
      });
    }
    bindToasts(root, ctx);
  }

  /* ------------------------------------------------------------------------
     2. CHAT (/app/chat)
     ------------------------------------------------------------------------ */
  function renderChat(root, ctx) {
    ctx.setTopbar('Chat · Toppy');
    if (!cState.toppyLottie) cState.toppyLottie = 'Toppy-hello';
    const lottieStates = [
      ['Toppy-hello', 'Hello'],
      ['01-Toppy-typing', 'Typing'],
      ['02-Toppy-listening', 'Listening'],
      ['03-Toppy-searching', 'Searching'],
      ['05-Toppy-got-it', 'Got it'],
      ['06-Toppy-confused', 'Confused'],
      ['07-Toppy-success', 'Success'],
      ['04-Toppy-sleeping', 'Sleeping'],
      ['08-Toppy-goodbye', 'Goodbye']
    ];
    const toppyLottieBox = `<div data-lottie="${cState.toppyLottie}" style="width: 112px; height: 112px; margin: 0 auto;"></div>`;
    const prompts = [
      { text: 'Analyze my business', icon: 'traffic', sub: 'Visibility, reviews & profile health' },
      { text: 'Write a profile description', icon: 'docs', sub: 'SEO-friendly 750-char GBP bio' },
      { text: 'How to improve reviews?', icon: 'star', sub: 'Reply strategy & rating boost' },
      { text: 'Compare my locations', icon: 'presence', sub: 'Top performers vs lagging branches' }
    ];
    const bizCtx = cState.chatBiz || 'All businesses (SEO Kobzza)';

    root.innerHTML = `
      <div class="split-pane">
        <div class="bl-card stack-md" style="padding: 16px;">
          <div class="row-between">
            <span class="bl-caption">Chat History</span>
            <button class="bl-btn bl-btn-accent bl-btn-sm" id="btn-new-chat">+ New Chat</button>
          </div>
          <div class="list-picker">
            <button class="list-picker-item is-active">Analyze my business</button>
            <button class="list-picker-item">London waterproofing audit</button>
            <button class="list-picker-item">Review reply templates</button>
          </div>
        </div>

        <div class="chat-canvas">
          ${cState.chatMessages.length === 0 ? `
            <div style="margin: auto; text-align: center; max-width: 580px; width: 100%; display: flex; flex-direction: column; align-items: center; gap: 12px;">
              <div style="display: flex; align-items: center; justify-content: center;">${toppyLottieBox}</div>
              <span class="bl-badge bl-badge-tint" style="font-size: 11px;">Local SEO Mascot &middot; ${lottieStates.find(s => s[0] === cState.toppyLottie)?.[1] || 'Hello'}</span>
              <h2 class="bl-h3">Hi! I'm Toppy</h2>
              <p class="bl-body-sm">Your BridgeLocal AI guide to the Top 3 on Google Maps &amp; Search. Ask me about any of your businesses.</p>
              <div class="row-wrap" style="gap: 6px; justify-content: center;">
                ${lottieStates.map(([file, lbl]) => `
                  <button type="button" data-toppy-l="${file}" style="border: none; cursor: pointer; padding: 5px 11px; border-radius: 9999px; font-size: 11.5px; font-weight: 600; font-family: var(--font-sans); background: ${cState.toppyLottie === file ? 'var(--bl-ink-900)' : 'var(--bg-surface-subtle)'}; color: ${cState.toppyLottie === file ? '#FFFFFF' : 'var(--text-secondary)'};">${lbl}</button>
                `).join('')}
              </div>
              <div class="grid-2" style="width: 100%; gap: 10px; margin-top: 8px; text-align: left;">
                ${prompts.map(pr => `
                  <button type="button" data-quick-prompt="${pr.text}" style="border: none; background: var(--bg-surface-subtle); border-radius: var(--radius-block); padding: 14px 16px; cursor: pointer; display: flex; align-items: flex-start; gap: 10px; text-align: left; font-family: var(--font-sans); transition: background .15s ease;">
                    <span style="color: var(--bl-purple-600); display: inline-flex; margin-top: 2px;">${window.blIcon(pr.icon, 16)}</span>
                    <span>
                      <strong style="display: block; font-size: 13px; color: var(--text-primary);">${pr.text}</strong>
                      <span class="bl-body-sm" style="font-size: 11.5px;">${pr.sub}</span>
                    </span>
                  </button>
                `).join('')}
              </div>
            </div>
          ` : `
            <div class="chat-messages">
              ${cState.chatMessages.map(m => `<div class="chat-bubble is-${m.role}">${m.text}</div>`).join('')}
              ${cState.chatThinking ? `<div class="chat-bubble is-ai" style="display: inline-flex; align-items: center; gap: 10px;"><div data-lottie="01-Toppy-typing" style="width: 44px; height: 44px; flex-shrink: 0;"></div><span>Toppy is typing...</span></div>` : ''}
            </div>
          `}

          <div class="stack-md" style="gap: 8px; padding-top: 12px; border-top: 1px solid var(--border-subtle);">
            <div class="row-between" style="gap: 8px;">
              <span class="bl-body-sm" style="font-size: 11.5px;">Context:</span>
              <select class="bl-select" id="chat-biz-ctx" style="width: auto; height: 30px; font-size: 12px;">
                <option ${bizCtx === 'All businesses (SEO Kobzza)' ? 'selected' : ''}>All businesses (SEO Kobzza)</option>
                <option ${bizCtx === 'Aquatech Waterproofing Toronto' ? 'selected' : ''}>Aquatech Waterproofing Toronto</option>
                <option ${bizCtx === 'Paramount Moving' ? 'selected' : ''}>Paramount Moving</option>
                <option ${bizCtx === 'Certified Alarms & Surveillance' ? 'selected' : ''}>Certified Alarms & Surveillance</option>
              </select>
            </div>
            <div class="row-wrap" style="gap: 10px;">
              <input id="chat-input" class="bl-input bl-input-pill" style="flex: 1;" type="text" placeholder="Ask Toppy anything about your local SEO..." />
              <button class="bl-btn bl-btn-primary" id="btn-chat-send">Send</button>
            </div>
          </div>
        </div>
      </div>
    `;

    const ctxSel = document.getElementById('chat-biz-ctx');
    if (ctxSel) ctxSel.addEventListener('change', e => { cState.chatBiz = e.target.value; });

    if (!window.__toppyEyeTracker) {
      window.__toppyEyeTracker = true;
      document.addEventListener('mousemove', e => {
        const eyes = document.getElementById('toppy-eyes');
        if (!eyes) return;
        const rect = eyes.getBoundingClientRect();
        const cx = rect.left + rect.width * 0.55;
        const cy = rect.top + rect.height * 0.34;
        const dx = e.clientX - cx;
        const dy = e.clientY - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const scale = Math.min(1, dist / 180);
        const tx = ((dx / dist) * 5.0 * scale).toFixed(2);
        const ty = ((dy / dist) * 3.8 * scale).toFixed(2);
        eyes.style.transform = `translate(${tx}px, ${ty}px)`;
      });
    }
    root.querySelectorAll('[data-toppy-l]').forEach(btn => btn.addEventListener('click', () => {
      cState.toppyLottie = btn.dataset.toppyL;
      renderChat(root, ctx);
    }));

    function sendMsg(text) {
      if (!text.trim()) return;
      cState.chatMessages.push({ role: 'user', text });
      cState.chatThinking = true;
      renderChat(root, ctx);
      setTimeout(() => {
        cState.chatThinking = false;
        cState.chatMessages.push({
          role: 'ai',
          text: `Toppy: For "${text}", your top 3 priority actions are adding LocalBusiness JSON-LD schema, replying to pending 5-star reviews, and publishing 2 geo-tagged posts this week.`
        });
        renderChat(root, ctx);
      }, 650);
    }

    document.getElementById('btn-new-chat').addEventListener('click', () => {
      cState.chatMessages = [];
      renderChat(root, ctx);
    });
    document.getElementById('btn-chat-send').addEventListener('click', () => {
      sendMsg(document.getElementById('chat-input').value);
    });
    document.getElementById('chat-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') sendMsg(e.target.value);
    });
    root.querySelectorAll('[data-quick-prompt]').forEach(btn => {
      btn.addEventListener('click', () => sendMsg(btn.dataset.quickPrompt));
    });
  }

  /* ------------------------------------------------------------------------
     3. CRM -> LEADS (/app/leads — 1:1 Prod Structure + BridgeLocal Style)
     ------------------------------------------------------------------------ */
  function renderLeads(root, ctx) {
    ctx.setTopbar('Leads');
    const stages = [
      { id: 'All', label: 'ALL', count: 40, color: 'var(--text-primary)' },
      { id: 'New', label: 'NEW', count: 40, color: 'var(--bl-blue-500)' },
      { id: 'Contacted', label: 'CONTACTED', count: 0, color: 'var(--bl-purple-500)' },
      { id: 'Qualified', label: 'QUALIFIED', count: 0, color: 'var(--bl-amber-500)' },
      { id: 'Won', label: 'WON', count: 0, color: 'var(--bl-green-600)' },
      { id: 'Lost', label: 'LOST', count: 0, color: 'var(--bl-red-500)' }
    ];

    const allRows = [
      { init: 'R', name: 'Rolando', contact: 'rolando@onewaysairfl.com · +1 5083773333', client: 'Hammertime Roofing Ltd', form: 'Contact Form', source: 'direct', medium: 'none', stage: 'New', val: '—', ago: '2d ago', date: '8 Dec 2026, 01:53' },
      { init: 'T', name: 'Testname', contact: 'fsdiofjdsio@test.com · +1 42342342342', client: 'Quinn Advisory Group', form: 'Contact Form', source: 'direct', medium: 'none', stage: 'New', val: '—', ago: '6d ago', date: '4 Dec 2026, 01:26' },
      { init: 'F', name: 'fsdfds', contact: 'fsdfdsd@fds.sd · +1 42424242', client: 'Quinn Advisory Group', form: 'Contact Form', source: 'direct', medium: 'none', stage: 'New', val: '—', ago: '6d ago', date: '4 Dec 2026, 00:32' },
      { init: 'F', name: 'fjsdio', contact: 'fdsijf@c.com · +1 942049290', client: 'Quinn Advisory Group', form: 'Contact Form', source: 'direct', medium: 'none', stage: 'New', val: '—', ago: '6d ago', date: '4 Dec 2026, 00:31' },
      { init: 'D', name: 'DSQDQ', contact: 'DASDSD@asdasd.com · +380 04738291012', client: 'Quinn Advisory Group', form: 'quiz', source: 'direct', medium: 'none', stage: 'New', val: '—', ago: '6d ago', date: '3 Dec 2026, 18:28' },
      { init: 'RF', name: 'Richard Fleck', contact: 'richard.fleck12@gmail.com · (214) 555-0147', client: 'Hammertime Roofing Ltd', form: 'Contact Form', source: 'direct', medium: 'none', stage: 'New', val: '—', ago: '2 Dec', date: '2 Dec 2026, 06:32' },
      { init: 'A', name: 'Alex', contact: 'ojoja.com@gmail.com · (403) 493-9599', client: 'Hammertime Roofing Ltd', form: 'Contact Form', source: 'direct', medium: 'none', stage: 'New', val: '—', ago: '1 Dec', date: '1 Dec 2026, 19:53' },
      { init: 'CT', name: 'Costa Taber', contact: 'costataber12@gmail.com · 14167375540', client: 'Hammertime Roofing Ltd', form: 'Contact Form', source: 'direct', medium: 'none', stage: 'New', val: '—', ago: '30 Nov', date: '30 Nov 2026, 20:42' },
      { init: 'RB', name: 'Rafiq Buzdar', contact: 'rafiqbuzdar@gmail.com · +18254546722', client: 'Hammertime Roofing Ltd', form: 'Calgary Form', source: 'direct', medium: 'none', stage: 'New', val: '—', ago: '29 Nov', date: '29 Nov 2026, 17:51' }
    ];

    let rows = allRows.filter(r => {
      if (cState.leadsStage !== 'All' && r.stage !== cState.leadsStage) return false;
      if (cState.leadsClient !== 'All clients' && r.client !== cState.leadsClient) return false;
      if (cState.leadsForm !== 'All forms' && r.form !== cState.leadsForm) return false;
      if (cState.leadsAdsFilter === 'From ads (0)') return false;
      if (cState.leadsSearch.trim()) {
        const q = cState.leadsSearch.toLowerCase();
        return r.name.toLowerCase().includes(q) || r.contact.toLowerCase().includes(q) || r.client.toLowerCase().includes(q);
      }
      return true;
    });
    if (cState.leadsSort === 'Name A → Z') rows = [...rows].sort((a, b) => a.name.localeCompare(b.name));
    else if (cState.leadsSort === 'Oldest first') rows = [...rows].reverse();

    const dailyBars = [2,3,1,1, 0,2,1,1,1,1,1, 0,1, 0,0,0,0,1,0, 0,0,0,0,1, 0,1, 0,1,2,1, 0,0,0,2, 0,0,1,1,1,1,1,3, 0,1,0];
    const weekdays = [['Mon', 4], ['Tue', 12], ['Wed', 4], ['Thu', 7], ['Fri', 8], ['Sat', 2], ['Sun', 3]];
    const hours = [2,2,0,0,1,0,1,0,0,0,0,0,1,0,1,2,3,3,4,1,1,1,1,0];

    root.innerHTML = `
      <div class="row-between">
        <div>
          <h2 class="bl-h2">Leads</h2>
          <p class="bl-body-sm" style="margin-top: 4px;">Everyone who filled in one of your forms, and where they came from. &middot; 40 leads, all time</p>
        </div>
        <div class="row-wrap" style="gap: 8px;">
          <div class="bl-segmented">
            <button class="bl-segmented-btn ${(cState.leadsView || 'table') === 'table' ? 'is-active' : ''}" data-lview="table" style="padding: 5px 12px; font-size: 12px;">Table</button>
            <button class="bl-segmented-btn ${cState.leadsView === 'pipeline' ? 'is-active' : ''}" data-lview="pipeline" style="padding: 5px 12px; font-size: 12px;">Pipeline</button>
          </div>
          <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Exported Leads CSV">Export CSV</button>
        </div>
      </div>

      <!-- 6 Stage KPI Cards -->
      <section class="grid-6">
        ${stages.map(s => `
          <div class="bl-kpi-card dash-kpi-card ${cState.leadsStage === s.id ? 'is-selected' : ''}" data-lstage="${s.id}" style="padding: 14px 18px; align-items: flex-start;">
            <div>
              <span class="bl-kpi-label" style="color: ${s.color};">${s.label}</span>
              <div style="font-size: 24px; font-weight: 700; margin-top: 4px;">${s.count}</div>
            </div>
          </div>
        `).join('')}
      </section>

      <!-- Date Range + Hide Chart -->
      <div class="row-between">
        <div class="bl-segmented">
          ${['7 days', '15 days', '30 days', '90 days', 'All time', 'Custom range'].map(d => `
            <button class="bl-segmented-btn ${cState.leadsPeriod === d ? 'is-active' : ''}" data-lper="${d}" style="padding: 5px 12px; font-size: 12px;">${d}</button>
          `).join('')}
        </div>
        <button class="bl-btn bl-btn-ghost bl-btn-sm" id="btn-toggle-leads-chart">${cState.leadsShowChart ? 'Hide chart' : 'Show chart'}</button>
      </div>

      ${cState.leadsShowChart ? `
        <div class="bl-card stack-md">
          <div class="row-wrap" style="gap: 8px; align-items: baseline;">
            <h3 class="bl-h4">When leads arrive</h3>
            <span class="bl-body-sm">40 leads &middot; by day &middot; busiest 9 Oct (3) &middot; most on Tues, around 7pm</span>
          </div>

          <!-- Daily Bar Chart -->
          <div>
            <div style="display: flex; align-items: flex-end; gap: 4px; height: 92px; padding-top: 8px;">
              ${dailyBars.map(v => `
                <div style="flex: 1; height: ${v ? Math.round((v / 3) * 82) : 0}px; border-radius: 4px 4px 0 0; background: ${v === 3 ? 'var(--bl-purple-400)' : 'var(--bl-blue-500)'}; opacity: ${v ? 1 : 0};"></div>
              `).join('')}
            </div>
            <div class="row-between bl-body-sm" style="font-size: 11px; margin-top: 6px; padding-top: 6px; border-top: 1px solid var(--border-subtle);">
              <span>8 Oct</span><span>16 Oct</span><span>24 Oct</span><span>1 Nov</span><span>9 Nov</span><span>17 Nov</span><span>25 Nov</span><span>3 Dec</span>
            </div>
          </div>

          <!-- Weekday & Hour Breakdown -->
          <div class="grid-2" style="gap: 24px;">
            <div class="stack-md" style="gap: 8px;">
              <span class="bl-caption">By weekday</span>
              ${weekdays.map(([day, cnt]) => `
                <div style="display: grid; grid-template-columns: 36px 1fr 24px; align-items: center; gap: 10px; font-size: 12.5px;">
                  <span class="bl-body-sm">${day}</span>
                  <div class="bl-progress" style="height: 8px;"><div class="bl-progress-bar ${cnt === 12 ? '' : 'is-blue'}" style="width: ${Math.round((cnt / 12) * 100)}%;"></div></div>
                  <strong style="text-align: right;">${cnt}</strong>
                </div>
              `).join('')}
            </div>

            <div class="stack-md" style="gap: 8px;">
              <span class="bl-caption">By hour of day</span>
              <div style="display: flex; align-items: flex-end; gap: 4px; height: 96px; padding-top: 12px;">
                ${hours.map(h => `
                  <div style="flex: 1; height: ${h ? Math.round((h / 4) * 76) : 0}px; border-radius: 3px 3px 0 0; background: ${h >= 3 ? 'var(--bl-purple-400)' : 'var(--bl-blue-500)'};"></div>
                `).join('')}
              </div>
              <div class="row-between bl-body-sm" style="font-size: 11px; border-top: 1px solid var(--border-subtle); padding-top: 4px;">
                <span>12am</span><span>6am</span><span>12pm</span><span>6pm</span><span>11pm</span>
              </div>
            </div>
          </div>
        </div>
      ` : ''}

      <!-- Search + Styled Popups + Spam/Ads Pills -->
      <div class="stack-md" style="gap: 10px; position: relative; z-index: 25;">
        <div class="row-between">
          <div class="bl-search-pill" style="flex: 1; max-width: 420px;">
            <span class="bl-search-pill-icon">${window.blIcon('search', 15)}</span>
            <input id="leads-search" type="search" value="${cState.leadsSearch}" placeholder="Search name, email, phone, campaign..." style="height: 38px;" />
          </div>
          <div class="row-wrap" style="gap: 8px;">
            ${renderLeadsDropdown('dd-lclient', cState.leadsClient, ['All clients', 'Hammertime Roofing Ltd', 'Quinn Advisory Group'], 'lclient')}
            ${renderLeadsDropdown('dd-lform', cState.leadsForm, ['All forms', 'Contact Form', 'Calgary Form', 'quiz'], 'lform')}
            ${renderLeadsDropdown('dd-lsort', cState.leadsSort, ['Newest first', 'Oldest first', 'Name A → Z'], 'lsort')}
          </div>
        </div>

        <div class="row-wrap" style="gap: 10px;">
          <button class="bl-chip" data-toast="Spam filter (28 caught)">Spam (28)</button>
          <div class="bl-segmented">
            ${['All leads', 'From ads (0)', 'Not from ads (40)'].map(af => `
              <button class="bl-segmented-btn ${cState.leadsAdsFilter === af ? 'is-active' : ''}" data-lads="${af}" style="padding: 5px 12px; font-size: 12px;">${af}</button>
            `).join('')}
          </div>
        </div>
      </div>

      ${cState.leadsView === 'pipeline' ? `
        <div class="bl-kanban">
          ${['New', 'Contacted', 'Qualified', 'Won'].map(colStage => {
            const colRows = rows.filter(r => r.stage === colStage);
            return `
              <div class="bl-kanban-col">
                <div class="row-between" style="margin-bottom: 4px;">
                  <span class="bl-caption">${colStage}</span>
                  <span class="bl-badge bl-badge-neutral">${colRows.length}</span>
                </div>
                ${colRows.length === 0 ? `<div class="bl-body-sm" style="font-size: 12px; padding: 12px 0;">No leads in ${colStage}</div>` : colRows.map((r, idx) => `
                  <div class="bl-kanban-card" data-open-lead="${allRows.indexOf(r)}">
                    <div class="row-between"><strong>${r.name}</strong><span class="bl-body-sm" style="font-size: 11px;">${r.ago}</span></div>
                    <div class="bl-body-sm" style="font-size: 11.5px;">${r.client}</div>
                    <div class="row-wrap" style="gap: 4px;"><span class="bl-badge bl-badge-tint" style="font-size: 10.5px;">${r.form}</span></div>
                  </div>
                `).join('')}
              </div>
            `;
          }).join('')}
        </div>
      ` : `
      <!-- Leads Table -->
      <div class="bl-table-wrap">
        <table class="bl-table">
          <thead>
            <tr>
              <th style="width: 32px;"><input type="checkbox" aria-label="Select all" /></th>
              <th>Lead</th>
              <th>Client / form</th>
              <th>Source</th>
              <th>Stage</th>
              <th>Value</th>
              <th style="text-align: right;">Received &darr;</th>
            </tr>
          </thead>
          <tbody>
            ${rows.length === 0 ? `
              <tr><td colspan="7" style="text-align: center; padding: 32px;" class="bl-body-sm">No leads match current filters.</td></tr>
            ` : rows.map(r => `
              <tr data-open-lead="${allRows.indexOf(r)}" style="cursor: pointer;">
                <td onclick="event.stopPropagation()"><input type="checkbox" /></td>
                <td>
                  <div class="row-wrap" style="gap: 10px; flex-wrap: nowrap;">
                    <span class="bl-avatar-initials is-purple">${r.init}</span>
                    <div>
                      <strong>${r.name}</strong>
                      <div class="bl-body-sm" style="font-size: 12px;">${r.contact}</div>
                    </div>
                  </div>
                </td>
                <td><strong>${r.client}</strong><div class="bl-body-sm" style="font-size: 12px;">${r.form}</div></td>
                <td><strong style="font-size: 12.5px;">${r.source}</strong><div class="bl-body-sm" style="font-size: 11.5px;">${r.medium}</div></td>
                <td><span class="bl-badge bl-badge-info">${r.stage}</span></td>
                <td>${r.val}</td>
                <td style="text-align: right;"><strong>${r.ago}</strong><div class="bl-body-sm" style="font-size: 11.5px;">${r.date}</div></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
      `}
      ${cState.selectedLead ? `
        <div class="bl-drawer-backdrop" id="lead-drawer-bg">
          <aside class="bl-drawer" role="dialog" aria-label="Lead Details">
            <div class="row-between">
              <div class="row-wrap" style="gap: 10px;">
                <span class="bl-avatar-initials is-purple">${cState.selectedLead.init}</span>
                <div>
                  <h3 class="bl-h4">${cState.selectedLead.name}</h3>
                  <div class="bl-body-sm" style="font-size: 12px;">${cState.selectedLead.date}</div>
                </div>
              </div>
              <button class="bl-btn bl-btn-ghost bl-btn-sm" id="btn-close-lead">&times;</button>
            </div>
            <div class="bl-card stack-md" style="background: var(--bg-surface-subtle); padding: 14px; gap: 8px;">
              <div class="kv-row"><span class="kv-key">Contact</span><span class="kv-val" style="font-size: 12.5px;">${cState.selectedLead.contact}</span></div>
              <div class="kv-row"><span class="kv-key">Client</span><span class="kv-val">${cState.selectedLead.client}</span></div>
              <div class="kv-row"><span class="kv-key">Form</span><span class="kv-val">${cState.selectedLead.form}</span></div>
              <div class="kv-row"><span class="kv-key">Source / Medium</span><span class="kv-val">${cState.selectedLead.source} / ${cState.selectedLead.medium}</span></div>
            </div>
            <div class="bl-field">
              <label class="bl-label">Pipeline Stage</label>
              <div class="bl-chip-group">
                ${['New', 'Contacted', 'Qualified', 'Won', 'Lost'].map(st => `<button class="bl-chip ${cState.selectedLead.stage === st ? 'is-active' : ''}" data-lead-stage-set="${st}">${st}</button>`).join('')}
              </div>
            </div>
            <div class="bl-field">
              <label class="bl-label">Internal Notes</label>
              <textarea class="bl-textarea" placeholder="Add call summary or follow-up reminder..."></textarea>
            </div>
            <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Saved lead note (local preview)">Save note</button>
          </aside>
        </div>
      ` : ''}
    `;

    function renderLeadsDropdown(id, current, options, attr) {
      return `
        <div class="bl-dropdown" id="${id}">
          <button class="bl-dropdown-trigger" type="button">
            <span>${current}</span>
            <span class="bl-dropdown-chevron">${window.blIcon('chevronDown', 13)}</span>
          </button>
          <div class="bl-dropdown-menu">
            ${options.map(opt => `
              <button class="bl-dropdown-item ${current === opt ? 'is-selected' : ''}" type="button" data-${attr}="${opt}">
                <span>${opt}</span>
                ${current === opt ? `<span class="bl-dropdown-check">&#10003;</span>` : ''}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    root.querySelectorAll('[data-lstage]').forEach(btn => btn.addEventListener('click', () => { cState.leadsStage = btn.dataset.lstage; renderLeads(root, ctx); }));
    root.querySelectorAll('[data-lper]').forEach(btn => btn.addEventListener('click', () => { cState.leadsPeriod = btn.dataset.lper; renderLeads(root, ctx); }));
    root.querySelectorAll('[data-lads]').forEach(btn => btn.addEventListener('click', () => { cState.leadsAdsFilter = btn.dataset.lads; renderLeads(root, ctx); }));
    document.getElementById('btn-toggle-leads-chart').addEventListener('click', () => { cState.leadsShowChart = !cState.leadsShowChart; renderLeads(root, ctx); });

    const ls = document.getElementById('leads-search');
    ls.addEventListener('input', e => {
      cState.leadsSearch = e.target.value;
      renderLeads(root, ctx);
      const next = document.getElementById('leads-search');
      if (next) { next.focus(); next.setSelectionRange(next.value.length, next.value.length); }
    });

    root.querySelectorAll('.bl-dropdown-trigger').forEach(trig => {
      trig.addEventListener('click', e => {
        e.stopPropagation();
        const dd = trig.closest('.bl-dropdown');
        const wasOpen = dd.classList.contains('is-open');
        root.querySelectorAll('.bl-dropdown').forEach(d => d.classList.remove('is-open'));
        if (!wasOpen) dd.classList.add('is-open');
      });
    });
    document.addEventListener('click', () => root.querySelectorAll('.bl-dropdown').forEach(d => d.classList.remove('is-open')), { once: true });

    root.querySelectorAll('[data-lclient]').forEach(b => b.addEventListener('click', () => { cState.leadsClient = b.dataset.lclient; renderLeads(root, ctx); }));
    root.querySelectorAll('[data-lform]').forEach(b => b.addEventListener('click', () => { cState.leadsForm = b.dataset.lform; renderLeads(root, ctx); }));
    root.querySelectorAll('[data-lsort]').forEach(b => b.addEventListener('click', () => { cState.leadsSort = b.dataset.lsort; renderLeads(root, ctx); }));
    root.querySelectorAll('[data-lview]').forEach(b => b.addEventListener('click', () => { cState.leadsView = b.dataset.lview; renderLeads(root, ctx); }));
    root.querySelectorAll('[data-open-lead]').forEach(el => el.addEventListener('click', () => { cState.selectedLead = allRows[Number(el.dataset.openLead)]; renderLeads(root, ctx); }));
    const closeLeadBtn = document.getElementById('btn-close-lead');
    if (closeLeadBtn) closeLeadBtn.addEventListener('click', () => { cState.selectedLead = null; renderLeads(root, ctx); });
    const leadDrawerBg = document.getElementById('lead-drawer-bg');
    if (leadDrawerBg) leadDrawerBg.addEventListener('click', e => { if (e.target === leadDrawerBg) { cState.selectedLead = null; renderLeads(root, ctx); } });
    root.querySelectorAll('[data-lead-stage-set]').forEach(b => b.addEventListener('click', () => {
      if (cState.selectedLead) {
        cState.selectedLead.stage = b.dataset.leadStageSet;
        ctx.showToast(`Lead stage updated to ${cState.selectedLead.stage}`);
        renderLeads(root, ctx);
      }
    }));
    bindToasts(root, ctx);
  }

  /* ------------------------------------------------------------------------
     4. CRM -> FORMS (/app/forms — 1:1 Prod Structure + BridgeLocal Style)
     ------------------------------------------------------------------------ */
  function renderForms(root, ctx) {
    ctx.setTopbar('Forms');
    if (!cState.formsFilter) cState.formsFilter = 'All';
    if (!cState.formGroups) {
      cState.formGroups = [
        {
          id: 'aquatech',
          client: 'Aquatech Basement Waterproofing Toronto',
          domain: 'https://aquatechwaterproofing.ca/ · toronto',
          forms: [
            { id: 'f1', title: 'Aquatech test form', slug: '/f/vfohs2bd7kk', status: 'Live', leads: 0, leadsSub: 'Leads', hasNew: false, views: 78, conv: '0%', last: 'No leads yet' }
          ]
        },
        {
          id: 'hammertime',
          client: 'Hammertime Roofing Ltd',
          domain: 'sc-domain:hammertimeroofing.ca · Calgary, CA',
          forms: [
            { id: 'f2', title: 'Quiz Form hammer', slug: '/f/i32r09rxo7u', status: 'Live', leads: 1, leadsSub: '1 new', hasNew: true, views: 5, conv: '20%', last: 'Last lead 14 Oct' },
            { id: 'f3', title: 'Contact Form', slug: '/f/ztou3hemae', status: 'Live', leads: 34, leadsSub: '34 new', hasNew: true, views: 528, conv: '6.4%', last: 'Last lead 2d ago' },
            { id: 'f4', title: 'Saskatoon Form', slug: '/f/eqftzzqajce', status: 'Live', leads: 0, leadsSub: 'Leads', hasNew: false, views: 79, conv: '0%', last: 'No leads yet' },
            { id: 'f5', title: 'Calgary Form', slug: '/f/o8svsdbnyd4', status: 'Live', leads: 1, leadsSub: '1 new', hasNew: true, views: 426, conv: '0.2%', last: 'Last lead 29 Nov' }
          ]
        },
        {
          id: 'kobzza',
          client: 'Kobzza Marketing Agency Inc.',
          domain: 'https://kobzza.com/ · Calgary, CA',
          forms: [
            { id: 'f6', title: 'Test', slug: '/f/ef1w1eaffs1', status: 'Live', leads: 0, leadsSub: 'Leads', hasNew: false, views: 2, conv: '0%', last: 'No leads yet' }
          ]
        }
      ];
    }
    const groups = cState.formGroups;
    const allForms = groups.flatMap(g => g.forms);
    const totalLive = allForms.filter(f => f.status !== 'Paused').length;
    const totalLeads = allForms.reduce((s, f) => s + Number(f.leads || 0), 0);
    const totalViews = allForms.reduce((s, f) => s + Number(f.views || 0), 0);
    const avgConv = totalViews ? ((totalLeads / totalViews) * 100).toFixed(1) + '%' : '0%';

    const q = cState.formsSearch.trim().toLowerCase();
    const visibleGroups = groups
      .map(g => {
        const filteredByStatus = g.forms.filter(f => {
          if (cState.formsFilter === 'With leads') return Number(f.leads) > 0;
          if (cState.formsFilter === 'Zero leads') return Number(f.leads) === 0;
          return true;
        });
        const clientMatch = !q || g.client.toLowerCase().includes(q) || g.domain.toLowerCase().includes(q);
        const matchingForms = clientMatch
          ? filteredByStatus
          : filteredByStatus.filter(f => f.title.toLowerCase().includes(q) || f.slug.toLowerCase().includes(q));
        if (matchingForms.length === 0 && (q || cState.formsFilter !== 'All')) return null;
        return { ...g, forms: matchingForms };
      })
      .filter(Boolean);

    const allCollapsed = visibleGroups.length > 0 && visibleGroups.every(g => cState.formsCollapsed[g.id]);

    root.innerHTML = `
      <div class="row-between" style="align-items: flex-start;">
        <div style="max-width: 720px;">
          <h2 class="bl-h2">Forms</h2>
          <p class="bl-body-sm" style="margin-top: 4px;">
            Build a form here, embed it on a client's site, and every enquiry lands in Leads with the traffic that produced it. Forms are filed under the project they belong to.
          </p>
        </div>
        <button class="bl-btn bl-btn-primary bl-btn-sm" id="btn-new-form-global">+ New form</button>
      </div>

      <section class="grid-4" style="gap: 12px;">
        <div class="bl-card stack-md" style="padding: 14px 16px; gap: 4px;">
          <span class="bl-body-sm" style="font-size: 11.5px;">Active Forms</span>
          <strong style="font-size: 22px;">${totalLive} <span class="bl-body-sm" style="font-size: 12px; font-weight: 500;">/ ${allForms.length} total</span></strong>
        </div>
        <div class="bl-card stack-md" style="padding: 14px 16px; gap: 4px;">
          <span class="bl-body-sm" style="font-size: 11.5px;">Total Leads</span>
          <strong style="font-size: 22px; color: var(--bl-purple-600);">${totalLeads}</strong>
        </div>
        <div class="bl-card stack-md" style="padding: 14px 16px; gap: 4px;">
          <span class="bl-body-sm" style="font-size: 11.5px;">Form Views</span>
          <strong style="font-size: 22px;">${totalViews.toLocaleString()}</strong>
        </div>
        <div class="bl-card stack-md" style="padding: 14px 16px; gap: 4px;">
          <span class="bl-body-sm" style="font-size: 11.5px;">Avg Conversion</span>
          <strong style="font-size: 22px; color: var(--bl-green-600);">${avgConv}</strong>
        </div>
      </section>

      <div class="row-between" style="gap: 12px; flex-wrap: wrap;">
        <div class="bl-search-pill" style="flex: 1; min-width: 240px; max-width: none;">
          <span class="bl-search-pill-icon">${window.blIcon('search', 15)}</span>
          <input id="forms-search" type="search" value="${cState.formsSearch}" placeholder="Search forms, clients, domains..." style="height: 40px;" />
        </div>
        <div class="row-wrap" style="gap: 8px;">
          <div class="bl-segmented">
            ${['All', 'With leads', 'Zero leads'].map(flt => `
              <button class="bl-segmented-btn ${cState.formsFilter === flt ? 'is-active' : ''}" data-forms-filter="${flt}" style="padding: 5px 11px; font-size: 12px;">${flt}</button>
            `).join('')}
          </div>
          <button class="bl-btn bl-btn-outline bl-btn-sm" id="btn-forms-collapse-all">${allCollapsed ? 'Expand all' : 'Collapse all'}</button>
        </div>
      </div>

      ${visibleGroups.length === 0 ? `
        <div class="bl-card bl-empty-state" style="padding: 36px 20px;">
          <div data-lottie="14-Toppy-empty-state" style="width: 88px; height: 88px; margin: 0 auto 6px;"></div>
          <h3 class="bl-h4">No forms match your filter</h3>
          <p class="bl-body-sm">Try clearing the search query or switching back to All forms.</p>
          <button class="bl-btn bl-btn-outline bl-btn-sm" id="btn-forms-reset-filter" style="margin-top: 6px;">Reset filters</button>
        </div>
      ` : `
        <div class="stack-md">
          ${visibleGroups.map(g => {
            const isCollapsed = !!cState.formsCollapsed[g.id];
            const gLive = g.forms.filter(f => f.status !== 'Paused').length;
            const gLeads = g.forms.reduce((s, f) => s + Number(f.leads || 0), 0);
            const gHasNew = g.forms.some(f => f.hasNew);
            return `
              <section class="bl-card stack-md" style="padding: 18px 20px;">
                <div class="row-between">
                  <button type="button" data-toggle-fgrp="${g.id}" style="background: none; border: none; padding: 0; display: flex; align-items: center; gap: 12px; cursor: pointer; text-align: left; font-family: var(--font-sans);">
                    <span style="color: var(--text-muted); transform: rotate(${isCollapsed ? '-90deg' : '0deg'}); transition: transform 200ms var(--ease-out); display: inline-flex;">
                      ${window.blIcon('chevronDown', 14)}
                    </span>
                    <span class="bl-dot ${gLive > 0 ? 'bl-dot-success' : 'bl-dot-warn'}"></span>
                    <div>
                      <div style="font-weight: 700; font-size: 14.5px; color: var(--text-primary);">${g.client}</div>
                      <div class="bl-body-sm" style="font-size: 12px;">${g.domain}</div>
                    </div>
                  </button>

                  <div class="row-wrap" style="gap: 16px;">
                    <div style="text-align: right; font-size: 12px;">
                      <strong style="font-size: 14px;">${gLive}</strong>
                      <div class="bl-body-sm" style="font-size: 11px;">live</div>
                    </div>
                    <div style="text-align: right; font-size: 12px;">
                      <strong style="font-size: 14px; color: ${gHasNew ? 'var(--bl-purple-600)' : 'var(--text-primary)'};">${gLeads}</strong>
                      <div class="bl-body-sm" style="font-size: 11px;">${gHasNew ? `${gLeads} new` : 'leads'}</div>
                    </div>
                    <button class="bl-btn bl-btn-outline bl-btn-sm" data-add-form-grp="${g.id}">+ Form</button>
                  </div>
                </div>

                ${isCollapsed ? '' : `
                  <div class="grid-3">
                    ${g.forms.map(f => `
                      <article style="padding: 16px; border-radius: var(--radius-block); background: var(--bg-surface-subtle); display: flex; flex-direction: column; gap: 12px;">
                        <div class="row-between" style="align-items: flex-start;">
                          <div style="min-width: 0;">
                            <div style="font-weight: 700; font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${f.title}</div>
                            <button type="button" data-copy-slug="${f.slug}" title="Copy form slug" style="background: none; border: none; padding: 0; cursor: pointer; display: inline-flex; align-items: center; gap: 4px; color: var(--text-secondary); font-family: var(--font-mono); font-size: 11.5px;">
                              <span>${f.slug}</span>
                              ${window.blIcon('copy', 11)}
                            </button>
                          </div>
                          <span class="bl-badge ${f.status === 'Paused' ? 'bl-badge-neutral' : 'bl-badge-success'}">${f.status || 'Live'}</span>
                        </div>

                        <div class="row-wrap" style="gap: 18px;">
                          <div>
                            <div style="font-size: 18px; font-weight: 700; color: ${f.hasNew ? 'var(--bl-purple-600)' : 'var(--text-primary)'};">${f.leads}</div>
                            <div class="bl-body-sm" style="font-size: 11px;">${f.leadsSub}</div>
                          </div>
                          <div>
                            <div style="font-size: 18px; font-weight: 700;">${f.views}</div>
                            <div class="bl-body-sm" style="font-size: 11px;">Views</div>
                          </div>
                          <div>
                            <div style="font-size: 18px; font-weight: 700;">${f.conv}</div>
                            <div class="bl-body-sm" style="font-size: 11px;">Converts</div>
                          </div>
                        </div>

                        <div class="bl-body-sm" style="font-size: 11.5px;">${f.last}</div>

                        <div class="row-between" style="gap: 6px; margin-top: auto;">
                          <div class="row-wrap" style="gap: 6px;">
                            <button class="bl-btn bl-btn-accent bl-btn-sm" data-form-edit="${g.id}:${f.id}">Edit</button>
                            <button class="bl-btn bl-btn-outline bl-btn-sm" data-form-embed="${g.id}:${f.id}">Embed</button>
                            <button class="bl-btn bl-btn-outline bl-btn-sm" data-form-dup="${g.id}:${f.id}">Duplicate</button>
                            <button class="bl-btn bl-btn-outline bl-btn-sm" data-form-open="${g.id}:${f.id}">Open &nearr;</button>
                          </div>
                          <button class="icon-btn" title="Delete form" aria-label="Delete form" style="color: var(--bl-red-600); width: 28px; height: 28px;" data-form-del="${g.id}:${f.id}">
                            ${window.blIcon('trash', 13)}
                          </button>
                        </div>
                      </article>
                    `).join('')}
                  </div>
                `}
              </section>
            `;
          }).join('')}
        </div>
      `}
    `;

    const fs = document.getElementById('forms-search');
    fs.addEventListener('input', e => {
      cState.formsSearch = e.target.value;
      renderForms(root, ctx);
      const next = document.getElementById('forms-search');
      if (next) { next.focus(); next.setSelectionRange(next.value.length, next.value.length); }
    });

    root.querySelectorAll('[data-forms-filter]').forEach(btn => btn.addEventListener('click', () => {
      cState.formsFilter = btn.dataset.formsFilter;
      renderForms(root, ctx);
    }));

    const resetBtn = document.getElementById('btn-forms-reset-filter');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        cState.formsSearch = '';
        cState.formsFilter = 'All';
        renderForms(root, ctx);
      });
    }

    const collapseAllBtn = document.getElementById('btn-forms-collapse-all');
    if (collapseAllBtn) {
      collapseAllBtn.addEventListener('click', () => {
        const targetState = !allCollapsed;
        groups.forEach(g => { cState.formsCollapsed[g.id] = targetState; });
        renderForms(root, ctx);
      });
    }

    root.querySelectorAll('[data-toggle-fgrp]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.toggleFgrp;
        cState.formsCollapsed[id] = !cState.formsCollapsed[id];
        renderForms(root, ctx);
      });
    });

    function openCreateFormModal(defaultGroupId) {
      if (!window.blModal) return;
      window.blModal({
        title: 'Create new form',
        confirmText: 'Create form',
        body: `
          <div class="bl-field">
            <label class="bl-label">Project</label>
            <select class="bl-input" id="m-form-grp">
              ${groups.map(g => `<option value="${g.id}" ${g.id === defaultGroupId ? 'selected' : ''}>${g.client}</option>`).join('')}
            </select>
          </div>
          <div class="bl-field">
            <label class="bl-label">Form title</label>
            <input class="bl-input" id="m-form-title" placeholder="e.g. Free Estimate Request" />
          </div>
          <div class="bl-field">
            <label class="bl-label">Form template</label>
            <select class="bl-input" id="m-form-tpl">
              <option>Contact &amp; Quote</option>
              <option>Multi-step Quiz</option>
              <option>Callback Request</option>
            </select>
          </div>
        `,
        onConfirm: bd => {
          const grpId = bd.querySelector('#m-form-grp').value;
          const title = (bd.querySelector('#m-form-title').value || '').trim();
          if (!title) { ctx.showToast('Please enter a form title'); return false; }
          const grp = groups.find(g => g.id === grpId) || groups[0];
          const slug = '/f/' + Math.random().toString(36).slice(2, 11);
          grp.forms.unshift({
            id: 'f_' + Date.now(),
            title,
            slug,
            status: 'Live',
            leads: 0,
            leadsSub: 'Leads',
            hasNew: false,
            views: 0,
            conv: '0%',
            last: 'Created just now'
          });
          cState.formsCollapsed[grp.id] = false;
          ctx.showToast(`Created "${title}"`);
          renderForms(root, ctx);
        }
      });
    }

    const newFormGlobal = document.getElementById('btn-new-form-global');
    if (newFormGlobal) newFormGlobal.addEventListener('click', () => openCreateFormModal(groups[0].id));
    root.querySelectorAll('[data-add-form-grp]').forEach(btn => btn.addEventListener('click', () => openCreateFormModal(btn.dataset.addFormGrp)));

    function findForm(key) {
      const [gid, fid] = key.split(':');
      const g = groups.find(x => x.id === gid);
      const idx = g ? g.forms.findIndex(f => f.id === fid) : -1;
      return { g, f: idx >= 0 ? g.forms[idx] : null, idx };
    }

    root.querySelectorAll('[data-copy-slug]').forEach(btn => btn.addEventListener('click', () => {
      const url = 'https://app.bridgelocal.ai' + btn.dataset.copySlug;
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).catch(() => {});
      ctx.showToast(`Copied ${btn.dataset.copySlug}`);
    }));

    root.querySelectorAll('[data-form-edit]').forEach(btn => btn.addEventListener('click', () => {
      const { f } = findForm(btn.dataset.formEdit);
      if (!f || !window.blModal) return;
      window.blModal({
        title: `Edit form · ${f.title}`,
        confirmText: 'Save changes',
        body: `
          <div class="bl-field"><label class="bl-label">Form title</label><input class="bl-input" id="m-edit-title" value="${f.title}" /></div>
          <div class="bl-field">
            <label class="bl-label">Status</label>
            <select class="bl-input" id="m-edit-status">
              <option value="Live" ${f.status !== 'Paused' ? 'selected' : ''}>Live</option>
              <option value="Paused" ${f.status === 'Paused' ? 'selected' : ''}>Paused</option>
            </select>
          </div>
        `,
        onConfirm: bd => {
          const nextTitle = (bd.querySelector('#m-edit-title').value || '').trim();
          if (!nextTitle) { ctx.showToast('Title cannot be empty'); return false; }
          f.title = nextTitle;
          f.status = bd.querySelector('#m-edit-status').value;
          ctx.showToast('Form updated');
          renderForms(root, ctx);
        }
      });
    }));

    root.querySelectorAll('[data-form-embed]').forEach(btn => btn.addEventListener('click', () => {
      const { f } = findForm(btn.dataset.formEmbed);
      if (!f || !window.blModal) return;
      const snippet = `<script src="https://app.bridgelocal.ai/embed.js" data-form="${f.slug}"></script>`;
      window.blModal({
        title: `Embed · ${f.title}`,
        confirmText: 'Copy snippet',
        body: `
          <p class="bl-body-sm" style="margin: 0;">Paste this snippet before <code>&lt;/body&gt;</code> on the client website:</p>
          <textarea class="bl-textarea" readonly style="font-family: var(--font-mono); font-size: 11.5px; min-height: 76px;">${snippet}</textarea>
        `,
        onConfirm: () => {
          if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(snippet).catch(() => {});
          ctx.showToast('Embed snippet copied');
        }
      });
    }));

    root.querySelectorAll('[data-form-dup]').forEach(btn => btn.addEventListener('click', () => {
      const { g, f, idx } = findForm(btn.dataset.formDup);
      if (!g || !f) return;
      const copy = {
        ...f,
        id: 'f_' + Date.now(),
        title: `${f.title} (Copy)`,
        slug: '/f/' + Math.random().toString(36).slice(2, 11),
        leads: 0, leadsSub: 'Leads', hasNew: false, views: 0, conv: '0%', last: 'Duplicated just now'
      };
      g.forms.splice(idx + 1, 0, copy);
      renderForms(root, ctx);
      ctx.showToast(`Duplicated "${f.title}"`, () => {
        const i = g.forms.findIndex(x => x.id === copy.id);
        if (i >= 0) g.forms.splice(i, 1);
        renderForms(root, ctx);
      });
    }));

    root.querySelectorAll('[data-form-open]').forEach(btn => btn.addEventListener('click', () => {
      const { g, f } = findForm(btn.dataset.formOpen);
      if (!f || !window.blModal) return;
      window.blModal({
        title: `${f.title} — Live Preview`,
        confirmText: 'Submit test lead',
        body: `
          <div class="bl-body-sm" style="margin: 0;">${g.client} · <code>${f.slug}</code></div>
          <div class="bl-field"><label class="bl-label">Your name</label><input class="bl-input" placeholder="Alex Mercer" /></div>
          <div class="bl-field"><label class="bl-label">Phone or email</label><input class="bl-input" placeholder="(403) 555-0192" /></div>
          <div class="bl-field"><label class="bl-label">How can we help?</label><textarea class="bl-textarea" style="min-height: 60px;" placeholder="Describe your project..."></textarea></div>
        `,
        onConfirm: () => {
          f.leads = Number(f.leads || 0) + 1;
          f.views = Number(f.views || 0) + 1;
          f.hasNew = true;
          f.leadsSub = `${f.leads} new`;
          f.conv = ((f.leads / Math.max(1, f.views)) * 100).toFixed(1) + '%';
          f.last = 'Last lead just now';
          ctx.showToast('Test lead submitted');
          renderForms(root, ctx);
        }
      });
    }));

    root.querySelectorAll('[data-form-del]').forEach(btn => btn.addEventListener('click', () => {
      const { g, f, idx } = findForm(btn.dataset.formDel);
      if (!g || !f || !window.blModal) return;
      window.blModal({
        title: `Delete "${f.title}"?`,
        body: `<p class="bl-body-sm" style="margin: 0;">This removes the form from <strong>${g.client}</strong>. Existing leads stay in CRM Leads.</p>`,
        confirmText: 'Delete form',
        danger: true,
        onConfirm: () => {
          const [removed] = g.forms.splice(idx, 1);
          renderForms(root, ctx);
          ctx.showToast(`Deleted "${removed.title}"`, () => {
            g.forms.splice(idx, 0, removed);
            renderForms(root, ctx);
          });
        }
      });
    }));

    bindToasts(root, ctx);
  }

  /* ------------------------------------------------------------------------
     5. CRM -> FORM INSIGHTS (/app/form-insights — 1:1 Prod Structure)
     ------------------------------------------------------------------------ */
  function renderFormInsights(root, ctx) {
    ctx.setTopbar('Form Insights');

    // Dynamic multiplier based on active filters so dropdowns update all metrics live
    const clientFactor = cState.fiClient === 'All clients' ? 1
      : cState.fiClient === 'Hammertime Roofing Ltd' ? 0.88
      : cState.fiClient === 'Aquatech Basement Waterproofing' ? 0.17
      : 0.09;
    const formFactor = cState.fiForm === 'All forms' ? 1
      : cState.fiForm === 'Contact Form' ? 0.58
      : cState.fiForm === 'Calgary Form' ? 0.34
      : 0.08;
    const periodFactor = cState.fiPeriod === 'Last 7 days' ? 0.28
      : cState.fiPeriod === 'Last 30 days' ? 1
      : cState.fiPeriod === 'Last 90 days' ? 2.4
      : 6.8;
    const factor = clientFactor * formFactor * periodFactor;
    const sc = (n, min = 0) => Math.max(min, Math.round(n * factor));

    const saw = sc(455, 1);
    const started = Math.min(saw, sc(38, 0));
    const sent = Math.min(started, sc(25, 0));
    const gaveUp = Math.max(0, started - sent);
    const leads = Math.min(sent, sc(18, 0));
    const spam = sc(28, 0);
    const startPct = saw ? ((started / saw) * 100).toFixed(1) : '0.0';
    const sentOfStartPct = started ? ((sent / started) * 100).toFixed(1) : '0.0';
    const convPct = saw ? ((sent / saw) * 100).toFixed(1) : '0.0';

    const kpis = [
      { l: 'SAW THE FORM', v: saw.toLocaleString(), s: '', c: 'var(--text-primary)' },
      { l: 'STARTED IT', v: String(started), s: `${startPct}% of views`, c: 'var(--text-primary)' },
      { l: 'SENT IT', v: String(sent), s: `${sentOfStartPct}% of starts`, c: 'var(--bl-green-600)' },
      { l: 'CONVERSION', v: `${convPct}%`, s: 'sent ÷ saw', c: 'var(--bl-green-600)' },
      { l: 'GAVE UP', v: String(gaveUp), s: 'started, never sent', c: 'var(--bl-amber-500)' },
      { l: 'LEADS', v: String(leads), s: '', c: 'var(--text-primary)' },
      { l: 'WON', v: '0', s: '0 USD', c: 'var(--bl-green-600)' },
      { l: 'OPEN PIPELINE', v: '0 USD', s: 'value not yet won or lost', c: 'var(--text-primary)' },
      { l: 'SPAM CAUGHT', v: String(spam), s: 'kept out of the counts', c: 'var(--text-muted)' },
      { l: 'TYPICAL FILL TIME', v: '19s', s: `median of ${leads || 1}`, c: 'var(--text-primary)' }
    ];

    const baseOverTime = [
      [12,1],[82,1],[68,0],[10,0],[8,0],[14,0],[46,2],[22,1],[18,1],[10,0],
      [12,0],[14,1],[28,2],[14,0],[10,1],[20,1],[68,1],[48,0],[14,1],[28,1],
      [22,1],[34,1],[76,3],[14,0],[16,1],[48,1],[42,0],[16,0],[10,0],[8,0]
    ];
    const overTime = baseOverTime.map(([vw, ld]) => [
      Math.max(4, Math.min(92, Math.round(vw * Math.min(1.15, Math.max(0.25, factor))))),
      ld > 0 ? Math.max(1, Math.round(ld * Math.min(1.5, Math.max(0.4, factor)))) : 0
    ]);

    const periodBars = (cState.fiLeadPeriodMode === 'Weekly'
      ? [['7–13 Dec', 1], ['30 Nov – 6 Dec', 7], ['23–29 Nov', 4], ['16–22 Nov', 4], ['9–15 Nov', 2]]
      : cState.fiLeadPeriodMode === 'Monthly'
      ? [['Dec 2026', 8], ['Nov 2026', 10]]
      : [['Dec 8', 2], ['Dec 4', 3], ['Dec 2', 1], ['Nov 30', 2]]
    ).map(([lbl, v]) => [lbl, sc(v, 0)]);
    const maxPeriod = Math.max(...periodBars.map(x => x[1]), 1);

    const topPages = [
      ['hammertimeroofing.ca', sc(416, 1)],
      ['app.bridgelocal.ai/f/junurrnesc', sc(7, 0)],
      ['kobzza118.sg-host.com', sc(7, 0)],
      ['app.bridgelocal.ai/f/qg6gtzzq230', sc(6, 0)],
      ['hammertimeroofing.ca/location/calgary', sc(2, 0)],
      ['app.bridgelocal.ai/f/ef1w1eaffs1', sc(2, 0)],
      ['app.bridgelocal.ai/f/i32r09rxo7u', sc(2, 0)],
      ['quinnadvisory.ca', sc(2, 0)],
      ['app.bridgelocal.ai/f/o8svsdbnyd4', sc(1, 0)],
      ['hammertimeroofing.ca/location/saskatoon', sc(1, 0)],
      ['app.bridgelocal.ai/f/eqftzzqajce', sc(1, 0)],
      ['app.bridgelocal.ai/f/ztou3hemae', sc(1, 0)]
    ];
    const visibleTopPages = cState.fiShowAllPages ? topPages : topPages.slice(0, 5);

    const dropOffs = [
      ['Your Name', sc(5, 1)],
      ['What do you need help with?', sc(2, 0)],
      ['Issue', sc(1, 0)],
      ['Email', sc(1, 0)],
      ['Phone', sc(1, 0)],
      ['Anything else we should know?', sc(1, 0)],
      ['Number of Employees', sc(1, 0)]
    ];
    const maxDrop = Math.max(...dropOffs.map(x => x[1]), 1);

    const formBreakdown = [
      { name: 'Contact Form', slug: '/f/ztou3hemae', views: sc(248, 1), starts: sc(22, 1), sent: sc(16, 0) },
      { name: 'Calgary Form', slug: '/f/o8svsdbnyd4', views: sc(142, 1), starts: sc(10, 0), sent: sc(6, 0) },
      { name: 'Quiz Form hammer', slug: '/f/i32r09rxo7u', views: sc(41, 1), starts: sc(5, 0), sent: sc(3, 0) },
      { name: 'Saskatoon Form', slug: '/f/eqftzzqajce', views: sc(24, 1), starts: sc(1, 0), sent: 0 }
    ];

    function renderFiDd(id, cur, opts, attr) {
      return `
        <div class="bl-dropdown" id="${id}">
          <button class="bl-dropdown-trigger" type="button">
            <span>${cur}</span>
            <span class="bl-dropdown-chevron">${window.blIcon('chevronDown', 13)}</span>
          </button>
          <div class="bl-dropdown-menu">
            ${opts.map(o => `
              <button class="bl-dropdown-item ${cur === o ? 'is-selected' : ''}" type="button" data-${attr}="${o}">
                <span>${o}</span>
                ${cur === o ? `<span class="bl-dropdown-check">&#10003;</span>` : ''}
              </button>
            `).join('')}
          </div>
        </div>
      `;
    }

    root.innerHTML = `
      <div class="row-between" style="position: relative; z-index: 25; flex-wrap: wrap; gap: 12px;">
        <div style="max-width: 440px;">
          <h2 class="bl-h2">Form Insights</h2>
          <p class="bl-body-sm" style="margin-top: 4px;">How many people saw each form, how many started it, and how many finished.</p>
        </div>
        <div class="row-wrap" style="gap: 8px;">
          ${renderFiDd('dd-ficlient', cState.fiClient, ['All clients', 'Hammertime Roofing Ltd', 'Aquatech Basement Waterproofing', 'Quinn Advisory Group'], 'ficlient')}
          ${renderFiDd('dd-fiform', cState.fiForm, ['All forms', 'Contact Form', 'Calgary Form', 'Quiz Form hammer'], 'fiform')}
          ${renderFiDd('dd-fiper', cState.fiPeriod, ['Last 7 days', 'Last 30 days', 'Last 90 days', 'Last 12 months'], 'fiper')}
          <button type="button" class="bl-btn bl-btn-outline bl-btn-sm" id="btn-fi-export" style="height: 36px;">
            ${window.blIcon('download', 13)} Export CSV
          </button>
        </div>
      </div>

      <!-- 10 KPI Cards -->
      <div class="grid-5">
        ${kpis.map(k => `
          <div class="bl-kpi-card">
            <span class="bl-kpi-label">${k.l}</span>
            <span style="font-size: 23px; font-weight: 700; color: ${k.c};">${k.v}</span>
            ${k.s ? `<span class="bl-body-sm" style="font-size: 11.5px;">${k.s}</span>` : ''}
          </div>
        `).join('')}
      </div>

      <!-- Funnel -->
      <div class="bl-card stack-md">
        <div class="row-wrap" style="gap: 8px; align-items: baseline;">
          <h3 class="bl-h4">Funnel</h3>
          <span class="bl-body-sm">each step as a share of the one above</span>
        </div>
        <div class="bar-list">
          <div class="bar-row"><div class="bar-row-head"><span>Saw the form</span><strong>${saw}</strong></div><div class="bl-progress"><div class="bl-progress-bar is-blue" style="width: 100%;"></div></div></div>
          <div class="bar-row"><div class="bar-row-head"><span>Started filling it in</span><span><strong>${started}</strong> <span class="bl-body-sm">${startPct}%</span></span></div><div class="bl-progress"><div class="bl-progress-bar" style="width: ${Math.min(100, Number(startPct))}%;"></div></div></div>
          <div class="bar-row"><div class="bar-row-head"><span>Sent it</span><span><strong>${sent}</strong> <span class="bl-body-sm">${sentOfStartPct}% of starts</span></span></div><div class="bl-progress"><div class="bl-progress-bar is-green" style="width: ${Math.min(100, Number(convPct))}%;"></div></div></div>
        </div>
      </div>

      <!-- Over Time (Dual-Scale Bar Chart with Hover Tooltips) -->
      <div class="bl-card stack-md">
        <div class="row-between">
          <div class="row-wrap" style="gap: 8px; align-items: baseline;">
            <h3 class="bl-h4">Over time</h3>
            <span class="bl-body-sm">views against leads, per day</span>
          </div>
          <span class="bl-body-sm" style="font-size: 11.5px;">Hover any bar for daily counts</span>
        </div>
        <div style="display: flex; align-items: flex-end; gap: 4px; height: 108px; padding-top: 8px;">
          ${overTime.map(([vw, ld], idx) => `
            <div title="Day ${idx + 1}: ${vw} views · ${ld} lead${ld === 1 ? '' : 's'}" style="flex: 1; height: 96px; display: flex; flex-direction: column; justify-content: flex-end; gap: 2px; cursor: default;">
              <div style="height: ${vw}px; border-radius: 3px; background: rgba(46, 136, 244, 0.22); position: relative; display: flex; align-items: flex-end;">
                ${ld > 0 ? `<div style="width: 100%; height: ${Math.min(vw, ld * 20)}px; border-radius: 3px; background: var(--bl-green-500);"></div>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
        <div class="row-between bl-body-sm" style="font-size: 11.5px; border-top: 1px solid var(--border-subtle); padding-top: 8px;">
          <div class="row-wrap" style="gap: 14px;">
            <span><span class="bl-dot" style="background: rgba(46, 136, 244, 0.45);"></span> Views</span>
            <span><span class="bl-dot bl-dot-success"></span> Leads</span>
          </div>
          <span>2026-11-10 &middot; 2026-11-25 &middot; 2026-12-10</span>
        </div>
      </div>

      <!-- Leads by Period -->
      <div class="bl-card stack-md">
        <div class="row-between">
          <div class="row-wrap" style="gap: 8px; align-items: baseline;">
            <h3 class="bl-h4">Leads by period</h3>
            <span class="bl-body-sm">every form, period by period</span>
          </div>
          <div class="bl-segmented">
            ${['Weekly', 'Monthly', 'Daily'].map(m => `
              <button class="bl-segmented-btn ${cState.fiLeadPeriodMode === m ? 'is-active' : ''}" data-filpm="${m}" style="padding: 4px 11px; font-size: 12px;">${m}</button>
            `).join('')}
          </div>
        </div>
        <div class="stack-md" style="gap: 8px;">
          ${periodBars.map(([lbl, val]) => `
            <div style="display: grid; grid-template-columns: 110px 1fr 28px; align-items: center; gap: 12px; font-size: 12.5px;">
              <span class="bl-body-sm">${lbl}</span>
              <div class="bl-progress" style="height: 8px;"><div class="bl-progress-bar is-blue" style="width: ${Math.round((val / maxPeriod) * 100)}%;"></div></div>
              <strong style="text-align: right;">${val}</strong>
            </div>
          `).join('')}
        </div>
      </div>

      <!-- 3-Column Row: Where Leads Came From | Top Pages | Devices -->
      <div class="grid-3" style="align-items: start;">
        <div class="bl-card stack-md">
          <div><h3 class="bl-h4">Where the leads came from</h3><p class="bl-body-sm">which channels actually produce leads</p></div>
          <div class="bar-list">
            <div class="bar-row">
              <div class="bar-row-head"><span>direct / none</span><strong>${Math.max(1, Math.round(leads * 0.72))}</strong></div>
              <div class="bl-progress"><div class="bl-progress-bar is-blue" style="width: 72%;"></div></div>
            </div>
            <div class="bar-row">
              <div class="bar-row-head"><span>google / organic</span><strong>${Math.max(0, leads - Math.max(1, Math.round(leads * 0.72)))}</strong></div>
              <div class="bl-progress"><div class="bl-progress-bar is-green" style="width: 28%;"></div></div>
            </div>
          </div>
        </div>

        <div class="bl-card stack-md">
          <div class="row-between">
            <div><h3 class="bl-h4">Top pages</h3><p class="bl-body-sm">pages the form was seen on</p></div>
            <button type="button" class="bl-btn bl-btn-ghost bl-btn-sm" id="btn-fi-toggle-pages" style="font-size: 11.5px;">
              ${cState.fiShowAllPages ? 'Show top 5' : `All ${topPages.length}`}
            </button>
          </div>
          <div class="kv-list" style="gap: 7px;">
            ${visibleTopPages.map(([pg, cnt]) => `
              <div class="kv-row" style="padding-bottom: 7px; font-size: 12.5px;">
                <span class="kv-key" style="color: var(--text-primary); max-width: 210px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${pg}">${pg}</span>
                <span class="kv-val">${cnt}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="bl-card stack-md">
          <div><h3 class="bl-h4">Devices</h3><p class="bl-body-sm">the form was seen on</p></div>
          <div class="bar-list">
            <div class="bar-row"><div class="bar-row-head"><span>desktop</span><strong>${Math.round(saw * 0.73)}</strong></div><div class="bl-progress"><div class="bl-progress-bar is-blue" style="width: 73%;"></div></div></div>
            <div class="bar-row"><div class="bar-row-head"><span>mobile</span><strong>${saw - Math.round(saw * 0.73)}</strong></div><div class="bl-progress"><div class="bl-progress-bar" style="width: 27%;"></div></div></div>
          </div>
        </div>
      </div>

      <!-- Balanced 2-Column Row: Where People Give Up | Form Performance Breakdown -->
      <div class="grid-2" style="align-items: start;">
        <div class="bl-card stack-md">
          <div><h3 class="bl-h4">Where people give up</h3><p class="bl-body-sm">the field people were in when they left</p></div>
          <div class="bar-list" style="gap: 10px;">
            ${dropOffs.map(([fld, cnt]) => `
              <div class="bar-row">
                <div class="bar-row-head" style="font-size: 12.5px;"><span>${fld}</span><strong>${cnt}</strong></div>
                <div class="bl-progress" style="height: 7px;"><div class="bl-progress-bar" style="width: ${Math.round((cnt / maxDrop) * 100)}%; background: var(--bl-amber-500);"></div></div>
              </div>
            `).join('')}
          </div>
          <div style="display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);">
            <div data-lottie="15-Toppy-hint" style="width: 40px; height: 40px; flex-shrink: 0;"></div>
            <p class="bl-body-sm" style="font-size: 11.5px; margin: 0;">The field at the top is the one costing you the most leads. Making it optional, or moving it below the send button's fold, is usually worth more than anything else on this page.</p>
          </div>
        </div>

        <div class="bl-card stack-md">
          <div class="row-between">
            <div><h3 class="bl-h4">Form breakdown</h3><p class="bl-body-sm">performance by individual form</p></div>
            <button type="button" class="bl-btn bl-btn-outline bl-btn-sm" id="btn-fi-open-forms" style="font-size: 11.5px;">Manage forms &rarr;</button>
          </div>
          <div class="table-scroll">
            <table class="bl-table" style="font-size: 12.5px;">
              <thead>
                <tr>
                  <th>Form</th>
                  <th style="text-align: right;">Views</th>
                  <th style="text-align: right;">Starts</th>
                  <th style="text-align: right;">Sent</th>
                  <th style="text-align: right;">Conv.</th>
                </tr>
              </thead>
              <tbody>
                ${formBreakdown.map(fb => {
                  const rate = fb.views ? ((fb.sent / fb.views) * 100).toFixed(1) + '%' : '0%';
                  return `
                    <tr>
                      <td>
                        <div style="font-weight: 600;">${fb.name}</div>
                        <code style="font-size: 11px; color: var(--text-muted);">${fb.slug}</code>
                      </td>
                      <td style="text-align: right;">${fb.views}</td>
                      <td style="text-align: right;">${fb.starts}</td>
                      <td style="text-align: right; font-weight: 600; color: var(--bl-green-600);">${fb.sent}</td>
                      <td style="text-align: right; font-weight: 600;">${rate}</td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Pipeline -->
      <div class="bl-card stack-md">
        <div class="row-wrap" style="gap: 8px; align-items: baseline;">
          <h3 class="bl-h4">Pipeline</h3>
          <span class="bl-body-sm">leads by stage, in this period</span>
        </div>
        <div class="grid-5">
          ${[
            ['NEW', leads, 'var(--bl-blue-50)', 'var(--bl-blue-600)'],
            ['CONTACTED', 0, 'var(--bl-purple-50)', 'var(--bl-purple-600)'],
            ['QUALIFIED', 0, 'var(--bl-amber-50)', 'var(--bl-amber-600)'],
            ['WON', 0, 'var(--bl-green-50)', 'var(--bl-green-700)'],
            ['LOST', 0, 'var(--bg-surface-subtle)', 'var(--bl-red-600)']
          ].map(([st, cnt, bg, col]) => `
            <button type="button" data-jump-leads-stage="${st === 'NEW' ? 'New' : st.charAt(0) + st.slice(1).toLowerCase()}" style="border: none; text-align: left; cursor: pointer; padding: 14px 16px; border-radius: var(--radius-block); background: ${bg}; font-family: var(--font-sans);">
              <span class="bl-kpi-label" style="color: ${col};">${st}</span>
              <div style="font-size: 22px; font-weight: 700; margin-top: 4px; color: var(--text-primary);">${cnt}</div>
            </button>
          `).join('')}
        </div>
      </div>
    `;

    root.querySelectorAll('[data-filpm]').forEach(b => b.addEventListener('click', () => { cState.fiLeadPeriodMode = b.dataset.filpm; renderFormInsights(root, ctx); }));
    const togglePagesBtn = document.getElementById('btn-fi-toggle-pages');
    if (togglePagesBtn) togglePagesBtn.addEventListener('click', () => { cState.fiShowAllPages = !cState.fiShowAllPages; renderFormInsights(root, ctx); });
    const openFormsBtn = document.getElementById('btn-fi-open-forms');
    if (openFormsBtn) openFormsBtn.addEventListener('click', () => { if (window.BL_NAVIGATE) window.BL_NAVIGATE('forms'); });
    const exportBtn = document.getElementById('btn-fi-export');
    if (exportBtn) exportBtn.addEventListener('click', () => ctx.showToast(`Exported Form Insights (${cState.fiClient} · ${cState.fiPeriod})`));
    root.querySelectorAll('.bl-dropdown-trigger').forEach(trig => {
      trig.addEventListener('click', e => {
        e.stopPropagation();
        const dd = trig.closest('.bl-dropdown');
        const wasOpen = dd.classList.contains('is-open');
        root.querySelectorAll('.bl-dropdown').forEach(d => d.classList.remove('is-open'));
        if (!wasOpen) dd.classList.add('is-open');
      });
    });
    document.addEventListener('click', () => root.querySelectorAll('.bl-dropdown').forEach(d => d.classList.remove('is-open')), { once: true });
    root.querySelectorAll('[data-ficlient]').forEach(b => b.addEventListener('click', () => { cState.fiClient = b.dataset.ficlient; renderFormInsights(root, ctx); }));
    root.querySelectorAll('[data-fiform]').forEach(b => b.addEventListener('click', () => { cState.fiForm = b.dataset.fiform; renderFormInsights(root, ctx); }));
    root.querySelectorAll('[data-fiper]').forEach(b => b.addEventListener('click', () => { cState.fiPeriod = b.dataset.fiper; renderFormInsights(root, ctx); }));
    root.querySelectorAll('[data-jump-leads-stage]').forEach(b => b.addEventListener('click', () => {
      cState.leadsStage = b.dataset.jumpLeadsStage;
      if (window.BL_NAVIGATE) window.BL_NAVIGATE('leads');
    }));
  }

  /* ------------------------------------------------------------------------
     6. BUSINESS SCAN (/app/business-scan + Clickable Scan Report Detail)
     ------------------------------------------------------------------------ */
  function renderBusinessScan(root, ctx) {
    if (cState.selectedScan) {
      return renderBusinessScanDetail(root, ctx, cState.selectedScan);
    }

    ctx.setTopbar('Business Scan');
    const scans = [
      { score: 76, color: 'var(--bl-green-500)', name: 'Paramount Moving', meta: 'Mover · Calgary, AB · 8 Dec 2026 · 12 keywords', delta: '▲ 14', rating: '4.9', reviews: '312' },
      { score: 37, color: 'var(--bl-red-500)', name: 'Certified Alarms & Surveillance', meta: 'Suppliers · Calgary · 2 Dec 2026 · 3 scans', delta: '▼ 18', rating: '4.7', reviews: '84' },
      { score: 61, color: 'var(--bl-amber-500)', name: 'Algo Landscaping Inc', meta: 'Services · Calgary · 26 Nov 2026 · 5 keywords', delta: '', rating: '4.8', reviews: '52' },
      { score: 78, color: 'var(--bl-green-500)', name: 'Aquatech Waterproofing Toronto', meta: 'Waterproofing · Toronto · 24 Nov 2026 · 8 keywords', delta: '▲ 9', rating: '4.9', reviews: '312' }
    ];

    const originNodes = [
      { x: 54,  y: 36,  label: 'North' },
      { x: 165, y: 26,  label: 'NW' },
      { x: 285, y: 34,  label: 'NE' },
      { x: 324, y: 108, label: 'East' },
      { x: 294, y: 184, label: 'SE' },
      { x: 178, y: 196, label: 'South' },
      { x: 64,  y: 182, label: 'SW' },
      { x: 34,  y: 110, label: 'West' }
    ];

    root.innerHTML = `
      <section class="bl-card bl-card-dark stack-md" style="padding: 36px 32px; align-items: center; text-align: center;">
        <h2 class="bl-h2" style="color: #FFFFFF;">Scan any business. See exactly where it stands.</h2>
        <p style="color: var(--text-on-dark-muted); max-width: 560px; margin: 0;">
          Instant audit of Google Maps rankings, geo-grid coverage, and AI answer engine citations.
        </p>
        <div class="bl-search-pill" style="max-width: 520px; margin-top: 6px;">
          <span class="bl-search-pill-icon">${window.blIcon('search', 15)}</span>
          <input type="text" placeholder="Business name as it appears on Google..." />
        </div>
        <div class="row-wrap" style="justify-content: center; gap: 10px; margin-top: 4px;">
          <span class="bl-badge bl-badge-accent">AI keyword agent</span>
          <span class="bl-badge bl-badge-dark">Maps geo-grid</span>
          <span class="bl-badge bl-badge-dark">Live Google rankings</span>
          <span class="bl-badge bl-badge-dark">ChatGPT · Gemini · Perplexity · Claude</span>
        </div>
      </section>

      <!-- Multi-Point Local Activity & Top-3 Push Block -->
      <section class="bl-card grid-asymmetric" style="align-items: center; padding: 0; overflow: hidden; background: radial-gradient(62% 110% at 76% 52%, rgba(185, 131, 255, 0.28) 0%, rgba(216, 235, 255, 0.42) 45%, rgba(255, 255, 255, 0) 82%), var(--bg-surface);">
        <div class="stack-md" style="gap: 14px; padding: 32px 20px 32px 34px;">
          <h3 class="bl-h2" style="font-size: 30px; line-height: 1.16; font-weight: 400;">
            From every neighborhood <br /><strong style="font-weight: 700;">straight to your business</strong>
          </h3>
          <p class="bl-body-sm" style="max-width: 470px; font-size: 13.5px; line-height: 1.55;">
            Bridge Local builds real local visibility signals across surrounding city zones &mdash; driving discovery, route requests, and Google Maps rankings straight into the Top 3
          </p>
          <div class="row-wrap" style="gap: 10px; margin-top: 4px;">
            <span style="display: inline-flex; align-items: center; padding: 5px 14px; border-radius: 9999px; background: #C084FC; color: #FFFFFF; border: 1px solid #1E2438; font-size: 12px; font-weight: 600;">8+ City Zones</span>
            <span style="display: inline-flex; align-items: center; padding: 5px 14px; border-radius: 9999px; background: #C084FC; color: #FFFFFF; border: 1px solid #1E2438; font-size: 12px; font-weight: 600;">Top 3 Maps Push</span>
            <span style="display: inline-flex; align-items: center; padding: 5px 14px; border-radius: 9999px; background: #C084FC; color: #FFFFFF; border: 1px solid #1E2438; font-size: 12px; font-weight: 600;">Avg Rank #16.8 &rarr; #1.2</span>
          </div>
        </div>

        <div style="display: flex; align-items: center; justify-content: flex-end; padding: 0;">
          <div data-lottie="Toppy-cars-arrive" role="img" aria-label="Multiple city zones routing to business center" style="width: 100%; max-width: 360px; aspect-ratio: 925 / 910; margin-left: auto;"></div>
        </div>
      </section>

      <div class="row-between">
        <h3 class="bl-h4">Recent scans <span class="bl-body-sm">(8 scans)</span></h3>
      </div>

      <section class="grid-3">
        ${scans.map((s, idx) => `
          <div class="bl-card row-between" data-open-scan="${idx}" style="padding: 18px 20px; align-items: flex-start; cursor: pointer;">
            <div class="row-wrap" style="gap: 14px; flex-wrap: nowrap;">
              <div class="scan-ring" style="background: conic-gradient(${s.color} 0% ${s.score}%, var(--bg-surface-subtle) ${s.score}% 100%);">
                <div class="scan-ring-inner">${s.score}</div>
              </div>
              <div>
                <strong style="font-size: 14px;">${s.name}</strong>
                <div class="bl-body-sm" style="font-size: 12px; margin-top: 4px;">${s.meta}</div>
                ${s.delta ? `<span class="${s.delta.includes('▲') ? 'proj-delta-up' : 'proj-delta-down'}">${s.delta}</span>` : ''}
              </div>
            </div>
            <button class="bl-btn bl-btn-ghost bl-btn-sm" style="padding: 0 8px;" data-toast="Remove scan (local preview)">&times;</button>
          </div>
        `).join('')}
      </section>
    `;
    root.querySelectorAll('[data-open-scan]').forEach(card => {
      card.addEventListener('click', () => {
        cState.selectedScan = scans[Number(card.dataset.openScan)];
        renderBusinessScan(root, ctx);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
    bindToasts(root, ctx);
  }

  function renderBusinessScanDetail(root, ctx, scan) {
    ctx.setTopbar('Business Scan');
    const kws = ['movers calgary', 'moving company calgary', 'local movers near me', 'office movers calgary'];
    const pins = [2,4,6,8,12, 1,2,3,5,9, 1,1,2,4,7, 3,2,1,3,6, 5,4,3,5,11];
    const dirs = [
      { name: 'Google Business Profile', status: 'Listed', tone: 'success', note: 'Verified & active' },
      { name: 'Apple Business Connect', status: 'Listed', tone: 'success', note: 'Synced NAP' },
      { name: 'Yelp', status: 'Not Listed', tone: 'danger', note: 'Missing citation' },
      { name: 'YellowPages.ca', status: 'Not Listed', tone: 'danger', note: 'Missing citation' },
      { name: 'Better Business Bureau', status: 'Needs Fix', tone: 'warning', note: 'Phone mismatch' },
      { name: 'Foursquare', status: 'Not Listed', tone: 'danger', note: 'Missing citation' },
      { name: 'Bing Places', status: 'Listed', tone: 'success', note: 'Synced NAP' }
    ].filter(d => cState.scanDirFilter === 'All' || d.status === cState.scanDirFilter);

    root.innerHTML = `
      <!-- Exact Scan Detail Action Header -->
      <div class="stack-md" style="gap: 10px;">
        <div class="row-between">
          ${window.blBreadcrumbs ? window.blBreadcrumbs([
            { label: 'Business Scan', id: 'btn-scan-back', nav: 'business-scan' },
            { label: scan.name || 'Business' },
            { label: 'Scan Report' }
          ]) : `<button class="back-link" id="btn-scan-back">&larr; All scans</button>`}
          <div class="row-wrap" style="gap: 8px;">
            <span class="bl-body-sm" style="font-size: 12px;">Cost $1.05</span>
            <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Open in Grid Scan">Open in Grid Scan</button>
            <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Print / PDF">Print / PDF</button>
            <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Scan now (local preview)">${window.blIcon('refresh', 13)} Scan now</button>
            <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Make test copy">Make test copy</button>
            <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Make demo copy">Make demo copy</button>
            <button class="bl-btn bl-btn-ghost bl-btn-sm" style="color: var(--bl-red-600);" data-toast="Delete scan (local preview)">Delete</button>
            <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Copied team link">Copy team link</button>
          </div>
        </div>
        <div>
          <button class="bl-btn bl-btn-accent bl-btn-sm" data-toast="Share with client">Share with client</button>
        </div>
      </div>

      <!-- Update Weekly Strip -->
      <div class="bl-card row-between" style="padding: 12px 18px;">
        <div class="row-wrap" style="gap: 12px;">
          <div data-lottie="13-Toppy-report-ready" style="width: 40px; height: 40px; flex-shrink: 0;"></div>
          <label class="bl-switch"><input type="checkbox" /><strong>Update weekly</strong></label>
          <span class="bl-body-sm">Re-scan every week to show the client their progress &middot; Customer value <strong>$1,500</strong> (estimate)</span>
          <button class="bl-btn bl-btn-ghost bl-btn-sm" style="color: var(--bl-purple-600); padding: 0 6px; height: auto;" data-toast="Change customer value">Change</button>
        </div>
      </div>

      <!-- Sticky Section Anchor Pills -->
      <nav class="bl-anchor-nav" aria-label="Scan Sections">
        <button class="bl-anchor-pill" onclick="document.getElementById('scan-sec-score')?.scrollIntoView({behavior:'smooth'})">Score &amp; Blockers</button>
        <button class="bl-anchor-pill" onclick="document.getElementById('scan-sec-maps')?.scrollIntoView({behavior:'smooth'})">Google Maps</button>
        <button class="bl-anchor-pill" onclick="document.getElementById('scan-sec-ai')?.scrollIntoView({behavior:'smooth'})">ChatGPT &amp; AI</button>
        <button class="bl-anchor-pill" onclick="document.getElementById('scan-sec-listings')?.scrollIntoView({behavior:'smooth'})">Listings</button>
        <button class="bl-anchor-pill" onclick="document.getElementById('scan-sec-comp')?.scrollIntoView({behavior:'smooth'})">Competitors</button>
      </nav>

      <!-- Dark Hero Score Banner -->
      <section id="scan-sec-score" class="bl-card bl-card-dark stack-md" style="padding: 26px 28px; background: radial-gradient(circle at 80% 20%, rgba(185,131,255,0.16), transparent 45%), var(--gradient-dark);">
        <div class="row-between">
          <div class="stack-md" style="gap: 14px; flex: 1;">
            <span class="bl-badge" style="align-self: flex-start; background: rgba(255,255,255,0.10); color: #E4E7F0;">
              <span class="bl-dot bl-dot-success"></span>Local visibility report &middot; 10 Dec 2026
            </span>
            <div class="row-wrap" style="gap: 14px;">
              <img src="assets/cover-movers.jpg" alt="${scan.name}" style="width: 56px; height: 56px; object-fit: cover; border-radius: var(--radius-block);" />
              <div>
                <h2 class="bl-h2" style="color: #FFFFFF;">${scan.name}</h2>
                <p style="color: var(--text-on-dark-muted); font-size: 13px; margin: 3px 0 0;">Moving service &middot; 11510 40 St SE, Calgary, AB T2Z 4V6, Canada</p>
                <div style="font-size: 12.5px; margin-top: 4px; color: #E4E7F0;">
                  <span style="color: var(--bl-star);">&#9733;&#9733;&#9733;&#9733;&#9733;</span> <strong>5</strong> &middot; 756 Google reviews
                </div>
              </div>
            </div>
            <div class="grid-4" style="gap: 10px; max-width: 720px;">
              ${[
                ['Google Maps', '78', '/100', 78, 'var(--bl-green-500)'],
                ['Google Search', '100', '/100', 100, 'var(--bl-green-500)'],
                ['AI assistants', '44', '% of answers', 44, 'var(--bl-red-500)'],
                ['Reputation & listings', '72', '/100', 72, 'var(--bl-green-500)']
              ].map(([l, v, suf, pct, col]) => `
                <div style="padding: 12px 14px; border-radius: var(--radius-block); background: rgba(255,255,255,0.06);">
                  <div style="font-size: 11px; color: var(--text-on-dark-muted);">${l}</div>
                  <div style="font-size: 20px; font-weight: 700; color: #FFFFFF; margin: 4px 0 8px;">${v}<span style="font-size: 11.5px; font-weight: 400; color: var(--text-on-dark-muted);">${suf}</span></div>
                  <div style="height: 4px; border-radius: 9999px; background: rgba(255,255,255,0.12); overflow: hidden;">
                    <div style="width: ${pct}%; height: 100%; background: ${col}; border-radius: 9999px;"></div>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="scan-ring" style="width: 124px; height: 124px; background: conic-gradient(var(--bl-green-500) 0% ${scan.score}%, rgba(255,255,255,0.14) ${scan.score}% 100%);">
            <div class="scan-ring-inner" style="width: 96px; height: 96px; background: #111628; color: #FFFFFF; font-size: 32px; flex-direction: column;">
              <span>${scan.score}</span>
              <span style="font-size: 10.5px; color: var(--text-on-dark-muted); font-weight: 500;">Visibility score</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 1. What's holding this business back -->
      <section class="bl-card stack-md">
        <div>
          <h3 class="bl-h4">What's holding this business back</h3>
          <p class="bl-body-sm">12 issues &middot; 5 strengths identified during scan</p>
        </div>
        <div class="grid-2">
          <div class="stack-md" style="gap: 8px;">
            ${[
              ['danger', 'Missing 40+ local directory citations (Yelp, YellowPages, Foursquare)'],
              ['danger', 'Low Top-3 geo-grid coverage on "moving company calgary"'],
              ['warning', 'NAP phone mismatch detected on BBB listing'],
              ['warning', 'No weekly Google Business Profile posts in last 14 days'],
              ['warning', 'Missing LocalBusiness JSON-LD schema on service pages']
            ].map(([tn, msg]) => `
              <div style="padding: 10px 14px; border-radius: var(--radius-block); background: var(--bl-${tn === 'danger' ? 'red' : 'amber'}-50); font-size: 13px; color: var(--text-primary);">
                <span class="bl-dot bl-dot-${tn}" style="margin-right: 8px;"></span>${msg}
              </div>
            `).join('')}
          </div>
          <div class="stack-md" style="gap: 8px;">
            ${[
              'Strong 4.9★ Google rating across 312 customer reviews',
              '100% AI Visibility across ChatGPT & Google Gemini queries',
              'Verified Google Business Profile with complete service hours',
              'Fast website response & mobile-friendly quote form',
              'High keyword relevance on primary city-level search terms'
            ].map(str => `
              <div style="padding: 10px 14px; border-radius: var(--radius-block); background: var(--bl-green-50); font-size: 13px; color: var(--bl-green-700);">
                &#10003; ${str}
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- 2. Where customers see you on Google Maps (Geo-Grid) -->
      <section id="scan-sec-maps" class="bl-card stack-md">
        <div>
          <h3 class="bl-h4">Where customers see you on Google Maps</h3>
          <p class="bl-body-sm">Geo-grid ranking distribution across the city</p>
        </div>
        <div class="bl-chip-group">
          ${kws.map(kw => `<button class="bl-chip ${cState.scanGridKw === kw ? 'is-active' : ''}" data-sgkw="${kw}">${kw}</button>`).join('')}
        </div>
        <div class="grid-asymmetric">
          <div class="footprint-map" style="height: auto; padding: 24px;">
            <div style="display: grid; grid-template-columns: repeat(5, 34px); gap: 10px;">
              ${pins.map(n => `<span class="bl-pin ${n <= 3 ? 'bl-pin-top' : n <= 10 ? 'bl-pin-mid' : 'bl-pin-low'}" style="width: 34px; height: 34px; font-size: 12px;">${n}</span>`).join('')}
            </div>
          </div>
          <div class="stack-md" style="justify-content: center;">
            <div style="padding: 16px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);">
              <span class="bl-kpi-label">Average Rank (${cState.scanGridKw})</span>
              <div style="font-size: 28px; font-weight: 700; color: var(--bl-amber-600); margin-top: 4px;">10.18</div>
            </div>
            <div class="kv-list">
              <div class="kv-row"><span class="kv-key"><span class="bl-dot bl-dot-success"></span> Top 3</span><span class="kv-val">24%</span></div>
              <div class="kv-row"><span class="kv-key"><span class="bl-dot bl-dot-warning"></span> 4–10</span><span class="kv-val">32%</span></div>
              <div class="kv-row"><span class="kv-key"><span class="bl-dot bl-dot-danger"></span> 11–20+</span><span class="kv-val">44%</span></div>
            </div>
          </div>
        </div>
      </section>

      <!-- 3. Do ChatGPT and Gemini know this business? (AI Visibility) -->
      <section id="scan-sec-ai" class="bl-card stack-md">
        <div>
          <h3 class="bl-h4">Do ChatGPT and Gemini know this business?</h3>
          <p class="bl-body-sm">AI engine visibility across local buyer prompts</p>
        </div>
        <div class="grid-4">
          ${[['Overall', '100%'], ['ChatGPT', '100%'], ['Gemini', '100%'], ['Perplexity', '50%']].map(([e, v]) => `
            <div style="padding: 12px 14px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);">
              <span class="bl-kpi-label">${e}</span>
              <div style="font-size: 22px; font-weight: 700; margin-top: 2px;">${v}</div>
            </div>
          `).join('')}
        </div>
        <div class="bl-table-wrap">
          <table class="bl-table">
            <thead><tr><th>Query</th><th>ChatGPT</th><th>Gemini</th><th>Perplexity</th><th>Claude</th></tr></thead>
            <tbody>
              <tr><td><strong>Best moving company in Calgary</strong></td><td><span class="bl-dot bl-dot-success"></span></td><td><span class="bl-dot bl-dot-success"></span></td><td><span class="bl-dot bl-dot-success"></span></td><td><span class="bl-dot bl-dot-danger"></span></td></tr>
              <tr><td><strong>Affordable local movers Calgary</strong></td><td><span class="bl-dot bl-dot-success"></span></td><td><span class="bl-dot bl-dot-success"></span></td><td><span class="bl-dot bl-dot-danger"></span></td><td><span class="bl-dot bl-dot-danger"></span></td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- 4. Where customers can't find this business (Listings) -->
      <section id="scan-sec-listings" class="bl-card stack-md">
        <div class="row-between">
          <div>
            <h3 class="bl-h4">Where customers can't find this business</h3>
            <p class="bl-body-sm">Directory accuracy &amp; missing local citations</p>
          </div>
          <div class="bl-chip-group">
            ${['All', 'Listed', 'Not Listed', 'Needs Fix'].map(f => `
              <button class="bl-chip ${cState.scanDirFilter === f ? 'is-active' : ''}" data-sdf="${f}">${f}</button>
            `).join('')}
          </div>
        </div>
        <div class="bl-table-wrap">
          <table class="bl-table">
            <thead><tr><th>Directory</th><th>Status</th><th>Details</th></tr></thead>
            <tbody>
              ${dirs.map(d => `
                <tr>
                  <td><strong>${d.name}</strong></td>
                  <td><span class="bl-badge bl-badge-${d.tone}">${d.status}</span></td>
                  <td class="bl-body-sm">${d.note}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>

      <!-- 5. Who you're competing against -->
      <section class="bl-card stack-md">
        <div>
          <h3 class="bl-h4">Who you're competing against</h3>
          <p class="bl-body-sm">Top local competitors appearing in the same Google Maps pack</p>
        </div>
        <div class="bar-list">
          ${[
            [scan.name, 88, 'var(--bl-purple-400)'],
            ['My City Movers Calgary', 82, 'var(--bl-green-500)'],
            ['Two Small Men with Big Hearts', 74, 'var(--bl-green-500)'],
            ['Highland Moving & Storage', 63, 'var(--bl-blue-500)'],
            ['AMJ Campbell Calgary', 54, 'var(--bl-blue-500)']
          ].map(([nm, pct, col], i) => `
            <div class="bar-row">
              <div class="bar-row-head"><span><strong>${i + 1}. ${nm}</strong></span><strong>${pct}%</strong></div>
              <div class="bl-progress"><div class="bl-progress-bar" style="width: ${pct}%; background: ${col};"></div></div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- 6. What this costs you every month (Revenue Gap) -->
      <section class="bl-card stack-md">
        <div>
          <h3 class="bl-h4">What this costs you every month</h3>
          <p class="bl-body-sm">Estimated missed clicks &amp; revenue from ranking outside Top 3</p>
        </div>
        <div class="grid-5">
          ${[
            ['Search Volume', '4,400'],
            ['Current Clicks', '380'],
            ['Top-3 Potential', '1,320'],
            ['Missed Leads', '47'],
            ['Est. Monthly Gap', '$10,200/mo']
          ].map(([l, v], i) => `
            <div style="padding: 12px 14px; border-radius: var(--radius-block); background: ${i === 4 ? 'var(--bl-green-50)' : 'var(--bg-surface-subtle)'};">
              <span class="bl-kpi-label">${l}</span>
              <div style="font-size: 20px; font-weight: 700; color: ${i === 4 ? 'var(--bl-green-700)' : 'var(--text-primary)'}; margin-top: 2px;">${v}</div>
            </div>
          `).join('')}
        </div>
        <div class="stacked-bar">
          <div style="width: 18%; background: var(--bl-green-500);"></div>
          <div style="width: 82%; background: var(--bl-red-500);"></div>
        </div>
        <div class="row-between bl-body-sm" style="font-size: 12px;">
          <span><span class="bl-dot bl-dot-success"></span> Captured 18%</span>
          <span><span class="bl-dot bl-dot-danger"></span> Missed Opportunity 82% ($10,200/mo)</span>
        </div>
      </section>

      <!-- 7. Where do your customers search? (Keywords) -->
      <section class="bl-card stack-md">
        <div>
          <h3 class="bl-h4">Where do your customers search?</h3>
          <p class="bl-body-sm">High-intent local search terms &amp; current rank</p>
        </div>
        <div class="bl-table-wrap">
          <table class="bl-table">
            <thead><tr><th>Keyword</th><th>Search Volume</th><th>Monthly Searches</th><th>Rank</th><th>Est. Value</th></tr></thead>
            <tbody>
              ${[
                ['movers calgary', 92, '1,900', '#4', '$4,200/mo'],
                ['moving company calgary', 68, '1,300', '#7', '$3,100/mo'],
                ['local movers near me', 48, '720', '#9', '$1,850/mo'],
                ['office movers calgary', 28, '480', '#12', '$1,050/mo']
              ].map(([kw, pct, vol, rk, val]) => `
                <tr>
                  <td><strong>${kw}</strong></td>
                  <td style="width: 180px;"><div class="bl-progress"><div class="bl-progress-bar is-green" style="width: ${pct}%;"></div></div></td>
                  <td>${vol}</td>
                  <td><span class="bl-rank-pill">${rk}</span></td>
                  <td><strong style="color: var(--bl-green-600);">${val}</strong></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;

    document.getElementById('btn-scan-back').addEventListener('click', () => {
      cState.selectedScan = null;
      renderBusinessScan(root, ctx);
    });
    root.querySelectorAll('[data-sgkw]').forEach(b => b.addEventListener('click', () => { cState.scanGridKw = b.dataset.sgkw; renderBusinessScanDetail(root, ctx, scan); }));
    root.querySelectorAll('[data-sdf]').forEach(b => b.addEventListener('click', () => { cState.scanDirFilter = b.dataset.sdf; renderBusinessScanDetail(root, ctx, scan); }));
    bindToasts(root, ctx);
  }

  /* ------------------------------------------------------------------------
     7. SCHEDULER (/app/scheduler — 1:1 Prod Full-Width Layout + Auto AI)
     ------------------------------------------------------------------------ */
  function renderScheduler(root, ctx) {
    ctx.setTopbar('Scheduler');
    const locs = [
      'Select location',
      'Drain Squad Plumber',
      'Window Seal West',
      'Trademark Kitchen Remodeler Springbank',
      'Classic Basement Waterproofing London',
      'My City Movers | Abbotsford Movers',
      'Aquatech Waterproofing Toronto'
    ];
    const configured = [
      {
        name: 'Drain Squad Plumber',
        meta: 'Every 48h · EN · 39 keywords · Last: 08.12.2026',
        tags: ['drain cleaning etobicoke', 'drain repair etobicoke', 'plumber etobicoke', 'sewer repair etobicoke', 'plumbing repair etobicoke'],
        more: '+34 more'
      },
      {
        name: 'Window Seal West',
        meta: 'Every 168h · EN · 30 keywords · Last: 22.09.2026',
        tags: ['window replacement calgary', 'replacement windows calgary', 'calgary window installation', 'window installer calgary', 'window company calgary'],
        more: '+25 more'
      },
      {
        name: 'Trademark Kitchen Remodeler Springbank',
        meta: 'Every 48h · EN · 26 keywords · Last: 10.12.2026',
        tags: ['kitchen remodel calgary', 'kitchen remodeler calgary', 'kitchen remodelers calgary', 'kitchen remodeling calgary', 'calgary kitchen remodel'],
        more: '+21 more'
      },
      {
        name: 'Classic Basement Waterproofing London',
        meta: 'Every 48h · EN · 40 keywords · Last: 09.12.2026',
        tags: ['basement waterproofing London Ontario', 'basement waterproofing London ON', 'wet basement repair London Ontario', 'leaky basement repair London Ontario', 'basement leak repair London Ontario'],
        more: '+35 more'
      },
      {
        name: 'Trademark Kitchen Renovation Contractors',
        meta: 'Every 48h · EN · 25 keywords · Last: 08.12.2026',
        tags: ['kitchen renovation calgary', 'kitchen renovations calgary', 'calgary kitchen renovations', 'kitchen contractors calgary', 'kitchen renovation contractors calgary'],
        more: '+20 more'
      },
      {
        name: 'Appliance Repair in Burlington',
        meta: 'Every 168h · EN · 44 keywords · Last: 20.10.2026',
        tags: ['appliance repair Burlington', 'appliance repair Burlington Ontario', 'appliance repair near me Burlington', 'same day appliance repair Burlington', 'emergency appliance repair Burlington'],
        more: '+39 more'
      },
      {
        name: 'LeafBuster Gutter Protection',
        meta: 'Every 48h · EN · 25 keywords · Last: 08.12.2026',
        tags: ['gutter cleaning calgary', 'gutter guards calgary', 'eavestrough calgary', 'gutter services calgary', 'gutter cleaning Aspen Woods'],
        more: '+20 more'
      }
    ];

    root.innerHTML = `
      <!-- Top Header Row: Scheduler + Account & Location Selectors -->
      <div class="row-between" style="position: relative; z-index: 25;">
        <div class="row-wrap" style="gap: 14px; flex: 1;">
          <h2 class="bl-h2">Scheduler</h2>
          <select class="bl-select" style="width: auto; height: 36px;">
            <option>SEO Kobzza</option>
            <option>Aquatech Waterproofing</option>
          </select>
          <select class="bl-select" id="sched-top-loc" style="width: auto; min-width: 260px; height: 36px;">
            ${locs.map(l => `<option ${cState.schedulerLoc === l ? 'selected' : ''}>${l}</option>`).join('')}
          </select>
        </div>
      </div>

      <!-- Tabs: Upload | Auto AI | Queue (1018) -->
      <div class="bl-segmented" style="align-self: flex-start;">
        ${['Upload', 'Auto AI', 'Queue (1018)'].map(tb => `
          <button class="bl-segmented-btn ${cState.schedulerTab === tb ? 'is-active' : ''}" data-stab="${tb}" style="padding: 6px 16px; font-size: 13px;">${tb}</button>
        `).join('')}
      </div>

      ${cState.schedulerTab === 'Upload' ? `
        <div class="bl-card stack-md">
          <div class="row-between">
            <span class="bl-caption">Stage Photos or Posts</span>
            <div class="bl-segmented">
              ${['Photo', 'Post'].map(tp => `
                <button class="bl-segmented-btn ${cState.schedulerType === tp ? 'is-active' : ''}" data-stype="${tp}" style="padding: 5px 12px; font-size: 12px;">${tp}</button>
              `).join('')}
            </div>
          </div>
          <div class="dropzone">
            <strong style="font-size: 14px;">Drop ${cState.schedulerType.toLowerCase()}s here to stage for ${cState.schedulerLoc}</strong>
            <span class="bl-body-sm">Nothing staged yet</span>
            <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Choose file (local preview)">Choose file</button>
          </div>
          <div class="row-between">
            <div class="row-wrap" style="gap: 8px;">
              <span class="bl-body-sm" style="font-weight: 600;">Interval</span>
              ${['1 d', '2 d', '3 d', '5 d', '7 d', '14 d'].map(iv => `
                <button class="bl-chip ${cState.schedulerInterval === iv ? 'is-active' : ''}" data-siv="${iv}">${iv}</button>
              `).join('')}
            </div>
            <div class="row-wrap" style="gap: 8px;">
              <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Space them out">Space them out</button>
              <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Add text post">+ Text post</button>
              <button class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Schedule items (local preview)">Schedule</button>
            </div>
          </div>
        </div>
      ` : cState.schedulerTab === 'Auto AI' ? `
        <p class="bl-body-sm" style="margin: 0;">AI auto-generates short posts on a schedule using your keywords and existing posts as style reference.</p>

        <!-- Auto AI Config Card -->
        <div class="bl-card stack-md" style="position: relative; z-index: 20;">
          <div class="grid-asymmetric">
            <select class="bl-select" style="width: 100%; height: 38px;">
              ${locs.map(l => `<option>${l}</option>`).join('')}
            </select>
            <select class="bl-select" style="width: 100%; height: 38px;">
              <option>SEO Kobzza</option>
              <option>Aquatech Waterproofing</option>
            </select>
          </div>

          <div class="bl-field">
            <label class="bl-label">Keywords (one per line)</label>
            <textarea class="bl-textarea" style="min-height: 82px;" placeholder="car repair&#10;oil change&#10;brake service"></textarea>
          </div>

          <div class="row-wrap" style="gap: 18px; align-items: flex-end;">
            <div class="bl-field">
              <label class="bl-label">Generate every</label>
              <select class="bl-select" style="width: auto; height: 36px;">
                <option>72 hours (3 days)</option>
                <option>24 hours (1 day)</option>
                <option>48 hours (2 days)</option>
                <option>120 hours (5 days)</option>
                <option>168 hours (7 days)</option>
              </select>
            </div>
            <div class="bl-field">
              <label class="bl-label">Language</label>
              <select class="bl-select" style="width: auto; height: 36px;">
                <option>English</option>
                <option>Ukrainian</option>
                <option>French</option>
              </select>
            </div>
            <label class="bl-switch" style="height: 36px;">
              <span>Enabled</span>
              <input type="checkbox" checked />
            </label>
          </div>

          <div>
            <button class="bl-btn bl-btn-accent" data-toast="Auto AI config saved (local preview)">Save Config</button>
          </div>
        </div>

        <!-- Configured Locations (40) -->
        <div class="stack-md" style="gap: 10px;">
          <span class="bl-body-sm" style="font-weight: 600;">Configured locations (40)</span>
          ${configured.map(cfg => `
            <div class="bl-card row-between" style="padding: 16px 20px; align-items: center;">
              <div style="display: flex; gap: 14px; align-items: flex-start; flex: 1; min-width: 0;">
                <span class="bl-dot bl-dot-success" style="margin-top: 6px; flex-shrink: 0;"></span>
                <div style="min-width: 0;">
                  <strong style="font-size: 14.5px;">${cfg.name}</strong>
                  <div class="bl-body-sm" style="font-size: 12px; margin-top: 2px;">${cfg.meta}</div>
                  <div class="row-wrap" style="gap: 6px; margin-top: 8px;">
                    ${cfg.tags.slice(0, 3).map(tg => `<span class="bl-badge bl-badge-tint" style="font-size: 11px;">${tg}</span>`).join('')}
                    <span class="bl-body-sm" style="font-size: 11.5px;">${cfg.more}</span>
                  </div>
                </div>
              </div>
              <div class="row-wrap" style="gap: 8px; flex-shrink: 0;">
                <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Generate Now for ${cfg.name} (local preview)">Generate Now</button>
                <button class="bl-btn bl-btn-ghost bl-btn-sm" style="color: var(--bl-red-500); padding: 0 8px;" data-toast="Remove config">&times;</button>
              </div>
            </div>
          `).join('')}
        </div>
      ` : `
        <div class="bl-card stack-md">
          <div class="row-between" style="padding: 12px 16px; border-radius: var(--radius-block); background: var(--bl-red-50);">
            <span style="font-size: 13px; font-weight: 600; color: var(--bl-red-600);">6 failed &middot; GMB Posts API 404</span>
            <button class="bl-btn bl-btn-outline bl-btn-sm" data-toast="Retry all failed (local preview)">Retry all</button>
          </div>
          <div class="row-between">
            <span class="bl-caption">Scheduled Photos &amp; Posts (1,018)</span>
            <div class="bl-chip-group">
              <span class="bl-chip is-active">All</span>
              <span class="bl-chip">Pending</span>
              <span class="bl-chip">Published</span>
              <span class="bl-chip">Failed (6)</span>
            </div>
          </div>
          <div class="stack-md" style="gap: 10px;">
            <span class="bl-body-sm" style="font-weight: 600;">Tue, 21 Apr &middot; 2 items</span>
            ${[
              { loc: 'Classic Basement Waterproofing London', pill: 'POST', excerpt: 'Spring thaw waterproofing inspection — book your free moisture check today.', time: '19:15', status: 'Published' },
              { loc: 'My City Movers | Abbotsford Movers', pill: 'PHOTO', excerpt: 'Scheduled local moving crew asset upload.', time: '14:00', status: 'Published' }
            ].map(q => `
              <div class="row-between" style="padding: 14px 16px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);">
                <div>
                  <div class="row-wrap" style="gap: 8px;">
                    <strong style="font-size: 13.5px;">${q.loc}</strong>
                    <span class="bl-badge bl-badge-info">${q.pill}</span>
                  </div>
                  <div class="bl-body-sm" style="margin-top: 4px;">${q.excerpt}</div>
                </div>
                <div class="row-wrap" style="gap: 10px;">
                  <span class="bl-body-sm">${q.time}</span>
                  <span class="bl-badge bl-badge-success">${q.status}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `}
    `;

    document.getElementById('sched-top-loc').addEventListener('change', e => { cState.schedulerLoc = e.target.value; });
    root.querySelectorAll('[data-stab]').forEach(b => b.addEventListener('click', () => { cState.schedulerTab = b.dataset.stab; renderScheduler(root, ctx); }));
    root.querySelectorAll('[data-stype]').forEach(b => b.addEventListener('click', () => { cState.schedulerType = b.dataset.stype; renderScheduler(root, ctx); }));
    root.querySelectorAll('[data-siv]').forEach(b => b.addEventListener('click', () => { cState.schedulerInterval = b.dataset.siv; renderScheduler(root, ctx); }));
    bindToasts(root, ctx);
  }

  function bindToasts(root, ctx) {
    root.querySelectorAll('[data-toast]').forEach(el => {
      el.addEventListener('click', () => ctx.showToast(el.dataset.toast));
    });
  }

  return {
    renderClientPortal,
    getClientPages: () => cState.cpPages || null,
    openClientAdminTab: (clientId, tabName) => {
      cState.cpOpenId = clientId || 'certified';
      if (tabName) cState.cpTab = tabName;
    },
    renderChat,
    renderLeads,
    renderForms,
    renderFormInsights,
    renderBusinessScan,
    renderScheduler
  };
})();
