import * as THREE from 'three';
import { createRoundedBoxGeo } from './models/proModelingKit.js?v=202612080135';

/**
 * 3D "NICE CREAM" Blue-Christmas Gelato Café + Sculpted Owner Girl Avatar + Papa's Freezeria Mini-Game
 * Triggered by double-clicking the Baby-Blue Ice Cream / Flower Truck behind the Warm Cabin
 * or clicking `🍦 冰淇淋店` in the top navigation bar.
 * Features:
 *  - Cozy baby-blue (#9cc9e2) & cream concrete interior with "NICE CREAM • happy holidays •" chalk doodles
 *  - Giant plush Gingerbread Man + Sculpted 3D Cute Owner Girl ("漂亮小姐姐 / 也就是我") in camel coat & turtleneck
 *  - Brushed steel café counter & signature mint-choc gelato + red cocoa mug table display
 *  - Interactive 4-step Papa's Freezeria gelato & holiday cocoa assembly with real-time 3D counter preview!
 */

const COINS_STORAGE_KEY = 'nice-cream-shop-coins-v1';

const CONTAINERS = [
  { id: 'blueCup', label: '🩵 NICE CREAM 蓝杯' },
  { id: 'cone', label: '🧇 酥脆华夫筒' },
  { id: 'redMug', label: '❤️ 圣诞红可可杯' }
];

const FLAVORS = [
  { id: 'mint', label: '🌿 薄荷巧克力', hex: 0xa8e0c2, chipHex: 0x2f231e },
  { id: 'sesame', label: '🖤 黑芝麻奥利奥', hex: 0x62676f, chipHex: 0x22252b },
  { id: 'strawberry', label: '🍓 草莓酸奶', hex: 0xf6a9bd, chipHex: 0xd94b6b },
  { id: 'vanilla', label: '🍦 香草牛乳', hex: 0xfaf4e4, chipHex: 0xe6d4a8 },
  { id: 'matcha', label: '🍵 宇治抹茶', hex: 0x8dc27a, chipHex: 0x4b7438 },
  { id: 'cocoa', label: '🍫 圣诞浓巧', hex: 0x6b3f2b, chipHex: 0x3b1f14 }
];

const SAUCES = [
  { id: 'choco', label: '🍫 浓巧酱', hex: 0x3d2218 },
  { id: 'berry', label: '🍓 覆盆子酱', hex: 0xd63653 },
  { id: 'caramel', label: '🍯 焦糖海盐', hex: 0xd98a32 },
  { id: 'cream', label: '☁️ 绵密奶盖', hex: 0xfff8ed }
];

const TOPPINGS = [
  { id: 'gingerbread', label: '🍪 姜饼人饼干' },
  { id: 'marshmallow', label: '🍡 软绵棉花糖' },
  { id: 'berries', label: '🍓 树莓开心果碎' },
  { id: 'upsideCone', label: '🧇 倒插酥脆蛋筒' },
  { id: 'spoons', label: '🥄 粉黄小勺' }
];

const CUSTOMERS = ['店主小姐姐', '姜饼小人', '圣诞老人', '雪山小狐狸', '北极小熊'];

function loadCoins() {
  try {
    const v = parseInt(localStorage.getItem(COINS_STORAGE_KEY) || '120', 10);
    return Number.isFinite(v) ? v : 120;
  } catch {
    return 120;
  }
}

function saveCoins(val) {
  try {
    localStorage.setItem(COINS_STORAGE_KEY, String(val));
  } catch {
    // ignore
  }
}

function createChalkWindowTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Baby-blue interior window backing
  ctx.fillStyle = '#9cc9e2';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle vertical reflection streaks
  ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
  ctx.fillRect(28, 120, 195, 340);
  ctx.fillRect(275, 120, 200, 340);

  // Scallop banner + "• happy holidays •" chalk header
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  for (let x = 24; x < 488; x += 32) {
    ctx.beginPath();
    ctx.arc(x + 16, 40, 16, 0, Math.PI);
    ctx.stroke();
  }
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('• happy holidays •', 256, 92);

  // Chalk drawings of cake, ice cream cone, gingerbread men & warm cocoa cups
  ctx.strokeStyle = 'rgba(255,255,255,0.92)';
  ctx.lineWidth = 3;
  // Border frames
  ctx.strokeRect(42, 130, 180, 320);
  ctx.strokeRect(284, 130, 184, 320);

  // Left doodles: layer cake + ice cream cone
  ctx.strokeRect(75, 195, 75, 34);
  ctx.strokeRect(86, 165, 52, 30);
  ctx.beginPath();
  ctx.moveTo(165, 215);
  ctx.lineTo(183, 256);
  ctx.lineTo(200, 215);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(182, 204, 17, Math.PI, 0);
  ctx.stroke();

  // Right doodles: 2 cute gingerbread outlines + cocoa mugs
  [335, 415].forEach((gx) => {
    ctx.beginPath();
    ctx.arc(gx, 255, 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeRect(gx - 15, 272, 30, 34);
  });
  [325, 376, 427].forEach((mx) => {
    ctx.strokeRect(mx - 14, 360, 28, 36);
    ctx.fillStyle = '#ffffff';
    ctx.font = '12px sans-serif';
    ctx.fillText('HO', mx, 382);
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCupLabelTexture(bgHex, textHex) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 192;
  const ctx = c.getContext('2d');
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 512, 192);
  ctx.fillStyle = textHex;
  ctx.font = 'bold 46px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('NICE CREAM', 256, 98);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPosterTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 340;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#edf3f8';
  ctx.fillRect(0, 0, 256, 340);
  ctx.fillStyle = '#4c86b5';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.fillText('Winter Is', 22, 46);
  ctx.fillText('Feeling', 22, 84);
  ctx.fillText('Warm', 22, 122);
  // Warm gingerbread scoop illustration
  ctx.fillStyle = '#d49a74';
  ctx.beginPath();
  ctx.arc(130, 235, 62, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#c86f36';
  ctx.beginPath();
  ctx.arc(130, 175, 24, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createFasciaSignTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 110;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#8cc0dd';
  ctx.fillRect(0, 0, 512, 110);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 48px sans-serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('NICE CREAM', 24, 58);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGingerbreadCookieMesh(scale = 1) {
  const g = new THREE.Group();
  const doughMat = new THREE.MeshStandardMaterial({ color: 0xb76a32, roughness: 0.72 });
  const pinkMat = new THREE.MeshStandardMaterial({ color: 0xf49ec4, roughness: 0.4 });
  const blueMat = new THREE.MeshStandardMaterial({ color: 0x7bc2e8, roughness: 0.4 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xfff8ef, roughness: 0.45 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x2c1b13, roughness: 0.5 });

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), doughMat);
  head.scale.set(1.05, 0.96, 0.42);
  head.position.y = 0.24;
  const torso = new THREE.Mesh(createRoundedBoxGeo(0.24, 0.28, 0.09, 0.035, 1), doughMat);
  torso.position.y = 0.02;

  [-1, 1].forEach((side) => {
    const arm = new THREE.Mesh(createRoundedBoxGeo(0.18, 0.08, 0.075, 0.03, 1), doughMat);
    arm.position.set(side * 0.16, 0.08, 0);
    arm.rotation.z = side * 0.36;
    const leg = new THREE.Mesh(createRoundedBoxGeo(0.09, 0.19, 0.08, 0.03, 1), doughMat);
    leg.position.set(side * 0.07, -0.17, 0);
    const cuff = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), blueMat);
    cuff.position.set(side * 0.22, 0.11, 0.04);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), darkMat);
    eye.position.set(side * 0.052, 0.26, 0.068);
    g.add(arm, leg, cuff, eye);
  });

  const bow = new THREE.Mesh(createRoundedBoxGeo(0.09, 0.042, 0.03, 0.01, 1), new THREE.MeshStandardMaterial({ color: 0xa67cc9 }));
  bow.position.set(0, 0.13, 0.055);
  const heart1 = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), pinkMat);
  heart1.position.set(0, 0.05, 0.052);
  const heart2 = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), pinkMat);
  heart2.position.set(0, -0.02, 0.052);
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.008, 6, 12, Math.PI), darkMat);
  smile.rotation.z = Math.PI;
  smile.position.set(0, 0.21, 0.064);

  g.add(head, torso, bow, heart1, heart2, smile);
  g.scale.setScalar(scale);
  return g;
}

/**
 * Giant Plush Gingerbread Man (`巨型姜饼人玩偶`) seated beside the Owner Girl on the baby-blue bench.
 */
function createGiantPlushGingerbread() {
  const g = new THREE.Group();
  const plushMat = new THREE.MeshStandardMaterial({ color: 0xc26e2d, roughness: 0.85 });
  const whiteMat = new THREE.MeshStandardMaterial({ color: 0xfbf7f2, roughness: 0.55 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xcf2f26, roughness: 0.45 });
  const ribbonMat = new THREE.MeshStandardMaterial({ color: 0x6ea8d6, roughness: 0.42 });
  const navyBtnMat = new THREE.MeshStandardMaterial({ color: 0x162447, roughness: 0.42 });

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.56, 20, 16), plushMat);
  head.scale.set(1.06, 0.96, 0.58);
  head.position.set(0, 1.48, 0);

  const torso = new THREE.Mesh(createRoundedBoxGeo(0.92, 0.98, 0.46, 0.2, 2), plushMat);
  torso.position.set(0, 0.62, 0);

  // Cute round cheeks, white frosting eyes, wide red smile & blue neck ribbon + bell
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), whiteMat);
    eye.scale.set(1, 0.85, 0.5);
    eye.position.set(side * 0.19, 1.56, 0.31);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.56, 8, 12), plushMat);
    arm.position.set(side * 0.58, 0.92, 0.04);
    arm.rotation.z = side * -0.58;
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.58, 8, 12), plushMat);
    leg.rotation.x = Math.PI / 2 - 0.18;
    leg.position.set(side * 0.25, 0.16, 0.36);
    g.add(eye, arm, leg);
  });

  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.036, 8, 18, Math.PI), redMat);
  smile.rotation.z = Math.PI;
  smile.position.set(0, 1.38, 0.3);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.05, 8, 18), ribbonMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 1.06, 0.02);

  [0.72, 0.48].forEach((by) => {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 10), navyBtnMat);
    btn.scale.z = 0.5;
    btn.position.set(0, by, 0.22);
    g.add(btn);
  });

  g.add(head, torso, smile, collar);
  return g;
}

function createAnimeDollFaceTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Porcelain fair ivory skin
  ctx.fillStyle = '#fff3f0';
  ctx.fillRect(0, 0, 512, 512);

  // Soft forehead & cheek warmth gradient
  const cheekGlow = ctx.createRadialGradient(256, 290, 20, 256, 290, 145);
  cheekGlow.addColorStop(0, 'rgba(255, 224, 224, 0.42)');
  cheekGlow.addColorStop(1, 'rgba(255, 243, 240, 0)');
  ctx.fillStyle = cheekGlow;
  ctx.fillRect(0, 0, 512, 512);

  // Rosy under-eye / cheek blush
  [-48, 48].forEach((dx) => {
    const bg = ctx.createRadialGradient(256 + dx, 298, 2, 256 + dx, 298, 28);
    bg.addColorStop(0, 'rgba(244, 138, 158, 0.56)');
    bg.addColorStop(1, 'rgba(244, 138, 158, 0)');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.ellipse(256 + dx, 298, 28, 17, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Large Dreamy Icy Lavender-Blue Anime Eyes (left & right of center u=0.5 -> x=256)
  [-32, 32].forEach((dx, idx) => {
    const ex = 256 + dx;
    const ey = 266;
    const dir = idx === 0 ? -1 : 1;

    // Delicate pale-blonde brow
    ctx.strokeStyle = 'rgba(184, 162, 130, 0.85)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(ex - 16, ey - 32);
    ctx.quadraticCurveTo(ex, ey - 36, ex + 16, ey - 32);
    ctx.stroke();

    // Soft rose aegyo-sal (`卧蚕`) lower lid line
    ctx.strokeStyle = 'rgba(222, 132, 146, 0.65)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(ex - 16, ey + 18);
    ctx.quadraticCurveTo(ex, ey + 24, ex + 16, ey + 17);
    ctx.stroke();

    // Sclera
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex, ey, 18, 13.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lavender-blue iris
    const irisGrad = ctx.createLinearGradient(ex, ey - 13, ex, ey + 13);
    irisGrad.addColorStop(0.0, '#6a7ec4');
    irisGrad.addColorStop(0.5, '#9ab5f2');
    irisGrad.addColorStop(1.0, '#cfc2fa');
    ctx.fillStyle = irisGrad;
    ctx.beginPath();
    ctx.ellipse(ex, ey + 1, 12.2, 12.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pupil
    ctx.fillStyle = '#31395c';
    ctx.beginPath();
    ctx.arc(ex, ey + 1.5, 5.2, 0, Math.PI * 2);
    ctx.fill();

    // Crisp curved dark upper lashline & subtle outer lash wing
    ctx.strokeStyle = '#241b1e';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(ex - 19, ey + 1);
    ctx.quadraticCurveTo(ex, ey - 17, ex + 19, ey + 1);
    ctx.stroke();

    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(ex + dir * 16, ey - 2);
    ctx.lineTo(ex + dir * 23, ey - 6);
    ctx.stroke();

    // Double glossy white starlight catchlights
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - 4.5, ey - 4.2, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(ex + 5.2, ey + 4.8, 1.9, 0, Math.PI * 2);
    ctx.fill();
  });

  // Delicate tiny nose shading
  ctx.fillStyle = 'rgba(218, 152, 146, 0.55)';
  ctx.beginPath();
  ctx.ellipse(256, 297, 3.5, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();

  // Glossy rose-pink Cupid's bow lips
  ctx.fillStyle = '#d46a82';
  ctx.beginPath();
  ctx.moveTo(238, 326);
  ctx.quadraticCurveTo(247, 320, 256, 324);
  ctx.quadraticCurveTo(265, 320, 274, 326);
  ctx.quadraticCurveTo(256, 338, 238, 326);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 230, 238, 0.72)';
  ctx.beginPath();
  ctx.ellipse(256, 329, 6, 2, 0, 0, Math.PI * 2);
  ctx.fill();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createSilkyHairTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#faf5dc';
  ctx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 4) {
    ctx.fillStyle = x % 8 === 0 ? 'rgba(255, 255, 250, 0.55)' : 'rgba(224, 206, 158, 0.32)';
    ctx.fillRect(x, 0, 2, 256);
  }
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0.25, 'rgba(255,255,255,0)');
  grad.addColorStop(0.45, 'rgba(255,255,255,0.38)');
  grad.addColorStop(0.65, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * High-Detail Platinum-Blonde Gothic-Lolita ZEPETO/Anime Doll ("漂亮小姐姐 / 也就是我")
 * Faithful to User Reference Photos 1-3:
 *  - UV-painted dreamy lavender-blue eyes, aegyo-sal blush, porcelain V-line face, rosy cheeks & glossy lips
 *  - Long silky platinum-blonde hair with straight wispy bangs & cascading shoulder locks
 *  - Off-shoulder black velvet puff-sleeve dress with white lace ruffles, pleated lace-hem skirt,
 *    gold necklace pendant, porcelain legs, white socks & chunky black Mary-Jane platform boots!
 */
function createCuteOwnerGirl() {
  const g = new THREE.Group();

  const skinMat = new THREE.MeshStandardMaterial({ color: 0xfff3f0, roughness: 0.42 });
  const faceMat = new THREE.MeshStandardMaterial({
    map: createAnimeDollFaceTexture(),
    roughness: 0.44,
    metalness: 0.02
  });
  const hairMat = new THREE.MeshStandardMaterial({
    map: createSilkyHairTexture(),
    color: 0xfdfae6,
    roughness: 0.36,
    metalness: 0.08
  });
  const blackVelvetMat = new THREE.MeshStandardMaterial({ color: 0x17171d, roughness: 0.68 });
  const whiteLaceMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf2c968, roughness: 0.24, metalness: 0.85 });
  const eyeBlinkMat = new THREE.MeshStandardMaterial({ color: 0x1c1518, roughness: 0.2 });

  // Torso Pivot (graceful hourglass proportions!)
  const torsoPivot = new THREE.Group();
  torsoPivot.position.set(0, 0.48, 0);

  // Porcelain upper chest & slender neck + delicate gold necklace & pendant
  const upperChest = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.145, 0.16, 16), skinMat);
  upperChest.scale.set(1.25, 1, 0.78);
  upperChest.position.y = 0.47;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.064, 0.14, 14), skinMat);
  neck.position.y = 0.58;
  const necklace = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.006, 6, 18), goldMat);
  necklace.rotation.x = Math.PI / 2 + 0.28;
  necklace.position.set(0, 0.51, 0.025);
  const pendant = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.032, 0.012), goldMat);
  pendant.position.set(0, 0.47, 0.1);

  // Fitted black velvet bodice + crisp vertical buttons + off-shoulder white lace ruffle collar
  const bodice = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.105, 0.32, 18), blackVelvetMat);
  bodice.scale.set(1.16, 1, 0.78);
  bodice.position.y = 0.28;
  [0.37, 0.3, 0.23, 0.16].forEach((by) => {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 8), blackVelvetMat);
    btn.position.set(0, by, 0.118);
    torsoPivot.add(btn);
  });

  const offShoulderCollar = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.022, 8, 24), whiteLaceMat);
  offShoulderCollar.rotation.x = Math.PI / 2;
  offShoulderCollar.scale.set(1.25, 0.76, 1.15);
  offShoulderCollar.position.set(0, 0.42, 0.01);

  // Pleated A-Line Black Mini Skirt (`LatheGeometry`) with crisp White Scalloped Lace Hem!
  const skirtProfile = [
    new THREE.Vector2(0.105, 0.14),
    new THREE.Vector2(0.16, 0.04),
    new THREE.Vector2(0.28, -0.10),
    new THREE.Vector2(0.36, -0.22)
  ];
  const skirt = new THREE.Mesh(new THREE.LatheGeometry(skirtProfile, 26), blackVelvetMat);
  const skirtLace = new THREE.Mesh(new THREE.TorusGeometry(0.355, 0.024, 8, 28), whiteLaceMat);
  skirtLace.rotation.x = Math.PI / 2;
  skirtLace.position.y = -0.22;

  // Porcelain seated legs + white ankle socks + chunky black Mary-Jane platform boots
  [-1, 1].forEach((side) => {
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.26, 8, 12), skinMat);
    thigh.rotation.x = Math.PI / 2 - 0.14;
    thigh.position.set(side * 0.11, -0.16, 0.2);
    const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.28, 8, 12), skinMat);
    calf.position.set(side * 0.11, -0.34, 0.33);
    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.049, 0.045, 0.11, 12), whiteLaceMat);
    sock.position.set(side * 0.11, -0.44, 0.33);
    const shoeSole = new THREE.Mesh(createRoundedBoxGeo(0.095, 0.065, 0.16, 0.02, 1), blackVelvetMat);
    shoeSole.position.set(side * 0.11, -0.52, 0.36);
    const shoeUpper = new THREE.Mesh(createRoundedBoxGeo(0.088, 0.09, 0.14, 0.025, 1), blackVelvetMat);
    shoeUpper.position.set(side * 0.11, -0.47, 0.35);
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.094, 0.018, 0.03), whiteLaceMat);
    strap.position.set(side * 0.11, -0.45, 0.37);
    torsoPivot.add(thigh, calf, sock, shoeSole, shoeUpper, strap);
  });

  // Left & Right Black Puff Sleeves + White Lace Cuffs + Porcelain Arms
  const leftPuff = new THREE.Mesh(new THREE.SphereGeometry(0.088, 14, 12), blackVelvetMat);
  leftPuff.position.set(-0.22, 0.39, 0.02);
  const leftCuff = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.016, 8, 16), whiteLaceMat);
  leftCuff.rotation.x = Math.PI / 2;
  leftCuff.position.set(-0.23, 0.31, 0.03);
  const leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.28, 8, 10), skinMat);
  leftArm.position.set(-0.23, 0.2, 0.11);
  leftArm.rotation.set(-0.55, 0, 0.18);
  const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), skinMat);
  leftHand.position.set(-0.2, 0.12, 0.23);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.22, 0.4, 0.02);
  const rightPuff = new THREE.Mesh(new THREE.SphereGeometry(0.088, 14, 12), blackVelvetMat);
  const rightCuff = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.016, 8, 16), whiteLaceMat);
  rightCuff.rotation.x = Math.PI / 2;
  rightCuff.position.set(0.01, -0.08, 0.01);
  const rightArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.28, 8, 10), skinMat);
  rightArm.position.set(0.03, -0.2, 0.09);
  rightArm.rotation.set(-0.62, 0, -0.16);
  const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), skinMat);
  rightHand.position.set(0.06, -0.29, 0.2);
  rightArmPivot.add(rightPuff, rightCuff, rightArm, rightHand);

  torsoPivot.add(
    upperChest,
    neck,
    necklace,
    pendant,
    bodice,
    offShoulderCollar,
    skirt,
    skirtLace,
    leftPuff,
    leftCuff,
    leftArm,
    leftHand,
    rightArmPivot
  );

  // Sculpted Oval-Heart Head with UV-Painted Anime Face + Silky Platinum-Blonde Hair
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.76, 0.04);

  const faceGeo = new THREE.SphereGeometry(0.185, 32, 24);
  const fPos = faceGeo.attributes.position;
  for (let i = 0; i < fPos.count; i++) {
    const vx = fPos.getX(i);
    const vy = fPos.getY(i);
    const vz = fPos.getZ(i);
    // Gentle V-line chin taper below equator
    const jawScale = vy < 0 ? 1 + vy * 1.45 : 1.0;
    fPos.setXYZ(i, vx * Math.max(0.62, jawScale), vy * 1.06, vz * Math.max(0.68, jawScale) * 0.94);
  }
  faceGeo.computeVertexNormals();
  const face = new THREE.Mesh(faceGeo, faceMat);
  face.rotation.y = -Math.PI / 2; // Maps U = 0.5 center face directly onto +Z!

  // Top Hair Cap + Full Silky Back Hair Curtain extending smoothly past waist!
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.198, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.44), hairMat);
  hairCap.position.set(0, 0.036, -0.025);
  hairCap.rotation.x = -0.32;

  const backHairProfile = [
    new THREE.Vector2(0.16, 0.12),
    new THREE.Vector2(0.21, -0.06),
    new THREE.Vector2(0.25, -0.34),
    new THREE.Vector2(0.28, -0.66)
  ];
  const backHair = new THREE.Mesh(
    new THREE.LatheGeometry(backHairProfile, 22, Math.PI * 0.15, Math.PI * 1.7),
    hairMat
  );
  backHair.rotation.y = Math.PI;
  backHair.position.set(0, 0.0, -0.045);

  // Full Straight Platinum-Blonde Bangs (`齐刘海`) above eyes + Long Silky Face-Framing Locks
  for (let b = -4; b <= 4; b++) {
    const bx = b * 0.032;
    const bz = 0.155 - Math.abs(b) * 0.008;
    const strand = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.13, 8), hairMat);
    strand.rotation.z = Math.PI - b * 0.03;
    strand.rotation.x = -0.14;
    strand.position.set(bx, 0.095, bz);
    headPivot.add(strand);
  }

  // Twin Long Platinum-Blonde Front Locks cascading over shoulders & chest!
  [-1, 1].forEach((side) => {
    const frontLock = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.54, 10), hairMat);
    frontLock.rotation.z = Math.PI + side * 0.08;
    frontLock.rotation.x = 0.08;
    frontLock.position.set(side * 0.155, -0.12, 0.08);
    const outerLock = new THREE.Mesh(new THREE.ConeGeometry(0.056, 0.68, 10), hairMat);
    outerLock.rotation.z = Math.PI + side * 0.12;
    outerLock.position.set(side * 0.195, -0.16, 0.0);
    headPivot.add(frontLock, outerLock);
  });

  // Subtle blink eyelids (invisible except during brief natural blink)
  const eyeMeshes = [];
  [-1, 1].forEach((side) => {
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.022, 0.01), eyeBlinkMat);
    lid.position.set(side * 0.055, 0.015, 0.172);
    lid.visible = false;
    headPivot.add(lid);
    eyeMeshes.push(lid);
  });

  headPivot.add(face, hairCap, backHair);
  torsoPivot.add(headPivot);
  g.add(torsoPivot);

  g.userData.headPivot = headPivot;
  g.userData.rightArmPivot = rightArmPivot;
  g.userData.eyeMeshes = eyeMeshes;
  return g;
}

function buildDessertMesh(spec) {
  const root = new THREE.Group();
  const blueTex = createCupLabelTexture('#96c6e1', '#182436');
  const redTex = createCupLabelTexture('#bd1e24', '#163a70');
  const waffleMat = new THREE.MeshStandardMaterial({ color: 0xc98b49, roughness: 0.72 });

  let baseTopY = 0.28;

  // 1. Container
  if (spec.container === 'cone') {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.62, 18), waffleMat);
    cone.rotation.x = Math.PI;
    cone.position.y = 0.31;
    root.add(cone);
    baseTopY = 0.58;
  } else if (spec.container === 'redMug') {
    const mugMat = new THREE.MeshStandardMaterial({ map: redTex, roughness: 0.32 });
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.23, 0.42, 22), mugMat);
    mug.position.y = 0.21;
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.028, 8, 16), new THREE.MeshStandardMaterial({ color: 0xbd1e24, roughness: 0.32 }));
    handle.position.set(0.27, 0.21, 0);
    handle.rotation.z = -Math.PI / 2;
    const rimCocoa = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.04, 18), new THREE.MeshStandardMaterial({ color: 0x5c3322, roughness: 0.4 }));
    rimCocoa.position.y = 0.4;
    root.add(mug, handle, rimCocoa);
    baseTopY = 0.42;
  } else {
    const cupMat = new THREE.MeshStandardMaterial({ map: blueTex, roughness: 0.44 });
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.21, 0.38, 22), cupMat);
    cup.position.y = 0.19;
    root.add(cup);
    baseTopY = 0.36;
  }

  // 2. Gelato Scoops (1 or 2 sculpted textured gelato scoops!)
  const flavorList = spec.flavors || [];
  let topPeakY = baseTopY;
  flavorList.forEach((fId, idx) => {
    const fDef = FLAVORS.find((f) => f.id === fId) || FLAVORS[0];
    const scoopY = baseTopY + 0.12 + idx * 0.21;
    const r = idx === 0 ? 0.22 : 0.195;
    const scMat = new THREE.MeshStandardMaterial({ color: fDef.hex, roughness: 0.52 });
    const sc = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), scMat);
    sc.scale.y = 0.88;
    sc.position.set(idx === 0 ? -0.03 : 0.04, scoopY, 0);
    root.add(sc);

    // Chocolate chips / oreo speckles on scoops
    const chipMat = new THREE.MeshStandardMaterial({ color: fDef.chipHex, roughness: 0.4 });
    for (let k = 0; k < 7; k++) {
      const a = (k / 7) * Math.PI * 2 + idx;
      const chip = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.022, 0.026), chipMat);
      chip.position.set(
        sc.position.x + Math.cos(a) * r * 0.86,
        scoopY + ((k % 3) - 1) * 0.055,
        Math.sin(a) * r * 0.86
      );
      root.add(chip);
    }
    topPeakY = scoopY + r * 0.78;
  });

  // 3. Sauce Drizzle Cap
  if (spec.sauce) {
    const sDef = SAUCES.find((s) => s.id === spec.sauce);
    if (sDef) {
      const sMat = new THREE.MeshStandardMaterial({ color: sDef.hex, roughness: 0.18, metalness: 0.1 });
      const drizzle = new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 10, 0, Math.PI * 2, 0, Math.PI * 0.48), sMat);
      drizzle.position.set(flavorList.length > 1 ? 0.03 : -0.02, topPeakY - 0.12, 0);
      root.add(drizzle);
    }
  }

  // 4. Festive Toppings
  const tops = spec.toppings || [];
  if (tops.includes('upsideCone')) {
    const uCone = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.44, 16), waffleMat);
    uCone.position.set(0.14, topPeakY + 0.12, 0.06);
    uCone.rotation.z = -0.45;
    uCone.rotation.x = 0.22;
    root.add(uCone);
  }
  if (tops.includes('gingerbread')) {
    const cook = createGingerbreadCookieMesh(0.58);
    cook.position.set(-0.1, topPeakY + 0.08, 0.06);
    cook.rotation.z = 0.24;
    cook.rotation.y = 0.2;
    root.add(cook);
  }
  if (tops.includes('marshmallow')) {
    const mMat = new THREE.MeshStandardMaterial({ color: 0xfff8fa, roughness: 0.6 });
    [
      [-0.1, 0.04, 0.09],
      [0.09, 0.06, 0.08],
      [0, 0.08, -0.09],
      [-0.06, 0.02, -0.06]
    ].forEach(([mx, my, mz]) => {
      const cube = new THREE.Mesh(createRoundedBoxGeo(0.085, 0.075, 0.085, 0.02, 1), mMat);
      cube.position.set(mx, topPeakY + my - 0.04, mz);
      cube.rotation.y = mx * 5;
      root.add(cube);
    });
  }
  if (tops.includes('berries')) {
    const rMat = new THREE.MeshStandardMaterial({ color: 0xd62839, roughness: 0.45 });
    const pMat = new THREE.MeshStandardMaterial({ color: 0x7cb518, roughness: 0.5 });
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      const crumb = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), i % 2 === 0 ? rMat : pMat);
      crumb.position.set(Math.cos(a) * 0.11, topPeakY + 0.02, Math.sin(a) * 0.11);
      root.add(crumb);
    }
  }
  if (tops.includes('spoons')) {
    [
      { x: -0.14, col: 0xec488a, rz: 0.34 },
      { x: 0.12, col: 0xf4cd3f, rz: -0.28 }
    ].forEach((sp) => {
      const spoon = new THREE.Mesh(
        createRoundedBoxGeo(0.036, 0.28, 0.012, 0.005, 1),
        new THREE.MeshStandardMaterial({ color: sp.col, roughness: 0.28 })
      );
      spoon.position.set(sp.x, baseTopY + 0.18, 0.12);
      spoon.rotation.z = sp.rz;
      root.add(spoon);
    });
  }

  return root;
}

export function createNiceCreamShop({ haloTexture, onPlayChime, onShowToast } = {}) {
  const overlay = document.getElementById('nice-cream-overlay');
  const closeBtn = document.getElementById('btn-nc-close');
  const viewModeBtn = document.getElementById('btn-nc-view-mode');
  const coinsEl = document.getElementById('nc-coins');
  const orderCard = document.getElementById('nc-order-card');
  const optionsBar = document.getElementById('nc-options-bar');
  const stepTabs = Array.from(document.querySelectorAll('.nc-tab'));
  const resetBtn = document.getElementById('btn-nc-reset');
  const serveBtn = document.getElementById('btn-nc-serve');
  const resultBanner = document.getElementById('nc-result-banner');

  if (!overlay) {
    return {
      open: () => {},
      close: () => {},
      isOpen: () => false,
      render: () => {},
      resize: () => {},
      destroy: () => {}
    };
  }

  // =======================================================================
  // DEDICATED 3D NICE CREAM SHOP SCENE
  // =======================================================================
  const shopScene = new THREE.Scene();
  shopScene.background = new THREE.Color(0xd5e4ef);
  shopScene.fog = new THREE.Fog(0xd5e4ef, 12, 34);

  const shopCamera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 60);

  const hemi = new THREE.HemisphereLight(0xf6fbff, 0x728a9e, 1.35);
  const warmLamp1 = new THREE.PointLight(0xffe6ba, 3.2, 16, 1.4);
  warmLamp1.position.set(-0.8, 3.8, -0.5);
  const warmLamp2 = new THREE.PointLight(0xdff2ff, 2.6, 18, 1.4);
  warmLamp2.position.set(1.5, 3.5, 2.5);
  const keyDir = new THREE.DirectionalLight(0xfff4e0, 0.95);
  keyDir.position.set(2.5, 5.2, 4.0);
  shopScene.add(hemi, warmLamp1, warmLamp2, keyDir);

  const floorMat = new THREE.MeshStandardMaterial({ color: 0xcbd2d8, roughness: 0.72 });
  const babyBlueMat = new THREE.MeshStandardMaterial({ color: 0x9cc9e2, roughness: 0.56 });
  const creamWallMat = new THREE.MeshStandardMaterial({ color: 0xe9ecf0, roughness: 0.76 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xb9c4ce, roughness: 0.25, metalness: 0.72 });

  // 1. Shop Room Enclosure
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 12), floorMat);
  floor.rotation.x = -Math.PI / 2;
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(14, 12), creamWallMat);
  ceiling.rotation.x = Math.PI / 2;
  ceiling.position.y = 4.4;
  const backWall = new THREE.Mesh(new THREE.PlaneGeometry(14, 4.6), babyBlueMat);
  backWall.position.set(0, 2.2, -3.2);
  const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(12, 4.6), creamWallMat);
  leftWall.rotation.y = Math.PI / 2;
  leftWall.position.set(-5.2, 2.2, 1.0);
  const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(12, 4.6), babyBlueMat);
  rightWall.rotation.y = -Math.PI / 2;
  rightWall.position.set(5.2, 2.2, 1.0);
  shopScene.add(floor, ceiling, backWall, leftWall, rightWall);

  // Back-wall Window Chalk Art Mural + "NICE CREAM" Fascia Sign + "Winter Is Feeling Warm" Poster
  const fascia = new THREE.Mesh(
    createRoundedBoxGeo(5.6, 0.88, 0.4, 0.05, 1),
    new THREE.MeshStandardMaterial({ map: createFasciaSignTexture(), roughness: 0.45 })
  );
  fascia.position.set(0, 3.65, -2.95);
  const windowDoodle = new THREE.Mesh(
    new THREE.PlaneGeometry(3.1, 2.5),
    new THREE.MeshStandardMaterial({ map: createChalkWindowTexture(), roughness: 0.5 })
  );
  windowDoodle.position.set(2.2, 1.85, -3.12);
  const poster = new THREE.Mesh(
    new THREE.PlaneGeometry(1.18, 1.56),
    new THREE.MeshStandardMaterial({ map: createPosterTexture(), roughness: 0.5 })
  );
  poster.position.set(-2.9, 2.15, -3.12);
  shopScene.add(fascia, windowDoodle, poster);

  // 2. Blue Banquette Bench + Giant Plush Gingerbread Man + Sculpted Owner Girl ("漂亮小姐姐 / 也就是我")
  const benchSeat = new THREE.Mesh(createRoundedBoxGeo(3.6, 0.45, 1.15, 0.08, 2), babyBlueMat);
  benchSeat.position.set(-1.5, 0.25, -2.35);
  const benchBack = new THREE.Mesh(createRoundedBoxGeo(3.6, 1.1, 0.22, 0.06, 2), babyBlueMat);
  benchBack.position.set(-1.5, 0.78, -2.88);
  shopScene.add(benchSeat, benchBack);

  const giantGinger = createGiantPlushGingerbread();
  giantGinger.position.set(-2.35, 0.45, -2.25);
  giantGinger.rotation.y = 0.28;
  shopScene.add(giantGinger);

  const ownerGirl = createCuteOwnerGirl();
  ownerGirl.scale.setScalar(1.38);
  ownerGirl.position.set(-1.12, 0.62, -2.02);
  ownerGirl.rotation.y = 0.14;
  shopScene.add(ownerGirl);

  // 3. Silver Round Café Table in front of Girl & Gingerbread Man displaying signature Nice Cream treats!
  const cafeTablePed = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.75, 12), steelMat);
  cafeTablePed.position.set(-1.25, 0.38, -1.05);
  const cafeTableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.05, 22), steelMat);
  cafeTableTop.position.set(-1.25, 0.76, -1.05);
  shopScene.add(cafeTablePed, cafeTableTop);

  const sampleGelato = buildDessertMesh({
    container: 'blueCup',
    flavors: ['mint', 'vanilla'],
    sauce: null,
    toppings: ['upsideCone', 'spoons']
  });
  sampleGelato.scale.setScalar(0.54);
  sampleGelato.position.set(-1.46, 0.78, -0.96);
  const sampleCocoa = buildDessertMesh({
    container: 'redMug',
    flavors: [],
    sauce: 'cream',
    toppings: ['marshmallow', 'berries', 'gingerbread']
  });
  sampleCocoa.scale.setScalar(0.54);
  sampleCocoa.position.set(-1.02, 0.78, -1.04);
  shopScene.add(sampleGelato, sampleCocoa);

  // 4. Foreground Brushed-Steel Gelato Counter (`x = -2.2 .. 3.4, z = 1.45`) + Stacked Blue Cups & Cones Jar
  const counterBase = new THREE.Mesh(createRoundedBoxGeo(5.8, 1.05, 1.15, 0.06, 2), babyBlueMat);
  counterBase.position.set(0.6, 0.52, 1.45);
  const counterTop = new THREE.Mesh(createRoundedBoxGeo(6.0, 0.08, 1.28, 0.03, 2), steelMat);
  counterTop.position.set(0.6, 1.08, 1.45);
  shopScene.add(counterBase, counterTop);

  // Stacked baby-blue NICE CREAM cups on left of counter
  const stackCupMat = new THREE.MeshStandardMaterial({ map: createCupLabelTexture('#96c6e1', '#182436'), roughness: 0.45 });
  for (let s = 0; s < 5; s++) {
    const c = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.24, 16), stackCupMat);
    c.position.set(-1.65, 1.24 + s * 0.075, 1.42);
    shopScene.add(c);
  }
  // Glass Cone Display Jar + colorful gelato tubs on right of counter
  const jar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.44, 16),
    new THREE.MeshStandardMaterial({ color: 0xeef8ff, transparent: true, opacity: 0.42, roughness: 0.1 })
  );
  jar.position.set(1.95, 1.34, 1.38);
  const jarCone = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.34, 12), new THREE.MeshStandardMaterial({ color: 0xc98b49 }));
  jarCone.rotation.x = Math.PI;
  jarCone.position.set(1.95, 1.32, 1.38);
  shopScene.add(jar, jarCone);

  FLAVORS.slice(0, 4).forEach((f, idx) => {
    const tub = new THREE.Mesh(
      createRoundedBoxGeo(0.36, 0.14, 0.44, 0.04, 1),
      new THREE.MeshStandardMaterial({ color: f.hex, roughness: 0.5 })
    );
    tub.position.set(0.95 + idx * 0.42, 1.15, 1.56);
    shopScene.add(tub);
  });

  // 5. Rotating Live 3D Dessert Pedestal right in the center-foreground!
  const pedestal = new THREE.Group();
  pedestal.position.set(0.15, 1.13, 1.35);
  const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.04, 24), steelMat);
  pedestal.add(tray);
  shopScene.add(pedestal);

  // =======================================================================
  // PAPA'S FREEZERIA ORDER & MAKER STATE
  // =======================================================================
  let coins = loadCoins();
  let openFlag = false;
  let orbitMode = false;
  let camYaw = 0.06;
  let camPitch = 0.16;
  let dragging = false;
  let lastPtr = { x: 0, y: 0 };
  let activeStep = 'container';
  let girlCelebrateAge = 0;

  let currentOrder = null;
  let builtSpec = {
    container: 'blueCup',
    flavors: [],
    sauce: null,
    toppings: []
  };
  let dessertMeshGroup = null;

  function pickRandomOrder() {
    const cust = CUSTOMERS[Math.floor(Math.random() * CUSTOMERS.length)];
    const cont = CONTAINERS[Math.floor(Math.random() * CONTAINERS.length)].id;
    const fPool = [...FLAVORS].sort(() => Math.random() - 0.5);
    const flavs = [fPool[0].id, fPool[1].id];
    const sauce = SAUCES[Math.floor(Math.random() * SAUCES.length)].id;
    const tPool = [...TOPPINGS].sort(() => Math.random() - 0.5);
    const tops = [tPool[0].id, tPool[1].id];
    currentOrder = { customer: cust, container: cont, flavors: flavs, sauce, toppings: tops };
    renderOrderTicket();
  }

  function rebuildCounterDessert() {
    if (dessertMeshGroup) {
      pedestal.remove(dessertMeshGroup);
    }
    dessertMeshGroup = buildDessertMesh(builtSpec);
    dessertMeshGroup.position.y = 0.02;
    pedestal.add(dessertMeshGroup);
  }

  function renderOrderTicket() {
    if (!orderCard || !currentOrder) return;
    const contLbl = CONTAINERS.find((c) => c.id === currentOrder.container)?.label || '';
    const flavLbls = currentOrder.flavors
      .map((id) => FLAVORS.find((f) => f.id === id)?.label || id)
      .join(' + ');
    const sauceLbl = SAUCES.find((s) => s.id === currentOrder.sauce)?.label || '';
    const topLbls = currentOrder.toppings
      .map((id) => TOPPINGS.find((t) => t.id === id)?.label || id)
      .join(' + ');
    orderCard.innerHTML = `
      <div class="nc-ticket-head">📋 ${currentOrder.customer} 的点单</div>
      <div class="nc-ticket-row"><span>1. 容器：</span><b>${contLbl}</b></div>
      <div class="nc-ticket-row"><span>2. 口味：</span><b>${flavLbls}</b></div>
      <div class="nc-ticket-row"><span>3. 淋酱：</span><b>${sauceLbl}</b></div>
      <div class="nc-ticket-row"><span>4. 点缀：</span><b>${topLbls}</b></div>
    `;
  }

  function renderStepOptions() {
    if (!optionsBar) return;
    stepTabs.forEach((t) => t.classList.toggle('is-active', t.dataset.step === activeStep));

    let items = [];
    if (activeStep === 'container') items = CONTAINERS;
    else if (activeStep === 'flavors') items = FLAVORS;
    else if (activeStep === 'sauce') items = SAUCES;
    else items = TOPPINGS;

    optionsBar.innerHTML = items
      .map((it) => {
        const active =
          (activeStep === 'container' && builtSpec.container === it.id) ||
          (activeStep === 'flavors' && builtSpec.flavors.includes(it.id)) ||
          (activeStep === 'sauce' && builtSpec.sauce === it.id) ||
          (activeStep === 'toppings' && builtSpec.toppings.includes(it.id));
        return `<button type="button" class="nc-opt-btn${active ? ' is-active' : ''}" data-step="${activeStep}" data-id="${it.id}">${it.label}</button>`;
      })
      .join('');
  }

  function resetMaker() {
    builtSpec = { container: 'blueCup', flavors: [], sauce: null, toppings: [] };
    activeStep = 'container';
    if (resultBanner) resultBanner.hidden = true;
    rebuildCounterDessert();
    renderStepOptions();
  }

  function serveOrder() {
    if (!currentOrder) return;
    let pts = 0;
    if (builtSpec.container === currentOrder.container) pts += 25;
    const flavMatches = currentOrder.flavors.filter((f) => builtSpec.flavors.includes(f)).length;
    pts += flavMatches * 15;
    if (builtSpec.sauce === currentOrder.sauce) pts += 20;
    const topMatches = currentOrder.toppings.filter((t) => builtSpec.toppings.includes(t)).length;
    pts += topMatches * 12.5;
    const pct = Math.min(100, Math.round(pts));
    const earned = Math.max(15, Math.round(pct * 0.6));
    coins += earned;
    saveCoins(coins);
    if (coinsEl) coinsEl.textContent = `💰 ${coins}`;

    girlCelebrateAge = 2.6;
    if (onPlayChime) onPlayChime(pct >= 85 ? 'sparkle' : 'bell');
    const grade = pct >= 90 ? '🌟 完美甜点大师！' : pct >= 70 ? '💛 美味认证！' : '🍬 甜趣鼓励奖！';
    if (resultBanner) {
      resultBanner.hidden = false;
      resultBanner.innerHTML = `
        <div class="nc-res-grade">${grade}</div>
        <div class="nc-res-score">还原度 ${pct}% · +${earned} 金币</div>
        <div class="nc-res-sub">漂亮小姐姐正在为你欢呼鼓掌！即将自动接取下一单～</div>
      `;
    }
    if (onShowToast) onShowToast(`🍦 出品成功！还原度 ${pct}%，获得 ${earned} 甜趣金币！`, 3400);

    setTimeout(() => {
      if (!openFlag) return;
      pickRandomOrder();
      resetMaker();
    }, 2400);
  }

  function resize() {
    shopCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    shopCamera.updateProjectionMatrix();
  }

  function render(renderer, dt, elapsed) {
    if (!openFlag) return;
    const stepDt = Math.min(dt || 0.016, 0.05);
    const t = elapsed || 0;

    // Spin counter dessert pedestal gently so player sees all angles of their creation
    pedestal.rotation.y += stepDt * 0.65;

    // Animate cute owner girl breathing, blinking, gentle head tilt & joyful celebration wave!
    if (ownerGirl.userData.headPivot) {
      ownerGirl.userData.headPivot.rotation.z = Math.sin(t * 1.1) * 0.05;
      ownerGirl.userData.headPivot.rotation.y = Math.sin(t * 0.7) * 0.08;
    }
    if (ownerGirl.userData.eyeMeshes) {
      const blinkCycle = t % 4.2;
      const blinking = blinkCycle > 4.04;
      ownerGirl.userData.eyeMeshes.forEach((em) => {
        em.visible = blinking;
      });
    }
    if (ownerGirl.userData.rightArmPivot) {
      if (girlCelebrateAge > 0) {
        girlCelebrateAge = Math.max(0, girlCelebrateAge - stepDt);
        ownerGirl.userData.rightArmPivot.rotation.z = 1.65 + Math.sin(t * 10) * 0.35;
      } else {
        ownerGirl.userData.rightArmPivot.rotation.z = Math.sin(t * 1.6) * 0.06;
      }
    }

    // Camera framing: either Maker View (foreground counter pedestal + girl behind) or Shop Orbit View
    const targetLook = orbitMode
      ? new THREE.Vector3(-0.7, 1.35, -0.6)
      : new THREE.Vector3(-0.32, 1.46, 0.45);
    const dist = orbitMode ? 4.4 : 2.35;
    const cx = targetLook.x + Math.sin(camYaw) * Math.cos(camPitch) * dist;
    const cy = targetLook.y + Math.sin(camPitch) * dist + 0.18;
    const cz = targetLook.z + Math.cos(camYaw) * Math.cos(camPitch) * dist;
    shopCamera.position.lerp(new THREE.Vector3(cx, cy, cz), Math.min(1, stepDt * 8));
    shopCamera.lookAt(targetLook);

    renderer.render(shopScene, shopCamera);
  }

  function open() {
    if (openFlag) return;
    openFlag = true;
    document.body.classList.add('subworld-active');
    overlay.hidden = false;
    overlay.classList.add('is-open');
    if (coinsEl) coinsEl.textContent = `💰 ${coins}`;
    resize();
    pickRandomOrder();
    resetMaker();
    if (onPlayChime) onPlayChime('bell');
    if (onShowToast) {
      onShowToast('🍦 欢迎光临 NICE CREAM！按左侧点单做出蓝调圣诞冰淇淋或热可可吧，漂亮小姐姐在店里陪你哦～', 4800);
    }
  }

  function close() {
    if (!openFlag) return;
    openFlag = false;
    dragging = false;
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    document.body.classList.remove('subworld-active');
  }

  stepTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      activeStep = tab.dataset.step;
      renderStepOptions();
    });
  });

  if (optionsBar) {
    optionsBar.addEventListener('click', (e) => {
      const btn = e.target.closest('.nc-opt-btn');
      if (!btn) return;
      const step = btn.dataset.step;
      const id = btn.dataset.id;
      if (step === 'container') {
        builtSpec.container = id;
        activeStep = 'flavors';
      } else if (step === 'flavors') {
        if (builtSpec.flavors.includes(id)) {
          builtSpec.flavors = builtSpec.flavors.filter((x) => x !== id);
        } else {
          if (builtSpec.flavors.length >= 2) builtSpec.flavors.shift();
          builtSpec.flavors.push(id);
        }
      } else if (step === 'sauce') {
        builtSpec.sauce = builtSpec.sauce === id ? null : id;
        activeStep = 'toppings';
      } else if (step === 'toppings') {
        if (builtSpec.toppings.includes(id)) {
          builtSpec.toppings = builtSpec.toppings.filter((x) => x !== id);
        } else {
          builtSpec.toppings.push(id);
        }
      }
      if (onPlayChime) onPlayChime('bell');
      rebuildCounterDessert();
      renderStepOptions();
    });
  }

  if (resetBtn) resetBtn.addEventListener('click', resetMaker);
  if (serveBtn) serveBtn.addEventListener('click', serveOrder);
  if (closeBtn) closeBtn.addEventListener('click', close);
  if (viewModeBtn) {
    viewModeBtn.addEventListener('click', () => {
      orbitMode = !orbitMode;
      viewModeBtn.textContent = orbitMode ? '🍦 返回制作台' : '📸 环视店景';
    });
  }

  function onPtrDown(e) {
    if (!openFlag) return;
    if (e.target && e.target.closest('button, aside, .nc-maker-dock')) return;
    dragging = true;
    lastPtr = { x: e.clientX, y: e.clientY };
  }
  function onPtrMove(e) {
    if (!openFlag || !dragging) return;
    const dx = e.clientX - lastPtr.x;
    const dy = e.clientY - lastPtr.y;
    lastPtr = { x: e.clientX, y: e.clientY };
    camYaw = THREE.MathUtils.clamp(camYaw - dx * 0.005, -0.75, 0.75);
    camPitch = THREE.MathUtils.clamp(camPitch + dy * 0.004, -0.05, 0.55);
  }
  function onPtrUp() {
    dragging = false;
  }
  function onKeyDown(e) {
    if (openFlag && e.code === 'Escape') {
      e.preventDefault();
      close();
    }
  }

  window.addEventListener('pointerdown', onPtrDown);
  window.addEventListener('pointermove', onPtrMove);
  window.addEventListener('pointerup', onPtrUp);
  window.addEventListener('keydown', onKeyDown);

  function destroy() {
    close();
    window.removeEventListener('pointerdown', onPtrDown);
    window.removeEventListener('pointermove', onPtrMove);
    window.removeEventListener('pointerup', onPtrUp);
    window.removeEventListener('keydown', onKeyDown);
  }

  return {
    open,
    close,
    isOpen: () => openFlag,
    render,
    resize,
    destroy
  };
}
