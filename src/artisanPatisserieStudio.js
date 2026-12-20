import * as THREE from 'three';
import { createRoundedBoxGeo } from './models/proModelingKit.js?v=202612080135';
import {
  createStudioPMREMEnvironment,
  createBrushedMetalMaps,
  createFrostedMattePlasticMaps,
  createSpongeCrumbMaps,
  createChouxCrustMaps,
  createCreamMicroBumpMap,
  createWhippedCreamMoundGroup,
  buildDessertContainer,
  getContainerTopY,
  buildArtisanRecipeMesh,
  buildArtisanOrnamentMesh,
  getRecipePlatingSteps,
  buildPlatingStepGroup
} from './artisanFoodCraft.js?v=202612211500';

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
  let decoMode = 'guided'; // 'guided' | 'free'
  let guidedStepIdx = 0;
  let guidedGroups = [];
  let turntableSpin = 0;
  let draggingTurn = false;
  let lastPtrX = 0;
  let ptrDownPos = { x: 0, y: 0 };

  // 3D Scene Setup
  const artScene = new THREE.Scene();
  artScene.background = new THREE.Color(0x3a2630);
  const artCamera = new THREE.PerspectiveCamera(40, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 40);
  const camPos = new THREE.Vector3(-1.95, 2.52, 4.15);
  const camTarget = new THREE.Vector3(-2.02, 1.62, 0.15);
  const tgtCamPos = camPos.clone();
  const tgtCamLook = camTarget.clone();

  // Warm Editorial Patisserie Lighting (no envMap black metals!)
  const hemi = new THREE.HemisphereLight(0xfff9f0, 0x7d6560, 1.45);
  const keyLight = new THREE.DirectionalLight(0xfff4e4, 1.55);
  keyLight.position.set(4.5, 7.2, 6.2);
  const fillLight = new THREE.DirectionalLight(0xf6e6ef, 0.85);
  fillLight.position.set(-4.5, 3.8, 4.5);
  const rimLight = new THREE.DirectionalLight(0xd8ecff, 0.82);
  rimLight.position.set(-4.2, 5.2, -3.2);
  const ovenLamp = new THREE.PointLight(0xffb454, 0.85, 5.8);
  ovenLamp.position.set(-0.15, 2.18, 0.38);
  const showcaseLight = new THREE.PointLight(0xffefc8, 1.85, 6.5);
  showcaseLight.position.set(2.45, 3.1, 2.2);
  artScene.add(hemi, keyLight, fillLight, rimLight, ovenLamp, showcaseLight);

  // Procedural Canvas Textures (Marble Countertop + Wainscoted Wall + Wire Rack + Choux Bump)
  function makeMarbleTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#faf6f2';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 18; i++) {
      ctx.strokeStyle = `rgba(${185 + (i % 3) * 12}, ${172 + (i % 4) * 8}, ${168 + (i % 3) * 10}, ${0.14 + (i % 5) * 0.035})`;
      ctx.lineWidth = 1.2 + (i % 4) * 1.4;
      ctx.beginPath();
      let x = (i * 57) % 512;
      let y = 0;
      ctx.moveTo(x, y);
      for (let s = 0; s < 16; s++) {
        x += Math.sin(s * 0.85 + i * 1.3) * 26 + 10;
        y += 34;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 1.2);
    return t;
  }

  function makeWallPanelTexture() {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#f8eef0';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 4; i++) {
      const px = 18 + i * 124;
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.fillRect(px, 28, 98, 220);
      ctx.strokeStyle = 'rgba(180,150,145,0.28)';
      ctx.lineWidth = 4;
      ctx.strokeRect(px, 28, 98, 220);
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.fillRect(px, 288, 98, 196);
      ctx.strokeRect(px, 288, 98, 196);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 1);
    return t;
  }

  function makeRackTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#e7dfd0';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = 'rgba(195,170,130,0.22)';
    for (let i = 0; i < 36; i++) {
      ctx.fillRect((i * 47) % 256, (i * 73) % 256, 6, 4);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }

  const marbleTex = makeMarbleTexture();
  const wallTex = makeWallPanelTexture();
  const parchmentTex = makeRackTexture();

  // Tactile PBR Packs (Brushed Steel, Gunmetal Oven, Brass, Frosted Soft-Touch Plastic, Crumb & Choux)
  const brushedSteelMaps = createBrushedMetalMaps('#dce2e8', 0.16);
  const gunmetalMaps = createBrushedMetalMaps('#44474e', 0.12);
  const brushedBrassMaps = createBrushedMetalMaps('#e2b85f', 0.14);
  const frostedMixerMaps = createFrostedMattePlasticMaps('#f4ede6');
  const frostedBlackMaps = createFrostedMattePlasticMaps('#2b2c32');
  const spongeCrumbMaps = createSpongeCrumbMaps();
  const chouxCrustMaps = createChouxCrustMaps();
  const creamBump = createCreamMicroBumpMap();
  let envReady = false;

  // Dynamic Room Shell & Appliance Materials
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xf7e4e8, map: wallTex, roughness: 0.88, metalness: 0.0 });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0xe6be68,
    map: brushedBrassMaps.map,
    bumpMap: brushedBrassMaps.bumpMap,
    bumpScale: 0.008,
    roughnessMap: brushedBrassMaps.roughnessMap,
    roughness: 0.28,
    metalness: 0.86
  });
  const counterMat = new THREE.MeshPhysicalMaterial({ color: 0xfaf7f3, map: marbleTex, roughness: 0.20, metalness: 0.04, clearcoat: 0.35, clearcoatRoughness: 0.22 });
  const steelMat = new THREE.MeshStandardMaterial({
    color: 0xe8edf2,
    map: brushedSteelMaps.map,
    bumpMap: brushedSteelMaps.bumpMap,
    bumpScale: 0.010,
    roughnessMap: brushedSteelMaps.roughnessMap,
    roughness: 0.25,
    metalness: 0.90
  });
  const ceramicBowlMat = new THREE.MeshPhysicalMaterial({
    color: 0xfffaf4,
    roughness: 0.18,
    metalness: 0.02,
    clearcoat: 0.72,
    clearcoatRoughness: 0.14
  });
  const darkIronMat = new THREE.MeshStandardMaterial({
    color: 0x4c4f57,
    map: gunmetalMaps.map,
    bumpMap: gunmetalMaps.bumpMap,
    bumpScale: 0.014,
    roughnessMap: gunmetalMaps.roughnessMap,
    roughness: 0.34,
    metalness: 0.84
  });
  const frostedPlasticMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8f1ea,
    map: frostedMixerMaps.map,
    bumpMap: frostedMixerMaps.bumpMap,
    bumpScale: 0.008,
    roughnessMap: frostedMixerMaps.roughnessMap,
    roughness: 0.62,
    metalness: 0.02,
    clearcoat: 0.12,
    clearcoatRoughness: 0.68
  });
  const frostedDarkMat = new THREE.MeshPhysicalMaterial({
    color: 0x2c2e34,
    map: frostedBlackMaps.map,
    bumpMap: frostedBlackMaps.bumpMap,
    bumpScale: 0.008,
    roughness: 0.66,
    metalness: 0.05,
    clearcoat: 0.10,
    clearcoatRoughness: 0.72
  });
  const ovenInteriorMat = new THREE.MeshStandardMaterial({
    color: 0x5c5b63,
    map: gunmetalMaps.map,
    roughness: 0.48,
    metalness: 0.62
  });
  const coilMat = new THREE.MeshStandardMaterial({ color: 0x6f3524, emissive: 0xff6b1a, emissiveIntensity: 0.2, roughness: 0.32 });
  const glassDoorMat = new THREE.MeshPhysicalMaterial({
    color: 0xfffaf2,
    transparent: true,
    opacity: 0.12,
    roughness: 0.06,
    metalness: 0.05,
    clearcoat: 1.0,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const sharedMats = { brassMat: accentMat, marbleMat: counterMat, steelMat, ironMat: darkIronMat };

  // Room Backdrop, Shelf & Marble Workbench
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(18, 8, 0.3), wallMat);
  backWall.position.set(0, 3.2, -3.2);
  const dadoRail = new THREE.Mesh(new THREE.BoxGeometry(18, 0.12, 0.38), accentMat);
  dadoRail.position.set(0, 1.92, -3.12);
  const backShelf = new THREE.Mesh(new THREE.BoxGeometry(13.5, 0.08, 0.62), accentMat);
  backShelf.position.set(0, 2.75, -2.84);
  const bench = new THREE.Mesh(new THREE.BoxGeometry(12.8, 0.88, 3.6), counterMat);
  bench.position.set(0.0, 0.44, 0.0);
  const benchEdge = new THREE.Mesh(new THREE.BoxGeometry(12.85, 0.07, 3.66), accentMat);
  benchEdge.position.set(0.0, 0.84, 0.0);
  artScene.add(backWall, dadoRail, backShelf, bench, benchEdge);

  // Subtle decorative background shelf props (jars & macaron plates)
  [-3.8, -1.9, 1.6, 3.5].forEach((px, idx) => {
    const jar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, idx % 2 === 0 ? 0.38 : 0.28, 16),
      new THREE.MeshStandardMaterial({ color: idx % 2 === 0 ? 0xffdce4 : 0xfff2d8, roughness: 0.32 })
    );
    jar.position.set(px, 2.75 + (idx % 2 === 0 ? 0.23 : 0.18), -2.8);
    const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.05, 16), accentMat);
    lid.position.set(px, 2.75 + (idx % 2 === 0 ? 0.43 : 0.33), -2.8);
    artScene.add(jar, lid);
  });

  // Venue-specific subtle counter props behind Stage 1 bowl
  const venuePropGroup = new THREE.Group();
  venuePropGroup.position.set(-1.68, 0.88, -1.55);
  artScene.add(venuePropGroup);
  function buildVenueStageProp(vKey) {
    while (venuePropGroup.children.length > 0) venuePropGroup.remove(venuePropGroup.children[0]);
    if (vKey === 'patisserie') {
      const box1 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.28, 0.56), new THREE.MeshStandardMaterial({ color: 0xf6c2ce, roughness: 0.65 }));
      box1.position.set(0, 0.14, 0);
      const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.30, 0.08), new THREE.MeshStandardMaterial({ color: 0x3b8ea5, roughness: 0.42 }));
      ribbon.position.set(0, 0.15, 0);
      const box2 = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.22, 0.42), new THREE.MeshStandardMaterial({ color: 0xf9d8e0, roughness: 0.65 }));
      box2.position.set(0, 0.39, 0);
      venuePropGroup.add(box1, ribbon, box2);
    } else if (vKey === 'teasalon') {
      const pot = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 14), new THREE.MeshStandardMaterial({ color: 0x5ab8ac, roughness: 0.22 }));
      pot.scale.y = 0.85; pot.position.set(0, 0.24, 0);
      const lid = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), accentMat);
      lid.position.set(0, 0.46, 0);
      const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.22, 10), new THREE.MeshStandardMaterial({ color: 0x5ab8ac, roughness: 0.22 }));
      spout.rotation.z = -0.8; spout.position.set(0.26, 0.28, 0);
      venuePropGroup.add(pot, lid, spout);
    } else if (vKey === 'coffee') {
      const bag = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.56, 0.22), new THREE.MeshStandardMaterial({ color: 0x4e3528, roughness: 0.72 }));
      bag.position.set(-0.08, 0.28, 0);
      const label = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.26, 0.23), new THREE.MeshStandardMaterial({ color: 0xf7efe4, roughness: 0.65 }));
      label.position.set(-0.08, 0.30, 0);
      const pitcher = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.34, 18), steelMat);
      pitcher.position.set(0.30, 0.17, 0.12);
      venuePropGroup.add(bag, label, pitcher);
    } else {
      const coneStand = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.08, 20), accentMat);
      coneStand.position.set(0, 0.04, 0);
      [[-0.14, 0xffb3c6], [0.14, 0x9cd896]].forEach(([ox, col]) => {
        const c = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.32, 14), new THREE.MeshStandardMaterial({ color: 0xd99b52, roughness: 0.78 }));
        c.rotation.x = Math.PI; c.position.set(ox, 0.24, 0);
        const sc = new THREE.Mesh(new THREE.SphereGeometry(0.10, 14, 12), new THREE.MeshStandardMaterial({ color: col, roughness: 0.28 }));
        sc.position.set(ox, 0.42, 0);
        venuePropGroup.add(c, sc);
      });
      venuePropGroup.add(coneStand);
    }
  }
  buildVenueStageProp('patisserie');

  // =========================================================================
  // STATION 1: MIXING BOWL + 3D DUAL-BEATER ELECTRIC HAND MIXER (`x = -2.45`)
  // =========================================================================
  const mixStation = new THREE.Group();
  mixStation.position.set(-2.45, 0.88, 0.15);

  const bowlOuter = new THREE.Mesh(
    new THREE.LatheGeometry([
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.50, 0.0),
      new THREE.Vector2(0.75, 0.24),
      new THREE.Vector2(0.84, 0.56),
      new THREE.Vector2(0.92, 0.58),
      new THREE.Vector2(0.84, 0.59),
      new THREE.Vector2(0.71, 0.25),
      new THREE.Vector2(0.46, 0.06),
      new THREE.Vector2(0.0, 0.06)
    ], 40),
    ceramicBowlMat
  );
  const bowlRimRing = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.026, 12, 42), accentMat);
  bowlRimRing.rotation.x = Math.PI / 2;
  bowlRimRing.position.y = 0.585;
  mixStation.add(bowlOuter, bowlRimRing);

  const creamMat = new THREE.MeshPhysicalMaterial({
    color: creamColorHex,
    bumpMap: creamBump,
    bumpScale: 0.010,
    roughness: 0.24,
    metalness: 0.01,
    clearcoat: 0.28,
    clearcoatRoughness: 0.30
  });
  const creamBase = new THREE.Mesh(new THREE.CylinderGeometry(0.73, 0.58, 0.24, 36), creamMat);
  creamBase.position.y = 0.26;
  const creamSwirlGroup = createWhippedCreamMoundGroup(creamMat);
  creamSwirlGroup.position.y = 0.35;
  creamSwirlGroup.scale.set(0.92, 0.16, 0.92);
  mixStation.add(creamBase, creamSwirlGroup);

  // Luxury Frosted Matte Soft-Touch Electric Hand Mixer + Brushed Steel Trim & 4-Wire Balloon Beaters!
  const handMixerGroup = new THREE.Group();
  handMixerGroup.position.set(0, 1.18, 0);
  const mixerBody = new THREE.Mesh(createRoundedBoxGeo(0.58, 0.40, 0.80, 0.085, 3), frostedPlasticMat);
  mixerBody.position.set(0, 0.36, -0.08);
  const mixerTrim = new THREE.Mesh(createRoundedBoxGeo(0.60, 0.055, 0.82, 0.018, 2), steelMat);
  mixerTrim.position.set(0, 0.25, -0.08);
  const mixerHandle = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.050, 14, 28, Math.PI), frostedPlasticMat);
  mixerHandle.rotation.y = Math.PI / 2;
  mixerHandle.position.set(0, 0.58, -0.10);
  const handleGrip = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.022, 10, 24, Math.PI * 0.65), accentMat);
  handleGrip.rotation.y = Math.PI / 2;
  handleGrip.rotation.z = Math.PI * 0.18;
  handleGrip.position.set(0, 0.605, -0.10);
  // Tactile recessed 5-speed switch slider + brass eject button
  const switchSlot = new THREE.Mesh(createRoundedBoxGeo(0.11, 0.04, 0.22, 0.01, 2), darkIronMat);
  switchSlot.position.set(0, 0.56, 0.15);
  const switchKnob = new THREE.Mesh(createRoundedBoxGeo(0.08, 0.05, 0.07, 0.01, 2), accentMat);
  switchKnob.position.set(0, 0.58, 0.12);
  const frontBezel = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.06, 22), steelMat);
  frontBezel.rotation.x = Math.PI / 2;
  frontBezel.position.set(0, 0.38, 0.32);
  const frontVent = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.025, 0.03), darkIronMat);
  frontVent.position.set(0, 0.32, 0.315);
  const frontVent2 = frontVent.clone(); frontVent2.position.y = 0.285;
  const cordBoot = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.04, 0.18, 12), frostedDarkMat);
  cordBoot.rotation.x = 0.65; cordBoot.position.set(0, 0.30, -0.52);
  handMixerGroup.add(mixerBody, mixerTrim, mixerHandle, handleGrip, switchSlot, switchKnob, frontBezel, frontVent, frontVent2, cordBoot);

  function buildWhiskBeater() {
    const wg = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.52, 12), steelMat);
    shaft.position.y = -0.26;
    wg.add(shaft);
    for (let k = 0; k < 3; k++) {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.013, 10, 24), steelMat);
      loop.scale.y = 1.62;
      loop.rotation.y = (k * Math.PI) / 3;
      loop.position.y = -0.58;
      wg.add(loop);
    }
    return wg;
  }
  const beaterL = buildWhiskBeater();
  beaterL.position.set(-0.145, 0.16, 0.06);
  const beaterR = buildWhiskBeater();
  beaterR.position.set(0.145, 0.16, 0.06);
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

  const ovenBack = new THREE.Mesh(new THREE.BoxGeometry(2.45, 1.88, 0.14), ovenInteriorMat);
  ovenBack.position.set(0, 0.94, -0.84);
  const ovenTop = new THREE.Mesh(createRoundedBoxGeo(2.68, 0.18, 1.80, 0.03, 2), darkIronMat);
  ovenTop.position.set(0.10, 1.81, 0);
  const ovenFloor = new THREE.Mesh(createRoundedBoxGeo(2.68, 0.16, 1.80, 0.03, 2), darkIronMat);
  ovenFloor.position.set(0.10, 0.08, 0);
  const ovenSideL = new THREE.Mesh(createRoundedBoxGeo(0.16, 1.88, 1.80, 0.025, 2), darkIronMat);
  ovenSideL.position.set(-1.16, 0.94, 0);
  const ovenSideR = new THREE.Mesh(createRoundedBoxGeo(0.36, 1.88, 1.80, 0.025, 2), darkIronMat);
  ovenSideR.position.set(1.26, 0.94, 0);
  const ovenCrown = new THREE.Mesh(createRoundedBoxGeo(2.74, 0.08, 1.84, 0.02, 2), accentMat);
  ovenCrown.position.set(0.10, 1.91, 0);
  // Brushed stainless steel top control rail + 3 knurled metallic dials + amber pilot LED!
  const pilotLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.032, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0xffaa33, emissive: 0xff8811, emissiveIntensity: 1.8, roughness: 0.2 })
  );
  pilotLed.position.set(1.28, 1.56, 0.91);
  [1.22, 0.94, 0.66].forEach((dy) => {
    const dialBase = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.088, 0.04, 24), steelMat);
    dialBase.rotation.x = Math.PI / 2; dialBase.position.set(1.28, dy, 0.90);
    const dialKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.068, 0.09, 20), accentMat);
    dialKnob.rotation.x = Math.PI / 2; dialKnob.position.set(1.28, dy, 0.94);
    const marker = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.048, 0.02), frostedDarkMat);
    marker.position.set(1.28, dy + 0.028, 0.985);
    ovenGroup.add(dialBase, dialKnob, marker);
  });
  ovenGroup.add(ovenBack, ovenTop, ovenFloor, ovenSideL, ovenSideR, ovenCrown, pilotLed);

  // Glowing top & bottom infrared heating coils clearly visible inside oven!
  [-0.35, 0.35].forEach((cz) => {
    const topCoil = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 2.02, 12), coilMat);
    topCoil.rotation.z = Math.PI / 2;
    topCoil.position.set(0, 1.66, cz);
    const botCoil = topCoil.clone();
    botCoil.position.y = 0.22;
    ovenGroup.add(topCoil, botCoil);
  });

  // Brass control bezel frame & hinged CRYSTAL-CLEAR glass door with brushed steel tubular handle + standoffs
  const doorPivot = new THREE.Group();
  doorPivot.position.set(0, 0.12, 0.87);
  const glassPane = new THREE.Mesh(new THREE.BoxGeometry(2.14, 1.54, 0.03), glassDoorMat);
  glassPane.position.set(0, 0.80, 0);
  const frameTop = new THREE.Mesh(createRoundedBoxGeo(2.28, 0.09, 0.08, 0.015, 2), accentMat);
  frameTop.position.set(0, 1.59, 0);
  const frameBot = frameTop.clone(); frameBot.position.y = 0.02;
  const frameSideL = new THREE.Mesh(createRoundedBoxGeo(0.09, 1.62, 0.08, 0.015, 2), accentMat);
  frameSideL.position.set(-1.10, 0.80, 0);
  const frameSideR = frameSideL.clone(); frameSideR.position.x = 1.10;
  const handleBar = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.62, 18), steelMat);
  handleBar.rotation.z = Math.PI / 2; handleBar.position.set(0, 1.46, 0.15);
  [-0.68, 0.68].forEach((sx) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.13, 12), accentMat);
    post.rotation.x = Math.PI / 2; post.position.set(sx, 1.46, 0.08);
    doorPivot.add(post);
  });
  doorPivot.add(glassPane, frameTop, frameBot, frameSideL, frameSideR, handleBar);
  ovenGroup.add(doorPivot);

  // Sliding Multi-Bar Wire Rack + Rimmed Metallic Baking Sheet + Parchment Paper + Dynamic 3D Pastry Dough!
  const trayGroup = new THREE.Group();
  trayGroup.position.set(0, 0.40, 0.0);
  for (let w = -5; w <= 5; w++) {
    const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 1.24, 6), steelMat);
    wire.rotation.x = Math.PI / 2;
    wire.position.set(w * 0.17, -0.022, 0);
    trayGroup.add(wire);
  }
  const traySheet = new THREE.Mesh(createRoundedBoxGeo(1.78, 0.042, 1.24, 0.012, 2), steelMat);
  const parchmentSheet = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.012, 1.10), new THREE.MeshStandardMaterial({ color: 0xf4ead8, map: parchmentTex, roughness: 0.90 }));
  parchmentSheet.position.y = 0.026;
  const ovenPastryMat = new THREE.MeshStandardMaterial({
    color: 0xf5ebd4,
    map: chouxCrustMaps.map,
    bumpMap: chouxCrustMaps.bumpMap,
    bumpScale: 0.024,
    roughnessMap: chouxCrustMaps.roughnessMap,
    roughness: 0.62
  });
  const ovenPastryHolder = new THREE.Group();
  ovenPastryHolder.position.y = 0.032;
  trayGroup.add(traySheet, parchmentSheet, ovenPastryHolder);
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
  const espBody = new THREE.Mesh(createRoundedBoxGeo(1.62, 1.32, 0.96, 0.045, 3), frostedDarkMat);
  espBody.position.set(0, 0.72, -0.25);
  const espFrontPanel = new THREE.Mesh(createRoundedBoxGeo(1.48, 0.72, 0.08, 0.02, 2), steelMat);
  espFrontPanel.position.set(0, 0.96, 0.24);
  const espTrim = new THREE.Mesh(createRoundedBoxGeo(1.66, 0.12, 1.00, 0.02, 2), accentMat);
  espTrim.position.set(0, 1.40, -0.25);
  const railBar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.56, 10), steelMat);
  railBar.rotation.z = Math.PI / 2; railBar.position.set(0, 1.56, 0.20);
  // Analog pressure gauge + brass grouphead + portafilter walnut handle + slatted drip tray
  const gaugeRing = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.05, 22), accentMat);
  gaugeRing.rotation.x = Math.PI / 2; gaugeRing.position.set(-0.46, 1.02, 0.30);
  const gaugeFace = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.078, 0.055, 20), new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.3 }));
  gaugeFace.rotation.x = Math.PI / 2; gaugeFace.position.set(-0.46, 1.02, 0.30);
  const espHead = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.28, 22), accentMat);
  espHead.position.set(0, 0.92, 0.36);
  const pfHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, 0.42, 12), new THREE.MeshStandardMaterial({ color: 0x5c3822, roughness: 0.42 }));
  pfHandle.rotation.x = Math.PI / 2; pfHandle.position.set(0, 0.84, 0.62);
  const steamWand = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.48, 10), steelMat);
  steamWand.position.set(0.46, 0.72, 0.36); steamWand.rotation.z = -0.22;
  const dripTray = new THREE.Mesh(createRoundedBoxGeo(1.56, 0.12, 0.68, 0.02, 2), steelMat);
  dripTray.position.set(0, 0.06, 0.36);
  const espCup = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.42, 24), ceramicBowlMat);
  espCup.position.set(0, 0.32, 0.36);
  const espStreamMat = new THREE.MeshStandardMaterial({ color: 0x6f381a, emissive: 0x3b1808, emissiveIntensity: 0.25, roughness: 0.18 });
  const espStream = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.56, 10), espStreamMat);
  espStream.position.set(0, 0.62, 0.36);
  espStream.visible = false;
  const espLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.20, 0.06, 22), espStreamMat);
  espLiquid.position.set(0, 0.28, 0.36);
  coffeeStation.add(espBody, espFrontPanel, espTrim, railBar, gaugeRing, gaugeFace, espHead, pfHandle, steamWand, dripTray, espCup, espStream, espLiquid);
  artScene.add(coffeeStation);

  const gelatoStation = new THREE.Group();
  gelatoStation.position.set(-0.15, 0.88, -0.25);
  gelatoStation.visible = false;
  const churnBase = new THREE.Mesh(createRoundedBoxGeo(1.78, 0.28, 1.56, 0.05, 3), frostedPlasticMat);
  churnBase.position.y = 0.14;
  const churnTub = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.72, 0.62, 36), steelMat);
  churnTub.position.y = 0.48;
  const churnRing = new THREE.Mesh(new THREE.TorusGeometry(0.77, 0.045, 12, 36), accentMat);
  churnRing.rotation.x = Math.PI / 2;
  churnRing.position.y = 0.78;
  const gelatoFillMat = new THREE.MeshPhysicalMaterial({ color: creamColorHex, bumpMap: creamBump, bumpScale: 0.012, roughness: 0.26, clearcoat: 0.24 });
  const gelatoFill = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.64, 0.34, 32), gelatoFillMat);
  gelatoFill.position.y = 0.50;
  const churnPaddle = new THREE.Mesh(createRoundedBoxGeo(1.22, 0.12, 0.08, 0.02, 2), steelMat);
  churnPaddle.position.y = 0.72;
  gelatoStation.add(churnBase, churnTub, churnRing, gelatoFill, churnPaddle);
  artScene.add(gelatoStation);

  // =========================================================================
  // STATION 3: ROTATABLE BESPOKE DESSERT CONTAINER TURNTABLE (`x = 2.45, z = 0.20`)
  // =========================================================================
  const turntableGroup = new THREE.Group();
  turntableGroup.position.set(2.45, 0.88, 0.20);
  const containerHolder = new THREE.Group();
  const targetDessertGroup = new THREE.Group();
  targetDessertGroup.position.y = 0.33;
  const decorationsGroup = new THREE.Group();
  decorationsGroup.position.y = 0.33;
  // Soft pulsing golden 3D guide ring showing where the next curated chef step snaps!
  const guideRingMat = new THREE.MeshBasicMaterial({ color: 0xffe07c, transparent: true, opacity: 0.72 });
  const guideRingMesh = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.018, 10, 48), guideRingMat);
  guideRingMesh.rotation.x = Math.PI / 2;
  guideRingMesh.visible = false;
  turntableGroup.add(containerHolder, targetDessertGroup, decorationsGroup, guideRingMesh);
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
  function buildRecipeBaseMesh(shape, mat, includeGlaze = true) {
    const g = new THREE.Group();
    if (shape === 'courtesan') {
      const tiers = [
        { r: 0.40, y: 0.24, beads: 14, capH: 0.15 },
        { r: 0.28, y: 0.62, beads: 12, capH: 0.11 },
        { r: 0.18, y: 0.90, beads: 9, capH: 0.08 }
      ];
      tiers.forEach((t, ti) => {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(t.r, 28, 20), mat);
        puff.scale.y = 0.78;
        puff.position.y = t.y;
        g.add(puff);
        if (includeGlaze) {
          // Iconic Mendl's pastel glaze icing cap draped on each tier + piped cream bead collar
          const glaze = new THREE.Mesh(
            new THREE.SphereGeometry(t.r * 1.025, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.44),
            creamMat
          );
          glaze.scale.y = 0.78;
          glaze.position.y = t.y + 0.008;
          g.add(glaze);
          if (ti < tiers.length - 1) {
            const collarR = t.r * 0.76;
            const collarY = t.y + t.r * 0.56;
            for (let b = 0; b < t.beads; b++) {
              const ba = (b / t.beads) * Math.PI * 2;
              const bead = new THREE.Mesh(new THREE.SphereGeometry(0.052 - ti * 0.01, 10, 8), creamMat);
              bead.position.set(Math.cos(ba) * collarR, collarY, Math.sin(ba) * collarR);
              g.add(bead);
            }
          }
        }
      });
    } else if (shape === 'ispahan') {
      const botShell = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.55, 0.16, 32), mat);
      botShell.position.y = 0.09;
      const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.18, 32), creamMat);
      fill.position.y = 0.25;
      const topShell = new THREE.Mesh(new THREE.SphereGeometry(0.58, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), mat);
      topShell.scale.y = 0.46;
      topShell.position.y = 0.34;
      g.add(botShell, fill, topShell);
    } else if (shape === 'saintHonore' || shape === 'victoriaSponge') {
      const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.60, 0.24, 32), mat);
      b1.position.y = 0.12;
      const mid = new THREE.Mesh(new THREE.CylinderGeometry(0.59, 0.59, 0.12, 32), creamMat);
      mid.position.y = 0.30;
      const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.60, 0.60, 0.22, 32), mat);
      b2.position.y = 0.46;
      g.add(b1, mid, b2);
    } else if (shape === 'scones') {
      [-0.36, 0.36].forEach((sx) => {
        const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.30, 0.38, 22), mat);
        sc.position.set(sx, 0.19, 0);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), mat);
        cap.scale.y = 0.45;
        cap.position.set(sx, 0.36, 0);
        g.add(sc, cap);
      });
    } else if (shape === 'cannele') {
      [[-0.34, -0.22], [0.34, -0.22], [0, 0.34]].forEach(([cx, cz]) => {
        const c = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.44, 14), mat);
        c.position.set(cx, 0.22, cz);
        g.add(c);
      });
    } else if (shape === 'cup' || shape === 'mug') {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.34, 0.72, 28), new THREE.MeshStandardMaterial({ color: shape === 'mug' ? 0xb92232 : 0xfaf6f0, roughness: 0.24 }));
      cup.position.y = 0.36;
      const foam = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.08, 26), creamMat);
      foam.position.y = 0.72;
      g.add(cup, foam);
    } else if (shape === 'cone') {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.92, 24), new THREE.MeshStandardMaterial({ color: 0xd99b52, roughness: 0.74 }));
      cone.rotation.x = Math.PI;
      cone.position.y = 0.46;
      const scoop = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 18), gelatoFillMat);
      scoop.position.y = 0.94;
      g.add(cone, scoop);
    } else {
      // Crystal gelato sundae glass
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.22, 0.64, 24), new THREE.MeshStandardMaterial({ color: 0xe6f6ff, transparent: true, opacity: 0.42, roughness: 0.1 }));
      glass.position.y = 0.34;
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.40, 24, 18), gelatoFillMat);
      ball.position.y = 0.68;
      g.add(glass, ball);
    }
    return g;
  }

  // All ornaments built with bottom contact STRICTLY at local y = 0 so surface placement never sinks/clips!
  function buildOrnamentMesh(toolId, colorHex) {
    const g = new THREE.Group();
    if (toolId === 'creamSwirl') {
      const m = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.28 });
      const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.036, 12, 24), m);
      r1.rotation.x = Math.PI / 2; r1.position.y = 0.032;
      const r2 = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.029, 12, 22), m);
      r2.rotation.x = Math.PI / 2; r2.position.y = 0.078;
      const tip = new THREE.Mesh(new THREE.LatheGeometry([
        new THREE.Vector2(0, 0.16),
        new THREE.Vector2(0.018, 0.12),
        new THREE.Vector2(0.042, 0.08),
        new THREE.Vector2(0, 0.08)
      ], 18), m);
      g.add(r1, r2, tip);
      g.userData.surfaceOffset = 0.008;
    } else if (toolId === 'gelatoPetal') {
      const m = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.22 });
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.11, 18, 12), m);
      p.scale.set(1.2, 0.28, 0.85);
      p.position.y = 0.032;
      p.rotation.x = 0.28;
      g.add(p);
      g.userData.surfaceOffset = 0.006;
    } else if (toolId === 'strawberry') {
      // Plump LatheGeometry red berry with golden seeds + star calyx crown sitting tilted cleanly ON surface!
      const berryMat = new THREE.MeshStandardMaterial({ color: 0xd91a32, roughness: 0.24 });
      const bPts = [
        new THREE.Vector2(0, 0.175),
        new THREE.Vector2(0.038, 0.16),
        new THREE.Vector2(0.076, 0.12),
        new THREE.Vector2(0.086, 0.075),
        new THREE.Vector2(0.068, 0.032),
        new THREE.Vector2(0.025, 0.006),
        new THREE.Vector2(0, 0)
      ];
      const berry = new THREE.Mesh(new THREE.LatheGeometry(bPts, 20), berryMat);
      berry.position.y = 0.04;
      berry.rotation.z = 0.25;
      const seedMat = new THREE.MeshStandardMaterial({ color: 0xf4cf6b, roughness: 0.4 });
      for (let s = 0; s < 10; s++) {
        const a = (s / 10) * Math.PI * 2;
        const h = s % 2 === 0 ? 0.065 : 0.105;
        const sr = s % 2 === 0 ? 0.075 : 0.066;
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.007, 6, 5), seedMat);
        dot.position.set(Math.cos(a) * sr, h, Math.sin(a) * sr);
        berry.add(dot);
      }
      const leafMat = new THREE.MeshStandardMaterial({ color: 0x2f7d32, roughness: 0.62 });
      for (let l = 0; l < 5; l++) {
        const la = (l / 5) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.034, 8, 6), leafMat);
        leaf.scale.set(1.35, 0.22, 0.55);
        leaf.position.set(Math.cos(la) * 0.038, 0.015, Math.sin(la) * 0.038);
        leaf.rotation.y = -la;
        leaf.rotation.z = -0.25;
        berry.add(leaf);
      }
      // Invert so calyx sits cleanly on the bottom/outside side and plump red tip rises outward!
      berry.rotation.x = 0.6;
      g.add(berry);
      g.userData.surfaceOffset = 0.012;
    } else if (toolId === 'rose') {
      const rMat = new THREE.MeshStandardMaterial({ color: 0xd9264c, roughness: 0.36 });
      const innerMat = new THREE.MeshStandardMaterial({ color: 0xef4e70, roughness: 0.32 });
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const pet = new THREE.Mesh(new THREE.SphereGeometry(0.056, 12, 8), rMat);
        pet.scale.set(1.05, 0.72, 0.35);
        pet.position.set(Math.cos(a) * 0.052, 0.048, Math.sin(a) * 0.052);
        pet.rotation.y = -a + Math.PI / 2;
        pet.rotation.x = 0.42;
        g.add(pet);
      }
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.4;
        const pet = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), innerMat);
        pet.scale.set(0.95, 0.85, 0.35);
        pet.position.set(Math.cos(a) * 0.025, 0.068, Math.sin(a) * 0.025);
        pet.rotation.y = -a + Math.PI / 2;
        g.add(pet);
      }
      const bud = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 8), innerMat);
      bud.position.y = 0.072;
      g.add(bud);
      g.userData.surfaceOffset = 0.008;
    } else if (toolId === 'blueberry') {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.054, 14, 12), new THREE.MeshStandardMaterial({ color: 0x2c3b8e, roughness: 0.28 }));
      b.scale.y = 0.86;
      b.position.y = 0.046;
      const crown = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.006, 6, 10), new THREE.MeshStandardMaterial({ color: 0x1a2254 }));
      crown.rotation.x = Math.PI / 2;
      crown.position.y = 0.090;
      g.add(b, crown);
      g.userData.surfaceOffset = 0.004;
    } else if (toolId === 'macaron') {
      const m = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.42 });
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.098, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), m);
      top.scale.y = 0.46;
      top.position.y = 0.065;
      const bot = new THREE.Mesh(new THREE.SphereGeometry(0.098, 22, 12, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), m);
      bot.scale.y = 0.44;
      bot.position.y = 0.043;
      const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.092, 0.028, 22), new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.35 }));
      fill.position.y = 0.054;
      g.add(top, fill, bot);
      g.userData.surfaceOffset = 0.006;
    } else if (toolId === 'goldLeaf') {
      const foilMat = new THREE.MeshStandardMaterial({ color: 0xf4c958, roughness: 0.22, metalness: 0.72, side: THREE.DoubleSide });
      const f1 = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.008, 0.068), foilMat);
      f1.position.set(0, 0.018, 0); f1.rotation.set(0.18, 0.4, -0.12);
      const f2 = new THREE.Mesh(new THREE.BoxGeometry(0.062, 0.008, 0.045), foilMat);
      f2.position.set(0.032, 0.028, 0.018); f2.rotation.set(-0.22, -0.35, 0.2);
      g.add(f1, f2);
      g.userData.surfaceOffset = 0.010;
    } else if (toolId === 'chocoRoll') {
      const rMat = new THREE.MeshStandardMaterial({ color: 0x522e1d, roughness: 0.28 });
      const r = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.28, 14), rMat);
      r.position.y = 0.14;
      r.rotation.z = 0.26;
      g.add(r);
      g.userData.surfaceOffset = 0.006;
    } else if (toolId === 'mint') {
      const mMat = new THREE.MeshStandardMaterial({ color: 0x3b8f3e, roughness: 0.58 });
      [-0.048, 0.048].forEach((mx) => {
        const l = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 8), mMat);
        l.scale.set(1.42, 0.18, 0.68);
        l.position.set(mx, 0.028, 0);
        l.rotation.z = mx > 0 ? 0.28 : -0.28;
        g.add(l);
      });
      g.userData.surfaceOffset = 0.010;
    } else if (toolId === 'pearl') {
      const pMat = new THREE.MeshStandardMaterial({ color: 0xf6d46b, roughness: 0.18, metalness: 0.55 });
      [[0, 0.028, 0, 0.028], [0.038, 0.022, 0.018, 0.022], [-0.032, 0.022, 0.026, 0.022]].forEach(([x, y, z, r]) => {
        const p = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), pMat);
        p.position.set(x, y, z);
        g.add(p);
      });
      g.userData.surfaceOffset = 0.006;
    } else {
      const gMat = new THREE.MeshStandardMaterial({ color: 0xbd7134, roughness: 0.68 });
      const iMat = new THREE.MeshStandardMaterial({ color: 0xfff8f2, roughness: 0.35 });
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.068, 0.12, 12), gMat);
      body.scale.z = 0.38; body.position.y = 0.068;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 12), gMat);
      head.scale.z = 0.48; head.position.y = 0.165;
      const btn1 = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), iMat);
      btn1.position.set(0, 0.095, 0.026);
      const btn2 = btn1.clone(); btn2.position.y = 0.055;
      [-0.018, 0.018].forEach((ex) => {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.009, 6, 6), iMat);
        eye.position.set(ex, 0.175, 0.027);
        g.add(eye);
      });
      g.add(body, head, btn1, btn2);
      g.userData.surfaceOffset = 0.022;
    }
    return g;
  }

  function rebuildOvenAndTurntableMeshes() {
    while (ovenPastryHolder.children.length > 0) ovenPastryHolder.remove(ovenPastryHolder.children[0]);
    while (containerHolder.children.length > 0) containerHolder.remove(containerHolder.children[0]);
    while (targetDessertGroup.children.length > 0) targetDessertGroup.remove(targetDessertGroup.children[0]);

    const shape = activeRecipe.shape;
    const isSponge = shape === 'victoriaSponge' || shape === 'scones';
    const texPack = isSponge ? spongeCrumbMaps : chouxCrustMaps;
    ovenPastryMat.map = texPack.map;
    ovenPastryMat.bumpMap = texPack.bumpMap;
    ovenPastryMat.bumpScale = isSponge ? 0.032 : 0.022;
    ovenPastryMat.roughnessMap = texPack.roughnessMap;
    ovenPastryMat.roughness = isSponge ? 0.88 : 0.50;
    ovenPastryMat.needsUpdate = true;

    const ovenMesh = buildArtisanRecipeMesh(shape, ovenPastryMat, creamMat, gelatoFillMat, false, sharedMats, activeRecipe.id);
    if (shape === 'courtesan') ovenMesh.scale.setScalar(0.82);
    ovenPastryHolder.add(ovenMesh);

    // Swap bespoke textured container for this exact dessert!
    containerHolder.add(buildDessertContainer(shape, sharedMats));
    const topY = getContainerTopY(shape);
    targetDessertGroup.position.y = topY;
    decorationsGroup.position.y = topY;

    const finalMat = new THREE.MeshStandardMaterial({
      color: bakeLockedColor.clone(),
      map: texPack.map,
      bumpMap: texPack.bumpMap,
      bumpScale: isSponge ? 0.034 : 0.022,
      roughnessMap: texPack.roughnessMap,
      roughness: isSponge ? 0.88 : 0.44
    });
    targetDessertGroup.add(buildArtisanRecipeMesh(shape, finalMat, creamMat, gelatoFillMat, false, sharedMats, activeRecipe.id));
  }

  function updateGuideRing() {
    const steps = getRecipePlatingSteps(activeRecipe.shape);
    if (stage === 'decorate' && decoMode === 'guided' && guidedStepIdx < steps.length) {
      const s = steps[guidedStepIdx];
      guideRingMesh.visible = true;
      guideRingMesh.position.y = getContainerTopY(activeRecipe.shape) + s.guideY;
      guideRingMesh.scale.setScalar(s.guideR);
    } else {
      guideRingMesh.visible = false;
    }
  }

  function applyNextGuidedStep() {
    const steps = getRecipePlatingSteps(activeRecipe.shape);
    if (guidedStepIdx >= steps.length) return false;
    const stepMeta = steps[guidedStepIdx];
    const grp = buildPlatingStepGroup(activeRecipe.shape, guidedStepIdx, creamColorHex, creamBump, sharedMats, activeRecipe.id);
    grp.scale.setScalar(0.12);
    grp.userData.popT = 0;
    decorationsGroup.add(grp);
    guidedGroups.push(grp);
    decoUndoList.push(grp);
    guidedStepIdx += 1;
    decoCount = decoUndoList.length;
    onPlayChime?.();
    updateGuideRing();
    if (guidedStepIdx >= steps.length) {
      onShowToast?.(`✨ 「${activeRecipe.name}」主厨 5 步精裱完成！点击「完成装盘！」或切到「自由补加点缀」再加小饰品～`, 3600);
    } else {
      onShowToast?.(`✓ 第 ${guidedStepIdx}/${steps.length} 步已精准就位：${stepMeta.emoji} ${stepMeta.label}`, 2000);
    }
    renderStagePanel();
    return true;
  }

  function finishAllGuidedSteps() {
    const steps = getRecipePlatingSteps(activeRecipe.shape);
    let added = false;
    while (guidedStepIdx < steps.length) {
      const grp = buildPlatingStepGroup(activeRecipe.shape, guidedStepIdx, creamColorHex, creamBump, sharedMats, activeRecipe.id);
      grp.scale.setScalar(0.12);
      grp.userData.popT = 0;
      decorationsGroup.add(grp);
      guidedGroups.push(grp);
      decoUndoList.push(grp);
      guidedStepIdx += 1;
      added = true;
    }
    decoCount = decoUndoList.length;
    updateGuideRing();
    if (added) {
      onPlayChime?.();
      renderStagePanel();
    }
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

    // Shift camera slightly right (+x) of each station so the hero sits centered in the open left 72% viewport!
    if (stage === 'mix') {
      tgtCamPos.set(-1.95, 2.52, 4.15);
      tgtCamLook.set(-2.02, 1.62, 0.15);
    } else if (stage === 'bake') {
      tgtCamPos.set(0.32, 1.98, 3.72);
      tgtCamLook.set(0.28, 1.72, -0.35);
      ovenGroup.visible = activeRecipe.mode === 'bake';
      coffeeStation.visible = activeRecipe.mode === 'coffee';
      gelatoStation.visible = activeRecipe.mode === 'gelato';
    } else if (stage === 'decorate') {
      tgtCamPos.set(2.92, 2.38, 3.75);
      tgtCamLook.set(2.86, 1.56, 0.20);
      rebuildOvenAndTurntableMeshes();
    } else {
      tgtCamPos.set(2.92, 2.26, 3.95);
      tgtCamLook.set(2.86, 1.58, 0.20);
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
    buildVenueStageProp(venueKey);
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
    guidedStepIdx = 0;
    guidedGroups.length = 0;
    while (decorationsGroup.children.length > 0) decorationsGroup.remove(decorationsGroup.children[0]);
    creamSwirlGroup.scale.set(0.92, 0.16, 0.92);
    ovenPastryMat.color.copy(cRaw);
    ovenPastryHolder.scale.set(1, 1, 1);
    rebuildOvenAndTurntableMeshes();
    updateGuideRing();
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
        rebuildOvenAndTurntableMeshes();
        renderCreamSwatches();
      });
      creamSwatchGrid.appendChild(sw);
    });
  }

  function addDecorationAtLocal(localPt, normalVec) {
    const orn = buildArtisanOrnamentMesh(activeDecoTool, creamColorHex, creamBump);
    const n = normalVec ? normalVec.clone().normalize() : new THREE.Vector3(0, 1, 0);
    const offset = orn.userData.surfaceOffset || 0.008;
    orn.position.copy(localPt).addScaledVector(n, offset);
    orn.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), n);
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
      const steps = getRecipePlatingSteps(activeRecipe.shape);
      const nextStep = steps[guidedStepIdx] || null;
      const pct = Math.round((guidedStepIdx / steps.length) * 100);
      stageBody.innerHTML = `
        <div class="art-row-2" style="margin-bottom:6px;">
          <button id="btn-art-mode-guided" type="button" class="art-sub-btn${decoMode === 'guided' ? ' gold' : ''}">🎯 主厨定点精裱</button>
          <button id="btn-art-mode-free" type="button" class="art-sub-btn${decoMode === 'free' ? ' gold' : ''}">🎨 自由补加点缀</button>
        </div>
        ${decoMode === 'guided' ? `
          <div class="art-desc">点一下自动<b>精准落位</b>到金圈示范位置（可随时换顶部色板做撞色花瓣），零手抖也能做出名店橱窗级成品！</div>
          <div class="art-meter-wrap">
            <div class="art-meter-label"><span>主厨精裱进度</span><b>${guidedStepIdx} / ${steps.length} 步</b></div>
            <div class="art-meter"><div class="art-meter-fill" style="width:${pct}%"></div></div>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;margin:6px 0;">
            ${steps.map((s, idx) => `
              <div style="font-size:11px;padding:4px 8px;border-radius:8px;display:flex;justify-content:space-between;background:${idx < guidedStepIdx ? 'rgba(92,184,116,0.22)' : idx === guidedStepIdx ? 'rgba(226,182,92,0.24)' : 'rgba(255,255,255,0.05)'};border:1px solid ${idx === guidedStepIdx ? 'rgba(226,182,92,0.65)' : 'rgba(255,255,255,0.08)'};color:${idx < guidedStepIdx ? '#b6f2c4' : idx === guidedStepIdx ? '#ffe9b2' : '#c8bec4'};">
                <span>${idx < guidedStepIdx ? '✓' : idx + 1 + '.'} ${s.emoji} ${s.label}</span>
              </div>
            `).join('')}
          </div>
          ${nextStep ? `<button id="btn-art-guide-next" type="button" class="art-primary-btn">✨ 执行第 ${guidedStepIdx + 1} 步：${nextStep.emoji} ${nextStep.label}</button>` : `<button id="btn-art-guide-done" type="button" class="art-sub-btn gold" disabled>🎉 全部 5 步精裱已完成！</button>`}
          <div class="art-row-2" style="margin-top:6px;">
            <button id="btn-art-guide-auto" type="button" class="art-sub-btn">⚡ 一键补齐余下</button>
            <button id="btn-art-deco-undo" type="button" class="art-sub-btn">↩ 撤销上一步</button>
          </div>
          <div class="art-row-2" style="margin-top:6px;">
            <button id="btn-art-deco-clear" type="button" class="art-sub-btn">🧹 重做装饰</button>
            <button id="btn-art-finish" type="button" class="art-primary-btn">🏆 完成装盘！</button>
          </div>
        ` : `
          <div class="art-desc">选好装饰后，<b>直接点击 3D 甜点表面</b> 自由补加点缀（拖拽可 360° 旋转转盘）！</div>
          <div class="art-deco-grid">
            ${DECORATION_TOOLS.map((t) => `<button type="button" class="art-deco-btn${activeDecoTool === t.id ? ' active' : ''}" data-deco="${t.id}">${t.emoji} ${t.label}</button>`).join('')}
          </div>
          <div class="art-meter-label" style="margin:6px 0;"><span>已添加装饰</span><b><span id="art-deco-count">${decoCount}</span> 件/步</b></div>
          <div class="art-row-2">
            <button id="btn-art-deco-quick" type="button" class="art-sub-btn">➕ 顶部加一件</button>
            <button id="btn-art-deco-undo" type="button" class="art-sub-btn">↩ 撤销上一件</button>
          </div>
          <div class="art-row-2" style="margin-top:6px;">
            <button id="btn-art-deco-clear" type="button" class="art-sub-btn">🧹 清空装饰</button>
            <button id="btn-art-finish" type="button" class="art-primary-btn">🏆 完成装盘！</button>
          </div>
        `}
      `;
      updateGuideRing();
      document.getElementById('btn-art-mode-guided')?.addEventListener('click', () => {
        decoMode = 'guided'; updateGuideRing(); renderStagePanel();
      });
      document.getElementById('btn-art-mode-free')?.addEventListener('click', () => {
        decoMode = 'free'; updateGuideRing(); renderStagePanel();
      });
      document.getElementById('btn-art-guide-next')?.addEventListener('click', () => applyNextGuidedStep());
      document.getElementById('btn-art-guide-auto')?.addEventListener('click', () => finishAllGuidedSteps());
      document.querySelectorAll('.art-deco-btn').forEach((b) => {
        b.addEventListener('click', () => {
          activeDecoTool = b.dataset.deco;
          renderStagePanel();
        });
      });
      document.getElementById('btn-art-deco-quick')?.addEventListener('click', () => {
        const ang = decoCount * 1.15;
        const r = activeRecipe.shape === 'cone' ? 0.24 : 0.34;
        const yTop = activeRecipe.shape === 'courtesan' ? 0.98 : activeRecipe.shape === 'cone' ? 1.08 : activeRecipe.shape === 'cup' || activeRecipe.shape === 'mug' ? 0.78 : 0.60;
        addDecorationAtLocal(new THREE.Vector3(Math.cos(ang) * r, yTop, Math.sin(ang) * r), new THREE.Vector3(0, 1, 0));
      });
      document.getElementById('btn-art-deco-undo')?.addEventListener('click', () => {
        const last = decoUndoList.pop();
        if (last) {
          decorationsGroup.remove(last);
          if (guidedGroups[guidedGroups.length - 1] === last) {
            guidedGroups.pop();
            guidedStepIdx = Math.max(0, guidedStepIdx - 1);
          }
        }
        decoCount = decoUndoList.length;
        updateGuideRing();
        renderStagePanel();
      });
      document.getElementById('btn-art-deco-clear')?.addEventListener('click', () => {
        while (decorationsGroup.children.length > 0) decorationsGroup.remove(decorationsGroup.children[0]);
        decoUndoList.length = 0;
        guidedGroups.length = 0;
        guidedStepIdx = 0;
        decoCount = 0;
        updateGuideRing();
        renderStagePanel();
      });
      document.getElementById('btn-art-finish')?.addEventListener('click', () => {
        if (guidedStepIdx === 0 && decoUndoList.length === 0) {
          finishAllGuidedSteps();
        }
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

    if (decoMode === 'guided') {
      applyNextGuidedStep();
      return;
    }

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
    if (!envReady) {
      const envTex = createStudioPMREMEnvironment(renderer);
      if (envTex) {
        artScene.environment = envTex;
        if ('environmentIntensity' in artScene) artScene.environmentIntensity = 0.85;
      }
      envReady = true;
    }
    const stepDt = Math.min(dt || 0.016, 0.05);

    // Camera smooth transition
    camPos.lerp(tgtCamPos, Math.min(1, stepDt * 6.5));
    camTarget.lerp(tgtCamLook, Math.min(1, stepDt * 6.5));
    artCamera.position.copy(camPos);
    artCamera.lookAt(camTarget);

    // Stage 1: 3D Electric Hand Mixer Animation!
    if (isMixing && stage === 'mix') {
      mixProgress = Math.min(100, mixProgress + stepDt * 34.0);
      handMixerGroup.position.set(Math.cos(elapsed * 7.5) * 0.14, 0.96, Math.sin(elapsed * 7.5) * 0.14);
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
      handMixerGroup.position.lerp(new THREE.Vector3(0, 1.24, 0), Math.min(1, stepDt * 6.0));
      splashPts.material.opacity = 0.0;
    }
    const swirlK = mixProgress / 100;
    creamSwirlGroup.scale.set(0.92 + swirlK * 0.24, 0.16 + swirlK * 1.18, 0.92 + swirlK * 0.24);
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
    ovenLamp.intensity = (stage === 'bake' && bakeRunning) ? 1.65 : 0.85;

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
    containerHolder.rotation.y = turntableSpin;
    targetDessertGroup.rotation.y = turntableSpin;
    decorationsGroup.rotation.y = turntableSpin;
    if (guideRingMesh.visible) {
      guideRingMat.opacity = 0.45 + Math.sin(elapsed * 4.2) * 0.28;
    }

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
