import * as THREE from 'three';
import { tagInteractive } from './helpers.js';

const STORAGE_KEY = 'christmas_town_custom_coaster_v1';

function buildRefinedRider(kind, accentHex) {
  const g = new THREE.Group();
  const palette = {
    santa:       { body: 0xc82230, head: 0xfadcc2, trim: 0xfaf6f0 },
    gingerbread: { body: 0xb96c36, head: 0xb96c36, trim: 0xfff3e0 },
    elf:         { body: 0x1e6b3a, head: 0xfadcc2, trim: 0xe63946 },
    paddington:  { body: 0x184486, head: 0x8d5b38, trim: 0xc62828 },
    polar:       { body: 0xf2f6fa, head: 0xf2f6fa, trim: 0xc82230 }
  }[kind] || { body: accentHex, head: 0xfadcc2, trim: 0xffffff };

  const bodyMat = new THREE.MeshStandardMaterial({ color: palette.body, roughness: 0.62 });
  const headMat = new THREE.MeshStandardMaterial({ color: palette.head, roughness: 0.68 });
  const trimMat = new THREE.MeshStandardMaterial({ color: palette.trim, roughness: 0.72 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x151210, roughness: 0.2 });

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.26, 6, 10), bodyMat);
  torso.position.y = 0.26;
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.045, 6, 12), trimMat);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 0.44;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), headMat);
  head.position.y = 0.60;

  [-0.06, 0.06].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), eyeMat);
    eye.position.set(ex, 0.62, 0.16);
    g.add(eye);
  });

  if (kind === 'gingerbread') {
    const btn1 = new THREE.Mesh(new THREE.SphereGeometry(0.028, 6, 6), new THREE.MeshStandardMaterial({ color: 0xe63946, roughness: 0.4 }));
    btn1.position.set(0, 0.32, 0.16);
    const btn2 = btn1.clone();
    btn2.position.set(0, 0.22, 0.16);
    g.add(btn1, btn2);
  } else {
    const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.036, 6, 12), new THREE.MeshStandardMaterial({ color: 0xf8f6f2, roughness: 0.85 }));
    hatBrim.rotation.x = Math.PI / 2;
    hatBrim.position.y = 0.72;
    const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.145, 0.26, 10), trimMat);
    hatCone.position.set(0, 0.84, -0.02);
    hatCone.rotation.x = -0.18;
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 6), new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.8 }));
    pom.position.set(0, 0.96, -0.06);
    g.add(hatBrim, hatCone, pom);
  }

  // Cheerful hands resting on or raised above restraint
  [-0.20, 0.20].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.22, 5, 8), bodyMat);
    arm.position.set(ax, 0.42, 0.12);
    arm.rotation.x = -0.95;
    arm.rotation.z = ax < 0 ? 0.25 : -0.25;
    g.add(arm);
  });

  g.add(torso, scarf, head);
  return g;
}

function createStationSignTexture(titleTop = 'NORTH POLE EXPRESS', titleBottom = '★ 圣诞观光过山车站 ★', bgHex = '#8f1620', borderHex = '#ffde82') {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = borderHex;
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 496, 112);
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, 476, 92);
  ctx.fillStyle = '#fff1be';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText(titleTop, 256, 48);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px "Microsoft YaHei", sans-serif';
  ctx.fillText(titleBottom, 256, 90);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGoArchTexture(primary = '#ffcf24', stripe = '#1d2228') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = stripe;
  ctx.fillRect(0, 0, 256, 64);
  ctx.fillStyle = primary;
  for (let x = -32; x < 288; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + 14, 0);
    ctx.lineTo(x + 28, 32);
    ctx.lineTo(x + 14, 64);
    ctx.lineTo(x, 64);
    ctx.lineTo(x + 14, 32);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = '#101418';
  ctx.fillRect(92, 6, 72, 52);
  ctx.fillStyle = primary;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 38px Arial, sans-serif';
  ctx.fillText('GO', 128, 34);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCheckeredBannerTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 96;
  const ctx = c.getContext('2d');
  const sq = 16;
  for (let y = 0; y < 96; y += sq) {
    for (let x = 0; x < 256; x += sq) {
      ctx.fillStyle = ((x / sq + y / sq) % 2 === 0) ? '#ffffff' : '#181818';
      ctx.fillRect(x, y, sq, sq);
    }
  }
  ctx.fillStyle = 'rgba(255, 112, 34, 0.90)';
  ctx.fillRect(18, 22, 220, 52);
  ctx.strokeStyle = '#fff5d0';
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 22, 220, 52);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.fillText("REX'S RACER", 128, 48);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStationClockTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff8e8';
  ctx.beginPath();
  ctx.arc(64, 64, 60, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d4a640';
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.strokeStyle = '#2d1c10';
  ctx.lineWidth = 3;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(64 + Math.cos(a) * 44, 64 + Math.sin(a) * 44);
    ctx.lineTo(64 + Math.cos(a) * 52, 64 + Math.sin(a) * 52);
    ctx.stroke();
  }
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(64, 64);
  ctx.lineTo(64, 30);
  ctx.moveTo(64, 64);
  ctx.lineTo(88, 72);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStainedWindowTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 192;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 192);
  g.addColorStop(0.0, '#fff7d4');
  g.addColorStop(0.55, '#ffd478');
  g.addColorStop(1.0, '#e8963e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 192);
  ctx.strokeStyle = '#6c241c';
  ctx.lineWidth = 7;
  ctx.strokeRect(4, 4, 120, 184);
  ctx.beginPath();
  ctx.moveTo(64, 0);
  ctx.lineTo(64, 192);
  ctx.moveTo(0, 74);
  ctx.lineTo(128, 74);
  ctx.moveTo(0, 134);
  ctx.lineTo(128, 134);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFiveStarGeo(outerR = 0.34, innerR = 0.15, depth = 0.08) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const a = Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? outerR : innerR;
    const x = Math.cos(a) * rad;
    const y = Math.sin(a) * rad;
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1 });
  g.center();
  return g;
}

// Generate teardrop 360° vertical clothoid loop points (ZERO self-intersection via lateral shift!)
function makeVerticalLoopNodes(cx, baseY, cz, fwdX, fwdZ, rForward, rHeight, lateralShift, steps = 12, tag = 'loop') {
  const fwd = new THREE.Vector2(fwdX, fwdZ).normalize();
  const side = new THREE.Vector2(-fwd.y, fwd.x);
  const out = [];
  for (let i = 1; i < steps; i++) {
    const th = (i / steps) * Math.PI * 2;
    const f = Math.sin(th) * rForward * (0.86 + 0.14 * Math.cos(th));
    const h = (1 - Math.cos(th)) * 0.5 * rHeight;
    const lat = ((i / steps) - 0.5) * lateralShift;
    out.push({
      x: Number((cx + fwd.x * f + side.x * lat).toFixed(2)),
      y: Number((baseY + h).toFixed(2)),
      z: Number((cz + fwd.y * f + side.y * lat).toFixed(2)),
      bankDeg: 0,
      yawDeg: 0,
      pitchDeg: 0,
      zone: tag
    });
  }
  return out;
}

function buildRexRacerConfig() {
  const loopNodes = makeVerticalLoopNodes(46, 5.2, -60, 0, -1, 10.5, 27.5, -4.6, 12, 'loop');
  return {
    preset: 'rexRacer',
    closed: true,
    supportSpacingM: 12.5,
    mountainMode: 'tunnel',
    tunnelRadius: 4.6,
    stationIdx: 0,
    nodes: [
      { x: 24, y: 4.4, z: 26, bankDeg: 0, yawDeg: 96, pitchDeg: 0, isStation: true },
      { x: 48, y: 5.2, z: 20, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 54, y: 5.0, z: 2, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 48, y: 4.9, z: -18, bankDeg: 0, yawDeg: 0, pitchDeg: 0, zone: 'launch' },
      { x: 48, y: 5.0, z: -42, bankDeg: 0, yawDeg: 0, pitchDeg: 0, zone: 'launch' },
      ...loopNodes,
      { x: 38, y: 12.0, z: -86, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 14, y: 19.5, z: -96, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -16, y: 10.8, z: -97, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -42, y: 18.8, z: -90, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -56, y: 11.2, z: -68, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -56, y: 15.2, z: -38, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -52, y: 7.4, z: -12, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -46, y: 13.0, z: 12, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -28, y: 6.4, z: 28, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -4, y: 5.0, z: 29, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 12, y: 4.4, z: 27, bankDeg: 0, yawDeg: 0, pitchDeg: 0 }
    ]
  };
}

function buildCrimsonCometConfig() {
  const loopNodes = makeVerticalLoopNodes(48, 5.6, -64, 0, -1, 10.8, 28.0, -4.6, 12, 'loop');
  return {
    preset: 'crimsonComet',
    closed: true,
    supportSpacingM: 12.5,
    mountainMode: 'tunnel',
    tunnelRadius: 4.6,
    stationIdx: 0,
    nodes: [
      { x: 24, y: 4.4, z: 26, bankDeg: 0, yawDeg: 96, pitchDeg: 0, isStation: true },
      { x: 46, y: 14.5, z: 12, bankDeg: 0, yawDeg: 0, pitchDeg: 0, zone: 'lift' },
      { x: 54, y: 28.5, z: -8, bankDeg: 0, yawDeg: 0, pitchDeg: 0, zone: 'lift' },
      { x: 52, y: 37.0, z: -28, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 54, y: 18.0, z: -44, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 50, y: 5.6, z: -54, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      ...loopNodes,
      { x: 36, y: 13.0, z: -86, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 10, y: 20.5, z: -96, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -18, y: 11.5, z: -97, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -44, y: 18.5, z: -88, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -56, y: 12.8, z: -60, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -54, y: 7.8, z: -32, bankDeg: 0, yawDeg: 0, pitchDeg: 0, zone: 'neon' },
      { x: -54, y: 7.2, z: -10, bankDeg: 0, yawDeg: 0, pitchDeg: 0, zone: 'neon' },
      { x: -50, y: 7.8, z: 12, bankDeg: 0, yawDeg: 0, pitchDeg: 0, zone: 'neon' },
      { x: -30, y: 12.2, z: 30, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -8, y: 5.8, z: 32, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 12, y: 4.4, z: 27, bankDeg: 0, yawDeg: 0, pitchDeg: 0 }
    ]
  };
}

function cloneConfig(cfg) {
  return {
    preset: cfg.preset === 'crimsonComet' ? 'crimsonComet' : 'rexRacer',
    closed: Boolean(cfg.closed),
    supportSpacingM: THREE.MathUtils.clamp(Number(cfg.supportSpacingM) || 12.5, 6.0, 24.0),
    mountainMode: cfg.mountainMode === 'over' ? 'over' : 'tunnel',
    tunnelRadius: THREE.MathUtils.clamp(Number(cfg.tunnelRadius) || 4.6, 3.4, 6.5),
    stationIdx: typeof cfg.stationIdx === 'number' ? cfg.stationIdx : -1,
    nodes: (cfg.nodes || []).map((n) => ({
      x: Number(n.x) || 0,
      y: THREE.MathUtils.clamp(Number(n.y) || 4.4, 1.8, 48.0),
      z: Number(n.z) || 0,
      bankDeg: THREE.MathUtils.clamp(Number(n.bankDeg) || 0, -65, 65),
      yawDeg: Number(n.yawDeg) || 0,
      pitchDeg: THREE.MathUtils.clamp(Number(n.pitchDeg) || 0, -65, 65),
      isStation: Boolean(n.isStation),
      zone: n.zone || ''
    }))
  };
}

/**
 * Dual-Theme Switchable Signature Roller Coaster System:
 *  - Preset A (`rexRacer`): 抱抱龙冲天赛车（大人版）· 圣诞联名版
 *      Tangerine Hot-Wheels wide flange track, lavender-purple supports & 360° vertical loop,
 *      colossal Red Space Crane Christmas Rocket Dome, sequential "GO" LSM launch arches & Rex entrance arch!
 *  - Preset B (`crimsonComet`): 绯红彗星 · 极速3D过山车
 *      Glossy crimson tubular steel spine-truss track, crisp white pillars, soaring 37m lift hill,
 *      massive crimson 360° vertical loop & glowing Rainbow Neon Arch Tunnel!
 *  Both feature:
 *  - Inversion-safe Parallel-Transport (Bishop) framing for silky 360° vertical loops
 *  - Authentic sculpted 5-car Intamin/Mack-style modern launch coaster train with festive wreaths/gingerbread accents
 *  - Luxury zero-clipping Victorian Station Pavilion (`4.76m` clear slot) + full custom builder & mountain auto-tunneling!
 */
export function createChristmasRollerCoaster(haloTexture) {
  const group = new THREE.Group();
  const trackRoot = new THREE.Group();
  const themePropsRoot = new THREE.Group();
  const trainRoot = new THREE.Group();
  group.add(trackRoot, themePropsRoot, trainRoot);

  // Shared Dynamic Materials (swapped cleanly between themes!)
  const mainTrackMat = new THREE.MeshStandardMaterial({ color: 0xff7426, emissive: 0x3a1404, emissiveIntensity: 0.25, roughness: 0.28, metalness: 0.35 });
  const loopTrackMat = new THREE.MeshStandardMaterial({ color: 0x7e74d6, emissive: 0x1a1540, emissiveIntensity: 0.22, roughness: 0.26, metalness: 0.58 });
  const supportMat = new THREE.MeshStandardMaterial({ color: 0x8b7bd8, roughness: 0.42, metalness: 0.42 });
  const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x3a3242, roughness: 0.42, metalness: 0.62 });
  const chromeRailMat = new THREE.MeshStandardMaterial({ color: 0xf4f7ff, emissive: 0x222c3d, emissiveIntensity: 0.22, roughness: 0.14, metalness: 0.92 });
  const goldTrimMat = new THREE.MeshStandardMaterial({ color: 0xffd76c, emissive: 0x8a5a0c, emissiveIntensity: 0.72, roughness: 0.20, metalness: 0.88 });
  const carHullMat = new THREE.MeshStandardMaterial({ color: 0x4cd946, emissive: 0x124212, emissiveIntensity: 0.36, roughness: 0.22, metalness: 0.42 });
  const carAccentMat = new THREE.MeshStandardMaterial({ color: 0x1a9ad6, emissive: 0x0a344c, emissiveIntensity: 0.35, roughness: 0.22, metalness: 0.48 });
  const carSeatMat = new THREE.MeshStandardMaterial({ color: 0x22262e, roughness: 0.68 });
  const restraintMat = new THREE.MeshStandardMaterial({ color: 0xdbe2ec, roughness: 0.26, metalness: 0.78 });
  const concreteMat = new THREE.MeshStandardMaterial({ color: 0xc8ced8, roughness: 0.85 });
  const snowCapMat = new THREE.MeshStandardMaterial({ color: 0xf4f8ff, emissive: 0x243044, emissiveIntensity: 0.14, roughness: 0.55 });
  const timberMat = new THREE.MeshStandardMaterial({ color: 0x734427, roughness: 0.76 });
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x2f4158, roughness: 0.58, metalness: 0.18 });
  const stonePortalMat = new THREE.MeshStandardMaterial({ color: 0x6e7684, roughness: 0.82 });
  const tunnelLinerMat = new THREE.MeshStandardMaterial({ color: 0x161a24, roughness: 0.92, side: THREE.BackSide });
  const warmBulbMat = new THREE.MeshStandardMaterial({ color: 0xfff5cf, emissive: 0xffd166, emissiveIntensity: 1.9, roughness: 0.20 });
  const ledHeadMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff0c8, emissiveIntensity: 2.2, roughness: 0.15 });
  const pineMat = new THREE.MeshStandardMaterial({ color: 0x164c2c, roughness: 0.82 });
  const redBaubleMat = new THREE.MeshStandardMaterial({ color: 0xe6293d, emissive: 0x4f0710, emissiveIntensity: 0.42, roughness: 0.2, metalness: 0.45 });

  const signTexRex = createStationSignTexture("REX'S RACER · CHRISTMAS", '★ 抱抱龙冲天赛车（圣诞版）★', '#d95b16', '#ffe066');
  const signTexComet = createStationSignTexture('CRIMSON COMET · 3D', '★ 绯红彗星 · 极速过山车 ★', '#8f1620', '#ffd878');
  const stationSignMat = new THREE.MeshStandardMaterial({ map: signTexRex, emissive: 0x5c2410, emissiveMap: signTexRex, emissiveIntensity: 0.52, roughness: 0.34 });
  const clockTex = createStationClockTexture();
  const clockMat = new THREE.MeshStandardMaterial({ map: clockTex, emissive: 0xffe2a0, emissiveIntensity: 0.38, roughness: 0.28 });
  const stainedWinTex = createStainedWindowTexture();
  const stainedWinMat = new THREE.MeshStandardMaterial({ map: stainedWinTex, emissive: 0xffc668, emissiveMap: stainedWinTex, emissiveIntensity: 1.2, roughness: 0.24 });
  const goYellowTex = createGoArchTexture('#ffcf24', '#1d2228');
  const goGreenTex = createGoArchTexture('#4ef058', '#152018');
  const bannerTex = createCheckeredBannerTexture();

  function syncThemePalette(preset) {
    if (preset === 'crimsonComet') {
      mainTrackMat.color.setHex(0xc81c28); mainTrackMat.emissive.setHex(0x3a070c); mainTrackMat.metalness = 0.56;
      loopTrackMat.color.setHex(0xc81c28); loopTrackMat.emissive.setHex(0x3a070c);
      supportMat.color.setHex(0xf2f5fa); supportMat.metalness = 0.25;
      carHullMat.color.setHex(0x1f283a); carHullMat.emissive.setHex(0x0c1426);
      carAccentMat.color.setHex(0xe8be4a); carAccentMat.emissive.setHex(0x6e520e);
      stationSignMat.map = signTexComet; stationSignMat.emissiveMap = signTexComet; stationSignMat.needsUpdate = true;
    } else {
      mainTrackMat.color.setHex(0xff7426); mainTrackMat.emissive.setHex(0x3c1504); mainTrackMat.metalness = 0.32;
      loopTrackMat.color.setHex(0x7e74d6); loopTrackMat.emissive.setHex(0x1e1848);
      supportMat.color.setHex(0x8e7ee0); supportMat.metalness = 0.42;
      carHullMat.color.setHex(0x4ed948); carHullMat.emissive.setHex(0x144612);
      carAccentMat.color.setHex(0x1aa4de); carAccentMat.emissive.setHex(0x0c3d58);
      stationSignMat.map = signTexRex; stationSignMat.emissiveMap = signTexRex; stationSignMat.needsUpdate = true;
    }
  }

  const RAIL_HALF = 1.48;
  const worldUp = new THREE.Vector3(0, 1, 0);
  const rotMat = new THREE.Matrix4();
  const dummyMat = new THREE.Matrix4();
  const qIdentity = new THREE.Quaternion();
  const sVec = new THREE.Vector3();
  const tmpAxis = new THREE.Vector3(0, 1, 0);
  const downRay = new THREE.Raycaster();
  const downDir = new THREE.Vector3(0, -1, 0);

  // =========================================================================
  // LUXURY ZERO-CLIPPING VICTORIAN CHRISTMAS STATION PAVILION
  // =========================================================================
  function buildStationModel(isGhost = false, stationWorldY = 4.4) {
    const sg = new THREE.Group();
    const stLen = 15.2;
    const slotHalfW = 2.38; // 4.76m clear channel vs 2.96m rails / 2.66m cars -> ZERO clipping!
    const platW = 2.55;
    const deckY = -0.22;
    const halfLen = stLen * 0.5;

    const mDeck = isGhost ? new THREE.MeshBasicMaterial({ color: 0xffe082, transparent: true, opacity: 0.42 }) : timberMat;
    const mTrim = isGhost ? new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.55 }) : goldTrimMat;
    const mMain = isGhost ? new THREE.MeshBasicMaterial({ color: 0xef5350, transparent: true, opacity: 0.48 }) : mainTrackMat;
    const mRoof = isGhost ? new THREE.MeshBasicMaterial({ color: 0x64b5f6, transparent: true, opacity: 0.40 }) : slateMat;
    const mSnow = isGhost ? new THREE.MeshBasicMaterial({ color: 0xe3f2fd, transparent: true, opacity: 0.48 }) : snowCapMat;
    const mWin = isGhost ? new THREE.MeshBasicMaterial({ color: 0xfff59d, transparent: true, opacity: 0.45 }) : stainedWinMat;
    const mSteel = isGhost ? new THREE.MeshBasicMaterial({ color: 0x90a4ae, transparent: true, opacity: 0.35 }) : darkSteelMat;

    if (isGhost) {
      [-RAIL_HALF, RAIL_HALF].forEach((rx) => {
        const gr = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, stLen + 2.4), mTrim);
        gr.position.set(rx, 0, 0);
        sg.add(gr);
      });
    }

    [-1, 1].forEach((side) => {
      const platX = side * (slotHalfW + platW * 0.5);
      const outerX = side * (slotHalfW + platW - 0.16);
      const deck = new THREE.Mesh(new THREE.BoxGeometry(platW, 0.36, stLen), mDeck);
      deck.position.set(platX, deckY, 0);
      deck.receiveShadow = !isGhost;
      sg.add(deck);

      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.12, stLen), mTrim);
      curb.position.set(side * (slotHalfW + 0.12), deckY + 0.23, 0);
      const railTop = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, stLen), mTrim);
      railTop.position.set(outerX, deckY + 1.05, 0);
      sg.add(curb, railTop);

      if (!isGhost) {
        for (let bz = -6.2; bz <= 6.2; bz += 1.04) {
          const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 0.80, 8), mTrim);
          bal.position.set(outerX, deckY + 0.58, bz);
          sg.add(bal);
        }
        [-3.6, 3.6].forEach((wz) => {
          const wall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.5, 4.2), mMain);
          wall.position.set(outerX, deckY + 1.95, wz);
          const win = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.25, 2.8), mWin);
          win.position.set(outerX, deckY + 2.28, wz);
          const winFrame = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 3.1), snowCapMat);
          winFrame.position.set(outerX, deckY + 1.12, wz);
          sg.add(wall, win, winFrame);
        });
      }

      [-6.8, 0, 6.8].forEach((cz) => {
        const pierH = Math.max(2.0, stationWorldY + 1.6);
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.46, pierH, 0.46), mSteel);
        pier.position.set(platX + side * 0.55, deckY - pierH * 0.5, cz);
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.25, 4.9, 10), mMain);
        col.position.set(outerX - side * 0.15, deckY + 2.62, cz);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.22, 0.50), mTrim);
        cap.position.set(outerX - side * 0.15, deckY + 5.10, cz);
        sg.add(pier, col, cap);
        if (!isGhost) {
          const lan = new THREE.Mesh(new THREE.SphereGeometry(0.25, 10, 8), warmBulbMat);
          lan.position.set(side * (slotHalfW + 0.48), deckY + 4.18, cz);
          const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.72, 6), mTrim);
          stem.position.set(side * (slotHalfW + 0.48), deckY + 4.62, cz);
          sg.add(lan, stem);
        }
      });
    });

    if (!isGhost) {
      const stairCount = Math.max(4, Math.min(12, Math.round(stationWorldY / 0.46)));
      for (let s = 0; s < stairCount; s++) {
        const step = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.22, 0.56), timberMat);
        step.position.set(-(slotHalfW + platW + 0.50 + s * 0.42), deckY - s * 0.46, 0);
        step.rotation.y = Math.PI / 2;
        sg.add(step);
      }
    }

    const roofHalfSpan = slotHalfW + platW + 0.55;
    const roofRise = 2.15;
    const roofPitch = Math.atan2(roofRise, roofHalfSpan);
    const roofSlopeLen = roofHalfSpan / Math.cos(roofPitch);
    [-1, 1].forEach((side) => {
      const panel = new THREE.Mesh(new THREE.BoxGeometry(roofSlopeLen, 0.28, stLen + 1.6), mRoof);
      panel.position.set(side * (roofHalfSpan * 0.5), deckY + 5.10 + roofRise * 0.5, 0);
      panel.rotation.z = -side * roofPitch;
      const snowLayer = new THREE.Mesh(new THREE.BoxGeometry(roofSlopeLen + 0.14, 0.24, stLen + 1.7), mSnow);
      snowLayer.position.set(side * (roofHalfSpan * 0.5), deckY + 5.32 + roofRise * 0.5, 0);
      snowLayer.rotation.z = -side * roofPitch;
      sg.add(panel, snowLayer);
    });
    const ridgeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, stLen + 1.8, 10), mTrim);
    ridgeCap.rotation.x = Math.PI / 2;
    ridgeCap.position.set(0, deckY + 5.26 + roofRise, 0);
    sg.add(ridgeCap);

    if (!isGhost) {
      [-halfLen, halfLen].forEach((pz) => {
        const header = new THREE.Mesh(new THREE.BoxGeometry(slotHalfW * 2 + 1.2, 0.55, 0.40), snowCapMat);
        header.position.set(0, deckY + 5.05, pz);
        const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.16, 8, 18), pineMat);
        wreath.position.set(0, deckY + 5.02, pz + (pz > 0 ? 0.26 : -0.26));
        const bow = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), redBaubleMat);
        bow.position.set(0, deckY + 4.35, pz + (pz > 0 ? 0.30 : -0.30));
        sg.add(header, wreath, bow);
      });
      const frontSign = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.48, 0.26), stationSignMat);
      frontSign.position.set(0, deckY + 6.08, halfLen + 0.22);
      const backSign = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.48, 0.26), stationSignMat);
      backSign.position.set(0, deckY + 6.08, -halfLen - 0.22);
      const sideSign = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.44, 0.24), stationSignMat);
      sideSign.rotation.y = -Math.PI / 2;
      sideSign.position.set(-(slotHalfW + platW - 0.08), deckY + 5.65, 0);
      const clockDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.88, 0.24, 20), clockMat);
      clockDisc.rotation.z = Math.PI / 2;
      clockDisc.position.set(-(slotHalfW + platW - 0.02), deckY + 7.05, 0);
      sg.add(frontSign, backSign, sideSign, clockDisc);
    }
    return sg;
  }

  // =========================================================================
  // REAL MODERN SCULPTED 5-CAR INTAMIN/MACK-STYLE LAUNCH COASTER TRAIN
  // =========================================================================
  const cars = [];
  const animalRiders = [];
  let ridersActive = true;
  let rideStage = 1;
  const starGeo = createFiveStarGeo(0.32, 0.14, 0.06);
  const wheelGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.16, 12);

  function buildModernCar(carIdx) {
    const isLead = carIdx === 0;
    const isTail = carIdx === 4;
    const car = new THREE.Group();

    // Articulated Steel Bogie Chassis + Triple Wheel Sets (Road + Side-Friction + Up-Stop!)
    const spineChassis = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.20, 2.75), darkSteelMat);
    spineChassis.position.set(0, 0.18, 0);
    car.add(spineChassis);

    [-1, 1].forEach((side) => {
      const railAx = side * RAIL_HALF;
      [-0.86, 0.86].forEach((wz) => {
        const roadW = new THREE.Mesh(wheelGeo, carSeatMat);
        roadW.rotation.z = Math.PI / 2;
        roadW.position.set(railAx, 0.22, wz);
        const upW = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.12, 10), restraintMat);
        upW.rotation.z = Math.PI / 2;
        upW.position.set(railAx, -0.18, wz);
        const bogieArm = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.56, 0.36), darkSteelMat);
        bogieArm.position.set(railAx, 0.04, wz);
        car.add(roadW, upW, bogieArm);
      });
    });

    // Sleek Sculpted Fiberglass Side Pods & Floor Pan
    const floorPan = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.18, 2.65), carHullMat);
    floorPan.position.set(0, 0.36, 0);
    car.add(floorPan);
    [-1.12, 1.12].forEach((sx) => {
      const pod = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 2.08, 6, 12), carHullMat);
      pod.rotation.x = Math.PI / 2;
      pod.scale.set(0.82, 1.0, 1.18);
      pod.position.set(sx, 0.62, 0);
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.11, 2.38), carAccentMat);
      stripe.position.set(sx + (sx > 0 ? 0.16 : -0.16), 0.68, 0);
      const ledStrip = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.06, 2.20), ledHeadMat);
      ledStrip.position.set(sx + (sx > 0 ? 0.18 : -0.18), 0.48, 0);
      car.add(pod, stripe, ledStrip);
    });

    // Contoured 2-Across Bucket Seats + Ergonomic U-Shaped Restraint Bars
    [-0.50, 0.50].forEach((seatX) => {
      const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.18, 0.72), carSeatMat);
      cushion.position.set(seatX, 0.54, -0.18);
      const backrest = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.56, 6, 10), carSeatMat);
      backrest.scale.set(1.08, 1.0, 0.36);
      backrest.position.set(seatX, 0.96, -0.62);
      backrest.rotation.x = -0.16;
      const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.18), carAccentMat);
      headrest.position.set(seatX, 1.38, -0.72);
      // Ergonomic U-Bar Lap/Shoulder Restraint visible in FPV!
      const uBar = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.048, 8, 16, Math.PI), restraintMat);
      uBar.position.set(seatX, 0.92, 0.16);
      uBar.rotation.x = 0.58;
      car.add(cushion, backrest, headrest, uBar);
    });

    if (isLead) {
      // Aerodynamic Hypercar-Inspired Sculpted Nose Cone
      const noseBase = new THREE.Mesh(new THREE.BoxGeometry(2.38, 0.44, 1.55), carAccentMat);
      noseBase.position.set(0, 0.52, 1.48);
      const noseCowl = new THREE.Mesh(new THREE.SphereGeometry(1.18, 18, 12), carHullMat);
      noseCowl.scale.set(1.02, 0.46, 1.36);
      noseCowl.position.set(0, 0.66, 1.38);
      const splitter = new THREE.Mesh(new THREE.BoxGeometry(2.48, 0.10, 0.45), chromeRailMat);
      splitter.position.set(0, 0.30, 2.38);
      const windBrow = new THREE.Mesh(new THREE.BoxGeometry(1.92, 0.14, 0.65), carAccentMat);
      windBrow.position.set(0, 0.96, 1.05);
      windBrow.rotation.x = 0.36;

      // Twin Integrated LED DRL Headlight Blades
      [-0.78, 0.78].forEach((hx) => {
        const drl = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.09, 0.24), ledHeadMat);
        drl.position.set(hx, 0.64, 2.36);
        drl.rotation.y = hx > 0 ? -0.32 : 0.32;
        car.add(drl);
        if (haloTexture) {
          const sp = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: haloTexture, color: 0xfff0c2, transparent: true, opacity: 0.68, depthWrite: false })
          );
          sp.scale.set(2.4, 2.4, 1);
          sp.position.set(hx, 0.64, 2.55);
          car.add(sp);
        }
      });

      // Tasteful Festive Evergreen Wreath & Golden Star Crest on Nose
      const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.075, 8, 16), pineMat);
      wreath.position.set(0, 0.80, 2.22);
      wreath.rotation.x = -0.38;
      const bow = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), redBaubleMat);
      bow.position.set(0, 0.56, 2.35);
      const star = new THREE.Mesh(starGeo, goldTrimMat);
      star.position.set(0, 1.08, 1.24);
      star.rotation.x = -0.35;

      car.add(noseBase, noseCowl, splitter, windBrow, wreath, bow, star);
    }

    if (isTail) {
      // Sleek Rear Aerodynamic Spoiler Wing
      [-0.95, 0.95].forEach((wx) => {
        const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.72, 0.45), carAccentMat);
        pylon.position.set(wx, 1.08, -1.16);
        car.add(pylon);
      });
      const wing = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.12, 0.58), carHullMat);
      wing.position.set(0, 1.44, -1.24);
      wing.rotation.x = -0.22;
      car.add(wing);
    }

    // Seat cheerful refined festive riders!
    const riderKinds = [
      ['santa', 'gingerbread'],
      ['elf', 'polar'],
      ['paddington', 'gingerbread'],
      ['santa', 'elf'],
      ['polar', 'gingerbread']
    ][carIdx] || ['santa', 'gingerbread'];

    const riderHolder = new THREE.Group();
    const rL = buildRefinedRider(riderKinds[0], 0xd92638);
    rL.position.set(-0.50, 0.60, -0.22);
    const rR = buildRefinedRider(riderKinds[1], 0x248232);
    rR.position.set(0.50, 0.60, -0.22);
    riderHolder.add(rL, rR);
    riderHolder.visible = ridersActive;
    car.add(riderHolder);
    animalRiders.push(riderHolder);

    return car;
  }

  const CAR_COUNT = 5;
  for (let c = 0; c < CAR_COUNT; c++) {
    const car = buildModernCar(c);
    trainRoot.add(car);
    cars.push(car);
  }

  // =========================================================================
  // SIGNATURE SET-PIECES (`rexRacer` Rocket Dome + GO Arches + Entrance Arch)
  // =========================================================================
  function buildRexSetPieces() {
    // 1. Colossal Red Space Crane Christmas Rocket Dome (x=62, z=-34)
    const rocket = new THREE.Group();
    rocket.position.set(62, 0.0, -34);
    const redMat = new THREE.MeshStandardMaterial({ color: 0xcf2e24, roughness: 0.34, metalness: 0.30 });
    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xdff6ff,
      emissive: 0x3b6e88,
      emissiveIntensity: 0.28,
      transparent: true,
      opacity: 0.34,
      roughness: 0.08,
      metalness: 0.25
    });

    const baseHull = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 7.2, 8.8, 24), redMat);
    baseHull.position.y = 4.4;
    const collar = new THREE.Mesh(new THREE.TorusGeometry(5.65, 0.38, 10, 28), goldTrimMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 8.8;
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(4.4, 5.6, 13.5, 24, 1, false), glassMat);
    dome.position.y = 15.5;
    const noseCone = new THREE.Mesh(new THREE.ConeGeometry(4.4, 6.2, 24), redMat);
    noseCone.position.y = 25.3;
    const noseBand = new THREE.Mesh(new THREE.TorusGeometry(4.42, 0.28, 8, 24), goldTrimMat);
    noseBand.rotation.x = Math.PI / 2;
    noseBand.position.y = 22.3;
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.32, 3.0, 10), goldTrimMat);
    spire.position.y = 29.2;
    rocket.add(baseHull, collar, dome, noseCone, noseBand, spire);

    // 3 Swept Red Rocket Fins
    for (let f = 0; f < 3; f++) {
      const ang = (f / 3) * Math.PI * 2 + 0.4;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.95, 9.6, 5.2), redMat);
      fin.position.set(Math.cos(ang) * 7.6, 4.4, Math.sin(ang) * 7.6);
      fin.rotation.y = -ang + Math.PI / 2;
      fin.rotation.x = 0.22;
      rocket.add(fin);
    }

    // Inner Vertical Red Lattice Tower + Festive Floating Christmas Ornaments & Gingerbread Charm!
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.35, 13.2, 6, 4, true), new THREE.MeshStandardMaterial({ color: 0xe63946, wireframe: true }));
    tower.position.y = 15.4;
    rocket.add(tower);
    const baubleColors = [0xff4d6d, 0xffd166, 0x4ef088, 0x48cae4, 0xc77dff];
    for (let k = 0; k < 24; k++) {
      const a = (k / 24) * Math.PI * 6;
      const r = 1.6 + (k % 3) * 1.0;
      const b = new THREE.Mesh(
        new THREE.SphereGeometry(0.75 + (k % 2) * 0.28, 10, 8),
        new THREE.MeshStandardMaterial({ color: baubleColors[k % baubleColors.length], emissive: baubleColors[k % baubleColors.length], emissiveIntensity: 0.35, roughness: 0.22, metalness: 0.4 })
      );
      b.position.set(Math.cos(a) * r, 10.2 + (k / 24) * 9.5, Math.sin(a) * r);
      rocket.add(b);
    }
    themePropsRoot.add(rocket);

    // 2. Sequential "GO" LSM Booster Launch Arches along x=48, z=-22, -31, -40
    [
      { z: -22, tex: goGreenTex },
      { z: -31, tex: goYellowTex },
      { z: -40, tex: goGreenTex }
    ].forEach((cfg) => {
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(3.65, 0.56, 8, 22, Math.PI),
        new THREE.MeshStandardMaterial({ map: cfg.tex, emissive: 0x382800, emissiveMap: cfg.tex, emissiveIntensity: 0.55, roughness: 0.32 })
      );
      arch.position.set(48, 5.2, cfg.z);
      themePropsRoot.add(arch);
    });

    // 3. Orange Inverted-U Checkered Entrance Arch (`REX'S RACER`) beside Station
    const ent = new THREE.Group();
    ent.position.set(18.5, 0.1, 35.5);
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xff6d24, roughness: 0.36 });
    const archU = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.58, 10, 20, Math.PI), orangeMat);
    archU.position.y = 3.2;
    [-3.6, 3.6].forEach((ex) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.68, 3.4, 12), orangeMat);
      leg.position.set(ex, 1.7, 0);
      ent.add(leg);
    });
    const banner = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 2.1),
      new THREE.MeshStandardMaterial({ map: bannerTex, side: THREE.DoubleSide, emissive: 0x381808, emissiveMap: bannerTex, emissiveIntensity: 0.42 })
    );
    banner.position.set(0, 6.2, 0.4);
    const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.75, 0.18, 8, 16), pineMat);
    wreath.position.set(0, 4.4, 0.5);
    ent.add(archU, banner, wreath);
    themePropsRoot.add(ent);
  }

  // =========================================================================
  // DYNAMIC CONFIG, PARALLEL-TRANSPORT FRAMES & MOUNTAIN OVER/AUTO-TUNNEL
  // =========================================================================
  let mountainMeshes = [];
  let activeConfig = loadInitialConfig();
  let curve = null;
  let totalTrackLength = 1;
  let carSpacingU = 0.01;
  let ptFrames = null; // { pos, tan, right, up, count }
  let stationNodePos = new THREE.Vector3(24, 4.4, 26);
  let stationU = 0.0;
  let stationEnabled = true;
  let activeTunnelCount = 0;
  let controlBankDegs = [];

  // Physics & Dispatch State
  let progressU = 0.018;
  let trainState = 'running';
  let speedMps = 18.0;
  let cycleElapsed = 0;
  let stationDwell = 0;
  let speedMultiplier = 1.0;

  const GRAVITY = 52.0;
  const DRAG = 0.018;
  const MIN_SPEED_MPS = 15.0;
  const MAX_SPEED_MPS = 64.0;
  const LIFT_SPEED_MPS = 16.0;
  const DISPATCH_PERIOD_S = 30.0;
  const MIN_STATION_WAIT_S = 4.5;

  function loadInitialConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.nodes) && parsed.nodes.length >= 2 && parsed.preset) {
          return cloneConfig(parsed);
        }
      }
    } catch (_) {}
    return buildRexRacerConfig();
  }

  function saveConfigNow() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(activeConfig));
      return true;
    } catch (_) {
      return false;
    }
  }

  function clearGroup(grp) {
    while (grp.children.length > 0) grp.remove(grp.children[0]);
  }

  function ensureMountainOrigIndices() {
    for (const m of mountainMeshes) {
      if (!m || !m.geometry) continue;
      if (!m.geometry.userData.coasterOrigIndex && m.geometry.index) {
        m.geometry.userData.coasterOrigIndex = new Uint32Array(m.geometry.index.array);
      }
    }
  }

  function restoreMountainIndices() {
    for (const m of mountainMeshes) {
      if (!m || !m.geometry || !m.geometry.userData.coasterOrigIndex) continue;
      m.geometry.setIndex(new THREE.BufferAttribute(new Uint32Array(m.geometry.userData.coasterOrigIndex), 1));
    }
  }

  function queryMountainSurfaceY(x, z) {
    if (!mountainMeshes.length) return null;
    downRay.set(new THREE.Vector3(x, 120, z), downDir);
    const hits = downRay.intersectObjects(mountainMeshes, false);
    return hits.length ? hits[0].point.y : null;
  }

  function carveMountainTunnels(undergroundPts, radius) {
    if (!undergroundPts.length || !mountainMeshes.length) return;
    const rSq = radius * radius;
    const vPos = new THREE.Vector3();
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const pt of undergroundPts) {
      if (pt.x < minX) minX = pt.x; if (pt.x > maxX) maxX = pt.x;
      if (pt.y < minY) minY = pt.y; if (pt.y > maxY) maxY = pt.y;
      if (pt.z < minZ) minZ = pt.z; if (pt.z > maxZ) maxZ = pt.z;
    }
    minX -= radius + 2; maxX += radius + 2;
    minY -= radius + 2; maxY += radius + 2;
    minZ -= radius + 2; maxZ += radius + 2;

    for (const m of mountainMeshes) {
      const geo = m.geometry;
      if (!geo || !geo.userData.coasterOrigIndex) continue;
      m.updateMatrixWorld(true);
      const posAttr = geo.attributes.position;
      const orig = geo.userData.coasterOrigIndex;
      const cutVert = new Uint8Array(posAttr.count);
      let anyCut = false;
      for (let i = 0; i < posAttr.count; i++) {
        vPos.fromBufferAttribute(posAttr, i).applyMatrix4(m.matrixWorld);
        if (vPos.x < minX || vPos.x > maxX || vPos.z < minZ || vPos.z > maxZ || vPos.y < minY || vPos.y > maxY) continue;
        for (let k = 0; k < undergroundPts.length; k++) {
          const tp = undergroundPts[k];
          const dx = vPos.x - tp.x, dz = vPos.z - tp.z, dy = vPos.y - tp.y;
          if (dx * dx + dz * dz < rSq && Math.abs(dy) < radius * 1.45) {
            cutVert[i] = 1; anyCut = true; break;
          }
        }
      }
      if (anyCut) {
        const kept = [];
        for (let t = 0; t < orig.length; t += 3) {
          const a = orig[t], b = orig[t + 1], c = orig[t + 2];
          if (cutVert[a] || cutVert[b] || cutVert[c]) continue;
          kept.push(a, b, c);
        }
        geo.setIndex(kept);
      }
    }
  }

  function spawnTunnelPortal(pos, tan, right, up, radius) {
    const pg = new THREE.Group();
    rotMat.makeBasis(right, up, tan);
    pg.quaternion.setFromRotationMatrix(rotMat);
    pg.position.copy(pos);
    const arch = new THREE.Mesh(new THREE.TorusGeometry(radius * 0.90, 0.56, 10, 22, Math.PI * 1.15), stonePortalMat);
    arch.rotation.z = -Math.PI * 0.075;
    arch.position.y = 0.25;
    const keystone = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.95, 0.92), concreteMat);
    keystone.position.set(0, radius * 0.92 + 0.25, 0);
    const snowCrown = new THREE.Mesh(new THREE.BoxGeometry(radius * 1.65, 0.34, 1.05), snowCapMat);
    snowCrown.position.set(0, radius * 0.92 + 0.80, 0);
    const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.16, 8, 16), pineMat);
    wreath.position.set(0, radius * 0.92 + 0.25, 0.52);
    pg.add(arch, keystone, snowCrown, wreath);
    [-1, 1].forEach((side) => {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(1.15, radius * 1.15, 1.2), stonePortalMat);
      pier.position.set(side * radius * 0.88, 0.05, 0);
      const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), warmBulbMat);
      lamp.position.set(side * radius * 0.88, radius * 0.42, 0.72);
      pg.add(pier, lamp);
    });
    trackRoot.add(pg);
  }

  function interpolateBankRad(u) {
    if (!controlBankDegs.length) return 0;
    const n = controlBankDegs.length;
    const f = THREE.MathUtils.clamp(u, 0, 1) * (activeConfig.closed ? n : Math.max(1, n - 1));
    const i0 = Math.floor(f) % n;
    const i1 = activeConfig.closed ? (i0 + 1) % n : Math.min(n - 1, i0 + 1);
    const frac = f - Math.floor(f);
    return THREE.MathUtils.degToRad(THREE.MathUtils.lerp(controlBankDegs[i0], controlBankDegs[i1], frac));
  }

  // Inversion-Safe Parallel-Transport (Bishop) Frame Table for silky 360° vertical loops!
  function buildParallelTransportFrames(count) {
    const pos = [];
    const tan = [];
    const right = [];
    const up = [];
    const qStep = new THREE.Quaternion();

    for (let i = 0; i < count; i++) {
      const u = i / (activeConfig.closed ? count : Math.max(1, count - 1));
      pos.push(curve.getPointAt(u));
      tan.push(curve.getTangentAt(u).normalize());
    }

    let u0 = new THREE.Vector3(0, 1, 0);
    if (Math.abs(tan[0].dot(u0)) > 0.92) u0.set(1, 0, 0);
    const r0 = new THREE.Vector3().crossVectors(tan[0], u0).normalize();
    u0.crossVectors(r0, tan[0]).normalize();
    right.push(r0.clone());
    up.push(u0.clone());

    for (let i = 1; i < count; i++) {
      qStep.setFromUnitVectors(tan[i - 1], tan[i]);
      const ui = up[i - 1].clone().applyQuaternion(qStep).normalize();
      const ri = new THREE.Vector3().crossVectors(tan[i], ui).normalize();
      ui.crossVectors(ri, tan[i]).normalize();
      right.push(ri);
      up.push(ui);
    }

    // Smoothly distribute residual twist on closed loops so start & end meet seamlessly
    if (activeConfig.closed && count > 4) {
      qStep.setFromUnitVectors(tan[count - 1], tan[0]);
      const endUp = up[count - 1].clone().applyQuaternion(qStep).normalize();
      const dot = THREE.MathUtils.clamp(endUp.dot(up[0]), -1, 1);
      let twistErr = Math.acos(dot);
      if (new THREE.Vector3().crossVectors(endUp, up[0]).dot(tan[0]) < 0) twistErr = -twistErr;
      if (Math.abs(twistErr) > 0.002) {
        for (let i = 0; i < count; i++) {
          const corr = twistErr * (i / count);
          right[i].applyAxisAngle(tan[i], corr);
          up[i].applyAxisAngle(tan[i], corr);
        }
      }
    }

    return { pos, tan, right, up, count };
  }

  function sampleFrame(u, outPos, outTan, outRight, outUp, forceLevel = false) {
    if (!curve || !ptFrames) {
      outPos.set(0, 4.4, 0); outTan.set(0, 0, 1); outRight.set(1, 0, 0); outUp.set(0, 1, 0);
      return;
    }
    const cu = activeConfig.closed ? THREE.MathUtils.euclideanModulo(u, 1) : THREE.MathUtils.clamp(u, 0, 1);
    const n = ptFrames.count;
    const f = cu * (activeConfig.closed ? n : Math.max(1, n - 1));
    const i0 = Math.floor(f) % n;
    const i1 = activeConfig.closed ? (i0 + 1) % n : Math.min(n - 1, i0 + 1);
    const frac = f - Math.floor(f);

    outPos.lerpVectors(ptFrames.pos[i0], ptFrames.pos[i1], frac);
    outTan.lerpVectors(ptFrames.tan[i0], ptFrames.tan[i1], frac).normalize();
    outUp.lerpVectors(ptFrames.up[i0], ptFrames.up[i1], frac);
    outRight.crossVectors(outTan, outUp).normalize();
    outUp.crossVectors(outRight, outTan).normalize();

    const nearStation = stationEnabled && (
      Math.abs(cu - stationU) < 0.025 ||
      (activeConfig.closed && Math.abs(cu - stationU) > 0.975)
    );
    if (!forceLevel && !nearStation) {
      const userBank = interpolateBankRad(cu);
      let naturalBank = 0;
      if (outUp.y > 0.45) {
        const cuNext = activeConfig.closed ? THREE.MathUtils.euclideanModulo(cu + 0.006, 1) : Math.min(1, cu + 0.006);
        const nextTan = curve.getTangentAt(cuNext).normalize();
        const turnCurv = nextTan.sub(outTan).dot(outRight);
        naturalBank = THREE.MathUtils.clamp(-turnCurv * 2.2, -0.38, 0.38);
      }
      const totalBank = THREE.MathUtils.clamp(naturalBank + userBank, -1.12, 1.12);
      if (Math.abs(totalBank) > 0.004) {
        outRight.applyAxisAngle(outTan, totalBank);
        outUp.applyAxisAngle(outTan, totalBank);
      }
    }
  }

  function rebuildTrack(nextConfig = activeConfig) {
    activeConfig = cloneConfig(nextConfig);
    syncThemePalette(activeConfig.preset);
    clearGroup(trackRoot);
    clearGroup(themePropsRoot);
    ensureMountainOrigIndices();
    restoreMountainIndices();
    activeTunnelCount = 0;

    if (activeConfig.preset === 'rexRacer') buildRexSetPieces();

    const nodes = activeConfig.nodes;
    const stIdx = activeConfig.stationIdx >= 0 && activeConfig.stationIdx < nodes.length
      ? activeConfig.stationIdx
      : nodes.findIndex((n) => n.isStation);
    stationEnabled = stIdx >= 0 && stIdx < nodes.length;
    activeConfig.stationIdx = stationEnabled ? stIdx : -1;

    if (stationEnabled) {
      const stNode = nodes[stIdx];
      stationNodePos.set(stNode.x, stNode.y, stNode.z);
      const stMesh = buildStationModel(false, stNode.y);
      stMesh.position.set(stNode.x, stNode.y, stNode.z);
      stMesh.rotation.y = THREE.MathUtils.degToRad(stNode.yawDeg || 0);
      trackRoot.add(stMesh);
    }

    if (nodes.length < 2) {
      curve = null; ptFrames = null; totalTrackLength = 1; trainRoot.visible = false;
      return;
    }

    const controlPts = [];
    controlBankDegs = [];
    const controlZones = [];
    let stPtIndex = 0;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const pt = new THREE.Vector3(n.x, n.y, n.z);
      const yawRad = THREE.MathUtils.degToRad(n.yawDeg || 0);
      const pitchRad = THREE.MathUtils.degToRad(n.pitchDeg || 0);
      if (i === stIdx) {
        const stDir = new THREE.Vector3(Math.sin(yawRad), 0, Math.cos(yawRad));
        controlPts.push(pt.clone().addScaledVector(stDir, -7.8)); controlBankDegs.push(0); controlZones.push('');
        stPtIndex = controlPts.length;
        controlPts.push(pt.clone()); controlBankDegs.push(0); controlZones.push('');
        controlPts.push(pt.clone().addScaledVector(stDir, 7.8)); controlBankDegs.push(0); controlZones.push('');
      } else if (Math.abs(n.pitchDeg || 0) > 1.5 || Math.abs(n.yawDeg || 0) > 1.5) {
        const dir = new THREE.Vector3(Math.sin(yawRad) * Math.cos(pitchRad), Math.sin(pitchRad), Math.cos(yawRad) * Math.cos(pitchRad)).normalize();
        controlPts.push(pt.clone().addScaledVector(dir, -2.4)); controlBankDegs.push(n.bankDeg || 0); controlZones.push(n.zone || '');
        controlPts.push(pt.clone()); controlBankDegs.push(n.bankDeg || 0); controlZones.push(n.zone || '');
        controlPts.push(pt.clone().addScaledVector(dir, 2.4)); controlBankDegs.push(n.bankDeg || 0); controlZones.push(n.zone || '');
      } else {
        controlPts.push(pt.clone()); controlBankDegs.push(n.bankDeg || 0); controlZones.push(n.zone || '');
      }
    }

    if (activeConfig.mountainMode === 'over' && mountainMeshes.length > 0) {
      for (let i = 0; i < controlPts.length; i++) {
        if (controlZones[i] === 'loop') continue;
        const surfY = queryMountainSurfaceY(controlPts[i].x, controlPts[i].z);
        if (surfY !== null && controlPts[i].y < surfY + 3.4) controlPts[i].y = surfY + 3.4;
      }
    }

    curve = new THREE.CatmullRomCurve3(controlPts, activeConfig.closed, 'catmullrom', 0.45);
    totalTrackLength = Math.max(10, curve.getLength());
    carSpacingU = 3.15 / totalTrackLength;
    stationU = stationEnabled ? stPtIndex / Math.max(1, controlPts.length) : 0;

    const SAMPLES = Math.max(180, Math.min(480, Math.round(totalTrackLength * 0.85)));
    ptFrames = buildParallelTransportFrames(SAMPLES);

    const p = new THREE.Vector3(), t = new THREE.Vector3(), r = new THREE.Vector3(), uVec = new THREE.Vector3();
    const leftRailPts = [], rightRailPts = [], spinePts = [], leftFlangePts = [], rightFlangePts = [];
    const samplePositions = [];
    const inTunnel = new Uint8Array(SAMPLES);
    const undergroundPts = [];
    const tunnelRadius = activeConfig.tunnelRadius;
    const isRex = activeConfig.preset === 'rexRacer';

    for (let i = 0; i < SAMPLES; i++) {
      const u = i / (activeConfig.closed ? SAMPLES : SAMPLES - 1);
      sampleFrame(u, p, t, r, uVec);
      samplePositions.push(p.clone());
      spinePts.push(p.clone().addScaledVector(uVec, -0.58));
      leftRailPts.push(p.clone().addScaledVector(r, -RAIL_HALF));
      rightRailPts.push(p.clone().addScaledVector(r, RAIL_HALF));
      if (isRex) {
        // Broad orange Hot-Wheels-style raised side guardrails!
        leftFlangePts.push(p.clone().addScaledVector(r, -(RAIL_HALF + 0.34)).addScaledVector(uVec, 0.14));
        rightFlangePts.push(p.clone().addScaledVector(r, RAIL_HALF + 0.34).addScaledVector(uVec, 0.14));
      }
      if (activeConfig.mountainMode === 'tunnel' && mountainMeshes.length > 0 && p.z < -72) {
        const surfY = queryMountainSurfaceY(p.x, p.z);
        if (surfY !== null && p.y < surfY + tunnelRadius * 0.42) {
          inTunnel[i] = 1;
          undergroundPts.push(p.clone());
        }
      }
    }

    // 1. Track Spine & Twin Rails (orange flange track for Rex / glossy crimson tubular for Comet!)
    const tubeSegs = Math.min(400, SAMPLES);
    trackRoot.add(
      new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spinePts, activeConfig.closed), tubeSegs, 0.36, 10, activeConfig.closed), mainTrackMat),
      new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(leftRailPts, activeConfig.closed), tubeSegs, isRex ? 0.16 : 0.19, 8, activeConfig.closed), isRex ? chromeRailMat : mainTrackMat),
      new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rightRailPts, activeConfig.closed), tubeSegs, isRex ? 0.16 : 0.19, 8, activeConfig.closed), isRex ? chromeRailMat : mainTrackMat)
    );
    if (isRex && leftFlangePts.length > 4) {
      trackRoot.add(
        new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(leftFlangePts, activeConfig.closed), tubeSegs, 0.18, 6, activeConfig.closed), mainTrackMat),
        new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rightFlangePts, activeConfig.closed), tubeSegs, 0.18, 6, activeConfig.closed), mainTrackMat)
      );
    }

    // Highlight Vertical Loop arc in Lavender-Purple for Rex's Racer!
    if (isRex) {
      const loopSegPts = [];
      for (let i = 0; i < SAMPLES; i++) {
        const pt = samplePositions[i];
        if (pt.x > 36 && pt.z < -48 && pt.z > -76 && pt.y > 4.5) loopSegPts.push(pt.clone().addScaledVector(ptFrames.up[i], -0.60));
      }
      if (loopSegPts.length > 8) {
        trackRoot.add(
          new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(loopSegPts, false), 90, 0.44, 10, false), loopTrackMat)
        );
      }
    }

    // 2. Wide Crossties (`InstancedMesh`)
    const tieCount = Math.max(20, Math.min(360, Math.round(totalTrackLength / 2.2)));
    const tieGeo = new THREE.BoxGeometry(RAIL_HALF * 2.38, 0.20, 0.28);
    const tiesInst = new THREE.InstancedMesh(tieGeo, mainTrackMat, tieCount);
    for (let i = 0; i < tieCount; i++) {
      const u = i / (activeConfig.closed ? tieCount : Math.max(1, tieCount - 1));
      sampleFrame(u, p, t, r, uVec);
      rotMat.makeBasis(r, uVec, t);
      dummyMat.copy(rotMat);
      dummyMat.setPosition(p.clone().addScaledVector(uVec, -0.22));
      tiesInst.setMatrixAt(i, dummyMat);
    }
    tiesInst.instanceMatrix.needsUpdate = true;
    trackRoot.add(tiesInst);

    // 3. Auto-Spaced Support Pillars (`supportSpacingM`)
    const spacingM = THREE.MathUtils.clamp(activeConfig.supportSpacingM || 12.5, 6.0, 24.0);
    const rawSupCount = Math.max(2, Math.round(totalTrackLength / spacingM));
    const supMatrices = [], footMatrices = [], footSnowMatrices = [];
    for (let i = 0; i < rawSupCount; i++) {
      const u = i / (activeConfig.closed ? rawSupCount : Math.max(1, rawSupCount - 1));
      sampleFrame(u, p, t, r, uVec);
      if (stationEnabled && p.distanceTo(stationNodePos) < 9.2) continue;
      if (uVec.y < -0.25) continue; // skip inverted top-of-loop crown!
      const sIdx = Math.min(SAMPLES - 1, Math.floor(u * SAMPLES));
      if (inTunnel[sIdx]) continue;
      const groundY = -1.5;
      const topY = p.y - 0.62;
      const h = Math.max(1.2, topY - groundY);
      dummyMat.compose(new THREE.Vector3(p.x, groundY + h * 0.5, p.z), qIdentity, sVec.set(1, h, 1));
      supMatrices.push(dummyMat.clone());
      dummyMat.compose(new THREE.Vector3(p.x, 0.08, p.z), qIdentity, sVec.set(1, 1, 1));
      footMatrices.push(dummyMat.clone());
      dummyMat.compose(new THREE.Vector3(p.x, 0.36, p.z), qIdentity, sVec.set(1, 1, 1));
      footSnowMatrices.push(dummyMat.clone());
    }
    if (supMatrices.length > 0) {
      const supInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.32, 0.42, 1, 10), supportMat, supMatrices.length);
      const footInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.88, 1.05, 0.50, 10), concreteMat, footMatrices.length);
      const footSnowInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.92, 0.96, 0.16, 10), snowCapMat, footSnowMatrices.length);
      supMatrices.forEach((m, idx) => supInst.setMatrixAt(idx, m));
      footMatrices.forEach((m, idx) => footInst.setMatrixAt(idx, m));
      footSnowMatrices.forEach((m, idx) => footSnowInst.setMatrixAt(idx, m));
      supInst.instanceMatrix.needsUpdate = true; footInst.instanceMatrix.needsUpdate = true; footSnowInst.instanceMatrix.needsUpdate = true;
      trackRoot.add(supInst, footInst, footSnowInst);
    }

    // 4. Mountain Auto-Tunneling + Stone Arch Portals
    if (activeConfig.mountainMode === 'tunnel' && undergroundPts.length > 0) {
      carveMountainTunnels(undergroundPts, tunnelRadius);
      let spanStart = -1;
      for (let i = 0; i <= SAMPLES; i++) {
        const inside = i < SAMPLES && inTunnel[i] === 1;
        if (inside && spanStart < 0) spanStart = i;
        else if (!inside && spanStart >= 0) {
          const spanEnd = i - 1;
          if (spanEnd - spanStart >= 3) {
            activeTunnelCount++;
            const segPts = [];
            for (let k = spanStart; k <= spanEnd; k++) segPts.push(samplePositions[k]);
            trackRoot.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(segPts, false), Math.max(12, segPts.length * 2), tunnelRadius * 0.88, 14, false), tunnelLinerMat));
            sampleFrame(spanStart / SAMPLES, p, t, r, uVec);
            spawnTunnelPortal(p, t, r, uVec, tunnelRadius);
            sampleFrame(spanEnd / SAMPLES, p, t, r, uVec);
            spawnTunnelPortal(p, t.clone().negate(), r.clone().negate(), uVec, tunnelRadius);
          }
          spanStart = -1;
        }
      }
    }

    // 5. Scenic West Tunnel (`crimsonComet` Rainbow Neon Tunnel / `rexRacer` Evergreen Garland Star Tunnel!)
    const westUs = [];
    for (let i = 0; i < SAMPLES; i++) {
      if (!inTunnel[i] && samplePositions[i].x < -44 && samplePositions[i].z > -34 && samplePositions[i].z < 18) {
        westUs.push(i / SAMPLES);
      }
    }
    if (westUs.length >= 6) {
      if (activeConfig.preset === 'crimsonComet') {
        const segPts = westUs.map((wu) => curve.getPointAt(wu));
        trackRoot.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(segPts, false), 42, 4.15, 16, false), tunnelLinerMat));
        const neonCols = [0xffea00, 0x39ff14, 0x00f5ff, 0x3b82f6, 0x9b5de5, 0xff2a85, 0xff4500];
        const RING_COUNT = 14;
        for (let a = 0; a < RING_COUNT; a++) {
          const idx = Math.floor((a / (RING_COUNT - 1)) * (westUs.length - 1));
          sampleFrame(westUs[idx], p, t, r, uVec);
          const col = neonCols[a % neonCols.length];
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(3.65, 0.22, 8, 24, Math.PI * 1.18),
            new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 1.85, roughness: 0.2 })
          );
          ring.rotation.z = -Math.PI * 0.09;
          rotMat.makeBasis(r, uVec, t);
          ring.quaternion.setFromRotationMatrix(rotMat);
          ring.position.copy(p).addScaledVector(uVec, 0.85);
          trackRoot.add(ring);
        }
      } else {
        const ARCH_COUNT = Math.min(12, Math.max(4, Math.floor(westUs.length / 2)));
        for (let a = 0; a < ARCH_COUNT; a++) {
          const idx = Math.floor((a / Math.max(1, ARCH_COUNT - 1)) * (westUs.length - 1));
          sampleFrame(westUs[idx], p, t, r, uVec);
          const ring = new THREE.Group();
          const torus = new THREE.Mesh(new THREE.TorusGeometry(3.85, 0.30, 8, 22, Math.PI * 1.18), pineMat);
          torus.rotation.z = -Math.PI * 0.09;
          ring.add(torus);
          for (let k = 0; k < 12; k++) {
            const ang = -Math.PI * 0.06 + (k / 11) * Math.PI * 1.12;
            const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 6, 6), warmBulbMat);
            bulb.position.set(Math.cos(ang) * 3.65, Math.sin(ang) * 3.65, 0.2);
            ring.add(bulb);
          }
          rotMat.makeBasis(r, uVec, t);
          ring.quaternion.setFromRotationMatrix(rotMat);
          ring.position.copy(p).addScaledVector(uVec, 1.05);
          trackRoot.add(ring);
        }
      }
    }

    trainRoot.visible = true;
    progressU = THREE.MathUtils.clamp(progressU, 0, 0.99);
  }

  rebuildTrack(activeConfig);

  tagInteractive(group, {
    type: 'christmasCoaster',
    label: '🎢 双主题圣诞过山车（抱抱龙冲天赛车 ⇄ 绯红彗星3D！双击切视角/乘车）'
  });

  const p = new THREE.Vector3(), t = new THREE.Vector3(), r = new THREE.Vector3(), uVec = new THREE.Vector3();
  const fpvPos = new THREE.Vector3(), fpvTan = new THREE.Vector3(), fpvRight = new THREE.Vector3(), fpvUp = new THREE.Vector3(), lookDir = new THREE.Vector3();

  function setAnimalsSeated(enabled) {
    ridersActive = Boolean(enabled);
    animalRiders.forEach((rh, idx) => {
      rh.visible = ridersActive && !(idx === 0 && rideStage === 2);
    });
  }

  function dispatchNow() {
    if (trainState === 'station_wait') {
      trainState = 'running'; stationDwell = 0; cycleElapsed = 0; speedMps = 14.0;
      progressU = activeConfig.closed ? THREE.MathUtils.euclideanModulo(stationU + 0.003, 1) : 0.003;
    }
  }

  function cycleStage() {
    rideStage = (rideStage + 1) % 3;
    setAnimalsSeated(rideStage === 1 ? true : ridersActive);
    if (rideStage >= 1) dispatchNow();
    return rideStage;
  }

  function setStage(s) {
    rideStage = s;
    setAnimalsSeated(s >= 1 ? true : ridersActive);
    if (s >= 1) dispatchNow();
  }

  function update(dt, elapsed = 0) {
    if (!curve) return;
    const stepDt = Math.min(dt, 0.05);
    cycleElapsed += stepDt;

    if (trainState === 'station_wait') {
      stationDwell += stepDt; speedMps = 0; progressU = stationU;
      if (cycleElapsed >= DISPATCH_PERIOD_S && stationDwell >= MIN_STATION_WAIT_S) dispatchNow();
    } else {
      sampleFrame(progressU, p, t, r, uVec);
      if (activeConfig.preset === 'rexRacer' && p.x > 42 && p.z < -12 && p.z > -48 && p.y < 10.0) {
        // Explosive LSM Launch boost on Rex's "GO" straightaway to rocket cleanly over the 360° vertical loop!
        speedMps += (56.0 - speedMps) * Math.min(1, stepDt * 3.8);
      } else if (activeConfig.preset === 'crimsonComet' && p.x > 40 && p.z > -28 && t.y > 0.05) {
        speedMps += (LIFT_SPEED_MPS - speedMps) * Math.min(1, stepDt * 3.0);
      } else if (activeConfig.closed && progressU >= 0.945) {
        const targetBrake = progressU > 0.982 ? 6.0 : 12.0;
        speedMps += (targetBrake - speedMps) * Math.min(1, stepDt * 4.2);
      } else {
        const slopeAccel = -GRAVITY * t.y - DRAG * speedMps;
        speedMps = THREE.MathUtils.clamp(speedMps + slopeAccel * stepDt, MIN_SPEED_MPS, MAX_SPEED_MPS);
      }

      const du = (speedMps * speedMultiplier / totalTrackLength) * stepDt;
      const nextU = progressU + du;
      if (activeConfig.closed) {
        if (nextU >= 1.0) {
          if (stationEnabled && stationU <= 0.04) {
            progressU = stationU; trainState = 'station_wait'; stationDwell = 0; speedMps = 0;
          } else {
            progressU = nextU - 1.0;
          }
        } else {
          progressU = nextU;
        }
      } else {
        progressU = nextU >= 1.0 ? 0.0 : nextU;
      }
    }

    for (let i = 0; i < cars.length; i++) {
      const cu = activeConfig.closed
        ? THREE.MathUtils.euclideanModulo(progressU - i * carSpacingU, 1)
        : THREE.MathUtils.clamp(progressU - i * carSpacingU, 0, 1);
      sampleFrame(cu, p, t, r, uVec);
      rotMat.makeBasis(r.clone().negate(), uVec, t);
      cars[i].quaternion.setFromRotationMatrix(rotMat);
      cars[i].position.copy(p).addScaledVector(uVec, 0.14);
    }

    if (ridersActive) {
      animalRiders.forEach((rh, idx) => {
        rh.position.y = Math.sin(elapsed * 5.2 + idx * 1.1) * 0.04;
      });
    }
  }

  function getFirstPersonCameraPose(outPos, outLook, lookYaw = 0, lookPitch = 0, outUp = null) {
    if (!curve) return false;
    sampleFrame(progressU, fpvPos, fpvTan, fpvRight, fpvUp);
    outPos.copy(fpvPos).addScaledVector(fpvUp, 1.85).addScaledVector(fpvTan, -0.15);
    if (outUp) outUp.copy(fpvUp);
    lookDir.copy(fpvTan).addScaledVector(fpvUp, -0.06).normalize();
    lookDir.applyAxisAngle(fpvUp, lookYaw);
    const pitchAxis = new THREE.Vector3().crossVectors(lookDir, fpvUp).normalize();
    lookDir.applyAxisAngle(pitchAxis, THREE.MathUtils.clamp(lookPitch, -0.92, 0.55));
    outLook.copy(outPos).addScaledVector(lookDir, 15.0);
    return true;
  }

  function setPreset(presetKey, { dispatch = true } = {}) {
    const key = presetKey === 'crimsonComet' ? 'crimsonComet' : 'rexRacer';
    const next = key === 'crimsonComet' ? buildCrimsonCometConfig() : buildRexRacerConfig();
    next.supportSpacingM = activeConfig.supportSpacingM;
    next.mountainMode = activeConfig.mountainMode;
    next.tunnelRadius = activeConfig.tunnelRadius;
    rebuildTrack(next);
    if (dispatch) {
      trainState = 'running'; stationDwell = 0; cycleElapsed = 0; progressU = 0.018; speedMps = 18.0;
    }
    saveConfigNow();
    return key;
  }

  function togglePreset() {
    const next = activeConfig.preset === 'rexRacer' ? 'crimsonComet' : 'rexRacer';
    return setPreset(next, { dispatch: true });
  }

  return {
    group,
    update,
    setAnimalsSeated,
    cycleStage,
    setStage,
    getStage: () => rideStage,
    getFirstPersonCameraPose,
    setSpeedMultiplier: (m) => { speedMultiplier = THREE.MathUtils.clamp(m || 1.0, 0.5, 2.2); },
    getSpeedMultiplier: () => speedMultiplier,
    setMountainMeshes: (meshes) => { mountainMeshes = Array.isArray(meshes) ? meshes.filter(Boolean) : []; rebuildTrack(activeConfig); },
    getConfig: () => cloneConfig(activeConfig),
    getDefaultConfig: () => activeConfig.preset === 'crimsonComet' ? buildCrimsonCometConfig() : buildRexRacerConfig(),
    applyConfig: (cfg, { save = true, dispatch = false } = {}) => {
      rebuildTrack(cfg);
      if (dispatch && curve) { trainState = 'running'; stationDwell = 0; cycleElapsed = 0; progressU = 0.018; speedMps = 18.0; }
      if (save) saveConfigNow();
      return cloneConfig(activeConfig);
    },
    resetToDefault: () => setPreset(activeConfig.preset, { dispatch: true }),
    setPreset,
    togglePreset,
    getPreset: () => activeConfig.preset,
    saveConfigNow,
    getSupportSpacing: () => activeConfig.supportSpacingM,
    getCurveSampleFrame: (u, oP, oT, oR, oU) => sampleFrame(u, oP, oT, oR, oU),
    buildStationGhostMesh: () => buildStationModel(true, 4.4),
    getTelemetry: () => ({
      preset: activeConfig.preset,
      state: trainState,
      speedMps: Number(speedMps.toFixed(2)),
      progressU: Number(progressU.toFixed(4)),
      cycleElapsed: Number(cycleElapsed.toFixed(1)),
      trackLengthM: Number(totalTrackLength.toFixed(1)),
      tunnelCount: activeTunnelCount,
      nodeCount: activeConfig.nodes.length,
      mountainMode: activeConfig.mountainMode,
      supportSpacingM: activeConfig.supportSpacingM
    })
  };
}
