/* ==========================================================================
   BridgeLocal Task Tracker — Data Store & Configuration
   ========================================================================== */
window.BL_TT_DATA = (function () {
  const members = {
    HK: { id: 'HK', name: 'Anna Holy', initials: 'HK', color: '#8B5CF6', team: 'Design', email: 'holy@kobzza.com' },
    AK: { id: 'AK', name: 'Anna Katrusha', initials: 'AK', color: '#34C77B', team: 'SEO', email: 'anna.k@kobzza.com' },
    MH: { id: 'MH', name: 'Maksym Hanhalo', initials: 'MH', color: '#F59E0B', team: 'SEO', email: 'maksym@kobzza.com' },
    KV: { id: 'KV', name: 'Karina Vivchar', initials: 'KV', color: '#EC4899', team: 'SEO', email: 'karina@kobzza.com' },
    BN: { id: 'BN', name: 'Bohdana Nosenok', initials: 'BN', color: '#F59E0B', team: 'SEO', email: 'bohdana@kobzza.com' },
    I:  { id: 'I',  name: 'Illya', initials: 'I', color: '#8B5CF6', team: 'SEO', email: 'illya@kobzza.com' },
    J:  { id: 'J',  name: 'Juli', initials: 'J', color: '#3B82F6', team: 'Design', email: 'juli@kobzza.com' },
    V:  { id: 'V',  name: 'Victoria', initials: 'V', color: '#EC4899', team: 'Design', email: 'victoria@kobzza.com' },
    K:  { id: 'K',  name: 'Kirill', initials: 'K', color: '#F59E0B', team: 'Development', email: 'kir@kobzza.com' },
    B:  { id: 'B',  name: 'Bogdan', initials: 'B', color: '#8B5CF6', team: 'Development', email: 'bogdan@kobzza.com' },
    M:  { id: 'M',  name: 'Micheal', initials: 'M', color: '#34C77B', team: 'Development', email: 'micheal@kobzza.com' },
    R:  { id: 'R',  name: 'Roman', initials: 'R', color: '#3B82F6', team: 'Bridge Local', email: 'devkobzza@gmail.com' },
    MA: { id: 'MA', name: 'Mariah', initials: 'MA', color: '#34C77B', team: 'Manager', email: 'mariah@kobzza.com' }
  };

  const departments = [
    { id: 'projects', label: 'Projects', count: 65, dot: '#8B5CF6' },
    { id: 'design', label: 'Design', count: 40, dot: '#EC4899' },
    { id: 'development', label: 'Development', count: 40, dot: '#3B82F6' },
    { id: 'seo', label: 'SEO', count: 42, dot: '#34C77B' },
    { id: 'bridge-local', label: 'Bridge Local', count: 1, dot: '#8B5CF6' },
    { id: 'all-teams', label: 'All teams', count: 65, dot: '#8B5CF6' }
  ];

  const deptTracks = {
    seo: [
      { id: 'GBP', label: 'GBP', dot: '#3b82f6', full: 'Google Business Profile' },
      { id: 'SEO', label: 'SEO', dot: '#16a34a', full: 'On-site SEO' },
      { id: 'Links', label: 'Links', dot: '#8b5cf6', full: 'Link building' },
      { id: 'Content', label: 'Content', dot: '#f59e0b', full: 'Content' },
      { id: 'AI SEO', label: 'AI SEO', dot: '#06b6d4', full: 'AI search & answer engines' }
    ],
    design: [
      { id: 'Tasks', label: 'Tasks', dot: '#d946ef', full: 'Design Tasks' },
      { id: 'Animation', label: 'Animation', dot: '#8b5cf6', full: 'Animation' }
    ],
    development: [
      { id: 'Tasks', label: 'Tasks', dot: '#0ea5e9', full: 'Development Tasks' },
      { id: 'Infra', label: 'Infra', dot: '#6366f1', full: 'Infrastructure' }
    ],
    'bridge-local': [
      { id: 'Tasks', label: 'Tasks', dot: '#2563eb', full: 'Product work' },
      { id: 'Bugs', label: 'Bugs', dot: '#ef4444', full: 'Broken, and who it is breaking for' }
    ]
  };

  const deptStatuses = {
    seo: [
      { id: 'todo', label: 'To do', badgeClass: 'is-todo' },
      { id: 'doing', label: 'In progress', badgeClass: 'is-doing' },
      { id: 'revision', label: 'Revision', badgeClass: 'is-revision' },
      { id: 'done', label: 'Complete', badgeClass: 'is-done' }
    ],
    design: [
      { id: 'todo', label: 'To do', badgeClass: 'is-todo' },
      { id: 'doing', label: 'In progress', badgeClass: 'is-doing' },
      { id: 'dev', label: 'In development', badgeClass: 'is-dev' },
      { id: 'revision', label: 'Revision', badgeClass: 'is-revision' },
      { id: 'done', label: 'Complete', badgeClass: 'is-done' }
    ],
    development: [
      { id: 'todo', label: 'To do', badgeClass: 'is-todo' },
      { id: 'doing', label: 'In progress', badgeClass: 'is-doing' },
      { id: 'revision', label: 'Revision', badgeClass: 'is-revision' },
      { id: 'done', label: 'Complete', badgeClass: 'is-done' }
    ],
    'bridge-local': [
      { id: 'todo', label: 'To do', badgeClass: 'is-todo' },
      { id: 'doing', label: 'In progress', badgeClass: 'is-doing' },
      { id: 'revision', label: 'Revision', badgeClass: 'is-revision' },
      { id: 'done', label: 'Complete', badgeClass: 'is-done' }
    ]
  };

  const checkpointTemplates = {
    seo: [
      { id: 'ga4', title: 'Google Analytics (GA4) connected', desc: 'Property ID & conversion events verified.' },
      { id: 'gsc', title: 'Google Search Console verified', desc: 'Domain property + sitemap submitted.' },
      { id: 'gbp', title: 'Google Business Profile access', desc: 'Manager access granted to agency account.' },
      { id: 'cms', title: 'CMS / Website admin access', desc: 'WordPress, Webflow, or Next.js repo access.' }
    ],
    design: [
      { id: 'brand', title: 'Brand guidelines', desc: 'Colors, typography, and tone of voice.' },
      { id: 'logo', title: 'Logo & source files', desc: 'SVG/Figma vector assets available.' },
      { id: 'figma', title: 'Figma access', desc: 'Shared team file & component library.' }
    ]
  };

  const projects = [
    {
      id: 'beyond-foam',
      name: 'Beyond Foam',
      color: '#ef4444',
      folder: 'Full',
      tier: 'FULL',
      leads: ['AK'],
      departments: ['seo'],
      doneCounts: { seo: 11 },
      totalCounts: { seo: 13 },
      ongoingCounts: { seo: { done: 0, total: 0 } }
    },
    {
      id: 'aquatech',
      name: 'AquaTech Waterproofing',
      color: '#f59e0b',
      folder: 'Full',
      tier: 'FULL',
      leads: ['AK'],
      departments: ['design', 'development', 'seo'],
      doneCounts: { seo: 62, design: 8, development: 14 },
      totalCounts: { seo: 69, design: 11, development: 19 },
      ongoingCounts: { seo: { done: 0, total: 1 } }
    },
    {
      id: 'beyond-roofing',
      name: 'Beyond Roofing',
      color: '#ef4444',
      folder: 'Full',
      tier: 'FULL',
      leads: ['AK'],
      departments: ['seo'],
      doneCounts: { seo: 8 },
      totalCounts: { seo: 9 },
      ongoingCounts: { seo: { done: 0, total: 0 } }
    },
    {
      id: 'maydone',
      name: 'Maydone',
      color: '#8b5cf6',
      folder: 'Full',
      tier: 'FULL',
      leads: ['BN', 'J'],
      departments: ['seo', 'development', 'design'],
      doneCounts: { seo: 33, design: 8, development: 10 },
      totalCounts: { seo: 38, design: 12, development: 10 },
      ongoingCounts: { seo: { done: 0, total: 0 } }
    },
    {
      id: 'my-city-group',
      name: 'My City Group',
      color: '#a855f7',
      folder: 'Full',
      tier: 'FULL',
      leads: ['BN'],
      departments: ['design', 'development', 'seo'],
      doneCounts: { seo: 3, design: 6, development: 4 },
      totalCounts: { seo: 6, design: 6, development: 5 },
      ongoingCounts: { seo: { done: 0, total: 0 } }
    },
    {
      id: 'general',
      name: 'General',
      color: '#ec4899',
      folder: 'Full',
      tier: 'FULL',
      leads: ['MH', 'AK'],
      departments: ['design', 'development', 'seo'],
      doneCounts: { seo: 41, design: 37, development: 20 },
      totalCounts: { seo: 57, design: 39, development: 23 },
      ongoingCounts: { seo: { done: 0, total: 0 }, design: { done: 2, total: 2 } }
    },
    {
      id: 'direct-waterproofing',
      name: 'Direct Waterproofing',
      color: '#ef4444',
      folder: 'Full',
      tier: 'FULL',
      leads: ['KV', 'AK'],
      departments: ['design', 'seo', 'development'],
      doneCounts: { seo: 28, design: 2, development: 5 },
      totalCounts: { seo: 37, design: 3, development: 7 },
      ongoingCounts: { seo: { done: 0, total: 0 } }
    },
    {
      id: 'classic-waterproofing',
      name: 'Classic Waterproofing',
      color: '#ec4899',
      folder: 'Full',
      tier: 'FULL',
      leads: ['KV'],
      departments: ['seo', 'development', 'design'],
      doneCounts: { seo: 32, design: 2, development: 4 },
      totalCounts: { seo: 36, design: 2, development: 5 },
      ongoingCounts: { seo: { done: 0, total: 0 } }
    },
    {
      id: 'tcim',
      name: 'TCIM',
      color: '#ef4444',
      folder: 'Full',
      tier: 'FULL',
      leads: ['J'],
      departments: ['design', 'development'],
      handover: { status: 'With Development · 11 лист. · kir@kobzza.com', target: 'development' },
      doneCounts: { design: 2, development: 4 },
      totalCounts: { design: 4, development: 5 },
      ongoingCounts: {}
    },
    {
      id: 'kobzza',
      name: 'Kobzza',
      color: '#2563eb',
      folder: 'Standard',
      tier: 'STANDARD',
      leads: ['HK', 'J'],
      departments: ['design', 'seo', 'development'],
      doneCounts: { design: 10, seo: 12, development: 8 },
      totalCounts: { design: 17, seo: 16, development: 12 },
      ongoingCounts: {}
    },
    {
      id: 'canadian-choice',
      name: 'Canadian Choice',
      color: '#3b82f6',
      folder: 'Full',
      tier: 'FULL',
      leads: ['MH', 'J'],
      departments: ['seo', 'design'],
      doneCounts: { seo: 18, design: 5 },
      totalCounts: { seo: 25, design: 5 },
      ongoingCounts: {}
    },
    {
      id: 'bridge-local',
      name: 'bridge local',
      color: '#6366f1',
      folder: 'Full',
      tier: 'FULL',
      leads: ['R'],
      departments: ['bridge-local'],
      doneCounts: { 'bridge-local': 22 },
      totalCounts: { 'bridge-local': 41 },
      ongoingCounts: {}
    }
  ];

  const tasks = [
    // Beyond Foam (SEO)
    { id: 't1', projectId: 'beyond-foam', dept: 'seo', track: 'GBP', status: 'todo', title: 'Build strategy', priority: 'low', assignees: [], overdue: '29d overdue', notes: 'Outline Q4 local GBP strategy & photo schedule.' },
    { id: 't2', projectId: 'beyond-foam', dept: 'seo', track: 'GBP', status: 'todo', title: 'GMB Product Photos', priority: 'none', assignees: ['MH'], overdue: '', notes: 'Upload 8 spray foam insulation photos to GBP.' },

    // AquaTech Waterproofing (SEO)
    { id: 't3', projectId: 'aquatech', dept: 'seo', track: 'Content', status: 'doing', title: 'Create featured images for blogs', priority: 'medium', assignees: ['AK'], overdue: '', notes: 'Batch of 4 featured images for November articles.' },
    { id: 't4', projectId: 'aquatech', dept: 'seo', track: 'SEO', status: 'revision', title: 'Run Screaming frog and fix all the technical issues', priority: 'high', assignees: ['KV'], overdue: '12d overdue', notes: 'Check canonical tags and 301 redirects.' },
    { id: 't5', projectId: 'aquatech', dept: 'seo', track: 'Content', status: 'todo', title: 'Add more case studies to pages that lack proof', priority: 'medium', assignees: ['KV'], overdue: '' },
    { id: 't6', projectId: 'aquatech', dept: 'seo', track: 'Content', status: 'todo', title: 'Created warranty page and Financing section', priority: 'low', assignees: ['AK'], overdue: '' },
    { id: 't7', projectId: 'aquatech', dept: 'seo', track: 'Content', status: 'todo', title: "Create new blogs based on Richelle's FAQ list", priority: 'low', assignees: ['KV'], overdue: '' },
    { id: 't8', projectId: 'aquatech', dept: 'seo', track: 'GBP', status: 'todo', title: 'Shady Reviews Aqua', priority: 'none', assignees: ['HK'], overdue: '' },
    { id: 't9', projectId: 'aquatech', dept: 'seo', track: 'Content', status: 'todo', title: 'Aquatech Waterproofing: blog articles Q4', priority: 'none', assignees: ['BN'], overdue: '' },

    // AquaTech Waterproofing (Design)
    { id: 't10', projectId: 'aquatech', dept: 'design', track: 'Tasks', status: 'dev', title: 'Create interactive map with service areas', priority: 'high', assignees: ['J'], overdue: '5d overdue' },
    { id: 't11', projectId: 'aquatech', dept: 'design', track: 'Tasks', status: 'dev', title: 'Instant Online Quote нова версія', priority: 'high', assignees: ['J'], overdue: '' },
    { id: 't12', projectId: 'aquatech', dept: 'design', track: 'Tasks', status: 'revision', title: 'Add a block with prices', priority: 'medium', assignees: ['J'], overdue: '' },

    // AquaTech Waterproofing (Development)
    { id: 't13', projectId: 'aquatech', dept: 'development', track: 'Tasks', status: 'revision', title: 'change 25 years of experience to 30', priority: 'medium', assignees: ['B'], overdue: '' },
    { id: 't14', projectId: 'aquatech', dept: 'development', track: 'Tasks', status: 'todo', title: 'Creat Online Estimage page', priority: 'medium', assignees: ['B'], overdue: '' },
    { id: 't15', projectId: 'aquatech', dept: 'development', track: 'Tasks', status: 'todo', title: 'Fix Sites', priority: 'low', assignees: ['B'], overdue: '' },
    { id: 't16', projectId: 'aquatech', dept: 'development', track: 'Tasks', status: 'todo', title: 'Category pagination shows one extra page', priority: 'low', assignees: ['B'], overdue: '' },

    // Beyond Roofing (SEO)
    { id: 't17', projectId: 'beyond-roofing', dept: 'seo', track: 'SEO', status: 'revision', title: 'Audit roofing service pages & internal linking', priority: 'high', assignees: ['KV', 'AK'], overdue: '28d overdue' },

    // TCIM (Design)
    { id: 't18', projectId: 'tcim', dept: 'design', track: 'Tasks', status: 'doing', title: 'Check a website for inaccuracies in the text and write a document.', priority: 'high', assignees: ['J'], overdue: '' },
    { id: 't19', projectId: 'tcim', dept: 'design', track: 'Tasks', status: 'dev', title: 'Website Redesign', priority: 'medium', assignees: ['J'], overdue: '', notes: 'Final Figma frames ready for Dev.', commentsCount: 1 },

    // Canadian Choice & Kobzza (My tasks for HK)
    { id: 't20', projectId: 'kobzza', dept: 'seo', track: 'Content', status: 'todo', title: 'Top Marketing Agencies to Know Before JobTread Connect 2027', priority: 'medium', assignees: ['HK'], overdue: '' },
    { id: 't21', projectId: 'canadian-choice', dept: 'seo', track: 'GBP', status: 'doing', title: 'add contact forms in landing Windows Replacement Calgary, springbank (GBP site)', priority: 'high', assignees: ['HK'], overdue: '' },
    { id: 't22', projectId: 'canadian-choice', dept: 'seo', track: 'GBP', status: 'revision', title: 'Windows Replacement Calgary (GBP site)', priority: 'medium', assignees: ['HK'], overdue: '' },
    { id: 't23', projectId: 'general', dept: 'seo', track: 'AI SEO', status: 'done', title: 'create a bot that will index listicle sites', priority: 'low', assignees: ['HK'], overdue: '' },

    // Bridge Local (Internal)
    { id: 't24', projectId: 'bridge-local', dept: 'bridge-local', track: 'Tasks', status: 'todo', title: 'projects reports', priority: 'medium', assignees: ['R'], overdue: '' },
    { id: 't25', projectId: 'bridge-local', dept: 'bridge-local', track: 'Tasks', status: 'doing', title: 'SETUP CRMBOOSTER ASAP', priority: 'urgent', assignees: ['R'], overdue: '23d overdue' },
    { id: 't26', projectId: 'bridge-local', dept: 'bridge-local', track: 'Tasks', status: 'doing', title: 'Create MCP for bridge local ( Long Task )', priority: 'high', assignees: ['R'], overdue: '18d overdue' },
    { id: 't27', projectId: 'bridge-local', dept: 'bridge-local', track: 'Tasks', status: 'revision', title: 'Add button to organic leads to explain', priority: 'medium', assignees: ['R'], overdue: '', addedBy: 'devkobzza@gmail.com', addedDate: '2 лист.' },
    { id: 't28', projectId: 'bridge-local', dept: 'bridge-local', track: 'Bugs', status: 'todo', title: 'fix grid map page bug with locations', priority: 'high', assignees: ['R'], overdue: '' }
  ];

  const ongoingTasks = [
    { id: 'og1', projectId: 'aquatech', dept: 'seo', track: 'GBP', title: 'Monthly GBP posts & Q&A check', cadence: 'Monthly', dueSince: '1 Dec', lastDone: '2 Nov', priority: 'medium', assignee: 'AK', doneThisPeriod: false },
    { id: 'og2', projectId: 'general', dept: 'design', track: 'Tasks', title: 'Weekly social banner pack', cadence: 'Weekly', dueSince: '14 Dec', lastDone: '14 Dec', priority: 'low', assignee: 'J', doneThisPeriod: true }
  ];

  const notes = [
    { id: 'n1', projectId: 'aquatech', dept: 'seo', title: 'Client Tone & Approved Claims', body: '- [x] Always mention 30 years experience\n- [ ] Avoid unverified discount percentages', author: 'devkobzza@gmail.com', updated: '9 лист.' },
    { id: 'n2', projectId: 'tcim', dept: 'design', title: 'Brand Font & Figma Link', body: 'Primary display font: Plus Jakarta Sans. Secondary: Inter.', author: 'juli@kobzza.com', updated: '11 лист.' }
  ];

  const checkpointsState = {
    'aquatech:seo': { ga4: 'Yes', gsc: 'Yes', gbp: 'Yes', cms: 'No' },
    'beyond-foam:seo': { ga4: 'Yes', gsc: 'Yes', gbp: 'No', cms: 'N/A' },
    'tcim:design': { brand: 'Yes', logo: 'Yes', figma: 'Yes' }
  };

  const archiveItems = [
    { id: 'ar1', projectId: 'aquatech', dept: 'seo', title: 'Submit updated XML sitemap to GSC', track: 'SEO', assignee: 'AK', completedAt: '18 Nov 2026', month: 'NOVEMBER 2026' },
    { id: 'ar2', projectId: 'aquatech', dept: 'seo', title: 'Optimize basement waterproofing H1s', track: 'Content', assignee: 'KV', completedAt: '27 Oct 2026', month: 'OCTOBER 2026' },
    { id: 'ar3', projectId: 'bridge-local', dept: 'bridge-local', title: 'Add dark theme toggle to Task Tracker', track: 'Tasks', assignee: 'R', completedAt: '12 Nov 2026', month: 'NOVEMBER 2026' }
  ];

  const incomingDev = [
    { id: 'inc1', projectId: 'canadian-choice', projectLabel: 'Flame and Faucet', color: '#F59E0B', title: 'Create 14 service pages', priority: 'medium', overdue: '', count: 0 },
    { id: 'inc2', projectId: 'aquatech', projectLabel: 'AquaTech Waterproofing', color: '#F59E0B', title: 'Instant Online Quote нова сторінка із фото', priority: 'high', overdue: '7d overdue', count: 1 },
    { id: 'inc3', projectId: 'aquatech', projectLabel: 'AquaTech Waterproofing', color: '#F59E0B', title: 'Create interactive map with pins design', priority: 'high', overdue: '16d overdue', count: 0 },
    { id: 'inc4', projectId: 'tcim', projectLabel: 'TCIM', color: '#EF4444', title: 'Website Redesign', priority: 'medium', overdue: '', count: 1 }
  ];

  const pickedUpDev = [
    { id: 'pk1', projectId: 'canadian-choice', projectLabel: 'Flame and Faucet', color: '#F59E0B', meta: 'Ready to build from Design by juli@kobzza.com · 10d ago · picked up by kir@kobzza.com', note: '' },
    { id: 'pk2', projectId: 'maydone', projectLabel: 'White Oak Dental', color: '#3B82F6', meta: 'Ready to build from Design by juli@kobzza.com · 15d ago · picked up by kir@kobzza.com', note: '' },
    { id: 'pk3', projectId: 'tcim', projectLabel: 'TCIM', color: '#EC4899', meta: 'Ready to build from Design by dir@kobzza.com · 11 лист. · picked up by kir@kobzza.com', note: 'Figma:\nhttps://www.figma.com/design/...\n\nCurrent site:\nhttps://trumpetcallinternationalministries.org/' },
    { id: 'pk4', projectId: 'kobzza', projectLabel: 'Kobzza', color: '#3B82F6', meta: 'Ready to build from Design by victoria@kobzza.com · 11 лист. · picked up by kir@kobzza.com', note: '' }
  ];

  const activityFeed = [
    { id: 'act1', group: 'TODAY', user: 'HK', email: 'holy@kobzza.com', board: 'seo', projectId: 'canadian-choice', action: 'changed status from "todo" to "doing"', taskId: 't21', taskTitle: 'add contact forms in landing Windows Replacement Calgary', time: 'today · 14:05' },
    { id: 'act2', group: 'TODAY', user: 'AK', email: 'anna.k@kobzza.com', board: 'seo', projectId: 'aquatech', action: 'updated notes on', taskId: 't3', taskTitle: 'Create featured images for blogs', time: 'today · 12:30' },
    { id: 'act3', group: 'YESTERDAY', user: 'J', email: 'juli@kobzza.com', board: 'design', projectId: 'tcim', action: 'handed over to Development', taskId: 't19', taskTitle: 'Website Redesign', time: 'yesterday · 17:42' },
    { id: 'act4', group: 'YESTERDAY', user: 'R', email: 'devkobzza@gmail.com', board: 'bridge-local', projectId: 'bridge-local', action: 'moved to Revision', taskId: 't27', taskTitle: 'Add button to organic leads to explain', time: 'yesterday · 15:10' }
  ];

  return {
    members,
    departments,
    deptTracks,
    deptStatuses,
    checkpointTemplates,
    projects,
    tasks,
    ongoingTasks,
    notes,
    checkpointsState,
    archiveItems,
    incomingDev,
    pickedUpDev,
    activityFeed
  };
})();
