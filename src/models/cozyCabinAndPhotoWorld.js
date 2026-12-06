import * as THREE from 'three';
import {
  createDefaultStoryPhotos,
  createGingerbreadTexture,
  createJoyPlaqueTexture,
  createKnittedTexture,
  createScallopedFleurRoofTexture,
  createWoodLogTexture
} from '../textures.js';
import { createFairyPineTree, mergeStaticMeshes, tagInteractive } from './helpers.js';
import { createParticlePhotoTreeWorld } from './particlePhotoTree.js';

export function createCozyCabinAndPhotoWorld(haloTexture, snowTexture) {
  const cabinGroup = new THREE.Group();
  cabinGroup.position.set(-6.8, 0, -2.0);
  cabinGroup.rotation.y = 0.52;

  const woodTex = createWoodLogTexture();
  const honeyCookieTex = createGingerbreadTexture();
  const fleurRoofTex = createScallopedFleurRoofTexture();
  const joyTex = createJoyPlaqueTexture();

  const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.78 });
  const manorWallMat = new THREE.MeshStandardMaterial({
    map: honeyCookieTex,
    color: 0xa46234, // Warm honey gingerbread manor facade (Image 2!)
    roughness: 0.72
  });
  const fleurRoofMat = new THREE.MeshStandardMaterial({
    map: fleurRoofTex,
    roughness: 0.5
  });
  const warmFloorMat = new THREE.MeshStandardMaterial({ color: 0x6b3e22, roughness: 0.72 });
  const icingMat = new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.32 });
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf4f8ff, roughness: 0.58 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x7a7e8a, roughness: 0.9 });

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

  // Warm interior wooden ceiling board so the intact cabin looks cozy from inside too!
  const ceilingBoard = new THREE.Mesh(
    new THREE.BoxGeometry(4.28, 0.08, 3.44),
    new THREE.MeshStandardMaterial({ color: 0x5c3620, roughness: 0.85 })
  );
  ceilingBoard.position.set(0, 2.83, 0);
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
  // IMAGE-2 WIDE GABLED ROOF WITH SCALLOPED FLEUR ICING & TWIN FROSTED CHIMNEYS!
  // =========================================================================
  const roofGroup = new THREE.Group();
  const rSlopeW = 4.95; // Wide front-facing roof slope (like Image 2!)
  const rSlopeH = 2.65;

  // Front & back steep roof slopes facing forward/backward
  const frontRoof = new THREE.Mesh(new THREE.BoxGeometry(rSlopeW, rSlopeH, 0.18), fleurRoofMat);
  frontRoof.position.set(0, 3.62, 0.98);
  frontRoof.rotation.x = -0.68;
  frontRoof.castShadow = true;
  frontRoof.receiveShadow = true;
  roofGroup.add(frontRoof);

  const backRoof = new THREE.Mesh(new THREE.BoxGeometry(rSlopeW, rSlopeH, 0.18), fleurRoofMat);
  backRoof.position.set(0, 3.62, -0.98);
  backRoof.rotation.x = 0.68;
  backRoof.castShadow = true;
  roofGroup.add(backRoof);

  // Side gable triangles closing the wide roof
  const sideGableShape = new THREE.Shape();
  sideGableShape.moveTo(-1.85, 0);
  sideGableShape.lineTo(0, 1.75);
  sideGableShape.lineTo(1.85, 0);
  sideGableShape.closePath();
  const sideGableGeo = new THREE.ExtrudeGeometry(sideGableShape, { depth: 0.18, bevelEnabled: false });
  [-2.18, 2.0].forEach((gx) => {
    const sg = new THREE.Mesh(sideGableGeo, manorWallMat);
    sg.rotation.y = Math.PI / 2;
    sg.position.set(gx, 2.85, 0);
    roofGroup.add(sg);
  });

  // Meringue-kiss beaded white icing ridge along the top + front eaves!
  for (let i = 0; i < 16; i++) {
    const x = -2.35 + (i / 15) * 4.7;
    const ridgeKiss = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), icingMat);
    ridgeKiss.scale.set(1, 1.25, 1);
    ridgeKiss.position.set(x, 4.66, 0);
    roofGroup.add(ridgeKiss);

    const eaveDot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), icingMat);
    eaveDot.position.set(x, 2.74, 1.92);
    roofGroup.add(eaveDot);
  }

  // ONE GRAND, WIDE FROSTED STONE-AND-BRICK CHIMNEY (Big enough for Santa to dive right in!)
  const bigChimney = new THREE.Group();
  bigChimney.position.set(-1.12, 4.35, -0.35);
  const chimShaft = new THREE.Mesh(new THREE.BoxGeometry(1.12, 1.55, 1.12), stoneMat);
  chimShaft.position.y = 0.78;
  chimShaft.castShadow = true;
  const chimCrown = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.24, 1.3), icingMat);
  chimCrown.position.y = 1.62;
  const chimFlueVoid = new THREE.Mesh(
    new THREE.BoxGeometry(0.82, 0.12, 0.82),
    new THREE.MeshStandardMaterial({ color: 0x100c0e, roughness: 0.98 })
  );
  chimFlueVoid.position.y = 1.71;
  // Snow-frosted icing trim down the corners of the big chimney
  [-0.56, 0.56].forEach((cx) => {
    [-0.56, 0.56].forEach((cz) => {
      const cTrim = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.48, 0.12), icingMat);
      cTrim.position.set(cx, 0.78, cz);
      bigChimney.add(cTrim);
    });
  });
  bigChimney.add(chimShaft, chimCrown, chimFlueVoid);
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

  // Grand warm oak floor + side hearth wall + right warm wall + ceiling beams (FRONT completely open for full panoramic view!)
  const grandFloor = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.14, 4.4), warmFloorMat);
  grandFloor.position.set(0, 0.25, 0.25);
  grandFloor.receiveShadow = true;
  const grandBackWall = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.0, 0.16), manorWallMat);
  grandBackWall.position.set(0, 1.75, -1.72);
  const grandLeftWall = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 3.0, 4.2),
    new THREE.MeshStandardMaterial({ color: 0xe6d8c3, roughness: 0.88 })
  );
  grandLeftWall.position.set(-2.52, 1.75, 0.25);
  const grandRightWall = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 3.0, 4.2),
    new THREE.MeshStandardMaterial({ color: 0xede0cc, roughness: 0.88 })
  );
  grandRightWall.position.set(2.52, 1.75, 0.25);
  const grandCeiling = new THREE.Mesh(
    new THREE.BoxGeometry(5.2, 0.12, 4.2),
    new THREE.MeshStandardMaterial({ color: 0x6b4126, roughness: 0.86 })
  );
  grandCeiling.position.set(0, 3.22, 0.25);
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
  // IMAGE-1 DREAMY CLOUD-SOFA & GLOWING STAR-LAMP COZY CABIN INTERIOR:
  // - Left-upper sky-blue & fluffy white clouds sloped attic accent + burgundy/blue/cream swags & bows
  // - Dusty-blue pleated curtain backdrop + blue/cream scalloped valance + cream right curtain
  // - 6 GLOWING 3D Cream Paper Star Lamps (acting as real warm interior light sources!)
  // - Plush Powder-Blue Velvet Cloud Sofa + Large Cream Crescent Moon Pillow on round cream rug
  // - Image-1 Hero Christmas Tree + red/blue/cream gift stacks + left stone fireplace (for Santa!)
  // =========================================================================
  const burgundyVelvet = new THREE.MeshStandardMaterial({ color: 0x7d1422, roughness: 0.78 });
  const dustyBlueMat = new THREE.MeshStandardMaterial({ color: 0x5a85ad, roughness: 0.82 });
  const cloudBlueSofaMat = new THREE.MeshStandardMaterial({ color: 0xa8d4f2, roughness: 0.84 });
  const moonPillowMat = new THREE.MeshStandardMaterial({ color: 0xf7ebd2, roughness: 0.86 });
  const creamCurtainMat = new THREE.MeshStandardMaterial({ color: 0xe8dec9, roughness: 0.88 });
  const glowingStarLampMat = new THREE.MeshStandardMaterial({
    color: 0xfff8e2,
    emissive: 0xffd97d,
    emissiveIntensity: 1.9,
    roughness: 0.35
  });

  // Procedural sky-blue & fluffy clouds painted attic corner texture (Image 1 upper-left!)
  const skyCloudCanvas = document.createElement('canvas');
  skyCloudCanvas.width = 256;
  skyCloudCanvas.height = 256;
  const sctx = skyCloudCanvas.getContext('2d');
  const sg = sctx.createLinearGradient(0, 0, 0, 256);
  sg.addColorStop(0, '#7ab4dc');
  sg.addColorStop(1, '#c4e2f6');
  sctx.fillStyle = sg;
  sctx.fillRect(0, 0, 256, 256);
  sctx.fillStyle = 'rgba(255,255,255,0.92)';
  [
    [55, 110, 44], [95, 95, 52], [140, 110, 40],
    [165, 55, 38], [205, 48, 46], [40, 185, 46], [85, 175, 40]
  ].forEach(([cx, cy, cr]) => {
    sctx.beginPath();
    sctx.arc(cx, cy, cr, 0, Math.PI * 2);
    sctx.fill();
  });
  const skyCloudTex = new THREE.CanvasTexture(skyCloudCanvas);
  skyCloudTex.colorSpace = THREE.SRGBColorSpace;

  // 1. Dusty-Blue Pleated Curtain Backdrop + Sky-Cloud Attic Corner + Draped Swag (Image 1!)
  const backdropGroup = new THREE.Group();
  backdropGroup.position.set(0, 0.32, -1.52);

  // Dusty-blue pleated curtains behind sofa (left/center) & cream pleated curtains behind tree (right)
  for (let i = 0; i < 16; i++) {
    const px = -1.85 + (i / 15) * 3.7;
    const pleat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.15, 2.38, 10),
      i >= 11 ? creamCurtainMat : dustyBlueMat
    );
    pleat.scale.set(1, 1, 0.45);
    pleat.position.set(px, 1.19, 0);
    backdropGroup.add(pleat);
  }

  // Painted sky-blue & white clouds diagonal attic triangle in upper-left corner (Image 1!)
  const atticShape = new THREE.Shape();
  atticShape.moveTo(-2.0, 2.45);
  atticShape.lineTo(-0.2, 2.45);
  atticShape.lineTo(-2.0, 1.05);
  atticShape.closePath();
  const atticSkyMesh = new THREE.Mesh(
    new THREE.ShapeGeometry(atticShape),
    new THREE.MeshStandardMaterial({ map: skyCloudTex, roughness: 0.85 })
  );
  atticSkyMesh.position.set(0, 0, 0.16);
  backdropGroup.add(atticSkyMesh);

  // Alternating dusty-blue & cream scalloped valance tabs across upper-center wall (Image 1!)
  for (let i = 0; i < 9; i++) {
    const vx = -1.18 + i * 0.22;
    const tabMat = i % 2 === 0 ? creamCurtainMat : dustyBlueMat;
    const tab = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.46, 0.06), tabMat);
    tab.position.set(vx, 1.98, 0.12);
    const tabRound = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 12), tabMat);
    tabRound.rotation.x = Math.PI / 2;
    tabRound.position.set(vx, 1.75, 0.12);
    backdropGroup.add(tab, tabRound);
  }
  const valanceTrim = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.065, 0.09), burgundyVelvet);
  valanceTrim.position.set(-0.3, 2.21, 0.14);
  backdropGroup.add(valanceTrim);

  // Sweeping diagonal burgundy/dusty-blue/cream draped swags & twin crimson velvet bows (Image 1!)
  [
    { y: 2.38, mat: burgundyVelvet, z: 0.18 },
    { y: 2.26, mat: dustyBlueMat, z: 0.2 },
    { y: 2.15, mat: creamCurtainMat, z: 0.21 }
  ].forEach((sw) => {
    const swagCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.95, sw.y - 1.08, sw.z),
      new THREE.Vector3(-1.25, sw.y - 0.35, sw.z + 0.04),
      new THREE.Vector3(-0.35, sw.y - 0.02, sw.z + 0.03),
      new THREE.Vector3(0.68, sw.y + 0.12, sw.z)
    ]);
    backdropGroup.add(new THREE.Mesh(new THREE.TubeGeometry(swagCurve, 22, 0.072, 8, false), sw.mat));
  });
  [
    [-1.78, 1.32],
    [-0.92, 2.16]
  ].forEach(([bx, by]) => {
    const swagBow = new THREE.Mesh(new THREE.SphereGeometry(0.105, 10, 8), burgundyVelvet);
    swagBow.scale.set(1.4, 0.85, 0.6);
    swagBow.position.set(bx, by, 0.26);
    backdropGroup.add(swagBow);
  });

  // 6 GLOWING 3D Cream Origami Star LAMPS mounted on the blue curtain (REAL WARM LIGHT SOURCES!)
  const starLampLights = [];
  const makeStarLamp = (ptsCount, rOuter) => {
    const sh = new THREE.Shape();
    for (let i = 0; i < ptsCount * 2; i++) {
      const r = i % 2 === 0 ? rOuter : rOuter * 0.28;
      const a = (i / (ptsCount * 2)) * Math.PI * 2 + Math.PI / 2;
      if (i === 0) sh.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else sh.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { depth: 0.035, bevelEnabled: true, bevelThickness: 0.045, bevelSize: 0.015 });
    g.center();
    return new THREE.Mesh(g, glowingStarLampMat);
  };
  [
    [-0.98, 1.52, 4, 0.2],
    [-1.08, 1.14, 6, 0.17],
    [-0.36, 1.44, 6, 0.24],
    [-0.68, 0.96, 4, 0.22],
    [0.14, 1.48, 4, 0.2],
    [0.08, 1.02, 6, 0.18]
  ].forEach(([sx, sy, cnt, rad], idx) => {
    const st = makeStarLamp(cnt, rad);
    st.position.set(sx, sy, 0.16);
    backdropGroup.add(st);

    if (haloTexture) {
      const starHalo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTexture,
          color: 0xffe49c,
          transparent: true,
          opacity: 0.72,
          depthWrite: false
        })
      );
      starHalo.scale.set(rad * 4.6, rad * 4.6, 1);
      starHalo.position.set(sx, sy, 0.2);
      backdropGroup.add(starHalo);
    }

    // Two warm PointLights emitted from the star lamps illuminating the cloud sofa & room!
    if (idx === 2 || idx === 3) {
      const pt = new THREE.PointLight(0xffdf94, 3.0, 7.2, 1.4);
      pt.position.set(sx, sy, 0.45);
      backdropGroup.add(pt);
      starLampLights.push({ light: pt, phase: idx * 1.7 });
    }
  });
  grandRoom.add(backdropGroup);

  // 2. Plush Powder-Blue Velvet Cloud Sofa + Large Cream Crescent Moon Pillow (Image 1!)
  const sofa = new THREE.Group();
  sofa.position.set(-0.55, 0.34, -0.35);
  sofa.rotation.y = 0.14;

  // Round fluffy cream rug beneath the cloud sofa (Image 1!)
  const roundRug = new THREE.Mesh(
    new THREE.CylinderGeometry(1.18, 1.2, 0.03, 28),
    new THREE.MeshStandardMaterial({ color: 0xf7f3ea, roughness: 0.98 })
  );
  roundRug.position.set(0, 0.015, 0.12);
  sofa.add(roundRug);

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

  // Large Plush Cream Crescent Moon Throw Pillow nestled in the center of the Cloud Sofa (Image 1!)
  const moonShape = new THREE.Shape();
  moonShape.absarc(0, 0, 0.36, 0.42 * Math.PI, 1.85 * Math.PI, false);
  moonShape.absarc(0.14, 0.1, 0.28, 1.82 * Math.PI, 0.48 * Math.PI, true);
  moonShape.closePath();
  const moonGeo = new THREE.ExtrudeGeometry(moonShape, {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.075,
    bevelSize: 0.055,
    bevelSegments: 4
  });
  moonGeo.center();
  const moonPillow = new THREE.Mesh(moonGeo, moonPillowMat);
  moonPillow.position.set(-0.08, 0.58, 0.04);
  moonPillow.rotation.set(-0.18, 0.12, -0.18);
  moonPillow.castShadow = true;
  sofa.add(moonPillow);

  tagInteractive(sofa, {
    type: 'cabinFeature',
    label: '☁️ 浅蓝云朵绒布沙发与奶油弯月抱枕（背景星星灯正洒下温柔暖光～）'
  });
  grandRoom.add(sofa);

  // 4. Cozy Stone Fireplace tucked cleanly on the left hearth wall (keeps crackling fire & knitted stockings!)
  const fireplace = new THREE.Group();
  fireplace.position.set(-2.22, 0.32, 0.15);
  fireplace.rotation.y = Math.PI / 2;

  const fpBody = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.2, 0.45), stoneMat);
  fpBody.position.y = 0.6;
  const fpMantel = new THREE.Mesh(
    new THREE.BoxGeometry(1.32, 0.12, 0.56),
    new THREE.MeshStandardMaterial({ color: 0x5c341b, roughness: 0.65 })
  );
  fpMantel.position.y = 1.24;
  const hearthHole = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.65, 0.28),
    new THREE.MeshStandardMaterial({ color: 0x1a110e, roughness: 0.95 })
  );
  hearthHole.position.set(0, 0.35, 0.15);
  fireplace.add(fpBody, fpMantel, hearthHole);

  const flames = [];
  [
    { x: -0.12, h: 0.3, c: 0xff6a1a },
    { x: 0, h: 0.42, c: 0xffb32c },
    { x: 0.12, h: 0.28, c: 0xff7b22 }
  ].forEach((f, idx) => {
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.095, f.h, 8),
      new THREE.MeshStandardMaterial({
        color: f.c,
        emissive: f.c,
        emissiveIntensity: 2.2,
        transparent: true,
        opacity: 0.92
      })
    );
    flame.position.set(f.x, 0.26, 0.18);
    fireplace.add(flame);
    flames.push({ mesh: flame, baseScaleY: 1, phase: idx * 1.9 });
  });
  const fireLight = new THREE.PointLight(0xff8e36, 3.6, 7.5, 1.5);
  fireLight.position.set(0, 0.55, 0.42);
  fireplace.add(fireLight);

  // Knitted stockings hanging on the fireplace mantel
  const knitRed = new THREE.MeshStandardMaterial({ map: createKnittedTexture('#8a1c28', '#f5ebd8'), roughness: 0.85 });
  const knitBlue = new THREE.MeshStandardMaterial({ map: createKnittedTexture('#5f87a6', '#f5ebd8'), roughness: 0.85 });
  [-0.36, 0, 0.36].forEach((sx, idx) => {
    const sk = new THREE.Group();
    sk.position.set(sx, 1.22, 0.28);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.045, 0.18, 10), idx % 2 === 0 ? knitRed : knitBlue);
    leg.position.y = -0.11;
    const foot = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.06, 6, 8), idx % 2 === 0 ? knitRed : knitBlue);
    foot.rotation.z = Math.PI / 2;
    foot.position.set(0.035, -0.2, 0);
    sk.add(leg, foot);
    fireplace.add(sk);
  });

  tagInteractive(fireplace, {
    type: 'cabinFeature',
    label: '🔥 温暖的壁炉（炉火劈啪燃烧，挂着针织圣诞袜）'
  });
  grandRoom.add(fireplace);

  // 5. Image-1 Hero Indoor Christmas Tree + Burgundy/Blue/Cream Gift Stacks & Mini Nutcracker!
  const cabinTreeLights = [];
  const cabinTree = createFairyPineTree({
    height: 2.15,
    radius: 0.82,
    layers: 5,
    decorated: true,
    lightsBucket: cabinTreeLights,
    haloTexture
  });
  cabinTree.position.set(1.42, 0.32, -0.45);

  tagInteractive(cabinTree, {
    type: 'cabinTree',
    label: '🎄 小屋圣诞树（点击进入：圣诞树 2.0 照片与手势感应小世界！）'
  });
  grandRoom.add(cabinTree);

  // Stacked Burgundy, Dusty-Blue & Cream Ribbon-Tied Gift Boxes under the Cabin Tree (Image 1!)
  [
    [0.52, 0.48, 0.25, 0.32, 0.28, 0.32, 0x7d1422, 0xe8dec9],
    [0.86, 0.44, 0.48, 0.26, 0.22, 0.26, 0x6f94b0, 0xf5ebd8],
    [1.22, 0.49, 0.35, 0.36, 0.3, 0.28, 0x5c1824, 0x9ab8cf],
    [0.64, 0.68, 0.25, 0.22, 0.2, 0.22, 0xe8dec9, 0x7d1422],
    [1.56, 0.45, 0.12, 0.28, 0.24, 0.28, 0x8f2230, 0xfff5e4]
  ].forEach(([gx, gy, gz, w, h, d, bCol, rCol]) => {
    const gBox = new THREE.Group();
    gBox.position.set(gx, gy, gz);
    gBox.rotation.y = gx * 0.6;
    const bMat = new THREE.MeshStandardMaterial({ color: bCol, roughness: 0.55 });
    const rMat = new THREE.MeshStandardMaterial({ color: rCol, roughness: 0.35 });
    gBox.add(
      new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bMat),
      new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, h + 0.02, 0.05), rMat),
      new THREE.Mesh(new THREE.BoxGeometry(0.05, h + 0.02, d + 0.02), rMat)
    );
    grandRoom.add(gBox);
  });

  // Mini Nutcracker standing beside the gifts (Image 1!)
  const miniNc = new THREE.Group();
  miniNc.position.set(0.45, 0.34, 0.55);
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
          indoorSanta.position.set(-2.12, 0.36, 0.15);
          indoorSanta.rotation.set(0, Math.PI / 2, -0.85);
        }
      } else if (santaAnim.phase === 'fireplaceCrawl') {
        const t = Math.min(1, santaAnim.timer / 1.75);
        const ease = 1 - Math.pow(1 - t, 3);
        indoorSanta.position.set(
          -2.12 + ease * 0.82,
          0.36 + Math.sin(t * Math.PI * 3) * 0.05 * (1 - t),
          0.15 + ease * 0.28
        );
        indoorSanta.rotation.set(0, Math.PI / 2 - ease * 0.75, -0.85 * (1 - ease));
        indoorSanta.userData.armL.rotation.x = Math.sin(elapsed * 12) * 0.6 * (1 - ease);
        indoorSanta.userData.armR.rotation.x = -Math.sin(elapsed * 12) * 0.6 * (1 - ease);
        if (t >= 1) {
          santaAnim.phase = 'cheerInside';
          santaAnim.timer = 0;
        }
      } else if (santaAnim.phase === 'cheerInside') {
        indoorSanta.position.set(-1.3, 0.34 + Math.abs(Math.sin(elapsed * 3.8)) * 0.05, 0.43);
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

      // Twinkling lights on Cabin Tree + gentle warm breathing glow from the 6 Star Lamps!
      for (const l of cabinTreeLights) {
        l.mat.emissiveIntensity = 0.9 + Math.sin(elapsed * 3.0 + l.phase) * 0.7;
      }
      for (const sl of starLampLights) {
        sl.light.intensity = 3.6 + Math.sin(elapsed * 2.1 + sl.phase) * 0.4;
      }
    }

    // Only update 18,000-particle 圣诞树2.0 Photo World when actually inside it!
    if (photoWorld.visible) {
      particleWorld.update(dt, elapsed);
    }
  }

  return {
    cabinGroup,
    cabinWorld,
    photoWorld,
    particleWorld,
    setInsideCabin,
    openExteriorDoor,
    triggerSantaChimneyEntry,
    rebuildPhotoFrames: particleWorld.rebuildPhotoFrames,
    getPhotos: particleWorld.getPhotos,
    update
  };
}
