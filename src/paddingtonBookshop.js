import * as THREE from 'three';

const BOOKS_META = [
  {
    id: 'book1',
    title: '《帕丁顿熊 1 · 初到伦敦》立体书',
    spineText: 'PADDINGTON 1',
    coverHex: '#8b1e28',
    borderHex: '#d9a441',
    plaqueHex: 0x8b1e28,
    spreads: [
      {
        name: '第 1 页 · 帕丁顿车站初遇',
        quote: '“Please look after this bear. Thank you.” — 怀揣橘子酱与红色小礼帽，故事从伦敦车站启程。'
      },
      {
        name: '第 2 页 · 温莎花园 32 号',
        quote: '“In London everyone is different, and that means anyone can fit in.” — 薄荷绿门牌 32 号的温暖家庭。'
      },
      {
        name: '第 3 页 · 格鲁伯先生古董店',
        quote: '“Things are rarely what they seem in an antique shop.” — 红白遮阳棚下的手提箱、望远镜与立体书记忆。'
      }
    ]
  },
  {
    id: 'book2',
    title: '《帕丁顿熊 2 · 伦敦奇遇》立体书',
    spineText: 'PADDINGTON 2',
    coverHex: '#183768',
    borderHex: '#e4b756',
    plaqueHex: 0x183768,
    spreads: [
      {
        name: '第 1 页 · 大本钟与威斯敏斯特宫',
        quote: '“If you look for the good in people, you will find it.” — 金色夕阳下矗立泰晤士河畔的大本钟与哥特议会厅。'
      },
      {
        name: '第 2 页 · 伦敦塔桥与泰晤士波光',
        quote: '双塔悬索跨越蔚蓝河水，白色蒸汽邮轮缓缓穿行塔桥，纸页间满载伦敦微风。'
      },
      {
        name: '第 3 页 · 圣保罗大教堂与双层红巴士',
        quote: '巴洛克穹顶、双层红巴士与红色电话亭，一翻页仿佛真走上复古伦敦街头。'
      }
    ]
  },
  {
    id: 'book3',
    title: '《帕丁顿熊 3 · 秘鲁秘境》立体书',
    spineText: 'PADDINGTON 3',
    coverHex: '#1c543c',
    borderHex: '#e6b850',
    plaqueHex: 0x1c543c,
    spreads: [
      {
        name: '第 1 页 · 退休熊之家与橘子园',
        quote: '回到露西阿姨所在的秘鲁温馨庭院，阳光、棕榈叶与满满橘子酱香气扑面而来。'
      },
      {
        name: '第 2 页 · 亚马逊河谷明轮蒸汽船',
        quote: '翠绿雨林峡谷之间，红色明轮吱呀转动着逆流而上，寻找古老的线索。'
      },
      {
        name: '第 3 页 · 黄金国埃尔多拉多神殿',
        quote: '层叠金色印加梯田与太阳祭坛映出瀑布虹光，无论走多远，“家”始终在心底。'
      }
    ]
  }
];

function createPageSpreadTexture(bookMeta, spreadMeta) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 680;
  const ctx = c.getContext('2d');

  // Aged Cream Parchment Base
  ctx.fillStyle = '#f5ecd9';
  ctx.fillRect(0, 0, 1024, 680);

  // Watercolor subtle wash across upper backdrop
  const wash = ctx.createLinearGradient(0, 0, 0, 680);
  wash.addColorStop(0, 'rgba(180, 212, 238, 0.35)');
  wash.addColorStop(0.55, 'rgba(245, 236, 217, 0.15)');
  wash.addColorStop(1, 'rgba(176, 200, 162, 0.32)');
  ctx.fillStyle = wash;
  ctx.fillRect(28, 28, 968, 624);

  // Ornate Theatrical Frame Border (Burgundy/Navy/Emerald + Gold Scrollwork)
  ctx.strokeStyle = bookMeta.coverHex;
  ctx.lineWidth = 34;
  ctx.strokeRect(17, 17, 990, 646);

  ctx.strokeStyle = bookMeta.borderHex;
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 36, 952, 608);

  // Center spine shadow & crease
  const spineGrad = ctx.createLinearGradient(488, 0, 536, 0);
  spineGrad.addColorStop(0, 'rgba(55,34,18,0)');
  spineGrad.addColorStop(0.5, 'rgba(55,34,18,0.28)');
  spineGrad.addColorStop(1, 'rgba(55,34,18,0)');
  ctx.fillStyle = spineGrad;
  ctx.fillRect(488, 0, 48, 680);

  // Corner parchment banner (Story quote box matching Reference Slide 1 & 3)
  ctx.fillStyle = 'rgba(252, 245, 228, 0.92)';
  ctx.strokeStyle = bookMeta.borderHex;
  ctx.lineWidth = 3;
  ctx.fillRect(58, 56, 405, 82);
  ctx.strokeRect(58, 56, 405, 82);

  ctx.fillStyle = '#3b2416';
  ctx.font = 'bold 20px Georgia, "Microsoft YaHei", serif';
  ctx.fillText(spreadMeta.name, 74, 90);
  ctx.font = '14px Georgia, "Microsoft YaHei", serif';
  ctx.fillStyle = '#5c3c28';
  ctx.fillText('POP-UP LONDON · COLLECTOR EDITION', 74, 120);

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

function createBookCoverTexture(book) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const ctx = c.getContext('2d');
  ctx.fillStyle = book.coverHex;
  ctx.fillRect(0, 0, 256, 384);

  ctx.strokeStyle = book.borderHex;
  ctx.lineWidth = 10;
  ctx.strokeRect(14, 14, 228, 356);
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, 208, 336);

  ctx.fillStyle = '#fff3d6';
  ctx.textAlign = 'center';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillText('PADDINGTON', 128, 84);
  ctx.font = 'bold 18px Georgia, serif';
  ctx.fillStyle = book.borderHex;
  ctx.fillText('POP-UP EDITION', 128, 114);

  // Simple cute Paddington silhouette badge
  ctx.fillStyle = '#b92b32';
  ctx.beginPath();
  ctx.ellipse(128, 185, 36, 12, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(106, 152, 44, 34);
  ctx.fillStyle = '#8b5e3c';
  ctx.beginPath();
  ctx.arc(128, 214, 28, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1d4988';
  ctx.fillRect(102, 240, 52, 56);

  ctx.fillStyle = '#fff5de';
  ctx.font = 'bold 18px "Microsoft YaHei", sans-serif';
  ctx.fillText(book.id === 'book1' ? '帕丁顿熊 1' : book.id === 'book2' ? '帕丁顿熊 2' : '帕丁顿熊 3', 128, 332);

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

  // Boots
  [-0.12, 0.12].forEach((bx) => {
    const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.22, 12), redBoot);
    boot.position.set(bx, 0.11, 0.02);
    const toe = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), redBoot);
    toe.scale.set(1, 0.72, 1.35);
    toe.position.set(bx, 0.06, 0.08);
    g.add(boot, toe);
  });

  // Arms
  [-0.29, 0.29].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.24, 6, 10), coat);
    arm.position.set(ax, 0.52, 0.02);
    arm.rotation.z = ax < 0 ? 0.28 : -0.28;
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), fur);
    paw.position.set(ax * 1.12, 0.36, 0.05);
    g.add(arm, paw);
  });

  // Head + Red Bush Hat + Kraft Tag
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

  // Kraft Luggage Tag
  const tag = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.11, 0.015), new THREE.MeshStandardMaterial({ color: 0xdfc496, roughness: 0.9 }));
  tag.position.set(0.16, 0.60, 0.24);
  tag.rotation.z = -0.22;
  g.add(tag);

  g.scale.setScalar(scale);
  return g;
}

export function createPaddingtonBookshop({ haloTexture, clientToNdc, onPlayChime, onShowToast } = {}) {
  const overlay = document.getElementById('bookshop-overlay');
  const closeBtn = document.getElementById('btn-bs-close');
  const backToShelfBtn = document.getElementById('btn-bs-shelf');
  const prevPageBtn = document.getElementById('btn-bs-prev');
  const nextPageBtn = document.getElementById('btn-bs-next');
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

  // Lighting: Warm nostalgic British bookshop chandelier + soft golden window light
  const hemi = new THREE.HemisphereLight(0xffe5bd, 0x2c1910, 1.05);
  const keyLamp = new THREE.PointLight(0xffcf82, 4.8, 22, 1.3);
  keyLamp.position.set(0, 4.4, 2.2);
  const rimCool = new THREE.DirectionalLight(0xaed4ff, 0.85);
  rimCool.position.set(-5.5, 4.0, 2.5);
  bsScene.add(hemi, keyLamp, rimCool);

  // =========================================================================
  // 1. COZY VINTAGE BOOKSHOP INTERIOR & 3 LONG-PRESSABLE PADDINGTON VOLUMES
  // =========================================================================
  const interiorGroup = new THREE.Group();
  bsScene.add(interiorGroup);

  const woodTex = createWoodTexture();
  const floorMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.72 });
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x3b2217, roughness: 0.84 });
  const wainscotMat = new THREE.MeshStandardMaterial({ color: 0x263f34, roughness: 0.65 }); // British Heritage Green!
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

  // Brass pendant lights
  [-1.8, 1.8].forEach((lx) => {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 2.0, 6), brassMat);
    cord.position.set(lx, 5.2, 0.2);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.24, 16, 1, true), brassMat);
    shade.position.set(lx, 4.18, 0.2);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfff0c2 }));
    bulb.position.set(lx, 4.10, 0.2);
    interiorGroup.add(cord, shade, bulb);
  });

  // Grand Wooden Bookcase at Center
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

  // Decorative background books on top/bottom shelves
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

  // Cute Plush Paddington sitting next to the 3 Collector Books on shelf!
  const shelfBear = buildPaddingtonBearFigurine(0.55);
  shelfBear.position.set(-1.92, 2.04, -2.38);
  shelfBear.rotation.y = 0.35;
  interiorGroup.add(shelfBear);

  // Marmalade Jar & Vintage Suitcases on Side Counter
  const desk = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.85, 0.95), walnutMat);
  desk.position.set(2.55, 0.425, 0.35);
  const suitcase = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.42, 0.44), new THREE.MeshStandardMaterial({ color: 0x6f4324, roughness: 0.65 }));
  suitcase.position.set(2.45, 1.06, 0.25);
  const marmJar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.22, 12), new THREE.MeshStandardMaterial({ color: 0xff8c1a, roughness: 0.22 }));
  marmJar.position.set(2.98, 0.96, 0.48);
  interiorGroup.add(desk, suitcase, marmJar);

  // 3 HERO LONG-PRESSABLE PADDINGTON COLLECTOR POP-UP VOLUMES (Eye-level Shelf y=2.04)
  const shelfBookMeshes = [];
  const shelfHitTargets = [];
  BOOKS_META.forEach((book, idx) => {
    const holder = new THREE.Group();
    const xPos = -0.95 + idx * 1.15;
    holder.position.set(xPos, 2.04, -2.36);

    const coverTex = createBookCoverTexture(book);
    const coverMat = new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.42 });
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

    // Gold base stand & warm spotlight halo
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
  // 2. OPEN 3D POP-UP BOOK STAGE (9 DISTINCT PAPER-ENGINEERED DIORAMA SPREADS!)
  // =========================================================================
  const bookStage = new THREE.Group();
  bookStage.visible = false;
  bookStage.position.set(0, 0, 0);
  bsScene.add(bookStage);

  const stageFloor = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 6.0, 0.3, 32), walnutMat);
  stageFloor.position.y = -0.22;
  bookStage.add(stageFloor);

  const popupRoot = new THREE.Group();
  bookStage.add(popupRoot);

  let activeFoldGroup = null;
  let foldProgress = 1;
  let stageBear = null;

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
        grad.addColorStop(0, '#5a9c78');
        grad.addColorStop(1, '#cbe8c6');
      } else {
        grad.addColorStop(0, '#78a5d2');
        grad.addColorStop(0.65, '#c6def2');
        grad.addColorStop(1, '#f4ead7');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Soft scalloped clouds matching Reference Slide 5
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
    // Layered flat paper-cutout fans (looks like real pop-up book craft, NEVER sphere-on-stick!)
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

  function buildDioramaScene(bookId, spreadIdx) {
    const diorama = new THREE.Group();
    const creamStone = makeCardboardMat(0xe8dec6, 0.8);
    const darkSlate = makeCardboardMat(0x2a3340, 0.75);
    const britishRed = makeCardboardMat(0xc4252d, 0.65);
    const thamesBlue = makeCardboardMat(0x4b7496, 0.45);
    const parkGreen = makeCardboardMat(0x4f7d49, 0.85);
    const goldMat = makeCardboardMat(0xe4b852, 0.35);
    const darkWood = makeCardboardMat(0x52311d, 0.8);

    // Illustrated scalloped London / Peru sky backdrop card
    const skyTex = createScallopedSkyTex(bookId === 'book3');
    const skyBackdrop = new THREE.Mesh(
      new THREE.PlaneGeometry(4.48, 1.72),
      new THREE.MeshStandardMaterial({ map: skyTex, roughness: 0.9, side: THREE.DoubleSide })
    );
    skyBackdrop.position.set(0, 0.88, -1.28);
    diorama.add(skyBackdrop);

    if (bookId === 'book1' && spreadIdx === 0) {
      // Spread 1.1: Paddington Station Glass Canopy + Steam Train + Suitcase & Paddington!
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

      const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 1.2, 14), britishRed);
      boiler.rotation.z = Math.PI / 2;
      boiler.position.set(0.4, 0.34, 0.15);
      const cab = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.62, 0.56), britishRed);
      cab.position.set(1.12, 0.38, 0.15);
      const funnel = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.25, 10), darkSlate);
      funnel.position.set(-0.08, 0.62, 0.15);
      diorama.add(boiler, cab, funnel);

      const suit = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.32, 0.32), darkWood);
      suit.position.set(-1.12, 0.16, 0.42);
      diorama.add(suit);
    } else if (bookId === 'book1' && spreadIdx === 1) {
      // Spread 1.2: 32 Windsor Gardens Detailed Georgian Townhouse + Sash Windows + "32" Doorway + Layered Paper Trees!
      const houseTex = createPaperCutoutTex((ctx, w, h) => {
        ctx.fillStyle = '#92c7b8';
        ctx.fillRect(0, 0, w, h);
        // Classic white Georgian stonework trim & cornice
        ctx.fillStyle = '#f6efe0';
        ctx.fillRect(0, 0, w, 18);
        ctx.fillRect(0, 128, w, 10);
        // Multi-pane Georgian Sash Windows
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
        // Iconic Doorway "32"
        ctx.fillStyle = '#faf5ea';
        ctx.fillRect(204, 142, 104, 114);
        ctx.fillStyle = '#1f4f46';
        ctx.fillRect(212, 168, 88, 88);
        ctx.fillStyle = '#f7edd5';
        ctx.font = 'bold 20px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText('32', 256, 162);
        // Red window flower boxes
        [64, 368].forEach((fx) => {
          ctx.fillStyle = '#8b2630';
          ctx.fillRect(fx, 110, 76, 12);
          ctx.fillStyle = '#e84a5f';
          for (let k = 0; k < 5; k++) ctx.fillRect(fx + 6 + k * 14, 102, 8, 8);
        });
      }, 512, 256);

      const house = new THREE.Mesh(
        new THREE.BoxGeometry(2.35, 1.85, 0.85),
        [makeCardboardMat(0x7eb4a5), makeCardboardMat(0x7eb4a5), darkSlate, darkSlate, new THREE.MeshStandardMaterial({ map: houseTex, roughness: 0.72 }), makeCardboardMat(0x7eb4a5)]
      );
      house.position.set(0, 0.925, -0.45);
      const cornice = new THREE.Mesh(new THREE.BoxGeometry(2.50, 0.16, 0.98), darkSlate);
      cornice.position.set(0, 1.90, -0.45);
      diorama.add(house, cornice);

      // Black Wrought Iron Railings + Layered Paper Blossom & Park Trees
      for (let r = -7; r <= 7; r++) {
        if (Math.abs(r) <= 1) continue;
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.42, 6), darkSlate);
        post.position.set(r * 0.15, 0.21, 0.44);
        diorama.add(post);
      }
      const railTop = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.025, 0.025), darkSlate);
      railTop.position.set(-0.68, 0.41, 0.44);
      const railTop2 = railTop.clone();
      railTop2.position.set(0.68, 0.41, 0.44);
      diorama.add(railTop, railTop2);

      diorama.add(buildPaperFoliageTree(-1.55, 0.12, 0xf5a9c0));
      diorama.add(buildPaperFoliageTree(1.52, -0.05, 0x5c9658));
    } else if (bookId === 'book1' && spreadIdx === 2) {
      // Spread 1.3: Mr. Gruber's Crimson Antiques Shop ("GRUBER'S ANTIQUES" Sign + Striped Awning + Vintage Trunks!)
      const shopTex = createPaperCutoutTex((ctx, w, h) => {
        ctx.fillStyle = '#92222c';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#d9a645';
        ctx.fillRect(14, 14, w - 28, 36);
        ctx.fillStyle = '#2d1216';
        ctx.font = 'bold 22px Georgia, serif';
        ctx.textAlign = 'center';
        ctx.fillText("GRUBER'S  ANTIQUES", w / 2, 40);
        // Warm glow display windows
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
      const awning = new THREE.Mesh(
        new THREE.BoxGeometry(2.56, 0.08, 0.58),
        new THREE.MeshStandardMaterial({ map: awningTex, roughness: 0.75 })
      );
      awning.rotation.x = 0.35;
      awning.position.set(0, 1.24, 0.18);
      diorama.add(shop, awning);
      [[0.48, 0.3, 0.36, 0.96, 0.15, 0.42, 0x6e4326], [0.40, 0.24, 0.3, 0.96, 0.42, 0.42, 0x9c6234]].forEach(([w, h, d, x, y, z, col]) => {
        const trunk = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), makeCardboardMat(col));
        trunk.position.set(x, y, z);
        diorama.add(trunk);
      });
    } else if (bookId === 'book2' && spreadIdx === 0) {
      // Spread 2.1: Big Ben + Houses of Parliament Pop-Up (Reference Slide 3!)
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
      diorama.add(palace, bigBen, spire, clock);

      // Curved Embankment Cutout + Lampposts
      const river = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.04, 0.8), thamesBlue);
      river.position.set(0, 0.02, 0.58);
      const bridgeWall = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.22, 0.08), creamStone);
      bridgeWall.position.set(0, 0.11, 0.25);
      diorama.add(river, bridgeWall);
      for (let i = -3; i <= 3; i += 2) {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.42, 8), darkSlate);
        post.position.set(i * 0.45, 0.36, 0.25);
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), goldMat);
        lamp.position.set(i * 0.45, 0.59, 0.25);
        diorama.add(post, lamp);
      }
    } else if (bookId === 'book2' && spreadIdx === 1) {
      // Spread 2.2: Tower Bridge Twin Towers + Ocean Steamer (Reference Slide 5!)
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
      const lowerDeck = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.12, 0.44), makeCardboardMat(0x6494be));
      lowerDeck.position.set(0, 0.42, -0.35);
      diorama.add(highWalk, lowerDeck);

      // 3D Ocean Liner emerging in front!
      const hull = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.35, 1.35), darkSlate);
      hull.position.set(0, 0.22, 0.45);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.9), makeCardboardMat(0xffffff));
      cabin.position.set(0, 0.54, 0.45);
      const smokestack = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.32, 10), britishRed);
      smokestack.position.set(0, 0.84, 0.36);
      diorama.add(hull, cabin, smokestack);
    } else if (bookId === 'book2' && spreadIdx === 2) {
      // Spread 2.3: St. Paul's Cathedral Dome + Red Double-Decker Bus + Phone Box!
      const facade = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.05, 0.8), creamStone);
      facade.position.set(0, 0.53, -0.5);
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.58, 0.56, 20), creamStone);
      drum.position.set(0, 1.34, -0.5);
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.56, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), makeCardboardMat(0x7d98a1));
      dome.position.set(0, 1.60, -0.5);
      [-0.85, 0.85].forEach((tx) => {
        const tw = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.72, 12), creamStone);
        tw.position.set(tx, 1.38, -0.25);
        diorama.add(tw);
      });
      const bus = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.68, 0.42), britishRed);
      bus.position.set(-0.95, 0.36, 0.48);
      const phone = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.56, 0.24), britishRed);
      phone.position.set(1.25, 0.3, 0.48);
      diorama.add(facade, drum, dome, bus, phone);
    } else if (bookId === 'book3' && spreadIdx === 0) {
      // Spread 3.1: Home for Retired Bears in Peru (Terracotta Arches + Palm Trees + Oranges!)
      const villa = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.35, 0.8), makeCardboardMat(0xd9865b));
      villa.position.set(0, 0.68, -0.5);
      const tileRoof = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.16, 0.94), britishRed);
      tileRoof.position.set(0, 1.42, -0.5);
      diorama.add(villa, tileRoof);
      [-1.4, 1.4].forEach((px) => {
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 1.4, 8), darkWood);
        trunk.position.set(px, 0.7, 0.25);
        const crown = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.45, 7), parkGreen);
        crown.position.set(px, 1.48, 0.25);
        diorama.add(trunk, crown);
      });
      const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.26, 12), goldMat);
      basket.position.set(0, 0.13, 0.48);
      diorama.add(basket);
    } else if (bookId === 'book3' && spreadIdx === 1) {
      // Spread 3.2: Amazon Jungle Riverboat + Emerald Cliffs!
      const river = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.05, 1.8), makeCardboardMat(0x286b68));
      river.position.set(0, 0.02, 0.1);
      diorama.add(river);
      [-1.55, 1.55].forEach((cx) => {
        const cliff = new THREE.Mesh(new THREE.ConeGeometry(0.85, 1.8, 6), parkGreen);
        cliff.position.set(cx, 0.9, -0.45);
        diorama.add(cliff);
      });
      const boatHull = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.34, 0.62), makeCardboardMat(0xf5efe2));
      boatHull.position.set(0, 0.22, 0.25);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 0.46), goldMat);
      cabin.position.set(0.08, 0.56, 0.25);
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.44, 12), britishRed);
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(-0.78, 0.36, 0.25);
      diorama.add(boatHull, cabin, wheel);
    } else {
      // Spread 3.3: El Dorado Golden Sun Pyramid & Turquoise Waterfall!
      const step1 = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.42, 1.5), goldMat);
      step1.position.set(0, 0.21, -0.35);
      const step2 = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.44, 1.05), goldMat);
      step2.position.set(0, 0.64, -0.35);
      const step3 = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.46, 0.65), goldMat);
      step3.position.set(0, 1.08, -0.35);
      const sunDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.1, 20), makeCardboardMat(0xffe178));
      sunDisc.rotation.x = Math.PI / 2;
      sunDisc.position.set(0, 1.62, -0.45);
      const waterfall = new THREE.Mesh(new THREE.BoxGeometry(0.45, 1.35, 0.12), thamesBlue);
      waterfall.position.set(1.25, 0.68, 0.1);
      diorama.add(step1, step2, step3, sunDisc, waterfall);
    }

    return diorama;
  }

  function buildOpenPopupSpread(bookIdx, spreadIdx) {
    while (popupRoot.children.length > 0) popupRoot.remove(popupRoot.children[0]);
    const book = BOOKS_META[bookIdx] || BOOKS_META[0];
    const spread = book.spreads[spreadIdx] || book.spreads[0];

    // Ornate Open Hardcover Base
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
    popupRoot.add(pagePlane);

    // Pop-up Hinge Container (pivots from -0.25 -> 0 rad for real folding paper engineering pop!)
    const fold = new THREE.Group();
    fold.position.set(0, 0.06, 0);
    fold.add(buildDioramaScene(book.id, spreadIdx));
    popupRoot.add(fold);

    stageBear = buildPaddingtonBearFigurine(0.46);
    stageBear.position.set(1.88, 0.07, 1.15);
    stageBear.rotation.y = -0.52;
    popupRoot.add(stageBear);

    activeFoldGroup = fold;
    foldProgress = 0;

    if (bookTitleEl) bookTitleEl.textContent = `${book.title} · ${spread.name}`;
    if (spreadQuoteEl) spreadQuoteEl.textContent = spread.quote;
  }

  // =========================================================================
  // 3. STATE, LONG-PRESS SHELF RAYCASTING & POP-UP ORBIT CONTROLS
  // =========================================================================
  let openFlag = false;
  let viewMode = 'shelf'; // 'shelf' | 'book'
  let activeBookIdx = 0;
  let activeSpreadIdx = 0;

  let bookOrbitYaw = 0.22;
  let bookOrbitPitch = 0.48;
  let bookOrbitDist = 6.2;
  let bookDragging = false;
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
    interiorGroup.visible = false;
    shelfBookMeshes.forEach((b) => { b.holder.visible = false; });
    bookStage.visible = true;
    shelfHintEl?.classList.add('hidden');
    popupBarEl?.classList.remove('hidden');
    bookOrbitYaw = 0.18;
    bookOrbitPitch = 0.46;
    bookOrbitDist = 5.9;
    buildOpenPopupSpread(activeBookIdx, activeSpreadIdx);
    onPlayChime?.();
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
    onShowToast?.('📚 欢迎来到梦想书店！长按书架上任意一本《帕丁顿熊 1/2/3》即可翻开伦敦 3D 立体书～', 4600);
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
      // Gentle magical shimmer bob on the 3 Paddington collector volumes
      shelfBookMeshes.forEach((b) => {
        b.holder.position.y = b.baseY + Math.sin(elapsed * 2.1 + b.idx * 1.4) * 0.018;
      });
      shelfBear.rotation.y = 0.35 + Math.sin(elapsed * 1.5) * 0.08;
      bsCamera.position.set(Math.sin(elapsed * 0.35) * 0.18, 2.38, 2.25);
      bsCamera.lookAt(0, 2.18, -2.35);
    } else {
      if (foldProgress < 1 && activeFoldGroup) {
        foldProgress = Math.min(1, foldProgress + stepDt * 1.6);
        const ease = 1 - Math.pow(1 - foldProgress, 3);
        activeFoldGroup.scale.y = Math.max(0.05, ease);
        activeFoldGroup.rotation.x = (1 - ease) * -1.15;
      }
      if (stageBear) {
        stageBear.rotation.y = -0.52 + Math.sin(elapsed * 2.2) * 0.1;
      }
      const hDist = Math.cos(bookOrbitPitch) * bookOrbitDist;
      const vDist = Math.sin(bookOrbitPitch) * bookOrbitDist;
      bsCamera.position.set(Math.sin(bookOrbitYaw) * hDist, Math.max(1.1, vDist + 0.5), Math.cos(bookOrbitYaw) * hDist);
      bsCamera.lookAt(0, 0.65, -0.1);
    }

    renderer.render(bsScene, bsCamera);
  }

  // Event handlers
  closeBtn?.addEventListener('click', close);
  backToShelfBtn?.addEventListener('click', showShelfView);
  prevPageBtn?.addEventListener('click', () => {
    const spreads = BOOKS_META[activeBookIdx].spreads;
    activeSpreadIdx = (activeSpreadIdx - 1 + spreads.length) % spreads.length;
    buildOpenPopupSpread(activeBookIdx, activeSpreadIdx);
    onPlayChime?.();
  });
  nextPageBtn?.addEventListener('click', () => {
    const spreads = BOOKS_META[activeBookIdx].spreads;
    activeSpreadIdx = (activeSpreadIdx + 1) % spreads.length;
    buildOpenPopupSpread(activeBookIdx, activeSpreadIdx);
    onPlayChime?.();
  });

  function onPointerDown(e) {
    if (!openFlag || e.target.closest('button')) return;
    if (viewMode === 'shelf') {
      const ndc = clientToNdc
        ? clientToNdc(e.clientX, e.clientY)
        : { x: (e.clientX / window.innerWidth) * 2 - 1, y: -(e.clientY / window.innerHeight) * 2 + 1 };
      pointerNdc.set(ndc.x, ndc.y);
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

  function onPointerUp() {
    if (lpBookId) {
      cancelBookLongPress();
      onShowToast?.('📖 请【长按】书架上的帕丁顿熊立体书不松手即可翻开哦～', 2200);
    }
    bookDragging = false;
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
