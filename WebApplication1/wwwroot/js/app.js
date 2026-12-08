// TACBOARD CS2 Application Controller
(() => {
  const state = {
    tactics: [],
    activeTactic: null,
    activePhaseIndex: 0,
    dirty: false,
    filters: {
      map: 'all',
      side: 'all',
      search: ''
    },
    lineupFilters: {
      type: 'all',
      side: 'all',
      showPins: false
    },
    activeLineup: null,
    activeLineupMode: 'aim',
    customLineupImages: {},
    editingRosterSlot: null,
    undoStack: [],
    redoStack: [],
    board: null
  };

  const $ = (id) => document.getElementById(id);

  const USE_LOCAL_STORAGE = !!window.TACBOARD_STATIC || window.location.protocol === 'file:';
  const STORAGE_KEY_TACTICS = 'tacboard_cs2_tactics_v1';
  const STORAGE_KEY_SEED_REV = 'tacboard_cs2_seed_rev';
  const CURRENT_SEED_REV = '2';

  // ===== API =====
  const remoteApi = {
    async list() {
      const params = new URLSearchParams();
      if (state.filters.map !== 'all') params.set('map', state.filters.map);
      if (state.filters.side !== 'all') params.set('side', state.filters.side);
      if (state.filters.search.trim()) params.set('search', state.filters.search.trim());
      const res = await fetch(`/api/tactics?${params.toString()}`);
      if (!res.ok) throw new Error('無法載入戰術清單');
      return res.json();
    },
    async create(tactic) {
      const res = await fetch('/api/tactics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tactic)
      });
      if (!res.ok) throw new Error('新增失敗');
      return res.json();
    },
    async update(id, tactic) {
      const res = await fetch(`/api/tactics/${encodeURIComponent(id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tactic)
      });
      if (!res.ok) throw new Error('儲存失敗');
      return res.json();
    },
    async duplicate(id) {
      const res = await fetch(`/api/tactics/${encodeURIComponent(id)}/duplicate`, { method: 'POST' });
      if (!res.ok) throw new Error('複製失敗');
      return res.json();
    },
    async remove(id) {
      const res = await fetch(`/api/tactics/${encodeURIComponent(id)}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('刪除失敗');
    },
    async importList(list) {
      const res = await fetch('/api/tactics/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(list)
      });
      if (!res.ok) throw new Error('匯入失敗');
      return res.json();
    },
    async exportAll() {
      const res = await fetch('/api/tactics/export');
      if (!res.ok) throw new Error('匯出失敗');
      return res.json();
    }
  };

  const localTacticStore = {
    _genId() {
      if (window.crypto?.randomUUID) {
        return window.crypto.randomUUID().replace(/-/g, '').slice(0, 10);
      }
      return (Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)).slice(0, 10);
    },
    _clone(obj) {
      return JSON.parse(JSON.stringify(obj));
    },
    _readAll() {
      const raw = localStorage.getItem(STORAGE_KEY_TACTICS);
      if (raw === null) {
        const seeds = window.createSeedTactics ? window.createSeedTactics() : [];
        this._writeAll(seeds);
        localStorage.setItem(STORAGE_KEY_SEED_REV, CURRENT_SEED_REV);
        return this._clone(seeds);
      }
      try {
        const parsed = JSON.parse(raw);
        let items = Array.isArray(parsed) ? parsed : [];
        if (localStorage.getItem(STORAGE_KEY_SEED_REV) !== CURRENT_SEED_REV && window.createSeedTactics) {
          const freshSeeds = window.createSeedTactics();
          const seedMap = new Map(freshSeeds.map(s => [s.id, s]));
          items = items.map(t => seedMap.has(t.id) ? this._clone(seedMap.get(t.id)) : t);
          this._writeAll(items);
          localStorage.setItem(STORAGE_KEY_SEED_REV, CURRENT_SEED_REV);
        }
        return items;
      } catch {
        const seeds = window.createSeedTactics ? window.createSeedTactics() : [];
        this._writeAll(seeds);
        localStorage.setItem(STORAGE_KEY_SEED_REV, CURRENT_SEED_REV);
        return this._clone(seeds);
      }
    },
    _writeAll(items) {
      try {
        localStorage.setItem(STORAGE_KEY_TACTICS, JSON.stringify(items));
      } catch {
        throw new Error('瀏覽器儲存空間已滿，請先匯出 JSON 備份並清理舊戰術');
      }
    },
    async list() {
      let items = this._readAll();
      const mapFilter = state.filters.map;
      const sideFilter = state.filters.side;
      const searchFilter = state.filters.search.trim().toLowerCase();

      if (mapFilter && mapFilter !== 'all') {
        items = items.filter(t => String(t.mapId || '').toLowerCase() === mapFilter.toLowerCase());
      }
      if (sideFilter && sideFilter !== 'all') {
        items = items.filter(t => String(t.side || '').toLowerCase() === sideFilter.toLowerCase());
      }
      if (searchFilter) {
        items = items.filter(t => {
          const title = String(t.title || '').toLowerCase();
          const notes = String(t.notes || '').toLowerCase();
          const tags = Array.isArray(t.tags) ? t.tags : [];
          return title.includes(searchFilter) ||
            notes.includes(searchFilter) ||
            tags.some(tag => String(tag || '').toLowerCase().includes(searchFilter));
        });
      }

      return items.sort((a, b) => (Date.parse(b.updatedAt || 0) || 0) - (Date.parse(a.updatedAt || 0) || 0));
    },
    async create(tactic) {
      const items = this._readAll();
      const created = this._clone(tactic);
      const nowIso = new Date().toISOString();
      created.id = String(created.id || '').trim() || this._genId();
      created.createdAt = nowIso;
      created.updatedAt = nowIso;
      items.unshift(created);
      this._writeAll(items);
      return this._clone(created);
    },
    async update(id, tactic) {
      const items = this._readAll();
      const targetId = String(id || '').toLowerCase();
      const idx = items.findIndex(t => String(t.id || '').toLowerCase() === targetId);
      if (idx < 0) throw new Error('儲存失敗');

      const next = this._clone(tactic);
      next.id = items[idx].id;
      next.createdAt = items[idx].createdAt || new Date().toISOString();
      next.updatedAt = new Date().toISOString();
      items[idx] = next;
      this._writeAll(items);
      return this._clone(next);
    },
    async duplicate(id) {
      const items = this._readAll();
      const targetId = String(id || '').toLowerCase();
      const src = items.find(t => String(t.id || '').toLowerCase() === targetId);
      if (!src) throw new Error('複製失敗');

      const clone = this._clone(src);
      const nowIso = new Date().toISOString();
      clone.id = this._genId();
      clone.title = `${src.title || '未命名戰術'} (副本)`;
      clone.createdAt = nowIso;
      clone.updatedAt = nowIso;
      items.unshift(clone);
      this._writeAll(items);
      return this._clone(clone);
    },
    async remove(id) {
      const items = this._readAll();
      const targetId = String(id || '').toLowerCase();
      const next = items.filter(t => String(t.id || '').toLowerCase() !== targetId);
      if (next.length !== items.length) {
        this._writeAll(next);
      }
    },
    async importList(list) {
      const items = this._readAll();
      let count = 0;
      for (const item of list) {
        const imported = this._clone(item);
        const nowIso = new Date().toISOString();
        imported.id = this._genId();
        imported.createdAt = nowIso;
        imported.updatedAt = nowIso;
        items.unshift(imported);
        count++;
      }
      this._writeAll(items);
      return { imported: count };
    },
    async exportAll() {
      return this._readAll();
    }
  };

  const api = USE_LOCAL_STORAGE ? localTacticStore : remoteApi;

  const localLineupImageStore = {
    dbName: 'tacboard_cs2_media',
    storeName: 'lineup_overrides',
    _memoryFallback: {},
    _openDb() {
      return new Promise((resolve, reject) => {
        if (!window.indexedDB) {
          reject(new Error('IndexedDB unavailable'));
          return;
        }
        const req = window.indexedDB.open(this.dbName, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(this.storeName)) {
            db.createObjectStore(this.storeName, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error || new Error('IndexedDB open error'));
      });
    },
    async loadAll() {
      try {
        const db = await this._openDb();
        return await new Promise((resolve, reject) => {
          const tx = db.transaction(this.storeName, 'readonly');
          const store = tx.objectStore(this.storeName);
          const req = store.getAll();
          req.onsuccess = () => {
            const map = {};
            (req.result || []).forEach(rec => {
              if (rec?.id && rec?.entry) map[rec.id] = rec.entry;
            });
            resolve(map);
          };
          req.onerror = () => reject(req.error);
        });
      } catch {
        return { ...this._memoryFallback };
      }
    },
    async saveSlot(lineupId, slot, dataUrl) {
      try {
        const db = await this._openDb();
        return await new Promise((resolve, reject) => {
          const tx = db.transaction(this.storeName, 'readwrite');
          const store = tx.objectStore(this.storeName);
          const getReq = store.get(lineupId);
          getReq.onsuccess = () => {
            const existing = getReq.result?.entry || {};
            const entry = { ...existing, [slot]: dataUrl };
            const putReq = store.put({ id: lineupId, entry });
            putReq.onsuccess = () => resolve({ entry });
            putReq.onerror = () => reject(putReq.error);
          };
          getReq.onerror = () => reject(getReq.error);
        });
      } catch {
        const existing = this._memoryFallback[lineupId] || {};
        const entry = { ...existing, [slot]: dataUrl };
        this._memoryFallback[lineupId] = entry;
        return { entry };
      }
    }
  };

  function toast(msg, type = 'info') {
    const container = $('toastContainer');
    const el = document.createElement('div');
    el.className = `sf-toast sf-toast-${type}`;
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => el.classList.add('show'), 10);
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 200);
    }, 2200);
  }

  // ===== Undo / Redo =====
  function pushUndo() {
    if (!state.activeTactic) return;
    state.undoStack.push(JSON.stringify(state.activeTactic.phases));
    if (state.undoStack.length > 40) state.undoStack.shift();
    state.redoStack = [];
    updateHistoryButtons();
  }

  function undo() {
    if (!state.activeTactic || state.undoStack.length === 0) return;
    state.redoStack.push(JSON.stringify(state.activeTactic.phases));
    state.activeTactic.phases = JSON.parse(state.undoStack.pop());
    if (state.activePhaseIndex >= state.activeTactic.phases.length) {
      state.activePhaseIndex = Math.max(0, state.activeTactic.phases.length - 1);
    }
    markDirty();
    syncBoardToPhase();
    renderPhasesBar();
    renderUtilitySummary();
    updateHistoryButtons();
  }

  function redo() {
    if (!state.activeTactic || state.redoStack.length === 0) return;
    state.undoStack.push(JSON.stringify(state.activeTactic.phases));
    state.activeTactic.phases = JSON.parse(state.redoStack.pop());
    markDirty();
    syncBoardToPhase();
    renderPhasesBar();
    renderUtilitySummary();
    updateHistoryButtons();
  }

  function updateHistoryButtons() {
    $('btnUndo').disabled = state.undoStack.length === 0;
    $('btnRedo').disabled = state.redoStack.length === 0;
  }

  function markDirty(isDirty = true) {
    state.dirty = isDirty;
    const badge = $('saveStatusBadge');
    const txt = $('saveStatusText');
    badge.className = `tb-sync-state ${isDirty ? 'dirty' : 'saved'}`;
    txt.textContent = isDirty ? '未儲存' : '已儲存';
  }

  // ===== Init =====
  async function init() {
    state.board = new TacticalBoard($('tacticalCanvas'), {
      onBeforeMutate: () => pushUndo(),
      onMutate: () => {
        markDirty();
        renderUtilitySummary();
      },
      onSelectionChange: (sel) => renderSelectionInspector(sel),
      onZoomChange: (z) => {
        $('hudZoom').textContent = `${Math.round(z * 100)}%`;
      },
      onCursorMove: (pt) => {
        $('hudCoords').textContent = `${String(pt.x).padStart(3, '0')}, ${String(pt.y).padStart(3, '0')}`;
      },
      onLineupClick: (lineup) => openLineupModal(lineup),
      onPlaybackState: (playing, phaseIdx) => {
        const btn = $('btnPlayTimeline');
        const icon = $('playBtnIcon');
        const label = $('playBtnLabel');
        btn.classList.toggle('is-playing', playing);
        label.textContent = playing ? '停止' : '推演';
        icon.innerHTML = playing
          ? '<rect x="3" y="3" width="8" height="8" rx="1"/>'
          : '<path d="M3.5 2.2 11.8 7l-8.3 4.8V2.2Z"/>';
        if (playing && typeof phaseIdx === 'number') {
          highlightPhaseTab(phaseIdx);
        } else {
          updatePlaybackTabProgress(0, 0);
          highlightPhaseTab(state.activePhaseIndex);
        }
      },
      onPlaybackProgress: (phaseIdx, progress) => updatePlaybackTabProgress(phaseIdx, progress)
    });

    buildMapPills();
    buildColorSwatches();
    bindUIEvents();
    bindKeyboardShortcuts();

    await loadCustomLineupOverrides();
    await reloadPlaybook(true);
  }

  function buildMapPills() {
    const activeBar = $('mapQuickBar');
    const reserveBar = $('mapReserveBar');
    const filterSel = $('filterMapSelect');
    activeBar.innerHTML = '';
    reserveBar.innerHTML = '';
    filterSel.innerHTML = '<option value="all">全部地圖</option>';

    const makePill = (m) => {
      const btn = document.createElement('button');
      btn.className = 'map-pill';
      btn.dataset.mapId = m.id;
      btn.innerHTML = `<img class="map-ico" src="${m.icon}" alt="" onerror="this.style.display='none'" /><span class="mp-en">${m.name}</span><span class="mp-zh">${m.zhName}</span>`;
      btn.addEventListener('click', () => {
        $('mapPickerPopover')?.classList.add('hidden');
        $('btnMapPicker')?.classList.remove('open');
        if (!state.activeTactic) return;
        state.activeTactic.mapId = m.id;
        state.board.setMap(m.id);
        updateActiveMapPill();
        refreshLineupsForMap();
        markDirty();
      });
      return btn;
    };

    Object.values(CS2_MAPS).forEach((m) => {
      const targetBar = m.pool === 'reserve' ? reserveBar : activeBar;
      targetBar.appendChild(makePill(m));

      const opt = document.createElement('option');
      opt.value = m.id;
      opt.textContent = `${m.name} · ${m.zhName}`;
      filterSel.appendChild(opt);
    });
  }

  function updateActiveMapPill() {
    const activeMap = state.activeTactic?.mapId || 'mirage';
    document.querySelectorAll('.map-pill').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.mapId === activeMap);
    });
    const mapObj = CS2_MAPS[activeMap];
    if (mapObj) {
      const hudBadge = $('hudMapBadge');
      if (hudBadge) hudBadge.textContent = `${mapObj.name.toUpperCase()} · ${mapObj.zhName}`;
      const topIcon = $('topMapIcon');
      const topName = $('topMapName');
      const topZh = $('topMapZh');
      if (topIcon) topIcon.src = mapObj.icon;
      if (topName) topName.textContent = mapObj.name.toUpperCase();
      if (topZh) topZh.textContent = mapObj.zhName;

      const floorWrap = $('hudFloorSwitch');
      if (mapObj.lowerRadar) {
        floorWrap.classList.remove('hidden');
        $('btnFloorUpper').classList.add('active');
        $('btnFloorLower').classList.remove('active');
      } else {
        floorWrap.classList.add('hidden');
      }
    }
  }

  function buildColorSwatches() {
    const wrap = $('colorSwatches');
    const palette = [
      ...CS2_PLAYER_COLORS.map(c => ({ hex: c.hex, title: `P${c.slot} ${c.name}` })),
      { hex: '#e05252', title: '紅' },
      { hex: '#e8eaed', title: '白' }
    ];
    wrap.innerHTML = '';
    palette.forEach((c, idx) => {
      const btn = document.createElement('button');
      btn.className = `swatch-btn ${idx === 0 ? 'active' : ''}`;
      btn.style.background = c.hex;
      btn.title = c.title;
      btn.addEventListener('click', () => {
        document.querySelectorAll('.swatch-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.board.setColor(c.hex);
        if (idx < 5) state.board.setActiveSlot(idx + 1);
      });
      wrap.appendChild(btn);
    });
  }

  // ===== Playbook =====
  async function reloadPlaybook(selectFirst = false) {
    try {
      state.tactics = await api.list();
      renderPlaybookList();

      if (selectFirst && state.tactics.length > 0 && !state.activeTactic) {
        selectTactic(state.tactics[0]);
      } else if (state.activeTactic) {
        const match = state.tactics.find(t => t.id === state.activeTactic.id);
        if (!match && state.tactics.length > 0) {
          selectTactic(state.tactics[0]);
        }
      }
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  function renderPlaybookList() {
    const list = $('playbookList');
    $('playbookCount').textContent = `${state.tactics.length}`;

    if (state.tactics.length === 0) {
      list.innerHTML = '<div class="empty-state">無符合條件的戰術</div>';
      return;
    }

    const dupSvg = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><rect x="4.5" y="4.5" width="7" height="7" rx="1"/><path d="M9.5 4.5V3a.8.8 0 0 0-.8-.8H3a.8.8 0 0 0-.8.8v5.7a.8.8 0 0 0 .8.8h1.5"/></svg>';
    const delSvg = '<svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M3.5 3.5l7 7M10.5 3.5l-7 7"/></svg>';

    list.innerHTML = '';
    state.tactics.forEach(t => {
      const mapObj = CS2_MAPS[t.mapId] || CS2_MAPS.mirage;
      const isActive = state.activeTactic?.id === t.id;
      const sideCls = t.side === 'CT' ? 'is-ct' : 'is-t';
      const card = document.createElement('div');
      card.className = `tactic-card ${sideCls} ${isActive ? 'active' : ''}`;
      card.innerHTML = `
        <div class="tactic-card-title">${escapeHtml(t.title)}</div>
        <div class="tactic-card-meta">
          <span class="side-tag ${sideCls}">${t.side}</span>
          <span>${mapObj.name}</span>
          <span>${t.phases?.length || 1} 階段</span>
          <span>${escapeHtml(t.site || '')}</span>
          <div class="card-actions">
            <button class="mini-icon-btn" data-act="dup" title="複製">${dupSvg}</button>
            <button class="mini-icon-btn danger" data-act="del" title="刪除">${delSvg}</button>
          </div>
        </div>
      `;

      card.addEventListener('click', (e) => {
        const actBtn = e.target.closest('[data-act]');
        if (actBtn) {
          e.stopPropagation();
          if (actBtn.dataset.act === 'dup') handleDuplicateTactic(t.id);
          if (actBtn.dataset.act === 'del') handleDeleteTactic(t.id, t.title);
          return;
        }
        selectTactic(t);
      });

      list.appendChild(card);
    });
  }

  function selectTactic(tactic) {
    state.board.stopPlayback();
    state.activeTactic = JSON.parse(JSON.stringify(tactic));
    if (!state.activeTactic.phases || state.activeTactic.phases.length === 0) {
      state.activeTactic.phases = [createEmptyPhase('1. 開局預設', '1:50')];
    }
    if (!state.activeTactic.roster || state.activeTactic.roster.length === 0) {
      state.activeTactic.roster = createDefaultRoster(state.activeTactic.side);
    }

    state.activePhaseIndex = 0;
    state.editingRosterSlot = null;
    state.undoStack = [];
    state.redoStack = [];
    updateHistoryButtons();

    $('tacticTitleInput').value = state.activeTactic.title;
    $('roundTypeSelect').value = state.activeTactic.roundType || 'Full Buy';
    $('siteSelect').value = state.activeTactic.site || 'A';
    $('tacticNotesInput').value = state.activeTactic.Notes ?? state.activeTactic.notes ?? '';

    updateSideToggleUI();
    updateActiveMapPill();
    state.board.setMap(state.activeTactic.mapId);
    syncBoardToPhase();
    renderPhasesBar();
    renderRosterPanel();
    renderUtilitySummary();
    renderPlaybookList();
    refreshLineupsForMap();
    markDirty(false);
  }

  function syncBoardToPhase() {
    if (!state.activeTactic) return;
    const phase = state.activeTactic.phases[state.activePhaseIndex];
    const prevPhase = state.activePhaseIndex > 0
      ? state.activeTactic.phases[state.activePhaseIndex - 1]
      : null;
    state.board.setPhase(phase, prevPhase);
    $('phaseDescInput').value = phase.description || '';
    $('phaseClockInput').value = phase.clock || '1:45';
  }

  function updateSideToggleUI() {
    const side = state.activeTactic?.side || 'T';
    document.body.dataset.side = side;
    $('btnSideT').classList.toggle('active', side === 'T');
    $('btnSideCT').classList.toggle('active', side === 'CT');
  }

  // ===== Timeline =====
  function renderPhasesBar() {
    const container = $('phasesTabs');
    container.innerHTML = '';
    if (!state.activeTactic) return;

    state.activeTactic.phases.forEach((ph, idx) => {
      const tab = document.createElement('div');
      tab.className = `phase-tab ${idx === state.activePhaseIndex ? 'active' : ''}`;
      tab.dataset.idx = idx;
      tab.innerHTML = `
        <span class="phase-clock">${escapeHtml(ph.clock || '1:45')}</span>
        <span class="phase-name">${escapeHtml(ph.name)}</span>
        ${state.activeTactic.phases.length > 1 ? '<button class="phase-del" title="刪除階段">×</button>' : ''}
      `;
      tab.addEventListener('click', (e) => {
        if (e.target.classList.contains('phase-del')) {
          e.stopPropagation();
          pushUndo();
          state.activeTactic.phases.splice(idx, 1);
          state.activePhaseIndex = Math.max(0, Math.min(state.activePhaseIndex, state.activeTactic.phases.length - 1));
          markDirty();
          renderPhasesBar();
          syncBoardToPhase();
          renderUtilitySummary();
          return;
        }
        state.board.stopPlayback();
        state.activePhaseIndex = idx;
        renderPhasesBar();
        syncBoardToPhase();
        renderUtilitySummary();
      });
      tab.addEventListener('dblclick', () => {
        const nextName = prompt('階段名稱：', ph.name);
        if (nextName && nextName.trim()) {
          ph.name = nextName.trim();
          markDirty();
          renderPhasesBar();
        }
      });
      container.appendChild(tab);
    });
  }

  function highlightPhaseTab(idx) {
    document.querySelectorAll('.phase-tab').forEach(el => {
      el.classList.toggle('active', Number(el.dataset.idx) === idx);
    });
  }

  function updatePlaybackTabProgress(phaseIdx, progress) {
    const playing = !!state.board?.playback?.active && progress > 0;
    const pct = `${Math.round(Math.max(0, Math.min(1, progress)) * 100)}%`;
    document.querySelectorAll('.phase-tab').forEach(el => {
      const isMatch = playing && Number(el.dataset.idx) === phaseIdx;
      el.classList.toggle('is-playing-phase', isMatch);
      if (isMatch) {
        el.style.setProperty('--pb-progress', pct);
      } else {
        el.style.removeProperty('--pb-progress');
      }
    });
  }

  function createEmptyPhase(name, clock) {
    return {
      id: `ph-${Math.random().toString(36).slice(2, 8)}`,
      name,
      clock,
      description: '',
      players: [],
      utilities: [],
      drawings: []
    };
  }

  function createDefaultRoster(side = 'T') {
    const weapon = side === 'T' ? 'AK-47' : 'M4A1-S';
    const roles = ['Entry', 'Support', 'IGL', 'AWPer', 'Lurker'];
    return CS2_PLAYER_COLORS.map((c, idx) => ({
      slot: c.slot,
      color: c.hex,
      name: `P${c.slot}`,
      role: roles[idx],
      weapon: idx === 3 ? 'AWP' : weapon,
      task: ''
    }));
  }

  // ===== Right Inspector =====
  function renderRosterPanel() {
    const wrap = $('rosterList');
    if (!state.activeTactic) return;
    wrap.innerHTML = '';

    const roles = ['Entry', 'Support', 'IGL', 'AWPer', 'Lurker', 'Rifler'];
    const weapons = ['AK-47', 'M4A1-S', 'M4A4', 'AWP', 'Galil AR', 'FAMAS', 'MP9', 'MAC-10', 'SSG 08', 'Desert Eagle', 'USP-S / Glock'];

    state.activeTactic.roster.forEach((r) => {
      const isEditing = state.editingRosterSlot === r.slot;
      const row = document.createElement('div');
      row.className = `roster-row ${isEditing ? 'is-editing' : ''}`;

      const taskHtml = r.task && r.task.trim()
        ? escapeHtml(r.task)
        : '<span class="roster-task-empty">點擊設定任務</span>';

      row.innerHTML = `
        <div class="roster-summary" role="button" tabindex="0">
          <div class="roster-summary-top">
            <span class="roster-dot" style="background:${r.color}">${r.slot}</span>
            <span class="roster-name">${escapeHtml(r.name || `P${r.slot}`)}</span>
            <span class="roster-role">${escapeHtml(r.role || 'Rifler')}</span>
            <span class="roster-weapon">${escapeHtml(r.weapon || '')}</span>
          </div>
          <div class="roster-task-preview">${taskHtml}</div>
        </div>
        ${isEditing ? `
          <div class="roster-editor">
            <div class="roster-editor-grid">
              <input class="roster-name-input" type="text" placeholder="隊員名稱" value="${escapeHtml(r.name || '')}" />
              <select class="roster-role-sel">
                ${roles.map(role => `<option value="${role}" ${r.role === role ? 'selected' : ''}>${role}</option>`).join('')}
              </select>
              <select class="roster-weapon-sel">
                ${weapons.map(w => `<option value="${w}" ${r.weapon === w ? 'selected' : ''}>${w}</option>`).join('')}
              </select>
            </div>
            <div class="roster-editor-bottom">
              <input class="roster-task-input" type="text" placeholder="任務備註..." value="${escapeHtml(r.task || '')}" />
              <button class="roster-done-btn" type="button">完成</button>
            </div>
          </div>
        ` : ''}
      `;

      const summary = row.querySelector('.roster-summary');
      summary.addEventListener('click', () => {
        state.editingRosterSlot = isEditing ? null : r.slot;
        renderRosterPanel();
      });
      summary.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          state.editingRosterSlot = isEditing ? null : r.slot;
          renderRosterPanel();
        }
      });

      if (isEditing) {
        const nameEl = row.querySelector('.roster-name');
        const roleEl = row.querySelector('.roster-role');
        const weaponEl = row.querySelector('.roster-weapon');
        const taskPreviewEl = row.querySelector('.roster-task-preview');

        row.querySelector('.roster-name-input').addEventListener('input', (e) => {
          r.name = e.target.value;
          nameEl.textContent = r.name || `P${r.slot}`;
          markDirty();
        });
        row.querySelector('.roster-role-sel').addEventListener('change', (e) => {
          r.role = e.target.value;
          roleEl.textContent = r.role;
          markDirty();
        });
        row.querySelector('.roster-weapon-sel').addEventListener('change', (e) => {
          r.weapon = e.target.value;
          weaponEl.textContent = r.weapon;
          markDirty();
        });
        row.querySelector('.roster-task-input').addEventListener('input', (e) => {
          r.task = e.target.value;
          taskPreviewEl.innerHTML = r.task && r.task.trim()
            ? escapeHtml(r.task)
            : '<span class="roster-task-empty">點擊設定任務</span>';
          markDirty();
        });
        row.querySelector('.roster-done-btn').addEventListener('click', (e) => {
          e.stopPropagation();
          state.editingRosterSlot = null;
          renderRosterPanel();
        });
      }

      wrap.appendChild(row);
    });
  }

  function renderUtilitySummary() {
    const ph = state.activeTactic?.phases?.[state.activePhaseIndex];
    if (!ph) return;
    const counts = { smoke: 0, flash: 0, molotov: 0, he: 0 };
    (ph.utilities || []).forEach(u => {
      if (counts[u.type] !== undefined) counts[u.type]++;
    });
    const map = [
      ['cntSmoke', counts.smoke],
      ['cntFlash', counts.flash],
      ['cntMolotov', counts.molotov],
      ['cntHe', counts.he]
    ];
    map.forEach(([id, val]) => {
      const el = $(id);
      if (!el) return;
      el.textContent = val;
      el.classList.toggle('has-count', val > 0);
    });
  }

  function renderSelectionInspector(sel) {
    const sec = $('selectionSection');
    const box = $('selectionInspector');
    if (!sel) {
      sec.classList.add('hidden');
      box.innerHTML = '';
      return;
    }

    sec.classList.remove('hidden');

    if (sel.kind === 'player') {
      const p = sel.obj;
      const canEditRoute = state.board.hasPrevMatchForSelected();
      const wpCount = Array.isArray(p.waypoints) ? p.waypoints.length : 0;
      box.innerHTML = `
        <div class="insp-row">
          <span class="insp-tag">PLAYER · ${p.side}</span>
          <button class="btn-xs-danger" id="inspDeleteBtn" type="button">刪除</button>
        </div>
        <div class="insp-grid">
          <label>代號<input id="inspLabel" type="text" value="${escapeHtml(p.label)}" /></label>
          <label>視角 (${p.angle}°)<input id="inspAngle" type="range" min="-180" max="180" value="${p.angle}" /></label>
          ${canEditRoute ? `
            <div class="insp-wp-row">
              <button class="btn-xs-subtle" id="inspAddWpBtn" type="button">+ 路徑途經點</button>
              ${wpCount > 0 ? `<button class="btn-xs-danger" id="inspClearWpBtn" type="button">重設路徑 (${wpCount})</button>` : ''}
            </div>
            ${wpCount > 0 ? '<div class="insp-wp-hint">拖曳菱形點微調路線 · 雙擊移除</div>' : ''}
          ` : ''}
        </div>
      `;
      $('inspLabel').addEventListener('input', (e) => { p.label = e.target.value.slice(0, 6); markDirty(); state.board.render(); });
      $('inspAngle').addEventListener('input', (e) => { p.angle = Number(e.target.value); markDirty(); state.board.render(); });
      $('inspDeleteBtn').addEventListener('click', () => state.board.deleteSelected());
      if (canEditRoute) {
        $('inspAddWpBtn')?.addEventListener('click', () => state.board.addWaypointForSelected());
        $('inspClearWpBtn')?.addEventListener('click', () => state.board.clearWaypointsForSelected());
      }
    } else if (sel.kind === 'utility') {
      const u = sel.obj;
      box.innerHTML = `
        <div class="insp-row">
          <span class="insp-tag">${u.type.toUpperCase()}</span>
          <button class="btn-xs-danger" id="inspDeleteBtn" type="button">刪除</button>
        </div>
        <div class="insp-grid">
          <label>標籤<input id="inspUtilLabel" type="text" value="${escapeHtml(u.label || '')}" /></label>
          <label class="inline-chk"><input id="inspTraj" type="checkbox" ${u.hasTrajectory ? 'checked' : ''} /> 顯示投擲線</label>
        </div>
      `;
      $('inspUtilLabel').addEventListener('input', (e) => { u.label = e.target.value; markDirty(); state.board.render(); });
      $('inspTraj').addEventListener('change', (e) => { u.hasTrajectory = e.target.checked; markDirty(); state.board.render(); });
      $('inspDeleteBtn').addEventListener('click', () => state.board.deleteSelected());
    } else {
      box.innerHTML = `
        <div class="insp-row">
          <span class="insp-tag">STROKE</span>
          <button class="btn-xs-danger" id="inspDeleteBtn" type="button">刪除</button>
        </div>
      `;
      $('inspDeleteBtn').addEventListener('click', () => state.board.deleteSelected());
    }
  }

  // ===== Actions =====
  async function handleSaveTactic() {
    if (!state.activeTactic) return;
    try {
      const saved = await api.update(state.activeTactic.id, state.activeTactic);
      state.activeTactic = JSON.parse(JSON.stringify(saved));
      markDirty(false);
      await reloadPlaybook(false);
      toast('已儲存', 'success');
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  async function handleNewTactic() {
    const mapId = state.activeTactic?.mapId || 'mirage';
    const side = state.activeTactic?.side || 'T';
    const mapObj = CS2_MAPS[mapId];
    const draft = {
      title: `${mapObj.name} 新戰術`,
      mapId,
      side,
      roundType: 'Full Buy',
      site: 'A',
      tags: [],
      notes: '',
      roster: createDefaultRoster(side),
      phases: [
        createEmptyPhase('1. 預設控圖', '1:45'),
        createEmptyPhase('2. 進點執行', '0:45')
      ]
    };

    try {
      const created = await api.create(draft);
      await reloadPlaybook(false);
      selectTactic(created);
      toast('已建立戰術', 'success');
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  async function handleDuplicateTactic(id) {
    try {
      const clone = await api.duplicate(id);
      await reloadPlaybook(false);
      selectTactic(clone);
      toast('已複製戰術', 'success');
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  async function handleDeleteTactic(id, title) {
    if (!confirm(`刪除「${title}」？`)) return;
    try {
      await api.remove(id);
      if (state.activeTactic?.id === id) state.activeTactic = null;
      await reloadPlaybook(true);
      toast('已刪除', 'info');
    } catch (err) {
      toast(err.message, 'error');
    }
  }

  function setToolActive(tool) {
    state.board.setTool(tool);
    document.querySelectorAll('.tool-btn').forEach(b => {
      b.classList.toggle('active', b.dataset.tool === tool);
    });
    const labels = {
      select: '選取',
      pan: '平移',
      'player-t': 'T 隊員',
      'player-ct': 'CT 隊員',
      smoke: '煙霧彈',
      flash: '閃光彈',
      molotov: '燃燒彈',
      he: '高爆手雷',
      c4: 'C4',
      arrow: '進攻箭頭',
      dashed: '架槍視線',
      pen: '手繪',
      text: '文字',
      eraser: '橡皮擦'
    };
    $('hudToolHint').textContent = labels[tool] || tool;
  }

  // ===== Event Wiring =====
  function bindUIEvents() {
    // Premier Map Veto Modal
    const mapPickerBtn = $('btnMapPicker');
    const mapPopover = $('mapPickerPopover');
    const closeMapModal = () => {
      mapPopover?.classList.add('hidden');
      mapPickerBtn?.classList.remove('open');
    };
    if (mapPickerBtn && mapPopover) {
      mapPickerBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isHidden = mapPopover.classList.toggle('hidden');
        mapPickerBtn.classList.toggle('open', !isHidden);
      });
      $('btnCloseMapModal')?.addEventListener('click', closeMapModal);
      mapPopover.addEventListener('click', (e) => {
        if (e.target.id === 'mapPickerPopover') closeMapModal();
      });
    }

    // Playbook Slide-Over Drawer
    const pbDrawer = $('playbookDrawer');
    const pbToggleBtn = $('btnTogglePlaybook');
    const closePlaybookDrawer = () => {
      pbDrawer?.classList.remove('is-open');
      pbToggleBtn?.classList.remove('active');
    };
    pbToggleBtn?.addEventListener('click', () => {
      const isOpen = pbDrawer?.classList.toggle('is-open');
      pbToggleBtn.classList.toggle('active', !!isOpen);
    });
    $('btnClosePlaybook')?.addEventListener('click', closePlaybookDrawer);

    // Bottom-Left 5-Player Broadcast HUD collapse toggle
    $('btnToggleRosterHud')?.addEventListener('click', () => {
      $('rosterHud')?.classList.toggle('is-collapsed');
    });

    // Right Slide-Over Drawer (Lineups & Notes)
    const rightDrawer = $('rightDrawer');
    const btnOpenLineups = $('btnOpenLineups');
    const btnOpenNotes = $('btnOpenNotes');
    let currentRightTab = 'lineups';

    const switchRightTab = (t) => {
      currentRightTab = t;
      document.querySelectorAll('.insp-tab-btn').forEach(b => b.classList.toggle('active', b.dataset.itab === t));
      $('itabRoster')?.classList.toggle('hidden', t !== 'roster');
      $('itabLineups')?.classList.toggle('hidden', t !== 'lineups');
      $('itabNotes')?.classList.toggle('hidden', t !== 'notes');
      if (t === 'lineups' && !state.lineupFilters.showPins) {
        setShowLineupPins(true);
      }
      const isOpen = rightDrawer?.classList.contains('is-open');
      btnOpenLineups?.classList.toggle('active', !!isOpen && t === 'lineups');
      btnOpenNotes?.classList.toggle('active', !!isOpen && t === 'notes');
    };

    const openRightDrawer = (t) => {
      rightDrawer?.classList.add('is-open');
      switchRightTab(t);
    };

    const closeRightDrawer = () => {
      rightDrawer?.classList.remove('is-open');
      btnOpenLineups?.classList.remove('active');
      btnOpenNotes?.classList.remove('active');
    };

    btnOpenLineups?.addEventListener('click', () => {
      if (rightDrawer?.classList.contains('is-open') && currentRightTab === 'lineups') {
        closeRightDrawer();
      } else {
        openRightDrawer('lineups');
      }
    });
    btnOpenNotes?.addEventListener('click', () => {
      if (rightDrawer?.classList.contains('is-open') && currentRightTab === 'notes') {
        closeRightDrawer();
      } else {
        openRightDrawer('notes');
      }
    });
    $('btnCloseRightDrawer')?.addEventListener('click', closeRightDrawer);

    document.querySelectorAll('.insp-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        switchRightTab(btn.dataset.itab);
      });
    });

    // 2026 Bilibili Lineups HUD toggle & filters
    $('btnToggleLineupsHud').addEventListener('click', () => {
      setShowLineupPins(!state.lineupFilters.showPins);
    });
    $('chkShowLineupPins').addEventListener('change', (e) => {
      setShowLineupPins(e.target.checked);
    });
    document.querySelectorAll('.lf-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.lf-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.lineupFilters.type = btn.dataset.ltype;
        refreshLineupsForMap();
      });
    });
    $('lineupSideFilter').addEventListener('change', (e) => {
      state.lineupFilters.side = e.target.value;
      refreshLineupsForMap();
    });

    // Lineup Aimpoint Modal controls (1080p 3-Step Viewer + 2.5x Cursor Magnifier + Ctrl+V Paste)
    $('btnCloseLineupModal').addEventListener('click', closeLineupModal);
    $('lineupModal').addEventListener('click', (e) => {
      if (e.target.id === 'lineupModal') closeLineupModal();
    });
    document.querySelectorAll('[data-lmode]').forEach(btn => {
      btn.addEventListener('click', () => switchLineupModalMode(btn.dataset.lmode));
    });
    const toggleZoom = () => {
      const wrap = $('lmPhotoWrap');
      if ($('lmPhotoImg').classList.contains('hidden')) return;
      const z = wrap.classList.toggle('zoomed');
      $('btnAimZoom').textContent = z ? '還原 1x' : '2.5x 放大鏡';
      if (!z) $('lmPhotoImg').style.transformOrigin = '50% 50%';
    };
    $('btnAimZoom').addEventListener('click', toggleZoom);
    $('lmPhotoWrap').addEventListener('click', toggleZoom);
    $('lmPhotoWrap').addEventListener('mousemove', (e) => {
      const wrap = $('lmPhotoWrap');
      if (!wrap.classList.contains('zoomed')) return;
      const rect = wrap.getBoundingClientRect();
      const px = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
      const py = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      $('lmPhotoImg').style.transformOrigin = `${px.toFixed(1)}% ${py.toFixed(1)}%`;
    });
    $('lmCustomImgInput').addEventListener('change', (e) => {
      const f = e.target.files?.[0];
      if (f) handleCustomLineupImageFile(f);
      e.target.value = '';
    });
    window.addEventListener('paste', (e) => {
      if ($('lineupModal').classList.contains('hidden') || !state.activeLineup) return;
      const items = e.clipboardData?.items || [];
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            e.preventDefault();
            handleCustomLineupImageFile(file);
            break;
          }
        }
      }
    });
    $('btnApplyLineup').addEventListener('click', () => {
      if (state.activeLineup) {
        applyLineupToCurrentPhase(state.activeLineup);
        closeLineupModal();
      }
    });

    // Tools
    document.querySelectorAll('.tool-btn').forEach(btn => {
      btn.addEventListener('click', () => setToolActive(btn.dataset.tool));
    });

    // Top bar edits
    $('tacticTitleInput').addEventListener('input', (e) => {
      if (!state.activeTactic) return;
      state.activeTactic.title = e.target.value;
      markDirty();
    });
    $('btnSideT').addEventListener('click', () => {
      if (!state.activeTactic) return;
      state.activeTactic.side = 'T';
      updateSideToggleUI();
      markDirty();
    });
    $('btnSideCT').addEventListener('click', () => {
      if (!state.activeTactic) return;
      state.activeTactic.side = 'CT';
      updateSideToggleUI();
      markDirty();
    });
    $('roundTypeSelect').addEventListener('change', (e) => {
      if (!state.activeTactic) return;
      state.activeTactic.roundType = e.target.value;
      markDirty();
    });
    $('siteSelect').addEventListener('change', (e) => {
      if (!state.activeTactic) return;
      state.activeTactic.site = e.target.value;
      markDirty();
    });
    $('tacticNotesInput').addEventListener('input', (e) => {
      if (!state.activeTactic) return;
      state.activeTactic.notes = e.target.value;
      markDirty();
    });

    // Playbook filters
    $('filterMapSelect').addEventListener('change', (e) => {
      state.filters.map = e.target.value;
      reloadPlaybook(false);
    });
    $('filterSideSelect').addEventListener('change', (e) => {
      state.filters.side = e.target.value;
      reloadPlaybook(false);
    });
    $('searchPlaybookInput').addEventListener('input', (e) => {
      state.filters.search = e.target.value;
      reloadPlaybook(false);
    });

    // Actions
    $('btnSaveTactic').addEventListener('click', handleSaveTactic);
    $('btnNewTactic').addEventListener('click', handleNewTactic);

    // Floor switcher
    $('btnFloorUpper').addEventListener('click', () => {
      state.board.setFloor('upper');
      $('btnFloorUpper').classList.add('active');
      $('btnFloorLower').classList.remove('active');
    });
    $('btnFloorLower').addEventListener('click', () => {
      state.board.setFloor('lower');
      $('btnFloorLower').classList.add('active');
      $('btnFloorUpper').classList.remove('active');
    });

    // Undo / Redo / Clear / Zoom
    $('btnUndo').addEventListener('click', undo);
    $('btnRedo').addEventListener('click', redo);
    $('btnZoomIn').addEventListener('click', () => state.board.zoomBy(1.2));
    $('btnZoomOut').addEventListener('click', () => state.board.zoomBy(1 / 1.2));
    $('btnResetView').addEventListener('click', () => state.board.resetView());

    $('btnClearPhase').addEventListener('click', () => {
      if (!state.activeTactic) return;
      if (!confirm('清空目前階段的標記？')) return;
      pushUndo();
      const ph = state.activeTactic.phases[state.activePhaseIndex];
      ph.players = [];
      ph.utilities = [];
      ph.drawings = [];
      markDirty();
      syncBoardToPhase();
      renderUtilitySummary();
    });

    // Phase timeline
    $('btnAddPhase').addEventListener('click', () => {
      if (!state.activeTactic) return;
      pushUndo();
      const prev = state.activeTactic.phases[state.activePhaseIndex];
      const nextNum = state.activeTactic.phases.length + 1;
      const clonedPlayers = prev ? JSON.parse(JSON.stringify(prev.players)) : [];
      clonedPlayers.forEach(p => { delete p.waypoints; });
      const nextPhase = {
        id: `ph-${Math.random().toString(36).slice(2, 8)}`,
        name: `${nextNum}. 戰術推進`,
        clock: '0:35',
        description: '',
        players: clonedPlayers,
        utilities: [],
        drawings: []
      };
      state.activeTactic.phases.push(nextPhase);
      state.activePhaseIndex = state.activeTactic.phases.length - 1;
      markDirty();
      renderPhasesBar();
      syncBoardToPhase();
      renderUtilitySummary();
    });

    $('phaseDescInput').addEventListener('input', (e) => {
      const ph = state.activeTactic?.phases?.[state.activePhaseIndex];
      if (!ph) return;
      ph.description = e.target.value;
      markDirty();
    });
    $('phaseClockInput').addEventListener('input', (e) => {
      const ph = state.activeTactic?.phases?.[state.activePhaseIndex];
      if (!ph) return;
      ph.clock = e.target.value;
      markDirty();
      renderPhasesBar();
    });

    $('btnPlayTimeline').addEventListener('click', () => {
      if (!state.activeTactic) return;
      if (state.board.playback.active) {
        state.board.stopPlayback();
      } else {
        state.board.startPlayback(state.activeTactic.phases);
      }
    });

    // Layers
    $('chkCallouts').addEventListener('change', (e) => state.board.setLayer('callouts', e.target.checked));
    $('chkTrajectories').addEventListener('change', (e) => state.board.setLayer('trajectories', e.target.checked));
    $('chkFov').addEventListener('change', (e) => state.board.setLayer('fov', e.target.checked));
    $('chkGrid').addEventListener('change', (e) => state.board.setLayer('grid', e.target.checked));

    // Custom Radar
    $('radarFileInput').addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        const img = new Image();
        img.onload = () => {
          state.board.setCustomRadar(img);
          $('btnClearRadar').classList.remove('hidden');
          toast('已載入自訂底圖', 'success');
        };
        img.src = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
    $('btnClearRadar').addEventListener('click', () => {
      state.board.setCustomRadar(null);
      $('radarFileInput').value = '';
      $('btnClearRadar').classList.add('hidden');
      toast('已還原官方底圖', 'info');
    });

    // Export PNG
    $('btnExportPng').addEventListener('click', () => {
      if (!state.activeTactic) return;
      try {
        const ph = state.activeTactic.phases[state.activePhaseIndex];
        const mapObj = CS2_MAPS[state.activeTactic.mapId] || CS2_MAPS.mirage;
        const url = state.board.exportPngDataUrl({
          title: state.activeTactic.title,
          mapName: mapObj.name,
          side: state.activeTactic.side,
          phaseName: ph.name,
          clock: ph.clock || ''
        });
        const a = document.createElement('a');
        a.href = url;
        a.download = `CS2-${mapObj.id}-${state.activeTactic.title.replace(/\s+/g, '_')}.png`;
        a.click();
        toast('PNG 已匯出', 'success');
      } catch {
        toast('請透過網站網址開啟以匯出 PNG', 'error');
      }
    });

    // Export / Import JSON
    $('btnExportJson').addEventListener('click', async () => {
      try {
        const data = await api.exportAll();
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `CS2-Playbook-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        toast('JSON 已匯出', 'success');
      } catch (err) {
        toast(err.message || '匯出失敗', 'error');
      }
    });

    $('importJsonInput').addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        const parsed = JSON.parse(text);
        const list = Array.isArray(parsed) ? parsed : [parsed];
        const result = await api.importList(list);
        await reloadPlaybook(false);
        toast(`已匯入 ${result.imported} 套戰術`, 'success');
      } catch {
        toast('JSON 格式錯誤', 'error');
      } finally {
        e.target.value = '';
      }
    });
  }

  function bindKeyboardShortcuts() {
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!$('lineupModal').classList.contains('hidden')) {
          closeLineupModal();
          return;
        }
        const mapPopover = $('mapPickerPopover');
        if (mapPopover && !mapPopover.classList.contains('hidden')) {
          mapPopover.classList.add('hidden');
          $('btnMapPicker')?.classList.remove('open');
          return;
        }
        const pbOpen = $('playbookDrawer')?.classList.contains('is-open');
        const rtOpen = $('rightDrawer')?.classList.contains('is-open');
        if (pbOpen || rtOpen) {
          $('playbookDrawer')?.classList.remove('is-open');
          $('btnTogglePlaybook')?.classList.remove('active');
          $('rightDrawer')?.classList.remove('is-open');
          $('btnOpenLineups')?.classList.remove('active');
          $('btnOpenNotes')?.classList.remove('active');
          return;
        }
      }
      if (!$('lineupModal').classList.contains('hidden')) {
        const order = ['pos', 'aim', 'res'];
        const cur = order.indexOf(state.activeLineupMode);
        if (cur >= 0 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
          e.preventDefault();
          const next = order[(cur + (e.key === 'ArrowRight' ? 1 : 2)) % 3];
          switchLineupModalMode(next);
          return;
        }
      }
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        handleSaveTactic();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo(); else undo();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        redo();
        return;
      }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        state.board.deleteSelected();
        return;
      }

      const mapKey = {
        v: 'select',
        '1': 'player-t',
        '2': 'player-ct',
        s: 'smoke',
        f: 'flash',
        m: 'molotov',
        h: 'he',
        c: 'c4',
        a: 'arrow',
        l: 'dashed',
        p: 'pen',
        t: 'text',
        e: 'eraser'
      };
      const k = e.key.toLowerCase();
      if (k === 'r') {
        state.board.resetView();
      } else if (mapKey[k]) {
        setToolActive(mapKey[k]);
      }
    });
  }

  // ===== 1080P & 2026 Bilibili Lineups Viewer =====
  async function loadCustomLineupOverrides() {
    if (USE_LOCAL_STORAGE) {
      state.customLineupImages = await localLineupImageStore.loadAll();
      return;
    }
    try {
      const res = await fetch('/api/lineups/custom');
      if (res.ok) state.customLineupImages = await res.json();
    } catch {}
  }

  function getLineupImages(l) {
    const custom = state.customLineupImages[l.id] || {};
    const base = l.images || {};
    return {
      pos: custom.pos || base.pos || '',
      aim: custom.aim || base.aim || '',
      res: custom.res || base.res || ''
    };
  }

  function hasAnyPhoto(l) {
    const imgs = getLineupImages(l);
    return !!(imgs.aim || imgs.pos || imgs.res);
  }

  function getFilteredLineups() {
    const mapId = state.activeTactic?.mapId || 'mirage';
    const all = window.CS2_LINEUPS || [];
    return all.filter(l => {
      if (l.mapId !== mapId) return false;
      if (state.lineupFilters.type !== 'all' && l.type !== state.lineupFilters.type) return false;
      if (state.lineupFilters.side !== 'all' && l.side !== state.lineupFilters.side) return false;
      return true;
    });
  }

  function setShowLineupPins(show) {
    state.lineupFilters.showPins = !!show;
    $('chkShowLineupPins').checked = !!show;
    $('btnToggleLineupsHud').classList.toggle('active', !!show);
    state.board.setShowLineups(!!show);
  }

  function refreshLineupsForMap() {
    const mapId = state.activeTactic?.mapId || 'mirage';
    const totalForMap = (window.CS2_LINEUPS || []).filter(l => l.mapId === mapId).length;
    $('hudLineupCount').textContent = String(totalForMap);

    const list = getFilteredLineups();
    state.board.setLineups(list);

    const wrap = $('lineupsList');
    if (list.length === 0) {
      wrap.innerHTML = `<div class="empty-state">${totalForMap === 0 ? '此地圖暫無內建點位' : '無符合篩選的道具點位'}</div>`;
      return;
    }

    const dotClass = { smoke: 'smoke', flash: 'flash', molotov: 'molo', he: 'he' };
    const plusSvg = '<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M6 2v8M2 6h8"/></svg>';

    wrap.innerHTML = '';
    list.forEach(l => {
      const isHd = hasAnyPhoto(l);
      const badge = isHd
        ? '<span class="lr-hd-tag">1080P</span>'
        : '<span class="lr-bili-tag">影片</span>';
      const row = document.createElement('div');
      row.className = `lineup-row ${l.side === 'CT' ? 'is-ct' : 'is-t'}`;
      row.innerHTML = `
        <div class="lr-top">
          <i class="u-dot ${dotClass[l.type] || 'smoke'}"></i>
          <span class="lr-name">${escapeHtml(l.name)}</span>
          ${badge}
          <button class="lr-add-btn" type="button" title="加入目前戰術階段">${plusSvg}</button>
        </div>
        <div class="lr-stand">${escapeHtml(l.stand)} · ${escapeHtml(l.throwType)}</div>
        <div class="lr-meta">
          <span class="${l.side === 'CT' ? 'side-lbl-ct' : 'side-lbl-t'}">${l.side}</span>
          <span>${escapeHtml(l.area)}</span>
          <span>${escapeHtml(l.author)}</span>
        </div>
      `;

      row.addEventListener('mouseenter', () => {
        if (state.lineupFilters.showPins) state.board.setHoveredLineup(l.id);
      });
      row.addEventListener('mouseleave', () => {
        if (state.lineupFilters.showPins) state.board.setHoveredLineup(null);
      });
      row.addEventListener('click', (e) => {
        if (e.target.closest('.lr-add-btn')) {
          e.stopPropagation();
          applyLineupToCurrentPhase(l);
          return;
        }
        openLineupModal(l);
      });
      wrap.appendChild(row);
    });
  }

  function applyLineupToCurrentPhase(l) {
    if (!state.activeTactic) return;
    const ph = state.activeTactic.phases[state.activePhaseIndex];
    if (!ph) return;
    pushUndo();
    ph.utilities.push({
      id: `u-${Math.random().toString(36).slice(2, 8)}`,
      type: l.type,
      fromX: l.fromX,
      fromY: l.fromY,
      toX: l.toX,
      toY: l.toY,
      color: l.side === 'CT' ? '#5d9cec' : '#de9b35',
      label: l.name.slice(0, 14),
      hasTrajectory: true
    });
    markDirty();
    syncBoardToPhase();
    renderUtilitySummary();
    toast(`已加入：${l.name}`, 'success');
  }

  function openLineupModal(l) {
    state.activeLineup = l;
    $('lmSideBadge').textContent = l.side;
    $('lmSideBadge').className = `lm-badge-side ${l.side.toLowerCase()}`;
    $('lmTypeBadge').textContent = l.type.toUpperCase();
    $('lmTitle').textContent = l.name;
    $('lmAuthorDate').textContent = `${l.author} · ${l.date || 'CS2'}`;
    $('lmStand').textContent = l.stand;
    $('lmThrowType').textContent = l.throwType;
    $('lmAimNote').textContent = l.aimNote;

    const hasBili = !!l.bvid;
    $('btnLmTabVideo').classList.toggle('hidden', !hasBili);
    $('lmBiliLink').classList.toggle('hidden', !hasBili);
    if (hasBili) {
      $('lmVideoTitle').textContent = `2026 B站參考：${l.videoTitle} (${l.bvid})`;
      $('lmBiliLink').href = `https://www.bilibili.com/video/${l.bvid}`;
    } else {
      $('lmVideoTitle').textContent = '原生 1080P 遊戲內實拍瞄點（含 CS2 道具綠線準星）';
    }

    $('lineupModal').classList.remove('hidden');

    // Open straight on razor-sharp 1080p Aimpoint when available; otherwise open Bilibili player
    const defaultMode = hasAnyPhoto(l) ? 'aim' : (hasBili ? 'video' : 'aim');
    switchLineupModalMode(defaultMode);
  }

  function closeLineupModal() {
    $('lineupModal').classList.add('hidden');
    $('lmBiliIframe').src = '';
    $('lmPhotoWrap').classList.remove('zoomed');
    state.activeLineup = null;
  }

  function switchLineupModalMode(mode) {
    state.activeLineupMode = mode;
    const isVideo = mode === 'video';

    document.querySelectorAll('[data-lmode]').forEach(el => {
      el.classList.toggle('active', el.dataset.lmode === mode);
    });

    $('lmPhotoTools').classList.toggle('hidden', isVideo);
    $('lmPhotoStage').classList.toggle('hidden', isVideo);
    $('lmVideoStage').classList.toggle('hidden', !isVideo);

    const wrap = $('lmPhotoWrap');
    wrap.classList.remove('zoomed');
    $('btnAimZoom').textContent = '2.5x 放大鏡';
    $('lmPhotoImg').style.transformOrigin = '50% 50%';

    if (!state.activeLineup) return;

    if (isVideo) {
      const l = state.activeLineup;
      if (l.bvid) {
        const targetSrc = `https://player.bilibili.com/player.html?bvid=${encodeURIComponent(l.bvid)}&cid=${encodeURIComponent(l.cid || '')}&page=1&high_quality=1&danmaku=0&autoplay=0`;
        if ($('lmBiliIframe').src !== targetSrc) {
          $('lmBiliIframe').src = targetSrc;
        }
      }
      return;
    }

    // Load 1080p image for slot: pos | aim | res
    const imgs = getLineupImages(state.activeLineup);
    const url = imgs[mode];
    const imgEl = $('lmPhotoImg');
    const emptyEl = $('lmPhotoEmpty');
    const loadEl = $('lmPhotoLoading');

    if (!url) {
      imgEl.classList.add('hidden');
      imgEl.removeAttribute('src');
      loadEl.classList.add('hidden');
      emptyEl.classList.remove('hidden');
      return;
    }

    emptyEl.classList.add('hidden');
    loadEl.classList.remove('hidden');
    imgEl.classList.remove('hidden');
    imgEl.onload = () => loadEl.classList.add('hidden');
    imgEl.onerror = () => {
      loadEl.classList.add('hidden');
      imgEl.classList.add('hidden');
      emptyEl.classList.remove('hidden');
    };
    imgEl.src = url;
  }

  function handleCustomLineupImageFile(file) {
    if (!state.activeLineup) return;
    const slot = ['pos', 'aim', 'res'].includes(state.activeLineupMode) ? state.activeLineupMode : 'aim';
    const reader = new FileReader();
    reader.onload = async (ev) => {
      try {
        let data;
        if (USE_LOCAL_STORAGE) {
          data = await localLineupImageStore.saveSlot(state.activeLineup.id, slot, ev.target.result);
        } else {
          const res = await fetch(`/api/lineups/custom/${encodeURIComponent(state.activeLineup.id)}/image`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ slot, dataUrl: ev.target.result })
          });
          if (!res.ok) throw new Error('上傳失敗');
          data = await res.json();
        }
        state.customLineupImages[state.activeLineup.id] = data.entry;
        switchLineupModalMode(slot);
        refreshLineupsForMap();
        toast(`已儲存 ${slot.toUpperCase()} 高清截圖`, 'success');
      } catch {
        toast('截圖儲存失敗', 'error');
      }
    };
    reader.readAsDataURL(file);
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
