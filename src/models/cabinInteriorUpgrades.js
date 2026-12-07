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
  // Procedural Woven Satin Texture + Fine Silk-Fold Bump Map (authentic anisotropic satin sheen!)
  const makeWovenSatinMaps = (baseHex, highlightHex, shadowHex) => {
    const sc = makeCanvas(512, 128);
    const sctx = sc.getContext('2d');
    const bc = makeCanvas(512, 128);
    const bctx = bc.getContext('2d');

    // Rich satin base with subtle edge-selvage darkening
    const g = sctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0.0, shadowHex);
    g.addColorStop(0.08, baseHex);
    g.addColorStop(0.45, highlightHex);
    g.addColorStop(0.58, baseHex);
    g.addColorStop(0.92, baseHex);
    g.addColorStop(1.0, shadowHex);
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 512, 128);

    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 512, 128);

    // Fine satin warp/weft thread shimmer + natural oblique gravity drape creases
    for (let y = 0; y < 128; y += 3) {
      sctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)';
      sctx.fillRect(0, y, 512, 1.5);
    }
    for (let i = 0; i < 9; i++) {
      const x0 = i * 62 - 20;
      const grad = sctx.createLinearGradient(x0, 0, x0 + 55, 128);
      grad.addColorStop(0.0, 'rgba(0,0,0,0.0)');
      grad.addColorStop(0.35, 'rgba(255,255,255,0.24)');
      grad.addColorStop(0.65, 'rgba(0,0,0,0.22)');
      grad.addColorStop(1.0, 'rgba(0,0,0,0.0)');
      sctx.fillStyle = grad;
      sctx.beginPath();
      sctx.moveTo(x0, 0);
      sctx.lineTo(x0 + 36, 0);
      sctx.lineTo(x0 + 78, 128);
      sctx.lineTo(x0 + 42, 128);
      sctx.closePath();
      sctx.fill();

      // Matching bump ridge for oblique cloth fold
      bctx.strokeStyle = 'rgba(225,225,225,0.45)';
      bctx.lineWidth = 7;
      bctx.beginPath();
      bctx.moveTo(x0 + 14, 0);
      bctx.lineTo(x0 + 56, 128);
      bctx.stroke();
    }

    const colorTex = new THREE.CanvasTexture(sc);
    colorTex.colorSpace = THREE.SRGBColorSpace;
    const bumpTex = new THREE.CanvasTexture(bc);
    return { colorTex, bumpTex };
  };

  const burgMaps = makeWovenSatinMaps('#6d0b18', '#b82438', '#36040a');
  const burgundySatin = new THREE.MeshPhysicalMaterial({
    map: burgMaps.colorTex,
    bumpMap: burgMaps.bumpTex,
    bumpScale: 0.008,
    roughness: 0.22,
    metalness: 0.12,
    clearcoat: 0.55,
    clearcoatRoughness: 0.26,
    sheen: 1.0,
    sheenColor: new THREE.Color(0xe0485c),
    sheenRoughness: 0.28,
    side: THREE.DoubleSide
  });

  const champMaps = makeWovenSatinMaps('#f0ddb3', '#fffcf2', '#bfa472');
  const champagneSatin = new THREE.MeshPhysicalMaterial({
    map: champMaps.colorTex,
    bumpMap: champMaps.bumpTex,
    bumpScale: 0.008,
    roughness: 0.20,
    metalness: 0.06,
    clearcoat: 0.50,
    clearcoatRoughness: 0.24,
    sheen: 1.0,
    sheenColor: new THREE.Color(0xfffdf5),
    sheenRoughness: 0.26,
    side: THREE.DoubleSide
  });

  // Physically Accurate Draped Satin Ribbon Geometry:
  // 1. Exact hyperbolic-cosine gravity catenary centerline: y(u) driven by uniform self-weight!
  // 2. TRUE CONSTANT RIBBON WIDTH offset along the curve's perpendicular normal (never banana-bloated!)
  // 3. Authentic 3D accordion pleat gathering at both top pins + natural slack lower-edge gravity tilt!
  const createSatinSwagGeometry = (x0, x1, topY, sagDepth, zBase, ribbonWidth) => {
    const segU = 40;
    const segV = 8;
    const positions = [];
    const uvs = [];
    const indices = [];

    // Exact catenary parameter k (controls natural gravity hang shape)
    const k = 2.6;
    const coshHalf = Math.cosh(k * 0.5);
    const catenaryY = (u) => {
      const drop = (coshHalf - Math.cosh(k * (u - 0.5))) / (coshHalf - 1);
      return topY - drop * sagDepth;
    };

    const span = x1 - x0;
    for (let i = 0; i <= segU; i++) {
      const u = i / segU;
      const cx = x0 + u * span;
      const cy = catenaryY(u);

      // Compute exact curve tangent (tx, ty) and perpendicular in-plane normal (nx, ny)
      const eps = 0.002;
      const dx = span * eps * 2;
      const dy = catenaryY(Math.min(1, u + eps)) - catenaryY(Math.max(0, u - eps));
      const tLen = Math.hypot(dx, dy) || 1;
      const tx = dx / tLen;
      const ty = dy / tLen;
      // Normal pointing downward-outward perpendicular to the ribbon tangent
      const nx = ty;
      const ny = -tx;

      // Natural gathering pinch ONLY right at the two pinned knots (accordion pleating in Z!)
      const edgeDist = Math.min(u, 1 - u);
      const gatherFactor = 1 - 0.62 * Math.exp(-edgeDist * 14);
      const effectiveHalfW = (ribbonWidth * 0.5) * gatherFactor;

      // Natural gravity slackness: bottom belly hangs slightly forward, ends pinned against valance
      const sagNorm = (topY - cy) / Math.max(0.001, sagDepth);

      for (let j = 0; j <= segV; j++) {
        const v = j / segV; // 0 = top taut edge, 1 = bottom gravity-draped edge
        const vn = (v - 0.5) * 2; // -1..+1

        // Accordion pleats near the pinned knots + gentle oblique gravity folds along the drape
        const pinPleat = Math.exp(-edgeDist * 11) * Math.sin(v * Math.PI * 3) * 0.016;
        const drapeFold = sagNorm * Math.sin((u * 4.5 + v * 0.85) * Math.PI) * 0.008;
        // Lower edge tilts slightly forward under gravity while upper edge stays taut!
        const gravityTiltZ = v * sagNorm * 0.024;

        const px = cx + nx * (vn * effectiveHalfW);
        const py = cy + ny * (vn * effectiveHalfW);
        const pz = zBase + sagNorm * 0.018 + gravityTiltZ + pinPleat + drapeFold;

        positions.push(px, py, pz);
        uvs.push(u, v);
      }
    }

    const row = segV + 1;
    for (let i = 0; i < segU; i++) {
      for (let j = 0; j < segV; j++) {
        const a = i * row + j;
        const b = (i + 1) * row + j;
        const c = (i + 1) * row + (j + 1);
        const d = i * row + (j + 1);
        indices.push(a, b, d, b, c, d);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  };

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

  // 3. Physically-Hanging Double Satin Ribbons (True Gravity Catenary + Constant Ribbon Width!)
  const swagSpan = width / swags;
  const peakXs = [];
  for (let i = 0; i < swags; i++) {
    const x0 = -width / 2 + i * swagSpan;
    const x1 = x0 + swagSpan;
    if (i > 0) peakXs.push(x0);

    // Upper Deep Burgundy Satin Ribbon (constant 0.056m real ribbon width hanging under gravity!)
    const redGeo = createSatinSwagGeometry(x0, x1, height - 0.22, 0.28, 0.148, 0.056);
    wall.add(new THREE.Mesh(redGeo, burgundySatin));

    // Lower Champagne-Ivory Satin Ribbon (hangs slightly slacker under gravity beneath burgundy!)
    const creamGeo = createSatinSwagGeometry(x0, x1, height - 0.27, 0.44, 0.136, 0.052);
    wall.add(new THREE.Mesh(creamGeo, champagneSatin));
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

/**
 * Builds the Image-2 French Ornate PU Relief Ceiling with Stepped Cornice & Recessed Warm Cove Light:
 *  - Stepped cream-beige perimeter cornice frames
 *  - Glowing warm indirect LED cove-light channel around all 4 inner edges
 *  - 1024x1024 procedural French Baroque/Rococo PU plaster relief texture + bump map
 *    (outer corner acanthus flourishes, inner scalloped Rococo scroll border, 8-point central medallion!)
 */
export function createFrenchOrnateCeiling(width = 5.04, depth = 4.04) {
  const ceil = new THREE.Group();

  // Procedural 1024x1024 French PU Relief Ceiling Texture & Bump Map
  const c = makeCanvas(1024, 1024);
  const ctx = c.getContext('2d');
  const cx = 512;
  const cy = 512;

  // Warm ivory-cream plaster field with subtle recessed cove edge glow
  const bgGrad = ctx.createRadialGradient(cx, cy, 80, cx, cy, 680);
  bgGrad.addColorStop(0, '#f4ede2');
  bgGrad.addColorStop(0.76, '#f0e7da');
  bgGrad.addColorStop(0.92, '#fbf1dc');
  bgGrad.addColorStop(1, '#fff6df');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1024, 1024);

  const drawReliefStroke = (drawFn, widthPx = 4) => {
    // Soft shadow offset for genuine 3D PU plaster relief depth
    ctx.save();
    ctx.translate(3, 3);
    ctx.strokeStyle = 'rgba(135, 118, 96, 0.36)';
    ctx.lineWidth = widthPx;
    drawFn();
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.strokeStyle = '#fcf8f1';
    ctx.lineWidth = widthPx * 0.85;
    drawFn();
    ctx.stroke();
    ctx.restore();
  };

  // Outer crisp rectangular PU molding frame (matching Image 2!)
  drawReliefStroke(() => {
    ctx.beginPath();
    ctx.rect(86, 86, 852, 852);
  }, 8);
  drawReliefStroke(() => {
    ctx.beginPath();
    ctx.rect(108, 108, 808, 808);
  }, 3.5);

  // Inner scalloped French Rococo scroll border dipping gracefully inward on all 4 sides!
  drawReliefStroke(() => {
    ctx.beginPath();
    ctx.moveTo(188, 188);
    // Top edge: twin sweeping Rococo curves meeting at center fleur-de-lis cartouche
    ctx.bezierCurveTo(280, 145, 380, 235, 512, 174);
    ctx.bezierCurveTo(644, 235, 744, 145, 836, 188);
    // Right edge
    ctx.bezierCurveTo(879, 280, 789, 380, 850, 512);
    ctx.bezierCurveTo(789, 644, 879, 744, 836, 836);
    // Bottom edge
    ctx.bezierCurveTo(744, 879, 644, 789, 512, 850);
    ctx.bezierCurveTo(380, 789, 280, 879, 188, 836);
    // Left edge
    ctx.bezierCurveTo(145, 744, 235, 644, 174, 512);
    ctx.bezierCurveTo(235, 380, 145, 280, 188, 188);
    ctx.closePath();
  }, 5);

  // Corner Baroque acanthus scroll flourishes (4 outer corners + 4 inner corner bouquets)
  const drawFlourish = (fx, fy, rot, scale = 1) => {
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(rot);
    ctx.scale(scale, scale);
    drawReliefStroke(() => {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(24, -18, 52, -12, 68, 8);
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-18, 24, -12, 52, 8, 68);
      ctx.moveTo(10, 10);
      ctx.bezierCurveTo(36, 12, 48, 36, 36, 52);
      ctx.moveTo(10, 10);
      ctx.bezierCurveTo(12, 36, 36, 48, 52, 36);
    }, 4.5);
    // Sculpted floral rosette buds
    [
      [18, 18, 10],
      [42, 16, 7],
      [16, 42, 7],
      [34, 34, 8]
    ].forEach(([bx, by, br]) => {
      ctx.fillStyle = 'rgba(138, 122, 100, 0.25)';
      ctx.beginPath();
      ctx.arc(bx + 2, by + 2, br, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fbf7ef';
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  };

  drawFlourish(92, 92, 0, 1.35);
  drawFlourish(932, 92, Math.PI / 2, 1.35);
  drawFlourish(932, 932, Math.PI, 1.35);
  drawFlourish(92, 932, -Math.PI / 2, 1.35);

  drawFlourish(172, 172, 0, 0.9);
  drawFlourish(852, 172, Math.PI / 2, 0.9);
  drawFlourish(852, 852, Math.PI, 0.9);
  drawFlourish(172, 852, -Math.PI / 2, 0.9);

  // Midpoint side cartouches
  [
    [512, 174, 0],
    [850, 512, Math.PI / 2],
    [512, 850, Math.PI],
    [174, 512, -Math.PI / 2]
  ].forEach(([mx, my, rot]) => {
    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(rot);
    drawReliefStroke(() => {
      ctx.beginPath();
      ctx.moveTo(-36, 6);
      ctx.quadraticCurveTo(0, -24, 36, 6);
      ctx.moveTo(-22, 12);
      ctx.quadraticCurveTo(0, -10, 22, 12);
    }, 3.8);
    ctx.restore();
  });

  // Exquisite 8-pointed Central Baroque Medallion Rosette (Image 2 centerpiece!)
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const isMajor = i % 2 === 0;
    const len = isMajor ? 168 : 138;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    drawReliefStroke(() => {
      ctx.beginPath();
      ctx.moveTo(24, 0);
      ctx.bezierCurveTo(64, -34, len * 0.72, -26, len, 0);
      ctx.bezierCurveTo(len * 0.72, 26, 64, 34, 24, 0);
      // Inner filigree vine & side curls
      ctx.moveTo(42, 0);
      ctx.lineTo(len - 18, 0);
      ctx.moveTo(len * 0.52, -16);
      ctx.quadraticCurveTo(len * 0.65, -38, len * 0.78, -22);
      ctx.moveTo(len * 0.52, 16);
      ctx.quadraticCurveTo(len * 0.65, 38, len * 0.78, 22);
    }, isMajor ? 4.2 : 3.2);
    ctx.restore();
  }

  // Concentric central carved rosette blossom
  drawReliefStroke(() => {
    ctx.beginPath();
    ctx.arc(cx, cy, 62, 0, Math.PI * 2);
  }, 4.5);
  drawReliefStroke(() => {
    ctx.beginPath();
    ctx.arc(cx, cy, 32, 0, Math.PI * 2);
  }, 3.5);
  ctx.fillStyle = '#fcf8f0';
  ctx.beginPath();
  ctx.arc(cx, cy, 16, 0, Math.PI * 2);
  ctx.fill();

  const ceilTex = new THREE.CanvasTexture(c);
  ceilTex.colorSpace = THREE.SRGBColorSpace;

  const moldingMat = new THREE.MeshStandardMaterial({ color: 0xe5ddd0, roughness: 0.58 });
  const innerMoldingMat = new THREE.MeshStandardMaterial({ color: 0xf0e9dc, roughness: 0.52 });
  const coveGlowMat = new THREE.MeshBasicMaterial({ color: 0xfff0cc });
  const panelMat = new THREE.MeshStandardMaterial({
    map: ceilTex,
    bumpMap: ceilTex,
    bumpScale: 0.022,
    roughness: 0.62
  });

  // Recessed central French relief ceiling panel
  const centerPanel = new THREE.Mesh(new THREE.PlaneGeometry(width - 0.52, depth - 0.52), panelMat);
  centerPanel.rotation.x = Math.PI / 2;
  centerPanel.position.y = 0.04;
  ceil.add(centerPanel);

  // Stepped perimeter cornice box beams (4 sides) framing the recessed tray
  const rimT = 0.28;
  const rimH = 0.14;
  const sideF = new THREE.Mesh(new THREE.BoxGeometry(width, rimH, rimT), moldingMat);
  sideF.position.set(0, -0.02, depth / 2 - rimT / 2);
  const sideB = sideF.clone();
  sideB.position.z = -(depth / 2 - rimT / 2);
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(rimT, rimH, depth - rimT * 2), moldingMat);
  sideL.position.set(-(width / 2 - rimT / 2), -0.02, 0);
  const sideR = sideL.clone();
  sideR.position.x = width / 2 - rimT / 2;
  ceil.add(sideF, sideB, sideL, sideR);

  // Inner stepped crown lip + warm glowing indirect LED cove-light strips (Image 2!)
  const iw = width - rimT * 2;
  const id = depth - rimT * 2;
  const stripF = new THREE.Mesh(new THREE.BoxGeometry(iw, 0.035, 0.03), coveGlowMat);
  stripF.position.set(0, 0.02, id / 2 - 0.02);
  const stripB = stripF.clone();
  stripB.position.z = -(id / 2 - 0.02);
  const stripL = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.035, id), coveGlowMat);
  stripL.position.set(-(iw / 2 - 0.02), 0.02, 0);
  const stripR = stripL.clone();
  stripR.position.x = iw / 2 - 0.02;
  ceil.add(stripF, stripB, stripL, stripR);

  // Subtle 3D stepped molding inner lip
  const lipF = new THREE.Mesh(new THREE.BoxGeometry(iw + 0.12, 0.05, 0.07), innerMoldingMat);
  lipF.position.set(0, -0.08, id / 2 + 0.02);
  const lipB = lipF.clone();
  lipB.position.z = -(id / 2 + 0.02);
  const lipL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, id + 0.12), innerMoldingMat);
  lipL.position.set(-(iw / 2 + 0.02), -0.08, 0);
  const lipR = lipL.clone();
  lipR.position.x = iw / 2 + 0.02;
  ceil.add(lipF, lipB, lipL, lipR);

  return ceil;
}

/**
 * Builds the Image-3 French W-Pattern Chevron Wood Parquet Floor Material:
 *  - Crisp 45° W-chevron planks with natural warm walnut/chestnut tone variation (distinct but balanced)
 *  - Fine dark bevel plank seams (clearly visible, never too wide)
 *  - Realistic longitudinal wood grain fibers + satin lacquer sheen + bump map
 */
export function createWChevronWoodMaterial() {
  const size = 512;
  const colCanvas = makeCanvas(size, size);
  const ctx = colCanvas.getContext('2d');
  const bumpCanvas = makeCanvas(size, size);
  const bctx = bumpCanvas.getContext('2d');

  ctx.fillStyle = '#3c2516';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#202020';
  bctx.fillRect(0, 0, size, size);

  // 4 chevron columns -> forms a crisp repeating "W" pattern across the tile!
  const cols = 4;
  const colW = size / cols; // 128px per half-chevron column
  const plankH = 42.6667; // 12 rows per tile for seamless vertical wrap
  const rows = 12;
  const tones = ['#694730', '#5a3b26', '#745036', '#533522', '#64422c', '#7b563b', '#5e3f29'];

  for (let c = 0; c < cols; c++) {
    const dir = c % 2 === 0 ? 1 : -1; // alternating slope forms clean W-pattern!
    const x0 = c * colW;
    const x1 = x0 + colW;
    const slope = colW * 0.72; // ~36-45 deg crisp French chevron angle

    for (let r = -2; r < rows + 2; r++) {
      const yBase = r * plankH;
      const yL = dir === 1 ? yBase : yBase + slope;
      const yR = dir === 1 ? yBase + slope : yBase;

      const tone = tones[Math.abs(c * 17 + r * 7 + (r % 3) * 5) % tones.length];

      // Draw plank polygon
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x0, yL);
      ctx.lineTo(x1, yR);
      ctx.lineTo(x1, yR + plankH);
      ctx.lineTo(x0, yL + plankH);
      ctx.closePath();
      ctx.fillStyle = tone;
      ctx.fill();
      ctx.clip();

      // Fine longitudinal wood grain streaks following the plank angle!
      for (let g = 0; g < 11; g++) {
        const off = (g / 11) * plankH;
        ctx.strokeStyle = g % 2 === 0 ? 'rgba(32, 18, 9, 0.16)' : 'rgba(220, 178, 132, 0.09)';
        ctx.lineWidth = 1.4 + (g % 3) * 0.6;
        ctx.beginPath();
        ctx.moveTo(x0 - 4, yL + off);
        ctx.lineTo(x1 + 4, yR + off);
        ctx.stroke();
      }
      ctx.restore();

      // Subtle hairline plank seam (visible without being overly wide!)
      ctx.strokeStyle = 'rgba(28, 16, 9, 0.72)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x0, yL);
      ctx.lineTo(x1, yR);
      ctx.lineTo(x1, yR + plankH);
      ctx.lineTo(x0, yL + plankH);
      ctx.closePath();
      ctx.stroke();

      // Matching bump map (bright plank face, recessed hairline bevel seam)
      bctx.fillStyle = '#cfcfcf';
      bctx.beginPath();
      bctx.moveTo(x0, yL);
      bctx.lineTo(x1, yR);
      bctx.lineTo(x1, yR + plankH);
      bctx.lineTo(x0, yL + plankH);
      bctx.closePath();
      bctx.fill();
      bctx.strokeStyle = '#383838';
      bctx.lineWidth = 2.2;
      bctx.stroke();
    }
  }

  const colTex = new THREE.CanvasTexture(colCanvas);
  colTex.colorSpace = THREE.SRGBColorSpace;
  colTex.wrapS = THREE.RepeatWrapping;
  colTex.wrapT = THREE.RepeatWrapping;
  colTex.repeat.set(3.2, 2.7);

  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.RepeatWrapping;
  bumpTex.repeat.set(3.2, 2.7);

  return new THREE.MeshStandardMaterial({
    map: colTex,
    bumpMap: bumpTex,
    bumpScale: 0.012,
    roughness: 0.36,
    metalness: 0.06
  });
}

/**
 * Builds the Image-4 Plush Minimalist White Christmas Round Rug:
 *  - Soft creamy-white micro-plush velour surface (with subtle plush pile bump & fabric sheen!)
 *  - Delicate outer botanical olive/sage holly-leaf & crimson-berry wreath ring
 *  - Sculpted deep burgundy velvet ribbon bow at the front-bottom edge
 *  - Delicate scattered blue-grey crystalline 6-pointed winter snowflakes
 *  - Crisp 3D deep burgundy stitched piping border around the entire circular edge
 */
export function createPlushChristmasRug(radius = 1.04) {
  const rugGroup = new THREE.Group();

  // 1024x1024 high-detail Christmas rug pattern + plush pile micro-noise bump
  const size = 1024;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const cx = 512;
  const cy = 512;

  // Warm creamy-white plush base
  const bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, 512);
  bg.addColorStop(0, '#fbf8f2');
  bg.addColorStop(0.85, '#f6f1e7');
  bg.addColorStop(1, '#ede5d7');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Subtle plush velour micro-texture stipple for cozy fuzzy feel
  for (let i = 0; i < 6500; i++) {
    const px = (i * 197 + (i % 23) * 31) % size;
    const py = (i * 353 + (i % 19) * 47) % size;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(185,172,154,0.09)';
    ctx.fillRect(px, py, 2.5, 2.5);
  }

  // Helper: delicate crystalline 6-pointed blue-grey winter snowflake (Image 4!)
  const drawSnowflake = (sx, sy, r, alpha = 0.72) => {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.strokeStyle = `rgba(116, 134, 148, ${alpha})`;
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.lineWidth = Math.max(1.8, r * 0.065);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.stroke();

      // Delicate V-branches along each spoke
      ctx.lineWidth = Math.max(1.2, r * 0.045);
      [0.42, 0.72].forEach((f) => {
        const bLen = r * (1 - f) * 0.55;
        ctx.beginPath();
        ctx.moveTo(0, -r * f);
        ctx.lineTo(-bLen * 0.72, -r * f - bLen * 0.65);
        ctx.moveTo(0, -r * f);
        ctx.lineTo(bLen * 0.72, -r * f - bLen * 0.65);
        ctx.stroke();
      });
    }
    ctx.restore();
  };

  // Hero central snowflake + gracefully scattered smaller snowflakes (matching Image 4!)
  drawSnowflake(cx, cy - 10, 82, 0.76);
  [
    [cx - 175, cy - 125, 42],
    [cx + 155, cy - 155, 38],
    [cx - 140, cy + 120, 52],
    [cx + 180, cy + 95, 50],
    [cx - 20, cy - 220, 32],
    [cx + 18, cy + 200, 34],
    [cx - 245, cy + 15, 34],
    [cx + 250, cy - 20, 32],
    [cx - 95, cy - 235, 28],
    [cx + 115, cy + 215, 28]
  ].forEach(([sx, sy, sr]) => drawSnowflake(sx, sy, sr, 0.68));

  // Outer botanical watercolor holly & eucalyptus wreath ring (leaves + crimson berries!)
  const wreathR = 428;
  const segments = 40;
  for (let i = 0; i < segments; i++) {
    // Leave clean gap at bottom-center (angle ~ PI/2) for the burgundy velvet ribbon bow!
    const a = (i / segments) * Math.PI * 2;
    const distToBottom = Math.abs(Math.atan2(Math.sin(a - Math.PI / 2), Math.cos(a - Math.PI / 2)));
    if (distToBottom < 0.22) continue;

    const wx = cx + Math.cos(a) * wreathR;
    const wy = cy + Math.sin(a) * wreathR;
    const tangent = a + Math.PI / 2;

    ctx.save();
    ctx.translate(wx, wy);
    ctx.rotate(tangent);

    // Delicate dark-olive vine stem
    ctx.strokeStyle = '#4c5e3a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-28, 0);
    ctx.quadraticCurveTo(0, 4, 28, 0);
    ctx.stroke();

    // Layered watercolor sage & forest-green leaves fanning out left & right of stem
    [
      [-14, -18, 22, 7.5, -0.55, '#466138'],
      [8, -22, 24, 8, -0.35, '#607d4c'],
      [-10, 18, 22, 7.5, 0.55, '#3b5330'],
      [12, 20, 20, 7, 0.42, '#6f8c58'],
      [0, -8, 16, 5.5, -0.2, '#537041']
    ].forEach(([lx, ly, rx, ry, rot, col]) => {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(rot);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Tiny crimson winter berries tucked into the wreath
    if (i % 2 === 0) {
      [
        [-6, -28, 5.5],
        [4, -32, 4.8],
        [14, 24, 5.2]
      ].forEach(([bx, by, br]) => {
        ctx.fillStyle = '#8f1724';
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,210,210,0.55)';
        ctx.beginPath();
        ctx.arc(bx - 1.5, by - 1.5, br * 0.35, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    ctx.restore();
  }

  // Deep Burgundy Velvet Ribbon Bow tied cleanly at the bottom-center of the wreath (Image 4!)
  const bowX = cx;
  const bowY = cy + wreathR - 6;
  ctx.save();
  ctx.translate(bowX, bowY);
  // Flowing ribbon tails
  ctx.fillStyle = '#5c0e18';
  ctx.beginPath();
  ctx.moveTo(-10, 6);
  ctx.quadraticCurveTo(-36, 48, -50, 78);
  ctx.lineTo(-26, 70);
  ctx.quadraticCurveTo(-14, 42, -2, 12);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(10, 6);
  ctx.quadraticCurveTo(36, 48, 52, 78);
  ctx.lineTo(28, 70);
  ctx.quadraticCurveTo(14, 42, 2, 12);
  ctx.closePath();
  ctx.fill();

  // Left & Right plump velvet bow loops
  const drawBowLoop = (sign) => {
    const grad = ctx.createRadialGradient(sign * 34, -8, 6, sign * 42, -4, 58);
    grad.addColorStop(0, '#961a2a');
    grad.addColorStop(0.65, '#680f1b');
    grad.addColorStop(1, '#3d070e');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(sign * 42, -46, sign * 96, -24, sign * 84, 14);
    ctx.bezierCurveTo(sign * 74, 40, sign * 30, 26, 0, 8);
    ctx.closePath();
    ctx.fill();
  };
  drawBowLoop(-1);
  drawBowLoop(1);

  // Center velvet knot
  ctx.fillStyle = '#4e0a13';
  ctx.beginPath();
  ctx.ellipse(0, 4, 16, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Outer burgundy stitched edge ring on texture
  ctx.strokeStyle = '#751320';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(cx, cy, 502, 0, Math.PI * 2);
  ctx.stroke();

  const rugTex = new THREE.CanvasTexture(c);
  rugTex.colorSpace = THREE.SRGBColorSpace;

  // Fine plush velour bump map for soft fluffy tactile feel
  const bumpC = makeCanvas(256, 256);
  const bctx = bumpC.getContext('2d');
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 9000; i++) {
    const px = (i * 73 + (i % 17) * 19) % 256;
    const py = (i * 139 + (i % 29) * 11) % 256;
    bctx.fillStyle = i % 2 === 0 ? '#a8a8a8' : '#585858';
    bctx.fillRect(px, py, 2, 2);
  }
  const plushBumpTex = new THREE.CanvasTexture(bumpC);
  plushBumpTex.wrapS = THREE.RepeatWrapping;
  plushBumpTex.wrapT = THREE.RepeatWrapping;
  plushBumpTex.repeat.set(5, 5);

  const plushTopMat = new THREE.MeshPhysicalMaterial({
    map: rugTex,
    bumpMap: plushBumpTex,
    bumpScale: 0.015,
    roughness: 0.94,
    metalness: 0.0,
    sheen: 0.85,
    sheenColor: new THREE.Color(0xfffdf8),
    sheenRoughness: 0.85
  });
  const pipingMat = new THREE.MeshStandardMaterial({
    color: 0x7a1421,
    roughness: 0.82
  });

  // Soft slightly-domed plush circular rug disc
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius * 1.008, 0.022, 48),
    [pipingMat, plushTopMat, pipingMat]
  );
  disc.position.y = 0.011;
  disc.receiveShadow = true;

  // Crisp 3D deep-burgundy stitched piping rim encircling the rug!
  const pipingRim = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.014, 10, 56), pipingMat);
  pipingRim.rotation.x = Math.PI / 2;
  pipingRim.position.y = 0.013;

  rugGroup.add(disc, pipingRim);

  tagInteractive(rugGroup, {
    type: 'cabinFeature',
    label: '❄️ 白色简约毛绒圣诞圆地毯：冬青浆果花环、酒红丝绒蝴蝶结与细雪印花，柔软温馨！'
  });

  return rugGroup;
}
