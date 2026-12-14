import * as THREE from 'three';
import {
  createCandyStripeTexture,
  createGingerbreadTexture,
  createKnittedTexture,
  createStarSparkleTexture
} from '../textures.js';
import {
  createFairyPineTree,
  createGingerbreadPerson,
  createSantaSleighTeam,
  mergeStaticMeshes,
  tagEditable,
  tagInteractive
} from './helpers.js?v=202612071825';
import { createCarolCastAndPlay } from './carolStagePlay.js';
import { createChristmasExpressTrain } from './christmasTrain.js';

export function createChristmasTreeAndGifts(haloTexture, snowTexture, opts = {}) {
  const { onWindBellChime = null } = opts;
  const group = new THREE.Group();
  tagEditable(group, '🎄 广场主圣诞树与礼盒');
  const twinklingLights = [];

  // Main decorated Town Christmas Tree — Grand Central Heart of the Town!
  const treePos = new THREE.Vector3(0, 0, 0);
  const tree = createFairyPineTree({
    height: 6.2,
    radius: 2.2,
    layers: 6,
    decorated: true,
    lightsBucket: twinklingLights,
    haloTexture
  });
  tree.position.copy(treePos);
  // Conical invisible hitbox above y = 0.9 so gifts & snow globe underneath stay 100% clickable!
  const treeClickCone = new THREE.Mesh(
    new THREE.ConeGeometry(2.15, 5.4, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  treeClickCone.position.y = 3.6;
  tree.add(treeClickCone);
  tagInteractive(tree, {
    type: 'townChristmasTree',
    label: '🎄 广场大圣诞树（双击打开「圣诞小镇剪影伞」；长按顶星打开「打字机敲出夜城」！）'
  });

  // Generous clickable/long-pressable hitbox around the Town Tree Top Star!
  let townStarHit = null;
  if (tree.userData.star) {
    townStarHit = new THREE.Mesh(
      new THREE.SphereGeometry(0.76, 10, 10),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    townStarHit.position.copy(tree.userData.star.position).add(new THREE.Vector3(0, 0.55, 0));
    tree.add(townStarHit);
    tagInteractive(tree.userData.star, {
      type: 'townTreeStar',
      label: '⭐ 圣诞树顶星（长按用打字机敲出一座圣诞夜城！）'
    });
    tagInteractive(townStarHit, {
      type: 'townTreeStar',
      label: '⭐ 圣诞树顶星（长按用打字机敲出一座圣诞夜城！）'
    });
  }
  group.add(tree);

  // Warm golden tree glow (brightened to illuminate the central town plaza richly!)
  const treeLight = new THREE.PointLight(0xffd478, 7.2, 20, 1.35);
  treeLight.position.set(treePos.x, 3.8, treePos.z + 0.6);
  const crownLight = new THREE.PointLight(0xffe096, 4.2, 14, 1.4);
  crownLight.position.set(treePos.x, 5.8, treePos.z + 0.5);
  group.add(treeLight, crownLight);

  // Procedural crisp festive wrapping-paper texture for luxury gift boxes!
  function createGiftWrapTexture(bgHex, accentHex, variant = 0) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 256, 256);

    // Subtle linen paper grain
    for (let y = 0; y < 256; y += 4) {
      ctx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)';
      ctx.fillRect(0, y, 256, 2);
    }

    ctx.strokeStyle = accentHex;
    ctx.fillStyle = accentHex;
    if (variant === 0) {
      // Crisp gold filigree snowflakes & dots
      for (let gx = 32; gx < 256; gx += 64) {
        for (let gy = 32; gy < 256; gy += 64) {
          ctx.lineWidth = 2.4;
          for (let a = 0; a < 3; a++) {
            const ang = (a * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(gx - Math.cos(ang) * 14, gy - Math.sin(ang) * 14);
            ctx.lineTo(gx + Math.cos(ang) * 14, gy + Math.sin(ang) * 14);
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(gx + 32, gy + 32, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (variant === 1) {
      // Crisp Scottish holiday tartan check
      ctx.globalAlpha = 0.28;
      for (let i = 0; i < 256; i += 48) {
        ctx.fillRect(i, 0, 12, 256);
        ctx.fillRect(0, i, 256, 12);
      }
      ctx.globalAlpha = 0.72;
      ctx.lineWidth = 2;
      for (let i = 24; i < 256; i += 48) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 256);
        ctx.moveTo(0, i);
        ctx.lineTo(256, i);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else {
      // Crisp diagonal festive diamond lattice & golden stars
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.55;
      for (let i = -256; i < 512; i += 36) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + 256, 256);
        ctx.moveTo(i + 256, 0);
        ctx.lineTo(i, 256);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  // Helper to build an exquisite HOLLOW 5-walled Gift Box with patterned wrap, inner velvet lining & articulated lid!
  function makeGiftBox(pos, boxHex, ribbonColor, size = [0.95, 0.76, 0.95], variant = 0) {
    const boxGroup = new THREE.Group();
    boxGroup.position.copy(pos);

    const wrapTex = createGiftWrapTexture(boxHex, '#ffe28f', variant);
    const boxMat = new THREE.MeshStandardMaterial({
      map: wrapTex,
      roughness: 0.36,
      metalness: 0.14
    });
    const innerLiningMat = new THREE.MeshStandardMaterial({
      color: 0x241418,
      roughness: 0.92
    });
    const tissueMat = new THREE.MeshStandardMaterial({
      color: 0xfff7e8,
      roughness: 0.82,
      side: THREE.DoubleSide
    });
    const ribMat = new THREE.MeshStandardMaterial({
      color: ribbonColor,
      roughness: 0.22,
      metalness: 0.48
    });

    const [w, h, d] = size;
    const t = 0.068; // Crisp hollow wall thickness!

    // TRUE HOLLOW INTERIOR: 1 floor + 4 thin outer walls so opening reveals a real hollow gift box!
    const bottom = new THREE.Mesh(new THREE.BoxGeometry(w, t, d), boxMat);
    bottom.position.y = t / 2;
    bottom.receiveShadow = true;
    const innerPad = new THREE.Mesh(new THREE.BoxGeometry(w - t * 2.1, 0.02, d - t * 2.1), innerLiningMat);
    innerPad.position.y = t + 0.01;

    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(w, h, t), boxMat);
    frontWall.position.set(0, h / 2, d / 2 - t / 2);
    frontWall.castShadow = true;
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(w, h, t), boxMat);
    backWall.position.set(0, h / 2, -d / 2 + t / 2);
    backWall.castShadow = true;
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(t, h, d - t * 2), boxMat);
    leftWall.position.set(-w / 2 + t / 2, h / 2, 0);
    leftWall.castShadow = true;
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(t, h, d - t * 2), boxMat);
    rightWall.position.set(w / 2 - t / 2, h / 2, 0);
    rightWall.castShadow = true;

    boxGroup.add(bottom, innerPad, frontWall, backWall, leftWall, rightWall);

    // Delicate folded ivory tissue paper tucked neatly inside the 4 hollow corners
    [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1]
    ].forEach(([sx, sz]) => {
      const tissue = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.22, 4), tissueMat);
      tissue.position.set(sx * (w / 2 - t * 1.45), h - 0.14, sz * (d / 2 - t * 1.45));
      tissue.rotation.set(sz * 0.25, Math.PI / 4, -sx * 0.25);
      boxGroup.add(tissue);
    });

    // Crisp satin ribbons hugging ONLY the exterior walls (never blocking the hollow interior!)
    const ribF = new THREE.Mesh(new THREE.BoxGeometry(0.15, h + 0.01, 0.022), ribMat);
    ribF.position.set(0, h / 2, d / 2 + 0.012);
    const ribB = new THREE.Mesh(new THREE.BoxGeometry(0.15, h + 0.01, 0.022), ribMat);
    ribB.position.set(0, h / 2, -d / 2 - 0.012);
    const ribL = new THREE.Mesh(new THREE.BoxGeometry(0.022, h + 0.01, 0.15), ribMat);
    ribL.position.set(-w / 2 - 0.012, h / 2, 0);
    const ribR = new THREE.Mesh(new THREE.BoxGeometry(0.022, h + 0.01, 0.15), ribMat);
    ribR.position.set(w / 2 + 0.012, h / 2, 0);
    boxGroup.add(ribF, ribB, ribL, ribR);

    // Hinged hollow-rimmed lid with rich 4-loop satin bow & hanging gift tag
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, h, -d / 2);

    const lid = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.16, d + 0.08), boxMat);
    lid.position.set(0, 0.08, d / 2);
    lid.castShadow = true;
    lidPivot.add(lid);

    const lidRib1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.18, 0.15), ribMat);
    lidRib1.position.set(0, 0.08, d / 2);
    const lidRib2 = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.18, d + 0.1), ribMat);
    lidRib2.position.set(0, 0.08, d / 2);
    lidPivot.add(lidRib1, lidRib2);

    // Sculpted 4-loop satin bow + center knot + hanging gold gift tag
    const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), ribMat);
    bowKnot.position.set(0, 0.21, d / 2);
    lidPivot.add(bowKnot);
    [0, 1, 2, 3].forEach((k) => {
      const ang = (k / 4) * Math.PI * 2 + Math.PI / 4;
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.036, 8, 16), ribMat);
      loop.position.set(Math.cos(ang) * 0.12, 0.25, d / 2 + Math.sin(ang) * 0.12);
      loop.rotation.y = -ang;
      loop.rotation.x = 0.32;
      lidPivot.add(loop);
    });
    const tagCard = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.015, 0.11),
      new THREE.MeshStandardMaterial({ color: 0xfff4d4, roughness: 0.5 })
    );
    tagCard.position.set(0.24, 0.18, d / 2 + 0.22);
    tagCard.rotation.y = -0.35;
    lidPivot.add(tagCard);

    boxGroup.add(lidPivot);
    return { boxGroup, lidPivot };
  }

  // =========================================================================
  // GIFT 1: Magical Snow Globe (水晶球)
  // =========================================================================
  const gift1Pos = new THREE.Vector3(-1.85, 0, 2.25);
  const gift1 = makeGiftBox(gift1Pos, '#b8202c', 0xffd560, [1.05, 0.82, 1.05], 0);
  tagInteractive(gift1.boxGroup, {
    type: 'giftBox',
    giftId: 'snowGlobe',
    label: '🎁 礼物盒 1（点击拆开！里面藏着魔法水晶球）'
  });
  group.add(gift1.boxGroup);

  const miniSnowGlobe = new THREE.Group();
  miniSnowGlobe.position.set(gift1Pos.x, 0.45, gift1Pos.z);
  miniSnowGlobe.scale.setScalar(0.01);
  miniSnowGlobe.visible = false;

  const globePedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.56, 0.28, 20),
    new THREE.MeshStandardMaterial({ color: 0x6a311a, roughness: 0.4, metalness: 0.25 })
  );
  globePedestal.position.y = 0.14;
  miniSnowGlobe.add(globePedestal);

  const goldRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.47, 0.045, 10, 24),
    new THREE.MeshStandardMaterial({ color: 0xffd15c, metalness: 0.8, roughness: 0.2 })
  );
  goldRing.rotation.x = Math.PI / 2;
  goldRing.position.y = 0.28;
  miniSnowGlobe.add(goldRing);

  // Miniature snowy scene inside the crystal globe
  const miniInside = new THREE.Group();
  miniInside.position.y = 0.82;
  const miniSnowBase = new THREE.Mesh(
    new THREE.SphereGeometry(0.56, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
    new THREE.MeshStandardMaterial({ color: 0xf0f6ff, roughness: 0.6 })
  );
  miniSnowBase.scale.set(1, 0.25, 1);
  miniSnowBase.position.y = -0.35;
  miniInside.add(miniSnowBase);

  const miniTree = createFairyPineTree({ height: 0.58, radius: 0.22, layers: 3, decorated: true });
  miniTree.position.y = -0.25;
  miniInside.add(miniTree);

  const miniSleighPivot = new THREE.Group();
  const miniSantaTeam = createSantaSleighTeam(0.18);
  miniSantaTeam.position.set(0.36, 0.08, 0);
  miniSantaTeam.rotation.y = Math.PI / 2;
  miniSleighPivot.add(miniSantaTeam);
  miniInside.add(miniSleighPivot);

  const glassDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.64, 28, 22),
    new THREE.MeshPhysicalMaterial({
      color: 0xdff4ff,
      transparent: true,
      opacity: 0.34,
      roughness: 0.06,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05
    })
  );
  miniInside.add(glassDome);
  miniSnowGlobe.add(miniInside);

  tagInteractive(miniSnowGlobe, {
    type: 'snowGlobe',
    label: '🔮 魔法水晶球（双击两下放大并进入雪夜圣诞世界！）'
  });
  group.add(miniSnowGlobe);

  // =========================================================================
  // GIFT 2: Pair of Christmas Stockings (一双圣诞袜子)
  // =========================================================================
  const gift2Pos = new THREE.Vector3(1.85, 0, 2.15);
  const gift2 = makeGiftBox(gift2Pos, '#1b6444', 0xffd560, [0.95, 0.74, 0.95], 1);
  tagInteractive(gift2.boxGroup, {
    type: 'giftBox',
    giftId: 'stockings',
    label: '🎁 礼物盒 2（点击拆开！里面有一双暖暖的圣诞袜子）'
  });
  group.add(gift2.boxGroup);

  const stockingsDisplay = new THREE.Group();
  stockingsDisplay.position.set(gift2Pos.x, 0.45, gift2Pos.z);
  stockingsDisplay.scale.setScalar(0.01);
  stockingsDisplay.visible = false;

  const knitTexRed = createKnittedTexture('#c92632', '#fff4e1');
  const knitTexGreen = createKnittedTexture('#21784d', '#fff4e1');
  const fluffMat = new THREE.MeshStandardMaterial({ color: 0xfff8f0, roughness: 0.9 });
  const candyTex = createCandyStripeTexture('#d92c38', '#fffaf2');

  // Candy-striped mini rack holding the pair of stockings
  const stStand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 0.95, 10),
    new THREE.MeshStandardMaterial({ color: 0xffd15c, metalness: 0.6, roughness: 0.3 })
  );
  stStand.position.y = 0.48;
  stockingsDisplay.add(stStand);

  const stBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 0.95, 10),
    new THREE.MeshStandardMaterial({ color: 0xffd15c, metalness: 0.6, roughness: 0.3 })
  );
  stBar.rotation.z = Math.PI / 2;
  stBar.position.y = 0.94;
  stockingsDisplay.add(stBar);

  const makeStocking = (tex, xPos, tilt) => {
    const sock = new THREE.Group();
    sock.position.set(xPos, 0.92, 0.06);
    sock.rotation.z = tilt;

    const legMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 });
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.11, 0.42, 14), legMat);
    leg.position.y = -0.24;
    sock.add(leg);

    const foot = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.16, 8, 12), legMat);
    foot.rotation.z = Math.PI / 2;
    foot.position.set(0.09, -0.44, 0);
    sock.add(foot);

    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.055, 10, 16), fluffMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.05;
    sock.add(cuff);

    // Mini candy cane peeking out of the stocking
    const cane = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.024, 0.24, 8),
      new THREE.MeshStandardMaterial({ map: candyTex, roughness: 0.3 })
    );
    cane.position.set(-0.04, 0.08, 0.02);
    cane.rotation.z = 0.25;
    sock.add(cane);

    return sock;
  };

  const stockingLeft = makeStocking(knitTexRed, -0.23, 0.08);
  const stockingRight = makeStocking(knitTexGreen, 0.23, -0.08);
  stockingsDisplay.add(stockingLeft, stockingRight);

  tagInteractive(stockingsDisplay, {
    type: 'giftRevealed',
    giftId: 'stockings',
    label: '🧦 一双针织圣诞袜（里面还插着拐杖糖呢！）'
  });
  group.add(stockingsDisplay);

  // =========================================================================
  // GIFT 3: Little Gingerbread Man Rack (小姜饼人挂架)
  // =========================================================================
  const gift3Pos = new THREE.Vector3(0.05, 0, 2.85);
  const gift3 = makeGiftBox(gift3Pos, '#c97834', 0xd92c38, [0.95, 0.74, 0.95], 2);
  tagInteractive(gift3.boxGroup, {
    type: 'giftBox',
    giftId: 'gingerRack',
    label: '🎁 礼物盒 3（点击拆开！里面是一个小姜饼人挂架）'
  });
  group.add(gift3.boxGroup);

  const gingerRack = new THREE.Group();
  gingerRack.position.set(gift3Pos.x, 0.45, gift3Pos.z);
  gingerRack.scale.setScalar(0.01);
  gingerRack.visible = false;

  const rackWoodMat = new THREE.MeshStandardMaterial({ color: 0x7c4522, roughness: 0.55 });
  const rackBase = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 0.08, 18), rackWoodMat);
  rackBase.position.y = 0.04;
  gingerRack.add(rackBase);

  [-0.36, 0.36].forEach((px) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.95, 10), rackWoodMat);
    post.position.set(px, 0.5, 0);
    gingerRack.add(post);
  });

  const topRail = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 0.92, 10),
    new THREE.MeshStandardMaterial({ map: candyTex, roughness: 0.3 })
  );
  topRail.rotation.z = Math.PI / 2;
  topRail.position.y = 0.96;
  gingerRack.add(topRail);

  const cookieMat = new THREE.MeshStandardMaterial({ map: createGingerbreadTexture(), roughness: 0.7 });
  const icingMat = new THREE.MeshStandardMaterial({ color: 0xfff8ee, roughness: 0.35 });
  const hangingCookies = [];

  [-0.24, -0.08, 0.08, 0.24].forEach((hx, idx) => {
    const hangerPivot = new THREE.Group();
    hangerPivot.position.set(hx, 0.95, 0);

    const ribbon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 0.24, 6),
      new THREE.MeshStandardMaterial({ color: idx % 2 === 0 ? 0xd92c38 : 0x268250 })
    );
    ribbon.position.y = -0.12;
    hangerPivot.add(ribbon);

    const charm = createGingerbreadPerson({
      scale: 0.26,
      cookieMat,
      icingMat,
      bowColor: idx % 2 === 0 ? '#e03e45' : '#3ba8e8'
    });
    charm.position.y = -0.45;
    hangerPivot.add(charm);

    gingerRack.add(hangerPivot);
    hangingCookies.push({ pivot: hangerPivot, phase: idx * 1.1 });
  });

  tagInteractive(gingerRack, {
    type: 'giftRevealed',
    giftId: 'gingerRack',
    label: '🍪 小姜饼人挂架（挂着四只摇曳的姜饼人小挂件！）'
  });
  group.add(gingerRack);

  // =========================================================================
  // FULL-SCALE SNOW GLOBE WORLD (at x = 160, y = 0, z = 0)
  // Double-clicking the snow globe transitions camera inside this enchanted dome!
  // =========================================================================
  const snowGlobeWorld = new THREE.Group();
  snowGlobeWorld.position.set(160, 0, 0);

  // Snowy terrain floor inside the snow globe
  const sgFloor = new THREE.Mesh(
    new THREE.CylinderGeometry(18, 18, 0.8, 48),
    new THREE.MeshStandardMaterial({ color: 0xeef5ff, roughness: 0.72 })
  );
  sgFloor.position.y = -0.4;
  sgFloor.receiveShadow = true;
  snowGlobeWorld.add(sgFloor);

  // Subtle snowy hills around the rim
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const hill = new THREE.Mesh(
      new THREE.SphereGeometry(3.2 + (i % 3) * 0.9, 16, 12),
      new THREE.MeshStandardMaterial({ color: 0xe5effc, roughness: 0.78 })
    );
    hill.scale.set(1.4, 0.42, 1.1);
    hill.position.set(Math.cos(a) * 14.5, -0.2, Math.sin(a) * 14.5);
    snowGlobeWorld.add(hill);
  }

  // Central snow-covered Christmas tree inside the snow globe (skip generic garland so our starlight track hugs cleanly!)
  const sgTreeLights = [];
  const sgTree = createFairyPineTree({
    height: 9.2,
    radius: 3.1,
    layers: 6,
    decorated: true,
    skipGarland: true,
    lightsBucket: sgTreeLights,
    haloTexture
  });
  // Tag tree body so double-clicking it opens the hidden trunk door & launches the Christmas Express Train!
  tagInteractive(sgTree, {
    type: 'snowGlobeTreeBody',
    label: '🚂 双击圣诞树树体：开启树干隐藏小门，召唤童话小火车沿星光轨道驶向树顶星！'
  });
  snowGlobeWorld.add(sgTree);

  // Make the Snow Globe Christmas tree's top star double-clickable (overrides tree body tag on star!)
  if (sgTree.userData.star) {
    const starHit = new THREE.Mesh(
      new THREE.SphereGeometry(1.15, 12, 12),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    starHit.position.copy(sgTree.userData.star.position);
    sgTree.add(starHit);
    tagInteractive(sgTree.userData.star, {
      type: 'snowGlobeStar',
      label: '⭐ 双击圣诞树顶部的星星：过去、现在、未来之灵出来演绎圣诞颂歌故事！'
    });
    tagInteractive(starHit, {
      type: 'snowGlobeStar',
      label: '⭐ 双击圣诞树顶部的星星：过去、现在、未来之灵出来演绎圣诞颂歌故事！'
    });
  }

  // =========================================================================
  // HIDDEN TREE-TRUNK DOOR + CONFORMAL SPIRAL STARLIGHT TRACK + 5-CAR TRAIN
  // =========================================================================
  // Hidden door embedded on the front of the tree trunk (completely invisible when closed!)
  const trunkDoorGroup = new THREE.Group();
  trunkDoorGroup.position.set(0, 0, 0.56);
  trunkDoorGroup.visible = false;

  const doorFrameMat = new THREE.MeshStandardMaterial({
    color: 0xffd564,
    emissive: 0xffb838,
    emissiveIntensity: 0.75,
    metalness: 0.7,
    roughness: 0.25
  });
  const doorArchFrame = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.055, 8, 18, Math.PI), doorFrameMat);
  doorArchFrame.position.set(0, 0.92, 0.04);
  const doorVoid = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 1.05, 0.14),
    new THREE.MeshStandardMaterial({ color: 0xffc858, emissive: 0xffaa2c, emissiveIntensity: 1.4 })
  );
  doorVoid.position.set(0, 0.54, -0.02);

  const trunkDoorPivot = new THREE.Group();
  trunkDoorPivot.position.set(-0.44, 0.04, 0.05);
  const trunkDoorPanel = new THREE.Mesh(
    new THREE.BoxGeometry(0.88, 1.04, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x6b3e1f, roughness: 0.78 })
  );
  trunkDoorPanel.position.set(0.44, 0.52, 0);
  const trunkDoorKnob = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), doorFrameMat);
  trunkDoorKnob.position.set(0.76, 0.52, 0.06);
  trunkDoorPivot.add(trunkDoorPanel, trunkDoorKnob);

  trunkDoorGroup.add(doorArchFrame, doorVoid, trunkDoorPivot);
  snowGlobeWorld.add(trunkDoorGroup);

  // =========================================================================
  // REALISTIC FLAT-TOPPED RECTANGULAR METALLIC RAILWAY (GROUND-ALIGNED DOOR -> TOP STAR)
  // - Exits DEAD STRAIGHT on the snowy ground right out of the trunk door!
  // - Rectangular flat-topped metal rails (NOT round plastic tubes!)
  // - Full metallic cross-ties & slender metal brackets ALL THE WAY into the Top Star (zero missing ties, zero deformation!)
  // =========================================================================
  const buildRectangularBarGeometry = (pts, barW, barH) => {
    const n = pts.length;
    const positions = [];
    const normals = [];
    const indices = [];
    const up = new THREE.Vector3(0, 1, 0);

    // 4 corners of rectangular cross-section (top-left, top-right, bottom-right, bottom-left)
    const hw = barW / 2;
    const hh = barH / 2;
    const profile = [
      [-hw, hh],
      [hw, hh],
      [hw, -hh],
      [-hw, -hh]
    ];

    for (let i = 0; i < n; i++) {
      const p = pts[i];
      const prev = pts[Math.max(0, i - 1)];
      const next = pts[Math.min(n - 1, i + 1)];
      const tan = next.clone().sub(prev);
      if (tan.lengthSq() < 1e-6) tan.set(0, 0, 1);
      tan.normalize();

      let right = new THREE.Vector3().crossVectors(tan, up);
      if (right.lengthSq() < 1e-5) right.set(1, 0, 0);
      right.normalize();
      const localUp = new THREE.Vector3().crossVectors(right, tan).normalize();

      for (let c = 0; c < 4; c++) {
        const [ox, oy] = profile[c];
        const v = p.clone().addScaledVector(right, ox).addScaledVector(localUp, oy);
        positions.push(v.x, v.y, v.z);
        const norm = right.clone().multiplyScalar(Math.sign(ox)).addScaledVector(localUp, Math.sign(oy)).normalize();
        normals.push(norm.x, norm.y, norm.z);
      }
    }

    for (let i = 0; i < n - 1; i++) {
      const a0 = i * 4;
      const b0 = (i + 1) * 4;
      for (let c = 0; c < 4; c++) {
        const cNext = (c + 1) % 4;
        indices.push(a0 + c, b0 + c, b0 + cNext);
        indices.push(a0 + c, b0 + cNext, a0 + cNext);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  };

  // Build center path:
  // 1) Dead-straight & flat on the snowy ground (y = 0.05) directly out of the centered trunk door (x=0, z=0.2..2.2)!
  // 2) Smooth wide ground curve onto the outer spiral radius (r = 3.25)
  // 3) Smooth 3.5-turn conical spiral hugging the tree boughs up to y = 9.05
  // 4) Smooth constant-gauge approach straight into the Top Star landing gate (0, 9.28, 0)!
  const centerPts = [
    new THREE.Vector3(0, 0.05, 0.15),   // Inside trunk behind door
    new THREE.Vector3(0, 0.05, 0.85),   // Directly centered in doorway threshold
    new THREE.Vector3(0, 0.05, 1.65),   // Straight out on the snowy ground!
    new THREE.Vector3(0, 0.05, 2.35),   // Still aligned straight ahead of door
    new THREE.Vector3(0.45, 0.06, 3.05),// Gentle right-hand curve on ground
    new THREE.Vector3(1.55, 0.16, 3.25),// Smooth ramp beginning
    new THREE.Vector3(2.68, 0.45, 2.48) // Joining spiral tangentially
  ];

  const SPIRAL_SAMPLES = 150;
  const TURNS = 3.5;
  const startAngle = Math.atan2(2.48, 2.68); // ~0.746 rad
  for (let i = 1; i <= SPIRAL_SAMPLES; i++) {
    const u = i / SPIRAL_SAMPLES;
    const angle = startAngle - u * Math.PI * 2 * TURNS;
    // Constant smooth taper down to r = 0.78 near the top, then gentle straight-in finish to star
    const r = 3.28 * (1 - u * 0.76) + 0.12;
    const y = 0.55 + u * 8.52;
    centerPts.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
  }
  // Smooth final bridge directly into the glowing Tree-Top Star (0, 9.34, 0) without warping gauge!
  const lastSp = centerPts[centerPts.length - 1];
  centerPts.push(new THREE.Vector3(lastSp.x * 0.55, 9.22, lastSp.z * 0.55));
  centerPts.push(new THREE.Vector3(0, 9.34, 0));

  const trackCurve = new THREE.CatmullRomCurve3(centerPts);
  const trackTotalLen = trackCurve.getLength();

  // Compute twin parallel metallic rail curves with CONSTANT gauge all the way to the star!
  const RAIL_SAMPLES = 340;
  const RAIL_HALF_GAUGE = 0.165;
  const upVec = new THREE.Vector3(0, 1, 0);
  const leftRailPts = [];
  const rightRailPts = [];

  for (let i = 0; i <= RAIL_SAMPLES; i++) {
    const u = i / RAIL_SAMPLES;
    const pt = trackCurve.getPointAt(u);
    const tan = trackCurve.getTangentAt(u);
    const horizTan = new THREE.Vector3(tan.x, 0, tan.z);
    if (horizTan.lengthSq() < 1e-5) horizTan.set(0, 0, 1);
    horizTan.normalize();
    const rightVec = new THREE.Vector3().crossVectors(horizTan, upVec).normalize();

    leftRailPts.push(pt.clone().addScaledVector(rightVec, -RAIL_HALF_GAUGE).add(new THREE.Vector3(0, 0.04, 0)));
    rightRailPts.push(pt.clone().addScaledVector(rightVec, RAIL_HALF_GAUGE).add(new THREE.Vector3(0, 0.04, 0)));
  }

  // Polished flat-topped rectangular brass-steel rails (NOT cylindrical tubes!)
  const brassRailMat = new THREE.MeshStandardMaterial({
    color: 0xe8c46a,
    emissive: 0x4d340a,
    emissiveIntensity: 0.18,
    metalness: 0.9,
    roughness: 0.2
  });
  const leftRailMesh = new THREE.Mesh(buildRectangularBarGeometry(leftRailPts, 0.036, 0.052), brassRailMat);
  const rightRailMesh = new THREE.Mesh(buildRectangularBarGeometry(rightRailPts, 0.036, 0.052), brassRailMat);
  snowGlobeWorld.add(leftRailMesh, rightRailMesh);

  // Sleek Rectangular Metallic Cross-Ties (Sleepers) ALL THE WAY from trunk door (u=0.01) to Top Star (u=0.995)!
  const SLEEPER_COUNT = 220;
  const sleeperGeo = new THREE.BoxGeometry(0.46, 0.034, 0.075);
  const metalTieMat = new THREE.MeshStandardMaterial({
    color: 0x4e5463,
    metalness: 0.86,
    roughness: 0.28
  });
  const sleepersInst = new THREE.InstancedMesh(sleeperGeo, metalTieMat, SLEEPER_COUNT);
  const dummy = new THREE.Object3D();

  // Slender Rectangular Metallic Support Brackets anchoring the elevated railway into the tree!
  const BRACKET_STEP = 6;
  const bracketIndices = [];
  for (let i = 16; i < SLEEPER_COUNT - 2; i += BRACKET_STEP) bracketIndices.push(i);
  const bracketGeo = new THREE.BoxGeometry(0.042, 1.0, 0.042);
  const bracketMat = new THREE.MeshStandardMaterial({
    color: 0x3b404e,
    metalness: 0.88,
    roughness: 0.3
  });
  const bracketsInst = new THREE.InstancedMesh(bracketGeo, bracketMat, bracketIndices.length);
  let bCursor = 0;

  for (let i = 0; i < SLEEPER_COUNT; i++) {
    const u = 0.01 + (i / (SLEEPER_COUNT - 1)) * 0.985; // Complete all the way into the star!
    const pt = trackCurve.getPointAt(u);
    const nextPt = trackCurve.getPointAt(Math.min(1, u + 0.003));
    dummy.position.copy(pt);
    dummy.lookAt(nextPt);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    sleepersInst.setMatrixAt(i, dummy.matrix);

    if (bCursor < bracketIndices.length && bracketIndices[bCursor] === i) {
      const anchor = new THREE.Vector3(pt.x * 0.4, Math.max(0.05, pt.y - 0.55), pt.z * 0.4);
      const mid = pt.clone().lerp(anchor, 0.5);
      const dist = pt.distanceTo(anchor);
      dummy.position.copy(mid);
      dummy.quaternion.setFromUnitVectors(upVec, pt.clone().sub(anchor).normalize());
      dummy.scale.set(1, dist, 1);
      dummy.updateMatrix();
      bracketsInst.setMatrixAt(bCursor, dummy.matrix);
      bCursor += 1;
    }
  }
  sleepersInst.instanceMatrix.needsUpdate = true;
  bracketsInst.instanceMatrix.needsUpdate = true;
  snowGlobeWorld.add(sleepersInst, bracketsInst);

  // 155 tiny golden starlight lantern gems mounted along the metallic railway cross-ties:
  // - Idle: sparse asynchronous starlight twinkling one by one
  // - Train active: lights up brightly right where the train is, then slowly dims to 0 after passing!
  const TRACK_NODE_COUNT = 155;
  const trackNodes = [];
  const nodeGeo = new THREE.OctahedronGeometry(0.065, 0);
  for (let i = 0; i < TRACK_NODE_COUNT; i++) {
    const u = 0.015 + (i / (TRACK_NODE_COUNT - 1)) * 0.975;
    const pt = trackCurve.getPointAt(u);
    const tan = trackCurve.getTangentAt(u);
    const horizTan = new THREE.Vector3(tan.x, 0, tan.z);
    if (horizTan.lengthSq() < 1e-5) horizTan.set(0, 0, 1);
    horizTan.normalize();
    const outVec = new THREE.Vector3().crossVectors(horizTan, upVec).normalize();
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffea9c,
      emissive: 0xffc645,
      emissiveIntensity: 0.0,
      transparent: true,
      opacity: 0.1,
      roughness: 0.2
    });
    const mesh = new THREE.Mesh(nodeGeo, mat);
    mesh.position.copy(pt).addScaledVector(outVec, (i % 2 === 0 ? 1 : -1) * 0.22).add(new THREE.Vector3(0, 0.05, 0));
    snowGlobeWorld.add(mesh);
    trackNodes.push({
      mesh,
      mat,
      u,
      glow: 0,
      phase: i * 2.37 + (i % 7) * 1.15
    });
  }

  // 5-Car Whimsical Dessert & Fairy-Tale Christmas Express Train (Image 2!)
  const trainCars = createChristmasExpressTrain(0.56);
  trainCars.forEach((car) => {
    car.visible = false;
    snowGlobeWorld.add(car);
  });

  // Tight arc-length spacing so all 5 linked cars travel snugly bumper-to-bumper!
  const CAR_OFFSETS = [
    0,
    0.80 / trackTotalLen,
    1.46 / trackTotalLen,
    2.12 / trackTotalLen,
    2.78 / trackTotalLen
  ];

  const trainHeadLight = new THREE.PointLight(0xffd778, 0, 7.5, 1.5);
  snowGlobeWorld.add(trainHeadLight);

  const trainState = {
    active: false,
    progress: 0, // 0 -> 1.18 (so tail car finishes entering the top star!)
    duration: 22.0,
    doorAngle: 0,
    onComplete: null
  };

  function launchSnowGlobeTrain(onComplete = null) {
    trainState.active = true;
    trainState.progress = 0;
    trainState.onComplete = onComplete;
    trunkDoorGroup.visible = true;
    // Reset all track nodes to dark so the train lights them progressively as it climbs!
    for (const n of trackNodes) {
      n.glow = 0;
    }
  }

  // Hidden stage inside Snow Globe that activates when double-clicking the tree star
  const sgCarolPlay = createCarolCastAndPlay({
    haloTexture,
    includeTinytim: true,
    scale: 1.25
  });
  sgCarolPlay.stage.position.set(0, 0, 5.2);
  sgCarolPlay.stage.visible = false;
  snowGlobeWorld.add(sgCarolPlay.stage);

  const sgTreeGlow = new THREE.PointLight(0xffd782, 5.5, 28, 1.4);
  sgTreeGlow.position.set(0, 6.2, 0);
  snowGlobeWorld.add(sgTreeGlow);

  // Ring of small snow-dusted pine trees around the perimeter
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.25;
    const dist = 12.2 + (i % 2) * 1.8;
    const pine = createFairyPineTree({ height: 3.4 + (i % 3) * 0.7, radius: 1.15, layers: 4 });
    pine.position.set(Math.cos(a) * dist, 0, Math.sin(a) * dist);
    snowGlobeWorld.add(pine);
  }

  // Santa Claus & TWO Reindeer with Sleigh flying FORWARD around the tree!
  const sgSleighOrbit = new THREE.Group();
  const sgSantaTeam = createSantaSleighTeam(1.45);
  sgSantaTeam.position.set(6.4, 5.2, 0);
  sgSantaTeam.rotation.y = Math.PI / 2; // +X forward aligns with -Z tangent velocity!
  tagInteractive(sgSantaTeam, {
    type: 'santaSleigh',
    label: '🎅 点击圣诞老人雪橇：掉落一个小礼盒到雪地！（最多保留 10 个）'
  });
  sgSleighOrbit.add(sgSantaTeam);

  // Warm fairy trail light on Santa's sleigh
  const sleighLight = new THREE.PointLight(0xffcf6e, 3.2, 12);
  sleighLight.position.set(6.4, 5.4, 0);
  sgSleighOrbit.add(sleighLight);
  snowGlobeWorld.add(sgSleighOrbit);

  // Long ethereal Stardust Ribbon + Twinkling 4-Point Star Sparkle Trail behind Santa's sleigh
  const RIBBON_SEGS = 96;
  const ribbonHistory = [];
  const ribbonPositions = new Float32Array(RIBBON_SEGS * 2 * 3);
  const ribbonColors = new Float32Array(RIBBON_SEGS * 2 * 3);
  const ribbonIndices = [];
  for (let i = 0; i < RIBBON_SEGS - 1; i++) {
    const a = i * 2;
    const b = i * 2 + 1;
    const c = (i + 1) * 2;
    const d = (i + 1) * 2 + 1;
    ribbonIndices.push(a, b, c, b, d, c);
  }
  const ribbonGeo = new THREE.BufferGeometry();
  ribbonGeo.setAttribute('position', new THREE.BufferAttribute(ribbonPositions, 3));
  ribbonGeo.setAttribute('color', new THREE.BufferAttribute(ribbonColors, 3));
  ribbonGeo.setIndex(ribbonIndices);
  const ribbonMesh = new THREE.Mesh(
    ribbonGeo,
    new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  ribbonMesh.frustumCulled = false;
  snowGlobeWorld.add(ribbonMesh);

  const starSparkleTex = createStarSparkleTexture();
  const TRAIL_COUNT = 320;
  const trailPositions = new Float32Array(TRAIL_COUNT * 3);
  const trailColors = new Float32Array(TRAIL_COUNT * 3);
  const trailBaseColors = new Float32Array(TRAIL_COUNT * 3);
  const trailAges = new Float32Array(TRAIL_COUNT);
  const trailVels = new Float32Array(TRAIL_COUNT * 3);
  for (let i = 0; i < TRAIL_COUNT; i++) {
    trailAges[i] = 99;
  }
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
  trailGeo.setAttribute('color', new THREE.BufferAttribute(trailColors, 3));
  const trailPoints = new THREE.Points(
    trailGeo,
    new THREE.PointsMaterial({
      size: 0.36,
      map: starSparkleTex,
      vertexColors: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  trailPoints.frustumCulled = false;
  snowGlobeWorld.add(trailPoints);
  let trailCursor = 0;
  let ribbonSampleAccum = 0;

  // Dropped gift boxes from Santa's sleigh (max 10 on the snow!)
  const MAX_DROPPED_GIFTS = 10;
  const droppedGifts = [];
  const dropColors = [
    [0xd92c38, 0xffd35c],
    [0x248251, 0xffd35c],
    [0x3a82d6, 0xfff5e4],
    [0xe07834, 0xd92c38]
  ];
  let dropCounter = 0;

  function dropGiftFromSleigh() {
    if (droppedGifts.length >= MAX_DROPPED_GIFTS) {
      const oldest = droppedGifts.shift();
      snowGlobeWorld.remove(oldest.mesh);
    }

    const [boxCol, ribCol] = dropColors[dropCounter % dropColors.length];
    dropCounter += 1;

    const gift = new THREE.Group();
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.4, 0.48),
      new THREE.MeshStandardMaterial({ color: boxCol, roughness: 0.42 })
    );
    box.castShadow = true;
    const r1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.42, 0.09),
      new THREE.MeshStandardMaterial({ color: ribCol, metalness: 0.35, roughness: 0.25 })
    );
    const r2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.42, 0.5),
      new THREE.MeshStandardMaterial({ color: ribCol, metalness: 0.35, roughness: 0.25 })
    );
    const bow = new THREE.Mesh(
      new THREE.TorusGeometry(0.1, 0.03, 6, 12),
      new THREE.MeshStandardMaterial({ color: ribCol, metalness: 0.4 })
    );
    bow.position.y = 0.24;
    gift.add(box, r1, r2, bow);

    // Spawn at sleigh's current position in snowGlobeWorld local space
    sgSleighOrbit.updateMatrixWorld(true);
    const worldPos = new THREE.Vector3(-0.3, 0.15, 0);
    sgSantaTeam.localToWorld(worldPos);
    worldPos.sub(snowGlobeWorld.position);

    gift.position.copy(worldPos);
    snowGlobeWorld.add(gift);

    droppedGifts.push({
      mesh: gift,
      vy: -0.6,
      vx: (Math.random() - 0.5) * 0.6,
      vz: (Math.random() - 0.5) * 0.6,
      landed: false,
      spinY: (Math.random() - 0.5) * 3.5
    });

    return droppedGifts.length;
  }

  function startStarPlay(onActChange, onComplete) {
    sgCarolPlay.stage.visible = true;
    sgCarolPlay.startPlay({
      onActChange,
      onComplete: () => {
        sgCarolPlay.stage.visible = false;
        if (onComplete) onComplete();
      }
    });
  }

  function stopStarPlay() {
    sgCarolPlay.stopPlay();
    sgCarolPlay.stage.visible = false;
  }

  // Translucent crystal glass dome enclosing the world
  const bigDome = new THREE.Mesh(
    new THREE.SphereGeometry(18.5, 42, 32),
    new THREE.MeshPhysicalMaterial({
      color: 0xdff4ff,
      transparent: true,
      opacity: 0.16,
      roughness: 0.08,
      side: THREE.BackSide
    })
  );
  bigDome.position.y = 2.0;
  tagInteractive(bigDome, {
    type: 'snowGlobeExit',
    label: '🔮 双击任意处退出水晶球世界'
  });
  snowGlobeWorld.add(bigDome);

  // Snowflakes continuously falling inside the Snow Globe World
  const sgSnowCount = 550;
  const sgSnowPos = new Float32Array(sgSnowCount * 3);
  for (let i = 0; i < sgSnowCount; i++) {
    const r = Math.sqrt(Math.random()) * 16.5;
    const th = Math.random() * Math.PI * 2;
    sgSnowPos[i * 3] = Math.cos(th) * r;
    sgSnowPos[i * 3 + 1] = Math.random() * 16;
    sgSnowPos[i * 3 + 2] = Math.sin(th) * r;
  }
  const sgSnowGeo = new THREE.BufferGeometry();
  sgSnowGeo.setAttribute('position', new THREE.BufferAttribute(sgSnowPos, 3));
  const sgSnowPoints = new THREE.Points(
    sgSnowGeo,
    new THREE.PointsMaterial({
      size: 0.28,
      map: snowTexture,
      transparent: true,
      opacity: 0.9,
      depthWrite: false
    })
  );
  snowGlobeWorld.add(sgSnowPoints);

  // Gift states
  const giftsState = {
    snowGlobe: { open: false, progress: 0, lidPivot: gift1.lidPivot, item: miniSnowGlobe, basePos: gift1Pos },
    stockings: { open: false, progress: 0, lidPivot: gift2.lidPivot, item: stockingsDisplay, basePos: gift2Pos },
    gingerRack: { open: false, progress: 0, lidPivot: gift3.lidPivot, item: gingerRack, basePos: gift3Pos }
  };

  function openGift(giftId) {
    const g = giftsState[giftId];
    if (!g) return false;
    const wasOpen = g.open;
    g.open = true;
    g.item.visible = true;
    return !wasOpen;
  }

  // Batch static tree foliage, ornaments, garlands, and gift-box walls into minimal draw calls
  // Exclude top star, wind-swaying bells, & animated gift parts + dynamic ornament/bulb materials!
  const townBells = tree.userData.bells || [];
  mergeStaticMeshes(
    group,
    [
      ...Object.values(giftsState).flatMap((g) => [g.lidPivot, g.item]),
      miniSleighPivot,
      stockingLeft,
      stockingRight,
      ...hangingCookies.map((hc) => hc.pivot),
      ...(tree.userData.star ? [tree.userData.star] : []),
      ...(townStarHit ? [townStarHit] : []),
      ...townBells.map((b) => b.mesh)
    ],
    twinklingLights.map((l) => l.mat)
  );

  const _tailWorld = new THREE.Vector3();
  const _trainLookTarget = new THREE.Vector3();
  let sgSnowUploadAccum = 0;
  let lastWindBellChimeElapsed = -9;

  function update(dt, elapsed) {
    if (group.visible) {
      // Bright, cozy staggered sequential shimmer across stars, baubles, & micro bulbs
      for (const l of twinklingLights) {
        const wave = Math.pow(0.5 + 0.5 * Math.sin(elapsed * 1.18 - l.phase), 2.5);
        l.mat.emissiveIntensity = l.kind === 'ornament' ? 0.55 + wave * 1.15 : 1.1 + wave * 1.75;
      }

      // Bright warm top star breath
      const starObj = tree.userData.star;
      if (starObj && starObj.userData.starMat) {
        const sb = 0.5 + 0.5 * Math.sin(elapsed * 1.35);
        starObj.userData.starMat.emissiveIntensity = 1.25 + sb * 0.65;
        if (starObj.userData.halo) {
          starObj.userData.halo.material.opacity = 0.72 + sb * 0.26;
        }
      }

      // Wind-swaying Christmas bells + delicate periodic wind chime sound during breeze peaks
      for (const b of townBells) {
        const gust = 0.28 + 0.72 * Math.pow(0.5 + 0.5 * Math.sin(elapsed * 0.52 + b.phase * 0.35), 2);
        b.mesh.rotation.z = b.baseRotZ + Math.sin(elapsed * 2.6 + b.phase) * 0.13 * gust;
      }
      if (onWindBellChime && elapsed - lastWindBellChimeElapsed > 8.6) {
        const globalGust = 0.5 + 0.5 * Math.sin(elapsed * 0.52);
        if (globalGust > 0.84) {
          lastWindBellChimeElapsed = elapsed;
          onWindBellChime();
        }
      }
    }
    if (snowGlobeWorld.visible) {
      for (const l of sgTreeLights) {
        const wave = Math.pow(0.5 + 0.5 * Math.sin(elapsed * 1.25 - l.phase), 2.4);
        l.mat.emissiveIntensity = l.kind === 'ornament' ? 0.18 + wave * 0.65 : 0.42 + wave * 0.92;
      }
    }

    // Animate gift box openings & floating revealed items
    Object.values(giftsState).forEach((g, idx) => {
      const target = g.open ? 1 : 0;
      g.progress += (target - g.progress) * Math.min(1, dt * 4.5);
      g.lidPivot.rotation.x = -g.progress * 2.15;

      if (g.open || g.progress > 0.02) {
        const s = Math.max(0.01, g.progress);
        g.item.scale.setScalar(s);
        g.item.position.y = g.basePos.y + 0.55 + g.progress * 0.65 + Math.sin(elapsed * 2 + idx) * 0.06;
        g.item.rotation.y = elapsed * 0.35 + idx;
      }
    });

    // Mini snow globe sleigh rotation
    miniSleighPivot.rotation.y = elapsed * 1.1;
    miniSleighPivot.position.y = Math.sin(elapsed * 2.2) * 0.05;

    // Stockings gentle sway
    stockingLeft.rotation.z = 0.08 + Math.sin(elapsed * 2.1) * 0.08;
    stockingRight.rotation.z = -0.08 - Math.sin(elapsed * 2.1 + 0.4) * 0.08;

    // Hanging gingerbread charms gentle swing
    for (const hc of hangingCookies) {
      hc.pivot.rotation.z = Math.sin(elapsed * 2.4 + hc.phase) * 0.14;
    }

    if (!snowGlobeWorld.visible) return;

    // Full-scale Snow Globe World: Santa + 2 reindeer flying FORWARD around the tree!
    sgSleighOrbit.rotation.y = elapsed * 0.52;
    sgSantaTeam.position.y = 5.2 + Math.sin(elapsed * 1.6) * 0.85;
    sgSantaTeam.rotation.z = Math.cos(elapsed * 1.6) * 0.12;
    // Animate reindeer legs galloping in the air
    for (const deer of sgSantaTeam.userData.reindeer) {
      deer.userData.legs.forEach((leg, i) => {
        leg.rotation.z = (i < 2 ? -0.45 : 0.45) + Math.sin(elapsed * 8 + i) * 0.25;
      });
    }

    // Update long iridescent Stardust Ribbon + Twinkling 4-point Star Sparkles behind Santa's sleigh
    sgSleighOrbit.updateMatrixWorld(true);
    _tailWorld.set(-0.78, 0.14, 0);
    sgSantaTeam.localToWorld(_tailWorld);
    _tailWorld.sub(snowGlobeWorld.position);
    const tailWorld = _tailWorld;

    ribbonSampleAccum += dt;
    if (ribbonSampleAccum >= 0.045 || ribbonHistory.length === 0) {
      ribbonSampleAccum = 0;
      ribbonHistory.unshift(tailWorld.clone());
      if (ribbonHistory.length > RIBBON_SEGS) ribbonHistory.pop();
    }

    const rPos = ribbonGeo.attributes.position.array;
    const rCol = ribbonGeo.attributes.color.array;
    for (let i = 0; i < RIBBON_SEGS; i++) {
      const pt = ribbonHistory[Math.min(i, ribbonHistory.length - 1)] || tailWorld;
      const t = i / (RIBBON_SEGS - 1);
      const fade = Math.pow(1 - t, 1.55);
      const halfH = (0.28 * (1 - t * 0.85)) * (0.85 + 0.15 * Math.sin(elapsed * 4 - i * 0.35));

      const vA = i * 6;
      const vB = vA + 3;
      rPos[vA] = pt.x;
      rPos[vA + 1] = pt.y + halfH;
      rPos[vA + 2] = pt.z;
      rPos[vB] = pt.x;
      rPos[vB + 1] = pt.y - halfH;
      rPos[vB + 2] = pt.z;

      // Cool ethereal starlight palette: ice-white -> aurora-blue -> soft violet fade (never fiery!)
      const cr = (0.72 + 0.28 * (1 - t)) * fade;
      const cg = (0.88 + 0.12 * (1 - t)) * fade;
      const cb = 1.0 * fade;
      rCol[vA] = cr;
      rCol[vA + 1] = cg;
      rCol[vA + 2] = cb;
      rCol[vB] = cr * 0.82;
      rCol[vB + 1] = cg * 0.92;
      rCol[vB + 2] = cb;
    }
    ribbonGeo.attributes.position.needsUpdate = true;
    ribbonGeo.attributes.color.needsUpdate = true;

    // Emit crisp 4-point twinkling starlight sparkles along the sleigh wake
    const sparklePalette = [
      [0.98, 0.99, 1.0],  // crisp starlight white
      [0.72, 0.92, 1.0],  // icy aurora cyan
      [1.0, 0.94, 0.74]   // pale champagne gold
    ];
    for (let s = 0; s < 2; s++) {
      const idx = trailCursor;
      trailCursor = (trailCursor + 1) % TRAIL_COUNT;
      trailPositions[idx * 3] = tailWorld.x + (Math.random() - 0.5) * 0.55;
      trailPositions[idx * 3 + 1] = tailWorld.y + (Math.random() - 0.5) * 0.42;
      trailPositions[idx * 3 + 2] = tailWorld.z + (Math.random() - 0.5) * 0.55;
      trailVels[idx * 3] = (Math.random() - 0.5) * 0.18;
      trailVels[idx * 3 + 1] = -0.09 - Math.random() * 0.12;
      trailVels[idx * 3 + 2] = (Math.random() - 0.5) * 0.18;
      const pal = sparklePalette[idx % sparklePalette.length];
      trailBaseColors[idx * 3] = pal[0];
      trailBaseColors[idx * 3 + 1] = pal[1];
      trailBaseColors[idx * 3 + 2] = pal[2];
      trailAges[idx] = 0;
    }

    const TRAIL_LIFE = 4.2;
    for (let i = 0; i < TRAIL_COUNT; i++) {
      if (trailAges[i] < TRAIL_LIFE) {
        trailAges[i] += dt;
        const life = Math.max(0, 1 - trailAges[i] / TRAIL_LIFE);
        const twinkle = 0.55 + 0.45 * Math.sin(elapsed * 9.5 + i * 1.7);
        const intensity = life * life * twinkle;
        trailPositions[i * 3] += trailVels[i * 3] * dt;
        trailPositions[i * 3 + 1] += trailVels[i * 3 + 1] * dt;
        trailPositions[i * 3 + 2] += trailVels[i * 3 + 2] * dt;
        trailColors[i * 3] = trailBaseColors[i * 3] * intensity;
        trailColors[i * 3 + 1] = trailBaseColors[i * 3 + 1] * intensity;
        trailColors[i * 3 + 2] = trailBaseColors[i * 3 + 2] * intensity;
      } else {
        trailColors[i * 3] = 0;
        trailColors[i * 3 + 1] = 0;
        trailColors[i * 3 + 2] = 0;
      }
    }
    trailGeo.attributes.position.needsUpdate = true;
    trailGeo.attributes.color.needsUpdate = true;

    // Physics for gift boxes dropped from Santa's sleigh
    for (const dg of droppedGifts) {
      if (!dg.landed) {
        dg.vy -= 9.5 * dt;
        dg.mesh.position.x += dg.vx * dt;
        dg.mesh.position.y += dg.vy * dt;
        dg.mesh.position.z += dg.vz * dt;
        dg.mesh.rotation.y += dg.spinY * dt;
        if (dg.mesh.position.y <= 0.2) {
          dg.mesh.position.y = 0.2;
          if (Math.abs(dg.vy) > 1.8) {
            dg.vy = Math.abs(dg.vy) * 0.28;
            dg.vx *= 0.35;
            dg.vz *= 0.35;
          } else {
            dg.vy = 0;
            dg.landed = true;
          }
        }
      }
    }

    // Snow Globe tree star mini-play
    if (sgCarolPlay.stage.visible) {
      sgCarolPlay.update(dt, elapsed);
    }

    // Update Hidden Tree-Trunk Door, 5-Car Christmas Express Train & Starlight Track!
    if (trainState.active) {
      trainState.progress += dt / trainState.duration;
      const headU = trainState.progress;

      // Open hidden trunk door while train is exiting, then smoothly close & hide it!
      const doorShouldBeOpen = headU < 0.12;
      const targetDoorAng = doorShouldBeOpen ? -1.65 : 0;
      trainState.doorAngle += (targetDoorAng - trainState.doorAngle) * Math.min(1, dt * 6);
      trunkDoorPivot.rotation.y = trainState.doorAngle;
      if (!doorShouldBeOpen && Math.abs(trainState.doorAngle) < 0.04) {
        trunkDoorGroup.visible = false;
      }

      let anyCarVisible = false;
      trainCars.forEach((car, idx) => {
        const carU = headU - CAR_OFFSETS[idx];
        if (carU > 0.008 && carU < 0.992) {
          car.visible = true;
          anyCarVisible = true;
          const pos = trackCurve.getPointAt(carU);
          const lookPt = trackCurve.getPointAt(Math.min(1, carU + 0.008));
          car.position.set(pos.x, pos.y + 0.04, pos.z);
          _trainLookTarget.set(
            lookPt.x + snowGlobeWorld.position.x,
            lookPt.y + 0.04 + snowGlobeWorld.position.y,
            lookPt.z + snowGlobeWorld.position.z
          );
          car.lookAt(_trainLookTarget);
          if (idx === 0) {
            trainHeadLight.position.set(pos.x, pos.y + 0.55, pos.z);
            trainHeadLight.intensity = 4.2;
          }
        } else {
          car.visible = false;
        }
      });

      if (!anyCarVisible && headU > 0.5) {
        trainHeadLight.intensity = 0;
      }

      // Reactive Track Lighting: lights up where the linked train is, then slowly dims to dark after passing!
      const tailU = headU - CAR_OFFSETS[CAR_OFFSETS.length - 1];
      for (const n of trackNodes) {
        if (n.u <= headU + 0.015 && n.u >= tailU - 0.015) {
          n.glow = 1.0;
        } else {
          n.glow = Math.max(0, n.glow - dt * 0.42);
        }
        n.mat.emissiveIntensity = n.glow * 2.8;
        n.mat.opacity = n.glow > 0.02 ? 0.15 + n.glow * 0.85 : 0.0;
        n.mesh.scale.setScalar(0.55 + n.glow * 0.9);
      }

      // When last car enters the Tree-Top Star, celebrate & finish cleanly!
      if (tailU >= 1.02) {
        trainState.active = false;
        trainHeadLight.intensity = 0;
        trunkDoorGroup.visible = false;
        trainCars.forEach((c) => (c.visible = false));
        if (trainState.onComplete) trainState.onComplete();
      }
    } else {
      // Idle Starlight Mode: sparse asynchronous golden starlight twinkling one by one!
      for (const n of trackNodes) {
        const wave = Math.sin(elapsed * 2.1 + n.phase);
        const pulse = wave > 0.45 ? Math.pow((wave - 0.45) / 0.55, 1.6) : 0;
        n.mat.emissiveIntensity = pulse * 2.2;
        n.mat.opacity = pulse > 0.02 ? 0.1 + pulse * 0.88 : 0.0;
        n.mesh.scale.setScalar(0.45 + pulse * 0.78);
      }
    }

    // Snow falling inside the Snow Globe World (throttled GPU buffer upload to 30Hz)
    sgSnowUploadAccum += dt;
    if (sgSnowUploadAccum >= 0.032) {
      const stepDt = sgSnowUploadAccum;
      sgSnowUploadAccum = 0;
      const arr = sgSnowGeo.attributes.position.array;
      for (let i = 0; i < sgSnowCount; i++) {
        arr[i * 3 + 1] -= stepDt * (1.2 + (i % 5) * 0.25);
        arr[i * 3] += Math.sin(elapsed * 0.8 + i) * stepDt * 0.25;
        if (arr[i * 3 + 1] < 0) {
          arr[i * 3 + 1] = 15.5;
        }
      }
      sgSnowGeo.attributes.position.needsUpdate = true;
    }
  }

  function getTrainCabCameraPose(outPos, outLook) {
    if (!trainState.active) return false;
    const u = THREE.MathUtils.clamp(trainState.progress, 0.012, 0.975);
    const cabPt = trackCurve.getPointAt(u);
    const aheadPt = trackCurve.getPointAt(Math.min(0.996, u + 0.036));
    outPos.set(
      cabPt.x + snowGlobeWorld.position.x,
      cabPt.y + snowGlobeWorld.position.y + 0.44,
      cabPt.z + snowGlobeWorld.position.z
    );
    outLook.set(
      aheadPt.x + snowGlobeWorld.position.x,
      aheadPt.y + snowGlobeWorld.position.y + 0.38,
      aheadPt.z + snowGlobeWorld.position.z
    );
    return true;
  }

  return {
    group,
    snowGlobeWorld,
    giftsState,
    openGift,
    dropGiftFromSleigh,
    startStarPlay,
    stopStarPlay,
    launchSnowGlobeTrain,
    getTrainCabCameraPose,
    trainState,
    sgCarolPlay,
    update
  };
}
