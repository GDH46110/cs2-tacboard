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
            name: '1. 匪家VIP煙控中路與A1集結',
            clock: '1:48',
            description: '5號匪家垃圾桶丟VIP煙搶中路，其餘控制A1斜坡與A2二樓入口',
            players: [
              { id: 'mp1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 685, y: 645, angle: -175, showFov: true },
              { id: 'mp1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 775, y: 625, angle: -155, showFov: true },
              { id: 'mp1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 748, y: 642, angle: -160, showFov: true },
              { id: 'mp1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 745, y: 765, angle: 180, showFov: true },
              { id: 'mp1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 830, y: 425, angle: 175, showFov: true },
              { id: 'mp1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 495, y: 750, angle: -10, showFov: true },
              { id: 'mp1-c2', side: 'CT', slot: 2, color: '#38bdf8', label: 'CT', x: 530, y: 610, angle: 30, showFov: true }
            ],
            utilities: [
              { id: 'mu1-1', type: 'smoke', fromX: 830, fromY: 425, toX: 435, toY: 445, color: '#f97316', label: '匪家垃圾桶VIP煙', hasTrajectory: true }
            ],
            drawings: [
              { id: 'md1-1', type: 'arrow', color: '#facc15', width: 3, points: [{ x: 685, y: 645 }, { x: 625, y: 645 }], text: '' },
              { id: 'md1-2', type: 'arrow', color: '#38bdf8', width: 3, points: [{ x: 745, y: 765 }, { x: 655, y: 760 }], text: '' }
            ]
          },
          {
            id: 'm-p2',
            name: '2. T-Roof三煙齊發＋三明治火與燈箱閃',
            clock: '0:55',
            description: 'T-Roof外牆同步投擲警家煙、跳台煙與夾層煙，配合三明治火與燈箱閃',
            players: [
              { id: 'mp1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 632, y: 645, angle: 165, showFov: true },
              { id: 'mp1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 775, y: 625, angle: -145, showFov: true },
              { id: 'mp1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 748, y: 642, angle: -155, showFov: true },
              { id: 'mp1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 655, y: 760, angle: -170, showFov: true },
              { id: 'mp1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 545, y: 468, angle: 115, showFov: true },
              { id: 'mp1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 435, y: 780, angle: -15, showFov: true },
              { id: 'mp1-c2', side: 'CT', slot: 2, color: '#38bdf8', label: 'CT', x: 485, y: 605, angle: 45, showFov: true }
            ],
            utilities: [
              { id: 'mu2-1', type: 'smoke', fromX: 775, fromY: 625, toX: 392, toY: 772, color: '#a855f7', label: '警家煙 (CT)', hasTrajectory: true },
              { id: 'mu2-2', type: 'smoke', fromX: 748, fromY: 642, toX: 535, toY: 618, color: '#22c55e', label: '跳台煙 (Stairs)', hasTrajectory: true },
              { id: 'mu2-3', type: 'smoke', fromX: 748, fromY: 642, toX: 472, toY: 615, color: '#22c55e', label: '夾層煙 (Jungle)', hasTrajectory: true },
              { id: 'mu2-4', type: 'molotov', fromX: 632, fromY: 645, toX: 565, toY: 660, color: '#facc15', label: '三明治火', hasTrajectory: true },
              { id: 'mu2-5', type: 'flash', fromX: 775, fromY: 625, toX: 615, toY: 675, color: '#a855f7', label: '燈箱瞬爆閃', hasTrajectory: true }
            ],
            drawings: [
              { id: 'md2-1', type: 'dashed', color: '#f59e0b', width: 2.5, points: [{ x: 655, y: 760 }, { x: 555, y: 760 }], text: '' }
            ]
          },
          {
            id: 'm-p3',
            name: '3. 雙線進點與Triple下包交叉',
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
              { id: 'mu3-2', type: 'smoke', fromX: 775, fromY: 625, toX: 392, toY: 772, color: '#a855f7', label: '警家煙(持續)', hasTrajectory: false }
            ],
            drawings: [
              { id: 'md3-1', type: 'arrow', color: '#facc15', width: 3.5, points: [{ x: 632, y: 645 }, { x: 515, y: 710 }], text: '' },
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
            name: '1. 車庫封Z煙火清白箱搶中路',
            clock: '1:45',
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
              { id: 'cu1-2', type: 'molotov', fromX: 540, fromY: 540, toX: 410, toY: 578, color: '#facc15', label: '白箱/通風口火', hasTrajectory: true },
              { id: 'cu1-3', type: 'flash', fromX: 605, fromY: 545, toX: 460, toY: 515, color: '#a855f7', label: '中路過牆閃', hasTrajectory: true }
            ],
            drawings: [
              { id: 'cd1-1', type: 'arrow', color: '#facc15', width: 3.5, points: [{ x: 540, y: 540 }, { x: 435, y: 515 }], text: '' }
            ]
          },
          {
            id: 'c-p2',
            name: '2. 公路＋A大＋鐵門三線爆彈夾A',
            clock: '0:55',
            description: '公路投擲警家卡車煙，配合A大叉車火、過頂閃與鐵門Quad火同步夾A',
            players: [
              { id: 'cp1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 328, y: 360, angle: -105, showFov: true },
              { id: 'cp1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 328, y: 455, angle: -115, showFov: true },
              { id: 'cp1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 465, y: 280, angle: -165, showFov: true },
              { id: 'cp1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 475, y: 330, angle: -160, showFov: true },
              { id: 'cp1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 495, y: 200, angle: 180, showFov: true },
              { id: 'cp1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 192, y: 395, angle: -45, showFov: true },
              { id: 'cp1-c2', side: 'CT', slot: 2, color: '#38bdf8', label: 'CT', x: 310, y: 215, angle: 45, showFov: true }
            ],
            utilities: [
              { id: 'cu2-1', type: 'smoke', fromX: 328, fromY: 455, toX: 245, toY: 335, color: '#a855f7', label: '警家/卡車煙', hasTrajectory: true },
              { id: 'cu2-2', type: 'molotov', fromX: 465, fromY: 280, toX: 415, toY: 235, color: '#22c55e', label: '叉車清點火', hasTrajectory: true },
              { id: 'cu2-3', type: 'flash', fromX: 475, fromY: 330, toX: 375, toY: 255, color: '#38bdf8', label: 'A點過頂瞬爆閃', hasTrajectory: true },
              { id: 'cu2-4', type: 'molotov', fromX: 495, fromY: 200, toX: 310, toY: 195, color: '#f97316', label: 'Quad死點火', hasTrajectory: true }
            ],
            drawings: [
              { id: 'cd2-1', type: 'arrow', color: '#facc15', width: 3.5, points: [{ x: 328, y: 360 }, { x: 365, y: 285 }], text: '' },
              { id: 'cd2-2', type: 'arrow', color: '#22c55e', width: 3.5, points: [{ x: 465, y: 280 }, { x: 345, y: 272 }], text: '' },
              { id: 'cd2-3', type: 'arrow', color: '#f97316', width: 3, points: [{ x: 495, y: 200 }, { x: 385, y: 205 }], text: '' }
            ]
          },
          {
            id: 'c-p3',
            name: '3. 進點下紅箱預設包與三線防守',
            clock: '0:35',
            description: '公路與A大同步進點下紅箱預設包，架死警家與通風管回防',
            players: [
              { id: 'cp1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 365, y: 285, angle: -155, showFov: true },
              { id: 'cp1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 328, y: 355, angle: -120, showFov: true },
              { id: 'cp1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 325, y: 265, angle: 170, showFov: true },
              { id: 'cp1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 440, y: 275, angle: 175, showFov: true },
              { id: 'cp1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 385, y: 205, angle: 165, showFov: true },
              { id: 'cp1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 165, y: 450, angle: -45, showFov: true },
              { id: 'cp1-c2', side: 'CT', slot: 2, color: '#38bdf8', label: 'CT', x: 215, y: 315, angle: 25, showFov: true }
            ],
            utilities: [
              { id: 'cu3-1', type: 'c4', fromX: 325, fromY: 265, toX: 318, toY: 272, color: '#ef4444', label: 'A包點(紅箱預設)', hasTrajectory: false },
              { id: 'cu3-2', type: 'smoke', fromX: 328, fromY: 455, toX: 245, toY: 335, color: '#a855f7', label: '警家卡車煙(持續)', hasTrajectory: false }
            ],
            drawings: [
              { id: 'cd3-1', type: 'dashed', color: '#38bdf8', width: 2.5, points: [{ x: 440, y: 275 }, { x: 260, y: 325 }], text: '' }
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
            clock: '1:48',
            description: '手雷+燃燒彈清車位與沙袋，逼退前壓CT拿下石板前線',
            players: [
              { id: 'ip1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 442, y: 515, angle: -75, showFov: true },
              { id: 'ip1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 438, y: 570, angle: -80, showFov: true },
              { id: 'ip1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 442, y: 622, angle: -85, showFov: true },
              { id: 'ip1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 395, y: 610, angle: -65, showFov: true },
              { id: 'ip1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 545, y: 660, angle: -5, showFov: true },
              { id: 'ip1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 515, y: 368, angle: 135, showFov: true }
            ],
            utilities: [
              { id: 'iu1-1', type: 'he', fromX: 438, fromY: 570, toX: 472, toY: 412, color: '#a855f7', label: '車位反清雷', hasTrajectory: true },
              { id: 'iu1-2', type: 'molotov', fromX: 442, fromY: 515, toX: 495, toY: 375, color: '#facc15', label: '車位/石板火', hasTrajectory: true }
            ],
            drawings: [
              { id: 'id1-1', type: 'arrow', color: '#facc15', width: 3.5, points: [{ x: 442, y: 515 }, { x: 480, y: 400 }], text: '' }
            ]
          },
          {
            id: 'i-p2',
            name: '2. 石板後安全位同步B區爆彈',
            clock: '0:52',
            description: '香蕉道石板與木板後同步投擲警家煙、棺材煙、死點火與過牆瞬爆閃',
            players: [
              { id: 'ip1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 512, y: 372, angle: -105, showFov: true },
              { id: 'ip1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 468, y: 422, angle: -75, showFov: true },
              { id: 'ip1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 490, y: 388, angle: -85, showFov: true },
              { id: 'ip1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 455, y: 455, angle: -75, showFov: true },
              { id: 'ip1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 615, y: 662, angle: -15, showFov: true },
              { id: 'ip1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 572, y: 138, angle: 120, showFov: true }
            ],
            utilities: [
              { id: 'iu2-1', type: 'smoke', fromX: 490, fromY: 388, toX: 615, toY: 220, color: '#22c55e', label: '警家煙 (CT)', hasTrajectory: true },
              { id: 'iu2-2', type: 'smoke', fromX: 468, fromY: 422, toX: 565, toY: 140, color: '#a855f7', label: '棺材煙 (Coffins)', hasTrajectory: true },
              { id: 'iu2-3', type: 'molotov', fromX: 512, fromY: 372, toX: 442, toY: 185, color: '#facc15', label: '一箱/死點火', hasTrajectory: true },
              { id: 'iu2-4', type: 'flash', fromX: 468, fromY: 422, toX: 530, toY: 275, color: '#a855f7', label: '過牆瞬爆閃', hasTrajectory: true }
            ],
            drawings: [
              { id: 'id2-1', type: 'arrow', color: '#facc15', width: 3.5, points: [{ x: 512, y: 372 }, { x: 510, y: 245 }], text: '' }
            ]
          },
          {
            id: 'i-p3',
            name: '3. 進點清死點與一箱安全包',
            clock: '0:34',
            description: '雙人衝點清光一箱死點後下安全包，AWP架警家煙邊緣',
            players: [
              { id: 'ip1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 452, y: 240, angle: -45, showFov: true },
              { id: 'ip1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 515, y: 245, angle: 5, showFov: true },
              { id: 'ip1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 485, y: 215, angle: 25, showFov: true },
              { id: 'ip1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 535, y: 338, angle: -65, showFov: true },
              { id: 'ip1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 655, y: 650, angle: -30, showFov: true },
              { id: 'ip1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 655, y: 225, angle: 175, showFov: true }
            ],
            utilities: [
              { id: 'iu3-1', type: 'c4', fromX: 485, fromY: 215, toX: 482, toY: 222, color: '#ef4444', label: 'B包點(一箱安全包)', hasTrajectory: false },
              { id: 'iu3-2', type: 'smoke', fromX: 490, fromY: 388, toX: 615, toY: 220, color: '#22c55e', label: '警家煙(持續)', hasTrajectory: false },
              { id: 'iu3-3', type: 'smoke', fromX: 468, fromY: 422, toX: 565, toY: 140, color: '#a855f7', label: '棺材煙(持續)', hasTrajectory: false }
            ],
            drawings: [
              { id: 'id3-1', type: 'dashed', color: '#38bdf8', width: 2.5, points: [{ x: 535, y: 338 }, { x: 610, y: 225 }], text: '' }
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
        notes: '【執行重點】\n1. 開局 2 號從匪家高台丟標準 XBOX 煙封中門大狙；3 號在 A 門外丟藍車轉角煙＋出門閃掩護 5 號搶 A 大與大坑。\n2. 中段 1–3 號控下 A 小樓梯並由 2 號丟過牆閃清近點；5 號清光 A 大後在藍箱／牆線丟 A 大過點警家煙（CT Cross）。\n3. 2 號於 A 小接瞬爆閃＋鵝頸火，與 A 大 5 號、中門 4 號同步進 A 點下包交叉。',
        createdAt: isoOffset(-1, 0),
        updatedAt: isoOffset(0, -30),
        roster: [
          { slot: 1, color: '#facc15', name: 'P1 (黃)', role: 'Entry', weapon: 'Galil AR', task: '搶A小樓梯第一身位，清A小近點後進點破點' },
          { slot: 2, color: '#a855f7', name: 'P2 (紫)', role: 'Support', weapon: 'MAC-10', task: '匪家丟標準 XBOX 煙，上 A 小丟瞬爆閃＋鵝頸火' },
          { slot: 3, color: '#22c55e', name: 'P3 (綠)', role: 'IGL', weapon: 'AK-47', task: 'A門外丟藍車煙＋出門閃輔助搶A大，再轉A小帶包進點' },
          { slot: 4, color: '#38bdf8', name: 'P4 (藍)', role: 'AWPer', weapon: 'SSG 08', task: '中門架防CT前壓與B1繞後，後期穿中門夾擊警家' },
          { slot: 5, color: '#f97316', name: 'P5 (橘)', role: 'Lurker', weapon: 'Desert Eagle', task: '搶下A大後於牆線丟過點警家煙，從斜坡同步拉出夾擊' }
        ],
        phases: [
          {
            id: 'd-p1',
            name: '1. 匪家XBOX煙與雙道具搶A大門',
            clock: '1:50',
            description: '2號匪家丟標準XBOX煙封中門；3號A門外丟藍車煙與出門閃助5號搶A大',
            players: [
              { id: 'dp1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 475, y: 595, angle: -90, showFov: true },
              { id: 'dp1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 430, y: 875, angle: -85, showFov: true },
              { id: 'dp1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 668, y: 628, angle: -40, showFov: true },
              { id: 'dp1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 452, y: 680, angle: -90, showFov: true },
              { id: 'dp1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 695, y: 595, angle: -35, showFov: true },
              { id: 'dp1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 848, y: 455, angle: 135, showFov: true },
              { id: 'dp1-c2', side: 'CT', slot: 2, color: '#38bdf8', label: 'CT', x: 795, y: 165, angle: 145, showFov: true }
            ],
            utilities: [
              { id: 'du1-1', type: 'smoke', fromX: 430, fromY: 875, toX: 478, toY: 402, color: '#a855f7', label: '匪家 XBOX 煙', hasTrajectory: true },
              { id: 'du1-2', type: 'smoke', fromX: 668, fromY: 628, toX: 855, toY: 460, color: '#22c55e', label: 'A大藍車轉角煙', hasTrajectory: true },
              { id: 'du1-3', type: 'flash', fromX: 668, fromY: 628, toX: 785, toY: 540, color: '#22c55e', label: 'A門出點瞬爆閃', hasTrajectory: true }
            ],
            drawings: [
              { id: 'dd1-1', type: 'arrow', color: '#facc15', width: 3.5, points: [{ x: 475, y: 595 }, { x: 478, y: 425 }], text: '' },
              { id: 'dd1-2', type: 'arrow', color: '#f97316', width: 3, points: [{ x: 695, y: 595 }, { x: 845, y: 480 }], text: '' }
            ]
          },
          {
            id: 'd-p2',
            name: '2. 搶控A小樓梯＋A大壓進丟過點煙',
            clock: '1:10',
            description: '2號A小樓梯丟過牆閃清A小，5號佔領A大牆線丟標準警家過點煙',
            players: [
              { id: 'dp1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 628, y: 365, angle: -85, showFov: true },
              { id: 'dp1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 565, y: 400, angle: -25, showFov: true },
              { id: 'dp1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 525, y: 402, angle: -15, showFov: true },
              { id: 'dp1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 465, y: 515, angle: -90, showFov: true },
              { id: 'dp1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 852, y: 460, angle: -95, showFov: true },
              { id: 'dp1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 835, y: 255, angle: 100, showFov: true },
              { id: 'dp1-c2', side: 'CT', slot: 2, color: '#38bdf8', label: 'CT', x: 790, y: 160, angle: 150, showFov: true }
            ],
            utilities: [
              { id: 'du2-1', type: 'flash', fromX: 565, fromY: 400, toX: 648, toY: 305, color: '#a855f7', label: '搶A小過牆閃', hasTrajectory: true },
              { id: 'du2-2', type: 'smoke', fromX: 852, fromY: 460, toX: 705, toY: 245, color: '#f97316', label: 'A大警家過點煙', hasTrajectory: true }
            ],
            drawings: [
              { id: 'dd2-1', type: 'arrow', color: '#facc15', width: 3.5, points: [{ x: 628, y: 365 }, { x: 650, y: 275 }], text: '' },
              { id: 'dd2-2', type: 'arrow', color: '#f97316', width: 3, points: [{ x: 852, y: 460 }, { x: 858, y: 305 }], text: '' }
            ]
          },
          {
            id: 'd-p3',
            name: '3. A小雙閃＋A大同步進點下包',
            clock: '0:42',
            description: '2號A小接進點閃＋鵝頸火，A小與A大雙線夾擊進點下包',
            players: [
              { id: 'dp1-1', side: 'T', slot: 1, color: '#facc15', label: '1', x: 750, y: 205, angle: -25, showFov: true },
              { id: 'dp1-2', side: 'T', slot: 2, color: '#a855f7', label: '2', x: 638, y: 295, angle: -60, showFov: true },
              { id: 'dp1-3', side: 'T', slot: 3, color: '#22c55e', label: '3', x: 775, y: 180, angle: 165, showFov: true },
              { id: 'dp1-4', side: 'T', slot: 4, color: '#38bdf8', label: '4', x: 462, y: 355, angle: -70, showFov: true },
              { id: 'dp1-5', side: 'T', slot: 5, color: '#f97316', label: '5', x: 858, y: 295, angle: -100, showFov: true },
              { id: 'dp1-c1', side: 'CT', slot: 1, color: '#38bdf8', label: 'CT', x: 625, y: 215, angle: 15, showFov: true },
              { id: 'dp1-c2', side: 'CT', slot: 2, color: '#38bdf8', label: 'CT', x: 795, y: 118, angle: 145, showFov: true }
            ],
            utilities: [
              { id: 'du3-1', type: 'flash', fromX: 638, fromY: 295, toX: 695, toY: 220, color: '#a855f7', label: 'A小進點瞬爆閃', hasTrajectory: true },
              { id: 'du3-2', type: 'molotov', fromX: 638, fromY: 295, toX: 792, toY: 148, color: '#a855f7', label: '鵝頸/包點清點火', hasTrajectory: true },
              { id: 'du3-3', type: 'smoke', fromX: 852, fromY: 460, toX: 705, toY: 245, color: '#f97316', label: '警家過點煙(持續)', hasTrajectory: false },
              { id: 'du3-4', type: 'c4', fromX: 775, fromY: 180, toX: 782, toY: 174, color: '#ef4444', label: 'A包點(A小/A大包)', hasTrajectory: false }
            ],
            drawings: [
              { id: 'dd3-1', type: 'arrow', color: '#facc15', width: 3.5, points: [{ x: 750, y: 205 }, { x: 782, y: 174 }], text: '' },
              { id: 'dd3-2', type: 'arrow', color: '#f97316', width: 3, points: [{ x: 858, y: 295 }, { x: 820, y: 205 }], text: '' }
            ]
          }
        ]
      }
    ];
  };
})();

