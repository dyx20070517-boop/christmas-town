import * as THREE from 'three';
import { tagEditable, tagInteractive } from './helpers.js?v=202612071825';
import {
  createArchPBRMaterial,
  createRealFlowerCluster,
  createRoundedBoxGeo
} from './proModelingKit.js?v=202612202100';
import {
  loadManorGardenState,
  saveManorGardenState
} from '../manorGardenState.js?v=202612210330';

/**
 * Grand French Baroque Château & Classical 3-Tier Fountain Manor (`巴洛克皇家喷泉庄园`)
 *  - Tactile 512x512 PBR materials (`fluted_marble`, `ashlar_stone`, `cobblestone`, `slate_shingle`, `standing_seam_zinc`)
 *  - Sculpted 3D architectural depth: recessed arched French windows with sills, lintel pediments & gold muntins,
 *    corner stone quoins, mansard dormer windows, turned LatheGeometry stone balusters (`InstancedMesh`)
 *  - Genuine classical 3-tier carved stone fountain with sculpted LatheGeometry basin & scalloped bowls,
 *    animated GLSL rippling turquoise pool, 12 parabolic rim water arcs, cascading tier curtains,
 *    and 220 gravity-driven ballistic droplet & mist particles!
 */

function createMarbleWindowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 384);
  g.addColorStop(0.0, '#fff7dc');
  g.addColorStop(0.50, '#ffd888');
  g.addColorStop(1.0, '#eeaa48');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 384);

  // Subtle warm interior drapery shadow gradients for depth
  const dLeft = ctx.createLinearGradient(0, 0, 62, 0);
  dLeft.addColorStop(0, 'rgba(130,68,26,0.42)');
  dLeft.addColorStop(1, 'rgba(130,68,26,0)');
  ctx.fillStyle = dLeft;
  ctx.fillRect(0, 0, 62, 384);
  const dRight = ctx.createLinearGradient(194, 0, 256, 0);
  dRight.addColorStop(0, 'rgba(130,68,26,0)');
  dRight.addColorStop(1, 'rgba(130,68,26,0.42)');
  ctx.fillStyle = dRight;
  ctx.fillRect(194, 0, 62, 384);

  ctx.strokeStyle = '#c89a3b';
  ctx.lineWidth = 7;
  ctx.strokeRect(8, 8, 240, 368);
  ctx.beginPath();
  ctx.moveTo(128, 8);
  ctx.lineTo(128, 376);
  for (let y = 96; y < 370; y += 92) {
    ctx.moveTo(8, y);
    ctx.lineTo(248, y);
  }
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createBaroqueManor(haloTexture) {
  const group = new THREE.Group();

  // Tactile Matched 512x512 Architectural PBR Materials
  const marbleMat = createArchPBRMaterial('fluted_marble', {
    color: 0xf4efe6,
    repeat: [2, 1.5],
    bumpScale: 0.045,
    roughness: 0.56
  });
  const trimStoneMat = createArchPBRMaterial('ashlar_stone', {
    color: 0xe2dace,
    repeat: [2.2, 1.6],
    bumpScale: 0.06,
    roughness: 0.68
  });
  const forecourtMat = createArchPBRMaterial('cobblestone', {
    color: 0xd8d0c4,
    repeat: [5, 4.5],
    bumpScale: 0.075,
    roughness: 0.80
  });
  const slateMansardMat = createArchPBRMaterial('slate_shingle', {
    color: 0x4b6180,
    repeat: [3.2, 1.8],
    bumpScale: 0.065,
    roughness: 0.54,
    metalness: 0.14
  });
  const zincRidgeMat = createArchPBRMaterial('standing_seam_zinc', {
    color: 0x566982,
    repeat: [2, 1],
    bumpScale: 0.04,
    roughness: 0.42,
    metalness: 0.58
  });
  const wetBasinMat = createArchPBRMaterial('ashlar_stone', {
    color: 0x3b4f54,
    repeat: [3, 1],
    bumpScale: 0.05,
    roughness: 0.24,
    metalness: 0.18
  });
  const skylightGlassMat = new THREE.MeshStandardMaterial({
    color: 0xdcf4ff,
    emissive: 0x8cd4f5,
    emissiveIntensity: 0.72,
    roughness: 0.14,
    metalness: 0.26
  });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xe8bf5b,
    emissive: 0x8f6916,
    emissiveIntensity: 0.26,
    roughness: 0.24,
    metalness: 0.88
  });
  const bronzeMat = new THREE.MeshStandardMaterial({
    color: 0x6e5430,
    roughness: 0.34,
    metalness: 0.82
  });
  const winTex = createMarbleWindowTexture();
  const warmWinMat = new THREE.MeshStandardMaterial({
    map: winTex,
    emissive: 0xffc864,
    emissiveMap: winTex,
    emissiveIntensity: 1.52,
    roughness: 0.22
  });
  const hedgeDarkMat = new THREE.MeshStandardMaterial({ color: 0x24522e, roughness: 0.86 });
  const hedgeLightMat = new THREE.MeshStandardMaterial({ color: 0x357041, roughness: 0.84 });
  const soilMat = new THREE.MeshStandardMaterial({ color: 0x523422, roughness: 0.94 });
  const berryRedMat = new THREE.MeshStandardMaterial({ color: 0xd91c34, emissive: 0x3e050c, emissiveIntensity: 0.28, roughness: 0.28 });
  const whitePetalMat = new THREE.MeshStandardMaterial({ color: 0xfff8f2, roughness: 0.62 });
  const budRoseMat = new THREE.MeshStandardMaterial({ color: 0xe64a6c, roughness: 0.45 });
  const harvestGlowMat = new THREE.MeshBasicMaterial({ color: 0xffe484, transparent: true, opacity: 0.88 });
  const gardenPlots = [];
  let gardenState = loadManorGardenState();

  function buildPlotStageVisual(side, stage) {
    const g = new THREE.Group();
    if (stage === 0) {
      // Empty tilled soil with subtle golden planting stake
      const mound = new THREE.Mesh(createRoundedBoxGeo(1.05, 0.08, 1.24, 0.03, 1), soilMat);
      mound.position.y = 0.02;
      const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 0.30, 6), goldTrimMat);
      stake.position.set(0, 0.14, 0);
      g.add(mound, stake);
      return { g, sparkle: null };
    }
    const coords = [[-0.32, -0.36], [0.32, -0.36], [-0.32, 0.36], [0.32, 0.36]];
    if (stage === 1) {
      // Fresh green seedling sprouts
      coords.forEach(([sx, sz]) => {
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.028, 0.18, 6), hedgeLightMat);
        stem.position.set(sx, 0.10, sz);
        const leaf1 = new THREE.Mesh(new THREE.SphereGeometry(0.09, 6, 5), hedgeLightMat);
        leaf1.scale.set(1.4, 0.35, 0.8);
        leaf1.position.set(sx + 0.08, 0.18, sz);
        const leaf2 = leaf1.clone();
        leaf2.position.set(sx - 0.08, 0.18, sz);
        g.add(stem, leaf1, leaf2);
      });
      return { g, sparkle: null };
    }
    if (stage === 2) {
      // Budding foliage + white strawberry blossoms / tight rosebuds
      coords.forEach(([sx, sz]) => {
        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 1), hedgeDarkMat);
        bush.scale.set(1.05, 0.72, 1.05);
        bush.position.set(sx, 0.15, sz);
        const bud = new THREE.Mesh(new THREE.SphereGeometry(side === 'strawberry' ? 0.065 : 0.08, 8, 6), side === 'strawberry' ? whitePetalMat : budRoseMat);
        bud.position.set(sx, 0.31, sz);
        g.add(bush, bud);
      });
      return { g, sparkle: null };
    }
    // Stage 3: Ripe Harvestable! Plump 3D ruby strawberries OR lush crimson Versailles roses + sparkle!
    if (side === 'strawberry') {
      coords.forEach(([sx, sz], bi) => {
        const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 1), hedgeDarkMat);
        bush.scale.set(1.12, 0.75, 1.12);
        bush.position.set(sx, 0.18, sz);
        g.add(bush);
        // 3 glossy hanging 3D ruby strawberries per bush!
        for (let k = 0; k < 3; k++) {
          const ang = (k / 3) * Math.PI * 2 + bi * 0.7;
          const bx = sx + Math.cos(ang) * 0.19;
          const bz = sz + Math.sin(ang) * 0.19;
          const berry = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.18, 9), berryRedMat);
          berry.rotation.x = Math.PI;
          berry.position.set(bx, 0.24, bz);
          const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.04, 0.04, 6), hedgeLightMat);
          cap.position.set(bx, 0.33, bz);
          g.add(berry, cap);
        }
      });
    } else {
      const roseSpray = createRealFlowerCluster({
        petalColor: 0xd92646,
        leafColor: 0x2e6438,
        blossoms: 10,
        spread: 0.62,
        scale: 1.02
      });
      roseSpray.position.y = 0.06;
      const roseBlush = createRealFlowerCluster({
        petalColor: 0xf6a4b8,
        leafColor: 0x357041,
        blossoms: 6,
        spread: 0.45,
        scale: 0.90
      });
      roseBlush.position.y = 0.14;
      g.add(roseSpray, roseBlush);
    }
    const sparkle = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), harvestGlowMat);
    sparkle.position.y = 0.68;
    g.add(sparkle);
    return { g, sparkle };
  }

  function renderSinglePlot(pObj) {
    const stage = gardenState.plots[pObj.side][pObj.plotIdx];
    while (pObj.visualHolder.children.length > 0) pObj.visualHolder.remove(pObj.visualHolder.children[0]);
    const built = buildPlotStageVisual(pObj.side, stage);
    pObj.visualHolder.add(built.g);
    pObj.sparkle = built.sparkle;
    const cropLabel = pObj.side === 'strawberry' ? '🍓 草莓园' : '🌹 玫瑰园';
    const actHint = ['点此播种', '点此浇水', '催熟中/点此开花', '✨ 已成熟！点击采摘'][stage];
    tagInteractive(pObj.plotHolder, {
      type: 'manorGardenPlot',
      side: pObj.side,
      plotIdx: pObj.plotIdx,
      label: `${cropLabel} #${pObj.plotIdx + 1}（${actHint}）`
    });
  }

  // Reusable sculpted turned stone baluster LatheGeometry
  const balusterPts = [
    new THREE.Vector2(0.08, 0.0),
    new THREE.Vector2(0.075, 0.08),
    new THREE.Vector2(0.045, 0.16),
    new THREE.Vector2(0.088, 0.32),
    new THREE.Vector2(0.072, 0.44),
    new THREE.Vector2(0.042, 0.56),
    new THREE.Vector2(0.076, 0.64),
    new THREE.Vector2(0.082, 0.70)
  ];
  const balusterGeo = new THREE.LatheGeometry(balusterPts, 10);

  // Helper: Recessed 3D Baroque Window with projecting stone sill, side pilasters, cornice lintel & gold muntins
  function addBaroqueWindow(parent, w, h, x, y, z, rotY = 0) {
    const wg = new THREE.Group();
    wg.position.set(x, y, z);
    wg.rotation.y = rotY;

    const glass = new THREE.Mesh(new THREE.PlaneGeometry(w, h), warmWinMat);
    glass.position.z = 0.02;
    wg.add(glass);

    // Outer recessed stone surround jambs
    [-1, 1].forEach((side) => {
      const jamb = new THREE.Mesh(createRoundedBoxGeo(0.14, h + 0.16, 0.12, 0.02, 1), trimStoneMat);
      jamb.position.set(side * (w * 0.5 + 0.06), 0, 0.05);
      wg.add(jamb);
    });
    // Projecting stone sill + corbel brackets
    const sill = new THREE.Mesh(createRoundedBoxGeo(w + 0.38, 0.12, 0.24, 0.02, 1), trimStoneMat);
    sill.position.set(0, -h * 0.5 - 0.06, 0.09);
    // Carved top cornice lintel + gilded keystone
    const lintel = new THREE.Mesh(createRoundedBoxGeo(w + 0.42, 0.16, 0.26, 0.02, 1), trimStoneMat);
    lintel.position.set(0, h * 0.5 + 0.10, 0.10);
    const keystone = new THREE.Mesh(createRoundedBoxGeo(0.22, 0.24, 0.14, 0.02, 1), goldTrimMat);
    keystone.position.set(0, h * 0.5 + 0.14, 0.14);
    wg.add(sill, lintel, keystone);

    // 3D Gilded Muntin Cross Bars
    const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.05, h, 0.04), goldTrimMat);
    vBar.position.z = 0.04;
    const hBar = new THREE.Mesh(new THREE.BoxGeometry(w, 0.045, 0.04), goldTrimMat);
    hBar.position.set(0, h * 0.12, 0.04);
    wg.add(vBar, hBar);

    parent.add(wg);
  }

  // Helper: Multi-tiered sculpted Italian Cypress (never a bare single cone!)
  function createSculptedCypress(height = 3.2) {
    const cg = new THREE.Group();
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 0.55, 8), bronzeMat);
    trunk.position.y = 0.28;
    cg.add(trunk);
    const layers = 6;
    for (let i = 0; i < layers; i++) {
      const t = i / (layers - 1);
      const rad = (0.48 - Math.abs(t - 0.35) * 0.46) * (height / 3.2);
      const puff = new THREE.Mesh(
        new THREE.DodecahedronGeometry(Math.max(0.14, rad), 1),
        i % 2 === 0 ? hedgeDarkMat : hedgeLightMat
      );
      puff.scale.set(0.95, 1.45, 0.95);
      puff.position.set(
        Math.sin(i * 2.1) * 0.06,
        0.72 + t * (height - 0.95),
        Math.cos(i * 1.7) * 0.06
      );
      cg.add(puff);
    }
    return cg;
  }

  // =========================================================================
  // 1. GRAND COBBLE-STONE FORECOURT TERRACE & TURNED BALUSTRADES
  // =========================================================================
  const lowerCourtyard = new THREE.Mesh(createRoundedBoxGeo(17.2, 0.48, 16.6, 0.10, 1), forecourtMat);
  lowerCourtyard.position.set(0, 0.22, 1.2);
  lowerCourtyard.receiveShadow = true;
  group.add(lowerCourtyard);

  const upperTerrace = new THREE.Mesh(createRoundedBoxGeo(15.0, 0.74, 8.8, 0.08, 1), marbleMat);
  upperTerrace.position.set(0, 0.79, -2.2);
  upperTerrace.receiveShadow = true;
  group.add(upperTerrace);

  // Molded cornice edge along upper terrace
  const terraceLip = new THREE.Mesh(createRoundedBoxGeo(15.2, 0.12, 9.0, 0.02, 1), trimStoneMat);
  terraceLip.position.set(0, 1.12, -2.2);
  group.add(terraceLip);

  // Sweeping grand marble stairs up to the upper palace courtyard (`z = 2.4`)
  for (let s = 0; s < 4; s++) {
    const step = new THREE.Mesh(createRoundedBoxGeo(5.6, 0.18, 0.68, 0.03, 1), trimStoneMat);
    step.position.set(0, 0.48 + s * 0.16, 3.05 - s * 0.44);
    group.add(step);
  }
  [-2.95, 2.95].forEach((cx) => {
    const cheek = new THREE.Mesh(createRoundedBoxGeo(0.36, 0.78, 2.2, 0.04, 1), marbleMat);
    cheek.position.set(cx, 0.72, 2.42);
    const urnPed = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.34, 10), goldTrimMat);
    urnPed.position.set(cx, 1.26, 3.35);
    group.add(cheek, urnPed);
  });

  // Real Turned Stone Balusters along Forecourt Parapets (`InstancedMesh`)
  const balMatrices = [];
  const tmpM = new THREE.Matrix4();
  [-8.2, 8.2].forEach((bx) => {
    const plinth = new THREE.Mesh(createRoundedBoxGeo(0.36, 0.22, 14.6, 0.03, 1), trimStoneMat);
    plinth.position.set(bx, 0.56, 1.2);
    const topRail = new THREE.Mesh(createRoundedBoxGeo(0.38, 0.12, 14.6, 0.02, 1), marbleMat);
    topRail.position.set(bx, 1.38, 1.2);
    const goldEdge = new THREE.Mesh(createRoundedBoxGeo(0.40, 0.05, 14.6, 0.01, 1), goldTrimMat);
    goldEdge.position.set(bx, 1.45, 1.2);
    group.add(plinth, topRail, goldEdge);

    for (let bz = -5.6; bz <= 8.0; bz += 0.56) {
      tmpM.makeTranslation(bx, 0.66, bz);
      balMatrices.push(tmpM.clone());
    }
    // Corner stone piers with gilded finial urns
    [-6.0, 1.2, 8.4].forEach((pz) => {
      const pier = new THREE.Mesh(createRoundedBoxGeo(0.56, 1.04, 0.56, 0.03, 1), marbleMat);
      pier.position.set(bx, 0.96, pz);
      const cap = new THREE.Mesh(createRoundedBoxGeo(0.66, 0.12, 0.66, 0.02, 1), trimStoneMat);
      cap.position.set(bx, 1.52, pz);
      const urn = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), goldTrimMat);
      urn.scale.y = 1.35;
      urn.position.set(bx, 1.76, pz);
      group.add(pier, cap, urn);
    });
  });

  // Balusters across front edge of upper courtyard balcony flanking stairs
  [-5.2, -4.6, -4.0, -3.4, 3.4, 4.0, 4.6, 5.2].forEach((bx) => {
    tmpM.makeTranslation(bx, 1.18, 2.05);
    balMatrices.push(tmpM.clone());
  });
  [-4.3, 4.3].forEach((bx) => {
    const rail = new THREE.Mesh(createRoundedBoxGeo(2.6, 0.10, 0.28, 0.02, 1), trimStoneMat);
    rail.position.set(bx, 1.90, 2.05);
    group.add(rail);
  });

  const balInst = new THREE.InstancedMesh(balusterGeo, marbleMat, balMatrices.length);
  balMatrices.forEach((m, idx) => balInst.setMatrixAt(idx, m));
  balInst.instanceMatrix.needsUpdate = true;
  group.add(balInst);

  // Symmetrical Left & Right Ornate Versailles Broderie Parterre Gardens flanking the Fountain
  const gardenBulbMat = new THREE.MeshStandardMaterial({
    color: 0xfff3c8,
    emissive: 0xffcf6a,
    emissiveIntensity: 1.55,
    roughness: 0.25
  });
  const crushedStoneMat = createArchPBRMaterial('ashlar_stone', {
    color: 0xe6dfd3,
    repeat: [3, 3],
    bumpScale: 0.03,
    roughness: 0.88
  });

  function createTopiaryUrn(scale = 1.0) {
    const ug = new THREE.Group();
    const ped = new THREE.Mesh(createRoundedBoxGeo(0.42, 0.34, 0.42, 0.03, 1), trimStoneMat);
    ped.position.y = 0.17;
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.14, 0.34, 14), marbleMat);
    bowl.position.y = 0.48;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.045, 8, 16), goldTrimMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.64;
    const flowers = createRealFlowerCluster({
      petalColor: 0xd9324c,
      leafColor: 0x2f6338,
      blossoms: 9,
      spread: 0.24,
      scale: 0.82
    });
    flowers.position.y = 0.64;
    ug.add(ped, bowl, rim, flowers);
    ug.scale.setScalar(scale);
    return ug;
  }

  [-5.1, 5.1].forEach((gx, sideIdx) => {
    // Carved raised coping border + pale crushed-stone courtyard bed
    const border = new THREE.Mesh(createRoundedBoxGeo(4.95, 0.22, 5.55, 0.05, 1), trimStoneMat);
    border.position.set(gx, 0.48, 5.4);
    const gravel = new THREE.Mesh(createRoundedBoxGeo(4.42, 0.14, 5.02, 0.03, 1), crushedStoneMat);
    gravel.position.set(gx, 0.56, 5.4);
    group.add(border, gravel);

    // 4 Corner stone pedestals topped with gilded garden urns / warm lanterns
    [[-2.25, -2.55], [2.25, -2.55], [-2.25, 2.55], [2.25, 2.55]].forEach(([dx, dz]) => {
      const pBase = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.56, 0.46, 0.03, 1), marbleMat);
      pBase.position.set(gx + dx, 0.72, 5.4 + dz);
      const pCap = new THREE.Mesh(createRoundedBoxGeo(0.54, 0.08, 0.54, 0.02, 1), goldTrimMat);
      pCap.position.set(gx + dx, 1.02, 5.4 + dz);
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), gardenBulbMat);
      orb.position.set(gx + dx, 1.18, 5.4 + dz);
      group.add(pBase, pCap, orb);
    });

    // Interactive 4-Plot Farming Quadrants (Left = 🍓 皇家草莓园, Right = 🌹 皇家玫瑰园)
    const sideKey = sideIdx === 0 ? 'strawberry' : 'rose';
    [[-1.08, -1.25], [1.08, -1.25], [-1.08, 1.25], [1.08, 1.25]].forEach(([qx, qz], qi) => {
      const hedgePad = new THREE.Mesh(createRoundedBoxGeo(1.62, 0.24, 1.88, 0.08, 1), hedgeDarkMat);
      hedgePad.position.set(gx + qx, 0.68, 5.4 + qz);
      const soilBed = new THREE.Mesh(createRoundedBoxGeo(1.36, 0.26, 1.58, 0.06, 1), soilMat);
      soilBed.position.set(gx + qx, 0.72, 5.4 + qz);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), gardenBulbMat);
      bulb.position.set(gx + qx * 1.45, 0.86, 5.4 + qz * 1.42);
      group.add(hedgePad, soilBed, bulb);

      const plotHolder = new THREE.Group();
      plotHolder.position.set(gx + qx, 0.86, 5.4 + qz);
      // Generous clickable pad so raycasting clicks on empty soil OR ripe fruit effortlessly!
      const hitPad = new THREE.Mesh(
        new THREE.BoxGeometry(1.52, 0.65, 1.78),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitPad.position.y = 0.26;
      plotHolder.add(hitPad);
      const visualHolder = new THREE.Group();
      plotHolder.add(visualHolder);
      group.add(plotHolder);
      gardenPlots.push({
        side: sideKey,
        plotIdx: qi,
        plotHolder,
        visualHolder,
        sparkle: null,
        waterTimer: 0
      });
    });

    // Central Octagonal Stone-Rimmed Floral Medallion + Sculpted Focal Stone Urn!
    const medRing = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.98, 0.22, 8), marbleMat);
    medRing.position.set(gx, 0.68, 5.4);
    const medGold = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.045, 6, 8), goldTrimMat);
    medGold.rotation.x = Math.PI / 2;
    medGold.position.set(gx, 0.79, 5.4);
    const urnCenter = createTopiaryUrn(1.08);
    urnCenter.position.set(gx, 0.76, 5.4);
    group.add(medRing, medGold, urnCenter);

    // Clipped topiary spheres & layered Italian cypresses at outer corners
    const outerSide = sideIdx === 0 ? -2.25 : 2.25;
    const cypress1 = createSculptedCypress(3.45);
    cypress1.position.set(gx + outerSide, 0.45, 7.35);
    const cypress2 = createSculptedCypress(2.75);
    cypress2.position.set(gx + outerSide, 0.45, 3.6);
    const topiaryOrb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.42, 1), hedgeLightMat);
    topiaryOrb.position.set(gx + (sideIdx === 0 ? 1.85 : -1.85), 1.02, 7.6);
    const topPot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.20, 0.36, 12), trimStoneMat);
    topPot.position.set(gx + (sideIdx === 0 ? 1.85 : -1.85), 0.64, 7.6);
    group.add(cypress1, cypress2, topPot, topiaryOrb);
  });

  // =========================================================================
  // 2. REAL CLASSICAL 3-TIER SCULPTED STONE & ANIMATED WATER FOUNTAIN
  // =========================================================================
  const fountainGroup = new THREE.Group();
  fountainGroup.position.set(0, 0.46, 5.55);

  // Stepped circular stone plinth base
  const plinth1 = new THREE.Mesh(new THREE.CylinderGeometry(2.96, 3.12, 0.16, 36), trimStoneMat);
  plinth1.position.y = 0.08;
  const plinth2 = new THREE.Mesh(new THREE.CylinderGeometry(2.66, 2.78, 0.16, 36), marbleMat);
  plinth2.position.y = 0.24;
  fountainGroup.add(plinth1, plinth2);

  // Sculpted LatheGeometry outer basin wall with overhanging molded coping lip & wet inner wall
  const basinProfile = [
    new THREE.Vector2(0.0, 0.30),
    new THREE.Vector2(2.22, 0.30),
    new THREE.Vector2(2.26, 0.72),
    new THREE.Vector2(2.14, 0.78),
    new THREE.Vector2(2.14, 0.86),
    new THREE.Vector2(2.58, 0.86),
    new THREE.Vector2(2.64, 0.76),
    new THREE.Vector2(2.48, 0.66),
    new THREE.Vector2(2.44, 0.42),
    new THREE.Vector2(2.54, 0.30)
  ];
  const basinGeo = new THREE.LatheGeometry(basinProfile, 40);
  const basinMesh = new THREE.Mesh(basinGeo, marbleMat);
  basinMesh.castShadow = true;
  basinMesh.receiveShadow = true;
  fountainGroup.add(basinMesh);

  // Dark wet inner basin lining floor
  const innerFloor = new THREE.Mesh(new THREE.CylinderGeometry(2.24, 2.24, 0.06, 36), wetBasinMat);
  innerFloor.position.y = 0.33;
  fountainGroup.add(innerFloor);

  // Sculpted Classical 3-Tier Center Pedestal & Scalloped Bowls (`LatheGeometry`)
  const tierProfile = [
    new THREE.Vector2(0.0, 0.30),
    new THREE.Vector2(0.74, 0.30),
    new THREE.Vector2(0.68, 0.48),
    new THREE.Vector2(0.44, 0.62),
    new THREE.Vector2(0.50, 0.84),
    new THREE.Vector2(0.38, 1.00),
    new THREE.Vector2(0.72, 1.12),
    new THREE.Vector2(1.24, 1.32),
    new THREE.Vector2(1.30, 1.44),
    new THREE.Vector2(1.16, 1.48),
    new THREE.Vector2(0.96, 1.34),
    new THREE.Vector2(0.32, 1.24),
    new THREE.Vector2(0.28, 1.62),
    new THREE.Vector2(0.40, 1.82),
    new THREE.Vector2(0.26, 2.00),
    new THREE.Vector2(0.56, 2.12),
    new THREE.Vector2(0.74, 2.26),
    new THREE.Vector2(0.66, 2.34),
    new THREE.Vector2(0.22, 2.22),
    new THREE.Vector2(0.18, 2.66),
    new THREE.Vector2(0.04, 2.74)
  ];
  const centerColumn = new THREE.Mesh(new THREE.LatheGeometry(tierProfile, 32), marbleMat);
  centerColumn.castShadow = true;
  fountainGroup.add(centerColumn);

  // Gilded Bronze Pine-Cone Finial Nozzle crowning the 3rd tier
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 12), bronzeMat);
  finial.scale.y = 1.45;
  finial.position.y = 2.86;
  const finialRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 8, 18), goldTrimMat);
  finialRing.rotation.x = Math.PI / 2;
  finialRing.position.y = 2.68;
  fountainGroup.add(finial, finialRing);

  // Animated Rippling Turquoise Water Pool (`ShaderMaterial` — NO standalone // lines in GLSL!)
  const poolUniforms = {
    uTime: { value: 0 }
  };
  const poolShaderMat = new THREE.ShaderMaterial({
    uniforms: poolUniforms,
    transparent: true,
    vertexShader: `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vec2 p = vUv * 2.0 - 1.0;
        float r = length(p);
        float ang = atan(p.y, p.x);

        float w1 = sin(r * 28.0 - uTime * 5.2);
        float w2 = sin(r * 44.0 - uTime * 7.1 + sin(ang * 6.0) * 1.4);
        float ringImpact = sin((r - 0.56) * 52.0 - uTime * 6.4) * exp(-abs(r - 0.56) * 9.5);
        float ripple = (w1 * 0.35 + w2 * 0.25 + ringImpact * 0.9) * 0.5 + 0.5;

        vec3 deepCol = vec3(0.06, 0.38, 0.48);
        vec3 shallowCol = vec3(0.24, 0.72, 0.80);
        vec3 foamCol = vec3(0.88, 0.98, 1.0);
        vec3 col = mix(deepCol, shallowCol, smoothstep(0.0, 0.96, r));
        col += foamCol * smoothstep(0.68, 0.98, ripple) * 0.42;

        vec3 V = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(0.0, V.y), 2.5);
        col = mix(col, vec3(0.95, 0.92, 0.84), fresnel * 0.35);

        float alpha = 0.86;
        gl_FragColor = vec4(col, alpha);
      }
    `
  });
  const poolDisc = new THREE.Mesh(new THREE.CircleGeometry(2.22, 40), poolShaderMat);
  poolDisc.rotation.x = -Math.PI / 2;
  poolDisc.position.y = 0.70;
  fountainGroup.add(poolDisc);

  // Subtle shimmering water rings inside the middle & upper scalloped bowls
  const bowlWaterMat = new THREE.MeshStandardMaterial({
    color: 0x3da8bc,
    emissive: 0x1a6878,
    emissiveIntensity: 0.45,
    roughness: 0.12,
    metalness: 0.24
  });
  const midPool = new THREE.Mesh(new THREE.CircleGeometry(1.12, 28), bowlWaterMat);
  midPool.rotation.x = -Math.PI / 2;
  midPool.position.y = 1.40;
  const topPool = new THREE.Mesh(new THREE.CircleGeometry(0.60, 24), bowlWaterMat);
  topPool.rotation.x = -Math.PI / 2;
  topPool.position.y = 2.28;
  fountainGroup.add(midPool, topPool);

  // Real Parabolic Water Arcs & Cascading Tier Curtains!
  const waterArcMat = new THREE.MeshStandardMaterial({
    color: 0xebfcff,
    emissive: 0xa4ecff,
    emissiveIntensity: 0.88,
    transparent: true,
    opacity: 0.72,
    roughness: 0.08
  });

  const animatedArcs = [];
  // 12 outer rim bronze spouts shooting graceful parabolic water arcs inward
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const cosA = Math.cos(a);
    const sinA = Math.sin(a);
    const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.24, 8), bronzeMat);
    spout.position.set(cosA * 2.38, 0.90, sinA * 2.38);
    spout.rotation.z = Math.PI / 2;
    spout.rotation.y = -a;
    fountainGroup.add(spout);

    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(cosA * 2.26, 0.92, sinA * 2.26),
      new THREE.Vector3(cosA * 1.38, 2.02, sinA * 1.38),
      new THREE.Vector3(cosA * 0.65, 1.38, sinA * 0.65)
    );
    const arc = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.042, 6, false), waterArcMat);
    fountainGroup.add(arc);
    animatedArcs.push({ mesh: arc, phase: i * 0.52, baseScale: 1 });
  }

  // 10 middle-tier cascading water ribbons spilling from lower scalloped bowl down to basin
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.15;
    const cosA = Math.cos(a);
    const sinA = Math.sin(a);
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(cosA * 1.24, 1.41, sinA * 1.24),
      new THREE.Vector3(cosA * 1.44, 1.15, sinA * 1.44),
      new THREE.Vector3(cosA * 1.50, 0.68, sinA * 1.50)
    );
    const ribbon = new THREE.Mesh(new THREE.TubeGeometry(curve, 10, 0.055, 6, false), waterArcMat);
    fountainGroup.add(ribbon);
    animatedArcs.push({ mesh: ribbon, phase: i * 0.64, baseScale: 1 });
  }

  // 6 upper-tier arching jets spilling from upper scalloped bowl into lower bowl
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const cosA = Math.cos(a);
    const sinA = Math.sin(a);
    const curve = new THREE.QuadraticBezierCurve3(
      new THREE.Vector3(cosA * 0.68, 2.30, sinA * 0.68),
      new THREE.Vector3(cosA * 0.90, 2.02, sinA * 0.90),
      new THREE.Vector3(cosA * 0.98, 1.38, sinA * 0.98)
    );
    const jet = new THREE.Mesh(new THREE.TubeGeometry(curve, 10, 0.04, 6, false), waterArcMat);
    fountainGroup.add(jet);
    animatedArcs.push({ mesh: jet, phase: i * 1.04, baseScale: 1 });
  }

  // Tall sparkling central crown plume bursting upward from finial
  const crownGeo = new THREE.CylinderGeometry(0.06, 0.14, 1.65, 10);
  const crownPlume = new THREE.Mesh(crownGeo, waterArcMat);
  crownPlume.position.y = 3.72;
  fountainGroup.add(crownPlume);

  // 220 Animated Ballistic Water Droplets & Splash Mist (`THREE.Points`)
  const DROP_COUNT = 220;
  const dropPositions = new Float32Array(DROP_COUNT * 3);
  const dropMeta = [];
  for (let i = 0; i < DROP_COUNT; i++) {
    const kind = i < 120 ? 0 : i < 180 ? 1 : 2; // 0 = crown spray, 1 = mid splash mist, 2 = rim splash mist
    dropMeta.push({
      kind,
      angle: Math.random() * Math.PI * 2,
      speed: kind === 0 ? 0.4 + Math.random() * 0.9 : 0.2 + Math.random() * 0.4,
      vy: kind === 0 ? 2.4 + Math.random() * 1.4 : 0.7 + Math.random() * 0.6,
      phase: Math.random(),
      life: 0.8 + Math.random() * 0.7
    });
  }
  const dropGeo = new THREE.BufferGeometry();
  dropGeo.setAttribute('position', new THREE.BufferAttribute(dropPositions, 3));
  const dropMat = new THREE.PointsMaterial({
    color: 0xeafcff,
    size: 0.14,
    transparent: true,
    opacity: 0.82,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const waterDrops = new THREE.Points(dropGeo, dropMat);
  fountainGroup.add(waterDrops);

  // Warm golden underwater uplight glow sprites
  if (haloTexture) {
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + 0.4;
      const up = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: haloTexture, color: 0xffeba8, transparent: true, opacity: 0.40, depthWrite: false })
      );
      up.scale.set(2.4, 2.4, 1);
      up.position.set(Math.cos(a) * 1.55, 0.78, Math.sin(a) * 1.55);
      fountainGroup.add(up);
    }
  }
  group.add(fountainGroup);

  // =========================================================================
  // 3. WHITE-MARBLE 3-WING BAROQUE PALACE & BLUE-SLATE MANSARD ROOF
  // =========================================================================
  const baseY = 1.16;

  // Recessed Center Corps-de-Logis Wing
  const centerBody = new THREE.Mesh(createRoundedBoxGeo(6.4, 5.2, 5.2, 0.06, 2), marbleMat);
  centerBody.position.set(0, baseY + 2.6, -3.2);
  centerBody.castShadow = true;
  group.add(centerBody);

  // Carved Stringcourse Moldings dividing 1F and 2F
  const midCourse = new THREE.Mesh(createRoundedBoxGeo(6.6, 0.18, 5.4, 0.02, 1), trimStoneMat);
  midCourse.position.set(0, baseY + 2.52, -3.2);
  const topCornice = new THREE.Mesh(createRoundedBoxGeo(6.8, 0.24, 5.6, 0.03, 1), trimStoneMat);
  topCornice.position.set(0, baseY + 5.18, -3.2);
  group.add(midCourse, topCornice);

  // Center Recessed 3D French Windows (ground + upper)
  [-1.7, 0, 1.7].forEach((wx) => {
    addBaroqueWindow(group, 1.12, 1.98, wx, baseY + 1.15, -0.59, 0);
    addBaroqueWindow(group, 1.02, 1.80, wx, baseY + 3.68, -0.59, 0);
  });

  // Gilded Central Balcony over Grand Entrance with turned balusters
  const centerBalcony = new THREE.Mesh(createRoundedBoxGeo(6.0, 0.16, 0.90, 0.03, 1), trimStoneMat);
  centerBalcony.position.set(0, baseY + 2.55, -0.22);
  const centerGoldRail = new THREE.Mesh(createRoundedBoxGeo(6.0, 0.08, 0.10, 0.02, 1), goldTrimMat);
  centerGoldRail.position.set(0, baseY + 3.12, 0.18);
  group.add(centerBalcony, centerGoldRail);
  for (let bx = -2.6; bx <= 2.6; bx += 0.44) {
    const bb = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.52, 8), goldTrimMat);
    bb.position.set(bx, baseY + 2.84, 0.18);
    group.add(bb);
  }

  // Symmetrical Projecting Left & Right Baroque Pavilions (`x = ±4.5`)
  [-4.5, 4.5].forEach((px, pIdx) => {
    const pav = new THREE.Mesh(createRoundedBoxGeo(3.6, 5.6, 6.2, 0.06, 2), marbleMat);
    pav.position.set(px, baseY + 2.8, -2.7);
    pav.castShadow = true;
    group.add(pav);

    // Rusticated corner stone quoins on pavilion corners
    [-1.78, 1.78].forEach((qx) => {
      for (let qy = 0; qy < 7; qy++) {
        const quoin = new THREE.Mesh(createRoundedBoxGeo(0.28, 0.52, 0.28, 0.02, 1), trimStoneMat);
        quoin.position.set(px + qx, baseY + 0.48 + qy * 0.78, 0.40);
        group.add(quoin);
      }
    });

    // Fluted Corinthian Columns framing front facade
    [-1.42, -0.52, 0.52, 1.42].forEach((cx) => {
      const colLower = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 2.4, 14), trimStoneMat);
      colLower.position.set(px + cx, baseY + 1.25, 0.46);
      const colUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 2.4, 14), trimStoneMat);
      colUpper.position.set(px + cx, baseY + 3.9, 0.46);
      const capG = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.36), goldTrimMat);
      capG.position.set(px + cx, baseY + 5.15, 0.46);
      group.add(colLower, colUpper, capG);
    });

    // Recessed 3D Pavilion Windows (Front + Side)
    addBaroqueWindow(group, 1.62, 1.98, px, baseY + 1.25, 0.41, 0);
    addBaroqueWindow(group, 1.62, 1.86, px, baseY + 3.85, 0.41, 0);
    addBaroqueWindow(group, 1.85, 1.82, px + (pIdx === 0 ? -1.81 : 1.81), baseY + 3.85, -2.7, pIdx === 0 ? -Math.PI / 2 : Math.PI / 2);

    // Gilded Ornamental Roof Crest Pediment + Steep Blue-Slate Pavilion Mansard Roof + Zinc Seam Ribs
    const dentilCourse = new THREE.Mesh(createRoundedBoxGeo(3.96, 0.22, 6.56, 0.02, 1), trimStoneMat);
    dentilCourse.position.set(px, baseY + 5.62, -2.7);
    for (let dx = -1.7; dx <= 1.7; dx += 0.34) {
      const dentil = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), marbleMat);
      dentil.position.set(px + dx, baseY + 5.46, 0.56);
      group.add(dentil);
    }
    const pedGold = new THREE.Mesh(new THREE.ConeGeometry(1.42, 1.12, 3), goldTrimMat);
    pedGold.rotation.y = Math.PI;
    pedGold.scale.z = 0.24;
    pedGold.position.set(px, baseY + 6.08, 0.46);
    const roofPav = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.58, 1.78, 4), slateMansardMat);
    roofPav.rotation.y = Math.PI / 4;
    roofPav.scale.set(1.06, 1, 1.72);
    roofPav.position.set(px, baseY + 6.46, -2.7);
    group.add(dentilCourse, pedGold, roofPav);

    // Vertical raised standing-seam zinc ribs down front slope of pavilion mansard
    [-1.1, -0.36, 0.36, 1.1].forEach((rx) => {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.88, 0.09), zincRidgeMat);
      rib.position.set(px + rx, baseY + 6.46, -0.32);
      rib.rotation.x = -0.34;
      group.add(rib);
    });

    // Ornate Lucarne Mansard Dormer Window (arch + cheek pilasters + gold finial!)
    const dormer = new THREE.Mesh(createRoundedBoxGeo(1.02, 1.04, 0.62, 0.04, 1), trimStoneMat);
    dormer.position.set(px, baseY + 6.32, -0.58);
    const dormerArch = new THREE.Mesh(new THREE.CylinderGeometry(0.50, 0.50, 0.58, 14, 1, false, 0, Math.PI), goldTrimMat);
    dormerArch.rotation.z = Math.PI / 2;
    dormerArch.rotation.y = Math.PI / 2;
    dormerArch.position.set(px, baseY + 6.72, -0.58);
    const dormerWin = new THREE.Mesh(new THREE.CircleGeometry(0.30, 14), warmWinMat);
    dormerWin.position.set(px, baseY + 6.30, -0.25);
    const dFinial = new THREE.Mesh(new THREE.SphereGeometry(0.10, 8, 6), goldTrimMat);
    dFinial.scale.y = 1.6;
    dFinial.position.set(px, baseY + 7.36, -0.45);
    group.add(dormer, dormerArch, dormerWin, dFinial);

    // Openwork Gilded Crown Terrace Balustrade (replaces solid gold box!)
    const crownCap = new THREE.Mesh(createRoundedBoxGeo(2.04, 0.16, 2.66, 0.02, 1), zincRidgeMat);
    crownCap.position.set(px, baseY + 7.36, -2.7);
    group.add(crownCap);
    // 4 Corner Pedestals with gilded pineapple finials
    [[-0.98, -1.28], [0.98, -1.28], [-0.98, 1.28], [0.98, 1.28]].forEach(([cx, cz]) => {
      const cp = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.52, 0.22), goldTrimMat);
      cp.position.set(px + cx, baseY + 7.62, -2.7 + cz);
      const cf = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), goldTrimMat);
      cf.scale.y = 1.45;
      cf.position.set(px + cx, baseY + 7.98, -2.7 + cz);
      group.add(cp, cf);
    });
    // Top gold handrails around crown perimeter
    [-1.28, 1.28].forEach((cz) => {
      const hr = new THREE.Mesh(new THREE.BoxGeometry(2.04, 0.08, 0.10), goldTrimMat);
      hr.position.set(px, baseY + 7.82, -2.7 + cz);
      group.add(hr);
      for (let bx = -0.72; bx <= 0.72; bx += 0.36) {
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.42, 6), goldTrimMat);
        b.position.set(px + bx, baseY + 7.60, -2.7 + cz);
        group.add(b);
      }
    });
    [-0.98, 0.98].forEach((cx) => {
      const hr = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.08, 2.66), goldTrimMat);
      hr.position.set(px + cx, baseY + 7.82, -2.7);
      group.add(hr);
      for (let bz = -0.92; bz <= 0.92; bz += 0.46) {
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.42, 6), goldTrimMat);
        b.position.set(px + cx, baseY + 7.60, -2.7 + bz);
        group.add(b);
      }
    });
    // Central carved sculpted roof urn
    const urnBase = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.16, 0.38, 12), marbleMat);
    urnBase.position.set(px, baseY + 7.62, -2.7);
    const urnGold = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), goldTrimMat);
    urnGold.scale.y = 1.45;
    urnGold.position.set(px, baseY + 7.98, -2.7);
    group.add(urnBase, urnGold);
  });

  // Right Side Curved Porte-Cochère Balcony Portico
  const porticoDeck = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.42, 0.24, 22), trimStoneMat);
  porticoDeck.position.set(6.5, baseY + 2.45, -1.6);
  const porticoRail = new THREE.Mesh(new THREE.TorusGeometry(1.38, 0.07, 8, 24), goldTrimMat);
  porticoRail.rotation.x = Math.PI / 2;
  porticoRail.position.set(6.5, baseY + 2.86, -1.6);
  [
    [7.4, -2.4],
    [7.6, -1.6],
    [7.4, -0.8]
  ].forEach(([cx, cz]) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 2.4, 12), trimStoneMat);
    col.position.set(cx, baseY + 1.22, cz);
    group.add(col);
  });
  group.add(porticoDeck, porticoRail);

  // Central Long Steep Blue-Slate Mansard Roof + Zinc Ribs + Vaulted Glass Skylight Atrium
  const mainRoof = new THREE.Mesh(new THREE.CylinderGeometry(2.12, 3.65, 1.72, 4), slateMansardMat);
  mainRoof.rotation.y = Math.PI / 4;
  mainRoof.scale.set(1.85, 1, 1.45);
  mainRoof.position.set(0, baseY + 6.06, -3.1);
  const ridgeTrim = new THREE.Mesh(createRoundedBoxGeo(6.02, 0.18, 1.84, 0.04, 1), zincRidgeMat);
  ridgeTrim.position.set(0, baseY + 6.84, -3.1);
  group.add(mainRoof, ridgeTrim);

  // Vaulted Curved Glass Skylight Atrium with raised gilded structural ribs!
  const skyVault = new THREE.Mesh(
    new THREE.CylinderGeometry(0.76, 0.76, 5.56, 18, 1, false, 0, Math.PI),
    skylightGlassMat
  );
  skyVault.rotation.z = Math.PI / 2;
  skyVault.position.set(0, baseY + 6.94, -3.1);
  group.add(skyVault);
  for (let sx = -2.4; sx <= 2.4; sx += 0.96) {
    const archRib = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.055, 8, 18, Math.PI), goldTrimMat);
    archRib.rotation.y = Math.PI / 2;
    archRib.position.set(sx, baseY + 6.94, -3.1);
    group.add(archRib);
  }
  const skySpine = new THREE.Mesh(new THREE.BoxGeometry(5.68, 0.10, 0.12), goldTrimMat);
  skySpine.position.set(0, baseY + 7.72, -3.1);
  group.add(skySpine);

  // 4 Symmetrical Carved Stone Chimneys with Molded Corbel Caps & Terracotta Pots
  [[-2.2, -4.6], [2.2, -4.6], [-4.5, -4.8], [4.5, -4.8]].forEach(([cx, cz]) => {
    const stack = new THREE.Mesh(createRoundedBoxGeo(0.68, 1.75, 0.68, 0.04, 1), trimStoneMat);
    stack.position.set(cx, baseY + 7.18, cz);
    const cap = new THREE.Mesh(createRoundedBoxGeo(0.84, 0.18, 0.84, 0.03, 1), marbleMat);
    cap.position.set(cx, baseY + 8.08, cz);
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.20, 0.34, 10), goldTrimMat);
    pot.position.set(cx, baseY + 8.32, cz);
    group.add(stack, cap, pot);
  });

  // Ornate Lucarne Mansard Dormers across central wing with gilded crests
  [-1.6, 0, 1.6].forEach((dx) => {
    const dm = new THREE.Mesh(createRoundedBoxGeo(0.82, 0.86, 0.52, 0.03, 1), trimStoneMat);
    dm.position.set(dx, baseY + 6.06, -1.18);
    const dmArch = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.48, 12, 1, false, 0, Math.PI), goldTrimMat);
    dmArch.rotation.z = Math.PI / 2;
    dmArch.rotation.y = Math.PI / 2;
    dmArch.position.set(dx, baseY + 6.44, -1.18);
    const dw = new THREE.Mesh(new THREE.CircleGeometry(0.24, 12), warmWinMat);
    dw.position.set(dx, baseY + 6.06, -0.90);
    const df = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 6), goldTrimMat);
    df.scale.y = 1.5;
    df.position.set(dx, baseY + 6.92, -1.06);
    group.add(dm, dmArch, dw, df);
  });

  if (haloTexture) {
    const fGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe4a8, transparent: true, opacity: 0.40, depthWrite: false })
    );
    fGlow.scale.set(9.8, 5.6, 1);
    fGlow.position.set(0, baseY + 2.4, 1.2);
    group.add(fGlow);
  }

  // Place Manor cleanly on the leveled Grand Rear Terrace to the LEFT of the Gothic Cathedral
  group.position.set(-24.5, 2.55, -31.5);
  group.rotation.y = 0.22;

  tagEditable(group, '🏰 巴洛克皇家喷泉庄园');
  tagInteractive(group, {
    type: 'baroqueManor',
    label: '🏰 英式贵族庄园（双击进入两层老壁炉大厅与大楼梯！）',
    message: '🏰 巴洛克贵族庄园：【双击】推开庄园大门，步入两层英式老壁炉客厅，并沿红毯大楼梯走上二楼摄政套房！'
  });

  // Render & re-tag interactive garden plots AFTER parent `group` tag so plots always win raycasting!
  gardenPlots.forEach(renderSinglePlot);

  function saveAndSyncPlots() {
    gardenState = saveManorGardenState(gardenState);
    gardenPlots.forEach(renderSinglePlot);
  }

  function interactPlot(side, plotIdx) {
    gardenState = loadManorGardenState();
    const arr = gardenState.plots[side];
    if (!arr || plotIdx < 0 || plotIdx >= arr.length) return { msg: '' };
    const crop = side === 'strawberry' ? '草莓' : '玫瑰';
    const ico = side === 'strawberry' ? '🍓' : '🌹';
    const st = arr[plotIdx];
    const pObj = gardenPlots.find((p) => p.side === side && p.plotIdx === plotIdx);
    let msg = '';
    if (st === 0) {
      arr[plotIdx] = 1;
      msg = `🌱 已在${crop}园种下嫩苗！（再点浇水催长）`;
    } else if (st === 1) {
      arr[plotIdx] = 2;
      if (pObj) pObj.waterTimer = 5.0;
      msg = `💧 已为${crop}浇水，长出花苞啦！（5秒后自动成熟，再点可立即催熟）`;
    } else if (st === 2) {
      arr[plotIdx] = 3;
      if (pObj) pObj.waterTimer = 0;
      msg = `✨ ${ico} ${crop}已经熟透啦！点击即可收获！`;
    } else {
      arr[plotIdx] = 1;
      if (side === 'strawberry') gardenState.strawberries += 2;
      else gardenState.roses += 2;
      msg = `🧺 采摘成功！获得 ${ico} ${crop} ×2（现有 🍓${gardenState.strawberries} · 🌹${gardenState.roses}），快进庄园一楼做甜点吧！`;
    }
    saveAndSyncPlots();
    return { msg, state: gardenState };
  }

  function plantAll() {
    gardenState = loadManorGardenState();
    let cnt = 0;
    ['strawberry', 'rose'].forEach((s) => {
      for (let i = 0; i < 4; i++) {
        if (gardenState.plots[s][i] === 0) { gardenState.plots[s][i] = 1; cnt++; }
      }
    });
    saveAndSyncPlots();
    return { count: cnt, state: gardenState };
  }

  function waterAll() {
    gardenState = loadManorGardenState();
    let cnt = 0;
    gardenPlots.forEach((p) => {
      const cur = gardenState.plots[p.side][p.plotIdx];
      if (cur === 1) {
        gardenState.plots[p.side][p.plotIdx] = 2;
        p.waterTimer = 5.0;
        cnt++;
      } else if (cur === 2) {
        gardenState.plots[p.side][p.plotIdx] = 3;
        p.waterTimer = 0;
        cnt++;
      }
    });
    saveAndSyncPlots();
    return { count: cnt, state: gardenState };
  }

  function harvestAll() {
    gardenState = loadManorGardenState();
    let sGot = 0, rGot = 0;
    ['strawberry', 'rose'].forEach((s) => {
      for (let i = 0; i < 4; i++) {
        if (gardenState.plots[s][i] === 3) {
          gardenState.plots[s][i] = 1;
          if (s === 'strawberry') { gardenState.strawberries += 2; sGot += 2; }
          else { gardenState.roses += 2; rGot += 2; }
        }
      }
    });
    saveAndSyncPlots();
    return { sGot, rGot, state: gardenState };
  }

  function update(dt, elapsed) {
    const t = elapsed || 0;
    poolUniforms.uTime.value = t;

    // Auto-ripen watered plots & gently bob ripe golden harvest sparkles
    let ripenedAny = false;
    for (let i = 0; i < gardenPlots.length; i++) {
      const p = gardenPlots[i];
      if (p.sparkle) {
        p.sparkle.position.y = 0.68 + Math.sin(t * 3.6 + i) * 0.08;
        p.sparkle.rotation.y = t * 2.2 + i;
      }
      if (p.waterTimer > 0 && gardenState.plots[p.side][p.plotIdx] === 2) {
        p.waterTimer -= dt || 0.016;
        if (p.waterTimer <= 0) {
          gardenState.plots[p.side][p.plotIdx] = 3;
          p.waterTimer = 0;
          ripenedAny = true;
        }
      }
    }
    if (ripenedAny) saveAndSyncPlots();

    for (let i = 0; i < animatedArcs.length; i++) {
      const a = animatedArcs[i];
      const pulse = 0.985 + Math.sin(t * 7.2 + a.phase) * 0.018;
      a.mesh.scale.set(pulse, 1, pulse);
    }
    waterArcMat.opacity = 0.68 + Math.sin(t * 5.8) * 0.08;

    const crownPulse = 0.90 + Math.sin(t * 8.4) * 0.14;
    crownPlume.scale.set(1 + Math.sin(t * 6.0) * 0.08, crownPulse, 1 + Math.cos(t * 6.0) * 0.08);
    crownPlume.position.y = 3.68 + (crownPulse - 1.0) * 0.48;

    // Update 220 gravity-driven ballistic water droplets & splash mist
    const arr = dropGeo.attributes.position.array;
    const g = 5.4;
    for (let i = 0; i < DROP_COUNT; i++) {
      const d = dropMeta[i];
      const age = ((t / d.life) + d.phase) % 1.0;
      const tau = age * d.life;
      let x = 0;
      let y = 0;
      let z = 0;
      if (d.kind === 0) {
        // Crown spray erupting upward from bronze finial (`y = 3.05`)
        const r = d.speed * tau;
        x = Math.cos(d.angle) * r;
        z = Math.sin(d.angle) * r;
        y = 3.05 + d.vy * tau - 0.5 * g * tau * tau;
        if (y < 0.72) y = 0.72;
      } else if (d.kind === 1) {
        // Middle bowl cascade splash mist (`r ≈ 1.48`)
        const r = 1.42 + Math.sin(d.angle * 3.0) * 0.10 + d.speed * tau * 0.4;
        x = Math.cos(d.angle) * r;
        z = Math.sin(d.angle) * r;
        y = 0.72 + d.vy * tau - 0.5 * 3.6 * tau * tau;
        if (y < 0.70) y = 0.70;
      } else {
        // Rim jet impact mist (`r ≈ 0.65` in mid-tier bowl)
        const r = 0.64 + d.speed * tau * 0.35;
        x = Math.cos(d.angle) * r;
        z = Math.sin(d.angle) * r;
        y = 1.42 + d.vy * tau - 0.5 * 3.2 * tau * tau;
        if (y < 1.38) y = 1.38;
      }
      const i3 = i * 3;
      arr[i3] = x;
      arr[i3 + 1] = y;
      arr[i3 + 2] = z;
    }
    dropGeo.attributes.position.needsUpdate = true;
  }

  return {
    group,
    update,
    interactPlot,
    plantAll,
    waterAll,
    harvestAll,
    syncPlotsFromStorage: () => {
      gardenState = loadManorGardenState();
      gardenPlots.forEach(renderSinglePlot);
      return gardenState;
    },
    getGardenState: () => loadManorGardenState()
  };
}
