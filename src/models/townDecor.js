import * as THREE from 'three';
import {
  createCandyStripeTexture,
  createCobbleSnowTexture,
  createPastelScarfTexture,
  createSparklingSnowTexture,
  createStarrySkyTexture
} from '../textures.js';
import { createFairyPineTree, mergeStaticMeshes, tagInteractive } from './helpers.js';

export function createTownDecor(haloTexture, snowTexture) {
  const group = new THREE.Group();

  // Starry twilight aurora sky dome
  const skyTex = createStarrySkyTexture();
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(260, 36, 24),
    new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide })
  );
  group.add(skyDome);

  // Full moon in the winter sky
  const moon = new THREE.Mesh(
    new THREE.SphereGeometry(5.5, 24, 24),
    new THREE.MeshBasicMaterial({ color: 0xfff5d4 })
  );
  moon.position.set(-45, 58, -85);
  group.add(moon);
  if (haloTexture) {
    const moonHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTexture,
        color: 0xffe9a6,
        transparent: true,
        opacity: 0.5,
        depthWrite: false
      })
    );
    moonHalo.scale.set(28, 28, 1);
    moonHalo.position.copy(moon.position);
    group.add(moonHalo);
  }

  // Sculpted, thick undulating crystalline snow landscape (real snowdrifts & rolling hills OUTSIDE the town plaza!)
  const sparklingSnowTex = createSparklingSnowTexture();
  const outerSnowMat = new THREE.MeshStandardMaterial({
    map: sparklingSnowTex,
    color: 0xeef5ff,
    roughness: 0.46,
    metalness: 0.08
  });
  const snowMat = outerSnowMat;

  // Thick contoured snowy terrain mesh (flat under walkable town plaza, plush rolling snowdrifts & hills around it!)
  const terrainGeo = new THREE.PlaneGeometry(78, 72, 72, 68);
  terrainGeo.rotateX(-Math.PI / 2);
  const tPos = terrainGeo.attributes.position;
  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i);
    const z = tPos.getZ(i) - 5.5;
    tPos.setZ(i, z);

    // Compute radial distance from central walkable plaza
    const plazaDist = Math.hypot(x / 14.5, (z + 1.5) / 12.2);
    let y = 0;

    // Gentle natural snowy slope rising smoothly underneath & behind the Rear Row (z < -13.5)!
    if (z < -13.5) {
      const slopeT = Math.min(1, (-13.5 - z) / 4.8);
      const smoothSlope = slopeT * slopeT * (3 - 2 * slopeT);
      y = smoothSlope * 2.55;
      // Behind the rear row (z < -21), rise gently into soft rolling snowy hills framing the skyline!
      if (z < -20.5) {
        const backT = Math.min(1, (-20.5 - z) / 14.0);
        y += backT * 3.8 + Math.sin(x * 0.16) * 0.75 * backT + Math.cos(x * 0.09 + z * 0.1) * 0.6 * backT;
      }
    } else if (plazaDist > 0.92) {
      // Soft natural undulating snowdrifts around the left, right & front outer snowfields (never flat!)
      const edgeT = Math.min(1, (plazaDist - 0.92) / 0.55);
      const driftWave =
        0.55 +
        Math.sin(x * 0.24 + z * 0.18) * 0.38 +
        Math.cos(x * 0.14 - z * 0.26) * 0.32;
      y = edgeT * edgeT * Math.max(0.12, driftWave * 1.15);
    }

    tPos.setY(i, y);
  }
  terrainGeo.computeVertexNormals();
  const snowTerrain = new THREE.Mesh(terrainGeo, outerSnowMat);
  snowTerrain.receiveShadow = true;
  group.add(snowTerrain);

  // Organic, irregular hand-shaped cobblestone plaza (NO rigid circle or boxy rectangle!)
  const cobbleTex = createCobbleSnowTexture();
  cobbleTex.repeat.set(0.22, 0.22);
  const plazaShape = new THREE.Shape();
  const plazaPts = [
    [-11.8, -4.8], [-12.6, -1.2], [-11.2, 3.8], [-8.4, 7.6],
    [-3.2, 9.8], [2.4, 9.2], [7.8, 7.4], [11.6, 3.6],
    [12.4, -1.4], [11.4, -5.2], [8.8, -8.8], [4.6, -11.4],
    [0.0, -12.2], [-4.8, -11.2], [-9.0, -8.6]
  ];
  plazaShape.moveTo(plazaPts[0][0], plazaPts[0][1]);
  for (let i = 0; i < plazaPts.length; i++) {
    const cur = plazaPts[i];
    const next = plazaPts[(i + 1) % plazaPts.length];
    const midX = (cur[0] + next[0]) * 0.5;
    const midY = (cur[1] + next[1]) * 0.5;
    plazaShape.quadraticCurveTo(cur[0], cur[1], midX, midY);
  }
  plazaShape.closePath();

  const plazaGeo = new THREE.ExtrudeGeometry(plazaShape, { depth: 0.06, bevelEnabled: false, curveSegments: 24 });
  plazaGeo.rotateX(Math.PI / 2);
  const plazaPath = new THREE.Mesh(
    plazaGeo,
    new THREE.MeshStandardMaterial({ map: cobbleTex, roughness: 0.86, metalness: 0.04 })
  );
  plazaPath.position.set(0, 0.065, 0);
  plazaPath.receiveShadow = true;
  group.add(plazaPath);

  // Twinkling ice-crystal sparkles resting on the contoured outer snowdrifts (Image 4!)
  const glintCount = 460;
  const glintPos = new Float32Array(glintCount * 3);
  for (let i = 0; i < glintCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = 13.8 + Math.random() * 19.0;
    const gx = Math.cos(a) * r;
    const gz = Math.sin(a) * r - 4.5;
    const gy = gz < -14 ? 2.5 : 0.45 + Math.sin(gx * 0.24 + gz * 0.18) * 0.3;
    glintPos[i * 3] = gx;
    glintPos[i * 3 + 1] = gy + 0.18;
    glintPos[i * 3 + 2] = gz;
  }
  const glintGeo = new THREE.BufferGeometry();
  glintGeo.setAttribute('position', new THREE.BufferAttribute(glintPos, 3));
  const groundGlints = new THREE.Points(
    glintGeo,
    new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.22,
      transparent: true,
      opacity: 0.84,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  group.add(groundGlints);

  // Frozen ice skating pond in the front-right corner
  const pond = new THREE.Mesh(
    new THREE.CylinderGeometry(2.8, 2.8, 0.08, 28),
    new THREE.MeshPhysicalMaterial({
      color: 0x99d6ff,
      roughness: 0.12,
      metalness: 0.1,
      clearcoat: 1
    })
  );
  pond.scale.set(1.3, 1, 0.85);
  pond.position.set(6.5, 0.05, 7.2);
  pond.receiveShadow = true;
  group.add(pond);

  // Ring of snow-dusted Alpine Snow Cedars framing the sides & front (rear arc is now the European Christmas Street!)
  const treeCoords = [
    [-16.2, -4.5, 5.2],
    [16.2, -4.5, 5.4],
    [14.4, 2.8, 4.8],
    [-14.2, 2.8, 4.6],
    [-12.2, 8.6, 4.9],
    [11.4, 9.2, 4.4]
  ];
  treeCoords.forEach(([tx, tz, th]) => {
    const pine = createFairyPineTree({ height: th, radius: th * 0.34, layers: 4 });
    pine.position.set(tx, 0, tz);
    group.add(pine);
  });

  // Glowing Victorian streetlamps with holly wreaths
  const lampMat = new THREE.MeshStandardMaterial({ color: 0x202636, roughness: 0.45, metalness: 0.6 });
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xffe49e,
    emissive: 0xffb845,
    emissiveIntensity: 2.0
  });
  const lampPositions = [
    [-2.5, 4.2],
    [3.1, 4.6],
    [-8.2, 2.6],
    [9.4, -1.2],
    [1.6, 9.2]
  ];
  lampPositions.forEach(([lx, lz], idx) => {
    const lamp = new THREE.Group();
    lamp.position.set(lx, 0, lz);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 2.7, 10), lampMat);
    post.position.y = 1.35;
    post.castShadow = true;
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.14, 0.38, 6), bulbMat);
    head.position.y = 2.78;
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.22, 6), lampMat);
    cap.position.y = 3.06;
    const wreath = new THREE.Mesh(
      new THREE.TorusGeometry(0.14, 0.04, 8, 12),
      new THREE.MeshStandardMaterial({ color: 0x1f6e42 })
    );
    wreath.position.set(0, 2.25, 0.08);
    lamp.add(post, head, cap, wreath);

    if (idx < 3) {
      const pt = new THREE.PointLight(0xffcb74, 2.2, 9.5, 1.6);
      pt.position.y = 2.8;
      lamp.add(pt);
    }
    if (haloTexture) {
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTexture,
          color: 0xffd578,
          transparent: true,
          opacity: 0.65,
          depthWrite: false
        })
      );
      halo.scale.set(1.8, 1.8, 1);
      halo.position.y = 2.78;
      lamp.add(halo);
    }
    group.add(lamp);
  });

  // =========================================================================
  // IMAGE-3 KAWAII SNOWMEN (ALL Town Snowmen unified to Image 3's adorable design:
  // Red Santa beanie with white vertical-ribbed cuff & pom-pom, wavy-striped red scarf,
  // golden-yellow oval button nose, 2 mint-green belly buttons, twig arms, gift & shovel!)
  // =========================================================================
  function createWavyRedScarfTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#cf3232';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#fff9f0';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    [32, 92].forEach((wy) => {
      ctx.beginPath();
      for (let x = 0; x <= 256; x += 8) {
        const y = wy + Math.sin((x / 256) * Math.PI * 8) * 14;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    });
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createRibbedCuffTexture() {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 64;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fffaf4';
    ctx.fillRect(0, 0, 256, 64);
    ctx.strokeStyle = '#633c2e';
    ctx.lineWidth = 5;
    for (let x = 12; x < 256; x += 22) {
      ctx.beginPath();
      ctx.moveTo(x, 12);
      ctx.lineTo(x, 52);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const wavyScarfTex = createWavyRedScarfTexture();
  const ribbedCuffTex = createRibbedCuffTexture();

  function makeSnowman(x, z, rotY) {
    const sm = new THREE.Group();
    sm.position.set(x, 0, z);
    sm.rotation.y = rotY;

    const snowWhiteMat = new THREE.MeshStandardMaterial({ color: 0xfffcf8, roughness: 0.86 });
    const eyeDarkMat = new THREE.MeshStandardMaterial({ color: 0x47281e, roughness: 0.45 });
    const yellowNoseMat = new THREE.MeshStandardMaterial({ color: 0xe6a832, roughness: 0.48 });
    const twigBrownMat = new THREE.MeshStandardMaterial({ color: 0x994c24, roughness: 0.84 });
    const redHatMat = new THREE.MeshStandardMaterial({ color: 0xd43836, roughness: 0.82 });
    const cuffMat = new THREE.MeshStandardMaterial({ map: ribbedCuffTex, roughness: 0.86 });
    const scarfMat = new THREE.MeshStandardMaterial({ map: wavyScarfTex, roughness: 0.8 });
    const mintBtnMat = new THREE.MeshStandardMaterial({ color: 0x8ad2a2, roughness: 0.52 });

    // Plump kawaii round belly + round head (Image 3!)
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.64, 22, 18), snowWhiteMat);
    belly.scale.set(1.06, 0.88, 1.0);
    belly.position.y = 0.52;
    belly.castShadow = true;
    sm.add(belly);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.45, 22, 18), snowWhiteMat);
    head.scale.set(1.08, 0.92, 0.98);
    head.position.y = 1.24;
    head.castShadow = true;
    sm.add(head);

    // Cute tiny dark-brown dot eyes & golden-yellow oval button nose (Image 3!)
    [-0.145, 0.145].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 10), eyeDarkMat);
      eye.scale.set(0.9, 1.15, 0.65);
      eye.position.set(ex, 1.28, 0.42);
      sm.add(eye);
    });
    const ovalNose = new THREE.Mesh(new THREE.SphereGeometry(0.056, 12, 10), yellowNoseMat);
    ovalNose.scale.set(1.38, 0.82, 0.95);
    ovalNose.position.set(0, 1.21, 0.445);
    sm.add(ovalNose);

    // Red knitted Santa beanie with white vertical-ribbed cuff & fluffy pom-pom (Image 3!)
    const hatGroup = new THREE.Group();
    hatGroup.position.set(0, 1.56, 0);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.095, 10, 22), cuffMat);
    cuff.rotation.x = Math.PI / 2;
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.35, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), redHatMat);
    dome.scale.set(1.0, 1.32, 1.0);
    dome.position.y = 0.03;
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 10), snowWhiteMat);
    pom.position.set(0.04, 0.5, 0);
    hatGroup.add(cuff, dome, pom);
    sm.add(hatGroup);

    // Bright red scarf with white wavy zig-zag stripes + two hanging tails on the left (Image 3!)
    const scarfCollar = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.125, 12, 24), scarfMat);
    scarfCollar.rotation.x = Math.PI / 2;
    scarfCollar.position.y = 0.95;
    const scarfTail1 = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.46, 0.08), scarfMat);
    scarfTail1.position.set(-0.28, 0.68, 0.38);
    scarfTail1.rotation.z = -0.22;
    const scarfTail2 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.36, 0.075), scarfMat);
    scarfTail2.position.set(-0.46, 0.72, 0.28);
    scarfTail2.rotation.z = -0.52;
    sm.add(scarfCollar, scarfTail1, scarfTail2);

    // Two soft mint-green round buttons down the tummy (Image 3!)
    [0.64, 0.42].forEach((by) => {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), mintBtnMat);
      btn.scale.set(1.0, 1.0, 0.45);
      btn.position.set(0, by, 0.61);
      sm.add(btn);
    });

    // Warm brown forked twig arms raised happily on both sides (Image 3!)
    [-1, 1].forEach((side) => {
      const armGroup = new THREE.Group();
      armGroup.position.set(side * 0.56, 0.84, 0.05);
      const branch = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.28, 6, 10), twigBrownMat);
      branch.rotation.z = side * -1.12;
      branch.position.set(side * 0.14, 0.06, 0);
      const twigTop = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 0.11, 4, 8), twigBrownMat);
      twigTop.rotation.z = side * -0.45;
      twigTop.position.set(side * 0.28, 0.17, 0);
      const twigMid = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.1, 4, 8), twigBrownMat);
      twigMid.rotation.z = side * -1.18;
      twigMid.position.set(side * 0.31, 0.09, 0.02);
      armGroup.add(branch, twigTop, twigMid);
      sm.add(armGroup);
    });

    // Cute tiny red-and-gold gift box + miniature snow shovel sitting beside the snowman (Image 3!)
    const miniGift = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.24, 0.28), redHatMat);
    miniGift.position.set(-0.56, 0.12, 0.48);
    const miniGiftRib = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.26, 0.3), yellowNoseMat);
    miniGiftRib.position.set(-0.56, 0.12, 0.48);
    const shovelBlade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.03, 12),
      new THREE.MeshStandardMaterial({ color: 0xbce0f5, roughness: 0.45 })
    );
    shovelBlade.position.set(0.56, 0.09, 0.46);
    shovelBlade.rotation.x = 1.25;
    const shovelHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.26, 6), snowWhiteMat);
    shovelHandle.position.set(0.56, 0.24, 0.44);
    sm.add(miniGift, miniGiftRib, shovelBlade, shovelHandle);

    tagInteractive(sm, {
      type: 'decorToast',
      message: '⛄ 红帽波浪围巾小雪人举起树枝小手向你挥舞：“Merry Christmas！圣诞快乐呀～”'
    });
    group.add(sm);
    return sm;
  }
  const snowman1 = makeSnowman(8.9, 4.9, -0.75);
  const snowman2 = makeSnowman(-3.2, -4.4, 0.35);

  // Candy cane fence posts flanking the Gingerbread House path
  const candyTex = createCandyStripeTexture('#d92c38', '#fffaf2');
  const candyMat = new THREE.MeshStandardMaterial({ map: candyTex, roughness: 0.3 });
  [
    [-2.2, 2.3],
    [2.2, 2.3],
    [-2.5, 3.6],
    [2.5, 3.6]
  ].forEach(([cx, cz]) => {
    const cane = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.9, 10), candyMat);
    cane.position.set(cx, 0.45, cz);
    cane.castShadow = true;
    const top = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.075, 8, 12, Math.PI), candyMat);
    top.position.set(cx + 0.12, 0.9, cz);
    group.add(cane, top);
  });

  // Santa's Red Mailbox + Nutcracker Guard
  const mailbox = new THREE.Group();
  mailbox.position.set(-2.3, 0, 5.2);
  const mbPost = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.1, 1.1, 10),
    new THREE.MeshStandardMaterial({ color: 0x1c6943 })
  );
  mbPost.position.y = 0.55;
  const mbBox = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.48, 0.55),
    new THREE.MeshStandardMaterial({ color: 0xd62d38, roughness: 0.4 })
  );
  mbBox.position.y = 1.25;
  mbBox.castShadow = true;
  mailbox.add(mbPost, mbBox);
  tagInteractive(mailbox, {
    type: 'decorToast',
    message: '📮 寄往北极的圣诞邮筒：里面已经塞满了小镇居民的心愿信件！'
  });
  group.add(mailbox);

  // =========================================================================
  // 4 ARTISAN NUTCRACKER MUSICIANS (Front Promenade -> Click to March Around Town!)
  // Instruments: 0 = Snare Drum, 1 = Golden Trumpet, 2 = Brass Cymbals, 3 = French Horn
  // =========================================================================
  const paradeGroup = new THREE.Group();
  const drumMat = new THREE.MeshStandardMaterial({ color: 0xf8ebcc, roughness: 0.38 });
  const drumRimMat = new THREE.MeshStandardMaterial({ color: 0xc2222d, roughness: 0.4 });
  const goldTrimMat = new THREE.MeshStandardMaterial({ color: 0xffd560, metalness: 0.85, roughness: 0.2 });
  const coatMat = new THREE.MeshStandardMaterial({ color: 0xc4232e, roughness: 0.42 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e3875, roughness: 0.58 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x171a26, roughness: 0.35 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xffd2b5, roughness: 0.55 });
  const whiteHairMat = new THREE.MeshStandardMaterial({ color: 0xfff8f0, roughness: 0.85 });

  const INSTRUMENT_NAMES = ['小军鼓', '金色小号', '铜钹', '金色圆号'];
  const musicians = [];

  for (let i = 0; i < 4; i++) {
    const soldier = new THREE.Group();
    const homePos = new THREE.Vector3(-1.65 + i * 1.1, 0, 7.15);
    soldier.position.copy(homePos);
    soldier.rotation.y = 0;

    // Articulated marching legs & glossy boots
    const makeLeg = (lx) => {
      const pivot = new THREE.Group();
      pivot.position.set(lx, 0.52, 0);
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.054, 0.26, 10), pantsMat);
      thigh.position.y = -0.13;
      const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.068, 0.26, 10), bootMat);
      boot.position.y = -0.38;
      const toe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.07, 0.14), bootMat);
      toe.position.set(0, -0.48, 0.03);
      pivot.add(thigh, boot, toe);
      soldier.add(pivot);
      return pivot;
    };
    const leftLeg = makeLeg(-0.085);
    const rightLeg = makeLeg(0.085);

    // Tailored uniform torso, gold epaulettes, belt & brass chest braids
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.19, 0.52, 14), coatMat);
    torso.position.y = 0.78;
    torso.castShadow = true;
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.028, 8, 16), bootMat);
    belt.rotation.x = Math.PI / 2;
    belt.position.y = 0.62;
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.065, 0.03), goldTrimMat);
    buckle.position.set(0, 0.62, 0.195);
    soldier.add(torso, belt, buckle);

    [-0.19, 0.19].forEach((ex) => {
      const ep = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 8), goldTrimMat);
      ep.scale.set(1.2, 0.55, 0.9);
      ep.position.set(ex, 1.02, 0);
      soldier.add(ep);
    });
    for (let b = 0; b < 3; b++) {
      const braid = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.028, 0.035), goldTrimMat);
      braid.position.set(0, 0.74 + b * 0.095, 0.185);
      soldier.add(braid);
    }

    // Sculpted head with eyes, rosy cheeks, mustache, goatee & plumed tall shako hat
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 12), skinMat);
    head.position.y = 1.18;
    [-0.048, 0.048].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), bootMat);
      eye.position.set(ex, 1.21, 0.135);
      const cheek = new THREE.Mesh(
        new THREE.SphereGeometry(0.025, 8, 8),
        new THREE.MeshStandardMaterial({ color: 0xf27b82 })
      );
      cheek.position.set(ex * 1.4, 1.17, 0.125);
      soldier.add(eye, cheek);
    });
    const beard = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.13, 0.05), whiteHairMat);
    beard.position.set(0, 1.08, 0.135);
    const shako = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.145, 0.36, 14), bootMat);
    shako.position.y = 1.47;
    const shakoBand = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.022, 6, 14), goldTrimMat);
    shakoBand.rotation.x = Math.PI / 2;
    shakoBand.position.y = 1.33;
    const plume = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), goldTrimMat);
    plume.scale.set(0.8, 1.4, 0.8);
    plume.position.set(0, 1.7, 0.04);
    soldier.add(head, beard, shako, shakoBand, plume);

    // Articulated arms + distinct sculpted instrument per musician!
    const leftArm = new THREE.Group();
    leftArm.position.set(-0.22, 0.96, 0);
    const lSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.24, 6, 10), coatMat);
    lSleeve.position.set(0, -0.14, 0.08);
    lSleeve.rotation.x = -0.65;
    leftArm.add(lSleeve);

    const rightArm = new THREE.Group();
    rightArm.position.set(0.22, 0.96, 0);
    const rSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.24, 6, 10), coatMat);
    rSleeve.position.set(0, -0.14, 0.08);
    rSleeve.rotation.x = -0.65;
    rightArm.add(rSleeve);

    soldier.add(leftArm, rightArm);

    if (i === 0) {
      // Instrument 0: Snare Drum + animated drumsticks!
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.16, 16), drumMat);
      drum.position.set(0, 0.68, 0.28);
      const rimTop = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.02, 6, 16), drumRimMat);
      rimTop.rotation.x = Math.PI / 2;
      rimTop.position.set(0, 0.76, 0.28);
      const rimBot = rimTop.clone();
      rimBot.position.y = 0.6;
      soldier.add(drum, rimTop, rimBot);

      const stickL = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.24, 6), drumMat);
      stickL.rotation.x = Math.PI / 2 - 0.35;
      stickL.position.set(0.1, -0.22, 0.24);
      leftArm.add(stickL);
      const stickR = stickL.clone();
      stickR.position.x = -0.1;
      rightArm.add(stickR);
    } else if (i === 1) {
      // Instrument 1: Golden Trumpet raised to lips!
      const trumpet = new THREE.Group();
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.42, 8), goldTrimMat);
      tube.rotation.x = Math.PI / 2;
      tube.position.z = 0.21;
      const bell = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.14, 14, 1, true), goldTrimMat);
      bell.rotation.x = -Math.PI / 2;
      bell.position.z = 0.44;
      trumpet.add(tube, bell);
      trumpet.position.set(0, 1.13, 0.14);
      soldier.add(trumpet);
      leftArm.rotation.x = -0.75;
      rightArm.rotation.x = -0.75;
    } else if (i === 2) {
      // Instrument 2: Twin Brass Cymbals clashing on the beat!
      const cymGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.015, 16);
      const cymL = new THREE.Mesh(cymGeo, goldTrimMat);
      cymL.rotation.z = Math.PI / 2;
      cymL.position.set(0.08, -0.18, 0.25);
      leftArm.add(cymL);
      const cymR = new THREE.Mesh(cymGeo, goldTrimMat);
      cymR.rotation.z = Math.PI / 2;
      cymR.position.set(-0.08, -0.18, 0.25);
      rightArm.add(cymR);
    } else {
      // Instrument 3: Coiled Golden French Horn!
      const horn = new THREE.Group();
      const coil = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.022, 8, 20), goldTrimMat);
      const hornBell = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.16, 14, 1, true), goldTrimMat);
      hornBell.rotation.z = 0.65;
      hornBell.position.set(0.14, -0.11, 0.04);
      horn.add(coil, hornBell);
      horn.position.set(0.08, 0.88, 0.22);
      horn.rotation.y = 0.35;
      soldier.add(horn);
    }

    tagInteractive(soldier, {
      type: 'nutcrackerBand',
      label: `🎺 胡桃夹子乐手（${INSTRUMENT_NAMES[i]}）· 点击让他们列队绕镇游行并演奏圣诞乐曲！`
    });
    paradeGroup.add(soldier);
    musicians.push({
      mesh: soldier,
      homePos,
      leftLeg,
      rightLeg,
      leftArm,
      rightArm,
      instrumentIdx: i
    });
  }
  group.add(paradeGroup);

  // Floating golden musical note particles visible while the Nutcracker Band marches!
  const noteSprites = [];
  for (let i = 0; i < 6; i++) {
    const note = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.08, 0),
      new THREE.MeshStandardMaterial({
        color: 0xffe47a,
        emissive: 0xffc43d,
        emissiveIntensity: 1.8
      })
    );
    note.visible = false;
    group.add(note);
    noteSprites.push({ mesh: note, phase: i * 1.05 });
  }

  // Smooth closed scenic loop route around the entire Christmas Town
  const paradeCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(0.0, 0, 7.15),
      new THREE.Vector3(4.8, 0, 6.2),
      new THREE.Vector3(10.0, 0, 4.2),
      new THREE.Vector3(10.6, 0, -2.5),
      new THREE.Vector3(4.2, 0, -7.8),
      new THREE.Vector3(-4.5, 0, -8.2),
      new THREE.Vector3(-10.6, 0, -2.6),
      new THREE.Vector3(-9.2, 0, 5.2),
      new THREE.Vector3(-4.2, 0, 7.35)
    ],
    true
  );

  const paradeState = {
    active: false,
    elapsed: 0,
    duration: 24.0,
    onComplete: null
  };

  function startParade(durationSec = 24.0, onComplete = null) {
    paradeState.active = true;
    paradeState.elapsed = 0;
    paradeState.duration = durationSec;
    paradeState.onComplete = onComplete;
  }

  // Overhead Warm Globe Festoon String Lights draped across the town street (Image 2!)
  const festoonPairs = [
    [new THREE.Vector3(-2.5, 2.75, 4.2), new THREE.Vector3(3.1, 2.75, 4.6)],
    [new THREE.Vector3(-8.2, 2.75, 2.6), new THREE.Vector3(-2.5, 2.75, 4.2)],
    [new THREE.Vector3(3.1, 2.75, 4.6), new THREE.Vector3(9.4, 2.75, -1.2)]
  ];
  const cordMat = new THREE.MeshBasicMaterial({ color: 0x2a2420 });
  const festoonBulbMat = new THREE.MeshStandardMaterial({
    color: 0xffefc2,
    emissive: 0xffc65c,
    emissiveIntensity: 2.2,
    roughness: 0.2
  });
  festoonPairs.forEach(([pA, pB]) => {
    const mid = pA.clone().lerp(pB, 0.5);
    mid.y -= 0.72;
    const curve = new THREE.QuadraticBezierCurve3(pA, mid, pB);
    const cord = new THREE.Mesh(new THREE.TubeGeometry(curve, 18, 0.014, 5, false), cordMat);
    group.add(cord);

    for (let k = 1; k <= 7; k++) {
      const pt = curve.getPoint(k / 8);
      const globe = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), festoonBulbMat);
      globe.position.set(pt.x, pt.y - 0.08, pt.z);
      group.add(globe);
    }
  });

  // Giant Glowing Gingerbread Star Signpost in the snowy square (Image 2!)
  const starPost = new THREE.Group();
  starPost.position.set(-1.1, 0, -4.4);
  const sPostPole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.09, 0.11, 2.3, 10),
    new THREE.MeshStandardMaterial({ map: candyTex, roughness: 0.3 })
  );
  sPostPole.position.y = 1.15;
  const bigStarShape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 0.85 : 0.38;
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
    const sx = Math.cos(a) * r;
    const sy = Math.sin(a) * r;
    if (i === 0) bigStarShape.moveTo(sx, sy);
    else bigStarShape.lineTo(sx, sy);
  }
  bigStarShape.closePath();
  const bigStarGeo = new THREE.ExtrudeGeometry(bigStarShape, {
    depth: 0.16,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.04,
    bevelSegments: 2
  });
  bigStarGeo.center();
  const bigStarMesh = new THREE.Mesh(
    bigStarGeo,
    new THREE.MeshStandardMaterial({
      color: 0xffdf82,
      emissive: 0xffb845,
      emissiveIntensity: 1.5,
      roughness: 0.25
    })
  );
  bigStarMesh.position.y = 2.65;
  starPost.add(sPostPole, bigStarMesh);
  group.add(starPost);

  // Decorative Candy Lollipop Trees with snowy tops (Image 2!)
  [
    [3.8, -5.2, 0xc92c38],
    [4.9, -4.5, 0xf28294],
    [-4.2, -6.2, 0xc92c38]
  ].forEach(([lx, lz, col]) => {
    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.07, 0.09, 1.9, 8),
      new THREE.MeshStandardMaterial({ map: candyTex })
    );
    stem.position.set(lx, 0.95, lz);
    const top = new THREE.Mesh(
      new THREE.SphereGeometry(0.52, 14, 12),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 })
    );
    top.position.set(lx, 2.05, lz);
    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.45),
      snowMat
    );
    cap.position.set(lx, 2.15, lz);
    group.add(stem, top, cap);
  });

  // Town-wide falling snow particle system
  const snowCount = 1200;
  const snowPositions = new Float32Array(snowCount * 3);
  const snowSpeeds = new Float32Array(snowCount);
  for (let i = 0; i < snowCount; i++) {
    snowPositions[i * 3] = (Math.random() - 0.5) * 38;
    snowPositions[i * 3 + 1] = Math.random() * 22;
    snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 38;
    snowSpeeds[i] = 0.9 + Math.random() * 1.4;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
  const snowPoints = new THREE.Points(
    snowGeo,
    new THREE.PointsMaterial({
      size: 0.24,
      map: snowTexture,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    })
  );
  group.add(snowPoints);

  let heavySnow = false;
  function toggleSnow() {
    heavySnow = !heavySnow;
    snowPoints.material.size = heavySnow ? 0.36 : 0.24;
    snowPoints.material.opacity = heavySnow ? 0.98 : 0.85;
    return heavySnow;
  }

  // Batch static perimeter trees, terrain, plaza stones, fences, and lamps into minimal draw calls
  mergeStaticMeshes(group, [snowman1, snowman2, ...musicians.map((m) => m.mesh)]);

  function update(dt, elapsed) {
    const arr = snowGeo.attributes.position.array;
    const mult = heavySnow ? 1.85 : 1.0;
    for (let i = 0; i < snowCount; i++) {
      arr[i * 3 + 1] -= dt * snowSpeeds[i] * mult;
      arr[i * 3] += Math.sin(elapsed * 0.6 + i) * dt * 0.22;
      if (arr[i * 3 + 1] < 0) {
        arr[i * 3 + 1] = 22;
      }
    }
    snowGeo.attributes.position.needsUpdate = true;

    snowman1.rotation.z = Math.sin(elapsed * 1.4) * 0.03;
    snowman2.rotation.z = Math.cos(elapsed * 1.4) * 0.03;

    // Animate 4-instrument Nutcracker Marching Band Parade!
    if (paradeState.active) {
      paradeState.elapsed += dt;
      const p = Math.min(1, paradeState.elapsed / paradeState.duration);
      const marchSpeed = elapsed * 12.566; // 120 BPM sync!

      musicians.forEach((m, idx) => {
        // Stagger spacing along the single-file curve so they walk in a crisp column
        const fileOffset = idx * 0.024;
        const loopT = THREE.MathUtils.clamp((p - 0.06) / 0.86, 0, 1);
        const curveU = (loopT - fileOffset + 1) % 1;
        const curvePos = paradeCurve.getPointAt(curveU);
        const curveTan = paradeCurve.getTangentAt(curveU);
        const heading = Math.atan2(curveTan.x, curveTan.z);

        if (p < 0.08) {
          // Smoothly form single-file column onto start of route
          const k = p / 0.08;
          const startU = (1 - fileOffset) % 1;
          const startPt = paradeCurve.getPointAt(startU);
          m.mesh.position.lerpVectors(m.homePos, startPt, k);
          m.mesh.rotation.y = THREE.MathUtils.lerp(0, heading, k);
        } else if (p < 0.92) {
          // March in single file around the entire town!
          m.mesh.position.copy(curvePos);
          m.mesh.position.y = Math.abs(Math.sin(marchSpeed + idx * 0.7)) * 0.07;
          m.mesh.rotation.y = heading;
        } else {
          // Fan smoothly back onto their original front-row promenade spots
          const k = (p - 0.92) / 0.08;
          m.mesh.position.lerpVectors(curvePos, m.homePos, k);
          m.mesh.position.y = 0;
          m.mesh.rotation.y = THREE.MathUtils.lerp(heading, 0, k);
        }

        // Crisp rhythmic marching legs & instrument playing animations
        const stride = Math.sin(marchSpeed + idx * 0.6) * 0.55;
        m.leftLeg.rotation.x = stride;
        m.rightLeg.rotation.x = -stride;

        if (m.instrumentIdx === 0) {
          // Snare drum tapping
          m.leftArm.rotation.x = -0.15 + Math.sin(marchSpeed * 2) * 0.35;
          m.rightArm.rotation.x = -0.15 - Math.sin(marchSpeed * 2) * 0.35;
        } else if (m.instrumentIdx === 2) {
          // Cymbals clashing on the beat
          const clash = Math.abs(Math.sin(marchSpeed * 0.5));
          m.leftArm.rotation.y = -0.35 * clash;
          m.rightArm.rotation.y = 0.35 * clash;
        } else {
          // Trumpet / French Horn joyful bob
          m.mesh.rotation.z = Math.sin(marchSpeed * 0.5 + idx) * 0.06;
        }
      });

      // Floating golden musical notes above the band
      const leadPos = musicians[0].mesh.position;
      noteSprites.forEach((n, idx) => {
        n.mesh.visible = true;
        const cyc = ((elapsed * 0.85 + n.phase) % 1.8) / 1.8;
        n.mesh.position.set(
          leadPos.x + Math.sin(elapsed * 3 + idx) * 0.9,
          1.7 + cyc * 1.4,
          leadPos.z + Math.cos(elapsed * 2.5 + idx) * 0.9
        );
        n.mesh.rotation.y = elapsed * 3;
      });

      if (p >= 1) {
        paradeState.active = false;
        musicians.forEach((m) => {
          m.mesh.position.copy(m.homePos);
          m.mesh.rotation.set(0, 0, 0);
          m.leftLeg.rotation.x = 0;
          m.rightLeg.rotation.x = 0;
          m.leftArm.rotation.set(0, 0, 0);
          m.rightArm.rotation.set(0, 0, 0);
        });
        noteSprites.forEach((n) => (n.mesh.visible = false));
        if (paradeState.onComplete) paradeState.onComplete();
      }
    }
  }

  return {
    group,
    toggleSnow,
    startParade,
    paradeState,
    update
  };
}
