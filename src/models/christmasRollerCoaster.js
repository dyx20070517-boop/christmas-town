import * as THREE from 'three';
import { tagInteractive } from './helpers.js';

function buildMiniRider(kind) {
  const g = new THREE.Group();
  const colors = {
    paddington: { body: 0x164182, head: 0x8e5d3b, hat: 0xb9262f },
    fox: { body: 0xe26a2c, head: 0xe26a2c, hat: 0x8a101c },
    rabbit: { body: 0xfff6f2, head: 0xfff6f2, hat: 0xffb3c8 },
    squirrel: { body: 0xc8642c, head: 0xc8642c, hat: 0x245e3c },
    gingerbread: { body: 0xba6e38, head: 0xba6e38, hat: 0xc4202a },
    polarBear: { body: 0xf4f8fc, head: 0xf4f8fc, hat: 0xc4202a },
    penguin: { body: 0x1c2838, head: 0x1c2838, hat: 0xe0323a }
  }[kind] || { body: 0x8e5d3b, head: 0x8e5d3b, hat: 0xc4202a };

  const bodyMat = new THREE.MeshStandardMaterial({ color: colors.body, roughness: 0.78 });
  const headMat = new THREE.MeshStandardMaterial({ color: colors.head, roughness: 0.85 });
  const hatMat = new THREE.MeshStandardMaterial({ color: colors.hat, roughness: 0.72 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf7e8d0, roughness: 0.85 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x151210, roughness: 0.2 });

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.28, 0.50, 12), bodyMat);
  torso.position.y = 0.25;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), headMat);
  head.position.y = 0.64;
  const muz = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), creamMat);
  muz.scale.set(1.15, 0.85, 0.9);
  muz.position.set(0, 0.60, 0.19);
  [-0.085, 0.085].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), eyeMat);
    eye.position.set(ex, 0.68, 0.205);
    g.add(eye);
  });

  if (kind === 'paddington') {
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.31, 0.34, 0.035, 16), hatMat);
    brim.position.set(0, 0.83, -0.01);
    brim.rotation.x = -0.12;
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.21, 0.22, 14), hatMat);
    crown.position.set(0, 0.95, -0.02);
    crown.rotation.x = -0.12;
    g.add(brim, crown);
  } else if (kind === 'rabbit') {
    [-0.08, 0.08].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.23, 6, 8), headMat);
      ear.position.set(ex, 0.96, 0);
      ear.rotation.z = ex > 0 ? -0.16 : 0.16;
      g.add(ear);
    });
  } else {
    [-0.16, 0.16].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), headMat);
      ear.position.set(ex, 0.82, 0);
      g.add(ear);
    });
  }

  [-0.29, 0.29].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.25, 6, 8), bodyMat);
    arm.position.set(ax, 0.48, 0.05);
    arm.rotation.z = ax < 0 ? 0.65 : -0.65;
    arm.rotation.x = -0.35;
    g.add(arm);
  });

  g.add(torso, head, muz);
  return g;
}

function createStationSignTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');

  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0.0, '#6c1018');
  g.addColorStop(0.5, '#8f1620');
  g.addColorStop(1.0, '#5a0c14');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 128);

  ctx.strokeStyle = '#ffd978';
  ctx.lineWidth = 7;
  ctx.strokeRect(8, 8, 496, 112);
  ctx.lineWidth = 2;
  ctx.strokeRect(16, 16, 480, 96);

  ctx.fillStyle = '#ffe9a6';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('NORTH POLE EXPRESS', 256, 48);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 28px "Microsoft YaHei", sans-serif';
  ctx.fillText('★ 圣诞观光过山车站 ★', 256, 90);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStationClockTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff8e8';
  ctx.beginPath();
  ctx.arc(64, 64, 60, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d4a640';
  ctx.lineWidth = 8;
  ctx.stroke();

  ctx.strokeStyle = '#2d1c10';
  ctx.lineWidth = 3;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(64 + Math.cos(a) * 44, 64 + Math.sin(a) * 44);
    ctx.lineTo(64 + Math.cos(a) * 52, 64 + Math.sin(a) * 52);
    ctx.stroke();
  }
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(64, 64);
  ctx.lineTo(64, 30);
  ctx.moveTo(64, 64);
  ctx.lineTo(88, 72);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Grand Wide 2-Lap Mountain-Threading Christmas Roller Coaster (`🎢 圣诞观光过山车`)
 *  - Wide twin chrome running rails (`RAIL_HALF = 1.48`, 2.96m gauge), crimson box spine & truss ladder
 *  - 2 thrilling continuous circuits threading behind the Meili Snow Mountains (`z = -97`) and town plaza
 *  - Elevated Victorian Christmas Boarding Station with pitched snow-capped canopy, stairs, clock & sign
 *  - Bold 4-car articulated crimson-gold train with glowing headlights, star emblem & animal passengers
 *  - Authentic slope/gravity physics (fast downhill plunges, slow uphill climbs) + 30s auto-dispatch cycle
 */
export function createChristmasRollerCoaster(haloTexture) {
  const group = new THREE.Group();

  const waypoints = [
    new THREE.Vector3(24, 4.4, 26),    // 0: Station dock center (level, heading +X)
    new THREE.Vector3(34, 4.4, 25),    // 1: Station exit straightaway
    new THREE.Vector3(46, 13.5, 10),   // 2: Chain-lift climb
    new THREE.Vector3(52, 23.5, -14),  // 3: High lift climb
    new THREE.Vector3(48, 29.5, -34),  // 4: Tallest summit
    new THREE.Vector3(56, 16.0, -58),  // 5: Steep first drop, East flank of Meili peaks
    new THREE.Vector3(46, 11.2, -82),  // 6: Low banked curve rounding East mountain
    new THREE.Vector3(22, 20.5, -95),  // 7: Behind-mountain airtime crest 1
    new THREE.Vector3(-2, 11.5, -97),  // 8: Behind-mountain sea-vista dip
    new THREE.Vector3(-28, 21.5, -94), // 9: Behind-mountain airtime crest 2
    new THREE.Vector3(-48, 12.0, -82), // 10: High-speed dive rounding West mountain
    new THREE.Vector3(-58, 15.0, -56), // 11: Banked West mountain S-curve
    new THREE.Vector3(-54, 9.2, -26),  // 12: Approach to Garland Star-Arch Tunnel
    new THREE.Vector3(-53, 7.6, -4),   // 13: West Garland Tunnel mid
    new THREE.Vector3(-44, 8.8, 18),   // 14: West Garland Tunnel exit
    new THREE.Vector3(-22, 15.2, 32),  // 15: Circuit 2 — South Plaza airtime camelback 1
    new THREE.Vector3(0, 7.5, 34),     // 16: South Plaza valley swoop
    new THREE.Vector3(20, 15.8, 32),   // 17: South Plaza airtime camelback 2
    new THREE.Vector3(40, 10.5, 16),   // 18: Banked East town flank
    new THREE.Vector3(42, 19.5, -12),  // 19: Inner-East high crest
    new THREE.Vector3(26, 13.0, -40),  // 20: Drop behind Gothic Cathedral
    new THREE.Vector3(0, 18.2, -46),   // 21: North-Inner ridge behind landmarks
    new THREE.Vector3(-28, 12.2, -44), // 22: Swoop past Baroque Manor
    new THREE.Vector3(-42, 15.6, -20), // 23: Inner-West banked crest
    new THREE.Vector3(-38, 8.2, 8),    // 24: Fast West-South drop
    new THREE.Vector3(-22, 6.2, 24),   // 25: Low sweeping curve past Tree plaza
    new THREE.Vector3(2, 5.2, 27),     // 26: Magnetic brake run entry
    new THREE.Vector3(14, 4.4, 26.5)   // 27: Level brake run back into station
  ];

  const curve = new THREE.CatmullRomCurve3(waypoints, true, 'catmullrom', 0.48);
  const totalTrackLength = curve.getLength();
  const SAMPLES = 420;
  const worldUp = new THREE.Vector3(0, 1, 0);

  function sampleFrame(u, outPos, outTan, outRight, outUp, forceLevel = false) {
    const cu = THREE.MathUtils.euclideanModulo(u, 1);
    curve.getPointAt(cu, outPos);
    curve.getTangentAt(cu, outTan).normalize();
    outRight.crossVectors(outTan, worldUp);
    if (outRight.lengthSq() < 1e-4) outRight.set(1, 0, 0);
    outRight.normalize();
    outUp.crossVectors(outRight, outTan).normalize();

    const inStationOrBrake = forceLevel || cu < 0.032 || cu > 0.962;
    if (!inStationOrBrake) {
      const cuNext = THREE.MathUtils.euclideanModulo(cu + 0.006, 1);
      const nextTan = curve.getTangentAt(cuNext).normalize();
      const turnCurvature = nextTan.clone().sub(outTan).dot(outRight);
      const bankAngle = THREE.MathUtils.clamp(-turnCurvature * 2.8, -0.52, 0.52);
      if (Math.abs(bankAngle) > 0.005) {
        outRight.applyAxisAngle(outTan, bankAngle);
        outUp.applyAxisAngle(outTan, bankAngle);
      }
    }
  }

  const crimsonTrackMat = new THREE.MeshStandardMaterial({
    color: 0xba1c26,
    roughness: 0.28,
    metalness: 0.56
  });
  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: 0x4b1318,
    roughness: 0.42,
    metalness: 0.65
  });
  const chromeRailMat = new THREE.MeshStandardMaterial({
    color: 0xf2f6fd,
    roughness: 0.14,
    metalness: 0.94
  });
  const goldTrimMat = new THREE.MeshStandardMaterial({
    color: 0xffd76c,
    emissive: 0x7c4f0a,
    emissiveIntensity: 0.60,
    roughness: 0.22,
    metalness: 0.88
  });
  const maroonCarMat = new THREE.MeshStandardMaterial({
    color: 0xaa1622,
    roughness: 0.22,
    metalness: 0.46
  });
  const creamCarMat = new THREE.MeshStandardMaterial({
    color: 0xfff3de,
    roughness: 0.48
  });
  const concreteMat = new THREE.MeshStandardMaterial({
    color: 0xc2c8d2,
    roughness: 0.86
  });
  const snowCapMat = new THREE.MeshStandardMaterial({
    color: 0xf3f7ff,
    roughness: 0.58
  });
  const timberMat = new THREE.MeshStandardMaterial({
    color: 0x6b3f24,
    roughness: 0.78
  });
  const warmBulbMat = new THREE.MeshStandardMaterial({
    color: 0xfff5cf,
    emissive: 0xffd166,
    emissiveIntensity: 1.85,
    roughness: 0.20
  });

  // 1. Wide Twin Chrome Running Rails (`2.96m` gauge) + Crimson Box Spine + Twin Truss Lower Rails
  const leftRailPts = [];
  const rightRailPts = [];
  const spinePts = [];
  const leftTrussPts = [];
  const rightTrussPts = [];
  const liftPts = [];
  const p = new THREE.Vector3();
  const t = new THREE.Vector3();
  const r = new THREE.Vector3();
  const uVec = new THREE.Vector3();
  const RAIL_HALF = 1.48;

  for (let i = 0; i < SAMPLES; i++) {
    const u = i / SAMPLES;
    sampleFrame(u, p, t, r, uVec);
    spinePts.push(p.clone().addScaledVector(uVec, -0.58));
    leftTrussPts.push(p.clone().addScaledVector(r, -0.62).addScaledVector(uVec, -0.52));
    rightTrussPts.push(p.clone().addScaledVector(r, 0.62).addScaledVector(uVec, -0.52));
    leftRailPts.push(p.clone().addScaledVector(r, -RAIL_HALF));
    rightRailPts.push(p.clone().addScaledVector(r, RAIL_HALF));
    if (u >= 0.025 && u <= 0.145) {
      liftPts.push(p.clone().addScaledVector(uVec, -0.10));
    }
  }

  const spineMesh = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(spinePts, true), 380, 0.36, 10, true),
    crimsonTrackMat
  );
  const leftRailMesh = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(leftRailPts, true), 380, 0.185, 10, true),
    chromeRailMat
  );
  const rightRailMesh = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rightRailPts, true), 380, 0.185, 10, true),
    chromeRailMat
  );
  const leftTrussMesh = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(leftTrussPts, true), 260, 0.11, 6, true),
    darkSteelMat
  );
  const rightTrussMesh = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rightTrussPts, true), 260, 0.11, 6, true),
    darkSteelMat
  );
  spineMesh.castShadow = true;
  group.add(spineMesh, leftRailMesh, rightRailMesh, leftTrussMesh, rightTrussMesh);

  if (liftPts.length > 4) {
    const liftRail = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(liftPts, false), 60, 0.12, 6, false),
      goldTrimMat
    );
    group.add(liftRail);
  }

  // 2. Wide Crimson Ladder Crossties (`InstancedMesh`)
  const TIE_COUNT = 300;
  const tieGeo = new THREE.BoxGeometry(RAIL_HALF * 2.38, 0.20, 0.28);
  const tiesInst = new THREE.InstancedMesh(tieGeo, crimsonTrackMat, TIE_COUNT);
  const dummyMat = new THREE.Matrix4();
  const rotMat = new THREE.Matrix4();
  for (let i = 0; i < TIE_COUNT; i++) {
    sampleFrame(i / TIE_COUNT, p, t, r, uVec);
    rotMat.makeBasis(r, uVec, t);
    dummyMat.copy(rotMat);
    dummyMat.setPosition(p.clone().addScaledVector(uVec, -0.22));
    tiesInst.setMatrixAt(i, dummyMat);
  }
  tiesInst.instanceMatrix.needsUpdate = true;
  group.add(tiesInst);

  // 3. Heavy Steel Support Towers + Angled A-Frame Struts + Snow-Dusted Concrete Footings
  const SUP_COUNT = 78;
  const supGeo = new THREE.CylinderGeometry(0.30, 0.40, 1, 10);
  const supInst = new THREE.InstancedMesh(supGeo, crimsonTrackMat, SUP_COUNT);
  const footGeo = new THREE.CylinderGeometry(0.88, 1.05, 0.50, 10);
  const footInst = new THREE.InstancedMesh(footGeo, concreteMat, SUP_COUNT);
  const footSnowGeo = new THREE.CylinderGeometry(0.92, 0.96, 0.16, 10);
  const footSnowInst = new THREE.InstancedMesh(footSnowGeo, snowCapMat, SUP_COUNT);
  const qIdentity = new THREE.Quaternion();
  const sVec = new THREE.Vector3();
  const strutGroup = new THREE.Group();
  const strutGeo = new THREE.CylinderGeometry(0.18, 0.22, 1, 8);
  const tmpAxis = new THREE.Vector3(0, 1, 0);

  for (let i = 0; i < SUP_COUNT; i++) {
    const su = i / SUP_COUNT;
    sampleFrame(su, p, t, r, uVec);
    const groundY = -1.5;
    const topY = p.y - 0.62;
    const h = Math.max(1.2, topY - groundY);
    dummyMat.compose(new THREE.Vector3(p.x, groundY + h * 0.5, p.z), qIdentity, sVec.set(1, h, 1));
    supInst.setMatrixAt(i, dummyMat);

    const footY = 0.08;
    dummyMat.compose(new THREE.Vector3(p.x, footY, p.z), qIdentity, sVec.set(1, 1, 1));
    footInst.setMatrixAt(i, dummyMat);
    dummyMat.compose(new THREE.Vector3(p.x, footY + 0.28, p.z), qIdentity, sVec.set(1, 1, 1));
    footSnowInst.setMatrixAt(i, dummyMat);

    // Add angled A-frame brace struts on tall peaks (`y > 14`) every second pillar
    if (p.y > 14.0 && i % 2 === 0) {
      const basePt = new THREE.Vector3(
        p.x + r.x * 4.2,
        groundY,
        p.z + r.z * 4.2
      );
      const topPt = new THREE.Vector3(p.x, topY, p.z);
      const dir = topPt.clone().sub(basePt);
      const len = dir.length();
      const strut = new THREE.Mesh(strutGeo, darkSteelMat);
      strut.position.copy(basePt).addScaledVector(dir, 0.5);
      strut.scale.set(1, len, 1);
      strut.quaternion.setFromUnitVectors(tmpAxis, dir.normalize());
      strutGroup.add(strut);
    }
  }
  supInst.instanceMatrix.needsUpdate = true;
  footInst.instanceMatrix.needsUpdate = true;
  footSnowInst.instanceMatrix.needsUpdate = true;
  group.add(supInst, footInst, footSnowInst, strutGroup);

  // 4. Giant Glowing Evergreen Garland Star Arch Tunnel along West Curve (auto-detected!)
  const pineMat = new THREE.MeshStandardMaterial({ color: 0x164427, roughness: 0.84 });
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
    emissiveIntensity: 1.45,
    roughness: 0.24
  });

  function createFiveStarGeo(outerR = 0.36, innerR = 0.16, depth = 0.08) {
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

  const archStarGeo = createFiveStarGeo(0.38, 0.16, 0.07);
  const bulbGeo = new THREE.SphereGeometry(0.125, 8, 6);
  const baubleGeo = new THREE.SphereGeometry(0.16, 8, 6);
  const archGroup = new THREE.Group();

  // Dynamically select the West straightaway tunnel segment (`x < -44`, `z` between `-28` and `20`)
  const westTunnelUs = [];
  for (let i = 0; i < SAMPLES; i++) {
    const u = i / SAMPLES;
    curve.getPointAt(u, p);
    if (p.x < -44 && p.z > -28 && p.z < 20) westTunnelUs.push(u);
  }
  const ARCH_COUNT = 14;
  if (westTunnelUs.length >= 2) {
    const uStart = westTunnelUs[0];
    const uEnd = westTunnelUs[westTunnelUs.length - 1];
    for (let a = 0; a < ARCH_COUNT; a++) {
      const u = uStart + (a / (ARCH_COUNT - 1)) * (uEnd - uStart);
      sampleFrame(u, p, t, r, uVec);
      const ring = new THREE.Group();
      const archR = 3.85;
      const torus = new THREE.Mesh(new THREE.TorusGeometry(archR, 0.30, 8, 24, Math.PI * 1.18), pineMat);
      torus.rotation.z = -Math.PI * 0.09;
      ring.add(torus);

      for (let k = 0; k < 15; k++) {
        const ang = -Math.PI * 0.06 + (k / 14) * Math.PI * 1.12;
        const bx = Math.cos(ang) * (archR - 0.18);
        const by = Math.sin(ang) * (archR - 0.18);
        const bulb = new THREE.Mesh(bulbGeo, warmBulbMat);
        bulb.position.set(bx, by, k % 2 === 0 ? 0.22 : -0.22);
        ring.add(bulb);

        if (k % 3 === 1) {
          const bauble = new THREE.Mesh(baubleGeo, redBaubleMat);
          bauble.position.set(Math.cos(ang) * (archR + 0.24), Math.sin(ang) * (archR + 0.24), 0);
          ring.add(bauble);
        }
        if (k === 2 || k === 7 || k === 12) {
          const star = new THREE.Mesh(archStarGeo, champStarMat);
          star.position.set(Math.cos(ang) * (archR - 0.38), Math.sin(ang) * (archR - 0.38), 0);
          star.rotation.z = ang - Math.PI / 2;
          ring.add(star);
        }
      }

      rotMat.makeBasis(r, uVec, t);
      ring.quaternion.setFromRotationMatrix(rotMat);
      ring.position.copy(p).addScaledVector(uVec, 1.05);
      archGroup.add(ring);
    }

    if (haloTexture) {
      for (let h = 0; h < 3; h++) {
        const u = uStart + (0.2 + h * 0.3) * (uEnd - uStart);
        sampleFrame(u, p, t, r, uVec);
        const sp = new THREE.Sprite(
          new THREE.SpriteMaterial({ map: haloTexture, color: 0xffdf9a, transparent: true, opacity: 0.42, depthWrite: false })
        );
        sp.scale.set(13, 13, 1);
        sp.position.copy(p).addScaledVector(uVec, 2.8);
        group.add(sp);
      }
    }
  }
  group.add(archGroup);

  // 5. Grand Victorian Christmas Boarding Station (`北极星观光过山车站台`) at `u = 0.0`
  const stationGroup = new THREE.Group();
  const stPos = new THREE.Vector3();
  const stTan = new THREE.Vector3();
  const stRight = new THREE.Vector3();
  const stUp = new THREE.Vector3();
  sampleFrame(0.0, stPos, stTan, stRight, stUp, true);
  // Orient station with local +Z along tangent, +Y straight up, +X along -right
  rotMat.makeBasis(stRight.clone().negate(), worldUp, stTan);
  stationGroup.quaternion.setFromRotationMatrix(rotMat);
  stationGroup.position.copy(stPos);

  const stLen = 14.5;
  const slotHalfW = 1.98; // Clear opening wider than 2.68m cars (zero clipping!)
  const platW = 2.45;
  const deckY = -0.18;

  // Flanking elevated timber boarding decks + structural stilts down to ground (`y = -4.5` in local coords)
  [-1, 1].forEach((side) => {
    const platCenterX = side * (slotHalfW + platW * 0.5);
    const deck = new THREE.Mesh(new THREE.BoxGeometry(platW, 0.34, stLen), timberMat);
    deck.position.set(platCenterX, deckY, -1.6);
    deck.receiveShadow = true;
    deck.castShadow = true;
    stationGroup.add(deck);

    // Outer brass safety queue railing + boarding edge curb
    const edgeCurb = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, stLen), goldTrimMat);
    edgeCurb.position.set(side * (slotHalfW + 0.12), deckY + 0.22, -1.6);
    const outerRail = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.10, stLen), goldTrimMat);
    outerRail.position.set(side * (slotHalfW + platW - 0.12), deckY + 1.05, -1.6);
    stationGroup.add(edgeCurb, outerRail);

    // Foundation stilts & Victorian canopy columns
    [-7.8, -1.6, 4.6].forEach((cz) => {
      const stiltH = stPos.y + 0.8;
      const stilt = new THREE.Mesh(new THREE.BoxGeometry(0.38, stiltH, 0.38), darkSteelMat);
      stilt.position.set(platCenterX + side * 0.55, deckY - stiltH * 0.5, cz);
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 4.6, 10), crimsonTrackMat);
      col.position.set(side * (slotHalfW + platW - 0.35), deckY + 2.45, cz);
      const colCap = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.46), goldTrimMat);
      colCap.position.set(side * (slotHalfW + platW - 0.35), deckY + 4.78, cz);
      stationGroup.add(stilt, col, colCap);

      // Hanging warm station lantern
      const lan = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), warmBulbMat);
      lan.position.set(side * (slotHalfW + 0.42), deckY + 3.95, cz);
      const lanStem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.65, 6), goldTrimMat);
      lanStem.position.set(side * (slotHalfW + 0.42), deckY + 4.35, cz);
      stationGroup.add(lan, lanStem);
    });
  });

  // Town-facing wooden entrance stairs descending from the inner platform (`side = -1`)
  const stairSteps = 9;
  for (let s = 0; s < stairSteps; s++) {
    const step = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.22, 0.55), timberMat);
    step.position.set(-(slotHalfW + platW + 0.55 + s * 0.42), deckY - s * 0.46, -1.6);
    step.rotation.y = Math.PI / 2;
    stationGroup.add(step);
  }

  // Grand pitched slate & snow-capped Victorian station canopy roof
  const slateMat = new THREE.MeshStandardMaterial({ color: 0x2c3c52, roughness: 0.64, metalness: 0.14 });
  const roofHalfSpan = slotHalfW + platW + 0.45;
  const roofRise = 1.95;
  const roofPitch = Math.atan2(roofRise, roofHalfSpan);
  const roofSlopeLen = roofHalfSpan / Math.cos(roofPitch);
  [-1, 1].forEach((side) => {
    const panel = new THREE.Mesh(new THREE.BoxGeometry(roofSlopeLen, 0.26, stLen + 1.4), slateMat);
    panel.position.set(side * (roofHalfSpan * 0.5), deckY + 4.78 + roofRise * 0.5, -1.6);
    panel.rotation.z = -side * roofPitch;
    const snowLayer = new THREE.Mesh(new THREE.BoxGeometry(roofSlopeLen + 0.12, 0.22, stLen + 1.5), snowCapMat);
    snowLayer.position.set(side * (roofHalfSpan * 0.5), deckY + 4.98 + roofRise * 0.5, -1.6);
    snowLayer.rotation.z = -side * roofPitch;
    stationGroup.add(panel, snowLayer);
  });
  const ridgeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, stLen + 1.6, 10), goldTrimMat);
  ridgeCap.rotation.x = Math.PI / 2;
  ridgeCap.position.set(0, deckY + 4.92 + roofRise, -1.6);
  stationGroup.add(ridgeCap);

  // Double-sided Station Signboard + Golden Station Clock mounted at front & town side
  const signMat = new THREE.MeshStandardMaterial({
    map: createStationSignTexture(),
    emissive: 0x5c2612,
    emissiveMap: createStationSignTexture(),
    emissiveIntensity: 0.45,
    roughness: 0.35
  });
  const clockMat = new THREE.MeshStandardMaterial({
    map: createStationClockTexture(),
    emissive: 0xffe2a0,
    emissiveIntensity: 0.35,
    roughness: 0.28
  });
  const signBoard = new THREE.Mesh(new THREE.BoxGeometry(6.8, 1.45, 0.24), signMat);
  signBoard.position.set(0, deckY + 5.72, 5.8);
  stationGroup.add(signBoard);
  const sideSign = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.42, 0.22), signMat);
  sideSign.rotation.y = -Math.PI / 2;
  sideSign.position.set(-(slotHalfW + platW - 0.15), deckY + 5.35, -1.6);
  stationGroup.add(sideSign);

  const clockDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.22, 20), clockMat);
  clockDisc.rotation.z = Math.PI / 2;
  clockDisc.position.set(-(slotHalfW + platW - 0.08), deckY + 6.72, -1.6);
  stationGroup.add(clockDisc);

  group.add(stationGroup);

  // 6. Bold 4-Car Articulated Crimson-Gold Sleigh Coaster Train + Cute Animal Passengers!
  const cars = [];
  const animalRiders = [];
  let ridersActive = true; // Passengers visible & waving by default so the train always feels alive!
  let rideStage = 1; // 0 = empty cruising, 1 = cute animal passengers riding, 2 = FPV riding
  const leadStarGeo = createFiveStarGeo(0.46, 0.20, 0.09);
  const wheelGeo = new THREE.CylinderGeometry(0.28, 0.28, 0.18, 14);
  const underGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffde88,
    emissive: 0xffc648,
    emissiveIntensity: 1.5,
    roughness: 0.3
  });

  function buildCoasterCar(carIdx) {
    const isLead = carIdx === 0;
    const car = new THREE.Group();

    // Sized boldly to match the wide 2.96m chrome rails!
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.28, 3.30), darkSteelMat);
    chassis.position.set(0, 0.28, 0);
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.86, 3.22), maroonCarMat);
    body.position.set(0, 0.78, 0);
    const innerCabin = new THREE.Mesh(new THREE.BoxGeometry(2.30, 0.62, 2.55), creamCarMat);
    innerCabin.position.set(0, 0.90, -0.10);
    car.add(chassis, body, innerCabin);

    // Warm undercarriage light strip & gold side trim so train pops vividly from any distance
    const glowBar = new THREE.Mesh(new THREE.BoxGeometry(2.32, 0.08, 2.75), underGlowMat);
    glowBar.position.set(0, 0.14, 0);
    car.add(glowBar);

    [-1.36, 1.36].forEach((sx) => {
      const topTrim = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 3.28), goldTrimMat);
      topTrim.position.set(sx, 1.22, 0);
      const midTrim = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.09, 3.24), goldTrimMat);
      midTrim.position.set(sx, 0.62, 0);
      car.add(topTrim, midTrim);

      // Bogie wheels straddling the wide chrome rails (`RAIL_HALF = 1.48`)
      [-1.08, 1.08].forEach((wz) => {
        const w = new THREE.Mesh(wheelGeo, chromeRailMat);
        w.rotation.z = Math.PI / 2;
        w.position.set(sx * 1.07, 0.14, wz);
        car.add(w);
      });
    });

    // High Cream Backrest & Chrome Safety Lap Bar
    const seatBack = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.96, 0.24), creamCarMat);
    seatBack.position.set(0, 1.32, -1.04);
    const lapBar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.24, 10), chromeRailMat);
    lapBar.rotation.z = Math.PI / 2;
    lapBar.position.set(0, 1.30, 0.24);
    car.add(seatBack, lapBar);

    if (isLead) {
      // Sculpted Curved Crimson-Gold Hood Cowl + Raised 3D Gold 5-Pointed Star Emblem
      const hood = new THREE.Mesh(
        new THREE.CylinderGeometry(1.30, 1.34, 1.38, 22, 1, false, 0, Math.PI),
        maroonCarMat
      );
      hood.rotation.z = Math.PI / 2;
      hood.rotation.y = Math.PI / 2;
      hood.position.set(0, 0.56, 1.54);
      car.add(hood);

      const hoodRim = new THREE.Mesh(new THREE.TorusGeometry(1.28, 0.085, 10, 26, Math.PI), goldTrimMat);
      hoodRim.position.set(0, 0.92, 1.38);
      hoodRim.rotation.x = -0.24;
      car.add(hoodRim);

      const star = new THREE.Mesh(leadStarGeo, goldTrimMat);
      star.position.set(0, 1.38, 1.84);
      star.rotation.x = -0.32;
      car.add(star);

      // Dual Bright Brass Headlights + Warm Halo Sprites
      [-0.86, 0.86].forEach((hx) => {
        const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 10), warmBulbMat);
        lamp.position.set(hx, 0.84, 2.12);
        car.add(lamp);
        if (haloTexture) {
          const hSp = new THREE.Sprite(
            new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe29a, transparent: true, opacity: 0.72, depthWrite: false })
          );
          hSp.scale.set(2.4, 2.4, 1);
          hSp.position.set(hx, 0.84, 2.28);
          car.add(hSp);
        }
      });
    }

    // Seat adorable animal buddies across all 4 cars!
    const riderHolder = new THREE.Group();
    if (carIdx === 0) {
      const r0 = buildMiniRider('paddington');
      r0.position.set(0, 0.88, -0.42);
      riderHolder.add(r0);
    } else if (carIdx === 1) {
      const r1 = buildMiniRider('fox');
      r1.position.set(-0.56, 0.88, -0.42);
      const r2 = buildMiniRider('rabbit');
      r2.position.set(0.56, 0.88, -0.42);
      riderHolder.add(r1, r2);
    } else if (carIdx === 2) {
      const r3 = buildMiniRider('squirrel');
      r3.position.set(-0.56, 0.88, -0.42);
      const r4 = buildMiniRider('gingerbread');
      r4.position.set(0.56, 0.88, -0.42);
      riderHolder.add(r3, r4);
    } else {
      const r5 = buildMiniRider('polarBear');
      r5.position.set(-0.56, 0.88, -0.42);
      const r6 = buildMiniRider('penguin');
      r6.position.set(0.56, 0.88, -0.42);
      riderHolder.add(r5, r6);
    }
    riderHolder.visible = ridersActive;
    car.add(riderHolder);
    animalRiders.push(riderHolder);

    return car;
  }

  const CAR_COUNT = 4;
  for (let c = 0; c < CAR_COUNT; c++) {
    const car = buildCoasterCar(c);
    group.add(car);
    cars.push(car);
  }
  const carSpacingU = 3.85 / totalTrackLength;

  tagInteractive(group, {
    type: 'christmasCoaster',
    label: '🎢 圣诞观光过山车（两圈穿山轨道！每30秒自动发车，双击切视角/乘车！）'
  });

  // 7. Authentic Slope/Gravity Physics + 30-Second Auto-Dispatch Schedule
  let progressU = 0.015; // Start departing the station immediately so motion is visible on load!
  let trainState = 'running'; // 'running' | 'station_wait'
  let speedMps = 14.5;
  let cycleElapsed = 0;
  let stationDwell = 0;
  let speedMultiplier = 1.0;

  const GRAVITY = 48.0;
  const DRAG = 0.022;
  const MIN_SPEED_MPS = 12.0;
  const MAX_SPEED_MPS = 58.0;
  const LIFT_SPEED_MPS = 14.5;
  const DISPATCH_PERIOD_S = 30.0;
  const MIN_STATION_WAIT_S = 4.5;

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

  function dispatchNow() {
    if (trainState === 'station_wait') {
      trainState = 'running';
      stationDwell = 0;
      cycleElapsed = 0;
      speedMps = 10.5;
      progressU = 0.002;
    }
  }

  function cycleStage() {
    rideStage = (rideStage + 1) % 3;
    if (rideStage === 1) setAnimalsSeated(true);
    else setAnimalsSeated(ridersActive);
    if (rideStage >= 1) dispatchNow();
    return rideStage;
  }

  function setStage(s) {
    rideStage = s;
    if (s >= 1) {
      setAnimalsSeated(true);
      dispatchNow();
    } else {
      setAnimalsSeated(ridersActive);
    }
  }

  function update(dt, elapsed = 0) {
    const stepDt = Math.min(dt, 0.05);
    cycleElapsed += stepDt;

    if (trainState === 'station_wait') {
      stationDwell += stepDt;
      speedMps = 0;
      progressU = 0.0;
      if (cycleElapsed >= DISPATCH_PERIOD_S && stationDwell >= MIN_STATION_WAIT_S) {
        dispatchNow();
      }
    } else {
      sampleFrame(progressU, p, t, r, uVec);
      if (progressU >= 0.02 && progressU <= 0.145 && t.y > 0.03) {
        // Steady chain-lift climb up the tall East tower
        speedMps += (LIFT_SPEED_MPS - speedMps) * Math.min(1, stepDt * 3.2);
      } else if (progressU >= 0.945) {
        // Smooth magnetic brake run into the station canopy
        const targetBrake = progressU > 0.982 ? 5.5 : 10.5;
        speedMps += (targetBrake - speedMps) * Math.min(1, stepDt * 4.5);
      } else {
        // Real gravity slope acceleration: downhill accelerates fast, uphill slows down visibly!
        const slopeAccel = -GRAVITY * t.y - DRAG * speedMps;
        speedMps = THREE.MathUtils.clamp(speedMps + slopeAccel * stepDt, MIN_SPEED_MPS, MAX_SPEED_MPS);
      }

      const du = (speedMps * speedMultiplier / totalTrackLength) * stepDt;
      const nextU = progressU + du;
      if (nextU >= 1.0) {
        progressU = 0.0;
        trainState = 'station_wait';
        stationDwell = 0;
        speedMps = 0;
      } else {
        progressU = nextU;
      }
    }

    for (let i = 0; i < cars.length; i++) {
      const cu = THREE.MathUtils.euclideanModulo(progressU - i * carSpacingU, 1);
      sampleFrame(cu, p, t, r, uVec);
      rotMat.makeBasis(r.clone().negate(), uVec, t);
      cars[i].quaternion.setFromRotationMatrix(rotMat);
      cars[i].position.copy(p).addScaledVector(uVec, 0.12);
    }

    if (ridersActive) {
      animalRiders.forEach((rh, idx) => {
        rh.position.y = Math.sin(elapsed * 5.2 + idx * 1.1) * 0.045;
        rh.rotation.z = Math.sin(elapsed * 3.4 + idx * 0.9) * 0.06;
      });
    }
  }

  function getFirstPersonCameraPose(outPos, outLook, lookYaw = 0, lookPitch = 0) {
    sampleFrame(progressU, fpvPos, fpvTan, fpvRight, fpvUp);
    outPos.copy(fpvPos).addScaledVector(fpvUp, 2.15).addScaledVector(fpvTan, -0.45);
    lookDir.copy(fpvTan).addScaledVector(fpvUp, -0.14).normalize();
    lookDir.applyAxisAngle(fpvUp, lookYaw);
    const pitchAxis = new THREE.Vector3().crossVectors(lookDir, fpvUp).normalize();
    lookDir.applyAxisAngle(pitchAxis, THREE.MathUtils.clamp(lookPitch, -0.92, 0.55));
    outLook.copy(outPos).addScaledVector(lookDir, 14.0);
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
    getSpeedMultiplier: () => speedMultiplier,
    getTelemetry: () => ({
      state: trainState,
      speedMps: Number(speedMps.toFixed(2)),
      progressU: Number(progressU.toFixed(4)),
      cycleElapsed: Number(cycleElapsed.toFixed(1)),
      trackLengthM: Number(totalTrackLength.toFixed(1))
    })
  };
}
