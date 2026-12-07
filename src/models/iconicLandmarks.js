import * as THREE from 'three';
import { tagInteractive } from './helpers.js?v=202612071825';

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

function makeWarmArchedWindowMat() {
  const c = makeCanvas(128, 192);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 92, 10, 64, 96, 98);
  g.addColorStop(0, '#fff7d4');
  g.addColorStop(0.55, '#ffd078');
  g.addColorStop(1, '#c2762a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 192);
  ctx.strokeStyle = '#5a3a22';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(64, 0); ctx.lineTo(64, 192);
  ctx.moveTo(0, 64); ctx.lineTo(128, 64);
  ctx.moveTo(0, 128); ctx.lineTo(128, 128);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({
    map: tex,
    emissive: 0xffc668,
    emissiveMap: tex,
    emissiveIntensity: 0.95,
    roughness: 0.25
  });
}

// =========================================================================
// 1. SEMPEROPER DRESDEN (德累斯顿森帕歌剧院 — Image 1)
// Curved Renaissance-Revival sandstone rotunda, two-tier arched colonnade,
// central triumphal exedra with rose window & bronze quadriga chariot!
// =========================================================================
export function createSemperoperDresden(haloTexture) {
  const m = new THREE.Group();
  const w = 5.4;
  const sandstone = new THREE.MeshStandardMaterial({ color: 0xd9c29c, roughness: 0.78 });
  const rusticated = new THREE.MeshStandardMaterial({ color: 0xbda176, roughness: 0.84 });
  const trimStone = new THREE.MeshStandardMaterial({ color: 0xefe1c4, roughness: 0.68 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x3b4d44, roughness: 0.36, metalness: 0.72 });
  const roofSlate = new THREE.MeshStandardMaterial({ color: 0x4b5862, roughness: 0.66 });
  const winMat = makeWarmArchedWindowMat();

  // Main curved semicircular auditorium rotunda (2 stories + recessed upper clerestory drum)
  const rotundaBase = new THREE.Mesh(
    new THREE.CylinderGeometry(2.05, 2.1, 1.55, 24, 1, false, -Math.PI * 0.55, Math.PI * 1.1),
    rusticated
  );
  rotundaBase.position.set(0, 0.78, -0.35);
  rotundaBase.castShadow = true;

  const rotundaUpper = new THREE.Mesh(
    new THREE.CylinderGeometry(1.98, 2.02, 1.75, 24, 1, false, -Math.PI * 0.55, Math.PI * 1.1),
    sandstone
  );
  rotundaUpper.position.set(0, 2.42, -0.35);
  rotundaUpper.castShadow = true;

  const backCore = new THREE.Mesh(new THREE.BoxGeometry(4.1, 3.3, 1.85), sandstone);
  backCore.position.set(0, 1.65, -0.85);
  backCore.castShadow = true;

  // Recessed upper attic clerestory drum
  const atticDrum = new THREE.Mesh(new THREE.CylinderGeometry(1.58, 1.62, 0.88, 22), sandstone);
  atticDrum.position.set(0, 3.72, -0.55);
  const atticRoof = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.66, 0.32, 22), roofSlate);
  atticRoof.position.set(0, 4.3, -0.55);

  // Horizontal cornice rings
  [1.56, 3.3, 4.16].forEach((cy, idx) => {
    const r = idx === 2 ? 1.68 : 2.12;
    const cornice = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.14, 24), trimStone);
    cornice.position.set(0, cy, idx === 2 ? -0.55 : -0.35);
    m.add(cornice);
  });
  m.add(rotundaBase, rotundaUpper, backCore, atticDrum, atticRoof);

  // Curved colonnade arched windows & pilasters around the rotunda
  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    const ang = i * 0.24;
    const rWin = 2.04;
    const wx = Math.sin(ang) * rWin;
    const wz = -0.35 + Math.cos(ang) * rWin;

    // 1st & 2nd floor glowing arched windows
    [0.82, 2.4].forEach((wy) => {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.72, 0.08), winMat);
      win.position.set(wx, wy, wz);
      win.rotation.y = ang;
      m.add(win);
    });
    // Flanking Corinthian column between bays
    const colAng = ang + (i > 0 ? 0.12 : -0.12);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 1.55, 8), trimStone);
    col.position.set(Math.sin(colAng) * 2.1, 2.42, -0.35 + Math.cos(colAng) * 2.1);
    m.add(col);
  }

  // Central Triumphal Exedra Arch + Circular Rose Window + Bronze Quadriga Chariot!
  const exedra = new THREE.Mesh(new THREE.BoxGeometry(1.18, 4.35, 0.85), trimStone);
  exedra.position.set(0, 2.18, 1.48);
  exedra.castShadow = true;
  const portalArch = new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.15, 0.12), winMat);
  portalArch.position.set(0, 0.65, 1.9);
  const roseRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.055, 8, 18), rusticated);
  roseRing.position.set(0, 3.68, 1.92);
  const roseGlass = new THREE.Mesh(new THREE.CircleGeometry(0.29, 16), winMat);
  roseGlass.position.set(0, 3.68, 1.91);
  m.add(exedra, portalArch, roseRing, roseGlass);

  // Bronze Quadriga (4-horse chariot statue) crowning the Semperoper!
  const pedestal = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.34, 0.52), trimStone);
  pedestal.position.set(0, 4.52, 1.55);
  const chariot = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.28, 0.28), bronzeMat);
  chariot.position.set(0, 4.84, 1.44);
  const rider = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.22, 6, 8), bronzeMat);
  rider.position.set(0, 5.12, 1.44);
  m.add(pedestal, chariot, rider);
  [-0.24, -0.08, 0.08, 0.24].forEach((hx) => {
    const horse = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.2, 6, 8), bronzeMat);
    horse.rotation.x = Math.PI / 2 - 0.28;
    horse.position.set(hx, 4.86, 1.66);
    m.add(horse);
  });

  // Symmetrical Left & Right Flanking Pavilion Wings with arched portals
  [-1, 1].forEach((side) => {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(1.12, 2.85, 1.95), sandstone);
    wing.position.set(side * 2.15, 1.42, -0.35);
    wing.castShadow = true;
    const wingTrim = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.14, 2.04), trimStone);
    wingTrim.position.set(side * 2.15, 2.9, -0.35);
    const wingWin = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.92, 0.08), winMat);
    wingWin.position.set(side * 2.15, 1.85, 0.64);
    const wingDoor = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.05, 0.08), winMat);
    wingDoor.position.set(side * 2.15, 0.56, 0.64);
    m.add(wing, wingTrim, wingWin, wingDoor);
  });

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffdd88, transparent: true, opacity: 0.45, depthWrite: false })
    );
    glow.scale.set(2.4, 2.4, 1);
    glow.position.set(0, 3.68, 2.05);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '🏛️ 德累斯顿森帕歌剧院（Semperoper Dresden）：弧形文艺复兴柱廊、玫瑰圆窗与青铜四马战车雕塑！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 2. THE GRAND BUDAPEST HOTEL (布达佩斯大饭店 — Image 4)
// Symmetrical pastel-rose Alpine palace, crisp cream corner quoins,
// stepped baroque central gable + "1875 GRAND BUDAPEST" arch, twin dark domed cupolas!
// =========================================================================
export function createGrandBudapestHotel(haloTexture) {
  const m = new THREE.Group();
  const w = 5.2;
  const rosePink = new THREE.MeshStandardMaterial({ color: 0xefa7b8, roughness: 0.72 });
  const deepRose = new THREE.MeshStandardMaterial({ color: 0xe3889f, roughness: 0.74 });
  const creamWhite = new THREE.MeshStandardMaterial({ color: 0xfff6ee, roughness: 0.62 });
  const slateDome = new THREE.MeshStandardMaterial({ color: 0x2c323d, roughness: 0.44, metalness: 0.35 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf4cd64, roughness: 0.25, metalness: 0.82 });
  const winMat = makeWarmArchedWindowMat();

  // Main 4-story pastel-pink palace block
  const baseLower = new THREE.Mesh(new THREE.BoxGeometry(4.8, 1.55, 2.4), deepRose);
  baseLower.position.y = 0.78;
  baseLower.castShadow = true;
  const upperBody = new THREE.Mesh(new THREE.BoxGeometry(4.76, 2.55, 2.36), rosePink);
  upperBody.position.y = 1.55 + 1.275;
  upperBody.castShadow = true;
  const mansardRoof = new THREE.Mesh(new THREE.BoxGeometry(4.62, 0.56, 2.12), slateDome);
  mansardRoof.position.y = 4.38;
  m.add(baseLower, upperBody, mansardRoof);

  // Crisp cream-white horizontal belt courses & rusticated corner quoins
  [1.56, 2.85, 4.12].forEach((cy) => {
    const belt = new THREE.Mesh(new THREE.BoxGeometry(4.92, 0.1, 2.48), creamWhite);
    belt.position.y = cy;
    m.add(belt);
  });
  [-2.38, -0.78, 0.78, 2.38].forEach((qx) => {
    for (let k = 0; k < 10; k++) {
      const q = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.22, 0.08), creamWhite);
      q.position.set(qx, 0.25 + k * 0.4, 1.21);
      m.add(q);
    }
  });

  // Rhythmic symmetrical rows of warm arched cream-framed windows (4 floors × 6 bays)
  const bayXs = [-1.95, -1.28, 1.28, 1.95];
  [0.78, 2.18, 3.46].forEach((wy) => {
    bayXs.forEach((wx) => {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.68, 0.08), creamWhite);
      frame.position.set(wx, wy, 1.2);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.56, 0.09), winMat);
      glass.position.set(wx, wy, 1.21);
      m.add(frame, glass);
    });
  });

  // Central Grand Entrance Pavilion + "1875 GRAND BUDAPEST" Signboard Arch + Stepped Gable!
  const centerPav = new THREE.Mesh(new THREE.BoxGeometry(1.52, 4.2, 2.58), rosePink);
  centerPav.position.y = 2.1;
  const goldDoor = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.05, 0.1), winMat);
  goldDoor.position.set(0, 0.56, 1.3);
  const doorCanopy = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.08, 0.36), goldMat);
  doorCanopy.position.set(0, 1.15, 1.44);

  const signTex = makeTextPlaqueTexture(['1875', 'GRAND BUDAPEST'], {
    w: 512,
    h: 160,
    bg: '#f7d5df',
    border: '#fff5ec',
    color: '#7a223b',
    font: 'bold 34px Georgia, serif',
    subFont: 'bold 46px Georgia, serif'
  });
  const signBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(1.42, 0.46),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.55 })
  );
  signBoard.position.set(0, 2.48, 1.32);

  // Stepped Baroque Roof Pediment above center
  [
    [1.36, 0.32, 4.34],
    [0.98, 0.3, 4.64],
    [0.58, 0.28, 4.92]
  ].forEach(([pw, ph, py]) => {
    const step = new THREE.Mesh(new THREE.BoxGeometry(pw, ph, 0.35), rosePink);
    step.position.set(0, py, 1.05);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(pw + 0.08, 0.06, 0.4), creamWhite);
    cap.position.set(0, py + ph / 2 + 0.03, 1.05);
    m.add(step, cap);
  });
  m.add(centerPav, goldDoor, doorCanopy, signBoard);

  // Twin Symmetrical Left & Right Domed Cupola Turrets with Spires!
  [-2.05, 2.05].forEach((tx) => {
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.48, 0.55, 16), creamWhite);
    drum.position.set(tx, 4.4, 0.2);
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.47, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
      slateDome
    );
    dome.position.set(tx, 4.66, 0.2);
    const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.34, 10), creamWhite);
    lantern.position.set(tx, 5.22, 0.2);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.48, 8), slateDome);
    spire.position.set(tx, 5.62, 0.2);
    m.add(drum, dome, lantern, spire);
  });

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd5b8, transparent: true, opacity: 0.42, depthWrite: false })
    );
    glow.scale.set(2.2, 2.2, 1);
    glow.position.set(0, 0.9, 1.65);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '🏨 布达佩斯大饭店（Grand Budapest Hotel）：梦幻樱花粉对称立面、白色角砖与双穹顶尖塔！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 3. PARISIAN BOULANGERIE (巴黎烘焙坊 — Image 2)
// Cream-stone corner bakery, arched "Parisian Boulangerie" pediment + golden loaf on roof,
// 3 glowing arched windows, deep royal-navy scalloped awning, bread displays & white bicycle!
// =========================================================================
export function createParisianBoulangerie(haloTexture) {
  const m = new THREE.Group();
  const w = 3.2;
  const creamStone = new THREE.MeshStandardMaterial({ color: 0xefe3cb, roughness: 0.8 });
  const whitePilaster = new THREE.MeshStandardMaterial({ color: 0xfbf7ef, roughness: 0.68 });
  const navyAwning = new THREE.MeshStandardMaterial({ color: 0x1d3458, roughness: 0.68 });
  const slateRoof = new THREE.MeshStandardMaterial({ color: 0x5c646d, roughness: 0.72 });
  const breadGold = new THREE.MeshStandardMaterial({ color: 0xd98a36, roughness: 0.65 });
  const darkIron = new THREE.MeshStandardMaterial({ color: 0x22262e, roughness: 0.4, metalness: 0.75 });
  const winMat = makeWarmArchedWindowMat();

  // Main 2-story Parisian cream facade
  const body = new THREE.Mesh(new THREE.BoxGeometry(3.0, 3.45, 2.55), creamStone);
  body.position.y = 1.725;
  body.castShadow = true;
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.95, 0.85, 4), slateRoof);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 3.86;
  m.add(body, roof);

  // Corner white pilasters & cornice
  [-1.46, 1.46].forEach((px) => {
    const pil = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.48, 0.14), whitePilaster);
    pil.position.set(px, 1.74, 1.26);
    m.add(pil);
  });

  // Top Arched Pediment Sign "Parisian Boulangerie" + Giant Golden Artisan Loaf on right roof!
  const pedTex = makeTextPlaqueTexture(['Parisian Boulangerie'], {
    w: 512,
    h: 128,
    bg: '#efe2c6',
    border: '#a87d44',
    color: '#5a3214',
    font: 'italic bold 42px Georgia, serif'
  });
  const pedPanel = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 0.48, 0.14),
    new THREE.MeshStandardMaterial({ map: pedTex, roughness: 0.55 })
  );
  pedPanel.position.set(0, 3.74, 1.24);
  const roofLoaf = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), breadGold);
  roofLoaf.scale.set(1.2, 0.9, 0.95);
  roofLoaf.position.set(1.12, 3.78, 1.05);
  m.add(pedPanel, roofLoaf);

  // 2nd Floor: 3 Warm Glowing Arched Windows with Flower Boxes
  [-0.86, 0, 0.86].forEach((wx) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.92, 0.1), whitePilaster);
    frame.position.set(wx, 2.66, 1.27);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.78, 0.12), winMat);
    glass.position.set(wx, 2.66, 1.28);
    const flowerBox = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.14, 0.2), new THREE.MeshStandardMaterial({ color: 0x3b6e44, roughness: 0.85 }));
    flowerBox.position.set(wx, 2.16, 1.36);
    m.add(frame, glass, flowerBox);
  });

  // 1st Floor: Deep Royal-Navy Slanted Awning ("Parisian Boulangerie") + Glowing Bread Windows
  const awnTex = makeTextPlaqueTexture(['Parisian   Boulangerie'], {
    w: 512,
    h: 112,
    bg: '#1c3358',
    border: '#d6b265',
    color: '#f7d88b',
    font: 'italic bold 36px Georgia, serif'
  });
  const awning = new THREE.Mesh(
    new THREE.BoxGeometry(2.96, 0.12, 0.74),
    new THREE.MeshStandardMaterial({ map: awnTex, roughness: 0.65 })
  );
  awning.rotation.x = 0.36;
  awning.position.set(0, 1.72, 1.56);
  const navyBaseL = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.42, 0.14), navyAwning);
  navyBaseL.position.set(-0.88, 0.24, 1.28);
  const navyBaseR = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.42, 0.14), navyAwning);
  navyBaseR.position.set(0.88, 0.24, 1.28);
  const shopWinL = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.05, 0.1), winMat);
  shopWinL.position.set(-0.88, 1.0, 1.27);
  const shopWinR = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.05, 0.1), winMat);
  shopWinR.position.set(0.88, 1.0, 1.27);
  const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(0.58, 1.48, 0.1), winMat);
  doorGlass.position.set(0, 0.78, 1.26);
  m.add(awning, navyBaseL, navyBaseR, shopWinL, shopWinR, doorGlass);

  // Cute Miniature White Vintage Bicycle parked in front of the bakery!
  const bike = new THREE.Group();
  bike.position.set(0.72, 0.24, 1.52);
  [-0.24, 0.24].forEach((bx) => {
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.022, 6, 14), whitePilaster);
    wheel.position.set(bx, 0, 0);
    bike.add(wheel);
  });
  const frameBar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.48, 6), whitePilaster);
  frameBar.rotation.z = Math.PI / 2;
  frameBar.position.y = 0.14;
  bike.add(frameBar);
  m.add(bike);

  // Ornate Wrought-Iron Hanging Bakery Sign on the left
  const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.04, 0.04), darkIron);
  bracket.position.set(-1.66, 2.75, 1.2);
  const hangSign = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.05, 14), navyAwning);
  hangSign.rotation.x = Math.PI / 2;
  hangSign.position.set(-1.76, 2.52, 1.2);
  m.add(bracket, hangSign);

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd278, transparent: true, opacity: 0.48, depthWrite: false })
    );
    glow.scale.set(2.2, 2.2, 1);
    glow.position.set(0, 1.2, 1.7);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '🥐 巴黎烘焙坊（Parisian Boulangerie）：深蓝法式遮阳棚、暖光面包橱窗与门口的白色复古自行车！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 4. VINTAGE CHRISTMAS CINEMA (复古圣诞电影院 — Image 3)
// Warm taupe 2-story cinema crowned with giant glowing "CINEMA" marquee letters,
// burgundy window awnings, glowing "NOW SHOWING / WINTER SPECIAL" bulb marquee & TICKETS booth!
// =========================================================================
export function createChristmasCinema(haloTexture) {
  const m = new THREE.Group();
  const w = 3.25;
  const taupeWall = new THREE.MeshStandardMaterial({ color: 0xc29e80, roughness: 0.78 });
  const burgundy = new THREE.MeshStandardMaterial({ color: 0x7d1e2b, roughness: 0.65 });
  const crimsonRed = new THREE.MeshStandardMaterial({ color: 0xb8242e, roughness: 0.62 });
  const creamTrim = new THREE.MeshStandardMaterial({ color: 0xf7eee0, roughness: 0.62 });
  const pineGreen = new THREE.MeshStandardMaterial({ color: 0x1f5c36, roughness: 0.85 });
  const bulbGold = new THREE.MeshStandardMaterial({
    color: 0xfff2b2,
    emissive: 0xffd25a,
    emissiveIntensity: 2.1,
    roughness: 0.18
  });
  const winMat = makeWarmArchedWindowMat();

  // Main 2-story cinema facade + deep burgundy cornice
  const body = new THREE.Mesh(new THREE.BoxGeometry(3.05, 3.65, 2.55), taupeWall);
  body.position.y = 1.825;
  body.castShadow = true;
  const roofCornice = new THREE.Mesh(new THREE.BoxGeometry(3.22, 0.28, 2.7), burgundy);
  roofCornice.position.y = 3.74;
  m.add(body, roofCornice);

  // Giant Illuminated Roof Sign: "C I N E M A"
  const cinemaTex = makeTextPlaqueTexture(['C I N E M A'], {
    w: 512,
    h: 144,
    bg: '#3b151a',
    border: '#ffd974',
    color: '#fff4c2',
    font: 'bold 74px Georgia, serif',
    glow: true
  });
  const cinemaSign = new THREE.Mesh(
    new THREE.BoxGeometry(2.75, 0.78, 0.18),
    new THREE.MeshStandardMaterial({
      map: cinemaTex,
      emissive: 0xffc852,
      emissiveMap: cinemaTex,
      emissiveIntensity: 0.95,
      roughness: 0.25
    })
  );
  cinemaSign.position.set(0, 4.28, 1.18);
  m.add(cinemaSign);

  // 2nd Floor: Twin Cream-Framed Arched Windows with Burgundy Scalloped Awnings
  [-0.78, 0.78].forEach((wx) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.15, 0.1), creamTrim);
    frame.position.set(wx, 2.86, 1.28);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.96, 0.12), winMat);
    glass.position.set(wx, 2.86, 1.29);
    const winAwn = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.42, 0.26), burgundy);
    winAwn.rotation.x = 0.26;
    winAwn.position.set(wx, 3.16, 1.42);
    m.add(frame, glass, winAwn);
  });

  // 1st Floor: Glowing Bulb-Rimmed Marquee "NOW SHOWING / WINTER SPECIAL" + Pine Garland!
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
  const marqueeBox = new THREE.Mesh(
    new THREE.BoxGeometry(2.78, 0.72, 0.45),
    new THREE.MeshStandardMaterial({
      map: marqTex,
      emissive: 0xffd570,
      emissiveMap: marqTex,
      emissiveIntensity: 0.85,
      roughness: 0.28
    })
  );
  marqueeBox.position.set(0, 1.66, 1.44);
  m.add(marqueeBox);

  // Twinkling warm marquee border bulbs
  for (let i = 0; i < 9; i++) {
    const bx = -1.24 + (i / 8) * 2.48;
    [1.34, 1.98].forEach((by) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.036, 6, 6), bulbGold);
      b.position.set(bx, by, 1.68);
      m.add(b);
    });
  }

  // Festive pine garland draped above marquee
  const garland = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 2.4, 6, 10), pineGreen);
  garland.rotation.z = Math.PI / 2;
  garland.position.set(0, 2.08, 1.56);
  m.add(garland);

  // Crimson theater entrance curtains (left) + TICKETS Box Office Booth (right)
  const entrance = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.32, 0.16), crimsonRed);
  entrance.position.set(-0.56, 0.66, 1.28);
  const entranceGlow = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.18, 0.18), winMat);
  entranceGlow.position.set(-0.56, 0.62, 1.3);

  const ticketTex = makeTextPlaqueTexture(['TICKETS', 'BOX OFFICE'], {
    w: 256,
    h: 128,
    bg: '#8a1c24',
    border: '#f0c864',
    color: '#ffe8a8',
    font: 'bold 42px Georgia, serif',
    subFont: 'bold 24px Georgia, serif'
  });
  const ticketBooth = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.24, 0.42), crimsonRed);
  ticketBooth.position.set(0.78, 0.62, 1.44);
  const ticketSign = new THREE.Mesh(
    new THREE.PlaneGeometry(0.84, 0.36),
    new THREE.MeshStandardMaterial({ map: ticketTex, roughness: 0.45 })
  );
  ticketSign.position.set(0.78, 1.02, 1.66);
  const ticketWin = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.56, 0.08), winMat);
  ticketWin.position.set(0.78, 0.54, 1.64);
  m.add(entrance, entranceGlow, ticketBooth, ticketSign, ticketWin);

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd578, transparent: true, opacity: 0.52, depthWrite: false })
    );
    glow.scale.set(2.8, 2.8, 1);
    glow.position.set(0, 4.25, 1.45);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '🎬 复古圣诞电影院（CINEMA · WINTER SPECIAL）：璀璨霓虹灯牌、红丝绒影院门廊与复古售票亭！'
  });

  return { w, mesh: m };
}


// =========================================================================
// 5. F1 — PASTEL BLUE FLOWER TRUCK CAFÉ (蓝白露台花艺咖啡车 — Image 1)
// Powder-blue vintage micro-truck, peach shuttered floral shop window, sunflowers,
// rooftop white terrace railing with café table/chairs & blue-white striped umbrella!
// =========================================================================
export function createFlowerTruckCafe(haloTexture) {
  const m = new THREE.Group();
  const w = 3.2;
  const pastelBlue = new THREE.MeshStandardMaterial({ color: 0xa6cbe0, roughness: 0.56 });
  const peachWood = new THREE.MeshStandardMaterial({ color: 0xf4cfb8, roughness: 0.72 });
  const creamWhite = new THREE.MeshStandardMaterial({ color: 0xfdf8ef, roughness: 0.65 });
  const tireBlack = new THREE.MeshStandardMaterial({ color: 0x262930, roughness: 0.85 });
  const woodCrate = new THREE.MeshStandardMaterial({ color: 0xc2935e, roughness: 0.82 });
  const leafGreen = new THREE.MeshStandardMaterial({ color: 0x4b7d4e, roughness: 0.82 });
  const sunflowerGold = new THREE.MeshStandardMaterial({ color: 0xf2b830, roughness: 0.58 });
  const flowerPink = new THREE.MeshStandardMaterial({ color: 0xf2a6b6, roughness: 0.72 });
  const winMat = makeWarmArchedWindowMat();

  // Vintage truck body (rear box + cute front cab)
  const truckBox = new THREE.Mesh(new THREE.BoxGeometry(2.1, 1.75, 1.85), pastelBlue);
  truckBox.position.set(0.32, 1.18, 0);
  truckBox.castShadow = true;
  const cab = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.25, 1.68), pastelBlue);
  cab.position.set(-1.12, 0.92, 0);
  cab.castShadow = true;
  const cabWind = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.48, 1.72), winMat);
  cabWind.position.set(-1.05, 1.15, 0);
  m.add(truckBox, cab, cabWind);

  // Rubber wheels with cream hubcaps
  [-0.95, 0.62].forEach((wx) => {
    [-0.9, 0.9].forEach((wz) => {
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.16, 16), tireBlack);
      tire.rotation.x = Math.PI / 2;
      tire.position.set(wx, 0.32, wz);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.18, 12), creamWhite);
      hub.rotation.x = Math.PI / 2;
      hub.position.set(wx, 0.32, wz);
      m.add(tire, hub);
    });
  });

  // Peach-pink shuttered serving window + striped mini awning + glowing flower shop interior
  const serveWin = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.78, 0.1), winMat);
  serveWin.position.set(0.34, 1.28, 0.93);
  [-0.36, 1.04].forEach((sx) => {
    const shutter = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.82, 0.08), peachWood);
    shutter.position.set(sx, 1.28, 0.95);
    m.add(shutter);
  });
  const miniAwn = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.1, 0.36), creamWhite);
  miniAwn.rotation.x = 0.32;
  miniAwn.position.set(0.34, 1.72, 1.06);
  // Signature golden sunflower medallions
  [[-0.86, 1.88], [-0.12, 0.8]].forEach(([fx, fy]) => {
    const sf = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 14), sunflowerGold);
    sf.rotation.x = Math.PI / 2;
    sf.position.set(fx, fy, 0.96);
    const center = new THREE.Mesh(new THREE.SphereGeometry(0.1, 8, 6), woodCrate);
    center.position.set(fx, fy, 0.99);
    m.add(sf, center);
  });
  m.add(serveWin, miniAwn);

  // Wooden ladder leaning on the right side + floral crates & terracotta pots around wheels
  const ladder = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.48, 0.06), woodCrate);
  ladder.rotation.z = 0.28;
  ladder.position.set(1.52, 0.74, 0.35);
  m.add(ladder);
  [[-1.25, 0.24, 1.05, flowerPink], [1.18, 0.22, 1.05, flowerPink], [1.52, 0.24, 0.95, leafGreen]].forEach(([px, py, pz, fm]) => {
    const crate = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.3, 0.32), woodCrate);
    crate.position.set(px, py * 0.6, pz);
    const bush = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), fm);
    bush.position.set(px, py + 0.14, pz);
    m.add(crate, bush);
  });

  // Creamy-white wooden rooftop terrace railing + café table & blue-white striped umbrella!
  const deck = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.12, 1.92), creamWhite);
  deck.position.set(0.12, 2.1, 0);
  const railF = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.44, 0.08), creamWhite);
  railF.position.set(0.12, 2.36, 0.92);
  const railB = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.44, 0.08), creamWhite);
  railB.position.set(0.12, 2.36, -0.92);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 1.45, 8), woodCrate);
  pole.position.set(0.55, 2.86, 0);
  const umbCanopy = new THREE.Mesh(
    new THREE.ConeGeometry(0.95, 0.42, 8),
    new THREE.MeshStandardMaterial({ color: 0x8fc0dd, roughness: 0.58 })
  );
  umbCanopy.position.set(0.55, 3.62, 0);
  const umbTrim = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.045, 6, 16), creamWhite);
  umbTrim.rotation.x = Math.PI / 2;
  umbTrim.position.set(0.55, 3.42, 0);
  m.add(deck, railF, railB, pole, umbCanopy, umbTrim);

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe4a0, transparent: true, opacity: 0.4, depthWrite: false })
    );
    glow.scale.set(2.0, 2.0, 1);
    glow.position.set(0.34, 1.3, 1.25);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '🚐 蓝白露台花艺咖啡车：淡蓝复古小货车、向日葵花窗、屋顶蓝白遮阳伞露台！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 6. F2 — LIBRAIRIE DES RÊVES BOOKSHOP (梦想书店 — Image 2)
// Red-brick upper floor with white arched windows & cascading white flower vines,
// rich cobalt-blue storefront, blue-white striped "BOOKSHOP" awning & cream scooter!
// =========================================================================
export function createLibrairieDesReves(haloTexture) {
  const m = new THREE.Group();
  const w = 3.05;
  const redBrick = new THREE.MeshStandardMaterial({ color: 0xa44a34, roughness: 0.82 });
  const cobaltBlue = new THREE.MeshStandardMaterial({ color: 0x164486, roughness: 0.52 });
  const creamWhite = new THREE.MeshStandardMaterial({ color: 0xfaf5ea, roughness: 0.62 });
  const slateRoof = new THREE.MeshStandardMaterial({ color: 0x2c333d, roughness: 0.65 });
  const vineGreen = new THREE.MeshStandardMaterial({ color: 0x3a6e3e, roughness: 0.84 });
  const whiteFlower = new THREE.MeshStandardMaterial({ color: 0xfdfcf8, roughness: 0.72 });
  const winMat = makeWarmArchedWindowMat();

  // Lower cobalt-blue shopfront + upper red-brick facade
  const lower = new THREE.Mesh(new THREE.BoxGeometry(2.92, 1.85, 2.5), cobaltBlue);
  lower.position.y = 0.925;
  lower.castShadow = true;
  const upper = new THREE.Mesh(new THREE.BoxGeometry(2.92, 1.95, 2.48), redBrick);
  upper.position.y = 1.85 + 0.975;
  upper.castShadow = true;
  const cornice = new THREE.Mesh(new THREE.BoxGeometry(3.04, 0.22, 2.6), creamWhite);
  cornice.position.y = 3.85;
  const roof = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.45, 2.35), slateRoof);
  roof.position.y = 4.16;
  m.add(lower, upper, cornice, roof);

  // Upper twin white-framed tall windows
  [-0.72, 0.72].forEach((wx) => {
    const fr = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.24, 0.1), creamWhite);
    fr.position.set(wx, 2.86, 1.25);
    const gl = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.06, 0.12), winMat);
    gl.position.set(wx, 2.86, 1.26);
    m.add(fr, gl);
  });

  // Lush cascading green ivy & white floral garlands framing the storefront!
  for (let i = 0; i < 8; i++) {
    const vx = -1.25 + i * 0.36;
    const bush = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), i % 2 === 0 ? vineGreen : whiteFlower);
    bush.position.set(vx, 1.94 + Math.sin(i) * 0.08, 1.34);
    m.add(bush);
  }
  for (let k = 0; k < 5; k++) {
    const sideVine = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), vineGreen);
    sideVine.position.set(-1.38, 0.55 + k * 0.45, 1.32);
    m.add(sideVine);
  }

  // Fascia Sign "LIBRAIRIE DES RÊVES" + Blue-White Striped Awning "BOOKSHOP"
  const signTex = makeTextPlaqueTexture(['LIBRAIRIE DES RÊVES'], {
    w: 512,
    h: 112,
    bg: '#164486',
    border: '#79a8e6',
    color: '#ffffff',
    font: 'bold 38px Georgia, serif'
  });
  const signPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(2.65, 0.34),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.45 })
  );
  signPanel.position.set(0, 1.72, 1.28);

  const awnTex = makeTextPlaqueTexture(['BOOKSHOP'], {
    w: 512,
    h: 112,
    bg: '#1d529c',
    border: '#ffffff',
    color: '#ffffff',
    font: 'bold 48px Georgia, serif'
  });
  const awning = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 0.12, 0.56),
    new THREE.MeshStandardMaterial({ map: awnTex, roughness: 0.62 })
  );
  awning.rotation.x = 0.35;
  awning.position.set(-0.36, 1.44, 1.48);

  const bookWin = new THREE.Mesh(new THREE.BoxGeometry(1.56, 1.15, 0.1), winMat);
  bookWin.position.set(-0.36, 0.72, 1.26);
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.68, 1.42, 0.1), winMat);
  door.position.set(0.86, 0.72, 1.26);
  m.add(signPanel, awning, bookWin, door);

  // Cute cream-white vintage Vespa scooter parked out front!
  const scooter = new THREE.Group();
  scooter.position.set(-0.85, 0.22, 1.56);
  const sBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.42, 6, 10), creamWhite);
  sBody.rotation.z = Math.PI / 2;
  sBody.position.y = 0.16;
  [-0.24, 0.24].forEach((sx) => {
    const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 12), slateRoof);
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
    glow.position.set(-0.36, 0.9, 1.6);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '📚 梦想书店（Librairie des Rêves）：克莱因蓝法式门面、白花藤蔓与门口的复古奶油小摩托！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 7. F3 — MADAM MALKIN'S ROBES FOR ALL OCCASIONS (摩金夫人长袍专卖店 — Image 3)
// Pale-stone facade, terracotta tile roof, golden tailor's scissors emblem,
// indigo-plum signboard, curved golden bow window with wizard robes & twin lanterns!
// =========================================================================
export function createMadamMalkins(haloTexture) {
  const m = new THREE.Group();
  const w = 2.95;
  const paleStone = new THREE.MeshStandardMaterial({ color: 0xdedad0, roughness: 0.84 });
  const indigoPlum = new THREE.MeshStandardMaterial({ color: 0x3b385e, roughness: 0.62 });
  const terracotta = new THREE.MeshStandardMaterial({ color: 0xb86642, roughness: 0.74 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xecc252, roughness: 0.28, metalness: 0.82 });
  const winMat = makeWarmArchedWindowMat();

  const body = new THREE.Mesh(new THREE.BoxGeometry(2.85, 3.45, 2.5), paleStone);
  body.position.y = 1.725;
  body.castShadow = true;
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.9, 0.85, 4), terracotta);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 3.86;
  m.add(body, roof);

  // 2nd Floor: Twin indigo-framed windows + Golden Crossed Tailor's Scissors Emblem!
  [-0.82, 0.82].forEach((wx) => {
    const fr = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.95, 0.1), indigoPlum);
    fr.position.set(wx, 2.75, 1.26);
    const gl = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.8, 0.12), winMat);
    gl.position.set(wx, 2.75, 1.27);
    m.add(fr, gl);
  });
  // Sculpted Golden Tailor's Scissors emblem in center niche
  [-0.36, 0.36].forEach((rz) => {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.44, 0.05), goldMat);
    blade.rotation.z = rz;
    blade.position.set(0, 2.78, 1.3);
    m.add(blade);
  });

  // Indigo-Plum Signboard: "MADAM MALKIN'S / ROBES FOR ALL OCCASIONS"
  const signTex = makeTextPlaqueTexture(["MADAM MALKIN'S", 'ROBES FOR ALL OCCASIONS'], {
    w: 512,
    h: 144,
    bg: '#3b385e',
    border: '#d6b45a',
    color: '#f7dc84',
    font: 'bold 44px Georgia, serif',
    subFont: 'bold 26px Georgia, serif'
  });
  const fascia = new THREE.Mesh(
    new THREE.BoxGeometry(2.94, 0.56, 0.18),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.55 })
  );
  fascia.position.set(0, 1.88, 1.3);
  m.add(fascia);

  // Central Curved Golden Bow Display Window + Twin Arched Indigo Doors + Side Lanterns
  const bowWin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.56, 1.15, 14, 1, false, -Math.PI / 2, Math.PI),
    winMat
  );
  bowWin.position.set(0, 0.86, 1.18);
  const bowBase = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.6, 0.32, 14), paleStone);
  bowBase.position.set(0, 0.16, 1.18);
  [-0.98, 0.98].forEach((dx) => {
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.64, 1.48, 0.1), indigoPlum);
    door.position.set(dx, 0.74, 1.26);
    const lantern = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 8, 6),
      new THREE.MeshStandardMaterial({ color: 0xffe488, emissive: 0xffc648, emissiveIntensity: 1.8 })
    );
    lantern.position.set(dx * 1.45, 1.32, 1.36);
    m.add(door, lantern);
  });
  m.add(bowWin, bowBase);

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe090, transparent: true, opacity: 0.44, depthWrite: false })
    );
    glow.scale.set(2.0, 2.0, 1);
    glow.position.set(0, 0.92, 1.72);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '🧥 摩金夫人长袍专卖店（Madam Malkin\'s）：金色裁缝剪刀徽记、弧形魔法长袍橱窗与蓝紫复古双门！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 8. F4 — EEYLOPS OWL EMPORIUM (咿啦猫头鹰商店 — Image 4)
// Steep dark-shingle conical witch-hat spire, hanging wrought-iron birdcages,
// charcoal-wood "EEYLOPS OWL EMPORIUM" sign & glowing golden owl window!
// =========================================================================
export function createEeylopsOwlEmporium(haloTexture) {
  const m = new THREE.Group();
  const w = 2.85;
  const agedPlaster = new THREE.MeshStandardMaterial({ color: 0xd8d1be, roughness: 0.86 });
  const darkTimber = new THREE.MeshStandardMaterial({ color: 0x3b362e, roughness: 0.74 });
  const shingleBrown = new THREE.MeshStandardMaterial({ color: 0x624532, roughness: 0.76 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x24262b, roughness: 0.45, metalness: 0.75 });
  const winMat = makeWarmArchedWindowMat();

  const lower = new THREE.Mesh(new THREE.BoxGeometry(2.65, 1.85, 2.45), darkTimber);
  lower.position.y = 0.925;
  lower.castShadow = true;
  const upper = new THREE.Mesh(new THREE.BoxGeometry(2.45, 1.55, 2.3), agedPlaster);
  upper.position.y = 1.85 + 0.775;
  upper.castShadow = true;

  // Steep whimsical conical spire + glowing attic dormer!
  const spire = new THREE.Mesh(new THREE.ConeGeometry(1.75, 2.55, 8), shingleBrown);
  spire.position.y = 3.4 + 1.25;
  spire.castShadow = true;
  const dormer = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.65, 0.68), darkTimber);
  dormer.position.set(0, 4.05, 0.92);
  const dormerWin = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.48, 0.1), winMat);
  dormerWin.position.set(0, 4.05, 1.27);
  m.add(lower, upper, spire, dormer, dormerWin);

  // Upper multi-pane window + Hanging Wrought-Iron Birdcages on both sides!
  const upWin = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.92, 0.1), darkTimber);
  upWin.position.set(0, 2.75, 1.17);
  const upGlass = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.76, 0.12), winMat);
  upGlass.position.set(0, 2.75, 1.18);
  m.add(upWin, upGlass);

  [[-1.36, 2.85], [-1.05, 2.55], [1.05, 2.55], [1.38, 2.75]].forEach(([cx, cy]) => {
    const cage = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.34, 8, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x2a2d34, wireframe: true })
    );
    cage.position.set(cx, cy, 1.32);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.12, 8), ironMat);
    cap.position.set(cx, cy + 0.22, 1.32);
    m.add(cage, cap);
  });

  // Signboard: "EEYLOPS OWL EMPORIUM"
  const signTex = makeTextPlaqueTexture(['EEYLOPS OWL', 'EMPORIUM'], {
    w: 512,
    h: 144,
    bg: '#38342c',
    border: '#c2a668',
    color: '#f7de94',
    font: 'bold 46px Georgia, serif',
    subFont: 'bold 44px Georgia, serif'
  });
  const fascia = new THREE.Mesh(
    new THREE.BoxGeometry(2.74, 0.54, 0.18),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.65 })
  );
  fascia.position.set(0, 1.72, 1.26);
  const owlWin = new THREE.Mesh(new THREE.BoxGeometry(0.86, 1.15, 0.12), winMat);
  owlWin.position.set(0, 0.78, 1.24);
  [-0.86, 0.86].forEach((dx) => {
    const door = new THREE.Mesh(new THREE.BoxGeometry(0.56, 1.36, 0.1), darkTimber);
    door.position.set(dx, 0.68, 1.24);
    m.add(door);
  });
  m.add(fascia, owlWin);

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd274, transparent: true, opacity: 0.45, depthWrite: false })
    );
    glow.scale.set(1.9, 1.9, 1);
    glow.position.set(0, 0.85, 1.56);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '🦉 咿啦猫头鹰商店（Eeylops Owl Emporium）：巫师尖顶木瓦阁楼、铁艺吊挂鸟笼与暖光猫头鹰橱窗！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 9. F5 — MAGICAL MENAGERIE (神奇动物商店 — Image 5)
// Warm sandstone brick, slender left conical turret + weathervane flag,
// huge arched 2nd-floor creature exhibition window & terracotta "MAGICAL MENAGERIE" sign!
// =========================================================================
export function createMagicalMenagerie(haloTexture) {
  const m = new THREE.Group();
  const w = 2.95;
  const sandstone = new THREE.MeshStandardMaterial({ color: 0xd9a878, roughness: 0.82 });
  const terracotta = new THREE.MeshStandardMaterial({ color: 0xb66e42, roughness: 0.74 });
  const woodBrown = new THREE.MeshStandardMaterial({ color: 0x8a522d, roughness: 0.72 });
  const slateRoof = new THREE.MeshStandardMaterial({ color: 0x625a54, roughness: 0.74 });
  const tealGlass = new THREE.MeshStandardMaterial({
    color: 0x8ec4cc,
    emissive: 0xffcc78,
    emissiveIntensity: 0.45,
    roughness: 0.28
  });

  const body = new THREE.Mesh(new THREE.BoxGeometry(2.8, 3.65, 2.5), sandstone);
  body.position.y = 1.825;
  body.castShadow = true;

  // Center triangular pitched gable + right chimney
  const gable = new THREE.Mesh(new THREE.ConeGeometry(1.65, 1.35, 4), slateRoof);
  gable.rotation.y = Math.PI / 4;
  gable.position.set(0.15, 4.3, 0);
  const chim = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.95, 0.42), sandstone);
  chim.position.set(1.05, 4.35, -0.2);

  // Signature Left Slender Round Turret with Conical Terracotta Spire!
  const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 4.35, 14), sandstone);
  turret.position.set(-1.26, 2.18, 0.68);
  const turretRoof = new THREE.Mesh(new THREE.ConeGeometry(0.46, 1.25, 14), terracotta);
  turretRoof.position.set(-1.26, 4.95, 0.68);
  m.add(body, gable, chim, turret, turretRoof);

  // Huge Arched 2nd-Floor Magical Creature Exhibition Window
  const archFrame = new THREE.Mesh(new THREE.BoxGeometry(1.42, 1.25, 0.12), terracotta);
  archFrame.position.set(0.1, 2.86, 1.26);
  const archGlass = new THREE.Mesh(new THREE.BoxGeometry(1.24, 1.08, 0.14), tealGlass);
  archGlass.position.set(0.1, 2.86, 1.27);
  m.add(archFrame, archGlass);

  // Fascia Sign: "MAGICAL MENAGERIE"
  const signTex = makeTextPlaqueTexture(['MAGICAL MENAGERIE'], {
    w: 512,
    h: 112,
    bg: '#b66e42',
    border: '#5a321a',
    color: '#fff4d4',
    font: 'bold 40px Georgia, serif'
  });
  const fascia = new THREE.Mesh(
    new THREE.BoxGeometry(2.88, 0.44, 0.18),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6 })
  );
  fascia.position.set(0, 1.85, 1.28);

  // Twin Pet Display Windows + Central Wooden Door
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.66, 1.48, 0.12), woodBrown);
  door.position.set(0, 0.74, 1.26);
  [-0.86, 0.86].forEach((wx) => {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.1, 0.12), tealGlass);
    win.position.set(wx, 0.96, 1.26);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.36, 0.16), terracotta);
    sill.position.set(wx, 0.22, 1.28);
    m.add(win, sill);
  });
  m.add(fascia, door);

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd584, transparent: true, opacity: 0.4, depthWrite: false })
    );
    glow.scale.set(2.0, 2.0, 1);
    glow.position.set(0.1, 2.85, 1.58);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '🐉 神奇动物商店（Magical Menagerie）：砂岩圆塔尖顶、二楼巨型魔兽拱窗与宠物魔法橱窗！'
  });

  return { w, mesh: m };
}

// =========================================================================
// 10. F6 — WHITE GLASS-DOME GARDEN ROTUNDA PAVILION (白色玻璃穹顶花园凉亭 — Image 6)
// 2-story white classical stone rotunda crowned with translucent latticed glass dome,
// curved red-brick grand staircase with white iron railing & 3-tier blue courtyard fountain!
// =========================================================================
export function createGlassDomeGardenPavilion(haloTexture) {
  const m = new THREE.Group();
  const w = 3.25;
  const marbleWhite = new THREE.MeshStandardMaterial({ color: 0xf7f4ee, roughness: 0.62 });
  const brickStep = new THREE.MeshStandardMaterial({ color: 0xa8523e, roughness: 0.82 });
  const domeGlass = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfff0d0,
    emissiveIntensity: 0.22,
    transparent: true,
    opacity: 0.48,
    roughness: 0.15,
    metalness: 0.2,
    wireframe: false
  });
  const domeLattice = new THREE.MeshStandardMaterial({ color: 0xf5f2eb, wireframe: true });
  const waterBlue = new THREE.MeshStandardMaterial({
    color: 0x5ca4d6,
    emissive: 0x245a88,
    emissiveIntensity: 0.35,
    roughness: 0.16,
    metalness: 0.25
  });
  const vineGreen = new THREE.MeshStandardMaterial({ color: 0x457d44, roughness: 0.84 });
  const roseRed = new THREE.MeshStandardMaterial({ color: 0xd94862, roughness: 0.72 });
  const rosePink = new THREE.MeshStandardMaterial({ color: 0xf2a6be, roughness: 0.72 });

  // Lower circular white stone rotunda drum
  const baseDrum = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.18, 1.45, 20), marbleWhite);
  baseDrum.position.set(-0.18, 0.725, -0.2);
  baseDrum.castShadow = true;
  const midRing = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.22, 0.14, 20), marbleWhite);
  midRing.position.set(-0.18, 1.48, -0.2);
  m.add(baseDrum, midRing);

  // Upper open classical colonnade (6 slender Corinthian columns + upper ring + translucent latticed glass dome!)
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.08, 1.65, 10), marbleWhite);
    col.position.set(-0.18 + Math.cos(a) * 1.02, 2.32, -0.2 + Math.sin(a) * 1.02);
    m.add(col);
  }
  const topRing = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.16, 0.18, 20), marbleWhite);
  topRing.position.set(-0.18, 3.2, -0.2);
  const glassDome = new THREE.Mesh(
    new THREE.SphereGeometry(1.12, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
    domeGlass
  );
  glassDome.position.set(-0.18, 3.26, -0.2);
  const latticeDome = new THREE.Mesh(
    new THREE.SphereGeometry(1.14, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52),
    domeLattice
  );
  latticeDome.position.set(-0.18, 3.26, -0.2);
  m.add(topRing, glassDome, latticeDome);

  // Sweeping Curved Red-Brick Staircase wrapping around the right side!
  for (let s = 0; s < 9; s++) {
    const t = s / 8;
    const ang = -0.35 + t * 1.65;
    const r = 1.28;
    const step = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 0.28), brickStep);
    step.position.set(-0.18 + Math.cos(ang) * r, 0.12 + t * 1.32, -0.2 + Math.sin(ang) * r);
    step.rotation.y = -ang;
    m.add(step);
  }

  // Front Courtyard 3-Tier Classical Stone Water Fountain with Azure Basin!
  const basin = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.08, 8, 18), marbleWhite);
  basin.rotation.x = Math.PI / 2;
  basin.position.set(-0.45, 0.1, 1.05);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.08, 18), waterBlue);
  water.position.set(-0.45, 0.08, 1.05);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.72, 10), marbleWhite);
  stem.position.set(-0.45, 0.42, 1.05);
  const bowl1 = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.14, 0.12, 14), marbleWhite);
  bowl1.position.set(-0.45, 0.48, 1.05);
  const bowl2 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.08, 0.1, 12), marbleWhite);
  bowl2.position.set(-0.45, 0.78, 1.05);
  m.add(basin, water, stem, bowl1, bowl2);

  // Blooming climbing roses & garden flower clusters
  [
    [-1.18, 2.45, 0.1, roseRed],
    [-1.15, 2.85, -0.2, roseRed],
    [0.95, 1.85, 0.35, vineGreen],
    [1.15, 0.32, 0.95, rosePink],
    [-1.08, 0.26, 1.15, rosePink]
  ].forEach(([fx, fy, fz, fm]) => {
    const fl = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), fm);
    fl.position.set(fx, fy, fz);
    m.add(fl);
  });

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xfff0c2, transparent: true, opacity: 0.48, depthWrite: false })
    );
    glow.scale.set(2.1, 2.1, 1);
    glow.position.set(-0.18, 2.6, -0.2);
    m.add(glow);
  }

  tagInteractive(m, {
    type: 'decorToast',
    message: '⛲ 白色玻璃穹顶花园凉亭：法式雕花镂空玻璃穹顶、红砖旋转阶梯、攀援蔷薇与庭院喷泉！'
  });

  return { w, mesh: m };
}
