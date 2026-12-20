import * as THREE from 'three';
import { createRoundedBoxGeo } from './models/proModelingKit.js?v=202612080135';
import { tagInteractive } from './models/helpers.js?v=202612170130';
import { createPalacePMREMEnv, createGlowDotTexture } from './manorPalaceCraft.js?v=202612211900';

function makePose(posArr, targetArr) {
  const pos = new THREE.Vector3(posArr[0], posArr[1], posArr[2]);
  const dx = targetArr[0] - pos.x, dy = targetArr[1] - pos.y, dz = targetArr[2] - pos.z;
  return { pos, yaw: Math.atan2(-dx, -dz), pitch: Math.atan2(dy, Math.max(0.001, Math.hypot(dx, dz))) };
}

function createBoutiqueSignTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0e586e'; ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = '#f8df96'; ctx.lineWidth = 8; ctx.strokeRect(10, 10, 492, 108);
  ctx.fillStyle = '#fff9ea'; ctx.font = 'bold 48px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('SOLAIRE SWIM', 256, 66);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function createDeckPlankTex() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#c99764'; ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 32) {
    ctx.fillStyle = y % 64 === 0 ? 'rgba(255,232,202,0.14)' : 'rgba(92,58,28,0.14)';
    ctx.fillRect(0, y, 512, 30);
    ctx.fillStyle = 'rgba(66,40,18,0.45)'; ctx.fillRect(0, y + 30, 512, 2);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(6, 3); return t;
}

export function createCruiseShipWorld({ clientToNdc, onPlayChime, onShowToast } = {}) {
  const overlay = document.getElementById('cruise-overlay');
  if (!overlay) {
    return { open: () => {}, close: () => {}, isOpen: () => false, resize: () => {}, render: () => {}, destroy: () => {} };
  }

  const viewBtns = Array.from(document.querySelectorAll('.cr-view-btn'));
  const btnSlide = document.getElementById('btn-cr-slide');
  const btnRiver = document.getElementById('btn-cr-river');
  const btnSky = document.getElementById('btn-cr-sky');
  const btnClose = document.getElementById('btn-cr-close');

  const crScene = new THREE.Scene();
  crScene.background = new THREE.Color(0xf6aa8c);
  crScene.fog = new THREE.FogExp2(0xf4baa2, 0.0045);
  const crCamera = new THREE.PerspectiveCamera(54, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 220);

  const hemiLight = new THREE.HemisphereLight(0xffe8d6, 0x266284, 1.35);
  const sunLight = new THREE.DirectionalLight(0xffdca8, 1.85); sunLight.position.set(16, 12, -26);
  const uwLight = new THREE.PointLight(0x3ce4ff, 4.2, 26, 1.1); uwLight.position.set(0, -1.0, -9.5);
  const barLight = new THREE.PointLight(0xffdf9a, 2.8, 12, 1.2); barLight.position.set(8.6, 5.8, -2.5);
  crScene.add(hemiLight, sunLight, uwLight, barLight);

  const hullWhite = new THREE.MeshPhysicalMaterial({ color: 0xfffcf8, roughness: 0.22, clearcoat: 0.6 });
  const hullNavy = new THREE.MeshStandardMaterial({ color: 0x163862, roughness: 0.42 });
  const teakMat = new THREE.MeshStandardMaterial({ map: createDeckPlankTex(), roughness: 0.72 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf2c862, metalness: 0.72, roughness: 0.26 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0xc8f2ff, transparent: true, opacity: 0.24, roughness: 0.04, clearcoat: 1.0, side: THREE.DoubleSide, depthWrite: false });
  const waterMat = new THREE.MeshPhysicalMaterial({ color: 0x24b4d8, emissive: 0x0c546e, emissiveIntensity: 0.35, transparent: true, opacity: 0.80, roughness: 0.08, clearcoat: 1.0 });
  const coralMat = new THREE.MeshStandardMaterial({ color: 0xff6e6a, roughness: 0.38 });
  const aquaMat = new THREE.MeshStandardMaterial({ color: 0x28d6e8, roughness: 0.24 });

  const glowDotTex = createGlowDotTexture();
  let envReady = false;

  // =========================================================================
  // 1. ROLLING OCEAN, GOLDEN SUNRISE SUN DISC, STARS & GLIDING SEAGULLS
  // =========================================================================
  const oceanGeo = new THREE.PlaneGeometry(180, 180, 32, 32); oceanGeo.rotateX(-Math.PI / 2);
  const oceanBase = Float32Array.from(oceanGeo.attributes.position.array);
  const ocean = new THREE.Mesh(oceanGeo, waterMat); ocean.position.set(0, 0.85, -20); crScene.add(ocean);

  const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(9.5, 32), new THREE.MeshBasicMaterial({ color: 0xffe084, side: THREE.DoubleSide }));
  sunDisc.position.set(0, 7.5, -72); crScene.add(sunDisc);
  const sunGlow = new THREE.Mesh(new THREE.CircleGeometry(20, 32), new THREE.MeshBasicMaterial({ map: glowDotTex, color: 0xffaa56, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false }));
  sunGlow.position.set(0, 7.5, -73); crScene.add(sunGlow);

  const starArr = new Float32Array(220 * 3);
  for (let i = 0; i < 220; i++) {
    starArr[i * 3] = Math.sin(i * 11.3) * 70;
    starArr[i * 3 + 1] = 10 + Math.abs(Math.cos(i * 7.1)) * 36;
    starArr[i * 3 + 2] = -60 + (i % 5) * 18;
  }
  const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.BufferAttribute(starArr, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ map: glowDotTex, color: 0xfff4d0, size: 0.85, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
  crScene.add(stars);

  // =========================================================================
  // 2. LUXURY CRUISE SHIP HULL & UPPER FUN DECK (`y = 3.4`)
  // =========================================================================
  const ship = new THREE.Group(); crScene.add(ship);
  const deckFloor = new THREE.Mesh(createRoundedBoxGeo(28.0, 0.42, 12.2, 0.18, 2), teakMat); deckFloor.position.set(0, 3.2, 0); ship.add(deckFloor);
  const lowerFloor = new THREE.Mesh(createRoundedBoxGeo(26.0, 0.42, 11.4, 0.16, 2), teakMat); lowerFloor.position.set(0, -1.0, 0); ship.add(lowerFloor);
  const hullSideF = new THREE.Mesh(new THREE.BoxGeometry(28.0, 4.4, 0.45), hullWhite); hullSideF.position.set(0, 1.1, 6.0); ship.add(hullSideF);
  // Glass deck safety railings
  [-5.95, 5.95].forEach((rz) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(27.6, 1.05, 0.08), glassMat); rail.position.set(0, 3.92, rz);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(27.6, 0.10, 0.16), goldMat); cap.position.set(0, 4.46, rz);
    ship.add(rail, cap);
  });
  // Twin coral-and-navy cruise funnels
  [-2.6, 2.6].forEach((fz) => {
    const fn = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 1.08, 3.4, 14), coralMat); fn.position.set(-12.2, 5.1, fz);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.84, 0.88, 0.72, 14), hullNavy); cap.position.set(-12.2, 7.0, fz);
    ship.add(fn, cap);
  });

  // A. SPIRALING OCEAN WATER SLIDE (`海上螺旋水滑梯`, x = -8.2)
  const slideTower = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.15, 5.6, 14), hullWhite); slideTower.position.set(-9.6, 6.2, -2.4); ship.add(slideTower);
  const slidePts = [];
  for (let i = 0; i <= 36; i++) {
    const t = i / 36;
    const ang = t * Math.PI * 2.15 + 0.5;
    const r = THREE.MathUtils.lerp(2.2, 2.8, t);
    slidePts.push(new THREE.Vector3(-8.4 + Math.cos(ang) * r, THREE.MathUtils.lerp(8.8, 3.65, t), -0.8 + Math.sin(ang) * r));
  }
  const SLIDE_CURVE = new THREE.CatmullRomCurve3(slidePts);
  const slideTube = new THREE.Mesh(new THREE.TubeGeometry(SLIDE_CURVE, 48, 0.58, 12, false), new THREE.MeshPhysicalMaterial({ color: 0x28e2f0, emissive: 0x0c788a, emissiveIntensity: 0.25, transparent: true, opacity: 0.72, roughness: 0.08, clearcoat: 1.0, side: THREE.DoubleSide }));
  tagInteractive(slideTube, { type: 'cruiseSlide', message: '🎢 准备冲刺海上螺旋水滑梯！' });
  const splashPool = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.35, 0.55, 28), new THREE.MeshPhysicalMaterial({ color: 0x3ce4f8, transparent: true, opacity: 0.85, roughness: 0.06, clearcoat: 1.0 }));
  splashPool.position.set(-6.0, 3.62, 1.8);
  const poolRim = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.16, 8, 28), hullWhite); poolRim.rotation.x = Math.PI / 2; poolRim.position.set(-6.0, 3.88, 1.8);
  ship.add(slideTube, splashPool, poolRim);

  // B. FLOATING LAZY-RIVER RING RIDE (`漂浮圆圈漫游`, oval water loop centered at x = +1.0, z = 0)
  const RIVER_PTS = [];
  for (let i = 0; i <= 32; i++) {
    const a = (i / 32) * Math.PI * 2;
    RIVER_PTS.push(new THREE.Vector3(1.2 + Math.cos(a) * 3.8, 3.68, Math.sin(a) * 2.6));
  }
  const RIVER_CURVE = new THREE.CatmullRomCurve3(RIVER_PTS, true);
  const riverOuter = new THREE.Mesh(new THREE.CylinderGeometry(4.6, 4.6, 0.34, 36), waterMat); riverOuter.scale.set(1.0, 1, 0.72); riverOuter.position.set(1.2, 3.55, 0);
  const riverIsland = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.6, 0.65, 28), hullWhite); riverIsland.scale.set(1.0, 1, 0.62); riverIsland.position.set(1.2, 3.72, 0);
  const islPalm = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 2.6, 8), new THREE.MeshStandardMaterial({ color: 0x8a5c34 })); islPalm.position.set(1.2, 5.1, 0);
  for (let f = 0; f < 5; f++) {
    const a = (f / 5) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.6, 6), new THREE.MeshStandardMaterial({ color: 0x2f8a4c }));
    leaf.position.set(1.2 + Math.cos(a) * 0.65, 6.3, Math.sin(a) * 0.65); leaf.rotation.set(Math.sin(a) * 1.1, 0, -Math.cos(a) * 1.1); ship.add(leaf);
  }
  ship.add(riverOuter, riverIsland, islPalm);

  const ringCols = [0xff6b9d, 0x3ce0ff, 0xffd84c, 0xc298f4];
  const riverRings = ringCols.map((col, i) => {
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.19, 12, 24), new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.2, clearcoat: 0.7 }));
    r.rotation.x = Math.PI / 2;
    tagInteractive(r, { type: 'cruiseRing', message: '🛟 已坐上彩色漂浮圆圈，沿懒人河悠闲荡漾观海！' });
    ship.add(r);
    return { mesh: r, phase: i * 0.25 };
  });

  // C. OCEAN DECK DESSERT & COCKTAIL BAR (`海上甜品调酒吧`, x = +9.4, z = -2.8)
  const barGroup = new THREE.Group(); barGroup.position.set(9.4, 3.4, -2.8);
  const bCounter = new THREE.Mesh(createRoundedBoxGeo(2.2, 1.05, 4.4, 0.08, 2), hullWhite); bCounter.position.y = 0.52;
  const bTop = new THREE.Mesh(createRoundedBoxGeo(2.45, 0.12, 4.65, 0.04, 2), new THREE.MeshPhysicalMaterial({ color: 0xfff8f2, roughness: 0.16, clearcoat: 0.7 })); bTop.position.y = 1.10;
  const bCanopy = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.22, 5.0), coralMat); bCanopy.position.y = 3.0;
  [[-1.0, -2.1], [1.0, -2.1], [-1.0, 2.1], [1.0, 2.1]].forEach(([px, pz]) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.9, 8), goldMat); p.position.set(px, 1.45, pz); barGroup.add(p);
  });
  // Tropical cocktails with tiny parasols + tiered coastal desserts!
  [0x3ce0ff, 0xff8c42, 0x98f288, 0xff6b9d, 0xffe484].forEach((cCol, ci) => {
    const cz = -1.5 + ci * 0.72;
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.055, 0.22, 12), new THREE.MeshPhysicalMaterial({ color: cCol, transparent: true, opacity: 0.88, clearcoat: 1.0 }));
    cup.position.set(-0.35, 1.26, cz);
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.24, 5), goldMat); stick.position.set(-0.35, 1.38, cz);
    const umb = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.07, 8), new THREE.MeshStandardMaterial({ color: ci % 2 === 0 ? 0xff4c78 : 0xffd242 })); umb.position.set(-0.35, 1.48, cz);
    barGroup.add(cup, stick, umb);
  });
  const cakeTier = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.30, 0.22, 20), new THREE.MeshStandardMaterial({ color: 0xffd8e4, roughness: 0.42 })); cakeTier.position.set(0.35, 1.28, 0);
  const cakeTop = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.20, 0.16, 18), new THREE.MeshStandardMaterial({ color: 0xffe69c, roughness: 0.45 })); cakeTop.position.set(0.35, 1.46, 0);
  barGroup.add(bCounter, bTop, bCanopy, cakeTier, cakeTop);
  tagInteractive(barGroup, { type: 'cruiseBar', message: '🍹 调酒师为您送上冰爽「碧海蓝礁」鸡尾酒与芒果慕斯甜点！' });
  ship.add(barGroup);

  // D. SEASIDE SWIMWEAR BOUTIQUE (`甲板泳装精品店`, x = +9.4, z = +2.8)
  const shopGroup = new THREE.Group(); shopGroup.position.set(9.4, 3.4, 2.8);
  const sWall = new THREE.Mesh(createRoundedBoxGeo(2.8, 2.85, 4.4, 0.08, 2), hullWhite); sWall.position.set(0.6, 1.42, 0);
  const sAwning = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.24, 4.8), aquaMat); sAwning.position.set(0, 2.88, 0); sAwning.rotation.z = 0.14;
  const sSign = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.56), new THREE.MeshBasicMaterial({ map: createBoutiqueSignTex() }));
  sSign.rotation.y = -Math.PI / 2; sSign.position.set(-1.55, 3.22, 0);
  // 3 Mannequins wearing colorful swimsuits!
  [[-1.35, 0xff5a82], [0.0, 0x2ec8f4], [1.35, 0x1a3868]].forEach(([mz, col], mi) => {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.08, 14), goldMat); base.position.set(-0.92, 0.04, mz);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.72, 8), goldMat); pole.position.set(-0.92, 0.42, mz);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.52, 6, 12), new THREE.MeshStandardMaterial({ color: col, roughness: 0.48 })); torso.position.set(-0.92, 1.15, mz);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), new THREE.MeshStandardMaterial({ color: 0xf4dfd2, roughness: 0.65 })); head.position.set(-0.92, 1.66, mz);
    // Woven straw sunhat!
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.03, 14), new THREE.MeshStandardMaterial({ color: 0xe6c888, roughness: 0.85 })); brim.position.set(-0.92, 1.78, mz);
    if (mi === 1) { const band = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.12, 12), new THREE.MeshStandardMaterial({ color: 0xfaf6f2 })); band.position.set(-0.92, 1.14, mz); shopGroup.add(band); }
    shopGroup.add(base, pole, torso, head, brim);
  });
  shopGroup.add(sWall, sAwning, sSign);
  tagInteractive(shopGroup, { type: 'cruiseShop', message: '👙 欢迎光临「SOLAIRE SWIM」甲板泳装店！珊瑚红连体、碧海比基尼与草编遮阳帽任你挑选～' });
  ship.add(shopGroup);

  // =========================================================================
  // 3. LOWER PANORAMIC SUNRISE & UNDERWATER OBSERVATION LOUNGE (`y = -0.8`)
  // =========================================================================
  const obsGlassMat = new THREE.MeshPhysicalMaterial({ color: 0xe6f8ff, transparent: true, opacity: 0.06, roughness: 0.02, clearcoat: 1.0, side: THREE.DoubleSide, depthWrite: false });
  const obsWall = new THREE.Mesh(new THREE.PlaneGeometry(18.0, 3.8), obsGlassMat); obsWall.position.set(0, 0.9, -5.6); ship.add(obsWall);
  // Crystal-clear Deep-Ocean Aquarium Backdrop BELOW waterline so seal, clownfish & anemones POP vividly!
  const uwBackdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(34, 6.2),
    new THREE.MeshBasicMaterial({ color: 0x0c5c88, transparent: true, opacity: 0.88, side: THREE.DoubleSide })
  );
  uwBackdrop.position.set(0, -2.25, -14.8); crScene.add(uwBackdrop);
  const obsArchT = new THREE.Mesh(new THREE.BoxGeometry(18.8, 0.36, 0.42), goldMat); obsArchT.position.set(0, 2.86, -5.6);
  const obsArchB = new THREE.Mesh(new THREE.BoxGeometry(18.8, 0.36, 0.42), goldMat); obsArchB.position.set(0, -0.84, -5.6);
  ship.add(obsArchT, obsArchB);
  // Plush ivory observation banquettes
  [-3.8, 3.8].forEach((bx) => {
    const sofa = new THREE.Mesh(createRoundedBoxGeo(4.4, 0.56, 1.15, 0.08, 2), hullWhite); sofa.position.set(bx, -0.52, -2.4); ship.add(sofa);
  });

  // Underwater Reef & Sea Anemones visible right outside the panoramic glass (`z = -7.2..-14`)!
  const reefBase = new THREE.Mesh(new THREE.BoxGeometry(24, 1.2, 8.5), new THREE.MeshStandardMaterial({ color: 0x3b6e82, roughness: 0.92 }));
  reefBase.position.set(0, -3.4, -10.5); crScene.add(reefBase);
  const anemoneArms = [];
  [-4.2, 3.2].forEach((ax) => {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.72, 6, 8), new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xff7eb4 : 0xc288f8, emissive: 0x481a38, emissiveIntensity: 0.35, roughness: 0.55 }));
      arm.position.set(ax + Math.cos(a) * 0.45, -2.2, -8.6 + Math.sin(a) * 0.45);
      anemoneArms.push({ mesh: arm, phase: i * 0.7 + ax });
      crScene.add(arm);
    }
  });

  // 1) SPOTTED BABY SEAL (`小海豹`) waving its front flipper right in front of the viewing window!
  const seal = new THREE.Group(); seal.position.set(-0.6, -0.35, -7.8);
  const sealMat = new THREE.MeshStandardMaterial({ color: 0x9aa8b8, roughness: 0.48 });
  const sealSpotMat = new THREE.MeshStandardMaterial({ color: 0x5c6878, roughness: 0.56 });
  const sealBelly = new THREE.MeshStandardMaterial({ color: 0xf4f6f8, roughness: 0.58 });
  const sBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.46, 0.92, 10, 16), sealMat); sBody.rotation.z = Math.PI / 2;
  [[-0.35, 0.25, 0.40], [-0.08, 0.14, 0.44], [-0.52, -0.05, 0.42], [0.08, 0.34, 0.34]].forEach(([sx, sy, sz]) => {
    const sp = new THREE.Mesh(new THREE.SphereGeometry(0.085, 8, 6), sealSpotMat); sp.scale.set(1.2, 0.85, 0.35); sp.position.set(sx, sy, sz); seal.add(sp);
  });
  const sHead = new THREE.Mesh(new THREE.SphereGeometry(0.40, 16, 14), sealMat); sHead.position.set(0.72, 0.16, 0.1);
  const sMuz = new THREE.Mesh(new THREE.SphereGeometry(0.20, 12, 10), sealBelly); sMuz.scale.set(1.2, 0.75, 0.9); sMuz.position.set(1.02, 0.08, 0.2);
  const eyeM = new THREE.MeshStandardMaterial({ color: 0x161414, roughness: 0.1 });
  [-0.14, 0.14].forEach((ez) => { const e = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), eyeM); e.position.set(0.95, 0.26, 0.26 + ez * 0.5); seal.add(e); });
  const sNose = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), eyeM); sNose.position.set(1.18, 0.12, 0.24);
  const sealFlipperR = new THREE.Group(); sealFlipperR.position.set(0.32, 0.02, 0.44);
  const flipBlade = new THREE.Mesh(new THREE.SphereGeometry(0.24, 10, 8), sealMat); flipBlade.scale.set(0.65, 1.4, 0.28); flipBlade.position.y = 0.22;
  sealFlipperR.add(flipBlade);
  const sealFlipperL = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), sealMat); sealFlipperL.scale.set(0.6, 1.2, 0.25); sealFlipperL.position.set(0.28, -0.18, -0.40);
  const sTail = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.56, 8), sealMat); sTail.rotation.z = Math.PI / 2; sTail.position.set(-0.92, 0, 0);
  seal.add(sBody, sHead, sMuz, sNose, sealFlipperR, sealFlipperL, sTail);
  tagInteractive(seal, { type: 'sealWave', message: '🦭 可爱的小海豹凑到玻璃前朝你热情挥手打招呼啦～' });
  crScene.add(seal);
  let sealWaveBoost = 0;

  // 2) Clownfish Family (`小丑鱼一家`, 5 fish darting in & out of anemones!)
  const clownFish = [];
  for (let i = 0; i < 5; i++) {
    const cf = new THREE.Group();
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), new THREE.MeshStandardMaterial({ color: 0xff6e18, roughness: 0.36 })); body.scale.set(1.45, 0.92, 0.55);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.08, 12), new THREE.MeshStandardMaterial({ color: 0xffffff })); band.rotation.z = Math.PI / 2;
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.18, 6), new THREE.MeshStandardMaterial({ color: 0xff6e18 })); tail.rotation.z = -Math.PI / 2; tail.position.x = -0.26;
    cf.add(body, band, tail);
    cf.position.set(i < 3 ? -4.2 : 3.2, -1.6 + (i % 3) * 0.42, -8.4);
    crScene.add(cf);
    clownFish.push({ mesh: cf, homeX: i < 3 ? -4.2 : 3.2, phase: i * 1.3 });
  }

  // 3) Green Sea Turtle + 4) Pulsing Bioluminescent Jellyfish + 5) Leaping Dolphin
  const turtle = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.68, 16, 12), new THREE.MeshStandardMaterial({ color: 0x3a7a56, roughness: 0.65 })); shell.scale.set(1.25, 0.46, 0.95);
  const tHead = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), new THREE.MeshStandardMaterial({ color: 0x5c9670 })); tHead.position.set(0.88, 0.06, 0);
  const tFlipL = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.24), tHead.material); tFlipL.position.set(0.35, -0.05, 0.65);
  const tFlipR = tFlipL.clone(); tFlipR.position.z = -0.65;
  turtle.add(shell, tHead, tFlipL, tFlipR); turtle.position.set(-6, -0.6, -11.5); crScene.add(turtle);

  const jellies = [0xffa4d8, 0x7cf0ff, 0xd8a8ff].map((col, i) => {
    const j = new THREE.Group();
    const bell = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.6), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.72, side: THREE.DoubleSide }));
    j.add(bell);
    for (let t = 0; t < 4; t++) {
      const tent = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.008, 0.72, 5), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.65 }));
      tent.position.set(Math.cos(t * 1.57) * 0.16, -0.35, Math.sin(t * 1.57) * 0.16); j.add(tent);
    }
    j.position.set(4.5 + i * 1.8, -0.8 + i * 0.4, -10.5 - i * 1.2); crScene.add(j);
    return { mesh: j, baseX: j.position.x, baseY: j.position.y, phase: i * 1.9 };
  });

  // Rising underwater bubble stream
  const bubArr = new Float32Array(36 * 3);
  const bubGeo = new THREE.BufferGeometry(); bubGeo.setAttribute('position', new THREE.BufferAttribute(bubArr, 3));
  const bubbles = new THREE.Points(bubGeo, new THREE.PointsMaterial({ map: glowDotTex, color: 0xe6fbff, size: 0.24, transparent: true, opacity: 0.72, depthWrite: false }));
  crScene.add(bubbles);

  // =========================================================================
  // 4. SKY MODES, CAMERA PRESETS, WATER SLIDE & LAZY-RIVER FPV RIDES
  // =========================================================================
  let skyMode = 'sunrise'; // 'sunrise' | 'day' | 'sunset' | 'night'
  function applySky() {
    if (skyMode === 'sunrise') {
      crScene.background.setHex(0xf4a88e); crScene.fog.color.setHex(0xf4bba2);
      hemiLight.color.setHex(0xffe6d4); sunLight.color.setHex(0xffd298); sunLight.intensity = 1.9;
      sunDisc.visible = true; sunGlow.visible = true; sunDisc.position.y = 7.5; stars.visible = false;
      if (btnSky) btnSky.textContent = '🌅 海上日出';
    } else if (skyMode === 'day') {
      crScene.background.setHex(0x7ac6f8); crScene.fog.color.setHex(0xb8e0fc);
      hemiLight.color.setHex(0xffffff); sunLight.color.setHex(0xfffaf0); sunLight.intensity = 2.0;
      sunDisc.visible = true; sunGlow.visible = true; sunDisc.position.y = 22.0; stars.visible = false;
      if (btnSky) btnSky.textContent = '☀️ 碧海蓝天';
    } else if (skyMode === 'sunset') {
      crScene.background.setHex(0xe27c78); crScene.fog.color.setHex(0xe89ea0);
      hemiLight.color.setHex(0xffd2bc); sunLight.color.setHex(0xff9c58); sunLight.intensity = 1.65;
      sunDisc.visible = true; sunGlow.visible = true; sunDisc.position.y = 5.2; stars.visible = false;
      if (btnSky) btnSky.textContent = '🌇 橘海日落';
    } else {
      crScene.background.setHex(0x101836); crScene.fog.color.setHex(0x182248);
      hemiLight.color.setHex(0x98b4ee); sunLight.color.setHex(0x8aa8ff); sunLight.intensity = 0.55;
      sunDisc.visible = false; sunGlow.visible = false; stars.visible = true;
      if (btnSky) btnSky.textContent = '🌙 星夜邮轮';
    }
  }
  applySky();

  const VIEW_POSES = {
    overview: makePose([0.5, 9.6, 15.6], [0.0, 4.4, -1.2]),
    fundeck: makePose([-4.2, 6.8, 7.6], [-2.0, 4.2, -0.5]),
    shops: makePose([3.6, 5.8, 6.8], [9.2, 4.6, 0.2]),
    underwater_lounge: makePose([0.0, 0.9, 1.4], [0.0, 0.4, -9.2])
  };
  let openFlag = false, activeView = 'overview';
  let rideMode = null; // null | 'slide' | 'river'
  let slideT = 0, riverT = 0;
  const camPos = VIEW_POSES.overview.pos.clone(), tgtPos = VIEW_POSES.overview.pos.clone();
  let camYaw = VIEW_POSES.overview.yaw, camPitch = VIEW_POSES.overview.pitch, tgtYaw = camYaw, tgtPitch = camPitch;
  let draggingLook = false, ptrDown = { x: 0, y: 0 }, lastPtr = { x: 0, y: 0 };
  const keysHeld = new Set();
  const raycaster = new THREE.Raycaster(), pointerNdc = new THREE.Vector2();

  function setPreset(mode) {
    rideMode = null; activeView = VIEW_POSES[mode] ? mode : 'overview';
    const p = VIEW_POSES[activeView]; tgtPos.copy(p.pos); tgtYaw = p.yaw; tgtPitch = p.pitch;
    crScene.fog.density = activeView === 'underwater_lounge' ? 0.0014 : 0.0040;
    viewBtns.forEach((b) => b.classList.toggle('active', b.dataset.crView === activeView));
  }

  function open() {
    if (openFlag) return; openFlag = true;
    document.body.classList.add('subworld-active');
    overlay.hidden = false; overlay.classList.add('is-open');
    setPreset('overview'); camPos.copy(VIEW_POSES.overview.pos); camYaw = VIEW_POSES.overview.yaw; camPitch = VIEW_POSES.overview.pitch;
    resize(); onPlayChime?.();
    onShowToast?.('🛳️ 欢迎登上「星海梦幻号豪华游轮」！体验螺旋水滑梯、漂浮圆圈、甜品酒吧、泳装店与底层日出海底观景舱！', 4800);
  }
  function close() {
    if (!openFlag) return; openFlag = false; rideMode = null; keysHeld.clear();
    overlay.classList.remove('is-open'); overlay.hidden = true;
    document.body.classList.remove('subworld-active');
  }
  function resize() { crCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight); crCamera.updateProjectionMatrix(); }

  function render(renderer, dt, elapsed) {
    if (!openFlag) return;
    if (!envReady) { const e = createPalacePMREMEnv(renderer); if (e) crScene.environment = e; envReady = true; }
    const stepDt = Math.min(dt || 0.016, 0.05);

    // Rolling animated ocean
    const op = oceanGeo.attributes.position.array;
    for (let i = 0; i < op.length; i += 3) {
      op[i + 1] = Math.sin(oceanBase[i] * 0.14 + elapsed * 1.4) * 0.28 + Math.cos(oceanBase[i + 2] * 0.16 - elapsed * 1.1) * 0.22;
    }
    oceanGeo.attributes.position.needsUpdate = true;

    // Lazy river rings drifting around the deck
    riverRings.forEach((rr) => {
      const pt = RIVER_CURVE.getPoint((elapsed * 0.08 + rr.phase) % 1);
      rr.mesh.position.set(pt.x, pt.y + Math.sin(elapsed * 2.2 + rr.phase * 10) * 0.03, pt.z);
    });

    // Underwater marine wildlife authentic behaviors!
    if (sealWaveBoost > 0) sealWaveBoost = Math.max(0, sealWaveBoost - stepDt);
    seal.position.x = -0.6 + Math.sin(elapsed * 0.5) * 1.8;
    seal.position.y = -0.35 + Math.sin(elapsed * 1.2) * 0.25;
    seal.rotation.z = Math.sin(elapsed * 0.9) * 0.12;
    // Waving front flipper right at the viewer!
    const waveSpeed = sealWaveBoost > 0 ? 11.0 : 5.8;
    sealFlipperR.rotation.z = Math.sin(elapsed * waveSpeed) * 0.65 - 0.35;

    clownFish.forEach((cf) => {
      cf.mesh.position.x = cf.homeX + Math.sin(elapsed * 1.8 + cf.phase) * 0.85;
      cf.mesh.position.y = -1.6 + Math.cos(elapsed * 2.2 + cf.phase) * 0.35;
      cf.mesh.position.z = -8.4 + Math.sin(elapsed * 1.3 + cf.phase) * 0.55;
      cf.mesh.rotation.y = Math.cos(elapsed * 1.8 + cf.phase) > 0 ? 0 : Math.PI;
    });
    anemoneArms.forEach((aa) => { aa.mesh.rotation.z = Math.sin(elapsed * 2.0 + aa.phase) * 0.24; });
    turtle.position.x = ((elapsed * 1.2) % 24) - 12;
    turtle.position.y = -0.5 + Math.sin(elapsed * 1.1) * 0.22;
    tFlipL.rotation.x = Math.sin(elapsed * 2.6) * 0.38; tFlipR.rotation.x = -tFlipL.rotation.x;
    jellies.forEach((j) => {
      const pulse = Math.sin(elapsed * 2.4 + j.phase);
      j.mesh.scale.set(1 + pulse * 0.14, 1 - pulse * 0.12, 1 + pulse * 0.14);
      j.mesh.position.y = j.baseY + Math.sin(elapsed * 1.2 + j.phase) * 0.45;
    });
    const ba = bubGeo.attributes.position.array;
    for (let i = 0; i < 36; i++) {
      ba[i * 3] = Math.sin(i * 4.2) * 7.5;
      ba[i * 3 + 1] = -2.8 + ((elapsed * 1.4 + i * 0.27) % 3.6);
      ba[i * 3 + 2] = -7.6 - (i % 4) * 0.8;
    }
    bubGeo.attributes.position.needsUpdate = true;

    // Rides or WASD exploration
    if (rideMode === 'slide') {
      slideT += stepDt * 0.28;
      if (slideT >= 1) { rideMode = null; onShowToast?.('💦 哗啦！成功冲进海水滑梯清凉泳池！', 2800); setPreset('fundeck'); }
      else {
        const pt = SLIDE_CURVE.getPoint(slideT), ah = SLIDE_CURVE.getPoint(Math.min(1, slideT + 0.04));
        tgtPos.set(pt.x, pt.y + 0.55, pt.z);
        tgtYaw = Math.atan2(-(ah.x - pt.x), -(ah.z - pt.z)); tgtPitch = -0.32;
      }
    } else if (rideMode === 'river') {
      riverT = (riverT + stepDt * 0.08) % 1;
      const pt = RIVER_CURVE.getPoint(riverT);
      tgtPos.set(pt.x, pt.y + 0.72, pt.z);
    } else if (keysHeld.size > 0) {
      const fwdX = -Math.sin(camYaw), fwdZ = -Math.cos(camYaw), rgtX = Math.cos(camYaw), rgtZ = -Math.sin(camYaw);
      let mx = 0, mz = 0;
      if (keysHeld.has('KeyW') || keysHeld.has('ArrowUp')) { mx += fwdX; mz += fwdZ; }
      if (keysHeld.has('KeyS') || keysHeld.has('ArrowDown')) { mx -= fwdX; mz -= fwdZ; }
      if (keysHeld.has('KeyA') || keysHeld.has('ArrowLeft')) { mx -= rgtX; mz -= rgtZ; }
      if (keysHeld.has('KeyD') || keysHeld.has('ArrowRight')) { mx += rgtX; mz += rgtZ; }
      const len = Math.hypot(mx, mz);
      if (len > 0) { tgtPos.x = THREE.MathUtils.clamp(tgtPos.x + (mx / len) * stepDt * 5.2, -13, 13); tgtPos.z = THREE.MathUtils.clamp(tgtPos.z + (mz / len) * stepDt * 5.2, -5.2, 16); }
    }

    camPos.lerp(tgtPos, Math.min(1, stepDt * 7.5));
    camYaw = THREE.MathUtils.lerp(camYaw, tgtYaw, Math.min(1, stepDt * 7.5));
    camPitch = THREE.MathUtils.lerp(camPitch, tgtPitch, Math.min(1, stepDt * 7.5));
    crCamera.position.copy(camPos); crCamera.rotation.set(camPitch, camYaw, 0, 'YXZ');
    renderer.render(crScene, crCamera);
  }

  viewBtns.forEach((b) => b.addEventListener('click', () => { setPreset(b.dataset.crView); onPlayChime?.(); }));
  btnSlide?.addEventListener('click', () => { rideMode = 'slide'; slideT = 0; onPlayChime?.(); onShowToast?.('🎢 第一视角冲下海上螺旋水滑梯！', 2800); });
  btnRiver?.addEventListener('click', () => { rideMode = rideMode === 'river' ? null : 'river'; onPlayChime?.(); onShowToast?.(rideMode ? '🛟 已坐上漂浮圆圈！拖拽环顾阳光海面，点 ESC 退出～' : '🛟 已离开漂浮圆圈！', 3200); });
  btnSky?.addEventListener('click', () => { skyMode = skyMode === 'sunrise' ? 'day' : skyMode === 'day' ? 'sunset' : skyMode === 'sunset' ? 'night' : 'sunrise'; applySky(); onPlayChime?.(); });
  btnClose?.addEventListener('click', close);

  function onPointerDown(e) {
    if (!openFlag || e.target.closest('button, .mn-top-bar, .mn-hint-pill')) return;
    draggingLook = true; ptrDown = { x: e.clientX, y: e.clientY }; lastPtr = { x: e.clientX, y: e.clientY };
  }
  function onPointerMove(e) {
    if (!openFlag || !draggingLook) return;
    const dx = e.clientX - lastPtr.x, dy = e.clientY - lastPtr.y; lastPtr = { x: e.clientX, y: e.clientY };
    tgtYaw -= dx * 0.0045; tgtPitch = THREE.MathUtils.clamp(tgtPitch - dy * 0.004, -0.75, 0.72);
  }
  function onPointerUp(e) {
    if (!openFlag) return; draggingLook = false;
    if (e.target.closest('button, .mn-top-bar, .mn-hint-pill') || Math.hypot(e.clientX - ptrDown.x, e.clientY - ptrDown.y) > 8) return;
    const ndc = clientToNdc ? clientToNdc(e.clientX, e.clientY) : { x: (e.clientX / window.innerWidth) * 2 - 1, y: -(e.clientY / window.innerHeight) * 2 + 1 };
    pointerNdc.set(ndc.x, ndc.y); raycaster.setFromCamera(pointerNdc, crCamera);
    const hits = raycaster.intersectObjects([slideTube, barGroup, shopGroup, seal, ...riverRings.map((r) => r.mesh)], true);
    const meta = hits.find((h) => h.object.userData?.interact)?.object.userData.interact;
    if (!meta) return;
    onPlayChime?.();
    if (meta.type === 'cruiseSlide') { rideMode = 'slide'; slideT = 0; }
    else if (meta.type === 'cruiseRing') { rideMode = 'river'; }
    else if (meta.type === 'sealWave') { sealWaveBoost = 3.2; }
    onShowToast?.(meta.message, 3200);
  }
  function onKeyDown(e) { if (!openFlag) return; if (e.key === 'Escape') { if (rideMode) { rideMode = null; return; } close(); return; } keysHeld.add(e.code); }
  function onKeyUp(e) { keysHeld.delete(e.code); }

  overlay.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  return {
    open, close, isOpen: () => openFlag, resize, render,
    destroy: () => { close(); overlay.removeEventListener('pointerdown', onPointerDown); window.removeEventListener('pointermove', onPointerMove); window.removeEventListener('pointerup', onPointerUp); window.removeEventListener('keydown', onKeyDown); window.removeEventListener('keyup', onKeyUp); }
  };
}
