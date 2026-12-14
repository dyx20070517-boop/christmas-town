import * as THREE from 'three';
import { createFairyPineTree } from './models/helpers.js?v=202612071825';
import { createRoundedBoxGeo } from './models/proModelingKit.js?v=202612080135';

/**
 * 3D First-Person Twilight Aurora Ski Jump Mini-Game (`第一人称 3D 跳台滑雪`)
 * Modeled with the same sculpted 3D fairy-tale richness as the Christmas Town:
 *  - Dedicated Three.js Scene + First-Person PerspectiveCamera rendered via shared WebGLRenderer
 *  - Twilight pink-orange sunset into starry midnight zenith + green/purple Aurora Borealis sky dome
 *  - Steep 3D Snow In-Run Ramp (z = 0 -> -108) with red-white padded guardrails, blue/red gate poles,
 *    summit wooden start chalet, yellow start bar, glowing red >> speed strips & cyan Launch Gate
 *  - Visible 3D First-Person Snowboard Nose + Gloved Hands attached to fpCamera (updates dynamically per board!)
 *  - 3D Multi-Colored Striped Landing Slope (`黄/橙/红/绿/蓝` bands + distance markers + checkered finish arch)
 *  - Twin Floodlight Towers, flanking snow peaks, ~28 fairy pines, rushing snow particles & persistent `房间排名`!
 */

const STORAGE_KEY = 'christmas-town-ski-leaderboard-v1';

const DEFAULT_BOARD = [
  { name: 'K._', score: 5737, meters: 148.5, board: '极光蓝' },
  { name: 'W1未弋', score: 2320, meters: 86.2, board: '烈焰红' },
  { name: '雪山小驯鹿', score: 1980, meters: 74.8, board: '流金星' },
  { name: '极光旅人', score: 1640, meters: 63.4, board: '星云紫' }
];

const BOARDS = [
  { id: 'aurora', name: '极光蓝', color: '#38e8ff', hex: 0x38e8ff, accentHex: 0x1278ff, boost: 1.04, lift: 1.05 },
  { id: 'flame', name: '烈焰红', color: '#ff4d6d', hex: 0xff4d6d, accentHex: 0xff9f1c, boost: 1.08, lift: 0.99 },
  { id: 'gold', name: '流金星', color: '#ffd166', hex: 0xffd166, accentHex: 0xf77f00, boost: 1.03, lift: 1.06 },
  { id: 'nebula', name: '星云紫', color: '#b565ff', hex: 0xb565ff, accentHex: 0x5e60ce, boost: 1.01, lift: 1.09 }
];

function loadLeaderboard() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_BOARD.map((r) => ({ ...r }));
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.length) return DEFAULT_BOARD.map((r) => ({ ...r }));
    return parsed
      .filter((r) => r && typeof r.name === 'string' && Number.isFinite(Number(r.score)))
      .map((r) => ({
        name: r.name,
        score: Math.round(Number(r.score)),
        meters: Number(r.meters) || 0,
        board: r.board || '极光蓝',
        isSelf: !!r.isSelf
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  } catch {
    return DEFAULT_BOARD.map((r) => ({ ...r }));
  }
}

function saveLeaderboard(rows) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rows.slice(0, 6)));
  } catch {
    // Ignore storage quota errors
  }
}

function createAuroraTwilightDomeTex() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Deep midnight zenith -> purple twilight -> peach-orange horizon
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0.0, '#070f26');
  sky.addColorStop(0.28, '#171f4a');
  sky.addColorStop(0.46, '#48386d');
  sky.addColorStop(0.56, '#c56e78');
  sky.addColorStop(0.64, '#f5a976');
  sky.addColorStop(0.75, '#465884');
  sky.addColorStop(1.0, '#131d36');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 1024, 512);

  // Aurora Borealis Ribbons
  for (let band = 0; band < 3; band++) {
    const g = ctx.createLinearGradient(0, 75 + band * 25, 0, 225 + band * 20);
    g.addColorStop(0, 'rgba(84, 255, 198, 0)');
    g.addColorStop(0.5, band % 2 === 0 ? 'rgba(72, 248, 196, 0.34)' : 'rgba(182, 118, 255, 0.28)');
    g.addColorStop(1, 'rgba(84, 255, 198, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(0, 220);
    for (let x = 0; x <= 1024; x += 32) {
      const y = 115 + band * 28 + Math.sin(x * 0.012 + band * 1.9) * 28;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(1024, 250);
    ctx.lineTo(0, 250);
    ctx.closePath();
    ctx.fill();
  }

  // Stars
  for (let i = 0; i < 240; i++) {
    const x = (i * 193.7) % 1024;
    const y = (i * 73.1) % 245;
    const r = 0.7 + (i % 3) * 0.65;
    ctx.fillStyle = `rgba(242, 248, 255, ${0.45 + (i % 5) * 0.11})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeTextBannerTexture(text, bg = '#15223d', fg = '#ffe89c') {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 96;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 256, 96);
  ctx.strokeStyle = '#4ef6ff';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, 248, 88);
  ctx.fillStyle = fg;
  ctx.font = 'bold 42px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 48);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createSkiJumpGame({ haloTexture, snowflakeTexture, getPlayerName, onPlayChime, onShowToast } = {}) {
  const overlay = document.getElementById('ski-jump-overlay');
  const closeBtn = document.getElementById('ski-jump-close-btn');
  const startBtn = document.getElementById('ski-jump-start-btn');
  const actionBtn = document.getElementById('ski-jump-action-btn');
  const restartBtn = document.getElementById('ski-jump-restart-btn');
  const phaseBadge = document.getElementById('ski-jump-phase-badge');
  const speedEl = document.getElementById('ski-jump-speed');
  const distEl = document.getElementById('ski-jump-distance');
  const hintEl = document.getElementById('ski-jump-hint');
  const resultBanner = document.getElementById('ski-jump-result');
  const leaderboardBody = document.getElementById('ski-leaderboard-rows');
  const boardButtons = Array.from(document.querySelectorAll('.ski-board-chip'));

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
  // DEDICATED 3D SKI JUMP SCENE + FIRST-PERSON PERSPECTIVE CAMERA
  // =======================================================================
  const skiScene = new THREE.Scene();
  skiScene.fog = new THREE.FogExp2(0x1f2848, 0.0038);

  const fpCamera = new THREE.PerspectiveCamera(64, window.innerWidth / window.innerHeight, 0.1, 560);
  skiScene.add(fpCamera);

  // Twilight Aurora Sky Dome
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(360, 28, 18),
    new THREE.MeshBasicMaterial({ map: createAuroraTwilightDomeTex(), side: THREE.BackSide, fog: false })
  );
  skyDome.rotation.y = Math.PI * 0.5;
  skiScene.add(skyDome);

  // Atmospheric Lights matching twilight orange sunset + alpine cold fill
  const hemi = new THREE.HemisphereLight(0x88b4ff, 0x2c3c68, 1.32);
  const sunsetDir = new THREE.DirectionalLight(0xffb584, 1.42);
  sunsetDir.position.set(45, 75, -180);
  const coolRim = new THREE.DirectionalLight(0x66c8ff, 0.65);
  coolRim.position.set(-40, 50, 30);
  skiScene.add(hemi, sunsetDir, coolRim);

  // Materials
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf4f9ff, roughness: 0.72 });
  const valleySnowMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.84, flatShading: true });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x6f4b2f, roughness: 0.78 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x3b485a, roughness: 0.42, metalness: 0.68 });
  const railRedMat = new THREE.MeshStandardMaterial({ color: 0xe63946, roughness: 0.52 });
  const railWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.52 });
  const cyanNeonMat = new THREE.MeshStandardMaterial({
    color: 0x4ef6ff,
    emissive: 0x2de8ff,
    emissiveIntensity: 2.2,
    roughness: 0.18
  });

  // 1. Sculpted 3D Flanking Mountain Valley & Snow Ridge Geometry
  const valleyGeo = new THREE.PlaneGeometry(340, 380, 64, 64);
  valleyGeo.rotateX(-Math.PI / 2);
  const vPos = valleyGeo.attributes.position;
  const vCol = new Float32Array(vPos.count * 3);
  const tmpCol = new THREE.Color();
  const ridgeBlue = new THREE.Color(0x526b96);
  const ridgeSnow = new THREE.Color(0xeaf3ff);

  function rampYAt(z) {
    if (z >= -108) {
      const f = THREE.MathUtils.clamp(-z / 108, 0, 1);
      // Smooth concave-lip ski in-run from y = 58 down to y = 18 with slight upward kicker at lip
      return THREE.MathUtils.lerp(58, 18, f) + Math.pow(f, 8) * 1.4;
    }
    const lf = THREE.MathUtils.clamp((-z - 114) / 140, 0, 1);
    return THREE.MathUtils.lerp(12.5, -27.5, lf);
  }

  for (let i = 0; i < vPos.count; i++) {
    const x = vPos.getX(i);
    const z = vPos.getZ(i) - 135; // covers z = +55 .. -325
    vPos.setZ(i, z);

    const centerSlopeY = rampYAt(z) - 2.6;
    const edgeDist = Math.max(0, Math.abs(x) - 10);
    const ridgeRise =
      Math.pow(edgeDist * 0.085, 1.45) * 8.5 +
      Math.abs(Math.sin(x * 0.09 + z * 0.05)) * Math.min(18, edgeDist * 0.35);
    const y = centerSlopeY + ridgeRise;
    vPos.setY(i, y);

    const snowFactor = THREE.MathUtils.clamp(0.45 + Math.sin(x * 0.06 + z * 0.04) * 0.2 + (edgeDist < 22 ? 0.35 : 0), 0, 1);
    tmpCol.copy(ridgeBlue).lerp(ridgeSnow, snowFactor);
    vCol[i * 3] = tmpCol.r;
    vCol[i * 3 + 1] = tmpCol.g;
    vCol[i * 3 + 2] = tmpCol.b;
  }
  valleyGeo.setAttribute('color', new THREE.BufferAttribute(vCol, 3));
  valleyGeo.computeVertexNormals();
  const valleyMesh = new THREE.Mesh(valleyGeo, valleySnowMat);
  skiScene.add(valleyMesh);

  // 2. 3D Steep Snow In-Run Ramp (z = 2 -> -108)
  const inrunSegments = 22;
  for (let i = 0; i < inrunSegments; i++) {
    const z0 = 2 - (i / inrunSegments) * 110;
    const z1 = 2 - ((i + 1) / inrunSegments) * 110;
    const y0 = rampYAt(z0);
    const y1 = rampYAt(z1);
    const segLen = Math.hypot(z1 - z0, y1 - y0) + 0.35;
    const pitch = Math.atan2(y0 - y1, z0 - z1);

    const deck = new THREE.Mesh(createRoundedBoxGeo(9.4, 0.9, segLen, 0.14, 1), snowMat);
    deck.position.set(0, (y0 + y1) * 0.5 - 0.45, (z0 + z1) * 0.5);
    deck.rotation.x = -pitch;
    skiScene.add(deck);

    // Track side snow berms + alternating red-white guardrails
    [-1, 1].forEach((side) => {
      const rail = new THREE.Mesh(
        createRoundedBoxGeo(0.42, 0.85, segLen * 0.92, 0.06, 1),
        i % 2 === 0 ? railRedMat : railWhiteMat
      );
      rail.position.set(side * 4.75, (y0 + y1) * 0.5 + 0.4, (z0 + z1) * 0.5);
      rail.rotation.x = -pitch;
      skiScene.add(rail);

      if (i % 3 === 1) {
        const poleMat = new THREE.MeshStandardMaterial({
          color: side < 0 ? 0x45b7ff : 0xff4d6d,
          emissive: side < 0 ? 0x1d78ff : 0xe02840,
          emissiveIntensity: 1.7,
          roughness: 0.25
        });
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 2.3, 8), poleMat);
        pole.position.set(side * 5.05, (y0 + y1) * 0.5 + 1.15, (z0 + z1) * 0.5);
        skiScene.add(pole);
      }
    });

    // Red glowing >> acceleration chevrons on early upper chute
    if (i < 6) {
      const chevMat = new THREE.MeshStandardMaterial({
        color: 0xff4d6d,
        emissive: 0xff3b5c,
        emissiveIntensity: 1.5
      });
      [-1, 1].forEach((s) => {
        const bar = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.08, 0.35), chevMat);
        bar.position.set(s * 0.68, (y0 + y1) * 0.5 + 0.04, (z0 + z1) * 0.5);
        bar.rotation.y = s * -0.45;
        bar.rotation.x = -pitch;
        skiScene.add(bar);
      });
    }
  }

  // Summit Wooden Start Chalet + Yellow Start Bar
  const startDeck = new THREE.Mesh(createRoundedBoxGeo(12, 1.0, 8, 0.16, 1), woodMat);
  startDeck.position.set(0, 57.6, 4.5);
  skiScene.add(startDeck);

  [-5.2, 5.2].forEach((sx) => {
    const wall = new THREE.Mesh(createRoundedBoxGeo(1.1, 4.5, 6.5, 0.12, 1), woodMat);
    wall.position.set(sx, 60.2, 4.0);
    skiScene.add(wall);
  });
  const chaletRoof = new THREE.Mesh(createRoundedBoxGeo(13.2, 0.9, 7.6, 0.18, 1), snowMat);
  chaletRoof.position.set(0, 62.9, 4.0);
  skiScene.add(chaletRoof);

  const startBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.14, 8.8, 10),
    new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0xffaa00, emissiveIntensity: 1.3 })
  );
  startBar.rotation.z = Math.PI / 2;
  startBar.position.set(0, 58.9, -0.5);
  skiScene.add(startBar);

  // Glowing Cyan-Blue Launch Gate Arch (`起跳门`) at z = -108, y = 19.4
  const lipY = rampYAt(-108);
  const gateGroup = new THREE.Group();
  gateGroup.position.set(0, lipY, -108);
  [-5.0, 5.0].forEach((gx) => {
    const post = new THREE.Mesh(createRoundedBoxGeo(0.55, 6.4, 0.55, 0.08, 1), cyanNeonMat);
    post.position.set(gx, 3.2, 0);
    gateGroup.add(post);
  });
  const archTop = new THREE.Mesh(createRoundedBoxGeo(10.8, 0.65, 0.65, 0.08, 1), cyanNeonMat);
  archTop.position.set(0, 6.5, 0);
  gateGroup.add(archTop);
  skiScene.add(gateGroup);

  // Twin Tall Stadium Floodlight Towers beside the Launch Gate
  [-10.5, 10.5].forEach((fx) => {
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.52, 24, 8), steelMat);
    tower.position.set(fx, lipY + 11.5, -108);
    const bank = new THREE.Mesh(
      createRoundedBoxGeo(4.2, 1.5, 0.7, 0.08, 1),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff5d8, emissiveIntensity: 2.3 })
    );
    bank.position.set(fx, lipY + 23.5, -107.4);
    bank.rotation.x = 0.38;
    skiScene.add(tower, bank);

    if (haloTexture) {
      const sprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTexture,
          color: 0xfff3d0,
          transparent: true,
          opacity: 0.78,
          depthWrite: false
        })
      );
      sprite.scale.set(16, 16, 1);
      sprite.position.set(fx, lipY + 23.5, -106.8);
      skiScene.add(sprite);
    }
  });

  // 3. 3D Multi-Colored Distance Striped Landing Slope (z = -114 -> -254)
  const bandColors = [0xffe066, 0xff9f43, 0xff5d6c, 0x38d399, 0x3fa9f5];
  const landPitch = Math.atan2(12.5 - -27.5, 140);
  bandColors.forEach((col, idx) => {
    const f0 = idx / bandColors.length;
    const f1 = (idx + 1) / bandColors.length;
    const z0 = THREE.MathUtils.lerp(-114, -254, f0);
    const z1 = THREE.MathUtils.lerp(-114, -254, f1);
    const y0 = THREE.MathUtils.lerp(12.5, -27.5, f0);
    const y1 = THREE.MathUtils.lerp(12.5, -27.5, f1);
    const len = Math.hypot(z1 - z0, y1 - y0) + 0.4;

    const band = new THREE.Mesh(
      createRoundedBoxGeo(22, 0.9, len, 0.12, 1),
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.32, roughness: 0.56 })
    );
    band.position.set(0, (y0 + y1) * 0.5 - 0.4, (z0 + z1) * 0.5);
    band.rotation.x = -landPitch;
    skiScene.add(band);

    // Distance Marker Boards (`60m`, `90m`, `120m`, `150m`) on left side
    const metersLabel = `${60 + idx * 25}m`;
    const sign = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 1.4, 0.3),
      new THREE.MeshStandardMaterial({ map: makeTextBannerTexture(metersLabel), roughness: 0.4 })
    );
    sign.position.set(-12.8, y0 + 1.4, z0);
    sign.rotation.y = 0.25;
    skiScene.add(sign);
  });

  // Giant 3D Checkered Finish Archway at bottom (z = -252)
  const finY = -27.0;
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const fCtx = c.getContext('2d');
  for (let r = 0; r < 2; r++) {
    for (let col = 0; col < 12; col++) {
      fCtx.fillStyle = (r + col) % 2 === 0 ? '#ffffff' : '#1b2230';
      fCtx.fillRect(col * 22, r * 32, 22, 32);
    }
  }
  const checkerTex = new THREE.CanvasTexture(c);
  checkerTex.colorSpace = THREE.SRGBColorSpace;
  const finishBanner = new THREE.Mesh(
    new THREE.BoxGeometry(22.6, 2.8, 0.5),
    new THREE.MeshStandardMaterial({ map: checkerTex, roughness: 0.4 })
  );
  finishBanner.position.set(0, finY + 6.4, -252);
  [-11.2, 11.2].forEach((px) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.4, 7.6, 10), steelMat);
    p.position.set(px, finY + 3.8, -252);
    skiScene.add(p);
  });
  skiScene.add(finishBanner);

  // 4. Sculpted Fairy-Tale Snowy Pines Flanking Both Slopes
  for (let i = 0; i < 28; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const z = -8 - i * 8.6;
    const x = side * (9.5 + ((i * 7.3) % 16));
    const y = rampYAt(z) + Math.max(0, (Math.abs(x) - 10) * 0.42);
    const tree = createFairyPineTree(haloTexture, 1.35 + (i % 3) * 0.28, i % 2 === 0 ? 'silver' : 'frost');
    tree.position.set(x, y, z);
    skiScene.add(tree);
  }

  // 5. Rushing 3D Snow Particles around the Skier
  const SNOW_COUNT = 650;
  const snowPos = new Float32Array(SNOW_COUNT * 3);
  for (let i = 0; i < SNOW_COUNT; i++) {
    snowPos[i * 3] = (Math.random() - 0.5) * 44;
    snowPos[i * 3 + 1] = (Math.random() - 0.5) * 28;
    snowPos[i * 3 + 2] = -Math.random() * 65;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snowPoints = new THREE.Points(
    snowGeo,
    new THREE.PointsMaterial({
      color: 0xffffff,
      map: snowflakeTexture || haloTexture || null,
      size: 0.42,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    })
  );
  fpCamera.add(snowPoints);

  // 6. Visible 3D First-Person Snowboard Nose + Gloved Hands attached to fpCamera
  const fpRig = new THREE.Group();
  const boardMat = new THREE.MeshStandardMaterial({
    color: BOARDS[0].hex,
    emissive: BOARDS[0].hex,
    emissiveIntensity: 0.24,
    roughness: 0.25,
    metalness: 0.18
  });
  const boardStripeMat = new THREE.MeshStandardMaterial({
    color: BOARDS[0].accentHex,
    emissive: BOARDS[0].accentHex,
    emissiveIntensity: 0.3,
    roughness: 0.3
  });
  const fpBoard = new THREE.Mesh(createRoundedBoxGeo(0.42, 0.04, 1.35, 0.018, 1), boardMat);
  fpBoard.position.set(0, -0.78, -1.05);
  fpBoard.rotation.x = 0.08;
  const fpStripe = new THREE.Mesh(createRoundedBoxGeo(0.14, 0.045, 1.22, 0.01, 1), boardStripeMat);
  fpStripe.position.set(0, -0.775, -1.04);
  fpStripe.rotation.x = 0.08;
  fpRig.add(fpBoard, fpStripe);

  // Cozy snowy puffer cuffs + mittens on left and right periphery
  const sleeveMat = new THREE.MeshStandardMaterial({ color: 0xf4f7fb, roughness: 0.72 });
  const gloveMat = new THREE.MeshStandardMaterial({ color: 0xe63946, roughness: 0.58 });
  [-1, 1].forEach((side) => {
    const sleeve = new THREE.Mesh(createRoundedBoxGeo(0.14, 0.14, 0.38, 0.05, 1), sleeveMat);
    sleeve.position.set(side * 0.46, -0.48, -0.58);
    sleeve.rotation.set(-0.22, side * 0.28, 0);
    const glove = new THREE.Mesh(createRoundedBoxGeo(0.12, 0.11, 0.16, 0.04, 1), gloveMat);
    glove.position.set(side * 0.39, -0.42, -0.78);
    fpRig.add(sleeve, glove);
  });
  fpCamera.add(fpRig);

  // =======================================================================
  // GAMEPLAY STATE & LEADERBOARD
  // =======================================================================
  let leaderboard = loadLeaderboard();
  let selectedBoard = BOARDS[0];
  let openFlag = false;

  const state = {
    phase: 'ready', // 'ready' | 'inrun' | 'flight' | 'landed'
    progress: 0, // 0..1 along in-run ramp (gate center at 0.86)
    speed: 0, // km/h (0..142)
    jumpRating: '',
    jumpMult: 1.0,
    flightT: 0,
    flightDur: 2.35,
    targetMeters: 95,
    meters: 0,
    score: 0,
    elapsed: 0
  };

  function getSelfName() {
    const raw = typeof getPlayerName === 'function' ? getPlayerName() : '';
    return (raw && String(raw).trim()) || '我 (圣诞镇长)';
  }

  function applyBoardVisual() {
    boardMat.color.setHex(selectedBoard.hex);
    boardMat.emissive.setHex(selectedBoard.hex);
    boardStripeMat.color.setHex(selectedBoard.accentHex);
    boardStripeMat.emissive.setHex(selectedBoard.accentHex);
  }

  function renderLeaderboard() {
    if (!leaderboardBody) return;
    const selfName = getSelfName();
    leaderboardBody.innerHTML = leaderboard
      .slice(0, 5)
      .map((row, idx) => {
        const isMe = row.isSelf || row.name === selfName;
        const safeName = row.name.replace(/[<>&"]/g, '');
        return `<div class="ski-lb-row${isMe ? ' is-self' : ''}">
          <span class="ski-lb-rank">第${idx + 1}名</span>
          <span class="ski-lb-name">${safeName}</span>
          <span class="ski-lb-score">${row.score}</span>
        </div>`;
      })
      .join('');
  }

  function recordScore(score, meters) {
    const selfName = getSelfName();
    const prevIdx = leaderboard.findIndex((r) => r.isSelf || r.name === selfName);
    if (prevIdx >= 0) {
      if (score >= leaderboard[prevIdx].score) {
        leaderboard[prevIdx] = { name: selfName, score, meters, board: selectedBoard.name, isSelf: true };
      }
    } else {
      leaderboard.push({ name: selfName, score, meters, board: selectedBoard.name, isSelf: true });
    }
    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard = leaderboard.slice(0, 6);
    saveLeaderboard(leaderboard);
    renderLeaderboard();
  }

  function syncHud() {
    if (speedEl) speedEl.textContent = `${Math.round(state.speed)} km/h`;
    if (distEl) distEl.textContent = `${state.meters.toFixed(1)} m`;

    if (state.phase === 'ready') {
      if (phaseBadge) phaseBadge.textContent = '第一人称 · 准备出发';
      if (hintEl) hintEl.textContent = '点击「出发滑雪」或在雪道按 空格 / 点击屏幕 狂飙加速！';
      if (startBtn) startBtn.hidden = false;
      if (actionBtn) actionBtn.hidden = true;
      if (restartBtn) restartBtn.hidden = true;
    } else if (state.phase === 'inrun') {
      const inGate = state.progress >= 0.72 && state.progress <= 0.96;
      if (phaseBadge) phaseBadge.textContent = inGate ? '⚡ 青蓝起跳门就在眼前！' : '🔥 第一人称高速俯冲';
      if (hintEl) {
        hintEl.textContent = inGate
          ? '快冲到青蓝起跳门了！立刻点击起跳 / 按 Space 腾空飞跃！'
          : '点击屏幕或连按 Space 加速俯冲滑行！';
      }
      if (startBtn) startBtn.hidden = true;
      if (actionBtn) {
        actionBtn.hidden = false;
        actionBtn.textContent = inGate ? '🦘 立即起跳！(Space)' : '🔥 加速俯冲！(狂点/Space)';
        actionBtn.classList.toggle('is-jump-window', inGate);
      }
      if (restartBtn) restartBtn.hidden = true;
    } else if (state.phase === 'flight') {
      if (phaseBadge) phaseBadge.textContent = `✨ 极光腾空 (${state.jumpRating || 'GREAT'})`;
      if (hintEl) hintEl.textContent = '第一人称高空滑翔！迎着极光飞跃彩色着陆区！';
      if (startBtn) startBtn.hidden = true;
      if (actionBtn) actionBtn.hidden = true;
      if (restartBtn) restartBtn.hidden = true;
    } else {
      if (phaseBadge) phaseBadge.textContent = '🏁 第一人称完赛登榜';
      if (hintEl) hintEl.textContent = '彩带着陆完成！查看右侧「房间排名」或再来一跳刷新纪录！';
      if (startBtn) startBtn.hidden = true;
      if (actionBtn) actionBtn.hidden = true;
      if (restartBtn) restartBtn.hidden = false;
    }
  }

  function updateCameraPose(dt, elapsed) {
    if (state.phase === 'ready') {
      fpCamera.position.set(0, 60.2, 2.2);
      fpCamera.lookAt(0, 34, -68);
      fpCamera.fov = THREE.MathUtils.lerp(fpCamera.fov, 64, 0.12);
      fpCamera.updateProjectionMatrix();
      fpRig.rotation.set(0, 0, Math.sin(elapsed * 1.4) * 0.02);
    } else if (state.phase === 'inrun') {
      const f = THREE.MathUtils.clamp(state.progress / 0.88, 0, 1);
      const z = THREE.MathUtils.lerp(0, -108, f);
      const y = rampYAt(z) + 2.05;
      const swayX = Math.sin(elapsed * 4.5) * 0.28;
      fpCamera.position.set(swayX, y, z);
      fpCamera.lookAt(swayX * 0.4, rampYAt(z - 22) + 1.5, z - 22);
      const targetFov = 64 + (state.speed / 142) * 18;
      fpCamera.fov = THREE.MathUtils.lerp(fpCamera.fov, targetFov, Math.min(1, dt * 8));
      fpCamera.updateProjectionMatrix();
      fpRig.rotation.set(-0.04, 0, Math.sin(elapsed * 8) * 0.05);
    } else if (state.phase === 'flight') {
      const p = Math.min(1, state.flightT / state.flightDur);
      const landFrac = THREE.MathUtils.clamp((state.targetMeters - 38) / 132, 0.14, 0.94);
      const endZ = THREE.MathUtils.lerp(-114, -250, landFrac);
      const endY = THREE.MathUtils.lerp(12.5, -27.0, landFrac) + 2.1;
      const z = THREE.MathUtils.lerp(-108, endZ, p);
      const baseLineY = THREE.MathUtils.lerp(lipY + 2.1, endY, p);
      const arcLift = Math.sin(p * Math.PI) * (24 * state.jumpMult);
      const y = baseLineY + arcLift;
      fpCamera.position.set(Math.sin(p * Math.PI) * 1.2, y, z);
      fpCamera.lookAt(0, endY - 10 + (1 - p) * 12, endZ - 26);
      fpCamera.fov = THREE.MathUtils.lerp(fpCamera.fov, 82, Math.min(1, dt * 5));
      fpCamera.updateProjectionMatrix();
      fpRig.rotation.set(0.24 * Math.sin(p * Math.PI), 0, Math.sin(p * Math.PI * 2) * 0.06);
      state.meters = state.targetMeters * p;
    } else {
      const landFrac = THREE.MathUtils.clamp((state.targetMeters - 38) / 132, 0.14, 0.94);
      const endZ = THREE.MathUtils.lerp(-114, -250, landFrac);
      const endY = THREE.MathUtils.lerp(12.5, -27.0, landFrac) + 2.1;
      fpCamera.position.set(0, endY, endZ);
      fpCamera.lookAt(0, -25, -256);
      fpCamera.fov = THREE.MathUtils.lerp(fpCamera.fov, 66, Math.min(1, dt * 6));
      fpCamera.updateProjectionMatrix();
      fpRig.rotation.set(0, 0, 0);
      state.meters = state.targetMeters;
    }

    // Animate snow particles streaming past the skier
    const pos = snowGeo.attributes.position;
    const rush = state.phase === 'inrun' || state.phase === 'flight' ? Math.max(25, state.speed * 0.95) : 7;
    for (let i = 0; i < SNOW_COUNT; i++) {
      let nz = pos.getZ(i) + dt * rush;
      let ny = pos.getY(i) - dt * 2.2;
      if (nz > 2) nz = -62 - Math.random() * 6;
      if (ny < -14) ny = 14;
      pos.setY(i, ny);
      pos.setZ(i, nz);
    }
    pos.needsUpdate = true;
  }

  function resetRun() {
    state.phase = 'ready';
    state.progress = 0;
    state.speed = 0;
    state.jumpRating = '';
    state.jumpMult = 1.0;
    state.flightT = 0;
    state.meters = 0;
    state.score = 0;
    if (resultBanner) resultBanner.hidden = true;
    applyBoardVisual();
    updateCameraPose(0.016, state.elapsed);
    syncHud();
  }

  function startRun() {
    resetRun();
    state.phase = 'inrun';
    state.speed = 38 * selectedBoard.boost;
    if (onPlayChime) onPlayChime('bell');
    syncHud();
  }

  function launchFlight(autoLate = false) {
    if (state.phase !== 'inrun') return;
    const distFromGate = Math.abs(state.progress - 0.86);
    if (autoLate) {
      state.jumpRating = 'LATE · 错过起跳';
      state.jumpMult = 0.72;
    } else if (distFromGate <= 0.07) {
      state.jumpRating = 'PERFECT · 完美起跳！';
      state.jumpMult = 1.24;
    } else if (distFromGate <= 0.145) {
      state.jumpRating = 'GREAT · 漂亮腾空！';
      state.jumpMult = 1.1;
    } else {
      state.jumpRating = 'GOOD · 提前起跳';
      state.jumpMult = 0.92;
    }

    state.phase = 'flight';
    state.flightT = 0;
    const rawMeters = (state.speed * 0.86 + 22) * state.jumpMult * selectedBoard.lift;
    state.targetMeters = Math.max(42, Math.min(168, rawMeters));
    state.flightDur = 1.9 + (state.targetMeters / 170) * 1.15;
    if (onPlayChime) onPlayChime(distFromGate <= 0.07 && !autoLate ? 'sparkle' : 'bell');
    syncHud();
  }

  function triggerAction() {
    if (state.phase === 'ready') {
      startRun();
      return;
    }
    if (state.phase === 'inrun') {
      if (state.progress >= 0.72) {
        launchFlight(false);
      } else {
        state.speed = Math.min(142, state.speed + 9.5 * selectedBoard.boost);
      }
      return;
    }
    if (state.phase === 'landed') {
      startRun();
    }
  }

  function resize() {
    fpCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    fpCamera.updateProjectionMatrix();
  }

  function render(renderer, dt, elapsed) {
    if (!openFlag) return;
    const stepDt = Math.min(dt || 0.016, 0.05);
    state.elapsed = elapsed || state.elapsed + stepDt;

    if (state.phase === 'inrun') {
      state.speed = Math.min(140, state.speed + stepDt * 15 * selectedBoard.boost);
      state.progress += stepDt * (0.14 + (state.speed / 140) * 0.25);
      if (state.progress >= 0.97) {
        launchFlight(true);
      } else {
        syncHud();
      }
    } else if (state.phase === 'flight') {
      state.flightT += stepDt;
      if (state.flightT >= state.flightDur) {
        state.phase = 'landed';
        state.meters = state.targetMeters;
        state.score = Math.round(state.targetMeters * 38.5);
        recordScore(state.score, state.meters);
        if (resultBanner) {
          resultBanner.hidden = false;
          resultBanner.innerHTML = `
            <div class="ski-res-badge">${state.jumpRating}</div>
            <div class="ski-res-score">${state.score} 分</div>
            <div class="ski-res-meta">飞行距离 ${state.meters.toFixed(1)} 米 · 使用雪板：${selectedBoard.name}</div>
          `;
        }
        if (onPlayChime) onPlayChime('sparkle');
        if (onShowToast) onShowToast(`⛷️ 第一人称跳台滑雪完成！${state.meters.toFixed(1)} m · 获得 ${state.score} 分！`, 3400);
      }
      syncHud();
    }

    updateCameraPose(stepDt, state.elapsed);
    renderer.render(skiScene, fpCamera);
  }

  function open() {
    if (openFlag) return;
    openFlag = true;
    document.body.classList.add('subworld-active');
    overlay.hidden = false;
    overlay.classList.add('is-open');
    resize();
    resetRun();
    renderLeaderboard();
  }

  function close() {
    if (!openFlag) return;
    openFlag = false;
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    document.body.classList.remove('subworld-active');
  }

  function onKeyDown(e) {
    if (!openFlag) return;
    if (e.code === 'Space' || e.code === 'ArrowUp') {
      e.preventDefault();
      e.stopPropagation();
      triggerAction();
    } else if (e.code === 'Escape') {
      e.preventDefault();
      close();
    }
  }

  function onWindowPointerDown(e) {
    if (!openFlag) return;
    if (e.target && e.target.closest('button, aside')) return;
    triggerAction();
  }

  boardButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const b = BOARDS.find((x) => x.id === btn.dataset.board);
      if (!b) return;
      selectedBoard = b;
      boardButtons.forEach((el) => el.classList.toggle('is-active', el === btn));
      applyBoardVisual();
      if (state.phase === 'ready') syncHud();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  if (startBtn) startBtn.addEventListener('click', startRun);
  if (actionBtn) actionBtn.addEventListener('click', triggerAction);
  if (restartBtn) restartBtn.addEventListener('click', startRun);
  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('pointerdown', onWindowPointerDown);

  function destroy() {
    close();
    window.removeEventListener('keydown', onKeyDown, true);
    window.removeEventListener('pointerdown', onWindowPointerDown);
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
