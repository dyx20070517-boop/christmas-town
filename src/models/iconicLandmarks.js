import * as THREE from 'three';
import { tagInteractive } from './helpers.js?v=202612071825';
import {
  addFoundationPlinth,
  addRecessedDoor,
  addRecessedWindow,
  createAOBrickTexture,
  createAOPlasterTexture,
  createInteriorGlassTexture,
  createRoundedBoxGeo,
  createShingleRoofTexture,
  createStripedAwningTexture
} from './proModelingKit.js?v=202612080030';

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
    emissiveIntensity: 0.9,
    roughness: 0.18
  });
}

// =========================================================================
// 1. SEMPEROPER DRESDEN (德累斯顿森帕歌剧院 — Beveled Sandstone + AO + Recessed Colonnade)
// =========================================================================
export function createSemperoperDresden(haloTexture) {
  const m = new THREE.Group();
  const w = 5.4;
  const sandstone = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#dac29a', '#5a4224', 0.28), roughness: 0.78 });
  const rusticated = new THREE.MeshStandardMaterial({ map: createAOBrickTexture('#bfa276', '#7d623d', 8, 8), roughness: 0.84 });
  const trimStone = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#f0e2c6', '#8a7248', 0.18), roughness: 0.66 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x3b4d44, roughness: 0.34, metalness: 0.76 });
  const roofSlate = new THREE.MeshStandardMaterial({ map: createShingleRoofTexture('#4e5c68', '#263038'), roughness: 0.66 });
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
  const rosePink = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#efa6b8', '#994258', 0.22), roughness: 0.72 });
  const deepRose = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#e2869e', '#8c354c', 0.26), roughness: 0.74 });
  const creamWhite = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#fff7ef', '#b89e8c', 0.16), roughness: 0.62 });
  const slateDome = new THREE.MeshStandardMaterial({ map: createShingleRoofTexture('#313845', '#181d24'), roughness: 0.48, metalness: 0.32 });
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

  // Central Grand Pavilion + Recessed Gold Entrance + "1875 GRAND BUDAPEST" Beveled Sign
  const centerPav = new THREE.Mesh(createRoundedBoxGeo(1.56, 4.22, 2.6, 0.05, 2), rosePink);
  centerPav.position.y = 0.24 + 2.11;
  addRecessedDoor(m, { x: 0, y: 0.24, z: 1.3, w: 0.78, h: 1.18, doorMat: goldMat, frameMat: creamWhite, glassTop: true });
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
    type: 'decorToast',
    message: '🏨 布达佩斯大饭店（Grand Budapest Hotel）：倒角樱花粉立面、真内凹拱窗阵列与对称双穹顶尖塔！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 3. PARISIAN BOULANGERIE (巴黎烘焙坊 — Beveled Cream Stone + Recessed Bakery Display)
// =========================================================================
export function createParisianBoulangerie(haloTexture) {
  const m = new THREE.Group();
  const w = 3.2;
  const creamStone = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#f0e4cc', '#9c8462', 0.24), roughness: 0.78 });
  const whitePilaster = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#fcf8f0', '#b5a68e', 0.14), roughness: 0.65 });
  const navyWood = new THREE.MeshStandardMaterial({ color: 0x1d3458, roughness: 0.58 });
  const slateRoof = new THREE.MeshStandardMaterial({ map: createShingleRoofTexture('#5c6670', '#2d333b'), roughness: 0.7 });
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
    type: 'decorToast',
    message: '🥐 巴黎烘焙坊（Parisian Boulangerie）：精雕法式石柱、内凹暖光面包橱窗与复古白色小自行车！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 4. VINTAGE CHRISTMAS CINEMA (复古圣诞电影院 — Beveled Cornice + Bulb Marquee)
// =========================================================================
export function createChristmasCinema(haloTexture) {
  const m = new THREE.Group();
  const w = 3.25;
  const taupeWall = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#c4a082', '#6e4e34', 0.25), roughness: 0.78 });
  const burgundy = new THREE.MeshStandardMaterial({ color: 0x7d1e2b, roughness: 0.62 });
  const crimsonRed = new THREE.MeshStandardMaterial({ color: 0xb8242e, roughness: 0.58 });
  const creamTrim = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#f7eee0', '#a69276', 0.15), roughness: 0.62 });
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
    type: 'decorToast',
    message: '🎬 复古圣诞电影院（CINEMA · WINTER SPECIAL）：璀璨霓虹灯牌、内凹拱窗与复古红金售票亭！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 5. F1 — PASTEL BLUE FLOWER TRUCK CAFÉ (蓝白露台花艺咖啡车 — Beveled Retro Truck)
// =========================================================================
export function createFlowerTruckCafe(haloTexture) {
  const m = new THREE.Group();
  const w = 3.2;
  const pastelBlue = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#a6cbe0', '#5a829c', 0.16), roughness: 0.46 });
  const peachWood = new THREE.MeshStandardMaterial({ color: 0xf4cfb8, roughness: 0.68 });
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
  [[-1.25, 0.3, 1.05, flowerPink], [1.18, 0.28, 1.05, flowerPink], [1.52, 0.3, 0.95, leafGreen]].forEach(([px, py, pz, fm]) => {
    const crate = new THREE.Mesh(createRoundedBoxGeo(0.36, 0.3, 0.32, 0.025, 1), woodCrate);
    crate.position.set(px, py * 0.6 + 0.06, pz);
    const bush = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), fm);
    bush.position.set(px, py + 0.18, pz);
    m.add(crate, bush);
  });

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
    type: 'decorToast',
    message: '🚐 蓝白露台花艺咖啡车：圆润倒角复古车身、向日葵花窗与屋顶蓝白条纹遮阳伞露台！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 6. F2 — LIBRAIRIE DES RÊVES BOOKSHOP (梦想书店 — AO Red Brick + Recessed Bookshop)
// =========================================================================
export function createLibrairieDesReves(haloTexture) {
  const m = new THREE.Group();
  const w = 3.05;
  const redBrick = new THREE.MeshStandardMaterial({ map: createAOBrickTexture('#a44a34', '#63291b', 10, 6), roughness: 0.82 });
  const cobaltBlue = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#164486', '#0a2248', 0.2), roughness: 0.5 });
  const creamWhite = new THREE.MeshStandardMaterial({ color: 0xfaf5ea, roughness: 0.62 });
  const slateRoof = new THREE.MeshStandardMaterial({ map: createShingleRoofTexture('#2f3640', '#161a20'), roughness: 0.65 });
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

  for (let i = 0; i < 8; i++) {
    const vx = -1.25 + i * 0.36;
    const bush = new THREE.Mesh(new THREE.SphereGeometry(0.21, 10, 8), i % 2 === 0 ? vineGreen : whiteFlower);
    bush.position.set(vx, 2.1 + Math.sin(i) * 0.07, 1.35);
    m.add(bush);
  }
  for (let k = 0; k < 5; k++) {
    const sideVine = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), vineGreen);
    sideVine.position.set(-1.4, 0.65 + k * 0.45, 1.32);
    m.add(sideVine);
  }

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
    type: 'decorToast',
    message: '📚 梦想书店（Librairie des Rêves）：红砖白框内凹窗、克莱因蓝书橱门面与复古奶油小摩托！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 7. F3 — MADAM MALKIN'S ROBES FOR ALL OCCASIONS (摩金夫人长袍专卖店)
// =========================================================================
export function createMadamMalkins(haloTexture) {
  const m = new THREE.Group();
  const w = 2.95;
  const paleStone = new THREE.MeshStandardMaterial({ map: createAOBrickTexture('#dedad0', '#9a9488', 10, 6), roughness: 0.84 });
  const indigoPlum = new THREE.MeshStandardMaterial({ color: 0x3b385e, roughness: 0.58 });
  const terracotta = new THREE.MeshStandardMaterial({ map: createShingleRoofTexture('#bc6842', '#70381e'), roughness: 0.72 });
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
  const agedPlaster = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#d8d1be', '#786e58', 0.28), roughness: 0.86 });
  const darkTimber = new THREE.MeshStandardMaterial({ color: 0x3b362e, roughness: 0.72 });
  const shingleBrown = new THREE.MeshStandardMaterial({ map: createShingleRoofTexture('#664834', '#2e1d12'), roughness: 0.76 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x24262b, roughness: 0.42, metalness: 0.78 });

  addFoundationPlinth(m, 2.74, 2.52, 0.18, darkTimber);

  const lower = new THREE.Mesh(createRoundedBoxGeo(2.66, 1.85, 2.45, 0.04, 2), darkTimber);
  lower.position.y = 0.16 + 0.925;
  lower.castShadow = true;
  const upper = new THREE.Mesh(createRoundedBoxGeo(2.46, 1.55, 2.32, 0.04, 2), agedPlaster);
  upper.position.y = 0.16 + 1.85 + 0.775;
  upper.castShadow = true;

  const spire = new THREE.Mesh(new THREE.ConeGeometry(1.78, 2.6, 10), shingleBrown);
  spire.position.y = 3.56 + 1.25;
  spire.castShadow = true;
  const dormer = new THREE.Mesh(createRoundedBoxGeo(0.66, 0.68, 0.72, 0.03, 2), darkTimber);
  dormer.position.set(0, 4.22, 0.92);
  addRecessedWindow(m, { x: 0, y: 4.22, z: 1.28, w: 0.48, h: 0.5, variant: 'warm', frameMat: darkTimber });
  m.add(lower, upper, spire, dormer);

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
  const sandstone = new THREE.MeshStandardMaterial({ map: createAOBrickTexture('#daa97a', '#8e6238', 10, 6), roughness: 0.82 });
  const terracotta = new THREE.MeshStandardMaterial({ color: 0xb66e42, roughness: 0.72 });
  const woodBrown = new THREE.MeshStandardMaterial({ color: 0x8a522d, roughness: 0.72 });
  const slateRoof = new THREE.MeshStandardMaterial({ map: createShingleRoofTexture('#665d56', '#332d29'), roughness: 0.74 });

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
  const marbleWhite = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#f8f5ef', '#b8b0a0', 0.16), roughness: 0.58 });
  const brickStep = new THREE.MeshStandardMaterial({ map: createAOBrickTexture('#a8523e', '#632d20', 6, 4), roughness: 0.82 });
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

  [
    [-1.18, 2.55, 0.1, roseRed],
    [-1.15, 2.95, -0.2, roseRed],
    [0.95, 1.95, 0.35, vineGreen],
    [1.15, 0.4, 0.95, rosePink],
    [-1.08, 0.34, 1.15, rosePink]
  ].forEach(([fx, fy, fz, fm]) => {
    const fl = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), fm);
    fl.position.set(fx, fy, fz);
    m.add(fl);
  });

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xfff0c2, transparent: true, opacity: 0.48, depthWrite: false })
    );
    glow.scale.set(2.1, 2.1, 1);
    glow.position.set(-0.18, 2.7, -0.2);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '⛲ 白色玻璃穹顶花园凉亭：大理石立柱、镂空玻璃穹顶、红砖旋转阶梯与蔚蓝庭院喷泉！'
  });

  return { w, mesh: m };
}
