import * as THREE from 'three';
import { createRoundedBoxGeo } from './models/proModelingKit.js?v=202612080135';
import { tagInteractive } from './models/helpers.js?v=202612170130';
import {
  createBrushedMetalMaps,
  createHammeredMetalMaps,
  createStarTipSpiralGeometry,
  createCreamMicroBumpMap,
  buildRealStrawberryMesh,
  buildRealRoseMesh
} from './artisanFoodCraft.js?v=202612211700';

const _bsCache = new Map();

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function makeRng(seed = 1) {
  let s = seed >>> 0;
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
  return t;
}

function createStoneVaultMaps(rx = 5, ry = 2) {
  const key = `stone:${rx}:${ry}`;
  if (_bsCache.has(key)) return _bsCache.get(key);
  const S = 512;
  const cm = makeCanvas(S, S), cb = makeCanvas(S, S);
  const xm = cm.getContext('2d'), xb = cb.getContext('2d');
  const rnd = makeRng(4411);
  xm.fillStyle = '#5c4e44'; xm.fillRect(0, 0, S, S);
  xb.fillStyle = '#282828'; xb.fillRect(0, 0, S, S);
  const rows = 8, cols = 4;
  const rh = S / rows, cw = S / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const bx = c * cw + off + 4;
      const by = r * rh + 4;
      const bw = cw - 8, bh = rh - 8;
      const shade = 128 + Math.floor((rnd() - 0.5) * 34);
      const warm = 12 + Math.floor(rnd() * 14);
      xm.fillStyle = `rgb(${shade + warm},${shade + 2},${shade - 10})`;
      xm.fillRect(bx, by, bw, bh);
      const bv = 175 + Math.floor(rnd() * 55);
      xb.fillStyle = `rgb(${bv},${bv},${bv})`;
      xb.fillRect(bx, by, bw, bh);
      for (let g = 0; g < 18; g++) {
        xm.fillStyle = `rgba(60,46,36,${0.08 + rnd() * 0.14})`;
        xm.fillRect(bx + rnd() * bw, by + rnd() * bh, 4 + rnd() * 10, 3 + rnd() * 5);
      }
    }
  }
  const pack = {
    map: finishTex(cm, { color: true, rx, ry }),
    bumpMap: finishTex(cb, { rx, ry })
  };
  _bsCache.set(key, pack);
  return pack;
}

function createFlagstoneFloorMaps(rx = 7, ry = 5) {
  const key = `flag:${rx}:${ry}`;
  if (_bsCache.has(key)) return _bsCache.get(key);
  const S = 512;
  const cm = makeCanvas(S, S), cb = makeCanvas(S, S);
  const xm = cm.getContext('2d'), xb = cb.getContext('2d');
  const rnd = makeRng(8821);
  xm.fillStyle = '#3a322d'; xm.fillRect(0, 0, S, S);
  xb.fillStyle = '#202020'; xb.fillRect(0, 0, S, S);
  const step = 128;
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      const s = 92 + Math.floor(rnd() * 34);
      const w = 10 + Math.floor(rnd() * 12);
      xm.fillStyle = `rgb(${s + w},${s + 2},${s - 6})`;
      xm.fillRect(x * step + 4, y * step + 4, step - 8, step - 8);
      xb.fillStyle = '#d4d4d4';
      xb.fillRect(x * step + 5, y * step + 5, step - 10, step - 10);
      for (let i = 0; i < 20; i++) {
        xm.fillStyle = `rgba(38,28,22,${0.08 + rnd() * 0.12})`;
        xm.fillRect(x * step + 8 + rnd() * (step - 20), y * step + 8 + rnd() * (step - 20), 6 + rnd() * 14, 4 + rnd() * 8);
      }
    }
  }
  const pack = {
    map: finishTex(cm, { color: true, rx, ry }),
    bumpMap: finishTex(cb, { rx, ry })
  };
  _bsCache.set(key, pack);
  return pack;
}

function createOakBarrelMaps() {
  const key = 'oakBarrel';
  if (_bsCache.has(key)) return _bsCache.get(key);
  const S = 256;
  const cm = makeCanvas(S, S), cb = makeCanvas(S, S);
  const xm = cm.getContext('2d'), xb = cb.getContext('2d');
  const rnd = makeRng(3141);
  xm.fillStyle = '#7c4c28'; xm.fillRect(0, 0, S, S);
  xb.fillStyle = '#bcbcbc'; xb.fillRect(0, 0, S, S);
  for (let i = 0; i < 16; i++) {
    const x = i * 16;
    const tone = Math.floor((rnd() - 0.5) * 24);
    xm.fillStyle = `rgb(${128 + tone},${80 + Math.floor(tone * 0.6)},${42 + Math.floor(tone * 0.4)})`;
    xm.fillRect(x + 1, 0, 14, S);
    xm.fillStyle = 'rgba(42,22,10,0.55)'; xm.fillRect(x, 0, 1.5, S);
    xb.fillStyle = '#383838'; xb.fillRect(x, 0, 2, S);
    for (let g = 0; g < 6; g++) {
      xm.strokeStyle = 'rgba(58,30,14,0.28)'; xm.lineWidth = 1;
      xm.beginPath(); xm.moveTo(x + 3 + rnd() * 10, 0); xm.lineTo(x + 3 + rnd() * 10, S); xm.stroke();
    }
  }
  const pack = {
    map: finishTex(cm, { color: true }),
    bumpMap: finishTex(cb)
  };
  _bsCache.set(key, pack);
  return pack;
}

function createSteakMaps(stage = 0) {
  const key = `steak:${stage}`;
  if (_bsCache.has(key)) return _bsCache.get(key);
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rnd = makeRng(900 + stage * 37);
  if (stage === 0) {
    ctx.fillStyle = '#a82632'; ctx.fillRect(0, 0, S, S);
    ctx.strokeStyle = 'rgba(255,238,228,0.68)';
    for (let i = 0; i < 24; i++) {
      ctx.lineWidth = 2 + rnd() * 4;
      ctx.beginPath();
      const x0 = rnd() * S, y0 = rnd() * S;
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(x0 + (rnd() - 0.5) * 80, y0 + (rnd() - 0.5) * 80, x0 + (rnd() - 0.5) * 120, y0 + (rnd() - 0.5) * 90);
      ctx.stroke();
    }
  } else if (stage === 1) {
    ctx.fillStyle = '#8b4628'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = `rgba(196,120,66,${0.25 + rnd() * 0.25})`;
      ctx.beginPath(); ctx.ellipse(rnd() * S, rnd() * S, 24 + rnd() * 26, 12 + rnd() * 14, rnd() * Math.PI, 0, Math.PI * 2); ctx.fill();
    }
  } else if (stage === 2) {
    ctx.fillStyle = '#5a2d18'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 10; i++) {
      ctx.strokeStyle = 'rgba(24,10,4,0.78)'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(-20, i * 28); ctx.lineTo(S + 20, i * 28 + 38); ctx.stroke();
    }
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = 'rgba(218,162,72,0.22)';
      ctx.beginPath(); ctx.arc(rnd() * S, rnd() * S, 12 + rnd() * 16, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    ctx.fillStyle = '#542916'; ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = '#d4586a'; ctx.fillRect(36, 0, 184, S);
    ctx.fillStyle = '#e8828e'; ctx.fillRect(72, 0, 112, S);
    for (let i = 0; i < 12; i++) {
      ctx.strokeStyle = 'rgba(255,220,218,0.26)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(42, i * 22); ctx.lineTo(214, i * 22 + 8); ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _bsCache.set(key, tex);
  return tex;
}

function createCheeseRindMaps(style = 'comte') {
  const key = `cheese:${style}`;
  if (_bsCache.has(key)) return _bsCache.get(key);
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rnd = makeRng(style.length * 419 + style.charCodeAt(0));
  if (style === 'gouda') {
    ctx.fillStyle = '#b42228'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 60; i++) {
      ctx.fillStyle = `rgba(255,140,120,${0.08 + rnd() * 0.08})`;
      ctx.beginPath(); ctx.arc(rnd() * S, rnd() * S, 6 + rnd() * 18, 0, Math.PI * 2); ctx.fill();
    }
  } else if (style === 'brie') {
    ctx.fillStyle = '#f8f4ea'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 85; i++) {
      ctx.fillStyle = `rgba(218,208,186,${0.18 + rnd() * 0.24})`;
      ctx.beginPath(); ctx.arc(rnd() * S, rnd() * S, 4 + rnd() * 12, 0, Math.PI * 2); ctx.fill();
    }
  } else if (style === 'blue') {
    ctx.fillStyle = '#ede6d2'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 55; i++) {
      ctx.strokeStyle = `rgba(46,78,108,${0.48 + rnd() * 0.35})`;
      ctx.lineWidth = 2 + rnd() * 4;
      ctx.beginPath();
      const x = rnd() * S, y = rnd() * S;
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + (rnd() - 0.5) * 44, y + (rnd() - 0.5) * 44, x + (rnd() - 0.5) * 58, y + (rnd() - 0.5) * 48);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#cfa04e'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 70; i++) {
      ctx.fillStyle = `rgba(148,96,34,${0.14 + rnd() * 0.16})`;
      ctx.beginPath(); ctx.arc(rnd() * S, rnd() * S, 5 + rnd() * 14, 0, Math.PI * 2); ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _bsCache.set(key, tex);
  return tex;
}

export function buildManorBasement({ goldMat, ivoryMat, crystalMat, glowDotTex }) {
  const group = new THREE.Group();
  group.position.set(0, -5.6, 0);

  const stoneMaps = createStoneVaultMaps(5, 2);
  const stoneMat = new THREE.MeshStandardMaterial({ map: stoneMaps.map, bumpMap: stoneMaps.bumpMap, bumpScale: 0.045, roughness: 0.90 });
  const stoneTrimMat = new THREE.MeshStandardMaterial({ color: 0xa08f7c, roughness: 0.85 });
  const flagMaps = createFlagstoneFloorMaps(7, 5);
  const floorMat = new THREE.MeshStandardMaterial({ map: flagMaps.map, bumpMap: flagMaps.bumpMap, bumpScale: 0.032, roughness: 0.78 });
  const darkOakMat = new THREE.MeshStandardMaterial({ color: 0x4b2f1c, roughness: 0.72 });
  const warmOakMat = new THREE.MeshStandardMaterial({ color: 0x865732, roughness: 0.70 });
  const barrelMaps = createOakBarrelMaps();
  const barrelMat = new THREE.MeshStandardMaterial({ map: barrelMaps.map, bumpMap: barrelMaps.bumpMap, bumpScale: 0.03, roughness: 0.74 });
  const hammeredCopper = createHammeredMetalMaps('#c97642');
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xd9804a, map: hammeredCopper.map, bumpMap: hammeredCopper.bumpMap, bumpScale: 0.022, roughness: 0.28, metalness: 0.82 });
  const brushedIron = createBrushedMetalMaps('#2c2a2e', 0.35);
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x26242a, map: brushedIron.map, roughness: 0.56, metalness: 0.72 });
  const marbleTopMat = new THREE.MeshPhysicalMaterial({ color: 0xf8f4f0, roughness: 0.16, clearcoat: 0.55 });
  const wineRubyMat = new THREE.MeshPhysicalMaterial({ color: 0xa61634, emissive: 0x480818, emissiveIntensity: 0.45, transparent: true, opacity: 0.90, roughness: 0.06, clearcoat: 1.0 });

  // =========================================================================
  // 1. VAULTED STONE CELLAR SHELL (`21.6m x 14.4m x 4.6m`)
  // =========================================================================
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(21.6, 14.4), floorMat);
  floor.rotation.x = -Math.PI / 2;
  const backW = new THREE.Mesh(new THREE.BoxGeometry(21.6, 4.6, 0.35), stoneMat); backW.position.set(0, 2.3, -7.2);
  const frontW = new THREE.Mesh(new THREE.BoxGeometry(21.6, 4.6, 0.35), stoneMat); frontW.position.set(0, 2.3, 7.2);
  const leftW = new THREE.Mesh(new THREE.BoxGeometry(0.35, 4.6, 14.4), stoneMat); leftW.position.set(-10.8, 2.3, 0);
  const rightW = new THREE.Mesh(new THREE.BoxGeometry(0.35, 4.6, 14.4), stoneMat); rightW.position.set(10.8, 2.3, 0);
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(21.6, 14.4), stoneMat);
  ceiling.rotation.x = Math.PI / 2; ceiling.position.y = 4.6;
  group.add(floor, backW, frontW, leftW, rightW, ceiling);

  // Sculpted Romanesque stone dividing arches between Kitchen / Wine / Cheese zones
  [-1.6, 4.9].forEach((ax) => {
    [-6.6, 6.6].forEach((pz) => {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.75, 4.5, 0.95), stoneTrimMat);
      pier.position.set(ax, 2.25, pz); group.add(pier);
    });
    const arch = new THREE.Mesh(new THREE.TorusGeometry(6.6, 0.36, 10, 32, Math.PI), stoneTrimMat);
    arch.rotation.y = Math.PI / 2; arch.scale.set(1, 0.50, 1); arch.position.set(ax, 1.45, 0);
    group.add(arch);
  });
  [-4.2, 0.0, 4.2].forEach((rz) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(21.4, 0.24, 0.30), darkOakMat);
    beam.position.set(0, 4.46, rz); group.add(beam);
  });

  // Back-wall stone stair landing connecting visually up toward 1F
  for (let i = 0; i < 6; i++) {
    const st = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.28 * (i + 1), 0.38), stoneTrimMat);
    st.position.set(-9.4, 0.14 * (i + 1), -3.2 - i * 0.42);
    group.add(st);
  }

  // Hanging wrought-iron cellar lanterns + zone lights
  const kitchenLight = new THREE.PointLight(0xffa458, 4.2, 15, 1.15); kitchenLight.position.set(-5.8, 3.6, -1.2);
  const hearthGlow = new THREE.PointLight(0xff6b22, 3.6, 8, 1.25); hearthGlow.position.set(-8.2, 1.5, -3.6);
  const wineLight = new THREE.PointLight(0xffbe68, 3.8, 14, 1.15); wineLight.position.set(1.8, 3.5, -1.2);
  const cheeseLight = new THREE.PointLight(0xfff0cc, 3.8, 14, 1.15); cheeseLight.position.set(7.6, 3.5, -1.0);
  group.add(kitchenLight, hearthGlow, wineLight, cheeseLight);

  [[-5.8, -1.2], [1.8, -1.2], [7.6, -1.0]].forEach(([lx, lz]) => {
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.95, 8), ironMat); chain.position.set(lx, 4.1, lz);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.032, 8, 20), ironMat); ring.rotation.x = Math.PI / 2; ring.position.set(lx, 3.62, lz);
    group.add(chain, ring);
    for (let c = 0; c < 4; c++) {
      const a = (c / 4) * Math.PI * 2;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe49c }));
      bulb.position.set(lx + Math.cos(a) * 0.46, 3.72, lz + Math.sin(a) * 0.46); group.add(bulb);
    }
  });

  // =========================================================================
  // 2. ZONE 1 — CULINARY STEAK & DESSERT KITCHEN (`x = -9.5..-2.0`)
  // =========================================================================
  const hearthGroup = new THREE.Group(); hearthGroup.position.set(-7.6, 0, -4.4);
  const hBase = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.92, 1.75), stoneMat); hBase.position.y = 0.46;
  const hTrim = new THREE.Mesh(new THREE.BoxGeometry(3.92, 0.10, 1.88), stoneTrimMat); hTrim.position.y = 0.95;
  const hBack = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.85, 0.36), stoneMat); hBack.position.set(0, 1.9, -0.72);
  const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 1.75, 1.45, 4), copperMat);
  hood.rotation.y = Math.PI / 4; hood.scale.set(1.38, 1, 0.72); hood.position.set(0, 3.35, -0.05);
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.0, 0.65), copperMat); chimney.position.set(0, 4.15, -0.15);

  // Glowing charcoal bed + iron grill grate
  const coalBed = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.16, 0.95), new THREE.MeshStandardMaterial({ color: 0x1c1412, emissive: 0xff4c12, emissiveIntensity: 0.72, roughness: 0.95 }));
  coalBed.position.set(0, 1.02, 0.08);
  const coals = [];
  for (let i = 0; i < 16; i++) {
    const emb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.08 + (i % 3) * 0.025, 0), new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xff9830 : 0xff4a10 }));
    emb.position.set(-0.95 + (i % 8) * 0.27, 1.12, -0.22 + Math.floor(i / 8) * 0.44);
    coals.push(emb); hearthGroup.add(emb);
  }
  for (let g = 0; g < 11; g++) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.98, 6), ironMat);
    bar.rotation.x = Math.PI / 2; bar.position.set(-1.0 + g * 0.20, 1.18, 0.08); hearthGroup.add(bar);
  }

  // Heavy cast-iron skillet holding organic sculpted Ribeye Steak
  const skillet = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.42, 0.10, 24), ironMat);
  skillet.position.set(0, 1.24, 0.10);
  const skHandle = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.04, 0.56), ironMat); skHandle.position.set(0, 1.26, 0.64);
  const steakShape = new THREE.Shape();
  steakShape.moveTo(-0.26, -0.14);
  steakShape.bezierCurveTo(-0.34, 0.12, -0.14, 0.24, 0.08, 0.18);
  steakShape.bezierCurveTo(0.28, 0.16, 0.34, -0.02, 0.22, -0.18);
  steakShape.bezierCurveTo(0.08, -0.28, -0.16, -0.26, -0.26, -0.14);
  const steakGeo = new THREE.ExtrudeGeometry(steakShape, { depth: 0.095, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.018, bevelSegments: 2 });
  steakGeo.rotateX(-Math.PI / 2);
  const steakMat = new THREE.MeshStandardMaterial({ map: createSteakMaps(0), roughness: 0.44 });
  const steakMesh = new THREE.Mesh(steakGeo, steakMat); steakMesh.position.set(0, 1.29, 0.10);
  const butterPat = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.072, 0.032, 12), new THREE.MeshStandardMaterial({ color: 0xffe484, roughness: 0.25 }));
  butterPat.position.set(0.02, 1.41, 0.09); butterPat.visible = false;
  const rosemary = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 6), new THREE.MeshStandardMaterial({ color: 0x3b6a38, roughness: 0.72 }));
  rosemary.rotation.set(0.2, 0.4, Math.PI / 2); rosemary.position.set(-0.08, 1.405, 0.14); rosemary.visible = false;

  // Soft rising steam sprites
  const steamCount = 24;
  const steamArr = new Float32Array(steamCount * 3);
  const steamGeo = new THREE.BufferGeometry(); steamGeo.setAttribute('position', new THREE.BufferAttribute(steamArr, 3));
  const steamPts = new THREE.Points(steamGeo, new THREE.PointsMaterial({ map: glowDotTex, color: 0xfff4e8, size: 0.28, transparent: true, opacity: 0.45, depthWrite: false }));
  steamPts.position.set(0, 1.42, 0.10);

  hearthGroup.add(hBase, hTrim, hBack, hood, chimney, coalBed, skillet, skHandle, steakMesh, butterPat, rosemary, steamPts);
  tagInteractive(hearthGroup, { type: 'basementSteak', message: '🔥 已翻转铸铁锅中的雪花肉眼牛排！' });
  group.add(hearthGroup);

  // Hanging Copper Pot Rack above prep area
  const rackBar = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 3.2, 10), ironMat);
  rackBar.rotation.z = Math.PI / 2; rackBar.position.set(-4.8, 3.25, -1.6); group.add(rackBar);
  [-6.2, -3.4].forEach((rx) => {
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.35, 8), ironMat);
    rod.position.set(rx, 3.92, -1.6); group.add(rod);
  });
  for (let p = 0; p < 5; p++) {
    const px = -6.0 + p * 0.60;
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18 + (p % 2) * 0.05, 0.17 + (p % 2) * 0.04, p % 2 === 0 ? 0.18 : 0.08, 18), copperMat);
    pot.rotation.x = Math.PI / 2; pot.position.set(px, 2.86, -1.6);
    const hnd = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.34, 0.02), ironMat); hnd.position.set(px, 3.12, -1.6);
    group.add(pot, hnd);
  }

  // Basement Marble Prep & Patisserie Island (`x = -4.8, z = +1.0`)
  const islandGroup = new THREE.Group(); islandGroup.position.set(-4.8, 0, 1.0);
  const islBase = new THREE.Mesh(createRoundedBoxGeo(3.6, 0.88, 1.55, 0.03, 2), darkOakMat); islBase.position.y = 0.44;
  const islTop = new THREE.Mesh(createRoundedBoxGeo(3.76, 0.10, 1.72, 0.03, 2), marbleTopMat); islTop.position.y = 0.94;
  const islRail = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 3.4, 8), goldMat); islRail.rotation.z = Math.PI / 2; islRail.position.set(0, 0.72, 0.84);

  // Plated Medium-Rare Sliced Steak (shown at stage === 3!)
  const platedSteak = new THREE.Group(); platedSteak.position.set(-1.12, 1.00, 0.0);
  const sPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.30, 0.035, 28), ivoryMat); sPlate.position.y = 0.018;
  const sRim = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.012, 8, 28), goldMat); sRim.rotation.x = Math.PI / 2; sRim.position.y = 0.034;
  const jus = new THREE.Mesh(new THREE.CircleGeometry(0.24, 20), new THREE.MeshPhysicalMaterial({ color: 0x3b120e, roughness: 0.12, clearcoat: 0.95 }));
  jus.rotation.x = -Math.PI / 2; jus.position.y = 0.039;
  const sliceMat = new THREE.MeshStandardMaterial({ color: 0xd95e6c, map: createSteakMaps(3), roughness: 0.38 });
  const crustEdgeMat = new THREE.MeshStandardMaterial({ color: 0x562b16, roughness: 0.62 });
  for (let sl = 0; sl < 5; sl++) {
    const piece = new THREE.Mesh(createRoundedBoxGeo(0.082, 0.048, 0.26, 0.01, 1), [crustEdgeMat, crustEdgeMat, sliceMat, crustEdgeMat, sliceMat, crustEdgeMat]);
    piece.position.set(-0.18 + sl * 0.092, 0.072, -0.02); piece.rotation.set(0.32, 0.14, 0.08);
    platedSteak.add(piece);
  }
  for (let a = 0; a < 3; a++) {
    const asp = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.34, 8), new THREE.MeshStandardMaterial({ color: 0x4b8a3a, roughness: 0.65 }));
    asp.rotation.z = Math.PI / 2; asp.position.set(0.02, 0.056, 0.16 + a * 0.042);
    platedSteak.add(asp);
  }
  platedSteak.add(sPlate, sRim, jus);
  platedSteak.visible = false;

  // Copper mixing bowl & rolling pin
  const mixBowl = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 12, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), copperMat);
  mixBowl.material = copperMat.clone(); mixBowl.material.side = THREE.DoubleSide;
  mixBowl.position.set(1.38, 1.18, -0.35);
  const bsDessertHolder = new THREE.Group();
  islandGroup.add(islBase, islTop, islRail, platedSteak, mixBowl, bsDessertHolder);
  tagInteractive(islandGroup, { type: 'basementDessert', message: '🍮 已在地下甜品台现做一份新鲜烘焙甜品！' });
  group.add(islandGroup);

  const cBump = createCreamMicroBumpMap();
  const rosGeo = createStarTipSpiralGeometry({ turns: 1.8, flutes: 8, baseR: 0.036, height: 0.042, tubeR: 0.014, tipCurl: 0.008, pathSegs: 28, radialSegs: 12 });
  function buildBasementDessertMesh(kind) {
    const dg = new THREE.Group();
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.026, 24), ivoryMat); plate.position.y = 0.013;
    const pr = new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.01, 8, 24), goldMat); pr.rotation.x = Math.PI / 2; pr.position.y = 0.026;
    dg.add(plate, pr);
    if (kind === 0) {
      // Crème Brûlée
      const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.09, 22), ivoryMat); dish.position.y = 0.068;
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.148, 0.016, 22), new THREE.MeshPhysicalMaterial({ color: 0xc26e1a, roughness: 0.12, clearcoat: 1.0 }));
      top.position.y = 0.115;
      const ros = new THREE.Mesh(rosGeo, new THREE.MeshPhysicalMaterial({ color: 0xfffaf2, bumpMap: cBump, bumpScale: 0.008, roughness: 0.28 }));
      ros.position.set(0.05, 0.122, 0.03);
      const sb = buildRealStrawberryMesh(0.42); sb.position.set(-0.04, 0.132, -0.02);
      dg.add(dish, top, ros, sb);
    } else if (kind === 1) {
      // Molten Chocolate Lava Cake
      const cake = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.135, 0.125, 22), new THREE.MeshStandardMaterial({ color: 0x3b2218, roughness: 0.85 }));
      cake.position.y = 0.088;
      const lava = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 10), new THREE.MeshPhysicalMaterial({ color: 0x240f08, roughness: 0.10, clearcoat: 1.0 }));
      lava.scale.set(1.0, 0.25, 1.0); lava.position.set(0.04, 0.148, 0.04);
      const flow = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.09, 0.016, 16), lava.material); flow.position.set(0.12, 0.036, 0.06);
      const scoop = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 12), new THREE.MeshStandardMaterial({ color: 0xfff5e0, roughness: 0.42 }));
      scoop.position.set(-0.10, 0.082, 0.08);
      const sb = buildRealStrawberryMesh(0.38); sb.position.set(0, 0.162, 0);
      dg.add(cake, lava, flow, scoop, sb);
    } else {
      // Rose Berry Soufflé
      const ram = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.13, 0.10, 22), copperMat); ram.position.y = 0.072;
      const rise = new THREE.Mesh(new THREE.CylinderGeometry(0.132, 0.138, 0.125, 22), new THREE.MeshStandardMaterial({ color: 0xdfa65c, roughness: 0.78 }));
      rise.position.y = 0.155;
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.132, 18, 10), new THREE.MeshStandardMaterial({ color: 0xe6b672, roughness: 0.80 }));
      cap.scale.y = 0.35; cap.position.y = 0.212;
      const rose = buildRealRoseMesh(0.42); rose.position.set(0, 0.245, 0);
      dg.add(ram, rise, cap, rose);
    }
    dg.scale.setScalar(1.18);
    return dg;
  }

  let bsDessertCount = 0;
  function addBasementDessert() {
    const slotX = [-0.28, 0.34, 0.92][bsDessertCount % 3];
    const kind = bsDessertCount % 3;
    if (bsDessertCount >= 3) {
      const idx = bsDessertCount % 3;
      if (bsDessertHolder.children[idx]) bsDessertHolder.remove(bsDessertHolder.children[idx]);
    }
    const mesh = buildBasementDessertMesh(kind);
    mesh.position.set(slotX, 1.00, 0.12);
    bsDessertHolder.add(mesh);
    bsDessertCount++;
    return ['焦糖布蕾 Crème Brûlée', '熔岩巧克力蛋糕 Lava Cake', '玫瑰莓果舒芙蕾 Soufflé'][kind];
  }
  addBasementDessert();

  // =========================================================================
  // 3. ZONE 2 — ROYAL WINE CELLAR (`x = -1.2..+4.8`)
  // =========================================================================
  const wineGroup = new THREE.Group(); wineGroup.position.set(1.8, 0, 0);
  // Floor-to-ceiling walnut bottle lattice rack at back wall
  const rackBack = new THREE.Mesh(new THREE.BoxGeometry(5.6, 3.8, 0.18), darkOakMat); rackBack.position.set(0, 1.9, -6.78);
  wineGroup.add(rackBack);
  for (let sh = 0; sh < 5; sh++) {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.08, 0.62), warmOakMat);
    plank.position.set(0, 0.68 + sh * 0.68, -6.48); wineGroup.add(plank);
  }
  const emeraldGlass = new THREE.MeshPhysicalMaterial({ color: 0x164428, roughness: 0.08, clearcoat: 1.0, metalness: 0.1 });
  const amberGlass = new THREE.MeshPhysicalMaterial({ color: 0x623a12, roughness: 0.08, clearcoat: 1.0, metalness: 0.1 });
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 10; col++) {
      const bx = -2.35 + col * 0.52;
      const by = 0.80 + row * 0.68;
      const bMat = (row + col) % 3 === 0 ? amberGlass : emeraldGlass;
      const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.34, 10), bMat);
      bot.rotation.x = Math.PI / 2; bot.position.set(bx, by, -6.44);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.055, 0.14, 8), bMat);
      neck.rotation.x = Math.PI / 2; neck.position.set(bx, by, -6.22);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.05, 8), col % 2 === 0 ? goldMat : new THREE.MeshStandardMaterial({ color: 0x8a1828, roughness: 0.45 }));
      cap.rotation.x = Math.PI / 2; cap.position.set(bx, by, -6.14);
      wineGroup.add(bot, neck, cap);
    }
  }

  // Stacked French Oak Barrels on timber cradles
  const barrelProf = [
    new THREE.Vector2(0.0, -0.55), new THREE.Vector2(0.36, -0.55),
    new THREE.Vector2(0.45, -0.25), new THREE.Vector2(0.48, 0.0),
    new THREE.Vector2(0.45, 0.25), new THREE.Vector2(0.36, 0.55), new THREE.Vector2(0.0, 0.55)
  ];
  const barrelGeo = new THREE.LatheGeometry(barrelProf, 22);
  barrelGeo.rotateX(Math.PI / 2);
  [[-1.65, 0.60], [-0.55, 0.60], [0.55, 0.60], [1.65, 0.60], [-1.10, 1.50], [0.0, 1.50], [1.10, 1.50]].forEach(([bx, by]) => {
    const br = new THREE.Mesh(barrelGeo, barrelMat); br.position.set(bx, by, -4.9);
    [-0.42, -0.18, 0.18, 0.42].forEach((hz) => {
      const hr = Math.abs(hz) > 0.3 ? 0.415 : 0.468;
      const hoop = new THREE.Mesh(new THREE.TorusGeometry(hr, 0.020, 6, 22), ironMat);
      hoop.position.set(bx, by, -4.9 + hz); wineGroup.add(hoop);
    });
    const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.16, 8), goldMat);
    tap.rotation.x = Math.PI / 2; tap.position.set(bx, by - 0.16, -4.30);
    wineGroup.add(br, tap);
  });

  // Oak Tasting Table + Crystal Decanter + 2 Dynamic Ruby Glasses
  const wTable = new THREE.Group(); wTable.position.set(0, 0, 1.2);
  const wTop = new THREE.Mesh(createRoundedBoxGeo(2.2, 0.12, 1.35, 0.03, 2), warmOakMat); wTop.position.y = 0.88;
  const wPed = new THREE.Mesh(barrelGeo, barrelMat); wPed.rotation.x = Math.PI / 2; wPed.scale.set(0.95, 0.72, 0.95); wPed.position.y = 0.44;
  const decGeo = new THREE.LatheGeometry([
    new THREE.Vector2(0, 0), new THREE.Vector2(0.16, 0), new THREE.Vector2(0.18, 0.08),
    new THREE.Vector2(0.055, 0.24), new THREE.Vector2(0.042, 0.36), new THREE.Vector2(0.072, 0.42)
  ], 22);
  const decanter = new THREE.Mesh(decGeo, crystalMat); decanter.position.set(0, 0.94, -0.05);
  const decWine = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.155, 0.11, 20), wineRubyMat); decWine.position.set(0, 1.00, -0.05);

  const glassFills = [];
  [-0.46, 0.46].forEach((gx) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.075, 0.014, 16), crystalMat); foot.position.set(gx, 0.95, 0.14);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.14, 8), crystalMat); stem.position.set(gx, 1.02, 0.14);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.045, 0.14, 16, 1, true), crystalMat); bowl.position.set(gx, 1.15, 0.14);
    const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.040, 0.095, 16), wineRubyMat); fill.position.set(gx, 1.12, 0.14); fill.scale.y = 0.22;
    glassFills.push(fill);
    wTable.add(foot, stem, bowl, fill);
  });
  wTable.add(wTop, wPed, decanter, decWine);
  tagInteractive(wTable, { type: 'basementWine', message: '🍷 已开启珍藏年份波尔多醒酒倒杯，香气馥郁！' });
  wineGroup.add(wTable);
  group.add(wineGroup);

  // =========================================================================
  // 4. ZONE 3 — ALPINE CHEESE CAVE (`x = +5.4..+10.2`)
  // =========================================================================
  const cheeseGroup = new THREE.Group(); cheeseGroup.position.set(7.6, 0, 0);
  const comteMat = new THREE.MeshStandardMaterial({ map: createCheeseRindMaps('comte'), roughness: 0.72 });
  const goudaMat = new THREE.MeshStandardMaterial({ map: createCheeseRindMaps('gouda'), roughness: 0.34 });
  const brieMat = new THREE.MeshStandardMaterial({ map: createCheeseRindMaps('brie'), roughness: 0.85 });
  const blueMat = new THREE.MeshStandardMaterial({ map: createCheeseRindMaps('blue'), roughness: 0.82 });
  const pasteMat = new THREE.MeshStandardMaterial({ color: 0xf7e19c, roughness: 0.56 });

  // Stone-arched maturation cedar racks along east & north walls
  for (let sh = 0; sh < 4; sh++) {
    const sy = 0.78 + sh * 0.78;
    const plankE = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.07, 8.2), warmOakMat); plankE.position.set(2.45, sy, -1.0); cheeseGroup.add(plankE);
    const plankN = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.07, 0.86), warmOakMat); plankN.position.set(0.2, sy, -6.2); cheeseGroup.add(plankN);
    for (let i = 0; i < 5; i++) {
      const mat = [comteMat, goudaMat, brieMat, blueMat][(sh + i) % 4];
      const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, mat === brieMat ? 0.14 : 0.24, 20), mat);
      wh.position.set(2.42, sy + 0.15, -3.6 + i * 1.42); cheeseGroup.add(wh);
    }
    for (let i = 0; i < 4; i++) {
      const mat = [comteMat, blueMat, goudaMat, brieMat][(sh + i) % 4];
      const wx = -1.35 + i * 1.02;
      if (i === 0) {
        // Solid extruded notched cheese wheel (NO hollow gap!)
        const cwShape = new THREE.Shape();
        cwShape.moveTo(0, 0);
        cwShape.absarc(0, 0, 0.32, 0, Math.PI * 1.62, false);
        cwShape.lineTo(0, 0);
        const cwGeo = new THREE.ExtrudeGeometry(cwShape, { depth: 0.22, bevelEnabled: false });
        cwGeo.rotateX(-Math.PI / 2);
        const wh = new THREE.Mesh(cwGeo, [pasteMat, mat]);
        wh.position.set(wx, sy + 0.04, -6.18); cheeseGroup.add(wh);
      } else {
        const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 20), mat);
        wh.position.set(wx, sy + 0.15, -6.18); cheeseGroup.add(wh);
      }
    }
  }

  // Butcher-block Cheese Tasting Table + Swiss Wedge + Cut Slice + Grapes + Baguette + Honey
  const cTable = new THREE.Group(); cTable.position.set(-0.2, 0, 1.2);
  const cTop = new THREE.Mesh(createRoundedBoxGeo(2.35, 0.14, 1.38, 0.03, 2), warmOakMat); cTop.position.y = 0.88;
  [[-0.95, -0.50], [0.95, -0.50], [-0.95, 0.50], [0.95, 0.50]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.84, 0.14), darkOakMat); leg.position.set(lx, 0.42, lz); cTable.add(leg);
  });
  const board = new THREE.Mesh(createRoundedBoxGeo(1.18, 0.045, 0.82, 0.02, 1), darkOakMat); board.position.set(-0.12, 0.975, 0.0);
  // Swiss Emmental cheese wedge w/ eye dimples
  const wShape = new THREE.Shape(); wShape.moveTo(0, 0); wShape.lineTo(0.46, -0.18); wShape.lineTo(0.46, 0.18); wShape.closePath();
  const wedgeGeo = new THREE.ExtrudeGeometry(wShape, { depth: 0.22, bevelEnabled: true, bevelThickness: 0.012, bevelSize: 0.012, bevelSegments: 2 });
  wedgeGeo.rotateX(-Math.PI / 2);
  const wedge = new THREE.Mesh(wedgeGeo, pasteMat); wedge.position.set(-0.56, 1.00, -0.08);
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0xdab254, roughness: 0.65 });
  [[-0.28, 1.12, -0.02], [-0.18, 1.07, 0.04], [-0.22, 1.18, -0.08]].forEach(([ex, ey, ez]) => {
    const hole = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), eyeMat); hole.position.set(ex, ey, ez); cTable.add(hole);
  });
  // Animated cut tasting slice
  const cutSlice = new THREE.Mesh(createRoundedBoxGeo(0.28, 0.055, 0.16, 0.01, 1), pasteMat);
  cutSlice.position.set(-0.08, 1.028, 0.22);
  // Grape clusters
  const grapeMatP = new THREE.MeshPhysicalMaterial({ color: 0x5c246e, roughness: 0.18, clearcoat: 0.8 });
  const grapeMatG = new THREE.MeshPhysicalMaterial({ color: 0x8cc248, roughness: 0.18, clearcoat: 0.8 });
  for (let i = 0; i < 12; i++) {
    const g1 = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 6), i % 3 === 0 ? grapeMatG : grapeMatP);
    g1.position.set(0.24 + (i % 4) * 0.065, 1.035 + Math.floor(i / 8) * 0.04, -0.18 + Math.floor((i % 8) / 4) * 0.068);
    cTable.add(g1);
  }
  // Sliced crusty baguette + honey jar + cheese cleaver
  for (let b = 0; b < 4; b++) {
    const slice = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.032, 14), new THREE.MeshStandardMaterial({ color: 0xdfb274, roughness: 0.86 }));
    slice.rotation.z = 1.25; slice.position.set(0.68 + b * 0.06, 1.04, 0.18); cTable.add(slice);
  }
  const honeyJar = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.16, 16), new THREE.MeshPhysicalMaterial({ color: 0xf4a622, roughness: 0.12, clearcoat: 1.0, transparent: true, opacity: 0.88 }));
  honeyJar.position.set(-0.76, 1.03, 0.34);
  const cleaverBlade = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.012, 0.10), new THREE.MeshStandardMaterial({ color: 0xd8dfe8, roughness: 0.22, metalness: 0.90 }));
  cleaverBlade.position.set(0.24, 1.005, 0.28); cleaverBlade.rotation.y = -0.35;
  const cleaverHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.022, 0.14, 8), darkOakMat);
  cleaverHandle.rotation.z = Math.PI / 2; cleaverHandle.rotation.y = -0.35; cleaverHandle.position.set(0.40, 1.01, 0.22);

  cTable.add(cTop, board, wedge, cutSlice, honeyJar, cleaverBlade, cleaverHandle);
  tagInteractive(cTable, { type: 'basementCheese', message: '🧀 已切下一片熟成高山埃曼塔奶酪，搭配蜂蜜与葡萄！' });
  cheeseGroup.add(cTable);
  group.add(cheeseGroup);

  // =========================================================================
  // 5. INTERACTIVE STATE & WEB AUDIO SIZZLE
  // =========================================================================
  let steakStage = 0;
  let wineTargetFill = 0.22, wineCurFill = 0.22;
  let cheeseCutT = 0;

  function playSizzle() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      const ctx = new AC();
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.45), ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.22));
      const src = ctx.createBufferSource(); src.buffer = buf;
      const flt = ctx.createBiquadFilter(); flt.type = 'highpass'; flt.frequency.value = 3200;
      const gn = ctx.createGain(); gn.gain.value = 0.08;
      src.connect(flt); flt.connect(gn); gn.connect(ctx.destination); src.start();
    } catch (_) {}
  }

  function advanceSteakStage() {
    steakStage = (steakStage + 1) % 4;
    steakMat.map = createSteakMaps(steakStage);
    steakMat.needsUpdate = true;
    butterPat.visible = steakStage >= 2;
    rosemary.visible = steakStage >= 1;
    platedSteak.visible = steakStage === 3;
    playSizzle();
    return ['🥩 生鲜雪花肉眼牛排已入铸铁锅！', '🔥 单面煎至焦香金黄，加入迷迭香提味！', '🧈 淋上融化香草黄油，形成美拉德炭烤格纹！', '🍽️ 五分熟牛排已切片装盘，配红酒汁与芦笋！'][steakStage];
  }

  function pourWine() {
    wineTargetFill = wineTargetFill >= 0.9 ? 0.25 : 0.95;
    return wineTargetFill > 0.5 ? '🍷 已为您斟满两杯醇厚红宝石波尔多！' : '🍷 已清空醒酒杯，准备品鉴下一款年份佳酿～';
  }

  function cutCheese() {
    cheeseCutT = cheeseCutT > 0.5 ? 0 : 1;
    return cheeseCutT > 0.5 ? '🧀 已切下新鲜熟成埃曼塔奶酪片！' : '🧀 已将奶酪片归位继续低温熟成～';
  }

  return {
    group,
    lights: [kitchenLight, hearthGlow, wineLight, cheeseLight],
    interactRoots: [hearthGroup, islandGroup, wTable, cTable],
    advanceSteakStage,
    addBasementDessert,
    pourWine,
    cutCheese,
    update(elapsed, stepDt) {
      coals.forEach((c, idx) => c.scale.setScalar(0.88 + Math.sin(elapsed * (6 + idx) + idx) * 0.16));
      hearthGlow.intensity = 3.2 + Math.sin(elapsed * 9) * 0.45;
      const sa = steamGeo.attributes.position.array;
      for (let i = 0; i < steamCount; i++) {
        const tau = (elapsed * 0.55 + i * 0.19) % 1.0;
        sa[i * 3] = Math.sin(elapsed * 1.4 + i) * 0.18;
        sa[i * 3 + 1] = tau * 1.35;
        sa[i * 3 + 2] = Math.cos(elapsed * 1.1 + i * 2) * 0.14;
      }
      steamGeo.attributes.position.needsUpdate = true;
      steamPts.material.opacity = steakStage === 0 ? 0.18 : 0.48;
      wineCurFill += (wineTargetFill - wineCurFill) * Math.min(1, stepDt * 3.5);
      glassFills.forEach((gf) => { gf.scale.y = wineCurFill; gf.position.y = 1.072 + wineCurFill * 0.048; });
      cutSlice.position.z = 0.16 + cheeseCutT * 0.16;
      cutSlice.rotation.y = cheeseCutT * 0.28;
    }
  };
}
