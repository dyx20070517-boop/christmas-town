import * as THREE from 'three';
import {
  createCandyStripeTexture,
  createOrnamentTexture,
  createPineNeedleTexture,
  createSantaPlaidTexture
} from '../textures.js';

let _cachedPineMat = null;
let _cachedOrnamentMats = null;
let _cachedCandyMat = null;

function getSharedTreeMaterials() {
  if (!_cachedPineMat) {
    _cachedPineMat = new THREE.MeshStandardMaterial({
      map: createPineNeedleTexture(),
      roughness: 0.72,
      metalness: 0.04
    });
  }
  if (!_cachedOrnamentMats) {
    _cachedOrnamentMats = [0, 1, 2, 3].map(
      (v) =>
        new THREE.MeshStandardMaterial({
          map: createOrnamentTexture(v),
          roughness: 0.2,
          metalness: 0.58
        })
    );
  }
  if (!_cachedCandyMat) {
    _cachedCandyMat = new THREE.MeshStandardMaterial({
      map: createCandyStripeTexture('#d92c38', '#fff8f0'),
      roughness: 0.25
    });
  }
  return { pineMat: _cachedPineMat, ornamentMats: _cachedOrnamentMats, candyMat: _cachedCandyMat };
}

/**
 * Marks every mesh inside a Group with interaction metadata so raycasting
 * can resolve the interactive target from any child mesh.
 */
export function tagInteractive(object, meta) {
  object.userData.interact = meta;
  object.traverse((child) => {
    if (child.isMesh) {
      child.userData.interact = meta;
    }
  });
  return object;
}

/**
 * Creates an artisanal Image-3 style baked Gingerbread Cookie Person:
 * - Warm golden cinnamon cookie silhouette
 * - Puffy white icing eyebrows + big round white icing button eyes
 * - Distinct facial expressions ('grin' | 'surprised' | 'wink' | 'happy' | 'curious' | 'giggle')
 * - Crimson ribbon neck bow with trailing ends + 2 round white icing buttons
 * - Wavy white royal-icing cuffs on wrists, waist, and ankles + red glitter trim lines!
 */
export function createGingerbreadPerson({
  scale = 1,
  cookieMat,
  icingMat,
  expression = 'grin',
  bowColor = '#9b1c26'
} = {}) {
  const root = new THREE.Group();

  const matCookie = cookieMat || new THREE.MeshStandardMaterial({
    color: 0xb9713a,
    roughness: 0.78,
    metalness: 0.02
  });
  const matIcing = icingMat || new THREE.MeshStandardMaterial({
    color: 0xfffaf2,
    roughness: 0.28
  });
  const crimsonMat = new THREE.MeshStandardMaterial({
    color: bowColor,
    roughness: 0.35,
    metalness: 0.12
  });

  // Helper for wavy white royal-icing strips
  const makeWavyIcing = (width, zOffset, yPos, amp = 0.026, radius = 0.026) => {
    const pts = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      pts.push(
        new THREE.Vector3(
          (t - 0.5) * width,
          yPos + Math.sin(t * Math.PI * 3) * amp,
          zOffset
        )
      );
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.Mesh(new THREE.TubeGeometry(curve, 18, radius, 8, false), matIcing);
  };

  // Head (plump cookie disc)
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.245, 20, 16), matCookie);
  head.scale.set(1.04, 1.0, 0.56);
  head.position.set(0, 0.85, 0);
  head.castShadow = true;
  root.add(head);

  // Puffy white icing eyebrows + big round white icing eyes (Image 3!)
  [-1, 1].forEach((side) => {
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.055, 6, 8), matIcing);
    brow.rotation.z = Math.PI / 2 + side * (expression === 'curious' ? 0.32 : expression === 'surprised' ? -0.18 : -0.14);
    brow.scale.z = 0.65;
    brow.position.set(side * 0.085, 0.96 + (expression === 'surprised' ? 0.02 : 0), 0.125);
    root.add(brow);

    if (expression === 'wink' && side === 1) {
      const winkArc = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.015, 6, 12, Math.PI), matIcing);
      winkArc.position.set(side * 0.085, 0.875, 0.13);
      root.add(winkArc);
    } else {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.044, 14, 12), matIcing);
      eye.scale.set(1, 1, 0.52);
      eye.position.set(side * 0.085, 0.885, 0.132);
      root.add(eye);
    }
  });

  // Expression-specific sweet curved crimson smiles (warm upturned arcs, never hollow/eerie!)
  const blushMat = new THREE.MeshStandardMaterial({ color: 0xf4828a, roughness: 0.55 });
  const addRosyCheeks = () => {
    [-0.125, 0.125].forEach((cx) => {
      const ch = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), blushMat);
      ch.scale.set(1.1, 0.78, 0.4);
      ch.position.set(cx, 0.82, 0.126);
      root.add(ch);
    });
  };

  if (expression === 'surprised') {
    const oMouth = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.014, 8, 16), crimsonMat);
    oMouth.position.set(0, 0.775, 0.135);
    root.add(oMouth);
    addRosyCheeks();
  } else if (expression === 'curious') {
    const tinyCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.045, 0.79, 0.136),
      new THREE.Vector3(0, 0.77, 0.142),
      new THREE.Vector3(0.05, 0.795, 0.136)
    ]);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(tinyCurve, 12, 0.014, 8, false), crimsonMat));
    addRosyCheeks();
  } else {
    // Warm, cheerful upturned smiling curve for 'grin', 'happy', 'giggle', and 'wink'!
    const smileWidth = expression === 'grin' ? 0.095 : 0.082;
    const smileDip = expression === 'giggle' ? 0.752 : 0.762;
    const smileCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-smileWidth, 0.805, 0.134),
      new THREE.Vector3(-smileWidth * 0.5, smileDip, 0.142),
      new THREE.Vector3(0, smileDip - 0.008, 0.145),
      new THREE.Vector3(smileWidth * 0.5, smileDip, 0.142),
      new THREE.Vector3(smileWidth, 0.805, 0.134)
    ]);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(smileCurve, 16, 0.017, 8, false), crimsonMat));
    addRosyCheeks();
  }

  // Torso (plump flat-baked cookie)
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.195, 0.24, 10, 16), matCookie);
  torso.scale.set(1.06, 1.0, 0.52);
  torso.position.set(0, 0.46, 0);
  torso.castShadow = true;
  root.add(torso);

  // Delicate crimson neck ribbon bow with two long wavy trailing ends (Image 3!)
  const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), crimsonMat);
  bowKnot.position.set(0, 0.635, 0.11);
  root.add(bowKnot);
  [-1, 1].forEach((side) => {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.01, 6, 12), crimsonMat);
    loop.position.set(side * 0.042, 0.635, 0.11);
    loop.rotation.z = side * -0.25;
    root.add(loop);

    const ribbonTail = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.015, 0.625, 0.112),
      new THREE.Vector3(side * 0.075, 0.54, 0.115),
      new THREE.Vector3(side * 0.095, 0.43, 0.114),
      new THREE.Vector3(side * 0.125, 0.36, 0.11)
    ]);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(ribbonTail, 12, 0.008, 6, false), crimsonMat));
  });

  // Two round white icing buttons down the tummy (Image 3!)
  [0.54, 0.43].forEach((by) => {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.04, 14, 12), matIcing);
    btn.scale.set(1, 1, 0.45);
    btn.position.set(0, by, 0.112);
    root.add(btn);
  });

  // Wavy white royal-icing waist/hip band (Image 3!)
  root.add(makeWavyIcing(0.36, 0.105, 0.31, 0.024, 0.028));

  // Legs with wavy white ankle icing + red glitter-icing trim stripes (Image 3!)
  [-0.098, 0.098].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.19, 8, 14), matCookie);
    leg.scale.set(1, 1, 0.58);
    leg.position.set(lx, 0.165, 0);
    leg.castShadow = true;
    root.add(leg);

    // Wavy white icing ankle wave
    const ankleWave = makeWavyIcing(0.155, 0.052, 0.11, 0.018, 0.022);
    ankleWave.position.x = lx;
    root.add(ankleWave);

    // Red glitter trim line right above the ankle icing
    const redTrim = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.016, 0.016), crimsonMat);
    redTrim.position.set(lx, 0.165, 0.052);
    root.add(redTrim);
  });

  // Articulated cookie arms with wavy white wrist icing (shifted outward so waving never hits head!)
  const makeArm = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.225, 0.55, 0);

    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.18, 8, 12), matCookie);
    arm.scale.set(1, 1, 0.56);
    arm.rotation.z = side * -1.05;
    arm.position.set(side * 0.13, -0.03, 0);
    arm.castShadow = true;
    pivot.add(arm);

    const wristWave = makeWavyIcing(0.125, 0.042, -0.05, 0.015, 0.019);
    wristWave.rotation.z = side * 0.55;
    wristWave.position.set(side * 0.16, -0.01, 0);
    pivot.add(wristWave);

    root.add(pivot);
    return pivot;
  };

  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);

  root.scale.setScalar(scale);
  root.userData.leftArm = leftArm;
  root.userData.rightArm = rightArm;
  return root;
}

/**
 * Creates a sculpted 3D golden Christmas bell ornament with clapper and red satin bow.
 */
function createChristmasBell(scale = 1) {
  const bell = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xffd564,
    roughness: 0.2,
    metalness: 0.85
  });
  const redBowMat = new THREE.MeshStandardMaterial({ color: 0xc92530, roughness: 0.45 });

  // Bell flared skirt & crown
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), goldMat);
  dome.position.y = 0.04;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.115, 0.13, 14, 1, true), goldMat);
  body.position.y = -0.025;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 8, 16), goldMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -0.09;
  const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), goldMat);
  clapper.position.y = -0.105;

  // Little red ribbon bow on top
  [-0.04, 0.04].forEach((bx) => {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.012, 6, 10), redBowMat);
    loop.position.set(bx, 0.12, 0);
    loop.rotation.y = bx > 0 ? 0.4 : -0.4;
    bell.add(loop);
  });

  bell.add(dome, body, rim, clapper);
  bell.scale.setScalar(scale);
  return bell;
}

/**
 * Creates a faceted 4-point sculptural origami star ornament (Image 1's signature dusty-blue tree stars!).
 */
function createFourPointStar(size, mat) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? size : size * 0.28;
    const a = (i / 8) * Math.PI * 2 + Math.PI / 2;
    if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: size * 0.16,
    bevelEnabled: true,
    bevelThickness: size * 0.06,
    bevelSize: size * 0.04,
    bevelSegments: 1
  });
  geo.center();
  return new THREE.Mesh(geo, mat);
}

/**
 * IMAGE-2 REALISTIC ALPINE SNOW-LADEN CEDAR / SPRUCE (For all decorative forest trees!)
 * - Slender natural alpine spire silhouette (clearly distinct from Hero Christmas Trees!)
 * - Layered drooping, snow-weighed evergreen branch fronds (ZERO stacked round spheres!)
 */
let _cachedCedarMats = null;
function getSharedCedarMaterials() {
  if (!_cachedCedarMats) {
    const { pineMat } = getSharedTreeMaterials();
    _cachedCedarMats = {
      cedarDarkMat: new THREE.MeshStandardMaterial({
        map: pineMat.map,
        color: 0x264446, // Deep cool alpine spruce green-slate (Image 2!)
        roughness: 0.86
      }),
      alpineSnowMat: new THREE.MeshStandardMaterial({
        color: 0xeef5ff,
        roughness: 0.65
      }),
      trunkMat: new THREE.MeshStandardMaterial({ color: 0x452d1d, roughness: 0.92 })
    };
  }
  return _cachedCedarMats;
}

export function createAlpineSnowCedar({ height = 4.8, radius = 1.25 } = {}) {
  const group = new THREE.Group();
  const { cedarDarkMat, alpineSnowMat, trunkMat } = getSharedCedarMaterials();

  // Tall tapering trunk
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.04, radius * 0.14, height * 0.92, 10),
    trunkMat
  );
  trunk.position.y = height * 0.46;
  trunk.castShadow = true;
  group.add(trunk);

  // 10 to 12 whorls of drooping, snow-blanketed evergreen boughs (real alpine spruce silhouette!)
  const whorls = Math.max(8, Math.min(13, Math.round(height * 2.2)));
  for (let w = 0; w < whorls; w++) {
    const t = w / (whorls - 1); // 0 = bottom, 1 = spire tip
    const y = height * (0.14 + t * 0.82);
    const tierLen = radius * (1 - Math.pow(t, 1.15) * 0.86);
    const branchesInWhorl = Math.max(4, Math.round(7 - t * 3));

    for (let b = 0; b < branchesInWhorl; b++) {
      const ang = (b / branchesInWhorl) * Math.PI * 2 + w * 1.15 + (b % 2) * 0.14;
      const boughPivot = new THREE.Group();
      boughPivot.position.set(0, y, 0);
      boughPivot.rotation.y = ang;
      // Droop downward gracefully under heavy alpine snow weight!
      boughPivot.rotation.z = -(0.42 + (1 - t) * 0.26);

      // Tapered flattened evergreen needle frond
      const frond = new THREE.Mesh(
        new THREE.ConeGeometry(tierLen * 0.34, tierLen * 1.05, 5),
        cedarDarkMat
      );
      frond.scale.set(1.0, 1.0, 0.32);
      frond.rotation.z = -Math.PI / 2;
      frond.position.set(tierLen * 0.48, 0, 0);
      boughPivot.add(frond);

      // Thick snow layer resting cleanly on the upper surface of the drooping branch!
      const snowLayer = new THREE.Mesh(
        new THREE.ConeGeometry(tierLen * 0.28, tierLen * 0.92, 5),
        alpineSnowMat
      );
      snowLayer.scale.set(0.92, 1.0, 0.24);
      snowLayer.rotation.z = -Math.PI / 2;
      snowLayer.position.set(tierLen * 0.46, tierLen * 0.085, 0);
      boughPivot.add(snowLayer);

      group.add(boughPivot);
    }
  }

  // Slender snow-frosted spire tip
  const spireTip = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.14, height * 0.14, 7), cedarDarkMat);
  spireTip.position.y = height * 0.97;
  const spireSnow = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.11, height * 0.09, 7), alpineSnowMat);
  spireSnow.position.y = height * 1.0;
  group.add(spireTip, spireSnow);

  return group;
}

/**
 * IMAGE-1 HERO DECORATED CHRISTMAS TREE (Town Tree, Cabin Tree, Snow Globe Tree):
 * - Lush, feathery multi-tier evergreen boughs (NOT smooth stacked spheres!)
 * - Strictly proportional ornament scaling (scales naturally with tree height & radius!)
 * - Signature Image-1 palette: velvety burgundy baubles, dusty sky-blue baubles & large 4-point blue stars,
 *   white pearl-berry clusters, patterned crimson/cream baubles, crimson beaded garland & upright golden star topper!
 */
export function createFairyPineTree({
  height = 3.2,
  radius = 1.2,
  layers = 5,
  decorated = false,
  skipGarland = false,
  lightsBucket = null,
  haloTexture = null
} = {}) {
  if (!decorated) {
    return createAlpineSnowCedar({ height, radius });
  }

  const group = new THREE.Group();
  const { pineMat, ornamentMats } = getSharedTreeMaterials();

  // Proportional scale factor relative to a reference 4.5-unit tree so ALL ornaments match tree size!
  const ornScale = Math.max(0.32, height / 4.5);

  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x56321b, roughness: 0.9 });
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.13, radius * 0.2, height * 0.24, 14),
    trunkMat
  );
  trunk.position.y = height * 0.12;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);

  const lushPineMat = new THREE.MeshStandardMaterial({
    map: pineMat.map,
    color: 0x265434, // Deep warm natural fir green (Image 1!)
    roughness: 0.78
  });
  const burgundyVelvetMat = new THREE.MeshStandardMaterial({ color: 0x821824, roughness: 0.72, metalness: 0.08 });
  const dustyBlueMat = new THREE.MeshStandardMaterial({ color: 0x5f96b8, roughness: 0.36, metalness: 0.22 });
  const pearlWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf7f1e3, roughness: 0.25, metalness: 0.35 });
  const goldCapMat = new THREE.MeshStandardMaterial({ color: 0xffd566, roughness: 0.22, metalness: 0.85 });

  // Staggered sequential shimmer pools for hero trees so ornaments & stars twinkle softly one after another
  const bellList = [];
  group.userData.bells = bellList;
  const starPools = lightsBucket
    ? [0, 1, 2, 3].map((sIdx) => {
        const mat = new THREE.MeshStandardMaterial({
          color: 0x6ea6ca,
          emissive: 0x9ce0ff,
          emissiveIntensity: 0.25,
          roughness: 0.32,
          metalness: 0.28
        });
        lightsBucket.push({ mat, phase: sIdx * 1.57, kind: 'ornament' });
        return mat;
      })
    : [dustyBlueMat];
  const baublePools = lightsBucket
    ? [0, 1, 2, 3].map((bIdx) => {
        const base =
          bIdx === 0
            ? { color: 0x8f1d2c, emissive: 0xff6e7f }
            : bIdx === 1
              ? { color: 0x5f96b8, emissive: 0x88d4ff }
              : bIdx === 2
                ? { map: ornamentMats[bIdx % ornamentMats.length].map, color: 0xffffff, emissive: 0xffcf78 }
                : { color: 0xb88936, emissive: 0xffe296 };
        const mat = new THREE.MeshStandardMaterial({
          ...base,
          emissiveIntensity: 0.18,
          roughness: 0.42,
          metalness: 0.24
        });
        lightsBucket.push({ mat, phase: bIdx * 1.57 + 0.78, kind: 'ornament' });
        return mat;
      })
    : null;

  const garlandPoints = [];
  const totalTiers = Math.max(5, layers + 1);
  let treeApexY = height;

  // Core textured conical body + dense radiating feathery pine branch sprays (ZERO smooth spheres!)
  for (let i = 0; i < totalTiers; i++) {
    const t = i / (totalTiers - 1);
    const tierR = radius * (1 - t * 0.76);
    const tierH = (height * 0.88) / (totalTiers * 0.65);
    const y = height * 0.2 + t * (height * 0.72);

    const coreCone = new THREE.Mesh(new THREE.ConeGeometry(tierR * 0.86, tierH, 16), lushPineMat);
    coreCone.position.y = y + tierH * 0.22;
    treeApexY = Math.max(treeApexY, coreCone.position.y + tierH * 0.5);
    coreCone.castShadow = true;
    coreCone.receiveShadow = true;
    group.add(coreCone);

    // Radiating feathery pine bough sprays around each tier!
    const sprays = Math.max(6, Math.round(11 - t * 5));
    for (let k = 0; k < sprays; k++) {
      const a = (k / sprays) * Math.PI * 2 + i * 0.62;
      const spray = new THREE.Mesh(
        new THREE.ConeGeometry(tierR * 0.3, tierR * 0.78, 5),
        lushPineMat
      );
      spray.scale.set(1.0, 1.0, 0.36);
      spray.rotation.y = -a;
      spray.rotation.z = -Math.PI / 2 - 0.32;
      spray.position.set(Math.cos(a) * tierR * 0.56, y - tierH * 0.06, Math.sin(a) * tierR * 0.56);
      spray.castShadow = true;
      group.add(spray);
    }

    // Collect draped crimson beaded garland points
    for (let g = 0; g < 6; g++) {
      const gt = g / 6;
      const ang = (i + gt) * Math.PI * 1.45;
      const gr = tierR * (0.98 - gt * 0.14);
      const gy = y - tierH * 0.08 + gt * (height * 0.12);
      garlandPoints.push(new THREE.Vector3(Math.cos(ang) * gr, gy, Math.sin(ang) * gr));
    }

    // Proportionally scaled Image-1 Ornaments!
    const count = Math.max(4, Math.round(10 - i * 1.3));
    for (let j = 0; j < count; j++) {
      const ang = (j / count) * Math.PI * 2 + i * 0.78;
      const r = tierR * 0.9;
      const oy = y - tierH * 0.08 + (j % 2) * (0.14 * ornScale);
      const ox = Math.cos(ang) * r;
      const oz = Math.sin(ang) * r;

      const kind = (i * 3 + j) % 6;
      if (kind === 0 && i < totalTiers - 1) {
        // Signature Image-1 large sculptural Dusty-Blue 4-Point Star with staggered soft twinkle!
        const blueStarMat = starPools[(i + j) % starPools.length];
        const blueStar = createFourPointStar(0.26 * ornScale, blueStarMat);
        blueStar.position.set(ox * 1.03, oy, oz * 1.03);
        blueStar.rotation.y = -ang + Math.PI / 2;
        group.add(blueStar);
      } else if (kind === 1) {
        // White pearl-berry cluster (Image 1!)
        const cluster = new THREE.Group();
        cluster.position.set(ox, oy, oz);
        const br = 0.048 * ornScale;
        [
          [0, 0, 0],
          [br * 1.3, br * 0.9, 0],
          [-br * 1.2, br * 0.8, 0],
          [0, -br * 1.2, br * 0.5]
        ].forEach(([bx, by, bz]) => {
          const p = new THREE.Mesh(new THREE.SphereGeometry(br, 8, 8), pearlWhiteMat);
          p.position.set(bx, by, bz);
          cluster.add(p);
        });
        group.add(cluster);
      } else if (kind === 2) {
        // Sculpted 3D Golden Bell scaled proportionally (sways gently in wind gusts!)
        const bell = createChristmasBell(1.05 * ornScale);
        bell.position.set(ox, oy, oz);
        bell.rotation.y = -ang;
        bell.rotation.z = 0.14;
        group.add(bell);
        bellList.push({ mesh: bell, baseRotZ: 0.14, phase: i * 1.1 + j * 0.7 });
      } else {
        // Proportionally scaled Burgundy Velvet, Dusty-Blue, or Patterned Bauble with gentle staggered glow!
        const bRadius = (kind === 3 ? 0.135 : 0.115) * ornScale;
        const bMat = baublePools
          ? baublePools[(i + j) % baublePools.length]
          : kind === 3
            ? burgundyVelvetMat
            : kind === 4
              ? dustyBlueMat
              : ornamentMats[(i + j) % ornamentMats.length];
        const orn = new THREE.Group();
        const bauble = new THREE.Mesh(new THREE.SphereGeometry(bRadius, 14, 12), bMat);
        bauble.castShadow = true;
        const cap = new THREE.Mesh(
          new THREE.CylinderGeometry(bRadius * 0.3, bRadius * 0.36, bRadius * 0.3, 8),
          goldCapMat
        );
        cap.position.y = bRadius * 0.96;
        orn.add(bauble, cap);
        orn.position.set(ox, oy, oz);
        orn.rotation.y = -ang;
        group.add(orn);
      }

      // Warm glowing micro fairy-light bulb (proportionally scaled!)
      const lightColor = [0xffe9a6, 0xffd278, 0xfff5d6][(i + j) % 3];
      const bulbMat = new THREE.MeshStandardMaterial({
        color: lightColor,
        emissive: lightColor,
        emissiveIntensity: 1.8,
        roughness: 0.2
      });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.038 * ornScale, 8, 8), bulbMat);
      const ang2 = ang + 0.32;
      bulb.position.set(Math.cos(ang2) * (r * 0.98), oy + 0.08 * ornScale, Math.sin(ang2) * (r * 0.98));
      group.add(bulb);
      if (lightsBucket) {
        lightsBucket.push({ mesh: bulb, mat: bulbMat, phase: i * 1.3 + j * 0.8 });
      }
    }
  }

  if (!skipGarland && garlandPoints.length >= 4) {
    // Draped crimson velvet-bead garland spiraling around the Image-1 Christmas Tree!
    const curve = new THREE.CatmullRomCurve3(garlandPoints);
    const garlandMesh = new THREE.Mesh(
      new THREE.TubeGeometry(curve, Math.min(72, garlandPoints.length * 4), 0.026 * ornScale, 6, false),
      burgundyVelvetMat
    );
    group.add(garlandMesh);
  }

  // Exquisite faceted 3D Champagne-Gold & Crystal Christmas Star Topper resting cleanly on treeApexY (ZERO clipping!)
  const star = createLuxuryChristmasStar({
    outerR: radius * 0.30,
    haloTexture
  });
  star.position.y = treeApexY;
  group.add(star);
  group.userData.star = star;

  return group;
}

/**
 * Museum-grade faceted 3D Champagne-Gold & Crystal Bethlehem/Moravian Christmas Star Topper.
 * Built with true 20-facet raised-ridge diamond geometry, delicate starburst rays, crystal core,
 * and a coiled brass spiral tree-topper spring finial whose base starts at y = 0 so it rests
 * cleanly on top of any tree apex with ZERO foliage clipping!
 */
export function createLuxuryChristmasStar({
  outerR = 0.35,
  haloTexture = null,
  selfLit = false
} = {}) {
  const starGroup = new THREE.Group();
  const springH = outerR * 0.52;
  const starCenterY = springH + outerR * 0.85; // Bottom star tips sit at +0.04*outerR above spring top -> ZERO clipping!

  const champagneGoldMat = new THREE.MeshStandardMaterial({
    color: 0xf7d88b,
    emissive: 0xffbe42,
    emissiveIntensity: selfLit ? 1.35 : 0.72,
    roughness: 0.16,
    metalness: 0.88,
    flatShading: true
  });
  const warmBrassMat = new THREE.MeshStandardMaterial({
    color: 0xdba748,
    emissive: 0x9e6714,
    emissiveIntensity: selfLit ? 0.8 : 0.32,
    roughness: 0.26,
    metalness: 0.9
  });
  const crystalCoreMat = new THREE.MeshStandardMaterial({
    color: 0xfffdf2,
    emissive: 0xffe49e,
    emissiveIntensity: selfLit ? 2.2 : 1.55,
    roughness: 0.08,
    metalness: 0.15
  });

  // 1. Coiled brass spiral tree-topper spring finial (y = 0 -> y = springH)
  const springPts = [];
  const springTurns = 3.2;
  const springSteps = 28;
  for (let i = 0; i <= springSteps; i++) {
    const t = i / springSteps;
    const ang = t * Math.PI * 2 * springTurns;
    const sr = outerR * (0.20 * (1 - t * 0.68));
    springPts.push(new THREE.Vector3(Math.cos(ang) * sr, t * springH, Math.sin(ang) * sr));
  }
  const springCurve = new THREE.CatmullRomCurve3(springPts);
  const springMesh = new THREE.Mesh(
    new THREE.TubeGeometry(springCurve, 28, Math.max(0.008, outerR * 0.032), 6, false),
    warmBrassMat
  );
  starGroup.add(springMesh);

  // Small decorative collar bead where the star mounts onto the finial
  const collar = new THREE.Mesh(
    new THREE.SphereGeometry(outerR * 0.10, 10, 8),
    warmBrassMat
  );
  collar.position.y = springH + outerR * 0.04;
  starGroup.add(collar);

  // 2. True 3D Faceted Diamond-Ridge 5-Pointed Star Geometry (front & back raised apexes!)
  function buildFacetedStarGeo(R, innerRatio, zDepth) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? R : R * innerRatio;
      const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const verts = [];
    for (let i = 0; i < 10; i++) {
      const p1 = pts[i];
      const p2 = pts[(i + 1) % 10];
      // Front facet (CCW facing +Z)
      verts.push(0, 0, zDepth, p1[0], p1[1], 0, p2[0], p2[1], 0);
      // Back facet (CCW facing -Z)
      verts.push(0, 0, -zDepth, p2[0], p2[1], 0, p1[0], p1[1], 0);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geo.computeVertexNormals();
    return geo;
  }

  const mainStar = new THREE.Mesh(buildFacetedStarGeo(outerR, 0.38, outerR * 0.30), champagneGoldMat);
  mainStar.position.y = starCenterY;
  starGroup.add(mainStar);

  // 3. Delicate 5-point secondary gilded starburst rays tucked behind the valleys
  const rayStar = new THREE.Mesh(buildFacetedStarGeo(outerR * 0.68, 0.22, outerR * 0.14), warmBrassMat);
  rayStar.position.y = starCenterY;
  rayStar.rotation.z = Math.PI / 5;
  starGroup.add(rayStar);

  // 4. Sparkling faceted crystal diamond jewel at the star's heart (front & back glow)
  const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(outerR * 0.22, 0), crystalCoreMat);
  jewel.scale.set(1, 1, 1.45);
  jewel.position.y = starCenterY;
  starGroup.add(jewel);

  starGroup.userData.starMat = champagneGoldMat;
  starGroup.userData.crystalMat = crystalCoreMat;

  // 5. Soft warm starlight aura halo
  if (haloTexture) {
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTexture,
        color: 0xffe49a,
        transparent: true,
        opacity: selfLit ? 0.78 : 0.56,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    halo.scale.set(outerR * 3.6, outerR * 3.6, 1);
    halo.position.y = starCenterY;
    starGroup.add(halo);
    starGroup.userData.halo = halo;
  }

  return starGroup;
}

/**
 * Creates an ornate Victorian fairy-tale sleigh with S-curved sides, gilded runners,
 * front brass lantern, overflowing gifts, detailed Santa Claus, and TWO sculpted
 * flying reindeer with multi-branched antlers, jingle-bell collars & curved reins.
 */
export function createSantaSleighTeam(scale = 1) {
  const root = new THREE.Group();

  const velvetRed = new THREE.MeshStandardMaterial({ color: 0xb81d28, roughness: 0.36, metalness: 0.14 });
  const darkWood = new THREE.MeshStandardMaterial({ color: 0x4f2614, roughness: 0.55 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd564, roughness: 0.2, metalness: 0.85 });
  const whiteFurMat = new THREE.MeshStandardMaterial({ color: 0xfff8f0, roughness: 0.88 });
  const blackLeather = new THREE.MeshStandardMaterial({ color: 0x1b1a20, roughness: 0.42 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xffcfb3, roughness: 0.58 });
  const blushMat = new THREE.MeshStandardMaterial({ color: 0xf08088, roughness: 0.65 });

  // =========================================================================
  // 1. ORNATE CURVED FAIRY-TALE SLEIGH
  // =========================================================================
  const sleigh = new THREE.Group();

  // S-curved wooden/velvet side panels (ExtrudeGeometry)
  const sideShape = new THREE.Shape();
  sideShape.moveTo(-0.46, 0.12);
  sideShape.bezierCurveTo(-0.56, 0.34, -0.52, 0.56, -0.34, 0.56);
  sideShape.bezierCurveTo(-0.18, 0.56, -0.14, 0.34, 0.04, 0.33);
  sideShape.bezierCurveTo(0.24, 0.32, 0.34, 0.44, 0.46, 0.42);
  sideShape.bezierCurveTo(0.54, 0.4, 0.52, 0.22, 0.38, 0.12);
  sideShape.closePath();

  const sideGeo = new THREE.ExtrudeGeometry(sideShape, {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2
  });

  [-0.25, 0.205].forEach((sz) => {
    const panel = new THREE.Mesh(sideGeo, velvetRed);
    panel.position.z = sz;
    panel.castShadow = true;
    sleigh.add(panel);
  });

  // Floorboard, curved front dashboard, plush seat & curved backrest
  const floorBoard = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.06, 0.46), darkWood);
  floorBoard.position.set(0, 0.14, 0);
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.28, 0.46), velvetRed);
  dash.position.set(0.42, 0.28, 0);
  dash.rotation.z = -0.3;
  const dashTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.5, 10), goldMat);
  dashTrim.rotation.x = Math.PI / 2;
  dashTrim.position.set(0.46, 0.41, 0);

  const seatCushion = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, 0.42), velvetRed);
  seatCushion.position.set(0.05, 0.24, 0);
  const backPanel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.38, 0.46), velvetRed);
  backPanel.position.set(-0.42, 0.34, 0);
  backPanel.rotation.z = 0.28;
  const backTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.52, 10), goldMat);
  backTrim.rotation.x = Math.PI / 2;
  backTrim.position.set(-0.46, 0.52, 0);
  sleigh.add(floorBoard, dash, dashTrim, seatCushion, backPanel, backTrim);

  // Scrolled gilded iron runners (TubeGeometry along smooth curve + vertical struts)
  [-0.22, 0.22].forEach((rz) => {
    const runnerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.56, 0.08, rz),
      new THREE.Vector3(-0.42, 0.02, rz),
      new THREE.Vector3(0.0, 0.02, rz),
      new THREE.Vector3(0.44, 0.04, rz),
      new THREE.Vector3(0.62, 0.18, rz),
      new THREE.Vector3(0.56, 0.3, rz),
      new THREE.Vector3(0.46, 0.24, rz)
    ]);
    const runner = new THREE.Mesh(new THREE.TubeGeometry(runnerCurve, 28, 0.02, 8, false), goldMat);
    sleigh.add(runner);

    // Ornate golden support struts connecting runner to sleigh body
    [-0.28, 0.12, 0.34].forEach((sx) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.13, 6), goldMat);
      strut.position.set(sx, 0.085, rz);
      sleigh.add(strut);
    });

    // Side golden scrollwork stripe
    const trimCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.44, 0.42, rz + Math.sign(rz) * 0.045),
      new THREE.Vector3(-0.18, 0.36, rz + Math.sign(rz) * 0.045),
      new THREE.Vector3(0.15, 0.28, rz + Math.sign(rz) * 0.045),
      new THREE.Vector3(0.42, 0.34, rz + Math.sign(rz) * 0.045)
    ]);
    sleigh.add(new THREE.Mesh(new THREE.TubeGeometry(trimCurve, 18, 0.014, 6, false), goldMat));
  });

  // Glowing brass lantern mounted on the sleigh's front bow
  const lanternStem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 6), goldMat);
  lanternStem.position.set(0.48, 0.48, 0);
  const lanternGlass = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0xfff0b3, emissive: 0xffc852, emissiveIntensity: 2.2 })
  );
  lanternGlass.position.set(0.48, 0.56, 0);
  const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.06, 8), goldMat);
  lanternCap.position.set(0.48, 0.62, 0);
  sleigh.add(lanternStem, lanternGlass, lanternCap);

  // Overflowing green velvet toy sack + colorful miniature gift boxes in back
  const sack = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 14, 12),
    new THREE.MeshStandardMaterial({ color: 0x1f6e44, roughness: 0.78 })
  );
  sack.scale.set(0.95, 1.15, 1.05);
  sack.position.set(-0.24, 0.38, 0);
  const sackTie = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.022, 8, 12), goldMat);
  sackTie.rotation.x = Math.PI / 2;
  sackTie.position.set(-0.24, 0.55, 0);
  sleigh.add(sack, sackTie);

  [
    [-0.14, 0.44, 0.14, 0x3b82d6],
    [-0.31, 0.48, -0.11, 0xe8b23c],
    [-0.17, 0.52, -0.07, 0xd93545]
  ].forEach(([gx, gy, gz, gcol]) => {
    const gb = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, 0.12, 0.13),
      new THREE.MeshStandardMaterial({ color: gcol, roughness: 0.4 })
    );
    gb.position.set(gx, gy, gz);
    gb.rotation.y = gx * 3;
    sleigh.add(gb);
  });

  // =========================================================================
  // 2. IMAGE-1 PLUSH PATCHWORK TARTAN SANTA CLAUS (Rich Fabric & Fur Detail!)
  // =========================================================================
  const santa = new THREE.Group();
  santa.position.set(0.08, 0.27, 0);

  const plaidBeigeMat = new THREE.MeshStandardMaterial({ map: createSantaPlaidTexture('beige'), roughness: 0.88 });
  const plaidRedMat = new THREE.MeshStandardMaterial({ map: createSantaPlaidTexture('crimson'), roughness: 0.86 });
  const brownFurMat = new THREE.MeshStandardMaterial({ color: 0x7c5332, roughness: 0.96 });
  const creamPlushMat = new THREE.MeshStandardMaterial({ color: 0xfff8ec, roughness: 0.92 });
  const mittenBeigeMat = new THREE.MeshStandardMaterial({ color: 0xe8c99e, roughness: 0.85 });
  const pineNeedleMat = new THREE.MeshStandardMaterial({ color: 0x225c36, roughness: 0.78 });

  // Chubby plush patchwork coat torso with brown teddy-fur hem & diamond wooden button patch (Image 1!)
  const coatLower = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.175, 0.25, 16), plaidRedMat);
  coatLower.position.y = 0.13;
  const furHem = new THREE.Mesh(new THREE.TorusGeometry(0.172, 0.034, 10, 18), brownFurMat);
  furHem.rotation.x = Math.PI / 2;
  furHem.position.y = 0.025;
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.145, 16, 12), plaidRedMat);
  chest.scale.set(1.04, 1.08, 1.06);
  chest.position.y = 0.25;

  // Signature Image-1 green-and-red diamond fabric patch with wooden button!
  const patchOuter = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.085, 0.085), velvetRed);
  patchOuter.rotation.x = Math.PI / 4;
  patchOuter.position.set(0.145, 0.14, 0.02);
  const patchInner = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.062, 0.062), pineNeedleMat);
  patchInner.rotation.x = Math.PI / 4;
  patchInner.position.set(0.147, 0.14, 0.02);
  const woodBtn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.024, 0.015, 12),
    new THREE.MeshStandardMaterial({ color: 0xd9b07a, roughness: 0.65 })
  );
  woodBtn.rotation.z = Math.PI / 2;
  woodBtn.position.set(0.162, 0.14, 0.02);
  santa.add(coatLower, furHem, chest, patchOuter, patchInner, woodBtn);

  // Tartan plaid sleeves + thick brown teddy-fur cuffs + soft beige mittens (single connected hierarchy — ZERO gap!)
  [-1, 1].forEach((side) => {
    const armGroup = new THREE.Group();
    armGroup.position.set(0.05, 0.29, side * 0.135);
    armGroup.rotation.z = -0.35; // Reaching forward cleanly toward the reins
    armGroup.rotation.y = side * -0.14;

    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.16, 8, 12), plaidRedMat);
    sleeve.rotation.z = Math.PI / 2;
    sleeve.position.set(0.09, 0, 0);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.049, 0.025, 8, 14), brownFurMat);
    cuff.rotation.y = Math.PI / 2;
    cuff.position.set(0.185, 0, 0);
    const mitten = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 10), mittenBeigeMat);
    mitten.scale.set(1.25, 0.92, 0.92);
    mitten.position.set(0.225, 0, 0);
    // Cute thumb nub on each mitten
    const thumb = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), mittenBeigeMat);
    thumb.position.set(0.215, 0.032, -side * 0.024);

    armGroup.add(sleeve, cuff, mitten, thumb);
    santa.add(armGroup);
  });

  // Soft plush peach face with detailed bead eyes + eye-sparkles, fluffy brows, rosy cheeks, button nose & warm smile!
  const sHead = new THREE.Mesh(new THREE.SphereGeometry(0.118, 18, 14), skinMat);
  sHead.position.y = 0.435;
  santa.add(sHead);

  const eyeSparkleMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  [-1, 1].forEach((side) => {
    const ez = side * 0.032;
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 10), blackLeather);
    eye.position.set(0.108, 0.456, ez);
    // Tiny white glint in each eye so Santa looks alive & warm!
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.005, 6, 6), eyeSparkleMat);
    glint.position.set(0.122, 0.462, ez - side * 0.004);
    // Fluffy cream eyebrow
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.028, 4, 8), creamPlushMat);
    brow.rotation.x = Math.PI / 2 + side * 0.18;
    brow.position.set(0.106, 0.484, ez);
    // Rosy plush cheek
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 8), blushMat);
    cheek.scale.set(0.6, 0.78, 1.15);
    cheek.position.set(0.098, 0.422, side * 0.068);
    santa.add(eye, glint, brow, cheek);
  });
  const sNose = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), blushMat);
  sNose.scale.set(1.05, 0.9, 1.05);
  sNose.position.set(0.124, 0.43, 0);
  santa.add(sNose);

  // Huge fluffy cream-white plush triangular beard + plump pillowy mustache + warm tiny smile peeking below!
  const beardMain = new THREE.Mesh(new THREE.SphereGeometry(0.142, 16, 14), creamPlushMat);
  beardMain.scale.set(0.86, 1.32, 1.06);
  beardMain.position.set(0.076, 0.305, 0);
  const stache = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.092, 8, 12), creamPlushMat);
  stache.rotation.x = Math.PI / 2;
  stache.position.set(0.122, 0.394, 0);
  const sSmile = new THREE.Mesh(
    new THREE.TorusGeometry(0.024, 0.006, 6, 10, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xa83238, roughness: 0.5 })
  );
  sSmile.rotation.y = Math.PI / 2;
  sSmile.rotation.x = Math.PI;
  sSmile.position.set(0.126, 0.368, 0);
  santa.add(beardMain, stache, sSmile);

  // Tall curved beige-tartan plaid hat with brown fur cuff, pine sprig + holly berries & cream pom-pom (Image 1!)
  const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.112, 0.036, 10, 18), brownFurMat);
  hatBrim.rotation.x = Math.PI / 2;
  hatBrim.position.set(0, 0.505, 0);
  const hatCrown = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 16), plaidBeigeMat);
  hatCrown.position.set(-0.02, 0.63, 0);
  hatCrown.rotation.z = 0.22;
  const hatTipCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.04, 0.74, 0),
    new THREE.Vector3(-0.1, 0.82, 0),
    new THREE.Vector3(-0.2, 0.78, 0.02),
    new THREE.Vector3(-0.25, 0.68, 0.04)
  ]);
  const hatTip = new THREE.Mesh(new THREE.TubeGeometry(hatTipCurve, 14, 0.036, 8, false), velvetRed);
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 12), creamPlushMat);
  pom.position.set(-0.25, 0.67, 0.04);

  // Pine needle tuft + 3 red holly berries tucked into the hat brim (Image 1!)
  for (let p = -1; p <= 1; p++) {
    const sprig = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.14, 6), pineNeedleMat);
    sprig.position.set(0.03, 0.58, -0.1 + p * 0.018);
    sprig.rotation.x = -0.45 + p * 0.16;
    sprig.rotation.z = 0.2;
    santa.add(sprig);
  }
  [
    [0.05, 0.535, -0.105],
    [0.068, 0.545, -0.088],
    [0.045, 0.555, -0.085]
  ].forEach(([bx, by, bz]) => {
    const berry = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), velvetRed);
    berry.position.set(bx, by, bz);
    santa.add(berry);
  });

  santa.add(hatBrim, hatCrown, hatTip, pom);

  sleigh.add(santa);
  root.add(sleigh);

  // =========================================================================
  // 3. TWO SCULPTED GRACEFUL REINDEER WITH BRANCHED ANTLERS & BELL COLLARS
  // =========================================================================
  const deerCoatMat = new THREE.MeshStandardMaterial({ color: 0x8d522c, roughness: 0.68 });
  const deerBellyMat = new THREE.MeshStandardMaterial({ color: 0xd9b58c, roughness: 0.75 });
  const antlerMat = new THREE.MeshStandardMaterial({ color: 0xdec094, roughness: 0.55 });
  const hoofMat = new THREE.MeshStandardMaterial({ color: 0x221814, roughness: 0.45 });

  const makeReindeer = (isLead) => {
    const deer = new THREE.Group();

    // Contoured torso (chest + midsection + hindquarters + pale belly)
    const chestSphere = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), deerCoatMat);
    chestSphere.scale.set(1.15, 1.05, 0.88);
    chestSphere.position.set(0.12, 0.23, 0);
    const midTorso = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.24, 8, 12), deerCoatMat);
    midTorso.rotation.z = Math.PI / 2;
    midTorso.position.set(0, 0.22, 0);
    const rump = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 10), deerCoatMat);
    rump.scale.set(1.1, 1.0, 0.88);
    rump.position.set(-0.15, 0.22, 0);
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), deerBellyMat);
    belly.scale.set(1.8, 0.65, 0.72);
    belly.position.set(0, 0.16, 0);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.11, 8), whiteFurMat);
    tail.rotation.z = 0.85;
    tail.position.set(-0.27, 0.27, 0);
    deer.add(chestSphere, midTorso, rump, belly, tail);

    // Graceful arched neck + festive red leather jingle-bell collar
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.088, 0.26, 12), deerCoatMat);
    neck.position.set(0.21, 0.35, 0);
    neck.rotation.z = -0.42;
    deer.add(neck);

    const dCollar = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.02, 8, 14), velvetRed);
    dCollar.position.set(0.19, 0.3, 0);
    dCollar.rotation.y = Math.PI / 2;
    dCollar.rotation.x = 0.45;
    deer.add(dCollar);
    for (let b = 0; b < 4; b++) {
      const ba = (b / 4) * Math.PI * 2;
      const bell = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), goldMat);
      bell.position.set(0.2 + Math.cos(ba) * 0.05, 0.28 + Math.sin(ba) * 0.05, Math.sin(ba) * 0.085);
      deer.add(bell);
    }

    // Sculpted head + tapered muzzle + ears + eyes + Rudolph glowing ruby nose
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), deerCoatMat);
    skull.position.set(0.28, 0.47, 0);
    const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.06, 0.14, 10), deerCoatMat);
    snout.rotation.z = Math.PI / 2 + 0.12;
    snout.position.set(0.36, 0.45, 0);
    deer.add(skull, snout);

    [-0.055, 0.055].forEach((ez) => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 8), deerCoatMat);
      ear.position.set(0.24, 0.54, ez);
      ear.rotation.z = 0.6;
      ear.rotation.x = ez * 7;
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), hoofMat);
      eye.position.set(0.33, 0.49, ez * 0.85);
      deer.add(ear, eye);
    });

    const noseMat = isLead
      ? new THREE.MeshStandardMaterial({ color: 0xff2b38, emissive: 0xff2b38, emissiveIntensity: 2.3 })
      : hoofMat;
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), noseMat);
    nose.position.set(0.435, 0.445, 0);
    deer.add(nose);

    // Multi-branched sculpted antlers (main beam + brow tine + upper fork!)
    [-1, 1].forEach((side) => {
      const antGroup = new THREE.Group();
      antGroup.position.set(0.26, 0.53, side * 0.042);
      const mainBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.015, 0.26, 7), antlerMat);
      mainBeam.position.set(-0.04, 0.12, side * 0.04);
      mainBeam.rotation.z = 0.35;
      mainBeam.rotation.x = side * 0.32;

      const browTine = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.01, 0.12, 6), antlerMat);
      browTine.position.set(0.02, 0.1, side * 0.03);
      browTine.rotation.z = -0.55;

      const upperFork = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.01, 0.13, 6), antlerMat);
      upperFork.position.set(-0.02, 0.21, side * 0.08);
      upperFork.rotation.z = -0.25;
      upperFork.rotation.x = side * 0.4;

      antGroup.add(mainBeam, browTine, upperFork);
      deer.add(antGroup);
    });

    // 4 Jointed galloping legs with dark hooves
    const legs = [];
    [
      [0.14, 0.065],
      [0.14, -0.065],
      [-0.16, 0.065],
      [-0.16, -0.065]
    ].forEach(([lx, lz], idx) => {
      const legPivot = new THREE.Group();
      legPivot.position.set(lx, 0.16, lz);
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.02, 0.15, 8), deerCoatMat);
      upper.position.y = -0.075;
      const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.016, 0.13, 8), deerCoatMat);
      lower.position.set(idx < 2 ? 0.025 : -0.02, -0.19, 0);
      lower.rotation.z = idx < 2 ? 0.25 : -0.2;
      const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.035, 8), hoofMat);
      hoof.position.set(idx < 2 ? 0.04 : -0.03, -0.26, 0);
      legPivot.add(upper, lower, hoof);
      legPivot.rotation.z = idx < 2 ? -0.45 : 0.45;
      deer.add(legPivot);
      legs.push(legPivot);
    });
    deer.userData.legs = legs;
    return deer;
  };

  // Two reindeer side-by-side leading the sleigh (+X forward)
  const deer1 = makeReindeer(true);
  deer1.position.set(1.26, 0.06, -0.22);
  const deer2 = makeReindeer(false);
  deer2.position.set(1.26, 0.06, 0.22);
  root.add(deer1, deer2);

  // Graceful curved golden reins arcing from Santa's hands to both reindeer collars
  const reinMat = new THREE.MeshStandardMaterial({
    color: 0xffe07a,
    emissive: 0xffc845,
    emissiveIntensity: 0.45,
    metalness: 0.65,
    roughness: 0.25
  });
  [-0.22, 0.22].forEach((rz) => {
    const reinCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.32, 0.48, rz * 0.58),
      new THREE.Vector3(0.75, 0.34, rz * 0.85),
      new THREE.Vector3(1.12, 0.32, rz),
      new THREE.Vector3(1.42, 0.37, rz)
    ]);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(reinCurve, 18, 0.009, 6, false), reinMat));
  });

  root.scale.setScalar(scale);
  root.userData.reindeer = [deer1, deer2];
  return root;
}

/**
 * Merges static meshes inside `root` by (material.uuid, castShadow, receiveShadow, interactiveKey)
 * to dramatically reduce WebGL draw calls (10x-30x fewer draw calls on mobile & desktop)
 * with zero visual change and full preservation of `userData.interactive` click targets.
 * Any Object3D in `skipList` (and all of its descendants) is left completely untouched.
 */
/**
 * Marks a 3D Group/Object as independently selectable & movable in Free Builder Mode.
 */
export function tagEditable(obj, name) {
  if (!obj) return obj;
  obj.userData.editable = { name };
  return obj;
}

export function mergeStaticMeshes(root, skipList = [], skipMaterials = []) {
  if (!root) return;
  const skipSet = new Set(skipList.filter(Boolean));
  const skipMatSet = new Set(skipMaterials.filter(Boolean));
  const editableSubtrees = [];

  root.updateMatrixWorld(true);
  const invRoot = root.matrixWorld.clone().invert();
  const tempMat = new THREE.Matrix4();

  // Bucket key -> { material, castShadow, receiveShadow, interactive, hasColor, meshes: [] }
  const buckets = new Map();

  function getMaterialKey(mat) {
    if (skipMatSet.has(mat)) return `u:${mat.uuid}`;
    if (mat.isMeshStandardMaterial || mat.isMeshBasicMaterial || mat.isMeshLambertMaterial) {
      const c = mat.color ? mat.color.getHexString() : '';
      const e = mat.emissive ? mat.emissive.getHexString() : '';
      const ei = mat.emissiveIntensity !== undefined ? mat.emissiveIntensity.toFixed(2) : '';
      const r = mat.roughness !== undefined ? mat.roughness.toFixed(2) : '';
      const m = mat.metalness !== undefined ? mat.metalness.toFixed(2) : '';
      const o = mat.opacity !== undefined ? mat.opacity.toFixed(2) : '1';
      const mapId = mat.map ? mat.map.uuid : '';
      const bumpId = mat.bumpMap ? mat.bumpMap.uuid : '';
      const roughId = mat.roughnessMap ? mat.roughnessMap.uuid : '';
      return `s:${mat.type}|${c}|${e}|${ei}|${r}|${m}|${o}|${mat.transparent ? 1 : 0}|${mat.side}|${mat.flatShading ? 1 : 0}|${mapId}|${bumpId}|${roughId}`;
    }
    return `u:${mat.uuid}`;
  }

  function getInteractive(obj) {
    let cur = obj;
    while (cur) {
      if (cur.userData && (cur.userData.interact || cur.userData.interactive)) {
        return cur.userData.interact || cur.userData.interactive;
      }
      if (cur === root) break;
      cur = cur.parent;
    }
    return null;
  }

  function walk(node) {
    if (!node || skipSet.has(node) || !node.visible) return;
    // Preserve every `editable` building / plant / prop as its own movable group,
    // and batch its internal static meshes separately!
    if (node !== root && node.userData && node.userData.editable) {
      editableSubtrees.push(node);
      return;
    }
    if (node.isMesh) {
      if (
        !node.isInstancedMesh &&
        !node.isSkinnedMesh &&
        node.geometry &&
        node.material &&
        !Array.isArray(node.material) &&
        !node.morphTargetInfluences &&
        node.geometry.attributes &&
        node.geometry.attributes.position
      ) {
        tempMat.multiplyMatrices(invRoot, node.matrixWorld);
        // Skip negative-scale mirrored meshes to preserve exact winding/normals
        if (tempMat.determinant() > 0) {
          const interactive = getInteractive(node);
          const interKey = interactive ? JSON.stringify(interactive) : '';
          const hasColor = Boolean(node.geometry.attributes.color);
          const matKey = getMaterialKey(node.material);
          const key = `${matKey}|${node.castShadow ? 1 : 0}|${node.receiveShadow ? 1 : 0}|${hasColor ? 1 : 0}|${interKey}`;
          let bucket = buckets.get(key);
          if (!bucket) {
            bucket = {
              material: node.material,
              castShadow: node.castShadow,
              receiveShadow: node.receiveShadow,
              interactive,
              hasColor,
              meshes: []
            };
            buckets.set(key, bucket);
          }
          bucket.meshes.push({ mesh: node, matrix: tempMat.clone() });
        }
      }
    }
    const children = node.children;
    for (let i = 0; i < children.length; i++) {
      walk(children[i]);
    }
  }

  walk(root);

  for (const bucket of buckets.values()) {
    if (bucket.meshes.length < 2) continue;

    let totalVerts = 0;
    let anyUv = false;
    const prepared = [];

    for (const entry of bucket.meshes) {
      const src = entry.mesh.geometry;
      const g = src.index ? src.toNonIndexed() : src.clone();
      g.applyMatrix4(entry.matrix);
      if (!g.attributes.normal) g.computeVertexNormals();
      if (g.attributes.uv) anyUv = true;
      totalVerts += g.attributes.position.count;
      prepared.push({ geo: g, mesh: entry.mesh });
    }

    if (totalVerts === 0) continue;

    const positions = new Float32Array(totalVerts * 3);
    const normals = new Float32Array(totalVerts * 3);
    const uvs = anyUv ? new Float32Array(totalVerts * 2) : null;
    const colors = bucket.hasColor ? new Float32Array(totalVerts * 3) : null;

    let vOffset = 0;
    for (const item of prepared) {
      const g = item.geo;
      const posAttr = g.attributes.position;
      const normAttr = g.attributes.normal;
      const count = posAttr.count;

      for (let i = 0; i < count; i++) {
        const i3 = (vOffset + i) * 3;
        positions[i3] = posAttr.getX(i);
        positions[i3 + 1] = posAttr.getY(i);
        positions[i3 + 2] = posAttr.getZ(i);
        normals[i3] = normAttr.getX(i);
        normals[i3 + 1] = normAttr.getY(i);
        normals[i3 + 2] = normAttr.getZ(i);
      }

      if (uvs) {
        const uvAttr = g.attributes.uv;
        if (uvAttr) {
          for (let i = 0; i < count; i++) {
            const i2 = (vOffset + i) * 2;
            uvs[i2] = uvAttr.getX(i);
            uvs[i2 + 1] = uvAttr.getY(i);
          }
        }
      }

      if (colors) {
        const colAttr = g.attributes.color;
        if (colAttr) {
          for (let i = 0; i < count; i++) {
            const i3 = (vOffset + i) * 3;
            colors[i3] = colAttr.getX(i);
            colors[i3 + 1] = colAttr.getY(i);
            colors[i3 + 2] = colAttr.getZ(i);
          }
        }
      }

      vOffset += count;
      g.dispose();
      if (item.mesh.parent) item.mesh.parent.remove(item.mesh);
    }

    const mergedGeo = new THREE.BufferGeometry();
    mergedGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    mergedGeo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    if (uvs) mergedGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    if (colors) mergedGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    mergedGeo.computeBoundingSphere();

    const mergedMesh = new THREE.Mesh(mergedGeo, bucket.material);
    mergedMesh.castShadow = bucket.castShadow;
    mergedMesh.receiveShadow = bucket.receiveShadow;
    if (bucket.interactive) {
      mergedMesh.userData.interact = bucket.interactive;
      mergedMesh.userData.interactive = bucket.interactive;
    }
    root.add(mergedMesh);
  }

  for (const sub of editableSubtrees) {
    mergeStaticMeshes(sub, skipList, skipMaterials);
  }
}

/**
 * Shared Ornate Vintage Pedestal Mailbox with animated 3D wax-sealed letter spit-out.
 * Used in both sage-mint (Gingerbread House front) and crimson-red (Town front plaza).
 */
export function createVintagePedestalMailbox({
  theme = 'sage',
  mailboxId = 'gingerbread',
  label = '📮 复古圣诞邮筒（双击吐信 / 长按进明信片工坊）',
  message = '📮 复古圣诞邮筒：【双击】吐出一封圣诞来信，【长按】打开 3D 圣诞明信片工坊！'
} = {}) {
  const palette =
    theme === 'crimson'
      ? {
          bodyHex: 0xbf242c,
          darkHex: 0x80151c,
          faceBg: '#ab1d25',
          borderHex: '#d9ad54',
          scrollHex: '#ecc96e',
          textHex: '#fff6e3',
          flapGlow: '#f2cf78'
        }
      : {
          bodyHex: 0xa6c2b7,
          darkHex: 0x7b9b8e,
          faceBg: '#b4cdc2',
          borderHex: '#6f8f82',
          scrollHex: '#c99742',
          textHex: '#9e1c24',
          flapGlow: '#d4a24c'
        };

  const group = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: palette.bodyHex, roughness: 0.44, metalness: 0.18 });
  const trimMat = new THREE.MeshStandardMaterial({ color: palette.darkHex, roughness: 0.48, metalness: 0.22 });
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf7f9ff, roughness: 0.72, metalness: 0.02 });

  // Procedural front face texture: scroll flourish, dark mail slot, cursive "Merry Christmas", snowflakes & gold stars
  const mc = document.createElement('canvas');
  mc.width = 256;
  mc.height = 256;
  const mctx = mc.getContext('2d');
  mctx.fillStyle = palette.faceBg;
  mctx.fillRect(0, 0, 256, 256);

  mctx.strokeStyle = palette.borderHex;
  mctx.lineWidth = 8;
  mctx.strokeRect(6, 6, 244, 244);

  mctx.strokeStyle = palette.scrollHex;
  mctx.lineWidth = 5;
  mctx.beginPath();
  mctx.moveTo(46, 54);
  mctx.bezierCurveTo(75, 70, 118, 22, 128, 48);
  mctx.bezierCurveTo(138, 22, 181, 70, 210, 54);
  mctx.stroke();

  mctx.fillStyle = '#121514';
  mctx.fillRect(46, 74, 164, 28);

  mctx.fillStyle = palette.textHex;
  mctx.textAlign = 'center';
  mctx.textBaseline = 'middle';
  mctx.font = 'italic bold 44px Georgia, "Times New Roman", serif';
  mctx.fillText('Merry', 128, 148);
  mctx.font = 'italic bold 40px Georgia, "Times New Roman", serif';
  mctx.fillText('Christmas', 128, 198);

  const drawFlake = (fx, fy, r) => {
    mctx.strokeStyle = '#ffffff';
    mctx.lineWidth = 2.4;
    for (let k = 0; k < 3; k++) {
      const a = (k * Math.PI) / 3;
      mctx.beginPath();
      mctx.moveTo(fx - Math.cos(a) * r, fy - Math.sin(a) * r);
      mctx.lineTo(fx + Math.cos(a) * r, fy + Math.sin(a) * r);
      mctx.stroke();
    }
  };
  drawFlake(34, 146, 11);
  drawFlake(222, 142, 12);
  drawFlake(192, 232, 9);
  mctx.fillStyle = palette.flapGlow;
  [
    [48, 124],
    [218, 174],
    [32, 222],
    [224, 230]
  ].forEach(([sx, sy]) => {
    mctx.beginPath();
    mctx.arc(sx, sy, 3.8, 0, Math.PI * 2);
    mctx.fill();
  });

  const faceTex = new THREE.CanvasTexture(mc);
  faceTex.colorSpace = THREE.SRGBColorSpace;
  const faceMat = new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.42, metalness: 0.12 });

  // Turned pedestal base & slender post
  const base1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.07, 20), bodyMat);
  base1.position.y = 0.035;
  const base2 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.20, 0.06, 18), trimMat);
  base2.position.y = 0.095;
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.062, 0.86, 14), bodyMat);
  stem.position.y = 0.55;
  stem.castShadow = true;
  group.add(base1, base2, stem);

  [0.2, 0.3, 0.88].forEach((ry) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.022, 8, 16), trimMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    group.add(ring);
  });

  // Animated Mailbox Head Pivot (extruded arched silhouette + front face + light snow trim)
  const headPivot = new THREE.Group();
  headPivot.position.y = 0.96;

  const archShape = new THREE.Shape();
  archShape.moveTo(-0.26, 0);
  archShape.lineTo(0.26, 0);
  archShape.lineTo(0.26, 0.32);
  archShape.absarc(0, 0.32, 0.26, 0, Math.PI, false);
  archShape.closePath();
  const headGeo = new THREE.ExtrudeGeometry(archShape, {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.015,
    bevelSegments: 2
  });
  headGeo.translate(0, 0, -0.12);
  const headMesh = new THREE.Mesh(headGeo, bodyMat);
  headMesh.castShadow = true;

  const frontPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.44), faceMat);
  frontPlate.position.set(0, 0.26, 0.145);

  const roofSnow = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.032, 8, 16, Math.PI * 0.72), snowMat);
  roofSnow.rotation.z = Math.PI * 0.14;
  roofSnow.position.set(0, 0.33, 0);
  roofSnow.scale.set(1, 0.95, 2.5);

  headPivot.add(headMesh, frontPlate, roofSnow);
  group.add(headPivot);

  // Invisible hit cylinder so double-click & long-press raycasts connect cleanly
  const hitMesh = new THREE.Mesh(
    new THREE.CylinderGeometry(0.44, 0.44, 1.68, 10),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  hitMesh.position.y = 0.84;
  group.add(hitMesh);

  // Tag mailbox first, then attach the floating spit-out 3D letter with its own click action!
  tagInteractive(group, {
    type: 'christmasMailbox',
    mailboxId,
    label,
    message
  });

  // Procedural 3D Wax-Sealed Holiday Letter popped out on Double-Click
  const lc = document.createElement('canvas');
  lc.width = 256;
  lc.height = 176;
  const lctx = lc.getContext('2d');
  lctx.fillStyle = '#fbf5e6';
  lctx.fillRect(0, 0, 256, 176);
  lctx.strokeStyle = '#c4373e';
  lctx.lineWidth = 6;
  lctx.strokeRect(6, 6, 244, 164);
  lctx.strokeStyle = '#b99d72';
  lctx.lineWidth = 3;
  lctx.beginPath();
  lctx.moveTo(8, 8);
  lctx.lineTo(128, 102);
  lctx.lineTo(248, 8);
  lctx.stroke();

  const letterTex = new THREE.CanvasTexture(lc);
  letterTex.colorSpace = THREE.SRGBColorSpace;

  const letterGroup = new THREE.Group();
  function setLetterVisible(vis) {
    letterGroup.visible = vis;
    letterGroup.traverse((obj) => {
      if (obj.isMesh) obj.visible = vis;
    });
  }

  const envMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.36, 0.24, 0.022),
    new THREE.MeshStandardMaterial({ map: letterTex, roughness: 0.65 })
  );
  const sealDisc = new THREE.Mesh(
    new THREE.CylinderGeometry(0.044, 0.048, 0.016, 16),
    new THREE.MeshStandardMaterial({ color: 0xa61d24, roughness: 0.25, metalness: 0.08 })
  );
  sealDisc.rotation.x = Math.PI / 2;
  sealDisc.position.set(0, -0.01, 0.015);
  const letterHitMesh = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.34, 0.14),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
  );
  letterGroup.add(envMesh, sealDisc, letterHitMesh);

  const sparkles = [];
  const sparkMat = new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.9 });
  for (let i = 0; i < 4; i++) {
    const sp = new THREE.Mesh(new THREE.OctahedronGeometry(0.028, 0), sparkMat);
    letterGroup.add(sp);
    sparkles.push(sp);
  }

  tagInteractive(letterGroup, {
    type: 'spitLetter',
    mailboxId,
    label: '💌 点击拆开这封圣诞来信！',
    message: '💌 邮筒为你吐出了一封圣诞信！点击信封可进入 3D 圣诞明信片工坊～'
  });
  group.add(letterGroup);
  setLetterVisible(false);

  const LETTER_NOTES = [
    '💌 啪哒！邮筒吐出一封带红火漆印章的《圣诞星愿来信》！点击漂浮信封或长按邮筒可进入明信片工坊～',
    '💌 叮咚！一封来自北极精灵邮局的暖心信件刚弹出啦！点击信封就能挑卡回信哦～',
    '💌 咔嗒！你的专属圣诞邀请函从邮槽飘出来啦！双击可再领一封，长按邮筒可亲手盖火漆～'
  ];
  let spitCount = 0;
  const spitState = { active: false, timer: 0 };

  function spitLetter() {
    spitState.active = true;
    spitState.timer = 0.001;
    setLetterVisible(true);
    spitCount += 1;
    return LETTER_NOTES[(spitCount - 1) % LETTER_NOTES.length];
  }

  function update(dt, elapsed) {
    if (!spitState.active) return;
    const stepDt = Math.min(dt || 0.016, 0.05);
    spitState.timer += stepDt;
    const t = spitState.timer;

    if (t < 0.48) {
      const p = t / 0.48;
      const easeOut = 1 - Math.pow(1 - p, 3);
      headPivot.rotation.x = Math.sin(p * Math.PI * 2) * 0.20 * (1 - p);
      const squash = Math.sin(p * Math.PI) * 0.11;
      headPivot.scale.set(1 + squash, 1 - squash * 0.9, 1 + squash);

      letterGroup.position.set(
        0,
        THREE.MathUtils.lerp(1.30, 1.56, easeOut) + Math.sin(p * Math.PI) * 0.18,
        THREE.MathUtils.lerp(0.08, 0.56, easeOut)
      );
      letterGroup.rotation.set(
        THREE.MathUtils.lerp(-0.92, -0.14, easeOut),
        Math.sin(p * Math.PI * 2) * 0.25,
        Math.sin(p * Math.PI) * 0.12
      );
      letterGroup.scale.setScalar(THREE.MathUtils.lerp(0.38, 1.12, easeOut));
    } else if (t < 6.1) {
      headPivot.rotation.x = THREE.MathUtils.lerp(headPivot.rotation.x, 0, Math.min(1, stepDt * 12));
      headPivot.scale.lerp(new THREE.Vector3(1, 1, 1), Math.min(1, stepDt * 12));

      letterGroup.position.set(
        Math.sin(elapsed * 1.9) * 0.032,
        1.56 + Math.sin(elapsed * 3.3) * 0.055,
        0.56
      );
      letterGroup.rotation.set(
        -0.14 + Math.cos(elapsed * 2.1) * 0.05,
        Math.sin(elapsed * 1.6) * 0.22,
        Math.sin(elapsed * 2.4) * 0.07
      );
      letterGroup.scale.setScalar(1.06);
    } else if (t < 6.8) {
      const fade = 1 - (t - 6.1) / 0.7;
      letterGroup.scale.setScalar(Math.max(0.01, fade * 1.06));
      letterGroup.position.y += stepDt * 0.24;
    } else {
      spitState.active = false;
      setLetterVisible(false);
      headPivot.rotation.set(0, 0, 0);
      headPivot.scale.set(1, 1, 1);
      return;
    }

    for (let i = 0; i < sparkles.length; i++) {
      const a = elapsed * 3.8 + (i * Math.PI) / 2;
      const r = t < 0.48 ? 0.16 + (t / 0.48) * 0.18 : 0.26;
      sparkles[i].position.set(Math.cos(a) * r, Math.sin(a * 1.4) * 0.14, Math.sin(a) * 0.08 + 0.04);
      sparkles[i].rotation.y = a * 2;
      sparkles[i].rotation.z = a;
    }
  }

  return { group, spitLetter, update };
}
