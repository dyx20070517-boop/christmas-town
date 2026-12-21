import * as THREE from 'three';
import { createFairyPineTree, tagEditable, tagInteractive } from './helpers.js?v=202612071825';
import { addSnowCap, createRoundedBoxGeo, createTaperedCurveGeo } from './proModelingKit.js?v=202612080135';
import { createSculptedSpeedboat, createSculptedSubmarine } from '../cruiseMarineAndBoats.js?v=202612212800';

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

  // Streamlined cream ventral throat-pleat keel (tucked cleanly under the dorsal torso; Z rotated becomes height after rotation.x)
  const bellyMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.56, 3.6, 8, 12), bellyMat);
  bellyMesh.rotation.x = Math.PI / 2;
  bellyMesh.scale.set(0.76, 0.92, 0.52);
  bellyMesh.position.set(0, -0.34, 0.95);
  whale.add(bellyMesh);

  // Subtle dark eyes on each side of the rostrum
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x0b1520, roughness: 0.25 });
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), eyeMat);
    eye.position.set(side * 0.72, 0.14, 2.75);
    whale.add(eye);
  });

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

  // Tapered pale underside (tucked neatly underneath without protruding!)
  const belly = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.95, 6, 10), bellyMat);
  belly.rotation.x = Math.PI / 2;
  belly.scale.set(0.78, 0.9, 0.52);
  belly.position.set(0, -0.09, 0.32);
  dolphin.add(belly);

  // Glossy dark eyes near the melon
  const dEyeMat = new THREE.MeshStandardMaterial({ color: 0x09131c, roughness: 0.2 });
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 7, 7), dEyeMat);
    eye.position.set(side * 0.19, 0.08, 1.15);
    dolphin.add(eye);
  });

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
 * Builds the 3D Illuminated Ski Resort, Chairlift, Snowboard Lodge, & Stadium Ski Jump Arena
 * (`雪山滑雪场 + 跳台滑雪`) tucked behind the Moon Snow Mountain!
 */
function createSkiResortAndJumpArena(haloTexture) {
  const arena = new THREE.Group();

  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf4f9ff, roughness: 0.72 });
  const deckWoodMat = new THREE.MeshStandardMaterial({ color: 0x6f4b2f, roughness: 0.78 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x3b485a, roughness: 0.42, metalness: 0.68 });
  const neonCyanMat = new THREE.MeshStandardMaterial({
    color: 0x4df4ff,
    emissive: 0x2de8ff,
    emissiveIntensity: 2.0,
    roughness: 0.2
  });
  const barrierRedMat = new THREE.MeshStandardMaterial({ color: 0xe63946, roughness: 0.55 });
  const barrierWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 });

  // 1. Snow Mound Base Platform + Steep High-Altitude Ski Jump Ramp (summit +Z down to launch -Z)
  const mound = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 14.5, 5.2, 18), snowMat);
  mound.position.set(0, 2.2, 7.5);
  arena.add(mound);

  // Steep in-run chute sloping down toward -Z
  const rampLen = 20.0;
  const rampGeo = createRoundedBoxGeo(4.4, 0.7, rampLen, 0.14, 1);
  const ramp = new THREE.Mesh(rampGeo, snowMat);
  ramp.position.set(0, 7.6, -1.2);
  ramp.rotation.x = 0.44; // slopes down along -Z
  arena.add(ramp);

  // Red & white striped guardrails + alternating glowing blue/red gate poles along ramp sides
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 8; i++) {
      const f = i / 7;
      const pz = THREE.MathUtils.lerp(7.2, -9.4, f);
      const py = THREE.MathUtils.lerp(11.8, 3.6, f) + 0.55;
      const railSeg = new THREE.Mesh(
        createRoundedBoxGeo(0.22, 0.55, 1.9, 0.04, 1),
        i % 2 === 0 ? barrierRedMat : barrierWhiteMat
      );
      railSeg.position.set(side * 2.28, py, pz);
      railSeg.rotation.x = 0.44;
      arena.add(railSeg);

      if (i % 2 === 1) {
        const poleMat = new THREE.MeshStandardMaterial({
          color: side < 0 ? 0x4aa8ff : 0xff5464,
          emissive: side < 0 ? 0x1d78ff : 0xe02840,
          emissiveIntensity: 1.5,
          roughness: 0.28
        });
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.5, 8), poleMat);
        pole.position.set(side * 2.48, py + 0.55, pz);
        arena.add(pole);
      }
    }
  });

  // Summit yellow start bar + red >> chevron arch
  const startBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 4.4, 10),
    new THREE.MeshStandardMaterial({ color: 0xffd23f, emissive: 0xffaa00, emissiveIntensity: 1.1 })
  );
  startBar.rotation.z = Math.PI / 2;
  startBar.position.set(0, 12.6, 7.2);
  arena.add(startBar);

  // Glowing Cyan-Blue Launch Gate (`起跳门`) at the takeoff lip
  const gateGroup = new THREE.Group();
  gateGroup.position.set(0, 3.85, -9.8);
  [-2.35, 2.35].forEach((gx) => {
    const post = new THREE.Mesh(createRoundedBoxGeo(0.28, 3.2, 0.28, 0.04, 1), neonCyanMat);
    post.position.set(gx, 1.6, 0);
    gateGroup.add(post);
  });
  const gateHeader = new THREE.Mesh(createRoundedBoxGeo(5.1, 0.36, 0.34, 0.05, 1), neonCyanMat);
  gateHeader.position.set(0, 3.2, 0);
  gateGroup.add(gateHeader);
  arena.add(gateGroup);

  // 2. Multi-Colored Distance Striped Landing Slope (`黄/橙/红/绿/蓝` zones + checkered finish!)
  const landGroup = new THREE.Group();
  landGroup.position.set(0, 1.85, -18.5);
  landGroup.rotation.x = 0.22;
  const bandColors = [0xffe066, 0xff9f43, 0xff5d6c, 0x38d399, 0x3fa9f5];
  bandColors.forEach((col, idx) => {
    const band = new THREE.Mesh(
      createRoundedBoxGeo(6.4, 0.25, 3.2, 0.04, 1),
      new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.32, roughness: 0.6 })
    );
    band.position.set(0, 0, 6.4 - idx * 3.2);
    landGroup.add(band);
  });
  // Checkered finish arch
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  for (let r = 0; r < 2; r++) {
    for (let col = 0; col < 12; col++) {
      ctx.fillStyle = (r + col) % 2 === 0 ? '#ffffff' : '#1b2230';
      ctx.fillRect(col * 22, r * 32, 22, 32);
    }
  }
  const checkerTex = new THREE.CanvasTexture(c);
  checkerTex.colorSpace = THREE.SRGBColorSpace;
  const finishBanner = new THREE.Mesh(
    new THREE.BoxGeometry(6.8, 1.1, 0.2),
    new THREE.MeshStandardMaterial({ map: checkerTex, roughness: 0.4 })
  );
  finishBanner.position.set(0, 2.2, -9.2);
  [-3.25, 3.25].forEach((fx) => {
    const fPost = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 2.6, 8), steelMat);
    fPost.position.set(fx, 1.1, -9.2);
    landGroup.add(fPost);
  });
  landGroup.add(finishBanner);
  arena.add(landGroup);

  // 3. Wooden Ski Lodge (`选雪板` wooden cabin + warm window + 4 colorful snowboards on rack)
  const lodge = new THREE.Group();
  lodge.position.set(-7.2, 0.4, -3.5);
  lodge.rotation.y = 0.28;
  const deck = new THREE.Mesh(createRoundedBoxGeo(5.6, 0.32, 4.6, 0.05, 1), deckWoodMat);
  deck.position.y = 0.16;
  const cabin = new THREE.Mesh(createRoundedBoxGeo(4.0, 2.4, 3.2, 0.06, 1), deckWoodMat);
  cabin.position.set(0, 1.5, -0.3);
  const cabinRoof = new THREE.Mesh(new THREE.ConeGeometry(3.2, 1.7, 4), snowMat);
  cabinRoof.rotation.y = Math.PI / 4;
  cabinRoof.scale.set(1.1, 1, 0.92);
  cabinRoof.position.set(0, 3.4, -0.3);
  const cabinWin = new THREE.Mesh(
    new THREE.PlaneGeometry(1.4, 0.95),
    new THREE.MeshStandardMaterial({ color: 0xffe4a0, emissive: 0xffb84d, emissiveIntensity: 1.5 })
  );
  cabinWin.position.set(0, 1.55, 1.32);
  lodge.add(deck, cabin, cabinRoof, cabinWin);

  // 4-board Snowboard Rack outside the ski lodge
  const boardColors = [0xff4d6d, 0x38d9f5, 0xffd166, 0xa864fd];
  boardColors.forEach((bCol, idx) => {
    const board = new THREE.Mesh(
      createRoundedBoxGeo(0.32, 1.55, 0.06, 0.025, 1),
      new THREE.MeshStandardMaterial({ color: bCol, emissive: bCol, emissiveIntensity: 0.28, roughness: 0.3 })
    );
    board.position.set(-1.6 + idx * 0.52, 1.1, 1.75);
    board.rotation.x = -0.18;
    lodge.add(board);
  });
  arena.add(lodge);

  // 4. Two-Seater Ski Chairlift (`双人索道缆车`) ascending beside the jump ramp
  const liftChairs = [];
  [-7.0, 7.0].forEach((tz, ti) => {
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.34, ti === 0 ? 5.6 : 11.4, 8), steelMat);
    tower.position.set(5.4, ti === 0 ? 2.8 : 5.7, tz);
    const cross = new THREE.Mesh(createRoundedBoxGeo(2.8, 0.24, 0.28, 0.03, 1), steelMat);
    cross.position.set(5.4, ti === 0 ? 5.4 : 11.1, tz);
    arena.add(tower, cross);
  });
  const cableLen = 15.6;
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, cableLen, 6), steelMat);
  cable.position.set(5.4, 8.25, 0);
  cable.rotation.x = Math.PI / 2 - Math.atan2(5.7, 14.0);
  arena.add(cable);
  [0, 0.5].forEach((phase) => {
    const ch = new THREE.Group();
    const hanger = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.25, 6), steelMat);
    hanger.position.y = -0.6;
    const seat = new THREE.Mesh(
      createRoundedBoxGeo(1.1, 0.14, 0.55, 0.03, 1),
      new THREE.MeshStandardMaterial({ color: 0x1e2430, roughness: 0.5 })
    );
    seat.position.y = -1.2;
    const back = new THREE.Mesh(createRoundedBoxGeo(1.1, 0.55, 0.12, 0.03, 1), barrierRedMat);
    back.position.set(0, -0.95, 0.22);
    ch.add(hanger, seat, back);
    arena.add(ch);
    liftChairs.push({ group: ch, phase });
  });

  // 5. Twin Tall Stadium Floodlight Towers illuminating the Ski Jump
  [-5.2, 5.2].forEach((fx) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.26, 13.5, 8), steelMat);
    pole.position.set(fx, 6.75, -10.5);
    const head = new THREE.Mesh(
      createRoundedBoxGeo(2.2, 0.85, 0.38, 0.04, 1),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff5d8, emissiveIntensity: 2.2 })
    );
    head.position.set(fx, 13.4, -10.3);
    head.rotation.x = 0.45;
    arena.add(pole, head);
  });

  // 6. Framing Snowy Pine Trees around the Ski Slope
  [[-9.5, 0.4, 3.0], [9.5, 0.5, 1.5], [-10.2, 0.3, -12.0], [9.8, 0.3, -13.5]].forEach(([px, py, pz], idx) => {
    const tree = createFairyPineTree(haloTexture, 0.72 + (idx % 2) * 0.18, idx % 2 === 0 ? 'silver' : 'frost');
    tree.position.set(px, py, pz);
    arena.add(tree);
  });

  function updateSkiArena(elapsed) {
    for (const cItem of liftChairs) {
      const t = (elapsed * 0.12 + cItem.phase) % 1;
      const tri = 1 - Math.abs(t * 2 - 1); // smooth 0..1..0 cable glide
      cItem.group.position.set(
        5.4,
        THREE.MathUtils.lerp(5.4, 11.1, tri),
        THREE.MathUtils.lerp(-7.0, 7.0, tri)
      );
    }
  }

  return { arena, updateSkiArena };
}

/**
 * Builds the Northern Ocean Behind the Mountains, 3 Pastel-Blue Coastal Christmas Cottages
 * (per both Reference Images), Breaching Whale, 3 Leaping Dolphins, and Ski Jump Resort!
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
  tagInteractive(oceanMesh, {
    type: 'underwaterSea',
    label: '🐠 双击这片北国大海，潜入「海底小世界 · Ring the Reef」探索珊瑚拱门与金色铃铛！'
  });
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

  // 5. 3D Illuminated Ski Resort & Floodlit Ski Jump Arena (`雪山后滑雪场 + 跳台滑雪`)
  const { arena: skiArena, updateSkiArena } = createSkiResortAndJumpArena(haloTexture);
  skiArena.position.set(48, 0.25, -80);
  skiArena.rotation.y = 0.26;
  tagEditable(skiArena, '⛷️ 北国雪山跳台滑雪场');
  tagInteractive(skiArena, {
    type: 'skiMountain',
    label: '⛷️ 跳台滑雪竞技场（双击雪山或跳台立刻进入「跳台滑雪」小游戏！）'
  });
  group.add(skiArena);

  // 6. Seaside Resort Town Boardwalk Pier, Market Stalls, Striped Umbrellas & Rotating Lighthouse!
  const pierGroup = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ color: 0xb68456, roughness: 0.78 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xfff8f0, roughness: 0.56 });
  const deck = new THREE.Mesh(new THREE.BoxGeometry(9.6, 0.36, 18.0), woodMat); deck.position.set(-2, 0.38, -96); pierGroup.add(deck);
  [-6.2, 2.2].forEach((px) => [-90, -96, -102].forEach((pz) => {
    const pile = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 2.4, 8), woodMat); pile.position.set(px, -0.6, pz);
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe49c })); lantern.position.set(px, 1.55, pz);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 1.1, 8), creamMat); post.position.set(px, 0.98, pz);
    pierGroup.add(pile, post, lantern);
  }));
  // 3 colorful seaside resort stalls on the boardwalk
  const stallCols = [0xff6b8b, 0x3ec6e0, 0xffbe55];
  [-4.4, -2.0, 0.4].forEach((sx, si) => {
    const st = new THREE.Group(); st.position.set(sx, 0.56, -93.5);
    const counter = new THREE.Mesh(createRoundedBoxGeo(1.75, 0.85, 1.1, 0.04, 1), creamMat); counter.position.y = 0.42;
    const awning = new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.16, 1.45), new THREE.MeshStandardMaterial({ color: stallCols[si], roughness: 0.52 })); awning.position.set(0, 1.85, 0.1); awning.rotation.x = 0.2;
    [-0.82, 0.82].forEach((lx) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.8, 6), woodMat); p.position.set(lx, 0.9, -0.42); st.add(p); });
    st.add(counter, awning); pierGroup.add(st);
  });
  // Striped resort umbrellas along outer pier
  [-4.2, 0.2].forEach((ux, ui) => {
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 6), creamMat); pole.position.set(ux, 1.55, -101.5);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(1.35, 0.55, 8), new THREE.MeshStandardMaterial({ color: ui === 0 ? 0xff6b8b : 0x36b8e0, roughness: 0.6 })); cap.position.set(ux, 2.75, -101.5);
    pierGroup.add(pole, cap);
  });
  // Red-and-white Coastal Lighthouse on eastern headland (`x = 38, z = -94`)
  const lhGroup = new THREE.Group(); lhGroup.position.set(36, 0.4, -95);
  for (let i = 0; i < 4; i++) {
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(1.6 - i * 0.18, 1.78 - i * 0.18, 2.4, 14), new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xd8323e : 0xfffaf4, roughness: 0.56 }));
    seg.position.y = 1.2 + i * 2.4; lhGroup.add(seg);
  }
  const lhLantern = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 1.6, 12), new THREE.MeshBasicMaterial({ color: 0xfff4b8 })); lhLantern.position.y = 10.4;
  const lhRoof = new THREE.Mesh(new THREE.ConeGeometry(1.3, 1.4, 12), new THREE.MeshStandardMaterial({ color: 0x1c283e, roughness: 0.45 })); lhRoof.position.y = 11.8;
  const lhBeam = new THREE.Mesh(new THREE.ConeGeometry(2.6, 16, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2a8, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false }));
  lhBeam.rotation.z = Math.PI / 2; lhBeam.position.set(8, 10.4, 0);
  const lhPivot = new THREE.Group(); lhPivot.add(lhBeam);
  lhGroup.add(lhLantern, lhRoof, lhPivot);
  pierGroup.add(lhGroup);
  group.add(pierGroup);

  // 7. Grand Multi-Deck 3D Luxury Cruise Ship (`星海梦幻号豪华游轮`) floating in the bay!
  const cruiseShip = new THREE.Group(); cruiseShip.position.set(2.5, -0.35, -118); cruiseShip.rotation.y = 0.22;
  const hullWhite = new THREE.MeshPhysicalMaterial({ color: 0xfffdf8, roughness: 0.22, clearcoat: 0.65 });
  const hullNavy = new THREE.MeshStandardMaterial({ color: 0x16345c, roughness: 0.42 });
  const coralMat = new THREE.MeshStandardMaterial({ color: 0xff6e6a, roughness: 0.42 });
  const goldTrim = new THREE.MeshStandardMaterial({ color: 0xf2c860, metalness: 0.72, roughness: 0.28 });
  const glassWin = new THREE.MeshBasicMaterial({ color: 0xffe49c });

  const lowerHull = new THREE.Mesh(createRoundedBoxGeo(22.0, 2.2, 6.2, 0.35, 2), hullNavy); lowerHull.position.y = 1.0;
  const mainHull = new THREE.Mesh(createRoundedBoxGeo(24.5, 2.6, 6.6, 0.4, 2), hullWhite); mainHull.position.y = 3.0;
  const bow = new THREE.Mesh(new THREE.ConeGeometry(3.4, 6.5, 4), hullWhite); bow.rotation.z = -Math.PI / 2; bow.rotation.x = Math.PI / 4; bow.scale.set(1.0, 1.0, 0.68); bow.position.set(14.5, 2.8, 0);
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(24.8, 0.26, 6.72), goldTrim); stripe.position.y = 2.05;
  const deck1 = new THREE.Mesh(createRoundedBoxGeo(19.0, 2.0, 5.8, 0.22, 2), hullWhite); deck1.position.set(-0.5, 5.2, 0);
  const deck2 = new THREE.Mesh(createRoundedBoxGeo(15.2, 1.8, 5.0, 0.22, 2), hullWhite); deck2.position.set(-0.8, 7.0, 0);
  const bridge = new THREE.Mesh(createRoundedBoxGeo(4.2, 1.5, 5.8, 0.2, 2), hullWhite); bridge.position.set(5.2, 8.2, 0);
  // Twin coral & navy cruise funnels
  [-2.6, -5.8].forEach((fx) => {
    const fn = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.88, 2.8, 12), coralMat); fn.position.set(fx, 9.2, 0);
    const fnTop = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.70, 0.62, 12), hullNavy); fnTop.position.set(fx, 10.6, 0);
    cruiseShip.add(fn, fnTop);
  });
  // Glowing cabin porthole windows on both sides
  [-3.32, 3.32].forEach((wz) => {
    for (let w = 0; w < 9; w++) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.58, 0.08), glassWin); p.position.set(-8.0 + w * 2.0, 3.2, wz); cruiseShip.add(p);
      if (w < 7) { const p2 = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.52, 0.08), glassWin); p2.position.set(-6.5 + w * 2.0, 5.3, wz * 0.88); cruiseShip.add(p2); }
    }
  });
  // Mini visible deck spiral water slide!
  const miniSlide = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.22, 8, 18), new THREE.MeshStandardMaterial({ color: 0x2cd4ea, roughness: 0.25 }));
  miniSlide.position.set(2.2, 8.2, 1.8); miniSlide.rotation.x = 0.6;
  cruiseShip.add(lowerHull, mainHull, bow, stripe, deck1, deck2, bridge, miniSlide);
  tagEditable(cruiseShip, '🛳️ 星海梦幻号豪华游轮');
  tagInteractive(cruiseShip, {
    type: 'cruiseShip',
    label: '🛳️ 双击登上「星海梦幻号豪华游轮」— 体验红黄/螺旋水滑梯、珍珠贝壳、下沉水吧、泳装小店、海底观景舱、快艇追海豚与潜水艇！'
  });
  group.add(cruiseShip);

  // 8. Exterior Cruising Luxury Speedboat (chasing leaping dolphins) & Yellow Glass-Dome Submarine!
  const extSpeedboat = createSculptedSpeedboat({ primaryColor: 0xffffff, stripeColor: 0xff5a5f, cushionColor: 0xf4ece0 });
  extSpeedboat.scale.setScalar(0.78);
  extSpeedboat.position.set(22, -0.32, -118);
  tagEditable(extSpeedboat, '🚤 追海豚豪华快艇');
  tagInteractive(extSpeedboat, {
    type: 'cruiseSpeedboat',
    label: '🚤 双击驾驶豪华快艇出海追逐跃海海豚群！'
  });
  group.add(extSpeedboat);

  const extSub = createSculptedSubmarine();
  extSub.scale.setScalar(0.85);
  extSub.position.set(-16, -0.45, -112);
  extSub.rotation.y = 0.65;
  tagEditable(extSub, '🫧 透明球舱深海潜水艇');
  tagInteractive(extSub, {
    type: 'cruiseSubmarine',
    label: '🫧 双击乘坐透明球舱潜水艇潜入深海珊瑚世界！'
  });
  group.add(extSub);

  function update(dt, elapsed) {
    updateSkiArena(elapsed);
    lhPivot.rotation.y = elapsed * 0.85;
    cruiseShip.position.y = -0.35 + Math.sin(elapsed * 0.72) * 0.16;
    cruiseShip.rotation.z = Math.sin(elapsed * 0.55) * 0.018;
    // Animate cruising speedboat racing around the leaping dolphins!
    const sbAng = elapsed * 0.34;
    const sbX = 20.5 + Math.cos(sbAng) * 14.5;
    const sbZ = -121 + Math.sin(sbAng) * 9.5;
    extSpeedboat.position.set(sbX, -0.32 + Math.sin(elapsed * 3.8) * 0.08, sbZ);
    extSpeedboat.rotation.y = Math.atan2(-Math.sin(sbAng) * 14.5, Math.cos(sbAng) * 9.5);
    extSpeedboat.userData.props?.forEach((p) => { p.rotation.z += dt * 18; });
    // Gently bob & dip the yellow exploration submarine
    extSub.position.y = -0.65 + Math.sin(elapsed * 0.65) * 0.52;
    extSub.rotation.z = Math.sin(elapsed * 0.48) * 0.04;
    extSub.userData.props?.forEach((p) => { p.rotation.z += dt * 10; });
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
