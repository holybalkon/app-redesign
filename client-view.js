/* ==========================================================================
   BridgeLocal Platform Redesign — Client View Module (/client?preview=3)
   1:1 Prod Structure + All Client Tabs (Reviews, Google posts, Map rankings,
   AI Readiness, Local Engagement, Photos, Profile + optional Progress & AI Visibility)
   ========================================================================== */

window.BL_CLIENT_VIEW = (function () {
  const cvState = {
    clientId: 'certified', // 'certified' (?preview=3) | 'trademark' (?preview=4)
    activeTab: 'home',     // 'home' | 'reviews' | 'posts' | 'maps' | 'ai-readiness' | 'routes' | 'photos' | 'profile' | 'progress' | 'ai-visibility'
    readOnlyPreview: true, // true = ?preview=3 Read-only agency preview; false = simulated client login
    standalone: false,     // true = hides agency sidebar/topbar for full-bleed /client preview
    // Reviews tab state
    replyAutoOn: true,
    replySettingsOpen: false,
    replyHistoryOpen: false,
    replyStarsRule: '3-5',
    replyTone: 'Friendly and warm',
    replySignOff: 'Ken, Owner',
    replyBizName: 'Certified Alarms and Surveillance',
    reviewFilter: 'All',
    reviewSearch: '',
    reviewsShowCount: 6,
    // Google posts tab state
    postsAutoOn: true,
    postsMode: 'approve', // 'approve' | 'auto'
    postsWithPhoto: true,
    postsTopics: 'Security and Fire safety best practices',
    postsFreq: 'Once a week',
    nextPostApproved: false,
    nextPostDraft: "Worried about false alarms in your Calgary home or business? Our custom alarm installation service can help prevent unnecessary panic. We design systems that accurately detect real threats while minimizing false triggers. Let's discuss the right setup for you. Call us today!",
    // Map rankings tab state
    scanDate: '2026-12-09',
    activeKwIdx: 0,
    compareOn: true,
    showAllCompareRows: false,
    mapZoom: 1,
    // AI Readiness tab state
    showAllAiChecks: false,
    // Local Engagement tab state
    expandedRouteIdx: -1,
    // Photos tab state
    extraUploadedPhotos: [],
    // Achievements & Momentum state
    achievementPeriod: 'today' // 'today' | 'week'
  };

  const CLIENT_PROFILES = {
    certified: {
      previewId: 3,
      shortName: 'Certified Alarms',
      eyebrow: 'HI, CERTIFIED ALARMS',
      gbpName: 'Certified Alarms & Surveillance',
      category: 'Security system supplier',
      address: '6167 6 Street Southeast, Calgary, Alberta, T2H 1L9',
      city: 'Calgary',
      mapsUrl: 'https://maps.google.com/maps?cid=15880040261267958397',
      website: 'https://www.certifiedalarms.ca/',
      rating: '5.0',
      reviewsTotal: 80,
      profileScore: 76,
      profilePrevScore: 73,
      signOffDefault: 'Ken, Owner',
      bizSignDefault: 'Certified Alarms and Surveillance',
      topicsDefault: 'Security and Fire safety best practices'
    },
    trademark: {
      previewId: 4,
      shortName: 'Trademark',
      eyebrow: 'HI, TRADEMARK',
      gbpName: 'Trademark Renovations | Renovation Company Calgary',
      category: 'General contractor',
      address: '4315 1 Street Southeast, Calgary, Alberta, T2G 2L2',
      city: 'Calgary',
      mapsUrl: 'https://maps.google.com/?q=Trademark+Renovations+Calgary',
      website: 'https://www.trademarkrenovations.com/',
      rating: '4.9',
      reviewsTotal: 64,
      profileScore: 82,
      profilePrevScore: 79,
      signOffDefault: 'Mike, Trademark Renovations',
      bizSignDefault: 'Trademark Renovations Calgary',
      topicsDefault: 'Whole-home renovations, Kitchen remodeling, Basement developments'
    }
  };

  const REVIEWS_DATA = [
    {
      author: 'Stan Ball',
      initials: 'SB',
      stars: 5,
      date: '7 days ago',
      text: 'I have been working with Certified Alarms & Surveillance for many years. Ken Moen and his crew are great to work with. They are prompt in providing answers and setting up their services and once setup they just work. If there does happen to be an issue that comes up, which is not very often, they are quick to respond and ensure that the issue is resolved so your fire panel monitoring is functioning as you need. I would highly recommend working with Ken and his team for the services that you may need.\n\nStan Ball',
      replyDate: '5 days ago',
      reply: "Thank you, Stan. I'm grateful for your longtime trust in Certified Alarms & Surveillance. It's important to us that our services work seamlessly for you, and I appreciate you highlighting our team's responsiveness when issues arise. Your recommendation means a lot, and I'm glad our service has consistently met your needs. We're here if you need anything.\n\nKen, Owner, Certified Alarms and Surveillance"
    },
    {
      author: 'Arash',
      initials: 'A',
      stars: 5,
      date: '7 days ago',
      text: 'We got our security cameras installed at our commercial property and we are very happy with the work and the follow up.',
      replyDate: '5 days ago',
      reply: 'Hello Arash,\n\nThank you for trusting us with your commercial property security camera installation! Glad you are happy with the setup and follow-up support.\n\nKen, Owner, Certified Alarms and Surveillance'
    },
    {
      author: 'Jason Au',
      initials: 'JA',
      stars: 5,
      date: '3 weeks ago',
      text: 'Switched our commercial security cameras and 24/7 alarm monitoring over to Certified Alarms. Fast response on quote, zero upsell pressure, and crystal-clear night vision on the new exterior domes.',
      replyDate: '3 weeks ago',
      reply: 'Appreciate the kind review, Jason! Happy to hear the exterior HD cameras are performing great at night. Thanks for trusting us with your commercial monitoring. — Ken, Owner, Certified Alarms and Surveillance'
    },
    {
      author: 'Jarett Black',
      initials: 'JB',
      stars: 5,
      date: '2 months ago',
      text: 'We have used Certified Alarms for multiple commercial bay fit-outs across Calgary. Reliable fire panel inspections, fair monitoring rates, and local support that actually picks up the phone.',
      replyDate: '2 months ago',
      reply: 'Thanks Jarett! Always appreciate partnering with you on your Calgary bay projects. Looking forward to the next one! — Ken, Owner, Certified Alarms and Surveillance'
    },
    {
      author: 'Paul and Caroline Blankestijn',
      initials: 'PB',
      stars: 5,
      date: '4 months ago',
      text: '',
      replyDate: '4 months ago',
      reply: 'Thank you Paul and Caroline for the 5-star rating! We truly appreciate your support. — Ken, Owner, Certified Alarms and Surveillance'
    },
    {
      author: 'Chris Wiehler',
      initials: 'CW',
      stars: 5,
      date: '8 months ago',
      text: 'Top notch service from initial site walkthrough to final camera calibration. They cleaned up an old messy server rack and labeled every single drop.',
      replyDate: '8 months ago',
      reply: 'Thanks Chris! Organizing clean cable drops makes troubleshooting years down the road effortless. Glad you love the finished setup! — Ken, Owner, Certified Alarms and Surveillance'
    },
    {
      author: 'Dave Jenkins',
      initials: 'DJ',
      stars: 5,
      date: '1 yr ago',
      text: 'Had an urgent false-trigger issue on an older alarm panel at our shop. Certified Alarms came out the same afternoon, replaced the faulty sensor, and tested every zone with the monitoring station.',
      replyDate: '1 yr ago',
      reply: 'Glad we could get that sensor sorted out the same day, Dave! Nobody wants midnight false alarms. Appreciate your business! — Ken, Owner, Certified Alarms and Surveillance'
    },
    {
      author: 'Sandra Kowalski',
      initials: 'SK',
      stars: 5,
      date: '2 yr ago',
      text: 'Honest local Calgary security company. Great communication during our annual fire alarm verification.',
      replyDate: '2 yr ago',
      reply: 'Thank you, Sandra! See you at next year’s annual verification. — Ken, Owner, Certified Alarms and Surveillance'
    },
    {
      author: 'Mark Henderson',
      initials: 'MH',
      stars: 5,
      date: '4 yr ago',
      text: 'Great pricing on 8-camera PoE surveillance system for our auto shop. Still running without a single hiccup.',
      replyDate: '4 yr ago',
      reply: 'Appreciate the review, Mark! Glad the PoE system is serving the shop well. — Ken, Owner, Certified Alarms and Surveillance'
    }
  ];

  const MAP_KEYWORDS = [
    {
      kw: 'surveillance camera installation calgary',
      hasCompare: true,
      avgNow: '5.3', avgPrev: '7.8',
      top3Now: 46, top3Prev: 14,
      foundNow: 97, foundPrev: 95,
      donut: { top3: 46, mid: 41, low: 11, out: 3 },
      competitors: [
        { name: 'Bordo Security - Calgary', rating: '4.8', reviews: 86, share: 62 },
        { name: 'Secure Video Surveillance Inc.', rating: '5.0', reviews: 62, share: 38 },
        { name: 'Guardian Security Solutions', rating: '4.9', reviews: 302, share: 19 },
        { name: 'The Surveillance Shop (A BearCom Company)', rating: '4.0', reviews: 23, share: 16 },
        { name: 'Fortified Technologies', rating: '5.0', reviews: 14, share: 16 }
      ]
    },
    {
      kw: 'alarm companies calgary',
      hasCompare: true,
      avgNow: '4.8', avgPrev: '7.2',
      top3Now: 51, top3Prev: 19,
      foundNow: 100, foundPrev: 95,
      donut: { top3: 51, mid: 38, low: 11, out: 0 },
      competitors: [
        { name: ' Vivint Smart Home Calgary', rating: '4.6', reviews: 418, share: 57 },
        { name: 'Bordo Security - Calgary', rating: '4.8', reviews: 86, share: 43 },
        { name: 'Supreme Security', rating: '4.8', reviews: 149, share: 32 },
        { name: 'Guardian Security Solutions', rating: '4.9', reviews: 302, share: 24 },
        { name: 'Frontline Security', rating: '4.7', reviews: 91, share: 19 }
      ]
    },
    {
      kw: 'security alarm systems calgary',
      hasCompare: true,
      avgNow: '5.1', avgPrev: '8.1',
      top3Now: 49, top3Prev: 16,
      foundNow: 97, foundPrev: 92,
      donut: { top3: 49, mid: 38, low: 10, out: 3 },
      competitors: [
        { name: 'Bordo Security - Calgary', rating: '4.8', reviews: 86, share: 59 },
        { name: 'Supreme Security', rating: '4.8', reviews: 149, share: 35 },
        { name: 'Guardian Security Solutions', rating: '4.9', reviews: 302, share: 27 },
        { name: 'Securepol Inc.', rating: '4.7', reviews: 54, share: 19 },
        { name: 'Frontline Security', rating: '4.7', reviews: 91, share: 16 }
      ]
    },
    {
      kw: 'alarm monitoring services calgary',
      hasCompare: true,
      avgNow: '5.4', avgPrev: '7.9',
      top3Now: 43, top3Prev: 14,
      foundNow: 97, foundPrev: 97,
      donut: { top3: 43, mid: 43, low: 11, out: 3 },
      competitors: [
        { name: 'Supreme Security', rating: '4.8', reviews: 149, share: 54 },
        { name: 'Securepol Inc. Alarm Monitoring from 14.99CAD', rating: '4.7', reviews: 54, share: 41 },
        { name: 'Bordo Security - Calgary', rating: '4.8', reviews: 86, share: 30 },
        { name: 'Reed Security Calgary', rating: '4.9', reviews: 112, share: 22 },
        { name: 'Canadian Security Professionals', rating: '4.7', reviews: 67, share: 16 }
      ]
    },
    {
      kw: 'cctv installation calgary',
      hasCompare: true,
      avgNow: '5.6', avgPrev: '8.2',
      top3Now: 41, top3Prev: 11,
      foundNow: 95, foundPrev: 89,
      donut: { top3: 41, mid: 41, low: 13, out: 5 },
      competitors: [
        { name: 'Bordo Security - Calgary', rating: '4.8', reviews: 86, share: 65 },
        { name: 'Secure Video Surveillance Inc.', rating: '5.0', reviews: 62, share: 46 },
        { name: 'Fortified Technologies', rating: '5.0', reviews: 14, share: 24 },
        { name: 'Guardian Security Solutions', rating: '4.9', reviews: 302, share: 19 },
        { name: 'Calgary CCTV Techs', rating: '4.8', reviews: 39, share: 14 }
      ]
    },
    {
      kw: 'fire monitoring Calgary',
      hasCompare: false,
      avgNow: '5.8', avgPrev: null,
      top3Now: 57, top3Prev: null,
      foundNow: 95, foundPrev: null,
      donut: { top3: 57, mid: 27, low: 8, out: 8 },
      competitors: [
        { name: 'Four Alarm Fire Services', rating: '4.7', reviews: 115, share: 38 },
        { name: 'Activate Fire Safety', rating: '4.8', reviews: 21, share: 19 },
        { name: 'Defense Fire Protection Inc.', rating: '4.9', reviews: 106, share: 16 },
        { name: 'Classic Fire + Life Safety - Calgary', rating: '4.8', reviews: 37, share: 14 },
        { name: 'Securepol Inc. Alarm Monitoring from 14.99CAD', rating: '4.7', reviews: 54, share: 14 }
      ]
    },
    {
      kw: 'fire alarm monitoring Calgary',
      hasCompare: false,
      avgNow: '5.5', avgPrev: null,
      top3Now: 54, top3Prev: null,
      foundNow: 95, foundPrev: null,
      donut: { top3: 54, mid: 30, low: 11, out: 5 },
      competitors: [
        { name: 'Four Alarm Fire Services', rating: '4.7', reviews: 115, share: 41 },
        { name: 'Defense Fire Protection Inc.', rating: '4.9', reviews: 106, share: 22 },
        { name: 'Activate Fire Safety', rating: '4.8', reviews: 21, share: 19 },
        { name: 'Troy Life & Fire Safety Ltd.', rating: '4.5', reviews: 28, share: 16 },
        { name: 'Classic Fire + Life Safety - Calgary', rating: '4.8', reviews: 37, share: 14 }
      ]
    }
  ];

  const AI_READINESS_CHECKS = [
    { title: 'Local proof', desc: 'The city is not mentioned in any passages.', status: 'Needs work', tone: 'bad' },
    { title: 'Heading outline', desc: 'The page has a broken heading hierarchy with skipped levels, such as h1→h3 and h2→h4.', status: 'Could be better', tone: 'warn' },
    { title: 'Section self-containment', desc: 'Only 29% of passages name the business, and none name the city.', status: 'Could be better', tone: 'warn' },
    { title: 'Q&A surface', desc: 'There is only one question-shaped heading, and FAQPage schema is absent.', status: 'Could be better', tone: 'warn' },
    { title: 'Business schema', desc: 'The LocalBusiness schema is missing key identity fields like address and phone.', status: 'Could be better', tone: 'warn' },
    { title: 'On-page identity', desc: 'The brand is in the title, but not in the H1; the city is not in the title or H1.', status: 'Could be better', tone: 'warn' },
    { title: 'AI crawler rules (robots.txt)', desc: 'no answer-engine crawler is blocked in robots.txt', status: 'Good', tone: 'good' },
    { title: 'Live bot access', desc: 'every bot user-agent we tried got the same response a browser does', status: 'Good', tone: 'good' },
    { title: 'JavaScript dependency', desc: '98% of the rendered text is present in the raw HTML', status: 'Good', tone: 'good' },
    { title: 'Fetch health', desc: 'HTTP 200, 480 ms, 0 redirect(s), HTTPS yes', status: 'Good', tone: 'good' },
    { title: 'Discoverability', desc: 'sitemap found; canonical set; html lang en-US; llms.txt absent (no engine uses it as a ranking input)', status: 'Good', tone: 'good' },
    { title: 'Answer-first writing', desc: 'the median passage opens with a 22-word sentence', status: 'Good', tone: 'good' },
    { title: 'Passage density', desc: '7 substantive passages averaging 64 words each — clean retrieval chunk size', status: 'Good', tone: 'good' },
    { title: 'sameAs profiles', desc: 'social and directory profile links reinforce entity disambiguation', status: 'Good', tone: 'good' },
    { title: 'Supporting schema', desc: 'WebSite and Organization JSON-LD parse cleanly without syntax errors', status: 'Good', tone: 'good' },
    { title: 'Fact density', desc: 'concrete service capabilities, ULC monitoring specs, and commercial coverage stated clearly', status: 'Good', tone: 'good' },
    { title: 'Freshness', desc: 'copyright and Last-Modified headers reflect active 2026 maintenance', status: 'Good', tone: 'good' },
    { title: 'Fluff ratio', desc: 'low boilerplate ratio — passages focus directly on security, cameras, and fire monitoring', status: 'Good', tone: 'good' }
  ];

  const LOCAL_ROUTES = [
    { loc: 'Tuscany', dep: '10:14', dur: '40 min', kw: 'security system supplier Calgary', intent: 'Browsing', mode: 'Drive', status: 'Scheduled', dir: '→ Normal', dist: '26.5 km' },
    { loc: 'Mission', dep: '10:20', dur: '10 min', kw: 'security system supplier Calgary', intent: 'Browsing', mode: 'Drive', status: 'Scheduled', dir: '→ Normal', dist: '5.1 km' },
    { loc: 'Martindale', dep: '11:01', dur: '27 min', kw: 'best security system supplier in Calgary', intent: 'Browsing', mode: 'Drive', status: 'Scheduled', dir: '→ Normal', dist: '21 km' },
    { loc: 'Evergreen', dep: '11:07', dur: '20 min', kw: 'security system supplier Calgary', intent: 'Browsing', mode: 'Drive', status: 'Scheduled', dir: '→ Normal', dist: '12.6 km' },
    { loc: 'Evanston', dep: '12:17', dur: '45 min', kw: 'security system supplier near me', intent: 'Browsing', mode: 'Drive', status: 'Scheduled', dir: '→ Normal', dist: '27.2 km' },
    { loc: 'Rocky Ridge', dep: '12:27', dur: '45 min', kw: 'security system supplier Calgary', intent: 'Inquiry', mode: 'Drive', status: 'Scheduled', dir: '→ Normal', dist: '28.7 km' },
    { loc: 'Edgemont', dep: '13:05', dur: '35 min', kw: 'security system supplier Calgary', intent: 'Inquiry', mode: 'Drive', status: 'Scheduled', dir: '→ Normal', dist: '21.8 km' },
    { loc: 'Discovery Ridge', dep: '13:40', dur: '22 min', kw: 'security system supplier Calgary', intent: 'Urgent', mode: 'Drive', status: 'Scheduled', dir: '→ Normal', dist: '13.5 km' },
    { loc: 'Altadore', dep: '16:35', dur: '7 min', kw: 'security system supplier near me', intent: 'Urgent', mode: 'Drive', status: 'Scheduled', dir: '→ Normal', dist: '4.5 km' },
    { loc: 'Silverado', dep: '19:51', dur: '23 min', kw: 'best security system supplier in Calgary', intent: 'Inquiry', mode: 'Drive', status: 'Scheduled', dir: '→ Normal', dist: '16.7 km' }
  ];

  const SENT_PHOTOS = [
    { file: 'Van 2015-3.jpg', img: 'assets/cover-movers.jpg', time: '10 Dec 2026' },
    { file: 'Van 2015-1.jpg', img: 'assets/cover-movers.jpg', time: '10 Dec 2026' },
    { file: '2015 van.jpg', img: 'assets/cover-roofing.jpg', time: '10 Dec 2026' },
    { file: 'F150 Pick.jpg', img: 'assets/cover-windows.jpg', time: '10 Dec 2026' },
    { file: 'Fire panel 1.jpg', img: 'assets/cover-appliance.jpg', time: '10 Dec 2026' },
    { file: 'Fire panel 2.jpg', img: 'assets/cover-aquatech.jpg', time: '10 Dec 2026' },
    { file: 'Under Surveillance.jpg', img: 'assets/cover-waterproofing.jpg', time: '10 Dec 2026' },
    { file: 'Surveillance sticker.png', img: 'assets/cover-movers.jpg', time: '10 Dec 2026' },
    { file: 'CAI Logo PPPP.png', img: 'assets/cover-aquatech.jpg', time: '10 Dec 2026' },
    { file: 'CAI Logo.jpg', img: 'assets/cover-roofing.jpg', time: '10 Dec 2026' }
  ];

  const GBP_LIVE_PHOTOS = [
    { title: 'Exterior Signage & Fleet', img: 'assets/cover-windows.jpg', age: '1 yr ago' },
    { title: 'Commercial Alarm Panel Setup', img: 'assets/cover-appliance.jpg', age: '1 yr ago' },
    { title: 'HD Dome Camera Installation', img: 'assets/cover-aquatech.jpg', age: '2 yr ago' }
  ];

  const PROFILE_CHECKS = [
    { title: 'A post in last 30 days', desc: 'Publish 2+ Google posts a month', status: 'To do', tone: 'bad' },
    { title: 'A photo in last 90 days', desc: 'Upload a fresh photo — nothing new in 90 days', status: 'To do', tone: 'bad' },
    { title: 'Photo library (10+)', desc: 'Get the photo library to 10+ images', status: 'Partly', tone: 'warn' },
    { title: 'Rating 4.5+', desc: '5.0★ average across 80 Google reviews', status: 'Done', tone: 'good' },
    { title: 'Replies to 90%+ of reviews', desc: '100% of recent reviews have an owner reply', status: 'Done', tone: 'good' },
    { title: 'Business description', desc: 'Complete description with Calgary services and keywords', status: 'Done', tone: 'good' },
    { title: 'Opening hours', desc: 'Regular weekday & emergency monitoring hours set', status: 'Done', tone: 'good' },
    { title: 'Profile open & verified', desc: 'Verified Google Business Profile in good standing', status: 'Done', tone: 'good' },
    { title: 'Phone number', desc: 'Local Calgary phone number connected', status: 'Done', tone: 'good' },
    { title: 'Website link', desc: 'Links directly to https://www.certifiedalarms.ca/', status: 'Done', tone: 'good' },
    { title: 'Secondary categories', desc: 'Fire alarm supplier, Security service & Burglar alarm store added', status: 'Done', tone: 'good' },
    { title: 'Review count (25+)', desc: '80 total customer reviews on Google Maps', status: 'Done', tone: 'good' }
  ];

  function scoreRingSvg(score, tone) {
    const r = 38;
    const c = 2 * Math.PI * r;
    const offset = c - (score / 100) * c;
    const cls = tone === 'good' ? 'is-success' : tone === 'bad' ? 'is-danger' : '';
    return `
      <div class="ai-score-ring ${cls}" aria-label="Score ${score} out of 100">
        <svg width="92" height="92" viewBox="0 0 92 92">
          <circle class="ai-ring-track" cx="46" cy="46" r="${r}"></circle>
          <circle class="ai-ring-fill" cx="46" cy="46" r="${r}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"></circle>
        </svg>
        <div class="ai-ring-center">
          <span class="ai-ring-num">${score}</span>
          <span class="ai-ring-max">/100</span>
        </div>
      </div>
    `;
  }

  function checkIconHtml(tone) {
    if (tone === 'good') return `<span class="ai-seo-icon is-success">&#10003;</span>`;
    if (tone === 'warn') return `<span class="ai-seo-icon is-warning">!</span>`;
    return `<span class="ai-seo-icon is-danger">&times;</span>`;
  }

  function buildMapPins(mode, kwIdx) {
    // 31 schematic pins around Calgary (x%, y%)
    const coords = [
      [34, 18], [50, 16], [66, 18],
      [24, 30], [38, 29], [52, 28], [66, 30], [78, 31],
      [20, 43], [34, 42], [47, 41], [61, 42], [75, 43], [85, 45],
      [22, 55], [35, 54], [50, 53], [63, 54], [76, 55],
      [25, 68], [39, 67], [52, 66], [65, 67], [78, 68],
      [33, 80], [48, 81], [63, 80], [74, 81]
    ];
    const nowValsBase = [
      '12', '4', '7',
      '15', '3', '2', '4', '9',
      '20+', '3', '1', '2', '3', '8',
      '11', '2', 'center', '1', '3',
      '9', '3', '2', '3', '6',
      '8', '5', '4', '10'
    ];
    const prevValsBase = [
      '20+', '11', '14',
      '20+', '8', '6', '9', '16',
      '20+', '7', '3', '5', '8', '15',
      '18', '5', 'center', '2', '7',
      '14', '6', '3', '7', '12',
      '13', '9', '8', '17'
    ];
    const vals = mode === 'prev' ? prevValsBase : nowValsBase;
    return coords.map(([x, y], idx) => {
      let v = vals[idx];
      if (v === 'center') {
        return `<div class="cv-map-pin is-center" style="left:${x}%;top:${y}%;" title="Certified Alarms & Surveillance (HQ)">${window.blIcon('building', 14)}</div>`;
      }
      if (v !== '20+' && kwIdx > 0) {
        const shifted = Math.max(1, Math.min(19, Number(v) + ((idx + kwIdx) % 3) - 1));
        v = String(shifted);
      }
      const num = v === '20+' ? 25 : Number(v);
      const bg = num <= 3 ? '#22C55E' : num <= 10 ? '#F59E0B' : num <= 20 ? '#EF4444' : '#94A3B8';
      return `<div class="cv-map-pin" style="left:${x}%;top:${y}%;background:${bg};z-index:${num <= 3 ? 9 : 7};" title="Rank #${v}">${v}</div>`;
    }).join('');
  }

  function renderMapCanvas(title, subtitle, mode, kwIdx, showZoom) {
    return `
      <div class="cv-map-stage">
        <svg viewBox="0 0 800 370" width="100%" height="370" preserveAspectRatio="xMidYMid slice" style="position:absolute;inset:0;pointer-events:none;" aria-hidden="true">
          <path d="M140,0 L185,370 M320,0 L330,370 M490,0 L480,370 M650,0 L675,370" stroke="rgba(255,255,255,0.75)" stroke-width="3.5" fill="none" />
          <path d="M0,90 L800,80 M0,185 L800,195 M0,285 L800,275" stroke="rgba(255,255,255,0.75)" stroke-width="3.5" fill="none" />
          <path d="M210,0 Q340,145 415,210 T590,370" stroke="rgba(46,136,244,0.26)" stroke-width="9" fill="none" />
          <circle cx="400" cy="196" r="150" fill="none" stroke="rgba(185,131,255,0.32)" stroke-width="1.5" stroke-dasharray="5 5" />
          <circle cx="400" cy="196" r="92" fill="none" stroke="rgba(46,136,244,0.28)" stroke-width="1.5" stroke-dasharray="5 5" />
          <text x="362" y="160" font-size="15" font-weight="700" fill="rgba(17,22,40,0.22)">CALGARY</text>
        </svg>
        <div class="cv-map-head-overlay">
          <strong>${title}</strong>
          <span class="bl-body-sm" style="font-size:11.5px;font-weight:600;">${subtitle}</span>
        </div>
        <div style="position:absolute;inset:0;transform:scale(${cvState.mapZoom});transform-origin:center center;transition:transform 180ms ease;">
          ${buildMapPins(mode, kwIdx)}
        </div>
        ${showZoom ? `
          <div style="position:absolute;bottom:12px;right:12px;z-index:14;display:flex;flex-direction:column;gap:4px;">
            <button type="button" class="icon-btn" data-cv-zoom="in" style="width:30px;height:30px;background:var(--bg-surface);font-weight:700;" title="Zoom in">+</button>
            <button type="button" class="icon-btn" data-cv-zoom="out" style="width:30px;height:30px;background:var(--bg-surface);font-weight:700;" title="Zoom out">&minus;</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     TAB RENDERERS
     ------------------------------------------------------------------------ */
  function renderTabReviews(client) {
    const filtered = REVIEWS_DATA.filter(r => {
      if (cvState.reviewFilter === '5 stars' && r.stars !== 5) return false;
      if (cvState.reviewFilter === '3 stars or less' && r.stars > 3) return false;
      if (cvState.reviewFilter === 'Awaiting reply' && r.reply) return false;
      if (cvState.reviewSearch.trim()) {
        const q = cvState.reviewSearch.trim().toLowerCase();
        return r.author.toLowerCase().includes(q) || (r.text || '').toLowerCase().includes(q);
      }
      return true;
    });
    const visibleReviews = filtered.slice(0, cvState.reviewsShowCount);
    const signPreview = [cvState.replySignOff, cvState.replyBizName].filter(Boolean).join(', ');

    return `
      <div class="stack-md">
        <!-- Card 1: Automatic replies to reviews -->
        <div class="bl-card stack-md" style="padding: 22px 24px;">
          <div class="row-between" style="align-items: center;">
            <div class="row-wrap" style="gap: 10px;">
              <h3 class="bl-h4" style="font-size: 16px;">Automatic replies to reviews</h3>
              <span class="bl-badge ${cvState.replyAutoOn ? 'bl-badge-success' : 'bl-badge-neutral'}">${cvState.replyAutoOn ? 'On' : 'Off'}</span>
            </div>
            <button type="button" class="bl-toggle ${cvState.replyAutoOn ? 'is-on' : ''}" id="cv-toggle-autoreply" aria-label="Toggle automatic replies"></button>
          </div>

          <p class="bl-body-sm" style="margin: 0; line-height: 1.55;">
            New 3, 4 and 5 stars reviews get a polite, personal-sounding reply on Google, usually within 15&ndash;30 minutes. Reviews with 1 or 2 stars always get a personal reply from your account team, never an automatic one.
          </p>

          ${cvState.readOnlyPreview ? `
            <div class="cv-readonly-note">
              <span>Preview is read-only &mdash; change these from the Client Portal page &rarr; Auto-replies.</span>
              <button type="button" class="cv-link-btn" data-cv-goto-admin="Auto-replies">Open Auto-replies settings &rarr;</button>
            </div>
          ` : ''}

          <div class="row-between" style="padding-top: 4px;">
            <button type="button" class="cv-link-btn" id="cv-btn-reply-settings">
              ${cvState.replySettingsOpen ? 'Hide settings' : 'Reply settings'}
            </button>
            <span class="bl-body-sm" style="font-size: 12px;">Last changed by You &middot; 15 Dec 2026</span>
          </div>

          ${cvState.replySettingsOpen ? `
            <div class="stack-md" style="padding-top: 14px; border-top: 1px solid var(--border-subtle);">
              <div class="bl-field">
                <label class="bl-label">Which reviews get an automatic reply</label>
                <div class="cv-radio-grid">
                  <button type="button" class="cv-radio-card ${cvState.replyStarsRule === '3-5' ? 'is-selected' : ''}" data-cv-stars-rule="3-5">
                    <span class="cv-radio-dot"></span>
                    <div>
                      <strong style="font-size: 13.5px; color: var(--text-primary);">3, 4 and 5 stars</strong>
                      <div class="bl-body-sm" style="font-size: 12px; margin-top: 2px;">Recommended &mdash; 1 and 2 stars always go to your account team</div>
                    </div>
                  </button>
                  <button type="button" class="cv-radio-card ${cvState.replyStarsRule === '4-5' ? 'is-selected' : ''}" data-cv-stars-rule="4-5">
                    <span class="cv-radio-dot"></span>
                    <div>
                      <strong style="font-size: 13.5px; color: var(--text-primary);">4 and 5 stars only</strong>
                      <div class="bl-body-sm" style="font-size: 12px; margin-top: 2px;">3-star reviews also wait for a manual reply</div>
                    </div>
                  </button>
                </div>
              </div>

              <div class="grid-3">
                <div class="bl-field">
                  <label class="bl-label">Tone</label>
                  <select class="bl-select" id="cv-reply-tone" style="width: 100%;" ${cvState.readOnlyPreview ? 'disabled' : ''}>
                    ${['Professional', 'Friendly and warm', 'Formal', 'Caring', 'Upbeat', 'Short and to the point'].map(t => `
                      <option ${cvState.replyTone === t ? 'selected' : ''}>${t}</option>
                    `).join('')}
                  </select>
                </div>
                <div class="bl-field">
                  <label class="bl-label">Sign-off name (optional)</label>
                  <input class="bl-input" id="cv-reply-signoff" value="${cvState.replySignOff}" ${cvState.readOnlyPreview ? 'readonly' : ''} />
                </div>
                <div class="bl-field">
                  <label class="bl-label">Business name (optional)</label>
                  <input class="bl-input" id="cv-reply-bizname" value="${cvState.replyBizName}" ${cvState.readOnlyPreview ? 'readonly' : ''} />
                </div>
              </div>

              <div style="padding: 10px 14px; border-radius: var(--radius-block); background: var(--bl-purple-50); font-size: 12.5px; color: var(--text-body);">
                Each reply ends with: <strong>${signPreview || client.gbpName}</strong>
              </div>

              <div class="row-between">
                <button type="button" class="cv-link-btn" id="cv-btn-reply-history">
                  ${cvState.replyHistoryOpen ? 'Hide change history' : 'Change history (2)'}
                </button>
                ${!cvState.readOnlyPreview ? `<button type="button" class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Saved reply preferences">Save settings</button>` : ''}
              </div>

              ${cvState.replyHistoryOpen ? `
                <div class="stack-md" style="padding: 12px 14px; border-radius: var(--radius-block); background: var(--bg-surface-subtle); gap: 10px; font-size: 12.5px;">
                  <div>
                    <strong>You &middot; 9 Dec 2026</strong>
                    <div class="bl-body-sm" style="font-size: 12px;">Sign-off name: &ldquo;Ken, Owner.&rdquo; &rarr; &ldquo;Ken, Owner&rdquo;</div>
                  </div>
                  <div style="padding-top: 8px; border-top: 1px solid var(--border-subtle);">
                    <strong>You &middot; 9 Dec 2026</strong>
                    <div class="bl-body-sm" style="font-size: 12px;">Automatic replies: off &rarr; on &middot; Sign-off name: empty &rarr; &ldquo;Ken, Owner.&rdquo; &middot; Business name: empty &rarr; &ldquo;Certified Alarms and Surveillance&rdquo; &middot; Tone: Professional &rarr; Friendly and warm</div>
                  </div>
                </div>
              ` : ''}
            </div>
          ` : ''}
        </div>

        <!-- Card 2: Rating Summary & Distribution -->
        <div class="bl-card" style="padding: 22px 24px;">
          <div class="cv-rating-grid">
            <div style="display: flex; flex-direction: column; gap: 6px;">
              <div style="font-size: 46px; font-weight: 800; line-height: 1; letter-spacing: -0.03em; font-variant-numeric: tabular-nums;">${client.rating}</div>
              <div style="color: #F5C518; font-size: 18px; letter-spacing: 2px;">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <div class="bl-body-sm" style="margin-top: 2px;"><strong>${client.reviewsTotal}</strong> reviews on Google</div>
              <div><span class="bl-badge bl-badge-success">100% answered</span></div>
            </div>

            <div class="stack-md" style="gap: 8px;">
              ${[
                { star: '5★', count: 50, pct: 100 },
                { star: '4★', count: 0, pct: 0 },
                { star: '3★', count: 0, pct: 0 },
                { star: '2★', count: 0, pct: 0 },
                { star: '1★', count: 0, pct: 0 }
              ].map(row => `
                <div class="cv-dist-row">
                  <span style="font-weight: 600; color: var(--text-secondary);">${row.star}</span>
                  <div class="cv-dist-track"><div class="cv-dist-fill" style="width: ${row.pct}%;"></div></div>
                  <span style="text-align: right; font-weight: 600; color: var(--text-primary);">${row.count}</span>
                </div>
              `).join('')}
              <div class="bl-body-sm" style="font-size: 11.5px; margin-top: 4px;">Bars show your 50 most recent reviews.</div>
            </div>
          </div>
        </div>

        <!-- Filter Pills & Search Bar -->
        <div class="row-between" style="gap: 10px;">
          <div class="row-wrap" style="gap: 6px;">
            ${[
              ['All', '50'],
              ['5 stars', '50'],
              ['3 stars or less', '0'],
              ['Awaiting reply', '0']
            ].map(([lbl, cnt]) => `
              <button type="button" class="bl-chip ${cvState.reviewFilter === lbl ? 'is-active' : ''}" data-cv-revfilter="${lbl}">
                ${lbl} <span style="opacity: 0.7; font-size: 11px; margin-left: 3px;">${cnt}</span>
              </button>
            `).join('')}
          </div>
          <div class="bl-search-pill" style="width: 240px;">
            <input type="search" id="cv-review-search" value="${cvState.reviewSearch}" placeholder="Search reviews..." style="height: 34px; font-size: 12.5px; padding: 0 14px; width: 100%; border-radius: 999px;" />
          </div>
        </div>

        <!-- Review List -->
        ${filtered.length === 0 ? `
          <div class="bl-card" style="padding: 36px 24px; text-align: center;">
            <div style="font-size: 15px; font-weight: 700; color: var(--text-primary);">No reviews here.</div>
            <div class="bl-body-sm" style="margin-top: 4px;">There are no reviews matching &ldquo;${cvState.reviewFilter}&rdquo;.</div>
          </div>
        ` : `
          <div class="stack-md" style="gap: 12px;">
            ${visibleReviews.map(r => `
              <article class="cv-review-item">
                <div class="row-between">
                  <div class="row-wrap" style="gap: 10px;">
                    <span class="cv-reviewer-avatar">${r.initials}</span>
                    <div>
                      <strong style="font-size: 14px; color: var(--text-primary);">${r.author}</strong>
                      <div class="row-wrap" style="gap: 8px; margin-top: 2px;">
                        <span style="color: #F5C518; font-size: 13px; letter-spacing: 1px;">${'&#9733;'.repeat(r.stars)}</span>
                        <span class="bl-body-sm" style="font-size: 12px;">${r.date}</span>
                      </div>
                    </div>
                  </div>
                  <span class="bl-badge bl-badge-neutral" style="font-size: 11px;">Google review</span>
                </div>

                ${r.text
                  ? `<p style="margin: 2px 0 0; font-size: 13.5px; line-height: 1.58; color: var(--text-body); white-space: pre-line;">${r.text}</p>`
                  : `<div class="bl-body-sm" style="font-style: italic; font-size: 12.5px;">Rating only (no written comment)</div>`
                }

                ${r.reply ? `
                  <div class="owner-reply-box" style="margin-top: 4px;">
                    <div style="font-size: 11.5px; font-weight: 700; color: var(--bl-blue-500); margin-bottom: 4px;">
                      Your reply &middot; ${r.replyDate}
                    </div>
                    <div style="font-size: 13px; line-height: 1.55; white-space: pre-line;">${r.reply}</div>
                  </div>
                ` : ''}
              </article>
            `).join('')}

            ${filtered.length > cvState.reviewsShowCount ? `
              <div style="text-align: center; padding-top: 4px;">
                <button type="button" class="bl-btn bl-btn-outline bl-btn-sm" id="cv-btn-more-reviews">
                  Show all ${filtered.length} sample reviews (50 total on Google)
                </button>
              </div>
            ` : ''}
          </div>
        `}
      </div>
    `;
  }

  function renderTabPosts(client) {
    const charLen = cvState.nextPostDraft.length;
    const totalPhotos = SENT_PHOTOS.length + cvState.extraUploadedPhotos.length;

    return `
      <div class="stack-md">
        <!-- Card 1: Automatic Google posts -->
        <div class="bl-card stack-md" style="padding: 22px 24px;">
          <div class="row-between">
            <div class="row-wrap" style="gap: 10px;">
              <h3 class="bl-h4" style="font-size: 16px;">Automatic Google posts</h3>
              <span class="bl-badge ${cvState.postsAutoOn ? 'bl-badge-success' : 'bl-badge-neutral'}">
                ${cvState.postsAutoOn ? (cvState.postsMode === 'approve' ? 'On · you approve each post' : 'On · fully automatic') : 'Off'}
              </span>
            </div>
            <button type="button" class="bl-toggle ${cvState.postsAutoOn ? 'is-on' : ''}" id="cv-toggle-autoposts" aria-label="Toggle automatic Google posts"></button>
          </div>

          <p class="bl-body-sm" style="margin: 0; line-height: 1.55;">
            Regular posts keep your Google profile active and help you show up in local searches. We write each post about one of your services and add one of your photos.
          </p>

          <div class="bl-field">
            <label class="bl-label">How posts go out</label>
            <div class="cv-radio-grid">
              <button type="button" class="cv-radio-card ${cvState.postsMode === 'approve' ? 'is-selected' : ''}" data-cv-postmode="approve">
                <span class="cv-radio-dot"></span>
                <div>
                  <strong style="font-size: 13.5px; color: var(--text-primary);">I approve each post</strong>
                  <div class="bl-body-sm" style="font-size: 12px; margin-top: 3px;">We write the next post; it waits here until you press Publish.</div>
                </div>
              </button>
              <button type="button" class="cv-radio-card ${cvState.postsMode === 'auto' ? 'is-selected' : ''}" data-cv-postmode="auto">
                <span class="cv-radio-dot"></span>
                <div>
                  <strong style="font-size: 13.5px; color: var(--text-primary);">Fully automatic</strong>
                  <div class="bl-body-sm" style="font-size: 12px; margin-top: 3px;">Posts publish on their own. You can still read and edit the next one here.</div>
                </div>
              </button>
            </div>
          </div>

          <label style="display: flex; align-items: flex-start; gap: 10px; padding: 12px 14px; border-radius: var(--radius-block); background: var(--bg-surface-subtle); cursor: pointer;">
            <input type="checkbox" id="cv-posts-photo-chk" ${cvState.postsWithPhoto ? 'checked' : ''} ${cvState.readOnlyPreview ? 'disabled' : ''} style="margin-top: 3px; width: 16px; height: 16px; accent-color: var(--bl-purple-500);" />
            <div>
              <strong style="font-size: 13.5px; color: var(--text-primary);">Post with a photo</strong>
              <div class="bl-body-sm" style="font-size: 12px; margin-top: 2px;">
                Each post gets a random photo from the ones you uploaded in the
                <button type="button" class="cv-link-btn" style="font-size: 12px;" data-cv-switchtab="photos">Photos tab</button>
                (${totalPhotos} available).
              </div>
            </div>
          </label>

          <div class="grid-asymmetric">
            <div class="bl-field">
              <label class="bl-label">What to post about</label>
              <input class="bl-input" id="cv-posts-topics" value="${cvState.postsTopics}" ${cvState.readOnlyPreview ? 'readonly' : ''} />
              <span class="bl-body-sm" style="font-size: 11.5px;">Your services, separated by commas &mdash; one per post.</span>
            </div>
            <div class="bl-field">
              <label class="bl-label">How often</label>
              <select class="bl-select" id="cv-posts-freq" style="width: 100%;" ${cvState.readOnlyPreview ? 'disabled' : ''}>
                ${['Every 3 days', 'Twice a week', 'Once a week'].map(f => `
                  <option ${cvState.postsFreq === f ? 'selected' : ''}>${f}</option>
                `).join('')}
              </select>
            </div>
          </div>

          ${cvState.readOnlyPreview ? `
            <div class="cv-readonly-note">
              <span>Preview is read-only.</span>
              <button type="button" class="cv-link-btn" data-cv-goto-admin="Auto-posts">Edit in Client Portal &rarr; Auto-posts</button>
            </div>
          ` : `
            <div>
              <button type="button" class="bl-btn bl-btn-primary bl-btn-sm" data-toast="Saved Google post settings">Save post settings</button>
            </div>
          `}
        </div>

        <!-- Card 2: Your next post -->
        <div class="bl-card stack-md" style="padding: 22px 24px;">
          <div class="row-between">
            <div class="row-wrap" style="gap: 10px;">
              <h3 class="bl-h4" style="font-size: 16px;">Your next post</h3>
              <span class="bl-badge ${cvState.nextPostApproved ? 'bl-badge-success' : 'bl-badge-warning'}">
                ${cvState.nextPostApproved ? 'Approved & scheduled' : 'Waiting for your OK'}
              </span>
            </div>
            ${!cvState.readOnlyPreview ? `
              <div class="row-wrap" style="gap: 8px;">
                <button type="button" class="bl-btn bl-btn-outline bl-btn-sm" id="cv-btn-rewrite-post">Write another draft</button>
                <button type="button" class="bl-btn bl-btn-primary bl-btn-sm" id="cv-btn-publish-post">
                  ${cvState.nextPostApproved ? 'Published ✓' : 'Approve & Publish'}
                </button>
              </div>
            ` : ''}
          </div>

          <div class="grid-asymmetric" style="align-items: stretch;">
            <div style="display: flex; flex-direction: column; gap: 6px;">
              <textarea class="bl-textarea" id="cv-next-post-text" maxlength="1500" style="min-height: 138px; line-height: 1.55;" ${cvState.readOnlyPreview ? 'readonly' : ''}>${cvState.nextPostDraft}</textarea>
              <div class="row-between">
                <span class="bl-body-sm" style="font-size: 11.5px;">${cvState.readOnlyPreview ? 'Switch to Interactive Client Mode above to test editing & publishing.' : 'You can edit the text directly before approving.'}</span>
                <span class="bl-body-sm" id="cv-post-charcount" style="font-size: 12px; font-variant-numeric: tabular-nums;">${charLen}/1500</span>
              </div>
            </div>

            <!-- Google Maps Post Mini-Preview -->
            <div style="background: var(--bg-surface-subtle); border-radius: var(--radius-block); padding: 14px; display: flex; flex-direction: column; gap: 10px;">
              <div class="row-between">
                <span class="bl-caption" style="font-size: 10.5px;">Google Maps Preview</span>
                <span class="bl-badge bl-badge-tint" style="font-size: 10.5px;">With client photo</span>
              </div>
              <div class="row-wrap" style="gap: 10px; flex-wrap: nowrap;">
                <img src="assets/cover-appliance.jpg" alt="Client post photo" style="width: 68px; height: 68px; border-radius: 8px; object-fit: cover; flex-shrink: 0;" />
                <div style="min-width: 0;">
                  <strong style="font-size: 12.5px; display: block; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${client.gbpName}</strong>
                  <p class="bl-body-sm" style="font-size: 11.5px; margin: 3px 0 0; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">
                    ${cvState.nextPostDraft}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderTabMaps(client) {
    const activeKw = MAP_KEYWORDS[cvState.activeKwIdx] || MAP_KEYWORDS[0];
    const isComparing = activeKw.hasCompare && cvState.compareOn && cvState.scanDate === '2026-12-09';

    // Build 15 comparison rows across the 5 compared keywords
    const comparedKws = MAP_KEYWORDS.filter(k => k.hasCompare);
    const compareRows = [];
    comparedKws.forEach(k => {
      compareRows.push({
        kw: k.kw,
        metric: 'In the top 3',
        prev: `${k.top3Prev}%`,
        now: `${k.top3Now}%`,
        delta: `+${k.top3Now - k.top3Prev}%`,
        changed: k.top3Now !== k.top3Prev
      });
      compareRows.push({
        kw: k.kw,
        metric: 'Average position',
        prev: k.avgPrev,
        now: k.avgNow,
        delta: `${(Number(k.avgNow) - Number(k.avgPrev)).toFixed(1)}`,
        changed: k.avgNow !== k.avgPrev
      });
      compareRows.push({
        kw: k.kw,
        metric: 'Found on Google Maps',
        prev: `${k.foundPrev}%`,
        now: `${k.foundNow}%`,
        delta: k.foundNow === k.foundPrev ? 'Same' : `+${k.foundNow - k.foundPrev}%`,
        changed: k.foundNow !== k.foundPrev
      });
    });
    const visibleCompareRows = cvState.showAllCompareRows ? compareRows : compareRows.filter(r => r.changed);

    const d = activeKw.donut;
    const c1 = d.top3;
    const c2 = c1 + d.mid;
    const c3 = c2 + d.low;

    return `
      <div class="stack-md">
        <!-- Header Card -->
        <div class="bl-card row-between" style="padding: 20px 24px;">
          <div>
            <h3 class="bl-h4" style="font-size: 17px;">Where you rank on Google Maps</h3>
            <div class="row-wrap" style="gap: 8px; margin-top: 5px;">
              <span class="bl-body-sm">Scanned by our team on 9 Dec 2026</span>
              <span class="bl-badge bl-badge-info">Latest</span>
            </div>
          </div>
          <div class="row-wrap" style="gap: 8px;">
            <span class="bl-body-sm" style="font-size: 12px; font-weight: 600;">Earlier scans</span>
            <select class="bl-select" id="cv-scan-date-sel" style="width: auto; height: 36px; font-size: 12.5px;">
              <option value="2026-12-09" ${cvState.scanDate === '2026-12-09' ? 'selected' : ''}>9 Dec 2026 &mdash; avg rank 5.3</option>
              <option value="2026-11-25" ${cvState.scanDate === '2026-11-25' ? 'selected' : ''}>25 Nov 2026 &mdash; avg rank 7.8</option>
              <option value="2026-11-18" ${cvState.scanDate === '2026-11-18' ? 'selected' : ''}>18 Nov 2026 &mdash; avg rank 10.0</option>
            </select>
          </div>
        </div>

        <!-- Keyword Filter Pills + Compare Toggle -->
        <div class="row-between" style="gap: 8px;">
          <div class="row-wrap" style="gap: 6px; flex: 1;">
            ${MAP_KEYWORDS.map((k, idx) => `
              <button type="button" class="bl-chip ${cvState.activeKwIdx === idx ? 'is-active' : ''}" data-cv-kw="${idx}" style="font-size: 12.5px;">
                ${k.kw}
              </button>
            `).join('')}
          </div>
          ${activeKw.hasCompare && cvState.scanDate === '2026-12-09' ? `
            <button type="button" class="bl-chip ${cvState.compareOn ? 'is-active' : ''}" id="cv-btn-compare-toggle" style="background: ${cvState.compareOn ? 'var(--bl-purple-500)' : 'var(--bg-surface)'}; color: ${cvState.compareOn ? '#FFFFFF' : 'var(--text-primary)'};">
              ${cvState.compareOn ? '&#10003; ' : ''}Compare with 25 Nov 2026
            </button>
          ` : ''}
        </div>

        <!-- 4 KPI Cards (2x2 Grid) -->
        <div class="grid-4">
          <div class="bl-card stack-md" style="padding: 18px 20px; gap: 6px;">
            <span class="bl-caption" style="font-size: 10.5px;">AVERAGE RANK</span>
            <div style="font-size: 32px; font-weight: 800; line-height: 1.05; font-variant-numeric: tabular-nums;">${cvState.scanDate === '2026-11-25' && activeKw.avgPrev ? activeKw.avgPrev : activeKw.avgNow}</div>
            <div class="bl-body-sm" style="font-size: 12px;">across every point on the map (lower is better)</div>
            ${activeKw.hasCompare && cvState.scanDate === '2026-12-09' ? `<div class="proj-delta-up" style="margin-top: auto; padding-top: 4px;">&#9650; was ${activeKw.avgPrev} on 25 Nov 2026</div>` : ''}
          </div>

          <div class="bl-card stack-md" style="padding: 18px 20px; gap: 6px;">
            <span class="bl-caption" style="font-size: 10.5px;">IN THE TOP 3</span>
            <div style="font-size: 32px; font-weight: 800; line-height: 1.05; color: #16A34A; font-variant-numeric: tabular-nums;">${cvState.scanDate === '2026-11-25' && activeKw.top3Prev !== null ? activeKw.top3Prev : activeKw.top3Now}%</div>
            <div class="bl-body-sm" style="font-size: 12px;">of the map, where most calls come from</div>
            ${activeKw.hasCompare && cvState.scanDate === '2026-12-09' ? `<div class="proj-delta-up" style="margin-top: auto; padding-top: 4px;">&#9650; was ${activeKw.top3Prev}% on 25 Nov 2026</div>` : ''}
          </div>

          <div class="bl-card stack-md" style="padding: 18px 20px; gap: 6px;">
            <span class="bl-caption" style="font-size: 10.5px;">FOUND ON THE MAP</span>
            <div style="font-size: 32px; font-weight: 800; line-height: 1.05; font-variant-numeric: tabular-nums;">${cvState.scanDate === '2026-11-25' && activeKw.foundPrev !== null ? activeKw.foundPrev : activeKw.foundNow}%</div>
            <div class="bl-body-sm" style="font-size: 12px;">of points show you in the top 20</div>
            ${activeKw.hasCompare && cvState.scanDate === '2026-12-09' ? `<div class="proj-delta-up" style="margin-top: auto; padding-top: 4px;">${activeKw.foundNow > activeKw.foundPrev ? `&#9650; was ${activeKw.foundPrev}% on 25 Nov 2026` : `Same (${activeKw.foundPrev}%) on 25 Nov 2026`}</div>` : ''}
          </div>

          <!-- Donut Breakdown Card -->
          <div class="bl-card" style="padding: 18px 20px; display: flex; align-items: center; gap: 16px;">
            <div style="width: 74px; height: 74px; border-radius: 50%; flex-shrink: 0; display: flex; align-items: center; justify-content: center; background: conic-gradient(#22C55E 0% ${c1}%, #F59E0B ${c1}% ${c2}%, #EF4444 ${c2}% ${c3}%, #CBD5E1 ${c3}% 100%);">
              <div style="width: 48px; height: 48px; border-radius: 50%; background: var(--bg-surface); display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 800;">${d.top3}%</div>
            </div>
            <div class="stack-md" style="gap: 4px; flex: 1; font-size: 12px;">
              <div class="row-between"><span><span class="bl-dot bl-dot-success"></span> Top 3</span><strong>${d.top3}%</strong></div>
              <div class="row-between"><span><span class="bl-dot bl-dot-warning"></span> 4&ndash;10</span><strong>${d.mid}%</strong></div>
              <div class="row-between"><span><span class="bl-dot bl-dot-danger"></span> 11&ndash;20</span><strong>${d.low}%</strong></div>
              <div class="row-between"><span><span class="bl-dot" style="background:#94A3B8;"></span> Not found</span><strong>${d.out}%</strong></div>
            </div>
          </div>
        </div>

        <!-- Geo-Grid Map Card -->
        <div class="bl-card stack-md" style="padding: 20px 22px;">
          ${isComparing ? `
            <div class="cv-maps-compare">
              ${renderMapCanvas('25 Nov 2026', `Top 3 ${activeKw.top3Prev}% · avg ${activeKw.avgPrev}`, 'prev', cvState.activeKwIdx, false)}
              ${renderMapCanvas('Now (9 Dec 2026)', `Top 3 ${activeKw.top3Now}% · avg ${activeKw.avgNow}`, 'now', cvState.activeKwIdx, true)}
            </div>
          ` : `
            ${renderMapCanvas(
              cvState.scanDate === '2026-11-25' ? '25 Nov 2026' : '9 Dec 2026 (Latest)',
              `Top 3 ${activeKw.top3Now}% · avg ${activeKw.avgNow}`,
              cvState.scanDate === '2026-11-25' ? 'prev' : 'now',
              cvState.activeKwIdx,
              true
            )}
          `}
          <p class="bl-body-sm" style="margin: 0; font-size: 12px;">
            Each pin is a spot in your area where we searched &ldquo;<strong>${activeKw.kw}</strong>&rdquo; on Google, as a customer standing there would. The number is where your business came up. 7 rings, 15 km radius.
          </p>
        </div>

        <!-- Comparison Table Card -->
        ${isComparing ? `
          <div class="bl-card stack-md" style="padding: 20px 24px;">
            <div class="row-between">
              <div>
                <h4 class="bl-h4" style="font-size: 15.5px;">Compared with the scan of 25 Nov 2026</h4>
                <div class="bl-body-sm" style="font-size: 12px; margin-top: 3px;">Measured the same way both times. 14 changed, 1 stayed the same.</div>
              </div>
              <button type="button" class="cv-link-btn" id="cv-btn-toggle-comprows">
                ${cvState.showAllCompareRows ? 'Show only what changed' : 'Show all 15'}
              </button>
            </div>

            <div class="bl-table-wrap">
              <table class="bl-table">
                <thead>
                  <tr>
                    <th>Keyword &amp; Metric</th>
                    <th style="text-align: right;">25 NOV 2026</th>
                    <th style="text-align: right;">NOW</th>
                  </tr>
                </thead>
                <tbody>
                  ${visibleCompareRows.map(r => `
                    <tr>
                      <td>
                        <strong style="font-size: 13px;">${r.kw}</strong>
                        <span class="bl-body-sm" style="font-size: 12px;"> &mdash; ${r.metric}</span>
                      </td>
                      <td style="text-align: right; color: var(--text-secondary);">${r.prev}</td>
                      <td style="text-align: right;">
                        <strong>${r.now}</strong>
                        ${r.changed
                          ? `<span class="bl-badge bl-badge-success" style="margin-left: 6px; font-size: 10.5px;">${r.delta}</span>`
                          : `<span class="bl-badge bl-badge-neutral" style="margin-left: 6px; font-size: 10.5px;">Same</span>`
                        }
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>
        ` : ''}

        <!-- Competitors Card -->
        <div class="bl-card stack-md" style="padding: 20px 24px;">
          <h4 class="bl-h4" style="font-size: 15.5px;">Who else shows up for &ldquo;${activeKw.kw}&rdquo;</h4>
          <div class="kv-list">
            ${activeKw.competitors.map((comp, i) => `
              <div class="kv-row" style="align-items: center;">
                <div class="row-wrap" style="gap: 12px;">
                  <span style="width: 24px; height: 24px; border-radius: 50%; background: var(--bl-purple-50); color: var(--bl-purple-700); font-size: 12px; font-weight: 700; display: inline-flex; align-items: center; justify-content: center;">${i + 1}</span>
                  <div>
                    <strong style="font-size: 13.5px;">${comp.name}</strong>
                    <div class="bl-body-sm" style="font-size: 12px;"><span style="color:#F5C518;">&#9733;</span> ${comp.rating} (${comp.reviews})</div>
                  </div>
                </div>
                <div class="row-wrap" style="gap: 10px;">
                  <div style="width: 110px; height: 7px; border-radius: 999px; background: var(--bg-surface-subtle); overflow: hidden;">
                    <div style="width: ${comp.share}%; height: 100%; border-radius: 999px; background: var(--bl-purple-400);"></div>
                  </div>
                  <span class="bl-body-sm" style="font-size: 12.5px; font-weight: 600; min-width: 145px; text-align: right;">top 3 on ${comp.share}% of the map</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderTabAiReadiness(client) {
    const visibleChecks = cvState.showAllAiChecks
      ? AI_READINESS_CHECKS
      : AI_READINESS_CHECKS.filter(c => c.tone !== 'good');

    return `
      <div class="stack-md">
        <!-- Header Card -->
        <div class="bl-card row-between" style="padding: 20px 24px;">
          <div>
            <h3 class="bl-h4" style="font-size: 17px;">Is your website ready for AI search?</h3>
            <div class="row-wrap" style="gap: 8px; margin-top: 5px;">
              <span class="bl-body-sm">Scanned by our team on 3 Dec 2026</span>
              <span class="bl-badge bl-badge-info">Latest</span>
            </div>
          </div>
          <span class="bl-badge bl-badge-tint" style="font-family: var(--font-mono); font-size: 12px;">${client.website}</span>
        </div>

        <!-- Score Hero Card -->
        <div class="bl-card" style="padding: 24px; display: flex; align-items: center; gap: 24px; flex-wrap: wrap;">
          ${scoreRingSvg(78, 'good')}
          <div style="flex: 1; min-width: 260px;">
            <div style="font-family: var(--font-mono); font-size: 12px; color: var(--text-muted); margin-bottom: 4px;">${client.website}</div>
            <h4 class="bl-h4" style="font-size: 18px;">AI readiness: strong</h4>
            <p class="bl-body-sm" style="margin: 6px 0 0; line-height: 1.55;">
              The page is accessible to AI answer engines, but it struggles to be cited due to a lack of clear business and location mentions in most sections. Only two sections mention the business, and none mention ${client.city}, which limits the page&rsquo;s ability to be attributed to ${client.shortName} in ${client.city}. Improving section self-containment by consistently naming the business and city in each section will enhance its citability.
            </p>
          </div>
        </div>

        <!-- 4 Sub-score KPI Cards (2x2 Grid) -->
        <div class="grid-2">
          ${[
            { name: 'Access', val: 100, color: '#16A34A', desc: "Whether an answer engine's fetcher can read the page at all." },
            { name: 'Passage structure', val: 70, color: '#D97706', desc: 'Whether a retrieved chunk stands on its own.' },
            { name: 'Entity', val: 67, color: '#D97706', desc: 'Whether the facts on the page attach to this business.' },
            { name: 'Citability', val: 75, color: '#16A34A', desc: 'Whether there is anything worth quoting.' }
          ].map(sub => `
            <div class="bl-card stack-md" style="padding: 18px 22px; gap: 8px;">
              <div class="bl-body-sm" style="font-weight: 700; color: var(--text-secondary);">${sub.name}</div>
              <div style="font-size: 28px; font-weight: 800; line-height: 1; color: ${sub.color}; font-variant-numeric: tabular-nums;">
                ${sub.val} <span style="font-size: 14px; font-weight: 600; color: var(--text-muted);">/100</span>
              </div>
              <div class="bl-body-sm" style="font-size: 12.5px;">${sub.desc}</div>
            </div>
          `).join('')}
        </div>

        <!-- Priority Action Card: What we're working on -->
        <div class="bl-card stack-md" style="padding: 20px 24px; gap: 10px;">
          <h4 class="bl-h4" style="font-size: 15.5px;">What we&rsquo;re working on</h4>
          <div style="display: flex; align-items: flex-start; gap: 12px;">
            <span class="bl-badge bl-badge-danger" style="flex-shrink: 0; margin-top: 2px;">High</span>
            <div>
              <strong style="font-size: 14px; color: var(--text-primary);">Add the business name and ${client.city} to each section&rsquo;s opening sentence.</strong>
              <div class="bl-body-sm" style="margin-top: 3px;">Increased likelihood of being cited by AI engines with clear attribution to ${client.shortName} in ${client.city}.</div>
            </div>
          </div>
        </div>

        <!-- 18-Check Checklist Card -->
        <div class="bl-card stack-md" style="padding: 20px 24px;">
          <div class="row-between">
            <h4 class="bl-h4" style="font-size: 15.5px;">${cvState.showAllAiChecks ? 'All checks' : 'What still needs work'}</h4>
            <button type="button" class="cv-link-btn" id="cv-btn-toggle-aichecks">
              ${cvState.showAllAiChecks ? 'Show only what needs work' : `Show all ${AI_READINESS_CHECKS.length} checks`}
            </button>
          </div>

          <div>
            ${visibleChecks.map(chk => `
              <div class="cv-check-row">
                <div style="display: flex; align-items: flex-start; gap: 12px;">
                  ${checkIconHtml(chk.tone)}
                  <div>
                    <strong style="font-size: 13.5px; color: var(--text-primary);">${chk.title}</strong>
                    <div class="bl-body-sm" style="font-size: 12.5px; margin-top: 2px;">${chk.desc}</div>
                  </div>
                </div>
                <span class="cv-check-status is-${chk.tone}">${chk.status}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderTabRoutes(client) {
    return `
      <div class="bl-card stack-md" style="padding: 22px 24px;">
        <div class="row-between">
          <h3 class="bl-h4" style="font-size: 16.5px;">Local engagement for ${client.gbpName}</h3>
          <span class="bl-body-sm" style="font-size: 12.5px;">10 routes today &middot; Calgary time 05:18 CST</span>
        </div>

        <!-- Day Group Header Bar (Left Blue Accent + Calendar + Today + 10 planned) -->
        <div class="cv-day-bar">
          <div class="row-wrap" style="gap: 8px;">
            <span style="display:inline-flex;color:#2563EB;">${window.blIcon('scheduler', 15)}</span>
            <strong style="font-size: 13.5px;">Tuesday</strong>
            <span class="bl-body-sm" style="font-size: 13px;">12/15/2026</span>
            <span class="cv-pill-sched">Today</span>
          </div>
          <div class="row-wrap" style="gap: 8px;">
            <span class="bl-body-sm" style="font-size: 12.5px; font-weight: 600;">10 routes</span>
            <span class="cv-pill-sched">10 planned</span>
          </div>
        </div>

        <!-- 10-Column Route Table (Fits cleanly without horizontal scrollbar on desktop) -->
        <div style="overflow-x: auto;">
          <table class="cv-routes-table">
            <thead>
              <tr>
                <th>Location</th>
                <th>Departure</th>
                <th>Duration</th>
                <th>Keyword</th>
                <th>Intent</th>
                <th>Mode</th>
                <th>Status</th>
                <th>Direction</th>
                <th>Distance</th>
                <th style="text-align: center; width: 34px;"></th>
              </tr>
            </thead>
            <tbody>
              ${LOCAL_ROUTES.map((r, idx) => {
                const isOpen = cvState.expandedRouteIdx === idx;
                return `
                  <tr class="cv-route-row ${isOpen ? 'is-expanded' : ''}" data-cv-route-row="${idx}">
                    <td>
                      <span class="cv-loc-cell">
                        <span class="cv-loc-pill">${window.blIcon('presence', 12)}${r.loc}</span>
                        <button type="button" class="cv-copy-loc-btn" data-cv-copy-loc="${r.loc}" title="Copy ${r.loc}" aria-label="Copy ${r.loc}">
                          ${window.blIcon('copy', 12)}
                        </button>
                      </span>
                    </td>
                    <td><span class="cv-dep-cell">${window.blIcon('clock', 13)}${r.dep}</span></td>
                    <td style="white-space: nowrap; color: var(--text-secondary);">${r.dur}</td>
                    <td>
                      <div class="cv-kw-cell">
                        ${window.blIcon('search', 12)}
                        <span>${r.kw}</span>
                      </div>
                    </td>
                    <td><span class="cv-pill-intent">${r.intent}</span></td>
                    <td><span class="cv-pill-drive">${r.mode}</span></td>
                    <td><span class="cv-pill-sched">${r.status}</span></td>
                    <td><span class="cv-pill-sched">${r.dir}</span></td>
                    <td style="white-space: nowrap; font-weight: 500;">${r.dist}</td>
                    <td style="text-align: center;">
                      <button type="button" class="icon-btn" data-cv-route-detail="${idx}" style="width: 26px; height: 26px; background: ${isOpen ? 'var(--bl-purple-100)' : 'transparent'}; color: ${isOpen ? 'var(--bl-purple-700)' : 'var(--text-muted)'};" title="Route details" aria-label="Route details">
                        ${window.blIcon('eye', 14)}
                      </button>
                    </td>
                  </tr>
                  ${isOpen ? `
                    <tr>
                      <td colspan="10" style="background: var(--bl-purple-50); font-size: 12.5px; color: var(--text-body); padding: 10px 14px;">
                        From <strong>${r.loc}</strong> to <strong>${client.gbpName}</strong> &middot; searched &ldquo;<strong>${r.kw}</strong>&rdquo; &middot; ${r.dist} and ${r.dur} are the planned estimate.
                      </td>
                    </tr>
                  ` : ''}
                `;
              }).join('')}
            </tbody>
          </table>
        </div>

        <div class="bl-body-sm" style="font-size: 12px; color: var(--text-muted);">
          Times are Calgary time (America/Edmonton). Scheduled routes show an estimated distance and duration; completed ones show the route&rsquo;s road distance.
        </div>
      </div>
    `;
  }

  function renderTabPhotos(client) {
    const allSent = [...cvState.extraUploadedPhotos, ...SENT_PHOTOS];

    return `
      <div class="stack-md">
        <!-- Card 1: Send us photos -->
        <div class="bl-card stack-md" style="padding: 22px 24px;">
          <div>
            <h3 class="bl-h4" style="font-size: 16.5px;">Send us photos</h3>
            <p class="bl-body-sm" style="margin: 6px 0 0; line-height: 1.55;">
              Finished jobs, your team, your vans, your office &mdash; real photos help you rank and win calls. Our team checks every photo and schedules the good ones onto your Google profile.
            </p>
          </div>

          ${cvState.readOnlyPreview ? `
            <div class="cv-readonly-note">
              <span>Preview mode &mdash; uploading is only available from the client&rsquo;s own login.</span>
              <button type="button" class="cv-link-btn" id="cv-btn-simulate-upload-mode">Switch to Client Login to test upload &rarr;</button>
            </div>
          ` : `
            <div class="dropzone" id="cv-photo-dropzone" style="cursor: pointer;">
              <strong style="font-size: 14px; color: var(--text-primary);">Drop job or team photos here, or click to add a sample photo</strong>
              <span class="bl-body-sm" style="font-size: 12px;">JPG, PNG or HEIC &middot; Our team reviews every photo before it goes live on Google</span>
              <button type="button" class="bl-btn bl-btn-primary bl-btn-sm" id="cv-btn-add-photo" style="margin-top: 4px;">+ Upload sample photo</button>
            </div>
          `}
        </div>

        <!-- Card 2: Photos you sent -->
        <div class="bl-card stack-md" style="padding: 22px 24px;">
          <div class="row-between">
            <h4 class="bl-h4" style="font-size: 15.5px;">Photos you sent <span class="bl-body-sm" style="font-weight: 500;">(${allSent.length})</span></h4>
            <button type="button" class="cv-link-btn" data-cv-goto-admin="Photos from client">Review queue in Client Portal &rarr;</button>
          </div>

          <div class="cv-photos-grid">
            ${allSent.map(ph => `
              <div class="cv-photo-card">
                <img src="${ph.img}" alt="${ph.file}" />
                <div style="font-size: 11.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;" title="${ph.file}">${ph.file}</div>
                <span class="bl-badge bl-badge-info" style="font-size: 10.5px; justify-content: center;">Our team is reviewing it</span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Card 3: On your Google profile -->
        <div class="bl-card stack-md" style="padding: 22px 24px;">
          <div>
            <h4 class="bl-h4" style="font-size: 15.5px;">On your Google profile</h4>
            <div class="bl-body-sm" style="font-size: 12px; margin-top: 3px;">3 photos &middot; newest 1 yr ago</div>
          </div>

          <div class="grid-3">
            ${GBP_LIVE_PHOTOS.map(ph => `
              <div class="cv-photo-card">
                <img src="${ph.img}" alt="${ph.title}" style="aspect-ratio: 16 / 10;" />
                <div class="row-between" style="padding: 2px 2px 0;">
                  <strong style="font-size: 12px;">${ph.title}</strong>
                  <span class="bl-body-sm" style="font-size: 11px;">${ph.age}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  function renderTabProfile(client) {
    const doneCount = PROFILE_CHECKS.filter(c => c.tone === 'good').length;

    return `
      <div class="stack-md">
        <!-- Summary Score Card -->
        <div class="bl-card" style="padding: 24px; display: flex; align-items: center; justify-content: space-between; gap: 24px; flex-wrap: wrap;">
          <div style="display: flex; align-items: center; gap: 22px; flex: 1; min-width: 280px;">
            ${scoreRingSvg(client.profileScore, 'warn')}
            <div>
              <h3 class="bl-h4" style="font-size: 18px;">Profile optimisation: ${client.profileScore}/100</h3>
              <p class="bl-body-sm" style="margin: 5px 0 10px; max-width: 520px; line-height: 1.5;">
                ${doneCount} of ${PROFILE_CHECKS.length} checks complete. These are the things Google looks at when deciding who to show in the Map Pack.
              </p>
              <span class="bl-badge bl-badge-success">${client.profilePrevScore} &rarr; ${client.profileScore} since 30 Nov 2026</span>
            </div>
          </div>

          <!-- 3-Bar Weekly Mini Chart -->
          <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 6px;">
            <span class="bl-caption" style="font-size: 10px;">Score by week</span>
            <div class="cv-week-bars">
              ${[
                { lbl: '30 Nov', val: client.profilePrevScore, h: 38 },
                { lbl: '7 Dec', val: client.profilePrevScore + 1, h: 45 },
                { lbl: '14 Dec', val: client.profileScore, h: 54 }
              ].map((w, idx) => `
                <div class="cv-week-col" title="${w.lbl}: ${w.val}/100">
                  <span style="font-size: 10.5px; font-weight: 700; color: var(--text-primary);">${w.val}</span>
                  <div class="cv-week-bar" style="height: ${w.h}px; opacity: ${idx === 2 ? '1' : '0.55'};"></div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>

        <!-- 12-Item Checklist Card -->
        <div class="bl-card stack-md" style="padding: 20px 24px;">
          <div class="row-between">
            <h4 class="bl-h4" style="font-size: 15.5px;">Google Business Profile checklist</h4>
            <span class="bl-body-sm" style="font-size: 12px;">2 to do &middot; 1 partly &middot; 9 done</span>
          </div>

          <div>
            ${PROFILE_CHECKS.map(chk => `
              <div class="cv-check-row">
                <div style="display: flex; align-items: flex-start; gap: 12px;">
                  ${checkIconHtml(chk.tone)}
                  <div>
                    <strong style="font-size: 13.5px; color: var(--text-primary);">${chk.title}</strong>
                    <div class="bl-body-sm" style="font-size: 12.5px; margin-top: 2px;">${chk.desc}</div>
                  </div>
                </div>
                <span class="cv-check-status is-${chk.tone}">${chk.status}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  // Optional tabs when enabled in Client Portal -> Pages
  function renderTabProgress(client) {
    const weeks = [
      { week: 'Week of 14 Dec – 20 Dec (this week)', views: '1,420', calls: '38', clicks: '94', note: 'Published ULC fire alarm monitoring update, reviewed 10 fleet & panel photos, and replied to Stan Ball’s 5★ review.' },
      { week: 'Week of 7 Dec – 13 Dec', views: '1,310', calls: '34', clicks: '88', note: 'Ran December Calgary Grid Scan — average Map rank improved from 7.8 to 5.3 (+32% Top 3 coverage).' },
      { week: 'Week of 30 Nov – 6 Dec', views: '1,190', calls: '29', clicks: '76', note: 'Completed AI Readiness audit (78/100) and added secondary Fire Alarm Supplier category.' }
    ];
    return `
      <div class="stack-md">
        <div class="grid-3">
          <div class="bl-card stack-md" style="padding: 18px 20px; gap: 4px;">
            <span class="bl-caption" style="font-size: 10.5px;">GOOGLE PROFILE VIEWS (30D)</span>
            <strong style="font-size: 30px; font-weight: 800;">5,180</strong>
            <span class="proj-delta-up">&#9650; +18.4% vs previous 30d</span>
          </div>
          <div class="bl-card stack-md" style="padding: 18px 20px; gap: 4px;">
            <span class="bl-caption" style="font-size: 10.5px;">CALLS &amp; WEBSITE CLICKS</span>
            <strong style="font-size: 30px; font-weight: 800;">412</strong>
            <span class="proj-delta-up">&#9650; +22.1% vs previous 30d</span>
          </div>
          <div class="bl-card stack-md" style="padding: 18px 20px; gap: 4px;">
            <span class="bl-caption" style="font-size: 10.5px;">DIRECTION REQUESTS</span>
            <strong style="font-size: 30px; font-weight: 800;">129</strong>
            <span class="proj-delta-up">&#9650; +11.2% vs previous 30d</span>
          </div>
        </div>
        <div class="bl-card stack-md" style="padding: 22px 24px;">
          <h3 class="bl-h4" style="font-size: 16px;">Weekly progress &amp; notes from your team</h3>
          ${weeks.map(w => `
            <div style="padding: 14px 16px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);" class="stack-md">
              <div class="row-between">
                <strong style="font-size: 13.5px;">${w.week}</strong>
                <span class="bl-body-sm" style="font-size: 12px;"><strong>${w.views}</strong> views &middot; <strong>${w.calls}</strong> calls &middot; <strong>${w.clicks}</strong> clicks</span>
              </div>
              <p class="bl-body-sm" style="margin: 0;">${w.note}</p>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  function renderTabAiVisibility(client) {
    return `
      <div class="bl-card stack-md" style="padding: 22px 24px;">
        <div class="row-between">
          <div>
            <h3 class="bl-h4" style="font-size: 16.5px;">Where AI assistants recommend ${client.shortName}</h3>
            <div class="bl-body-sm" style="margin-top: 4px;">Shared AI Visibility scan across ChatGPT, Google AI Overviews, Perplexity &amp; Gemini.</div>
          </div>
          <span class="bl-badge bl-badge-success">Mentioned in 64% of local prompts</span>
        </div>
        <div class="grid-4">
          ${[
            ['ChatGPT', '70%', '7 of 10 prompts'],
            ['Google AI Overview', '80%', '8 of 10 prompts'],
            ['Perplexity', '60%', '6 of 10 prompts'],
            ['Gemini', '50%', '5 of 10 prompts']
          ].map(([eng, pct, sub]) => `
            <div style="padding: 16px; border-radius: var(--radius-block); background: var(--bg-surface-subtle);">
              <div class="bl-body-sm" style="font-weight: 700;">${eng}</div>
              <div style="font-size: 26px; font-weight: 800; margin-top: 4px;">${pct}</div>
              <div class="bl-body-sm" style="font-size: 11.5px; margin-top: 2px;">${sub}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     TAB 0: HOME (Simple Client Platform Overview)
     ------------------------------------------------------------------------ */
  function getToppyAssistantState(client) {
    const photosUploaded = cvState.extraUploadedPhotos.length;
    if (cvState.activeTab === 'reviews') {
      return {
        lottie: '11-Toppy-new-review',
        title: '5.0★ Review Streak',
        status: `${client.reviewsTotal} reviews · 100% replied`,
        message: 'Auto-reply answered Stan Ball’s 5★ review in 2 minutes. Keep the streak going!'
      };
    }
    if (cvState.activeTab === 'posts') {
      return cvState.nextPostApproved
        ? {
            lottie: '07-Toppy-success',
            title: 'Post Scheduled!',
            status: 'Next post ready to publish',
            message: 'Great job! Your next Google Business Profile post is approved and queued.'
          }
        : {
            lottie: '12-Toppy-needs-attention',
            title: '1 Post Waiting',
            status: 'Takes 1 click to approve',
            message: 'Review and approve your next scheduled Google post so it goes live on time.'
          };
    }
    if (cvState.activeTab === 'maps') {
      return {
        lottie: '09-Toppy-top-3',
        title: 'Top 3 Momentum',
        status: '+3 avg rank this week',
        message: 'You’re in the Top 3 across 62% of your local grid. Tap any pin to inspect competitors.'
      };
    }
    if (cvState.activeTab === 'routes') {
      return {
        lottie: 'Toppy-cars-arrive',
        title: 'Local Routes Active',
        status: '4 of 6 trips done today',
        message: 'Daily neighborhood engagement trips are running smoothly and boosting local signals.'
      };
    }
    if (cvState.activeTab === 'photos') {
      return {
        lottie: photosUploaded > 0 ? '07-Toppy-success' : '05-Toppy-got-it',
        title: photosUploaded > 0 ? `${photosUploaded} Photo${photosUploaded > 1 ? 's' : ''} Sent!` : 'Photo Queue Ready',
        status: 'Team reviews before publishing',
        message: 'Upload job-site or team photos anytime — your agency team optimizes and schedules them.'
      };
    }
    if (cvState.activeTab === 'ai-readiness' || cvState.activeTab === 'ai-visibility') {
      return {
        lottie: '13-Toppy-report-ready',
        title: 'AI Report Ready',
        status: 'Profile readable by AI search',
        message: 'Your business details are structured for ChatGPT, Gemini, and Google AI Overviews.'
      };
    }
    const allTodayDone = cvState.nextPostApproved && photosUploaded > 0;
    return {
      lottie: allTodayDone ? '07-Toppy-success' : (cvState.nextPostApproved ? '10-Toppy-business-connected' : '15-Toppy-hint'),
      title: allTodayDone ? 'All Caught Up!' : 'Toppy Assistant',
      status: `Profile healthy · ${client.profileScore}/100`,
      message: cvState.nextPostApproved
        ? 'Your weekly post is scheduled! Upload a fresh job-site photo to boost today’s score.'
        : '1 quick win waiting: approve your next Google post to complete today’s checklist.'
    };
  }

  function renderTabHome(client) {
    const photosUploaded = cvState.extraUploadedPhotos.length;
    const isToday = cvState.achievementPeriod !== 'week';

    const todayWins = [
      {
        id: 'review-today',
        lottie: '11-Toppy-new-review',
        title: '5★ Review Answered',
        metric: 'Auto-replied to Stan Ball in 2m',
        badge: '<span class="bl-badge bl-badge-success">Done</span>',
        done: true,
        tab: 'reviews'
      },
      {
        id: 'routes-today',
        lottie: 'Toppy-cars-arrive',
        title: 'Local Routes Active',
        metric: '4 of 6 neighborhood trips done today',
        badge: '<span class="bl-badge bl-badge-success">On track</span>',
        done: true,
        tab: 'routes'
      },
      {
        id: 'post-today',
        lottie: cvState.nextPostApproved ? '07-Toppy-success' : '12-Toppy-needs-attention',
        title: cvState.nextPostApproved ? 'Google Post Approved' : 'Approve Next Post',
        metric: cvState.nextPostApproved ? 'Scheduled for Google Maps & Search' : '1 draft waiting for your 1-click OK',
        badge: cvState.nextPostApproved ? '<span class="bl-badge bl-badge-success">Done</span>' : '<span class="bl-badge bl-badge-warn">Waiting</span>',
        done: cvState.nextPostApproved,
        tab: 'posts',
        quickApprove: !cvState.nextPostApproved
      }
    ];

    const weekWins = [
      {
        id: 'maps-week',
        lottie: '09-Toppy-top-3',
        title: 'Top 3 Map Rankings',
        metric: '+3 avg positions · 62% Top 3 coverage',
        badge: '<span class="bl-badge bl-badge-success">+3 rank</span>',
        done: true,
        tab: 'maps'
      },
      {
        id: 'reviews-week',
        lottie: '11-Toppy-new-review',
        title: '4 New 5★ Reviews',
        metric: '100% answered · holding 5.0★ rating',
        badge: '<span class="bl-badge bl-badge-success">100%</span>',
        done: true,
        tab: 'reviews'
      },
      {
        id: 'profile-week',
        lottie: '13-Toppy-report-ready',
        title: `Profile Score +${client.profileScore - client.profilePrevScore} pts`,
        metric: `Climbed ${client.profilePrevScore} → ${client.profileScore}/100 this month`,
        badge: '<span class="bl-badge bl-badge-success">Growing</span>',
        done: true,
        tab: 'profile'
      },
      {
        id: 'photos-week',
        lottie: photosUploaded > 0 ? '07-Toppy-success' : 'Toppy-cars-arrive',
        title: photosUploaded > 0 ? `${photosUploaded} Fresh Photo${photosUploaded > 1 ? 's' : ''} Sent` : '18 Local Trips Done',
        metric: photosUploaded > 0 ? 'Sent to agency review queue this week' : '100% on-schedule local engagement',
        badge: '<span class="bl-badge bl-badge-success">Active</span>',
        done: true,
        tab: photosUploaded > 0 ? 'photos' : 'routes'
      }
    ];

    const activeWins = isToday ? todayWins : weekWins;
    const doneWinsCount = activeWins.filter(w => w.done).length;
    const totalWinsCount = activeWins.length;
    const progressPct = Math.round((doneWinsCount / totalWinsCount) * 100);
    const allDone = doneWinsCount === totalWinsCount;

    const kpis = [
      { label: 'Google Rating', val: `${client.rating} ★`, sub: `${client.reviewsTotal} total reviews · 100% answered`, tab: 'reviews', tone: 'var(--bl-amber-500)' },
      { label: 'Avg Map Rank', val: '#5.3', sub: '97% visibility across 7×15km grid', tab: 'maps', tone: 'var(--bl-green-600)' },
      { label: 'Profile Score', val: `${client.profileScore}/100`, sub: `+${client.profileScore - client.profilePrevScore} pts this month`, tab: 'profile', tone: 'var(--bl-purple-500)' },
      { label: 'Next Google Post', val: cvState.nextPostApproved ? 'Approved' : 'Waiting', sub: cvState.postsFreq || 'Once a week', tab: 'posts', tone: 'var(--bl-blue-500)' }
    ];

    const attentionItems = [
      {
        title: cvState.nextPostApproved ? 'Next Google post is approved & scheduled' : 'Confirm your next scheduled Google post',
        sub: cvState.nextPostApproved ? 'Scheduled for automatic publishing on Google Business Profile.' : 'One quick review before it goes live to Google Maps & Search.',
        btn: cvState.nextPostApproved ? 'View post' : 'Review post',
        tab: 'posts',
        quickApprove: !cvState.nextPostApproved,
        badge: cvState.nextPostApproved ? '<span class="bl-badge bl-badge-success">Approved</span>' : '<span class="bl-badge bl-badge-warn">1 waiting</span>'
      },
      {
        title: 'Share fresh job-site photos with your team',
        sub: 'Upload photos directly here — nothing goes to Google until your agency team approves and schedules it.',
        btn: 'Upload photos',
        tab: 'photos',
        badge: `<span class="bl-badge bl-badge-info">${10 + photosUploaded} in queue</span>`
      },
      {
        title: 'Check Map rankings & AI Readiness',
        sub: 'See how customers find you across local neighborhoods and AI search engines.',
        btn: 'Open Map rankings',
        tab: 'maps',
        badge: '<span class="bl-badge bl-badge-tint">Live grid</span>'
      }
    ];

    return `
      <div class="stack-md">
        <section class="cv-home-welcome">
          <div class="stack-md" style="gap: 8px;">
            <div class="bl-eyebrow">CLIENT COMMAND CENTER</div>
            <h2 class="bl-h2" style="font-size: 22px;">
              ${allDone && isToday ? `All daily wins complete for <strong>${client.shortName}</strong>!` : `Everything looks steady for <strong>${client.shortName}</strong>`}
            </h2>
            <p class="bl-body-sm" style="max-width: 540px;">
              Your Google Business Profile is holding a <strong>${client.rating}★</strong> rating with 100% review replies. Track your daily &amp; weekly wins below, or jump straight into an action.
            </p>
            <div class="row-wrap" style="gap: 8px; margin-top: 4px;">
              ${!cvState.nextPostApproved ? `<button type="button" class="bl-btn bl-btn-primary bl-btn-sm" data-cv-quick-approve="1">Approve next post (1-click)</button>` : ''}
              <button type="button" class="bl-btn ${cvState.nextPostApproved ? 'bl-btn-primary' : 'bl-btn-outline'} bl-btn-sm" data-cv-switchtab="photos">+ Upload photos</button>
              <button type="button" class="bl-btn bl-btn-outline bl-btn-sm" data-cv-switchtab="maps">View Map rankings</button>
            </div>
          </div>
          <div style="display: flex; align-items: center; justify-content: center;">
            <div data-lottie="${allDone && isToday ? '07-Toppy-success' : 'Toppy-hello'}" style="width: 132px; height: 132px;"></div>
          </div>
        </section>

        <!-- Interactive Daily & Weekly Achievements Hub -->
        <section class="cv-achievements-card" aria-label="Your Achievements">
          <div class="cv-ach-header">
            <div class="row-wrap" style="gap: 10px;">
              <strong style="font-size: 15.5px;">Your Achievements</strong>
              <span class="cv-streak-pill">&#128293; 6-day momentum streak</span>
            </div>
            <div class="bl-segmented" role="tablist" aria-label="Achievement timeframe">
              <button type="button" class="bl-segmented-btn ${isToday ? 'is-active' : ''}" data-cv-ach-period="today" style="padding: 5px 12px; font-size: 12px;">Today</button>
              <button type="button" class="bl-segmented-btn ${!isToday ? 'is-active' : ''}" data-cv-ach-period="week" style="padding: 5px 12px; font-size: 12px;">This Week</button>
            </div>
          </div>

          <div class="cv-ach-hero">
            <div class="cv-ach-lottie-box">
              <div data-lottie="${isToday ? (allDone ? '07-Toppy-success' : '11-Toppy-new-review') : '09-Toppy-top-3'}" style="width: 76px; height: 76px;"></div>
            </div>
            <div class="cv-ach-progress-wrap">
              <div class="row-between" style="gap: 8px; flex-wrap: wrap;">
                <strong style="font-size: 14px;">
                  ${isToday
                    ? (allDone ? 'Today’s checklist is 100% complete!' : `${doneWinsCount} of ${totalWinsCount} daily wins achieved`)
                    : `${doneWinsCount} of ${totalWinsCount} weekly milestones hit`}
                </strong>
                <span class="bl-body-sm" style="font-size: 12px; font-weight: 600; color: ${allDone ? 'var(--bl-green-600)' : 'var(--text-secondary)'};">${progressPct}%</span>
              </div>
              <div class="cv-ach-progress-track">
                <div class="cv-ach-progress-fill" style="width: ${progressPct}%;"></div>
              </div>
              <span class="bl-body-sm" style="font-size: 12px;">
                ${isToday
                  ? (allDone ? 'Toppy says: Awesome work today — your profile is working on autopilot.' : 'Approve your waiting Google post to hit 100% for today.')
                  : 'You climbed +3 spots in local Map rankings and kept a 100% review reply rate this week.'}
              </span>
            </div>
            <button type="button" class="bl-btn bl-btn-outline bl-btn-sm" id="cv-btn-celebrate" style="font-size: 12px; white-space: nowrap;">
              ${allDone ? 'Replay win &#127881;' : 'Preview Toppy &#10024;'}
            </button>
          </div>

          <div class="cv-ach-grid ${!isToday ? 'is-4' : ''}">
            ${activeWins.map(w => `
              <div class="cv-ach-item ${w.done ? 'is-done' : 'is-pending'}" ${w.quickApprove ? 'data-cv-quick-approve="1"' : `data-cv-switchtab="${w.tab}"`}>
                <div class="cv-ach-mini-lottie">
                  <div data-lottie="${w.lottie}" style="width: 52px; height: 52px;"></div>
                </div>
                <div class="stack-md" style="gap: 3px; flex: 1; min-width: 0;">
                  <div class="row-between" style="gap: 6px;">
                    <strong style="font-size: 13px; color: var(--text-primary);">${w.title}</strong>
                    ${w.badge}
                  </div>
                  <span class="bl-body-sm" style="font-size: 11.5px; line-height: 1.4;">${w.metric}</span>
                  ${w.quickApprove ? `<span style="font-size: 11.5px; font-weight: 600; color: var(--bl-purple-500); margin-top: 2px;">Click to approve now &rarr;</span>` : ''}
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="cv-kpi-grid">
          ${kpis.map(k => `
            <div class="cv-kpi-card" data-cv-switchtab="${k.tab}">
              <span class="bl-body-sm" style="font-size: 11.5px; font-weight: 600;">${k.label}</span>
              <strong style="font-size: 24px; letter-spacing: -0.02em; color: ${k.tone};">${k.val}</strong>
              <span class="bl-body-sm" style="font-size: 11.5px;">${k.sub}</span>
            </div>
          `).join('')}
        </section>

        <section class="cv-attention-card">
          <div class="row-between">
            <strong style="font-size: 14.5px;">Quick actions</strong>
            <span class="bl-body-sm" style="font-size: 12px;">Simple steps to keep your profile growing</span>
          </div>
          <div class="stack-md" style="gap: 8px;">
            ${attentionItems.map(item => `
              <div class="cv-attention-row">
                <div class="stack-md" style="gap: 3px;">
                  <div class="row-wrap" style="gap: 8px;">
                    <strong style="font-size: 13.5px;">${item.title}</strong>
                    ${item.badge}
                  </div>
                  <span class="bl-body-sm" style="font-size: 12px;">${item.sub}</span>
                </div>
                <div class="row-wrap" style="gap: 6px;">
                  ${item.quickApprove ? `<button type="button" class="bl-btn bl-btn-primary bl-btn-sm" data-cv-quick-approve="1">Approve now</button>` : ''}
                  <button type="button" class="bl-btn bl-btn-outline bl-btn-sm" data-cv-switchtab="${item.tab}">${item.btn}</button>
                </div>
              </div>
            `).join('')}
          </div>
        </section>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     MAIN CLIENT VIEW RENDERER
     ------------------------------------------------------------------------ */
  function mountClientLotties(scope) {
    if (window.blMountLotties) {
      window.blMountLotties(scope);
      return;
    }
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
  }

  let celebrationTimer = null;
  function showToppyCelebration(lottieName, title, subtitle) {
    let toast = document.getElementById('cv-celebration-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'cv-celebration-toast';
      toast.className = 'cv-celebration-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.innerHTML = `
      <div class="cv-celebration-lottie">
        <div data-lottie="${lottieName}" style="width: 62px; height: 62px;"></div>
      </div>
      <div class="stack-md" style="gap: 2px; flex: 1; min-width: 0;">
        <strong style="font-size: 13.5px; color: var(--text-primary);">${title}</strong>
        <span class="bl-body-sm" style="font-size: 12px; line-height: 1.35;">${subtitle}</span>
      </div>
      <button type="button" class="cv-celebration-close" aria-label="Dismiss">&times;</button>
    `;
    const closeBtn = toast.querySelector('.cv-celebration-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => toast.classList.remove('is-visible'));
    }
    mountClientLotties(toast);
    requestAnimationFrame(() => toast.classList.add('is-visible'));
    clearTimeout(celebrationTimer);
    celebrationTimer = setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 4200);
  }

  function getVisibleTabs() {
    let pagesConfig = (window.BL_PAGES_CORE && window.BL_PAGES_CORE.getClientPages)
      ? window.BL_PAGES_CORE.getClientPages()
      : null;
    if (!pagesConfig) {
      try {
        const stored = localStorage.getItem('bl_cp_pages');
        if (stored) pagesConfig = JSON.parse(stored);
      } catch (_) {}
    }

    const allTabs = [
      { id: 'home', label: 'Home', pageKey: 'Home', icon: 'dashboard' },
      { id: 'progress', label: 'Progress', pageKey: 'Progress', icon: 'traffic' },
      { id: 'reviews', label: 'Reviews', pageKey: 'Reviews', icon: 'star', pill: '5.0★' },
      { id: 'posts', label: 'Google posts', pageKey: 'Google posts', icon: 'scheduler' },
      { id: 'maps', label: 'Map rankings', pageKey: 'Map rankings', icon: 'presence' },
      { id: 'ai-visibility', label: 'AI Visibility', pageKey: 'AI Visibility', icon: 'sparkles' },
      { id: 'ai-readiness', label: 'AI Readiness', pageKey: 'AI Readiness', icon: 'scan' },
      { id: 'routes', label: 'Local Engagement', pageKey: 'Local Engagement', icon: 'traffic' },
      { id: 'photos', label: 'Photos', pageKey: 'Photos', icon: 'upload', pill: '10' },
      { id: 'profile', label: 'Profile', pageKey: 'Profile', icon: 'building' }
    ];

    if (!pagesConfig) {
      return allTabs.filter(t => t.id !== 'progress' && t.id !== 'ai-visibility');
    }
    const enabled = allTabs.filter(t => t.id === 'home' || pagesConfig[t.pageKey] !== false);
    return enabled.length ? enabled : allTabs;
  }

  function openOptions(opts) {
    if (!opts) return;
    if (opts.clientId && CLIENT_PROFILES[opts.clientId]) {
      cvState.clientId = opts.clientId;
      const c = CLIENT_PROFILES[opts.clientId];
      cvState.replySignOff = c.signOffDefault;
      cvState.replyBizName = c.bizSignDefault;
      cvState.postsTopics = c.topicsDefault;
    }
    if (opts.tab) cvState.activeTab = opts.tab;
    if (typeof opts.readOnly === 'boolean') cvState.readOnlyPreview = opts.readOnly;
  }

  function render(root, ctx, opts) {
    openOptions(opts);
    const client = CLIENT_PROFILES[cvState.clientId] || CLIENT_PROFILES.certified;
    if (ctx && ctx.setTopbar) ctx.setTopbar(`Client View · ${client.shortName}`);
    document.title = `${client.gbpName} — BridgeLocal Client Portal`;

    const tabs = getVisibleTabs();
    if (!tabs.some(t => t.id === cvState.activeTab)) {
      cvState.activeTab = tabs[0].id;
    }

    // Update standalone top mode pill & user chip on client.html
    const topPreviewBar = document.getElementById('cp-preview-bar');
    if (topPreviewBar) {
      topPreviewBar.className = 'cp-mode-pill' + (cvState.readOnlyPreview ? '' : ' is-live-client');
      topPreviewBar.innerHTML = `
        <span>${cvState.readOnlyPreview ? 'Read-only preview' : 'Client mode'}</span>
        <button type="button" class="cp-preview-mode-btn" id="cv-btn-toggle-mode">
          ${cvState.readOnlyPreview ? 'Simulate login' : 'Exit login'}
        </button>
      `;
    }
    const avatarEl = document.getElementById('cp-user-avatar');
    const nameEl = document.getElementById('cp-user-name');
    if (avatarEl) avatarEl.textContent = client.shortName.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
    if (nameEl) nameEl.textContent = client.shortName;

    let tabContentHtml = '';
    if (cvState.activeTab === 'home') tabContentHtml = renderTabHome(client);
    else if (cvState.activeTab === 'reviews') tabContentHtml = renderTabReviews(client);
    else if (cvState.activeTab === 'posts') tabContentHtml = renderTabPosts(client);
    else if (cvState.activeTab === 'maps') tabContentHtml = renderTabMaps(client);
    else if (cvState.activeTab === 'ai-readiness') tabContentHtml = renderTabAiReadiness(client);
    else if (cvState.activeTab === 'routes') tabContentHtml = renderTabRoutes(client);
    else if (cvState.activeTab === 'photos') tabContentHtml = renderTabPhotos(client);
    else if (cvState.activeTab === 'profile') tabContentHtml = renderTabProfile(client);
    else if (cvState.activeTab === 'progress') tabContentHtml = renderTabProgress(client);
    else if (cvState.activeTab === 'ai-visibility') tabContentHtml = renderTabAiVisibility(client);

    const isStandalone = !!document.getElementById('client-root');

    const heroHtml = `
      <section class="cv-hero-card">
        <div style="max-width: 640px;">
          <div class="cv-hero-eyebrow">${client.eyebrow}</div>
          <h1 class="cv-hero-title">${client.gbpName}</h1>
          <div class="cv-hero-sub">${client.category} &middot; ${client.address}</div>
          <a class="cv-hero-maplink" href="${client.mapsUrl}" target="_blank" rel="noopener noreferrer">
            View on Google Maps &nearr;
          </a>
        </div>

        <div class="cv-hero-stats">
          <div class="cv-hero-stat">
            <div class="cv-hero-stat-val">${client.rating}<span class="cv-hero-stat-star">&#9733;</span></div>
            <div class="cv-hero-stat-lbl">${client.reviewsTotal} reviews</div>
          </div>
          <div class="cv-hero-stat">
            <div class="cv-hero-stat-val">${client.profileScore}<span style="font-size:16px;opacity:0.65;font-weight:600;">/100</span></div>
            <div class="cv-hero-stat-lbl">profile score</div>
          </div>
        </div>
      </section>
    `;

    if (isStandalone) {
      root.innerHTML = `
        <div class="cv-platform-grid">
          <aside class="cv-sidebar" aria-label="Client Navigation">
            <nav class="cv-sidebar-card" role="tablist" aria-label="Client Portal Sections">
              ${tabs.map(t => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${cvState.activeTab === t.id}"
                  class="cv-nav-item ${cvState.activeTab === t.id ? 'is-active' : ''}"
                  data-cv-tab="${t.id}"
                >
                  <span class="cv-nav-item-left">
                    ${window.blIcon(t.icon || 'grid', 15)}
                    <span>${t.label}</span>
                  </span>
                  ${t.pill ? `<span class="cv-nav-pill">${t.pill}</span>` : ''}
                </button>
              `).join('')}
            </nav>

            ${(() => {
              const toppy = getToppyAssistantState(client);
              return `
                <div class="cv-toppy-card">
                  <div style="display: flex; align-items: center; gap: 10px;">
                    <div data-lottie="${toppy.lottie}" style="width: 56px; height: 56px; flex-shrink: 0;"></div>
                    <div class="stack-md" style="gap: 2px;">
                      <strong style="font-size: 12.5px;">${toppy.title}</strong>
                      <span class="bl-body-sm" style="font-size: 11px;">${toppy.status}</span>
                    </div>
                  </div>
                  <p class="bl-body-sm" style="font-size: 11.5px; margin: 0;">
                    ${toppy.message}
                  </p>
                </div>
              `;
            })()}
          </aside>

          <div class="cv-main-col">
            ${heroHtml}
            ${cvState.activeTab === 'profile' ? `
              <div class="row-between">
                <strong style="font-size: 14px;">Business Profile Details</strong>
                <button type="button" class="bl-btn bl-btn-outline bl-btn-sm" id="cv-btn-profile-refresh" style="height: 30px; font-size: 12px;">
                  ${window.blIcon('refresh', 13)} Refresh
                </button>
              </div>
            ` : ''}
            <section id="cv-tab-panel">
              ${tabContentHtml}
            </section>
          </div>
        </div>
      `;
    } else {
      root.innerHTML = `
        <div class="cv-shell">
          ${heroHtml}
          <div class="cv-tabbar-wrap">
            <nav class="cv-tablist" role="tablist" aria-label="Client Portal Sections">
              ${tabs.map(t => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${cvState.activeTab === t.id}"
                  class="cv-tab-btn ${cvState.activeTab === t.id ? 'is-active' : ''}"
                  data-cv-tab="${t.id}"
                >${t.label}</button>
              `).join('')}
            </nav>
            ${cvState.activeTab === 'profile' ? `
              <button type="button" class="bl-btn bl-btn-outline bl-btn-sm" id="cv-btn-profile-refresh" style="height: 30px; font-size: 12px; margin-bottom: 6px;">
                ${window.blIcon('refresh', 13)} Refresh
              </button>
            ` : ''}
          </div>
          <section id="cv-tab-panel">
            ${tabContentHtml}
          </section>
        </div>
      `;
    }

    upgradeStandaloneSelects(root);
    mountClientLotties(root);
    bindEvents(root, ctx, client);
  }

  function bindEvents(root, ctx, client) {
    const rerender = () => render(root, ctx);

    const modeBtn = document.getElementById('cv-btn-toggle-mode');
    if (modeBtn) {
      modeBtn.addEventListener('click', () => {
        cvState.readOnlyPreview = !cvState.readOnlyPreview;
        ctx.showToast(cvState.readOnlyPreview ? 'Read-only preview mode' : `Simulating ${client.shortName} login`);
        rerender();
      });
    }

    root.querySelectorAll('[data-cv-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        cvState.activeTab = btn.dataset.cvTab;
        if (history.replaceState) {
          history.replaceState(null, '', `#${cvState.activeTab}`);
        }
        rerender();
      });
    });

    root.querySelectorAll('[data-cv-switchtab]').forEach(btn => {
      btn.addEventListener('click', () => {
        cvState.activeTab = btn.dataset.cvSwitchtab;
        if (history.replaceState) {
          history.replaceState(null, '', `#${cvState.activeTab}`);
        }
        rerender();
      });
    });

    root.querySelectorAll('[data-cv-goto-admin]').forEach(btn => {
      btn.addEventListener('click', () => {
        const adminTab = btn.dataset.cvGotoAdmin;
        if (window.BL_PAGES_CORE && window.BL_PAGES_CORE.openClientAdminTab && window.BL_NAVIGATE) {
          window.BL_PAGES_CORE.openClientAdminTab(cvState.clientId, adminTab);
          window.BL_NAVIGATE('client-portal');
        } else {
          window.location.href = `index.html?page=client-portal&client=${encodeURIComponent(cvState.clientId)}&adminTab=${encodeURIComponent(adminTab)}`;
        }
      });
    });

    // Reviews Tab bindings
    const autoReplyToggle = document.getElementById('cv-toggle-autoreply');
    if (autoReplyToggle) {
      autoReplyToggle.addEventListener('click', () => {
        if (cvState.readOnlyPreview) {
          ctx.showToast('Preview is read-only — toggle "Simulate Client Login" or edit in Client Portal → Auto-replies');
          return;
        }
        cvState.replyAutoOn = !cvState.replyAutoOn;
        ctx.showToast(`Automatic replies ${cvState.replyAutoOn ? 'enabled' : 'paused'}`);
        rerender();
      });
    }

    const replySettingsBtn = document.getElementById('cv-btn-reply-settings');
    if (replySettingsBtn) {
      replySettingsBtn.addEventListener('click', () => {
        cvState.replySettingsOpen = !cvState.replySettingsOpen;
        rerender();
      });
    }

    const replyHistBtn = document.getElementById('cv-btn-reply-history');
    if (replyHistBtn) {
      replyHistBtn.addEventListener('click', () => {
        cvState.replyHistoryOpen = !cvState.replyHistoryOpen;
        rerender();
      });
    }

    root.querySelectorAll('[data-cv-stars-rule]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (cvState.readOnlyPreview) {
          ctx.showToast('Read-only in preview mode');
          return;
        }
        cvState.replyStarsRule = btn.dataset.cvStarsRule;
        rerender();
      });
    });

    const toneSel = document.getElementById('cv-reply-tone');
    if (toneSel) toneSel.addEventListener('change', e => { cvState.replyTone = e.target.value; rerender(); });
    const signInput = document.getElementById('cv-reply-signoff');
    if (signInput) signInput.addEventListener('input', e => { cvState.replySignOff = e.target.value; });
    const bizInput = document.getElementById('cv-reply-bizname');
    if (bizInput) bizInput.addEventListener('input', e => { cvState.replyBizName = e.target.value; });

    root.querySelectorAll('[data-cv-revfilter]').forEach(btn => {
      btn.addEventListener('click', () => {
        cvState.reviewFilter = btn.dataset.cvRevfilter;
        rerender();
      });
    });

    const revSearch = document.getElementById('cv-review-search');
    if (revSearch) {
      revSearch.addEventListener('input', e => {
        cvState.reviewSearch = e.target.value;
        rerender();
        const el = document.getElementById('cv-review-search');
        if (el) {
          el.focus();
          el.setSelectionRange(el.value.length, el.value.length);
        }
      });
    }

    const moreRevBtn = document.getElementById('cv-btn-more-reviews');
    if (moreRevBtn) {
      moreRevBtn.addEventListener('click', () => {
        cvState.reviewsShowCount = REVIEWS_DATA.length;
        rerender();
      });
    }

    // Google Posts Tab bindings
    const autoPostsToggle = document.getElementById('cv-toggle-autoposts');
    if (autoPostsToggle) {
      autoPostsToggle.addEventListener('click', () => {
        if (cvState.readOnlyPreview) {
          ctx.showToast('Preview is read-only — toggle "Simulate Client Login" or edit in Client Portal → Auto-posts');
          return;
        }
        cvState.postsAutoOn = !cvState.postsAutoOn;
        ctx.showToast(`Automatic Google posts ${cvState.postsAutoOn ? 'enabled' : 'paused'}`);
        rerender();
      });
    }

    root.querySelectorAll('[data-cv-postmode]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (cvState.readOnlyPreview) {
          ctx.showToast('Preview is read-only');
          return;
        }
        cvState.postsMode = btn.dataset.cvPostmode;
        rerender();
      });
    });

    const photoChk = document.getElementById('cv-posts-photo-chk');
    if (photoChk) photoChk.addEventListener('change', e => { cvState.postsWithPhoto = e.target.checked; });

    const nextPostTa = document.getElementById('cv-next-post-text');
    if (nextPostTa) {
      nextPostTa.addEventListener('input', e => {
        cvState.nextPostDraft = e.target.value;
        const cnt = document.getElementById('cv-post-charcount');
        if (cnt) cnt.textContent = `${cvState.nextPostDraft.length}/1500`;
      });
    }

    const rewriteBtn = document.getElementById('cv-btn-rewrite-post');
    if (rewriteBtn) {
      rewriteBtn.addEventListener('click', () => {
        cvState.nextPostApproved = false;
        cvState.nextPostDraft = 'Need 24/7 ULC-certified fire alarm monitoring in Calgary? Certified Alarms & Surveillance keeps commercial buildings code-compliant and protected around the clock with rapid local technician support. Request a system check today!';
        ctx.showToast('Generated new Google post draft');
        rerender();
      });
    }

    const pubBtn = document.getElementById('cv-btn-publish-post');
    if (pubBtn) {
      pubBtn.addEventListener('click', () => {
        cvState.nextPostApproved = true;
        showToppyCelebration('07-Toppy-success', 'Google post approved!', 'Scheduled for automatic publishing. +1 Daily Win!');
        rerender();
      });
    }

    // Home Achievements & Quick Approve bindings
    root.querySelectorAll('[data-cv-ach-period]').forEach(btn => {
      btn.addEventListener('click', () => {
        cvState.achievementPeriod = btn.dataset.cvAchPeriod;
        rerender();
      });
    });

    root.querySelectorAll('[data-cv-quick-approve]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        if (cvState.readOnlyPreview) {
          cvState.readOnlyPreview = false;
        }
        cvState.nextPostApproved = true;
        showToppyCelebration('07-Toppy-success', 'Daily Win Unlocked!', 'Your next Google post is approved & scheduled.');
        rerender();
      });
    });

    const celebrateBtn = document.getElementById('cv-btn-celebrate');
    if (celebrateBtn) {
      celebrateBtn.addEventListener('click', () => {
        const isToday = cvState.achievementPeriod !== 'week';
        if (isToday) {
          showToppyCelebration(
            cvState.nextPostApproved ? '07-Toppy-success' : '11-Toppy-new-review',
            cvState.nextPostApproved ? 'Today’s Checklist Complete!' : '6-Day Momentum Streak!',
            cvState.nextPostApproved
              ? 'All daily wins are done — your profile is growing on autopilot.'
              : '1 new 5★ review answered & 4 local trips completed today!'
          );
        } else {
          showToppyCelebration(
            '09-Toppy-top-3',
            'Top 3 Weekly Momentum!',
            '+3 avg Map positions and 100% review reply rate this week.'
          );
        }
      });
    }

    // Map Rankings Tab bindings
    const scanDateSel = document.getElementById('cv-scan-date-sel');
    if (scanDateSel) {
      scanDateSel.addEventListener('change', e => {
        cvState.scanDate = e.target.value;
        rerender();
      });
    }

    root.querySelectorAll('[data-cv-kw]').forEach(btn => {
      btn.addEventListener('click', () => {
        cvState.activeKwIdx = Number(btn.dataset.cvKw);
        rerender();
      });
    });

    const compToggle = document.getElementById('cv-btn-compare-toggle');
    if (compToggle) {
      compToggle.addEventListener('click', () => {
        cvState.compareOn = !cvState.compareOn;
        rerender();
      });
    }

    const compRowsBtn = document.getElementById('cv-btn-toggle-comprows');
    if (compRowsBtn) {
      compRowsBtn.addEventListener('click', () => {
        cvState.showAllCompareRows = !cvState.showAllCompareRows;
        rerender();
      });
    }

    root.querySelectorAll('[data-cv-zoom]').forEach(btn => {
      btn.addEventListener('click', () => {
        const dir = btn.dataset.cvZoom;
        cvState.mapZoom = dir === 'in'
          ? Math.min(1.45, +(cvState.mapZoom + 0.15).toFixed(2))
          : Math.max(0.85, +(cvState.mapZoom - 0.15).toFixed(2));
        rerender();
      });
    });

    // AI Readiness Tab bindings
    const aiChecksBtn = document.getElementById('cv-btn-toggle-aichecks');
    if (aiChecksBtn) {
      aiChecksBtn.addEventListener('click', () => {
        cvState.showAllAiChecks = !cvState.showAllAiChecks;
        rerender();
      });
    }

    // Local Engagement Tab bindings
    root.querySelectorAll('[data-cv-copy-loc]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const loc = btn.dataset.cvCopyLoc;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(loc).catch(() => {});
        }
        ctx.showToast(`Copied "${loc}"`);
      });
    });

    root.querySelectorAll('[data-cv-route-detail]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const idx = Number(btn.dataset.cvRouteDetail);
        cvState.expandedRouteIdx = cvState.expandedRouteIdx === idx ? -1 : idx;
        rerender();
      });
    });

    root.querySelectorAll('[data-cv-route-row]').forEach(row => {
      row.addEventListener('click', () => {
        const idx = Number(row.dataset.cvRouteRow);
        cvState.expandedRouteIdx = cvState.expandedRouteIdx === idx ? -1 : idx;
        rerender();
      });
    });

    // Photos Tab bindings
    const simUploadBtn = document.getElementById('cv-btn-simulate-upload-mode');
    if (simUploadBtn) {
      simUploadBtn.addEventListener('click', () => {
        cvState.readOnlyPreview = false;
        ctx.showToast(`Switched to ${client.shortName} login — photo upload enabled`);
        rerender();
      });
    }

    const addPhotoBtn = document.getElementById('cv-btn-add-photo');
    if (addPhotoBtn) {
      addPhotoBtn.addEventListener('click', () => {
        const idx = cvState.extraUploadedPhotos.length + 1;
        cvState.extraUploadedPhotos.unshift({
          file: `Calgary-Install-${idx}.jpg`,
          img: 'assets/cover-windows.jpg',
          time: 'Just now'
        });
        showToppyCelebration('05-Toppy-got-it', 'Photo sent to your team!', 'Your agency will optimize and schedule it soon.');
        rerender();
      });
    }

    // Profile Tab Refresh binding
    const profRefreshBtn = document.getElementById('cv-btn-profile-refresh');
    if (profRefreshBtn) {
      profRefreshBtn.addEventListener('click', () => {
        ctx.showToast(`Refreshed Google Business Profile score (${client.profileScore}/100)`);
      });
    }

    // Generic data-toast bindings
    root.querySelectorAll('[data-toast]').forEach(el => {
      el.addEventListener('click', () => ctx.showToast(el.dataset.toast));
    });
  }

  // Standalone <select class="bl-select"> upgrader when running on client.html without app.js
  function upgradeStandaloneSelects(scope) {
    if (window.BL_NAVIGATE) return; // app.js MutationObserver handles it
    (scope || document).querySelectorAll('select.bl-select').forEach(sel => {
      if (sel.dataset.blUpgraded || sel.disabled) return;
      sel.dataset.blUpgraded = '1';
      sel.style.display = 'none';

      const dd = document.createElement('div');
      dd.className = 'bl-dropdown';
      if (sel.style.width === '100%') dd.style.width = '100%';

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
          dd.classList.remove('is-open');
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        });
        menu.appendChild(item);
      });

      trig.addEventListener('click', e => {
        e.stopPropagation();
        const wasOpen = dd.classList.contains('is-open');
        document.querySelectorAll('.bl-dropdown').forEach(d => d.classList.remove('is-open'));
        if (!wasOpen) dd.classList.add('is-open');
      });

      dd.appendChild(trig);
      dd.appendChild(menu);
      sel.parentNode.insertBefore(dd, sel.nextSibling);
    });
  }

  // Auto-boot when opened on standalone client.html
  (function initStandalonePage() {
    const standaloneRoot = document.getElementById('client-root');
    if (!standaloneRoot) return;

    document.addEventListener('click', () => {
      document.querySelectorAll('.bl-dropdown').forEach(d => d.classList.remove('is-open'));
    });

    let toastTimer = null;
    function showToast(msg) {
      const el = document.getElementById('app-toast');
      if (!el) return;
      el.textContent = msg;
      el.classList.add('is-visible');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.classList.remove('is-visible'), 2600);
    }

    const themeBtn = document.getElementById('cp-btn-theme');
    if (themeBtn) {
      themeBtn.innerHTML = window.blIcon('moon', 15);
      themeBtn.addEventListener('click', () => {
        const cur = document.documentElement.getAttribute('data-theme') || 'light';
        const next = cur === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', next);
        themeBtn.innerHTML = window.blIcon(next === 'dark' ? 'sun' : 'moon', 15);
      });
    }

    const params = new URLSearchParams(window.location.search);
    const previewParam = params.get('preview');
    const modeParam = params.get('mode');
    const hashTab = (window.location.hash || '').replace(/^#/, '');
    const validTabs = ['home', 'reviews', 'posts', 'maps', 'ai-readiness', 'routes', 'photos', 'profile', 'progress', 'ai-visibility'];

    const standaloneCtx = {
      setTopbar: () => {},
      showToast
    };

    const quickUploadBtn = document.getElementById('cp-btn-quick-upload');
    if (quickUploadBtn) {
      quickUploadBtn.addEventListener('click', () => {
        cvState.activeTab = 'photos';
        if (history.replaceState) history.replaceState(null, '', '#photos');
        render(standaloneRoot, standaloneCtx);
      });
    }

    render(standaloneRoot, standaloneCtx, {
      clientId: previewParam === '4' ? 'trademark' : 'certified',
      tab: validTabs.includes(hashTab) ? hashTab : (params.get('tab') || 'home'),
      readOnly: modeParam === 'client' ? false : true
    });

    window.addEventListener('hashchange', () => {
      const h = (window.location.hash || '').replace(/^#/, '');
      if (validTabs.includes(h) && h !== cvState.activeTab) {
        render(standaloneRoot, standaloneCtx, { tab: h });
      }
    });
  })();

  return {
    render,
    openOptions
  };
})();
