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
} from './artisanFoodCraft.js?v=202612211900';
import {
  createPalacePMREMEnv,
  createGlowDotTexture,
  createSoftSunbeamTexture,
  createScrollworkWallpaperMaps,
  createTuftedLeatherMaps,
  createPorcelainTileMaps,
  createPalacePaintingTexture,
  createStainedGlassLightPoolTexture,
  buildRomanCorinthianColumn,
  buildMarieThereseChandelier,
  buildTuftedLeatherSofa,
  buildConcertGrandPiano,
  createGrandPianoPlayer,
  buildCuteBallroomAnimals,
  buildPoolFloatie,
  buildAnimatedParasol,
  buildMullionedCasementWindow,
  buildWindowExteriorVista,
  buildWarmPalaceFireplace,
  buildConcertHarp,
  playHarpGlissando
} from './manorPalaceCraft.js?v=202612211900';
import { buildManorBasement } from './manorBasement.js?v=202612211900';

// =========================================================================
// COMPLEMENTARY PALACE TEXTURES
// =========================================================================
function createDanceMedallionTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#faf3ee'; ctx.fillRect(0, 0, 512, 512);
  const cx = 256, cy = 256;
  ctx.beginPath(); ctx.arc(cx, cy, 248, 0, Math.PI * 2);
  ctx.fillStyle = '#f4dae5'; ctx.fill();
  ctx.lineWidth = 14; ctx.strokeStyle = '#d4a64a'; ctx.stroke();
  ctx.beginPath(); ctx.arc(cx, cy, 212, 0, Math.PI * 2);
  ctx.fillStyle = '#fcf8f4'; ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = '#c89b44'; ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const rOut = i % 2 === 0 ? 196 : 138;
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(a - 0.14) * 46, cy + Math.sin(a - 0.14) * 46);
    ctx.lineTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
    ctx.lineTo(cx + Math.cos(a + 0.14) * 46, cy + Math.sin(a + 0.14) * 46);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? '#e2bb63' : '#cf9cc0'; ctx.fill();
  }
  ctx.beginPath(); ctx.arc(cx, cy, 38, 0, Math.PI * 2);
  ctx.fillStyle = '#fff9f2'; ctx.fill();
  ctx.lineWidth = 6; ctx.strokeStyle = '#d4a64a'; ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFrescoCeilingTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(256, 256, 40, 256, 256, 300);
  g.addColorStop(0, '#fff4df'); g.addColorStop(0.55, '#dcd6f2'); g.addColorStop(1, '#ead2e4');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = '#d4a64a'; ctx.lineWidth = 14; ctx.strokeRect(18, 18, 476, 476);
  ctx.beginPath(); ctx.arc(256, 256, 178, 0, Math.PI * 2); ctx.lineWidth = 10; ctx.stroke();
  ctx.fillStyle = 'rgba(255,250,240,0.58)';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath(); ctx.arc(256 + Math.cos(a) * 110, 256 + Math.sin(a) * 110, 34, 0, Math.PI * 2); ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTranslucentRoseWindowTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 512);
  const cx = 256, cy = 256;
  const g = ctx.createRadialGradient(cx, cy, 12, cx, cy, 246);
  g.addColorStop(0, 'rgba(255,232,120,0.96)');
  g.addColorStop(0.28, 'rgba(238,68,128,0.88)');
  g.addColorStop(0.58, 'rgba(148,72,226,0.86)');
  g.addColorStop(0.84, 'rgba(42,128,238,0.88)');
  g.addColorStop(1, 'rgba(38,24,78,0.96)');
  ctx.beginPath(); ctx.arc(cx, cy, 242, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
  ctx.lineWidth = 12; ctx.strokeStyle = '#d4a64a'; ctx.stroke();
  const petalCols = ['#ff6896', '#ffd254', '#56a8ff', '#be74f8', '#44d6c4', '#ff8c66'];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * 240, cy + Math.sin(a) * 240);
    ctx.lineWidth = 6; ctx.strokeStyle = '#3a2438'; ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a + 0.26) * 155, cy + Math.sin(a + 0.26) * 155, 34, 0, Math.PI * 2);
    ctx.fillStyle = petalCols[i % petalCols.length];
    ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#e5be64'; ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(cx, cy, 62, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,244,192,0.90)'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#e5be64'; ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPrincessRunnerTexture() {
  const c = document.createElement('canvas');
  c.width = 256; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#c580b0'; ctx.fillRect(0, 0, 256, 512);
  ctx.strokeStyle = '#f0cc6c'; ctx.lineWidth = 14; ctx.strokeRect(10, 0, 236, 512);
  ctx.strokeStyle = 'rgba(255,238,182,0.60)'; ctx.lineWidth = 3; ctx.strokeRect(28, 0, 200, 512);
  ctx.fillStyle = 'rgba(255,238,176,0.72)';
  for (let y = 40; y < 512; y += 84) {
    for (let x = 68; x <= 188; x += 60) {
      ctx.beginPath(); ctx.moveTo(x, y - 16);
      ctx.quadraticCurveTo(x + 12, y - 4, x, y + 16);
      ctx.quadraticCurveTo(x - 12, y - 4, x, y - 16);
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
      const cols = ['#3ac2e0', '#58d8ef', '#2cb0d0', '#7ce2f4'];
      ctx.fillStyle = cols[(x * 3 + y * 5) % cols.length];
      ctx.fillRect(x * s, y * s, s, s);
      ctx.strokeStyle = 'rgba(255,255,255,0.44)'; ctx.lineWidth = 1.5;
      ctx.strokeRect(x * s, y * s, s, s);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 4);
  return tex;
}

function makePose(posArr, targetArr) {
  const pos = new THREE.Vector3(posArr[0], posArr[1], posArr[2]);
  const dx = targetArr[0] - pos.x, dy = targetArr[1] - pos.y, dz = targetArr[2] - pos.z;
  return { pos, yaw: Math.atan2(-dx, -dz), pitch: Math.atan2(dy, Math.max(0.001, Math.hypot(dx, dz))) };
}

// =========================================================================
// MAIN GRAND TWO-STORY PALACE FACTORY
// =========================================================================
export function createManorInterior({ clientToNdc, onPlayChime, onShowToast, onOpenDecorator, onGoToGarden } = {}) {
  const overlay = document.getElementById('manor-overlay');
  if (!overlay) {
    return { open: () => {}, close: () => {}, isOpen: () => false, resize: () => {}, render: () => {}, destroy: () => {} };
  }

  const viewBtns = Array.from(document.querySelectorAll('.mn-view-btn'));
  const btnPatisserie = document.getElementById('btn-mn-patisserie');
  const btnWalkStairs = document.getElementById('btn-mn-walk-stairs');
  const btnLights = document.getElementById('btn-mn-lights');
  const btnDayCycle = document.getElementById('btn-mn-daycycle');
  const btnFpv = document.getElementById('btn-mn-fpv');
  const btnDecorate = document.getElementById('btn-mn-decorate');
  const btnClose = document.getElementById('btn-mn-close');

  const extraBar = document.getElementById('mn-extra-bar');
  const floatBtns = Array.from(document.querySelectorAll('.mn-float-btn[data-floatie]'));
  const btnParasol = document.getElementById('btn-mn-parasol');
  const btnRideFloatie = document.getElementById('btn-mn-ride-floatie');
  const btnExitFloatie = document.getElementById('btn-mn-exit-floatie');

  const basementBar = document.getElementById('mn-basement-bar');
  const bsViewBtns = Array.from(document.querySelectorAll('.mn-bs-btn'));
  const btnSearSteak = document.getElementById('btn-mn-sear-steak');
  const btnBaseDessert = document.getElementById('btn-mn-base-dessert');
  const btnPourWine = document.getElementById('btn-mn-pour-wine');
  const btnCutCheese = document.getElementById('btn-mn-cut-cheese');
  const btnUp1F = document.getElementById('btn-mn-up-1f');
  const steakCutSel = document.getElementById('mn-steak-cut');
  const steakDishBtns = Array.from(document.querySelectorAll('.mn-dish-btn'));
  const cheeseBtns = Array.from(document.querySelectorAll('.mn-cheese-btn'));
  const foodCard = document.getElementById('mn-food-card');
  const fcTitle = document.getElementById('mn-fc-title');
  const fcSub = document.getElementById('mn-fc-sub');
  const fcOrigin = document.getElementById('mn-fc-origin');
  const fcIng = document.getElementById('mn-fc-ing');
  const fcTip = document.getElementById('mn-fc-tip');
  const btnFcClose = document.getElementById('btn-mn-fc-close');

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

  // Scene & Day/Sunset/Night Lighting
  const mnScene = new THREE.Scene();
  mnScene.background = new THREE.Color(0x8dbce8);
  mnScene.fog = new THREE.FogExp2(0xcde2f8, 0.0055);
  const mnCamera = new THREE.PerspectiveCamera(54, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 100);

  const hemiLight = new THREE.HemisphereLight(0xfffaf4, 0x8a7482, 1.25);
  const keySunLight = new THREE.DirectionalLight(0xfff6e8, 1.55); keySunLight.position.set(-10, 12, 8);
  const centerChandLight = new THREE.PointLight(0xffe6b8, 3.6, 22, 1.15); centerChandLight.position.set(0, 6.2, 1.6);
  const teaLight = new THREE.PointLight(0xfff2de, 2.8, 10, 1.2); teaLight.position.set(-7.0, 3.2, 1.2);
  const stairRoseLight = new THREE.PointLight(0xffd2ec, 2.8, 14, 1.2); stairRoseLight.position.set(0, 5.2, -6.2);
  const hearthLight = new THREE.PointLight(0xff943c, 3.4, 12, 1.3); hearthLight.position.set(9.4, 1.6, -2.4);
  const masterLight = new THREE.PointLight(0xffdce8, 2.6, 12, 1.25); masterLight.position.set(-8.0, 7.6, 0.4);
  const guestLight = new THREE.PointLight(0xe4d4ff, 2.5, 12, 1.25); guestLight.position.set(8.0, 7.6, 0.4);
  const poolGlowLight = new THREE.PointLight(0x4ae8ff, 1.6, 14, 1.2); poolGlowLight.position.set(1.8, 5.2, 13.8);
  mnScene.add(hemiLight, keySunLight, centerChandLight, teaLight, stairRoseLight, hearthLight, masterLight, guestLight, poolGlowLight);

  // Tactile PBR Palace Materials
  const goldBrushed = createBrushedMetalMaps('#e5be64', 0.14);
  const hammeredSilver = createHammeredMetalMaps('#e2e6ee');
  const tilePack = createPorcelainTileMaps(7, 6);
  const wpLowerPack = createScrollworkWallpaperMaps('#f6eaee', '#d8b464', 4, 1);
  const wpUpperPack = createScrollworkWallpaperMaps('#ecdae4', '#e0be6c', 4, 1);
  const leatherBlushPack = createTuftedLeatherMaps('#be6e88');
  const leatherIvoryPack = createTuftedLeatherMaps('#e8d8cc');
  let envReady = false;

  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf4cf72, map: goldBrushed.map, bumpMap: goldBrushed.bumpMap, bumpScale: 0.008, roughnessMap: goldBrushed.roughnessMap, roughness: 0.24, metalness: 0.68, emissive: 0x422e0c, emissiveIntensity: 0.18 });
  const brassMat = goldMat;
  const silverSalverMat = new THREE.MeshStandardMaterial({ color: 0xeaf0f6, map: hammeredSilver.map, bumpMap: hammeredSilver.bumpMap, bumpScale: 0.016, roughness: 0.22, metalness: 0.92 });
  const ivoryMat = new THREE.MeshPhysicalMaterial({ color: 0xfffaf6, roughness: 0.30, clearcoat: 0.28 });
  const marbleFloorMat = new THREE.MeshPhysicalMaterial({ map: tilePack.map, bumpMap: tilePack.bumpMap, bumpScale: 0.016, roughnessMap: tilePack.roughnessMap, roughness: 0.22, clearcoat: 0.65, clearcoatRoughness: 0.14 });
  const whiteMarbleMat = new THREE.MeshPhysicalMaterial({ color: 0xfbf7f2, roughness: 0.18, clearcoat: 0.48 });
  const wallLowerMat = new THREE.MeshStandardMaterial({ map: wpLowerPack.map, bumpMap: wpLowerPack.bumpMap, bumpScale: 0.022, roughnessMap: wpLowerPack.roughnessMap, roughness: 0.72 });
  const wallUpperMat = new THREE.MeshStandardMaterial({ map: wpUpperPack.map, bumpMap: wpUpperPack.bumpMap, bumpScale: 0.022, roughnessMap: wpUpperPack.roughnessMap, roughness: 0.72 });
  const blushLeatherMat = new THREE.MeshPhysicalMaterial({ map: leatherBlushPack.map, bumpMap: leatherBlushPack.bumpMap, bumpScale: 0.032, roughnessMap: leatherBlushPack.roughnessMap, roughness: 0.46, clearcoat: 0.28, clearcoatRoughness: 0.38 });
  const ivoryLeatherMat = new THREE.MeshPhysicalMaterial({ map: leatherIvoryPack.map, bumpMap: leatherIvoryPack.bumpMap, bumpScale: 0.030, roughnessMap: leatherIvoryPack.roughnessMap, roughness: 0.46, clearcoat: 0.28, clearcoatRoughness: 0.38 });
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
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.011, 10, 28), goldMat); band.rotation.x = Math.PI / 2; t.add(band);
    const jMat = new THREE.MeshPhysicalMaterial({ color: jewelHex, emissive: jewelHex, emissiveIntensity: 0.35, roughness: 0.06, clearcoat: 1.0 });
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 1.4 - Math.PI * 0.7;
      const h = i === 2 ? 0.095 : (i === 1 || i === 3 ? 0.068 : 0.048);
      const prong = new THREE.Mesh(new THREE.ConeGeometry(0.016, h, 8), goldMat); prong.position.set(Math.sin(a) * 0.086, h * 0.5, Math.cos(a) * 0.086);
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(i === 2 ? 0.020 : 0.013, 0), jMat); orb.position.set(Math.sin(a) * 0.086, h + 0.008, Math.cos(a) * 0.086);
      t.add(prong, orb);
    }
    t.scale.setScalar(scale);
    return t;
  }

  function buildBalustradeRun(x0, z0, x1, z1, yBase, count) {
    const bg = new THREE.Group();
    const dx = x1 - x0, dz = z1 - z0, len = Math.hypot(dx, dz), ang = Math.atan2(dx, dz);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, len), ivoryMat); rail.position.set((x0 + x1) / 2, yBase + 0.92, (z0 + z1) / 2); rail.rotation.y = ang;
    const goldTop = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.04, len), goldMat); goldTop.position.set((x0 + x1) / 2, yBase + 0.98, (z0 + z1) / 2); goldTop.rotation.y = ang;
    const kick = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.10, len), ivoryMat); kick.position.set((x0 + x1) / 2, yBase + 0.05, (z0 + z1) / 2); kick.rotation.y = ang;
    bg.add(rail, goldTop, kick);
    for (let i = 0; i <= count; i++) {
      const t = i / Math.max(1, count);
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.048, 0.86, 10), ivoryMat);
      b.position.set(x0 + dx * t, yBase + 0.48, z0 + dz * t); bg.add(b);
    }
    return bg;
  }

  // =========================================================================
  // 1. GRAND PALACE SHELL + SCROLLWORK WALLPAPER + ROMAN COLUMNS + 3 CHANDELIERS
  // =========================================================================
  const floor1 = new THREE.Mesh(new THREE.PlaneGeometry(22.4, 18.4), marbleFloorMat); floor1.rotation.x = -Math.PI / 2; mnScene.add(floor1);

  const backLower = new THREE.Mesh(new THREE.BoxGeometry(22.4, 4.65, 0.30), wallLowerMat); backLower.position.set(0, 2.325, -9.05);
  const backUpper = new THREE.Mesh(new THREE.BoxGeometry(22.4, 5.0, 0.30), wallUpperMat); backUpper.position.set(0, 7.15, -9.05);
  // Pierced Left Wall (`x = -11.05`) leaving 3 crisp apertures for 1F (`y=0.95..4.15`) & 2F (`y=5.35..8.45`) mullioned windows!
  const WIN_ZS = [-4.6, 1.0, 5.6];
  const leftSpansZ = [[-9.2, -5.72], [-3.48, -0.12], [2.12, 4.48], [6.72, 9.2]];
  leftSpansZ.forEach(([z0, z1]) => {
    const len = z1 - z0, zc = (z0 + z1) * 0.5;
    const pLow = new THREE.Mesh(new THREE.BoxGeometry(0.30, 4.65, len), wallLowerMat); pLow.position.set(-11.05, 2.325, zc);
    const pUp = new THREE.Mesh(new THREE.BoxGeometry(0.30, 5.0, len), wallUpperMat); pUp.position.set(-11.05, 7.15, zc);
    mnScene.add(pLow, pUp);
  });
  WIN_ZS.forEach((wz) => {
    const apron1 = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.95, 2.24), wallLowerMat); apron1.position.set(-11.05, 0.475, wz);
    const lintel1 = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.50, 2.24), wallLowerMat); lintel1.position.set(-11.05, 4.40, wz);
    const apron2 = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.70, 2.24), wallUpperMat); apron2.position.set(-11.05, 5.00, wz);
    const lintel2 = new THREE.Mesh(new THREE.BoxGeometry(0.30, 1.20, 2.24), wallUpperMat); lintel2.position.set(-11.05, 9.05, wz);
    mnScene.add(apron1, lintel1, apron2, lintel2);
  });
  const rightLower = new THREE.Mesh(new THREE.BoxGeometry(0.30, 4.65, 18.4), wallLowerMat); rightLower.position.set(11.05, 2.325, 0);
  const rightUpper = new THREE.Mesh(new THREE.BoxGeometry(0.30, 5.0, 18.4), wallUpperMat); rightUpper.position.set(11.05, 7.15, 0);
  const frontLower = new THREE.Mesh(new THREE.BoxGeometry(22.4, 4.65, 0.30), wallLowerMat); frontLower.position.set(0, 2.325, 9.05);
  const frontUpperL = new THREE.Mesh(new THREE.BoxGeometry(6.4, 5.0, 0.30), wallUpperMat); frontUpperL.position.set(-7.8, 7.15, 9.05);
  const frontUpperR = new THREE.Mesh(new THREE.BoxGeometry(6.4, 5.0, 0.30), wallUpperMat); frontUpperR.position.set(7.8, 7.15, 9.05);
  const frontHeader = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.95, 0.34), goldMat); frontHeader.position.set(0, 9.12, 9.05);
  [-4.4, 4.4].forEach((dx, i) => {
    const door = new THREE.Mesh(new THREE.BoxGeometry(1.9, 3.8, 0.08), crystalMat);
    door.position.set(dx + (i === 0 ? 0.52 : -0.52), 6.62, 8.95); door.rotation.y = i === 0 ? -1.32 : 1.32;
    const frame = new THREE.Mesh(new THREE.BoxGeometry(1.98, 0.14, 0.12), goldMat);
    frame.position.set(door.position.x, 8.50, door.position.z); frame.rotation.y = door.rotation.y;
    mnScene.add(door, frame);
  });
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(22.4, 18.4), new THREE.MeshStandardMaterial({ map: createFrescoCeilingTexture(), roughness: 0.62 }));
  ceiling.rotation.x = Math.PI / 2; ceiling.position.y = 9.58;
  mnScene.add(backLower, backUpper, rightLower, rightUpper, frontLower, frontUpperL, frontUpperR, frontHeader, ceiling);

  // Authentic 16-Fluted Roman Corinthian Columns!
  [-10.4, 10.4].forEach((cx) => [-6.0, -1.8, 2.6, 6.8].forEach((cz) => mnScene.add(buildRomanCorinthianColumn(cx, cz, 9.55, whiteMarbleMat, goldMat))));
  mnScene.add(buildRomanCorinthianColumn(-2.6, -8.4, 9.55, whiteMarbleMat, goldMat), buildRomanCorinthianColumn(2.6, -8.4, 9.55, whiteMarbleMat, goldMat));

  // Framed Baroque Oil Paintings on Palace Gallery Walls!
  const addPainting = (x, y, z, ry, themeIdx) => {
    const pg = new THREE.Group(); pg.position.set(x, y, z); pg.rotation.y = ry;
    const frame = new THREE.Mesh(createRoundedBoxGeo(2.35, 1.78, 0.10, 0.03, 2), goldMat);
    const canvas = new THREE.Mesh(new THREE.PlaneGeometry(2.04, 1.48), new THREE.MeshStandardMaterial({ map: createPalacePaintingTexture(themeIdx), roughness: 0.45 }));
    canvas.position.z = 0.068;
    pg.add(frame, canvas); mnScene.add(pg);
  };
  addPainting(-6.4, 2.55, -8.82, 0, 0);
  addPainting(6.4, 2.55, -8.82, 0, 1);
  addPainting(10.82, 2.65, 3.6, -Math.PI / 2, 2);

  // Openable 3D Mullioned French Casement Windows (`1F` & `2F`) + Exterior Flower Boxes + Outdoor Vista!
  const glowDotTex = createGlowDotTexture();
  const palaceWindows = [];
  const winSunBeams = [];
  const winFloorLights = [];
  WIN_ZS.forEach((wz, wi) => {
    const w1 = buildMullionedCasementWindow(wi, { width: 2.24, height: 3.20, ivoryMat, goldMat, roseVelvetMat, hasFlowerBox: true });
    w1.group.position.set(-11.02, 2.55, wz);
    mnScene.add(w1.group); palaceWindows.push(w1);

    const w2 = buildMullionedCasementWindow(wi + 3, { width: 2.24, height: 3.10, ivoryMat, goldMat, roseVelvetMat, hasFlowerBox: true });
    w2.group.position.set(-11.02, 6.90, wz);
    mnScene.add(w2.group); palaceWindows.push(w2);

    // Feathered soft golden sunlight shaft entering through each 1F window + floor light oval (ZERO hard white edges!)
    const beamTex = createSoftSunbeamTexture();
    const beamMat = new THREE.MeshBasicMaterial({ map: beamTex, color: 0xffe6a8, transparent: true, opacity: 0.18, blending: THREE.NormalBlending, depthWrite: false, side: THREE.DoubleSide });
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 3.4), beamMat);
    beam.position.set(-9.1, 1.95, wz); beam.rotation.z = -0.62;
    mnScene.add(beam); winSunBeams.push(beam);

    const flMat = new THREE.MeshBasicMaterial({ map: beamTex, color: 0xffe8b4, transparent: true, opacity: 0.22, blending: THREE.NormalBlending, depthWrite: false });
    const flOval = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.2), flMat);
    flOval.rotation.x = -Math.PI / 2; flOval.position.set(-8.2, 0.022, wz);
    mnScene.add(flOval); winFloorLights.push(flOval);
  });
  const windowVista = buildWindowExteriorVista({ glowDotTex });
  mnScene.add(windowVista.group);

  // Build 3-Zone Vaulted Chateau Basement (`y = -5.6`: Steak & Dessert Kitchen, Wine Cellar, Cheese Cave)
  const basement = buildManorBasement({ goldMat, ivoryMat, crystalMat, glowDotTex });
  mnScene.add(basement.group);

  // 3 Authentic Marie-Thérèse Crystal Chandeliers
  const chandCenter = buildMarieThereseChandelier(goldMat, crystalMat, ivoryMat, 1.12, 12); chandCenter.position.set(0, 9.55, 1.6);
  const chandLeft = buildMarieThereseChandelier(goldMat, crystalMat, ivoryMat, 0.68, 8); chandLeft.position.set(-7.0, 4.58, 1.2);
  const chandRight = buildMarieThereseChandelier(goldMat, crystalMat, ivoryMat, 0.68, 8); chandRight.position.set(7.0, 4.58, 1.2);
  mnScene.add(chandCenter, chandLeft, chandRight);

  // Exterior Sky Elements (Stars & Moon in Night mode; Clouds in Day/Sunset)
  const starCount = 260;
  const starArr = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    starArr[i * 3] = (Math.sin(i * 12.7) * 0.5) * 44;
    starArr[i * 3 + 1] = 5.5 + Math.abs(Math.cos(i * 7.3)) * 18;
    starArr[i * 3 + 2] = 21.0 + (i % 7) * 2.0;
  }
  const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.BufferAttribute(starArr, 3));
  const starPts = new THREE.Points(starGeo, new THREE.PointsMaterial({ map: glowDotTex, color: 0xfff5d4, size: 0.42, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
  const moonDisc = new THREE.Mesh(new THREE.CircleGeometry(1.55, 28), new THREE.MeshBasicMaterial({ color: 0xfff4d0, side: THREE.DoubleSide }));
  moonDisc.position.set(7.2, 13.5, 25.0);
  const dayClouds = new THREE.Group();
  [[-10, 12, 26, 2.2], [8, 14, 28, 2.6], [-2, 15.5, 30, 3.0]].forEach(([cx, cy, cz, cs]) => {
    const cg = new THREE.Group(); cg.position.set(cx, cy, cz);
    [[-1.2, 0, 0, 1.0], [0, 0.5, 0, 1.35], [1.2, 0.1, 0, 0.95]].forEach(([ox, oy, oz, r]) => {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), new THREE.MeshBasicMaterial({ color: 0xfffaf6, transparent: true, opacity: 0.85 }));
      puff.position.set(ox * cs * 0.6, oy * cs * 0.5, oz); puff.scale.set(cs, cs * 0.62, cs * 0.5); cg.add(puff);
    });
    dayClouds.add(cg);
  });
  mnScene.add(starPts, moonDisc, dayClouds);

  // =========================================================================
  // 2. SOLID NON-CLIPPING T-SHAPED DOUBLE STAIRCASE + TRANSLUCENT ROSE WINDOW
  // =========================================================================
  const stairGroup = new THREE.Group(); mnScene.add(stairGroup);
  const lowerSteps = 12;
  for (let i = 0; i < lowerSteps; i++) {
    const t = i / lowerSteps, h = (i + 1) * (2.35 / lowerSteps), sz = -2.2 - t * 3.8;
    const step = new THREE.Mesh(new THREE.BoxGeometry(2.9, h, 0.36), whiteMarbleMat); step.position.set(0, h / 2, sz);
    const carp = new THREE.Mesh(new THREE.BoxGeometry(1.68, 0.028, 0.38), crimsonCarpetMat); carp.position.set(0, h + 0.014, sz);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.76, 8), goldMat); rod.rotation.z = Math.PI / 2; rod.position.set(0, h + 0.016, sz + 0.16);
    stairGroup.add(step, carp, rod);
  }
  [-1.52, 1.52].forEach((nx) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.18, 0.28), whiteMarbleMat); post.position.set(nx, 0.59, -1.96);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.08, 0.34), goldMat); cap.position.set(nx, 1.20, -1.96);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), new THREE.MeshPhysicalMaterial({ color: 0xfff0d0, emissive: 0xffd284, emissiveIntensity: 0.45, clearcoat: 1.0, roughness: 0.08 }));
    orb.position.set(nx, 1.38, -1.96);
    stairGroup.add(post, cap, orb);
    stairGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(nx, 1.08, -2.0), new THREE.Vector3(nx, 3.38, -6.0)), 12, 0.052, 10, false), goldMat));
    for (let b = 0; b <= 10; b++) {
      const bt = b / 10;
      const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.044, 0.90, 8), ivoryMat);
      bal.position.set(nx, 0.55 + bt * 2.35, -2.2 - bt * 3.7); stairGroup.add(bal);
    }
  });
  const landing = new THREE.Mesh(new THREE.BoxGeometry(4.4, 2.35, 2.8), whiteMarbleMat); landing.position.set(0, 1.175, -7.4);
  const landingCarpet = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.03, 1.65), crimsonCarpetMat); landingCarpet.position.set(0, 2.365, -7.4);

  // Backlit TRANSLUCENT Stained-Glass Rose Window + Colorful Light Pool Cast onto Floor!
  const roseBackMat = new THREE.MeshBasicMaterial({ color: 0xfff0d8 });
  const roseBack = new THREE.Mesh(new THREE.CircleGeometry(2.12, 36), roseBackMat); roseBack.position.set(0, 6.25, -8.87);
  const roseWin = new THREE.Mesh(new THREE.CircleGeometry(2.10, 36), new THREE.MeshBasicMaterial({ map: createTranslucentRoseWindowTexture(), transparent: true, opacity: 0.90 }));
  roseWin.position.set(0, 6.25, -8.84);
  const roseRim = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.12, 10, 40), goldMat); roseRim.position.set(0, 6.25, -8.82);
  // Vivid Colored Stained-Glass Projections (`NormalBlending` so jewel colors show clearly over white marble!)
  const rosePoolTex = createStainedGlassLightPoolTexture();
  const stainedPoolMat = new THREE.MeshBasicMaterial({ map: rosePoolTex, transparent: true, opacity: 0.64, blending: THREE.NormalBlending, depthWrite: false });
  const stainedPoolFloor = new THREE.Mesh(new THREE.CircleGeometry(3.35, 42), stainedPoolMat);
  stainedPoolFloor.rotation.x = -Math.PI / 2; stainedPoolFloor.position.set(0, 0.026, -0.35);
  const stainedPoolStairs = new THREE.Mesh(new THREE.CircleGeometry(1.98, 36), stainedPoolMat);
  stainedPoolStairs.rotation.x = -Math.PI / 2; stainedPoolStairs.position.set(0, 2.392, -7.15);
  const stainedPoolMid = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.2), stainedPoolMat);
  stainedPoolMid.rotation.x = -0.98; stainedPoolMid.position.set(0, 1.38, -4.05);

  // Feathered Diagonal Translucent Colored Sunbeam Shafts pouring from the Rose Window
  const roseBeamGroup = new THREE.Group();
  const roseBeamMats = [];
  const roseBeamTex = createSoftSunbeamTexture();
  [[0xf46aa6, -0.95, 0.24], [0xffcc52, 0.0, 0.26], [0x5898ff, 0.95, 0.24]].forEach(([hex, ox, opa]) => {
    const bm = new THREE.MeshBasicMaterial({ map: roseBeamTex, color: hex, transparent: true, opacity: opa, blending: THREE.NormalBlending, depthWrite: false, side: THREE.DoubleSide });
    roseBeamMats.push(bm);
    const beam = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 8.6), bm);
    beam.position.set(ox, 3.65, -4.65);
    beam.rotation.set(0.76, ox * 0.12, 0);
    roseBeamGroup.add(beam);
  });
  stairGroup.add(landing, landingCarpet, roseBack, roseWin, roseRim, stainedPoolFloor, stainedPoolStairs, stainedPoolMid, roseBeamGroup);

  // Symmetrical Left & Right Upper T-Wings w/ SOLID Marble Stair Carriages!
  [-1, 1].forEach((dir) => {
    const wingSteps = 11;
    for (let i = 0; i < wingSteps; i++) {
      const t = i / wingSteps, h = 2.35 + (i + 1) * (2.30 / wingSteps), sx = dir * (2.2 + t * 4.0);
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.44, h, 2.55), whiteMarbleMat); st.position.set(sx, h / 2, -7.4);
      const cp = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.028, 1.62), crimsonCarpetMat); cp.position.set(sx, h + 0.014, -7.4);
      stairGroup.add(st, cp);
    }
    stairGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(dir * 2.15, 3.35, -6.12), new THREE.Vector3(dir * 6.2, 5.65, -6.12)), 12, 0.052, 10, false), goldMat));
    for (let b = 0; b <= 9; b++) {
      const bt = b / 9;
      const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.044, 0.92, 8), ivoryMat);
      bal.position.set(dir * (2.2 + bt * 4.0), 2.85 + bt * 2.30, -6.12); stairGroup.add(bal);
    }
  });

  // =========================================================================
  // 3. 1F BALLROOM (NO HUMAN DOLLS!), ANIMAL WALTZ, CONCERT GRAND PIANO & LEATHER SOFA
  // =========================================================================
  const medallion = new THREE.Mesh(
    new THREE.CircleGeometry(3.25, 48),
    new THREE.MeshPhysicalMaterial({ map: createDanceMedallionTexture(), roughness: 0.16, clearcoat: 0.72 })
  );
  medallion.rotation.x = -Math.PI / 2; medallion.position.set(0, 0.018, 1.8);
  tagInteractive(medallion, { type: 'danceFloor', message: '🐾 长按舞池圆徽即可召唤小动物华尔兹舞会！' });
  mnScene.add(medallion);

  const ballroomAnimals = buildCuteBallroomAnimals(goldMat);
  let animalsActive = false;
  mnScene.add(ballroomAnimals.group);

  const fairyCount = 42;
  const fairyArr = new Float32Array(fairyCount * 3);
  const fairyGeo = new THREE.BufferGeometry(); fairyGeo.setAttribute('position', new THREE.BufferAttribute(fairyArr, 3));
  const fairyPts = new THREE.Points(fairyGeo, new THREE.PointsMaterial({ map: glowDotTex, color: 0xffe89c, size: 0.22, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, depthWrite: false }));
  mnScene.add(fairyPts);

  // Concert Grand Piano + Auto-Playing Web Audio Royal Waltz!
  const piano = buildConcertGrandPiano(goldMat, blushLeatherMat);
  piano.group.position.set(6.8, 0, 1.8); piano.group.rotation.y = -0.68;
  tagInteractive(piano.group, { type: 'grandPiano', message: '🎹 长按三角钢琴即可自动弹奏《皇家圣诞华尔兹》！' });
  mnScene.add(piano.group);
  const pianoPlayer = createGrandPianoPlayer();
  let lastStruckKey = -1;
  let lastStrikeT = 0;

  // Tufted Leather Chesterfield Sofa beside Fireplace
  const loungeSofa = buildTuftedLeatherSofa(blushLeatherMat, goldMat);
  loungeSofa.position.set(7.6, 0, -3.2); loungeSofa.rotation.y = -1.1;
  mnScene.add(loungeSofa);

  // Upgraded Carved Marble Warm Palace Fireplace + Golden Baroque Concert Harp!
  const palaceFireplace = buildWarmPalaceFireplace(whiteMarbleMat, goldMat, ironMat, glowDotTex);
  const fireplaceGroup = palaceFireplace.group;
  fireplaceGroup.position.set(10.55, 0, -2.4); fireplaceGroup.rotation.y = -Math.PI / 2;
  tagInteractive(fireplaceGroup, { type: 'manorFireplace', message: '🔥 添了一把玫瑰木柴火，壁炉烈焰与火星温暖照亮整个舞会大厅！' });
  mnScene.add(fireplaceGroup);

  const harp = buildConcertHarp(goldMat, ivoryMat);
  harp.group.position.set(5.4, 0, -5.5); harp.group.rotation.y = -0.52;
  tagInteractive(harp.group, { type: 'concertHarp', message: '🎼 拨动皇家黄金竖琴，流淌出如梦似幻的竖琴琶音！' });
  mnScene.add(harp.group);

  // Rear-left Stone Arched Entrance Portal leading straight down stairs into the Basement!
  const bsPortal = new THREE.Group(); bsPortal.position.set(-8.6, 0, -8.5);
  const pArch = new THREE.Mesh(new THREE.TorusGeometry(1.18, 0.14, 10, 24, Math.PI), goldMat); pArch.position.y = 2.02;
  const pL = new THREE.Mesh(new THREE.BoxGeometry(0.26, 2.02, 0.34), whiteMarbleMat); pL.position.set(-1.18, 1.01, 0);
  const pR = pL.clone(); pR.position.x = 1.18;
  const pVoid = new THREE.Mesh(new THREE.PlaneGeometry(2.16, 2.02), new THREE.MeshBasicMaterial({ color: 0x3b2c22 })); pVoid.position.set(0, 1.01, -0.10);
  const pArchFill = new THREE.Mesh(new THREE.CircleGeometry(1.10, 24, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0x3b2c22 })); pArchFill.position.set(0, 2.02, -0.10);
  for (let s = 0; s < 5; s++) {
    const miniSt = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.12, 0.24), new THREE.MeshStandardMaterial({ color: 0x9c8874, roughness: 0.85 }));
    miniSt.position.set(0, 0.14 + s * 0.24, -0.02); bsPortal.add(miniSt);
  }
  const pLamp = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd888 })); pLamp.position.set(0, 3.38, 0.25);
  bsPortal.add(pArch, pL, pR, pVoid, pArchFill, pLamp);
  tagInteractive(bsPortal, { type: 'basementPortal', message: '🪜 沿着石阶步入地下室牛排坊、皇家酒窖与奶酪窖！' });
  mnScene.add(bsPortal);

  // =========================================================================
  // 4. 1F LEFT WING: ROYAL AFTERNOON TEA SALON (Damask Runner + 8 Desserts)
  // =========================================================================
  const banquetGroup = new THREE.Group(); banquetGroup.position.set(-7.0, 0, 1.2);
  const bCloth = new THREE.Mesh(createRoundedBoxGeo(1.78, 0.78, 3.12, 0.04, 2), ivoryMat); bCloth.position.y = 0.35; // top = 0.78
  const runnerTop = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.016, 3.22), princessRunnerMat); runnerTop.position.y = 0.796;
  [-1.62, 1.62].forEach((rz) => {
    const drop = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.58, 0.016), princessRunnerMat); drop.position.set(0, 0.51, rz);
    const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.038, 0.10, 10), goldMat); tassel.position.set(0, 0.20, rz);
    banquetGroup.add(drop, tassel);
  });
  banquetGroup.add(bCloth, runnerTop);
  for (let sc = 0; sc < 14; sc++) {
    const sz = -1.42 + (sc / 13) * 2.84;
    [-0.935, 0.935].forEach((sx) => {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), goldMat); puff.scale.y = 0.62; puff.position.set(sx, 0.705, sz); banquetGroup.add(puff);
    });
  }
  [[-1.32, -0.78, Math.PI / 2], [-1.32, 0.78, Math.PI / 2], [1.32, -0.78, -Math.PI / 2], [1.32, 0.78, -Math.PI / 2]].forEach(([cx, cz, ry]) => {
    const ch = new THREE.Group(); ch.position.set(cx, 0, cz); ch.rotation.y = ry;
    const seat = new THREE.Mesh(createRoundedBoxGeo(0.56, 0.14, 0.56, 0.03, 1), blushLeatherMat); seat.position.y = 0.46;
    const back = new THREE.Mesh(createRoundedBoxGeo(0.56, 0.72, 0.10, 0.03, 1), blushLeatherMat); back.position.set(0, 0.84, -0.24);
    const backRim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.022, 8, 20, Math.PI), goldMat); backRim.position.set(0, 1.18, -0.24);
    [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.018, 0.42, 8), goldMat); leg.position.set(lx, 0.21, lz); ch.add(leg);
    });
    ch.add(seat, back, backRim); banquetGroup.add(ch);
  });
  [-0.95, 0.95].forEach((cz) => {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.11, 0.36, 14), goldMat); base.position.set(0, 0.98, cz);
    const cross = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.014, 8, 18, Math.PI), goldMat); cross.rotation.x = Math.PI; cross.position.set(0, 1.14, cz);
    banquetGroup.add(base, cross);
    [-0.14, 0, 0.14].forEach((bx, bi) => {
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, bi === 1 ? 0.18 : 0.12, 8), ivoryMat); stick.position.set(bx, bi === 1 ? 1.24 : 1.20, cz);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.036, 6, 6), new THREE.MeshBasicMaterial({ color: 0xffe8a0 })); fl.position.set(bx, bi === 1 ? 1.35 : 1.28, cz);
      banquetGroup.add(stick, fl);
    });
  });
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
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), pearlMat); bead.position.set(Math.cos(a) * (ct.r + 0.008), ct.y - ct.h * 0.45, Math.sin(a) * (ct.r + 0.008)); banquetGroup.add(bead);
      if (p % 2 === 0 && ti < 2) {
        const ros = new THREE.Mesh(tierRosGeo, pearlMat); ros.scale.setScalar(0.85); ros.position.set(Math.cos(a) * (ct.r - 0.012), ct.y + ct.h * 0.48, Math.sin(a) * (ct.r - 0.012)); banquetGroup.add(ros);
      }
    }
  });
  const centerTiara = buildMiniRoyalTiara(0.95, 0xc052d4); centerTiara.position.y = 1.355;
  const cRose = buildRealRoseMesh(0.55); cRose.position.set(0.18, 1.095, 0.14);
  const cStraw = buildRealStrawberryMesh(0.45); cStraw.position.set(-0.18, 1.095, 0.14);
  banquetGroup.add(centerTiara, cRose, cStraw);
  const potMat = new THREE.MeshPhysicalMaterial({ color: 0xfbe6f0, roughness: 0.14, clearcoat: 0.90 });
  const pot = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 14), potMat); pot.scale.y = 0.85; pot.position.set(0.12, 0.905, -0.58);
  const potLid = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), goldMat); potLid.position.set(0.12, 1.015, -0.58);
  const potSpout = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.028, 0.11, 10), potMat); potSpout.rotation.z = -0.78; potSpout.position.set(0.24, 0.925, -0.58);
  banquetGroup.add(pot, potLid, potSpout);
  tagInteractive(banquetGroup, { type: 'manorBanquet', message: '👑 已来到公主下午茶长桌！用花圃草莓与玫瑰制作皇室甜点吧～' });
  mnScene.add(banquetGroup);

  const dessertHolder = new THREE.Group(); banquetGroup.add(dessertHolder);
  const DESSERT_SLOTS = [[-0.56, -1.16], [0.56, -1.16], [-0.56, -0.40], [0.56, -0.40], [-0.56, 0.40], [0.56, 0.40], [-0.56, 1.16], [0.56, 1.16]];
  function build3DDessertMesh(recipeKey) {
    const g = new THREE.Group();
    const crumbMaps = createSpongeSideCrumbMaps(), crustMaps = createChouxCrustMaps();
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
          const b = buildRealStrawberryMesh(0.46); b.position.set(Math.cos(sa) * 0.075, 0.118, Math.sin(sa) * 0.075); b.rotation.set(Math.sin(sa) * 0.25, -sa, -Math.cos(sa) * 0.25); g.add(b);
        }
      }
      const leaf = new THREE.Mesh(createCuppedPetalGeometry(0.055, 0.08, 0.015), mintLeafMat); leaf.position.set(0, 0.14, 0); leaf.rotation.set(0.85, 0.4, 0.2); g.add(leaf);
    } else if (recipeKey === 'rose_macaron') {
      [{ y: 0.032, r: 0.145, n: 6, hex: 0xf498b8 }, { y: 0.095, r: 0.092, n: 4, hex: 0xd9426c }, { y: 0.158, r: 0.0, n: 1, hex: 0xf7b2ca }].forEach((tier) => {
        for (let i = 0; i < tier.n; i++) {
          const a = (i / Math.max(1, tier.n)) * Math.PI * 2;
          const mac = buildRealMacaronMesh(tier.hex, 0.56); mac.position.set(Math.cos(a) * tier.r, tier.y, Math.sin(a) * tier.r); g.add(mac);
        }
      });
      const cr = buildRealRoseMesh(0.58); cr.position.set(0, 0.215, 0);
      const tr = buildMiniRoyalTiara(0.52, 0x9b52e0); tr.position.set(0, 0.245, 0); g.add(cr, tr);
    } else if (recipeKey === 'velvet_cake') {
      const l1 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.07, 28), spongeMat); l1.position.y = 0.065;
      const l2 = new THREE.Mesh(new THREE.CylinderGeometry(0.156, 0.156, 0.048, 28), richCreamMat); l2.position.y = 0.122;
      const l3 = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.065, 28), spongeMat); l3.position.y = 0.178;
      const tc = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.028, 26), richCreamMat); tc.position.y = 0.224; g.add(l1, l2, l3, tc);
      for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const ros = new THREE.Mesh(rosMiniGeo, richCreamMat); ros.position.set(Math.cos(a) * 0.105, 0.236, Math.sin(a) * 0.105); g.add(ros); }
      const cb = buildRealStrawberryMesh(0.56); cb.position.set(-0.04, 0.244, 0.02);
      const rb = buildRealRoseMesh(0.48); rb.position.set(0.068, 0.244, -0.02);
      const mt = buildMiniRoyalTiara(0.68, 0xf0528c); mt.position.set(0, 0.255, 0); g.add(cb, rb, mt);
    } else if (recipeKey === 'royal_tea_tier') {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.38, 10), brassMat); pole.position.y = 0.21; g.add(pole);
      [{ y: 0.10, r: 0.17 }, { y: 0.22, r: 0.13 }, { y: 0.34, r: 0.09 }].forEach((tr, ti) => {
        const tray = new THREE.Mesh(new THREE.CylinderGeometry(tr.r, tr.r * 0.9, 0.016, 24), tartPlateMat); tray.position.y = tr.y;
        const rim = new THREE.Mesh(new THREE.TorusGeometry(tr.r, 0.008, 6, 24), brassMat); rim.rotation.x = Math.PI / 2; rim.position.y = tr.y + 0.008; g.add(tray, rim);
        if (ti === 0) for (let s = 0; s < 3; s++) {
          const a = (s / 3) * Math.PI * 2;
          const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.038, 0.044, 14), crustMat); sc.position.set(Math.cos(a) * 0.095, tr.y + 0.028, Math.sin(a) * 0.095);
          const cl = new THREE.Mesh(rosMiniGeo, richCreamMat); cl.scale.setScalar(0.65); cl.position.set(Math.cos(a) * 0.095, tr.y + 0.050, Math.sin(a) * 0.095); g.add(sc, cl);
        } else if (ti === 1) for (let m = 0; m < 3; m++) {
          const a = (m / 3) * Math.PI * 2 + 0.5;
          const mac = buildRealMacaronMesh(m % 2 === 0 ? 0xf498b8 : 0xa6d28c, 0.38); mac.position.set(Math.cos(a) * 0.072, tr.y + 0.012, Math.sin(a) * 0.072); g.add(mac);
        } else { const b = buildRealStrawberryMesh(0.32); b.position.set(0.038, tr.y + 0.012, 0); g.add(b); }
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
    loadManorGardenState().desserts.forEach((d, idx) => {
      const slot = DESSERT_SLOTS[idx % DESSERT_SLOTS.length];
      const mesh = build3DDessertMesh(d.recipeKey); mesh.position.set(slot[0], 0.805, slot[1]); dessertHolder.add(mesh);
    });
  }
  syncBanquetDesserts();

  // =========================================================================
  // 5. 2F SUITES + LARGE OPEN-AIR INFINITY POOL + 5 FLOATIES + FOLDING PARASOL
  // =========================================================================
  const f2Left = new THREE.Mesh(new THREE.BoxGeometry(6.3, 0.26, 17.8), marbleFloorMat); f2Left.position.set(-7.85, 4.52, 0.0);
  const f2Right = new THREE.Mesh(new THREE.BoxGeometry(6.3, 0.26, 17.8), marbleFloorMat); f2Right.position.set(7.85, 4.52, 0.0);
  const f2FrontBridge = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.26, 3.8), marbleFloorMat); f2FrontBridge.position.set(0, 4.52, 7.05);
  mnScene.add(f2Left, f2Right, f2FrontBridge);
  mnScene.add(
    buildBalustradeRun(-4.72, -5.8, -4.72, 5.15, 4.65, 16),
    buildBalustradeRun(4.72, -5.8, 4.72, 5.15, 4.65, 16),
    buildBalustradeRun(-4.72, 5.15, 4.72, 5.15, 4.65, 14)
  );

  // Master Suite (`二楼主卧`)
  const masterRug = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.8), new THREE.MeshStandardMaterial({ map: createPastelRugTexture('#f8dce8', '#e2bb62'), roughness: 0.9 }));
  masterRug.rotation.x = -Math.PI / 2; masterRug.position.set(-8.0, 4.662, 1.2); mnScene.add(masterRug);
  const canopyBed = new THREE.Group(); canopyBed.position.set(-8.2, 4.65, 1.2); canopyBed.rotation.y = Math.PI / 2;
  const mbBase = new THREE.Mesh(createRoundedBoxGeo(2.25, 0.44, 2.55, 0.05, 2), ivoryMat); mbBase.position.y = 0.22;
  const mbMattress = new THREE.Mesh(createRoundedBoxGeo(2.10, 0.28, 2.40, 0.05, 2), ivoryMat); mbMattress.position.y = 0.56;
  const mbDuvet = new THREE.Mesh(createRoundedBoxGeo(2.14, 0.16, 1.68, 0.05, 2), blushVelvetMat); mbDuvet.position.set(0, 0.72, 0.32);
  const mbHead = new THREE.Mesh(createRoundedBoxGeo(2.28, 1.35, 0.16, 0.06, 2), blushLeatherMat); mbHead.position.set(0, 1.15, -1.24);
  [[-1.05, -1.18], [1.05, -1.18], [-1.05, 1.18], [1.05, 1.18]].forEach(([px, pz]) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.068, 2.55, 12), goldMat); post.position.set(px, 1.28, pz); canopyBed.add(post);
  });
  const mbCanopy = new THREE.Mesh(createRoundedBoxGeo(2.28, 0.16, 2.56, 0.04, 2), blushVelvetMat); mbCanopy.position.y = 2.56;
  const mbCrown = buildMiniRoyalTiara(2.0, 0xffd264); mbCrown.position.set(0, 2.68, 0);
  [-0.50, 0.50].forEach((px) => { const pil = new THREE.Mesh(createRoundedBoxGeo(0.68, 0.18, 0.44, 0.05, 2), ivoryMat); pil.position.set(px, 0.82, -0.82); canopyBed.add(pil); });
  canopyBed.add(mbBase, mbMattress, mbDuvet, mbHead, mbCanopy, mbCrown);
  tagInteractive(canopyBed, { type: 'manorBed', message: '👑 二楼公主主卧：樱花粉皮质软包镀金四柱皇冠大床！' });
  mnScene.add(canopyBed);
  const vanity = new THREE.Group(); vanity.position.set(-8.2, 4.65, -3.8);
  const vTop = new THREE.Mesh(createRoundedBoxGeo(1.85, 0.12, 0.72, 0.03, 2), ivoryMat); vTop.position.y = 0.78;
  [[-0.78, -0.26], [0.78, -0.26], [-0.78, 0.26], [0.78, 0.26]].forEach(([lx, lz]) => { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.022, 0.74, 8), goldMat); leg.position.set(lx, 0.37, lz); vanity.add(leg); });
  const vMirrorRim = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.045, 10, 28), goldMat); vMirrorRim.scale.set(1.1, 1.35, 1); vMirrorRim.position.set(0, 1.50, -0.26);
  const vMirrorGlass = new THREE.Mesh(new THREE.CircleGeometry(0.46, 24), new THREE.MeshStandardMaterial({ color: 0xe6f0f8, roughness: 0.06, metalness: 0.85 })); vMirrorGlass.scale.set(1.1, 1.35, 1); vMirrorGlass.position.set(0, 1.50, -0.25);
  const vStool = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.24, 0.44, 18), blushLeatherMat); vStool.position.set(0, 0.22, 0.72);
  vanity.add(vTop, vMirrorRim, vMirrorGlass, vStool); mnScene.add(vanity);

  // Secondary Lavender Suite (`二楼次卧`)
  const guestRug = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 3.8), new THREE.MeshStandardMaterial({ map: createPastelRugTexture('#e6dcf8', '#d4a64a'), roughness: 0.9 }));
  guestRug.rotation.x = -Math.PI / 2; guestRug.position.set(8.0, 4.662, 1.2); mnScene.add(guestRug);
  const guestBed = new THREE.Group(); guestBed.position.set(8.2, 4.65, 1.2); guestBed.rotation.y = -Math.PI / 2;
  const gbBase = new THREE.Mesh(createRoundedBoxGeo(1.98, 0.42, 2.35, 0.05, 2), ivoryMat); gbBase.position.y = 0.21;
  const gbMat = new THREE.Mesh(createRoundedBoxGeo(1.86, 0.26, 2.22, 0.05, 2), ivoryMat); gbMat.position.y = 0.54;
  const gbDuvet = new THREE.Mesh(createRoundedBoxGeo(1.90, 0.16, 1.54, 0.05, 2), lilacVelvetMat); gbDuvet.position.set(0, 0.68, 0.30);
  const gbHead = new THREE.Mesh(createRoundedBoxGeo(2.02, 1.25, 0.14, 0.06, 2), lilacVelvetMat); gbHead.position.set(0, 1.05, -1.14);
  const gbArch = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.045, 10, 28, Math.PI), goldMat); gbArch.position.set(0, 1.95, -1.10);
  [-0.95, 0.95].forEach((px) => { const post = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.042, 0.85, 10), goldMat); post.position.set(px, 1.54, -1.10); guestBed.add(post); });
  const gbCrown = buildMiniRoyalTiara(1.5, 0xa864e8); gbCrown.position.set(0, 2.88, -1.10);
  [-0.44, 0.44].forEach((px) => { const p = new THREE.Mesh(createRoundedBoxGeo(0.58, 0.18, 0.40, 0.05, 2), ivoryMat); p.position.set(px, 0.78, -0.78); guestBed.add(p); });
  guestBed.add(gbBase, gbMat, gbDuvet, gbHead, gbArch, gbCrown); mnScene.add(guestBed);
  const bookcase = new THREE.Mesh(createRoundedBoxGeo(2.2, 2.9, 0.48, 0.03, 2), ivoryMat); bookcase.position.set(8.2, 6.10, -4.6); mnScene.add(bookcase);
  for (let sh = 0; sh < 4; sh++) for (let bk = 0; bk < 8; bk++) {
    const book = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.30 + (bk % 2) * 0.06, 0.24), new THREE.MeshStandardMaterial({ color: bk % 3 === 0 ? 0xf298b8 : bk % 3 === 1 ? 0x9b7ee0 : 0x7cb8e8 }));
    book.position.set(7.38 + bk * 0.23, 5.08 + sh * 0.62, -4.42); mnScene.add(book);
  }
  const guestSofa = buildTuftedLeatherSofa(ivoryLeatherMat, goldMat); guestSofa.scale.setScalar(0.84); guestSofa.position.set(7.8, 4.65, -2.5); mnScene.add(guestSofa);

  // Expanded Open-Air Starlit Terrace + LARGE INFINITY POOL (`8.4m x 5.2m`)
  const terraceDeck = new THREE.Mesh(new THREE.BoxGeometry(19.2, 0.30, 8.6), whiteMarbleMat);
  terraceDeck.position.set(0, 4.50, 13.3); mnScene.add(terraceDeck);
  mnScene.add(buildBalustradeRun(-9.4, 9.2, -9.4, 17.4, 4.65, 12), buildBalustradeRun(9.4, 9.2, 9.4, 17.4, 4.65, 12));
  [[-9.4, 17.4], [-3.2, 17.4], [6.8, 17.4], [9.4, 17.4]].forEach(([lx, lz]) => {
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.15, 0.32), whiteMarbleMat); post.position.set(lx, 5.22, lz);
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 10), new THREE.MeshBasicMaterial({ color: 0xffeaa8 })); lantern.position.set(lx, 5.98, lz);
    mnScene.add(post, lantern);
  });

  // Left Terrace Bistro Lounge (`x = -5.8, z = 12.6`)
  const bistroTbl = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.08, 28), whiteMarbleMat); bistroTbl.position.set(-5.8, 5.42, 12.6);
  const bistroPed = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.30, 0.74, 14), goldMat); bistroPed.position.set(-5.8, 5.02, 12.6);
  const bistroRose = buildRealRoseMesh(1.0); bistroRose.position.set(-5.8, 5.48, 12.6);
  const terraceSofa = buildTuftedLeatherSofa(ivoryLeatherMat, goldMat); terraceSofa.position.set(-5.8, 4.65, 14.6); terraceSofa.rotation.y = Math.PI;
  mnScene.add(bistroTbl, bistroPed, bistroRose, terraceSofa);

  // LARGE INFINITY POOL (`8.4m x 5.2m` at `x = +1.8, z = +13.9`, Frameless Glass Weir Edge!)
  const poolGroup = new THREE.Group(); poolGroup.position.set(1.8, 4.65, 13.9);
  const poolBasin = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.12, 5.0), new THREE.MeshStandardMaterial({ map: createPoolMosaicTexture(), roughness: 0.22 })); poolBasin.position.y = 0.04;
  const copingN = new THREE.Mesh(createRoundedBoxGeo(8.7, 0.36, 0.32, 0.04, 2), whiteMarbleMat); copingN.position.set(0, 0.18, -2.62);
  const copingW = new THREE.Mesh(createRoundedBoxGeo(0.32, 0.36, 5.24, 0.04, 2), whiteMarbleMat); copingW.position.set(-4.22, 0.18, 0);
  const copingE = copingW.clone(); copingE.position.x = 4.22;
  // Frameless Crystal Infinity Edge facing the horizon (`z = +2.62`) + Shimmering Overflow Sheet!
  const infGlass = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.38, 0.06), new THREE.MeshPhysicalMaterial({ color: 0xaaf4ff, transparent: true, opacity: 0.42, roughness: 0.04, clearcoat: 1.0 }));
  infGlass.position.set(0, 0.20, 2.58);
  const infOverflow = new THREE.Mesh(new THREE.BoxGeometry(8.1, 0.28, 0.08), new THREE.MeshPhysicalMaterial({ color: 0x52e0f8, emissive: 0x107a94, emissiveIntensity: 0.42, transparent: true, opacity: 0.65, roughness: 0.06 }));
  infOverflow.position.set(0, 0.18, 2.66);

  const waterGeo = new THREE.PlaneGeometry(8.12, 5.04, 28, 18); waterGeo.rotateX(-Math.PI / 2);
  const waterBaseArr = Float32Array.from(waterGeo.attributes.position.array);
  const waterMat = new THREE.MeshPhysicalMaterial({ color: 0x3ad8f5, emissive: 0x0e6e88, emissiveIntensity: 0.36, transparent: true, opacity: 0.72, roughness: 0.04, clearcoat: 1.0, metalness: 0.08 });
  const poolWater = new THREE.Mesh(waterGeo, waterMat); poolWater.position.y = 0.34;
  // Gold Pool Ladder
  [-0.30, 0.30].forEach((lx) => {
    const rail = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.026, 8, 16, Math.PI), goldMat); rail.rotation.y = Math.PI / 2; rail.position.set(-3.98, 0.50, lx); poolGroup.add(rail);
  });
  // Grounded Classical Marble Wall Fountain mounted cleanly ON East Coping (`x = 4.22`)
  const fPed = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.64, 0.96), whiteMarbleMat); fPed.position.set(4.22, 0.68, -1.2);
  const fCap = new THREE.Mesh(createRoundedBoxGeo(0.54, 0.12, 1.06, 0.03, 2), whiteMarbleMat); fCap.position.set(4.22, 1.04, -1.2);
  const fSpout = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.068, 0.16, 12), goldMat); fSpout.rotation.z = Math.PI / 2; fSpout.position.set(3.96, 0.86, -1.2);
  const jetMesh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(new THREE.Vector3(3.92, 0.86, -1.2), new THREE.Vector3(3.05, 1.38, -1.2), new THREE.Vector3(2.35, 0.34, -1.2)), 18, 0.032, 8, false), new THREE.MeshBasicMaterial({ color: 0xc2f8ff, transparent: true, opacity: 0.76 }));
  poolGroup.add(fPed, fCap, fSpout);

  // Switchable Interactive Pool Floatie Holder (`double-click to ride in FPV!`)
  const floatieHolder = new THREE.Group(); floatieHolder.position.set(-0.6, 0.42, 0.3);
  let floatieStyle = 'swan';
  function rebuildFloatie(style) {
    floatieStyle = style;
    while (floatieHolder.children.length > 0) floatieHolder.remove(floatieHolder.children[0]);
    const fm = buildPoolFloatie(style, goldMat);
    tagInteractive(fm, { type: 'poolFloatie', message: '🛟 双击泳圈即可第一视角坐上去漂浮看景！' });
    floatieHolder.add(fm);
    floatBtns.forEach((b) => b.classList.toggle('active', b.dataset.floatie === style));
  }
  rebuildFloatie('swan');
  poolGroup.add(poolBasin, copingN, copingW, copingE, infGlass, infOverflow, poolWater, jetMesh, floatieHolder);
  mnScene.add(poolGroup);

  // Twin Cabana Sun Loungers + ANIMATED FOLDING PARASOL (`click to open/close!`)
  [6.9, 8.3].forEach((lx) => {
    const lounger = new THREE.Mesh(createRoundedBoxGeo(0.86, 0.28, 1.75, 0.05, 2), ivoryMat); lounger.position.set(lx, 4.82, 13.8);
    const pad = new THREE.Mesh(createRoundedBoxGeo(0.76, 0.10, 1.62, 0.04, 1), blushVelvetMat); pad.position.set(lx, 4.98, 13.8);
    mnScene.add(lounger, pad);
  });
  const parasol = buildAnimatedParasol(goldMat, blushVelvetMat);
  parasol.group.position.set(7.6, 4.65, 11.4);
  tagInteractive(parasol.group, { type: 'parasol', message: '⛱️ 已切换遮阳伞开合状态！' });
  mnScene.add(parasol.group);
  let parasolTargetOpen = 1.0, parasolCurOpen = 1.0;

  // =========================================================================
  // 6. DAY / SUNSET / NIGHT MODES, CAMERA PRESETS, LONG-PRESS & DOUBLE-CLICK
  // =========================================================================
  let timeMode = 'day'; // 'day' | 'sunset' | 'night'
  let curFloor = 1;
  let dayCycleOn = false;
  let dayProgress = 0.36; // 0..1 continuous 24h cycle (0.36 = bright day)
  let firstPersonWalk = false;
  let bsStairWalking = false;
  let bsStairDir = 1;
  let bsStairT = 0;

  function applyDayState(p) {
    if (curFloor === -1) {
      mnScene.background.setHex(0x1f1916); mnScene.fog.color.setHex(0x28201c); mnScene.fog.density = 0.016;
      hemiLight.color.setHex(0xffe0be); hemiLight.intensity = 0.72;
      keySunLight.intensity = 0.15;
      return;
    }
    const cDawn = new THREE.Color(0xf4b0a2), cDay = new THREE.Color(0x8ec2f0), cSet = new THREE.Color(0xd888a4), cNight = new THREE.Color(0x161430);
    const fDawn = new THREE.Color(0xf6ccc0), fDay = new THREE.Color(0xcbe2fa), fSet = new THREE.Color(0xe8a8b2), fNight = new THREE.Color(0x1e1838);
    if (p < 0.22) {
      const t = p / 0.22;
      mnScene.background.copy(cNight).lerp(cDawn, t); mnScene.fog.color.copy(fNight).lerp(fDawn, t);
      hemiLight.intensity = THREE.MathUtils.lerp(0.48, 1.05, t);
      keySunLight.intensity = THREE.MathUtils.lerp(0.45, 1.35, t);
      keySunLight.color.setHex(0xffd2b0); roseBackMat.color.setHex(0xffe4c4);
      stainedPoolMat.opacity = THREE.MathUtils.lerp(0.32, 0.76, t);
      centerChandLight.intensity = THREE.MathUtils.lerp(5.2, 3.6, t);
      poolGlowLight.intensity = THREE.MathUtils.lerp(4.2, 1.8, t);
      starPts.visible = t < 0.45; moonDisc.visible = t < 0.45; dayClouds.visible = t > 0.35;
      timeMode = t > 0.5 ? 'day' : 'night';
    } else if (p < 0.52) {
      const t = (p - 0.22) / 0.30;
      mnScene.background.copy(cDawn).lerp(cDay, t); mnScene.fog.color.copy(fDawn).lerp(fDay, t);
      hemiLight.intensity = THREE.MathUtils.lerp(1.05, 1.28, t);
      keySunLight.intensity = THREE.MathUtils.lerp(1.35, 1.65, t);
      keySunLight.color.setHex(0xfff8ea); roseBackMat.color.setHex(0xfff6dc);
      stainedPoolMat.opacity = 0.78;
      centerChandLight.intensity = 3.2; poolGlowLight.intensity = 1.4;
      starPts.visible = false; moonDisc.visible = false; dayClouds.visible = true;
      timeMode = 'day';
    } else if (p < 0.74) {
      const t = (p - 0.52) / 0.22;
      mnScene.background.copy(cDay).lerp(cSet, t); mnScene.fog.color.copy(fDay).lerp(fSet, t);
      hemiLight.intensity = THREE.MathUtils.lerp(1.28, 0.88, t);
      keySunLight.intensity = THREE.MathUtils.lerp(1.65, 1.38, t);
      keySunLight.color.setHex(0xffb478); roseBackMat.color.setHex(0xffb88c);
      stainedPoolMat.opacity = 0.84;
      centerChandLight.intensity = THREE.MathUtils.lerp(3.2, 4.4, t);
      poolGlowLight.intensity = THREE.MathUtils.lerp(1.4, 2.8, t);
      starPts.visible = false; moonDisc.visible = false; dayClouds.visible = true;
      timeMode = 'sunset';
    } else {
      const t = (p - 0.74) / 0.26;
      mnScene.background.copy(cSet).lerp(cNight, t); mnScene.fog.color.copy(fSet).lerp(fNight, t);
      hemiLight.intensity = THREE.MathUtils.lerp(0.88, 0.46, t);
      keySunLight.intensity = THREE.MathUtils.lerp(1.38, 0.42, t);
      keySunLight.color.setHex(0xa8b8ff); roseBackMat.color.setHex(0x7c86d8);
      stainedPoolMat.opacity = THREE.MathUtils.lerp(0.84, 0.34, t);
      centerChandLight.intensity = THREE.MathUtils.lerp(4.4, 5.4, t);
      poolGlowLight.intensity = THREE.MathUtils.lerp(2.8, 4.4, t);
      starPts.visible = t > 0.35; moonDisc.visible = t > 0.35; dayClouds.visible = t < 0.4;
      timeMode = 'night';
    }
    // Dynamic drifting sun-arc stained-glass projection across marble floor & stairs!
    const sunArc = (p - 0.38) * Math.PI * 1.4;
    const shiftX = Math.sin(sunArc) * 1.65;
    const stretch = 1.0 + Math.abs(Math.sin(sunArc)) * 0.36;
    stainedPoolFloor.position.set(shiftX, 0.026, -1.25 + Math.cos(sunArc) * 0.45);
    stainedPoolFloor.scale.set(1.0, stretch, 1.0);
    stainedPoolStairs.position.set(shiftX * 0.35, 2.392, -7.15);
    roseBeamGroup.rotation.z = Math.sin(sunArc) * 0.22;

    const beamOpa = p > 0.78 || p < 0.12 ? 0.06 : (p > 0.52 ? 0.24 : 0.17);
    const beamHex = p > 0.78 || p < 0.12 ? 0x7ca2ff : (p > 0.52 || p < 0.24 ? 0xffa86a : 0xffe6a8);
    winSunBeams.forEach((b) => { b.material.color.setHex(beamHex); b.material.opacity = beamOpa; b.rotation.z = -0.62 - Math.sin(sunArc) * 0.26; });
    winFloorLights.forEach((f) => { f.material.color.setHex(beamHex); f.material.opacity = beamOpa * 1.25; f.position.x = -8.1 + Math.abs(Math.sin(sunArc)) * 1.35; });
    if (btnLights) btnLights.textContent = timeMode === 'day' ? '☀️ 晴朗白昼' : timeMode === 'sunset' ? '🌇 粉金晚霞' : '🌙 星空夜宴';
  }
  function applyTimeMode() {
    dayProgress = timeMode === 'day' ? 0.36 : timeMode === 'sunset' ? 0.66 : 0.88;
    applyDayState(dayProgress);
  }
  applyTimeMode();

  const STAIR_PATH = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 1.68, -1.6), new THREE.Vector3(0, 2.85, -4.0), new THREE.Vector3(0, 4.02, -7.2),
    new THREE.Vector3(-2.6, 4.35, -7.4), new THREE.Vector3(-6.4, 6.28, -7.4), new THREE.Vector3(-6.4, 6.28, -4.2)
  ]);

  // Overview frames T-staircase, translucent rose window, colored floor projection & sunbeams!
  const VIEW_POSES = {
    overview: makePose([0.0, 3.10, 5.45], [0.0, 3.20, -4.5]),
    ballroom: makePose([4.4, 2.15, 6.2], [1.2, 1.35, 0.8]),
    patisserie: makePose([-4.1, 2.18, 2.75], [-7.0, 1.15, 1.15]),
    master: makePose([-4.8, 6.65, 5.25], [-8.2, 5.75, 0.2]),
    guest: makePose([4.8, 6.65, 5.25], [8.2, 5.75, 0.2]),
    terrace: makePose([-5.2, 7.65, 16.5], [2.4, 5.05, 13.6]),
    basement: makePose([-2.6, -2.55, 5.4], [-6.2, -4.15, -1.6]),
    basement_kitchen: makePose([-2.6, -2.65, 4.8], [-6.4, -4.15, -1.8]),
    basement_wine: makePose([1.8, -2.65, 5.6], [1.8, -3.75, -3.6]),
    basement_cheese: makePose([5.2, -2.65, 5.6], [8.2, -3.95, -1.2])
  };

  let patisserieOpen = false, activeRecipeKey = null, craftStepIdx = 0;
  let openFlag = false, activeView = 'overview';
  let floatieFpActive = false;

  const camPos = VIEW_POSES.overview.pos.clone();
  const tgtPos = VIEW_POSES.overview.pos.clone();
  let camYaw = VIEW_POSES.overview.yaw, camPitch = VIEW_POSES.overview.pitch, tgtYaw = camYaw, tgtPitch = camPitch;
  let stairWalking = false, stairDir = 1, stairT = 0, fireBoostTimer = 0;
  let draggingLook = false, ptrDownPos = { x: 0, y: 0 }, lastPtr = { x: 0, y: 0 };
  let longPressTimer = null, longPressFired = false, lastTapTime = 0, lastTapType = '', lastTapId = null;
  const keysHeld = new Set();
  const raycaster = new THREE.Raycaster(), pointerNdc = new THREE.Vector2();

  const BASEMENT_STAIR_PATH = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-8.6, 1.65, -4.6),
    new THREE.Vector3(-8.6, 1.25, -7.2),
    new THREE.Vector3(-9.4, -1.25, -5.8),
    new THREE.Vector3(-9.4, -3.95, -1.4),
    new THREE.Vector3(-6.2, -3.95, 2.2)
  ]);

  function showFoodCard(data) {
    if (!foodCard || !data) return;
    if (fcTitle) fcTitle.textContent = data.title || '美食档案';
    if (fcSub) fcSub.textContent = data.subtitle || '';
    if (fcOrigin) fcOrigin.textContent = data.origin || '';
    if (fcIng) fcIng.textContent = data.ingredients || '';
    if (fcTip) fcTip.textContent = data.tip || '';
    foodCard.hidden = false;
  }

  function renderDessertPanel() {
    if (!dessertPanel) return;
    const st = loadManorGardenState();
    if (dsInvEl) dsInvEl.textContent = `🧺 花圃篮子：🍓 草莓 ×${st.strawberries}  ·  🌹 玫瑰 ×${st.roses}  ·  桌上甜点 ${st.desserts.length}/8`;
    if (dsRecipeList) {
      dsRecipeList.innerHTML = '';
      MANOR_DESSERT_RECIPES.forEach((rec) => {
        const canCraft = st.strawberries >= rec.costStrawberry && st.roses >= rec.costRose;
        const btn = document.createElement('button'); btn.type = 'button';
        btn.className = `mn-ds-recipe${activeRecipeKey === rec.key ? ' active' : ''}${canCraft ? '' : ' locked'}`;
        const costs = [];
        if (rec.costStrawberry > 0) costs.push(`🍓×${rec.costStrawberry}`);
        if (rec.costRose > 0) costs.push(`🌹×${rec.costRose}`);
        btn.innerHTML = `<div class="mn-ds-r-top"><span>${rec.emoji} ${rec.name}</span><span class="mn-ds-cost">${costs.join(' ')}</span></div><div class="mn-ds-r-desc">${rec.desc}</div>`;
        btn.addEventListener('click', () => {
          if (!canCraft) { onShowToast?.(`食材不够啦！${rec.name}需要 ${costs.join('、')}`, 3000); return; }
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
      } else dsCraftArea.hidden = true;
    }
  }

  function setPatisserieOpen(flag) {
    patisserieOpen = Boolean(flag);
    if (dessertPanel) dessertPanel.hidden = !patisserieOpen;
    if (btnPatisserie) btnPatisserie.classList.toggle('active', patisserieOpen);
    if (patisserieOpen) { setPreset('patisserie'); syncBanquetDesserts(); renderDessertPanel(); }
  }

  function updateUiButtons() {
    const isBs = activeView.startsWith('basement');
    viewBtns.forEach((b) => b.classList.toggle('active', b.dataset.mnView === activeView || (b.dataset.mnView === 'basement' && isBs)));
    bsViewBtns.forEach((b) => b.classList.toggle('active', b.dataset.bsView === activeView || (activeView === 'basement' && b.dataset.bsView === 'basement_kitchen')));
    if (btnWalkStairs) btnWalkStairs.textContent = curFloor === 2 ? '🪜 T形楼梯下楼' : '🪜 T形楼梯上楼';
    if (extraBar) extraBar.hidden = activeView !== 'terrace' && !floatieFpActive;
    if (basementBar) basementBar.hidden = !isBs;
    if (btnParasol) btnParasol.textContent = parasolTargetOpen > 0.5 ? '⛱️ 收起阳伞' : '⛱️ 展开阳伞';
    if (btnRideFloatie) btnRideFloatie.hidden = floatieFpActive;
    if (btnExitFloatie) btnExitFloatie.hidden = !floatieFpActive;
  }

  function setPreset(mode) {
    stairWalking = false; floatieFpActive = false;
    activeView = VIEW_POSES[mode] ? mode : 'overview';
    const p = VIEW_POSES[activeView];
    tgtPos.copy(p.pos); tgtYaw = p.yaw; tgtPitch = p.pitch;
    curFloor = activeView.startsWith('basement') ? -1 : ((activeView === 'master' || activeView === 'guest' || activeView === 'terrace') ? 2 : 1);
    applyTimeMode();
    updateUiButtons();
  }

  function toggleFloatieRide(forceOn = null) {
    floatieFpActive = forceOn !== null ? forceOn : !floatieFpActive;
    if (floatieFpActive) {
      activeView = 'terrace'; curFloor = 2;
      tgtYaw = -0.82; tgtPitch = -0.02;
      onShowToast?.('🛟 已坐上泳圈开启第一视角漂浮！拖拽环顾星空泳池，双击或点「✕ 离开泳圈」返回～', 3800);
    } else {
      setPreset('terrace');
    }
    onPlayChime?.();
    updateUiButtons();
  }

  function toggleAnimalBallroom() {
    animalsActive = !animalsActive;
    onPlayChime?.();
    onShowToast?.(animalsActive ? '🐾 小狐狸、小兔子、小熊、萨摩耶、小猫与小企鹅闪亮登场，舞会开场啦！' : '✨ 小动物们优雅谢幕休息啦～', 3600);
  }

  function toggleGrandPiano() {
    if (pianoPlayer.isPlaying()) {
      pianoPlayer.stop();
      onShowToast?.('🎹 已暂停《皇家圣诞华尔兹》自动演奏', 2400);
    } else {
      pianoPlayer.start((kIdx) => {
        lastStruckKey = Math.max(0, Math.min(piano.keys.length - 1, kIdx));
        lastStrikeT = 1.0;
      });
      onShowToast?.('🎵 三角钢琴正在自动弹奏《皇家圣诞华尔兹》！再次长按即可停止～', 3800);
    }
  }

  function open(opts = {}) {
    const wantPat = Boolean(opts && opts.openPatisserie);
    if (openFlag) { if (wantPat) setPatisserieOpen(true); return; }
    openFlag = true; floatieFpActive = false;
    document.body.classList.add('subworld-active');
    overlay.hidden = false; overlay.classList.add('is-open');
    syncBanquetDesserts();
    if (wantPat) {
      setPatisserieOpen(true);
      camPos.copy(VIEW_POSES.patisserie.pos); camYaw = VIEW_POSES.patisserie.yaw; camPitch = VIEW_POSES.patisserie.pitch;
    } else {
      setPatisserieOpen(false); setPreset('overview');
      camPos.copy(VIEW_POSES.overview.pos); camYaw = VIEW_POSES.overview.yaw; camPitch = VIEW_POSES.overview.pitch;
      onShowToast?.('🏰 欢迎光临！长按舞池圆徽召唤小动物舞会 · 长按三角钢琴自动弹奏名曲 · 露台可切换无边泳池泳圈～', 5200);
    }
    resize(); onPlayChime?.();
  }

  function close() {
    if (!openFlag) return;
    openFlag = false; stairWalking = false; draggingLook = false; floatieFpActive = false;
    pianoPlayer.stop();
    if (longPressTimer) { window.clearTimeout(longPressTimer); longPressTimer = null; }
    keysHeld.clear();
    overlay.classList.remove('is-open'); overlay.hidden = true;
    document.body.classList.remove('subworld-active');
  }

  function resize() { mnCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight); mnCamera.updateProjectionMatrix(); }

  function render(renderer, dt, elapsed) {
    if (!openFlag) return;
    if (!envReady) {
      const envTex = createPalacePMREMEnv(renderer) || createStudioPMREMEnvironment(renderer);
      if (envTex) { mnScene.environment = envTex; if ('environmentIntensity' in mnScene) mnScene.environmentIntensity = 0.95; }
      envReady = true;
    }
    const stepDt = Math.min(dt || 0.016, 0.05);

    // 1. Dancing Ballroom Animals (zero human dolls!)
    ballroomAnimals.update(elapsed, animalsActive, stepDt);
    const fa = fairyGeo.attributes.position.array;
    for (let i = 0; i < fairyCount; i++) {
      const a = (i / fairyCount) * Math.PI * 2 + elapsed * 0.25;
      fa[i * 3] = Math.cos(a) * (1.2 + (i % 4) * 0.72);
      fa[i * 3 + 1] = 0.6 + ((i * 0.21 + elapsed * 0.42) % 6.2);
      fa[i * 3 + 2] = 1.8 + Math.sin(a) * (1.2 + (i % 4) * 0.72);
    }
    fairyGeo.attributes.position.needsUpdate = true;
    fairyPts.material.opacity = animalsActive ? 0.92 : 0.48;

    // 2. Grand Piano Auto-Play Key Animation & Rising Golden Notes
    if (lastStrikeT > 0) {
      lastStrikeT = Math.max(0, lastStrikeT - stepDt * 4.5);
      piano.keys.forEach((wk, i) => { wk.position.y = i === lastStruckKey ? 0.79 - lastStrikeT * 0.025 : 0.79; });
    }
    if (pianoPlayer.isPlaying()) {
      piano.notePts.material.opacity = 0.92;
      const na = piano.noteGeo.attributes.position.array;
      for (let i = 0; i < 14; i++) {
        const tau = (elapsed * 0.65 + i * 0.22) % 1.0;
        na[i * 3] = Math.sin(i * 1.9 + elapsed * 1.5) * 0.55;
        na[i * 3 + 1] = tau * 1.65;
        na[i * 3 + 2] = Math.cos(i * 2.1 + elapsed) * 0.35;
      }
      piano.noteGeo.attributes.position.needsUpdate = true;
    } else {
      piano.notePts.material.opacity = 0.0;
    }

    // 3. Animated Rippling Infinity Pool Water, Bobbing Floatie & Folding Parasol!
    const wPos = waterGeo.attributes.position.array;
    for (let i = 0; i < wPos.length; i += 3) {
      const wx = waterBaseArr[i], wz = waterBaseArr[i + 2];
      wPos[i + 1] = Math.sin(wx * 2.1 + elapsed * 2.5) * 0.028 + Math.cos(wz * 2.4 - elapsed * 2.0) * 0.024;
    }
    waterGeo.attributes.position.needsUpdate = true;
    floatieHolder.position.x = -0.6 + Math.sin(elapsed * 0.35) * 1.25;
    floatieHolder.position.z = 0.3 + Math.cos(elapsed * 0.28) * 0.85;
    floatieHolder.position.y = 0.42 + Math.sin(elapsed * 2.1) * 0.032;
    floatieHolder.rotation.y = Math.sin(elapsed * 0.42) * 0.45;
    if (floatieFpActive) {
      const worldFl = new THREE.Vector3();
      floatieHolder.getWorldPosition(worldFl);
      tgtPos.set(worldFl.x, worldFl.y + 0.68, worldFl.z);
    }

    parasolCurOpen += (parasolTargetOpen - parasolCurOpen) * Math.min(1, stepDt * 5.0);
    parasol.setOpenAmount(parasolCurOpen);

    // 3b. Openable Mullioned Windows + Exterior Garden Vista + Basement Vault Animations!
    palaceWindows.forEach((w, idx) => {
      w.curOpen += (w.targetOpen - w.curOpen) * Math.min(1, stepDt * 4.5);
      w.setOpen(w.curOpen);
      if (idx < 3 && winSunBeams[idx] && curFloor !== -1) {
        const boostOpa = timeMode === 'night' ? 0.06 : timeMode === 'sunset' ? 0.22 : 0.15;
        winSunBeams[idx].material.opacity = boostOpa * (1 + w.curOpen * 0.55);
      }
    });
    windowVista.updateDayProgress(dayProgress, elapsed);
    if (dayCycleOn && curFloor !== -1) {
      dayProgress = (dayProgress + stepDt / 36.0) % 1.0;
      applyDayState(dayProgress);
    }
    basement.update(elapsed, stepDt);
    harp.update(elapsed, stepDt);

    // 4. Upgraded Warm Palace Fireplace (10 Layered Billowing Flames + Rising Embers) & Stair Walk / WASD
    if (fireBoostTimer > 0) fireBoostTimer = Math.max(0, fireBoostTimer - stepDt);
    const boost = fireBoostTimer > 0 ? 1.48 : 1.0;
    palaceFireplace.update(elapsed, boost);
    hearthLight.intensity = 3.8 * boost + Math.sin(elapsed * 11) * 0.45;

    if (bsStairWalking) {
      bsStairT = THREE.MathUtils.clamp(bsStairT + bsStairDir * stepDt * 0.34, 0, 1);
      const pt = BASEMENT_STAIR_PATH.getPoint(bsStairT);
      const ahead = BASEMENT_STAIR_PATH.getPoint(THREE.MathUtils.clamp(bsStairT + bsStairDir * 0.05, 0, 1));
      tgtPos.set(pt.x, pt.y + Math.abs(Math.sin(bsStairT * Math.PI * 16)) * 0.035, pt.z);
      const dx = ahead.x - pt.x, dz = ahead.z - pt.z;
      if (Math.hypot(dx, dz) > 0.001) { tgtYaw = Math.atan2(-dx, -dz); tgtPitch = bsStairDir > 0 ? -0.18 : 0.08; }
      if ((bsStairDir > 0 && bsStairT >= 1) || (bsStairDir < 0 && bsStairT <= 0)) {
        bsStairWalking = false; curFloor = bsStairDir > 0 ? -1 : 1;
        activeView = bsStairDir > 0 ? 'basement_kitchen' : 'overview';
        applyDayState(dayProgress); updateUiButtons(); onPlayChime?.();
      }
    } else if (stairWalking) {
      stairT = THREE.MathUtils.clamp(stairT + stairDir * stepDt * 0.28, 0, 1);
      const pt = STAIR_PATH.getPoint(stairT);
      const ahead = STAIR_PATH.getPoint(THREE.MathUtils.clamp(stairT + stairDir * 0.05, 0, 1));
      tgtPos.set(pt.x, pt.y + Math.abs(Math.sin(stairT * Math.PI * 18)) * 0.04, pt.z);
      const dx = ahead.x - pt.x, dz = ahead.z - pt.z;
      if (Math.hypot(dx, dz) > 0.001) { tgtYaw = Math.atan2(-dx, -dz); tgtPitch = stairDir > 0 ? 0.08 : -0.14; }
      if ((stairDir > 0 && stairT >= 1) || (stairDir < 0 && stairT <= 0)) { stairWalking = false; curFloor = stairDir > 0 ? 2 : 1; tgtPitch = -0.05; updateUiButtons(); onPlayChime?.(); }
    } else if (keysHeld.size > 0 && !floatieFpActive) {
      const fwdX = -Math.sin(camYaw), fwdZ = -Math.cos(camYaw), rgtX = Math.cos(camYaw), rgtZ = -Math.sin(camYaw);
      let mx = 0, mz = 0;
      if (keysHeld.has('KeyW') || keysHeld.has('ArrowUp')) { mx += fwdX; mz += fwdZ; }
      if (keysHeld.has('KeyS') || keysHeld.has('ArrowDown')) { mx -= fwdX; mz -= fwdZ; }
      if (keysHeld.has('KeyA') || keysHeld.has('ArrowLeft')) { mx -= rgtX; mz -= rgtZ; }
      if (keysHeld.has('KeyD') || keysHeld.has('ArrowRight')) { mx += rgtX; mz += rgtZ; }
      const mLen = Math.hypot(mx, mz);
      if (mLen > 0) {
        tgtPos.x = THREE.MathUtils.clamp(tgtPos.x + (mx / mLen) * stepDt * 4.4, -10.2, 10.2);
        tgtPos.z = THREE.MathUtils.clamp(tgtPos.z + (mz / mLen) * stepDt * 4.4, -8.3, curFloor === 2 ? 16.8 : (curFloor === -1 ? 6.4 : 8.2));
        // Automatic 1st-person stair elevation across BOTH T-staircase (1F<->2F) & Basement Stairwell (1F<->B1)!
        if (firstPersonWalk || curFloor !== -1) {
          if (curFloor >= 1 && Math.abs(tgtPos.x) < 1.8 && tgtPos.z < -2.0 && tgtPos.z > -8.2) {
            const st = THREE.MathUtils.clamp((-2.0 - tgtPos.z) / 5.2, 0, 1);
            tgtPos.y = THREE.MathUtils.lerp(1.65, 4.00, st);
          } else if (curFloor === 1 && tgtPos.x < -7.5 && tgtPos.x > -9.8 && tgtPos.z < -7.4) {
            bsStairWalking = true; bsStairDir = 1; bsStairT = 0;
            onShowToast?.('🪜 正在沿石阶步入地下室牛排坊、皇家酒窖与奶酪窖…', 3200);
          } else if (curFloor === -1 && tgtPos.x < -8.2 && tgtPos.z < -5.8) {
            bsStairWalking = true; bsStairDir = -1; bsStairT = 1;
            onShowToast?.('🪜 正在沿石阶返回一楼舞会大厅…', 3000);
          }
        }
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
  viewBtns.forEach((b) => b.addEventListener('click', () => { if (b.dataset.mnView !== 'patisserie') setPatisserieOpen(false); setPreset(b.dataset.mnView); onPlayChime?.(); }));
  floatBtns.forEach((b) => b.addEventListener('click', () => { rebuildFloatie(b.dataset.floatie); onPlayChime?.(); onShowToast?.(`🛟 已切换泳圈款式为：${b.textContent}`, 2200); }));
  btnParasol?.addEventListener('click', () => { parasolTargetOpen = parasolTargetOpen > 0.5 ? 0.05 : 1.0; onPlayChime?.(); updateUiButtons(); });
  btnRideFloatie?.addEventListener('click', () => toggleFloatieRide(true));
  btnExitFloatie?.addEventListener('click', () => toggleFloatieRide(false));

  bsViewBtns.forEach((b) => b.addEventListener('click', () => { setPatisserieOpen(false); setPreset(b.dataset.bsView); onPlayChime?.(); }));
  btnSearSteak?.addEventListener('click', () => { onShowToast?.(basement.advanceSteakStage(), 3200); });
  btnBaseDessert?.addEventListener('click', () => { onPlayChime?.(); onShowToast?.(`🍮 已现做：${basement.addBasementDessert()}！`, 3200); });
  btnPourWine?.addEventListener('click', () => { onPlayChime?.(); onShowToast?.(basement.pourWine(), 3200); });
  btnCutCheese?.addEventListener('click', () => { onPlayChime?.(); onShowToast?.(basement.cutCheese('comte'), 3200); });
  btnUp1F?.addEventListener('click', () => {
    bsStairWalking = true; bsStairDir = -1; bsStairT = 1;
    onShowToast?.('🪜 正在沿地下室石阶返回一楼大厅…', 3000); onPlayChime?.();
  });
  steakCutSel?.addEventListener('change', () => { onShowToast?.(basement.setSteakCut(steakCutSel.value), 2600); onPlayChime?.(); });
  steakDishBtns.forEach((b) => b.addEventListener('click', () => {
    steakDishBtns.forEach((x) => x.classList.toggle('active', x === b));
    const card = basement.craftSteakDish(b.dataset.steakDish);
    showFoodCard(card); onPlayChime?.();
  }));
  cheeseBtns.forEach((b) => b.addEventListener('click', () => {
    const id = b.dataset.cheeseId;
    const card = basement.craftCheeseDish(id);
    showFoodCard(card); onPlayChime?.();
  }));
  btnFcClose?.addEventListener('click', () => { if (foodCard) foodCard.hidden = true; });
  btnDayCycle?.addEventListener('click', () => {
    dayCycleOn = !dayCycleOn;
    btnDayCycle.textContent = dayCycleOn ? '⏸ 暂停一天' : '🌅 模拟一天';
    onShowToast?.(dayCycleOn ? '🌅 已开启 24 小时昼夜光照模拟：观察花窗彩色投影与窗外天色缓缓流转！' : '⏸ 已暂停昼夜模拟，可自由拖拽欣赏当前光影～', 3600);
    onPlayChime?.();
  });
  btnFpv?.addEventListener('click', () => {
    firstPersonWalk = !firstPersonWalk;
    btnFpv.classList.toggle('active', firstPersonWalk);
    if (firstPersonWalk) {
      tgtPos.y = curFloor === 2 ? 6.28 : curFloor === -1 ? -3.95 : 1.65;
      onShowToast?.('🚶 第一人称漫游已开启！使用 W/A/S/D 行走（走向后左拱门石阶可下地下室，走向红毯楼梯可上二楼）！', 4200);
    }
    onPlayChime?.();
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
  btnWalkStairs?.addEventListener('click', () => {
    stairWalking = true;
    if (curFloor === 1) { stairDir = 1; stairT = 0; activeView = 'master'; onShowToast?.('🪜 正在沿中轴 T 形双翼红毯大楼梯步入二楼…', 3400); }
    else { stairDir = -1; stairT = 1; activeView = 'overview'; onShowToast?.('🪜 正在沿 T 形楼梯返回一楼舞会大厅…', 3400); }
    onPlayChime?.(); updateUiButtons();
  });
  btnLights?.addEventListener('click', () => {
    dayCycleOn = false; if (btnDayCycle) btnDayCycle.textContent = '🌅 模拟一天';
    timeMode = timeMode === 'day' ? 'sunset' : timeMode === 'sunset' ? 'night' : 'day';
    applyTimeMode(); onPlayChime?.();
  });
  btnDecorate?.addEventListener('click', () => { close(); onOpenDecorator?.('巴洛克宫廷公馆'); });
  btnClose?.addEventListener('click', close);

  function hitInteract(clientX, clientY) {
    const ndc = clientToNdc ? clientToNdc(clientX, clientY) : { x: (clientX / window.innerWidth) * 2 - 1, y: -(clientY / window.innerHeight) * 2 + 1 };
    pointerNdc.set(ndc.x, ndc.y); raycaster.setFromCamera(pointerNdc, mnCamera);
    const hits = raycaster.intersectObjects([
      medallion, piano.group, harp.group, bsPortal, floatieHolder, parasol.group, fireplaceGroup, canopyBed, banquetGroup,
      ...palaceWindows.map((w) => w.group),
      ...basement.interactRoots
    ], true);
    for (const h of hits) { if (h.object.userData?.interact) return h.object.userData.interact; }
    return null;
  }

  function onPointerDown(e) {
    if (!openFlag || e.target.closest('button, .mn-top-bar, .mn-extra-bar, .mn-hint-pill, .mn-dessert-panel')) return;
    draggingLook = true; longPressFired = false;
    ptrDownPos = { x: e.clientX, y: e.clientY }; lastPtr = { x: e.clientX, y: e.clientY };
    const hit = hitInteract(e.clientX, e.clientY);
    if (hit && (hit.type === 'danceFloor' || hit.type === 'grandPiano' || hit.type === 'basementCheeseItem')) {
      longPressTimer = window.setTimeout(() => {
        longPressFired = true; longPressTimer = null;
        if (hit.type === 'danceFloor') toggleAnimalBallroom();
        else if (hit.type === 'grandPiano') toggleGrandPiano();
        else if (hit.type === 'basementCheeseItem') {
          const card = basement.craftCheeseDish(hit.cheeseId);
          showFoodCard(card); onPlayChime?.();
          onShowToast?.(`👨‍🍳 长按完成！已用该奶酪现做「${card.title}」～`, 3400);
        }
      }, 450);
    }
  }
  function onPointerMove(e) {
    if (!openFlag || !draggingLook) return;
    if (Math.hypot(e.clientX - ptrDownPos.x, e.clientY - ptrDownPos.y) > 8 && longPressTimer) {
      window.clearTimeout(longPressTimer); longPressTimer = null;
    }
    const dx = e.clientX - lastPtr.x, dy = e.clientY - lastPtr.y; lastPtr = { x: e.clientX, y: e.clientY };
    tgtYaw -= dx * 0.0045; tgtPitch = THREE.MathUtils.clamp(tgtPitch - dy * 0.004, -0.75, 0.72);
  }
  function onPointerUp(e) {
    if (!openFlag) return;
    draggingLook = false;
    if (longPressTimer) { window.clearTimeout(longPressTimer); longPressTimer = null; }
    if (longPressFired) { longPressFired = false; return; }
    if (e.target.closest('button, .mn-top-bar, .mn-extra-bar, .mn-hint-pill, .mn-dessert-panel')) return;
    if (Math.hypot(e.clientX - ptrDownPos.x, e.clientY - ptrDownPos.y) > 8) return;

    const meta = hitInteract(e.clientX, e.clientY);
    if (!meta) return;
    const now = performance.now();
    if (meta.type === 'poolFloatie' && now - lastTapTime < 380 && lastTapType === 'poolFloatie') {
      toggleFloatieRide(); lastTapTime = 0; return;
    }
    if (meta.type === 'palaceWindow' && now - lastTapTime < 420 && lastTapType === 'palaceWindow' && lastTapId === meta.winIdx) {
      const pw = palaceWindows[meta.winIdx];
      if (pw) {
        pw.targetOpen = pw.targetOpen > 0.5 ? 0 : 1;
        onPlayChime?.();
        onShowToast?.(pw.targetOpen > 0.5 ? '🪟 已推开法式格子窗，花圃玫瑰清香与阳光涌入大厅！' : '🪟 已轻轻合上法式格子窗～', 2800);
      }
      lastTapTime = 0; return;
    }
    if (meta.type === 'basementCheeseItem') {
      if (now - lastTapTime < 420 && lastTapType === 'basementCheeseItem' && lastTapId === meta.cheeseId) {
        onPlayChime?.(); onShowToast?.(basement.cutCheese(meta.cheeseId), 2800);
        lastTapTime = 0; return;
      }
      lastTapTime = now; lastTapType = 'basementCheeseItem'; lastTapId = meta.cheeseId;
      showFoodCard(basement.getCheeseInfo(meta.cheeseId)); onPlayChime?.();
      return;
    }
    if (meta.type === 'basementDishItem') {
      showFoodCard(basement.getDishCard(meta.dishKey)); onPlayChime?.();
      return;
    }
    lastTapTime = now; lastTapType = meta.type; lastTapId = meta.winIdx ?? null;
    onPlayChime?.();
    if (meta.type === 'manorFireplace') fireBoostTimer = 2.4;
    if (meta.type === 'concertHarp') { harp.triggerSparkle(); playHarpGlissando(); }
    if (meta.type === 'basementPortal') {
      bsStairWalking = true; bsStairDir = 1; bsStairT = 0;
      onShowToast?.('🪜 正在沿石阶步入地下室牛排坊、皇家酒窖与奶酪窖…', 3200); return;
    }
    if (meta.type === 'manorBanquet') setPatisserieOpen(true);
    if (meta.type === 'parasol') { parasolTargetOpen = parasolTargetOpen > 0.5 ? 0.05 : 1.0; updateUiButtons(); }
    if (meta.type === 'basementSteak') { onShowToast?.(basement.advanceSteakStage(), 3200); return; }
    if (meta.type === 'basementDessert') { onShowToast?.(`🍮 已现做：${basement.addBasementDessert()}！`, 3200); return; }
    if (meta.type === 'basementWine') { onShowToast?.(basement.pourWine(), 3200); return; }
    onShowToast?.(meta.message, 3200);
  }
  function onKeyDown(e) {
    if (!openFlag) return;
    if (e.key === 'Escape') { if (floatieFpActive) { toggleFloatieRide(false); return; } close(); return; }
    keysHeld.add(e.code);
  }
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
