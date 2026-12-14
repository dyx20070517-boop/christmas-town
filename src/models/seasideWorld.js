import * as THREE from 'three';
import { createFairyPineTree, tagEditable, tagInteractive } from './helpers.js?v=202612071825';
import { addSnowCap, createRoundedBoxGeo, createTaperedCurveGeo } from './proModelingKit.js?v=202612080135';

function createOceanWaveTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#1b6480';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle depth ripples & sunlit wave crests matching the turquoise Nordic sea in the reference photos
  for (let row = 0; row < 48; row++) {
    const y = (row / 48) * 512;
    ctx.strokeStyle = row % 2 === 0 ? 'rgba(210, 244, 255, 0.22)' : 'rgba(10, 48, 68, 0.26)';
    ctx.lineWidth = row % 3 === 0 ? 2.4 : 1.5;
    ctx.beginPath();
    for (let x = 0; x <= 512; x += 16) {
      const wy = y + Math.sin((x / 512) * Math.PI * 4 + row * 0.9) * 3.5;
      if (x === 0) ctx.moveTo(x, wy);
      else ctx.lineTo(x, wy);
    }
    ctx.stroke();
  }

  for (let i = 0; i < 220; i++) {
    const gx = (i * 97.3) % 512;
    const gy = (i * 151.7) % 512;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255, 252, 240, 0.24)' : 'rgba(164, 230, 252, 0.16)';
    ctx.fillRect(gx, gy, 14 + (i % 18), 1.8);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(22, 10);
  return tex;
}

function createClapboardBlueTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#7bb4dc';
  ctx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 16) {
    ctx.fillStyle = 'rgba(22, 52, 82, 0.18)';
    ctx.fillRect(x, 0, 2, 256);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.fillRect(x + 2, 0, 2, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  return tex;
}

/**
 * Builds the Iconic Pastel-Blue Nordic Coastal Christmas Cottage from Reference Photos 1 & 2:
 * - Sky-blue vertical clapboard walls, crisp white trim & corner posts
 * - Snow-blanketed steep gable roof with glowing eaves fairy lights
 * - Bright warm golden multi-pane windows + semi-circular attic fanlight
 * - White balustraded coastal porch & stairs + glowing porch lantern
 * - Miniature Santa & 3-Reindeer Sleigh perched cleanly on the snowy roof ridge!
 * - Decorated coastal Christmas tree with glowing golden 5-pointed star beside the porch!
 */
function createCoastalBlueCottage(clapboardTex, haloTexture, scale = 1.0) {
  const cottage = new THREE.Group();
  const blueWallMat = new THREE.MeshStandardMaterial({ map: clapboardTex, roughness: 0.72 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0xf7faff, roughness: 0.56 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0xf2f7ff, roughness: 0.85 });
  const warmWindowMat = new THREE.MeshStandardMaterial({
    color: 0xffe4a4,
    emissive: 0xffba42,
    emissiveIntensity: 1.78,
    roughness: 0.2
  });
  const fairyBulbMat = new THREE.MeshStandardMaterial({
    color: 0xfff5d4,
    emissive: 0xffcc58,
    emissiveIntensity: 2.35
  });
  const sleighRedMat = new THREE.MeshStandardMaterial({ color: 0xc4222c, roughness: 0.48 });
  const deerMat = new THREE.MeshStandardMaterial({ color: 0x9b643a, roughness: 0.65 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf2c94c, metalness: 0.72, roughness: 0.28 });

  const w = 4.4;
  const h = 2.6;
  const d = 4.0;

  // Main blue body + snowy stone foundation
  const basePlinth = new THREE.Mesh(createRoundedBoxGeo(w + 0.3, 0.5, d + 0.3, 0.08, 1), roofMat);
  basePlinth.position.y = 0.25;
  const body = new THREE.Mesh(createRoundedBoxGeo(w, h, d, 0.06, 1), blueWallMat);
  body.position.y = h * 0.5 + 0.45;
  body.castShadow = true;
  body.receiveShadow = true;
  cottage.add(basePlinth, body);

  // Corner white trim boards
  [-w * 0.49, w * 0.49].forEach((cx) => {
    [-d * 0.49, d * 0.49].forEach((cz) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, h, 0.14), trimMat);
      post.position.set(cx, h * 0.5 + 0.45, cz);
      cottage.add(post);
    });
  });

  // Front & back triangular blue gables (using extruded custom buffer or tapered prisms)
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-w * 0.5, 0);
  gableShape.lineTo(w * 0.5, 0);
  gableShape.lineTo(0, 2.05);
  gableShape.closePath();
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: d, bevelEnabled: false });
  gableGeo.translate(0, 0, -d * 0.5);
  const gableMesh = new THREE.Mesh(gableGeo, blueWallMat);
  gableMesh.position.y = h + 0.45;
  cottage.add(gableMesh);

  // Steep Snow-Covered Pitched Roof Wings
  const slopeLen = Math.hypot(w * 0.5 + 0.42, 2.15);
  const slopeAng = Math.atan2(2.15, w * 0.5 + 0.15);
  [-1, 1].forEach((side) => {
    const roofPanel = new THREE.Mesh(createRoundedBoxGeo(slopeLen, 0.18, d + 0.56, 0.05, 1), roofMat);
    roofPanel.position.set(side * (w * 0.27), h + 1.48, 0);
    roofPanel.rotation.z = -side * slopeAng;
    roofPanel.castShadow = true;
    cottage.add(roofPanel);
  });
  // White fascia edge trim & twinkling warm eaves fairy lights on BOTH front (+Z) and sea-facing (-Z) gables!
  [-d * 0.5 - 0.26, d * 0.5 + 0.26].forEach((ez) => {
    for (let k = 0; k <= 8; k++) {
      const t = k / 8;
      [-1, 1].forEach((side) => {
        const bx = side * THREE.MathUtils.lerp(0.05, w * 0.54, t);
        const by = THREE.MathUtils.lerp(h + 2.48, h + 0.42, t);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.048, 6, 6), fairyBulbMat);
        bulb.position.set(bx, by, ez);
        cottage.add(bulb);
      });
    }
  });
  addSnowCap(cottage, { x: 0, y: h + 2.52, z: 0, w: 0.45, h: 0.12, d: d + 0.4 });

  // Chimney
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.35, 0.42), new THREE.MeshStandardMaterial({ color: 0x5c6878, roughness: 0.78 }));
  chimney.position.set(1.05, h + 2.15, -0.75);
  cottage.add(chimney);

  // Warm Glowing Multi-Pane Windows + Semicircular Attic Fanlight on BOTH front (+Z) & back (-Z)!
  [-d * 0.5 - 0.03, d * 0.5 + 0.03].forEach((wz, faceIdx) => {
    const zSign = faceIdx === 0 ? -1 : 1;
    // Attic rectangular warm window + crescent fanlight above
    const atticWin = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.86, 0.08), warmWindowMat);
    atticWin.position.set(0, h + 0.92, wz);
    const atticFrame = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.98, 0.05), trimMat);
    atticFrame.position.set(0, h + 0.92, wz - zSign * 0.02);
    const fanlight = new THREE.Mesh(new THREE.CircleGeometry(0.32, 14, 0, Math.PI), warmWindowMat);
    fanlight.position.set(0, h + 1.54, wz + zSign * 0.03);
    if (zSign < 0) fanlight.rotation.y = Math.PI;
    cottage.add(atticFrame, atticWin, fanlight);

    // Lower main glowing window + doorway glow
    const lowerWin = new THREE.Mesh(new THREE.BoxGeometry(1.08, 0.94, 0.08), warmWindowMat);
    lowerWin.position.set(0.88, 1.72, wz);
    const lowerFrame = new THREE.Mesh(new THREE.BoxGeometry(1.22, 1.06, 0.05), trimMat);
    lowerFrame.position.set(0.88, 1.72, wz - zSign * 0.02);
    const doorGlass = new THREE.Mesh(new THREE.BoxGeometry(0.76, 1.38, 0.08), warmWindowMat);
    doorGlass.position.set(-0.78, 1.52, wz);
    const doorFrame = new THREE.Mesh(new THREE.BoxGeometry(0.94, 1.52, 0.05), trimMat);
    doorFrame.position.set(-0.78, 1.52, wz - zSign * 0.02);
    cottage.add(lowerFrame, lowerWin, doorFrame, doorGlass);

    // Warm sconce lantern beside the porch door
    const sconce = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), fairyBulbMat);
    sconce.position.set(-0.22, 1.88, wz + zSign * 0.08);
    cottage.add(sconce);
  });

  // Side windows looking toward neighboring coves
  [-w * 0.5 - 0.03, w * 0.5 + 0.03].forEach((wx) => {
    const sw = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.92, 1.12), warmWindowMat);
    sw.position.set(wx, 1.72, 0);
    cottage.add(sw);
  });

  // Crisp White Balustraded Coastal Porch Deck (+Z facing town/beach & -Z veranda)
  const deck = new THREE.Mesh(createRoundedBoxGeo(w + 0.5, 0.16, 1.35, 0.04, 1), trimMat);
  deck.position.set(0, 0.55, d * 0.5 + 0.62);
  cottage.add(deck);
  for (let p = -4; p <= 4; p++) {
    const bal = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.62, 6), trimMat);
    bal.position.set(p * 0.52, 0.94, d * 0.5 + 1.24);
    cottage.add(bal);
  }
  const topRail = new THREE.Mesh(new THREE.BoxGeometry(w + 0.45, 0.07, 0.08), trimMat);
  topRail.position.set(0, 1.26, d * 0.5 + 1.24);
  cottage.add(topRail);

  // Signature Photo Detail #1: Miniature Santa & 3-Reindeer Sleigh perched along the roof ridge!
  const roofSleigh = new THREE.Group();
  roofSleigh.position.set(-0.4, h + 2.66, 0.35);
  const sBody = new THREE.Mesh(createRoundedBoxGeo(0.56, 0.24, 0.28, 0.05, 1), sleighRedMat);
  const santaBall = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), sleighRedMat);
  santaBall.position.set(-0.1, 0.18, 0);
  const santaHead = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), trimMat);
  santaHead.position.set(-0.1, 0.34, 0);
  roofSleigh.add(sBody, santaBall, santaHead);
  [0.52, 0.96, 1.40].forEach((dx) => {
    const deer = new THREE.Group();
    deer.position.set(dx, 0.06, 0);
    const db = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.18, 4, 6), deerMat);
    db.rotation.z = Math.PI / 2;
    const dh = new THREE.Mesh(new THREE.SphereGeometry(0.055, 6, 6), deerMat);
    dh.position.set(0.11, 0.09, 0);
    deer.add(db, dh);
    roofSleigh.add(deer);
  });
  cottage.add(roofSleigh);

  // Signature Photo Detail #2: Snow-Dusted Coastal Christmas Tree with Glowing Star beside the Cottage!
  const treeLights = [];
  const coastalTree = createFairyPineTree({
    height: 4.5,
    radius: 1.55,
    layers: 5,
    decorated: true,
    lightsBucket: treeLights,
    haloTexture
  });
  coastalTree.position.set(-w * 0.5 - 1.35, 0.1, d * 0.45);
  const starTop = new THREE.Mesh(new THREE.OctahedronGeometry(0.24, 0), fairyBulbMat);
  starTop.position.set(-w * 0.5 - 1.35, 4.78, d * 0.45);
  cottage.add(coastalTree, starTop);

  // Cozy PointLight spilling golden light onto the porch snow
  const porchGlow = new THREE.PointLight(0xffcb78, 2.2, 12, 1.5);
  porchGlow.position.set(0, 1.9, d * 0.5 + 0.95);
  cottage.add(porchGlow);

  cottage.scale.setScalar(scale);
  return cottage;
}

/**
 * Builds a Sculpted 3D Breaching Humpback Whale (`座头鲸`)!
 */
function createHumpbackWhale() {
  const whale = new THREE.Group();
  const dorsalMat = new THREE.MeshStandardMaterial({
    color: 0x203b58,
    roughness: 0.32,
    metalness: 0.16,
    side: THREE.DoubleSide
  });
  const bellyMat = new THREE.MeshStandardMaterial({ color: 0xdfeaf4, roughness: 0.45 });

  // Streamlined curved tapered torso (nose at +Z, tail fluke at -Z)
  const bodyGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0, 0.05, 4.8),
      new THREE.Vector3(0, 0.42, 2.4),
      new THREE.Vector3(0, 0.48, 0.0),
      new THREE.Vector3(0, 0.22, -2.5),
      new THREE.Vector3(0, 0.0, -5.0)
    ],
    (t) => {
      if (t < 0.25) return THREE.MathUtils.lerp(0.26, 1.25, t / 0.25);
      if (t < 0.52) return THREE.MathUtils.lerp(1.25, 1.05, (t - 0.25) / 0.27);
      return THREE.MathUtils.lerp(1.05, 0.18, (t - 0.52) / 0.48);
    },
    26,
    14
  );
  const bodyMesh = new THREE.Mesh(bodyGeo, dorsalMat);
  whale.add(bodyMesh);

  // Cream ventral belly throat-pleat keel
  const bellyMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.86, 4.4, 8, 12), bellyMat);
  bellyMesh.rotation.x = Math.PI / 2;
  bellyMesh.scale.set(0.95, 0.62, 1);
  bellyMesh.position.set(0, -0.26, 1.0);
  whale.add(bellyMesh);

  // Long graceful humpback pectoral flippers
  [-1, 1].forEach((side) => {
    const finGeo = createTaperedCurveGeo(
      [
        new THREE.Vector3(side * 0.9, -0.1, 1.3),
        new THREE.Vector3(side * 2.5, -0.35, 0.5),
        new THREE.Vector3(side * 3.8, -0.45, -0.4)
      ],
      (t) => THREE.MathUtils.lerp(0.36, 0.07, t),
      10,
      8
    );
    const fin = new THREE.Mesh(finGeo, dorsalMat);
    fin.scale.y = 0.28;
    whale.add(fin);
  });

  // Wide notched horizontal tail flukes
  [-1, 1].forEach((side) => {
    const fluke = new THREE.Mesh(createRoundedBoxGeo(1.75, 0.14, 0.95, 0.05, 1), dorsalMat);
    fluke.position.set(side * 0.86, 0.02, -5.25);
    fluke.rotation.y = side * -0.34;
    whale.add(fluke);
  });

  // Small dorsal bump
  const dorsalBump = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.65, 8), dorsalMat);
  dorsalBump.position.set(0, 1.02, -1.6);
  dorsalBump.rotation.x = -0.5;
  whale.add(dorsalBump);

  return whale;
}

/**
 * Builds a Sleek Sculpted 3D Leaping Dolphin (`跃海小海豚`)!
 */
function createLeapingDolphin() {
  const dolphin = new THREE.Group();
  const backMat = new THREE.MeshStandardMaterial({
    color: 0x3b76a8,
    roughness: 0.24,
    metalness: 0.22,
    side: THREE.DoubleSide
  });
  const bellyMat = new THREE.MeshStandardMaterial({ color: 0xeaf4fc, roughness: 0.35 });

  const bodyGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0, -0.05, 1.75),
      new THREE.Vector3(0, 0.12, 1.05),
      new THREE.Vector3(0, 0.22, 0.15),
      new THREE.Vector3(0, 0.08, -0.85),
      new THREE.Vector3(0, -0.04, -1.65)
    ],
    (t) => {
      if (t < 0.2) return THREE.MathUtils.lerp(0.06, 0.32, t / 0.2);
      if (t < 0.45) return THREE.MathUtils.lerp(0.32, 0.38, (t - 0.2) / 0.25);
      return THREE.MathUtils.lerp(0.38, 0.06, (t - 0.45) / 0.55);
    },
    20,
    12
  );
  dolphin.add(new THREE.Mesh(bodyGeo, backMat));

  // Pale underside
  const belly = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 1.1, 6, 10), bellyMat);
  belly.rotation.x = Math.PI / 2;
  belly.scale.set(0.9, 0.55, 1);
  belly.position.set(0, -0.04, 0.35);
  dolphin.add(belly);

  // Curved dorsal fin
  const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.48, 8), backMat);
  dorsal.position.set(0, 0.46, -0.05);
  dorsal.rotation.x = -0.45;
  dorsal.scale.x = 0.28;
  dolphin.add(dorsal);

  // Side flippers & tail flukes
  [-1, 1].forEach((side) => {
    const flipper = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.05, 0.22), backMat);
    flipper.position.set(side * 0.36, -0.05, 0.45);
    flipper.rotation.y = side * -0.45;
    flipper.rotation.z = side * -0.35;
    const fluke = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.04, 0.24), backMat);
    fluke.position.set(side * 0.22, -0.04, -1.72);
    fluke.rotation.y = side * -0.32;
    dolphin.add(flipper, fluke);
  });

  return dolphin;
}

/**
 * Builds the Northern Ocean Behind the Mountains, 3 Pastel-Blue Coastal Christmas Cottages
 * (per both Reference Images), Breaching Whale, and 3 Leaping Dolphins!
 */
export function createSeasideWorld(haloTexture) {
  const group = new THREE.Group();

  // 1. Expansive Sparkling Northern Ocean spanning seamlessly behind the Snow Mountains
  const waveTex = createOceanWaveTexture();
  waveTex.repeat.set(34, 15);
  const oceanMat = new THREE.MeshStandardMaterial({
    map: waveTex,
    color: 0xffffff,
    roughness: 0.22,
    metalness: 0.32
  });
  const oceanMesh = new THREE.Mesh(new THREE.PlaneGeometry(680, 260, 1, 1), oceanMat);
  oceanMesh.rotation.x = -Math.PI / 2;
  oceanMesh.position.set(0, -0.35, -200);
  oceanMesh.receiveShadow = true;
  group.add(oceanMesh);

  // Undulating Natural Snowy Coastal Peninsula & Soft Shoreline Coves (zero sharp straight edges!)
  const coastSnowMat = new THREE.MeshStandardMaterial({ color: 0xeef5ff, roughness: 0.88 });
  const shoreGeo = new THREE.PlaneGeometry(240, 34, 72, 14);
  shoreGeo.rotateX(-Math.PI / 2);
  const sPos = shoreGeo.attributes.position;
  for (let i = 0; i < sPos.count; i++) {
    const sx = sPos.getX(i);
    const sz = sPos.getZ(i);
    // Gentle curved bays extending toward -Z
    const bayWave = Math.sin(sx * 0.045) * 4.2 + Math.cos(sx * 0.11) * 1.8;
    const zNorm = THREE.MathUtils.clamp((sz - (-17 + bayWave)) / 30, 0, 1);
    const y = THREE.MathUtils.lerp(-1.1, 0.55, zNorm) + Math.sin(sx * 0.08 + sz * 0.12) * 0.22 * zNorm;
    sPos.setY(i, y);
  }
  shoreGeo.computeVertexNormals();
  const coastalRidge = new THREE.Mesh(shoreGeo, coastSnowMat);
  coastalRidge.position.set(0, 0.0, -84);
  coastalRidge.receiveShadow = true;
  group.add(coastalRidge);

  // 2. Three Pastel Sky-Blue Coastal Christmas Cottages overlooking the Sea (Images 1 & 2!)
  const clapboardTex = createClapboardBlueTexture();
  const coastalSpecs = [
    { pos: [-24, 0.15, -88], rotY: 0.58, scale: 1.04, name: '🏡 海岸粉蓝圣诞木屋 · 西湾' },
    { pos: [-3, 0.18, -91], rotY: 0.42, scale: 1.08, name: '🏡 海岸粉蓝圣诞木屋 · 中央港湾' },
    { pos: [27, 0.15, -90], rotY: -0.36, scale: 1.02, name: '🏡 海岸粉蓝圣诞木屋 · 东湾' }
  ];
  coastalSpecs.forEach((sp) => {
    const c = createCoastalBlueCottage(clapboardTex, haloTexture, sp.scale);
    c.position.set(...sp.pos);
    c.rotation.y = sp.rotY;
    tagEditable(c, sp.name);
    tagInteractive(c, {
      type: 'decorToast',
      message: `${sp.name}：粉蓝立板墙搭配屋顶圣诞老人雪橇与岸边星光圣诞树，窗外就是鲸鱼与海豚跃出的北国大海！`
    });
    group.add(c);
  });

  // Helper for expanding circular ocean water splash rings
  const splashRingGeo = new THREE.RingGeometry(0.65, 1.15, 24);
  splashRingGeo.rotateX(-Math.PI / 2);
  const splashes = [];
  function triggerSplash(x, z, maxScale = 7.5) {
    const ring = splashes.find((s) => !s.active);
    if (!ring) return;
    ring.active = true;
    ring.age = 0;
    ring.maxScale = maxScale;
    ring.mesh.position.set(x, -0.22, z);
    ring.mesh.visible = true;
  }
  for (let i = 0; i < 8; i++) {
    const mat = new THREE.MeshBasicMaterial({
      color: 0xf0fbff,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      depthWrite: false
    });
    const mesh = new THREE.Mesh(splashRingGeo, mat);
    mesh.visible = false;
    group.add(mesh);
    splashes.push({ mesh, mat, active: false, age: 0, maxScale: 6.5 });
  }

  // 3. Sculpted 3D Breaching Humpback Whale (`x = -12, z = -126`)
  const whale = createHumpbackWhale();
  whale.scale.setScalar(1.38);
  whale.position.set(-12, -5, -126);
  tagInteractive(whale, {
    type: 'decorToast',
    message: '🐋 北国深海座头鲸：每隔数秒就会高高跃出海面翻身入水，溅起白色浪花！'
  });
  group.add(whale);
  let whaleWasAbove = false;

  // 4. Pod of 3 Playful Leaping Dolphins (`x = +14 .. +28, z = -114 .. -126`)
  const dolphinConfigs = [
    { x: 14, z: -115, offset: 0.0 },
    { x: 20.5, z: -120, offset: 0.55 },
    { x: 27, z: -125, offset: 1.1 }
  ];
  const dolphins = dolphinConfigs.map((cfg) => {
    const d = createLeapingDolphin();
    d.scale.setScalar(1.18);
    d.position.set(cfg.x, -3, cfg.z);
    tagInteractive(d, {
      type: 'decorToast',
      message: '🐬 小海豚三剑客：正结伴依次跃出雪山后的湛蓝海面嬉戏！'
    });
    group.add(d);
    return { ...cfg, mesh: d, wasAbove: false };
  });

  function update(dt, elapsed) {
    // Scroll wave ripples smoothly toward shore
    waveTex.offset.x = (elapsed * 0.018) % 1;
    waveTex.offset.y = (elapsed * 0.032) % 1;

    // 1. Breaching Whale 11.0-second cycle
    const wCycle = 11.0;
    const wT = (elapsed % wCycle) / wCycle;
    const isBreaching = wT > 0.36 && wT < 0.78;
    let whaleAbove = false;
    if (isBreaching) {
      const p = (wT - 0.36) / 0.42; // 0..1 across breach arc
      const arc = Math.sin(p * Math.PI);
      const wy = -4.2 + arc * 12.6; // reaches +8.4 high above sea!
      const wz = -132 + p * 16;
      const pitch = THREE.MathUtils.lerp(-0.92, 0.85, p);
      whale.position.set(-12 + Math.sin(p * Math.PI) * 1.6, wy, wz);
      whale.rotation.set(pitch, 0.24, Math.sin(p * Math.PI * 1.2) * 0.55);
      whaleAbove = wy > -0.6;
      if (whaleAbove && !whaleWasAbove) {
        triggerSplash(whale.position.x, whale.position.z, 9.2);
      } else if (!whaleAbove && whaleWasAbove) {
        triggerSplash(whale.position.x, whale.position.z, 11.0);
      }
    } else {
      whale.position.set(-12, -4.4, -126);
      whale.rotation.set(0, 0.24, 0);
    }
    whaleWasAbove = whaleAbove;

    // 2. Pod of 3 Sequential Leaping Dolphins (7.6-second cycle)
    const dCycle = 7.6;
    for (const d of dolphins) {
      const dtMod = ((elapsed - d.offset) % dCycle + dCycle) % dCycle;
      const dT = dtMod / dCycle;
      let above = false;
      if (dT < 0.36) {
        const p = dT / 0.36;
        const arc = Math.sin(p * Math.PI);
        const dy = -2.2 + arc * 7.2; // leaps up to y = +5.0!
        const dz = d.z - 6 + p * 12;
        const pitch = THREE.MathUtils.lerp(-0.98, 0.98, p);
        d.mesh.position.set(d.x, dy, dz);
        d.mesh.rotation.set(pitch, -0.35, 0);
        above = dy > -0.4;
        if (above && !d.wasAbove) {
          triggerSplash(d.x, dz, 4.2);
        } else if (!above && d.wasAbove) {
          triggerSplash(d.x, dz, 4.8);
        }
      } else {
        d.mesh.position.set(d.x, -2.5, d.z);
        d.mesh.rotation.set(0, -0.35, 0);
      }
      d.wasAbove = above;
    }

    // 3. Animate expanding ocean water splash rings
    for (const sp of splashes) {
      if (!sp.active) continue;
      sp.age += dt * 0.95;
      if (sp.age >= 1) {
        sp.active = false;
        sp.mesh.visible = false;
      } else {
        const s = THREE.MathUtils.lerp(1.0, sp.maxScale, sp.age);
        sp.mesh.scale.setScalar(s);
        sp.mat.opacity = (1 - sp.age) * 0.82;
      }
    }
  }

  return {
    group,
    oceanMesh,
    update
  };
}
