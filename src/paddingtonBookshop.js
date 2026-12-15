import * as THREE from 'three';

const BOOKS_META = [
  {
    id: 'book1',
    title: '《帕丁顿熊 1 · 初到伦敦》电影立体书',
    posterSubtitle: 'LONDON 2014',
    coverHex: '#173852',
    spreadBorderHex: '#8b1e28',
    borderHex: '#e2b14d',
    spreads: [
      {
        name: '第 1 页 · 手绘伦敦旅行地图',
        leftText: '“All the way from Darkest Peru to London!”',
        rightText: '点击右下金色罗盘机关：转动指针开启伦敦大冒险。',
        quote: '从秘鲁出发的手绘伦敦全景折页地图，标记着车站、泰晤士河与温莎花园。',
        gadgetHint: '🧭 罗盘转盘已旋转，为你指向温莎花园 32 号！'
      },
      {
        name: '第 2 页 · 帕丁顿车站与蒸汽列车',
        leftText: '“Please look after this bear. Thank you.”',
        rightText: '“Excuse me, could I have some marmalade?”',
        quote: '帕丁顿站在老式皮箱旁，胸前挂着“请照顾这只熊”纸牌，红皮蒸汽火车正鸣笛进站。',
        gadgetHint: '🚂 拉动发条机关：红色伦敦蒸汽小火车鸣笛驶出站台！'
      },
      {
        name: '第 3 页 · 温莎花园 32 号布朗家',
        leftText: '“In London everyone is different…”',
        rightText: '“…and that means anyone can fit in!”',
        quote: '薄荷绿英伦联排小楼、“32”号金色门牌与樱花纸艺树，拉动机关推开温莎家门。',
        gadgetHint: '🚪 推门机关启动：32 号绿漆大门缓缓敞开欢迎小熊回家！'
      },
      {
        name: '第 4 页 · 格鲁伯先生的古董店',
        leftText: '“An extraordinary pop-up book inside…”',
        rightText: '“Wait until you see the bridges of London!”',
        quote: '红白条纹遮阳棚与 GRUBER’S ANTIQUES 招牌，店内陈列着望远镜、旧皮箱与神秘立体书。',
        gadgetHint: '🔭 古董机关启动：红白遮阳棚掀动，黄铜望远镜转向伦敦塔桥！'
      },
      {
        name: '第 5 页 · 自然历史博物馆大厅',
        leftText: '“Every adventure leaves a trace of wonder.”',
        rightText: '“Follow the clues beneath the golden hall!”',
        quote: '罗马式拱券大厅下悬吊着金色鲸鱼骨架，齿轮机关让旋转台缓缓展露线索。',
        gadgetHint: '🐋 博物馆机关启动：悬空鲸鱼展台缓缓转动揭示徽章线索！'
      },
      {
        name: '第 6 页 · 圣诞夜温莎屋顶烟火',
        leftText: '“We are family, and home is right here.”',
        rightText: '“Happy Christmas, Paddington!”',
        quote: '飘雪伦敦夜空中升起金色烟火与满屋暖光，一家人在壁炉边举起橘子酱吐司。',
        gadgetHint: '🎆 圣诞屋顶机关启动：烟囱冒出暖云，金色礼花在屋顶闪耀！'
      }
    ]
  },
  {
    id: 'book2',
    title: '《帕丁顿熊 2 · 伦敦奇遇》电影立体书',
    posterSubtitle: 'LONDON 2017',
    coverHex: '#8d243b',
    spreadBorderHex: '#183768',
    borderHex: '#e6b858',
    spreads: [
      {
        name: '第 1 页 · 伦敦奇遇复古折页地图',
        leftText: '“Carefully, he opened the first page…”',
        rightText: '“…and London rose right out of the paper!”',
        quote: '红金边框下的手绘泰晤士河与地标插画图，电影同款典藏级立体书由此翻开。',
        gadgetHint: '🗺️ 典藏地图罗盘转动，金色纸艺箭头亮起伦敦巡礼路线！'
      },
      {
        name: '第 2 页 · 格鲁伯古董店的宝藏书',
        leftText: '“This pop-up book is one of a kind!”',
        rightText: '“Look closely at the clues inside…”',
        quote: '朱红门面下小天使托起 GRUBER’S 金匾，书桌上正摆着会发光的伦敦立体书。',
        gadgetHint: '📖 古董店机关触发：书架上的金色宝藏立体书盒缓缓打开发光！'
      },
      {
        name: '第 3 页 · 伦敦塔桥与泰晤士游轮',
        leftText: '“Look!” cried Paddington in delight.',
        rightText: '“There’s Tower Bridge rising above the Thames!”',
        quote: '双塔悬索跨越湛蓝河水，白色远洋邮轮穿过桥洞；点击机关缓缓抬升双叶开合桥面！',
        gadgetHint: '🌉 塔桥机关启动：双叶吊桥高高升起，泰晤士邮轮鸣笛穿过！'
      },
      {
        name: '第 4 页 · 皮卡迪利广场与红巴士',
        leftText: '“Round and round Eros Fountain!”',
        rightText: '“Mind the red double-decker buses!”',
        quote: '多层复古剧院广告牌环绕爱神喷泉，拉动纸艺滑轨让双层红色巴士穿行广场！',
        gadgetHint: '🚌 广场滑轨机关启动：双层伦敦红巴士绕着喷泉欢快驶过！'
      },
      {
        name: '第 5 页 · 圣保罗大教堂鸽群起舞',
        leftText: '“Up to the whispering dome of St Paul’s!”',
        rightText: '“Listen—the golden bells are ringing!”',
        quote: '绿色金框衬托圣保罗青铜穹顶与红色电话亭，敲响机关唤醒绕穹顶飞翔的白鸽！',
        gadgetHint: '🕊️ 教堂钟声机关启动：金色钟鸣响起，成群白鸽绕穹顶盘旋！'
      },
      {
        name: '第 6 页 · 大本钟与威斯敏斯特宫',
        leftText: '“We’ve reached the Houses of Parliament…”',
        rightText: '“…and this is the grandest stop on our tour!”',
        quote: '夕阳金色钟面报时，河岸复古路灯亮起，露西阿姨与帕丁顿在议会前重逢。',
        gadgetHint: '🕰️ 大本钟机关启动：金色钟盘报时旋转，泰晤士河灯亮起！'
      }
    ]
  },
  {
    id: 'book3',
    title: '《帕丁顿熊 3 · 秘鲁秘境》电影立体书',
    posterSubtitle: 'IN PERU 2024',
    coverHex: '#184a36',
    spreadBorderHex: '#1c543c',
    borderHex: '#ebc05a',
    spreads: [
      {
        name: '第 1 页 · 神秘秘鲁热带地图',
        leftText: '“Aunt Lucy needs us back in Darkest Peru!”',
        rightText: '“Pack your hat and plenty of marmalade!”',
        quote: '翡翠绿雨林叶子环抱手绘秘鲁古地图，太阳金罗盘指向亚马逊源头。',
        gadgetHint: '🧭 秘鲁太阳罗盘转动，翡翠雨林航道瞬间点亮！'
      },
      {
        name: '第 2 页 · 退休熊之家橘子园',
        leftText: '“Sunlight and warm orange marmalade!”',
        rightText: '“Shake the branches for sweet Peruvian oranges!”',
        quote: '陶土红拱廊与棕榈树影摇曳，拨动树冠机关落下满篮金黄香甜的橘子！',
        gadgetHint: '🍊 橘园机关启动：橘子树沙沙摇晃，金灿灿的秘鲁橘子滚入篮中！'
      },
      {
        name: '第 3 页 · 亚马逊雨林明轮蒸汽船',
        leftText: '“Full steam ahead down the Amazon!”',
        rightText: '“Hear the crimson paddle wheel turning!”',
        quote: '碧绿峡谷间蒸汽船劈波斩浪，启动机关让船尾红色大明轮呼呼转动前行！',
        gadgetHint: '🚢 雨林明轮机关启动：红明轮飞速搅起水花推船前行！'
      },
      {
        name: '第 4 页 · 云雾藤蔓高空吊桥',
        leftText: '“Careful on the wooden rope bridge!”',
        rightText: '“Hold tight to your red felt hat!”',
        quote: '山谷云海之上横跨木板吊桥与热带兰花，拨动纸带机关令吊桥随风轻摆！',
        gadgetHint: '🌿 藤蔓吊桥机关启动：木桥微微晃动，彩蝶飞过山谷！'
      },
      {
        name: '第 5 页 · 黄金国埃尔多拉多神殿',
        leftText: '“Golden sunbeams of El Dorado!”',
        rightText: '“The true treasure was always each other.”',
        quote: '层叠金色印加梯田从纸心拔地而起，启动太阳机关升起璀璨金日轮盘！',
        gadgetHint: '☀️ 太阳神殿机关启动：黄金日轮与瀑布虹光缓缓升起！'
      },
      {
        name: '第 6 页 · 雨后彩虹归途山谷',
        leftText: '“Wherever you roam, home finds you.”',
        rightText: '“From Peru with marmalade & love.”',
        quote: '七彩纸艺长虹横跨翡翠梯田与小镇航标，合上书页满载温暖回忆。',
        gadgetHint: '🌈 彩虹山谷机关启动：纸艺彩虹绽放金色光晕环绕小熊！'
      }
    ]
  }
];

function createPageSpreadTexture(bookMeta, spreadMeta) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 680;
  const ctx = c.getContext('2d');

  // Aged Vintage Watercolor Parchment Base
  ctx.fillStyle = '#f5ebd6';
  ctx.fillRect(0, 0, 1024, 680);

  const wash = ctx.createLinearGradient(0, 0, 0, 680);
  wash.addColorStop(0, 'rgba(176, 208, 232, 0.32)');
  wash.addColorStop(0.55, 'rgba(245, 235, 214, 0.14)');
  wash.addColorStop(1, 'rgba(168, 196, 158, 0.30)');
  ctx.fillStyle = wash;
  ctx.fillRect(28, 28, 968, 624);

  // Ornate Theatrical Frame Border (Crimson/Navy/Emerald + Gold Scrollwork)
  ctx.strokeStyle = bookMeta.spreadBorderHex;
  ctx.lineWidth = 34;
  ctx.strokeRect(17, 17, 990, 646);

  ctx.strokeStyle = bookMeta.borderHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 36, 952, 608);
  ctx.strokeStyle = 'rgba(226, 177, 77, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(46, 46, 932, 588);

  // Center Spine Shadow
  const spineGrad = ctx.createLinearGradient(488, 0, 536, 0);
  spineGrad.addColorStop(0, 'rgba(55,34,18,0)');
  spineGrad.addColorStop(0.5, 'rgba(55,34,18,0.32)');
  spineGrad.addColorStop(1, 'rgba(55,34,18,0)');
  ctx.fillStyle = spineGrad;
  ctx.fillRect(488, 0, 48, 680);

  // Top Header Chapter Ribbon
  ctx.fillStyle = 'rgba(252, 245, 228, 0.92)';
  ctx.strokeStyle = bookMeta.borderHex;
  ctx.lineWidth = 2.5;
  ctx.fillRect(58, 56, 412, 66);
  ctx.strokeRect(58, 56, 412, 66);
  ctx.fillStyle = '#3b2416';
  ctx.font = 'bold 18px Georgia, "Microsoft YaHei", serif';
  ctx.fillText(spreadMeta.name, 74, 86);
  ctx.font = '12px Georgia, serif';
  ctx.fillStyle = '#70492e';
  ctx.fillText(`POP-UP ${bookMeta.posterSubtitle} · 点左页上一页 / 点右页翻下一页`, 74, 108);

  // Bottom-Left & Bottom-Right Printed Cream-Parchment Story Text Boxes (Reference Screenshot Match!)
  const drawStoryBox = (x, y, text) => {
    ctx.fillStyle = 'rgba(253, 247, 232, 0.95)';
    ctx.strokeStyle = bookMeta.borderHex;
    ctx.lineWidth = 2.5;
    ctx.fillRect(x, y, 404, 62);
    ctx.strokeRect(x, y, 404, 62);
    ctx.fillStyle = '#2d1a10';
    ctx.font = 'italic 15px Georgia, "Microsoft YaHei", serif';
    ctx.fillText(text, x + 14, y + 36, 376);
  };
  drawStoryBox(58, 560, spreadMeta.leftText || '');
  drawStoryBox(562, 560, spreadMeta.rightText || '');

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWoodTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5c3720';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(42,22,10,0.22)' : 'rgba(130,82,46,0.16)';
    ctx.fillRect(0, i * 32, 512, 30);
    ctx.fillStyle = 'rgba(25,12,4,0.35)';
    ctx.fillRect(0, i * 32 + 30, 512, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

/**
 * Movie Poster-Inspired Book Covers for Paddington 1 (2014), Paddington 2 (2017) & Paddington in Peru (2024)!
 */
function createBookCoverTexture(book) {
  const c = document.createElement('canvas');
  c.width = 320;
  c.height = 480;
  const ctx = c.getContext('2d');

  if (book.id === 'book1') {
    // Paddington 1 (2014) Poster: Deep London Cyan-Slate Station Arch + Warm Lamps + Bold Orange/Red Contrast!
    const bg = ctx.createLinearGradient(0, 0, 0, 480);
    bg.addColorStop(0, '#0f2537');
    bg.addColorStop(0.55, '#1c4462');
    bg.addColorStop(1, '#101d2b');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 320, 480);

    // Victorian Station Arch Silhouette + Glowing Lamps
    ctx.strokeStyle = 'rgba(130, 185, 220, 0.38)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(160, 220, 128, Math.PI, 0);
    ctx.stroke();
    [60, 260].forEach((lx) => {
      const g = ctx.createRadialGradient(lx, 175, 2, lx, 175, 42);
      g.addColorStop(0, 'rgba(255, 224, 140, 0.92)');
      g.addColorStop(1, 'rgba(255, 190, 90, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(lx, 175, 42, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (book.id === 'book2') {
    // Paddington 2 (2017) Poster: Warm Pastel Storybook Pink/Gold + Theatre Curtains + Big Ben Silhouette!
    const bg = ctx.createLinearGradient(0, 0, 0, 480);
    bg.addColorStop(0, '#f3b7c8');
    bg.addColorStop(0.45, '#fde4b8');
    bg.addColorStop(1, '#7a1c28');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 320, 480);

    // Big Ben Silhouette behind center
    ctx.fillStyle = 'rgba(92, 68, 56, 0.28)';
    ctx.fillRect(218, 120, 34, 180);
    ctx.beginPath();
    ctx.moveTo(214, 120); ctx.lineTo(235, 76); ctx.lineTo(256, 120); ctx.closePath(); ctx.fill();
    // Parted Crimson Theatre Curtains
    ctx.fillStyle = '#8e1b28';
    ctx.fillRect(0, 0, 36, 480);
    ctx.fillRect(284, 0, 36, 480);
  } else {
    // Paddington 3 (In Peru 2024) Poster: Emerald Jungle Canopy + Golden Sunbeams + Exotic Tropical Leaves!
    const bg = ctx.createLinearGradient(0, 0, 0, 480);
    bg.addColorStop(0, '#123c2c');
    bg.addColorStop(0.5, '#1f6448');
    bg.addColorStop(1, '#0b2419');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 320, 480);

    // Golden Sunbeam behind Paddington
    const sun = ctx.createRadialGradient(160, 210, 12, 160, 210, 140);
    sun.addColorStop(0, 'rgba(255, 224, 118, 0.85)');
    sun.addColorStop(0.6, 'rgba(255, 178, 72, 0.25)');
    sun.addColorStop(1, 'rgba(255, 178, 72, 0)');
    ctx.fillStyle = sun;
    ctx.fillRect(0, 60, 320, 320);

    // Tropical Jungle Fronds Framing Edges
    ctx.fillStyle = '#2d7a4f';
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.ellipse(26, 90 + i * 65, 42, 16, -0.45, 0, Math.PI * 2);
      ctx.ellipse(294, 90 + i * 65, 42, 16, 0.45, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Ornate Collector's Gold Border
  ctx.strokeStyle = book.borderHex;
  ctx.lineWidth = 10;
  ctx.strokeRect(14, 14, 292, 452);
  ctx.lineWidth = 2.5;
  ctx.strokeRect(24, 24, 272, 432);

  // Hero Paddington Portrait Centered on Poster
  ctx.fillStyle = '#8b5e3c';
  ctx.beginPath(); ctx.arc(160, 232, 42, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#c99b72';
  ctx.beginPath(); ctx.ellipse(160, 244, 18, 13, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#181412';
  ctx.beginPath(); ctx.arc(160, 240, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(146, 224, 4.5, 0, Math.PI * 2); ctx.arc(174, 224, 4.5, 0, Math.PI * 2); ctx.fill();
  // Red Bush Hat
  ctx.fillStyle = '#c4242f';
  ctx.beginPath(); ctx.ellipse(160, 198, 52, 14, -0.08, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(130, 158, 60, 40);
  // Blue Duffel Coat + Wooden Toggles + Marmalade Sandwich!
  ctx.fillStyle = '#164284';
  ctx.fillRect(122, 272, 76, 86);
  ctx.fillStyle = '#d9a760';
  ctx.fillRect(146, 292, 28, 6);
  ctx.fillRect(146, 318, 28, 6);
  ctx.fillStyle = '#f5a623';
  ctx.fillRect(172, 304, 24, 20); // Marmalade sandwich!

  // Bold Poster Typography Banner
  ctx.fillStyle = book.id === 'book2' ? '#3d151d' : '#fff5de';
  ctx.textAlign = 'center';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText('PADDINGTON', 160, 74);
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillStyle = book.id === 'book2' ? '#7a1c28' : book.borderHex;
  ctx.fillText(book.id === 'book1' ? 'THE MOVIE · 2014' : book.id === 'book2' ? 'PART 2 · POP-UP' : 'IN PERU · 2024', 160, 102);

  // Bottom Chinese Collector Plaque
  ctx.fillStyle = 'rgba(18, 12, 10, 0.78)';
  ctx.fillRect(42, 386, 236, 46);
  ctx.strokeStyle = book.borderHex;
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 386, 236, 46);
  ctx.fillStyle = '#ffefc8';
  ctx.font = 'bold 17px "Microsoft YaHei", sans-serif';
  ctx.fillText(book.id === 'book1' ? '帕丁顿熊 1 · 初到伦敦' : book.id === 'book2' ? '帕丁顿熊 2 · 伦敦奇遇' : '帕丁顿熊 3 · 秘鲁秘境', 160, 415);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildPaddingtonBearFigurine(scale = 1.0) {
  const g = new THREE.Group();
  const fur = new THREE.MeshStandardMaterial({ color: 0x8e5d3b, roughness: 0.92 });
  const snout = new THREE.MeshStandardMaterial({ color: 0xc2936b, roughness: 0.85 });
  const coat = new THREE.MeshStandardMaterial({ color: 0x164182, roughness: 0.78 });
  const redFelt = new THREE.MeshStandardMaterial({ color: 0xb9262f, roughness: 0.72 });
  const redBoot = new THREE.MeshStandardMaterial({ color: 0xd12c38, roughness: 0.25, metalness: 0.1 });
  const toggleWood = new THREE.MeshStandardMaterial({ color: 0xd4a66a, roughness: 0.5 });
  const darkEye = new THREE.MeshStandardMaterial({ color: 0x151210, roughness: 0.2 });

  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.30, 0.56, 14), coat);
  body.position.y = 0.44;
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.055, 8, 16), coat);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.70;
  g.add(body, collar);

  [0.56, 0.42].forEach((ty) => {
    const tog = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.11, 8), toggleWood);
    tog.rotation.z = Math.PI / 2;
    tog.position.set(0, ty, 0.27);
    g.add(tog);
  });

  [-0.12, 0.12].forEach((bx) => {
    const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.22, 12), redBoot);
    boot.position.set(bx, 0.11, 0.02);
    const toe = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), redBoot);
    toe.scale.set(1, 0.72, 1.35);
    toe.position.set(bx, 0.06, 0.08);
    g.add(boot, toe);
  });

  [-0.29, 0.29].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.24, 6, 10), coat);
    arm.position.set(ax, 0.52, 0.02);
    arm.rotation.z = ax < 0 ? 0.28 : -0.28;
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), fur);
    paw.position.set(ax * 1.12, 0.36, 0.05);
    g.add(arm, paw);
  });

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 14), fur);
  head.position.y = 0.92;
  const muz = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), snout);
  muz.scale.set(1.1, 0.85, 1.15);
  muz.position.set(0, 0.88, 0.21);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), darkEye);
  nose.position.set(0, 0.91, 0.31);
  [-0.09, 0.09].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), darkEye);
    eye.position.set(ex, 0.97, 0.22);
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 8), fur);
    ear.position.set(ex * 2.1, 1.11, 0);
    g.add(eye, ear);
  });

  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 0.035, 18), redFelt);
  brim.position.set(0, 1.10, -0.02);
  brim.rotation.x = -0.14;
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.22, 0.24, 16), redFelt);
  crown.position.set(0, 1.22, -0.03);
  crown.rotation.x = -0.14;
  g.add(head, muz, nose, brim, crown);

  const tag = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.015), new THREE.MeshStandardMaterial({ color: 0xdfc496, roughness: 0.9 }));
  tag.position.set(0.16, 0.60, 0.24);
  tag.rotation.z = -0.22;
  g.add(tag);

  g.scale.setScalar(scale);
  return g;
}

export function createPaddingtonBookshop({ haloTexture, clientToNdc, onPlayChime, onPlayPageFlip, onShowToast } = {}) {
  const overlay = document.getElementById('bookshop-overlay');
  const closeBtn = document.getElementById('btn-bs-close');
  const backToShelfBtn = document.getElementById('btn-bs-shelf');
  const prevPageBtn = document.getElementById('btn-bs-prev');
  const nextPageBtn = document.getElementById('btn-bs-next');
  const gadgetBtn = document.getElementById('btn-bs-gadget');
  const bookTitleEl = document.getElementById('bs-book-title');
  const spreadQuoteEl = document.getElementById('bs-spread-quote');
  const popupBarEl = document.getElementById('bs-popup-bar');
  const shelfHintEl = document.getElementById('bs-shelf-hint');
  const lpRingEl = document.getElementById('bs-lp-ring');
  const lpArcEl = document.getElementById('bs-lp-arc');
  const LP_CIRC = 163.36;

  if (!overlay) {
    return { open: () => {}, close: () => {}, isOpen: () => false, render: () => {}, resize: () => {}, destroy: () => {} };
  }

  const bsScene = new THREE.Scene();
  bsScene.background = new THREE.Color(0x1b110d);
  bsScene.fog = new THREE.FogExp2(0x1b110d, 0.032);

  const bsCamera = new THREE.PerspectiveCamera(44, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 80);

  const hemi = new THREE.HemisphereLight(0xffe5bd, 0x2c1910, 1.05);
  const keyLamp = new THREE.PointLight(0xffcf82, 4.8, 22, 1.3);
  keyLamp.position.set(0, 4.4, 2.2);
  const rimCool = new THREE.DirectionalLight(0xaed4ff, 0.85);
  rimCool.position.set(-5.5, 4.0, 2.5);
  bsScene.add(hemi, keyLamp, rimCool);

  // =========================================================================
  // 1. COZY VINTAGE BOOKSHOP INTERIOR & 3 POSTER-COVER PADDINGTON VOLUMES
  // =========================================================================
  const interiorGroup = new THREE.Group();
  bsScene.add(interiorGroup);

  const woodTex = createWoodTexture();
  const floorMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.72 });
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x3b2217, roughness: 0.84 });
  const wainscotMat = new THREE.MeshStandardMaterial({ color: 0x263f34, roughness: 0.65 });
  const walnutMat = new THREE.MeshStandardMaterial({ color: 0x4f2c1a, roughness: 0.68 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xe6bb5c, roughness: 0.26, metalness: 0.85 });
  const redCarpetMat = new THREE.MeshStandardMaterial({ color: 0x7d1c24, roughness: 0.92 });

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 12), floorMat);
  floor.rotation.x = -Math.PI / 2;
  const rug = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.03, 4.8), redCarpetMat);
  rug.position.set(0, 0.015, 1.6);
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(14, 7.2, 0.3), wallMat);
  backWall.position.set(0, 3.6, -3.2);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 7.2, 12), wallMat);
  leftWall.position.set(-5.5, 3.6, 1.5);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.3, 7.2, 12), wallMat);
  rightWall.position.set(5.5, 3.6, 1.5);
  const wainscot = new THREE.Mesh(new THREE.BoxGeometry(13.6, 1.2, 0.36), wainscotMat);
  wainscot.position.set(0, 0.6, -3.14);
  interiorGroup.add(floor, rug, backWall, leftWall, rightWall, wainscot);

  [-1.8, 1.8].forEach((lx) => {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.0, 6), brassMat);
    cord.position.set(lx, 5.2, 0.2);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.24, 16, 1, true), brassMat);
    shade.position.set(lx, 4.18, 0.2);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff0c2 }));
    bulb.position.set(lx, 4.10, 0.2);
    interiorGroup.add(cord, shade, bulb);
  });

  const bookcase = new THREE.Group();
  bookcase.position.set(0, 0, -2.55);
  const bcBack = new THREE.Mesh(new THREE.BoxGeometry(5.2, 4.4, 0.12), walnutMat);
  bcBack.position.set(0, 2.2, -0.32);
  bookcase.add(bcBack);
  [-2.54, 2.54].forEach((sx) => {
    const side = new THREE.Mesh(new THREE.BoxGeometry(0.16, 4.45, 0.72), walnutMat);
    side.position.set(sx, 2.22, 0);
    bookcase.add(side);
  });
  [0.12, 1.05, 1.98, 2.95, 3.92, 4.42].forEach((sy) => {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(5.22, 0.11, 0.76), walnutMat);
    plank.position.set(0, sy, 0.02);
    bookcase.add(plank);
  });

  const decoColors = [0x8b2832, 0x264b7c, 0x2c6345, 0xb87e2d, 0x5c366e, 0xa8432d];
  [0.18, 1.11, 3.01].forEach((rowY, rIdx) => {
    let bx = -2.28;
    for (let k = 0; k < 22; k++) {
      const bw = 0.14 + ((k * 7 + rIdx * 3) % 4) * 0.025;
      const bh = 0.56 + ((k * 5 + rIdx) % 5) * 0.045;
      const bk = new THREE.Mesh(
        new THREE.BoxGeometry(bw, bh, 0.44),
        new THREE.MeshStandardMaterial({ color: decoColors[(k + rIdx) % decoColors.length], roughness: 0.72 })
      );
      bk.position.set(bx + bw * 0.5, rowY + bh * 0.5, -0.02);
      bookcase.add(bk);
      bx += bw + 0.035;
      if (bx > 2.22) break;
    }
  });
  interiorGroup.add(bookcase);

  const shelfBear = buildPaddingtonBearFigurine(0.55);
  shelfBear.position.set(-1.92, 2.04, -2.38);
  shelfBear.rotation.y = 0.35;
  interiorGroup.add(shelfBear);

  const desk = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.85, 0.95), walnutMat);
  desk.position.set(2.55, 0.425, 0.35);
  const suitcase = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.42, 0.44), new THREE.MeshStandardMaterial({ color: 0x6f4324, roughness: 0.65 }));
  suitcase.position.set(2.45, 1.06, 0.25);
  const marmJar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.22, 12), new THREE.MeshStandardMaterial({ color: 0xff8c1a, roughness: 0.22 }));
  marmJar.position.set(2.98, 0.96, 0.48);
  interiorGroup.add(desk, suitcase, marmJar);

  // 3 HERO POSTER-COVER COLLECTOR VOLUMES ON SHELF
  const shelfBookMeshes = [];
  const shelfHitTargets = [];
  BOOKS_META.forEach((book, idx) => {
    const holder = new THREE.Group();
    const xPos = -0.95 + idx * 1.15;
    holder.position.set(xPos, 2.04, -2.36);

    const coverTex = createBookCoverTexture(book);
    const coverMat = new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.4 });
    const pageMat = new THREE.MeshStandardMaterial({ color: 0xf7eed8, roughness: 0.85 });
    const goldSpineMat = new THREE.MeshStandardMaterial({
      color: 0xf3c65a,
      emissive: 0x6e4a0c,
      emissiveIntensity: 0.45,
      roughness: 0.26,
      metalness: 0.72
    });

    const box = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.78, 0.14), [
      pageMat,
      new THREE.MeshStandardMaterial({ color: book.coverHex, roughness: 0.5 }),
      pageMat,
      pageMat,
      coverMat,
      new THREE.MeshStandardMaterial({ color: book.coverHex, roughness: 0.5 })
    ]);
    box.position.y = 0.39;
    box.rotation.x = -0.14;
    box.userData.bookId = book.id;

    const stand = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.04, 0.26), goldSpineMat);
    stand.position.y = 0.02;
    holder.add(box, stand);

    if (haloTexture) {
      const glow = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: haloTexture, color: 0xffdc88, transparent: true, opacity: 0.42, depthWrite: false })
      );
      glow.scale.set(1.3, 1.3, 1);
      glow.position.set(0, 0.42, 0.16);
      holder.add(glow);
    }

    bsScene.add(holder);
    shelfBookMeshes.push({ holder, box, baseY: 2.04, idx });
    shelfHitTargets.push(box);
  });

  // =========================================================================
  // 2. OPEN 3D POP-UP BOOK STAGE (6 SPREADS x 3 MOVIES + HINGED PAPER FLIP + GADGETS!)
  // =========================================================================
  const bookStage = new THREE.Group();
  bookStage.visible = false;
  bsScene.add(bookStage);

  const stageFloor = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 6.0, 0.3, 32), walnutMat);
  stageFloor.position.y = -0.22;
  bookStage.add(stageFloor);

  const popupRoot = new THREE.Group();
  bookStage.add(popupRoot);

  // Real 3D Hinged Paper Leaf that sweeps across the spine during page turns!
  const flipLeafPivot = new THREE.Group();
  flipLeafPivot.position.set(0, 0.085, 0);
  flipLeafPivot.visible = false;
  const flipLeafMat = new THREE.MeshStandardMaterial({ color: 0xf6ecd6, roughness: 0.8, side: THREE.DoubleSide });
  const flipLeafMesh = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.022, 3.06), flipLeafMat);
  flipLeafMesh.position.set(1.17, 0, 0);
  flipLeafPivot.add(flipLeafMesh);
  bookStage.add(flipLeafPivot);

  let activeFoldGroup = null;
  let foldProgress = 1;
  let stageBear = null;
  let pageBaseHitMesh = null;
  let gadgetHitMeshes = [];
  let activeGadgetAnimator = null;
  let gadgetTargetVal = 0;
  let gadgetCurrentVal = 0;

  let flipAnim = { active: false, dir: 1, progress: 0, targetSpread: 0, swapped: false };

  function makeCardboardMat(hex, roughness = 0.78) {
    return new THREE.MeshStandardMaterial({ color: hex, roughness, side: THREE.DoubleSide });
  }

  function createPaperCutoutTex(drawFn, w = 512, h = 256) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    drawFn(ctx, w, h);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createScallopedSkyTex(isPeru = false) {
    return createPaperCutoutTex((ctx, w, h) => {
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      if (isPeru) {
        grad.addColorStop(0, '#4f966e');
        grad.addColorStop(1, '#cdeac8');
      } else {
        grad.addColorStop(0, '#78a5d2');
        grad.addColorStop(0.65, '#c6def2');
        grad.addColorStop(1, '#f4ead7');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = 'rgba(255, 250, 242, 0.72)';
      for (let i = 0; i < 6; i++) {
        const cx = 48 + i * 86;
        const cy = 54 + (i % 2) * 26;
        ctx.beginPath();
        ctx.arc(cx, cy, 28, 0, Math.PI * 2);
        ctx.arc(cx + 24, cy + 6, 22, 0, Math.PI * 2);
        ctx.arc(cx - 24, cy + 8, 20, 0, Math.PI * 2);
        ctx.fill();
      }
    }, 512, 256);
  }

  function buildPaperFoliageTree(x, z, petalColor = 0xf4a5be) {
    const t = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.82, 0.05), makeCardboardMat(0x52311d));
    trunk.position.y = 0.41;
    t.add(trunk);
    for (let f = 0; f < 3; f++) {
      const fan = new THREE.Mesh(
        new THREE.CylinderGeometry(0.38 - f * 0.07, 0.42 - f * 0.06, 0.04, 14),
        makeCardboardMat(petalColor, 0.85)
      );
      fan.rotation.x = Math.PI / 2;
      fan.rotation.y = (f - 1) * 0.28;
      fan.position.set((f - 1) * 0.10, 0.88 + (f === 1 ? 0.14 : 0.02), (f - 1) * 0.04);
      t.add(fan);
    }
    t.position.set(x, 0, z);
    return t;
  }

  function addPullTabControl(diorama, x = 1.65, z = 0.92) {
    const tabGroup = new THREE.Group();
    tabGroup.position.set(x, 0.08, z);
    const tabMat = new THREE.MeshStandardMaterial({
      color: 0xf4c658,
      emissive: 0x7c4f0a,
      emissiveIntensity: 0.5,
      roughness: 0.3
    });
    const plate = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.26), tabMat);
    plate.userData.gadget = true;
    const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.10, 14), makeCardboardMat(0xb9262f, 0.45));
    knob.position.set(0.18, 0.05, 0);
    knob.userData.gadget = true;
    tabGroup.add(plate, knob);
    diorama.add(tabGroup);
    gadgetHitMeshes.push(plate, knob);
    return tabGroup;
  }

  function buildDioramaScene(bookId, spreadIdx) {
    gadgetHitMeshes = [];
    activeGadgetAnimator = null;
    gadgetTargetVal = 0;
    gadgetCurrentVal = 0;

    const diorama = new THREE.Group();
    const creamStone = makeCardboardMat(0xe8dec6, 0.8);
    const darkSlate = makeCardboardMat(0x2a3340, 0.75);
    const britishRed = makeCardboardMat(0xc4252d, 0.65);
    const thamesBlue = makeCardboardMat(0x4b7496, 0.45);
    const parkGreen = makeCardboardMat(0x4f7d49, 0.85);
    const goldMat = makeCardboardMat(0xe4b852, 0.35);
    const darkWood = makeCardboardMat(0x52311d, 0.8);

    const skyTex = createScallopedSkyTex(bookId === 'book3');
    const skyBackdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(4.48, 1.72),
      new THREE.MeshStandardMaterial({ map: skyTex, roughness: 0.9, side: THREE.DoubleSide })
    );
    skyBackdrop.position.set(0, 0.88, -1.28);
    diorama.add(skyBackdrop);

    const pullTab = addPullTabControl(diorama, 1.68, 0.76);

    // Map / Illustrated Spread Index 0 across all 3 books
    if (spreadIdx === 0) {
      const mapTex = createPaperCutoutTex((ctx, w, h) => {
        ctx.fillStyle = bookId === 'book3' ? '#d8e8c6' : '#dfe8d4';
        ctx.fillRect(0, 0, w, h);
        // Winding River
        ctx.strokeStyle = '#5c8cb5';
        ctx.lineWidth = 34;
        ctx.beginPath();
        ctx.moveTo(0, 175);
        ctx.bezierCurveTo(150, 95, 320, 220, w, 120);
        ctx.stroke();
        // Illustrated landmarks labels
        ctx.fillStyle = '#3b2416';
        ctx.font = 'bold 26px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText(bookId === 'book3' ? 'PERU & AMAZON' : 'LONDON TOWN MAP', w / 2, 48);
        ctx.font = '14px Georgia, serif';
        const labels = bookId === 'book3'
          ? [['LIMA', 110, 120], ['AMAZON', 260, 175], ['EL DORADO', 400, 105]]
          : [['PADDINGTON', 105, 110], ['WINDSOR 32', 165, 200], ['BIG BEN', 295, 155], ['TOWER BRIDGE', 420, 185]];
        labels.forEach(([txt, lx, ly]) => {
          ctx.fillStyle = '#a8222a';
          ctx.beginPath(); ctx.arc(lx, ly - 14, 7, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#2d1a10';
          ctx.fillText(txt, lx, ly + 8);
        });
      }, 512, 256);

      const mapBoard = new THREE.Mesh(
        new THREE.BoxGeometry(3.8, 0.08, 2.0),
        new THREE.MeshStandardMaterial({ map: mapTex, roughness: 0.75 })
      );
      mapBoard.position.set(0, 0.06, -0.05);
      diorama.add(mapBoard);

      // Rotating 3D Compass Rose Mechanism
      const compass = new THREE.Group();
      compass.position.set(-1.15, 0.14, 0.55);
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.44, 0.06, 20), goldMat);
      const needle = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.56, 4), britishRed);
      needle.rotation.x = Math.PI / 2;
      needle.position.y = 0.05;
      compass.add(disc, needle);
      diorama.add(compass);
      activeGadgetAnimator = (val) => {
        needle.rotation.z = -val * Math.PI * 2.5;
        pullTab.position.x = 1.68 + val * 0.28;
      };
      return diorama;
    }

    // BOOK 1 SPREADS (1..5)
    if (bookId === 'book1' && spreadIdx === 1) {
      // Paddington Station + Animated Steam Train Gadget
      const archMat = makeCardboardMat(0x2c4b4e, 0.6);
      for (let a = 0; a < 3; a++) {
        const rib = new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.06, 8, 20, Math.PI), archMat);
        rib.position.set(-0.9 + a * 0.9, 0.05, -0.5);
        diorama.add(rib);
      }
      const canopy = new THREE.Mesh(
        new THREE.CylinderGeometry(1.08, 1.08, 2.3, 18, 1, true, 0, Math.PI),
        new THREE.MeshStandardMaterial({ color: 0xdaf0ff, transparent: true, opacity: 0.42, side: THREE.DoubleSide })
      );
      canopy.rotation.z = Math.PI / 2;
      canopy.position.set(0, 0.05, -0.5);
      diorama.add(canopy);

      const train = new THREE.Group();
      const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.1, 14), britishRed);
      boiler.rotation.z = Math.PI / 2;
      boiler.position.set(0, 0.34, 0);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.6, 0.52), britishRed);
      cab.position.set(0.7, 0.38, 0);
      const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.25, 10), darkSlate);
      funnel.position.set(-0.44, 0.6, 0);
      train.add(boiler, cab, funnel);
      train.position.set(0.35, 0, 0.15);
      diorama.add(train);

      const suit = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.32, 0.32), darkWood);
      suit.position.set(-1.15, 0.16, 0.44);
      diorama.add(suit);
      activeGadgetAnimator = (val) => {
        train.position.x = 0.35 - val * 1.15;
        pullTab.position.x = 1.68 + val * 0.28;
      };
    } else if (bookId === 'book1' && spreadIdx === 2) {
      // 32 Windsor Gardens + Swinging Door Gadget!
      const houseTex = createPaperCutoutTex((ctx, w, h) => {
        ctx.fillStyle = '#92c7b8';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#f6efe0';
        ctx.fillRect(0, 0, w, 18);
        ctx.fillRect(0, 128, w, 10);
        [[64, 38], [216, 38], [368, 38], [64, 152], [368, 152]].forEach(([wx, wy]) => {
          ctx.fillStyle = '#faf5ea';
          ctx.fillRect(wx - 4, wy - 4, 84, 78);
          ctx.fillStyle = '#334e63';
          ctx.fillRect(wx, wy, 76, 70);
          ctx.fillStyle = 'rgba(255, 224, 145, 0.45)';
          ctx.fillRect(wx + 4, wy + 4, 68, 62);
          ctx.fillStyle = '#faf5ea';
          ctx.fillRect(wx + 36, wy, 4, 70);
          ctx.fillRect(wx, wy + 33, 76, 4);
        });
        ctx.fillStyle = '#faf5ea';
        ctx.fillRect(204, 142, 104, 114);
        ctx.fillStyle = '#ffd985';
        ctx.fillRect(212, 168, 88, 88);
        ctx.fillStyle = '#2d1a10';
        ctx.font = 'bold 20px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('32', 256, 162);
      }, 512, 256);

      const house = new THREE.Mesh(
        new THREE.BoxGeometry(2.35, 1.85, 0.85),
        [makeCardboardMat(0x7eb4a5), makeCardboardMat(0x7eb4a5), darkSlate, darkSlate, new THREE.MeshStandardMaterial({ map: houseTex, roughness: 0.72 }), makeCardboardMat(0x7eb4a5)]
      );
      house.position.set(0, 0.925, -0.45);
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(2.50, 0.16, 0.98), darkSlate);
      cornice.position.set(0, 1.90, -0.45);
      diorama.add(house, cornice);

      const doorPivot = new THREE.Group();
      doorPivot.position.set(-0.20, 0.34, -0.01);
      const doorLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.68, 0.04), makeCardboardMat(0x1f4f46));
      doorLeaf.position.set(0.20, 0, 0);
      doorPivot.add(doorLeaf);
      diorama.add(doorPivot);

      for (let r = -7; r <= 7; r++) {
        if (Math.abs(r) <= 1) continue;
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.42, 6), darkSlate);
        post.position.set(r * 0.15, 0.21, 0.44);
        diorama.add(post);
      }
      diorama.add(buildPaperFoliageTree(-1.55, 0.12, 0xf5a9c0));
      diorama.add(buildPaperFoliageTree(1.52, -0.05, 0x5c9658));
      activeGadgetAnimator = (val) => {
        doorPivot.rotation.y = -val * 1.45;
        pullTab.position.x = 1.68 + val * 0.28;
      };
    } else if ((bookId === 'book1' && spreadIdx === 3) || (bookId === 'book2' && spreadIdx === 1)) {
      // Gruber's Antiques Shopfront + Telescope Swing Gadget
      const shopTex = createPaperCutoutTex((ctx, w, h) => {
        ctx.fillStyle = '#92222c';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#d9a645';
        ctx.fillRect(14, 14, w - 28, 36);
        ctx.fillStyle = '#2d1216';
        ctx.font = 'bold 22px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText("GRUBER'S  ANTIQUES", w / 2, 40);
        [[46, 98], [336, 98]].forEach(([wx, wy]) => {
          ctx.fillStyle = '#faf0da';
          ctx.fillRect(wx - 4, wy - 4, 134, 128);
          ctx.fillStyle = '#e8b96a';
          ctx.fillRect(wx, wy, 126, 120);
        });
        ctx.fillStyle = '#4e2618';
        ctx.fillRect(208, 102, 96, 148);
      }, 512, 256);
      const awningTex = createPaperCutoutTex((ctx, w, h) => {
        for (let i = 0; i < 12; i++) {
          ctx.fillStyle = i % 2 === 0 ? '#b9222c' : '#fcf5e6';
          ctx.fillRect((i * w) / 12, 0, w / 12 + 1, h);
        }
      }, 256, 64);
      const shop = new THREE.Mesh(
        new THREE.BoxGeometry(2.5, 1.75, 0.85),
        [britishRed, britishRed, darkSlate, darkSlate, new THREE.MeshStandardMaterial({ map: shopTex, roughness: 0.72 }), britishRed]
      );
      shop.position.set(0, 0.875, -0.4);
      const awning = new THREE.Mesh(new THREE.BoxGeometry(2.56, 0.08, 0.58), new THREE.MeshStandardMaterial({ map: awningTex, roughness: 0.75 }));
      awning.rotation.x = 0.35;
      awning.position.set(0, 1.24, 0.18);
      diorama.add(shop, awning);
      const scope = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.75, 10), goldMat);
      scope.rotation.z = 1.1;
      scope.position.set(-0.92, 0.58, 0.45);
      diorama.add(scope);
      activeGadgetAnimator = (val) => {
        scope.rotation.y = val * 1.25;
        awning.rotation.x = 0.35 - val * 0.25;
        pullTab.position.x = 1.68 + val * 0.28;
      };
    } else if (bookId === 'book1' && spreadIdx === 4) {
      // Natural History Museum Hall + Revolving Golden Whale!
      const hall = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.75, 0.8), creamStone);
      hall.position.set(0, 0.88, -0.55);
      const whalePivot = new THREE.Group();
      whalePivot.position.set(0, 1.2, 0.2);
      const whaleBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.95, 8, 12), goldMat);
      whaleBody.rotation.z = Math.PI / 2;
      whalePivot.add(whaleBody);
      diorama.add(hall, whalePivot);
      activeGadgetAnimator = (val) => {
        whalePivot.rotation.y = val * Math.PI * 1.5;
        pullTab.position.x = 1.68 + val * 0.28;
      };
    } else if (bookId === 'book1' && spreadIdx === 5) {
      // Brown Family Christmas Rooftop + Golden Fireworks Burst!
      const roof = new THREE.Mesh(new THREE.ConeGeometry(1.75, 0.85, 4), darkSlate);
      roof.rotation.y = Math.PI / 4;
      roof.position.set(0, 1.2, -0.35);
      const base = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.85, 1.2), creamStone);
      base.position.set(0, 0.425, -0.35);
      const firework = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), goldMat);
      firework.position.set(-0.6, 1.5, 0.1);
      diorama.add(roof, base, firework);
      activeGadgetAnimator = (val) => {
        firework.position.y = 1.5 + val * 0.65;
        firework.rotation.y = val * 4.0;
        firework.scale.setScalar(1 + val * 0.6);
        pullTab.position.x = 1.68 + val * 0.28;
      };
    } else if (bookId === 'book2' && spreadIdx === 2) {
      // Tower Bridge + Lifting Twin Bascule Bridges & Moving Ocean Liner!
      const thames = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.05, 1.8), thamesBlue);
      thames.position.set(0, 0.02, 0.1);
      diorama.add(thames);
      [-1.05, 1.05].forEach((tx) => {
        const tower = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.75, 0.55), creamStone);
        tower.position.set(tx, 0.88, -0.35);
        const cap = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.55, 4), makeCardboardMat(0x3a648c));
        cap.rotation.y = Math.PI / 4;
        cap.position.set(tx, 2.02, -0.35);
        diorama.add(tower, cap);
      });
      const highWalk = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.16, 0.24), makeCardboardMat(0x5282ad));
      highWalk.position.set(0, 1.56, -0.35);
      diorama.add(highWalk);

      const leafL = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.10, 0.42), makeCardboardMat(0x6494be));
      leafL.position.set(0.425, 0, 0);
      const pivotL = new THREE.Group();
      pivotL.position.set(-0.85, 0.42, -0.35);
      pivotL.add(leafL);
      const leafR = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.10, 0.42), makeCardboardMat(0x6494be));
      leafR.position.set(-0.425, 0, 0);
      const pivotR = new THREE.Group();
      pivotR.position.set(0.85, 0.42, -0.35);
      pivotR.add(leafR);
      diorama.add(pivotL, pivotR);

      const liner = new THREE.Group();
      const hull = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.35, 1.35), darkSlate);
      hull.position.set(0, 0.22, 0);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.9), makeCardboardMat(0xffffff));
      cabin.position.set(0, 0.54, 0);
      const smokestack = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.32, 10), britishRed);
      smokestack.position.set(0, 0.84, -0.1);
      liner.add(hull, cabin, smokestack);
      liner.position.set(0, 0, 0.55);
      diorama.add(liner);

      activeGadgetAnimator = (val) => {
        pivotL.rotation.z = val * 0.72;
        pivotR.rotation.z = -val * 0.72;
        liner.position.z = 0.55 - val * 0.85;
        pullTab.position.x = 1.68 + val * 0.28;
      };
    } else if (bookId === 'book2' && spreadIdx === 3) {
      // Piccadilly Circus + Gliding Red Double-Decker Bus!
      const fountainBase = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.55, 0.24, 16), creamStone);
      fountainBase.position.set(0, 0.12, -0.2);
      const statue = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.75, 10), goldMat);
      statue.position.set(0, 0.62, -0.2);
      diorama.add(fountainBase, statue);
      [-1.35, 1.35].forEach((bx, i) => {
        const b = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.45, 0.55), makeCardboardMat(i === 0 ? 0xd8a864 : 0x8f2836));
        b.position.set(bx, 0.725, -0.68);
        diorama.add(b);
      });
      const bus = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.64, 0.42), britishRed);
      bus.position.set(-0.95, 0.34, 0.48);
      diorama.add(bus);
      activeGadgetAnimator = (val) => {
        bus.position.x = -0.95 + val * 1.95;
        pullTab.position.x = 1.68 + val * 0.28;
      };
    } else if (bookId === 'book2' && spreadIdx === 4) {
      // St. Paul's Cathedral + Fluttering White Pigeons!
      const facade = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.05, 0.8), creamStone);
      facade.position.set(0, 0.53, -0.5);
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.58, 0.56, 20), creamStone);
      drum.position.set(0, 1.34, -0.5);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.56, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), makeCardboardMat(0x7d98a1));
      dome.position.set(0, 1.60, -0.5);
      const phone = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.56, 0.24), britishRed);
      phone.position.set(1.25, 0.3, 0.48);
      const birdPivot = new THREE.Group();
      birdPivot.position.set(0, 1.95, -0.5);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const p = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, 0.1), makeCardboardMat(0xffffff));
        p.position.set(Math.cos(a) * 0.75, 0, Math.sin(a) * 0.75);
        birdPivot.add(p);
      }
      diorama.add(facade, drum, dome, phone, birdPivot);
      activeGadgetAnimator = (val) => {
        birdPivot.rotation.y = val * Math.PI * 2;
        birdPivot.position.y = 1.95 + val * 0.35;
        pullTab.position.x = 1.68 + val * 0.28;
      };
    } else if (bookId === 'book2' && spreadIdx === 5) {
      // Big Ben & Houses of Parliament + River Boat!
      const palace = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.15, 0.6), creamStone);
      palace.position.set(-0.4, 0.58, -0.5);
      const bigBen = new THREE.Mesh(new THREE.BoxGeometry(0.58, 2.15, 0.58), creamStone);
      bigBen.position.set(1.38, 1.08, -0.42);
      const spire = new THREE.Mesh(new THREE.ConeGeometry(0.42, 0.65, 4), darkSlate);
      spire.rotation.y = Math.PI / 4;
      spire.position.set(1.38, 2.46, -0.42);
      const clock = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.62, 16), makeCardboardMat(0xfff5d4));
      clock.rotation.x = Math.PI / 2;
      clock.position.set(1.38, 1.78, -0.42);
      const river = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.04, 0.8), thamesBlue);
      river.position.set(0, 0.02, 0.58);
      const boat = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.22, 0.28), britishRed);
      boat.position.set(-1.2, 0.14, 0.55);
      diorama.add(palace, bigBen, spire, clock, river, boat);
      activeGadgetAnimator = (val) => {
        boat.position.x = -1.2 + val * 2.2;
        clock.rotation.z = val * Math.PI * 2;
        pullTab.position.x = 1.68 + val * 0.28;
      };
    } else if (bookId === 'book3' && spreadIdx === 1) {
      // Peru Retired Bears Villa + Shaking Orange Tree!
      const villa = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.35, 0.8), makeCardboardMat(0xd9865b));
      villa.position.set(0, 0.68, -0.5);
      const tileRoof = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.16, 0.94), britishRed);
      tileRoof.position.set(0, 1.42, -0.5);
      const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.26, 12), goldMat);
      basket.position.set(0, 0.13, 0.48);
      const treeL = buildPaperFoliageTree(-1.35, 0.25, 0x4f7d49);
      const treeR = buildPaperFoliageTree(1.35, 0.25, 0x4f7d49);
      const orange = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), makeCardboardMat(0xff8c1a));
      orange.position.set(0, 0.26, 0.48);
      diorama.add(villa, tileRoof, basket, treeL, treeR, orange);
      activeGadgetAnimator = (val) => {
        treeL.rotation.z = Math.sin(val * Math.PI * 4) * 0.12;
        treeR.rotation.z = -Math.sin(val * Math.PI * 4) * 0.12;
        orange.position.y = 0.26 + val * 0.35;
        pullTab.position.x = 1.68 + val * 0.28;
      };
    } else if (bookId === 'book3' && spreadIdx === 2) {
      // Amazon Riverboat + Spinning Red Paddle Wheel!
      const river = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.05, 1.8), makeCardboardMat(0x286b68));
      river.position.set(0, 0.02, 0.1);
      diorama.add(river);
      [-1.55, 1.55].forEach((cx) => {
        const cliff = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.8, 6), parkGreen);
        cliff.position.set(cx, 0.9, -0.45);
        diorama.add(cliff);
      });
      const boat = new THREE.Group();
      const boatHull = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.34, 0.62), makeCardboardMat(0xf5efe2));
      boatHull.position.set(0, 0.22, 0);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 0.46), goldMat);
      cabin.position.set(0.08, 0.56, 0);
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.44, 12), britishRed);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(-0.78, 0.36, 0);
      boat.add(boatHull, cabin, wheel);
      boat.position.set(-0.4, 0, 0.25);
      diorama.add(boat);
      activeGadgetAnimator = (val) => {
        boat.position.x = -0.4 + val * 0.95;
        wheel.rotation.z = val * Math.PI * 4;
        pullTab.position.x = 1.68 + val * 0.28;
      };
    } else if (bookId === 'book3' && spreadIdx === 3) {
      // Misty Jungle Rope Bridge!
      const cliffL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.3, 1.1), parkGreen);
      cliffL.position.set(-1.45, 0.65, -0.2);
      const cliffR = cliffL.clone();
      cliffR.position.set(1.45, 0.65, -0.2);
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.08, 0.5), darkWood);
      bridge.position.set(0, 0.85, -0.1);
      diorama.add(cliffL, cliffR, bridge);
      activeGadgetAnimator = (val) => {
        bridge.rotation.z = Math.sin(val * Math.PI * 3) * 0.14;
        pullTab.position.x = 1.68 + val * 0.28;
      };
    } else if (bookId === 'book3' && spreadIdx === 4) {
      // El Dorado Golden Sun Temple!
      const step1 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.42, 1.5), goldMat);
      step1.position.set(0, 0.21, -0.35);
      const step2 = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.44, 1.05), goldMat);
      step2.position.set(0, 0.64, -0.35);
      const step3 = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.46, 0.65), goldMat);
      step3.position.set(0, 1.08, -0.35);
      const sunDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.1, 20), makeCardboardMat(0xffe178));
      sunDisc.rotation.x = Math.PI / 2;
      sunDisc.position.set(0, 1.48, -0.45);
      const waterfall = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.35, 0.12), thamesBlue);
      waterfall.position.set(1.25, 0.68, 0.1);
      diorama.add(step1, step2, step3, sunDisc, waterfall);
      activeGadgetAnimator = (val) => {
        sunDisc.position.y = 1.48 + val * 0.45;
        sunDisc.rotation.y = val * Math.PI;
        pullTab.position.x = 1.68 + val * 0.28;
      };
    } else {
      // Book 3 Spread 5: Homeward Rainbow Valley!
      const rainbow = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.14, 10, 28, Math.PI), goldMat);
      rainbow.position.set(0, 0.15, -0.45);
      const archInner = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.12, 10, 28, Math.PI), makeCardboardMat(0xe87fa0));
      archInner.position.set(0, 0.15, -0.42);
      diorama.add(rainbow, archInner, buildPaperFoliageTree(-1.3, 0.2, 0x5c9658), buildPaperFoliageTree(1.3, 0.2, 0xf5a9c0));
      activeGadgetAnimator = (val) => {
        rainbow.scale.setScalar(1 + val * 0.12);
        archInner.scale.setScalar(1 + val * 0.12);
        pullTab.position.x = 1.68 + val * 0.28;
      };
    }

    return diorama;
  }

  function buildOpenPopupSpread(bookIdx, spreadIdx) {
    while (popupRoot.children.length > 0) popupRoot.remove(popupRoot.children[0]);
    const book = BOOKS_META[bookIdx] || BOOKS_META[0];
    const spread = book.spreads[spreadIdx] || book.spreads[0];

    const spreadTex = createPageSpreadTexture(book, spread);
    const pagePlane = new THREE.Mesh(
      new THREE.BoxGeometry(4.75, 0.08, 3.15),
      [
        new THREE.MeshStandardMaterial({ color: book.coverHex }),
        new THREE.MeshStandardMaterial({ color: book.coverHex }),
        new THREE.MeshStandardMaterial({ map: spreadTex, roughness: 0.72 }),
        new THREE.MeshStandardMaterial({ color: book.coverHex }),
        new THREE.MeshStandardMaterial({ color: book.coverHex }),
        new THREE.MeshStandardMaterial({ color: book.coverHex })
      ]
    );
    pagePlane.position.y = 0.02;
    pageBaseHitMesh = pagePlane;
    popupRoot.add(pagePlane);

    const fold = new THREE.Group();
    fold.position.set(0, 0.06, 0);
    fold.add(buildDioramaScene(book.id, spreadIdx));
    popupRoot.add(fold);

    stageBear = buildPaddingtonBearFigurine(0.46);
    stageBear.position.set(2.05, 0.07, 1.18);
    stageBear.rotation.y = -0.58;
    popupRoot.add(stageBear);

    activeFoldGroup = fold;
    foldProgress = 0;

    if (bookTitleEl) bookTitleEl.textContent = `${book.title} · ${spread.name}`;
    if (spreadQuoteEl) spreadQuoteEl.textContent = spread.quote;
  }

  function triggerPageGadget() {
    if (viewMode !== 'book' || !activeGadgetAnimator) return;
    gadgetTargetVal = gadgetTargetVal > 0.5 ? 0 : 1;
    const book = BOOKS_META[activeBookIdx];
    const spread = book?.spreads[activeSpreadIdx];
    onPlayChime?.();
    if (spread?.gadgetHint) onShowToast?.(spread.gadgetHint, 2800);
  }

  function turnPage(dir) {
    if (viewMode !== 'book' || flipAnim.active) return;
    const spreads = BOOKS_META[activeBookIdx].spreads;
    const nextIdx = (activeSpreadIdx + dir + spreads.length) % spreads.length;
    onPlayPageFlip?.();
    flipAnim = { active: true, dir, progress: 0, targetSpread: nextIdx, swapped: false };
    flipLeafPivot.visible = true;
    flipLeafPivot.rotation.z = dir > 0 ? 0.02 : Math.PI - 0.02;
  }

  // =========================================================================
  // 3. STATE, LONG-PRESS SHELF RAYCASTING & POP-UP PAGE TURN CONTROLS
  // =========================================================================
  let openFlag = false;
  let viewMode = 'shelf';
  let activeBookIdx = 0;
  let activeSpreadIdx = 0;

  let bookOrbitYaw = 0.16;
  let bookOrbitPitch = 0.48;
  let bookOrbitDist = 6.0;
  let bookDragging = false;
  let ptrDownPos = { x: 0, y: 0 };
  let lastPtr = { x: 0, y: 0 };

  let lpBookId = null;
  let lpStartTs = 0;
  let lpRaf = 0;
  let lpStartPos = { x: 0, y: 0 };
  const LP_HOLD_MS = 650;

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  function cancelBookLongPress() {
    if (lpRaf) cancelAnimationFrame(lpRaf);
    lpRaf = 0;
    lpBookId = null;
    if (lpRingEl) lpRingEl.classList.add('hidden');
    if (lpArcEl) lpArcEl.style.strokeDashoffset = `${LP_CIRC}`;
  }

  function showShelfView() {
    viewMode = 'shelf';
    flipAnim.active = false;
    flipLeafPivot.visible = false;
    interiorGroup.visible = true;
    shelfBookMeshes.forEach((b) => { b.holder.visible = true; });
    bookStage.visible = false;
    popupBarEl?.classList.add('hidden');
    shelfHintEl?.classList.remove('hidden');
    bsCamera.position.set(0, 2.38, 2.25);
    bsCamera.lookAt(0, 2.15, -2.35);
  }

  function openPopupBook(bookId, spreadIdx = 0) {
    const bIdx = Math.max(0, BOOKS_META.findIndex((b) => b.id === bookId));
    activeBookIdx = bIdx;
    activeSpreadIdx = spreadIdx;
    viewMode = 'book';
    flipAnim.active = false;
    flipLeafPivot.visible = false;
    interiorGroup.visible = false;
    shelfBookMeshes.forEach((b) => { b.holder.visible = false; });
    bookStage.visible = true;
    shelfHintEl?.classList.add('hidden');
    popupBarEl?.classList.remove('hidden');
    bookOrbitYaw = 0.16;
    bookOrbitPitch = 0.48;
    bookOrbitDist = 6.0;
    buildOpenPopupSpread(activeBookIdx, activeSpreadIdx);
    onPlayPageFlip?.();
  }

  function open() {
    if (openFlag) return;
    openFlag = true;
    document.body.classList.add('subworld-active');
    overlay.hidden = false;
    overlay.classList.add('is-open');
    resize();
    showShelfView();
    onPlayChime?.();
    onShowToast?.('📚 欢迎来到梦想书店！长按书架上《帕丁顿熊 1/2/3》海报精装书翻开立体书（点右页翻下页，点左页回上页）！', 4800);
  }

  function close() {
    if (!openFlag) return;
    openFlag = false;
    cancelBookLongPress();
    bookDragging = false;
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    document.body.classList.remove('subworld-active');
  }

  function resize() {
    bsCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    bsCamera.updateProjectionMatrix();
  }

  function render(renderer, dt, elapsed) {
    if (!openFlag) return;
    const stepDt = Math.min(dt || 0.016, 0.05);

    if (viewMode === 'shelf') {
      shelfBookMeshes.forEach((b) => {
        b.holder.position.y = b.baseY + Math.sin(elapsed * 2.1 + b.idx * 1.4) * 0.018;
      });
      shelfBear.rotation.y = 0.35 + Math.sin(elapsed * 1.5) * 0.08;
      bsCamera.position.set(Math.sin(elapsed * 0.35) * 0.18, 2.38, 2.25);
      bsCamera.lookAt(0, 2.18, -2.35);
    } else {
      if (flipAnim.active) {
        flipAnim.progress = Math.min(1, flipAnim.progress + stepDt * 2.2);
        const t = flipAnim.progress;
        const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        flipLeafPivot.rotation.z = flipAnim.dir > 0 ? ease * Math.PI : (1 - ease) * Math.PI;
        if (!flipAnim.swapped && t >= 0.52) {
          flipAnim.swapped = true;
          activeSpreadIdx = flipAnim.targetSpread;
          buildOpenPopupSpread(activeBookIdx, activeSpreadIdx);
        }
        if (t >= 1) {
          flipAnim.active = false;
          flipLeafPivot.visible = false;
        }
      }

      if (foldProgress < 1 && activeFoldGroup) {
        foldProgress = Math.min(1, foldProgress + stepDt * 1.85);
        const ease = 1 - Math.pow(1 - foldProgress, 3);
        activeFoldGroup.scale.y = Math.max(0.05, ease);
        activeFoldGroup.rotation.x = (1 - ease) * -1.15;
      }

      if (activeGadgetAnimator) {
        gadgetCurrentVal = THREE.MathUtils.lerp(gadgetCurrentVal, gadgetTargetVal, Math.min(1, stepDt * 7.5));
        activeGadgetAnimator(gadgetCurrentVal);
      }

      if (stageBear) {
        stageBear.rotation.y = -0.58 + Math.sin(elapsed * 2.2) * 0.1;
      }
      const hDist = Math.cos(bookOrbitPitch) * bookOrbitDist;
      const vDist = Math.sin(bookOrbitPitch) * bookOrbitDist;
      bsCamera.position.set(Math.sin(bookOrbitYaw) * hDist, Math.max(1.1, vDist + 0.5), Math.cos(bookOrbitYaw) * hDist);
      bsCamera.lookAt(0, 0.65, -0.1);
    }

    renderer.render(bsScene, bsCamera);
  }

  closeBtn?.addEventListener('click', close);
  backToShelfBtn?.addEventListener('click', showShelfView);
  prevPageBtn?.addEventListener('click', () => turnPage(-1));
  nextPageBtn?.addEventListener('click', () => turnPage(1));
  gadgetBtn?.addEventListener('click', triggerPageGadget);

  function getNdcCoords(clientX, clientY) {
    if (clientToNdc) return clientToNdc(clientX, clientY);
    return { x: (clientX / window.innerWidth) * 2 - 1, y: -(clientY / window.innerHeight) * 2 + 1 };
  }

  function onPointerDown(e) {
    if (!openFlag || e.target.closest('button')) return;
    const ndc = getNdcCoords(e.clientX, e.clientY);
    pointerNdc.set(ndc.x, ndc.y);

    if (viewMode === 'shelf') {
      raycaster.setFromCamera(pointerNdc, bsCamera);
      const hits = raycaster.intersectObjects(shelfHitTargets, false);
      if (hits.length > 0 && hits[0].object.userData.bookId) {
        const hitBookId = hits[0].object.userData.bookId;
        cancelBookLongPress();
        lpBookId = hitBookId;
        lpStartTs = performance.now();
        lpStartPos = { x: e.clientX, y: e.clientY };
        if (lpRingEl) {
          lpRingEl.style.left = `${e.clientX}px`;
          lpRingEl.style.top = `${e.clientY}px`;
          lpRingEl.classList.remove('hidden');
        }
        const tick = () => {
          if (!lpBookId) return;
          const frac = Math.min(1, (performance.now() - lpStartTs) / LP_HOLD_MS);
          if (lpArcEl) lpArcEl.style.strokeDashoffset = `${LP_CIRC * (1 - frac)}`;
          if (frac >= 1) {
            const chosen = lpBookId;
            cancelBookLongPress();
            openPopupBook(chosen, 0);
            return;
          }
          lpRaf = requestAnimationFrame(tick);
        };
        lpRaf = requestAnimationFrame(tick);
      }
    } else if (viewMode === 'book') {
      bookDragging = true;
      ptrDownPos = { x: e.clientX, y: e.clientY };
      lastPtr = { x: e.clientX, y: e.clientY };
    }
  }

  function onPointerMove(e) {
    if (!openFlag) return;
    if (lpBookId && Math.hypot(e.clientX - lpStartPos.x, e.clientY - lpStartPos.y) > 16) {
      cancelBookLongPress();
    }
    if (viewMode === 'book' && bookDragging) {
      const dx = e.clientX - lastPtr.x;
      const dy = e.clientY - lastPtr.y;
      lastPtr = { x: e.clientX, y: e.clientY };
      bookOrbitYaw -= dx * 0.007;
      bookOrbitPitch = THREE.MathUtils.clamp(bookOrbitPitch + dy * 0.006, 0.18, 1.25);
    }
  }

  function onPointerUp(e) {
    if (!openFlag) return;
    if (lpBookId) {
      cancelBookLongPress();
      onShowToast?.('📖 请【长按】书架上的帕丁顿熊立体书不松手即可翻开哦～', 2200);
    }
    if (viewMode === 'book' && bookDragging) {
      bookDragging = false;
      const moveDist = Math.hypot(e.clientX - ptrDownPos.x, e.clientY - ptrDownPos.y);
      if (moveDist < 8 && !e.target.closest('button')) {
        const ndc = getNdcCoords(e.clientX, e.clientY);
        pointerNdc.set(ndc.x, ndc.y);
        raycaster.setFromCamera(pointerNdc, bsCamera);

        // Priority 1: Clicking a 3D paper pull-tab gadget triggers its mechanism!
        if (gadgetHitMeshes.length > 0 && raycaster.intersectObjects(gadgetHitMeshes, false).length > 0) {
          triggerPageGadget();
          return;
        }
        // Priority 2: Clicking RIGHT page flips forward, clicking LEFT page flips backward!
        if (pageBaseHitMesh) {
          const pageHits = raycaster.intersectObject(pageBaseHitMesh, false);
          if (pageHits.length > 0) {
            const localX = pageHits[0].point.x;
            if (localX > 0.18) turnPage(1);
            else if (localX < -0.18) turnPage(-1);
          }
        }
      }
    }
  }

  function onWheel(e) {
    if (!openFlag || viewMode !== 'book') return;
    bookOrbitDist = THREE.MathUtils.clamp(bookOrbitDist + e.deltaY * 0.005, 3.6, 9.2);
  }

  function onKeyDown(e) {
    if (!openFlag) return;
    if (e.code === 'Escape') {
      e.preventDefault();
      if (viewMode === 'book') showShelfView();
      else close();
    } else if (viewMode === 'book' && e.code === 'ArrowRight') {
      turnPage(1);
    } else if (viewMode === 'book' && e.code === 'ArrowLeft') {
      turnPage(-1);
    }
  }

  window.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('wheel', onWheel, { passive: true });
  window.addEventListener('keydown', onKeyDown);

  return {
    open,
    close,
    isOpen: () => openFlag,
    render,
    resize,
    destroy: () => {
      close();
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    }
  };
}
