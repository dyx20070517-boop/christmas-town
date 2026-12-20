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

  // Modestly expanded alpine ridge mesh framing the Baroque Manor + Gothic Cathedral + Town!
  const geo = new THREE.PlaneGeometry(204, 50, 128, 44);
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
    const edgeFadeX = THREE.MathUtils.smoothstep(98 - Math.abs(x), 0, 12);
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
  mountainMesh.position.set(0, 1.8, -66);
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
    flank.position.set(side * 94, 0.8, -22);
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

  // 3. Full 3D Volumetric Flying Santa & 4 Articulated Galloping Reindeer Sleigh!
  //    Cinematic sine-wave undulating flight with aerodynamic curve banking, path-following
  //    galloping reindeer team, flexing golden reins, glowing bow lantern & Rudolph nose!
  const sleighSystemGroup = new THREE.Group();
  const silDarkMat = new THREE.MeshStandardMaterial({
    color: 0x161b2c,
    emissive: 0x090d18,
    emissiveIntensity: 0.25,
    roughness: 0.48,
    metalness: 0.24
  });
  const silCrimsonMat = new THREE.MeshStandardMaterial({
    color: 0x6e1824,
    emissive: 0x2a070c,
    emissiveIntensity: 0.30,
    roughness: 0.52
  });
  const silGoldMat = new THREE.MeshStandardMaterial({
    color: 0xe6be5c,
    emissive: 0x7c5410,
    emissiveIntensity: 0.52,
    roughness: 0.24,
    metalness: 0.85
  });
  const silFurMat = new THREE.MeshStandardMaterial({
    color: 0xd9dce6,
    roughness: 0.80
  });
  const rudolphNoseMat = new THREE.MeshBasicMaterial({ color: 0xff3b3b });

  // Local convention: +X = forward direction of flight, +Y = up, +Z = right wing
  const sleighBody = new THREE.Group();
  // Classic curved sleigh side profile extruded in 3D
  const sleighProfile = new THREE.Shape();
  sleighProfile.moveTo(-2.6, 0.3);
  sleighProfile.lineTo(2.0, 0.3);
  sleighProfile.quadraticCurveTo(3.2, 0.65, 2.8, 1.55);
  sleighProfile.quadraticCurveTo(2.1, 1.35, 1.3, 1.15);
  sleighProfile.lineTo(-0.8, 1.15);
  sleighProfile.quadraticCurveTo(-2.2, 1.55, -2.9, 2.55);
  sleighProfile.quadraticCurveTo(-3.4, 1.55, -2.6, 0.3);
  const sideGeo = new THREE.ExtrudeGeometry(sleighProfile, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 2
  });
  [-0.95, 0.79].forEach((sz) => {
    const sideWall = new THREE.Mesh(sideGeo, silCrimsonMat);
    sideWall.position.z = sz;
    sleighBody.add(sideWall);
  });
  // Sleigh floor, backrest & front dashboard
  const floorDeck = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.22, 1.9), silDarkMat);
  floorDeck.position.set(-0.2, 0.38, 0);
  const backPanel = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.95, 1.9), silCrimsonMat);
  backPanel.position.set(-2.55, 1.45, 0);
  backPanel.rotation.z = 0.24;
  const goldTrimTop = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.10, 2.02), silGoldMat);
  goldTrimTop.position.set(-0.25, 1.18, 0);
  sleighBody.add(floorDeck, backPanel, goldTrimTop);

  // Twin curved golden sleigh runners underneath
  [-0.86, 0.86].forEach((rz) => {
    const runCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-3.0, -0.18, rz),
      new THREE.Vector3(-1.4, -0.22, rz),
      new THREE.Vector3(1.5, -0.22, rz),
      new THREE.Vector3(3.1, 0.28, rz),
      new THREE.Vector3(3.45, 0.92, rz)
    ]);
    sleighBody.add(new THREE.Mesh(new THREE.TubeGeometry(runCurve, 18, 0.09, 8, false), silGoldMat));
    [-1.4, 1.2].forEach((sx) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.56, 6), silGoldMat);
      strut.position.set(sx, 0.08, rz);
      sleighBody.add(strut);
    });
  });

  // Overflowing 3D Toy Sack & Gift Boxes behind Santa
  const sack = new THREE.Mesh(new THREE.DodecahedronGeometry(0.88, 1), silDarkMat);
  sack.scale.set(1.05, 1.22, 0.96);
  sack.position.set(-1.55, 1.45, -0.15);
  const gift1 = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.58, 0.65), silCrimsonMat);
  gift1.position.set(-1.25, 1.35, 0.52);
  gift1.rotation.set(0.15, 0.4, -0.1);
  const gift2 = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.55), silGoldMat);
  gift2.position.set(-1.85, 1.98, 0.25);
  gift2.rotation.z = 0.25;
  sleighBody.add(sack, gift1, gift2);

  // 3D Sculpted Santa Claus with animated waving right arm!
  const santa = new THREE.Group();
  santa.position.set(0.35, 0.95, 0);
  const santaTorso = new THREE.Mesh(new THREE.CapsuleGeometry(0.52, 0.55, 8, 12), silCrimsonMat);
  santaTorso.position.y = 0.55;
  const santaHead = new THREE.Mesh(new THREE.SphereGeometry(0.38, 12, 10), silDarkMat);
  santaHead.position.y = 1.25;
  const santaBeard = new THREE.Mesh(new THREE.SphereGeometry(0.34, 10, 8), silFurMat);
  santaBeard.scale.set(0.95, 1.15, 0.90);
  santaBeard.position.set(0.24, 1.06, 0);
  const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.08, 6, 12), silFurMat);
  hatBrim.rotation.x = Math.PI / 2;
  hatBrim.position.y = 1.48;
  const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.72, 10), silCrimsonMat);
  hatCone.position.set(-0.18, 1.82, 0);
  hatCone.rotation.z = 0.52;
  const hatPom = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), silFurMat);
  hatPom.position.set(-0.44, 2.10, 0);
  // Left arm holding reins forward
  const armL = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.58, 6, 8), silCrimsonMat);
  armL.position.set(0.45, 0.82, -0.45);
  armL.rotation.z = -1.1;
  // Right arm waving joyfully!
  const santaWaveArm = new THREE.Group();
  santaWaveArm.position.set(0.15, 1.0, 0.52);
  const armR = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.62, 6, 8), silCrimsonMat);
  armR.position.set(0.15, 0.38, 0.08);
  armR.rotation.z = -0.35;
  santaWaveArm.add(armR);
  santa.add(santaTorso, santaHead, santaBeard, hatBrim, hatCone, hatPom, armL, santaWaveArm);
  sleighBody.add(santa);

  // Warm glowing brass bow lantern on sleigh prow
  const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe49c }));
  lantern.position.set(2.85, 1.55, 0);
  sleighBody.add(lantern);
  if (haloTexture) {
    const lanHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd268, transparent: true, opacity: 0.75, depthWrite: false })
    );
    lanHalo.scale.set(3.2, 3.2, 1);
    lanHalo.position.copy(lantern.position);
    sleighBody.add(lanHalo);
  }

  // Generous invisible hitbox moving with Santa's sleigh for effortless double-click!
  const hitBox = new THREE.Mesh(
    new THREE.BoxGeometry(10, 6, 5),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  hitBox.position.set(0.5, 1.2, 0);
  sleighBody.add(hitBox);
  tagInteractive(sleighBody, {
    type: 'santaMoonSleigh',
    label: '🛷 3D 圣诞老人驯鹿雪橇（双击听驯鹿欢叫与圣诞老人标志性的“吼吼吼”！）'
  });
  sleighSystemGroup.add(sleighBody);

  // Build 4 Individually Articulated 3D Galloping Reindeer!
  function build3DReindeer(isRudolph = false) {
    const rg = new THREE.Group();
    // Tapered barrel torso (+X forward)
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.46, 1.38, 8, 12), silDarkMat);
    torso.rotation.z = Math.PI / 2;
    torso.position.set(0, 0.25, 0);
    // Arched neck & sculpted head/muzzle
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.34, 0.92, 10), silDarkMat);
    neck.position.set(0.95, 0.78, 0);
    neck.rotation.z = -0.58;
    const head = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.44, 6, 10), silDarkMat);
    head.rotation.z = Math.PI / 2 - 0.18;
    head.position.set(1.42, 1.15, 0);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.42, 6), silDarkMat);
    tail.position.set(-1.12, 0.45, 0);
    tail.rotation.z = 0.85;
    // Golden harness collar
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.065, 6, 12), silGoldMat);
    collar.rotation.y = Math.PI / 2;
    collar.rotation.x = 0.35;
    collar.position.set(0.68, 0.42, 0);
    rg.add(torso, neck, head, tail, collar);

    // Branched 3D multi-tine antlers
    [-0.14, 0.14].forEach((az) => {
      const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.052, 0.98, 6), silDarkMat);
      beam.position.set(1.22, 1.62, az * 1.9);
      beam.rotation.z = 0.42;
      beam.rotation.x = az > 0 ? 0.45 : -0.45;
      const tine1 = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.035, 0.45, 5), silDarkMat);
      tine1.position.set(1.36, 1.72, az * 2.5);
      tine1.rotation.z = -0.45;
      const tine2 = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.03, 0.38, 5), silDarkMat);
      tine2.position.set(1.06, 1.88, az * 2.8);
      tine2.rotation.z = -0.25;
      rg.add(beam, tine1, tine2);
    });

    // Rudolph glowing red nose beacon!
    if (isRudolph) {
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), rudolphNoseMat);
      nose.position.set(1.78, 1.12, 0);
      rg.add(nose);
      if (haloTexture) {
        const nh = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: haloTexture, color: 0xff4242, transparent: true, opacity: 0.92, depthWrite: false })
        );
        nh.scale.set(2.8, 2.8, 1);
        nh.position.copy(nose.position);
        rg.add(nh);
      }
    }

    // 4 Individually Pivoted Galloping Legs
    const legs = {};
    [
      { key: 'fl', x: 0.68, z: -0.28 },
      { key: 'fr', x: 0.68, z: 0.28 },
      { key: 'bl', x: -0.68, z: -0.28 },
      { key: 'br', x: -0.68, z: 0.28 }
    ].forEach((cfg) => {
      const pivot = new THREE.Group();
      pivot.position.set(cfg.x, 0.05, cfg.z);
      const legMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.88, 5, 8), silDarkMat);
      legMesh.position.y = -0.46;
      pivot.add(legMesh);
      rg.add(pivot);
      legs[cfg.key] = pivot;
    });

    rg.scale.setScalar(1.08);
    rg.userData = { legs };
    return rg;
  }

  const reindeerTeam = [];
  for (let i = 0; i < 4; i++) {
    const r = build3DReindeer(i === 3);
    tagInteractive(r, {
      type: 'santaMoonSleigh',
      label: '🛷 3D 圣诞老人驯鹿雪橇（双击听驯鹿欢叫与圣诞老人标志性的“吼吼吼”！）'
    });
    sleighSystemGroup.add(r);
    reindeerTeam.push(r);
  }

  // Dynamic flexing golden reins linking Santa's hands through all 4 reindeer collars!
  const REIN_PTS = 5;
  const reinPositionsL = new Float32Array(REIN_PTS * 3);
  const reinPositionsR = new Float32Array(REIN_PTS * 3);
  const reinGeoL = new THREE.BufferGeometry();
  const reinGeoR = new THREE.BufferGeometry();
  reinGeoL.setAttribute('position', new THREE.BufferAttribute(reinPositionsL, 3));
  reinGeoR.setAttribute('position', new THREE.BufferAttribute(reinPositionsR, 3));
  const reinMat = new THREE.LineBasicMaterial({ color: 0xffe288, transparent: true, opacity: 0.88 });
  sleighSystemGroup.add(new THREE.Line(reinGeoL, reinMat), new THREE.Line(reinGeoR, reinMat));

  // Waving 44-particle golden stardust wake trailing behind the sleigh runners
  const TRAIL_COUNT = 44;
  const trailPos = new Float32Array(TRAIL_COUNT * 3);
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
  const trailMat = new THREE.PointsMaterial({
    color: 0xffe694,
    size: 0.72,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const stardustTrail = new THREE.Points(trailGeo, trailMat);
  sleighSystemGroup.add(stardustTrail);

  // Base anchor right in front of the Moon so the grand loop sweeps squarely across the Moon disk!
  const moonAnchor = new THREE.Vector3(14, 34, -62);
  let flightCurve = null;

  function buildFlightCurve(anchor) {
    const ax = anchor.x;
    const ay = anchor.y;
    const az = anchor.z;
    const signLeft = ax >= 0 ? -1 : 1;
    flightCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(ax - 32, ay - 5, az + 10),
        new THREE.Vector3(ax - 12, ay + 2, az + 3),
        new THREE.Vector3(ax + 4, ay - 1, az),       // Swoops right across the glowing Moon face!
        new THREE.Vector3(ax + 34, ay + 4, az + 12),
        new THREE.Vector3(64, 24, -42),
        new THREE.Vector3(38, 35, -72),
        new THREE.Vector3(0, 42, -78),
        new THREE.Vector3(-40, 32, -70),
        new THREE.Vector3(-64, 23, -44),
        new THREE.Vector3(signLeft * 26, Math.max(25, ay - 7), -34)
      ],
      true
    );
  }

  buildFlightCurve(moonAnchor);
  group.add(sleighSystemGroup);

  const sleighState = {
    swoopTimer: 0
  };

  function setMoonAnchor(posVec) {
    moonAnchor.copy(posVec).multiplyScalar(0.76);
    buildFlightCurve(moonAnchor);
  }

  function triggerSleighGreet() {
    sleighState.swoopTimer = 3.2;
  }

  const _fPos = new THREE.Vector3();
  const _fTan = new THREE.Vector3();
  const _fNextTan = new THREE.Vector3();
  const _fRight = new THREE.Vector3();
  const _fUp = new THREE.Vector3();
  const _worldUp = new THREE.Vector3(0, 1, 0);
  const _orientMat = new THREE.Matrix4();
  const _tmpOffset = new THREE.Vector3();

  function sampleFlightPose(uRaw, elapsed, wavePhase, outPos, outMat) {
    const u = ((uRaw % 1) + 1) % 1;
    flightCurve.getPointAt(u, outPos);
    flightCurve.getTangentAt(u, _fTan).normalize();
    flightCurve.getTangentAt(((u + 0.015) % 1 + 1) % 1, _fNextTan).normalize();

    // Organic cinematic multi-wave swoop & galloping undulation!
    const waveY = Math.sin(elapsed * 1.4 + wavePhase) * 2.1 + Math.cos(elapsed * 0.58 + wavePhase * 0.5) * 1.15;
    outPos.y += waveY;
    const waveDeriv = Math.cos(elapsed * 1.4 + wavePhase) * 0.24;

    _fRight.crossVectors(_fTan, _worldUp).normalize();
    _fUp.crossVectors(_fRight, _fTan).normalize();

    // Dynamic aerodynamic banking into horizontal curves!
    const turnCurv = _fNextTan.clone().sub(_fTan).dot(_fRight);
    const bankAngle = THREE.MathUtils.clamp(-turnCurv * 3.2, -0.46, 0.46);
    if (Math.abs(bankAngle) > 0.004) {
      _fRight.applyAxisAngle(_fTan, bankAngle);
      _fUp.applyAxisAngle(_fTan, bankAngle);
    }
    // Gentle pitch matching vertical wave velocity
    _fTan.y += waveDeriv;
    _fTan.normalize();
    _fUp.crossVectors(_fRight, _fTan).normalize();
    // Basis: local +X = forward (_fTan), +Y = up (_fUp), +Z = right (_fRight)
    outMat.makeBasis(_fTan, _fUp, _fRight);
  }

  function update(dt, elapsed) {
    if (!flightCurve) return;
    const baseU = ((elapsed / 32.0) % 1 + 1) % 1;
    let boostY = 0;
    let boostScale = 1.0;

    if (sleighState.swoopTimer > 0) {
      sleighState.swoopTimer = Math.max(0, sleighState.swoopTimer - dt);
      const k = 1 - sleighState.swoopTimer / 3.2;
      boostY = Math.sin(k * Math.PI) * 3.6;
      boostScale = 1.0 + Math.sin(k * Math.PI) * 0.16;
      trailMat.size = 1.25;
      trailMat.opacity = 0.98;
    } else {
      trailMat.size = 0.72;
      trailMat.opacity = 0.68 + Math.sin(elapsed * 3.5) * 0.16;
    }

    // 1. Update 3D Santa Sleigh pose + waving arm!
    sampleFlightPose(baseU, elapsed, 0.0, _fPos, _orientMat);
    _fPos.y += boostY;
    sleighBody.position.copy(_fPos);
    sleighBody.quaternion.setFromRotationMatrix(_orientMat);
    sleighBody.scale.setScalar(boostScale);
    santaWaveArm.rotation.z = -0.35 + Math.sin(elapsed * 5.2) * 0.35;

    reinPositionsL[0] = _fPos.x + _fRight.x * -0.42 + _fUp.x * 1.45;
    reinPositionsL[1] = _fPos.y + _fRight.y * -0.42 + _fUp.y * 1.45;
    reinPositionsL[2] = _fPos.z + _fRight.z * -0.42 + _fUp.z * 1.45;
    reinPositionsR[0] = _fPos.x + _fRight.x * 0.42 + _fUp.x * 1.45;
    reinPositionsR[1] = _fPos.y + _fRight.y * 0.42 + _fUp.y * 1.45;
    reinPositionsR[2] = _fPos.z + _fRight.z * 0.42 + _fUp.z * 1.45;

    // 2. Update 4 Independently Path-Following Galloping 3D Reindeer!
    for (let i = 0; i < reindeerTeam.length; i++) {
      const rObj = reindeerTeam[i];
      const ru = baseU + (i + 1) * 0.0175;
      sampleFlightPose(ru, elapsed, -(i + 1) * 0.42, _fPos, _orientMat);
      const strideBob = Math.sin(elapsed * 5.8 - i * 0.85) * 0.32;
      _fPos.y += boostY + strideBob;
      _tmpOffset.copy(_fRight).multiplyScalar(i % 2 === 0 ? -0.55 : 0.55);
      _fPos.add(_tmpOffset);

      rObj.position.copy(_fPos);
      rObj.quaternion.setFromRotationMatrix(_orientMat);
      rObj.scale.setScalar(boostScale * (1.06 + i * 0.02));

      // Realistic bounding quadruped gallop cycle
      const ph = elapsed * 6.8 - i * 0.9;
      const fAng = Math.sin(ph) * 0.72;
      const bAng = -Math.sin(ph + 0.65) * 0.72;
      const legs = rObj.userData.legs;
      legs.fl.rotation.z = fAng + 0.15;
      legs.fr.rotation.z = fAng - 0.12;
      legs.bl.rotation.z = bAng - 0.18;
      legs.br.rotation.z = bAng + 0.15;

      const ri3 = (i + 1) * 3;
      reinPositionsL[ri3] = _fPos.x + _fRight.x * -0.35 + _fUp.x * 0.45;
      reinPositionsL[ri3 + 1] = _fPos.y + _fRight.y * -0.35 + _fUp.y * 0.45;
      reinPositionsL[ri3 + 2] = _fPos.z + _fRight.z * -0.35 + _fUp.z * 0.45;
      reinPositionsR[ri3] = _fPos.x + _fRight.x * 0.35 + _fUp.x * 0.45;
      reinPositionsR[ri3 + 1] = _fPos.y + _fRight.y * 0.35 + _fUp.y * 0.45;
      reinPositionsR[ri3 + 2] = _fPos.z + _fRight.z * 0.35 + _fUp.z * 0.45;
    }
    reinGeoL.attributes.position.needsUpdate = true;
    reinGeoR.attributes.position.needsUpdate = true;

    // 3. Dynamic Waving Stardust Wake trailing behind the sleigh!
    const tArr = trailGeo.attributes.position.array;
    for (let k = 0; k < TRAIL_COUNT; k++) {
      const tu = baseU - (k + 1) * 0.0028;
      sampleFlightPose(tu, elapsed, (k + 1) * 0.06, _fPos, _orientMat);
      const t3 = k * 3;
      tArr[t3] = _fPos.x + Math.sin(elapsed * 3.0 + k * 0.9) * 0.8;
      tArr[t3 + 1] = _fPos.y + boostY + Math.cos(elapsed * 2.4 + k * 1.1) * 0.65 - 0.15;
      tArr[t3 + 2] = _fPos.z + Math.cos(elapsed * 2.8 + k * 0.7) * 0.8;
    }
    trailGeo.attributes.position.needsUpdate = true;
  }

  return {
    group,
    sculptMeshes: mountains.userData.sculptMeshes || [],
    setMoonAnchor,
    triggerSleighGreet,
    update
  };
}
