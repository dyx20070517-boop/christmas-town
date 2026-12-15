import * as THREE from 'three';
import { createCandyStripeTexture } from '../textures.js';
import { tagEditable, tagInteractive } from './helpers.js?v=202612071825';
import {
  addSnowCap,
  createHoundstoothWreath,
  createOrganicLatheBody,
  createPlushFurMaterial,
  createRoundedBoxGeo,
  createTaperedCurveGeo
} from './proModelingKit.js?v=202612080135';

/**
 * Adds Third-Person style 4-layer soulful glossy eyes + rosy oval blush!
 */
function addMiniSoulfulEyes(parent, { xOff = 0.042, y = 0.372, z = 0.092, eyeR = 0.022, irisColor = 0x7c4218 } = {}) {
  const lashMat = new THREE.MeshStandardMaterial({ color: 0x160e12, roughness: 0.22 });
  const irisMat = new THREE.MeshStandardMaterial({
    color: irisColor,
    roughness: 0.16,
    emissive: irisColor,
    emissiveIntensity: 0.18
  });
  const pupilMat = new THREE.MeshStandardMaterial({ color: 0x08060a, roughness: 0.06, metalness: 0.15 });
  const specMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 1.0 });
  const blushMat = new THREE.MeshStandardMaterial({
    color: 0xff94a2,
    roughness: 0.78,
    transparent: true,
    opacity: 0.55
  });

  [-1, 1].forEach((s) => {
    const eg = new THREE.Group();
    eg.position.set(s * xOff, y, z);
    eg.rotation.y = s * 0.18;

    const base = new THREE.Mesh(new THREE.SphereGeometry(eyeR, 12, 10), lashMat);
    base.scale.set(0.95, 1.08, 0.62);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.84, 12, 10), irisMat);
    iris.scale.set(0.95, 1.02, 0.58);
    iris.position.set(0, -eyeR * 0.04, eyeR * 0.16);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.56, 10, 8), pupilMat);
    pupil.scale.set(0.95, 1.02, 0.54);
    pupil.position.set(0, 0, eyeR * 0.34);
    const glBig = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.28, 7, 7), specMat);
    glBig.position.set(s * eyeR * 0.22, eyeR * 0.28, eyeR * 0.58);
    const glSmall = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.14, 6, 6), specMat);
    glSmall.position.set(-s * eyeR * 0.22, -eyeR * 0.26, eyeR * 0.58);
    const lid = new THREE.Mesh(new THREE.TorusGeometry(eyeR * 0.94, eyeR * 0.11, 6, 12, Math.PI * 0.88), lashMat);
    lid.rotation.z = Math.PI * 0.06;
    lid.position.set(0, eyeR * 0.08, eyeR * 0.22);

    eg.add(base, iris, pupil, glBig, glSmall, lid);
    parent.add(eg);

    const cheek = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.84, 9, 7), blushMat);
    cheek.scale.set(1.32, 0.62, 0.32);
    cheek.position.set(s * (xOff + eyeR * 0.72), y - eyeR * 1.15, z - eyeR * 0.16);
    cheek.rotation.y = s * 0.32;
    parent.add(cheek);
  });
}

/**
 * Adds Third-Person signature velvet Christmas capelet with Champagne-Gold Satin Bow & Golden Bell!
 */
function addMiniVelvetCapelet(parent, capeColor = 0x8a101c, y = 0.255) {
  const grp = new THREE.Group();
  grp.position.y = y;
  const velvetMat = createPlushFurMaterial(capeColor, { roughness: 0.78 });
  const goldSatin = new THREE.MeshStandardMaterial({ color: 0xf0cb85, roughness: 0.28, metalness: 0.42 });
  const goldMetal = new THREE.MeshStandardMaterial({ color: 0xe8b84a, roughness: 0.2, metalness: 0.88 });
  const pineMat = createPlushFurMaterial(0x235e36, { roughness: 0.86 });

  const capeGeo = createOrganicLatheBody(
    [
      [0.065, 0.032],
      [0.092, 0.015],
      [0.128, -0.028],
      [0.142, -0.068],
      [0.118, -0.074]
    ],
    { segments: 18 }
  );
  grp.add(new THREE.Mesh(capeGeo, velvetMat));

  // Champagne-gold bow loops + center knot + bell at front
  [-1, 1].forEach((s) => {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.009, 6, 12), goldSatin);
    loop.scale.set(1.25, 0.72, 0.55);
    loop.position.set(s * 0.028, -0.008, 0.098);
    loop.rotation.z = s * 0.28;
    grp.add(loop);
  });
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), goldSatin);
  knot.position.set(0, -0.008, 0.105);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.018, 9, 7), goldMetal);
  bell.position.set(0, -0.032, 0.108);
  const sprig = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.042, 6), pineMat);
  sprig.position.set(0.018, -0.026, 0.102);
  sprig.rotation.z = -0.6;
  grp.add(knot, bell, sprig);
  parent.add(grp);
}

/**
 * Creates a Third-Person Cute Plush Sculpted miniature character for Fairy Streetlamps
 * and the Town / Cabin Carousels ('squirrel' | 'bear' | 'rabbit' | 'gingerbread' | 'santa')!
 */
export function createMiniAnimalActor(species = 'squirrel') {
  const g = new THREE.Group();
  const darkNoseMat = new THREE.MeshStandardMaterial({ color: 0x1e1416, roughness: 0.24 });
  const blushPinkNose = new THREE.MeshStandardMaterial({ color: 0xff8ea2, roughness: 0.4 });
  const mouthLineMat = new THREE.MeshStandardMaterial({ color: 0x4a2c26, roughness: 0.55 });
  const whiteTrimMat = createPlushFurMaterial(0xfffaf2, { roughness: 0.88 });
  const hatRedMat = createPlushFurMaterial(0xc81e2c, { roughness: 0.76 });

  let bodyMat;
  let bellyMat;
  let irisColor = 0x7c4218;
  if (species === 'squirrel') {
    bodyMat = createPlushFurMaterial(0xc8642c, { roughness: 0.86 });
    bellyMat = createPlushFurMaterial(0xfae6cc, { roughness: 0.88 });
    irisColor = 0x8a4c1c;
  } else if (species === 'bear') {
    bodyMat = createPlushFurMaterial(0x9a623c, { roughness: 0.90 });
    bellyMat = createPlushFurMaterial(0xefd3ad, { roughness: 0.88 });
    irisColor = 0x6b3818;
  } else if (species === 'rabbit') {
    bodyMat = createPlushFurMaterial(0xfff8f4, { roughness: 0.90 });
    bellyMat = createPlushFurMaterial(0xffd2de, { roughness: 0.84 });
    irisColor = 0x7a4452;
  } else if (species === 'santa') {
    bodyMat = hatRedMat;
    bellyMat = new THREE.MeshStandardMaterial({ color: 0xffd2b8, roughness: 0.62 });
    irisColor = 0x3b5882;
  } else {
    // gingerbread
    bodyMat = new THREE.MeshStandardMaterial({ color: 0xba6e38, roughness: 0.74 });
    bellyMat = new THREE.MeshStandardMaterial({ color: 0xfffaf4, roughness: 0.32 });
    irisColor = 0x5c2e14;
  }

  // Seamless sculpted plump pear-shaped Lathe torso (zero sphere/cylinder seam!)
  const torsoGeo = createOrganicLatheBody(
    [
      [0.002, 0.05],
      [0.078, 0.06],
      [0.118, 0.115],
      [0.116, 0.185],
      [0.088, 0.245],
      [0.055, 0.285],
      [0.002, 0.295]
    ],
    { segments: 20, scaleX: 1.0, scaleZ: 0.92 }
  );
  const torsoMesh = new THREE.Mesh(torsoGeo, bodyMat);
  g.add(torsoMesh);

  if (species === 'bear') {
    // Paddington-style Royal Blue Duffel Coat + Wooden Toggles + Red Bush Hat!
    const coatBlue = new THREE.MeshStandardMaterial({ color: 0x164182, roughness: 0.78 });
    const paddingtonCoat = new THREE.Mesh(
      createOrganicLatheBody(
        [
          [0.002, 0.05],
          [0.084, 0.06],
          [0.124, 0.115],
          [0.122, 0.185],
          [0.094, 0.245],
          [0.060, 0.285],
          [0.002, 0.295]
        ],
        18
      ),
      coatBlue
    );
    g.add(paddingtonCoat);
    [0.21, 0.15].forEach((ty) => {
      const tog = new THREE.Mesh(
        new THREE.CylinderGeometry(0.01, 0.01, 0.055, 6),
        new THREE.MeshStandardMaterial({ color: 0xd6a666, roughness: 0.48 })
      );
      tog.rotation.z = Math.PI / 2;
      tog.position.set(0, ty, 0.118);
      g.add(tog);
    });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.16, 0.018, 16), hatRedMat);
    brim.position.set(0, 0.455, -0.01);
    brim.rotation.x = -0.14;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.10, 0.105, 14), hatRedMat);
    crown.position.set(0, 0.505, -0.015);
    crown.rotation.x = -0.14;
    g.add(brim, crown);
  } else if (species === 'santa') {
    // Velvet Santa coat white vertical placket, hem trim, black belt & golden buckle
    const hem = new THREE.Mesh(new THREE.TorusGeometry(0.108, 0.022, 8, 18), whiteTrimMat);
    hem.rotation.x = Math.PI / 2;
    hem.position.y = 0.065;
    const belt = new THREE.Mesh(
      new THREE.TorusGeometry(0.116, 0.016, 8, 18),
      new THREE.MeshStandardMaterial({ color: 0x1b1d24, roughness: 0.35 })
    );
    belt.rotation.x = Math.PI / 2;
    belt.position.y = 0.145;
    const buckle = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.044, 0.022),
      new THREE.MeshStandardMaterial({ color: 0xffd258, metalness: 0.85, roughness: 0.22 })
    );
    buckle.position.set(0, 0.145, 0.112);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.022, 8, 16), whiteTrimMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.275;
    g.add(hem, belt, buckle, collar);
  } else if (species !== 'gingerbread' && species !== 'bear') {
    // Soft creamy tummy patch + Third-Person signature velvet gold-bow & bell capelet!
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 10), bellyMat);
    belly.scale.set(0.95, 1.05, 0.48);
    belly.position.set(0, 0.155, 0.074);
    g.add(belly);
    const capeColor = species === 'squirrel' ? 0x245e3c : 0x8a101c;
    addMiniVelvetCapelet(g, capeColor, 0.262);
  } else {
    // Gingerbread royal icing buttons, scalloped wrist/ankle icing & emerald bow tie
    const emeraldMat = new THREE.MeshStandardMaterial({ color: 0x238c50, roughness: 0.38 });
    [0.20, 0.135].forEach((by, i) => {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.021, 9, 7), i === 0 ? hatRedMat : bellyMat);
      btn.position.set(0, by, 0.104);
      g.add(btn);
    });
    [-1, 1].forEach((s) => {
      const bowWing = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.042, 7), emeraldMat);
      bowWing.rotation.z = s * Math.PI * 0.5;
      bowWing.position.set(s * 0.024, 0.268, 0.09);
      g.add(bowWing);
    });
    const bowCenter = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), emeraldMat);
    bowCenter.position.set(0, 0.268, 0.095);
    g.add(bowCenter);
  }

  // Smooth plump rounded chubby head (`Q萌圆润大头`)
  const headMat = species === 'santa' ? bellyMat : bodyMat;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.104, 18, 16), headMat);
  head.scale.set(1.06, 0.96, 0.98);
  head.position.y = 0.362;
  g.add(head);

  // Plush facial mask / puffy cream cheeks for bear, squirrel, rabbit
  if (species === 'bear' || species === 'squirrel' || species === 'rabbit') {
    const faceMask = new THREE.Mesh(new THREE.SphereGeometry(0.056, 12, 10), bellyMat);
    faceMask.scale.set(1.22, 0.88, 0.72);
    faceMask.position.set(0, 0.338, 0.072);
    g.add(faceMask);

    // Sculpted heart nose + cute "ω" smile!
    const nose = new THREE.Mesh(
      new THREE.SphereGeometry(0.017, 10, 8),
      species === 'rabbit' ? blushPinkNose : darkNoseMat
    );
    nose.scale.set(1.25, 0.86, 0.9);
    nose.position.set(0, 0.355, 0.108);
    g.add(nose);
    [-1, 1].forEach((s) => {
      const arc = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.004, 6, 10, Math.PI * 0.88), mouthLineMat);
      arc.rotation.z = Math.PI * 1.06;
      arc.position.set(s * 0.015, 0.338, 0.103);
      g.add(arc);
    });
  } else if (species === 'santa') {
    // Santa's signature sculpted cloud white beard, curled mustache, rosy button nose & tilted pom-pom hat!
    const beardGeo = createOrganicLatheBody(
      [
        [0.002, -0.055],
        [0.048, -0.04],
        [0.088, 0.00],
        [0.098, 0.038],
        [0.002, 0.045]
      ],
      { segments: 14, scaleX: 1.08, scaleZ: 0.72 }
    );
    const beard = new THREE.Mesh(beardGeo, whiteTrimMat);
    beard.position.set(0, 0.305, 0.058);
    g.add(beard);
    [-1, 1].forEach((s) => {
      const stache = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 6), whiteTrimMat);
      stache.scale.set(1.35, 0.75, 0.7);
      stache.position.set(s * 0.024, 0.338, 0.105);
      stache.rotation.z = s * -0.25;
      g.add(stache);
    });
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.021, 10, 8), hatRedMat);
    nose.position.set(0, 0.354, 0.112);
    g.add(nose);

    const hatGroup = new THREE.Group();
    hatGroup.position.set(0, 0.435, -0.006);
    hatGroup.rotation.z = -0.16;
    const brim = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.026, 8, 16), whiteTrimMat);
    brim.rotation.x = Math.PI / 2;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.094, 0.19, 12), hatRedMat);
    cone.position.y = 0.09;
    cone.rotation.x = -0.22;
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), whiteTrimMat);
    pom.position.set(0, 0.18, -0.04);
    hatGroup.add(brim, cone, pom);
    g.add(hatGroup);
  } else {
    // Gingerbread joyful white-icing smile & droopy Santa hat!
    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.030, 0.007, 6, 12, Math.PI), bellyMat);
    smile.rotation.z = Math.PI;
    smile.position.set(0, 0.342, 0.102);
    const hatGroup = new THREE.Group();
    hatGroup.position.set(0.015, 0.438, -0.005);
    hatGroup.rotation.z = -0.22;
    const brim = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.022, 8, 14), whiteTrimMat);
    brim.rotation.x = Math.PI / 2;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.076, 0.16, 12), hatRedMat);
    cone.position.y = 0.078;
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), whiteTrimMat);
    pom.position.y = 0.16;
    hatGroup.add(brim, cone, pom);
    g.add(smile, hatGroup);
  }

  // 4-Layer Soulful Eyes + Rosy Oval Blush!
  addMiniSoulfulEyes(g, { xOff: 0.044, y: 0.376, z: 0.092, eyeR: 0.022, irisColor });

  // Species-specific plush ears & fluffy tails
  if (species === 'squirrel') {
    [-0.068, 0.068].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.074, 9), bodyMat);
      ear.position.set(ex, 0.455, 0);
      ear.rotation.z = ex > 0 ? -0.26 : 0.26;
      const inner = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.046, 7), bellyMat);
      inner.position.set(ex * 0.98, 0.450, 0.014);
      inner.rotation.z = ear.rotation.z;
      g.add(ear, inner);
    });
    const tailGeo = createTaperedCurveGeo(
      [
        new THREE.Vector3(0, 0.11, -0.07),
        new THREE.Vector3(0, 0.22, -0.18),
        new THREE.Vector3(0, 0.39, -0.16),
        new THREE.Vector3(0, 0.45, -0.07)
      ],
      (t) => 0.036 + Math.sin(t * Math.PI) * 0.062,
      16,
      10
    );
    g.add(new THREE.Mesh(tailGeo, bodyMat));
  } else if (species === 'bear') {
    [-0.076, 0.076].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 10), bodyMat);
      ear.position.set(ex, 0.445, 0);
      const inner = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), bellyMat);
      inner.position.set(ex, 0.445, 0.022);
      g.add(ear, inner);
    });
    const tail = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), bodyMat);
    tail.position.set(0, 0.11, -0.10);
    g.add(tail);
  } else if (species === 'rabbit') {
    [-0.046, 0.046].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.125, 6, 10), bodyMat);
      ear.position.set(ex, 0.51, -0.008);
      ear.rotation.z = ex > 0 ? -0.18 : 0.18;
      const inner = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.09, 5, 8), bellyMat);
      inner.position.set(ex, 0.505, 0.012);
      inner.rotation.z = ear.rotation.z;
      g.add(ear, inner);
    });
    const cottonTail = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 10), bodyMat);
    cottonTail.position.set(0, 0.11, -0.105);
    g.add(cottonTail);
  }

  // Plush seamless chubby arms & stubby legs (with cozy mittens/paws)
  const makeLimb = (x, y, len, r, isArm) => {
    const p = new THREE.Group();
    p.position.set(x, y, 0);
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 6, 10), bodyMat);
    m.position.y = -len * 0.5;
    p.add(m);
    if (species === 'bear') {
    // Paddington-style Royal Blue Duffel Coat + Wooden Toggles + Red Bush Hat!
    const coatBlue = new THREE.MeshStandardMaterial({ color: 0x164182, roughness: 0.78 });
    const paddingtonCoat = new THREE.Mesh(
      createOrganicLatheBody(
        [
          [0.002, 0.05],
          [0.084, 0.06],
          [0.124, 0.115],
          [0.122, 0.185],
          [0.094, 0.245],
          [0.060, 0.285],
          [0.002, 0.295]
        ],
        18
      ),
      coatBlue
    );
    g.add(paddingtonCoat);
    [0.21, 0.15].forEach((ty) => {
      const tog = new THREE.Mesh(
        new THREE.CylinderGeometry(0.01, 0.01, 0.055, 6),
        new THREE.MeshStandardMaterial({ color: 0xd6a666, roughness: 0.48 })
      );
      tog.rotation.z = Math.PI / 2;
      tog.position.set(0, ty, 0.118);
      g.add(tog);
    });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.16, 0.018, 16), hatRedMat);
    brim.position.set(0, 0.455, -0.01);
    brim.rotation.x = -0.14;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.10, 0.105, 14), hatRedMat);
    crown.position.set(0, 0.505, -0.015);
    crown.rotation.x = -0.14;
    g.add(brim, crown);
  } else if (species === 'santa') {
      const tipMat = isArm ? whiteTrimMat : new THREE.MeshStandardMaterial({ color: 0x1b1d24, roughness: 0.4 });
      const paw = new THREE.Mesh(new THREE.SphereGeometry(r * 1.15, 8, 8), tipMat);
      paw.position.y = -len;
      p.add(paw);
    }
    g.add(p);
    return p;
  };
  const armL = makeLimb(-0.108, 0.235, 0.085, 0.032, true);
  const armR = makeLimb(0.108, 0.235, 0.085, 0.032, true);
  const legL = makeLimb(-0.052, 0.082, 0.068, 0.035, false);
  const legR = makeLimb(0.052, 0.082, 0.068, 0.035, false);

  g.userData.armL = armL;
  g.userData.armR = armR;
  g.userData.legL = legL;
  g.userData.legR = legR;
  g.userData.species = species;
  return g;
}

/**
 * Builds Image 5's Open Ski-Resort Animal Chairlift:
 * - Brushed steel cable hanger clamp with "70" number badge
 * - Inverted-U curved steel hanger frame
 * - Warm caramel-orange padded 3-seat bench with stitched cushions & black side armrests
 * - Silver pull-down safety bar with twin T-footrest bars!
 */
function createAnimalChairlift(badgeNumber = '70', haloTexture = null) {
  const lift = new THREE.Group();
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xc8d2dc, roughness: 0.32, metalness: 0.80 });
  const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x22262e, roughness: 0.42, metalness: 0.65 });
  const leatherMat = new THREE.MeshStandardMaterial({ color: 0xd07a34, roughness: 0.48, metalness: 0.06 });
  const seamMat = new THREE.MeshStandardMaterial({ color: 0x7a4218, roughness: 0.68 });
  const blueGripMat = new THREE.MeshStandardMaterial({ color: 0x2e64b8, roughness: 0.45 });
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xfff3c4,
    emissive: 0xffbf48,
    emissiveIntensity: 2.35,
    roughness: 0.2
  });

  // Top cable clamp bracket + roller sheaves + number plate (origin y = 0 sits directly ON the cable!)
  const clamp = new THREE.Mesh(createRoundedBoxGeo(0.36, 0.095, 0.085, 0.018, 1), steelMat);
  clamp.position.y = -0.02;
  lift.add(clamp);

  [-0.12, 0.12].forEach((rx) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.032, 12), darkSteelMat);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(rx, 0.025, 0);
    lift.add(wheel);
  });

  // Warm golden beacon lantern on top of the hanger so the cable car gleams softly in the night sky!
  const beaconBulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), beaconMat);
  beaconBulb.position.set(0, 0.075, 0);
  lift.add(beaconBulb);
  if (haloTexture) {
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTexture,
        color: 0xffd272,
        transparent: true,
        opacity: 0.55,
        depthWrite: false
      })
    );
    halo.scale.set(0.68, 0.68, 1);
    halo.position.set(0, 0.075, 0);
    lift.add(halo);
  }

  // Number ("70" / "71") canvas badge on both front & back of clamp
  const nc = document.createElement('canvas');
  nc.width = 128;
  nc.height = 64;
  const nctx = nc.getContext('2d');
  nctx.fillStyle = '#e4ebf2';
  nctx.fillRect(0, 0, 128, 64);
  nctx.fillStyle = '#1c3452';
  nctx.font = 'bold 42px sans-serif';
  nctx.textAlign = 'center';
  nctx.textBaseline = 'middle';
  nctx.fillText(String(badgeNumber), 64, 34);
  const numTex = new THREE.CanvasTexture(nc);
  numTex.colorSpace = THREE.SRGBColorSpace;
  const badgeMat = new THREE.MeshStandardMaterial({ map: numTex, roughness: 0.38 });
  const badgeFront = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.08), badgeMat);
  badgeFront.position.set(0, -0.02, 0.046);
  const badgeBack = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.08), badgeMat);
  badgeBack.rotation.y = Math.PI;
  badgeBack.position.set(0, -0.02, -0.046);
  lift.add(badgeFront, badgeBack);

  // Inverted-U tubular hanger frame hanging down to the bench at y = -0.68
  const hangerCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.46, -0.66, 0),
    new THREE.Vector3(-0.48, -0.14, 0),
    new THREE.Vector3(-0.34, -0.04, 0),
    new THREE.Vector3(0.34, -0.04, 0),
    new THREE.Vector3(0.48, -0.14, 0),
    new THREE.Vector3(0.46, -0.66, 0)
  ]);
  const hangerMesh = new THREE.Mesh(new THREE.TubeGeometry(hangerCurve, 24, 0.024, 8, false), steelMat);
  lift.add(hangerMesh);

  // Steel under-frame bar
  const frameBar = new THREE.Mesh(createRoundedBoxGeo(0.92, 0.045, 0.34, 0.012, 1), steelMat);
  frameBar.position.set(0, -0.70, 0);
  lift.add(frameBar);

  // Caramel-orange padded 3-seat leather cushion & backrest (Image 5!)
  const seat = new THREE.Mesh(createRoundedBoxGeo(0.88, 0.095, 0.32, 0.032, 2), leatherMat);
  seat.position.set(0, -0.635, 0.02);
  seat.castShadow = true;
  const back = new THREE.Mesh(createRoundedBoxGeo(0.88, 0.28, 0.085, 0.028, 2), leatherMat);
  back.position.set(0, -0.49, -0.12);
  back.rotation.x = -0.14;
  back.castShadow = true;
  lift.add(seat, back);

  // Vertical seat divider straps
  [-0.15, 0.15].forEach((sx) => {
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.26, 0.095), seamMat);
    seam.position.set(sx, -0.49, -0.12);
    seam.rotation.x = -0.14;
    lift.add(seam);
  });

  // Black curved side armrests
  [-0.45, 0.45].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 6, 12, Math.PI), darkSteelMat);
    arm.rotation.y = Math.PI / 2;
    arm.position.set(ax, -0.56, 0.03);
    lift.add(arm);
  });

  // Over-the-shoulder safety restraint (`压肩安全压杆`) pivoted behind backrest top (-0.32, -0.10):
  // - Rotates to 0 to clamp snugly down over the rider's shoulders & chest
  // - Rotates to -1.32 to swing cleanly up overhead for boarding/disembarking!
  const safetyBar = new THREE.Group();
  safetyBar.position.set(0, -0.32, -0.10);
  const hBar = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.88, 8), steelMat);
  hBar.rotation.z = Math.PI / 2;
  hBar.position.set(0, -0.16, 0.26);
  safetyBar.add(hBar);
  [-0.44, 0.44].forEach((sx) => {
    const sideArm = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.28, 6), steelMat);
    sideArm.rotation.x = Math.PI / 3.2;
    sideArm.position.set(sx, -0.09, 0.14);
    safetyBar.add(sideArm);
  });
  // Twin U-shaped padded over-the-shoulder restraint arches (`双侧U形压肩护栏`)
  [-0.145, 0.145].forEach((sx) => {
    const shoulderCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sx, 0.01, -0.02),
      new THREE.Vector3(sx, 0.06, 0.10),
      new THREE.Vector3(sx, 0.02, 0.20),
      new THREE.Vector3(sx, -0.16, 0.26)
    ]);
    const steelArch = new THREE.Mesh(new THREE.TubeGeometry(shoulderCurve, 14, 0.016, 8, false), steelMat);
    const padCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sx, 0.055, 0.09),
      new THREE.Vector3(sx, 0.025, 0.19),
      new THREE.Vector3(sx, -0.10, 0.245)
    ]);
    const blueShoulderPad = new THREE.Mesh(new THREE.TubeGeometry(padCurve, 10, 0.026, 8, false), blueGripMat);
    safetyBar.add(steelArch, blueShoulderPad);
  });
  [-0.2, 0.2].forEach((fx) => {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.13, 8), blueGripMat);
    grip.rotation.z = Math.PI / 2;
    grip.position.set(fx, -0.16, 0.26);
    const drop = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.34, 6), steelMat);
    drop.position.set(fx, -0.33, 0.27);
    const footT = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 6), darkSteelMat);
    footT.rotation.z = Math.PI / 2;
    footT.position.set(fx, -0.50, 0.30);
    safetyBar.add(grip, drop, footT);
  });
  lift.add(safetyBar);

  // Seated anchor directly ON the caramel-leather seat cushion & flush against the backrest!
  const seatAnchor = new THREE.Group();
  seatAnchor.position.set(0, -0.68, -0.01);
  lift.add(seatAnchor);

  // CRITICAL INVISIBLE BOUNDING HITBOX:
  // Prevents clicks inside the open inverted-U chairlift frame from passing straight through to Cozy Cabin behind it!
  const chairHitBox = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 1.45, 1.15),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  chairHitBox.position.set(0, -0.42, 0.04);
  lift.add(chairHitBox);

  lift.userData.seatAnchor = seatAnchor;
  lift.userData.safetyBar = safetyBar;
  return lift;
}

/**
 * Builds the 5 Image-1 Fairy-Forest Lantern Streetlamps, Image-2 Houndstooth Wreaths,
 * Overhead Cable Wires, Image-5 Animal Chairlift, and 4 Double-Click Animal Performances!
 */
export function createFairyLampVillage(haloTexture) {
  const group = new THREE.Group();

  const ironMat = new THREE.MeshStandardMaterial({ color: 0x353b37, roughness: 0.62, metalness: 0.52 });
  const copperRoofMat = new THREE.MeshStandardMaterial({ color: 0x464e48, roughness: 0.58, metalness: 0.45 });
  const mossMat = new THREE.MeshStandardMaterial({ color: 0x4d6b2e, roughness: 0.92 });
  const branchMat = new THREE.MeshStandardMaterial({ color: 0x5c3e26, roughness: 0.88 });
  const mushroomMat = new THREE.MeshStandardMaterial({ color: 0xd48e3c, roughness: 0.72 });
  const hearthGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffd27a,
    emissive: 0xff8c24,
    emissiveIntensity: 2.4,
    roughness: 0.25
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xfff6e0,
    emissive: 0xffc66e,
    emissiveIntensity: 0.14,
    transparent: true,
    opacity: 0.22,
    roughness: 0.08,
    metalness: 0.12,
    depthWrite: false
  });
  const warmCandleMat = new THREE.MeshStandardMaterial({
    color: 0xfff4cc,
    emissive: 0xffcc55,
    emissiveIntensity: 2.2
  });
  const goldFrameMat = new THREE.MeshStandardMaterial({ color: 0xdca840, roughness: 0.35, metalness: 0.72 });

  const candyTex = createCandyStripeTexture('#d92c38', '#fffaf2');
  const candyMat = new THREE.MeshStandardMaterial({ map: candyTex, roughness: 0.28 });

  const lampSpecs = [
    { pos: [-2.5, 4.4], species: 'squirrel', name: '🐿️ 小松鼠树屋路灯', role: 'wreath' },
    { pos: [3.1, 4.6], species: 'bear', name: '🐻 小熊树屋路灯', role: 'tightrope' },
    { pos: [-8.4, 4.4], species: 'rabbit', name: '🐰 小兔子树屋路灯（70号缆车站）', role: 'chairlift' },
    { pos: [8.5, 5.1], species: 'gingerbread', name: '🍪 姜饼人树屋路灯', role: 'zipline' },
    { pos: [1.6, 9.2], species: 'rabbit', name: '🐰 糯米兔树屋路灯（71号前广场缆车站）', role: 'chairlift2' }
  ];

  const lamps = [];
  const hearthFlames = [];

  lampSpecs.forEach((spec, idx) => {
    const [lx, lz] = spec.pos;
    const lamp = new THREE.Group();
    lamp.position.set(lx, 0, lz);
    tagEditable(lamp, spec.name);

    // Ornate iron base & post with little forest shelf mushrooms sprouting on the pole (Image 1!)
    const basePlinth = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.21, 0.36, 10), ironMat);
    basePlinth.position.y = 0.18;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.105, 2.25, 12), ironMat);
    post.position.y = 1.15;
    post.castShadow = true;
    lamp.add(basePlinth, post);

    // Tiny shelf mushrooms & moss tufts clinging to the lamp post
    [0.85, 1.48, 2.16].forEach((my, mIdx) => {
      const shroom = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.04, 0.032, 9), mushroomMat);
      shroom.scale.set(1.2, 1, 0.85);
      const ang = mIdx * 2.1 + idx;
      shroom.position.set(Math.cos(ang) * 0.11, my, Math.sin(ang) * 0.11);
      lamp.add(shroom);
    });

    // === IMAGE-1 FAIRY FOREST GLASS LANTERN HOUSE (y = 2.25..3.32) ===
    const chamberY = 2.26;
    const chamberH = 0.96;
    const chamberW = 0.78;
    const chamber = new THREE.Group();
    chamber.position.y = chamberY;

    // Lantern floor + lush mossy forest floor carpet
    const floorPlate = new THREE.Mesh(createRoundedBoxGeo(chamberW + 0.08, 0.08, chamberW + 0.08, 0.02, 1), ironMat);
    floorPlate.position.y = 0;
    const mossFloor = new THREE.Mesh(createRoundedBoxGeo(chamberW - 0.06, 0.065, chamberW - 0.06, 0.02, 1), mossMat);
    mossFloor.position.y = 0.055;
    chamber.add(floorPlate, mossFloor);

    // 4 Iron corner mullions + horizontal window bars
    const halfW = chamberW * 0.48;
    [
      [-halfW, -halfW],
      [halfW, -halfW],
      [-halfW, halfW],
      [halfW, halfW]
    ].forEach(([cx, cz]) => {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, chamberH, 8), ironMat);
      bar.position.set(cx, chamberH * 0.5, cz);
      chamber.add(bar);
    });

    // Semi-transparent 4-wall lantern glass
    const glassBox = new THREE.Mesh(new THREE.BoxGeometry(chamberW - 0.02, chamberH - 0.04, chamberW - 0.02), glassMat);
    glassBox.position.y = chamberH * 0.5;
    chamber.add(glassBox);

    // Gnarled Tree-Branch Archway framing the front glass (Image 1 signature!)
    const archCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-halfW + 0.04, 0.05, halfW + 0.02),
      new THREE.Vector3(-halfW + 0.08, chamberH * 0.62, halfW + 0.03),
      new THREE.Vector3(0, chamberH * 0.96, halfW + 0.035),
      new THREE.Vector3(halfW - 0.08, chamberH * 0.62, halfW + 0.03),
      new THREE.Vector3(halfW - 0.04, 0.05, halfW + 0.02)
    ]);
    const archBranch = new THREE.Mesh(new THREE.TubeGeometry(archCurve, 18, 0.032, 7, false), branchMat);
    chamber.add(archBranch);

    // Interior Cozy Miniature Hearth / Tree-Trunk Fireplace at the back
    const trunkHearth = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.19, 0.72, 9), branchMat);
    trunkHearth.position.set(0, 0.38, -0.20);
    const hearthFire = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.16, 8), hearthGlowMat);
    hearthFire.position.set(0, 0.16, -0.10);
    hearthFlames.push({ mesh: hearthFire, phase: idx * 1.4 });
    chamber.add(trunkHearth, hearthFire);

    // Miniature side shelf + candle + tiny framed painting inside the lantern!
    const miniShelf = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.07, 0.024, 10), mushroomMat);
    miniShelf.position.set(0.24, 0.42, 0.06);
    const miniCandle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.07, 6), warmCandleMat);
    miniCandle.position.set(0.24, 0.47, 0.06);
    const painting = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.02), goldFrameMat);
    painting.position.set(0.26, 0.62, 0.04);
    painting.rotation.y = -0.35;
    chamber.add(miniShelf, miniCandle, painting);

    // === COZY MINIATURE HOME FURNITURE INSIDE EACH LANTERN HOUSE (小家家具布置) ===
    const oakMat = new THREE.MeshStandardMaterial({ color: 0x7c4c28, roughness: 0.78 });
    const quiltMat = new THREE.MeshStandardMaterial({ color: 0xb82936, roughness: 0.85 });
    const creamClothMat = new THREE.MeshStandardMaterial({ color: 0xfff3de, roughness: 0.88 });
    const cocoaCupMat = new THREE.MeshStandardMaterial({ color: 0xd6323e, roughness: 0.45 });

    // 1. Braided round cozy floor rug in center
    const floorRug = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.012, 16), quiltMat);
    floorRug.position.set(0, 0.092, 0.06);
    const rugInner = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.014, 16), creamClothMat);
    rugInner.position.set(0, 0.093, 0.06);
    chamber.add(floorRug, rugInner);

    // 2. Cozy Miniature Wooden Bed with headboard, red-cream duvet & pillow on the left side!
    const bedGroup = new THREE.Group();
    bedGroup.position.set(-0.22, 0.09, -0.05);
    const bedFrame = new THREE.Mesh(createRoundedBoxGeo(0.20, 0.055, 0.30, 0.012, 1), oakMat);
    bedFrame.position.y = 0.045;
    const headboard = new THREE.Mesh(createRoundedBoxGeo(0.20, 0.15, 0.032, 0.01, 1), oakMat);
    headboard.position.set(0, 0.11, -0.14);
    const mattress = new THREE.Mesh(createRoundedBoxGeo(0.175, 0.042, 0.26, 0.014, 1), creamClothMat);
    mattress.position.set(0, 0.082, 0.005);
    const duvet = new THREE.Mesh(createRoundedBoxGeo(0.18, 0.046, 0.175, 0.015, 1), quiltMat);
    duvet.position.set(0, 0.088, 0.045);
    const pillow = new THREE.Mesh(createRoundedBoxGeo(0.13, 0.038, 0.07, 0.016, 1), creamClothMat);
    pillow.position.set(0, 0.112, -0.085);
    bedGroup.add(bedFrame, headboard, mattress, duvet, pillow);
    chamber.add(bedGroup);

    // 3. Miniature Nightstand + Stacked Colorful Storybooks in front-left corner
    const nightstand = new THREE.Mesh(createRoundedBoxGeo(0.13, 0.11, 0.12, 0.012, 1), oakMat);
    nightstand.position.set(-0.23, 0.145, 0.19);
    const book1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.022, 0.065),
      new THREE.MeshStandardMaterial({ color: 0x2b6b4e, roughness: 0.7 })
    );
    book1.position.set(-0.23, 0.212, 0.19);
    const book2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.072, 0.02, 0.058),
      new THREE.MeshStandardMaterial({ color: 0xd49635, roughness: 0.7 })
    );
    book2.position.set(-0.23, 0.232, 0.19);
    book2.rotation.y = 0.28;
    chamber.add(nightstand, book1, book2);

    // 4. Tiny Round Wooden Tea Table + Hot Cocoa Mug + Cookie Plate on front-right!
    const teaTableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.022, 14), oakMat);
    teaTableTop.position.set(0.21, 0.21, 0.17);
    const teaTableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.035, 0.12, 8), oakMat);
    teaTableLeg.position.set(0.21, 0.145, 0.17);
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.034, 8), cocoaCupMat);
    mug.position.set(0.19, 0.238, 0.18);
    const cocoaFoam = new THREE.Mesh(new THREE.SphereGeometry(0.017, 6, 6), creamClothMat);
    cocoaFoam.position.set(0.19, 0.254, 0.18);
    const cookiePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.028, 0.008, 10), goldFrameMat);
    cookiePlate.position.set(0.245, 0.225, 0.155);
    chamber.add(teaTableTop, teaTableLeg, mug, cocoaFoam, cookiePlate);

    // 5. Cozy Wooden Stool beside the fireplace hearth + Interior Warm Fairy-Light Garland!
    const stoolSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.022, 12), oakMat);
    stoolSeat.position.set(0.16, 0.17, -0.11);
    const stoolLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.038, 0.08, 8), oakMat);
    stoolLeg.position.set(0.16, 0.125, -0.11);
    chamber.add(stoolSeat, stoolLeg);

    for (let fl = 0; fl < 8; fl++) {
      const ang = (fl / 8) * Math.PI * 2;
      const microBulb = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 6), warmCandleMat);
      microBulb.position.set(Math.cos(ang) * 0.29, chamberH - 0.10 - Math.abs(Math.sin(ang * 2)) * 0.04, Math.sin(ang) * 0.29);
      chamber.add(microBulb);
    }

    // Tapered Patina Lantern Roof Hood + Cupola + Top Hanging Iron Ring (Image 1!)
    const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.56, 0.34, 4), copperRoofMat);
    hood.rotation.y = Math.PI / 4;
    hood.position.y = chamberH + 0.17;
    const cupola = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.28, 10), ironMat);
    cupola.position.y = chamberH + 0.44;
    const topRing = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.022, 8, 16), ironMat);
    topRing.position.y = chamberH + 0.66;
    chamber.add(hood, cupola, topRing);

    // Thick Image-4 sculpted snow cap + mossy leaf trim on lantern roof!
    addSnowCap(chamber, { x: 0, y: chamberH + 0.28, z: 0, w: 0.62, h: 0.09, d: 0.62 });
    const leafTrim = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), mossMat);
    leafTrim.scale.set(1.4, 0.45, 0.8);
    leafTrim.position.set(-0.14, chamberH + 0.06, 0.36);
    chamber.add(leafTrim);

    lamp.add(chamber);

    // === IMAGE-2 HOUNDSTOOTH BIG-BOW CHRISTMAS WREATH ON THE POST ===
    const wreath = createHoundstoothWreath({ scale: 1.05 });
    wreath.position.set(0, 1.88, 0.16);
    lamp.add(wreath);

    // Warm golden glow + point light on first 3 lamps
    if (idx < 3) {
      const pt = new THREE.PointLight(0xffcb74, 2.35, 10.5, 1.55);
      pt.position.y = chamberY + 0.48;
      lamp.add(pt);
    }
    if (haloTexture) {
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTexture,
          color: 0xffd578,
          transparent: true,
          opacity: 0.62,
          depthWrite: false
        })
      );
      halo.scale.set(2.15, 2.15, 1);
      halo.position.y = chamberY + 0.48;
      lamp.add(halo);
    }

    // Generous invisible raycast cylinder covering post + wreath + glass house so double-clicking NEVER misses!
    const lampHitCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.95, 4.1, 10),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    lampHitCyl.position.y = 2.0;
    lamp.add(lampHitCyl);

    // Miniature Animal / Gingerbread Resident living inside this lamp!
    const resident = createMiniAnimalActor(spec.species);
    resident.scale.setScalar(1.12);
    const homeWorldPos = new THREE.Vector3(lx, chamberY + 0.09, lz + 0.10);
    resident.position.copy(homeWorldPos);

    // Floating golden greeting sparkles shown when jumping on wreath / visiting (NOT on chairlift animals!)
    if (spec.role !== 'chairlift' && spec.role !== 'chairlift2') {
      const greetSparkles = new THREE.Group();
      greetSparkles.position.set(0, 0.62, 0);
      greetSparkles.visible = false;
      for (let s = 0; s < 3; s++) {
        const a = (s / 3) * Math.PI * 2;
        const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.038, 0), warmCandleMat);
        st.position.set(Math.cos(a) * 0.16, (s % 2) * 0.04, Math.sin(a) * 0.16);
        greetSparkles.add(st);
      }
      resident.add(greetSparkles);
      resident.userData.greetSparkles = greetSparkles;
    }

    tagInteractive(resident, {
      type: 'fairyLamp',
      lampIndex: idx,
      label: `${spec.name}（双击唤醒这盏路灯的小动物！长按任意路灯可让所有小动物同时开派对～）`
    });
    group.add(resident);

    // Props attached to residents (hidden until show runs!)
    // Red-and-Gold Circus Balance Pole for Tightrope Bear!
    let balancePole = null;
    if (spec.role === 'tightrope') {
      balancePole = new THREE.Group();
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.96, 8), candyMat);
      bar.rotation.z = Math.PI / 2;
      [-0.48, 0.48].forEach((bx) => {
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), warmCandleMat);
        tip.position.x = bx;
        balancePole.add(tip);
      });
      balancePole.add(bar);
      balancePole.position.set(0, 0.25, 0.12);
      balancePole.visible = false;
      resident.add(balancePole);
    }
    // Giant Red-White Candy Cane Zipline Hook + Golden Spark Emitter for Gingerbread Man!
    let candyHook = null;
    if (spec.role === 'zipline') {
      candyHook = new THREE.Group();
      const caneShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.54, 10), candyMat);
      caneShaft.position.y = 0.27;
      const caneCurve = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.028, 8, 16, Math.PI), candyMat);
      caneCurve.position.set(0.105, 0.54, 0);
      const sparkOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), warmCandleMat);
      sparkOrb.position.set(0.105, 0.64, 0);
      candyHook.add(caneShaft, caneCurve, sparkOrb);
      candyHook.position.set(0, 0.28, 0.06);
      candyHook.visible = false;
      resident.add(candyHook);
    }

    // Tag entire lamp as interactive for double-click (individual) & long-press (all together)!
    tagInteractive(lamp, {
      type: 'fairyLamp',
      lampIndex: idx,
      label: `${spec.name}（双击唤醒这盏路灯的小动物！长按任意路灯可让所有小动物同时开派对～）`
    });
    group.add(lamp);

    lamps.push({
      lamp,
      spec,
      idx,
      homeWorldPos,
      wreathWorldPos: new THREE.Vector3(lx, 1.88, lz + 0.34),
      wireTopWorldPos: new THREE.Vector3(lx, chamberY + chamberH + 0.08, lz),
      resident,
      balancePole,
      candyHook,
      anim: {
        active: false,
        elapsed: 0,
        duration: 20.0,
        startU: spec.role === 'chairlift' ? 0.28 : 0.32
      }
    });
  });

  // =========================================================================
  // OVERHEAD POWER / CABLE WIRES BETWEEN LAMPS + IMAGE-5 ANIMAL CHAIRLIFT!
  // =========================================================================
  const wireMat = new THREE.MeshStandardMaterial({ color: 0x26282e, roughness: 0.55, metalness: 0.4 });
  const festoonBulbMat = new THREE.MeshStandardMaterial({
    color: 0xffefc2,
    emissive: 0xffc65c,
    emissiveIntensity: 2.1,
    roughness: 0.2
  });

  function buildWire(idxA, idxB, sag = 0.65, addBulbs = false, interactType = 'fairyLamp') {
    const pA = lamps[idxA].wireTopWorldPos.clone();
    const pB = lamps[idxB].wireTopWorldPos.clone();
    const mid = pA.clone().lerp(pB, 0.5);
    mid.y -= sag;
    const curve = new THREE.QuadraticBezierCurve3(pA, mid, pB);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.024, 6, false), wireMat);
    // Invisible fat raycast tube so clicking or double-clicking anywhere along the cable never misses!
    const wireHitTube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 14, 0.28, 6, false),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    const wireMeta = {
      type: interactType,
      lampIndex: idxA,
      label:
        interactType === 'animalChairlift'
          ? '🚡 小动物专属高空缆车索道（点击或双击，看小兔子坐吊椅缆车到小镇雪地玩耍！）'
          : '⚡ 小动物高空钢丝与滑轨索道（双击任意路灯或点击缆车，开启小动物高空派对！）'
    };
    tagInteractive(tube, wireMeta);
    tagInteractive(wireHitTube, wireMeta);
    group.add(tube, wireHitTube);

    if (addBulbs) {
      for (let k = 1; k <= 6; k++) {
        const pt = curve.getPoint(k / 7);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), festoonBulbMat);
        bulb.position.set(pt.x, pt.y - 0.075, pt.z);
        group.add(bulb);
      }
    }
    return curve;
  }

  const chairliftWire = buildWire(2, 0, 0.52, false, 'animalChairlift'); // Lamp 2 (Rabbit #70) -> Lamp 0 (Town Center!)
  const tightropeWire = buildWire(1, 0, 0.48, false, 'fairyLamp');       // Lamp 1 (Bear) -> Lamp 0 (Tightrope!)
  const ziplineWire = buildWire(3, 1, 0.62, false, 'fairyLamp');         // Lamp 3 (Gingerbread) -> Lamp 1 (Candy Cane Zipline!)
  const frontChairliftWire = buildWire(4, 0, 0.66, true, 'animalChairlift'); // Lamp 4 (Bunny #71) -> Lamp 0 (Front Promenade!)

  // Compute chairlift yaw so local +Z (padded seat front & number plate) ALWAYS faces the viewer (+Z hemisphere)!
  function computeViewerFacingYaw(tan) {
    let yaw = Math.atan2(tan.x, tan.z) - Math.PI / 2;
    if (Math.cos(yaw) < 0) yaw += Math.PI;
    return yaw;
  }

  // Dedicated Image-5 Animal Chairlift #70 (Left Cozy-Cabin Line -> Town Center)
  const chairlift = createAnimalChairlift('70', haloTexture);
  chairlift.scale.setScalar(1.18);
  const _chairPt = chairliftWire.getPoint(0.28);
  const _chairTan = chairliftWire.getTangent(0.28);
  chairlift.position.copy(_chairPt);
  chairlift.rotation.y = computeViewerFacingYaw(_chairTan);
  tagInteractive(chairlift, {
    type: 'animalChairlift',
    lampIndex: 2,
    label: '🚡 70号动物缆车（点击/双击看小兔子坐上缆车并压肩出发到小镇玩；长按路灯全部同时开演！）'
  });
  group.add(chairlift);

  // Dedicated Image-5 Animal Chairlift #71 (Front Festoon Promenade Line -> Town Center)
  const frontChairlift = createAnimalChairlift('71', haloTexture);
  frontChairlift.scale.setScalar(1.18);
  const _frontPt = frontChairliftWire.getPoint(0.32);
  const _frontTan = frontChairliftWire.getTangent(0.32);
  frontChairlift.position.copy(_frontPt);
  frontChairlift.rotation.y = computeViewerFacingYaw(_frontTan);
  tagInteractive(frontChairlift, {
    type: 'animalChairlift',
    lampIndex: 4,
    label: '🚡 71号动物缆车（点击/双击看糯米兔坐上缆车并压肩出发到小镇玩；长按路灯全部同时开演！）'
  });
  group.add(frontChairlift);

  let liveIdleU70 = 0.28;
  let liveIdleU71 = 0.32;

  const SINGLE_LAMP_TOASTS = {
    wreath: '🐿️ 双击触发成功！小松鼠从树屋路灯一跃跳上千鸟格花环向你招手打招呼啦～（提示：长按任意路灯可让全部小动物一起出来玩！）',
    tightrope: '🐻 双击触发成功！小熊拿起平衡杆踏上高空电线模仿走钢丝啦～（提示：长按任意路灯可让全部小动物一起出来玩！）',
    chairlift: '🚡 双击触发成功！70号吊椅缆车靠站接上小兔子，坐稳压肩出发前往小镇广场玩耍啦～（长按任意路灯可全员同演！）',
    zipline: '🍪 双击触发成功！姜饼人挂上巨型拐杖糖沿电线滑轨去邻居家串门做客啦～（提示：长按任意路灯可让全部小动物一起出来玩！）',
    chairlift2: '🚡 双击触发成功！71号吊椅缆车靠站接上糯米兔，坐稳压肩飞过彩灯索道去小镇玩耍啦～（长按任意路灯可全员同演！）'
  };

  // Show state proxy (true while any individual or all-together lamp animation is active)
  const showState = {
    get active() {
      return lamps.some((item) => item.anim.active);
    }
  };

  function startLampItem(item) {
    if (!item) return;
    if (item.anim.active && item.anim.elapsed < 0.8) return;
    const isLift1 = item.spec.role === 'chairlift';
    const isLift2 = item.spec.role === 'chairlift2';
    item.anim.startU = item.anim.active
      ? isLift1
        ? 0.28
        : 0.32
      : isLift1
        ? liveIdleU70
        : isLift2
          ? liveIdleU71
          : 0.28;
    item.anim.active = true;
    item.anim.elapsed = 0;
  }

  // Trigger ONLY the specific double-clicked lamp's animal!
  function triggerSingleLamp(lampIndex = 0) {
    const item = lamps[lampIndex] || lamps[0];
    startLampItem(item);
    return SINGLE_LAMP_TOASTS[item.spec.role] || SINGLE_LAMP_TOASTS.wreath;
  }

  // Trigger ALL streetlamp animals simultaneously (used on long-press of any lamp!)
  function triggerLampShow() {
    for (const item of lamps) {
      startLampItem(item);
    }
    return '🏮 长按触发全镇路灯大派对！小松鼠跳花环、小熊走钢丝、70/71号小兔子坐缆车压肩游小镇、姜饼人滑拐杖糖串门同时开演啦～';
  }

  const _tmpPos = new THREE.Vector3();
  const _tmpTan = new THREE.Vector3();
  const _seatWorldPos = new THREE.Vector3();
  const _plazaPlayPos = new THREE.Vector3();

  function smooth01(x) {
    const t = THREE.MathUtils.clamp(x, 0, 1);
    return t * t * (3 - 2 * t);
  }

  function animateChairliftAndRider(lift, wire, item, p, elapsed, startU, idleBaseU, playCx, playCz, phaseSeed) {
    const r = item.resident;
    const bar = lift.userData.safetyBar;

    // 1. Compute cable-car position u along wire + over-the-shoulder bar angle across the 4 phases:
    //    barAngle = -1.32 -> restraint raised overhead; barAngle = 0 -> restraint pulled down onto rider's shoulders (`压肩`)
    let u = idleBaseU;
    let barAngle = 0;
    if (p < 0.06) {
      const k = smooth01(p / 0.06);
      u = THREE.MathUtils.lerp(startU, 0.08, k);
      barAngle = THREE.MathUtils.lerp(0, -1.32, k);
    } else if (p < 0.12) {
      u = 0.08;
      barAngle = -1.32;
    } else if (p < 0.38) {
      const barClose = smooth01((p - 0.12) / 0.045);
      barAngle = THREE.MathUtils.lerp(-1.32, 0, barClose);
      const rideK = smooth01((p - 0.145) / 0.235);
      u = THREE.MathUtils.lerp(0.08, 0.88, rideK);
    } else if (p < 0.72) {
      u = 0.88;
      if (p < 0.41) {
        barAngle = THREE.MathUtils.lerp(0, -1.32, smooth01((p - 0.38) / 0.03));
      } else if (p < 0.69) {
        barAngle = -1.32;
      } else {
        barAngle = THREE.MathUtils.lerp(-1.32, 0, smooth01((p - 0.69) / 0.03));
      }
    } else if (p < 0.91) {
      barAngle = 0;
      const backK = smooth01((p - 0.72) / 0.19);
      u = THREE.MathUtils.lerp(0.88, 0.08, backK);
    } else if (p < 0.97) {
      u = 0.08;
      barAngle = THREE.MathUtils.lerp(0, -1.32, smooth01((p - 0.91) / 0.025));
    } else {
      const endK = smooth01((p - 0.97) / 0.03);
      u = THREE.MathUtils.lerp(0.08, idleBaseU, endK);
      barAngle = THREE.MathUtils.lerp(-1.32, 0, endK);
    }

    wire.getPoint(u, _tmpPos);
    wire.getTangent(u, _tmpTan);
    lift.position.copy(_tmpPos);
    lift.rotation.y = computeViewerFacingYaw(_tmpTan);
    lift.rotation.z = Math.sin(elapsed * 2.8 + phaseSeed) * 0.075;
    if (bar) bar.rotation.x = barAngle;

    lift.updateMatrixWorld(true);
    lift.userData.seatAnchor.getWorldPosition(_seatWorldPos);

    // 2. Position & pose the animal rider across Boarding -> Seated w/ Shoulder Harness -> Town Play -> Returning!
    if (p < 0.06) {
      r.scale.setScalar(1.38);
      r.position.copy(item.homeWorldPos);
      r.position.y += Math.abs(Math.sin(elapsed * 9)) * 0.08;
      r.rotation.set(0, Math.atan2(_seatWorldPos.x - r.position.x, _seatWorldPos.z - r.position.z), 0);
      r.userData.armL.rotation.set(0, 0, 2.3 + Math.sin(elapsed * 12) * 0.35);
      r.userData.armR.rotation.set(0, 0, -2.3 - Math.sin(elapsed * 12) * 0.35);
      r.userData.legL.rotation.x = 0;
      r.userData.legR.rotation.x = 0;
    } else if (p < 0.12) {
      // Hop onto the open caramel-leather cushion and settle into seated posture
      r.scale.setScalar(1.38);
      const hopK = smooth01((p - 0.06) / 0.06);
      r.position.lerpVectors(item.homeWorldPos, _seatWorldPos, hopK);
      r.position.y += Math.sin(hopK * Math.PI) * 0.52;
      r.rotation.set(0, THREE.MathUtils.lerp(0, lift.rotation.y, hopK), 0);
      r.userData.armL.rotation.set(0, 0, 2.0 * (1 - hopK));
      r.userData.armR.rotation.set(0, 0, -2.0 * (1 - hopK));
      r.userData.legL.rotation.x = -Math.PI * 0.48 * hopK;
      r.userData.legR.rotation.x = -Math.PI * 0.48 * hopK;
    } else if (p < 0.38 || (p >= 0.72 && p < 0.91)) {
      // SEATED snugly on the leather bench facing viewer, knees bent forward (+Z) while shoulder bar clamps down!
      r.scale.setScalar(1.38);
      r.position.copy(_seatWorldPos);
      r.rotation.set(0, lift.rotation.y, lift.rotation.z);
      r.userData.legL.rotation.x = -Math.PI * 0.48 + Math.sin(elapsed * 5.8 + phaseSeed) * 0.14;
      r.userData.legR.rotation.x = -Math.PI * 0.48 - Math.sin(elapsed * 5.8 + phaseSeed) * 0.14;
      r.userData.armL.rotation.set(-0.55, 0, 0.22);
      r.userData.armR.rotation.set(-0.35, 0, -2.1 + Math.sin(elapsed * 9.5 + phaseSeed) * 0.35);
    } else if (p < 0.44) {
      // Parabolic jump DOWN onto the snowy town cobblestone plaza!
      r.scale.setScalar(1.48);
      const jumpK = smooth01((p - 0.38) / 0.06);
      _plazaPlayPos.set(playCx, 0.11, playCz);
      r.position.lerpVectors(_seatWorldPos, _plazaPlayPos, jumpK);
      r.position.y += Math.sin(jumpK * Math.PI) * 0.72;
      r.rotation.set(0, lift.rotation.y + jumpK * Math.PI * 0.5, 0);
      r.userData.armL.rotation.set(0, 0, 2.5);
      r.userData.armR.rotation.set(0, 0, -2.5);
      r.userData.legL.rotation.x = Math.sin(jumpK * Math.PI) * 0.5;
      r.userData.legR.rotation.x = -Math.sin(jumpK * Math.PI) * 0.5;
    } else if (p < 0.66) {
      // PLAYING IN THE TOWN PLAZA! Figure-8 snow-hopping, spinning & waving!
      r.scale.setScalar(1.52);
      const playT = (p - 0.44) / 0.22;
      const theta = playT * Math.PI * 2 * 1.5 + phaseSeed;
      const px = playCx + Math.sin(theta) * 1.05;
      const pz = playCz + Math.sin(theta * 2) * 0.52;
      const vx = Math.cos(theta) * 1.05;
      const vz = Math.cos(theta * 2) * 1.04;
      const hopWave = Math.abs(Math.sin(playT * Math.PI * 10));
      r.position.set(px, 0.11 + hopWave * 0.36, pz);
      r.rotation.set(0, Math.atan2(vx, vz), Math.sin(elapsed * 9 + phaseSeed) * 0.14);
      r.userData.armL.rotation.set(0, 0, 2.35 + Math.sin(elapsed * 13) * 0.45);
      r.userData.armR.rotation.set(0, 0, -2.35 - Math.sin(elapsed * 13) * 0.45);
      r.userData.legL.rotation.x = Math.sin(elapsed * 12) * 0.58;
      r.userData.legR.rotation.x = -Math.sin(elapsed * 12) * 0.58;
    } else if (p < 0.72) {
      // Leap back aboard the waiting chairlift and settle into seated posture!
      r.scale.setScalar(1.38);
      const boardK = smooth01((p - 0.66) / 0.06);
      const endTheta = Math.PI * 2 * 1.5 + phaseSeed;
      _plazaPlayPos.set(
        playCx + Math.sin(endTheta) * 1.05,
        0.11,
        playCz + Math.sin(endTheta * 2) * 0.52
      );
      r.position.lerpVectors(_plazaPlayPos, _seatWorldPos, boardK);
      r.position.y += Math.sin(boardK * Math.PI) * 0.78;
      r.rotation.set(0, lift.rotation.y, 0);
      r.userData.armL.rotation.set(0, 0, 2.0 * (1 - boardK));
      r.userData.armR.rotation.set(0, 0, -2.0 * (1 - boardK));
      r.userData.legL.rotation.x = -Math.PI * 0.48 * boardK;
      r.userData.legR.rotation.x = -Math.PI * 0.48 * boardK;
    } else if (p < 0.97) {
      // Hop off the docked cable car back into its cozy glass lantern home!
      r.scale.setScalar(1.38);
      const homeK = smooth01((p - 0.91) / 0.06);
      r.position.lerpVectors(_seatWorldPos, item.homeWorldPos, homeK);
      r.position.y += Math.sin(homeK * Math.PI) * 0.52;
      r.rotation.set(0, THREE.MathUtils.lerp(lift.rotation.y, 0, homeK), 0);
      r.userData.armL.rotation.set(0, 0, 1.8 * (1 - homeK) + 0.2);
      r.userData.armR.rotation.set(0, 0, -1.8 * (1 - homeK) - 0.2);
      r.userData.legL.rotation.x = -Math.PI * 0.48 * (1 - homeK);
      r.userData.legR.rotation.x = -Math.PI * 0.48 * (1 - homeK);
    } else {
      r.scale.setScalar(1.12);
      r.position.copy(item.homeWorldPos);
      r.rotation.set(0, 0, 0);
      r.userData.armL.rotation.set(0, 0, 0.25);
      r.userData.armR.rotation.set(0, 0, -0.25);
      r.userData.legL.rotation.x = 0;
      r.userData.legR.rotation.x = 0;
    }
  }

  function update(dt, elapsed) {
    // Flicker miniature lantern hearth fires
    for (const f of hearthFlames) {
      const s = 0.86 + Math.sin(elapsed * 11 + f.phase) * 0.2;
      f.mesh.scale.set(1, s, 1);
    }

    liveIdleU70 = 0.28 + Math.sin(elapsed * 0.28) * 0.06;
    liveIdleU71 = 0.32 + Math.cos(elapsed * 0.26) * 0.06;

    for (const item of lamps) {
      const r = item.resident;
      const lp = item.lamp.position;
      item.homeWorldPos.set(lp.x, 2.35, lp.z + 0.10);
      item.wreathWorldPos.set(lp.x, 1.92, lp.z + 0.42);
      const role = item.spec.role;

      if (!item.anim.active) {
        // Idle pose inside this lamp (+ idle viewer-facing sway on its chairlift if applicable)
        if (role === 'chairlift') {
          chairliftWire.getPoint(liveIdleU70, _tmpPos);
          chairliftWire.getTangent(liveIdleU70, _tmpTan);
          chairlift.position.copy(_tmpPos);
          chairlift.rotation.y = computeViewerFacingYaw(_tmpTan);
          chairlift.rotation.z = Math.sin(elapsed * 1.4) * 0.045;
          if (chairlift.userData.safetyBar) chairlift.userData.safetyBar.rotation.x = 0;
        } else if (role === 'chairlift2') {
          frontChairliftWire.getPoint(liveIdleU71, _tmpPos);
          frontChairliftWire.getTangent(liveIdleU71, _tmpTan);
          frontChairlift.position.copy(_tmpPos);
          frontChairlift.rotation.y = computeViewerFacingYaw(_tmpTan);
          frontChairlift.rotation.z = Math.cos(elapsed * 1.35) * 0.045;
          if (frontChairlift.userData.safetyBar) frontChairlift.userData.safetyBar.rotation.x = 0;
        }
        r.scale.setScalar(1.12);
        r.position.copy(item.homeWorldPos);
        r.position.y += Math.sin(elapsed * 2.4 + item.idx) * 0.018;
        r.rotation.set(0, Math.sin(elapsed * 0.9 + item.idx * 1.3) * 0.35, 0);
        r.userData.armL.rotation.set(0, 0, 0.2 + Math.sin(elapsed * 2.2 + item.idx) * 0.12);
        r.userData.armR.rotation.set(0, 0, -0.2 - Math.sin(elapsed * 2.2 + item.idx) * 0.12);
        r.userData.legL.rotation.x = 0;
        r.userData.legR.rotation.x = 0;
        if (r.userData.greetSparkles) r.userData.greetSparkles.visible = false;
        if (item.balancePole) item.balancePole.visible = false;
        if (item.candyHook) item.candyHook.visible = false;
        continue;
      }

      item.anim.elapsed += dt;
      const p = Math.min(1, item.anim.elapsed / item.anim.duration);
      r.scale.setScalar(1.52);
      if (r.userData.greetSparkles) {
        const isLiftRole = role === 'chairlift' || role === 'chairlift2';
        r.userData.greetSparkles.visible = !isLiftRole;
        if (!isLiftRole) r.userData.greetSparkles.rotation.y = elapsed * 4.2;
      }

      if (role === 'wreath' || role === 'wreath2') {
        // 1. High parabolic leap out onto the Houndstooth Christmas Wreath & double-hand wave!
        const hopIn = THREE.MathUtils.clamp(p / 0.12, 0, 1);
        const hopOut = THREE.MathUtils.clamp((p - 0.88) / 0.12, 0, 1);
        const blend = hopIn * (1 - hopOut);
        r.position.lerpVectors(item.homeWorldPos, item.wreathWorldPos, blend);
        r.position.y += Math.sin(blend * Math.PI) * 0.48 + (blend > 0.8 ? Math.abs(Math.sin(elapsed * 7.5)) * 0.14 : 0);
        r.rotation.set(0, Math.sin(elapsed * 3.0) * 0.35, Math.sin(elapsed * 7.5) * 0.12);
        r.userData.armL.rotation.set(0, 0, 2.45 + Math.sin(elapsed * 12) * 0.42);
        r.userData.armR.rotation.set(0, 0, -2.45 - Math.sin(elapsed * 12) * 0.42);
        r.userData.legL.rotation.x = Math.sin(elapsed * 7.5) * 0.32;
        r.userData.legR.rotation.x = -Math.sin(elapsed * 7.5) * 0.32;
      } else if (role === 'tightrope') {
        // 2. Little Bear walks across the central plaza wire holding a glowing circus balance pole!
        if (item.balancePole) item.balancePole.visible = p > 0.04 && p < 0.96;
        const walkT = THREE.MathUtils.clamp((p - 0.05) / 0.90, 0, 1);
        const u = walkT < 0.5 ? walkT * 2 * 0.86 + 0.05 : (1 - (walkT - 0.5) * 2) * 0.86 + 0.05;
        tightropeWire.getPoint(u, _tmpPos);
        tightropeWire.getTangent(u, _tmpTan);
        const dirSign = walkT < 0.5 ? 1 : -1;
        r.position.copy(_tmpPos);
        r.position.y += 0.04;
        r.rotation.y = Math.atan2(_tmpTan.x * dirSign, _tmpTan.z * dirSign);
        r.rotation.z = Math.sin(elapsed * 5.8) * 0.34;
        if (item.balancePole) item.balancePole.rotation.z = -r.rotation.z * 0.85;
        r.userData.armL.rotation.set(-0.4, 0, 1.42 + Math.sin(elapsed * 5.8) * 0.28);
        r.userData.armR.rotation.set(-0.4, 0, -1.42 + Math.sin(elapsed * 5.8) * 0.28);
        r.userData.legL.rotation.x = Math.sin(elapsed * 8.5) * 0.62;
        r.userData.legR.rotation.x = -Math.sin(elapsed * 8.5) * 0.62;
      } else if (role === 'chairlift') {
        // 3A. Little Rabbit boards Chairlift #70 facing viewer, sits & locks over-the-shoulder harness, rides to town, plays in snow!
        animateChairliftAndRider(
          chairlift,
          chairliftWire,
          item,
          p,
          elapsed,
          item.anim.startU,
          0.28,
          -1.85,
          5.05,
          0.0
        );
      } else if (role === 'chairlift2') {
        // 3B. Bunny Friend boards Front Chairlift #71 facing viewer, sits & locks over-the-shoulder harness, rides to town, plays in snow!
        animateChairliftAndRider(
          frontChairlift,
          frontChairliftWire,
          item,
          p,
          elapsed,
          item.anim.startU,
          0.32,
          -0.35,
          5.55,
          1.6
        );
      } else if (role === 'zipline') {
        // 4. Gingerbread Man hooks a giant Candy Cane onto the wire as a zipline to visit Neighbor Bear's lamp!
        if (item.candyHook) item.candyHook.visible = p > 0.04 && p < 0.96;
        const zipT = THREE.MathUtils.clamp((p - 0.05) / 0.90, 0, 1);
        let u = 0.06;
        let visiting = false;
        if (zipT < 0.34) {
          const k = zipT / 0.34;
          u = 0.06 + (k * k * (3 - 2 * k)) * 0.88;
        } else if (zipT < 0.66) {
          u = 0.94;
          visiting = true;
        } else {
          const k = (zipT - 0.66) / 0.34;
          u = 0.94 - (k * k * (3 - 2 * k)) * 0.88;
        }
        ziplineWire.getPoint(u, _tmpPos);
        ziplineWire.getTangent(u, _tmpTan);
        r.position.copy(_tmpPos);
        r.position.y -= 0.82 + (visiting ? Math.sin(elapsed * 8) * -0.1 : 0);
        r.rotation.y = visiting ? 0 : Math.atan2(_tmpTan.x, _tmpTan.z);
        r.rotation.x = visiting ? 0 : 0.26;
        r.rotation.z = Math.sin(elapsed * 5.0) * 0.16;
        r.userData.armL.rotation.set(0, 0, 2.75);
        r.userData.armR.rotation.set(0, 0, visiting ? -2.25 + Math.sin(elapsed * 11) * 0.45 : -2.75);
        r.userData.legL.rotation.x = 0.38 + Math.sin(elapsed * 7.5) * 0.24;
        r.userData.legR.rotation.x = -0.28 - Math.sin(elapsed * 7.5) * 0.24;
      }

      if (p >= 1) {
        item.anim.active = false;
        if (role === 'chairlift' && chairlift.userData.safetyBar) {
          chairlift.userData.safetyBar.rotation.x = 0;
        } else if (role === 'chairlift2' && frontChairlift.userData.safetyBar) {
          frontChairlift.userData.safetyBar.rotation.x = 0;
        }
      }
    }
  }

  return {
    group,
    triggerSingleLamp,
    triggerLampShow,
    showState,
    update
  };
}
