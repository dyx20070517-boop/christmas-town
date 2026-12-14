import * as THREE from 'three';
import { createRoundedBoxGeo, createTaperedCurveGeo } from './models/proModelingKit.js?v=202612080135';

/**
 * 3D Immersive Underwater Reef World (`海底小世界 · Ring the Reef`)
 * Inspired by the Xiaohongshu Cyber Goat `Ring the Reef` visual showcase:
 *  - Soft turquoise / blue-green misty water atmosphere (`#4c8990`, FogExp2)
 *  - Sculpted bright orange & white striped Clownfish gliding forward through reef corridors
 *  - Dark curved underwater archways (`拱门`) with rows of golden brass bells (`金黄色铃铛`)
 *  - Dense pastel corals (peach branching corals, pink & lavender pleated fans, wireframe lattice domes)
 *  - Giant scalloped pearl oysters (`珍珠贝壳`), horizontally ribbed conical reef towers & tufted sea-moss
 *  - Drifting translucent jellyfish (`水母`), distant school of silvery fish, & floating plankton bubbles
 */

const LYRICS = [
  'Down in the arcade where the oysters trade · 穿过珊瑚集市与珍珠贝壳',
  'A little brass bell lost the tune it made · 金色小铜铃在水流中轻晃唤醒旋律',
  'I took my shell through a ribbon of blue · 橙白小丑鱼掠过青绿海水丝带',
  'The bells woke up from green to blue · 穿过重重深海拱门，听见金铃叮咚回响',
  'Send that little hello to a friend · 把这份海底童话的问候带回雪山海岸'
];

function createWaterSkyTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0.0, '#72c8cf');
  g.addColorStop(0.35, '#4f9aa0');
  g.addColorStop(0.7, '#346f76');
  g.addColorStop(1.0, '#1e4a52');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSeabedTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#3c777c';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 420; i++) {
    const x = (i * 137.5) % 512;
    const y = (i * 223.1) % 512;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 212, 206, 0.18)' : 'rgba(24, 62, 68, 0.25)';
    ctx.beginPath();
    ctx.arc(x, y, 2 + (i % 5), 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 24);
  return tex;
}

function createClownfish() {
  const fish = new THREE.Group();
  const orangeMat = new THREE.MeshStandardMaterial({ color: 0xff6f28, roughness: 0.34, metalness: 0.08 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xfff9f4, roughness: 0.3 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a1e24, roughness: 0.28 });

  // Streamlined curved torso along Z (nose at +Z, tail at -Z)
  const bodyGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0, 0, 0.92),
      new THREE.Vector3(0, 0.04, 0.38),
      new THREE.Vector3(0, 0.02, -0.25),
      new THREE.Vector3(0, 0, -0.82)
    ],
    (t) => {
      if (t < 0.28) return THREE.MathUtils.lerp(0.14, 0.42, t / 0.28);
      if (t < 0.58) return THREE.MathUtils.lerp(0.42, 0.34, (t - 0.28) / 0.3);
      return THREE.MathUtils.lerp(0.34, 0.1, (t - 0.58) / 0.42);
    },
    18,
    12
  );
  const body = new THREE.Mesh(bodyGeo, orangeMat);
  body.scale.set(0.76, 1.08, 1.0);
  fish.add(body);

  // Two crisp white clownfish bands with subtle dark trim rings
  [
    { z: 0.36, r: 0.41, sx: 0.78 },
    { z: -0.18, r: 0.36, sx: 0.76 }
  ].forEach((band) => {
    const trim = new THREE.Mesh(new THREE.TorusGeometry(band.r * 0.96, 0.058, 8, 20), darkMat);
    trim.scale.set(band.sx, 1.06, 1.15);
    trim.position.set(0, 0.02, band.z);
    const whiteBand = new THREE.Mesh(new THREE.TorusGeometry(band.r * 0.97, 0.044, 8, 20), whiteMat);
    whiteBand.scale.set(band.sx, 1.06, 0.92);
    whiteBand.position.set(0, 0.02, band.z);
    fish.add(trim, whiteBand);
  });

  // Top Dorsal Fin
  const dorsal = new THREE.Mesh(createRoundedBoxGeo(0.06, 0.34, 0.62, 0.025, 1), orangeMat);
  dorsal.position.set(0, 0.46, 0.04);
  dorsal.rotation.x = -0.18;
  fish.add(dorsal);

  // Animated Left & Right Pectoral Fins
  const pectFins = [];
  [-1, 1].forEach((side) => {
    const f = new THREE.Mesh(createRoundedBoxGeo(0.36, 0.22, 0.06, 0.025, 1), orangeMat);
    f.position.set(side * 0.38, -0.06, 0.22);
    f.rotation.y = side * -0.48;
    fish.add(f);
    pectFins.push({ mesh: f, side });
  });

  // Wagging Tail Pivot
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0, -0.82);
  const tailFin = new THREE.Mesh(createRoundedBoxGeo(0.06, 0.56, 0.44, 0.025, 1), orangeMat);
  tailFin.position.set(0, 0, -0.2);
  const tailEdge = new THREE.Mesh(createRoundedBoxGeo(0.07, 0.52, 0.08, 0.02, 1), darkMat);
  tailEdge.position.set(0, 0, -0.4);
  tailPivot.add(tailFin, tailEdge);
  fish.add(tailPivot);

  // Glossy Eyes
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), darkMat);
    eye.position.set(side * 0.19, 0.1, 0.64);
    const gl = new THREE.Mesh(new THREE.SphereGeometry(0.024, 6, 6), whiteMat);
    gl.position.set(side * 0.23, 0.13, 0.68);
    fish.add(eye, gl);
  });

  return { fish, tailPivot, pectFins };
}

function createJellyfish(haloTexture) {
  const jelly = new THREE.Group();
  const bellMat = new THREE.MeshStandardMaterial({
    color: 0xdff8ff,
    emissive: 0x9deeff,
    emissiveIntensity: 0.72,
    transparent: true,
    opacity: 0.56,
    roughness: 0.15,
    side: THREE.DoubleSide
  });
  const bell = new THREE.Mesh(
    new THREE.SphereGeometry(0.75, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.56),
    bellMat
  );
  bell.scale.y = 0.78;
  jelly.add(bell);

  const tentMat = new THREE.MeshBasicMaterial({
    color: 0xcdf6ff,
    transparent: true,
    opacity: 0.48
  });
  const tentacles = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.01, 1.85, 6), tentMat);
    t.position.set(Math.cos(a) * 0.34, -0.88, Math.sin(a) * 0.34);
    jelly.add(t);
    tentacles.push(t);
  }

  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xb6f2ff, transparent: true, opacity: 0.32, depthWrite: false })
    );
    glow.scale.set(2.4, 2.4, 1);
    jelly.add(glow);
  }

  return { jelly, bell, tentacles };
}

function createWireframeCoralDome(radius, colHex) {
  const mat = new THREE.MeshBasicMaterial({
    color: colHex,
    wireframe: true,
    transparent: true,
    opacity: 0.52
  });
  const geo = new THREE.IcosahedronGeometry(radius, 2);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.scale.set(0.95, 1.35, 0.95);
  return mesh;
}

function createBranchingCoral(colHex, scale = 1.0) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: colHex, roughness: 0.68 });
  for (let b = 0; b < 5; b++) {
    const ang = (b / 5) * Math.PI * 2 + 0.3;
    const spread = (0.45 + (b % 2) * 0.3) * scale;
    const h = (1.6 + (b % 3) * 0.55) * scale;
    const branchGeo = createTaperedCurveGeo(
      [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(Math.cos(ang) * spread * 0.5, h * 0.52, Math.sin(ang) * spread * 0.5),
        new THREE.Vector3(Math.cos(ang) * spread, h, Math.sin(ang) * spread)
      ],
      (t) => THREE.MathUtils.lerp(0.18 * scale, 0.06 * scale, t),
      8,
      7
    );
    g.add(new THREE.Mesh(branchGeo, mat));
  }
  return g;
}

function createGiantOyster() {
  const g = new THREE.Group();
  const shellMat = new THREE.MeshStandardMaterial({ color: 0xd8c6be, roughness: 0.62 });
  const pearlMat = new THREE.MeshStandardMaterial({
    color: 0xfff8f0,
    emissive: 0xffe0b8,
    emissiveIntensity: 0.85,
    roughness: 0.14
  });
  const baseShell = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 0.72, 0.34, 14), shellMat);
  baseShell.scale.z = 0.82;
  const topShell = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 0.72, 0.28, 14), shellMat);
  topShell.scale.z = 0.82;
  topShell.position.set(0, 0.62, -0.45);
  topShell.rotation.x = -0.78;
  const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 14), pearlMat);
  pearl.position.set(0, 0.34, 0.08);
  g.add(baseShell, topShell, pearl);
  return g;
}

function createArchSegment(idx, haloTexture) {
  const seg = new THREE.Group();
  const archMat = new THREE.MeshStandardMaterial({ color: 0x26484e, roughness: 0.72, metalness: 0.12 });
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xffd257,
    emissive: 0xe8a825,
    emissiveIntensity: 0.65,
    roughness: 0.24,
    metalness: 0.72
  });
  const towerMat = new THREE.MeshStandardMaterial({ color: 0x2c5658, roughness: 0.76 });
  const seaMossMat = new THREE.MeshStandardMaterial({ color: 0x458b7e, roughness: 0.82 });

  // 1. Wide Curved Dark Slate-Teal Reef Archway
  const arch = new THREE.Mesh(new THREE.TorusGeometry(6.8, 0.42, 10, 28, Math.PI), archMat);
  arch.position.set(0, 1.0, 0);
  seg.add(arch);

  // Arch base pedestals
  [-6.8, 6.8].forEach((ax) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.72, 2.2, 10), archMat);
    col.position.set(ax, 0.1, 0);
    seg.add(col);
  });

  // 2. Suspended Row of 5 Golden Brass Bells hanging inside the Archway!
  const bells = [];
  for (let b = -2; b <= 2; b++) {
    const bx = b * 1.65;
    const archY = Math.sqrt(Math.max(0, 6.8 * 6.8 - bx * bx)) + 1.0;
    const hangLen = Math.max(0.55, archY - (4.9 + Math.abs(b) * 0.25));
    const bellPivot = new THREE.Group();
    bellPivot.position.set(bx, archY - 0.15, 0);

    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, hangLen, 6), brassMat);
    cord.position.y = -hangLen * 0.5;
    const bellDome = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.52, 12, 1, true), brassMat);
    bellDome.position.y = -hangLen - 0.18;
    const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), brassMat);
    clapper.position.y = -hangLen - 0.42;

    bellPivot.add(cord, bellDome, clapper);
    if (haloTexture) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe27a, transparent: true, opacity: 0.42, depthWrite: false })
      );
      sp.scale.set(1.6, 1.6, 1);
      sp.position.y = -hangLen - 0.2;
      bellPivot.add(sp);
    }
    seg.add(bellPivot);
    bells.push({ pivot: bellPivot, phase: b * 0.7 + idx, boost: 0 });
  }

  // 3. Ribbed Conical Coral Spires & Translucent Wireframe Coral Domes on Both Sides
  [-1, 1].forEach((side) => {
    const spireX = side * (6.2 + (idx % 2) * 1.4);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(1.15, 5.4, 12), towerMat);
    spire.position.set(spireX, 1.8, -5.5);
    seg.add(spire);

    // Wireframe lattice dome
    const wire = createWireframeCoralDome(1.25, side < 0 ? 0xe4f8ff : 0xf4dcff);
    wire.position.set(side * 4.4, 0.15, -2.5);
    seg.add(wire);

    // Pastel branching & fan corals
    const coralColors = [0xffa987, 0xf3a6c8, 0xc3a8e8, 0xf7e199];
    const branch = createBranchingCoral(coralColors[(idx + (side > 0 ? 1 : 0)) % coralColors.length], 0.95);
    branch.position.set(side * 3.6, -0.8, 3.2);
    seg.add(branch);

    const moss = new THREE.Mesh(new THREE.SphereGeometry(0.95, 10, 8), seaMossMat);
    moss.scale.set(1.4, 0.65, 1.2);
    moss.position.set(side * 4.8, -0.85, -8.5);
    seg.add(moss);
  });

  // Giant Scalloped Pearl Oyster on alternating segments
  if (idx % 2 === 0) {
    const oyster = createGiantOyster();
    oyster.position.set(idx % 4 === 0 ? -3.2 : 3.2, -0.55, -7.2);
    oyster.rotation.y = idx % 4 === 0 ? 0.5 : -0.5;
    seg.add(oyster);
  }

  return { seg, bells };
}

export function createUnderwaterWorld({ haloTexture, onPlayChime, onShowToast } = {}) {
  const overlay = document.getElementById('underwater-overlay');
  const closeBtn = document.getElementById('btn-uw-close');
  const bellBtn = document.getElementById('btn-uw-ring-bell');
  const camModeBtn = document.getElementById('btn-uw-cam-mode');
  const subtitleEl = document.getElementById('uw-subtitle');

  if (!overlay) {
    return {
      open: () => {},
      close: () => {},
      isOpen: () => false,
      render: () => {},
      resize: () => {},
      destroy: () => {}
    };
  }

  // =======================================================================
  // DEDICATED 3D UNDERWATER REEF SCENE + FOLLOW CAMERA
  // =======================================================================
  const uwScene = new THREE.Scene();
  uwScene.background = new THREE.Color(0x4c8990);
  uwScene.fog = new THREE.FogExp2(0x4c8990, 0.022);

  const uwCamera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 180);

  // Water gradient enclosure dome
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(135, 22, 16),
    new THREE.MeshBasicMaterial({ map: createWaterSkyTexture(), side: THREE.BackSide, fog: false })
  );
  uwScene.add(dome);

  // Soft diffused underwater lights
  const hemi = new THREE.HemisphereLight(0xc2f6fa, 0x1c4a52, 1.4);
  const topSun = new THREE.DirectionalLight(0xe4ffff, 1.15);
  topSun.position.set(8, 36, 12);
  uwScene.add(hemi, topSun);

  // Endless seabed scrolling beneath the clownfish
  const seabedTex = createSeabedTexture();
  const seabed = new THREE.Mesh(
    new THREE.PlaneGeometry(160, 260, 1, 1),
    new THREE.MeshStandardMaterial({ map: seabedTex, roughness: 0.92 })
  );
  seabed.rotation.x = -Math.PI / 2;
  seabed.position.y = -1.0;
  uwScene.add(seabed);

  // Hero Orange-White Clownfish (`小丑鱼`)
  const { fish: clownfish, tailPivot, pectFins } = createClownfish();
  clownfish.rotation.y = Math.PI; // faces forward along -Z
  clownfish.position.set(0, 1.4, 0);
  uwScene.add(clownfish);

  // 6 Seamless Looping Archway Segments (each 24 units deep -> spans 144 units ahead)
  const SEG_LEN = 24;
  const segments = [];
  for (let i = 0; i < 6; i++) {
    const item = createArchSegment(i, haloTexture);
    item.seg.position.z = -14 - i * SEG_LEN;
    uwScene.add(item.seg);
    segments.push(item);
  }

  // Drifting Translucent Jellyfish in deeper midground
  const jellies = [];
  for (let i = 0; i < 7; i++) {
    const j = createJellyfish(haloTexture);
    const side = i % 2 === 0 ? -1 : 1;
    j.jelly.position.set(side * (3.6 + (i % 3) * 2.5), 3.6 + (i % 3) * 1.4, -18 - i * 16);
    j.jelly.scale.setScalar(0.72 + (i % 3) * 0.24);
    uwScene.add(j.jelly);
    jellies.push({ ...j, baseY: j.jelly.position.y, phase: i * 1.1 });
  }

  // School of Tiny Silvery-Green Fish cruising across upper midground
  const schoolFish = [];
  const smallFishGeo = new THREE.ConeGeometry(0.11, 0.42, 6);
  smallFishGeo.rotateX(-Math.PI / 2);
  const smallFishMat = new THREE.MeshStandardMaterial({ color: 0x39686d, metalness: 0.35, roughness: 0.3 });
  for (let i = 0; i < 18; i++) {
    const m = new THREE.Mesh(smallFishGeo, smallFishMat);
    m.position.set(-10 + (i % 6) * 0.85, 3.8 + ((i * 0.37) % 1.8), -22 - (i % 4) * 5);
    uwScene.add(m);
    schoolFish.push({ mesh: m, offset: i * 0.4, baseY: m.position.y, speed: 3.4 + (i % 3) * 0.6 });
  }

  // Floating Micro-Bubbles & Plankton Specks
  const BUBBLE_COUNT = 320;
  const bubblePos = new Float32Array(BUBBLE_COUNT * 3);
  for (let i = 0; i < BUBBLE_COUNT; i++) {
    bubblePos[i * 3] = (Math.random() - 0.5) * 32;
    bubblePos[i * 3 + 1] = Math.random() * 11;
    bubblePos[i * 3 + 2] = -Math.random() * 110;
  }
  const bubbleGeo = new THREE.BufferGeometry();
  bubbleGeo.setAttribute('position', new THREE.BufferAttribute(bubblePos, 3));
  const bubbles = new THREE.Points(
    bubbleGeo,
    new THREE.PointsMaterial({
      color: 0xe6ffff,
      map: haloTexture || null,
      size: 0.24,
      transparent: true,
      opacity: 0.66,
      depthWrite: false
    })
  );
  uwScene.add(bubbles);

  // =======================================================================
  // INTERACTION & CAMERA STATE
  // =======================================================================
  let openFlag = false;
  let freeLook = false;
  let lookYaw = 0;
  let lookPitch = 0.08;
  let dragging = false;
  let lastPtr = { x: 0, y: 0 };
  let travelZ = 0;
  let lastLyricIdx = 0;

  function ringNearestBells(silent = false) {
    for (const s of segments) {
      if (Math.abs(s.seg.position.z) < 28) {
        for (const b of s.bells) {
          b.boost = 1.0;
        }
      }
    }
    if (!silent && onPlayChime) onPlayChime();
  }

  function resize() {
    uwCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    uwCamera.updateProjectionMatrix();
  }

  function render(renderer, dt, elapsed) {
    if (!openFlag) return;
    const stepDt = Math.min(dt || 0.016, 0.05);
    const t = elapsed || 0;
    const speed = 4.4;
    travelZ += stepDt * speed;

    // 1. Scroll seabed texture & loop archway segments cleanly behind camera
    seabedTex.offset.y = (travelZ / 260) * 24;

    for (const item of segments) {
      item.seg.position.z += stepDt * speed;
      if (item.seg.position.z > 16) {
        item.seg.position.z -= 6 * SEG_LEN;
        ringNearestBells(true);
        lastLyricIdx = (lastLyricIdx + 1) % LYRICS.length;
        if (subtitleEl) subtitleEl.textContent = LYRICS[lastLyricIdx];
      }
      for (const b of item.bells) {
        b.boost = Math.max(0, b.boost - stepDt * 0.45);
        const amp = 0.14 + b.boost * 0.42;
        b.pivot.rotation.z = Math.sin(t * (2.6 + b.boost * 4) + b.phase) * amp;
      }
    }

    // 2. Clownfish graceful swim motion
    const fishX = Math.sin(t * 0.9) * 1.15;
    const fishY = 1.55 + Math.sin(t * 1.45) * 0.32;
    clownfish.position.set(fishX, fishY, 0);
    clownfish.rotation.y = Math.PI + Math.cos(t * 0.9) * -0.14;
    clownfish.rotation.z = Math.cos(t * 0.9) * 0.08;
    tailPivot.rotation.y = Math.sin(t * 9.5) * 0.34;
    for (const pf of pectFins) {
      pf.mesh.rotation.y = pf.side * (-0.48 + Math.sin(t * 7.2) * 0.25);
    }

    // 3. Drifting Jellyfish
    for (const j of jellies) {
      j.jelly.position.z += stepDt * (speed * 0.72);
      if (j.jelly.position.z > 14) j.jelly.position.z -= 112;
      j.jelly.position.y = j.baseY + Math.sin(t * 1.3 + j.phase) * 0.45;
      const pulse = 1 + Math.sin(t * 2.8 + j.phase) * 0.12;
      j.bell.scale.set(pulse, 0.78 / pulse, pulse);
    }

    // 4. School of fish crossing midground
    for (const sf of schoolFish) {
      sf.mesh.position.x += stepDt * sf.speed;
      sf.mesh.position.y = sf.baseY + Math.sin(t * 2.2 + sf.offset) * 0.18;
      if (sf.mesh.position.x > 16) sf.mesh.position.x = -16;
    }

    // 5. Rising bubbles & plankton specks
    const bPos = bubbleGeo.attributes.position;
    for (let i = 0; i < BUBBLE_COUNT; i++) {
      let y = bPos.getY(i) + stepDt * 0.65;
      let z = bPos.getZ(i) + stepDt * (speed * 0.9);
      if (y > 11) y = 0.2;
      if (z > 10) z = -100;
      bPos.setY(i, y);
      bPos.setZ(i, z);
    }
    bPos.needsUpdate = true;

    // 6. Follow Camera (Third-person behind & above clownfish + optional drag offset)
    const camDist = 5.4;
    const yaw = freeLook ? lookYaw : Math.sin(t * 0.35) * 0.08;
    const pitch = freeLook ? lookPitch : 0.14;
    uwCamera.position.set(
      fishX * 0.55 + Math.sin(yaw) * camDist,
      fishY + 1.15 + Math.sin(pitch) * 2.4,
      Math.cos(yaw) * camDist
    );
    uwCamera.lookAt(fishX * 0.65, fishY + 0.35, -9.5);

    renderer.render(uwScene, uwCamera);
  }

  function open() {
    if (openFlag) return;
    openFlag = true;
    document.body.classList.add('subworld-active');
    overlay.hidden = false;
    overlay.classList.add('is-open');
    resize();
    if (subtitleEl) subtitleEl.textContent = LYRICS[0];
    if (onPlayChime) onPlayChime();
    if (onShowToast) onShowToast('🐠 欢迎来到「海底小世界 · Ring the Reef」！穿过拱门聆听金色铃铛，拖拽可自由环顾海底～', 4200);
  }

  function close() {
    if (!openFlag) return;
    openFlag = false;
    dragging = false;
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    document.body.classList.remove('subworld-active');
  }

  function onPtrDown(e) {
    if (!openFlag) return;
    if (e.target && e.target.closest('button')) return;
    dragging = true;
    lastPtr = { x: e.clientX, y: e.clientY };
    ringNearestBells(false);
  }

  function onPtrMove(e) {
    if (!openFlag || !dragging) return;
    const dx = e.clientX - lastPtr.x;
    const dy = e.clientY - lastPtr.y;
    lastPtr = { x: e.clientX, y: e.clientY };
    freeLook = true;
    lookYaw = THREE.MathUtils.clamp(lookYaw - dx * 0.0045, -1.1, 1.1);
    lookPitch = THREE.MathUtils.clamp(lookPitch + dy * 0.0035, -0.25, 0.72);
    if (camModeBtn) camModeBtn.textContent = '🎥 视角：自由环顾';
  }

  function onPtrUp() {
    dragging = false;
  }

  function onKeyDown(e) {
    if (openFlag && e.code === 'Escape') {
      e.preventDefault();
      close();
    }
  }

  if (closeBtn) closeBtn.addEventListener('click', close);
  if (bellBtn) {
    bellBtn.addEventListener('click', () => {
      ringNearestBells(false);
      if (onShowToast) onShowToast('🔔 叮咚——海底拱门金色铜铃响起回声！', 2200);
    });
  }
  if (camModeBtn) {
    camModeBtn.addEventListener('click', () => {
      freeLook = !freeLook;
      if (!freeLook) {
        lookYaw = 0;
        lookPitch = 0.08;
      }
      camModeBtn.textContent = freeLook ? '🎥 视角：自由环顾' : '🎥 视角：跟随漫游';
    });
  }

  window.addEventListener('pointerdown', onPtrDown);
  window.addEventListener('pointermove', onPtrMove);
  window.addEventListener('pointerup', onPtrUp);
  window.addEventListener('keydown', onKeyDown);

  function destroy() {
    close();
    window.removeEventListener('pointerdown', onPtrDown);
    window.removeEventListener('pointermove', onPtrMove);
    window.removeEventListener('pointerup', onPtrUp);
    window.removeEventListener('keydown', onKeyDown);
  }

  return {
    open,
    close,
    isOpen: () => openFlag,
    render,
    resize,
    destroy
  };
}
