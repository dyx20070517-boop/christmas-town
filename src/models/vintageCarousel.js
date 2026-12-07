import * as THREE from 'three';
import { createMiniAnimalActor } from './fairyLampVillage.js?v=202612080135';
import { tagEditable, tagInteractive } from './helpers.js?v=202612071825';
import { getSnowDustingMat } from './proModelingKit.js?v=202612080135';

function createCarouselCanopyTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  const stripes = 12;
  const sw = 512 / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#7d1620' : '#f2ece1';
    ctx.fillRect(i * sw, 0, sw + 1, 256);
    // Gold trim seam between each red & cream gore
    ctx.fillStyle = '#c89b3c';
    ctx.fillRect(i * sw, 0, 4, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createAmberReliefTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#3b240c';
  ctx.fillRect(0, 0, 512, 128);
  const panels = 12;
  const pw = 512 / panels;
  for (let i = 0; i < panels; i++) {
    const x = i * pw + 4;
    const g = ctx.createRadialGradient(x + pw * 0.42, 64, 4, x + pw * 0.42, 64, pw * 0.5);
    g.addColorStop(0, '#fff2b0');
    g.addColorStop(0.55, '#ffb830');
    g.addColorStop(1, '#a85a10');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(x, 16, pw - 8, 96, 14);
    ctx.fill();
    ctx.strokeStyle = '#6b4214';
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMiniatureSantaRider() {
  const g = new THREE.Group();
  const red = new THREE.MeshStandardMaterial({ color: 0xcc222e, roughness: 0.58 });
  const white = new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.8 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xffd2b5, roughness: 0.55 });
  const black = new THREE.MeshStandardMaterial({ color: 0x1b1d24, roughness: 0.35 });
  const gold = new THREE.MeshStandardMaterial({ color: 0xffd258, metalness: 0.8, roughness: 0.25 });

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), red);
  belly.position.y = 0.22;
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.024, 6, 14), black);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 0.19;
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.03), gold);
  buckle.position.set(0, 0.19, 0.18);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), skin);
  head.position.y = 0.46;
  const beard = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), white);
  beard.scale.set(1.0, 1.15, 0.72);
  beard.position.set(0, 0.39, 0.085);
  const hat = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.26, 10), red);
  hat.position.set(0, 0.65, -0.02);
  hat.rotation.x = -0.18;
  const brim = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.032, 6, 14), white);
  brim.rotation.x = Math.PI / 2;
  brim.position.y = 0.54;
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), white);
  pom.position.set(0, 0.77, -0.06);

  [-0.17, 0.17].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.16, 4, 8), red);
    arm.position.set(ax, 0.32, 0.06);
    arm.rotation.z = ax > 0 ? -0.9 : 0.9;
    arm.rotation.x = -0.45;
    g.add(arm);
  });
  g.add(belly, belt, buckle, head, beard, hat, brim, pom);
  return g;
}

function createCarouselMount(variantIdx) {
  const m = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xdfb248, roughness: 0.28, metalness: 0.82 });
  const saddleMat = new THREE.MeshStandardMaterial({ color: 0x1d5c42, roughness: 0.55 });
  const crimsonMat = new THREE.MeshStandardMaterial({ color: 0x9e1b28, roughness: 0.45 });

  if (variantIdx === 5) {
    // Vintage Emerald & Gold Carousel Sleigh Carriage (Image 3 left side!)
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.68), saddleMat);
    body.position.y = 0.16;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.36), crimsonMat);
    seat.position.set(0, 0.26, -0.08);
    const runnerL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.76), goldMat);
    runnerL.position.set(-0.2, 0.02, 0);
    const runnerR = runnerL.clone();
    runnerR.position.x = 0.2;
    m.add(body, seat, runnerL, runnerR);
    return m;
  }

  const colors = [0xfbf8f2, 0xd9a148, 0xf2f7fc, 0x26262a, 0x5c3420];
  const bodyColor = colors[variantIdx % colors.length];
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.42 });

  // Sculpted galloping animal torso, arched neck, head & legs!
  const barrel = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.38, 8, 12), bodyMat);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.y = 0.34;
  const neck = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.22, 6, 10), bodyMat);
  neck.position.set(0, 0.5, 0.22);
  neck.rotation.x = 0.45;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), bodyMat);
  head.scale.set(0.85, 0.9, 1.38);
  head.position.set(0, 0.62, 0.34);
  const saddle = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.16, 12), variantIdx % 2 === 0 ? saddleMat : crimsonMat);
  saddle.rotation.x = Math.PI / 2;
  saddle.position.y = 0.36;
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.24, 7), goldMat);
  tail.position.set(0, 0.32, -0.32);
  tail.rotation.x = -0.6;
  m.add(barrel, neck, head, saddle, tail);

  // 4 Galloping legs
  [
    [-0.1, 0.16, 0.18, -0.42],
    [0.1, 0.16, 0.18, -0.25],
    [-0.1, 0.16, -0.18, 0.35],
    [0.1, 0.16, -0.18, 0.22]
  ].forEach(([lx, ly, lz, rx]) => {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.22, 4, 8), bodyMat);
    leg.position.set(lx, ly, lz);
    leg.rotation.x = rx;
    m.add(leg);
  });

  // Lion mane for variant 1
  if (variantIdx === 1) {
    const mane = new THREE.Mesh(
      new THREE.TorusGeometry(0.13, 0.055, 8, 12),
      new THREE.MeshStandardMaterial({ color: 0x8f521e, roughness: 0.85 })
    );
    mane.position.set(0, 0.56, 0.26);
    m.add(mane);
  }
  return m;
}

/**
 * Builds Image 3's Heirloom Vintage Illuminated Carousel (for both Town behind Snow Cedars & Cozy Cabin!)
 * Double-click state machine:
 *  - Stage 0: Calm glowing display
 *  - Stage 1 (1st dblclick): Merry spinning + Santa & Gingerbread (town) or Cute Animals (cabin) hop on!
 *  - Stage 2 (2nd dblclick): First-Person Seated Ride on the spinning carousel!
 *  - Stage 0 (3rd dblclick): Exit First-Person Ride!
 */
export function createVintageCarousel({
  scale = 1.0,
  mode = 'town', // 'town' | 'cabin'
  haloTexture = null
} = {}) {
  const group = new THREE.Group();
  const mahoganyMat = new THREE.MeshStandardMaterial({ color: 0x4a1d14, roughness: 0.42, metalness: 0.15 });
  const antiqueGoldMat = new THREE.MeshStandardMaterial({ color: 0xcfa042, roughness: 0.26, metalness: 0.85 });
  const brassPoleMat = new THREE.MeshStandardMaterial({ color: 0xe6be5c, roughness: 0.22, metalness: 0.9 });
  const warmLedMat = new THREE.MeshStandardMaterial({
    color: 0xfff2ba,
    emissive: 0xffb838,
    emissiveIntensity: 2.3,
    roughness: 0.15
  });

  // 1. Stepped Deep-Mahogany & Gold Double-Tier Circular Base (Image 3!)
  const baseBot = new THREE.Mesh(new THREE.CylinderGeometry(2.38, 2.48, 0.26, 36), mahoganyMat);
  baseBot.position.y = 0.13;
  baseBot.receiveShadow = true;
  const baseMid = new THREE.Mesh(new THREE.CylinderGeometry(2.14, 2.24, 0.22, 36), mahoganyMat);
  baseMid.position.y = 0.36;
  const goldDeck = new THREE.Mesh(new THREE.CylinderGeometry(2.04, 2.08, 0.08, 36), antiqueGoldMat);
  goldDeck.position.y = 0.51;
  const goldTrim1 = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.036, 8, 36), antiqueGoldMat);
  goldTrim1.rotation.x = Math.PI / 2;
  goldTrim1.position.y = 0.25;
  group.add(baseBot, baseMid, goldDeck, goldTrim1);

  // 36 Glowing Marquee Bulbs encircling the mahogany base (Image 3 signature!)
  const ledBulbs = [];
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.042, 6, 6), warmLedMat);
    bulb.position.set(Math.cos(a) * 2.34, 0.29, Math.sin(a) * 2.34);
    group.add(bulb);
    ledBulbs.push(bulb);
  }

  // 2. Rotating Turntable Assembly (Column, 6 Poles + Bobbing Mounts, Canopy & Riders!)
  const turntable = new THREE.Group();
  turntable.position.y = 0.55;
  group.add(turntable);

  // Central Antique-Gold Mirror Column
  const centerCol = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 2.15, 16), antiqueGoldMat);
  centerCol.position.y = 1.08;
  turntable.add(centerCol);

  // Vertical warm light strips on center column
  for (let c = 0; c < 6; c++) {
    const a = (c / 6) * Math.PI * 2;
    for (let k = 0; k < 5; k++) {
      const stripBulb = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), warmLedMat);
      stripBulb.position.set(Math.cos(a) * 0.5, 0.32 + k * 0.34, Math.sin(a) * 0.5);
      turntable.add(stripBulb);
    }
  }

  // 3. Red-and-Cream Striped Conical Canopy + Glowing Amber Relief Cornice (Image 3!)
  const canopyTex = createCarouselCanopyTexture();
  const reliefTex = createAmberReliefTexture();

  const cornice = new THREE.Mesh(
    new THREE.CylinderGeometry(2.36, 2.32, 0.52, 24, 1, true),
    new THREE.MeshStandardMaterial({
      map: reliefTex,
      emissive: 0xffa824,
      emissiveMap: reliefTex,
      emissiveIntensity: 1.35,
      roughness: 0.35,
      side: THREE.DoubleSide
    })
  );
  cornice.position.y = 2.28;
  turntable.add(cornice);

  // Upper & lower antique-gold scalloped crown rings around cornice
  [2.02, 2.54].forEach((ry) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.048, 8, 36), antiqueGoldMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    turntable.add(ring);
  });

  // Conical Red & Cream Striped Tent Roof
  const canopyCone = new THREE.Mesh(
    new THREE.ConeGeometry(2.42, 1.38, 24),
    new THREE.MeshStandardMaterial({ map: canopyTex, roughness: 0.44 })
  );
  canopyCone.position.y = 3.22;
  canopyCone.castShadow = true;
  turntable.add(canopyCone);

  // Gold Apex Finial Spire
  const finialBase = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), antiqueGoldMat);
  finialBase.position.y = 3.92;
  const finialTip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.32, 10), antiqueGoldMat);
  finialTip.position.y = 4.16;
  turntable.add(finialBase, finialTip);

  // Warm fairy light bulbs running along the 12 canopy ribs!
  for (let r = 0; r < 12; r++) {
    const a = (r / 12) * Math.PI * 2;
    for (let s = 0; s < 4; s++) {
      const t = s / 4;
      const rad = THREE.MathUtils.lerp(2.38, 0.32, t);
      const ly = THREE.MathUtils.lerp(2.56, 3.82, t);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.036, 6, 6), warmLedMat);
      b.position.set(Math.cos(a) * rad, ly, Math.sin(a) * rad);
      turntable.add(b);
    }
  }

  // Winter sculpted snow rim on outdoor town carousel canopy!
  if (mode === 'town') {
    const snowRim = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.09, 8, 30), getSnowDustingMat());
    snowRim.rotation.x = Math.PI / 2;
    snowRim.scale.set(1, 1, 0.65);
    snowRim.position.y = 2.58;
    turntable.add(snowRim);
  }

  // 4. Six Brass Poles + Sculpted Bobbing Mounts + Riders + First-Person Seat Camera Anchor!
  const mounts = [];
  const riders = [];
  let fpSeatMount = null;

  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const rad = 1.48;
    const px = Math.cos(ang) * rad;
    const pz = Math.sin(ang) * rad;

    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 2.08, 8), brassPoleMat);
    pole.position.set(px, 1.04, pz);
    turntable.add(pole);

    const mountHolder = new THREE.Group();
    mountHolder.position.set(px, 0.25, pz);
    // Face tangent direction of clockwise spin
    mountHolder.rotation.y = -ang;

    const mount = createCarouselMount(i);
    mountHolder.add(mount);

    // First-person camera anchor on Mount #0 (sits right on the horse looking forward along the spin!)
    if (i === 0) {
      fpSeatMount = mountHolder;
    }

    // Attach Riders (initially hidden until Stage >= 1!)
    if (mode === 'town') {
      if (i === 1) {
        const santa = createMiniatureSantaRider();
        santa.scale.setScalar(1.05);
        santa.position.set(0, 0.42, -0.02);
        santa.visible = false;
        mountHolder.add(santa);
        riders.push(santa);
      } else if (i === 3) {
        const ginger = createMiniAnimalActor('gingerbread');
        ginger.scale.setScalar(1.45);
        ginger.position.set(0, 0.40, -0.02);
        ginger.visible = false;
        mountHolder.add(ginger);
        riders.push(ginger);
      } else if (i === 4) {
        const santa2 = createMiniatureSantaRider();
        santa2.scale.setScalar(0.95);
        santa2.position.set(0, 0.42, -0.02);
        santa2.visible = false;
        mountHolder.add(santa2);
        riders.push(santa2);
      }
    } else {
      // Cabin Mini Carousel: 4 adorable miniature animals come play!
      const cabinSpecies = ['squirrel', 'bear', 'rabbit', 'gingerbread'];
      if (i >= 1 && i <= 4) {
        const critter = createMiniAnimalActor(cabinSpecies[i - 1]);
        critter.scale.setScalar(1.45);
        critter.position.set(0, 0.40, -0.02);
        critter.visible = false;
        mountHolder.add(critter);
        riders.push(critter);
      }
    }

    turntable.add(mountHolder);
    mounts.push({ holder: mountHolder, phase: i * 1.05 });
  }

  // Warm ambient carousel glow light
  const glowLight = new THREE.PointLight(0xffbd52, mode === 'town' ? 3.2 : 1.8, mode === 'town' ? 14 : 6.5, 1.5);
  glowLight.position.set(0, 2.0, 0);
  group.add(glowLight);

  if (haloTexture) {
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTexture,
        color: 0xffd274,
        transparent: true,
        opacity: 0.48,
        depthWrite: false
      })
    );
    halo.scale.set(4.6, 4.6, 1);
    halo.position.set(0, 2.2, 0);
    group.add(halo);
  }

  group.scale.setScalar(scale);

  // Tag for editing & 3-stage double-click!
  const typeTag = mode === 'town' ? 'townCarousel' : 'cabinCarousel';
  const titleLabel =
    mode === 'town'
      ? '🎠 复古鎏金旋转木马（第1次双击：圣诞老人与姜饼人来玩｜第2次双击：第一视角乘坐｜第3次双击：退出）'
      : '🎠 温暖小屋迷你旋转木马（第1次双击：小动物来玩｜第2次双击：第一视角乘坐｜第3次双击：退出）';
  tagEditable(group, mode === 'town' ? '🎠 小镇旋转木马' : '🎠 迷你旋转木马');
  tagInteractive(group, { type: typeTag, label: titleLabel });

  // 3-Stage State Machine
  const state = {
    stage: 0, // 0 = idle, 1 = spinning with riders, 2 = first-person riding
    spinSpeed: 0.14
  };

  function cycleStage() {
    state.stage = (state.stage + 1) % 3;
    const showRiders = state.stage >= 1;
    riders.forEach((r) => {
      r.visible = showRiders;
    });
    return state.stage;
  }

  function exitFirstPerson() {
    if (state.stage === 2) {
      state.stage = 0;
      riders.forEach((r) => {
        r.visible = false;
      });
    }
  }

  const _localEye = new THREE.Vector3();
  const _localLook = new THREE.Vector3();

  function getFirstPersonCameraPose(outPos, outLook) {
    if (state.stage !== 2 || !fpSeatMount) return false;
    group.updateMatrixWorld(true);
    // Seated comfortably on Mount #0 looking slightly outward & forward across the scenic view!
    _localEye.set(0.05, 0.92, -0.05);
    _localLook.set(0.65, 0.84, 2.8);
    outPos.copy(_localEye).applyMatrix4(fpSeatMount.matrixWorld);
    outLook.copy(_localLook).applyMatrix4(fpSeatMount.matrixWorld);
    return true;
  }

  function update(dt, elapsed) {
    const targetSpeed = state.stage === 0 ? 0.12 : state.stage === 1 ? 0.92 : 0.56;
    state.spinSpeed += (targetSpeed - state.spinSpeed) * Math.min(1, dt * 3.5);
    turntable.rotation.y += dt * state.spinSpeed;

    const bobAmp = state.stage === 0 ? 0.04 : 0.16;
    for (const m of mounts) {
      m.holder.position.y = 0.30 + Math.sin(elapsed * (state.stage === 0 ? 1.5 : 3.4) + m.phase) * bobAmp;
    }

    // Riders wave cheerfully while riding!
    if (state.stage >= 1) {
      riders.forEach((r, idx) => {
        if (r.userData.armL && r.userData.armR) {
          r.userData.armL.rotation.z = 1.9 + Math.sin(elapsed * 7 + idx) * 0.35;
          r.userData.armR.rotation.z = -1.9 - Math.sin(elapsed * 7 + idx) * 0.35;
        }
      });
    }

    // Subtle festive shimmer on carousel warm lighting
    glowLight.intensity = (mode === 'town' ? 3.2 : 1.8) + Math.sin(elapsed * 4.5) * 0.32;
  }

  return {
    group,
    state,
    cycleStage,
    exitFirstPerson,
    getFirstPersonCameraPose,
    update
  };
}
