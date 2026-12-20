import * as THREE from 'three';
import { createRoundedBoxGeo } from './models/proModelingKit.js?v=202612080135';

const _texCache = new Map();
let _cachedEnvTex = null;

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

function makeRng(seedStart = 1337) {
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
// 1. STUDIO SOFTBOX PMREM ENVIRONMENT (Makes metals gleam & matte glow!)
// =========================================================================
export function createStudioPMREMEnvironment(renderer) {
  if (_cachedEnvTex) return _cachedEnvTex;
  if (!renderer || typeof THREE.PMREMGenerator !== 'function') return null;
  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x2d2426);

    const addPanel = (w, h, color, intensity, pos, lookAt) => {
      const mat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      m.position.set(pos[0], pos[1], pos[2]);
      m.lookAt(lookAt[0], lookAt[1], lookAt[2]);
      envScene.add(m);
    };

    // Overhead warm bakery softbox strip
    addPanel(14, 6, 0xfff7ea, 2.2, [0, 8, 1], [0, 0, 0]);
    // Left daylight patisserie window
    addPanel(8, 7, 0xedf6ff, 1.9, [-9, 3.5, 4], [0, 1, 0]);
    // Right golden oven-light warm bounce
    addPanel(7, 6, 0xffd5a0, 1.75, [9, 3.0, 3], [0, 1, 0]);
    // Rear rim highlight bar
    addPanel(12, 3.2, 0xfff0dc, 1.4, [0, 5.0, -8], [0, 1, 0]);
    // Front subtle fill strip for curved glass/porcelain reflections
    addPanel(10, 4.0, 0xfff4eb, 0.95, [0, 2.2, 9], [0, 1, 0]);
    // Warm marble bounce floor
    addPanel(18, 18, 0xb8a394, 0.72, [0, -3.5, 0], [0, 0, 0]);

    const rt = pmrem.fromScene(envScene, 0.035);
    _cachedEnvTex = rt.texture;
    pmrem.dispose();
    return _cachedEnvTex;
  } catch (_) {
    return null;
  }
}

// =========================================================================
// 2. PROCEDURAL 512x512 PBR TEXTURE PACKS (cached)
// =========================================================================
export function createBrushedMetalMaps(baseHex = '#bfc6ce', streakIntensity = 0.14) {
  const key = `brushed:${baseHex}:${streakIntensity}`;
  if (_texCache.has(key)) return _texCache.get(key);
  const S = 512;
  const cMap = makeCanvas(S, S);
  const cBump = makeCanvas(S, S);
  const cRough = makeCanvas(S, S);
  const ctxM = cMap.getContext('2d');
  const ctxB = cBump.getContext('2d');
  const ctxR = cRough.getContext('2d');

  ctxM.fillStyle = baseHex;
  ctxM.fillRect(0, 0, S, S);
  ctxB.fillStyle = '#808080';
  ctxB.fillRect(0, 0, S, S);
  ctxR.fillStyle = '#484848';
  ctxR.fillRect(0, 0, S, S);

  const rnd = makeRng(4201);
  for (let i = 0; i < 1900; i++) {
    const y = rnd() * S;
    const x = rnd() * S;
    const len = 60 + rnd() * 240;
    const light = rnd() > 0.48;
    const alpha = (0.04 + rnd() * streakIntensity) * (light ? 1.0 : 0.85);
    ctxM.fillStyle = light ? `rgba(255,255,255,${alpha})` : `rgba(20,24,30,${alpha})`;
    ctxM.fillRect(x, y, len, 1);
    const bv = Math.round(light ? 140 + rnd() * 55 : 70 + rnd() * 45);
    ctxB.fillStyle = `rgb(${bv},${bv},${bv})`;
    ctxB.fillRect(x, y, len, 1);
    const rv = Math.round(48 + rnd() * 68);
    ctxR.fillStyle = `rgb(${rv},${rv},${rv})`;
    ctxR.fillRect(x, y, len, 1.5);
  }
  const pack = {
    map: finishTex(cMap, { color: true }),
    bumpMap: finishTex(cBump),
    roughnessMap: finishTex(cRough)
  };
  _texCache.set(key, pack);
  return pack;
}

export function createFrostedMattePlasticMaps(baseHex = '#f5efe9') {
  const key = `frosted:${baseHex}`;
  if (_texCache.has(key)) return _texCache.get(key);
  const S = 512;
  const cMap = makeCanvas(S, S);
  const cBump = makeCanvas(S, S);
  const cRough = makeCanvas(S, S);
  const ctxM = cMap.getContext('2d');
  const ctxB = cBump.getContext('2d');
  const ctxR = cRough.getContext('2d');

  ctxM.fillStyle = baseHex;
  ctxM.fillRect(0, 0, S, S);
  ctxB.fillStyle = '#808080';
  ctxB.fillRect(0, 0, S, S);
  ctxR.fillStyle = '#929292';
  ctxR.fillRect(0, 0, S, S);

  const rnd = makeRng(7331);
  for (let i = 0; i < 9000; i++) {
    const x = rnd() * S;
    const y = rnd() * S;
    const sz = 1 + rnd() * 2.2;
    const up = rnd() > 0.5;
    ctxM.fillStyle = up ? 'rgba(255,255,255,0.035)' : 'rgba(60,48,42,0.032)';
    ctxM.fillRect(x, y, sz, sz);
    const b = Math.round(108 + rnd() * 44);
    ctxB.fillStyle = `rgb(${b},${b},${b})`;
    ctxB.fillRect(x, y, sz, sz);
    const r = Math.round(128 + rnd() * 48);
    ctxR.fillStyle = `rgb(${r},${r},${r})`;
    ctxR.fillRect(x, y, sz, sz);
  }
  const pack = {
    map: finishTex(cMap, { color: true }),
    bumpMap: finishTex(cBump),
    roughnessMap: finishTex(cRough)
  };
  _texCache.set(key, pack);
  return pack;
}

export function createSpongeCrumbMaps() {
  const key = 'spongeCrumb';
  if (_texCache.has(key)) return _texCache.get(key);
  const S = 512;
  const cMap = makeCanvas(S, S);
  const cBump = makeCanvas(S, S);
  const cRough = makeCanvas(S, S);
  const ctxM = cMap.getContext('2d');
  const ctxB = cBump.getContext('2d');
  const ctxR = cRough.getContext('2d');

  // Neutral warm off-white base so Three.js material.color tints smoothly through Maillard curve!
  ctxM.fillStyle = '#fbf4e2';
  ctxM.fillRect(0, 0, S, S);
  ctxB.fillStyle = '#d4d4d4';
  ctxB.fillRect(0, 0, S, S);
  ctxR.fillStyle = '#e6e6e6';
  ctxR.fillRect(0, 0, S, S);

  const rnd = makeRng(2468);
  // Soft airy cloud mottling
  for (let i = 0; i < 420; i++) {
    const x = rnd() * S;
    const y = rnd() * S;
    const r = 8 + rnd() * 24;
    ctxM.fillStyle = i % 2 === 0 ? 'rgba(255,250,235,0.22)' : 'rgba(218,186,128,0.14)';
    ctxM.beginPath();
    ctxM.arc(x, y, r, 0, Math.PI * 2);
    ctxM.fill();
  }
  // Open-cell irregular sponge pores
  for (let i = 0; i < 2400; i++) {
    const x = rnd() * S;
    const y = rnd() * S;
    const rx = 1.2 + rnd() * 4.4;
    const ry = rx * (0.55 + rnd() * 0.7);
    const ang = rnd() * Math.PI;
    ctxM.save();
    ctxM.translate(x, y);
    ctxM.rotate(ang);
    ctxM.fillStyle = `rgba(148,108,58,${0.18 + rnd() * 0.34})`;
    ctxM.beginPath();
    ctxM.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctxM.fill();
    ctxM.restore();

    const bv = Math.round(28 + rnd() * 78);
    ctxB.save();
    ctxB.translate(x, y);
    ctxB.rotate(ang);
    ctxB.fillStyle = `rgb(${bv},${bv},${bv})`;
    ctxB.beginPath();
    ctxB.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctxB.fill();
    ctxB.restore();
  }
  // Extra large tender crumb pockets
  for (let i = 0; i < 160; i++) {
    const x = rnd() * S;
    const y = rnd() * S;
    const r = 3.5 + rnd() * 6.5;
    ctxM.fillStyle = `rgba(128,88,42,${0.26 + rnd() * 0.25})`;
    ctxM.beginPath();
    ctxM.ellipse(x, y, r, r * (0.55 + rnd() * 0.4), rnd() * Math.PI, 0, Math.PI * 2);
    ctxM.fill();
    ctxB.fillStyle = '#181818';
    ctxB.beginPath();
    ctxB.ellipse(x, y, r, r * 0.7, 0, 0, Math.PI * 2);
    ctxB.fill();
  }

  // Neutral warm off-white base so Three.js material.color tints smoothly through Maillard curve!
  const pack = {
    map: finishTex(cMap, { color: true, rx: 4, ry: 1.8 }),
    bumpMap: finishTex(cBump, { rx: 4, ry: 1.8 }),
    roughnessMap: finishTex(cRough, { rx: 4, ry: 1.8 })
  };
  _texCache.set(key, pack);
  return pack;
}

export function createSpongeSideCrumbMaps() {
  const key = 'spongeSideCrumb';
  if (_texCache.has(key)) return _texCache.get(key);
  const base = createSpongeCrumbMaps();
  const cloneRepeat = (t, rx, ry) => {
    const c = t.clone();
    c.repeat.set(rx, ry);
    c.wrapS = c.wrapT = THREE.RepeatWrapping;
    c.needsUpdate = true;
    return c;
  };
  const pack = {
    map: cloneRepeat(base.map, 7, 0.55),
    bumpMap: cloneRepeat(base.bumpMap, 7, 0.55),
    roughnessMap: cloneRepeat(base.roughnessMap, 7, 0.55)
  };
  _texCache.set(key, pack);
  return pack;
}

export function createChouxCrustMaps() {
  const key = 'chouxCrust';
  if (_texCache.has(key)) return _texCache.get(key);
  const S = 512;
  const cMap = makeCanvas(S, S);
  const cBump = makeCanvas(S, S);
  const cRough = makeCanvas(S, S);
  const ctxM = cMap.getContext('2d');
  const ctxB = cBump.getContext('2d');
  const ctxR = cRough.getContext('2d');

  ctxM.fillStyle = '#fbf4e6';
  ctxM.fillRect(0, 0, S, S);
  ctxB.fillStyle = '#888888';
  ctxB.fillRect(0, 0, S, S);
  ctxR.fillStyle = '#888888';
  ctxR.fillRect(0, 0, S, S);

  const rnd = makeRng(8842);
  // Subtle toasted egg-wash dappling & tiny craquelin sugar sparkles
  for (let i = 0; i < 650; i++) {
    const x = rnd() * S;
    const y = rnd() * S;
    const r = 6 + rnd() * 22;
    const dark = rnd() > 0.45;
    ctxM.fillStyle = dark ? 'rgba(176,120,62,0.11)' : 'rgba(255,250,238,0.16)';
    ctxM.beginPath();
    ctxM.arc(x, y, r, 0, Math.PI * 2);
    ctxM.fill();
    const b = Math.round(dark ? 90 + rnd() * 30 : 145 + rnd() * 45);
    ctxB.fillStyle = `rgba(${b},${b},${b},0.35)`;
    ctxB.beginPath();
    ctxB.arc(x, y, r * 0.75, 0, Math.PI * 2);
    ctxB.fill();
    const rv = Math.round(dark ? 110 + rnd() * 40 : 155 + rnd() * 45);
    ctxR.fillStyle = `rgba(${rv},${rv},${rv},0.35)`;
    ctxR.beginPath();
    ctxR.arc(x, y, r, 0, Math.PI * 2);
    ctxR.fill();
  }
  // Organic bake fissures / fine craquelin crack lines
  for (let i = 0; i < 55; i++) {
    ctxM.strokeStyle = `rgba(140,86,38,${0.12 + rnd() * 0.14})`;
    ctxB.strokeStyle = 'rgba(42,42,42,0.45)';
    ctxM.lineWidth = 1.2 + rnd() * 2.0;
    ctxB.lineWidth = 2.0;
    let x = rnd() * S;
    let y = rnd() * S;
    ctxM.beginPath();
    ctxB.beginPath();
    ctxM.moveTo(x, y);
    ctxB.moveTo(x, y);
    for (let s = 0; s < 5; s++) {
      x += (rnd() - 0.5) * 44;
      y += (rnd() - 0.5) * 44;
      ctxM.lineTo(x, y);
      ctxB.lineTo(x, y);
    }
    ctxM.stroke();
    ctxB.stroke();
  }
  const pack = {
    map: finishTex(cMap, { color: true }),
    bumpMap: finishTex(cBump),
    roughnessMap: finishTex(cRough)
  };
  _texCache.set(key, pack);
  return pack;
}

export function createWaffleConeMaps() {
  const key = 'waffleCone';
  if (_texCache.has(key)) return _texCache.get(key);
  const S = 512;
  const cMap = makeCanvas(S, S);
  const cBump = makeCanvas(S, S);
  const ctxM = cMap.getContext('2d');
  const ctxB = cBump.getContext('2d');

  ctxM.fillStyle = '#c4833f';
  ctxM.fillRect(0, 0, S, S);
  ctxB.fillStyle = '#505050';
  ctxB.fillRect(0, 0, S, S);

  const step = 32;
  for (let i = -S; i < S * 2; i += step) {
    ctxM.strokeStyle = '#e5b26a';
    ctxM.lineWidth = 7;
    ctxM.beginPath(); ctxM.moveTo(i, 0); ctxM.lineTo(i + S, S); ctxM.stroke();
    ctxM.beginPath(); ctxM.moveTo(i, S); ctxM.lineTo(i + S, 0); ctxM.stroke();

    ctxM.strokeStyle = '#8b511e';
    ctxM.lineWidth = 2;
    ctxM.beginPath(); ctxM.moveTo(i + 4, 0); ctxM.lineTo(i + S + 4, S); ctxM.stroke();

    ctxB.strokeStyle = '#e8e8e8';
    ctxB.lineWidth = 7;
    ctxB.beginPath(); ctxB.moveTo(i, 0); ctxB.lineTo(i + S, S); ctxB.stroke();
    ctxB.beginPath(); ctxB.moveTo(i, S); ctxB.lineTo(i + S, 0); ctxB.stroke();
  }
  const pack = {
    map: finishTex(cMap, { color: true, rx: 1.5, ry: 1.5 }),
    bumpMap: finishTex(cBump, { rx: 1.5, ry: 1.5 })
  };
  _texCache.set(key, pack);
  return pack;
}

export function createHammeredMetalMaps(baseHex = '#d5d9df') {
  const key = `hammered:${baseHex}`;
  if (_texCache.has(key)) return _texCache.get(key);
  const S = 512;
  const cMap = makeCanvas(S, S);
  const cBump = makeCanvas(S, S);
  const cRough = makeCanvas(S, S);
  const ctxM = cMap.getContext('2d');
  const ctxB = cBump.getContext('2d');
  const ctxR = cRough.getContext('2d');

  ctxM.fillStyle = baseHex;
  ctxM.fillRect(0, 0, S, S);
  ctxB.fillStyle = '#c8c8c8';
  ctxB.fillRect(0, 0, S, S);
  ctxR.fillStyle = '#404040';
  ctxR.fillRect(0, 0, S, S);

  const rnd = makeRng(31415);
  for (let i = 0; i < 420; i++) {
    const x = rnd() * S;
    const y = rnd() * S;
    const r = 10 + rnd() * 18;
    const grad = ctxB.createRadialGradient(x, y, 1, x, y, r);
    grad.addColorStop(0, '#3a3a3a');
    grad.addColorStop(0.85, '#b8b8b8');
    grad.addColorStop(1, '#d8d8d8');
    ctxB.fillStyle = grad;
    ctxB.beginPath();
    ctxB.arc(x, y, r, 0, Math.PI * 2);
    ctxB.fill();

    ctxM.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(20,18,16,0.06)';
    ctxM.beginPath();
    ctxM.arc(x, y, r * 0.85, 0, Math.PI * 2);
    ctxM.fill();
  }
  const pack = {
    map: finishTex(cMap, { color: true }),
    bumpMap: finishTex(cBump),
    roughnessMap: finishTex(cRough)
  };
  _texCache.set(key, pack);
  return pack;
}

export function createWalnutWoodMaps() {
  const key = 'walnutWood';
  if (_texCache.has(key)) return _texCache.get(key);
  const S = 512;
  const cMap = makeCanvas(S, S);
  const cBump = makeCanvas(S, S);
  const cRough = makeCanvas(S, S);
  const ctxM = cMap.getContext('2d');
  const ctxB = cBump.getContext('2d');
  const ctxR = cRough.getContext('2d');

  ctxM.fillStyle = '#5c3c28';
  ctxM.fillRect(0, 0, S, S);
  ctxB.fillStyle = '#808080';
  ctxB.fillRect(0, 0, S, S);
  ctxR.fillStyle = '#787878';
  ctxR.fillRect(0, 0, S, S);

  const rnd = makeRng(9090);
  for (let i = 0; i < 160; i++) {
    const y0 = (i / 160) * S;
    ctxM.strokeStyle = i % 3 === 0 ? 'rgba(42,24,14,0.34)' : 'rgba(130,90,56,0.22)';
    ctxM.lineWidth = 2 + rnd() * 5;
    ctxB.strokeStyle = i % 2 === 0 ? 'rgba(95,95,95,0.4)' : 'rgba(155,155,155,0.4)';
    ctxB.lineWidth = 2 + rnd() * 3;
    ctxM.beginPath();
    ctxB.beginPath();
    for (let x = 0; x <= S; x += 32) {
      const yy = y0 + Math.sin(x * 0.015 + i * 0.25) * 6 + Math.sin(x * 0.04 + i) * 2;
      if (x === 0) { ctxM.moveTo(x, yy); ctxB.moveTo(x, yy); }
      else { ctxM.lineTo(x, yy); ctxB.lineTo(x, yy); }
    }
    ctxM.stroke();
    ctxB.stroke();
  }
  const pack = {
    map: finishTex(cMap, { color: true }),
    bumpMap: finishTex(cBump),
    roughnessMap: finishTex(cRough)
  };
  _texCache.set(key, pack);
  return pack;
}

export function createStonewareSpeckleMaps(baseHex = '#ede4d8') {
  const key = `stoneware:${baseHex}`;
  if (_texCache.has(key)) return _texCache.get(key);
  const S = 512;
  const cMap = makeCanvas(S, S);
  const cBump = makeCanvas(S, S);
  const ctxM = cMap.getContext('2d');
  const ctxB = cBump.getContext('2d');

  ctxM.fillStyle = baseHex;
  ctxM.fillRect(0, 0, S, S);
  ctxB.fillStyle = '#808080';
  ctxB.fillRect(0, 0, S, S);

  const rnd = makeRng(6060);
  // Subtle wheel-thrown horizontal bands
  for (let y = 0; y < S; y += 6) {
    ctxM.fillStyle = y % 12 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(90,72,58,0.03)';
    ctxM.fillRect(0, y, S, 3);
    ctxB.fillStyle = y % 12 === 0 ? '#8c8c8c' : '#747474';
    ctxB.fillRect(0, y, S, 3);
  }
  // Iron-oxide artisan ceramic speckles
  for (let i = 0; i < 620; i++) {
    const x = rnd() * S;
    const y = rnd() * S;
    const r = 0.8 + rnd() * 2.2;
    ctxM.fillStyle = `rgba(68,48,36,${0.25 + rnd() * 0.45})`;
    ctxM.beginPath();
    ctxM.arc(x, y, r, 0, Math.PI * 2);
    ctxM.fill();
  }
  const pack = {
    map: finishTex(cMap, { color: true }),
    bumpMap: finishTex(cBump)
  };
  _texCache.set(key, pack);
  return pack;
}

export function createCreamMicroBumpMap() {
  const key = 'creamMicroBump';
  if (_texCache.has(key)) return _texCache.get(key);
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, S, S);
  for (let i = 0; i < 24; i++) {
    const x = (i / 24) * S;
    ctx.fillStyle = i % 2 === 0 ? '#b6b6b6' : '#585858';
    ctx.fillRect(x, 0, 5, S);
  }
  const t = finishTex(c, { rx: 1, ry: 1 });
  _texCache.set(key, t);
  return t;
}

// =========================================================================
// 3. TRUE SCULPTED 3D GEOMETRY (8-Fluted Star-Tip Cream, Petals, Cannelé)
// =========================================================================
export function createStarTipSpiralGeometry({
  turns = 2.6,
  flutes = 8,
  baseR = 0.085,
  height = 0.145,
  tubeR = 0.029,
  tipCurl = 0.026,
  pathSegs = 68,
  radialSegs = 24
} = {}) {
  const pts = [];
  for (let i = 0; i <= pathSegs; i++) {
    const t = i / pathSegs;
    const ang = t * turns * Math.PI * 2;
    const rad = baseR * Math.pow(1 - t, 0.86);
    const curlAmt = t > 0.78 ? Math.pow((t - 0.78) / 0.22, 1.8) * tipCurl : 0;
    const x = Math.cos(ang) * rad + curlAmt;
    const y = Math.pow(t, 0.92) * height + tubeR * 0.52;
    const z = Math.sin(ang) * rad + curlAmt * 0.35;
    pts.push(new THREE.Vector3(x, y, z));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const frames = curve.computeFrenetFrames(pathSegs, false);

  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= pathSegs; i++) {
    const t = i / pathSegs;
    const P = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    // Plump lower spiral tapering to a delicate curled Wilton-1M peak
    const taper = Math.sin(Math.min(1, t * 4.5) * Math.PI * 0.5) * Math.pow(1 - t * 0.82, 0.65);
    const curTube = Math.max(0.0025, tubeR * taper);
    const fluteDepth = 0.30 * (1 - t * 0.35);

    for (let j = 0; j <= radialSegs; j++) {
      const v = j / radialSegs;
      const phi = v * Math.PI * 2;
      const starMod = 1.0 + fluteDepth * Math.cos(flutes * phi);
      const r = curTube * starMod;
      const cx = Math.cos(phi) * r;
      const cy = Math.sin(phi) * r;
      positions.push(
        P.x + N.x * cx + B.x * cy,
        P.y + N.y * cx + B.y * cy,
        P.z + N.z * cx + B.z * cy
      );
      uvs.push(v, t * 2.5);
    }
  }

  const row = radialSegs + 1;
  for (let i = 0; i < pathSegs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * row + j;
      const b = (i + 1) * row + j;
      const c = (i + 1) * row + (j + 1);
      const d = i * row + (j + 1);
      // Outward-facing CCW winding so whipped cream ridges catch warm softbox light!
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function createWhippedCreamMoundGroup(creamMat) {
  const g = new THREE.Group();
  // Lush central swirling rosette peak (NO sharp triangle cones!)
  const mainSwirl = new THREE.Mesh(
    createStarTipSpiralGeometry({
      turns: 2.35,
      flutes: 8,
      baseR: 0.44,
      height: 0.32,
      tubeR: 0.145,
      tipCurl: 0.11,
      pathSegs: 76,
      radialSegs: 28
    }),
    creamMat
  );
  mainSwirl.position.y = -0.02;
  g.add(mainSwirl);

  // Overlapping soft outer whipped ribbons for beaten Chantilly volume
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * Math.PI * 2;
    const ribPts = [];
    for (let s = 0; s <= 12; s++) {
      const u = s / 12;
      const ang = a + u * 1.45;
      const rad = 0.50 - u * 0.24;
      ribPts.push(new THREE.Vector3(Math.cos(ang) * rad, 0.04 + Math.sin(u * Math.PI) * 0.085, Math.sin(ang) * rad));
    }
    const rib = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ribPts), 20, 0.085, 12, false), creamMat);
    rib.scale.y = 0.62;
    g.add(rib);
  }
  // Soft rounded glossy cream cushion beneath swirls
  const cushion = new THREE.Mesh(new THREE.SphereGeometry(0.56, 32, 18), creamMat);
  cushion.scale.y = 0.28;
  cushion.position.y = 0.02;
  g.add(cushion);
  return g;
}

export function createCuppedPetalGeometry(w = 0.15, h = 0.19, curl = 0.055) {
  const segU = 14;
  const segV = 12;
  const positions = [];
  const uvs = [];
  const indices = [];
  for (let iv = 0; iv <= segV; iv++) {
    const v = iv / segV;
    // Fan wider near rounded upper rose petal lip
    const widthProfile = Math.sin(Math.pow(v, 0.68) * Math.PI * 0.92 + 0.08);
    for (let iu = 0; iu <= segU; iu++) {
      const u = iu / segU;
      const su = u * 2 - 1;
      const x = su * w * 0.5 * (0.28 + 0.85 * widthProfile);
      const y = v * h - Math.pow(su, 2) * (1 - v) * 0.015;
      // Gentle inward cup + outward feathered flare along top rim
      const cup = (1 - su * su) * -0.028 * Math.sin(v * Math.PI);
      const lipCurl = Math.pow(v, 2.4) * curl;
      const z = cup + lipCurl;
      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }
  const row = segU + 1;
  for (let iv = 0; iv < segV; iv++) {
    for (let iu = 0; iu < segU; iu++) {
      const a = iv * row + iu;
      const b = (iv + 1) * row + iu;
      const c = (iv + 1) * row + (iu + 1);
      const d = iv * row + (iu + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function createFlutedCanneleGeometry(rTop = 0.165, rBot = 0.21, h = 0.42, flutes = 12) {
  const segR = flutes * 6;
  const segH = 16;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let ih = 0; ih <= segH; ih++) {
    const v = ih / segH;
    const baseRad = rBot + (rTop - rBot) * v;
    const bevel = v < 0.08 ? Math.sin((v / 0.08) * Math.PI * 0.5) * 0.94 + 0.06
      : v > 0.90 ? Math.cos(((v - 0.90) / 0.10) * Math.PI * 0.45) * 0.92 + 0.08
      : 1.0;
    const fluteAmt = 0.085 * Math.sin(v * Math.PI);
    for (let ir = 0; ir <= segR; ir++) {
      const u = ir / segR;
      const a = u * Math.PI * 2;
      const r = baseRad * bevel * (1 + fluteAmt * Math.cos(flutes * a));
      positions.push(Math.cos(a) * r, v * h, Math.sin(a) * r);
      uvs.push(u, v);
    }
  }
  const row = segR + 1;
  for (let ih = 0; ih < segH; ih++) {
    for (let ir = 0; ir < segR; ir++) {
      const a = ih * row + ir;
      const b = (ih + 1) * row + ir;
      const c = (ih + 1) * row + (ir + 1);
      const d = ih * row + (ir + 1);
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }
  // Concave dimpled crown cap
  const topCenterIdx = positions.length / 3;
  positions.push(0, h * 0.93, 0);
  uvs.push(0.5, 0.5);
  const topStart = segH * row;
  for (let ir = 0; ir < segR; ir++) {
    indices.push(topCenterIdx, topStart + ir, topStart + ir + 1);
  }
  // Flat base cap
  const botCenterIdx = positions.length / 3;
  positions.push(0, 0, 0);
  uvs.push(0.5, 0.5);
  for (let ir = 0; ir < segR; ir++) {
    indices.push(botCenterIdx, ir + 1, ir);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function createOrganicPuffGeometry(radius = 0.36, wSegs = 32, hSegs = 22, squashY = 0.78, amp = 0.032) {
  const geo = new THREE.SphereGeometry(radius, wSegs, hSegs);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i);
    let y = pos.getY(i) * squashY;
    let z = pos.getZ(i);
    const n = Math.sin(x * 9.5 + z * 6.2) * 0.5 + Math.cos(z * 11.1 - y * 5.3) * 0.5;
    const scale = 1 + n * amp;
    // Slightly flatten bottom so choux puff rests snugly
    if (y < -radius * squashY * 0.55) {
      y = -radius * squashY * 0.55 + (y + radius * squashY * 0.55) * 0.35;
    }
    pos.setXYZ(i, x * scale, y, z * scale);
  }
  geo.computeVertexNormals();
  return geo;
}

function addLaceDoilyRing(parent, radius, y) {
  const doilyMat = new THREE.MeshStandardMaterial({
    color: 0xfffdf9,
    roughness: 0.92,
    metalness: 0.0
  });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 0.008, 40), doilyMat);
  base.position.y = y;
  parent.add(base);
  const count = 24;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const scallop = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.008, 12), doilyMat);
    scallop.position.set(Math.cos(a) * radius, y, Math.sin(a) * radius);
    parent.add(scallop);
  }
}

// =========================================================================
// 4. BESPOKE CONTAINERS (Distinct PBR materiality for every single dessert!)
// =========================================================================
export function buildDessertContainer(shape, mats) {
  const g = new THREE.Group();
  const goldMat = mats.brassMat;
  const silverMaps = createHammeredMetalMaps('#e0e5ec');
  const silverMat = new THREE.MeshStandardMaterial({
    color: 0xe6eaf0,
    map: silverMaps.map,
    bumpMap: silverMaps.bumpMap,
    bumpScale: 0.018,
    roughnessMap: silverMaps.roughnessMap,
    metalness: 0.92,
    roughness: 0.22
  });
  const porcelainMat = new THREE.MeshPhysicalMaterial({
    color: shape === 'scones' ? 0xcce3de : 0xfffaf6,
    roughness: 0.14,
    metalness: 0.02,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12
  });

  if (shape === 'courtesan') {
    // Scalloped French blush-ivory porcelain pedestal cake stand
    const blushPorc = new THREE.MeshPhysicalMaterial({ color: 0xfbecef, roughness: 0.14, clearcoat: 0.88, clearcoatRoughness: 0.10 });
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.62, 0.24, 32), blushPorc);
    foot.position.y = 0.12;
    const neck = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.032, 10, 32), goldMat);
    neck.rotation.x = Math.PI / 2; neck.position.y = 0.24;
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 0.92, 0.09, 36), blushPorc);
    plate.position.y = 0.285;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.024, 10, 40), goldMat);
    rim.rotation.x = Math.PI / 2; rim.position.y = 0.33;
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      const sc = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), blushPorc);
      sc.scale.set(1.0, 0.42, 1.0);
      sc.position.set(Math.cos(a) * 1.02, 0.305, Math.sin(a) * 1.02);
      g.add(sc);
    }
    g.add(foot, neck, plate, rim);
  } else if (shape === 'ispahan') {
    // Gilded Limoges bone-china plate + delicate lace doily
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.96, 0.72, 0.12, 36), porcelainMat);
    base.position.y = 0.18;
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.56, 0.16, 28), goldMat);
    foot.position.y = 0.08;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.96, 0.026, 12, 42), goldMat);
    rim.rotation.x = Math.PI / 2; rim.position.y = 0.245;
    const innerRing = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.012, 8, 40), goldMat);
    innerRing.rotation.x = Math.PI / 2; innerRing.position.y = 0.242;
    addLaceDoilyRing(g, 0.74, 0.245);
    g.add(foot, base, rim, innerRing);
  } else if (shape === 'saintHonore') {
    // Carrara marble slab & hammered brass gallery stand
    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.68, 0.22, 30), goldMat);
    stand.position.y = 0.11;
    const slab = new THREE.Mesh(new THREE.CylinderGeometry(1.06, 1.04, 0.09, 40), mats.marbleMat);
    slab.position.y = 0.265;
    const gallery = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.026, 10, 42), goldMat);
    gallery.rotation.x = Math.PI / 2; gallery.position.y = 0.315;
    g.add(stand, slab, gallery);
  } else if (shape === 'scones') {
    // Eau-de-Nil Fortnum & Mason porcelain plate + twin ramekins (clotted cream + ruby jam)
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.68, 0.16, 28), goldMat);
    foot.position.y = 0.08;
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 0.88, 0.10, 40), porcelainMat);
    plate.position.y = 0.21;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.11, 0.022, 10, 42), goldMat);
    rim.rotation.x = Math.PI / 2; rim.position.y = 0.265;
    addLaceDoilyRing(g, 0.84, 0.265);

    const ramekinMaps = createStonewareSpeckleMaps('#f5efe6');
    const ramMat = new THREE.MeshStandardMaterial({ color: 0xf7f0e6, map: ramekinMaps.map, bumpMap: ramekinMaps.bumpMap, bumpScale: 0.008, roughness: 0.62 });
    // Clotted cream ramekin
    const r1 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.15, 22), ramMat);
    r1.position.set(-0.62, 0.335, 0.48);
    const clotted = new THREE.Mesh(new THREE.SphereGeometry(0.155, 18, 12), new THREE.MeshStandardMaterial({ color: 0xfff3c8, roughness: 0.36 }));
    clotted.scale.y = 0.45; clotted.position.set(-0.62, 0.41, 0.48);
    // Strawberry preserve ramekin
    const r2 = r1.clone();
    r2.position.set(0.62, 0.335, 0.48);
    const jam = new THREE.Mesh(new THREE.CylinderGeometry(0.158, 0.155, 0.04, 20), new THREE.MeshPhysicalMaterial({ color: 0xa61630, roughness: 0.10, clearcoat: 0.95 }));
    jam.position.set(0.62, 0.405, 0.48);
    // Tiny antique silver butter knife
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.012, 0.055), silverMat);
    blade.position.set(0.0, 0.278, 0.72); blade.rotation.y = 0.12;
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.20, 10), silverMat);
    handle.rotation.z = Math.PI / 2; handle.position.set(-0.30, 0.282, 0.75); handle.rotation.y = 0.12;
    g.add(foot, plate, rim, r1, clotted, r2, jam, blade, handle);
  } else if (shape === 'victoriaSponge') {
    // Chased hammered antique silver salver
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.72, 0.18, 32), silverMat);
    foot.position.y = 0.09;
    const tray = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 0.98, 0.09, 40), silverMat);
    tray.position.y = 0.225;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(1.10, 0.036, 12, 42), silverMat);
    rim.rotation.x = Math.PI / 2; rim.position.y = 0.275;
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), silverMat);
      bead.position.set(Math.cos(a) * 1.10, 0.305, Math.sin(a) * 1.10);
      g.add(bead);
    }
    addLaceDoilyRing(g, 0.80, 0.274);
    g.add(foot, tray, rim);
  } else if (shape === 'cannele') {
    // Oiled French walnut serving board + decorative hammered copper cannelé mold
    const walnutMaps = createWalnutWoodMaps();
    const woodMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: walnutMaps.map,
      bumpMap: walnutMaps.bumpMap,
      bumpScale: 0.014,
      roughnessMap: walnutMaps.roughnessMap,
      roughness: 0.52
    });
    const riser = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.76, 0.16, 28), mats.ironMat);
    riser.position.y = 0.08;
    const board = new THREE.Mesh(createRoundedBoxGeo(1.96, 0.11, 1.48, 0.035, 2), woodMat);
    board.position.y = 0.215;
    // Decorative antique hammered copper mold beside pastries
    const copMaps = createHammeredMetalMaps('#cb7544');
    const copperMat = new THREE.MeshStandardMaterial({
      color: 0xd9804e,
      map: copMaps.map,
      bumpMap: copMaps.bumpMap,
      bumpScale: 0.016,
      metalness: 0.90,
      roughness: 0.24
    });
    const mold = new THREE.Mesh(createFlutedCanneleGeometry(0.145, 0.175, 0.34, 12), copperMat);
    mold.position.set(0.68, 0.27, -0.34);
    mold.rotation.y = 0.4;
    g.add(riser, board, mold);
  } else if (shape === 'cup' || shape === 'cloudLatte' || shape === 'matchaLatte') {
    // Natural warm cork/oak saucer coaster + brass long stirring spoon
    const walnutMaps = createWalnutWoodMaps();
    const coasterMat = new THREE.MeshStandardMaterial({ color: 0xb08962, map: walnutMaps.map, roughness: 0.82 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.80, 0.08, 32), coasterMat);
    base.position.y = 0.12;
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.62, 0.08, 28), goldMat);
    foot.position.y = 0.04;
    const spoonStem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.62, 8), goldMat);
    spoonStem.rotation.z = Math.PI / 2; spoonStem.rotation.y = -0.35;
    spoonStem.position.set(0.52, 0.175, 0.42);
    g.add(foot, base, spoonStem);
  } else if (shape === 'mug' || shape === 'einspanner') {
    // Woven warm matte stone saucer + brass coffee spoon
    const stoneMaps = createStonewareSpeckleMaps('#dcd4c8');
    const saucerMat = new THREE.MeshStandardMaterial({ color: 0xe6dfd3, map: stoneMaps.map, bumpMap: stoneMaps.bumpMap, bumpScale: 0.015, roughness: 0.78 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.74, 0.09, 34), saucerMat);
    base.position.y = 0.14;
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.56, 0.10, 28), saucerMat);
    foot.position.y = 0.05;
    const spoon = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.56, 8), goldMat);
    spoon.rotation.z = Math.PI / 2; spoon.position.set(0.28, 0.195, 0.56);
    g.add(foot, base, spoon);
  } else if (shape === 'cone' || shape === 'amorinoRose') {
    // Brushed brass cone pedestal stand
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.68, 0.12, 32), goldMat);
    base.position.y = 0.06;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.22, 22), goldMat);
    stem.position.y = 0.20;
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.032, 10, 28), goldMat);
    collar.rotation.x = Math.PI / 2; collar.position.y = 0.30;
    g.add(base, stem, collar);
  } else {
    // Venchi sundae: dark speckled terrazzo saucer + long brass spoon
    const terrMaps = createStonewareSpeckleMaps('#403d44');
    const terrMat = new THREE.MeshPhysicalMaterial({ color: 0x454249, map: terrMaps.map, roughness: 0.32, clearcoat: 0.45 });
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.78, 0.10, 34), terrMat);
    base.position.y = 0.14;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.022, 10, 36), goldMat);
    rim.rotation.x = Math.PI / 2; rim.position.y = 0.19;
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.62, 0.09, 28), goldMat);
    foot.position.y = 0.045;
    g.add(foot, base, rim);
  }
  return g;
}

export function getContainerTopY(shape) {
  if (shape === 'courtesan' || shape === 'saintHonore') return 0.33;
  if (shape === 'ispahan' || shape === 'scones' || shape === 'victoriaSponge' || shape === 'cannele') return 0.27;
  if (shape === 'cup' || shape === 'cloudLatte' || shape === 'matchaLatte') return 0.16;
  if (shape === 'mug' || shape === 'einspanner' || shape === 'sundae' || shape === 'venchiSundae') return 0.19;
  if (shape === 'cone' || shape === 'amorinoRose') return 0.26;
  return 0.32;
}

// =========================================================================
// 5. ALL 11 MOUTH-WATERING BESPOKE 3D RECIPES
// =========================================================================
export function buildArtisanRecipeMesh(shape, bakeMat, creamMat, gelatoMat, includeGlaze, mats, recipeId = '') {
  const g = new THREE.Group();
  const glazeMat = creamMat.clone();
  glazeMat.roughness = 0.16;
  if (glazeMat.clearcoat === undefined) {
    // Upgrade glaze look smoothly
  }

  const chocoMat = new THREE.MeshStandardMaterial({ color: 0x452416, roughness: 0.24, metalness: 0.04 });
  const caramelMat = new THREE.MeshPhysicalMaterial({ color: 0xc86c1e, roughness: 0.12, clearcoat: 0.92, clearcoatRoughness: 0.08 });
  const jamMat = new THREE.MeshPhysicalMaterial({ color: 0xb31b34, roughness: 0.12, clearcoat: 0.92 });
  const berryMat = new THREE.MeshStandardMaterial({ color: 0xc91a3a, roughness: 0.34 });

  if (shape === 'courtesan') {
    const tiers = [
      { r: 0.40, y: 0.24, rosettes: 10, scaleRos: 0.42 },
      { r: 0.285, y: 0.61, rosettes: 8, scaleRos: 0.34 },
      { r: 0.185, y: 0.89, rosettes: 6, scaleRos: 0.25 }
    ];
    const starRosGeo = createStarTipSpiralGeometry({ turns: 1.9, flutes: 8, baseR: 0.085, height: 0.10, tubeR: 0.032, tipCurl: 0.015, pathSegs: 40, radialSegs: 16 });
    tiers.forEach((t, ti) => {
      const puff = new THREE.Mesh(createOrganicPuffGeometry(t.r, 30, 22, 0.78, 0.032), bakeMat);
      puff.position.y = t.y;
      g.add(puff);
      if (includeGlaze) {
        const cap = new THREE.Mesh(
          new THREE.SphereGeometry(t.r * 1.032, 30, 14, 0, Math.PI * 2, 0, Math.PI * 0.44),
          glazeMat
        );
        cap.scale.y = 0.79;
        cap.position.y = t.y + 0.01;
        g.add(cap);
        // Scalloped mirror-glaze drip beads along icing rim
        const drips = t.rosettes + 4;
        for (let d = 0; d < drips; d++) {
          const da = (d / drips) * Math.PI * 2;
          const dripLen = d % 2 === 0 ? 0.06 : 0.035;
          const dr = new THREE.Mesh(new THREE.SphereGeometry(0.032 - ti * 0.005, 10, 8), glazeMat);
          dr.scale.y = dripLen / 0.03;
          dr.position.set(Math.cos(da) * (t.r * 0.99), t.y + t.r * 0.11, Math.sin(da) * (t.r * 0.99));
          g.add(dr);
        }
        // True fluted star-tip piped cream rosettes around tier collars!
        if (ti < tiers.length - 1) {
          const cr = t.r * 0.74;
          const cy = t.y + t.r * 0.56;
          for (let b = 0; b < t.rosettes; b++) {
            const ba = (b / t.rosettes) * Math.PI * 2;
            const ros = new THREE.Mesh(starRosGeo, creamMat);
            ros.scale.setScalar(t.scaleRos * 1.55);
            ros.position.set(Math.cos(ba) * cr, cy, Math.sin(ba) * cr);
            ros.rotation.y = -ba;
            g.add(ros);
          }
        }
      }
    });
    if (includeGlaze) {
      // Dainty dark chocolate bow on crown of top puff
      [-1, 1].forEach((side) => {
        const loop = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.014, 8, 16), chocoMat);
        loop.position.set(side * 0.048, 1.075, 0);
        loop.scale.set(1.15, 0.72, 0.5);
        loop.rotation.z = side * -0.25;
        g.add(loop);
      });
      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 8), chocoMat);
      knot.position.set(0, 1.072, 0);
      g.add(knot);
    }
  } else if (shape === 'ispahan') {
    const botRound = new THREE.Mesh(new THREE.SphereGeometry(0.555, 36, 12, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), bakeMat);
    botRound.scale.y = 0.28; botRound.position.y = 0.10;
    const botShell = new THREE.Mesh(new THREE.CylinderGeometry(0.555, 0.50, 0.14, 36), bakeMat);
    botShell.position.y = 0.15;
    const botFoot = new THREE.Mesh(new THREE.TorusGeometry(0.555, 0.026, 10, 40), bakeMat);
    botFoot.rotation.x = Math.PI / 2; botFoot.position.y = 0.21;
    // Ruffled airy porous pied foot dots
    for (let i = 0; i < 32; i++) {
      const a = (i / 32) * Math.PI * 2;
      const pDot = new THREE.Mesh(new THREE.SphereGeometry(0.028, 7, 6), bakeMat);
      pDot.position.set(Math.cos(a) * 0.565, 0.21 + (i % 2) * 0.012, Math.sin(a) * 0.565);
      g.add(pDot);
      if (includeGlaze) {
        const tDot = pDot.clone();
        tDot.position.y = 0.46 + (i % 2) * 0.01;
        g.add(tDot);
      }
    }
    g.add(botRound, botShell, botFoot);
    if (includeGlaze) {
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.22, 32), creamMat);
      core.position.y = 0.33;
      const topShell = new THREE.Mesh(createOrganicPuffGeometry(0.56, 36, 18, 0.44, 0.016), bakeMat);
      topShell.position.y = 0.48;
      g.add(core, topShell);
    } else {
      // Bare oven/prep stage: keep both baked shells lightly visible when in oven, wait — show clean bottom shell ready to dress in Stage 3!
      const topShellBare = new THREE.Mesh(createOrganicPuffGeometry(0.54, 30, 14, 0.42, 0.016), bakeMat);
      topShellBare.position.y = 0.30;
      g.add(topShellBare);
    }

    if (includeGlaze) {
      // Ring of 10 plump ruby raspberries peeking visibly between the macaron shells!
      for (let r = 0; r < 10; r++) {
        const a = (r / 10) * Math.PI * 2;
        const rb = new THREE.Group();
        rb.position.set(Math.cos(a) * 0.48, 0.34, Math.sin(a) * 0.48);
        for (let k = 0; k < 6; k++) {
          const ka = (k / 6) * Math.PI * 2;
          const drupe = new THREE.Mesh(new THREE.SphereGeometry(0.044, 8, 7), berryMat);
          drupe.position.set(Math.cos(ka) * 0.036, (k % 2 === 0 ? 0.02 : -0.02), Math.sin(ka) * 0.036);
          rb.add(drupe);
        }
        const topD = new THREE.Mesh(new THREE.SphereGeometry(0.046, 8, 7), berryMat);
        topD.position.y = 0.04;
        rb.add(topD);
        g.add(rb);
      }
      // Signature Pierre Hermé single crimson rose petal + sugar dewdrop on top
      const petGeo = createCuppedPetalGeometry(0.28, 0.24, 0.06);
      const petMat = new THREE.MeshPhysicalMaterial({ color: 0xd6244f, roughness: 0.44, sheen: 0.55, side: THREE.DoubleSide });
      const pet = new THREE.Mesh(petGeo, petMat);
      pet.position.set(-0.08, 0.72, -0.04);
      pet.rotation.set(1.18, 0.25, -0.15);
      const dew = new THREE.Mesh(new THREE.SphereGeometry(0.022, 12, 10), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, roughness: 0.04, clearcoat: 1.0 }));
      dew.position.set(0.02, 0.75, 0.04);
      g.add(pet, dew);
    }
  } else if (shape === 'saintHonore') {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.64, 0.16, 36), bakeMat);
    base.position.y = 0.08;
    const innerRing = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.06, 32), creamMat);
    innerRing.position.y = 0.18;
    g.add(base, innerRing);
    // Ring of 6 golden profiteroles dipped in glossy amber caramel!
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const puff = new THREE.Mesh(createOrganicPuffGeometry(0.18, 20, 14, 0.86, 0.03), bakeMat);
      puff.position.set(Math.cos(a) * 0.46, 0.30, Math.sin(a) * 0.46);
      g.add(puff);
      if (includeGlaze) {
        const carCap = new THREE.Mesh(new THREE.SphereGeometry(0.186, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.46), caramelMat);
        carCap.scale.y = 0.86;
        carCap.position.set(Math.cos(a) * 0.46, 0.31, Math.sin(a) * 0.46);
        g.add(carCap);
      }
    }
    if (includeGlaze) {
      // Towering fluted star-tip Saint-Honoré Chantilly swirl in the center!
      const swirl = new THREE.Mesh(
        createStarTipSpiralGeometry({ turns: 2.8, flutes: 8, baseR: 0.30, height: 0.56, tubeR: 0.11, tipCurl: 0.06, pathSegs: 72, radialSegs: 24 }),
        creamMat
      );
      swirl.position.y = 0.22;
      g.add(swirl);
    }
  } else if (shape === 'scones') {
    const crumbMaps = createSpongeCrumbMaps();
    const crumbMat = new THREE.MeshStandardMaterial({ color: 0xf7e7c2, map: crumbMaps.map, bumpMap: crumbMaps.bumpMap, bumpScale: 0.034, roughness: 0.90 });
    [-0.36, 0.36].forEach((sx, idx) => {
      const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.29, 0.17, 26), bakeMat);
      bot.position.set(sx, 0.085, -0.05);
      // Exposed airy porous split-waist crumb layer!
      const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.262, 0.265, 0.08, 24), crumbMat);
      waist.position.set(sx, 0.20, -0.05);
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.275, 0.15, 26), bakeMat);
      top.position.set(sx, 0.30, -0.05);
      const dome = new THREE.Mesh(createOrganicPuffGeometry(0.26, 22, 12, 0.48, 0.045), bakeMat);
      dome.position.set(sx, 0.38, -0.05);
      if (idx === 1) dome.rotation.y = 1.2;
      g.add(bot, waist, top, dome);
      if (includeGlaze) {
        const dollop = new THREE.Mesh(
          createStarTipSpiralGeometry({ turns: 1.8, flutes: 8, baseR: 0.11, height: 0.12, tubeR: 0.042, tipCurl: 0.025, pathSegs: 40, radialSegs: 18 }),
          creamMat
        );
        dollop.position.set(sx, 0.48, -0.05);
        g.add(dollop);
      }
    });
  } else if (shape === 'victoriaSponge') {
    const crumbMaps = createSpongeSideCrumbMaps();
    const spongeSideMat = bakeMat.clone();
    spongeSideMat.map = crumbMaps.map;
    spongeSideMat.bumpMap = crumbMaps.bumpMap;
    spongeSideMat.bumpScale = 0.036;
    spongeSideMat.roughness = 0.90;

    // Two thick airy porous golden sponge layers (round pores!)
    const b1 = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.61, 0.24, 36), spongeSideMat);
    b1.position.y = 0.12;
    const b2 = new THREE.Mesh(new THREE.CylinderGeometry(0.61, 0.61, 0.22, 36), spongeSideMat);
    b2.position.y = includeGlaze ? 0.50 : 0.44;
    const topCrust = new THREE.Mesh(createOrganicPuffGeometry(0.61, 32, 12, 0.14, 0.02), bakeMat);
    topCrust.position.y = includeGlaze ? 0.60 : 0.54;
    g.add(b1, b2, topCrust);

    if (includeGlaze) {
      // Filling: glossy ruby raspberry jam + wavy ring of fluted piped cream!
      const jamLayer = new THREE.Mesh(new THREE.CylinderGeometry(0.615, 0.615, 0.045, 36), jamMat);
      jamLayer.position.y = 0.255;
      g.add(jamLayer);
      const creamCore = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.12, 32), creamMat);
      creamCore.position.y = 0.33;
      g.add(creamCore);
      const rosGeo = createStarTipSpiralGeometry({ turns: 1.6, flutes: 8, baseR: 0.085, height: 0.095, tubeR: 0.036, tipCurl: 0.015, pathSegs: 34, radialSegs: 16 });
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const ros = new THREE.Mesh(rosGeo, creamMat);
        ros.position.set(Math.cos(a) * 0.54, 0.27, Math.sin(a) * 0.54);
        ros.rotation.y = -a;
        g.add(ros);
      }
      // Subtle jam drip beads peeking over the sponge lip
      for (let j = 0; j < 7; j++) {
        const ja = (j / 7) * Math.PI * 2 + 0.3;
        const jd = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 6), jamMat);
        jd.scale.y = 1.6;
        jd.position.set(Math.cos(ja) * 0.618, 0.23, Math.sin(ja) * 0.618);
        g.add(jd);
      }
    }
  } else if (shape === 'cannele') {
    const canGeo = createFlutedCanneleGeometry(0.165, 0.215, 0.44, 12);
    const canMat = bakeMat.clone();
    canMat.roughness = includeGlaze ? 0.24 : 0.46;
    [[-0.44, -0.14, 0.3], [0.02, 0.28, 1.1], [0.22, -0.26, 2.2]].forEach(([cx, cz, rot]) => {
      const c = new THREE.Mesh(canGeo, canMat);
      c.position.set(cx, 0.0, cz);
      c.rotation.y = rot;
      g.add(c);
    });
  } else if (shape === 'cup' || shape === 'mug') {
    if (shape === 'cup') {
      // Ribbed vertical-fluted clear borosilicate latte glass showing layered milk + espresso!
      const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, transparent: true, opacity: 0.36, roughness: 0.06, metalness: 0.05, clearcoat: 1.0, side: THREE.DoubleSide });
      const milkMat = new THREE.MeshStandardMaterial({ color: 0xf8f0e2, roughness: 0.24 });
      const espMat = new THREE.MeshStandardMaterial({ color: recipeId === 'matchaLatte' ? 0x62964b : 0x4b2615, roughness: 0.22 });
      const milk = new THREE.Mesh(new THREE.CylinderGeometry(0.41, 0.31, 0.36, 28), milkMat);
      milk.position.y = 0.20;
      const coffee = new THREE.Mesh(new THREE.CylinderGeometry(0.425, 0.41, 0.26, 28), espMat);
      coffee.position.y = 0.50;
      const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.34, 0.74, 32, 1, true), glassMat);
      glass.position.y = 0.37;
      for (let f = 0; f < 16; f++) {
        const fa = (f / 16) * Math.PI * 2;
        const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.011, 0.70, 6), glassMat);
        rib.position.set(Math.cos(fa) * 0.405, 0.36, Math.sin(fa) * 0.405);
        rib.rotation.z = -Math.sin(fa) * 0.14;
        rib.rotation.x = Math.cos(fa) * 0.14;
        g.add(rib);
      }
      g.add(milk, coffee, glass);
      if (includeGlaze) {
        const swirl = new THREE.Mesh(
          createStarTipSpiralGeometry({ turns: 2.3, flutes: 8, baseR: 0.36, height: 0.30, tubeR: 0.095, tipCurl: 0.055, pathSegs: 60, radialSegs: 22 }),
          creamMat
        );
        swirl.position.y = 0.62;
        g.add(swirl);
      }
    } else {
      // Handmade speckled matte stoneware mug with sculpted ear handle & towering Viennese cream!
      const swMaps = createStonewareSpeckleMaps('#efe7dc');
      const mugMat = new THREE.MeshStandardMaterial({ color: 0xf4ece2, map: swMaps.map, bumpMap: swMaps.bumpMap, bumpScale: 0.012, roughness: 0.66 });
      const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.38, 0.70, 32), mugMat);
      mug.position.y = 0.35;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.455, 0.025, 10, 32), mugMat);
      rim.rotation.x = Math.PI / 2; rim.position.y = 0.70;
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.048, 12, 22, Math.PI * 1.15), mugMat);
      handle.position.set(0.45, 0.38, 0); handle.rotation.z = -Math.PI * 0.56;
      const mocha = new THREE.Mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.05, 28), chocoMat);
      mocha.position.y = 0.675;
      g.add(mug, rim, handle, mocha);
      if (includeGlaze) {
        const swirl = new THREE.Mesh(
          createStarTipSpiralGeometry({ turns: 3.1, flutes: 8, baseR: 0.36, height: 0.48, tubeR: 0.115, tipCurl: 0.075, pathSegs: 74, radialSegs: 24 }),
          creamMat
        );
        swirl.position.y = 0.68;
        g.add(swirl);
      }
    }
  } else if (shape === 'cone') {
    // Embossed diamond-grid waffle cone + paper sleeve (blooms step-by-step when includeGlaze === false!)
    const wafMaps = createWaffleConeMaps();
    const wafMat = new THREE.MeshStandardMaterial({ color: 0xd99b52, map: wafMaps.map, bumpMap: wafMaps.bumpMap, bumpScale: 0.026, roughness: 0.76 });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.96, 30), wafMat);
    cone.rotation.x = Math.PI;
    cone.position.y = 0.48;
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.275, 0.165, 0.30, 28, 1, true), new THREE.MeshStandardMaterial({ color: 0xf7efe4, roughness: 0.9, side: THREE.DoubleSide }));
    collar.position.y = 0.40;
    g.add(cone, collar);

    const gelMat = gelatoMat.clone();
    gelMat.side = THREE.DoubleSide;
    gelMat.roughness = 0.26;
    const baseDome = new THREE.Mesh(new THREE.SphereGeometry(0.35, 22, 14), gelMat);
    baseDome.scale.y = 0.46; baseDome.position.y = 0.93;
    g.add(baseDome);

    if (includeGlaze) {
      const petGeo = createCuppedPetalGeometry(0.28, 0.29, 0.075);
      const bud = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 14), gelMat);
      bud.scale.y = 1.25; bud.position.y = 1.12;
      g.add(bud);
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const p = new THREE.Mesh(petGeo, gelMat);
        p.position.set(Math.cos(a) * 0.15, 0.99, Math.sin(a) * 0.15);
        p.rotation.y = -a + Math.PI / 2;
        p.rotation.x = 0.26;
        g.add(p);
      }
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + 0.3;
        const p = new THREE.Mesh(petGeo, gelMat);
        p.scale.setScalar(1.12);
        p.position.set(Math.cos(a) * 0.26, 0.97, Math.sin(a) * 0.26);
        p.rotation.y = -a + Math.PI / 2;
        p.rotation.x = 0.52;
        g.add(p);
      }
    }
  } else {
    // Venchi pistachio & dark chocolate gelato sundae in faceted cut-crystal tulip goblet!
    const crysMat = new THREE.MeshPhysicalMaterial({ color: 0xecf7ff, transparent: true, opacity: 0.38, roughness: 0.05, clearcoat: 1.0, side: THREE.DoubleSide });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.24, 16), crysMat);
    stem.position.y = 0.12;
    const baseFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.34, 0.05, 24), crysMat);
    baseFoot.position.y = 0.025;
    const bowl = new THREE.Mesh(new THREE.LatheGeometry([
      new THREE.Vector2(0.06, 0.22),
      new THREE.Vector2(0.34, 0.32),
      new THREE.Vector2(0.46, 0.56),
      new THREE.Vector2(0.50, 0.72)
    ], 16), crysMat);
    const pistMat = new THREE.MeshStandardMaterial({ color: 0xa6d28c, roughness: 0.30 });
    const sc1 = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 18), pistMat);
    sc1.position.set(-0.12, 0.62, 0);
    const sc2 = new THREE.Mesh(new THREE.SphereGeometry(0.34, 24, 18), gelatoMat);
    sc2.position.set(0.14, 0.72, 0.06);
    const ganache = new THREE.Mesh(new THREE.SphereGeometry(0.35, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.42), chocoMat);
    ganache.position.set(0.14, 0.735, 0.06);
    // Crisp chocolate wafer roll
    const wafer = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.56, 12), chocoMat);
    wafer.position.set(0.24, 0.96, -0.10); wafer.rotation.z = -0.35;
    g.add(baseFoot, stem, bowl, sc1, sc2, ganache, wafer);
  }
  return g;
}

// =========================================================================
// 6. ALL 11 ZERO-CLIP 3D ORNAMENTS (Bottom strictly at local y = 0!)
// =========================================================================
export function buildArtisanOrnamentMesh(toolId, colorHex, creamBump) {
  const g = new THREE.Group();
  if (toolId === 'creamSwirl') {
    const m = new THREE.MeshStandardMaterial({
      color: colorHex,
      bumpMap: creamBump,
      bumpScale: 0.012,
      roughness: 0.28,
      metalness: 0.02
    });
    const swirl = new THREE.Mesh(
      createStarTipSpiralGeometry({
        turns: 2.5,
        flutes: 8,
        baseR: 0.075,
        height: 0.14,
        tubeR: 0.032,
        tipCurl: 0.024,
        pathSegs: 52,
        radialSegs: 20
      }),
      m
    );
    g.add(swirl);
    g.userData.surfaceOffset = 0.005;
  } else if (toolId === 'gelatoPetal') {
    const m = new THREE.MeshPhysicalMaterial({ color: colorHex, roughness: 0.24, clearcoat: 0.25, side: THREE.DoubleSide });
    const p = new THREE.Mesh(createCuppedPetalGeometry(0.18, 0.20, 0.055), m);
    p.position.y = 0.005;
    p.rotation.x = 0.35;
    g.add(p);
    g.userData.surfaceOffset = 0.006;
  } else if (toolId === 'strawberry') {
    const bMat = new THREE.MeshPhysicalMaterial({ color: 0xd91a32, roughness: 0.20, clearcoat: 0.65 });
    const berry = new THREE.Mesh(new THREE.LatheGeometry([
      new THREE.Vector2(0, 0.175),
      new THREE.Vector2(0.038, 0.16),
      new THREE.Vector2(0.076, 0.12),
      new THREE.Vector2(0.086, 0.075),
      new THREE.Vector2(0.068, 0.032),
      new THREE.Vector2(0.025, 0.006),
      new THREE.Vector2(0, 0)
    ], 22), bMat);
    berry.position.y = 0.02;
    const seedMat = new THREE.MeshStandardMaterial({ color: 0xf4cf6b, roughness: 0.4 });
    for (let s = 0; s < 12; s++) {
      const a = (s / 12) * Math.PI * 2;
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.007, 6, 5), seedMat);
      dot.position.set(Math.cos(a) * (s % 2 === 0 ? 0.076 : 0.066), s % 2 === 0 ? 0.068 : 0.11, Math.sin(a) * (s % 2 === 0 ? 0.076 : 0.066));
      berry.add(dot);
    }
    const leafMat = new THREE.MeshStandardMaterial({ color: 0x2f7d32, roughness: 0.62 });
    for (let l = 0; l < 5; l++) {
      const la = (l / 5) * Math.PI * 2;
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), leafMat);
      leaf.scale.set(1.38, 0.22, 0.56);
      leaf.position.set(Math.cos(la) * 0.036, 0.012, Math.sin(la) * 0.036);
      leaf.rotation.y = -la;
      berry.add(leaf);
    }
    berry.rotation.x = 0.38;
    g.add(berry);
    g.userData.surfaceOffset = 0.012;
  } else if (toolId === 'rose') {
    const outerMat = new THREE.MeshStandardMaterial({ color: 0xcf1f46, roughness: 0.38, side: THREE.DoubleSide });
    const innerMat = new THREE.MeshStandardMaterial({ color: 0xf05074, roughness: 0.34, side: THREE.DoubleSide });
    const pGeo = createCuppedPetalGeometry(0.088, 0.092, 0.025);
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const pet = new THREE.Mesh(pGeo, outerMat);
      pet.position.set(Math.cos(a) * 0.044, 0.008, Math.sin(a) * 0.044);
      pet.rotation.y = -a + Math.PI / 2;
      pet.rotation.x = 0.42;
      g.add(pet);
    }
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      const pet = new THREE.Mesh(pGeo, innerMat);
      pet.scale.setScalar(0.72);
      pet.position.set(Math.cos(a) * 0.02, 0.018, Math.sin(a) * 0.02);
      pet.rotation.y = -a + Math.PI / 2;
      pet.rotation.x = 0.22;
      g.add(pet);
    }
    g.userData.surfaceOffset = 0.008;
  } else if (toolId === 'blueberry') {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.056, 16, 12), new THREE.MeshPhysicalMaterial({ color: 0x2a398c, roughness: 0.26, clearcoat: 0.5 }));
    b.scale.y = 0.86; b.position.y = 0.048;
    const crown = new THREE.Mesh(new THREE.TorusGeometry(0.018, 0.006, 6, 10), new THREE.MeshStandardMaterial({ color: 0x182050 }));
    crown.rotation.x = Math.PI / 2; crown.position.y = 0.092;
    g.add(b, crown);
    g.userData.surfaceOffset = 0.004;
  } else if (toolId === 'macaron') {
    const m = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.44 });
    const top = new THREE.Mesh(new THREE.SphereGeometry(0.098, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), m);
    top.scale.y = 0.46; top.position.y = 0.068;
    const bot = new THREE.Mesh(new THREE.SphereGeometry(0.098, 22, 12, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), m);
    bot.scale.y = 0.44; bot.position.y = 0.044;
    const pied = new THREE.Mesh(new THREE.TorusGeometry(0.094, 0.012, 6, 22), m);
    pied.rotation.x = Math.PI / 2; pied.position.y = 0.068;
    const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.090, 0.090, 0.028, 22), new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.35 }));
    fill.position.y = 0.056;
    g.add(top, pied, fill, bot);
    g.userData.surfaceOffset = 0.006;
  } else if (toolId === 'goldLeaf') {
    const fMat = new THREE.MeshStandardMaterial({ color: 0xf4c958, roughness: 0.18, metalness: 0.88, side: THREE.DoubleSide });
    const f1 = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.006, 0.072), fMat);
    f1.position.set(0, 0.016, 0); f1.rotation.set(0.18, 0.4, -0.12);
    const f2 = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.006, 0.048), fMat);
    f2.position.set(0.032, 0.026, 0.018); f2.rotation.set(-0.22, -0.35, 0.2);
    g.add(f1, f2);
    g.userData.surfaceOffset = 0.010;
  } else if (toolId === 'chocoRoll') {
    const rMat = new THREE.MeshStandardMaterial({ color: 0x4b2819, roughness: 0.26, side: THREE.DoubleSide });
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 0.30, 14, 1, true), rMat);
    r.position.y = 0.15; r.rotation.z = 0.28;
    g.add(r);
    g.userData.surfaceOffset = 0.006;
  } else if (toolId === 'mint') {
    const mMat = new THREE.MeshStandardMaterial({ color: 0x3b8f3e, roughness: 0.56, side: THREE.DoubleSide });
    const lGeo = createCuppedPetalGeometry(0.072, 0.125, 0.025);
    [-1, 1].forEach((side) => {
      const leaf = new THREE.Mesh(lGeo, mMat);
      leaf.position.y = 0.01;
      leaf.rotation.z = side * 0.55;
      leaf.rotation.x = 0.45;
      g.add(leaf);
    });
    g.userData.surfaceOffset = 0.010;
  } else if (toolId === 'pearl') {
    const pMat = new THREE.MeshPhysicalMaterial({ color: 0xf6d46b, roughness: 0.14, metalness: 0.72, clearcoat: 0.8 });
    [[0, 0.028, 0, 0.028], [0.038, 0.022, 0.018, 0.022], [-0.032, 0.022, 0.026, 0.022]].forEach(([x, y, z, r]) => {
      const p = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), pMat);
      p.position.set(x, y, z);
      g.add(p);
    });
    g.userData.surfaceOffset = 0.006;
  } else {
    const gMat = new THREE.MeshStandardMaterial({ color: 0xbd7134, roughness: 0.72 });
    const iMat = new THREE.MeshStandardMaterial({ color: 0xfff8f2, roughness: 0.35 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.068, 0.12, 14), gMat);
    body.scale.z = 0.38; body.position.y = 0.068;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.058, 16, 12), gMat);
    head.scale.z = 0.48; head.position.y = 0.165;
    const btn1 = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), iMat);
    btn1.position.set(0, 0.095, 0.026);
    const btn2 = btn1.clone(); btn2.position.y = 0.055;
    [-0.018, 0.018].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.009, 6, 6), iMat);
      eye.position.set(ex, 0.175, 0.027);
      g.add(eye);
    });
    g.add(body, head, btn1, btn2);
    g.userData.surfaceOffset = 0.022;
  }
  return g;
}

// =========================================================================
// 7. SHARED REALISTIC FOOD PRIMITIVES (Manor, Cafe/Bakery, A-Frame Cabin)
// =========================================================================
export function buildRealStrawberryMesh(scale = 1.0) {
  const g = new THREE.Group();
  const bMat = new THREE.MeshPhysicalMaterial({ color: 0xd91a32, roughness: 0.18, clearcoat: 0.72, clearcoatRoughness: 0.16 });
  const berry = new THREE.Mesh(
    new THREE.LatheGeometry([
      new THREE.Vector2(0, 0.18),
      new THREE.Vector2(0.036, 0.165),
      new THREE.Vector2(0.074, 0.125),
      new THREE.Vector2(0.088, 0.078),
      new THREE.Vector2(0.070, 0.034),
      new THREE.Vector2(0.026, 0.008),
      new THREE.Vector2(0, 0)
    ], 22),
    bMat
  );
  const seedMat = new THREE.MeshStandardMaterial({ color: 0xf6d36b, roughness: 0.38 });
  for (let s = 0; s < 14; s++) {
    const a = (s / 14) * Math.PI * 2 + (s % 2) * 0.22;
    const h = s % 3 === 0 ? 0.056 : s % 3 === 1 ? 0.095 : 0.132;
    const r = s % 3 === 0 ? 0.076 : s % 3 === 1 ? 0.074 : 0.054;
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.0072, 6, 5), seedMat);
    dot.position.set(Math.cos(a) * r, h, Math.sin(a) * r);
    berry.add(dot);
  }
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x2f7d32, roughness: 0.58 });
  for (let l = 0; l < 5; l++) {
    const la = (l / 5) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 6), leafMat);
    leaf.scale.set(1.42, 0.20, 0.56);
    leaf.position.set(Math.cos(la) * 0.036, 0.014, Math.sin(la) * 0.036);
    leaf.rotation.y = -la;
    leaf.rotation.z = -0.18;
    berry.add(leaf);
  }
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.010, 0.036, 6), leafMat);
  stem.position.y = 0.002;
  berry.add(stem);
  g.add(berry);
  g.scale.setScalar(scale);
  return g;
}

export function buildRealRoseMesh(scale = 1.0, hexOuter = 0xcf1f46, hexInner = 0xf05074) {
  const g = new THREE.Group();
  const outerMat = new THREE.MeshStandardMaterial({ color: hexOuter, roughness: 0.36, side: THREE.DoubleSide });
  const innerMat = new THREE.MeshStandardMaterial({ color: hexInner, roughness: 0.32, side: THREE.DoubleSide });
  const pGeo = createCuppedPetalGeometry(0.095, 0.096, 0.028);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const pet = new THREE.Mesh(pGeo, outerMat);
    pet.position.set(Math.cos(a) * 0.044, 0.008, Math.sin(a) * 0.044);
    pet.rotation.y = -a + Math.PI / 2;
    pet.rotation.x = 0.44;
    g.add(pet);
  }
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const pet = new THREE.Mesh(pGeo, innerMat);
    pet.scale.setScalar(0.72);
    pet.position.set(Math.cos(a) * 0.022, 0.020, Math.sin(a) * 0.022);
    pet.rotation.y = -a + Math.PI / 2;
    pet.rotation.x = 0.22;
    g.add(pet);
  }
  g.scale.setScalar(scale);
  return g;
}

export function buildRealMacaronMesh(colorHex = 0xf490b0, scale = 1.0) {
  const g = new THREE.Group();
  const m = new THREE.MeshPhysicalMaterial({ color: colorHex, roughness: 0.38, clearcoat: 0.24 });
  const top = new THREE.Mesh(new THREE.SphereGeometry(0.098, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), m);
  top.scale.y = 0.46; top.position.y = 0.068;
  const bot = new THREE.Mesh(new THREE.SphereGeometry(0.098, 22, 12, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), m);
  bot.scale.y = 0.44; bot.position.y = 0.044;
  const pied = new THREE.Mesh(new THREE.TorusGeometry(0.094, 0.012, 6, 22), m);
  pied.rotation.x = Math.PI / 2; pied.position.y = 0.068;
  const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.090, 0.090, 0.028, 22), new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.35 }));
  fill.position.y = 0.056;
  g.add(top, pied, fill, bot);
  g.scale.setScalar(scale);
  return g;
}

export function buildLayeredShortcakeSliceMesh(scale = 1.0) {
  const g = new THREE.Group();
  const crumbMaps = createSpongeSideCrumbMaps();
  const spongeMat = new THREE.MeshStandardMaterial({
    color: 0xf4d89e,
    map: crumbMaps.map,
    bumpMap: crumbMaps.bumpMap,
    bumpScale: 0.028,
    roughness: 0.88
  });
  const creamBump = createCreamMicroBumpMap();
  const creamMat = new THREE.MeshPhysicalMaterial({
    color: 0xfffaf2,
    bumpMap: creamBump,
    bumpScale: 0.010,
    roughness: 0.25,
    clearcoat: 0.25
  });
  const jamMat = new THREE.MeshPhysicalMaterial({ color: 0xc21e38, roughness: 0.14, clearcoat: 0.88 });

  const makeWedge = (h) => {
    const sh = new THREE.Shape();
    sh.moveTo(0, -0.075);
    sh.lineTo(0.115, 0.075);
    sh.quadraticCurveTo(0, 0.105, -0.115, 0.075);
    sh.closePath();
    const geo = new THREE.ExtrudeGeometry(sh, { depth: h, bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.003, bevelSegments: 2 });
    geo.rotateX(-Math.PI / 2);
    return geo;
  };
  const layer1 = new THREE.Mesh(makeWedge(0.036), spongeMat);
  layer1.position.y = 0.004;
  const fillCream = new THREE.Mesh(makeWedge(0.018), creamMat);
  fillCream.position.y = 0.042;
  const fillJam = new THREE.Mesh(makeWedge(0.010), jamMat);
  fillJam.position.y = 0.060;
  const layer2 = new THREE.Mesh(makeWedge(0.034), spongeMat);
  layer2.position.y = 0.070;
  const topIcing = new THREE.Mesh(makeWedge(0.014), creamMat);
  topIcing.position.y = 0.106;
  const rosette = new THREE.Mesh(
    createStarTipSpiralGeometry({ turns: 2.1, flutes: 8, baseR: 0.038, height: 0.048, tubeR: 0.016, tipCurl: 0.008, pathSegs: 40, radialSegs: 16 }),
    creamMat
  );
  rosette.position.set(0, 0.120, -0.025);
  const berry = buildRealStrawberryMesh(0.32);
  berry.position.set(0, 0.125, 0.040);
  berry.rotation.x = 0.25;
  g.add(layer1, fillCream, fillJam, layer2, topIcing, rosette, berry);
  g.scale.setScalar(scale);
  return g;
}

// =========================================================================
// 8. CHEF-CURATED 5-STEP GUIDED SNAP-TO-SLOT PLATING SYSTEM
// =========================================================================
export function getRecipePlatingSteps(shape) {
  const MAP = {
    courtesan: [
      { label: '淋三层镜面彩霜与滴落裙边', emoji: '🎀', guideY: 0.42, guideR: 0.48 },
      { label: '挤 8 齿星嘴奶油花边', emoji: '🧁', guideY: 0.62, guideR: 0.36 },
      { label: '摆鲜草莓与丝绒玫瑰环', emoji: '🍓', guideY: 0.38, guideR: 0.46 },
      { label: '置迷你马卡龙与巧克力蝴蝶结', emoji: '🎀', guideY: 1.05, guideR: 0.26 },
      { label: '点缀 24K 食用金箔与糖珠', emoji: '✨', guideY: 0.72, guideR: 0.34 }
    ],
    ispahan: [
      { label: '挤玫瑰荔枝奶油夹心芯', emoji: '🧁', guideY: 0.30, guideR: 0.50 },
      { label: '围满一圈饱满红覆盆子', emoji: '🍓', guideY: 0.34, guideR: 0.56 },
      { label: '轻覆上层裙边杏仁马卡龙壳', emoji: '🎀', guideY: 0.48, guideR: 0.58 },
      { label: '安放招牌丝绒玫瑰瓣与露珠', emoji: '🌹', guideY: 0.74, guideR: 0.28 },
      { label: '轻撒 24K 金箔与珍珠糖珠', emoji: '✨', guideY: 0.68, guideR: 0.42 }
    ],
    saintHonore: [
      { label: '摆焦糖蘸面小泡芙皇冠', emoji: '🍯', guideY: 0.34, guideR: 0.56 },
      { label: '挤中央圣多诺黑奶油塔', emoji: '🧁', guideY: 0.52, guideR: 0.36 },
      { label: '围一圈精致小奶油花边', emoji: '✨', guideY: 0.26, guideR: 0.66 },
      { label: '饰鲜草莓与薄荷嫩叶', emoji: '🍓', guideY: 0.44, guideR: 0.52 },
      { label: '落金箔与黑巧克力脆卷', emoji: '🍫', guideY: 0.68, guideR: 0.30 }
    ],
    scones: [
      { label: '抹厚厚德文郡凝脂奶油花', emoji: '🧁', guideY: 0.52, guideR: 0.46 },
      { label: '淋宝石红草莓果酱光晕', emoji: '🍓', guideY: 0.54, guideR: 0.44 },
      { label: '点缀鲜草莓与蓝莓果', emoji: '🫐', guideY: 0.58, guideR: 0.42 },
      { label: '摆薄荷嫩叶与玫瑰花瓣', emoji: '🌿', guideY: 0.60, guideR: 0.40 },
      { label: '撒细闪金珠与金箔收尾', emoji: '✨', guideY: 0.62, guideR: 0.38 }
    ],
    victoriaSponge: [
      { label: '抹宝石红树莓果酱夹心', emoji: '🍓', guideY: 0.27, guideR: 0.66 },
      { label: '挤 12 朵 8 齿奶油夹心花边', emoji: '🧁', guideY: 0.34, guideR: 0.62 },
      { label: '顶面挤 8 朵奶油皇冠花环', emoji: '👑', guideY: 0.64, guideR: 0.52 },
      { label: '摆饱满鲜草莓与薄荷叶环', emoji: '🌿', guideY: 0.72, guideR: 0.44 },
      { label: '中央置盛放玫瑰与 24K 金箔', emoji: '🌹', guideY: 0.78, guideR: 0.26 }
    ],
    cannele: [
      { label: '挤香草奶油顶部小花冠', emoji: '🧁', guideY: 0.48, guideR: 0.50 },
      { label: '缀饱满蓝莓与鲜草莓', emoji: '🍓', guideY: 0.54, guideR: 0.48 },
      { label: '饰丝绒小红玫瑰花', emoji: '🌹', guideY: 0.56, guideR: 0.44 },
      { label: '插黑巧克力脆卷', emoji: '🍫', guideY: 0.62, guideR: 0.40 },
      { label: '贴 24K 食用金箔收尾', emoji: '✨', guideY: 0.58, guideR: 0.42 }
    ],
    cup: [
      { label: '注入丝绒云朵奶盖旋涡', emoji: '☁️', guideY: 0.72, guideR: 0.44 },
      { label: '淋焦糖 / 抹茶流心挂边', emoji: '🍯', guideY: 0.80, guideR: 0.40 },
      { label: '摆迷你马卡龙与巧克力卷', emoji: '🎀', guideY: 0.88, guideR: 0.36 },
      { label: '缀鲜莓与薄荷嫩芽', emoji: '🌿', guideY: 0.90, guideR: 0.34 },
      { label: '撒闪亮金珠与金箔', emoji: '✨', guideY: 0.92, guideR: 0.30 }
    ],
    mug: [
      { label: '挤高耸维也纳 3 圈雪顶奶油', emoji: '🧁', guideY: 0.86, guideR: 0.42 },
      { label: '插醇香黑巧克力脆卷', emoji: '🍫', guideY: 0.98, guideR: 0.34 },
      { label: '置圣诞小姜饼人挂饰', emoji: '🍪', guideY: 1.06, guideR: 0.28 },
      { label: '缀鲜草莓与薄荷叶', emoji: '🍓', guideY: 0.94, guideR: 0.36 },
      { label: '点缀 24K 金箔与糖珠', emoji: '✨', guideY: 1.02, guideR: 0.30 }
    ],
    cone: [
      { label: '筑中心冰淇淋花苞芯', emoji: '🌸', guideY: 1.12, guideR: 0.22 },
      { label: '抹内圈 5 瓣盛开花瓣', emoji: '🌹', guideY: 1.04, guideR: 0.28 },
      { label: '抹中圈 7 瓣冰瓣（可换色）', emoji: '🌷', guideY: 1.01, guideR: 0.36 },
      { label: '抹外圈 9 瓣舒展大花瓣', emoji: '💐', guideY: 0.98, guideR: 0.44 },
      { label: '顶置招牌迷你马卡龙与金箔', emoji: '🎀', guideY: 1.24, guideR: 0.26 }
    ],
    sundae: [
      { label: '淋意式浓巧榛果酱挂壁', emoji: '🍫', guideY: 0.78, guideR: 0.42 },
      { label: '挤 8 齿香草奶油高冠', emoji: '🧁', guideY: 0.92, guideR: 0.34 },
      { label: '插双支黑巧脆卷与开心果碎', emoji: '🌿', guideY: 1.00, guideR: 0.36 },
      { label: '摆鲜草莓与树莓果粒', emoji: '🍓', guideY: 0.90, guideR: 0.38 },
      { label: '点缀 24K 金箔收尾', emoji: '✨', guideY: 0.98, guideR: 0.32 }
    ]
  };
  return MAP[shape] || MAP.courtesan;
}

export function buildPlatingStepGroup(shape, stepIdx, creamColorHex, creamBump, mats, recipeId = '') {
  const g = new THREE.Group();
  const creamMat = new THREE.MeshPhysicalMaterial({ color: creamColorHex, bumpMap: creamBump, bumpScale: 0.010, roughness: 0.24, clearcoat: 0.28 });
  const glazeMat = new THREE.MeshPhysicalMaterial({ color: creamColorHex, roughness: 0.14, clearcoat: 0.85 });
  const chocoMat = new THREE.MeshStandardMaterial({ color: 0x452416, roughness: 0.24 });
  const caramelMat = new THREE.MeshPhysicalMaterial({ color: recipeId === 'matchaLatte' ? 0x568d3e : 0xc86c1e, roughness: 0.12, clearcoat: 0.92 });
  const jamMat = new THREE.MeshPhysicalMaterial({ color: 0xb81a34, roughness: 0.12, clearcoat: 0.92 });
  const goldFoilMat = new THREE.MeshStandardMaterial({ color: 0xf4c958, roughness: 0.18, metalness: 0.88, side: THREE.DoubleSide });
  const pearlMat = new THREE.MeshPhysicalMaterial({ color: 0xf6d46b, roughness: 0.14, metalness: 0.72, clearcoat: 0.8 });
  const mintMat = new THREE.MeshStandardMaterial({ color: 0x3b8f3e, roughness: 0.56, side: THREE.DoubleSide });
  const berryMat = new THREE.MeshStandardMaterial({ color: 0xc91a3a, roughness: 0.30 });
  const blueMat = new THREE.MeshPhysicalMaterial({ color: 0x2a398c, roughness: 0.26, clearcoat: 0.5 });

  const addGoldAndPearls = (pts) => {
    pts.forEach(([x, y, z], i) => {
      if (i % 2 === 0) {
        const f = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.006, 0.058), goldFoilMat);
        f.position.set(x, y, z); f.rotation.set(0.2, i * 0.8, -0.15);
        g.add(f);
      } else {
        const p = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 8), pearlMat);
        p.position.set(x, y, z);
        g.add(p);
      }
    });
  };

  if (shape === 'courtesan') {
    const tiers = [
      { r: 0.40, y: 0.24, rots: 10, s: 0.42 },
      { r: 0.285, y: 0.61, rots: 8, s: 0.34 },
      { r: 0.185, y: 0.89, rots: 6, s: 0.25 }
    ];
    if (stepIdx === 0) {
      tiers.forEach((t, ti) => {
        const cap = new THREE.Mesh(new THREE.SphereGeometry(t.r * 1.032, 30, 14, 0, Math.PI * 2, 0, Math.PI * 0.44), glazeMat);
        cap.scale.y = 0.79; cap.position.y = t.y + 0.01;
        g.add(cap);
        for (let d = 0; d < t.rots + 4; d++) {
          const da = (d / (t.rots + 4)) * Math.PI * 2;
          const dr = new THREE.Mesh(new THREE.SphereGeometry(0.032 - ti * 0.005, 10, 8), glazeMat);
          dr.scale.y = d % 2 === 0 ? 2.0 : 1.2;
          dr.position.set(Math.cos(da) * (t.r * 0.99), t.y + t.r * 0.11, Math.sin(da) * (t.r * 0.99));
          g.add(dr);
        }
      });
    } else if (stepIdx === 1) {
      const rosGeo = createStarTipSpiralGeometry({ turns: 1.9, flutes: 8, baseR: 0.085, height: 0.10, tubeR: 0.032, tipCurl: 0.015, pathSegs: 40, radialSegs: 16 });
      tiers.slice(0, 2).forEach((t) => {
        for (let b = 0; b < t.rots; b++) {
          const ba = (b / t.rots) * Math.PI * 2;
          const ros = new THREE.Mesh(rosGeo, creamMat);
          ros.scale.setScalar(t.s * 1.55);
          ros.position.set(Math.cos(ba) * t.r * 0.74, t.y + t.r * 0.56, Math.sin(ba) * t.r * 0.74);
          ros.rotation.y = -ba;
          g.add(ros);
        }
      });
    } else if (stepIdx === 2) {
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + 0.4;
        const st = buildRealStrawberryMesh(0.72);
        st.position.set(Math.cos(a) * 0.36, 0.36, Math.sin(a) * 0.36);
        st.rotation.set(0.35 * Math.sin(a), -a, -0.35 * Math.cos(a));
        const rs = buildRealRoseMesh(0.88);
        rs.position.set(Math.cos(a + 0.78) * 0.25, 0.72, Math.sin(a + 0.78) * 0.25);
        rs.rotation.set(0.45 * Math.sin(a + 0.78), -(a + 0.78), -0.45 * Math.cos(a + 0.78));
        g.add(st, rs);
      }
    } else if (stepIdx === 3) {
      [-1, 1].forEach((side) => {
        const loop = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.014, 8, 16), chocoMat);
        loop.position.set(side * 0.050, 1.078, 0);
        loop.scale.set(1.15, 0.72, 0.5); loop.rotation.z = side * -0.25;
        g.add(loop);
      });
      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 8), chocoMat);
      knot.position.set(0, 1.075, 0); g.add(knot);
      [0.2, 2.3, 4.4].forEach((a) => {
        const mac = buildRealMacaronMesh(creamColorHex, 0.85);
        mac.position.set(Math.cos(a) * 0.38, 0.28, Math.sin(a) * 0.38);
        mac.rotation.set(0.55 * Math.sin(a), -a, -0.55 * Math.cos(a));
        g.add(mac);
      });
    } else {
      addGoldAndPearls([[0.18, 0.99, 0.10], [-0.14, 0.99, -0.10], [0.22, 0.76, -0.12], [-0.20, 0.74, 0.16], [0.32, 0.48, 0.18], [-0.32, 0.46, -0.18]]);
    }
  } else if (shape === 'ispahan') {
    if (stepIdx === 0) {
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.46, 0.18, 32), creamMat);
      core.position.y = 0.31; g.add(core);
      const rosGeo = createStarTipSpiralGeometry({ turns: 1.5, flutes: 8, baseR: 0.08, height: 0.09, tubeR: 0.032, tipCurl: 0.01, pathSegs: 32, radialSegs: 14 });
      for (let i = 0; i < 10; i++) {
        const a = (i / 10) * Math.PI * 2;
        const ros = new THREE.Mesh(rosGeo, creamMat);
        ros.position.set(Math.cos(a) * 0.42, 0.24, Math.sin(a) * 0.42);
        g.add(ros);
      }
    } else if (stepIdx === 1) {
      for (let r = 0; r < 10; r++) {
        const a = (r / 10) * Math.PI * 2;
        const rb = new THREE.Group();
        rb.position.set(Math.cos(a) * 0.49, 0.33, Math.sin(a) * 0.49);
        for (let k = 0; k < 6; k++) {
          const ka = (k / 6) * Math.PI * 2;
          const drupe = new THREE.Mesh(new THREE.SphereGeometry(0.044, 8, 7), berryMat);
          drupe.position.set(Math.cos(ka) * 0.036, k % 2 === 0 ? 0.02 : -0.02, Math.sin(ka) * 0.036);
          rb.add(drupe);
        }
        const td = new THREE.Mesh(new THREE.SphereGeometry(0.046, 8, 7), berryMat); td.position.y = 0.04; rb.add(td);
        g.add(rb);
      }
    } else if (stepIdx === 2) {
      const topShell = new THREE.Mesh(createOrganicPuffGeometry(0.56, 36, 18, 0.44, 0.016), new THREE.MeshStandardMaterial({ color: 0xe6be8a, map: createChouxCrustMaps().map, roughness: 0.42 }));
      topShell.position.y = 0.48; g.add(topShell);
      for (let i = 0; i < 32; i++) {
        const a = (i / 32) * Math.PI * 2;
        const tDot = new THREE.Mesh(new THREE.SphereGeometry(0.028, 7, 6), new THREE.MeshStandardMaterial({ color: 0xe6be8a, roughness: 0.46 }));
        tDot.position.set(Math.cos(a) * 0.565, 0.46 + (i % 2) * 0.01, Math.sin(a) * 0.565);
        g.add(tDot);
      }
    } else if (stepIdx === 3) {
      const pet = new THREE.Mesh(createCuppedPetalGeometry(0.32, 0.28, 0.07), new THREE.MeshPhysicalMaterial({ color: 0xd6244f, roughness: 0.42, sheen: 0.55, side: THREE.DoubleSide }));
      pet.position.set(-0.08, 0.72, -0.05); pet.rotation.set(1.18, 0.25, -0.15);
      const dew = new THREE.Mesh(new THREE.SphereGeometry(0.024, 12, 10), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.88, roughness: 0.04, clearcoat: 1.0 }));
      dew.position.set(0.04, 0.76, 0.05); g.add(pet, dew);
    } else {
      addGoldAndPearls([[0.20, 0.72, 0.14], [-0.22, 0.70, 0.18], [0.16, 0.70, -0.22], [-0.14, 0.71, -0.18]]);
    }
  } else if (shape === 'victoriaSponge') {
    if (stepIdx === 0) {
      const jamLayer = new THREE.Mesh(new THREE.CylinderGeometry(0.625, 0.625, 0.045, 36), jamMat);
      jamLayer.position.y = 0.255; g.add(jamLayer);
      for (let j = 0; j < 9; j++) {
        const ja = (j / 9) * Math.PI * 2 + 0.3;
        const jd = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 6), jamMat);
        jd.scale.y = 1.65; jd.position.set(Math.cos(ja) * 0.625, 0.22, Math.sin(ja) * 0.625);
        g.add(jd);
      }
    } else if (stepIdx === 1) {
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.11, 32), creamMat);
      core.position.y = 0.32; g.add(core);
      const rosGeo = createStarTipSpiralGeometry({ turns: 1.8, flutes: 8, baseR: 0.09, height: 0.095, tubeR: 0.036, tipCurl: 0.015, pathSegs: 36, radialSegs: 16 });
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        const ros = new THREE.Mesh(rosGeo, creamMat);
        ros.position.set(Math.cos(a) * 0.54, 0.275, Math.sin(a) * 0.54); ros.rotation.y = -a;
        g.add(ros);
      }
    } else if (stepIdx === 2) {
      const rosGeo = createStarTipSpiralGeometry({ turns: 2.3, flutes: 8, baseR: 0.095, height: 0.125, tubeR: 0.038, tipCurl: 0.02, pathSegs: 46, radialSegs: 18 });
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const ros = new THREE.Mesh(rosGeo, creamMat);
        ros.position.set(Math.cos(a) * 0.44, 0.61, Math.sin(a) * 0.44); ros.rotation.y = -a;
        g.add(ros);
      }
    } else if (stepIdx === 3) {
      const lGeo = createCuppedPetalGeometry(0.08, 0.13, 0.024);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + 0.26;
        const st = buildRealStrawberryMesh(0.82);
        st.position.set(Math.cos(a) * 0.42, 0.63, Math.sin(a) * 0.42);
        st.rotation.z = -Math.cos(a) * 0.22; st.rotation.x = Math.sin(a) * 0.22;
        const lf = new THREE.Mesh(lGeo, mintMat);
        lf.position.set(Math.cos(a + 0.2) * 0.36, 0.63, Math.sin(a + 0.2) * 0.36);
        lf.rotation.set(0.9, -a, 0.4);
        g.add(st, lf);
      }
    } else {
      const rs = buildRealRoseMesh(1.45);
      rs.position.set(0, 0.63, 0); g.add(rs);
      addGoldAndPearls([[0.22, 0.65, 0.18], [-0.22, 0.65, -0.18], [0.18, 0.65, -0.22], [-0.20, 0.65, 0.20]]);
    }
  } else if (shape === 'cone') {
    const gelMat = new THREE.MeshPhysicalMaterial({ color: creamColorHex, roughness: 0.24, clearcoat: 0.22, side: THREE.DoubleSide });
    const petGeo = createCuppedPetalGeometry(0.28, 0.29, 0.075);
    if (stepIdx === 0) {
      const bud = new THREE.Mesh(new THREE.SphereGeometry(0.16, 18, 14), gelMat);
      bud.scale.y = 1.25; bud.position.y = 1.12; g.add(bud);
    } else if (stepIdx === 1) {
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const p = new THREE.Mesh(petGeo, gelMat);
        p.position.set(Math.cos(a) * 0.14, 0.99, Math.sin(a) * 0.14);
        p.rotation.y = -a + Math.PI / 2; p.rotation.x = 0.26; g.add(p);
      }
    } else if (stepIdx === 2) {
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2 + 0.3;
        const p = new THREE.Mesh(petGeo, gelMat);
        p.scale.setScalar(1.08);
        p.position.set(Math.cos(a) * 0.22, 0.97, Math.sin(a) * 0.22);
        p.rotation.y = -a + Math.PI / 2; p.rotation.x = 0.42; g.add(p);
      }
    } else if (stepIdx === 3) {
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2 + 0.15;
        const p = new THREE.Mesh(petGeo, gelMat);
        p.scale.setScalar(1.18);
        p.position.set(Math.cos(a) * 0.29, 0.96, Math.sin(a) * 0.29);
        p.rotation.y = -a + Math.PI / 2; p.rotation.x = 0.56; g.add(p);
      }
    } else {
      const mac = buildRealMacaronMesh(creamColorHex, 1.05);
      mac.position.set(0.22, 1.18, 0.08); mac.rotation.z = -0.35; g.add(mac);
      addGoldAndPearls([[-0.12, 1.24, 0.10], [0.06, 1.28, -0.08]]);
    }
  } else if (shape === 'cup' || shape === 'mug') {
    const baseY = shape === 'cup' ? 0.62 : 0.68;
    if (stepIdx === 0) {
      const swirl = new THREE.Mesh(
        createStarTipSpiralGeometry({ turns: shape === 'mug' ? 3.1 : 2.3, flutes: 8, baseR: 0.35, height: shape === 'mug' ? 0.46 : 0.28, tubeR: shape === 'mug' ? 0.11 : 0.095, tipCurl: 0.06, pathSegs: 64, radialSegs: 22 }),
        creamMat
      );
      swirl.position.y = baseY; g.add(swirl);
    } else if (stepIdx === 1) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.016, 8, 28, Math.PI * 1.6), caramelMat);
      ring.rotation.x = Math.PI / 2; ring.position.y = baseY + 0.22; g.add(ring);
      if (shape === 'mug') {
        [-0.10, 0.10].forEach((ox, i) => {
          const r = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.34, 12), chocoMat);
          r.position.set(ox, baseY + 0.26, 0.12); r.rotation.z = i === 0 ? -0.32 : 0.32; g.add(r);
        });
      }
    } else if (stepIdx === 2) {
      const mac = buildRealMacaronMesh(creamColorHex, 1.0);
      mac.position.set(0.20, baseY + 0.18, 0.18); mac.rotation.z = -0.35; g.add(mac);
    } else if (stepIdx === 3) {
      const st = buildRealStrawberryMesh(0.75);
      st.position.set(-0.20, baseY + 0.16, 0.18); g.add(st);
      const lf = new THREE.Mesh(createCuppedPetalGeometry(0.09, 0.14, 0.02), mintMat);
      lf.position.set(-0.22, baseY + 0.18, 0.12); lf.rotation.x = 0.6; g.add(lf);
    } else {
      addGoldAndPearls([[0.12, baseY + 0.30, 0.10], [-0.08, baseY + 0.32, -0.06], [0.02, baseY + 0.36, 0.08]]);
    }
  } else {
    // Clean symmetrical universal chef plating for saintHonore / scones / cannele / sundae
    const rosGeo = createStarTipSpiralGeometry({ turns: 2.2, flutes: 8, baseR: 0.09, height: 0.12, tubeR: 0.036, tipCurl: 0.02, pathSegs: 42, radialSegs: 18 });
    const yTop = shape === 'sundae' ? 0.88 : shape === 'scones' ? 0.50 : shape === 'cannele' ? 0.44 : 0.32;
    if (stepIdx === 0) {
      if (shape === 'saintHonore') {
        for (let i = 0; i < 6; i++) {
          const a = (i / 6) * Math.PI * 2;
          const cap = new THREE.Mesh(new THREE.SphereGeometry(0.186, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.46), caramelMat);
          cap.scale.y = 0.86; cap.position.set(Math.cos(a) * 0.46, 0.31, Math.sin(a) * 0.46); g.add(cap);
        }
      } else if (shape === 'scones') {
        [-0.36, 0.36].forEach((sx) => {
          const ros = new THREE.Mesh(rosGeo, creamMat); ros.scale.setScalar(1.3); ros.position.set(sx, yTop, -0.05); g.add(ros);
        });
      } else if (shape === 'cannele') {
        [[-0.44, -0.14], [0.02, 0.28], [0.22, -0.26]].forEach(([cx, cz]) => {
          const ros = new THREE.Mesh(rosGeo, creamMat); ros.scale.setScalar(0.88); ros.position.set(cx, yTop, cz); g.add(ros);
        });
      } else {
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.35, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.44), chocoMat);
        cap.position.set(0.14, 0.74, 0.06); g.add(cap);
      }
    } else if (stepIdx === 1) {
      if (shape === 'saintHonore') {
        const spire = new THREE.Mesh(createStarTipSpiralGeometry({ turns: 2.8, flutes: 8, baseR: 0.30, height: 0.56, tubeR: 0.11, tipCurl: 0.06, pathSegs: 70, radialSegs: 24 }), creamMat);
        spire.position.y = 0.22; g.add(spire);
      } else if (shape === 'scones') {
        [-0.36, 0.36].forEach((sx) => {
          const jam = new THREE.Mesh(new THREE.SphereGeometry(0.08, 14, 10), jamMat);
          jam.scale.y = 0.42; jam.position.set(sx, yTop + 0.08, -0.01); g.add(jam);
        });
      } else {
        const spire = new THREE.Mesh(rosGeo, creamMat);
        spire.scale.setScalar(shape === 'sundae' ? 1.85 : 1.0); spire.position.set(0, yTop + 0.04, 0); g.add(spire);
      }
    } else if (stepIdx === 2) {
      const spots = shape === 'scones' ? [[-0.36, yTop + 0.12, -0.05], [0.36, yTop + 0.12, -0.05]] : [[0.24, yTop + 0.14, 0.18], [-0.24, yTop + 0.14, 0.16], [0, yTop + 0.18, -0.22]];
      spots.forEach(([x, y, z], i) => {
        const st = buildRealStrawberryMesh(0.75);
        st.position.set(x, y, z); g.add(st);
        const bb = new THREE.Mesh(new THREE.SphereGeometry(0.045, 12, 10), blueMat);
        bb.position.set(x + (i % 2 === 0 ? 0.08 : -0.08), y - 0.02, z + 0.06); g.add(bb);
      });
    } else if (stepIdx === 3) {
      const r1 = buildRealRoseMesh(1.0); r1.position.set(-0.18, yTop + 0.10, 0.12); g.add(r1);
      const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.36, 12, 1, true), chocoMat);
      roll.position.set(0.22, yTop + 0.18, -0.05); roll.rotation.z = -0.35; g.add(roll);
    } else {
      addGoldAndPearls([[0.12, yTop + 0.24, 0.14], [-0.14, yTop + 0.22, -0.10], [0.02, yTop + 0.28, 0.04]]);
    }
  }
  return g;
}
