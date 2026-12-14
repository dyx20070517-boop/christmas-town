import * as THREE from 'three';
import { createFairyPineTree, mergeStaticMeshes, tagEditable, tagInteractive } from './helpers.js?v=202612071825';
import { addSnowCap, createRoundedBoxGeo } from './proModelingKit.js?v=202612080135';

/**
 * Draws Image 7's crisp, iconic Flying Santa & 4-Reindeer Sleigh Silhouette on a high-res canvas!
 */
function createSantaSleighSilhouetteTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 320;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 320);

  // Razor-sharp solid dark silhouette ink with ZERO shadowBlur (eliminates white halo/fringe!)
  ctx.shadowBlur = 0;
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#090e1c';
  ctx.strokeStyle = '#090e1c';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // 1. Ornate Curved Sleigh on the left (x: 80..290)
  ctx.lineWidth = 7;
  // Curved runners
  ctx.beginPath();
  ctx.moveTo(92, 232);
  ctx.quadraticCurveTo(190, 242, 286, 224);
  ctx.quadraticCurveTo(304, 214, 294, 198);
  ctx.stroke();

  // Runner struts
  ctx.lineWidth = 5;
  [132, 200, 254].forEach((sx) => {
    ctx.beginPath();
    ctx.moveTo(sx, 232);
    ctx.lineTo(sx + 6, 204);
    ctx.stroke();
  });

  // Sleigh body curve
  ctx.beginPath();
  ctx.moveTo(106, 178);
  ctx.quadraticCurveTo(102, 212, 134, 212);
  ctx.lineTo(256, 208);
  ctx.quadraticCurveTo(286, 192, 276, 166);
  ctx.quadraticCurveTo(256, 184, 226, 184);
  ctx.lineTo(156, 184);
  ctx.quadraticCurveTo(126, 162, 106, 178);
  ctx.closePath();
  ctx.fill();

  // Overflowing toy sack + Santa Claus holding reins & waving!
  ctx.beginPath();
  ctx.ellipse(158, 158, 36, 30, -0.2, 0, Math.PI * 2);
  ctx.fill();
  // Santa torso + head + pom-pom hat
  ctx.beginPath();
  ctx.ellipse(222, 162, 22, 24, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(228, 132, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(214, 126);
  ctx.quadraticCurveTo(222, 104, 200, 114);
  ctx.lineTo(238, 122);
  ctx.closePath();
  ctx.fill();
  // Santa raised waving arm!
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(218, 150);
  ctx.lineTo(192, 122);
  ctx.stroke();

  // Reins stretching from Santa to all 4 reindeer!
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(244, 154);
  ctx.quadraticCurveTo(420, 172, 875, 132);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(244, 162);
  ctx.quadraticCurveTo(430, 182, 875, 142);
  ctx.stroke();

  // 2. Four Leaping Antlered Reindeer Silhouettes (Image 7!)
  const drawReindeer = (cx, cy, sc, phase) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sc, sc);
    ctx.rotate(-0.12 + phase * 0.06);

    // Sleek bounding torso
    ctx.beginPath();
    ctx.ellipse(0, 0, 34, 13, -0.08, 0, Math.PI * 2);
    ctx.fill();

    // Arched neck & head
    ctx.beginPath();
    ctx.moveTo(24, -4);
    ctx.quadraticCurveTo(38, -22, 46, -34);
    ctx.lineTo(56, -30);
    ctx.quadraticCurveTo(44, -14, 34, 6);
    ctx.closePath();
    ctx.fill();
    // Muzzle & ears
    ctx.beginPath();
    ctx.ellipse(54, -30, 12, 6, 0.25, 0, Math.PI * 2);
    ctx.fill();

    // Branching Antlers!
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(46, -36);
    ctx.lineTo(38, -58);
    ctx.moveTo(41, -48);
    ctx.lineTo(30, -54);
    ctx.moveTo(40, -52);
    ctx.lineTo(48, -60);
    ctx.moveTo(50, -36);
    ctx.lineTo(54, -56);
    ctx.moveTo(52, -47);
    ctx.lineTo(62, -52);
    ctx.stroke();

    // 4 Leaping legs (graceful mid-air gallop!)
    ctx.lineWidth = 5.5;
    // Front legs reaching forward
    ctx.beginPath();
    ctx.moveTo(24, 6);
    ctx.lineTo(42, 22 + phase * 5);
    ctx.lineTo(56, 18 + phase * 4);
    ctx.moveTo(20, 8);
    ctx.lineTo(32, 28 - phase * 4);
    ctx.lineTo(44, 32 - phase * 4);
    // Hind legs kicking backward
    ctx.moveTo(-24, 6);
    ctx.lineTo(-42, 22 - phase * 4);
    ctx.lineTo(-56, 30 - phase * 3);
    ctx.moveTo(-20, 8);
    ctx.lineTo(-34, 28 + phase * 4);
    ctx.lineTo(-46, 36 + phase * 3);
    ctx.stroke();

    // Little fluffy tail
    ctx.beginPath();
    ctx.ellipse(-34, -4, 7, 4, -0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  };

  drawReindeer(445, 176, 0.96, 1);
  drawReindeer(590, 162, 1.0, -1);
  drawReindeer(735, 148, 1.04, 1);
  drawReindeer(880, 134, 1.08, -1);

  // Warm solid Rudolph nose beacon on lead reindeer
  ctx.fillStyle = '#e84838';
  ctx.beginPath();
  ctx.arc(944, 102, 4.5, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.premultiplyAlpha = false;
  return tex;
}

/**
 * Builds Image 10's Towering Meili Snow Mountain Range (梅里雪山脉):
 * Sharp central pyramid peak + serrated snow ridges + sweeping central glacier + dark rocky cliff faces!
 */
function createMeiliSnowMountainRange() {
  const mountainGroup = new THREE.Group();

  // High-detail sculpted alpine ridge mesh (width 186, depth 48, 128x44 subdivs for smooth terrain sculpting!)
  const geo = new THREE.PlaneGeometry(186, 48, 128, 44);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);

  const darkRock = new THREE.Color(0x1b2436);
  const midSlate = new THREE.Color(0x4c5d78);
  const glacialSnow = new THREE.Color(0xf2f7ff);
  const glacierIce = new THREE.Color(0xc2daf4);
  const tmpCol = new THREE.Color();

  // Sculpted peak centers along the ridge (central Kawagarbo main peak at x = 0!)
  const peaks = [
    { x: 0, z: -6, h: 35.5, wx: 21, wz: 15 },     // Main towering pyramid peak (梅里雪山主峰!)
    { x: -24, z: -2, h: 24.5, wx: 18, wz: 14 },   // West jagged peak
    { x: 26, z: -3, h: 26.0, wx: 19, wz: 14 },    // East jagged peak
    { x: -48, z: 3, h: 21.0, wx: 20, wz: 15 },    // Far-west shoulder
    { x: 52, z: 2, h: 22.5, wx: 22, wz: 15 },     // Far-east shoulder
    { x: -74, z: 10, h: 17.5, wx: 20, wz: 15 },   // Wrapping left ridge
    { x: 76, z: 9, h: 18.0, wx: 20, wz: 15 }      // Wrapping right ridge
  ];

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);

    let y = 0;
    for (const pk of peaks) {
      const dx = (x - pk.x) / pk.wx;
      const dz = (z - pk.z) / pk.wz;
      const dist = Math.hypot(dx, dz);
      // Sharp alpine pyramid profile (exp + linear ridge sharpness!)
      const contrib = pk.h * Math.max(0, 1 - dist * 0.78) * Math.exp(-dist * 0.72);
      if (contrib > y) y = contrib;
    }

    // Add serrated knife-edge alpine ridges & craggy rocky gullies
    const crag =
      Math.abs(Math.sin(x * 0.19 + z * 0.14)) * 2.8 +
      Math.sin(x * 0.43 - z * 0.27) * 1.15 +
      Math.cos(x * 0.78 + z * 0.52) * 0.55;
    const ridgeMask = THREE.MathUtils.clamp(y / 14, 0, 1);
    y = Math.max(0, y + crag * ridgeMask);

    // Sweeping central glacial valley descending down the right-front slope of main peak (Image 10!)
    const glacierDist = Math.abs((x - 6) - (z + 6) * 0.35);
    const isGlacier = glacierDist < 4.8 && z > -6 && y > 3 && y < 22;
    if (isGlacier) {
      y -= (1 - glacierDist / 4.8) * 2.4;
    }

    // Taper smoothly down to ground level at front & back edges so there are zero floating skirts
    const edgeFadeZ = THREE.MathUtils.smoothstep(24 - Math.abs(z), 0, 7);
    const edgeFadeX = THREE.MathUtils.smoothstep(93 - Math.abs(x), 0, 12);
    y *= edgeFadeZ * edgeFadeX;

    pos.setY(i, y);

    // Crisp Image-10 Alpine Snow vs Dark Basalt Cliff vertex coloring!
    const snowLine = 7.5 + Math.sin(x * 0.25) * 2.4 + Math.cos(z * 0.3) * 1.6;
    if (isGlacier) {
      tmpCol.copy(glacierIce).lerp(glacialSnow, 0.55);
    } else if (y > snowLine + 5.5) {
      tmpCol.copy(glacialSnow);
    } else if (y > snowLine) {
      const t = (y - snowLine) / 5.5;
      tmpCol.copy(midSlate).lerp(glacialSnow, t);
    } else if (y > 2.8) {
      const t = (y - 2.8) / Math.max(1, snowLine - 2.8);
      tmpCol.copy(darkRock).lerp(midSlate, t * 0.85);
    } else {
      tmpCol.copy(darkRock).lerp(glacialSnow, 0.25);
    }

    colors[i * 3] = tmpCol.r;
    colors[i * 3 + 1] = tmpCol.g;
    colors[i * 3 + 2] = tmpCol.b;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();

  const mountainMesh = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.78,
      metalness: 0.04,
      flatShading: true
    })
  );
  mountainMesh.position.set(0, 1.8, -58);
  mountainMesh.userData.sculptableMountain = true;
  tagInteractive(mountainMesh, {
    type: 'skiMountain',
    label: '⛷️ 梅里雪山滑雪场与跳台滑雪（双击雪山进入「跳台滑雪」小游戏！）'
  });
  mountainGroup.add(mountainMesh);
  const sculptMeshes = [mountainMesh];

  // Flanking lower Nordic Fjord Mountains wrapping the left & right horizon (Images 8 & 9!)
  [-1, 1].forEach((side) => {
    const flankGeo = new THREE.PlaneGeometry(78, 34, 48, 20);
    flankGeo.rotateX(-Math.PI / 2);
    const fPos = flankGeo.attributes.position;
    const fCol = new Float32Array(fPos.count * 3);
    for (let i = 0; i < fPos.count; i++) {
      const fx = fPos.getX(i);
      const fz = fPos.getZ(i);
      const d = Math.hypot(fx / 34, fz / 15);
      let fy = Math.max(0, (1 - d * 0.82) * 16.5) + Math.abs(Math.sin(fx * 0.22 + fz * 0.18)) * 2.1 * Math.max(0, 1 - d);
      fy *= THREE.MathUtils.smoothstep(17 - Math.abs(fz), 0, 5) * THREE.MathUtils.smoothstep(39 - Math.abs(fx), 0, 8);
      fPos.setY(i, fy);
      const snowT = THREE.MathUtils.clamp((fy - 4.2) / 7.5, 0, 1);
      tmpCol.copy(midSlate).lerp(glacialSnow, 0.35 + snowT * 0.65);
      fCol[i * 3] = tmpCol.r;
      fCol[i * 3 + 1] = tmpCol.g;
      fCol[i * 3 + 2] = tmpCol.b;
    }
    flankGeo.setAttribute('color', new THREE.BufferAttribute(fCol, 3));
    flankGeo.computeVertexNormals();
    const flank = new THREE.Mesh(
      flankGeo,
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, flatShading: true })
    );
    flank.position.set(side * 66, 0.8, -18);
    flank.rotation.y = side * -Math.PI * 0.42;
    flank.userData.sculptableMountain = true;
    tagInteractive(flank, {
      type: 'skiMountain',
      label: '⛷️ 雪山侧翼滑道与跳台滑雪（双击进入「跳台滑雪」小游戏！）'
    });
    mountainGroup.add(flank);
    sculptMeshes.push(flank);
  });

  mountainGroup.userData.sculptMeshes = sculptMeshes;
  return mountainGroup;
}

/**
 * Builds Images 8 & 9's Cozy Nordic Snow-Hillside Resident Cottages
 * (Dark-timber porch cabins, Nordic crimson-red cottages, and cream alpine chalets with warm glowing windows!)
 */
function createNordicHillsideCottage(style = 'timber', scale = 1.0) {
  const g = new THREE.Group();
  const wallColor = style === 'red' ? 0x8c2426 : style === 'cream' ? 0xe8dec8 : 0x5c3822;
  const wallMat = new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.82 });
  const trimMat = new THREE.MeshStandardMaterial({ color: style === 'timber' ? 0x422616 : 0xf6f0e4, roughness: 0.72 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x2b3242, roughness: 0.8 });
  const warmWinMat = new THREE.MeshStandardMaterial({
    color: 0xffe49e,
    emissive: 0xffa838,
    emissiveIntensity: 1.9,
    roughness: 0.18
  });

  // Ground-hugging foundation base so sloped hillsides NEVER show a gap underneath!
  const plinth = new THREE.Mesh(
    createRoundedBoxGeo(2.8, 1.4, 2.2, 0.04, 1),
    new THREE.MeshStandardMaterial({ color: 0x4a505c, roughness: 0.9 })
  );
  plinth.position.y = -0.5;
  g.add(plinth);

  // Main cabin body
  const body = new THREE.Mesh(createRoundedBoxGeo(2.6, 1.65, 2.0, 0.04, 1), wallMat);
  body.position.y = 0.88;
  g.add(body);

  // Steep Nordic pitched roof + thick Image-4/8 snow blanket!
  const roofL = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.14, 1.42), roofMat);
  roofL.position.set(0, 2.04, -0.55);
  roofL.rotation.x = -0.54;
  const roofR = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.14, 1.42), roofMat);
  roofR.position.set(0, 2.04, 0.55);
  roofR.rotation.x = 0.54;
  g.add(roofL, roofR);

  // Thick sculpted snow slabs draping over both pitched roof faces
  const snowL = addSnowCap(g, { x: 0, y: 2.13, z: -0.57, w: 3.0, h: 0.14, d: 1.44, thick: true });
  snowL.rotation.x = -0.54;
  const snowR = addSnowCap(g, { x: 0, y: 2.13, z: 0.57, w: 3.0, h: 0.14, d: 1.44, thick: true });
  snowR.rotation.x = 0.54;

  // Chimney with snow cap
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.78, 0.32), roofMat);
  chimney.position.set(0.75, 2.38, -0.35);
  g.add(chimney);
  addSnowCap(g, { x: 0.75, y: 2.78, z: -0.35, w: 0.38, h: 0.08, d: 0.38 });

  // Warm glowing multi-pane windows on front & side!
  [-0.58, 0.58].forEach((wx) => {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.52, 0.08), warmWinMat);
    win.position.set(wx, 0.95, 1.0);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.6, 0.05), trimMat);
    frame.position.set(wx, 0.95, 0.99);
    g.add(frame, win);
  });
  const sideWin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.48, 0.52), warmWinMat);
  sideWin.position.set(1.31, 0.95, 0);
  g.add(sideWin);

  // Image 8 front covered wooden porch with railing for timber cabins!
  if (style === 'timber') {
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.14, 0.85), trimMat);
    deck.position.set(-0.62, 0.22, 1.38);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.08, 0.08), trimMat);
    rail.position.set(-0.62, 0.64, 1.76);
    [-1.22, -0.02].forEach((px) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.32, 6), trimMat);
      post.position.set(px, 0.92, 1.74);
      g.add(post);
    });
    const porchRoof = addSnowCap(g, { x: -0.62, y: 1.62, z: 1.38, w: 1.48, h: 0.12, d: 0.96, thick: true });
    porchRoof.rotation.x = 0.22;
    g.add(deck, rail);
  }

  g.scale.setScalar(scale);
  return g;
}

/**
 * Builds the entire Alpine World Backdrop:
 * - Image 7: Interactive Flying Santa & Reindeer Sleigh Silhouette in front of the Full Moon
 * - Image 10: Towering Meili Snow Mountain Range behind the expanded Christmas Town
 * - Images 8 & 9: 14 Scattered Nordic Snow-Hillside Resident Cottages & Pines surrounding the town!
 */
export function createAlpineWorldBackdrop(haloTexture) {
  const group = new THREE.Group();

  // 1. Image 10 Meili Snow Mountain Range + Flanking Fjord Ridges
  const mountains = createMeiliSnowMountainRange();
  group.add(mountains);

  // 2. Images 8 & 9 Surrounding Nordic Hillside Resident Cottages (left, right & rear-slope clusters!)
  const cottageGroup = new THREE.Group();
  const cottageSpecs = [
    // Left snowy hillside residential cluster (Image 8 & 9)
    [-24.5, 1.25, -8.5, 0.62, 'timber', 1.12],
    [-29.2, 1.85, -14.8, 0.45, 'red', 1.05],
    [-25.8, 1.05, 2.4, 0.85, 'cream', 0.96],
    [-31.5, 1.65, 9.2, 0.95, 'red', 1.08],
    [-21.8, 0.95, 13.8, 0.72, 'timber', 0.92],
    [-35.0, 2.45, -2.5, 0.55, 'timber', 1.15],
    // Right snowy hillside residential cluster (Image 8 & 9)
    [24.8, 1.2, -7.8, -0.68, 'red', 1.1],
    [30.4, 1.9, -15.4, -0.48, 'timber', 1.08],
    [26.2, 1.1, 3.6, -0.82, 'timber', 0.98],
    [32.2, 1.7, 10.5, -0.92, 'cream', 1.06],
    [22.4, 0.9, 14.4, -0.65, 'red', 0.94],
    [35.8, 2.4, -1.8, -0.58, 'red', 1.14],
    // Rear elevated hillside cottages tucked between cedars & Meili foothills!
    [-19.5, 3.4, -27.5, 0.25, 'timber', 1.02],
    [20.2, 3.45, -27.8, -0.28, 'red', 1.05]
  ];

  const cottageList = [];
  cottageSpecs.forEach(([cx, cy, cz, rotY, style, sc], idx) => {
    const c = createNordicHillsideCottage(style, sc);
    c.position.set(cx, cy, cz);
    c.rotation.y = rotY;
    const styleName = style === 'red' ? '北欧红木雪屋' : style === 'cream' ? '北欧奶油雪屋' : '北欧原木雪屋';
    tagEditable(c, `🏔️ ${styleName} #${idx + 1}`);
    cottageGroup.add(c);
    cottageList.push(c);

    // Pair each hillside cottage with 1–2 snow-dusted Nordic spruce trees (Images 8 & 9!)
    const pine = createFairyPineTree({
      height: 3.4 + (idx % 3) * 1.4,
      radius: 1.1 + (idx % 2) * 0.35,
      layers: 4
    });
    pine.position.set(cx + (idx % 2 === 0 ? -2.6 : 2.6), cy - 0.15, cz + 1.4);
    cottageGroup.add(pine);
  });

  // Batch only flanking pines while keeping ALL 14 Nordic resident cottages individually selectable & editable!
  mergeStaticMeshes(cottageGroup, cottageList);
  group.add(cottageGroup);

  // 3. Image 7 — Interactive Flying Santa & 4-Reindeer Sleigh Silhouette
  //    Zero white-edge alphaTest cutout, continuous forward flight wrapping around the Snow Mountains & sweeping across the Moon!
  const sleighGroup = new THREE.Group();
  const sleighTex = createSantaSleighSilhouetteTexture();
  const sleighMat = new THREE.MeshBasicMaterial({
    map: sleighTex,
    transparent: false,
    alphaTest: 0.45,
    fog: false,
    depthWrite: true,
    side: THREE.DoubleSide
  });
  const sleighPlane = new THREE.Mesh(new THREE.PlaneGeometry(22, 6.8), sleighMat);
  sleighGroup.add(sleighPlane);

  // Shimmering golden stardust trail streaming behind Santa's sleigh
  const trailCount = 28;
  const trailPos = new Float32Array(trailCount * 3);
  for (let i = 0; i < trailCount; i++) {
    trailPos[i * 3] = -6.5 - (i / trailCount) * 14.0;
    trailPos[i * 3 + 1] = (Math.sin(i * 1.7) * 0.8) - (i / trailCount) * 1.6;
    trailPos[i * 3 + 2] = -0.2;
  }
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
  const trailMat = new THREE.PointsMaterial({
    color: 0xffe694,
    size: 0.65,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const stardustTrail = new THREE.Points(trailGeo, trailMat);
  sleighGroup.add(stardustTrail);

  // Generous invisible hitbox so double-clicking the flying sleigh silhouette is effortless!
  const hitBox = new THREE.Mesh(
    new THREE.PlaneGeometry(25, 9.5),
    new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })
  );
  sleighGroup.add(hitBox);

  tagInteractive(sleighGroup, {
    type: 'santaMoonSleigh',
    label: '🛷 绕雪山穿月飞行的圣诞老人驯鹿雪橇（双击听驯鹿欢叫与圣诞老人标志性的“吼吼吼”！）'
  });

  // Base anchor right in front of the Moon so the grand loop sweeps squarely across the Moon disk!
  const moonAnchor = new THREE.Vector3(14, 34, -62);
  let flightCurve = null;

  function buildFlightCurve(anchor) {
    // Closed scenic 3D loop:
    // Approach from upper-left sky -> sweep forward across the Moon -> curve behind & around the right/central/left Meili Snow Mountains -> climb back across the Moon!
    const ax = anchor.x;
    const ay = anchor.y;
    const az = anchor.z;
    const signLeft = ax >= 0 ? -1 : 1;
    flightCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(ax - 28, ay - 3, az + 8),
        new THREE.Vector3(ax, ay, az), // Sweeps right across the glowing Moon face!
        new THREE.Vector3(ax + 34, ay - 2, az + 12),
        new THREE.Vector3(64, 24, -42), // Wraps around the eastern snow mountain shoulder
        new THREE.Vector3(36, 33, -72), // Soars behind east Meili peak
        new THREE.Vector3(0, 41, -78), // Arches high above Kawagarbo main snow peak
        new THREE.Vector3(-40, 32, -70), // Wraps behind west snow ridge
        new THREE.Vector3(-64, 23, -44), // Circles left alpine ridge
        new THREE.Vector3(signLeft * 26, Math.max(25, ay - 6), -36)
      ],
      true
    );
  }

  buildFlightCurve(moonAnchor);
  sleighGroup.position.copy(moonAnchor);
  group.add(sleighGroup);

  const sleighState = {
    swoopTimer: 0
  };

  function setMoonAnchor(posVec) {
    // Sit slightly in front of the moon toward the town camera so it silhouettes cleanly across the moon face!
    moonAnchor.copy(posVec).multiplyScalar(0.76);
    buildFlightCurve(moonAnchor);
  }

  function triggerSleighGreet() {
    sleighState.swoopTimer = 3.2;
  }

  const _flightPos = new THREE.Vector3();
  const _flightTan = new THREE.Vector3();

  function update(dt, elapsed) {
    if (!flightCurve) return;
    // Continuous forward scenic flight wrapping around snow mountains & sweeping across the Moon (32s per loop)
    const u = ((elapsed / 32.0) % 1 + 1) % 1;
    flightCurve.getPointAt(u, _flightPos);
    flightCurve.getTangentAt(u, _flightTan);

    let boostScale = 1.0;
    if (sleighState.swoopTimer > 0) {
      sleighState.swoopTimer = Math.max(0, sleighState.swoopTimer - dt);
      const k = 1 - sleighState.swoopTimer / 3.2;
      _flightPos.y += Math.sin(k * Math.PI) * 3.4;
      boostScale = 1.0 + Math.sin(k * Math.PI) * 0.22;
      trailMat.size = 1.15;
      trailMat.opacity = 0.98;
    } else {
      trailMat.size = 0.65;
      trailMat.opacity = 0.68 + Math.sin(elapsed * 3.5) * 0.16;
    }

    sleighGroup.position.copy(_flightPos);
    sleighGroup.scale.setScalar(boostScale);

    // Orient sleigh strictly FORWARD so local +X (reindeer noses) ALWAYS leads along _flightTan!
    sleighGroup.rotation.order = 'YXZ';
    sleighGroup.rotation.y = Math.atan2(-_flightTan.z, _flightTan.x);
    sleighGroup.rotation.z = Math.atan2(_flightTan.y, Math.hypot(_flightTan.x, _flightTan.z)) * 0.65;
  }

  return {
    group,
    sculptMeshes: mountains.userData.sculptMeshes || [],
    setMoonAnchor,
    triggerSleighGreet,
    update
  };
}
