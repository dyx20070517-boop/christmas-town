import * as THREE from 'three';
import { createCandyStripeTexture } from '../textures.js';
import { tagEditable, tagInteractive } from './helpers.js?v=202612071825';
import {
  addSnowCap,
  createHoundstoothWreath,
  createRoundedBoxGeo,
  createTaperedCurveGeo
} from './proModelingKit.js?v=202612080135';

/**
 * Creates an adorable miniature articulated animal/gingerbread resident for the Fairy Streetlamps
 * and the Cozy Cabin Mini Carousel!
 */
export function createMiniAnimalActor(species = 'squirrel') {
  const g = new THREE.Group();
  const darkEye = new THREE.MeshStandardMaterial({ color: 0x1a1412, roughness: 0.25 });
  const cheekMat = new THREE.MeshStandardMaterial({ color: 0xf48c96, roughness: 0.65 });
  const redScarfMat = new THREE.MeshStandardMaterial({ color: 0xd42b38, roughness: 0.72 });

  let bodyMat;
  let bellyMat;
  if (species === 'squirrel') {
    bodyMat = new THREE.MeshStandardMaterial({ color: 0xc8642c, roughness: 0.84 });
    bellyMat = new THREE.MeshStandardMaterial({ color: 0xfae6cc, roughness: 0.86 });
  } else if (species === 'bear') {
    bodyMat = new THREE.MeshStandardMaterial({ color: 0x8d5834, roughness: 0.86 });
    bellyMat = new THREE.MeshStandardMaterial({ color: 0xe6c8a2, roughness: 0.86 });
  } else if (species === 'rabbit') {
    bodyMat = new THREE.MeshStandardMaterial({ color: 0xfff8f2, roughness: 0.86 });
    bellyMat = new THREE.MeshStandardMaterial({ color: 0xffd2da, roughness: 0.82 });
  } else {
    // gingerbread
    bodyMat = new THREE.MeshStandardMaterial({ color: 0xb66a34, roughness: 0.72 });
    bellyMat = new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.35 });
  }

  // Plump torso
  const torso = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), bodyMat);
  torso.scale.set(0.95, 1.12, 0.88);
  torso.position.y = 0.17;
  g.add(torso);

  if (species !== 'gingerbread') {
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), bellyMat);
    belly.scale.set(0.95, 1.05, 0.55);
    belly.position.set(0, 0.16, 0.065);
    g.add(belly);
  } else {
    // Icing buttons & red bow tie
    [0.2, 0.13].forEach((by, i) => {
      const btn = new THREE.Mesh(
        new THREE.SphereGeometry(0.022, 8, 6),
        i === 0 ? redScarfMat : new THREE.MeshStandardMaterial({ color: 0x2ca85c, roughness: 0.4 })
      );
      btn.position.set(0, by, 0.095);
      g.add(btn);
    });
    const bow = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.036, 0.026), redScarfMat);
    bow.position.set(0, 0.27, 0.088);
    g.add(bow);
  }

  // Cozy winter red scarf collar for animals
  if (species !== 'gingerbread') {
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.024, 8, 14), redScarfMat);
    scarf.rotation.x = Math.PI / 2;
    scarf.position.y = 0.27;
    g.add(scarf);
  }

  // Head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.095, 14, 12), bodyMat);
  head.position.y = 0.355;
  g.add(head);

  // Eyes + rosy cheeks + cute muzzle/smile
  [-0.036, 0.036].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 6), darkEye);
    eye.position.set(ex, 0.37, 0.084);
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 6), cheekMat);
    cheek.position.set(ex * 1.45, 0.345, 0.074);
    g.add(eye, cheek);
  });
  if (species === 'bear' || species === 'squirrel' || species === 'rabbit') {
    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), bellyMat);
    muzzle.scale.set(1.2, 0.85, 0.75);
    muzzle.position.set(0, 0.34, 0.085);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 6), darkEye);
    nose.position.set(0, 0.352, 0.105);
    g.add(muzzle, nose);
  } else {
    // Gingerbread white icing smile
    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.008, 6, 12, Math.PI), bellyMat);
    smile.rotation.z = Math.PI;
    smile.position.set(0, 0.345, 0.09);
    g.add(smile);
  }

  // Species-specific ears & tails
  if (species === 'squirrel') {
    [-0.06, 0.06].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.068, 7), bodyMat);
      ear.position.set(ex, 0.445, 0);
      ear.rotation.z = ex > 0 ? -0.25 : 0.25;
      g.add(ear);
    });
    const tailGeo = createTaperedCurveGeo(
      [
        new THREE.Vector3(0, 0.12, -0.07),
        new THREE.Vector3(0, 0.22, -0.17),
        new THREE.Vector3(0, 0.38, -0.15),
        new THREE.Vector3(0, 0.43, -0.07)
      ],
      (t) => 0.032 + Math.sin(t * Math.PI) * 0.055,
      14,
      8
    );
    g.add(new THREE.Mesh(tailGeo, bodyMat));
  } else if (species === 'bear') {
    [-0.072, 0.072].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), bodyMat);
      ear.position.set(ex, 0.435, 0);
      const inner = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 6), bellyMat);
      inner.position.set(ex, 0.435, 0.022);
      g.add(ear, inner);
    });
    const tail = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), bodyMat);
    tail.position.set(0, 0.12, -0.095);
    g.add(tail);
  } else if (species === 'rabbit') {
    [-0.042, 0.042].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.12, 5, 8), bodyMat);
      ear.position.set(ex, 0.50, -0.01);
      ear.rotation.z = ex > 0 ? -0.18 : 0.18;
      const inner = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.085, 4, 6), bellyMat);
      inner.position.set(ex, 0.495, 0.012);
      inner.rotation.z = ear.rotation.z;
      g.add(ear, inner);
    });
    const cottonTail = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), bodyMat);
    cottonTail.position.set(0, 0.12, -0.10);
    g.add(cottonTail);
  }

  // Articulated arms & legs
  const makeLimb = (x, y, len, r) => {
    const p = new THREE.Group();
    p.position.set(x, y, 0);
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 5, 8), bodyMat);
    m.position.y = -len * 0.5;
    p.add(m);
    g.add(p);
    return p;
  };
  const armL = makeLimb(-0.105, 0.24, 0.09, 0.028);
  const armR = makeLimb(0.105, 0.24, 0.09, 0.028);
  const legL = makeLimb(-0.048, 0.085, 0.07, 0.032);
  const legR = makeLimb(0.048, 0.085, 0.07, 0.032);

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
function createAnimalChairlift() {
  const lift = new THREE.Group();
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xc2ccd6, roughness: 0.34, metalness: 0.78 });
  const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x22262e, roughness: 0.42, metalness: 0.65 });
  const leatherMat = new THREE.MeshStandardMaterial({ color: 0xc97432, roughness: 0.52, metalness: 0.06 });
  const seamMat = new THREE.MeshStandardMaterial({ color: 0x7a4218, roughness: 0.68 });
  const blueGripMat = new THREE.MeshStandardMaterial({ color: 0x2e64b8, roughness: 0.45 });

  // Top cable clamp bracket + "70" plate (origin y = 0 sits directly ON the cable!)
  const clamp = new THREE.Mesh(createRoundedBoxGeo(0.32, 0.085, 0.075, 0.015, 1), steelMat);
  clamp.position.y = -0.02;
  lift.add(clamp);

  // Number "70" canvas badge
  const nc = document.createElement('canvas');
  nc.width = 128;
  nc.height = 64;
  const nctx = nc.getContext('2d');
  nctx.fillStyle = '#dde4ec';
  nctx.fillRect(0, 0, 128, 64);
  nctx.fillStyle = '#203652';
  nctx.font = 'bold 42px sans-serif';
  nctx.textAlign = 'center';
  nctx.textBaseline = 'middle';
  nctx.fillText('70', 64, 34);
  const numTex = new THREE.CanvasTexture(nc);
  numTex.colorSpace = THREE.SRGBColorSpace;
  const badge = new THREE.Mesh(
    new THREE.PlaneGeometry(0.16, 0.075),
    new THREE.MeshStandardMaterial({ map: numTex, roughness: 0.4 })
  );
  badge.position.set(0, -0.02, 0.042);
  lift.add(badge);

  // Inverted-U tubular hanger frame hanging down to the bench at y = -0.68
  const hangerCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.46, -0.66, 0),
    new THREE.Vector3(-0.48, -0.14, 0),
    new THREE.Vector3(-0.34, -0.04, 0),
    new THREE.Vector3(0.34, -0.04, 0),
    new THREE.Vector3(0.48, -0.14, 0),
    new THREE.Vector3(0.46, -0.66, 0)
  ]);
  const hangerMesh = new THREE.Mesh(new THREE.TubeGeometry(hangerCurve, 24, 0.022, 8, false), steelMat);
  lift.add(hangerMesh);

  // Steel under-frame bar
  const frameBar = new THREE.Mesh(createRoundedBoxGeo(0.92, 0.045, 0.34, 0.012, 1), steelMat);
  frameBar.position.set(0, -0.70, 0);
  lift.add(frameBar);

  // Caramel-orange padded 3-seat leather cushion & backrest (Image 5!)
  const seat = new THREE.Mesh(createRoundedBoxGeo(0.88, 0.095, 0.32, 0.032, 2), leatherMat);
  seat.position.set(0, -0.635, 0.02);
  const back = new THREE.Mesh(createRoundedBoxGeo(0.88, 0.28, 0.085, 0.028, 2), leatherMat);
  back.position.set(0, -0.49, -0.12);
  back.rotation.x = -0.14;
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

  // Pull-down safety bar with blue grip pads & twin T-footrest bars!
  const safetyBar = new THREE.Group();
  safetyBar.position.set(0, -0.44, 0.18);
  const hBar = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.88, 8), steelMat);
  hBar.rotation.z = Math.PI / 2;
  safetyBar.add(hBar);
  [-0.2, 0.2].forEach((fx) => {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.12, 8), blueGripMat);
    grip.rotation.z = Math.PI / 2;
    grip.position.x = fx;
    const drop = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.42, 6), steelMat);
    drop.position.set(fx, -0.21, 0.02);
    const footT = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 6), darkSteelMat);
    footT.rotation.z = Math.PI / 2;
    footT.position.set(fx, -0.42, 0.05);
    safetyBar.add(grip, drop, footT);
  });
  lift.add(safetyBar);

  // Seat anchor for animal rider
  const seatAnchor = new THREE.Group();
  seatAnchor.position.set(0, -0.59, 0.02);
  lift.add(seatAnchor);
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
    { pos: [-2.5, 4.2], species: 'squirrel', name: '🐿️ 小松鼠树屋路灯', role: 'wreath' },
    { pos: [3.1, 4.6], species: 'bear', name: '🐻 小熊树屋路灯', role: 'tightrope' },
    { pos: [-8.2, 2.6], species: 'rabbit', name: '🐰 小兔子树屋路灯', role: 'chairlift' },
    { pos: [9.4, -1.2], species: 'gingerbread', name: '🍪 姜饼人树屋路灯', role: 'zipline' },
    { pos: [1.6, 9.2], species: 'rabbit', name: '🐰 小兔好友树屋路灯', role: 'wreath2' }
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
    miniShelf.position.set(0.24, 0.34, 0.08);
    const miniCandle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.07, 6), warmCandleMat);
    miniCandle.position.set(0.24, 0.39, 0.08);
    const painting = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.02), goldFrameMat);
    painting.position.set(0.26, 0.56, 0.06);
    painting.rotation.y = -0.35;
    chamber.add(miniShelf, miniCandle, painting);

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

    // Floating golden greeting sparkles shown when jumping on wreath / visiting!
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

    tagInteractive(resident, {
      type: 'fairyLamp',
      lampIndex: idx,
      label: `${spec.name}（双击看住着的小动物跳花环、走钢丝、坐缆车与拐杖糖滑轨串门！）`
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

    // Tag entire lamp as interactive for double-click!
    tagInteractive(lamp, {
      type: 'fairyLamp',
      lampIndex: idx,
      label: `${spec.name}（双击看住着的小动物跳花环、走钢丝、坐缆车与拐杖糖滑轨串门！）`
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
      candyHook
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

  function buildWire(idxA, idxB, sag = 0.65, addBulbs = false) {
    const pA = lamps[idxA].wireTopWorldPos.clone();
    const pB = lamps[idxB].wireTopWorldPos.clone();
    const mid = pA.clone().lerp(pB, 0.5);
    mid.y -= sag;
    const curve = new THREE.QuadraticBezierCurve3(pA, mid, pB);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.022, 6, false), wireMat);
    tagInteractive(tube, {
      type: 'fairyLamp',
      lampIndex: idxA,
      label: '⚡ 小动物高空钢丝与缆车索道（双击任意路灯/索道，开启小动物高空派对！）'
    });
    group.add(tube);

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

  const chairliftWire = buildWire(2, 0, 0.55, false); // Lamp 2 (Rabbit) -> Lamp 0 (Town Center!)
  const tightropeWire = buildWire(1, 0, 0.48, false); // Lamp 1 (Bear) -> Lamp 0 (Tightrope!)
  const ziplineWire = buildWire(3, 1, 0.62, false);   // Lamp 3 (Gingerbread) -> Lamp 1 (Candy Cane Zipline!)
  buildWire(0, 4, 0.72, true);                        // Lamp 0 -> Lamp 4 (Warm Festoon Bulbs!)

  // Dedicated Image-5 Animal Chairlift resting on chairliftWire!
  const chairlift = createAnimalChairlift();
  chairlift.scale.setScalar(1.06);
  const _chairPt = chairliftWire.getPoint(0.28);
  const _chairTan = chairliftWire.getTangent(0.28);
  chairlift.position.copy(_chairPt);
  chairlift.rotation.y = Math.atan2(_chairTan.x, _chairTan.z) + Math.PI / 2;
  tagInteractive(chairlift, {
    type: 'fairyLamp',
    lampIndex: 2,
    label: '🚡 小动物专属70号吊椅缆车（双击路灯或缆车，看小兔子坐缆车游小镇！）'
  });
  group.add(chairlift);

  // Show animation state
  const showState = {
    active: false,
    elapsed: 0,
    duration: 18.0
  };

  function triggerLampShow() {
    showState.active = true;
    showState.elapsed = 0;
    return '🏮 路灯小动物派对开启！小松鼠跳上千鸟格花环打招呼，小熊上电线走钢丝，小兔子坐上专属吊椅缆车游小镇，姜饼人用拐杖糖滑轨去邻居家串门啦～';
  }

  const _tmpPos = new THREE.Vector3();
  const _tmpTan = new THREE.Vector3();

  function update(dt, elapsed) {
    // Flicker miniature lantern hearth fires
    for (const f of hearthFlames) {
      const s = 0.86 + Math.sin(elapsed * 11 + f.phase) * 0.2;
      f.mesh.scale.set(1, s, 1);
    }

    if (!showState.active) {
      // Gentle idle animation inside each fairy lantern + gentle swaying chairlift on the cable
      const idleU = 0.28 + Math.sin(elapsed * 0.25) * 0.06;
      chairliftWire.getPoint(idleU, _tmpPos);
      chairliftWire.getTangent(idleU, _tmpTan);
      chairlift.position.copy(_tmpPos);
      chairlift.rotation.y = Math.atan2(_tmpTan.x, _tmpTan.z) + Math.PI / 2;
      chairlift.rotation.z = Math.sin(elapsed * 1.4) * 0.05;

      for (const item of lamps) {
        const r = item.resident;
        const lp = item.lamp.position;
        item.homeWorldPos.set(lp.x, 2.35, lp.z + 0.10);
        item.wreathWorldPos.set(lp.x, 1.92, lp.z + 0.42);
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
      }
      return;
    }

    showState.elapsed += dt;
    const p = Math.min(1, showState.elapsed / showState.duration);

    for (const item of lamps) {
      const r = item.resident;
      const lp = item.lamp.position;
      item.homeWorldPos.set(lp.x, 2.35, lp.z + 0.10);
      item.wreathWorldPos.set(lp.x, 1.92, lp.z + 0.42);
      const role = item.spec.role;
      // Scale up clearly during the show so every adorable stunt pops from town overview!
      r.scale.setScalar(1.48);
      if (r.userData.greetSparkles) {
        r.userData.greetSparkles.visible = true;
        r.userData.greetSparkles.rotation.y = elapsed * 4.2;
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
        // 3. Little Rabbit rides the Image-5 #70 Caramel-Leather Ski Chairlift right into the town plaza!
        const rideT = THREE.MathUtils.clamp((p - 0.04) / 0.92, 0, 1);
        const u = rideT < 0.5 ? 0.06 + rideT * 2 * 0.86 : 0.06 + (1 - (rideT - 0.5) * 2) * 0.86;
        chairliftWire.getPoint(u, _tmpPos);
        chairliftWire.getTangent(u, _tmpTan);
        chairlift.position.copy(_tmpPos);
        chairlift.rotation.y = Math.atan2(_tmpTan.x, _tmpTan.z) + Math.PI / 2;
        chairlift.rotation.z = Math.sin(elapsed * 2.8) * 0.09;

        chairlift.updateMatrixWorld(true);
        chairlift.userData.seatAnchor.getWorldPosition(r.position);
        r.rotation.set(0, chairlift.rotation.y, chairlift.rotation.z);
        r.userData.legL.rotation.x = -1.25 + Math.sin(elapsed * 6.5) * 0.26;
        r.userData.legR.rotation.x = -1.25 - Math.sin(elapsed * 6.5) * 0.26;
        r.userData.armL.rotation.set(-0.4, 0, 0.3);
        r.userData.armR.rotation.set(0, 0, -2.35 + Math.sin(elapsed * 10) * 0.42);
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
    }

    if (p >= 1) {
      showState.active = false;
    }
  }

  return {
    group,
    triggerLampShow,
    showState,
    update
  };
}
