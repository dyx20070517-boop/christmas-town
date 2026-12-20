import * as THREE from 'three';

/**
 * =========================================================================
 * PRO 3D MODELING KIT (Studio-Grade Procedural Geometry, PBR & Skinning)
 * Eliminates blocky BoxGeometry edges, flat sticker windows, floating gaps,
 * and exposed puppet joints across all buildings and playable characters!
 * =========================================================================
 */

const _geoCache = new Map();
const _texCache = new Map();

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

// =========================================================================
// 1. BEVELED / ROUNDED ARCHITECTURAL SOLIDS (Zero razor-sharp 90° edges!)
// =========================================================================
export function createRoundedBoxGeo(w, h, d, radius = 0.045, bevelSegs = 2) {
  const r = Math.min(radius, w * 0.22, h * 0.22, d * 0.22);
  const key = `rb:${w.toFixed(3)}:${h.toFixed(3)}:${d.toFixed(3)}:${r.toFixed(3)}:${bevelSegs}`;
  if (_geoCache.has(key)) return _geoCache.get(key);

  const shape = new THREE.Shape();
  const hw = w / 2 - r;
  const hh = h / 2 - r;
  shape.moveTo(-hw, -hh - r);
  shape.lineTo(hw, -hh - r);
  shape.quadraticCurveTo(hw + r, -hh - r, hw + r, -hh);
  shape.lineTo(hw + r, hh);
  shape.quadraticCurveTo(hw + r, hh + r, hw, hh + r);
  shape.lineTo(-hw, hh + r);
  shape.quadraticCurveTo(-hw - r, hh + r, -hw - r, hh);
  shape.lineTo(-hw - r, -hh);
  shape.quadraticCurveTo(-hw - r, -hh - r, -hw, -hh - r);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, d - r * 2),
    bevelEnabled: true,
    bevelThickness: r,
    bevelSize: r,
    bevelSegments: bevelSegs,
    curveSegments: 4
  });
  geo.center();
  _geoCache.set(key, geo);
  return geo;
}

// =========================================================================
// 2. BAKED-AO PBR PROCEDURAL TEXTURES & FLUFFY VELVET-SHEEN FUR MATERIALS
// =========================================================================
export function createAOPlasterTexture(baseHex, accentHex = '#000000', aoStrength = 0.24) {
  const key = `plaster:${baseHex}:${accentHex}:${aoStrength}`;
  if (_texCache.has(key)) return _texCache.get(key);
  const S = 512;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, S, S);

  // Fine hand-troweled European stucco grain at 512x512 resolution
  let seed = 1337;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < 3200; i++) {
    const x = rnd() * S;
    const y = rnd() * S;
    const rad = 1.5 + rnd() * 6.5;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,250,240,0.042)' : 'rgba(40,25,15,0.046)';
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 160; i++) {
    const x = rnd() * S;
    const y = rnd() * S;
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(255,248,236,0.06)' : 'rgba(45,30,18,0.05)';
    ctx.lineWidth = 2 + rnd() * 4;
    ctx.beginPath();
    ctx.arc(x, y, 16 + rnd() * 26, rnd() * Math.PI, rnd() * Math.PI + 1.2);
    ctx.stroke();
  }

  // Baked Ambient Occlusion gradient: soft darkening under eaves (top) & ground splash (bottom)
  const aoTop = ctx.createLinearGradient(0, 0, 0, 108);
  aoTop.addColorStop(0, `rgba(22,16,12,${aoStrength})`);
  aoTop.addColorStop(1, 'rgba(22,16,12,0)');
  ctx.fillStyle = aoTop;
  ctx.fillRect(0, 0, S, 108);

  const aoBot = ctx.createLinearGradient(0, 392, 0, S);
  aoBot.addColorStop(0, 'rgba(22,16,12,0)');
  aoBot.addColorStop(1, `rgba(22,16,12,${aoStrength * 1.15})`);
  ctx.fillStyle = aoBot;
  ctx.fillRect(0, 392, S, 120);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  _texCache.set(key, tex);
  return tex;
}

export function createAOBrickTexture(brickHex, mortarHex, rows = 12, cols = 6) {
  const key = `brick:${brickHex}:${mortarHex}:${rows}:${cols}`;
  if (_texCache.has(key)) return _texCache.get(key);
  const S = 512;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = mortarHex;
  ctx.fillRect(0, 0, S, S);

  const rh = S / rows;
  const cw = S / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const bx = col * cw + off + 3;
      const by = r * rh + 3;
      ctx.fillStyle = brickHex;
      ctx.fillRect(bx, by, cw - 6, rh - 6);
      // Natural per-brick tonal variation, kiln pits & bevel highlight
      const shade = ((r * 17 + col * 31) % 9) - 4;
      ctx.fillStyle = shade > 0 ? `rgba(255,245,230,${shade * 0.028})` : `rgba(20,10,8,${-shade * 0.032})`;
      ctx.fillRect(bx, by, cw - 6, rh - 6);
      ctx.fillStyle = 'rgba(255,250,240,0.09)';
      ctx.fillRect(bx, by, cw - 6, 3);
      ctx.fillStyle = 'rgba(18,10,6,0.12)';
      ctx.fillRect(bx, by + rh - 9, cw - 6, 3);
    }
  }
  const ao = ctx.createLinearGradient(0, 0, 0, S);
  ao.addColorStop(0, 'rgba(18,12,10,0.28)');
  ao.addColorStop(0.16, 'rgba(18,12,10,0)');
  ao.addColorStop(0.82, 'rgba(18,12,10,0)');
  ao.addColorStop(1, 'rgba(18,12,10,0.34)');
  ctx.fillStyle = ao;
  ctx.fillRect(0, 0, S, S);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  _texCache.set(key, tex);
  return tex;
}

export function createShingleRoofTexture(tileHex, grooveHex) {
  const key = `shingle:${tileHex}:${grooveHex}`;
  if (_texCache.has(key)) return _texCache.get(key);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = grooveHex;
  ctx.fillRect(0, 0, 256, 256);
  const rows = 10;
  const cols = 8;
  const rh = 256 / rows;
  const cw = 256 / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const x = col * cw + off;
      const y = r * rh;
      ctx.fillStyle = tileHex;
      ctx.beginPath();
      ctx.roundRect?.(x + 1.5, y + 1.5, cw - 3, rh - 2.5, [2, 2, 7, 7]);
      if (!ctx.roundRect) ctx.rect(x + 1.5, y + 1.5, cw - 3, rh - 2.5);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.07)';
      ctx.fillRect(x + 3, y + 2, cw - 6, 3);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  _texCache.set(key, tex);
  return tex;
}

export function createStripedAwningTexture(colorA, colorB, label = '', textColor = '#ffffff') {
  const key = `awn:${colorA}:${colorB}:${label}:${textColor}`;
  if (_texCache.has(key)) return _texCache.get(key);
  const c = makeCanvas(512, 192);
  const ctx = c.getContext('2d');
  const stripes = 12;
  const sw = 512 / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
    ctx.fillRect(i * sw, 0, sw + 1, 192);
  }
  // Subtle fabric fold shading
  const fold = ctx.createLinearGradient(0, 0, 0, 192);
  fold.addColorStop(0, 'rgba(0,0,0,0.22)');
  fold.addColorStop(0.5, 'rgba(255,255,255,0.05)');
  fold.addColorStop(1, 'rgba(0,0,0,0.26)');
  ctx.fillStyle = fold;
  ctx.fillRect(0, 0, 512, 192);

  if (label) {
    ctx.fillStyle = colorA;
    ctx.fillRect(0, 134, 512, 58);
    ctx.fillStyle = textColor;
    ctx.font = 'bold 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 256, 163);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _texCache.set(key, tex);
  return tex;
}

let _furBumpTex = null;
export function getSoftFurBumpTexture() {
  if (_furBumpTex) return _furBumpTex;
  if (typeof document === 'undefined') return null;
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 2000; i++) {
    const x = Math.random() * 128;
    const y = Math.random() * 128;
    const v = 86 + Math.floor(Math.random() * 136);
    ctx.strokeStyle = `rgb(${v},${v},${v})`;
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 2.5, y + 3.5 + Math.random() * 4.5);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  _furBumpTex = tex;
  return tex;
}

/**
 * Pixar/Nintendo-style Plush Velvet-Sheen Fur Material!
 * Uses MeshPhysicalMaterial `sheen` so animal silhouettes glow with soft backlit fuzz!
 */
export function createPlushFurMaterial(colorHex, {
  roughness = 0.9,
  sheen = 0.88,
  sheenRoughness = 0.65,
  sheenColor = null,
  emissive = 0x000000,
  emissiveIntensity = 0
} = {}) {
  const baseCol = new THREE.Color(colorHex);
  const rimCol = sheenColor ? new THREE.Color(sheenColor) : baseCol.clone().lerp(new THREE.Color(0xfff8ee), 0.52);
  const bump = getSoftFurBumpTexture();
  return new THREE.MeshPhysicalMaterial({
    color: baseCol,
    roughness,
    metalness: 0.0,
    sheen,
    sheenRoughness,
    sheenColor: rimCol,
    emissive,
    emissiveIntensity,
    ...(bump ? { bumpMap: bump, bumpScale: 0.016 } : {})
  });
}

// =========================================================================
// 3. 5-LAYER TRUE RECESSED ARCHITECTURAL WINDOWS & DOORS (Zero flat stickers!)
// =========================================================================
export function createInteriorGlassTexture(variant = 'warm') {
  const key = `win:${variant}`;
  if (_texCache.has(key)) return _texCache.get(key);
  const c = makeCanvas(192, 256);
  const ctx = c.getContext('2d');

  const g = ctx.createRadialGradient(96, 118, 12, 96, 128, 145);
  if (variant === 'menagerie') {
    g.addColorStop(0, '#c8f2f5');
    g.addColorStop(0.55, '#68b4be');
    g.addColorStop(1, '#265864');
  } else {
    g.addColorStop(0, '#fff9dc');
    g.addColorStop(0.52, '#ffd076');
    g.addColorStop(1, '#b6621e');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 192, 256);

  // Subtle silhouetted interior storytelling props for authentic depth!
  ctx.fillStyle = 'rgba(58, 28, 14, 0.42)';
  if (variant === 'books') {
    for (let row = 0; row < 4; row++) {
      const ry = 42 + row * 52;
      ctx.fillRect(14, ry + 34, 164, 6);
      for (let b = 0; b < 9; b++) {
        const bh = 22 + ((row * 7 + b * 13) % 14);
        ctx.fillStyle = b % 3 === 0 ? 'rgba(130,36,28,0.52)' : b % 3 === 1 ? 'rgba(38,68,110,0.52)' : 'rgba(72,46,24,0.48)';
        ctx.fillRect(18 + b * 17, ry + 34 - bh, 13, bh);
      }
    }
  } else if (variant === 'robes') {
    // Two wizard robes on dressmaker mannequins
    ctx.fillStyle = 'rgba(52, 42, 82, 0.72)';
    ctx.beginPath(); ctx.moveTo(62, 92); ctx.lineTo(36, 224); ctx.lineTo(88, 224); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(198, 142, 34, 0.72)';
    ctx.beginPath(); ctx.moveTo(130, 92); ctx.lineTo(104, 224); ctx.lineTo(156, 224); ctx.closePath(); ctx.fill();
  } else if (variant === 'owl') {
    // Perched barn owl silhouette + hanging cages
    ctx.fillStyle = 'rgba(64, 42, 24, 0.72)';
    ctx.beginPath(); ctx.ellipse(98, 162, 24, 38, 0.12, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(96, 118, 19, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(58, 196, 86, 8);
  } else if (variant === 'bakery') {
    for (let row = 0; row < 3; row++) {
      const ry = 68 + row * 56;
      ctx.fillStyle = 'rgba(84, 42, 18, 0.45)';
      ctx.fillRect(16, ry + 18, 160, 7);
      for (let k = 0; k < 3; k++) {
        ctx.fillStyle = 'rgba(196, 108, 28, 0.65)';
        ctx.beginPath(); ctx.ellipse(48 + k * 48, ry + 6, 20, 14, 0, 0, Math.PI * 2); ctx.fill();
      }
    }
  } else if (variant === 'menagerie') {
    // Stylized magical creature / skeleton silhouette inside exhibition window
    ctx.strokeStyle = 'rgba(248, 244, 232, 0.85)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(36, 115); ctx.quadraticCurveTo(96, 92, 152, 146);
    ctx.stroke();
    for (let r = 0; r < 5; r++) {
      ctx.beginPath(); ctx.moveTo(72 + r * 14, 106); ctx.lineTo(68 + r * 14, 146); ctx.stroke();
    }
  } else {
    // Soft draped curtains framing warm room
    ctx.fillStyle = 'rgba(92, 34, 24, 0.35)';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(54, 0); ctx.quadraticCurveTo(22, 128, 34, 256); ctx.lineTo(0, 256); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(192, 0); ctx.lineTo(138, 0); ctx.quadraticCurveTo(170, 128, 158, 256); ctx.lineTo(192, 256); ctx.closePath(); ctx.fill();
  }

  // Soft interior window-edge AO shadow
  const vignette = ctx.createLinearGradient(0, 0, 0, 256);
  vignette.addColorStop(0, 'rgba(30,14,6,0.34)');
  vignette.addColorStop(0.18, 'rgba(30,14,6,0)');
  vignette.addColorStop(0.84, 'rgba(30,14,6,0)');
  vignette.addColorStop(1, 'rgba(30,14,6,0.3)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 192, 256);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _texCache.set(key, tex);
  return tex;
}

export function addRecessedWindow(parent, {
  x = 0,
  y = 0,
  z = 0,
  w = 0.72,
  h = 0.96,
  arched = false,
  variant = 'warm',
  frameMat,
  sillMat = null,
  flowerBox = false,
  awningMat = null
}) {
  const g = new THREE.Group();
  g.position.set(x, y, z);

  const fMat = frameMat;
  const sMat = sillMat || frameMat;
  const roomD = 0.42;
  const frameT = 0.068;
  const revealD = 0.12;
  const innerW = Math.max(0.2, w - frameT * 1.4);
  const innerH = Math.max(0.2, h - frameT * 1.4);

  // 1. TRUE 3D RECESSED INTERIOR ROOM BOX (plus flush front warm-glow interior pane so opaque wall boxes never occlude the glow)
  const glTex = createInteriorGlassTexture(variant);
  const interiorWallMat = new THREE.MeshStandardMaterial({
    color: variant === 'menagerie' ? 0xffe8a8 : 0xffe6a6,
    emissive: variant === 'menagerie' ? 0xffcb66 : 0xffbd48,
    emissiveMap: glTex,
    emissiveIntensity: variant === 'menagerie' ? 1.65 : 1.75,
    roughness: 0.45,
    side: THREE.BackSide
  });
  const roomBox = new THREE.Mesh(new THREE.BoxGeometry(innerW, innerH, roomD), interiorWallMat);
  roomBox.position.z = -roomD * 0.5 + 0.01;
  g.add(roomBox);

  const backdropMat = new THREE.MeshStandardMaterial({
    map: glTex,
    color: 0xffffff,
    emissive: variant === 'menagerie' ? 0x8ce8ee : 0xffbe4a,
    emissiveMap: glTex,
    emissiveIntensity: variant === 'menagerie' ? 1.55 : 1.7,
    roughness: 0.25
  });
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(innerW, innerH), backdropMat);
  backdrop.position.z = 0.028;
  g.add(backdrop);

  if (arched) {
    const archGlass = new THREE.Mesh(new THREE.CircleGeometry(w * 0.42, 16, 0, Math.PI), backdropMat);
    archGlass.position.set(0, h * 0.42, 0.029);
    g.add(archGlass);
  }

  // Tiny warm glowing interior ceiling lamp inside the room
  const lampBulb = new THREE.Mesh(
    new THREE.SphereGeometry(Math.min(0.055, innerW * 0.12), 8, 6),
    new THREE.MeshStandardMaterial({ color: 0xfff8dc, emissive: 0xffd268, emissiveIntensity: 2.2 })
  );
  lampBulb.position.set(0, innerH * 0.34, -roomD * 0.45);
  g.add(lampBulb);

  // Real 3D miniature interior props visible inside the room!
  const woodProp = new THREE.MeshStandardMaterial({ color: 0x6b4024, roughness: 0.76 });
  if (variant === 'books') {
    for (let row = 0; row < 2; row++) {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(innerW * 0.85, 0.025, 0.1), woodProp);
      shelf.position.set(0, -innerH * 0.2 + row * innerH * 0.32, -roomD * 0.68);
      g.add(shelf);
      for (let b = -2; b <= 2; b++) {
        const book = new THREE.Mesh(
          new THREE.BoxGeometry(innerW * 0.12, innerH * 0.18, 0.08),
          new THREE.MeshStandardMaterial({ color: [0xa62c2c, 0x2c568a, 0x2c784c, 0xc88e2c][(b + 4 + row) % 4], roughness: 0.7 })
        );
        book.position.set(b * innerW * 0.14, -innerH * 0.1 + row * innerH * 0.32, -roomD * 0.66);
        g.add(book);
      }
    }
  } else if (variant === 'bakery') {
    const counter = new THREE.Mesh(new THREE.BoxGeometry(innerW * 0.86, innerH * 0.22, 0.18), woodProp);
    counter.position.set(0, -innerH * 0.34, -roomD * 0.52);
    g.add(counter);
    const breadMat = new THREE.MeshStandardMaterial({ color: 0xd98a36, roughness: 0.65 });
    [-0.22, 0, 0.22].forEach((bx) => {
      const loaf = new THREE.Mesh(new THREE.SphereGeometry(Math.min(0.075, innerW * 0.14), 8, 6), breadMat);
      loaf.scale.set(1.2, 0.75, 0.9);
      loaf.position.set(bx * innerW, -innerH * 0.18, -roomD * 0.5);
      g.add(loaf);
    });
  } else if (variant === 'robes') {
    [[-0.22, 0x3b345c], [0.22, 0xd49e32]].forEach(([rx, col]) => {
      const robe = new THREE.Mesh(new THREE.ConeGeometry(innerW * 0.18, innerH * 0.58, 8), new THREE.MeshStandardMaterial({ color: col, roughness: 0.75 }));
      robe.position.set(rx * innerW, -innerH * 0.12, -roomD * 0.52);
      g.add(robe);
    });
  } else if (variant === 'owl') {
    const perch = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, innerW * 0.75, 6), woodProp);
    perch.rotation.z = Math.PI / 2;
    perch.position.set(0, -innerH * 0.16, -roomD * 0.52);
    const owlBody = new THREE.Mesh(new THREE.SphereGeometry(innerW * 0.16, 10, 8), new THREE.MeshStandardMaterial({ color: 0xc29e74, roughness: 0.85 }));
    owlBody.scale.set(0.85, 1.3, 0.85);
    owlBody.position.set(0, -innerH * 0.02, -roomD * 0.52);
    g.add(perch, owlBody);
  } else {
    // Cozy warm interior table + glowing table lamp + side drapes
    const tbl = new THREE.Mesh(new THREE.CylinderGeometry(innerW * 0.22, innerW * 0.16, innerH * 0.22, 10), woodProp);
    tbl.position.set(0, -innerH * 0.32, -roomD * 0.55);
    const shade = new THREE.Mesh(
      new THREE.ConeGeometry(innerW * 0.14, innerH * 0.14, 10),
      new THREE.MeshStandardMaterial({ color: 0xffe49c, emissive: 0xffc048, emissiveIntensity: 1.4 })
    );
    shade.position.set(0, -innerH * 0.1, -roomD * 0.55);
    g.add(tbl, shade);
  }

  // Cute miniature 3D interior person + festive mini Christmas tree visible inside the warm room!
  if (innerW >= 0.36 && innerH >= 0.45) {
    const person = new THREE.Group();
    const coatCol = [0x9e2a34, 0x2a5478, 0x3b6e44, 0x7a482c][Math.abs(Math.round(x * 10 + y * 10)) % 4];
    const pCoat = new THREE.Mesh(
      new THREE.CylinderGeometry(innerW * 0.07, innerW * 0.11, innerH * 0.24, 8),
      new THREE.MeshStandardMaterial({ color: coatCol, roughness: 0.72 })
    );
    const pHead = new THREE.Mesh(
      new THREE.SphereGeometry(innerW * 0.072, 8, 6),
      new THREE.MeshStandardMaterial({ color: 0xffd2b3, roughness: 0.6 })
    );
    pHead.position.y = innerH * 0.16;
    person.add(pCoat, pHead);
    person.position.set(innerW * 0.22, -innerH * 0.2, -roomD * 0.58);
    g.add(person);

    // Tiny glowing Christmas tree / festive star ornament inside the room!
    const miniTree = new THREE.Mesh(
      new THREE.ConeGeometry(innerW * 0.11, innerH * 0.28, 7),
      new THREE.MeshStandardMaterial({ color: 0x246238, roughness: 0.8 })
    );
    miniTree.position.set(-innerW * 0.26, -innerH * 0.26, -roomD * 0.62);
    const miniStar = new THREE.Mesh(
      new THREE.SphereGeometry(0.025, 6, 6),
      new THREE.MeshStandardMaterial({ color: 0xffe488, emissive: 0xffcc44, emissiveIntensity: 2.0 })
    );
    miniStar.position.set(-innerW * 0.26, -innerH * 0.1, -roomD * 0.62);
    g.add(miniTree, miniStar);
  }

  // 2. TRUE SEMI-TRANSPARENT GLASS PANE (Lets you see warm glowing interior while catching subtle highlights)
  const glassMat = new THREE.MeshStandardMaterial({
    color: variant === 'menagerie' ? 0xdff6fa : 0xfff4d8,
    emissive: variant === 'menagerie' ? 0xffcb6e : 0xffbe52,
    emissiveIntensity: 0.62,
    transparent: true,
    opacity: 0.34,
    roughness: 0.08,
    metalness: 0.18,
    depthWrite: false
  });
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(innerW, innerH), glassMat);
  glass.position.z = 0.036;
  g.add(glass);

  // 3. Outer beveled stone/wood surround rails (left, right, top)
  [-1, 1].forEach((s) => {
    const jamb = new THREE.Mesh(createRoundedBoxGeo(frameT, h + 0.02, revealD, 0.015, 1), fMat);
    jamb.position.set(s * (w / 2 - frameT * 0.35), 0, revealD * 0.35);
    g.add(jamb);
  });
  const headTrim = new THREE.Mesh(createRoundedBoxGeo(w + 0.08, frameT * 1.15, revealD + 0.04, 0.018, 1), fMat);
  headTrim.position.set(0, h / 2 + 0.01, revealD * 0.42);
  g.add(headTrim);

  if (arched) {
    const archCrown = new THREE.Mesh(new THREE.TorusGeometry(w * 0.44, frameT * 0.52, 8, 16, Math.PI), fMat);
    archCrown.position.set(0, h * 0.42, revealD * 0.45);
    const keystone = new THREE.Mesh(createRoundedBoxGeo(0.11, 0.14, revealD + 0.06, 0.015, 1), sMat);
    keystone.position.set(0, h * 0.42 + w * 0.44, revealD * 0.5);
    g.add(archCrown, keystone);
  }

  // 4. Projecting stone windowsill + soft winter snow dusting on top of the sill!
  const sill = new THREE.Mesh(createRoundedBoxGeo(w + 0.14, 0.075, revealD + 0.09, 0.018, 1), sMat);
  sill.position.set(0, -h / 2 - 0.02, revealD * 0.55);
  g.add(sill);
  addSnowCap(g, { x: 0, y: -h / 2 + 0.025, z: revealD * 0.62, w: w + 0.1, h: 0.042, d: revealD + 0.05 });

  // 5. True 3D projecting muntin cross-bars in front of semi-transparent glass
  const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.024, innerH, 0.03), fMat);
  vBar.position.z = 0.04;
  const hBar1 = new THREE.Mesh(new THREE.BoxGeometry(innerW, 0.024, 0.03), fMat);
  hBar1.position.set(0, h * 0.14, 0.04);
  const hBar2 = new THREE.Mesh(new THREE.BoxGeometry(innerW, 0.024, 0.03), fMat);
  hBar2.position.set(0, -h * 0.16, 0.04);
  g.add(vBar, hBar1, hBar2);

  if (flowerBox) {
    const box = new THREE.Mesh(createRoundedBoxGeo(w + 0.04, 0.13, 0.18, 0.02, 1), woodProp);
    box.position.set(0, -h / 2 - 0.1, revealD + 0.04);
    // Real petal-by-petal flowers & leaf-by-leaf sprays inside every flower box!
    const flowers = createRealFlowerCluster({ petalColor: 0xf4a8bc, leafColor: 0x3b6e3c, blossoms: 3, spread: w * 0.34, scale: 0.72 });
    flowers.position.set(0, -h / 2 - 0.02, revealD + 0.06);
    g.add(box, flowers);
  }

  if (awningMat) {
    const awn = new THREE.Mesh(createRoundedBoxGeo(w + 0.1, 0.06, 0.34, 0.015, 1), awningMat);
    awn.rotation.x = 0.42;
    awn.position.set(0, h / 2 - 0.04, revealD + 0.1);
    const awnSnow = new THREE.Mesh(createRoundedBoxGeo(w + 0.06, 0.04, 0.28, 0.015, 1), getSnowDustingMat());
    awnSnow.rotation.x = 0.42;
    awnSnow.position.set(0, h / 2 + 0.0, revealD + 0.11);
    g.add(awn, awnSnow);
  }

  parent.add(g);
  return g;
}

export function addRecessedDoor(parent, {
  x = 0,
  y = 0,
  z = 0,
  w = 0.74,
  h = 1.38,
  doorMat,
  frameMat,
  glassTop = true
}) {
  const g = new THREE.Group();
  g.position.set(x, y, z);

  const brass = new THREE.MeshStandardMaterial({ color: 0xf0c858, roughness: 0.24, metalness: 0.86 });
  const frameT = 0.08;
  const revealD = 0.14;

  // Stone threshold step grounded cleanly at y = 0
  const step = new THREE.Mesh(createRoundedBoxGeo(w + 0.24, 0.1, 0.28, 0.02, 1), frameMat);
  step.position.set(0, 0.05, 0.08);
  g.add(step);

  // Recessed timber door leaf
  const leaf = new THREE.Mesh(createRoundedBoxGeo(w - frameT, h - 0.08, 0.06, 0.015, 1), doorMat);
  leaf.position.set(0, h / 2 + 0.02, 0.01);
  g.add(leaf);

  if (glassTop) {
    const glTex = createInteriorGlassTexture('warm');
    const gl = new THREE.Mesh(
      new THREE.PlaneGeometry(w * 0.56, h * 0.36),
      new THREE.MeshStandardMaterial({ map: glTex, emissive: 0xffc86a, emissiveMap: glTex, emissiveIntensity: 0.85, roughness: 0.2 })
    );
    gl.position.set(0, h * 0.66, 0.048);
    g.add(gl);
  }

  // Outer stone/wood door surround
  [-1, 1].forEach((s) => {
    const col = new THREE.Mesh(createRoundedBoxGeo(frameT, h + 0.04, revealD, 0.018, 1), frameMat);
    col.position.set(s * (w / 2 - frameT * 0.25), h / 2 + 0.02, revealD * 0.38);
    g.add(col);
  });
  const lintel = new THREE.Mesh(createRoundedBoxGeo(w + 0.14, 0.11, revealD + 0.05, 0.02, 1), frameMat);
  lintel.position.set(0, h + 0.05, revealD * 0.45);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), brass);
  knob.position.set(w * 0.28, h * 0.46, 0.07);
  g.add(lintel, knob);

  parent.add(g);
  return g;
}

// =========================================================================
// 4. GROUND-HUGGING STONE PLINTH FOUNDATION (Eliminates ALL slope gaps!)
// =========================================================================
export function addFoundationPlinth(parent, w, d, plinthH = 0.26, mat = null) {
  const stoneMat = mat || new THREE.MeshStandardMaterial({
    map: createAOBrickTexture('#7a7268', '#4a443e', 3, 6),
    roughness: 0.88
  });
  // Extends from y = -0.28 up to y = plinthH so sloped ground NEVER shows a gap underneath!
  const totalH = plinthH + 0.28;
  const plinth = new THREE.Mesh(createRoundedBoxGeo(w + 0.14, totalH, d + 0.14, 0.035, 2), stoneMat);
  plinth.position.y = plinthH - totalH / 2;
  plinth.receiveShadow = true;
  parent.add(plinth);
  return plinth;
}

// =========================================================================
// 5. ORGANIC SEAMLESS SKINNED MESH LIMBS & TAPERED LOFTED CURVES (Zero exposed joints!)
// =========================================================================

/**
 * Creates a TRUE 2-bone smooth-weighted THREE.SkinnedMesh limb!
 * Upper bone (hip/shoulder) -> Lower bone (knee/elbow) with continuous Gaussian vertex skinning
 * across the bend zone so limbs bend organically with ZERO exposed spheres or cracks!
 */
export function createSkinnedLimb({
  upperLen = 0.24,
  lowerLen = 0.22,
  rTop = 0.088,
  rMid = 0.068,
  rBot = 0.056,
  material,
  pawMat = null,
  radialSegs = 12,
  heightSegs = 14
}) {
  const totalLen = upperLen + lowerLen;
  const geo = new THREE.CylinderGeometry(rTop, rBot, totalLen, radialSegs, heightSegs, false);
  // Shift geometry so y = 0 is the hip/shoulder origin and y = -totalLen is the ankle/wrist
  geo.translate(0, -totalLen / 2, 0);

  // Sculpt organic tapering & subtle muscular/plush profile + compute smooth skin weights
  const pos = geo.attributes.position;
  const skinIndices = [];
  const skinWeights = [];
  const kneeY = -upperLen;
  const blendZone = totalLen * 0.24;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = THREE.MathUtils.clamp(-y / totalLen, 0, 1);

    // Organic plush profile: slightly fuller at upper thigh/shoulder so it merges invisibly into torso!
    const targetR = t < 0.5
      ? THREE.MathUtils.lerp(rTop, rMid, t * 2)
      : THREE.MathUtils.lerp(rMid, rBot, (t - 0.5) * 2);
    const curR = Math.hypot(x, z);
    if (curR > 1e-4) {
      const scale = targetR / curR;
      pos.setX(i, x * scale);
      pos.setZ(i, z * scale);
    }

    // Smooth S-curve weight transition between Bone 0 (Upper) and Bone 1 (Lower) around kneeY!
    const d = (kneeY - y) / blendZone; // < 0 above knee, > 0 below knee
    const wLower = THREE.MathUtils.smoothstep(d, -1, 1);
    const wUpper = 1 - wLower;
    skinIndices.push(0, 1, 0, 0);
    skinWeights.push(wUpper, wLower, 0, 0);
  }

  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
  geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));
  geo.computeVertexNormals();

  const upperBone = new THREE.Bone();
  upperBone.position.set(0, 0, 0);
  const lowerBone = new THREE.Bone();
  lowerBone.position.set(0, -upperLen, 0);
  upperBone.add(lowerBone);

  const skeleton = new THREE.Skeleton([upperBone, lowerBone]);
  const skinnedMesh = new THREE.SkinnedMesh(geo, material);
  skinnedMesh.castShadow = true;
  skinnedMesh.add(upperBone);
  skinnedMesh.bind(skeleton);

  // Attach rounded plush paw/boot directly to lowerBone so it follows ankle seamlessly!
  if (pawMat) {
    const paw = new THREE.Mesh(new THREE.SphereGeometry(rBot * 1.18, 12, 10), pawMat);
    paw.scale.set(1.06, 0.72, 1.48);
    paw.position.set(0, -lowerLen + rBot * 0.2, rBot * 0.45);
    paw.castShadow = true;
    lowerBone.add(paw);
  }

  return {
    mesh: skinnedMesh,
    hipPivot: upperBone,
    kneePivot: lowerBone,
    shoulderPivot: upperBone,
    elbowPivot: lowerBone
  };
}

/**
 * Generates a smooth, organically sculpted seamless torso/body mesh via LatheGeometry + subtle oval shaping!
 * Eliminates stacking disconnected spheres for waist, belly, chest, and neck!
 */
export function createOrganicLatheBody(profilePoints, {
  segments = 20,
  scaleX = 1.0,
  scaleZ = 1.0
} = {}) {
  const pts = profilePoints.map(([r, y]) => new THREE.Vector2(Math.max(0.001, r), y));
  const geo = new THREE.LatheGeometry(pts, segments);
  if (scaleX !== 1.0 || scaleZ !== 1.0) {
    geo.scale(scaleX, 1.0, scaleZ);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Variable-Radius Tapered Curve Tube Geometry (for lush organic tails, scarves, vines & ribbons!)
 */
export function createTaperedCurveGeo(points, radiusFn, tubularSegs = 20, radialSegs = 10) {
  const curve = new THREE.CatmullRomCurve3(points);
  const frames = curve.computeFrenetFrames(tubularSegs, false);
  const verts = [];
  const indices = [];

  for (let i = 0; i <= tubularSegs; i++) {
    const t = i / tubularSegs;
    const pt = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const r = Math.max(0.002, radiusFn(t));

    for (let j = 0; j <= radialSegs; j++) {
      const ang = (j / radialSegs) * Math.PI * 2;
      const sin = Math.sin(ang);
      const cos = -Math.cos(ang);
      const vx = pt.x + r * (cos * N.x + sin * B.x);
      const vy = pt.y + r * (cos * N.y + sin * B.y);
      const vz = pt.z + r * (cos * N.z + sin * B.z);
      verts.push(vx, vy, vz);
    }
  }

  const stride = radialSegs + 1;
  for (let i = 0; i < tubularSegs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}


// =========================================================================
// 6. REAL PETAL-BY-PETAL 3D FLOWERS & LEAF-BY-LEAF BOTANICAL FOLIAGE (ZERO SPHERES!)
// =========================================================================
let _petalGeo = null;
function getCuppedPetalGeo() {
  if (_petalGeo) return _petalGeo;
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(0.055, 0.03, 0.068, 0.11, 0, 0.145);
  s.bezierCurveTo(-0.068, 0.11, -0.055, 0.03, 0, 0);
  const geo = new THREE.ShapeGeometry(s, 6);
  // Gently cup the petal in Z so it catches real 3D light!
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, -(x * x) * 2.2 + Math.sin((y / 0.145) * Math.PI) * 0.022);
  }
  geo.computeVertexNormals();
  _petalGeo = geo;
  return geo;
}

let _leafGeo = null;
function getSculptedLeafGeo() {
  if (_leafGeo) return _leafGeo;
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(0.065, 0.05, 0.075, 0.15, 0, 0.24);
  s.bezierCurveTo(-0.075, 0.15, -0.065, 0.05, 0, 0);
  const geo = new THREE.ShapeGeometry(s, 6);
  // Natural V-fold midrib + gentle downward arch along the leaf blade
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, Math.abs(x) * 0.28 - (y * y) * 0.45);
  }
  geo.computeVertexNormals();
  _leafGeo = geo;
  return geo;
}

/**
 * Builds a real petal-by-petal 3D blossom (5–6 individually cupped petals + golden stamen center)
 * surrounded by real angled botanical leaves — ZERO sphere blobs!
 */
export function createRealFlowerCluster({
  petalColor = 0xf5a8bc,
  leafColor = 0x3b6e3c,
  blossoms = 4,
  spread = 0.22,
  scale = 1.0
} = {}) {
  const g = new THREE.Group();
  const petalGeo = getCuppedPetalGeo();
  const leafGeo = getSculptedLeafGeo();
  const petalMat = new THREE.MeshStandardMaterial({
    color: petalColor,
    roughness: 0.62,
    side: THREE.DoubleSide
  });
  const leafMat = new THREE.MeshStandardMaterial({
    color: leafColor,
    roughness: 0.72,
    side: THREE.DoubleSide
  });
  const stamenMat = new THREE.MeshStandardMaterial({
    color: 0xffd24c,
    emissive: 0x9e6c10,
    emissiveIntensity: 0.35,
    roughness: 0.4
  });

  // Base fan of individually angled pointed leaves
  const leafCount = Math.max(5, blossoms * 2);
  for (let l = 0; l < leafCount; l++) {
    const a = (l / leafCount) * Math.PI * 2 + 0.3;
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.scale.setScalar(0.85 * scale);
    leaf.position.set(Math.cos(a) * spread * 0.35, -0.01, Math.sin(a) * spread * 0.35);
    leaf.rotation.set(0.65 + (l % 2) * 0.25, a, 0);
    g.add(leaf);
  }

  // Individual multi-petal blossoms
  for (let b = 0; b < blossoms; b++) {
    const flower = new THREE.Group();
    const ba = (b / Math.max(1, blossoms)) * Math.PI * 2;
    const br = b === 0 ? 0 : spread * (0.45 + (b % 2) * 0.25);
    flower.position.set(Math.cos(ba) * br, 0.03 + (b % 3) * 0.035, Math.sin(ba) * br);
    flower.rotation.set((b % 2 === 0 ? 0.35 : -0.25), ba, 0);

    const petals = 5;
    for (let p = 0; p < petals; p++) {
      const pa = (p / petals) * Math.PI * 2;
      const pm = new THREE.Mesh(petalGeo, petalMat);
      pm.scale.setScalar(0.75 * scale);
      pm.rotation.set(-0.55, 0, pa);
      flower.add(pm);
    }
    const center = new THREE.Mesh(new THREE.SphereGeometry(0.026 * scale, 6, 6), stamenMat);
    center.position.y = 0.01;
    flower.add(center);
    g.add(flower);
  }
  return g;
}

/**
 * Builds a real leaf-by-leaf botanical vine / shrub / tree canopy spray (ZERO green spheres!)
 */
export function createRealLeafSpray({
  leafColor = 0x457d42,
  count = 14,
  spreadX = 0.35,
  spreadY = 0.24,
  spreadZ = 0.28,
  leafScale = 1.0,
  berriesColor = null
} = {}) {
  const g = new THREE.Group();
  const leafGeo = getSculptedLeafGeo();
  const leafMat = new THREE.MeshStandardMaterial({
    color: leafColor,
    roughness: 0.72,
    side: THREE.DoubleSide
  });

  for (let i = 0; i < count; i++) {
    const t = i / Math.max(1, count);
    const phi = i * 2.39996;
    const r = Math.sqrt(t);
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.scale.setScalar(leafScale * (0.78 + (i % 3) * 0.14));
    leaf.position.set(
      Math.cos(phi) * r * spreadX,
      (Math.sin(i * 1.7) * 0.5 + 0.1) * spreadY,
      Math.sin(phi) * r * spreadZ
    );
    leaf.rotation.set(
      0.4 + Math.sin(i * 2.1) * 0.65,
      phi + Math.PI * 0.5,
      Math.cos(i * 1.3) * 0.45
    );
    g.add(leaf);
  }

  if (berriesColor) {
    const bMat = new THREE.MeshStandardMaterial({ color: berriesColor, roughness: 0.35 });
    for (let k = 0; k < Math.max(3, Math.floor(count / 3)); k++) {
      const a = k * 2.1;
      const berry = new THREE.Mesh(new THREE.SphereGeometry(0.036 * leafScale, 8, 6), bMat);
      berry.position.set(Math.cos(a) * spreadX * 0.65, (k % 3 - 1) * spreadY * 0.35, Math.sin(a) * spreadZ * 0.65);
      g.add(berry);
    }
  }
  return g;
}

// =========================================================================
// 7. SCULPTED THICK MINIATURE-VILLAGE SNOW DRIFTS (Image 4 Reference!)
//    Plush undulating snow pillows, overhanging eave lips & soft crystalline texture
// =========================================================================
let _snowDriftMat = null;
function createSculptedSnowTex() {
  const key = 'sculptedSnowTex';
  if (_texCache.has(key)) return _texCache.get(key);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f6f9ff';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 650; i++) {
    const x = (i * 53.7) % 256;
    const y = (i * 97.1) % 256;
    const r = 1.5 + (i % 5) * 1.4;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.85)' : i % 3 === 1 ? 'rgba(208,224,246,0.34)' : 'rgba(235,244,255,0.55)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  _texCache.set(key, tex);
  return tex;
}

export function getSnowDustingMat() {
  if (_snowDriftMat) return _snowDriftMat;
  _snowDriftMat = new THREE.MeshStandardMaterial({
    map: createSculptedSnowTex(),
    color: 0xf8fbff,
    roughness: 0.68,
    metalness: 0.03,
    emissive: 0x1a2842,
    emissiveIntensity: 0.22
  });
  return _snowDriftMat;
}

/**
 * Builds an Image-4 thick sculpted snow drift with undulating pillowy ridges,
 * soft rounded edges, and a natural drooping front snow lip (never a flat box!).
 */
export function addSnowCap(parent, { x = 0, y = 0, z = 0, w = 1.0, h = 0.08, d = 0.3, thick = false } = {}) {
  const effH = thick ? Math.max(h * 1.65, 0.14) : Math.max(h * 1.28, 0.065);
  const segX = w > 1.2 ? 12 : 8;
  const segZ = d > 0.6 ? 6 : 4;
  const geo = new THREE.BoxGeometry(w, effH, d, segX, 3, segZ);
  const pos = geo.attributes.position;
  const hw = w * 0.5;
  const hh = effH * 0.5;
  const hd = d * 0.5;

  for (let i = 0; i < pos.count; i++) {
    let vx = pos.getX(i);
    let vy = pos.getY(i);
    let vz = pos.getZ(i);

    const nx = hw > 1e-4 ? vx / hw : 0; // -1..1
    const nz = hd > 1e-4 ? vz / hd : 0; // -1..1
    const edgeFade = Math.max(0, 1 - nx * nx * 0.85) * Math.max(0, 1 - nz * nz * 0.72);

    // Organic pillowy snow-drift undulation across top & gentle overhanging front lip
    const wave =
      Math.sin(vx * 3.4 + vz * 2.1 + x * 1.7) * 0.32 +
      Math.cos(vx * 6.1 - vz * 3.8 + z * 1.3) * 0.18;

    if (vy > 0) {
      // Plush domed top profile (thicker in middle, gently rolling hills like Image 4!)
      vy = vy * (0.52 + edgeFade * 0.88) + Math.max(0, wave) * effH * 0.55 * (0.35 + edgeFade * 0.65);
    } else if (nz > 0.55) {
      // Natural thick drooping snow lip overhanging the front roof eave / sill!
      const lipDrop = (0.35 + Math.sin(vx * 4.5 + x) * 0.3) * effH * 0.58 * (1 - nx * nx * 0.5);
      vy -= Math.max(0, lipDrop);
      vz += effH * 0.18;
    }

    // Softly round outer corners so there are ZERO sharp boxy edges
    const cornerT = Math.min(1, Math.hypot(nx, nz));
    if (cornerT > 0.85) {
      const pull = 1 - (cornerT - 0.85) * 0.25;
      vx *= pull;
      vz *= pull;
    }

    pos.setXYZ(i, vx, vy, vz);
  }
  geo.computeVertexNormals();

  const cap = new THREE.Mesh(geo, getSnowDustingMat());
  cap.position.set(x, y + effH * 0.12, z);
  cap.receiveShadow = true;
  parent.add(cap);
  return cap;
}

// =========================================================================
// 7B. IMAGE-2 HOUNDSTOOTH BIG-BOW CHRISTMAS WREATH (千鸟格大蝴蝶结圣诞花环)
// =========================================================================
let _houndstoothTex = null;
export function createHoundstoothRibbonTexture() {
  if (_houndstoothTex) return _houndstoothTex;
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f6eedc';
  ctx.fillRect(0, 0, 256, 256);

  const cell = 32;
  ctx.fillStyle = '#9e1c24';
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const x = col * cell;
      const y = row * cell;
      if ((row + col) % 2 === 0) {
        // Classic houndstooth tooth silhouette
        ctx.beginPath();
        ctx.moveTo(x, y + cell * 0.5);
        ctx.lineTo(x + cell * 0.5, y);
        ctx.lineTo(x + cell, y);
        ctx.lineTo(x + cell * 0.5, y + cell * 0.5);
        ctx.lineTo(x + cell, y + cell * 0.5);
        ctx.lineTo(x + cell, y + cell);
        ctx.lineTo(x + cell * 0.5, y + cell);
        ctx.lineTo(x, y + cell * 0.5);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + cell * 0.5, y);
        ctx.lineTo(x, y + cell * 0.5);
        ctx.closePath();
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.4, 1.2);
  tex.colorSpace = THREE.SRGBColorSpace;
  _houndstoothTex = tex;
  return tex;
}

/**
 * Builds Image 2's festive Houndstooth-Bow Christmas Wreath:
 * - Fluffy pine-needle & frosted silver tinsel ring
 * - Large red-and-cream houndstooth ribbon bow with notched hanging tails at top
 * - Prominent hanging golden bell inside the wreath center
 * - Natural brown pinecone, crimson velvet berries, white snowflake, gold Merry Christmas charm,
 *   slender red bow on the left & sage-green/red bow with twin mini brass bells at the bottom!
 */
export function createHoundstoothWreath({ scale = 1.0 } = {}) {
  const w = new THREE.Group();
  const pineMat = new THREE.MeshStandardMaterial({ color: 0x2a5438, roughness: 0.86 });
  const frostNeedleMat = new THREE.MeshStandardMaterial({ color: 0x7c9c86, roughness: 0.72 });
  const silverTinselMat = new THREE.MeshStandardMaterial({ color: 0xe6eef6, roughness: 0.25, metalness: 0.78 });
  const goldBellMat = new THREE.MeshStandardMaterial({ color: 0xdfb24c, roughness: 0.24, metalness: 0.88 });
  const berryMat = new THREE.MeshStandardMaterial({ color: 0x8f1422, roughness: 0.34 });
  const redSilkMat = new THREE.MeshStandardMaterial({ color: 0xc81e2c, roughness: 0.42 });
  const sageMat = new THREE.MeshStandardMaterial({ color: 0x6f8b46, roughness: 0.75 });
  const coneMat = new THREE.MeshStandardMaterial({ color: 0x5c3a22, roughness: 0.85 });
  const snowFlakeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
  const bowMat = new THREE.MeshStandardMaterial({
    map: createHoundstoothRibbonTexture(),
    roughness: 0.68,
    side: THREE.DoubleSide
  });

  // Base fluffy evergreen ring
  const baseRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.068, 10, 22), pineMat);
  w.add(baseRing);

  // Layered spiky pine needles + frosted silver tinsel tufts around the ring!
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const tuft = new THREE.Mesh(
      new THREE.ConeGeometry(0.036, 0.12, 5),
      i % 3 === 0 ? frostNeedleMat : i % 5 === 0 ? silverTinselMat : pineMat
    );
    tuft.position.set(Math.cos(a) * 0.23, Math.sin(a) * 0.23, 0.035 + (i % 2) * 0.015);
    tuft.rotation.set(0.35, 0, a - Math.PI / 2 + (i % 2 === 0 ? 0.35 : -0.35));
    w.add(tuft);
  }

  // Prominent Center Hanging Golden Bell (Image 2 focal piece!)
  const centerBell = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 12), goldBellMat);
  centerBell.position.set(0, 0.065, 0.02);
  w.add(centerBell);

  // Oversized Top Red-White Houndstooth Bow + Hanging Notched Ribbon Tails (Image 2 signature!)
  const topBow = new THREE.Group();
  topBow.position.set(0, 0.24, 0.075);
  [-1, 1].forEach((side) => {
    const loop = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 10), bowMat);
    loop.scale.set(1.25, 0.78, 0.42);
    loop.position.set(side * 0.125, 0.02, 0);
    loop.rotation.z = side * -0.18;
    topBow.add(loop);

    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.24, 0.016), bowMat);
    tail.position.set(side * 0.135, -0.125, -0.008);
    tail.rotation.z = side * 0.48;
    topBow.add(tail);
  });
  const knot = new THREE.Mesh(createRoundedBoxGeo(0.075, 0.085, 0.055, 0.02, 1), bowMat);
  topBow.add(knot);
  w.add(topBow);

  // Bottom Sage-Green & Red Bow + Twin Mini Golden Bells
  [-1, 1].forEach((s) => {
    const gLoop = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), sageMat);
    gLoop.scale.set(1.2, 0.75, 0.45);
    gLoop.position.set(s * 0.055, -0.21, 0.075);
    gLoop.rotation.z = s * -0.3;
    const mBell = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.045, 8), goldBellMat);
    mBell.position.set(s * 0.025, -0.275, 0.07);
    w.add(gLoop, mBell);
  });
  const botRedKnot = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), redSilkMat);
  botRedKnot.position.set(0, -0.22, 0.09);
  w.add(botRedKnot);

  // Right-side Natural Pinecone & Golden "Merry Christmas" Charm + Gold Baubles
  const pinecone = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.095, 7), coneMat);
  pinecone.rotation.set(0.3, 0, -0.45);
  pinecone.position.set(0.175, -0.115, 0.075);
  const goldCharm = new THREE.Mesh(createRoundedBoxGeo(0.12, 0.042, 0.014, 0.006, 1), goldBellMat);
  goldCharm.position.set(0.165, 0.055, 0.085);
  goldCharm.rotation.z = 0.2;
  w.add(pinecone, goldCharm);

  // Left-side White Snowflake + Thin Red Silk Ribbon Bow
  for (let k = 0; k < 3; k++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.016, 0.014), snowFlakeMat);
    spoke.rotation.z = (k / 3) * Math.PI;
    spoke.position.set(-0.185, -0.055, 0.082);
    w.add(spoke);
  }
  const leftRedBow = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.009, 6, 12), redSilkMat);
  leftRedBow.position.set(-0.19, 0.055, 0.08);
  w.add(leftRedBow);

  // Crimson berry & tiny gold bead accents tucked into the needles
  [
    [-0.17, 0.14], [0.21, -0.02], [0.14, 0.15], [-0.12, -0.16], [0.09, -0.19]
  ].forEach(([bx, by], i) => {
    const bead = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 7, 6),
      i % 2 === 0 ? berryMat : goldBellMat
    );
    bead.position.set(bx, by, 0.075);
    w.add(bead);
  });

  w.scale.setScalar(scale);
  return w;
}

// =========================================================================
// 8. REAL PBR RELIEF BUMP TEXTURES FOR BRICK, PLASTER & SHINGLES
// =========================================================================
export function createBrickBumpTexture(rows = 12, cols = 6) {
  const key = `brickBump:${rows}:${cols}`;
  if (_texCache.has(key)) return _texCache.get(key);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#282828';
  ctx.fillRect(0, 0, 256, 256);
  const rh = 256 / rows;
  const cw = 256 / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      ctx.fillStyle = '#e0e0e0';
      ctx.fillRect(col * cw + off + 3, r * rh + 3, cw - 6, rh - 6);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  _texCache.set(key, tex);
  return tex;
}

// =========================================================================
// 9. STUDIO-GRADE 18-FAMILY ARCHITECTURAL PBR MATERIAL LIBRARY
//    Synthesizes matched 512x512 Diffuse (map) + Bump (bumpMap) +
//    Roughness (roughnessMap) textures so every building has a distinct,
//    tactile real-world surface when viewed up close!
// =========================================================================
const _archMatCache = new Map();

function _seededRand(seedInit) {
  let s = seedInit % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function _hexToRgb(hex) {
  const c = new THREE.Color(hex);
  return [Math.round(c.r * 255), Math.round(c.g * 255), Math.round(c.b * 255)];
}

function _clamp255(v) {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

function _tintCss(rgb, delta, a = 1) {
  return `rgba(${_clamp255(rgb[0] + delta)},${_clamp255(rgb[1] + delta * 0.96)},${_clamp255(rgb[2] + delta * 0.9)},${a})`;
}

export function createArchPBRMaterial(materialType, opts = {}) {
  const baseHex = opts.color || '#d8cbb8';
  const accentHex = opts.accent || '#6a5d4e';
  const repeatX = opts.repeatX ?? 1.4;
  const repeatY = opts.repeatY ?? 1.4;
  const roughness = opts.roughness ?? 0.78;
  const metalness = opts.metalness ?? 0.04;
  const bumpScale = opts.bumpScale ?? 0.042;
  const key = `archPBR:${materialType}:${baseHex}:${accentHex}:${repeatX}:${repeatY}:${roughness}:${metalness}:${bumpScale}`;
  if (_archMatCache.has(key)) return _archMatCache.get(key);

  const S = 512;
  const dC = makeCanvas(S, S);
  const bC = makeCanvas(S, S);
  const rC = makeCanvas(S, S);
  const d = dC.getContext('2d');
  const b = bC.getContext('2d');
  const r = rC.getContext('2d');

  const rgb = _hexToRgb(baseHex);
  const accRgb = _hexToRgb(accentHex);
  let seedBase = 17;
  for (let i = 0; i < materialType.length; i++) seedBase = (seedBase * 31 + materialType.charCodeAt(i)) % 99991;
  const rnd = _seededRand(seedBase + rgb[0] * 3 + rgb[1]);

  // Base fill
  d.fillStyle = baseHex;
  d.fillRect(0, 0, S, S);
  b.fillStyle = '#808080';
  b.fillRect(0, 0, S, S);
  r.fillStyle = '#c8c8c8';
  r.fillRect(0, 0, S, S);

  if (materialType === 'clapboard') {
    const rows = 14;
    const rh = S / rows;
    for (let i = 0; i < rows; i++) {
      const y = i * rh;
      const tone = (rnd() - 0.5) * 14;
      const gradD = d.createLinearGradient(0, y, 0, y + rh);
      gradD.addColorStop(0, _tintCss(rgb, tone + 12));
      gradD.addColorStop(0.84, _tintCss(rgb, tone - 6));
      gradD.addColorStop(1, _tintCss(rgb, tone - 42));
      d.fillStyle = gradD;
      d.fillRect(0, y, S, rh);

      const gradB = b.createLinearGradient(0, y, 0, y + rh);
      gradB.addColorStop(0, '#5a5a5a');
      gradB.addColorStop(0.14, '#dcdcdc');
      gradB.addColorStop(0.88, '#f0f0f0');
      gradB.addColorStop(1, '#202020');
      b.fillStyle = gradB;
      b.fillRect(0, y, S, rh);

      // Subtle wood fiber grain along each horizontal board
      for (let g = 0; g < 18; g++) {
        const gy = y + 3 + rnd() * (rh - 8);
        d.fillStyle = g % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(20,16,12,0.07)';
        d.fillRect(0, gy, S, 1.2);
        b.fillStyle = g % 2 === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(0,0,0,0.09)';
        b.fillRect(0, gy, S, 1.2);
      }
      r.fillStyle = i % 2 === 0 ? '#9c9c9c' : '#aaaaaa';
      r.fillRect(0, y, S, rh - 2);
      r.fillStyle = '#e0e0e0';
      r.fillRect(0, y + rh - 3, S, 3);
    }
  } else if (materialType === 'ashlar_stone' || materialType === 'haussmann_stone') {
    const isH = materialType === 'haussmann_stone';
    const rows = isH ? 10 : 8;
    const cols = isH ? 4 : 5;
    const rh = S / rows;
    const cw = S / cols;
    d.fillStyle = _tintCss(rgb, -48);
    d.fillRect(0, 0, S, S);
    b.fillStyle = '#262626';
    b.fillRect(0, 0, S, S);
    r.fillStyle = '#e6e6e6';
    r.fillRect(0, 0, S, S);

    for (let row = 0; row < rows; row++) {
      const off = (row % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const x = col * cw + off + 3;
        const y = row * rh + (isH ? 4 : 3);
        const bw = cw - 6;
        const bh = rh - (isH ? 7 : 6);
        const shade = (rnd() - 0.5) * 18;
        d.fillStyle = _tintCss(rgb, shade);
        d.fillRect(x, y, bw, bh);
        b.fillStyle = `rgb(${180 + Math.round((rnd() - 0.5) * 32)},${180 + Math.round((rnd() - 0.5) * 32)},${180 + Math.round((rnd() - 0.5) * 32)})`;
        b.fillRect(x, y, bw, bh);
        r.fillStyle = `rgb(${165 + Math.round(rnd() * 35)},${165 + Math.round(rnd() * 35)},${165 + Math.round(rnd() * 35)})`;
        r.fillRect(x, y, bw, bh);

        // Chiseled edge highlight + fossil/limestone mineral flecks
        d.fillStyle = 'rgba(255,252,244,0.12)';
        d.fillRect(x, y, bw, 3);
        for (let f = 0; f < 30; f++) {
          const fx = x + rnd() * bw;
          const fy = y + rnd() * bh;
          d.fillStyle = f % 2 === 0 ? 'rgba(65,55,44,0.12)' : 'rgba(255,250,240,0.09)';
          d.fillRect(fx, fy, 1.5 + rnd() * 2.5, 1.5 + rnd() * 2);
          b.fillStyle = f % 2 === 0 ? 'rgba(0,0,0,0.16)' : 'rgba(255,255,255,0.12)';
          b.fillRect(fx, fy, 2, 2);
        }
      }
      if (isH) {
        d.fillStyle = 'rgba(30,24,18,0.16)';
        d.fillRect(0, row * rh, S, 4);
      }
    }
  } else if (materialType === 'cobblestone' || materialType === 'cathedral_stone') {
    const isCath = materialType === 'cathedral_stone';
    const mortar = isCath ? '#47433e' : '#3a352f';
    d.fillStyle = mortar;
    d.fillRect(0, 0, S, S);
    b.fillStyle = '#181818';
    b.fillRect(0, 0, S, S);
    r.fillStyle = '#eeeeee';
    r.fillRect(0, 0, S, S);

    const rows = isCath ? 14 : 10;
    const rh = S / rows;
    for (let row = 0; row < rows; row++) {
      let cx = -12;
      while (cx < S + 16) {
        const sw = (isCath ? 52 : 44) + rnd() * (isCath ? 42 : 34);
        const sh = rh - 5 - rnd() * 3;
        const sy = row * rh + 3 + (rnd() - 0.5) * 2;
        const shade = (rnd() - 0.5) * 34;
        const tint = rnd() > 0.72 ? accRgb : rgb;
        d.fillStyle = _tintCss(tint, shade);
        d.beginPath();
        d.roundRect?.(cx + 2, sy, sw - 5, sh, isCath ? 4 : 12);
        if (!d.roundRect) d.rect(cx + 2, sy, sw - 5, sh);
        d.fill();

        const bVal = 155 + Math.round(rnd() * 82);
        b.fillStyle = `rgb(${bVal},${bVal},${bVal})`;
        b.beginPath();
        b.roundRect?.(cx + 3, sy + 1, sw - 7, sh - 2, isCath ? 4 : 12);
        if (!b.roundRect) b.rect(cx + 3, sy + 1, sw - 7, sh - 2);
        b.fill();

        const rVal = 158 + Math.round(rnd() * 58);
        r.fillStyle = `rgb(${rVal},${rVal},${rVal})`;
        r.fillRect(cx + 3, sy + 1, sw - 7, sh - 2);

        // Pitted rock grain speckles
        for (let p = 0; p < 18; p++) {
          const px = cx + 4 + rnd() * (sw - 10);
          const py = sy + 2 + rnd() * (sh - 4);
          d.fillStyle = p % 2 === 0 ? 'rgba(20,18,16,0.16)' : 'rgba(255,250,242,0.08)';
          d.fillRect(px, py, 2 + rnd() * 3, 2);
          b.fillStyle = 'rgba(0,0,0,0.22)';
          b.fillRect(px, py, 2, 2);
        }
        cx += sw;
      }
    }
  } else if (materialType === 'handmade_brick' || materialType === 'whitewashed_brick') {
    const isWhite = materialType === 'whitewashed_brick';
    const rows = 16;
    const cols = 6;
    const rh = S / rows;
    const cw = S / cols;
    d.fillStyle = isWhite ? '#cbc5bb' : '#a89a8a';
    d.fillRect(0, 0, S, S);
    b.fillStyle = '#202020';
    b.fillRect(0, 0, S, S);
    r.fillStyle = '#e8e8e8';
    r.fillRect(0, 0, S, S);

    for (let row = 0; row < rows; row++) {
      const off = (row % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const bx = col * cw + off + 3;
        const by = row * rh + 3;
        const bw = cw - 6;
        const bh = rh - 6;
        const shade = (rnd() - 0.5) * (isWhite ? 18 : 42);
        d.fillStyle = _tintCss(rgb, shade);
        d.fillRect(bx, by, bw, bh);
        if (isWhite && rnd() > 0.55) {
          // Subtle warm brick undertone peeking through antique limewash
          d.fillStyle = `rgba(176,120,96,${0.12 + rnd() * 0.16})`;
          d.fillRect(bx + rnd() * 14, by + rnd() * 8, bw * 0.55, bh * 0.65);
        }
        const bv = 168 + Math.round((rnd() - 0.5) * 42);
        b.fillStyle = `rgb(${bv},${bv},${bv})`;
        b.fillRect(bx, by, bw, bh);
        r.fillStyle = isWhite ? '#dcdcdc' : `rgb(${175 + Math.round(rnd() * 45)},${175 + Math.round(rnd() * 45)},${175 + Math.round(rnd() * 45)})`;
        r.fillRect(bx, by, bw, bh);

        // Kiln surface pits
        for (let k = 0; k < 10; k++) {
          d.fillStyle = k % 2 === 0 ? 'rgba(20,10,6,0.16)' : 'rgba(255,245,230,0.08)';
          d.fillRect(bx + rnd() * bw, by + rnd() * bh, 2 + rnd() * 4, 2);
          b.fillStyle = 'rgba(0,0,0,0.22)';
          b.fillRect(bx + rnd() * bw, by + rnd() * bh, 2, 2);
        }
      }
    }
  } else if (materialType === 'fluted_marble' || materialType === 'ribbed_terracotta') {
    const isMarble = materialType === 'fluted_marble';
    const ribs = isMarble ? 16 : 22;
    const rw = S / ribs;
    for (let i = 0; i < ribs; i++) {
      const x = i * rw;
      const gD = d.createLinearGradient(x, 0, x + rw, 0);
      gD.addColorStop(0, _tintCss(rgb, isMarble ? -22 : -34));
      gD.addColorStop(0.45, _tintCss(rgb, isMarble ? 16 : 18));
      gD.addColorStop(0.85, _tintCss(rgb, isMarble ? -8 : -16));
      gD.addColorStop(1, _tintCss(rgb, isMarble ? -28 : -40));
      d.fillStyle = gD;
      d.fillRect(x, 0, rw + 1, S);

      const gB = b.createLinearGradient(x, 0, x + rw, 0);
      gB.addColorStop(0, '#2a2a2a');
      gB.addColorStop(0.5, '#f2f2f2');
      gB.addColorStop(1, '#262626');
      b.fillStyle = gB;
      b.fillRect(x, 0, rw + 1, S);

      r.fillStyle = isMarble ? '#686868' : '#b8b8b8';
      r.fillRect(x, 0, rw, S);
    }
    if (isMarble) {
      d.strokeStyle = 'rgba(128,132,140,0.22)';
      for (let v = 0; v < 18; v++) {
        d.lineWidth = 1 + rnd() * 2.5;
        d.beginPath();
        let vx = rnd() * S;
        d.moveTo(vx, 0);
        for (let vy = 0; vy <= S; vy += 64) {
          vx += (rnd() - 0.5) * 42;
          d.lineTo(vx, vy);
        }
        d.stroke();
      }
    } else {
      // Horizontal panel joints
      for (let y = 128; y < S; y += 128) {
        d.fillStyle = 'rgba(30,18,12,0.24)';
        d.fillRect(0, y, S, 3);
        b.fillStyle = '#181818';
        b.fillRect(0, y, S, 4);
      }
    }
  } else if (materialType === 'vertical_timber' || materialType === 'alpine_log') {
    const isLog = materialType === 'alpine_log';
    const count = isLog ? 9 : 14;
    const step = S / count;
    for (let i = 0; i < count; i++) {
      const tone = (rnd() - 0.5) * 26;
      if (isLog) {
        const y = i * step;
        const gD = d.createLinearGradient(0, y, 0, y + step);
        gD.addColorStop(0, '#c8bba4'); // chinking mortar seam
        gD.addColorStop(0.08, _tintCss(rgb, tone - 28));
        gD.addColorStop(0.45, _tintCss(rgb, tone + 22));
        gD.addColorStop(0.88, _tintCss(rgb, tone - 26));
        gD.addColorStop(1, '#b8a890');
        d.fillStyle = gD;
        d.fillRect(0, y, S, step);

        const gB = b.createLinearGradient(0, y, 0, y + step);
        gB.addColorStop(0, '#1e1e1e');
        gB.addColorStop(0.12, '#787878');
        gB.addColorStop(0.5, '#f6f6f6');
        gB.addColorStop(0.88, '#727272');
        gB.addColorStop(1, '#1c1c1c');
        b.fillStyle = gB;
        b.fillRect(0, y, S, step);

        for (let g = 0; g < 26; g++) {
          const gy = y + 6 + rnd() * (step - 12);
          d.fillStyle = g % 2 === 0 ? 'rgba(32,16,6,0.16)' : 'rgba(255,228,194,0.08)';
          d.fillRect(0, gy, S, 1.5);
          b.fillStyle = g % 2 === 0 ? 'rgba(0,0,0,0.16)' : 'rgba(255,255,255,0.1)';
          b.fillRect(0, gy, S, 1.4);
        }
        r.fillStyle = '#c4c4c4';
        r.fillRect(0, y + 4, S, step - 8);
      } else {
        const x = i * step;
        d.fillStyle = _tintCss(rgb, tone);
        d.fillRect(x, 0, step - 3, S);
        d.fillStyle = _tintCss(rgb, -56);
        d.fillRect(x + step - 3, 0, 3, S);
        b.fillStyle = `rgb(${175 + Math.round((rnd() - 0.5) * 32)},${175 + Math.round((rnd() - 0.5) * 32)},${175 + Math.round((rnd() - 0.5) * 32)})`;
        b.fillRect(x, 0, step - 3, S);
        b.fillStyle = '#1a1a1a';
        b.fillRect(x + step - 3, 0, 3, S);
        for (let g = 0; g < 24; g++) {
          const gx = x + 2 + rnd() * (step - 6);
          d.fillStyle = g % 2 === 0 ? 'rgba(24,12,6,0.15)' : 'rgba(255,228,196,0.08)';
          d.fillRect(gx, 0, 1.4, S);
          b.fillStyle = g % 2 === 0 ? 'rgba(0,0,0,0.15)' : 'rgba(255,255,255,0.09)';
          b.fillRect(gx, 0, 1.4, S);
        }
        // Wood knot
        if (rnd() > 0.6) {
          const ky = 40 + rnd() * (S - 80);
          d.fillStyle = 'rgba(28,14,6,0.34)';
          d.beginPath();
          d.ellipse(x + step * 0.45, ky, 4.5, 9, 0, 0, Math.PI * 2);
          d.fill();
        }
        r.fillStyle = i % 2 === 0 ? '#a4a4a4' : '#b8b8b8';
        r.fillRect(x, 0, step - 3, S);
      }
    }
  } else if (materialType === 'board_concrete') {
    const boards = 12;
    const bh = S / boards;
    for (let i = 0; i < boards; i++) {
      const y = i * bh;
      const shade = (rnd() - 0.5) * 20;
      d.fillStyle = _tintCss(rgb, shade);
      d.fillRect(0, y, S, bh - 2);
      d.fillStyle = _tintCss(rgb, -34);
      d.fillRect(0, y + bh - 2, S, 2);
      b.fillStyle = `rgb(${150 + Math.round((rnd() - 0.5) * 32)},${150 + Math.round((rnd() - 0.5) * 32)},${150 + Math.round((rnd() - 0.5) * 32)})`;
      b.fillRect(0, y, S, bh - 2);
      b.fillStyle = '#3a3a3a';
      b.fillRect(0, y + bh - 2, S, 2);
      // Formwork grain + tie holes
      for (let g = 0; g < 16; g++) {
        d.fillStyle = g % 2 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(20,22,26,0.06)';
        d.fillRect(0, y + rnd() * bh, S, 1.5);
      }
      [128, 384].forEach((tx) => {
        if (i % 3 === 1) {
          d.fillStyle = 'rgba(30,32,36,0.45)';
          d.beginPath();
          d.arc(tx, y + bh * 0.5, 4.5, 0, Math.PI * 2);
          d.fill();
          b.fillStyle = '#141414';
          b.beginPath();
          b.arc(tx, y + bh * 0.5, 4.5, 0, Math.PI * 2);
          b.fill();
        }
      });
    }
    r.fillStyle = '#dcdcdc';
    r.fillRect(0, 0, S, S);
  } else if (materialType === 'slate_shingle') {
    const rows = 14;
    const cols = 10;
    const rh = S / rows;
    const cw = S / cols;
    d.fillStyle = _tintCss(rgb, -48);
    d.fillRect(0, 0, S, S);
    b.fillStyle = '#181818';
    b.fillRect(0, 0, S, S);
    r.fillStyle = '#d4d4d4';
    r.fillRect(0, 0, S, S);

    for (let row = 0; row < rows; row++) {
      const off = (row % 2) * (cw * 0.5);
      for (let col = -1; col <= cols; col++) {
        const sx = col * cw + off + 1.5;
        const sy = row * rh + 1.5;
        const sw = cw - 3;
        const sh = rh - 2;
        const shade = (rnd() - 0.5) * 28;
        d.fillStyle = _tintCss(rgb, shade);
        d.beginPath();
        d.roundRect?.(sx, sy, sw, sh, [2, 2, 10, 10]);
        if (!d.roundRect) d.rect(sx, sy, sw, sh);
        d.fill();
        d.fillStyle = 'rgba(255,255,255,0.1)';
        d.fillRect(sx + 2, sy + 2, sw - 4, 2.5);
        d.fillStyle = 'rgba(0,0,0,0.22)';
        d.fillRect(sx + 2, sy + sh - 4, sw - 4, 2.5);

        const bv = 135 + Math.round(rnd() * 80);
        const gb = b.createLinearGradient(0, sy, 0, sy + sh);
        gb.addColorStop(0, '#5a5a5a');
        gb.addColorStop(0.9, `rgb(${bv},${bv},${bv})`);
        gb.addColorStop(1, '#121212');
        b.fillStyle = gb;
        b.beginPath();
        b.roundRect?.(sx, sy, sw, sh, [2, 2, 10, 10]);
        if (!b.roundRect) b.rect(sx, sy, sw, sh);
        b.fill();
        r.fillStyle = `rgb(${135 + Math.round(rnd() * 55)},${135 + Math.round(rnd() * 55)},${135 + Math.round(rnd() * 55)})`;
        r.fillRect(sx, sy, sw, sh);
      }
    }
  } else if (materialType === 'standing_seam_zinc') {
    const panels = 12;
    const pw = S / panels;
    for (let i = 0; i < panels; i++) {
      const x = i * pw;
      const shade = (rnd() - 0.5) * 14;
      d.fillStyle = _tintCss(rgb, shade);
      d.fillRect(x, 0, pw, S);
      d.fillStyle = _tintCss(rgb, -38);
      d.fillRect(x, 0, 5, S);
      d.fillStyle = _tintCss(rgb, 26);
      d.fillRect(x + 5, 0, 3, S);
      b.fillStyle = '#7c7c7c';
      b.fillRect(x, 0, pw, S);
      b.fillStyle = '#f8f8f8';
      b.fillRect(x + 1, 0, 5, S);
      b.fillStyle = '#383838';
      b.fillRect(x + 6, 0, 3, S);
      r.fillStyle = i % 2 === 0 ? '#787878' : '#8e8e8e';
      r.fillRect(x, 0, pw, S);
    }
  } else if (materialType === 'gingerbread_crumb') {
    // Realistic porous baked biscuit micro-crumb surface
    for (let i = 0; i < 4200; i++) {
      const x = rnd() * S;
      const y = rnd() * S;
      const rad = 1.2 + rnd() * 3.8;
      d.fillStyle = i % 3 === 0 ? 'rgba(255,212,158,0.1)' : 'rgba(54,24,8,0.14)';
      d.beginPath();
      d.arc(x, y, rad, 0, Math.PI * 2);
      d.fill();
      b.fillStyle = i % 3 === 0 ? 'rgba(240,240,240,0.16)' : 'rgba(20,20,20,0.22)';
      b.beginPath();
      b.arc(x, y, rad, 0, Math.PI * 2);
      b.fill();
    }
    r.fillStyle = '#d8d8d8';
    r.fillRect(0, 0, S, S);
  } else {
    // `tudor_stucco`, `limewash_plaster`, `terracotta_stucco` — distinct hand-troweled mineral finishes!
    const isCoarse = materialType === 'tudor_stucco' || materialType === 'terracotta_stucco';
    const blotchCount = materialType === 'limewash_plaster' ? 180 : 110;
    for (let i = 0; i < blotchCount; i++) {
      const x = rnd() * S;
      const y = rnd() * S;
      const rad = (materialType === 'limewash_plaster' ? 28 : 16) + rnd() * 44;
      const shade = (rnd() - 0.5) * (materialType === 'terracotta_stucco' ? 30 : 20);
      const rg = d.createRadialGradient(x, y, 2, x, y, rad);
      rg.addColorStop(0, _tintCss(rgb, shade, 0.28));
      rg.addColorStop(1, _tintCss(rgb, shade, 0));
      d.fillStyle = rg;
      d.beginPath();
      d.arc(x, y, rad, 0, Math.PI * 2);
      d.fill();
    }
    // Sweeping trowel arcs & grit
    const strokeCount = isCoarse ? 420 : 220;
    for (let i = 0; i < strokeCount; i++) {
      const x = rnd() * S;
      const y = rnd() * S;
      const rad = 14 + rnd() * 34;
      const a0 = rnd() * Math.PI * 2;
      d.strokeStyle = i % 2 === 0 ? 'rgba(255,248,238,0.08)' : 'rgba(38,24,14,0.09)';
      d.lineWidth = isCoarse ? 3 + rnd() * 5 : 2 + rnd() * 3;
      d.beginPath();
      d.arc(x, y, rad, a0, a0 + 0.9 + rnd() * 0.8);
      d.stroke();

      b.strokeStyle = i % 2 === 0 ? 'rgba(235,235,235,0.22)' : 'rgba(28,28,28,0.22)';
      b.lineWidth = isCoarse ? 3.5 : 2;
      b.beginPath();
      b.arc(x, y, rad, a0, a0 + 0.9);
      b.stroke();
    }
    for (let p = 0; p < (isCoarse ? 3600 : 1800); p++) {
      const px = rnd() * S;
      const py = rnd() * S;
      d.fillStyle = p % 2 === 0 ? 'rgba(255,250,242,0.06)' : 'rgba(35,22,12,0.07)';
      d.fillRect(px, py, 2, 2);
      b.fillStyle = p % 2 === 0 ? 'rgba(220,220,220,0.16)' : 'rgba(30,30,30,0.18)';
      b.fillRect(px, py, 2, 2);
    }
    r.fillStyle = materialType === 'limewash_plaster' ? '#d4d4d4' : '#e6e6e6';
    r.fillRect(0, 0, S, S);
  }

  // Soft baked vertical AO at top (under eaves) & bottom (ground splash) for grounded realism
  if (!opts.noAO) {
    const ao = d.createLinearGradient(0, 0, 0, S);
    ao.addColorStop(0, 'rgba(18,12,8,0.18)');
    ao.addColorStop(0.14, 'rgba(18,12,8,0)');
    ao.addColorStop(0.86, 'rgba(18,12,8,0)');
    ao.addColorStop(1, 'rgba(18,12,8,0.22)');
    d.fillStyle = ao;
    d.fillRect(0, 0, S, S);
  }

  const wrapTex = (canvas, isColor) => {
    const t = new THREE.CanvasTexture(canvas);
    if (isColor) t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeatX, repeatY);
    t.anisotropy = 4;
    return t;
  };

  const mat = new THREE.MeshStandardMaterial({
    map: wrapTex(dC, true),
    bumpMap: wrapTex(bC, false),
    bumpScale,
    roughnessMap: wrapTex(rC, false),
    roughness,
    metalness
  });
  _archMatCache.set(key, mat);
  return mat;
}
