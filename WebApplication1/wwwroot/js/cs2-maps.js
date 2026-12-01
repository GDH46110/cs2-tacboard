// CS2 2026 Premier Season 5 Official Radar Maps & Bilingual Callouts (0..1000 normalized space)
// Official Valve radar PNGs stored locally under /images/radars/

window.CS2_MAPS = {
  // ===== ACTIVE DUTY MAP POOL (Premier Season 5 - 2026) =====
  mirage: {
    id: 'mirage',
    pool: 'active',
    name: 'Mirage',
    zhName: '荒漠迷城',
    accent: '#f59e0b',
    icon: 'images/icons/de_mirage.png',
    radar: 'images/radars/de_mirage_radar_psd.png',
    callouts: [
      { x: 880, y: 360, zh: '匪家', en: 'T Spawn' },
      { x: 310, y: 700, zh: '警家', en: 'CT Spawn' },
      { x: 545, y: 760, zh: 'A包點', en: 'A Site' },
      { x: 725, y: 650, zh: 'A1斜坡', en: 'Ramp' },
      { x: 745, y: 765, zh: 'A2二樓', en: 'Palace' },
      { x: 535, y: 615, zh: '跳台', en: 'Stairs' },
      { x: 455, y: 610, zh: 'VIP夾層', en: 'Jungle' },
      { x: 495, y: 535, zh: '拱門', en: 'Connector' },
      { x: 435, y: 445, zh: '小黑屋', en: 'Window' },
      { x: 615, y: 465, zh: '中路', en: 'Mid' },
      { x: 470, y: 345, zh: 'B小道', en: 'Short' },
      { x: 495, y: 245, zh: '下水道', en: 'Underpass' },
      { x: 230, y: 280, zh: 'B包點', en: 'B Site' },
      { x: 355, y: 185, zh: 'B二樓', en: 'Apartments' },
      { x: 245, y: 445, zh: '超市', en: 'Market' },
      { x: 375, y: 775, zh: '售票亭', en: 'Ticket' }
    ]
  },

  inferno: {
    id: 'inferno',
    pool: 'active',
    name: 'Inferno',
    zhName: '煉獄小鎮',
    accent: '#ef4444',
    icon: 'images/icons/de_inferno.png',
    radar: 'images/radars/de_inferno_radar_psd.png',
    callouts: [
      { x: 105, y: 675, zh: '匪家', en: 'T Spawn' },
      { x: 890, y: 345, zh: '警家', en: 'CT Spawn' },
      { x: 445, y: 500, zh: '香蕉道', en: 'Banana' },
      { x: 472, y: 412, zh: '車位', en: 'Car' },
      { x: 485, y: 220, zh: 'B包點', en: 'B Site' },
      { x: 565, y: 132, zh: '棺材', en: 'Coffins' },
      { x: 428, y: 255, zh: '死點', en: 'Dark' },
      { x: 615, y: 220, zh: '警家回防', en: 'CT / Ruins' },
      { x: 525, y: 660, zh: '中路', en: 'Mid' },
      { x: 495, y: 790, zh: '側道', en: '2nd Mid' },
      { x: 740, y: 830, zh: 'A二樓', en: 'Apartments' },
      { x: 810, y: 685, zh: 'A包點', en: 'A Site' },
      { x: 880, y: 825, zh: '大坑', en: 'Pit' },
      { x: 775, y: 475, zh: '連接/拱門', en: 'Arch' },
      { x: 910, y: 485, zh: '圖書館', en: 'Library' }
    ]
  },

  dust2: {
    id: 'dust2',
    pool: 'active',
    name: 'Dust II',
    zhName: '炙熱沙城 II',
    accent: '#eab308',
    icon: 'images/icons/de_dust2.png',
    radar: 'images/radars/de_dust2_radar_psd.png',
    callouts: [
      { x: 380, y: 895, zh: '匪家', en: 'T Spawn' },
      { x: 590, y: 210, zh: '警家', en: 'CT Spawn' },
      { x: 795, y: 170, zh: 'A包點', en: 'A Site' },
      { x: 865, y: 440, zh: 'A大', en: 'Long A' },
      { x: 865, y: 610, zh: 'A坑', en: 'Pit' },
      { x: 695, y: 595, zh: 'A門', en: 'Long Doors' },
      { x: 635, y: 375, zh: 'A小', en: 'Catwalk / Short' },
      { x: 480, y: 405, zh: 'XBOX', en: 'Mid Xbox' },
      { x: 455, y: 345, zh: '中門', en: 'Mid Doors' },
      { x: 205, y: 125, zh: 'B包點', en: 'B Site' },
      { x: 165, y: 455, zh: 'B1洞', en: 'Upper Tunnels' },
      { x: 350, y: 405, zh: '暗道', en: 'Lower Tunnels' }
    ]
  },

  nuke: {
    id: 'nuke',
    pool: 'active',
    name: 'Nuke',
    zhName: '核子危機',
    accent: '#06b6d4',
    icon: 'images/icons/de_nuke.png',
    radar: 'images/radars/de_nuke_radar_psd.png',
    lowerRadar: 'images/radars/de_nuke_lower_radar_psd.png',
    callouts: [
      { x: 195, y: 550, zh: '匪家', en: 'T Spawn' },
      { x: 820, y: 465, zh: '警家', en: 'CT Spawn' },
      { x: 480, y: 535, zh: '匪廳', en: 'Lobby' },
      { x: 535, y: 545, zh: '黃房', en: 'Hut' },
      { x: 575, y: 505, zh: 'A包點', en: 'A Site (Upper)' },
      { x: 570, y: 375, zh: '鐵板', en: 'Ramp' },
      { x: 645, y: 465, zh: '三樓/天堂', en: 'Heaven' },
      { x: 570, y: 715, zh: '外場紅箱', en: 'Outside / Red' },
      { x: 490, y: 635, zh: '大倉/桶子', en: 'Silo' },
      { x: 735, y: 680, zh: '車庫', en: 'Garage' },
      { x: 675, y: 725, zh: 'K1秘道', en: 'Secret' }
    ],
    lowerCallouts: [
      { x: 570, y: 525, zh: 'B包點', en: 'B Site (Lower)' },
      { x: 570, y: 385, zh: '鐵板下', en: 'Ramp Bottom' },
      { x: 655, y: 485, zh: '控制室/窗', en: 'Control / Window' },
      { x: 510, y: 595, zh: '死點/暗房', en: 'Dark / Vents' },
      { x: 685, y: 695, zh: 'K1樓梯', en: 'Secret Stairs' }
    ]
  },

  ancient: {
    id: 'ancient',
    pool: 'active',
    name: 'Ancient',
    zhName: '遠古遺跡',
    accent: '#22c55e',
    icon: 'images/icons/de_ancient.png',
    radar: 'images/radars/de_ancient_radar_psd.png',
    callouts: [
      { x: 505, y: 150, zh: '警家', en: 'CT Spawn' },
      { x: 485, y: 865, zh: '匪家', en: 'T Spawn' },
      { x: 305, y: 260, zh: 'A包點', en: 'A Site' },
      { x: 315, y: 175, zh: '神廟', en: 'Temple' },
      { x: 195, y: 420, zh: 'A大', en: 'A Main' },
      { x: 305, y: 455, zh: '甜甜圈', en: 'Donut' },
      { x: 475, y: 455, zh: '中路', en: 'Mid' },
      { x: 475, y: 275, zh: '紅屋', en: 'Red Room' },
      { x: 660, y: 425, zh: '黑屋', en: 'Cave' },
      { x: 745, y: 410, zh: 'B包點', en: 'B Site' },
      { x: 790, y: 560, zh: 'B斜坡', en: 'B Ramp' },
      { x: 790, y: 290, zh: 'B長廊', en: 'Long / Cheetah' }
    ]
  },

  anubis: {
    id: 'anubis',
    pool: 'active',
    name: 'Anubis',
    zhName: '阿努比斯',
    accent: '#38bdf8',
    icon: 'images/icons/de_anubis.png',
    radar: 'images/radars/de_anubis_radar_psd.png',
    callouts: [
      { x: 430, y: 220, zh: '警家', en: 'CT Spawn' },
      { x: 475, y: 905, zh: '匪家', en: 'T Spawn' },
      { x: 745, y: 255, zh: 'A包點', en: 'A Site' },
      { x: 615, y: 255, zh: '高台/天堂', en: 'Heaven' },
      { x: 785, y: 585, zh: 'A大', en: 'A Main' },
      { x: 705, y: 515, zh: '船塢', en: 'Boat' },
      { x: 555, y: 445, zh: '中路(新版中門)', en: 'Mid (2026)' },
      { x: 585, y: 580, zh: '水下', en: 'Water / Canal' },
      { x: 395, y: 585, zh: '小黑屋(頂洞)', en: 'E-Box / Conn' },
      { x: 330, y: 495, zh: 'B包點', en: 'B Site' },
      { x: 235, y: 605, zh: 'B外', en: 'B Main' },
      { x: 295, y: 345, zh: '神殿', en: 'Palace / Temple' }
    ]
  },

  cache: {
    id: 'cache',
    pool: 'active',
    name: 'Cache',
    zhName: '死城之謎',
    accent: '#a3e635',
    icon: 'images/icons/de_cache.png',
    radar: 'images/radars/de_cache_radar_psd.png',
    callouts: [
      { x: 885, y: 585, zh: '匪家', en: 'T Spawn' },
      { x: 100, y: 525, zh: '警家', en: 'CT Spawn' },
      { x: 315, y: 265, zh: 'A包點', en: 'A Site' },
      { x: 420, y: 235, zh: '叉車', en: 'Forklift' },
      { x: 395, y: 345, zh: '公路', en: 'Highway' },
      { x: 475, y: 315, zh: 'A大/紅箱', en: 'A Main' },
      { x: 545, y: 260, zh: '鐵門', en: 'Squeaky' },
      { x: 455, y: 525, zh: '中路/白箱', en: 'Mid / Whitebox' },
      { x: 585, y: 545, zh: '車庫', en: 'Garage' },
      { x: 275, y: 520, zh: 'Z字連接', en: 'Z Connector' },
      { x: 395, y: 625, zh: '通風管', en: 'Vent' },
      { x: 345, y: 805, zh: 'B包點', en: 'B Site' },
      { x: 275, y: 695, zh: 'B二樓/天堂', en: 'Heaven' },
      { x: 485, y: 745, zh: '死點/跳房', en: 'Checkers' },
      { x: 695, y: 725, zh: 'B大廳', en: 'B Main' }
    ]
  },

  // ===== RESERVE / COMPETITIVE POOL =====
  overpass: {
    id: 'overpass',
    pool: 'reserve',
    name: 'Overpass',
    zhName: '死亡遊樂園',
    accent: '#fb923c',
    icon: 'images/icons/de_overpass.png',
    radar: 'images/radars/de_overpass_radar_psd.png',
    callouts: [
      { x: 645, y: 925, zh: '匪家', en: 'T Spawn' },
      { x: 480, y: 195, zh: 'A包點', en: 'A Site / CT' },
      { x: 205, y: 495, zh: 'A大', en: 'Long A' },
      { x: 415, y: 435, zh: '廁所/中路', en: 'Toilets' },
      { x: 425, y: 710, zh: '噴泉/氣球', en: 'Fountain' },
      { x: 565, y: 565, zh: '連接', en: 'Connector' },
      { x: 705, y: 315, zh: 'B包點', en: 'B Site' },
      { x: 845, y: 535, zh: '工地/下水道', en: 'Monster' },
      { x: 695, y: 505, zh: 'B短/水下', en: 'B Short / Water' },
      { x: 685, y: 240, zh: 'B高台', en: 'Heaven' }
    ]
  },

  train: {
    id: 'train',
    pool: 'reserve',
    name: 'Train',
    zhName: '列車停放站',
    accent: '#8b5cf6',
    icon: 'images/icons/de_train.png',
    radar: 'images/radars/de_train_radar_psd.png',
    lowerRadar: 'images/radars/de_train_lower_radar_psd.png',
    callouts: [
      { x: 135, y: 170, zh: '匪家', en: 'T Spawn' },
      { x: 865, y: 815, zh: '警家', en: 'CT Spawn' },
      { x: 795, y: 155, zh: '綠通', en: 'Ivy' },
      { x: 585, y: 455, zh: 'A包點', en: 'A Site' },
      { x: 375, y: 475, zh: '高低坡', en: 'Popdog' },
      { x: 615, y: 625, zh: 'Z字連接', en: 'Connector / Z' },
      { x: 315, y: 745, zh: 'B二樓', en: 'B Halls' },
      { x: 615, y: 805, zh: 'B包點', en: 'B Site' }
    ]
  },

  vertigo: {
    id: 'vertigo',
    pool: 'reserve',
    name: 'Vertigo',
    zhName: '殞命大廈',
    accent: '#ec4899',
    icon: 'images/icons/de_vertigo.png',
    radar: 'images/radars/de_vertigo_radar_psd.png',
    lowerRadar: 'images/radars/de_vertigo_lower_radar_psd.png',
    callouts: [
      { x: 395, y: 745, zh: '匪家', en: 'T Spawn' },
      { x: 555, y: 245, zh: '警家', en: 'CT Spawn' },
      { x: 705, y: 585, zh: 'A包點', en: 'A Site' },
      { x: 615, y: 705, zh: 'A斜坡', en: 'A Ramp' },
      { x: 535, y: 425, zh: '中路', en: 'Mid' },
      { x: 215, y: 235, zh: 'B包點', en: 'B Site' },
      { x: 195, y: 445, zh: 'B樓梯', en: 'B Stairs' }
    ]
  }
};

window.CS2_PLAYER_COLORS = [
  { slot: 1, name: '黃', hex: '#facc15' },
  { slot: 2, name: '紫', hex: '#a855f7' },
  { slot: 3, name: '綠', hex: '#22c55e' },
  { slot: 4, name: '藍', hex: '#38bdf8' },
  { slot: 5, name: '橘', hex: '#f97316' }
];
