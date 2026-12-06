import * as THREE from 'three';
import { createCandyStripeTexture, createSparklingSnowTexture } from '../textures.js';
import { createFairyPineTree, mergeStaticMeshes, tagInteractive } from './helpers.js';
import { createGabriadzeClockTower } from './gabriadzeClockTower.js';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function createMasonryTexture(baseHex, mortarHex, rows = 12, cols = 6) {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = mortarHex;
  ctx.fillRect(0, 0, 256, 256);
  const rh = 256 / rows;
  const cw = 256 / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      ctx.fillStyle = baseHex;
      ctx.fillRect(col * cw + off + 2, r * rh + 2, cw - 4, rh - 4);
      const v = ((r * 13 + col * 7) % 5) * 0.045;
      ctx.fillStyle = `rgba(0,0,0,${v})`;
      ctx.fillRect(col * cw + off + 2, r * rh + 2, cw - 4, rh - 4);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(col * cw + off + 2, r * rh + 2, cw - 4, 3);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createClapboardTexture(baseHex, lineHex) {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    ctx.fillStyle = lineHex;
    ctx.fillRect(0, y, 256, 3);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fillRect(0, y + 3, 256, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShingleTexture(baseHex, lineHex) {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  const rows = 10;
  const cols = 8;
  const rh = 256 / rows;
  const cw = 256 / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      ctx.fillStyle = `rgba(0,0,0,${((r * 5 + col * 3) % 4) * 0.05})`;
      ctx.fillRect(col * cw + off + 1, r * rh + 1, cw - 2, rh - 2);
      ctx.strokeStyle = lineHex;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(col * cw + off + 1, r * rh + 1, cw - 2, rh - 2);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// 5 distinct glowing interior window artworks so NO two neighboring houses look copy-pasted!
function createRichWindowTexture(variant = 'curtain') {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 160);
  g.addColorStop(0, '#fffde6');
  g.addColorStop(0.52, '#ffd978');
  g.addColorStop(1, '#e68c2e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  if (variant === 'curtain') {
    // Cozy draped side curtains & glowing Christmas candle silhouette
    ctx.fillStyle = 'rgba(138, 36, 42, 0.55)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(84, 0);
    ctx.quadraticCurveTo(44, 120, 22, 256);
    ctx.lineTo(0, 256);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(256, 0);
    ctx.lineTo(172, 0);
    ctx.quadraticCurveTo(212, 120, 234, 256);
    ctx.lineTo(256, 256);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fff5d0';
    ctx.fillRect(118, 170, 20, 68);
  } else if (variant === 'bakery') {
    // Warm pastry shelves & tiered Christmas cakes inside shop window!
    ctx.fillStyle = '#5c3118';
    ctx.fillRect(12, 130, 232, 10);
    ctx.fillRect(12, 210, 232, 12);
    [54, 128, 202].forEach((cx) => {
      ctx.fillStyle = '#c94c38';
      ctx.fillRect(cx - 22, 102, 44, 28);
      ctx.fillStyle = '#fff5e4';
      ctx.fillRect(cx - 24, 96, 48, 9);
      ctx.fillStyle = '#8c4420';
      ctx.beginPath();
      ctx.arc(cx, 190, 22, Math.PI, 0);
      ctx.fill();
    });
  } else if (variant === 'wreath') {
    ctx.strokeStyle = '#1d693a';
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.arc(128, 128, 56, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#cf2430';
    ctx.beginPath();
    ctx.arc(128, 74, 16, 0, Math.PI * 2);
    ctx.fill();
  } else if (variant === 'tree') {
    ctx.fillStyle = 'rgba(34, 96, 54, 0.72)';
    ctx.beginPath();
    ctx.moveTo(128, 42);
    ctx.lineTo(66, 224);
    ctx.lineTo(190, 224);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffe56b';
    [
      [128, 52], [112, 118], [146, 132], [96, 182], [156, 190]
    ].forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, 8, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (variant === 'toys') {
    // Warm glowing toyshop display with stacked gift boxes & rocking horse silhouette
    ctx.fillStyle = '#b52832';
    ctx.fillRect(34, 162, 54, 58);
    ctx.fillStyle = '#26694a';
    ctx.fillRect(102, 146, 56, 74);
    ctx.fillStyle = '#38629c';
    ctx.fillRect(172, 168, 48, 52);
    ctx.fillStyle = '#ffd564';
    ctx.fillRect(58, 162, 8, 58);
    ctx.fillRect(126, 146, 8, 74);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createClockFaceTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff9e6';
  ctx.beginPath();
  ctx.arc(128, 128, 118, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c49032';
  ctx.lineWidth = 14;
  ctx.stroke();
  ctx.fillStyle = '#2b2016';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.beginPath();
    ctx.arc(128 + Math.cos(a) * 90, 128 + Math.sin(a) * 90, i % 3 === 0 ? 7 : 4, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Handcrafted, High-Detail ("堆料拉满") 2-Row European Christmas Village:
 * - EXACT edge-to-edge arc placement: ZERO overlapping, ZERO merging between ANY buildings!
 * - FRONT ROW (Image 2): ALL 8 distinct townhouses connected continuously shoulder-to-shoulder!
 * - REAR ROW (Image 3): ALL 8 distinct elevated townhouses + Left Stone Clock Tower +
 *   Right Round Stone Lantern Watchtower connected cleanly shoulder-to-shoulder on the snow slope!
 */
export function createEuropeanStreetArc(haloTexture) {
  const group = new THREE.Group();
  const animatedRefs = { clockMinuteHand: null, clockHourHand: null };

  // Shared high-craft materials
  const snowTex = createSparklingSnowTexture();
  const snowMat = new THREE.MeshStandardMaterial({ map: snowTex, color: 0xf4f9ff, roughness: 0.48, metalness: 0.06 });
  const icicleMat = new THREE.MeshStandardMaterial({
    color: 0xdff2ff,
    emissive: 0x6ba6d9,
    emissiveIntensity: 0.25,
    roughness: 0.12,
    metalness: 0.2,
    transparent: true,
    opacity: 0.78
  });
  const creamTrimMat = new THREE.MeshStandardMaterial({ color: 0xfff4e2, roughness: 0.65 });
  const darkOakMat = new THREE.MeshStandardMaterial({ color: 0x422414, roughness: 0.82 });
  const warmOakMat = new THREE.MeshStandardMaterial({ color: 0x6b3b20, roughness: 0.78 });
  const stoneQuoinMat = new THREE.MeshStandardMaterial({ color: 0xc2b6a4, roughness: 0.86 });
  const cotswoldStoneMat = new THREE.MeshStandardMaterial({
    map: createMasonryTexture('#9c8c78', '#5e5346', 14, 6),
    roughness: 0.88
  });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x1b202e, metalness: 0.72, roughness: 0.34 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd564, metalness: 0.8, roughness: 0.22 });
  const hollyMat = new THREE.MeshStandardMaterial({ color: 0x1a6336, roughness: 0.78 });
  const crimsonMat = new THREE.MeshStandardMaterial({ color: 0xc4222c, roughness: 0.45 });
  const redAwningMat = new THREE.MeshStandardMaterial({
    map: createCandyStripeTexture('#a8202a', '#fff6e8'),
    roughness: 0.65
  });
  const greenAwningMat = new THREE.MeshStandardMaterial({
    map: createCandyStripeTexture('#1d5c42', '#fff6e8'),
    roughness: 0.65
  });
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xfff2ba,
    emissive: 0xffc64a,
    emissiveIntensity: 2.2
  });

  // 5 distinct glowing interior window materials!
  const winMats = {};
  ['curtain', 'bakery', 'wreath', 'tree', 'toys'].forEach((k) => {
    const tex = createRichWindowTexture(k);
    winMats[k] = new THREE.MeshStandardMaterial({
      map: tex,
      emissive: 0xffc458,
      emissiveMap: tex,
      emissiveIntensity: 0.92,
      roughness: 0.2
    });
  });

  // =========================================================================
  // HIGH-DETAIL 3D ARCHITECTURAL DETAIL HELPERS ("堆料" COMPONENTS!)
  // =========================================================================

  // 1. Real 3D Framed Window (rectangular OR arched top, 3D mullions, stone sill, optional shutters & flower box!)
  function addDetailedWindow(parent, {
    x, y, z, w = 0.72, h = 0.92, arched = false,
    variant = 'curtain', frameMat = creamTrimMat,
    flowerBox = false, shutterMat = null, mullions = true
  }) {
    const wg = new THREE.Group();
    wg.position.set(x, y, z);

    // Glowing glass pane
    const pane = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), winMats[variant] || winMats.curtain);
    wg.add(pane);

    // 3D Outer Frame rails (left, right, top, bottom)
    const ft = 0.055;
    const fL = new THREE.Mesh(new THREE.BoxGeometry(ft, h + ft, 0.085), frameMat);
    fL.position.x = -w / 2 - ft / 2;
    const fR = new THREE.Mesh(new THREE.BoxGeometry(ft, h + ft, 0.085), frameMat);
    fR.position.x = w / 2 + ft / 2;
    const fB = new THREE.Mesh(new THREE.BoxGeometry(w + ft * 2, ft, 0.09), frameMat);
    fB.position.y = -h / 2 - ft / 2;
    wg.add(fL, fR, fB);

    if (arched) {
      // Sculpted 3D semicircular arched top glass & molding!
      const archGlass = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, 0.05, 14, 1, false, 0, Math.PI), winMats[variant] || winMats.curtain);
      archGlass.rotation.z = Math.PI / 2;
      archGlass.rotation.y = Math.PI / 2;
      archGlass.position.y = h / 2;
      const archRim = new THREE.Mesh(new THREE.TorusGeometry(w / 2 + ft * 0.4, ft * 0.55, 6, 16, Math.PI), frameMat);
      archRim.position.set(0, h / 2, 0.02);
      wg.add(archGlass, archRim);
    } else {
      const fT = new THREE.Mesh(new THREE.BoxGeometry(w + ft * 2 + 0.06, ft * 1.3, 0.11), frameMat);
      fT.position.y = h / 2 + ft / 2;
      wg.add(fT);
    }

    // 3D Cross Mullions
    if (mullions) {
      const mV = new THREE.Mesh(new THREE.BoxGeometry(0.032, h, 0.075), frameMat);
      const mH = new THREE.Mesh(new THREE.BoxGeometry(w, 0.032, 0.075), frameMat);
      wg.add(mV, mH);
    }

    // Carved 3D Stone Window Sill + mini snow cushion on sill
    const sill = new THREE.Mesh(new THREE.BoxGeometry(w + 0.22, 0.07, 0.18), stoneQuoinMat);
    sill.position.set(0, -h / 2 - 0.06, 0.05);
    wg.add(sill);

    // Optional Wooden Shutters flanking the window
    if (shutterMat) {
      [-1, 1].forEach((s) => {
        const sh = new THREE.Mesh(new THREE.BoxGeometry(w * 0.34, h, 0.05), shutterMat);
        sh.position.set(s * (w / 2 + w * 0.22), 0, 0.03);
        wg.add(sh);
      });
    }

    // Optional Evergreen & Red-Berry Window Flower Box
    if (flowerBox) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, 0.14, 0.2), darkOakMat);
      box.position.set(0, -h / 2 - 0.12, 0.11);
      wg.add(box);
      for (let i = 0; i < 4; i++) {
        const bx = -w * 0.36 + (i / 3) * w * 0.72;
        const bush = new THREE.Mesh(new THREE.SphereGeometry(0.085, 7, 6), hollyMat);
        bush.position.set(bx, -h / 2 - 0.02, 0.13);
        wg.add(bush);
        if (i % 2 === 0) {
          const berry = new THREE.Mesh(new THREE.SphereGeometry(0.026, 5, 5), crimsonMat);
          berry.position.set(bx + 0.02, -h / 2 + 0.02, 0.2);
          wg.add(berry);
        }
      }
    }

    parent.add(wg);
  }

  // 2. Real 3D Carved Arched Doorway with Stone Step, Wreath & Glowing Brass Wall Lantern!
  function addDetailedDoor(parent, { x, y, z, w = 0.72, h = 1.24, doorMat = warmOakMat, archMat = creamTrimMat }) {
    const dg = new THREE.Group();
    dg.position.set(x, y, z);

    const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, h + 0.1, 0.12), archMat);
    frame.position.y = h / 2;
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.14), doorMat);
    leaf.position.y = h / 2;
    const glass = new THREE.Mesh(new THREE.BoxGeometry(w * 0.56, h * 0.4, 0.16), winMats.curtain);
    glass.position.y = h * 0.68;
    const step = new THREE.Mesh(new THREE.BoxGeometry(w + 0.32, 0.1, 0.34), stoneQuoinMat);
    step.position.set(0, 0.05, 0.15);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), goldMat);
    knob.position.set(w * 0.34, h * 0.46, 0.1);
    // Glowing miniature brass lantern sconce beside the door!
    const sconce = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), bulbMat);
    sconce.position.set(w / 2 + 0.14, h * 0.86, 0.12);
    dg.add(frame, leaf, glass, step, knob, sconce);
    parent.add(dg);
  }

  // 3. Real 3D Wrought-Iron Balcony with Vertical Spindles
  function addIronBalcony(parent, w, y, z) {
    const bg = new THREE.Group();
    bg.position.set(0, y, z);
    const slab = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, 0.38), darkOakMat);
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(w, 0.045, 0.045), ironMat);
    topRail.position.set(0, 0.38, 0.16);
    bg.add(slab, topRail);
    const spindles = Math.max(5, Math.round(w * 3.5));
    for (let i = 0; i <= spindles; i++) {
      const sx = -w / 2 + 0.06 + (i / spindles) * (w - 0.12);
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.36, 5), ironMat);
      sp.position.set(sx, 0.19, 0.16);
      bg.add(sp);
    }
    parent.add(bg);
  }

  // 4. Festive Evergreen Garland + Twinkling Micro Bulbs + Red Bow
  function addGarland(parent, x1, x2, y, z, bowCenter = false) {
    const pts = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const px = x1 + (x2 - x1) * t;
      const py = y - Math.sin(t * Math.PI) * 0.1;
      pts.push(new THREE.Vector3(px, py, z));
      if (i > 0 && i < 8) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.036, 6, 6), bulbMat);
        b.position.set(px, py - 0.03, z + 0.06);
        parent.add(b);
      }
    }
    parent.add(
      new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.065, 6, false), hollyMat)
    );
    if (bowCenter) {
      const bow = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.15, 0.08), crimsonMat);
      bow.position.set((x1 + x2) / 2, y - 0.06, z + 0.08);
      parent.add(bow);
    }
  }

  // 5. Roof with Clean Zero-Overhang Side Eaves (NEVER clips into adjacent shoulder-to-shoulder neighbors!) + Sparkling Icicles!
  function addCleanSnowGable(parent, w, topY, gh, d, gableMat, roofMat, timber = false) {
    const sh = new THREE.Shape();
    sh.moveTo(-w / 2, 0);
    sh.lineTo(0, gh);
    sh.lineTo(w / 2, 0);
    sh.closePath();
    const gGeo = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false });
    gGeo.translate(0, 0, -d / 2);
    const gable = new THREE.Mesh(gGeo, gableMat);
    gable.position.y = topY;
    parent.add(gable);

    // Side eaves stop flush at w/2 + 0.03 so adjoining buildings NEVER clip!
    const halfSpan = w / 2 + 0.03;
    const slopeLen = Math.hypot(halfSpan, gh + 0.06);
    const slopeAng = Math.atan2(gh, halfSpan);
    [-1, 1].forEach((s) => {
      const roof = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.14, d + 0.36), roofMat);
      roof.position.set(s * (halfSpan / 2), topY + gh / 2 + 0.05, 0);
      roof.rotation.z = s * -slopeAng;
      roof.castShadow = true;
      const snowCap = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.18, d + 0.42), snowMat);
      snowCap.position.set(s * (halfSpan / 2), topY + gh / 2 + 0.18, 0);
      snowCap.rotation.z = s * -slopeAng;
      parent.add(roof, snowCap);
    });
    const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, d + 0.4, 8), snowMat);
    ridge.rotation.x = Math.PI / 2;
    ridge.position.set(0, topY + gh + 0.2, 0);
    parent.add(ridge);

    // Delicate glittering ice icicles along the front snow eave!
    for (let i = 0; i < 6; i++) {
      const ix = -w * 0.42 + (i / 5) * w * 0.84;
      const ic = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.14 + (i % 2) * 0.07, 5), icicleMat);
      ic.rotation.x = Math.PI;
      ic.position.set(ix, topY - 0.05, d / 2 + 0.18);
      parent.add(ic);
    }

    // Half-timbered wood beam truss work on front gable
    if (timber) {
      const baseBeam = new THREE.Mesh(new THREE.BoxGeometry(w, 0.09, 0.08), darkOakMat);
      baseBeam.position.set(0, topY + 0.04, d / 2 + 0.03);
      const centerPost = new THREE.Mesh(new THREE.BoxGeometry(0.09, gh * 0.9, 0.08), darkOakMat);
      centerPost.position.set(0, topY + gh * 0.45, d / 2 + 0.03);
      parent.add(baseBeam, centerPost);
      [-1, 1].forEach((s) => {
        const brace = new THREE.Mesh(new THREE.BoxGeometry(0.075, gh * 0.82, 0.08), darkOakMat);
        brace.position.set(s * w * 0.22, topY + gh * 0.35, d / 2 + 0.03);
        brace.rotation.z = s * 0.48;
        parent.add(brace);
      });
    }
  }

  // 6. Stone Corner Quoins (alternating carved stone corner blocks for rich architectural relief!)
  function addCornerQuoins(parent, w, h, d) {
    const count = Math.max(4, Math.floor(h / 0.55));
    for (let i = 0; i < count; i++) {
      const qy = 0.28 + i * (h / count);
      const qw = i % 2 === 0 ? 0.24 : 0.15;
      [-1, 1].forEach((s) => {
        const q = new THREE.Mesh(new THREE.BoxGeometry(qw, 0.22, 0.14), stoneQuoinMat);
        q.position.set(s * (w / 2 - qw / 2 + 0.02), qy, d / 2 + 0.01);
        parent.add(q);
      });
    }
  }

  // =========================================================================
  // EXACT MATHEMATICAL CONTINUOUS EDGE-TO-EDGE ARC LAYOUT ENGINE
  // Guarantees ZERO overlap / ZERO merging AND unbroken continuous shoulder-to-shoulder rows!
  // =========================================================================
  function placeContinuousArcRow(buildings, { radius, centerZ, yBase = 0, gap = 0.08, centerAisleGap = 0 }) {
    // Compute angular steps at the INNER front-face radius (radius - 1.35) so front corners
    // meet cleanly edge-to-edge with ZERO overlap or merging anywhere!
    // When `centerAisleGap > 0`, splits Left Half & Right Half symmetrically around the center aisle!
    const rInner = radius - 1.35;
    const midIdx = Math.floor(buildings.length / 2);
    const totalArc =
      buildings.reduce((sum, b) => sum + b.w + gap, -gap) + (centerAisleGap > 0 ? centerAisleGap - gap : 0);
    const totalAngle = totalArc / rInner;
    let curAngle = Math.PI / 2 + totalAngle / 2;

    buildings.forEach((b, idx) => {
      if (centerAisleGap > 0 && idx === midIdx) {
        curAngle -= (centerAisleGap - gap) / rInner;
      }
      const halfAng = b.w / (2 * rInner);
      const midAng = curAngle - halfAng;
      const x = Math.cos(midAng) * radius;
      const z = centerZ - Math.sin(midAng) * radius;
      b.mesh.position.set(x, yBase, z);
      b.mesh.rotation.y = Math.atan2(-x, -(z - centerZ));
      group.add(b.mesh);
      curAngle -= (b.w + gap) / rInner;
    });
  }

  // =========================================================================
  // ROW 1 (FRONT ROW — IMAGE 2): ALL 8 DISTINCT TOWNHOUSES CONNECTED SHOULDER-TO-SHOULDER!
  // =========================================================================
  const frontRow = [];

  // F1: Warm Brick & Half-Timbered Balcony Wreath House (Image 2 #1)
  {
    const w = 3.1, h = 3.4, d = 2.6;
    const m = new THREE.Group();
    const brickMat = new THREE.MeshStandardMaterial({ map: createMasonryTexture('#8c3e2c', '#542218'), roughness: 0.78 });
    const roofMat = new THREE.MeshStandardMaterial({ map: createShingleTexture('#5c261c', '#2e100a'), roughness: 0.7 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), brickMat);
    body.position.y = h / 2;
    body.castShadow = true;
    m.add(body);
    addCleanSnowGable(m, w, h, 1.85, d, creamTrimMat, roofMat, true);
    addIronBalcony(m, w - 0.2, 1.62, d / 2 + 0.08);
    // Glowing round wreath window centered on upper balcony!
    addDetailedWindow(m, { x: 0, y: 2.55, z: d / 2 + 0.02, w: 0.9, h: 0.9, variant: 'wreath', frameMat: darkOakMat });
    const bigWreath = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.095, 8, 18), hollyMat);
    bigWreath.position.set(0, 2.55, d / 2 + 0.14);
    m.add(bigWreath);
    addDetailedDoor(m, { x: 0, y: 0, z: d / 2 + 0.01, w: 0.76, h: 1.28, doorMat: darkOakMat, archMat: creamTrimMat });
    addDetailedWindow(m, { x: -0.96, y: 0.78, z: d / 2 + 0.02, w: 0.66, h: 0.78, variant: 'bakery', frameMat: creamTrimMat });
    addDetailedWindow(m, { x: 0.96, y: 0.78, z: d / 2 + 0.02, w: 0.66, h: 0.78, variant: 'curtain', frameMat: creamTrimMat });
    addGarland(m, -w / 2 + 0.12, w / 2 - 0.12, 3.18, d / 2 + 0.12, false);
    const chim = new THREE.Mesh(new THREE.BoxGeometry(0.44, 1.1, 0.44), brickMat);
    chim.position.set(0.95, 4.7, -0.35);
    m.add(chim);
    tagInteractive(m, { type: 'decorToast', message: '🏡 暖砖铁艺阳台花环屋：雕花黑铁阳台、大冬青花环与双侧暖光窗！' });
    frontRow.push({ w, mesh: m });
  }

  // F2: 3-Arch Upper Half-Timbered Café & Conservatory (Image 2 #2)
  {
    const w = 2.95, h = 3.7, d = 2.6;
    const m = new THREE.Group();
    const plasterMat = new THREE.MeshStandardMaterial({ color: 0xc99c6e, roughness: 0.8 });
    const darkGreenShop = new THREE.MeshStandardMaterial({ color: 0x1d4232, roughness: 0.72 });
    const roofMat = new THREE.MeshStandardMaterial({ map: createShingleTexture('#4e2e1f', '#24120a'), roughness: 0.72 });
    const low = new THREE.Mesh(new THREE.BoxGeometry(w, 1.35, d), darkGreenShop);
    low.position.y = 0.675;
    const up = new THREE.Mesh(new THREE.BoxGeometry(w, h - 1.35, d), plasterMat);
    up.position.y = 1.35 + (h - 1.35) / 2;
    m.add(low, up);
    addCleanSnowGable(m, w, h, 1.75, d, creamTrimMat, roofMat, true);
    // 3 Signature Tall Arched Upper Windows (Image 2 #2!)
    [-0.84, 0, 0.84].forEach((wx) => {
      addDetailedWindow(m, { x: wx, y: 2.95, z: d / 2 + 0.02, w: 0.52, h: 0.76, arched: true, variant: 'curtain', frameMat: darkOakMat, flowerBox: true });
    });
    // Wide middle timber conservatory glass bay!
    addDetailedWindow(m, { x: 0, y: 1.88, z: d / 2 + 0.04, w: 2.35, h: 0.66, variant: 'tree', frameMat: darkOakMat });
    // Ground cafe showcase & door
    addDetailedWindow(m, { x: -0.55, y: 0.68, z: d / 2 + 0.02, w: 1.38, h: 0.86, variant: 'bakery', frameMat: creamTrimMat });
    addDetailedDoor(m, { x: 0.78, y: 0, z: d / 2 + 0.01, w: 0.64, h: 1.18, doorMat: warmOakMat, archMat: darkOakMat });
    addGarland(m, -w / 2 + 0.1, w / 2 - 0.1, 1.36, d / 2 + 0.12, true);
    tagInteractive(m, { type: 'decorToast', message: '☕ 三连拱窗半木咖啡馆：二楼木构暖光花房、三连拱窗与热可可吧台！' });
    frontRow.push({ w, mesh: m });
  }

  // F3: Honey-Cream Twin-Arch Bakery with Striped Awning (Image 2 #3)
  {
    const w = 2.9, h = 3.5, d = 2.6;
    const m = new THREE.Group();
    const honeyMat = new THREE.MeshStandardMaterial({ color: 0xe6c896, roughness: 0.76 });
    const roofMat = new THREE.MeshStandardMaterial({ map: createShingleTexture('#7a3e28', '#3e1c10'), roughness: 0.72 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), honeyMat);
    body.position.y = h / 2;
    body.castShadow = true;
    m.add(body);
    addCornerQuoins(m, w, h, d);
    addCleanSnowGable(m, w, h, 1.65, d, honeyMat, roofMat, false);
    // Twin round-top arched upper windows
    [-0.68, 0.68].forEach((wx) => {
      addDetailedWindow(m, { x: wx, y: 2.45, z: d / 2 + 0.02, w: 0.68, h: 0.82, arched: true, variant: 'curtain', frameMat: creamTrimMat, flowerBox: true });
    });
    // Wide bakery display window + striped green awning!
    addDetailedWindow(m, { x: 0, y: 0.78, z: d / 2 + 0.02, w: 2.2, h: 0.96, variant: 'bakery', frameMat: creamTrimMat });
    const awning = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.16, 0.56), greenAwningMat);
    awning.position.set(0, 1.52, d / 2 + 0.25);
    awning.rotation.x = 0.34;
    m.add(awning);
    addGarland(m, -w / 2 + 0.1, w / 2 - 0.1, 1.68, d / 2 + 0.12, true);
    tagInteractive(m, { type: 'decorToast', message: '🥐 蜂蜜奶油双拱窗烘焙坊：石砌角砖、绿白条纹雨棚与满橱窗圣诞蛋糕！' });
    frontRow.push({ w, mesh: m });
  }

  // F4: Crimson-Red Steep Hip-Roof Holiday Boutique (Image 2 #4)
  {
    const w = 2.65, h = 3.45, d = 2.55;
    const m = new THREE.Group();
    const crimsonBrick = new THREE.MeshStandardMaterial({ map: createMasonryTexture('#a62834', '#66141c'), roughness: 0.76 });
    const redTileRoof = new THREE.MeshStandardMaterial({ map: createShingleTexture('#8c202a', '#4d0e14'), roughness: 0.68 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), crimsonBrick);
    body.position.y = h / 2;
    body.castShadow = true;
    // Steep snow-crowned hip roof
    const hip = new THREE.Mesh(new THREE.CylinderGeometry(0.45, w * 0.7, 1.65, 4), redTileRoof);
    hip.rotation.y = Math.PI / 4;
    hip.position.y = h + 0.82;
    const hipSnow = new THREE.Mesh(new THREE.ConeGeometry(w * 0.44, 0.95, 4), snowMat);
    hipSnow.rotation.y = Math.PI / 4;
    hipSnow.position.y = h + 1.38;
    m.add(body, hip, hipSnow);
    addDetailedWindow(m, { x: -0.56, y: 2.52, z: d / 2 + 0.02, w: 0.64, h: 0.86, variant: 'tree', frameMat: creamTrimMat });
    addDetailedWindow(m, { x: 0.56, y: 2.52, z: d / 2 + 0.02, w: 0.64, h: 0.86, variant: 'curtain', frameMat: creamTrimMat });
    addDetailedDoor(m, { x: -0.54, y: 0, z: d / 2 + 0.01, w: 0.68, h: 1.24, doorMat: darkOakMat, archMat: creamTrimMat });
    addDetailedWindow(m, { x: 0.56, y: 0.72, z: d / 2 + 0.02, w: 0.84, h: 0.92, variant: 'toys', frameMat: creamTrimMat });
    const awn = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.14, 0.48), redAwningMat);
    awn.position.set(0, 1.48, d / 2 + 0.22);
    awn.rotation.x = 0.32;
    m.add(awn);
    addGarland(m, -w / 2 + 0.1, w / 2 - 0.1, 1.88, d / 2 + 0.12, true);
    tagInteractive(m, { type: 'decorToast', message: '🎀 绯红尖顶圣诞精品屋：红砖墙、红白条纹雨棚与满窗圣诞小树灯火！' });
    frontRow.push({ w, mesh: m });
  }

  // F5: Dark-Timber Alpine Tavern with Steep A-Frame Gable (Image 2 #5)
  {
    const w = 2.8, h = 3.25, d = 2.55;
    const m = new THREE.Group();
    const darkWoodPlank = new THREE.MeshStandardMaterial({ map: createClapboardTexture('#4f2e1d', '#2b160c'), roughness: 0.84 });
    const greenTavern = new THREE.MeshStandardMaterial({ color: 0x1b4030, roughness: 0.74 });
    const roofMat = new THREE.MeshStandardMaterial({ map: createShingleTexture('#3d2518', '#1c0f08'), roughness: 0.76 });
    const low = new THREE.Mesh(new THREE.BoxGeometry(w, 1.4, d), greenTavern);
    low.position.y = 0.7;
    const up = new THREE.Mesh(new THREE.BoxGeometry(w, h - 1.4, d), darkWoodPlank);
    up.position.y = 1.4 + (h - 1.4) / 2;
    m.add(low, up);
    addCleanSnowGable(m, w, h, 2.05, d, creamTrimMat, roofMat, true);
    [-0.62, 0.62].forEach((wx) => {
      addDetailedWindow(m, { x: wx, y: 2.38, z: d / 2 + 0.02, w: 0.66, h: 0.78, variant: 'curtain', frameMat: darkOakMat, shutterMat: crimsonMat });
    });
    addDetailedDoor(m, { x: -0.62, y: 0, z: d / 2 + 0.01, w: 0.68, h: 1.2, doorMat: warmOakMat, archMat: darkOakMat });
    addDetailedWindow(m, { x: 0.56, y: 0.72, z: d / 2 + 0.02, w: 1.08, h: 0.88, variant: 'bakery', frameMat: goldMat });
    addGarland(m, -w / 2 + 0.1, w / 2 - 0.1, 1.42, d / 2 + 0.12, false);
    tagInteractive(m, { type: 'decorToast', message: '🍺 阿尔卑斯深木小酒馆：陡峭半木山墙、红百叶窗与墨绿金框门面！' });
    frontRow.push({ w, mesh: m });
  }

  // F6: Deep Forest-Teal Dormer Townhouse (Image 2 #6)
  {
    const w = 2.75, h = 3.55, d = 2.55;
    const m = new THREE.Group();
    const tealClap = new THREE.MeshStandardMaterial({ map: createClapboardTexture('#17574c', '#0d362f'), roughness: 0.76 });
    const slateRoof = new THREE.MeshStandardMaterial({ map: createShingleTexture('#223d42', '#102024'), roughness: 0.7 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), tealClap);
    body.position.y = h / 2;
    body.castShadow = true;
    // Snow-blanketed pitched roof + glowing central dormer!
    const roofSlope = new THREE.Mesh(new THREE.BoxGeometry(w + 0.06, 1.3, d + 0.25), slateRoof);
    roofSlope.position.y = h + 0.62;
    const roofSnow = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.28, d + 0.34), snowMat);
    roofSnow.position.y = h + 1.32;
    const dormer = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.92, 0.85), tealClap);
    dormer.position.set(0, h + 0.75, d / 2 - 0.18);
    const dSnow = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.16, 0.96), snowMat);
    dSnow.position.set(0, h + 1.26, d / 2 - 0.18);
    m.add(body, roofSlope, roofSnow, dormer, dSnow);
    addDetailedWindow(m, { x: 0, y: h + 0.74, z: d / 2 + 0.26, w: 0.56, h: 0.58, variant: 'curtain', frameMat: creamTrimMat });
    [-0.58, 0.58].forEach((wx) => {
      addDetailedWindow(m, { x: wx, y: 2.48, z: d / 2 + 0.02, w: 0.62, h: 0.84, arched: true, variant: 'tree', frameMat: creamTrimMat, flowerBox: true });
    });
    addDetailedWindow(m, { x: -0.56, y: 0.78, z: d / 2 + 0.02, w: 0.84, h: 0.88, variant: 'toys', frameMat: creamTrimMat });
    addDetailedDoor(m, { x: 0.62, y: 0, z: d / 2 + 0.01, w: 0.7, h: 1.24, doorMat: tealClap, archMat: creamTrimMat });
    addGarland(m, -w / 2 + 0.1, w / 2 - 0.1, 1.56, d / 2 + 0.12, true);
    tagInteractive(m, { type: 'decorToast', message: '🎄 孔雀蓝绿老虎窗小屋：厚雪平顶阁楼窗、花箱双拱窗与温馨灯火！' });
    frontRow.push({ w, mesh: m });
  }

  // F7: Warm Tan Half-Timbered Toy Emporium (Image 2 #7)
  {
    const w = 3.05, h = 3.65, d = 2.6;
    const m = new THREE.Group();
    const tanMat = new THREE.MeshStandardMaterial({ color: 0xc99c72, roughness: 0.78 });
    const redShop = new THREE.MeshStandardMaterial({ color: 0x8f222a, roughness: 0.72 });
    const roofMat = new THREE.MeshStandardMaterial({ map: createShingleTexture('#5e3422', '#2e160c'), roughness: 0.72 });
    const low = new THREE.Mesh(new THREE.BoxGeometry(w, 1.48, d), redShop);
    low.position.y = 0.74;
    const up = new THREE.Mesh(new THREE.BoxGeometry(w, h - 1.48, d), tanMat);
    up.position.y = 1.48 + (h - 1.48) / 2;
    m.add(low, up);
    addCleanSnowGable(m, w, h, 1.95, d, creamTrimMat, roofMat, true);
    // Wide panoramic golden upper window (Image 2 #7 signature!)
    addDetailedWindow(m, { x: 0, y: 2.65, z: d / 2 + 0.02, w: 1.65, h: 0.96, variant: 'curtain', frameMat: creamTrimMat, flowerBox: true });
    addDetailedWindow(m, { x: -0.76, y: 0.74, z: d / 2 + 0.02, w: 0.96, h: 0.94, variant: 'toys', frameMat: creamTrimMat });
    addDetailedWindow(m, { x: 0.76, y: 0.74, z: d / 2 + 0.02, w: 0.96, h: 0.94, variant: 'bakery', frameMat: creamTrimMat });
    addGarland(m, -w / 2 + 0.1, w / 2 - 0.1, 1.64, d / 2 + 0.12, true);
    tagInteractive(m, { type: 'decorToast', message: '🧸 暖棕半木玩具百货：超宽金色二楼大窗、双红框玩具橱窗与花环彩灯！' });
    frontRow.push({ w, mesh: m });
  }

  // F8: Deep Burgundy Brick Corner Bakery (Image 2 #8)
  {
    const w = 3.0, h = 3.3, d = 2.6;
    const m = new THREE.Group();
    const burgBrick = new THREE.MeshStandardMaterial({ map: createMasonryTexture('#7e1d26', '#4a0d14'), roughness: 0.78 });
    const redRoof = new THREE.MeshStandardMaterial({ map: createShingleTexture('#751c24', '#3b090e'), roughness: 0.7 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), burgBrick);
    body.position.y = h / 2;
    body.castShadow = true;
    m.add(body);
    addCornerQuoins(m, w, h, d);
    addCleanSnowGable(m, w, h, 1.55, d, burgBrick, redRoof, false);
    addDetailedWindow(m, { x: 0, y: 3.72, z: d / 2 + 0.02, w: 0.74, h: 0.68, variant: 'curtain', frameMat: creamTrimMat });
    addDetailedWindow(m, { x: -0.52, y: 0.98, z: d / 2 + 0.02, w: 1.38, h: 1.06, variant: 'bakery', frameMat: creamTrimMat });
    addDetailedDoor(m, { x: 0.82, y: 0, z: d / 2 + 0.01, w: 0.68, h: 1.34, doorMat: crimsonMat, archMat: creamTrimMat });
    const snowAwn = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.2, 0.44), snowMat);
    snowAwn.position.set(-0.52, 1.68, d / 2 + 0.2);
    m.add(snowAwn);
    addGarland(m, -w / 2 + 0.1, w / 2 - 0.1, 2.38, d / 2 + 0.12, true);
    tagInteractive(m, { type: 'decorToast', message: '🎁 酒红砖角甜品礼屋：雪覆雨棚、石砌角砖与温暖的转角烘焙橱窗！' });
    frontRow.push({ w, mesh: m });
  }

  // Place Front Row: Left 4 houses shoulder-to-shoulder + 1.5-house-wide central promenade (4.55 units)
  // framing the central Gabriadze Clock Tower behind + Right 4 houses shoulder-to-shoulder!
  placeContinuousArcRow(frontRow, { radius: 15.8, centerZ: 3.0, yBase: 0, gap: 0.08, centerAisleGap: 4.55 });

  // =========================================================================
  // ROW 2 (REAR ROW — IMAGE 3): ALL 8 DISTINCT BUILDINGS SHOULDER-TO-SHOULDER ON THE SNOW SLOPE!
  // ZERO overlapping, ZERO brick block, 100% clearly rising above the front row!
  // =========================================================================
  const rearRow = [];

  // R1: Rustic Cotswold Stone Cottage (Image 3 #1)
  {
    const w = 3.05, h = 3.2, d = 2.6;
    const m = new THREE.Group();
    const roofMat = new THREE.MeshStandardMaterial({ map: createShingleTexture('#543d30', '#2b1e16'), roughness: 0.74 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), cotswoldStoneMat);
    body.position.y = h / 2;
    body.castShadow = true;
    m.add(body);
    addCleanSnowGable(m, w, h, 1.55, d, cotswoldStoneMat, roofMat, false);
    addDetailedWindow(m, { x: -0.64, y: 2.25, z: d / 2 + 0.02, w: 0.66, h: 0.74, variant: 'curtain', frameMat: creamTrimMat });
    addDetailedWindow(m, { x: 0.64, y: 2.25, z: d / 2 + 0.02, w: 0.66, h: 0.74, variant: 'tree', frameMat: creamTrimMat });
    addDetailedWindow(m, { x: -0.64, y: 0.78, z: d / 2 + 0.02, w: 0.72, h: 0.84, variant: 'bakery', frameMat: creamTrimMat });
    addDetailedDoor(m, { x: 0.64, y: 0, z: d / 2 + 0.01, w: 0.72, h: 1.24, doorMat: warmOakMat, archMat: stoneQuoinMat });
    addGarland(m, -w / 2 + 0.1, w / 2 - 0.1, 1.56, d / 2 + 0.12, true);
    tagInteractive(m, { type: 'decorToast', message: '🪨 科茨沃尔德石头小屋：厚实石砌墙面与雪顶山墙，温暖守望雪坡左侧！' });
    rearRow.push({ w, mesh: m });
  }

  // R2: Warm Stone & Half-Timbered Bakery (replaces old left clock tower, since the Grand Gabriadze Clock Tower is now DEAD CENTER!)
  {
    const w = 2.95, h = 3.85, d = 2.6;
    const m = new THREE.Group();
    const plaster = new THREE.MeshStandardMaterial({ color: 0xdec8a4, roughness: 0.8 });
    const roofMat = new THREE.MeshStandardMaterial({ map: createShingleTexture('#583d2e', '#2b1c14'), roughness: 0.72 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), plaster);
    body.position.y = h / 2;
    body.castShadow = true;
    m.add(body);
    addCleanSnowGable(m, w, h, 1.7, d, plaster, roofMat, true);
    [-0.64, 0.64].forEach((wx) => {
      addDetailedWindow(m, { x: wx, y: 2.62, z: d / 2 + 0.02, w: 0.68, h: 0.84, arched: true, variant: 'curtain', frameMat: darkOakMat, flowerBox: true });
    });
    addDetailedDoor(m, { x: -0.6, y: 0, z: d / 2 + 0.01, w: 0.72, h: 1.24, doorMat: warmOakMat, archMat: stoneQuoinMat });
    addDetailedWindow(m, { x: 0.6, y: 0.76, z: d / 2 + 0.02, w: 0.96, h: 0.88, variant: 'bakery', frameMat: creamTrimMat });
    tagInteractive(m, { type: 'decorToast', message: '🥐 雪坡半木面包屋：双拱窗花箱与木构山墙，紧邻中央大钟楼！' });
    rearRow.push({ w, mesh: m });
  }

  // R3: Warm Cream 3-Story Gable Townhouse (Image 3 #3)
  {
    const w = 3.1, h = 4.35, d = 2.6;
    const m = new THREE.Group();
    const creamPlaster = new THREE.MeshStandardMaterial({ color: 0xe8d3ae, roughness: 0.78 });
    const roofMat = new THREE.MeshStandardMaterial({ map: createShingleTexture('#7d2c24', '#401410'), roughness: 0.72 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), creamPlaster);
    body.position.y = h / 2;
    body.castShadow = true;
    m.add(body);
    addCleanSnowGable(m, w, h, 1.85, d, creamPlaster, roofMat, false);
    addDetailedWindow(m, { x: 0, y: 4.95, z: d / 2 + 0.02, w: 0.72, h: 0.78, arched: true, variant: 'curtain', frameMat: creamTrimMat });
    [-0.72, 0.72].forEach((wx) => {
      addDetailedWindow(m, { x: wx, y: 2.92, z: d / 2 + 0.02, w: 0.74, h: 0.86, variant: 'wreath', frameMat: creamTrimMat, flowerBox: true });
    });
    addDetailedDoor(m, { x: -0.66, y: 0, z: d / 2 + 0.01, w: 0.72, h: 1.28, doorMat: crimsonMat, archMat: creamTrimMat });
    addDetailedWindow(m, { x: 0.56, y: 0.76, z: d / 2 + 0.02, w: 1.12, h: 0.92, variant: 'bakery', frameMat: creamTrimMat });
    const chim = new THREE.Mesh(new THREE.BoxGeometry(0.5, 1.15, 0.5), crimsonMat);
    chim.position.set(0.0, 6.4, -0.2);
    m.add(chim);
    tagInteractive(m, { type: 'decorToast', message: '🏠 奶油暖光三层大屋：高挑拱形阁楼窗、花环双窗与红砖烟囱！' });
    rearRow.push({ w, mesh: m });
  }

  // R4: Sage-Green Gable Cottage (Image 3 #4)
  {
    const w = 2.95, h = 3.7, d = 2.6;
    const m = new THREE.Group();
    const sageBase = new THREE.MeshStandardMaterial({ color: 0x3b5954, roughness: 0.78 });
    const warmTan = new THREE.MeshStandardMaterial({ color: 0xc9b28e, roughness: 0.78 });
    const roofMat = new THREE.MeshStandardMaterial({ map: createShingleTexture('#2b4a46', '#142624'), roughness: 0.72 });
    const low = new THREE.Mesh(new THREE.BoxGeometry(w, 1.4, d), sageBase);
    low.position.y = 0.7;
    const up = new THREE.Mesh(new THREE.BoxGeometry(w, h - 1.4, d), warmTan);
    up.position.y = 1.4 + (h - 1.4) / 2;
    m.add(low, up);
    addCleanSnowGable(m, w, h, 1.65, d, sageBase, roofMat, false);
    [-0.68, 0.68].forEach((wx) => {
      addDetailedWindow(m, { x: wx, y: 2.55, z: d / 2 + 0.02, w: 0.68, h: 0.88, arched: true, variant: 'curtain', frameMat: creamTrimMat });
    });
    addDetailedWindow(m, { x: -0.62, y: 0.74, z: d / 2 + 0.02, w: 0.84, h: 0.86, variant: 'tree', frameMat: creamTrimMat });
    addDetailedDoor(m, { x: 0.64, y: 0, z: d / 2 + 0.01, w: 0.7, h: 1.22, doorMat: darkOakMat, archMat: creamTrimMat });
    tagInteractive(m, { type: 'decorToast', message: '🌿 灰绿山墙双拱窗屋：青灰屋顶配两扇发光拱窗，恬静典雅！' });
    rearRow.push({ w, mesh: m });
  }

  // R5: Crimson-Red Wreath Holiday House (Image 3 #5)
  {
    const w = 2.85, h = 3.85, d = 2.55;
    const m = new THREE.Group();
    const redBrick = new THREE.MeshStandardMaterial({ map: createMasonryTexture('#b02b36', '#69151c'), roughness: 0.76 });
    const redRoof = new THREE.MeshStandardMaterial({ map: createShingleTexture('#8c202a', '#4a0d12'), roughness: 0.7 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), redBrick);
    body.position.y = h / 2;
    body.castShadow = true;
    const hip = new THREE.Mesh(new THREE.CylinderGeometry(0.42, w * 0.72, 1.75, 4), redRoof);
    hip.rotation.y = Math.PI / 4;
    hip.position.y = h + 0.86;
    const hipSnow = new THREE.Mesh(new THREE.ConeGeometry(w * 0.44, 0.95, 4), snowMat);
    hipSnow.rotation.y = Math.PI / 4;
    hipSnow.position.y = h + 1.44;
    m.add(body, hip, hipSnow);
    [-0.6, 0.6].forEach((wx) => {
      addDetailedWindow(m, { x: wx, y: 2.72, z: d / 2 + 0.02, w: 0.68, h: 0.88, variant: 'wreath', frameMat: creamTrimMat });
    });
    addDetailedDoor(m, { x: -0.58, y: 0, z: d / 2 + 0.01, w: 0.7, h: 1.26, doorMat: darkOakMat, archMat: creamTrimMat });
    addDetailedWindow(m, { x: 0.58, y: 0.78, z: d / 2 + 0.02, w: 0.96, h: 0.94, variant: 'toys', frameMat: creamTrimMat });
    addGarland(m, -w / 2 + 0.1, w / 2 - 0.1, 1.98, d / 2 + 0.12, true);
    tagInteractive(m, { type: 'decorToast', message: '🎀 露台绯红花环屋：红砖白框配冬青花环，点亮后排中心！' });
    rearRow.push({ w, mesh: m });
  }

  // R6: Tall Deep-Red Brick Attic House (Image 3 #6)
  {
    const w = 2.95, h = 4.0, d = 2.6;
    const m = new THREE.Group();
    const deepRed = new THREE.MeshStandardMaterial({ map: createMasonryTexture('#8f2028', '#520e14'), roughness: 0.78 });
    const roofMat = new THREE.MeshStandardMaterial({ map: createShingleTexture('#691820', '#33080c'), roughness: 0.72 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), deepRed);
    body.position.y = h / 2;
    body.castShadow = true;
    m.add(body);
    addCleanSnowGable(m, w, h, 1.75, d, deepRed, roofMat, false);
    addDetailedWindow(m, { x: 0, y: 4.58, z: d / 2 + 0.02, w: 0.66, h: 0.72, arched: true, variant: 'curtain', frameMat: creamTrimMat });
    [-0.64, 0.64].forEach((wx) => {
      addDetailedWindow(m, { x: wx, y: 2.75, z: d / 2 + 0.02, w: 0.7, h: 0.84, variant: 'tree', frameMat: creamTrimMat, flowerBox: true });
    });
    addDetailedDoor(m, { x: -0.62, y: 0, z: d / 2 + 0.01, w: 0.72, h: 1.26, doorMat: darkOakMat, archMat: creamTrimMat });
    addDetailedWindow(m, { x: 0.62, y: 0.76, z: d / 2 + 0.02, w: 0.9, h: 0.88, variant: 'bakery', frameMat: creamTrimMat });
    addGarland(m, -w / 2 + 0.1, w / 2 - 0.1, 3.65, d / 2 + 0.12, true);
    tagInteractive(m, { type: 'decorToast', message: '🔥 绯红阁楼砖屋：暖光阁楼拱窗与常青花环，节庆氛围拉满！' });
    rearRow.push({ w, mesh: m });
  }

  // R7: Classic Half-Timbered Bavarian Manor (Image 3 #7)
  {
    const w = 3.2, h = 4.45, d = 2.65;
    const m = new THREE.Group();
    const plaster = new THREE.MeshStandardMaterial({ color: 0xe6d4b5, roughness: 0.8 });
    const roofMat = new THREE.MeshStandardMaterial({ map: createShingleTexture('#522f1e', '#26140b'), roughness: 0.72 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), plaster);
    body.position.y = h / 2;
    body.castShadow = true;
    m.add(body);
    addCleanSnowGable(m, w, h, 2.05, d, plaster, roofMat, true);
    // Horizontal & vertical dark-oak half-timbering across the manor facade!
    [1.55, 3.1].forEach((by) => {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(w + 0.04, 0.11, 0.08), darkOakMat);
      beam.position.set(0, by, d / 2 + 0.02);
      m.add(beam);
    });
    [-w / 2 + 0.08, 0, w / 2 - 0.08].forEach((bx) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.11, h, 0.08), darkOakMat);
      post.position.set(bx, h / 2, d / 2 + 0.02);
      m.add(post);
    });
    addDetailedWindow(m, { x: 0, y: 4.95, z: d / 2 + 0.04, w: 0.78, h: 0.82, arched: true, variant: 'curtain', frameMat: darkOakMat });
    addDetailedWindow(m, { x: 0, y: 2.35, z: d / 2 + 0.04, w: 1.72, h: 0.96, variant: 'curtain', frameMat: darkOakMat, flowerBox: true });
    addDetailedWindow(m, { x: -0.78, y: 0.78, z: d / 2 + 0.04, w: 0.82, h: 0.86, variant: 'bakery', frameMat: darkOakMat });
    addDetailedDoor(m, { x: 0.72, y: 0, z: d / 2 + 0.01, w: 0.76, h: 1.28, doorMat: warmOakMat, archMat: darkOakMat });
    tagInteractive(m, { type: 'decorToast', message: '🏔️ 巴伐利亚半木大庄园：交叉深橡木梁架、大横窗与拱形顶楼暖光！' });
    rearRow.push({ w, mesh: m });
  }

  // R8: TALL RIGHT ROUND STONE LANTERN WATCHTOWER (Image 3 #8 Far-Right Landmark!)
  {
    const w = 2.85;
    const m = new THREE.Group();
    const slateMat = new THREE.MeshStandardMaterial({ map: createShingleTexture('#66564a', '#362d26'), roughness: 0.72 });
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(1.24, 1.38, 5.7, 20), cotswoldStoneMat);
    shaft.position.y = 2.85;
    shaft.castShadow = true;
    const snowRing = new THREE.Mesh(new THREE.TorusGeometry(1.34, 0.12, 8, 22), snowMat);
    snowRing.rotation.x = Math.PI / 2;
    snowRing.position.y = 5.75;
    const belfry = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.18, 1.48, 18), winMats.curtain);
    belfry.position.y = 6.5;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const pil = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.54, 0.24), cotswoldStoneMat);
      pil.position.set(Math.cos(a) * 1.18, 6.5, Math.sin(a) * 1.18);
      m.add(pil);
    }
    const spire = new THREE.Mesh(new THREE.ConeGeometry(1.48, 2.6, 18), slateMat);
    spire.position.y = 8.55;
    const spireSnow = new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.65, 18), snowMat);
    spireSnow.position.y = 9.1;
    const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.26, 0), goldMat);
    finial.position.y = 10.05;
    addDetailedDoor(m, { x: 0, y: 0, z: 1.32, w: 0.78, h: 1.34, doorMat: darkOakMat, archMat: stoneQuoinMat });
    m.add(shaft, snowRing, belfry, spire, spireSnow, finial);
    tagInteractive(m, { type: 'decorToast', message: '🗼 圆形石砌灯塔钟楼：石柱拱窗透出温暖灯火，守望整座蓝调圣诞小镇！' });
    rearRow.push({ w, mesh: m });
  }

  // Insert the GRAND GABRIADZE LEANING PUPPET CLOCK TOWER (Image 1!) DEAD CENTER of Rear Row,
  // facing straight down the 1.5-house-wide central promenade between Front Left 4 & Front Right 4!
  const gabriadzeClock = createGabriadzeClockTower(haloTexture);
  rearRow.splice(4, 0, { w: 4.1, mesh: gabriadzeClock.mesh });

  // Place ALL 9 Rear-Row buildings (4 left + Central Gabriadze Clock Tower + 4 right) shoulder-to-shoulder!
  placeContinuousArcRow(rearRow, { radius: 24.2, centerZ: 5.4, yBase: 2.45, gap: 0.16 });

  // =========================================================================
  // VINTAGE STREETLAMPS + WARM FESTOON LIGHTS + CLEAN SKYLINE ALPINE PINES
  // =========================================================================
  const lampCoords = [
    [-11.2, -3.4],
    [-7.2, -6.6],
    [-2.5, -8.8],
    [2.5, -8.8],
    [7.2, -6.6],
    [11.2, -3.4]
  ];
  const lampTops = [];
  lampCoords.forEach(([lx, lz], idx) => {
    const lamp = new THREE.Group();
    lamp.position.set(lx, 0, lz);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.09, 2.85, 10), ironMat);
    post.position.y = 1.42;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), bulbMat);
    head.position.y = 2.95;
    lamp.add(post, head);

    if (idx % 2 === 1) {
      const pt = new THREE.PointLight(0xffcf78, 2.6, 13, 1.5);
      pt.position.y = 2.95;
      lamp.add(pt);
    }
    if (haloTexture) {
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTexture,
          color: 0xffd785,
          transparent: true,
          opacity: 0.58,
          depthWrite: false
        })
      );
      halo.scale.set(1.9, 1.9, 1);
      halo.position.y = 2.95;
      lamp.add(halo);
    }
    group.add(lamp);
    lampTops.push(new THREE.Vector3(lx, 2.85, lz));
  });

  for (let i = 0; i < lampTops.length - 1; i++) {
    const p1 = lampTops[i];
    const p2 = lampTops[i + 1];
    const pts = [];
    for (let k = 0; k <= 8; k++) {
      const t = k / 8;
      const p = new THREE.Vector3().lerpVectors(p1, p2, t);
      p.y -= Math.sin(t * Math.PI) * 0.34;
      pts.push(p);
      if (k > 0 && k < 8) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.048, 6, 6), bulbMat);
        b.position.copy(p);
        group.add(b);
      }
    }
    group.add(
      new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.012, 5, false), ironMat)
    );
  }

  // Clean snowy Alpine Cedars framing the snowy hillside skyline behind the rear row!
  const skylineCedars = [
    [-18.8, -11.8, 0.6, 6.4],
    [-16.8, -19.2, 2.55, 7.8],
    [-11.8, -24.0, 3.6, 8.2],
    [-4.2, -25.0, 3.9, 8.6],
    [4.4, -25.0, 3.9, 8.4],
    [11.8, -24.0, 3.6, 8.0],
    [16.8, -19.2, 2.55, 7.6],
    [18.8, -11.8, 0.6, 6.4]
  ];
  skylineCedars.forEach(([tx, tz, ty, th]) => {
    const cedar = createFairyPineTree({ height: th, radius: th * 0.28, layers: 4 });
    cedar.position.set(tx, ty, tz);
    group.add(cedar);
  });

  // Batch all static village houses, roofs, windows, lamps, and skyline pines into minimal draw calls
  mergeStaticMeshes(group, [
    gabriadzeClock.mesh,
    animatedRefs.clockMinuteHand,
    animatedRefs.clockHourHand
  ]);

  function update(dt, elapsed) {
    gabriadzeClock.update(dt, elapsed);
    if (animatedRefs.clockMinuteHand) {
      animatedRefs.clockMinuteHand.rotation.z = -elapsed * 0.35;
    }
    if (animatedRefs.clockHourHand) {
      animatedRefs.clockHourHand.rotation.z = -elapsed * 0.05;
    }
  }

  return {
    group,
    triggerClockChime: gabriadzeClock.triggerChimeShow,
    update
  };
}
