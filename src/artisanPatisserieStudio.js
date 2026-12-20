import * as THREE from 'three';

const CREATIONS_KEY = 'christmas_town_artisan_creations_v1';

export const CREAM_COLORS = [
  { id: 'vanilla',    label: '香草白',   hex: 0xfff8ea },
  { id: 'strawberry', label: '草莓淡粉', hex: 0xffb3c6 },
  { id: 'rose',       label: '玫瑰粉红', hex: 0xf47c9c },
  { id: 'matcha',     label: '宇治抹茶', hex: 0x8ec474 },
  { id: 'pistachio',  label: '开心果绿', hex: 0xb8df9e },
  { id: 'lavender',   label: '薰衣草紫', hex: 0xd5b4f0 },
  { id: 'seasalt',    label: '海盐蓝',   hex: 0xa2d6f8 },
  { id: 'chocolate',  label: '浓巧棕',   hex: 0x78462e }
];

export const DECORATION_TOOLS = [
  { id: 'creamSwirl', label: '挤奶油花', emoji: '🧁', usesColor: true },
  { id: 'gelatoPetal', label: '抹花瓣',   emoji: '🌸', usesColor: true },
  { id: 'strawberry', label: '鲜草莓',   emoji: '🍓' },
  { id: 'rose',       label: '玫瑰花',   emoji: '🌹' },
  { id: 'blueberry',  label: '蓝莓',     emoji: '🫐' },
  { id: 'macaron',    label: '马卡龙',   emoji: '🎀', usesColor: true },
  { id: 'goldLeaf',   label: '食用金箔', emoji: '✨' },
  { id: 'chocoRoll',  label: '巧克力卷', emoji: '🍫' },
  { id: 'mint',       label: '薄荷叶',   emoji: '🌿' },
  { id: 'pearl',      label: '金色糖珠', emoji: '⭐' },
  { id: 'gingerbread', label: '小姜饼人', emoji: '🍪' }
];

export const ARTISAN_VENUES = {
  patisserie: {
    key: 'patisserie',
    tabLabel: '🎀 巴黎甜品',
    title: "Mendl's & 巴黎 Pierre Hermé / Ladurée 甜品殿堂",
    wallHex: 0xf3d4da,
    accentHex: 0xd8a64c,
    floorHex: 0xe6d4c8,
    bgHex: 0x2b1b22,
    defaultHouse: '布达佩斯大饭店',
    recipes: [
      { id: 'courtesan', name: "Mendl's 修女泡芙塔", emoji: '🎀', mode: 'bake', desc: '三层法式泡芙塔：进烤箱金黄膨胀 + 彩霜裙边 + 逐件裱花', shape: 'courtesan' },
      { id: 'ispahan', name: 'Pierre Hermé 伊斯法罕', emoji: '🌹', mode: 'bake', desc: '玫瑰荔枝覆盆子巨型马卡龙：观察蛋白壳裙边烘烤成型', shape: 'ispahan' },
      { id: 'saintHonore', name: 'Ladurée 圣多诺黑塔', emoji: '👑', mode: 'bake', desc: '酥皮底座 + 焦糖小泡芙冠 + 挤出香草奶油花瓣', shape: 'saintHonore' }
    ]
  },
  teasalon: {
    key: 'teasalon',
    tabLabel: '🫖 英式下午茶',
    title: "Fortnum & Mason / Claridge's 皇家下午茶沙龙",
    wallHex: 0x99d1c9,
    accentHex: 0xc89e48,
    floorHex: 0xede5d8,
    bgHex: 0x152828,
    defaultHouse: '白色玻璃穹顶花园凉亭',
    recipes: [
      { id: 'scones', name: 'F&M 皇家奶油司康', emoji: '🧈', mode: 'bake', desc: '高挑酥松英式司康，烘烤上色后逐勺抹上凝脂奶油', shape: 'scones' },
      { id: 'victoriaSponge', name: 'Claridge 维多利亚蛋糕', emoji: '🎂', mode: 'bake', desc: '双层金黄海绵胚，自由选色奶油夹心与鲜草莓装饰', shape: 'victoriaSponge' },
      { id: 'cannele', name: '波尔多焦糖可露丽', emoji: '🍮', mode: 'bake', desc: '铜模棱纹烘焙至焦糖琥珀光泽，点缀金箔与玫瑰', shape: 'cannele' }
    ]
  },
  coffee: {
    key: 'coffee',
    tabLabel: '☕ 精品咖啡',
    title: 'Blue Bottle / % Arabica 精品咖啡吧',
    wallHex: 0xeadfce,
    accentHex: 0x6f4a2e,
    floorHex: 0xc8b8a4,
    bgHex: 0x221912,
    defaultHouse: '魔法咖啡馆',
    recipes: [
      { id: 'cloudLatte', name: '海盐焦糖云朵拿铁', emoji: '☁️', mode: 'coffee', desc: '现萃浓缩液 + 打发彩色云朵奶盖 + 手工撒点缀', shape: 'cup' },
      { id: 'matchaLatte', name: '宇治抹茶厚乳拿铁', emoji: '🍵', mode: 'coffee', desc: '萃出香醇厚乳基底 + 丝绒奶泡拉花装饰', shape: 'cup' },
      { id: 'einspanner', name: '维也纳圣诞雪顶摩卡', emoji: '❄️', mode: 'coffee', desc: '浓郁摩卡 + 高耸打发奶油雪峰 + 姜饼人装饰', shape: 'mug' }
    ]
  },
  gelato: {
    key: 'gelato',
    tabLabel: '🍦 意式花瓣冰',
    title: 'Amorino / Venchi 意式玫瑰花瓣冰淇淋坊',
    wallHex: 0xf6ebd8,
    accentHex: 0xba8836,
    floorHex: 0xdccbb4,
    bgHex: 0x281e15,
    defaultHouse: '巴洛克宫廷公馆',
    recipes: [
      { id: 'amorinoRose', name: 'Amorino 多色玫瑰甜筒', emoji: '🌹', mode: 'gelato', desc: '意式冷缸凝冻后，亲手一瓣一瓣抹上多色冰淇淋花瓣！', shape: 'cone' },
      { id: 'venchiSundae', name: 'Venchi 开心果圣代杯', emoji: '🍨', mode: 'gelato', desc: '水晶郁金香杯 + 意式凝冻冰淇淋 + 逐件放脆卷与果粒', shape: 'sundae' }
    ]
  }
};

function loadCreations() {
  try {
    const raw = localStorage.getItem(CREATIONS_KEY);
    const arr = raw ? JSON.parse(raw) : [];
    return Array.isArray(arr) ? arr : [];
  } catch (_) {
    return [];
  }
}

function saveCreation(entry) {
  const list = loadCreations();
  list.unshift(entry);
  try {
    localStorage.setItem(CREATIONS_KEY, JSON.stringify(list.slice(0, 24)));
  } catch (_) {}
  return list;
}

export function createArtisanPatisserieStudio({ clientToNdc, onPlayChime, onShowToast, onOpenDecorator } = {}) {
  const overlay = document.getElementById('artisan-overlay');
  if (!overlay) {
    return {
      open: () => {},
      close: () => {},
      isOpen: () => false,
      resize: () => {},
      render: () => {},
      getState: () => null
    };
  }

  // DOM References
  const titleEl = document.getElementById('art-venue-title');
  const venueBtns = Array.from(document.querySelectorAll('.art-venue-btn'));
  const stageBtns = Array.from(document.querySelectorAll('.art-stage-pill'));
  const btnDecorateHouse = document.getElementById('btn-art-decorate-house');
  const btnClose = document.getElementById('btn-art-close');
  const recipeGrid = document.getElementById('art-recipes');
  const creamSwatchGrid = document.getElementById('art-cream-swatches');
  const stageBody = document.getElementById('art-stage-body');
  const collectionCountEl = document.getElementById('art-collection-count');

  // State
  let openFlag = false;
  let venueKey = 'patisserie';
  let activeHouseKeyword = ARTISAN_VENUES.patisserie.defaultHouse;
  let activeRecipe = ARTISAN_VENUES.patisserie.recipes[0];
  let stage = 'mix'; // 'mix' | 'bake' | 'decorate' | 'showcase'
  let creamColorHex = CREAM_COLORS[1].hex; // Default charming strawberry pink!
  let mixProgress = 0; // 0 .. 100
  let isMixing = false;
  let bakeTempC = 185; // 170 | 185 | 205
  let bakeRunning = false;
  let bakeProgress = 0; // 0 .. 1.0 (0.55..0.82 Golden Sweet Spot!)
  let bakeLockedColor = new THREE.Color(0xc77b2a);
  let bakeRatingText = '尚未烘烤';
  let activeDecoTool = 'creamSwirl';
  let decoCount = 0;
  let decoUndoList = [];
  let turntableSpin = 0;
  let draggingTurn = false;
  let lastPtrX = 0;
  let ptrDownPos = { x: 0, y: 0 };

  // 3D Scene Setup
  const artScene = new THREE.Scene();
  artScene.background = new THREE.Color(0x2b1b22);
  const artCamera = new THREE.PerspectiveCamera(42, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 40);
  const camPos = new THREE.Vector3(0, 2.35, 4.9);
  const camTarget = new THREE.Vector3(-0.3, 1.15, 0);
  const tgtCamPos = camPos.clone();
  const tgtCamLook = camTarget.clone();

  // Studio Lighting (warm key + cool soft fill + overhead showcase spot)
  const hemi = new THREE.HemisphereLight(0xfff4e8, 0x4b3838, 1.15);
  const keyLight = new THREE.DirectionalLight(0xfff0dc, 1.45);
  keyLight.position.set(4.5, 6.2, 5.2);
  const rimLight = new THREE.DirectionalLight(0xc8e4ff, 0.65);
  rimLight.position.set(-5.0, 4.0, -3.5);
  const ovenLamp = new THREE.PointLight(0xff9a36, 0.0, 4.5);
  ovenLamp.position.set(0.0, 1.65, -0.35);
  const showcaseLight = new THREE.PointLight(0xffe8b0, 1.6, 6.0);
  showcaseLight.position.set(2.4, 2.9, 1.8);
  artScene.add(hemi, keyLight, rimLight, ovenLamp, showcaseLight);

  // Dynamic Room Shell Materials
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xf3d4da, roughness: 0.78 });
  const accentMat = new THREE.MeshStandardMaterial({ color: 0xd8a64c, roughness: 0.28, metalness: 0.82 });
  const counterMat = new THREE.MeshStandardMaterial({ color: 0xf8f5f0, roughness: 0.24, metalness: 0.08 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xdde3ea, roughness: 0.22, metalness: 0.88 });
  const darkIronMat = new THREE.MeshStandardMaterial({ color: 0x2a262c, roughness: 0.42, metalness: 0.68 });
  const coilMat = new THREE.MeshStandardMaterial({ color: 0x4a241c, emissive: 0xff5a12, emissiveIntensity: 0.0, roughness: 0.35 });
  const glassDoorMat = new THREE.MeshPhysicalMaterial({
    color: 0xfff8ee,
    transparent: true,
    opacity: 0.16,
    roughness: 0.08,
    metalness: 0.1,
    side: THREE.DoubleSide
  });

  // Room Backdrop & Marble Workbench
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(16, 7, 0.3), wallMat);
  backWall.position.set(0, 3.0, -3.2);
  const dadoRail = new THREE.Mesh(new THREE.BoxGeometry(16, 0.14, 0.36), accentMat);
  dadoRail.position.set(0, 1.85, -3.14);
  const bench = new THREE.Mesh(new THREE.BoxGeometry(11.5, 0.85, 3.2), counterMat);
  bench.position.set(-0.2, 0.42, 0.0);
  const benchEdge = new THREE.Mesh(new THREE.BoxGeometry(11.6, 0.08, 3.28), accentMat);
  benchEdge.position.set(-0.2, 0.84, 0.0);
  artScene.add(backWall, dadoRail, bench, benchEdge);

  // =========================================================================
  // STATION 1: MIXING BOWL + 3D DUAL-BEATER ELECTRIC HAND MIXER (`x = -2.45`)
  // =========================================================================
  const mixStation = new THREE.Group();
  mixStation.position.set(-2.45, 0.88, 0.15);

  const bowlOuter = new THREE.Mesh(
    new THREE.LatheGeometry([
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.52, 0.0),
      new THREE.Vector2(0.76, 0.25),
      new THREE.Vector2(0.84, 0.56),
      new THREE.Vector2(0.90, 0.58),
      new THREE.Vector2(0.82, 0.58),
      new THREE.Vector2(0.70, 0.24),
      new THREE.Vector2(0.46, 0.06),
      new THREE.Vector2(0.0, 0.06)
    ], 28),
    steelMat
  );
  mixStation.add(bowlOuter);

  const creamMat = new THREE.MeshStandardMaterial({
    color: creamColorHex,
    roughness: 0.32,
    metalness: 0.04
  });
  const creamBase = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.56, 0.22, 24), creamMat);
  creamBase.position.y = 0.24;
  const creamSwirlGroup = new THREE.Group();
  creamSwirlGroup.position.y = 0.34;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const peak = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.28, 10), creamMat);
    peak.position.set(Math.cos(a) * 0.26, 0.06, Math.sin(a) * 0.26);
    peak.rotation.z = (i % 2 === 0 ? 0.28 : -0.28);
    creamSwirlGroup.add(peak);
  }
  const centerPeak = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.36, 12), creamMat);
  centerPeak.position.y = 0.14;
  creamSwirlGroup.add(centerPeak);
  creamSwirlGroup.scale.set(0.72, 0.2, 0.72);
  mixStation.add(creamBase, creamSwirlGroup);

  // Articulated 3D Dual-Beater Electric Hand Mixer!
  const handMixerGroup = new THREE.Group();
  handMixerGroup.position.set(0, 1.48, 0);
  const mixerBody = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.44, 0.86), new THREE.MeshStandardMaterial({ color: 0xfff8f2, roughness: 0.26 }));
  mixerBody.position.set(0, 0.42, -0.05);
  const mixerHandle = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.065, 8, 16, Math.PI), accentMat);
  mixerHandle.rotation.y = Math.PI / 2;
  mixerHandle.position.set(0, 0.64, -0.05);
  const speedDial = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.12, 12), darkIronMat);
  speedDial.rotation.x = Math.PI / 2;
  speedDial.position.set(0, 0.56, 0.38);
  handMixerGroup.add(mixerBody, mixerHandle, speedDial);

  function buildWhiskBeater() {
    const wg = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.65, 8), steelMat);
    shaft.position.y = -0.32;
    wg.add(shaft);
    for (let k = 0; k < 2; k++) {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.014, 6, 16), steelMat);
      loop.scale.y = 1.65;
      loop.rotation.y = (k * Math.PI) / 2;
      loop.position.y = -0.68;
      wg.add(loop);
    }
    return wg;
  }
  const beaterL = buildWhiskBeater();
  beaterL.position.set(-0.14, 0.22, 0.06);
  const beaterR = buildWhiskBeater();
  beaterR.position.set(0.14, 0.22, 0.06);
  handMixerGroup.add(beaterL, beaterR);
  mixStation.add(handMixerGroup);

  // Cream splash droplets while whipping
  const splashCount = 24;
  const splashPos = new Float32Array(splashCount * 3);
  const splashGeo = new THREE.BufferGeometry();
  splashGeo.setAttribute('position', new THREE.BufferAttribute(splashPos, 3));
  const splashPts = new THREE.Points(splashGeo, new THREE.PointsMaterial({ color: creamColorHex, size: 0.065, transparent: true, opacity: 0.0 }));
  mixStation.add(splashPts);
  artScene.add(mixStation);

  // =========================================================================
  // STATION 2A: SEE-THROUGH GLASS DECK OVEN (`x = -0.15, z = -0.4`)
  // =========================================================================
  const ovenGroup = new THREE.Group();
  ovenGroup.position.set(-0.15, 0.88, -0.45);

  const ovenBack = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.65, 0.14), darkIronMat);
  ovenBack.position.set(0, 0.82, -0.82);
  const ovenTop = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.16, 1.72), darkIronMat);
  ovenTop.position.set(0, 1.58, 0);
  const ovenFloor = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.16, 1.72), darkIronMat);
  ovenFloor.position.set(0, 0.08, 0);
  const ovenSideL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.65, 1.72), darkIronMat);
  ovenSideL.position.set(-1.12, 0.82, 0);
  const ovenSideR = ovenSideL.clone();
  ovenSideR.position.x = 1.12;
  ovenGroup.add(ovenBack, ovenTop, ovenFloor, ovenSideL, ovenSideR);

  // Glowing top & bottom infrared heating coils clearly visible inside oven!
  [-0.35, 0.35].forEach((cz) => {
    const topCoil = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.95, 8), coilMat);
    topCoil.rotation.z = Math.PI / 2;
    topCoil.position.set(0, 1.44, cz);
    const botCoil = topCoil.clone();
    botCoil.position.y = 0.22;
    ovenGroup.add(topCoil, botCoil);
  });

  // Brass control bezel frame & hinged CRYSTAL-CLEAR glass door
  const doorPivot = new THREE.Group();
  doorPivot.position.set(0, 0.12, 0.84);
  const glassPane = new THREE.Mesh(new THREE.BoxGeometry(2.06, 1.32, 0.04), glassDoorMat);
  glassPane.position.set(0, 0.70, 0);
  const frameTop = new THREE.Mesh(new THREE.BoxGeometry(2.20, 0.09, 0.08), accentMat);
  frameTop.position.set(0, 1.38, 0);
  const frameBot = frameTop.clone();
  frameBot.position.y = 0.02;
  const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.5, 8), accentMat);
  handleBar.rotation.z = Math.PI / 2;
  handleBar.position.set(0, 1.24, 0.14);
  doorPivot.add(glassPane, frameTop, frameBot, handleBar);
  ovenGroup.add(doorPivot);

  // Sliding Baking Tray + Dynamic 3D Pastry Dough!
  const trayGroup = new THREE.Group();
  trayGroup.position.set(0, 0.44, 0.0);
  const traySheet = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.05, 1.22), steelMat);
  const ovenPastryMat = new THREE.MeshStandardMaterial({ color: 0xf5ebd4, roughness: 0.62 });
  const ovenPastryHolder = new THREE.Group();
  ovenPastryHolder.position.y = 0.03;
  trayGroup.add(traySheet, ovenPastryHolder);
  ovenGroup.add(trayGroup);

  // Overbake rising grey smoke particles
  const SMOKE_COUNT = 22;
  const smokePos = new Float32Array(SMOKE_COUNT * 3);
  const smokeGeo = new THREE.BufferGeometry();
  smokeGeo.setAttribute('position', new THREE.BufferAttribute(smokePos, 3));
  const smokeMat = new THREE.PointsMaterial({ color: 0x7a7a82, size: 0.24, transparent: true, opacity: 0.0, depthWrite: false });
  const smokePts = new THREE.Points(smokeGeo, smokeMat);
  smokePts.position.set(0, 0.9, 0);
  ovenGroup.add(smokePts);
  artScene.add(ovenGroup);

  // =========================================================================
  // STATION 2B: ESPRESSO MACHINE (`coffee` mode) & GELATO CHURN (`gelato` mode)
  // =========================================================================
  const coffeeStation = new THREE.Group();
  coffeeStation.position.set(-0.15, 0.88, -0.35);
  coffeeStation.visible = false;
  const espBody = new THREE.Mesh(new THREE.BoxGeometry(1.55, 1.35, 0.95), steelMat);
  espBody.position.set(0, 0.72, -0.25);
  const espTrim = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.14, 1.02), accentMat);
  espTrim.position.set(0, 1.40, -0.25);
  const espHead = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.28, 12), darkIronMat);
  espHead.position.set(0, 0.92, 0.35);
  const espCup = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.42, 18), counterMat);
  espCup.position.set(0, 0.24, 0.35);
  const espStreamMat = new THREE.MeshStandardMaterial({ color: 0x6f381a, emissive: 0x3b1808, emissiveIntensity: 0.25, roughness: 0.18 });
  const espStream = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.56, 8), espStreamMat);
  espStream.position.set(0, 0.62, 0.35);
  espStream.visible = false;
  const espLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.20, 0.06, 18), espStreamMat);
  espLiquid.position.set(0, 0.20, 0.35);
  coffeeStation.add(espBody, espTrim, espHead, espCup, espStream, espLiquid);
  artScene.add(coffeeStation);

  const gelatoStation = new THREE.Group();
  gelatoStation.position.set(-0.15, 0.88, -0.25);
  gelatoStation.visible = false;
  const churnTub = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.70, 0.62, 24), steelMat);
  churnTub.position.y = 0.32;
  const churnRing = new THREE.Mesh(new THREE.TorusGeometry(0.77, 0.045, 8, 24), accentMat);
  churnRing.rotation.x = Math.PI / 2;
  churnRing.position.y = 0.62;
  const gelatoFillMat = new THREE.MeshStandardMaterial({ color: creamColorHex, roughness: 0.24 });
  const gelatoFill = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.64, 0.34, 22), gelatoFillMat);
  gelatoFill.position.y = 0.34;
  const churnPaddle = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.14, 0.12), accentMat);
  churnPaddle.position.y = 0.56;
  gelatoStation.add(churnTub, churnRing, gelatoFill, churnPaddle);
  artScene.add(gelatoStation);

  // =========================================================================
  // STATION 3: ROTATABLE MARBLE CAKE TURNTABLE (`x = 2.45, z = 0.20`)
  // =========================================================================
  const turntableGroup = new THREE.Group();
  turntableGroup.position.set(2.45, 0.88, 0.20);
  const turnFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.72, 0.24, 22), accentMat);
  turnFoot.position.y = 0.12;
  const turnDisc = new THREE.Mesh(new THREE.CylinderGeometry(1.08, 1.02, 0.10, 32), counterMat);
  turnDisc.position.y = 0.28;
  const turnRim = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.025, 8, 32), accentMat);
  turnRim.rotation.x = Math.PI / 2;
  turnRim.position.y = 0.32;
  const targetDessertGroup = new THREE.Group();
  targetDessertGroup.position.y = 0.34;
  const decorationsGroup = new THREE.Group();
  decorationsGroup.position.y = 0.34;
  turntableGroup.add(turnFoot, turnDisc, turnRim, targetDessertGroup, decorationsGroup);
  artScene.add(turntableGroup);

  // Showcase golden sparkle aura
  const spkCount = 36;
  const spkPos = new Float32Array(spkCount * 3);
  const spkGeo = new THREE.BufferGeometry();
  spkGeo.setAttribute('position', new THREE.BufferAttribute(spkPos, 3));
  const spkPts = new THREE.Points(spkGeo, new THREE.PointsMaterial({ color: 0xffe484, size: 0.09, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false }));
  turntableGroup.add(spkPts);

  // =========================================================================
  // 3D RECIPE SHAPE & 1-BY-1 DECORATION BUILDERS
  // =========================================================================
  function buildRecipeBaseMesh(shape, mat) {
    const g = new THREE.Group();
    if (shape === 'courtesan') {
      [
        { r: 0.44, y: 0.24 },
        { r: 0.31, y: 0.68 },
        { r: 0.20, y: 1.02 }
      ].forEach((t) => {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(t.r, 18, 14), mat);
        puff.scale.y = 0.80;
        puff.position.y = t.y;
        g.add(puff);
      });
    } else if (shape === 'ispahan') {
      const botShell = new THREE.Mesh(new THREE.CylinderGeometry(0.60, 0.56, 0.18, 24), mat);
      botShell.position.y = 0.10;
      const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.18, 24), creamMat);
      fill.position.y = 0.26;
      const topShell = new THREE.Mesh(new THREE.SphereGeometry(0.60, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.52), mat);
      topShell.scale.y = 0.45;
      topShell.position.y = 0.34;
      g.add(botShell, fill, topShell);
    } else if (shape === 'saintHonore' || shape === 'victoriaSponge') {
      const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.62, 0.24, 24), mat);
      b1.position.y = 0.12;
      const mid = new THREE.Mesh(new THREE.CylinderGeometry(0.60, 0.60, 0.12, 24), creamMat);
      mid.position.y = 0.30;
      const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.22, 24), mat);
      b2.position.y = 0.46;
      g.add(b1, mid, b2);
    } else if (shape === 'scones') {
      [-0.36, 0.36].forEach((sx) => {
        const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.30, 0.38, 16), mat);
        sc.position.set(sx, 0.19, 0);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.5), mat);
        cap.scale.y = 0.45;
        cap.position.set(sx, 0.36, 0);
        g.add(sc, cap);
      });
    } else if (shape === 'cannele') {
      [[-0.34, -0.22], [0.34, -0.22], [0, 0.34]].forEach(([cx, cz]) => {
        const c = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.44, 12), mat);
        c.position.set(cx, 0.22, cz);
        g.add(c);
      });
    } else if (shape === 'cup' || shape === 'mug') {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.34, 0.72, 24), new THREE.MeshStandardMaterial({ color: shape === 'mug' ? 0xb92232 : 0xfaf6f0, roughness: 0.25 }));
      cup.position.y = 0.36;
      const foam = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.08, 22), creamMat);
      foam.position.y = 0.72;
      g.add(cup, foam);
    } else if (shape === 'cone') {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.92, 18), new THREE.MeshStandardMaterial({ color: 0xd99b52, roughness: 0.78 }));
      cone.rotation.x = Math.PI;
      cone.position.y = 0.46;
      const scoop = new THREE.Mesh(new THREE.SphereGeometry(0.34, 18, 14), gelatoFillMat);
      scoop.position.y = 0.94;
      g.add(cone, scoop);
    } else {
      // Crystal gelato sundae glass
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.22, 0.64, 20), new THREE.MeshStandardMaterial({ color: 0xe6f6ff, transparent: true, opacity: 0.42, roughness: 0.1 }));
      glass.position.y = 0.34;
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.40, 18, 14), gelatoFillMat);
      ball.position.y = 0.68;
      g.add(glass, ball);
    }
    return g;
  }

  function buildOrnamentMesh(toolId, colorHex) {
    const g = new THREE.Group();
    if (toolId === 'creamSwirl') {
      const m = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.32 });
      const base = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), m);
      base.scale.y = 0.72;
      const peak = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.16, 10), m);
      peak.position.y = 0.10;
      g.add(base, peak);
    } else if (toolId === 'gelatoPetal') {
      const m = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.26 });
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), m);
      p.scale.set(1.15, 0.32, 0.85);
      p.rotation.x = 0.45;
      g.add(p);
    } else if (toolId === 'strawberry') {
      const berry = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.18, 10), new THREE.MeshStandardMaterial({ color: 0xd91c34, roughness: 0.28 }));
      berry.rotation.x = Math.PI;
      berry.position.y = 0.08;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.04, 0.03, 6), new THREE.MeshStandardMaterial({ color: 0x2e7d32 }));
      cap.position.y = 0.16;
      g.add(berry, cap);
    } else if (toolId === 'rose') {
      const rMat = new THREE.MeshStandardMaterial({ color: 0xd9264c, roughness: 0.42 });
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const pet = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 6), rMat);
        pet.scale.set(1.0, 0.75, 0.45);
        pet.position.set(Math.cos(a) * 0.055, 0.05, Math.sin(a) * 0.055);
        pet.rotation.y = -a;
        g.add(pet);
      }
      g.add(new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 6), rMat));
    } else if (toolId === 'blueberry') {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), new THREE.MeshStandardMaterial({ color: 0x283593, roughness: 0.35 }));
      b.position.y = 0.045;
      g.add(b);
    } else if (toolId === 'macaron') {
      const m = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.48 });
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.045, 14), m);
      top.position.y = 0.07;
      const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.10, 0.025, 14), new THREE.MeshStandardMaterial({ color: 0xfffaf0 }));
      fill.position.y = 0.04;
      const bot = top.clone();
      bot.position.y = 0.015;
      g.add(top, fill, bot);
    } else if (toolId === 'goldLeaf') {
      const f = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.015, 0.09), accentMat);
      f.rotation.set(0.15, 0.4, -0.1);
      f.position.y = 0.02;
      g.add(f);
    } else if (toolId === 'chocoRoll') {
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.34, 8), new THREE.MeshStandardMaterial({ color: 0x4b2a1c, roughness: 0.32 }));
      r.position.y = 0.14;
      r.rotation.z = 0.32;
      g.add(r);
    } else if (toolId === 'mint') {
      const mMat = new THREE.MeshStandardMaterial({ color: 0x388e3c, roughness: 0.68 });
      [-0.05, 0.05].forEach((mx) => {
        const l = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 5), mMat);
        l.scale.set(1.4, 0.25, 0.72);
        l.position.set(mx, 0.04, 0);
        l.rotation.z = mx > 0 ? 0.35 : -0.35;
        g.add(l);
      });
    } else if (toolId === 'pearl') {
      g.add(new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), accentMat));
    } else {
      const gMat = new THREE.MeshStandardMaterial({ color: 0xb56b32, roughness: 0.72 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.16, 0.04), gMat);
      body.position.y = 0.09;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), gMat);
      head.scale.z = 0.5;
      head.position.y = 0.20;
      g.add(body, head);
    }
    return g;
  }

  function rebuildOvenAndTurntableMeshes() {
    while (ovenPastryHolder.children.length > 0) ovenPastryHolder.remove(ovenPastryHolder.children[0]);
    while (targetDessertGroup.children.length > 0) targetDessertGroup.remove(targetDessertGroup.children[0]);
    ovenPastryHolder.add(buildRecipeBaseMesh(activeRecipe.shape, ovenPastryMat));
    const finalMat = new THREE.MeshStandardMaterial({ color: bakeLockedColor.clone(), roughness: 0.42 });
    targetDessertGroup.add(buildRecipeBaseMesh(activeRecipe.shape, finalMat));
  }

  // Smooth Maillard Browning Curve: Pale Raw -> Warm Yellow -> Golden Amber -> Dark Burnt!
  const cRaw = new THREE.Color(0xf5ebd4);
  const cYellow = new THREE.Color(0xeec578);
  const cGolden = new THREE.Color(0xc77b2a);
  const cDark = new THREE.Color(0x5b3018);
  const cBurnt = new THREE.Color(0x2d1a10);

  function computeBakeColor(p, out) {
    if (p < 0.35) return out.copy(cRaw).lerp(cYellow, p / 0.35);
    if (p < 0.68) return out.copy(cYellow).lerp(cGolden, (p - 0.35) / 0.33);
    if (p < 0.88) return out.copy(cGolden).lerp(cDark, (p - 0.68) / 0.20);
    return out.copy(cDark).lerp(cBurnt, Math.min(1, (p - 0.88) / 0.12));
  }

  function setStage(nextStage) {
    stage = nextStage;
    stageBtns.forEach((b) => b.classList.toggle('active', b.dataset.artStage === stage));

    if (stage === 'mix') {
      tgtCamPos.set(-2.45, 2.28, 3.05);
      tgtCamLook.set(-2.45, 1.32, 0.15);
    } else if (stage === 'bake') {
      tgtCamPos.set(-0.15, 1.85, 2.85);
      tgtCamLook.set(-0.15, 1.48, -0.35);
      ovenGroup.visible = activeRecipe.mode === 'bake';
      coffeeStation.visible = activeRecipe.mode === 'coffee';
      gelatoStation.visible = activeRecipe.mode === 'gelato';
    } else if (stage === 'decorate') {
      tgtCamPos.set(2.45, 2.15, 2.85);
      tgtCamLook.set(2.45, 1.42, 0.20);
      rebuildOvenAndTurntableMeshes();
    } else {
      tgtCamPos.set(2.45, 2.02, 3.15);
      tgtCamLook.set(2.45, 1.48, 0.20);
      rebuildOvenAndTurntableMeshes();
    }
    renderStagePanel();
  }

  function switchVenue(key, houseKw = null) {
    const v = ARTISAN_VENUES[key] || ARTISAN_VENUES.patisserie;
    venueKey = v.key;
    activeHouseKeyword = houseKw || v.defaultHouse;
    activeRecipe = v.recipes[0];
    artScene.background.setHex(v.bgHex);
    wallMat.color.setHex(v.wallHex);
    accentMat.color.setHex(v.accentHex);
    if (titleEl) titleEl.textContent = v.title;
    venueBtns.forEach((b) => b.classList.toggle('active', b.dataset.artVenue === venueKey));

    ovenGroup.visible = activeRecipe.mode === 'bake';
    coffeeStation.visible = activeRecipe.mode === 'coffee';
    gelatoStation.visible = activeRecipe.mode === 'gelato';
    resetCraftProgress();
    renderRecipeGrid();
    setStage('mix');
  }

  function resetCraftProgress() {
    mixProgress = 0;
    isMixing = false;
    bakeProgress = 0;
    bakeRunning = false;
    bakeLockedColor.copy(cRaw);
    bakeRatingText = '生面团 / 待制作';
    decoCount = 0;
    decoUndoList.length = 0;
    while (decorationsGroup.children.length > 0) decorationsGroup.remove(decorationsGroup.children[0]);
    creamSwirlGroup.scale.set(0.72, 0.20, 0.72);
    ovenPastryMat.color.copy(cRaw);
    ovenPastryHolder.scale.set(1, 1, 1);
    rebuildOvenAndTurntableMeshes();
  }

  function renderRecipeGrid() {
    if (!recipeGrid) return;
    recipeGrid.innerHTML = '';
    const v = ARTISAN_VENUES[venueKey];
    v.recipes.forEach((r) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `art-recipe-btn${activeRecipe.id === r.id ? ' active' : ''}`;
      btn.innerHTML = `<span>${r.emoji} ${r.name}</span>`;
      btn.title = r.desc;
      btn.addEventListener('click', () => {
        activeRecipe = r;
        resetCraftProgress();
        renderRecipeGrid();
        ovenGroup.visible = r.mode === 'bake';
        coffeeStation.visible = r.mode === 'coffee';
        gelatoStation.visible = r.mode === 'gelato';
        renderStagePanel();
      });
      recipeGrid.appendChild(btn);
    });
  }

  function renderCreamSwatches() {
    if (!creamSwatchGrid) return;
    creamSwatchGrid.innerHTML = '';
    CREAM_COLORS.forEach((c) => {
      const sw = document.createElement('button');
      sw.type = 'button';
      sw.className = `art-swatch${creamColorHex === c.hex ? ' active' : ''}`;
      sw.title = c.label;
      sw.style.backgroundColor = `#${c.hex.toString(16).padStart(6, '0')}`;
      sw.addEventListener('click', () => {
        creamColorHex = c.hex;
        creamMat.color.setHex(creamColorHex);
        gelatoFillMat.color.setHex(creamColorHex);
        splashPts.material.color.setHex(creamColorHex);
        renderCreamSwatches();
      });
      creamSwatchGrid.appendChild(sw);
    });
  }

  function addDecorationAtLocal(localPt, normalVec) {
    const orn = buildOrnamentMesh(activeDecoTool, creamColorHex);
    orn.position.copy(localPt);
    if (normalVec) {
      orn.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), normalVec.clone().normalize());
    }
    orn.scale.setScalar(0.1);
    orn.userData.popT = 0;
    decorationsGroup.add(orn);
    decoUndoList.push(orn);
    decoCount = decoUndoList.length;
    onPlayChime?.();
    const countEl = document.getElementById('art-deco-count');
    if (countEl) countEl.textContent = String(decoCount);
  }

  function renderStagePanel() {
    if (!stageBody) return;
    if (collectionCountEl) collectionCountEl.textContent = String(loadCreations().length);

    if (stage === 'mix') {
      const label = mixProgress < 30 ? '液态奶油' : mixProgress < 65 ? '微稠顺滑' : mixProgress < 92 ? '湿性发泡' : '✨ 完美硬性打发！';
      stageBody.innerHTML = `
        <div class="art-desc">${activeRecipe.desc}</div>
        <div class="art-meter-wrap">
          <div class="art-meter-label"><span>电动搅拌器打发度</span><b id="art-mix-pct">${Math.round(mixProgress)}% · ${label}</b></div>
          <div class="art-meter"><div id="art-mix-fill" class="art-meter-fill" style="width:${Math.round(mixProgress)}%"></div></div>
        </div>
        <button id="btn-art-mix-hold" type="button" class="art-primary-btn">⚡ 长按启动搅拌器打发</button>
        <div class="art-row-2">
          <button id="btn-art-mix-quick" type="button" class="art-sub-btn">⏩ 一键打发完成</button>
          <button id="btn-art-to-bake" type="button" class="art-sub-btn gold">下一步：${activeRecipe.mode === 'coffee' ? '萃取咖啡' : activeRecipe.mode === 'gelato' ? '凝冻冰品' : '进烤箱'} →</button>
        </div>
      `;
      const holdBtn = document.getElementById('btn-art-mix-hold');
      const startHold = () => { isMixing = true; };
      const stopHold = () => { isMixing = false; };
      holdBtn?.addEventListener('pointerdown', startHold);
      holdBtn?.addEventListener('pointerup', stopHold);
      holdBtn?.addEventListener('pointerleave', stopHold);
      holdBtn?.addEventListener('pointercancel', stopHold);
      document.getElementById('btn-art-mix-quick')?.addEventListener('click', () => {
        mixProgress = 100;
        isMixing = false;
        onPlayChime?.();
        renderStagePanel();
      });
      document.getElementById('btn-art-to-bake')?.addEventListener('click', () => setStage('bake'));
    } else if (stage === 'bake') {
      const modeName = activeRecipe.mode === 'coffee' ? '意式萃取机' : activeRecipe.mode === 'gelato' ? '意式冷缸凝冻' : '透明玻璃门烤箱';
      const pct = Math.round(bakeProgress * 100);
      stageBody.innerHTML = `
        <div class="art-desc">透过 <b>${modeName}</b> 实时观察逐渐上色/成型的过程，在 <b>55%–82% 黄金区</b> 出炉口感最佳！</div>
        ${activeRecipe.mode === 'bake' ? `
          <div class="art-temp-row">
            <span>炉温：</span>
            ${[170, 185, 205].map((t) => `<button type="button" class="art-temp-btn${bakeTempC === t ? ' active' : ''}" data-temp="${t}">${t}°C</button>`).join('')}
          </div>
        ` : ''}
        <div class="art-meter-wrap">
          <div class="art-meter-label"><span>火候 / 上色度</span><b id="art-bake-pct">${pct}% · ${bakeRatingText}</b></div>
          <div class="art-meter golden-zone"><div id="art-bake-fill" class="art-meter-fill bake" style="width:${Math.min(100, pct)}%"></div></div>
        </div>
        <div class="art-row-2">
          <button id="btn-art-bake-start" type="button" class="art-primary-btn">${bakeRunning ? '⏳ 进行中…' : (activeRecipe.mode === 'coffee' ? '☕ 开始萃取' : activeRecipe.mode === 'gelato' ? '❄️ 开始凝冻' : '🔥 推入烤箱烘烤')}</button>
          <button id="btn-art-bake-take" type="button" class="art-sub-btn gold">🧤 ${activeRecipe.mode === 'bake' ? '精准出炉！' : '完成取用！'}</button>
        </div>
      `;
      document.querySelectorAll('.art-temp-btn').forEach((b) => {
        b.addEventListener('click', () => {
          bakeTempC = Number(b.dataset.temp);
          renderStagePanel();
        });
      });
      document.getElementById('btn-art-bake-start')?.addEventListener('click', () => {
        bakeRunning = true;
        bakeProgress = Math.min(bakeProgress, 0.02);
        onPlayChime?.();
        renderStagePanel();
      });
      document.getElementById('btn-art-bake-take')?.addEventListener('click', () => {
        bakeRunning = false;
        if (bakeProgress < 0.05) {
          bakeProgress = 0.68;
          computeBakeColor(0.68, bakeLockedColor);
          bakeRatingText = '✨ 完美金黄上色！';
        }
        onPlayChime?.();
        setStage('decorate');
        onShowToast?.(`🧤 已取出「${activeRecipe.name}」（${bakeRatingText}）！点击 3D 甜点表面逐件摆放装饰吧～`, 3600);
      });
    } else if (stage === 'decorate') {
      stageBody.innerHTML = `
        <div class="art-desc">选好装饰后，<b>直接点击右侧 3D 甜点表面</b> 即可逐个摆放（拖拽可 360° 旋转转盘）！</div>
        <div class="art-deco-grid">
          ${DECORATION_TOOLS.map((t) => `<button type="button" class="art-deco-btn${activeDecoTool === t.id ? ' active' : ''}" data-deco="${t.id}">${t.emoji} ${t.label}</button>`).join('')}
        </div>
        <div class="art-meter-label" style="margin:6px 0;"><span>已亲手摆放装饰</span><b><span id="art-deco-count">${decoCount}</span> 件</b></div>
        <div class="art-row-2">
          <button id="btn-art-deco-quick" type="button" class="art-sub-btn">➕ 顶部加一件</button>
          <button id="btn-art-deco-undo" type="button" class="art-sub-btn">↩ 撤销上一件</button>
        </div>
        <div class="art-row-2" style="margin-top:6px;">
          <button id="btn-art-deco-clear" type="button" class="art-sub-btn">🧹 清空装饰</button>
          <button id="btn-art-finish" type="button" class="art-primary-btn">🏆 完成装盘！</button>
        </div>
      `;
      document.querySelectorAll('.art-deco-btn').forEach((b) => {
        b.addEventListener('click', () => {
          activeDecoTool = b.dataset.deco;
          renderStagePanel();
        });
      });
      document.getElementById('btn-art-deco-quick')?.addEventListener('click', () => {
        const ang = decoCount * 1.15;
        const r = activeRecipe.shape === 'cone' ? 0.24 : 0.34;
        const yTop = activeRecipe.shape === 'courtesan' ? 1.05 : activeRecipe.shape === 'cone' ? 1.08 : activeRecipe.shape === 'cup' || activeRecipe.shape === 'mug' ? 0.78 : 0.62;
        addDecorationAtLocal(new THREE.Vector3(Math.cos(ang) * r, yTop, Math.sin(ang) * r), new THREE.Vector3(0, 1, 0));
      });
      document.getElementById('btn-art-deco-undo')?.addEventListener('click', () => {
        const last = decoUndoList.pop();
        if (last) decorationsGroup.remove(last);
        decoCount = decoUndoList.length;
        const el = document.getElementById('art-deco-count');
        if (el) el.textContent = String(decoCount);
      });
      document.getElementById('btn-art-deco-clear')?.addEventListener('click', () => {
        while (decorationsGroup.children.length > 0) decorationsGroup.remove(decorationsGroup.children[0]);
        decoUndoList.length = 0;
        decoCount = 0;
        renderStagePanel();
      });
      document.getElementById('btn-art-finish')?.addEventListener('click', () => {
        saveCreation({
          id: `art_${Date.now()}`,
          venue: venueKey,
          recipeName: activeRecipe.name,
          emoji: activeRecipe.emoji,
          mixPct: Math.round(mixProgress),
          bakeRating: bakeRatingText,
          decoCount
        });
        onPlayChime?.();
        setStage('showcase');
        onShowToast?.(`🎉 「${activeRecipe.emoji} ${activeRecipe.name}」大功告成并收入作品集！`, 3800);
      });
    } else {
      const total = loadCreations().length;
      stageBody.innerHTML = `
        <div class="art-showcase-card">
          <div class="art-sc-title">${activeRecipe.emoji} ${activeRecipe.name}</div>
          <div class="art-sc-row"><span>🥣 奶油打发</span><b>${Math.round(mixProgress)}%</b></div>
          <div class="art-sc-row"><span>🔥 火候评价</span><b>${bakeRatingText}</b></div>
          <div class="art-sc-row"><span>🎨 亲手装饰</span><b>${decoCount} 件</b></div>
          <div class="art-sc-row"><span>🏆 累计作品</span><b>${total} 份</b></div>
        </div>
        <div class="art-row-2">
          <button id="btn-art-again" type="button" class="art-primary-btn">🍰 再做一份</button>
          <button id="btn-art-back-deco" type="button" class="art-sub-btn gold">🎨 继续加装饰</button>
        </div>
      `;
      document.getElementById('btn-art-again')?.addEventListener('click', () => {
        resetCraftProgress();
        setStage('mix');
      });
      document.getElementById('btn-art-back-deco')?.addEventListener('click', () => setStage('decorate'));
    }
  }

  // Event Wiring
  venueBtns.forEach((b) => {
    b.addEventListener('click', () => switchVenue(b.dataset.artVenue));
  });
  stageBtns.forEach((b) => {
    b.addEventListener('click', () => setStage(b.dataset.artStage));
  });
  btnDecorateHouse?.addEventListener('click', () => {
    const kw = activeHouseKeyword;
    close();
    onOpenDecorator?.(kw);
  });
  btnClose?.addEventListener('click', close);

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  function onPointerDown(e) {
    if (!openFlag || e.target.closest('button, .art-top-bar, .art-panel')) return;
    ptrDownPos = { x: e.clientX, y: e.clientY };
    lastPtrX = e.clientX;
    if (stage === 'mix') isMixing = true;
    else if (stage === 'decorate' || stage === 'showcase') draggingTurn = true;
  }
  function onPointerMove(e) {
    if (!openFlag || !draggingTurn) return;
    const dx = e.clientX - lastPtrX;
    lastPtrX = e.clientX;
    turntableSpin += dx * 0.012;
  }
  function onPointerUp(e) {
    if (!openFlag) return;
    isMixing = false;
    draggingTurn = false;
    if (e.target.closest('button, .art-top-bar, .art-panel')) return;
    if (Math.hypot(e.clientX - ptrDownPos.x, e.clientY - ptrDownPos.y) > 7) return;
    if (stage !== 'decorate') return;

    const ndc = clientToNdc
      ? clientToNdc(e.clientX, e.clientY)
      : { x: (e.clientX / window.innerWidth) * 2 - 1, y: -(e.clientY / window.innerHeight) * 2 + 1 };
    pointerNdc.set(ndc.x, ndc.y);
    raycaster.setFromCamera(pointerNdc, artCamera);
    const hits = raycaster.intersectObjects([targetDessertGroup], true);
    if (hits.length > 0) {
      const h = hits[0];
      const localPt = decorationsGroup.worldToLocal(h.point.clone());
      const norm = h.face ? h.face.normal.clone().transformDirection(h.object.matrixWorld) : new THREE.Vector3(0, 1, 0);
      addDecorationAtLocal(localPt, norm);
    }
  }

  overlay.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);

  function open(vKey = 'patisserie', houseKw = null) {
    openFlag = true;
    document.body.classList.add('subworld-active');
    overlay.hidden = false;
    overlay.classList.add('is-open');
    renderCreamSwatches();
    switchVenue(vKey || 'patisserie', houseKw);
    camPos.copy(tgtCamPos);
    camTarget.copy(tgtCamLook);
    resize();
    onPlayChime?.();
  }

  function close() {
    if (!openFlag) return;
    openFlag = false;
    isMixing = false;
    draggingTurn = false;
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    document.body.classList.remove('subworld-active');
  }

  function resize() {
    artCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    artCamera.updateProjectionMatrix();
  }

  function render(renderer, dt, elapsed) {
    if (!openFlag) return;
    const stepDt = Math.min(dt || 0.016, 0.05);

    // Camera smooth transition
    camPos.lerp(tgtCamPos, Math.min(1, stepDt * 6.5));
    camTarget.lerp(tgtCamLook, Math.min(1, stepDt * 6.5));
    artCamera.position.copy(camPos);
    artCamera.lookAt(camTarget);

    // Stage 1: 3D Electric Hand Mixer Animation!
    if (isMixing && stage === 'mix') {
      mixProgress = Math.min(100, mixProgress + stepDt * 34.0);
      handMixerGroup.position.set(Math.cos(elapsed * 7.5) * 0.16, 1.06, Math.sin(elapsed * 7.5) * 0.16);
      beaterL.rotation.y += stepDt * 28.0;
      beaterR.rotation.y -= stepDt * 28.0;
      splashPts.material.opacity = 0.85;
      const sArr = splashGeo.attributes.position.array;
      for (let i = 0; i < splashCount; i++) {
        const a = (i / splashCount) * Math.PI * 2 + elapsed * 6.0;
        sArr[i * 3] = Math.cos(a) * (0.45 + (i % 3) * 0.12);
        sArr[i * 3 + 1] = 0.48 + Math.abs(Math.sin(elapsed * 9.0 + i)) * 0.34;
        sArr[i * 3 + 2] = Math.sin(a) * (0.45 + (i % 3) * 0.12);
      }
      splashGeo.attributes.position.needsUpdate = true;

      const pctEl = document.getElementById('art-mix-pct');
      const fillEl = document.getElementById('art-mix-fill');
      const lbl = mixProgress < 30 ? '液态奶油' : mixProgress < 65 ? '微稠顺滑' : mixProgress < 92 ? '湿性发泡' : '✨ 完美硬性打发！';
      if (pctEl) pctEl.textContent = `${Math.round(mixProgress)}% · ${lbl}`;
      if (fillEl) fillEl.style.width = `${Math.round(mixProgress)}%`;
    } else {
      handMixerGroup.position.lerp(new THREE.Vector3(0, 1.48, 0), Math.min(1, stepDt * 6.0));
      splashPts.material.opacity = 0.0;
    }
    const swirlK = mixProgress / 100;
    creamSwirlGroup.scale.set(0.72 + swirlK * 0.32, 0.20 + swirlK * 1.15, 0.72 + swirlK * 0.32);
    creamSwirlGroup.rotation.y = elapsed * (isMixing ? 3.2 : 0.25);

    // Stage 2: Live See-Through Glass Oven Maillard Browning / Espresso Stream / Gelato Churn!
    if (bakeRunning && stage === 'bake') {
      const speedFactor = bakeTempC === 170 ? 0.082 : bakeTempC === 205 ? 0.135 : 0.105;
      bakeProgress = Math.min(1.0, bakeProgress + stepDt * speedFactor);
      if (activeRecipe.mode === 'bake') {
        computeBakeColor(bakeProgress, bakeLockedColor);
        ovenPastryMat.color.copy(bakeLockedColor);
        const puff = 1.0 + Math.min(1, bakeProgress / 0.65) * 0.28;
        ovenPastryHolder.scale.set(1 + (puff - 1) * 0.35, puff, 1 + (puff - 1) * 0.35);
        bakeRatingText = bakeProgress < 0.32 ? '生面团初热' : bakeProgress < 0.55 ? '蓬松浅黄' : bakeProgress <= 0.82 ? '✨ 完美金黄上色！' : '⚠️ 烤过头冒烟啦！';
      } else if (activeRecipe.mode === 'coffee') {
        espStream.visible = true;
        espLiquid.position.y = 0.14 + bakeProgress * 0.28;
        bakeRatingText = bakeProgress < 0.45 ? '浓缩初萃' : bakeProgress <= 0.85 ? '✨ 丝绒油脂完美！' : '萃取稍深';
      } else {
        churnPaddle.rotation.y += stepDt * 6.5;
        gelatoFill.position.y = 0.30 + bakeProgress * 0.12;
        bakeRatingText = bakeProgress < 0.45 ? '奶浆冰镇中' : bakeProgress <= 0.85 ? '✨ 绵密意式凝冻！' : '已定型冰霜';
      }
      const pctEl = document.getElementById('art-bake-pct');
      const fillEl = document.getElementById('art-bake-fill');
      if (pctEl) pctEl.textContent = `${Math.round(bakeProgress * 100)}% · ${bakeRatingText}`;
      if (fillEl) fillEl.style.width = `${Math.round(bakeProgress * 100)}%`;
    } else {
      espStream.visible = false;
    }

    // Animate Glass Oven Door, Heating Coils & Overbake Smoke
    const doorTargetAngle = (stage === 'bake' && bakeRunning) ? 0.0 : -0.78;
    doorPivot.rotation.x += (doorTargetAngle - doorPivot.rotation.x) * Math.min(1, stepDt * 6.0);
    const trayTargetZ = (stage === 'bake' && bakeRunning) ? -0.10 : 0.42;
    trayGroup.position.z += (trayTargetZ - trayGroup.position.z) * Math.min(1, stepDt * 6.0);
    coilMat.emissiveIntensity = (stage === 'bake' && bakeRunning) ? (1.2 + Math.sin(elapsed * 4.5) * 0.25) : 0.15;
    ovenLamp.intensity = (stage === 'bake' && bakeRunning) ? 2.6 : 0.65;

    if (stage === 'bake' && activeRecipe.mode === 'bake' && bakeProgress > 0.82) {
      smokeMat.opacity = Math.min(0.75, (bakeProgress - 0.82) * 4.2);
      const smArr = smokeGeo.attributes.position.array;
      for (let i = 0; i < SMOKE_COUNT; i++) {
        const tau = ((elapsed * 0.7 + i * 0.15) % 1.0);
        smArr[i * 3] = Math.sin(i * 2.1 + elapsed) * 0.45;
        smArr[i * 3 + 1] = tau * 1.15;
        smArr[i * 3 + 2] = Math.cos(i * 1.7 + elapsed) * 0.35;
      }
      smokeGeo.attributes.position.needsUpdate = true;
    } else {
      smokeMat.opacity = 0.0;
    }

    // Animate pop-in 3D decorations & turntable rotation
    for (let i = 0; i < decorationsGroup.children.length; i++) {
      const ch = decorationsGroup.children[i];
      if (ch.userData.popT !== undefined && ch.userData.popT < 1) {
        ch.userData.popT = Math.min(1, ch.userData.popT + stepDt * 5.2);
        const s = 1 + Math.sin(ch.userData.popT * Math.PI) * 0.22;
        ch.scale.setScalar(ch.userData.popT < 0.7 ? ch.userData.popT * 1.4 : s);
      }
    }
    if (stage === 'showcase') {
      turntableSpin += stepDt * 0.55;
      spkPts.material.opacity = 0.85;
      const sa = spkGeo.attributes.position.array;
      for (let i = 0; i < spkCount; i++) {
        const a = (i / spkCount) * Math.PI * 2 + elapsed * 0.9;
        sa[i * 3] = Math.cos(a) * (0.85 + (i % 3) * 0.22);
        sa[i * 3 + 1] = 0.45 + ((i * 0.13 + elapsed * 0.4) % 1.4);
        sa[i * 3 + 2] = Math.sin(a) * (0.85 + (i % 3) * 0.22);
      }
      spkGeo.attributes.position.needsUpdate = true;
    } else {
      spkPts.material.opacity = 0.0;
    }
    targetDessertGroup.rotation.y = turntableSpin;
    decorationsGroup.rotation.y = turntableSpin;

    renderer.render(artScene, artCamera);
  }

  return {
    open,
    close,
    isOpen: () => openFlag,
    resize,
    render,
    getState: () => ({ venueKey, recipe: activeRecipe.id, stage, mixProgress, bakeProgress, decoCount })
  };
}
