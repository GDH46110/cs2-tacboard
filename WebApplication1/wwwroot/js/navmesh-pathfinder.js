// CS2 Radar NavMesh Extractor & Clearance-Weighted A* Pathfinder
// Builds a walkable corridor grid directly from official transparent Valve radar PNGs
// so animated players always route around walls and buildings in 0..1000 logical space.
(() => {
  const GRID = 250; // 250 x 250 grid, 4 logical units per cell (0..1000)
  const CELL = 4;
  const SAMPLE_SIZE = 500; // 2x2 pixel sampling per grid cell
  const TOTAL = GRID * GRID;

  const DIRS = [
    { dx: 1, dy: 0, cost: 1, diag: false },
    { dx: -1, dy: 0, cost: 1, diag: false },
    { dx: 0, dy: 1, cost: 1, diag: false },
    { dx: 0, dy: -1, cost: 1, diag: false },
    { dx: 1, dy: 1, cost: Math.SQRT2, diag: true },
    { dx: -1, dy: 1, cost: Math.SQRT2, diag: true },
    { dx: 1, dy: -1, cost: Math.SQRT2, diag: true },
    { dx: -1, dy: -1, cost: Math.SQRT2, diag: true }
  ];

  class MinHeap {
    constructor() {
      this.nodes = [];
      this.scores = [];
    }
    get size() {
      return this.nodes.length;
    }
    push(node, score) {
      let i = this.nodes.length;
      this.nodes.push(node);
      this.scores.push(score);
      while (i > 0) {
        const p = (i - 1) >> 1;
        if (this.scores[p] <= score) break;
        this.nodes[i] = this.nodes[p];
        this.scores[i] = this.scores[p];
        i = p;
      }
      this.nodes[i] = node;
      this.scores[i] = score;
    }
    pop() {
      const top = this.nodes[0];
      const lastNode = this.nodes.pop();
      const lastScore = this.scores.pop();
      const len = this.nodes.length;
      if (len > 0) {
        let i = 0;
        while (true) {
          const l = (i << 1) + 1;
          const r = l + 1;
          let smallest = i;
          let smallestScore = lastScore;
          if (l < len && this.scores[l] < smallestScore) {
            smallest = l;
            smallestScore = this.scores[l];
          }
          if (r < len && this.scores[r] < smallestScore) {
            smallest = r;
          }
          if (smallest === i) break;
          this.nodes[i] = this.nodes[smallest];
          this.scores[i] = this.scores[smallest];
          i = smallest;
        }
        this.nodes[i] = lastNode;
        this.scores[i] = lastScore;
      }
      return top;
    }
  }

  class RadarNavMesh {
    constructor(clearance) {
      this.grid = GRID;
      this.cell = CELL;
      this.clearance = clearance; // Uint8Array(GRID * GRID)
    }

    static buildFromImage(img) {
      if (!img || !img.complete || img.naturalWidth <= 0) return null;
      let data;
      try {
        const canvas = document.createElement('canvas');
        canvas.width = SAMPLE_SIZE;
        canvas.height = SAMPLE_SIZE;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (!ctx) return null;
        ctx.clearRect(0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
        ctx.drawImage(img, 0, 0, SAMPLE_SIZE, SAMPLE_SIZE);
        data = ctx.getImageData(0, 0, SAMPLE_SIZE, SAMPLE_SIZE).data;
      } catch {
        // SecurityError when running from file:// or cross-origin tainted image
        return null;
      }

      const clearance = new Uint8Array(TOTAL);
      let walkableCount = 0;

      for (let gy = 0; gy < GRID; gy++) {
        const py0 = gy * 2;
        const py1 = py0 + 1;
        const rowOffset = gy * GRID;
        for (let gx = 0; gx < GRID; gx++) {
          const px0 = gx * 2;
          const px1 = px0 + 1;
          const a0 = data[(py0 * SAMPLE_SIZE + px0) * 4 + 3];
          const a1 = data[(py0 * SAMPLE_SIZE + px1) * 4 + 3];
          const a2 = data[(py1 * SAMPLE_SIZE + px0) * 4 + 3];
          const a3 = data[(py1 * SAMPLE_SIZE + px1) * 4 + 3];
          const minAlpha = Math.min(a0, a1, a2, a3);
          if (minAlpha >= 110) {
            clearance[rowOffset + gx] = 255;
            walkableCount++;
          } else {
            clearance[rowOffset + gx] = 0;
          }
        }
      }

      const walkableRatio = walkableCount / TOTAL;
      // Reject opaque JPG/backgrounds (>92% walkable) or blank/empty images (<5%)
      if (walkableRatio > 0.92 || walkableRatio < 0.05) {
        return null;
      }

      // 2-Pass Chamfer Distance Transform (Chebyshev/8-neighbor wall distance)
      // Forward pass: top-to-bottom, left-to-right
      for (let y = 0; y < GRID; y++) {
        const row = y * GRID;
        for (let x = 0; x < GRID; x++) {
          const idx = row + x;
          if (clearance[idx] === 0) continue;
          const left = x > 0 ? clearance[idx - 1] : 0;
          const top = y > 0 ? clearance[idx - GRID] : 0;
          const topLeft = (x > 0 && y > 0) ? clearance[idx - GRID - 1] : 0;
          const topRight = (x < GRID - 1 && y > 0) ? clearance[idx - GRID + 1] : 0;
          const m = Math.min(left, top, topLeft, topRight) + 1;
          if (m < clearance[idx]) clearance[idx] = m;
        }
      }

      // Backward pass: bottom-to-top, right-to-left
      for (let y = GRID - 1; y >= 0; y--) {
        const row = y * GRID;
        for (let x = GRID - 1; x >= 0; x--) {
          const idx = row + x;
          if (clearance[idx] === 0) continue;
          const right = x < GRID - 1 ? clearance[idx + 1] : 0;
          const bottom = y < GRID - 1 ? clearance[idx + GRID] : 0;
          const bottomRight = (x < GRID - 1 && y < GRID - 1) ? clearance[idx + GRID + 1] : 0;
          const bottomLeft = (x > 0 && y < GRID - 1) ? clearance[idx + GRID - 1] : 0;
          const m = Math.min(right, bottom, bottomRight, bottomLeft) + 1;
          if (m < clearance[idx]) clearance[idx] = m;
        }
      }

      return new RadarNavMesh(clearance);
    }

    static directPolyline(worldPoints) {
      const clean = [];
      for (const pt of (worldPoints || [])) {
        if (!pt || typeof pt.x !== 'number' || typeof pt.y !== 'number') continue;
        if (clean.length === 0 || Math.hypot(pt.x - clean[clean.length - 1].x, pt.y - clean[clean.length - 1].y) > 0.5) {
          clean.push({ x: pt.x, y: pt.y });
        }
      }
      if (clean.length === 1) {
        clean.push({ x: clean[0].x, y: clean[0].y });
      }
      return RadarNavMesh.buildPolyline(clean);
    }

    static buildPolyline(pts) {
      const points = (pts || []).map(p => ({ x: p.x, y: p.y }));
      if (points.length === 0) {
        return { points: [], cumLen: [0], totalLen: 0 };
      }
      if (points.length === 1) {
        points.push({ x: points[0].x, y: points[0].y });
      }
      const cumLen = [0];
      let total = 0;
      for (let i = 1; i < points.length; i++) {
        total += Math.hypot(points[i].x - points[i - 1].x, points[i].y - points[i - 1].y);
        cumLen.push(total);
      }
      return { points, cumLen, totalLen: total };
    }

    static samplePolyline(poly, dist, lookAhead = 28) {
      const { points, cumLen, totalLen } = poly;
      if (!points || points.length === 0) {
        return { x: 0, y: 0, tangentAngle: 0, segIndex: 0, segT: 0 };
      }
      if (totalLen < 0.001 || points.length === 1) {
        return { x: points[0].x, y: points[0].y, tangentAngle: 0, segIndex: 0, segT: 0 };
      }

      const evalAt = (d) => {
        const clamped = Math.max(0, Math.min(totalLen, d));
        // Binary or linear search over segments
        let lo = 0;
        let hi = cumLen.length - 2;
        while (lo < hi) {
          const mid = (lo + hi + 1) >> 1;
          if (cumLen[mid] <= clamped) lo = mid;
          else hi = mid - 1;
        }
        const segStart = cumLen[lo];
        const segEnd = cumLen[lo + 1];
        const segLen = segEnd - segStart;
        const segT = segLen > 0.0001 ? (clamped - segStart) / segLen : 0;
        const a = points[lo];
        const b = points[lo + 1];
        return {
          x: a.x + (b.x - a.x) * segT,
          y: a.y + (b.y - a.y) * segT,
          segIndex: lo,
          segT
        };
      };

      const cur = evalAt(dist);
      let aheadDist = Math.min(totalLen, dist + lookAhead);
      let ahead = evalAt(aheadDist);

      // If near the very end of the path, look backward slightly for stable heading
      let dx = ahead.x - cur.x;
      let dy = ahead.y - cur.y;
      if (Math.hypot(dx, dy) < 1.5) {
        const backDist = Math.max(0, dist - Math.min(18, totalLen * 0.2));
        const back = evalAt(backDist);
        dx = cur.x - back.x;
        dy = cur.y - back.y;
        if (Math.hypot(dx, dy) < 0.5) {
          const a = points[cur.segIndex];
          const b = points[Math.min(points.length - 1, cur.segIndex + 1)];
          dx = b.x - a.x;
          dy = b.y - a.y;
        }
      }

      const tangentAngle = (Math.atan2(dy, dx) * 180) / Math.PI;
      return {
        x: cur.x,
        y: cur.y,
        tangentAngle,
        segIndex: cur.segIndex,
        segT: cur.segT
      };
    }

    worldToGrid(wx, wy) {
      const gx = Math.max(0, Math.min(GRID - 1, Math.floor(wx / CELL)));
      const gy = Math.max(0, Math.min(GRID - 1, Math.floor(wy / CELL)));
      return { gx, gy };
    }

    gridToWorld(gx, gy) {
      return {
        x: (gx + 0.5) * CELL,
        y: (gy + 0.5) * CELL
      };
    }

    getClearanceAt(gx, gy) {
      if (gx < 0 || gx >= GRID || gy < 0 || gy >= GRID) return 0;
      return this.clearance[gy * GRID + gx];
    }

    snapWorldPoint(wx, wy, maxRadius = 22) {
      const g = this.worldToGrid(wx, wy);
      const snapped = this.snapToWalkable(g.gx, g.gy, maxRadius);
      return this.gridToWorld(snapped.gx, snapped.gy);
    }

    snapToWalkable(gx, gy, maxRadius = 22) {
      const c0 = this.getClearanceAt(gx, gy);
      if (c0 >= 2) return { gx, gy, clearance: c0 };

      let bestFallback = c0 >= 1 ? { gx, gy, clearance: c0, d2: 0 } : null;

      for (let r = 1; r <= maxRadius; r++) {
        let bestPreferred = null;
        const minX = Math.max(0, gx - r);
        const maxX = Math.min(GRID - 1, gx + r);
        const minY = Math.max(0, gy - r);
        const maxY = Math.min(GRID - 1, gy + r);

        for (let y = minY; y <= maxY; y++) {
          for (let x = minX; x <= maxX; x++) {
            // Only examine perimeter of square ring radius r
            if (Math.abs(x - gx) !== r && Math.abs(y - gy) !== r) continue;
            const c = this.clearance[y * GRID + x];
            if (c === 0) continue;
            const d2 = (x - gx) * (x - gx) + (y - gy) * (y - gy);
            if (c >= 2) {
              if (!bestPreferred || d2 < bestPreferred.d2 || (d2 === bestPreferred.d2 && c > bestPreferred.clearance)) {
                bestPreferred = { gx: x, gy: y, clearance: c, d2 };
              }
            } else if (!bestFallback || d2 < bestFallback.d2) {
              bestFallback = { gx: x, gy: y, clearance: c, d2 };
            }
          }
        }
        if (bestPreferred) {
          return { gx: bestPreferred.gx, gy: bestPreferred.gy, clearance: bestPreferred.clearance };
        }
      }

      if (bestFallback) {
        return { gx: bestFallback.gx, gy: bestFallback.gy, clearance: bestFallback.clearance };
      }
      return { gx, gy, clearance: c0 };
    }

    _stepCostMultiplier(c, allowWallFallback) {
      if (c === 0) return allowWallFallback ? 80.0 : Infinity;
      if (c === 1) return 6.0;
      if (c === 2) return 2.8;
      if (c === 3) return 1.45;
      return 1.0;
    }

    _astar(start, goal, allowWallFallback) {
      const startIdx = start.gy * GRID + start.gx;
      const goalIdx = goal.gy * GRID + goal.gx;
      if (startIdx === goalIdx) return [{ gx: start.gx, gy: start.gy }];

      const gScore = new Float32Array(TOTAL);
      gScore.fill(Infinity);
      const parent = new Int32Array(TOTAL);
      parent.fill(-1);
      const closed = new Uint8Array(TOTAL);

      const heap = new MinHeap();
      gScore[startIdx] = 0;
      heap.push(startIdx, Math.hypot(goal.gx - start.gx, goal.gy - start.gy));

      while (heap.size > 0) {
        const curIdx = heap.pop();
        if (closed[curIdx]) continue;
        if (curIdx === goalIdx) {
          const path = [];
          let p = curIdx;
          while (p !== -1) {
            path.push({ gx: p % GRID, gy: Math.floor(p / GRID) });
            p = parent[p];
          }
          path.reverse();
          return path;
        }
        closed[curIdx] = 1;

        const cx = curIdx % GRID;
        const cy = Math.floor(curIdx / GRID);
        const curG = gScore[curIdx];

        for (let d = 0; d < 8; d++) {
          const dir = DIRS[d];
          const nx = cx + dir.dx;
          const ny = cy + dir.dy;
          if (nx < 0 || nx >= GRID || ny < 0 || ny >= GRID) continue;

          const nIdx = ny * GRID + nx;
          if (closed[nIdx]) continue;

          const c = this.clearance[nIdx];
          if (!allowWallFallback && c === 0) continue;

          if (dir.diag && !allowWallFallback) {
            // Prevent cutting diagonally across wall corners
            const cHoriz = this.clearance[cy * GRID + nx];
            const cVert = this.clearance[ny * GRID + cx];
            if (cHoriz === 0 || cVert === 0) continue;
          }

          const mult = this._stepCostMultiplier(c, allowWallFallback);
          const tentativeG = curG + dir.cost * mult;
          if (tentativeG < gScore[nIdx]) {
            gScore[nIdx] = tentativeG;
            parent[nIdx] = curIdx;
            const h = Math.hypot(goal.gx - nx, goal.gy - ny);
            heap.push(nIdx, tentativeG + h);
          }
        }
      }

      return null;
    }

    _hasSafeLineOfSight(ax, ay, bx, by, minClearance = 2) {
      let x0 = ax;
      let y0 = ay;
      const x1 = bx;
      const y1 = by;
      const dx = Math.abs(x1 - x0);
      const dy = Math.abs(y1 - y0);
      const sx = x0 < x1 ? 1 : -1;
      const sy = y0 < y1 ? 1 : -1;
      let err = dx - dy;

      while (true) {
        if (this.getClearanceAt(x0, y0) < minClearance) return false;
        if (x0 === x1 && y0 === y1) break;
        const e2 = err * 2;
        const stepX = e2 > -dy;
        const stepY = e2 < dx;
        // Supercover check on diagonal transitions so rays never leak across wall corners
        if (stepX && stepY) {
          if (this.getClearanceAt(x0 + sx, y0) < minClearance || this.getClearanceAt(x0, y0 + sy) < minClearance) {
            return false;
          }
        }
        if (stepX) {
          err -= dy;
          x0 += sx;
        }
        if (stepY) {
          err += dx;
          y0 += sy;
        }
      }
      return true;
    }

    _smoothGridPath(gridPath) {
      if (!gridPath || gridPath.length <= 2) return gridPath;
      const smoothed = [gridPath[0]];
      let i = 0;

      while (i < gridPath.length - 1) {
        let furthest = i + 1;
        let minClearOnSpan = this.getClearanceAt(gridPath[i].gx, gridPath[i].gy);

        for (let j = i + 1; j < gridPath.length; j++) {
          const cj = this.getClearanceAt(gridPath[j].gx, gridPath[j].gy);
          if (cj < minClearOnSpan) minClearOnSpan = cj;
          const reqClear = Math.max(1, Math.min(3, minClearOnSpan));
          if (this._hasSafeLineOfSight(gridPath[i].gx, gridPath[i].gy, gridPath[j].gx, gridPath[j].gy, reqClear)) {
            furthest = j;
          }
        }
        smoothed.push(gridPath[furthest]);
        i = furthest;
      }

      return smoothed;
    }

    _roundCorners(worldPts) {
      if (!worldPts || worldPts.length <= 2) return worldPts;
      const out = [worldPts[0]];

      for (let i = 1; i < worldPts.length - 1; i++) {
        const a = out[out.length - 1];
        const b = worldPts[i];
        const c = worldPts[i + 1];

        const abx = a.x - b.x;
        const aby = a.y - b.y;
        const cbx = c.x - b.x;
        const cby = c.y - b.y;
        const lenAB = Math.hypot(abx, aby);
        const lenCB = Math.hypot(cbx, cby);

        if (lenAB < 14 || lenCB < 14) {
          out.push(b);
          continue;
        }

        const dot = (abx * cbx + aby * cby) / (lenAB * lenCB);
        const clampedDot = Math.max(-1, Math.min(1, dot));
        const interiorAngle = Math.acos(clampedDot); // pi = straight, small = sharp turn
        const turnAngle = Math.PI - interiorAngle;

        if (turnAngle < (12 * Math.PI) / 180) {
          out.push(b);
          continue;
        }

        const cut = Math.min(18, lenAB * 0.35, lenCB * 0.35);
        const pIn = { x: b.x + (abx / lenAB) * cut, y: b.y + (aby / lenAB) * cut };
        const pOut = { x: b.x + (cbx / lenCB) * cut, y: b.y + (cby / lenCB) * cut };

        const bezPts = [];
        for (const t of [0.2, 0.5, 0.8]) {
          const omt = 1 - t;
          bezPts.push({
            x: omt * omt * pIn.x + 2 * omt * t * b.x + t * t * pOut.x,
            y: omt * omt * pIn.y + 2 * omt * t * b.y + t * t * pOut.y
          });
        }

        // Verify all generated curve points + segments preserve wall clearance >= 2
        let safe = true;
        const checkChain = [pIn, ...bezPts, pOut];
        for (let k = 0; k < checkChain.length; k++) {
          const g = this.worldToGrid(checkChain[k].x, checkChain[k].y);
          if (this.getClearanceAt(g.gx, g.gy) < 2) {
            safe = false;
            break;
          }
          if (k > 0) {
            const gPrev = this.worldToGrid(checkChain[k - 1].x, checkChain[k - 1].y);
            if (!this._hasSafeLineOfSight(gPrev.gx, gPrev.gy, g.gx, g.gy, 2)) {
              safe = false;
              break;
            }
          }
        }

        if (safe) {
          out.push(pIn, ...bezPts, pOut);
        } else {
          out.push(b);
        }
      }

      out.push(worldPts[worldPts.length - 1]);
      return out;
    }

    findPath(x1, y1, x2, y2) {
      if (Math.hypot(x2 - x1, y2 - y1) < 8) {
        return [{ x: x1, y: y1 }, { x: x2, y: y2 }];
      }

      const rawG1 = this.worldToGrid(x1, y1);
      const rawG2 = this.worldToGrid(x2, y2);
      const c1 = this.getClearanceAt(rawG1.gx, rawG1.gy);
      const c2 = this.getClearanceAt(rawG2.gx, rawG2.gy);

      const g1 = this.snapToWalkable(rawG1.gx, rawG1.gy, 22);
      const g2 = this.snapToWalkable(rawG2.gx, rawG2.gy, 22);

      const directReq = (g1.clearance <= 2 || g2.clearance <= 2) ? 2 : 3;
      if (c1 >= 1 && c2 >= 1 && this._hasSafeLineOfSight(rawG1.gx, rawG1.gy, rawG2.gx, rawG2.gy, directReq)) {
        return [{ x: x1, y: y1 }, { x: x2, y: y2 }];
      }

      let gridPath = this._astar(g1, g2, false);
      if (!gridPath) {
        gridPath = this._astar(g1, g2, true);
      }
      if (!gridPath) {
        return [{ x: x1, y: y1 }, { x: x2, y: y2 }];
      }

      const smoothedGrid = this._smoothGridPath(gridPath);
      const worldPts = smoothedGrid.map(cell => this.gridToWorld(cell.gx, cell.gy));

      // Preserve exact world endpoints cleanly
      const startDistToSnap = Math.hypot(x1 - worldPts[0].x, y1 - worldPts[0].y);
      if (c1 >= 1 || startDistToSnap <= 10) {
        worldPts[0] = { x: x1, y: y1 };
      } else {
        worldPts.unshift({ x: x1, y: y1 });
      }

      const lastIdx = worldPts.length - 1;
      const endDistToSnap = Math.hypot(x2 - worldPts[lastIdx].x, y2 - worldPts[lastIdx].y);
      if (c2 >= 1 || endDistToSnap <= 10) {
        worldPts[lastIdx] = { x: x2, y: y2 };
      } else {
        worldPts.push({ x: x2, y: y2 });
      }

      return this._roundCorners(worldPts);
    }

    findMultiPointPath(worldPoints) {
      const clean = (worldPoints || []).filter(pt => pt && typeof pt.x === 'number' && typeof pt.y === 'number');
      if (clean.length === 0) return RadarNavMesh.buildPolyline([]);
      if (clean.length === 1) return RadarNavMesh.buildPolyline(clean);

      const merged = [];
      for (let i = 0; i < clean.length - 1; i++) {
        const seg = this.findPath(clean[i].x, clean[i].y, clean[i + 1].x, clean[i + 1].y);
        for (let k = 0; k < seg.length; k++) {
          const pt = seg[k];
          if (merged.length === 0 || Math.hypot(pt.x - merged[merged.length - 1].x, pt.y - merged[merged.length - 1].y) > 0.75) {
            merged.push(pt);
          }
        }
      }
      return RadarNavMesh.buildPolyline(merged);
    }
  }

  window.RadarNavMesh = RadarNavMesh;
})();
