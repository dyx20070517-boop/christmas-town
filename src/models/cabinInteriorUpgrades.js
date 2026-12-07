import * as THREE from 'three';
import { tagInteractive } from './helpers.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

/**
 * Procedural 512x512 Carved Whitewashed Lotus-Mandala Relief Texture (Image 3 tabletop & base!).
 */
function createCarvedMandalaTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  const cx = 256;
  const cy = 256;

  // Soft warm antique-whitewashed wood base
  const bg = ctx.createRadialGradient(cx, cy, 12, cx, cy, 256);
  bg.addColorStop(0, '#f3eee4');
  bg.addColorStop(0.7, '#e6dfd1');
  bg.addColorStop(1, '#d4c9b5');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Outer carved lotus petal ring (20 layered pointed botanical petals)
  const drawPetalRing = (count, rInner, rOuter, widthAng, fill, stroke) => {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(rInner, 0);
      ctx.quadraticCurveTo((rInner + rOuter) * 0.52, -widthAng * rOuter, rOuter, 0);
      ctx.quadraticCurveTo((rInner + rOuter) * 0.52, widthAng * rOuter, rInner, 0);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Delicate central petal vein + relief highlight
      ctx.beginPath();
      ctx.moveTo(rInner + 6, 0);
      ctx.lineTo(rOuter - 8, 0);
      ctx.strokeStyle = 'rgba(135, 118, 96, 0.35)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    }
  };

  // Recessed shadow ring
  ctx.strokeStyle = 'rgba(120, 104, 82, 0.38)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, 236, 0, Math.PI * 2);
  ctx.stroke();

  // Outer large lotus petals
  drawPetalRing(20, 138, 232, 0.145, '#f4efe6', '#a89a82');
  // Mid layered scalloped petals (offset half step)
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.PI / 20);
  ctx.translate(-cx, -cy);
  drawPetalRing(20, 110, 178, 0.12, '#ebe4d6', '#9b8d75');
  ctx.restore();

  // Carved beaded mandala border circle
  ctx.strokeStyle = '#9e8f77';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 112, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    ctx.fillStyle = '#f8f5ee';
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * 102, cy + Math.sin(a) * 102, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#9c8e78';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }

  // Inner rosette petals
  drawPetalRing(14, 34, 92, 0.17, '#f7f3eb', '#a3947c');
  drawPetalRing(10, 14, 52, 0.22, '#efe8da', '#96876f');

  // Center flower medallion
  ctx.fillStyle = '#f9f6ef';
  ctx.beginPath();
  ctx.arc(cx, cy, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#9b8c74';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Procedural spiral-fluted warm natural oak texture for the turned wooden pedestal leg (Image 3).
 */
function createSpiralWoodTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#cfb089';
  ctx.fillRect(0, 0, 256, 256);

  for (let i = -8; i < 16; i++) {
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(138, 98, 58, 0.28)' : 'rgba(255, 244, 224, 0.24)';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(i * 24, 0);
    ctx.lineTo(i * 24 + 90, 256);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/**
 * Procedural Dusty-Blue & Cream Vertical Striped Pleated Shade Texture (Image 4!).
 */
function createStripedLampShadeTexture() {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');
  const stripes = 36;
  const sw = 512 / stripes;

  for (let i = 0; i < stripes; i++) {
    const isBlue = i % 2 === 0;
    const grad = ctx.createLinearGradient(i * sw, 0, (i + 1) * sw, 0);
    if (isBlue) {
      grad.addColorStop(0, '#44607d');
      grad.addColorStop(0.5, '#6281a0');
      grad.addColorStop(1, '#3e5975');
    } else {
      grad.addColorStop(0, '#e6dac2');
      grad.addColorStop(0.5, '#fcf5e6');
      grad.addColorStop(1, '#e1d3b9');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(i * sw, 0, sw + 0.5, 256);
  }

  // Subtle warm inner-glow vertical vignette (warmer near bottom bulb)
  const glow = ctx.createLinearGradient(0, 0, 0, 256);
  glow.addColorStop(0, 'rgba(30, 42, 58, 0.14)');
  glow.addColorStop(0.65, 'rgba(255, 232, 185, 0.10)');
  glow.addColorStop(1, 'rgba(255, 215, 140, 0.18)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 256);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

/**
 * Procedural Blue-and-Cream French Toile-de-Jouy Floral Ruffle Trim Texture (Image 4 bottom skirt!).
 */
function createToileFloralTrimTexture() {
  const c = makeCanvas(512, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f5eedc';
  ctx.fillRect(0, 0, 512, 128);

  // Delicate vintage dusty-blue botanical sprigs & blossoms
  for (let i = 0; i < 16; i++) {
    const bx = i * 32 + 16;
    const by = 58 + (i % 2 === 0 ? -6 : 8);
    ctx.strokeStyle = '#486888';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(bx - 12, by + 26);
    ctx.quadraticCurveTo(bx - 2, by, bx + 10, by - 24);
    ctx.stroke();

    // Blue toile leaves & flowers
    ctx.fillStyle = '#4c6d8e';
    [
      [-7, 10, 6, 3, -0.5],
      [6, 4, 6, 3, 0.6],
      [-5, -10, 5, 3, -0.7],
      [8, -14, 5, 3, 0.4]
    ].forEach(([dx, dy, rx, ry, rot]) => {
      ctx.save();
      ctx.translate(bx + dx, by + dy);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    ctx.fillStyle = '#365474';
    ctx.beginPath();
    ctx.arc(bx + 2, by - 4, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fine lace border along the bottom edge
  ctx.strokeStyle = '#d4cbb8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 122);
  ctx.lineTo(512, 122);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

/**
 * Helper to create a glowing 5-pointed star or 4-pointed diamond sparkle mesh (Image 2!).
 */
function makeGlowingWallStar(pointsCount, rOuter, rInner, mat) {
  const shape = new THREE.Shape();
  for (let i = 0; i < pointsCount * 2; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = (i / (pointsCount * 2)) * Math.PI * 2 + Math.PI / 2;
    if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.024,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.012,
    bevelSegments: 2
  });
  geo.center();
  return new THREE.Mesh(geo, mat);
}

/**
 * Builds an Image-1 & Image-2 French Striped Curtain Wall:
 *  - Dusty slate-blue & creamy ivory-white vertical pleated stripes
 *  - Overlapping scalloped dusty-blue fabric valance across the top
 *  - Double glossy burgundy-wine & champagne-cream draped satin swags
 *  - Glowing 5-pointed golden stars at every swag peak + scattered 4-pointed diamond stars on the stripes!
 */
export function createStripedValanceWall({
  width = 4.9,
  height = 2.86,
  swags = 4,
  haloTexture = null,
  includePointLight = false,
  starExcludeRange = null
}) {
  const wall = new THREE.Group();
  const starMaterials = [];
  const starHalos = [];
  const wallLights = [];

  const dustyBlueFabric = new THREE.MeshStandardMaterial({ color: 0x5c7c9c, roughness: 0.84 });
  const creamStripeFabric = new THREE.MeshStandardMaterial({ color: 0xf4efe2, roughness: 0.86 });
  const valanceBlueMat = new THREE.MeshStandardMaterial({ color: 0x62809d, roughness: 0.82 });
  const burgundySatin = new THREE.MeshStandardMaterial({
    color: 0x7a0f1c,
    roughness: 0.28,
    metalness: 0.16
  });
  const champagneSatin = new THREE.MeshStandardMaterial({
    color: 0xf8ecd2,
    roughness: 0.26,
    metalness: 0.12
  });

  // 1. Alternating Dusty-Blue & Cream Vertical Pleated Stripes (Image 1!)
  const stripeCount = Math.max(12, Math.round(width * 5.2));
  const stripeW = width / stripeCount;
  const pleatGeo = new THREE.CylinderGeometry(stripeW * 0.54, stripeW * 0.54, height, 10);
  for (let i = 0; i < stripeCount; i++) {
    const sx = -width / 2 + (i + 0.5) * stripeW;
    const pleat = new THREE.Mesh(pleatGeo, i % 2 === 0 ? dustyBlueFabric : creamStripeFabric);
    pleat.scale.set(1, 1, 0.36);
    pleat.position.set(sx, height / 2, 0);
    wall.add(pleat);
  }

  // 2. Top Dusty-Blue Scalloped Valance (Image 1 upper lappets!)
  const valanceTopY = height - 0.34;
  const valanceHeader = new THREE.Mesh(new THREE.BoxGeometry(width + 0.04, 0.68, 0.12), valanceBlueMat);
  valanceHeader.position.set(0, valanceTopY, 0.06);
  wall.add(valanceHeader);

  const scallopCount = swags * 2;
  const scallopSpan = width / scallopCount;
  const scallopGeo = new THREE.CylinderGeometry(scallopSpan * 0.58, scallopSpan * 0.58, 0.075, 16);
  for (let i = 0; i < scallopCount; i++) {
    const cx = -width / 2 + (i + 0.5) * scallopSpan;
    const lappet = new THREE.Mesh(scallopGeo, valanceBlueMat);
    lappet.rotation.x = Math.PI / 2;
    lappet.scale.set(1.02, 1, 0.72);
    lappet.position.set(cx, height - 0.68, 0.095 + (i % 2) * 0.012);
    wall.add(lappet);
  }

  // 3. Double Draped Burgundy & Champagne Satin Swag Ribbons (Image 1!)
  const swagSpan = width / swags;
  const peakXs = [];
  for (let i = 0; i < swags; i++) {
    const x0 = -width / 2 + i * swagSpan;
    const xMid = x0 + swagSpan * 0.5;
    const x1 = x0 + swagSpan;
    if (i > 0) peakXs.push(x0);

    // Upper Burgundy Wine-Red Satin Swag
    const redCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x0, height - 0.24, 0.15),
      new THREE.Vector3(xMid, height - 0.54, 0.185),
      new THREE.Vector3(x1, height - 0.24, 0.15)
    ]);
    const redSwag = new THREE.Mesh(new THREE.TubeGeometry(redCurve, 18, 0.046, 8, false), burgundySatin);
    redSwag.scale.set(1, 1, 0.55);
    wall.add(redSwag);

    // Lower Champagne-Cream Satin Swag (draped gracefully underneath!)
    const creamCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(x0, height - 0.30, 0.145),
      new THREE.Vector3(xMid, height - 0.67, 0.175),
      new THREE.Vector3(x1, height - 0.30, 0.145)
    ]);
    const creamSwag = new THREE.Mesh(new THREE.TubeGeometry(creamCurve, 18, 0.042, 8, false), champagneSatin);
    creamSwag.scale.set(1, 1, 0.55);
    wall.add(creamSwag);
  }

  // Helper to attach a glowing star + radial halo (respecting optional exclude range, e.g. behind fireplace)
  const addLitStar = (x, y, z, pts, rOuter, rInner, phase) => {
    if (starExcludeRange && x >= starExcludeRange[0] && x <= starExcludeRange[1]) return;
    const mat = new THREE.MeshStandardMaterial({
      color: 0xfff8dc,
      emissive: 0xffd568,
      emissiveIntensity: 2.0,
      roughness: 0.25
    });
    const mesh = makeGlowingWallStar(pts, rOuter, rInner, mat);
    mesh.position.set(x, y, z);
    wall.add(mesh);
    starMaterials.push({ mat, phase });

    if (haloTexture) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTexture,
          color: 0xffe291,
          transparent: true,
          opacity: 0.72,
          depthWrite: false
        })
      );
      sp.scale.set(rOuter * 5.2, rOuter * 5.2, 1);
      sp.position.set(x, y, z + 0.03);
      wall.add(sp);
      starHalos.push({ sprite: sp, baseScale: rOuter * 5.2, phase });
    }
  };

  // 4. Image-2 Star Layout:
  //    (a) Glowing 5-pointed golden stars perched right on every pinched ribbon peak!
  peakXs.forEach((px, idx) => {
    // Pinched satin rosette behind the 5-pointed star
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), burgundySatin);
    knot.scale.set(1.15, 0.85, 0.6);
    knot.position.set(px, height - 0.24, 0.16);
    wall.add(knot);
    addLitStar(px, height - 0.22, 0.21, 5, 0.145, 0.062, idx * 1.3);
  });

  //    (b) Scattered 4-pointed glowing diamond stars across the blue/cream striped wall below (Image 2 rhythm!)
  const tilePattern = [
    [-0.36, 0.56, 0.115],
    [-0.08, 0.34, 0.145],
    [0.24, 0.52, 0.115],
    [0.39, 0.24, 0.105]
  ];
  const repeats = Math.max(1, Math.round(width / 2.4));
  const repeatW = width / repeats;
  for (let r = 0; r < repeats; r++) {
    const centerX = -width / 2 + (r + 0.5) * repeatW;
    tilePattern.forEach(([nx, ny, rad], idx) => {
      const sx = centerX + nx * repeatW;
      const sy = ny * (height - 0.85) + 0.22;
      addLitStar(sx, sy, 0.12, 4, rad, rad * 0.28, (r * 4 + idx) * 0.95);
    });
  }

  if (includePointLight) {
    const warmStarPt = new THREE.PointLight(0xffdf94, 2.8, 7.5, 1.4);
    warmStarPt.position.set(0, height * 0.62, 0.65);
    wall.add(warmStarPt);
    wallLights.push({ light: warmStarPt, phase: 0.6 });
  }

  return { group: wall, starMaterials, starHalos, wallLights };
}

/**
 * Builds the Image-3 Carved Lotus-Mandala Round Wooden Side Table:
 *  - Natural honey-oak circular rim + clear protective glass pane
 *  - Whitewashed carved lotus-mandala relief tabletop
 *  - Lathe-turned spiral-fluted solid-wood pedestal leg
 *  - Matching carved floral medallion circular base
 */
export function createCarvedMandalaSideTable() {
  const table = new THREE.Group();
  const mandalaTex = createCarvedMandalaTexture();
  const spiralWoodTex = createSpiralWoodTexture();

  const oakMat = new THREE.MeshStandardMaterial({
    color: 0xcba67c,
    roughness: 0.56,
    metalness: 0.05
  });
  const spiralOakMat = new THREE.MeshStandardMaterial({
    map: spiralWoodTex,
    roughness: 0.58,
    metalness: 0.04
  });
  const carvedTopMat = new THREE.MeshStandardMaterial({
    map: mandalaTex,
    bumpMap: mandalaTex,
    bumpScale: 0.025,
    roughness: 0.68
  });
  const glassTopMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.06,
    metalness: 0.05,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.2
  });

  const tableH = 0.62;
  const topR = 0.34;

  // 1. Carved lotus-mandala round base
  const baseDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.23, 0.045, 28), [
    oakMat,
    carvedTopMat,
    oakMat
  ]);
  baseDisc.position.y = 0.0225;
  baseDisc.castShadow = true;
  baseDisc.receiveShadow = true;
  const baseRim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.016, 10, 28), oakMat);
  baseRim.rotation.x = Math.PI / 2;
  baseRim.position.y = 0.036;
  table.add(baseDisc, baseRim);

  // 2. Lathe-turned spiral-fluted baluster pedestal leg (Image 3 silhouette!)
  const legPts = [
    new THREE.Vector2(0.068, 0.04),
    new THREE.Vector2(0.064, 0.11),
    new THREE.Vector2(0.046, 0.16),
    new THREE.Vector2(0.055, 0.18),
    new THREE.Vector2(0.042, 0.21),
    new THREE.Vector2(0.072, 0.31), // plump spiral-fluted baluster belly
    new THREE.Vector2(0.074, 0.36),
    new THREE.Vector2(0.044, 0.44),
    new THREE.Vector2(0.056, 0.47),
    new THREE.Vector2(0.038, 0.51),
    new THREE.Vector2(0.054, 0.57)
  ];
  const leg = new THREE.Mesh(new THREE.LatheGeometry(legPts, 24), spiralOakMat);
  leg.castShadow = true;
  table.add(leg);

  // 3. Round Tabletop: carved lotus mandala + honey-oak molded rim + subtle clear glass top
  const topUnder = new THREE.Mesh(new THREE.CylinderGeometry(topR, topR * 0.96, 0.042, 32), oakMat);
  topUnder.position.y = tableH - 0.021;
  topUnder.castShadow = true;

  const carvedInset = new THREE.Mesh(new THREE.CylinderGeometry(topR - 0.026, topR - 0.026, 0.012, 32), [
    oakMat,
    carvedTopMat,
    oakMat
  ]);
  carvedInset.position.y = tableH + 0.002;
  carvedInset.receiveShadow = true;

  const rimRing = new THREE.Mesh(new THREE.TorusGeometry(topR - 0.014, 0.022, 12, 36), oakMat);
  rimRing.rotation.x = Math.PI / 2;
  rimRing.position.y = tableH + 0.004;

  const glassPane = new THREE.Mesh(new THREE.CylinderGeometry(topR - 0.024, topR - 0.024, 0.006, 32), glassTopMat);
  glassPane.position.y = tableH + 0.014;

  table.add(topUnder, carvedInset, rimRing, glassPane);

  tagInteractive(table, {
    type: 'cabinFeature',
    label: '🪵 法式浮雕莲花圆边几：白洗木雕曼陀罗花纹桌面配螺旋车木立柱，精致复古！'
  });

  return { group: table, topY: tableH + 0.017 };
}

/**
 * Builds the Image-4 Vintage French Striped Dome Table Lamp:
 *  - Stepped antique brass base & slender brass stem
 *  - Fluted clear-glass baluster vase body with visible inner brass rod
 *  - Pleated dusty-blue & cream vertical striped dome shade glowing warmly
 *  - Scalloped blue-and-cream Toile-de-Jouy floral ruffled lower skirt
 *  - Antique brass urn finial + twin beaded brass pull-chains with ball drops
 */
export function createVintageStripedDomeLamp(haloTexture = null) {
  const lamp = new THREE.Group();
  const stripeTex = createStripedLampShadeTexture();
  const toileTex = createToileFloralTrimTexture();

  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd4ae52,
    roughness: 0.24,
    metalness: 0.86
  });
  const flutedGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xeef5f8,
    roughness: 0.08,
    metalness: 0.06,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.46
  });
  const shadeMat = new THREE.MeshStandardMaterial({
    map: stripeTex,
    emissive: 0xffd280,
    emissiveMap: stripeTex,
    emissiveIntensity: 0.68,
    roughness: 0.72,
    side: THREE.DoubleSide
  });
  const toileMat = new THREE.MeshStandardMaterial({
    map: toileTex,
    emissive: 0xffd691,
    emissiveMap: toileTex,
    emissiveIntensity: 0.42,
    roughness: 0.78,
    side: THREE.DoubleSide
  });

  // 1. Ornate stepped antique brass base (LatheGeometry!)
  const basePts = [
    new THREE.Vector2(0.098, 0.0),
    new THREE.Vector2(0.102, 0.016),
    new THREE.Vector2(0.082, 0.032),
    new THREE.Vector2(0.068, 0.052),
    new THREE.Vector2(0.036, 0.072),
    new THREE.Vector2(0.022, 0.095),
    new THREE.Vector2(0.018, 0.145),
    new THREE.Vector2(0.034, 0.16)
  ];
  const brassBase = new THREE.Mesh(new THREE.LatheGeometry(basePts, 24), brassMat);
  brassBase.castShadow = true;
  lamp.add(brassBase);

  // Central inner brass rod visible right through the clear fluted glass vase!
  const innerRod = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.26, 8), brassMat);
  innerRod.position.y = 0.28;
  lamp.add(innerRod);

  // 2. Fluted clear-glass baluster vase body (Image 4 silhouette!)
  const glassPts = [
    new THREE.Vector2(0.03, 0.155),
    new THREE.Vector2(0.062, 0.18),
    new THREE.Vector2(0.068, 0.23),
    new THREE.Vector2(0.088, 0.29),
    new THREE.Vector2(0.084, 0.335),
    new THREE.Vector2(0.044, 0.37),
    new THREE.Vector2(0.022, 0.405)
  ];
  const glassBody = new THREE.Mesh(new THREE.LatheGeometry(glassPts, 24), flutedGlassMat);
  lamp.add(glassBody);

  // 14 subtle vertical glass flute ribs around the baluster vase for authentic cut-glass sparkle
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.CapsuleGeometry(0.006, 0.15, 4, 6), flutedGlassMat);
    rib.position.set(Math.cos(a) * 0.078, 0.275, Math.sin(a) * 0.078);
    lamp.add(rib);
  }

  // Upper brass neck collar
  const neckCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.024, 0.03, 14), brassMat);
  neckCollar.position.y = 0.415;
  lamp.add(neckCollar);

  // 3. Pleated Dusty-Blue & Cream Striped Dome Shade (Image 4!)
  const shadeR = 0.255;
  const shadeBaseY = 0.42;
  const domeGeo = new THREE.SphereGeometry(shadeR, 36, 18, 0, Math.PI * 2, 0, Math.PI * 0.52);
  const dome = new THREE.Mesh(domeGeo, shadeMat);
  dome.scale.set(1, 0.86, 1);
  dome.position.y = shadeBaseY;
  dome.castShadow = true;
  lamp.add(dome);

  // 4. Scalloped Toile-de-Jouy Floral Ruffled Skirt along bottom rim of the shade (Image 4!)
  const skirtBand = new THREE.Mesh(
    new THREE.CylinderGeometry(shadeR * 1.005, shadeR * 1.05, 0.056, 36, 1, true),
    toileMat
  );
  skirtBand.position.y = shadeBaseY - 0.022;
  lamp.add(skirtBand);

  // 22 sculpted scalloped ruffle lappets circling the shade hem
  const lappetGeo = new THREE.CircleGeometry(0.038, 12);
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const flap = new THREE.Mesh(lappetGeo, toileMat);
    flap.position.set(Math.cos(a) * (shadeR * 1.035), shadeBaseY - 0.05, Math.sin(a) * (shadeR * 1.035));
    flap.rotation.y = Math.PI / 2 - a;
    flap.rotation.x = -0.18;
    lamp.add(flap);
  }

  // 5. Antique Brass Crown Cap & Sculpted Urn Finial at top of shade
  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.048, 0.018, 18), brassMat);
  topCap.position.y = shadeBaseY + shadeR * 0.86 + 0.004;
  const finialStem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.014, 0.055, 10), brassMat);
  finialStem.position.y = shadeBaseY + shadeR * 0.86 + 0.038;
  const finialOrb = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 8), brassMat);
  finialOrb.position.y = shadeBaseY + shadeR * 0.86 + 0.055;
  const finialTip = new THREE.Mesh(new THREE.ConeGeometry(0.009, 0.028, 8), brassMat);
  finialTip.position.y = shadeBaseY + shadeR * 0.86 + 0.08;
  lamp.add(topCap, finialStem, finialOrb, finialTip);

  // 6. Twin Delicate Brass Pull-Chains with hanging brass balls (Image 4!)
  [-0.125, 0.125].forEach((px) => {
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.0028, 0.0028, 0.14, 6), brassMat);
    chain.position.set(px, shadeBaseY - 0.095, 0.02);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), brassMat);
    ball.position.set(px, shadeBaseY - 0.168, 0.02);
    lamp.add(chain, ball);
  });

  // Warm inner glowing bulb + cozy tabletop light
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.038, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xfff3cc })
  );
  bulb.position.y = shadeBaseY + 0.06;
  lamp.add(bulb);

  const lampLight = new THREE.PointLight(0xffd68c, 3.2, 5.5, 1.5);
  lampLight.position.set(0, shadeBaseY - 0.02, 0.05);
  lamp.add(lampLight);

  if (haloTexture) {
    const glowSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTexture,
        color: 0xffde95,
        transparent: true,
        opacity: 0.48,
        depthWrite: false
      })
    );
    glowSprite.scale.set(0.85, 0.85, 1);
    glowSprite.position.set(0, shadeBaseY + 0.02, 0.05);
    lamp.add(glowSprite);
  }

  tagInteractive(lamp, {
    type: 'cabinFeature',
    label: '🛋️ 法式复古条纹穹顶台灯：雾蓝奶油褶皱灯罩、约依印花波浪花边、竖棱玻璃瓶身与双黄铜拉链！'
  });

  return { group: lamp, lampLight };
}

/**
 * Builds the French White Carved Victorian Fireplace matching the user's photo:
 *  - Tall white overmantel chimney-breast with raised French rectangular frame molding & corner scrolls
 *  - Lush evergreen Christmas wreath with crimson velvet bow, red berries & tiny warm lights
 *  - Carved white classical mantel surround with central cartouche & floral pilaster rosettes
 *  - Cascading evergreen pine & red berry mantel garland draped across the shelf & down both sides
 *  - 4 antique brass candlesticks (2 left, 2 right) with glowing white taper candles
 *  - Matte-black cast-iron surround & arched Victorian hood + iron grate + glowing logs & dancing flames
 *  - 2 chunky ivory pillar candles on the right side of the black hearth slate
 */
export function createFrenchWhiteFireplace(haloTexture = null) {
  const fp = new THREE.Group();

  const whitePlasterMat = new THREE.MeshStandardMaterial({ color: 0xf7f5f0, roughness: 0.52 });
  const trimPlasterMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42 });
  const castIronMat = new THREE.MeshStandardMaterial({ color: 0x1d1d21, roughness: 0.56, metalness: 0.45 });
  const slateHearthMat = new THREE.MeshStandardMaterial({ color: 0x222328, roughness: 0.48, metalness: 0.15 });
  const firebackMat = new THREE.MeshStandardMaterial({ color: 0x110d0c, roughness: 0.96 });
  const pineMat = new THREE.MeshStandardMaterial({ color: 0x234c2b, roughness: 0.88 });
  const pineLightMat = new THREE.MeshStandardMaterial({ color: 0x33663a, roughness: 0.86 });
  const berryRedMat = new THREE.MeshStandardMaterial({ color: 0xb81826, roughness: 0.36 });
  const velvetBowMat = new THREE.MeshStandardMaterial({ color: 0x9e1120, roughness: 0.65 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xc9a148, metalness: 0.84, roughness: 0.26 });
  const candleWaxMat = new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.45 });
  const logBarkMat = new THREE.MeshStandardMaterial({ color: 0x3a2417, roughness: 0.92 });
  const emberMat = new THREE.MeshStandardMaterial({
    color: 0xff5a18,
    emissive: 0xff4500,
    emissiveIntensity: 2.0,
    roughness: 0.8
  });

  // 1. Black slate hearth base slab (flush on floor y = 0..0.045)
  const hearthSlate = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.045, 0.62), slateHearthMat);
  hearthSlate.position.set(0, 0.0225, 0.18);
  hearthSlate.receiveShadow = true;
  fp.add(hearthSlate);

  // 2. Tall White Chimney-Breast Overmantel Panel (ONLY above the firebox y = 0.96..2.82
  //    plus left/right piers, so the arched firebox below is genuinely HOLLOW & RECESSED!)
  const upperChimneyBreast = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.86, 0.32), whitePlasterMat);
  upperChimneyBreast.position.set(0, 1.89, -0.02);
  fp.add(upperChimneyBreast);
  [-0.59, 0.59].forEach((px) => {
    const sidePier = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.96, 0.32), whitePlasterMat);
    sidePier.position.set(px, 0.48, -0.02);
    fp.add(sidePier);
  });

  // Raised rectangular French molding frame on the upper overmantel (y = 1.42..2.62)
  const frameTop = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.04, 0.03), trimPlasterMat);
  frameTop.position.set(0, 2.62, 0.155);
  const frameBot = frameTop.clone();
  frameBot.position.y = 1.42;
  const frameLeft = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.24, 0.03), trimPlasterMat);
  frameLeft.position.set(-0.56, 2.02, 0.155);
  const frameRight = frameLeft.clone();
  frameRight.position.x = 0.56;
  fp.add(frameTop, frameBot, frameLeft, frameRight);

  // Corner carved plaster scroll medallions inside top corners of overmantel frame
  [-0.49, 0.49].forEach((cx) => {
    const cornerOrn = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 1), trimPlasterMat);
    cornerOrn.scale.set(1.2, 1.2, 0.35);
    cornerOrn.position.set(cx, 2.55, 0.16);
    fp.add(cornerOrn);
  });

  // 3. Lush Evergreen Christmas Wreath + Crimson Velvet Bow centered on overmantel!
  const wreath = new THREE.Group();
  wreath.position.set(0, 2.08, 0.185);
  const wreathBase = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.055, 10, 24), pineMat);
  wreath.add(wreathBase);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const sprig = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.052, 0),
      i % 2 === 0 ? pineMat : pineLightMat
    );
    sprig.scale.set(1.2, 0.85, 0.7);
    sprig.position.set(Math.cos(a) * 0.24, Math.sin(a) * 0.24, 0.035);
    wreath.add(sprig);
    if (i % 3 === 0) {
      const berry = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), berryRedMat);
      berry.position.set(Math.cos(a + 0.15) * 0.23, Math.sin(a + 0.15) * 0.23, 0.068);
      wreath.add(berry);
    }
  }
  [-0.065, 0.065].forEach((bx) => {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.022, 6, 12), velvetBowMat);
    loop.position.set(bx, 0.24, 0.075);
    loop.rotation.z = bx > 0 ? -0.35 : 0.35;
    wreath.add(loop);
  });
  const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.034, 8, 8), velvetBowMat);
  bowKnot.position.set(0, 0.23, 0.085);
  [-0.032, 0.032].forEach((tx) => {
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.14, 0.015), velvetBowMat);
    tail.position.set(tx, 0.15, 0.072);
    tail.rotation.z = tx > 0 ? 0.22 : -0.22;
    wreath.add(tail);
  });
  wreath.add(bowKnot);
  fp.add(wreath);

  // 4. White Carved Classical Fireplace Surround (Pilasters, Frieze, Relief Cartouche, Mantel Shelf)
  [-0.58, 0.58].forEach((px) => {
    const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.12, 0.24), whitePlasterMat);
    pilaster.position.set(px, 0.605, 0.18);
    const pilBase = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.28), trimPlasterMat);
    pilBase.position.set(px, 0.115, 0.18);
    const rosette = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.032, 12), trimPlasterMat);
    rosette.rotation.x = Math.PI / 2;
    rosette.position.set(px, 1.0, 0.305);
    fp.add(pilaster, pilBase, rosette);
  });

  const frieze = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.24, 0.24), whitePlasterMat);
  frieze.position.set(0, 1.08, 0.18);
  const cartouche = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), trimPlasterMat);
  cartouche.scale.set(2.1, 0.85, 0.28);
  cartouche.position.set(0, 1.08, 0.305);
  const mantelShelf = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.075, 0.34), trimPlasterMat);
  mantelShelf.position.set(0, 1.235, 0.21);
  fp.add(frieze, cartouche, mantelShelf);

  // 5. Lush Evergreen Pine & Red Berry Mantel Garland cascading down BOTH sides!
  for (let i = 0; i < 15; i++) {
    const gx = -0.74 + (i / 14) * 1.48;
    const tuft = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.072, 0),
      i % 2 === 0 ? pineMat : pineLightMat
    );
    tuft.scale.set(1.25, 0.88, 0.95);
    tuft.position.set(gx, 1.31 + Math.sin(i * 1.4) * 0.015, 0.28);
    fp.add(tuft);
    if (i % 3 === 1) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), berryRedMat);
      b.position.set(gx + 0.02, 1.33, 0.345);
      fp.add(b);
    }
  }
  [-0.78, 0.78].forEach((sx) => {
    for (let k = 0; k < 5; k++) {
      const drop = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.062 - k * 0.006, 0),
        k % 2 === 0 ? pineMat : pineLightMat
      );
      drop.position.set(sx + (sx > 0 ? 0.02 : -0.02), 1.24 - k * 0.09, 0.28);
      fp.add(drop);
    }
  });

  // 6. Four Antique Brass Candlesticks with Glowing Taper Candles on the Mantel (2 left, 2 right!)
  const flames = [];
  const addCandle = (x, y, z, baseH, waxH, waxR, isBrass) => {
    const cGroup = new THREE.Group();
    cGroup.position.set(x, y, z);
    if (isBrass) {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.048, baseH * 0.32, 12), brassMat);
      foot.position.y = baseH * 0.16;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, baseH * 0.56, 10), brassMat);
      stem.position.y = baseH * 0.58;
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.016, baseH * 0.16, 12), brassMat);
      cup.position.y = baseH * 0.92;
      cGroup.add(foot, stem, cup);
    }
    const wax = new THREE.Mesh(new THREE.CylinderGeometry(waxR, waxR, waxH, 12), candleWaxMat);
    wax.position.y = baseH + waxH / 2;
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(waxR * 0.65, 0.058, 8),
      new THREE.MeshBasicMaterial({ color: 0xffe485 })
    );
    flame.position.y = baseH + waxH + 0.03;
    cGroup.add(wax, flame);
    flames.push({ mesh: flame, baseScaleY: 1, phase: x * 5.2 + z * 3.1 });

    if (haloTexture) {
      const ch = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTexture,
          color: 0xffda82,
          transparent: true,
          opacity: 0.5,
          depthWrite: false
        })
      );
      ch.scale.set(0.26, 0.26, 1);
      ch.position.y = baseH + waxH + 0.035;
      cGroup.add(ch);
    }
    fp.add(cGroup);
  };

  addCandle(-0.62, 1.275, 0.22, 0.19, 0.14, 0.02, true);
  addCandle(-0.48, 1.275, 0.24, 0.14, 0.12, 0.018, true);
  addCandle(0.46, 1.275, 0.24, 0.15, 0.13, 0.019, true);
  addCandle(0.62, 1.275, 0.22, 0.2, 0.15, 0.02, true);

  // Two chunky ivory pillar candles resting cleanly on the right side of the black hearth slate
  addCandle(0.56, 0.045, 0.36, 0, 0.19, 0.048, false);
  addCandle(0.7, 0.045, 0.3, 0, 0.26, 0.052, false);

  // 7. TRUE HOLLOW RECESSED ARCHED CAST-IRON FIREBOX (Zero blocking rectangle!)
  //    Build a real matte-black cast-iron surround plate WITH AN ARCHED HOLE CUT OUT,
  //    plus deep dark interior back & side walls behind the open cavity!
  const surroundShape = new THREE.Shape();
  surroundShape.moveTo(-0.47, 0.045);
  surroundShape.lineTo(0.47, 0.045);
  surroundShape.lineTo(0.47, 0.98);
  surroundShape.lineTo(-0.47, 0.98);
  surroundShape.closePath();

  const archHole = new THREE.Path();
  archHole.moveTo(-0.31, 0.045);
  archHole.lineTo(-0.31, 0.54);
  archHole.absarc(0, 0.54, 0.31, Math.PI, 0, true);
  archHole.lineTo(0.31, 0.045);
  archHole.closePath();
  surroundShape.holes.push(archHole);

  const castIronSurround = new THREE.Mesh(
    new THREE.ExtrudeGeometry(surroundShape, { depth: 0.06, bevelEnabled: false }),
    castIronMat
  );
  castIronSurround.position.set(0, 0, 0.17);
  fp.add(castIronSurround);

  // Sculpted cast-iron arch rim & Victorian crest framing the real open arch!
  const archFrame = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.036, 10, 26, Math.PI),
    castIronMat
  );
  archFrame.position.set(0, 0.54, 0.23);
  const archCrest = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), castIronMat);
  archCrest.scale.set(1.25, 0.92, 0.55);
  archCrest.position.set(0, 0.87, 0.245);
  fp.add(archFrame, archCrest);

  // Deep recessed interior firebox cavity walls (z = -0.14..+0.17) behind the open arch!
  const cavityBack = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.92, 0.04), firebackMat);
  cavityBack.position.set(0, 0.5, -0.14);
  const cavityLeft = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.92, 0.34), firebackMat);
  cavityLeft.position.set(-0.34, 0.5, 0.02);
  const cavityRight = cavityLeft.clone();
  cavityRight.position.x = 0.34;
  const cavityTop = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.04, 0.34), firebackMat);
  cavityTop.position.set(0, 0.94, 0.02);
  fp.add(cavityBack, cavityLeft, cavityRight, cavityTop);

  // Iron grate basket, glowing ember bed, charred logs & layered flames SITTING DEEP INSIDE THE RECESS (z = 0.02..0.12)!
  const grateFront = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.21, 0.11, 14, 1, true, -Math.PI / 2, Math.PI),
    castIronMat
  );
  grateFront.position.set(0, 0.13, 0.12);
  const emberBed = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), emberMat);
  emberBed.scale.set(1.18, 0.34, 0.72);
  emberBed.position.set(0, 0.12, 0.05);
  const log1 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.044, 0.34, 8), logBarkMat);
  log1.rotation.set(0.12, 0.25, Math.PI / 2 + 0.18);
  log1.position.set(-0.02, 0.18, 0.05);
  const log2 = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.32, 8), logBarkMat);
  log2.rotation.set(-0.1, -0.3, Math.PI / 2 - 0.24);
  log2.position.set(0.04, 0.21, 0.04);
  fp.add(grateFront, emberBed, log1, log2);

  [
    { x: -0.1, h: 0.28, c: 0xff6212 },
    { x: 0, h: 0.42, c: 0xffb830 },
    { x: 0.1, h: 0.26, c: 0xff7a1f },
    { x: -0.04, h: 0.33, c: 0xffd75e }
  ].forEach((f, idx) => {
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.08, f.h, 8),
      new THREE.MeshStandardMaterial({
        color: f.c,
        emissive: f.c,
        emissiveIntensity: 2.35,
        transparent: true,
        opacity: 0.92
      })
    );
    flame.position.set(f.x, 0.27, 0.05);
    fp.add(flame);
    flames.push({ mesh: flame, baseScaleY: 1, phase: idx * 1.9 });
  });

  const fireLight = new THREE.PointLight(0xff8e36, 3.8, 7.8, 1.45);
  fireLight.position.set(0, 0.48, 0.38);
  fp.add(fireLight);

  tagInteractive(fp, {
    type: 'cabinFeature',
    label: '🔥 法式白色雕花圣诞壁炉：常青红果花环、四支黄铜烛台、拱形黑铁炉膛与噼啪暖火！'
  });

  return { group: fp, flames, fireLight };
}
