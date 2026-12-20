import * as THREE from 'three';
import { tagInteractive } from './helpers.js?v=202612071825';
import {
  addFoundationPlinth,
  addRecessedDoor,
  addRecessedWindow,
  addSnowCap,
  createAOBrickTexture,
  createAOPlasterTexture,
  createArchPBRMaterial,
  createBrickBumpTexture,
  createHoundstoothWreath,
  createInteriorGlassTexture,
  createRealFlowerCluster,
  createRealLeafSpray,
  createRoundedBoxGeo,
  createShingleRoofTexture,
  createStripedAwningTexture,
  getSnowDustingMat
} from './proModelingKit.js?v=202612202100';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function makeTextPlaqueTexture(lines, {
  w = 512,
  h = 160,
  bg = '#f6ecd7',
  border = '#b88f4a',
  color = '#4a2b14',
  font = 'bold 46px Georgia, serif',
  subFont = 'bold 28px Georgia, serif',
  glow = false
} = {}) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, w - 16, h - 16);
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  if (glow) {
    ctx.shadowColor = '#ffe28a';
    ctx.shadowBlur = 14;
  }
  if (lines.length === 1) {
    ctx.font = font;
    ctx.fillText(lines[0], w / 2, h / 2 + 2);
  } else {
    ctx.font = font;
    ctx.fillText(lines[0], w / 2, h * 0.36);
    ctx.font = subFont;
    ctx.fillText(lines[1], w / 2, h * 0.72);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeWarmGlassMat(variant = 'warm') {
  const tex = createInteriorGlassTexture(variant);
  return new THREE.MeshStandardMaterial({
    map: tex,
    emissive: variant === 'menagerie' ? 0x8cd8e0 : 0xffc668,
    emissiveMap: tex,
    emissiveIntensity: 1.65,
    roughness: 0.18
  });
}

// =========================================================================
// 1. SEMPEROPER DRESDEN (德累斯顿森帕歌剧院 — Beveled Sandstone + AO + Recessed Colonnade)
// =========================================================================
export function createSemperoperDresden(haloTexture) {
  const m = new THREE.Group();
  const w = 5.4;
  const sandstone = createArchPBRMaterial('haussmann_stone', { color: '#dac29a', roughness: 0.78, bumpScale: 0.042 });
  const rusticated = createArchPBRMaterial('ashlar_stone', { color: '#bfa276', roughness: 0.84, bumpScale: 0.052 });
  const trimStone = createArchPBRMaterial('ashlar_stone', { color: '#f0e2c6', roughness: 0.66, bumpScale: 0.03 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x3b4d44, roughness: 0.34, metalness: 0.76 });
  const roofSlate = createArchPBRMaterial('slate_shingle', { color: '#4e5c68', roughness: 0.66, bumpScale: 0.05, repeatX: 2.2, repeatY: 2.2 });
  const winMat = makeWarmGlassMat('warm');

  addFoundationPlinth(m, 5.2, 2.7, 0.24, rusticated);

  const rotundaBase = new THREE.Mesh(
    new THREE.CylinderGeometry(2.05, 2.12, 1.55, 28, 1, false, -Math.PI * 0.55, Math.PI * 1.1),
    rusticated
  );
  rotundaBase.position.set(0, 0.98, -0.35);
  rotundaBase.castShadow = true;

  const rotundaUpper = new THREE.Mesh(
    new THREE.CylinderGeometry(1.98, 2.02, 1.75, 28, 1, false, -Math.PI * 0.55, Math.PI * 1.1),
    sandstone
  );
  rotundaUpper.position.set(0, 2.62, -0.35);
  rotundaUpper.castShadow = true;

  const backCore = new THREE.Mesh(createRoundedBoxGeo(4.1, 3.35, 1.85, 0.06, 2), sandstone);
  backCore.position.set(0, 1.86, -0.85);
  backCore.castShadow = true;

  const atticDrum = new THREE.Mesh(new THREE.CylinderGeometry(1.58, 1.62, 0.88, 24), sandstone);
  atticDrum.position.set(0, 3.92, -0.55);
  const atticRoof = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.68, 0.34, 24), roofSlate);
  atticRoof.position.set(0, 4.5, -0.55);

  [1.76, 3.5, 4.36].forEach((cy, idx) => {
    const r = idx === 2 ? 1.7 : 2.14;
    const cornice = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.98, 0.16, 28), trimStone);
    cornice.position.set(0, cy, idx === 2 ? -0.55 : -0.35);
    m.add(cornice);
  });
  m.add(rotundaBase, rotundaUpper, backCore, atticDrum, atticRoof);

  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    const ang = i * 0.24;
    const rWin = 2.04;
    const wx = Math.sin(ang) * rWin;
    const wz = -0.35 + Math.cos(ang) * rWin;
    [1.0, 2.6].forEach((wy) => {
      const wG = addRecessedWindow(m, { x: wx, y: wy, z: wz, w: 0.42, h: 0.78, arched: true, variant: 'warm', frameMat: trimStone });
      wG.rotation.y = ang;
    });
    const colAng = ang + (i > 0 ? 0.12 : -0.12);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.068, 1.56, 10), trimStone);
    col.position.set(Math.sin(colAng) * 2.12, 2.62, -0.35 + Math.cos(colAng) * 2.12);
    m.add(col);
  }

  // Central Triumphal Exedra Arch + Rose Window + Bronze Quadriga Chariot
  const exedra = new THREE.Mesh(createRoundedBoxGeo(1.24, 4.4, 0.88, 0.05, 2), trimStone);
  exedra.position.set(0, 2.38, 1.48);
  exedra.castShadow = true;
  addRecessedDoor(m, { x: 0, y: 0.22, z: 1.9, w: 0.68, h: 1.24, doorMat: bronzeMat, frameMat: trimStone, glassTop: true });

  const roseRing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.06, 10, 20), rusticated);
  roseRing.position.set(0, 3.86, 1.94);
  const roseGlass = new THREE.Mesh(new THREE.CircleGeometry(0.3, 18), winMat);
  roseGlass.position.set(0, 3.86, 1.92);
  m.add(exedra, roseRing, roseGlass);

  const pedestal = new THREE.Mesh(createRoundedBoxGeo(0.86, 0.34, 0.54, 0.03, 2), trimStone);
  pedestal.position.set(0, 4.72, 1.55);
  const chariot = new THREE.Mesh(createRoundedBoxGeo(0.36, 0.28, 0.28, 0.03, 2), bronzeMat);
  chariot.position.set(0, 5.04, 1.44);
  const rider = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.22, 8, 10), bronzeMat);
  rider.position.set(0, 5.32, 1.44);
  m.add(pedestal, chariot, rider);
  [-0.24, -0.08, 0.08, 0.24].forEach((hx) => {
    const horse = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.2, 8, 10), bronzeMat);
    horse.rotation.x = Math.PI / 2 - 0.28;
    horse.position.set(hx, 5.06, 1.66);
    m.add(horse);
  });

  [-1, 1].forEach((side) => {
    const wing = new THREE.Mesh(createRoundedBoxGeo(1.16, 2.88, 1.98, 0.05, 2), sandstone);
    wing.position.set(side * 2.15, 1.64, -0.35);
    wing.castShadow = true;
    const wingTrim = new THREE.Mesh(createRoundedBoxGeo(1.26, 0.15, 2.08, 0.03, 2), trimStone);
    wingTrim.position.set(side * 2.15, 3.12, -0.35);
    m.add(wing, wingTrim);
    addRecessedWindow(m, { x: side * 2.15, y: 2.1, z: 0.64, w: 0.56, h: 0.96, arched: true, variant: 'warm', frameMat: trimStone });
    addRecessedDoor(m, { x: side * 2.15, y: 0.22, z: 0.64, w: 0.56, h: 1.08, doorMat: bronzeMat, frameMat: trimStone, glassTop: true });
  });

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffdd88, transparent: true, opacity: 0.45, depthWrite: false })
    );
    glow.scale.set(2.5, 2.5, 1);
    glow.position.set(0, 3.86, 2.08);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '🏛️ 德累斯顿森帕歌剧院（Semperoper Dresden）：弧形文艺复兴石柱廊、真内凹拱窗与青铜四马战车！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 2. THE GRAND BUDAPEST HOTEL (布达佩斯大饭店 — Beveled Rose Palace + AO + Recessed Bays)
// =========================================================================
export function createGrandBudapestHotel(haloTexture) {
  const m = new THREE.Group();
  const w = 5.2;
  const rosePink = createArchPBRMaterial('limewash_plaster', { color: '#eea4b7', roughness: 0.72, bumpScale: 0.036, repeatX: 1.6, repeatY: 1.6 });
  const deepRose = createArchPBRMaterial('limewash_plaster', { color: '#df849c', roughness: 0.76, bumpScale: 0.04, repeatX: 1.4, repeatY: 1.4 });
  const creamWhite = createArchPBRMaterial('ashlar_stone', { color: '#fcf4ea', roughness: 0.62, bumpScale: 0.025, repeatX: 2.0, repeatY: 2.0 });
  const slateDome = createArchPBRMaterial('standing_seam_zinc', { color: '#333b4a', roughness: 0.44, metalness: 0.42, bumpScale: 0.045, repeatX: 2.4, repeatY: 1.5 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf4cd64, roughness: 0.24, metalness: 0.85 });

  addFoundationPlinth(m, 4.95, 2.6, 0.26, creamWhite);

  const baseLower = new THREE.Mesh(createRoundedBoxGeo(4.84, 1.56, 2.42, 0.05, 2), deepRose);
  baseLower.position.y = 0.24 + 0.78;
  baseLower.castShadow = true;
  const upperBody = new THREE.Mesh(createRoundedBoxGeo(4.78, 2.56, 2.38, 0.05, 2), rosePink);
  upperBody.position.y = 0.24 + 1.55 + 1.28;
  upperBody.castShadow = true;
  const mansardRoof = new THREE.Mesh(createRoundedBoxGeo(4.66, 0.58, 2.16, 0.06, 2), slateDome);
  mansardRoof.position.y = 0.24 + 4.38;
  m.add(baseLower, upperBody, mansardRoof);

  [1.8, 3.08, 4.36].forEach((cy) => {
    const belt = new THREE.Mesh(createRoundedBoxGeo(4.96, 0.12, 2.52, 0.025, 2), creamWhite);
    belt.position.y = cy;
    m.add(belt);
  });

  // Rhythmic symmetrical rows of 5-layer recessed arched cream-framed windows
  const bayXs = [-1.95, -1.26, 1.26, 1.95];
  [1.04, 2.42, 3.7].forEach((wy) => {
    bayXs.forEach((wx) => {
      addRecessedWindow(m, { x: wx, y: wy, z: 1.2, w: 0.46, h: 0.72, arched: wy > 2, variant: 'warm', frameMat: creamWhite });
    });
  });

  // Central Grand Pavilion + Recessed Gold Entrance + Central Arched Window + "1875 GRAND BUDAPEST" Beveled Sign
  const centerPav = new THREE.Mesh(createRoundedBoxGeo(1.56, 4.22, 2.6, 0.05, 2), rosePink);
  centerPav.position.y = 0.24 + 2.11;
  addRecessedDoor(m, { x: 0, y: 0.24, z: 1.3, w: 0.78, h: 1.18, doorMat: goldMat, frameMat: creamWhite, glassTop: true });
  addRecessedWindow(m, { x: 0, y: 3.72, z: 1.305, w: 0.56, h: 0.78, arched: true, variant: 'warm', frameMat: creamWhite });
  const doorCanopy = new THREE.Mesh(createRoundedBoxGeo(1.04, 0.08, 0.38, 0.02, 2), goldMat);
  doorCanopy.position.set(0, 1.52, 1.46);

  const signTex = makeTextPlaqueTexture(['1875', 'GRAND BUDAPEST'], {
    w: 512,
    h: 160,
    bg: '#f7d5df',
    border: '#fff5ec',
    color: '#7a223b',
    font: 'bold 34px Georgia, serif',
    subFont: 'bold 46px Georgia, serif'
  });
  const signFrame = new THREE.Mesh(createRoundedBoxGeo(1.48, 0.52, 0.1, 0.025, 2), creamWhite);
  signFrame.position.set(0, 2.72, 1.31);
  const signBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(1.38, 0.44),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.5 })
  );
  signBoard.position.set(0, 2.72, 1.365);

  [
    [1.38, 0.32, 4.58],
    [1.0, 0.3, 4.88],
    [0.6, 0.28, 5.16]
  ].forEach(([pw, ph, py]) => {
    const step = new THREE.Mesh(createRoundedBoxGeo(pw, ph, 0.38, 0.03, 2), rosePink);
    step.position.set(0, py, 1.05);
    const cap = new THREE.Mesh(createRoundedBoxGeo(pw + 0.08, 0.06, 0.42, 0.02, 1), creamWhite);
    cap.position.set(0, py + ph / 2 + 0.03, 1.05);
    m.add(step, cap);
  });
  m.add(centerPav, doorCanopy, signFrame, signBoard);

  // Twin Symmetrical Domed Cupola Turrets
  [-2.05, 2.05].forEach((tx) => {
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.47, 0.5, 0.56, 18), creamWhite);
    drum.position.set(tx, 4.64, 0.2);
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.48, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.58),
      slateDome
    );
    dome.position.set(tx, 4.9, 0.2);
    const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.34, 12), creamWhite);
    lantern.position.set(tx, 5.46, 0.2);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.48, 10), slateDome);
    spire.position.set(tx, 5.86, 0.2);
    m.add(drum, dome, lantern, spire);
  });

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd5b8, transparent: true, opacity: 0.42, depthWrite: false })
    );
    glow.scale.set(2.2, 2.2, 1);
    glow.position.set(0, 1.1, 1.7);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'artisanCulinary',
    venue: 'patisserie',
    houseKeyword: '布达佩斯大饭店',
    label: '🎀 布达佩斯大饭店 · Mendl’s 甜品工坊（双击体验搅拌奶油、透视烤箱变色与逐件裱花！）',
    message: '🏨 布达佩斯大饭店（Mendl’s 甜品殿堂）：【双击】进入 3D 甜品工坊，亲手制作《修女泡芙塔》《伊斯法罕》与《圣多诺黑》！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 3. PARISIAN BOULANGERIE (巴黎烘焙坊 — Beveled Cream Stone + Recessed Bakery Display)
// =========================================================================
export function createParisianBoulangerie(haloTexture) {
  const m = new THREE.Group();
  const w = 3.2;
  const creamStone = createArchPBRMaterial('haussmann_stone', { color: '#efe2c8', roughness: 0.78, bumpScale: 0.044, repeatX: 1.5, repeatY: 1.6 });
  const whitePilaster = createArchPBRMaterial('ashlar_stone', { color: '#fcf8f0', roughness: 0.65, bumpScale: 0.026, repeatX: 1.4, repeatY: 2.0 });
  const navyWood = createArchPBRMaterial('vertical_timber', { color: '#1d3458', roughness: 0.56, bumpScale: 0.036, repeatX: 1.8, repeatY: 1.4 });
  const slateRoof = createArchPBRMaterial('slate_shingle', { color: '#56616c', roughness: 0.68, bumpScale: 0.052, repeatX: 2.2, repeatY: 2.2 });
  const breadGold = new THREE.MeshStandardMaterial({ color: 0xdc8d38, roughness: 0.62 });
  const darkIron = new THREE.MeshStandardMaterial({ color: 0x22262e, roughness: 0.38, metalness: 0.78 });

  addFoundationPlinth(m, 3.06, 2.62, 0.2, whitePilaster);

  const body = new THREE.Mesh(createRoundedBoxGeo(3.0, 3.45, 2.55, 0.05, 2), creamStone);
  body.position.y = 0.18 + 1.725;
  body.castShadow = true;
  const cornice = new THREE.Mesh(createRoundedBoxGeo(3.16, 0.16, 2.68, 0.03, 2), whitePilaster);
  cornice.position.y = 3.66;
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.98, 0.88, 4), slateRoof);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 4.1;
  m.add(body, cornice, roof);

  [-1.44, 1.44].forEach((px) => {
    const pil = new THREE.Mesh(createRoundedBoxGeo(0.2, 3.48, 0.18, 0.03, 2), whitePilaster);
    pil.position.set(px, 1.92, 1.24);
    m.add(pil);
  });

  const pedTex = makeTextPlaqueTexture(['Parisian Boulangerie'], {
    w: 512,
    h: 128,
    bg: '#efe2c6',
    border: '#a87d44',
    color: '#5a3214',
    font: 'italic bold 42px Georgia, serif'
  });
  const pedBox = new THREE.Mesh(createRoundedBoxGeo(2.1, 0.52, 0.16, 0.03, 2), whitePilaster);
  pedBox.position.set(0, 3.96, 1.24);
  const pedFace = new THREE.Mesh(new THREE.PlaneGeometry(1.98, 0.44), new THREE.MeshStandardMaterial({ map: pedTex, roughness: 0.5 }));
  pedFace.position.set(0, 3.96, 1.325);
  const roofLoaf = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 12), breadGold);
  roofLoaf.scale.set(1.22, 0.9, 0.95);
  roofLoaf.position.set(1.12, 4.02, 1.05);
  m.add(pedBox, pedFace, roofLoaf);

  [-0.86, 0, 0.86].forEach((wx) => {
    addRecessedWindow(m, { x: wx, y: 2.86, z: 1.26, w: 0.6, h: 0.92, arched: true, variant: 'warm', frameMat: whitePilaster, flowerBox: true });
  });

  const awnMat = new THREE.MeshStandardMaterial({
    map: createStripedAwningTexture('#1b3358', '#264674', 'Parisian Boulangerie', '#f7da8a'),
    roughness: 0.64
  });
  const awning = new THREE.Mesh(createRoundedBoxGeo(2.96, 0.12, 0.72, 0.025, 2), awnMat);
  awning.rotation.x = 0.36;
  awning.position.set(0, 1.9, 1.56);
  m.add(awning);

  addRecessedWindow(m, { x: -0.9, y: 1.06, z: 1.26, w: 0.92, h: 1.02, variant: 'bakery', frameMat: navyWood, sillMat: whitePilaster });
  addRecessedWindow(m, { x: 0.9, y: 1.06, z: 1.26, w: 0.92, h: 1.02, variant: 'bakery', frameMat: navyWood, sillMat: whitePilaster });
  addRecessedDoor(m, { x: 0, y: 0.18, z: 1.26, w: 0.66, h: 1.44, doorMat: navyWood, frameMat: whitePilaster, glassTop: true });

  // Cute Miniature White Vintage Bicycle
  const bike = new THREE.Group();
  bike.position.set(0.76, 0.38, 1.56);
  [-0.24, 0.24].forEach((bx) => {
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.022, 8, 16), whitePilaster);
    wheel.position.set(bx, 0, 0);
    bike.add(wheel);
  });
  const frameBar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.48, 8), whitePilaster);
  frameBar.rotation.z = Math.PI / 2;
  frameBar.position.y = 0.14;
  bike.add(frameBar);
  m.add(bike);

  const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.04, 0.04), darkIron);
  bracket.position.set(-1.66, 2.95, 1.2);
  const hangSign = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.06, 16), navyWood);
  hangSign.rotation.x = Math.PI / 2;
  hangSign.position.set(-1.76, 2.72, 1.2);
  m.add(bracket, hangSign);

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd278, transparent: true, opacity: 0.48, depthWrite: false })
    );
    glow.scale.set(2.2, 2.2, 1);
    glow.position.set(0, 1.35, 1.74);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'parisianBakery',
    label: '🥐 巴黎烘焙坊（双击进店烘焙甜品与拉花咖啡！）',
    message: '🥐 巴黎烘焙坊（Parisian Boulangerie）：【双击】进店体验 3D 烘焙工坊与意式拉花咖啡机！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 4. VINTAGE CHRISTMAS CINEMA (复古圣诞电影院 — Beveled Cornice + Bulb Marquee)
// =========================================================================
export function createChristmasCinema(haloTexture) {
  const m = new THREE.Group();
  const w = 3.25;
  const taupeWall = createArchPBRMaterial('ribbed_terracotta', { color: '#c29b7c', roughness: 0.76, bumpScale: 0.054, repeatX: 2.0, repeatY: 1.6 });
  const burgundy = new THREE.MeshStandardMaterial({ color: 0x7d1e2b, roughness: 0.62 });
  const crimsonRed = new THREE.MeshStandardMaterial({ color: 0xb8242e, roughness: 0.58 });
  const creamTrim = createArchPBRMaterial('ashlar_stone', { color: '#f7eee0', roughness: 0.62, bumpScale: 0.028 });
  const pineGreen = new THREE.MeshStandardMaterial({ color: 0x1f5c36, roughness: 0.85 });
  const bulbGold = new THREE.MeshStandardMaterial({ color: 0xfff2b2, emissive: 0xffd25a, emissiveIntensity: 2.1, roughness: 0.18 });

  addFoundationPlinth(m, 3.12, 2.62, 0.2, burgundy);

  const body = new THREE.Mesh(createRoundedBoxGeo(3.06, 3.65, 2.55, 0.05, 2), taupeWall);
  body.position.y = 0.18 + 1.825;
  body.castShadow = true;
  const roofCornice = new THREE.Mesh(createRoundedBoxGeo(3.26, 0.3, 2.74, 0.04, 2), burgundy);
  roofCornice.position.y = 3.92;
  m.add(body, roofCornice);

  const cinemaTex = makeTextPlaqueTexture(['C I N E M A'], {
    w: 512,
    h: 144,
    bg: '#3b151a',
    border: '#ffd974',
    color: '#fff4c2',
    font: 'bold 74px Georgia, serif',
    glow: true
  });
  const cinemaFrame = new THREE.Mesh(createRoundedBoxGeo(2.82, 0.84, 0.22, 0.04, 2), burgundy);
  cinemaFrame.position.set(0, 4.48, 1.18);
  const cinemaFace = new THREE.Mesh(
    new THREE.PlaneGeometry(2.68, 0.72),
    new THREE.MeshStandardMaterial({ map: cinemaTex, emissive: 0xffc852, emissiveMap: cinemaTex, emissiveIntensity: 0.95, roughness: 0.22 })
  );
  cinemaFace.position.set(0, 4.48, 1.295);
  m.add(cinemaFrame, cinemaFace);

  [-0.78, 0.78].forEach((wx) => {
    addRecessedWindow(m, { x: wx, y: 3.04, z: 1.27, w: 0.78, h: 1.12, arched: true, variant: 'warm', frameMat: creamTrim, awningMat: burgundy });
  });

  const marqTex = makeTextPlaqueTexture(['NOW SHOWING', 'WINTER SPECIAL'], {
    w: 512,
    h: 160,
    bg: '#fff3ce',
    border: '#c92a2e',
    color: '#6b1c12',
    font: 'bold 44px Georgia, serif',
    subFont: 'bold 40px Georgia, serif',
    glow: true
  });
  const marqueeBox = new THREE.Mesh(createRoundedBoxGeo(2.82, 0.74, 0.46, 0.035, 2), crimsonRed);
  marqueeBox.position.set(0, 1.84, 1.44);
  const marqueeFace = new THREE.Mesh(
    new THREE.PlaneGeometry(2.66, 0.62),
    new THREE.MeshStandardMaterial({ map: marqTex, emissive: 0xffd570, emissiveMap: marqTex, emissiveIntensity: 0.85, roughness: 0.25 })
  );
  marqueeFace.position.set(0, 1.84, 1.675);
  m.add(marqueeBox, marqueeFace);

  for (let i = 0; i < 9; i++) {
    const bx = -1.24 + (i / 8) * 2.48;
    [1.52, 2.16].forEach((by) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), bulbGold);
      b.position.set(bx, by, 1.7);
      m.add(b);
    });
  }

  const garland = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 2.4, 8, 12), pineGreen);
  garland.rotation.z = Math.PI / 2;
  garland.position.set(0, 2.26, 1.56);
  m.add(garland);

  addRecessedDoor(m, { x: -0.62, y: 0.18, z: 1.27, w: 0.96, h: 1.32, doorMat: crimsonRed, frameMat: creamTrim, glassTop: true });

  const ticketTex = makeTextPlaqueTexture(['TICKETS', 'BOX OFFICE'], {
    w: 256,
    h: 128,
    bg: '#8a1c24',
    border: '#f0c864',
    color: '#ffe8a8',
    font: 'bold 42px Georgia, serif',
    subFont: 'bold 24px Georgia, serif'
  });
  const ticketBooth = new THREE.Mesh(createRoundedBoxGeo(0.94, 1.26, 0.44, 0.035, 2), crimsonRed);
  ticketBooth.position.set(0.76, 0.81, 1.44);
  const ticketSign = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.36), new THREE.MeshStandardMaterial({ map: ticketTex, roughness: 0.45 }));
  ticketSign.position.set(0.76, 1.22, 1.665);
  addRecessedWindow(m, { x: 0.76, y: 0.68, z: 1.64, w: 0.64, h: 0.56, variant: 'warm', frameMat: creamTrim });
  m.add(ticketBooth, ticketSign);

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd578, transparent: true, opacity: 0.52, depthWrite: false })
    );
    glow.scale.set(2.8, 2.8, 1);
    glow.position.set(0, 4.46, 1.45);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'electricCinema',
    label: '🎬 复古圣诞电影院（双击进入英伦红丝绒影厅，双击银幕播放电影！）'
  });

  return { w, mesh: m };
}

// =========================================================================
// 5. F1 — PASTEL BLUE FLOWER TRUCK CAFÉ (蓝白露台花艺咖啡车 — Beveled Retro Truck)
// =========================================================================
export function createFlowerTruckCafe(haloTexture) {
  const m = new THREE.Group();
  const w = 3.2;
  const pastelBlue = createArchPBRMaterial('clapboard', { color: '#9ec6dc', roughness: 0.56, bumpScale: 0.048, repeatX: 1.6, repeatY: 1.6 });
  const peachWood = createArchPBRMaterial('vertical_timber', { color: '#e8c0a6', roughness: 0.68, bumpScale: 0.036, repeatX: 1.5, repeatY: 1.5 });
  const creamWhite = new THREE.MeshStandardMaterial({ color: 0xfdf8ef, roughness: 0.62 });
  const tireBlack = new THREE.MeshStandardMaterial({ color: 0x262930, roughness: 0.85 });
  const woodCrate = new THREE.MeshStandardMaterial({ color: 0xc2935e, roughness: 0.8 });
  const leafGreen = new THREE.MeshStandardMaterial({ color: 0x4b7d4e, roughness: 0.82 });
  const sunflowerGold = new THREE.MeshStandardMaterial({ color: 0xf2b830, roughness: 0.54 });
  const flowerPink = new THREE.MeshStandardMaterial({ color: 0xf2a6b6, roughness: 0.7 });
  const winMat = makeWarmGlassMat('bakery');

  // Ground-hugging stone café terrace mat so wheels never float on snow slope
  addFoundationPlinth(m, 3.1, 2.2, 0.08, creamWhite);

  const truckBox = new THREE.Mesh(createRoundedBoxGeo(2.12, 1.76, 1.85, 0.12, 3), pastelBlue);
  truckBox.position.set(0.32, 1.24, 0);
  truckBox.castShadow = true;
  const cab = new THREE.Mesh(createRoundedBoxGeo(0.9, 1.26, 1.68, 0.12, 3), pastelBlue);
  cab.position.set(-1.1, 0.98, 0);
  cab.castShadow = true;
  const cabWind = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.5, 1.72, 0.04, 2), winMat);
  cabWind.position.set(-1.04, 1.22, 0);
  m.add(truckBox, cab, cabWind);

  [-0.95, 0.62].forEach((wx) => {
    [-0.9, 0.9].forEach((wz) => {
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.16, 18), tireBlack);
      tire.rotation.x = Math.PI / 2;
      tire.position.set(wx, 0.38, wz);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.18, 14), creamWhite);
      hub.rotation.x = Math.PI / 2;
      hub.position.set(wx, 0.38, wz);
      m.add(tire, hub);
    });
  });

  addRecessedWindow(m, { x: 0.34, y: 1.34, z: 0.92, w: 1.18, h: 0.78, variant: 'bakery', frameMat: peachWood });
  [-0.4, 1.08].forEach((sx) => {
    const shutter = new THREE.Mesh(createRoundedBoxGeo(0.26, 0.82, 0.07, 0.02, 2), peachWood);
    shutter.position.set(sx, 1.34, 0.96);
    m.add(shutter);
  });
  const miniAwn = new THREE.Mesh(
    createRoundedBoxGeo(1.26, 0.08, 0.36, 0.02, 2),
    new THREE.MeshStandardMaterial({ map: createStripedAwningTexture('#8fc0dd', '#ffffff'), roughness: 0.6 })
  );
  miniAwn.rotation.x = 0.34;
  miniAwn.position.set(0.34, 1.8, 1.08);
  m.add(miniAwn);

  // "NICE CREAM" Blue-Christmas Ice Cream Sign Plaque above the awning
  const ncTex = makeTextPlaqueTexture(['NICE CREAM', '• happy holidays •'], {
    w: 512,
    h: 128,
    bg: '#9ecae3',
    border: '#ffffff',
    color: '#ffffff',
    font: 'bold 42px sans-serif',
    subFont: 'italic 26px Georgia, serif'
  });
  const ncBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(1.42, 0.34),
    new THREE.MeshStandardMaterial({ map: ncTex, emissive: 0x6eaad0, emissiveMap: ncTex, emissiveIntensity: 0.35, roughness: 0.42 })
  );
  ncBoard.position.set(0.34, 2.04, 0.96);
  m.add(ncBoard);

  [[-0.86, 1.94], [-0.12, 0.86]].forEach(([fx, fy]) => {
    const sf = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 16), sunflowerGold);
    sf.rotation.x = Math.PI / 2;
    sf.position.set(fx, fy, 0.97);
    const center = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), woodCrate);
    center.position.set(fx, fy, 1.0);
    m.add(sf, center);
  });

  const ladder = new THREE.Mesh(createRoundedBoxGeo(0.22, 1.48, 0.06, 0.015, 1), woodCrate);
  ladder.rotation.z = 0.28;
  ladder.position.set(1.52, 0.8, 0.35);
  m.add(ladder);
  // Real petal-by-petal flower crates & leaf-by-leaf botanical pots around the truck (ZERO spheres!)
  [[-1.25, 0.32, 1.05, 0xf2a6b6], [1.18, 0.3, 1.05, 0xf7c2d0], [1.52, 0.32, 0.95, 0xffe07d]].forEach(([px, py, pz, col]) => {
    const crate = new THREE.Mesh(createRoundedBoxGeo(0.36, 0.28, 0.32, 0.025, 1), woodCrate);
    crate.position.set(px, py * 0.55 + 0.06, pz);
    const fl = createRealFlowerCluster({ petalColor: col, leafColor: 0x4b7d4e, blossoms: 5, spread: 0.22, scale: 0.95 });
    fl.position.set(px, py + 0.06, pz);
    m.add(crate, fl);
  });
  addSnowCap(m, { x: 0.12, y: 2.24, z: 0, w: 2.58, h: 0.05, d: 1.82 });

  const deck = new THREE.Mesh(createRoundedBoxGeo(2.68, 0.12, 1.94, 0.03, 2), creamWhite);
  deck.position.set(0.12, 2.16, 0);
  const railF = new THREE.Mesh(createRoundedBoxGeo(2.68, 0.44, 0.08, 0.02, 1), creamWhite);
  railF.position.set(0.12, 2.42, 0.92);
  const railB = new THREE.Mesh(createRoundedBoxGeo(2.68, 0.44, 0.08, 0.02, 1), creamWhite);
  railB.position.set(0.12, 2.42, -0.92);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 1.45, 10), woodCrate);
  pole.position.set(0.55, 2.92, 0);
  const umbCanopy = new THREE.Mesh(
    new THREE.ConeGeometry(0.96, 0.44, 10),
    new THREE.MeshStandardMaterial({ map: createStripedAwningTexture('#8fc0dd', '#ffffff'), roughness: 0.55 })
  );
  umbCanopy.position.set(0.55, 3.68, 0);
  const umbTrim = new THREE.Mesh(new THREE.TorusGeometry(0.93, 0.042, 8, 20), creamWhite);
  umbTrim.rotation.x = Math.PI / 2;
  umbTrim.position.set(0.55, 3.48, 0);
  m.add(deck, railF, railB, pole, umbCanopy, umbTrim);

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe4a0, transparent: true, opacity: 0.4, depthWrite: false })
    );
    glow.scale.set(2.0, 2.0, 1);
    glow.position.set(0.34, 1.36, 1.28);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'niceCreamShop',
    label: '🍦 NICE CREAM 蓝调圣诞冰淇淋车（双击进店体验老爹冰淇淋店制作玩法！）'
  });

  return { w, mesh: m };
}

// =========================================================================
// 6. F2 — LIBRAIRIE DES RÊVES BOOKSHOP (梦想书店 — AO Red Brick + Recessed Bookshop)
// =========================================================================
export function createLibrairieDesReves(haloTexture) {
  const m = new THREE.Group();
  const w = 3.05;
  const redBrick = createArchPBRMaterial('handmade_brick', { color: '#a44a34', roughness: 0.84, bumpScale: 0.056, repeatX: 1.6, repeatY: 1.8 });
  const cobaltBlue = createArchPBRMaterial('vertical_timber', { color: '#1b4a8e', roughness: 0.54, bumpScale: 0.036, repeatX: 1.8, repeatY: 1.5 });
  const creamWhite = new THREE.MeshStandardMaterial({ color: 0xfaf5ea, roughness: 0.62 });
  const slateRoof = createArchPBRMaterial('slate_shingle', { color: '#2f3640', roughness: 0.64, bumpScale: 0.05, repeatX: 2.2, repeatY: 2.2 });
  const vineGreen = new THREE.MeshStandardMaterial({ color: 0x3a6e3e, roughness: 0.84 });
  const whiteFlower = new THREE.MeshStandardMaterial({ color: 0xfdfcf8, roughness: 0.72 });

  addFoundationPlinth(m, 2.98, 2.58, 0.18, cobaltBlue);

  const lower = new THREE.Mesh(createRoundedBoxGeo(2.94, 1.85, 2.5, 0.04, 2), cobaltBlue);
  lower.position.y = 0.16 + 0.925;
  lower.castShadow = true;
  const upper = new THREE.Mesh(createRoundedBoxGeo(2.94, 1.95, 2.48, 0.04, 2), redBrick);
  upper.position.y = 0.16 + 1.85 + 0.975;
  upper.castShadow = true;
  const cornice = new THREE.Mesh(createRoundedBoxGeo(3.08, 0.22, 2.64, 0.035, 2), creamWhite);
  cornice.position.y = 4.02;
  const roof = new THREE.Mesh(createRoundedBoxGeo(2.98, 0.46, 2.38, 0.05, 2), slateRoof);
  roof.position.y = 4.34;
  m.add(lower, upper, cornice, roof);

  [-0.72, 0.72].forEach((wx) => {
    addRecessedWindow(m, { x: wx, y: 3.02, z: 1.24, w: 0.8, h: 1.18, arched: true, variant: 'books', frameMat: creamWhite });
  });

  // Real leaf-by-leaf ivy vines & petal-by-petal white blossoms framing the storefront (ZERO spheres!)
  for (let i = 0; i < 6; i++) {
    const vx = -1.2 + i * 0.48;
    const fl = createRealFlowerCluster({ petalColor: 0xfdfcf8, leafColor: 0x3a6e3e, blossoms: 4, spread: 0.24, scale: 0.9 });
    fl.position.set(vx, 2.08 + Math.sin(i) * 0.06, 1.34);
    m.add(fl);
  }
  const sideVine = createRealLeafSpray({ leafColor: 0x3a6e3e, count: 16, spreadX: 0.18, spreadY: 0.95, spreadZ: 0.16, leafScale: 0.85 });
  sideVine.position.set(-1.42, 1.4, 1.32);
  m.add(sideVine);
  addSnowCap(m, { x: 0, y: 4.58, z: 0, w: 2.94, h: 0.09, d: 2.34 });

  const signTex = makeTextPlaqueTexture(['LIBRAIRIE DES RÊVES'], {
    w: 512,
    h: 112,
    bg: '#164486',
    border: '#79a8e6',
    color: '#ffffff',
    font: 'bold 38px Georgia, serif'
  });
  const signPanel = new THREE.Mesh(new THREE.PlaneGeometry(2.65, 0.34), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.45 }));
  signPanel.position.set(0, 1.88, 1.28);

  const awning = new THREE.Mesh(
    createRoundedBoxGeo(1.76, 0.11, 0.56, 0.02, 2),
    new THREE.MeshStandardMaterial({ map: createStripedAwningTexture('#1d529c', '#ffffff', 'BOOKSHOP', '#ffffff'), roughness: 0.6 })
  );
  awning.rotation.x = 0.35;
  awning.position.set(-0.36, 1.6, 1.48);
  m.add(signPanel, awning);

  addRecessedWindow(m, { x: -0.36, y: 0.88, z: 1.25, w: 1.54, h: 1.14, variant: 'books', frameMat: creamWhite, sillMat: cobaltBlue });
  addRecessedDoor(m, { x: 0.86, y: 0.16, z: 1.25, w: 0.68, h: 1.42, doorMat: cobaltBlue, frameMat: creamWhite, glassTop: true });

  const scooter = new THREE.Group();
  scooter.position.set(-0.85, 0.36, 1.58);
  const sBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.42, 8, 12), creamWhite);
  sBody.rotation.z = Math.PI / 2;
  sBody.position.y = 0.16;
  [-0.24, 0.24].forEach((sx) => {
    const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 14), slateRoof);
    wh.rotation.x = Math.PI / 2;
    wh.position.set(sx, 0, 0);
    scooter.add(wh);
  });
  scooter.add(sBody);
  m.add(scooter);

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd788, transparent: true, opacity: 0.42, depthWrite: false })
    );
    glow.scale.set(2.0, 2.0, 1);
    glow.position.set(-0.36, 1.05, 1.62);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'paddingtonBookshop',
    label: '📚 梦想书店（双击进店，长按书架翻开《帕丁顿熊 1–3》伦敦立体书！）'
  });

  return { w, mesh: m };
}

// =========================================================================
// 7. F3 — MADAM MALKIN'S ROBES FOR ALL OCCASIONS (摩金夫人长袍专卖店)
// =========================================================================
export function createMadamMalkins(haloTexture) {
  const m = new THREE.Group();
  const w = 2.95;
  const paleStone = createArchPBRMaterial('tudor_stucco', { color: '#d8cab4', roughness: 0.88, bumpScale: 0.048, repeatX: 1.6, repeatY: 1.6 });
  const indigoPlum = createArchPBRMaterial('vertical_timber', { color: '#3b385e', roughness: 0.6, bumpScale: 0.034 });
  const terracotta = createArchPBRMaterial('slate_shingle', { color: '#bc6842', roughness: 0.72, bumpScale: 0.054, repeatX: 2.2, repeatY: 2.2 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xecc252, roughness: 0.25, metalness: 0.84 });
  const robesGlassMat = makeWarmGlassMat('robes');

  addFoundationPlinth(m, 2.9, 2.58, 0.18, paleStone);

  const body = new THREE.Mesh(createRoundedBoxGeo(2.86, 3.45, 2.5, 0.05, 2), paleStone);
  body.position.y = 0.16 + 1.725;
  body.castShadow = true;
  const cornice = new THREE.Mesh(createRoundedBoxGeo(3.0, 0.16, 2.64, 0.03, 2), indigoPlum);
  cornice.position.y = 3.64;
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.94, 0.88, 4), terracotta);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 4.08;
  m.add(body, cornice, roof);

  [-0.82, 0.82].forEach((wx) => {
    addRecessedWindow(m, { x: wx, y: 2.92, z: 1.25, w: 0.66, h: 0.94, variant: 'warm', frameMat: indigoPlum, sillMat: paleStone });
  });
  [-0.36, 0.36].forEach((rz) => {
    const blade = new THREE.Mesh(createRoundedBoxGeo(0.06, 0.44, 0.05, 0.015, 1), goldMat);
    blade.rotation.z = rz;
    blade.position.set(0, 2.95, 1.3);
    m.add(blade);
  });

  const signTex = makeTextPlaqueTexture(["MADAM MALKIN'S", 'ROBES FOR ALL OCCASIONS'], {
    w: 512,
    h: 144,
    bg: '#3b385e',
    border: '#d6b45a',
    color: '#f7dc84',
    font: 'bold 44px Georgia, serif',
    subFont: 'bold 26px Georgia, serif'
  });
  const fasciaBox = new THREE.Mesh(createRoundedBoxGeo(2.96, 0.58, 0.2, 0.03, 2), indigoPlum);
  fasciaBox.position.set(0, 2.04, 1.3);
  const fasciaFace = new THREE.Mesh(new THREE.PlaneGeometry(2.84, 0.48), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.5 }));
  fasciaFace.position.set(0, 2.04, 1.405);
  m.add(fasciaBox, fasciaFace);

  const bowWin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.56, 1.15, 18, 1, false, -Math.PI / 2, Math.PI),
    robesGlassMat
  );
  bowWin.position.set(0, 1.04, 1.18);
  const bowBase = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.6, 0.34, 18), paleStone);
  bowBase.position.set(0, 0.34, 1.18);
  m.add(bowWin, bowBase);

  [-0.98, 0.98].forEach((dx) => {
    addRecessedDoor(m, { x: dx, y: 0.16, z: 1.25, w: 0.64, h: 1.46, doorMat: indigoPlum, frameMat: indigoPlum, glassTop: false });
    const lantern = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xffe488, emissive: 0xffc648, emissiveIntensity: 1.8 })
    );
    lantern.position.set(dx * 1.45, 1.48, 1.36);
    m.add(lantern);
  });

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe090, transparent: true, opacity: 0.44, depthWrite: false })
    );
    glow.scale.set(2.0, 2.0, 1);
    glow.position.set(0, 1.1, 1.72);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '🧥 摩金夫人长袍专卖店（Madam Malkin\'s）：石砌外墙、金色剪刀徽记与弧形魔法长袍展示窗！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 8. F4 — EEYLOPS OWL EMPORIUM (咿啦猫头鹰商店 — Steep Spire + Hanging Cages + Owl Window)
// =========================================================================
export function createEeylopsOwlEmporium(haloTexture) {
  const m = new THREE.Group();
  const w = 2.85;
  const agedPlaster = createArchPBRMaterial('cobblestone', { color: '#8a8275', accent: '#625b50', roughness: 0.9, bumpScale: 0.062, repeatX: 1.6, repeatY: 1.5 });
  const darkTimber = createArchPBRMaterial('vertical_timber', { color: '#3d3128', roughness: 0.74, bumpScale: 0.042, repeatX: 1.6, repeatY: 1.4 });
  const shingleBrown = createArchPBRMaterial('slate_shingle', { color: '#634532', roughness: 0.76, bumpScale: 0.055, repeatX: 2.6, repeatY: 2.6 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x24262b, roughness: 0.42, metalness: 0.78 });

  addFoundationPlinth(m, 2.74, 2.52, 0.18, darkTimber);

  const lower = new THREE.Mesh(createRoundedBoxGeo(2.66, 1.85, 2.45, 0.04, 2), darkTimber);
  lower.position.y = 0.16 + 0.925;
  lower.castShadow = true;
  const upper = new THREE.Mesh(createRoundedBoxGeo(2.46, 1.55, 2.32, 0.04, 2), agedPlaster);
  upper.position.y = 0.16 + 1.85 + 0.775;
  upper.castShadow = true;

  // Tall steep fairy-tale needle spire (尖顶) with snow-dusted eaves & gilded finial!
  const spire = new THREE.Mesh(new THREE.ConeGeometry(1.56, 3.65, 8), shingleBrown);
  spire.position.y = 3.56 + 1.78;
  spire.castShadow = true;
  const spireSnow = new THREE.Mesh(new THREE.ConeGeometry(1.12, 1.85, 8), getSnowDustingMat());
  spireSnow.position.y = 3.56 + 2.7;
  const spireFinial = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.04, 0.65, 8),
    new THREE.MeshStandardMaterial({ color: 0xf0c858, roughness: 0.25, metalness: 0.86 })
  );
  spireFinial.position.y = 3.56 + 3.85;
  const dormer = new THREE.Mesh(createRoundedBoxGeo(0.66, 0.68, 0.72, 0.03, 2), darkTimber);
  dormer.position.set(0, 4.28, 0.88);
  addRecessedWindow(m, { x: 0, y: 4.28, z: 1.24, w: 0.48, h: 0.5, variant: 'warm', frameMat: darkTimber });
  m.add(lower, upper, spire, spireSnow, spireFinial, dormer);

  addRecessedWindow(m, { x: 0, y: 2.9, z: 1.16, w: 0.9, h: 0.92, variant: 'warm', frameMat: darkTimber });

  [[-1.36, 3.0], [-1.05, 2.7], [1.05, 2.7], [1.38, 2.9]].forEach(([cx, cy]) => {
    const cage = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.34, 8, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x2a2d34, wireframe: true })
    );
    cage.position.set(cx, cy, 1.32);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.12, 8), ironMat);
    cap.position.set(cx, cy + 0.22, 1.32);
    m.add(cage, cap);
  });

  const signTex = makeTextPlaqueTexture(['EEYLOPS OWL', 'EMPORIUM'], {
    w: 512,
    h: 144,
    bg: '#38342c',
    border: '#c2a668',
    color: '#f7de94',
    font: 'bold 46px Georgia, serif',
    subFont: 'bold 44px Georgia, serif'
  });
  const fasciaBox = new THREE.Mesh(createRoundedBoxGeo(2.76, 0.56, 0.2, 0.03, 2), darkTimber);
  fasciaBox.position.set(0, 1.88, 1.26);
  const fasciaFace = new THREE.Mesh(new THREE.PlaneGeometry(2.64, 0.46), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6 }));
  fasciaFace.position.set(0, 1.88, 1.365);
  m.add(fasciaBox, fasciaFace);

  addRecessedWindow(m, { x: 0, y: 0.92, z: 1.23, w: 0.86, h: 1.14, variant: 'owl', frameMat: darkTimber });
  [-0.86, 0.86].forEach((dx) => {
    addRecessedDoor(m, { x: dx, y: 0.16, z: 1.23, w: 0.56, h: 1.34, doorMat: darkTimber, frameMat: darkTimber, glassTop: false });
  });

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd274, transparent: true, opacity: 0.45, depthWrite: false })
    );
    glow.scale.set(1.9, 1.9, 1);
    glow.position.set(0, 1.0, 1.56);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '🦉 咿啦猫头鹰商店（Eeylops Owl Emporium）：巫师尖顶木瓦阁楼、铁艺鸟笼与内凹猫头鹰暖光窗！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 9. F5 — MAGICAL MENAGERIE (神奇动物商店 — AO Sandstone + Turret + Recessed Creature Windows)
// =========================================================================
export function createMagicalMenagerie(haloTexture) {
  const m = new THREE.Group();
  const w = 2.95;
  const sandstone = createArchPBRMaterial('handmade_brick', { color: '#b56042', roughness: 0.85, bumpScale: 0.056, repeatX: 1.8, repeatY: 1.8 });
  const terracotta = new THREE.MeshStandardMaterial({ color: 0xb66e42, roughness: 0.72 });
  const woodBrown = new THREE.MeshStandardMaterial({ color: 0x8a522d, roughness: 0.72 });
  const slateRoof = createArchPBRMaterial('slate_shingle', { color: '#5f5750', roughness: 0.74, bumpScale: 0.052, repeatX: 2.2, repeatY: 2.2 });

  addFoundationPlinth(m, 2.86, 2.58, 0.18, terracotta);

  const body = new THREE.Mesh(createRoundedBoxGeo(2.82, 3.65, 2.5, 0.05, 2), sandstone);
  body.position.y = 0.16 + 1.825;
  body.castShadow = true;

  const gable = new THREE.Mesh(new THREE.ConeGeometry(1.68, 1.38, 4), slateRoof);
  gable.rotation.y = Math.PI / 4;
  gable.position.set(0.15, 4.46, 0);
  const chim = new THREE.Mesh(createRoundedBoxGeo(0.44, 0.95, 0.44, 0.03, 2), sandstone);
  chim.position.set(1.05, 4.5, -0.2);

  const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 4.4, 16), sandstone);
  turret.position.set(-1.26, 2.36, 0.68);
  const turretRoof = new THREE.Mesh(new THREE.ConeGeometry(0.48, 1.28, 16), terracotta);
  turretRoof.position.set(-1.26, 5.14, 0.68);
  m.add(body, gable, chim, turret, turretRoof);

  addRecessedWindow(m, { x: 0.1, y: 3.02, z: 1.26, w: 1.38, h: 1.22, arched: true, variant: 'menagerie', frameMat: terracotta });

  const signTex = makeTextPlaqueTexture(['MAGICAL MENAGERIE'], {
    w: 512,
    h: 112,
    bg: '#b66e42',
    border: '#5a321a',
    color: '#fff4d4',
    font: 'bold 40px Georgia, serif'
  });
  const fasciaBox = new THREE.Mesh(createRoundedBoxGeo(2.9, 0.46, 0.2, 0.03, 2), terracotta);
  fasciaBox.position.set(0, 2.02, 1.28);
  const fasciaFace = new THREE.Mesh(new THREE.PlaneGeometry(2.78, 0.38), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.58 }));
  fasciaFace.position.set(0, 2.02, 1.385);
  m.add(fasciaBox, fasciaFace);

  addRecessedDoor(m, { x: 0, y: 0.16, z: 1.25, w: 0.68, h: 1.48, doorMat: woodBrown, frameMat: terracotta, glassTop: true });
  [-0.86, 0.86].forEach((wx) => {
    addRecessedWindow(m, { x: wx, y: 1.08, z: 1.25, w: 0.82, h: 1.08, variant: 'menagerie', frameMat: terracotta });
  });

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd584, transparent: true, opacity: 0.4, depthWrite: false })
    );
    glow.scale.set(2.0, 2.0, 1);
    glow.position.set(0.1, 3.0, 1.58);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '🐉 神奇动物商店（Magical Menagerie）：砂岩圆塔、巨型内凹魔兽拱窗与宠物展示橱窗！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 10. F6 — WHITE GLASS-DOME GARDEN ROTUNDA PAVILION (白色玻璃穹顶花园凉亭)
// =========================================================================
export function createGlassDomeGardenPavilion(haloTexture) {
  const m = new THREE.Group();
  const w = 3.25;
  const marbleWhite = createArchPBRMaterial('fluted_marble', { color: '#f4f1ea', roughness: 0.42, metalness: 0.06, bumpScale: 0.036, repeatX: 2.0, repeatY: 1.5 });
  const brickStep = createArchPBRMaterial('handmade_brick', { color: '#a8523e', roughness: 0.82, bumpScale: 0.048, repeatX: 2.0, repeatY: 1.0 });
  const domeGlass = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfff0d0,
    emissiveIntensity: 0.22,
    transparent: true,
    opacity: 0.46,
    roughness: 0.14,
    metalness: 0.2
  });
  const domeLattice = new THREE.MeshStandardMaterial({ color: 0xf5f2eb, wireframe: true });
  const waterBlue = new THREE.MeshStandardMaterial({
    color: 0x5ca4d6,
    emissive: 0x245a88,
    emissiveIntensity: 0.36,
    roughness: 0.14,
    metalness: 0.26
  });
  const vineGreen = new THREE.MeshStandardMaterial({ color: 0x457d44, roughness: 0.84 });
  const roseRed = new THREE.MeshStandardMaterial({ color: 0xd94862, roughness: 0.7 });
  const rosePink = new THREE.MeshStandardMaterial({ color: 0xf2a6be, roughness: 0.7 });

  addFoundationPlinth(m, 3.16, 2.75, 0.1, marbleWhite);

  const baseDrum = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.18, 1.48, 24), marbleWhite);
  baseDrum.position.set(-0.18, 0.82, -0.2);
  baseDrum.castShadow = true;
  const midRing = new THREE.Mesh(new THREE.CylinderGeometry(1.24, 1.24, 0.15, 24), marbleWhite);
  midRing.position.set(-0.18, 1.58, -0.2);
  m.add(baseDrum, midRing);

  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.082, 1.66, 12), marbleWhite);
    col.position.set(-0.18 + Math.cos(a) * 1.02, 2.42, -0.2 + Math.sin(a) * 1.02);
    m.add(col);
  }
  const topRing = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.16, 0.2, 24), marbleWhite);
  topRing.position.set(-0.18, 3.3, -0.2);
  const glassDome = new THREE.Mesh(
    new THREE.SphereGeometry(1.12, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52),
    domeGlass
  );
  glassDome.position.set(-0.18, 3.36, -0.2);
  const latticeDome = new THREE.Mesh(
    new THREE.SphereGeometry(1.14, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
    domeLattice
  );
  latticeDome.position.set(-0.18, 3.36, -0.2);
  m.add(topRing, glassDome, latticeDome);

  for (let s = 0; s < 9; s++) {
    const t = s / 8;
    const ang = -0.35 + t * 1.65;
    const r = 1.28;
    const step = new THREE.Mesh(createRoundedBoxGeo(0.58, 0.16, 0.3, 0.02, 1), brickStep);
    step.position.set(-0.18 + Math.cos(ang) * r, 0.2 + t * 1.32, -0.2 + Math.sin(ang) * r);
    step.rotation.y = -ang;
    m.add(step);
  }

  const basin = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.085, 10, 20), marbleWhite);
  basin.rotation.x = Math.PI / 2;
  basin.position.set(-0.45, 0.18, 1.05);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.08, 20), waterBlue);
  water.position.set(-0.45, 0.16, 1.05);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.72, 12), marbleWhite);
  stem.position.set(-0.45, 0.5, 1.05);
  const bowl1 = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.14, 0.12, 16), marbleWhite);
  bowl1.position.set(-0.45, 0.56, 1.05);
  const bowl2 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.08, 0.1, 14), marbleWhite);
  bowl2.position.set(-0.45, 0.86, 1.05);
  m.add(basin, water, stem, bowl1, bowl2);

  // Real petal-by-petal climbing roses & garden flower beds (ZERO spheres!)
  [
    [-1.18, 2.5, 0.1, 0xd94862],
    [-1.14, 2.92, -0.2, 0xe8647c],
    [1.15, 0.24, 0.95, 0xf2a6be],
    [-1.08, 0.22, 1.15, 0xf7bfd2]
  ].forEach(([fx, fy, fz, col]) => {
    const fl = createRealFlowerCluster({ petalColor: col, leafColor: 0x457d44, blossoms: 5, spread: 0.24, scale: 0.95 });
    fl.position.set(fx, fy, fz);
    m.add(fl);
  });
  const climbVine = createRealLeafSpray({ leafColor: 0x457d44, count: 16, spreadX: 0.26, spreadY: 0.65, spreadZ: 0.26, leafScale: 0.9 });
  climbVine.position.set(0.95, 1.95, 0.35);
  m.add(climbVine);

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xfff0c2, transparent: true, opacity: 0.48, depthWrite: false })
    );
    glow.scale.set(2.1, 2.1, 1);
    glow.position.set(-0.18, 2.7, -0.2);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'artisanCulinary',
    venue: 'teasalon',
    houseKeyword: '白色玻璃穹顶花园凉亭',
    label: '🫖 玻璃穹顶花园茶亭 · Fortnum & Mason 下午茶工坊（双击亲手烘焙司康与蛋糕！）',
    message: '⛲ 白色玻璃穹顶花园凉亭：【双击】进入英式下午茶沙龙，实时观察司康/蛋糕烘烤上色并逐件摆盘！'
  });

  return { w, mesh: m };
}


// =========================================================================
// 11. R1 — FRENCH PERGOLA FLOWER TERRACE (法式木格花架露台咖啡庭院 — Image 1)
// Rustic oak pergola beams draped in cascading white lilac/jasmine blossoms,
// fluted white column, arched cream door, rattan chair, tea table & warm pendant lamp!
// =========================================================================
export function createFrenchPergolaTerrace(haloTexture) {
  const m = new THREE.Group();
  const w = 3.2;
  const creamWall = createArchPBRMaterial('limewash_plaster', { color: '#efe5d2', roughness: 0.8, bumpScale: 0.038, repeatX: 1.6, repeatY: 1.5 });
  const oakBeam = new THREE.MeshStandardMaterial({ color: 0x6b472a, roughness: 0.8 });
  const warmWood = new THREE.MeshStandardMaterial({ color: 0xd8c3a0, roughness: 0.74 });
  const whiteStone = createArchPBRMaterial('ashlar_stone', { color: '#f6f2ea', roughness: 0.68, bumpScale: 0.028 });
  const foliageGreen = new THREE.MeshStandardMaterial({ color: 0x4c7442, roughness: 0.86 });
  const lilacWhite = new THREE.MeshStandardMaterial({ color: 0xfbf9f2, roughness: 0.72 });
  const blushPink = new THREE.MeshStandardMaterial({ color: 0xebb0be, roughness: 0.72 });

  addFoundationPlinth(m, 3.1, 2.55, 0.22, whiteStone);

  // Back & right cream stucco courtyard walls + raised wooden terrace deck & steps
  const backWall = new THREE.Mesh(createRoundedBoxGeo(2.96, 3.15, 0.28, 0.04, 2), creamWall);
  backWall.position.set(0, 1.78, -1.05);
  backWall.castShadow = true;
  const rightWall = new THREE.Mesh(createRoundedBoxGeo(0.28, 3.15, 2.35, 0.04, 2), creamWall);
  rightWall.position.set(1.34, 1.78, 0);
  const deck = new THREE.Mesh(createRoundedBoxGeo(2.85, 0.34, 1.85, 0.03, 2), warmWood);
  deck.position.set(0, 0.38, -0.2);
  const step1 = new THREE.Mesh(createRoundedBoxGeo(1.65, 0.16, 0.42, 0.02, 1), warmWood);
  step1.position.set(0.25, 0.24, 0.92);
  m.add(backWall, rightWall, deck, step1);

  // Fluted classical left column + carved white balustrade
  const colBase = new THREE.Mesh(createRoundedBoxGeo(0.42, 0.95, 0.42, 0.03, 2), whiteStone);
  colBase.position.set(-1.18, 0.86, 0.82);
  const colShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 1.95, 14), whiteStone);
  colShaft.position.set(-1.18, 2.28, 0.82);
  const rail = new THREE.Mesh(createRoundedBoxGeo(0.95, 0.56, 0.1, 0.02, 2), whiteStone);
  rail.position.set(-0.62, 0.72, 0.82);
  m.add(colBase, colShaft, rail);

  // Rustic dark-oak pergola rafters overhead
  for (let i = 0; i < 5; i++) {
    const beam = new THREE.Mesh(createRoundedBoxGeo(3.2, 0.14, 0.16, 0.02, 1), oakBeam);
    beam.position.set(0, 3.36, -0.95 + i * 0.48);
    m.add(beam);
  }

  // Arched cream glass door on back wall + café tea table & cozy rattan chair
  addRecessedDoor(m, { x: -0.42, y: 0.54, z: -0.9, w: 0.92, h: 1.78, doorMat: warmWood, frameMat: oakBeam, glassTop: true });
  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 14), whiteStone);
  tableTop.position.set(0.38, 1.04, -0.15);
  const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 0.52, 8), whiteStone);
  tableLeg.position.set(0.38, 0.78, -0.15);
  const chair = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.46, 0.46, 0.06, 2), oakBeam);
  chair.position.set(-0.32, 0.8, 0.05);
  m.add(tableTop, tableLeg, chair);

  // Real petal-by-petal cascading white lilac & pink flower clusters over pergola & steps (ZERO spheres!)
  [
    [-1.15, 3.45, 0.85, 0xfbf9f2, 1.15],
    [-0.35, 3.5, 0.92, 0xfbf9f2, 1.05],
    [0.85, 3.36, 0.78, 0xfbf9f2, 0.95],
    [-0.92, 1.55, 0.72, 0xebb0be, 0.95],
    [-0.85, 0.32, 1.12, 0xebb0be, 0.85],
    [1.15, 0.38, 1.02, 0xf4c2cf, 0.85]
  ].forEach(([fx, fy, fz, col, sc]) => {
    const fl = createRealFlowerCluster({ petalColor: col, leafColor: 0x4c7442, blossoms: 5, spread: 0.28, scale: sc });
    fl.position.set(fx, fy, fz);
    m.add(fl);
  });
  const pergolaVine = createRealLeafSpray({ leafColor: 0x4c7442, count: 18, spreadX: 0.4, spreadY: 0.65, spreadZ: 0.25, leafScale: 0.92 });
  pergolaVine.position.set(-1.18, 2.6, 0.88);
  m.add(pergolaVine);
  addSnowCap(m, { x: 0, y: 3.46, z: 0, w: 3.1, h: 0.06, d: 2.0 });

  // Warm glowing hanging pergola lantern
  const lamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xfff0b2, emissive: 0xffc858, emissiveIntensity: 2.0 })
  );
  lamp.position.set(0.1, 2.86, 0.15);
  m.add(lamp);

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe296, transparent: true, opacity: 0.5, depthWrite: false })
    );
    glow.scale.set(2.2, 2.2, 1);
    glow.position.set(0.1, 2.86, 0.35);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'artisanCulinary',
    venue: 'teasalon',
    houseKeyword: '法式木格花架露台',
    label: '🫖 法式花架露台茶座 · 英式下午茶工坊（双击烘焙司康、维多利亚蛋糕与可露丽！）',
    message: '🌿 法式木格花架露台咖啡庭院：【双击】体验英式皇家下午茶 3D 真实烘焙工坊！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 12. R2 — MIN MOD BOTANICAL GLASSHOUSE CAFÉ (森林玻璃花房咖啡屋 — Image 2)
// 3-story cream-stucco Mediterranean café crowned with a dark-green iron & glass
// greenhouse, tall lush side tree, stepped stone garden stairs & warm arched "Min Mod" door!
// =========================================================================
export function createMinModGlasshouseCafe(haloTexture) {
  const m = new THREE.Group();
  const w = 3.55;
  const stucco = createArchPBRMaterial('board_concrete', { color: '#cfd3d6', roughness: 0.84, bumpScale: 0.042, repeatX: 1.8, repeatY: 1.6 });
  const greenhouseGreen = new THREE.MeshStandardMaterial({ color: 0x244a38, roughness: 0.48, metalness: 0.35 });
  const stoneStep = createArchPBRMaterial('cobblestone', { color: '#a69e92', accent: '#7e786e', roughness: 0.88, bumpScale: 0.05 });
  const treeFoliage = new THREE.MeshStandardMaterial({ color: 0x4f8a42, roughness: 0.84 });
  const barkMat = new THREE.MeshStandardMaterial({ color: 0x5c422c, roughness: 0.88 });
  const glassMat = makeWarmGlassMat('warm');

  addFoundationPlinth(m, 3.45, 2.65, 0.16, stoneStep);

  // Left main 2-story stucco café tower
  const tower = new THREE.Mesh(createRoundedBoxGeo(1.95, 3.1, 2.25, 0.05, 2), stucco);
  tower.position.set(-0.62, 1.7, -0.1);
  tower.castShadow = true;
  m.add(tower);

  // 3rd Floor Crown: Dark-Green Iron & Glass Gable Botanical Conservatory!
  const ghBox = new THREE.Mesh(createRoundedBoxGeo(1.92, 1.18, 2.15, 0.03, 2), glassMat);
  ghBox.position.set(-0.62, 3.82, -0.1);
  const ghFrame = new THREE.Mesh(createRoundedBoxGeo(1.98, 0.12, 2.22, 0.02, 1), greenhouseGreen);
  ghFrame.position.set(-0.62, 4.42, -0.1);
  const ghRoof = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 1.5, 0.72, 4), greenhouseGreen);
  ghRoof.rotation.y = Math.PI / 4;
  ghRoof.position.set(-0.62, 4.82, -0.1);
  m.add(ghBox, ghFrame, ghRoof);

  // Right terraced stone garden + descending hillside stone steps + lush green tree!
  const terraceBase = new THREE.Mesh(createRoundedBoxGeo(1.42, 1.65, 2.1, 0.04, 2), stucco);
  terraceBase.position.set(0.95, 0.98, -0.15);
  m.add(terraceBase);

  for (let s = 0; s < 7; s++) {
    const step = new THREE.Mesh(createRoundedBoxGeo(0.76, 0.22, 0.34, 0.02, 1), stoneStep);
    step.position.set(0.55 + s * 0.08, 0.28 + (6 - s) * 0.22, 0.12 + s * 0.18);
    m.add(step);
  }

  // Tall leafy garden tree built from REAL individual sculpted leaves (ZERO green spheres!)
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 2.3, 8), barkMat);
  trunk.position.set(0.92, 2.85, -0.45);
  trunk.rotation.z = -0.18;
  m.add(trunk);
  const canopy = createRealLeafSpray({ leafColor: 0x4f8a42, count: 44, spreadX: 0.95, spreadY: 0.68, spreadZ: 0.78, leafScale: 1.45 });
  canopy.position.set(1.12, 4.18, -0.35);
  m.add(canopy);
  addSnowCap(m, { x: -0.62, y: 4.5, z: -0.1, w: 1.92, h: 0.07, d: 2.12 });

  // Warm glowing arched doors & "Min Mod" signboard + cascading greenery
  addRecessedDoor(m, { x: -0.62, y: 0.16, z: 1.02, w: 0.86, h: 1.24, doorMat: greenhouseGreen, frameMat: stucco, glassTop: true });
  addRecessedWindow(m, { x: -0.62, y: 2.38, z: 1.02, w: 0.96, h: 1.05, arched: true, variant: 'warm', frameMat: greenhouseGreen, flowerBox: true });

  const signTex = makeTextPlaqueTexture(['Min Mod'], {
    w: 256,
    h: 96,
    bg: '#f5efe0',
    border: '#687a62',
    color: '#2c3c2e',
    font: 'italic bold 44px Georgia, serif'
  });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.32), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.55 }));
  sign.position.set(-0.62, 1.58, 1.06);
  m.add(sign);

  // Real leaf-by-leaf trailing vines along balcony & terrace (ZERO spheres!)
  [[-1.25, 3.15, 1.08], [-0.45, 3.18, 1.08], [0.95, 1.88, 0.96]].forEach(([vx, vy, vz]) => {
    const vine = createRealLeafSpray({ leafColor: 0x4f8a42, count: 14, spreadX: 0.34, spreadY: 0.18, spreadZ: 0.16, leafScale: 0.85 });
    vine.position.set(vx, vy, vz);
    m.add(vine);
  });

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe090, transparent: true, opacity: 0.45, depthWrite: false })
    );
    glow.scale.set(2.3, 2.3, 1);
    glow.position.set(-0.62, 3.8, 1.1);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'artisanCulinary',
    venue: 'coffee',
    houseKeyword: '森林玻璃花房咖啡屋',
    label: '☕ 森林玻璃花房 · Blue Bottle / % Arabica 咖啡吧（双击萃取浓缩与打发云朵奶盖！）',
    message: '🌱 森林玻璃花房咖啡屋：【双击】进入精品咖啡吧，体验浓缩萃取、电动打发彩色奶盖与装饰！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 13. R3 — SNOWDROP GOTHIC TURRET COTTAGE (雪落哥特白砖尖塔小屋 — Image 3)
// Pale white-brick Victorian Gothic cottage with steep dark-shingle conical turret,
// snow-dusted roof, pointed lancet glowing windows, porch balustrade & fairy-lit tree!
// =========================================================================
export function createSnowdropGothicCottage(haloTexture) {
  const m = new THREE.Group();
  const w = 3.4;
  const whiteBrick = createArchPBRMaterial('whitewashed_brick', { color: '#ece8e0', roughness: 0.86, bumpScale: 0.054, repeatX: 1.8, repeatY: 2.0 });
  const trimWhite = new THREE.MeshStandardMaterial({ color: 0xf7f6f2, roughness: 0.64 });
  const charcoalRoof = createArchPBRMaterial('slate_shingle', { color: '#343942', roughness: 0.66, bumpScale: 0.056, repeatX: 2.6, repeatY: 2.6 });
  const oakDoor = new THREE.MeshStandardMaterial({ color: 0x5c361e, roughness: 0.72 });
  const snowWhite = new THREE.MeshStandardMaterial({ color: 0xf6f9ff, roughness: 0.65 });

  addFoundationPlinth(m, 3.3, 2.65, 0.2, trimWhite);

  // Main left Gothic cottage wing
  const mainBody = new THREE.Mesh(createRoundedBoxGeo(2.05, 3.15, 2.35, 0.04, 2), whiteBrick);
  mainBody.position.set(-0.5, 1.76, -0.1);
  mainBody.castShadow = true;
  const mainRoof = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 1.68, 1.55, 4), charcoalRoof);
  mainRoof.rotation.y = Math.PI / 4;
  mainRoof.position.set(-0.5, 4.1, -0.1);
  const snowPatch = new THREE.Mesh(new THREE.ConeGeometry(0.85, 0.65, 4), snowWhite);
  snowPatch.rotation.y = Math.PI / 4;
  snowPatch.position.set(-0.5, 4.65, -0.1);
  m.add(mainBody, mainRoof, snowPatch);

  // Signature Right Octagonal White-Brick Turret with Steep Snow-Dusted Conical Spire!
  const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.78, 3.45, 8), whiteBrick);
  turret.position.set(0.86, 1.9, 0.28);
  turret.castShadow = true;
  const turretSpire = new THREE.Mesh(new THREE.ConeGeometry(0.92, 2.05, 8), charcoalRoof);
  turretSpire.position.set(0.86, 4.64, 0.28);
  turretSpire.castShadow = true;
  m.add(turret, turretSpire);

  // Glowing tall lancet windows around the turret (1st & 2nd floor!)
  [-0.5, 0, 0.5].forEach((ang) => {
    const wx = 0.86 + Math.sin(ang) * 0.76;
    const wz = 0.28 + Math.cos(ang) * 0.76;
    [1.15, 2.75].forEach((wy) => {
      const wg = addRecessedWindow(m, { x: wx, y: wy, z: wz, w: 0.34, h: 0.96, arched: true, variant: 'warm', frameMat: trimWhite });
      wg.rotation.y = ang;
    });
  });

  // Left Porch Balustrade, Recessed Arched Oak Door & Upper Gothic Gable Window
  addRecessedDoor(m, { x: -0.5, y: 0.18, z: 1.08, w: 0.72, h: 1.38, doorMat: oakDoor, frameMat: trimWhite, glassTop: false });
  const balcony = new THREE.Mesh(createRoundedBoxGeo(1.75, 0.26, 0.42, 0.025, 2), trimWhite);
  balcony.position.set(-0.5, 1.88, 1.24);
  addRecessedWindow(m, { x: -0.5, y: 2.75, z: 1.08, w: 0.96, h: 0.92, arched: true, variant: 'warm', frameMat: trimWhite, flowerBox: true });
  m.add(balcony);

  // Twin warm porch lanterns
  [-1.02, 0.02].forEach((lx) => {
    const lamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 8, 6),
      new THREE.MeshStandardMaterial({ color: 0xffe694, emissive: 0xffc64a, emissiveIntensity: 2.0 })
    );
    lamp.position.set(lx, 1.25, 1.22);
    m.add(lamp);
  });

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffdc88, transparent: true, opacity: 0.46, depthWrite: false })
    );
    glow.scale.set(2.2, 2.2, 1);
    glow.position.set(0.86, 2.2, 1.2);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '❄️ 雪落哥特白砖尖塔小屋（Snowdrop Cottage）：八角白砖尖塔、雪覆黑瓦顶与尖拱暖光长窗！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 14. R4 — MAGIC COFFEE (复古深木魔法咖啡馆 — Image 4)
// Dark-walnut Victorian café with faceted glass bay window, burgundy-white double doors,
// crisp raised "MAGIC COFFEE" fascia sign, "welcome" mat & vintage black streetlamp!
// =========================================================================
export function createMagicCoffeeShop(haloTexture) {
  const m = new THREE.Group();
  const w = 3.5;
  const darkWalnut = createArchPBRMaterial('vertical_timber', { color: '#4d3525', roughness: 0.68, bumpScale: 0.048, repeatX: 2.0, repeatY: 1.6 });
  const burgundyDoor = new THREE.MeshStandardMaterial({ color: 0x7a1c24, roughness: 0.56 });
  const creamTrim = new THREE.MeshStandardMaterial({ color: 0xf5efe2, roughness: 0.6 });
  const ironBlack = new THREE.MeshStandardMaterial({ color: 0x1c1e24, roughness: 0.42, metalness: 0.78 });
  const cobbleStone = createArchPBRMaterial('cobblestone', { color: '#847a6e', accent: '#5c544b', roughness: 0.9, bumpScale: 0.058, repeatX: 2.2, repeatY: 1.2 });

  addFoundationPlinth(m, 3.45, 2.45, 0.14, cobbleStone);

  // Main dark-walnut café structure + projecting faceted right bay window
  const leftBody = new THREE.Mesh(createRoundedBoxGeo(1.65, 2.55, 2.1, 0.04, 2), darkWalnut);
  leftBody.position.set(-0.78, 1.4, -0.05);
  leftBody.castShadow = true;
  const rightBay = new THREE.Mesh(createRoundedBoxGeo(1.85, 2.55, 2.38, 0.05, 2), darkWalnut);
  rightBay.position.set(0.76, 1.4, 0.1);
  rightBay.castShadow = true;
  const roofCornice = new THREE.Mesh(createRoundedBoxGeo(3.55, 0.18, 2.55, 0.03, 2), darkWalnut);
  roofCornice.position.set(0, 2.74, 0.05);
  m.add(leftBody, rightBay, roofCornice);

  // Crisp White-Lettered "MAGIC COFFEE" Fascia + Left "MAGIC" Plaque
  const mainSignTex = makeTextPlaqueTexture(['MAGIC COFFEE'], {
    w: 512,
    h: 112,
    bg: '#34251c',
    border: '#a68658',
    color: '#ffffff',
    font: 'bold 52px Georgia, serif'
  });
  const mainSign = new THREE.Mesh(new THREE.PlaneGeometry(1.76, 0.42), new THREE.MeshStandardMaterial({ map: mainSignTex, roughness: 0.42 }));
  mainSign.position.set(0.76, 2.36, 1.305);

  const leftSignTex = makeTextPlaqueTexture(['MAGIC'], {
    w: 256,
    h: 96,
    bg: '#2c1e16',
    border: '#8c6d44',
    color: '#d8b67a',
    font: 'bold 46px Georgia, serif'
  });
  const leftSign = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.36), new THREE.MeshStandardMaterial({ map: leftSignTex, roughness: 0.48 }));
  leftSign.position.set(-0.72, 2.34, 1.02);
  m.add(mainSign, leftSign);

  // Burgundy-and-White Double French Doors + Tall Warm-Lit Right Glass Café Bay!
  addRecessedDoor(m, { x: -0.72, y: 0.14, z: 1.0, w: 1.02, h: 1.62, doorMat: burgundyDoor, frameMat: creamTrim, glassTop: true });
  addRecessedWindow(m, { x: 0.76, y: 1.12, z: 1.29, w: 1.54, h: 1.68, variant: 'bakery', frameMat: darkWalnut });

  // Vintage Black Streetlamp on far-left corner
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 2.25, 8), ironBlack);
  post.position.set(-1.62, 1.26, 1.05);
  const lampHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 8, 6),
    new THREE.MeshStandardMaterial({ color: 0xffe89e, emissive: 0xffc648, emissiveIntensity: 2.0 })
  );
  lampHead.position.set(-1.62, 2.42, 1.05);
  m.add(post, lampHead);

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd278, transparent: true, opacity: 0.48, depthWrite: false })
    );
    glow.scale.set(2.2, 2.2, 1);
    glow.position.set(0.76, 1.2, 1.65);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'artisanCulinary',
    venue: 'coffee',
    houseKeyword: '魔法咖啡馆',
    label: '☕ 魔法咖啡馆 · 精品现萃咖啡吧（双击体验现萃、选色打发奶盖与逐件摆饰！）',
    message: '☕ 魔法咖啡馆（MAGIC COFFEE）：【双击】进入精品咖啡吧亲手制作云朵拿铁与圣诞雪顶摩卡！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 15. R5 (6th slot) — AUTUMN PERSIMMON PORCH HOUSE "No.3" (3号暖秋柿子树门廊小屋 — Image 5)
// Crisp white porch cottage with "3" plaque, carved white porch railing, wooden steps,
// "Post" mailbox, warm autumn orange-leaf persimmon tree & silver watering can!
// =========================================================================
export function createAutumnPorchHouse(haloTexture) {
  const m = new THREE.Group();
  const w = 2.95;
  const crispWhite = createArchPBRMaterial('terracotta_stucco', { color: '#d89162', roughness: 0.86, bumpScale: 0.048, repeatX: 1.6, repeatY: 1.6 });
  const warmWood = new THREE.MeshStandardMaterial({ color: 0x7c5236, roughness: 0.78 });
  const autumnLeaf = new THREE.MeshStandardMaterial({ color: 0xd97448, roughness: 0.78 });
  const persimmonOrange = new THREE.MeshStandardMaterial({ color: 0xf48824, roughness: 0.45 });
  const silverMetal = new THREE.MeshStandardMaterial({ color: 0xcfd6de, roughness: 0.28, metalness: 0.82 });

  addFoundationPlinth(m, 2.88, 2.5, 0.24, crispWhite);

  const body = new THREE.Mesh(createRoundedBoxGeo(2.75, 3.25, 2.15, 0.05, 2), crispWhite);
  body.position.set(0, 1.85, -0.2);
  body.castShadow = true;
  const porchDeck = new THREE.Mesh(createRoundedBoxGeo(2.72, 0.22, 1.05, 0.03, 2), warmWood);
  porchDeck.position.set(0, 1.12, 1.1);
  const rail = new THREE.Mesh(createRoundedBoxGeo(1.65, 0.62, 0.08, 0.02, 2), crispWhite);
  rail.position.set(-0.46, 1.54, 1.54);
  m.add(body, porchDeck, rail);

  // Wooden right steps descending to the garden courtyard
  for (let s = 0; s < 4; s++) {
    const st = new THREE.Mesh(createRoundedBoxGeo(0.92, 0.2, 0.3, 0.02, 1), warmWood);
    st.position.set(0.84, 0.34 + (3 - s) * 0.22, 0.96 + s * 0.22);
    m.add(st);
  }

  // Front white glass-paneled door + left porch window + "3" house number
  addRecessedDoor(m, { x: 0.42, y: 1.22, z: 0.88, w: 0.86, h: 1.72, doorMat: crispWhite, frameMat: warmWood, glassTop: true });
  addRecessedWindow(m, { x: -0.68, y: 2.24, z: 0.88, w: 0.84, h: 0.88, variant: 'warm', frameMat: crispWhite });

  // Lower courtyard bench + "Post" mailbox + tiny silver watering can
  const bench = new THREE.Mesh(createRoundedBoxGeo(1.25, 0.44, 0.42, 0.03, 2), warmWood);
  bench.position.set(-0.42, 0.56, 1.25);
  const postBox = new THREE.Mesh(createRoundedBoxGeo(0.36, 0.28, 0.26, 0.02, 1), crispWhite);
  postBox.position.set(-0.88, 0.72, 1.54);
  const can = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.22, 10), silverMetal);
  can.position.set(1.02, 0.48, 1.52);
  m.add(bench, postBox, can);

  // Signature Warm Autumn Persimmon Tree built from REAL individual autumn leaves + hanging persimmons (ZERO spheres!)
  const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.07, 3.2, 8), warmWood);
  branch.position.set(-1.32, 1.85, 1.25);
  branch.rotation.z = -0.14;
  m.add(branch);
  const autumnSpray = createRealLeafSpray({
    leafColor: 0xd97448,
    count: 34,
    spreadX: 0.85,
    spreadY: 0.48,
    spreadZ: 0.45,
    leafScale: 1.15,
    berriesColor: 0xf48824
  });
  autumnSpray.position.set(-0.92, 3.42, 1.22);
  m.add(autumnSpray);
  addSnowCap(m, { x: 0, y: 3.52, z: -0.2, w: 2.74, h: 0.08, d: 2.14 });

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd284, transparent: true, opacity: 0.44, depthWrite: false })
    );
    glow.scale.set(2.0, 2.0, 1);
    glow.position.set(0.42, 2.95, 1.18);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '🍊 3号暖秋柿子树门廊小屋：红叶柿枝、雕花白栏杆、Post 复古邮箱与门廊木阶！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 16. R8 (9th slot, Far-Right Grand Landmark!) — POWDER-BLUE ROOF FRENCH BAROQUE CHATEAU (法式蓝顶宫廷公馆 — Image 6)
// Opulent cream-white & gold-gilded French Baroque palace with powder-blue shingle mansard roof,
// left octagonal domed turret, grand arched gold-grilled entrance, balustraded balcony & streetlamps!
// =========================================================================
export function createBlueRoofFrenchChateau(haloTexture) {
  const m = new THREE.Group();
  const w = 4.4;
  const ivoryMarble = createArchPBRMaterial('ashlar_stone', { color: '#f4eee2', roughness: 0.64, bumpScale: 0.032, repeatX: 2.0, repeatY: 1.8 });
  const powderBlueRoof = createArchPBRMaterial('standing_seam_zinc', { color: '#6e94b8', roughness: 0.46, metalness: 0.36, bumpScale: 0.045, repeatX: 2.6, repeatY: 1.8 });
  const goldGild = new THREE.MeshStandardMaterial({ color: 0xf4cf64, roughness: 0.24, metalness: 0.86 });
  const ironBlack = new THREE.MeshStandardMaterial({ color: 0x1e2228, roughness: 0.42, metalness: 0.78 });

  addFoundationPlinth(m, 4.3, 2.85, 0.24, ivoryMarble);

  // Main 2-story opulent cream-white Baroque palace block
  const body = new THREE.Mesh(createRoundedBoxGeo(3.35, 3.65, 2.45, 0.05, 2), ivoryMarble);
  body.position.set(0.35, 2.05, -0.1);
  body.castShadow = true;
  const mansard = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 2.22, 1.38, 4), powderBlueRoof);
  mansard.rotation.y = Math.PI / 4;
  mansard.position.set(0.35, 4.55, -0.1);
  mansard.castShadow = true;
  const roofCrest = new THREE.Mesh(createRoundedBoxGeo(1.75, 0.14, 0.14, 0.02, 1), goldGild);
  roofCrest.position.set(0.35, 5.28, -0.1);
  m.add(body, mansard, roofCrest);

  // Left Octagonal Bay Turret with Powder-Blue Dome & White Finial!
  const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.78, 3.45, 8), ivoryMarble);
  turret.position.set(-1.45, 1.95, 0.22);
  turret.castShadow = true;
  const turretDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.78, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
    powderBlueRoof
  );
  turretDome.position.set(-1.45, 3.68, 0.22);
  const turretFinial = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.52, 10), ivoryMarble);
  turretFinial.position.set(-1.45, 4.68, 0.22);
  m.add(turret, turretDome, turretFinial);

  [-0.45, 0.45].forEach((ang) => {
    const wx = -1.45 + Math.sin(ang) * 0.76;
    const wz = 0.22 + Math.cos(ang) * 0.76;
    [1.15, 2.72].forEach((wy) => {
      const wg = addRecessedWindow(m, { x: wx, y: wy, z: wz, w: 0.38, h: 0.92, arched: true, variant: 'warm', frameMat: ivoryMarble });
      wg.rotation.y = ang;
    });
  });

  // Grand Central Corinthian Portico + Gold-Grilled Double Entrance + 2nd-Floor Balcony & Pediment!
  addRecessedDoor(m, { x: 0.35, y: 0.22, z: 1.14, w: 1.18, h: 1.56, doorMat: goldGild, frameMat: ivoryMarble, glassTop: true });
  [-0.42, -0.24, 0.94, 1.12].forEach((cx) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.08, 1.72, 10), ivoryMarble);
    col.position.set(cx, 1.08, 1.38);
    m.add(col);
  });
  const balconyDeck = new THREE.Mesh(createRoundedBoxGeo(1.88, 0.18, 0.56, 0.03, 2), ivoryMarble);
  balconyDeck.position.set(0.35, 2.0, 1.36);
  const balconyRail = new THREE.Mesh(createRoundedBoxGeo(1.86, 0.38, 0.1, 0.02, 2), ivoryMarble);
  balconyRail.position.set(0.35, 2.28, 1.6);
  m.add(balconyDeck, balconyRail);

  addRecessedWindow(m, { x: 0.35, y: 2.98, z: 1.14, w: 1.12, h: 1.24, arched: true, variant: 'warm', frameMat: ivoryMarble, sillMat: goldGild });
  addRecessedWindow(m, { x: 1.55, y: 2.95, z: 1.14, w: 0.62, h: 1.02, arched: true, variant: 'warm', frameMat: ivoryMarble });
  addRecessedWindow(m, { x: 1.55, y: 1.08, z: 1.14, w: 0.62, h: 1.24, arched: true, variant: 'warm', frameMat: ivoryMarble });

  // Flanking Vintage Courtyard Streetlamps
  [-1.95, 1.78].forEach((lx) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 1.65, 8), ironBlack);
    post.position.set(lx, 1.05, 1.48);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 8, 6),
      new THREE.MeshStandardMaterial({ color: 0xfff0b2, emissive: 0xffc84a, emissiveIntensity: 2.0 })
    );
    bulb.position.set(lx, 1.92, 1.48);
    m.add(post, bulb);
  });

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe49a, transparent: true, opacity: 0.52, depthWrite: false })
    );
    glow.scale.set(2.8, 2.8, 1);
    glow.position.set(0.35, 1.5, 1.65);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'artisanCulinary',
    venue: 'gelato',
    houseKeyword: '巴洛克宫廷公馆',
    label: '🍦 粉蓝顶公馆 · Amorino 意式玫瑰花瓣冰淇淋坊（双击亲手一瓣一瓣抹花瓣甜筒！）',
    message: '🏰 法式粉蓝顶巴洛克宫廷公馆：【双击】进入意式冰淇淋坊，亲手一瓣一瓣抹出多色玫瑰甜筒！'
  });

  return { w, mesh: m };
}


// =========================================================================
// 17. R7 (7th slot) — A-FRAME GLASS CHRISTMAS CHALET (玻璃三角 A 字圣诞木屋 — Image 1)
// Iconic triangular natural-oak timber A-Frame cabin with snow-draped beams,
// propped-open skylight hatch, full transparent glass walls revealing glowing warm
// interior (hanging paper star, stove & white kettle, firewood stack, wooden table),
// front cream-cushioned bench, "Merry Christmas" wreath & snow-flocked pine trees!
// =========================================================================
export function createAFrameGlassChalet(haloTexture) {
  const m = new THREE.Group();
  const w = 3.55;
  const oakWood = createArchPBRMaterial('alpine_log', { color: '#9a6842', roughness: 0.82, bumpScale: 0.058, repeatX: 1.8, repeatY: 1.6 });
  const darkWood = createArchPBRMaterial('vertical_timber', { color: '#5c3e26', roughness: 0.8, bumpScale: 0.044, repeatX: 1.8, repeatY: 1.6 });
  const snowMat = getSnowDustingMat();
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xfff8e6,
    emissive: 0xffc660,
    emissiveIntensity: 0.14,
    transparent: true,
    opacity: 0.24,
    roughness: 0.08,
    metalness: 0.16,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const warmFloor = new THREE.MeshStandardMaterial({ color: 0xd6b488, roughness: 0.75 });
  const creamCushion = new THREE.MeshStandardMaterial({ color: 0xfbf6ea, roughness: 0.9 });

  addFoundationPlinth(m, 3.45, 2.75, 0.14, snowMat);

  // Cozy warm wooden interior floor
  const floor = new THREE.Mesh(createRoundedBoxGeo(3.2, 0.1, 2.5, 0.02, 1), warmFloor);
  floor.position.set(0, 0.18, 0);
  m.add(floor);

  // Iconic Triangular A-Frame Oak Timber Rafters (Front & Back) + Thick Snow Drifts!
  const beamLen = 4.25;
  const peakY = 3.92;
  [-1.12, 1.12].forEach((bz) => {
    [-1, 1].forEach((side) => {
      const rafter = new THREE.Mesh(createRoundedBoxGeo(0.16, beamLen, 0.16, 0.02, 1), oakWood);
      rafter.position.set(side * 0.84, peakY * 0.52, bz);
      rafter.rotation.z = side * 0.42;
      rafter.castShadow = true;
      m.add(rafter);

      // Thick soft snow ribbon draped naturally along the front sloping beams!
      if (bz > 0) {
        const snowEdge = new THREE.Mesh(createRoundedBoxGeo(0.2, beamLen * 0.94, 0.2, 0.05, 2), snowMat);
        snowEdge.position.set(side * 0.88, peakY * 0.54 + 0.08, bz + 0.06);
        snowEdge.rotation.z = side * 0.42;
        m.add(snowEdge);
      }
    });
  });

  // Transparent glass sloping roof panels + front/back triangular glass panes
  [-1, 1].forEach((side) => {
    const roofGlass = new THREE.Mesh(new THREE.PlaneGeometry(2.32, beamLen * 0.96), glassMat);
    roofGlass.position.set(side * 0.84, peakY * 0.52, 0);
    roofGlass.rotation.y = side * (Math.PI / 2);
    roofGlass.rotation.x = 0.42;
    m.add(roofGlass);
  });

  // Propped-Open Top Skylight Hatch Frame at the apex (signature detail from Image 1!)
  const hatch = new THREE.Mesh(createRoundedBoxGeo(1.05, 0.08, 1.15, 0.02, 1), oakWood);
  hatch.position.set(-0.32, peakY + 0.34, 0.1);
  hatch.rotation.z = 0.52;
  m.add(hatch);

  // Front Wood-Framed Glass Door + "Merry Christmas" Plaque + Image-2 Houndstooth Big-Bow Wreath!
  addRecessedDoor(m, { x: 0, y: 0.22, z: 1.14, w: 0.84, h: 1.56, doorMat: oakWood, frameMat: oakWood, glassTop: true });
  const wreath = createHoundstoothWreath({ scale: 1.35 });
  wreath.position.set(0, 2.48, 1.24);
  m.add(wreath);

  // Visible Glowing Cozy Interior Props: Hanging Paper Star, Stove + White Kettle, Table & Firewood!
  const paperStar = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.22, 0),
    new THREE.MeshStandardMaterial({ color: 0xfff4c8, emissive: 0xffcc52, emissiveIntensity: 2.0 })
  );
  paperStar.position.set(-0.35, 2.75, 0.15);
  const warmCoreLight = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xffe494, emissive: 0xffb838, emissiveIntensity: 1.8, transparent: true, opacity: 0.72 })
  );
  warmCoreLight.position.set(0, 1.25, -0.15);
  const stove = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.56, 0.42, 0.03, 1), new THREE.MeshStandardMaterial({ color: 0x2c3038, roughness: 0.5, metalness: 0.6 }));
  stove.position.set(0.75, 0.52, 0.25);
  const kettle = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), creamCushion);
  kettle.position.set(0.75, 0.9, 0.25);
  // Front-left wooden porch bench with fluffy cream cushion + front-right stacked firewood logs!
  const benchBase = new THREE.Mesh(createRoundedBoxGeo(0.78, 0.34, 0.42, 0.03, 1), darkWood);
  benchBase.position.set(-0.88, 0.36, 1.32);
  const benchPad = new THREE.Mesh(createRoundedBoxGeo(0.72, 0.12, 0.38, 0.03, 2), creamCushion);
  benchPad.position.set(-0.88, 0.56, 1.32);
  m.add(paperStar, warmCoreLight, stove, kettle, benchBase, benchPad);

  // Stacked miniature firewood pyramid on front-right porch
  for (let row = 0; row < 3; row++) {
    for (let k = 0; k < 3 - row; k++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.32, 8), darkWood);
      log.rotation.x = Math.PI / 2;
      log.position.set(0.72 + (k - (2 - row) * 0.5) * 0.12, 0.28 + row * 0.1, 1.32);
      m.add(log);
    }
  }

  // Flanking snow-flocked pine trees outside the chalet
  [[-1.85, 0.1, 1.65], [1.88, 0.1, 2.35]].forEach(([tx, tz, th]) => {
    const pCone = new THREE.Mesh(new THREE.ConeGeometry(th * 0.32, th, 10), snowMat);
    pCone.position.set(tx, th * 0.5 + 0.15, tz);
    m.add(pCone);
  });

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd678, transparent: true, opacity: 0.58, depthWrite: false })
    );
    glow.scale.set(2.8, 2.8, 1);
    glow.position.set(0, 1.45, 0.65);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'aFrameCabin',
    label: '⛺ 圣诞三角木屋（双击进入两层复古微缩木屋内部！）',
    message: '⛺ 圣诞三角 A 字木屋：【双击】进入两层温暖微缩木屋内部（草莓蛋糕餐桌、粉色沙发、红冰箱、二楼阁楼与门廊小熊沙发）！'
  });

  return { w, mesh: m };
}
