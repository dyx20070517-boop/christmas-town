import * as THREE from 'three';
import { createRoundedBoxGeo } from './models/proModelingKit.js?v=202612080135';
import { tagInteractive } from './models/helpers.js?v=202612170130';
import {
  MANOR_DESSERT_RECIPES,
  loadManorGardenState,
  spendForDessert,
  clearManorDesserts
} from './manorGardenState.js?v=202612210330';
import {
  createStudioPMREMEnvironment,
  createBrushedMetalMaps,
  createHammeredMetalMaps,
  createSpongeSideCrumbMaps,
  createChouxCrustMaps,
  createStarTipSpiralGeometry,
  createCuppedPetalGeometry,
  createCreamMicroBumpMap,
  buildRealStrawberryMesh,
  buildRealRoseMesh,
  buildRealMacaronMesh
} from './artisanFoodCraft.js?v=202612211300';

// =========================================================================
// PROCEDURAL PALACE TEXTURES
// =========================================================================
function createMarbleParquetTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f8f2ee';
  ctx.fillRect(0, 0, 512, 512);
  const sz = 128;
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? '#faf5f2' : '#ecd9e0';
      ctx.fillRect(x * sz, y * sz, sz, sz);
      ctx.strokeStyle = 'rgba(206, 168, 92, 0.34)';
      ctx.lineWidth = 3;
      ctx.strokeRect(x * sz + 2, y * sz + 2, sz - 4, sz - 4);
    }
  }
  for (let i = 0; i < 20; i++) {
    ctx.strokeStyle = `rgba(176, 152, 162, ${0.12 + (i % 3) * 0.04})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    let vx = (i * 51) % 512;
    ctx.moveTo(vx, 0);
    for (let s = 1; s <= 10; s++) {
      vx += Math.sin(s + i) * 20;
      ctx.lineTo(vx, s * 52);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 4);
  return tex;
}

function createDanceMedallionTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#faf3ee';
  ctx.fillRect(0, 0, 512, 512);
  const cx = 256, cy = 256;
  ctx.beginPath(); ctx.arc(cx, cy, 248, 0, Math.PI * 2);
  ctx.fillStyle = '#f5dce6'; ctx.fill();
  ctx.lineWidth = 12; ctx.strokeStyle = '#d4a64a'; ctx.stroke();

  ctx.beginPath(); ctx.arc(cx, cy, 212, 0, Math.PI * 2);
  ctx.fillStyle = '#fcf7f3'; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = '#c89b44'; ctx.stroke();

  // 12-point golden royal starburst compass rose
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const rOut = i % 2 === 0 ? 196 : 138;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a - 0.14) * 46, cy + Math.sin(a - 0.14) * 46);
    ctx.lineTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
    ctx.lineTo(cx + Math.cos(a + 0.14) * 46, cy + Math.sin(a + 0.14) * 46);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? '#e2bb63' : '#cf9cc0';
    ctx.fill();
  }
  ctx.beginPath(); ctx.arc(cx, cy, 38, 0, Math.PI * 2);
  ctx.fillStyle = '#fff9f2'; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = '#d4a64a'; ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBoiserieWallTexture(baseHex = '#f5e8ea', trimHex = '#dfb966') {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2; i++) {
    const px = 22 + i * 246;
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(px, 24, 218, 300);
    ctx.strokeStyle = trimHex; ctx.lineWidth = 8;
    ctx.strokeRect(px, 24, 218, 300);
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 3;
    ctx.strokeRect(px + 14, 38, 190, 272);
    // Cameo oval ornament
    ctx.beginPath();
    ctx.ellipse(px + 109, 172, 42, 58, 0, 0, Math.PI * 2);
    ctx.strokeStyle = trimHex; ctx.lineWidth = 4; ctx.stroke();
    // Lower dado panel
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.fillRect(px, 354, 218, 134);
    ctx.strokeStyle = trimHex; ctx.lineWidth = 6;
    ctx.strokeRect(px, 354, 218, 134);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

function createFrescoCeilingTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(256, 256, 40, 256, 256, 300);
  g.addColorStop(0, '#fff4df');
  g.addColorStop(0.55, '#d9d2f2');
  g.addColorStop(1, '#e8cfe2');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = '#d4a64a'; ctx.lineWidth = 14;
  ctx.strokeRect(18, 18, 476, 476);
  ctx.beginPath(); ctx.arc(256, 256, 178, 0, Math.PI * 2);
  ctx.lineWidth = 10; ctx.stroke();
  ctx.fillStyle = 'rgba(255, 250, 240, 0.55)';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(256 + Math.cos(a) * 110, 256 + Math.sin(a) * 110, 34, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStainedRoseWindowTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#24183a'; ctx.fillRect(0, 0, 512, 512);
  const cx = 256, cy = 256;
  const g = ctx.createRadialGradient(cx, cy, 12, cx, cy, 246);
  g.addColorStop(0, '#fff6cc');
  g.addColorStop(0.28, '#ffbad8');
  g.addColorStop(0.58, '#c08ae8');
  g.addColorStop(0.84, '#6aa6f0');
  g.addColorStop(1, '#312054');
  ctx.beginPath(); ctx.arc(cx, cy, 242, 0, Math.PI * 2);
  ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 12; ctx.strokeStyle = '#e5be64'; ctx.stroke();

  // Golden radial petals & stained-glass lead tracery
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a) * 240, cy + Math.sin(a) * 240);
    ctx.lineWidth = 6; ctx.strokeStyle = '#e5be64'; ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a + 0.26) * 155, cy + Math.sin(a + 0.26) * 155, 32, 0, Math.PI * 2);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,220,240,0.65)' : 'rgba(195,228,255,0.62)';
    ctx.fill(); ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(cx, cy, 62, 0, Math.PI * 2);
  ctx.fillStyle = '#fff3be'; ctx.fill();
  ctx.lineWidth = 8; ctx.strokeStyle = '#e5be64'; ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSnowWindowTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#1e2c54');
  g.addColorStop(0.55, '#5b6ba0');
  g.addColorStop(1, '#d8c5dc');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 512);
  ctx.fillStyle = 'rgba(255,250,240,0.75)';
  for (let i = 0; i < 42; i++) {
    ctx.beginPath();
    ctx.arc((i * 53) % 256, (i * 89) % 480, 1.5 + (i % 3), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#f8f0df'; ctx.lineWidth = 10;
  ctx.strokeRect(5, 5, 246, 502);
  ctx.beginPath();
  ctx.moveTo(128, 0); ctx.lineTo(128, 512);
  ctx.moveTo(0, 170); ctx.lineTo(256, 170);
  ctx.moveTo(0, 340); ctx.lineTo(256, 340);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPrincessRunnerTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#c580b0';
  ctx.fillRect(0, 0, 256, 512);
  ctx.strokeStyle = '#f0cc6c'; ctx.lineWidth = 14;
  ctx.strokeRect(10, 0, 236, 512);
  ctx.strokeStyle = 'rgba(255,238,182,0.58)'; ctx.lineWidth = 3;
  ctx.strokeRect(28, 0, 200, 512);
  ctx.fillStyle = 'rgba(255,238,176,0.68)';
  for (let y = 40; y < 512; y += 84) {
    for (let x = 68; x <= 188; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, y - 16);
      ctx.quadraticCurveTo(x + 12, y - 4, x, y + 16);
      ctx.quadraticCurveTo(x - 12, y - 4, x, y - 16);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x - 12, y + 2, 5, 0, Math.PI * 2);
      ctx.arc(x + 12, y + 2, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

function createPastelRugTexture(bgHex = '#f5dce6', ringHex = '#d4a64a') {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgHex; ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = ringHex; ctx.lineWidth = 16;
  ctx.beginPath(); ctx.ellipse(256, 256, 224, 180, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.ellipse(256, 256, 186, 144, 0, 0, Math.PI * 2); ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPoolMosaicTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 256;
  const ctx = c.getContext('2d');
  const s = 32;
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const cols = ['#45c6e0', '#60d6eb', '#35b4d2', '#7de0f2'];
      ctx.fillStyle = cols[(x * 3 + y * 5) % cols.length];
      ctx.fillRect(x * s, y * s, s, s);
      ctx.strokeStyle = 'rgba(255,255,255,0.42)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x * s, y * s, s, s);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 3);
  return tex;
}

function makePose(posArr, targetArr) {
  const pos = new THREE.Vector3(posArr[0], posArr[1], posArr[2]);
  const dx = targetArr[0] - pos.x;
  const dy = targetArr[1] - pos.y;
  const dz = targetArr[2] - pos.z;
  const horiz = Math.max(0.001, Math.hypot(dx, dz));
  return {
    pos,
    yaw: Math.atan2(-dx, -dz),
    pitch: Math.atan2(dy, horiz)
  };
}

// =========================================================================
// MAIN GRAND TWO-STORY PALACE FACTORY
// =========================================================================
export function createManorInterior({ clientToNdc, onPlayChime, onShowToast, onOpenDecorator, onGoToGarden } = {}) {
  const overlay = document.getElementById('manor-overlay');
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

  const viewBtns = Array.from(document.querySelectorAll('.mn-view-btn'));
  const btnPatisserie = document.getElementById('btn-mn-patisserie');
  const btnWalkStairs = document.getElementById('btn-mn-walk-stairs');
  const btnLights = document.getElementById('btn-mn-lights');
  const btnDecorate = document.getElementById('btn-mn-decorate');
  const btnClose = document.getElementById('btn-mn-close');

  const dessertPanel = document.getElementById('mn-dessert-panel');
  const btnDsClose = document.getElementById('btn-mn-ds-close');
  const dsInvEl = document.getElementById('mn-ds-inventory');
  const dsRecipeList = document.getElementById('mn-ds-recipes');
  const dsCraftArea = document.getElementById('mn-ds-craft');
  const dsCraftTitle = document.getElementById('mn-ds-craft-title');
  const dsCraftBar = document.getElementById('mn-ds-craft-bar');
  const btnDsCraftStep = document.getElementById('btn-mn-ds-step');
  const btnDsGarden = document.getElementById('btn-mn-ds-garden');
  const btnDsClear = document.getElementById('btn-mn-ds-clear');

  // Scene & Enchanted Fairytale Lighting
  const mnScene = new THREE.Scene();
  mnScene.background = new THREE.Color(0x1f1932);
  mnScene.fog = new THREE.FogExp2(0x281e36, 0.0085);

  const mnCamera = new THREE.PerspectiveCamera(48, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 80);

  const hemiLight = new THREE.HemisphereLight(0xfff4fb, 0x6e546e, 1.08);
  const keyWindowLight = new THREE.DirectionalLight(0xefefff, 1.15);
  keyWindowLight.position.set(-10, 9, 6);
  const centerChandLight = new THREE.PointLight(0xffe5b4, 4.8, 22, 1.15);
  centerChandLight.position.set(0, 6.2, 1.5);
  const teaLight = new THREE.PointLight(0xfff1dc, 3.2, 10, 1.2);
  teaLight.position.set(-7.0, 3.1, 1.2);
  const stairRoseLight = new THREE.PointLight(0xffcbe8, 3.4, 14, 1.2);
  stairRoseLight.position.set(0, 4.8, -6.2);
  const hearthLight = new THREE.PointLight(0xff943c, 3.6, 12, 1.3);
  hearthLight.position.set(9.4, 1.6, -2.4);
  const masterLight = new THREE.PointLight(0xffd6ea, 3.2, 12, 1.25);
  masterLight.position.set(-8.0, 7.6, 0.4);
  const guestLight = new THREE.PointLight(0xe4d4ff, 3.0, 12, 1.25);
  guestLight.position.set(8.0, 7.6, 0.4);
  const poolGlowLight = new THREE.PointLight(0x52e8ff, 3.8, 12, 1.2);
  poolGlowLight.position.set(2.4, 5.2, 11.6);
  mnScene.add(hemiLight, keyWindowLight, centerChandLight, teaLight, stairRoseLight, hearthLight, masterLight, guestLight, poolGlowLight);

  // Shared Fairytale Materials
  const goldBrushed = createBrushedMetalMaps('#e5be64', 0.14);
  const hammeredSilver = createHammeredMetalMaps('#e2e6ee');
  let envReady = false;

  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xe6be62, map: goldBrushed.map, bumpMap: goldBrushed.bumpMap, bumpScale: 0.010,
    roughnessMap: goldBrushed.roughnessMap, roughness: 0.24, metalness: 0.88
  });
  const brassMat = goldMat;
  const silverSalverMat = new THREE.MeshStandardMaterial({
    color: 0xeaf0f6, map: hammeredSilver.map, bumpMap: hammeredSilver.bumpMap, bumpScale: 0.016,
    roughness: 0.22, metalness: 0.92
  });
  const ivoryMat = new THREE.MeshPhysicalMaterial({ color: 0xfffaf6, roughness: 0.34, clearcoat: 0.24 });
  const marbleFloorMat = new THREE.MeshPhysicalMaterial({ map: createMarbleParquetTexture(), roughness: 0.20, clearcoat: 0.62, clearcoatRoughness: 0.16 });
  const whiteMarbleMat = new THREE.MeshPhysicalMaterial({ color: 0xfbf7f2, roughness: 0.18, clearcoat: 0.48 });
  const boiserieLowerMat = new THREE.MeshStandardMaterial({ map: createBoiserieWallTexture('#f7ebee', '#ddb868'), roughness: 0.58 });
  const boiserieUpperMat = new THREE.MeshStandardMaterial({ map: createBoiserieWallTexture('#ecd7e2', '#e2be6c'), roughness: 0.60 });
  const roseVelvetMat = new THREE.MeshStandardMaterial({ color: 0x9c3262, roughness: 0.62 });
  const blushVelvetMat = new THREE.MeshStandardMaterial({ color: 0xf2b2c8, roughness: 0.58 });
  const lilacVelvetMat = new THREE.MeshStandardMaterial({ color: 0xc2a2dc, roughness: 0.58 });
  const crimsonCarpetMat = new THREE.MeshStandardMaterial({ color: 0xa2284e, roughness: 0.88 });
  const crystalMat = new THREE.MeshPhysicalMaterial({ color: 0xf2f9ff, transparent: true, opacity: 0.72, roughness: 0.04, clearcoat: 1.0, metalness: 0.08 });
  const princessRunnerMat = new THREE.MeshPhysicalMaterial({ map: createPrincessRunnerTexture(), roughness: 0.45, clearcoat: 0.18 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x26212c, roughness: 0.48, metalness: 0.68 });
  const mintLeafMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.65 });
  const rosePinkMat = new THREE.MeshStandardMaterial({ color: 0xf48fb1, roughness: 0.42 });

  function buildMiniRoyalTiara(scale = 1.0, jewelHex = 0xc052d4) {
    const t = new THREE.Group();
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.011, 10, 28), goldMat);
    band.rotation.x = Math.PI / 2; t.add(band);
    const jMat = new THREE.MeshPhysicalMaterial({ color: jewelHex, emissive: jewelHex, emissiveIntensity: 0.35, roughness: 0.06, clearcoat: 1.0 });
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 1.4 - Math.PI * 0.7;
      const h = i === 2 ? 0.095 : (i === 1 || i === 3 ? 0.068 : 0.048);
      const prong = new THREE.Mesh(new THREE.ConeGeometry(0.016, h, 8), goldMat);
      prong.position.set(Math.sin(a) * 0.086, h * 0.5, Math.cos(a) * 0.086);
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(i === 2 ? 0.020 : 0.013, 0), jMat);
      orb.position.set(Math.sin(a) * 0.086, h + 0.008, Math.cos(a) * 0.086);
      t.add(prong, orb);
    }
    t.scale.setScalar(scale);
    return t;
  }

  function buildCrystalChandelier(scale = 1.0, tiers = 3) {
    const ch = new THREE.Group();
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.4, 10), goldMat);
    chain.position.y = -0.7; ch.add(chain);
    const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), crystalMat);
    finial.scale.y = 1.65; finial.position.y = -2.55; ch.add(finial);
    const configs = tiers === 3
      ? [{ r: 1.18, y: -2.25, n: 12 }, { r: 0.80, y: -1.78, n: 8 }, { r: 0.44, y: -1.36, n: 6 }]
      : [{ r: 0.82, y: -1.95, n: 8 }, { r: 0.48, y: -1.52, n: 6 }];
    configs.forEach((cfg, ti) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(cfg.r, 0.036 - ti * 0.006, 10, 32), goldMat);
      ring.rotation.x = Math.PI / 2; ring.position.y = cfg.y; ch.add(ring);
      for (let b = 0; b < cfg.n; b++) {
        const a = (b / cfg.n) * Math.PI * 2;
        const drop = new THREE.Mesh(new THREE.OctahedronGeometry(0.056, 0), crystalMat);
        drop.scale.y = 1.85; drop.position.set(Math.cos(a) * cfg.r, cfg.y - 0.14, Math.sin(a) * cfg.r); ch.add(drop);
        if (ti === 0) {
          const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.15, 8), ivoryMat);
          candle.position.set(Math.cos(a) * cfg.r, cfg.y + 0.10, Math.sin(a) * cfg.r);
          const fl = new THREE.Mesh(new THREE.SphereGeometry(0.044, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffe8a0 }));
          fl.position.set(Math.cos(a) * cfg.r, cfg.y + 0.21, Math.sin(a) * cfg.r);
          ch.add(candle, fl);
        }
      }
    });
    ch.scale.setScalar(scale);
    return ch;
  }

  function buildColumn(x, z, h = 9.5) {
    const col = new THREE.Group();
    col.position.set(x, 0, z);
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.34, 0.68), whiteMarbleMat); base.position.y = 0.17;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, h - 0.72, 18), whiteMarbleMat); shaft.position.y = h / 2;
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.38, 0.66), goldMat); cap.position.y = h - 0.19;
    col.add(base, shaft, cap);
    return col;
  }

  function buildBalustradeRun(x0, z0, x1, z1, yBase, count) {
    const bg = new THREE.Group();
    const dx = x1 - x0, dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    const ang = Math.atan2(dx, dz);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, len), ivoryMat);
    rail.position.set((x0 + x1) / 2, yBase + 0.92, (z0 + z1) / 2); rail.rotation.y = ang;
    const goldTop = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, len), goldMat);
    goldTop.position.set((x0 + x1) / 2, yBase + 0.98, (z0 + z1) / 2); goldTop.rotation.y = ang;
    const kick = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.10, len), ivoryMat);
    kick.position.set((x0 + x1) / 2, yBase + 0.05, (z0 + z1) / 2); kick.rotation.y = ang;
    bg.add(rail, goldTop, kick);
    for (let i = 0; i <= count; i++) {
      const t = i / Math.max(1, count);
      const bx = x0 + dx * t, bz = z0 + dz * t;
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.048, 0.86, 10), ivoryMat);
      b.position.set(bx, yBase + 0.48, bz); bg.add(b);
    }
    return bg;
  }

  // =========================================================================
  // 1. GRAND PALACE SHELL (`22m x 18m x 9.6m`) + WINDOWS + 3 CHANDELIERS
  // =========================================================================
  const floor1 = new THREE.Mesh(new THREE.PlaneGeometry(22.4, 18.4), marbleFloorMat);
  floor1.rotation.x = -Math.PI / 2;
  mnScene.add(floor1);

  // Back wall (`z = -9.0`), Side walls (`x = ±11.0`), Front wall w/ open 2F French Terrace Portal (`z = +9.0`)
  const backLower = new THREE.Mesh(new THREE.BoxGeometry(22.4, 4.65, 0.30), boiserieLowerMat); backLower.position.set(0, 2.325, -9.05);
  const backUpper = new THREE.Mesh(new THREE.BoxGeometry(22.4, 5.0, 0.30), boiserieUpperMat); backUpper.position.set(0, 7.15, -9.05);
  const leftLower = new THREE.Mesh(new THREE.BoxGeometry(0.30, 4.65, 18.4), boiserieLowerMat); leftLower.position.set(-11.05, 2.325, 0);
  const leftUpper = new THREE.Mesh(new THREE.BoxGeometry(0.30, 5.0, 18.4), boiserieUpperMat); leftUpper.position.set(-11.05, 7.15, 0);
  const rightLower = new THREE.Mesh(new THREE.BoxGeometry(0.30, 4.65, 18.4), boiserieLowerMat); rightLower.position.set(11.05, 2.325, 0);
  const rightUpper = new THREE.Mesh(new THREE.BoxGeometry(0.30, 5.0, 18.4), boiserieUpperMat); rightUpper.position.set(11.05, 7.15, 0);
  // Front wall lower (closed) + upper flanking terrace doorway (`x ∈ [-4.6, +4.6]` wide open!)
  const frontLower = new THREE.Mesh(new THREE.BoxGeometry(22.4, 4.65, 0.30), boiserieLowerMat); frontLower.position.set(0, 2.325, 9.05);
  const frontUpperL = new THREE.Mesh(new THREE.BoxGeometry(6.4, 5.0, 0.30), boiserieUpperMat); frontUpperL.position.set(-7.8, 7.15, 9.05);
  const frontUpperR = new THREE.Mesh(new THREE.BoxGeometry(6.4, 5.0, 0.30), boiserieUpperMat); frontUpperR.position.set(7.8, 7.15, 9.05);
  const frontHeader = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.95, 0.34), goldMat); frontHeader.position.set(0, 9.12, 9.05);
  // Open angled gilded French glass doors flanking the terrace portal (clear of plunge pool!)
  [-4.4, 4.4].forEach((dx, i) => {
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.9, 3.8, 0.08), crystalMat);
    door.position.set(dx + (i === 0 ? 0.52 : -0.52), 6.62, 8.95);
    door.rotation.y = i === 0 ? -1.32 : 1.32;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.14, 0.12), goldMat);
    frame.position.set(door.position.x, 8.50, door.position.z); frame.rotation.y = door.rotation.y;
    mnScene.add(door, frame);
  });

  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(22.4, 18.4), new THREE.MeshStandardMaterial({ map: createFrescoCeilingTexture(), roughness: 0.62 }));
  ceiling.rotation.x = Math.PI / 2; ceiling.position.y = 9.58;
  mnScene.add(backLower, backUpper, leftLower, leftUpper, rightLower, rightUpper, frontLower, frontUpperL, frontUpperR, frontHeader, ceiling);

  // Fluted Corinthian columns framing palace walls
  [-10.4, 10.4].forEach((cx) => {
    [-6.0, -1.8, 2.6, 6.8].forEach((cz) => mnScene.add(buildColumn(cx, cz, 9.55)));
  });

  // Arched Winter Windows & Rose-Amethyst Velvet Drapes
  const snowWinTex = createSnowWindowTexture();
  [-4.6, 1.0, 5.6].forEach((wz) => {
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 5.6), new THREE.MeshBasicMaterial({ map: snowWinTex }));
    pane.rotation.y = Math.PI / 2; pane.position.set(-10.86, 4.1, wz);
    const pelmet = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 2.8), goldMat); pelmet.position.set(-10.72, 7.05, wz);
    [-1.18, 1.18].forEach((dz) => {
      const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.28, 6.6, 12), roseVelvetMat);
      drape.position.set(-10.68, 3.6, wz + dz);
      const tie = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.032, 8, 18), goldMat);
      tie.rotation.x = Math.PI / 2; tie.position.set(-10.66, 2.35, wz + dz);
      mnScene.add(drape, tie);
    });
    mnScene.add(pane, pelmet);
  });

  // 3 Sparkling Crystal Chandeliers (Center 3-tier + Left Tea Salon + Right Music Wing)
  const chandCenter = buildCrystalChandelier(1.18, 3); chandCenter.position.set(0, 9.55, 1.6);
  const chandLeft = buildCrystalChandelier(0.76, 2); chandLeft.position.set(-7.0, 4.60, 1.2);
  const chandRight = buildCrystalChandelier(0.76, 2); chandRight.position.set(7.0, 4.60, 1.2);
  mnScene.add(chandCenter, chandLeft, chandRight);

  // Starlit Exterior Night Sky & Crescent Moon visible from 2F Terrace (`z > 10`)
  const starCount = 260;
  const starArr = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starArr[i * 3] = (Math.sin(i * 12.7) * 0.5) * 34;
    starArr[i * 3 + 1] = 5.5 + (Math.abs(Math.cos(i * 7.3)) * 16);
    starArr[i * 3 + 2] = 17.5 + (i % 7) * 1.6;
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(starArr, 3));
  mnScene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xfff5d4, size: 0.22, transparent: true, opacity: 0.9 })));
  const moonDisc = new THREE.Mesh(new THREE.CircleGeometry(1.45, 28), new THREE.MeshBasicMaterial({ color: 0xfff4d0, side: THREE.DoubleSide }));
  moonDisc.position.set(6.5, 12.8, 22.0);
  mnScene.add(moonDisc);

  // =========================================================================
  // 2. ICONIC CENTER T-SHAPED IMPERIAL DOUBLE STAIRCASE (`中轴 T 形双翼楼梯`)
  // =========================================================================
  const stairGroup = new THREE.Group();
  mnScene.add(stairGroup);

  // 2A. Lower Central Flight (`x ∈ [-1.45, +1.45], z = -2.2 -> -6.0, y = 0 -> 2.35`)
  const lowerSteps = 12;
  for (let i = 0; i < lowerSteps; i++) {
    const t = i / lowerSteps;
    const h = (i + 1) * (2.35 / lowerSteps);
    const sz = -2.2 - t * 3.8;
    const step = new THREE.Mesh(new THREE.BoxGeometry(2.9, h, 0.36), whiteMarbleMat);
    step.position.set(0, h / 2, sz);
    const carp = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.028, 0.38), crimsonCarpetMat);
    carp.position.set(0, h + 0.014, sz);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.76, 8), goldMat);
    rod.rotation.z = Math.PI / 2; rod.position.set(0, h + 0.016, sz + 0.16);
    stairGroup.add(step, carp, rod);
  }
  // Newel Posts with Glowing Crystal Orbs at foot of central stairs
  [-1.52, 1.52].forEach((nx) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.18, 0.28), whiteMarbleMat); post.position.set(nx, 0.59, -1.96);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.08, 0.34), goldMat); cap.position.set(nx, 1.20, -1.96);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), new THREE.MeshPhysicalMaterial({ color: 0xfff0d0, emissive: 0xffd284, emissiveIntensity: 0.45, clearcoat: 1.0, roughness: 0.08 }));
    orb.position.set(nx, 1.38, -1.96);
    stairGroup.add(post, cap, orb);
    // Sweeping gilded sloped handrails on central flight
    const curve = new THREE.LineCurve3(new THREE.Vector3(nx, 1.08, -2.0), new THREE.Vector3(nx, 3.38, -6.0));
    stairGroup.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.052, 10, false), goldMat));
    for (let b = 0; b <= 10; b++) {
      const bt = b / 10;
      const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.044, 0.90, 8), ivoryMat);
      bal.position.set(nx, 0.55 + bt * 2.35, -2.2 - bt * 3.7);
      stairGroup.add(bal);
    }
  });

  // 2B. Grand Mid-Landing (`x ∈ [-2.2, +2.2], z ∈ [-8.8, -6.0], y = 2.35`) + Stained-Glass Castle Rose Window!
  const landing = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.35, 2.8), whiteMarbleMat);
  landing.position.set(0, 1.175, -7.4);
  const landingCarpet = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.03, 1.65), crimsonCarpetMat);
  landingCarpet.position.set(0, 2.365, -7.4);
  const roseWin = new THREE.Mesh(
    new THREE.CircleGeometry(2.05, 36),
    new THREE.MeshBasicMaterial({ map: createStainedRoseWindowTexture() })
  );
  roseWin.position.set(0, 6.25, -8.84);
  const roseRim = new THREE.Mesh(new THREE.TorusGeometry(2.08, 0.11, 10, 40), goldMat);
  roseRim.position.set(0, 6.25, -8.82);
  stairGroup.add(landing, landingCarpet, roseWin, roseRim);
  stairGroup.add(buildColumn(-2.6, -8.4, 9.5), buildColumn(2.6, -8.4, 9.5));

  // 2C. Symmetrical Left & Right Upper T-Wings (`y = 2.35 -> 4.65`, `x = ±2.2 -> ±6.2`)
  [-1, 1].forEach((dir) => {
    const wingSteps = 11;
    for (let i = 0; i < wingSteps; i++) {
      const t = i / wingSteps;
      const h = 2.35 + (i + 1) * (2.30 / wingSteps);
      const sx = dir * (2.2 + t * 4.0);
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.24, 2.55), whiteMarbleMat);
      st.position.set(sx, h - 0.12, -7.4);
      const cp = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.028, 1.62), crimsonCarpetMat);
      cp.position.set(sx, h + 0.014, -7.4);
      stairGroup.add(st, cp);
    }
    const rCurve = new THREE.LineCurve3(new THREE.Vector3(dir * 2.15, 3.35, -6.12), new THREE.Vector3(dir * 6.2, 5.65, -6.12));
    stairGroup.add(new THREE.Mesh(new THREE.TubeGeometry(rCurve, 12, 0.052, 10, false), goldMat));
    for (let b = 0; b <= 9; b++) {
      const bt = b / 9;
      const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.044, 0.92, 8), ivoryMat);
      bal.position.set(dir * (2.2 + bt * 4.0), 2.85 + bt * 2.30, -6.12);
      stairGroup.add(bal);
    }
  });

  // =========================================================================
  // 3. 1F BALLROOM DANCE FLOOR, ANIMATED WALTZING COUPLES, PIANO & FIREPLACE
  // =========================================================================
  const medallion = new THREE.Mesh(
    new THREE.CircleGeometry(3.25, 48),
    new THREE.MeshPhysicalMaterial({ map: createDanceMedallionTexture(), roughness: 0.16, clearcoat: 0.72 })
  );
  medallion.rotation.x = -Math.PI / 2; medallion.position.set(0, 0.016, 1.8);
  mnScene.add(medallion);

  // Two Animated Waltzing Royal Couples (`gliding & twirling smoothly!`)
  function buildWaltzingCouple(gownHex, princeHex) {
    const couple = new THREE.Group();
    const princess = new THREE.Group(); princess.position.set(-0.24, 0, 0);
    const gownMat = new THREE.MeshPhysicalMaterial({ color: gownHex, roughness: 0.34, clearcoat: 0.25 });
    const skirt = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.02, 22), gownMat); skirt.position.y = 0.51;
    const bodice = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.38, 14), gownMat); bodice.position.y = 1.12;
    const pHead = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 12), new THREE.MeshStandardMaterial({ color: 0xfde2d2, roughness: 0.5 })); pHead.position.y = 1.46;
    const pHair = new THREE.Mesh(new THREE.SphereGeometry(0.142, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.58), new THREE.MeshStandardMaterial({ color: 0x6b3f24, roughness: 0.6 })); pHair.position.set(0, 1.49, -0.02);
    const tiara = buildMiniRoyalTiara(0.65, 0xffd264); tiara.position.set(0, 1.59, 0.02);
    princess.add(skirt, bodice, pHead, pHair, tiara);

    const prince = new THREE.Group(); prince.position.set(0.24, 0, 0);
    const coatMat = new THREE.MeshStandardMaterial({ color: princeHex, roughness: 0.52 });
    const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 0.85, 12), ivoryMat); legs.position.y = 0.425;
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.58, 14), coatMat); torso.position.y = 1.12;
    const sash = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.025, 6, 16), goldMat); sash.rotation.set(0.8, 0.4, 0.8); sash.position.y = 1.12;
    const hHead = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 12), new THREE.MeshStandardMaterial({ color: 0xf8d8c4, roughness: 0.5 })); hHead.position.y = 1.55;
    prince.add(legs, torso, sash, hHead);

    couple.add(princess, prince);
    return couple;
  }
  const waltzCouple1 = buildWaltzingCouple(0xf498b8, 0x2b3e72);
  const waltzCouple2 = buildWaltzingCouple(0x88bef2, 0x722248);
  mnScene.add(waltzCouple1, waltzCouple2);

  // Floating Ballroom Fairy Sparkles
  const fairyCount = 42;
  const fairyArr = new Float32Array(fairyCount * 3);
  const fairyGeo = new THREE.BufferGeometry();
  fairyGeo.setAttribute('position', new THREE.BufferAttribute(fairyArr, 3));
  const fairyPts = new THREE.Points(fairyGeo, new THREE.PointsMaterial({ color: 0xffe89c, size: 0.11, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, depthWrite: false }));
  mnScene.add(fairyPts);

  // Right Wing: White-and-Gold Baroque Grand Piano & Concert Harp
  const pianoGroup = new THREE.Group();
  pianoGroup.position.set(6.9, 0, 1.8); pianoGroup.rotation.y = -0.68;
  const pBody = new THREE.Mesh(createRoundedBoxGeo(1.75, 0.34, 1.48, 0.05, 2), ivoryMat); pBody.position.y = 0.86;
  const pTail = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.34, 24), ivoryMat); pTail.position.set(0.58, 0.86, -0.35);
  const pLid = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.04, 1.44), ivoryMat); pLid.position.set(0, 1.38, -0.22); pLid.rotation.x = -0.44;
  const pKeys = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.07, 0.24), new THREE.MeshStandardMaterial({ color: 0xfffaf4, roughness: 0.2 })); pKeys.position.set(-0.08, 0.80, 0.78);
  [[-0.72, 0.56], [0.72, 0.56], [0.58, -0.66]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.036, 0.72, 10), goldMat); leg.position.set(lx, 0.36, lz); pianoGroup.add(leg);
  });
  const pBench = new THREE.Mesh(createRoundedBoxGeo(0.92, 0.18, 0.42, 0.03, 2), roseVelvetMat); pBench.position.set(-0.08, 0.48, 1.32);
  pianoGroup.add(pBody, pTail, pLid, pKeys, pBench);
  mnScene.add(pianoGroup);

  // Gilded Concert Harp (`x = 8.4, z = -0.6`)
  const harpGroup = new THREE.Group(); harpGroup.position.set(8.6, 0, -0.4); harpGroup.rotation.y = -0.8;
  const hBase = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.18, 0.42), goldMat); hBase.position.y = 0.09;
  const hCol = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.062, 1.85, 12), goldMat); hCol.position.set(-0.24, 1.0, 0);
  const hBox = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.11, 1.65, 10), goldMat); hBox.position.set(0.18, 0.85, 0); hBox.rotation.z = 0.24;
  const hArch = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.04, 8, 18, Math.PI), goldMat); hArch.position.set(0.02, 1.72, 0);
  harpGroup.add(hBase, hCol, hBox, hArch);
  mnScene.add(harpGroup);

  // Grand White-Marble State Fireplace on Right Wall (`x = 10.55, z = -2.4`)
  const fireplaceGroup = new THREE.Group();
  fireplaceGroup.position.set(10.55, 0, -2.4); fireplaceGroup.rotation.y = -Math.PI / 2;
  const fHearth = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.16, 0.9), whiteMarbleMat); fHearth.position.set(0, 0.08, 0.2);
  const fMantel = new THREE.Mesh(new THREE.BoxGeometry(3.0, 2.05, 0.56), whiteMarbleMat); fMantel.position.y = 1.12;
  const fShelf = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.14, 0.72), goldMat); fShelf.position.set(0, 2.18, 0.08);
  const fBox = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.45, 0.28), ironMat); fBox.position.set(0, 0.85, 0.18);
  const fireFlames = [];
  for (let i = 0; i < 4; i++) {
    const fl = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.62, 7), new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xffae38 : 0xff6e20 }));
    fl.position.set(-0.42 + i * 0.28, 0.52, 0.24);
    fireFlames.push(fl); fireplaceGroup.add(fl);
  }
  fireplaceGroup.add(fHearth, fMantel, fShelf, fBox);
  tagInteractive(fireplaceGroup, { type: 'manorFireplace', message: '🔥 添了一把玫瑰木柴火，壁炉暖光瞬间照亮整个舞会大厅！' });
  mnScene.add(fireplaceGroup);

  // =========================================================================
  // 4. 1F LEFT WING: SOFIA / BARBIE ROYAL AFTERNOON TEA SALON (`x = -7.0, z = +1.2`)
  // =========================================================================
  const banquetGroup = new THREE.Group();
  banquetGroup.position.set(-7.0, 0, 1.2);
  const bCloth = new THREE.Mesh(createRoundedBoxGeo(1.78, 0.78, 3.12, 0.04, 2), ivoryMat);
  bCloth.position.y = 0.35; // Note: createRoundedBoxGeo adds 2*r=0.08 to height -> top = 0.78!
  // Raised lilac-rose & gold damask runner (`y = 0.798` — visibly proud of `bCloth`!)
  const runnerTop = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.016, 3.22), princessRunnerMat);
  runnerTop.position.y = 0.796;
  [-1.62, 1.62].forEach((rz) => {
    const drop = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.58, 0.016), princessRunnerMat);
    drop.position.set(0, 0.51, rz);
    const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.038, 0.10, 10), goldMat);
    tassel.position.set(0, 0.20, rz);
    banquetGroup.add(drop, tassel);
  });
  banquetGroup.add(bCloth, runnerTop);
  for (let sc = 0; sc < 14; sc++) {
    const sz = -1.42 + (sc / 13) * 2.84;
    [-0.90, 0.90].forEach((sx) => {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 6), goldMat);
      puff.scale.y = 0.55; puff.position.set(sx, 0.76, sz); banquetGroup.add(puff);
    });
  }
  // 4 Velvet Princess Dining Chairs flanking Tea Table
  [[-1.32, -0.78, Math.PI / 2], [-1.32, 0.78, Math.PI / 2], [1.32, -0.78, -Math.PI / 2], [1.32, 0.78, -Math.PI / 2]].forEach(([cx, cz, ry]) => {
    const ch = new THREE.Group(); ch.position.set(cx, 0, cz); ch.rotation.y = ry;
    const seat = new THREE.Mesh(createRoundedBoxGeo(0.56, 0.14, 0.56, 0.03, 1), blushVelvetMat); seat.position.y = 0.46;
    const back = new THREE.Mesh(createRoundedBoxGeo(0.56, 0.72, 0.10, 0.03, 1), blushVelvetMat); back.position.set(0, 0.84, -0.24);
    const backRim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.022, 8, 20, Math.PI), goldMat); backRim.position.set(0, 1.18, -0.24);
    [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.018, 0.42, 8), goldMat); leg.position.set(lx, 0.21, lz); ch.add(leg);
    });
    ch.add(seat, back, backRim);
    banquetGroup.add(ch);
  });
  // Twin 3-Branch Golden Candelabras
  [-0.95, 0.95].forEach((cz) => {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.11, 0.36, 14), goldMat); base.position.set(0, 0.98, cz);
    const cross = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.014, 8, 18, Math.PI), goldMat); cross.rotation.x = Math.PI; cross.position.set(0, 1.14, cz);
    banquetGroup.add(base, cross);
    [-0.14, 0, 0.14].forEach((bx, bi) => {
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, bi === 1 ? 0.18 : 0.12, 8), ivoryMat);
      stick.position.set(bx, bi === 1 ? 1.24 : 1.20, cz);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.036, 6, 6), new THREE.MeshBasicMaterial({ color: 0xffe8a0 }));
      fl.position.set(bx, bi === 1 ? 1.35 : 1.28, cz);
      banquetGroup.add(stick, fl);
    });
  });
  // Center 3-Tier Princess Tiara Celebration Cake
  const cStand = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.10, 24), goldMat); cStand.position.y = 0.855;
  const cPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.028, 28), ivoryMat); cPlate.position.y = 0.915;
  banquetGroup.add(cStand, cPlate);
  const cBump = createCreamMicroBumpMap();
  const tierRosGeo = createStarTipSpiralGeometry({ turns: 1.7, flutes: 8, baseR: 0.034, height: 0.042, tubeR: 0.014, tipCurl: 0.008, pathSegs: 28, radialSegs: 12 });
  const pearlMat = new THREE.MeshPhysicalMaterial({ color: 0xfff8fc, roughness: 0.14, clearcoat: 0.95 });
  [{ r: 0.23, h: 0.15, y: 1.005, hex: 0xf7b8d0, pearls: 14 }, { r: 0.17, h: 0.14, y: 1.15, hex: 0xd9b8ec, pearls: 12 }, { r: 0.115, h: 0.125, y: 1.283, hex: 0xfff4f8, pearls: 10 }].forEach((ct, ti) => {
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(ct.r, ct.r + 0.008, ct.h, 30), new THREE.MeshPhysicalMaterial({ color: ct.hex, bumpMap: cBump, bumpScale: 0.008, roughness: 0.34, clearcoat: 0.32 }));
    cyl.position.y = ct.y; banquetGroup.add(cyl);
    for (let p = 0; p < ct.pearls; p++) {
      const a = (p / ct.pearls) * Math.PI * 2;
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), pearlMat);
      bead.position.set(Math.cos(a) * (ct.r + 0.008), ct.y - ct.h * 0.45, Math.sin(a) * (ct.r + 0.008)); banquetGroup.add(bead);
      if (p % 2 === 0 && ti < 2) {
        const ros = new THREE.Mesh(tierRosGeo, pearlMat); ros.scale.setScalar(0.85);
        ros.position.set(Math.cos(a) * (ct.r - 0.012), ct.y + ct.h * 0.48, Math.sin(a) * (ct.r - 0.012)); banquetGroup.add(ros);
      }
    }
  });
  const centerTiara = buildMiniRoyalTiara(0.95, 0xc052d4); centerTiara.position.y = 1.355;
  const cRose = buildRealRoseMesh(0.55); cRose.position.set(0.18, 1.095, 0.14);
  const cStraw = buildRealStrawberryMesh(0.45); cStraw.position.set(-0.18, 1.095, 0.14);
  banquetGroup.add(centerTiara, cRose, cStraw);

  // Princess Teapot
  const potMat = new THREE.MeshPhysicalMaterial({ color: 0xfbe6f0, roughness: 0.14, clearcoat: 0.90 });
  const pot = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 14), potMat); pot.scale.y = 0.85; pot.position.set(0.12, 0.905, -0.58);
  const potLid = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), goldMat); potLid.position.set(0.12, 1.015, -0.58);
  const potSpout = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.028, 0.11, 10), potMat); potSpout.rotation.z = -0.78; potSpout.position.set(0.24, 0.925, -0.58);
  banquetGroup.add(pot, potLid, potSpout);

  tagInteractive(banquetGroup, { type: 'manorBanquet', message: '👑 已来到公主下午茶长桌！用花圃草莓与玫瑰制作皇室甜点吧～' });
  mnScene.add(banquetGroup);

  // 8 Dedicated Royal Dessert Slots (`y = 0.805` resting cleanly on tablecloth!)
  const dessertHolder = new THREE.Group();
  banquetGroup.add(dessertHolder);
  const DESSERT_SLOTS = [
    [-0.56, -1.16], [0.56, -1.16], [-0.56, -0.40], [0.56, -0.40],
    [-0.56, 0.40], [0.56, 0.40], [-0.56, 1.16], [0.56, 1.16]
  ];

  function build3DDessertMesh(recipeKey) {
    const g = new THREE.Group();
    const crumbMaps = createSpongeSideCrumbMaps();
    const crustMaps = createChouxCrustMaps();
    const richCreamMat = new THREE.MeshPhysicalMaterial({ color: 0xfffaf2, bumpMap: cBump, bumpScale: 0.010, roughness: 0.24, clearcoat: 0.28 });
    const crustMat = new THREE.MeshStandardMaterial({ color: 0xdca055, map: crustMaps.map, bumpMap: crustMaps.bumpMap, bumpScale: 0.020, roughness: 0.56 });
    const spongeMat = new THREE.MeshStandardMaterial({ color: 0xa81f38, map: crumbMaps.map, bumpMap: crumbMaps.bumpMap, bumpScale: 0.032, roughness: 0.90 });
    const tartPlateMat = new THREE.MeshPhysicalMaterial({ color: 0xfffbf6, roughness: 0.14, clearcoat: 0.85 });
    const rosMiniGeo = createStarTipSpiralGeometry({ turns: 1.9, flutes: 8, baseR: 0.036, height: 0.044, tubeR: 0.015, tipCurl: 0.008, pathSegs: 34, radialSegs: 14 });
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.20, 0.028, 28), tartPlateMat); plate.position.y = 0.014;
    const plateRim = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.011, 8, 28), brassMat); plateRim.rotation.x = Math.PI / 2; plateRim.position.y = 0.028;
    g.add(plate, plateRim);

    if (recipeKey === 'strawberry_tart') {
      const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.14, 0.072, 24), crustMat); shell.position.y = 0.064;
      const filling = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.148, 0.036, 22), richCreamMat); filling.position.y = 0.102;
      g.add(shell, filling);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const ros = new THREE.Mesh(rosMiniGeo, richCreamMat); ros.position.set(Math.cos(a) * 0.125, 0.102, Math.sin(a) * 0.125); g.add(ros);
        if (i < 5) {
          const sa = (i / 5) * Math.PI * 2;
          const b = buildRealStrawberryMesh(0.46); b.position.set(Math.cos(sa) * 0.075, 0.118, Math.sin(sa) * 0.075);
          b.rotation.set(Math.sin(sa) * 0.25, -sa, -Math.cos(sa) * 0.25); g.add(b);
        }
      }
      const leaf = new THREE.Mesh(createCuppedPetalGeometry(0.055, 0.08, 0.015), mintLeafMat);
      leaf.position.set(0, 0.14, 0); leaf.rotation.set(0.85, 0.4, 0.2); g.add(leaf);
    } else if (recipeKey === 'rose_macaron') {
      [{ y: 0.032, r: 0.145, n: 6, hex: 0xf498b8 }, { y: 0.095, r: 0.092, n: 4, hex: 0xd9426c }, { y: 0.158, r: 0.0, n: 1, hex: 0xf7b2ca }].forEach((tier) => {
        for (let i = 0; i < tier.n; i++) {
          const a = (i / Math.max(1, tier.n)) * Math.PI * 2;
          const mac = buildRealMacaronMesh(tier.hex, 0.56); mac.position.set(Math.cos(a) * tier.r, tier.y, Math.sin(a) * tier.r); g.add(mac);
        }
      });
      const cr = buildRealRoseMesh(0.58); cr.position.set(0, 0.215, 0);
      const tr = buildMiniRoyalTiara(0.52, 0x9b52e0); tr.position.set(0, 0.245, 0);
      g.add(cr, tr);
    } else if (recipeKey === 'velvet_cake') {
      const l1 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.07, 28), spongeMat); l1.position.y = 0.065;
      const l2 = new THREE.Mesh(new THREE.CylinderGeometry(0.156, 0.156, 0.048, 28), richCreamMat); l2.position.y = 0.122;
      const l3 = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.065, 28), spongeMat); l3.position.y = 0.178;
      const tc = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.028, 26), richCreamMat); tc.position.y = 0.224;
      g.add(l1, l2, l3, tc);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const ros = new THREE.Mesh(rosMiniGeo, richCreamMat); ros.position.set(Math.cos(a) * 0.105, 0.236, Math.sin(a) * 0.105); g.add(ros);
      }
      const cb = buildRealStrawberryMesh(0.56); cb.position.set(-0.04, 0.244, 0.02);
      const rb = buildRealRoseMesh(0.48); rb.position.set(0.068, 0.244, -0.02);
      const mt = buildMiniRoyalTiara(0.68, 0xf0528c); mt.position.set(0, 0.255, 0);
      g.add(cb, rb, mt);
    } else if (recipeKey === 'royal_tea_tier') {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.38, 10), brassMat); pole.position.y = 0.21; g.add(pole);
      [{ y: 0.10, r: 0.17 }, { y: 0.22, r: 0.13 }, { y: 0.34, r: 0.09 }].forEach((tr, ti) => {
        const tray = new THREE.Mesh(new THREE.CylinderGeometry(tr.r, tr.r * 0.9, 0.016, 24), tartPlateMat); tray.position.y = tr.y;
        const rim = new THREE.Mesh(new THREE.TorusGeometry(tr.r, 0.008, 6, 24), brassMat); rim.rotation.x = Math.PI / 2; rim.position.y = tr.y + 0.008;
        g.add(tray, rim);
        if (ti === 0) {
          for (let s = 0; s < 3; s++) {
            const a = (s / 3) * Math.PI * 2;
            const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.038, 0.044, 14), crustMat); sc.position.set(Math.cos(a) * 0.095, tr.y + 0.028, Math.sin(a) * 0.095);
            const cl = new THREE.Mesh(rosMiniGeo, richCreamMat); cl.scale.setScalar(0.65); cl.position.set(Math.cos(a) * 0.095, tr.y + 0.050, Math.sin(a) * 0.095);
            g.add(sc, cl);
          }
        } else if (ti === 1) {
          for (let m = 0; m < 3; m++) {
            const a = (m / 3) * Math.PI * 2 + 0.5;
            const mac = buildRealMacaronMesh(m % 2 === 0 ? 0xf498b8 : 0xa6d28c, 0.38); mac.position.set(Math.cos(a) * 0.072, tr.y + 0.012, Math.sin(a) * 0.072); g.add(mac);
          }
        } else {
          const b = buildRealStrawberryMesh(0.32); b.position.set(0.038, tr.y + 0.012, 0); g.add(b);
        }
      });
    } else {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 0.018, 20), crystalMat); foot.position.y = 0.036;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.12, 10), crystalMat); stem.position.y = 0.10;
      const mousse = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.052, 0.12, 20), rosePinkMat); mousse.position.y = 0.21;
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.058, 0.145, 22, 1, true), crystalMat); cup.position.y = 0.22;
      const swirl = new THREE.Mesh(rosMiniGeo, richCreamMat); swirl.scale.setScalar(1.85); swirl.position.y = 0.27;
      const berry = buildRealStrawberryMesh(0.44); berry.position.set(0.04, 0.28, 0.02); berry.rotation.z = -0.3;
      const coaster = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.012, 24), silverSalverMat); coaster.position.y = 0.028;
      g.add(coaster, foot, stem, mousse, cup, swirl, berry);
    }
    g.scale.setScalar(1.12);
    return g;
  }

  function syncBanquetDesserts() {
    while (dessertHolder.children.length > 0) dessertHolder.remove(dessertHolder.children[0]);
    const st = loadManorGardenState();
    st.desserts.forEach((d, idx) => {
      const slot = DESSERT_SLOTS[idx % DESSERT_SLOTS.length];
      const mesh = build3DDessertMesh(d.recipeKey);
      mesh.position.set(slot[0], 0.805, slot[1]);
      dessertHolder.add(mesh);
    });
  }
  syncBanquetDesserts();

  // =========================================================================
  // 5. 2F WRAP-AROUND GALLERY (`y = 4.65`): MASTER SUITE, GUEST SUITE & STARLIT POOL TERRACE
  // =========================================================================
  // 2F Side Galleries + Front Terrace Bridge (NO horizontal bridge blocking the stained-glass rose window!)
  const f2Mat = marbleFloorMat;
  const f2Left = new THREE.Mesh(new THREE.BoxGeometry(6.3, 0.26, 17.8), f2Mat); f2Left.position.set(-7.85, 4.52, 0.0);
  const f2Right = new THREE.Mesh(new THREE.BoxGeometry(6.3, 0.26, 17.8), f2Mat); f2Right.position.set(7.85, 4.52, 0.0);
  const f2FrontBridge = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.26, 3.8), f2Mat); f2FrontBridge.position.set(0, 4.52, 7.05);
  mnScene.add(f2Left, f2Right, f2FrontBridge);

  // Carved Balustrades overlooking the grand 1F Ballroom Atrium
  mnScene.add(
    buildBalustradeRun(-4.72, -5.8, -4.72, 5.15, 4.65, 16),
    buildBalustradeRun(4.72, -5.8, 4.72, 5.15, 4.65, 16),
    buildBalustradeRun(-4.72, 5.15, 4.72, 5.15, 4.65, 14)
  );

  // 5A. 2F LEFT WING: MASTER PRINCESS SUITE (`二楼主卧`)
  const masterRug = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.8), new THREE.MeshStandardMaterial({ map: createPastelRugTexture('#f8dce8', '#e2bb62'), roughness: 0.9 }));
  masterRug.rotation.x = -Math.PI / 2; masterRug.position.set(-8.0, 4.662, 1.2); mnScene.add(masterRug);

  const canopyBed = new THREE.Group();
  canopyBed.position.set(-8.2, 4.65, 1.2); canopyBed.rotation.y = Math.PI / 2;
  const mbBase = new THREE.Mesh(createRoundedBoxGeo(2.25, 0.44, 2.55, 0.05, 2), ivoryMat); mbBase.position.y = 0.28;
  const mbMattress = new THREE.Mesh(createRoundedBoxGeo(2.10, 0.30, 2.40, 0.06, 2), ivoryMat); mbMattress.position.y = 0.62;
  const mbDuvet = new THREE.Mesh(createRoundedBoxGeo(2.14, 0.18, 1.68, 0.06, 2), blushVelvetMat); mbDuvet.position.set(0, 0.74, 0.32);
  const mbHead = new THREE.Mesh(createRoundedBoxGeo(2.28, 1.35, 0.16, 0.06, 2), blushVelvetMat); mbHead.position.set(0, 1.15, -1.24);
  [[-1.05, -1.18], [1.05, -1.18], [-1.05, 1.18], [1.05, 1.18]].forEach(([px, pz]) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 2.55, 12), goldMat); post.position.set(px, 1.28, pz); canopyBed.add(post);
  });
  const mbCanopy = new THREE.Mesh(createRoundedBoxGeo(2.28, 0.16, 2.56, 0.04, 2), blushVelvetMat); mbCanopy.position.y = 2.56;
  const mbCrown = buildMiniRoyalTiara(2.0, 0xffd264); mbCrown.position.set(0, 2.68, 0);
  // Twin satin pillows
  [-0.50, 0.50].forEach((px) => {
    const pil = new THREE.Mesh(createRoundedBoxGeo(0.68, 0.20, 0.44, 0.06, 2), ivoryMat); pil.position.set(px, 0.84, -0.82); canopyBed.add(pil);
  });
  canopyBed.add(mbBase, mbMattress, mbDuvet, mbHead, mbCanopy, mbCrown);
  tagInteractive(canopyBed, { type: 'manorBed', message: '👑 二楼公主主卧：樱花粉镀金四柱皇冠大床，旁边是巴洛克镀金梳妆台！' });
  mnScene.add(canopyBed);

  // Baroque Gold Vanity Table (`x = -8.2, z = -3.8`)
  const vanity = new THREE.Group(); vanity.position.set(-8.2, 4.65, -3.8);
  const vTop = new THREE.Mesh(createRoundedBoxGeo(1.85, 0.12, 0.72, 0.03, 2), ivoryMat); vTop.position.y = 0.78;
  [[-0.78, -0.26], [0.78, -0.26], [-0.78, 0.26], [0.78, 0.26]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.022, 0.74, 8), goldMat); leg.position.set(lx, 0.37, lz); vanity.add(leg);
  });
  const vMirrorRim = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.045, 10, 28), goldMat); vMirrorRim.scale.set(1.1, 1.35, 1); vMirrorRim.position.set(0, 1.50, -0.26);
  const vMirrorGlass = new THREE.Mesh(new THREE.CircleGeometry(0.46, 24), new THREE.MeshStandardMaterial({ color: 0xe6f0f8, roughness: 0.06, metalness: 0.85 }));
  vMirrorGlass.scale.set(1.1, 1.35, 1); vMirrorGlass.position.set(0, 1.50, -0.25);
  const vStool = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.44, 18), blushVelvetMat); vStool.position.set(0, 0.22, 0.72);
  vanity.add(vTop, vMirrorRim, vMirrorGlass, vStool);
  mnScene.add(vanity);

  // 5B. 2F RIGHT WING: SECONDARY LAVENDER SUITE (`二楼次卧`)
  const guestRug = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.8), new THREE.MeshStandardMaterial({ map: createPastelRugTexture('#e6dcf8', '#d4a64a'), roughness: 0.9 }));
  guestRug.rotation.x = -Math.PI / 2; guestRug.position.set(8.0, 4.662, 1.2); mnScene.add(guestRug);

  const guestBed = new THREE.Group();
  guestBed.position.set(8.2, 4.65, 1.2); guestBed.rotation.y = -Math.PI / 2;
  const gbBase = new THREE.Mesh(createRoundedBoxGeo(1.98, 0.42, 2.35, 0.05, 2), ivoryMat); gbBase.position.y = 0.26;
  const gbMat = new THREE.Mesh(createRoundedBoxGeo(1.86, 0.28, 2.22, 0.05, 2), ivoryMat); gbMat.position.y = 0.58;
  const gbDuvet = new THREE.Mesh(createRoundedBoxGeo(1.90, 0.18, 1.54, 0.06, 2), lilacVelvetMat); gbDuvet.position.set(0, 0.70, 0.30);
  const gbHead = new THREE.Mesh(createRoundedBoxGeo(2.02, 1.25, 0.14, 0.06, 2), lilacVelvetMat); gbHead.position.set(0, 1.05, -1.14);
  const gbArch = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.045, 10, 28, Math.PI), goldMat); gbArch.position.set(0, 1.95, -1.10);
  [-0.95, 0.95].forEach((px) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.85, 10), goldMat);
    post.position.set(px, 1.54, -1.10); guestBed.add(post);
  });
  const gbCrown = buildMiniRoyalTiara(1.5, 0xa864e8); gbCrown.position.set(0, 2.88, -1.10);
  [-0.44, 0.44].forEach((px) => {
    const p = new THREE.Mesh(createRoundedBoxGeo(0.58, 0.18, 0.40, 0.05, 2), ivoryMat); p.position.set(px, 0.80, -0.78); guestBed.add(p);
  });
  guestBed.add(gbBase, gbMat, gbDuvet, gbHead, gbArch, gbCrown);
  mnScene.add(guestBed);

  // Reading Chaise Lounge & Gilded Storybook Bookcase (`x = 8.2, z = -3.8`)
  const bookcase = new THREE.Mesh(createRoundedBoxGeo(2.2, 2.9, 0.48, 0.03, 2), ivoryMat);
  bookcase.position.set(8.2, 6.10, -4.6); mnScene.add(bookcase);
  for (let sh = 0; sh < 4; sh++) {
    for (let bk = 0; bk < 8; bk++) {
      const book = new THREE.Mesh(
        new THREE.BoxGeometry(0.16, 0.30 + (bk % 2) * 0.06, 0.24),
        new THREE.MeshStandardMaterial({ color: bk % 3 === 0 ? 0xf298b8 : bk % 3 === 1 ? 0x9b7ee0 : 0x7cb8e8 })
      );
      book.position.set(7.38 + bk * 0.23, 5.08 + sh * 0.62, -4.42); mnScene.add(book);
    }
  }
  const chaise = new THREE.Mesh(createRoundedBoxGeo(1.65, 0.46, 0.78, 0.08, 2), lilacVelvetMat);
  chaise.position.set(7.6, 4.92, -2.6); mnScene.add(chaise);

  // 5C. 2F OPEN-AIR STARLIT TERRACE & HEATED CRYSTAL PLUNGE POOL (`z = 9.0 -> 15.2, y = 4.65`)
  const terraceDeck = new THREE.Mesh(new THREE.BoxGeometry(15.2, 0.30, 6.2), whiteMarbleMat);
  terraceDeck.position.set(0, 4.50, 12.1); mnScene.add(terraceDeck);
  mnScene.add(
    buildBalustradeRun(-7.45, 9.15, -7.45, 15.05, 4.65, 10),
    buildBalustradeRun(7.45, 9.15, 7.45, 15.05, 4.65, 10),
    buildBalustradeRun(-7.45, 15.05, 7.45, 15.05, 4.65, 22)
  );
  // Glowing Golden Pillar Lanterns around terrace
  [[-7.45, 15.05], [-2.5, 15.05], [2.5, 15.05], [7.45, 15.05]].forEach(([lx, lz]) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.15, 0.32), whiteMarbleMat); post.position.set(lx, 5.22, lz);
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), new THREE.MeshBasicMaterial({ color: 0xffeaa8 }));
    lantern.position.set(lx, 5.98, lz); mnScene.add(post, lantern);
  });

  // Left Terrace Bistro Lounge (`x = -4.2, z = 11.8`)
  const bistroTbl = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.08, 28), whiteMarbleMat); bistroTbl.position.set(-4.2, 5.42, 11.8);
  const bistroPed = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.30, 0.74, 14), goldMat); bistroPed.position.set(-4.2, 5.02, 11.8);
  const bistroRose = buildRealRoseMesh(0.95); bistroRose.position.set(-4.2, 5.48, 11.8);
  const terraceSofa = new THREE.Mesh(createRoundedBoxGeo(1.75, 0.56, 0.82, 0.08, 2), blushVelvetMat); terraceSofa.position.set(-4.2, 4.98, 13.45);
  mnScene.add(bistroTbl, bistroPed, bistroRose, terraceSofa);

  // Right Terrace Heated Crystal Plunge Pool (`x = +2.4, z = 12.0`, clear of open French doors!)
  const poolGroup = new THREE.Group(); poolGroup.position.set(2.4, 4.65, 12.0);
  const poolBasin = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.12, 2.9), new THREE.MeshStandardMaterial({ map: createPoolMosaicTexture(), roughness: 0.25 }));
  poolBasin.position.y = 0.04;
  // Sculpted marble coping walls around pool
  const copingN = new THREE.Mesh(createRoundedBoxGeo(5.1, 0.42, 0.34, 0.04, 2), whiteMarbleMat); copingN.position.set(0, 0.21, -1.62);
  const copingS = copingN.clone(); copingS.position.z = 1.62;
  const copingW = new THREE.Mesh(createRoundedBoxGeo(0.34, 0.42, 3.24, 0.04, 2), whiteMarbleMat); copingW.position.set(-2.38, 0.21, 0);
  const copingE = copingW.clone(); copingE.position.x = 2.38;
  // Animated Translucent Rippling Turquoise Water!
  const waterGeo = new THREE.PlaneGeometry(4.42, 2.86, 22, 14);
  waterGeo.rotateX(-Math.PI / 2);
  const waterBaseY = Float32Array.from(waterGeo.attributes.position.array);
  const waterMat = new THREE.MeshPhysicalMaterial({
    color: 0x3ad6f2, emissive: 0x0e6e88, emissiveIntensity: 0.38,
    transparent: true, opacity: 0.72, roughness: 0.05, clearcoat: 1.0, metalness: 0.1
  });
  const poolWater = new THREE.Mesh(waterGeo, waterMat); poolWater.position.y = 0.30;
  // Curved Brushed-Gold Pool Ladder
  [-0.28, 0.28].forEach((lx) => {
    const rail = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.025, 8, 16, Math.PI), goldMat);
    rail.rotation.y = Math.PI / 2; rail.position.set(-2.12, 0.48, lx); poolGroup.add(rail);
  });
  // Sculpted Marble Shell Fountain + Glistening Parabolic Water Arc
  const shellBack = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.38, 0.78, 18, 1, false, 0, Math.PI), whiteMarbleMat);
  shellBack.position.set(2.38, 0.65, 0); shellBack.rotation.y = -Math.PI / 2;
  const jetCurve = new THREE.QuadraticBezierCurve3(new THREE.Vector3(2.2, 0.88, 0), new THREE.Vector3(1.5, 1.32, 0), new THREE.Vector3(0.95, 0.30, 0));
  const jetMesh = new THREE.Mesh(new THREE.TubeGeometry(jetCurve, 18, 0.032, 8, false), new THREE.MeshBasicMaterial({ color: 0xbaf6ff, transparent: true, opacity: 0.80 }));
  // Floating Pink Swan Floatie!
  const swanGroup = new THREE.Group(); swanGroup.position.set(-0.4, 0.36, 0.2);
  const sRing = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.11, 12, 24), blushVelvetMat); sRing.rotation.x = Math.PI / 2;
  const sNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.075, 0.42, 10), blushVelvetMat); sNeck.position.set(0.28, 0.22, 0); sNeck.rotation.z = -0.3;
  const sHead = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 10), blushVelvetMat); sHead.position.set(0.35, 0.42, 0);
  const sBeak = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.09, 8), goldMat); sBeak.rotation.z = -Math.PI / 2; sBeak.position.set(0.45, 0.42, 0);
  swanGroup.add(sRing, sNeck, sHead, sBeak);
  poolGroup.add(poolBasin, copingN, copingS, copingW, copingE, poolWater, shellBack, jetMesh, swanGroup);
  mnScene.add(poolGroup);

  // Twin Cabana Sun Loungers + Fringed Blush Parasol
  [0.8, 3.8].forEach((lx) => {
    const lounger = new THREE.Mesh(createRoundedBoxGeo(0.86, 0.28, 1.65, 0.06, 2), ivoryMat); lounger.position.set(lx, 4.82, 14.15);
    const pad = new THREE.Mesh(createRoundedBoxGeo(0.76, 0.10, 1.54, 0.04, 1), blushVelvetMat); pad.position.set(lx, 4.98, 14.15);
    mnScene.add(lounger, pad);
  });
  const pPole = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.044, 2.35, 10), goldMat); pPole.position.set(5.45, 5.82, 13.4);
  const pCanopy = new THREE.Mesh(new THREE.ConeGeometry(1.48, 0.56, 14), blushVelvetMat); pCanopy.position.set(5.45, 7.05, 13.4);
  mnScene.add(pPole, pCanopy);

  // =========================================================================
  // 6. T-STAIRCASE WALK PATH, CAMERA PRESETS & CRAFTING DRAWER
  // =========================================================================
  const STAIR_PATH = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.68, -1.6),
    new THREE.Vector3(0, 2.85, -4.0),
    new THREE.Vector3(0, 4.02, -7.2),
    new THREE.Vector3(-2.6, 4.35, -7.4),
    new THREE.Vector3(-6.4, 6.28, -7.4),
    new THREE.Vector3(-6.4, 6.28, -4.2)
  ]);

  const VIEW_POSES = {
    overview: makePose([0.0, 4.55, 8.65], [0.0, 2.65, -3.2]),
    ballroom: makePose([4.4, 2.15, 6.2], [0.2, 1.55, 0.4]),
    patisserie: makePose([-4.1, 2.18, 2.75], [-7.0, 0.98, 1.15]),
    master: makePose([-4.8, 6.65, 5.25], [-8.2, 5.75, 0.2]),
    guest: makePose([4.8, 6.65, 5.25], [8.2, 5.75, 0.2]),
    terrace: makePose([-4.6, 7.25, 14.35], [1.6, 5.15, 11.6])
  };

  let patisserieOpen = false;
  let activeRecipeKey = null;
  let craftStepIdx = 0;

  function renderDessertPanel() {
    if (!dessertPanel) return;
    const st = loadManorGardenState();
    if (dsInvEl) dsInvEl.textContent = `🧺 花圃篮子：🍓 草莓 ×${st.strawberries}  ·  🌹 玫瑰 ×${st.roses}  ·  桌上甜点 ${st.desserts.length}/8`;
    if (dsRecipeList) {
      dsRecipeList.innerHTML = '';
      MANOR_DESSERT_RECIPES.forEach((rec) => {
        const canCraft = st.strawberries >= rec.costStrawberry && st.roses >= rec.costRose;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `mn-ds-recipe${activeRecipeKey === rec.key ? ' active' : ''}${canCraft ? '' : ' locked'}`;
        const costs = [];
        if (rec.costStrawberry > 0) costs.push(`🍓×${rec.costStrawberry}`);
        if (rec.costRose > 0) costs.push(`🌹×${rec.costRose}`);
        btn.innerHTML = `<div class="mn-ds-r-top"><span>${rec.emoji} ${rec.name}</span><span class="mn-ds-cost">${costs.join(' ')}</span></div><div class="mn-ds-r-desc">${rec.desc}</div>`;
        btn.addEventListener('click', () => {
          if (!canCraft) {
            onShowToast?.(`食材不够啦！${rec.name}需要 ${costs.join('、')}，点「🌱 回花圃采摘」种一下吧～`, 3200);
            return;
          }
          activeRecipeKey = rec.key; craftStepIdx = 0; renderDessertPanel();
        });
        dsRecipeList.appendChild(btn);
      });
    }
    if (dsCraftArea) {
      const rec = MANOR_DESSERT_RECIPES.find((r) => r.key === activeRecipeKey);
      if (rec) {
        dsCraftArea.hidden = false;
        if (dsCraftTitle) dsCraftTitle.textContent = `制作中：${rec.emoji} ${rec.name}`;
        if (dsCraftBar) dsCraftBar.style.width = `${Math.round((craftStepIdx / 3) * 100)}%`;
        if (btnDsCraftStep) btnDsCraftStep.textContent = rec.steps[Math.min(2, craftStepIdx)];
      } else {
        dsCraftArea.hidden = true;
      }
    }
  }

  function setPatisserieOpen(flag) {
    patisserieOpen = Boolean(flag);
    if (dessertPanel) dessertPanel.hidden = !patisserieOpen;
    if (btnPatisserie) btnPatisserie.classList.toggle('active', patisserieOpen);
    if (patisserieOpen) {
      setPreset('patisserie');
      syncBanquetDesserts();
      renderDessertPanel();
    }
  }

  let openFlag = false;
  let activeView = 'overview';
  let curFloor = 1;
  let candleDinnerMode = false;

  const camPos = VIEW_POSES.overview.pos.clone();
  const tgtPos = VIEW_POSES.overview.pos.clone();
  let camYaw = VIEW_POSES.overview.yaw;
  let camPitch = VIEW_POSES.overview.pitch;
  let tgtYaw = camYaw;
  let tgtPitch = camPitch;

  let stairWalking = false, stairDir = 1, stairT = 0, fireBoostTimer = 0;
  let draggingLook = false, ptrDownPos = { x: 0, y: 0 }, lastPtr = { x: 0, y: 0 };
  const keysHeld = new Set();
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  function setPreset(mode) {
    stairWalking = false;
    activeView = VIEW_POSES[mode] ? mode : 'overview';
    const p = VIEW_POSES[activeView];
    tgtPos.copy(p.pos); tgtYaw = p.yaw; tgtPitch = p.pitch;
    curFloor = (activeView === 'master' || activeView === 'guest' || activeView === 'terrace') ? 2 : 1;
    updateUiButtons();
  }

  function startStairWalk() {
    stairWalking = true;
    if (curFloor === 1) {
      stairDir = 1; stairT = 0; activeView = 'master';
      onShowToast?.('🪜 正在沿中轴 T 形双翼红毯大楼梯步入二楼公主套房…', 3400);
    } else {
      stairDir = -1; stairT = 1; activeView = 'overview';
      onShowToast?.('🪜 正在沿 T 形城堡楼梯回到一楼舞会大厅…', 3400);
    }
    onPlayChime?.();
    updateUiButtons();
  }

  function updateUiButtons() {
    viewBtns.forEach((b) => b.classList.toggle('active', b.dataset.mnView === activeView));
    if (btnWalkStairs) btnWalkStairs.textContent = curFloor === 2 ? '🪜 T形楼梯下楼' : '🪜 T形楼梯上楼';
    if (btnLights) btnLights.textContent = candleDinnerMode ? '🕯️ 星空烛光模式' : '🌤️ 宫殿盛会明光';
  }

  function open(opts = {}) {
    const wantPat = Boolean(opts && opts.openPatisserie);
    if (openFlag) { if (wantPat) setPatisserieOpen(true); return; }
    openFlag = true; candleDinnerMode = false;
    document.body.classList.add('subworld-active');
    overlay.hidden = false; overlay.classList.add('is-open');
    syncBanquetDesserts();
    if (wantPat) {
      setPatisserieOpen(true);
      camPos.copy(VIEW_POSES.patisserie.pos); camYaw = VIEW_POSES.patisserie.yaw; camPitch = VIEW_POSES.patisserie.pitch;
    } else {
      setPatisserieOpen(false);
      setPreset('overview');
      camPos.copy(VIEW_POSES.overview.pos); camYaw = VIEW_POSES.overview.yaw; camPitch = VIEW_POSES.overview.pitch;
      onShowToast?.('🏰 欢迎步入两层「童话公主宫殿」！可赏一楼T形双翼楼梯与舞会、下午茶厅，或登二楼主卧/次卧与星空泳池露台～', 5000);
    }
    resize(); onPlayChime?.();
  }

  function close() {
    if (!openFlag) return;
    openFlag = false; stairWalking = false; draggingLook = false; keysHeld.clear();
    overlay.classList.remove('is-open'); overlay.hidden = true;
    document.body.classList.remove('subworld-active');
  }

  function resize() {
    mnCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    mnCamera.updateProjectionMatrix();
  }

  function render(renderer, dt, elapsed) {
    if (!openFlag) return;
    if (!envReady) {
      const envTex = createStudioPMREMEnvironment(renderer);
      if (envTex) { mnScene.environment = envTex; if ('environmentIntensity' in mnScene) mnScene.environmentIntensity = 0.85; }
      envReady = true;
    }
    const stepDt = Math.min(dt || 0.016, 0.05);

    // 1. Animated Waltzing Couples around the Starburst Medallion
    const wa1 = elapsed * 0.48;
    waltzCouple1.position.set(Math.cos(wa1) * 1.35, 0, 1.8 + Math.sin(wa1) * 1.35);
    waltzCouple1.rotation.y = elapsed * 1.55;
    const wa2 = wa1 + Math.PI;
    waltzCouple2.position.set(Math.cos(wa2) * 1.35, 0, 1.8 + Math.sin(wa2) * 1.35);
    waltzCouple2.rotation.y = -elapsed * 1.35;

    // 2. Floating Ballroom Fairy Sparkles
    const fa = fairyGeo.attributes.position.array;
    for (let i = 0; i < fairyCount; i++) {
      const a = (i / fairyCount) * Math.PI * 2 + elapsed * 0.25;
      fa[i * 3] = Math.cos(a) * (1.2 + (i % 4) * 0.72);
      fa[i * 3 + 1] = 0.6 + ((i * 0.21 + elapsed * 0.42) % 6.2);
      fa[i * 3 + 2] = 1.8 + Math.sin(a) * (1.2 + (i % 4) * 0.72);
    }
    fairyGeo.attributes.position.needsUpdate = true;

    // 3. Animated Rippling Turquoise Pool Water & Bobbing Pink Swan!
    const wPos = waterGeo.attributes.position.array;
    for (let i = 0; i < wPos.length; i += 3) {
      const wx = waterBaseY[i], wz = waterBaseY[i + 2];
      wPos[i + 1] = Math.sin(wx * 2.4 + elapsed * 2.6) * 0.025 + Math.cos(wz * 2.8 - elapsed * 2.1) * 0.022;
    }
    waterGeo.attributes.position.needsUpdate = true;
    swanGroup.position.y = 0.36 + Math.sin(elapsed * 2.2) * 0.025;
    swanGroup.rotation.y = Math.sin(elapsed * 0.45) * 0.35;

    // 4. Hearth Flicker & Gala / Candlelight Mood
    if (fireBoostTimer > 0) fireBoostTimer = Math.max(0, fireBoostTimer - stepDt);
    const boost = fireBoostTimer > 0 ? 1.45 : 1.0;
    fireFlames.forEach((fl, idx) => fl.scale.set(1, (1 + Math.sin(elapsed * (9 + idx) + idx) * 0.24) * boost, 1));
    hearthLight.intensity = (candleDinnerMode ? 4.8 : 3.4) * boost + Math.sin(elapsed * 11) * 0.4;
    hemiLight.intensity = THREE.MathUtils.lerp(hemiLight.intensity, candleDinnerMode ? 0.48 : 1.08, Math.min(1, stepDt * 4));
    centerChandLight.intensity = THREE.MathUtils.lerp(centerChandLight.intensity, candleDinnerMode ? 2.6 : 4.8, Math.min(1, stepDt * 4));

    // 5. Guided T-Staircase Walk Animation
    if (stairWalking) {
      stairT = THREE.MathUtils.clamp(stairT + stairDir * stepDt * 0.28, 0, 1);
      const pt = STAIR_PATH.getPoint(stairT);
      const ahead = STAIR_PATH.getPoint(THREE.MathUtils.clamp(stairT + stairDir * 0.05, 0, 1));
      tgtPos.set(pt.x, pt.y + Math.abs(Math.sin(stairT * Math.PI * 18)) * 0.04, pt.z);
      const dx = ahead.x - pt.x, dz = ahead.z - pt.z;
      if (Math.hypot(dx, dz) > 0.001) { tgtYaw = Math.atan2(-dx, -dz); tgtPitch = stairDir > 0 ? 0.08 : -0.14; }
      if ((stairDir > 0 && stairT >= 1) || (stairDir < 0 && stairT <= 0)) {
        stairWalking = false; curFloor = stairDir > 0 ? 2 : 1; tgtPitch = -0.05;
        updateUiButtons(); onPlayChime?.();
      }
    } else if (keysHeld.size > 0 && activeView !== 'overview') {
      const fwdX = -Math.sin(camYaw), fwdZ = -Math.cos(camYaw);
      const rgtX = Math.cos(camYaw), rgtZ = -Math.sin(camYaw);
      let mx = 0, mz = 0;
      if (keysHeld.has('KeyW') || keysHeld.has('ArrowUp')) { mx += fwdX; mz += fwdZ; }
      if (keysHeld.has('KeyS') || keysHeld.has('ArrowDown')) { mx -= fwdX; mz -= fwdZ; }
      if (keysHeld.has('KeyA') || keysHeld.has('ArrowLeft')) { mx -= rgtX; mz -= rgtZ; }
      if (keysHeld.has('KeyD') || keysHeld.has('ArrowRight')) { mx += rgtX; mz += rgtZ; }
      const mLen = Math.hypot(mx, mz);
      if (mLen > 0) {
        tgtPos.x = THREE.MathUtils.clamp(tgtPos.x + (mx / mLen) * stepDt * 3.8, -10.2, 10.2);
        tgtPos.z = THREE.MathUtils.clamp(tgtPos.z + (mz / mLen) * stepDt * 3.8, -8.2, curFloor === 2 ? 14.4 : 8.2);
      }
    }

    camPos.lerp(tgtPos, Math.min(1, stepDt * 8.5));
    camYaw = THREE.MathUtils.lerp(camYaw, tgtYaw, Math.min(1, stepDt * 8.5));
    camPitch = THREE.MathUtils.lerp(camPitch, tgtPitch, Math.min(1, stepDt * 8.5));
    mnCamera.position.copy(camPos);
    mnCamera.rotation.set(camPitch, camYaw, 0, 'YXZ');
    renderer.render(mnScene, mnCamera);
  }

  // Event Wiring
  viewBtns.forEach((b) => {
    b.addEventListener('click', () => {
      if (b.dataset.mnView !== 'patisserie') setPatisserieOpen(false);
      setPreset(b.dataset.mnView);
      onPlayChime?.();
    });
  });
  btnPatisserie?.addEventListener('click', () => setPatisserieOpen(!patisserieOpen));
  btnDsClose?.addEventListener('click', () => setPatisserieOpen(false));
  btnDsClear?.addEventListener('click', () => { clearManorDesserts(); syncBanquetDesserts(); renderDessertPanel(); onShowToast?.('🧹 已收拾长桌上的甜点，准备迎接下一批新品～', 2200); });
  btnDsGarden?.addEventListener('click', () => { close(); onGoToGarden?.(); });
  btnDsCraftStep?.addEventListener('click', () => {
    const rec = MANOR_DESSERT_RECIPES.find((r) => r.key === activeRecipeKey); if (!rec) return;
    onPlayChime?.(); craftStepIdx++;
    if (craftStepIdx >= 3) {
      const res = spendForDessert(rec.key);
      if (!res.ok) { onShowToast?.(res.reason, 3200); craftStepIdx = 0; renderDessertPanel(); return; }
      activeRecipeKey = null; craftStepIdx = 0; syncBanquetDesserts(); renderDessertPanel();
      onShowToast?.(`🎉 完成啦！${rec.emoji} ${rec.name} 已精致摆上宫殿下午茶长桌！`, 3800);
    } else renderDessertPanel();
  });
  btnWalkStairs?.addEventListener('click', startStairWalk);
  btnLights?.addEventListener('click', () => { candleDinnerMode = !candleDinnerMode; updateUiButtons(); });
  btnDecorate?.addEventListener('click', () => { close(); onOpenDecorator?.('巴洛克宫廷公馆'); });
  btnClose?.addEventListener('click', close);

  function onPointerDown(e) {
    if (!openFlag || e.target.closest('button, .mn-top-bar, .mn-hint-pill, .mn-dessert-panel')) return;
    draggingLook = true; ptrDownPos = { x: e.clientX, y: e.clientY }; lastPtr = { x: e.clientX, y: e.clientY };
  }
  function onPointerMove(e) {
    if (!openFlag || !draggingLook) return;
    const dx = e.clientX - lastPtr.x, dy = e.clientY - lastPtr.y; lastPtr = { x: e.clientX, y: e.clientY };
    tgtYaw -= dx * 0.0045; tgtPitch = THREE.MathUtils.clamp(tgtPitch - dy * 0.004, -0.75, 0.72);
  }
  function onPointerUp(e) {
    if (!openFlag) return;
    draggingLook = false;
    if (e.target.closest('button, .mn-top-bar, .mn-hint-pill, .mn-dessert-panel')) return;
    if (Math.hypot(e.clientX - ptrDownPos.x, e.clientY - ptrDownPos.y) > 8) return;
    const ndc = clientToNdc ? clientToNdc(e.clientX, e.clientY) : { x: (e.clientX / window.innerWidth) * 2 - 1, y: -(e.clientY / window.innerHeight) * 2 + 1 };
    pointerNdc.set(ndc.x, ndc.y); raycaster.setFromCamera(pointerNdc, mnCamera);
    const hits = raycaster.intersectObjects([fireplaceGroup, canopyBed, banquetGroup], true);
    for (const h of hits) {
      const meta = h.object.userData?.interact;
      if (!meta) continue;
      onPlayChime?.();
      if (meta.type === 'manorFireplace') fireBoostTimer = 2.4;
      if (meta.type === 'manorBanquet') setPatisserieOpen(true);
      onShowToast?.(meta.message, 4200);
      break;
    }
  }
  function onKeyDown(e) { if (!openFlag) return; if (e.key === 'Escape') { close(); return; } keysHeld.add(e.code); }
  function onKeyUp(e) { keysHeld.delete(e.code); }

  overlay.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  return {
    open, close, isOpen: () => openFlag, resize, render,
    destroy: () => {
      close();
      overlay.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    }
  };
}
