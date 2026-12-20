import * as THREE from 'three';
import { createRoundedBoxGeo } from './models/proModelingKit.js?v=202612080135';
import { tagInteractive } from './models/helpers.js?v=202612170130';
import { buildRealRoseMesh } from './artisanFoodCraft.js?v=202612211900';

const _cache = new Map();

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function makeRng(seedStart = 42) {
  let s = seedStart >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function finishTex(canvas, { color = false, rx = 1, ry = 1 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.needsUpdate = true;
  return t;
}

// =========================================================================
// 1. PROCEDURAL 512x512 TACTILE PBR MAPS (Wallpaper, Leather, Tile, Art)
// =========================================================================
export function createScrollworkWallpaperMaps(baseHex = '#f5e8eb', motifHex = '#d8b468', rx = 4, ry = 1) {
  const key = `wp:${baseHex}:${motifHex}:${rx}:${ry}`;
  if (_cache.has(key)) return _cache.get(key);
  const S = 512;
  const cMap = makeCanvas(S, S);
  const cBump = makeCanvas(S, S);
  const cRough = makeCanvas(S, S);
  const ctxM = cMap.getContext('2d');
  const ctxB = cBump.getContext('2d');
  const ctxR = cRough.getContext('2d');

  ctxM.fillStyle = baseHex; ctxM.fillRect(0, 0, S, S);
  ctxB.fillStyle = '#787878'; ctxB.fillRect(0, 0, S, S);
  ctxR.fillStyle = '#b4b4b4'; ctxR.fillRect(0, 0, S, S);

  // Fine linen woven grain + plaster micro-tooth
  const rnd = makeRng(2026);
  for (let y = 0; y < S; y += 2) {
    ctxM.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.032)' : 'rgba(90,65,65,0.026)';
    ctxM.fillRect(0, y, S, 1);
    ctxB.fillStyle = y % 4 === 0 ? '#888888' : '#686868';
    ctxB.fillRect(0, y, S, 1);
  }
  for (let i = 0; i < 4200; i++) {
    const x = rnd() * S, y = rnd() * S;
    ctxM.fillStyle = i % 2 === 0 ? 'rgba(255,252,248,0.05)' : 'rgba(110,80,78,0.04)';
    ctxM.fillRect(x, y, 2, 2);
    const bv = Math.round(108 + rnd() * 38);
    ctxB.fillStyle = `rgb(${bv},${bv},${bv})`;
    ctxB.fillRect(x, y, 2, 2);
  }

  // Ornate Baroque Acanthus Scrollwork Vines (`卷草纹`) & Damask Medallions
  const drawScroll = (ctx, color, lw) => {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = lw;
    ctx.lineCap = 'round';
    const cells = [[128, 128], [384, 128], [128, 384], [384, 384], [256, 256]];
    cells.forEach(([cx, cy]) => {
      // Symmetrical S-curve acanthus tendrils around each rosette
      for (let q = 0; q < 4; q++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate((q * Math.PI) / 2);
        ctx.beginPath();
        ctx.moveTo(0, -18);
        ctx.bezierCurveTo(38, -42, 62, -10, 44, 14);
        ctx.bezierCurveTo(32, 28, 18, 14, 24, 2);
        ctx.stroke();
        // Secondary curling leaf bud
        ctx.beginPath();
        ctx.moveTo(22, -26);
        ctx.quadraticCurveTo(56, -66, 78, -36);
        ctx.quadraticCurveTo(86, -24, 70, -18);
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(38, -34, 9, 4.5, -0.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      // Central scalloped damask fleur-de-lis diamond
      ctx.beginPath();
      ctx.moveTo(cx, cy - 22);
      ctx.quadraticCurveTo(cx + 16, cy, cx, cy + 22);
      ctx.quadraticCurveTo(cx - 16, cy, cx, cy - 22);
      ctx.fill();
    });
  };
  ctxM.save(); ctxM.globalAlpha = 0.42; drawScroll(ctxM, motifHex, 3.2); ctxM.restore();
  ctxM.save(); ctxM.globalAlpha = 0.25; drawScroll(ctxM, '#ffffff', 1.4); ctxM.restore();
  drawScroll(ctxB, '#d8d8d8', 3.4);
  drawScroll(ctxR, '#646464', 3.4); // Silk sheen contrast on raised scrollwork!

  // Panel boiserie gold border moldings
  ctxM.strokeStyle = motifHex; ctxM.lineWidth = 8; ctxM.strokeRect(18, 18, S - 36, S - 36);
  ctxM.lineWidth = 2.5; ctxM.strokeRect(32, 32, S - 64, S - 64);
  ctxB.strokeStyle = '#ececec'; ctxB.lineWidth = 9; ctxB.strokeRect(18, 18, S - 36, S - 36);

  const pack = {
    map: finishTex(cMap, { color: true, rx, ry }),
    bumpMap: finishTex(cBump, { rx, ry }),
    roughnessMap: finishTex(cRough, { rx, ry })
  };
  _cache.set(key, pack);
  return pack;
}

export function createTuftedLeatherMaps(baseHex = '#b56e7e') {
  const key = `leather:${baseHex}`;
  if (_cache.has(key)) return _cache.get(key);
  const S = 512;
  const cMap = makeCanvas(S, S);
  const cBump = makeCanvas(S, S);
  const cRough = makeCanvas(S, S);
  const ctxM = cMap.getContext('2d');
  const ctxB = cBump.getContext('2d');
  const ctxR = cRough.getContext('2d');

  ctxM.fillStyle = baseHex; ctxM.fillRect(0, 0, S, S);
  ctxB.fillStyle = '#c8c8c8'; ctxB.fillRect(0, 0, S, S);
  ctxR.fillStyle = '#6e6e6e'; ctxR.fillRect(0, 0, S, S);

  // Fine pebbled leather pores
  const rnd = makeRng(8181);
  for (let i = 0; i < 6500; i++) {
    const x = rnd() * S, y = rnd() * S;
    ctxM.fillStyle = i % 2 === 0 ? 'rgba(255,245,240,0.04)' : 'rgba(25,12,16,0.05)';
    ctxM.fillRect(x, y, 2, 2);
    const b = Math.round(168 + rnd() * 44);
    ctxB.fillStyle = `rgb(${b},${b},${b})`;
    ctxB.fillRect(x, y, 2, 2);
  }
  // Chesterfield diamond quilting creases & recessed buttons
  const step = 128;
  for (let i = -S; i < S * 2; i += step) {
    ctxM.strokeStyle = 'rgba(25,10,16,0.34)'; ctxM.lineWidth = 4;
    ctxM.beginPath(); ctxM.moveTo(i, 0); ctxM.lineTo(i + S, S); ctxM.stroke();
    ctxM.beginPath(); ctxM.moveTo(i, S); ctxM.lineTo(i + S, 0); ctxM.stroke();

    ctxB.strokeStyle = '#383838'; ctxB.lineWidth = 6;
    ctxB.beginPath(); ctxB.moveTo(i, 0); ctxB.lineTo(i + S, S); ctxB.stroke();
    ctxB.beginPath(); ctxB.moveTo(i, S); ctxB.lineTo(i + S, 0); ctxB.stroke();
  }
  for (let y = 0; y <= S; y += step) {
    for (let x = 0; x <= S; x += step) {
      const grad = ctxB.createRadialGradient(x, y, 2, x, y, 24);
      grad.addColorStop(0, '#141414'); grad.addColorStop(1, 'rgba(200,200,200,0)');
      ctxB.fillStyle = grad; ctxB.beginPath(); ctxB.arc(x, y, 24, 0, Math.PI * 2); ctxB.fill();

      ctxM.fillStyle = 'rgba(20,8,12,0.58)'; ctxM.beginPath(); ctxM.arc(x, y, 8, 0, Math.PI * 2); ctxM.fill();
      ctxM.fillStyle = 'rgba(255,232,238,0.28)'; ctxM.beginPath(); ctxM.arc(x - 2, y - 2, 3, 0, Math.PI * 2); ctxM.fill();
    }
  }
  const pack = {
    map: finishTex(cMap, { color: true, rx: 1.5, ry: 1.5 }),
    bumpMap: finishTex(cBump, { rx: 1.5, ry: 1.5 }),
    roughnessMap: finishTex(cRough, { rx: 1.5, ry: 1.5 })
  };
  _cache.set(key, pack);
  return pack;
}

export function createPorcelainTileMaps(rx = 6, ry = 5) {
  const key = `ptile:${rx}:${ry}`;
  if (_cache.has(key)) return _cache.get(key);
  const S = 512;
  const cMap = makeCanvas(S, S);
  const cBump = makeCanvas(S, S);
  const cRough = makeCanvas(S, S);
  const ctxM = cMap.getContext('2d');
  const ctxB = cBump.getContext('2d');
  const ctxR = cRough.getContext('2d');

  ctxM.fillStyle = '#faf5f2'; ctxM.fillRect(0, 0, S, S);
  ctxB.fillStyle = '#d4d4d4'; ctxB.fillRect(0, 0, S, S);
  ctxR.fillStyle = '#323232'; ctxR.fillRect(0, 0, S, S);

  const sz = 128;
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      ctxM.fillStyle = (x + y) % 2 === 0 ? '#faf6f3' : '#ecdbe2';
      ctxM.fillRect(x * sz + 2, y * sz + 2, sz - 4, sz - 4);
      // Recessed ceramic grout line
      ctxM.strokeStyle = 'rgba(182, 162, 152, 0.55)'; ctxM.lineWidth = 4;
      ctxM.strokeRect(x * sz + 1, y * sz + 1, sz - 2, sz - 2);
      ctxB.strokeStyle = '#3a3a3a'; ctxB.lineWidth = 5;
      ctxB.strokeRect(x * sz + 1, y * sz + 1, sz - 2, sz - 2);
      ctxR.strokeStyle = '#c8c8c8'; ctxR.lineWidth = 5;
      ctxR.strokeRect(x * sz + 1, y * sz + 1, sz - 2, sz - 2);
      // Subtle inlaid gold corner diamond
      ctxM.fillStyle = 'rgba(218, 178, 92, 0.55)';
      ctxM.beginPath();
      ctxM.moveTo(x * sz, y * sz - 9); ctxM.lineTo(x * sz + 9, y * sz);
      ctxM.lineTo(x * sz, y * sz + 9); ctxM.lineTo(x * sz - 9, y * sz);
      ctxM.fill();
    }
  }
  // Soft Carrara veining across tiles
  const rnd = makeRng(9901);
  for (let i = 0; i < 24; i++) {
    ctxM.strokeStyle = `rgba(170,152,162,${0.10 + rnd() * 0.08})`;
    ctxM.lineWidth = 1.2 + rnd() * 1.8;
    ctxM.beginPath();
    let vx = rnd() * S;
    ctxM.moveTo(vx, 0);
    for (let s = 1; s <= 12; s++) { vx += Math.sin(s + i) * 22; ctxM.lineTo(vx, s * 44); }
    ctxM.stroke();
  }
  const pack = {
    map: finishTex(cMap, { color: true, rx, ry }),
    bumpMap: finishTex(cBump, { rx, ry }),
    roughnessMap: finishTex(cRough, { rx, ry })
  };
  _cache.set(key, pack);
  return pack;
}

export function createPalacePMREMEnv(renderer) {
  if (!renderer || typeof THREE.PMREMGenerator !== 'function') return null;
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0xf6eadc);
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(20, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0xf8ece4, side: THREE.BackSide })
  );
  const skyBand = new THREE.Mesh(
    new THREE.CylinderGeometry(18, 18, 8, 24, 1, true),
    new THREE.MeshBasicMaterial({ color: 0xffefd6, side: THREE.BackSide })
  );
  skyBand.position.y = 3;
  const floorBounce = new THREE.Mesh(
    new THREE.CircleGeometry(18, 24),
    new THREE.MeshBasicMaterial({ color: 0xe6d2c2, side: THREE.DoubleSide })
  );
  floorBounce.rotation.x = -Math.PI / 2;
  floorBounce.position.y = -4;
  envScene.add(dome, skyBand, floorBounce);
  // Warm golden softbox wall panels so 24K gold gleams brightly from every side
  [[10, 4, 0], [-10, 4, 0], [0, 4, 10], [0, 4, -10], [0, 11, 0]].forEach(([x, y, z]) => {
    const p = new THREE.Mesh(new THREE.BoxGeometry(6, 6, 0.5), new THREE.MeshBasicMaterial({ color: 0xfff8e6 }));
    p.position.set(x, y, z);
    p.lookAt(0, 0, 0);
    envScene.add(p);
  });
  const rt = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  return rt.texture;
}

export function createGlowDotTexture() {
  const key = 'glowDot';
  if (_cache.has(key)) return _cache.get(key);
  const c = makeCanvas(64, 64);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(255,255,255,1.0)');
  g.addColorStop(0.28, 'rgba(255,248,224,0.88)');
  g.addColorStop(0.62, 'rgba(255,226,164,0.28)');
  g.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _cache.set(key, tex);
  return tex;
}

export function createMusicNoteTexture() {
  const key = 'musicNote';
  if (_cache.has(key)) return _cache.get(key);
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  ctx.shadowColor = '#ffd86b';
  ctx.shadowBlur = 16;
  ctx.fillStyle = '#ffe58f';
  ctx.font = 'bold 88px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('♪', 64, 68);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _cache.set(key, tex);
  return tex;
}

export function createPalacePaintingTexture(themeIdx = 0) {
  const key = `paint:${themeIdx}`;
  if (_cache.has(key)) return _cache.get(key);
  const c = makeCanvas(512, 384);
  const ctx = c.getContext('2d');
  const rnd = makeRng(themeIdx * 771 + 42);
  if (themeIdx === 0) {
    // Painterly Sunset Alpine Château
    const sky = ctx.createLinearGradient(0, 0, 0, 260);
    sky.addColorStop(0, '#3e548c'); sky.addColorStop(0.42, '#b87ea8'); sky.addColorStop(0.75, '#f2b2a4'); sky.addColorStop(1, '#ffe4b4');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, 512, 384);
    for (let i = 0; i < 16; i++) {
      const cx = rnd() * 512, cy = 40 + rnd() * 140;
      const cg = ctx.createRadialGradient(cx, cy, 4, cx, cy, 55 + rnd() * 45);
      cg.addColorStop(0, 'rgba(255,232,208,0.42)'); cg.addColorStop(1, 'rgba(255,200,190,0)');
      ctx.fillStyle = cg; ctx.beginPath(); ctx.ellipse(cx, cy, 70 + rnd() * 40, 18 + rnd() * 14, 0, 0, Math.PI * 2); ctx.fill();
    }
    const sunG = ctx.createRadialGradient(365, 118, 6, 365, 118, 72);
    sunG.addColorStop(0, '#fff9dc'); sunG.addColorStop(0.4, 'rgba(255,224,158,0.55)'); sunG.addColorStop(1, 'rgba(255,200,140,0)');
    ctx.fillStyle = sunG; ctx.beginPath(); ctx.arc(365, 118, 72, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#5c6290';
    ctx.beginPath(); ctx.moveTo(0, 260); ctx.lineTo(95, 148); ctx.lineTo(190, 215); ctx.lineTo(315, 128); ctx.lineTo(420, 198); ctx.lineTo(512, 138); ctx.lineTo(512, 384); ctx.lineTo(0, 384); ctx.fill();
    ctx.fillStyle = 'rgba(255,244,240,0.45)';
    ctx.beginPath(); ctx.moveTo(315, 128); ctx.lineTo(290, 165); ctx.lineTo(322, 158); ctx.lineTo(340, 170); ctx.fill();
    // Glowing distant château & spire
    ctx.fillStyle = '#ece6f2'; ctx.fillRect(216, 176, 80, 74); ctx.fillRect(244, 142, 24, 34);
    ctx.fillStyle = '#4e629c';
    ctx.beginPath(); ctx.moveTo(210, 176); ctx.lineTo(226, 148); ctx.lineTo(242, 176); ctx.fill();
    ctx.beginPath(); ctx.moveTo(240, 142); ctx.lineTo(256, 106); ctx.lineTo(272, 142); ctx.fill();
    ctx.beginPath(); ctx.moveTo(270, 176); ctx.lineTo(286, 148); ctx.lineTo(302, 176); ctx.fill();
    ctx.fillStyle = '#ffd97e';
    for (let wx = 0; wx < 4; wx++) ctx.fillRect(226 + wx * 16, 194, 6, 10);
    // Layered meadow & dark cypress trees
    const gnd = ctx.createLinearGradient(0, 244, 0, 384);
    gnd.addColorStop(0, '#4c765a'); gnd.addColorStop(1, '#263e34');
    ctx.fillStyle = gnd; ctx.fillRect(0, 244, 512, 140);
    for (let t = 0; t < 7; t++) {
      const tx = 35 + t * 72 + (rnd() - 0.5) * 24, th = 68 + rnd() * 52;
      ctx.fillStyle = '#1f362a'; ctx.beginPath(); ctx.ellipse(tx, 260, 14 + rnd() * 8, th * 0.5, 0, 0, Math.PI * 2); ctx.fill();
    }
  } else if (themeIdx === 1) {
    // Rich Baroque Rose & Peony Urn Still Life
    const bg = ctx.createRadialGradient(256, 165, 20, 256, 190, 290);
    bg.addColorStop(0, '#6a4854'); bg.addColorStop(0.6, '#38242e'); bg.addColorStop(1, '#1a1016');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, 512, 384);
    ctx.fillStyle = '#2d1c22'; ctx.fillRect(0, 316, 512, 68);
    // Sculpted gold urn
    const urnG = ctx.createLinearGradient(196, 230, 316, 230);
    urnG.addColorStop(0, '#8a6226'); urnG.addColorStop(0.35, '#f4d478'); urnG.addColorStop(0.68, '#d4a242'); urnG.addColorStop(1, '#6e4c1c');
    ctx.fillStyle = urnG;
    ctx.beginPath(); ctx.ellipse(256, 286, 62, 56, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(216, 232, 80, 14); ctx.fillRect(228, 336, 56, 14);
    // Deep foliage leaves
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      ctx.fillStyle = i % 2 === 0 ? '#2e5c3e' : '#3f7650';
      ctx.beginPath(); ctx.ellipse(256 + Math.cos(a) * 92, 168 + Math.sin(a) * 66, 24, 11, a, 0, Math.PI * 2); ctx.fill();
    }
    // Multi-layered peony & rose blooms
    const blooms = [
      [256, 128, 42, '#f8bbd0', '#d81b60'], [196, 162, 36, '#fce4ec', '#ec407a'], [318, 158, 38, '#f48fb1', '#c2185b'],
      [226, 200, 34, '#e1bee7', '#8e24aa'], [288, 202, 32, '#fff5f8', '#f06292'], [256, 174, 38, '#ffcdd2', '#e91e63'],
      [164, 198, 26, '#f8bbd0', '#ad1457'], [348, 198, 28, '#fce4ec', '#d81b60']
    ];
    blooms.forEach(([bx, by, br, outer, inner]) => {
      for (let p = 0; p < 7; p++) {
        const pa = (p / 7) * Math.PI * 2 + rnd() * 0.4;
        ctx.fillStyle = outer;
        ctx.beginPath(); ctx.arc(bx + Math.cos(pa) * br * 0.36, by + Math.sin(pa) * br * 0.32, br * 0.46, 0, Math.PI * 2); ctx.fill();
      }
      const ig = ctx.createRadialGradient(bx - 4, by - 4, 2, bx, by, br * 0.55);
      ig.addColorStop(0, inner); ig.addColorStop(1, outer);
      ctx.fillStyle = ig; ctx.beginPath(); ctx.arc(bx, by, br * 0.48, 0, Math.PI * 2); ctx.fill();
    });
  } else {
    // Impressionist Moonlit Swan Lake
    const sky = ctx.createLinearGradient(0, 0, 0, 210);
    sky.addColorStop(0, '#141e44'); sky.addColorStop(0.55, '#344880'); sky.addColorStop(1, '#7878a8');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, 512, 384);
    for (let i = 0; i < 18; i++) {
      const cx = rnd() * 512, cy = 28 + rnd() * 145;
      const cg = ctx.createRadialGradient(cx, cy, 4, cx, cy, 48 + rnd() * 40);
      cg.addColorStop(0, 'rgba(196,204,244,0.22)'); cg.addColorStop(1, 'rgba(80,96,156,0)');
      ctx.fillStyle = cg; ctx.beginPath(); ctx.ellipse(cx, cy, 62, 16, 0, 0, Math.PI * 2); ctx.fill();
    }
    const mg = ctx.createRadialGradient(148, 86, 8, 148, 86, 78);
    mg.addColorStop(0, '#fffce6'); mg.addColorStop(0.35, 'rgba(255,244,196,0.65)'); mg.addColorStop(1, 'rgba(160,180,240,0)');
    ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(148, 86, 78, 0, Math.PI * 2); ctx.fill();
    // Distant misty shoreline & willow silhouettes
    ctx.fillStyle = '#1c2a44';
    ctx.beginPath(); ctx.moveTo(0, 206); ctx.quadraticCurveTo(130, 174, 270, 198); ctx.quadraticCurveTo(400, 178, 512, 204); ctx.lineTo(512, 224); ctx.lineTo(0, 224); ctx.fill();
    // Shimmering Impressionist Lake + Golden Moonlight Reflection
    const lake = ctx.createLinearGradient(0, 204, 0, 384);
    lake.addColorStop(0, '#36548a'); lake.addColorStop(0.5, '#243c6a'); lake.addColorStop(1, '#121c38');
    ctx.fillStyle = lake; ctx.fillRect(0, 204, 512, 180);
    for (let r = 0; r < 22; r++) {
      const ry = 212 + r * 7.5;
      const rw = 26 + Math.sin(r * 0.7) * 14 + r * 1.4;
      ctx.fillStyle = `rgba(255,244,196,${0.48 - r * 0.015})`;
      ctx.beginPath(); ctx.ellipse(148 + (rnd() - 0.5) * 18, ry, rw * 0.65, 2.2, 0, 0, Math.PI * 2); ctx.fill();
    }
    // Graceful S-Necked Pair of White Swans
    [[302, 286, 1.0, 1], [372, 268, 0.72, -1]].forEach(([sx, sy, sc, dir]) => {
      ctx.save(); ctx.translate(sx, sy); ctx.scale(sc * dir, sc);
      ctx.fillStyle = 'rgba(255,250,248,0.20)'; ctx.beginPath(); ctx.ellipse(0, 20, 40, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fffaf4'; ctx.beginPath(); ctx.ellipse(0, 0, 38, 16, -0.05, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(-10, -10, 24, 14, -0.25, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fffaf4'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(24, -6); ctx.bezierCurveTo(38, -22, 18, -46, 36, -54); ctx.stroke();
      ctx.fillStyle = '#fffaf4'; ctx.beginPath(); ctx.arc(38, -54, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#e89642'; ctx.beginPath(); ctx.moveTo(44, -55); ctx.lineTo(54, -52); ctx.lineTo(44, -49); ctx.fill();
      ctx.restore();
    });
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _cache.set(key, tex);
  return tex;
}

export function createSoftSunbeamTexture() {
  const key = 'softSunbeam';
  if (_cache.has(key)) return _cache.get(key);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  const vg = ctx.createLinearGradient(0, 0, 0, 256);
  vg.addColorStop(0.0, 'rgba(255,255,255,0.0)');
  vg.addColorStop(0.18, 'rgba(255,255,255,0.72)');
  vg.addColorStop(0.65, 'rgba(255,255,255,0.28)');
  vg.addColorStop(1.0, 'rgba(255,255,255,0.0)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, 256, 256);
  // Feather left/right edges so ZERO hard rectangle borders ever show!
  ctx.globalCompositeOperation = 'destination-in';
  const hg = ctx.createLinearGradient(0, 0, 256, 0);
  hg.addColorStop(0.0, 'rgba(255,255,255,0)');
  hg.addColorStop(0.28, 'rgba(255,255,255,1)');
  hg.addColorStop(0.72, 'rgba(255,255,255,1)');
  hg.addColorStop(1.0, 'rgba(255,255,255,0)');
  ctx.fillStyle = hg;
  ctx.fillRect(0, 0, 256, 256);
  ctx.globalCompositeOperation = 'source-over';
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _cache.set(key, tex);
  return tex;
}

export function createStainedGlassLightPoolTexture() {
  const key = 'sgPoolOpticalV3';
  if (_cache.has(key)) return _cache.get(key);
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 512);
  const cx = 256, cy = 256;
  const sliceCols = ['#ff2e6d', '#ffbf18', '#2280ff', '#9c3cff', '#1fd1bd', '#ff6496'];
  // Paint jewel-tone glass panes with soft optical bloom (NO dark ink strokes!)
  ctx.save();
  for (let i = 0; i < 12; i++) {
    const a0 = (i / 12) * Math.PI * 2;
    const a1 = ((i + 1) / 12) * Math.PI * 2;
    const mid = (a0 + a1) * 0.5;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, 224, a0, a1);
    ctx.closePath();
    ctx.fillStyle = sliceCols[i % sliceCols.length];
    ctx.shadowColor = sliceCols[i % sliceCols.length];
    ctx.shadowBlur = 12;
    ctx.globalAlpha = 0.72;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx + Math.cos(mid) * 144, cy + Math.sin(mid) * 144, 34, 0, Math.PI * 2);
    ctx.fillStyle = sliceCols[(i + 2) % sliceCols.length];
    ctx.shadowColor = sliceCols[(i + 2) % sliceCols.length];
    ctx.shadowBlur = 10;
    ctx.globalAlpha = 0.88;
    ctx.fill();
  }
  ctx.beginPath(); ctx.arc(cx, cy, 58, 0, Math.PI * 2);
  ctx.fillStyle = '#ffe066'; ctx.shadowColor = '#ffd242'; ctx.shadowBlur = 14;
  ctx.globalAlpha = 0.94; ctx.fill();
  ctx.restore();

  // OPTICAL LEAD-CAME VOIDS: erase lead lines to pure alpha=0 so bare blank marble shows through!
  ctx.globalCompositeOperation = 'destination-out';
  ctx.strokeStyle = 'rgba(0,0,0,1)';
  ctx.lineWidth = 10;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const mid = a + Math.PI / 12;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 238, cy + Math.sin(a) * 238); ctx.stroke();
    ctx.beginPath(); ctx.arc(cx + Math.cos(mid) * 144, cy + Math.sin(mid) * 144, 36, 0, Math.PI * 2); ctx.lineWidth = 8; ctx.stroke();
    ctx.lineWidth = 10;
  }
  ctx.beginPath(); ctx.arc(cx, cy, 59, 0, Math.PI * 2); ctx.lineWidth = 10; ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, 224, 0, Math.PI * 2); ctx.lineWidth = 12; ctx.stroke();

  // Soft outer radial feather mask
  const mask = ctx.createRadialGradient(cx, cy, 125, cx, cy, 250);
  mask.addColorStop(0, 'rgba(255,255,255,1)');
  mask.addColorStop(0.78, 'rgba(255,255,255,0.92)');
  mask.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = mask;
  ctx.fillRect(0, 0, 512, 512);
  ctx.globalCompositeOperation = 'source-over';

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _cache.set(key, tex);
  return tex;
}

// =========================================================================
// 2. ROMAN CORINTHIAN COLUMNS, MARIE-THÉRÈSE CHANDELIER & LEATHER SOFA
// =========================================================================
export function createFlutedRomanColumnGeo(rTop = 0.22, rBot = 0.26, h = 8.4, flutes = 16) {
  const segR = flutes * 4;
  const segH = 12;
  const positions = [], uvs = [], indices = [];
  for (let ih = 0; ih <= segH; ih++) {
    const v = ih / segH;
    // Classical entasis slight swell at 1/3 height!
    const entasis = Math.sin(v * Math.PI) * 0.014;
    const baseR = rBot + (rTop - rBot) * v + entasis;
    const fluteDepth = 0.055 * Math.sin(Math.min(1, Math.max(0, (v - 0.04) / 0.92)) * Math.PI);
    for (let ir = 0; ir <= segR; ir++) {
      const u = ir / segR;
      const a = u * Math.PI * 2;
      const r = baseR * (1 - fluteDepth * Math.pow(Math.abs(Math.sin(flutes * 0.5 * a)), 1.6));
      positions.push(Math.cos(a) * r, v * h, Math.sin(a) * r);
      uvs.push(u, v);
    }
  }
  const row = segR + 1;
  for (let ih = 0; ih < segH; ih++) {
    for (let ir = 0; ir < segR; ir++) {
      const a = ih * row + ir, b = (ih + 1) * row + ir, c = (ih + 1) * row + (ir + 1), d = ih * row + (ir + 1);
      indices.push(a, d, b); indices.push(b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function buildRomanCorinthianColumn(x, z, h, marbleMat, goldMat) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.30, 0.76), marbleMat); plinth.position.y = 0.15;
  const torus1 = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.056, 12, 28), marbleMat); torus1.rotation.x = Math.PI / 2; torus1.position.y = 0.34;
  const scotia = new THREE.Mesh(new THREE.CylinderGeometry(0.265, 0.285, 0.12, 24), marbleMat); scotia.position.y = 0.43;
  const goldTrim1 = new THREE.Mesh(new THREE.TorusGeometry(0.282, 0.018, 8, 28), goldMat); goldTrim1.rotation.x = Math.PI / 2; goldTrim1.position.y = 0.39;
  const torus2 = new THREE.Mesh(new THREE.TorusGeometry(0.258, 0.042, 12, 28), marbleMat); torus2.rotation.x = Math.PI / 2; torus2.position.y = 0.50;
  const goldTrim2 = new THREE.Mesh(new THREE.TorusGeometry(0.266, 0.016, 8, 28), goldMat); goldTrim2.rotation.x = Math.PI / 2; goldTrim2.position.y = 0.535;
  const shaftH = Math.max(1.0, h - 1.15);
  const shaft = new THREE.Mesh(createFlutedRomanColumnGeo(0.22, 0.26, shaftH, 16), marbleMat);
  shaft.position.y = 0.51;
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.032, 10, 24), goldMat); collar.rotation.x = Math.PI / 2; collar.position.y = 0.51 + shaftH;
  // Sculpted Corinthian acanthus capital
  const bell = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.22, 0.38, 18), goldMat); bell.position.y = 0.51 + shaftH + 0.20;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.26, 7), goldMat);
    leaf.position.set(Math.cos(a) * 0.25, 0.51 + shaftH + 0.16, Math.sin(a) * 0.25);
    leaf.rotation.set(Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35);
    g.add(leaf);
  }
  const abacus = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.16, 0.76), marbleMat); abacus.position.y = h - 0.08;
  g.add(plinth, torus1, scotia, goldTrim1, torus2, goldTrim2, shaft, collar, bell, abacus);
  return g;
}

export function buildMarieThereseChandelier(goldMat, crystalMat, ivoryMat, scale = 1.0, armCount = 12) {
  const ch = new THREE.Group();
  // Gilded chain + faceted crystal baluster center stem
  const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.0, 10), goldMat); chain.position.y = -0.5; ch.add(chain);
  const stem = new THREE.Mesh(new THREE.LatheGeometry([
    new THREE.Vector2(0.02, 0), new THREE.Vector2(0.14, -0.18), new THREE.Vector2(0.06, -0.45),
    new THREE.Vector2(0.22, -0.82), new THREE.Vector2(0.09, -1.15), new THREE.Vector2(0.18, -1.42),
    new THREE.Vector2(0.04, -1.72), new THREE.Vector2(0, -1.92)
  ], 18), crystalMat);
  stem.position.y = -0.88; ch.add(stem);

  // Curved S-Scroll Brass Arms + Crystal Bobeches + Tapers + Festoon Swag Chains!
  const armR = armCount >= 10 ? 1.24 : 0.84;
  const armY = -2.18;
  for (let i = 0; i < armCount; i++) {
    const a = (i / armCount) * Math.PI * 2;
    const ca = Math.cos(a), sa = Math.sin(a);
    const armCurve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(ca * 0.16, armY + 0.18, sa * 0.16),
      new THREE.Vector3(ca * armR * 0.42, armY - 0.36, sa * armR * 0.42),
      new THREE.Vector3(ca * armR * 0.86, armY - 0.24, sa * armR * 0.86),
      new THREE.Vector3(ca * armR, armY + 0.12, sa * armR)
    );
    ch.add(new THREE.Mesh(new THREE.TubeGeometry(armCurve, 14, 0.018, 6, false), goldMat));
    const bob = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.03, 0.04, 12), crystalMat);
    bob.position.set(ca * armR, armY + 0.14, sa * armR);
    const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.22, 8), ivoryMat);
    candle.position.set(ca * armR, armY + 0.26, sa * armR);
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffe9a4 }));
    flame.position.set(ca * armR, armY + 0.40, sa * armR);
    const drop = new THREE.Mesh(new THREE.OctahedronGeometry(0.062, 0), crystalMat);
    drop.scale.y = 1.9; drop.position.set(ca * armR * 0.94, armY - 0.04, sa * armR * 0.94);
    ch.add(bob, candle, flame, drop);

    // Beaded crystal festoon swag draping between adjacent arms!
    const a2 = ((i + 1) / armCount) * Math.PI * 2;
    const swagCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(ca * armR, armY + 0.08, sa * armR),
      new THREE.Vector3(Math.cos((a + a2) * 0.5) * armR * 0.82, armY - 0.34, Math.sin((a + a2) * 0.5) * armR * 0.82),
      new THREE.Vector3(Math.cos(a2) * armR, armY + 0.08, Math.sin(a2) * armR)
    );
    for (let s = 1; s < 5; s++) {
      const pt = swagCurve.getPoint(s / 5);
      const bead = new THREE.Mesh(new THREE.OctahedronGeometry(0.032, 0), crystalMat);
      bead.position.copy(pt); ch.add(bead);
    }
  }
  const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.028, 8, 24), goldMat);
  crownRing.rotation.x = Math.PI / 2; crownRing.position.y = -1.25; ch.add(crownRing);
  ch.scale.setScalar(scale);
  return ch;
}

export function buildTuftedLeatherSofa(leatherMat, goldMat) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(createRoundedBoxGeo(2.35, 0.24, 0.96, 0.04, 2), goldMat); base.position.y = 0.22;
  const seatL = new THREE.Mesh(createRoundedBoxGeo(1.06, 0.20, 0.80, 0.06, 2), leatherMat); seatL.position.set(-0.54, 0.44, 0.06);
  const seatR = seatL.clone(); seatR.position.x = 0.54;
  const back = new THREE.Mesh(createRoundedBoxGeo(2.26, 0.72, 0.24, 0.08, 3), leatherMat); back.position.set(0, 0.76, -0.36);
  [-1.14, 1.14].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.88, 16), leatherMat);
    arm.rotation.x = Math.PI / 2; arm.position.set(ax, 0.62, 0.02); g.add(arm);
    const frontStud = new THREE.Mesh(new THREE.CircleGeometry(0.15, 14), goldMat);
    frontStud.position.set(ax, 0.62, 0.47); g.add(frontStud);
  });
  [[-1.05, -0.36], [1.05, -0.36], [-1.05, 0.36], [1.05, 0.36]].forEach(([fx, fz]) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.032, 0.16, 10), goldMat);
    foot.position.set(fx, 0.08, fz); g.add(foot);
  });
  g.add(base, seatL, seatR, back);
  return g;
}

// =========================================================================
// 3. CONCERT GRAND PIANO + WEB AUDIO 3/4 ROYAL WALTZ SYNTHESIZER
// =========================================================================
export function buildConcertGrandPiano(goldMat, leatherMat) {
  const g = new THREE.Group();
  const lacquerMat = new THREE.MeshPhysicalMaterial({ color: 0xfffaf4, roughness: 0.10, clearcoat: 0.96, clearcoatRoughness: 0.06 });
  // Straight keyboard edge at +Z (z = +0.76); S-curved tail extends backward to -Z (-1.55)!
  const rimShape = new THREE.Shape();
  rimShape.moveTo(-0.85, -0.76);
  rimShape.lineTo(0.85, -0.76);
  rimShape.bezierCurveTo(0.95, -0.2, 0.98, 0.45, 0.62, 1.05);
  rimShape.bezierCurveTo(0.32, 1.55, -0.38, 1.50, -0.58, 0.95);
  rimShape.bezierCurveTo(-0.74, 0.42, -0.82, -0.10, -0.85, -0.76);

  const rimGeo = new THREE.ExtrudeGeometry(rimShape, { depth: 0.32, bevelEnabled: true, bevelThickness: 0.025, bevelSize: 0.022, bevelSegments: 2 });
  rimGeo.rotateX(-Math.PI / 2);
  const body = new THREE.Mesh(rimGeo, lacquerMat); body.position.y = 0.72;
  // Interior golden cast-iron harp plate & shimmering piano strings!
  const harpGeo = new THREE.ExtrudeGeometry(rimShape, { depth: 0.04, bevelEnabled: false });
  harpGeo.rotateX(-Math.PI / 2);
  const harp = new THREE.Mesh(harpGeo, goldMat); harp.position.y = 1.03; harp.scale.set(0.90, 1, 0.90);
  for (let s = 0; s < 14; s++) {
    const str = new THREE.Mesh(new THREE.CylinderGeometry(0.005, 0.005, 1.45 - Math.abs(s - 6) * 0.08, 6), goldMat);
    str.rotation.x = Math.PI / 2; str.position.set(-0.56 + s * 0.086, 1.08, -0.18); g.add(str);
  }
  // Open Angled Lacquer Lid + Brass Prop Stick
  const lidGeo = new THREE.ExtrudeGeometry(rimShape, { depth: 0.045, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.01, bevelSegments: 2 });
  lidGeo.rotateX(-Math.PI / 2);
  const lidPivot = new THREE.Group(); lidPivot.position.set(-0.84, 1.07, 0);
  const lid = new THREE.Mesh(lidGeo, lacquerMat); lid.position.set(0.84, 0, 0); lidPivot.add(lid);
  lidPivot.rotation.z = 0.56;
  const propStick = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.88, 8), goldMat);
  propStick.position.set(0.68, 1.44, 0.35); propStick.rotation.z = 0.12;

  // Individual animated White & Ebony Black Keys!
  const keyBed = new THREE.Mesh(createRoundedBoxGeo(1.66, 0.12, 0.42, 0.02, 2), lacquerMat); keyBed.position.set(0, 0.72, 0.90);
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xfffffb, roughness: 0.18 });
  const blackMat = new THREE.MeshStandardMaterial({ color: 0x1a181e, roughness: 0.25 });
  const keys = [];
  for (let k = 0; k < 21; k++) {
    const wk = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.036, 0.26), whiteMat);
    wk.position.set(-0.70 + k * 0.070, 0.79, 0.92);
    g.add(wk); keys.push(wk);
    if (k < 20 && (k % 7 !== 2 && k % 7 !== 6)) {
      const bk = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.048, 0.16), blackMat);
      bk.position.set(-0.665 + k * 0.070, 0.81, 0.86);
      g.add(bk);
    }
  }
  // Music desk with sheet music
  const sheetC = makeCanvas(256, 160);
  const sctx = sheetC.getContext('2d');
  sctx.fillStyle = '#fff9ec'; sctx.fillRect(0, 0, 256, 160);
  sctx.strokeStyle = '#3a3028'; sctx.lineWidth = 1.5;
  for (let st = 0; st < 3; st++) {
    for (let ln = 0; ln < 5; ln++) {
      const yy = 24 + st * 48 + ln * 6;
      sctx.beginPath(); sctx.moveTo(16, yy); sctx.lineTo(240, yy); sctx.stroke();
    }
  }
  const desk = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.34, 0.024), new THREE.MeshStandardMaterial({ map: finishTex(sheetC, { color: true }), roughness: 0.85 }));
  desk.position.set(0, 1.24, 0.56); desk.rotation.x = -0.32;

  // Cabriole gilded legs + pedal lyre
  [[-0.68, 0.65], [0.68, 0.65], [-0.08, -1.08]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.036, 0.72, 12), goldMat); leg.position.set(lx, 0.36, lz); g.add(leg);
  });
  const lyre = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.58, 0.08), goldMat); lyre.position.set(0, 0.40, 0.56);
  const bench = new THREE.Mesh(createRoundedBoxGeo(0.96, 0.16, 0.44, 0.04, 2), leatherMat); bench.position.set(0, 0.50, 1.46);
  [-0.40, 0.40].forEach((bx) => [-0.14, 0.14].forEach((bz) => {
    const bl = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.018, 0.44, 8), goldMat); bl.position.set(bx, 0.22, 1.46 + bz); g.add(bl);
  }));
  // Floating golden musical note sprites!
  const noteCount = 14;
  const noteArr = new Float32Array(noteCount * 3);
  const noteGeo = new THREE.BufferGeometry();
  noteGeo.setAttribute('position', new THREE.BufferAttribute(noteArr, 3));
  const notePts = new THREE.Points(noteGeo, new THREE.PointsMaterial({ map: createMusicNoteTexture(), color: 0xffe484, size: 0.36, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false }));
  notePts.position.set(0, 1.25, 0.1);

  g.add(body, harp, lidPivot, propStick, keyBed, desk, lyre, bench, notePts);
  return { group: g, keys, notePts, noteGeo };
}

export function createGrandPianoPlayer() {
  let ctx = null;
  let timer = null;
  let playing = false;
  let step = 0;
  // Charming 3/4 Christmas Palace Waltz (MIDI notes)
  const MELODY = [
    72, 76, 79, 84, 79, 76,
    74, 77, 81, 83, 79, 74,
    76, 79, 84, 86, 84, 81,
    79, 76, 74, 72, 0, 74
  ];
  const BASS = [48, 55, 60, 50, 55, 59, 52, 57, 60, 55, 59, 62];
  const midiToFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);

  function strike(midi, gainAmt = 0.08, dur = 0.85) {
    if (!ctx || !midi) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'triangle';
    osc2.type = 'sine';
    osc.frequency.setValueAtTime(midiToFreq(midi), now);
    osc2.frequency.setValueAtTime(midiToFreq(midi) * 2, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainAmt, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    const g2 = ctx.createGain(); g2.gain.value = 0.25;
    osc.connect(g); osc2.connect(g2); g2.connect(g); g.connect(ctx.destination);
    osc.start(now); osc2.start(now); osc.stop(now + dur + 0.05); osc2.stop(now + dur + 0.05);
  }

  return {
    start(onNote) {
      if (playing) return;
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!ctx) ctx = new AC();
        if (ctx.state === 'suspended') ctx.resume();
      } catch (_) {}
      playing = true;
      timer = window.setInterval(() => {
        if (!playing) return;
        const m = MELODY[step % MELODY.length];
        if (m) {
          strike(m, 0.09, 0.72);
          onNote?.((m - 60) % 21);
        }
        if (step % 2 === 0) strike(BASS[Math.floor(step / 2) % BASS.length], 0.055, 1.15);
        step += 1;
      }, 360);
    },
    stop() {
      playing = false;
      if (timer) { window.clearInterval(timer); timer = null; }
    },
    isPlaying: () => playing
  };
}

// =========================================================================
// 4. ADORABLE BALLROOM ANIMAL TROUPE (Summoned by Long-Press on Dance Floor)
// =========================================================================
export function buildCuteBallroomAnimals(goldMat) {
  const group = new THREE.Group();
  group.visible = false;
  const specs = [
    { name: 'fox', fur: 0xe68436, belly: 0xfff4e8, acc: 0xd4a64a, ear: 'point', r: 1.25, ang: 0 },
    { name: 'bunny', fur: 0xfbe8ee, belly: 0xffffff, acc: 0xf48fb1, ear: 'long', r: 1.25, ang: Math.PI / 3 },
    { name: 'bear', fur: 0xa66e44, belly: 0xf2dfc8, acc: 0xb82442, ear: 'round', r: 1.25, ang: (Math.PI * 2) / 3 },
    { name: 'samoyed', fur: 0xfffdf8, belly: 0xffffff, acc: 0x7cb8e8, ear: 'point', r: 1.25, ang: Math.PI },
    { name: 'cat', fur: 0xf4b668, belly: 0xfff8ee, acc: 0xc28be8, ear: 'point', r: 1.25, ang: (Math.PI * 4) / 3 },
    { name: 'penguin', fur: 0x2a3446, belly: 0xffffff, acc: 0xffd264, ear: 'none', r: 1.25, ang: (Math.PI * 5) / 3 }
  ];
  const dancers = [];
  specs.forEach((sp) => {
    const a = new THREE.Group();
    const fMat = new THREE.MeshStandardMaterial({ color: sp.fur, roughness: 0.78 });
    const bMat = new THREE.MeshStandardMaterial({ color: sp.belly, roughness: 0.80 });
    const accMat = new THREE.MeshStandardMaterial({ color: sp.acc, roughness: 0.42 });
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 16), fMat); body.scale.set(0.95, 1.15, 0.86); body.position.y = 0.34;
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 12), bMat); belly.scale.set(0.9, 1.05, 0.72); belly.position.set(0, 0.32, 0.15);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 16), fMat); head.scale.set(1.06, 0.96, 0.98); head.position.set(0, 0.70, 0.05);
    // Shiny dark eyes + tiny white catchlights + rosy blush cheeks + dainty snout!
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1a1414, roughness: 0.12 });
    const shineMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const blushMat = new THREE.MeshStandardMaterial({ color: 0xf48fb1, roughness: 0.82 });
    [-0.075, 0.075].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), eyeMat); eye.position.set(ex, 0.73, 0.24);
      const gl = new THREE.Mesh(new THREE.SphereGeometry(0.011, 6, 6), shineMat); gl.position.set(ex + 0.01, 0.742, 0.268);
      const ch = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 6), blushMat); ch.scale.set(1.1, 0.58, 0.38); ch.position.set(ex * 1.68, 0.66, 0.225);
      a.add(eye, gl, ch);
    });
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 6), sp.name === 'penguin' ? goldMat : eyeMat); nose.position.set(0, 0.68, 0.27);
    // Soft flared pleated royal skirt / cape instead of stiff waist ring!
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, 0.22, 18, 1, false), accMat); skirt.position.y = 0.26;
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.028, 8, 18), goldMat); collar.rotation.x = Math.PI / 2; collar.position.y = 0.51;
    // Dancing arms / paws + sturdy cute little feet
    [-0.23, 0.23].forEach((ax) => {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.14, 6, 8), fMat);
      arm.position.set(ax, 0.44, 0.06); arm.rotation.z = ax > 0 ? -0.78 : 0.78; a.add(arm);
    });
    [-0.10, 0.10].forEach((fx) => {
      const foot = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), fMat); foot.scale.set(0.9, 0.6, 1.25); foot.position.set(fx, 0.06, 0.06); a.add(foot);
    });
    // Fluffy expressive tail!
    if (sp.name === 'bunny') {
      const tail = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), bMat); tail.position.set(0, 0.22, -0.25); a.add(tail);
    } else if (sp.name === 'fox' || sp.name === 'cat' || sp.name === 'samoyed') {
      const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.26, 6, 10), fMat); tail.position.set(0, 0.30, -0.28); tail.rotation.x = 0.65; a.add(tail);
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.062, 8, 6), bMat); tip.position.set(0, 0.42, -0.36); a.add(tip);
    }
    a.add(body, belly, head, nose, skirt, collar);
    if (sp.ear === 'long') {
      [-0.09, 0.09].forEach((ex) => {
        const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.22, 6, 10), fMat); ear.position.set(ex, 0.98, 0.02); ear.rotation.z = ex > 0 ? -0.18 : 0.18; a.add(ear);
      });
    } else if (sp.ear === 'point') {
      [-0.12, 0.12].forEach((ex) => {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.15, 8), fMat); ear.position.set(ex, 0.92, 0.02); a.add(ear);
      });
    } else if (sp.ear === 'round') {
      [-0.15, 0.15].forEach((ex) => {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 8), fMat); ear.position.set(ex, 0.90, 0.02); a.add(ear);
      });
    }
    group.add(a);
    dancers.push({ mesh: a, r: sp.r, baseAng: sp.ang });
  });

  return {
    group,
    dancers,
    update(elapsed, active, stepDt) {
      if (!active) { group.visible = false; return; }
      group.visible = true;
      dancers.forEach((d, idx) => {
        const ang = d.baseAng + elapsed * 0.55;
        d.mesh.position.set(Math.cos(ang) * d.r, Math.abs(Math.sin(elapsed * 5.2 + idx * 1.1)) * 0.14, 1.8 + Math.sin(ang) * d.r);
        // Face tangent/slightly outward so cute faces are clearly visible while waltzing!
        d.mesh.rotation.y = Math.atan2(Math.cos(ang), Math.sin(ang)) + Math.sin(elapsed * 2.5 + idx) * 0.45;
        d.mesh.scale.lerp(new THREE.Vector3(1.12, 1.12, 1.12), Math.min(1, stepDt * 6));
      });
    }
  };
}

// =========================================================================
// 5. 5 SWITCHABLE INFINITY POOL FLOATIES + ANIMATED FOLDING PARASOL
// =========================================================================
export function buildPoolFloatie(styleKey = 'swan', goldMat) {
  const g = new THREE.Group();
  if (styleKey === 'unicorn') {
    const whiteMat = new THREE.MeshPhysicalMaterial({ color: 0xfffaf6, roughness: 0.22, clearcoat: 0.5 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.145, 16, 32), whiteMat); ring.rotation.x = Math.PI / 2;
    const neckCurve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(0.32, 0.08, 0),
      new THREE.Vector3(0.56, 0.24, 0),
      new THREE.Vector3(0.46, 0.50, 0)
    );
    const neck = new THREE.Mesh(new THREE.TubeGeometry(neckCurve, 14, 0.082, 10, false), whiteMat);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.135, 14, 12), whiteMat); head.position.set(0.48, 0.52, 0);
    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), whiteMat); muzzle.scale.set(1.25, 0.78, 0.85); muzzle.position.set(0.59, 0.49, 0);
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.24, 8), goldMat); horn.position.set(0.54, 0.70, 0); horn.rotation.z = -0.35;
    const maneCols = [0xff8cb8, 0xffe07c, 0x8ce2ff, 0xc298f4];
    maneCols.forEach((col, i) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), new THREE.MeshStandardMaterial({ color: col }));
      m.position.set(0.40 + (i === 1 ? 0.04 : 0), 0.46 - i * 0.10, 0); g.add(m);
    });
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 10), new THREE.MeshStandardMaterial({ color: 0xff9ec4 }));
    tail.position.set(-0.54, 0.18, 0); tail.rotation.z = 1.0;
    g.add(ring, neck, head, muzzle, horn, tail);
  } else if (styleKey === 'donut') {
    const dough = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.165, 16, 32), new THREE.MeshStandardMaterial({ color: 0xe6a868, roughness: 0.58 }));
    dough.rotation.x = Math.PI / 2;
    const icing = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.148, 16, 32, Math.PI * 2), new THREE.MeshPhysicalMaterial({ color: 0xff8cb8, roughness: 0.18, clearcoat: 0.85 }));
    icing.rotation.x = Math.PI / 2; icing.position.y = 0.045;
    const sprCols = [0xffffff, 0xffe066, 0x6ce5ff, 0xa8f29e];
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const sp = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.015, 0.08), new THREE.MeshStandardMaterial({ color: sprCols[i % 4] }));
      sp.position.set(Math.cos(a) * 0.48, 0.18, Math.sin(a) * 0.48); sp.rotation.y = a * 1.4; g.add(sp);
    }
    g.add(dough, icing);
  } else if (styleKey === 'flamingo') {
    const mat = new THREE.MeshPhysicalMaterial({ color: 0xff6b9d, roughness: 0.22, clearcoat: 0.65 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.145, 16, 32), mat); ring.rotation.x = Math.PI / 2;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.085, 0.56, 12), mat); neck.position.set(0.38, 0.28, 0); neck.rotation.z = -0.35;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), mat); head.position.set(0.50, 0.54, 0);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.14, 8), new THREE.MeshStandardMaterial({ color: 0x222026 })); beak.rotation.z = -Math.PI * 0.6; beak.position.set(0.62, 0.51, 0);
    g.add(ring, neck, head, beak);
  } else if (styleKey === 'duck') {
    const mat = new THREE.MeshPhysicalMaterial({ color: 0xffdf58, roughness: 0.22, clearcoat: 0.6 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.15, 16, 32), mat); ring.rotation.x = Math.PI / 2;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 14), mat); head.position.set(0.36, 0.26, 0);
    const beak = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshStandardMaterial({ color: 0xff7b28 })); beak.scale.set(1.4, 0.45, 0.9); beak.position.set(0.52, 0.22, 0);
    g.add(ring, head, beak);
  } else {
    // Graceful Pink Swan w/ Golden Mini Crown
    const mat = new THREE.MeshPhysicalMaterial({ color: 0xf9b2ca, roughness: 0.22, clearcoat: 0.6 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.145, 16, 32), mat); ring.rotation.x = Math.PI / 2;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.52, 12), mat); neck.position.set(0.38, 0.26, 0); neck.rotation.z = -0.32;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 12), mat); head.position.set(0.48, 0.50, 0);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.11, 8), goldMat); beak.rotation.z = -Math.PI / 2; beak.position.set(0.60, 0.50, 0);
    [-0.44, 0.44].forEach((wz) => {
      const wing = new THREE.Mesh(new THREE.SphereGeometry(0.20, 12, 10), mat); wing.scale.set(1.3, 0.65, 0.35); wing.position.set(-0.08, 0.20, wz); g.add(wing);
    });
    g.add(ring, neck, head, beak);
  }
  return g;
}

export function buildAnimatedParasol(goldMat, fabricMat) {
  const g = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.12, 20), goldMat); base.position.y = 0.06;
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 2.75, 12), goldMat); pole.position.y = 1.38;
  const canopyPivot = new THREE.Group(); canopyPivot.position.y = 2.68;
  const ribCount = 8;
  const panelPivots = [];
  for (let i = 0; i < ribCount; i++) {
    const a = (i / ribCount) * Math.PI * 2;
    const rp = new THREE.Group(); rp.rotation.y = a;
    const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 1.55, 6), goldMat);
    rib.position.set(0.76, -0.18, 0); rib.rotation.z = Math.PI * 0.44;
    const panel = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.55, 3), i % 2 === 0 ? fabricMat : new THREE.MeshStandardMaterial({ color: 0xfff8f4, roughness: 0.72, side: THREE.DoubleSide }));
    panel.rotation.z = Math.PI * 0.44; panel.scale.set(0.22, 1.0, 1.0); panel.position.set(0.74, -0.16, 0);
    rp.add(rib, panel);
    canopyPivot.add(rp);
    panelPivots.push(rp);
  }
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), goldMat); finial.position.y = 0.10; canopyPivot.add(finial);
  g.add(base, pole, canopyPivot);
  return {
    group: g,
    setOpenAmount(t) {
      const clamped = Math.max(0.04, Math.min(1.0, t));
      panelPivots.forEach((rp) => { rp.rotation.z = -(1 - clamped) * 1.18; });
      canopyPivot.position.y = 2.68 - (1 - clamped) * 0.12;
    }
  };
}

// =========================================================================
// 6. OPENABLE MULLIONED FRENCH CASEMENT WINDOWS + EXTERIOR FLOWER BOX + VISTA
// =========================================================================
export function buildMullionedCasementWindow(winIdx, { width = 2.24, height = 3.20, ivoryMat, goldMat, roseVelvetMat, hasFlowerBox = true } = {}) {
  const group = new THREE.Group();
  const halfW = width * 0.5;
  const halfH = height * 0.5;

  // Deep architectural window jamb frame + interior & exterior sill
  const frameT = 0.12, frameD = 0.38;
  const jambL = new THREE.Mesh(new THREE.BoxGeometry(frameD, height + 0.16, frameT), ivoryMat); jambL.position.set(0, 0, -halfW - frameT * 0.35);
  const jambR = jambL.clone(); jambR.position.z = halfW + frameT * 0.35;
  const headB = new THREE.Mesh(new THREE.BoxGeometry(frameD + 0.04, frameT, width + 0.28), ivoryMat); headB.position.set(0, halfH + 0.04, 0);
  const sillB = new THREE.Mesh(createRoundedBoxGeo(frameD + 0.20, 0.14, width + 0.34, 0.025, 2), ivoryMat); sillB.position.set(0.04, -halfH - 0.05, 0);
  group.add(jambL, jambR, headB, sillB);

  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0xdff2ff, transparent: true, opacity: 0.22, roughness: 0.04, clearcoat: 1.0, side: THREE.DoubleSide, depthWrite: false
  });
  const muntinMat = ivoryMat;

  function buildLeaf(side) {
    // Hinge placed at outer edge (`z = ±halfW`), swings outward toward `-X`
    const leafW = halfW - 0.02;
    const leafH = height - 0.08;
    const pivot = new THREE.Group();
    pivot.position.set(-0.04, 0, side * halfW);
    const dirZ = -side; // points inward toward window center

    // Perimeter stiles & rails
    const stOuter = new THREE.Mesh(new THREE.BoxGeometry(0.06, leafH, 0.075), muntinMat); stOuter.position.set(0, 0, dirZ * 0.038);
    const stInner = new THREE.Mesh(new THREE.BoxGeometry(0.06, leafH, 0.075), muntinMat); stInner.position.set(0, 0, dirZ * (leafW - 0.038));
    const railTop = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.08, leafW), muntinMat); railTop.position.set(0, leafH * 0.5 - 0.04, dirZ * leafW * 0.5);
    const railBot = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.10, leafW), muntinMat); railBot.position.set(0, -leafH * 0.5 + 0.05, dirZ * leafW * 0.5);
    // Crisp 3D mullion grid dividers (`格子`): 1 vertical center muntin + 3 horizontal transoms => 2x4 panes per leaf!
    const vMuntin = new THREE.Mesh(new THREE.BoxGeometry(0.048, leafH - 0.12, 0.036), muntinMat); vMuntin.position.set(0, 0, dirZ * leafW * 0.5);
    pivot.add(stOuter, stInner, railTop, railBot, vMuntin);
    for (let r = 1; r <= 3; r++) {
      const hy = -leafH * 0.5 + (r / 4) * leafH;
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.036, leafW - 0.06), muntinMat);
      hBar.position.set(0, hy, dirZ * leafW * 0.5); pivot.add(hBar);
    }
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(leafW - 0.08, leafH - 0.10), glassMat);
    pane.rotation.y = Math.PI / 2; pane.position.set(0, 0, dirZ * leafW * 0.5);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.14, 8), goldMat);
    handle.position.set(0.055, -0.18, dirZ * (leafW - 0.05));
    pivot.add(pane, handle);
    return pivot;
  }

  const hingeL = buildLeaf(-1);
  const hingeR = buildLeaf(1);
  group.add(hingeL, hingeR);

  // Exterior Window Flower Box (`窗外小花圃`) mounted outside (`-X`) below sill
  if (hasFlowerBox) {
    const fb = new THREE.Group();
    fb.position.set(-0.46, -halfH - 0.24, 0);
    const boxMat = new THREE.MeshStandardMaterial({ color: 0xeee4d8, roughness: 0.78 });
    const soilMat = new THREE.MeshStandardMaterial({ color: 0x483224, roughness: 0.96 });
    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x3b7a44, roughness: 0.76 });
    const box = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.30, width + 0.08, 0.03, 2), boxMat);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.045, width + 0.14), goldMat); rim.position.y = 0.15;
    const soil = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.05, width - 0.04), soilMat); soil.position.y = 0.135;
    fb.add(box, rim, soil);
    // Twin gold scroll support brackets against exterior wall
    [-0.75, 0.75].forEach((bz) => {
      const brk = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.06, 0.06), goldMat); brk.position.set(0.10, -0.18, bz);
      const diag = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.05, 0.05), goldMat); diag.position.set(0.18, -0.26, bz); diag.rotation.z = 0.65;
      fb.add(brk, diag);
    });
    // Lush trailing greenery mounds + 5 real blooming roses + cheerful white/yellow daisies & lavender spikes
    for (let i = 0; i < 9; i++) {
      const fz = -width * 0.42 + (i / 8) * width * 0.84;
      const bush = new THREE.Mesh(new THREE.SphereGeometry(0.14 + (i % 2) * 0.03, 10, 8), foliageMat);
      bush.scale.set(1.0, 0.72, 1.25); bush.position.set(-0.04 + (i % 3 - 1) * 0.05, 0.22, fz);
      fb.add(bush);
      if (i % 2 === 0) {
        const vine = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), foliageMat);
        vine.scale.set(0.7, 1.8, 0.9); vine.position.set(-0.25, 0.02, fz); fb.add(vine);
      }
    }
    const roseOffsets = [-0.76, -0.38, 0.0, 0.38, 0.76];
    roseOffsets.forEach((rz, ri) => {
      const rose = buildRealRoseMesh(0.82);
      rose.position.set(-0.05 + (ri % 2 === 0 ? -0.05 : 0.05), 0.34, rz);
      fb.add(rose);
    });
    [-0.58, -0.18, 0.22, 0.60].forEach((dz) => {
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.26, 6), foliageMat); stem.position.set(-0.14, 0.28, dz);
      const petal = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.016, 10), new THREE.MeshStandardMaterial({ color: 0xfff8f2, roughness: 0.6 }));
      petal.position.set(-0.14, 0.42, dz); petal.rotation.z = 0.28;
      const core = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffd242 })); core.position.set(-0.14, 0.435, dz);
      fb.add(stem, petal, core);
    });
    group.add(fb);
  }

  // Interior gold pelmet + flanking tied velvet drapes safely OUTSIDE casement swing clearance
  const pelmet = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.26, width + 0.72), goldMat); pelmet.position.set(0.28, halfH + 0.20, 0);
  group.add(pelmet);
  [-1, 1].forEach((side) => {
    const dz = side * (halfW + 0.26);
    const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, height + 0.28, 12), roseVelvetMat);
    drape.position.set(0.30, 0.02, dz);
    const tie = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.028, 8, 16), goldMat);
    tie.rotation.x = Math.PI / 2; tie.position.set(0.30, -0.45, dz);
    group.add(drape, tie);
  });

  tagInteractive(group, {
    type: 'palaceWindow',
    winIdx,
    message: '🪟 双击这扇法式格子窗即可推开或合上，欣赏窗外花圃与花园雪景！'
  });

  return {
    group,
    hingeL,
    hingeR,
    targetOpen: 0,
    curOpen: 0,
    setOpen(t) {
      // Positive t swings both leaves outward toward `-X` above the exterior flower box
      const ang = t * 1.18;
      hingeL.rotation.y = -ang;
      hingeR.rotation.y = ang;
    }
  };
}

export function buildWindowExteriorVista({ glowDotTex }) {
  const group = new THREE.Group();

  // Dynamic sky backdrop outside left wall (`x = -34`)
  const skyMat = new THREE.MeshBasicMaterial({ color: 0x8cc2f2, side: THREE.DoubleSide });
  const skyWall = new THREE.Mesh(new THREE.PlaneGeometry(58, 30), skyMat);
  skyWall.rotation.y = Math.PI / 2; skyWall.position.set(-34, 10, 0);
  group.add(skyWall);

  // Rolling snowy winter garden ground
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf4f8fc, roughness: 0.90 });
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(24, 34), snowMat);
  ground.rotation.x = -Math.PI / 2; ground.position.set(-22.8, -0.05, 0);
  group.add(ground);

  // Distant stone garden balustrade wall
  const railMat = new THREE.MeshStandardMaterial({ color: 0xe6e0d8, roughness: 0.85 });
  const lowWall = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.95, 28), railMat);
  lowWall.position.set(-24.5, 0.42, 0); group.add(lowWall);

  // 10 frosted snow-dusted cypress & pine trees of varied heights
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x563c28, roughness: 0.9 });
  const pineMat = new THREE.MeshStandardMaterial({ color: 0x2f6048, roughness: 0.85 });
  [
    [-16.8, -8.2, 1.15], [-19.4, -5.6, 1.45], [-17.5, -2.1, 0.95], [-21.2, 0.8, 1.55],
    [-16.5, 3.6, 1.05], [-20.0, 6.2, 1.35], [-22.8, -7.2, 1.65], [-23.4, 3.2, 1.50],
    [-18.6, 9.2, 1.25], [-22.0, -3.5, 1.20]
  ].forEach(([tx, tz, sc]) => {
    const t = new THREE.Group(); t.position.set(tx, 0, tz);
    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.14 * sc, 0.20 * sc, 1.2 * sc, 8), trunkMat); tr.position.y = 0.6 * sc;
    t.add(tr);
    for (let l = 0; l < 3; l++) {
      const cone = new THREE.Mesh(new THREE.ConeGeometry((1.15 - l * 0.26) * sc, 1.85 * sc, 9), pineMat);
      cone.position.y = (1.6 + l * 1.1) * sc;
      const snowCap = new THREE.Mesh(new THREE.ConeGeometry((0.88 - l * 0.20) * sc, 0.72 * sc, 9), snowMat);
      snowCap.position.y = (2.22 + l * 1.1) * sc;
      t.add(cone, snowCap);
    }
    group.add(t);
  });

  // 4 European garden wrought-iron lanterns (glow warmly at Sunset & Night!)
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x26242a, roughness: 0.5, metalness: 0.7 });
  const lanternBulbMats = [];
  [-6.2, -1.6, 3.0, 7.6].forEach((lz) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.085, 3.1, 8), ironMat); pole.position.set(-15.0, 1.55, lz);
    const bMat = new THREE.MeshBasicMaterial({ color: 0xfff0c4 });
    lanternBulbMats.push(bMat);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.20, 12, 10), bMat); bulb.position.set(-15.0, 3.25, lz);
    group.add(pole, bulb);
  });

  // Layered distant alpine snowy mountain ridges
  const mtnMat = new THREE.MeshStandardMaterial({ color: 0xb8cde4, roughness: 0.88 });
  [[-31.2, -10, 8.5, 6.2], [-31.8, -1, 10.6, 7.5], [-31.0, 8.5, 9.2, 6.5]].forEach(([mx, mz, mh, mr]) => {
    const mtn = new THREE.Mesh(new THREE.ConeGeometry(mr, mh, 7), mtnMat);
    mtn.position.set(mx, mh * 0.45, mz); mtn.rotation.y = mz * 0.4;
    group.add(mtn);
  });

  // Exterior clouds (Day/Sunset) + Moon & Stars (Night)
  const clouds = new THREE.Group();
  [[-29, 11.5, -6, 1.8], [-29.5, 13.0, 4.5, 2.2]].forEach(([cx, cy, cz, cs]) => {
    const cg = new THREE.Group(); cg.position.set(cx, cy, cz);
    [[-1.0, 0, 0, 0.9], [0, 0.45, 0, 1.2], [1.0, 0.05, 0, 0.85]].forEach(([ox, oy, oz, r]) => {
      const p = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), new THREE.MeshBasicMaterial({ color: 0xfffaf6, transparent: true, opacity: 0.86 }));
      p.position.set(0, oy * cs * 0.5, ox * cs * 0.6); p.scale.set(0.45 * cs, 0.55 * cs, cs);
      cg.add(p);
    });
    clouds.add(cg);
  });
  const nightGroup = new THREE.Group();
  const extStarArr = new Float32Array(120 * 3);
  for (let i = 0; i < 120; i++) {
    extStarArr[i * 3] = -32.6;
    extStarArr[i * 3 + 1] = 4.5 + Math.abs(Math.sin(i * 4.3)) * 14;
    extStarArr[i * 3 + 2] = (Math.cos(i * 9.7)) * 22;
  }
  const extStarGeo = new THREE.BufferGeometry(); extStarGeo.setAttribute('position', new THREE.BufferAttribute(extStarArr, 3));
  nightGroup.add(new THREE.Points(extStarGeo, new THREE.PointsMaterial({ map: glowDotTex, color: 0xfff4d0, size: 0.45, transparent: true, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: false })));
  const extMoon = new THREE.Mesh(new THREE.CircleGeometry(1.4, 24), new THREE.MeshBasicMaterial({ color: 0xfff4c8, side: THREE.DoubleSide }));
  extMoon.rotation.y = Math.PI / 2; extMoon.position.set(-32.4, 11.2, 1.2);
  nightGroup.add(extMoon);
  group.add(clouds, nightGroup);

  return {
    group,
    updateTheme(mode, elapsed) {
      if (mode === 'day') {
        skyMat.color.setHex(0x88c4f4); mtnMat.color.setHex(0xd4e4f4);
        clouds.visible = true; nightGroup.visible = false;
        lanternBulbMats.forEach((m) => m.color.setHex(0xefe6cc));
      } else if (mode === 'sunset') {
        skyMat.color.setHex(0xe88ca0); mtnMat.color.setHex(0xd298a8);
        clouds.visible = true; nightGroup.visible = false;
        lanternBulbMats.forEach((m) => m.color.setHex(0xffd270));
      } else {
        skyMat.color.setHex(0x161838); mtnMat.color.setHex(0x2a345c);
        clouds.visible = false; nightGroup.visible = true;
        lanternBulbMats.forEach((m) => m.color.setHex(0xffe488));
      }
      clouds.position.z = Math.sin(elapsed * 0.08) * 3.0;
    },
    updateDayProgress(p, elapsed) {
      const cDawn = new THREE.Color(0xf6b0a0), cNoon = new THREE.Color(0x84c4f6), cSet = new THREE.Color(0xe6849c), cNight = new THREE.Color(0x141838);
      const mDawn = new THREE.Color(0xe8c4cc), mNoon = new THREE.Color(0xd8e8f8), mSet = new THREE.Color(0xd496a8), mNight = new THREE.Color(0x2a345c);
      if (p < 0.22) {
        const t = p / 0.22;
        skyMat.color.copy(cNight).lerp(cDawn, t); mtnMat.color.copy(mNight).lerp(mDawn, t);
        clouds.visible = t > 0.35; nightGroup.visible = t < 0.65;
      } else if (p < 0.52) {
        const t = (p - 0.22) / 0.30;
        skyMat.color.copy(cDawn).lerp(cNoon, t); mtnMat.color.copy(mDawn).lerp(mNoon, t);
        clouds.visible = true; nightGroup.visible = false;
      } else if (p < 0.74) {
        const t = (p - 0.52) / 0.22;
        skyMat.color.copy(cNoon).lerp(cSet, t); mtnMat.color.copy(mNoon).lerp(mSet, t);
        clouds.visible = true; nightGroup.visible = false;
      } else {
        const t = (p - 0.74) / 0.26;
        skyMat.color.copy(cSet).lerp(cNight, t); mtnMat.color.copy(mSet).lerp(mNight, t);
        clouds.visible = t < 0.45; nightGroup.visible = t > 0.3;
      }
      const lit = p > 0.58 || p < 0.16;
      lanternBulbMats.forEach((m) => m.color.setHex(lit ? 0xffe488 : 0xefe6cc));
      clouds.position.z = Math.sin(elapsed * 0.08) * 3.0;
    }
  };
}

// =========================================================================
// 7. CARVED WARM PALACE FIREPLACE (Layered Billowing Flames + Embers) & CONCERT HARP
// =========================================================================
export function buildWarmPalaceFireplace(whiteMarbleMat, goldMat, ironMat, glowDotTex) {
  const g = new THREE.Group();
  const hearth = new THREE.Mesh(createRoundedBoxGeo(3.6, 0.18, 1.05, 0.03, 2), whiteMarbleMat); hearth.position.set(0, 0.09, 0.22);
  const body = new THREE.Mesh(new THREE.BoxGeometry(3.2, 2.15, 0.62), whiteMarbleMat); body.position.set(0, 1.16, -0.02);
  // Twin fluted side pilasters & carved gilded mantel frieze
  [-1.25, 1.25].forEach((px) => {
    const pil = new THREE.Mesh(new THREE.BoxGeometry(0.42, 2.02, 0.72), whiteMarbleMat); pil.position.set(px, 1.10, 0.04);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.16, 0.78), goldMat); cap.position.set(px, 2.08, 0.04);
    g.add(pil, cap);
  });
  const frieze = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.22, 0.12), goldMat); frieze.position.set(0, 1.98, 0.32);
  const shelf = new THREE.Mesh(createRoundedBoxGeo(3.7, 0.16, 0.86, 0.03, 2), whiteMarbleMat); shelf.position.set(0, 2.26, 0.08);
  const shelfGold = new THREE.Mesh(new THREE.BoxGeometry(3.76, 0.05, 0.89), goldMat); shelfGold.position.set(0, 2.34, 0.08);
  // Arched dark iron firebox surround + glowing coal bed
  const fireBack = new THREE.Mesh(new THREE.BoxGeometry(1.76, 1.48, 0.32), ironMat); fireBack.position.set(0, 0.90, 0.18);
  const archRim = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.055, 8, 24, Math.PI), goldMat); archRim.position.set(0, 0.94, 0.34);
  const coals = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.12, 0.42), new THREE.MeshBasicMaterial({ color: 0xff5a18 })); coals.position.set(0, 0.24, 0.28);
  // Stacked charred birch logs + iron andirons
  const logMat = new THREE.MeshStandardMaterial({ color: 0x3b261c, roughness: 0.94 });
  [[-0.22, 0.34, 0.30, 0.18], [0.22, 0.34, 0.30, -0.18], [0.0, 0.44, 0.26, 0.08], [0.04, 0.30, 0.36, -0.35]].forEach(([lx, ly, lz, rz]) => {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 1.05, 10), logMat);
    log.rotation.z = Math.PI / 2 + rz; log.position.set(lx, ly, lz); g.add(log);
  });
  [-0.58, 0.58].forEach((ax) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, 0.56, 8), goldMat); post.position.set(ax, 0.44, 0.50);
    const fin = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), goldMat); fin.position.set(ax, 0.74, 0.50);
    g.add(post, fin);
  });
  // 10 Layered billowing flame tongues (white-gold core -> amber -> crimson outer!)
  const flames = [];
  const fCols = [0xfff2a8, 0xffbe38, 0xff7b20, 0xe84418];
  for (let i = 0; i < 10; i++) {
    const fx = -0.50 + (i / 9) * 1.0;
    const h = i % 3 === 1 ? 0.88 : 0.62 + (i % 2) * 0.18;
    const fm = new THREE.MeshBasicMaterial({ color: fCols[i % fCols.length], transparent: true, opacity: i % 2 === 0 ? 0.88 : 0.72, blending: THREE.AdditiveBlending, depthWrite: false });
    const fl = new THREE.Mesh(new THREE.ConeGeometry(0.14 + (i % 2) * 0.05, h, 8), fm);
    fl.position.set(fx, 0.38 + h * 0.45, 0.30 + (i % 2) * 0.05);
    flames.push({ mesh: fl, baseH: h, phase: i * 1.1 });
    g.add(fl);
  }
  // 24 Rising glowing orange embers
  const embCount = 24;
  const embArr = new Float32Array(embCount * 3);
  const embGeo = new THREE.BufferGeometry(); embGeo.setAttribute('position', new THREE.BufferAttribute(embArr, 3));
  const embPts = new THREE.Points(embGeo, new THREE.PointsMaterial({ map: glowDotTex, color: 0xffa838, size: 0.16, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
  embPts.position.set(0, 0.45, 0.32);

  g.add(hearth, body, frieze, shelf, shelfGold, fireBack, archRim, coals, embPts);
  return {
    group: g,
    update(elapsed, boost = 1.0) {
      flames.forEach((f) => {
        const s = (0.85 + Math.sin(elapsed * 10 + f.phase) * 0.24 + Math.cos(elapsed * 16 + f.phase * 2) * 0.1) * boost;
        f.mesh.scale.set(0.95 + Math.sin(elapsed * 7 + f.phase) * 0.1, s, 1);
        f.mesh.rotation.z = Math.sin(elapsed * 6 + f.phase) * 0.14;
      });
      const ea = embGeo.attributes.position.array;
      for (let i = 0; i < embCount; i++) {
        const tau = (elapsed * 0.8 + i * 0.17) % 1.0;
        ea[i * 3] = Math.sin(i * 3.1 + elapsed * 2.2) * 0.56;
        ea[i * 3 + 1] = tau * 1.25;
        ea[i * 3 + 2] = Math.cos(i * 2.3 + elapsed * 1.6) * 0.12;
      }
      embGeo.attributes.position.needsUpdate = true;
    }
  };
}

export function buildConcertHarp(goldMat, ivoryMat) {
  const g = new THREE.Group();
  // Sculpted pedestal base + gilded claw feet
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.38, 0.16, 20), goldMat); base.position.y = 0.08;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 6), goldMat); foot.scale.set(1.2, 0.6, 1.2);
    foot.position.set(Math.cos(a) * 0.34, 0.04, Math.sin(a) * 0.34); g.add(foot);
  }
  // Tapered vertical fluted pillar crowned with baroque scroll capital
  const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.068, 1.88, 14), goldMat); pillar.position.set(-0.28, 1.02, 0);
  const crown = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), goldMat); crown.scale.set(1, 1.4, 1); crown.position.set(-0.28, 1.98, 0);
  // Tapered cream-and-gold diagonal soundbox
  const sBox = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.48, 0.24), ivoryMat);
  sBox.position.set(0.16, 0.78, 0); sBox.rotation.z = -0.34;
  const sTrim = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.50, 0.26), goldMat);
  sTrim.position.set(0.22, 0.78, 0); sTrim.rotation.z = -0.34;
  // Curved harmonic S-neck (`TubeGeometry`)
  const neckCurve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(-0.28, 1.92, 0),
    new THREE.Vector3(0.02, 2.02, 0),
    new THREE.Vector3(0.22, 1.62, 0),
    new THREE.Vector3(0.42, 1.48, 0)
  );
  const neck = new THREE.Mesh(new THREE.TubeGeometry(neckCurve, 22, 0.042, 10, false), goldMat);
  // 18 taut graduated harp strings (with red C & blue F guide strings!)
  const strWhite = new THREE.MeshBasicMaterial({ color: 0xfff8dc });
  const strRed = new THREE.MeshBasicMaterial({ color: 0xd93848 });
  const strBlue = new THREE.MeshBasicMaterial({ color: 0x2b68c8 });
  for (let i = 0; i < 18; i++) {
    const t = i / 17;
    const topPt = neckCurve.getPoint(0.06 + t * 0.88);
    const botY = 0.22 + t * 1.12;
    const botX = -0.18 + t * 0.56;
    const len = Math.max(0.14, Math.hypot(topPt.x - botX, topPt.y - botY));
    const mat = i % 7 === 0 ? strRed : i % 7 === 3 ? strBlue : strWhite;
    const st = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, len, 5), mat);
    st.position.set((topPt.x + botX) * 0.5, (topPt.y + botY) * 0.5, 0);
    st.rotation.z = -Math.atan2(topPt.x - botX, topPt.y - botY);
    g.add(st);
  }
  const spArr = new Float32Array(12 * 3);
  const spGeo = new THREE.BufferGeometry(); spGeo.setAttribute('position', new THREE.BufferAttribute(spArr, 3));
  const spPts = new THREE.Points(spGeo, new THREE.PointsMaterial({ color: 0xffe484, size: 0.14, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false }));
  g.add(base, pillar, crown, sBox, sTrim, neck, spPts);
  let sparkT = 0;
  return {
    group: g,
    triggerSparkle() { sparkT = 1.6; },
    update(elapsed, dt) {
      if (sparkT > 0) {
        sparkT = Math.max(0, sparkT - dt);
        spPts.material.opacity = Math.min(1, sparkT * 0.9);
        const a = spGeo.attributes.position.array;
        for (let i = 0; i < 12; i++) {
          a[i * 3] = Math.sin(i * 1.7 + elapsed * 4) * 0.42;
          a[i * 3 + 1] = 0.6 + ((elapsed * 1.2 + i * 0.12) % 1.4);
          a[i * 3 + 2] = Math.cos(i * 2.1 + elapsed * 3) * 0.28;
        }
        spGeo.attributes.position.needsUpdate = true;
      } else {
        spPts.material.opacity = 0;
      }
    }
  };
}

export function playHarpGlissando() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = new AC();
    if (ctx.state === 'suspended') ctx.resume();
    const notes = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84, 88];
    const now = ctx.currentTime;
    notes.forEach((m, i) => {
      const t0 = now + i * 0.065;
      const f = 440 * Math.pow(2, (m - 69) / 12);
      const osc = ctx.createOscillator();
      const gn = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, t0);
      gn.gain.setValueAtTime(0.0001, t0);
      gn.gain.linearRampToValueAtTime(0.085, t0 + 0.015);
      gn.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.35);
      osc.connect(gn); gn.connect(ctx.destination);
      osc.start(t0); osc.stop(t0 + 1.4);
    });
  } catch (_) {}
}
