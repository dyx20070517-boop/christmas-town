import * as THREE from 'three';
import {
  createDefaultStoryPhotos,
  createGingerbreadTexture,
  createJoyPlaqueTexture,
  createKnittedTexture,
  createScallopedFleurRoofTexture,
  createWoodLogTexture
} from '../textures.js';
import { createFairyPineTree, mergeStaticMeshes, tagEditable, tagInteractive } from './helpers.js?v=202612071825';
import { createArchPBRMaterial, createRoundedBoxGeo } from './proModelingKit.js?v=202612202100';
import { createParticlePhotoTreeWorld } from './particlePhotoTree.js?v=202612071825';
import { createVintageCarousel } from './vintageCarousel.js?v=202612080135';
import {
  createCarvedMandalaSideTable,
  createFrenchOrnateCeiling,
  createFrenchWhiteFireplace,
  createPlushChristmasRug,
  createStripedValanceWall,
  createVintageStripedDomeLamp,
  createWChevronWoodMaterial
} from './cabinInteriorUpgrades.js?v=202612071630';
import { buildCabinIkeaSuite } from './cabinIkeaFurniture.js?v=202612212515';

export function createCozyCabinAndPhotoWorld(haloTexture, snowTexture) {
  const cabinGroup = new THREE.Group();
  cabinGroup.position.set(-6.8, 0, -2.0);
  cabinGroup.rotation.y = 0.52;
  tagEditable(cabinGroup, '🏡 温暖的小屋');

  const woodTex = createWoodLogTexture();
  const honeyCookieTex = createGingerbreadTexture();
  const fleurRoofTex = createScallopedFleurRoofTexture();
  const joyTex = createJoyPlaqueTexture();

  const woodMat = createArchPBRMaterial('vertical_timber', { color: '#7a4b2a', roughness: 0.78, bumpScale: 0.044, repeatX: 2.0, repeatY: 1.5 });
  const manorWallMat = createArchPBRMaterial('alpine_log', { color: '#9c6238', roughness: 0.82, bumpScale: 0.06, repeatX: 2.2, repeatY: 1.6 });
  const fleurRoofMat = createArchPBRMaterial('slate_shingle', { color: '#5d3e34', roughness: 0.72, bumpScale: 0.06, repeatX: 3.0, repeatY: 2.4 });
  const warmFloorMat = new THREE.MeshStandardMaterial({ color: 0x6b3e22, roughness: 0.72 });
  const icingMat = new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.32 });
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf4f8ff, roughness: 0.58 });
  const stoneMat = createArchPBRMaterial('cobblestone', { color: '#7f7b75', accent: '#5a5650', roughness: 0.9, bumpScale: 0.062, repeatX: 1.6, repeatY: 2.2 });

  // =========================================================================
  // IMAGE-2 ROUND SNOWY GARDEN TRAY BASE WITH PINE SPRIGS, SNOWMAN & "JOY" PINES
  // =========================================================================
  const snowTray = new THREE.Mesh(
    new THREE.CylinderGeometry(3.65, 3.85, 0.24, 34),
    snowMat
  );
  snowTray.position.y = 0.12;
  snowTray.receiveShadow = true;
  cabinGroup.add(snowTray);

  // Evergreen pine bough wreath hugging the front rim of the snowy tray (Image 2!)
  const pineRimMat = new THREE.MeshStandardMaterial({ color: 0x1e5c3c, roughness: 0.8 });
  for (let i = 0; i < 16; i++) {
    const ang = -Math.PI * 0.2 + (i / 15) * Math.PI * 1.4;
    const sprig = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.85, 7), pineRimMat);
    sprig.rotation.z = Math.PI / 2;
    sprig.rotation.y = -ang + 0.3;
    sprig.position.set(Math.cos(ang) * 3.55, 0.18, Math.sin(ang) * 3.55);
    cabinGroup.add(sprig);
  }

  // Image-3 Kawaii Snowman on the left front yard (Red knit beanie, white ribbed cuff, wavy red scarf, mint buttons!)
  const miniSnowman = new THREE.Group();
  miniSnowman.position.set(-2.55, 0.24, 1.55);
  const kawaiiRedMat = new THREE.MeshStandardMaterial({ color: 0xd63638, roughness: 0.78 });
  const kawaiiMintMat = new THREE.MeshStandardMaterial({ color: 0x8ad2a2, roughness: 0.55 });
  const kawaiiGoldMat = new THREE.MeshStandardMaterial({ color: 0xebb038, roughness: 0.45 });
  const kawaiiBrownMat = new THREE.MeshStandardMaterial({ color: 0x5c341f, roughness: 0.72 });
  const msBelly = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 12), icingMat);
  msBelly.scale.set(1.06, 0.88, 1.0);
  msBelly.position.y = 0.28;
  const msHead = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), icingMat);
  msHead.scale.set(1.06, 0.92, 0.98);
  msHead.position.y = 0.68;
  const msHatCuff = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.055, 8, 16), icingMat);
  msHatCuff.rotation.x = Math.PI / 2;
  msHatCuff.position.y = 0.86;
  const msHatDome = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.6), kawaiiRedMat);
  msHatDome.scale.set(1, 1.25, 1);
  msHatDome.position.y = 0.88;
  const msHatPom = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), icingMat);
  msHatPom.position.y = 1.15;
  const msScarf = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.065, 8, 16), kawaiiRedMat);
  msScarf.rotation.x = Math.PI / 2;
  msScarf.position.y = 0.52;
  const msNose = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), kawaiiGoldMat);
  msNose.scale.set(1.3, 0.85, 0.9);
  msNose.position.set(0, 0.68, 0.24);
  [-0.08, 0.08].forEach((ex) => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), kawaiiBrownMat);
    e.position.set(ex, 0.71, 0.225);
    miniSnowman.add(e);
  });
  [0.36, 0.22].forEach((by) => {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), kawaiiMintMat);
    btn.scale.set(1, 1, 0.45);
    btn.position.set(0, by, 0.31);
    miniSnowman.add(btn);
  });
  [-1, 1].forEach((side) => {
    const twig = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.32, 6), kawaiiBrownMat);
    twig.position.set(side * 0.32, 0.46, 0);
    twig.rotation.z = side * -1.1;
    miniSnowman.add(twig);
  });
  miniSnowman.add(msBelly, msHead, msHatCuff, msHatDome, msHatPom, msScarf, msNose);
  cabinGroup.add(miniSnowman);

  // Two frosted miniature pine trees + cute "JOY" plaque on the right front yard (Image 2!)
  const miniPine1 = createFairyPineTree({ height: 1.55, radius: 0.45, layers: 4 });
  miniPine1.position.set(2.35, 0.24, 1.45);
  const miniPine2 = createFairyPineTree({ height: 1.85, radius: 0.52, layers: 4 });
  miniPine2.position.set(2.85, 0.24, 1.05);
  const joySign = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.34, 0.06),
    new THREE.MeshStandardMaterial({ map: joyTex, roughness: 0.45 })
  );
  joySign.position.set(2.65, 0.42, 1.85);
  joySign.rotation.y = -0.25;
  cabinGroup.add(miniPine1, miniPine2, joySign);

  const floor = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.1, 3.6), warmFloorMat);
  floor.position.y = 0.26;
  floor.receiveShadow = true;
  cabinGroup.add(floor);

  // Creamy fluffy shag carpet covering the floor (Image 1!)
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(4.0, 0.04, 3.25),
    new THREE.MeshStandardMaterial({ color: 0xf2e9d8, roughness: 0.96 })
  );
  rug.position.set(0, 0.32, 0.02);
  rug.receiveShadow = true;
  cabinGroup.add(rug);

  // Back & side walls (warm interior wood + honey manor exterior)
  const wallH = 2.55;
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(4.4, wallH, 0.22), manorWallMat);
  backWall.position.set(0, 0.3 + wallH / 2, -1.7);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  cabinGroup.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, wallH, 3.6), manorWallMat);
  leftWall.position.set(-2.1, 0.3 + wallH / 2, 0);
  leftWall.castShadow = true;
  leftWall.receiveShadow = true;
  cabinGroup.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, wallH, 3.6), manorWallMat);
  rightWall.position.set(2.1, 0.3 + wallH / 2, 0);
  rightWall.castShadow = true;
  rightWall.receiveShadow = true;
  cabinGroup.add(rightWall);

  // Beaded white icing corner columns
  [-2.16, 2.16].forEach((cx) => {
    [-1.72, 1.72].forEach((cz) => {
      for (let k = 0; k < 12; k++) {
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.062, 8, 8), icingMat);
        dot.position.set(cx, 0.4 + k * 0.21, cz);
        cabinGroup.add(dot);
      }
    });
  });

  // =========================================================================
  // IMAGE-2 SYMMETRICAL 2-STORY FRONT FACADE WITH REAL OPEN DOORWAY!
  // (No more roof/wall splitting apart — camera glides straight IN through the open door!)
  // =========================================================================
  const frontFacade = new THREE.Group();
  // Build front wall from 3 pieces around the real doorway opening (x: -0.44..+0.44, y: 0.3..1.42)
  const frontWallLeft = new THREE.Mesh(new THREE.BoxGeometry(1.76, wallH, 0.2), manorWallMat);
  frontWallLeft.position.set(-1.32, 0.3 + wallH / 2, 1.7);
  frontWallLeft.castShadow = true;
  const frontWallRight = new THREE.Mesh(new THREE.BoxGeometry(1.76, wallH, 0.2), manorWallMat);
  frontWallRight.position.set(1.32, 0.3 + wallH / 2, 1.7);
  frontWallRight.castShadow = true;
  const frontWallUpper = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.43, 0.2), manorWallMat);
  frontWallUpper.position.set(0, 2.135, 1.7);
  frontWallUpper.castShadow = true;
  frontFacade.add(frontWallLeft, frontWallRight, frontWallUpper);

  // Warm interior wooden ceiling board tucked cleanly INSIDE the walls so it NEVER pokes through the roof!
  const ceilingBoard = new THREE.Mesh(
    new THREE.BoxGeometry(4.18, 0.08, 3.28),
    new THREE.MeshStandardMaterial({ color: 0x5c3620, roughness: 0.85 })
  );
  ceilingBoard.position.set(0, 2.79, 0);
  cabinGroup.add(ceilingBoard);

  const winGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffe08a,
    emissive: 0xffa83e,
    emissiveIntensity: 1.55,
    roughness: 0.18
  });

  // 4 square golden stained-sugar windows (2 upper, 2 lower) with beaded white icing frames
  [
    [-1.32, 2.08],
    [1.32, 2.08],
    [-1.32, 1.02],
    [1.32, 1.02]
  ].forEach(([wx, wy]) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.72, 0.24), icingMat);
    frame.position.set(wx, wy, 1.72);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.58, 0.27), winGlowMat);
    glass.position.set(wx, wy, 1.72);
    frontFacade.add(frame, glass);
  });

  // Central Circular Lace-Rimmed Window (Image 2 signature!)
  const centerCircleGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.26, 22), winGlowMat);
  centerCircleGlass.rotation.x = Math.PI / 2;
  centerCircleGlass.position.set(0, 2.08, 1.72);
  const centerCircleRim = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.045, 8, 24), icingMat);
  centerCircleRim.position.set(0, 2.08, 1.84);
  frontFacade.add(centerCircleGlass, centerCircleRim);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const scallop = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), icingMat);
    scallop.position.set(Math.cos(a) * 0.46, 2.08 + Math.sin(a) * 0.46, 1.84);
    frontFacade.add(scallop);
  }

  // Real Open Arched Doorway with Hinged Swinging Frosted Door (camera pushes right through!)
  const doorArch = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.055, 8, 18, Math.PI), icingMat);
  doorArch.position.set(0, 1.38, 1.83);
  [-0.45, 0.45].forEach((dx) => {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.12, 0.26), icingMat);
    jamb.position.set(dx, 0.86, 1.74);
    frontFacade.add(jamb);
  });
  const cabinDoorPivot = new THREE.Group();
  cabinDoorPivot.position.set(-0.42, 0.32, 1.78);
  const ajarDoor = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.1, 0.08), manorWallMat);
  ajarDoor.position.set(0.42, 0.55, 0);
  const ajarRim = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.14, 0.06), icingMat);
  ajarRim.position.set(0.42, 0.55, -0.01);
  const ajarKnob = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xffd15c, metalness: 0.8, roughness: 0.25 })
  );
  ajarKnob.position.set(0.74, 0.52, 0.06);
  cabinDoorPivot.add(ajarRim, ajarDoor, ajarKnob);
  cabinDoorPivot.rotation.y = -0.35; // Slightly ajar when viewed from outside
  frontFacade.add(doorArch, cabinDoorPivot);

  // Delicate white icing vine curves stretching gracefully across the facade (Image 2!)
  [-1, 1].forEach((side) => {
    const vineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.35, 1.62, 1.83),
      new THREE.Vector3(side * 0.95, 1.52, 1.83),
      new THREE.Vector3(side * 1.62, 1.64, 1.83),
      new THREE.Vector3(side * 2.02, 1.98, 1.83)
    ]);
    frontFacade.add(new THREE.Mesh(new THREE.TubeGeometry(vineCurve, 18, 0.022, 6, false), icingMat));
  });

  // =========================================================================
  // EXACT TRIGONOMETRIC GABLED ROOF JOINERY (ZERO WALL/CEILING/GABLE/CHIMNEY CLIPPING!)
  // =========================================================================
  const roofGroup = new THREE.Group();
  const eaveY = 2.85;
  const wallHalfZ = 1.70;
  const ridgeRise = 1.85;
  const ridgeY = eaveY + ridgeRise; // 4.70
  const overhangZ = 0.42;
  const roofHalfZ = wallHalfZ + overhangZ; // 2.12
  const roofWidth = 5.0;
  const roofThick = 0.16;
  const pitch = Math.atan2(ridgeRise, wallHalfZ); // exact roof pitch angle
  const slopeLen = roofHalfZ / Math.cos(pitch); // exact length from ridge to eave overhang
  const normalOff = roofThick * 0.5;
  const midZ = roofHalfZ * 0.5 + normalOff * Math.sin(pitch);
  const midY = ridgeY - roofHalfZ * 0.5 * Math.tan(pitch) + normalOff * Math.cos(pitch);

  // Front & back structural roof slabs resting FLUSH along the ridge-to-eave line
  const frontRoof = new THREE.Mesh(new THREE.BoxGeometry(roofWidth, roofThick, slopeLen), fleurRoofMat);
  frontRoof.position.set(0, midY, midZ);
  frontRoof.rotation.x = pitch;
  frontRoof.castShadow = true;
  frontRoof.receiveShadow = true;
  roofGroup.add(frontRoof);

  const backRoof = new THREE.Mesh(new THREE.BoxGeometry(roofWidth, roofThick, slopeLen), fleurRoofMat);
  backRoof.position.set(0, midY, -midZ);
  backRoof.rotation.x = -pitch;
  backRoof.castShadow = true;
  backRoof.receiveShadow = true;
  roofGroup.add(backRoof);

  // Soft beveled snow-drift caps sitting cleanly ON TOP of each shingle slope (+0.13 normal offset)
  const snowThick = 0.10;
  const snowOff = roofThick + snowThick * 0.5 - 0.01;
  const sMidZ = roofHalfZ * 0.5 + snowOff * Math.sin(pitch);
  const sMidY = ridgeY - roofHalfZ * 0.5 * Math.tan(pitch) + snowOff * Math.cos(pitch);
  const snowDriftGeo = createRoundedBoxGeo(roofWidth + 0.08, snowThick, slopeLen + 0.04, 0.04, 2);
  const frontSnow = new THREE.Mesh(snowDriftGeo, snowMat);
  frontSnow.position.set(0, sMidY, sMidZ);
  frontSnow.rotation.x = pitch;
  frontSnow.receiveShadow = true;
  const backSnow = new THREE.Mesh(snowDriftGeo, snowMat);
  backSnow.position.set(0, sMidY, -sMidZ);
  backSnow.rotation.x = -pitch;
  backSnow.receiveShadow = true;
  roofGroup.add(frontSnow, backSnow);

  // Solid timber ridge beam + sculpted snow crest sealing the peak seam with ZERO gap
  const ridgeBeam = new THREE.Mesh(createRoundedBoxGeo(roofWidth + 0.12, 0.22, 0.26, 0.04, 2), woodMat);
  ridgeBeam.position.set(0, ridgeY + 0.10, 0);
  const ridgeSnow = new THREE.Mesh(createRoundedBoxGeo(roofWidth + 0.14, 0.18, 0.30, 0.08, 2), snowMat);
  ridgeSnow.position.set(0, ridgeY + 0.24, 0);
  roofGroup.add(ridgeBeam, ridgeSnow);

  // Exact-match side gable triangles tucked flush beneath the roof underside (ZERO poke-through!)
  const sideGableShape = new THREE.Shape();
  sideGableShape.moveTo(-wallHalfZ + 0.02, 0);
  sideGableShape.lineTo(0, ridgeRise - 0.02);
  sideGableShape.lineTo(wallHalfZ - 0.02, 0);
  sideGableShape.closePath();
  const sideGableGeo = new THREE.ExtrudeGeometry(sideGableShape, { depth: 0.22, bevelEnabled: false });
  [-2.21, 1.99].forEach((gx) => {
    const sg = new THREE.Mesh(sideGableGeo, manorWallMat);
    sg.rotation.y = Math.PI / 2;
    sg.position.set(gx, eaveY - 0.01, 0);
    sg.castShadow = true;
    sg.receiveShadow = true;
    roofGroup.add(sg);
  });

  // Crisp timber bargeboard fascia framing the left & right gable roof overhangs!
  [-roofWidth * 0.5 + 0.06, roofWidth * 0.5 - 0.06].forEach((fx) => {
    [1, -1].forEach((dir) => {
      const barge = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.22, slopeLen + 0.04), woodMat);
      barge.position.set(fx, midY - 0.01, dir * midZ);
      barge.rotation.x = dir * pitch;
      roofGroup.add(barge);
    });
  });

  // Decorative wood soffit trim boards & snow-icicle bead trim along exact eave edges!
  const eaveLineY = ridgeY - roofHalfZ * Math.tan(pitch) + 0.02;
  [1, -1].forEach((dir) => {
    const fascia = new THREE.Mesh(new THREE.BoxGeometry(roofWidth + 0.04, 0.14, 0.08), woodMat);
    fascia.position.set(0, eaveLineY, dir * (roofHalfZ + 0.01));
    roofGroup.add(fascia);
  });
  for (let i = 0; i < 16; i++) {
    const x = -2.35 + (i / 15) * 4.7;
    const eaveDot = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 8), icingMat);
    eaveDot.scale.set(1.0, 1.25, 0.9);
    eaveDot.position.set(x, eaveLineY - 0.02, roofHalfZ + 0.06);
    roofGroup.add(eaveDot);
  }

  // Grand stone-and-brick chimney seated DEEP into the back roof slope (ZERO floating gap!)
  const bigChimney = new THREE.Group();
  bigChimney.position.set(-1.12, 3.25, -0.58);
  const chimShaft = new THREE.Mesh(new THREE.BoxGeometry(1.12, 2.55, 1.12), stoneMat);
  chimShaft.position.y = 1.275;
  chimShaft.castShadow = true;
  chimShaft.receiveShadow = true;
  const chimCrown = new THREE.Mesh(createRoundedBoxGeo(1.32, 0.24, 1.32, 0.04, 2), snowMat);
  chimCrown.position.y = 2.62;
  const chimFlueVoid = new THREE.Mesh(
    new THREE.BoxGeometry(0.82, 0.12, 0.82),
    new THREE.MeshStandardMaterial({ color: 0x100c0e, roughness: 0.98 })
  );
  chimFlueVoid.position.y = 2.71;
  // Weather-tight flashing snow collar where chimney pierces the roof slope
  const chimCollar = new THREE.Mesh(createRoundedBoxGeo(1.26, 0.26, 1.26, 0.05, 2), woodMat);
  chimCollar.position.y = 1.02;
  bigChimney.add(chimShaft, chimCollar, chimCrown, chimFlueVoid);
  roofGroup.add(bigChimney);

  tagInteractive(frontFacade, {
    type: 'cozyCabin',
    label: '🏡 温暖的小屋（双击大门推门进屋，或双击屋顶大烟囱跟随圣诞老人钻进屋内大空间！）'
  });
  tagInteractive(roofGroup, {
    type: 'cozyCabin',
    label: '🏡 温暖的小屋（双击大门或双击屋顶大烟囱进入大空间！）'
  });
  // Tag the Big Chimney and Front Door INDIVIDUALLY so each triggers its own entrance!
  tagInteractive(bigChimney, {
    type: 'cozyCabinChimney',
    label: '🎅 屋顶大烟囱（双击两下：跟随圣诞老人一起跳进烟囱进入温暖小屋大空间！）'
  });
  tagInteractive(cabinDoorPivot, {
    type: 'cozyCabinDoor',
    label: '🚪 温暖小屋大门（双击两下：推门直接进入温暖小屋大空间！）'
  });
  tagInteractive(doorArch, {
    type: 'cozyCabinDoor',
    label: '🚪 温暖小屋大门（双击两下：推门直接进入温暖小屋大空间！）'
  });
  cabinGroup.add(frontFacade, roofGroup);

  // =========================================================================
  // GRAND EXPANSIVE WARM COZY CABIN INTERIOR WORLD (at z = -180!)
  // Small charming exterior in town -> HUGE, spacious, unobstructed panoramic interior world!
  // =========================================================================
  const cabinWorld = new THREE.Group();
  cabinWorld.position.set(0, 0, -180);

  // Spacious grand interior stage container (scaled 2.75x so the entire room is vast, airy & panoramic!)
  const grandRoom = new THREE.Group();
  grandRoom.scale.setScalar(2.75);
  cabinWorld.add(grandRoom);

  // Expanded Palatial Cozy Cabin Salon (7.4 x 6.2 x 3.65 -> airy, grand & unobstructed!)
  const roomW = 7.4;
  const roomD = 6.2;
  const roomH = 3.65;
  const wChevronFloorMat = createWChevronWoodMaterial();
  const grandFloor = new THREE.Mesh(new THREE.BoxGeometry(roomW + 0.2, 0.14, roomD + 0.2), [
    warmFloorMat,
    warmFloorMat,
    wChevronFloorMat,
    warmFloorMat,
    warmFloorMat,
    warmFloorMat
  ]);
  grandFloor.position.set(0, 0.25, 0.4);
  grandFloor.receiveShadow = true;
  const grandBackWall = new THREE.Mesh(new THREE.BoxGeometry(roomW + 0.2, roomH, 0.16), manorWallMat);
  grandBackWall.position.set(0, 0.32 + roomH / 2, -2.62);
  const grandLeftWall = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, roomH, roomD),
    new THREE.MeshStandardMaterial({ color: 0xe6d8c3, roughness: 0.88 })
  );
  grandLeftWall.position.set(-(roomW / 2 + 0.02), 0.32 + roomH / 2, 0.4);
  const grandRightWall = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, roomH, roomD),
    new THREE.MeshStandardMaterial({ color: 0xede0cc, roughness: 0.88 })
  );
  grandRightWall.position.set(roomW / 2 + 0.02, 0.32 + roomH / 2, 0.4);
  const grandCeiling = createFrenchOrnateCeiling(roomW, roomD);
  grandCeiling.position.set(0, 0.32 + roomH - 0.03, 0.4);
  grandRoom.add(grandFloor, grandBackWall, grandLeftWall, grandRightWall, grandCeiling);

  // Warm spacious ambient interior lighting so the whole grand room glows richly!
  const grandAmbLight = new THREE.PointLight(0xffe1b0, 4.2, 28, 1.2);
  grandAmbLight.position.set(0, 6.8, 3.2);
  cabinWorld.add(grandAmbLight);

  // Helper to build an adorable Santa Claus figure (used both on exterior roof chimney AND crawling out of indoor fireplace!)
  function createSantaActor() {
    const santa = new THREE.Group();
    const sRed = new THREE.MeshStandardMaterial({ color: 0xc81e2b, roughness: 0.65 });
    const sFur = new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.9 });
    const sSkin = new THREE.MeshStandardMaterial({ color: 0xffd2b5, roughness: 0.72 });
    const sBoot = new THREE.MeshStandardMaterial({ color: 0x1a181c, roughness: 0.4 });
    const sGold = new THREE.MeshStandardMaterial({ color: 0xffd15c, metalness: 0.75, roughness: 0.25 });

    const sBody = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), sRed);
    sBody.scale.set(1.05, 1.15, 0.95);
    sBody.position.y = 0.42;
    const sBelt = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.028, 8, 16), sBoot);
    sBelt.rotation.x = Math.PI / 2;
    sBelt.position.y = 0.36;
    const sBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.03), sGold);
    sBuckle.position.set(0, 0.36, 0.22);
    const sFurHem = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.04, 8, 16), sFur);
    sFurHem.rotation.x = Math.PI / 2;
    sFurHem.position.y = 0.24;
    const sHead = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), sSkin);
    sHead.position.y = 0.74;
    const sBeard = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.22, 12), sFur);
    sBeard.rotation.x = Math.PI;
    sBeard.position.set(0, 0.62, 0.09);
    const sHatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.036, 8, 16), sFur);
    sHatBrim.rotation.x = Math.PI / 2;
    sHatBrim.position.y = 0.84;
    const sHatCone = new THREE.Mesh(new THREE.ConeGeometry(0.135, 0.28, 12), sRed);
    sHatCone.position.set(0, 0.97, -0.02);
    sHatCone.rotation.x = -0.2;
    const sHatPom = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), sFur);
    sHatPom.position.set(0, 1.1, -0.06);
    [-0.085, 0.085].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.2, 10), sBoot);
      leg.position.set(lx, 0.1, 0);
      santa.add(leg);
    });
    const armL = new THREE.Group();
    armL.position.set(-0.22, 0.56, 0);
    const armLMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.18, 6, 8), sRed);
    armLMesh.position.set(-0.04, -0.09, 0);
    armLMesh.rotation.z = 0.3;
    armL.add(armLMesh);

    const armR = new THREE.Group();
    armR.position.set(0.22, 0.56, 0);
    const armRMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.18, 6, 8), sRed);
    armRMesh.position.set(0.04, -0.09, 0);
    armRMesh.rotation.z = -0.3;
    armR.add(armRMesh);

    const sSack = new THREE.Mesh(
      new THREE.SphereGeometry(0.15, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0x8f562b, roughness: 0.88 })
    );
    sSack.scale.set(0.95, 1.25, 0.85);
    sSack.position.set(-0.14, 0.52, -0.2);

    santa.add(sBody, sBelt, sBuckle, sFurHem, sHead, sBeard, sHatBrim, sHatCone, sHatPom, armL, armR, sSack);
    santa.userData.armL = armL;
    santa.userData.armR = armR;
    return santa;
  }

  // Exterior Roof Santa who hops & dives into the Big Chimney!
  const roofSanta = createSantaActor();
  roofSanta.scale.setScalar(0.92);
  roofSanta.visible = false;
  cabinGroup.add(roofSanta);

  // =========================================================================
  // FRENCH VINTAGE COZY CABIN INTERIOR (Images 1–4!):
  // - All 3 walls: Dusty-blue & cream pleated stripes + scalloped valance +
  //   double burgundy/champagne satin swags + glowing 5-point peak stars & 4-point wall stars
  // - Plush Powder-Blue Velvet Cloud Sofa + Large Cream Crescent Moon Pillow on round cream rug
  // - Carved Lotus-Mandala Round Side Table + Vintage Striped Dome Lamp with Toile-de-Jouy trim
  // - Hero Christmas Tree + gift stacks + left stone fireplace (for Santa!)
  // =========================================================================
  const burgundyVelvet = new THREE.MeshStandardMaterial({ color: 0x7d1422, roughness: 0.78 });
  const dustyBlueMat = new THREE.MeshStandardMaterial({ color: 0x5a85ad, roughness: 0.82 });
  const creamCurtainMat = new THREE.MeshStandardMaterial({ color: 0xe8dec9, roughness: 0.88 });
  function createPlushVelvetTextures(baseHex = '#a8d4f2', fleeceHex = '#dff2ff') {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = baseHex; ctx.fillRect(0, 0, 256, 256);
    const bc = document.createElement('canvas');
    bc.width = 256; bc.height = 256;
    const bctx = bc.getContext('2d');
    bctx.fillStyle = '#808080'; bctx.fillRect(0, 0, 256, 256);
    let s = 48271;
    const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
    for (let i = 0; i < 4200; i++) {
      const x = rnd() * 256, y = rnd() * 256, r = 1 + rnd() * 1.8;
      ctx.fillStyle = rnd() > 0.5 ? fleeceHex : 'rgba(62,92,126,0.16)';
      ctx.globalAlpha = 0.08 + rnd() * 0.14;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      bctx.fillStyle = rnd() > 0.5 ? 'rgba(235,235,235,0.34)' : 'rgba(42,42,42,0.32)';
      bctx.beginPath(); bctx.arc(x, y, r * 0.9, 0, Math.PI * 2); bctx.fill();
    }
    const map = new THREE.CanvasTexture(c);
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.repeat.set(3, 3);
    const bumpMap = new THREE.CanvasTexture(bc);
    bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
    bumpMap.repeat.set(4, 4);
    return { map, bumpMap };
  }
  const sofaVelvet = createPlushVelvetTextures('#a6d2f0', '#eaf6ff');
  const moonVelvet = createPlushVelvetTextures('#f7ebd2', '#fffdf8');
  const cloudBlueSofaMat = new THREE.MeshPhysicalMaterial({
    map: sofaVelvet.map,
    bumpMap: sofaVelvet.bumpMap,
    bumpScale: 0.024,
    roughness: 1.0,
    metalness: 0.0,
    specularIntensity: 0.04,
    envMapIntensity: 0.08,
    sheen: 0.22,
    sheenRoughness: 0.96,
    sheenColor: new THREE.Color(0xb0d0e8)
  });
  const moonPillowMat = new THREE.MeshPhysicalMaterial({
    map: moonVelvet.map,
    bumpMap: moonVelvet.bumpMap,
    bumpScale: 0.022,
    roughness: 1.0,
    metalness: 0.0,
    specularIntensity: 0.04,
    envMapIntensity: 0.08,
    sheen: 0.20,
    sheenRoughness: 0.96,
    sheenColor: new THREE.Color(0xf0e2c6)
  });

  const starLampLights = [];
  const wallStarMaterials = [];
  const wallStarHalos = [];

  // 1. Apply Image-1 & Image-2 Striped Scalloped-Valance + Glowing Star Walls around the expanded 7.4x6.2x3.65 salon!
  const interiorWallH = roomH - 0.12;
  const backCurtainWall = createStripedValanceWall({
    width: roomW - 0.22,
    height: interiorWallH,
    swags: 5,
    haloTexture,
    includePointLight: true
  });
  backCurtainWall.group.position.set(0, 0.32, -2.50);
  grandRoom.add(backCurtainWall.group);

  const leftCurtainWall = createStripedValanceWall({
    width: roomD - 0.22,
    height: interiorWallH,
    swags: 4,
    haloTexture,
    includePointLight: false,
    // Exclude glowing stars behind the white fireplace chimney breast
    starExcludeRange: [-0.85, 0.85]
  });
  leftCurtainWall.group.position.set(-(roomW / 2 - 0.10), 0.32, 0.40);
  leftCurtainWall.group.rotation.y = Math.PI / 2;
  grandRoom.add(leftCurtainWall.group);

  const rightCurtainWall = createStripedValanceWall({
    width: roomD - 0.22,
    height: interiorWallH,
    swags: 4,
    haloTexture,
    includePointLight: false
  });
  rightCurtainWall.group.position.set(roomW / 2 - 0.10, 0.32, 0.40);
  rightCurtainWall.group.rotation.y = -Math.PI / 2;
  grandRoom.add(rightCurtainWall.group);

  // 4th Front Enclosing Wall: hidden in Edit Mode (open view), VISIBLE in Immersive Interior Mode (360° cozy room!)
  const frontCurtainWall = createStripedValanceWall({
    width: roomW - 0.22,
    height: interiorWallH,
    swags: 5,
    haloTexture,
    includePointLight: false
  });
  frontCurtainWall.group.position.set(0, 0.32, 3.38);
  frontCurtainWall.group.rotation.y = Math.PI;
  frontCurtainWall.group.visible = false;
  grandRoom.add(frontCurtainWall.group);

  [backCurtainWall, leftCurtainWall, rightCurtainWall, frontCurtainWall].forEach((w) => {
    wallStarMaterials.push(...w.starMaterials);
    wallStarHalos.push(...w.starHalos);
    starLampLights.push(...w.wallLights);
  });

  // 1b. Image-3 Carved Lotus-Mandala Round Side Table + Image-4 Vintage Striped Dome Table Lamp!
  const mandalaTable = createCarvedMandalaSideTable();
  mandalaTable.group.position.set(0.18, 0.32, -1.48);
  tagEditable(mandalaTable.group, '🪵 法式浮雕圆边几（含台灯）');
  const stripedLamp = createVintageStripedDomeLamp(haloTexture);
  stripedLamp.group.position.set(0, mandalaTable.topY, 0);
  mandalaTable.group.add(stripedLamp.group);
  grandRoom.add(mandalaTable.group);
  starLampLights.push({ light: stripedLamp.lampLight, phase: 2.4 });

  // 2. Plush Powder-Blue Velvet Cloud Sofa + Smooth Defect-Free Crescent Moon Pillow!
  const sofa = new THREE.Group();
  sofa.position.set(-1.25, 0.32, -1.35);
  sofa.rotation.y = 0.18;
  tagEditable(sofa, '☁️ 云朵绒布沙发');

  // Image-4 Plush Minimalist White Christmas Round Rug tucked under the sofa leaning toward the Christmas Tree!
  const roundRug = createPlushChristmasRug(1.26);
  roundRug.position.set(-0.35, 0.322, 0.22);
  tagEditable(roundRug, '❄️ 白色毛绒圣诞圆地毯');
  grandRoom.add(roundRug);

  // 4 Puffy sculpted cloud seat cushions
  [-0.52, -0.18, 0.18, 0.52].forEach((sx) => {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 14), cloudBlueSofaMat);
    puff.scale.set(0.95, 0.72, 1.45);
    puff.position.set(sx, 0.2, 0.14);
    puff.castShadow = true;
    sofa.add(puff);
  });
  // Sculpted 3-mound puffy cloud backrest (higher center mound like Image 1!)
  [
    [-0.48, 0.46, 0.3],
    [0, 0.56, 0.38],
    [0.48, 0.46, 0.3]
  ].forEach(([bx, by, br]) => {
    const backPuff = new THREE.Mesh(new THREE.SphereGeometry(br, 18, 14), cloudBlueSofaMat);
    backPuff.scale.set(1.08, 0.96, 0.78);
    backPuff.position.set(bx, by, -0.24);
    backPuff.castShadow = true;
    sofa.add(backPuff);
  });
  // Rounded puffy cloud armrests on both ends
  [-0.78, 0.78].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 14), cloudBlueSofaMat);
    arm.scale.set(0.88, 0.95, 1.38);
    arm.position.set(ax, 0.34, 0.06);
    arm.castShadow = true;
    sofa.add(arm);
  });

  // Smooth, Plump, 100% Defect-Free Sculpted Cream Crescent Moon Throw Pillow!
  // Built as a smoothly tapered closed velvet tube along a graceful C-arc (zero sharp bevel self-intersections!)
  const moonPillow = new THREE.Group();
  const arcSegs = 28;
  const radSegs = 16;
  const mPos = [];
  const mIdx = [];
  const arcStart = 0.32 * Math.PI;
  const arcEnd = 1.72 * Math.PI;
  const arcR = 0.27;
  for (let i = 0; i <= arcSegs; i++) {
    const u = i / arcSegs;
    const ang = THREE.MathUtils.lerp(arcStart, arcEnd, u);
    const cx = Math.cos(ang) * arcR;
    const cy = Math.sin(ang) * arcR;
    // Smoothly tapers to softly rounded pillow tips at u=0 and u=1 (no inverted bevel notch!)
    const tubeR = 0.008 + 0.115 * Math.pow(Math.sin(u * Math.PI), 0.58);
    const rx = Math.cos(ang);
    const ry = Math.sin(ang);
    for (let j = 0; j <= radSegs; j++) {
      const phi = (j / radSegs) * Math.PI * 2;
      const cosP = Math.cos(phi);
      const sinP = Math.sin(phi);
      const px = cx + rx * (cosP * tubeR);
      const py = cy + ry * (cosP * tubeR);
      const pz = sinP * tubeR * 0.68; // gently pillow-flattened in Z
      mPos.push(px, py, pz);
    }
  }
  const mRow = radSegs + 1;
  for (let i = 0; i < arcSegs; i++) {
    for (let j = 0; j < radSegs; j++) {
      const a = i * mRow + j;
      const b = (i + 1) * mRow + j;
      const c = (i + 1) * mRow + (j + 1);
      const d = i * mRow + (j + 1);
      mIdx.push(a, b, d, b, c, d);
    }
  }
  const moonGeo = new THREE.BufferGeometry();
  moonGeo.setAttribute('position', new THREE.Float32BufferAttribute(mPos, 3));
  moonGeo.setIndex(mIdx);
  moonGeo.computeVertexNormals();
  const moonMesh = new THREE.Mesh(moonGeo, moonPillowMat);
  moonMesh.castShadow = true;
  moonPillow.add(moonMesh);
  moonPillow.position.set(-0.04, 0.54, 0.16);
  moonPillow.rotation.set(-0.18, 0.12, -0.18);
  sofa.add(moonPillow);

  tagInteractive(sofa, {
    type: 'cabinSofa',
    label: '☁️ 浅蓝云朵绒布沙发（双击两下坐上沙发，惬意欣赏壁炉、黑胶与圣诞树～）'
  });
  grandRoom.add(sofa);

  // 4. French White Carved Victorian Fireplace (recessed hollow firebox, flush against expanded left wall!)
  const frenchFp = createFrenchWhiteFireplace(haloTexture);
  const fireplace = frenchFp.group;
  fireplace.position.set(-(roomW / 2 - 0.28), 0.32, 0.35);
  fireplace.rotation.y = Math.PI / 2;
  tagEditable(fireplace, '🔥 法式白色雕花壁炉');
  const flames = frenchFp.flames;
  const fireLight = frenchFp.fireLight;
  grandRoom.add(fireplace);

  // 5. Image-1 Hero Indoor Christmas Tree + Burgundy/Blue/Cream Gift Stacks & Mini Nutcracker (Spacious salon!)
  const cabinTreeLights = [];
  const cabinTree = createFairyPineTree({
    height: 2.45,
    radius: 0.72,
    layers: 5,
    decorated: true,
    lightsBucket: cabinTreeLights,
    haloTexture
  });
  cabinTree.position.set(2.55, 0.32, -1.45);
  tagEditable(cabinTree, '🎄 室内圣诞树');

  tagInteractive(cabinTree, {
    type: 'cabinTree',
    label: '🎄 小屋圣诞树（点击进入：圣诞树 2.0 照片与手势感应小世界！）'
  });
  grandRoom.add(cabinTree);

  // Stacked Burgundy, Dusty-Blue & Cream Ribbon-Tied Gift Boxes neatly arranged in front of the Cabin Tree (flush on floor!)
  [
    [1.92, 0.32 + 0.14, -0.82, 0.32, 0.28, 0.32, 0x7d1422, 0xe8dec9],
    [1.92, 0.32 + 0.28 + 0.10, -0.82, 0.22, 0.20, 0.22, 0xe8dec9, 0x7d1422],
    [2.32, 0.32 + 0.11, -0.62, 0.28, 0.22, 0.28, 0x6f94b0, 0xf5ebd8],
    [2.78, 0.32 + 0.15, -0.78, 0.34, 0.30, 0.30, 0x5c1824, 0x9ab8cf],
    [2.45, 0.32 + 0.12, -0.96, 0.28, 0.24, 0.28, 0x8f2230, 0xfff5e4]
  ].forEach(([gx, gy, gz, w, h, d, bCol, rCol], idx) => {
    const gBox = new THREE.Group();
    gBox.position.set(gx, gy, gz);
    gBox.rotation.y = gx * 0.55;
    tagEditable(gBox, `🎁 室内圣诞礼盒 #${idx + 1}`);
    const bMat = new THREE.MeshStandardMaterial({ color: bCol, roughness: 0.55 });
    const rMat = new THREE.MeshStandardMaterial({ color: rCol, roughness: 0.35 });
    gBox.add(
      new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bMat),
      new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, h + 0.02, 0.05), rMat),
      new THREE.Mesh(new THREE.BoxGeometry(0.05, h + 0.02, d + 0.02), rMat)
    );
    grandRoom.add(gBox);
  });

  // Mini Vintage Illuminated Carousel resting on the cozy round rug in the Warm Cabin!
  const cabinCarousel = createVintageCarousel({ scale: 0.28, mode: 'cabin', haloTexture });
  cabinCarousel.group.position.set(-0.25, 0.34, 0.52);
  grandRoom.add(cabinCarousel.group);

  // Scandinavian IKEA Furniture Suite (Designer Oak Table + 4 Switchable Polaroids + Vintage Jazz Vinyl Turntable + Birch Bed + Nightstand + KALLAX Shelf + Tripod Lamp + Monstera + Pendant!)
  const ikeaSuite = buildCabinIkeaSuite({ floorY: 0.32 });
  grandRoom.add(ikeaSuite.group);

  function setLightingMode(mode) {
    const m = mode === 'cool' ? 'cool' : mode === 'neutral' ? 'neutral' : 'warm';
    const ambHex = m === 'cool' ? 0xd6ecff : m === 'neutral' ? 0xfff5e6 : 0xffd08c;
    const ambInt = m === 'cool' ? 4.4 : m === 'neutral' ? 4.8 : 4.2;
    grandAmbLight.color.setHex(ambHex);
    grandAmbLight.intensity = ambInt;
    starLampLights.forEach((sl) => sl.light.color.setHex(ambHex));
    ikeaSuite.applyLightTemp(m);
  }
  setLightingMode('warm');

  // Mini Nutcracker standing cleanly beside the gifts on the floor
  const miniNc = new THREE.Group();
  miniNc.position.set(1.68, 0.32, -0.45);
  tagEditable(miniNc, '💂 迷你胡桃夹子');
  miniNc.rotation.y = -0.3;
  const ncCoat = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.22, 10), burgundyVelvet);
  ncCoat.position.set(0, 0.22, 0);
  const ncBoots = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.12, 8),
    new THREE.MeshStandardMaterial({ color: 0x1a1e2e })
  );
  ncBoots.position.set(0, 0.06, 0);
  const ncHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xffd2b5 })
  );
  ncHead.position.set(0, 0.38, 0);
  const ncHat = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.055, 0.12, 10),
    new THREE.MeshStandardMaterial({ color: 0x181a24 })
  );
  ncHat.position.set(0, 0.48, 0);
  miniNc.add(ncCoat, ncBoots, ncHead, ncHat);
  grandRoom.add(miniNc);

  // =========================================================================
  // 6. INDOOR FIREPLACE-CRAWLING SANTA INSIDE THE GRAND CABIN WORLD!
  // =========================================================================
  const indoorSanta = createSantaActor();
  indoorSanta.scale.setScalar(0.95);
  indoorSanta.visible = false;
  tagInteractive(indoorSanta, {
    type: 'decorToast',
    message: '🎅 哈哈！圣诞老人带着你一起从大烟囱滑进温暖小屋大空间，刚刚从壁炉里爬出来哦！'
  });
  grandRoom.add(indoorSanta);

  // =========================================================================
  // TREE PHOTO MEMORY WORLD — Powered by 圣诞树2.0 (18,000-Particle GLSL Shader!)
  // =========================================================================
  const particleWorld = createParticlePhotoTreeWorld(snowTexture);
  const photoWorld = particleWorld.root;
  particleWorld.rebuildPhotoFrames(createDefaultStoryPhotos());

  // Exterior Door & Dual-Entry Santa Chimney Animation State!
  let exteriorDoorOpen = false;
  let doorOpenAlpha = 0;
  const santaAnim = {
    active: false,
    phase: 'idle', // 'idle' | 'chimneyDrop' | 'fireplaceCrawl' | 'cheerInside'
    timer: 0
  };

  function setInsideCabin(flag) {
    exteriorDoorOpen = flag;
    if (!flag) {
      ikeaSuite.stopAudio();
      santaAnim.active = false;
      santaAnim.phase = 'idle';
      roofSanta.visible = false;
      indoorSanta.visible = false;
    }
  }

  function openExteriorDoor() {
    exteriorDoorOpen = true;
  }

  function triggerSantaChimneyEntry() {
    santaAnim.active = true;
    santaAnim.phase = 'chimneyDrop';
    santaAnim.timer = 0;
    roofSanta.visible = true;
    roofSanta.position.set(-1.12, 6.28, -0.35);
    roofSanta.rotation.set(0, 0.35, 0);
    indoorSanta.visible = false;
  }

  // Batch static exterior cabin logs, scalloped roof, chimney, and snow trims into minimal draw calls
  mergeStaticMeshes(cabinGroup, [cabinDoorPivot, roofSanta]);

  function update(dt, elapsed) {
    // Smoothly swing exterior door wide open when entering via door
    const targetDoor = exteriorDoorOpen ? 1 : 0;
    doorOpenAlpha += (targetDoor - doorOpenAlpha) * Math.min(1, dt * 5.0);
    cabinDoorPivot.rotation.y = -0.35 - doorOpenAlpha * 1.85;

    // Santa Chimney Dive (Exterior) -> Fireplace Crawl-Out (Inside Grand Cabin World!)
    if (santaAnim.active) {
      santaAnim.timer += dt;
      if (santaAnim.phase === 'chimneyDrop') {
        const t = Math.min(1, santaAnim.timer / 1.25);
        if (t < 0.28) {
          const h = Math.sin((t / 0.28) * Math.PI) * 0.36;
          roofSanta.position.set(-1.12, 6.18 + h, -0.35);
          roofSanta.userData.armL.rotation.z = -2.1;
          roofSanta.userData.armR.rotation.z = 2.1;
        } else {
          const dropT = (t - 0.28) / 0.72;
          const easeIn = dropT * dropT;
          roofSanta.position.set(-1.12, 6.18 - easeIn * 1.9, -0.35);
          roofSanta.rotation.y = 0.35 + dropT * Math.PI * 1.5;
        }
        if (t >= 1) {
          roofSanta.visible = false;
          santaAnim.phase = 'fireplaceCrawl';
          santaAnim.timer = 0;
          indoorSanta.visible = true;
          indoorSanta.position.set(-3.32, 0.36, 0.35);
          indoorSanta.rotation.set(0, Math.PI / 2, -0.85);
        }
      } else if (santaAnim.phase === 'fireplaceCrawl') {
        const t = Math.min(1, santaAnim.timer / 1.75);
        const ease = 1 - Math.pow(1 - t, 3);
        indoorSanta.position.set(
          -3.32 + ease * 0.92,
          0.36 + Math.sin(t * Math.PI * 3) * 0.05 * (1 - t),
          0.35 + ease * 0.25
        );
        indoorSanta.rotation.set(0, Math.PI / 2 - ease * 0.75, -0.85 * (1 - ease));
        indoorSanta.userData.armL.rotation.x = Math.sin(elapsed * 12) * 0.6 * (1 - ease);
        indoorSanta.userData.armR.rotation.x = -Math.sin(elapsed * 12) * 0.6 * (1 - ease);
        if (t >= 1) {
          santaAnim.phase = 'cheerInside';
          santaAnim.timer = 0;
        }
      } else if (santaAnim.phase === 'cheerInside') {
        indoorSanta.position.set(-2.4, 0.34 + Math.abs(Math.sin(elapsed * 3.8)) * 0.05, 0.6);
        indoorSanta.rotation.set(0, 0.78, Math.sin(elapsed * 2.5) * 0.05);
        indoorSanta.userData.armL.rotation.set(0, 0, -2.1 + Math.sin(elapsed * 7) * 0.35);
        indoorSanta.userData.armR.rotation.set(0, 0, 2.1 - Math.sin(elapsed * 7) * 0.35);
      }
    }

    if (cabinWorld.visible) {
      // Fireplace dancing flames & flickering warmth
      for (const fl of flames) {
        const flicker = 0.82 + Math.sin(elapsed * 12 + fl.phase) * 0.24 + Math.cos(elapsed * 17 + fl.phase) * 0.14;
        fl.mesh.scale.set(1, flicker, 1);
      }
      fireLight.intensity = 4.2 + Math.sin(elapsed * 11) * 0.6 + Math.cos(elapsed * 19) * 0.35;

      // Twinkling lights on Cabin Tree + gentle warm breathing glow from wall stars & striped dome lamp!
      for (const l of cabinTreeLights) {
        l.mat.emissiveIntensity = 0.9 + Math.sin(elapsed * 3.0 + l.phase) * 0.7;
      }
      for (const ws of wallStarMaterials) {
        ws.mat.emissiveIntensity = 1.65 + Math.sin(elapsed * 2.6 + ws.phase) * 0.55;
      }
      for (const wh of wallStarHalos) {
        const pulse = 0.92 + Math.sin(elapsed * 2.6 + wh.phase) * 0.16;
        wh.sprite.scale.set(wh.baseScale * pulse, wh.baseScale * pulse, 1);
      }
      for (const sl of starLampLights) {
        sl.light.intensity = 3.2 + Math.sin(elapsed * 2.1 + sl.phase) * 0.35;
      }
      cabinCarousel.update(dt, elapsed);
      ikeaSuite.update(dt, elapsed);
    }

    // Only update 18,000-particle 圣诞树2.0 Photo World when actually inside it!
    if (photoWorld.visible) {
      particleWorld.update(dt, elapsed);
    }
  }

  function setImmersiveWallVisible(flag) {
    frontCurtainWall.group.visible = Boolean(flag);
  }

  function getSofaSitPose() {
    grandRoom.updateWorldMatrix(true, false);
    const pos = new THREE.Vector3(-1.22, 1.12, -1.16);
    const target = new THREE.Vector3(0.95, 1.18, 0.68);
    grandRoom.localToWorld(pos);
    grandRoom.localToWorld(target);
    return { pos, target };
  }

  return {
    cabinGroup,
    cabinWorld,
    cabinCarousel,
    photoWorld,
    particleWorld,
    setInsideCabin,
    setImmersiveWallVisible,
    setLightingMode,
    setPolaroid: ikeaSuite.setPolaroid,
    getActivePolaroidInfo: ikeaSuite.getActivePolaroidInfo,
    setTurntableStyle: ikeaSuite.setTurntableStyle,
    snapPolaroid: ikeaSuite.snapPolaroid,
    startDevelopingPrint: ikeaSuite.startDevelopingPrint,
    discardEjectedPrint: ikeaSuite.discardEjectedPrint,
    pressPolaroidShutterAnim: ikeaSuite.pressPolaroidShutterAnim,
    getDevelopProgress: ikeaSuite.getDevelopProgress,
    getPolaroidWorldFocusPose: ikeaSuite.getPolaroidWorldFocusPose,
    getBedLieDownPose: ikeaSuite.getBedLieDownPose,
    getSofaSitPose,
    setVinylAlbum: ikeaSuite.setVinylAlbum,
    toggleVinylPlay: ikeaSuite.toggleVinylPlay,
    getVinylState: ikeaSuite.getVinylState,
    openExteriorDoor,
    triggerSantaChimneyEntry,
    rebuildPhotoFrames: particleWorld.rebuildPhotoFrames,
    getPhotos: particleWorld.getPhotos,
    update
  };
}
