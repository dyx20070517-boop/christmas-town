import * as THREE from 'three';
import { tagInteractive } from './helpers.js';

function buildMiniRider(kind) {
  const g = new THREE.Group();
  const colors = {
    paddington: { body: 0x164182, head: 0x8e5d3b, hat: 0xb9262f },
    fox: { body: 0xe26a2c, head: 0xe26a2c, hat: 0x8a101c },
    rabbit: { body: 0xfff6f2, head: 0xfff6f2, hat: 0xffb3c8 },
    squirrel: { body: 0xc8642c, head: 0xc8642c, hat: 0x245e3c },
    gingerbread: { body: 0xba6e38, head: 0xba6e38, hat: 0xc4202a }
  }[kind] || { body: 0x8e5d3b, head: 0x8e5d3b, hat: 0xc4202a };

  const bodyMat = new THREE.MeshStandardMaterial({ color: colors.body, roughness: 0.78 });
  const headMat = new THREE.MeshStandardMaterial({ color: colors.head, roughness: 0.85 });
  const hatMat = new THREE.MeshStandardMaterial({ color: colors.hat, roughness: 0.72 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf7e8d0, roughness: 0.85 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x151210, roughness: 0.2 });

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.44, 12), bodyMat);
  torso.position.y = 0.22;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 14, 12), headMat);
  head.position.y = 0.56;
  const muz = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), creamMat);
  muz.scale.set(1.15, 0.85, 0.9);
  muz.position.set(0, 0.53, 0.16);
  [-0.075, 0.075].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), eyeMat);
    eye.position.set(ex, 0.59, 0.18);
    g.add(eye);
  });

  if (kind === 'paddington') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.30, 0.03, 16), hatMat);
    brim.position.set(0, 0.73, -0.01);
    brim.rotation.x = -0.12;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.19, 14), hatMat);
    crown.position.set(0, 0.83, -0.02);
    crown.rotation.x = -0.12;
    g.add(brim, crown);
  } else if (kind === 'rabbit') {
    [-0.07, 0.07].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.2, 6, 8), headMat);
      ear.position.set(ex, 0.84, 0);
      ear.rotation.z = ex > 0 ? -0.16 : 0.16;
      g.add(ear);
    });
  } else {
    [-0.14, 0.14].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), headMat);
      ear.position.set(ex, 0.72, 0);
      g.add(ear);
    });
  }

  // Cheerful waving arms
  [-0.25, 0.25].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.22, 6, 8), bodyMat);
    arm.position.set(ax, 0.42, 0.05);
    arm.rotation.z = ax < 0 ? 0.65 : -0.65;
    arm.rotation.x = -0.35;
    g.add(arm);
  });

  g.add(torso, head, muz);
  return g;
}

/**
 * Wide Outer-Ring Christmas Roller Coaster (`🎢 圣诞过山车`)
 *  - Wide twin chrome running rails (`RAIL_HALF = 0.95`), crimson spine & heavy crossties
 *  - 14 Giant Evergreen Garland Star Arches along the West Tunnel
 *  - Bright, detailed 3-Car Crimson-Gold Coaster Train with chrome wheels, cream seats,
 *    raised 3D metallic gold 5-pointed star emblem, and 5 adorable Animal Riders!
 *  - Double-click once: Animal riders board & wave; double-click again: FPV Ride with 360° Free-Look!
 */
export function createChristmasRollerCoaster(haloTexture) {
  const group = new THREE.Group();

  const waypoints = [
    new THREE.Vector3(44, 5.0, 18),   // 0: East-South lift base
    new THREE.Vector3(48, 15.0, -2),  // 1: Steep lift climb
    new THREE.Vector3(40, 23.0, -25), // 2: High summit behind Carousel
    new THREE.Vector3(17, 14.2, -46), // 3: Plunge behind Gothic Cathedral
    new THREE.Vector3(-12, 18.8, -53),// 4: North high ridge
    new THREE.Vector3(-45, 13.2, -48),// 5: Wide NW curve outside Baroque Manor
    new THREE.Vector3(-51, 8.0, -24), // 6: West Garland Arch Tunnel entry
    new THREE.Vector3(-50, 6.4, 0),   // 7: West Garland Arch Tunnel middle
    new THREE.Vector3(-40, 7.6, 22),  // 8: West Garland Arch Tunnel exit
    new THREE.Vector3(-17, 11.8, 30), // 9: SW camelback overlooking Tree Plaza
    new THREE.Vector3(9, 6.2, 31),    // 10: Front plaza swoop
    new THREE.Vector3(30, 8.2, 27)    // 11: SE curve back to lift base
  ];

  const curve = new THREE.CatmullRomCurve3(waypoints, true, 'catmullrom', 0.5);
  const SAMPLES = 240;
  const worldUp = new THREE.Vector3(0, 1, 0);

  function sampleFrame(u, outPos, outTan, outRight, outUp) {
    const cu = THREE.MathUtils.euclideanModulo(u, 1);
    curve.getPointAt(cu, outPos);
    curve.getTangentAt(cu, outTan).normalize();
    outRight.crossVectors(outTan, worldUp);
    if (outRight.lengthSq() < 1e-4) outRight.set(1, 0, 0);
    outRight.normalize();
    outUp.crossVectors(outRight, outTan).normalize();

    const cuNext = THREE.MathUtils.euclideanModulo(cu + 0.008, 1);
    const nextTan = curve.getTangentAt(cuNext).normalize();
    const turnCurvature = nextTan.clone().sub(outTan).dot(outRight);
    const bankAngle = THREE.MathUtils.clamp(-turnCurvature * 2.1, -0.34, 0.34);
    if (Math.abs(bankAngle) > 0.005) {
      outRight.applyAxisAngle(outTan, bankAngle);
      outUp.applyAxisAngle(outTan, bankAngle);
    }
  }

  const crimsonTrackMat = new THREE.MeshStandardMaterial({
    color: 0xb41f28,
    roughness: 0.28,
    metalness: 0.55
  });
  const chromeRailMat = new THREE.MeshStandardMaterial({
    color: 0xf0f5fc,
    roughness: 0.16,
    metalness: 0.92
  });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xffd56c,
    emissive: 0x7a4e0c,
    emissiveIntensity: 0.55,
    roughness: 0.22,
    metalness: 0.88
  });
  const maroonCarMat = new THREE.MeshStandardMaterial({
    color: 0x9b1620,
    roughness: 0.24,
    metalness: 0.42
  });
  const creamCarMat = new THREE.MeshStandardMaterial({
    color: 0xfff2dc,
    roughness: 0.52
  });

  // 1. Wide Twin Chrome Running Rails + Crimson Spine
  const leftRailPts = [];
  const rightRailPts = [];
  const spinePts = [];
  const p = new THREE.Vector3();
  const t = new THREE.Vector3();
  const r = new THREE.Vector3();
  const uVec = new THREE.Vector3();
  const RAIL_HALF = 0.95;

  for (let i = 0; i < SAMPLES; i++) {
    const u = i / SAMPLES;
    sampleFrame(u, p, t, r, uVec);
    spinePts.push(p.clone().addScaledVector(uVec, -0.34));
    leftRailPts.push(p.clone().addScaledVector(r, -RAIL_HALF));
    rightRailPts.push(p.clone().addScaledVector(r, RAIL_HALF));
  }

  const spineMesh = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spinePts, true), 220, 0.28, 10, true),
    crimsonTrackMat
  );
  const leftRailMesh = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(leftRailPts, true), 220, 0.135, 8, true),
    chromeRailMat
  );
  const rightRailMesh = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rightRailPts, true), 220, 0.135, 8, true),
    chromeRailMat
  );
  spineMesh.castShadow = true;
  group.add(spineMesh, leftRailMesh, rightRailMesh);

  // 2. Wide Crimson Ladder Crossties (`InstancedMesh`)
  const TIE_COUNT = 175;
  const tieGeo = new THREE.BoxGeometry(RAIL_HALF * 2.34, 0.15, 0.22);
  const tiesInst = new THREE.InstancedMesh(tieGeo, crimsonTrackMat, TIE_COUNT);
  const dummyMat = new THREE.Matrix4();
  const rotMat = new THREE.Matrix4();
  for (let i = 0; i < TIE_COUNT; i++) {
    sampleFrame(i / TIE_COUNT, p, t, r, uVec);
    rotMat.makeBasis(r, uVec, t);
    dummyMat.copy(rotMat);
    dummyMat.setPosition(p.clone().addScaledVector(uVec, -0.14));
    tiesInst.setMatrixAt(i, dummyMat);
  }
  tiesInst.instanceMatrix.needsUpdate = true;
  group.add(tiesInst);

  // 3. Heavy Vertical Crimson Support Pillars
  const SUP_COUNT = 44;
  const supGeo = new THREE.CylinderGeometry(0.24, 0.30, 1, 10);
  const supInst = new THREE.InstancedMesh(supGeo, crimsonTrackMat, SUP_COUNT);
  const footGeo = new THREE.CylinderGeometry(0.60, 0.72, 0.34, 12);
  const footInst = new THREE.InstancedMesh(footGeo, chromeRailMat, SUP_COUNT);
  const qIdentity = new THREE.Quaternion();
  const sVec = new THREE.Vector3();

  for (let i = 0; i < SUP_COUNT; i++) {
    sampleFrame(i / SUP_COUNT, p, t, r, uVec);
    const groundY = -1.2;
    const topY = p.y - 0.35;
    const h = Math.max(1.0, topY - groundY);
    dummyMat.compose(new THREE.Vector3(p.x, groundY + h * 0.5, p.z), qIdentity, sVec.set(1, h, 1));
    supInst.setMatrixAt(i, dummyMat);
    dummyMat.compose(new THREE.Vector3(p.x, 0.12, p.z), qIdentity, sVec.set(1, 1, 1));
    footInst.setMatrixAt(i, dummyMat);
  }
  supInst.instanceMatrix.needsUpdate = true;
  footInst.instanceMatrix.needsUpdate = true;
  group.add(supInst, footInst);

  // 4. Giant Glowing Evergreen Garland Arch Tunnel along West Curve (u = 0.49 .. 0.72)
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

  function createFiveStarGeo(outerR = 0.32, innerR = 0.14, depth = 0.08) {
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

  const archStarGeo = createFiveStarGeo(0.32, 0.14, 0.06);
  const bulbGeo = new THREE.SphereGeometry(0.105, 8, 6);
  const baubleGeo = new THREE.SphereGeometry(0.135, 8, 6);
  const archGroup = new THREE.Group();
  const ARCH_COUNT = 14;
  for (let a = 0; a < ARCH_COUNT; a++) {
    const u = 0.495 + (a / (ARCH_COUNT - 1)) * 0.22;
    sampleFrame(u, p, t, r, uVec);
    const ring = new THREE.Group();
    const archR = 2.95;
    const torus = new THREE.Mesh(new THREE.TorusGeometry(archR, 0.26, 8, 22, Math.PI * 1.18), pineMat);
    torus.rotation.z = -Math.PI * 0.09;
    ring.add(torus);

    for (let k = 0; k < 13; k++) {
      const ang = -Math.PI * 0.06 + (k / 12) * Math.PI * 1.12;
      const bx = Math.cos(ang) * (archR - 0.16);
      const by = Math.sin(ang) * (archR - 0.16);
      const bulb = new THREE.Mesh(bulbGeo, warmBulbMat);
      bulb.position.set(bx, by, k % 2 === 0 ? 0.18 : -0.18);
      ring.add(bulb);

      if (k % 3 === 1) {
        const bauble = new THREE.Mesh(baubleGeo, redBaubleMat);
        bauble.position.set(Math.cos(ang) * (archR + 0.20), Math.sin(ang) * (archR + 0.20), 0);
        ring.add(bauble);
      }
      if (k === 2 || k === 6 || k === 10) {
        const star = new THREE.Mesh(archStarGeo, champStarMat);
        star.position.set(Math.cos(ang) * (archR - 0.34), Math.sin(ang) * (archR - 0.34), 0);
        star.rotation.z = ang - Math.PI / 2;
        ring.add(star);
      }
    }

    rotMat.makeBasis(r, uVec, t);
    ring.quaternion.setFromRotationMatrix(rotMat);
    ring.position.copy(p).addScaledVector(uVec, 0.85);
    archGroup.add(ring);
  }
  group.add(archGroup);

  if (haloTexture) {
    for (let h = 0; h < 3; h++) {
      sampleFrame(0.54 + h * 0.07, p, t, r, uVec);
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: haloTexture, color: 0xffdf9a, transparent: true, opacity: 0.45, depthWrite: false })
      );
      sp.scale.set(11, 11, 1);
      sp.position.copy(p).addScaledVector(uVec, 2.2);
      group.add(sp);
    }
  }

  // 5. Large Detailed 3-Car Christmas Sleigh-Coaster Train + Animal Riders!
  const cars = [];
  const animalRiders = [];
  let ridersActive = false;
  let rideStage = 0; // 0 = empty cruising, 1 = cute animal passengers riding, 2 = FPV riding
  const leadStarGeo = createFiveStarGeo(0.34, 0.15, 0.07);
  const wheelGeo = new THREE.CylinderGeometry(0.22, 0.22, 0.14, 14);

  function buildCoasterCar(carIdx) {
    const isLead = carIdx === 0;
    const car = new THREE.Group();

    // Heavy Chassis + Cream Inner Tub + Crimson Outer Sleigh Body
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.22, 2.75), darkWoodMatFallback());
    chassis.position.set(0, 0.22, 0);
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.66, 2.68), maroonCarMat);
    body.position.set(0, 0.62, 0);
    const innerCabin = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.50, 2.15), creamCarMat);
    innerCabin.position.set(0, 0.72, -0.08);
    car.add(chassis, body, innerCabin);

    // Gleaming Gold Side Trim Strips
    [-0.95, 0.95].forEach((sx) => {
      const topTrim = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.11, 2.74), goldTrimMat);
      topTrim.position.set(sx, 0.96, 0);
      const midTrim = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 2.72), goldTrimMat);
      midTrim.position.set(sx, 0.48, 0);
      car.add(topTrim, midTrim);

      // 4 Chrome Bogie Wheels gripping the wide rails!
      [-0.86, 0.86].forEach((wz) => {
        const w = new THREE.Mesh(wheelGeo, chromeRailMat);
        w.rotation.z = Math.PI / 2;
        w.position.set(sx * 0.96, 0.12, wz);
        car.add(w);
      });
    });

    // High Backrest & Chrome Safety Lap Bar
    const seatBack = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.76, 0.20), creamCarMat);
    seatBack.position.set(0, 1.05, -0.82);
    const lapBar = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.56, 10), chromeRailMat);
    lapBar.rotation.z = Math.PI / 2;
    lapBar.position.set(0, 1.06, 0.22);
    car.add(seatBack, lapBar);

    if (isLead) {
      // Sculpted Curved Crimson-Maroon Hood Cowl + Gold Trim + Raised Gold 5-Pointed Star Emblem!
      const hood = new THREE.Mesh(
        new THREE.CylinderGeometry(0.92, 0.96, 1.15, 20, 1, false, 0, Math.PI),
        maroonCarMat
      );
      hood.rotation.z = Math.PI / 2;
      hood.rotation.y = Math.PI / 2;
      hood.position.set(0, 0.44, 1.25);
      car.add(hood);

      const hoodRim = new THREE.Mesh(new THREE.TorusGeometry(0.91, 0.065, 10, 24, Math.PI), goldTrimMat);
      hoodRim.position.set(0, 0.72, 1.12);
      hoodRim.rotation.x = -0.25;
      car.add(hoodRim);

      const star = new THREE.Mesh(leadStarGeo, goldTrimMat);
      star.position.set(0, 1.08, 1.48);
      star.rotation.x = -0.35;
      car.add(star);

      // Dual Glowing Brass Headlights
      [-0.62, 0.62].forEach((hx) => {
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), warmBulbMat);
        lamp.position.set(hx, 0.64, 1.72);
        car.add(lamp);
      });
    }

    // Seat adorable animal passengers inside each car (`visible = false` until activated!)
    const riderHolder = new THREE.Group();
    if (carIdx === 0) {
      const r0 = buildMiniRider('paddington');
      r0.position.set(0, 0.72, -0.35);
      riderHolder.add(r0);
    } else if (carIdx === 1) {
      const r1 = buildMiniRider('fox');
      r1.position.set(-0.36, 0.72, -0.35);
      const r2 = buildMiniRider('rabbit');
      r2.position.set(0.36, 0.72, -0.35);
      riderHolder.add(r1, r2);
    } else {
      const r3 = buildMiniRider('squirrel');
      r3.position.set(-0.36, 0.72, -0.35);
      const r4 = buildMiniRider('gingerbread');
      r4.position.set(0.36, 0.72, -0.35);
      riderHolder.add(r3, r4);
    }
    riderHolder.visible = false;
    car.add(riderHolder);
    animalRiders.push(riderHolder);

    return car;
  }

  function darkWoodMatFallback() {
    return new THREE.MeshStandardMaterial({ color: 0x3b2217, roughness: 0.7 });
  }

  for (let c = 0; c < 3; c++) {
    const car = buildCoasterCar(c);
    group.add(car);
    cars.push(car);
  }

  tagInteractive(group, {
    type: 'christmasCoaster',
    label: '🎢 圣诞过山车（双击叫小动物坐上红金小车，再双击第一视角乘坐自由观景！）'
  });

  // Start train in front southwest vista (`0.78`) so user sees the bright crimson-gold train right away!
  let progressU = 0.78;
  let speedMultiplier = 1.0;
  const fpvPos = new THREE.Vector3();
  const fpvTan = new THREE.Vector3();
  const fpvRight = new THREE.Vector3();
  const fpvUp = new THREE.Vector3();
  const lookDir = new THREE.Vector3();

  function setAnimalsSeated(enabled) {
    ridersActive = Boolean(enabled);
    animalRiders.forEach((rh, idx) => {
      rh.visible = ridersActive && !(idx === 0 && rideStage === 2);
    });
  }

  function cycleStage() {
    rideStage = (rideStage + 1) % 3;
    if (rideStage === 1) setAnimalsSeated(true);
    else setAnimalsSeated(ridersActive);
    return rideStage;
  }

  function setStage(s) {
    rideStage = s;
    if (s >= 1) setAnimalsSeated(true);
    else setAnimalsSeated(ridersActive);
  }

  function update(dt, elapsed = 0) {
    const stepDt = Math.min(dt, 0.05);
    sampleFrame(progressU, p, t, r, uVec);
    const heightNorm = THREE.MathUtils.clamp((p.y - 4.5) / 18.5, 0, 1);
    const speedU = (0.044 - heightNorm * 0.02) * speedMultiplier;
    progressU = THREE.MathUtils.euclideanModulo(progressU + speedU * stepDt, 1);

    for (let i = 0; i < cars.length; i++) {
      const cu = THREE.MathUtils.euclideanModulo(progressU - i * 0.0145, 1);
      sampleFrame(cu, p, t, r, uVec);
      rotMat.makeBasis(r.clone().negate(), uVec, t);
      cars[i].quaternion.setFromRotationMatrix(rotMat);
      cars[i].position.copy(p).addScaledVector(uVec, 0.08);
    }

    if (ridersActive) {
      animalRiders.forEach((rh, idx) => {
        rh.position.y = Math.sin(elapsed * 5.2 + idx * 1.1) * 0.04;
        rh.rotation.z = Math.sin(elapsed * 3.4 + idx * 0.9) * 0.06;
      });
    }
  }

  function getFirstPersonCameraPose(outPos, outLook, lookYaw = 0, lookPitch = 0) {
    sampleFrame(progressU, fpvPos, fpvTan, fpvRight, fpvUp);
    // Seated comfortably inside lead car behind the crimson cowl & 3D gold star!
    outPos.copy(fpvPos).addScaledVector(fpvUp, 1.62).addScaledVector(fpvTan, -0.35);

    // Apply smooth user free-look direction (yaw left/right + pitch down to admire town below!)
    lookDir.copy(fpvTan).addScaledVector(fpvUp, -0.14).normalize();
    lookDir.applyAxisAngle(fpvUp, lookYaw);
    const pitchAxis = new THREE.Vector3().crossVectors(lookDir, fpvUp).normalize();
    lookDir.applyAxisAngle(pitchAxis, THREE.MathUtils.clamp(lookPitch, -0.92, 0.55));
    outLook.copy(outPos).addScaledVector(lookDir, 12.0);
    return true;
  }

  return {
    group,
    update,
    setAnimalsSeated,
    cycleStage,
    setStage,
    getStage: () => rideStage,
    getFirstPersonCameraPose,
    setSpeedMultiplier: (m) => { speedMultiplier = THREE.MathUtils.clamp(m || 1.0, 0.5, 2.2); },
    getSpeedMultiplier: () => speedMultiplier
  };
}
