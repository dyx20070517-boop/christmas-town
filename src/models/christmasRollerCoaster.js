import * as THREE from 'three';
import { tagInteractive } from './helpers.js';

const STORAGE_KEY = 'christmas_town_custom_coaster_v1';

function buildMiniRider(kind) {
  const g = new THREE.Group();
  const colors = {
    paddington: { body: 0x164182, head: 0x8e5d3b, hat: 0xb9262f },
    fox: { body: 0xe26a2c, head: 0xe26a2c, hat: 0x8a101c },
    rabbit: { body: 0xfff6f2, head: 0xfff6f2, hat: 0xffb3c8 },
    squirrel: { body: 0xc8642c, head: 0xc8642c, hat: 0x245e3c },
    gingerbread: { body: 0xba6e38, head: 0xba6e38, hat: 0xc4202a },
    polarBear: { body: 0xf4f8fc, head: 0xf4f8fc, hat: 0xc4202a },
    penguin: { body: 0x1c2838, head: 0x1c2838, hat: 0xe0323a }
  }[kind] || { body: 0x8e5d3b, head: 0x8e5d3b, hat: 0xc4202a };

  const bodyMat = new THREE.MeshStandardMaterial({ color: colors.body, emissive: colors.body, emissiveIntensity: 0.14, roughness: 0.72 });
  const headMat = new THREE.MeshStandardMaterial({ color: colors.head, emissive: colors.head, emissiveIntensity: 0.10, roughness: 0.80 });
  const hatMat = new THREE.MeshStandardMaterial({ color: colors.hat, roughness: 0.68 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf7e8d0, roughness: 0.80 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x151210, roughness: 0.2 });

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.29, 0.52, 12), bodyMat);
  torso.position.y = 0.26;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 12), headMat);
  head.position.y = 0.66;
  const muz = new THREE.Mesh(new THREE.SphereGeometry(0.10, 10, 8), creamMat);
  muz.scale.set(1.15, 0.85, 0.9);
  muz.position.set(0, 0.62, 0.20);
  [-0.088, 0.088].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), eyeMat);
    eye.position.set(ex, 0.70, 0.215);
    g.add(eye);
  });

  if (kind === 'paddington') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 0.038, 16), hatMat);
    brim.position.set(0, 0.86, -0.01);
    brim.rotation.x = -0.12;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.22, 0.23, 14), hatMat);
    crown.position.set(0, 0.98, -0.02);
    crown.rotation.x = -0.12;
    g.add(brim, crown);
  } else if (kind === 'rabbit') {
    [-0.082, 0.082].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.24, 6, 8), headMat);
      ear.position.set(ex, 0.99, 0);
      ear.rotation.z = ex > 0 ? -0.16 : 0.16;
      g.add(ear);
    });
  } else {
    [-0.17, 0.17].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.078, 10, 8), headMat);
      ear.position.set(ex, 0.85, 0);
      g.add(ear);
    });
  }

  [-0.31, 0.31].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.074, 0.26, 6, 8), bodyMat);
    arm.position.set(ax, 0.50, 0.05);
    arm.rotation.z = ax < 0 ? 0.65 : -0.65;
    arm.rotation.x = -0.35;
    g.add(arm);
  });

  g.add(torso, head, muz);
  return g;
}

function createStationSignTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0.0, '#78101a');
  g.addColorStop(0.5, '#a81c28');
  g.addColorStop(1.0, '#5a0c14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 128);

  ctx.strokeStyle = '#ffde82';
  ctx.lineWidth = 8;
  ctx.strokeRect(8, 8, 496, 112);
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, 476, 92);

  ctx.fillStyle = '#fff0b8';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('NORTH POLE EXPRESS', 256, 48);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px "Microsoft YaHei", sans-serif';
  ctx.fillText('★ 圣诞观光过山车站 ★', 256, 90);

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

function createFiveStarGeo(outerR = 0.36, innerR = 0.16, depth = 0.08) {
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

function buildDefaultCoasterConfig() {
  return {
    closed: true,
    supportSpacingM: 12.5,
    mountainMode: 'tunnel',
    tunnelRadius: 4.6,
    stationIdx: 0,
    nodes: [
      { x: 24, y: 4.4, z: 26, bankDeg: 0, yawDeg: 96, pitchDeg: 0, isStation: true },
      { x: 46, y: 13.5, z: 10, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 52, y: 23.5, z: -14, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 48, y: 29.5, z: -34, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 56, y: 16.0, z: -58, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 46, y: 11.2, z: -82, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 22, y: 20.5, z: -95, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -2, y: 11.5, z: -97, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -28, y: 21.5, z: -94, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -48, y: 12.0, z: -82, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -58, y: 15.0, z: -56, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -54, y: 9.2, z: -26, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -53, y: 7.6, z: -4, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -44, y: 8.8, z: 18, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -22, y: 15.2, z: 32, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 0, y: 7.5, z: 34, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 20, y: 15.8, z: 32, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 40, y: 10.5, z: 16, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 42, y: 19.5, z: -12, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 26, y: 13.0, z: -40, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 0, y: 18.2, z: -46, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -28, y: 12.2, z: -44, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -42, y: 15.6, z: -20, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -38, y: 8.2, z: 8, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: -22, y: 6.2, z: 24, bankDeg: 0, yawDeg: 0, pitchDeg: 0 },
      { x: 2, y: 5.2, z: 27, bankDeg: 0, yawDeg: 0, pitchDeg: 0 }
    ]
  };
}

function cloneConfig(cfg) {
  return {
    closed: Boolean(cfg.closed),
    supportSpacingM: THREE.MathUtils.clamp(Number(cfg.supportSpacingM) || 12.5, 6.0, 24.0),
    mountainMode: cfg.mountainMode === 'over' ? 'over' : 'tunnel',
    tunnelRadius: THREE.MathUtils.clamp(Number(cfg.tunnelRadius) || 4.6, 3.4, 6.5),
    stationIdx: typeof cfg.stationIdx === 'number' ? cfg.stationIdx : -1,
    nodes: (cfg.nodes || []).map((n) => ({
      x: Number(n.x) || 0,
      y: THREE.MathUtils.clamp(Number(n.y) || 4.4, 1.8, 46.0),
      z: Number(n.z) || 0,
      bankDeg: THREE.MathUtils.clamp(Number(n.bankDeg) || 0, -65, 65),
      yawDeg: Number(n.yawDeg) || 0,
      pitchDeg: THREE.MathUtils.clamp(Number(n.pitchDeg) || 0, -65, 65),
      isStation: Boolean(n.isStation)
    }))
  };
}

/**
 * Fully Customizable Wide 2-Lap Mountain-Threading Christmas Roller Coaster (`🎢 圣诞观光过山车`)
 *  - High-visibility luminous solid 4-car crimson-gold train (`emissive` self-lit + headlights + gold filigree)
 *  - Luxury zero-clipping Victorian Christmas Station Pavilion (`4.76m` clear channel) with ground-extending piers
 *  - Dynamic spline rebuild engine supporting chain-placed nodes, per-node Height / Bank / Yaw / Pitch,
 *    auto-merged Station placement, auto-spaced support pillars (`supportSpacingM`), and
 *    automatic Mountain Over-Peak vs Real Carved Pass-Through Tunnel Portals & Liners!
 */
export function createChristmasRollerCoaster(haloTexture) {
  const group = new THREE.Group();
  const trackRoot = new THREE.Group();
  const trainRoot = new THREE.Group();
  group.add(trackRoot, trainRoot);

  // Shared High-Visibility Materials
  const crimsonTrackMat = new THREE.MeshStandardMaterial({
    color: 0xcc202b,
    emissive: 0x38080c,
    emissiveIntensity: 0.25,
    roughness: 0.28,
    metalness: 0.52
  });
  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: 0x4b1820,
    roughness: 0.42,
    metalness: 0.60
  });
  const chromeRailMat = new THREE.MeshStandardMaterial({
    color: 0xf4f7ff,
    emissive: 0x222c3d,
    emissiveIntensity: 0.22,
    roughness: 0.14,
    metalness: 0.92
  });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xffd76c,
    emissive: 0x8a5a0c,
    emissiveIntensity: 0.78,
    roughness: 0.20,
    metalness: 0.88
  });
  const carHullMat = new THREE.MeshStandardMaterial({
    color: 0xdc2232,
    emissive: 0x520b14,
    emissiveIntensity: 0.48,
    roughness: 0.28,
    metalness: 0.35
  });
  const creamCarMat = new THREE.MeshStandardMaterial({
    color: 0xfff4df,
    emissive: 0x6e522e,
    emissiveIntensity: 0.36,
    roughness: 0.45
  });
  const concreteMat = new THREE.MeshStandardMaterial({
    color: 0xc2c8d2,
    roughness: 0.86
  });
  const snowCapMat = new THREE.MeshStandardMaterial({
    color: 0xf4f8ff,
    emissive: 0x263248,
    emissiveIntensity: 0.16,
    roughness: 0.56
  });
  const timberMat = new THREE.MeshStandardMaterial({
    color: 0x734427,
    emissive: 0x201006,
    emissiveIntensity: 0.16,
    roughness: 0.76
  });
  const slateMat = new THREE.MeshStandardMaterial({
    color: 0x2f4158,
    roughness: 0.58,
    metalness: 0.18
  });
  const stonePortalMat = new THREE.MeshStandardMaterial({
    color: 0x6e7684,
    roughness: 0.82
  });
  const tunnelLinerMat = new THREE.MeshStandardMaterial({
    color: 0x232834,
    roughness: 0.90,
    side: THREE.BackSide
  });
  const warmBulbMat = new THREE.MeshStandardMaterial({
    color: 0xfff5cf,
    emissive: 0xffd166,
    emissiveIntensity: 1.9,
    roughness: 0.20
  });
  const underGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffe48c,
    emissive: 0xffca48,
    emissiveIntensity: 1.55,
    roughness: 0.26
  });
  const pineMat = new THREE.MeshStandardMaterial({ color: 0x164c2c, roughness: 0.82 });
  const redBaubleMat = new THREE.MeshStandardMaterial({
    color: 0xe6293d,
    emissive: 0x4f0710,
    emissiveIntensity: 0.42,
    roughness: 0.22,
    metalness: 0.42
  });
  const champStarMat = new THREE.MeshStandardMaterial({
    color: 0xfff8df,
    emissive: 0xffdf8d,
    emissiveIntensity: 1.55,
    roughness: 0.22
  });

  const signTex = createStationSignTexture();
  const signMat = new THREE.MeshStandardMaterial({
    map: signTex,
    emissive: 0x6e2a14,
    emissiveMap: signTex,
    emissiveIntensity: 0.58,
    roughness: 0.34
  });
  const clockTex = createStationClockTexture();
  const clockMat = new THREE.MeshStandardMaterial({
    map: clockTex,
    emissive: 0xffe2a0,
    emissiveIntensity: 0.40,
    roughness: 0.28
  });
  const stainedWinTex = createStainedWindowTexture();
  const stainedWinMat = new THREE.MeshStandardMaterial({
    map: stainedWinTex,
    emissive: 0xffc668,
    emissiveMap: stainedWinTex,
    emissiveIntensity: 1.25,
    roughness: 0.24
  });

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
    const slotHalfW = 2.38; // 4.76m clear channel vs 2.82m train width (ZERO clipping!)
    const platW = 2.55;
    const deckY = -0.22;
    const halfLen = stLen * 0.5;

    const mDeck = isGhost ? new THREE.MeshBasicMaterial({ color: 0xffe082, transparent: true, opacity: 0.42, wireframe: false }) : timberMat;
    const mTrim = isGhost ? new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.55 }) : goldTrimMat;
    const mCrim = isGhost ? new THREE.MeshBasicMaterial({ color: 0xef5350, transparent: true, opacity: 0.48 }) : crimsonTrackMat;
    const mRoof = isGhost ? new THREE.MeshBasicMaterial({ color: 0x64b5f6, transparent: true, opacity: 0.40 }) : slateMat;
    const mSnow = isGhost ? new THREE.MeshBasicMaterial({ color: 0xe3f2fd, transparent: true, opacity: 0.48 }) : snowCapMat;
    const mWin = isGhost ? new THREE.MeshBasicMaterial({ color: 0xfff59d, transparent: true, opacity: 0.45 }) : stainedWinMat;
    const mSteel = isGhost ? new THREE.MeshBasicMaterial({ color: 0x90a4ae, transparent: true, opacity: 0.35 }) : darkSteelMat;

    // Subtle track slot guide rails inside ghost so alignment is crystal clear!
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

      // Thick elevated boarding deck
      const deck = new THREE.Mesh(new THREE.BoxGeometry(platW, 0.36, stLen), mDeck);
      deck.position.set(platX, deckY, 0);
      deck.receiveShadow = !isGhost;
      deck.castShadow = !isGhost;
      sg.add(deck);

      // Golden platform edge safety strip + turned outer balustrade
      const curb = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.12, stLen), mTrim);
      curb.position.set(side * (slotHalfW + 0.12), deckY + 0.23, 0);
      const railTop = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, stLen), mTrim);
      railTop.position.set(outerX, deckY + 1.05, 0);
      sg.add(curb, railTop);

      // Low Victorian crimson wainscoting & arched glazed ticket-booth windows
      if (!isGhost) {
        for (let bz = -6.2; bz <= 6.2; bz += 1.04) {
          const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 0.80, 8), mTrim);
          bal.position.set(outerX, deckY + 0.58, bz);
          sg.add(bal);
        }
        [-3.6, 3.6].forEach((wz) => {
          const wall = new THREE.Mesh(new THREE.BoxGeometry(0.28, 3.5, 4.2), mCrim);
          wall.position.set(outerX, deckY + 1.95, wz);
          const win = new THREE.Mesh(new THREE.BoxGeometry(0.32, 2.25, 2.8), mWin);
          win.position.set(outerX, deckY + 2.28, wz);
          const winFrame = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.18, 3.1), creamCarMat);
          winFrame.position.set(outerX, deckY + 1.12, wz);
          sg.add(wall, win, winFrame);
        });
      }

      // Ground-extending heavy piers + Victorian canopy columns
      [-6.8, 0, 6.8].forEach((cz) => {
        const pierH = Math.max(2.0, stationWorldY + 1.6);
        const pier = new THREE.Mesh(new THREE.BoxGeometry(0.46, pierH, 0.46), mSteel);
        pier.position.set(platX + side * 0.55, deckY - pierH * 0.5, cz);
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.25, 4.9, 10), mCrim);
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

    // Town-facing wooden entrance stairs descending gracefully toward ground (`side = -1`)
    if (!isGhost) {
      const stairCount = Math.max(4, Math.min(12, Math.round(stationWorldY / 0.46)));
      for (let s = 0; s < stairCount; s++) {
        const step = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.22, 0.56), timberMat);
        step.position.set(-(slotHalfW + platW + 0.50 + s * 0.42), deckY - s * 0.46, 0);
        step.rotation.y = Math.PI / 2;
        sg.add(step);
      }
    }

    // Grand Pitched Snow-Draped Slate Canopy Roof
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

    // Ornate Portal Archways + Festive Evergreen Wreaths at BOTH entry & exit portals!
    if (!isGhost) {
      [-halfLen, halfLen].forEach((pz) => {
        const header = new THREE.Mesh(new THREE.BoxGeometry(slotHalfW * 2 + 1.2, 0.55, 0.40), creamCarMat);
        header.position.set(0, deckY + 5.05, pz);
        const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.16, 8, 18), pineMat);
        wreath.position.set(0, deckY + 5.02, pz + (pz > 0 ? 0.26 : -0.26));
        const bow = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 8), redBaubleMat);
        bow.position.set(0, deckY + 4.35, pz + (pz > 0 ? 0.30 : -0.30));
        sg.add(header, wreath, bow);

        // Warm fairy bulb garland spanning portal header
        for (let bx = -2.2; bx <= 2.2; bx += 0.88) {
          const b = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), warmBulbMat);
          b.position.set(bx, deckY + 4.72, pz + (pz > 0 ? 0.24 : -0.24));
          sg.add(b);
        }
      });

      // Double-sided Station Signboard & Golden Clock
      const frontSign = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.48, 0.26), signMat);
      frontSign.position.set(0, deckY + 6.08, halfLen + 0.22);
      const backSign = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.48, 0.26), signMat);
      backSign.position.set(0, deckY + 6.08, -halfLen - 0.22);
      const sideSign = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.44, 0.24), signMat);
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
  // HIGH-VISIBILITY SOLID 4-CAR ARTICULATED SLEIGH-COASTER TRAIN
  // =========================================================================
  const cars = [];
  const animalRiders = [];
  let ridersActive = true;
  let rideStage = 1;
  const leadStarGeo = createFiveStarGeo(0.50, 0.22, 0.10);
  const wheelGeo = new THREE.CylinderGeometry(0.30, 0.30, 0.20, 14);

  function buildCoasterCar(carIdx) {
    const isLead = carIdx === 0;
    const car = new THREE.Group();

    // Bold high-visibility solid body (`2.82m wide x 3.45m long`)
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.86, 0.30, 3.50), darkSteelMat);
    chassis.position.set(0, 0.28, 0);
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.94, 3.44), carHullMat);
    body.position.set(0, 0.84, 0);
    const innerCabin = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.68, 2.74), creamCarMat);
    innerCabin.position.set(0, 0.96, -0.10);
    car.add(chassis, body, innerCabin);

    // Glowing golden undercarriage strip & side lantern trim bars so train pops day & night!
    const glowBar = new THREE.Mesh(new THREE.BoxGeometry(2.46, 0.10, 2.95), underGlowMat);
    glowBar.position.set(0, 0.15, 0);
    car.add(glowBar);

    [-1.42, 1.42].forEach((sx) => {
      const topTrim = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 3.48), goldTrimMat);
      topTrim.position.set(sx, 1.32, 0);
      const midTrim = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 3.44), goldTrimMat);
      midTrim.position.set(sx, 0.68, 0);
      const sideGlow = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 2.65), warmBulbMat);
      sideGlow.position.set(sx + (sx > 0 ? 0.05 : -0.05), 0.98, 0);
      car.add(topTrim, midTrim, sideGlow);

      [-1.16, 1.16].forEach((wz) => {
        const w = new THREE.Mesh(wheelGeo, chromeRailMat);
        w.rotation.z = Math.PI / 2;
        w.position.set(sx * 1.04, 0.14, wz);
        car.add(w);
      });
    });

    // High Cream Backrest & Chrome Safety Lap Bar
    const seatBack = new THREE.Mesh(new THREE.BoxGeometry(2.36, 1.04, 0.26), creamCarMat);
    seatBack.position.set(0, 1.42, -1.12);
    const lapBar = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.36, 10), chromeRailMat);
    lapBar.rotation.z = Math.PI / 2;
    lapBar.position.set(0, 1.38, 0.26);
    car.add(seatBack, lapBar);

    if (isLead) {
      const hood = new THREE.Mesh(
        new THREE.CylinderGeometry(1.36, 1.40, 1.48, 22, 1, false, 0, Math.PI),
        carHullMat
      );
      hood.rotation.z = Math.PI / 2;
      hood.rotation.y = Math.PI / 2;
      hood.position.set(0, 0.62, 1.62);
      car.add(hood);

      const hoodRim = new THREE.Mesh(new THREE.TorusGeometry(1.34, 0.095, 10, 26, Math.PI), goldTrimMat);
      hoodRim.position.set(0, 0.98, 1.46);
      hoodRim.rotation.x = -0.24;
      car.add(hoodRim);

      // Festive evergreen wreath & red bow mounted on front nose cowl
      const noseWreath = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.11, 8, 16), pineMat);
      noseWreath.position.set(0, 0.88, 2.28);
      noseWreath.rotation.x = -0.18;
      const noseStar = new THREE.Mesh(leadStarGeo, goldTrimMat);
      noseStar.position.set(0, 1.48, 1.92);
      noseStar.rotation.x = -0.32;
      car.add(noseWreath, noseStar);

      [-0.90, 0.90].forEach((hx) => {
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.21, 12, 10), warmBulbMat);
        lamp.position.set(hx, 0.90, 2.22);
        car.add(lamp);
        if (haloTexture) {
          const hSp = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe29a, transparent: true, opacity: 0.72, depthWrite: false })
          );
          hSp.scale.set(2.8, 2.8, 1);
          hSp.position.set(hx, 0.90, 2.40);
          car.add(hSp);
        }
      });
    }

    const riderHolder = new THREE.Group();
    if (carIdx === 0) {
      const r0 = buildMiniRider('paddington');
      r0.position.set(0, 0.94, -0.44);
      riderHolder.add(r0);
    } else if (carIdx === 1) {
      const r1 = buildMiniRider('fox');
      r1.position.set(-0.58, 0.94, -0.44);
      const r2 = buildMiniRider('rabbit');
      r2.position.set(0.58, 0.94, -0.44);
      riderHolder.add(r1, r2);
    } else if (carIdx === 2) {
      const r3 = buildMiniRider('squirrel');
      r3.position.set(-0.58, 0.94, -0.44);
      const r4 = buildMiniRider('gingerbread');
      r4.position.set(0.58, 0.94, -0.44);
      riderHolder.add(r3, r4);
    } else {
      const r5 = buildMiniRider('polarBear');
      r5.position.set(-0.58, 0.94, -0.44);
      const r6 = buildMiniRider('penguin');
      r6.position.set(0.58, 0.94, -0.44);
      riderHolder.add(r5, r6);
    }
    riderHolder.visible = ridersActive;
    car.add(riderHolder);
    animalRiders.push(riderHolder);

    return car;
  }

  const CAR_COUNT = 4;
  for (let c = 0; c < CAR_COUNT; c++) {
    const car = buildCoasterCar(c);
    trainRoot.add(car);
    cars.push(car);
  }

  // =========================================================================
  // DYNAMIC CONFIG, TRACK REBUILDER & MOUNTAIN OVER/AUTO-TUNNEL CARVER
  // =========================================================================
  let mountainMeshes = [];
  let activeConfig = loadInitialConfig();
  let curve = null;
  let totalTrackLength = 1;
  let carSpacingU = 0.01;
  let controlBankDegs = [];
  let stationNodePos = new THREE.Vector3(24, 4.4, 26);
  let stationU = 0.0;
  let stationEnabled = true;
  let hasLiftHill = false;
  let activeTunnelCount = 0;

  // Physics & Dispatch State
  let progressU = 0.015;
  let trainState = 'running';
  let speedMps = 14.5;
  let cycleElapsed = 0;
  let stationDwell = 0;
  let speedMultiplier = 1.0;

  const GRAVITY = 48.0;
  const DRAG = 0.022;
  const MIN_SPEED_MPS = 12.0;
  const MAX_SPEED_MPS = 58.0;
  const LIFT_SPEED_MPS = 14.5;
  const DISPATCH_PERIOD_S = 30.0;
  const MIN_STATION_WAIT_S = 4.5;

  function loadInitialConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.nodes)) {
          return cloneConfig(parsed);
        }
      }
    } catch (_) {}
    return buildDefaultCoasterConfig();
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
    while (grp.children.length > 0) {
      const child = grp.children[0];
      grp.remove(child);
    }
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
    if (!hits.length) return null;
    return hits[0].point.y;
  }

  function carveMountainTunnels(undergroundPts, radius) {
    if (!undergroundPts.length || !mountainMeshes.length) return;
    const rSq = radius * radius;
    const vPos = new THREE.Vector3();
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const pt of undergroundPts) {
      if (pt.x < minX) minX = pt.x;
      if (pt.x > maxX) maxX = pt.x;
      if (pt.y < minY) minY = pt.y;
      if (pt.y > maxY) maxY = pt.y;
      if (pt.z < minZ) minZ = pt.z;
      if (pt.z > maxZ) maxZ = pt.z;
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
        if (vPos.x < minX || vPos.x > maxX || vPos.z < minZ || vPos.z > maxZ || vPos.y < minY || vPos.y > maxY) {
          continue;
        }
        for (let k = 0; k < undergroundPts.length; k++) {
          const tp = undergroundPts[k];
          const dx = vPos.x - tp.x;
          const dz = vPos.z - tp.z;
          const dy = vPos.y - tp.y;
          // Carve slightly taller cylindrical bore for clean headroom!
          if (dx * dx + dz * dz < rSq && Math.abs(dy) < radius * 1.45) {
            cutVert[i] = 1;
            anyCut = true;
            break;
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

    const arch = new THREE.Mesh(
      new THREE.TorusGeometry(radius * 0.90, 0.56, 10, 22, Math.PI * 1.15),
      stonePortalMat
    );
    arch.rotation.z = -Math.PI * 0.075;
    arch.position.y = 0.25;
    pg.add(arch);

    const keystone = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.95, 0.92), concreteMat);
    keystone.position.set(0, radius * 0.92 + 0.25, 0);
    const snowCrown = new THREE.Mesh(new THREE.BoxGeometry(radius * 1.65, 0.34, 1.05), snowCapMat);
    snowCrown.position.set(0, radius * 0.92 + 0.80, 0);
    pg.add(keystone, snowCrown);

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

  function sampleFrame(u, outPos, outTan, outRight, outUp, forceLevel = false) {
    if (!curve) {
      outPos.set(0, 4.4, 0);
      outTan.set(0, 0, 1);
      outRight.set(1, 0, 0);
      outUp.set(0, 1, 0);
      return;
    }
    const cu = activeConfig.closed ? THREE.MathUtils.euclideanModulo(u, 1) : THREE.MathUtils.clamp(u, 0, 1);
    curve.getPointAt(cu, outPos);
    curve.getTangentAt(cu, outTan).normalize();
    outRight.crossVectors(outTan, worldUp);
    if (outRight.lengthSq() < 1e-4) outRight.set(1, 0, 0);
    outRight.normalize();
    outUp.crossVectors(outRight, outTan).normalize();

    const nearStation = stationEnabled && (
      Math.abs(cu - stationU) < 0.025 ||
      (activeConfig.closed && Math.abs(cu - stationU) > 0.975)
    );
    if (!forceLevel && !nearStation) {
      const cuNext = activeConfig.closed ? THREE.MathUtils.euclideanModulo(cu + 0.006, 1) : Math.min(1, cu + 0.006);
      const nextTan = curve.getTangentAt(cuNext).normalize();
      const turnCurvature = nextTan.clone().sub(outTan).dot(outRight);
      const naturalBank = THREE.MathUtils.clamp(-turnCurvature * 2.5, -0.44, 0.44);
      const userBank = interpolateBankRad(cu);
      const bankAngle = THREE.MathUtils.clamp(naturalBank + userBank, -1.12, 1.12);
      if (Math.abs(bankAngle) > 0.005) {
        outRight.applyAxisAngle(outTan, bankAngle);
        outUp.applyAxisAngle(outTan, bankAngle);
      }
    }
  }

  function rebuildTrack(nextConfig = activeConfig) {
    activeConfig = cloneConfig(nextConfig);
    clearGroup(trackRoot);
    ensureMountainOrigIndices();
    restoreMountainIndices();
    activeTunnelCount = 0;

    const nodes = activeConfig.nodes;
    const stIdx = activeConfig.stationIdx >= 0 && activeConfig.stationIdx < nodes.length
      ? activeConfig.stationIdx
      : nodes.findIndex((n) => n.isStation);
    stationEnabled = stIdx >= 0 && stIdx < nodes.length;
    activeConfig.stationIdx = stationEnabled ? stIdx : -1;

    // Always render the Grand Victorian Station Pavilion when a station node exists!
    let stNode = null;
    if (stationEnabled) {
      stNode = nodes[stIdx];
      stationNodePos.set(stNode.x, stNode.y, stNode.z);
      const stYawRad = THREE.MathUtils.degToRad(stNode.yawDeg || 0);
      const stMesh = buildStationModel(false, stNode.y);
      stMesh.position.set(stNode.x, stNode.y, stNode.z);
      stMesh.rotation.y = stYawRad;
      trackRoot.add(stMesh);
    }

    if (nodes.length < 2) {
      curve = null;
      totalTrackLength = 1;
      trainRoot.visible = false;
      // Show solitary preview pillar if only 1 node exists
      if (nodes.length === 1 && !stationEnabled) {
        const n = nodes[0];
        const h = Math.max(1.2, n.y + 1.2);
        const col = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.40, h, 10), crimsonTrackMat);
        col.position.set(n.x, -1.2 + h * 0.5, n.z);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.55, 12, 10), goldTrimMat);
        cap.position.set(n.x, n.y, n.z);
        trackRoot.add(col, cap);
      }
      return;
    }

    // Assemble spline guide points honoring Station Auto-Merge + Node Yaw/Pitch!
    const controlPts = [];
    controlBankDegs = [];
    let stPtIndex = 0;

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const pt = new THREE.Vector3(n.x, n.y, n.z);
      const yawRad = THREE.MathUtils.degToRad(n.yawDeg || 0);
      const pitchRad = THREE.MathUtils.degToRad(n.pitchDeg || 0);

      if (i === stIdx) {
        // Straight level lead-in/lead-out guides so surrounding track merges cleanly through the station slot!
        const stDir = new THREE.Vector3(Math.sin(yawRad), 0, Math.cos(yawRad));
        controlPts.push(pt.clone().addScaledVector(stDir, -7.8));
        controlBankDegs.push(0);
        stPtIndex = controlPts.length;
        controlPts.push(pt.clone());
        controlBankDegs.push(0);
        controlPts.push(pt.clone().addScaledVector(stDir, 7.8));
        controlBankDegs.push(0);
      } else if (Math.abs(n.pitchDeg || 0) > 1.5 || Math.abs(n.yawDeg || 0) > 1.5) {
        const dir = new THREE.Vector3(
          Math.sin(yawRad) * Math.cos(pitchRad),
          Math.sin(pitchRad),
          Math.cos(yawRad) * Math.cos(pitchRad)
        ).normalize();
        controlPts.push(pt.clone().addScaledVector(dir, -2.4));
        controlBankDegs.push(n.bankDeg || 0);
        controlPts.push(pt.clone());
        controlBankDegs.push(n.bankDeg || 0);
        controlPts.push(pt.clone().addScaledVector(dir, 2.4));
        controlBankDegs.push(n.bankDeg || 0);
      } else {
        controlPts.push(pt.clone());
        controlBankDegs.push(n.bankDeg || 0);
      }
    }

    // Apply `'over'` peak lifting cleanly to control points if requested!
    if (activeConfig.mountainMode === 'over' && mountainMeshes.length > 0) {
      for (let i = 0; i < controlPts.length; i++) {
        const cp = controlPts[i];
        const surfY = queryMountainSurfaceY(cp.x, cp.z);
        if (surfY !== null && cp.y < surfY + 3.4) {
          cp.y = surfY + 3.4;
        }
      }
    }

    curve = new THREE.CatmullRomCurve3(controlPts, activeConfig.closed, 'catmullrom', 0.45);
    totalTrackLength = Math.max(10, curve.getLength());
    carSpacingU = 4.05 / totalTrackLength;
    stationU = stationEnabled ? stPtIndex / Math.max(1, controlPts.length) : 0;

    // Sample frames & check Mountain Tunnel intersections
    const SAMPLES = Math.max(140, Math.min(460, Math.round(totalTrackLength * 0.65)));
    const p = new THREE.Vector3();
    const t = new THREE.Vector3();
    const r = new THREE.Vector3();
    const uVec = new THREE.Vector3();

    const leftRailPts = [];
    const rightRailPts = [];
    const spinePts = [];
    const leftTrussPts = [];
    const rightTrussPts = [];
    const liftPts = [];
    const samplePositions = [];
    const inTunnel = new Uint8Array(SAMPLES);
    const undergroundPts = [];
    const tunnelRadius = activeConfig.tunnelRadius;

    for (let i = 0; i < SAMPLES; i++) {
      const u = i / (activeConfig.closed ? SAMPLES : SAMPLES - 1);
      sampleFrame(u, p, t, r, uVec);
      samplePositions.push(p.clone());
      spinePts.push(p.clone().addScaledVector(uVec, -0.58));
      leftTrussPts.push(p.clone().addScaledVector(r, -0.62).addScaledVector(uVec, -0.52));
      rightTrussPts.push(p.clone().addScaledVector(r, 0.62).addScaledVector(uVec, -0.52));
      leftRailPts.push(p.clone().addScaledVector(r, -RAIL_HALF));
      rightRailPts.push(p.clone().addScaledVector(r, RAIL_HALF));

      if (activeConfig.closed && u > 0.02 && u < 0.14 && t.y > 0.04) {
        liftPts.push(p.clone().addScaledVector(uVec, -0.10));
      }

      if (activeConfig.mountainMode === 'tunnel' && mountainMeshes.length > 0) {
        const surfY = queryMountainSurfaceY(p.x, p.z);
        if (surfY !== null && p.y < surfY + tunnelRadius * 0.42) {
          inTunnel[i] = 1;
          undergroundPts.push(p.clone());
        }
      }
    }

    hasLiftHill = liftPts.length > 4;

    // 1. Wide Twin Chrome Running Rails + Crimson Box Spine + Twin Truss
    const tubeSegs = Math.min(380, SAMPLES);
    const spineMesh = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spinePts, activeConfig.closed), tubeSegs, 0.36, 10, activeConfig.closed),
      crimsonTrackMat
    );
    const leftRailMesh = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(leftRailPts, activeConfig.closed), tubeSegs, 0.185, 10, activeConfig.closed),
      chromeRailMat
    );
    const rightRailMesh = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rightRailPts, activeConfig.closed), tubeSegs, 0.185, 10, activeConfig.closed),
      chromeRailMat
    );
    const leftTrussMesh = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(leftTrussPts, activeConfig.closed), Math.round(tubeSegs * 0.7), 0.11, 6, activeConfig.closed),
      darkSteelMat
    );
    const rightTrussMesh = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rightTrussPts, activeConfig.closed), Math.round(tubeSegs * 0.7), 0.11, 6, activeConfig.closed),
      darkSteelMat
    );
    spineMesh.castShadow = true;
    trackRoot.add(spineMesh, leftRailMesh, rightRailMesh, leftTrussMesh, rightTrussMesh);

    if (hasLiftHill) {
      const liftRail = new THREE.Mesh(
        new THREE.TubeGeometry(new THREE.CatmullRomCurve3(liftPts, false), 48, 0.12, 6, false),
        goldTrimMat
      );
      trackRoot.add(liftRail);
    }

    // 2. Wide Crimson Ladder Crossties (`InstancedMesh`)
    const tieCount = Math.max(20, Math.min(340, Math.round(totalTrackLength / 2.2)));
    const tieGeo = new THREE.BoxGeometry(RAIL_HALF * 2.38, 0.20, 0.28);
    const tiesInst = new THREE.InstancedMesh(tieGeo, crimsonTrackMat, tieCount);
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

    // 3. Auto-Spaced Support Pillars (`supportSpacingM`) skipping station & mountain tunnels!
    const spacingM = THREE.MathUtils.clamp(activeConfig.supportSpacingM || 12.5, 6.0, 24.0);
    const rawSupCount = Math.max(2, Math.round(totalTrackLength / spacingM));
    const supMatrices = [];
    const footMatrices = [];
    const footSnowMatrices = [];
    const strutGeo = new THREE.CylinderGeometry(0.18, 0.22, 1, 8);

    for (let i = 0; i < rawSupCount; i++) {
      const u = i / (activeConfig.closed ? rawSupCount : Math.max(1, rawSupCount - 1));
      sampleFrame(u, p, t, r, uVec);
      if (stationEnabled && p.distanceTo(stationNodePos) < 9.2) continue;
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

      if (p.y > 14.0 && i % 2 === 0) {
        const basePt = new THREE.Vector3(p.x + r.x * 4.2, groundY, p.z + r.z * 4.2);
        const topPt = new THREE.Vector3(p.x, topY, p.z);
        const dir = topPt.clone().sub(basePt);
        const len = dir.length();
        const strut = new THREE.Mesh(strutGeo, darkSteelMat);
        strut.position.copy(basePt).addScaledVector(dir, 0.5);
        strut.scale.set(1, len, 1);
        strut.quaternion.setFromUnitVectors(tmpAxis, dir.normalize());
        trackRoot.add(strut);
      }
    }

    if (supMatrices.length > 0) {
      const supInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.30, 0.40, 1, 10), crimsonTrackMat, supMatrices.length);
      const footInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.88, 1.05, 0.50, 10), concreteMat, footMatrices.length);
      const footSnowInst = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.92, 0.96, 0.16, 10), snowCapMat, footSnowMatrices.length);
      supMatrices.forEach((m, idx) => supInst.setMatrixAt(idx, m));
      footMatrices.forEach((m, idx) => footInst.setMatrixAt(idx, m));
      footSnowMatrices.forEach((m, idx) => footSnowInst.setMatrixAt(idx, m));
      supInst.instanceMatrix.needsUpdate = true;
      footInst.instanceMatrix.needsUpdate = true;
      footSnowInst.instanceMatrix.needsUpdate = true;
      trackRoot.add(supInst, footInst, footSnowInst);
    }

    // 4. Automatic Mountain Tunnel Carving + Stone Arch Portals + Ribbed Illuminated Liners!
    if (activeConfig.mountainMode === 'tunnel' && undergroundPts.length > 0) {
      carveMountainTunnels(undergroundPts, tunnelRadius);

      let spanStart = -1;
      for (let i = 0; i <= SAMPLES; i++) {
        const inside = i < SAMPLES && inTunnel[i] === 1;
        if (inside && spanStart < 0) {
          spanStart = i;
        } else if (!inside && spanStart >= 0) {
          const spanEnd = i - 1;
          if (spanEnd - spanStart >= 3) {
            activeTunnelCount++;
            const segPts = [];
            for (let k = spanStart; k <= spanEnd; k++) segPts.push(samplePositions[k]);
            const linerCurve = new THREE.CatmullRomCurve3(segPts, false);
            const liner = new THREE.Mesh(
              new THREE.TubeGeometry(linerCurve, Math.max(12, segPts.length * 2), tunnelRadius * 0.88, 14, false),
              tunnelLinerMat
            );
            trackRoot.add(liner);

            // Spawn illuminated wall sconces inside tunnel
            const sconceStep = Math.max(4, Math.floor(segPts.length / 4));
            for (let k = sconceStep; k < segPts.length - 1; k += sconceStep) {
              const u = (spanStart + k) / SAMPLES;
              sampleFrame(u, p, t, r, uVec);
              [-1, 1].forEach((side) => {
                const sc = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), warmBulbMat);
                sc.position.copy(p).addScaledVector(r, side * tunnelRadius * 0.72).addScaledVector(uVec, 1.3);
                trackRoot.add(sc);
              });
            }

            // Entry & Exit Alpine Stone Arch Tunnel Portals
            const uEntry = spanStart / SAMPLES;
            const uExit = spanEnd / SAMPLES;
            sampleFrame(uEntry, p, t, r, uVec);
            spawnTunnelPortal(p, t, r, uVec, tunnelRadius);
            sampleFrame(uExit, p, t, r, uVec);
            spawnTunnelPortal(p, t.clone().negate(), r.clone().negate(), uVec, tunnelRadius);
          }
          spanStart = -1;
        }
      }
    }

    // 5. Giant Glowing Evergreen Garland Star Arch Tunnel along West Scenic Section (`x < -44`)
    const westUs = [];
    for (let i = 0; i < SAMPLES; i++) {
      if (!inTunnel[i]) {
        const pt = samplePositions[i];
        if (pt.x < -44 && pt.z > -28 && pt.z < 20) westUs.push(i / SAMPLES);
      }
    }
    if (westUs.length >= 4) {
      const archStarGeo = createFiveStarGeo(0.38, 0.16, 0.07);
      const bulbGeo = new THREE.SphereGeometry(0.125, 8, 6);
      const baubleGeo = new THREE.SphereGeometry(0.16, 8, 6);
      const ARCH_COUNT = Math.min(14, Math.max(4, Math.floor(westUs.length / 2)));
      for (let a = 0; a < ARCH_COUNT; a++) {
        const idx = Math.floor((a / Math.max(1, ARCH_COUNT - 1)) * (westUs.length - 1));
        sampleFrame(westUs[idx], p, t, r, uVec);
        const ring = new THREE.Group();
        const archR = 3.85;
        const torus = new THREE.Mesh(new THREE.TorusGeometry(archR, 0.30, 8, 24, Math.PI * 1.18), pineMat);
        torus.rotation.z = -Math.PI * 0.09;
        ring.add(torus);
        for (let k = 0; k < 15; k++) {
          const ang = -Math.PI * 0.06 + (k / 14) * Math.PI * 1.12;
          const bulb = new THREE.Mesh(bulbGeo, warmBulbMat);
          bulb.position.set(Math.cos(ang) * (archR - 0.18), Math.sin(ang) * (archR - 0.18), k % 2 === 0 ? 0.22 : -0.22);
          ring.add(bulb);
          if (k % 3 === 1) {
            const bauble = new THREE.Mesh(baubleGeo, redBaubleMat);
            bauble.position.set(Math.cos(ang) * (archR + 0.24), Math.sin(ang) * (archR + 0.24), 0);
            ring.add(bauble);
          }
          if (k === 2 || k === 7 || k === 12) {
            const star = new THREE.Mesh(archStarGeo, champStarMat);
            star.position.set(Math.cos(ang) * (archR - 0.38), Math.sin(ang) * (archR - 0.38), 0);
            star.rotation.z = ang - Math.PI / 2;
            ring.add(star);
          }
        }
        rotMat.makeBasis(r, uVec, t);
        ring.quaternion.setFromRotationMatrix(rotMat);
        ring.position.copy(p).addScaledVector(uVec, 1.05);
        trackRoot.add(ring);
      }
    }

    trainRoot.visible = true;
    progressU = THREE.MathUtils.clamp(progressU, 0, 0.99);
  }

  // Initial build (wait for `setMountainMeshes` to trigger tunnel carving!)
  rebuildTrack(activeConfig);

  tagInteractive(group, {
    type: 'christmasCoaster',
    label: '🎢 圣诞观光过山车（可自定义轨道与站台！双击乘车，点右下角🎢开启编辑器）'
  });

  const p = new THREE.Vector3();
  const t = new THREE.Vector3();
  const r = new THREE.Vector3();
  const uVec = new THREE.Vector3();
  const fpvPos = new THREE.Vector3();
  const fpvTan = new THREE.Vector3();
  const fpvRight = new THREE.Vector3();
  const fpvUp = new THREE.Vector3();
  const lookDir = new THREE.Vector3();

  function setAnimalsSeated(enabled) {
    ridersActive = Boolean(enabled);
    animalRiders.forEach((rh, idx) => {
      rh.visible = ridersActive && !(idx === 0 && rideStage === 2);
    });
  }

  function dispatchNow() {
    if (trainState === 'station_wait') {
      trainState = 'running';
      stationDwell = 0;
      cycleElapsed = 0;
      speedMps = 10.5;
      progressU = activeConfig.closed ? THREE.MathUtils.euclideanModulo(stationU + 0.003, 1) : 0.003;
    }
  }

  function cycleStage() {
    rideStage = (rideStage + 1) % 3;
    if (rideStage === 1) setAnimalsSeated(true);
    else setAnimalsSeated(ridersActive);
    if (rideStage >= 1) dispatchNow();
    return rideStage;
  }

  function setStage(s) {
    rideStage = s;
    if (s >= 1) {
      setAnimalsSeated(true);
      dispatchNow();
    } else {
      setAnimalsSeated(ridersActive);
    }
  }

  function update(dt, elapsed = 0) {
    if (!curve) return;
    const stepDt = Math.min(dt, 0.05);
    cycleElapsed += stepDt;

    if (trainState === 'station_wait') {
      stationDwell += stepDt;
      speedMps = 0;
      progressU = stationU;
      if (cycleElapsed >= DISPATCH_PERIOD_S && stationDwell >= MIN_STATION_WAIT_S) {
        dispatchNow();
      }
    } else {
      sampleFrame(progressU, p, t, r, uVec);
      if (hasLiftHill && progressU >= 0.02 && progressU <= 0.145 && t.y > 0.03) {
        speedMps += (LIFT_SPEED_MPS - speedMps) * Math.min(1, stepDt * 3.2);
      } else if (activeConfig.closed && progressU >= 0.945) {
        const targetBrake = progressU > 0.982 ? 5.5 : 10.5;
        speedMps += (targetBrake - speedMps) * Math.min(1, stepDt * 4.5);
      } else {
        const slopeAccel = -GRAVITY * t.y - DRAG * speedMps;
        speedMps = THREE.MathUtils.clamp(speedMps + slopeAccel * stepDt, MIN_SPEED_MPS, MAX_SPEED_MPS);
      }

      const du = (speedMps * speedMultiplier / totalTrackLength) * stepDt;
      const nextU = progressU + du;
      if (activeConfig.closed) {
        if (progressU < stationU + 0.01 && nextU >= stationU + 1.0) {
          progressU = stationU;
          trainState = 'station_wait';
          stationDwell = 0;
          speedMps = 0;
        } else if (nextU >= 1.0) {
          if (stationEnabled && stationU <= 0.04) {
            progressU = stationU;
            trainState = 'station_wait';
            stationDwell = 0;
            speedMps = 0;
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
        rh.position.y = Math.sin(elapsed * 5.2 + idx * 1.1) * 0.045;
        rh.rotation.z = Math.sin(elapsed * 3.4 + idx * 0.9) * 0.06;
      });
    }
  }

  function getFirstPersonCameraPose(outPos, outLook, lookYaw = 0, lookPitch = 0) {
    if (!curve) return false;
    sampleFrame(progressU, fpvPos, fpvTan, fpvRight, fpvUp);
    outPos.copy(fpvPos).addScaledVector(fpvUp, 2.25).addScaledVector(fpvTan, -0.45);
    lookDir.copy(fpvTan).addScaledVector(fpvUp, -0.14).normalize();
    lookDir.applyAxisAngle(fpvUp, lookYaw);
    const pitchAxis = new THREE.Vector3().crossVectors(lookDir, fpvUp).normalize();
    lookDir.applyAxisAngle(pitchAxis, THREE.MathUtils.clamp(lookPitch, -0.92, 0.55));
    outLook.copy(outPos).addScaledVector(lookDir, 14.0);
    return true;
  }

  function setMountainMeshes(meshes) {
    mountainMeshes = Array.isArray(meshes) ? meshes.filter(Boolean) : [];
    rebuildTrack(activeConfig);
  }

  function applyConfig(cfg, { save = true, dispatch = false } = {}) {
    rebuildTrack(cfg);
    if (dispatch && curve) {
      trainState = 'running';
      stationDwell = 0;
      cycleElapsed = 0;
      progressU = activeConfig.closed ? THREE.MathUtils.euclideanModulo(stationU + 0.015, 1) : 0.02;
      speedMps = 14.5;
    }
    if (save) saveConfigNow();
    return cloneConfig(activeConfig);
  }

  function resetToDefault() {
    const def = buildDefaultCoasterConfig();
    try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
    applyConfig(def, { save: true, dispatch: true });
    return def;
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
    setMountainMeshes,
    getConfig: () => cloneConfig(activeConfig),
    getDefaultConfig: () => buildDefaultCoasterConfig(),
    applyConfig,
    resetToDefault,
    saveConfigNow,
    getSupportSpacing: () => activeConfig.supportSpacingM,
    getCurveSampleFrame: (u, oP, oT, oR, oU) => sampleFrame(u, oP, oT, oR, oU),
    buildStationGhostMesh: () => buildStationModel(true, 4.4),
    getTelemetry: () => ({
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
