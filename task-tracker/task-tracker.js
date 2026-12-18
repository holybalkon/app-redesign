/* ==========================================================================
   BridgeLocal Task Tracker — Full Interactive SPA Module
   ========================================================================== */
window.BL_TASK_TRACKER = (function () {
  const D = window.BL_TT_DATA;

  const state = {
    topBoard: 'seo',          // 'projects' | 'design' | 'development' | 'seo' | 'bridge-local' | 'all-teams'
    lastDept: 'seo',          // keeps left sidebar populated on Projects / All teams / What changed
    sidebarMode: 'project',   // 'project' | 'my-tasks' | 'incoming'
    showActivity: false,      // 'What changed' overlay/page
    selectedProjectId: 'beyond-foam',
    subTab: 'all',            // 'all' | trackId | 'notes' | 'checkpoints' | 'ongoing' | 'archive'
    viewMode: 'board',        // 'board' | 'list'
    priorityFilter: 'all',
    hideDone: true,
    memberFilter: 'all',
    taskSearch: '',
    projSearch: '',
    projGroup: 'folder',      // 'folder' | 'person' | 'none'
    projSort: 'order',        // 'order' | 'az' | 'open' | 'urgent'
    // Projects directory
    projDeptFilter: 'all',
    projDirSort: 'open',
    projDirSearch: '',
    clientDetailId: null,
    // All teams
    allTeamsTab: 'by-project', // 'by-project' | 'by-board' | 'by-team' | 'by-member'
    teamFilter: 'all',
    teamSort: 'busiest',
    allTeamsSearch: '',
    // My tasks / member board
    myTasksView: 'board',     // 'board' | 'calendar' | 'meeting'
    myTasksProjectFilter: 'all',
    memberModalId: null,
    // What changed
    actBoardFilter: 'all',
    actUserFilter: 'all',
    // Modals / Drawers
    drawer: null,             // { type: 'new-task' | 'task-detail', taskId?, defaultStatus?, wide? }
    modal: null,              // { type: 'new-project' | 'client-details', projectId? }
    // Callbacks
    onExit: null
  };

  const TT_STORAGE_KEY = 'bl_tt_state_v1';
  try {
    const saved = JSON.parse(localStorage.getItem(TT_STORAGE_KEY) || 'null');
    if (saved && typeof saved === 'object') {
      Object.assign(state, saved);
    }
  } catch (e) {}

  function saveTtState() {
    try {
      localStorage.setItem(TT_STORAGE_KEY, JSON.stringify({
        topBoard: state.topBoard,
        lastDept: state.lastDept,
        sidebarMode: state.sidebarMode,
        showActivity: state.showActivity,
        selectedProjectId: state.selectedProjectId,
        subTab: state.subTab,
        viewMode: state.viewMode,
        allTeamsTab: state.allTeamsTab,
        clientDetailId: state.clientDetailId,
        myTasksView: state.myTasksView
      }));
    } catch (e) {}
  }

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function avatarHtml(memberId, size = 20) {
    const m = D.members[memberId];
    if (!m) return '';
    return `<span class="tt-mini-avatar" title="${esc(m.name)}" style="width:${size}px;height:${size}px;font-size:${Math.round(size * 0.45)}px;background:${m.color}">${esc(m.initials)}</span>`;
  }

  function priorityColor(p) {
    return { urgent: '#ef4444', high: '#f97316', medium: '#eab308', low: '#94a3b8', none: '#cbd5e1' }[p] || '#cbd5e1';
  }

  function flagSvg(p) {
    const c = priorityColor(p);
    return `<svg width="12" height="12" viewBox="0 0 24 24" fill="${p === 'none' ? 'none' : c}" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`;
  }

  function getDeptProjects(dept) {
    let list = D.projects.filter(p => p.departments.includes(dept));
    if (state.projSearch.trim()) {
      const q = state.projSearch.trim().toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q));
    }
    if (state.projSort === 'az') {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (state.projSort === 'open') {
      list = [...list].sort((a, b) => {
        const ao = (a.totalCounts[dept] || 0) - (a.doneCounts[dept] || 0);
        const bo = (b.totalCounts[dept] || 0) - (b.doneCounts[dept] || 0);
        return bo - ao;
      });
    } else if (state.projSort === 'urgent') {
      list = [...list].sort((a, b) => {
        const au = D.tasks.filter(t => t.projectId === a.id && t.dept === dept && t.priority === 'urgent').length;
        const bu = D.tasks.filter(t => t.projectId === b.id && t.dept === dept && t.priority === 'urgent').length;
        return bu - au;
      });
    }
    return list;
  }

  function ensureValidSelectedProject() {
    const dept = state.topBoard;
    if (!['design', 'development', 'seo', 'bridge-local'].includes(dept)) return;
    const list = D.projects.filter(p => p.departments.includes(dept));
    if (!list.some(p => p.id === state.selectedProjectId) && list.length) {
      state.selectedProjectId = list[0].id;
    }
  }

  /* ------------------------------------------------------------------------
     Header (Floating Pill Topbar inside right column, matching .app-topbar)
     ------------------------------------------------------------------------ */
  function renderHeader() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const currentBoardLabel = state.showActivity
      ? 'What changed'
      : state.sidebarMode === 'my-tasks'
        ? 'My tasks'
        : state.sidebarMode === 'incoming'
          ? 'Incoming'
          : (D.departments.find(d => d.id === state.topBoard)?.label || 'Task Tracker');

    return `
      <header class="tt-header">
        <div class="tt-topbar-left">
          <span class="bl-seo-pill">TASKS</span>
          <h1 class="tt-topbar-title">${esc(currentBoardLabel)}</h1>
        </div>

        <nav class="tt-nav-bar" aria-label="Task Tracker Boards">
          ${D.departments.map(d => `
            <button class="tt-nav-pill ${state.topBoard === d.id && !state.showActivity ? 'is-active' : ''}" data-board="${d.id}" type="button">
              <span class="tt-dot" style="background:${d.dot}"></span>
              <span>${esc(d.label)}</span>
              <span class="tt-count">${d.count}</span>
            </button>
          `).join('')}
        </nav>

        <div class="tt-header-actions">
          <button class="tt-icon-btn ${state.showActivity ? 'is-active' : ''}" id="tt-btn-activity" type="button" title="What changed across every board">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
          </button>
          <span class="tt-user-badge" title="Anna Holy (HK)">HK</span>
          <button class="tt-icon-btn" id="tt-btn-theme" type="button" title="${isDark ? 'Light theme' : 'Dark theme'}">
            ${isDark
              ? '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>'
              : '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>'}
          </button>
          <button class="tt-back-platform-btn" id="tt-btn-back-platform" type="button">
            <span>&lsaquo;</span>
            <span>SEO Platform</span>
          </button>
        </div>
      </header>
    `;
  }

  /* ------------------------------------------------------------------------
     Department Sidebar
     ------------------------------------------------------------------------ */
  function renderSidebar(dept) {
    const deptMeta = D.departments.find(d => d.id === dept) || D.departments[3];
    const projects = getDeptProjects(dept);
    const showIncoming = dept === 'design' || dept === 'development';
    const myCount = D.tasks.filter(t => t.assignees.includes('HK') && t.status !== 'done').length;

    let listHtml = '';
    const renderItem = p => {
      const done = p.doneCounts[dept] || 0;
      const total = p.totalCounts[dept] || 0;
      const pct = total ? Math.round((done / total) * 100) : 0;
      const urgentCount = D.tasks.filter(t => t.projectId === p.id && t.dept === dept && t.priority === 'urgent' && t.status !== 'done').length;
      const og = (p.ongoingCounts && p.ongoingCounts[dept]) || null;
      const ogLabel = og && og.total ? `${og.done}/${og.total}` : '—';
      const ogPct = og && og.total ? Math.round((og.done / og.total) * 100) : 0;
      const isActive = state.sidebarMode === 'project' && state.selectedProjectId === p.id;

      return `
        <button class="tt-proj-item ${isActive ? 'is-active' : ''}" data-select-proj="${p.id}" type="button">
          <div class="tt-proj-item-top">
            <span class="tt-proj-name-wrap">
              <span class="tt-proj-dot" style="background:${p.color}"></span>
              <span class="tt-proj-name">${esc(p.name)}</span>
            </span>
            <span class="tt-proj-avatars">
              ${p.leads.map(id => avatarHtml(id, 18)).join('')}
              ${urgentCount > 0 ? `<span class="tt-urgent-pill">${urgentCount}</span>` : ''}
            </span>
          </div>
          <div class="tt-proj-bars">
            <div class="tt-proj-bar-row">
              <span>TASKS</span>
              <span class="tt-bar-track"><span class="tt-bar-fill" style="width:${pct}%;background:${pct === 100 ? '#16a34a' : p.color}"></span></span>
              <span style="text-align:right">${done}/${total}</span>
            </div>
            <div class="tt-proj-bar-row">
              <span>ONGOING</span>
              <span class="tt-bar-track"><span class="tt-bar-fill" style="width:${ogPct}%;background:#8b5cf6"></span></span>
              <span style="text-align:right">${ogLabel}</span>
            </div>
          </div>
        </button>
      `;
    };

    if (state.projGroup === 'folder') {
      const folders = ['Full', 'Standard', 'Local', 'Unsorted'];
      folders.forEach(f => {
        const items = projects.filter(p => (p.folder || 'Unsorted') === f);
        if (!items.length) return;
        listHtml += `<div class="tt-folder-label"><span class="tt-proj-dot" style="background:#8b5cf6"></span> ${esc(f)} <span style="opacity:.7">${items.length}</span></div>`;
        listHtml += items.map(renderItem).join('');
      });
    } else if (state.projGroup === 'person') {
      const groups = {};
      projects.forEach(p => {
        const key = p.leads[0] || 'Nobody yet';
        (groups[key] = groups[key] || []).push(p);
      });
      Object.entries(groups).forEach(([k, items]) => {
        const m = D.members[k];
        listHtml += `<div class="tt-folder-label">${m ? avatarHtml(k, 16) : ''} ${esc(m ? m.name : k)} <span style="opacity:.7">${items.length}</span></div>`;
        listHtml += items.map(renderItem).join('');
      });
    } else {
      listHtml = projects.map(renderItem).join('');
    }

    return `
      <aside class="tt-sidebar">
        <div class="sidebar-header" id="tt-brand-home" style="cursor:pointer" title="Go to SEO Board">
          <div style="display:inline-flex;align-items:center;gap:8px">
            <img src="../logo.svg" alt="BridgeLocal" height="19" class="app-logo-img" />
          </div>
          <span class="bl-badge bl-badge-tint" style="font-size:10px;padding:2px 7px">Tasks</span>
        </div>
        <div class="tt-sidebar-top">
          <button class="tt-sidebar-action ${state.sidebarMode === 'my-tasks' ? 'is-active' : ''}" id="tt-btn-my-tasks" type="button">
            <span style="display:inline-flex;align-items:center;gap:8px">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <span>My tasks</span>
            </span>
            <span class="tt-pill-count">${myCount}</span>
          </button>
          ${showIncoming ? `
            <button class="tt-sidebar-action ${state.sidebarMode === 'incoming' ? 'is-active' : ''}" id="tt-btn-incoming" type="button">
              <span style="display:inline-flex;align-items:center;gap:8px">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 16 12 14 15 10 15 8 12 2 12"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/></svg>
                <span>Incoming</span>
              </span>
              ${dept === 'development' ? `<span class="tt-pill-count">${D.incomingDev.length}</span>` : ''}
            </button>
          ` : ''}
        </div>

        <div class="tt-sidebar-controls">
          <div class="tt-sidebar-heading">
            <span class="tt-dot" style="background:${deptMeta.dot};width:7px;height:7px;border-radius:50%"></span>
            <span>${esc(deptMeta.label)} Projects</span>
            <span>${deptMeta.count}</span>
          </div>
          <input class="tt-input" id="tt-proj-search" type="search" placeholder="Search projects…" value="${esc(state.projSearch)}" />
          <div class="tt-sidebar-filter-row">
            <span>GROUP</span>
            <select class="bl-select tt-select" id="tt-proj-group" style="width:100%;height:32px">
              <option value="folder" ${state.projGroup === 'folder' ? 'selected' : ''}>By folder</option>
              <option value="person" ${state.projGroup === 'person' ? 'selected' : ''}>By person</option>
              <option value="none" ${state.projGroup === 'none' ? 'selected' : ''}>No folders</option>
            </select>
          </div>
          <div class="tt-sidebar-filter-row">
            <span>SORT</span>
            <select class="bl-select tt-select" id="tt-proj-sort" style="width:100%;height:32px">
              <option value="order" ${state.projSort === 'order' ? 'selected' : ''}>Set order</option>
              <option value="az" ${state.projSort === 'az' ? 'selected' : ''}>A–Z</option>
              <option value="open" ${state.projSort === 'open' ? 'selected' : ''}>Most open</option>
              <option value="urgent" ${state.projSort === 'urgent' ? 'selected' : ''}>Most urgent</option>
            </select>
          </div>
        </div>

        <div class="tt-project-list">${listHtml || '<div style="padding:16px;font-size:12px;color:var(--tt-text-muted)">No matching projects.</div>'}</div>

        <div class="tt-sidebar-footer">
          <button class="tt-new-proj-btn" id="tt-btn-new-project" type="button">+ New project</button>
        </div>
      </aside>
    `;
  }

  /* ------------------------------------------------------------------------
     Project Workspace (Board / List / Notes / Checkpoints / Ongoing / Archive)
     ------------------------------------------------------------------------ */
  function renderProjectWorkspace(dept) {
    ensureValidSelectedProject();
    const proj = D.projects.find(p => p.id === state.selectedProjectId) || D.projects[0];
    const tracks = D.deptTracks[dept] || [];
    const statuses = D.deptStatuses[dept] || D.deptStatuses.seo;

    const allProjTasks = D.tasks.filter(t => t.projectId === proj.id && t.dept === dept);
    const openCount = allProjTasks.filter(t => t.status !== 'done').length;
    const ongoingCount = D.ongoingTasks.filter(o => o.projectId === proj.id && o.dept === dept).length;
    const urgentCount = allProjTasks.filter(t => t.priority === 'urgent' && t.status !== 'done').length;
    const doneBase = proj.doneCounts[dept] || 0;
    const totalBase = Math.max(proj.totalCounts[dept] || 0, doneBase + openCount);
    const pct = totalBase ? Math.round((doneBase / totalBase) * 100) : 0;

    // Member counts for chips
    const memberCounts = {};
    allProjTasks.filter(t => t.status !== 'done').forEach(t => {
      t.assignees.forEach(a => { memberCounts[a] = (memberCounts[a] || 0) + 1; });
    });

    const isTrackTab = state.subTab === 'all' || tracks.some(tr => tr.id === state.subTab);

    // Sub-tabs
    const subTabsHtml = `
      <div class="tt-subtabs">
        ${dept === 'seo' ? `
          <button class="tt-subtab ${state.subTab === 'all' ? 'is-active' : ''}" data-subtab="all" type="button">
            All <span class="tt-subcount">${openCount}</span>
          </button>
        ` : ''}
        ${tracks.map(tr => {
          const cnt = allProjTasks.filter(t => t.track === tr.id && t.status !== 'done').length;
          return `
            <button class="tt-subtab ${state.subTab === tr.id ? 'is-active' : ''}" data-subtab="${tr.id}" type="button">
              <span class="tt-dot" style="background:${tr.dot};width:7px;height:7px;border-radius:50%"></span>
              <span>${esc(tr.label)}</span>
              ${cnt ? `<span class="tt-subcount">${cnt}</span>` : ''}
            </button>
          `;
        }).join('')}
        <button class="tt-subtab ${state.subTab === 'notes' ? 'is-active' : ''}" data-subtab="notes" type="button">Notes</button>
        ${(dept === 'seo' || dept === 'design') ? `
          <button class="tt-subtab ${state.subTab === 'checkpoints' ? 'is-active' : ''}" data-subtab="checkpoints" type="button">Checkpoints</button>
        ` : ''}
        ${dept !== 'bridge-local' ? `
          <button class="tt-subtab ${state.subTab === 'ongoing' ? 'is-active' : ''}" data-subtab="ongoing" type="button">Ongoing</button>
        ` : ''}
        <button class="tt-subtab ${state.subTab === 'archive' ? 'is-active' : ''}" data-subtab="archive" type="button">Archive</button>
      </div>
    `;

    let bodyHtml = '';
    if (isTrackTab) {
      let filtered = allProjTasks.filter(t => (state.subTab === 'all' ? true : t.track === state.subTab));
      if (state.priorityFilter !== 'all') filtered = filtered.filter(t => t.priority === state.priorityFilter);
      if (state.memberFilter !== 'all') filtered = filtered.filter(t => t.assignees.includes(state.memberFilter));
      if (state.taskSearch.trim()) {
        const q = state.taskSearch.trim().toLowerCase();
        filtered = filtered.filter(t => t.title.toLowerCase().includes(q));
      }

      const toolbarHtml = `
        <div class="tt-toolbar">
          <div class="tt-toolbar-left">
            <div class="tt-seg">
              <button class="tt-seg-btn ${state.viewMode === 'board' ? 'is-active' : ''}" data-view-mode="board" type="button">Board</button>
              <button class="tt-seg-btn ${state.viewMode === 'list' ? 'is-active' : ''}" data-view-mode="list" type="button">List</button>
            </div>
            <span style="font-size:10.5px;font-weight:700;color:var(--tt-text-muted);margin-left:6px">PRIORITY</span>
            ${['all', 'urgent', 'high', 'medium', 'low', 'none'].map(pr => `
              <button class="tt-filter-pill ${state.priorityFilter === pr ? 'is-active' : ''}" data-prio="${pr}" type="button">
                ${pr !== 'all' ? `<span class="tt-dot" style="background:${priorityColor(pr)};width:7px;height:7px;border-radius:50%"></span>` : ''}
                <span>${pr === 'all' ? 'All' : pr === 'none' ? 'No priority' : pr.charAt(0).toUpperCase() + pr.slice(1)}</span>
              </button>
            `).join('')}
          </div>
          <div class="tt-toolbar-right">
            <button class="tt-filter-pill ${state.hideDone ? 'is-active' : ''}" id="tt-toggle-hide-done" type="button">${state.hideDone ? 'Hide done' : 'Show done'}</button>
            <input class="tt-input" id="tt-task-search" style="width:180px" type="search" placeholder="Search tasks…" value="${esc(state.taskSearch)}" />
          </div>
        </div>
      `;

      if (state.viewMode === 'board') {
        bodyHtml = toolbarHtml + `
          <div class="tt-board">
            ${statuses.map(st => {
              const colTasks = filtered.filter(t => t.status === st.id && !(state.hideDone && st.id === 'done'));
              return `
                <div class="tt-col" data-status="${st.id}">
                  <div class="tt-col-head">
                    <span class="tt-status-badge ${st.badgeClass}">${esc(st.label)}</span>
                    <span class="tt-col-count">${colTasks.length}</span>
                  </div>
                  ${colTasks.map(t => `
                    <div class="tt-card ${t.status === 'done' ? 'is-done' : ''}" data-open-task="${t.id}">
                      <div class="tt-card-top">
                        <button class="tt-check-circle ${t.status === 'done' ? 'is-checked' : ''}" data-toggle-task="${t.id}" type="button" title="Mark complete">&#10003;</button>
                        <div class="tt-card-title">${esc(t.title)}</div>
                      </div>
                      <div class="tt-card-meta">
                        <div class="tt-card-tags">
                          ${flagSvg(t.priority)}
                          <span class="tt-track-pill">${esc(t.track)}</span>
                          ${t.overdue ? `<span class="tt-overdue-pill">${esc(t.overdue)}</span>` : ''}
                        </div>
                        <div class="tt-proj-avatars">
                          ${t.assignees.map(a => avatarHtml(a, 20)).join('')}
                        </div>
                      </div>
                    </div>
                  `).join('')}
                  ${st.id !== 'done' ? `<button class="tt-inline-add" data-add-status="${st.id}" type="button">+ Add task</button>` : ''}
                </div>
              `;
            }).join('')}
          </div>
        `;
      } else {
        bodyHtml = toolbarHtml + `
          <div class="tt-table-wrap">
            <table class="tt-table">
              <thead>
                <tr>
                  <th style="width:36px"></th>
                  <th>Task</th>
                  <th>Status</th>
                  <th>Track</th>
                  <th>Priority</th>
                  <th>Assignee</th>
                  <th>Due</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.map(t => {
                  const st = statuses.find(s => s.id === t.status) || statuses[0];
                  return `
                    <tr data-open-task="${t.id}" style="cursor:pointer">
                      <td><button class="tt-check-circle ${t.status === 'done' ? 'is-checked' : ''}" data-toggle-task="${t.id}" type="button">&#10003;</button></td>
                      <td style="font-weight:600">${esc(t.title)}</td>
                      <td><span class="tt-status-badge ${st.badgeClass}">${esc(st.label)}</span></td>
                      <td><span class="tt-track-pill">${esc(t.track)}</span></td>
                      <td>${flagSvg(t.priority)}</td>
                      <td>${t.assignees.map(a => avatarHtml(a, 22)).join(' ') || '—'}</td>
                      <td>${t.overdue ? `<span class="tt-overdue-pill">${esc(t.overdue)}</span>` : '—'}</td>
                    </tr>
                  `;
                }).join('') || `<tr><td colspan="7" style="text-align:center;color:var(--tt-text-muted);padding:24px">No tasks match the current filters.</td></tr>`}
              </tbody>
            </table>
          </div>
        `;
      }
    } else if (state.subTab === 'notes') {
      const projNotes = D.notes.filter(n => n.projectId === proj.id && n.dept === dept);
      bodyHtml = `
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <div>
            <div style="font-size:14px;font-weight:600">Notes</div>
            <div style="font-size:12.5px;color:var(--tt-text-muted)">What is true about this client that is not a task.</div>
          </div>
          <button class="tt-btn-outline" id="tt-btn-add-note" type="button">+ New note</button>
        </div>
        <div class="tt-cards-grid">
          ${projNotes.map(n => `
            <div class="tt-client-card" style="cursor:default">
              <div style="font-weight:700;font-size:14px">${esc(n.title)}</div>
              <div style="font-size:12.5px;color:var(--tt-text-muted);white-space:pre-line">${esc(n.body)}</div>
              <div style="font-size:11px;color:var(--tt-text-soft);border-top:1px solid var(--tt-border);padding-top:8px">${esc(n.author)} &middot; updated ${esc(n.updated)}</div>
            </div>
          `).join('') || `<div class="tt-client-card" style="cursor:default;color:var(--tt-text-muted)">No notes yet for ${esc(proj.name)}. Click "+ New note" to add one.</div>`}
        </div>
      `;
    } else if (state.subTab === 'checkpoints') {
      const qs = D.checkpointTemplates[dept] || D.checkpointTemplates.seo;
      const key = `${proj.id}:${dept}`;
      const ans = D.checkpointsState[key] || {};
      const answeredCount = Object.keys(ans).length;
      bodyHtml = `
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <div>
            <div style="font-size:14px;font-weight:600">Checkpoints &middot; ${answeredCount}/${qs.length} answered</div>
            <div style="font-size:12.5px;color:var(--tt-text-muted)">What this client has set up. The same questions on every client, so the gaps can be seen rather than asked after.</div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px">
          ${qs.map(q => {
            const val = ans[q.id] || '';
            return `
              <div class="tt-client-card" style="cursor:default;flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap">
                <div>
                  <div style="font-weight:600;font-size:13.5px">${esc(q.title)}</div>
                  <div style="font-size:12px;color:var(--tt-text-muted)">${esc(q.desc)}</div>
                </div>
                <div style="display:flex;align-items:center;gap:6px">
                  ${['Yes', 'No', 'N/A'].map(opt => `
                    <button class="tt-filter-pill ${val === opt ? 'is-active' : ''}" data-cp-q="${q.id}" data-cp-val="${opt}" type="button">${opt}</button>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (state.subTab === 'ongoing') {
      const ogs = D.ongoingTasks.filter(o => o.projectId === proj.id && o.dept === dept);
      const dueCount = ogs.filter(o => !o.doneThisPeriod).length;
      bodyHtml = `
        <div class="tt-client-card" style="cursor:default;margin-bottom:14px">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px">
            <div>
              <div style="font-weight:700;font-size:14px">${dueCount} of ${ogs.length} still due</div>
              <div style="font-size:12px;color:var(--tt-text-muted)">Recurring work — ticked, never finished. A task shows red until it is done for its current period.</div>
            </div>
            <div class="tt-progress-wrap">
              <div class="tt-progress-bar"><div class="tt-progress-fill" style="width:${ogs.length ? Math.round(((ogs.length - dueCount) / ogs.length) * 100) : 100}%"></div></div>
              <span style="font-size:12px;font-weight:600">${ogs.length - dueCount}/${ogs.length}</span>
            </div>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:10px">
          ${ogs.map(o => `
            <div class="tt-client-card" style="cursor:default;flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap">
              <div style="display:flex;flex-direction:column;gap:4px">
                <div style="display:flex;align-items:center;gap:8px">
                  <span style="font-weight:600;font-size:13.5px">${esc(o.title)}</span>
                  <span class="tt-track-pill">${esc(o.track)}</span>
                  ${o.doneThisPeriod
                    ? `<span class="tt-status-badge is-done">Done this period</span>`
                    : `<span class="tt-overdue-pill">NOT DONE THIS MONTH</span>`}
                </div>
                <div style="font-size:11.5px;color:var(--tt-text-muted)">${esc(o.cadence)} &middot; due since ${esc(o.dueSince)} &middot; last ${esc(o.lastDone)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${avatarHtml(o.assignee, 22)}
                <button class="tt-btn-outline" data-toggle-ongoing="${o.id}" type="button">${o.doneThisPeriod ? 'Undo' : '&#10003; Mark done'}</button>
              </div>
            </div>
          `).join('') || `<div class="tt-client-card" style="cursor:default;color:var(--tt-text-muted)">No recurring tasks configured for ${esc(proj.name)}.</div>`}
        </div>
      `;
    } else if (state.subTab === 'archive') {
      const ars = D.archiveItems.filter(a => a.projectId === proj.id && a.dept === dept);
      bodyHtml = `
        <div style="margin-bottom:14px">
          <div style="font-size:14px;font-weight:600">${ars.length} finished and off the board</div>
          <div style="font-size:12.5px;color:var(--tt-text-muted)">Work moves here two weeks after it is done.</div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px">
          ${ars.map(a => `
            <div class="tt-client-card" style="cursor:default;flex-direction:row;align-items:center;justify-content:space-between">
              <div style="display:flex;align-items:center;gap:10px">
                <span class="tt-check-circle is-checked">&#10003;</span>
                <span style="font-weight:600;font-size:13px">${esc(a.title)}</span>
                <span class="tt-track-pill">${esc(a.track)}</span>
              </div>
              <div style="display:flex;align-items:center;gap:10px;font-size:12px;color:var(--tt-text-muted)">
                ${avatarHtml(a.assignee, 20)}
                <span>${esc(a.completedAt)}</span>
              </div>
            </div>
          `).join('') || `<div class="tt-client-card" style="cursor:default;color:var(--tt-text-muted)">No archived tasks for ${esc(proj.name)}.</div>`}
        </div>
      `;
    }

    return `
      <div class="tt-main">
        <div class="tt-ws-header">
          <div>
            <div class="tt-ws-title-row">
              <span class="tt-proj-dot" style="background:${proj.color};width:12px;height:12px;border-radius:4px"></span>
              <h1 class="tt-ws-title">${esc(proj.name)}</h1>
              <span class="tt-tier-badge">${esc(proj.tier)}</span>
              ${proj.leads.map(id => {
                const m = D.members[id];
                return m ? `<span class="tt-dept-pill" style="cursor:default;display:inline-flex;align-items:center;gap:5px">${avatarHtml(id, 16)} ${esc(m.name)}</span>` : '';
              }).join('')}
              ${proj.departments.map(dId => {
                const d = D.departments.find(x => x.id === dId);
                return d ? `<button class="tt-dept-pill" data-jump-dept="${dId}" data-jump-proj="${proj.id}" type="button">${esc(d.label)}</button>` : '';
              }).join('')}
              ${dept === 'design' ? `<button class="tt-btn-primary" style="height:32px;padding:0 14px;font-size:12.5px" data-handover="dev" type="button">&rarr; Hand over to Development</button>` : ''}
              ${dept === 'development' ? `<button class="tt-btn-outline" style="height:32px;padding:0 14px;font-size:12.5px" data-handover="design" type="button">&larr; Back to design</button>` : ''}
            </div>
          </div>
          <button class="tt-btn-primary" id="tt-btn-new-task" type="button">+ Task</button>
        </div>

        <div class="tt-kpi-strip">
          <div class="tt-kpi-metrics">
            <span><span class="tt-kpi-num" style="color:#2563eb">${openCount}</span><span class="tt-kpi-lbl">Open</span></span>
            <span><span class="tt-kpi-num" style="color:#7c3aed">${ongoingCount}</span><span class="tt-kpi-lbl">Ongoing</span></span>
            <span><span class="tt-kpi-num" style="color:#ef4444">${urgentCount}</span><span class="tt-kpi-lbl">Urgent</span></span>
            <span><span class="tt-kpi-num" style="color:#16a34a">${doneBase}</span><span class="tt-kpi-lbl">Done</span></span>
            <div class="tt-progress-wrap">
              <div class="tt-progress-bar"><div class="tt-progress-fill" style="width:${pct}%"></div></div>
              <span style="font-size:12px;color:var(--tt-text-muted);font-weight:600">${pct}% done</span>
            </div>
          </div>
          <div class="tt-member-chips">
            ${Object.entries(memberCounts).map(([mId, cnt]) => {
              const m = D.members[mId];
              return m ? `
                <button class="tt-member-chip ${state.memberFilter === mId ? 'is-active' : ''}" data-member-filter="${mId}" type="button">
                  ${avatarHtml(mId, 18)} <span>${esc(m.name)}</span> <span style="opacity:.7">${cnt}</span>
                </button>
              ` : '';
            }).join('')}
            ${Object.keys(memberCounts).length ? `<button class="tt-btn-outline" style="padding:3px 9px;font-size:11px" data-member-filter="all" type="button">Show everyone</button>` : ''}
          </div>
        </div>

        ${subTabsHtml}
        ${bodyHtml}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     My Tasks & Member Board (Board / Calendar / Meeting)
     ------------------------------------------------------------------------ */
  function renderMemberBoardInner(memberId, isModal = false) {
    const m = D.members[memberId] || D.members.HK;
    const myTasks = D.tasks.filter(t => t.assignees.includes(m.id));
    const todoC = myTasks.filter(t => t.status === 'todo').length;
    const doingC = myTasks.filter(t => t.status === 'doing').length;
    const revC = myTasks.filter(t => t.status === 'revision').length;
    const doneC = myTasks.filter(t => t.status === 'done').length;

    const projIds = [...new Set(myTasks.map(t => t.projectId))];
    const visibleTasks = state.myTasksProjectFilter === 'all'
      ? myTasks
      : myTasks.filter(t => t.projectId === state.myTasksProjectFilter);

    let viewHtml = '';
    if (state.myTasksView === 'board') {
      const cols = [
        { id: 'todo', label: 'To do', cls: 'is-todo' },
        { id: 'doing', label: 'In progress', cls: 'is-doing' },
        { id: 'revision', label: 'Revision', cls: 'is-revision' },
        { id: 'done', label: 'Complete', cls: 'is-done' }
      ];
      viewHtml = `
        <div class="tt-board">
          ${cols.map(c => {
            const list = visibleTasks.filter(t => t.status === c.id);
            return `
              <div class="tt-col" data-status="${c.id}">
                <div class="tt-col-head">
                  <span class="tt-status-badge ${c.cls}">${c.label}</span>
                  <span class="tt-col-count">${list.length}</span>
                </div>
                ${list.map(t => {
                  const p = D.projects.find(x => x.id === t.projectId);
                  return `
                    <div class="tt-card ${t.status === 'done' ? 'is-done' : ''}" data-open-task="${t.id}">
                      <div class="tt-card-top">
                        <button class="tt-check-circle ${t.status === 'done' ? 'is-checked' : ''}" data-toggle-task="${t.id}" type="button">&#10003;</button>
                        <div class="tt-card-title">${esc(t.title)}</div>
                      </div>
                      <div class="tt-card-meta">
                        <span style="display:inline-flex;align-items:center;gap:5px;font-size:11px;color:var(--tt-text-muted)">
                          <span class="tt-proj-dot" style="background:${p ? p.color : '#8b5cf6'}"></span>
                          ${esc(p ? p.name : '')}
                        </span>
                        ${flagSvg(t.priority)}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (state.myTasksView === 'calendar') {
      const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      viewHtml = `
        <div class="tt-client-card" style="cursor:default;margin-bottom:12px">
          <div style="font-size:11px;font-weight:700;color:var(--tt-text-muted);text-transform:uppercase">No date</div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            ${visibleTasks.filter(t => t.status !== 'done').slice(0, 5).map(t => `
              <span class="tt-track-pill" style="cursor:pointer" data-open-task="${t.id}">${esc(t.title)}</span>
            `).join('')}
          </div>
        </div>
        <div class="tt-cal-grid">
          ${days.map(d => `<div class="tt-cal-head">${d}</div>`).join('')}
          ${Array.from({ length: 28 }, (_, i) => i + 1).map(day => {
            const t = day === 18 ? visibleTasks[0] : day === 22 ? visibleTasks[1] : null;
            return `
              <div class="tt-cal-cell">
                <span class="tt-cal-day">${day} Dec</span>
                ${t ? `<span class="tt-track-pill" style="cursor:pointer;font-size:10px" data-open-task="${t.id}">${esc(t.title.slice(0, 22))}…</span>` : ''}
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      viewHtml = `
        <div class="tt-client-card" style="cursor:default;margin-bottom:14px">
          <div style="font-weight:700;font-size:14px">This week's meeting &middot; 14–20 Dec</div>
          <div style="font-size:12.5px;color:var(--tt-text-muted)">Put the things you want to raise here during the week — they clear on Sunday.</div>
          <div style="display:flex;gap:8px">
            <input class="tt-input" type="text" placeholder="Something to raise on the call…" />
            <button class="tt-btn-primary" type="button">Add</button>
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px">
          ${visibleTasks.filter(t => t.status !== 'done').map(t => {
            const p = D.projects.find(x => x.id === t.projectId);
            return `
              <div class="tt-client-card" data-open-task="${t.id}" style="flex-direction:row;align-items:center;justify-content:space-between">
                <span style="font-weight:600;font-size:13px">${esc(t.title)}</span>
                <span style="font-size:12px;color:var(--tt-text-muted)">${esc(p ? p.name : '')}</span>
              </div>
            `;
          }).join('')}
        </div>
      `;
    }

    return `
      <div class="${isModal ? '' : 'tt-main'}">
        <div class="tt-ws-header">
          <div class="tt-ws-title-row">
            ${avatarHtml(m.id, 34)}
            <div>
              <h1 class="tt-ws-title">${m.id === 'HK' && !isModal ? 'My tasks' : esc(m.name)}</h1>
              <div style="font-size:12.5px;color:var(--tt-text-muted)">${esc(m.name)} &middot; everything on them, across every board</div>
            </div>
          </div>
          <div class="tt-seg">
            <button class="tt-seg-btn ${state.myTasksView === 'board' ? 'is-active' : ''}" data-my-view="board" type="button">Board</button>
            <button class="tt-seg-btn ${state.myTasksView === 'calendar' ? 'is-active' : ''}" data-my-view="calendar" type="button">Calendar</button>
            <button class="tt-seg-btn ${state.myTasksView === 'meeting' ? 'is-active' : ''}" data-my-view="meeting" type="button">Meeting</button>
          </div>
        </div>

        <div class="tt-kpi-metrics" style="margin-bottom:14px">
          <span><span class="tt-kpi-num">${todoC}</span><span class="tt-kpi-lbl">To do</span></span>
          <span><span class="tt-kpi-num" style="color:#2563eb">${doingC}</span><span class="tt-kpi-lbl">In progress</span></span>
          <span><span class="tt-kpi-num" style="color:#ea580c">${revC}</span><span class="tt-kpi-lbl">In revision</span></span>
          <span><span class="tt-kpi-num" style="color:#16a34a">${doneC}</span><span class="tt-kpi-lbl">Done</span></span>
        </div>

        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:14px">
          <span style="font-size:11px;font-weight:700;color:var(--tt-text-muted)">ON</span>
          <button class="tt-filter-pill ${state.myTasksProjectFilter === 'all' ? 'is-active' : ''}" data-my-proj="all" type="button">All projects</button>
          ${projIds.map(pid => {
            const p = D.projects.find(x => x.id === pid);
            const cnt = myTasks.filter(t => t.projectId === pid && t.status !== 'done').length;
            return p ? `<button class="tt-filter-pill ${state.myTasksProjectFilter === pid ? 'is-active' : ''}" data-my-proj="${pid}" type="button"><span class="tt-proj-dot" style="background:${p.color}"></span> ${esc(p.name)} ${cnt}</button>` : '';
          }).join('')}
        </div>

        ${viewHtml}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Incoming Views (Design & Development)
     ------------------------------------------------------------------------ */
  function renderIncoming(dept) {
    if (dept === 'design') {
      return `
        <div class="tt-main">
          <div style="max-width:760px">
            <h1 class="tt-page-title">Incoming to Design</h1>
            <p class="tt-page-sub">What another department has handed you. &ldquo;Got it&rdquo; takes it off the top &mdash; it stays below, so last week&rsquo;s handover is still here when you need it.</p>
            <div class="tt-client-card" style="cursor:default;color:var(--tt-text-muted);text-align:center;padding:36px">
              Nothing waiting.
            </div>
          </div>
        </div>
      `;
    }
    return `
      <div class="tt-main">
        <div style="max-width:760px">
          <h1 class="tt-page-title">Incoming to Development</h1>
          <p class="tt-page-sub">What another department has handed you. &ldquo;Got it&rdquo; takes it off the top &mdash; it stays below, so last week&rsquo;s handover is still here when you need it.</p>

          <div style="font-size:11px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:var(--bl-blue-600,#1D6FD8);margin-bottom:4px">
            DESIGNS READY TO BUILD &middot; ${D.incomingDev.length}
          </div>
          <p style="font-size:12px;color:var(--tt-text-muted);margin:0 0 12px">
            Every design sitting in Design&rsquo;s &ldquo;In development&rdquo; column. If one cannot be built as drawn, send it back with the reason.
          </p>

          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:24px">
            ${D.incomingDev.map(item => `
              <div class="tt-client-card" style="cursor:default;flex-direction:row;align-items:flex-start;justify-content:space-between;gap:12px;padding:13px 16px">
                <div style="display:flex;align-items:flex-start;gap:10px;min-width:0">
                  <span class="tt-check-circle" style="margin-top:3px">&#10003;</span>
                  <div style="display:flex;flex-direction:column;gap:6px">
                    <div style="font-weight:600;font-size:13.5px;color:var(--tt-text)">${esc(item.title)}</div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12px;color:var(--tt-text-muted)">
                      <span style="display:inline-flex;align-items:center;gap:5px">
                        <span class="tt-proj-dot" style="background:${item.color || '#8B5CF6'}"></span>
                        ${esc(item.projectLabel)}
                      </span>
                      ${flagSvg(item.priority || 'medium')}
                      ${item.overdue ? `<span class="tt-overdue-pill">${esc(item.overdue)}</span>` : ''}
                      ${item.count ? `<span style="font-size:11px;color:var(--tt-text-soft)">&#128172; ${item.count}</span>` : ''}
                    </div>
                  </div>
                </div>
                <button class="tt-btn-outline" style="padding:5px 11px;font-size:11.5px;flex-shrink:0" data-jump-dept="design" data-jump-proj="${item.projectId}" type="button">Back to design</button>
              </div>
            `).join('')}
          </div>

          <div style="font-size:11px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:var(--tt-text-muted);margin-bottom:10px">
            PICKED UP
          </div>
          <div style="display:flex;flex-direction:column;gap:8px">
            ${D.pickedUpDev.map(pk => `
              <div class="tt-client-card" style="cursor:default;flex-direction:row;align-items:flex-start;justify-content:space-between;gap:12px;padding:13px 16px">
                <div style="display:flex;flex-direction:column;gap:5px;min-width:0">
                  <div style="display:inline-flex;align-items:center;gap:7px;font-weight:700;font-size:13.5px">
                    <span class="tt-proj-dot" style="background:${pk.color || '#8B5CF6'}"></span>
                    <span>${esc(pk.projectLabel)}</span>
                  </div>
                  <div style="font-size:12px;color:var(--tt-text-muted)">${esc(pk.meta)}</div>
                  ${pk.note ? `<div style="font-size:12px;color:var(--tt-text-muted);white-space:pre-line;margin-top:6px;line-height:1.45">${esc(pk.note)}</div>` : ''}
                </div>
                <button class="tt-btn-outline" style="padding:5px 11px;font-size:11.5px;flex-shrink:0" data-jump-dept="development" data-jump-proj="${pk.projectId}" type="button">Open</button>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Projects Directory & Client Detail View
     ------------------------------------------------------------------------ */
  function renderProjectsPage() {
    if (state.clientDetailId) {
      const proj = D.projects.find(p => p.id === state.clientDetailId) || D.projects[0];
      const totalOpen = proj.departments.reduce((acc, d) => acc + D.tasks.filter(t => t.projectId === proj.id && t.dept === d && t.status !== 'done').length, 0);
      return `
        <div class="tt-container">
          <button class="tt-btn-outline" id="tt-back-all-projects" style="margin-bottom:14px" type="button">&larr; All projects</button>
          <div class="tt-ws-header">
            <div class="tt-ws-title-row">
              <span class="tt-proj-dot" style="background:${proj.color};width:14px;height:14px;border-radius:4px"></span>
              <h1 class="tt-ws-title">${esc(proj.name)}</h1>
              <span class="tt-tier-badge">${esc(proj.tier)}</span>
            </div>
            <div style="display:flex;gap:8px">
              <button class="tt-btn-outline" id="tt-btn-client-depts" type="button">Departments &amp; details</button>
            </div>
          </div>
          <p class="tt-page-sub">${proj.departments.length} departments &middot; ${totalOpen} open</p>

          <div class="tt-cards-grid" style="grid-template-columns:repeat(auto-fit,minmax(320px,1fr))">
            ${proj.departments.map(dId => {
              const d = D.departments.find(x => x.id === dId);
              const dTasks = D.tasks.filter(t => t.projectId === proj.id && t.dept === dId && t.status !== 'done');
              const statuses = D.deptStatuses[dId] || D.deptStatuses.seo;
              return `
                <div class="tt-client-card" style="cursor:default">
                  <div style="display:flex;align-items:center;justify-content:space-between">
                    <span style="display:inline-flex;align-items:center;gap:7px;font-weight:700;font-size:14px">
                      <span class="tt-dot" style="background:${d.dot};width:8px;height:8px;border-radius:50%"></span>
                      ${esc(d.label)}
                      <span style="font-size:12px;font-weight:500;color:var(--tt-text-muted)">${dTasks.length} open</span>
                    </span>
                    <button class="tt-btn-outline" style="padding:4px 10px;font-size:11.5px" data-jump-dept="${dId}" data-jump-proj="${proj.id}" type="button">Open &rarr;</button>
                  </div>
                  <div style="display:flex;flex-direction:column;gap:7px">
                    ${dTasks.map(t => {
                      const st = statuses.find(s => s.id === t.status) || statuses[0];
                      return `
                        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:6px 8px;border-radius:8px;background:var(--tt-surface-muted);cursor:pointer" data-open-task="${t.id}">
                          <div style="display:flex;align-items:center;gap:7px;min-width:0">
                            <span class="tt-status-badge ${st.badgeClass}" style="font-size:9px;padding:2px 6px">${esc(st.label)}</span>
                            <span style="font-size:12px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(t.title)}</span>
                          </div>
                          ${t.assignees[0] ? avatarHtml(t.assignees[0], 18) : ''}
                        </div>
                      `;
                    }).join('') || `<div style="font-size:12px;color:var(--tt-text-muted)">No open tasks.</div>`}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    let list = [...D.projects];
    if (state.projDeptFilter !== 'all') {
      list = list.filter(p => p.departments.includes(state.projDeptFilter));
    }
    if (state.projDirSearch.trim()) {
      const q = state.projDirSearch.trim().toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q));
    }
    if (state.projDirSort === 'az') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    }

    return `
      <div class="tt-container">
        <h1 class="tt-page-title">Projects &middot; <span style="color:var(--tt-text-muted);font-weight:500">65 clients</span></h1>
        <p class="tt-page-sub">Every client once, with every department working on it. Open one to see it whole.</p>

        <div class="tt-toolbar">
          <div class="tt-toolbar-left">
            ${['all', 'design', 'development', 'seo', 'bridge-local'].map(dId => {
              const label = dId === 'all' ? 'All departments' : (D.departments.find(x => x.id === dId)?.label || dId);
              return `<button class="tt-filter-pill ${state.projDeptFilter === dId ? 'is-active' : ''}" data-pdir-dept="${dId}" type="button">${esc(label)}</button>`;
            }).join('')}
            <select class="bl-select tt-select" id="tt-pdir-sort" style="width:auto;height:32px">
              <option value="open" ${state.projDirSort === 'open' ? 'selected' : ''}>Most open</option>
              <option value="az" ${state.projDirSort === 'az' ? 'selected' : ''}>A–Z</option>
            </select>
          </div>
          <input class="tt-input" id="tt-pdir-search" style="width:240px" type="search" placeholder="Search clients or people…" value="${esc(state.projDirSearch)}" />
        </div>

        <div class="tt-cards-grid">
          ${list.map(p => {
            const openTotal = p.departments.reduce((acc, d) => acc + Math.max(0, (p.totalCounts[d] || 0) - (p.doneCounts[d] || 0)), 0);
            return `
              <div class="tt-client-card" data-open-client="${p.id}">
                <div style="display:flex;align-items:center;justify-content:space-between">
                  <span style="display:inline-flex;align-items:center;gap:8px;font-weight:700;font-size:14.5px">
                    <span class="tt-proj-dot" style="background:${p.color};width:10px;height:10px"></span>
                    ${esc(p.name)}
                  </span>
                  <span style="font-size:12px;font-weight:600;color:var(--tt-text-muted)">${openTotal} open</span>
                </div>
                <div style="display:flex;gap:6px;flex-wrap:wrap">
                  ${p.departments.map(dId => {
                    const d = D.departments.find(x => x.id === dId);
                    const o = Math.max(0, (p.totalCounts[dId] || 0) - (p.doneCounts[dId] || 0));
                    return `<span class="tt-dept-chip is-${dId}">${esc(d ? d.label : dId)} ${o}</span>`;
                  }).join('')}
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;font-size:11.5px;color:var(--tt-text-muted)">
                  <span>${p.leads.map(id => avatarHtml(id, 20)).join(' ')}</span>
                  <span>Run by &middot; ${p.leads.map(id => D.members[id]?.name).filter(Boolean).join(', ') || 'Unassigned'}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     All Teams Overview (By project / By board / By team / By member)
     ------------------------------------------------------------------------ */
  function renderAllTeams() {
    const tabs = [
      { id: 'by-project', label: 'By project' },
      { id: 'by-board', label: 'By board' },
      { id: 'by-team', label: 'By team' },
      { id: 'by-member', label: 'By member' }
    ];

    let inner = '';
    if (state.allTeamsTab === 'by-project') {
      inner = `
        <div class="tt-stat-grid">
          <div class="tt-stat-box"><div class="tt-stat-val">33</div><div class="tt-stat-lbl">Projects moving</div></div>
          <div class="tt-stat-box"><div class="tt-stat-val">12</div><div class="tt-stat-lbl">People on them</div></div>
          <div class="tt-stat-box"><div class="tt-stat-val">70</div><div class="tt-stat-lbl">Tasks in progress</div></div>
          <div class="tt-stat-box"><div class="tt-stat-val" style="color:#ef4444">5</div><div class="tt-stat-lbl">Urgent open</div></div>
        </div>
        <div class="tt-table-wrap">
          <table class="tt-table">
            <thead>
              <tr><th>Project</th><th>Board</th><th>Status</th><th>Team</th><th>Open</th><th>Urgent</th><th>Progress</th></tr>
            </thead>
            <tbody>
              ${D.projects.map(p => {
                const dId = p.departments[0] || 'seo';
                const d = D.departments.find(x => x.id === dId);
                const done = p.doneCounts[dId] || 0;
                const total = p.totalCounts[dId] || 1;
                const pct = Math.round((done / total) * 100);
                const urg = D.tasks.filter(t => t.projectId === p.id && t.priority === 'urgent' && t.status !== 'done').length;
                return `
                  <tr style="cursor:pointer" data-jump-dept="${dId}" data-jump-proj="${p.id}">
                    <td style="font-weight:700"><span class="tt-proj-dot" style="background:${p.color};display:inline-block;margin-right:7px"></span>${esc(p.name)}</td>
                    <td><span class="tt-dept-chip is-${dId}">${esc(d ? d.label : dId)}</span></td>
                    <td><span class="tt-status-badge is-doing">In progress</span></td>
                    <td>${p.leads.map(id => avatarHtml(id, 20)).join(' ')}</td>
                    <td>${Math.max(0, total - done)}</td>
                    <td>${urg ? `<span class="tt-urgent-pill">${urg}</span>` : '0'}</td>
                    <td>${pct}%</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
    } else if (state.allTeamsTab === 'by-board') {
      const boards = ['design', 'development', 'seo', 'bridge-local'];
      inner = `
        <div style="display:flex;flex-direction:column;gap:22px">
          ${boards.map(bId => {
            const d = D.departments.find(x => x.id === bId);
            const projs = D.projects.filter(p => p.departments.includes(bId)).slice(0, 3);
            return `
              <div>
                <div style="display:flex;align-items:center;gap:8px;font-weight:700;font-size:15px;margin-bottom:10px">
                  <span class="tt-dot" style="background:${d.dot};width:9px;height:9px;border-radius:50%"></span>
                  ${esc(d.label)}
                  <span style="font-size:12px;font-weight:500;color:var(--tt-text-muted)">${d.count} projects</span>
                </div>
                <div class="tt-cards-grid">
                  ${projs.map(p => `
                    <div class="tt-client-card" data-jump-dept="${bId}" data-jump-proj="${p.id}">
                      <div style="font-weight:700">${esc(p.name)}</div>
                      <div style="font-size:12px;color:var(--tt-text-muted)">${p.doneCounts[bId] || 0} / ${p.totalCounts[bId] || 0} tasks done</div>
                    </div>
                  `).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else if (state.allTeamsTab === 'by-team') {
      const teams = ['Bridge Local', 'Design', 'Development', 'SEO', 'Manager'];
      const filteredTeams = state.teamFilter === 'all' ? teams : teams.filter(t => t === state.teamFilter);
      inner = `
        <div class="tt-toolbar">
          <div class="tt-toolbar-left">
            ${['all', ...teams].map(t => `
              <button class="tt-filter-pill ${state.teamFilter === t ? 'is-active' : ''}" data-team-filter="${t}" type="button">${t === 'all' ? 'All teams' : t}</button>
            `).join('')}
          </div>
        </div>
        <div style="display:flex;flex-direction:column;gap:20px">
          ${filteredTeams.map(team => {
            const mems = Object.values(D.members).filter(m => m.team === team);
            return `
              <div>
                <div style="font-weight:700;font-size:14px;margin-bottom:10px">${esc(team)} <span style="color:var(--tt-text-muted);font-weight:500">${mems.length}</span></div>
                <div class="tt-cards-grid">
                  ${mems.map(m => {
                    const openC = D.tasks.filter(t => t.assignees.includes(m.id) && t.status !== 'done').length;
                    const doingC = D.tasks.filter(t => t.assignees.includes(m.id) && t.status === 'doing').length;
                    const urgC = D.tasks.filter(t => t.assignees.includes(m.id) && t.priority === 'urgent' && t.status !== 'done').length;
                    return `
                      <div class="tt-client-card" style="cursor:default">
                        <div style="display:flex;align-items:center;gap:12px">
                          ${avatarHtml(m.id, 38)}
                          <div>
                            <div style="font-weight:700;font-size:14px">${esc(m.name)}</div>
                            <div style="font-size:12px;color:var(--tt-text-muted)">${openC} open</div>
                          </div>
                        </div>
                        <div style="display:flex;gap:6px;flex-wrap:wrap">
                          <span class="tt-status-badge is-doing" style="font-size:10px">${doingC} doing</span>
                          ${urgC ? `<span class="tt-urgent-pill">${urgC} urgent</span>` : ''}
                        </div>
                        <button class="tt-btn-outline" data-open-member-board="${m.id}" type="button">Open their board &rsaquo;</button>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      `;
    } else {
      inner = `
        <div class="tt-table-wrap">
          <table class="tt-table">
            <thead>
              <tr><th>Member</th><th>Team</th><th>Open</th><th>Doing</th><th>Urgent</th><th></th></tr>
            </thead>
            <tbody>
              ${Object.values(D.members).map(m => {
                const openC = D.tasks.filter(t => t.assignees.includes(m.id) && t.status !== 'done').length;
                const doingC = D.tasks.filter(t => t.assignees.includes(m.id) && t.status === 'doing').length;
                const urgC = D.tasks.filter(t => t.assignees.includes(m.id) && t.priority === 'urgent' && t.status !== 'done').length;
                return `
                  <tr>
                    <td style="display:flex;align-items:center;gap:8px;font-weight:600">${avatarHtml(m.id, 24)} ${esc(m.name)}</td>
                    <td>${esc(m.team)}</td>
                    <td>${openC}</td>
                    <td>${doingC}</td>
                    <td>${urgC}</td>
                    <td><button class="tt-btn-outline" style="padding:4px 10px;font-size:11.5px" data-open-member-board="${m.id}" type="button">Open their board &rsaquo;</button></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;
    }

    return `
      <div class="tt-container">
        <div class="tt-subtabs" style="border-bottom:none;margin-bottom:8px">
          ${tabs.map(t => `
            <button class="tt-subtab ${state.allTeamsTab === t.id ? 'is-active' : ''}" data-all-teams-tab="${t.id}" type="button">${esc(t.label)}</button>
          `).join('')}
        </div>
        ${inner}
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     What Changed (Activity Feed)
     ------------------------------------------------------------------------ */
  function renderActivityPage() {
    let feed = [...D.activityFeed];
    if (state.actBoardFilter !== 'all') feed = feed.filter(f => f.board === state.actBoardFilter);
    if (state.actUserFilter !== 'all') feed = feed.filter(f => f.email === state.actUserFilter);

    return `
      <div class="tt-container">
        <div class="tt-ws-header">
          <div>
            <h1 class="tt-page-title">What changed</h1>
            <p class="tt-page-sub">Every board, newest first. Click a line to open the task it is about.</p>
          </div>
          <button class="tt-btn-primary" id="tt-close-activity" type="button">Done</button>
        </div>

        <div class="tt-toolbar">
          <div class="tt-toolbar-left">
            ${['all', 'design', 'development', 'seo', 'bridge-local'].map(b => `
              <button class="tt-filter-pill ${state.actBoardFilter === b ? 'is-active' : ''}" data-act-board="${b}" type="button">${b === 'all' ? 'All boards' : b}</button>
            `).join('')}
            <select class="bl-select tt-select" id="tt-act-user" style="width:auto;height:32px">
              <option value="all">Everyone</option>
              <option value="holy@kobzza.com" ${state.actUserFilter === 'holy@kobzza.com' ? 'selected' : ''}>holy@kobzza.com</option>
              <option value="anna.k@kobzza.com" ${state.actUserFilter === 'anna.k@kobzza.com' ? 'selected' : ''}>anna.k@kobzza.com</option>
              <option value="juli@kobzza.com" ${state.actUserFilter === 'juli@kobzza.com' ? 'selected' : ''}>juli@kobzza.com</option>
            </select>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:8px">
          ${feed.map(item => {
            const p = D.projects.find(x => x.id === item.projectId);
            return `
              <div class="tt-client-card" data-open-task="${item.taskId}" style="flex-direction:row;align-items:center;justify-content:space-between;flex-wrap:wrap">
                <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                  ${avatarHtml(item.user, 24)}
                  <span style="font-weight:600;font-size:12.5px">${esc(item.email)}</span>
                  <span style="font-size:12.5px;color:var(--tt-text-muted)">${esc(item.action)}</span>
                  <span style="font-weight:600;font-size:12.5px">&ldquo;${esc(item.taskTitle)}&rdquo;</span>
                  <span style="display:inline-flex;align-items:center;gap:5px;font-size:12px;color:var(--tt-text-muted)">
                    <span class="tt-proj-dot" style="background:${p ? p.color : '#8b5cf6'}"></span>
                    ${esc(p ? p.name : '')}
                  </span>
                </div>
                <span style="font-size:11.5px;color:var(--tt-text-soft)">${esc(item.time)}</span>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     Drawers & Modals
     ------------------------------------------------------------------------ */
  function renderOverlays() {
    let html = '';

    if (state.drawer) {
      const isWide = !!state.drawer.wide;
      if (state.drawer.type === 'task-detail') {
        const t = D.tasks.find(x => x.id === state.drawer.taskId);
        if (t) {
          const assigneeName = t.assignees[0] ? (D.members[t.assignees[0]]?.name || t.assignees[0]) : 'Someone';
          const isOther = t.assignees.length > 0 && !t.assignees.includes('HK');
          const tracks = D.deptTracks[t.dept] || D.deptTracks.seo;
          const statuses = D.deptStatuses[t.dept] || D.deptStatuses.seo;

          html += `
            <div class="tt-overlay" id="tt-overlay-close">
              <div class="tt-drawer ${isWide ? 'is-wide' : ''}" onclick="event.stopPropagation()">
                <div class="tt-drawer-head">
                  <div style="font-size:13px;font-weight:700">Task <span style="font-weight:500;color:var(--tt-text-muted)">&middot; added by ${esc(t.addedBy || 'team@kobzza.com')}</span></div>
                  <div style="display:flex;gap:6px">
                    <button class="tt-btn-outline" id="tt-drawer-wide" type="button">${isWide ? 'Narrow' : 'Open it wide'}</button>
                    <button class="tt-icon-btn" id="tt-drawer-close" type="button">&times;</button>
                  </div>
                </div>
                <div class="tt-drawer-body">
                  ${isOther ? `
                    <div class="tt-lock-banner">
                      <span>&#128274;</span>
                      <span>This one is on <strong>${esc(assigneeName)}</strong> — you can read it, comment, move it, and hand it to someone else; every move is in its history with your name. Only they or a manager can change what it says or delete it.</span>
                    </div>
                  ` : ''}
                  <div>
                    <label class="tt-field-label">Task</label>
                    <textarea class="tt-input" rows="2" ${isOther ? 'disabled' : ''}>${esc(t.title)}</textarea>
                  </div>
                  <div>
                    <label class="tt-field-label">Priority</label>
                    <div style="display:flex;gap:6px;flex-wrap:wrap">
                      ${['urgent', 'high', 'medium', 'low', 'none'].map(pr => `
                        <button class="tt-filter-pill ${t.priority === pr ? 'is-active' : ''}" data-edit-prio="${pr}" type="button">${pr === 'none' ? 'No priority' : pr}</button>
                      `).join('')}
                    </div>
                  </div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
                    <div>
                      <label class="tt-field-label">Track</label>
                      <select class="bl-select tt-select" id="tt-edit-track" style="width:100%">
                        ${tracks.map(tr => `<option value="${tr.id}" ${t.track === tr.id ? 'selected' : ''}>${esc(tr.label)}</option>`).join('')}
                      </select>
                    </div>
                    <div>
                      <label class="tt-field-label">Status</label>
                      <select class="bl-select tt-select" id="tt-edit-status" style="width:100%">
                        ${statuses.map(st => `<option value="${st.id}" ${t.status === st.id ? 'selected' : ''}>${esc(st.label)}</option>`).join('')}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label class="tt-field-label">Notes</label>
                    <textarea class="tt-input" rows="3" ${isOther ? 'disabled' : ''} placeholder="Links, findings, what was agreed…">${esc(t.notes || '')}</textarea>
                  </div>
                  <div>
                    <label class="tt-field-label">Comments</label>
                    <div style="display:flex;gap:8px">
                      <input class="tt-input" id="tt-comment-input" type="text" placeholder="Write a comment…" />
                      <button class="tt-btn-primary" id="tt-comment-send" type="button">Comment</button>
                    </div>
                  </div>
                </div>
                <div class="tt-drawer-foot">
                  <button class="tt-btn-outline" id="tt-drawer-close-foot" type="button">Close</button>
                </div>
              </div>
            </div>
          `;
        }
      } else if (state.drawer.type === 'new-task') {
        const dept = ['design', 'development', 'seo', 'bridge-local'].includes(state.topBoard) ? state.topBoard : 'seo';
        const tracks = D.deptTracks[dept] || D.deptTracks.seo;
        const statuses = D.deptStatuses[dept] || D.deptStatuses.seo;
        html += `
          <div class="tt-overlay" id="tt-overlay-close">
            <div class="tt-drawer ${isWide ? 'is-wide' : ''}" onclick="event.stopPropagation()">
              <div class="tt-drawer-head">
                <div style="font-size:14px;font-weight:700">New task</div>
                <div style="display:flex;gap:6px">
                  <button class="tt-btn-outline" id="tt-drawer-wide" type="button">${isWide ? 'Narrow' : 'Open it wide'}</button>
                  <button class="tt-icon-btn" id="tt-drawer-close" type="button">&times;</button>
                </div>
              </div>
              <div class="tt-drawer-body">
                <div>
                  <label class="tt-field-label">Task</label>
                  <textarea class="tt-input" id="tt-new-title" rows="2" placeholder="What needs doing?"></textarea>
                </div>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
                  <div>
                    <label class="tt-field-label">Track</label>
                    <select class="bl-select tt-select" id="tt-new-track" style="width:100%">
                      ${tracks.map(tr => `<option value="${tr.id}">${esc(tr.label)}</option>`).join('')}
                    </select>
                  </div>
                  <div>
                    <label class="tt-field-label">Status</label>
                    <select class="bl-select tt-select" id="tt-new-status" style="width:100%">
                      ${statuses.map(st => `<option value="${st.id}" ${state.drawer.defaultStatus === st.id ? 'selected' : ''}>${esc(st.label)}</option>`).join('')}
                    </select>
                  </div>
                </div>
                <div>
                  <label class="tt-field-label">Assigned to</label>
                  <select class="bl-select tt-select" id="tt-new-assignee" style="width:100%">
                    <option value="">Unassigned</option>
                    ${Object.values(D.members).map(m => `<option value="${m.id}">${esc(m.name)}</option>`).join('')}
                  </select>
                </div>
                <div>
                  <label class="tt-field-label">Notes</label>
                  <textarea class="tt-input" id="tt-new-notes" rows="3" placeholder="Links, findings, what was agreed…"></textarea>
                </div>
              </div>
              <div class="tt-drawer-foot">
                <button class="tt-btn-outline" id="tt-drawer-close-foot" type="button">Cancel</button>
                <button class="tt-btn-primary" id="tt-create-task-submit" type="button">Add task</button>
              </div>
            </div>
          </div>
        `;
      }
    }

    if (state.modal) {
      if (state.modal.type === 'new-project' || state.modal.type === 'client-details') {
        const isEdit = state.modal.type === 'client-details';
        const proj = isEdit ? D.projects.find(p => p.id === state.modal.projectId) : null;
        html += `
          <div class="tt-overlay is-center" id="tt-modal-close">
            <div class="tt-modal" onclick="event.stopPropagation()">
              <div class="tt-drawer-head">
                <div style="font-weight:700;font-size:14px">${isEdit ? 'Rename project' : 'New project'}</div>
                <button class="tt-icon-btn" id="tt-modal-x" type="button">&times;</button>
              </div>
              <div class="tt-drawer-body">
                <div>
                  <label class="tt-field-label">Client / project</label>
                  <input class="tt-input" id="tt-m-proj-name" type="text" placeholder="Acme Plumbing" value="${esc(proj ? proj.name : '')}" />
                </div>
                <div>
                  <label class="tt-field-label">Departments</label>
                  <div style="display:flex;gap:6px;flex-wrap:wrap">
                    ${['design', 'development', 'seo', 'bridge-local'].map(dId => {
                      const d = D.departments.find(x => x.id === dId);
                      const active = proj ? proj.departments.includes(dId) : dId === state.topBoard;
                      return `<span class="tt-filter-pill ${active ? 'is-active' : ''}">${esc(d ? d.label : dId)}</span>`;
                    }).join('')}
                  </div>
                </div>
                <div>
                  <label class="tt-field-label">Folder</label>
                  <div style="display:flex;gap:6px;flex-wrap:wrap">
                    ${['None', 'Full', 'Standard', 'Local'].map(f => `
                      <span class="tt-filter-pill ${(proj?.folder || 'Full') === f ? 'is-active' : ''}">${f}</span>
                    `).join('')}
                  </div>
                </div>
              </div>
              <div class="tt-drawer-foot">
                <button class="tt-btn-outline" id="tt-modal-cancel" type="button">Cancel</button>
                <button class="tt-btn-primary" id="tt-modal-save" type="button">${isEdit ? 'Save' : 'Create'}</button>
              </div>
            </div>
          </div>
        `;
      }
    }

    if (state.memberModalId) {
      html += `
        <div class="tt-overlay is-center" id="tt-member-modal-close">
          <div class="tt-modal is-xl" onclick="event.stopPropagation()" style="padding:20px;overflow-y:auto">
            <div style="display:flex;justify-content:flex-end;margin-bottom:6px">
              <button class="tt-icon-btn" id="tt-member-modal-x" type="button">&times;</button>
            </div>
            ${renderMemberBoardInner(state.memberModalId, true)}
          </div>
        </div>
      `;
    }

    return html;
  }

  /* ------------------------------------------------------------------------
     Main Render & Event Wiring
     ------------------------------------------------------------------------ */
  function render(root, opts) {
    if (opts && typeof opts.onExit === 'function') state.onExit = opts.onExit;
    if (opts && opts.board) state.topBoard = opts.board;
    if (['design', 'development', 'seo', 'bridge-local'].includes(state.topBoard)) {
      state.lastDept = state.topBoard;
    }
    const activeDept = ['design', 'development', 'seo', 'bridge-local'].includes(state.topBoard)
      ? state.topBoard
      : state.lastDept;

    let rightPane = '';
    if (state.showActivity) {
      rightPane = renderActivityPage();
    } else if (state.topBoard === 'projects') {
      rightPane = renderProjectsPage();
    } else if (state.topBoard === 'all-teams') {
      rightPane = renderAllTeams();
    } else {
      rightPane = state.sidebarMode === 'my-tasks'
        ? renderMemberBoardInner('HK', false)
        : state.sidebarMode === 'incoming'
          ? renderIncoming(activeDept)
          : renderProjectWorkspace(activeDept);
    }

    root.innerHTML = `
      <div class="tt-shell">
        <div class="tt-body">
          ${renderSidebar(activeDept)}
          <div class="tt-right-shell">
            ${renderHeader()}
            ${rightPane}
          </div>
        </div>
        ${renderOverlays()}
      </div>
    `;

    bindEvents(root);
    saveTtState();
    if (typeof window.BL_UPGRADE_SELECTS === 'function') {
      window.BL_UPGRADE_SELECTS(root);
    }
  }

  function bindEvents(root) {
    const rerender = () => render(root);

    root.querySelector('#tt-brand-home')?.addEventListener('click', () => {
      state.showActivity = false;
      state.topBoard = 'seo';
      state.sidebarMode = 'project';
      rerender();
    });

    root.querySelectorAll('[data-board]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.showActivity = false;
        state.topBoard = btn.dataset.board;
        state.sidebarMode = 'project';
        state.subTab = state.topBoard === 'seo' ? 'all' : 'Tasks';
        state.clientDetailId = null;
        rerender();
      });
    });

    root.querySelector('#tt-btn-activity')?.addEventListener('click', () => {
      state.showActivity = !state.showActivity;
      rerender();
    });

    root.querySelector('#tt-close-activity')?.addEventListener('click', () => {
      state.showActivity = false;
      rerender();
    });

    root.querySelector('#tt-btn-theme')?.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') || 'light';
      const next = cur === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      rerender();
    });

    root.querySelector('#tt-btn-back-platform')?.addEventListener('click', () => {
      if (typeof state.onExit === 'function') state.onExit();
    });

    // Sidebar
    root.querySelector('#tt-btn-my-tasks')?.addEventListener('click', () => {
      state.showActivity = false;
      if (!['design', 'development', 'seo', 'bridge-local'].includes(state.topBoard)) {
        state.topBoard = state.lastDept;
      }
      state.sidebarMode = 'my-tasks';
      rerender();
    });
    root.querySelector('#tt-btn-incoming')?.addEventListener('click', () => {
      state.showActivity = false;
      if (!['design', 'development', 'seo', 'bridge-local'].includes(state.topBoard)) {
        state.topBoard = state.lastDept;
      }
      state.sidebarMode = 'incoming';
      rerender();
    });
    root.querySelectorAll('[data-select-proj]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.showActivity = false;
        if (!['design', 'development', 'seo', 'bridge-local'].includes(state.topBoard)) {
          state.topBoard = state.lastDept;
        }
        state.sidebarMode = 'project';
        state.selectedProjectId = btn.dataset.selectProj;
        state.memberFilter = 'all';
        rerender();
      });
    });

    root.querySelector('#tt-proj-search')?.addEventListener('input', e => {
      state.projSearch = e.target.value;
      rerender();
      const inp = root.querySelector('#tt-proj-search');
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });
    root.querySelector('#tt-proj-group')?.addEventListener('change', e => { state.projGroup = e.target.value; rerender(); });
    root.querySelector('#tt-proj-sort')?.addEventListener('change', e => { state.projSort = e.target.value; rerender(); });

    // Workspace sub-tabs & toolbar
    root.querySelectorAll('[data-subtab]').forEach(btn => {
      btn.addEventListener('click', () => { state.subTab = btn.dataset.subtab; rerender(); });
    });
    root.querySelectorAll('[data-view-mode]').forEach(btn => {
      btn.addEventListener('click', () => { state.viewMode = btn.dataset.viewMode; rerender(); });
    });
    root.querySelectorAll('[data-prio]').forEach(btn => {
      btn.addEventListener('click', () => { state.priorityFilter = btn.dataset.prio; rerender(); });
    });
    root.querySelector('#tt-toggle-hide-done')?.addEventListener('click', () => { state.hideDone = !state.hideDone; rerender(); });
    root.querySelector('#tt-task-search')?.addEventListener('input', e => {
      state.taskSearch = e.target.value;
      rerender();
      const inp = root.querySelector('#tt-task-search');
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });
    root.querySelectorAll('[data-member-filter]').forEach(btn => {
      btn.addEventListener('click', () => { state.memberFilter = btn.dataset.memberFilter; rerender(); });
    });

    // Jump to department/project
    root.querySelectorAll('[data-jump-dept]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        state.showActivity = false;
        state.topBoard = btn.dataset.jumpDept;
        state.sidebarMode = 'project';
        state.selectedProjectId = btn.dataset.jumpProj;
        state.subTab = state.topBoard === 'seo' ? 'all' : 'Tasks';
        rerender();
      });
    });

    // Toggle task complete & open task drawer
    root.querySelectorAll('[data-toggle-task]').forEach(btn => {
      btn.addEventListener('click', e => {
        e.stopPropagation();
        const t = D.tasks.find(x => x.id === btn.dataset.toggleTask);
        if (t) {
          t.status = t.status === 'done' ? 'todo' : 'done';
          rerender();
        }
      });
    });
    root.querySelectorAll('[data-open-task]').forEach(el => {
      el.addEventListener('click', () => {
        state.drawer = { type: 'task-detail', taskId: el.dataset.openTask, wide: false };
        rerender();
      });
    });

    // New task
    root.querySelector('#tt-btn-new-task')?.addEventListener('click', () => {
      state.drawer = { type: 'new-task', defaultStatus: 'todo', wide: false };
      rerender();
    });
    root.querySelectorAll('[data-add-status]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.drawer = { type: 'new-task', defaultStatus: btn.dataset.addStatus, wide: false };
        rerender();
      });
    });

    // Checkpoints & Ongoing
    root.querySelectorAll('[data-cp-q]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = `${state.selectedProjectId}:${state.topBoard}`;
        D.checkpointsState[key] = D.checkpointsState[key] || {};
        D.checkpointsState[key][btn.dataset.cpQ] = btn.dataset.cpVal;
        rerender();
      });
    });
    root.querySelectorAll('[data-toggle-ongoing]').forEach(btn => {
      btn.addEventListener('click', () => {
        const og = D.ongoingTasks.find(x => x.id === btn.dataset.toggleOngoing);
        if (og) { og.doneThisPeriod = !og.doneThisPeriod; rerender(); }
      });
    });

    // Projects directory
    root.querySelectorAll('[data-pdir-dept]').forEach(btn => {
      btn.addEventListener('click', () => { state.projDeptFilter = btn.dataset.pdirDept; rerender(); });
    });
    root.querySelector('#tt-pdir-sort')?.addEventListener('change', e => { state.projDirSort = e.target.value; rerender(); });
    root.querySelector('#tt-pdir-search')?.addEventListener('input', e => {
      state.projDirSearch = e.target.value;
      rerender();
      const inp = root.querySelector('#tt-pdir-search');
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });
    root.querySelectorAll('[data-open-client]').forEach(card => {
      card.addEventListener('click', () => { state.clientDetailId = card.dataset.openClient; rerender(); });
    });
    root.querySelector('#tt-back-all-projects')?.addEventListener('click', () => { state.clientDetailId = null; rerender(); });
    root.querySelector('#tt-btn-client-depts')?.addEventListener('click', () => {
      state.modal = { type: 'client-details', projectId: state.clientDetailId };
      rerender();
    });

    // All teams
    root.querySelectorAll('[data-all-teams-tab]').forEach(btn => {
      btn.addEventListener('click', () => { state.allTeamsTab = btn.dataset.allTeamsTab; rerender(); });
    });
    root.querySelectorAll('[data-team-filter]').forEach(btn => {
      btn.addEventListener('click', () => { state.teamFilter = btn.dataset.teamFilter; rerender(); });
    });
    root.querySelectorAll('[data-open-member-board]').forEach(btn => {
      btn.addEventListener('click', () => { state.memberModalId = btn.dataset.openMemberBoard; rerender(); });
    });

    // My tasks view switch
    root.querySelectorAll('[data-my-view]').forEach(btn => {
      btn.addEventListener('click', () => { state.myTasksView = btn.dataset.myView; rerender(); });
    });
    root.querySelectorAll('[data-my-proj]').forEach(btn => {
      btn.addEventListener('click', () => { state.myTasksProjectFilter = btn.dataset.myProj; rerender(); });
    });

    // Activity filters
    root.querySelectorAll('[data-act-board]').forEach(btn => {
      btn.addEventListener('click', () => { state.actBoardFilter = btn.dataset.actBoard; rerender(); });
    });
    root.querySelector('#tt-act-user')?.addEventListener('change', e => { state.actUserFilter = e.target.value; rerender(); });

    // Drawer / Modal controls
    const closeDrawer = () => { state.drawer = null; rerender(); };
    root.querySelector('#tt-overlay-close')?.addEventListener('click', closeDrawer);
    root.querySelector('#tt-drawer-close')?.addEventListener('click', closeDrawer);
    root.querySelector('#tt-drawer-close-foot')?.addEventListener('click', closeDrawer);
    root.querySelector('#tt-drawer-wide')?.addEventListener('click', () => {
      if (state.drawer) { state.drawer.wide = !state.drawer.wide; rerender(); }
    });

    root.querySelector('#tt-edit-status')?.addEventListener('change', e => {
      const t = D.tasks.find(x => x.id === state.drawer?.taskId);
      if (t) { t.status = e.target.value; rerender(); }
    });
    root.querySelector('#tt-edit-track')?.addEventListener('change', e => {
      const t = D.tasks.find(x => x.id === state.drawer?.taskId);
      if (t) { t.track = e.target.value; rerender(); }
    });
    root.querySelectorAll('[data-edit-prio]').forEach(btn => {
      btn.addEventListener('click', () => {
        const t = D.tasks.find(x => x.id === state.drawer?.taskId);
        if (t) { t.priority = btn.dataset.editPrio; rerender(); }
      });
    });

    root.querySelector('#tt-create-task-submit')?.addEventListener('click', () => {
      const title = root.querySelector('#tt-new-title')?.value.trim();
      if (!title) return;
      const dept = ['design', 'development', 'seo', 'bridge-local'].includes(state.topBoard) ? state.topBoard : 'seo';
      const assignee = root.querySelector('#tt-new-assignee')?.value;
      D.tasks.unshift({
        id: 't' + Date.now(),
        projectId: state.selectedProjectId,
        dept,
        track: root.querySelector('#tt-new-track')?.value || 'Tasks',
        status: root.querySelector('#tt-new-status')?.value || 'todo',
        title,
        priority: 'medium',
        assignees: assignee ? [assignee] : [],
        overdue: '',
        notes: root.querySelector('#tt-new-notes')?.value || ''
      });
      state.drawer = null;
      rerender();
    });

    root.querySelector('#tt-btn-new-project')?.addEventListener('click', () => {
      state.modal = { type: 'new-project' };
      rerender();
    });
    const closeModal = () => { state.modal = null; rerender(); };
    root.querySelector('#tt-modal-close')?.addEventListener('click', closeModal);
    root.querySelector('#tt-modal-x')?.addEventListener('click', closeModal);
    root.querySelector('#tt-modal-cancel')?.addEventListener('click', closeModal);
    root.querySelector('#tt-modal-save')?.addEventListener('click', () => {
      const name = root.querySelector('#tt-m-proj-name')?.value.trim();
      if (name && state.modal?.type === 'client-details') {
        const p = D.projects.find(x => x.id === state.modal.projectId);
        if (p) p.name = name;
      } else if (name && state.modal?.type === 'new-project') {
        const dept = ['design', 'development', 'seo', 'bridge-local'].includes(state.topBoard) ? state.topBoard : 'seo';
        const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
        D.projects.unshift({
          id,
          name,
          color: '#635bff',
          folder: 'Full',
          tier: 'FULL',
          leads: ['HK'],
          departments: [dept],
          doneCounts: { [dept]: 0 },
          totalCounts: { [dept]: 0 },
          ongoingCounts: {}
        });
        state.selectedProjectId = id;
      }
      state.modal = null;
      rerender();
    });

    const closeMemberModal = () => { state.memberModalId = null; rerender(); };
    root.querySelector('#tt-member-modal-close')?.addEventListener('click', closeMemberModal);
    root.querySelector('#tt-member-modal-x')?.addEventListener('click', closeMemberModal);

    // Horizontal mouse-wheel & drag-to-scroll on Kanban boards
    root.querySelectorAll('.tt-board').forEach(board => {
      board.addEventListener('wheel', e => {
        if (board.scrollWidth > board.clientWidth && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          board.scrollLeft += e.deltaY;
        }
      }, { passive: false });

      let isDown = false;
      let startX = 0;
      let scrollStart = 0;
      let moved = false;

      board.addEventListener('mousedown', e => {
        if (e.button !== 0 || e.target.closest('button, input, textarea, select, a')) return;
        isDown = true;
        moved = false;
        startX = e.pageX;
        scrollStart = board.scrollLeft;
        board.classList.add('is-grabbing');
      });

      window.addEventListener('mousemove', e => {
        if (!isDown) return;
        const dx = e.pageX - startX;
        if (Math.abs(dx) > 4) moved = true;
        board.scrollLeft = scrollStart - dx;
      });

      window.addEventListener('mouseup', () => {
        if (!isDown) return;
        isDown = false;
        board.classList.remove('is-grabbing');
        if (moved) {
          const suppress = ev => { ev.stopPropagation(); ev.preventDefault(); };
          board.addEventListener('click', suppress, { capture: true, once: true });
          setTimeout(() => board.removeEventListener('click', suppress, { capture: true }), 0);
        }
      });
    });
  }

  return { render };
})();
