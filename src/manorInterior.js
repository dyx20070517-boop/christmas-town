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
} from './artisanFoodCraft.js?v=202612211100';

/**
 * Two-Story British Aristocratic Manor Interior ("英式贵族老壁炉庄园")
 * Inspired by https://xhslink.com/o/1obyCvDT9vX (Emma 2020 / Wilton House & Robert Adam Halls)
 * Entered by double-clicking the town's Baroque Manor or clicking `🏰 贵族庄园`.
 * Features:
 *  - Double-height ground state hall: carved veined-marble monumental fireplace with glowing embers &
 *    Van Dyck family group portrait, blue-and-white ginger jars, Persian carpet, crimson damask seating,
 *    folding botanical draught screen, towering Georgian sash windows with crimson velvet drapes,
 *    candlelit banquet table, crystal chandelier & Baroque ceiling fresco.
 *  - Grand 2-flight crimson-carpeted walnut staircase on the right wing (`y = 0 -> 2.2 -> 4.35`)
 *    supporting both 1-click guided first-person stair walking (`🪜 走上二楼 / 走回一楼`) and free WASD exploration!
 *  - Second Floor (`二楼`): Robert Adam dusty rose-pink plasterwork, Regency four-poster canopy bed,
 *    gilded oval cheval mirror, upper study limestone fireplace, mahogany library bookcase & mezzanine overlook.
 */

function createOakFloorTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#4e3320';
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 32) {
    ctx.fillStyle = (y / 32) % 2 === 0 ? 'rgba(115, 74, 44, 0.35)' : 'rgba(44, 24, 12, 0.25)';
    ctx.fillRect(0, y, 512, 30);
    ctx.fillStyle = '#2b190d';
    ctx.fillRect(0, y + 30, 512, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  return tex;
}

function createPersianCarpetTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#6f181f';
  ctx.fillRect(0, 0, 512, 512);

  // Ornate ivory & antique-gold Aubusson / Persian concentric borders
  ctx.strokeStyle = '#e7d8be';
  ctx.lineWidth = 22;
  ctx.strokeRect(24, 24, 464, 464);
  ctx.strokeStyle = '#b98f46';
  ctx.lineWidth = 6;
  ctx.strokeRect(42, 42, 428, 428);
  ctx.strokeRect(58, 58, 396, 396);

  // Central floral medallion
  ctx.fillStyle = '#e7d8be';
  ctx.beginPath();
  ctx.ellipse(256, 256, 95, 130, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#8b242c';
  ctx.beginPath();
  ctx.ellipse(256, 256, 56, 78, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#cfa355';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(256 + Math.cos(a) * 145, 256 + Math.sin(a) * 165, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCreamPanelTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e6dbc2';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = '#c5a566';
  ctx.lineWidth = 8;
  ctx.strokeRect(28, 28, 456, 456);
  ctx.strokeStyle = '#b5a78e';
  ctx.lineWidth = 4;
  ctx.strokeRect(44, 44, 424, 424);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

function createAdamPinkPlasterTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#cda1a4';
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = '#f6efe4';
  ctx.lineWidth = 10;
  ctx.strokeRect(24, 24, 464, 464);
  ctx.lineWidth = 4;
  ctx.strokeRect(48, 48, 416, 416);
  // Neoclassical cameo oval motif
  ctx.beginPath();
  ctx.ellipse(256, 175, 42, 58, 0, 0, Math.PI * 2);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

function createOilPortraitTexture(isFamilyGroup = false, paletteIdx = 0) {
  const c = document.createElement('canvas');
  c.width = isFamilyGroup ? 512 : 256;
  c.height = isFamilyGroup ? 320 : 384;
  const ctx = c.getContext('2d');
  const bgs = ['#352920', '#2c3329', '#392324'];
  const g = ctx.createRadialGradient(c.width * 0.5, c.height * 0.42, 18, c.width * 0.5, c.height * 0.5, c.width * 0.72);
  g.addColorStop(0, '#5a4633');
  g.addColorStop(0.55, bgs[paletteIdx % bgs.length]);
  g.addColorStop(1, '#140f0c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, c.width, c.height);

  // Subtle classical drapery curtain corner in background
  ctx.fillStyle = 'rgba(118, 28, 34, 0.35)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(c.width * 0.36, 0);
  ctx.quadraticCurveTo(c.width * 0.14, c.height * 0.55, 0, c.height * 0.78);
  ctx.closePath();
  ctx.fill();

  const count = isFamilyGroup ? 4 : 1;
  for (let i = 0; i < count; i++) {
    const cx = isFamilyGroup ? 94 + i * 108 : 128;
    const cy = isFamilyGroup ? 136 + (i % 2) * 16 : 138;
    const robeCols = ['#7c2026', '#2c445c', '#a88448', '#425b46'];
    const col = robeCols[(i + paletteIdx) % robeCols.length];

    // Broad classical coat shoulders & draped gown silhouette
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(cx - 46, cy + 165);
    ctx.quadraticCurveTo(cx - 48, cy + 44, cx, cy + 28);
    ctx.quadraticCurveTo(cx + 48, cy + 44, cx + 46, cy + 165);
    ctx.closePath();
    ctx.fill();

    // Regency ivory cravat / lace collar highlight
    ctx.fillStyle = '#efe5d0';
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy + 26);
    ctx.lineTo(cx, cy + 64);
    ctx.lineTo(cx + 12, cy + 26);
    ctx.closePath();
    ctx.fill();

    // Shaded portrait head & hair
    ctx.fillStyle = '#2d1e15';
    ctx.beginPath();
    ctx.ellipse(cx, cy - 6, 23, 25, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e2be9a';
    ctx.beginPath();
    ctx.ellipse(cx, cy, 18, 22, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFrescoCeilingTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(256, 256, 30, 256, 256, 250);
  g.addColorStop(0, '#9cb5cf');
  g.addColorStop(0.55, '#dfd0b4');
  g.addColorStop(1, '#58432d');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  ctx.strokeStyle = '#c89e4b';
  ctx.lineWidth = 14;
  ctx.strokeRect(20, 20, 472, 472);
  ctx.strokeRect(48, 48, 416, 416);
  ctx.fillStyle = 'rgba(255,244,225,0.65)';
  [
    [210, 210, 52],
    [280, 230, 46],
    [245, 290, 42]
  ].forEach(([cx, cy, r]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fill();
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMistyWindowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#a9bcc9');
  g.addColorStop(0.6, '#d2dde4');
  g.addColorStop(1, '#8ca08f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 512);
  // Misty English estate parklands silhouette outside window
  ctx.fillStyle = '#5c7261';
  [55, 130, 205].forEach((tx) => {
    ctx.beginPath();
    ctx.arc(tx, 395, 42, 0, Math.PI * 2);
    ctx.fill();
  });
  // Mullion grid
  ctx.fillStyle = '#ede5d6';
  ctx.fillRect(124, 0, 8, 512);
  for (let y = 96; y < 512; y += 96) ctx.fillRect(0, y, 256, 8);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createDraughtScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#dfd0b3';
  ctx.fillRect(0, 0, 256, 384);
  ctx.strokeStyle = '#735739';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 236, 364);
  ctx.strokeStyle = '#4f6e52';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(128, 360);
  ctx.quadraticCurveTo(96, 220, 145, 90);
  ctx.stroke();
  ctx.fillStyle = '#b9444c';
  [
    [110, 180],
    [148, 135],
    [130, 235]
  ].forEach(([fx, fy]) => {
    ctx.beginPath();
    ctx.arc(fx, fy, 16, 0, Math.PI * 2);
    ctx.fill();
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createManorInterior({ clientToNdc, onPlayChime, onShowToast, onGoToGarden } = {}) {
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
  const btnWalkStairs = document.getElementById('btn-mn-walk-stairs');
  const btnLights = document.getElementById('btn-mn-lights');
  const btnClose = document.getElementById('btn-mn-close');
  const btnPatisserie = document.getElementById('btn-mn-patisserie');
  const dessertPanel = document.getElementById('mn-dessert-panel');
  const btnDessertClose = document.getElementById('btn-mn-ds-close');
  const btnDsClear = document.getElementById('btn-mn-ds-clear');
  const btnDsGarden = document.getElementById('btn-mn-ds-garden');
  const dsInvEl = document.getElementById('mn-ds-inventory');
  const dsRecipeList = document.getElementById('mn-ds-recipes');
  const dsCraftArea = document.getElementById('mn-ds-craft');
  const dsCraftTitle = document.getElementById('mn-ds-craft-title');
  const dsCraftBar = document.getElementById('mn-ds-craft-bar');
  const btnDsCraftStep = document.getElementById('btn-mn-ds-step');

  // =========================================================================
  // 1. TWO-STORY ARCHITECTURAL SHELL (`16m x 14m x 8.5m`)
  // =========================================================================
  const mnScene = new THREE.Scene();
  mnScene.background = new THREE.Color(0x261a26);
  mnScene.fog = new THREE.FogExp2(0x2a1d2a, 0.012);

  const mnCamera = new THREE.PerspectiveCamera(48, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 60);

  // Enchanted Fairytale Princess Lighting: Misty Window + Roaring Hearth + Dedicated Banquet Spotlight
  const hemiLight = new THREE.HemisphereLight(0xfff2f8, 0x6b4e5e, 0.95);
  const mistWindowLight = new THREE.DirectionalLight(0xe4e8ff, 1.15);
  mistWindowLight.position.set(-7.2, 5.2, 0.5);

  const groundHearthLight = new THREE.PointLight(0xff9238, 4.4, 15, 1.3);
  groundHearthLight.position.set(0, 1.35, -5.3);
  const chandelierLight = new THREE.PointLight(0xffe2ad, 4.2, 18, 1.25);
  chandelierLight.position.set(-0.5, 5.6, -1.2);
  const banquetLight = new THREE.PointLight(0xfff2dc, 2.8, 7.5, 1.2);
  banquetLight.position.set(-3.8, 2.65, -0.6);
  const stairLight = new THREE.PointLight(0xffd08c, 2.4, 11, 1.35);
  stairLight.position.set(5.4, 3.8, -2.8);
  const upperStudyLight = new THREE.PointLight(0xffb86c, 2.8, 11, 1.35);
  upperStudyLight.position.set(-1.5, 5.6, -4.6);

  mnScene.add(hemiLight, mistWindowLight, groundHearthLight, chandelierLight, banquetLight, stairLight, upperStudyLight);

  // Core Fairytale Materials (Brushed Gold + Rose-Amethyst Velvet + Satin Porcelain)
  const goldBrushed = createBrushedMetalMaps('#e5be64', 0.14);
  const hammeredSilver = createHammeredMetalMaps('#e2e6ee');
  let envReady = false;
  const oakFloorMat = new THREE.MeshStandardMaterial({ map: createOakFloorTexture(), roughness: 0.36 });
  const walnutMat = new THREE.MeshStandardMaterial({ color: 0x4b2b1c, roughness: 0.44 });
  const creamPanelMat = new THREE.MeshStandardMaterial({ map: createCreamPanelTexture(), roughness: 0.60 });
  const adamPinkMat = new THREE.MeshStandardMaterial({ map: createAdamPinkPlasterTexture(), roughness: 0.62 });
  const whiteMarbleMat = new THREE.MeshPhysicalMaterial({ color: 0xf9f5f0, roughness: 0.18, metalness: 0.04, clearcoat: 0.45 });
  const crimsonVelvetMat = new THREE.MeshStandardMaterial({ color: 0x8e2c5c, roughness: 0.65, metalness: 0.05 });
  const antiqueGoldMat = new THREE.MeshStandardMaterial({
    color: 0xe6be62,
    map: goldBrushed.map,
    bumpMap: goldBrushed.bumpMap,
    bumpScale: 0.010,
    roughnessMap: goldBrushed.roughnessMap,
    roughness: 0.24,
    metalness: 0.88
  });
  const brassMat = antiqueGoldMat;
  const silverSalverMat = new THREE.MeshStandardMaterial({
    color: 0xeaf0f6,
    map: hammeredSilver.map,
    bumpMap: hammeredSilver.bumpMap,
    bumpScale: 0.016,
    roughness: 0.22,
    metalness: 0.92
  });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x242028, roughness: 0.50, metalness: 0.68 });
  const ivoryMat = new THREE.MeshPhysicalMaterial({ color: 0xfffaf6, roughness: 0.42, clearcoat: 0.18 });
  const crystalMat = new THREE.MeshPhysicalMaterial({ color: 0xf2f8ff, transparent: true, opacity: 0.72, roughness: 0.04, clearcoat: 1.0, metalness: 0.08 });

  // Damask Lilac-Rose & Gold Princess Table Runner Texture
  function createPrincessRunnerTexture() {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 512;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#c88db2';
    ctx.fillRect(0, 0, 256, 512);
    ctx.strokeStyle = '#ecc86e';
    ctx.lineWidth = 10;
    ctx.strokeRect(10, 0, 236, 512);
    ctx.strokeStyle = 'rgba(255,232,168,0.45)';
    ctx.lineWidth = 2;
    ctx.strokeRect(24, 0, 208, 512);
    ctx.fillStyle = 'rgba(255,236,178,0.52)';
    for (let y = 40; y < 512; y += 84) {
      for (let x = 64; x <= 192; x += 64) {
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
  const princessRunnerMat = new THREE.MeshPhysicalMaterial({ map: createPrincessRunnerTexture(), roughness: 0.48, clearcoat: 0.14 });

  // Helper: Sparkling Golden Princess Tiara with Faceted Gemstone Orbs!
  function buildMiniRoyalTiara(scale = 1.0, jewelHex = 0xc052d4) {
    const t = new THREE.Group();
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.011, 10, 28), antiqueGoldMat);
    band.rotation.x = Math.PI / 2;
    t.add(band);
    const jewelMat = new THREE.MeshPhysicalMaterial({ color: jewelHex, emissive: jewelHex, emissiveIntensity: 0.35, roughness: 0.06, clearcoat: 1.0 });
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 1.4 - Math.PI * 0.7;
      const h = i === 2 ? 0.095 : (i === 1 || i === 3 ? 0.068 : 0.048);
      const prong = new THREE.Mesh(new THREE.ConeGeometry(0.016, h, 8), antiqueGoldMat);
      prong.position.set(Math.sin(a) * 0.086, h * 0.5, Math.cos(a) * 0.086);
      const orb = new THREE.Mesh(new THREE.OctahedronGeometry(i === 2 ? 0.020 : 0.013, 0), jewelMat);
      orb.position.set(Math.sin(a) * 0.086, h + 0.008, Math.cos(a) * 0.086);
      t.add(prong, orb);
    }
    t.scale.setScalar(scale);
    return t;
  }

  // Ground Floor + Huge Crimson Persian Carpet
  const floor1 = new THREE.Mesh(new THREE.PlaneGeometry(16.2, 14.2), oakFloorMat);
  floor1.rotation.x = -Math.PI / 2;
  const persianCarpet = new THREE.Mesh(
    new THREE.PlaneGeometry(7.8, 7.2),
    new THREE.MeshStandardMaterial({ map: createPersianCarpetTexture(), roughness: 0.90 })
  );
  persianCarpet.rotation.x = -Math.PI / 2;
  persianCarpet.position.set(-1.1, 0.012, -1.2);
  mnScene.add(floor1, persianCarpet);

  // Exterior Perimeter Walls (Lower Cream Wood Paneling + Upper Robert Adam Dusty Pink Plaster)
  const backLower = new THREE.Mesh(new THREE.BoxGeometry(16.2, 4.35, 0.26), creamPanelMat);
  backLower.position.set(0, 2.175, -7.05);
  const backUpper = new THREE.Mesh(new THREE.BoxGeometry(16.2, 4.25, 0.26), adamPinkMat);
  backUpper.position.set(0, 6.475, -7.05);

  const frontWall = new THREE.Mesh(new THREE.BoxGeometry(16.2, 8.6, 0.26), creamPanelMat);
  frontWall.position.set(0, 4.3, 7.05);

  const rightLower = new THREE.Mesh(new THREE.BoxGeometry(0.26, 4.35, 14.2), creamPanelMat);
  rightLower.position.set(8.05, 2.175, 0);
  const rightUpper = new THREE.Mesh(new THREE.BoxGeometry(0.26, 4.25, 14.2), adamPinkMat);
  rightUpper.position.set(8.05, 6.475, 0);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.26, 8.6, 14.2), creamPanelMat);
  leftWall.position.set(-8.05, 4.3, 0);

  // Baroque Coffered Ceiling with Celestial Fresco (`y = 8.55`)
  const ceiling = new THREE.Mesh(
    new THREE.PlaneGeometry(16.2, 14.2),
    new THREE.MeshStandardMaterial({ map: createFrescoCeilingTexture(), roughness: 0.65 })
  );
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 8.55;
  mnScene.add(backLower, backUpper, frontWall, rightLower, rightUpper, leftWall, ceiling);

  // Horizontal Gilded Waist Band separating 1F State Paneling & 2F Adam Plaster (`y = 4.35`)
  const corniceBand = new THREE.Mesh(new THREE.BoxGeometry(15.9, 0.22, 0.16), ivoryMat);
  corniceBand.position.set(0, 4.35, -6.88);
  mnScene.add(corniceBand);

  // Left Wall: 3 Towering Georgian Multi-Pane Sash Windows + Crimson Velvet Drapes (`Slide 3`)
  const mistWinTex = createMistyWindowTexture();
  [-4.2, 0.0, 4.2].forEach((wz) => {
    const winPane = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 5.2), new THREE.MeshBasicMaterial({ map: mistWinTex }));
    winPane.rotation.y = Math.PI / 2;
    winPane.position.set(-7.88, 3.6, wz);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.14, 5.4, 2.35), ivoryMat);
    frame.position.set(-7.92, 3.6, wz);
    // Floor-length crimson velvet curtains + gold pelmet cornice
    [-1.18, 1.18].forEach((dz) => {
      const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.26, 6.2, 10), crimsonVelvetMat);
      drape.position.set(-7.74, 3.2, wz + dz);
      mnScene.add(drape);
    });
    const pelmet = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.34, 2.75), antiqueGoldMat);
    pelmet.position.set(-7.72, 6.35, wz);
    mnScene.add(winPane, frame, pelmet);
  });

  // Sparkling 3-Tier Crystal & Gilt Princess Castle Chandelier (`y = 5.4..8.5`)
  const chandGroup = new THREE.Group();
  chandGroup.position.set(-0.6, 8.52, -1.2);
  const cChain = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.45, 10), antiqueGoldMat);
  cChain.position.y = -0.72;
  const cFinial = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), crystalMat);
  cFinial.scale.y = 1.65; cFinial.position.y = -2.65;
  chandGroup.add(cChain, cFinial);
  [
    { r: 1.05, y: -2.28, n: 12 },
    { r: 0.72, y: -1.82, n: 8 },
    { r: 0.40, y: -1.42, n: 6 }
  ].forEach((tier, ti) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(tier.r, 0.038 - ti * 0.006, 10, 32), antiqueGoldMat);
    ring.rotation.x = Math.PI / 2; ring.position.y = tier.y;
    chandGroup.add(ring);
    for (let b = 0; b < tier.n; b++) {
      const a = (b / tier.n) * Math.PI * 2;
      const drop = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), crystalMat);
      drop.scale.y = 1.85;
      drop.position.set(Math.cos(a) * tier.r, tier.y - 0.14, Math.sin(a) * tier.r);
      chandGroup.add(drop);
      if (ti === 0) {
        const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.16, 8), ivoryMat);
        candle.position.set(Math.cos(a) * tier.r, tier.y + 0.10, Math.sin(a) * tier.r);
        const bobeche = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.028, 0.024, 10), crystalMat);
        bobeche.position.set(Math.cos(a) * tier.r, tier.y + 0.025, Math.sin(a) * tier.r);
        const flame = new THREE.Mesh(new THREE.SphereGeometry(0.044, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffe8a0 }));
        flame.position.set(Math.cos(a) * tier.r, tier.y + 0.22, Math.sin(a) * tier.r);
        chandGroup.add(candle, bobeche, flame);
      }
    }
  });
  mnScene.add(chandGroup);

  // =========================================================================
  // 2. GROUND FLOOR: GRAND MARBLE STATE FIREPLACE, PORTRAITS, SOFAS & BANQUET TABLE
  // =========================================================================
  const fireplaceGroup = new THREE.Group();
  fireplaceGroup.position.set(-0.6, 0, -6.72);
  mnScene.add(fireplaceGroup);

  // Veined White Marble Surround + Scrolled Jambs + Cast-Iron Grate + Brass Fender
  const hearthSlab = new THREE.Mesh(new THREE.BoxGeometry(3.35, 0.14, 0.95), whiteMarbleMat);
  hearthSlab.position.set(0, 0.07, 0.25);
  [-1.24, 1.24].forEach((jx) => {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.52, 1.88, 0.56), whiteMarbleMat);
    jamb.position.set(jx, 1.0, 0);
    const pil = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.55, 0.62), antiqueGoldMat);
    pil.position.set(jx, 1.05, 0.04);
    fireplaceGroup.add(jamb, pil);
  });
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(3.22, 0.42, 0.62), whiteMarbleMat);
  lintel.position.set(0, 2.02, 0.04);
  const mantelShelf = new THREE.Mesh(new THREE.BoxGeometry(3.48, 0.14, 0.78), whiteMarbleMat);
  mantelShelf.position.set(0, 2.26, 0.08);
  const fireboxBack = new THREE.Mesh(new THREE.BoxGeometry(1.96, 1.68, 0.26), ironMat);
  fireboxBack.position.set(0, 0.98, -0.06);
  const fender = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.16, 0.08), brassMat);
  fender.position.set(0, 0.22, 0.58);

  // Firewood Logs & Animated Roaring Flames
  const fireFlames = [];
  [-0.25, 0.05, 0.28].forEach((lx, idx) => {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.72, 8), walnutMat);
    log.rotation.z = Math.PI / 2 + (idx - 1) * 0.18;
    log.position.set(lx, 0.28, 0.18);
    fireplaceGroup.add(log);
  });
  for (let f = 0; f < 5; f++) {
    const fl = new THREE.Mesh(
      new THREE.ConeGeometry(0.14 + (f % 2) * 0.05, 0.48 + (f % 3) * 0.12, 6),
      new THREE.MeshBasicMaterial({ color: f % 2 === 0 ? 0xff9224 : 0xffdf6a })
    );
    fl.position.set((f - 2) * 0.22, 0.52, 0.18);
    fireplaceGroup.add(fl);
    fireFlames.push(fl);
  }

  // Massive Gilded Van Dyck Family Group Portrait Overmantel + Flanking Sculptures & Ginger Jars
  const overFrame = new THREE.Mesh(new THREE.BoxGeometry(2.65, 1.72, 0.12), antiqueGoldMat);
  overFrame.position.set(0, 3.22, 0.02);
  const overCanvas = new THREE.Mesh(
    new THREE.PlaneGeometry(2.36, 1.44),
    new THREE.MeshBasicMaterial({ map: createOilPortraitTexture(true, 0) })
  );
  overCanvas.position.set(0, 3.22, 0.09);
  [-1.55, 1.55].forEach((gx) => {
    const figBase = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.24, 0.26), antiqueGoldMat);
    figBase.position.set(gx, 2.45, 0.10);
    const figStat = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.68, 10), antiqueGoldMat);
    figStat.position.set(gx, 2.90, 0.10);
    const jar = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 12, 10),
      new THREE.MeshStandardMaterial({ color: 0x26488a, roughness: 0.22 })
    );
    jar.position.set(gx * 0.68, 2.48, 0.16);
    fireplaceGroup.add(figBase, figStat, jar);
  });

  fireplaceGroup.add(hearthSlab, lintel, mantelShelf, fireboxBack, fender, overFrame, overCanvas);
  tagInteractive(fireplaceGroup, {
    type: 'manorFireplace',
    message: '🔥 百年大理石老壁炉柴火哔剥跃动，上方挂着家族几代人传世的镀金油画肖像！'
  });

  // Flanking Full-Length Aristocratic Oil Portraits & Painted Folding Draught Screen (`Slide 1 & 4`)
  [
    [-4.3, 2.55, -6.88, 1],
    [2.7, 2.55, -6.88, 2]
  ].forEach(([px, py, pz, idx]) => {
    const gf = new THREE.Mesh(new THREE.BoxGeometry(1.52, 2.38, 0.10), antiqueGoldMat);
    gf.position.set(px, py, pz);
    const pt = new THREE.Mesh(
      new THREE.PlaneGeometry(1.30, 2.12),
      new THREE.MeshBasicMaterial({ map: createOilPortraitTexture(false, idx) })
    );
    pt.position.set(px, py, pz + 0.06);
    mnScene.add(gf, pt);
  });

  // Botanical Folding Draught Screen beside Hearth (`Slide 4`)
  const screenTex = createDraughtScreenTexture();
  for (let p = 0; p < 3; p++) {
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(0.62, 2.05, 0.05), new THREE.MeshStandardMaterial({ map: screenTex }));
    leaf.position.set(1.65 + p * 0.56, 1.025, -5.15 + (p % 2) * 0.18);
    leaf.rotation.y = p % 2 === 0 ? -0.35 : 0.25;
    mnScene.add(leaf);
  }

  // Crimson Damask State Settee & Hearth Armchairs
  function buildManorArmchair(x, z, ry) {
    const ch = new THREE.Group();
    const seat = new THREE.Mesh(createRoundedBoxGeo(0.86, 0.34, 0.82, 0.05, 1), crimsonVelvetMat);
    seat.position.y = 0.28;
    const back = new THREE.Mesh(createRoundedBoxGeo(0.86, 0.72, 0.20, 0.05, 1), crimsonVelvetMat);
    back.position.set(0, 0.68, -0.31);
    const legTrim = new THREE.Mesh(new THREE.BoxGeometry(0.82, 0.12, 0.78), antiqueGoldMat);
    legTrim.position.y = 0.08;
    ch.add(seat, back, legTrim);
    ch.position.set(x, 0, z);
    ch.rotation.y = ry;
    return ch;
  }
  mnScene.add(buildManorArmchair(-2.65, -4.65, 0.45), buildManorArmchair(1.05, -4.35, -0.55));

  // Fairytale Sofia / Barbie Princess Royal Banquet Table (`x = -3.8, z = -0.6`)
  const banquetGroup = new THREE.Group();
  banquetGroup.position.set(-3.8, 0, -0.6);
  const bCloth = new THREE.Mesh(createRoundedBoxGeo(1.78, 0.78, 3.12, 0.05, 2), ivoryMat);
  bCloth.position.y = 0.39;
  // Lilac-Rose & Gold Damask Table Runner + Hanging Tassel Ends
  const runnerTop = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.014, 3.16), princessRunnerMat);
  runnerTop.position.y = 0.785;
  [-1.58, 1.58].forEach((rz) => {
    const drop = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.56, 0.016), princessRunnerMat);
    drop.position.set(0, 0.50, rz);
    const tassel = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.036, 0.09, 10), antiqueGoldMat);
    tassel.position.set(0, 0.20, rz);
    banquetGroup.add(drop, tassel);
  });
  banquetGroup.add(bCloth, runnerTop);
  // Scalloped golden perimeter trim on banquet cloth edge
  for (let sc = 0; sc < 14; sc++) {
    const sz = -1.42 + (sc / 13) * 2.84;
    [-0.90, 0.90].forEach((sx) => {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), antiqueGoldMat);
      puff.scale.y = 0.55; puff.position.set(sx, 0.75, sz);
      banquetGroup.add(puff);
    });
  }
  // Twin 3-Branch Golden Royal Candelabras
  [-0.95, 0.95].forEach((cz) => {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.11, 0.36, 14), antiqueGoldMat);
    base.position.set(0, 0.96, cz);
    const cross = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.014, 8, 18, Math.PI), antiqueGoldMat);
    cross.rotation.x = Math.PI; cross.position.set(0, 1.12, cz);
    banquetGroup.add(base, cross);
    [-0.14, 0, 0.14].forEach((bx, bi) => {
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, bi === 1 ? 0.18 : 0.12, 8), ivoryMat);
      stick.position.set(bx, bi === 1 ? 1.22 : 1.18, cz);
      const fl = new THREE.Mesh(new THREE.SphereGeometry(0.036, 6, 6), new THREE.MeshBasicMaterial({ color: 0xffe8a0 }));
      fl.position.set(bx, bi === 1 ? 1.33 : 1.26, cz);
      banquetGroup.add(stick, fl);
    });
  });

  // Grand Barbie / Sofia 3-Tier Princess Celebration Cake Centerpiece w/ Golden Tiara!
  const centerStand = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.10, 24), antiqueGoldMat);
  centerStand.position.y = 0.84;
  const centerPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.028, 28), ivoryMat);
  centerPlate.position.y = 0.90;
  banquetGroup.add(centerStand, centerPlate);
  const cBumpCenter = createCreamMicroBumpMap();
  const tierRosGeo = createStarTipSpiralGeometry({ turns: 1.7, flutes: 8, baseR: 0.034, height: 0.042, tubeR: 0.014, tipCurl: 0.008, pathSegs: 28, radialSegs: 12 });
  const pearlMat = new THREE.MeshPhysicalMaterial({ color: 0xfff8fc, roughness: 0.14, clearcoat: 0.95 });
  [
    { r: 0.23, h: 0.15, y: 0.99, hex: 0xf7b8d0, pearls: 14 },
    { r: 0.17, h: 0.14, y: 1.135, hex: 0xd9b8ec, pearls: 12 },
    { r: 0.115, h: 0.125, y: 1.268, hex: 0xfff4f8, pearls: 10 }
  ].forEach((ct, ti) => {
    const tMat = new THREE.MeshPhysicalMaterial({ color: ct.hex, bumpMap: cBumpCenter, bumpScale: 0.008, roughness: 0.34, clearcoat: 0.32 });
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(ct.r, ct.r + 0.008, ct.h, 30), tMat);
    cyl.position.y = ct.y;
    banquetGroup.add(cyl);
    for (let p = 0; p < ct.pearls; p++) {
      const a = (p / ct.pearls) * Math.PI * 2;
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), pearlMat);
      bead.position.set(Math.cos(a) * (ct.r + 0.008), ct.y - ct.h * 0.45, Math.sin(a) * (ct.r + 0.008));
      banquetGroup.add(bead);
      if (p % 2 === 0 && ti < 2) {
        const ros = new THREE.Mesh(tierRosGeo, pearlMat);
        ros.scale.setScalar(0.85);
        ros.position.set(Math.cos(a) * (ct.r - 0.012), ct.y + ct.h * 0.48, Math.sin(a) * (ct.r - 0.012));
        banquetGroup.add(ros);
      }
    }
  });
  const centerTiara = buildMiniRoyalTiara(0.95, 0xc052d4);
  centerTiara.position.y = 1.34;
  banquetGroup.add(centerTiara);
  const cRose = buildRealRoseMesh(0.55); cRose.position.set(0.18, 1.08, 0.14);
  const cStraw = buildRealStrawberryMesh(0.45); cStraw.position.set(-0.18, 1.08, 0.14);
  banquetGroup.add(cRose, cStraw);

  // Gilded Porcelain Princess Teapot & Teacup on Banquet Corner
  const potMat = new THREE.MeshPhysicalMaterial({ color: 0xfbe6f0, roughness: 0.14, clearcoat: 0.90 });
  const pot = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 14), potMat);
  pot.scale.y = 0.85; pot.position.set(0.12, 0.89, -0.58);
  const potLid = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), antiqueGoldMat);
  potLid.position.set(0.12, 1.00, -0.58);
  const potSpout = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.028, 0.11, 10), potMat);
  potSpout.rotation.z = -0.78; potSpout.position.set(0.24, 0.91, -0.58);
  banquetGroup.add(pot, potLid, potSpout);

  tagInteractive(banquetGroup, {
    type: 'manorBanquet',
    message: '👑 已来到公主城堡皇家甜点长桌！用刚从花圃采摘的草莓与玫瑰制作皇室下午茶甜点吧～'
  });
  mnScene.add(banquetGroup);

  // 8 Dedicated Silver Platter Dessert Slots flanking the candlelit centerpiece (`zero clipping`!)
  const dessertHolder = new THREE.Group();
  banquetGroup.add(dessertHolder);
  const DESSERT_SLOTS = [
    [-0.50, -1.12], [0.50, -1.12],
    [-0.50, -0.38], [0.50, -0.38],
    [-0.50,  0.38], [0.50,  0.38],
    [-0.50,  1.12], [0.50,  1.12]
  ];
  const plateMat = new THREE.MeshStandardMaterial({ color: 0xf6f2ea, roughness: 0.22, metalness: 0.35 });
  const pastryMat = new THREE.MeshStandardMaterial({ color: 0xd9a058, roughness: 0.72 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xfff8ee, roughness: 0.55 });
  const berryMat = new THREE.MeshStandardMaterial({ color: 0xd81b35, emissive: 0x3b050c, emissiveIntensity: 0.22, roughness: 0.26 });
  const rosePinkMat = new THREE.MeshStandardMaterial({ color: 0xf48fb1, roughness: 0.48 });
  const roseDeepMat = new THREE.MeshStandardMaterial({ color: 0xc82348, roughness: 0.44 });
  const mintLeafMat = new THREE.MeshStandardMaterial({ color: 0x2e7d32, roughness: 0.72 });

  function build3DDessertMesh(recipeKey) {
    const g = new THREE.Group();
    const crumbMaps = createSpongeSideCrumbMaps();
    const crustMaps = createChouxCrustMaps();
    const cBump = createCreamMicroBumpMap();
    const richCreamMat = new THREE.MeshPhysicalMaterial({ color: 0xfffaf2, bumpMap: cBump, bumpScale: 0.010, roughness: 0.24, clearcoat: 0.28 });
    const crustMat = new THREE.MeshStandardMaterial({ color: 0xdca055, map: crustMaps.map, bumpMap: crustMaps.bumpMap, bumpScale: 0.020, roughness: 0.56 });
    const spongeMat = new THREE.MeshStandardMaterial({ color: 0xa81f38, map: crumbMaps.map, bumpMap: crumbMaps.bumpMap, bumpScale: 0.032, roughness: 0.90 });
    const tartPlateMat = new THREE.MeshPhysicalMaterial({ color: 0xfffbf6, roughness: 0.14, clearcoat: 0.85 });
    const rosMiniGeo = createStarTipSpiralGeometry({ turns: 1.9, flutes: 8, baseR: 0.036, height: 0.044, tubeR: 0.015, tipCurl: 0.008, pathSegs: 34, radialSegs: 14 });
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.20, 0.028, 28), tartPlateMat);
    plate.position.y = 0.014;
    const plateRim = new THREE.Mesh(new THREE.TorusGeometry(0.23, 0.011, 8, 28), brassMat);
    plateRim.rotation.x = Math.PI / 2;
    plateRim.position.y = 0.028;
    g.add(plate, plateRim);

    if (recipeKey === 'strawberry_tart') {
      const shell = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.14, 0.072, 24), crustMat);
      shell.position.y = 0.064;
      const filling = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.148, 0.036, 22), richCreamMat);
      filling.position.y = 0.102;
      g.add(shell, filling);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const ros = new THREE.Mesh(rosMiniGeo, richCreamMat);
        ros.position.set(Math.cos(a) * 0.125, 0.102, Math.sin(a) * 0.125);
        g.add(ros);
        if (i < 5) {
          const sa = (i / 5) * Math.PI * 2;
          const b = buildRealStrawberryMesh(0.46);
          b.position.set(Math.cos(sa) * 0.075, 0.118, Math.sin(sa) * 0.075);
          b.rotation.set(Math.sin(sa) * 0.25, -sa, -Math.cos(sa) * 0.25);
          g.add(b);
        }
      }
      const mintGeo = createCuppedPetalGeometry(0.055, 0.08, 0.015);
      const leaf = new THREE.Mesh(mintGeo, mintLeafMat);
      leaf.position.set(0, 0.14, 0); leaf.rotation.set(0.85, 0.4, 0.2);
      g.add(leaf);
    } else if (recipeKey === 'rose_macaron') {
      [
        { y: 0.032, r: 0.145, n: 6, hex: 0xf498b8 },
        { y: 0.095, r: 0.092, n: 4, hex: 0xd9426c },
        { y: 0.158, r: 0.0, n: 1, hex: 0xf7b2ca }
      ].forEach((tier) => {
        for (let i = 0; i < tier.n; i++) {
          const a = (i / Math.max(1, tier.n)) * Math.PI * 2;
          const mac = buildRealMacaronMesh(tier.hex, 0.56);
          mac.position.set(Math.cos(a) * tier.r, tier.y, Math.sin(a) * tier.r);
          g.add(mac);
        }
      });
      const crownRose = buildRealRoseMesh(0.58);
      crownRose.position.set(0, 0.215, 0);
      const tiara = buildMiniRoyalTiara(0.52, 0x9b52e0);
      tiara.position.set(0, 0.245, 0);
      g.add(crownRose, tiara);
    } else if (recipeKey === 'velvet_cake') {
      const l1 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.07, 28), spongeMat);
      l1.position.y = 0.065;
      const l2 = new THREE.Mesh(new THREE.CylinderGeometry(0.156, 0.156, 0.048, 28), richCreamMat);
      l2.position.y = 0.122;
      const l3 = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.065, 28), spongeMat);
      l3.position.y = 0.178;
      const topCream = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.028, 26), richCreamMat);
      topCream.position.y = 0.224;
      g.add(l1, l2, l3, topCream);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const ros = new THREE.Mesh(rosMiniGeo, richCreamMat);
        ros.position.set(Math.cos(a) * 0.105, 0.236, Math.sin(a) * 0.105);
        g.add(ros);
      }
      const centerBerry = buildRealStrawberryMesh(0.56);
      centerBerry.position.set(-0.04, 0.244, 0.02);
      const roseBud = buildRealRoseMesh(0.48);
      roseBud.position.set(0.068, 0.244, -0.02);
      const miniTiara = buildMiniRoyalTiara(0.68, 0xf0528c);
      miniTiara.position.set(0, 0.255, 0);
      g.add(centerBerry, roseBud, miniTiara);
    } else if (recipeKey === 'royal_tea_tier') {
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, 0.38, 10), brassMat);
      pole.position.y = 0.21;
      g.add(pole);
      [
        { y: 0.10, r: 0.17 },
        { y: 0.22, r: 0.13 },
        { y: 0.34, r: 0.09 }
      ].forEach((tr, ti) => {
        const tray = new THREE.Mesh(new THREE.CylinderGeometry(tr.r, tr.r * 0.9, 0.016, 24), tartPlateMat);
        tray.position.y = tr.y;
        const rim = new THREE.Mesh(new THREE.TorusGeometry(tr.r, 0.008, 6, 24), brassMat);
        rim.rotation.x = Math.PI / 2;
        rim.position.y = tr.y + 0.008;
        g.add(tray, rim);
        if (ti === 0) {
          for (let s = 0; s < 3; s++) {
            const a = (s / 3) * Math.PI * 2;
            const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.038, 0.044, 14), crustMat);
            sc.position.set(Math.cos(a) * 0.095, tr.y + 0.028, Math.sin(a) * 0.095);
            const cl = new THREE.Mesh(rosMiniGeo, richCreamMat); cl.scale.setScalar(0.65);
            cl.position.set(Math.cos(a) * 0.095, tr.y + 0.050, Math.sin(a) * 0.095);
            g.add(sc, cl);
          }
        } else if (ti === 1) {
          for (let m = 0; m < 3; m++) {
            const a = (m / 3) * Math.PI * 2 + 0.5;
            const mac = buildRealMacaronMesh(m % 2 === 0 ? 0xf498b8 : 0xa6d28c, 0.38);
            mac.position.set(Math.cos(a) * 0.072, tr.y + 0.012, Math.sin(a) * 0.072);
            g.add(mac);
          }
        } else {
          const berry = buildRealStrawberryMesh(0.32);
          berry.position.set(0.038, tr.y + 0.012, 0);
          g.add(berry);
        }
      });
    } else {
      // Crystal rose & strawberry mousse coupe glass with fluted whipped cream & real strawberry
      const crystalMat = new THREE.MeshPhysicalMaterial({ color: 0xf4fbff, transparent: true, opacity: 0.44, roughness: 0.06, clearcoat: 1.0, side: THREE.DoubleSide });
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.10, 0.018, 20), crystalMat);
      foot.position.y = 0.036;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.12, 10), crystalMat);
      stem.position.y = 0.10;
      const mousse = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.052, 0.12, 20), rosePinkMat);
      mousse.position.y = 0.21;
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.058, 0.145, 22, 1, true), crystalMat);
      cup.position.y = 0.22;
      const swirl = new THREE.Mesh(rosMiniGeo, richCreamMat);
      swirl.scale.setScalar(1.85); swirl.position.y = 0.27;
      const berry = buildRealStrawberryMesh(0.44);
      berry.position.set(0.04, 0.28, 0.02); berry.rotation.z = -0.3;
      const coaster = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.012, 24), silverSalverMat);
      coaster.position.y = 0.028;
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
      mesh.position.set(slot[0], 0.785, slot[1]);
      dessertHolder.add(mesh);
    });
  }
  syncBanquetDesserts();

  // =========================================================================
  // 3. GRAND TWO-STORY WALKABLE CRIMSON-CARPETED STAIRCASE (`y = 0 -> 2.2 -> 4.35`)
  // =========================================================================
  const stairGroup = new THREE.Group();
  mnScene.add(stairGroup);

  // Lower Flight: 10 wide steps rising along -Z (`x = 5.6, z = +2.6 -> -2.0, y = 0 -> 2.2`)
  for (let i = 0; i < 10; i++) {
    const sy = (i + 0.5) * 0.22;
    const sz = 2.6 - i * 0.46;
    const tread = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.22, 0.48), walnutMat);
    tread.position.set(5.6, sy - 0.11, sz);
    const runner = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.03, 0.49), crimsonVelvetMat);
    runner.position.set(5.6, sy + 0.015, sz);
    stairGroup.add(tread, runner);
  }

  // Mid-level Grand Landing (`y = 2.2`, `x = 4.55..7.8, z = -2.0..-5.0`)
  const landingDeck = new THREE.Mesh(new THREE.BoxGeometry(3.3, 0.24, 3.0), walnutMat);
  landingDeck.position.set(6.15, 2.08, -3.5);
  const landingCarpet = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.03, 1.8), crimsonVelvetMat);
  landingCarpet.position.set(5.6, 2.21, -3.7);
  stairGroup.add(landingDeck, landingCarpet);

  // Upper Flight: 10 steps turning 90deg LEFT (`x = 4.55 -> 2.05, z = -4.0, y = 2.2 -> 4.35`)
  for (let i = 0; i < 10; i++) {
    const sy = 2.2 + (i + 0.5) * 0.215;
    const sx = 4.55 - i * 0.27;
    const tread = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.215, 1.8), walnutMat);
    tread.position.set(sx, sy - 0.105, -4.0);
    const runner = new THREE.Mesh(new THREE.BoxGeometry(0.31, 0.03, 1.05), crimsonVelvetMat);
    runner.position.set(sx, sy + 0.015, -4.0);
    stairGroup.add(tread, runner);
  }

  // Inner Open Staircase Balustrade + Sloped Stringer Carriage Beams + Supporting Columns + Balusters
  const lowLen = Math.hypot(4.6, 2.2);
  const lowAng = Math.atan2(2.2, 4.6);
  [4.62, 6.58].forEach((sx) => {
    const stringer = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.34, lowLen + 0.35), walnutMat);
    stringer.position.set(sx, 1.02, 0.3);
    stringer.rotation.x = lowAng;
    stairGroup.add(stringer);
  });

  const upLen = Math.hypot(2.6, 2.15);
  const upAng = Math.atan2(2.15, 2.6);
  [-3.12, -4.88].forEach((sz) => {
    const uStringer = new THREE.Mesh(new THREE.BoxGeometry(upLen + 0.35, 0.32, 0.14), walnutMat);
    uStringer.position.set(3.32, 3.16, sz);
    uStringer.rotation.z = -upAng;
    stairGroup.add(uStringer);
  });

  // Landing corner support pillars grounded cleanly to Floor 1 (`y = 0..2.1`)
  [[4.65, -2.15], [4.65, -4.85]].forEach(([px, pz]) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.12, 2.12, 12), walnutMat);
    col.position.set(px, 1.06, pz);
    stairGroup.add(col);
  });

  const postBottom = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.08, 0.18), walnutMat);
  postBottom.position.set(4.62, 0.54, 2.7);
  const postTurn = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.08, 0.18), walnutMat);
  postTurn.position.set(4.62, 2.74, -2.0);
  const lowerRailPts = [new THREE.Vector3(4.62, 1.02, 2.7), new THREE.Vector3(4.62, 3.22, -2.0)];
  const lowerHandrail = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(lowerRailPts), 8, 0.055, 8, false),
    walnutMat
  );
  for (let i = 1; i < 10; i += 2) {
    const sy = (i + 0.5) * 0.22;
    const sz = 2.6 - i * 0.46;
    const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.04, 0.92, 8), ivoryMat);
    bal.position.set(4.62, sy + 0.46, sz);
    stairGroup.add(bal);
  }
  const upperRailPts = [new THREE.Vector3(4.62, 3.16, -3.1), new THREE.Vector3(2.0, 5.32, -3.1)];
  const upperHandrail = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(upperRailPts), 8, 0.055, 8, false),
    walnutMat
  );
  for (let i = 1; i < 10; i += 2) {
    const sy = 2.2 + (i + 0.5) * 0.215;
    const sx = 4.55 - i * 0.27;
    const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.04, 0.92, 8), ivoryMat);
    bal.position.set(sx, sy + 0.46, -3.1);
    stairGroup.add(bal);
  }
  stairGroup.add(postBottom, postTurn, lowerHandrail, upperHandrail);

  // =========================================================================
  // 4. SECOND FLOOR GALLERY (`y = 4.35`): FOUR-POSTER BEDROOM, CHEVAL MIRROR, STUDY FIREPLACE & LIBRARY
  // =========================================================================
  // Back mezzanine deck (`x ∈ [-7.9, +2.05], z ∈ [-6.9, -2.8]`) + Left overlook walkway (`x ∈ [-7.9, -3.6], z ∈ [-2.8, +4.0]`)
  // Leaves grand double-height center atrium & right stair well cleanly open!
  const floor2Back = new THREE.Mesh(new THREE.BoxGeometry(10.0, 0.24, 4.15), walnutMat);
  floor2Back.position.set(-2.9, 4.23, -4.85);
  const floor2Left = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.24, 6.8), walnutMat);
  floor2Left.position.set(-5.8, 4.23, 0.6);
  const floor2UpperCarpet = new THREE.Mesh(
    new THREE.PlaneGeometry(5.6, 3.1),
    new THREE.MeshStandardMaterial({ map: createPersianCarpetTexture(), roughness: 0.9 })
  );
  floor2UpperCarpet.rotation.x = -Math.PI / 2;
  floor2UpperCarpet.position.set(-2.6, 4.356, -4.85);
  mnScene.add(floor2Back, floor2Left, floor2UpperCarpet);

  // Carved Balcony Balustrade overlooking 1F Atrium (`z = -2.85` & `x = -3.78`)
  const balBarBack = new THREE.Mesh(new THREE.BoxGeometry(5.75, 0.08, 0.12), ivoryMat);
  balBarBack.position.set(-0.85, 5.26, -2.85);
  mnScene.add(balBarBack);
  for (let bx = -3.6; bx <= 1.95; bx += 0.45) {
    const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.05, 0.88, 8), ivoryMat);
    bal.position.set(bx, 4.80, -2.85);
    mnScene.add(bal);
  }
  const balBarLeft = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 6.6), ivoryMat);
  balBarLeft.position.set(-3.78, 5.26, 0.45);
  mnScene.add(balBarLeft);
  for (let bz = -2.5; bz <= 3.6; bz += 0.55) {
    const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.05, 0.88, 8), ivoryMat);
    bal.position.set(-3.78, 4.80, bz);
    mnScene.add(bal);
  }

  // 4A. Upper Left Regency Four-Poster Canopy Bed + Oval Cheval Mirror (`Slide 6`)
  const canopyBed = new THREE.Group();
  canopyBed.position.set(-5.65, 4.35, -4.85);
  const bBase = new THREE.Mesh(createRoundedBoxGeo(2.05, 0.42, 2.35, 0.04, 1), walnutMat);
  bBase.position.y = 0.28;
  const bMattress = new THREE.Mesh(createRoundedBoxGeo(1.92, 0.26, 2.22, 0.05, 2), ivoryMat);
  bMattress.position.y = 0.58;
  [
    [-0.95, -1.10],
    [0.95, -1.10],
    [-0.95, 1.10],
    [0.95, 1.10]
  ].forEach(([px, pz]) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 2.35, 10), walnutMat);
    post.position.set(px, 1.18, pz);
    canopyBed.add(post);
  });
  const canopyTop = new THREE.Mesh(new THREE.BoxGeometry(2.06, 0.18, 2.36), crimsonVelvetMat);
  canopyTop.position.y = 2.36;
  const canopyFringe = new THREE.Mesh(new THREE.BoxGeometry(2.10, 0.05, 2.40), antiqueGoldMat);
  canopyFringe.position.y = 2.25;
  canopyBed.add(bBase, bMattress, canopyTop, canopyFringe);
  tagInteractive(canopyBed, {
    type: 'manorBed',
    message: '🛏️ 二楼摄政风四柱红丝绒帷幔大床，窗边还立着椭圆形镀金穿衣镜！'
  });
  mnScene.add(canopyBed);

  // Standing Gilded Oval Cheval Mirror (`Slide 6`)
  const chevalGroup = new THREE.Group();
  chevalGroup.position.set(-4.1, 4.35, -3.5);
  chevalGroup.rotation.y = 0.45;
  const mFrame = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.045, 8, 24), antiqueGoldMat);
  mFrame.scale.set(0.76, 1.38, 1);
  mFrame.position.y = 1.05;
  const mGlass = new THREE.Mesh(
    new THREE.CircleGeometry(0.39, 20),
    new THREE.MeshStandardMaterial({ color: 0xdfe7ed, roughness: 0.08, metalness: 0.72 })
  );
  mGlass.scale.set(0.76, 1.38, 1);
  mGlass.position.y = 1.05;
  chevalGroup.add(mFrame, mGlass);
  mnScene.add(chevalGroup);

  // 4B. Second-Floor Study Fireplace + Glazed Mahogany Bookcase (`x = -0.3, z = -6.72, y = 4.35`)
  const upperHearth = new THREE.Group();
  upperHearth.position.set(-0.3, 4.35, -6.72);
  const uMantel = new THREE.Mesh(new THREE.BoxGeometry(2.25, 1.62, 0.44), whiteMarbleMat);
  uMantel.position.y = 0.81;
  const uShelf = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.10, 0.54), whiteMarbleMat);
  uShelf.position.set(0, 1.65, 0.04);
  const uBox = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.05, 0.25), ironMat);
  uBox.position.set(0, 0.56, 0.14);
  const uFire = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.46, 6), new THREE.MeshBasicMaterial({ color: 0xffa436 }));
  uFire.position.set(0, 0.36, 0.22);
  // Classical marble bust grounded cleanly onto uShelf (y = 1.70 -> 2.15) + brass candlesticks
  const uBustPed = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.10, 12), whiteMarbleMat);
  uBustPed.position.set(0, 1.75, 0.05);
  const uBustShoulders = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), whiteMarbleMat);
  uBustShoulders.scale.set(1.15, 0.72, 0.7);
  uBustShoulders.position.set(0, 1.88, 0.05);
  const uBustHead = new THREE.Mesh(new THREE.SphereGeometry(0.105, 12, 10), whiteMarbleMat);
  uBustHead.position.set(0, 2.06, 0.05);
  [-0.82, 0.82].forEach((cx) => {
    const cs = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 0.24, 8), brassMat);
    cs.position.set(cx, 1.82, 0.06);
    upperHearth.add(cs);
  });
  upperHearth.add(uMantel, uShelf, uBox, uFire, uBustPed, uBustShoulders, uBustHead);
  tagInteractive(upperHearth, {
    type: 'manorFireplace',
    message: '📖 二楼书房壁炉暖火正旺，伴着满墙皮面藏书静度冬夜！'
  });
  mnScene.add(upperHearth);

  // Glazed Mahogany Bookcase beside Study Fireplace (`x = -2.85, z = -6.68, y = 4.35`)
  const bookcase = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.75, 0.46), walnutMat);
  bookcase.position.set(-2.85, 5.72, -6.68);
  mnScene.add(bookcase);
  for (let shelf = 0; shelf < 4; shelf++) {
    for (let bk = 0; bk < 7; bk++) {
      const book = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.26 + (bk % 2) * 0.05, 0.22),
        new THREE.MeshStandardMaterial({ color: bk % 3 === 0 ? 0x8e242b : bk % 3 === 1 ? 0x2f5a3e : 0xb38a42 })
      );
      book.position.set(-3.45 + bk * 0.19, 4.78 + shelf * 0.56, -6.54);
      mnScene.add(book);
    }
  }

  // =========================================================================
  // 5. FLOOR WALKING PATH (CURVED STEP-BY-STEP STAIRCASE), CAMERA PRESETS & WASD
  // =========================================================================
  const STAIR_PATH = new THREE.CatmullRomCurve3([
    new THREE.Vector3(5.6, 1.64, 3.6), // Floor 1 foot of stairs
    new THREE.Vector3(5.6, 2.15, 1.4), // Mid lower flight
    new THREE.Vector3(5.6, 3.84, -2.0), // Top of lower flight
    new THREE.Vector3(5.6, 3.84, -3.9), // Mid-landing turn
    new THREE.Vector3(4.0, 4.65, -4.0), // Ascending upper flight
    new THREE.Vector3(2.1, 5.99, -4.0), // Stepping onto 2F mezzanine
    new THREE.Vector3(0.4, 5.99, -3.5) // Floor 2 balcony overlook!
  ]);

  const VIEW_POSES = {
    hall: { pos: new THREE.Vector3(-0.6, 1.92, 4.25), yaw: 0.0, pitch: 0.04 },
    patisserie: { pos: new THREE.Vector3(-1.35, 1.88, 0.45), yaw: 1.166, pitch: -0.336 },
    upper: { pos: new THREE.Vector3(2.05, 5.98, -3.65), yaw: 0.92, pitch: -0.10 },
    overview: { pos: new THREE.Vector3(-1.4, 5.35, 6.25), yaw: -0.16, pitch: -0.22 }
  };

  let patisserieOpen = false;
  let activeRecipeKey = null;
  let craftStepIdx = 0;

  function renderDessertPanel() {
    if (!dessertPanel) return;
    const st = loadManorGardenState();
    if (dsInvEl) {
      dsInvEl.textContent = `🧺 花圃篮子：🍓 草莓 ×${st.strawberries}  ·  🌹 玫瑰 ×${st.roses}  ·  桌上甜点 ${st.desserts.length}/8`;
    }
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
        btn.innerHTML = `
          <div class="mn-ds-r-top"><span>${rec.emoji} ${rec.name}</span><span class="mn-ds-cost">${costs.join(' ')}</span></div>
          <div class="mn-ds-r-desc">${rec.desc}</div>
        `;
        btn.addEventListener('click', () => {
          if (!canCraft) {
            onShowToast?.(`食材不够啦！${rec.name}需要 ${costs.join('、')}，点「🌱 回花圃采摘」种一下吧～`, 3200);
            return;
          }
          activeRecipeKey = rec.key;
          craftStepIdx = 0;
          renderDessertPanel();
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
  let activeView = 'hall'; // 'hall' | 'upper' | 'overview'
  let curFloor = 1;
  let candleDinnerMode = false;

  const camPos = new THREE.Vector3(-0.6, 1.92, 4.25);
  const tgtPos = new THREE.Vector3(-0.6, 1.92, 4.25);
  let camYaw = 0;
  let camPitch = 0.04;
  let tgtYaw = 0;
  let tgtPitch = 0.04;

  // Staircase walking state (`progress 0 = Floor 1, 1 = Floor 2`)
  let stairWalking = false;
  let stairDir = 1; // +1 up to 2F, -1 down to 1F
  let stairT = 0;
  let fireBoostTimer = 0;

  let draggingLook = false;
  let ptrDownPos = { x: 0, y: 0 };
  let lastPtr = { x: 0, y: 0 };
  const keysHeld = new Set();

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  function setPreset(mode) {
    stairWalking = false;
    activeView = VIEW_POSES[mode] ? mode : 'hall';
    const p = VIEW_POSES[activeView];
    tgtPos.copy(p.pos);
    tgtYaw = p.yaw;
    tgtPitch = p.pitch;
    curFloor = activeView === 'upper' ? 2 : 1;
    updateUiButtons();
  }

  function startStairWalk() {
    stairWalking = true;
    if (curFloor === 1) {
      stairDir = 1;
      stairT = 0;
      activeView = 'upper';
      onShowToast?.('🪜 正在沿着红毯贵族大楼梯一步一步走上二楼…', 3400);
    } else {
      stairDir = -1;
      stairT = 1;
      activeView = 'hall';
      onShowToast?.('🪜 正在沿红毯楼梯返回一楼老壁炉会客厅…', 3400);
    }
    onPlayChime?.();
    updateUiButtons();
  }

  function updateUiButtons() {
    viewBtns.forEach((b) => b.classList.toggle('active', b.dataset.mnView === activeView));
    if (btnWalkStairs) {
      btnWalkStairs.textContent = curFloor === 2 ? '🪜 沿楼梯走回一楼' : '🪜 沿楼梯走上二楼';
    }
    if (btnLights) {
      btnLights.textContent = candleDinnerMode ? '🕯️ 烛火晚宴模式' : '🌤️ 英伦阴雨微光';
    }
  }

  function open(opts = {}) {
    const wantPat = Boolean(opts && opts.openPatisserie);
    if (openFlag) {
      if (wantPat) setPatisserieOpen(true);
      return;
    }
    openFlag = true;
    candleDinnerMode = false;
    document.body.classList.add('subworld-active');
    overlay.hidden = false;
    overlay.classList.add('is-open');
    syncBanquetDesserts();
    if (wantPat) {
      setPatisserieOpen(true);
      camPos.copy(VIEW_POSES.patisserie.pos);
      camYaw = VIEW_POSES.patisserie.yaw;
      camPitch = VIEW_POSES.patisserie.pitch;
      onShowToast?.('🍰 已来到一楼皇家甜点台！选择食谱，点击 3 步制作即可把甜点摆上烛光长桌～', 4200);
    } else {
      setPatisserieOpen(false);
      setPreset('hall');
      camPos.copy(VIEW_POSES.hall.pos);
      camYaw = VIEW_POSES.hall.yaw;
      camPitch = VIEW_POSES.hall.pitch;
      onShowToast?.('🏰 欢迎步入两层「英式贵族庄园」！点「🍰 一楼甜点台」用花圃草莓与玫瑰做甜点吧～', 5000);
    }
    resize();
    onPlayChime?.();
  }

  function close() {
    if (!openFlag) return;
    openFlag = false;
    stairWalking = false;
    draggingLook = false;
    keysHeld.clear();
    overlay.classList.remove('is-open');
    overlay.hidden = true;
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
      if (envTex) {
        mnScene.environment = envTex;
        if ('environmentIntensity' in mnScene) mnScene.environmentIntensity = 0.85;
      }
      envReady = true;
    }
    const stepDt = Math.min(dt || 0.016, 0.05);

    // 1. Roaring Hearth Fire Flicker
    if (fireBoostTimer > 0) fireBoostTimer = Math.max(0, fireBoostTimer - stepDt);
    const boost = fireBoostTimer > 0 ? 1.45 : 1.0;
    fireFlames.forEach((fl, idx) => {
      const wave = Math.sin(elapsed * (9 + idx * 1.3) + idx);
      fl.scale.set(1 + wave * 0.14, (1 + wave * 0.28) * boost, 1);
    });
    const baseHearth = candleDinnerMode ? 5.6 : 4.2;
    groundHearthLight.intensity = baseHearth * boost + Math.sin(elapsed * 11) * 0.45;
    upperStudyLight.intensity = (candleDinnerMode ? 3.4 : 2.6) + Math.cos(elapsed * 9) * 0.25;
    mistWindowLight.intensity = THREE.MathUtils.lerp(mistWindowLight.intensity, candleDinnerMode ? 0.14 : 1.10, Math.min(1, stepDt * 4));
    hemiLight.intensity = THREE.MathUtils.lerp(hemiLight.intensity, candleDinnerMode ? 0.28 : 0.70, Math.min(1, stepDt * 4));

    // 2. Smooth Guided Staircase Walk Animation (Floor 1 <-> Floor 2)
    if (stairWalking) {
      stairT = THREE.MathUtils.clamp(stairT + stairDir * stepDt * 0.32, 0, 1);
      const pt = STAIR_PATH.getPoint(stairT);
      const ahead = STAIR_PATH.getPoint(THREE.MathUtils.clamp(stairT + stairDir * 0.06, 0, 1));
      const stepBob = Math.abs(Math.sin(stairT * Math.PI * 18)) * 0.045;
      tgtPos.set(pt.x, pt.y + stepBob, pt.z);
      const moveDx = ahead.x - pt.x;
      const moveDz = ahead.z - pt.z;
      if (Math.hypot(moveDx, moveDz) > 0.001) {
        tgtYaw = Math.atan2(-moveDx, -moveDz);
        tgtPitch = stairDir > 0 ? 0.12 : -0.16;
      }

      if ((stairDir > 0 && stairT >= 1) || (stairDir < 0 && stairT <= 0)) {
        stairWalking = false;
        curFloor = stairDir > 0 ? 2 : 1;
        tgtPitch = -0.04;
        updateUiButtons();
        onPlayChime?.();
        onShowToast?.(curFloor === 2 ? '👑 已沿楼梯走上二楼！可在廊台俯瞰大厅吊灯与壁炉，或转向左看红丝绒四柱床～' : '🔥 已回到一楼壁炉会客厅～', 4200);
      }
    } else if (keysHeld.size > 0 && activeView !== 'overview') {
      // Optional manual WASD walking inside current floor!
      const fwdX = -Math.sin(camYaw);
      const fwdZ = -Math.cos(camYaw);
      const rgtX = Math.cos(camYaw);
      const rgtZ = -Math.sin(camYaw);
      let mx = 0;
      let mz = 0;
      if (keysHeld.has('KeyW') || keysHeld.has('ArrowUp')) { mx += fwdX; mz += fwdZ; }
      if (keysHeld.has('KeyS') || keysHeld.has('ArrowDown')) { mx -= fwdX; mz -= fwdZ; }
      if (keysHeld.has('KeyD') || keysHeld.has('ArrowRight')) { mx += rgtX; mz += rgtZ; }
      if (keysHeld.has('KeyA') || keysHeld.has('ArrowLeft')) { mx -= rgtX; mz -= rgtZ; }
      const len = Math.hypot(mx, mz);
      if (len > 0) {
        tgtPos.x = THREE.MathUtils.clamp(tgtPos.x + (mx / len) * stepDt * 3.2, -7.2, 6.8);
        tgtPos.z = THREE.MathUtils.clamp(tgtPos.z + (mz / len) * stepDt * 3.2, -6.2, 6.2);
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
  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => setPreset(btn.dataset.mnView));
  });
  btnWalkStairs?.addEventListener('click', startStairWalk);
  btnPatisserie?.addEventListener('click', () => setPatisserieOpen(!patisserieOpen));
  btnDessertClose?.addEventListener('click', () => setPatisserieOpen(false));
  btnDsClear?.addEventListener('click', () => {
    clearManorDesserts();
    syncBanquetDesserts();
    renderDessertPanel();
    onShowToast?.('🧹 已收拾长桌上的甜点，准备迎接下一批新品～', 2200);
  });
  btnDsGarden?.addEventListener('click', () => {
    close();
    onGoToGarden?.();
  });
  btnDsCraftStep?.addEventListener('click', () => {
    const rec = MANOR_DESSERT_RECIPES.find((r) => r.key === activeRecipeKey);
    if (!rec) return;
    onPlayChime?.();
    craftStepIdx++;
    if (craftStepIdx >= 3) {
      const res = spendForDessert(rec.key);
      if (!res.ok) {
        onShowToast?.(res.reason, 3200);
        craftStepIdx = 0;
        renderDessertPanel();
        return;
      }
      activeRecipeKey = null;
      craftStepIdx = 0;
      syncBanquetDesserts();
      renderDessertPanel();
      onShowToast?.(`🎉 完成啦！${rec.emoji} ${rec.name} 已精致摆上庄园一楼烛光长桌！`, 3800);
    } else {
      renderDessertPanel();
    }
  });
  btnLights?.addEventListener('click', () => {
    candleDinnerMode = !candleDinnerMode;
    updateUiButtons();
  });
  btnClose?.addEventListener('click', close);

  function onPointerDown(e) {
    if (!openFlag || e.target.closest('button, .mn-top-bar, .mn-hint-pill')) return;
    draggingLook = true;
    ptrDownPos = { x: e.clientX, y: e.clientY };
    lastPtr = { x: e.clientX, y: e.clientY };
  }
  function onPointerMove(e) {
    if (!openFlag || !draggingLook) return;
    const dx = e.clientX - lastPtr.x;
    const dy = e.clientY - lastPtr.y;
    lastPtr = { x: e.clientX, y: e.clientY };
    tgtYaw -= dx * 0.0045;
    tgtPitch = THREE.MathUtils.clamp(tgtPitch - dy * 0.004, -0.75, 0.72);
  }
  function onPointerUp(e) {
    if (!openFlag) return;
    draggingLook = false;
    if (e.target.closest('button, .mn-top-bar, .mn-hint-pill')) return;
    if (Math.hypot(e.clientX - ptrDownPos.x, e.clientY - ptrDownPos.y) > 8) return;

    const ndc = clientToNdc
      ? clientToNdc(e.clientX, e.clientY)
      : { x: (e.clientX / window.innerWidth) * 2 - 1, y: -(e.clientY / window.innerHeight) * 2 + 1 };
    pointerNdc.set(ndc.x, ndc.y);
    raycaster.setFromCamera(pointerNdc, mnCamera);
    const hits = raycaster.intersectObjects([fireplaceGroup, upperHearth, canopyBed, banquetGroup], true);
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
  function onKeyDown(e) {
    if (!openFlag) return;
    if (e.key === 'Escape') {
      close();
      return;
    }
    keysHeld.add(e.code);
  }
  function onKeyUp(e) {
    keysHeld.delete(e.code);
  }

  overlay.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  return {
    open,
    close,
    isOpen: () => openFlag,
    resize,
    render,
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
