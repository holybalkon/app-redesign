/* ==========================================================================
   BridgeLocal Platform Redesign — Interactive SPA Controller
   1:1 Production Structure + BridgeLocal Design System (Borderless 10px)
   ========================================================================== */

(function () {
  const state = {
    view: 'dashboard', // 'dashboard' | 'business'
    lang: 'en',
    theme: 'light',
    filter: 'visible', // 'visible' | 'all' | 'hidden'
    categoryFilter: 'all',
    sortBy: 'default',
    dashLayout: 'grid', // 'grid' | 'list'
    search: '',
    selectedBizId: window.BL_DATA.businesses[0].id,
    activeTab: 'ai',
    balance: 47.51,
    aiAuditPrice: 2.50,
    aiUnlockedByBiz: {},
    aiConfirmRerun: false,
    aiChecklist: {},
    aiAppliedDesc: false,
    aiAppliedReply: false,
    aiLastAnalyzed: 'Dec 11, 2026 · 14:20',
    editingDescription: false,
    showAllAreas: false,
    replyMode: 'Auto',
    replyTone: 'Professional',
    replyStars: 'All',
    reviewsPage: 1,
    reviewsPerPage: 20,
    reviewsFilter: 'all',
    postMode: 'Manual',
    autoPostOpen: false,
    wpStatus: null,
    businesses: JSON.parse(JSON.stringify(window.BL_DATA.businesses)),
    reviews: JSON.parse(JSON.stringify(window.BL_DATA.reviews)),
    media: JSON.parse(JSON.stringify(window.BL_DATA.media)),
    posts: JSON.parse(JSON.stringify(window.BL_DATA.posts))
  };

  const I18N = {
    en: {
      dashboard: 'Dashboard',
      locations: 'LOCATIONS',
      visible: 'VISIBLE',
      hidden: 'HIDDEN',
      tabVisible: 'Visible',
      tabAll: 'All',
      tabHidden: 'Hidden',
      searchPlaceholder: 'Search...',
      back: 'Back',
      hide: 'Hide',
      show: 'Show',
      posts30d: 'POSTS / 30D',
      replies30d: 'REPLIES / 30D',
      tabs: {
        profile: 'Profile',
        reviews: 'Reviews',
        performance: 'Performance',
        keywords: 'Keywords',
        media: 'Media',
        posts: 'Posts',
        ai: 'AI Analysis',
        wordpress: 'WordPress'
      }
    },
    ua: {
      dashboard: 'Дашборд',
      locations: 'ЛОКАЦІЇ',
      visible: 'ВИДИМІ',
      hidden: 'ПРИХОВАНІ',
      tabVisible: 'Видимі',
      tabAll: 'Усі',
      tabHidden: 'Приховані',
      searchPlaceholder: 'Пошук...',
      back: 'Назад',
      hide: 'Приховати',
      show: 'Показати',
      posts30d: 'ПОСТИ / 30Д',
      replies30d: 'ВІДПОВІДІ / 30Д',
      tabs: {
        profile: 'Профіль',
        reviews: 'Відгуки',
        performance: 'Ефективність',
        keywords: 'Ключові слова',
        media: 'Медіа',
        posts: 'Публікації',
        ai: 'AI-аналіз',
        wordpress: 'WordPress'
      }
    }
  };

  const t = () => I18N[state.lang];
  const root = document.getElementById('app-root');
  const topbarTitle = document.getElementById('topbar-title');
  const topbarBadge = document.getElementById('topbar-badge');
  const toastEl = document.getElementById('app-toast');
  let toastTimer = null;

  function showToast(msg, onUndo) {
    toastEl.innerHTML = '';
    const span = document.createElement('span');
    span.textContent = msg;
    toastEl.appendChild(span);
    if (typeof onUndo === 'function') {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bl-toast-undo';
      btn.textContent = 'Undo';
      btn.addEventListener('click', () => {
        toastEl.classList.remove('is-visible');
        onUndo();
      });
      toastEl.appendChild(btn);
    }
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), onUndo ? 4200 : 2400);
  }

  window.blModal = function (opts) {
    const existing = document.getElementById('bl-dynamic-modal');
    if (existing) existing.remove();
    const bd = document.createElement('div');
    bd.id = 'bl-dynamic-modal';
    bd.className = 'bl-modal-backdrop';
    bd.innerHTML = `
      <div class="bl-modal-card" role="dialog" aria-modal="true">
        <div class="row-between">
          <strong style="font-size: 15.5px;">${opts.title || 'Confirm action'}</strong>
          <button type="button" class="icon-btn" data-modal-close style="width: 28px; height: 28px;" aria-label="Close">&times;</button>
        </div>
        <div class="bl-modal-body stack-md" style="gap: 10px;">${opts.body || ''}</div>
        <div class="bl-modal-actions">
          <button type="button" class="bl-btn bl-btn-outline bl-btn-sm" data-modal-close>${opts.cancelText || 'Cancel'}</button>
          <button type="button" class="bl-btn ${opts.danger ? 'bl-btn-outline' : 'bl-btn-primary'} bl-btn-sm" id="bl-modal-confirm" style="${opts.danger ? 'color: var(--bl-red-600);' : ''}">${opts.confirmText || 'Confirm'}</button>
        </div>
      </div>
    `;
    document.body.appendChild(bd);
    requestAnimationFrame(() => bd.classList.add('is-open'));
    const close = () => {
      bd.classList.remove('is-open');
      setTimeout(() => bd.remove(), 160);
    };
    bd.querySelectorAll('[data-modal-close]').forEach(b => b.addEventListener('click', close));
    bd.addEventListener('click', e => { if (e.target === bd) close(); });
    const confirmBtn = bd.querySelector('#bl-modal-confirm');
    if (confirmBtn) {
      confirmBtn.addEventListener('click', () => {
        const keepOpen = opts.onConfirm ? opts.onConfirm(bd, close) === false : false;
        if (!keepOpen) close();
      });
    }
    return bd;
  };

  window.blBreadcrumbs = function (items) {
    return `<nav class="bl-breadcrumbs" aria-label="Breadcrumb">${items.map((it, idx) => {
      const isLast = idx === items.length - 1;
      const sep = idx > 0 ? '<span class="bl-crumb-sep" aria-hidden="true">&rsaquo;</span>' : '';
      if (isLast) return `${sep}<span class="bl-crumb-cur" aria-current="page">${it.label}</span>`;
      const attrs = [
        it.id ? `id="${it.id}"` : '',
        it.nav ? `data-nav="${it.nav}"` : '',
        it.attrs || ''
      ].filter(Boolean).join(' ');
      return `${sep}<button type="button" class="bl-crumb-btn" ${attrs}>${it.label}</button>`;
    }).join('')}</nav>`;
  };

  function getSelectedBiz() {
    const found = state.businesses.find(b => b.id === state.selectedBizId) || state.businesses[0];
    if (!found.profile) {
      found.profile = JSON.parse(JSON.stringify(window.BL_DATA.businesses[0].profile));
      found.profile.primaryCategory = found.category;
    }
    return found;
  }

  function getCounts() {
    const hiddenDelta = state.businesses.filter(b => b.hidden).length - 2;
    const total = window.BL_DATA.totals.locations;
    const hidden = Math.max(0, window.BL_DATA.totals.hidden + hiddenDelta);
    const visible = total - hidden;
    return { total, visible, hidden };
  }

  /* ------------------------------------------------------------------------
     RENDER: DASHBOARD — SEO TEAM COMMAND CENTER (Morning Agency Pulse)
     ------------------------------------------------------------------------ */
  function renderDashboard() {
    const tr = t();
    const isUa = state.lang === 'ua';
    topbarTitle.textContent = tr.dashboard;
    topbarBadge.style.display = 'none';

    if (!state.cmdScope) state.cmdScope = 'agency'; // 'agency' | 'mine'
    if (!state.cmdPeriod) state.cmdPeriod = '30d'; // '7d' | '30d'
    if (!state.cmdTriageFilter) state.cmdTriageFilter = 'all';
    if (!state.cmdMoversMode) state.cmdMoversMode = 'drops'; // 'drops' | 'wins'
    if (!state.cmdResolved) state.cmdResolved = {};

    const isMine = state.cmdScope === 'mine';
    const is7d = state.cmdPeriod === '7d';

    const kpiData = {
      rankTop10: isMine ? (is7d ? '68%' : '67%') : (is7d ? '65%' : '64%'),
      rankDelta: is7d ? '▲1.8%' : '▲4.2%',
      rankSub: isUa
        ? `${isMine ? '41%' : '38%'} у Map Pack Top 3 · ${isMine ? '540' : '1 420'} ключів`
        : `${isMine ? '41%' : '38%'} in Map Pack Top 3 · ${isMine ? '540' : '1,420'} keywords`,
      imprVal: isMine ? (is7d ? '19.4K' : '78.2K') : (is7d ? '46.8K' : '184.6K'),
      imprDelta: is7d ? '▲5.4%' : '▲8.7%',
      imprSub: isUa
        ? `${isMine ? '2 680' : '6 410'} дзвінків і кліків · ${isMine ? '38' : '93'} профілі`
        : `${isMine ? '2,680' : '6,410'} calls & clicks · ${isMine ? '38' : '93'} active profiles`,
      aiVal: isMine ? '46%' : '41%',
      aiDelta: is7d ? '▲2.1%' : '▲6.5%',
      aiSub: isUa
        ? 'Згадки в ChatGPT, Perplexity та Google AIO'
        : 'Cited in ChatGPT, Perplexity & Google AIO',
      leadsVal: isMine ? (is7d ? '34' : '138') : (is7d ? '79' : '312'),
      leadsDelta: is7d ? '▲11.2%' : '▲14.1%',
      leadsUncontacted: isMine ? 5 : 14,
      ratingVal: isMine ? '4.89' : '4.86',
      unansweredTotal: isMine ? 21 : 55,
      newReviews: isMine ? (is7d ? 16 : 62) : (is7d ? 38 : 148),
      negReviews: isMine ? 1 : 3
    };

    const triageItems = [
      {
        id: 'tr-unverified',
        cat: 'critical',
        mine: true,
        severity: 'is-critical',
        tag: 'GBP · VERIFICATION',
        client: 'Best Solution Plumbing & Drain',
        desc: isUa
          ? 'Профіль у Mississauga втратив верифікацію (3 невдалі дзвінки — не показується на Картах)'
          : 'Mississauga profile unverified (3 failed call checks — hidden from Google Maps)',
        cta: isUa ? 'Перевірити →' : 'Verify →',
        nav: () => window.BL_NAVIGATE('business', { bizId: 'best-solution-plumbing', tab: 'profile' })
      },
      {
        id: 'tr-sched-err',
        cat: 'critical',
        mine: true,
        severity: 'is-critical',
        tag: 'SCHEDULER · API',
        client: 'My City Movers | Abbotsford',
        desc: isUa
          ? '2 заплановані Google-пости не опублікувались (помилка токена GMB Posts API)'
          : '2 scheduled Google Posts failed in queue (GMB Posts API token refresh needed)',
        cta: isUa ? 'Черга →' : 'Fix Queue →',
        nav: () => window.BL_NAVIGATE('scheduler')
      },
      {
        id: 'tr-listings',
        cat: 'critical',
        mine: false,
        severity: 'is-critical',
        tag: 'LISTINGS · NAP',
        client: 'Classic Basement Waterproofing',
        desc: isUa
          ? '5 каталогів розсинхронізовані (розбіжність номера телефону у філії London)'
          : '5 directory listings out of sync (phone NAP mismatch on London entity)',
        cta: isUa ? 'Синхр. (5) →' : 'Sync (5) →',
        nav: () => window.BL_NAVIGATE('listings')
      },
      {
        id: 'tr-neg-rev',
        cat: 'reviews',
        mine: true,
        severity: 'is-warning',
        tag: isUa ? 'ВІДГУК · 2★' : 'REVIEWS · 2★ ALERT',
        client: 'Quality Appliance Repair Calgary',
        desc: isUa
          ? 'Новий відгук 2★ чекає відповіді 31 год + ще 2 нові відгуки в черзі'
          : 'New 2★ review waiting 31h without owner response + 2 pending reviews',
        cta: isUa ? 'Відповісти →' : 'Reply AI →',
        nav: () => window.BL_NAVIGATE('business', { bizId: 'quality-appliance-repair', tab: 'reviews' })
      },
      {
        id: 'tr-sla-rev',
        cat: 'reviews',
        mine: true,
        severity: 'is-warning',
        tag: 'REVIEWS · SLA >48H',
        client: 'Aquatech Basement Waterproofing',
        desc: isUa
          ? '15 відгуків без відповіді у філіях Etobicoke та Hamilton (понад 48 годин)'
          : '15 unanswered reviews across Etobicoke & Hamilton branches (>48h SLA)',
        cta: isUa ? 'Закрити 15 →' : 'Clear 15 →',
        nav: () => window.BL_NAVIGATE('project-detail', { projId: 'aquatech-basement-waterproofing', projTab: 'reviews' })
      },
      {
        id: 'tr-drop-beyond',
        cat: 'drops',
        mine: false,
        severity: 'is-warning',
        tag: 'SEO DROP · CALLS',
        client: 'Beyond Group Exteriors',
        desc: isUa
          ? 'Покази GBP ▼9.9%, а дзвінки у філії Roofing впали на 34% до попереднього періоду'
          : 'GBP impressions ▼9.9% and Roofing branch phone calls dropped 34% vs prior period',
        cta: isUa ? 'Аналіз →' : 'Inspect →',
        nav: () => window.BL_NAVIGATE('project-detail', { projId: 'beyond-group', projTab: 'overview' })
      },
      {
        id: 'tr-drop-kw',
        cat: 'drops',
        mine: true,
        severity: 'is-info',
        tag: 'KEYWORDS · TOP 3',
        client: 'Canadian Choice Windows & Doors',
        desc: isUa
          ? '4 комерційні ключі випали з Top 3 на позиції #5–#7 у Vaughan та Surrey'
          : '4 money keywords slipped out of Top 3 to positions #5–#7 in Vaughan & Surrey',
        cta: isUa ? 'Ключі →' : 'Keywords →',
        nav: () => window.BL_NAVIGATE('keyword-tracking')
      },
      {
        id: 'tr-portal-photos',
        cat: 'portal',
        mine: false,
        severity: 'is-info',
        tag: 'CLIENT PORTAL',
        client: 'Certified Alarms & Surveillance',
        desc: isUa
          ? 'Клієнт завантажив 6 нових фото з об’єктів — очікують модерації в розклад'
          : 'Client uploaded 6 job-site photos awaiting team approval to schedule',
        cta: isUa ? 'Модерація (6) →' : 'Approve (6) →',
        nav: () => window.BL_NAVIGATE('client-portal')
      }
    ];

    const scopedTriage = isMine ? triageItems.filter(x => x.mine) : triageItems;
    const openTriageCount = scopedTriage.filter(x => !state.cmdResolved[x.id]).length;
    const catCounts = {
      all: scopedTriage.length,
      critical: scopedTriage.filter(x => x.cat === 'critical').length,
      reviews: scopedTriage.filter(x => x.cat === 'reviews').length,
      drops: scopedTriage.filter(x => x.cat === 'drops').length,
      portal: scopedTriage.filter(x => x.cat === 'portal').length
    };
    const visibleTriage = state.cmdTriageFilter === 'all'
      ? scopedTriage
      : scopedTriage.filter(x => x.cat === state.cmdTriageFilter);

    const moversDrops = [
      { id: 'beyond-group', initial: 'B', name: 'Beyond Group Exteriors', meta: isUa ? '3 локації · Дзвінки філії Roofing ▼34%' : '3 locations · Roofing branch calls ▼34%', badge: '▼9.9%', tone: 'proj-delta-down', spark: '2,7 14,9 26,8 38,14 50,15 64,18', col: '#EF4444' },
      { id: 'aquatech-basement-waterproofing', initial: 'A', name: 'Aquatech Basement Waterproofing', meta: isUa ? '12 локацій · Просіли Hamilton і Kawartha' : '12 locations · Hamilton & Kawartha impressions dip', badge: '▼6.5%', tone: 'proj-delta-down', spark: '2,8 14,10 26,9 38,13 50,12 64,16', col: '#EF4444' },
      { id: 'good-tire-group', initial: 'G', name: 'Good Tire & Auto Service', meta: isUa ? '3 локації · Порожня черга постів + 4 відгуки' : '3 locations · Empty post queue + 4 unanswered', badge: '▼11.2%', tone: 'proj-delta-down', spark: '2,9 14,11 26,12 38,15 50,16 64,18', col: '#EF4444' },
      { id: 'best-solution-plumbing', initial: 'B', name: 'Best Solution Plumbing & Drain', meta: isUa ? '2 локації · Неверифікований профіль Mississauga' : '2 locations · Unverified Mississauga GBP profile', badge: '▼4.8%', tone: 'proj-delta-down', spark: '2,11 14,12 26,11 38,14 50,15 64,16', col: '#F59E0B' }
    ];

    const moversWins = [
      { id: 'encounter-studios', initial: 'E', name: 'Encounter Studios', meta: isUa ? 'North York · +6 ключів у Top 3 Google' : 'North York · +6 money keywords entered Top 3', badge: '▲36.0%', tone: 'proj-delta-up', spark: '2,18 14,15 26,14 38,10 50,8 64,5', col: '#22C55E' },
      { id: 'cirrus-psychology', initial: 'C', name: 'Cirrus Psychology Group', meta: isUa ? '2 локації · Ріст переходів на сайт і маршрутів' : '2 locations · Website clicks & map routes surge', badge: '▲24.4%', tone: 'proj-delta-up', spark: '2,18 14,16 26,15 38,9 50,8 64,6', col: '#22C55E' },
      { id: 'quality-appliance', initial: 'Q', name: 'Quality Appliance Repair', meta: isUa ? '4 локації · +22 органічні ліди за місяць' : '4 locations · +22 organic leads & map pack lift', badge: '▲14.3%', tone: 'proj-delta-up', spark: '2,17 14,15 26,12 38,11 50,8 64,6', col: '#22C55E' },
      { id: 'canadian-choice', initial: 'C', name: 'Canadian Choice Windows & Doors', meta: isUa ? '10 локацій · 14.2K показів та AI-цитування' : '10 locations · 14.2K impressions & AI citations', badge: '▲11.4%', tone: 'proj-delta-up', spark: '2,16 14,13 26,14 38,9 50,8 64,6', col: '#2E88F4' }
    ];

    const activeMovers = state.cmdMoversMode === 'drops' ? moversDrops : moversWins;

    const rankBuckets = isMine
      ? [
          { label: 'Top 1–3', pct: 41, kw: 221, delta: '+16', col: '#22C55E', cls: 'proj-delta-up' },
          { label: 'Pos 4–10', pct: 26, kw: 140, delta: '+9', col: '#2E88F4', cls: 'proj-delta-up' },
          { label: 'Pos 11–20', pct: 19, kw: 103, delta: '-6', col: '#F59E0B', cls: 'proj-delta-flat' },
          { label: 'Pos 21+', pct: 14, kw: 76, delta: '-19', col: '#EF4444', cls: 'proj-delta-up' }
        ]
      : [
          { label: 'Top 1–3', pct: 38, kw: 540, delta: '+34', col: '#22C55E', cls: 'proj-delta-up' },
          { label: 'Pos 4–10', pct: 26, kw: 369, delta: '+19', col: '#2E88F4', cls: 'proj-delta-up' },
          { label: 'Pos 11–20', pct: 21, kw: 298, delta: '-14', col: '#F59E0B', cls: 'proj-delta-flat' },
          { label: 'Pos 21+', pct: 15, kw: 213, delta: '-39', col: '#EF4444', cls: 'proj-delta-up' }
        ];

    root.innerHTML = `
      <!-- LAYER 0: Command Center Header & Agency/Personal Scope Controls -->
      <section class="cmd-header">
        <div>
          <div class="cmd-eyebrow">
            <span class="cmd-pulse-dot"></span>
            <span>${isUa ? 'РАНКОВИЙ ПУЛЬС SEO-КОМАНДИ · ОНОВЛЕНО ЩОЙНО' : 'MORNING SEO PULSE · LIVE TEAM BRIEFING'}</span>
          </div>
          <h2 class="bl-h2">${isUa ? 'Командний центр SEO' : 'SEO Command Center'}</h2>
          <p class="bl-body-sm" style="margin-top: 4px;">
            ${isUa
              ? `${isMine ? '12 ваших проєктів (38 активних локацій)' : '31 клієнтський проєкт (93 активні локації)'} &middot; <strong>${openTriageCount} сигналів</strong> потребують уваги сьогодні.`
              : `${isMine ? '12 assigned projects (38 active locations)' : '31 client projects (93 active locations)'} &middot; <strong>${openTriageCount} items</strong> need team attention today.`}
          </p>
        </div>

        <div class="row-wrap" style="gap: 8px;">
          <div class="bl-segmented" role="group" aria-label="Team Scope">
            <button class="bl-segmented-btn ${state.cmdScope === 'agency' ? 'is-active' : ''}" data-cmd-scope="agency" style="padding: 6px 13px; font-size: 12px;">
              ${isUa ? 'Уся агенція (31)' : 'All Agency (31)'}
            </button>
            <button class="bl-segmented-btn ${state.cmdScope === 'mine' ? 'is-active' : ''}" data-cmd-scope="mine" style="padding: 6px 13px; font-size: 12px;">
              ${isUa ? 'Мої проєкти (12)' : 'My Projects (12)'}
            </button>
          </div>

          <div class="bl-segmented" role="group" aria-label="Period">
            <button class="bl-segmented-btn ${state.cmdPeriod === '7d' ? 'is-active' : ''}" data-cmd-period="7d" style="padding: 6px 11px; font-size: 12px;">7d</button>
            <button class="bl-segmented-btn ${state.cmdPeriod === '30d' ? 'is-active' : ''}" data-cmd-period="30d" style="padding: 6px 11px; font-size: 12px;">30d</button>
          </div>

          <button class="bl-btn bl-btn-primary bl-btn-sm" id="cmd-open-projects">
            ${isUa ? 'Усі проєкти →' : 'All Projects →'}
          </button>
        </div>
      </section>

      <!-- LAYER 1: 5 Portfolio SEO & Local KPIs -->
      <section class="cmd-kpi-strip" aria-label="Agency SEO KPIs">
        <article class="cmd-kpi-card tone-green" data-cmd-goto="keyword-tracking" title="Open Keyword Tracking">
          <div class="row-between" style="gap: 6px; flex-wrap: nowrap;">
            <span class="bl-kpi-label" style="font-size: 10.5px; white-space: nowrap;">${isUa ? 'ПОЗИЦІЇ TOP 10' : 'TOP 10 RANKS'}</span>
            <span class="proj-delta-up" style="flex-shrink: 0;">${kpiData.rankDelta}</span>
          </div>
          <div class="row-between" style="align-items: flex-end; gap: 8px; flex-wrap: nowrap;">
            <span class="cmd-kpi-num">${kpiData.rankTop10}</span>
            <svg width="56" height="20" viewBox="0 0 56 20" aria-hidden="true"><polyline fill="none" stroke="#22C55E" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" points="2,16 11,14 20,15 29,10 38,11 47,7 54,5"/></svg>
          </div>
          <div class="cmd-kpi-sub">${kpiData.rankSub}</div>
        </article>

        <article class="cmd-kpi-card tone-blue" data-cmd-goto="projects" title="Open Projects">
          <div class="row-between" style="gap: 6px; flex-wrap: nowrap;">
            <span class="bl-kpi-label" style="font-size: 10.5px; white-space: nowrap;">${isUa ? 'GBP ПОКАЗИ' : 'GBP IMPRESSIONS'}</span>
            <span class="proj-delta-up" style="flex-shrink: 0;">${kpiData.imprDelta}</span>
          </div>
          <div class="row-between" style="align-items: flex-end; gap: 8px; flex-wrap: nowrap;">
            <span class="cmd-kpi-num">${kpiData.imprVal}</span>
            <svg width="56" height="20" viewBox="0 0 56 20" aria-hidden="true"><polyline fill="none" stroke="#2E88F4" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" points="2,15 11,12 20,13 29,9 38,10 47,6 54,5"/></svg>
          </div>
          <div class="cmd-kpi-sub">${kpiData.imprSub}</div>
        </article>

        <article class="cmd-kpi-card tone-purple" data-cmd-goto="ai-visibility" title="Open AI Visibility">
          <div class="row-between" style="gap: 6px; flex-wrap: nowrap;">
            <span class="bl-kpi-label" style="font-size: 10.5px; white-space: nowrap;">${isUa ? 'AI ВИДИМІСТЬ' : 'AI VISIBILITY'}</span>
            <span class="proj-delta-up" style="flex-shrink: 0;">${kpiData.aiDelta}</span>
          </div>
          <div class="row-between" style="align-items: flex-end; gap: 8px; flex-wrap: nowrap;">
            <span class="cmd-kpi-num">${kpiData.aiVal}</span>
            <svg width="56" height="20" viewBox="0 0 56 20" aria-hidden="true"><polyline fill="none" stroke="#8B3DFF" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" points="2,17 11,15 20,13 29,14 38,9 47,8 54,5"/></svg>
          </div>
          <div class="cmd-kpi-sub">${kpiData.aiSub}</div>
        </article>

        <article class="cmd-kpi-card tone-green" data-cmd-goto="organic-conversions" title="Open Organic Conversions">
          <div class="row-between" style="gap: 6px; flex-wrap: nowrap;">
            <span class="bl-kpi-label" style="font-size: 10.5px; white-space: nowrap;">${isUa ? 'ОРГАНІЧНІ ЛІДИ' : 'ORGANIC LEADS'}</span>
            <span class="proj-delta-up" style="flex-shrink: 0;">${kpiData.leadsDelta}</span>
          </div>
          <div class="row-between" style="align-items: flex-end; gap: 8px; flex-wrap: nowrap;">
            <span class="cmd-kpi-num">${kpiData.leadsVal}</span>
            <svg width="56" height="20" viewBox="0 0 56 20" aria-hidden="true"><polyline fill="none" stroke="#16A34A" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" points="2,16 11,15 20,12 29,13 38,8 47,7 54,4"/></svg>
          </div>
          <div class="cmd-kpi-sub">
            <strong style="color: var(--bl-amber-600);">${kpiData.leadsUncontacted} ${isUa ? 'нових без контакту' : 'new uncontacted'}</strong> ${isUa ? 'в CRM' : 'in CRM'}
          </div>
        </article>

        <article class="cmd-kpi-card tone-amber" data-cmd-goto="projects" title="Review SLA">
          <div class="row-between" style="gap: 6px; flex-wrap: nowrap;">
            <span class="bl-kpi-label" style="font-size: 10.5px; white-space: nowrap;">${isUa ? 'РЕПУТАЦІЯ' : 'REPUTATION'}</span>
            <span class="bl-badge bl-badge-warning" style="font-size: 10px; padding: 2px 7px; flex-shrink: 0;">${kpiData.unansweredTotal} ${isUa ? 'чекають' : 'pending'}</span>
          </div>
          <div class="row-between" style="align-items: flex-end; gap: 8px; flex-wrap: nowrap;">
            <span class="cmd-kpi-num"><span style="color: var(--bl-star);">&#9733;</span> ${kpiData.ratingVal}</span>
          </div>
          <div class="cmd-kpi-sub">
            +${kpiData.newReviews} ${isUa ? 'нових' : 'new'} &middot; <strong style="color: var(--bl-red-600);">${kpiData.negReviews} ${isUa ? 'негативні (1–3★)' : 'low-star (1–3★)'}</strong>
          </div>
        </article>
      </section>

      <!-- LAYER 2: Main Workspace — Action Triage Inbox (Left) + Rankings & Movers (Right) -->
      <section class="cmd-main-grid">
        <!-- LEFT: Needs Action Today -->
        <div class="bl-card stack-md" style="padding: 20px 22px;">
          <div class="row-between" style="align-items: flex-start;">
            <div>
              <div class="row-wrap" style="gap: 8px;">
                <h3 class="bl-h4">${isUa ? 'Потребує дії сьогодні' : 'Needs Action Today'}</h3>
                <span class="bl-badge bl-badge-danger">${openTriageCount} ${isUa ? 'відкрито' : 'open'}</span>
              </div>
              <p class="bl-body-sm" style="font-size: 12.5px; margin-top: 2px;">
                ${isUa ? 'Критичні збої, негативні відгуки та SEO-аномалії з усіх модулів.' : 'Critical alerts, negative reviews, and SEO drops aggregated across all tools.'}
              </p>
            </div>
          </div>

          <div class="row-wrap" style="gap: 6px;">
            ${[
              ['all', isUa ? 'Усі' : 'All', catCounts.all],
              ['critical', isUa ? 'Критичні' : 'Critical', catCounts.critical],
              ['reviews', isUa ? 'Відгуки' : 'Reviews', catCounts.reviews],
              ['drops', isUa ? 'Просадки SEO' : 'SEO Drops', catCounts.drops],
              ['portal', isUa ? 'Від клієнтів' : 'Client Portal', catCounts.portal]
            ].map(([key, lbl, cnt]) => `
              <button type="button" class="bl-chip ${state.cmdTriageFilter === key ? 'is-active' : ''}" data-triage-cat="${key}" style="font-size: 12px; padding: 5px 11px;">
                ${lbl} <span style="opacity: 0.72; font-size: 11px; margin-left: 3px;">${cnt}</span>
              </button>
            `).join('')}
          </div>

          <div class="cmd-triage-list">
            ${visibleTriage.map(item => {
              const done = Boolean(state.cmdResolved[item.id]);
              return `
                <div class="cmd-triage-row ${item.severity} ${done ? 'is-done' : ''}">
                  <div class="cmd-triage-left">
                    <button type="button" class="cmd-check-btn ${done ? 'is-checked' : ''}" data-triage-check="${item.id}" title="${isUa ? 'Позначити виконаним' : 'Mark resolved'}">&#10003;</button>
                    <div style="min-width: 0;">
                      <div class="row-wrap" style="gap: 7px;">
                        <span class="cmd-triage-title">${item.client}</span>
                        <span class="cmd-triage-tag">${item.tag}</span>
                      </div>
                      <div class="cmd-triage-desc">${item.desc}</div>
                    </div>
                  </div>
                  <button type="button" class="bl-btn bl-btn-outline bl-btn-sm" data-triage-go="${item.id}" style="flex-shrink: 0; height: 30px; padding: 0 12px; font-size: 11.5px;">
                    ${item.cta}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- RIGHT: Stacked Rank Distribution + Portfolio Movers -->
        <div class="stack-md">
          <!-- Card 2A: Keyword & Map Pack Distribution -->
          <div class="bl-card stack-md" style="padding: 20px 22px; gap: 14px;">
            <div class="row-between">
              <div>
                <h3 class="bl-h4">${isUa ? 'Розподіл позицій & Карт' : 'Rankings & Map Pack Pulse'}</h3>
                <p class="bl-body-sm" style="font-size: 12px; margin-top: 2px;">
                  ${isMine ? '540' : '1,420'} ${isUa ? 'відстежуваних ключів · динаміка за тиждень' : 'tracked keywords · week-over-week movement'}
                </p>
              </div>
              <button type="button" class="proj-quick-btn" data-cmd-goto="keyword-tracking">${isUa ? 'Трекінг →' : 'Tracking →'}</button>
            </div>

            <div class="cmd-rank-bar" aria-label="Keyword rank distribution">
              ${rankBuckets.map(b => `<div class="cmd-rank-seg" style="width: ${b.pct}%; background: ${b.col};" title="${b.label}: ${b.pct}% (${b.kw} kw)"></div>`).join('')}
            </div>

            <div class="cmd-rank-buckets">
              ${rankBuckets.map(b => `
                <div class="cmd-rank-tile">
                  <span style="font-size: 11px; font-weight: 700; color: var(--text-secondary); display: inline-flex; align-items: center; gap: 5px; white-space: nowrap;">
                    <span class="bl-dot" style="background: ${b.col};"></span>${b.label}
                  </span>
                  <strong style="font-size: 16px; color: var(--text-primary);">${b.pct}%</strong>
                  <span style="font-size: 11px; white-space: nowrap;" class="${b.cls}">${b.kw} kw (${b.delta})</span>
                </div>
              `).join('')}
            </div>

            <div class="cmd-mini-row" style="background: var(--bl-purple-50);">
              <span style="font-size: 12px; color: var(--text-primary);">
                <strong>${isUa ? 'Свіжість гео-сітки:' : 'Geo-Grid freshness:'}</strong>
                ${isUa ? '3 проєкти не сканувалися понад 14 днів' : '3 projects have not run a Grid Scan in 14+ days'}
              </span>
              <button type="button" class="proj-quick-btn" data-cmd-goto="grid-scan" style="flex-shrink: 0;">${isUa ? 'Grid Scan →' : 'Run Scan →'}</button>
            </div>
          </div>

          <!-- Card 2B: Project Movers (Watchlist vs Top Wins) -->
          <div class="bl-card stack-md" style="padding: 20px 22px; gap: 12px;">
            <div class="row-between" style="flex-wrap: nowrap; align-items: flex-start;">
              <div style="min-width: 0;">
                <h3 class="bl-h4">${isUa ? 'Динаміка проєктів' : 'Project Movers'}</h3>
                <p class="bl-body-sm" style="font-size: 12px; margin-top: 2px;">
                  ${state.cmdMoversMode === 'drops'
                    ? (isUa ? 'Проєкти з найбільшим спадом показів і дзвінків' : 'Biggest visibility or call drops needing diagnosis')
                    : (isUa ? 'Лідери росту — готові кейси для звіту клієнту' : 'Fastest growing accounts for client win reports')}
                </p>
              </div>
              <div class="bl-segmented" style="flex-shrink: 0;">
                <button type="button" class="bl-segmented-btn ${state.cmdMoversMode === 'drops' ? 'is-active' : ''}" data-movers-mode="drops" style="padding: 5px 10px; font-size: 11.5px; white-space: nowrap;">
                  &#9660; ${isUa ? 'Спад' : 'Watchlist'}
                </button>
                <button type="button" class="bl-segmented-btn ${state.cmdMoversMode === 'wins' ? 'is-active' : ''}" data-movers-mode="wins" style="padding: 5px 10px; font-size: 11.5px; white-space: nowrap;">
                  &#9650; ${isUa ? 'Ріст' : 'Top Wins'}
                </button>
              </div>
            </div>

            <div class="stack-md" style="gap: 7px;">
              ${activeMovers.map(m => `
                <div class="cmd-mover-row" data-cmd-proj="${m.id}">
                  <div class="row-wrap" style="gap: 10px; flex-wrap: nowrap; min-width: 0;">
                    <span class="proj-monogram" style="width: 30px; height: 30px; font-size: 12.5px; flex-shrink: 0;">${m.initial}</span>
                    <div style="min-width: 0;">
                      <div style="font-size: 13px; font-weight: 700; color: var(--text-primary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${m.name}</div>
                      <div style="font-size: 11.5px; color: var(--text-secondary); white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${m.meta}</div>
                    </div>
                  </div>
                  <div class="row-wrap" style="gap: 10px; flex-shrink: 0;">
                    <svg width="52" height="18" viewBox="0 0 66 20" aria-hidden="true"><polyline fill="none" stroke="${m.col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" points="${m.spark}"/></svg>
                    <span class="${m.tone}" style="min-width: 50px; text-align: right;">${m.badge}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>

      <!-- LAYER 3: Operations & Team Execution Strip (3 Columns) -->
      <section class="grid-3" style="align-items: stretch;">
        <!-- 3A: Content & Scheduler Hygiene -->
        <div class="bl-card stack-md" style="padding: 18px 20px; gap: 12px;">
          <div class="row-between" style="flex-wrap: nowrap; align-items: flex-start;">
            <div style="min-width: 0;">
              <h3 class="bl-h4" style="font-size: 15.5px;">${isUa ? 'Контент-конвеєр GBP' : 'Content & Post Coverage'}</h3>
              <p class="bl-body-sm" style="font-size: 12px;">88 / 93 ${isUa ? 'локацій мають пости (95%)' : 'profiles covered next 7d (95%)'}</p>
            </div>
            <span class="bl-badge bl-badge-tint" style="flex-shrink: 0;">142 ${isUa ? 'у черзі' : 'queued'}</span>
          </div>

          <div class="bl-progress" style="height: 6px;">
            <div class="bl-progress-bar is-green" style="width: 95%;"></div>
          </div>

          <div class="bl-caption" style="font-size: 10px; color: var(--bl-amber-600);">${isUa ? 'МОВЧАЗНІ ПРОФІЛІ (ПОРОЖНЯ ЧЕРГА)' : 'SILENT PROFILES (EMPTY QUEUE)'}</div>
          <div class="stack-md" style="gap: 6px;">
            <div class="cmd-mini-row">
              <div>
                <strong>Best Solution Plumbing</strong>
                <div class="bl-body-sm" style="font-size: 11px;">0 posts / 30d &middot; queue empty</div>
              </div>
              <button type="button" class="proj-quick-btn" data-cmd-goto="scheduler">${isUa ? 'Пост →' : 'Schedule →'}</button>
            </div>
            <div class="cmd-mini-row">
              <div>
                <strong>Good Tire &amp; Auto Service</strong>
                <div class="bl-body-sm" style="font-size: 11px;">Last post 16d ago &middot; Auto-AI off</div>
              </div>
              <button type="button" class="proj-quick-btn" data-cmd-goto="scheduler">Auto-AI &rarr;</button>
            </div>
            <div class="cmd-mini-row">
              <div>
                <strong>AI Award Canada</strong>
                <div class="bl-body-sm" style="font-size: 11px;">Queue runs out tomorrow</div>
              </div>
              <button type="button" class="proj-quick-btn" data-cmd-goto="scheduler">${isUa ? 'Додати →' : 'Refill →'}</button>
            </div>
          </div>
        </div>

        <!-- 3B: SEO Team Tasks Digest -->
        <div class="bl-card stack-md" style="padding: 18px 20px; gap: 12px;">
          <div class="row-between" style="flex-wrap: nowrap; align-items: flex-start;">
            <div style="min-width: 0;">
              <h3 class="bl-h4" style="font-size: 15.5px;">${isUa ? 'Задачі SEO-команди' : 'SEO Team Tasks'}</h3>
              <p class="bl-body-sm" style="font-size: 12px;">14 To do &middot; 19 In progress &middot; 9 Revision</p>
            </div>
            <span class="bl-badge bl-badge-danger" style="flex-shrink: 0;">3 ${isUa ? 'прострочено' : 'overdue'}</span>
          </div>

          <div class="stack-md" style="gap: 6px;">
            <div class="cmd-mini-row">
              <div style="min-width: 0;">
                <div style="font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                  <span class="bl-dot bl-dot-danger" style="margin-right: 6px;"></span>Fix LocalBusiness schema &amp; H1
                </div>
                <div class="bl-body-sm" style="font-size: 11px;">Classic Waterproofing &middot; <span style="color: var(--bl-red-600); font-weight: 600;">2d overdue</span></div>
              </div>
              <span class="bl-badge bl-badge-neutral" style="font-size: 10.5px;">AS</span>
            </div>
            <div class="cmd-mini-row">
              <div style="min-width: 0;">
                <div style="font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                  <span class="bl-dot bl-dot-warning" style="margin-right: 6px;"></span>Link GSC &amp; AI Readiness baseline
                </div>
                <div class="bl-body-sm" style="font-size: 11px;">Aquatech Toronto &middot; Due today</div>
              </div>
              <span class="bl-badge bl-badge-neutral" style="font-size: 10.5px;">EK</span>
            </div>
            <div class="cmd-mini-row">
              <div style="min-width: 0;">
                <div style="font-weight: 700; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">
                  <span class="bl-dot bl-dot-accent" style="margin-right: 6px;"></span>Approve Dec Q&amp;A + UTM batch
                </div>
                <div class="bl-body-sm" style="font-size: 11px;">My City Movers &middot; Tomorrow</div>
              </div>
              <span class="bl-badge bl-badge-neutral" style="font-size: 10.5px;">AS</span>
            </div>
          </div>

          <button type="button" class="bl-btn bl-btn-outline bl-btn-sm" id="cmd-open-tasks" style="margin-top: auto; width: 100%;">
            ${isUa ? 'Відкрити Task Tracker (42 SEO) →' : 'Open Task Tracker (42 SEO tasks) →'}
          </button>
        </div>

        <!-- 3C: Recent Pre-Sale Audits & API Scan Runway -->
        <div class="bl-card stack-md" style="padding: 18px 20px; gap: 12px;">
          <div class="row-between" style="flex-wrap: nowrap; align-items: flex-start;">
            <div style="min-width: 0;">
              <h3 class="bl-h4" style="font-size: 15.5px;">${isUa ? 'Останні аудити & Бюджет' : 'Recent Audits & Runway'}</h3>
              <p class="bl-body-sm" style="font-size: 12px;">${isUa ? 'Свіжі Business Scan та On-Page звіти' : 'Latest pre-sale scans & SEO snapshots'}</p>
            </div>
            <button type="button" class="proj-quick-btn" data-cmd-goto="business-scan" style="flex-shrink: 0; white-space: nowrap;">${isUa ? '+ Скан →' : '+ New Scan →'}</button>
          </div>

          <div class="stack-md" style="gap: 6px;">
            <div class="cmd-mini-row" style="cursor: pointer;" data-cmd-goto="business-scan">
              <div class="row-wrap" style="gap: 9px; flex-wrap: nowrap; min-width: 0;">
                <span class="cmd-score-pill is-good">76</span>
                <div style="min-width: 0;">
                  <strong style="display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Certified Alarms &amp; Surveillance</strong>
                  <span class="bl-body-sm" style="font-size: 11px;">Business Scan &middot; Shared with client</span>
                </div>
              </div>
              <span class="proj-delta-up">&#9650;21</span>
            </div>

            <div class="cmd-mini-row" style="cursor: pointer;" data-cmd-goto="tools">
              <div class="row-wrap" style="gap: 9px; flex-wrap: nowrap; min-width: 0;">
                <span class="cmd-score-pill is-mid">61</span>
                <div style="min-width: 0;">
                  <strong style="display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Brave Homes Custom Builders</strong>
                  <span class="bl-body-sm" style="font-size: 11px;">On-Page Audit &middot; 7 schema fixes</span>
                </div>
              </div>
              <span class="bl-badge bl-badge-tint" style="font-size: 10px;">Prospect</span>
            </div>

            <div class="cmd-mini-row" style="cursor: pointer;" data-cmd-goto="business-scan">
              <div class="row-wrap" style="gap: 9px; flex-wrap: nowrap; min-width: 0;">
                <span class="cmd-score-pill is-good">84</span>
                <div style="min-width: 0;">
                  <strong style="display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">Trademark Plumbing &amp; Heating</strong>
                  <span class="bl-body-sm" style="font-size: 11px;">Business Scan &middot; Client signed in</span>
                </div>
              </div>
              <span class="proj-delta-up">&#9650;14</span>
            </div>
          </div>

          <div class="cmd-mini-row" style="margin-top: auto; background: var(--bl-purple-50);">
            <span style="font-size: 11.5px; color: var(--text-primary);">
              <strong>API Balance: $${state.balance.toFixed(2)}</strong> &middot; ~$6.40/wk auto-scans (~7 wks)
            </span>
          </div>
        </div>
      </section>
    `;

    // Interactive bindings
    root.querySelectorAll('[data-cmd-scope]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.cmdScope = btn.dataset.cmdScope;
        renderDashboard();
      });
    });

    root.querySelectorAll('[data-cmd-period]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.cmdPeriod = btn.dataset.cmdPeriod;
        renderDashboard();
      });
    });

    const openProjsBtn = document.getElementById('cmd-open-projects');
    if (openProjsBtn) openProjsBtn.addEventListener('click', () => window.BL_NAVIGATE('projects'));

    const openTasksBtn = document.getElementById('cmd-open-tasks');
    if (openTasksBtn) openTasksBtn.addEventListener('click', () => {
      state.prevViewBeforeTracker = state.view;
      window.BL_NAVIGATE('task-tracker');
    });

    root.querySelectorAll('[data-triage-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.cmdTriageFilter = btn.dataset.triageCat;
        renderDashboard();
      });
    });

    root.querySelectorAll('[data-triage-check]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const id = btn.dataset.triageCheck;
        state.cmdResolved[id] = !state.cmdResolved[id];
        showToast(state.cmdResolved[id] ? 'Marked action item resolved' : 'Reopened action item');
        renderDashboard();
      });
    });

    root.querySelectorAll('[data-triage-go]').forEach(btn => {
      btn.addEventListener('click', () => {
        const found = triageItems.find(x => x.id === btn.dataset.triageGo);
        if (found && found.nav) found.nav();
      });
    });

    root.querySelectorAll('[data-movers-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.cmdMoversMode = btn.dataset.moversMode;
        renderDashboard();
      });
    });

    root.querySelectorAll('[data-cmd-proj]').forEach(row => {
      row.addEventListener('click', () => {
        window.BL_NAVIGATE('project-detail', { projId: row.dataset.cmdProj, projTab: 'overview' });
      });
    });

    root.querySelectorAll('[data-cmd-goto]').forEach(el => {
      el.addEventListener('click', () => {
        window.BL_NAVIGATE(el.dataset.cmdGoto);
      });
    });
  }

  /* ------------------------------------------------------------------------
     RENDER: BUSINESS DETAIL SHELL + 8 TABS (1:1 Prod Structure)
     ------------------------------------------------------------------------ */
  function renderBusiness() {
    const biz = getSelectedBiz();
    const tr = t();
    topbarTitle.textContent = biz.name;
    topbarBadge.style.display = 'none';

    const unrepliedCount = state.reviews.filter(r => !r.reply).length;
    const aiUnlocked = Boolean(state.aiUnlockedByBiz[biz.id]);
    const aiScore = window.BL_DATA.aiAnalysis.score;
    const tabs = [
      {
        id: 'ai',
        label: tr.tabs.ai,
        badge: aiUnlocked ? `${aiScore}` : `$${state.aiAuditPrice.toFixed(2)}`,
        badgeTone: aiUnlocked ? (aiScore >= 80 ? 'success' : aiScore >= 60 ? 'warning' : 'danger') : 'accent'
      },
      { id: 'profile', label: tr.tabs.profile },
      { id: 'reviews', label: tr.tabs.reviews, badge: unrepliedCount > 0 ? `${unrepliedCount}` : null, badgeTone: 'warning' },
      { id: 'performance', label: tr.tabs.performance },
      { id: 'keywords', label: tr.tabs.keywords },
      { id: 'media', label: tr.tabs.media },
      { id: 'posts', label: tr.tabs.posts, badge: biz.posts30d === 0 ? '0/30d' : null, badgeTone: 'danger' },
      { id: 'wordpress', label: tr.tabs.wordpress }
    ];

    const activeTabObj = tabs.find(tb => tb.id === state.activeTab) || tabs[0];
    root.innerHTML = `
      <div>
        ${window.blBreadcrumbs([
          { label: isUa ? 'Дашборд' : 'Dashboard', id: 'btn-back-dash', nav: 'dashboard' },
          { label: biz.name, id: 'btn-biz-root' },
          { label: activeTabObj.label }
        ])}
      </div>

      <!-- Business Header Card + 8 Horizontal Tabs (Exact Prod Structure) -->
      <section class="biz-hero-card">
        <div class="biz-hero-top">
          <div class="biz-hero-id">
            <div class="biz-hero-avatar">${biz.initial}</div>
            <div>
              <h2 class="bl-h3" style="margin-bottom: 6px;">${biz.name}</h2>
              <div class="row-wrap" style="gap: 8px;">
                <span class="bl-badge bl-badge-success"><span class="bl-dot bl-dot-success"></span>${biz.status}</span>
                ${biz.verified ? `<span class="bl-badge bl-badge-dark">&#10003; Verified</span>` : ''}
                <span class="bl-badge bl-badge-tint">${biz.category}</span>
              </div>
            </div>
          </div>
        </div>

        <nav class="biz-tabs" role="tablist" aria-label="Business Sections">
          ${tabs.map(tab => `
            <button class="biz-tab-btn ${state.activeTab === tab.id ? 'is-active' : ''}" data-tab="${tab.id}" role="tab">
              <span>${tab.label}</span>
              ${tab.badge ? `<span class="biz-tab-pill is-${tab.badgeTone || 'neutral'}">${tab.badge}</span>` : ''}
            </button>
          `).join('')}
        </nav>
      </section>

      <section id="tab-panel" class="stack-md"></section>
    `;

    document.getElementById('btn-back-dash').addEventListener('click', () => {
      state.view = 'dashboard';
      syncUrl();
      render();
    });

    root.querySelectorAll('[data-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.tab;
        syncUrl(true);
        renderBusiness();
      });
    });

    const panel = document.getElementById('tab-panel');
    if (state.activeTab === 'profile') renderTabProfile(panel, biz);
    else if (state.activeTab === 'reviews') renderTabReviews(panel, biz, unrepliedCount);
    else if (state.activeTab === 'performance') renderTabPerformance(panel);
    else if (state.activeTab === 'keywords') renderTabKeywords(panel);
    else if (state.activeTab === 'media') renderTabMedia(panel);
    else if (state.activeTab === 'posts') renderTabPosts(panel);
    else if (state.activeTab === 'ai') renderTabAI(panel, biz);
    else if (state.activeTab === 'wordpress') renderTabWordPress(panel, biz);
  }

  /* ---- TAB 2: PROFILE (User-Friendly 2-Column Layout) ---- */
  function renderTabProfile(panel, biz) {
    const p = biz.profile;
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const todayName = dayNames[new Date().getDay()];
    const todayHours = p.hours.find(h => h.day === todayName);
    const isOpenToday = todayHours && todayHours.time !== 'Closed';

    const maxAreasPreview = 8;
    const visibleAreas = state.showAllAreas ? p.serviceAreas : p.serviceAreas.slice(0, maxAreasPreview);
    const hiddenAreasCount = Math.max(0, p.serviceAreas.length - maxAreasPreview);

    panel.innerHTML = `
      ${p.hasGoogleUpdates ? `
        <section class="profile-alert-bar">
          <div>
            <strong>Google has suggested updates for this profile</strong>
            <div class="bl-body-sm" style="margin-top: 2px;">Reviewing and accepting Google updates keeps your listing accurate and prevents unexpected edits.</div>
          </div>
          <button class="bl-btn bl-btn-primary bl-btn-sm" type="button" id="btn-accept-updates">Accept Google Updates</button>
        </section>
      ` : ''}

      <div class="grid-asymmetric">
        <!-- LEFT COLUMN: Identity, Description, Categories & Service Area -->
        <div class="stack-md">
          <!-- Contact & Address (Unified) -->
          <section class="bl-card stack-md">
            <div class="row-between">
              <div>
                <span class="bl-caption">Business Identity &amp; Contact</span>
                <h3 class="bl-h4" style="margin-top: 2px;">${biz.name}</h3>
              </div>
              <span class="bl-badge bl-badge-success">&#10003; Synced with Google</span>
            </div>

            <div class="kv-list">
              <div class="kv-row">
                <span class="kv-key">Phone</span>
                <span class="kv-val row-wrap" style="gap: 8px; justify-content: flex-end;">
                  <span>${biz.phone}</span>
                  <button class="bl-btn bl-btn-outline bl-btn-sm profile-copy-btn" type="button" data-copy-val="${biz.phone}" data-copy-label="Phone">Copy</button>
                </span>
              </div>
              <div class="kv-row">
                <span class="kv-key">Website</span>
                <span class="kv-val"><a href="${biz.website}" target="_blank" rel="noopener">${biz.website} &nearr;</a></span>
              </div>
              <div class="kv-row">
                <span class="kv-key">Full Address</span>
                <span class="kv-val row-wrap" style="gap: 8px; justify-content: flex-end;">
                  <span>${biz.address}</span>
                  <button class="bl-btn bl-btn-outline bl-btn-sm profile-copy-btn" type="button" data-copy-val="${biz.address}" data-copy-label="Address">Copy</button>
                </span>
              </div>
            </div>

            <div class="profile-addr-grid">
              <div class="profile-addr-cell"><span class="profile-addr-lbl">Street</span><span class="profile-addr-val">${p.street}</span></div>
              <div class="profile-addr-cell"><span class="profile-addr-lbl">City</span><span class="profile-addr-val">${p.city}</span></div>
              <div class="profile-addr-cell"><span class="profile-addr-lbl">Region</span><span class="profile-addr-val">${p.region}</span></div>
              <div class="profile-addr-cell"><span class="profile-addr-lbl">Postal Code</span><span class="profile-addr-val">${p.postalCode}</span></div>
              <div class="profile-addr-cell"><span class="profile-addr-lbl">Country</span><span class="profile-addr-val">${p.country}</span></div>
            </div>
          </section>

          <!-- Description -->
          <section class="bl-card stack-md">
            <div class="row-between">
              <div>
                <span class="bl-caption">Business Description</span>
                <span class="bl-body-sm" id="desc-char-count" style="margin-left: 8px;">${p.description.length} / 750 chars</span>
              </div>
              <div class="row-wrap" style="gap: 6px;">
                ${state.editingDescription ? `<button class="bl-btn bl-btn-outline bl-btn-sm" type="button" id="btn-cancel-desc">Cancel</button>` : ''}
                <button class="bl-btn ${state.editingDescription ? 'bl-btn-primary' : 'bl-btn-outline'} bl-btn-sm" type="button" id="btn-edit-desc">
                  ${state.editingDescription ? 'Save' : 'Edit'}
                </button>
              </div>
            </div>
            ${state.editingDescription
              ? `<textarea class="bl-textarea" id="desc-textarea" maxlength="750" rows="5">${p.description}</textarea>`
              : `<p class="bl-body">${p.description}</p>`}
          </section>

          <!-- Categories & Service Area -->
          <section class="bl-card stack-md">
            <div>
              <div class="bl-caption" style="margin-bottom: 8px;">Categories</div>
              <div class="row-wrap" style="gap: 8px;">
                <span class="bl-badge bl-badge-accent">&#9733; Primary: ${p.primaryCategory}</span>
                ${p.secondaryCategories.map(c => `<span class="bl-badge bl-badge-neutral">${c}</span>`).join('')}
              </div>
            </div>

            <div style="border-top: 1px solid var(--border-subtle); padding-top: 14px;">
              <div class="row-between" style="margin-bottom: 10px;">
                <div class="row-wrap" style="gap: 8px;">
                  <span class="bl-caption">Service Area</span>
                  <span class="bl-badge bl-badge-tint">${p.serviceAreas.length} locations</span>
                </div>
                <span class="bl-badge bl-badge-neutral" style="font-size: 11px;">
                  ${p.serviceAreaType === 'CUSTOMER_AND_BUSINESS_LOCATION'
                    ? 'Visits customers &amp; welcomes at shop'
                    : p.serviceAreaType === 'CUSTOMER_LOCATION_ONLY'
                    ? 'Service-area business (visits customers)'
                    : 'Physical storefront'}
                </span>
              </div>
              <div class="row-wrap" style="gap: 6px;">
                ${visibleAreas.map(area => `<span class="bl-badge bl-badge-neutral">${area}, Canada</span>`).join('')}
                ${hiddenAreasCount > 0 ? `
                  <button class="bl-btn bl-btn-outline bl-btn-sm" type="button" id="btn-toggle-areas">
                    ${state.showAllAreas ? 'Show less' : `+${hiddenAreasCount} more`}
                  </button>
                ` : ''}
              </div>
            </div>
          </section>
        </div>

        <!-- RIGHT COLUMN: Hours, Quick Links & System Info -->
        <div class="stack-md">
          <!-- Regular Hours -->
          <section class="bl-card stack-md">
            <div class="row-between">
              <span class="bl-caption">Regular Hours</span>
              <span class="bl-badge ${isOpenToday ? 'bl-badge-success' : 'bl-badge-neutral'}">
                ${isOpenToday ? `Today: ${todayHours.time}` : 'Closed today'}
              </span>
            </div>
            <div class="kv-list">
              ${p.hours.map(h => {
                const isToday = h.day === todayName;
                const isClosed = h.time === 'Closed';
                return `
                  <div class="kv-row ${isToday ? 'profile-hour-today' : ''}">
                    <span class="kv-key">${h.day} ${isToday ? '<span class="bl-badge bl-badge-tint" style="font-size: 10px; margin-left: 4px;">Today</span>' : ''}</span>
                    <span class="kv-val" style="${isClosed ? 'color: var(--text-muted); font-weight: 500;' : ''}">${h.time}</span>
                  </div>
                `;
              }).join('')}
            </div>
          </section>

          <!-- Quick Links & Review Sharing -->
          <section class="bl-card stack-md">
            <span class="bl-caption">Customer Links</span>
            <div class="stack-md" style="gap: 10px;">
              <div class="profile-link-box">
                <div>
                  <div class="profile-link-title">Google Maps Listing</div>
                  <div class="profile-link-url">${p.mapsUrl}</div>
                </div>
                <div class="row-wrap" style="gap: 6px;">
                  <button class="bl-btn bl-btn-outline bl-btn-sm" type="button" data-copy-val="${p.mapsUrl}" data-copy-label="Maps link">Copy</button>
                  <a class="bl-btn bl-btn-outline bl-btn-sm" href="${p.mapsUrl}" target="_blank" rel="noopener">Open &nearr;</a>
                </div>
              </div>

              <div class="profile-link-box">
                <div>
                  <div class="profile-link-title">Direct Review Link</div>
                  <div class="profile-link-url">${p.reviewUrl}</div>
                </div>
                <div class="row-wrap" style="gap: 6px;">
                  <button class="bl-btn bl-btn-primary bl-btn-sm" type="button" data-copy-val="${p.reviewUrl}" data-copy-label="Review link">Copy link</button>
                  <a class="bl-btn bl-btn-outline bl-btn-sm" href="${p.reviewUrl}" target="_blank" rel="noopener">Open &nearr;</a>
                </div>
              </div>
            </div>
          </section>

          <!-- System Information (Compact) -->
          <section class="bl-card stack-md">
            <div class="row-between">
              <span class="bl-caption">System IDs</span>
              <span class="bl-badge bl-badge-success">&#10003; Google Verified</span>
            </div>
            <div class="kv-list">
              <div class="kv-row">
                <span class="kv-key">Location ID</span>
                <span class="kv-val row-wrap" style="gap: 6px; justify-content: flex-end; font-family: var(--font-mono); font-size: 11.5px;">
                  <span>${p.locationId}</span>
                  <button class="bl-btn bl-btn-outline bl-btn-sm profile-copy-btn" type="button" data-copy-val="${p.locationId}" data-copy-label="Location ID">Copy</button>
                </span>
              </div>
              <div class="kv-row">
                <span class="kv-key">Place ID</span>
                <span class="kv-val row-wrap" style="gap: 6px; justify-content: flex-end; font-family: var(--font-mono); font-size: 11.5px;">
                  <span>${p.placeId}</span>
                  <button class="bl-btn bl-btn-outline bl-btn-sm profile-copy-btn" type="button" data-copy-val="${p.placeId}" data-copy-label="Place ID">Copy</button>
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    `;

    const acceptBtn = document.getElementById('btn-accept-updates');
    if (acceptBtn) {
      acceptBtn.addEventListener('click', () => {
        p.hasGoogleUpdates = false;
        showToast('Google updates accepted');
        renderTabProfile(panel, biz);
      });
    }

    panel.querySelectorAll('[data-copy-val]').forEach(btn => {
      btn.addEventListener('click', () => {
        const val = btn.dataset.copyVal;
        const lbl = btn.dataset.copyLabel || 'Value';
        if (navigator.clipboard) navigator.clipboard.writeText(val).catch(() => {});
        showToast(`${lbl} copied`);
      });
    });

    const toggleAreasBtn = document.getElementById('btn-toggle-areas');
    if (toggleAreasBtn) {
      toggleAreasBtn.addEventListener('click', () => {
        state.showAllAreas = !state.showAllAreas;
        renderTabProfile(panel, biz);
      });
    }

    const descTextarea = document.getElementById('desc-textarea');
    const charCountEl = document.getElementById('desc-char-count');
    if (descTextarea && charCountEl) {
      descTextarea.addEventListener('input', () => {
        charCountEl.textContent = `${descTextarea.value.length} / 750 chars`;
      });
    }

    const cancelDescBtn = document.getElementById('btn-cancel-desc');
    if (cancelDescBtn) {
      cancelDescBtn.addEventListener('click', () => {
        state.editingDescription = false;
        renderTabProfile(panel, biz);
      });
    }

    document.getElementById('btn-edit-desc').addEventListener('click', () => {
      if (state.editingDescription) {
        const val = document.getElementById('desc-textarea').value.trim();
        if (val) p.description = val;
        state.editingDescription = false;
        showToast('Description saved');
      } else {
        state.editingDescription = true;
      }
      renderTabProfile(panel, biz);
    });
  }

  /* ---- TAB 2: REVIEWS (Exact Stacked Prod Order) ---- */
  function renderTabReviews(panel, biz, unrepliedCount) {
    const modes = [
      { id: 'Off', desc: 'Disabled' },
      { id: 'Auto', desc: 'Every 5 minutes' },
      { id: 'Semi-auto', desc: 'Drafts for approval' },
      { id: 'Manual', desc: 'On demand' }
    ];
    const tones = ['Professional', 'Friendly', 'Formal', 'Empathetic', 'Enthusiastic', 'Concise'];
    const stars = ['All', '4-5 ★', '3-5 ★', '1-2 ★'];

    panel.innerHTML = `
      <!-- 1. Rating Summary Card -->
      <div class="bl-card row-between">
        <div class="row-wrap" style="gap: 16px;">
          <span style="font-size: 40px; font-weight: 700; line-height: 1;">${biz.rating}</span>
          <div>
            <div class="bl-stars" style="font-size: 18px;">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
            <div class="bl-body-sm" style="margin-top: 4px;">${biz.reviewCount} reviews &middot; ${unrepliedCount} unreplied</div>
          </div>
        </div>
        ${unrepliedCount > 0 ? `<button class="bl-btn bl-btn-accent bl-btn-sm" id="btn-batch-ai-reply">${window.blIcon('sparkles', 13)} AI reply all (${unrepliedCount})</button>` : `<span class="bl-badge bl-badge-success">&#10003; All replied</span>`}
      </div>

      <!-- 2. AI Review Insights Card -->
      <div class="bl-card row-between">
        <div>
          <h3 class="bl-h4">AI Review Insights</h3>
          <p class="bl-body-sm" style="margin-top: 3px;">What customers love &amp; what to improve — from all reviews</p>
        </div>
        <button class="bl-btn bl-btn-accent bl-btn-sm" id="btn-analyze-reviews">Analyze reviews</button>
      </div>

      <!-- 3. AI Reply Settings Card -->
      <div class="bl-card stack-md">
        <h3 class="bl-h4">AI Reply Settings</h3>

        <div>
          <div class="bl-label" style="margin-bottom: 8px;">Reply mode</div>
          <div class="mode-grid">
            ${modes.map(m => `
              <button class="mode-card ${state.replyMode === m.id ? 'is-active' : ''}" data-reply-mode="${m.id}">
                <div class="mode-card-title">${m.id}</div>
                <div class="mode-card-desc">${m.desc}</div>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="grid-2">
          <div class="bl-field">
            <label class="bl-label">Your name (signature)</label>
            <input class="bl-input" type="text" placeholder="e.g. Alex" />
          </div>
          <div class="bl-field">
            <label class="bl-label">Business name</label>
            <input class="bl-input" type="text" value="${biz.name}" placeholder="e.g. Coffee House" />
          </div>
        </div>

        <div>
          <div class="bl-label" style="margin-bottom: 8px;">Reply tone</div>
          <div class="bl-chip-group">
            ${tones.map(tone => `<button class="bl-chip ${state.replyTone === tone ? 'is-active' : ''}" data-tone="${tone}">${tone}</button>`).join('')}
          </div>
        </div>

        <div>
          <div class="bl-label" style="margin-bottom: 8px;">Reply to reviews</div>
          <div class="bl-chip-group">
            ${stars.map(s => `<button class="bl-chip ${state.replyStars === s ? 'is-active' : ''}" data-stars="${s}">${s}</button>`).join('')}
          </div>
        </div>

        <div class="row-between" style="padding: 14px 16px; border-radius: var(--radius-block); background: var(--bl-green-50);">
          <span style="font-size: 13px; font-weight: 600; color: var(--bl-green-700);">
            ${state.replyMode === 'Auto' ? 'Auto-reply is ON — New reviews will get an AI reply automatically every 5 minutes' : `Reply mode: ${state.replyMode}`}
          </span>
          <button class="bl-btn bl-btn-primary bl-btn-sm" id="btn-reply-now" ${unrepliedCount === 0 ? 'disabled' : ''}>
            Reply now (${unrepliedCount})
          </button>
        </div>
      </div>

      <!-- 4. Reviews Toolbar (Filter + Per Page: 20 / 50 / 100) -->
      ${(() => {
        const filteredReviews = state.reviews.filter(r => {
          if (state.reviewsFilter === 'unreplied') return !r.reply;
          if (state.reviewsFilter === 'replied') return Boolean(r.reply);
          return true;
        });
        const total = filteredReviews.length;
        const perPage = state.reviewsPerPage;
        const totalPages = Math.max(1, Math.ceil(total / perPage));
        if (state.reviewsPage > totalPages) state.reviewsPage = totalPages;
        const startIdx = (state.reviewsPage - 1) * perPage;
        const endIdx = Math.min(startIdx + perPage, total);
        const pageItems = filteredReviews.slice(startIdx, endIdx);

        return `
          <div class="bl-card reviews-toolbar" id="reviews-feed-anchor">
            <div class="row-wrap" style="gap: 10px;">
              <span class="bl-h4">Reviews</span>
              <div class="bl-segmented" role="tablist" aria-label="Filter reviews">
                <button class="bl-segmented-btn ${state.reviewsFilter === 'all' ? 'is-active' : ''}" type="button" data-rev-filter="all" style="padding: 5px 12px;">
                  All (${state.reviews.length})
                </button>
                <button class="bl-segmented-btn ${state.reviewsFilter === 'unreplied' ? 'is-active' : ''}" type="button" data-rev-filter="unreplied" style="padding: 5px 12px;">
                  Unreplied (${unrepliedCount})
                </button>
                <button class="bl-segmented-btn ${state.reviewsFilter === 'replied' ? 'is-active' : ''}" type="button" data-rev-filter="replied" style="padding: 5px 12px;">
                  Replied (${state.reviews.length - unrepliedCount})
                </button>
              </div>
            </div>

            <div class="row-wrap" style="gap: 10px;">
              <span class="bl-body-sm">Per page:</span>
              <div class="bl-segmented" role="group" aria-label="Reviews per page">
                ${[20, 50, 100].map(size => `
                  <button class="bl-segmented-btn ${state.reviewsPerPage === size ? 'is-active' : ''}" type="button" data-rev-size="${size}" style="padding: 5px 11px;">
                    ${size}
                  </button>
                `).join('')}
              </div>
            </div>
          </div>

          <!-- 5. Reviews Feed -->
          <div class="stack-md">
            ${pageItems.length ? pageItems.map(r => `
              <div class="bl-review-card">
                <div class="row-between">
                  <div class="row-wrap" style="gap: 10px;">
                    <span class="bl-avatar-initials">${r.initials}</span>
                    <div>
                      <div style="font-weight: 700; font-size: 14px;">${r.author}</div>
                      <div class="bl-stars">${'&#9733;'.repeat(r.rating)}</div>
                    </div>
                  </div>
                  <span class="bl-body-sm">${r.date}</span>
                </div>
                <p class="bl-body" style="font-size: 14px;">${r.text}</p>
                ${r.reply
                  ? `<div class="owner-reply-box"><strong>Owner reply:</strong> ${r.reply}</div>`
                  : `<span class="bl-badge bl-badge-warning" style="align-self: flex-start;">Unreplied</span>`}
              </div>
            `).join('') : `
              <div class="bl-card" style="text-align: center; padding: 32px;">
                <p class="bl-body-sm">No reviews match this filter.</p>
              </div>
            `}
          </div>

          <!-- 6. Pagination Bar -->
          ${total > 0 ? `
            <div class="bl-card reviews-pagination">
              <span class="bl-body-sm">
                Showing <strong>${startIdx + 1}&ndash;${endIdx}</strong> of <strong>${total}</strong> reviews
              </span>
              <div class="row-wrap" style="gap: 6px;">
                <button class="bl-btn bl-btn-outline bl-btn-sm" type="button" data-rev-page="${state.reviewsPage - 1}" ${state.reviewsPage <= 1 ? 'disabled' : ''}>
                  &lsaquo; Prev
                </button>
                ${Array.from({ length: totalPages }, (_, i) => i + 1).map(pNum => `
                  <button class="bl-btn ${pNum === state.reviewsPage ? 'bl-btn-primary' : 'bl-btn-outline'} bl-btn-sm page-num-btn" type="button" data-rev-page="${pNum}">
                    ${pNum}
                  </button>
                `).join('')}
                <button class="bl-btn bl-btn-outline bl-btn-sm" type="button" data-rev-page="${state.reviewsPage + 1}" ${state.reviewsPage >= totalPages ? 'disabled' : ''}>
                  Next &rsaquo;
                </button>
              </div>
            </div>
          ` : ''}
        `;
      })()}
    `;

    const batchBtn = document.getElementById('btn-batch-ai-reply');
    if (batchBtn) {
      batchBtn.addEventListener('click', () => {
        state.reviews.forEach(rv => {
          if (!rv.reply) {
            rv.reply = `Thank you so much for your ${rv.stars}-star review, ${rv.author}! We truly appreciate your trust in ${biz.name}.`;
          }
        });
        showToast(`Generated AI replies for all ${unrepliedCount} unreplied reviews`);
        renderBusiness();
      });
    }

    panel.querySelectorAll('[data-reply-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.replyMode = btn.dataset.replyMode;
        renderTabReviews(panel, biz, state.reviews.filter(r => !r.reply).length);
      });
    });
    panel.querySelectorAll('[data-tone]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.replyTone = btn.dataset.tone;
        renderTabReviews(panel, biz, state.reviews.filter(r => !r.reply).length);
      });
    });
    panel.querySelectorAll('[data-stars]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.replyStars = btn.dataset.stars;
        renderTabReviews(panel, biz, state.reviews.filter(r => !r.reply).length);
      });
    });
    panel.querySelectorAll('[data-rev-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.reviewsFilter = btn.dataset.revFilter;
        state.reviewsPage = 1;
        renderTabReviews(panel, biz, state.reviews.filter(r => !r.reply).length);
      });
    });
    panel.querySelectorAll('[data-rev-size]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.reviewsPerPage = Number(btn.dataset.revSize);
        state.reviewsPage = 1;
        renderTabReviews(panel, biz, state.reviews.filter(r => !r.reply).length);
      });
    });
    panel.querySelectorAll('[data-rev-page]').forEach(btn => {
      btn.addEventListener('click', () => {
        const nextPage = Number(btn.dataset.revPage);
        if (nextPage < 1) return;
        state.reviewsPage = nextPage;
        renderTabReviews(panel, biz, state.reviews.filter(r => !r.reply).length);
        const anchor = document.getElementById('reviews-feed-anchor');
        if (anchor) anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    document.getElementById('btn-analyze-reviews').addEventListener('click', () => {
      showToast('AI Insights: Top strengths — clean work, fast crack repair, fair pricing.');
    });
    document.getElementById('btn-reply-now').addEventListener('click', () => {
      const pending = state.reviews.find(r => !r.reply);
      if (pending) {
        pending.reply = window.BL_DATA.aiAnalysis.readyTexts[1].text;
        showToast(`AI reply published to ${pending.author}`);
        renderBusiness();
      }
    });
  }

  /* ---- TAB 3: PERFORMANCE (Period Picker + Trend Chart + Deduplicated Breakdown) ---- */
  function renderTabPerformance(panel) {
    if (!state.perfRange) state.perfRange = '30d';
    const ranges = {
      '7d': {
        label: 'Dec 1 – Dec 7, 2026',
        kpis: [
          { label: 'Total Views', value: 84, delta: '+12%' },
          { label: 'Phone Clicks', value: 1, delta: '±0%' },
          { label: 'Website Clicks', value: 3, delta: '+50%' },
          { label: 'Direction Requests', value: 14, delta: '+17%' }
        ],
        channels: [
          { name: 'Google Search (Mobile)', value: 49, share: 58 },
          { name: 'Google Search (Desktop)', value: 20, share: 24 },
          { name: 'Google Maps (Desktop)', value: 8, share: 10 },
          { name: 'Google Maps (Mobile)', value: 7, share: 8 }
        ],
        pts: '0,68 106,54 212,61 318,42 424,49 530,36 640,30',
        dates: ['Dec 1', 'Dec 2', 'Dec 3', 'Dec 4', 'Dec 5', 'Dec 6', 'Dec 7']
      },
      '30d': {
        label: window.BL_DATA.performance.range,
        kpis: [
          { label: 'Total Views', value: 336, delta: '+18.4%' },
          { label: 'Phone Clicks', value: 1, delta: '±0%' },
          { label: 'Website Clicks', value: 6, delta: '+20.0%' },
          { label: 'Direction Requests', value: 49, delta: '+14.0%' }
        ],
        channels: [
          { name: 'Google Search (Mobile)', value: 194, share: 58 },
          { name: 'Google Search (Desktop)', value: 83, share: 25 },
          { name: 'Google Maps (Desktop)', value: 30, share: 9 },
          { name: 'Google Maps (Mobile)', value: 29, share: 8 }
        ],
        pts: '0,76 90,62 180,68 270,48 360,54 450,38 540,42 640,28',
        dates: ['Nov 10', 'Nov 15', 'Nov 20', 'Nov 25', 'Nov 30', 'Dec 4', 'Dec 8']
      },
      '90d': {
        label: 'Sep 10 – Dec 8, 2026',
        kpis: [
          { label: 'Total Views', value: '1,018', delta: '+26.2%' },
          { label: 'Phone Clicks', value: 9, delta: '+28.5%' },
          { label: 'Website Clicks', value: 24, delta: '+33.3%' },
          { label: 'Direction Requests', value: 142, delta: '+19.3%' }
        ],
        channels: [
          { name: 'Google Search (Mobile)', value: 584, share: 57 },
          { name: 'Google Search (Desktop)', value: 251, share: 25 },
          { name: 'Google Maps (Desktop)', value: 96, share: 9 },
          { name: 'Google Maps (Mobile)', value: 87, share: 9 }
        ],
        pts: '0,84 106,74 212,65 318,58 424,46 530,35 640,24',
        dates: ['Sep 15', 'Oct 1', 'Oct 15', 'Nov 1', 'Nov 15', 'Dec 1', 'Dec 8']
      }
    };
    const cur = ranges[state.perfRange] || ranges['30d'];

    panel.innerHTML = `
      <div class="row-between">
        <div class="bl-body-sm" style="font-weight: 600;">Showing Google Business Profile insights: <strong>${cur.label}</strong></div>
        <div class="bl-segmented" role="group" aria-label="Performance date range">
          ${['7d', '30d', '90d'].map(rg => `
            <button type="button" class="bl-segmented-btn ${state.perfRange === rg ? 'is-active' : ''}" data-perf-range="${rg}" style="padding: 5px 12px; font-size: 12px;">${rg}</button>
          `).join('')}
        </div>
      </div>

      <div class="grid-4">
        ${cur.kpis.map(k => `
          <div class="bl-kpi-card">
            <span class="bl-kpi-label">${k.label}</span>
            <div class="row-between" style="align-items: baseline; margin-top: 4px;">
              <span class="bl-kpi-value">${k.value}</span>
              <span class="${k.delta.startsWith('+') ? 'proj-delta-up' : 'proj-delta-flat'}">${k.delta}</span>
            </div>
          </div>
        `).join('')}
      </div>

      <div class="bl-card stack-md">
        <div class="row-between">
          <div>
            <h3 class="bl-h4">Views &amp; interactions trend</h3>
            <p class="bl-body-sm" style="margin-top: 2px;">Daily discovery volume across Google Search &amp; Google Maps</p>
          </div>
          <span class="bl-badge bl-badge-tint">${state.perfRange} window</span>
        </div>
        <svg viewBox="0 0 640 110" width="100%" height="110" preserveAspectRatio="none" aria-label="Performance trend">
          <defs>
            <linearGradient id="perfAreaGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#8B3DFF" stop-opacity="0.22" />
              <stop offset="100%" stop-color="#8B3DFF" stop-opacity="0.0" />
            </linearGradient>
          </defs>
          <path d="M${cur.pts.split(' ').join(' L')} L640,110 L0,110 Z" fill="url(#perfAreaGrad)" />
          <polyline fill="none" stroke="#8B3DFF" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" points="${cur.pts}" />
        </svg>
        <div class="row-between bl-body-sm" style="font-size: 11px;">
          ${cur.dates.map(d => `<span>${d}</span>`).join('')}
        </div>
      </div>

      <div class="bl-card stack-md">
        <div class="row-between">
          <span class="bl-caption">Discovery Surface Breakdown</span>
          <span class="bl-body-sm" style="font-size: 12px;">Messages: <strong>0</strong> &middot; Bookings: <strong>0</strong></span>
        </div>
        <div class="bar-list">
          ${cur.channels.map(m => `
            <div class="bar-row">
              <div class="bar-row-head">
                <span style="font-weight: 500;">${m.name}</span>
                <span><strong>${m.value}</strong> <span class="bl-body-sm">(${m.share}%)</span></span>
              </div>
              <div class="bl-progress" style="height: 7px;">
                <div class="bl-progress-bar is-blue" style="width: ${m.share}%;"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    panel.querySelectorAll('[data-perf-range]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.perfRange = btn.dataset.perfRange;
        renderTabPerformance(panel);
      });
    });
  }

  /* ---- TAB 4: KEYWORDS (Exact Prod Structure) ---- */
  function renderTabKeywords(panel) {
    const allKw = window.BL_DATA.keywords;
    const maxVal = allKw[0].count;

    panel.innerHTML = `
      <div>
        <p class="bl-body-sm">Search queries that lead users to your business (monthly)</p>
      </div>

      <div class="bl-card stack-md">
        <span class="bl-caption">Top Queries (34)</span>
        <div class="bar-list">
          ${allKw.map(k => `
            <div class="bar-row">
              <div class="bar-row-head">
                <span style="font-weight: 500;">${k.query}</span>
                <strong>${k.count}</strong>
              </div>
              <div class="bl-progress" style="height: 8px;">
                <div class="bl-progress-bar is-blue" style="width: ${Math.max(4, Math.round((k.count / maxVal) * 100))}%;"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  /* ---- TAB 5: MEDIA (Exact Prod Structure: 3 KPIs + Add Photo + 8-col Grid) ---- */
  function renderTabMedia(panel) {
    panel.innerHTML = `
      <div class="grid-3">
        <div class="bl-kpi-card">
          <span class="bl-kpi-label">Business Photos</span>
          <span class="bl-kpi-value">${state.media.length}</span>
        </div>
        <div class="bl-kpi-card">
          <span class="bl-kpi-label">Customer Photos</span>
          <span class="bl-kpi-value">0</span>
        </div>
        <div class="bl-kpi-card">
          <span class="bl-kpi-label">Total Media</span>
          <span class="bl-kpi-value">${state.media.length}</span>
        </div>
      </div>

      <div>
        <button class="bl-btn bl-btn-accent bl-btn-sm" id="btn-add-media">+ Add photo</button>
      </div>

      <div class="bl-card stack-md">
        <div class="row-between">
          <span class="bl-caption">Business Photos</span>
          <span class="bl-body-sm" style="font-size: 11.5px;">Hover a photo to manage or delete</span>
        </div>
        <div class="media-grid">
          ${state.media.map(m => {
            const isConfirm = state.confirmDelMediaId === m.id;
            return `
            <div class="media-tile">
              <div class="row-between">
                <span class="bl-badge ${m.type === 'Cover' ? 'bl-badge-dark' : m.type === 'Profile' ? 'bl-badge-accent' : 'bl-badge-info'}" style="font-size: 10px; padding: 2px 8px;">${m.type}</span>
                <button class="media-tile-del ${isConfirm ? 'is-confirming' : ''}" data-del-media="${m.id}" title="${isConfirm ? 'Click again to confirm deletion' : 'Delete photo'}">
                  ${isConfirm ? 'Delete?' : '&times;'}
                </button>
              </div>
              <div class="media-tile-caption">${m.title}</div>
            </div>
          `;
          }).join('')}
        </div>
      </div>
    `;

    document.getElementById('btn-add-media').addEventListener('click', () => {
      state.confirmDelMediaId = null;
      state.media.unshift({ id: 'm' + Date.now(), type: 'Additional', title: `Asset #${state.media.length + 1}` });
      showToast('Media asset added (local preview)');
      renderTabMedia(panel);
    });

    panel.querySelectorAll('[data-del-media]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const id = btn.dataset.delMedia;
        if (state.confirmDelMediaId !== id) {
          state.confirmDelMediaId = id;
          renderTabMedia(panel);
          return;
        }
        state.confirmDelMediaId = null;
        state.media = state.media.filter(m => m.id !== id);
        showToast('Media asset removed (local preview)');
        renderTabMedia(panel);
      });
    });
  }

  /* ---- TAB 6: POSTS (Exact Prod Structure) ---- */
  function renderTabPosts(panel) {
    panel.innerHTML = `
      <!-- 1. Create Post Card -->
      <div class="bl-card stack-md">
        <div class="row-between">
          <h3 class="bl-h4">Create Post</h3>
          <div class="bl-segmented">
            <button class="bl-segmented-btn ${state.postMode === 'Manual' ? 'is-active' : ''}" data-post-mode="Manual">Manual</button>
            <button class="bl-segmented-btn ${state.postMode === 'AI' ? 'is-active' : ''}" data-post-mode="AI">AI Generate</button>
          </div>
        </div>

        <textarea class="bl-textarea" id="post-textarea" placeholder="Write your post text here...">${state.postMode === 'AI' ? 'Heavy winter thaw ahead in London, ON! Book a complimentary basement waterproofing & foundation inspection before spring runoff begins.' : ''}</textarea>

        <div class="row-wrap">
          <button class="bl-btn bl-btn-primary bl-btn-sm" id="btn-publish-post">Publish Now</button>
          <input type="datetime-local" class="bl-input" id="post-schedule-dt" style="width: auto; height: 34px; font-size: 12.5px;" />
          <button class="bl-btn bl-btn-outline bl-btn-sm" id="btn-schedule-post">Schedule</button>
        </div>
      </div>

      <!-- 2. Auto-Post AI Accordion -->
      <div class="bl-accordion">
        <div class="bl-accordion-item ${state.autoPostOpen ? 'is-open' : ''}">
          <button class="bl-accordion-trigger" id="btn-toggle-autopost" type="button" style="padding: 16px 22px;">
            <span class="row-wrap" style="gap: 10px; font-weight: 600;">
              <span class="bl-dot bl-dot-success"></span>
              <span>Auto-Post AI</span>
            </span>
            <span>${window.blIcon('chevronDown', 13)}</span>
          </button>
          <div class="bl-accordion-content">
            Automated AI posting is active — publishes geo-targeted updates weekly based on your top local keywords.
          </div>
        </div>
      </div>

      <!-- 3. Posts Feed -->
      <div class="stack-md">
        <div class="row-between">
          <span class="bl-caption">${state.posts.length} shown &bull; 45 posts</span>
          <button class="bl-btn bl-btn-outline bl-btn-sm" id="btn-refresh-posts">Refresh</button>
        </div>

        ${state.posts.map(post => `
          <div class="bl-card stack-md" style="gap: 12px; padding: 20px;">
            <div class="row-between">
              <div class="row-wrap" style="gap: 8px;">
                <span class="bl-badge ${post.status === 'Live' ? 'bl-badge-success' : 'bl-badge-info'}">${post.status}</span>
                <span class="bl-badge bl-badge-neutral">${post.type}</span>
                <span class="bl-body-sm">${post.date}</span>
              </div>
              <div class="row-wrap" style="gap: 6px;">
                <button class="bl-btn bl-btn-ghost bl-btn-sm" data-edit-post="${post.id}">Edit</button>
                <button class="bl-btn bl-btn-ghost bl-btn-sm" data-del-post="${post.id}" style="color: var(--bl-red-600);">Delete</button>
              </div>
            </div>
            <p class="bl-body" style="font-size: 14px;">${post.text}</p>
          </div>
        `).join('')}
      </div>
    `;

    panel.querySelectorAll('[data-post-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.postMode = btn.dataset.postMode;
        renderTabPosts(panel);
      });
    });

    document.getElementById('btn-toggle-autopost').addEventListener('click', () => {
      state.autoPostOpen = !state.autoPostOpen;
      renderTabPosts(panel);
    });

    document.getElementById('btn-publish-post').addEventListener('click', () => {
      const txt = document.getElementById('post-textarea').value.trim();
      if (!txt) return showToast('Write post text first');
      state.posts.unshift({ id: 'p' + Date.now(), status: 'Live', type: 'Standard', date: 'Just now', text: txt });
      showToast('Post published (local preview)');
      renderTabPosts(panel);
    });

    document.getElementById('btn-schedule-post').addEventListener('click', () => {
      const txt = document.getElementById('post-textarea').value.trim();
      const dt = document.getElementById('post-schedule-dt').value || 'Scheduled';
      if (!txt) return showToast('Write post text first');
      state.posts.unshift({ id: 'p' + Date.now(), status: 'Scheduled', type: 'Scheduled', date: dt.replace('T', ', '), text: txt });
      showToast('Post scheduled (local preview)');
      renderTabPosts(panel);
    });

    document.getElementById('btn-refresh-posts').addEventListener('click', () => showToast('Posts refreshed'));
    panel.querySelectorAll('[data-edit-post]').forEach(btn => {
      btn.addEventListener('click', () => showToast('Edit post mode (local preview)'));
    });
    panel.querySelectorAll('[data-del-post]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.posts = state.posts.filter(p => p.id !== btn.dataset.delPost);
        showToast('Post deleted (local preview)');
        renderTabPosts(panel);
      });
    });
  }

  /* ---- TAB 1: AI ANALYSIS (Paid Feature Gate + Actionable Diagnostic Hub) ---- */
  function updateBalanceUI() {
    const btn = document.getElementById('btn-balance');
    if (btn) btn.innerHTML = `Balance &bull; $${state.balance.toFixed(2)}`;
  }

  function renderTabAI(panel, biz) {
    const ai = window.BL_DATA.aiAnalysis;
    const price = state.aiAuditPrice;
    const isUnlocked = Boolean(state.aiUnlockedByBiz[biz.id]);
    const hasEnoughBalance = state.balance >= price;

    if (!isUnlocked) {
      const nextBalance = Math.max(0, state.balance - price).toFixed(2);
      panel.innerHTML = `
        <section class="bl-card ai-paywall-card stack-md">
          <div class="row-between">
            <div class="row-wrap" style="gap: 8px;">
              <span class="bl-badge bl-badge-accent">Paid Feature</span>
              <span class="bl-badge bl-badge-tint">$${price.toFixed(2)} per audit</span>
            </div>
            <span class="bl-body-sm">Current balance: <strong>$${state.balance.toFixed(2)}</strong></span>
          </div>

          <div>
            <h3 class="bl-h2" style="margin-bottom: 6px;">AI Profile Analysis for ${biz.name}</h3>
            <p class="bl-body" style="max-width: 720px;">
              Get a complete AI-powered audit of your Google Business Profile, Website Local SEO, Search Keywords, Reviews, and a 30-day execution plan with ready-to-publish texts.
            </p>
          </div>

          <div class="ai-billing-box ${hasEnoughBalance ? '' : 'is-insufficient'}">
            <div class="ai-billing-text">
              ${hasEnoughBalance
                ? `<strong>Paid action notice:</strong> Running this AI Analysis costs <strong>$${price.toFixed(2)}</strong>. The amount will be deducted from your BridgeLocal balance (<strong>$${state.balance.toFixed(2)}</strong> &rarr; <strong>$${nextBalance}</strong>) only after you confirm below.`
                : `<strong>Insufficient balance:</strong> Running this AI Analysis costs <strong>$${price.toFixed(2)}</strong>, but your current balance is <strong>$${state.balance.toFixed(2)}</strong>. Please top up your balance to continue.`}
            </div>
            <div class="row-wrap" style="gap: 10px;">
              <button class="bl-btn bl-btn-primary" type="button" id="btn-unlock-ai" ${hasEnoughBalance ? '' : 'disabled'}>
                Run AI Analysis ($${price.toFixed(2)})
              </button>
            </div>
          </div>

          <div>
            <div class="bl-label" style="margin-bottom: 10px;">What is included in this $${price.toFixed(2)} audit</div>
            <div class="ai-value-grid">
              <div class="ai-value-item">
                <span class="ai-value-dot">1</span>
                <div>
                  <div class="ai-value-title">Profile Score &amp; 9-Signal Breakdown</div>
                  <div class="ai-value-desc">Pinpoints exact score gaps across completeness, categories, keywords &amp; media.</div>
                </div>
              </div>
              <div class="ai-value-item">
                <span class="ai-value-dot">2</span>
                <div>
                  <div class="ai-value-title">Critical Issues (Problem &rarr; Impact &rarr; Solution)</div>
                  <div class="ai-value-desc">Shows where you are losing customers right now and how to fix it.</div>
                </div>
              </div>
              <div class="ai-value-item">
                <span class="ai-value-dot">3</span>
                <div>
                  <div class="ai-value-title">11-Point Website Local SEO Audit</div>
                  <div class="ai-value-desc">Checks JSON-LD schema, H1 structure, Meta tags, Open Graph &amp; UTM tracking.</div>
                </div>
              </div>
              <div class="ai-value-item">
                <span class="ai-value-dot">4</span>
                <div>
                  <div class="ai-value-title">Keywords, Reviews &amp; Performance Deep-Dive</div>
                  <div class="ai-value-desc">Untapped local search terms, sentiment patterns &amp; Maps vs Search insights.</div>
                </div>
              </div>
              <div class="ai-value-item">
                <span class="ai-value-dot">5</span>
                <div>
                  <div class="ai-value-title">30-Day Step-by-Step Action Plan</div>
                  <div class="ai-value-desc">Interactive weekly checklist to track improvements across your team.</div>
                </div>
              </div>
              <div class="ai-value-item">
                <span class="ai-value-dot">6</span>
                <div>
                  <div class="ai-value-title">Ready-to-Use AI Texts (1-Click Apply)</div>
                  <div class="ai-value-desc">Optimized GBP description &amp; review replies you can publish in 1 click.</div>
                </div>
              </div>
            </div>
          </div>

          <p class="bl-body-sm" style="opacity: 0.85;">
            No charge until you click <strong>Run AI Analysis ($${price.toFixed(2)})</strong>. Once generated, you can revisit this report anytime for free.
          </p>
        </section>
      `;

      document.getElementById('btn-unlock-ai').addEventListener('click', () => {
        if (state.balance < price) return;
        state.balance = Math.max(0, Number((state.balance - price).toFixed(2)));
        state.aiUnlockedByBiz[biz.id] = true;
        state.aiConfirmRerun = false;
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        state.aiLastAnalyzed = `Dec 11, 2026 · ${timeStr}`;
        updateBalanceUI();
        showToast(`Charged $${price.toFixed(2)} · AI Analysis unlocked`);
        renderBusiness();
      });
      return;
    }

    const totalTasks = ai.actionPlan.reduce((acc, s) => acc + s.items.length, 0);
    const doneTasks = Object.values(state.aiChecklist).filter(Boolean).length;
    const tasksPct = totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0;

    const scoreTone = ai.score >= 80 ? 'success' : ai.score >= 60 ? 'warning' : 'danger';
    const scoreVerdict = ai.score >= 80
      ? 'Strong profile health — focus on scaling content & AI visibility'
      : ai.score >= 60
        ? 'Solid reputation foundation, but Website SEO & Q&A are holding back leads'
        : 'Critical profile gaps — immediate action needed to stop losing local traffic';

    const ringRadius = 38;
    const ringCircumference = 2 * Math.PI * ringRadius;
    const ringOffset = ringCircumference - (ai.score / 100) * ringCircumference;

    const categoryTabMap = {
      'Profile Completeness': 'profile',
      'Categories & Attributes': 'profile',
      'Reviews & Sentiment': 'reviews',
      'Owner Replies Speed': 'reviews',
      'Google Posts Activity': 'posts',
      'Local Keywords Fit': 'keywords',
      'Media Freshness': 'media',
      'Q&A & Messaging': 'reviews',
      'Website Local SEO': 'wordpress'
    };

    const recTabMap = ['wordpress', 'performance', 'reviews', 'media'];
    const sortedBreakdown = [...ai.breakdown].sort((a, b) => (a.score / a.max) - (b.score / b.max));

    panel.innerHTML = `
      <!-- 1. AI Score Hero Card -->
      <section class="bl-card ai-hero-card">
        <div class="ai-hero-left">
          <div class="ai-score-ring is-${scoreTone}" aria-label="Profile Score ${ai.score} out of 100">
            <svg viewBox="0 0 92 92" width="92" height="92">
              <circle class="ai-ring-track" cx="46" cy="46" r="${ringRadius}" />
              <circle class="ai-ring-fill" cx="46" cy="46" r="${ringRadius}"
                stroke-dasharray="${ringCircumference.toFixed(1)}"
                stroke-dashoffset="${ringOffset.toFixed(1)}" />
            </svg>
            <div class="ai-ring-center">
              <span class="ai-ring-num">${ai.score}</span>
              <span class="ai-ring-max">/100</span>
            </div>
          </div>

          <div class="ai-hero-info">
            <div class="row-wrap" style="gap: 8px; margin-bottom: 6px;">
              <span class="bl-caption">AI Profile Audit</span>
              <span class="bl-badge bl-badge-${scoreTone}">
                ${ai.score >= 80 ? 'Strong' : ai.score >= 60 ? 'Needs Attention' : 'Critical'}
              </span>
              <span class="bl-badge bl-badge-tint">${doneTasks}/${totalTasks} plan tasks done</span>
            </div>
            <h3 class="bl-h3" style="margin-bottom: 4px;">${scoreVerdict}</h3>
            <p class="bl-body-sm">Last analyzed: ${state.aiLastAnalyzed} &middot; ${biz.name}</p>
          </div>
        </div>

        <div class="ai-hero-actions">
          <button class="bl-btn bl-btn-outline bl-btn-sm" id="btn-export-ai">Copy Summary</button>
          <button class="bl-btn bl-btn-primary bl-btn-sm" id="btn-rerun-ai">Run New Analysis ($${price.toFixed(2)})</button>
        </div>
      </section>

      ${state.aiConfirmRerun ? `
        <section class="ai-confirm-bar">
          <div class="ai-confirm-text">
            <strong>Confirm paid re-analysis:</strong> Running a fresh AI audit will charge <strong>$${price.toFixed(2)}</strong> from your balance (<strong>$${state.balance.toFixed(2)}</strong> &rarr; <strong>$${Math.max(0, state.balance - price).toFixed(2)}</strong>).
          </div>
          <div class="row-wrap" style="gap: 8px;">
            <button class="bl-btn bl-btn-outline bl-btn-sm" type="button" id="btn-cancel-rerun">Cancel</button>
            <button class="bl-btn bl-btn-primary bl-btn-sm" type="button" id="btn-confirm-rerun" ${hasEnoughBalance ? '' : 'disabled'}>
              Confirm &amp; Pay $${price.toFixed(2)}
            </button>
          </div>
        </section>
      ` : ''}

      <!-- 2. Diagnostic Grid: Score Breakdown + Critical Issues & Strengths -->
      <section class="grid-asymmetric">
        <div class="bl-card stack-md">
          <div class="row-between">
            <div>
              <h4 class="bl-h4">Score Breakdown</h4>
              <p class="bl-body-sm" style="margin-top: 2px;">Sorted by lowest score first &middot; Click any row to fix</p>
            </div>
            <span class="bl-badge bl-badge-neutral">${ai.breakdown.length} signals</span>
          </div>

          <div class="ai-breakdown-list">
            ${sortedBreakdown.map(item => {
              const pct = Math.round((item.score / item.max) * 100);
              const barColor = item.status === 'success' ? 'is-green' : item.status === 'warning' ? 'is-amber' : 'is-red';
              const targetTab = categoryTabMap[item.category] || 'profile';
              return `
                <button class="ai-breakdown-row" type="button" data-jump-tab="${targetTab}" title="Open ${targetTab} tab">
                  <div class="ai-breakdown-top">
                    <span class="ai-breakdown-name">${item.category}</span>
                    <span class="ai-breakdown-val">
                      <strong>${item.score}/${item.max}</strong>
                      <span class="ai-jump-arrow">&rarr;</span>
                    </span>
                  </div>
                  <div class="bl-progress" style="height: 6px;">
                    <div class="bl-progress-bar ${barColor}" style="width: ${Math.max(pct, 4)}%;"></div>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <div class="stack-md">
          <div class="bl-card stack-md ai-issues-card">
            <div class="row-between">
              <h4 class="bl-h4">Critical Issues</h4>
              <span class="bl-badge bl-badge-danger">Losing traffic</span>
            </div>
            <div class="stack-md" style="gap: 10px;">
              ${ai.criticalIssues.map((issue, idx) => `
                <div class="ai-issue-item">
                  <div class="ai-issue-title">${idx + 1}. ${issue.title}</div>
                  <div class="ai-issue-meta"><strong>Problem:</strong> ${issue.problem}</div>
                  <div class="ai-issue-meta"><strong>Impact:</strong> ${issue.impact}</div>
                  <div class="ai-issue-meta"><strong>Solution:</strong> ${issue.solution}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <div class="bl-card stack-md">
            <div class="row-between">
              <h4 class="bl-h4">What's Done Well</h4>
              <span class="bl-badge bl-badge-success">${ai.doneWell.length} strengths</span>
            </div>
            <ul class="bl-check-list">
              ${ai.doneWell.map(x => `<li>${x}</li>`).join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- 3. Prioritized Recommendations -->
      <section class="bl-card stack-md">
        <div class="row-between">
          <div>
            <h4 class="bl-h4">Prioritized Recommendations</h4>
            <p class="bl-body-sm" style="margin-top: 2px;">Highest-impact fixes ordered by urgency and ROI</p>
          </div>
          <span class="bl-badge bl-badge-tint">${ai.recommendations.length} actions</span>
        </div>

        <div class="ai-rec-list">
          ${ai.recommendations.map((r, idx) => {
            const targetTab = recTabMap[idx] || 'profile';
            return `
              <div class="ai-rec-item">
                <div class="ai-rec-top">
                  <div class="ai-rec-main">
                    <span class="bl-badge bl-badge-${r.tone}">${r.priority}</span>
                    <div>
                      <div class="ai-rec-title">${r.title}</div>
                      <div class="bl-body-sm" style="margin-top: 3px;">Est. time: ${r.time} &middot; Expected impact: <strong>${r.impact}</strong></div>
                    </div>
                  </div>
                  <button class="bl-btn bl-btn-outline bl-btn-sm" type="button" data-jump-tab="${targetTab}">
                    Open ${targetTab.charAt(0).toUpperCase() + targetTab.slice(1)} &rarr;
                  </button>
                </div>
                ${r.steps && r.steps.length ? `
                  <ul class="ai-rec-steps">
                    ${r.steps.map(s => `<li>${s}</li>`).join('')}
                  </ul>
                ` : ''}
                ${r.snippet ? `
                  <div class="ai-rec-snippet">
                    <div class="row-between" style="margin-bottom: 4px;">
                      <span class="bl-caption" style="color: var(--bl-purple-700);">${r.snippetLabel || 'Ready Snippet'}</span>
                      <button class="bl-btn bl-btn-outline bl-btn-sm" type="button" data-copy-snippet="${idx}">Copy</button>
                    </div>
                    <p class="bl-body-sm" style="color: var(--text-primary);">${r.snippet}</p>
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <!-- 4. Execution Grid: Interactive Action Plan + 1-Click Ready-to-Use Content -->
      <section class="grid-2">
        <div class="bl-card stack-md">
          <div class="row-between">
            <div>
              <h4 class="bl-h4">Step-by-Step Action Plan</h4>
              <p class="bl-body-sm" style="margin-top: 2px;">Track your 30-day execution progress</p>
            </div>
            <span class="bl-badge ${doneTasks === totalTasks ? 'bl-badge-success' : 'bl-badge-tint'}">${doneTasks}/${totalTasks} (${tasksPct}%)</span>
          </div>

          <div class="bl-progress" style="height: 6px;">
            <div class="bl-progress-bar is-green" style="width: ${tasksPct}%;"></div>
          </div>

          <div class="stack-md" style="gap: 12px;">
            ${ai.actionPlan.map((step, sIdx) => `
              <div class="ai-week-box">
                <div class="ai-week-title"><span class="bl-step-index">0${sIdx + 1}&rarr;</span> ${step.week}</div>
                <div class="ai-checklist">
                  ${step.items.map((it, iIdx) => {
                    const key = `${sIdx}-${iIdx}`;
                    const checked = Boolean(state.aiChecklist[key]);
                    return `
                      <label class="ai-check-item ${checked ? 'is-done' : ''}">
                        <input type="checkbox" data-ai-check="${key}" ${checked ? 'checked' : ''} />
                        <span>${it}</span>
                      </label>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="bl-card stack-md">
          <div class="row-between">
            <div>
              <h4 class="bl-h4">Ready-to-Use AI Content</h4>
              <p class="bl-body-sm" style="margin-top: 2px;">Apply directly to your profile or publish in 1 click</p>
            </div>
          </div>

          <div class="stack-md" style="gap: 12px;">
            ${ai.readyTexts.map((rt, idx) => {
              const isDesc = idx === 0;
              const isApplied = isDesc ? state.aiAppliedDesc : state.aiAppliedReply;
              const actionLabel = isDesc
                ? (isApplied ? 'Applied to Profile ✓' : 'Apply to Profile')
                : (isApplied ? 'Reply Published ✓' : 'Publish Reply');
              return `
                <div class="ai-ready-card">
                  <div class="row-between" style="margin-bottom: 8px;">
                    <span class="bl-caption" style="color: var(--bl-purple-700);">${rt.label}</span>
                    <div class="row-wrap" style="gap: 6px;">
                      <button class="bl-btn bl-btn-outline bl-btn-sm" type="button" data-copy-idx="${idx}">Copy</button>
                      <button class="bl-btn ${isApplied ? 'bl-btn-outline' : 'bl-btn-primary'} bl-btn-sm" type="button" data-apply-idx="${idx}" ${isApplied ? 'disabled' : ''}>
                        ${actionLabel}
                      </button>
                    </div>
                  </div>
                  <p class="bl-body" style="font-size: 13.5px;">${rt.text}</p>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </section>

      <!-- 5. Deep-Dive Channel Audits -->
      <div class="ai-section-divider">
        <span class="bl-caption">Deep-Dive Audits</span>
        <span class="bl-body-sm">Detailed breakdown across Website, Keywords, Reviews, Performance &amp; Media</span>
      </div>

      <!-- 5a. Website SEO Analysis (11-point technical checklist) -->
      <section class="bl-card stack-md">
        <div class="row-between">
          <div>
            <h4 class="bl-h4">Website SEO Analysis</h4>
            <p class="bl-body-sm" style="margin-top: 2px;">11-point on-page, schema, technical &amp; tracking audit</p>
          </div>
          <button class="bl-btn bl-btn-outline bl-btn-sm" type="button" data-jump-tab="wordpress">Fix in WordPress &rarr;</button>
        </div>

        <div class="ai-seo-grid">
          ${ai.websiteSeoAnalysis.map(item => {
            const icon = item.status === 'success' ? '&#10003;' : item.status === 'warning' ? '!' : '&#10005;';
            return `
              <div class="ai-seo-item is-${item.status}">
                <span class="ai-seo-icon is-${item.status}">${icon}</span>
                <div>
                  <div class="ai-seo-label">${item.label}</div>
                  <div class="ai-seo-detail">${item.detail}</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <!-- 5b. Search Keywords + Reviews Analysis -->
      <section class="grid-2">
        <div class="bl-card stack-md">
          <div class="row-between">
            <div>
              <h4 class="bl-h4">Search Keywords Analysis</h4>
              <p class="bl-body-sm" style="margin-top: 2px;">Query visibility &amp; untapped local terms</p>
            </div>
            <button class="bl-btn bl-btn-outline bl-btn-sm" type="button" data-jump-tab="keywords">Keywords &rarr;</button>
          </div>

          <div class="stack-md" style="gap: 10px;">
            <div>
              <div class="bl-label" style="margin-bottom: 6px;">Top queries</div>
              <div class="row-wrap" style="gap: 6px;">
                ${ai.keywordsAnalysis.topQueries.map(q => `<span class="bl-badge bl-badge-success">${q}</span>`).join('')}
              </div>
            </div>
            <div>
              <div class="bl-label" style="margin-bottom: 6px;">Untapped potential</div>
              <div class="row-wrap" style="gap: 6px;">
                ${ai.keywordsAnalysis.untappedPotential.map(q => `<span class="bl-badge bl-badge-warning">${q}</span>`).join('')}
              </div>
            </div>
            <div style="padding: 12px 14px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);">
              <div class="row-between" style="margin-bottom: 8px;">
                <span class="bl-label">Recommended keywords for description</span>
                <button class="bl-btn bl-btn-outline bl-btn-sm" type="button" id="btn-copy-kw">Copy all</button>
              </div>
              <div class="row-wrap" style="gap: 6px;">
                ${ai.keywordsAnalysis.recommendedKeywords.map(k => `<span class="bl-badge bl-badge-tint">${k}</span>`).join('')}
              </div>
            </div>
          </div>
        </div>

        <div class="bl-card stack-md">
          <div class="row-between">
            <div>
              <h4 class="bl-h4">Reviews Analysis</h4>
              <p class="bl-body-sm" style="margin-top: 2px;">Sentiment, owner responsiveness &amp; alerts</p>
            </div>
            <button class="bl-btn bl-btn-outline bl-btn-sm" type="button" data-jump-tab="reviews">Reviews &rarr;</button>
          </div>

          <div class="kv-list">
            <div class="kv-row">
              <span class="kv-key">Overall</span>
              <span class="kv-val" style="max-width: 72%;">${ai.reviewsAnalysis.overall}</span>
            </div>
            <div class="kv-row">
              <span class="kv-key">Response rate</span>
              <span class="kv-val"><span class="bl-badge bl-badge-success">${ai.reviewsAnalysis.responseRate}</span></span>
            </div>
            <div class="kv-row">
              <span class="kv-key">Positive patterns</span>
              <span class="kv-val" style="max-width: 72%; font-weight: 500;">${ai.reviewsAnalysis.positivePatterns}</span>
            </div>
            <div class="kv-row">
              <span class="kv-key">Negative patterns</span>
              <span class="kv-val" style="max-width: 72%; font-weight: 500;">${ai.reviewsAnalysis.negativePatterns}</span>
            </div>
            <div class="kv-row">
              <span class="kv-key">Warnings</span>
              <span class="kv-val" style="max-width: 72%; color: #B45309;">${ai.reviewsAnalysis.warnings}</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 5c. Performance + Media & Posts Analysis -->
      <section class="grid-2">
        <div class="bl-card stack-md">
          <div class="row-between">
            <div>
              <h4 class="bl-h4">Performance Analysis</h4>
              <p class="bl-body-sm" style="margin-top: 2px;">Views, Maps vs Search &amp; conversion actions</p>
            </div>
            <button class="bl-btn bl-btn-outline bl-btn-sm" type="button" data-jump-tab="performance">Performance &rarr;</button>
          </div>
          <ul class="ai-insight-list">
            ${ai.performanceAnalysis.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>

        <div class="bl-card stack-md">
          <div class="row-between">
            <div>
              <h4 class="bl-h4">Media &amp; Posts Analysis</h4>
              <p class="bl-body-sm" style="margin-top: 2px;">Visual freshness &amp; publishing cadence</p>
            </div>
            <div class="row-wrap" style="gap: 6px;">
              <button class="bl-btn bl-btn-outline bl-btn-sm" type="button" data-jump-tab="media">Media &rarr;</button>
              <button class="bl-btn bl-btn-outline bl-btn-sm" type="button" data-jump-tab="posts">Posts &rarr;</button>
            </div>
          </div>
          <ul class="ai-insight-list">
            ${ai.mediaPostsAnalysis.map(item => `<li>${item}</li>`).join('')}
          </ul>
        </div>
      </section>

      <!-- Subtle Technical Footnote -->
      <div class="ai-tech-footnote">
        <span>Analysis engine: ${ai.model}</span>
        <span>Tokens used: ${ai.tokens}</span>
      </div>
    `;

    panel.querySelectorAll('[data-jump-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.activeTab = btn.dataset.jumpTab;
        renderBusiness();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    panel.querySelectorAll('[data-ai-check]').forEach(cb => {
      cb.addEventListener('change', () => {
        state.aiChecklist[cb.dataset.aiCheck] = cb.checked;
        renderTabAI(panel, biz);
      });
    });

    panel.querySelectorAll('[data-copy-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const text = ai.readyTexts[Number(btn.dataset.copyIdx)].text;
        if (navigator.clipboard) navigator.clipboard.writeText(text).catch(() => {});
        showToast('Copied text to clipboard');
      });
    });

    panel.querySelectorAll('[data-copy-snippet]').forEach(btn => {
      btn.addEventListener('click', () => {
        const rec = ai.recommendations[Number(btn.dataset.copySnippet)];
        if (rec && rec.snippet) {
          if (navigator.clipboard) navigator.clipboard.writeText(rec.snippet).catch(() => {});
          showToast('Copied recommendation snippet');
        }
      });
    });

    document.getElementById('btn-copy-kw').addEventListener('click', () => {
      const kws = ai.keywordsAnalysis.recommendedKeywords.join(', ');
      if (navigator.clipboard) navigator.clipboard.writeText(kws).catch(() => {});
      showToast('Copied recommended keywords');
    });

    panel.querySelectorAll('[data-apply-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.applyIdx);
        if (idx === 0) {
          biz.profile.description = ai.readyTexts[0].text;
          state.aiAppliedDesc = true;
          showToast('Updated GBP Description in Profile');
          renderTabAI(panel, biz);
        } else {
          const targetReview = state.reviews.find(r => r.author.includes('Sarah')) || state.reviews.find(r => !r.reply);
          if (targetReview) {
            targetReview.reply = ai.readyTexts[1].text;
            state.aiAppliedReply = true;
            showToast(`Published AI reply to ${targetReview.author}`);
            renderBusiness();
          } else {
            showToast('All reviews already have replies');
          }
        }
      });
    });

    document.getElementById('btn-export-ai').addEventListener('click', () => {
      const summary = `${biz.name} — AI Profile Score: ${ai.score}/100\nCritical Issues:\n- ${ai.criticalIssues.map(i => `${i.title}: ${i.problem}`).join('\n- ')}`;
      if (navigator.clipboard) navigator.clipboard.writeText(summary).catch(() => {});
      showToast('Audit summary copied to clipboard');
    });

    document.getElementById('btn-rerun-ai').addEventListener('click', () => {
      state.aiConfirmRerun = !state.aiConfirmRerun;
      renderTabAI(panel, biz);
    });

    if (state.aiConfirmRerun) {
      document.getElementById('btn-cancel-rerun').addEventListener('click', () => {
        state.aiConfirmRerun = false;
        renderTabAI(panel, biz);
      });
      document.getElementById('btn-confirm-rerun').addEventListener('click', () => {
        if (state.balance < price) {
          showToast('Insufficient balance for AI Analysis');
          return;
        }
        state.balance = Math.max(0, Number((state.balance - price).toFixed(2)));
        state.aiConfirmRerun = false;
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        state.aiLastAnalyzed = `Dec 11, 2026 · ${timeStr}`;
        updateBalanceUI();
        showToast(`Charged $${price.toFixed(2)} · AI Profile Audit refreshed`);
        renderTabAI(panel, biz);
      });
    }
  }

  /* ---- TAB 8: WORDPRESS (Exact 2-Column Prod Layout) ---- */
  function renderTabWordPress(panel, biz) {
    panel.innerHTML = `
      <div class="grid-asymmetric">
        <div class="bl-card stack-md">
          <div>
            <h3 class="bl-h4">Connect WordPress for ${biz.name}</h3>
            <p class="bl-body-sm" style="margin-top: 6px;">Connect using WordPress 5.6+ Application Passwords to sync content and local SEO updates.</p>
          </div>

          <div class="bl-field">
            <label class="bl-label" for="wp-url">WORDPRESS SITE URL</label>
            <input id="wp-url" class="bl-input" type="url" value="${biz.website}" placeholder="https://example.com" />
          </div>
          <div class="bl-field">
            <label class="bl-label" for="wp-user">USERNAME</label>
            <input id="wp-user" class="bl-input" type="text" placeholder="Username" />
          </div>
          <div class="bl-field">
            <label class="bl-label" for="wp-pass">APPLICATION PASSWORD</label>
            <input id="wp-pass" class="bl-input" type="password" placeholder="xxxx xxxx xxxx xxxx xxxx xxxx" />
          </div>

          ${state.wpStatus ? `
            <div class="bl-badge ${state.wpStatus.ok ? 'bl-badge-success' : 'bl-badge-danger'}" style="padding: 10px 14px; border-radius: var(--radius-block); white-space: normal;">
              ${state.wpStatus.msg}
            </div>
          ` : ''}

          <div>
            <button class="bl-btn bl-btn-primary" id="btn-wp-connect">Test &amp; Connect</button>
          </div>
        </div>

        <div class="bl-card bl-card-tint stack-md">
          <span class="bl-caption" style="color: var(--bl-purple-700);">How to get an Application Password</span>
          <div class="stack-md" style="gap: 12px;">
            ${window.BL_DATA.wpSteps.map((step, i) => `
              <div style="display: flex; gap: 12px; align-items: flex-start; font-size: 13.5px;">
                <span class="bl-step-index" style="flex-shrink: 0; margin-top: 2px;">0${i + 1}&rarr;</span>
                <span>${step}</span>
              </div>
            `).join('')}
          </div>
          <div style="margin-top: auto; padding-top: 12px; border-top: 1px solid var(--bl-purple-200); font-size: 12px; color: var(--text-secondary);">
            You can revoke this Application Password at any time in your WordPress profile without changing your main password.
          </div>
        </div>
      </div>
    `;

    document.getElementById('btn-wp-connect').addEventListener('click', () => {
      const url = document.getElementById('wp-url').value.trim();
      const user = document.getElementById('wp-user').value.trim();
      const pass = document.getElementById('wp-pass').value.trim();
      if (!url || !user || !pass) {
        state.wpStatus = { ok: false, msg: 'Please fill in WordPress Site URL, Username, and Application Password.' };
      } else {
        state.wpStatus = { ok: true, msg: `Connected to ${url} as "${user}" (local preview).` };
        showToast('WordPress test succeeded (local preview)');
      }
      renderTabWordPress(panel, biz);
    });
  }

  /* ------------------------------------------------------------------------
     GLOBAL SHELL EVENTS & INITIAL RENDER
     ------------------------------------------------------------------------ */
  function render() {
    const pageCtx = {
      getLang: () => state.lang,
      setTopbar: title => {
        topbarTitle.textContent = title;
        topbarBadge.style.display = 'none';
      },
      showToast,
      openProjectsList: () => {
        state.view = 'projects';
        syncUrl();
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      openProjectDetail: (projId, projTab) => {
        state.view = 'project-detail';
        syncUrl(false, { projId, projTab });
        render();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      syncProjectTabUrl: (projId, projTab) => {
        syncUrl(true, { projId, projTab });
      }
    };

    if (state.view !== 'task-tracker') {
      document.body.classList.remove('is-task-tracker');
    }

    const routeMap = {
      'task-tracker': () => {
        document.body.classList.add('is-task-tracker');
        window.BL_TASK_TRACKER.render(root, {
          onExit: () => {
            document.body.classList.remove('is-task-tracker');
            window.BL_NAVIGATE(state.prevViewBeforeTracker || 'dashboard');
          }
        });
      },
      dashboard: () => renderDashboard(),
      business: () => renderBusiness(),
      projects: () => window.BL_PROJECTS.renderList(root, pageCtx),
      'project-detail': () => window.BL_PROJECTS.renderDetail(root, pageCtx),
      'client-portal': () => {
        document.body.classList.remove('is-client-standalone');
        window.BL_PAGES_CORE.renderClientPortal(root, pageCtx);
      },
      'client-view': () => {
        const opts = state.clientViewOpts;
        state.clientViewOpts = null;
        window.BL_CLIENT_VIEW.render(root, pageCtx, opts);
      },
      chat: () => window.BL_PAGES_CORE.renderChat(root, pageCtx),
      leads: () => window.BL_PAGES_CORE.renderLeads(root, pageCtx),
      forms: () => window.BL_PAGES_CORE.renderForms(root, pageCtx),
      'form-insights': () => window.BL_PAGES_CORE.renderFormInsights(root, pageCtx),
      'business-scan': () => window.BL_PAGES_CORE.renderBusinessScan(root, pageCtx),
      scheduler: () => window.BL_PAGES_CORE.renderScheduler(root, pageCtx),
      'seo-projects': () => window.BL_PAGES_SEO.renderSeoProjects(root, pageCtx),
      'keyword-tracking': () => window.BL_PAGES_SEO.renderKeywordTracking(root, pageCtx),
      'ai-visibility': () => window.BL_PAGES_SEO.renderAIVisibility(root, pageCtx),
      'ai-readiness': () => window.BL_PAGES_SEO.renderAIReadiness(root, pageCtx),
      'ai-prompt-studio': () => window.BL_PAGES_SEO.renderAIPromptStudio(root, pageCtx),
      'grid-scan': () => window.BL_PAGES_SEO.renderGridScan(root, pageCtx),
      listings: () => window.BL_PAGES_SEO.renderListings(root, pageCtx),
      ads: () => window.BL_PAGES_TRAFFIC.renderAds(root, pageCtx),
      analytics: () => window.BL_PAGES_TRAFFIC.renderAnalytics(root, pageCtx),
      'organic-conversions': () => window.BL_PAGES_TRAFFIC.renderOrganicConversions(root, pageCtx),
      tools: () => window.BL_PAGES_TRAFFIC.renderTools(root, pageCtx),
      'admin-tools': () => window.BL_PAGES_TRAFFIC.renderAdminTools(root, pageCtx),
      docs: () => window.BL_PAGES_TRAFFIC.renderDocs(root, pageCtx),
      settings: () => window.BL_PAGES_TRAFFIC.renderSettings(root, pageCtx)
    };

    (routeMap[state.view] || routeMap.dashboard)();
  }

  // Hydrate all declarative linear SVG icons ([data-icon])
  document.querySelectorAll('[data-icon]').forEach(el => {
    const name = el.getAttribute('data-icon');
    const size = el.classList.contains('nav-chevron') ? 13 : 16;
    el.innerHTML = window.blIcon(name, size);
  });

  document.getElementById('btn-collapse').addEventListener('click', () => {
    const sb = document.getElementById('app-sidebar');
    sb.classList.toggle('is-collapsed');
    document.getElementById('btn-collapse').innerHTML = window.blIcon(sb.classList.contains('is-collapsed') ? 'chevronRight' : 'chevronLeft', 14);
  });

  document.getElementById('logo-home').addEventListener('click', e => {
    e.preventDefault();
    state.view = 'dashboard';
    render();
  });

  // Collapsible Sidebar Groups (CRM, Search & SEO, Local Presence, Traffic & Ads)
  document.querySelectorAll('.nav-group-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.closest('.nav-group').classList.toggle('is-open');
    });
  });

  // Top-level & Sub-menu Navigation
  document.querySelectorAll('[data-nav]').forEach(link => {
    link.addEventListener('click', () => {
      document.body.classList.remove('is-client-standalone');
      document.querySelectorAll('[data-nav]').forEach(l => l.classList.remove('is-active'));
      link.classList.add('is-active');
      state.view = link.dataset.nav;
      syncUrl();
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.lang = btn.dataset.lang;
      document.querySelectorAll('.lang-btn').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      render();
    });
  });

  document.getElementById('btn-theme').addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    document.getElementById('btn-theme').innerHTML = window.blIcon(state.theme === 'dark' ? 'sun' : 'moon', 15);
  });

  document.getElementById('btn-task-tracker').addEventListener('click', () => {
    if (state.view === 'task-tracker') {
      document.body.classList.remove('is-task-tracker');
      window.BL_NAVIGATE(state.prevViewBeforeTracker || 'dashboard');
    } else {
      state.prevViewBeforeTracker = state.view;
      window.BL_NAVIGATE('task-tracker');
    }
  });
  document.getElementById('btn-balance').addEventListener('click', () => showToast(`Balance: $${state.balance.toFixed(2)}`));

  const topbarWsDd = document.getElementById('topbar-ws-dd');
  if (topbarWsDd) {
    const wsTrig = topbarWsDd.querySelector('.topbar-ws-trigger');
    const wsLabel = document.getElementById('topbar-ws-label');
    wsTrig.addEventListener('click', e => {
      e.stopPropagation();
      const wasOpen = topbarWsDd.classList.contains('is-open');
      document.querySelectorAll('.bl-dropdown.is-open').forEach(d => d.classList.remove('is-open'));
      if (!wasOpen) topbarWsDd.classList.add('is-open');
    });
    topbarWsDd.querySelectorAll('[data-ws-pick]').forEach(item => {
      item.addEventListener('click', e => {
        e.stopPropagation();
        const picked = item.dataset.wsPick;
        if (wsLabel) wsLabel.textContent = picked;
        topbarWsDd.querySelectorAll('.bl-dropdown-item').forEach(it => {
          const active = it === item;
          it.classList.toggle('is-selected', active);
          const chk = it.querySelector('.bl-dropdown-check');
          if (active && !chk) it.insertAdjacentHTML('beforeend', '<span class="bl-dropdown-check">&#10003;</span>');
          else if (!active && chk) chk.remove();
        });
        topbarWsDd.classList.remove('is-open');
        showToast(`Switched account to ${picked}`);
      });
    });
  }

  // Global BridgeLocal Styled Dropdown Upgrader (replaces every native <select> across all pages)
  function upgradeSelects(scope) {
    (scope || document).querySelectorAll('select.bl-select').forEach(sel => {
      if (sel.dataset.blUpgraded) return;
      sel.dataset.blUpgraded = '1';
      sel.style.display = 'none';

      const dd = document.createElement('div');
      dd.className = 'bl-dropdown';
      if (sel.style.width === '100%' || getComputedStyle(sel).width === '100%') {
        dd.style.width = '100%';
      }

      const opts = Array.from(sel.options);
      const selectedOpt = opts[sel.selectedIndex] || opts[0];

      const trig = document.createElement('button');
      trig.type = 'button';
      trig.className = 'bl-dropdown-trigger';
      trig.style.height = sel.style.height || '36px';
      trig.style.fontSize = sel.style.fontSize || '12.5px';
      if (sel.style.width === '100%') trig.style.width = '100%';
      trig.innerHTML = `<span class="bl-dd-label">${selectedOpt ? selectedOpt.text : ''}</span><span class="bl-dropdown-chevron">${window.blIcon('chevronDown', 13)}</span>`;

      const menu = document.createElement('div');
      menu.className = 'bl-dropdown-menu';
      opts.forEach((opt, idx) => {
        const item = document.createElement('button');
        item.type = 'button';
        item.className = 'bl-dropdown-item' + (idx === sel.selectedIndex ? ' is-selected' : '');
        item.innerHTML = `<span>${opt.text}</span>${idx === sel.selectedIndex ? '<span class="bl-dropdown-check">&#10003;</span>' : ''}`;
        item.addEventListener('click', e => {
          e.stopPropagation();
          sel.selectedIndex = idx;
          trig.querySelector('.bl-dd-label').textContent = opt.text;
          menu.querySelectorAll('.bl-dropdown-item').forEach((it, i) => {
            it.classList.toggle('is-selected', i === idx);
            const chk = it.querySelector('.bl-dropdown-check');
            if (i === idx && !chk) it.insertAdjacentHTML('beforeend', '<span class="bl-dropdown-check">&#10003;</span>');
            else if (i !== idx && chk) chk.remove();
          });
          dd.classList.remove('is-open');
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        });
        menu.appendChild(item);
      });

      trig.addEventListener('click', e => {
        e.stopPropagation();
        const wasOpen = dd.classList.contains('is-open');
        document.querySelectorAll('.bl-dropdown').forEach(d => d.classList.remove('is-open'));
        if (!wasOpen) {
          const rect = trig.getBoundingClientRect();
          menu.classList.toggle('align-right', rect.left + 230 > window.innerWidth);
          dd.classList.add('is-open');
        }
      });

      dd.appendChild(trig);
      dd.appendChild(menu);
      sel.parentNode.insertBefore(dd, sel.nextSibling);
    });
  }
  window.BL_UPGRADE_SELECTS = upgradeSelects;

  // Global outside-click handler for custom dropdowns & ⋯ overflow menus
  document.addEventListener('click', e => {
    const moreTrig = e.target.closest('[data-more-toggle]');
    if (moreTrig) {
      e.stopPropagation();
      const wrap = moreTrig.closest('.bl-more-wrap');
      const wasOpen = wrap && wrap.classList.contains('is-open');
      document.querySelectorAll('.bl-more-wrap.is-open').forEach(m => m.classList.remove('is-open'));
      document.querySelectorAll('.bl-dropdown.is-open').forEach(d => d.classList.remove('is-open'));
      if (wrap && !wasOpen) wrap.classList.add('is-open');
      return;
    }
    document.querySelectorAll('.bl-dropdown.is-open').forEach(d => d.classList.remove('is-open'));
    document.querySelectorAll('.bl-more-wrap.is-open').forEach(m => m.classList.remove('is-open'));
  });

  const rootObserver = new MutationObserver(() => {
    upgradeSelects(root);
    if (window.blMountLotties) window.blMountLotties(root);
  });
  rootObserver.observe(root, { childList: true, subtree: true });

  window.blMountLotties = function (scope) {
    if (!window.lottie) return;
    (scope || document).querySelectorAll('[data-lottie]').forEach(el => {
      if (el.dataset.lottieMounted) return;
      el.dataset.lottieMounted = '1';
      const name = el.dataset.lottie;
      const inlineData = window.BL_LOTTIE_DATA && window.BL_LOTTIE_DATA[name];
      const opts = {
        container: el,
        renderer: 'svg',
        loop: el.dataset.lottieLoop !== 'false',
        autoplay: true
      };
      if (inlineData) {
        opts.animationData = JSON.parse(JSON.stringify(inlineData));
      } else {
        opts.path = `animations/${name}.json`;
      }
      window.lottie.loadAnimation(opts);
    });
  };

  upgradeSelects(document);

  // URL Deep-Linking (?page=business&id=...&tab=..., ?page=project-detail&id=...&tab=...) + Browser Back/Forward
  function syncSidebarHighlight(view) {
    document.querySelectorAll('[data-nav]').forEach(l => l.classList.remove('is-active'));
    const navTarget = view === 'client-view' ? 'client-portal' : view === 'business' ? 'dashboard' : view === 'project-detail' ? 'projects' : view;
    const navMatch = document.querySelector(`[data-nav="${navTarget}"]`);
    if (navMatch) {
      navMatch.classList.add('is-active');
      const grp = navMatch.closest('.nav-group');
      if (grp) grp.classList.add('is-open');
    }
  }

  function syncUrl(replace, extra) {
    try {
      localStorage.setItem('bl_redesign_nav_state', JSON.stringify({
        view: state.view,
        bizId: state.selectedBizId,
        tab: state.activeTab
      }));
    } catch (e) {}

    if (!history.pushState || window.location.protocol === 'file:') {
      try {
        if (window.location.hash !== '#' + state.view) {
          history.replaceState ? history.replaceState(null, '', '#' + state.view) : (window.location.hash = state.view);
        }
      } catch (e) {}
      return;
    }
    const params = new URLSearchParams();
    params.set('page', state.view);
    if (state.view === 'business') {
      if (state.selectedBizId) params.set('id', state.selectedBizId);
      if (state.activeTab) params.set('tab', state.activeTab);
    } else if (state.view === 'project-detail') {
      const pid = (extra && extra.projId) || (window.BL_PROJECTS && window.BL_PROJECTS.getSelectedState && window.BL_PROJECTS.getSelectedState().id);
      const ptab = (extra && extra.projTab) || (window.BL_PROJECTS && window.BL_PROJECTS.getSelectedState && window.BL_PROJECTS.getSelectedState().tab);
      if (pid) params.set('id', pid);
      if (ptab) params.set('tab', ptab);
    }
    const nextUrl = `${window.location.pathname}?${params.toString()}`;
    if (replace) history.replaceState(null, '', nextUrl);
    else history.pushState(null, '', nextUrl);
  }

  function applyUrlState() {
    const urlParams = new URLSearchParams(window.location.search);
    const urlPage = urlParams.get('page');
    const urlPreview = urlParams.get('preview');
    const urlId = urlParams.get('id');
    const urlTab = urlParams.get('tab') || (window.location.hash ? window.location.hash.slice(1) : '');
    const clientViewTabs = ['reviews', 'posts', 'maps', 'ai-readiness', 'routes', 'photos', 'profile', 'progress', 'ai-visibility'];
    if (urlPage || urlPreview) {
      state.view = urlPage || 'client-view';
      if (state.view === 'business') {
        if (urlId && state.businesses.some(b => b.id === urlId)) state.selectedBizId = urlId;
        if (urlTab) state.activeTab = urlTab;
      } else if (state.view === 'project-detail' && window.BL_PROJECTS && window.BL_PROJECTS.setSelectedState) {
        window.BL_PROJECTS.setSelectedState(urlId, urlTab);
      } else if (state.view === 'client-view') {
        state.clientViewOpts = {
          clientId: urlPreview === '4' ? 'trademark' : 'certified',
          tab: clientViewTabs.includes(urlTab) ? urlTab : 'reviews',
          readOnly: true
        };
      }
      syncSidebarHighlight(state.view);
      return;
    }

    try {
      const savedRaw = localStorage.getItem('bl_redesign_nav_state');
      const saved = savedRaw ? JSON.parse(savedRaw) : null;
      const hashView = window.location.hash ? window.location.hash.slice(1) : '';
      const targetView = (saved && saved.view) || hashView;
      if (targetView) {
        state.view = targetView;
        if (saved && saved.bizId && state.businesses.some(b => b.id === saved.bizId)) {
          state.selectedBizId = saved.bizId;
        }
        if (saved && saved.tab) state.activeTab = saved.tab;
        syncSidebarHighlight(state.view);
      }
    } catch (e) {}
  }

  applyUrlState();
  window.addEventListener('popstate', () => {
    applyUrlState();
    render();
  });

  // Global cross-page navigation helper & Cmd+K Quick Jump
  window.BL_NAVIGATE = function (view, opts) {
    if (view !== 'client-view') document.body.classList.remove('is-client-standalone');
    if (opts && opts.bizId) state.selectedBizId = opts.bizId;
    if (opts && opts.tab) state.activeTab = opts.tab;
    if (view === 'project-detail' && opts && window.BL_PROJECTS && window.BL_PROJECTS.setSelectedState) {
      window.BL_PROJECTS.setSelectedState(opts.projId, opts.projTab);
    }
    if (view === 'client-view') {
      state.clientViewOpts = {
        clientId: (opts && opts.clientId) || 'certified',
        tab: (opts && opts.clientTab) || 'reviews',
        readOnly: opts && typeof opts.clientReadOnly === 'boolean' ? opts.clientReadOnly : true
      };
    } else {
      state.clientViewOpts = null;
    }
    state.view = view;
    const sb = document.getElementById('app-sidebar');
    const sbBd = document.getElementById('sidebar-backdrop');
    if (sb) sb.classList.remove('is-mobile-open');
    if (sbBd) sbBd.classList.remove('is-open');
    syncSidebarHighlight(view);
    syncUrl();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  (function initCmdK() {
    const backdrop = document.getElementById('cmdk-backdrop');
    const input = document.getElementById('cmdk-input');
    const list = document.getElementById('cmdk-list');
    const trig = document.getElementById('btn-cmdk');
    if (!backdrop || !input || !list) return;

    function getItems(q) {
      const term = (q || '').trim().toLowerCase();
      const pages = Array.from(document.querySelectorAll('[data-nav]')).map(el => ({
        title: el.textContent.trim(),
        kind: 'Page',
        action: () => window.BL_NAVIGATE(el.dataset.nav)
      }));
      const bizs = (window.BL_DATA && window.BL_DATA.businesses || []).map(b => ({
        title: `${b.name} (${b.rating}★)`,
        kind: 'Business',
        action: () => window.BL_NAVIGATE('business', { bizId: b.id, tab: 'profile' })
      }));
      const projs = (window.BL_DATA && window.BL_DATA.projects || []).map(p => ({
        title: `${p.name} (${p.locationsCount || p.locations || ''} loc)`,
        kind: 'Project',
        action: () => window.BL_NAVIGATE('projects')
      }));
      const clientViews = [
        ['Client View — Reviews (/client?preview=3#reviews)', 'reviews'],
        ['Client View — Google posts (#posts)', 'posts'],
        ['Client View — Map rankings (#maps)', 'maps'],
        ['Client View — AI Readiness (#ai-readiness)', 'ai-readiness'],
        ['Client View — Local Engagement (#routes)', 'routes'],
        ['Client View — Photos (#photos)', 'photos'],
        ['Client View — Profile (#profile)', 'profile']
      ].map(([title, tab]) => ({
        title,
        kind: 'Client View ↗',
        action: () => window.open(`client.html?preview=3#${tab}`, '_blank', 'noopener')
      }));
      const all = [...pages, ...clientViews, ...bizs, ...projs];
      return (term ? all.filter(x => x.title.toLowerCase().includes(term) || x.kind.toLowerCase().includes(term)) : all).slice(0, 12);
    }

    function renderList() {
      const items = getItems(input.value);
      list.innerHTML = items.length ? items.map((it, i) => `
        <button class="bl-cmdk-item ${i === 0 ? 'is-active' : ''}" data-cmdk-idx="${i}" type="button">
          <span>${it.title}</span>
          <span class="bl-cmdk-kind">${it.kind}</span>
        </button>
      `).join('') : '<div class="bl-body-sm" style="padding:14px;text-align:center;">No matches found</div>';
      list.querySelectorAll('[data-cmdk-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = items[Number(btn.dataset.cmdkIdx)];
          close();
          if (picked) picked.action();
        });
      });
    }

    function open() {
      backdrop.classList.add('is-open');
      input.value = '';
      renderList();
      setTimeout(() => input.focus(), 20);
    }
    function close() { backdrop.classList.remove('is-open'); }

    if (trig) trig.addEventListener('click', open);
    backdrop.addEventListener('click', e => { if (e.target === backdrop) close(); });
    input.addEventListener('input', renderList);
    document.addEventListener('keydown', e => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); backdrop.classList.contains('is-open') ? close() : open(); }
      if (e.key === 'Escape') {
        close();
        const sb = document.getElementById('app-sidebar');
        const sbBd = document.getElementById('sidebar-backdrop');
        if (sb) sb.classList.remove('is-mobile-open');
        if (sbBd) sbBd.classList.remove('is-open');
      }
    });
  })();

  (function initMobileDrawer() {
    const btn = document.getElementById('btn-mobile-menu');
    const sb = document.getElementById('app-sidebar');
    const bd = document.getElementById('sidebar-backdrop');
    if (!btn || !sb || !bd) return;
    btn.addEventListener('click', () => {
      const next = !sb.classList.contains('is-mobile-open');
      sb.classList.toggle('is-mobile-open', next);
      bd.classList.toggle('is-open', next);
    });
    bd.addEventListener('click', () => {
      sb.classList.remove('is-mobile-open');
      bd.classList.remove('is-open');
    });
  })();

  render();
})();
