import * as THREE from 'three';
import {
  createOrganicLatheBody,
  createPlushFurMaterial,
  createSkinnedLimb,
  createTaperedCurveGeo,
  getSnowDustingMat
} from './proModelingKit.js?v=202612080135';

/**
 * 18 Studio-Grade Playable Third-Person Avatars (5 Christmas + 13 Animal)
 * Upgraded per 11 Reference Images:
 *  - Harmonious seamless organic Lathe & Spine-Lofted torsos (ZERO disjointed sphere/stick gaps!)
 *  - Multi-layered soulful eyes (lash rim + colored iris + pupil + dual sparkle catchlights + brow pips)
 *  - Sculpted ω animal smiles, heart noses, creamy facial masks, and Image 4–11 velvet bow-bell capelets!
 */
export const AVATAR_CATALOG = [
  // Christmas Category (5 — Images 1, 2, 3, 9!)
  { id: 'santa', category: 'christmas', name: 'Q萌圣诞老人', icon: '🎅', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '云朵白须、红鼻头、歪戴圣诞帽与金扣红袄' },
  { id: 'gingerbread', category: 'christmas', name: '圣诞帽姜饼人', icon: '🍪', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '圆润一体焦糖饼干、歪圣诞帽与翠绿领结' },
  { id: 'reindeer', category: 'christmas', name: '铃铛小驯鹿', icon: '🦌', rig: 'quadruped', naturalFly: true, interactStyle: 'noseNudge', desc: '天生会飞！奶白爱心脸、松枝鹿角与金铃红围脖' },
  { id: 'snowman', category: 'christmas', name: '格子围巾雪人', icon: '⛄', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '圆滚滚雪团子、红粉格纹围巾与歪圣诞帽' },
  { id: 'nutcracker', category: 'christmas', name: 'Q版胡桃夹子', icon: '💂', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '皇冠高帽、卷卷白发胡须与金肩章礼服' },

  // Animal Category (13 — Images 4–11 + Canine & Feline Friends!)
  { id: 'fox', category: 'animal', name: '红披肩小狐狸', icon: '🦊', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '水灵琥珀大眼、酒红金铃披肩、黑袜爪与蓬松白尖尾' },
  { id: 'squirrel', category: 'animal', name: '绿斗篷小松鼠', icon: '🐿️', rig: 'biped', naturalFly: false, interactStyle: 'wingHop', desc: '奶油鼓腮、森林绿金铃小斗篷与超大卷尾' },
  { id: 'bear', category: 'animal', name: '星星帽泰迪熊', icon: '🐻', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '泰迪卷毛、彩珠波点圣诞帽与双金星白绒领' },
  { id: 'paddingtonBear', category: 'animal', name: '帕丁顿熊', icon: '🧸', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '红礼帽、深蓝牛角扣大衣、红雨靴与「请照顾这只熊」行李牌' },
  { id: 'hamster', category: 'animal', name: '金铃小仓鼠', icon: '🐹', rig: 'hamsterBall', naturalFly: false, interactStyle: 'ballBump', desc: '奶杏金丝熊配松枝金铃绿领结，滚动透明水晶球！' },
  { id: 'ferret', category: 'animal', name: '白绒小雪貂', icon: '🦡', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '修长流线纯白身姿、粉嫩小鼻与金铃红丝绒围脖' },
  { id: 'unicorn', category: 'animal', name: '星眸小独角兽', icon: '🦄', rig: 'quadruped', naturalFly: true, interactStyle: 'noseNudge', desc: '星空紫大眼、螺旋金角、奶白卷鬃与金铃红围脖' },
  { id: 'penguin', category: 'animal', name: '金铃小企鹅', icon: '🐧', rig: 'biped', naturalFly: false, interactStyle: 'wingHop', desc: '水滴圆肚皮、爱心白脸庞与金蝴蝶结松枝红围脖' },
  { id: 'cat', category: 'animal', name: '奶橘小猫咪', icon: '🐱', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '软糯奶橘毛绒、ω微笑嘴、金铃红围脖与翘尾' },
  { id: 'parrot', category: 'animal', name: '绯羽小鹦鹉', icon: '🦜', rig: 'bird', naturalFly: true, interactStyle: 'wingHop', desc: '翠绿绯红渐变羽翼，天生展翅自由翱翔' },
  { id: 'polarBear', category: 'animal', name: '雪绒小北极熊', icon: '🐻‍❄️', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '奶白圆润幼熊、冰蓝金铃披肩与黑亮鼻头' },
  { id: 'alaskan', category: 'animal', name: '阿拉斯加幼犬', icon: '🐺', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '黑白蓬松被毛、桃心白脸谱与金铃红围脖' },
  { id: 'samoyed', category: 'animal', name: '微笑萨摩耶', icon: '🐶', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '雪白蓬松微笑天使、酒红金铃披肩与云朵尾' },
  { id: 'doberman', category: 'animal', name: '俊朗小杜宾', icon: '🐕', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '黑棕流线健美身姿、豆豆眉与金铃红围脖' }
];

export const FLIGHT_PROPS = [
  { id: 'angelWings', name: '天使羽翼', icon: '🪽' },
  { id: 'jetpack', name: '喷射背包', icon: '🚀' },
  { id: 'glider', name: '圣诞滑翔翼', icon: '🪁' },
  { id: 'fairyWings', name: '星光蝶翼', icon: '✨' },
  { id: 'none', name: '无道具', icon: '🚫' }
];

function furMat(color, roughness = 0.88, extra = {}) {
  return createPlushFurMaterial(color, { roughness, ...extra });
}

function stdMat(color, roughness = 0.52, metalness = 0.08, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

// =========================================================================
// REFINED STORYBOOK FACIAL FEATURES (4-Layer Soulful Eyes + ω Smile + Blush!)
// =========================================================================
function addSoulfulEyes(parent, {
  xOff = 0.072,
  y = 0.025,
  z = 0.145,
  eyeR = 0.036,
  irisColor = 0x7c4218,
  blushColor = 0xff94a2,
  browColor = null,
  tiltY = 0.16
} = {}) {
  const lashMat = stdMat(0x160e12, 0.22, 0.1);
  const irisMat = stdMat(irisColor, 0.16, 0.12, { emissive: irisColor, emissiveIntensity: 0.18 });
  const pupilMat = stdMat(0x09070c, 0.06, 0.2);
  const specMat = stdMat(0xffffff, 0.04, 0, { emissive: 0xffffff, emissiveIntensity: 1.0 });
  const blushMat = blushColor ? stdMat(blushColor, 0.78, 0, { transparent: true, opacity: 0.48 }) : null;
  const browMat = browColor ? furMat(browColor, 0.88) : null;

  [-1, 1].forEach((s) => {
    const eyeGrp = new THREE.Group();
    eyeGrp.position.set(s * xOff, y, z);
    eyeGrp.rotation.y = s * tiltY;

    // 1. Dark upper lash & outer eye base
    const base = new THREE.Mesh(new THREE.SphereGeometry(eyeR, 14, 12), lashMat);
    base.scale.set(0.96, 1.08, 0.62);

    // 2. Warm glowing colored iris lower-mid crescent
    const iris = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.86, 14, 12), irisMat);
    iris.scale.set(0.95, 1.02, 0.58);
    iris.position.set(0, -eyeR * 0.04, eyeR * 0.16);

    // 3. Deep glossy dark pupil center
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.58, 12, 10), pupilMat);
    pupil.scale.set(0.95, 1.04, 0.55);
    pupil.position.set(0, 0.0, eyeR * 0.34);

    // 4. Dual Crisp Catchlight Sparkles (big top-outer + tiny bottom-inner!)
    const glBig = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.29, 8, 8), specMat);
    glBig.position.set(s * eyeR * 0.24, eyeR * 0.30, eyeR * 0.58);
    const glSmall = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.14, 6, 6), specMat);
    glSmall.position.set(-s * eyeR * 0.24, -eyeR * 0.28, eyeR * 0.58);

    // 5. Delicate upper eyelid lash arch
    const lid = new THREE.Mesh(new THREE.TorusGeometry(eyeR * 0.94, eyeR * 0.11, 6, 14, Math.PI * 0.88), lashMat);
    lid.rotation.z = Math.PI * 0.06;
    lid.position.set(0, eyeR * 0.08, eyeR * 0.22);

    eyeGrp.add(base, iris, pupil, glBig, glSmall, lid);
    parent.add(eyeGrp);

    if (blushMat) {
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.82, 10, 8), blushMat);
      cheek.scale.set(1.32, 0.62, 0.32);
      cheek.position.set(s * (xOff + eyeR * 0.72), y - eyeR * 1.12, z - eyeR * 0.18);
      cheek.rotation.y = s * (tiltY + 0.15);
      parent.add(cheek);
    }

    if (browMat) {
      const brow = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.34, 8, 6), browMat);
      brow.scale.set(1.25, 0.72, 0.6);
      brow.position.set(s * (xOff * 0.82), y + eyeR * 1.38, z - eyeR * 0.06);
      brow.rotation.z = -s * 0.22;
      parent.add(brow);
    }
  });
}

// Adorable sculpted "ω" double-arc animal smile + heart nose!
function addSnoutAndWSmile(parent, {
  y = -0.025,
  z = 0.165,
  noseR = 0.024,
  noseColor = 0x1c1416,
  mouthWidth = 0.026,
  mouthColor = 0x4a2c26
} = {}) {
  const noseMat = stdMat(noseColor, 0.24, 0.08);
  const lineMat = stdMat(mouthColor, 0.55);

  // Heart/oval sculpted nose tip
  const nose = new THREE.Mesh(new THREE.SphereGeometry(noseR, 12, 10), noseMat);
  nose.scale.set(1.24, 0.88, 0.92);
  nose.position.set(0, y + noseR * 0.55, z);
  parent.add(nose);

  // Twin joined smile arcs forming cute "ω" mouth!
  [-1, 1].forEach((s) => {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(mouthWidth, 0.0055, 6, 12, Math.PI * 0.88), lineMat);
    arc.rotation.z = Math.PI * 1.06;
    arc.position.set(s * mouthWidth * 0.92, y - noseR * 0.25, z - 0.008);
    parent.add(arc);
  });
}

// =========================================================================
// IMAGES 4, 5, 7, 8, 9, 10, 11 SIGNATURE VELVET CHRISTMAS CAPELET / COLLAR
// With Champagne-Gold Satin Bow, Evergreen Pine Sprigs & Golden Bells!
// =========================================================================
function buildFestiveBowCapelet({
  capeColor = 0x8a101c, // Deep crimson velvet or forest green 0x2f6b44
  topR = 0.14,
  botR = 0.26,
  height = 0.16,
  isCollarOnly = false,
  bowZ = 0.18,
  bowY = 0.0
} = {}) {
  const grp = new THREE.Group();
  const velvetMat = furMat(capeColor, 0.78);
  const goldSatin = stdMat(0xf0cb85, 0.28, 0.42);
  const goldMetal = stdMat(0xe5b548, 0.2, 0.88);
  const pineMat = furMat(0x235e36, 0.86);
  const berryMat = stdMat(0xc81928, 0.28);

  if (isCollarOnly) {
    const collar = new THREE.Mesh(new THREE.TorusGeometry(topR, 0.044, 12, 24), velvetMat);
    collar.rotation.x = Math.PI / 2;
    grp.add(collar);
  } else {
    // Flared ruffled velvet Christmas capelet with golden hem stitch!
    const cape = new THREE.Mesh(new THREE.CylinderGeometry(topR, botR, height, 24, 1, false), velvetMat);
    cape.position.y = -height * 0.38;
    const collarRim = new THREE.Mesh(new THREE.TorusGeometry(topR * 1.02, 0.028, 10, 22), velvetMat);
    collarRim.rotation.x = Math.PI / 2;
    collarRim.position.y = height * 0.12;
    const goldHem = new THREE.Mesh(new THREE.TorusGeometry(botR * 0.99, 0.009, 6, 26), goldMetal);
    goldHem.rotation.x = Math.PI / 2;
    goldHem.position.y = -height * 0.86;
    grp.add(cape, collarRim, goldHem);
  }

  // Front Sculpted Champagne-Gold Satin Bow + Pine Sprigs + Center Golden Bell!
  const bow = new THREE.Group();
  bow.position.set(0, bowY, bowZ);

  [-1, 1].forEach((s) => {
    // Plump satin bow loops
    const loop = new THREE.Mesh(new THREE.SphereGeometry(0.056, 12, 10), goldSatin);
    loop.scale.set(1.32, 0.82, 0.46);
    loop.position.set(s * 0.064, 0.012, 0.01);
    loop.rotation.z = -s * 0.16;
    // Ribbon tails
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.095, 0.014), goldSatin);
    tail.position.set(s * 0.042, -0.058, -0.004);
    tail.rotation.z = s * 0.36;
    // Evergreen pine sprigs peeking from under the bow!
    const sprig = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.105, 7), pineMat);
    sprig.position.set(s * 0.058, -0.036, 0.008);
    sprig.rotation.z = s * 0.88;
    sprig.rotation.x = 0.25;
    // Tiny hanging side bell / gold star charm (Images 4 & 5!)
    const miniBell = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.03, 8), goldMetal);
    miniBell.position.set(s * 0.115, -0.035, -0.015);
    bow.add(loop, tail, sprig, miniBell);
  });

  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 8), goldSatin);
  knot.scale.set(0.9, 1.05, 0.75);
  knot.position.set(0, 0.012, 0.022);

  // Center Prominent Golden Christmas Bell + Red Holly Berries!
  const bell = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.052, 12), goldMetal);
  bell.position.set(0, -0.036, 0.028);
  const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), goldMetal);
  clapper.position.set(0, -0.062, 0.028);
  [-0.014, 0.014].forEach((bx) => {
    const berry = new THREE.Mesh(new THREE.SphereGeometry(0.011, 6, 6), berryMat);
    berry.position.set(bx, -0.008, 0.032);
    bow.add(berry);
  });

  bow.add(knot, bell, clapper);
  grp.add(bow);
  return grp;
}

// =========================================================================
// SEAMLESS SKINNED LIMBS & HARMONIOUS QUADRUPED / BIPED TORSO BUILDERS
// =========================================================================
function makePlushBipedLeg(thighMat, _shinMat, pawMat, thighLen = 0.22, shinLen = 0.20, radius = 0.076) {
  const mount = new THREE.Group();
  const limb = createSkinnedLimb({
    upperLen: thighLen,
    lowerLen: shinLen,
    rTop: radius * 1.24,
    rMid: radius * 0.95,
    rBot: radius * 0.78,
    material: thighMat,
    pawMat
  });
  mount.add(limb.mesh);
  return { mount, hipPivot: limb.hipPivot, kneePivot: limb.kneePivot };
}

function makePlushBipedArm(sleeveMat, pawMat, upperLen = 0.18, foreLen = 0.16, radius = 0.062) {
  const mount = new THREE.Group();
  const limb = createSkinnedLimb({
    upperLen,
    lowerLen: foreLen,
    rTop: radius * 1.18,
    rMid: radius * 0.94,
    rBot: radius * 0.78,
    material: sleeveMat,
    pawMat
  });
  mount.add(limb.mesh);
  return { mount, shoulderPivot: limb.shoulderPivot, elbowPivot: limb.elbowPivot };
}

function makePlushQuadLeg(bodyFurMat, pawMat, upperLen = 0.21, lowerLen = 0.19, radius = 0.056, isBack = false) {
  const mount = new THREE.Group();
  // Soft muscular haunch/shoulder blend bulb at hip origin so leg merges seamlessly into torso!
  const haunch = new THREE.Mesh(new THREE.SphereGeometry(radius * (isBack ? 1.55 : 1.32), 12, 10), bodyFurMat);
  haunch.scale.set(0.88, 1.12, isBack ? 1.28 : 1.1);
  haunch.position.set(0, -radius * 0.25, 0);
  mount.add(haunch);

  const limb = createSkinnedLimb({
    upperLen,
    lowerLen,
    rTop: radius * (isBack ? 1.42 : 1.24),
    rMid: radius * 0.90,
    rBot: radius * 0.74,
    material: bodyFurMat,
    pawMat
  });
  mount.add(limb.mesh);
  return { mount, hipPivot: limb.hipPivot, kneePivot: limb.kneePivot };
}

/**
 * Builds a single continuous seamless Quadruped Rump -> Ribcage -> Chest -> Neck lofted body mesh!
 * Eliminates the "stretched sphere + stuck-on cylinder neck" look forever!
 */
function buildSeamlessQuadTorsoMesh(mat, {
  length = 0.56,
  radius = 0.19,
  neckRise = 0.24,
  slender = 1.0
} = {}) {
  const halfL = length * 0.5;
  const geo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0, 0.04, -halfL * 1.05),
      new THREE.Vector3(0, 0.07, -halfL * 0.45),
      new THREE.Vector3(0, 0.08, halfL * 0.25),
      new THREE.Vector3(0, 0.14 + neckRise * 0.35, halfL * 0.75),
      new THREE.Vector3(0, 0.18 + neckRise, halfL * 0.98)
    ],
    (t) => {
      // Rounded rump -> full ribcage/chest -> smoothly tapered graceful neck!
      if (t < 0.14) return radius * (0.45 + (t / 0.14) * 0.52) * slender;
      if (t < 0.65) return radius * (0.97 + Math.sin(((t - 0.14) / 0.51) * Math.PI) * 0.08) * slender;
      const nt = (t - 0.65) / 0.35;
      return radius * THREE.MathUtils.lerp(0.95, 0.58, nt) * slender;
    },
    22,
    16
  );
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  // Soft rounded rump cap so rear end is plush & closed
  const rumpCap = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.72 * slender, 12, 10), mat);
  rumpCap.position.set(0, 0.05, -halfL * 0.92);
  const wrap = new THREE.Group();
  wrap.add(mesh, rumpCap);
  return wrap;
}

// =========================================================================
// BACK-MOUNTED FLIGHT PROPS (Wings, Jetpack, Hang-Glider, Starlight Butterfly)
// =========================================================================
export function buildFlightPropMesh(propId) {
  const group = new THREE.Group();
  if (!propId || propId === 'none') return { group, type: 'none' };

  if (propId === 'angelWings' || propId === 'fairyWings') {
    const isFairy = propId === 'fairyWings';
    const wingMat = isFairy
      ? stdMat(0xb8f0ff, 0.22, 0.15, { emissive: 0xffe088, emissiveIntensity: 0.75, transparent: true, opacity: 0.78, side: THREE.DoubleSide })
      : furMat(0xfffdf8, 0.65, { emissive: 0xfff0c8, emissiveIntensity: 0.22 });
    const trimMat = stdMat(0xf5cf6c, 0.25, 0.82);

    const makeWingSide = (side) => {
      const pivot = new THREE.Group();
      pivot.position.set(side * 0.08, 0.02, -0.02);
      if (isFairy) {
        const sUpper = new THREE.Shape();
        sUpper.moveTo(0, 0);
        sUpper.bezierCurveTo(side * 0.25, 0.28, side * 0.58, 0.26, side * 0.52, 0.02);
        sUpper.bezierCurveTo(side * 0.44, -0.14, side * 0.16, -0.1, 0, 0);
        const upper = new THREE.Mesh(new THREE.ShapeGeometry(sUpper, 12), wingMat);
        const sLower = new THREE.Shape();
        sLower.moveTo(0, -0.02);
        sLower.bezierCurveTo(side * 0.24, -0.06, side * 0.42, -0.26, side * 0.24, -0.34);
        sLower.bezierCurveTo(side * 0.1, -0.36, side * 0.02, -0.16, 0, -0.02);
        const lower = new THREE.Mesh(new THREE.ShapeGeometry(sLower, 10), wingMat);
        pivot.add(upper, lower);
      } else {
        for (let i = 0; i < 5; i++) {
          const len = 0.46 - i * 0.055;
          const feather = new THREE.Mesh(new THREE.CapsuleGeometry(0.052 - i * 0.005, len, 6, 10), wingMat);
          feather.scale.set(1.0, 1.0, 0.32);
          feather.rotation.z = side * (-1.12 - i * 0.16);
          feather.position.set(side * (0.2 + i * 0.02), 0.12 - i * 0.072, -i * 0.012);
          pivot.add(feather);
        }
        const goldArc = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.016, 6, 14, Math.PI * 0.65), trimMat);
        goldArc.position.set(side * 0.14, 0.12, 0.02);
        goldArc.rotation.z = side < 0 ? 0.4 : Math.PI - 0.4;
        pivot.add(goldArc);
      }
      return pivot;
    };
    const wingL = makeWingSide(-1);
    const wingR = makeWingSide(1);
    group.add(wingL, wingR);
    return { group, type: propId, wingL, wingR };
  }

  if (propId === 'jetpack') {
    const redMetal = stdMat(0xc92530, 0.28, 0.68);
    const brass = stdMat(0xf0c250, 0.24, 0.85);
    const darkNozzle = stdMat(0x282b34, 0.4, 0.7);
    const flameMat = stdMat(0xffaa38, 0.15, 0, { emissive: 0xff7718, emissiveIntensity: 2.2, transparent: true, opacity: 0.9 });
    const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 0.09), brass);
    group.add(bridge);
    const flames = [];
    [-0.1, 0.1].forEach((tx) => {
      const tank = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.22, 8, 12), redMetal);
      tank.position.set(tx, 0.02, -0.05);
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), brass);
      cap.position.set(tx, 0.14, -0.05);
      const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.054, 0.08, 10), darkNozzle);
      nozzle.position.set(tx, -0.15, -0.05);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.26, 8), flameMat);
      flame.rotation.x = Math.PI;
      flame.position.set(tx, -0.3, -0.05);
      flame.visible = false;
      flames.push(flame);
      group.add(tank, cap, nozzle, flame);
    });
    return { group, type: 'jetpack', flames };
  }

  if (propId === 'glider') {
    const sailMat = stdMat(0xc92836, 0.48, 0.1, { side: THREE.DoubleSide });
    const trimMat = stdMat(0xf4cd64, 0.28, 0.8);
    const strutMat = stdMat(0x52341e, 0.7);
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.36);
    shape.lineTo(-0.88, -0.16);
    shape.quadraticCurveTo(-0.4, -0.06, 0, -0.2);
    shape.quadraticCurveTo(0.4, -0.06, 0.88, -0.16);
    shape.closePath();
    const sail = new THREE.Mesh(new THREE.ShapeGeometry(shape, 8), sailMat);
    sail.rotation.x = -Math.PI / 2 + 0.12;
    sail.position.set(0, 0.46, -0.04);
    const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.56, 8), trimMat);
    spine.rotation.x = Math.PI / 2 + 0.12;
    spine.position.set(0, 0.44, -0.02);
    [-0.14, 0.14].forEach((sx) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.44, 6), strutMat);
      strut.position.set(sx * 0.6, 0.22, -0.02);
      strut.rotation.z = sx < 0 ? 0.28 : -0.28;
      group.add(strut);
    });
    group.add(sail, spine);
    return { group, type: 'glider', sail };
  }

  return { group, type: 'none' };
}

// =========================================================================
// 1. Q-CHIBI SANTA CLAUS (Image 1 Bottom-Left!)
// =========================================================================
function buildSanta() {
  const root = new THREE.Group();
  const redVelvet = furMat(0xc81d28, 0.76);
  const whiteFur = furMat(0xfffaf2, 0.94);
  const skinMat = stdMat(0xffd6be, 0.58);
  const beltMat = stdMat(0x231b18, 0.4);
  const goldMat = stdMat(0xf4c848, 0.22, 0.86);
  const brownMitten = furMat(0x4a2a1a, 0.82);

  const pelvis = new THREE.Group();
  const baseHipY = 0.44;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makePlushBipedLeg(redVelvet, redVelvet, brownMitten, 0.21, 0.19, 0.084);
  legL.mount.position.set(-0.115, 0.02, 0);
  const legR = makePlushBipedLeg(redVelvet, redVelvet, brownMitten, 0.21, 0.19, 0.084);
  legR.mount.position.set(0.115, 0.02, 0);
  pelvis.add(legL.mount, legR.mount);

  const torso = new THREE.Group();
  pelvis.add(torso);

  // Seamless pear-shaped coat Lathe torso
  const coatGeo = createOrganicLatheBody(
    [[0.01, -0.04], [0.27, 0.02], [0.29, 0.18], [0.25, 0.36], [0.17, 0.50], [0.02, 0.54]],
    { segments: 22, scaleX: 1.04, scaleZ: 0.96 }
  );
  const coat = new THREE.Mesh(coatGeo, redVelvet);
  coat.castShadow = true;
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.265, 0.048, 10, 24), whiteFur);
  hem.rotation.x = Math.PI / 2;
  hem.position.y = 0.03;
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.275, 0.038, 8, 24), beltMat);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 0.18;
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.095, 0.048), goldMat);
  buckle.position.set(0, 0.18, 0.285);
  torso.add(coat, hem, belt, buckle);

  const armL = makePlushBipedArm(redVelvet, brownMitten, 0.18, 0.16, 0.066);
  armL.mount.position.set(-0.22, 0.42, 0);
  const armR = makePlushBipedArm(redVelvet, brownMitten, 0.18, 0.16, 0.066);
  armR.mount.position.set(0.22, 0.42, 0);
  torso.add(armL.mount, armR.mount);

  // Big adorable Q-proportion Santa head with scalloped cloud beard & tilted pom-pom hat (Image 1!)
  const head = new THREE.Group();
  head.position.y = 0.62;
  torso.add(head);
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 16), skinMat);
  head.add(face);

  // Scalloped cloud-fluffy white beard + plump mustache!
  const beardMain = new THREE.Mesh(new THREE.SphereGeometry(0.20, 16, 12), whiteFur);
  beardMain.scale.set(1.16, 0.88, 0.82);
  beardMain.position.set(0, -0.10, 0.09);
  head.add(beardMain);
  [-0.14, -0.07, 0, 0.07, 0.14].forEach((bx, idx) => {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), whiteFur);
    puff.position.set(bx, -0.16 + Math.abs(idx - 2) * 0.025, 0.15 - Math.abs(idx - 2) * 0.02);
    head.add(puff);
  });
  [-0.048, 0.048].forEach((mx) => {
    const stache = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), whiteFur);
    stache.scale.set(1.3, 0.72, 0.7);
    stache.position.set(mx, -0.032, 0.21);
    head.add(stache);
  });

  // Bright cherry-red round Santa nose + soulful eyes + fluffy white eyebrows!
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), stdMat(0xd9262e, 0.35));
  nose.position.set(0, 0.0, 0.225);
  head.add(nose);
  addSoulfulEyes(head, { xOff: 0.072, y: 0.032, z: 0.195, eyeR: 0.028, irisColor: 0x3b2218, browColor: 0xffffff, tiltY: 0.12 });

  // Tilted festive Santa hat with fluffy white pom-pom hanging to the left (Image 1!)
  const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.055, 10, 22), whiteFur);
  hatBrim.rotation.x = Math.PI / 2 - 0.12;
  hatBrim.position.set(0, 0.12, -0.01);
  const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.20, 0.36, 16), redVelvet);
  hatCone.position.set(-0.05, 0.28, -0.03);
  hatCone.rotation.set(-0.18, 0, 0.38);
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), whiteFur);
  pom.position.set(-0.20, 0.38, -0.06);
  head.add(hatBrim, hatCone, pom);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.25);
  torso.add(backSocket);

  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}

// =========================================================================
// 2. SANTA-HAT GINGERBREAD MAN (Image 1 Top-Right!)
// =========================================================================
function buildGingerbread() {
  const root = new THREE.Group();
  const cookieMat = furMat(0xc47535, 0.84);
  const icingMat = stdMat(0xfffaf2, 0.3);
  const greenBow = stdMat(0x1e824c, 0.45);
  const redHat = furMat(0xc81e2b, 0.78);
  const chocoMouth = stdMat(0x422014, 0.45);

  const pelvis = new THREE.Group();
  const baseHipY = 0.44;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makePlushBipedLeg(cookieMat, cookieMat, cookieMat, 0.21, 0.19, 0.078);
  legL.mount.position.set(-0.11, 0.02, 0);
  const legR = makePlushBipedLeg(cookieMat, cookieMat, cookieMat, 0.21, 0.19, 0.078);
  legR.mount.position.set(0.11, 0.02, 0);
  pelvis.add(legL.mount, legR.mount);

  const torso = new THREE.Group();
  pelvis.add(torso);

  const bodyGeo = createOrganicLatheBody(
    [[0.01, -0.03], [0.22, 0.04], [0.24, 0.22], [0.20, 0.38], [0.14, 0.48], [0.02, 0.52]],
    { segments: 20, scaleX: 1.06, scaleZ: 0.68 }
  );
  const body = new THREE.Mesh(bodyGeo, cookieMat);
  body.castShadow = true;
  torso.add(body);

  // Two crisp white icing buttons + emerald-green bow tie (Image 1!)
  [0.16, 0.28].forEach((by) => {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 8), icingMat);
    btn.scale.set(1, 1, 0.55);
    btn.position.set(0, by, 0.16);
    torso.add(btn);
  });
  [-0.052, 0.052].forEach((bx) => {
    const loop = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), greenBow);
    loop.scale.set(1.2, 0.78, 0.5);
    loop.position.set(bx, 0.40, 0.145);
    torso.add(loop);
  });
  const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 6), greenBow);
  bowKnot.position.set(0, 0.40, 0.16);
  torso.add(bowKnot);

  const armL = makePlushBipedArm(cookieMat, cookieMat, 0.18, 0.16, 0.062);
  armL.mount.position.set(-0.21, 0.41, 0);
  const armR = makePlushBipedArm(cookieMat, cookieMat, 0.18, 0.16, 0.062);
  armR.mount.position.set(0.21, 0.41, 0);
  torso.add(armL.mount, armR.mount);

  // White wavy icing cuffs on wrists & ankles!
  [armL.elbowPivot, armR.elbowPivot, legL.kneePivot, legR.kneePivot].forEach((piv) => {
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.014, 6, 14), icingMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.10;
    piv.add(cuff);
  });

  const head = new THREE.Group();
  head.position.y = 0.63;
  torso.add(head);
  const headDisk = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 14), cookieMat);
  headDisk.scale.set(1.08, 1.0, 0.68);
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.012, 8, 14, Math.PI), chocoMouth);
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.02, 0.145);
  head.add(headDisk, smile);
  addSoulfulEyes(head, { xOff: 0.068, y: 0.032, z: 0.14, eyeR: 0.026, irisColor: 0x3a1e12, tiltY: 0.08 });

  // Tilted red-and-white Santa hat perched on Gingerbread's head (Image 1!)
  const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.042, 8, 18), icingMat);
  hatBrim.rotation.set(Math.PI / 2 - 0.15, 0, -0.25);
  hatBrim.position.set(0.04, 0.16, 0.02);
  const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.28, 14), redHat);
  hatCone.position.set(0.11, 0.27, 0);
  hatCone.rotation.set(-0.1, 0, -0.58);
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), icingMat);
  pom.position.set(0.24, 0.30, 0);
  head.add(hatBrim, hatCone, pom);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.17);
  torso.add(backSocket);

  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}

// =========================================================================
// 3. KAWAII PLAID-SCARF SNOWMAN (Image 1 Top-Left — NEW Playable Avatar!)
// =========================================================================
function buildSnowmanAvatar() {
  const root = new THREE.Group();
  const snowWhite = furMat(0xfffdf9, 0.88);
  const redScarf = furMat(0xd93644, 0.8);
  const pinkCheck = furMat(0xff9eb0, 0.82);
  const twigMat = stdMat(0x5c341e, 0.82);
  const carrotMat = stdMat(0xf48c24, 0.45);
  const chocoBtn = stdMat(0x3e2216, 0.45);

  const pelvis = new THREE.Group();
  const baseHipY = 0.24;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makePlushBipedLeg(snowWhite, snowWhite, snowWhite, 0.11, 0.10, 0.068);
  legL.mount.position.set(-0.11, 0.02, 0);
  const legR = makePlushBipedLeg(snowWhite, snowWhite, snowWhite, 0.11, 0.10, 0.068);
  legR.mount.position.set(0.11, 0.02, 0);
  pelvis.add(legL.mount, legR.mount);

  const torso = new THREE.Group();
  pelvis.add(torso);

  const bellyGeo = createOrganicLatheBody(
    [[0.01, -0.02], [0.28, 0.04], [0.33, 0.18], [0.28, 0.36], [0.19, 0.48], [0.02, 0.52]],
    { segments: 22, scaleX: 1.06, scaleZ: 1.02 }
  );
  const belly = new THREE.Mesh(bellyGeo, snowWhite);
  belly.castShadow = true;
  torso.add(belly);

  // Two chocolate buttons + red/pink plaid scarf collar & tail (Image 1!)
  [0.20, 0.31].forEach((by) => {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), chocoBtn);
    btn.position.set(0, by, 0.31);
    torso.add(btn);
  });
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.054, 10, 22), redScarf);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 0.46;
  const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.24, 0.045), pinkCheck);
  scarfTail.position.set(-0.12, 0.34, 0.24);
  scarfTail.rotation.z = 0.22;
  torso.add(scarf, scarfTail);

  const armL = makePlushBipedArm(twigMat, twigMat, 0.18, 0.15, 0.028);
  armL.mount.position.set(-0.27, 0.38, 0);
  const armR = makePlushBipedArm(twigMat, twigMat, 0.18, 0.15, 0.028);
  armR.mount.position.set(0.27, 0.38, 0);
  torso.add(armL.mount, armR.mount);

  const head = new THREE.Group();
  head.position.y = 0.65;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.215, 18, 16), snowWhite);
  skull.scale.set(1.08, 0.94, 1.0);
  const carrot = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.11, 10), carrotMat);
  carrot.rotation.x = Math.PI / 2;
  carrot.rotation.z = -0.15;
  carrot.position.set(0.01, -0.005, 0.23);
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.009, 6, 12, Math.PI), chocoBtn);
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.045, 0.205);
  head.add(skull, carrot, smile);
  addSoulfulEyes(head, { xOff: 0.068, y: 0.032, z: 0.195, eyeR: 0.026, irisColor: 0x221614, tiltY: 0.1 });

  // Tilted Santa Hat
  const brim = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.045, 8, 18), snowWhite);
  brim.rotation.set(Math.PI / 2 - 0.1, 0, 0.25);
  brim.position.set(-0.04, 0.15, 0);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.165, 0.30, 14), redScarf);
  cone.position.set(-0.11, 0.28, -0.02);
  cone.rotation.set(-0.15, 0, 0.55);
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), snowWhite);
  pom.position.set(-0.25, 0.34, -0.04);
  head.add(brim, cone, pom);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.28);
  torso.add(backSocket);

  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}

// =========================================================================
// 4. Q-VERSION ARTISAN NUTCRACKER (Images 2 & 3 — NEW Playable Avatar!)
// =========================================================================
function buildQNutcracker() {
  const root = new THREE.Group();
  const coatGreen = furMat(0x2d7a46, 0.72);
  const hatRed = stdMat(0xc8222e, 0.38);
  const goldMat = stdMat(0xf0c248, 0.24, 0.85);
  const blackBoot = stdMat(0x18181e, 0.34);
  const skinMat = stdMat(0xffd4ba, 0.55);
  const creamHair = furMat(0xf7efe0, 0.88);
  const stacheMat = stdMat(0x1b1718, 0.38);

  const pelvis = new THREE.Group();
  const baseHipY = 0.44;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makePlushBipedLeg(hatRed, hatRed, blackBoot, 0.21, 0.19, 0.068);
  legL.mount.position.set(-0.095, 0.02, 0);
  const legR = makePlushBipedLeg(hatRed, hatRed, blackBoot, 0.21, 0.19, 0.068);
  legR.mount.position.set(0.095, 0.02, 0);
  pelvis.add(legL.mount, legR.mount);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const jacketGeo = createOrganicLatheBody(
    [[0.01, -0.02], [0.20, 0.02], [0.19, 0.22], [0.21, 0.42], [0.15, 0.49], [0.02, 0.51]],
    { segments: 20, scaleX: 1.04, scaleZ: 0.88 }
  );
  const jacket = new THREE.Mesh(jacketGeo, coatGreen);
  jacket.castShadow = true;
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.032, 8, 20), blackBoot);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 0.16;
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.04), goldMat);
  buckle.position.set(0, 0.16, 0.185);
  // Golden shoulder epaulettes (Image 3!)
  [-0.21, 0.21].forEach((ex) => {
    const ep = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), goldMat);
    ep.scale.set(1.25, 0.52, 0.85);
    ep.position.set(ex, 0.44, 0);
    torso.add(ep);
  });
  torso.add(jacket, belt, buckle);

  const armL = makePlushBipedArm(coatGreen, skinMat, 0.18, 0.16, 0.056);
  armL.mount.position.set(-0.21, 0.41, 0);
  const armR = makePlushBipedArm(coatGreen, skinMat, 0.18, 0.16, 0.056);
  armR.mount.position.set(0.21, 0.41, 0);
  torso.add(armL.mount, armR.mount);

  // Big Q-Chibi Head with curly side hair, rosy round nose, big handlebar mustache & tall red-gold shako!
  const head = new THREE.Group();
  head.position.y = 0.64;
  torso.add(head);
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.21, 18, 16), skinMat);
  face.scale.set(1.12, 0.95, 0.96);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), stdMat(0xf07e68, 0.48));
  nose.position.set(0, -0.01, 0.21);
  head.add(face, nose);

  // Bold sculpted black handlebar mustache + curly cream side-locks (Image 3!)
  [-1, 1].forEach((s) => {
    const mHalf = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), stacheMat);
    mHalf.scale.set(1.35, 0.72, 0.62);
    mHalf.position.set(s * 0.072, -0.048, 0.195);
    mHalf.rotation.z = s * 0.18;
    const curl1 = new THREE.Mesh(new THREE.SphereGeometry(0.078, 10, 8), creamHair);
    curl1.position.set(s * 0.22, 0.02, -0.01);
    const curl2 = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), creamHair);
    curl2.position.set(s * 0.24, -0.07, 0.0);
    head.add(mHalf, curl1, curl2);
  });
  addSoulfulEyes(head, { xOff: 0.078, y: 0.036, z: 0.185, eyeR: 0.028, irisColor: 0x3b2218, tiltY: 0.1 });

  // Tall Red & Gold Toy-Soldier Shako Hat
  const visor = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.038, 8, 22), blackBoot);
  visor.rotation.x = Math.PI / 2;
  visor.position.y = 0.14;
  const shako = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.175, 0.34, 18), hatRed);
  shako.position.y = 0.31;
  const band1 = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.018, 6, 20), goldMat);
  band1.rotation.x = Math.PI / 2;
  band1.position.y = 0.22;
  const badge = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), goldMat);
  badge.position.set(0, 0.36, 0.18);
  head.add(visor, shako, band1, badge);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.20);
  torso.add(backSocket);

  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}

// =========================================================================
// 5. BELL & BOW FAWN REINDEER (Image 9 — Graceful Fawn with Cream Face Mask!)
// =========================================================================
function buildReindeer() {
  const root = new THREE.Group();
  const fawnMat = furMat(0xdca878, 0.88);
  const creamMat = furMat(0xfffaf2, 0.92);
  const hoofMat = stdMat(0x3e281c, 0.42);
  const antlerMat = stdMat(0xb87e4c, 0.58);
  const pineMat = furMat(0x266238, 0.85);
  const goldMat = stdMat(0xe6b84c, 0.22, 0.88);

  const pelvis = new THREE.Group();
  const baseHipY = 0.48;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legFL = makePlushQuadLeg(fawnMat, hoofMat, 0.24, 0.22, 0.048, false);
  legFL.mount.position.set(-0.115, 0.01, 0.22);
  const legFR = makePlushQuadLeg(fawnMat, hoofMat, 0.24, 0.22, 0.048, false);
  legFR.mount.position.set(0.115, 0.01, 0.22);
  const legBL = makePlushQuadLeg(fawnMat, hoofMat, 0.24, 0.22, 0.052, true);
  legBL.mount.position.set(-0.115, 0.01, -0.22);
  const legBR = makePlushQuadLeg(fawnMat, hoofMat, 0.24, 0.22, 0.052, true);
  legBR.mount.position.set(0.115, 0.01, -0.22);
  pelvis.add(legFL.mount, legFR.mount, legBL.mount, legBR.mount);

  const torso = new THREE.Group();
  pelvis.add(torso);

  // Seamless continuous rump -> ribcage -> chest -> graceful upright neck!
  const bodyWrap = buildSeamlessQuadTorsoMesh(fawnMat, { length: 0.54, radius: 0.185, neckRise: 0.24, slender: 0.96 });
  // Creamy white chest & underbelly highlight (Image 9!)
  const chestCream = new THREE.Mesh(new THREE.SphereGeometry(0.155, 14, 12), creamMat);
  chestCream.scale.set(0.88, 1.25, 0.95);
  chestCream.position.set(0, 0.14, 0.22);
  // Image 9 Crimson Velvet Collar with Champagne-Gold Bow, Bell & Pine Sprig!
  const collar = buildFestiveBowCapelet({
    capeColor: 0x8c0e1c,
    topR: 0.125,
    isCollarOnly: true,
    bowZ: 0.145,
    bowY: -0.02
  });
  collar.position.set(0, 0.29, 0.25);
  collar.rotation.x = 0.22;
  torso.add(bodyWrap, chestCream, collar);

  // Sculpted Fawn Head with Heart-Arch Creamy Face Mask, Soulful Eyes & Pine-Bell Antlers (Image 9!)
  const head = new THREE.Group();
  head.position.set(0, 0.45, 0.30);
  torso.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.175, 18, 16), fawnMat);
  skull.scale.set(1.06, 1.0, 1.05);
  // Creamy lower face + twin cream eye arches (Image 9 signature!)
  const lowerMask = new THREE.Mesh(new THREE.SphereGeometry(0.148, 16, 12), creamMat);
  lowerMask.scale.set(1.08, 0.72, 0.95);
  lowerMask.position.set(0, -0.045, 0.065);
  head.add(skull, lowerMask);
  [-1, 1].forEach((s) => {
    const eyePatch = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), creamMat);
    eyePatch.scale.set(0.92, 1.15, 0.65);
    eyePatch.position.set(s * 0.072, 0.018, 0.115);
    head.add(eyePatch);
  });

  addSoulfulEyes(head, { xOff: 0.078, y: 0.022, z: 0.152, eyeR: 0.033, irisColor: 0x4d2818, tiltY: 0.18 });
  addSnoutAndWSmile(head, { y: -0.032, z: 0.185, noseR: 0.024, noseColor: 0x221616, mouthWidth: 0.022 });

  // Large pink-lined fawn ears + smooth curved 3-tine antlers with pine sprigs & tiny gold bells!
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.16, 10), fawnMat);
    ear.scale.set(1.0, 1.0, 0.45);
    ear.position.set(s * 0.18, 0.095, -0.01);
    ear.rotation.z = -s * 0.95;
    const earIn = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.12, 8), furMat(0xfad4d8, 0.85));
    earIn.scale.set(1.0, 1.0, 0.35);
    earIn.position.set(s * 0.175, 0.092, 0.008);
    earIn.rotation.z = -s * 0.95;

    // Smooth curved main antler beam
    const antCurve = createTaperedCurveGeo(
      [
        new THREE.Vector3(s * 0.07, 0.14, 0),
        new THREE.Vector3(s * 0.15, 0.25, -0.01),
        new THREE.Vector3(s * 0.19, 0.36, 0.01),
        new THREE.Vector3(s * 0.16, 0.44, 0.03)
      ],
      (t) => THREE.MathUtils.lerp(0.024, 0.015, t),
      12,
      8
    );
    const antMain = new THREE.Mesh(antCurve, antlerMat);
    const tine1 = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.07, 4, 6), antlerMat);
    tine1.position.set(s * 0.10, 0.24, 0.01);
    tine1.rotation.z = -s * 0.25;
    const tine2 = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.07, 4, 6), antlerMat);
    tine2.position.set(s * 0.14, 0.33, 0.02);
    tine2.rotation.z = -s * 0.32;

    // Tiny pine sprig & mini gold bell at antler base (Image 9!)
    const sprig = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.08, 6), pineMat);
    sprig.position.set(s * 0.095, 0.155, 0.03);
    sprig.rotation.z = -s * 0.7;
    const aBell = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), goldMat);
    aBell.position.set(s * 0.078, 0.145, 0.045);

    head.add(ear, earIn, antMain, tine1, tine2, sprig, aBell);
  });

  const tail = new THREE.Group();
  tail.position.set(0, 0.14, -0.29);
  const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.13, 10), creamMat);
  tuft.rotation.x = -0.55;
  tail.add(tuft);
  torso.add(tail);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.25, -0.02);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);

  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}

// =========================================================================
// 6. RED-CAPELET LITTLE FOX (Image 4 — Soulful Amber Eyes, Black Stockings & Velvet Cape!)
// =========================================================================
function buildFox() {
  const root = new THREE.Group();
  const orangeMat = furMat(0xf07c2e, 0.88);
  const creamMat = furMat(0xfffaf2, 0.92);
  const darkStocking = furMat(0x221a18, 0.82);

  const pelvis = new THREE.Group();
  const baseHipY = 0.36;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  // Black-stockinged paws & lower legs blending into orange thighs (Image 4!)
  const legFL = makePlushQuadLeg(orangeMat, darkStocking, 0.16, 0.16, 0.048, false);
  legFL.mount.position.set(-0.105, 0.01, 0.18);
  const legFR = makePlushQuadLeg(orangeMat, darkStocking, 0.16, 0.16, 0.048, false);
  legFR.mount.position.set(0.105, 0.01, 0.18);
  const legBL = makePlushQuadLeg(orangeMat, darkStocking, 0.16, 0.16, 0.052, true);
  legBL.mount.position.set(-0.105, 0.01, -0.18);
  const legBR = makePlushQuadLeg(orangeMat, darkStocking, 0.16, 0.16, 0.052, true);
  legBR.mount.position.set(0.105, 0.01, -0.18);
  [legFL, legFR, legBL, legBR].forEach((lg) => {
    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.13, 10), darkStocking);
    sock.position.y = -0.07;
    lg.kneePivot.add(sock);
  });
  pelvis.add(legFL.mount, legFR.mount, legBL.mount, legBR.mount);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const bodyWrap = buildSeamlessQuadTorsoMesh(orangeMat, { length: 0.44, radius: 0.175, neckRise: 0.14 });
  const chestFluff = new THREE.Mesh(new THREE.SphereGeometry(0.165, 14, 12), creamMat);
  chestFluff.scale.set(0.95, 1.05, 0.92);
  chestFluff.position.set(0, 0.08, 0.17);

  // Image 4 Signature Deep-Crimson Velvet Capelet + Gold Satin Bow + Pine Sprigs + Bells!
  const cape = buildFestiveBowCapelet({
    capeColor: 0x7c0e1a,
    topR: 0.145,
    botR: 0.255,
    height: 0.15,
    bowZ: 0.195,
    bowY: 0.01
  });
  cape.position.set(0, 0.19, 0.16);
  cape.rotation.x = 0.22;
  torso.add(bodyWrap, chestFluff, cape);

  // Big Fluffy Fox Head with Cream Cheek Mask, Tall Black-Tipped Ears & Big Amber Eyes (Image 4!)
  const head = new THREE.Group();
  head.position.set(0, 0.34, 0.24);
  torso.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.20, 20, 16), orangeMat);
  skull.scale.set(1.14, 0.96, 1.0);
  // Wide fluffy white cheek tufts + lower face mask
  const cheekMask = new THREE.Mesh(new THREE.SphereGeometry(0.172, 16, 12), creamMat);
  cheekMask.scale.set(1.26, 0.62, 0.92);
  cheekMask.position.set(0, -0.058, 0.055);
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.078, 12, 10), creamMat);
  snout.scale.set(1.08, 0.78, 1.15);
  snout.position.set(0, -0.038, 0.145);
  head.add(skull, cheekMask, snout);

  addSoulfulEyes(head, {
    xOff: 0.085,
    y: 0.015,
    z: 0.165,
    eyeR: 0.040,
    irisColor: 0x8f4c18,
    browColor: 0xfffaf2,
    tiltY: 0.18
  });
  addSnoutAndWSmile(head, { y: -0.028, z: 0.215, noseR: 0.022, noseColor: 0x161214, mouthWidth: 0.025 });

  // Tall Expressive Fox Ears (Orange base + Dark Black outer tips + Fluffy Cream inner fur!)
  [-1, 1].forEach((s) => {
    const earGrp = new THREE.Group();
    earGrp.position.set(s * 0.135, 0.17, -0.01);
    earGrp.rotation.z = -s * 0.24;
    const earBase = new THREE.Mesh(new THREE.ConeGeometry(0.076, 0.22, 12), orangeMat);
    earBase.scale.set(1.0, 1.0, 0.58);
    const earTip = new THREE.Mesh(new THREE.ConeGeometry(0.046, 0.12, 10), darkStocking);
    earTip.scale.set(1.0, 1.0, 0.6);
    earTip.position.y = 0.065;
    const earInner = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.16, 10), creamMat);
    earInner.scale.set(1.0, 1.0, 0.35);
    earInner.position.set(0, -0.015, 0.022);
    earGrp.add(earBase, earTip, earInner);
    head.add(earGrp);
  });

  // Oversized Lush Sweeping Fox Tail with Cream-White Tip (Image 4!)
  const tail = new THREE.Group();
  tail.position.set(0, 0.11, -0.24);
  const foxTailGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.07, -0.16),
      new THREE.Vector3(0, 0.20, -0.32),
      new THREE.Vector3(0, 0.34, -0.38)
    ],
    (t) => 0.058 + Math.sin(t * Math.PI) * 0.135,
    20,
    14
  );
  const tTip = new THREE.Mesh(new THREE.ConeGeometry(0.105, 0.20, 12), creamMat);
  tTip.rotation.x = -0.35;
  tTip.position.set(0, 0.39, -0.39);
  tail.add(new THREE.Mesh(foxTailGeo, orangeMat), tTip);
  torso.add(tail);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.22, -0.02);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);

  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}

// =========================================================================
// 7. GREEN-CAPELET CHUBBY SQUIRREL (Image 5 — Cream Cheeks & Emerald Bow Cape!)
// =========================================================================
function buildSquirrel() {
  const root = new THREE.Group();
  const russet = furMat(0xd97b38, 0.9);
  const cream = furMat(0xfffaf0, 0.92);

  const pelvis = new THREE.Group();
  const baseHipY = 0.24;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makePlushBipedLeg(russet, russet, russet, 0.11, 0.10, 0.064);
  legL.mount.position.set(-0.105, 0.02, 0);
  const legR = makePlushBipedLeg(russet, russet, russet, 0.11, 0.10, 0.064);
  legR.mount.position.set(0.105, 0.02, 0);
  pelvis.add(legL.mount, legR.mount);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const pearGeo = createOrganicLatheBody(
    [[0.01, -0.02], [0.22, 0.03], [0.24, 0.16], [0.20, 0.30], [0.14, 0.40], [0.02, 0.43]],
    { segments: 20, scaleX: 1.04, scaleZ: 0.96 }
  );
  const body = new THREE.Mesh(pearGeo, russet);
  body.castShadow = true;
  const whiteBelly = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 12), cream);
  whiteBelly.scale.set(0.92, 1.12, 0.65);
  whiteBelly.position.set(0, 0.18, 0.10);

  // Image 5 Forest-Green Velvet Capelet with Champagne-Gold Bow, Pine Sprigs & Golden Bells!
  const cape = buildFestiveBowCapelet({
    capeColor: 0x3b784c,
    topR: 0.15,
    botR: 0.26,
    height: 0.15,
    bowZ: 0.19,
    bowY: 0.02
  });
  cape.position.set(0, 0.36, 0.01);
  torso.add(body, whiteBelly, cape);

  const armL = makePlushBipedArm(russet, russet, 0.12, 0.10, 0.045);
  armL.mount.position.set(-0.17, 0.32, 0.04);
  const armR = makePlushBipedArm(russet, russet, 0.12, 0.10, 0.045);
  armR.mount.position.set(0.17, 0.32, 0.04);
  torso.add(armL.mount, armR.mount);

  const head = new THREE.Group();
  head.position.y = 0.52;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.19, 18, 16), russet);
  skull.scale.set(1.10, 0.96, 0.98);
  const chubbyCheeks = new THREE.Mesh(new THREE.SphereGeometry(0.162, 16, 12), cream);
  chubbyCheeks.scale.set(1.26, 0.66, 0.88);
  chubbyCheeks.position.set(0, -0.05, 0.06);
  head.add(skull, chubbyCheeks);

  addSoulfulEyes(head, { xOff: 0.082, y: 0.018, z: 0.155, eyeR: 0.036, irisColor: 0x6e3616, tiltY: 0.18 });
  addSnoutAndWSmile(head, { y: -0.024, z: 0.192, noseR: 0.021, noseColor: 0xb86648, mouthWidth: 0.024 });

  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.13, 10), russet);
    ear.scale.set(1, 1, 0.55);
    ear.position.set(s * 0.11, 0.18, -0.01);
    ear.rotation.z = -s * 0.16;
    head.add(ear);
  });

  // Giant Curled S-Plume Squirrel Tail (Image 5!)
  const tail = new THREE.Group();
  tail.position.set(0, 0.12, -0.18);
  const sqTailGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.16, -0.18),
      new THREE.Vector3(0, 0.46, -0.24),
      new THREE.Vector3(0, 0.68, -0.06),
      new THREE.Vector3(0, 0.62, 0.06)
    ],
    (t) => 0.068 + Math.sin(Math.pow(t, 0.72) * Math.PI) * 0.155,
    22,
    14
  );
  tail.add(new THREE.Mesh(sqTailGeo, russet));
  torso.add(tail);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.22);
  torso.add(backSocket);

  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legL, legR, armL, armR } };
}

// =========================================================================
// 8 & 13. CURLY TEDDY BEAR (Image 6!) & SNOWY BABY POLAR BEAR
// =========================================================================
function buildBearVariant(isPolar = false) {
  const root = new THREE.Group();
  const coatMat = furMat(isPolar ? 0xf8fbff : 0x9e6334, 0.94);
  const creamMat = furMat(isPolar ? 0xeef4fc : 0xf7ead8, 0.92);
  const whiteFleece = furMat(0xfffcf8, 0.95);
  const feltPad = stdMat(isPolar ? 0x3b4252 : 0x522c16, 0.75);
  const redHat = furMat(0xc91e2a, 0.78);
  const goldStarMat = stdMat(0xf2ca52, 0.22, 0.88);

  const pelvis = new THREE.Group();
  const baseHipY = 0.40;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makePlushBipedLeg(coatMat, coatMat, feltPad, 0.19, 0.18, 0.088);
  legL.mount.position.set(-0.135, 0.02, 0);
  const legR = makePlushBipedLeg(coatMat, coatMat, feltPad, 0.19, 0.18, 0.088);
  legR.mount.position.set(0.135, 0.02, 0);
  pelvis.add(legL.mount, legR.mount);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const bodyGeo = createOrganicLatheBody(
    [[0.01, -0.03], [0.26, 0.03], [0.285, 0.20], [0.245, 0.38], [0.17, 0.49], [0.02, 0.52]],
    { segments: 22, scaleX: 1.06, scaleZ: 0.98 }
  );
  const body = new THREE.Mesh(bodyGeo, coatMat);
  body.castShadow = true;
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.20, 16, 12), creamMat);
  belly.scale.set(0.92, 1.08, 0.58);
  belly.position.set(0, 0.23, 0.16);
  torso.add(body, belly);

  if (!isPolar) {
    // Image 6 Teddy Bear: Fluffy White Fleece Collar + Candy-Cord Bow + Twin Hanging Golden Stars!
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.052, 10, 22), whiteFleece);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.46;
    torso.add(collar);
    [-1, 1].forEach((s) => {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.011, 6, 14), redHat);
      loop.position.set(s * 0.055, 0.44, 0.22);
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.16, 6), redHat);
      cord.position.set(s * 0.042, 0.34, 0.24);
      cord.rotation.z = s * 0.16;
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.034, 0), goldStarMat);
      star.scale.set(1, 1, 0.4);
      star.position.set(s * 0.056, 0.25, 0.25);
      torso.add(loop, cord, star);
    });
  } else {
    // Baby Polar Bear wears an Ice-Blue Velvet Gold-Bow Capelet!
    const cape = buildFestiveBowCapelet({ capeColor: 0x3b8ac4, topR: 0.175, botR: 0.29, height: 0.15, bowZ: 0.22, bowY: 0.02 });
    cape.position.set(0, 0.45, 0);
    torso.add(cape);
  }

  const armL = makePlushBipedArm(coatMat, coatMat, 0.18, 0.16, 0.072);
  armL.mount.position.set(-0.24, 0.41, 0);
  const armR = makePlushBipedArm(coatMat, coatMat, 0.18, 0.16, 0.072);
  armR.mount.position.set(0.24, 0.41, 0);
  torso.add(armL.mount, armR.mount);

  const head = new THREE.Group();
  head.position.y = 0.65;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 16), coatMat);
  skull.scale.set(1.08, 0.98, 1.0);
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.096, 14, 12), creamMat);
  snout.scale.set(1.22, 0.86, 0.88);
  snout.position.set(0, -0.036, 0.165);
  head.add(skull, snout);

  addSoulfulEyes(head, { xOff: 0.075, y: 0.025, z: 0.19, eyeR: 0.027, irisColor: 0x241410, tiltY: 0.1 });
  addSnoutAndWSmile(head, { y: -0.025, z: 0.238, noseR: 0.024, noseColor: isPolar ? 0x1a1c22 : 0x5c361e, mouthWidth: 0.022 });

  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.076, 12, 10), coatMat);
    ear.scale.set(1, 1, 0.65);
    ear.position.set(s * 0.165, 0.165, -0.01);
    const earIn = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), creamMat);
    earIn.scale.set(1, 1, 0.45);
    earIn.position.set(s * 0.165, 0.162, 0.022);
    head.add(ear, earIn);
  });

  // Image 6 Tilted Polka-Dot Santa Hat with Colorful Red/Green/Gold Beads on White Cuff!
  if (!isPolar) {
    const brim = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.046, 10, 20), whiteFleece);
    brim.rotation.set(Math.PI / 2 - 0.2, 0, -0.45);
    brim.position.set(0.09, 0.15, 0.02);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.30, 14), redHat);
    cone.position.set(0.20, 0.24, 0);
    cone.rotation.set(-0.1, 0, -0.82);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 8), whiteFleece);
    pom.position.set(0.34, 0.18, 0.02);
    head.add(brim, cone, pom);
    // Colorful festive beads along hat brim!
    [0xd9262e, 0x2ca854, 0xf2c648, 0xd9262e, 0xf2c648].forEach((bCol, idx) => {
      const a = -0.9 + idx * 0.45;
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 6), stdMat(bCol, 0.25, 0.4));
      bead.position.set(0.09 + Math.cos(a) * 0.14, 0.15 + Math.sin(a) * 0.08, 0.15);
      head.add(bead);
    });
  }

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.36, -0.27);
  torso.add(backSocket);

  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}

// =========================================================================
// 8B. PADDINGTON BEAR (经典红礼帽 + 蓝大衣牛角扣 + 红雨靴 + 行李吊牌!)
// =========================================================================
function buildPaddingtonAvatar() {
  const root = new THREE.Group();
  const bearFur = furMat(0x8e5d3b, 0.93);
  const snoutMat = furMat(0xc79a72, 0.88);
  const coatBlue = furMat(0x164182, 0.82);
  const feltRed = furMat(0xb9262f, 0.78);
  const bootRed = stdMat(0xd12c38, 0.24, 0.12);
  const woodToggle = stdMat(0xd8aa6a, 0.45);
  const kraftTagMat = stdMat(0xdfc496, 0.88);

  const pelvis = new THREE.Group();
  const baseHipY = 0.40;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makePlushBipedLeg(coatBlue, coatBlue, bootRed, 0.18, 0.18, 0.09);
  legL.mount.position.set(-0.135, 0.02, 0);
  const legR = makePlushBipedLeg(coatBlue, coatBlue, bootRed, 0.18, 0.18, 0.09);
  legR.mount.position.set(0.135, 0.02, 0);
  pelvis.add(legL.mount, legR.mount);

  [legL.mount, legR.mount].forEach((lm) => {
    const bootCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.095, 0.14, 14), bootRed);
    bootCuff.position.set(0, -0.24, 0.02);
    lm.add(bootCuff);
  });

  const torso = new THREE.Group();
  pelvis.add(torso);
  const bodyGeo = createOrganicLatheBody(
    [[0.01, -0.03], [0.275, 0.03], [0.295, 0.21], [0.255, 0.39], [0.18, 0.50], [0.02, 0.53]],
    { segments: 22, scaleX: 1.06, scaleZ: 0.98 }
  );
  const body = new THREE.Mesh(bodyGeo, coatBlue);
  body.castShadow = true;
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.052, 10, 22), coatBlue);
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.47;
  torso.add(body, collar);

  [0.37, 0.25, 0.13].forEach((ty) => {
    const rope = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.016, 0.016), stdMat(0x2d1d14, 0.8));
    rope.position.set(0, ty, 0.278);
    const tog = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.095, 8), woodToggle);
    tog.rotation.z = Math.PI / 2;
    tog.position.set(0, ty, 0.285);
    torso.add(rope, tog);
  });

  const tag = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.105, 0.014), kraftTagMat);
  tag.position.set(0.16, 0.36, 0.255);
  tag.rotation.z = -0.24;
  torso.add(tag);

  const armL = makePlushBipedArm(coatBlue, bearFur, 0.18, 0.16, 0.072);
  armL.mount.position.set(-0.24, 0.41, 0);
  const armR = makePlushBipedArm(coatBlue, bearFur, 0.18, 0.16, 0.072);
  armR.mount.position.set(0.24, 0.41, 0);
  torso.add(armL.mount, armR.mount);

  const head = new THREE.Group();
  head.position.y = 0.65;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.225, 22, 16), bearFur);
  skull.scale.set(1.06, 0.98, 1.0);
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.098, 14, 12), snoutMat);
  snout.scale.set(1.2, 0.88, 0.92);
  snout.position.set(0, -0.036, 0.17);
  head.add(skull, snout);

  addSoulfulEyes(head, { xOff: 0.078, y: 0.028, z: 0.195, eyeR: 0.028, irisColor: 0x241410, tiltY: 0.08 });
  addSnoutAndWSmile(head, { y: -0.025, z: 0.245, noseR: 0.026, noseColor: 0x1a1412, mouthWidth: 0.022 });

  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.074, 12, 10), bearFur);
    ear.scale.set(1, 1, 0.65);
    ear.position.set(s * 0.165, 0.162, -0.01);
    const earIn = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), snoutMat);
    earIn.scale.set(1, 1, 0.45);
    earIn.position.set(s * 0.165, 0.16, 0.022);
    head.add(ear, earIn);
  });

  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.32, 0.032, 20), feltRed);
  brim.position.set(0, 0.165, -0.015);
  brim.rotation.x = -0.14;
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.195, 0.21, 18), feltRed);
  crown.position.set(0, 0.27, -0.025);
  crown.rotation.x = -0.14;
  head.add(brim, crown);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.36, -0.27);
  torso.add(backSocket);

  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}

// =========================================================================
// 9. CHUBBY MOCHI HAMSTER IN CRYSTAL BALL (Image 7 — Peach-Cream + Green Gold-Bow Collar!)
// =========================================================================
function buildHamsterInBall() {
  const root = new THREE.Group();
  const ballRadius = 0.52;

  const ballGroup = new THREE.Group();
  ballGroup.position.y = ballRadius;
  root.add(ballGroup);

  const ballGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xeef8ff,
    roughness: 0.08,
    metalness: 0.05,
    transparent: true,
    opacity: 0.30,
    clearcoat: 1.0,
    depthWrite: false
  });
  const ballSphere = new THREE.Mesh(new THREE.SphereGeometry(ballRadius, 24, 18), ballGlassMat);
  const ribMat = stdMat(0xffffff, 0.25, 0.2, { transparent: true, opacity: 0.36 });
  const rib1 = new THREE.Mesh(new THREE.TorusGeometry(ballRadius * 0.99, 0.012, 8, 28), ribMat);
  const rib2 = rib1.clone();
  rib2.rotation.y = Math.PI / 2;
  ballGroup.add(ballSphere, rib1, rib2);

  // Seamless roly-poly Mochi Hamster inside the ball (Image 7!)
  const hamsterPivot = new THREE.Group();
  const baseHipY = 0.15;
  hamsterPivot.position.y = baseHipY;
  root.add(hamsterPivot);

  const apricotFur = furMat(0xf2be84, 0.92);
  const snowCream = furMat(0xfffdf9, 0.94);
  const pinkMat = stdMat(0xf59eb0, 0.5);

  const legL = makePlushBipedLeg(snowCream, pinkMat, pinkMat, 0.07, 0.06, 0.044);
  legL.mount.position.set(-0.095, 0.02, 0);
  const legR = makePlushBipedLeg(snowCream, pinkMat, pinkMat, 0.07, 0.06, 0.044);
  legR.mount.position.set(0.095, 0.02, 0);
  hamsterPivot.add(legL.mount, legR.mount);

  const torso = new THREE.Group();
  hamsterPivot.add(torso);
  // Single unified mochi dumpling body+head profile (zero waist pinch, just like Image 7!)
  const mochiGeo = createOrganicLatheBody(
    [[0.01, -0.01], [0.21, 0.03], [0.235, 0.16], [0.21, 0.30], [0.17, 0.38], [0.02, 0.41]],
    { segments: 22, scaleX: 1.08, scaleZ: 1.02 }
  );
  const chubbyBody = new THREE.Mesh(mochiGeo, apricotFur);
  const whiteBelly = new THREE.Mesh(new THREE.SphereGeometry(0.195, 16, 12), snowCream);
  whiteBelly.scale.set(0.96, 1.02, 0.66);
  whiteBelly.position.set(0, 0.17, 0.10);

  // Image 7 Forest-Green Collar with Champagne-Gold Bow, Pine Sprigs & Golden Bells!
  const collar = buildFestiveBowCapelet({
    capeColor: 0x3b784c,
    topR: 0.175,
    isCollarOnly: true,
    bowZ: 0.195,
    bowY: -0.01
  });
  collar.position.set(0, 0.33, 0.01);
  torso.add(chubbyBody, whiteBelly, collar);

  const armL = makePlushBipedArm(snowCream, pinkMat, 0.09, 0.08, 0.038);
  armL.mount.position.set(-0.16, 0.27, 0.08);
  const armR = makePlushBipedArm(snowCream, pinkMat, 0.09, 0.08, 0.038);
  armR.mount.position.set(0.16, 0.27, 0.08);
  torso.add(armL.mount, armR.mount);

  const head = new THREE.Group();
  head.position.y = 0.44;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.185, 18, 16), apricotFur);
  skull.scale.set(1.16, 0.94, 1.0);
  const puffCheeks = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), snowCream);
  puffCheeks.scale.set(1.28, 0.68, 0.88);
  puffCheeks.position.set(0, -0.045, 0.055);
  head.add(skull, puffCheeks);

  addSoulfulEyes(head, { xOff: 0.072, y: 0.025, z: 0.155, eyeR: 0.028, irisColor: 0x1c1214, tiltY: 0.14 });
  addSnoutAndWSmile(head, { y: -0.018, z: 0.19, noseR: 0.019, noseColor: 0xf28c9c, mouthWidth: 0.022 });

  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 8), pinkMat);
    ear.scale.set(0.95, 1.05, 0.45);
    ear.position.set(s * 0.145, 0.135, -0.01);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 6, 12), snowCream);
    rim.position.set(s * 0.145, 0.135, -0.005);
    head.add(ear, rim);
  });

  const backSocket = new THREE.Group();
  backSocket.position.set(0, ballRadius + 0.12, -ballRadius * 0.82);
  root.add(backSocket);

  return {
    root,
    rig: 'hamsterBall',
    baseHipY,
    ballRadius,
    backSocket,
    joints: { pelvis: hamsterPivot, torso, head, legL, legR, armL, armR, ballGroup }
  };
}

// =========================================================================
// 10. PURE-WHITE ERMINE / SNOW FERRET (Image 8 — Sleek S-Body & Crimson Gold-Bow Scarf!)
// =========================================================================
function buildFerret() {
  const root = new THREE.Group();
  const snowFur = furMat(0xffffff, 0.92);
  const pinkMat = stdMat(0xf498a8, 0.45);

  const pelvis = new THREE.Group();
  const baseHipY = 0.26;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legFL = makePlushQuadLeg(snowFur, snowFur, 0.12, 0.12, 0.044, false);
  legFL.mount.position.set(-0.085, 0.01, 0.21);
  const legFR = makePlushQuadLeg(snowFur, snowFur, 0.12, 0.12, 0.044, false);
  legFR.mount.position.set(0.085, 0.01, 0.21);
  const legBL = makePlushQuadLeg(snowFur, snowFur, 0.12, 0.12, 0.048, true);
  legBL.mount.position.set(-0.085, 0.01, -0.21);
  const legBR = makePlushQuadLeg(snowFur, snowFur, 0.12, 0.12, 0.048, true);
  legBR.mount.position.set(0.085, 0.01, -0.21);
  pelvis.add(legFL.mount, legFR.mount, legBL.mount, legBR.mount);

  const torso = new THREE.Group();
  pelvis.add(torso);
  // Seamless graceful ermine S-curve body & upright neck (Image 8!)
  const bodyWrap = buildSeamlessQuadTorsoMesh(snowFur, { length: 0.52, radius: 0.145, neckRise: 0.20, slender: 0.95 });
  const collar = buildFestiveBowCapelet({
    capeColor: 0x840e1a,
    topR: 0.115,
    isCollarOnly: true,
    bowZ: 0.135,
    bowY: -0.015
  });
  collar.position.set(0, 0.24, 0.23);
  collar.rotation.x = 0.24;
  torso.add(bodyWrap, collar);

  const head = new THREE.Group();
  head.position.set(0, 0.36, 0.29);
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 14), snowFur);
  skull.scale.set(1.06, 0.92, 1.12);
  head.add(skull);

  addSoulfulEyes(head, { xOff: 0.064, y: 0.022, z: 0.125, eyeR: 0.026, irisColor: 0x1c1216, tiltY: 0.18 });
  addSnoutAndWSmile(head, { y: -0.016, z: 0.158, noseR: 0.019, noseColor: 0xf08c9e, mouthWidth: 0.020 });

  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.046, 10, 8), snowFur);
    ear.scale.set(0.95, 1.0, 0.5);
    ear.position.set(s * 0.105, 0.095, -0.01);
    const earIn = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), pinkMat);
    earIn.scale.set(0.9, 0.9, 0.4);
    earIn.position.set(s * 0.105, 0.092, 0.014);
    head.add(ear, earIn);
  });

  // Fluffy curled pure-white ermine tail (Image 8!)
  const tail = new THREE.Group();
  tail.position.set(0, 0.07, -0.27);
  const tailGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.03, -0.16),
      new THREE.Vector3(0, 0.12, -0.26),
      new THREE.Vector3(0, 0.22, -0.18)
    ],
    (t) => 0.048 + Math.sin(t * Math.PI) * 0.042,
    16,
    10
  );
  tail.add(new THREE.Mesh(tailGeo, snowFur));
  torso.add(tail);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.19, -0.02);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);

  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}

// =========================================================================
// 11. STARRY-EYED BABY UNICORN (Image 10 — Cream Curls, Gold Horn & Red Gold-Bow Scarf!)
// =========================================================================
function buildUnicorn() {
  const root = new THREE.Group();
  const pearlWhite = furMat(0xfffcff, 0.84, { emissive: 0xfff0f8, emissiveIntensity: 0.08 });
  const creamMane = furMat(0xfaf0e2, 0.86);
  const goldHoof = stdMat(0xd9b382, 0.36, 0.35);
  const hornGold = stdMat(0xefc268, 0.22, 0.78, { emissive: 0xffcf68, emissiveIntensity: 0.25 });

  const pelvis = new THREE.Group();
  const baseHipY = 0.38;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  // Adorable plump pony legs with champagne-tan hooves (Image 10!)
  const legFL = makePlushQuadLeg(pearlWhite, goldHoof, 0.17, 0.16, 0.056, false);
  legFL.mount.position.set(-0.11, 0.01, 0.17);
  const legFR = makePlushQuadLeg(pearlWhite, goldHoof, 0.17, 0.16, 0.056, false);
  legFR.mount.position.set(0.11, 0.01, 0.17);
  const legBL = makePlushQuadLeg(pearlWhite, goldHoof, 0.17, 0.16, 0.060, true);
  legBL.mount.position.set(-0.11, 0.01, -0.17);
  const legBR = makePlushQuadLeg(pearlWhite, goldHoof, 0.17, 0.16, 0.060, true);
  legBR.mount.position.set(0.11, 0.01, -0.17);
  pelvis.add(legFL.mount, legFR.mount, legBL.mount, legBR.mount);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const bodyWrap = buildSeamlessQuadTorsoMesh(pearlWhite, { length: 0.44, radius: 0.185, neckRise: 0.16 });
  // Image 10 Crimson Velvet Scarf + Champagne-Gold Bow + Pine Sprig & Bell!
  const collar = buildFestiveBowCapelet({
    capeColor: 0x850e1a,
    topR: 0.155,
    isCollarOnly: true,
    bowZ: 0.175,
    bowY: -0.02
  });
  collar.position.set(0, 0.23, 0.18);
  collar.rotation.x = 0.18;
  torso.add(bodyWrap, collar);

  // Big Chibi Baby-Unicorn Head with Starry Violet Eyes, Spiraled Gold Horn & Creamy Curled Forelock (Image 10!)
  const head = new THREE.Group();
  head.position.set(0, 0.40, 0.22);
  torso.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.21, 20, 16), pearlWhite);
  skull.scale.set(1.06, 1.02, 1.04);
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.155, 16, 12), pearlWhite);
  muzzle.scale.set(1.08, 0.72, 0.92);
  muzzle.position.set(0, -0.06, 0.085);
  head.add(skull, muzzle);

  // Huge Starry Amethyst-Obsidian Eyes + Delicate Nostrils (Image 10!)
  addSoulfulEyes(head, {
    xOff: 0.088,
    y: -0.005,
    z: 0.175,
    eyeR: 0.044,
    irisColor: 0x4e3268,
    blushColor: 0xffb2c6,
    tiltY: 0.16
  });
  [-0.026, 0.026].forEach((nx) => {
    const nostril = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 6), stdMat(0xd99ca8, 0.5));
    nostril.position.set(nx, -0.055, 0.222);
    head.add(nostril);
  });

  // Spiraled Golden Unicorn Horn + Creamy Sculpted Forelock & Cascading Side Mane!
  const horn = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.28, 14), hornGold);
  horn.position.set(0, 0.27, 0.08);
  horn.rotation.x = 0.18;
  head.add(horn);
  for (let r = 0; r < 4; r++) {
    const spiral = new THREE.Mesh(new THREE.TorusGeometry(0.036 - r * 0.007, 0.006, 6, 14), hornGold);
    spiral.rotation.x = Math.PI / 2 + 0.32;
    spiral.position.set(0, 0.17 + r * 0.048, 0.065 + r * 0.008);
    head.add(spiral);
  }
  // Sweeping creamy forelock curl + side locks
  const forelockGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(-0.02, 0.20, 0.08),
      new THREE.Vector3(-0.08, 0.15, 0.17),
      new THREE.Vector3(0.04, 0.11, 0.19)
    ],
    (t) => 0.048 * (1 - t * 0.55),
    12,
    8
  );
  const sideManeGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0.14, 0.14, 0.0),
      new THREE.Vector3(0.19, 0.0, -0.04),
      new THREE.Vector3(0.17, -0.16, -0.02),
      new THREE.Vector3(0.21, -0.24, 0.03)
    ],
    (t) => 0.056 * (1 - t * 0.45),
    14,
    8
  );
  head.add(new THREE.Mesh(forelockGeo, creamMane), new THREE.Mesh(sideManeGeo, creamMane));

  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.13, 10), pearlWhite);
    ear.scale.set(1, 1, 0.55);
    ear.position.set(s * 0.125, 0.20, -0.01);
    ear.rotation.z = -s * 0.22;
    head.add(ear);
  });

  // Silky Curled Cream Pony Tail (Image 10!)
  const tail = new THREE.Group();
  tail.position.set(0, 0.14, -0.24);
  const uniTailGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.08, -0.12),
      new THREE.Vector3(0, -0.08, -0.20),
      new THREE.Vector3(0, -0.18, -0.12)
    ],
    (t) => 0.058 + Math.sin(t * Math.PI) * 0.035,
    16,
    10
  );
  tail.add(new THREE.Mesh(uniTailGeo, creamMane));
  torso.add(tail);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.24, -0.02);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);

  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}

// =========================================================================
// 12. BABY PENGUIN WITH HEART-MASK & GOLD-BOW SCARF (Image 11!)
// =========================================================================
function buildPenguin() {
  const root = new THREE.Group();
  const charcoalFur = furMat(0x1e2026, 0.88);
  const snowBelly = furMat(0xffffff, 0.92);
  const orangeBeak = stdMat(0xf47e24, 0.38);

  const pelvis = new THREE.Group();
  const baseHipY = 0.16;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makePlushBipedLeg(charcoalFur, orangeBeak, orangeBeak, 0.08, 0.07, 0.052);
  legL.mount.position.set(-0.105, 0.02, 0.02);
  const legR = makePlushBipedLeg(charcoalFur, orangeBeak, orangeBeak, 0.08, 0.07, 0.052);
  legR.mount.position.set(0.105, 0.02, 0.02);
  pelvis.add(legL.mount, legR.mount);

  const torso = new THREE.Group();
  pelvis.add(torso);
  // Seamless chubby teardrop penguin body (Image 11!)
  const bodyGeo = createOrganicLatheBody(
    [[0.01, -0.02], [0.24, 0.03], [0.285, 0.18], [0.26, 0.34], [0.20, 0.46], [0.02, 0.50]],
    { segments: 24, scaleX: 1.04, scaleZ: 0.96 }
  );
  const body = new THREE.Mesh(bodyGeo, charcoalFur);
  body.castShadow = true;
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 14), snowBelly);
  belly.scale.set(0.95, 1.08, 0.66);
  belly.position.set(0, 0.22, 0.11);

  // Image 11 Crimson Velvet Collar + Champagne-Gold Bow + Twin Pine Sprigs & Golden Bells!
  const collar = buildFestiveBowCapelet({
    capeColor: 0x850e1a,
    topR: 0.195,
    isCollarOnly: true,
    bowZ: 0.215,
    bowY: -0.02
  });
  collar.position.set(0, 0.45, 0.01);
  torso.add(body, belly, collar);

  // Cute tapered penguin flippers
  const armL = makePlushBipedArm(charcoalFur, charcoalFur, 0.15, 0.12, 0.045);
  armL.mount.position.set(-0.24, 0.40, 0);
  armL.mount.rotation.z = 0.28;
  const armR = makePlushBipedArm(charcoalFur, charcoalFur, 0.15, 0.12, 0.045);
  armR.mount.position.set(0.24, 0.40, 0);
  armR.mount.rotation.z = -0.28;
  torso.add(armL.mount, armR.mount);

  // Rounded Baby Penguin Head with Twin Heart-Arch White Face Mask & Diamond Orange Beak (Image 11!)
  const head = new THREE.Group();
  head.position.y = 0.62;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.215, 20, 16), charcoalFur);
  skull.scale.set(1.06, 0.98, 1.0);
  head.add(skull);

  // Twin overlapping white eye arches forming the classic penguin heart face!
  [-1, 1].forEach((s) => {
    const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.118, 14, 12), snowBelly);
    lobe.scale.set(0.92, 1.05, 0.58);
    lobe.position.set(s * 0.064, -0.015, 0.13);
    head.add(lobe);
  });

  // Sculpted upper & lower diamond orange beak (Image 11!)
  const beakTop = new THREE.Mesh(new THREE.ConeGeometry(0.046, 0.085, 4), orangeBeak);
  beakTop.rotation.x = Math.PI / 2;
  beakTop.rotation.y = Math.PI / 4;
  beakTop.scale.set(1.25, 1.0, 0.62);
  beakTop.position.set(0, -0.025, 0.22);
  head.add(beakTop);

  addSoulfulEyes(head, { xOff: 0.078, y: 0.012, z: 0.185, eyeR: 0.033, irisColor: 0x261412, blushColor: 0xffaebc, tiltY: 0.14 });

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.26);
  torso.add(backSocket);

  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}

// =========================================================================
// 13. CREAMY GINGER KITTEN (With Seamless Torso, ω Smile & Gold-Bow Collar!)
// =========================================================================
function buildCat() {
  const root = new THREE.Group();
  const peachFur = furMat(0xf4be7e, 0.9);
  const creamMat = furMat(0xfffaf2, 0.92);

  const pelvis = new THREE.Group();
  const baseHipY = 0.33;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legFL = makePlushQuadLeg(peachFur, creamMat, 0.15, 0.15, 0.045, false);
  legFL.mount.position.set(-0.095, 0.01, 0.17);
  const legFR = makePlushQuadLeg(peachFur, creamMat, 0.15, 0.15, 0.045, false);
  legFR.mount.position.set(0.095, 0.01, 0.17);
  const legBL = makePlushQuadLeg(peachFur, creamMat, 0.15, 0.15, 0.048, true);
  legBL.mount.position.set(-0.095, 0.01, -0.17);
  const legBR = makePlushQuadLeg(peachFur, creamMat, 0.15, 0.15, 0.048, true);
  legBR.mount.position.set(0.095, 0.01, -0.17);
  pelvis.add(legFL.mount, legFR.mount, legBL.mount, legBR.mount);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const bodyWrap = buildSeamlessQuadTorsoMesh(peachFur, { length: 0.42, radius: 0.165, neckRise: 0.13 });
  const collar = buildFestiveBowCapelet({ capeColor: 0x8c0e1c, topR: 0.125, isCollarOnly: true, bowZ: 0.145, bowY: -0.015 });
  collar.position.set(0, 0.18, 0.18);
  collar.rotation.x = 0.2;
  torso.add(bodyWrap, collar);

  const head = new THREE.Group();
  head.position.set(0, 0.31, 0.24);
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.18, 18, 16), peachFur);
  skull.scale.set(1.12, 0.96, 0.98);
  const cheeks = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 12), creamMat);
  cheeks.scale.set(1.22, 0.62, 0.88);
  cheeks.position.set(0, -0.048, 0.055);
  head.add(skull, cheeks);

  addSoulfulEyes(head, { xOff: 0.075, y: 0.015, z: 0.15, eyeR: 0.036, irisColor: 0x7c481c, tiltY: 0.16 });
  addSnoutAndWSmile(head, { y: -0.025, z: 0.185, noseR: 0.019, noseColor: 0xf08c9a, mouthWidth: 0.022 });

  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.14, 10), peachFur);
    ear.scale.set(1, 1, 0.55);
    ear.position.set(s * 0.115, 0.15, 0);
    ear.rotation.z = -s * 0.24;
    const earIn = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.10, 8), furMat(0xfad2d8, 0.85));
    earIn.scale.set(1, 1, 0.35);
    earIn.position.set(s * 0.115, 0.145, 0.018);
    earIn.rotation.z = -s * 0.24;
    head.add(ear, earIn);
  });

  const tail = new THREE.Group();
  tail.position.set(0, 0.10, -0.22);
  const tailGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.15, -0.10),
      new THREE.Vector3(0, 0.34, -0.06),
      new THREE.Vector3(0, 0.40, 0.04)
    ],
    (t) => 0.038 + Math.sin(t * Math.PI) * 0.012,
    16,
    8
  );
  tail.add(new THREE.Mesh(tailGeo, peachFur));
  torso.add(tail);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.21, -0.02);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);

  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}

// =========================================================================
// 14. TROPICAL SCARLET PARROT (Natural Flying Bird with Soulful Eyes!)
// =========================================================================
function buildParrot() {
  const root = new THREE.Group();
  const greenMat = furMat(0x28b85a, 0.78);
  const redMat = furMat(0xe02c38, 0.76);
  const goldMat = furMat(0xffd23f, 0.74);
  const blueMat = furMat(0x287ce0, 0.76);
  const beakMat = stdMat(0x2b282c, 0.35);
  const footMat = stdMat(0xe6a656, 0.6);

  const pelvis = new THREE.Group();
  const baseHipY = 0.22;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makePlushBipedLeg(footMat, footMat, footMat, 0.09, 0.09, 0.032);
  legL.mount.position.set(-0.075, 0.02, 0);
  const legR = makePlushBipedLeg(footMat, footMat, footMat, 0.09, 0.09, 0.032);
  legR.mount.position.set(0.075, 0.02, 0);
  pelvis.add(legL.mount, legR.mount);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const bodyGeo = createOrganicLatheBody(
    [[0.01, -0.02], [0.16, 0.04], [0.21, 0.20], [0.19, 0.36], [0.14, 0.46], [0.02, 0.49]],
    { segments: 20, scaleX: 0.96, scaleZ: 0.98 }
  );
  const body = new THREE.Mesh(bodyGeo, greenMat);
  body.castShadow = true;
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.175, 14, 12), goldMat);
  chest.scale.set(0.88, 1.15, 0.62);
  chest.position.set(0, 0.24, 0.09);
  torso.add(body, chest);

  const makeParrotWing = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.18, 0.36, -0.02);
    const wMain = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), redMat);
    wMain.scale.set(0.32, 1.35, 0.85);
    wMain.position.set(side * 0.04, -0.14, -0.02);
    const wTip = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), blueMat);
    wTip.scale.set(0.25, 1.4, 0.68);
    wTip.position.set(side * 0.05, -0.26, -0.07);
    pivot.add(wMain, wTip);
    return pivot;
  };
  const wingL = makeParrotWing(-1);
  const wingR = makeParrotWing(1);
  torso.add(wingL, wingR);

  const tail = new THREE.Group();
  tail.position.set(0, 0.10, -0.17);
  [-0.065, 0, 0.065].forEach((tx, idx) => {
    const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.30, 6, 8), idx === 1 ? redMat : blueMat);
    f.rotation.x = 0.85;
    f.rotation.z = tx * 1.4;
    f.position.set(tx, -0.08, -0.14);
    tail.add(f);
  });
  torso.add(tail);

  const head = new THREE.Group();
  head.position.y = 0.56;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.165, 16, 14), redMat);
  const cheekPatch = new THREE.Mesh(new THREE.SphereGeometry(0.135, 12, 10), furMat(0xfffdf8, 0.85));
  cheekPatch.scale.set(1.12, 0.74, 0.65);
  cheekPatch.position.set(0, -0.01, 0.085);
  const upperBeak = new THREE.Mesh(new THREE.ConeGeometry(0.056, 0.13, 10), beakMat);
  upperBeak.rotation.x = Math.PI / 2 + 0.38;
  upperBeak.position.set(0, -0.02, 0.175);
  [-0.04, 0, 0.04].forEach((cx, i) => {
    const cr = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.12, 8), i === 1 ? goldMat : redMat);
    cr.position.set(cx, 0.18, -0.02);
    cr.rotation.x = -0.35;
    head.add(cr);
  });
  head.add(skull, cheekPatch, upperBeak);
  addSoulfulEyes(head, { xOff: 0.082, y: 0.028, z: 0.135, eyeR: 0.028, irisColor: 0x241612, tiltY: 0.22 });

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.2);
  torso.add(backSocket);

  return { root, rig: 'bird', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legL, legR, wingL, wingR } };
}

// =========================================================================
// 15, 16, 17. ALASKAN MALAMUTE, SAMOYED & DOBERMAN (Seamless Torso + Gold-Bow Collar!)
// =========================================================================
function buildDogBreed(breed) {
  const root = new THREE.Group();
  const isSamoyed = breed === 'samoyed';
  const isAlaskan = breed === 'alaskan';
  const isDoberman = breed === 'doberman';

  const primaryMat = isSamoyed
    ? furMat(0xffffff, 0.94, { emissive: 0xeef4ff, emissiveIntensity: 0.08 })
    : isAlaskan
      ? furMat(0x2f3542, 0.92)
      : stdMat(0x1b1c22, 0.44, 0.12);

  const secondaryMat = isSamoyed
    ? furMat(0xf8faff, 0.95)
    : isAlaskan
      ? furMat(0xfaf8f5, 0.94)
      : stdMat(0xc46b2e, 0.52, 0.06);

  const pelvis = new THREE.Group();
  const baseHipY = isDoberman ? 0.50 : 0.42;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legUpper = isDoberman ? 0.25 : 0.20;
  const legLower = isDoberman ? 0.24 : 0.19;
  const legRad = isDoberman ? 0.044 : 0.060;
  const legMat = isAlaskan ? secondaryMat : primaryMat;

  const legFL = makePlushQuadLeg(legMat, secondaryMat, legUpper, legLower, legRad, false);
  legFL.mount.position.set(-0.12, 0.01, 0.22);
  const legFR = makePlushQuadLeg(legMat, secondaryMat, legUpper, legLower, legRad, false);
  legFR.mount.position.set(0.12, 0.01, 0.22);
  const legBL = makePlushQuadLeg(legMat, secondaryMat, legUpper, legLower, legRad * 1.06, true);
  legBL.mount.position.set(-0.12, 0.01, -0.22);
  const legBR = makePlushQuadLeg(legMat, secondaryMat, legUpper, legLower, legRad * 1.06, true);
  legBR.mount.position.set(0.12, 0.01, -0.22);
  pelvis.add(legFL.mount, legFR.mount, legBL.mount, legBR.mount);

  const torso = new THREE.Group();
  pelvis.add(torso);

  const bodyWrap = buildSeamlessQuadTorsoMesh(primaryMat, {
    length: 0.52,
    radius: isDoberman ? 0.175 : 0.215,
    neckRise: isDoberman ? 0.24 : 0.17,
    slender: isDoberman ? 0.88 : 1.04
  });
  const chest = new THREE.Mesh(new THREE.SphereGeometry(isDoberman ? 0.145 : 0.20, 16, 12), secondaryMat);
  chest.scale.set(isDoberman ? 0.88 : 1.12, 1.04, 0.92);
  chest.position.set(0, 0.10, 0.22);

  // Festive Crimson Velvet Gold-Bow & Bell Collar / Capelet!
  const collar = buildFestiveBowCapelet({
    capeColor: 0x850e1a,
    topR: isDoberman ? 0.115 : 0.165,
    botR: 0.27,
    height: 0.14,
    isCollarOnly: isDoberman,
    bowZ: isDoberman ? 0.135 : 0.20,
    bowY: -0.01
  });
  collar.position.set(0, isDoberman ? 0.28 : 0.22, 0.22);
  collar.rotation.x = 0.22;
  torso.add(bodyWrap, chest, collar);

  const head = new THREE.Group();
  head.position.set(0, isDoberman ? 0.43 : 0.35, isDoberman ? 0.30 : 0.28);
  torso.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(isDoberman ? 0.145 : 0.19, 18, 16), primaryMat);
  skull.scale.set(isDoberman ? 0.94 : 1.10, 0.96, 1.02);
  head.add(skull);

  if (isAlaskan) {
    [-1, 1].forEach((s) => {
      const patch = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 10), secondaryMat);
      patch.scale.set(0.95, 1.05, 0.65);
      patch.position.set(s * 0.068, -0.008, 0.115);
      head.add(patch);
    });
  }

  const snout = new THREE.Mesh(
    new THREE.CapsuleGeometry(isDoberman ? 0.058 : 0.072, isDoberman ? 0.11 : 0.06, 8, 10),
    secondaryMat
  );
  snout.rotation.x = Math.PI / 2;
  snout.position.set(0, -0.036, isDoberman ? 0.145 : 0.145);
  head.add(snout);

  addSoulfulEyes(head, {
    xOff: isDoberman ? 0.064 : 0.082,
    y: 0.025,
    z: isDoberman ? 0.125 : 0.16,
    eyeR: isDoberman ? 0.027 : 0.034,
    irisColor: isAlaskan ? 0x4b709c : 0x5c3218,
    blushColor: isDoberman ? null : 0xff9fa8,
    browColor: isDoberman ? 0xc46b2e : null,
    tiltY: 0.16
  });
  addSnoutAndWSmile(head, {
    y: -0.024,
    z: isDoberman ? 0.22 : 0.198,
    noseR: 0.024,
    noseColor: 0x161418,
    mouthWidth: 0.024
  });

  [-1, 1].forEach((s) => {
    const earH = isDoberman ? 0.17 : 0.13;
    const ear = new THREE.Mesh(new THREE.ConeGeometry(isDoberman ? 0.044 : 0.062, earH, 10), primaryMat);
    ear.scale.set(1, 1, 0.55);
    ear.position.set(s * (isDoberman ? 0.085 : 0.125), isDoberman ? 0.17 : 0.165, -0.01);
    ear.rotation.z = -s * (isDoberman ? 0.1 : 0.22);
    head.add(ear);
  });

  const tail = new THREE.Group();
  tail.position.set(0, 0.14, -0.27);
  if (isDoberman) {
    const dTail = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.09, 6, 8), primaryMat);
    dTail.rotation.x = -0.65;
    dTail.position.set(0, 0.05, -0.05);
    tail.add(dTail);
  } else {
    const tMat = isSamoyed ? primaryMat : secondaryMat;
    const plumeGeo = createTaperedCurveGeo(
      [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0.14, -0.11),
        new THREE.Vector3(0, 0.28, -0.06),
        new THREE.Vector3(0, 0.29, 0.08)
      ],
      (t) => 0.062 + Math.sin(t * Math.PI) * 0.10,
      18,
      12
    );
    tail.add(new THREE.Mesh(plumeGeo, tMat));
  }
  torso.add(tail);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.26, -0.02);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);

  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}

export function createPlayableAvatar(avatarId) {
  let av;
  switch (avatarId) {
    case 'gingerbread': av = buildGingerbread(); break;
    case 'reindeer': av = buildReindeer(); break;
    case 'snowman': av = buildSnowmanAvatar(); break;
    case 'nutcracker': av = buildQNutcracker(); break;
    case 'fox': av = buildFox(); break;
    case 'ferret': av = buildFerret(); break;
    case 'penguin': av = buildPenguin(); break;
    case 'cat': av = buildCat(); break;
    case 'bear': av = buildBearVariant(false); break;
    case 'paddingtonBear': av = buildPaddingtonAvatar(); break;
    case 'polarBear': av = buildBearVariant(true); break;
    case 'parrot': av = buildParrot(); break;
    case 'unicorn': av = buildUnicorn(); break;
    case 'squirrel': av = buildSquirrel(); break;
    case 'hamster': av = buildHamsterInBall(); break;
    case 'alaskan': av = buildDogBreed('alaskan'); break;
    case 'samoyed': av = buildDogBreed('samoyed'); break;
    case 'doberman': av = buildDogBreed('doberman'); break;
    case 'santa':
    default:
      av = buildSanta();
      break;
  }

  // Subtle natural winter snow dusting on every character's head & back!
  const snowMat = getSnowDustingMat();
  if (av.rig === 'hamsterBall' && av.joints.ballGroup) {
    const ballSnow = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.35), snowMat);
    ballSnow.position.y = av.ballRadius * 0.65;
    av.joints.ballGroup.add(ballSnow);
  } else {
    if (av.joints.head) {
      const headSnow = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), snowMat);
      headSnow.scale.set(1.12, 0.28, 0.92);
      headSnow.position.set(0.02, 0.18, -0.02);
      av.joints.head.add(headSnow);
    }
    if (av.joints.torso) {
      const backSnow = new THREE.Mesh(new THREE.SphereGeometry(0.10, 10, 8), snowMat);
      backSnow.scale.set(1.18, 0.26, 1.02);
      backSnow.position.set(0, av.rig === 'quadruped' ? 0.22 : 0.44, av.rig === 'quadruped' ? -0.04 : -0.06);
      av.joints.torso.add(backSnow);
    }
  }
  return av;
}

/**
 * Ergonomic, Anatomical & Species-Specific Locomotion + Flight + Interaction Animator!
 */
export function animateAvatarPose(avatar, state, dt, elapsed) {
  const { rig, baseHipY, joints } = avatar;
  const speedNorm = THREE.MathUtils.clamp(state.speedNorm, 0, 1);
  const isFlying = Boolean(state.isFlying);
  const isRunning = state.isRunning && !state.isCrouching && speedNorm > 0.15;
  const isCrouching = state.isCrouching && !isFlying;
  const inAir = !state.onGround || isFlying;
  const interProg = state.interactTimer > 0 ? Math.sin(Math.min(1, state.interactTimer) * Math.PI) : 0;

  const cadence = isFlying ? 11.0 : isRunning ? 13.5 : isCrouching ? 6.2 : 8.8;
  state.gaitPhase = (state.gaitPhase || 0) + dt * cadence * (isFlying ? 1.0 : Math.max(0, speedNorm));
  const ph = state.gaitPhase;
  const damp = Math.min(1, dt * 14);

  if (avatar.flightProp) {
    const fp = avatar.flightProp;
    if (fp.wingL && fp.wingR) {
      const flapFreq = isFlying ? 11.5 : speedNorm > 0.1 ? 5.0 : 2.2;
      const flapAmp = isFlying ? 0.62 : 0.14;
      const flap = Math.sin(elapsed * flapFreq) * flapAmp;
      fp.wingL.rotation.y = 0.28 + flap;
      fp.wingR.rotation.y = -0.28 - flap;
    }
    if (fp.flames) {
      for (const fl of fp.flames) {
        fl.visible = isFlying || !state.onGround;
        if (fl.visible) {
          fl.scale.set(1, 0.8 + Math.sin(elapsed * 28) * 0.35, 1);
        }
      }
    }
  }

  if (rig === 'hamsterBall') {
    const { pelvis, torso, head, legL, legR, armL, armR, ballGroup } = joints;
    const travelDist = state.frameMoveDist || 0;
    ballGroup.rotation.x += travelDist / (avatar.ballRadius || 0.52);

    const patter = Math.sin(ph * 1.45);
    pelvis.position.y = baseHipY + (speedNorm > 0.05 ? Math.abs(patter) * 0.03 : Math.sin(elapsed * 2.5) * 0.008);
    torso.rotation.x = 0.16 * speedNorm + interProg * 0.25;
    head.rotation.x = -0.1 * speedNorm;
    legL.hipPivot.rotation.x = -patter * 0.72 * speedNorm;
    legR.hipPivot.rotation.x = patter * 0.72 * speedNorm;
    armL.shoulderPivot.rotation.x = -0.45 + patter * 0.5 * speedNorm;
    armR.shoulderPivot.rotation.x = -0.45 - patter * 0.5 * speedNorm;
    return;
  }

  if (rig === 'bird') {
    const { pelvis, torso, head, tail, legL, legR, wingL, wingR } = joints;
    const hop = !inAir && speedNorm > 0.05 ? Math.abs(Math.sin(ph)) * 0.09 * speedNorm : 0;
    pelvis.position.y += (baseHipY - (isCrouching ? 0.08 : 0) + hop - pelvis.position.y) * damp;
    torso.rotation.x += ((isFlying ? 0.42 : isCrouching ? 0.28 : 0.12 * speedNorm) - torso.rotation.x) * damp;
    head.rotation.x += ((-torso.rotation.x * 0.7 - interProg * 0.35) - head.rotation.x) * damp;
    if (tail) tail.rotation.x = Math.sin(elapsed * 4) * 0.12;

    const flapSpeed = isFlying ? 15.0 : interProg > 0.05 ? 16.0 : 3.0;
    const flapAmp = isFlying ? 1.15 : interProg > 0.05 ? 0.85 : 0.08;
    const flap = Math.sin(elapsed * flapSpeed) * flapAmp;
    wingL.rotation.z = isFlying ? 0.85 + flap : 0.12 + Math.abs(flap) * 0.5;
    wingR.rotation.z = isFlying ? -0.85 - flap : -0.12 - Math.abs(flap) * 0.5;

    legL.hipPivot.rotation.x = isFlying ? 0.65 : -Math.sin(ph) * 0.55 * speedNorm;
    legR.hipPivot.rotation.x = isFlying ? 0.65 : Math.sin(ph) * 0.55 * speedNorm;
    return;
  }

  if (rig === 'biped') {
    const { pelvis, torso, head, tail, legL, legR, armL, armR } = joints;
    const crouchDrop = isCrouching ? baseHipY * 0.3 : 0;
    const strideBob = !inAir && speedNorm > 0.05
      ? Math.abs(Math.sin(ph)) * (isRunning ? 0.052 : 0.026) * speedNorm
      : Math.sin(elapsed * 2.2) * 0.012;
    const targetPelvisY = baseHipY - crouchDrop + strideBob - state.landSquash * 0.08;
    pelvis.position.y += (targetPelvisY - pelvis.position.y) * damp;

    const targetTorsoX = isFlying
      ? 0.26 * (0.4 + speedNorm * 0.6)
      : inAir
        ? 0.16
        : isCrouching
          ? 0.34
          : isRunning
            ? 0.22 * speedNorm
            : 0.07 * speedNorm;
    const targetTorsoY = !inAir && speedNorm > 0.05 ? Math.sin(ph) * (isRunning ? 0.12 : 0.06) * speedNorm : 0;
    torso.rotation.x += (targetTorsoX - torso.rotation.x) * damp;
    torso.rotation.y += (targetTorsoY - torso.rotation.y) * damp;
    head.rotation.x += (-targetTorsoX * 0.65 - head.rotation.x) * damp;
    if (tail) tail.rotation.x = Math.sin(elapsed * 4.5) * 0.12;

    const swingAmp = isRunning ? 0.82 : isCrouching ? 0.34 : 0.5;
    const sL = Math.sin(ph);
    const sR = Math.sin(ph + Math.PI);

    let hipLX, kneeLX, hipRX, kneeRX, armLX, elbowLX, armRX, elbowRX;
    if (isFlying) {
      hipLX = 0.25 + Math.sin(elapsed * 3.5) * 0.08;
      kneeLX = 0.32;
      hipRX = 0.12 - Math.sin(elapsed * 3.5) * 0.08;
      kneeRX = 0.45;
      armLX = -0.35;
      elbowLX = -0.35;
      armRX = -0.35;
      elbowRX = -0.35;
    } else if (inAir) {
      const rising = state.velY > 0;
      hipLX = rising ? -0.54 : -0.22;
      kneeLX = rising ? 0.84 : 0.4;
      hipRX = rising ? -0.22 : -0.44;
      kneeRX = rising ? 0.44 : 0.65;
      armLX = -0.62;
      elbowLX = -0.5;
      armRX = -0.62;
      elbowRX = -0.5;
    } else if (speedNorm > 0.04) {
      const cHip = isCrouching ? -0.54 : 0;
      const cKnee = isCrouching ? 0.88 : 0;
      hipLX = cHip - sL * swingAmp * speedNorm;
      hipRX = cHip - sR * swingAmp * speedNorm;
      kneeLX = cKnee + Math.max(0, Math.cos(ph - 0.4)) * (isRunning ? 1.05 : 0.54) * speedNorm;
      kneeRX = cKnee + Math.max(0, Math.cos(ph + Math.PI - 0.4)) * (isRunning ? 1.05 : 0.54) * speedNorm;
      const armAmp = isRunning ? 0.88 : 0.46;
      armLX = sL * armAmp * speedNorm;
      armRX = sR * armAmp * speedNorm;
      elbowLX = -(isRunning ? 0.96 : 0.26 + Math.max(0, -sL) * 0.22) * speedNorm;
      elbowRX = -(isRunning ? 0.96 : 0.26 + Math.max(0, -sR) * 0.22) * speedNorm;
    } else {
      hipLX = isCrouching ? -0.56 : 0;
      hipRX = isCrouching ? -0.56 : 0;
      kneeLX = isCrouching ? 1.0 : state.landSquash * 0.42;
      kneeRX = isCrouching ? 1.0 : state.landSquash * 0.42;
      armLX = Math.sin(elapsed * 1.8) * 0.04;
      armRX = -Math.sin(elapsed * 1.8) * 0.04;
      elbowLX = isCrouching ? -0.32 : -0.1;
      elbowRX = isCrouching ? -0.32 : -0.1;
    }

    if (interProg > 0.02) {
      armRX = -1.35 * interProg;
      elbowRX = -0.45 * interProg;
    }

    legL.hipPivot.rotation.x += (hipLX - legL.hipPivot.rotation.x) * damp;
    legL.kneePivot.rotation.x += (kneeLX - legL.kneePivot.rotation.x) * damp;
    legR.hipPivot.rotation.x += (hipRX - legR.hipPivot.rotation.x) * damp;
    legR.kneePivot.rotation.x += (kneeRX - legR.kneePivot.rotation.x) * damp;
    armL.shoulderPivot.rotation.x += (armLX - armL.shoulderPivot.rotation.x) * damp;
    armL.elbowPivot.rotation.x += (elbowLX - armL.elbowPivot.rotation.x) * damp;
    armR.shoulderPivot.rotation.x += (armRX - armR.shoulderPivot.rotation.x) * damp;
    armR.elbowPivot.rotation.x += (elbowRX - armR.elbowPivot.rotation.x) * damp;
    return;
  }

  // QUADRUPED ANATOMICAL LOCOMOTION + MAGIC SKY GALLOP
  const { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } = joints;
  const crouchDrop = isCrouching ? baseHipY * 0.34 : 0;
  const bob = isFlying
    ? Math.sin(elapsed * 4.2) * 0.06
    : !inAir && speedNorm > 0.05
      ? Math.sin(ph * (isRunning ? 1 : 2)) * (isRunning ? 0.048 : 0.022) * speedNorm
      : Math.sin(elapsed * 2.4) * 0.008;
  pelvis.position.y += (baseHipY - crouchDrop + bob - state.landSquash * 0.06 - pelvis.position.y) * damp;

  const targetTorsoX = isFlying
    ? Math.sin(ph) * 0.1 - 0.1
    : inAir
      ? (state.velY > 0 ? -0.22 : 0.2)
      : isRunning
        ? Math.cos(ph) * 0.15 * speedNorm
        : isCrouching
          ? 0.08
          : 0;
  torso.rotation.x += (targetTorsoX - torso.rotation.x) * damp;
  head.rotation.x += ((-targetTorsoX * 0.65 + interProg * 0.42) - head.rotation.x) * damp;

  if (tail) {
    tail.rotation.y = Math.sin(elapsed * (speedNorm > 0.1 || interProg > 0.05 ? 9.5 : 3.4)) * (speedNorm > 0.1 || interProg > 0.05 ? 0.38 : 0.18);
  }

  const amp = isFlying ? 0.62 : isRunning ? 0.74 : isCrouching ? 0.3 : 0.46;
  let fl, fr, bl, br, kFL, kFR, kBL, kBR;

  if (isFlying) {
    const sF = Math.sin(ph);
    const sB = Math.sin(ph + Math.PI * 0.85);
    fl = -0.25 - sF * amp;
    fr = -0.25 - Math.sin(ph + 0.3) * amp;
    bl = 0.25 - sB * amp;
    br = 0.25 - Math.sin(ph + Math.PI * 0.85 + 0.3) * amp;
    kFL = 0.45 + Math.max(0, Math.cos(ph)) * 0.5;
    kFR = 0.45 + Math.max(0, Math.cos(ph + 0.3)) * 0.5;
    kBL = 0.35 + Math.max(0, Math.cos(ph + Math.PI * 0.85)) * 0.45;
    kBR = 0.35 + Math.max(0, Math.cos(ph + Math.PI * 0.85 + 0.3)) * 0.45;
  } else if (inAir) {
    fl = -0.58; fr = -0.5; bl = 0.54; br = 0.46;
    kFL = 0.62; kFR = 0.62; kBL = 0.52; kBR = 0.52;
  } else if (speedNorm > 0.04) {
    const cBias = isCrouching ? -0.4 : 0;
    const kBias = isCrouching ? 0.82 : 0;
    if (isRunning) {
      const sF = Math.sin(ph);
      const sB = Math.sin(ph + Math.PI * 0.85);
      fl = -sF * amp * speedNorm;
      fr = -Math.sin(ph + 0.25) * amp * speedNorm;
      bl = -sB * amp * speedNorm;
      br = -Math.sin(ph + Math.PI * 0.85 + 0.25) * amp * speedNorm;
      kFL = Math.max(0, Math.cos(ph)) * 0.7 * speedNorm;
      kFR = Math.max(0, Math.cos(ph + 0.25)) * 0.7 * speedNorm;
      kBL = Math.max(0, Math.cos(ph + Math.PI * 0.85)) * 0.7 * speedNorm;
      kBR = Math.max(0, Math.cos(ph + Math.PI * 0.85 + 0.25)) * 0.7 * speedNorm;
    } else {
      const sA = Math.sin(ph);
      const sB = Math.sin(ph + Math.PI);
      fl = cBias - sA * amp * speedNorm;
      br = cBias - sA * amp * speedNorm;
      fr = cBias - sB * amp * speedNorm;
      bl = cBias - sB * amp * speedNorm;
      kFL = kBias + Math.max(0, Math.cos(ph - 0.3)) * 0.45 * speedNorm;
      kBR = kBias + Math.max(0, Math.cos(ph - 0.3)) * 0.45 * speedNorm;
      kFR = kBias + Math.max(0, Math.cos(ph + Math.PI - 0.3)) * 0.45 * speedNorm;
      kBL = kBias + Math.max(0, Math.cos(ph + Math.PI - 0.3)) * 0.45 * speedNorm;
    }
  } else {
    fl = fr = bl = br = isCrouching ? -0.44 : 0;
    kFL = kFR = kBL = kBR = isCrouching ? 0.88 : state.landSquash * 0.36;
  }

  if (interProg > 0.02) {
    fr = -1.15 * interProg;
    kFR = 0.65 * interProg;
  }

  legFL.hipPivot.rotation.x += (fl - legFL.hipPivot.rotation.x) * damp;
  legFL.kneePivot.rotation.x += (kFL - legFL.kneePivot.rotation.x) * damp;
  legFR.hipPivot.rotation.x += (fr - legFR.hipPivot.rotation.x) * damp;
  legFR.kneePivot.rotation.x += (kFR - legFR.kneePivot.rotation.x) * damp;
  legBL.hipPivot.rotation.x += (bl - legBL.hipPivot.rotation.x) * damp;
  legBL.kneePivot.rotation.x += (kBL - legBL.kneePivot.rotation.x) * damp;
  legBR.hipPivot.rotation.x += (br - legBR.hipPivot.rotation.x) * damp;
  legBR.kneePivot.rotation.x += (kBR - legBR.kneePivot.rotation.x) * damp;
}
