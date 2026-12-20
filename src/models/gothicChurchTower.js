import * as THREE from 'three';
import { mergeStaticMeshes, tagInteractive } from './helpers.js';
import { createBoyPuppet, createGirlPuppet } from './gabriadzeClockTower.js';
import { createArchPBRMaterial } from './proModelingKit.js?v=202612202100';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/**
 * Weathered pale Neo-Gothic ashlar limestone masonry texture (Munich Neues Rathaus style).
 */
function createGothicLimestoneTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#9c9586';
  ctx.fillRect(0, 0, 256, 256);

  const rows = 16;
  const cols = 6;
  const rh = 256 / rows;
  const cw = 256 / cols;
  const tones = ['#dfd9cb', '#d5cebe', '#cbc3b2', '#e4dfd2', '#c3baa7', '#dad3c4'];

  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const idx = Math.abs(r * 13 + col * 7) % tones.length;
      ctx.fillStyle = tones[idx];
      ctx.fillRect(col * cw + off + 1.2, r * rh + 1.2, cw - 2.4, rh - 2.4);
      // Subtle vertical stone-weathering patina
      if ((r + col) % 3 === 0) {
        ctx.fillStyle = 'rgba(72, 66, 56, 0.08)';
        ctx.fillRect(col * cw + off + 1.2, r * rh + 1.2, cw - 2.4, rh * 0.45);
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.4, 2.2);
  return tex;
}

/**
 * Iconic Munich Rathaus Clock Face:
 * Royal-blue center disc, crisp cream-white outer Roman-numeral ring, and ornate gold rim.
 */
function createMunichClockTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const cx = 128;
  const cy = 128;

  // Outer gilded bezel
  ctx.fillStyle = '#d4af52';
  ctx.beginPath();
  ctx.arc(cx, cy, 124, 0, Math.PI * 2);
  ctx.fill();

  // Cream-white Roman numeral ring
  ctx.fillStyle = '#f5f0e1';
  ctx.beginPath();
  ctx.arc(cx, cy, 114, 0, Math.PI * 2);
  ctx.fill();

  // Minute tick marks
  ctx.strokeStyle = '#3b342a';
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const isHr = i % 5 === 0;
    ctx.lineWidth = isHr ? 3.2 : 1.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (isHr ? 102 : 107), cy + Math.sin(a) * (isHr ? 102 : 107));
    ctx.lineTo(cx + Math.cos(a) * 112, cy + Math.sin(a) * 112);
    ctx.stroke();
  }

  // Roman numerals
  const nums = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  ctx.fillStyle = '#25211c';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  nums.forEach((n, idx) => {
    const a = (idx / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(n, cx + Math.cos(a) * 86, cy + Math.sin(a) * 86);
  });

  // Inner gold trim ring
  ctx.strokeStyle = '#d6ae4b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 66, 0, Math.PI * 2);
  ctx.stroke();

  // Signature royal-blue center disc!
  const blueGrad = ctx.createRadialGradient(cx - 10, cy - 10, 6, cx, cy, 64);
  blueGrad.addColorStop(0, '#6a9be0');
  blueGrad.addColorStop(0.6, '#4373b8');
  blueGrad.addColorStop(1, '#2b4f8c');
  ctx.fillStyle = blueGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 64, 0, Math.PI * 2);
  ctx.fill();

  // Subtle golden starburst center motif
  ctx.strokeStyle = 'rgba(255, 224, 130, 0.55)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 10, cy + Math.sin(a) * 10);
    ctx.lineTo(cx + Math.cos(a) * 44, cy + Math.sin(a) * 44);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Gothic pointed lancet window with dark stone tracery & warm amber stained glass.
 */
function createGothicTraceryTexture() {
  const c = makeCanvas(128, 256);
  const ctx = c.getContext('2d');

  // Warm backlit stained glass gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#ffe39c');
  grad.addColorStop(0.45, '#f2b866');
  grad.addColorStop(1, '#c97d3c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 256);

  // Subtle diamond leaded-glass lattice
  ctx.strokeStyle = 'rgba(70, 48, 30, 0.32)';
  ctx.lineWidth = 2;
  for (let y = -128; y < 384; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(128, y + 128);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(128, y);
    ctx.lineTo(0, y + 128);
    ctx.stroke();
  }

  // Heavy Gothic stone mullions & rose tracery head
  ctx.strokeStyle = '#5a5348';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 120, 248);
  ctx.beginPath();
  ctx.moveTo(64, 68);
  ctx.lineTo(64, 252);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(64, 46, 22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(4, 148);
  ctx.lineTo(124, 148);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds a high-detail Neo-Gothic Church / Rathaus-Glockenspiel Spire Tower
 * faithfully inspired by Munich's Marienplatz Neues Rathaus tower:
 *  - Tier 1: Deep Gothic pointed archway + twin stacked flower-box balconies + steep carved gable
 *  - Tier 2: Signature verdigris-copper 2-story Glockenspiel bay with colorful miniature figurines
 *            + flanking octagonal colonnaded corner turrets
 *  - Tier 3: Corbel-arch cornice + Gothic balustrade gallery + corner crenellations
 *  - Tier 4: Twin Gothic tracery windows + 3 limestone statue niches + royal-blue center clock face
 *            + Gothic gablets & 4 tall crocket-studded corner pinnacles
 *  - Tier 5: Octagonal illuminated Gothic lantern + soaring openwork spire + golden summit statue
 */
export function createGothicChurchTower(haloTexture) {
  const group = new THREE.Group();

  const stoneTex = createGothicLimestoneTexture();
  const clockTex = createMunichClockTexture();
  const traceryTex = createGothicTraceryTexture();

  const stoneMat = createArchPBRMaterial('cathedral_stone', { color: '#c4bdb0', accent: '#8e867a', roughness: 0.88, bumpScale: 0.056, repeatX: 1.8, repeatY: 2.6 });
  const lightTrimMat = createArchPBRMaterial('ashlar_stone', { color: '#e6dfd0', roughness: 0.72, bumpScale: 0.032, repeatX: 1.5, repeatY: 1.5 });
  const darkStoneMat = createArchPBRMaterial('cobblestone', { color: '#8a8274', accent: '#5a544c', roughness: 0.9, bumpScale: 0.054, repeatX: 1.8, repeatY: 2.2 });
  const recessMat = new THREE.MeshStandardMaterial({
    color: 0x1a1920,
    roughness: 0.95
  });
  const verdigrisMat = createArchPBRMaterial('standing_seam_zinc', { color: '#3f7560', roughness: 0.46, metalness: 0.44, bumpScale: 0.044, repeatX: 2.2, repeatY: 1.8 });
  const verdigrisDarkMat = createArchPBRMaterial('standing_seam_zinc', { color: '#284d3f', roughness: 0.54, metalness: 0.4, bumpScale: 0.044, repeatX: 2.2, repeatY: 1.8 });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xffd668,
    emissive: 0x996b18,
    emissiveIntensity: 0.25,
    metalness: 0.85,
    roughness: 0.22
  });
  const windowGlowMat = new THREE.MeshStandardMaterial({
    map: traceryTex,
    emissive: 0xffb85c,
    emissiveMap: traceryTex,
    emissiveIntensity: 0.92,
    roughness: 0.35
  });
  const stageWarmMat = new THREE.MeshStandardMaterial({
    color: 0xffe4aa,
    emissive: 0xffae47,
    emissiveIntensity: 0.85,
    roughness: 0.6
  });
  const foliageMat = new THREE.MeshStandardMaterial({ color: 0x356b38, roughness: 0.85 });
  const flowerGoldMat = new THREE.MeshStandardMaterial({ color: 0xf4c64d, roughness: 0.75 });
  const flowerRedMat = new THREE.MeshStandardMaterial({ color: 0xc9353f, roughness: 0.72 });
  const figureBlueMat = new THREE.MeshStandardMaterial({ color: 0x2c5ba8, roughness: 0.55 });
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf0f6ff, roughness: 0.55 });

  // Helper: slender Gothic pinnacle with crocket beads
  const addPinnacle = (parent, x, y, z, radius, height, mat = lightTrimMat) => {
    const p = new THREE.Group();
    p.position.set(x, y, z);
    const base = new THREE.Mesh(new THREE.BoxGeometry(radius * 2.1, height * 0.35, radius * 2.1), mat);
    base.position.y = height * 0.175;
    const spire = new THREE.Mesh(new THREE.ConeGeometry(radius * 1.15, height * 0.65, 4), mat);
    spire.rotation.y = Math.PI / 4;
    spire.position.y = height * 0.675;
    const tip = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.42, 6, 6), goldMat);
    tip.position.y = height + radius * 0.2;
    p.add(base, spire, tip);
    parent.add(p);
  };

  // Helper: pointed Gothic stone gable triangle (山花)
  const addGothicGable = (parent, x, y, z, w, h, depth, mat = lightTrimMat) => {
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2, 0);
    shape.lineTo(0, h);
    shape.lineTo(w / 2, 0);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
    geo.translate(0, 0, -depth / 2);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    // Finial cross/bud at peak
    const fin = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), lightTrimMat);
    fin.position.set(x, y + h + 0.06, z);
    parent.add(fin);
  };

  // =========================================================================
  // TIER 1: GROUND GOTHIC ARCHWAY & TWIN STACKED FLOWER-BOX BALCONIES (y = 0..3.45)
  // =========================================================================
  const lowerShaft = new THREE.Mesh(new THREE.BoxGeometry(2.38, 6.55, 2.24), stoneMat);
  lowerShaft.position.y = 3.275;
  lowerShaft.castShadow = true;
  lowerShaft.receiveShadow = true;
  group.add(lowerShaft);

  // Heavy stepped corner buttress piers rising from ground
  [-1.16, 1.16].forEach((bx) => {
    [-1.08, 1.08].forEach((bz) => {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.36, 6.6, 0.36), lightTrimMat);
      pier.position.set(bx, 3.3, bz);
      group.add(pier);
    });
  });

  // Ground Gothic portal arch
  const portalRecess = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.25, 0.22), recessMat);
  portalRecess.position.set(0, 0.625, 1.06);
  const portalArch = new THREE.Mesh(new THREE.CylinderGeometry(0.59, 0.59, 0.24, 14, 1, false, 0, Math.PI), recessMat);
  portalArch.rotation.z = Math.PI / 2;
  portalArch.rotation.y = Math.PI / 2;
  portalArch.position.set(0, 1.22, 1.06);
  const portalGlow = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.1, 0.06), stageWarmMat);
  portalGlow.position.set(0, 0.58, 1.02);
  group.add(portalRecess, portalArch, portalGlow);

  // Two stacked flower-box Gothic loggia balconies (Image 2 lower facade!)
  [1.68, 2.42].forEach((by) => {
    const niche = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.62, 0.24), recessMat);
    niche.position.set(0, by + 0.28, 1.08);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.14, 0.36), lightTrimMat);
    sill.position.set(0, by - 0.02, 1.18);
    group.add(niche, sill);

    // Lush overflowing flower box along each balcony!
    for (let f = -3; f <= 3; f++) {
      const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.085, 0), foliageMat);
      leaf.position.set(f * 0.14, by + 0.07, 1.32);
      group.add(leaf);
      if (Math.abs(f) % 2 === 1) {
        const bloom = new THREE.Mesh(
          new THREE.SphereGeometry(0.048, 6, 6),
          f % 3 === 0 ? flowerRedMat : flowerGoldMat
        );
        bloom.position.set(f * 0.14, by + 0.13, 1.37);
        group.add(bloom);
      }
    }
  });

  // Steep carved Gothic gable canopy above the flower balconies + flanking pinnacles
  addGothicGable(group, 0, 2.95, 1.22, 1.24, 0.85, 0.22, lightTrimMat);
  addPinnacle(group, -0.68, 2.8, 1.22, 0.08, 0.78);
  addPinnacle(group, 0.68, 2.8, 1.22, 0.08, 0.78);

  // =========================================================================
  // TIER 2: VERDIGRIS-COPPER 2-STORY GLOCKENSPIEL BAY + CORNER TURRETS (y = 3.5..6.5)
  // =========================================================================
  const bay = new THREE.Group();
  bay.position.set(0, 3.65, 1.18);

  // Fluted verdigris copper corbel underside
  const bayCorbel = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.34, 0.52, 8), verdigrisDarkMat);
  bayCorbel.position.set(0, 0.24, 0.22);
  bay.add(bayCorbel);

  // Warm illuminated theater bay interior (hidden behind the full-height Christmas-Red doors until chime!)
  const bayBack = new THREE.Mesh(new THREE.BoxGeometry(1.44, 1.92, 0.14), stageWarmMat);
  bayBack.position.set(0, 1.48, 0.02);
  const bayFloor1 = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.14, 0.64), verdigrisMat);
  bayFloor1.position.set(0, 0.54, 0.24);
  const bayRoofSlab = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.18, 0.68), verdigrisMat);
  bayRoofSlab.position.set(0, 2.44, 0.25);
  bay.add(bayBack, bayFloor1, bayRoofSlab);

  // Outer left & right framing pilasters flanking the full-height Christmas-Red window-doors
  [-0.75, 0.75].forEach((mx) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 1.94, 10), verdigrisMat);
    col.position.set(mx, 1.49, 0.52);
    bay.add(col);
  });

  // Ornate pointed verdigris copper Gothic rooflet & bronze cresting finials!
  addGothicGable(bay, 0, 2.52, 0.42, 1.52, 0.62, 0.32, verdigrisMat);
  [-0.56, 0, 0.56].forEach((fx, idx) => {
    const fig = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.048, idx === 1 ? 0.26 : 0.2, 6),
      idx === 1 ? goldMat : verdigrisDarkMat
    );
    fig.position.set(fx, idx === 1 ? 3.24 : 2.68, 0.46);
    bay.add(fig);
  });

  // =========================================================================
  // HARMONIOUS NEO-GOTHIC PATINATED VERDIGRIS-BRONZE & LIMESTONE DOUBLE WINDOW-DOORS
  // + EXTENDING STAGE PLATFORM (matching the limestone & verdigris tower body!)
  // =========================================================================
  const doorOuterMat = new THREE.MeshStandardMaterial({
    color: 0x355d4f, // Harmonizes seamlessly with the oxidized verdigris-copper bay!
    roughness: 0.44,
    metalness: 0.34
  });
  const doorInsetMat = new THREE.MeshStandardMaterial({
    color: 0x26463b,
    roughness: 0.52,
    metalness: 0.28
  });
  const doorStoneTrimMat = new THREE.MeshStandardMaterial({
    color: 0xdfd6c3, // Warm carved limestone trim matching the Gothic tower shaft
    roughness: 0.62
  });

  const makeGothicWindowDoor = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.72, 1.48, 0.54);
    const dx = -side * 0.36;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.71, 1.76, 0.065), doorOuterMat);
    panel.position.x = dx;
    // Upper & lower Gothic molded limestone-and-brass recessed panels
    [0.42, -0.42].forEach((py) => {
      const stoneFrame = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.68, 0.078), doorStoneTrimMat);
      stoneFrame.position.set(dx, py, 0);
      const inset = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.58, 0.084), doorInsetMat);
      inset.position.set(dx, py, 0);
      pivot.add(stoneFrame, inset);
    });
    // Antique brass ring handle near center seam
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.011, 8, 14), goldMat);
    handle.position.set(dx - side * 0.26, -0.02, 0.062);
    pivot.add(panel, handle);
    return pivot;
  };

  const doorLeftPivot = makeGothicWindowDoor(-1);
  const doorRightPivot = makeGothicWindowDoor(1);
  bay.add(doorLeftPivot, doorRightPivot);

  // Extending Stage Platform + Boy & Girl building a miniature Gingerbread House together!
  const chimeStage = new THREE.Group();
  chimeStage.position.set(0, 0.68, 0.06);
  chimeStage.visible = false;

  // Harmonious carved limestone, aged oak & verdigris-bronze extending stage deck!
  const platformDeck = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 0.12, 0.96),
    new THREE.MeshStandardMaterial({ color: 0x6b4b32, roughness: 0.74 })
  );
  platformDeck.position.set(0, -0.02, 0.05);
  const platformTrim = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.055, 1.0), doorOuterMat);
  platformTrim.position.set(0, -0.06, 0.05);
  const platformStoneLip = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.028, 1.02), doorStoneTrimMat);
  platformStoneLip.position.set(0, 0.035, 0.05);
  chimeStage.add(platformDeck, platformTrim, platformStoneLip);

  // Decorative low golden safety railing along the front edge of the extending platform
  [-0.64, -0.22, 0.22, 0.64].forEach((rx) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.26, 8), goldMat);
    post.position.set(rx, 0.16, 0.5);
    chimeStage.add(post);
  });
  const frontRail = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.03, 0.03), goldMat);
  frontRail.position.set(0, 0.28, 0.5);
  chimeStage.add(frontRail);

  const boyPuppet = createBoyPuppet();
  boyPuppet.scale.setScalar(1.16);
  boyPuppet.position.set(-0.38, 0.04, 0.04);
  boyPuppet.rotation.y = 0.42;

  const girlPuppet = createGirlPuppet();
  girlPuppet.scale.setScalar(1.16);
  girlPuppet.position.set(0.38, 0.04, 0.04);
  girlPuppet.rotation.y = -0.42;

  // Cozy wooden craft table between them
  const craftTableMat = new THREE.MeshStandardMaterial({ color: 0x7c4e2b, roughness: 0.78 });
  const trayMat = new THREE.MeshStandardMaterial({ color: 0xd9dee6, metalness: 0.55, roughness: 0.32 });
  const craftTable = new THREE.Group();
  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.04, 0.34), craftTableMat);
  tableTop.position.y = 0.33;
  craftTable.add(tableTop);
  [-0.2, 0.2].forEach((lx) => {
    [-0.12, 0.12].forEach((lz) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.32, 0.032), craftTableMat);
      leg.position.set(lx, 0.16, lz);
      craftTable.add(leg);
    });
  });

  // Miniature GINGERBREAD HOUSE being built & decorated on the baking tray!
  const gbMat = new THREE.MeshStandardMaterial({ color: 0x8b4d24, roughness: 0.8 });
  const icingWhiteMat = new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.48 });
  const candyRedMat = new THREE.MeshStandardMaterial({ color: 0xcf1e2e, roughness: 0.35 });
  const miniWinMat = new THREE.MeshStandardMaterial({
    color: 0xffdf82,
    emissive: 0xffb338,
    emissiveIntensity: 1.5
  });

  const miniTray = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.014, 0.26), trayMat);
  miniTray.position.y = 0.357;
  craftTable.add(miniTray);

  const miniHouse = new THREE.Group();
  miniHouse.position.set(0, 0.365, 0);
  const mhWalls = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.15, 0.16), gbMat);
  mhWalls.position.y = 0.075;
  // Pitched gingerbread roof
  const roofShape = new THREE.Shape();
  roofShape.moveTo(-0.13, 0);
  roofShape.lineTo(0, 0.115);
  roofShape.lineTo(0.13, 0);
  roofShape.closePath();
  const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 0.19, bevelEnabled: false });
  roofGeo.translate(0, 0, -0.095);
  const mhRoof = new THREE.Mesh(roofGeo, gbMat);
  mhRoof.position.y = 0.145;
  // White royal-icing roof snow & ridge trim
  const mhSnowL = new THREE.Mesh(new THREE.BoxGeometry(0.165, 0.018, 0.195), icingWhiteMat);
  mhSnowL.position.set(-0.068, 0.21, 0);
  mhSnowL.rotation.z = 0.72;
  const mhSnowR = new THREE.Mesh(new THREE.BoxGeometry(0.165, 0.018, 0.195), icingWhiteMat);
  mhSnowR.position.set(0.068, 0.21, 0);
  mhSnowR.rotation.z = -0.72;
  const mhRidge = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.2, 8), icingWhiteMat);
  mhRidge.rotation.x = Math.PI / 2;
  mhRidge.position.y = 0.265;
  // Miniature frosted door, glowing window & red gumdrops
  const mhDoor = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.085, 0.012), icingWhiteMat);
  mhDoor.position.set(0, 0.044, 0.082);
  const mhWin = new THREE.Mesh(new THREE.CircleGeometry(0.025, 10), miniWinMat);
  mhWin.position.set(0, 0.19, 0.097);
  [-0.07, 0, 0.07].forEach((gx) => {
    const gum = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 6), candyRedMat);
    gum.position.set(gx, 0.155, 0.095);
    miniHouse.add(gum);
  });
  // Tiny frosting piping cone held hovering over the roof!
  const pipingCone = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.08, 8), icingWhiteMat);
  pipingCone.rotation.z = -0.55;
  pipingCone.position.set(0.11, 0.27, 0.04);
  miniHouse.add(mhWalls, mhRoof, mhSnowL, mhSnowR, mhRidge, mhDoor, mhWin, pipingCone);
  craftTable.add(miniHouse);

  chimeStage.add(boyPuppet, girlPuppet, craftTable);
  bay.add(chimeStage);

  group.add(bay);

  // Flanking Octagonal Colonnaded Corner Turrets (Image 1 left & right!)
  [-1.24, 1.24].forEach((tx) => {
    const turret = new THREE.Group();
    turret.position.set(tx, 3.25, 0.92);
    const corbel = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.14, 0.72, 6), lightTrimMat);
    corbel.position.y = 0.36;
    const darkCore = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.65, 6), recessMat);
    darkCore.position.y = 1.55;
    turret.add(corbel, darkCore);
    // 5 slender limestone loggia columns around the turret
    for (let c = 0; c < 5; c++) {
      const a = (c / 5) * Math.PI * 2;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 1.65, 6), lightTrimMat);
      col.position.set(Math.cos(a) * 0.31, 1.55, Math.sin(a) * 0.31);
      turret.add(col);
    }
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.32, 6), lightTrimMat);
    cap.position.y = 2.52;
    const crown = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.65, 0.68), lightTrimMat);
    crown.position.y = 3.0;
    turret.add(cap, crown);
    addPinnacle(turret, -0.24, 3.32, 0.24, 0.06, 0.55);
    addPinnacle(turret, 0.24, 3.32, 0.24, 0.06, 0.55);
    group.add(turret);
  });

  // =========================================================================
  // TIER 3: CORBEL-ARCH CORNICE & GOTHIC BALUSTRADE GALLERY (y = 6.45..7.45)
  // =========================================================================
  // Row of small Gothic corbel arches under the gallery
  for (let i = -4; i <= 4; i++) {
    const corb = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.32, 0.18), darkStoneMat);
    corb.position.set(i * 0.24, 6.42, 1.18);
    group.add(corb);
  }
  const galleryDeck = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.2, 2.54), lightTrimMat);
  galleryDeck.position.y = 6.66;
  const gallerySnow = new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.08, 2.58), snowMat);
  gallerySnow.position.y = 6.78;
  group.add(galleryDeck, gallerySnow);

  // Gothic balustrade rail wrapping the front & sides
  const railTop = new THREE.Mesh(new THREE.BoxGeometry(2.66, 0.1, 2.52), lightTrimMat);
  railTop.position.y = 7.28;
  group.add(railTop);
  for (let i = -5; i <= 5; i++) {
    const postF = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.48, 0.06), lightTrimMat);
    postF.position.set(i * 0.24, 7.02, 1.23);
    group.add(postF);
  }

  // =========================================================================
  // TIER 4: UPPER SHAFT, TWIN TRACERY WINDOWS, 3 STATUE NICHES & BLUE CLOCK (y = 7.3..10.4)
  // =========================================================================
  const upperShaft = new THREE.Mesh(new THREE.BoxGeometry(2.04, 3.15, 1.98), stoneMat);
  upperShaft.position.y = 8.85;
  upperShaft.castShadow = true;
  group.add(upperShaft);

  // Twin tall Gothic tracery stained-glass windows on front & sides
  [-0.4, 0.4].forEach((wx) => {
    const win = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 1.05), windowGlowMat);
    win.position.set(wx, 8.18, 1.01);
    group.add(win);
    addGothicGable(group, wx, 8.7, 1.02, 0.62, 0.34, 0.08, lightTrimMat);
  });

  // 3 Sculpted Limestone Statue Niches with slender Gothic canopies (Image 1!)
  [-0.84, 0, 0.84].forEach((sx) => {
    const statue = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.085, 0.48, 8), lightTrimMat);
    statue.position.set(sx, 8.14, 1.06);
    const sHead = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), lightTrimMat);
    sHead.position.set(sx, 8.43, 1.06);
    group.add(statue, sHead);
    addPinnacle(group, sx, 8.52, 1.06, 0.075, 0.68);
  });

  // Iconic Munich Blue-Center Roman-Numeral Clock Face (Front + Left/Right sides!)
  const clockMat = new THREE.MeshStandardMaterial({
    map: clockTex,
    emissive: 0xffe4a8,
    emissiveMap: clockTex,
    emissiveIntensity: 0.35,
    roughness: 0.32
  });
  const clockGeo = new THREE.CircleGeometry(0.56, 28);
  const frontClock = new THREE.Mesh(clockGeo, clockMat);
  frontClock.position.set(0, 9.65, 1.02);
  const frontClockRim = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.04, 8, 28), goldMat);
  frontClockRim.position.set(0, 9.65, 1.02);
  group.add(frontClock, frontClockRim);

  // Gilded clock hands on front face
  const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.32, 0.025), goldMat);
  hourHand.position.set(0, 9.65, 1.05);
  hourHand.rotation.z = 0.65;
  const minHand = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.44, 0.025), goldMat);
  minHand.position.set(0, 9.65, 1.06);
  minHand.rotation.z = -0.85;
  group.add(hourHand, minHand);

  // Side clock faces so it looks detailed from every angle!
  [-1, 1].forEach((side) => {
    const sClock = new THREE.Mesh(clockGeo, clockMat);
    sClock.position.set(side * 1.04, 9.65, 0);
    sClock.rotation.y = side * (Math.PI / 2);
    group.add(sClock);
  });

  // Upper cornice + Gothic gablet crown + 4 tall corner spire pinnacles (Image 1 & 2!)
  const upperCornice = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.16, 2.2), lightTrimMat);
  upperCornice.position.y = 10.42;
  group.add(upperCornice);

  [-0.58, 0, 0.58].forEach((gx) => {
    addGothicGable(group, gx, 10.5, 1.08, 0.52, 0.46, 0.1, lightTrimMat);
  });
  [-1.02, 1.02].forEach((px) => {
    [-0.98, 0.98].forEach((pz) => {
      addPinnacle(group, px, 10.45, pz, 0.16, 1.65);
    });
  });

  // =========================================================================
  // TIER 5: OCTAGONAL GOTHIC BELFRY LANTERN & SOARING OPENWORK SPIRE (y = 10.5..14.0)
  // =========================================================================
  const lanternBody = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.88, 1.55, 8), stoneMat);
  lanternBody.position.y = 11.22;
  const lanternGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.78, 1.12, 8), windowGlowMat);
  lanternGlow.position.y = 11.24;
  group.add(lanternBody, lanternGlow);

  // 8 Gothic stone ribs & needle spirelets around the octagonal lantern
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.62, 0.14), lightTrimMat);
    rib.position.set(Math.cos(a) * 0.84, 11.25, Math.sin(a) * 0.84);
    rib.rotation.y = -a;
    group.add(rib);
    addPinnacle(group, Math.cos(a) * 0.84, 12.02, Math.sin(a) * 0.84, 0.07, 0.62);
  }

  // Upper octagonal turret stage
  const upperLantern = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.64, 0.82, 8), lightTrimMat);
  upperLantern.position.y = 12.38;
  group.add(upperLantern);

  // Soaring tapered Gothic openwork stone spire studded with crockets!
  const mainSpire = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.95, 8), lightTrimMat);
  mainSpire.position.y = 13.72;
  group.add(mainSpire);

  for (let ring = 0; ring < 5; ring++) {
    const ry = 12.95 + ring * 0.34;
    const rr = 0.56 - ring * 0.1;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const crocket = new THREE.Mesh(new THREE.OctahedronGeometry(0.042, 0), lightTrimMat);
      crocket.position.set(Math.cos(a) * rr, ry, Math.sin(a) * rr);
      group.add(crocket);
    }
  }

  // Gleaming golden Münchner Kindl / guardian finial statue at the very tip!
  const finialPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.16, 8), goldMat);
  finialPedestal.position.y = 14.74;
  const finialBody = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.085, 0.24, 8), goldMat);
  finialBody.position.y = 14.92;
  const finialHead = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), goldMat);
  finialHead.position.y = 15.08;
  group.add(finialPedestal, finialBody, finialHead);

  if (haloTexture) {
    const summitHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTexture,
        color: 0xffe296,
        transparent: true,
        opacity: 0.55,
        depthWrite: false
      })
    );
    summitHalo.scale.set(1.5, 1.5, 1);
    summitHalo.position.set(0, 15.0, 0);
    group.add(summitHalo);
  }

  // Batch all static Gothic limestone, verdigris copper, stained-glass & spire meshes into ~12 draw calls
  // while keeping animated doors, extending stage platform, and clock hands separate!
  mergeStaticMeshes(group, [doorLeftPivot, doorRightPivot, chimeStage, hourHand, minHand]);

  tagInteractive(group, {
    type: 'gothicChurchChime',
    label: '⛪ 慕尼黑新哥特钟楼教堂（点击报点：铜门缓缓打开，小男孩和小女孩出来一起搭建姜饼屋！）'
  });

  // =========================================================================
  // NON-INTERRUPTIBLE CHIME SHOW ANIMATION LOOP
  // Once started, clicking again is ignored until the full show finishes & doors close!
  // =========================================================================
  const SHOW_TOTAL = 13.5;
  const chimeState = {
    active: false,
    timer: 0
  };

  function triggerChimeShow() {
    if (chimeState.active) return false; // Strictly non-interruptible while playing!
    chimeState.active = true;
    chimeState.timer = 0;
    chimeStage.visible = true;
    return true;
  }

  function update(dt, elapsed) {
    // Live rotating gilded hands on the blue-center Roman clock
    minHand.rotation.z = -elapsed * 0.32;
    hourHand.rotation.z = -elapsed * 0.045;

    if (!chimeState.active) return;

    chimeState.timer += dt;
    const t = chimeState.timer;

    // 1. Twin verdigris-copper chime doors swing open -> stay open -> swing shut
    let doorAlpha = 0;
    if (t < 1.3) doorAlpha = t / 1.3;
    else if (t < SHOW_TOTAL - 1.3) doorAlpha = 1;
    else doorAlpha = Math.max(0, (SHOW_TOTAL - t) / 1.3);
    const doorEase = doorAlpha * doorAlpha * (3 - 2 * doorAlpha);
    doorLeftPivot.rotation.y = -doorEase * 2.05;
    doorRightPivot.rotation.y = doorEase * 2.05;

    // 2. Extendable platform + Boy & Girl + Gingerbread House glide smoothly forward & back inside!
    let stageAlpha = 0;
    if (t >= 1.0 && t < 2.4) stageAlpha = (t - 1.0) / 1.4;
    else if (t >= 2.4 && t < SHOW_TOTAL - 2.4) stageAlpha = 1;
    else if (t >= SHOW_TOTAL - 2.4 && t < SHOW_TOTAL - 1.0) stageAlpha = (SHOW_TOTAL - 1.0 - t) / 1.4;
    const stageEase = stageAlpha * stageAlpha * (3 - 2 * stageAlpha);
    chimeStage.position.z = 0.06 + stageEase * 0.92;

    // 3. Boy & Girl cheerfully building & frosting the miniature Gingerbread House together!
    const work = Math.sin(t * 5.2);
    if (boyPuppet.userData.armR) boyPuppet.userData.armR.rotation.x = -0.35 + work * 0.34;
    if (boyPuppet.userData.armL) boyPuppet.userData.armL.rotation.x = -0.22 - work * 0.2;
    boyPuppet.rotation.z = Math.sin(t * 2.5) * 0.05;

    if (girlPuppet.userData.armL) girlPuppet.userData.armL.rotation.x = -0.35 - work * 0.34;
    if (girlPuppet.userData.armR) girlPuppet.userData.armR.rotation.x = -0.22 + work * 0.2;
    girlPuppet.rotation.z = -Math.sin(t * 2.5) * 0.05;

    // Miniature Gingerbread House subtly pops/bounces as they pipe frosting onto its roof!
    const buildProgress = THREE.MathUtils.clamp((t - 2.4) / 4.5, 0, 1);
    const houseScale = 0.72 + buildProgress * 0.28 + Math.abs(Math.sin(t * 4.5)) * 0.04;
    miniHouse.scale.setScalar(houseScale);
    pipingCone.position.x = 0.06 + Math.sin(t * 6.5) * 0.07;
    pipingCone.position.y = 0.265 + Math.cos(t * 6.5) * 0.02;

    if (t >= SHOW_TOTAL) {
      chimeState.active = false;
      chimeState.timer = 0;
      chimeStage.visible = false;
      doorLeftPivot.rotation.y = 0;
      doorRightPivot.rotation.y = 0;
    }
  }

  return {
    mesh: group,
    animatedObjects: [doorLeftPivot, doorRightPivot, chimeStage, hourHand, minHand],
    triggerChimeShow,
    update
  };
}
