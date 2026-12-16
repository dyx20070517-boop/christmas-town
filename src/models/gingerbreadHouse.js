import * as THREE from 'three';
import {
  createCandyStripeTexture,
  createGingerbreadTexture,
  createLatticeIcingRoofTexture
} from '../textures.js';
import { createGingerbreadPerson, mergeStaticMeshes, tagEditable, tagInteractive } from './helpers.js';

/**
 * Rebuilt Gingerbread House faithfully matching Image 1:
 * - Deep cocoa gingerbread walls with piped white royal-icing heart & S-scrollwork gable
 * - Diamond royal-icing lattice roof with crimson sugar-pearl berries & peppermint ridge
 * - Creamy white frosted door with black candy knob & crimson side panels
 * - Snow-tipped curved candy canes & gingerbread stepping-stone path
 * - 8 lively Image-3 style gingerbread buddies with distinct expressions:
 *   indoor gatherers, window peeker, roof climber, door helper, and a bigger "Hello!" greeter!
 */
export function createGingerbreadHouse(haloTexture) {
  const group = new THREE.Group();
  tagEditable(group, '🍪 姜饼屋');
  // Moved to the right-side plaza, angled gracefully left toward the central Christmas Tree!
  group.position.set(6.2, 0, 0.9);
  group.rotation.y = -0.58;

  const cookieTex = createGingerbreadTexture();
  const roofLatticeTex = createLatticeIcingRoofTexture();
  const candyTex = createCandyStripeTexture('#c81f2b', '#fffaf2');

  const darkCookieMat = new THREE.MeshStandardMaterial({
    map: cookieTex,
    color: 0x7c4422, // Deep rich cocoa gingerbread (Image 1!)
    roughness: 0.78,
    metalness: 0.02
  });
  const warmBuddyCookieMat = new THREE.MeshStandardMaterial({
    map: cookieTex,
    color: 0xd08a4b, // Warm golden cookie for Image-3 gingerbread buddies
    roughness: 0.74
  });
  const icingMat = new THREE.MeshStandardMaterial({
    color: 0xfffaf2,
    roughness: 0.3
  });
  const crimsonMat = new THREE.MeshStandardMaterial({
    color: 0x9e1b24,
    roughness: 0.45
  });
  const candyMat = new THREE.MeshStandardMaterial({
    map: candyTex,
    roughness: 0.25
  });
  const roofMat = new THREE.MeshStandardMaterial({
    map: roofLatticeTex,
    roughness: 0.52
  });
  const warmGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffd584,
    emissive: 0xffa73b,
    emissiveIntensity: 0.55,
    transparent: true,
    opacity: 0.42,
    roughness: 0.14
  });

  // Fluffy snow base mound & dark gingerbread stepping-stone path (Image 1!)
  const baseSnow = new THREE.Mesh(
    new THREE.CylinderGeometry(3.75, 4.05, 0.26, 30),
    icingMat
  );
  baseSnow.position.y = 0.13;
  baseSnow.receiveShadow = true;
  group.add(baseSnow);

  // Dark cocoa stepping stones dusted with snow leading from the white door
  [
    [0, 1.9],
    [-0.18, 2.38],
    [0.2, 2.75],
    [-0.08, 3.22],
    [0.14, 3.65]
  ].forEach(([sx, sz], idx) => {
    const stone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.27, 0.07, 7),
      darkCookieMat
    );
    stone.scale.set(1.15, 1, 0.85);
    stone.position.set(sx, 0.27, sz);
    stone.rotation.y = idx * 0.7;
    group.add(stone);
  });

  const floor = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.16, 3.3), darkCookieMat);
  floor.position.y = 0.26;
  floor.receiveShadow = true;
  group.add(floor);

  // Warm interior hearth glow
  const interiorLight = new THREE.PointLight(0xffbe64, 4.8, 10, 1.5);
  interiorLight.position.set(0, 1.85, 0.1);
  group.add(interiorLight);

  // Walls (deep cocoa gingerbread)
  const wallH = 2.08;
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(3.6, wallH, 0.22), darkCookieMat);
  backWall.position.set(0, 0.32 + wallH / 2, -1.45);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  group.add(backWall);

  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, wallH, 3.0), darkCookieMat);
  leftWall.position.set(-1.7, 0.32 + wallH / 2, 0);
  leftWall.castShadow = true;
  leftWall.receiveShadow = true;
  group.add(leftWall);

  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, wallH, 3.0), darkCookieMat);
  rightWall.position.set(1.7, 0.32 + wallH / 2, 0);
  rightWall.castShadow = true;
  rightWall.receiveShadow = true;
  group.add(rightWall);

  // Front wall around central doorway
  const frontLeft = new THREE.Mesh(new THREE.BoxGeometry(1.3, wallH, 0.22), darkCookieMat);
  frontLeft.position.set(-1.15, 0.32 + wallH / 2, 1.45);
  frontLeft.castShadow = true;
  group.add(frontLeft);

  const frontRight = new THREE.Mesh(new THREE.BoxGeometry(1.3, wallH, 0.22), darkCookieMat);
  frontRight.position.set(1.15, 0.32 + wallH / 2, 1.45);
  frontRight.castShadow = true;
  group.add(frontRight);

  const frontTop = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.65, 0.22), darkCookieMat);
  frontTop.position.set(0, 0.32 + 1.43 + 0.325, 1.45);
  frontTop.castShadow = true;
  group.add(frontTop);

  // Front & back gable triangles
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-1.8, 0);
  gableShape.lineTo(0, 1.48);
  gableShape.lineTo(1.8, 0);
  gableShape.closePath();
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 0.22, bevelEnabled: false });

  const frontGable = new THREE.Mesh(gableGeo, darkCookieMat);
  frontGable.position.set(0, 2.4, 1.34);
  frontGable.castShadow = true;
  group.add(frontGable);

  const backGable = new THREE.Mesh(gableGeo, darkCookieMat);
  backGable.position.set(0, 2.4, -1.56);
  backGable.castShadow = true;
  group.add(backGable);

  // =========================================================================
  // IMAGE-1 ROYAL-ICING PIPING: Heart Medallion, S-Scrolls, Beaded Columns & Red Shutters
  // =========================================================================
  // Piped white icing heart right in the center of the front gable!
  const heartCurveL = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 2.86, 1.6),
    new THREE.Vector3(-0.24, 3.06, 1.6),
    new THREE.Vector3(-0.22, 3.3, 1.6),
    new THREE.Vector3(0, 3.22, 1.6)
  ]);
  const heartCurveR = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 2.86, 1.6),
    new THREE.Vector3(0.24, 3.06, 1.6),
    new THREE.Vector3(0.22, 3.3, 1.6),
    new THREE.Vector3(0, 3.22, 1.6)
  ]);
  group.add(
    new THREE.Mesh(new THREE.TubeGeometry(heartCurveL, 16, 0.042, 8, false), icingMat),
    new THREE.Mesh(new THREE.TubeGeometry(heartCurveR, 16, 0.042, 8, false), icingMat)
  );

  // Symmetrical royal-icing S-scrolls flanking the heart!
  [-1, 1].forEach((side) => {
    const sCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.34, 3.16, 1.6),
      new THREE.Vector3(side * 0.54, 3.08, 1.6),
      new THREE.Vector3(side * 0.42, 2.86, 1.6),
      new THREE.Vector3(side * 0.62, 2.72, 1.6)
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(sCurve, 16, 0.036, 8, false), icingMat));

    // Scroll above the door
    const doorScroll = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.08, 2.02, 1.6),
      new THREE.Vector3(side * 0.28, 2.16, 1.6),
      new THREE.Vector3(side * 0.48, 2.04, 1.6)
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(doorScroll, 12, 0.034, 8, false), icingMat));
  });

  // Beaded royal-icing horizontal & gable border pearl dots
  for (let i = 0; i <= 14; i++) {
    const x = -1.68 + (i / 14) * 3.36;
    const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), icingMat);
    pearl.position.set(x, 2.38, 1.59);
    group.add(pearl);
  }
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 9; i++) {
      const t = i / 8;
      const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), icingMat);
      pearl.position.set(side * (0.12 + t * 1.55), 3.74 - t * 1.32, 1.59);
      group.add(pearl);
    }
  });

  // Crimson shuttered vertical panels + beaded icing vertical pillars on front facade (Image 1!)
  [-1.18, 1.18].forEach((wx) => {
    const redPanel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.48, 0.06), crimsonMat);
    redPanel.position.set(wx, 1.24, 1.57);
    group.add(redPanel);

    // Warm glowing peek window inset so we can see buddies inside!
    const peekGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.56), warmGlassMat);
    peekGlass.position.set(wx, 1.42, 1.605);
    const mV = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.58, 0.03), icingMat);
    mV.position.set(wx, 1.42, 1.615);
    const mH = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.035, 0.03), icingMat);
    mH.position.set(wx, 1.42, 1.615);
    group.add(peekGlass, mV, mH);

    // Beaded vertical icing columns flanking each crimson panel
    [-0.32, 0.32].forEach((dx) => {
      for (let k = 0; k < 10; k++) {
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), icingMat);
        dot.position.set(wx + dx, 0.5 + k * 0.175, 1.59);
        group.add(dot);
      }
    });
  });

  // Side windows with crimson shutters & white 4-pane royal icing frames (Image 1!)
  [-1.82, 1.82].forEach((sx) => {
    const sRed = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.92, 1.28), crimsonMat);
    sRed.position.set(sx, 1.36, 0);
    const sGlass = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.86), warmGlassMat);
    sGlass.position.set(sx + Math.sign(sx) * 0.01, 1.36, 0);
    const sFrameH = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, 0.92), icingMat);
    sFrameH.position.set(sx + Math.sign(sx) * 0.02, 1.36, 0);
    const sFrameV = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.76, 0.05), icingMat);
    sFrameV.position.set(sx + Math.sign(sx) * 0.02, 1.36, 0);
    group.add(sRed, sGlass, sFrameH, sFrameV);
  });

  // =========================================================================
  // IMAGE-1 DIAMOND LATTICE ROOF + CRIMSON BERRIES + PEPPERMINT RIDGE
  // =========================================================================
  const roofWidth = 2.48;
  const roofLength = 3.85;
  [-1, 1].forEach((side) => {
    const slope = new THREE.Group();
    const panel = new THREE.Mesh(new THREE.BoxGeometry(roofWidth, 0.18, roofLength), roofMat);
    panel.castShadow = true;
    panel.receiveShadow = true;
    slope.add(panel);

    // Thick billowing scalloped white icing eaves along outer edge & gable edges!
    for (let i = 0; i < 11; i++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), icingMat);
      puff.position.set(side * (roofWidth / 2 - 0.04), 0.06, -1.78 + i * 0.355);
      slope.add(puff);
    }
    for (let i = 0; i < 8; i++) {
      const puffF = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 10), icingMat);
      puffF.position.set(side * (-roofWidth / 2 + 0.16 + i * 0.31), 0.11, roofLength / 2 - 0.02);
      slope.add(puffF);
    }

    slope.position.set(side * 1.0, 3.12, 0);
    slope.rotation.z = -side * 0.66;
    group.add(slope);
  });

  // Red-and-white peppermint candy ridge along the top peak (Image 1!)
  const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, roofLength + 0.1, 14), candyMat);
  ridge.rotation.x = Math.PI / 2;
  ridge.position.set(0, 3.96, 0);
  group.add(ridge);
  for (let i = 0; i < 10; i++) {
    const kiss = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), icingMat);
    kiss.position.set(0, 4.12, -1.7 + i * 0.38);
    group.add(kiss);
  }

  // Two large snow-tipped curved Candy Canes planted in front snow mounds (Image 1!)
  [
    [-1.45, 2.25, 0.22],
    [1.08, 2.38, -0.18]
  ].forEach(([cx, cz, rotY]) => {
    const caneGroup = new THREE.Group();
    caneGroup.position.set(cx, 0.24, cz);
    caneGroup.rotation.y = rotY;
    const caneCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 1.15, 0),
      new THREE.Vector3(0.12, 1.48, 0),
      new THREE.Vector3(0.36, 1.46, 0),
      new THREE.Vector3(0.42, 1.18, 0)
    ]);
    const cane = new THREE.Mesh(new THREE.TubeGeometry(caneCurve, 24, 0.095, 10, false), candyMat);
    cane.castShadow = true;
    const snowCap = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), icingMat);
    snowCap.scale.set(1.3, 0.55, 0.9);
    snowCap.position.set(0.22, 1.54, 0);
    caneGroup.add(cane, snowCap);
    group.add(caneGroup);
  });

  // =========================================================================
  // CREAMY WHITE FROSTED FRONT DOOR WITH BLACK CANDY KNOB (Image 1!)
  // =========================================================================
  // SCULPTED TEXTURED DOORFRAME + DETAILED FROSTED DOOR (With Molding, Planks & Wreath!)
  // =========================================================================
  const frameWoodMat = new THREE.MeshStandardMaterial({
    map: cookieTex,
    color: 0x5c2e14,
    roughness: 0.74
  });
  const doorFrameGroup = new THREE.Group();
  // Carved left & right jambs + stepped lintel header + threshold sill
  [-0.54, 0.54].forEach((fx) => {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.48, 0.22), frameWoodMat);
    jamb.position.set(fx, 1.04, 1.54);
    jamb.castShadow = true;
    const innerBead = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.44, 8), icingMat);
    innerBead.position.set(fx - Math.sign(fx) * 0.055, 1.04, 1.63);
    doorFrameGroup.add(jamb, innerBead);

    // Cute peppermint corner rosette buttons at top corners of the doorframe
    const rosette = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.05, 12), crimsonMat);
    rosette.rotation.x = Math.PI / 2;
    rosette.position.set(fx, 1.78, 1.66);
    const rosetteDot = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), icingMat);
    rosetteDot.position.set(fx, 1.78, 1.69);
    doorFrameGroup.add(rosette, rosetteDot);
  });
  const topLintel = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.16, 0.26), frameWoodMat);
  topLintel.position.set(0, 1.79, 1.56);
  const lintelTrim = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.055, 0.28), icingMat);
  lintelTrim.position.set(0, 1.88, 1.57);
  const sill = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.08, 0.3), frameWoodMat);
  sill.position.set(0, 0.34, 1.58);
  doorFrameGroup.add(topLintel, lintelTrim, sill);
  group.add(doorFrameGroup);

  const doorPivot = new THREE.Group();
  doorPivot.position.set(-0.48, 0.34, 1.49);

  const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.38, 0.14), icingMat);
  doorPanel.position.set(0.48, 0.69, 0);
  doorPanel.castShadow = true;
  doorPivot.add(doorPanel);

  // Tactile vertical plank grooves + embossed upper & lower recessed door panels (carved texture!)
  const grooveMat = new THREE.MeshStandardMaterial({ color: 0xe6d6c2, roughness: 0.6 });
  [0.24, 0.48, 0.72].forEach((gx) => {
    const groove = new THREE.Mesh(new THREE.BoxGeometry(0.018, 1.28, 0.025), grooveMat);
    groove.position.set(gx, 0.69, 0.072);
    doorPivot.add(groove);
  });
  // Embossed upper & lower decorative inset moldings
  [0.98, 0.38].forEach((py, idx) => {
    const moldH = idx === 0 ? 0.46 : 0.42;
    const inset = new THREE.Mesh(new THREE.BoxGeometry(0.66, moldH, 0.03), grooveMat);
    inset.position.set(0.48, py, 0.072);
    const raised = new THREE.Mesh(new THREE.BoxGeometry(0.56, moldH - 0.09, 0.036), icingMat);
    raised.position.set(0.48, py, 0.078);
    doorPivot.add(inset, raised);
  });

  // Mini festive evergreen holly wreath with red berries & bow on the upper door!
  const wreathMat = new THREE.MeshStandardMaterial({ color: 0x1f6b3c, roughness: 0.78 });
  const doorWreath = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.042, 8, 16), wreathMat);
  doorWreath.position.set(0.48, 1.0, 0.11);
  const wreathBow = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.06, 0.04), crimsonMat);
  wreathBow.position.set(0.48, 0.84, 0.13);
  doorPivot.add(doorWreath, wreathBow);
  for (let b = 0; b < 5; b++) {
    const a = (b / 5) * Math.PI * 2;
    const berry = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), crimsonMat);
    berry.position.set(0.48 + Math.cos(a) * 0.16, 1.0 + Math.sin(a) * 0.16, 0.145);
    doorPivot.add(berry);
  }

  // Ornate brass keyhole plate, black candy doorknob & twin iron strap hinges!
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xf0c454, metalness: 0.8, roughness: 0.25 });
  const ironHingeMat = new THREE.MeshStandardMaterial({ color: 0x262124, metalness: 0.65, roughness: 0.4 });
  const keyPlate = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.16, 0.02), brassMat);
  keyPlate.position.set(0.18, 0.62, 0.082);
  const knob = new THREE.Mesh(
    new THREE.SphereGeometry(0.062, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0x161418, roughness: 0.28 })
  );
  knob.position.set(0.18, 0.65, 0.118);
  [0.28, 1.08].forEach((hy) => {
    const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.055, 0.025), ironHingeMat);
    hinge.position.set(0.86, hy, 0.08);
    doorPivot.add(hinge);
  });
  doorPivot.add(keyPlate, knob);

  tagInteractive(doorPivot, {
    type: 'gingerbreadDoor',
    label: '🍪 糖霜大门（双击打开：大号姜饼人出来招手喊 Hello！再双击回屋）'
  });
  group.add(doorPivot);

  // =========================================================================
  // 8 LIVELY IMAGE-3 GINGERBREAD BUDDIES WITH DISTINCT EXPRESSIONS & ROLES!
  // =========================================================================
  // Interior table with frosting bowl & cookie tray
  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.06, 16), icingMat);
  tableTop.position.set(-0.05, 0.76, -0.35);
  const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.42, 10), darkCookieMat);
  tableLeg.position.set(-0.05, 0.53, -0.35);
  const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8, 0, Math.PI * 2, Math.PI * 0.4, Math.PI * 0.6), crimsonMat);
  bowl.position.set(-0.05, 0.85, -0.35);
  group.add(tableTop, tableLeg, bowl);

  // 1-3: Indoor table buddies gathered around baking/chatting (different expressions!)
  const indoorParty = [
    { expr: 'giggle', pos: [-0.62, 0.34, -0.45], rot: 1.1 },
    { expr: 'surprised', pos: [0.52, 0.34, -0.48], rot: -1.1 },
    { expr: 'happy', pos: [-0.08, 0.34, -0.92], rot: 0.1 }
  ].map((spec, idx) => {
    const b = createGingerbreadPerson({
      scale: 0.64,
      cookieMat: warmBuddyCookieMat,
      icingMat,
      expression: spec.expr
    });
    b.position.set(...spec.pos);
    b.rotation.y = spec.rot;
    group.add(b);
    return { mesh: b, baseY: spec.pos[1], phase: idx * 1.4 };
  });

  // 4: Window Peeker looking curiously out of the right window at the snowy world!
  const windowPeeker = createGingerbreadPerson({
    scale: 0.68,
    cookieMat: warmBuddyCookieMat,
    icingMat,
    expression: 'curious'
  });
  windowPeeker.position.set(1.42, 0.68, 0.05);
  windowPeeker.rotation.y = Math.PI / 2;
  tagInteractive(windowPeeker, {
    type: 'decorToast',
    message: '🍪 窗边小姜饼人正扒着窗户好奇地张望外面的雪景呢！'
  });
  group.add(windowPeeker);

  // 5: Playful Roof Climber sitting/waving up on the lattice roof!
  const roofClimber = createGingerbreadPerson({
    scale: 0.72,
    cookieMat: warmBuddyCookieMat,
    icingMat,
    expression: 'wink'
  });
  roofClimber.position.set(0.82, 3.64, 0.65);
  roofClimber.rotation.set(0.12, 0.32, -0.18);
  tagInteractive(roofClimber, {
    type: 'decorToast',
    message: '🍪 调皮的小姜饼人爬到糖霜屋顶上啦：“哇，从这里看整个圣诞小镇好漂亮！”'
  });
  group.add(roofClimber);

  // 6: Door Helper standing right inside by the doorway holding the door for friends!
  const doorHelper = createGingerbreadPerson({
    scale: 0.68,
    cookieMat: warmBuddyCookieMat,
    icingMat,
    expression: 'happy'
  });
  doorHelper.position.set(-0.62, 0.34, 1.05);
  doorHelper.rotation.y = 0.75;
  group.add(doorHelper);

  // 7-9: Slightly BIGGER Hero Greeter ("Hello!") + 2 Little Friends who walk out and line up!
  const bigGreeter = createGingerbreadPerson({
    scale: 1.04, // Bigger hero gingerbread man!
    cookieMat: warmBuddyCookieMat,
    icingMat,
    expression: 'grin' // Exact Image-3 signature grin!
  });
  const sideFriendL = createGingerbreadPerson({
    scale: 0.74,
    cookieMat: warmBuddyCookieMat,
    icingMat,
    expression: 'giggle'
  });
  const sideFriendR = createGingerbreadPerson({
    scale: 0.74,
    cookieMat: warmBuddyCookieMat,
    icingMat,
    expression: 'wink'
  });

  const trio = [
    {
      mesh: sideFriendL,
      insidePos: new THREE.Vector3(-0.98, 0.34, 0.52),
      insideRot: 0.25,
      outsidePos: new THREE.Vector3(-1.02, 0.26, 2.92),
      delay: 0.14
    },
    {
      mesh: bigGreeter,
      insidePos: new THREE.Vector3(0, 0.34, 0.15),
      insideRot: 0,
      outsidePos: new THREE.Vector3(0, 0.26, 3.05),
      delay: 0.0
    },
    {
      mesh: sideFriendR,
      insidePos: new THREE.Vector3(0.98, 0.34, 0.52),
      insideRot: -0.25,
      outsidePos: new THREE.Vector3(1.02, 0.26, 2.92),
      delay: 0.22
    }
  ];

  trio.forEach((b) => {
    b.mesh.position.copy(b.insidePos);
    b.mesh.rotation.y = b.insideRot;
    tagInteractive(b.mesh, {
      type: 'gingerbreadGreeter',
      label: '🍪 大号姜饼人与小伙伴（点击挥手喊 Hello！双击大门可全部回屋）'
    });
    group.add(b.mesh);
  });

  // Subtle porch halo light
  if (haloTexture) {
    const porchLight = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTexture,
        color: 0xffd280,
        transparent: true,
        opacity: 0.55,
        depthWrite: false
      })
    );
    porchLight.scale.set(1.6, 1.6, 1);
    porchLight.position.set(0, 2.1, 1.78);
    group.add(porchLight);
  }

  // =========================================================================
  // IMAGE-4 VINTAGE SAGE-MINT "MERRY CHRISTMAS" PEDESTAL MAILBOX IN FRONT OF GINGERBREAD HOUSE!
  // =========================================================================
  const mailboxGroup = new THREE.Group();
  {
    const mb = mailboxGroup;
    mb.position.set(-1.58, 0.06, 2.55);
    mb.rotation.y = 0.25;

    const sageMintMat = new THREE.MeshStandardMaterial({ color: 0xa6c2b7, roughness: 0.46, metalness: 0.18 });
    const sageDarkMat = new THREE.MeshStandardMaterial({ color: 0x7b9b8e, roughness: 0.5, metalness: 0.22 });

    // Procedural front plate matching Image 4: sage-mint arched face, gold flourish, dark slot, crimson "Merry Christmas" & snowflakes!
    const mc = document.createElement('canvas');
    mc.width = 256;
    mc.height = 256;
    const mctx = mc.getContext('2d');
    mctx.fillStyle = '#b4cdc2';
    mctx.fillRect(0, 0, 256, 256);

    // Subtle vintage distressed border
    mctx.strokeStyle = '#6f8f82';
    mctx.lineWidth = 8;
    mctx.strokeRect(6, 6, 244, 244);

    // Golden scroll flourish above mail slot
    mctx.strokeStyle = '#c99742';
    mctx.lineWidth = 5;
    mctx.beginPath();
    mctx.moveTo(46, 54);
    mctx.bezierCurveTo(75, 70, 118, 22, 128, 48);
    mctx.bezierCurveTo(138, 22, 181, 70, 210, 54);
    mctx.stroke();

    // Dark recessed mail slot
    mctx.fillStyle = '#121514';
    mctx.fillRect(46, 74, 164, 28);

    // Crisp crimson script "Merry Christmas"
    mctx.fillStyle = '#9e1c24';
    mctx.textAlign = 'center';
    mctx.textBaseline = 'middle';
    mctx.font = 'italic bold 44px Georgia, "Times New Roman", serif';
    mctx.fillText('Merry', 128, 148);
    mctx.font = 'italic bold 40px Georgia, "Times New Roman", serif';
    mctx.fillText('Christmas', 128, 198);

    // Delicate white snowflakes & gold 4-point stars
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
    mctx.fillStyle = '#d4a24c';
    [
      [48, 124], [218, 174], [32, 222], [224, 230]
    ].forEach(([sx, sy]) => {
      mctx.beginPath();
      mctx.arc(sx, sy, 3.8, 0, Math.PI * 2);
      mctx.fill();
    });

    const mailboxFaceTex = new THREE.CanvasTexture(mc);
    mailboxFaceTex.colorSpace = THREE.SRGBColorSpace;
    const mailboxFaceMat = new THREE.MeshStandardMaterial({ map: mailboxFaceTex, roughness: 0.42, metalness: 0.12 });

    // Turned vintage pedestal base & slender fluted column (Image 4!)
    const base1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.07, 20), sageMintMat);
    base1.position.y = 0.035;
    const base2 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.06, 18), sageDarkMat);
    base2.position.y = 0.095;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.062, 0.86, 14), sageMintMat);
    stem.position.y = 0.55;
    stem.castShadow = true;
    // Decorative turned collar rings along the post
    [0.2, 0.3, 0.88].forEach((ry) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.022, 8, 16), sageDarkMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = ry;
      mb.add(ring);
    });

    // Arched vintage mailbox head (extruded arched silhouette!)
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
    const headMesh = new THREE.Mesh(headGeo, sageMintMat);
    headMesh.position.y = 0.96;
    headMesh.castShadow = true;

    // Front decorated "Merry Christmas" face plate
    const frontPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.44), mailboxFaceMat);
    frontPlate.position.set(0, 1.22, 0.145);

    // Invisible generous hit cylinder so long-pressing the mailbox works effortlessly
    const mailboxHitMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 1.65, 10),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    mailboxHitMesh.position.y = 0.82;

    mb.add(base1, base2, stem, headMesh, frontPlate, mailboxHitMesh);
    tagInteractive(mb, {
      type: 'christmasMailbox',
      label: '📮 圣诞邮筒（长按打开 3D 圣诞明信片）',
      message: '📮 姜饼屋前的薄荷绿圣诞邮筒：长按邮筒打开 3D 圣诞明信片工坊（挑卡、翻开、写信、贴纸与火漆封装）！'
    });
    group.add(mb);
  }

  // Animation state
  const state = {
    doorOpen: false,
    doorAngle: 0,
    greeterProgress: 0,
    waveTimer: 0,
    greetingCount: 0
  };

  function toggleDoorAndGreet(onGreetCallback) {
    state.doorOpen = !state.doorOpen;
    if (state.doorOpen) {
      state.waveTimer = 6.0;
      state.greetingCount += 1;
      if (onGreetCallback) onGreetCallback(true, state.greetingCount);
    } else {
      state.waveTimer = 0;
      if (onGreetCallback) onGreetCallback(false, state.greetingCount);
    }
  }

  function waveNow(onGreetCallback) {
    if (!state.doorOpen) {
      toggleDoorAndGreet(onGreetCallback);
      return;
    }
    state.waveTimer = 4.5;
    state.greetingCount += 1;
    if (onGreetCallback) onGreetCallback(true, state.greetingCount);
  }

  const doorThreshold = new THREE.Vector3(0, 0.34, 1.15);
  const porchStep = new THREE.Vector3(0, 0.28, 2.2);

  // Batch static gingerbread walls, lattice roof, candy canes, icing; preserve mailbox & animated figures
  mergeStaticMeshes(group, [
    mailboxGroup,
    doorPivot,
    windowPeeker,
    roofClimber,
    doorHelper,
    ...indoorParty.map((p) => p.mesh),
    ...trio.map((b) => b.mesh)
  ]);

  function update(dt, elapsed) {
    // Indoor baking party buddies bouncing & chatting
    for (const p of indoorParty) {
      p.mesh.position.y = p.baseY + Math.abs(Math.sin(elapsed * 3.4 + p.phase)) * 0.08;
      p.mesh.userData.rightArm.rotation.z = 0.6 + Math.sin(elapsed * 5 + p.phase) * 0.45;
      p.mesh.userData.leftArm.rotation.z = -0.5 - Math.cos(elapsed * 4 + p.phase) * 0.3;
    }

    // Window peeker looking side-to-side outside
    windowPeeker.rotation.y = Math.PI / 2 + Math.sin(elapsed * 1.8) * 0.25;
    windowPeeker.userData.leftArm.rotation.z = -1.1;
    windowPeeker.userData.rightArm.rotation.z = 1.1;

    // Roof climber waving cheerfully outward (never touching head!)
    roofClimber.userData.rightArm.rotation.z = 0.85 + Math.sin(elapsed * 6.0) * 0.28;
    roofClimber.userData.leftArm.rotation.z = -0.35 + Math.sin(elapsed * 3) * 0.12;
    roofClimber.position.y = 3.64 + Math.abs(Math.sin(elapsed * 3.2)) * 0.05;
    roofClimber.rotation.z = -0.18 + Math.sin(elapsed * 3.2) * 0.08;

    // Door helper leaning toward the door when opening
    doorHelper.userData.rightArm.rotation.z = state.doorOpen ? 0.95 : 0.45;

    // Door swing smoothing
    const targetDoor = state.doorOpen || state.greeterProgress > 0.18 ? -1.68 : 0;
    state.doorAngle += (targetDoor - state.doorAngle) * Math.min(1, dt * 6);
    doorPivot.rotation.y = state.doorAngle;

    // Move big greeter + 2 friends smoothly out / back inside
    const targetProg = state.doorOpen ? 1 : 0;
    state.greeterProgress += (targetProg - state.greeterProgress) * Math.min(1, dt * 1.65);

    trio.forEach((b, idx) => {
      const raw = state.greeterProgress;
      const p = THREE.MathUtils.clamp((raw - b.delay * (1 - raw)) / (1 - b.delay * 0.5), 0, 1);

      if (p <= 0.04) {
        b.mesh.position.copy(b.insidePos);
        b.mesh.position.y += Math.abs(Math.sin(elapsed * 3.1 + idx * 1.2)) * 0.07;
        b.mesh.rotation.y = b.insideRot;
        b.mesh.userData.rightArm.rotation.z = 0.2 + Math.sin(elapsed * 4 + idx) * 0.3;
        b.mesh.userData.leftArm.rotation.z = -0.2;
      } else if (p < 0.35) {
        const k = (p - 0.04) / 0.31;
        b.mesh.position.lerpVectors(b.insidePos, doorThreshold, k);
        b.mesh.position.y += Math.abs(Math.sin(k * Math.PI * 2)) * 0.06;
        b.mesh.rotation.y = THREE.MathUtils.lerp(b.insideRot, 0, k);
      } else if (p < 0.65) {
        const k = (p - 0.35) / 0.3;
        b.mesh.position.lerpVectors(doorThreshold, porchStep, k);
        b.mesh.position.y += Math.abs(Math.sin(k * Math.PI * 2)) * 0.07;
        b.mesh.rotation.y = 0;
      } else {
        const k = (p - 0.65) / 0.35;
        b.mesh.position.lerpVectors(porchStep, b.outsidePos, k);
        b.mesh.position.y += Math.abs(Math.sin(k * Math.PI * 2)) * 0.06;
        b.mesh.rotation.y = 0;
      }

      if (state.doorOpen && p > 0.86) {
        // Cheerful outward wave (strictly clear of head!) + adorable side-to-side rocking hop!
        const waveAmp = state.waveTimer > 0 ? 0.32 : 0.18;
        const waveSpeed = state.waveTimer > 0 ? 7.5 : 3.6;
        b.mesh.userData.rightArm.rotation.z = 0.82 + Math.sin(elapsed * waveSpeed + idx * 0.5) * waveAmp;
        b.mesh.userData.leftArm.rotation.z = -0.72 - Math.cos(elapsed * waveSpeed + idx * 0.5) * (waveAmp * 0.85);
        // Side-to-side joyful rocking sway synced with gentle bounce
        const swayPhase = elapsed * 4.4 + idx * 0.85;
        b.mesh.rotation.z = Math.sin(swayPhase) * 0.15;
        b.mesh.rotation.y = Math.sin(swayPhase * 0.5) * 0.12;
        b.mesh.position.y = b.outsidePos.y + Math.abs(Math.sin(swayPhase)) * 0.085;
      } else if (p > 0.04) {
        b.mesh.rotation.z = Math.sin(elapsed * 9 + idx) * 0.07;
        b.mesh.userData.rightArm.rotation.z = Math.sin(elapsed * 7 + idx) * 0.22;
        b.mesh.userData.leftArm.rotation.z = -Math.sin(elapsed * 7 + idx) * 0.22;
      } else {
        b.mesh.rotation.z = Math.sin(elapsed * 3.1 + idx * 1.2) * 0.06;
      }
    });

    if (state.waveTimer > 0) state.waveTimer = Math.max(0, state.waveTimer - dt);
  }

  return {
    group,
    doorPivot,
    greeter: bigGreeter,
    state,
    toggleDoorAndGreet,
    waveNow,
    update
  };
}
