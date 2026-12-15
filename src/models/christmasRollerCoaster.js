import * as THREE from 'three';
import { tagInteractive } from './helpers.js';

/**
 * Outer-Ring Christmas Roller Coaster (`🎢 圣诞过山车`)
 * Modeled after XiaoHongShu reference ("一句话让6.3Astra建模渲染圣诞过山车"):
 *  - Crimson-red central tubular spine + ladder crossties + crimson cylindrical columns
 *  - Gleaming chrome/silver twin steel running rails
 *  - Glowing Evergreen Garland Arch Tunnel (warm lights, red baubles & glowing champagne 5-pointed stars)
 *  - 3-car Coaster Train with crimson-maroon curved lead hood, gold trim & 3D raised gold 5-pointed star
 *  - Supports First-Person POV ride camera (`getFirstPersonCameraPose`) & speed multiplier
 */
export function createChristmasRollerCoaster(haloTexture) {
  const group = new THREE.Group();

  // Counter-clockwise closed outer-ring path cleanly framing Town Plaza, Manor & Cathedral
  const waypoints = [
    new THREE.Vector3(42, 4.8, 16),   // 0: East-South base (lift hill start)
    new THREE.Vector3(46, 14.5, -2),  // 1: Steep lift climb
    new THREE.Vector3(38, 22.5, -24), // 2: Summit crest behind Carousel
    new THREE.Vector3(16, 13.8, -44), // 3: Plunge behind Gothic Cathedral
    new THREE.Vector3(-12, 18.5, -52),// 4: High ridge behind Manor & Cathedral
    new THREE.Vector3(-44, 13.0, -47),// 5: NW turn comfortably outside Baroque Manor
    new THREE.Vector3(-50, 7.8, -24), // 6: West Garland Arch Tunnel entry
    new THREE.Vector3(-49, 6.2, 0),   // 7: West Garland Arch Tunnel middle
    new THREE.Vector3(-39, 7.4, 21),  // 8: West Garland Arch Tunnel exit
    new THREE.Vector3(-16, 11.4, 28), // 9: SW camelback overlooking Tree Plaza
    new THREE.Vector3(8, 6.0, 29),    // 10: Front plaza low swoop
    new THREE.Vector3(28, 8.0, 25)    // 11: SE helix turn back to lift base
  ];

  const curve = new THREE.CatmullRomCurve3(waypoints, true, 'catmullrom', 0.5);
  const SAMPLES = 240;
  const frames = curve.computeFrenetFrames(SAMPLES, true);

  // Build world-up-stabilized track frame (normal = sideways horizontal-ish, binormal = track up)
  const worldUp = new THREE.Vector3(0, 1, 0);
  function sampleFrame(u, outPos, outTan, outRight, outUp) {
    const cu = THREE.MathUtils.euclideanModulo(u, 1);
    curve.getPointAt(cu, outPos);
    curve.getTangentAt(cu, outTan).normalize();
    outRight.crossVectors(outTan, worldUp);
    if (outRight.lengthSq() < 1e-4) outRight.set(1, 0, 0);
    outRight.normalize();
    outUp.crossVectors(outRight, outTan).normalize();

    // Gentle speed-proportional banking on tight turns (keeps ride graceful & cinematic)
    const cuNext = THREE.MathUtils.euclideanModulo(cu + 0.008, 1);
    const nextTan = curve.getTangentAt(cuNext).normalize();
    const turnCurvature = nextTan.clone().sub(outTan).dot(outRight);
    const bankAngle = THREE.MathUtils.clamp(-turnCurvature * 2.2, -0.34, 0.34);
    if (Math.abs(bankAngle) > 0.005) {
      outRight.applyAxisAngle(outTan, bankAngle);
      outUp.applyAxisAngle(outTan, bankAngle);
    }
  }

  // Materials matching the reference video (Crimson steel spine + Polished Chrome running rails!)
  const crimsonTrackMat = new THREE.MeshStandardMaterial({
    color: 0xa61d24,
    roughness: 0.28,
    metalness: 0.58
  });
  const chromeRailMat = new THREE.MeshStandardMaterial({
    color: 0xeaf0f8,
    roughness: 0.16,
    metalness: 0.92
  });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xffd268,
    emissive: 0x6b4508,
    emissiveIntensity: 0.45,
    roughness: 0.22,
    metalness: 0.88
  });
  const maroonCarMat = new THREE.MeshStandardMaterial({
    color: 0x7e1118,
    roughness: 0.22,
    metalness: 0.45
  });

  // 1. Twin Chrome Running Rails + Crimson Central Spine
  const leftRailPts = [];
  const rightRailPts = [];
  const spinePts = [];
  const p = new THREE.Vector3();
  const t = new THREE.Vector3();
  const r = new THREE.Vector3();
  const uVec = new THREE.Vector3();
  const RAIL_HALF = 0.56;

  for (let i = 0; i < SAMPLES; i++) {
    const u = i / SAMPLES;
    sampleFrame(u, p, t, r, uVec);
    spinePts.push(p.clone().addScaledVector(uVec, -0.22));
    leftRailPts.push(p.clone().addScaledVector(r, -RAIL_HALF));
    rightRailPts.push(p.clone().addScaledVector(r, RAIL_HALF));
  }

  const spineCurve = new THREE.CatmullRomCurve3(spinePts, true);
  const leftCurve = new THREE.CatmullRomCurve3(leftRailPts, true);
  const rightCurve = new THREE.CatmullRomCurve3(rightRailPts, true);

  const spineMesh = new THREE.Mesh(new THREE.TubeGeometry(spineCurve, 220, 0.2, 8, true), crimsonTrackMat);
  const leftRailMesh = new THREE.Mesh(new THREE.TubeGeometry(leftCurve, 220, 0.085, 7, true), chromeRailMat);
  const rightRailMesh = new THREE.Mesh(new THREE.TubeGeometry(rightCurve, 220, 0.085, 7, true), chromeRailMat);
  spineMesh.castShadow = true;
  group.add(spineMesh, leftRailMesh, rightRailMesh);

  // 2. Crimson Crossties (`InstancedMesh`) connecting the rails & spine
  const TIE_COUNT = 170;
  const tieGeo = new THREE.BoxGeometry(RAIL_HALF * 2.24, 0.11, 0.14);
  const tiesInst = new THREE.InstancedMesh(tieGeo, crimsonTrackMat, TIE_COUNT);
  const dummyMat = new THREE.Matrix4();
  const rotMat = new THREE.Matrix4();
  for (let i = 0; i < TIE_COUNT; i++) {
    sampleFrame(i / TIE_COUNT, p, t, r, uVec);
    rotMat.makeBasis(r, uVec, t);
    dummyMat.copy(rotMat);
    dummyMat.setPosition(p.clone().addScaledVector(uVec, -0.09));
    tiesInst.setMatrixAt(i, dummyMat);
  }
  tiesInst.instanceMatrix.needsUpdate = true;
  group.add(tiesInst);

  // 3. Vertical Crimson Support Pillars down into the snow ground
  const SUP_COUNT = 44;
  const supGeo = new THREE.CylinderGeometry(0.18, 0.24, 1, 8);
  const supInst = new THREE.InstancedMesh(supGeo, crimsonTrackMat, SUP_COUNT);
  const footGeo = new THREE.CylinderGeometry(0.45, 0.54, 0.3, 10);
  const footInst = new THREE.InstancedMesh(footGeo, chromeRailMat, SUP_COUNT);
  const qIdentity = new THREE.Quaternion();
  const sVec = new THREE.Vector3();

  for (let i = 0; i < SUP_COUNT; i++) {
    sampleFrame(i / SUP_COUNT, p, t, r, uVec);
    const groundY = -1.2;
    const topY = p.y - 0.25;
    const h = Math.max(1.0, topY - groundY);
    dummyMat.compose(
      new THREE.Vector3(p.x, groundY + h * 0.5, p.z),
      qIdentity,
      sVec.set(1, h, 1)
    );
    supInst.setMatrixAt(i, dummyMat);

    dummyMat.compose(
      new THREE.Vector3(p.x, 0.1, p.z),
      qIdentity,
      sVec.set(1, 1, 1)
    );
    footInst.setMatrixAt(i, dummyMat);
  }
  supInst.instanceMatrix.needsUpdate = true;
  footInst.instanceMatrix.needsUpdate = true;
  group.add(supInst, footInst);

  // 4. Glowing Evergreen Garland Arch Tunnel along the West Curve (u = 0.49 .. 0.72)
  const pineMat = new THREE.MeshStandardMaterial({ color: 0x164427, roughness: 0.84 });
  const warmBulbMat = new THREE.MeshStandardMaterial({
    color: 0xfff3c8,
    emissive: 0xffcf6e,
    emissiveIntensity: 1.55,
    roughness: 0.25
  });
  const redBaubleMat = new THREE.MeshStandardMaterial({
    color: 0xd92638,
    emissive: 0x45060b,
    emissiveIntensity: 0.35,
    roughness: 0.2,
    metalness: 0.45
  });
  const champStarMat = new THREE.MeshStandardMaterial({
    color: 0xfff8df,
    emissive: 0xffdf8d,
    emissiveIntensity: 1.35,
    roughness: 0.24
  });

  function createFiveStarGeo(outerR = 0.28, innerR = 0.12, depth = 0.08) {
    const shape = new THREE.Shape();
    for (let i = 0; i < 10; i++) {
      const a = Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? outerR : innerR;
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    shape.closePath();
    const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 1 });
    g.center();
    return g;
  }

  const archStarGeo = createFiveStarGeo(0.28, 0.12, 0.06);
  const bulbGeo = new THREE.SphereGeometry(0.085, 8, 6);
  const baubleGeo = new THREE.SphereGeometry(0.11, 8, 6);
  const archGroup = new THREE.Group();
  const ARCH_COUNT = 14;
  for (let a = 0; a < ARCH_COUNT; a++) {
    const u = 0.495 + (a / (ARCH_COUNT - 1)) * 0.22;
    sampleFrame(u, p, t, r, uVec);
    const ring = new THREE.Group();
    const archR = 2.15;
    const torus = new THREE.Mesh(new THREE.TorusGeometry(archR, 0.22, 8, 22, Math.PI * 1.18), pineMat);
    torus.rotation.z = -Math.PI * 0.09;
    ring.add(torus);

    for (let k = 0; k < 13; k++) {
      const ang = -Math.PI * 0.06 + (k / 12) * Math.PI * 1.12;
      const bx = Math.cos(ang) * (archR - 0.14);
      const by = Math.sin(ang) * (archR - 0.14);
      const bulb = new THREE.Mesh(bulbGeo, warmBulbMat);
      bulb.position.set(bx, by, (k % 2 === 0 ? 0.15 : -0.15));
      ring.add(bulb);

      if (k % 3 === 1) {
        const bauble = new THREE.Mesh(baubleGeo, redBaubleMat);
        bauble.position.set(Math.cos(ang) * (archR + 0.16), Math.sin(ang) * (archR + 0.16), 0);
        ring.add(bauble);
      }
      if (k === 2 || k === 6 || k === 10) {
        const star = new THREE.Mesh(archStarGeo, champStarMat);
        star.position.set(Math.cos(ang) * (archR - 0.28), Math.sin(ang) * (archR - 0.28), 0);
        star.rotation.z = ang - Math.PI / 2;
        ring.add(star);
      }
    }

    rotMat.makeBasis(r, uVec, t);
    ring.quaternion.setFromRotationMatrix(rotMat);
    ring.position.copy(p).addScaledVector(uVec, 0.65);
    archGroup.add(ring);
  }
  group.add(archGroup);

  // Subtle ambient point glow over the garland tunnel
  if (haloTexture) {
    for (let h = 0; h < 3; h++) {
      sampleFrame(0.54 + h * 0.07, p, t, r, uVec);
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: haloTexture, color: 0xffdf9a, transparent: true, opacity: 0.45, depthWrite: false })
      );
      sp.scale.set(9, 9, 1);
      sp.position.copy(p).addScaledVector(uVec, 1.8);
      group.add(sp);
    }
  }

  // 5. 3-Car Christmas Coaster Train (Crimson-Maroon Lead Hood + Raised Gold 5-Pointed Star!)
  const cars = [];
  const leadStarGeo = createFiveStarGeo(0.24, 0.10, 0.05);

  function buildCoasterCar(isLead) {
    const car = new THREE.Group();

    // Base chassis
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.42, 1.92), maroonCarMat);
    base.position.set(0, 0.36, 0);
    car.add(base);

    // Side rails & gold trim
    [-0.58, 0.58].forEach((sx) => {
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.1, 1.94), goldTrimMat);
      trim.position.set(sx, 0.58, 0);
      car.add(trim);
    });

    // Seat backrest & lap bar
    const seatBack = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.56, 0.16), new THREE.MeshStandardMaterial({ color: 0x3b1e16, roughness: 0.6 }));
    seatBack.position.set(0, 0.72, -0.58);
    const lapBar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.96, 8), chromeRailMat);
    lapBar.rotation.z = Math.PI / 2;
    lapBar.position.set(0, 0.74, 0.12);
    car.add(seatBack, lapBar);

    if (isLead) {
      // Curved crimson-maroon front cowl visible at bottom of First-Person POV!
      const cowl = new THREE.Mesh(
        new THREE.CylinderGeometry(0.56, 0.62, 0.85, 16, 1, false, 0, Math.PI),
        maroonCarMat
      );
      cowl.rotation.z = Math.PI / 2;
      cowl.rotation.y = Math.PI / 2;
      cowl.position.set(0, 0.38, 0.86);
      car.add(cowl);

      const frontRim = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.045, 8, 18, Math.PI), goldTrimMat);
      frontRim.position.set(0, 0.52, 0.96);
      frontRim.rotation.x = -0.35;
      car.add(frontRim);

      // Raised 3D Metallic Gold 5-Pointed Star Emblem on Lead Hood!
      const emblem = new THREE.Mesh(leadStarGeo, goldTrimMat);
      emblem.position.set(0, 0.72, 1.06);
      emblem.rotation.x = -0.45;
      car.add(emblem);

      // Warm Headlights
      [-0.36, 0.36].forEach((hx) => {
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), warmBulbMat);
        lamp.position.set(hx, 0.45, 1.24);
        car.add(lamp);
      });
    }

    return car;
  }

  for (let c = 0; c < 3; c++) {
    const car = buildCoasterCar(c === 0);
    group.add(car);
    cars.push(car);
  }

  tagInteractive(group, {
    type: 'christmasCoaster',
    label: '🎢 圣诞过山车（双击坐上第一视角畅玩外圈星光拱门！）'
  });

  // Coaster animation & physics state
  let progressU = 0.08;
  let speedMultiplier = 1.0;
  const fpvPos = new THREE.Vector3();
  const fpvTan = new THREE.Vector3();
  const fpvRight = new THREE.Vector3();
  const fpvUp = new THREE.Vector3();

  function update(dt) {
    const stepDt = Math.min(dt, 0.05);
    sampleFrame(progressU, p, t, r, uVec);
    // Lift hill steady speed vs exhilarating downhill drops (inverse to height + slope bias!)
    const heightNorm = THREE.MathUtils.clamp((p.y - 4.5) / 18.5, 0, 1);
    const speedU = (0.046 - heightNorm * 0.022) * speedMultiplier;
    progressU = THREE.MathUtils.euclideanModulo(progressU + speedU * stepDt, 1);

    for (let i = 0; i < cars.length; i++) {
      const cu = THREE.MathUtils.euclideanModulo(progressU - i * 0.0115, 1);
      sampleFrame(cu, p, t, r, uVec);
      rotMat.makeBasis(r.clone().negate(), uVec, t);
      cars[i].quaternion.setFromRotationMatrix(rotMat);
      cars[i].position.copy(p).addScaledVector(uVec, 0.06);
    }
  }

  function getFirstPersonCameraPose(outPos, outLook) {
    sampleFrame(progressU, fpvPos, fpvTan, fpvRight, fpvUp);
    // Seated right behind the lead car hood so crimson cowl + 3D gold star frame bottom edge cleanly!
    outPos.copy(fpvPos).addScaledVector(fpvUp, 1.06).addScaledVector(fpvTan, -0.32);
    sampleFrame(THREE.MathUtils.euclideanModulo(progressU + 0.024, 1), p, t, r, uVec);
    outLook.copy(p).addScaledVector(uVec, 0.72);
    return true;
  }

  return {
    group,
    update,
    getFirstPersonCameraPose,
    setSpeedMultiplier: (m) => { speedMultiplier = THREE.MathUtils.clamp(m || 1.0, 0.5, 2.2); },
    getSpeedMultiplier: () => speedMultiplier
  };
}
