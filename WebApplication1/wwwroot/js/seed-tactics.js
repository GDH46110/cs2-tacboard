// Default Seed Tactics (mirrored from TacticStore.cs for static browser mode)
(() => {
  window.createSeedTactics = () => {
    const now = Date.now();
    const isoOffset = (hours, mins) => new Date(now + (hours * 60 + mins) * 60_000).toISOString();

    return [
      // 1. MIRAGE — aligned to official de_mirage_radar_psd.png
      {
        id: 'mir-a-exec',
        title: 'Mirage A點經典三煙爆彈',
        mapId: 'mirage',
        side: 'T',
        roundType: 'Full Buy',
        site: 'A',
        tags: ['A爆彈', '三煙', '標準體系'],
        notes: '【執行重點】\n1. 1:40 前先控下A1斜坡防CT前壓，5號在中路丟小黑屋干擾煙吸引回防。\n2. 0:55 準時投擲「售票亭/警家煙、跳台煙、VIP夾層煙」，落地前1秒由Support丟燈箱瞬爆閃。\n3. Entry 貼俄羅斯方塊(Tetris)直衝火箱清死點，A2隊友同步拉出補槍長箱。\n4. 下包選擇「火箱(Default/Triple)」，形成 A1 + A2 + 拱門三線交叉守包。',
        createdAt: isoOffset(-6, 0),
        updatedAt: isoOffset(0, -15),
        roster: [
          { slot: 1, color: '#facc15', name: 'P1 (黃)', role: 'Entry', weapon: 'AK-47', task: 'A1第一身位搶出俄羅斯方塊，清三明治與火箱死點' },
          { slot: 2, color: '#a855f7', name: 'P2 (紫)', role: 'Support', weapon: 'AK-47', task: '丟售票亭警家煙 + 燈箱瞬爆閃，隨即第二身位補槍' },
          { slot: 3, color: '#22c55e', name: 'P3 (綠)', role: 'IGL', weapon: 'AK-47', task: '丟跳台煙 + 三明治火，帶包進點下Triple包' },
          { slot: 4, color: '#38bdf8', name: 'P4 (藍)', role: 'AWPer', weapon: 'AWP', task: 'A2(Palace)同步拉槍線，架警家煙邊緣與CT回防' },
          { slot: 5, color: '#f97316', name: 'P5 (橘)', role: 'Lurker', weapon: 'Galil AR', task: '前期中路牽制，爆彈後從拱門(Connector)偷側身' }
        ],
        phases: [
          {
            id: 'm-p1',
            name: '1. 控A1與預設集結',
            clock: '1:40',
            description: '控制A1與A2二樓入口，5號中路給小黑屋壓力',
            players: [
              { id: 'mp1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 685, y: 645, angle: -175, showFov: true },
              { id: 'mp1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 770, y: 635, angle: -155, showFov: true },
              { id: 'mp1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 745, y: 650, angle: -160, showFov: true },
              { id: 'mp1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 740, y: 765, angle: 180, showFov: true },
              { id: 'mp1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 695, y: 455, angle: 175, showFov: true },
              { id: 'mp1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 495, y: 750, angle: -10, showFov: true },
              { id: 'mp1-c2', side: 'CT', slot: 2, color: '#38bdf8', label: 'CT', x: 530, y: 610, angle: 30, showFov: true }
            ],
            utilities: [
              { id: 'mu1-1', type: 'smoke', fromX: 825, fromY: 395, toX: 435, toY: 445, color: '#f97316', label: '小黑屋煙', hasTrajectory: true }
            ],
            drawings: [
              { id: 'md1-1', type: 'arrow', color: '#facc15', width: 3, points: [{ x: 685, y: 645 }, { x: 605, y: 645 }], text: '' },
              { id: 'md1-2', type: 'arrow', color: '#38bdf8', width: 3, points: [{ x: 740, y: 765 }, { x: 645, y: 755 }], text: '' }
            ]
          },
          {
            id: 'm-p2',
            name: '2. 三煙封鎖與清三明治',
            clock: '0:55',
            description: '同步投擲警家煙、跳台煙、VIP夾層煙，配合三明治火與燈箱閃',
            players: [
              { id: 'mp1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 620, y: 645, angle: 165, showFov: true },
              { id: 'mp1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 755, y: 625, angle: -145, showFov: true },
              { id: 'mp1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 740, y: 665, angle: -155, showFov: true },
              { id: 'mp1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 655, y: 760, angle: -170, showFov: true },
              { id: 'mp1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 545, y: 468, angle: 115, showFov: true },
              { id: 'mp1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 435, y: 780, angle: -15, showFov: true },
              { id: 'mp1-c2', side: 'CT', slot: 2, color: '#38bdf8', label: 'CT', x: 485, y: 605, angle: 45, showFov: true }
            ],
            utilities: [
              { id: 'mu2-1', type: 'smoke', fromX: 755, fromY: 625, toX: 395, toY: 775, color: '#a855f7', label: '警家煙 (CT)', hasTrajectory: true },
              { id: 'mu2-2', type: 'smoke', fromX: 740, fromY: 665, toX: 535, toY: 620, color: '#22c55e', label: '跳台煙 (Stairs)', hasTrajectory: true },
              { id: 'mu2-3', type: 'smoke', fromX: 765, fromY: 650, toX: 485, toY: 620, color: '#facc15', label: '夾層煙 (Jungle)', hasTrajectory: true },
              { id: 'mu2-4', type: 'molotov', fromX: 620, fromY: 645, toX: 562, toY: 662, color: '#f97316', label: '三明治火', hasTrajectory: true },
              { id: 'mu2-5', type: 'flash', fromX: 755, fromY: 625, toX: 615, toY: 685, color: '#a855f7', label: '燈箱瞬爆閃', hasTrajectory: true }
            ],
            drawings: [
              { id: 'md2-1', type: 'dashed', color: '#f59e0b', width: 2.5, points: [{ x: 655, y: 760 }, { x: 555, y: 760 }], text: '' }
            ]
          },
          {
            id: 'm-p3',
            name: '3. 雙線進點與下包交叉',
            clock: '0:35',
            description: '清完死點下Triple包，轉守A1、A2與拱門三線交叉火力',
            players: [
              { id: 'mp1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 515, y: 710, angle: -165, showFov: true },
              { id: 'mp1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 595, y: 680, angle: 155, showFov: true },
              { id: 'mp1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 540, y: 755, angle: 180, showFov: true },
              { id: 'mp1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 625, y: 755, angle: -165, showFov: true },
              { id: 'mp1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 495, y: 545, angle: 100, showFov: true },
              { id: 'mp1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 325, y: 735, angle: 15, showFov: true },
              { id: 'mp1-c2', side: 'CT', slot: 2, color: '#38bdf8', label: 'CT', x: 405, y: 595, angle: 40, showFov: true }
            ],
            utilities: [
              { id: 'mu3-1', type: 'c4', fromX: 540, fromY: 755, toX: 532, toY: 762, color: '#ef4444', label: 'Triple包', hasTrajectory: false },
              { id: 'mu3-2', type: 'smoke', fromX: 595, fromY: 680, toX: 395, toY: 775, color: '#a855f7', label: '續警家煙', hasTrajectory: false }
            ],
            drawings: [
              { id: 'md3-1', type: 'arrow', color: '#facc15', width: 3.5, points: [{ x: 620, y: 645 }, { x: 515, y: 710 }], text: '' },
              { id: 'md3-2', type: 'arrow', color: '#38bdf8', width: 3.5, points: [{ x: 670, y: 760 }, { x: 625, y: 755 }], text: '' },
              { id: 'md3-3', type: 'arrow', color: '#f97316', width: 3, points: [{ x: 495, y: 475 }, { x: 495, y: 545 }], text: '' }
            ]
          }
        ]
      },

      // 2. CACHE (2026 Premier Season 5 Active Duty!) — aligned to de_cache_radar_psd.png
      {
        id: 'cac-mid-a-split',
        title: 'Cache 中路控白箱夾擊A點',
        mapId: 'cache',
        side: 'T',
        roundType: 'Full Buy',
        site: 'Split',
        tags: ['Season 5', '中路夾A', '雙線進攻'],
        notes: '【2026 Season 5 Cache 核心戰術】\n1. 開局車庫(Garage)直接丟 Z 字連接煙霧，阻斷中路大狙，並用燃燒彈清白箱(Whitebox)與通風管(Vent)。\n2. 中路 2 人拿下白箱後直轉公路(Highway)，同步給叉車(Forklift)壓迫。\n3. A大與鐵門(Squeaky)3人配合紅箱閃＋NBK燃燒彈同步爆出，四面夾死A包點CT。',
        createdAt: isoOffset(-5, 0),
        updatedAt: isoOffset(0, -8),
        roster: [
          { slot: 1, color: '#facc15', name: 'P1 (黃)', role: 'Entry', weapon: 'AK-47', task: '中路主攻手，打通風管並搶下白箱轉公路' },
          { slot: 2, color: '#a855f7', name: 'P2 (紫)', role: 'Support', weapon: 'AK-47', task: '車庫丟Z字煙 + 公路補槍與拉閃' },
          { slot: 3, color: '#22c55e', name: 'P3 (綠)', role: 'IGL', weapon: 'AK-47', task: 'A大主攻，丟叉車煙並帶包進A點' },
          { slot: 4, color: '#38bdf8', name: 'P4 (藍)', role: 'AWPer', weapon: 'AWP', task: 'A大架公路與紅箱反清，進點後架警家回防' },
          { slot: 5, color: '#f97316', name: 'P5 (橘)', role: 'Lurker', weapon: 'AK-47', task: '開鐵門(Squeaky)清死點與NBK，斷後防B回防' }
        ],
        phases: [
          {
            id: 'c-p1',
            name: '1. 車庫封Z煙搶中路',
            clock: '1:42',
            description: '封鎖Z字狙擊位，火清白箱拿下中路控制權',
            players: [
              { id: 'cp1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 540, y: 540, angle: 175, showFov: true },
              { id: 'cp1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 605, y: 545, angle: 180, showFov: true },
              { id: 'cp1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 485, y: 365, angle: -105, showFov: true },
              { id: 'cp1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 475, y: 400, angle: -95, showFov: true },
              { id: 'cp1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 560, y: 295, angle: -135, showFov: true },
              { id: 'cp1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 300, y: 520, angle: 0, showFov: true },
              { id: 'cp1-c2', side: 'CT', slot: 2, color: '#38bdf8', label: 'CT', x: 415, y: 235, angle: 75, showFov: true }
            ],
            utilities: [
              { id: 'cu1-1', type: 'smoke', fromX: 605, fromY: 545, toX: 295, toY: 520, color: '#a855f7', label: 'Z字連接煙', hasTrajectory: true },
              { id: 'cu1-2', type: 'molotov', fromX: 540, fromY: 540, toX: 410, toY: 580, color: '#facc15', label: '白箱/通風口火', hasTrajectory: true },
              { id: 'cu1-3', type: 'flash', fromX: 605, fromY: 545, toX: 460, toY: 515, color: '#a855f7', label: '中路過牆閃', hasTrajectory: true }
            ],
            drawings: [
              { id: 'cd1-1', type: 'arrow', color: '#facc15', width: 3.5, points: [{ x: 540, y: 540 }, { x: 435, y: 515 }], text: '' }
            ]
          },
          {
            id: 'c-p2',
            name: '2. 公路＋A大＋鐵門三線夾A',
            clock: '0:48',
            description: '公路推進配合A大與鐵門同步爆閃，包夾叉車與紅箱',
            players: [
              { id: 'cp1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 328, y: 360, angle: -115, showFov: true },
              { id: 'cp1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 328, y: 455, angle: -105, showFov: true },
              { id: 'cp1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 455, y: 275, angle: -170, showFov: true },
              { id: 'cp1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 475, y: 325, angle: -160, showFov: true },
              { id: 'cp1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 495, y: 200, angle: 180, showFov: true },
              { id: 'cp1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 192, y: 395, angle: -45, showFov: true },
              { id: 'cp1-c2', side: 'CT', slot: 2, color: '#38bdf8', label: 'CT', x: 310, y: 210, angle: 45, showFov: true }
            ],
            utilities: [
              { id: 'cu2-1', type: 'smoke', fromX: 475, fromY: 325, toX: 245, toY: 335, color: '#22c55e', label: '卡車/警家煙', hasTrajectory: true },
              { id: 'cu2-2', type: 'molotov', fromX: 495, fromY: 200, toX: 310, toY: 195, color: '#f97316', label: 'Quad死點火', hasTrajectory: true },
              { id: 'cu2-3', type: 'flash', fromX: 455, fromY: 275, toX: 375, toY: 255, color: '#22c55e', label: 'A點高閃', hasTrajectory: true },
              { id: 'cu2-4', type: 'c4', fromX: 315, fromY: 275, toX: 315, toY: 275, color: '#ef4444', label: 'A包點(預設)', hasTrajectory: false }
            ],
            drawings: [
              { id: 'cd2-1', type: 'arrow', color: '#facc15', width: 3.5, points: [{ x: 328, y: 360 }, { x: 355, y: 290 }], text: '' },
              { id: 'cd2-2', type: 'arrow', color: '#22c55e', width: 3.5, points: [{ x: 455, y: 275 }, { x: 345, y: 275 }], text: '' },
              { id: 'cd2-3', type: 'arrow', color: '#f97316', width: 3, points: [{ x: 495, y: 200 }, { x: 365, y: 210 }], text: '' }
            ]
          }
        ]
      },

      // 3. INFERNO — aligned to official de_inferno_radar_psd.png
      {
        id: 'inf-b-exec',
        title: 'Inferno 香蕉道搶控轉B爆彈',
        mapId: 'inferno',
        side: 'T',
        roundType: 'Full Buy',
        site: 'B',
        tags: ['香蕉道', 'B爆彈', '道具清點'],
        notes: '【執行重點】\n1. 開局雙人手雷＋燃燒彈逼退車位(Car)CT，確保1:25前拿下香蕉道石板控制權。\n2. 留下1人中路佯攻牽制A點，待0:48集結進攻B點。\n3. 警家煙與棺材煙同時落地，燃燒彈燒死點與一箱，過牆瞬爆閃後全速進點下包。',
        createdAt: isoOffset(-4, 0),
        updatedAt: isoOffset(0, -45),
        roster: [
          { slot: 1, color: '#facc15', name: 'P1 (黃)', role: 'Entry', weapon: 'AK-47', task: '搶車位第一槍位，進點先清沙袋與死點' },
          { slot: 2, color: '#a855f7', name: 'P2 (紫)', role: 'Support', weapon: 'AK-47', task: '負責棺材煙(Coffins)與過牆瞬爆閃' },
          { slot: 3, color: '#22c55e', name: 'P3 (綠)', role: 'IGL', weapon: 'AK-47', task: '負責警家煙(CT)與一箱燃燒彈，帶包進點' },
          { slot: 4, color: '#38bdf8', name: 'P4 (藍)', role: 'AWPer', weapon: 'AWP', task: '開局架香蕉道防前壓，爆彈後架警家煙' },
          { slot: 5, color: '#f97316', name: 'P5 (橘)', role: 'Lurker', weapon: 'AK-47', task: '中路/二樓佯攻牽制，斷A轉B回防' }
        ],
        phases: [
          {
            id: 'i-p1',
            name: '1. 香蕉道奪取控制權',
            clock: '1:45',
            description: '手雷+燃燒彈清車位與沙袋，拿下石板前線',
            players: [
              { id: 'ip1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 440, y: 515, angle: -75, showFov: true },
              { id: 'ip1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 438, y: 575, angle: -80, showFov: true },
              { id: 'ip1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 442, y: 625, angle: -85, showFov: true },
              { id: 'ip1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 390, y: 610, angle: -65, showFov: true },
              { id: 'ip1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 545, y: 660, angle: -5, showFov: true },
              { id: 'ip1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 565, y: 335, angle: 120, showFov: true }
            ],
            utilities: [
              { id: 'iu1-1', type: 'he', fromX: 438, fromY: 575, toX: 472, toY: 410, color: '#a855f7', label: '車位雷', hasTrajectory: true },
              { id: 'iu1-2', type: 'molotov', fromX: 440, fromY: 515, toX: 498, toY: 365, color: '#22c55e', label: '石板/沙袋火', hasTrajectory: true }
            ],
            drawings: [
              { id: 'id1-1', type: 'arrow', color: '#facc15', width: 3.5, points: [{ x: 440, y: 515 }, { x: 480, y: 395 }], text: '' }
            ]
          },
          {
            id: 'i-p2',
            name: '2. B點雙煙+清點燃燒彈',
            clock: '0:48',
            description: '警家煙、棺材煙同步落地，一箱火＋過牆閃進點下包',
            players: [
              { id: 'ip1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 562, y: 352, angle: -105, showFov: true },
              { id: 'ip1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 485, y: 385, angle: -80, showFov: true },
              { id: 'ip1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 520, y: 380, angle: -95, showFov: true },
              { id: 'ip1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 468, y: 430, angle: -75, showFov: true },
              { id: 'ip1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 635, y: 665, angle: -15, showFov: true },
              { id: 'ip1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 572, y: 138, angle: 115, showFov: true }
            ],
            utilities: [
              { id: 'iu2-1', type: 'smoke', fromX: 520, fromY: 380, toX: 615, toY: 220, color: '#22c55e', label: '警家煙 (CT)', hasTrajectory: true },
              { id: 'iu2-2', type: 'smoke', fromX: 485, fromY: 385, toX: 565, toY: 140, color: '#a855f7', label: '棺材煙 (Coffins)', hasTrajectory: true },
              { id: 'iu2-3', type: 'molotov', fromX: 562, fromY: 352, toX: 445, toY: 185, color: '#facc15', label: '一箱/死點火', hasTrajectory: true },
              { id: 'iu2-4', type: 'flash', fromX: 485, fromY: 385, toX: 540, toY: 265, color: '#a855f7', label: '過牆瞬爆閃', hasTrajectory: true },
              { id: 'iu2-5', type: 'c4', fromX: 485, fromY: 225, toX: 485, toY: 225, color: '#ef4444', label: 'B包點', hasTrajectory: false }
            ],
            drawings: [
              { id: 'id2-1', type: 'arrow', color: '#facc15', width: 3.5, points: [{ x: 562, y: 352 }, { x: 510, y: 245 }], text: '' }
            ]
          }
        ]
      },

      // 4. ANUBIS (2026 Reworked Layout!) — aligned to official de_anubis_radar_psd.png
      {
        id: 'anu-ct-def',
        title: 'Anubis (2026新版) CT 2-1-2 反清防守',
        mapId: 'anubis',
        side: 'CT',
        roundType: 'Full Buy',
        site: 'Default',
        tags: ['2026新版', 'CT防守', '中門反清'],
        notes: '【2026 Anubis 改版對應防守】\n1. 新版中門方向反轉且橋洞位移至中門前：AWPer 在中路雙門架第一時間資訊，配合B區小黑屋(E-Box)隊友利用水下手雷反清。\n2. B點善用 2026 新增的小黑屋頂洞投擲防爆彈閃光與滅火煙。\n3. A點利用台階上方新版掩體箱位建立一近一遠交叉火力。',
        createdAt: isoOffset(-2, 0),
        updatedAt: isoOffset(0, -25),
        roster: [
          { slot: 1, color: '#38bdf8', name: 'P1 (藍)', role: 'AWPer', weapon: 'AWP', task: '中路新版雙門架點抽人，被封煙後退守連接' },
          { slot: 2, color: '#facc15', name: 'P2 (黃)', role: 'Entry', weapon: 'M4A1-S', task: 'A點利用台階上方新版箱位架A大近點' },
          { slot: 3, color: '#22c55e', name: 'P3 (綠)', role: 'IGL', weapon: 'M4A4', task: 'A高台/天堂補防位，隨時支援中路' },
          { slot: 4, color: '#a855f7', name: 'P4 (紫)', role: 'Support', weapon: 'M4A1-S', task: '小黑屋連接位，水下反清雷＋頂洞支援閃' },
          { slot: 5, color: '#f97316', name: 'P5 (橘)', role: 'Lurker', weapon: 'MP9', task: 'B包點主守，單向煙拖延B外進攻' }
        ],
        phases: [
          {
            id: 'a-p1',
            name: '1. 預設防守與水下反清',
            clock: '1:50',
            description: '2A - 1Mid - 2B 針對 2026 新版中門與水下投擲前期反制道具',
            players: [
              { id: 'ap1-1', side: 'CT', slot: 1, color: '#38bdf8', label: '1', x: 562, y: 410, angle: 90, showFov: true },
              { id: 'ap1-2', side: 'CT', slot: 2, color: '#facc15', label: '2', x: 755, y: 290, angle: 95, showFov: true },
              { id: 'ap1-3', side: 'CT', slot: 3, color: '#22c55e', label: '3', x: 648, y: 365, angle: 75, showFov: true },
              { id: 'ap1-4', side: 'CT', slot: 4, color: '#a855f7', label: '4', x: 395, y: 580, angle: 5, showFov: true },
              { id: 'ap1-5', side: 'CT', slot: 5, color: '#f97316', label: '5', x: 355, y: 485, angle: 115, showFov: true }
            ],
            utilities: [
              { id: 'au1-1', type: 'he', fromX: 395, fromY: 580, toX: 560, toY: 580, color: '#a855f7', label: '水下反清雷', hasTrajectory: true },
              { id: 'au1-2', type: 'molotov', fromX: 755, fromY: 290, toX: 815, toY: 440, color: '#facc15', label: 'A大拖延火', hasTrajectory: true },
              { id: 'au1-3', type: 'smoke', fromX: 355, fromY: 485, toX: 240, toY: 595, color: '#f97316', label: 'B外單向煙', hasTrajectory: true }
            ],
            drawings: [
              { id: 'ad1-1', type: 'dashed', color: '#38bdf8', width: 2.5, points: [{ x: 562, y: 410 }, { x: 562, y: 555 }], text: '' },
              { id: 'ad1-2', type: 'dashed', color: '#facc15', width: 2.5, points: [{ x: 648, y: 365 }, { x: 760, y: 445 }], text: '' }
            ]
          },
          {
            id: 'a-p2',
            name: '2. B區遇襲與A區回防',
            clock: '1:05',
            description: 'B點遭遇進攻，中路與A區高台經警家快速轉點包夾回防',
            players: [
              { id: 'ap1-1', side: 'CT', slot: 1, color: '#38bdf8', label: '1', x: 355, y: 315, angle: 120, showFov: true },
              { id: 'ap1-2', side: 'CT', slot: 2, color: '#facc15', label: '2', x: 740, y: 260, angle: 110, showFov: true },
              { id: 'ap1-3', side: 'CT', slot: 3, color: '#22c55e', label: '3', x: 465, y: 275, angle: 155, showFov: true },
              { id: 'ap1-4', side: 'CT', slot: 4, color: '#a855f7', label: '4', x: 395, y: 540, angle: -120, showFov: true },
              { id: 'ap1-5', side: 'CT', slot: 5, color: '#f97316', label: '5', x: 305, y: 435, angle: 85, showFov: true }
            ],
            utilities: [
              { id: 'au2-1', type: 'flash', fromX: 395, fromY: 540, toX: 335, toY: 520, color: '#a855f7', label: '小黑屋反清閃', hasTrajectory: true },
              { id: 'au2-2', type: 'smoke', fromX: 305, fromY: 435, toX: 255, toY: 575, color: '#f97316', label: 'B外續煙', hasTrajectory: true }
            ],
            drawings: [
              { id: 'ad2-1', type: 'dashed', color: '#38bdf8', width: 2.5, points: [{ x: 355, y: 315 }, { x: 335, y: 455 }], text: '' }
            ]
          }
        ]
      },

      // 5. DUST II — aligned to official de_dust2_radar_psd.png
      {
        id: 'd2-a-split',
        title: 'Dust II XBOX煙中門夾A小快攻',
        mapId: 'dust2',
        side: 'T',
        roundType: 'Force Buy',
        site: 'Split',
        tags: ['A小', '強起局', '夾擊'],
        notes: '【執行重點】\n1. 開局立刻丟出 XBOX 煙霧，屏蔽中門大狙視線。\n2. 3人走A小樓梯集結，1人A大清藍箱並製造壓力，1人中門架防B1前壓。\n3. 雙閃上A小清斜坡與警家，同步進A點下包控A小高點。',
        createdAt: isoOffset(-1, 0),
        updatedAt: isoOffset(0, -30),
        roster: [
          { slot: 1, color: '#facc15', name: 'P1 (黃)', role: 'Entry', weapon: 'Galil AR', task: '搶A小樓梯第一身位，清A小近點' },
          { slot: 2, color: '#a855f7', name: 'P2 (紫)', role: 'Support', weapon: 'MAC-10', task: '丟XBOX煙 + 雙A小瞬爆閃' },
          { slot: 3, color: '#22c55e', name: 'P3 (綠)', role: 'IGL', weapon: 'AK-47', task: 'A小第三身位補槍並帶包進A點' },
          { slot: 4, color: '#38bdf8', name: 'P4 (藍)', role: 'AWPer', weapon: 'SSG 08', task: '中門架防CT前壓，後期穿中門夾擊警家' },
          { slot: 5, color: '#f97316', name: 'P5 (橘)', role: 'Lurker', weapon: 'Desert Eagle', task: 'A大清藍箱，進點時從斜坡同步拉出' }
        ],
        phases: [
          {
            id: 'd-p1',
            name: '1. XBOX煙與搶A小',
            clock: '1:45',
            description: '封鎖中門狙擊，快速搶佔A小樓梯並雙閃進A',
            players: [
              { id: 'dp1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 560, y: 400, angle: -25, showFov: true },
              { id: 'dp1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 472, y: 455, angle: -55, showFov: true },
              { id: 'dp1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 468, y: 515, angle: -75, showFov: true },
              { id: 'dp1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 455, y: 530, angle: -90, showFov: true },
              { id: 'dp1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 770, y: 565, angle: -65, showFov: true },
              { id: 'dp1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 795, y: 165, angle: 145, showFov: true }
            ],
            utilities: [
              { id: 'du1-1', type: 'smoke', fromX: 468, fromY: 515, toX: 478, toY: 400, color: '#a855f7', label: 'XBOX煙', hasTrajectory: true },
              { id: 'du1-2', type: 'flash', fromX: 560, fromY: 400, toX: 635, toY: 300, color: '#facc15', label: 'A小瞬爆閃', hasTrajectory: true },
              { id: 'du1-3', type: 'smoke', fromX: 630, fromY: 355, toX: 610, toY: 230, color: '#22c55e', label: '警家過點煙', hasTrajectory: true }
            ],
            drawings: [
              { id: 'dd1-1', type: 'arrow', color: '#facc15', width: 3.5, points: [{ x: 560, y: 400 }, { x: 635, y: 335 }, { x: 755, y: 195 }], text: '' },
              { id: 'dd1-2', type: 'arrow', color: '#f97316', width: 3, points: [{ x: 770, y: 565 }, { x: 860, y: 355 }], text: '' }
            ]
          },
          {
            id: 'd-p2',
            name: '2. 雙閃上A小同步A大夾擊',
            clock: '0:52',
            description: 'A小三人配合瞬爆閃清斜坡下包，A大與中門同步包夾警家',
            players: [
              { id: 'dp1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 745, y: 215, angle: -25, showFov: true },
              { id: 'dp1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 635, y: 305, angle: -65, showFov: true },
              { id: 'dp1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 635, y: 365, angle: -85, showFov: true },
              { id: 'dp1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 460, y: 355, angle: -85, showFov: true },
              { id: 'dp1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 860, y: 340, angle: -95, showFov: true },
              { id: 'dp1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 790, y: 125, angle: 135, showFov: true }
            ],
            utilities: [
              { id: 'du2-1', type: 'flash', fromX: 635, fromY: 305, toX: 740, toY: 225, color: '#a855f7', label: 'A點進攻閃', hasTrajectory: true },
              { id: 'du2-2', type: 'smoke', fromX: 635, fromY: 365, toX: 610, toY: 225, color: '#22c55e', label: '警家封煙', hasTrajectory: true },
              { id: 'du2-3', type: 'c4', fromX: 785, fromY: 175, toX: 785, toY: 175, color: '#ef4444', label: 'A包點', hasTrajectory: false }
            ],
            drawings: [
              { id: 'dd2-1', type: 'arrow', color: '#facc15', width: 3.5, points: [{ x: 745, y: 215 }, { x: 785, y: 175 }], text: '' }
            ]
          }
        ]
      }
    ];
  };
})();

