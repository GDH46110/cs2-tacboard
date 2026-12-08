// STRATFORGE CS2 Tactical Canvas Engine
// High-DPI interactive 1000x1000 tactical radar board with zoom/pan, utility arcs, FOV cones & phase playback

class TacticalBoard {
  constructor(canvas, callbacks = {}) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.callbacks = callbacks;

    this.mapId = 'mirage';
    this.floor = 'upper'; // 'upper' | 'lower'
    this.radarCache = {}; // url -> HTMLImageElement
    this.phase = null; // { players, utilities, drawings }
    this.customRadarImg = null;
    this.customRadarOpacity = 0.92;

    // View transform (maps logical 0..1000 -> CSS pixels)
    this.scale = 1;
    this.offsetX = 0;
    this.offsetY = 0;
    this.zoom = 1;

    // Tool & style state
    this.tool = 'select'; // select, pan, player-t, player-ct, smoke, flash, molotov, he, c4, arrow, dashed, pen, text, eraser
    this.activeColor = '#facc15';
    this.activeSlot = 1;

    // Layer toggles
    this.layers = {
      callouts: true,
      trajectories: true,
      fov: true,
      grid: true
    };

    // 2026 Bilibili Lineup overlay state
    this.lineups = [];
    this.showLineups = false;
    this.hoveredLineupId = null;

    // Interaction state
    this.selected = null; // { kind: 'player'|'utility'|'drawing', id, part?: 'body'|'aim'|'from'|'to' }
    this.dragState = null;
    this.hoverWorld = null;
    this.spacePressed = false;

    // Animation playback state
    this.playback = {
      active: false,
      phases: [],
      phaseIndex: 0,
      progress: 0, // 0..1
      rafId: null,
      lastTime: 0,
      durationPerPhase: 2400 // ms
    };

    this._bindEvents();
    this.resize();
    this.render();
  }

  setMap(mapId) {
    this.mapId = CS2_MAPS[mapId] ? mapId : 'mirage';
    this.floor = 'upper';
    this._preloadMapRadar(this.mapId);
    this.render();
  }

  setFloor(floor) {
    this.floor = floor === 'lower' ? 'lower' : 'upper';
    this._preloadMapRadar(this.mapId);
    this.render();
  }

  _preloadMapRadar(mapId) {
    const mapDef = CS2_MAPS[mapId];
    if (!mapDef) return;
    [mapDef.radar, mapDef.lowerRadar].filter(Boolean).forEach((url) => {
      if (!this.radarCache[url]) {
        const img = new Image();
        img.onload = () => this.render();
        img.src = url;
        this.radarCache[url] = img;
      }
    });
  }

  setPhase(phase) {
    this.phase = phase;
    this.selected = null;
    this.dragState = null;
    this.render();
    this.callbacks.onSelectionChange?.(null);
  }

  setTool(tool) {
    this.tool = tool;
    this._updateCursor();
  }

  setColor(hex) {
    this.activeColor = hex;
  }

  setActiveSlot(slot) {
    this.activeSlot = slot;
  }

  setLayer(key, val) {
    this.layers[key] = val;
    this.render();
  }

  setLineups(list) {
    this.lineups = Array.isArray(list) ? list : [];
    this.render();
  }

  setShowLineups(show) {
    this.showLineups = !!show;
    if (!show) this.hoveredLineupId = null;
    this.render();
  }

  setHoveredLineup(id) {
    if (this.hoveredLineupId !== id) {
      this.hoveredLineupId = id;
      this.render();
    }
  }

  setCustomRadar(img) {
    this.customRadarImg = img;
    this.render();
  }

  setCustomRadarOpacity(val) {
    this.customRadarOpacity = val;
    this.render();
  }

  resetView() {
    this.zoom = 1;
    this._centerMap();
    this.render();
    this.callbacks.onZoomChange?.(this.zoom);
  }

  zoomBy(factor, clientX, clientY) {
    const rect = this.canvas.getBoundingClientRect();
    const cx = clientX !== undefined ? clientX - rect.left : rect.width / 2;
    const cy = clientY !== undefined ? clientY - rect.top : rect.height / 2;

    const worldBefore = this.screenToWorld(cx, cy);
    const nextZoom = Math.min(3.5, Math.max(0.65, this.zoom * factor));
    const ratio = nextZoom / this.zoom;
    this.zoom = nextZoom;

    const baseScale = this._baseScale();
    const effScale = baseScale * this.zoom;
    this.offsetX = cx - worldBefore.x * effScale;
    this.offsetY = cy - worldBefore.y * effScale;

    this.render();
    this.callbacks.onZoomChange?.(this.zoom);
  }

  resize() {
    const parent = this.canvas.parentElement;
    if (!parent) return;
    const dpr = window.devicePixelRatio || 1;
    const w = parent.clientWidth;
    const h = parent.clientHeight;
    if (w <= 0 || h <= 0) return;

    this.cssWidth = w;
    this.cssHeight = h;
    this.canvas.width = Math.round(w * dpr);
    this.canvas.height = Math.round(h * dpr);
    this.canvas.style.width = `${w}px`;
    this.canvas.style.height = `${h}px`;
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    this._centerMap();
    this.render();
  }

  _baseScale() {
    const padX = 56;
    const padTop = 108;
    const padBottom = 86;
    const availW = Math.max(200, (this.cssWidth || 800) - padX * 2);
    const availH = Math.max(200, (this.cssHeight || 600) - padTop - padBottom);
    return Math.min(availW, availH) / 1000;
  }

  _centerMap() {
    const padTop = 108;
    const padBottom = 86;
    const effScale = this._baseScale() * this.zoom;
    this.offsetX = (this.cssWidth - 1000 * effScale) / 2;
    this.offsetY = padTop + ((this.cssHeight - padTop - padBottom) - 1000 * effScale) / 2;
  }

  worldToScreen(wx, wy) {
    const effScale = this._baseScale() * this.zoom;
    return {
      x: this.offsetX + wx * effScale,
      y: this.offsetY + wy * effScale
    };
  }

  screenToWorld(sx, sy) {
    const effScale = this._baseScale() * this.zoom;
    return {
      x: (sx - this.offsetX) / effScale,
      y: (sy - this.offsetY) / effScale
    };
  }

  _updateCursor() {
    if (this.spacePressed || this.tool === 'pan') {
      this.canvas.style.cursor = 'grab';
    } else if (this.tool === 'select') {
      this.canvas.style.cursor = 'default';
    } else if (this.tool === 'eraser') {
      this.canvas.style.cursor = 'not-allowed';
    } else if (this.tool === 'text') {
      this.canvas.style.cursor = 'text';
    } else {
      this.canvas.style.cursor = 'crosshair';
    }
  }

  _bindEvents() {
    window.addEventListener('resize', () => this.resize());

    window.addEventListener('keydown', (e) => {
      if (e.code === 'Space' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        this.spacePressed = true;
        this._updateCursor();
      }
    });
    window.addEventListener('keyup', (e) => {
      if (e.code === 'Space') {
        this.spacePressed = false;
        this._updateCursor();
      }
    });

    this.canvas.addEventListener('wheel', (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      this.zoomBy(factor, e.clientX, e.clientY);
    }, { passive: false });

    this.canvas.addEventListener('mousedown', (e) => this._onMouseDown(e));
    window.addEventListener('mousemove', (e) => this._onMouseMove(e));
    window.addEventListener('mouseup', (e) => this._onMouseUp(e));
    this.canvas.addEventListener('dblclick', (e) => this._onDoubleClick(e));
  }

  _getMousePos(e) {
    const rect = this.canvas.getBoundingClientRect();
    const sx = e.clientX - rect.left;
    const sy = e.clientY - rect.top;
    const w = this.screenToWorld(sx, sy);
    return { sx, sy, wx: w.x, wy: w.y };
  }

  _hitTest(wx, wy) {
    if (!this.phase) return null;

    // 1. Check aim handle of selected player first
    if (this.selected?.kind === 'player') {
      const p = this.phase.players.find(x => x.id === this.selected.id);
      if (p) {
        const rad = (p.angle * Math.PI) / 180;
        const hx = p.x + Math.cos(rad) * 34;
        const hy = p.y + Math.sin(rad) * 34;
        if (Math.hypot(wx - hx, wy - hy) <= 14) {
          return { kind: 'player', id: p.id, part: 'aim', obj: p };
        }
      }
    }

    // 2. Players
    for (let i = this.phase.players.length - 1; i >= 0; i--) {
      const p = this.phase.players[i];
      if (Math.hypot(wx - p.x, wy - p.y) <= 20) {
        return { kind: 'player', id: p.id, part: 'body', obj: p };
      }
    }

    // 3. Utilities (landing point & throw origin)
    for (let i = this.phase.utilities.length - 1; i >= 0; i--) {
      const u = this.phase.utilities[i];
      if (Math.hypot(wx - u.toX, wy - u.toY) <= 22) {
        return { kind: 'utility', id: u.id, part: 'to', obj: u };
      }
      if (u.hasTrajectory && u.type !== 'c4' && Math.hypot(wx - u.fromX, wy - u.fromY) <= 15) {
        return { kind: 'utility', id: u.id, part: 'from', obj: u };
      }
    }

    // 4. Drawings
    for (let i = this.phase.drawings.length - 1; i >= 0; i--) {
      const d = this.phase.drawings[i];
      if (d.type === 'text' && d.points.length > 0) {
        const pt = d.points[0];
        if (Math.hypot(wx - pt.x, wy - pt.y) <= 32) {
          return { kind: 'drawing', id: d.id, part: 'body', obj: d };
        }
      } else if (d.points.length >= 2) {
        for (let k = 0; k < d.points.length - 1; k++) {
          if (this._distToSegment(wx, wy, d.points[k], d.points[k + 1]) <= 12) {
            return { kind: 'drawing', id: d.id, part: 'body', obj: d };
          }
        }
      }
    }

    return null;
  }

  _distToSegment(px, py, a, b) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const l2 = dx * dx + dy * dy;
    if (l2 === 0) return Math.hypot(px - a.x, py - a.y);
    let t = ((px - a.x) * dx + (py - a.y) * dy) / l2;
    t = Math.max(0, Math.min(1, t));
    return Math.hypot(px - (a.x + t * dx), py - (a.y + t * dy));
  }

  _genId(prefix) {
    return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
  }

  _hitTestLineup(wx, wy) {
    if (!this.showLineups || !this.lineups.length) return null;
    for (let i = this.lineups.length - 1; i >= 0; i--) {
      const l = this.lineups[i];
      if (Math.hypot(wx - l.toX, wy - l.toY) <= 18) {
        return l;
      }
    }
    return null;
  }

  _onMouseDown(e) {
    if (this.playback.active) this.stopPlayback();
    if (!this.phase) return;

    const { sx, sy, wx, wy } = this._getMousePos(e);

    // Clicking a 2026 Lineup pin opens its aimpoint modal directly (in select mode)
    if (e.button === 0 && this.tool === 'select' && this.showLineups) {
      const hitL = this._hitTestLineup(wx, wy);
      if (hitL) {
        this.callbacks.onLineupClick?.(hitL);
        return;
      }
    }

    // Pan with middle mouse, Space+drag, or pan tool
    if (e.button === 1 || this.spacePressed || this.tool === 'pan') {
      this.dragState = {
        mode: 'pan',
        startSx: sx,
        startSy: sy,
        origOffsetX: this.offsetX,
        origOffsetY: this.offsetY
      };
      this.canvas.style.cursor = 'grabbing';
      return;
    }

    if (e.button !== 0) return;

    // Eraser
    if (this.tool === 'eraser') {
      const hit = this._hitTest(wx, wy);
      if (hit) {
        this._deleteHit(hit);
      }
      this.dragState = { mode: 'erase' };
      return;
    }

    // Select tool
    if (this.tool === 'select') {
      const hit = this._hitTest(wx, wy);
      if (hit) {
        this.selected = { kind: hit.kind, id: hit.id };
        this.callbacks.onSelectionChange?.(this.getSelectedObject());
        if (hit.kind === 'player' && (hit.part === 'aim' || e.shiftKey)) {
          this.callbacks.onBeforeMutate?.();
          this.dragState = { mode: 'aim-player', obj: hit.obj };
        } else if (hit.kind === 'player') {
          this.callbacks.onBeforeMutate?.();
          this.dragState = { mode: 'move-player', obj: hit.obj, dx: wx - hit.obj.x, dy: wy - hit.obj.y };
        } else if (hit.kind === 'utility') {
          this.callbacks.onBeforeMutate?.();
          this.dragState = { mode: 'move-utility', obj: hit.obj, part: hit.part };
        } else if (hit.kind === 'drawing') {
          this.callbacks.onBeforeMutate?.();
          this.dragState = { mode: 'move-drawing', obj: hit.obj, lastWx: wx, lastWy: wy };
        }
        this.render();
      } else {
        this.selected = null;
        this.callbacks.onSelectionChange?.(null);
        // Drag empty canvas to pan smoothly
        this.dragState = {
          mode: 'pan',
          startSx: sx,
          startSy: sy,
          origOffsetX: this.offsetX,
          origOffsetY: this.offsetY
        };
        this.render();
      }
      return;
    }

    // Place Player (T or CT)
    if (this.tool === 'player-t' || this.tool === 'player-ct') {
      this.callbacks.onBeforeMutate?.();
      const side = this.tool === 'player-t' ? 'T' : 'CT';
      const usedSlots = new Set(this.phase.players.filter(p => p.side === side).map(p => p.slot));
      let slot = this.activeSlot;
      if (usedSlots.has(slot)) {
        for (let s = 1; s <= 5; s++) {
          if (!usedSlots.has(s)) { slot = s; break; }
        }
      }
      const colorObj = CS2_PLAYER_COLORS[(slot - 1) % 5];
      const p = {
        id: this._genId('p'),
        side,
        slot,
        color: side === 'T' ? colorObj.hex : (this.activeColor || '#38bdf8'),
        label: String(slot),
        x: Math.round(wx),
        y: Math.round(wy),
        angle: -45,
        showFov: true
      };
      this.phase.players.push(p);
      this.selected = { kind: 'player', id: p.id };
      this.dragState = { mode: 'aim-player', obj: p, justCreated: true };
      this.callbacks.onMutate?.();
      this.callbacks.onSelectionChange?.(this.getSelectedObject());
      this.render();
      return;
    }

    // Place C4
    if (this.tool === 'c4') {
      this.callbacks.onBeforeMutate?.();
      const u = {
        id: this._genId('u'),
        type: 'c4',
        fromX: Math.round(wx),
        fromY: Math.round(wy),
        toX: Math.round(wx),
        toY: Math.round(wy),
        color: '#ef4444',
        label: 'C4 下包點',
        hasTrajectory: false
      };
      this.phase.utilities.push(u);
      this.selected = { kind: 'utility', id: u.id };
      this.callbacks.onMutate?.();
      this.callbacks.onSelectionChange?.(this.getSelectedObject());
      this.render();
      return;
    }

    // Place Utility (smoke, flash, molotov, he) - drag from throw origin to landing point
    if (['smoke', 'flash', 'molotov', 'he'].includes(this.tool)) {
      this.callbacks.onBeforeMutate?.();
      const labels = { smoke: '煙霧彈', flash: '閃光彈', molotov: '燃燒彈', he: '手雷' };
      const u = {
        id: this._genId('u'),
        type: this.tool,
        fromX: Math.round(wx),
        fromY: Math.round(wy),
        toX: Math.round(wx),
        toY: Math.round(wy),
        color: this.activeColor,
        label: labels[this.tool],
        hasTrajectory: false
      };
      this.phase.utilities.push(u);
      this.selected = { kind: 'utility', id: u.id };
      this.dragState = { mode: 'place-utility', obj: u };
      this.callbacks.onMutate?.();
      this.callbacks.onSelectionChange?.(this.getSelectedObject());
      this.render();
      return;
    }

    // Text pin
    if (this.tool === 'text') {
      const text = prompt('輸入地圖戰術標記文字（例如：雙架、假打、補槍位）：', '');
      if (text && text.trim()) {
        this.callbacks.onBeforeMutate?.();
        const d = {
          id: this._genId('d'),
          type: 'text',
          color: this.activeColor,
          width: 2,
          points: [{ x: Math.round(wx), y: Math.round(wy) }],
          text: text.trim()
        };
        this.phase.drawings.push(d);
        this.selected = { kind: 'drawing', id: d.id };
        this.callbacks.onMutate?.();
        this.callbacks.onSelectionChange?.(this.getSelectedObject());
        this.render();
      }
      return;
    }

    // Drawing tools: arrow, dashed, pen
    if (['arrow', 'dashed', 'pen'].includes(this.tool)) {
      this.callbacks.onBeforeMutate?.();
      const d = {
        id: this._genId('d'),
        type: this.tool,
        color: this.activeColor,
        width: this.tool === 'dashed' ? 2.5 : 3.5,
        points: [{ x: Math.round(wx), y: Math.round(wy) }, { x: Math.round(wx), y: Math.round(wy) }],
        text: ''
      };
      this.phase.drawings.push(d);
      this.dragState = { mode: 'draw', obj: d };
      this.render();
    }
  }

  _onMouseMove(e) {
    const rect = this.canvas.getBoundingClientRect();
    const inside = e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom;
    const { sx, sy, wx, wy } = this._getMousePos(e);

    if (inside) {
      this.hoverWorld = { x: Math.round(wx), y: Math.round(wy) };
      this.callbacks.onCursorMove?.(this.hoverWorld);

      if (!this.dragState && this.showLineups && this.tool === 'select') {
        const hitL = this._hitTestLineup(wx, wy);
        const nextId = hitL ? hitL.id : null;
        if (nextId !== this.hoveredLineupId) {
          this.hoveredLineupId = nextId;
          this.canvas.style.cursor = nextId ? 'pointer' : 'default';
          this.render();
        }
      }
    }

    if (!this.dragState) return;

    const ds = this.dragState;
    if (ds.mode === 'pan') {
      this.offsetX = ds.origOffsetX + (sx - ds.startSx);
      this.offsetY = ds.origOffsetY + (sy - ds.startSy);
      this.render();
      return;
    }

    if (ds.mode === 'erase') {
      const hit = this._hitTest(wx, wy);
      if (hit) this._deleteHit(hit);
      return;
    }

    if (ds.mode === 'move-player') {
      ds.obj.x = Math.max(15, Math.min(985, Math.round(wx - ds.dx)));
      ds.obj.y = Math.max(15, Math.min(985, Math.round(wy - ds.dy)));
      this.render();
      return;
    }

    if (ds.mode === 'aim-player') {
      const dist = Math.hypot(wx - ds.obj.x, wy - ds.obj.y);
      if (dist > 8) {
        ds.obj.angle = Math.round((Math.atan2(wy - ds.obj.y, wx - ds.obj.x) * 180) / Math.PI);
        this.render();
      }
      return;
    }

    if (ds.mode === 'move-utility') {
      if (ds.part === 'from') {
        ds.obj.fromX = Math.max(15, Math.min(985, Math.round(wx)));
        ds.obj.fromY = Math.max(15, Math.min(985, Math.round(wy)));
      } else {
        const dx = Math.round(wx) - ds.obj.toX;
        const dy = Math.round(wy) - ds.obj.toY;
        ds.obj.toX = Math.max(15, Math.min(985, Math.round(wx)));
        ds.obj.toY = Math.max(15, Math.min(985, Math.round(wy)));
        if (!ds.obj.hasTrajectory) {
          ds.obj.fromX += dx;
          ds.obj.fromY += dy;
        }
      }
      this.render();
      return;
    }

    if (ds.mode === 'place-utility') {
      ds.obj.toX = Math.max(15, Math.min(985, Math.round(wx)));
      ds.obj.toY = Math.max(15, Math.min(985, Math.round(wy)));
      const d = Math.hypot(ds.obj.toX - ds.obj.fromX, ds.obj.toY - ds.obj.fromY);
      ds.obj.hasTrajectory = d > 22;
      this.render();
      return;
    }

    if (ds.mode === 'move-drawing') {
      const dx = wx - ds.lastWx;
      const dy = wy - ds.lastWy;
      ds.obj.points.forEach(pt => {
        pt.x = Math.round(pt.x + dx);
        pt.y = Math.round(pt.y + dy);
      });
      ds.lastWx = wx;
      ds.lastWy = wy;
      this.render();
      return;
    }

    if (ds.mode === 'draw') {
      const d = ds.obj;
      if (d.type === 'pen') {
        const last = d.points[d.points.length - 1];
        if (Math.hypot(wx - last.x, wy - last.y) > 5) {
          d.points.push({ x: Math.round(wx), y: Math.round(wy) });
        }
      } else {
        d.points[1] = { x: Math.round(wx), y: Math.round(wy) };
      }
      this.render();
    }
  }

  _onMouseUp() {
    if (!this.dragState) return;
    const ds = this.dragState;
    this.dragState = null;
    this._updateCursor();

    if (ds.mode === 'draw') {
      const d = ds.obj;
      if (d.points.length >= 2) {
        const a = d.points[0];
        const b = d.points[d.points.length - 1];
        if (Math.hypot(b.x - a.x, b.y - a.y) < 10 && d.points.length === 2) {
          // Discard accidental tiny click stroke
          this.phase.drawings = this.phase.drawings.filter(x => x.id !== d.id);
        } else {
          this.callbacks.onMutate?.();
        }
      }
      this.render();
    } else if (['move-player', 'aim-player', 'move-utility', 'place-utility', 'move-drawing'].includes(ds.mode)) {
      this.callbacks.onMutate?.();
      this.callbacks.onSelectionChange?.(this.getSelectedObject());
    }
  }

  _onDoubleClick(e) {
    if (!this.phase) return;
    const { wx, wy } = this._getMousePos(e);
    const hit = this._hitTest(wx, wy);
    if (!hit) return;

    if (hit.kind === 'utility') {
      const next = prompt('修改道具名稱（例如：警家煙、跳台火）：', hit.obj.label || '');
      if (next !== null) {
        this.callbacks.onBeforeMutate?.();
        hit.obj.label = next.trim();
        this.callbacks.onMutate?.();
        this.callbacks.onSelectionChange?.(this.getSelectedObject());
        this.render();
      }
    } else if (hit.kind === 'player') {
      const next = prompt('修改隊員代號（例如：1、AWP、IGL）：', hit.obj.label || '');
      if (next !== null && next.trim()) {
        this.callbacks.onBeforeMutate?.();
        hit.obj.label = next.trim().slice(0, 6);
        this.callbacks.onMutate?.();
        this.callbacks.onSelectionChange?.(this.getSelectedObject());
        this.render();
      }
    } else if (hit.kind === 'drawing' && hit.obj.type === 'text') {
      const next = prompt('修改文字標記：', hit.obj.text || '');
      if (next !== null && next.trim()) {
        this.callbacks.onBeforeMutate?.();
        hit.obj.text = next.trim();
        this.callbacks.onMutate?.();
        this.render();
      }
    }
  }

  _deleteHit(hit) {
    if (!this.phase) return;
    this.callbacks.onBeforeMutate?.();
    if (hit.kind === 'player') {
      this.phase.players = this.phase.players.filter(x => x.id !== hit.id);
    } else if (hit.kind === 'utility') {
      this.phase.utilities = this.phase.utilities.filter(x => x.id !== hit.id);
    } else if (hit.kind === 'drawing') {
      this.phase.drawings = this.phase.drawings.filter(x => x.id !== hit.id);
    }
    if (this.selected?.id === hit.id) {
      this.selected = null;
      this.callbacks.onSelectionChange?.(null);
    }
    this.callbacks.onMutate?.();
    this.render();
  }

  deleteSelected() {
    if (!this.selected || !this.phase) return;
    this._deleteHit(this.selected);
  }

  getSelectedObject() {
    if (!this.selected || !this.phase) return null;
    if (this.selected.kind === 'player') {
      const obj = this.phase.players.find(x => x.id === this.selected.id);
      return obj ? { kind: 'player', obj } : null;
    }
    if (this.selected.kind === 'utility') {
      const obj = this.phase.utilities.find(x => x.id === this.selected.id);
      return obj ? { kind: 'utility', obj } : null;
    }
    if (this.selected.kind === 'drawing') {
      const obj = this.phase.drawings.find(x => x.id === this.selected.id);
      return obj ? { kind: 'drawing', obj } : null;
    }
    return null;
  }

  // ===== Multi-Phase Animated Simulation Playback =====
  startPlayback(phases) {
    if (!phases || phases.length === 0) return;
    this.stopPlayback();
    this.playback.active = true;
    this.playback.phases = phases;
    this.playback.phaseIndex = 0;
    this.playback.progress = 0;
    this.playback.lastTime = performance.now();
    this.callbacks.onPlaybackState?.(true, 0);

    const tick = (now) => {
      if (!this.playback.active) return;
      const dt = now - this.playback.lastTime;
      this.playback.lastTime = now;

      this.playback.progress += dt / this.playback.durationPerPhase;
      if (this.playback.progress >= 1) {
        if (this.playback.phaseIndex < this.playback.phases.length - 1) {
          this.playback.phaseIndex++;
          this.playback.progress = 0;
          this.callbacks.onPlaybackState?.(true, this.playback.phaseIndex);
        } else {
          // Hold last frame briefly then stop
          this.playback.progress = 1;
          this.render();
          setTimeout(() => this.stopPlayback(), 900);
          return;
        }
      }
      this.render();
      this.playback.rafId = requestAnimationFrame(tick);
    };
    this.playback.rafId = requestAnimationFrame(tick);
  }

  stopPlayback() {
    if (this.playback.rafId) {
      cancelAnimationFrame(this.playback.rafId);
      this.playback.rafId = null;
    }
    const wasActive = this.playback.active;
    this.playback.active = false;
    if (wasActive) {
      this.callbacks.onPlaybackState?.(false, this.playback.phaseIndex);
      this.render();
    }
  }

  _getRenderPhaseData() {
    if (!this.playback.active) {
      return { phase: this.phase, utilProgress: 1 };
    }

    const phases = this.playback.phases;
    const idx = this.playback.phaseIndex;
    const t = this.playback.progress;
    const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;

    const curr = phases[idx];
    const prev = idx > 0 ? phases[idx - 1] : null;

    if (!prev) {
      return { phase: curr, utilProgress: Math.min(1, t * 1.45) };
    }

    // Interpolate players matched by id or (side + slot)
    const interpPlayers = curr.players.map(cp => {
      const pp = prev.players.find(x => x.id === cp.id || (x.side === cp.side && x.slot === cp.slot));
      if (!pp) return cp;
      let da = cp.angle - pp.angle;
      while (da > 180) da -= 360;
      while (da < -180) da += 360;
      return {
        ...cp,
        x: pp.x + (cp.x - pp.x) * ease,
        y: pp.y + (cp.y - pp.y) * ease,
        angle: pp.angle + da * ease
      };
    });

    return {
      phase: {
        ...curr,
        players: interpPlayers
      },
      utilProgress: Math.min(1, Math.max(0, (t - 0.15) / 0.65))
    };
  }

  // ===== Rendering Pipeline =====
  render(targetCtx = null, customSize = null, exportMeta = null) {
    const ctx = targetCtx || this.ctx;
    const w = customSize || this.cssWidth || 600;
    const h = customSize || this.cssHeight || 600;

    ctx.save();
    // Atmospheric tactical table spotlight
    const bgGrad = ctx.createRadialGradient(
      w * 0.5,
      h * 0.48,
      Math.min(w, h) * 0.08,
      w * 0.5,
      h * 0.5,
      Math.max(w, h) * 0.72
    );
    bgGrad.addColorStop(0, '#1a222c');
    bgGrad.addColorStop(0.55, '#11161d');
    bgGrad.addColorStop(1, '#090c10');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const effScale = customSize ? (customSize - 60) / 1000 : this._baseScale() * this.zoom;
    const ox = customSize ? 30 : this.offsetX;
    const oy = customSize ? 44 : this.offsetY;

    ctx.translate(ox, oy);
    ctx.scale(effScale, effScale);

    // 1. Tactical Radar Frame & Grid
    this._drawRadarBackdrop(ctx);

    // 2. Official Valve CS2 Radar PNG OR Custom Radar Image
    const mapDef = CS2_MAPS[this.mapId] || CS2_MAPS.mirage;
    this._drawOfficialRadar(ctx, mapDef);

    if (this.customRadarImg) {
      ctx.save();
      ctx.globalAlpha = this.customRadarOpacity;
      ctx.drawImage(this.customRadarImg, 0, 0, 1000, 1000);
      ctx.restore();
    }

    // 3. Callouts Layer
    if (this.layers.callouts) {
      this._drawCallouts(ctx, mapDef);
    }

    // 4. Phase Objects (Drawings -> Utilities -> Players)
    const { phase, utilProgress } = this._getRenderPhaseData();
    if (phase) {
      this._drawDrawings(ctx, phase.drawings || []);
      this._drawUtilities(ctx, phase.utilities || [], utilProgress);
      this._drawPlayers(ctx, phase.players || []);
    }

    // 5. 2026 Bilibili Lineup Pins Overlay
    if (this.showLineups && !exportMeta) {
      this._drawLineupPins(ctx);
    }

    ctx.restore();

    // Optional Export Header Bar
    if (exportMeta) {
      ctx.save();
      ctx.fillStyle = '#181d25';
      ctx.fillRect(0, 0, w, 44);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, 44);
      ctx.lineTo(w, 44);
      ctx.stroke();

      ctx.fillStyle = exportMeta.side === 'T' ? '#e5a93c' : '#64a6e8';
      ctx.font = '700 14px "JetBrains Mono", monospace';
      ctx.fillText(`${exportMeta.mapName.toUpperCase()} [${exportMeta.side}]`, 20, 27);

      ctx.fillStyle = '#eef2f6';
      ctx.font = '600 15px "Inter", "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${exportMeta.title}  ·  ${exportMeta.phaseName} (${exportMeta.clock})`, w / 2, 27);

      ctx.fillStyle = '#647182';
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText('TACBOARD / CS2', w - 20, 27);
      ctx.restore();
    }
  }

  _drawRadarBackdrop(ctx) {
    // Map square frame matching CS2 steel-slate void
    ctx.fillStyle = '#161b22';
    ctx.fillRect(0, 0, 1000, 1000);

    // Restrained neutral hairline grid
    if (this.layers.grid) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      for (let i = 0; i <= 1000; i += 50) {
        ctx.beginPath();
        ctx.moveTo(i, 0); ctx.lineTo(i, 1000);
        ctx.moveTo(0, i); ctx.lineTo(1000, i);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(155, 163, 176, 0.24)';
      ctx.font = '500 11px "JetBrains Mono", monospace';
      const cols = ['A','B','C','D','E','F','G','H','I','J'];
      for (let i = 0; i < 10; i++) {
        ctx.fillText(cols[i], i * 100 + 46, 16);
        ctx.fillText(String(i + 1), 8, i * 100 + 53);
      }
    }

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(0.75, 0.75, 998.5, 998.5);

    // Crisp tactical corner brackets
    const bLen = 26;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.24)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    // Top-Left
    ctx.moveTo(1, bLen); ctx.lineTo(1, 1); ctx.lineTo(bLen, 1);
    // Top-Right
    ctx.moveTo(999 - bLen, 1); ctx.lineTo(999, 1); ctx.lineTo(999, bLen);
    // Bottom-Left
    ctx.moveTo(1, 999 - bLen); ctx.lineTo(1, 999); ctx.lineTo(bLen, 999);
    // Bottom-Right
    ctx.moveTo(999 - bLen, 999); ctx.lineTo(999, 999); ctx.lineTo(999, 999 - bLen);
    ctx.stroke();
  }

  _drawOfficialRadar(ctx, map) {
    const url = (this.floor === 'lower' && map.lowerRadar) ? map.lowerRadar : map.radar;
    if (!url) return;
    if (!this.radarCache[url]) {
      const img = new Image();
      img.onload = () => this.render();
      img.src = url;
      this.radarCache[url] = img;
    }
    const img = this.radarCache[url];
    if (img && img.complete && img.naturalWidth > 0) {
      ctx.save();
      ctx.drawImage(img, 0, 0, 1000, 1000);
      ctx.restore();
    } else {
      ctx.save();
      ctx.fillStyle = '#636b78';
      ctx.font = '500 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`LOADING ${map.name.toUpperCase()}...`, 500, 500);
      ctx.restore();
    }
  }

  _drawCallouts(ctx, map) {
    const list = (this.floor === 'lower' && map.lowerCallouts) ? map.lowerCallouts : (map.callouts || []);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.lineJoin = 'round';
    for (const c of list) {
      // Broadcast-style crisp outlined typography (zero boxy pills)
      ctx.font = '600 12px "Inter", "Noto Sans TC", sans-serif';
      ctx.strokeStyle = 'rgba(8, 9, 11, 0.92)';
      ctx.lineWidth = 3.6;
      ctx.strokeText(c.zh, c.x, c.y);
      ctx.fillStyle = 'rgba(232, 234, 237, 0.9)';
      ctx.fillText(c.zh, c.x, c.y);

      ctx.font = '600 8.5px "JetBrains Mono", monospace';
      ctx.lineWidth = 2.8;
      ctx.strokeText(c.en.toUpperCase(), c.x, c.y + 12.5);
      ctx.fillStyle = 'rgba(155, 163, 176, 0.78)';
      ctx.fillText(c.en.toUpperCase(), c.x, c.y + 12.5);
    }
    ctx.restore();
  }

  _drawDrawings(ctx, drawings) {
    for (const d of drawings) {
      if (!d.points || d.points.length === 0) continue;
      const isSelected = this.selected?.kind === 'drawing' && this.selected.id === d.id;

      ctx.save();
      ctx.strokeStyle = d.color || '#f59e0b';
      ctx.fillStyle = d.color || '#f59e0b';
      ctx.lineWidth = (d.width || 3.5) + (isSelected ? 1.5 : 0);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      if (d.type === 'text') {
        const pt = d.points[0];
        ctx.font = '700 15px "Noto Sans TC", sans-serif';
        const tw = ctx.measureText(d.text || '').width;
        ctx.fillStyle = 'rgba(9, 12, 18, 0.88)';
        this._roundRect(ctx, pt.x - tw / 2 - 10, pt.y - 14, tw + 20, 28, 6);
        ctx.fill();
        ctx.strokeStyle = isSelected ? '#ffffff' : (d.color || '#f59e0b');
        ctx.lineWidth = isSelected ? 2 : 1.5;
        ctx.stroke();

        ctx.fillStyle = '#f8fafc';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(d.text || '', pt.x, pt.y);
      } else if (d.points.length >= 2) {
        if (d.type === 'dashed') {
          ctx.setLineDash([10, 7]);
        }
        ctx.beginPath();
        ctx.moveTo(d.points[0].x, d.points[0].y);
        for (let i = 1; i < d.points.length; i++) {
          ctx.lineTo(d.points[i].x, d.points[i].y);
        }
        ctx.stroke();
        ctx.setLineDash([]);

        if (d.type === 'arrow') {
          const prev = d.points[d.points.length - 2];
          const tip = d.points[d.points.length - 1];
          const angle = Math.atan2(tip.y - prev.y, tip.x - prev.x);
          const headLen = 16;
          ctx.beginPath();
          ctx.moveTo(tip.x, tip.y);
          ctx.lineTo(tip.x - headLen * Math.cos(angle - Math.PI / 6), tip.y - headLen * Math.sin(angle - Math.PI / 6));
          ctx.lineTo(tip.x - headLen * Math.cos(angle + Math.PI / 6), tip.y - headLen * Math.sin(angle + Math.PI / 6));
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();
    }
  }

  _drawUtilities(ctx, utilities, progress = 1) {
    for (const u of utilities) {
      const isSelected = this.selected?.kind === 'utility' && this.selected.id === u.id;
      ctx.save();

      // Current projectile position during playback
      const flyT = Math.min(1, progress * 1.35);
      const curX = u.hasTrajectory ? u.fromX + (u.toX - u.fromX) * flyT : u.toX;
      const curY = u.hasTrajectory ? u.fromY + (u.toY - u.fromY) * flyT : u.toY;
      const bloomT = u.hasTrajectory ? Math.max(0, Math.min(1, (progress - 0.55) / 0.45)) : Math.min(1, progress * 1.5);

      // 1. Trajectory line
      if (this.layers.trajectories && u.hasTrajectory && u.type !== 'c4') {
        ctx.save();
        ctx.strokeStyle = u.color || '#94a3b8';
        ctx.lineWidth = isSelected ? 2.8 : 2;
        ctx.globalAlpha = 0.72;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.moveTo(u.fromX, u.fromY);
        ctx.lineTo(curX, curY);
        ctx.stroke();
        ctx.setLineDash([]);

        // Throw origin dot
        ctx.beginPath();
        ctx.arc(u.fromX, u.fromY, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = '#0f172a';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
      }

      // 2. Effect area & icon (when landed or static)
      const x = flyT < 1 ? curX : u.toX;
      const y = flyT < 1 ? curY : u.toY;

      if (u.type === 'smoke') {
        if (bloomT > 0.05) {
          const r = 36 * bloomT;
          const grad = ctx.createRadialGradient(x, y, 4, x, y, r);
          grad.addColorStop(0, 'rgba(226, 232, 240, 0.56)');
          grad.addColorStop(0.65, 'rgba(148, 163, 184, 0.34)');
          grad.addColorStop(1, 'rgba(100, 116, 139, 0.05)');
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.strokeStyle = isSelected ? '#ffffff' : 'rgba(226, 232, 240, 0.75)';
          ctx.lineWidth = isSelected ? 2.5 : 1.6;
          ctx.stroke();
        }
        this._drawUtilBadge(ctx, x, y, 'S', '#e2e8f0', '#0f172a', isSelected);
      } else if (u.type === 'molotov') {
        if (bloomT > 0.05) {
          const r = 34 * bloomT;
          const grad = ctx.createRadialGradient(x, y, 4, x, y, r);
          grad.addColorStop(0, 'rgba(251, 146, 60, 0.62)');
          grad.addColorStop(0.6, 'rgba(239, 68, 68, 0.36)');
          grad.addColorStop(1, 'rgba(239, 68, 68, 0.04)');
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = grad;
          ctx.fill();
          ctx.strokeStyle = isSelected ? '#ffffff' : 'rgba(249, 115, 22, 0.85)';
          ctx.lineWidth = isSelected ? 2.5 : 1.6;
          ctx.stroke();
        }
        this._drawUtilBadge(ctx, x, y, 'M', '#f97316', '#ffffff', isSelected);
      } else if (u.type === 'flash') {
        if (bloomT > 0.05) {
          const r = 24 * bloomT;
          ctx.strokeStyle = 'rgba(253, 224, 71, 0.75)';
          ctx.lineWidth = 2;
          for (let k = 0; k < 8; k++) {
            const ang = (k * Math.PI) / 4;
            ctx.beginPath();
            ctx.moveTo(x + Math.cos(ang) * 11, y + Math.sin(ang) * 11);
            ctx.lineTo(x + Math.cos(ang) * r, y + Math.sin(ang) * r);
            ctx.stroke();
          }
        }
        this._drawUtilBadge(ctx, x, y, 'F', '#fde047', '#0f172a', isSelected);
      } else if (u.type === 'he') {
        if (bloomT > 0.05) {
          const r = 28 * bloomT;
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(239, 68, 68, 0.22)';
          ctx.fill();
          ctx.strokeStyle = 'rgba(239, 68, 68, 0.75)';
          ctx.lineWidth = 1.6;
          ctx.setLineDash([4, 4]);
          ctx.stroke();
          ctx.setLineDash([]);
        }
        this._drawUtilBadge(ctx, x, y, 'HE', '#ef4444', '#ffffff', isSelected);
      } else if (u.type === 'c4') {
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(239, 68, 68, 0.25)';
        ctx.fill();
        ctx.strokeStyle = '#ef4444';
        ctx.lineWidth = 2;
        ctx.stroke();
        this._drawUtilBadge(ctx, x, y, 'C4', '#dc2626', '#ffffff', isSelected);
      }

      // Utility label pill
      if (u.label && bloomT > 0.3) {
        ctx.font = '600 11px "Noto Sans TC", sans-serif';
        const tw = ctx.measureText(u.label).width;
        ctx.fillStyle = 'rgba(8, 12, 18, 0.85)';
        this._roundRect(ctx, x - tw / 2 - 6, y + 18, tw + 12, 18, 4);
        ctx.fill();
        ctx.fillStyle = '#e2e8f0';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(u.label, x, y + 27);
      }

      ctx.restore();
    }
  }

  _drawUtilBadge(ctx, x, y, text, bg, fg, isSelected) {
    ctx.beginPath();
    ctx.arc(x, y, 11.5, 0, Math.PI * 2);
    ctx.fillStyle = bg;
    ctx.fill();
    ctx.strokeStyle = isSelected ? '#ffffff' : '#090c10';
    ctx.lineWidth = isSelected ? 2.5 : 2;
    ctx.stroke();

    ctx.fillStyle = fg;
    ctx.font = '800 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, x, y + 0.5);
  }

  _drawPlayers(ctx, players) {
    for (const p of players) {
      const isSelected = this.selected?.kind === 'player' && this.selected.id === p.id;
      const rad = ((p.angle || 0) * Math.PI) / 180;
      const isT = p.side === 'T';
      const teamRing = isT ? '#de9b35' : '#5d9cec';

      ctx.save();

      // 1. Restrained FOV Vision Cone
      if (this.layers.fov && p.showFov !== false) {
        const coneLen = 74;
        const spread = 0.38;
        const grad = ctx.createRadialGradient(p.x, p.y, 12, p.x, p.y, coneLen);
        grad.addColorStop(0, isT ? 'rgba(222, 155, 53, 0.22)' : 'rgba(93, 156, 236, 0.22)');
        grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.beginPath();
        ctx.moveTo(p.x, p.y);
        ctx.arc(p.x, p.y, coneLen, rad - spread, rad + spread);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // 2. Facing direction nose triangle
      const noseX = p.x + Math.cos(rad) * 20;
      const noseY = p.y + Math.sin(rad) * 20;
      ctx.beginPath();
      ctx.moveTo(noseX, noseY);
      ctx.lineTo(p.x + Math.cos(rad - 0.52) * 13.5, p.y + Math.sin(rad - 0.52) * 13.5);
      ctx.lineTo(p.x + Math.cos(rad + 0.52) * 13.5, p.y + Math.sin(rad + 0.52) * 13.5);
      ctx.closePath();
      ctx.fillStyle = teamRing;
      ctx.fill();

      // 3. Player Token Body
      ctx.beginPath();
      ctx.arc(p.x, p.y, 13.5, 0, Math.PI * 2);
      ctx.fillStyle = '#121417';
      ctx.fill();
      ctx.strokeStyle = isSelected ? '#ffffff' : (p.color || teamRing);
      ctx.lineWidth = isSelected ? 3 : 2.6;
      ctx.stroke();

      // Inner tint
      ctx.beginPath();
      ctx.arc(p.x, p.y, 9.5, 0, Math.PI * 2);
      ctx.fillStyle = p.color || teamRing;
      ctx.globalAlpha = 0.2;
      ctx.fill();
      ctx.globalAlpha = 1;

      // Label
      ctx.fillStyle = '#f1f5f9';
      ctx.font = '700 11.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(p.label || String(p.slot), p.x, p.y + 0.5);

      // 4. Aim Rotation Handle when selected
      if (isSelected) {
        const hx = p.x + Math.cos(rad) * 32;
        const hy = p.y + Math.sin(rad) * 32;
        ctx.beginPath();
        ctx.moveTo(p.x + Math.cos(rad) * 15, p.y + Math.sin(rad) * 15);
        ctx.lineTo(hx, hy);
        ctx.strokeStyle = 'rgba(255,255,255,0.6)';
        ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(hx, hy, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.strokeStyle = '#121417';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      ctx.restore();
    }
  }

  _drawLineupPins(ctx) {
    const typeColors = {
      smoke: { bg: '#d4dce6', fg: '#0b0c0e', code: 'S' },
      flash: { bg: '#eab308', fg: '#0b0c0e', code: 'F' },
      molotov: { bg: '#ea580c', fg: '#ffffff', code: 'M' },
      he: { bg: '#dc2626', fg: '#ffffff', code: 'HE' }
    };

    // Draw trajectory for hovered lineup first so pin stays crisp on top
    const hovered = this.lineups.find(l => l.id === this.hoveredLineupId);
    if (hovered) {
      const sideCol = hovered.side === 'CT' ? '#5d9cec' : '#de9b35';
      ctx.save();
      ctx.strokeStyle = sideCol;
      ctx.lineWidth = 2.4;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      ctx.moveTo(hovered.fromX, hovered.fromY);
      ctx.lineTo(hovered.toX, hovered.toY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Standing origin reticle
      ctx.beginPath();
      ctx.arc(hovered.fromX, hovered.fromY, 9, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(18, 20, 23, 0.9)';
      ctx.fill();
      ctx.strokeStyle = sideCol;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(hovered.fromX, hovered.fromY, 3, 0, Math.PI * 2);
      ctx.fillStyle = sideCol;
      ctx.fill();

      // Standing label
      ctx.font = '600 10.5px "Inter", "Noto Sans TC", sans-serif';
      const st = `站位: ${hovered.stand}`;
      const sw = ctx.measureText(st).width;
      ctx.fillStyle = 'rgba(11, 12, 14, 0.92)';
      this._roundRect(ctx, hovered.fromX - sw / 2 - 7, hovered.fromY - 28, sw + 14, 19, 3);
      ctx.fill();
      ctx.strokeStyle = sideCol;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#e8eaed';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(st, hovered.fromX, hovered.fromY - 18.5);
      ctx.restore();
    }

    for (const l of this.lineups) {
      const isHover = l.id === this.hoveredLineupId;
      const sideCol = l.side === 'CT' ? '#5d9cec' : '#de9b35';
      const tc = typeColors[l.type] || typeColors.smoke;

      ctx.save();
      // Subtle outer ring showing T/CT side
      ctx.beginPath();
      ctx.arc(l.toX, l.toY, isHover ? 16 : 13.5, 0, Math.PI * 2);
      ctx.fillStyle = isHover ? 'rgba(18, 20, 23, 0.96)' : 'rgba(18, 20, 23, 0.85)';
      ctx.fill();
      ctx.strokeStyle = isHover ? '#ffffff' : sideCol;
      ctx.lineWidth = isHover ? 2.5 : 2;
      ctx.stroke();

      // Inner grenade dot
      ctx.beginPath();
      ctx.arc(l.toX, l.toY, 8.5, 0, Math.PI * 2);
      ctx.fillStyle = tc.bg;
      ctx.fill();

      ctx.fillStyle = tc.fg;
      ctx.font = '800 8.5px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tc.code, l.toX, l.toY + 0.5);

      if (isHover) {
        ctx.font = '600 11.5px "Inter", "Noto Sans TC", sans-serif';
        const txt = `${l.name} (${l.author})`;
        const tw = ctx.measureText(txt).width;
        ctx.fillStyle = 'rgba(11, 12, 14, 0.94)';
        this._roundRect(ctx, l.toX - tw / 2 - 8, l.toY + 20, tw + 16, 22, 3);
        ctx.fill();
        ctx.strokeStyle = sideCol;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = '#e8eaed';
        ctx.fillText(txt, l.toX, l.toY + 31);
      }
      ctx.restore();
    }
  }

  _roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  exportPngDataUrl(meta) {
    const off = document.createElement('canvas');
    const size = 1200;
    off.width = size;
    off.height = size;
    const octx = off.getContext('2d');
    const prevSelected = this.selected;
    this.selected = null;
    this.render(octx, size, meta);
    this.selected = prevSelected;
    this.render();
    return off.toDataURL('image/png');
  }
}

window.TacticalBoard = TacticalBoard;

