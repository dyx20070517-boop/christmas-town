import * as THREE from 'three';
import { createRoundedBoxGeo } from './models/proModelingKit.js?v=202612080135';
import { tagInteractive } from './models/helpers.js?v=202612170130';
import { buildLayeredShortcakeSliceMesh } from './artisanFoodCraft.js?v=202612211530';

/**
 * 3D Two-Story DIY Miniature A-Frame Christmas Cabin ("圣诞三角木屋")
 * Inspired by https://xhslink.com/o/8DIy0S5pwgn
 * Entered by double-clicking the town's A-Frame Chalet or clicking `⛺ 三角木屋`.
 * Features:
 *  - Grey brick cutaway frame, top skylight glass box, white scalloped A-frame gable & wagon-wheel window
 *  - Ground Floor (`一楼`): Oak dining table with strawberry cake & wine bottles, 4 yellow scalloped chairs,
 *    cozy pink sofa & sunflower bouquet, woven rug, hearth stove with steaming kettle & vintage red mini-fridge
 *  - 2F Loft (`二楼`): Chevron platform bed with open book, `"EMBRACE SLEEP"` wall plaque, wooden oar,
 *    branch-cutout mezzanine railing & classical white bust statue beside open-riser step ladder
 *  - Exterior Gable Porch: Red glass door, bunting flags, striped porch bench with cream bear plushie, stacked firewood & pines
 */

function createGreyBrickTrimTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5c5f66';
  ctx.fillRect(0, 0, 256, 512);
  const rows = 16;
  const h = 512 / rows;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * 42;
    for (let x = -42; x < 260; x += 84) {
      ctx.fillStyle = r % 3 === 0 ? '#747880' : r % 2 === 0 ? '#696d75' : '#5e626a';
      ctx.fillRect(x + 3 + off, r * h + 3, 78, h - 6);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

function createWoodPlankTexture(base = '#9a683f', grain = '#734827') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = grain;
  ctx.lineWidth = 2;
  for (let y = 0; y < 256; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
    ctx.fillStyle = 'rgba(0,0,0,0.05)';
    ctx.fillRect(0, y + 6, 256, 4);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createGeometricRugTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ddd1be';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = '#b45142';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 236, 236);
  ctx.strokeStyle = '#75533e';
  ctx.lineWidth = 4;
  for (let y = 32; y <= 224; y += 48) {
    for (let x = 32; x <= 224; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, y - 16);
      ctx.lineTo(x + 16, y);
      ctx.lineTo(x, y + 16);
      ctx.lineTo(x - 16, y);
      ctx.closePath();
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createChevronBedTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 96;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e8dfd1';
  ctx.fillRect(0, 0, 256, 96);
  const cols = ['#b83b3e', '#3a4b5c', '#c6894b'];
  for (let band = 0; band < 3; band++) {
    ctx.strokeStyle = cols[band];
    ctx.lineWidth = 10;
    ctx.beginPath();
    for (let x = -16; x <= 272; x += 32) {
      const y = 18 + band * 26 + ((x / 32) % 2 === 0 ? -8 : 8);
      if (x === -16) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createEmbraceSleepSignTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 192;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#25262b';
  ctx.fillRect(0, 0, 256, 192);
  ctx.strokeStyle = '#c49f59';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 240, 176);
  ctx.fillStyle = '#f2e6d0';
  ctx.textAlign = 'center';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('EMBRACE', 128, 76);
  ctx.font = 'italic bold 42px Georgia, serif';
  ctx.fillStyle = '#e5b869';
  ctx.fillText('SLEEP', 128, 130);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFridgePanelTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f6eedc';
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = '#8b2429';
  ctx.lineWidth = 6;
  ctx.strokeRect(6, 6, 116, 116);
  ctx.fillStyle = '#c9433b';
  [36, 92].forEach((cx) => {
    [36, 92].forEach((cy) => {
      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.fill();
    });
  });
  ctx.fillStyle = '#477653';
  ctx.beginPath();
  ctx.arc(64, 64, 15, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBlueStripeTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f4f2ec';
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#5c83a6';
  for (let x = 0; x < 128; x += 24) {
    ctx.fillRect(x, 0, 12, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createAFrameCabinInterior({ clientToNdc, onPlayChime, onShowToast } = {}) {
  const overlay = document.getElementById('aframe-overlay');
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

  const presetBtns = Array.from(document.querySelectorAll('.af-view-btn'));
  const btnLights = document.getElementById('btn-af-lights');
  const btnClose = document.getElementById('btn-af-close');

  // =========================================================================
  // 1. DEDICATED 3D DIORAMA SCENE (DARK STARRY NIGHT + GOLDEN CABIN GLOW)
  // =========================================================================
  const afScene = new THREE.Scene();
  afScene.background = new THREE.Color(0x090810);
  afScene.fog = new THREE.FogExp2(0x0e0c18, 0.028);

  const afCamera = new THREE.PerspectiveCamera(42, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 50);

  // Ambient + Dramatic Warm Interior LED Glow + Soft Rim Backlight
  const nightHemi = new THREE.HemisphereLight(0x6d7aa8, 0x26170e, 0.72);
  const dioramaFill = new THREE.DirectionalLight(0xffdfba, 0.65);
  dioramaFill.position.set(2.5, 4.2, 6.5);
  const groundLed = new THREE.PointLight(0xffba5c, 4.6, 8.5, 1.35);
  groundLed.position.set(-0.2, 1.68, 0.15);
  const livingLed = new THREE.PointLight(0xffc975, 2.8, 5.5, 1.4);
  livingLed.position.set(-1.35, 1.45, -0.75);
  const loftLed = new THREE.PointLight(0xffc46b, 3.2, 6.5, 1.4);
  loftLed.position.set(-0.2, 3.65, 0.05);
  const porchLed = new THREE.PointLight(0xffbf66, 3.6, 6.2, 1.35);
  porchLed.position.set(-3.45, 1.68, 0.0);
  afScene.add(nightHemi, dioramaFill, groundLed, livingLed, loftLed, porchLed);

  // Subtle floating winter snow flecks in night backdrop
  const snowPts = new Float32Array(260 * 3);
  for (let i = 0; i < 260; i++) {
    snowPts[i * 3] = (Math.random() - 0.5) * 20;
    snowPts[i * 3 + 1] = -2 + Math.random() * 12;
    snowPts[i * 3 + 2] = -6 + Math.random() * 12;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPts, 3));
  const snowField = new THREE.Points(
    snowGeo,
    new THREE.PointsMaterial({ color: 0xfff6e5, size: 0.055, transparent: true, opacity: 0.68 })
  );
  afScene.add(snowField);

  const cabinRoot = new THREE.Group();
  afScene.add(cabinRoot);

  // Materials
  const oakMat = new THREE.MeshStandardMaterial({ map: createWoodPlankTexture('#a46e42', '#7d4d27'), roughness: 0.62 });
  const darkWalnutMat = new THREE.MeshStandardMaterial({ color: 0x452a1b, roughness: 0.56 });
  const greyBrickMat = new THREE.MeshStandardMaterial({ map: createGreyBrickTrimTexture(), roughness: 0.80 });
  const roofSlateMat = new THREE.MeshStandardMaterial({ color: 0x474a52, roughness: 0.78 });
  const scallopWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf7f1e6, roughness: 0.45 });
  const creamWallMat = new THREE.MeshStandardMaterial({ color: 0xeadbc2, roughness: 0.72 });
  const redPaintMat = new THREE.MeshStandardMaterial({ color: 0xb9262d, roughness: 0.36 });
  const yellowChairMat = new THREE.MeshStandardMaterial({ color: 0xe9c96f, roughness: 0.48 });
  const pinkSofaMat = new THREE.MeshStandardMaterial({ color: 0xf09eb0, roughness: 0.65 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xd4a448, roughness: 0.25, metalness: 0.85 });
  const pineGreenMat = new THREE.MeshStandardMaterial({ color: 0x2f5e3e, roughness: 0.78 });
  const warmGlassMat = new THREE.MeshStandardMaterial({
    color: 0xffdf9c,
    emissive: 0xff9b32,
    emissiveIntensity: 0.35,
    transparent: true,
    opacity: 0.42
  });

  // =========================================================================
  // 2. DIORAMA SHELL: A-FRAME SLOPES, CUTAWAY BRICK FRAME, SKYLIGHT & GABLE PORCH
  // =========================================================================
  // Ground + Porch Slab (`x ∈ [-3.42, +2.38], z ∈ [-1.72, +1.72]`)
  const groundSlab = new THREE.Mesh(new THREE.BoxGeometry(5.82, 0.14, 3.44), darkWalnutMat);
  groundSlab.position.set(-0.52, -0.07, 0);
  const indoorFloor = new THREE.Mesh(new THREE.PlaneGeometry(4.65, 3.30), oakMat);
  indoorFloor.rotation.x = -Math.PI / 2;
  indoorFloor.position.set(0, 0.004, 0);
  const rug = new THREE.Mesh(
    new THREE.PlaneGeometry(2.15, 2.45),
    new THREE.MeshStandardMaterial({ map: createGeometricRugTexture(), roughness: 0.85 })
  );
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0.85, 0.008, 0.05);
  cabinRoot.add(groundSlab, indoorFloor, rug);

  // Back Wall (-Z interior wall sloping up toward ridge) + Right End Wall (+X)
  const backLowerWall = new THREE.Mesh(new THREE.BoxGeometry(4.70, 2.20, 0.14), creamWallMat);
  backLowerWall.position.set(0, 1.10, -1.62);
  const backUpperSlope = new THREE.Mesh(new THREE.BoxGeometry(4.70, 2.85, 0.14), creamWallMat);
  backUpperSlope.position.set(0, 3.16, -0.92);
  backUpperSlope.rotation.x = 0.50;

  const rightEndShape = new THREE.Shape();
  rightEndShape.moveTo(-1.68, 0);
  rightEndShape.lineTo(1.68, 0);
  rightEndShape.lineTo(1.68, 4.15);
  rightEndShape.lineTo(0, 4.55);
  rightEndShape.lineTo(-1.68, 2.05);
  rightEndShape.closePath();
  const rightEndWall = new THREE.Mesh(
    new THREE.ExtrudeGeometry(rightEndShape, { depth: 0.14, bevelEnabled: false }),
    oakMat
  );
  rightEndWall.rotation.y = Math.PI / 2;
  rightEndWall.position.set(2.26, 0, 0);
  cabinRoot.add(backLowerWall, backUpperSlope, rightEndWall);

  // Outer Grey Brick-Trimmed Cutaway Frame on +Z (`step_18.png` border!)
  const trimLeft = new THREE.Mesh(new THREE.BoxGeometry(0.24, 4.42, 0.24), greyBrickMat);
  trimLeft.position.set(-2.36, 2.15, 1.66);
  const trimRight = trimLeft.clone();
  trimRight.position.set(2.36, 2.15, 1.66);
  const trimBottom = new THREE.Mesh(new THREE.BoxGeometry(4.96, 0.20, 0.24), greyBrickMat);
  trimBottom.position.set(0, -0.02, 1.66);
  const trimTop = new THREE.Mesh(new THREE.BoxGeometry(4.96, 0.22, 0.28), greyBrickMat);
  trimTop.position.set(0, 4.30, 1.66);
  cabinRoot.add(trimLeft, trimRight, trimBottom, trimTop);

  // Roof Slopes & Hinged Glass Skylight Box (`top cutaway`)
  const roofBack = new THREE.Mesh(new THREE.BoxGeometry(4.92, 0.14, 3.05), roofSlateMat);
  roofBack.position.set(-0.08, 3.40, -0.96);
  roofBack.rotation.x = -0.94;
  const roofFrontTop = new THREE.Mesh(new THREE.BoxGeometry(4.92, 0.14, 1.62), roofSlateMat);
  roofFrontTop.position.set(-0.08, 4.38, 0.88);
  roofFrontTop.rotation.x = 0.24;
  // Hinged Glass Skylight Monitor on top of roof (`step_18.png`)
  const skylightFrame = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.56, 0.14), darkWalnutMat);
  skylightFrame.position.set(0, 4.62, 1.15);
  skylightFrame.rotation.x = -0.22;
  const skylightGlass = new THREE.Mesh(new THREE.PlaneGeometry(3.55, 0.42), warmGlassMat);
  skylightGlass.position.set(0, 4.62, 1.23);
  skylightGlass.rotation.x = -0.22;
  cabinRoot.add(roofBack, roofFrontTop, skylightFrame, skylightGlass);

  // =========================================================================
  // 3. LEFT-END TRIANGULAR A-FRAME GABLE & EXTERIOR PORCH (`-X`, `step_35_shot_1.png`)
  // =========================================================================
  const gableGroup = new THREE.Group();
  gableGroup.position.set(-2.34, 0, 0);
  cabinRoot.add(gableGroup);

  // Triangular gable wall (-Z=-1.68 to +Z=+1.68 rising to ridge y=4.65 at z=0)
  const gableTri = new THREE.Shape();
  gableTri.moveTo(-1.72, 0);
  gableTri.lineTo(1.72, 0);
  gableTri.lineTo(0, 4.65);
  gableTri.closePath();
  const gableWall = new THREE.Mesh(
    new THREE.ExtrudeGeometry(gableTri, { depth: 0.14, bevelEnabled: false }),
    oakMat
  );
  gableWall.rotation.y = Math.PI / 2;
  gableWall.position.set(-0.06, 0, 0);
  gableGroup.add(gableWall);

  // Iconic White Scalloped Bargeboard Trim (`/\` edge) + Steep Dark Timber Rafters
  const rLen = Math.hypot(1.78, 4.68);
  const rAng = Math.atan2(1.78, 4.68);
  [-1, 1].forEach((dir) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.18, rLen, 0.14), scallopWhiteMat);
    beam.position.set(-0.22, 2.34, dir * 0.89);
    beam.rotation.x = -dir * rAng;
    gableGroup.add(beam);
  });

  // Upper Round Wooden Wagon-Wheel Window (`y = 3.22, z = 0`)
  const wheelGroup = new THREE.Group();
  wheelGroup.position.set(-0.14, 3.22, 0);
  const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.055, 8, 24), darkWalnutMat);
  wheelRim.rotation.y = Math.PI / 2;
  const wheelGlass = new THREE.Mesh(new THREE.CircleGeometry(0.39, 20), warmGlassMat);
  wheelGlass.rotation.y = -Math.PI / 2;
  wheelGroup.add(wheelRim, wheelGlass);
  for (let s = 0; s < 4; s++) {
    const spoke = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.78, 6), darkWalnutMat);
    spoke.rotation.x = (s * Math.PI) / 4;
    wheelGroup.add(spoke);
  }
  gableGroup.add(wheelGroup);

  // Red-Framed Glass Front Door (`z = -0.18, y = 0..1.72`) + Porch Roof Awning + Planter Box + Bunting
  const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.10, 1.76, 0.94), redPaintMat);
  doorFrame.position.set(-0.10, 0.88, -0.05);
  const doorGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.76, 1.54), warmGlassMat);
  doorGlass.rotation.y = -Math.PI / 2;
  doorGlass.position.set(-0.16, 0.88, -0.05);
  const porchAwning = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.10, 2.86), darkWalnutMat);
  porchAwning.position.set(-0.56, 2.02, 0);
  porchAwning.rotation.z = 0.12;
  // Flower planter box mounted on upper awning ledge (`step_35_shot_1.png`)
  const planter = new THREE.Mesh(createRoundedBoxGeo(0.26, 0.18, 0.88, 0.02, 1), darkWalnutMat);
  planter.position.set(-0.26, 2.26, 0);
  for (let f = -3; f <= 3; f++) {
    const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.08, 0), pineGreenMat);
    leaf.position.set(-0.26, 2.38, f * 0.11);
    const bloom = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 6, 6),
      new THREE.MeshStandardMaterial({ color: f % 2 === 0 ? 0xde4a4a : 0xf4cf6b })
    );
    bloom.position.set(-0.28, 2.45, f * 0.11);
    gableGroup.add(leaf, bloom);
  }
  // Triangular Bunting Flags under Porch Eave
  for (let b = 0; b < 7; b++) {
    const bz = -1.05 + b * 0.35;
    const flag = new THREE.Mesh(
      new THREE.ConeGeometry(0.085, 0.16, 3),
      b % 2 === 0 ? redPaintMat : scallopWhiteMat
    );
    flag.rotation.z = Math.PI;
    flag.rotation.y = Math.PI / 2;
    flag.position.set(-0.98, 1.84, bz);
    gableGroup.add(flag);
  }
  gableGroup.add(doorFrame, doorGlass, porchAwning, planter);

  // Exterior Porch Left Bench (`z = -0.98`) with Blue-Striped Cushion + Cream Teddy Bear Plushie (`clickable`)!
  const porchBench = new THREE.Group();
  porchBench.position.set(-0.62, 0.01, -0.96);
  const pbSeat = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.24, 0.72, 0.02, 1), oakMat);
  pbSeat.position.y = 0.12;
  const pbBack = new THREE.Mesh(createRoundedBoxGeo(0.08, 0.44, 0.72, 0.02, 1), oakMat);
  pbBack.position.set(0.19, 0.38, 0);
  const stripedCushion = new THREE.Mesh(
    createRoundedBoxGeo(0.40, 0.10, 0.64, 0.03, 1),
    new THREE.MeshStandardMaterial({ map: createBlueStripeTexture(), roughness: 0.75 })
  );
  stripedCushion.position.set(-0.01, 0.28, 0);
  porchBench.add(pbSeat, pbBack, stripedCushion);

  const bearGroup = new THREE.Group();
  bearGroup.position.set(-0.02, 0.34, 0.08);
  const bearCreamMat = new THREE.MeshStandardMaterial({ color: 0xf4ead6, roughness: 0.78 });
  const bBody = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), bearCreamMat);
  bBody.position.y = 0.11;
  const bHead = new THREE.Mesh(new THREE.SphereGeometry(0.105, 12, 10), bearCreamMat);
  bHead.position.y = 0.27;
  [-0.08, 0.08].forEach((ez) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), bearCreamMat);
    ear.position.set(0, 0.36, ez);
    bearGroup.add(ear);
  });
  const bSnout = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), darkWalnutMat);
  bSnout.scale.set(0.7, 0.6, 0.7);
  bSnout.position.set(-0.095, 0.26, 0);
  bearGroup.add(bBody, bHead, bSnout);
  tagInteractive(bearGroup, {
    type: 'porchBear',
    message: '🧸 门廊条纹小沙发上的奶油小熊正端着热咖啡等你回家呢！'
  });
  porchBench.add(bearGroup);
  gableGroup.add(porchBench);

  // Exterior Porch Right Slotted Fence + Stacked Firewood (`z = +0.96`)
  const fenceGroup = new THREE.Group();
  fenceGroup.position.set(-0.62, 0.01, 0.96);
  for (let p = -0.34; p <= 0.34; p += 0.17) {
    const picket = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.48, 0.07), oakMat);
    picket.position.set(-0.34, 0.24, p);
    fenceGroup.add(picket);
  }
  const rail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 0.78), oakMat);
  rail.position.set(-0.32, 0.34, 0);
  fenceGroup.add(rail);
  for (let row = 0; row < 3; row++) {
    for (let k = 0; k < 3 - row; k++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.36, 8), darkWalnutMat);
      log.rotation.z = Math.PI / 2;
      log.position.set(0, 0.06 + row * 0.105, -0.14 + (k + row * 0.5) * 0.13);
      fenceGroup.add(log);
    }
  }
  gableGroup.add(fenceGroup);

  // Flanking Tall Christmas Pine Silhouettes beside the Gable Porch (`step_35_shot_1.png`)
  [-1.78, 1.78].forEach((pz) => {
    const pine = new THREE.Group();
    pine.position.set(-0.38, 0.0, pz);
    for (let tier = 0; tier < 4; tier++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry(0.42 - tier * 0.07, 0.95, 8), pineGreenMat);
      cone.position.y = 0.65 + tier * 0.62;
      pine.add(cone);
    }
    gableGroup.add(pine);
  });

  // =========================================================================
  // 4. GROUND FLOOR (`一楼`): STRAWBERRY CAKE TABLE, PINK SOFA, LADDER, STOVE & RED FRIDGE
  // =========================================================================
  // 4A. Left Dining Table + 4 Yellow Scalloped Chairs + Strawberry Cake & Bottles
  const diningTable = new THREE.Group();
  diningTable.position.set(-1.35, 0, 0.68);
  const dtTop = new THREE.Mesh(createRoundedBoxGeo(1.02, 0.06, 0.68, 0.02, 1), oakMat);
  dtTop.position.y = 0.58;
  [-0.38, 0.38].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.56, 0.48), darkWalnutMat);
    leg.position.set(lx, 0.28, 0);
    diningTable.add(leg);
  });
  // Realistic Layered Strawberry Shortcake Slice on Gold-Rimmed White Porcelain Plate (`clickable`!)
  const cakeGroup = new THREE.Group();
  cakeGroup.position.set(-0.08, 0.615, 0.08);
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.11, 0.02, 24), new THREE.MeshPhysicalMaterial({ color: 0xfffaf6, roughness: 0.14, clearcoat: 0.85 }));
  const plateRim = new THREE.Mesh(new THREE.TorusGeometry(0.142, 0.006, 6, 24), new THREE.MeshStandardMaterial({ color: 0xdcb45c, metalness: 0.85, roughness: 0.25 }));
  plateRim.rotation.x = Math.PI / 2; plateRim.position.y = 0.011;
  const cakeSlice = buildLayeredShortcakeSliceMesh(1.05);
  cakeSlice.position.y = 0.012;
  cakeSlice.rotation.y = 0.45;
  cakeGroup.add(plate, plateRim, cakeSlice);
  tagInteractive(cakeGroup, {
    type: 'strawberryCake',
    message: '🍰 餐桌上放着你最爱吃的鲜奶油草莓蛋糕，旁边还冰着红酒与玫瑰花束！'
  });
  // Red Soda Bottle, Dark Wine Bottle & Red Rose Vase
  const redBottle = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.036, 0.26, 10), redPaintMat);
  redBottle.position.set(-0.26, 0.74, -0.10);
  const wineBottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.026, 0.038, 0.29, 10),
    new THREE.MeshStandardMaterial({ color: 0x1b3c25, roughness: 0.2 })
  );
  wineBottle.position.set(0.18, 0.75, -0.12);
  const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.12, 10), scallopWhiteMat);
  vase.position.set(0.28, 0.67, 0.12);
  for (let r = 0; r < 3; r++) {
    const rose = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), redPaintMat);
    rose.position.set(0.28 + (r - 1) * 0.03, 0.78 + (r === 1 ? 0.04 : 0), 0.12);
    diningTable.add(rose);
  }
  diningTable.add(dtTop, cakeGroup, redBottle, wineBottle, vase);
  cabinRoot.add(diningTable);

  // 4 Yellow Cutout Dining Chairs
  [
    [-1.98, 0.68, Math.PI / 2],
    [-0.72, 0.68, -Math.PI / 2],
    [-1.35, 1.15, Math.PI],
    [-1.35, 0.22, 0]
  ].forEach(([cx, cz, ry]) => {
    const ch = new THREE.Group();
    const seat = new THREE.Mesh(createRoundedBoxGeo(0.28, 0.04, 0.28, 0.01, 1), yellowChairMat);
    seat.position.y = 0.34;
    const legs = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.33, 0.24), yellowChairMat);
    legs.position.y = 0.165;
    const back = new THREE.Mesh(createRoundedBoxGeo(0.28, 0.42, 0.04, 0.02, 1), yellowChairMat);
    back.position.set(0, 0.56, -0.12);
    ch.add(seat, legs, back);
    ch.position.set(cx, 0, cz);
    ch.rotation.y = ry;
    cabinRoot.add(ch);
  });

  // 4B. Back-Left Recessed Cozy Living Nook: Pastel Pink Sofa (`粉色沙发`) + Sunflowers
  const sofaGroup = new THREE.Group();
  sofaGroup.position.set(-1.35, 0, -1.02);
  const sBase = new THREE.Mesh(createRoundedBoxGeo(1.38, 0.30, 0.68, 0.04, 1), pinkSofaMat);
  sBase.position.y = 0.15;
  const sBack = new THREE.Mesh(createRoundedBoxGeo(1.38, 0.48, 0.20, 0.05, 1), pinkSofaMat);
  sBack.position.set(0, 0.48, -0.24);
  [-0.64, 0.64].forEach((ax) => {
    const arm = new THREE.Mesh(createRoundedBoxGeo(0.18, 0.36, 0.64, 0.04, 1), pinkSofaMat);
    arm.position.set(ax, 0.36, 0);
    sofaGroup.add(arm);
  });
  const sunflowerCluster = new THREE.Group();
  sunflowerCluster.position.set(0.95, 0.45, -0.15);
  const sfPot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.16, 10), scallopWhiteMat);
  sfPot.position.y = -0.36;
  sunflowerCluster.add(sfPot);
  for (let i = 0; i < 4; i++) {
    const bloom = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.09, 0.03, 10),
      new THREE.MeshStandardMaterial({ color: 0xf6cf4c, emissive: 0xffc436, emissiveIntensity: 0.28 })
    );
    bloom.rotation.x = 0.9;
    bloom.position.set((i - 1.5) * 0.10, (i % 2) * 0.08, (i % 2) * 0.05);
    sunflowerCluster.add(bloom);
  }
  sofaGroup.add(sBase, sBack, sunflowerCluster);
  cabinRoot.add(sofaGroup);

  // 4C. Center-Right Open-Riser Oak Step Ladder rising to 2F Loft (`x = 0.56`)
  const ladderGroup = new THREE.Group();
  ladderGroup.position.set(0.58, 0, 0.38);
  const ladHeight = 2.38;
  const ladLean = -0.26;
  [-0.24, 0.24].forEach((rx) => {
    const railSide = new THREE.Mesh(new THREE.BoxGeometry(0.04, ladHeight, 0.09), oakMat);
    railSide.position.set(rx, 1.14, 0);
    railSide.rotation.x = ladLean;
    ladderGroup.add(railSide);
  });
  for (let st = 0; st < 7; st++) {
    const tread = new THREE.Mesh(createRoundedBoxGeo(0.48, 0.04, 0.16, 0.01, 1), oakMat);
    const frac = (st + 0.6) / 7;
    tread.position.set(0, frac * 2.15, (0.5 - frac) * 0.58);
    ladderGroup.add(tread);
  }
  cabinRoot.add(ladderGroup);

  // 4D. Back-Right Dark Hearth Stove with Animated Steaming White Kettle (`clickable`)
  const stoveGroup = new THREE.Group();
  stoveGroup.position.set(1.56, 0, -1.06);
  const stBody = new THREE.Mesh(createRoundedBoxGeo(0.82, 0.68, 0.58, 0.03, 1), darkWalnutMat);
  stBody.position.y = 0.34;
  const emberGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 0.24),
    new THREE.MeshBasicMaterial({ color: 0xff8a24 })
  );
  emberGlow.position.set(0, 0.32, 0.295);
  const kettleGroup = new THREE.Group();
  kettleGroup.position.set(-0.08, 0.69, 0);
  const kPot = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), scallopWhiteMat);
  kPot.scale.set(1, 0.78, 1);
  kPot.position.y = 0.09;
  const kHandle = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.016, 6, 14, Math.PI), brassMat);
  kHandle.position.y = 0.18;
  kettleGroup.add(kPot, kHandle);
  const steamPuffs = [];
  for (let s = 0; s < 3; s++) {
    const puff = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 8, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45 })
    );
    puff.position.set(0, 0.24 + s * 0.10, 0);
    kettleGroup.add(puff);
    steamPuffs.push(puff);
  }
  tagInteractive(kettleGroup, {
    type: 'stoveKettle',
    message: '🫖 炉灶上的白珐琅水壶冒着暖融融的热气，可以泡热红茶啦！'
  });
  stoveGroup.add(stBody, emberGlow, kettleGroup);
  cabinRoot.add(stoveGroup);

  // 4E. Front-Right Vintage Red Mini Refrigerator (`小冰箱`, clickable door animation!)
  const fridgeGroup = new THREE.Group();
  fridgeGroup.position.set(1.66, 0, 0.78);
  fridgeGroup.rotation.y = -0.42;
  const fridgeCabinet = new THREE.Mesh(createRoundedBoxGeo(0.62, 0.92, 0.56, 0.05, 2), redPaintMat);
  fridgeCabinet.position.y = 0.46;
  const fridgeDoorPivot = new THREE.Group();
  fridgeDoorPivot.position.set(-0.29, 0.46, 0.27);
  const doorSlab = new THREE.Mesh(createRoundedBoxGeo(0.58, 0.84, 0.05, 0.02, 1), redPaintMat);
  doorSlab.position.set(0.29, 0, 0);
  const floralInset = new THREE.Mesh(
    new THREE.PlaneGeometry(0.36, 0.36),
    new THREE.MeshStandardMaterial({ map: createFridgePanelTexture(), roughness: 0.4 })
  );
  floralInset.position.set(0.29, 0.12, 0.028);
  fridgeDoorPivot.add(doorSlab, floralInset);
  // Top Picture Frame, Green Bottle & Cup on Fridge + Brass Teapot on Floor
  const topArt = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.32, 0.04), darkWalnutMat);
  topArt.position.set(0.10, 1.08, -0.10);
  const greenBottle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.03, 0.045, 0.24, 10),
    new THREE.MeshStandardMaterial({ color: 0x3b7a48, roughness: 0.2 })
  );
  greenBottle.position.set(-0.14, 1.04, 0.06);
  const floorTeapot = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), brassMat);
  floorTeapot.position.set(-0.46, 0.12, 0.18);
  fridgeGroup.add(fridgeCabinet, fridgeDoorPivot, topArt, greenBottle, floorTeapot);
  tagInteractive(fridgeGroup, {
    type: 'redFridge',
    message: '🧊 咔嗒！复古红色小冰箱门打开了，里面藏着冰镇果酱与鲜奶油～'
  });
  cabinRoot.add(fridgeGroup);

  // =========================================================================
  // 5. SECOND-FLOOR LOFT (`二楼阁楼`): CHEVRON BED, EMBRACE SLEEP, OAR, RAILING & BUST
  // =========================================================================
  // Mezzanine Deck Floor (`y = 2.08`) leaving ladder well open around (x=0.35..0.85, z=-0.1..0.85)
  const loftFloorL = new THREE.Mesh(createRoundedBoxGeo(2.68, 0.12, 3.24, 0.02, 1), oakMat);
  loftFloorL.position.set(-0.98, 2.08, 0);
  const loftFloorR = new THREE.Mesh(createRoundedBoxGeo(1.48, 0.12, 3.24, 0.02, 1), oakMat);
  loftFloorR.position.set(1.52, 2.08, 0);
  const loftBridgeBack = new THREE.Mesh(createRoundedBoxGeo(0.76, 0.12, 1.45, 0.02, 1), oakMat);
  loftBridgeBack.position.set(0.56, 2.08, -0.88);
  cabinRoot.add(loftFloorL, loftFloorR, loftBridgeBack);

  // Loft Left Bed (`x = -1.25, y = 2.14`) with Chevron Trim, White Quilt, Pillows & Open Book
  const bedGroup = new THREE.Group();
  bedGroup.position.set(-1.32, 2.14, 0.10);
  const bedFrame = new THREE.Mesh(
    createRoundedBoxGeo(1.68, 0.28, 1.24, 0.02, 1),
    new THREE.MeshStandardMaterial({ map: createChevronBedTexture(), roughness: 0.72 })
  );
  bedFrame.position.y = 0.14;
  const quilt = new THREE.Mesh(createRoundedBoxGeo(1.58, 0.18, 1.16, 0.05, 2), scallopWhiteMat);
  quilt.position.set(0.02, 0.34, 0);
  [-0.28, 0.28].forEach((pz) => {
    const pillow = new THREE.Mesh(createRoundedBoxGeo(0.28, 0.14, 0.42, 0.04, 1), redPaintMat);
    pillow.position.set(-0.56, 0.46, pz);
    pillow.rotation.z = -0.25;
    bedGroup.add(pillow);
  });
  // Open Miniature Book sitting clearly on top of Quilt (`clickable`)
  const openBookGroup = new THREE.Group();
  openBookGroup.position.set(0.18, 0.495, 0.14);
  openBookGroup.rotation.y = 0.35;
  const bookCover = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.02, 0.24), darkWalnutMat);
  const pageL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.024, 0.21), scallopWhiteMat);
  pageL.position.set(-0.072, 0.015, 0);
  pageL.rotation.z = 0.14;
  const pageR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.024, 0.21), scallopWhiteMat);
  pageR.position.set(0.072, 0.015, 0);
  pageR.rotation.z = -0.14;
  openBookGroup.add(bookCover, pageL, pageR);
  tagInteractive(bedGroup, {
    type: 'loftBook',
    message: '📖 二楼阁楼柔软的小床上摊开着一本圣诞童话书，墙上写着「EMBRACE SLEEP」～'
  });
  bedGroup.add(bedFrame, quilt, openBookGroup);
  cabinRoot.add(bedGroup);

  // Loft Headboard `"EMBRACE SLEEP"` Framed Sign + Wooden Oar on Upper Sloped Wall
  const embraceSign = new THREE.Mesh(
    new THREE.PlaneGeometry(0.74, 0.56),
    new THREE.MeshBasicMaterial({ map: createEmbraceSleepSignTexture() })
  );
  embraceSign.rotation.y = Math.PI / 2;
  embraceSign.position.set(-2.22, 2.98, 0.05);
  const woodOar = new THREE.Group();
  woodOar.position.set(0.10, 3.65, -0.52);
  woodOar.rotation.x = 0.38;
  const oarShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.48, 8), oakMat);
  oarShaft.rotation.z = Math.PI / 2;
  const oarBlade = new THREE.Mesh(createRoundedBoxGeo(0.44, 0.16, 0.036, 0.02, 1), darkWalnutMat);
  oarBlade.position.x = -0.66;
  woodOar.add(oarShaft, oarBlade);
  cabinRoot.add(embraceSign, woodOar);

  // Loft Right Landing: Tree-Branch Cutout Wooden Railing + Classical White Bust Statue (`step_18.png`)
  const railGroup = new THREE.Group();
  railGroup.position.set(1.48, 2.14, 0.92);
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.06, 0.08), oakMat);
  topRail.position.y = 0.52;
  railGroup.add(topRail);
  [-0.65, 0.65].forEach((px) => {
    const endPost = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.56, 0.08), oakMat);
    endPost.position.set(px, 0.27, 0);
    railGroup.add(endPost);
  });
  for (let b = -2; b <= 2; b++) {
    const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.56, 6), oakMat);
    branch.position.set(b * 0.24, 0.26, 0);
    branch.rotation.z = b % 2 === 0 ? 0.24 : -0.24;
    railGroup.add(branch);
  }
  cabinRoot.add(railGroup);

  const bustGroup = new THREE.Group();
  bustGroup.position.set(0.95, 2.14, 0.08);
  const bustPed = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.14, 12), scallopWhiteMat);
  bustPed.position.y = 0.07;
  const bustTorso = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), scallopWhiteMat);
  bustTorso.scale.set(1.1, 0.85, 0.75);
  bustTorso.position.y = 0.24;
  const bustHead = new THREE.Mesh(new THREE.SphereGeometry(0.105, 12, 10), scallopWhiteMat);
  bustHead.position.y = 0.44;
  bustGroup.add(bustPed, bustTorso, bustHead);
  cabinRoot.add(bustGroup);

  // =========================================================================
  // 6. SPHERICAL ORBIT CAMERA PRESETS, DRAG, ZOOM & CLICKABLE PROPS
  // =========================================================================
  const CAMERA_PRESETS = {
    cutaway: { target: new THREE.Vector3(0, 2.05, 0), azim: 0.0, elev: 0.14, dist: 8.6 },
    ground: { target: new THREE.Vector3(-0.05, 1.05, 0.05), azim: 0.24, elev: 0.28, dist: 5.2 },
    loft: { target: new THREE.Vector3(-0.15, 3.05, -0.05), azim: -0.18, elev: 0.16, dist: 4.8 },
    porch: { target: new THREE.Vector3(-2.55, 1.75, 0.0), azim: -Math.PI / 2, elev: 0.12, dist: 5.8 }
  };

  let openFlag = false;
  let warmBright = true;
  let curAzim = 0;
  let curElev = 0.14;
  let curDist = 8.6;
  const curTarget = new THREE.Vector3(0, 2.05, 0);

  let tgtAzim = 0;
  let tgtElev = 0.14;
  let tgtDist = 8.6;
  const tgtLook = new THREE.Vector3(0, 2.05, 0);

  let dragOrbit = false;
  let ptrDownPos = { x: 0, y: 0 };
  let lastPtr = { x: 0, y: 0 };

  let fridgeOpenTimer = 0;
  let bearBounceTimer = 0;

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  function setPreset(key) {
    const p = CAMERA_PRESETS[key] || CAMERA_PRESETS.cutaway;
    tgtAzim = p.azim;
    tgtElev = p.elev;
    tgtDist = p.dist;
    tgtLook.copy(p.target);
    presetBtns.forEach((b) => b.classList.toggle('active', b.dataset.afView === key));
  }

  function updateLightsUi() {
    if (btnLights) {
      btnLights.textContent = warmBright ? '💡 暖灯：温馨全亮' : '🌙 暖灯：柔夜微光';
    }
  }

  function open() {
    if (openFlag) return;
    openFlag = true;
    document.body.classList.add('subworld-active');
    overlay.hidden = false;
    overlay.classList.add('is-open');
    setPreset('cutaway');
    curAzim = tgtAzim;
    curElev = tgtElev;
    curDist = tgtDist;
    curTarget.copy(tgtLook);
    updateLightsUi();
    resize();
    onPlayChime?.();
    onShowToast?.('⛺ 欢迎来到复古两层「圣诞三角木屋」！拖拽可 360° 观赏室内与门廊小熊，点蛋糕/红冰箱/白水壶可互动～', 5000);
  }

  function close() {
    if (!openFlag) return;
    openFlag = false;
    dragOrbit = false;
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    document.body.classList.remove('subworld-active');
  }

  function resize() {
    afCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    afCamera.updateProjectionMatrix();
  }

  function render(renderer, dt, elapsed) {
    if (!openFlag) return;
    const stepDt = Math.min(dt || 0.016, 0.05);

    // 1. Kettle gentle steam puffs
    steamPuffs.forEach((sp, idx) => {
      const cycle = (elapsed * 0.75 + idx * 0.33) % 1;
      sp.position.y = 0.24 + cycle * 0.34;
      sp.scale.setScalar(0.75 + cycle * 0.85);
      sp.material.opacity = Math.sin(cycle * Math.PI) * 0.5;
    });

    // 2. Interactive red fridge door + porch bear hop
    if (fridgeOpenTimer > 0) fridgeOpenTimer = Math.max(0, fridgeOpenTimer - stepDt);
    const targetDoorY = fridgeOpenTimer > 0 ? -1.45 : 0;
    fridgeDoorPivot.rotation.y = THREE.MathUtils.lerp(fridgeDoorPivot.rotation.y, targetDoorY, Math.min(1, stepDt * 9));

    if (bearBounceTimer > 0) {
      bearBounceTimer = Math.max(0, bearBounceTimer - stepDt);
      bearGroup.position.y = 0.34 + Math.abs(Math.sin(bearBounceTimer * Math.PI * 3)) * 0.14;
      bearGroup.rotation.z = Math.sin(bearBounceTimer * 18) * 0.14;
    } else {
      bearGroup.position.y = 0.34;
      bearGroup.rotation.z = 0;
    }

    // 3. Light mood smoothness
    const mult = warmBright ? 1.0 : 0.42;
    groundLed.intensity = THREE.MathUtils.lerp(groundLed.intensity, 4.6 * mult, Math.min(1, stepDt * 6));
    livingLed.intensity = THREE.MathUtils.lerp(livingLed.intensity, 2.8 * mult, Math.min(1, stepDt * 6));
    loftLed.intensity = THREE.MathUtils.lerp(loftLed.intensity, 3.2 * mult, Math.min(1, stepDt * 6));
    porchLed.intensity = THREE.MathUtils.lerp(porchLed.intensity, 2.6 * mult, Math.min(1, stepDt * 6));

    // 4. Slow winter night snow drift
    const arr = snowGeo.attributes.position.array;
    for (let i = 0; i < 260; i++) {
      arr[i * 3 + 1] -= stepDt * 0.45;
      if (arr[i * 3 + 1] < -2) arr[i * 3 + 1] = 10;
    }
    snowGeo.attributes.position.needsUpdate = true;

    // 5. Spherical Camera Orbit Interpolation
    curAzim = THREE.MathUtils.lerp(curAzim, tgtAzim, Math.min(1, stepDt * 8));
    curElev = THREE.MathUtils.lerp(curElev, tgtElev, Math.min(1, stepDt * 8));
    curDist = THREE.MathUtils.lerp(curDist, tgtDist, Math.min(1, stepDt * 8));
    curTarget.lerp(tgtLook, Math.min(1, stepDt * 8));

    const cosE = Math.cos(curElev);
    afCamera.position.set(
      curTarget.x + curDist * cosE * Math.sin(curAzim),
      curTarget.y + curDist * Math.sin(curElev),
      curTarget.z + curDist * cosE * Math.cos(curAzim)
    );
    afCamera.lookAt(curTarget);

    renderer.render(afScene, afCamera);
  }

  // Event Wiring
  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => setPreset(btn.dataset.afView));
  });
  btnLights?.addEventListener('click', () => {
    warmBright = !warmBright;
    updateLightsUi();
  });
  btnClose?.addEventListener('click', close);

  function onPointerDown(e) {
    if (!openFlag || e.target.closest('button, .af-top-bar, .af-hint-pill')) return;
    dragOrbit = true;
    ptrDownPos = { x: e.clientX, y: e.clientY };
    lastPtr = { x: e.clientX, y: e.clientY };
  }
  function onPointerMove(e) {
    if (!openFlag || !dragOrbit) return;
    const dx = e.clientX - lastPtr.x;
    const dy = e.clientY - lastPtr.y;
    lastPtr = { x: e.clientX, y: e.clientY };
    tgtAzim -= dx * 0.0065;
    tgtElev = THREE.MathUtils.clamp(tgtElev + dy * 0.0055, -0.22, 0.95);
  }
  function onPointerUp(e) {
    if (!openFlag) return;
    dragOrbit = false;
    if (e.target.closest('button, .af-top-bar, .af-hint-pill')) return;
    if (Math.hypot(e.clientX - ptrDownPos.x, e.clientY - ptrDownPos.y) > 8) return;

    const ndc = clientToNdc
      ? clientToNdc(e.clientX, e.clientY)
      : { x: (e.clientX / window.innerWidth) * 2 - 1, y: -(e.clientY / window.innerHeight) * 2 + 1 };
    pointerNdc.set(ndc.x, ndc.y);
    raycaster.setFromCamera(pointerNdc, afCamera);
    const hits = raycaster.intersectObjects([cakeGroup, kettleGroup, fridgeGroup, bedGroup, bearGroup], true);
    for (const h of hits) {
      const meta = h.object.userData?.interact;
      if (!meta) continue;
      onPlayChime?.();
      if (meta.type === 'redFridge') fridgeOpenTimer = 2.4;
      if (meta.type === 'porchBear') bearBounceTimer = 1.6;
      onShowToast?.(meta.message, 4200);
      break;
    }
  }
  function onWheel(e) {
    if (!openFlag) return;
    tgtDist = THREE.MathUtils.clamp(tgtDist + e.deltaY * 0.004, 3.0, 12.5);
  }
  function onKeyDown(e) {
    if (openFlag && e.key === 'Escape') close();
  }

  overlay.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  overlay.addEventListener('wheel', onWheel, { passive: true });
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
      overlay.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    }
  };
}
