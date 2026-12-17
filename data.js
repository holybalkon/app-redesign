/* ==========================================================================
   BridgeLocal Platform Redesign — Mock Data (Mirrors app.bridgelocal.ai/app)
   ========================================================================== */

window.BL_DATA = {
  totals: {
    locations: 136,
    visible: 93,
    hidden: 43
  },

  businesses: [
    {
      id: 'classic-waterproofing-london',
      name: 'Classic Basement Waterproofing London',
      initial: 'C',
      tone: 'tone-purple',
      coverImage: 'assets/cover-waterproofing.jpg',
      status: 'Open',
      verified: true,
      hidden: false,
      category: 'Waterproofing service',
      address: '229 Grand Ave, London, ON N6C 1M6, CA',
      phone: '(226) 778-4410',
      website: 'https://classicwaterproofing.ca/london',
      posts30d: 13,
      replies30d: 7,
      rating: 4.9,
      reviewCount: 50,
      unreplied: 1,
      profile: {
        street: '229 Grand Ave',
        city: 'London',
        region: 'Ontario',
        postalCode: 'N6C 1M6',
        country: 'Canada',
        serviceAreaType: 'CUSTOMER_AND_BUSINESS_LOCATION',
        serviceAreas: [
          'London, ON', 'Ingersoll, ON', 'St. Thomas, ON', 'Strathroy, ON',
          'Woodstock, ON', 'Dorchester, ON', 'Komoka, ON', 'Kilworth, ON',
          'Lucan, ON', 'Aylmer, ON', 'Tillsonburg, ON', 'Mount Brydges, ON'
        ],
        hours: [
          { day: 'Monday', time: '07:00 — 21:00' },
          { day: 'Tuesday', time: '07:00 — 21:00' },
          { day: 'Wednesday', time: '07:00 — 21:00' },
          { day: 'Thursday', time: '07:00 — 21:00' },
          { day: 'Friday', time: '07:00 — 21:00' },
          { day: 'Saturday', time: '08:00 — 18:00' },
          { day: 'Sunday', time: 'Closed' }
        ],
        primaryCategory: 'Waterproofing service',
        secondaryCategories: [
          'Foundation contractor', 'Drainage service',
          'Concrete contractor', 'Excavating contractor', 'Plumber'
        ],
        description: 'Classic Basement Waterproofing London provides interior and exterior basement waterproofing, foundation crack repair, weeping tile replacement, and sump pump installation across London and Southwestern Ontario. Backed by a transferable lifetime warranty.',
        locationId: 'locations/9842105571204891234',
        placeId: 'ChIJN1t_tDeuEmsRUsoyG83frY4',
        mapsUrl: 'https://maps.google.com/?cid=9842105571204891234',
        reviewUrl: 'https://g.page/r/classic-waterproofing-london/review',
        hasGoogleUpdates: true
      }
    },
    {
      id: 'my-city-movers-abbotsford',
      name: 'My City Movers | Abbotsford Movers',
      initial: 'M',
      tone: 'tone-blue',
      coverImage: 'assets/cover-movers.jpg',
      status: 'Open',
      verified: true,
      hidden: false,
      category: 'Mover',
      address: '32885 Mission Way, Abbotsford, BC',
      phone: '(289) 210-9389',
      website: 'https://mycitymovers.ca/abbotsford',
      posts30d: 11,
      replies30d: 14,
      rating: 4.8,
      reviewCount: 124,
      unreplied: 0
    },
    {
      id: 'aquatech-waterproofing-toronto',
      name: 'Aquatech Waterproofing Toronto',
      initial: 'A',
      tone: 'tone-dark',
      coverImage: 'assets/cover-aquatech.jpg',
      status: 'Open',
      verified: true,
      hidden: false,
      category: 'Waterproofing service',
      address: '4580 Dufferin St, North York, ON',
      phone: '(416) 300-2191',
      website: 'https://aquatechwaterproofing.ca',
      posts30d: 16,
      replies30d: 19,
      rating: 4.9,
      reviewCount: 312,
      unreplied: 2
    },
    {
      id: 'quality-appliance-repair',
      name: 'Quality Appliance Repair Calgary',
      initial: 'Q',
      tone: 'tone-purple',
      coverImage: 'assets/cover-appliance.jpg',
      status: 'Open',
      verified: true,
      hidden: false,
      category: 'Appliance repair service',
      address: '1420 40 Ave NE, Calgary, AB',
      phone: '(403) 555-0194',
      website: 'https://qualityappliancerepair.ca',
      posts30d: 9,
      replies30d: 11,
      rating: 4.7,
      reviewCount: 88,
      unreplied: 3
    },
    {
      id: 'hammertime-roofing-calgary',
      name: 'Hammertime Roofing & Exteriors',
      initial: 'H',
      tone: 'tone-blue',
      coverImage: 'assets/cover-roofing.jpg',
      status: 'Open',
      verified: true,
      hidden: false,
      category: 'Roofing contractor',
      address: '700 2 St SW, Calgary, AB',
      phone: '(403) 812-7740',
      website: 'https://hammertimeroofing.ca',
      posts30d: 8,
      replies30d: 6,
      rating: 5.0,
      reviewCount: 64,
      unreplied: 0
    },
    {
      id: 'lion-windows-doors',
      name: 'Lion Windows & Doors Vaughan',
      initial: 'L',
      tone: 'tone-dark',
      coverImage: 'assets/cover-windows.jpg',
      status: 'Open',
      verified: true,
      hidden: false,
      category: 'Window installation service',
      address: '1100 Petrolia Rd, Vaughan, ON',
      phone: '(905) 660-4412',
      website: 'https://lionwindows.ca',
      posts30d: 12,
      replies30d: 5,
      rating: 4.8,
      reviewCount: 91,
      unreplied: 1
    },
    {
      id: 'good-tire-edmonton',
      name: 'Good Tire & Auto Service',
      initial: 'G',
      tone: 'tone-purple',
      status: 'Open',
      verified: true,
      hidden: true,
      category: 'Tire shop',
      address: '10420 170 St NW, Edmonton, AB',
      phone: '(780) 484-9901',
      website: 'https://goodtire.ca',
      posts30d: 2,
      replies30d: 0,
      rating: 4.6,
      reviewCount: 41,
      unreplied: 4
    },
    {
      id: 'best-solution-plumbing',
      name: 'Best Solution Plumbing & Drain',
      initial: 'B',
      tone: 'tone-blue',
      status: 'Open',
      verified: false,
      hidden: true,
      category: 'Plumber',
      address: '890 Dundas St E, Mississauga, ON',
      phone: '(905) 220-1180',
      website: 'https://bestsolutionplumbing.ca',
      posts30d: 0,
      replies30d: 1,
      rating: 4.5,
      reviewCount: 27,
      unreplied: 2
    }
  ],

  reviews: [
    {
      id: 'r1',
      author: 'Nicholas Khamis',
      initials: 'NK',
      rating: 5,
      date: '12/03/2026',
      text: 'Fast, clean exterior waterproofing along our north foundation wall. The crew explained every step, installed new weeping tile and dimple board, and left the yard spotless.',
      reply: 'Thank you so much, Nicholas! We are thrilled the crew made the exterior waterproofing process smooth and clean. Enjoy your dry basement!'
    },
    {
      id: 'r2',
      author: 'Sarah Jenkins',
      initials: 'SJ',
      rating: 5,
      date: '11/28/2026',
      text: 'Had water seeping through a foundation crack after heavy rain. Classic Basement Waterproofing came the next morning and injected it in under two hours. Fair pricing and zero pressure.',
      reply: null
    },
    {
      id: 'r3',
      author: 'David Miller',
      initials: 'DM',
      rating: 5,
      date: '11/19/2026',
      text: 'Installed a new sump pump with battery backup. Great communication from quote to completion.',
      reply: 'Appreciate the 5-star review, David! Your sump pump and backup system are ready for any Ontario storm.'
    },
    ...Array.from({ length: 62 }, (_, idx) => {
      const names = [
        'Emily Carter', 'Liam Thompson', 'Olivia Patel', 'Noah Tremblay', 'Ava MacLeod',
        'Ethan Kowalski', 'Sophia Chen', 'Lucas Martin', 'Mia Desjardins', 'Mason Reid',
        'Chloe Brooks', 'Logan Fraser', 'Harper Singh', 'Benjamin Ross', 'Amelia Scott'
      ];
      const snippets = [
        'Very professional interior weeping tile installation. Zero dust left behind and basement stayed completely dry through the thaw.',
        'Prompt moisture inspection and honest advice. Fixed our window well drainage without pushing unnecessary work.',
        'Reliable team! Replaced our failing sump pump the same day and walked us through the battery backup alarm.',
        'Exterior foundation waterproofing done on schedule. Fair pricing compared to two other London quotes.',
        'Great experience from estimate to cleanup. Our crawlspace smells fresh and humidity dropped immediately.'
      ];
      const name = names[idx % names.length];
      const parts = name.split(' ');
      const initials = `${parts[0][0]}${parts[1][0]}`;
      const day = String(28 - (idx % 27)).padStart(2, '0');
      const month = idx < 25 ? '11' : idx < 50 ? '10' : '09';
      const rating = idx % 11 === 0 ? 4 : 5;
      return {
        id: `r${idx + 4}`,
        author: name,
        initials,
        rating,
        date: `${month}/${day}/2026`,
        text: snippets[idx % snippets.length],
        reply: idx % 14 === 0 ? null : `Thank you, ${parts[0]}! We appreciate your trust in Classic Basement Waterproofing.`
      };
    })
  ],

  performance: {
    range: '2026-11-08 → 2026-12-08',
    kpis: [
      { label: 'Total Views', value: 336, delta: '+18%', tone: 'blue' },
      { label: 'Direction Requests', value: 49, delta: '+24%', tone: 'purple' },
      { label: 'Website Clicks', value: 6, delta: '+12%', tone: 'green' },
      { label: 'Phone Clicks', value: 1, delta: '—', tone: 'amber' }
    ],
    channels: [
      { label: 'Google Search (Mobile)', value: 194, color: 'var(--bl-blue-500)' },
      { label: 'Google Search (Desktop)', value: 83, color: 'var(--bl-purple-400)' },
      { label: 'Google Maps (Desktop)', value: 30, color: 'var(--bl-blue-300)' },
      { label: 'Google Maps (Mobile)', value: 29, color: 'var(--bl-purple-300)' }
    ],
    allMetrics: [
      { name: 'Google Search (Mobile)', value: 194, group: 'Discovery' },
      { name: 'Google Search (Desktop)', value: 83, group: 'Discovery' },
      { name: 'Google Maps (Desktop)', value: 30, group: 'Discovery' },
      { name: 'Google Maps (Mobile)', value: 29, group: 'Discovery' },
      { name: 'Directions', value: 49, group: 'Actions' },
      { name: 'Website Clicks', value: 6, group: 'Actions' },
      { name: 'Phone Clicks', value: 1, group: 'Actions' },
      { name: 'Messages', value: 0, group: 'Actions' },
      { name: 'Bookings', value: 0, group: 'Actions' }
    ]
  },

  keywords: [
    { query: 'basement waterproofing london', count: 114 },
    { query: 'basement waterproofing london ontario', count: 77 },
    { query: 'basement', count: 73 },
    { query: 'foundation repair london ontario', count: 52 },
    { query: 'waterproofing london ontario', count: 44 },
    { query: 'foundation crack repair near me', count: 31 },
    { query: 'weeping tile replacement london', count: 24 },
    { query: 'sump pump installation london on', count: 18 },
    { query: 'wet basement repair', count: 12 },
    { query: 'exterior waterproofing contractors', count: 7 }
  ],

  media: [
    { id: 'm1', type: 'Cover', title: 'Brand Cover Banner' },
    { id: 'm2', type: 'Profile', title: 'Primary Brand Mark' },
    { id: 'm3', type: 'Additional', title: 'Exterior Membrane Project #01' },
    { id: 'm4', type: 'Additional', title: 'Sump Pump & Battery Backup' },
    { id: 'm5', type: 'Additional', title: 'Foundation Crack Injection' },
    { id: 'm6', type: 'Additional', title: 'Weeping Tile Drainage Layout' },
    { id: 'm7', type: 'Additional', title: 'Interior French Drain System' },
    { id: 'm8', type: 'Additional', title: 'Before / After Grading Check' }
  ],

  posts: [
    {
      id: 'p1',
      status: 'Live',
      type: 'Standard',
      date: '8 Dec 2026, 01:29',
      text: 'Heavy winter thaw ahead in London, ON! Book a complimentary basement moisture & foundation inspection before spring runoff begins. Lifetime transferable warranty on all waterproofing systems.'
    },
    {
      id: 'p2',
      status: 'Live',
      type: 'Standard',
      date: '2 Dec 2026, 14:10',
      text: 'Why does a battery backup sump pump matter? Power outages happen most often during severe storms — right when your sump pit fills fastest. Ask us about dual-pump protection.'
    },
    {
      id: 'p3',
      status: 'Scheduled',
      type: 'AI Generated',
      date: '14 Dec 2026, 09:00',
      text: 'Noticing white powdery residue (efflorescence) on your basement walls? That is an early sign of hydrostatic pressure. Call our London specialists for a permanent fix.'
    }
  ],

  aiAnalysis: {
    score: 65,
    model: 'gpt-4o-2024-08-06',
    tokens: '3826 → 1533',
    breakdown: [
      { category: 'Profile Completeness', score: 10, max: 15, status: 'warning' },
      { category: 'Categories & Attributes', score: 9, max: 10, status: 'success' },
      { category: 'Reviews & Sentiment', score: 14, max: 15, status: 'success' },
      { category: 'Owner Replies Speed', score: 8, max: 10, status: 'success' },
      { category: 'Google Posts Activity', score: 8, max: 10, status: 'success' },
      { category: 'Local Keywords Fit', score: 7, max: 10, status: 'warning' },
      { category: 'Media Freshness', score: 5, max: 10, status: 'warning' },
      { category: 'Q&A & Messaging', score: 4, max: 10, status: 'danger' },
      { category: 'Website Local SEO', score: 0, max: 10, status: 'danger' }
    ],
    doneWell: [
      'Strong 4.9★ rating across 50 authentic reviews with high customer trust.',
      'Consistent Google Posts cadence (13 posts in the last 30 days).',
      'Comprehensive 19-city Southwestern Ontario service area coverage.'
    ],
    criticalIssues: [
      {
        title: 'Missing Website Local SEO & Schema',
        problem: 'Website SEO scored 0/10 — missing LocalBusiness JSON-LD schema and London service landing H1 alignment.',
        impact: 'Search engines and AI Overviews cannot verify local service entities, suppressing organic & map pack rankings.',
        solution: 'Deploy LocalBusiness JSON-LD schema via BridgeLocal WordPress plugin and align London landing H1 + Meta Description.'
      },
      {
        title: 'Low Click-Through & Call Conversion',
        problem: 'Phone clicks (1) and Website clicks (6) lag behind 336 total views — CTA & UTM tracking need optimization.',
        impact: 'High profile visibility is not converting into measurable calls or attributed website leads.',
        solution: 'Add UTM parameters to GBP website/post links and highlight "Free Moisture Inspection" CTA in top posts.'
      },
      {
        title: 'Unreplied Review & Zero Customer Photos',
        problem: '1 unreplied 5-star review from Nov 28 and 0 customer-uploaded project photos in GBP.',
        impact: 'Slows down engagement signals and reduces social proof on Google Maps.',
        solution: 'Publish the AI-drafted reply to Sarah Jenkins and trigger post-job SMS photo requests.'
      }
    ],
    recommendations: [
      {
        priority: 'URGENT',
        tone: 'danger',
        title: 'Add LocalBusiness Schema & NAP match on London landing page',
        time: '30 min',
        impact: '+25% local pack relevance',
        steps: [
          'Install & connect the BridgeLocal WordPress Sync plugin on classicwaterproofing.ca.',
          'Inject LocalBusiness + HomeAndConstructionBusiness JSON-LD with exact London NAP.'
        ],
        snippetLabel: 'Recommended Meta Title & Description',
        snippet: 'Basement Waterproofing London ON | Classic Basement Waterproofing — Free moisture inspection, foundation crack repair & sump pump installation across Southwestern Ontario.'
      },
      {
        priority: 'HIGH',
        tone: 'warning',
        title: 'Enable UTM parameters on GBP Website & Post links',
        time: '15 min',
        impact: 'Full attribution in GA4',
        steps: [
          'Append ?utm_source=google&utm_medium=organic&utm_campaign=gbp to Website URL.',
          'Use tracked CTA links in weekly Google Posts.'
        ]
      },
      {
        priority: 'MEDIUM',
        tone: 'info',
        title: 'Seed 8 FAQ entries in Google Business Profile Q&A',
        time: '20 min',
        impact: 'Higher AI Overview citations',
        steps: [
          'Add questions covering crack injection cost, lifetime warranty, and emergency sump pump service.'
        ]
      },
      {
        priority: 'BONUS',
        tone: 'success',
        title: 'Request customer project photos via post-job SMS link',
        time: '10 min',
        impact: '+18% direction requests',
        steps: [
          'Send direct Google review + photo upload link within 24h of job completion.'
        ]
      }
    ],
    actionPlan: [
      {
        week: 'Week 1: Foundation',
        items: ['Deploy LocalBusiness JSON-LD schema', 'Reply to pending review', 'Accept Google profile updates']
      },
      {
        week: 'Week 2–3: Content & Reviews',
        items: ['Publish 2 geo-tagged posts/week', 'Launch SMS review + photo request flow', 'Add 8 Q&A pairs']
      },
      {
        week: 'Week 4: Analysis & Adjustment',
        items: ['Compare 30-day call & click lift', 'Audit top 10 keyword impressions', 'Refresh AI Visibility scan']
      }
    ],
    readyTexts: [
      {
        label: 'Optimized GBP Description (750 chars)',
        text: 'Classic Basement Waterproofing London is Southwestern Ontario’s trusted specialist for interior & exterior basement waterproofing, foundation crack injection, weeping tile replacement, and battery-backup sump pump installation. Serving London, St. Thomas, Woodstock, and Strathroy with a lifetime transferable warranty. Call today for a free moisture inspection.'
      },
      {
        label: 'AI-Suggested Reply for Sarah Jenkins (5★)',
        text: 'Thank you so much, Sarah! We know how stressful basement leaks are after heavy rain, so we are glad our London team could repair your foundation crack quickly and cleanly. Thank you for trusting Classic Basement Waterproofing!'
      }
    ],
    keywordsAnalysis: {
      topQueries: ['basement waterproofing london', 'foundation crack repair', 'weeping tile replacement'],
      untappedPotential: ['sump pump battery backup london', 'wet basement repair st thomas', 'exterior waterproofing cost ontario'],
      recommendedKeywords: [
        'basement waterproofing London ON',
        'foundation crack injection',
        'weeping tile replacement',
        'sump pump installation',
        'basement leak repair',
        'waterproofing contractor Southwestern Ontario'
      ]
    },
    reviewsAnalysis: {
      overall: 'Excellent reputation with 4.9★ average across 50 authentic customer reviews.',
      responseRate: '98% (49 of 50 replied)',
      positivePatterns: 'Clean job sites, fast crack repair turnaround, transparent pricing, and courteous London crew.',
      negativePatterns: 'None significant; occasional wish for faster scheduling after heavy spring rainstorms.',
      warnings: '1 pending 5-star review (Sarah Jenkins, Nov 28) awaits owner response.'
    },
    performanceAnalysis: [
      'Views: 336 total profile views in the last 30 days (+12% vs prior period), driven primarily by Google Maps.',
      'Maps vs Search: 68% of impressions come from Google Maps discovery queries; 32% from branded Search.',
      'Conversion actions: 49 direction requests show strong local intent, while phone (1) and website clicks (6) need stronger CTAs.'
    ],
    mediaPostsAnalysis: [
      'Photos: 24 owner-uploaded project photos on profile; 0 customer-uploaded photos.',
      'Missing assets: Exterior team/truck photo with branding and short 15s waterproofing process video.',
      'Posting frequency: 13 posts in the last 30 days (strong cadence). Keep geo-tagging posts by city (London, St. Thomas, Woodstock).'
    ],
    websiteSeoAnalysis: [
      { label: 'Primary URL', status: 'success', detail: 'classicwaterproofing.ca resolves over HTTPS (200 OK)' },
      { label: 'Meta description', status: 'warning', detail: 'Present, but missing London geo-modifier and CTA' },
      { label: 'Heading structure', status: 'danger', detail: 'Multiple H1 tags on service page; align single H1' },
      { label: 'Schema markup', status: 'danger', detail: 'Missing LocalBusiness & Service JSON-LD schema' },
      { label: 'Mobile optimization', status: 'success', detail: 'Responsive layout passes Core Web Vitals' },
      { label: 'Internal linking', status: 'warning', detail: 'Service pages need cross-links to London city hub' },
      { label: 'Open Graph', status: 'warning', detail: 'Missing og:image for social and AI preview cards' },
      { label: 'Technical SEO', status: 'success', detail: 'XML sitemap & robots.txt properly configured' },
      { label: 'Analytics & Pixels', status: 'warning', detail: 'GA4 active; GBP UTM attribution not yet enabled' },
      { label: 'Contact info on website', status: 'success', detail: 'NAP matches Google Business Profile exactly' },
      { label: 'Social media', status: 'warning', detail: 'Facebook & YouTube links present; Instagram missing' }
    ]
  },

  wpSteps: [
    'Log in to your WordPress Admin Dashboard (WP 5.6 or newer).',
    'Navigate to Users → Profile in the left admin menu.',
    'Scroll down to the Application Passwords section.',
    'Enter "BridgeLocal Sync" as the New Application Password Name.',
    'Click Add New Application Password.',
    'Copy the generated 24-character password (spaces are optional).',
    'Paste your Site URL, Username, and Password here, then click Test & Connect.'
  ],

  /* ------------------------------------------------------------------------
     PROJECTS (Exact First 4 Projects from https://app.bridgelocal.ai/app/projects)
     ------------------------------------------------------------------------ */
  projects: [
    {
      id: 'ai-award',
      name: 'AI Award',
      initial: 'A',
      locationsCount: 1,
      category: '',
      badgeCount: 0,
      locationPills: ['Calgary'],
      overflowCount: 0,
      impressions30d: '69',
      impressionsNum: 69,
      impressionsPrev: 83,
      impressionsDelta: -16.9,
      rating: '5.0',
      reviewsCount: 1,
      unansweredCount: 1,
      dateRange: '2026-11-06 → 2026-12-05',
      prevRange: '2026-10-07 → 2026-11-05',
      kpis: {
        impressions: { val: '69', delta: '▼16.9%', tone: 'danger', prev: 'from 83' },
        interactions: { val: '38', delta: '▲11.8%', tone: 'success', prev: 'from 34' },
        calls: { val: '0', delta: '—', tone: 'neutral', prev: 'from 0' },
        directions: { val: '37', delta: '▲8.8%', tone: 'success', prev: 'from 34' },
        website: { val: '1', delta: '▲100%', tone: 'success', prev: 'from 0' },
        rating: { val: '5.0 ★', delta: '—', tone: 'neutral', prev: '' },
        newReviews: { val: '0', delta: '—', tone: 'neutral', prev: 'from was 0' },
        replyTime: { val: '—', delta: '—', tone: 'neutral', prev: 'from no replies yet' },
        health: { val: '74/100', delta: '—', tone: 'neutral', prev: 'from worst 74' }
      },
      branches: [
        {
          name: 'Calgary',
          city: 'Calgary',
          health: 74,
          impressions: 69,
          imprDelta: '▼16.9%',
          interactions: 38,
          actDelta: '▲11.8%',
          calls: 0,
          callsDelta: '—',
          directions: 37,
          dirDelta: '▲8.8%',
          website: 1,
          webDelta: '▲100%',
          rating: '5.0',
          reviews: 1,
          newReviews: 0,
          replyTime: '—',
          unanswered: 1,
          linkedSeo: false,
          checks: ['full','full','full','full','full','empty','full','half','full','full','half','empty']
        }
      ],
      reviews: [
        {
          id: 'pr1',
          author: 'natalie varekha',
          initials: 'NV',
          rating: 5,
          location: 'Calgary',
          date: '30.05.2024',
          text: 'Rating only — no text left.',
          replied: false,
          replyText: ''
        }
      ]
    },
    {
      id: 'amplify',
      name: 'Amplify',
      initial: 'A',
      locationsCount: 1,
      category: '',
      badgeCount: 0,
      locationPills: ['Calgary'],
      overflowCount: 0,
      impressions30d: '422',
      impressionsNum: 422,
      impressionsPrev: 418,
      impressionsDelta: 1.0,
      rating: '4.9',
      reviewsCount: 19,
      unansweredCount: 0,
      dateRange: '2026-11-06 → 2026-12-05',
      prevRange: '2026-10-07 → 2026-11-05',
      kpis: {
        impressions: { val: '422', delta: '▲1%', tone: 'success', prev: 'from 418' },
        interactions: { val: '64', delta: '▲6.7%', tone: 'success', prev: 'from 60' },
        calls: { val: '12', delta: '▲20%', tone: 'success', prev: 'from 10' },
        directions: { val: '31', delta: '▲3.3%', tone: 'success', prev: 'from 30' },
        website: { val: '21', delta: '▲5%', tone: 'success', prev: 'from 20' },
        rating: { val: '4.9 ★', delta: '—', tone: 'neutral', prev: '' },
        newReviews: { val: '2', delta: '▲100%', tone: 'success', prev: 'from was 1' },
        replyTime: { val: '4h', delta: '—', tone: 'neutral', prev: 'avg response' },
        health: { val: '88/100', delta: '—', tone: 'neutral', prev: 'from worst 88' }
      },
      branches: [
        {
          name: 'Calgary',
          city: 'Calgary',
          health: 88,
          impressions: 422,
          imprDelta: '▲1%',
          interactions: 64,
          actDelta: '▲6.7%',
          calls: 12,
          callsDelta: '▲20%',
          directions: 31,
          dirDelta: '▲3.3%',
          website: 21,
          webDelta: '▲5%',
          rating: '4.9',
          reviews: 19,
          newReviews: 2,
          replyTime: '4h',
          unanswered: 0,
          linkedSeo: false,
          checks: ['full','full','full','full','full','full','full','full','full','full','half','full']
        }
      ],
      reviews: []
    },
    {
      id: 'aquatech-basement-waterproofing',
      name: 'Aquatech Basement Waterproofing',
      initial: 'A',
      locationsCount: 12,
      category: 'Basement Waterproofing',
      badgeCount: 1,
      locationPills: ['Brantford', 'Etobicoke', 'Hamilton', 'Kawartha Lakes'],
      overflowCount: 8,
      impressions30d: '10K',
      impressionsNum: 10040,
      impressionsPrev: 10738,
      impressionsDelta: -6.5,
      rating: '5.0',
      reviewsCount: 1689,
      unansweredCount: 15,
      dateRange: '2026-11-06 → 2026-12-05',
      prevRange: '2026-10-07 → 2026-11-05',
      kpis: {
        impressions: { val: '10K', delta: '▼6.5%', tone: 'danger', prev: 'from 10.7K' },
        interactions: { val: '1,420', delta: '▲9.4%', tone: 'success', prev: 'from 1,298' },
        calls: { val: '384', delta: '▲12.1%', tone: 'success', prev: 'from 342' },
        directions: { val: '612', delta: '▲5.2%', tone: 'success', prev: 'from 582' },
        website: { val: '424', delta: '▲13.4%', tone: 'success', prev: 'from 374' },
        rating: { val: '5.0 ★', delta: '—', tone: 'neutral', prev: '' },
        newReviews: { val: '28', delta: '▲16.7%', tone: 'success', prev: 'from was 24' },
        replyTime: { val: '2h', delta: '—', tone: 'neutral', prev: 'avg response' },
        health: { val: '91/100', delta: '—', tone: 'neutral', prev: 'from worst 82' }
      },
      branches: [
        { name: 'Etobicoke', city: 'Etobicoke', health: 94, impressions: 3820, imprDelta: '▲4.2%', interactions: 540, actDelta: '▲11.0%', calls: 152, callsDelta: '▲14%', directions: 228, dirDelta: '▲8%', website: 160, webDelta: '▲12%', rating: '5.0', reviews: 612, newReviews: 11, replyTime: '1h', unanswered: 4, linkedSeo: false, checks: ['full','full','full','full','full','full','full','full','full','full','full','full'] },
        { name: 'Hamilton', city: 'Hamilton', health: 91, impressions: 2910, imprDelta: '▼3.1%', interactions: 410, actDelta: '▲6.5%', calls: 118, callsDelta: '▲9%', directions: 174, dirDelta: '▲4%', website: 118, webDelta: '▲8%', rating: '5.0', reviews: 488, newReviews: 8, replyTime: '2h', unanswered: 5, linkedSeo: false, checks: ['full','full','full','full','full','full','full','full','full','full','full','half'] },
        { name: 'Brantford', city: 'Brantford', health: 88, impressions: 1840, imprDelta: '▼8.4%', interactions: 265, actDelta: '▲5.1%', calls: 64, callsDelta: '▲7%', directions: 122, dirDelta: '▲3%', website: 79, webDelta: '▲6%', rating: '5.0', reviews: 342, newReviews: 5, replyTime: '3h', unanswered: 3, linkedSeo: false, checks: ['full','full','full','full','full','half','full','full','full','full','full','half'] },
        { name: 'Kawartha Lakes', city: 'Kawartha Lakes', health: 82, impressions: 1470, imprDelta: '▼11.2%', interactions: 205, actDelta: '▲3.0%', calls: 50, callsDelta: '▲4%', directions: 88, dirDelta: '▲2%', website: 67, webDelta: '▲5%', rating: '4.9', reviews: 247, newReviews: 4, replyTime: '5h', unanswered: 3, linkedSeo: false, checks: ['full','full','full','full','full','empty','full','half','full','full','full','half'] }
      ],
      reviews: [
        { id: 'pr-aq1', author: 'Marcus Vance', initials: 'MV', rating: 5, location: 'Etobicoke', date: '04.12.2026', text: 'Incredible crew — fixed our exterior weeping tile and waterproofed the entire west wall in two days.', replied: false, replyText: '' }
      ]
    },
    {
      id: 'beyond-group',
      name: 'Beyond Group',
      initial: 'B',
      locationsCount: 3,
      category: '',
      badgeCount: 1,
      locationPills: ['Foam Insulation Ltd.', 'Lifting - Concrete Levelling', 'Roofing'],
      overflowCount: 0,
      impressions30d: '3.4K',
      impressionsNum: 3410,
      impressionsPrev: 3785,
      impressionsDelta: -9.9,
      rating: '4.8',
      reviewsCount: 625,
      unansweredCount: 1,
      dateRange: '2026-11-06 → 2026-12-05',
      prevRange: '2026-10-07 → 2026-11-05',
      kpis: {
        impressions: { val: '3.4K', delta: '▼9.9%', tone: 'danger', prev: 'from 3.8K' },
        interactions: { val: '412', delta: '▲4.3%', tone: 'success', prev: 'from 395' },
        calls: { val: '119', delta: '▲7.2%', tone: 'success', prev: 'from 111' },
        directions: { val: '184', delta: '▲2.8%', tone: 'success', prev: 'from 179' },
        website: { val: '109', delta: '▲3.8%', tone: 'success', prev: 'from 105' },
        rating: { val: '4.8 ★', delta: '—', tone: 'neutral', prev: '' },
        newReviews: { val: '9', delta: '▲12.5%', tone: 'success', prev: 'from was 8' },
        replyTime: { val: '6h', delta: '—', tone: 'neutral', prev: 'avg response' },
        health: { val: '84/100', delta: '—', tone: 'neutral', prev: 'from worst 78' }
      },
      branches: [
        { name: 'Foam Insulation Ltd.', city: 'Calgary', health: 88, impressions: 1490, imprDelta: '▼6.1%', interactions: 184, actDelta: '▲5.7%', calls: 54, callsDelta: '▲8%', directions: 82, dirDelta: '▲4%', website: 48, webDelta: '▲5%', rating: '4.9', reviews: 245, newReviews: 4, replyTime: '4h', unanswered: 0, linkedSeo: false, checks: ['full','full','full','full','full','full','full','full','full','full','full','full'] },
        { name: 'Lifting - Concrete Levelling', city: 'Calgary', health: 85, impressions: 1120, imprDelta: '▼10.4%', interactions: 132, actDelta: '▲3.9%', calls: 38, callsDelta: '▲6%', directions: 60, dirDelta: '▲2%', website: 34, webDelta: '▲3%', rating: '4.8', reviews: 210, newReviews: 3, replyTime: '6h', unanswered: 1, linkedSeo: false, checks: ['full','full','full','full','full','half','full','full','full','full','full','half'] },
        { name: 'Roofing', city: 'Calgary', health: 78, impressions: 800, imprDelta: '▼14.2%', interactions: 96, actDelta: '▲2.1%', calls: 27, callsDelta: '▲5%', directions: 42, dirDelta: '▲1%', website: 27, webDelta: '▲2%', rating: '4.7', reviews: 170, newReviews: 2, replyTime: '8h', unanswered: 0, linkedSeo: false, checks: ['full','full','full','full','full','empty','full','half','full','full','full','full'] }
      ],
      reviews: [
        { id: 'pr-bg1', author: 'Trevor Hall', initials: 'TH', rating: 5, location: 'Lifting - Concrete Levelling', date: '01.12.2026', text: 'Levelled our sunken garage apron in under 3 hours. Looks brand new.', replied: false, replyText: '' }
      ]
    }
  ],

  healthChecks: [
    'Profile open & verified',
    'Business description',
    'Phone number',
    'Website link',
    'Opening hours',
    'Secondary categories',
    'Photo library (10+)',
    'A photo in last 90 days',
    'A post in last 30 days',
    'Rating 4.5+',
    'Review count (25+)',
    'Replies to 90%+ of reviews'
  ]
};
