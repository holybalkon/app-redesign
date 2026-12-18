/* ==========================================================================
   BridgeLocal Platform Redesign — Projects Module (1:1 Prod Structure)
   Projects List (First 4 Projects) + Selected Project Page (All 14 Tabs)
   ========================================================================== */

window.BL_PROJECTS = (function () {
  function buildProjectCatalog(seedProjects) {
    const byId = {};
    (seedProjects || []).forEach(p => { byId[p.id] = JSON.parse(JSON.stringify(p)); });

    function makeSyntheticDetail(cfg) {
      const imprNum = cfg.impressionsNum || 1200;
      const prevNum = Math.max(1, Math.round(imprNum / (1 + (cfg.impressionsDelta || 0) / 100)));
      const dStr = cfg.impressionsDelta > 0 ? `▲${cfg.impressionsDelta}%` : cfg.impressionsDelta < 0 ? `▼${Math.abs(cfg.impressionsDelta)}%` : '—';
      const dTone = cfg.impressionsDelta > 0 ? 'success' : cfg.impressionsDelta < 0 ? 'danger' : 'neutral';
      const cities = (cfg.branchCities && cfg.branchCities.length ? cfg.branchCities : cfg.locationPills).slice(0, 6);
      const perBranchImpr = Math.max(25, Math.round(imprNum / Math.max(1, cities.length)));
      const branches = cities.map((city, idx) => ({
        name: city,
        city,
        health: Math.max(72, 94 - idx * 3),
        impressions: Math.max(20, Math.round(perBranchImpr * (1.25 - idx * 0.12))),
        imprDelta: dStr,
        interactions: Math.max(12, Math.round(perBranchImpr * 0.16)),
        actDelta: '▲8.4%',
        calls: Math.max(3, Math.round(perBranchImpr * 0.045)),
        callsDelta: '▲6%',
        directions: Math.max(5, Math.round(perBranchImpr * 0.07)),
        dirDelta: '▲5%',
        website: Math.max(4, Math.round(perBranchImpr * 0.045)),
        webDelta: '▲9%',
        rating: cfg.rating === '—' ? '4.8' : cfg.rating,
        reviews: Math.max(1, Math.round((cfg.reviewsCount || 40) / Math.max(1, cities.length))),
        newReviews: Math.max(0, Math.round((cfg.posts30d || 4) / 3)),
        replyTime: '3h',
        unanswered: idx === 0 ? cfg.unansweredCount : 0,
        linkedSeo: false,
        checks: ['full','full','full','full','full','full','full','full','full','full','half','full']
      }));

      return {
        dateRange: '2026-11-06 → 2026-12-05',
        prevRange: '2026-10-07 → 2026-11-05',
        impressionsNum: imprNum,
        impressionsPrev: prevNum,
        kpis: {
          impressions: { val: cfg.impressions30d, delta: dStr, tone: dTone, prev: `from ${prevNum >= 1000 ? (prevNum / 1000).toFixed(1) + 'K' : prevNum}` },
          interactions: { val: Math.round(imprNum * 0.14).toLocaleString(), delta: '▲9.2%', tone: 'success', prev: 'vs prev 30d' },
          calls: { val: Math.round(imprNum * 0.04).toLocaleString(), delta: '▲7.5%', tone: 'success', prev: 'vs prev 30d' },
          directions: { val: Math.round(imprNum * 0.06).toLocaleString(), delta: '▲6.1%', tone: 'success', prev: 'vs prev 30d' },
          website: { val: Math.round(imprNum * 0.04).toLocaleString(), delta: '▲11.4%', tone: 'success', prev: 'vs prev 30d' },
          rating: { val: `${cfg.rating === '—' ? '4.8' : cfg.rating} ★`, delta: '—', tone: 'neutral', prev: '' },
          newReviews: { val: String(Math.max(1, Math.round((cfg.replies30d || 6) * 0.8))), delta: '▲14%', tone: 'success', prev: 'last 30d' },
          replyTime: { val: '3h', delta: '—', tone: 'neutral', prev: 'avg response' },
          health: { val: cfg.verified ? '90/100' : '64/100', delta: '—', tone: 'neutral', prev: 'group average' }
        },
        branches,
        reviews: cfg.unansweredCount > 0 ? [
          {
            id: `rev-${cfg.id}-1`,
            author: 'Jordan Mitchell',
            initials: 'JM',
            rating: 5,
            location: cities[0] || 'Main Branch',
            date: '04.12.2026',
            text: `Great experience with ${cfg.name} — punctual team, transparent quote, and clean finish.`,
            replied: false,
            replyText: ''
          }
        ] : []
      };
    }

    const specs = [
      {
        id: 'my-city-movers',
        name: 'My City Movers | Abbotsford Movers',
        initial: 'M',
        verified: true,
        hidden: false,
        needsAttention: true,
        coverImage: 'assets/cover-movers.jpg',
        address: '32885 Mission Way, Abbotsford, BC',
        locationsCount: 10,
        category: 'Mover',
        subCategory: 'Moving & Storage',
        badgeCount: 1,
        locationPills: ['Edmonton', 'Surrey', 'Calgary', 'Abbotsford'],
        branchCities: ['Abbotsford', 'Surrey', 'Edmonton', 'Calgary', 'Burnaby', 'Langley'],
        overflowCount: 6,
        posts30d: 11,
        replies30d: 14,
        impressions30d: '11K',
        impressionsNum: 11000,
        impressionsDelta: 8.1,
        rating: '4.8',
        reviewsCount: 2553,
        unansweredCount: 16,
        spark: '2,17 12,14 22,15 32,11 42,13 52,8 64,10',
        sparkColor: '#2E88F4'
      },
      {
        id: 'canadian-choice',
        name: 'Canadian Choice Windows & Doors',
        initial: 'C',
        verified: true,
        hidden: false,
        needsAttention: true,
        coverImage: 'assets/cover-windows.jpg',
        address: '1100 Petrolia Rd, Vaughan, ON',
        locationsCount: 10,
        category: 'Windows & Doors',
        subCategory: 'Windows & Doors',
        badgeCount: 1,
        locationPills: ['Edmonton', 'Surrey', 'Calgary', 'Replacement Windows'],
        branchCities: ['Vaughan', 'Edmonton', 'Surrey', 'Calgary', 'Mississauga', 'Ottawa'],
        overflowCount: 6,
        posts30d: 15,
        replies30d: 18,
        impressions30d: '14.2K',
        impressionsNum: 14200,
        impressionsDelta: 11.4,
        rating: '4.7',
        reviewsCount: 2840,
        unansweredCount: 12,
        spark: '2,16 12,12 22,14 32,8 42,10 52,6 64,8',
        sparkColor: '#2E88F4'
      },
      {
        id: 'aquatech-basement-waterproofing',
        name: 'Aquatech Basement Waterproofing',
        initial: 'A',
        verified: true,
        hidden: false,
        needsAttention: true,
        coverImage: 'assets/cover-aquatech.jpg',
        address: '4580 Dufferin St, North York, ON',
        locationsCount: 12,
        category: 'Waterproofing',
        subCategory: 'Basement Waterproofing',
        badgeCount: 1,
        locationPills: ['Brantford', 'Etobicoke', 'Hamilton', 'Kawartha Lakes'],
        overflowCount: 8,
        posts30d: 16,
        replies30d: 19,
        impressions30d: '10K',
        impressionsNum: 10040,
        impressionsDelta: -6.5,
        rating: '5.0',
        reviewsCount: 1689,
        unansweredCount: 15,
        spark: '2,10 12,13 22,9 32,14 42,12 52,16 64,14',
        sparkColor: '#EF4444'
      },
      {
        id: 'classic-waterproofing',
        name: 'Classic Basement Waterproofing',
        initial: 'C',
        verified: true,
        hidden: false,
        needsAttention: true,
        coverImage: 'assets/cover-waterproofing.jpg',
        address: '229 Grand Ave, London, ON',
        locationsCount: 6,
        category: 'Waterproofing',
        subCategory: 'Waterproofing & Drainage',
        badgeCount: 2,
        locationPills: ['London', 'Oshawa', 'Mississauga', 'Woodstock'],
        branchCities: ['London', 'Oshawa', 'Mississauga', 'Woodstock', 'St. Thomas', 'Stratford'],
        overflowCount: 2,
        posts30d: 13,
        replies30d: 7,
        impressions30d: '4.8K',
        impressionsNum: 4800,
        impressionsDelta: 9.2,
        rating: '4.9',
        reviewsCount: 364,
        unansweredCount: 4,
        spark: '2,16 12,14 22,11 32,13 42,9 52,7 64,8',
        sparkColor: '#2E88F4'
      },
      {
        id: 'beyond-group',
        name: 'Beyond Group Exteriors',
        initial: 'B',
        verified: true,
        hidden: false,
        needsAttention: true,
        coverImage: 'assets/cover-roofing.jpg',
        address: '700 2 St SW, Calgary, AB',
        locationsCount: 3,
        category: 'Roofing',
        subCategory: 'Roofing & Insulation',
        badgeCount: 1,
        locationPills: ['Foam Insulation', 'Concrete Levelling', 'Roofing'],
        overflowCount: 0,
        posts30d: 8,
        replies30d: 6,
        impressions30d: '3.4K',
        impressionsNum: 3410,
        impressionsDelta: -9.9,
        rating: '4.8',
        reviewsCount: 625,
        unansweredCount: 3,
        spark: '2,11 12,13 22,10 32,15 42,12 52,16 64,15',
        sparkColor: '#EF4444'
      },
      {
        id: 'quality-appliance',
        name: 'Quality Appliance Repair',
        initial: 'Q',
        verified: true,
        hidden: false,
        needsAttention: true,
        coverImage: 'assets/cover-appliance.jpg',
        address: '1420 40 Ave NE, Calgary, AB',
        locationsCount: 4,
        category: 'Appliance Repair',
        subCategory: 'Appliance Service',
        badgeCount: 1,
        locationPills: ['Calgary NE', 'Calgary SW', 'Airdrie', 'Red Deer'],
        branchCities: ['Calgary NE', 'Calgary SW', 'Airdrie', 'Red Deer'],
        overflowCount: 0,
        posts30d: 9,
        replies30d: 11,
        impressions30d: '5.8K',
        impressionsNum: 5800,
        impressionsDelta: 14.3,
        rating: '4.7',
        reviewsCount: 418,
        unansweredCount: 5,
        spark: '2,17 12,15 22,12 32,13 42,9 52,8 64,6',
        sparkColor: '#2E88F4'
      },
      {
        id: 'direct-waterproofing',
        name: 'Direct Waterproofing',
        initial: 'D',
        verified: true,
        hidden: false,
        needsAttention: false,
        coverImage: '',
        address: '1280 Finch Ave W, Toronto, ON',
        locationsCount: 12,
        category: 'Waterproofing',
        subCategory: 'Foundation & Waterproofing',
        badgeCount: 0,
        locationPills: ['Toronto', 'Bolton', 'Cambridge', 'Kitchener'],
        branchCities: ['Toronto', 'Bolton', 'Cambridge', 'Kitchener', 'Barrie', 'Guelph'],
        overflowCount: 8,
        posts30d: 14,
        replies30d: 16,
        impressions30d: '6.0K',
        impressionsNum: 6020,
        impressionsDelta: 6.4,
        rating: '5.0',
        reviewsCount: 1211,
        unansweredCount: 0,
        spark: '2,15 12,13 22,14 32,10 42,11 52,8 64,7',
        sparkColor: '#2E88F4'
      },
      {
        id: 'counselling-institute',
        name: 'Counselling Institute of Alberta',
        initial: 'C',
        verified: true,
        hidden: false,
        needsAttention: false,
        coverImage: '',
        address: '910 7 Ave SW, Calgary, AB',
        locationsCount: 2,
        category: 'Healthcare',
        subCategory: 'Psychology & Counselling',
        badgeCount: 0,
        locationPills: ['Calgary Downtown', 'Cochrane'],
        branchCities: ['Calgary Downtown', 'Cochrane'],
        overflowCount: 0,
        posts30d: 7,
        replies30d: 9,
        impressions30d: '5.3K',
        impressionsNum: 5300,
        impressionsDelta: 12.6,
        rating: '4.9',
        reviewsCount: 141,
        unansweredCount: 0,
        spark: '2,16 12,11 22,14 32,9 42,12 52,8 64,9',
        sparkColor: '#8B3DFF'
      },
      {
        id: 'cirrus-psychology',
        name: 'Cirrus Psychology Group',
        initial: 'C',
        verified: true,
        hidden: false,
        needsAttention: false,
        coverImage: '',
        address: '4915 50 Ave, Red Deer, AB',
        locationsCount: 2,
        category: 'Healthcare',
        subCategory: 'Clinical Psychology',
        badgeCount: 0,
        locationPills: ['Red Deer County', 'Lacombe'],
        branchCities: ['Red Deer County', 'Lacombe'],
        overflowCount: 0,
        posts30d: 6,
        replies30d: 5,
        impressions30d: '2.4K',
        impressionsNum: 2400,
        impressionsDelta: 24.4,
        rating: '4.8',
        reviewsCount: 78,
        unansweredCount: 0,
        spark: '2,18 14,16 26,15 38,8 48,11 64,7',
        sparkColor: '#8B3DFF'
      },
      {
        id: 'amplify',
        name: 'Amplify Digital Studio',
        initial: 'A',
        verified: true,
        hidden: false,
        needsAttention: false,
        coverImage: '',
        address: '320 10 Ave SW, Calgary, AB',
        locationsCount: 1,
        category: 'Marketing',
        subCategory: 'Marketing Agency',
        badgeCount: 0,
        locationPills: ['Calgary'],
        overflowCount: 0,
        posts30d: 10,
        replies30d: 8,
        impressions30d: '422',
        impressionsNum: 422,
        impressionsDelta: 1.0,
        rating: '4.9',
        reviewsCount: 19,
        unansweredCount: 0,
        spark: '2,14 12,13 22,12 32,14 42,11 52,12 64,10',
        sparkColor: '#2E88F4'
      },
      {
        id: 'encounter-studios',
        name: 'Encounter Studios',
        initial: 'E',
        verified: true,
        hidden: false,
        needsAttention: false,
        coverImage: '',
        address: '5100 Yonge St, North York, ON',
        locationsCount: 1,
        category: 'Marketing',
        subCategory: 'Creative Production',
        badgeCount: 0,
        locationPills: ['North York'],
        branchCities: ['North York'],
        overflowCount: 0,
        posts30d: 9,
        replies30d: 12,
        impressions30d: '1.9K',
        impressionsNum: 1920,
        impressionsDelta: 36.0,
        rating: '5.0',
        reviewsCount: 64,
        unansweredCount: 0,
        spark: '2,17 12,14 22,15 32,10 42,12 52,7 64,6',
        sparkColor: '#2E88F4'
      },
      {
        id: 'ai-award',
        name: 'AI Award Canada',
        initial: 'A',
        verified: true,
        hidden: false,
        needsAttention: false,
        coverImage: '',
        address: '215 9 Ave SW, Calgary, AB',
        locationsCount: 1,
        category: 'Marketing',
        subCategory: 'Event & Recognition',
        badgeCount: 0,
        locationPills: ['Calgary'],
        overflowCount: 0,
        posts30d: 4,
        replies30d: 2,
        impressions30d: '690',
        impressionsNum: 690,
        impressionsDelta: 4.5,
        rating: '5.0',
        reviewsCount: 14,
        unansweredCount: 0,
        spark: '2,15 12,14 22,16 32,12 42,13 52,10 64,9',
        sparkColor: '#2E88F4'
      },
      {
        id: 'good-tire-group',
        name: 'Good Tire & Auto Service',
        initial: 'G',
        verified: true,
        hidden: true,
        needsAttention: false,
        coverImage: '',
        address: '10420 170 St NW, Edmonton, AB',
        locationsCount: 3,
        category: 'Automotive',
        subCategory: 'Tire & Auto Repair',
        badgeCount: 1,
        locationPills: ['Edmonton West', 'Edmonton South', 'St. Albert'],
        branchCities: ['Edmonton West', 'Edmonton South', 'St. Albert'],
        overflowCount: 0,
        posts30d: 2,
        replies30d: 0,
        impressions30d: '1.4K',
        impressionsNum: 1400,
        impressionsDelta: -11.2,
        rating: '4.6',
        reviewsCount: 118,
        unansweredCount: 4,
        spark: '2,10 12,12 22,11 32,14 42,15 52,16 64,17',
        sparkColor: '#EF4444'
      },
      {
        id: 'best-solution-plumbing',
        name: 'Best Solution Plumbing & Drain',
        initial: 'B',
        verified: false,
        hidden: true,
        needsAttention: false,
        coverImage: '',
        address: '890 Dundas St E, Mississauga, ON',
        locationsCount: 2,
        category: 'Plumbing',
        subCategory: 'Emergency Plumber',
        badgeCount: 2,
        locationPills: ['Mississauga', 'Brampton'],
        branchCities: ['Mississauga', 'Brampton'],
        overflowCount: 0,
        posts30d: 0,
        replies30d: 1,
        impressions30d: '840',
        impressionsNum: 840,
        impressionsDelta: -4.8,
        rating: '4.5',
        reviewsCount: 53,
        unansweredCount: 2,
        spark: '2,12 12,13 22,12 32,15 42,14 52,16 64,16',
        sparkColor: '#EF4444'
      }
    ];

    return specs.map(spec => {
      const existing = byId[spec.id];
      if (existing) {
        return { ...existing, ...spec, kpis: existing.kpis, branches: existing.branches, reviews: existing.reviews };
      }
      return { ...makeSyntheticDetail(spec), ...spec };
    });
  }

  const initialProjects = buildProjectCatalog(window.BL_DATA.projects);
  const initialHiddenCount = initialProjects.filter(p => p.hidden).length;

  const pState = {
    selectedId: initialProjects[0].id,
    activeTab: 'overview',
    period: '30d',
    chartMetric: 'Impressions',
    chartView: 'Total',
    gmbSort: 'Impressions',
    reviewFilter: 'unanswered',
    ratingFilter: 'any',
    actionMode: 'Auto',
    actionTone: 'professional',
    actionStars: '4★ and above',
    actionImgMode: 'Link',
    insightsRun: false,
    filter: 'visible', // 'visible' | 'all' | 'hidden' | 'attention'
    categoryFilter: 'all',
    sortBy: 'default',
    layout: 'grid', // 'grid' | 'list'
    listSearch: '',
    projects: initialProjects
  };

  const PROJ_I18N = {
    en: {
      title: 'Projects',
      subtitle: 'One client, all of its Google Business Profiles. Compare the branches against each other and against last period, clear the reviews in one pass, and write to several profiles at once.',
      detect: 'Detect from names',
      newProj: '+ New project',
      kpiLocations: 'LOCATIONS',
      kpiLocationsSub: 'All connected Google Business Profiles',
      kpiVisible: 'VISIBLE',
      kpiHidden: 'HIDDEN',
      activePct: 'active',
      pausedPct: 'paused',
      tabVisible: 'Visible',
      tabAll: 'All',
      tabHidden: 'Hidden',
      tabAttention: 'Needs Attention',
      allCategories: 'All categories',
      sortDefault: 'Sort: Default',
      sortImpr: 'Sort: Most Impressions',
      sortRating: 'Sort: Highest ★',
      sortPosts: 'Sort: Most Posts',
      sortUnanswered: 'Sort: Unanswered first',
      search: 'Search...',
      posts30d: 'POSTS / 30D',
      replies30d: 'REPLIES / 30D',
      impr30d: 'IMPRESSIONS · 30D',
      reviewsBtn: 'Reviews',
      postsBtn: 'Posts',
      hideBtn: 'Hide',
      showBtn: 'Show',
      verified: 'Verified',
      unverified: 'Unverified',
      coverPhoto: 'Cover photo'
    },
    ua: {
      title: 'Проєкти',
      subtitle: 'Один клієнт — усі його профілі Google Business Profile. Порівнюйте філії між собою та з попереднім періодом, відповідайте на відгуки в один прохід і публікуйте одразу в кілька профілів.',
      detect: 'Згрупувати за назвою',
      newProj: '+ Новий проєкт',
      kpiLocations: 'ЛОКАЦІЇ',
      kpiLocationsSub: 'Усі підключені профілі Google Business Profile',
      kpiVisible: 'ВИДИМІ',
      kpiHidden: 'ПРИХОВАНІ',
      activePct: 'активні',
      pausedPct: 'на паузі',
      tabVisible: 'Видимі',
      tabAll: 'Усі',
      tabHidden: 'Приховані',
      tabAttention: 'Потребують уваги',
      allCategories: 'Усі категорії',
      sortDefault: 'Сортування: Типово',
      sortImpr: 'Сортування: Покази',
      sortRating: 'Сортування: Рейтинг ★',
      sortPosts: 'Сортування: Пости',
      sortUnanswered: 'Сортування: Без відповіді',
      search: 'Пошук...',
      posts30d: 'ПОСТИ / 30Д',
      replies30d: 'ВІДПОВІДІ / 30Д',
      impr30d: 'ПОКАЗИ · 30Д',
      reviewsBtn: 'Відгуки',
      postsBtn: 'Пости',
      hideBtn: 'Приховати',
      showBtn: 'Показати',
      verified: 'Підтверджено',
      unverified: 'Не підтверджено',
      coverPhoto: 'Обкладинка'
    }
  };

  function getProject() {
    return pState.projects.find(p => p.id === pState.selectedId) || pState.projects[0];
  }

  function deltaClass(delta) {
    if (!delta || delta === '—') return 'proj-delta-flat';
    return String(delta).includes('▲') ? 'proj-delta-up' : 'proj-delta-down';
  }

  function getSummaryCounts() {
    const hiddenDelta = pState.projects.filter(p => p.hidden).length - initialHiddenCount;
    const total = (window.BL_DATA.totals && window.BL_DATA.totals.locations) || 136;
    const baseHidden = (window.BL_DATA.totals && window.BL_DATA.totals.hidden) || 43;
    const hidden = Math.max(0, Math.min(total, baseHidden + hiddenDelta));
    const visible = total - hidden;
    const attention = pState.projects.filter(p => !p.hidden && (p.needsAttention || p.unansweredCount > 0 || !p.verified)).length;
    return { total, visible, hidden, attention };
  }

  /* ------------------------------------------------------------------------
     1. PROJECTS LIST PAGE (Redesigned: Header + 3 KPIs + Toolbar + 3-Col Rich Cards / List)
     ------------------------------------------------------------------------ */
  function renderList(root, ctx) {
    const lang = (ctx && ctx.getLang && ctx.getLang()) || 'en';
    const tr = PROJ_I18N[lang] || PROJ_I18N.en;
    ctx.setTopbar(tr.title);

    const counts = getSummaryCounts();
    const visiblePct = Math.round((counts.visible / counts.total) * 100);
    const hiddenPct = 100 - visiblePct;

    const categories = ['all', ...new Set(pState.projects.map(p => p.category).filter(Boolean))];
    const sortOptions = [
      ['default', tr.sortDefault],
      ['impressions', tr.sortImpr],
      ['rating', tr.sortRating],
      ['posts', tr.sortPosts],
      ['unanswered', tr.sortUnanswered]
    ];

    const q = pState.listSearch.trim().toLowerCase();
    let filtered = pState.projects.filter(p => {
      if (pState.filter === 'visible' && p.hidden) return false;
      if (pState.filter === 'hidden' && !p.hidden) return false;
      if (pState.filter === 'attention' && (p.hidden || !(p.needsAttention || p.unansweredCount > 0 || !p.verified))) return false;
      if (pState.categoryFilter !== 'all' && p.category !== pState.categoryFilter) return false;
      if (q) {
        const hay = `${p.name} ${p.address || ''} ${p.category || ''} ${p.subCategory || ''} ${(p.locationPills || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (pState.sortBy === 'impressions') filtered = [...filtered].sort((a, b) => (b.impressionsNum || 0) - (a.impressionsNum || 0));
    else if (pState.sortBy === 'rating') filtered = [...filtered].sort((a, b) => (parseFloat(b.rating) || 0) - (parseFloat(a.rating) || 0));
    else if (pState.sortBy === 'posts') filtered = [...filtered].sort((a, b) => (b.posts30d || 0) - (a.posts30d || 0));
    else if (pState.sortBy === 'unanswered') filtered = [...filtered].sort((a, b) => (b.unansweredCount || 0) - (a.unansweredCount || 0));

    const currentSortLabel = (sortOptions.find(([val]) => val === pState.sortBy) || sortOptions[0])[1];

    root.innerHTML = `
      <!-- Page Title & Primary CTAs -->
      <section class="row-between" style="align-items: flex-start;">
        <div style="max-width: 680px;">
          <h2 class="bl-h2">${tr.title}</h2>
          <p class="bl-body-sm" style="margin-top: 6px;">
            ${tr.subtitle}
          </p>
        </div>
        <div class="row-wrap">
          <button class="bl-btn bl-btn-outline bl-btn-sm" id="btn-detect-names">${tr.detect}</button>
          <button class="bl-btn bl-btn-primary bl-btn-sm" id="btn-new-proj">${tr.newProj}</button>
        </div>
      </section>

      <!-- 3 Interactive Summary KPIs -->
      <section class="dash-kpi-grid" aria-label="Projects & Locations Summary">
        <div class="dash-kpi-card is-blue ${pState.filter === 'all' ? 'is-selected' : ''}" data-pfilter="all" title="Show all">
          <div style="flex: 1;">
            <div class="row-between">
              <span class="bl-kpi-label">${tr.kpiLocations}</span>
              <span class="bl-step-index">01 &rarr;</span>
            </div>
            <div class="bl-kpi-value" style="margin-top: 6px;">${counts.total}</div>
            <div class="bl-body-sm" style="margin-top: 4px; font-size: 12px;">${tr.kpiLocationsSub}</div>
          </div>
        </div>

        <div class="dash-kpi-card is-green ${pState.filter === 'visible' ? 'is-selected' : ''}" data-pfilter="visible" title="Show visible">
          <div style="flex: 1;">
            <div class="row-between">
              <span class="bl-kpi-label">${tr.kpiVisible}</span>
              <span class="bl-badge bl-badge-success" style="font-size: 11px;">${visiblePct}% ${tr.activePct}</span>
            </div>
            <div class="bl-kpi-value" style="margin-top: 6px;">${counts.visible}</div>
            <div class="bl-progress" style="margin-top: 8px; height: 5px;">
              <div class="bl-progress-bar is-green" style="width: ${visiblePct}%;"></div>
            </div>
          </div>
        </div>

        <div class="dash-kpi-card is-muted ${pState.filter === 'hidden' ? 'is-selected' : ''}" data-pfilter="hidden" title="Show hidden">
          <div style="flex: 1;">
            <div class="row-between">
              <span class="bl-kpi-label">${tr.kpiHidden}</span>
              <span class="bl-badge bl-badge-neutral" style="font-size: 11px;">${hiddenPct}% ${tr.pausedPct}</span>
            </div>
            <div class="bl-kpi-value" style="margin-top: 6px;">${counts.hidden}</div>
            <div class="bl-progress" style="margin-top: 8px; height: 5px;">
              <div class="bl-progress-bar" style="width: ${hiddenPct}%; background: var(--bl-gray-400);"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- Single-Row Filter, Category, Sort, Search & Grid/List Toolbar -->
      <section class="dash-toolbar">
        <div class="dash-toolbar-left">
          <div class="bl-segmented" role="tablist">
            <button class="bl-segmented-btn ${pState.filter === 'visible' ? 'is-active' : ''}" data-pfilter="visible" style="padding: 7px 14px;">
              ${tr.tabVisible} (${counts.visible})
            </button>
            <button class="bl-segmented-btn ${pState.filter === 'all' ? 'is-active' : ''}" data-pfilter="all" style="padding: 7px 14px;">
              ${tr.tabAll} (${counts.total})
            </button>
            <button class="bl-segmented-btn ${pState.filter === 'hidden' ? 'is-active' : ''}" data-pfilter="hidden" style="padding: 7px 14px;">
              ${tr.tabHidden} (${counts.hidden})
            </button>
            <button class="bl-segmented-btn ${pState.filter === 'attention' ? 'is-active' : ''}" data-pfilter="attention" style="padding: 7px 14px;">
              ${tr.tabAttention} (${counts.attention})
            </button>
          </div>

          <div class="bl-dropdown" id="proj-dd-cat">
            <button class="bl-dropdown-trigger" type="button">
              <span>${pState.categoryFilter === 'all' ? tr.allCategories : pState.categoryFilter}</span>
              <span class="bl-dropdown-chevron">${window.blIcon('chevronDown', 13)}</span>
            </button>
            <div class="bl-dropdown-menu">
              ${categories.map(c => `
                <button class="bl-dropdown-item ${pState.categoryFilter === c ? 'is-selected' : ''}" type="button" data-pcat="${c}">
                  <span>${c === 'all' ? tr.allCategories : c}</span>
                  ${pState.categoryFilter === c ? `<span class="bl-dropdown-check">&#10003;</span>` : ''}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="bl-dropdown" id="proj-dd-sort">
            <button class="bl-dropdown-trigger" type="button">
              <span>${currentSortLabel}</span>
              <span class="bl-dropdown-chevron">${window.blIcon('chevronDown', 13)}</span>
            </button>
            <div class="bl-dropdown-menu">
              ${sortOptions.map(([val, lbl]) => `
                <button class="bl-dropdown-item ${pState.sortBy === val ? 'is-selected' : ''}" type="button" data-psort="${val}">
                  <span>${lbl}</span>
                  ${pState.sortBy === val ? `<span class="bl-dropdown-check">&#10003;</span>` : ''}
                </button>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="dash-toolbar-right">
          <div class="bl-search-pill">
            <span class="bl-search-pill-icon">${window.blIcon('search', 15)}</span>
            <input id="proj-search" type="search" value="${pState.listSearch}" placeholder="${tr.search}" style="height: 38px;" />
          </div>
          <div class="bl-segmented" aria-label="Layout view">
            <button class="bl-segmented-btn ${pState.layout === 'grid' ? 'is-active' : ''}" data-playout="grid" style="padding: 6px 12px; font-size: 12px;">Grid</button>
            <button class="bl-segmented-btn ${pState.layout === 'list' ? 'is-active' : ''}" data-playout="list" style="padding: 6px 12px; font-size: 12px;">List</button>
          </div>
        </div>
      </section>

      ${filtered.length === 0 ? `
        <div class="bl-empty-state">
          <div class="bl-empty-icon">${window.blIcon('search', 15)}</div>
          <h3 class="bl-h3">No matching projects</h3>
          <p class="bl-body-sm">Try another search term or reset the active filters.</p>
          <button class="bl-btn bl-btn-outline bl-btn-sm" id="btn-proj-reset">Reset filters</button>
        </div>
      ` : pState.layout === 'list' ? `
        <div class="bl-table-wrap">
          <table class="bl-table">
            <thead>
              <tr>
                <th>Project</th>
                <th>Branches</th>
                <th>Category</th>
                <th>Posts / 30d</th>
                <th>Replies / 30d</th>
                <th>Impressions &middot; 30d</th>
                <th>Rating &amp; Reviews</th>
                <th style="text-align: right;">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(p => `
                <tr data-open-proj="${p.id}" style="cursor: pointer;">
                  <td>
                    <div class="row-wrap" style="gap: 10px; flex-wrap: nowrap;">
                      <span class="proj-monogram-wrap">
                        <span class="proj-monogram" style="width: 32px; height: 32px; font-size: 13px;">${p.initial}</span>
                        ${p.badgeCount > 0 ? `<span class="proj-monogram-badge">${p.badgeCount}</span>` : ''}
                      </span>
                      <div style="min-width: 0;">
                        <strong>${p.name}</strong>
                        <div class="bl-body-sm" style="font-size: 11.5px;">${p.address}</div>
                      </div>
                    </div>
                  </td>
                  <td><strong>${p.locationsCount}</strong> <span class="bl-body-sm">${p.locationsCount === 1 ? 'location' : 'locations'}</span></td>
                  <td><span class="bl-badge bl-badge-tint">${p.category}</span></td>
                  <td><strong>${p.posts30d}</strong></td>
                  <td><strong>${p.replies30d}</strong></td>
                  <td>
                    <strong>${p.impressions30d}</strong>
                    ${p.impressionsDelta !== 0 ? `<span class="${p.impressionsDelta >= 0 ? 'proj-delta-up' : 'proj-delta-down'}" style="margin-left: 4px;">${p.impressionsDelta >= 0 ? '▲' : '▼'}${Math.abs(p.impressionsDelta)}%</span>` : ''}
                  </td>
                  <td>
                    <span style="color: var(--bl-star); font-weight: 700;">&#9733;</span> <strong>${p.rating}</strong>
                    <span class="bl-body-sm">(${p.reviewsCount.toLocaleString()})</span>
                    ${p.unansweredCount > 0 ? `<span class="bl-badge bl-badge-warning" style="margin-left: 4px; font-size: 10.5px;">${p.unansweredCount} unanswered</span>` : ''}
                  </td>
                  <td style="text-align: right; white-space: nowrap;">
                    <button class="proj-quick-btn" type="button" data-proj-jump="${p.id}:reviews">${tr.reviewsBtn}</button>
                    <button class="proj-quick-btn" type="button" data-proj-jump="${p.id}:actions">${tr.postsBtn}</button>
                    <button class="proj-quick-btn" type="button" data-proj-hide="${p.id}">${p.hidden ? tr.showBtn : tr.hideBtn}</button>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      ` : `
        <!-- 3-Column Redesigned Project Cards -->
        <section class="proj-grid" aria-label="Projects">
          ${filtered.map(p => `
            <article class="proj-rich-card ${p.hidden ? 'is-hidden-card' : ''}" data-open-proj="${p.id}">
              <div class="proj-card-banner ${p.coverImage ? 'has-photo' : ''}" ${p.coverImage ? `style="background-image: linear-gradient(180deg, rgba(17,22,40,0.34) 0%, rgba(17,22,40,0.06) 100%), url('${p.coverImage}');"` : ''}>
                ${!p.coverImage ? `<span class="proj-cover-placeholder">${tr.coverPhoto}</span>` : ''}
                <div class="row-wrap" style="gap: 6px; position: relative; z-index: 2;">
                  ${p.verified
                    ? `<span class="bl-badge bl-badge-dark" style="font-size: 11px; padding: 4px 10px;">&#10003; ${tr.verified}</span>`
                    : `<span class="bl-badge bl-badge-warning" style="font-size: 11px; padding: 4px 10px;">${tr.unverified}</span>`}
                  <span class="proj-rating-pill"><span style="color: var(--bl-star);">&#9733;</span> ${p.rating}</span>
                </div>
                <span class="proj-monogram-wrap">
                  <span class="proj-monogram">${p.initial}</span>
                  ${p.badgeCount > 0 ? `<span class="proj-monogram-badge">${p.badgeCount}</span>` : ''}
                </span>
              </div>

              <div class="proj-card-body">
                <div style="min-width: 0;">
                  <h3 class="proj-card-title" title="${p.name}">${p.name}</h3>
                  <div class="proj-card-addr" title="${p.address}">${p.address}</div>
                  <div class="proj-card-submeta">
                    ${p.locationsCount} ${p.locationsCount === 1 ? 'location' : 'locations'}${p.subCategory || p.category ? ` &middot; ${p.subCategory || p.category}` : ''}
                  </div>
                </div>

                <div class="proj-pills-row">
                  ${(p.locationPills || []).map(loc => `<span class="proj-loc-chip">${loc}</span>`).join('')}
                  ${p.overflowCount > 0 ? `<span class="proj-loc-overflow">+${p.overflowCount}</span>` : ''}
                </div>

                <div class="biz-metrics-row">
                  <div class="biz-metric-box is-posts">
                    <span class="biz-metric-label">${tr.posts30d}</span>
                    <span class="biz-metric-num">${p.posts30d}</span>
                  </div>
                  <div class="biz-metric-box is-replies">
                    <span class="biz-metric-label">${tr.replies30d}</span>
                    <span class="biz-metric-num">${p.replies30d}</span>
                  </div>
                </div>

                <div class="proj-impr-row">
                  <div style="min-width: 0;">
                    <div class="proj-impr-caption">${tr.impr30d}</div>
                    <div class="row-wrap" style="gap: 6px; margin-top: 2px;">
                      <strong style="font-size: 17px; line-height: 1.15;">${p.impressions30d}</strong>
                      ${p.impressionsDelta !== 0
                        ? `<span class="${p.impressionsDelta >= 0 ? 'proj-delta-up' : 'proj-delta-down'}">${p.impressionsDelta >= 0 ? '▲' : '▼'}${Math.abs(p.impressionsDelta)}%</span>`
                        : `<span class="proj-delta-flat">&mdash;</span>`}
                    </div>
                    <div class="bl-body-sm" style="font-size: 11.5px; margin-top: 4px;">
                      <span style="color: var(--bl-star); font-weight: 700;">&#9733; ${p.rating}</span>
                      &middot; ${p.reviewsCount.toLocaleString().replace(/,/g, ' ')} reviews${p.unansweredCount > 0 ? ` &middot; <strong style="color: var(--bl-amber-600);">${p.unansweredCount} unanswered</strong>` : ''}
                    </div>
                  </div>
                  <svg width="68" height="24" viewBox="0 0 68 24" aria-hidden="true" style="flex-shrink: 0;">
                    <polyline fill="none" stroke="${p.sparkColor || '#2E88F4'}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" points="${p.spark}" />
                  </svg>
                </div>

                <div class="proj-card-footer">
                  <span class="bl-badge bl-badge-tint biz-cat-pill" title="${p.category}">${p.category}</span>
                  <div class="proj-quick-actions">
                    <button class="proj-quick-btn" type="button" data-proj-jump="${p.id}:reviews">${tr.reviewsBtn}</button>
                    <button class="proj-quick-btn" type="button" data-proj-jump="${p.id}:actions">${tr.postsBtn}</button>
                    <button class="proj-quick-btn" type="button" data-proj-hide="${p.id}">${p.hidden ? tr.showBtn : tr.hideBtn}</button>
                  </div>
                </div>
              </div>
            </article>
          `).join('')}
        </section>
      `}
    `;

    document.getElementById('btn-detect-names').addEventListener('click', () => ctx.showToast('Detect from names (local preview)'));
    document.getElementById('btn-new-proj').addEventListener('click', () => ctx.showToast('New project modal (local preview)'));

    root.querySelectorAll('.bl-dropdown-trigger').forEach(trig => {
      trig.addEventListener('click', e => {
        e.stopPropagation();
        const dd = trig.closest('.bl-dropdown');
        const wasOpen = dd.classList.contains('is-open');
        document.querySelectorAll('.bl-dropdown.is-open').forEach(d => d.classList.remove('is-open'));
        if (!wasOpen) dd.classList.add('is-open');
      });
    });

    root.querySelectorAll('[data-pfilter]').forEach(el => {
      el.addEventListener('click', () => {
        pState.filter = el.dataset.pfilter;
        renderList(root, ctx);
      });
    });

    root.querySelectorAll('[data-pcat]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        pState.categoryFilter = btn.dataset.pcat;
        renderList(root, ctx);
      });
    });

    root.querySelectorAll('[data-psort]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        pState.sortBy = btn.dataset.psort;
        renderList(root, ctx);
      });
    });

    root.querySelectorAll('[data-playout]').forEach(btn => {
      btn.addEventListener('click', () => {
        pState.layout = btn.dataset.playout;
        renderList(root, ctx);
      });
    });

    const projSearch = document.getElementById('proj-search');
    if (projSearch) {
      projSearch.addEventListener('input', e => {
        pState.listSearch = e.target.value;
        renderList(root, ctx);
        const next = document.getElementById('proj-search');
        if (next) {
          next.focus();
          next.setSelectionRange(next.value.length, next.value.length);
        }
      });
    }

    const projReset = document.getElementById('btn-proj-reset');
    if (projReset) {
      projReset.addEventListener('click', () => {
        pState.listSearch = '';
        pState.filter = 'visible';
        pState.categoryFilter = 'all';
        pState.sortBy = 'default';
        renderList(root, ctx);
      });
    }

    root.querySelectorAll('[data-proj-jump]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const [projId, tabId] = btn.dataset.projJump.split(':');
        pState.selectedId = projId;
        pState.activeTab = tabId || 'overview';
        pState.insightsRun = false;
        ctx.openProjectDetail(pState.selectedId, pState.activeTab);
      });
    });

    root.querySelectorAll('[data-proj-hide]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const target = pState.projects.find(x => x.id === btn.dataset.projHide);
        if (target) {
          target.hidden = !target.hidden;
          ctx.showToast(target.hidden ? `Hidden "${target.name}"` : `Restored "${target.name}"`);
          renderList(root, ctx);
        }
      });
    });

    root.querySelectorAll('[data-open-proj]').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.openProj;
        pState.selectedId = pState.projects.some(x => x.id === id) ? id : pState.projects[0].id;
        pState.activeTab = 'overview';
        pState.insightsRun = false;
        ctx.openProjectDetail(pState.selectedId, pState.activeTab);
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. SELECTED PROJECT SHELL + ALL 14 TABS (Exact Prod Order)
     ------------------------------------------------------------------------ */
  function renderDetail(root, ctx) {
    const p = getProject();
    ctx.setTopbar(p.name);

    const tabs = [
      { id: 'overview', label: 'Overview', count: p.branches.length > 1 ? 17 : undefined },
      { id: 'gmb', label: 'GMB' },
      { id: 'keywords', label: 'Keywords' },
      { id: 'gsc', label: 'GSC' },
      { id: 'leads', label: 'Organic Leads' },
      { id: 'grid', label: 'Grid Maps' },
      { id: 'ai-vis', label: 'AI Visibility' },
      { id: 'ads', label: 'Google Ads' },
      { id: 'compare', label: 'Compare' },
      { id: 'reviews', label: 'Reviews', count: p.unansweredCount > 0 ? p.unansweredCount : undefined },
      { id: 'health', label: 'Health' },
      { id: 'actions', label: 'Actions' },
      { id: 'scans', label: 'Scans' },
      { id: 'insights', label: 'Insights' }
    ];
    const primaryIds = ['overview', 'gmb', 'reviews', 'keywords', 'grid', 'health', 'actions'];
    const primaryTabs = tabs.filter(t => primaryIds.includes(t.id));
    const moreGroups = [
      { title: 'Traffic', ids: ['gsc', 'leads', 'ads'] },
      { title: 'AI & Visibility', ids: ['ai-vis', 'scans'] },
      { title: 'Analysis', ids: ['compare', 'insights'] }
    ];
    const activeInMore = primaryIds.includes(pState.activeTab) ? null : tabs.find(t => t.id === pState.activeTab);

    const activeTabObj = tabs.find(t => t.id === pState.activeTab) || tabs[0];
    root.innerHTML = `
      <div>
        ${window.blBreadcrumbs ? window.blBreadcrumbs([
          { label: 'Projects', id: 'btn-all-projects', nav: 'projects' },
          { label: p.name },
          { label: activeTabObj.label }
        ]) : `<button class="back-link" id="btn-all-projects">&larr; All projects</button>`}
      </div>

      <section class="biz-hero-card">
        <div class="biz-hero-top">
          <div class="biz-hero-id">
            <div class="biz-hero-avatar">${p.initial}</div>
            <div>
              <div class="row-wrap" style="gap: 10px;">
                <h2 class="bl-h3">${p.name}</h2>
                <span class="bl-badge bl-badge-tint">${p.locationsCount} locations</span>
              </div>
              <p class="bl-body-sm" style="margin-top: 4px;">
                ${p.dateRange} &middot; the last 3 days are held back &mdash; Google had not finished filling them in
              </p>
            </div>
          </div>

          <div class="row-wrap" style="gap: 8px;">
            <div class="bl-segmented">
              ${['7d', '30d', '90d', 'Custom'].map(pd => `
                <button class="bl-segmented-btn ${pState.period === pd ? 'is-active' : ''}" data-period="${pd}" style="padding: 5px 12px; font-size: 12px;">${pd}</button>
              `).join('')}
            </div>
            <button class="icon-btn" id="btn-proj-refresh" title="Refresh">${window.blIcon('refresh', 14)}</button>
            <button class="bl-btn bl-btn-outline bl-btn-sm" id="btn-proj-csv">Export CSV</button>
            <button class="bl-btn bl-btn-outline bl-btn-sm" id="btn-proj-locs">Locations</button>
            <button class="icon-btn" id="btn-proj-settings" title="Settings">${window.blIcon('settings', 14)}</button>
          </div>
        </div>

        <nav class="biz-tabs" role="tablist" aria-label="Project Tabs" style="overflow: visible; flex-wrap: wrap; align-items: center;">
          ${primaryTabs.map(tab => `
            <button class="biz-tab-btn ${pState.activeTab === tab.id ? 'is-active' : ''}" data-ptab="${tab.id}" role="tab">
              <span>${tab.label}</span>
              ${tab.count !== undefined ? `<span class="tab-count">${tab.count}</span>` : ''}
            </button>
          `).join('')}
          <div class="bl-more-wrap">
            <button type="button" class="biz-tab-btn ${activeInMore ? 'is-active' : ''}" data-more-toggle="proj-tabs" aria-haspopup="menu">
              <span>${activeInMore ? activeInMore.label : 'More'}</span>
              <span style="display: inline-flex;">${window.blIcon('chevronDown', 12)}</span>
            </button>
            <div class="bl-more-menu" role="menu" style="left: 0; right: auto; min-width: 210px;">
              ${moreGroups.map(g => `
                <div class="bl-caption" style="font-size: 10px; padding: 6px 11px 2px;">${g.title}</div>
                ${g.ids.map(id => {
                  const t = tabs.find(x => x.id === id);
                  return `<button type="button" class="bl-more-item" data-ptab="${t.id}" role="menuitem" style="${pState.activeTab === t.id ? 'background: var(--bl-purple-50); font-weight: 700;' : ''}"><span>${t.label}</span>${pState.activeTab === t.id ? '&#10003;' : ''}</button>`;
                }).join('')}
              `).join('')}
            </div>
          </div>
        </nav>
      </section>

      <section id="proj-tab-panel" class="stack-md"></section>
    `;

    document.getElementById('btn-all-projects').addEventListener('click', () => ctx.openProjectsList());
    document.getElementById('btn-proj-refresh').addEventListener('click', () => ctx.showToast('Project data refreshed'));
    document.getElementById('btn-proj-csv').addEventListener('click', () => ctx.showToast(`Exported ${p.name} (${pState.period}) CSV`));
    document.getElementById('btn-proj-locs').addEventListener('click', () => ctx.showToast(`${p.locationsCount} linked locations`));
    document.getElementById('btn-proj-settings').addEventListener('click', () => ctx.showToast('Project settings (local preview)'));

    root.querySelectorAll('[data-period]').forEach(btn => {
      btn.addEventListener('click', () => {
        pState.period = btn.dataset.period;
        renderDetail(root, ctx);
      });
    });

    root.querySelectorAll('[data-ptab]').forEach(btn => {
      btn.addEventListener('click', () => {
        pState.activeTab = btn.dataset.ptab;
        if (ctx.syncProjectTabUrl) ctx.syncProjectTabUrl(pState.selectedId, pState.activeTab);
        renderDetail(root, ctx);
      });
    });

    const panel = document.getElementById('proj-tab-panel');
    const renderers = {
      overview: renderTabOverview,
      gmb: renderTabGMB,
      keywords: renderTabKeywords,
      gsc: renderTabGSC,
      leads: renderTabOrganicLeads,
      grid: renderTabGridMaps,
      'ai-vis': renderTabAIVisibility,
      ads: renderTabGoogleAds,
      compare: renderTabCompare,
      reviews: renderTabReviews,
      health: renderTabHealth,
      actions: renderTabActions,
      scans: renderTabScans,
      insights: renderTabInsights
    };
    (renderers[pState.activeTab] || renderTabOverview)(panel, p, ctx);
  }

  /* ---- 1. OVERVIEW (6+3 Sparkline KPIs, Colored Contribution, 2-Group Standings, Needs Attention & Footprint) ---- */
  function renderTabOverview(panel, p) {
    const k = p.kpis;
    const row1Kpis = [
      { label: 'IMPRESSIONS', ...k.impressions, spark: '2,12 12,8 22,14 32,9 42,13 52,7 64,11', col: '#EF4444' },
      { label: 'INTERACTIONS', ...k.interactions, spark: '2,14 12,10 22,12 32,7 42,11 52,8 64,6', col: '#22C55E' },
      { label: 'CALLS', ...k.calls, spark: '2,10 12,14 22,12 32,16 42,11 52,15 64,13', col: '#8B3DFF' },
      { label: 'DIRECTIONS', ...k.directions, spark: '2,16 12,13 22,15 32,9 42,11 52,6 64,8', col: '#F59E0B' },
      { label: 'WEBSITE CLICKS', ...k.website, spark: '2,11 12,15 22,9 32,14 42,12 52,16 64,10', col: '#2E88F4' },
      { label: 'GROUP RATING', ...k.rating, spark: '', col: '' }
    ];
    const row2Kpis = [
      { label: 'NEW REVIEWS', ...k.newReviews },
      { label: 'REPLY TIME', ...k.replyTime },
      { label: 'PROFILE HEALTH', ...k.health }
    ];

    const branchColors = ['#4F46E5', '#EF4444', '#F59E0B', '#10B981', '#8B5CF6', '#EC4899', '#06B6D4', '#84CC16'];
    const totalImpr = p.branches.reduce((s, b) => s + b.impressions, 0) || 1;
    const totalAct = p.branches.reduce((s, b) => s + b.interactions, 0) || 1;
    const isMulti = p.branches.length > 1;

    const alerts = isMulti ? [
      { tone: 'danger', text: 'Mississauga: not verified — Google publishes nothing for it (3 failed phone call verifications)' },
      { tone: 'warning', text: 'Hamilton: calls down 47.1%' },
      { tone: 'warning', text: 'Kitchener: calls down 54.5%' },
      { tone: 'warning', text: 'Mississauga: profile health 29/100 — missing verify this profile, rating 4.5+, post in last 30 days' },
      { tone: 'warning', text: 'Toronto: 19 reviews without a reply' },
      { tone: 'neutral', text: 'Brantford: no Google post in the last 30 days' },
      { tone: 'neutral', text: 'Etobicoke: no Google post in the last 30 days' }
    ] : [];

    panel.innerHTML = `
      <!-- Row 1: 6 Sparkline KPI Cards -->
      <div class="grid-6">
        ${row1Kpis.map(item => `
          <div class="proj-kpi-tile" style="padding: 14px 16px;">
            <span class="bl-kpi-label" style="font-size: 10px;">${item.label}</span>
            <div class="row-between" style="align-items: flex-end; margin-top: 4px; gap: 6px;">
              <div>
                <div style="font-size: 21px; font-weight: 700; line-height: 1.1;">${item.val}</div>
                <div style="margin-top: 4px; font-size: 11px;">
                  <span class="${deltaClass(item.delta)}">${item.delta}</span>
                  ${item.prev ? `<span class="bl-body-sm" style="font-size: 10.5px;"> ${item.prev}</span>` : ''}
                </div>
              </div>
              ${item.spark ? `<svg width="54" height="22" viewBox="0 0 66 22" style="flex-shrink:0;"><polyline fill="none" stroke="${item.col}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" points="${item.spark}" /></svg>` : ''}
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Row 2: 3 Secondary KPI Cards -->
      <div class="grid-3">
        ${row2Kpis.map(item => `
          <div class="proj-kpi-tile" style="padding: 14px 18px;">
            <span class="bl-kpi-label" style="font-size: 10px;">${item.label}</span>
            <div style="font-size: 21px; font-weight: 700; margin-top: 4px;">${item.val}</div>
            ${item.prev ? `<span class="bl-body-sm" style="font-size: 11.5px;">${item.prev}</span>` : ''}
          </div>
        `).join('')}
      </div>

      <!-- Time-Series Chart Card -->
      <div class="bl-card stack-md">
        <div class="row-between">
          <div>
            <h3 class="bl-h4">${pState.chartMetric} over ${pState.period === '30d' ? '30 days' : pState.period}</h3>
            <p class="bl-body-sm" style="margin-top: 2px;">${p.dateRange} &middot; previous period ${p.prevRange}</p>
          </div>
          <div class="row-wrap" style="gap: 10px;">
            <select class="bl-select" id="proj-chart-metric" style="width: auto; height: 34px; font-size: 12.5px;">
              ${['Impressions', 'Interactions', 'Calls', 'Directions', 'Website'].map(m => `<option ${pState.chartMetric === m ? 'selected' : ''}>${m}</option>`).join('')}
            </select>
            <div class="bl-segmented">
              ${['Total', 'By location', 'Stacked'].map(v => `
                <button class="bl-segmented-btn ${pState.chartView === v ? 'is-active' : ''}" data-cview="${v}" style="padding: 5px 12px; font-size: 12px;">${v}</button>
              `).join('')}
            </div>
          </div>
        </div>
        <svg viewBox="0 0 640 120" width="100%" height="120" preserveAspectRatio="none" aria-label="Time-series chart">
          <defs>
            <linearGradient id="projArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#EF4444" stop-opacity="0.18" />
              <stop offset="100%" stop-color="#EF4444" stop-opacity="0.0" />
            </linearGradient>
          </defs>
          <path d="M0,76 L70,56 L140,64 L210,82 L280,44 L350,66 L420,48 L490,74 L560,62 L640,70 L640,120 L0,120 Z" fill="url(#projArea)" />
          <path d="M0,76 L70,56 L140,64 L210,82 L280,44 L350,66 L420,48 L490,74 L560,62 L640,70" fill="none" stroke="#EF4444" stroke-width="2" stroke-linecap="round" />
        </svg>
        <div class="row-between bl-body-sm" style="font-size: 11px;">
          <span>Nov 7</span><span>Nov 11</span><span>Nov 15</span><span>Nov 19</span><span>Nov 23</span><span>Nov 27</span><span>Dec 1</span><span>Dec 5</span>
        </div>
      </div>

      <!-- 2-Column Breakdown: Contribution + Standings -->
      <div class="grid-2" style="align-items: start;">
        <div class="bl-card stack-md">
          <div class="row-between">
            <div>
              <h3 class="bl-h4">Contribution</h3>
              <p class="bl-body-sm">Who the project is made of.</p>
            </div>
            <select class="bl-select" style="width: auto; height: 32px; font-size: 12px;">
              <option>Impressions</option><option>Maps views</option><option>Search views</option>
              <option>Interactions</option><option>Calls</option><option>Directions</option><option>Website</option>
            </select>
          </div>
          <div class="bar-list" style="gap: 10px;">
            ${p.branches.map((b, i) => {
              const pct = Math.round((b.impressions / totalImpr) * 100);
              const col = branchColors[i % branchColors.length];
              return `
                <div class="bar-row">
                  <div class="bar-row-head" style="font-size: 13px;">
                    <span><span class="bl-dot" style="background: ${col}; margin-right: 6px;"></span><strong>${b.name}</strong></span>
                    <span><strong>${b.impressions.toLocaleString()}</strong> <span class="bl-body-sm">${pct}%</span></span>
                  </div>
                  <div class="bl-progress" style="height: 6px;"><div class="bl-progress-bar" style="width: ${pct}%; background: ${col};"></div></div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div class="bl-card stack-md">
          <div>
            <h3 class="bl-h4">Standings</h3>
            <p class="bl-body-sm">Ranked on interactions in this period.</p>
          </div>
          <span class="bl-caption" style="color: var(--bl-green-700);">Carrying the project</span>
          <div class="kv-list">
            ${p.branches.slice(0, 3).map((b, i) => `
              <div class="kv-row">
                <span class="row-wrap" style="gap: 8px;"><span class="bl-body-sm">${i + 1}</span><strong>${b.name}</strong></span>
                <span class="kv-val">${b.interactions} <span class="bl-badge bl-badge-success" style="font-size: 11px;">${Math.round((b.interactions / totalAct) * 100)}%</span></span>
              </div>
            `).join('')}
          </div>
          ${isMulti ? `
            <span class="bl-caption" style="color: var(--bl-amber-600); margin-top: 6px;">Needs attention</span>
            <div class="kv-list">
              ${[...p.branches].reverse().slice(0, 3).map((b, i) => `
                <div class="kv-row">
                  <span class="row-wrap" style="gap: 8px;"><span class="bl-body-sm">${i + 1}</span><strong>${b.name}</strong></span>
                  <span class="kv-val">${Math.max(0, Math.round(b.interactions / 12))} <span class="bl-badge bl-badge-warning" style="font-size: 11px;">${Math.max(1, Math.round((b.interactions / totalAct) * 20))}%</span></span>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      </div>

      <!-- 2-Column Bottom: Needs Attention + Footprint -->
      <div class="grid-2" style="align-items: start;">
        <div class="bl-card stack-md">
          <div>
            <h3 class="bl-h4">Needs attention</h3>
            <p class="bl-body-sm">${alerts.length ? `${alerts.length + 10} items worth a look` : 'Nothing to review'}</p>
          </div>
          ${alerts.length === 0 ? `
            <p class="bl-body-sm">Nothing needs attention: every profile is open, answered and moving.</p>
          ` : `
            <div class="stack-md" style="gap: 8px;">
              ${alerts.map(a => {
                const targetTab = a.text.toLowerCase().includes('review') ? 'reviews' : a.text.toLowerCase().includes('health') || a.text.toLowerCase().includes('verif') ? 'health' : 'actions';
                return `
                  <button type="button" data-jump-tab="${targetTab}" style="width: 100%; text-align: left; border: none; cursor: pointer; display: flex; align-items: center; justify-content: space-between; padding: 9px 12px; border-radius: var(--radius-block); background: ${a.tone === 'danger' ? 'var(--bl-red-50)' : a.tone === 'warning' ? 'var(--bl-amber-50)' : 'var(--bg-surface-subtle)'}; font-size: 12.5px; color: var(--text-primary); font-family: var(--font-sans);">
                    <span><span class="bl-dot bl-dot-${a.tone === 'neutral' ? 'accent' : a.tone}" style="margin-right: 8px;"></span>${a.text}</span>
                    <span class="bl-body-sm" style="font-size: 11px; flex-shrink: 0; margin-left: 8px;">Fix &rarr;</span>
                  </button>
                `;
              }).join('')}
            </div>
          `}
        </div>

        <div class="bl-card stack-md">
          <div class="row-between">
            <div>
              <h3 class="bl-h4">Footprint</h3>
              <p class="bl-body-sm">Each branch carries its own number.</p>
            </div>
            <select class="bl-select" style="width: auto; height: 32px; font-size: 12px;">
              <option>Impressions</option><option>Interactions</option><option>Calls</option><option>Directions</option>
            </select>
          </div>
          <div class="footprint-map">
            <div class="row-wrap" style="gap: 16px;">
              ${p.branches.map((b, i) => {
                const sz = Math.max(34, Math.min(68, Math.round(30 + (b.impressions / totalImpr) * 52)));
                const col = branchColors[i % branchColors.length];
                return `<span class="footprint-pin" style="width:${sz}px;height:${sz}px;border-color:${col};background:${col}28;color:var(--text-primary);font-size:11.5px;" title="${b.name}">${b.impressions >= 1000 ? (b.impressions / 1000).toFixed(1) + 'K' : b.impressions}</span>`;
              }).join('')}
            </div>
          </div>
          <span class="bl-body-sm" style="font-size: 11.5px;">&#9679; storefront &middot; circle area = impressions &middot; &#9675; anchored on service area</span>
        </div>
      </div>
    `;

    document.getElementById('proj-chart-metric').addEventListener('change', e => {
      pState.chartMetric = e.target.value;
      renderTabOverview(panel, p);
    });
    panel.querySelectorAll('[data-cview]').forEach(btn => {
      btn.addEventListener('click', () => {
        pState.chartView = btn.dataset.cview;
        renderTabOverview(panel, p);
      });
    });
    panel.querySelectorAll('[data-jump-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        pState.activeTab = btn.dataset.jumpTab;
        const rootEl = panel.closest('#app-root');
        if (rootEl) renderDetail(rootEl, { setTopbar: () => {}, showToast: () => {}, openProjectsList: () => {} });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });
  }

  /* ---- 2. GMB ---- */
  function renderTabGMB(panel, p) {
    const k = p.kpis;
    const sorted = [...p.branches].sort((a, b) => {
      const map = { Calls: 'calls', Directions: 'directions', Impressions: 'impressions', 'New reviews': 'newReviews' };
      const key = map[pState.gmbSort] || 'impressions';
      return b[key] - a[key];
    });

    panel.innerHTML = `
      <div class="grid-4">
        <div class="bl-kpi-card"><span class="bl-kpi-label">Calls</span><span class="bl-kpi-value">${k.calls.val}</span><span class="bl-body-sm">${k.calls.prev}</span></div>
        <div class="bl-kpi-card"><span class="bl-kpi-label">Directions</span><span class="bl-kpi-value">${k.directions.val}</span><span class="${deltaClass(k.directions.delta)}">${k.directions.delta} ${k.directions.prev}</span></div>
        <div class="bl-kpi-card"><span class="bl-kpi-label">Impressions</span><span class="bl-kpi-value">${k.impressions.val}</span><span class="${deltaClass(k.impressions.delta)}">${k.impressions.delta} ${k.impressions.prev}</span></div>
        <div class="bl-kpi-card"><span class="bl-kpi-label">New reviews</span><span class="bl-kpi-value">${k.newReviews.val}</span><span class="bl-body-sm">${k.newReviews.prev}</span></div>
      </div>

      <div class="row-between">
        <div class="row-wrap" style="gap: 8px;">
          <span class="bl-body-sm" style="font-weight: 600;">Sort by</span>
          ${['Calls', 'Directions', 'Impressions', 'New reviews'].map(s => `
            <button class="bl-chip ${pState.gmbSort === s ? 'is-active' : ''}" data-gmb-sort="${s}">${s}</button>
          `).join('')}
        </div>
        <span class="bl-body-sm">${p.locationsCount} locations &middot; change is against the previous period of the same length</span>
      </div>

      <div class="stack-md">
        ${sorted.map((b, i) => `
          <div class="gmb-branch-row">
            <div class="row-wrap" style="gap: 12px;">
              <span class="bl-rank-pill">${i + 1}</span>
              <div>
                <strong>${b.name}</strong>
                <div class="bl-body-sm">${b.city} &middot; <span style="color: var(--bl-star);">&#9733;</span> ${b.rating} (${b.reviews})</div>
              </div>
            </div>
            <div class="gmb-inline-metrics">
              <div class="gmb-mini-box"><span class="bl-caption" style="font-size: 10px;">Calls</span><strong>${b.calls}</strong></div>
              <div class="gmb-mini-box"><span class="bl-caption" style="font-size: 10px;">Directions</span><strong>${b.directions} <span class="${deltaClass(b.dirDelta)}">${b.dirDelta}</span></strong></div>
              <div class="gmb-mini-box"><span class="bl-caption" style="font-size: 10px;">Impressions</span><strong>${b.impressions} <span class="${deltaClass(b.imprDelta)}">${b.imprDelta}</span></strong></div>
              <div class="gmb-mini-box"><span class="bl-caption" style="font-size: 10px;">New reviews</span><strong>${b.newReviews}</strong></div>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    panel.querySelectorAll('[data-gmb-sort]').forEach(btn => {
      btn.addEventListener('click', () => {
        pState.gmbSort = btn.dataset.gmbSort;
        renderTabGMB(panel, p);
      });
    });
  }

  /* ---- 3. KEYWORDS ---- */
  function renderTabKeywords(panel, p) {
    panel.innerHTML = `
      <div class="row-between">
        <div>
          <h3 class="bl-h4">All tracked keywords &middot; &#9733; first &middot; last 2 months</h3>
          <p class="bl-body-sm" style="margin-top: 4px;">0 of ${p.locationsCount} locations linked to an SEO project</p>
        </div>
        <div class="bl-rank-legend">
          <span class="bl-rank-legend-item"><span class="bl-dot bl-dot-success"></span>top 3</span>
          <span class="bl-rank-legend-item"><span class="bl-dot bl-dot-warning"></span>top 10</span>
          <span class="bl-rank-legend-item"><span class="bl-dot bl-dot-danger"></span>11+</span>
          <span class="bl-rank-legend-item"><em>italic = carried from an earlier scan</em></span>
        </div>
      </div>

      <div class="bl-card stack-md">
        <span class="bl-caption">No keyword data (${p.branches.length})</span>
        <div class="kv-list">
          ${p.branches.map(b => `
            <div class="kv-row">
              <span class="kv-key" style="color: var(--text-primary); font-weight: 600;">${b.name}</span>
              <span class="bl-badge bl-badge-neutral">not linked</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  /* ---- 4. GSC ---- */
  function renderTabGSC(panel, p, ctx) {
    panel.innerHTML = `
      <div class="row-wrap">
        <span class="bl-body-sm" style="font-weight: 600;">Business</span>
        <select class="bl-select" style="width: auto; height: 36px;">
          ${p.branches.map(b => `<option>${b.name} — not linked</option>`).join('')}
        </select>
      </div>
      <div class="bl-empty-state">
        <div class="bl-empty-icon">${window.blIcon('search', 15)}</div>
        <h3 class="bl-h4">This business has no SEO project linked</h3>
        <p class="bl-body-sm" style="max-width: 480px;">Search Console is read through the SEO project whose GMB profile is this location. Link an SEO project to inspect clicks, impressions, CTR, and queries here.</p>
        <button class="bl-btn bl-btn-primary bl-btn-sm" id="btn-gsc-seo" style="margin-top: 6px;">Open SEO &rarr;</button>
      </div>
    `;
    document.getElementById('btn-gsc-seo').addEventListener('click', () => ctx.showToast('Open Search & SEO (local preview)'));
  }

  /* ---- 5. ORGANIC LEADS ---- */
  function renderTabOrganicLeads(panel, p, ctx) {
    panel.innerHTML = `
      <div>
        <h3 class="bl-h4">Organic leads &middot; last 30 days</h3>
        <p class="bl-body-sm" style="margin-top: 4px;">2026-11-08 &rarr; 2026-12-07 vs 2026-10-09 &rarr; 2026-11-07 &middot; GA4 events mapped per project, Organic Search only &middot; same numbers as Organic Conversions</p>
      </div>
      <div class="bl-card stack-md">
        <span class="bl-caption">Not set up yet (${p.branches.length})</span>
        <div class="kv-list">
          ${p.branches.map(b => `
            <div class="kv-row">
              <span style="font-weight: 600;">${b.name}</span>
              <span class="row-wrap" style="gap: 12px;">
                <span class="bl-body-sm">no SEO project</span>
                <button class="bl-btn bl-btn-ghost bl-btn-sm" data-setup-lead="${b.name}" style="color: var(--bl-purple-600);">Set up &rarr;</button>
              </span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    panel.querySelectorAll('[data-setup-lead]').forEach(btn => {
      btn.addEventListener('click', () => ctx.showToast(`Set up Organic Leads for ${btn.dataset.setupLead}`));
    });
  }

  /* ---- 6. GRID MAPS ---- */
  function renderTabGridMaps(panel, p, ctx) {
    panel.innerHTML = `
      <div class="row-wrap">
        <span class="bl-body-sm" style="font-weight: 600;">Business</span>
        <select class="bl-select" style="width: auto; height: 36px;">
          ${p.branches.map(b => `<option>${b.name} &middot; no scans</option>`).join('')}
        </select>
      </div>
      <div class="bl-empty-state">
        <div class="bl-empty-icon">${window.blIcon('presence', 18)}</div>
        <h3 class="bl-h4">No grid scans for this location</h3>
        <p class="bl-body-sm" style="max-width: 460px;">Run a geo-grid scan to map your local pack rankings across the service area.</p>
        <button class="bl-btn bl-btn-primary bl-btn-sm" id="btn-open-grid" style="margin-top: 6px;">Open Grid Scan &rarr;</button>
      </div>
    `;
    document.getElementById('btn-open-grid').addEventListener('click', () => {
      if (window.BL_NAVIGATE) window.BL_NAVIGATE('grid-scan');
      else ctx.showToast('Open Grid Scan');
    });
  }

  /* ---- 7. AI VISIBILITY ---- */
  function renderTabAIVisibility(panel, p, ctx) {
    panel.innerHTML = `
      <div class="row-between">
        <div class="row-wrap">
          <span class="bl-body-sm" style="font-weight: 600;">Business</span>
          <select class="bl-select" style="width: auto; height: 36px;">
            ${p.branches.map(b => `<option>${b.name} — not linked</option>`).join('')}
          </select>
        </div>
        <button class="bl-btn bl-btn-outline bl-btn-sm" id="btn-open-aivis">Open AI Visibility &rarr;</button>
      </div>
      <div class="bl-empty-state">
        <div class="bl-empty-icon">${window.blIcon('sparkles', 18)}</div>
        <h3 class="bl-h4">This location has no SEO project linked</h3>
        <p class="bl-body-sm" style="max-width: 460px;">Link an SEO project to track how ChatGPT, Gemini, Claude, and Perplexity mention and cite this branch.</p>
        <button class="bl-btn bl-btn-primary bl-btn-sm" id="btn-aivis-seo" style="margin-top: 6px;">Open SEO &rarr;</button>
      </div>
    `;
    document.getElementById('btn-open-aivis').addEventListener('click', () => {
      if (window.BL_NAVIGATE) window.BL_NAVIGATE('ai-visibility');
      else ctx.showToast('Open AI Visibility');
    });
    document.getElementById('btn-aivis-seo').addEventListener('click', () => {
      if (window.BL_NAVIGATE) window.BL_NAVIGATE('seo-projects');
      else ctx.showToast('Open SEO Projects');
    });
  }

  /* ---- 8. GOOGLE ADS ---- */
  function renderTabGoogleAds(panel, p, ctx) {
    panel.innerHTML = `
      <div class="bl-card row-between" style="padding: 16px 20px;">
        <div class="row-wrap" style="gap: 12px;">
          <span class="bl-caption">Google Ads account</span>
          <span class="bl-badge bl-badge-neutral">Not chosen</span>
        </div>
        <button class="bl-btn bl-btn-primary bl-btn-sm" id="btn-choose-ads">Choose account</button>
      </div>
      <div class="bl-empty-state">
        <div class="bl-empty-icon">${window.blIcon('traffic', 18)}</div>
        <h3 class="bl-h4">No Google Ads account for this project</h3>
        <p class="bl-body-sm" style="max-width: 500px;">Choose the client's account above. It is saved on the project, not on a location — an Ads account is usually one per client.</p>
      </div>
    `;
    document.getElementById('btn-choose-ads').addEventListener('click', () => {
      if (window.BL_NAVIGATE) window.BL_NAVIGATE('ads');
      else ctx.showToast('Choose Google Ads account');
    });
  }

  /* ---- 9. COMPARE ---- */
  function renderTabCompare(panel, p) {
    const cols = ['Impressions', 'Maps views', 'Search views', 'Mobile', 'Desktop', 'Interactions', 'Calls', 'Directions', 'Website', 'Messages', 'Bookings'];
    const totImpr = p.branches.reduce((s, b) => s + b.impressions, 0);
    const totAct = p.branches.reduce((s, b) => s + b.interactions, 0);
    const totCalls = p.branches.reduce((s, b) => s + b.calls, 0);
    const totDir = p.branches.reduce((s, b) => s + b.directions, 0);
    const totWeb = p.branches.reduce((s, b) => s + b.website, 0);

    panel.innerHTML = `
      <div class="row-wrap" style="gap: 8px;">
        <span class="bl-body-sm" style="font-weight: 600;">Columns</span>
        ${cols.map((c, i) => `<span class="bl-chip ${i < 6 ? 'is-active' : ''}">${c}</span>`).join('')}
      </div>
      <div class="bl-body-sm">Shading is per column &middot; click a row for the detail</div>

      <div class="bl-table-wrap" style="overflow-x: auto;">
        <table class="bl-table">
          <thead>
            <tr>
              <th>Location</th>
              <th>Health</th>
              <th>Trend</th>
              <th>Impr. &darr;</th>
              <th>Actions</th>
              <th>Calls</th>
              <th>Directions</th>
              <th>Website</th>
              <th>&#9733;</th>
              <th>New</th>
              <th>Reply</th>
              <th>No reply</th>
            </tr>
          </thead>
          <tbody>
            ${p.branches.map(b => `
              <tr>
                <td><strong>${b.name}</strong></td>
                <td><span class="bl-badge bl-badge-tint">${b.health}</span></td>
                <td>
                  <svg width="56" height="18" viewBox="0 0 56 18"><polyline fill="none" stroke="#2E88F4" stroke-width="2" points="2,14 14,10 26,12 38,6 54,8" /></svg>
                </td>
                <td style="background: var(--bl-blue-50);"><strong>${b.impressions}</strong> <span class="${deltaClass(b.imprDelta)}">${b.imprDelta}</span></td>
                <td style="background: var(--bl-purple-50);"><strong>${b.interactions}</strong> <span class="${deltaClass(b.actDelta)}">${b.actDelta}</span></td>
                <td>${b.calls} <span class="${deltaClass(b.callsDelta)}">${b.callsDelta}</span></td>
                <td>${b.directions} <span class="${deltaClass(b.dirDelta)}">${b.dirDelta}</span></td>
                <td>${b.website} <span class="${deltaClass(b.webDelta)}">${b.webDelta}</span></td>
                <td><strong>${b.rating}</strong></td>
                <td>${b.newReviews}</td>
                <td>${b.replyTime}</td>
                <td>${b.unanswered}</td>
              </tr>
            `).join('')}
            <tr style="background: var(--bg-surface-subtle); font-weight: 700;">
              <td colspan="3">Project total</td>
              <td>${totImpr} <span class="${deltaClass(p.kpis.impressions.delta)}">${p.kpis.impressions.delta}</span></td>
              <td>${totAct} <span class="${deltaClass(p.kpis.interactions.delta)}">${p.kpis.interactions.delta}</span></td>
              <td>${totCalls}</td>
              <td>${totDir}</td>
              <td>${totWeb}</td>
              <td colspan="4"></td>
            </tr>
          </tbody>
        </table>
      </div>
    `;
  }

  /* ---- 10. REVIEWS ---- */
  function renderTabReviews(panel, p, ctx) {
    const list = p.reviews.filter(r => {
      if (pState.reviewFilter === 'unanswered' && r.replied) return false;
      if (pState.reviewFilter === 'answered' && !r.replied) return false;
      return true;
    });
    const unanswered = p.reviews.filter(r => !r.replied).length;

    panel.innerHTML = `
      <div class="row-between">
        <div class="row-wrap" style="gap: 10px;">
          <div class="bl-segmented">
            <button class="bl-segmented-btn ${pState.reviewFilter === 'unanswered' ? 'is-active' : ''}" data-rf="unanswered" style="padding: 5px 12px; font-size: 12px;">Needs a reply</button>
            <button class="bl-segmented-btn ${pState.reviewFilter === 'all' ? 'is-active' : ''}" data-rf="all" style="padding: 5px 12px; font-size: 12px;">All</button>
            <button class="bl-segmented-btn ${pState.reviewFilter === 'answered' ? 'is-active' : ''}" data-rf="answered" style="padding: 5px 12px; font-size: 12px;">Answered</button>
          </div>
          <div class="bl-chip-group">
            ${['Any rating', '≤ 3★', '≤ 2★'].map(rf => `<button class="bl-chip ${pState.ratingFilter === rf ? 'is-active' : ''}" data-ratf="${rf}">${rf}</button>`).join('')}
          </div>
        </div>
        <div class="row-wrap" style="gap: 10px;">
          <span class="bl-body-sm">${unanswered} of ${p.reviews.length} recent reviews have no reply</span>
          <button class="bl-btn bl-btn-outline bl-btn-sm" id="btn-pr-refresh">${window.blIcon('refresh', 14)} Refresh</button>
        </div>
      </div>

      <div class="stack-md">
        ${list.length === 0 ? `
          <div class="bl-empty-state">
            <h3 class="bl-h4">All caught up</h3>
            <p class="bl-body-sm">No reviews match the current filter.</p>
          </div>
        ` : list.map(r => `
          <div class="bl-review-card">
            <div class="row-between">
              <div class="row-wrap" style="gap: 10px;">
                <span class="bl-avatar-initials">${r.initials}</span>
                <div>
                  <div class="row-wrap" style="gap: 8px;">
                    <strong style="font-size: 14px;">${r.author}</strong>
                    <span class="bl-badge bl-badge-tint">${r.location}</span>
                  </div>
                  <div class="bl-stars">${'&#9733;'.repeat(r.rating)}</div>
                </div>
              </div>
              <span class="bl-body-sm">${r.date}</span>
            </div>
            <p class="bl-body" style="font-size: 14px; font-style: ${r.text.includes('no text') ? 'italic' : 'normal'};">${r.text}</p>
            ${r.replied
              ? `<div class="owner-reply-box"><strong>Owner reply:</strong> ${r.replyText}</div>`
              : `
                <div class="row-wrap" style="gap: 8px; margin-top: 4px;">
                  <button class="bl-btn bl-btn-accent bl-btn-sm" data-ai-draft="${r.id}">&#10022; AI draft</button>
                  <button class="bl-btn bl-btn-primary bl-btn-sm" data-pub-reply="${r.id}">Publish reply</button>
                </div>
              `}
          </div>
        `).join('')}
      </div>
    `;

    panel.querySelectorAll('[data-rf]').forEach(btn => {
      btn.addEventListener('click', () => { pState.reviewFilter = btn.dataset.rf; renderTabReviews(panel, p, ctx); });
    });
    panel.querySelectorAll('[data-ratf]').forEach(btn => {
      btn.addEventListener('click', () => { pState.ratingFilter = btn.dataset.ratf; renderTabReviews(panel, p, ctx); });
    });
    document.getElementById('btn-pr-refresh').addEventListener('click', () => ctx.showToast('Reviews refreshed'));
    panel.querySelectorAll('[data-ai-draft]').forEach(btn => {
      btn.addEventListener('click', () => ctx.showToast('AI draft generated: "Thank you for the 5-star rating!"'));
    });
    panel.querySelectorAll('[data-pub-reply]').forEach(btn => {
      btn.addEventListener('click', () => {
        const rev = p.reviews.find(x => x.id === btn.dataset.pubReply);
        if (rev) {
          rev.replied = true;
          rev.replyText = 'Thank you so much for your 5-star rating! We appreciate your support.';
          p.unansweredCount = Math.max(0, p.unansweredCount - 1);
          ctx.showToast('Reply published (local preview)');
          renderDetail(document.getElementById('app-root'), ctx);
        }
      });
    });
  }

  /* ---- 11. HEALTH ---- */
  function renderTabHealth(panel, p) {
    const scores = p.branches.map(b => b.health);
    const avg = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    const best = Math.max(...scores);
    const worst = Math.min(...scores);
    const answeredPct = p.reviewsCount > 0 ? Math.round(((p.reviewsCount - p.unansweredCount) / p.reviewsCount) * 100) : 0;

    panel.innerHTML = `
      <div class="grid-4">
        <div class="bl-kpi-card"><span class="bl-kpi-label">Average health</span><span class="bl-kpi-value">${avg}/100</span></div>
        <div class="bl-kpi-card"><span class="bl-kpi-label">Best</span><span class="bl-kpi-value">${best}/100</span></div>
        <div class="bl-kpi-card"><span class="bl-kpi-label">Worst</span><span class="bl-kpi-value">${worst}/100</span></div>
        <div class="bl-kpi-card"><span class="bl-kpi-label">Answered reviews</span><span class="bl-kpi-value">${answeredPct}%</span><span class="bl-body-sm">from ${p.unansweredCount} waiting</span></div>
      </div>

      <div class="bl-card stack-md">
        <div>
          <h3 class="bl-h4">Profile checks &times; locations</h3>
          <p class="bl-body-sm" style="margin-top: 3px;">A full red column is one campaign across the client. A red row is one branch that was never finished.</p>
        </div>

        <div class="bl-table-wrap" style="box-shadow: none;">
          <table class="bl-table">
            <thead>
              <tr>
                <th>Check</th>
                ${p.branches.map(b => `<th style="text-align: center;">${b.name} <span class="bl-badge bl-badge-tint">${b.health}</span></th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${window.BL_DATA.healthChecks.map((chk, idx) => `
                <tr>
                  <td><strong>${chk}</strong></td>
                  ${p.branches.map(b => `<td style="text-align: center;"><span class="bl-check-dot is-${b.checks[idx] || 'full'}" title="${b.checks[idx] || 'full'}"></span></td>`).join('')}
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  /* ---- 12. ACTIONS ---- */
  function renderTabActions(panel, p, ctx) {
    const tones = ['professional', 'friendly', 'formal', 'empathetic', 'enthusiastic', 'concise'];
    const starOpts = ['3★ and above', '4★ and above', 'Every review', 'Only 1–2★'];
    const n = p.branches.length;

    panel.innerHTML = `
      <!-- Card 1: Post to several locations -->
      <div class="bl-card stack-md">
        <div>
          <h3 class="bl-h4">Post to several locations</h3>
          <p class="bl-body-sm" style="margin-top: 3px;">One post, published to the branches you pick.</p>
        </div>

        <div class="row-wrap" style="gap: 8px;">
          <span class="bl-body-sm" style="font-weight: 600;">Applies to &middot; ${n} / ${n}</span>
          ${p.branches.map(b => `<span class="bl-chip is-active">&#10003; ${b.name}</span>`).join('')}
        </div>

        <div class="bl-field">
          <div class="row-between">
            <label class="bl-label">Post text</label>
            <span class="bl-body-sm" style="font-size: 11.5px;">0 / 1500 &middot; Google truncates around 250 characters in the card view</span>
          </div>
          <textarea class="bl-textarea" id="bulk-post-txt" placeholder="Write your multi-location update..."></textarea>
        </div>

        <div class="row-wrap" style="gap: 10px;">
          <input class="bl-input" style="flex: 1; min-width: 220px;" type="text" placeholder="Keywords for AI draft (e.g. winter promo, free inspection)..." />
          <button class="bl-btn bl-btn-accent bl-btn-sm" id="btn-bulk-ai-draft">&#10022; AI draft</button>
        </div>

        <div class="row-wrap" style="gap: 10px;">
          <span class="bl-label">Image (optional)</span>
          <div class="bl-segmented">
            <button class="bl-segmented-btn ${pState.actionImgMode === 'Link' ? 'is-active' : ''}" data-imgm="Link" style="padding: 4px 12px; font-size: 12px;">Link</button>
            <button class="bl-segmented-btn ${pState.actionImgMode === 'Upload' ? 'is-active' : ''}" data-imgm="Upload" style="padding: 4px 12px; font-size: 12px;">Upload a file</button>
          </div>
        </div>

        <div>
          <button class="bl-btn bl-btn-primary" id="btn-bulk-publish">Publish to ${n} ${n === 1 ? 'location' : 'locations'}</button>
        </div>
      </div>

      <!-- Card 2: Review auto-reply policy -->
      <div class="bl-card stack-md">
        <div>
          <h3 class="bl-h4">Review auto-reply policy</h3>
          <p class="bl-body-sm" style="margin-top: 3px;">Writes the same per-location config the single-business tab uses, so the scheduler picks it up immediately.</p>
        </div>

        <div class="row-wrap" style="gap: 8px;">
          <span class="bl-body-sm" style="font-weight: 600;">Applies to &middot; ${n} / ${n}</span>
          ${p.branches.map(b => `<span class="bl-chip is-active">&#10003; ${b.name}</span>`).join('')}
        </div>

        <div>
          <div class="bl-label" style="margin-bottom: 8px;">Mode</div>
          <div class="grid-3">
            ${[
              { id: 'Off', desc: 'Off — manual only' },
              { id: 'Auto', desc: 'Auto — reply on its own' },
              { id: 'Semi', desc: 'Semi — draft, you approve' }
            ].map(m => `
              <button class="mode-card ${pState.actionMode === m.id ? 'is-active' : ''}" data-amode="${m.id}">
                <div class="mode-card-title">${m.id}</div>
                <div class="mode-card-desc">${m.desc}</div>
              </button>
            `).join('')}
          </div>
        </div>

        <div>
          <div class="bl-label" style="margin-bottom: 8px;">Tone</div>
          <div class="bl-chip-group">
            ${tones.map(tn => `<button class="bl-chip ${pState.actionTone === tn ? 'is-active' : ''}" data-atone="${tn}">${tn}</button>`).join('')}
          </div>
        </div>

        <div>
          <div class="bl-label" style="margin-bottom: 8px;">Reply to</div>
          <div class="bl-chip-group">
            ${starOpts.map(st => `<button class="bl-chip ${pState.actionStars === st ? 'is-active' : ''}" data-astars="${st}">${st}</button>`).join('')}
          </div>
        </div>

        <div class="bl-field" style="max-width: 380px;">
          <label class="bl-label">Signature name</label>
          <input class="bl-input" type="text" placeholder="Business name" value="${p.name}" />
        </div>

        <div class="row-between">
          <button class="bl-btn bl-btn-primary" id="btn-apply-policy">Apply to ${n} ${n === 1 ? 'location' : 'locations'}</button>
          <span class="bl-body-sm">Current state: 0 of ${n} locations have auto-reply on.</span>
        </div>
      </div>
    `;

    document.getElementById('btn-bulk-ai-draft').addEventListener('click', () => {
      document.getElementById('bulk-post-txt').value = `New seasonal update from ${p.name}! Reach out to your nearest branch today for fast, trusted local service.`;
      ctx.showToast('AI draft inserted');
    });
    panel.querySelectorAll('[data-imgm]').forEach(btn => {
      btn.addEventListener('click', () => { pState.actionImgMode = btn.dataset.imgm; renderTabActions(panel, p, ctx); });
    });
    panel.querySelectorAll('[data-amode]').forEach(btn => {
      btn.addEventListener('click', () => { pState.actionMode = btn.dataset.amode; renderTabActions(panel, p, ctx); });
    });
    panel.querySelectorAll('[data-atone]').forEach(btn => {
      btn.addEventListener('click', () => { pState.actionTone = btn.dataset.atone; renderTabActions(panel, p, ctx); });
    });
    panel.querySelectorAll('[data-astars]').forEach(btn => {
      btn.addEventListener('click', () => { pState.actionStars = btn.dataset.astars; renderTabActions(panel, p, ctx); });
    });
    document.getElementById('btn-bulk-publish').addEventListener('click', () => ctx.showToast(`Published to ${n} location(s) (local preview)`));
    document.getElementById('btn-apply-policy').addEventListener('click', () => ctx.showToast(`Auto-reply policy applied to ${n} location(s)`));
  }

  /* ---- 13. SCANS ---- */
  function renderTabScans(panel, p, ctx) {
    panel.innerHTML = `
      <div class="row-between">
        <div>
          <h3 class="bl-h4">Scans across every location</h3>
          <p class="bl-body-sm" style="margin-top: 3px;">The latest grid, keyword and AI Visibility result for each branch. ${p.branches.length} location(s) have no SEO project linked yet.</p>
        </div>
        <div class="row-wrap" style="gap: 8px;">
          <button class="bl-btn bl-btn-outline bl-btn-sm" data-scan-all="Grid">&#9654; Grid scan &middot; all</button>
          <button class="bl-btn bl-btn-outline bl-btn-sm" data-scan-all="Keyword">&#9654; Keyword scan &middot; all</button>
          <button class="bl-btn bl-btn-accent bl-btn-sm" data-scan-all="AI Visibility">&#9654; AI Visibility &middot; all</button>
          <button class="icon-btn" id="btn-scans-refresh">${window.blIcon('refresh', 14)}</button>
        </div>
      </div>

      <div class="bl-table-wrap">
        <table class="bl-table">
          <thead>
            <tr>
              <th>Location</th>
              <th>Grid scan</th>
              <th>Keyword scan</th>
              <th>AI Visibility</th>
            </tr>
          </thead>
          <tbody>
            ${p.branches.map(b => `
              <tr>
                <td><strong>${b.name}</strong></td>
                <td colspan="3" class="bl-body-sm">Not linked &mdash; in SEO Projects, connect a project to this listing</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;

    panel.querySelectorAll('[data-scan-all]').forEach(btn => {
      btn.addEventListener('click', () => ctx.showToast(`Queued ${btn.dataset.scanAll} scan (local preview)`));
    });
    document.getElementById('btn-scans-refresh').addEventListener('click', () => ctx.showToast('Scan statuses refreshed'));
  }

  /* ---- 14. INSIGHTS ---- */
  function renderTabInsights(panel, p, ctx) {
    panel.innerHTML = `
      <div class="bl-card stack-md">
        <div class="row-between">
          <div style="max-width: 640px;">
            <h3 class="bl-h4">Cross-location read</h3>
            <p class="bl-body-sm" style="margin-top: 4px;">
              Sends this project's per-branch numbers to the model and asks the comparison question. Costs one call — run it when the period is the one you care about.
            </p>
          </div>
          <button class="bl-btn bl-btn-accent" id="btn-run-insights">&#10022; Analyse ${pState.period === '30d' ? '30 days' : pState.period}</button>
        </div>

        ${pState.insightsRun ? `
          <div style="padding: 16px 18px; border-radius: var(--radius-block); background: var(--bl-purple-50);">
            <div class="bl-caption" style="color: var(--bl-purple-700); margin-bottom: 6px;">AI Cross-Location Summary &mdash; ${p.name}</div>
            <p class="bl-body" style="font-size: 14px;">
              Interactions increased across the project while impressions dipped slightly (${p.kpis.impressions.delta}). Priority action: link SEO projects to unlock keyword &amp; AI Visibility tracking and clear ${p.unansweredCount} unanswered review(s) to lift overall Profile Health above 85/100.
            </p>
          </div>
        ` : ''}
      </div>
    `;

    document.getElementById('btn-run-insights').addEventListener('click', () => {
      pState.insightsRun = true;
      ctx.showToast('Cross-location analysis ready');
      renderTabInsights(panel, p, ctx);
    });
  }

  function getSelectedState() {
    return { id: pState.selectedId, tab: pState.activeTab };
  }

  function setSelectedState(id, tab) {
    if (id && pState.projects.some(x => x.id === id)) pState.selectedId = id;
    const validTabs = ['overview', 'gmb', 'keywords', 'gsc', 'leads', 'grid', 'ai-vis', 'ads', 'compare', 'reviews', 'health', 'actions', 'scans', 'insights'];
    if (tab && validTabs.includes(tab)) pState.activeTab = tab;
  }

  return { renderList, renderDetail, getSelectedState, setSelectedState };
})();
