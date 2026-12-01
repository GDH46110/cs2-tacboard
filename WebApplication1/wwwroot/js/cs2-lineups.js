// CS2 Verified Utility Lineups Database
// Combines:
// 1. Native 1080p CS2 In-Game 3-Step Photos (Standing pos.jpg + Green Reticle aim.jpg + Result res.jpg) from open-source nico-i/cs-nades
// 2. 2026 Bilibili Latest Meta Tutorials (Cache 2026 Season 5, Anubis 2026 Rework, Pro Meta)

(() => {
  const HD = 'https://raw.githubusercontent.com/nico-i/cs-nades/main';

  window.CS2_LINEUPS = [
    // ==================== MIRAGE (荒漠迷城) ====================
    {
      id: 'mir-hd-window',
      mapId: 'mirage', side: 'T', type: 'smoke', area: '中路 VIP',
      name: 'VIP 小黑屋快煙（垃圾桶）',
      fromX: 830, fromY: 425, toX: 435, toY: 445,
      stand: '匪家垃圾桶角落卡死（見站位圖藍點）',
      throwType: '按住 D 右移 + 左鍵跳投',
      aimNote: '準星瞄準鐵欄杆與建築框交界角，按住 D 同時左鍵跳投，完整封死 VIP 窗口。',
      images: { pos: `${HD}/mirage/smokes/t/mid-window/pos.jpg`, aim: `${HD}/mirage/smokes/t/mid-window/aim.jpg`, res: `${HD}/mirage/smokes/t/mid-window/res.jpg` },
      bvid: 'BV14ZLE6gEjS', cid: '38395121243', author: '1080P實拍 + Tatukunn', date: '2026-05-17',
      videoTitle: '史上容错率最高的迷城VIP慢烟！snax的全新丢法太巧思！'
    },
    {
      id: 'mir-hd-stairs',
      mapId: 'mirage', side: 'T', type: 'smoke', area: 'A點',
      name: 'A 區跳台煙（Stairs）',
      fromX: 745, fromY: 635, toX: 535, toY: 615,
      stand: 'A1 外高台階指定站位',
      throwType: '站立左鍵直投',
      aimNote: '瞄準天空與屋簷形成的假想矩形中心點（見 1080P 綠線準星），站立左鍵直投。',
      images: { pos: `${HD}/mirage/smokes/t/a-stairs/pos.jpg`, aim: `${HD}/mirage/smokes/t/a-stairs/aim.jpg`, res: `${HD}/mirage/smokes/t/a-stairs/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'mir-hd-ticket',
      mapId: 'mirage', side: 'T', type: 'smoke', area: 'A點',
      name: 'A 區售票亭警家煙（CT / Ticket）',
      fromX: 775, fromY: 625, toX: 388, toY: 770,
      stand: 'A1 外牆紋理對齊位',
      throwType: '站立左鍵跳投',
      aimNote: '瞄準高塔頂端突出木板的尖端，站立左鍵跳投封死警家與售票亭。',
      images: { pos: `${HD}/mirage/smokes/t/a-ticket/pos.jpg`, aim: `${HD}/mirage/smokes/t/a-ticket/aim.jpg`, res: `${HD}/mirage/smokes/t/a-ticket/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'mir-hd-across',
      mapId: 'mirage', side: 'T', type: 'smoke', area: 'A點',
      name: 'A 區夾層／過點煙（Jungle / Cross）',
      fromX: 755, fromY: 655, toX: 465, toY: 615,
      stand: 'A1 外木柱中央對齊',
      throwType: '站立左鍵直投',
      aimNote: '對齊柱子中央後，準星放柱子左上角，站立左鍵直投封住夾層與跳台之間。',
      images: { pos: `${HD}/mirage/smokes/t/a-cross/pos.jpg`, aim: `${HD}/mirage/smokes/t/a-cross/aim.jpg`, res: `${HD}/mirage/smokes/t/a-cross/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'mir-hd-mid-con',
      mapId: 'mirage', side: 'T', type: 'smoke', area: '中路',
      name: '中路拱門滿封煙（Connector）',
      fromX: 790, fromY: 455, toX: 495, toY: 535,
      stand: '中路匪口角落卡死',
      throwType: '站立左鍵跳投',
      aimNote: '準星對準牆上地毯頂端正中央，站立左鍵跳投，切斷拱門回防視線。',
      images: { pos: `${HD}/mirage/smokes/t/mid-con/pos.jpg`, aim: `${HD}/mirage/smokes/t/mid-con/aim.jpg`, res: `${HD}/mirage/smokes/t/mid-con/res.jpg` },
      bvid: 'BV1phXjBDEBn', cid: '37048353389', author: '1080P實拍 + Tatukunn', date: '2026-03-28',
      videoTitle: '巨巨巨方便的迷城一点多用拱门满封烟！！来自PV的KK'
    },
    {
      id: 'mir-hd-b-window',
      mapId: 'mirage', side: 'T', type: 'smoke', area: 'B點',
      name: 'B 區超市窗煙（Market Window）',
      fromX: 525, fromY: 185, toX: 252, toY: 368,
      stand: 'B 二樓角落對齊地線',
      throwType: '站立左鍵跳投',
      aimNote: '綠線水平軸切齊窗框角，準星置於兩片木板中央，站立左鍵跳投封死超市窗。',
      images: { pos: `${HD}/mirage/smokes/t/b-window/pos.jpg`, aim: `${HD}/mirage/smokes/t/b-window/aim.jpg`, res: `${HD}/mirage/smokes/t/b-window/res.jpg` },
      bvid: 'BV1ZUbC68EWU', cid: '40939163294', author: '1080P實拍 + Tatukunn', date: '2026-08-15',
      videoTitle: '最强迷城手枪局B区爆弹套！道具研发goat来了 天梯必学【獭兔严选】'
    },
    {
      id: 'mir-hd-b-truck',
      mapId: 'mirage', side: 'T', type: 'smoke', area: 'B點',
      name: 'B 區超市門／小道煙（Market Door）',
      fromX: 505, fromY: 185, toX: 282, toY: 412,
      stand: 'B 二樓窗外角落',
      throwType: '站立左鍵跳投',
      aimNote: '準星對準對面窗戶右下角，站立左鍵跳投阻斷超市門補槍。',
      images: { pos: `${HD}/mirage/smokes/t/b-truck/pos.jpg`, aim: `${HD}/mirage/smokes/t/b-truck/aim.jpg`, res: `${HD}/mirage/smokes/t/b-truck/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'mir-hd-a-molo',
      mapId: 'mirage', side: 'T', type: 'molotov', area: 'A點',
      name: 'A 包點死點／預設包火（A Default）',
      fromX: 655, fromY: 645, toX: 535, toY: 755,
      stand: 'A1 外門框角落',
      throwType: '站立左鍵直投',
      aimNote: '對齊門框邊緣垂直紋理，左鍵直投逼出 A 包點長箱／預設位防守者。',
      images: { pos: `${HD}/mirage/molotovs/t/a-default/pos.jpg`, aim: `${HD}/mirage/molotovs/t/a-default/aim.jpg`, res: `${HD}/mirage/molotovs/t/a-default/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'mir-hd-b-molo',
      mapId: 'mirage', side: 'T', type: 'molotov', area: 'B點',
      name: 'B 包點白車／預設位火（B Default）',
      fromX: 395, fromY: 185, toX: 235, toY: 275,
      stand: 'B 二樓窗框角落',
      throwType: '跑投左鍵',
      aimNote: '瞄準從右數第三根鐵欄底端，向前跑一步左鍵出手。',
      images: { pos: `${HD}/mirage/molotovs/t/b-default/pos.jpg`, aim: `${HD}/mirage/molotovs/t/b-default/aim.jpg`, res: `${HD}/mirage/molotovs/t/b-default/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'mir-2026-vip-he',
      mapId: 'mirage', side: 'CT', type: 'he', area: '中路',
      name: '黑豹無聲 VIP 炸煙雷',
      fromX: 418, fromY: 445, toX: 446, toY: 448,
      stand: 'VIP 小黑屋內側',
      throwType: '無聲反彈雷',
      aimNote: '2026 天梯最高勝率無聲炸煙雷，不暴露腳步與拉環聲即可秒炸開 VIP 煙抽中路。點下方開啟 B 站 1080P 原片，或截圖按 Ctrl+V 貼上自訂高清瞄點圖。',
      bvid: 'BV1UCT76HEZE', cid: '39597115209', author: 'Tatukunn', date: '2026-07-02',
      videoTitle: '目前迷城天梯最最好用的一颗无声VIP炸烟雷-黑豹雷'
    },
    {
      id: 'mir-2026-a-sandbag',
      mapId: 'mirage', side: 'T', type: 'smoke', area: 'A點',
      name: '長箱瀑布煙 + 沙袋 1 點 5 用',
      fromX: 745, fromY: 645, toX: 545, toY: 740,
      stand: 'A1 外沙袋卡角位',
      throwType: '一點五用',
      aimNote: '單人站沙袋同一點位切換 5 顆 A 區關鍵道具，含長箱瀑布煙（2026/11 最新）。',
      bvid: 'BV1GFWe6yEUJ', cid: '43555818275', author: '大川CS', date: '2026-11-13',
      videoTitle: '《迷城长箱瀑布烟+沙袋1点5用道具位》'
    },

    // ==================== INFERNO (煉獄小鎮) ====================
    {
      id: 'inf-hd-b-coffins',
      mapId: 'inferno', side: 'T', type: 'smoke', area: 'B點',
      name: 'B 區棺材滿封煙（Coffins）',
      fromX: 465, fromY: 425, toX: 562, toY: 140,
      stand: '香蕉道木板／角落卡死',
      throwType: '站立左鍵直投',
      aimNote: '用道具綠線刻度「2」對齊屋瓦由下往上第二個缺口，站立左鍵直投封死棺材。',
      images: { pos: `${HD}/inferno/smokes/t/b-coffins/pos.jpg`, aim: `${HD}/inferno/smokes/t/b-coffins/aim.jpg`, res: `${HD}/inferno/smokes/t/b-coffins/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'inf-hd-b-ct',
      mapId: 'inferno', side: 'T', type: 'smoke', area: 'B點',
      name: 'B 區警家雙架過點煙（CT / Boost）',
      fromX: 485, fromY: 385, toX: 615, toY: 222,
      stand: '香蕉道石板角落',
      throwType: '按住 W + 左右雙鍵直投',
      aimNote: '將鷹架黑方塊置於道具準星左上角，前進同時左右雙鍵投擲，封死警家與高台雙架。',
      images: { pos: `${HD}/inferno/smokes/t/b-boost-cross/pos.jpg`, aim: `${HD}/inferno/smokes/t/b-boost-cross/aim.jpg`, res: `${HD}/inferno/smokes/t/b-boost-cross/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'inf-hd-a-long',
      mapId: 'inferno', side: 'T', type: 'smoke', area: 'A點 / 連接',
      name: 'A 區大拱門／連接煙（A Long / Arch）',
      fromX: 515, fromY: 660, toX: 735, toY: 575,
      stand: '中路牆邊對齊位',
      throwType: '站立左鍵跳投',
      aimNote: '綠線刻度「-1」對準門框左上角，站立左鍵跳投封死大拱門。',
      images: { pos: `${HD}/inferno/smokes/t/a-long/pos.jpg`, aim: `${HD}/inferno/smokes/t/a-long/aim.jpg`, res: `${HD}/inferno/smokes/t/a-long/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'inf-hd-a-short',
      mapId: 'inferno', side: 'T', type: 'smoke', area: 'A點',
      name: 'A1 馬棚隔斷煙（A Short）',
      fromX: 545, fromY: 655, toX: 745, toY: 670,
      stand: '中路卡角位',
      throwType: '按住 W + 左鍵跳投',
      aimNote: '綠線刻度「-1」對齊牆面裝飾右角，按住 W 左鍵跳投。',
      images: { pos: `${HD}/inferno/smokes/t/a-short/pos.jpg`, aim: `${HD}/inferno/smokes/t/a-short/aim.jpg`, res: `${HD}/inferno/smokes/t/a-short/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'inf-hd-ct-banana',
      mapId: 'inferno', side: 'CT', type: 'smoke', area: '香蕉道',
      name: 'CT 防 RUSH 香蕉道入口煙',
      fromX: 585, fromY: 225, toX: 445, toY: 510,
      stand: 'B 區警家口角落',
      throwType: '站立左鍵跳投',
      aimNote: '準星對準建築第一根屋簷支架尖端，站立左鍵跳投拖延 T 搶香蕉道。',
      images: { pos: `${HD}/inferno/smokes/ct/anit-b-rush/pos.jpg`, aim: `${HD}/inferno/smokes/ct/anit-b-rush/aim.jpg`, res: `${HD}/inferno/smokes/ct/anit-b-rush/res.jpg` },
      bvid: 'BV1TsySzLEjb', cid: '43934484938', author: '1080P實拍 + 大川CS', date: '2026-11-26',
      videoTitle: '《炼狱小镇6颗防守方实用烟雾弹》卷帘门在最后喔~'
    },
    {
      id: 'inf-hd-b-molo',
      mapId: 'inferno', side: 'T', type: 'molotov', area: 'B點',
      name: 'B 包點死點／後點火（Backsite）',
      fromX: 515, fromY: 360, toX: 435, toY: 195,
      stand: '香蕉道石板角落',
      throwType: '站立左鍵直投',
      aimNote: '準星瞄準三角錐尖端正下方的第二格屋瓦縫，站立左鍵直投滿燒後點死角。',
      images: { pos: `${HD}/inferno/molotovs/t/b-backsite/pos.jpg`, aim: `${HD}/inferno/molotovs/t/b-backsite/aim.jpg`, res: `${HD}/inferno/molotovs/t/b-backsite/res.jpg` },
      bvid: 'BV1fR4c6BEUV', cid: '43266933770', author: '1080P實拍 + CS2翻车鱼', date: '2026-11-02',
      videoTitle: '禁止撤离！小镇教堂讲台火，一火堵死撤离点！'
    },
    {
      id: 'inf-hd-a-molo',
      mapId: 'inferno', side: 'T', type: 'molotov', area: 'A點',
      name: 'A 包點預設箱火（A Default）',
      fromX: 695, fromY: 685, toX: 810, toY: 685,
      stand: '馬棚入口',
      throwType: '蹲下左鍵直投',
      aimNote: '蹲下將綠線「-3」對齊陽台支架底角，左鍵出手清光包點掩體。',
      images: { pos: `${HD}/inferno/molotovs/t/a-default/pos.jpg`, aim: `${HD}/inferno/molotovs/t/a-default/aim.jpg`, res: `${HD}/inferno/molotovs/t/a-default/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'inf-2026-mid-jame',
      mapId: 'inferno', side: 'CT', type: 'smoke', area: '中路',
      name: 'Jame 不露身位中路防守煙',
      fromX: 745, fromY: 590, toX: 525, toY: 660,
      stand: 'A1 / 連接掩體後',
      throwType: '反彈直投',
      aimNote: '2026 職業賽場 Jame 標配，完全不露身位即可封中路（點原片看 1080P）。',
      bvid: 'BV1wcnx6cEWL', cid: '42968943416', author: 'Tatukunn', date: '2026-10-23',
      videoTitle: 'Jame的小镇顶级巧思烟 不露身位的中路防守烟！【职业道具】'
    },

    // ==================== DUST II (炙熱沙城 II) ====================
    {
      id: 'd2-hd-xbox',
      mapId: 'dust2', side: 'T', type: 'smoke', area: '中路',
      name: '匪家 XBOX 煙（標準搶 A 小）',
      fromX: 430, fromY: 880, toX: 478, toY: 405,
      stand: '匪家高台角落卡死',
      throwType: '站立左鍵跳投',
      aimNote: '瞄準建築指定轉角（見 1080P 綠線瞄點），站立左鍵跳投封死中門狙位。',
      images: { pos: `${HD}/dust2/smokes/t/xbox/pos.jpg`, aim: `${HD}/dust2/smokes/t/xbox/aim.jpg`, res: `${HD}/dust2/smokes/t/xbox/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'd2-hd-long-corner',
      mapId: 'dust2', side: 'T', type: 'smoke', area: 'A大',
      name: 'A 大藍車轉角煙（Long Corner）',
      fromX: 670, fromY: 625, toX: 855, toY: 460,
      stand: 'A 門外預備位',
      throwType: '站立左鍵跳投',
      aimNote: '瞄準支架下方螺絲釘，站立左鍵跳投，安全出 A 門搶大坑。',
      images: { pos: `${HD}/dust2/smokes/t/long-corner/pos.jpg`, aim: `${HD}/dust2/smokes/t/long-corner/aim.jpg`, res: `${HD}/dust2/smokes/t/long-corner/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'd2-hd-a-cross',
      mapId: 'dust2', side: 'T', type: 'smoke', area: 'A點',
      name: 'A 大過點警家煙（Long CT Cross）',
      fromX: 845, fromY: 455, toX: 705, toY: 245,
      stand: 'A 大牆線對齊位',
      throwType: '站立左鍵直投',
      aimNote: '直視牆線後將綠線 -1 刻度對齊藍木方塊左側，左鍵直投掩護上斜坡。',
      images: { pos: `${HD}/dust2/smokes/t/a-cross/pos.jpg`, aim: `${HD}/dust2/smokes/t/a-cross/aim.jpg`, res: `${HD}/dust2/smokes/t/a-cross/res.jpg` },
      bvid: 'BV11hpi6TEMR', cid: '42616359318', author: '1080P實拍 + CS2小5', date: '2026-10-10',
      videoTitle: '2026最新警家烟'
    },
    {
      id: 'd2-hd-mid-b',
      mapId: 'dust2', side: 'T', type: 'smoke', area: '中門夾B',
      name: '中門轉警家隔斷煙（Mid to B）',
      fromX: 485, fromY: 485, toX: 525, toY: 265,
      stand: '中路 XBOX 附近',
      throwType: '站立左鍵直投',
      aimNote: '綠線左 -1 刻度切齊左側高塔屋簷突出處，站立左鍵直投封死警家回防。',
      images: { pos: `${HD}/dust2/smokes/t/mid-to-b/right-gap/pos.jpg`, aim: `${HD}/dust2/smokes/t/mid-to-b/right-gap/aim.jpg`, res: `${HD}/dust2/smokes/t/mid-to-b/right-gap/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'd2-hd-b-door',
      mapId: 'dust2', side: 'T', type: 'smoke', area: 'B點',
      name: 'B 門滿封煙（B Door）',
      fromX: 165, fromY: 455, toX: 258, toY: 225,
      stand: 'B1 洞預備點',
      throwType: '站立左鍵跳投',
      aimNote: '瞄準建築指定牆角，站立左鍵跳投封死 B 門。',
      images: { pos: `${HD}/dust2/smokes/t/b-door/pos.jpg`, aim: `${HD}/dust2/smokes/t/b-door/aim.jpg`, res: `${HD}/dust2/smokes/t/b-door/result_t.jpg` },
      bvid: 'BV1eaxg6HEXw', cid: '43099622133', author: '1080P實拍 + rainshades', date: '2026-10-27',
      videoTitle: '改变沙二历史的b区提速烟雾弹！'
    },
    {
      id: 'd2-hd-b-window',
      mapId: 'dust2', side: 'T', type: 'smoke', area: 'B點',
      name: 'B 區狗洞窗煙（B Window）',
      fromX: 175, fromY: 475, toX: 288, toY: 165,
      stand: 'B1 洞內卡位',
      throwType: '站立左鍵跳投',
      aimNote: '準星瞄準牆面記號點，站立左鍵跳投封死狗洞狙位。',
      images: { pos: `${HD}/dust2/smokes/t/b-window/pos.jpg`, aim: `${HD}/dust2/smokes/t/b-window/aim.jpg`, res: `${HD}/dust2/smokes/t/b-window/result_t.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'd2-hd-ct-tunnels',
      mapId: 'dust2', side: 'CT', type: 'smoke', area: 'B點防守',
      name: 'CT 封 B1 洞口煙（Anti B Rush）',
      fromX: 235, fromY: 215, toX: 160, toY: 365,
      stand: 'B 包點內防守位',
      throwType: '站立左鍵跳投',
      aimNote: '瞄準牆壁鐵桿末端，站立左鍵跳投封住 B 洞口。',
      images: { pos: `${HD}/dust2/smokes/ct/b-tunnels/pos.jpg`, aim: `${HD}/dust2/smokes/ct/b-tunnels/aim.jpg`, res: `${HD}/dust2/smokes/ct/b-tunnels/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'd2-hd-ct-long',
      mapId: 'dust2', side: 'CT', type: 'smoke', area: 'A大防守',
      name: 'CT 封 A 門防守煙（Long Doors）',
      fromX: 845, fromY: 320, toX: 700, toY: 585,
      stand: 'A 大藍車防守點',
      throwType: '左鍵直投',
      aimNote: '瞄準假想矩形左上角，左鍵直投阻斷 A 門進攻。',
      images: { pos: `${HD}/dust2/smokes/ct/long/pos.jpg`, aim: `${HD}/dust2/smokes/ct/long/aim.jpg`, res: `${HD}/dust2/smokes/ct/long/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'd2-2026-ct-flash',
      mapId: 'dust2', side: 'CT', type: 'flash', area: 'A小 / A點',
      name: '狙位 A 小單向全白閃 + 平台反清閃',
      fromX: 770, fromY: 185, toX: 645, toY: 345,
      stand: 'A 平台 / 警家狙位',
      throwType: '瞬爆反清閃',
      aimNote: '2026/11 最新沙二防守反清閃合集（請點開 B 站原片看 1080P，或 Ctrl+V 貼上自訂瞄點截圖）。',
      bvid: 'BV13VySzXETP', cid: '43929830607', author: '蒋道具CS2', date: '2026-11-26',
      videoTitle: '《狙位A小单向全白闪+平台防守自助反清闪焚决合集》沙二防守必备！'
    },
    {
      id: 'd2-2026-a-falcons',
      mapId: 'dust2', side: 'T', type: 'smoke', area: 'A小',
      name: '獵鷹簡化版 A 小單排爆彈套',
      fromX: 545, fromY: 425, toX: 645, toY: 315,
      stand: 'A 小樓梯下方掩體',
      throwType: '單人連投',
      aimNote: '2026/11 簡化 Falcons 賽場 A 小進點爆彈（點原片看 1080P）。',
      bvid: 'BV1eKyBzZEWj', cid: '43918885679', author: 'cs2琪亚', date: '2026-11-26',
      videoTitle: '我简化了猎鹰这套a小爆弹，有可能是天梯单排最好用的一套！'
    },

    // ==================== ANUBIS (阿努比斯 — 含 2026 改版) ====================
    {
      id: 'anu-hd-a-heaven',
      mapId: 'anubis', side: 'T', type: 'smoke', area: 'A點',
      name: 'A 區高台天堂煙（A Heaven）',
      fromX: 785, fromY: 595, toX: 635, toY: 265,
      stand: 'A 大入口外圍',
      throwType: '按住 W + 左鍵跳投',
      aimNote: '道具綠線「-2」對齊門框左上角，按住 W 同時左鍵跳投封死 A 天堂。',
      images: { pos: `${HD}/anubis/smokes/t/a-heaven/pos.jpg`, aim: `${HD}/anubis/smokes/t/a-heaven/aim.jpg`, res: `${HD}/anubis/smokes/t/a-heaven/res.jpg` },
      bvid: 'BV1MnrdBrE7i', cid: '35390163426', author: '1080P實拍 + CS2百事通', date: '2026-01-15',
      videoTitle: '你在2026年必须掌握的CS2 阿努比斯烟雾弹技巧'
    },
    {
      id: 'anu-hd-b-ct',
      mapId: 'anubis', side: 'T', type: 'smoke', area: 'B點',
      name: 'B 區神殿警家煙（B CT / Palace）',
      fromX: 235, fromY: 665, toX: 295, toY: 365,
      stand: 'B 外角落卡死',
      throwType: '站立左鍵跳投',
      aimNote: '準星對準牆體突出轉角的底端，站立左鍵跳投封死神殿回防。',
      images: { pos: `${HD}/anubis/smokes/t/b-ct/pos.jpg`, aim: `${HD}/anubis/smokes/t/b-ct/aim.jpg`, res: `${HD}/anubis/smokes/t/b-ct/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'anu-hd-b-cross',
      mapId: 'anubis', side: 'T', type: 'smoke', area: 'B點',
      name: 'B 區過點神殿切煙（B Cross）',
      fromX: 225, fromY: 645, toX: 355, toY: 430,
      stand: 'B 外牆端對齊位',
      throwType: '站立左右雙鍵跳投',
      aimNote: '綠線垂直軸對準石塊中央，準星放在裝飾石塊上方底線，左右雙鍵跳投。',
      images: { pos: `${HD}/anubis/smokes/t/b-cross/pos.jpg`, aim: `${HD}/anubis/smokes/t/b-cross/aim.jpg`, res: `${HD}/anubis/smokes/t/b-cross/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'anu-hd-conn',
      mapId: 'anubis', side: 'T', type: 'smoke', area: '小黑屋',
      name: '小黑屋連接煙（Connector / E-Box）',
      fromX: 265, fromY: 715, toX: 395, toY: 575,
      stand: '門框左角卡死',
      throwType: '站立左鍵跳投',
      aimNote: '準星對準兩棟建築交界點，站立左鍵跳投封死小黑屋口。',
      images: { pos: `${HD}/anubis/smokes/t/connector/pos.jpg`, aim: `${HD}/anubis/smokes/t/connector/aim.jpg`, res: `${HD}/anubis/smokes/t/connector/res.jpg` },
      bvid: 'BV1aFJ86WEER', cid: '42800054851', author: '1080P實拍 + Tatukunn', date: '2026-10-17',
      videoTitle: 'Niko研发的神级烟雾弹？阿努比斯的自助黑屋烟神了！【职业道具】'
    },
    {
      id: 'anu-hd-mid-win',
      mapId: 'anubis', side: 'T', type: 'smoke', area: '中路',
      name: '中路雙門／窗口煙（Mid Window）',
      fromX: 505, fromY: 755, toX: 558, toY: 445,
      stand: '匪家門框左角',
      throwType: '站立左鍵跳投',
      aimNote: '瞄準對面建築轉角，站立左鍵跳投阻斷中路大狙（附 2026 新版反轉中門影片）。',
      images: { pos: `${HD}/anubis/smokes/t/mid-window/pos.jpg`, aim: `${HD}/anubis/smokes/t/mid-window/aim.jpg`, res: `${HD}/anubis/smokes/t/mid-window/res.jpg` },
      bvid: 'BV1A7zcBMEwQ', cid: '35551185157', author: '1080P實拍 + 地瓜CS2', date: '2026-01-23',
      videoTitle: '全网首发！阿努比斯实用中门狗洞烟满封烟！一点多用道具点位！！'
    },
    {
      id: 'anu-hd-b-molo',
      mapId: 'anubis', side: 'T', type: 'molotov', area: 'B點',
      name: 'B 包點角落清點火（B Corner）',
      fromX: 250, fromY: 625, toX: 315, toY: 495,
      stand: 'B 外角落卡死',
      throwType: '站立左鍵跳投',
      aimNote: '準星瞄準裝飾石排中央，站立左鍵跳投清出 B 點柱後與角落死點。',
      images: { pos: `${HD}/anubis/molotovs/t/b-corner-plant/pos.jpg`, aim: `${HD}/anubis/molotovs/t/b-corner-plant/aim.jpg`, res: `${HD}/anubis/molotovs/t/b-corner-plant/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'anu-hd-ct-b',
      mapId: 'anubis', side: 'CT', type: 'smoke', area: 'B點防守',
      name: 'CT 防 RUSH B 外入口煙',
      fromX: 335, fromY: 475, toX: 235, toY: 605,
      stand: 'B 包點死點角落',
      throwType: '站立左鍵跳投',
      aimNote: '綠線「-2」對準石塔後角，站立左鍵跳投第一時間封死 B 外進攻。',
      images: { pos: `${HD}/anubis/smokes/ct/anti-b-rush/pos.jpg`, aim: `${HD}/anubis/smokes/ct/anti-b-rush/aim.jpg`, res: `${HD}/anubis/smokes/ct/anti-b-rush/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'anu-2026-drop-waterfall',
      mapId: 'anubis', side: 'T', type: 'smoke', area: '2026 新中門',
      name: '2026 新版狗洞瀑布煙 + m0NESY 黑屋套',
      fromX: 485, fromY: 820, toX: 555, toY: 555,
      stand: '匪家台階卡點',
      throwType: '跳投',
      aimNote: '針對 2026/1 改版後移至中門前的新版橋洞落點（點開 B 站看 1080P 原畫）。',
      bvid: 'BV1QnzsBpEUZ', cid: '35541551613', author: 'Tatukunn', date: '2026-01-22',
      videoTitle: '可能会让ropz连夜研究的刁钻新道具-阿努比斯狗洞瀑布烟'
    },

    // ==================== ANCIENT (遠古遺跡) ====================
    {
      id: 'anc-hd-mid-doors',
      mapId: 'ancient', side: 'T', type: 'smoke', area: '中路',
      name: '中路紅屋門煙（Red Room）',
      fromX: 485, fromY: 810, toX: 475, toY: 285,
      stand: '匪家指定起手位',
      throwType: '按住 W + 左鍵跳投',
      aimNote: '綠線「-2」對準樹枝分岔點，按住 W 同時左鍵跳投封死紅屋大狙。',
      images: { pos: `${HD}/ancient/smokes/t/mid-doors/pos.jpg`, aim: `${HD}/ancient/smokes/t/mid-doors/aim.jpg`, res: `${HD}/ancient/smokes/t/mid-doors/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'anc-hd-a-temple',
      mapId: 'ancient', side: 'T', type: 'smoke', area: 'A點',
      name: 'A 區神廟煙（A Temple）',
      fromX: 215, fromY: 550, toX: 318, toY: 195,
      stand: 'A 大外圍卡位',
      throwType: '站立左鍵跳投',
      aimNote: '準星對準植物葉片缺口，站立左鍵跳投封鎖神廟回防。',
      images: { pos: `${HD}/ancient/smokes/t/a-temple/pos.jpg`, aim: `${HD}/ancient/smokes/t/a-temple/aim.jpg`, res: `${HD}/ancient/smokes/t/a-temple/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'anc-hd-a-headshot',
      mapId: 'ancient', side: 'T', type: 'smoke', area: 'A點',
      name: 'A 區甜甜圈／警家高點煙（Headshot）',
      fromX: 215, fromY: 550, toX: 375, toY: 225,
      stand: '同神廟煙站位（一點兩用）',
      throwType: '蹲下左鍵跳投',
      aimNote: '站同點位蹲下對準同一個葉片缺口，蹲跳投即可封住 A 警家高點。',
      images: { pos: `${HD}/ancient/smokes/t/a-headshot/pos.jpg`, aim: `${HD}/ancient/smokes/t/a-headshot/aim.jpg`, res: `${HD}/ancient/smokes/t/a-headshot/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'anc-hd-b-ct',
      mapId: 'ancient', side: 'T', type: 'smoke', area: 'B點',
      name: 'B 區長廊警家煙（B CT / Long）',
      fromX: 790, fromY: 625, toX: 785, toY: 295,
      stand: 'B 斜坡外側指定位',
      throwType: '站立左鍵跳投',
      aimNote: '準星瞄準石牆雕刻頂部正中央，站立左鍵跳投封死 B 長廊。',
      images: { pos: `${HD}/ancient/smokes/t/b-ct/pos.jpg`, aim: `${HD}/ancient/smokes/t/b-ct/aim.jpg`, res: `${HD}/ancient/smokes/t/b-ct/res.jpg` },
      bvid: 'BV1AC18zsE6Z', cid: '43978786017', author: '1080P實拍 + Tatukunn', date: '2026-11-28',
      videoTitle: '更好的遗迹一道烟二道火一点多用套餐！把naf烧麻了 Nip同款【职业道具】'
    },
    {
      id: 'anc-hd-ct-b',
      mapId: 'ancient', side: 'CT', type: 'smoke', area: 'B坡防守',
      name: 'CT 防 RUSH B 斜坡煙',
      fromX: 740, fromY: 380, toX: 805, toY: 575,
      stand: 'B 包點掩體後',
      throwType: '站立左鍵直投',
      aimNote: '綠線刻度「3」對準建築轉角，站立左鍵直投阻斷 B 坡提速。',
      images: { pos: `${HD}/ancient/smokes/ct/anti-b-rush/pos.jpg`, aim: `${HD}/ancient/smokes/ct/anti-b-rush/aim.jpg`, res: `${HD}/ancient/smokes/ct/anti-b-rush/res.jpg` },
      bvid: 'BV1W2Eb6uEeQ', cid: '38932775334', author: '1080P實拍 + Tatukunn', date: '2026-06-07',
      videoTitle: '目前最好的遗迹B坡反清烟闪套！Faze牢寒同款道具！'
    },
    {
      id: 'anc-hd-ct-donut',
      mapId: 'ancient', side: 'CT', type: 'smoke', area: '回防 A點',
      name: 'CT 遠距回防 A 區甜甜圈煙',
      fromX: 690, fromY: 265, toX: 305, toY: 425,
      stand: 'CT 側植物中央',
      throwType: '站立左鍵跳投',
      aimNote: '綠線「-3」左側托住牆面長方形凸塊，左鍵跳投封死 A 甜甜圈。',
      images: { pos: `${HD}/ancient/smokes/ct/a-retake-donut/pos.jpg`, aim: `${HD}/ancient/smokes/ct/a-retake-donut/aim.jpg`, res: `${HD}/ancient/smokes/ct/a-retake-donut/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },

    // ==================== NUKE (核子危機) ====================
    {
      id: 'nuk-hd-garage',
      mapId: 'nuke', side: 'T', type: 'smoke', area: '外場',
      name: '外場車庫一線煙（T Spawn → Garage）',
      fromX: 255, fromY: 560, toX: 645, toY: 675,
      stand: '匪家卡位（蹲下對齊地板螺絲）',
      throwType: '站立左鍵跳投',
      aimNote: '瞄準第二塊完整貨櫃板最大面的左上角，站立左鍵跳投封鎖車庫與正門。',
      images: { pos: `${HD}/nuke/smokes/t/garage/spot.jpg`, aim: `${HD}/nuke/smokes/t/garage/aim.jpg`, res: `${HD}/nuke/smokes/t/garage/result_t.jpg` },
      bvid: 'BV1FcAUzZEqo', cid: '36317368230', author: '1080P實拍 + CZ9946', date: '2026-02-27',
      videoTitle: '【CS2】核子危机 八种外场一线烟丢法'
    },
    {
      id: 'nuk-hd-heaven',
      mapId: 'nuke', side: 'T', type: 'smoke', area: 'A點 / 三樓',
      name: '屋頂封三樓天堂煙（Heaven）',
      fromX: 465, fromY: 545, toX: 645, toY: 465,
      stand: '匪廳屋頂對齊螺絲位',
      throwType: '站立左鍵跳投',
      aimNote: '找到屋脊對齊的第一顆螺栓往右數第一顆，站立左鍵跳投封死三樓大狙。',
      images: { pos: `${HD}/nuke/smokes/t/heaven/spot.jpg`, aim: `${HD}/nuke/smokes/t/heaven/aim.jpg`, res: `${HD}/nuke/smokes/t/heaven/res.jpg` },
      bvid: 'BV16qRQBnECD', cid: '38207360398', author: '1080P實拍 + Tatukunn', date: '2026-05-09',
      videoTitle: 'Nuke外场老被三楼偷？天梯超实用的外场三楼防架烟！'
    },
    {
      id: 'nuk-hd-vent',
      mapId: 'nuke', side: 'T', type: 'smoke', area: 'A內場 / 管道',
      name: '快下管道煙（Vent Rush Smoke）',
      fromX: 295, fromY: 555, toX: 565, toY: 540,
      stand: '匪家先打碎右側天窗，站指定標記點',
      throwType: '站立左鍵跳投',
      aimNote: '以車庫上方白箱中線往上數第三塊鐵皮，瞄灰白交界線，站立左鍵跳投掩護全隊下管道。',
      images: { pos: `${HD}/nuke/smokes/t/vent-rush/spot.jpg`, aim: `${HD}/nuke/smokes/t/vent-rush/aim.jpg`, res: `${HD}/nuke/smokes/t/vent-rush/result_t.jpg` },
      bvid: 'BV1QWFpzNE87', cid: '35882403211', author: '1080P實拍 + Tatukunn', date: '2026-02-07',
      videoTitle: 'Nuke进攻内场必学的总监铁门烟闪套！快叫你的核子搭子一起学'
    },

    // ==================== CACHE (死城之謎 — 2026 Season 5 回歸) ====================
    {
      id: 'cac-2026-a-butterfly',
      mapId: 'cache', side: 'T', type: 'smoke', area: 'A點',
      name: 'A 區叉車蝴蝶雙煙',
      fromX: 555, fromY: 345, toX: 385, toY: 270,
      stand: 'A 大外圍預備位',
      throwType: '左鍵跳投',
      aimNote: '2026 回歸新版 Cache 最簡 A 區雙煙。點下方「在 B 站看 1080P 原畫」，或截圖後直接在本視窗按 Ctrl+V 永久儲存為你的本地高清瞄點圖！',
      bvid: 'BV1wNae6SEUr', cid: '42257944107', author: 'Tatukunn', date: '2026-09-28',
      videoTitle: '目前最简单的A区叉车蝴蝶双烟 豆豆严选！【职业道具】'
    },
    {
      id: 'cac-2026-a-truck',
      mapId: 'cache', side: 'T', type: 'smoke', area: 'A點',
      name: '夾 A 警家貨車滿封煙',
      fromX: 465, fromY: 465, toX: 245, toY: 340,
      stand: '中路轉公路進攻位',
      throwType: '跳投',
      aimNote: '夾擊 A 點必備，完美封死警家／卡車回防槍位。支援直接按 Ctrl+V 貼上你的 1080P 瞄點截圖。',
      bvid: 'BV195JQ6pEUJ', cid: '42781511610', author: 'Tatukunn', date: '2026-10-16',
      videoTitle: '李神的叉车巧思烟 夹A必备的警家货车满封烟！【职业道具】'
    },
    {
      id: 'cac-2026-b-heaven',
      mapId: 'cache', side: 'T', type: 'smoke', area: 'B點',
      name: '新版叉車 B 二樓天堂煙',
      fromX: 655, fromY: 725, toX: 280, toY: 695,
      stand: 'B 大廳外牆卡位',
      throwType: '跳投',
      aimNote: '2026 重製版 Cache 高容錯 B 二樓天堂煙，封死高台大狙。',
      bvid: 'BV1R59mBdEF6', cid: '37930861758', author: 'AYCS2', date: '2026-04-29',
      videoTitle: '新叉车二楼烟！全网收集更好的丢法~不然我这颗就王朝了~'
    },
    {
      id: 'cac-2026-b-fast',
      mapId: 'cache', side: 'T', type: 'smoke', area: 'B點',
      name: '極速 B1 / B2 雙煙爆彈',
      fromX: 685, fromY: 745, toX: 305, toY: 755,
      stand: 'B 大廳快速提速點',
      throwType: '快煙雙投',
      aimNote: '極速搶 B 專用雙煙，快速隔離 B 二樓與 CT 回防入口。',
      bvid: 'BV1DDKB65ECv', cid: '40101610944', author: 'Tatukunn', date: '2026-07-19',
      videoTitle: '道具科研家 "改变世界"的叉车极速B1B2双烟？发给天禄吧！'
    },
    {
      id: 'cac-2026-b-faze',
      mapId: 'cache', side: 'T', type: 'molotov', area: 'B點',
      name: 'FaZe 賽場同款 B 點爆彈清點套',
      fromX: 635, fromY: 740, toX: 350, toY: 820,
      stand: 'B 廳外圍 / 陽光房入口',
      throwType: '爆彈組合',
      aimNote: 'FaZe 職業賽場 B 區爆彈全套道具（死點火＋天堂煙）。',
      bvid: 'BV18KTQ61ENT', cid: '39689912460', author: 'AYCS2', date: '2026-07-06',
      videoTitle: '叉车B点爆弹 FaZe地狱归来杀入淘汰赛 | Cache爆弹道具'
    },
    {
      id: 'cac-2026-mid-donk',
      mapId: 'cache', side: 'CT', type: 'smoke', area: '中路',
      name: 'Donk 同款 5 出生位匪中快煙',
      fromX: 145, fromY: 525, toX: 565, toY: 540,
      stand: 'CT 出生點 1–5 號身位',
      throwType: '開局快煙跳投',
      aimNote: 'CT 出生點直封車庫／匪中入口，第一時間奪取中路控制權。',
      bvid: 'BV15TnH66E9y', cid: '42964746334', author: '冷锋CS2', date: '2026-10-23',
      videoTitle: '【职业道具】Donk叉车同款CT快烟合集！5颗出生位匪中快烟，学会统治Cache中路'
    },
    {
      id: 'cac-2026-mid-extinguish',
      mapId: 'cache', side: 'T', type: 'smoke', area: '中路',
      name: '總監自助山上滅火煙',
      fromX: 590, fromY: 520, toX: 460, toY: 515,
      stand: '車庫入口',
      throwType: '自助滅火煙',
      aimNote: '反制 CT 開局中路燃燒彈，兼顧遮擋白箱與 Z 字視野。',
      bvid: 'BV1YkMz6xEzE', cid: '40604012408', author: 'Tatukunn', date: '2026-08-05',
      videoTitle: '总监的超实用小巧思道具 叉车自助山上灭火烟！【职业道具】'
    },

    // ==================== OVERPASS (後備圖池 — 1080P 實拍) ====================
    {
      id: 'ovp-hd-b-heaven',
      mapId: 'overpass', side: 'T', type: 'smoke', area: 'B點',
      name: 'B 區高台天堂煙（B Heaven）',
      fromX: 695, fromY: 605, toX: 685, toY: 245,
      stand: '水下指定卡角位',
      throwType: '站立左鍵跳投',
      aimNote: '原生 1080P 綠線準星實拍瞄點，封死 B 高台狙擊位。',
      images: { pos: `${HD}/overpass/smokes/t/b-heaven/pos.jpg`, aim: `${HD}/overpass/smokes/t/b-heaven/aim.jpg`, res: `${HD}/overpass/smokes/t/b-heaven/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    },
    {
      id: 'ovp-hd-b-molo',
      mapId: 'overpass', side: 'T', type: 'molotov', area: 'B點',
      name: 'B 區油桶死點火（Barrels）',
      fromX: 725, fromY: 525, toX: 745, toY: 325,
      stand: 'B 短／水下起手位',
      throwType: '站立左鍵直投',
      aimNote: '精準滿燒油桶死點逼出防守者。',
      images: { pos: `${HD}/overpass/molotovs/t/b-barrels/pos.jpg`, aim: `${HD}/overpass/molotovs/t/b-barrels/aim.jpg`, res: `${HD}/overpass/molotovs/t/b-barrels/res.jpg` },
      author: '1080P 實拍圖庫', date: 'CS2'
    }
  ];
})();
