import * as THREE from 'three';
import { createGingerbreadPerson, tagInteractive } from './helpers.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function createAgedBrickTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#c4b39a';
  ctx.fillRect(0, 0, 256, 256);
  const rows = 18;
  const cols = 7;
  const rh = 256 / rows;
  const cw = 256 / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const palette = ['#b86b52', '#a85d46', '#c47a5e', '#9c5642', '#bfa082'];
      ctx.fillStyle = palette[(r * 5 + col * 3 + 10) % palette.length];
      ctx.fillRect(col * cw + off + 1.5, r * rh + 1.5, cw - 3, rh - 3);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMosaicMuralTexture() {
  const c = makeCanvas(256, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5e5144';
  ctx.fillRect(0, 0, 256, 128);
  const colors = ['#3a6f8f', '#c94c3e', '#e6b84c', '#3c7a57', '#f0e2c8', '#7d4d78', '#d97e3a', '#2c3d59'];
  const cols = 12;
  const rows = 5;
  const cw = 256 / cols;
  const rh = 128 / rows;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      ctx.fillStyle = colors[(r * 7 + col * 5) % colors.length];
      ctx.fillRect(col * cw + 2, r * rh + 2, cw - 4, rh - 4);
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.beginPath();
      ctx.arc(col * cw + cw / 2, r * rh + rh / 2, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRomanClockTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  // Weathered warm sandstone dial center + antique golden Roman numeral ring (Image 1!)
  ctx.fillStyle = '#c8aa7e';
  ctx.beginPath();
  ctx.arc(256, 256, 248, 0, Math.PI * 2);
  ctx.fill();

  // Outer golden Roman-numeral track
  ctx.strokeStyle = '#dfba62';
  ctx.lineWidth = 68;
  ctx.beginPath();
  ctx.arc(256, 256, 206, 0, Math.PI * 2);
  ctx.stroke();

  // Concentric filigree rings
  ctx.strokeStyle = '#7a5926';
  ctx.lineWidth = 6;
  [240, 172, 158].forEach((r) => {
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Crisp Roman numerals I..XII
  const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  ctx.fillStyle = '#523814';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  romans.forEach((num, idx) => {
    const a = (idx / 12) * Math.PI * 2 - Math.PI / 2;
    const x = 256 + Math.cos(a) * 206;
    const y = 256 + Math.sin(a) * 206;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(num, 0, 0);
    ctx.restore();
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Acid-wash / bleached denim jacket texture for the Boy (Image 2 right!)
function createBleachedDenimTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#537394';
  ctx.fillRect(0, 0, 256, 256);
  // Characteristic pale cream-beige bleached cloud patches from Image 2!
  const patches = [
    [48, 60, 56], [190, 92, 62], [82, 185, 58], [210, 210, 48], [130, 35, 42]
  ];
  patches.forEach(([px, py, pr]) => {
    const g = ctx.createRadialGradient(px, py, 6, px, py, pr);
    g.addColorStop(0, 'rgba(222, 214, 196, 0.82)');
    g.addColorStop(0.6, 'rgba(182, 186, 178, 0.45)');
    g.addColorStop(1, 'rgba(83, 115, 148, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  });
  // Fine denim twill weave
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  for (let i = -256; i < 512; i += 6) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 256, 256);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Black knee-high socks with subtle diamond heart pattern for the Girl (Image 3!)
function createDiamondSockTexture() {
  const c = makeCanvas(128, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#181a20';
  ctx.fillRect(0, 0, 128, 256);
  ctx.strokeStyle = '#485266';
  ctx.lineWidth = 2;
  for (let y = 16; y < 256; y += 32) {
    for (let x = 16; x < 128; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, y - 12);
      ctx.lineTo(x + 12, y);
      ctx.lineTo(x, y + 12);
      ctx.lineTo(x - 12, y);
      ctx.closePath();
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Builds the Boy from Image 2 (Right):
 * Fluffy dark curly hair, acid-wash bleached blue denim jacket open over white T-shirt & jeans.
 */
export function createBoyPuppet() {
  const boy = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf4c7a8, roughness: 0.68 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1b1716, roughness: 0.92 });
  const denimMat = new THREE.MeshStandardMaterial({ map: createBleachedDenimTexture(), roughness: 0.78 });
  const jeansMat = new THREE.MeshStandardMaterial({ color: 0x456280, roughness: 0.82 });
  const whiteTeeMat = new THREE.MeshStandardMaterial({ color: 0xf8f9fc, roughness: 0.75 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x202228, roughness: 0.55 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x181515, roughness: 0.25 });

  // Jeans legs & shoes
  [-0.085, 0.085].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.052, 0.34, 10), jeansMat);
    leg.position.set(lx, 0.2, 0);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.055, 0.15), shoeMat);
    shoe.position.set(lx, 0.03, 0.025);
    boy.add(leg, shoe);
  });

  // White T-shirt torso + open bleached-denim jacket panels & collar
  const tee = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.125, 0.36, 12), whiteTeeMat);
  tee.position.y = 0.54;
  [-1, 1].forEach((s) => {
    const jPanel = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.37, 0.24), denimMat);
    jPanel.position.set(s * 0.1, 0.54, -0.01);
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.1), denimMat);
    collar.position.set(s * 0.09, 0.74, 0.08);
    collar.rotation.z = s * -0.25;
    boy.add(jPanel, collar);
  });
  const jBack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.37, 0.08), denimMat);
  jBack.position.set(0, 0.54, -0.1);
  boy.add(tee, jBack);

  // Articulated denim arms (raised forward toward the gingerbread baking tray!)
  const armL = new THREE.Group();
  armL.position.set(-0.18, 0.68, 0);
  const aLMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.22, 6, 8), denimMat);
  aLMesh.position.set(0, -0.11, 0.08);
  aLMesh.rotation.x = -0.85;
  const hL = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), skinMat);
  hL.position.set(0, -0.18, 0.22);
  armL.add(aLMesh, hL);

  const armR = new THREE.Group();
  armR.position.set(0.18, 0.68, 0);
  const aRMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.22, 6, 8), denimMat);
  aRMesh.position.set(0, -0.11, 0.08);
  aRMesh.rotation.x = -0.85;
  const hR = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), skinMat);
  hR.position.set(0, -0.18, 0.22);
  armR.add(aRMesh, hR);
  boy.add(armL, armR);

  // Head + eyes + sweet smile + signature fluffy curly black hair!
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.145, 16, 14), skinMat);
  head.position.y = 0.88;
  boy.add(head);
  [-0.048, 0.048].forEach((ex) => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), eyeMat);
    e.position.set(ex, 0.89, 0.135);
    boy.add(e);
  });
  // Fluffy curly hair clusters on crown, forehead bangs & sides
  const curls = [
    [0, 1.02, 0.02, 0.11], [-0.09, 1.0, 0.05, 0.085], [0.09, 1.0, 0.05, 0.085],
    [-0.12, 0.94, 0.0, 0.075], [0.12, 0.94, 0.0, 0.075], [0, 0.99, 0.11, 0.075],
    [-0.06, 0.98, 0.11, 0.065], [0.06, 0.98, 0.11, 0.065], [0, 0.94, -0.11, 0.11],
    [-0.09, 0.9, -0.09, 0.085], [0.09, 0.9, -0.09, 0.085]
  ];
  curls.forEach(([cx, cy, cz, cr]) => {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(cr, 8, 8), hairMat);
    puff.position.set(cx, cy, cz);
    boy.add(puff);
  });

  boy.userData.armL = armL;
  boy.userData.armR = armR;
  return boy;
}

/**
 * Builds the Girl from Image 3:
 * Long dark flowing hair, pastel sky-blue collared shirt with dark tie, charcoal pleated skirt,
 * black diamond-patterned knee-high socks & chunky black sneakers.
 */
export function createGirlPuppet() {
  const girl = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xfbe0ce, roughness: 0.65 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x18171c, roughness: 0.72 });
  const blueShirtMat = new THREE.MeshStandardMaterial({ color: 0x9fc2eb, roughness: 0.72 });
  const tieMat = new THREE.MeshStandardMaterial({ color: 0x262c3d, roughness: 0.68 });
  const skirtMat = new THREE.MeshStandardMaterial({ color: 0x52525c, roughness: 0.78 });
  const sockMat = new THREE.MeshStandardMaterial({ map: createDiamondSockTexture(), roughness: 0.8 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x14151a, roughness: 0.45 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x181515, roughness: 0.25 });
  const blushMat = new THREE.MeshStandardMaterial({ color: 0xf49ba4, roughness: 0.7 });

  // Legs with black diamond knee-high socks & chunky black sneakers
  [-0.072, 0.072].forEach((lx) => {
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.04, 0.16, 10), skinMat);
    thigh.position.set(lx, 0.34, 0);
    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.036, 0.22, 10), sockMat);
    sock.position.set(lx, 0.17, 0);
    const sneaker = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.062, 0.155), shoeMat);
    sneaker.position.set(lx, 0.032, 0.025);
    girl.add(thigh, sock, sneaker);
  });

  // Charcoal pleated mini skirt
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.195, 0.22, 14), skirtMat);
  skirt.position.y = 0.44;
  girl.add(skirt);

  // Pastel sky-blue collared shirt + dark navy tie (Image 3!)
  const shirt = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.115, 0.28, 12), blueShirtMat);
  shirt.position.y = 0.65;
  const tieKnot = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), tieMat);
  tieKnot.position.set(0, 0.76, 0.115);
  const tieBlade = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.19, 0.02), tieMat);
  tieBlade.position.set(0, 0.66, 0.122);
  girl.add(shirt, tieKnot, tieBlade);

  // Articulated sky-blue shirt sleeves (holding piping bag / making gingerbread!)
  const armL = new THREE.Group();
  armL.position.set(-0.155, 0.72, 0);
  const aLMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.2, 6, 8), blueShirtMat);
  aLMesh.position.set(0, -0.1, 0.08);
  aLMesh.rotation.x = -0.85;
  const hL = new THREE.Mesh(new THREE.SphereGeometry(0.034, 8, 8), skinMat);
  hL.position.set(0, -0.17, 0.21);
  armL.add(aLMesh, hL);

  const armR = new THREE.Group();
  armR.position.set(0.155, 0.72, 0);
  const aRMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.2, 6, 8), blueShirtMat);
  aRMesh.position.set(0, -0.1, 0.08);
  aRMesh.rotation.x = -0.85;
  const hR = new THREE.Mesh(new THREE.SphereGeometry(0.034, 8, 8), skinMat);
  hR.position.set(0, -0.17, 0.21);
  // White royal-icing piping cone in her right hand!
  const pipingBag = new THREE.Mesh(
    new THREE.ConeGeometry(0.042, 0.14, 8),
    new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.4 })
  );
  pipingBag.position.set(-0.02, -0.19, 0.26);
  pipingBag.rotation.x = Math.PI * 0.65;
  armR.add(aRMesh, hR, pipingBag);
  girl.add(armL, armR);

  // Sweet face + rosy cheeks + long dark flowing hair over shoulders (Image 3!)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 14), skinMat);
  head.position.y = 0.91;
  girl.add(head);
  [-0.044, 0.044].forEach((ex) => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), eyeMat);
    e.position.set(ex, 0.92, 0.125);
    const ch = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 6), blushMat);
    ch.scale.set(1.2, 0.7, 0.4);
    ch.position.set(ex * 1.45, 0.89, 0.118);
    girl.add(e, ch);
  });

  // Flowing long dark hair dome + back veil + side locks
  const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.146, 16, 14, 0, Math.PI * 2, 0, Math.PI * 0.68), hairMat);
  hairTop.position.set(0, 0.92, -0.015);
  const hairBack = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.17, 0.42, 14), hairMat);
  hairBack.position.set(0, 0.72, -0.06);
  [-0.125, 0.125].forEach((hx) => {
    const lock = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.26, 6, 8), hairMat);
    lock.position.set(hx, 0.76, 0.02);
    girl.add(lock);
  });
  girl.add(hairTop, hairBack);

  girl.userData.armL = armL;
  girl.userData.armR = armR;
  return girl;
}

/**
 * Builds the Iconic Tbilisi Gabriadze Leaning Fairy-Tale Clock Tower (Image 1!)
 * with an interactive & periodic Hourly Chime Puppet Show:
 * - Upper double wooden doors swing open
 * - The Boy (Image 2 right) & Girl (Image 3) glide out with their baking table and make a Gingerbread Man together
 * - Bronze bell swings, finished Gingerbread Man sparkles, then they glide back inside & the doors close!
 */
export function createGabriadzeClockTower(haloTexture) {
  const root = new THREE.Group();

  const brickMat = new THREE.MeshStandardMaterial({ map: createAgedBrickTexture(), roughness: 0.86 });
  const sandstoneMat = new THREE.MeshStandardMaterial({ color: 0xc9ae86, roughness: 0.84 });
  const agedWoodMat = new THREE.MeshStandardMaterial({ color: 0x523624, roughness: 0.82 });
  const patinaCopperMat = new THREE.MeshStandardMaterial({ color: 0x3b5c58, roughness: 0.58, metalness: 0.35 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe8be5a, metalness: 0.76, roughness: 0.26 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x5c4632, metalness: 0.75, roughness: 0.32 });
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf2f8ff, roughness: 0.52 });
  const shrubMat = new THREE.MeshStandardMaterial({ color: 0x365234, roughness: 0.92 });
  const mosaicMat = new THREE.MeshStandardMaterial({ map: createMosaicMuralTexture(), roughness: 0.52 });
  const warmInsideMat = new THREE.MeshStandardMaterial({
    color: 0xffdf8e,
    emissive: 0xffb844,
    emissiveIntensity: 1.35,
    roughness: 0.3
  });

  // Subtle whimsical storybook lean (signature Gabriadze Clock Tower silhouette!)
  const towerTilt = new THREE.Group();
  towerTilt.rotation.z = -0.028;
  root.add(towerTilt);

  // =========================================================================
  // TIER 1: BRICK & STONE BASE + RUSTIC CELLAR DOORS + IONIC CAPITAL + MOSAIC MURALS!
  // =========================================================================
  const baseW = 3.25;
  const baseH = 3.45;
  const baseD = 2.95;
  const baseBox = new THREE.Mesh(new THREE.BoxGeometry(baseW, baseH, baseD), brickMat);
  baseBox.position.y = baseH / 2;
  baseBox.castShadow = true;
  baseBox.receiveShadow = true;
  towerTilt.add(baseBox);

  // Carved sandstone corner blocks & decorative lower-right Ionic column capital (Image 1!)
  [-1, 1].forEach((s) => {
    for (let i = 0; i < 5; i++) {
      const q = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.56, 0.36), sandstoneMat);
      q.position.set(s * (baseW / 2 - 0.18), 0.34 + i * 0.68, baseD / 2 - 0.1);
      towerTilt.add(q);
    }
  });
  const ionicCol = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.85, 12), sandstoneMat);
  ionicCol.position.set(1.26, 0.45, baseD / 2 + 0.14);
  const ionicVoluteL = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.055, 8, 14), sandstoneMat);
  ionicVoluteL.position.set(1.02, 0.78, baseD / 2 + 0.22);
  const ionicVoluteR = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.055, 8, 14), sandstoneMat);
  ionicVoluteR.position.set(1.5, 0.78, baseD / 2 + 0.22);
  towerTilt.add(ionicCol, ionicVoluteL, ionicVoluteR);

  // Rustic arched double wooden cellar doors
  const cellarArch = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.82, 0.14), agedWoodMat);
  cellarArch.position.set(-0.22, 0.42, baseD / 2 + 0.02);
  const cellarSplit = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.82, 0.16), bronzeMat);
  cellarSplit.position.set(-0.22, 0.42, baseD / 2 + 0.03);
  towerTilt.add(cellarArch, cellarSplit);

  // Two colorful hand-painted ceramic mosaic tile murals (Image 1 signature!)
  const muralLow = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.88, 0.08), mosaicMat);
  muralLow.position.set(-0.08, 1.48, baseD / 2 + 0.02);
  const muralUp = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.48, 0.08), mosaicMat);
  muralUp.position.set(-0.04, 2.28, baseD / 2 + 0.02);
  const smallWin = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.46, 0.1), warmInsideMat);
  smallWin.position.set(0.02, 2.86, baseD / 2 + 0.02);
  const smallWinFrame = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.56, 0.08), agedWoodMat);
  smallWinFrame.position.set(0.02, 2.86, baseD / 2 + 0.01);
  towerTilt.add(muralLow, muralUp, smallWinFrame, smallWin);

  // Whimsical leaning steel/brick buttress strut on the left side (Image 1!)
  const buttress = new THREE.Mesh(new THREE.BoxGeometry(0.32, 4.6, 0.45), brickMat);
  buttress.position.set(-2.22, 2.15, 0.15);
  buttress.rotation.z = -0.34;
  buttress.castShadow = true;
  towerTilt.add(buttress);

  // =========================================================================
  // TIER 2: CANTILEVERED PUPPET BALCONY + TURNED BALUSTERS + GIANT ROMAN CLOCK!
  // =========================================================================
  const midW = 2.95;
  const midH = 3.55;
  const midD = 2.75;
  const midBox = new THREE.Mesh(new THREE.BoxGeometry(midW, midH, midD), sandstoneMat);
  midBox.position.y = baseH + midH / 2;
  midBox.castShadow = true;
  towerTilt.add(midBox);

  // Cantilevered dark patina-copper puppet theater balcony with turned wooden balusters
  const balcFloor = new THREE.Mesh(new THREE.BoxGeometry(3.38, 0.18, 1.05), agedWoodMat);
  balcFloor.position.set(0, baseH + 0.25, midD / 2 + 0.34);
  const balcFront = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.88, 0.72), patinaCopperMat);
  balcFront.position.set(0.24, baseH + 0.72, midD / 2 + 0.44);
  const balcRoof = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.12, 0.92), agedWoodMat);
  balcRoof.position.set(0.24, baseH + 1.2, midD / 2 + 0.44);
  towerTilt.add(balcFloor, balcFront, balcRoof);

  // Turned wooden balusters flanking the cantilevered balcony
  [-1.45, -1.12, -0.78, 1.38].forEach((bx) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.88, 10), agedWoodMat);
    post.position.set(bx, baseH + 0.72, midD / 2 + 0.72);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), goldMat);
    bulb.position.set(bx, baseH + 0.72, midD / 2 + 0.72);
    towerTilt.add(post, bulb);
  });

  // Tilted classical Corinthian carved stone column mounted on the left shoulder beside the clock (Image 1!)
  const sideCol = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 2.05, 14), sandstoneMat);
  sideCol.position.set(-1.38, baseH + 2.38, midD / 2 + 0.08);
  sideCol.rotation.z = 0.08;
  const sideCap = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.34, 0.56), sandstoneMat);
  sideCap.position.set(-1.46, baseH + 3.44, midD / 2 + 0.08);
  towerTilt.add(sideCol, sideCap);

  // GIANT GOLDEN ROMAN-NUMERAL CLOCK FACE WITH ORNATE LIVE HANDS (Image 1!)
  const clockY = baseH + 2.28;
  const clockRim = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.09, 10, 32), goldMat);
  clockRim.position.set(0.1, clockY, midD / 2 + 0.07);
  const clockDial = new THREE.Mesh(
    new THREE.CircleGeometry(1.1, 32),
    new THREE.MeshStandardMaterial({
      map: createRomanClockTexture(),
      emissive: 0xffd578,
      emissiveIntensity: 0.35,
      roughness: 0.42
    })
  );
  clockDial.position.set(0.1, clockY, midD / 2 + 0.06);
  const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.56, 0.05), goldMat);
  hourHand.position.set(0.1, clockY, midD / 2 + 0.11);
  const minHand = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.82, 0.05), goldMat);
  minHand.position.set(0.1, clockY, midD / 2 + 0.13);
  const clockCapTrim = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.12, 0.42), goldMat);
  clockCapTrim.position.set(0.06, clockY + 1.28, midD / 2 + 0.14);
  towerTilt.add(clockRim, clockDial, hourHand, minHand, clockCapTrim);

  // =========================================================================
  // TIER 3: UPPER CHIME BELFRY BALCONY + SWINGING BELL + DOUBLE CHIME DOORS
  //         + BOY & GIRL MAKING A GINGERBREAD MAN TOGETHER!
  // =========================================================================
  const topBaseY = baseH + midH;
  const topW = 2.65;
  const topH = 2.15;
  const topD = 2.45;
  const topBox = new THREE.Mesh(new THREE.BoxGeometry(topW, topH, topD), brickMat);
  topBox.position.y = topBaseY + topH / 2;
  topBox.castShadow = true;
  towerTilt.add(topBox);

  // Glowing interior stage recess behind the double chime doors
  const stageGlow = new THREE.Mesh(new THREE.BoxGeometry(1.56, 1.38, 0.2), warmInsideMat);
  stageGlow.position.set(0, topBaseY + 0.95, topD / 2 - 0.08);
  const stageLight = new THREE.PointLight(0xffd27a, 2.2, 8, 1.5);
  stageLight.position.set(0, topBaseY + 1.25, topD / 2 + 0.85);
  towerTilt.add(stageGlow, stageLight);

  // Twin gilded pillars + scalloped golden awning + brick balcony parapet!
  [-0.92, 0.92].forEach((px) => {
    const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 1.48, 10), goldMat);
    pil.position.set(px, topBaseY + 0.96, topD / 2 + 0.52);
    towerTilt.add(pil);
  });
  const topBalcFloor = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, 1.15), sandstoneMat);
  topBalcFloor.position.set(0, topBaseY + 0.18, topD / 2 + 0.34);
  const parapet = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.42, 0.16), brickMat);
  parapet.position.set(0, topBaseY + 0.42, topD / 2 + 0.82);
  const parapetGold = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.22), goldMat);
  parapetGold.position.set(0, topBaseY + 0.44, topD / 2 + 0.86);
  const topAwning = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.16, 0.98), goldMat);
  topAwning.position.set(0, topBaseY + 1.74, topD / 2 + 0.42);
  topAwning.rotation.x = 0.18;
  towerTilt.add(topBalcFloor, parapet, parapetGold, topAwning);

  // Swinging Bronze Chime Bell hanging on the left of the belfry (Image 1!)
  const bellPivot = new THREE.Group();
  bellPivot.position.set(-0.68, topBaseY + 1.62, topD / 2 + 0.56);
  const bellBody = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.19, 0.3, 12), bronzeMat);
  bellBody.position.y = -0.2;
  const bellClapper = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), goldMat);
  bellClapper.position.y = -0.36;
  bellPivot.add(bellBody, bellClapper);
  towerTilt.add(bellPivot);

  // Articulated Double Wooden Chime Doors (swing wide open during chime, close shut after!)
  const doorLeftPivot = new THREE.Group();
  doorLeftPivot.position.set(-0.74, topBaseY + 0.92, topD / 2 + 0.04);
  const doorLeftMesh = new THREE.Mesh(new THREE.BoxGeometry(0.74, 1.38, 0.08), agedWoodMat);
  doorLeftMesh.position.x = 0.37;
  doorLeftPivot.add(doorLeftMesh);

  const doorRightPivot = new THREE.Group();
  doorRightPivot.position.set(0.74, topBaseY + 0.92, topD / 2 + 0.04);
  const doorRightMesh = new THREE.Mesh(new THREE.BoxGeometry(0.74, 1.38, 0.08), agedWoodMat);
  doorRightMesh.position.x = -0.37;
  doorRightPivot.add(doorRightMesh);
  towerTilt.add(doorLeftPivot, doorRightPivot);

  // =========================================================================
  // AUTOMATON STAGE: BOY (Image 2 right) + GIRL (Image 3) MAKING A GINGERBREAD MAN!
  // =========================================================================
  const chimeStage = new THREE.Group();
  chimeStage.position.set(0, topBaseY + 0.26, topD / 2 - 0.48); // Retracted inside when doors are closed!
  chimeStage.visible = false;

  const boyPuppet = createBoyPuppet();
  boyPuppet.position.set(-0.4, 0, 0.05);
  boyPuppet.rotation.y = 0.45;
  boyPuppet.scale.setScalar(1.06);

  const girlPuppet = createGirlPuppet();
  girlPuppet.position.set(0.4, 0, 0.05);
  girlPuppet.rotation.y = -0.45;
  girlPuppet.scale.setScalar(1.02);

  // Mini wooden baking table between them with tray, flour bowl & rising Gingerbread Man!
  const bakeTable = new THREE.Group();
  bakeTable.position.set(0, 0, 0.24);
  const tblTop = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 0.42), agedWoodMat);
  tblTop.position.y = 0.52;
  const tblLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 0.52, 8), agedWoodMat);
  tblLeg.position.y = 0.26;
  const tray = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.025, 0.3),
    new THREE.MeshStandardMaterial({ color: 0xc8cfd8, metalness: 0.7, roughness: 0.25 })
  );
  tray.position.y = 0.565;
  // Freshly crafted Gingerbread Man resting on the tray (pops up as they decorate it!)
  const craftedGinger = createGingerbreadPerson({ scale: 0.28, expression: 'happy' });
  craftedGinger.position.set(0, 0.62, 0.02);
  craftedGinger.rotation.x = -0.65;
  bakeTable.add(tblTop, tblLeg, tray, craftedGinger);

  chimeStage.add(boyPuppet, girlPuppet, bakeTable);
  towerTilt.add(chimeStage);

  // =========================================================================
  // FLARED CORBELED BRICK CROWN ROOF + SNOW-DUSTED ROOFTOP GREENERY (Image 1!)
  // =========================================================================
  const crownY = topBaseY + topH;
  const crownFlare = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 1.85, 0.72, 4), brickMat);
  crownFlare.rotation.y = Math.PI / 4;
  crownFlare.position.y = crownY + 0.34;
  const crownCap = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.18, 3.2), snowMat);
  crownCap.position.y = crownY + 0.76;
  towerTilt.add(crownFlare, crownCap);

  // Wild winter rooftop greenery bush dusted with snow (Image 1 signature!)
  [
    [-0.55, 0.18, 0.1, 0.45], [0, 0.34, -0.05, 0.56], [0.58, 0.22, 0.12, 0.42],
    [-0.25, 0.26, 0.35, 0.38], [0.3, 0.28, -0.32, 0.4]
  ].forEach(([sx, sy, sz, sr]) => {
    const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(sr, 0), shrubMat);
    bush.position.set(sx, crownY + 0.9 + sy, sz);
    const bushSnow = new THREE.Mesh(new THREE.SphereGeometry(sr * 0.68, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.45), snowMat);
    bushSnow.position.set(sx, crownY + 1.02 + sy, sz);
    towerTilt.add(bush, bushSnow);
  });

  if (haloTexture) {
    const clockHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTexture,
        color: 0xffdb85,
        transparent: true,
        opacity: 0.45,
        depthWrite: false
      })
    );
    clockHalo.scale.set(3.2, 3.2, 1);
    clockHalo.position.set(0.1, clockY, midD / 2 + 0.3);
    towerTilt.add(clockHalo);
  }

  // Interactive tag on the entire Clock Tower so clicking triggers the Chime Show immediately!
  tagInteractive(root, {
    type: 'clockTowerChime',
    label: '🕰️ 童话斜钟楼（点击立即报点敲钟：看小男孩和小女孩从窗口出来一起做姜饼人！）'
  });

  // =========================================================================
  // CHIME SHOW STATE MACHINE (Auto-chimes periodically + Click to trigger anytime!)
  // =========================================================================
  const SHOW_TOTAL = 11.5; // 1.4s open -> 1.4s slide out -> 6.0s bake together -> 1.4s slide in -> 1.3s close
  const chimeState = {
    active: false,
    timer: 0,
    autoCooldown: 8.0 // First auto-chime happens ~8s after entering so user sees it right away!
  };

  function triggerChimeShow() {
    // Non-interruptible: cannot be restarted or cut short until the current chime show finishes!
    if (chimeState.active) return false;
    chimeState.active = true;
    chimeState.timer = 0;
    chimeState.autoCooldown = 34.0;
    chimeStage.visible = true;
    return true;
  }

  function update(dt, elapsed) {
    // Live rotating golden Roman-clock hands
    minHand.rotation.z = -elapsed * 0.35;
    hourHand.rotation.z = -elapsed * 0.04;

    if (!chimeState.active) {
      chimeState.autoCooldown -= dt;
      if (chimeState.autoCooldown <= 0) {
        triggerChimeShow();
      }
      bellPivot.rotation.z *= 0.9;
      return;
    }

    chimeState.timer += dt;
    const t = chimeState.timer;

    // 1. Door open / close angle (0 -> 2.0 rad)
    let doorAlpha = 0;
    if (t < 1.3) doorAlpha = t / 1.3;
    else if (t < SHOW_TOTAL - 1.3) doorAlpha = 1;
    else doorAlpha = Math.max(0, (SHOW_TOTAL - t) / 1.3);
    const doorEase = doorAlpha * doorAlpha * (3 - 2 * doorAlpha);
    doorLeftPivot.rotation.y = -doorEase * 2.05;
    doorRightPivot.rotation.y = doorEase * 2.05;

    // 2. Automaton couple + baking table glide out onto the balcony & back inside!
    let stageAlpha = 0;
    if (t >= 1.0 && t < 2.4) stageAlpha = (t - 1.0) / 1.4;
    else if (t >= 2.4 && t < SHOW_TOTAL - 2.4) stageAlpha = 1;
    else if (t >= SHOW_TOTAL - 2.4 && t < SHOW_TOTAL - 1.0) stageAlpha = (SHOW_TOTAL - 1.0 - t) / 1.4;
    const stageEase = stageAlpha * stageAlpha * (3 - 2 * stageAlpha);
    chimeStage.visible = stageEase > 0.02;
    chimeStage.position.z = topD / 2 - 0.52 + stageEase * 1.02;

    // 3. Swinging bronze bell during the first 4 seconds of chime
    if (t < 4.5) {
      bellPivot.rotation.z = Math.sin(t * 7.5) * 0.42 * (1 - t / 4.5);
    } else {
      bellPivot.rotation.z *= 0.9;
    }

    // 4. Boy & Girl baking animation: decorating the Gingerbread Man together!
    if (stageEase > 0.6) {
      const bakePhase = (t - 2.4) * 5.2;
      boyPuppet.userData.armL.rotation.x = Math.sin(bakePhase) * 0.25;
      boyPuppet.userData.armR.rotation.x = Math.cos(bakePhase) * 0.3;
      girlPuppet.userData.armR.rotation.x = Math.sin(bakePhase * 1.15) * 0.32;
      girlPuppet.userData.armR.rotation.z = Math.cos(bakePhase) * 0.18;
      girlPuppet.userData.armL.rotation.x = Math.sin(bakePhase * 0.8) * 0.18;

      // Gingerbread man pops upright joyfully in the second half of the baking show!
      const popT = Math.max(0, Math.min(1, (t - 5.2) / 1.2));
      craftedGinger.rotation.x = -0.65 * (1 - popT);
      craftedGinger.position.y = 0.62 + popT * 0.12 + Math.abs(Math.sin(elapsed * 5)) * 0.03 * popT;
    }

    if (t >= SHOW_TOTAL) {
      chimeState.active = false;
      chimeState.timer = 0;
      chimeStage.visible = false;
      doorLeftPivot.rotation.y = 0;
      doorRightPivot.rotation.y = 0;
    }
  }

  return {
    mesh: root,
    w: 3.4,
    triggerChimeShow,
    update
  };
}
