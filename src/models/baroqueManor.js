import * as THREE from 'three';
import { tagEditable, tagInteractive } from './helpers.js?v=202612071825';
import {
  createAOPlasterTexture,
  createRealFlowerCluster,
  createRoundedBoxGeo,
  createShingleRoofTexture
} from './proModelingKit.js?v=202612080135';

/**
 * Grand French Baroque Château & Fountain Manor (`巴洛克皇家喷泉庄园`)
 * Faithfully inspired by the user's Baroque Palace Manor reference (`media_1797275587421_48bf71c7.jpg`):
 *  - Stepped white marble terrace plinth, balustrades & grand forecourt stairs
 *  - 3-Wing Beaux-Arts Palace with fluted white marble pilasters, warm glowing French arched windows,
 *    gilded gold wrought-iron balconies & scrollwork, curved side portico, steep blue-slate mansard roof,
 *    illuminated glass skylight atrium ridge, and twin gilded roof balustrade terraces with finials
 *  - Circular turquoise fountain basin with animated sparkling rising water plumes + symmetrical
 *    French parterre hedge-scroll flower gardens & slender cypress trees!
 */

function createMarbleWindowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 384;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 384);
  g.addColorStop(0.0, '#fff4cf');
  g.addColorStop(0.55, '#ffd784');
  g.addColorStop(1.0, '#f4ae4c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 384);

  // Delicate gilded Baroque window mullions
  ctx.strokeStyle = '#c89b3c';
  ctx.lineWidth = 8;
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

  const marbleMat = new THREE.MeshStandardMaterial({
    map: createAOPlasterTexture('#f4f0e8', '#b8afa0', 0.2),
    roughness: 0.62
  });
  const trimStoneMat = new THREE.MeshStandardMaterial({
    map: createAOPlasterTexture('#e4ded2', '#9e9485', 0.24),
    roughness: 0.72
  });
  const slateMansardMat = new THREE.MeshStandardMaterial({
    map: createShingleRoofTexture('#4f6482', '#26344a'),
    roughness: 0.56,
    metalness: 0.16
  });
  const skylightGlassMat = new THREE.MeshStandardMaterial({
    color: 0xd8f2ff,
    emissive: 0x8ed6f6,
    emissiveIntensity: 0.72,
    roughness: 0.16,
    metalness: 0.22
  });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xe6be5a,
    emissive: 0x8f6916,
    emissiveIntensity: 0.25,
    roughness: 0.26,
    metalness: 0.84
  });
  const winTex = createMarbleWindowTexture();
  const warmWinMat = new THREE.MeshStandardMaterial({
    map: winTex,
    emissive: 0xffc864,
    emissiveMap: winTex,
    emissiveIntensity: 1.55,
    roughness: 0.24
  });
  const hedgeMat = new THREE.MeshStandardMaterial({ color: 0x2e6438, roughness: 0.85 });
  const waterMat = new THREE.MeshStandardMaterial({
    color: 0x3b8ea8,
    emissive: 0x165268,
    emissiveIntensity: 0.45,
    roughness: 0.14,
    metalness: 0.28
  });

  // =========================================================================
  // 1. GRAND MARBLE FORECOURT TERRACE & PARTERRE GARDENS (`y = 0 .. 1.1`)
  // =========================================================================
  const lowerCourtyard = new THREE.Mesh(createRoundedBoxGeo(16.6, 0.45, 16.0, 0.12, 1), trimStoneMat);
  lowerCourtyard.position.set(0, 0.22, 1.2);
  lowerCourtyard.receiveShadow = true;
  group.add(lowerCourtyard);

  const upperTerrace = new THREE.Mesh(createRoundedBoxGeo(14.8, 0.72, 8.8, 0.1, 1), marbleMat);
  upperTerrace.position.set(0, 0.78, -2.2);
  upperTerrace.receiveShadow = true;
  group.add(upperTerrace);

  // Sweeping marble stairs up to the upper palace courtyard (`z = 2.4`)
  for (let s = 0; s < 4; s++) {
    const step = new THREE.Mesh(createRoundedBoxGeo(5.2, 0.18, 0.65, 0.03, 1), marbleMat);
    step.position.set(0, 0.48 + s * 0.16, 3.0 - s * 0.42);
    group.add(step);
  }

  // Carved Stone & Gold Perimeter Balustrade Rails framing the Forecourt
  [-7.9, 7.9].forEach((bx) => {
    const rail = new THREE.Mesh(createRoundedBoxGeo(0.28, 0.68, 13.8, 0.04, 1), marbleMat);
    rail.position.set(bx, 0.72, 1.2);
    const goldTop = new THREE.Mesh(createRoundedBoxGeo(0.32, 0.08, 13.8, 0.02, 1), goldTrimMat);
    goldTop.position.set(bx, 1.08, 1.2);
    group.add(rail, goldTop);
  });

  // Symmetrical Left & Right Formal French Parterre Gardens + Boxwood Hedges + Cypresses + Flowers
  [-4.9, 4.9].forEach((gx, sideIdx) => {
    const border = new THREE.Mesh(createRoundedBoxGeo(4.8, 0.16, 5.2, 0.05, 1), trimStoneMat);
    border.position.set(gx, 0.48, 5.2);
    const lawn = new THREE.Mesh(createRoundedBoxGeo(4.3, 0.14, 4.7, 0.04, 1), hedgeMat);
    lawn.position.set(gx, 0.54, 5.2);
    group.add(border, lawn);

    // Ornate trimmed hedge ring + real petal-by-petal flower clusters
    const ringHedge = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.24, 8, 18), hedgeMat);
    ringHedge.rotation.x = Math.PI / 2;
    ringHedge.position.set(gx, 0.74, 5.2);
    const flowerSpray = createRealFlowerCluster({
      petalColor: sideIdx === 0 ? 0xf5a9bc : 0xffdf8e,
      leafColor: 0x3b6e3c,
      blossoms: 6,
      spread: 0.75,
      scale: 0.95
    });
    flowerSpray.position.set(gx, 0.68, 5.2);
    group.add(ringHedge, flowerSpray);

    // Slender Italian Cypress accent trees at outer garden corners
    const cypress = new THREE.Mesh(new THREE.ConeGeometry(0.45, 3.1, 10), hedgeMat);
    cypress.position.set(gx + (sideIdx === 0 ? -2.2 : 2.2), 1.95, 7.2);
    group.add(cypress);
  });

  // =========================================================================
  // 2. CIRCULAR TURQUOISE FOUNTAIN WITH ANIMATED WATER PLUMES (`z = 5.4`)
  // =========================================================================
  const fountainGroup = new THREE.Group();
  fountainGroup.position.set(0, 0.45, 5.5);

  const basinRim = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.22, 10, 28), marbleMat);
  basinRim.rotation.x = Math.PI / 2;
  basinRim.position.y = 0.22;
  const basinPool = new THREE.Mesh(new THREE.CylinderGeometry(2.02, 2.02, 0.22, 28), waterMat);
  basinPool.position.y = 0.14;
  const centerTier1 = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.85, 0.45, 16), marbleMat);
  centerTier1.position.y = 0.42;
  const centerTier2 = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.22, 0.72, 16), marbleMat);
  centerTier2.position.y = 0.95;
  fountainGroup.add(basinRim, basinPool, centerTier1, centerTier2);

  // Sparkling animated water plumes
  const jetMat = new THREE.MeshStandardMaterial({
    color: 0xe6fbff,
    emissive: 0x9cf0ff,
    emissiveIntensity: 1.0,
    transparent: true,
    opacity: 0.78,
    roughness: 0.12
  });
  const fountainJets = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const plume = new THREE.Mesh(new THREE.ConeGeometry(0.16, 1.85, 8), jetMat);
    plume.rotation.x = Math.PI;
    plume.position.set(Math.cos(a) * 0.22, 1.85, Math.sin(a) * 0.22);
    plume.rotation.z = Math.cos(a) * 0.14;
    fountainGroup.add(plume);
    fountainJets.push({ mesh: plume, phase: i * 1.05 });
  }
  const mainSpout = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.26, 2.5, 10), jetMat);
  mainSpout.position.y = 2.15;
  fountainGroup.add(mainSpout);
  group.add(fountainGroup);

  // =========================================================================
  // 3. WHITE-MARBLE 3-WING BAROQUE PALACE & BLUE-SLATE MANSARD ROOF
  // =========================================================================
  const baseY = 1.14;

  // Recessed Center Corps-de-Logis Wing
  const centerBody = new THREE.Mesh(createRoundedBoxGeo(6.4, 5.2, 5.2, 0.08, 2), marbleMat);
  centerBody.position.set(0, baseY + 2.6, -3.2);
  centerBody.castShadow = true;
  group.add(centerBody);

  // Center Glowing French Arched Doors & Balcony Windows
  [-1.6, 0, 1.6].forEach((wx) => {
    const gWin = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.0), warmWinMat);
    gWin.position.set(wx, baseY + 1.15, -0.58);
    const uWin = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.85), warmWinMat);
    uWin.position.set(wx, baseY + 3.65, -0.58);
    group.add(gWin, uWin);
  });

  // Gilded Central Balcony over Grand Entrance
  const centerBalcony = new THREE.Mesh(createRoundedBoxGeo(5.8, 0.16, 0.85, 0.03, 1), marbleMat);
  centerBalcony.position.set(0, baseY + 2.55, -0.25);
  const centerGoldRail = new THREE.Mesh(createRoundedBoxGeo(5.8, 0.52, 0.08, 0.02, 1), goldTrimMat);
  centerGoldRail.position.set(0, baseY + 2.86, 0.14);
  group.add(centerBalcony, centerGoldRail);

  // Symmetrical Projecting Left & Right Baroque Pavilions (`x = ±4.5`)
  [-4.5, 4.5].forEach((px, pIdx) => {
    const pav = new THREE.Mesh(createRoundedBoxGeo(3.6, 5.6, 6.2, 0.08, 2), marbleMat);
    pav.position.set(px, baseY + 2.8, -2.7);
    pav.castShadow = true;
    group.add(pav);

    // Fluted Corinthian Columns framing front facade of each pavilion
    [-1.45, -0.5, 0.5, 1.45].forEach((cx) => {
      const colLower = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 2.4, 12), trimStoneMat);
      colLower.position.set(px + cx, baseY + 1.25, 0.44);
      const colUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 2.4, 12), trimStoneMat);
      colUpper.position.set(px + cx, baseY + 3.9, 0.44);
      const capG = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.16, 0.36), goldTrimMat);
      capG.position.set(px + cx, baseY + 5.15, 0.44);
      group.add(colLower, colUpper, capG);
    });

    // Warm Golden Pavilion Windows (Front + Outer Side Facade)
    const pWin1 = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 2.1), warmWinMat);
    pWin1.position.set(px, baseY + 1.25, 0.42);
    const pWin2 = new THREE.Mesh(new THREE.PlaneGeometry(1.75, 1.95), warmWinMat);
    pWin2.position.set(px, baseY + 3.85, 0.42);
    group.add(pWin1, pWin2);

    const sideWin = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.85), warmWinMat);
    sideWin.rotation.y = pIdx === 0 ? -Math.PI / 2 : Math.PI / 2;
    sideWin.position.set(px + (pIdx === 0 ? -1.82 : 1.82), baseY + 3.85, -2.7);
    group.add(sideWin);

    // Gilded Ornamental Roof Crest Pediment + Steep Blue-Slate Pavilion Mansard Roof
    const pedGold = new THREE.Mesh(new THREE.ConeGeometry(1.4, 1.1, 3), goldTrimMat);
    pedGold.rotation.y = Math.PI;
    pedGold.scale.z = 0.24;
    pedGold.position.set(px, baseY + 6.05, 0.44);
    const roofPav = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 2.55, 1.75, 4), slateMansardMat);
    roofPav.rotation.y = Math.PI / 4;
    roofPav.scale.set(1.06, 1, 1.72);
    roofPav.position.set(px, baseY + 6.45, -2.7);
    group.add(pedGold, roofPav);

    // Twin Gilded Roof Balustrade Terraces atop Left & Right Pavilions
    const crownRail = new THREE.Mesh(createRoundedBoxGeo(2.0, 0.42, 2.6, 0.02, 1), goldTrimMat);
    crownRail.position.set(px, baseY + 7.52, -2.7);
    const urn = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.1, 0.48, 10), goldTrimMat);
    urn.position.set(px, baseY + 7.82, -2.7);
    group.add(crownRail, urn);
  });

  // Right Side Curved Porte-Cochère Balcony Portico matching Photo bottom-right!
  const porticoDeck = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.4, 0.24, 18), marbleMat);
  porticoDeck.position.set(6.5, baseY + 2.45, -1.6);
  const porticoRail = new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.07, 8, 22), goldTrimMat);
  porticoRail.rotation.x = Math.PI / 2;
  porticoRail.position.set(6.5, baseY + 2.75, -1.6);
  [
    [7.4, -2.4],
    [7.6, -1.6],
    [7.4, -0.8]
  ].forEach(([cx, cz]) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 2.4, 10), trimStoneMat);
    col.position.set(cx, baseY + 1.22, cz);
    group.add(col);
  });
  group.add(porticoDeck, porticoRail);

  // Central Long Steep Blue-Slate Mansard Roof + Luminous Glass Skylight Atrium Ridge!
  const mainRoof = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 3.6, 1.7, 4), slateMansardMat);
  mainRoof.rotation.y = Math.PI / 4;
  mainRoof.scale.set(1.85, 1, 1.45);
  mainRoof.position.set(0, baseY + 6.05, -3.1);
  const skylight = new THREE.Mesh(createRoundedBoxGeo(5.8, 0.42, 1.6, 0.08, 1), skylightGlassMat);
  skylight.position.set(0, baseY + 6.95, -3.1);
  group.add(mainRoof, skylight);

  if (haloTexture) {
    const fGlow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe4a8, transparent: true, opacity: 0.42, depthWrite: false })
    );
    fGlow.scale.set(9.5, 5.5, 1);
    fGlow.position.set(0, baseY + 2.4, 1.2);
    group.add(fGlow);
  }

  // Place Manor cleanly on the leveled Grand Rear Terrace to the LEFT of the Gothic Cathedral!
  group.position.set(-24.5, 2.55, -31.5);
  group.rotation.y = 0.22;

  tagEditable(group, '🏰 巴洛克皇家喷泉庄园');
  tagInteractive(group, {
    type: 'baroqueManor',
    label: '🏰 英式贵族庄园（双击进入两层老壁炉大厅与大楼梯！）',
    message: '🏰 巴洛克贵族庄园：【双击】推开庄园大门，步入两层英式老壁炉客厅，并沿红毯大楼梯走上二楼摄政套房！'
  });

  function update(dt, elapsed) {
    const t = elapsed || 0;
    for (const j of fountainJets) {
      const s = 0.88 + Math.sin(t * 5.2 + j.phase) * 0.16;
      j.mesh.scale.set(1, s, 1);
    }
    mainSpout.scale.y = 0.92 + Math.sin(t * 4.4) * 0.12;
  }

  return { group, update };
}
