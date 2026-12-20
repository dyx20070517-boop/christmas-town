import * as THREE from 'three';
import { createRoundedBoxGeo } from './models/proModelingKit.js?v=202612080135';
import {
  createSpongeSideCrumbMaps,
  createChouxCrustMaps,
  createStarTipSpiralGeometry,
  createCreamMicroBumpMap,
  buildRealStrawberryMesh,
  buildRealMacaronMesh,
  buildLayeredShortcakeSliceMesh
} from './artisanFoodCraft.js?v=202612211100';

/**
 * Parisian Boulangerie & Espresso Bar 3D Simulator ("Kebab Chefs! Bakery DLC" Inspired)
 * Triggered by double-clicking the Parisian Boulangerie building or clicking `🥐 面包房`.
 * Features:
 *  - Authentic European striped wallpaper, floral mosaic tile floor, brass gramophone, glass showcase & candlelit dining tables
 *  - Cream-yellow `Espressa` commercial espresso machine with portafilter, gauge, steam wand & rosetta leaf-art lattes
 *  - Streamlined 3-step Bakery DLC flow: Packaged Ingredients Mixing Bowl -> Dough Shaping Machine -> Glowing Deck Oven -> Full Display Counter
 *  - 8 Sculpted glossy 3D pastries: glazed apple pie, chocolate croissants, cinnamon rolls, cupcakes, salted pretzels, macarons, baguettes, berry cake
 */

const COINS_KEY = 'christmas_town_bakery_coins_v1';
const BAKED_COUNT_KEY = 'christmas_town_bakery_baked_v1';

const RECIPES = [
  {
    id: 'applePie',
    name: '焦糖脆壳苹果派',
    icon: '🍎',
    price: 38,
    ingLabels: ['🧀 酥皮面粉包', '🧈 牧场黄油块', '🍎 肉桂焦糖苹果馅'],
    doughHex: 0xe6c387,
    bakeSec: 2.6
  },
  {
    id: 'croissant',
    name: '巧克力牛角包',
    icon: '🥐',
    price: 34,
    ingLabels: ['🌾 法式高筋粉包', '🧈 发酵起酥黄油', '🍫 比利时黑巧酱'],
    doughHex: 0xebd19c,
    bakeSec: 2.4
  },
  {
    id: 'cinnamonRoll',
    name: '糖霜肉桂卷',
    icon: '🌀',
    price: 32,
    ingLabels: ['🌾 柔麦粉包', '🍯 锡兰肉桂红糖', '🥛 香草糖霜奶酱'],
    doughHex: 0xdfb982,
    bakeSec: 2.5
  },
  {
    id: 'cupcake',
    name: '奶油杯子蛋糕',
    icon: '🧁',
    price: 30,
    ingLabels: ['🍰 戚风预拌粉', '🥚 鲜蛋黄油包', '🍋 柠檬香草奶油'],
    doughHex: 0xf4dc98,
    bakeSec: 2.3
  },
  {
    id: 'pretzel',
    name: '海盐椒盐卷饼',
    icon: '🥨',
    price: 28,
    ingLabels: ['🌾 烘焙麦粉包', '🧂 阿尔卑斯海盐', '🧈 焦糖碱水液'],
    doughHex: 0xdab276,
    bakeSec: 2.2
  },
  {
    id: 'macaron',
    name: '双色法式马卡龙',
    icon: '🟢',
    price: 42,
    ingLabels: ['🌰 杏仁TPT粉包', '🍋 柠檬蛋白霜', '🍵 开心果甘纳许'],
    doughHex: 0xf3e5b5,
    bakeSec: 2.4
  },
  {
    id: 'baguette',
    name: '法式割纹长棍',
    icon: '🥖',
    price: 26,
    ingLabels: ['🌾 T65法棍粉', '💧 天然酵头包', '🧂 细海盐粒'],
    doughHex: 0xe6cfa4,
    bakeSec: 2.5
  },
  {
    id: 'berryCake',
    name: '草莓鲜奶切片',
    icon: '🍰',
    price: 45,
    ingLabels: ['🍰 绵软海绵胚料', '🥛 动物淡奶油', '🍓 鲜红树莓果酱'],
    doughHex: 0xf7cfd6,
    bakeSec: 2.4
  }
];

const CUSTOMERS = ['帕丁顿熊', '雪山小狐狸', '圣诞老人', '姜饼人', '北极小企鹅', '小松鼠'];

function loadInt(key, fallback) {
  try {
    const v = parseInt(localStorage.getItem(key) || String(fallback), 10);
    return Number.isFinite(v) ? v : fallback;
  } catch {
    return fallback;
  }
}

function saveInt(key, val) {
  try {
    localStorage.setItem(key, String(val));
  } catch {
    // ignore storage quota
  }
}

// =========================================================================
// PROCEDURAL BAKERY & CAFÉ TEXTURES
// =========================================================================
function createStripedWallpaperTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ede3cf';
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = '#d3cfb7';
  for (let x = 0; x < 512; x += 64) {
    ctx.fillRect(x, 0, 32, 512);
  }
  ctx.fillStyle = 'rgba(130, 118, 92, 0.06)';
  for (let i = 0; i < 600; i++) {
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 2);
  return tex;
}

function createMosaicFloorTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#6f7964';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = '#d8cfb8';
  ctx.lineWidth = 6;
  const step = 128;
  for (let y = 0; y < 512; y += step) {
    for (let x = 0; x < 512; x += step) {
      ctx.strokeRect(x + 8, y + 8, step - 16, step - 16);
      ctx.beginPath();
      ctx.arc(x + step / 2, y + step / 2, 38, 0, Math.PI * 2);
      ctx.stroke();
      for (let k = 0; k < 4; k++) {
        const a = (k * Math.PI) / 2;
        ctx.beginPath();
        ctx.ellipse(
          x + step / 2 + Math.cos(a) * 22,
          y + step / 2 + Math.sin(a) * 22,
          14,
          7,
          a,
          0,
          Math.PI * 2
        );
        ctx.stroke();
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 5);
  return tex;
}

function createMarbleCounterTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ebe5d9';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 24; i++) {
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(165, 152, 134, 0.22)' : 'rgba(255, 255, 255, 0.35)';
    ctx.lineWidth = 1.5 + Math.random() * 2.5;
    ctx.beginPath();
    let x = Math.random() * 512;
    let y = 0;
    ctx.moveTo(x, y);
    while (y < 512) {
      x += (Math.random() - 0.45) * 44;
      y += 28 + Math.random() * 26;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  return tex;
}

function createLatteArtTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 15, 128, 128, 126);
  g.addColorStop(0, '#a66b38');
  g.addColorStop(0.75, '#8f5527');
  g.addColorStop(1, '#713f1a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  // Cream foam Rosetta leaf art (`拿铁拉花`, matching Slide 2!)
  ctx.fillStyle = '#fbf3e4';
  ctx.strokeStyle = '#fbf3e4';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(128, 198);
  ctx.lineTo(128, 62);
  ctx.stroke();

  for (let i = 0; i < 6; i++) {
    const y = 76 + i * 19;
    const w = 18 + Math.sin((i / 5) * Math.PI) * 34;
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.ellipse(128 + dir * w * 0.56, y, w * 0.58, 7.5, dir * -0.42, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  // Heart crown tip
  ctx.beginPath();
  ctx.arc(121, 58, 9, 0, Math.PI * 2);
  ctx.arc(135, 58, 9, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createEspressaGaugeTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#faf5ea';
  ctx.beginPath();
  ctx.arc(64, 64, 60, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#4e4740';
  ctx.lineWidth = 5;
  ctx.stroke();

  // Green brew zone arc
  ctx.strokeStyle = '#4e8a57';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.arc(64, 64, 42, Math.PI * 1.1, Math.PI * 1.72);
  ctx.stroke();

  // Label "Espressa"
  ctx.fillStyle = '#2d261f';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('BAR', 64, 96);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createOutdoorWindowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 384);
  g.addColorStop(0, '#9fc2db');
  g.addColorStop(0.65, '#d5e4ef');
  g.addColorStop(1, '#f4f6fa');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 384);
  ctx.fillStyle = '#536f5c';
  [
    [55, 290, 42, 95],
    [130, 275, 50, 120],
    [205, 295, 38, 88]
  ].forEach(([tx, ty, tw, th]) => {
    ctx.beginPath();
    ctx.moveTo(tx, ty - th);
    ctx.lineTo(tx - tw, ty);
    ctx.lineTo(tx + tw, ty);
    ctx.closePath();
    ctx.fill();
  });
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 40; i++) {
    ctx.beginPath();
    ctx.arc(Math.random() * 256, Math.random() * 280, 1.8 + Math.random() * 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPaintingTexture(tint) {
  const c = document.createElement('canvas');
  c.width = 160;
  c.height = 120;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 120);
  g.addColorStop(0, tint);
  g.addColorStop(1, '#f1cf9b');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 160, 120);
  ctx.fillStyle = '#5f4635';
  ctx.fillRect(0, 82, 160, 38);
  ctx.fillStyle = '#fff5cf';
  ctx.beginPath();
  ctx.arc(112, 42, 16, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// =========================================================================
// 3D BAKED PASTRY TRAY BUILDERS (GLOSSY GLAZES & CRISPY SILHOUETTES)
// =========================================================================
function buildMetalBakingSheet(w = 0.68, d = 0.48) {
  const tray = new THREE.Group();
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xbac0c6, roughness: 0.30, metalness: 0.78 });
  const base = new THREE.Mesh(new THREE.BoxGeometry(w, 0.016, d), steelMat);
  base.position.y = 0.008;
  tray.add(base);
  const rimT = 0.022;
  const rimH = 0.026;
  const fb1 = new THREE.Mesh(new THREE.BoxGeometry(w, rimH, rimT), steelMat);
  fb1.position.set(0, rimH * 0.5, d * 0.5 - rimT * 0.5);
  const fb2 = fb1.clone();
  fb2.position.z = -d * 0.5 + rimT * 0.5;
  const lr1 = new THREE.Mesh(new THREE.BoxGeometry(rimT, rimH, d), steelMat);
  lr1.position.set(-w * 0.5 + rimT * 0.5, rimH * 0.5, 0);
  const lr2 = lr1.clone();
  lr2.position.x = w * 0.5 - rimT * 0.5;
  tray.add(fb1, fb2, lr1, lr2);
  return tray;
}

function buildPastryTrayMesh(recipeId, rawStage = false) {
  const sheet = buildMetalBakingSheet(0.66, 0.46);
  const bakedFactor = rawStage ? 0 : 1;

  // Glossy caramel/sugar/chocolate glazes matching Kebab Chefs Bakery look!
  const pieFillingMat = new THREE.MeshStandardMaterial({
    color: rawStage ? 0xe7c98f : 0xc7691b,
    roughness: rawStage ? 0.68 : 0.14,
    metalness: rawStage ? 0 : 0.08
  });
  const crumbMaps = createSpongeSideCrumbMaps();
  const crustMaps = createChouxCrustMaps();
  const cBump = createCreamMicroBumpMap();
  const crustGoldMat = new THREE.MeshStandardMaterial({
    color: rawStage ? 0xecdcb6 : 0xd48e3c,
    map: crustMaps.map,
    bumpMap: crustMaps.bumpMap,
    bumpScale: 0.020,
    roughness: rawStage ? 0.72 : 0.42
  });
  const spongeDoughMat = new THREE.MeshStandardMaterial({
    color: rawStage ? 0xf3e6c6 : 0xdba85a,
    map: crumbMaps.map,
    bumpMap: crumbMaps.bumpMap,
    bumpScale: 0.028,
    roughness: 0.88
  });
  const darkChocMat = new THREE.MeshStandardMaterial({ color: 0x3b2014, roughness: 0.22, metalness: 0.05 });
  const creamGlazeMat = new THREE.MeshPhysicalMaterial({ color: 0xfff7e6, bumpMap: cBump, bumpScale: 0.010, roughness: 0.24, clearcoat: 0.28 });
  const berryGlazeMat = new THREE.MeshStandardMaterial({ color: 0xc82534, roughness: 0.16 });

  if (recipeId === 'applePie') {
    const offsets = [
      [-0.18, -0.10],
      [0.0, -0.10],
      [0.18, -0.10],
      [-0.18, 0.10],
      [0.0, 0.10],
      [0.18, 0.10]
    ];
    offsets.forEach(([ox, oz]) => {
      const wedge = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.078, 0.044, 3), crustGoldMat);
      wedge.position.set(ox, 0.036, oz);
      wedge.rotation.y = Math.PI * 0.15;
      const glaze = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.014, 3), pieFillingMat);
      glaze.position.set(ox, 0.060, oz);
      glaze.rotation.y = Math.PI * 0.15;
      sheet.add(wedge, glaze);
    });
  } else if (recipeId === 'croissant') {
    [
      [-0.18, -0.10],
      [0.0, -0.10],
      [0.18, -0.10],
      [-0.18, 0.10],
      [0.0, 0.10],
      [0.18, 0.10]
    ].forEach(([ox, oz]) => {
      const cr = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.024, 8, 12, Math.PI * 1.15), crustGoldMat);
      cr.rotation.x = Math.PI / 2;
      cr.rotation.z = -0.35;
      cr.scale.set(1.25, 0.9, 1.0);
      cr.position.set(ox, 0.038, oz);
      sheet.add(cr);
      if (bakedFactor) {
        const drizzle = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.012, 0.018), darkChocMat);
        drizzle.position.set(ox, 0.060, oz);
        drizzle.rotation.y = 0.55;
        sheet.add(drizzle);
      }
    });
  } else if (recipeId === 'cinnamonRoll') {
    const rollCoords = [
      [-0.16, 0.05, -0.09],
      [0.0, 0.05, -0.09],
      [0.16, 0.05, -0.09],
      [-0.16, 0.05, 0.09],
      [0.0, 0.05, 0.09],
      [0.16, 0.05, 0.09],
      [-0.08, 0.105, 0.0],
      [0.08, 0.105, 0.0]
    ];
    rollCoords.forEach(([ox, oy, oz]) => {
      const bun = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.065, 0.056, 18), spongeDoughMat);
      bun.position.set(ox, oy, oz);
      const swirl = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.012, 6, 16), darkChocMat);
      swirl.rotation.x = Math.PI / 2;
      swirl.position.set(ox, oy + 0.029, oz);
      sheet.add(bun, swirl);
      if (bakedFactor) {
        const icing = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.009, 14), creamGlazeMat);
        icing.position.set(ox, oy + 0.032, oz);
        sheet.add(icing);
      }
    });
  } else if (recipeId === 'cupcake') {
    const lemonFrost = new THREE.MeshPhysicalMaterial({ color: 0xf9e28e, bumpMap: cBump, bumpScale: 0.010, roughness: 0.26, clearcoat: 0.22 });
    const cupMat = new THREE.MeshStandardMaterial({ color: 0xfaf3e4, roughness: 0.78 });
    const cupSwirlGeo = createStarTipSpiralGeometry({ turns: 2.3, flutes: 8, baseR: 0.052, height: 0.068, tubeR: 0.022, tipCurl: 0.012, pathSegs: 42, radialSegs: 16 });
    [
      [-0.15, -0.09],
      [0.15, -0.09],
      [-0.15, 0.09],
      [0.15, 0.09]
    ].forEach(([ox, oz], idx) => {
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.066, 0.048, 0.068, 18), cupMat);
      cup.position.set(ox, 0.048, oz);
      const crumbCap = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.062, 0.018, 18), spongeDoughMat);
      crumbCap.position.set(ox, 0.086, oz);
      const swirl = new THREE.Mesh(cupSwirlGeo, idx % 2 === 0 ? lemonFrost : creamGlazeMat);
      swirl.position.set(ox, 0.094, oz);
      const topBerry = buildRealStrawberryMesh(0.22);
      topBerry.position.set(ox + 0.02, 0.148, oz); topBerry.rotation.z = -0.25;
      sheet.add(cup, crumbCap, swirl, topBerry);
    });
  } else if (recipeId === 'pretzel') {
    const pretzelMat = new THREE.MeshStandardMaterial({
      color: rawStage ? 0xe7d2aa : 0x9c5525,
      roughness: rawStage ? 0.65 : 0.24
    });
    [
      [-0.15, -0.09],
      [0.15, -0.09],
      [-0.15, 0.09],
      [0.15, 0.09]
    ].forEach(([ox, oz]) => {
      const knot = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.018, 8, 16), pretzelMat);
      knot.rotation.x = Math.PI / 2;
      knot.scale.set(1.18, 0.92, 1);
      knot.position.set(ox, 0.036, oz);
      const cross = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.11, 8), pretzelMat);
      cross.rotation.z = Math.PI / 2;
      cross.rotation.y = 0.6;
      cross.position.set(ox, 0.045, oz);
      sheet.add(knot, cross);
      if (bakedFactor) {
        const saltMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
        [-0.03, 0.03].forEach((sx) => {
          const s = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 0.012), saltMat);
          s.position.set(ox + sx, 0.058, oz);
          sheet.add(s);
        });
      }
    });
  } else if (recipeId === 'macaron') {
    for (let r = 0; r < 2; r++) {
      for (let col = 0; col < 4; col++) {
        const ox = -0.21 + col * 0.14;
        const oz = -0.09 + r * 0.18;
        const hex = r === 0 ? 0xf6de84 : 0xaad489;
        const mac = buildRealMacaronMesh(hex, 0.48);
        mac.position.set(ox, 0.014, oz);
        sheet.add(mac);
      }
    }
  } else if (recipeId === 'baguette') {
    [-0.12, 0, 0.12].forEach((oz) => {
      const loaf = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.44, 6, 12), crustGoldMat);
      loaf.rotation.z = Math.PI / 2;
      loaf.position.set(0, 0.052, oz);
      sheet.add(loaf);
      [-0.14, 0, 0.14].forEach((sx) => {
        const slash = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.012, 0.025), creamGlazeMat);
        slash.position.set(sx, 0.092, oz);
        slash.rotation.y = 0.5;
        sheet.add(slash);
      });
    });
  } else {
    // berryCake: authentic layered porous sponge shortcake slices with fluted rosette + real seeded strawberry!
    [-0.18, -0.06, 0.06, 0.18].forEach((ox) => {
      const slice = buildLayeredShortcakeSliceMesh(0.72);
      slice.position.set(ox, 0.015, 0);
      slice.rotation.y = 0.28;
      sheet.add(slice);
    });
  }

  return sheet;
}

function buildLatteCupMesh(latteArtTex) {
  const g = new THREE.Group();
  const porcelainMat = new THREE.MeshPhysicalMaterial({ color: 0xfffcf6, roughness: 0.14, metalness: 0.02, clearcoat: 0.90, clearcoatRoughness: 0.10 });
  const rimGoldMat = new THREE.MeshStandardMaterial({ color: 0xdcb45c, roughness: 0.24, metalness: 0.85 });

  const saucer = new THREE.Mesh(new THREE.LatheGeometry([
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.09, 0),
    new THREE.Vector2(0.145, 0.024),
    new THREE.Vector2(0.135, 0.028),
    new THREE.Vector2(0.078, 0.012),
    new THREE.Vector2(0, 0.012)
  ], 28), porcelainMat);
  const cup = new THREE.Mesh(new THREE.LatheGeometry([
    new THREE.Vector2(0, 0.012),
    new THREE.Vector2(0.065, 0.014),
    new THREE.Vector2(0.092, 0.056),
    new THREE.Vector2(0.108, 0.122),
    new THREE.Vector2(0.098, 0.124),
    new THREE.Vector2(0.082, 0.06),
    new THREE.Vector2(0, 0.022)
  ], 28), porcelainMat);
  const goldRim = new THREE.Mesh(new THREE.TorusGeometry(0.103, 0.0055, 8, 28), rimGoldMat);
  goldRim.rotation.x = Math.PI / 2;
  goldRim.position.y = 0.123;
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.010, 10, 16, Math.PI * 1.25), porcelainMat);
  handle.rotation.z = -Math.PI * 0.62;
  handle.position.set(0.102, 0.078, 0);
  const foam = new THREE.Mesh(
    new THREE.CircleGeometry(0.097, 26),
    new THREE.MeshPhysicalMaterial({ map: latteArtTex, roughness: 0.28, clearcoat: 0.18 })
  );
  foam.rotation.x = -Math.PI / 2;
  foam.position.y = 0.120;
  // Mini brass coffee spoon resting on saucer + subtle translucent steam curl
  const spoon = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 0.12, 8), rimGoldMat);
  spoon.rotation.z = Math.PI / 2; spoon.rotation.y = 0.35;
  spoon.position.set(0.04, 0.025, 0.105);
  const steamMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.18, depthWrite: false });
  const steam = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.024, 0.12, 10), steamMat);
  steam.position.set(0, 0.19, 0);
  g.add(saucer, cup, goldRim, handle, foam, spoon, steam);
  return g;
}

// =========================================================================
// MAIN MODULE FACTORY
// =========================================================================
export function createParisianBakery({ onPlayChime, onShowToast } = {}) {
  const overlay = document.getElementById('bakery-overlay');
  if (!overlay) {
    return {
      open: () => {},
      close: () => {},
      isOpen: () => false,
      resize: () => {},
      render: () => {},
      destroy: () => {}
    };
  }

  // DOM Elements
  const stationBtns = Array.from(document.querySelectorAll('.bk-station-btn'));
  const coinsEl = document.getElementById('bk-coins');
  const bakedCountEl = document.getElementById('bk-baked-count');
  const btnFillTable = document.getElementById('btn-bk-fill-table');
  const btnClose = document.getElementById('btn-bk-close');

  const customerNameEl = document.getElementById('bk-order-customer');
  const orderItemsEl = document.getElementById('bk-order-items');
  const orderRewardEl = document.getElementById('bk-order-reward');
  const btnServeOrder = document.getElementById('btn-bk-serve');

  const recipeListEl = document.getElementById('bk-recipe-list');
  const workbenchTitleEl = document.getElementById('bk-workbench-title');
  const workbenchBodyEl = document.getElementById('bk-workbench-body');

  // Web Audio Synthesizer (Mixing Whisk, Machine Press, Oven Ding, Espresso Steam)
  let audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playBakerySfx(kind) {
    const ctx = ensureAudio();
    if (!ctx) return;
    if (kind === 'ding') {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 1180;
      g.gain.setValueAtTime(0.11, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.62);
    } else if (kind === 'steam') {
      const len = Math.floor(ctx.sampleRate * 0.45);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < len; i++) ch[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI) * 0.12;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const flt = ctx.createBiquadFilter();
      flt.type = 'highpass';
      flt.frequency.value = 2400;
      src.connect(flt);
      flt.connect(ctx.destination);
      src.start();
    } else {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(kind === 'shape' ? 280 : 440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(kind === 'shape' ? 190 : 620, ctx.currentTime + 0.14);
      g.gain.setValueAtTime(0.09, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.16);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.17);
    }
  }

  // =========================================================================
  // 1. 3D BAKERY & CAFÉ SCENE ARCHITECTURE
  // =========================================================================
  const bkScene = new THREE.Scene();
  bkScene.background = new THREE.Color(0x281e17);
  bkScene.fog = new THREE.FogExp2(0x3a2c20, 0.022);

  const bkCamera = new THREE.PerspectiveCamera(45, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 45);

  const hemiLight = new THREE.HemisphereLight(0xfff0d6, 0x4f3929, 1.05);
  const keyWarmLight = new THREE.DirectionalLight(0xffe6bd, 1.35);
  keyWarmLight.position.set(3.4, 5.2, 4.4);
  const fillLight = new THREE.DirectionalLight(0xd9e8fa, 0.52);
  fillLight.position.set(-4.0, 3.0, 2.2);
  const counterPool = new THREE.PointLight(0xffcb78, 2.4, 10, 1.4);
  counterPool.position.set(0.4, 3.2, 1.6);
  const coffeePool = new THREE.PointLight(0xffd288, 1.9, 6.5, 1.4);
  coffeePool.position.set(-1.85, 2.5, 0.25);
  const ovenGlowLight = new THREE.PointLight(0xff7722, 0.35, 5.0, 1.5);
  ovenGlowLight.position.set(-3.7, 1.4, -2.45);
  bkScene.add(hemiLight, keyWarmLight, fillLight, counterPool, coffeePool, ovenGlowLight);

  // Materials
  const wallMat = new THREE.MeshStandardMaterial({ map: createStripedWallpaperTexture(), roughness: 0.78 });
  const floorMat = new THREE.MeshStandardMaterial({ map: createMosaicFloorTexture(), roughness: 0.52 });
  const marbleMat = new THREE.MeshStandardMaterial({ map: createMarbleCounterTexture(), roughness: 0.22, metalness: 0.06 });
  const creamWoodMat = new THREE.MeshStandardMaterial({ color: 0xe6dac4, roughness: 0.65 });
  const walnutMat = new THREE.MeshStandardMaterial({ color: 0x4b2f20, roughness: 0.52 });
  const espressoYellowMat = new THREE.MeshStandardMaterial({ color: 0xeec96a, roughness: 0.24, metalness: 0.16 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a649, roughness: 0.25, metalness: 0.86 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xc2c8ce, roughness: 0.28, metalness: 0.82 });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xeaf5fc,
    roughness: 0.08,
    metalness: 0.12,
    transparent: true,
    opacity: 0.24
  });

  // Floor, Walls & Ceiling
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14.0, 12.6), floorMat);
  floor.rotation.x = -Math.PI / 2;
  bkScene.add(floor);

  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(14.0, 12.6), creamWoodMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 5.1;
  bkScene.add(ceiling);

  const backWall = new THREE.Mesh(new THREE.BoxGeometry(14.0, 5.2, 0.25), wallMat);
  backWall.position.set(0, 2.6, -6.2);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.25, 5.2, 12.6), wallMat);
  leftWall.position.set(-6.8, 2.6, 0);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.25, 5.2, 12.6), wallMat);
  rightWall.position.set(6.8, 2.6, 0);
  const frontWall = new THREE.Mesh(new THREE.BoxGeometry(14.0, 5.2, 0.25), wallMat);
  frontWall.position.set(0, 2.6, 6.2);
  bkScene.add(backWall, leftWall, rightWall, frontWall);

  // Dark walnut wainscoting along walls
  const dadoBack = new THREE.Mesh(new THREE.BoxGeometry(13.6, 1.05, 0.08), walnutMat);
  dadoBack.position.set(0, 0.525, -6.04);
  const dadoLeft = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.05, 12.2), walnutMat);
  dadoLeft.position.set(-6.64, 0.525, 0);
  bkScene.add(dadoBack, dadoLeft);

  // 3 Tall Mullioned Café Windows along back wall + Paintings above side wall
  const outWinTex = createOutdoorWindowTexture();
  [-3.4, 0.0, 3.4].forEach((wx) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(2.35, 2.65, 0.12), walnutMat);
    frame.position.set(wx, 2.55, -6.02);
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(2.12, 2.42), new THREE.MeshBasicMaterial({ map: outWinTex }));
    pane.position.set(wx, 2.55, -5.94);
    bkScene.add(frame, pane);
  });

  [
    [-6.62, 2.95, -2.5, '#6a93b8'],
    [-6.62, 2.95, -0.3, '#c88765'],
    [-6.62, 2.95, 1.9, '#698d6f']
  ].forEach(([px, py, pz, tint]) => {
    const pf = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.96, 1.25), brassMat);
    pf.position.set(px, py, pz);
    const art = new THREE.Mesh(new THREE.PlaneGeometry(1.10, 0.82), new THREE.MeshBasicMaterial({ map: createPaintingTexture(tint) }));
    art.rotation.y = Math.PI / 2;
    art.position.set(px + 0.05, py, pz);
    bkScene.add(pf, art);
  });

  // Back Dining Area: 2 Dark Walnut Tables + Chairs + Candle Jars (`step_8.png`)
  [-3.1, 2.8].forEach((tx) => {
    const tbl = new THREE.Group();
    const top = new THREE.Mesh(createRoundedBoxGeo(1.75, 0.08, 1.2, 0.02, 1), walnutMat);
    top.position.y = 0.78;
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.24, 0.76, 12), walnutMat);
    ped.position.y = 0.38;
    const candleRim = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.14, 10), brassMat);
    candleRim.position.y = 0.88;
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffdf7e }));
    flame.position.y = 0.97;
    tbl.add(top, ped, candleRim, flame);
    [-1.12, 1.12].forEach((cx) => {
      const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.42), walnutMat);
      seat.position.set(cx, 0.46, 0);
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.44, 0.36), walnutMat);
      leg.position.set(cx, 0.22, 0);
      const back = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.44, 0.42), walnutMat);
      back.position.set(cx + Math.sign(cx) * 0.18, 0.70, 0);
      tbl.add(seat, leg, back);
    });
    tbl.position.set(tx, 0, -4.1);
    bkScene.add(tbl);
  });

  // Hanging Brass Pendant Lamps
  [-2.6, 0.4, 3.0].forEach((lx) => {
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 1.4, 8), walnutMat);
    cord.position.set(lx, 4.4, 1.4);
    const shade = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.24, 16, 1, true), brassMat);
    shade.position.set(lx, 3.68, 1.4);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe49c }));
    bulb.position.set(lx, 3.58, 1.4);
    bkScene.add(cord, shade, bulb);
  });

  // =========================================================================
  // 2. MARBLE PREP & FULL-TABLE DISPLAY COUNTERS + VINTAGE GRAMOPHONE + SHOWCASE
  // =========================================================================
  // Front Wide Pastry Table Counter (`top y = 1.10`)
  const mainCounterBase = new THREE.Mesh(new THREE.BoxGeometry(8.1, 1.04, 1.92), creamWoodMat);
  mainCounterBase.position.set(0.45, 0.52, 1.85);
  const mainCounterMarble = new THREE.Mesh(createRoundedBoxGeo(8.24, 0.07, 2.04, 0.02, 1), marbleMat);
  mainCounterMarble.position.set(0.45, 1.07, 1.85);
  bkScene.add(mainCounterBase, mainCounterMarble);

  // Vintage Brass Horn Gramophone on Left End of Marble Counter (`Slide 1`)
  const gramophone = new THREE.Group();
  gramophone.position.set(-3.12, 1.10, 1.82);
  const gramBox = new THREE.Mesh(createRoundedBoxGeo(0.54, 0.22, 0.52, 0.02, 1), walnutMat);
  gramBox.position.y = 0.11;
  const vinyl = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.02, 20),
    new THREE.MeshStandardMaterial({ color: 0x1a1a1d, roughness: 0.35 })
  );
  vinyl.position.y = 0.23;
  const hornNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.38, 10), brassMat);
  hornNeck.position.set(-0.14, 0.38, -0.10);
  hornNeck.rotation.z = -0.35;
  const hornBell = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.34, 18, 1, true), brassMat);
  hornBell.rotation.z = -Math.PI * 0.36;
  hornBell.rotation.y = 0.25;
  hornBell.position.set(0.02, 0.56, -0.02);
  gramophone.add(gramBox, vinyl, hornNeck, hornBell);
  bkScene.add(gramophone);

  // Multi-Tier Glass Bakery Display Case (`z = -0.35`, `x = 1.0`)
  const backCounterBase = new THREE.Mesh(new THREE.BoxGeometry(5.9, 1.04, 1.18), creamWoodMat);
  backCounterBase.position.set(-0.15, 0.52, -0.35);
  const backCounterMarble = new THREE.Mesh(createRoundedBoxGeo(6.02, 0.07, 1.28, 0.02, 1), marbleMat);
  backCounterMarble.position.set(-0.15, 1.07, -0.35);
  bkScene.add(backCounterBase, backCounterMarble);

  const glassCase = new THREE.Group();
  glassCase.position.set(0.95, 1.10, -0.35);
  const caseFrameBot = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.04, 0.92), steelMat);
  caseFrameBot.position.y = 0.02;
  const caseFrameTop = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.04, 0.72), steelMat);
  caseFrameTop.position.set(0, 1.10, -0.10);
  const caseShelf = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.025, 0.76), glassMat);
  caseShelf.position.set(0, 0.58, -0.04);
  const caseGlassFront = new THREE.Mesh(new THREE.BoxGeometry(2.76, 1.08, 0.02), glassMat);
  caseGlassFront.position.set(0, 0.56, 0.36);
  caseGlassFront.rotation.x = -0.16;
  [-1.37, 1.37].forEach((px) => {
    const frontPost = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.10, 0.05), steelMat);
    frontPost.position.set(px, 0.55, 0.38);
    const backPost = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.10, 0.05), steelMat);
    backPost.position.set(px, 0.55, -0.44);
    glassCase.add(frontPost, backPost);
  });
  glassCase.add(caseFrameBot, caseFrameTop, caseShelf, caseGlassFront);
  bkScene.add(glassCase);

  // =========================================================================
  // 3. CREAM-YELLOW `Espressa` COMMERCIAL ESPRESSO MACHINE (`coffee` Station)
  // =========================================================================
  const espressaGroup = new THREE.Group();
  espressaGroup.position.set(-1.85, 1.10, -0.35);
  bkScene.add(espressaGroup);

  const dripBase = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.11, 0.64), steelMat);
  dripBase.position.set(0, 0.055, 0.06);
  const lowerBody = new THREE.Mesh(createRoundedBoxGeo(1.14, 0.42, 0.52, 0.03, 1), espressoYellowMat);
  lowerBody.position.set(0, 0.25, -0.10);
  const upperHood = new THREE.Mesh(createRoundedBoxGeo(1.18, 0.28, 0.64, 0.04, 2), espressoYellowMat);
  upperHood.position.set(0, 0.58, 0.0);

  // Cup warming rack & porcelain cups on top
  const cupRail = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.014, 6, 4), steelMat);
  cupRail.rotation.x = Math.PI / 2;
  cupRail.scale.set(1.2, 0.52, 1);
  cupRail.position.set(0, 0.77, -0.02);
  espressaGroup.add(dripBase, lowerBody, upperHood, cupRail);
  [-0.34, -0.12, 0.12, 0.34].forEach((cx) => {
    const warmCup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.068, 0.052, 0.09, 14),
      new THREE.MeshStandardMaterial({ color: 0xfaf6ed, roughness: 0.25 })
    );
    warmCup.position.set(cx, 0.76, -0.02);
    espressaGroup.add(warmCup);
  });

  // Glowing Power Button, Gauge Dial, Dual Brew Buttons & Portafilter
  const powerGlowMat = new THREE.MeshBasicMaterial({ color: 0xffe472 });
  const powerBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.03, 14), powerGlowMat);
  powerBtn.rotation.x = Math.PI / 2;
  powerBtn.position.set(-0.42, 0.58, 0.32);

  const gaugeFace = new THREE.Mesh(
    new THREE.CircleGeometry(0.072, 20),
    new THREE.MeshBasicMaterial({ map: createEspressaGaugeTexture() })
  );
  gaugeFace.position.set(0, 0.56, 0.328);
  const gaugeNeedle = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.05, 0.005), new THREE.MeshBasicMaterial({ color: 0xb8242a }));
  gaugeNeedle.position.set(0, 0.56, 0.333);
  gaugeNeedle.rotation.z = 0.9;

  // Vintage italic "Espressa" badge above dial
  const brandCv = document.createElement('canvas');
  brandCv.width = 256;
  brandCv.height = 64;
  const bCtx = brandCv.getContext('2d');
  bCtx.fillStyle = '#eec96a';
  bCtx.fillRect(0, 0, 256, 64);
  bCtx.fillStyle = '#5a3a18';
  bCtx.font = 'italic bold 38px Georgia, serif';
  bCtx.textAlign = 'center';
  bCtx.textBaseline = 'middle';
  bCtx.fillText('Espressa', 128, 34);
  const brandPlate = new THREE.Mesh(
    new THREE.PlaneGeometry(0.32, 0.08),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(brandCv) })
  );
  brandPlate.position.set(0, 0.675, 0.326);
  espressaGroup.add(brandPlate);

  [-0.22, 0.22].forEach((bx) => {
    const brewBtn = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.025, 12), steelMat);
    brewBtn.rotation.x = Math.PI / 2;
    brewBtn.position.set(bx, 0.58, 0.322);
    espressaGroup.add(brewBtn);
  });

  // Group head + black portafilter handle + pouring espresso stream + brewing cup
  const pfHead = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.07, 14), steelMat);
  pfHead.position.set(-0.22, 0.41, 0.20);
  const pfHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.24, 10), walnutMat);
  pfHandle.rotation.x = Math.PI * 0.42;
  pfHandle.position.set(-0.22, 0.36, 0.34);

  const espressoStream = new THREE.Mesh(
    new THREE.CylinderGeometry(0.012, 0.010, 0.16, 8),
    new THREE.MeshStandardMaterial({ color: 0x3b1e0f, roughness: 0.2 })
  );
  espressoStream.position.set(-0.22, 0.28, 0.20);
  espressoStream.visible = false;

  const latteArtTex = createLatteArtTexture();
  const brewCup = buildLatteCupMesh(latteArtTex);
  brewCup.position.set(-0.22, 0.11, 0.20);

  // Steam wand + frothing milk pitcher (`right side`)
  const steamWand = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.010, 0.24, 8), steelMat);
  steamWand.rotation.z = -0.25;
  steamWand.position.set(0.32, 0.32, 0.20);
  const pitcher = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.088, 0.17, 16), steelMat);
  pitcher.position.set(0.34, 0.195, 0.20);
  const steamPuff = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.0 })
  );
  steamPuff.position.set(0.34, 0.32, 0.22);

  espressaGroup.add(powerBtn, gaugeFace, gaugeNeedle, pfHead, pfHandle, espressoStream, brewCup, steamWand, pitcher, steamPuff);

  // =========================================================================
  // 4. LEFT SIDE PREP LINE: MIXING BOWL + DOUGH SHAPER + DECK OVEN
  // =========================================================================
  const sideCounterBase = new THREE.Mesh(new THREE.BoxGeometry(1.38, 1.04, 3.6), creamWoodMat);
  sideCounterBase.position.set(-4.35, 0.52, -0.45);
  const sideCounterMarble = new THREE.Mesh(createRoundedBoxGeo(1.48, 0.07, 3.7, 0.02, 1), marbleMat);
  sideCounterMarble.position.set(-4.35, 1.07, -0.45);
  bkScene.add(sideCounterBase, sideCounterMarble);

  // 4A. Mixing Bowl (`mix` Station at (-4.32, 1.10, 0.28))
  const mixGroup = new THREE.Group();
  mixGroup.position.set(-4.32, 1.10, 0.28);
  bkScene.add(mixGroup);

  const bowlOuter = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.23, 0.26, 24, 1, false),
    new THREE.MeshStandardMaterial({ color: 0xf6efe2, roughness: 0.28 })
  );
  bowlOuter.position.y = 0.13;
  const bowlHollow = new THREE.Mesh(
    new THREE.CircleGeometry(0.33, 22),
    new THREE.MeshStandardMaterial({ color: 0xd9cbb6, roughness: 0.45 })
  );
  bowlHollow.rotation.x = -Math.PI / 2;
  bowlHollow.position.y = 0.262;
  const doughMound = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55),
    new THREE.MeshStandardMaterial({ color: 0xe6c387, roughness: 0.72 })
  );
  doughMound.position.y = 0.19;
  doughMound.scale.setScalar(0.01);
  doughMound.visible = false;

  // Packaged Ingredient Props sitting beside the mixing bowl (`固定包装食材`)
  const pkgColors = [0xf7f2e5, 0xf2cf66, 0xc94238];
  const pkgMeshes = pkgColors.map((col, idx) => {
    const pm = new THREE.Mesh(
      createRoundedBoxGeo(0.18, 0.24, 0.11, 0.015, 1),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.52 })
    );
    pm.position.set(-0.22 + idx * 0.22, 0.12, 0.48);
    mixGroup.add(pm);
    return pm;
  });

  // Animated whisk above bowl
  const whiskPivot = new THREE.Group();
  whiskPivot.position.set(0, 0.42, 0);
  const whiskHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.22, 10), walnutMat);
  whiskHandle.position.y = 0.12;
  const whiskLoop = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.008, 6, 16), steelMat);
  whiskLoop.position.y = -0.05;
  whiskPivot.add(whiskHandle, whiskLoop);
  mixGroup.add(bowlOuter, bowlHollow, doughMound, whiskPivot);

  // 4B. Retro Dough Shaping Machine (`塑形机器` at (-4.32, 1.10, -0.95))
  const shaperGroup = new THREE.Group();
  shaperGroup.position.set(-4.32, 1.10, -0.95);
  bkScene.add(shaperGroup);

  const shaperBody = new THREE.Mesh(
    createRoundedBoxGeo(0.76, 0.68, 0.62, 0.04, 1),
    new THREE.MeshStandardMaterial({ color: 0xa6c4b5, roughness: 0.36, metalness: 0.2 })
  );
  shaperBody.position.set(-0.14, 0.34, 0);
  const hopper = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.12, 0.22, 16), steelMat);
  hopper.position.set(-0.14, 0.78, 0);
  const pressHead = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.14, 0.46), steelMat);
  pressHead.position.set(0.22, 0.36, 0);
  const shaperBed = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.08, 0.62), steelMat);
  shaperBed.position.set(0.28, 0.04, 0);
  shaperGroup.add(shaperBody, hopper, pressHead, shaperBed);

  // 4C. Glowing Double-Deck Glass Bakery Oven (`bake` Station at (-4.32, 0, -2.75), facing +X!)
  const ovenGroup = new THREE.Group();
  ovenGroup.position.set(-4.32, 0, -2.75);
  bkScene.add(ovenGroup);

  const ovenCab = new THREE.Mesh(new THREE.BoxGeometry(1.36, 2.22, 1.34), steelMat);
  ovenCab.position.y = 1.11;
  const ovenCrown = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.14, 1.38), espressoYellowMat);
  ovenCrown.position.y = 2.25;
  const ovenDoorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.94, 1.14), walnutMat);
  ovenDoorFrame.position.set(0.71, 1.52, 0);
  const ovenWindow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.98, 0.72),
    new THREE.MeshStandardMaterial({
      color: 0xffaa48,
      emissive: 0xff6218,
      emissiveIntensity: 0.75,
      transparent: true,
      opacity: 0.86
    })
  );
  ovenWindow.rotation.y = Math.PI / 2;
  ovenWindow.position.set(0.766, 1.52, 0);
  const ovenHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.84, 10), brassMat);
  ovenHandle.rotation.x = Math.PI / 2;
  ovenHandle.position.set(0.81, 1.12, 0);
  [-0.36, 0, 0.36].forEach((kz) => {
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.04, 12), brassMat);
    dial.rotation.z = Math.PI / 2;
    dial.position.set(0.71, 2.06, kz);
    ovenGroup.add(dial);
  });
  const lowerDoor = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.68, 1.10), walnutMat);
  lowerDoor.position.set(0.70, 0.56, 0);
  const ovenTraySlot = new THREE.Group();
  ovenTraySlot.position.set(0.55, 1.34, 0);
  ovenGroup.add(ovenCab, ovenCrown, ovenDoorFrame, ovenWindow, ovenHandle, lowerDoor, ovenTraySlot);

  // Active Work-In-Progress Tray Holder (shown on shaper bed or inside oven)
  let wipTrayMesh = null;

  // =========================================================================
  // 5. LIVE DISPLAY COUNTER INVENTORY SLOTS (`🥐 满桌甜品陈列`)
  // =========================================================================
  const TRAY_SLOTS = [
    [-2.25, 1.105, 1.45],
    [-1.42, 1.105, 1.45],
    [-0.58, 1.105, 1.45],
    [0.26, 1.105, 1.45],
    [1.10, 1.105, 1.45],
    [0.25, 1.70, -0.39], // Showcase upper left
    [1.05, 1.70, -0.39], // Showcase upper center
    [1.85, 1.70, -0.39]  // Showcase upper right
  ];
  const LATTE_SLOTS = [
    [-2.10, 1.105, 2.22],
    [-1.68, 1.105, 2.22],
    [-1.26, 1.105, 2.22],
    [-0.84, 1.105, 2.22],
    [-0.42, 1.105, 2.22],
    [0.00, 1.105, 2.22]
  ];

  const displayedTrays = [];
  const displayedLattes = [];
  const inventoryGroup = new THREE.Group();
  bkScene.add(inventoryGroup);

  function rebuildDisplayMeshes() {
    while (inventoryGroup.children.length > 0) {
      inventoryGroup.remove(inventoryGroup.children[0]);
    }
    displayedTrays.slice(0, TRAY_SLOTS.length).forEach((item, i) => {
      const [sx, sy, sz] = TRAY_SLOTS[i];
      const mesh = buildPastryTrayMesh(item.recipeId, false);
      mesh.position.set(sx, sy, sz);
      mesh.rotation.y = i % 2 === 0 ? 0.04 : -0.05;
      inventoryGroup.add(mesh);
    });
    displayedLattes.slice(0, LATTE_SLOTS.length).forEach((_, i) => {
      const [lx, ly, lz] = LATTE_SLOTS[i];
      const cup = buildLatteCupMesh(latteArtTex);
      cup.scale.setScalar(1.25);
      cup.position.set(lx, ly, lz);
      inventoryGroup.add(cup);
    });
  }

  // Seed starter trays + lattes so opening the Bakery immediately showcases a rich café table!
  displayedTrays.push({ recipeId: 'applePie' }, { recipeId: 'cinnamonRoll' }, { recipeId: 'croissant' });
  displayedLattes.push({}, {});
  rebuildDisplayMeshes();

  // =========================================================================
  // 6. GAMEPLAY STATE MACHINE (MIX -> SHAPE -> BAKE -> ESPRESSA COFFEE -> SERVE)
  // =========================================================================
  const CAMERA_POSES = {
    display: { pos: new THREE.Vector3(0.15, 3.12, 5.18), look: new THREE.Vector3(-0.35, 1.24, 0.30), fov: 48 },
    mix: { pos: new THREE.Vector3(-1.72, 2.28, 0.65), look: new THREE.Vector3(-4.28, 1.30, -0.35), fov: 44 },
    bake: { pos: new THREE.Vector3(-1.35, 2.02, -2.08), look: new THREE.Vector3(-3.85, 1.38, -2.75), fov: 44 },
    coffee: { pos: new THREE.Vector3(-1.62, 2.22, 1.48), look: new THREE.Vector3(-1.65, 1.44, -0.35), fov: 40 }
  };

  let openFlag = false;
  let station = 'display'; // 'display' | 'mix' | 'bake' | 'coffee'
  let coins = loadInt(COINS_KEY, 120);
  let bakedCount = loadInt(BAKED_COUNT_KEY, 0);

  let selectedRecipeId = RECIPES[0].id;
  let prepStage = 'ingredients'; // 'ingredients' | 'shaped' | 'baking' | 'bakedReady'
  let addedIngMask = [false, false, false];
  let whiskAnimTimer = 0;
  let shapeAnimTimer = 0;
  let bakeProgress = 0; // 0..1

  let coffeeStage = 'idle'; // 'idle' | 'extracting' | 'steaming' | 'ready'
  let coffeeAnimTimer = 0;

  let dragLook = false;
  let lastPtr = { x: 0, y: 0 };
  let lookYaw = 0;
  let lookPitch = 0;

  let currentOrder = null;
  function generateNextOrder() {
    const cust = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)];
    const rec = RECIPES[Math.floor(Math.random() * RECIPES.length)];
    const wantsLatte = Math.random() > 0.35;
    currentOrder = {
      customer: cust,
      recipeId: rec.id,
      recipeName: `${rec.icon} ${rec.name}`,
      wantsLatte,
      reward: rec.price + (wantsLatte ? 22 : 0)
    };
  }
  generateNextOrder();

  function setWorkTray(recipeId, rawStage, parentTarget, localPos) {
    if (wipTrayMesh && wipTrayMesh.parent) {
      wipTrayMesh.parent.remove(wipTrayMesh);
    }
    wipTrayMesh = recipeId ? buildPastryTrayMesh(recipeId, rawStage) : null;
    if (wipTrayMesh && parentTarget) {
      wipTrayMesh.position.copy(localPos);
      parentTarget.add(wipTrayMesh);
    }
  }

  function updateOrderAndHudDom() {
    if (coinsEl) coinsEl.textContent = `💰 ${coins}`;
    if (bakedCountEl) bakedCountEl.textContent = `🥐 ${bakedCount}`;
    stationBtns.forEach((b) => b.classList.toggle('active', b.dataset.bkStation === station));

    if (!currentOrder) return;
    if (customerNameEl) customerNameEl.textContent = `🐻 顾客：${currentOrder.customer}`;
    const hasPastry = displayedTrays.some((t) => t.recipeId === currentOrder.recipeId);
    const hasLatte = !currentOrder.wantsLatte || displayedLattes.length > 0;
    const canServe = hasPastry && hasLatte;

    if (orderItemsEl) {
      orderItemsEl.innerHTML = `
        <span class="bk-ord-pill ${hasPastry ? 'done' : ''}">${currentOrder.recipeName} ${hasPastry ? '✓' : '待烘焙'}</span>
        ${
          currentOrder.wantsLatte
            ? `<span class="bk-ord-pill ${hasLatte ? 'done' : ''}">☕ 树叶拉花拿铁 ${hasLatte ? '✓' : '待萃取'}</span>`
            : ''
        }`;
    }
    if (orderRewardEl) orderRewardEl.textContent = `完成赏金：+${currentOrder.reward} 金币`;
    if (btnServeOrder) {
      btnServeOrder.disabled = !canServe;
      btnServeOrder.textContent = canServe ? `🛎️ 打包交付收银 (+${currentOrder.reward}💰)` : '⏳ 请先备齐订单甜品与咖啡';
    }
  }

  function renderRecipeChipsDom() {
    if (!recipeListEl) return;
    recipeListEl.innerHTML = RECIPES.map(
      (r) =>
        `<button type="button" class="bk-recipe-chip ${r.id === selectedRecipeId ? 'active' : ''}" data-bk-rec="${r.id}">${r.icon} ${r.name}</button>`
    ).join('');
    recipeListEl.querySelectorAll('[data-bk-rec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedRecipeId = btn.dataset.bkRec;
        prepStage = 'ingredients';
        addedIngMask = [false, false, false];
        bakeProgress = 0;
        setWorkTray(null);
        renderRecipeChipsDom();
        renderWorkbenchDom();
      });
    });
  }

  function renderWorkbenchDom() {
    if (!workbenchBodyEl || !workbenchTitleEl) return;
    const rec = RECIPES.find((r) => r.id === selectedRecipeId) || RECIPES[0];

    if (station === 'coffee') {
      workbenchTitleEl.textContent = '☕ Espressa 意式咖啡机流程';
      workbenchBodyEl.innerHTML = `
        <div class="bk-step-hint">真实三步萃取拉花：先压粉萃取浓缩，再打发丝滑奶泡，最后拉花出杯摆上长桌！</div>
        <div class="bk-btn-grid">
          <button type="button" id="btn-bk-extract" class="bk-action-btn ${coffeeStage === 'idle' ? 'primary' : 'done'}" ${coffeeStage !== 'idle' ? 'disabled' : ''}>
            1. ☕ 压粉萃取浓缩
          </button>
          <button type="button" id="btn-bk-steam" class="bk-action-btn ${coffeeStage === 'extracting' ? 'primary' : ''}" ${coffeeStage !== 'extracting' ? 'disabled' : ''}>
            2. 💨 蒸汽打发奶泡
          </button>
          <button type="button" id="btn-bk-pour-latte" class="bk-action-btn ${coffeeStage === 'ready' ? 'primary' : ''}" ${coffeeStage !== 'ready' ? 'disabled' : ''}>
            3. 🌿 倾倒树叶拉花摆桌
          </button>
        </div>`;

      document.getElementById('btn-bk-extract')?.addEventListener('click', () => {
        coffeeStage = 'extracting';
        coffeeAnimTimer = 0.001;
        playBakerySfx('steam');
        renderWorkbenchDom();
      });
      document.getElementById('btn-bk-steam')?.addEventListener('click', () => {
        coffeeStage = 'steaming';
        coffeeAnimTimer = 0.001;
        playBakerySfx('steam');
        setTimeout(() => {
          if (coffeeStage === 'steaming') {
            coffeeStage = 'ready';
            renderWorkbenchDom();
          }
        }, 700);
        renderWorkbenchDom();
      });
      document.getElementById('btn-bk-pour-latte')?.addEventListener('click', () => {
        displayedLattes.unshift({});
        if (displayedLattes.length > LATTE_SLOTS.length) displayedLattes.pop();
        rebuildDisplayMeshes();
        coffeeStage = 'idle';
        bakedCount += 1;
        saveInt(BAKED_COUNT_KEY, bakedCount);
        playBakerySfx('ding');
        setStation('display');
        updateOrderAndHudDom();
        onShowToast?.('☕ 一杯漂亮的「树叶拉花拿铁」已端上大理石长桌！', 3400);
      });
      return;
    }

    workbenchTitleEl.textContent = `${rec.icon} 当前制作：${rec.name}（克重包装 · 轻松烘焙）`;

    if (prepStage === 'ingredients') {
      const allAdded = addedIngMask.every(Boolean);
      workbenchBodyEl.innerHTML = `
        <div class="bk-step-hint">Step 1：点选固定克重包装食材放入搅拌碗，再点击放入塑形机器！</div>
        <div class="bk-ing-row">
          ${rec.ingLabels
            .map(
              (lbl, idx) =>
                `<button type="button" class="bk-ing-btn ${addedIngMask[idx] ? 'added' : ''}" data-bk-ing="${idx}">${lbl} ${addedIngMask[idx] ? '✓' : '+'}</button>`
            )
            .join('')}
        </div>
        <button type="button" id="btn-bk-shape" class="bk-action-btn ${allAdded ? 'primary' : ''}" ${allAdded ? '' : 'disabled'}>
          ⚙️ Step 2：搅匀放入塑形机器
        </button>`;

      workbenchBodyEl.querySelectorAll('[data-bk-ing]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.bkIng);
          if (!addedIngMask[i]) {
            addedIngMask[i] = true;
            whiskAnimTimer = 0.75;
            if (station !== 'mix') setStation('mix');
            playBakerySfx('mix');
            doughMound.material.color.setHex(rec.doughHex);
            doughMound.visible = true;
            renderWorkbenchDom();
          }
        });
      });

      document.getElementById('btn-bk-shape')?.addEventListener('click', () => {
        prepStage = 'shaped';
        shapeAnimTimer = 0.85;
        setWorkTray(selectedRecipeId, true, shaperGroup, new THREE.Vector3(0.32, 0.08, 0));
        playBakerySfx('shape');
        renderWorkbenchDom();
      });
    } else if (prepStage === 'shaped') {
      workbenchBodyEl.innerHTML = `
        <div class="bk-step-hint">✨ 塑形完成！生胚在烤盘上整整齐齐，送入烤箱烤出金黄亮面糖壳吧～</div>
        <button type="button" id="btn-bk-to-oven" class="bk-action-btn primary">🔥 Step 3：送入烤箱开始烘焙</button>`;
      document.getElementById('btn-bk-to-oven')?.addEventListener('click', () => {
        prepStage = 'baking';
        bakeProgress = 0;
        setWorkTray(selectedRecipeId, true, ovenTraySlot, new THREE.Vector3(0.28, 0, 0));
        setStation('bake');
        renderWorkbenchDom();
      });
    } else if (prepStage === 'baking') {
      workbenchBodyEl.innerHTML = `
        <div class="bk-step-hint">🔥 烤箱烘烤中… 等待外皮变成晶亮诱人的金棕色！</div>
        <div class="bk-progress-wrap"><div id="bk-bake-fill" class="bk-progress-fill" style="width:${Math.round(bakeProgress * 100)}%"></div></div>`;
    } else {
      workbenchBodyEl.innerHTML = `
        <div class="bk-step-hint">🎉 完美出炉！糖壳与奶油光泽晶莹，快来摆上满桌陈列台～</div>
        <button type="button" id="btn-bk-plate" class="bk-action-btn primary">🥐 端出烤盘摆上长桌！</button>`;
      document.getElementById('btn-bk-plate')?.addEventListener('click', () => {
        displayedTrays.unshift({ recipeId: selectedRecipeId });
        if (displayedTrays.length > TRAY_SLOTS.length) displayedTrays.pop();
        rebuildDisplayMeshes();
        setWorkTray(null);
        prepStage = 'ingredients';
        addedIngMask = [false, false, false];
        bakedCount += 1;
        saveInt(BAKED_COUNT_KEY, bakedCount);
        playBakerySfx('ding');
        setStation('display');
        updateOrderAndHudDom();
        renderWorkbenchDom();
        onShowToast?.(`${rec.icon} 一整盘「${rec.name}」已摆上长桌！`, 3600);
      });
    }
  }

  function setStation(nextStation) {
    station = CAMERA_POSES[nextStation] ? nextStation : 'display';
    lookYaw = 0;
    lookPitch = 0;
    updateOrderAndHudDom();
    renderWorkbenchDom();
  }

  // Lifecycle
  function open() {
    if (openFlag) return;
    openFlag = true;
    document.body.classList.add('subworld-active');
    overlay.hidden = false;
    overlay.classList.add('is-open');
    setStation('display');
    renderRecipeChipsDom();
    updateOrderAndHudDom();
    renderWorkbenchDom();
    resize();
    onPlayChime?.();
    onShowToast?.('🥐 欢迎光临「巴黎烘焙坊」！放固定包装食材进搅拌碗 → 塑形机器 → 烤箱出炉，还能用 Espressa 咖啡机做拉花拿铁！', 4800);
  }

  function close() {
    if (!openFlag) return;
    openFlag = false;
    dragLook = false;
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    document.body.classList.remove('subworld-active');
  }

  function resize() {
    const pose = CAMERA_POSES[station] || CAMERA_POSES.display;
    bkCamera.fov = pose.fov;
    bkCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    bkCamera.updateProjectionMatrix();
  }

  function render(renderer, dt, elapsed) {
    if (!openFlag) return;
    const stepDt = Math.min(dt || 0.016, 0.05);

    // 1. Gramophone turntable gentle spin
    vinyl.rotation.y += stepDt * 1.4;

    // 2. Mixing Bowl Whisk & Dough Mound Animation
    const ingCount = addedIngMask.filter(Boolean).length;
    const targetDoughScale = prepStage === 'ingredients' && ingCount > 0 ? 0.55 + ingCount * 0.16 : 0.01;
    doughMound.visible = targetDoughScale > 0.05;
    doughMound.scale.setScalar(THREE.MathUtils.lerp(doughMound.scale.x, targetDoughScale, Math.min(1, stepDt * 10)));

    if (whiskAnimTimer > 0) {
      whiskAnimTimer = Math.max(0, whiskAnimTimer - stepDt);
      whiskPivot.position.set(Math.cos(elapsed * 18) * 0.12, 0.28, Math.sin(elapsed * 18) * 0.12);
      whiskPivot.rotation.y += stepDt * 18;
    } else {
      whiskPivot.position.lerp(new THREE.Vector3(0, 0.44, 0), Math.min(1, stepDt * 8));
    }

    // 3. Dough Shaping Machine Press Stamp
    if (shapeAnimTimer > 0) {
      shapeAnimTimer = Math.max(0, shapeAnimTimer - stepDt);
      const pressWave = Math.sin((1 - shapeAnimTimer / 0.85) * Math.PI);
      pressHead.position.y = 0.36 - pressWave * 0.20;
    } else {
      pressHead.position.y = THREE.MathUtils.lerp(pressHead.position.y, 0.36, Math.min(1, stepDt * 8));
    }

    // 4. Deck Oven Bake Progress & Heat Glow
    if (prepStage === 'baking') {
      const rec = RECIPES.find((r) => r.id === selectedRecipeId) || RECIPES[0];
      bakeProgress = Math.min(1, bakeProgress + stepDt / rec.bakeSec);
      const barEl = document.getElementById('bk-bake-fill');
      if (barEl) barEl.style.width = `${Math.round(bakeProgress * 100)}%`;
      ovenGlowLight.intensity = 2.6 + Math.sin(elapsed * 12) * 0.4;
      ovenWindow.material.emissiveIntensity = 1.15;
      ovenTraySlot.position.x = THREE.MathUtils.lerp(ovenTraySlot.position.x, -0.1, Math.min(1, stepDt * 4));
      if (bakeProgress >= 1) {
        prepStage = 'bakedReady';
        setWorkTray(selectedRecipeId, false, ovenTraySlot, new THREE.Vector3(0.55, 0, 0));
        playBakerySfx('ding');
        renderWorkbenchDom();
      }
    } else if (prepStage === 'bakedReady') {
      ovenGlowLight.intensity = 1.4;
      ovenWindow.material.emissiveIntensity = 0.7;
      ovenTraySlot.position.x = THREE.MathUtils.lerp(ovenTraySlot.position.x, 0.42, Math.min(1, stepDt * 6));
    } else {
      ovenGlowLight.intensity = 0.35;
      ovenWindow.material.emissiveIntensity = 0.4;
    }

    // 5. Espressa Espresso Extraction & Steam Wand FX
    if (coffeeStage === 'extracting') {
      coffeeAnimTimer += stepDt;
      espressoStream.visible = true;
      gaugeNeedle.rotation.z = THREE.MathUtils.lerp(gaugeNeedle.rotation.z, -0.45, Math.min(1, stepDt * 8));
      steamPuff.material.opacity = 0;
    } else if (coffeeStage === 'steaming') {
      coffeeAnimTimer += stepDt;
      espressoStream.visible = false;
      steamPuff.material.opacity = 0.35 + Math.sin(elapsed * 16) * 0.15;
      steamPuff.position.y = 0.32 + (coffeeAnimTimer % 0.4) * 0.35;
      steamPuff.scale.setScalar(1 + Math.sin(elapsed * 12) * 0.25);
    } else {
      espressoStream.visible = false;
      steamPuff.material.opacity = 0;
      gaugeNeedle.rotation.z = THREE.MathUtils.lerp(gaugeNeedle.rotation.z, 0.9, Math.min(1, stepDt * 5));
    }

    // 6. Smooth Station Camera + Drag Free-Look
    const pose = CAMERA_POSES[station] || CAMERA_POSES.display;
    bkCamera.fov = pose.fov;
    bkCamera.updateProjectionMatrix();
    bkCamera.position.lerp(pose.pos, Math.min(1, stepDt * 7.5));

    const dir = pose.look.clone().sub(pose.pos).normalize();
    dir.applyEuler(new THREE.Euler(lookPitch, lookYaw, 0, 'YXZ'));
    bkCamera.lookAt(bkCamera.position.clone().addScaledVector(dir, 6));

    renderer.render(bkScene, bkCamera);
  }

  // Event Wiring
  stationBtns.forEach((btn) => {
    btn.addEventListener('click', () => setStation(btn.dataset.bkStation));
  });

  btnServeOrder?.addEventListener('click', () => {
    if (!currentOrder) return;
    const idx = displayedTrays.findIndex((t) => t.recipeId === currentOrder.recipeId);
    if (idx < 0) return;
    if (currentOrder.wantsLatte && displayedLattes.length === 0) return;

    displayedTrays.splice(idx, 1);
    if (currentOrder.wantsLatte) displayedLattes.pop();
    rebuildDisplayMeshes();

    coins += currentOrder.reward;
    saveInt(COINS_KEY, coins);
    playBakerySfx('ding');
    onPlayChime?.('sparkle');
    onShowToast?.(`💰 已将「${currentOrder.recipeName}」打包递给「${currentOrder.customer}」，收获 +${currentOrder.reward} 金币！`, 4200);
    generateNextOrder();
    updateOrderAndHudDom();
  });

  btnFillTable?.addEventListener('click', () => {
    displayedTrays.length = 0;
    RECIPES.slice(0, TRAY_SLOTS.length).forEach((r) => displayedTrays.push({ recipeId: r.id }));
    displayedLattes.length = 0;
    for (let i = 0; i < 5; i++) displayedLattes.push({});
    rebuildDisplayMeshes();
    setStation('display');
    playBakerySfx('ding');
    onPlayChime?.('sparkle');
    onShowToast?.('🥐 一桌满满当当出炉啦！8 款可口甜品配 5 杯拿铁拉花整整齐齐～', 4200);
  });

  btnClose?.addEventListener('click', close);

  function onPointerDown(e) {
    if (!openFlag || e.target.closest('button, .bk-top-bar, .bk-order-card, .bk-workbench')) return;
    dragLook = true;
    lastPtr = { x: e.clientX, y: e.clientY };
  }
  function onPointerMove(e) {
    if (!openFlag || !dragLook) return;
    const dx = e.clientX - lastPtr.x;
    const dy = e.clientY - lastPtr.y;
    lastPtr = { x: e.clientX, y: e.clientY };
    lookYaw = THREE.MathUtils.clamp(lookYaw + dx * 0.0038, -0.75, 0.75);
    lookPitch = THREE.MathUtils.clamp(lookPitch + dy * 0.0032, -0.35, 0.35);
  }
  function onPointerUp() {
    dragLook = false;
  }
  function onKeyDown(e) {
    if (openFlag && e.key === 'Escape') close();
  }

  overlay.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('keydown', onKeyDown);

  return {
    open,
    close,
    isOpen: () => openFlag,
    resize,
    render,
    destroy: () => {
      close();
      overlay.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
    }
  };
}
