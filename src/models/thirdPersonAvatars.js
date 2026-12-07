import * as THREE from 'three';

/**
 * 16 Playable Third-Person Avatars (Christmas & Animal Categories)
 * Every avatar uses hidden overlapping plush joints, subtle fluffy fur bump texture,
 * full-bodied organic sculpting, and species-appropriate locomotion + interaction styles!
 */
export const AVATAR_CATALOG = [
  // Christmas Category (3)
  { id: 'santa', category: 'christmas', name: '圣诞老人', icon: '🎅', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '毛绒红大衣、金扣腰带与蓬松白须' },
  { id: 'gingerbread', category: 'christmas', name: '姜饼人', icon: '🍪', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '圆润焦糖饼干与奶油糖霜蝴蝶结' },
  { id: 'reindeer', category: 'christmas', name: '飞天驯鹿', icon: '🦌', rig: 'quadruped', naturalFly: true, interactStyle: 'noseNudge', desc: '天生会飞！发光红鼻与金色圣诞铃铛' },

  // Animal Category (13)
  { id: 'fox', category: 'animal', name: '小狐狸', icon: '🦊', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '蓬松赤狐毛绒大尾与暖白围脖' },
  { id: 'ferret', category: 'animal', name: '雪貂', icon: '🦡', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '奶白修长软萌身姿与黑尖小尾' },
  { id: 'penguin', category: 'animal', name: '小企鹅', icon: '🐧', rig: 'biped', naturalFly: false, interactStyle: 'wingHop', desc: '圆滚滚毛绒肚皮与红围巾小脚蹼' },
  { id: 'cat', category: 'animal', name: '小猫', icon: '🐱', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '软糯奶橘小猫、铃铛项圈与翘尾' },
  { id: 'bear', category: 'animal', name: '小熊', icon: '🐻', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '毛茸茸蜂蜜泰迪熊与森林绿围巾' },
  { id: 'parrot', category: 'animal', name: '鹦鹉', icon: '🦜', rig: 'bird', naturalFly: true, interactStyle: 'wingHop', desc: '翠绿绯红羽翼，天生展翅自由翱翔' },
  { id: 'unicorn', category: 'animal', name: '独角兽', icon: '🦄', rig: 'quadruped', naturalFly: true, interactStyle: 'noseNudge', desc: '珠光白独角兽、彩虹鬃毛与星光翼' },
  { id: 'squirrel', category: 'animal', name: '小松鼠', icon: '🐿️', rig: 'biped', naturalFly: false, interactStyle: 'wingHop', desc: '鼓囊囊腮帮、蓬松卷尾与怀抱松果' },
  { id: 'hamster', category: 'animal', name: '滚球小仓鼠', icon: '🐹', rig: 'hamsterBall', naturalFly: false, interactStyle: 'ballBump', desc: '戴红围巾的小仓鼠，跑动滚动水晶球！' },
  { id: 'polarBear', category: 'animal', name: '小北极熊', icon: '🐻‍❄️', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '圆润雪白毛绒幼熊与冰蓝针织围巾' },
  { id: 'alaskan', category: 'animal', name: '阿拉斯加', icon: '🐺', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '蓬松黑白双层被毛、十字脸与卷尾' },
  { id: 'samoyed', category: 'animal', name: '萨摩耶', icon: '🐶', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '雪白蓬松微笑天使与云朵大围脖' },
  { id: 'doberman', category: 'animal', name: '杜宾', icon: '🐕', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '黑棕修长俊朗体态、立耳与红项圈' }
];

export const FLIGHT_PROPS = [
  { id: 'angelWings', name: '天使羽翼', icon: '🪽' },
  { id: 'jetpack', name: '喷射背包', icon: '🚀' },
  { id: 'glider', name: '圣诞滑翔翼', icon: '🪁' },
  { id: 'fairyWings', name: '星光蝶翼', icon: '✨' },
  { id: 'none', name: '无道具', icon: '🚫' }
];

// Shared procedural subtle fluffy-fur bump texture (makes every plush animal look soft & fuzzy!)
let _furBumpTex = null;
function getFluffyFurBumpTex() {
  if (_furBumpTex) return _furBumpTex;
  if (typeof document === 'undefined') return null;
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * 128;
    const y = Math.random() * 128;
    const v = 90 + Math.floor(Math.random() * 130);
    ctx.strokeStyle = `rgb(${v},${v},${v})`;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 3, y + 3 + Math.random() * 4);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  _furBumpTex = tex;
  return tex;
}

function furMat(color, roughness = 0.88, extra = {}) {
  const bump = getFluffyFurBumpTex();
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness: 0.02,
    ...(bump ? { bumpMap: bump, bumpScale: 0.018 } : {}),
    ...extra
  });
}

function stdMat(color, roughness = 0.55, metalness = 0.06, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

// Big glossy cute storybook eyes with double sparkle catchlights + optional rosy cheeks
function addCuteFace(parent, xOff, y, z, eyeR = 0.034, blushColor = 0xff9aa6) {
  const eyeMat = stdMat(0x14131c, 0.08, 0.25);
  const specMat = stdMat(0xffffff, 0.05, 0, { emissive: 0xffffff, emissiveIntensity: 0.9 });
  const blushMat = stdMat(blushColor, 0.75, 0, { transparent: true, opacity: 0.52 });
  [-1, 1].forEach((s) => {
    const x = s * xOff;
    const eye = new THREE.Mesh(new THREE.SphereGeometry(eyeR, 12, 10), eyeMat);
    eye.position.set(x, y, z);
    const gl1 = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.38, 6, 6), specMat);
    gl1.position.set(x + eyeR * 0.26, y + eyeR * 0.28, z + eyeR * 0.84);
    const gl2 = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.18, 6, 6), specMat);
    gl2.position.set(x - eyeR * 0.24, y - eyeR * 0.22, z + eyeR * 0.88);
    parent.add(eye, gl1, gl2);

    if (blushColor) {
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.82, 8, 6), blushMat);
      cheek.scale.set(1.25, 0.65, 0.35);
      cheek.position.set(x + s * eyeR * 0.85, y - eyeR * 1.15, z - eyeR * 0.12);
      parent.add(cheek);
    }
  });
}

// Hidden-joint plush biped leg: rounded upper hip cuff seamlessly blends into body!
function makePlushBipedLeg(thighMat, shinMat, pawMat, thighLen = 0.24, shinLen = 0.22, radius = 0.078) {
  const hipPivot = new THREE.Group();
  const hipCap = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.12, 12, 10), thighMat);
  hipPivot.add(hipCap);

  const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, thighLen * 0.6, 8, 12), thighMat);
  thigh.position.y = -thighLen * 0.48;
  thigh.castShadow = true;
  hipPivot.add(thigh);

  const kneePivot = new THREE.Group();
  kneePivot.position.y = -thighLen;
  hipPivot.add(kneePivot);

  const shin = new THREE.Mesh(new THREE.CapsuleGeometry(radius * 0.9, shinLen * 0.52, 8, 12), shinMat);
  shin.position.y = -shinLen * 0.44;
  shin.castShadow = true;
  kneePivot.add(shin);

  const paw = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.08, 12, 10), pawMat);
  paw.scale.set(1.06, 0.68, 1.48);
  paw.position.set(0, -shinLen + radius * 0.25, radius * 0.48);
  paw.castShadow = true;
  kneePivot.add(paw);

  return { hipPivot, kneePivot };
}

function makePlushBipedArm(sleeveMat, pawMat, upperLen = 0.2, foreLen = 0.18, radius = 0.064) {
  const shoulderPivot = new THREE.Group();
  const cap = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.14, 10, 8), sleeveMat);
  shoulderPivot.add(cap);

  const upper = new THREE.Mesh(new THREE.CapsuleGeometry(radius, upperLen * 0.56, 8, 10), sleeveMat);
  upper.position.y = -upperLen * 0.48;
  upper.castShadow = true;
  shoulderPivot.add(upper);

  const elbowPivot = new THREE.Group();
  elbowPivot.position.y = -upperLen;
  shoulderPivot.add(elbowPivot);

  const fore = new THREE.Mesh(new THREE.CapsuleGeometry(radius * 0.88, foreLen * 0.48, 8, 10), sleeveMat);
  fore.position.y = -foreLen * 0.44;
  elbowPivot.add(fore);

  const hand = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.05, 10, 8), pawMat);
  hand.position.y = -foreLen;
  elbowPivot.add(hand);

  return { shoulderPivot, elbowPivot };
}

// Hidden-joint plush quadruped leg: seamless fluffy haunch/shoulder blends into torso!
function makePlushQuadLeg(bodyFurMat, pawMat, upperLen = 0.22, lowerLen = 0.2, radius = 0.058, isBack = false) {
  const hipPivot = new THREE.Group();
  const haunch = new THREE.Mesh(new THREE.SphereGeometry(radius * (isBack ? 1.42 : 1.24), 12, 10), bodyFurMat);
  haunch.scale.set(0.92, 1.05, 1.15);
  hipPivot.add(haunch);

  const upper = new THREE.Mesh(new THREE.CapsuleGeometry(radius, upperLen * 0.55, 8, 10), bodyFurMat);
  upper.position.y = -upperLen * 0.48;
  upper.castShadow = true;
  hipPivot.add(upper);

  const kneePivot = new THREE.Group();
  kneePivot.position.y = -upperLen;
  hipPivot.add(kneePivot);

  const lower = new THREE.Mesh(new THREE.CapsuleGeometry(radius * 0.84, lowerLen * 0.5, 8, 10), bodyFurMat);
  lower.position.y = -lowerLen * 0.45;
  kneePivot.add(lower);

  const paw = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.06, 10, 8), pawMat);
  paw.scale.set(1.05, 0.72, 1.35);
  paw.position.set(0, -lowerLen, radius * 0.26);
  kneePivot.add(paw);

  return { hipPivot, kneePivot };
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
        // Layered sculpted angel feathers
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
// 1. SANTA CLAUS (Plush Biped)
// =========================================================================
function buildSanta() {
  const root = new THREE.Group();
  const redVelvet = furMat(0xc9202b, 0.72);
  const whiteFur = furMat(0xfdf8ef, 0.94);
  const skinMat = stdMat(0xffd4b8, 0.6);
  const beltMat = stdMat(0x231b18, 0.38, 0.22);
  const goldMat = stdMat(0xf2c64b, 0.22, 0.86);
  const bootMat = stdMat(0x1f1918, 0.42, 0.16);

  const pelvis = new THREE.Group();
  const baseHipY = 0.52;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makePlushBipedLeg(redVelvet, redVelvet, bootMat, 0.25, 0.24, 0.08);
  legL.hipPivot.position.set(-0.12, 0.02, 0);
  const legR = makePlushBipedLeg(redVelvet, redVelvet, bootMat, 0.25, 0.24, 0.08);
  legR.hipPivot.position.set(0.12, 0.02, 0);
  pelvis.add(legL.hipPivot, legR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.285, 18, 14), redVelvet);
  belly.scale.set(1.04, 1.12, 0.98);
  belly.position.y = 0.26;
  belly.castShadow = true;
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.275, 0.055, 10, 22), whiteFur);
  hem.rotation.x = Math.PI / 2;
  hem.position.y = 0.03;
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.04, 8, 22), beltMat);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 0.2;
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.1, 0.05), goldMat);
  buckle.position.set(0, 0.2, 0.28);
  torso.add(belly, hem, belt, buckle);

  const armL = makePlushBipedArm(redVelvet, whiteFur, 0.2, 0.18, 0.064);
  armL.shoulderPivot.position.set(-0.25, 0.42, 0);
  const armR = makePlushBipedArm(redVelvet, whiteFur, 0.2, 0.18, 0.064);
  armR.shoulderPivot.position.set(0.25, 0.42, 0);
  torso.add(armL.shoulderPivot, armR.shoulderPivot);

  const head = new THREE.Group();
  head.position.y = 0.62;
  torso.add(head);
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.19, 18, 14), skinMat);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), stdMat(0xf08c84, 0.5));
  nose.position.set(0, -0.01, 0.185);
  const beard = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), whiteFur);
  beard.scale.set(1.08, 0.94, 0.78);
  beard.position.set(0, -0.1, 0.09);
  const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.05, 10, 20), whiteFur);
  hatBrim.rotation.x = Math.PI / 2;
  hatBrim.position.y = 0.11;
  const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.35, 16), redVelvet);
  hatCone.position.set(0, 0.27, -0.03);
  hatCone.rotation.x = -0.22;
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), whiteFur);
  pom.position.set(0, 0.42, -0.11);
  head.add(face, nose, beard, hatBrim, hatCone, pom);
  addCuteFace(head, 0.065, 0.035, 0.16, 0.028);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.36, -0.26);
  torso.add(backSocket);

  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}

// =========================================================================
// 2. GINGERBREAD MAN (Plush Rounded Cookie Biped)
// =========================================================================
function buildGingerbread() {
  const root = new THREE.Group();
  const cookieMat = furMat(0xb87038, 0.82);
  const icingMat = stdMat(0xfffaf0, 0.32);
  const bowMat = stdMat(0xd62e39, 0.42);
  const gumMat = stdMat(0x2d9c5a, 0.3);

  const pelvis = new THREE.Group();
  const baseHipY = 0.48;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makePlushBipedLeg(cookieMat, cookieMat, cookieMat, 0.23, 0.22, 0.075);
  legL.hipPivot.position.set(-0.115, 0.02, 0);
  const legR = makePlushBipedLeg(cookieMat, cookieMat, cookieMat, 0.23, 0.22, 0.075);
  legR.hipPivot.position.set(0.115, 0.02, 0);
  pelvis.add(legL.hipPivot, legR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.245, 18, 14), cookieMat);
  body.scale.set(1.06, 1.18, 0.68);
  body.position.y = 0.26;
  body.castShadow = true;
  torso.add(body);
  [0.18, 0.31].forEach((by, i) => {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), i === 0 ? gumMat : bowMat);
    btn.position.set(0, by, 0.16);
    torso.add(btn);
  });
  [-0.06, 0.06].forEach((bx) => {
    const wing = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.1, 8), bowMat);
    wing.rotation.z = bx < 0 ? -Math.PI / 2 : Math.PI / 2;
    wing.position.set(bx, 0.43, 0.15);
    torso.add(wing);
  });

  const armL = makePlushBipedArm(cookieMat, icingMat, 0.19, 0.17, 0.06);
  armL.shoulderPivot.position.set(-0.22, 0.4, 0);
  const armR = makePlushBipedArm(cookieMat, icingMat, 0.19, 0.17, 0.06);
  armR.shoulderPivot.position.set(0.22, 0.4, 0);
  torso.add(armL.shoulderPivot, armR.shoulderPivot);

  const head = new THREE.Group();
  head.position.y = 0.62;
  torso.add(head);
  const headDisk = new THREE.Mesh(new THREE.SphereGeometry(0.21, 18, 14), cookieMat);
  headDisk.scale.set(1.06, 1.0, 0.64);
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.015, 8, 14, Math.PI), icingMat);
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.025, 0.128);
  head.add(headDisk, smile);
  addCuteFace(head, 0.072, 0.042, 0.124, 0.028);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.17);
  torso.add(backSocket);

  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}

// =========================================================================
// 3. FLYING REINDEER (Plush Quadruped — Natural Magic Flyer!)
// =========================================================================
function buildReindeer() {
  const root = new THREE.Group();
  const coatMat = furMat(0x9a623b, 0.88);
  const creamMat = furMat(0xf0dcc2, 0.9);
  const hoofMat = stdMat(0x36241a, 0.45);
  const antlerMat = stdMat(0x5c3c24, 0.68);
  const scarfMat = furMat(0xd02632, 0.78);
  const bellMat = stdMat(0xffd44c, 0.2, 0.88);
  const redNoseMat = stdMat(0xff2e3a, 0.2, 0.1, { emissive: 0xff262e, emissiveIntensity: 1.35 });

  const pelvis = new THREE.Group();
  const baseHipY = 0.5;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legFL = makePlushQuadLeg(coatMat, hoofMat, 0.25, 0.22, 0.054, false);
  legFL.hipPivot.position.set(-0.135, 0.01, 0.24);
  const legFR = makePlushQuadLeg(coatMat, hoofMat, 0.25, 0.22, 0.054, false);
  legFR.hipPivot.position.set(0.135, 0.01, 0.24);
  const legBL = makePlushQuadLeg(coatMat, hoofMat, 0.25, 0.22, 0.058, true);
  legBL.hipPivot.position.set(-0.135, 0.01, -0.24);
  const legBR = makePlushQuadLeg(coatMat, hoofMat, 0.25, 0.22, 0.058, true);
  legBR.hipPivot.position.set(0.135, 0.01, -0.24);
  pelvis.add(legFL.hipPivot, legFR.hipPivot, legBL.hipPivot, legBR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.25, 18, 14), coatMat);
  body.scale.set(0.95, 0.92, 1.65);
  body.position.y = 0.08;
  body.castShadow = true;
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 12), creamMat);
  chest.position.set(0, 0.1, 0.28);
  const neck = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 0.2, 8, 12), coatMat);
  neck.position.set(0, 0.26, 0.32);
  neck.rotation.x = 0.26;
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.048, 10, 18), scarfMat);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.set(0, 0.22, 0.32);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), bellMat);
  bell.position.set(0, 0.15, 0.45);
  torso.add(body, chest, neck, scarf, bell);

  const head = new THREE.Group();
  head.position.set(0, 0.42, 0.38);
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.155, 16, 14), coatMat);
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 10), creamMat);
  snout.scale.set(1.05, 0.86, 1.25);
  snout.position.set(0, -0.035, 0.14);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 10), redNoseMat);
  nose.position.set(0, -0.015, 0.25);
  head.add(skull, snout, nose);
  addCuteFace(head, 0.088, 0.035, 0.12, 0.03);

  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), coatMat);
    ear.scale.set(1.2, 0.55, 0.65);
    ear.position.set(s * 0.14, 0.08, -0.01);
    ear.rotation.z = s * 0.35;
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.022, 0.28, 6), antlerMat);
    ant.position.set(s * 0.085, 0.22, -0.01);
    ant.rotation.z = -s * 0.36;
    const tine = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.015, 0.13, 6), antlerMat);
    tine.position.set(s * 0.14, 0.27, 0.04);
    tine.rotation.z = -s * 0.82;
    head.add(ear, ant, tine);
  });

  const tail = new THREE.Group();
  tail.position.set(0, 0.15, -0.36);
  const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 8), creamMat);
  tuft.scale.set(0.85, 1.15, 1.2);
  tail.add(tuft);
  torso.add(tail);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.29, -0.02);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);

  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}

// =========================================================================
// 4. PLUSH LITTLE FOX (Fluffy Quadruped)
// =========================================================================
function buildFox() {
  const root = new THREE.Group();
  const orangeMat = furMat(0xe26a2c, 0.9);
  const creamMat = furMat(0xfff7ec, 0.92);
  const pawMat = furMat(0x322624, 0.78);

  const pelvis = new THREE.Group();
  const baseHipY = 0.39;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legFL = makePlushQuadLeg(orangeMat, pawMat, 0.19, 0.18, 0.048, false);
  legFL.hipPivot.position.set(-0.115, 0.01, 0.21);
  const legFR = makePlushQuadLeg(orangeMat, pawMat, 0.19, 0.18, 0.048, false);
  legFR.hipPivot.position.set(0.115, 0.01, 0.21);
  const legBL = makePlushQuadLeg(orangeMat, pawMat, 0.19, 0.18, 0.052, true);
  legBL.hipPivot.position.set(-0.115, 0.01, -0.21);
  const legBR = makePlushQuadLeg(orangeMat, pawMat, 0.19, 0.18, 0.052, true);
  legBR.hipPivot.position.set(0.115, 0.01, -0.21);
  pelvis.add(legFL.hipPivot, legFR.hipPivot, legBL.hipPivot, legBR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.205, 18, 14), orangeMat);
  body.scale.set(0.98, 0.9, 1.56);
  body.position.y = 0.06;
  body.castShadow = true;
  const ruff = new THREE.Mesh(new THREE.SphereGeometry(0.185, 14, 12), creamMat);
  ruff.scale.set(1.05, 0.95, 0.92);
  ruff.position.set(0, 0.09, 0.24);
  torso.add(body, ruff);

  const head = new THREE.Group();
  head.position.set(0, 0.26, 0.32);
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.165, 16, 14), orangeMat);
  skull.scale.set(1.12, 0.94, 0.98);
  const cheeks = new THREE.Mesh(new THREE.SphereGeometry(0.145, 14, 12), creamMat);
  cheeks.scale.set(1.22, 0.68, 0.82);
  cheeks.position.set(0, -0.045, 0.055);
  const muzzle = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.16, 10), orangeMat);
  muzzle.rotation.x = Math.PI / 2;
  muzzle.position.set(0, -0.028, 0.17);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), pawMat);
  nose.position.set(0, -0.022, 0.25);
  head.add(skull, cheeks, muzzle, nose);
  addCuteFace(head, 0.075, 0.028, 0.132, 0.028);

  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.16, 10), orangeMat);
    ear.position.set(s * 0.1, 0.16, -0.01);
    ear.rotation.z = -s * 0.24;
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.1, 8), creamMat);
    inner.position.set(s * 0.1, 0.155, 0.02);
    inner.rotation.z = -s * 0.24;
    head.add(ear, inner);
  });

  const tail = new THREE.Group();
  tail.position.set(0, 0.1, -0.3);
  const tFluff = new THREE.Mesh(new THREE.SphereGeometry(0.145, 14, 12), orangeMat);
  tFluff.scale.set(0.95, 0.95, 1.85);
  tFluff.rotation.x = 0.42;
  tFluff.position.set(0, 0.1, -0.2);
  const tTip = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 10), creamMat);
  tTip.scale.set(0.85, 0.85, 1.3);
  tTip.position.set(0, 0.19, -0.39);
  tail.add(tFluff, tTip);
  torso.add(tail);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.24, 0.0);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);

  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}

// =========================================================================
// 5. PLUSH SNOW FERRET / ERMINE (Fluffy Quadruped)
// =========================================================================
function buildFerret() {
  const root = new THREE.Group();
  const snowFur = furMat(0xfbf9f5, 0.92);
  const creamFur = furMat(0xf2e8da, 0.9);
  const darkTip = furMat(0x28242a, 0.72);
  const pinkNose = stdMat(0xf498a4, 0.42);

  const pelvis = new THREE.Group();
  const baseHipY = 0.28;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legFL = makePlushQuadLeg(snowFur, creamFur, 0.13, 0.13, 0.044, false);
  legFL.hipPivot.position.set(-0.088, 0.01, 0.23);
  const legFR = makePlushQuadLeg(snowFur, creamFur, 0.13, 0.13, 0.044, false);
  legFR.hipPivot.position.set(0.088, 0.01, 0.23);
  const legBL = makePlushQuadLeg(snowFur, creamFur, 0.13, 0.13, 0.048, true);
  legBL.hipPivot.position.set(-0.088, 0.01, -0.23);
  const legBR = makePlushQuadLeg(snowFur, creamFur, 0.13, 0.13, 0.048, true);
  legBR.hipPivot.position.set(0.088, 0.01, -0.23);
  pelvis.add(legFL.hipPivot, legFR.hipPivot, legBL.hipPivot, legBR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.138, 0.46, 10, 16), snowFur);
  body.rotation.x = Math.PI / 2;
  body.position.y = 0.05;
  body.castShadow = true;
  const neck = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.14, 8, 12), snowFur);
  neck.position.set(0, 0.16, 0.29);
  neck.rotation.x = 0.42;
  torso.add(body, neck);

  const head = new THREE.Group();
  head.position.set(0, 0.25, 0.36);
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 14), snowFur);
  skull.scale.set(1.06, 0.9, 1.15);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), pinkNose);
  nose.position.set(0, -0.01, 0.145);
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), snowFur);
    ear.scale.set(0.9, 1.0, 0.55);
    ear.position.set(s * 0.092, 0.092, -0.01);
    head.add(ear);
  });
  head.add(skull, nose);
  addCuteFace(head, 0.06, 0.022, 0.112, 0.024);

  const tail = new THREE.Group();
  tail.position.set(0, 0.06, -0.34);
  const tBase = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.24, 8, 12), snowFur);
  tBase.rotation.x = Math.PI / 2 + 0.24;
  tBase.position.set(0, 0.05, -0.14);
  const tEnd = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 8), darkTip);
  tEnd.scale.set(0.85, 0.85, 1.5);
  tEnd.position.set(0, 0.09, -0.31);
  tail.add(tBase, tEnd);
  torso.add(tail);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.18, 0.0);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);

  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}

// =========================================================================
// 6. PLUSH BABY PENGUIN (Chubby Biped)
// =========================================================================
function buildPenguin() {
  const root = new THREE.Group();
  const darkMat = furMat(0x283347, 0.86);
  const bellyMat = furMat(0xfdfbf7, 0.9);
  const orangeMat = stdMat(0xf69228, 0.44);
  const scarfMat = furMat(0xd62e3a, 0.82);

  const pelvis = new THREE.Group();
  const baseHipY = 0.22;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makePlushBipedLeg(darkMat, orangeMat, orangeMat, 0.1, 0.1, 0.052);
  legL.hipPivot.position.set(-0.1, 0.02, 0);
  const legR = makePlushBipedLeg(darkMat, orangeMat, orangeMat, 0.1, 0.1, 0.052);
  legR.hipPivot.position.set(0.1, 0.02, 0);
  pelvis.add(legL.hipPivot, legR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.275, 18, 14), darkMat);
  body.scale.set(1.04, 1.24, 0.96);
  body.position.y = 0.28;
  body.castShadow = true;
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.23, 16, 12), bellyMat);
  belly.scale.set(0.94, 1.15, 0.68);
  belly.position.set(0, 0.27, 0.11);
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.048, 10, 18), scarfMat);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 0.5;
  torso.add(body, belly, scarf);

  const armL = makePlushBipedArm(darkMat, darkMat, 0.17, 0.13, 0.048);
  armL.shoulderPivot.position.set(-0.25, 0.44, 0);
  const armR = makePlushBipedArm(darkMat, darkMat, 0.17, 0.13, 0.048);
  armR.shoulderPivot.position.set(0.25, 0.44, 0);
  torso.add(armL.shoulderPivot, armR.shoulderPivot);

  const head = new THREE.Group();
  head.position.y = 0.62;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.185, 16, 14), darkMat);
  const facePatch = new THREE.Mesh(new THREE.SphereGeometry(0.155, 14, 12), bellyMat);
  facePatch.scale.set(0.96, 0.86, 0.58);
  facePatch.position.set(0, -0.02, 0.095);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.11, 10), orangeMat);
  beak.rotation.x = Math.PI / 2;
  beak.position.set(0, -0.02, 0.2);
  head.add(skull, facePatch, beak);
  addCuteFace(head, 0.068, 0.032, 0.15, 0.028);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.36, -0.25);
  torso.add(backSocket);

  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}

// =========================================================================
// 7. PLUSH WINTER KITTEN (Fluffy Quadruped)
// =========================================================================
function buildCat() {
  const root = new THREE.Group();
  const peachFur = furMat(0xf4c384, 0.9);
  const creamMat = furMat(0xfff7ea, 0.92);
  const collarMat = stdMat(0xd62839, 0.45);
  const bellMat = stdMat(0xffd452, 0.18, 0.88);
  const pinkMat = stdMat(0xf496a2, 0.45);

  const pelvis = new THREE.Group();
  const baseHipY = 0.34;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legFL = makePlushQuadLeg(peachFur, creamMat, 0.16, 0.16, 0.044, false);
  legFL.hipPivot.position.set(-0.1, 0.01, 0.18);
  const legFR = makePlushQuadLeg(peachFur, creamMat, 0.16, 0.16, 0.044, false);
  legFR.hipPivot.position.set(0.1, 0.01, 0.18);
  const legBL = makePlushQuadLeg(peachFur, creamMat, 0.16, 0.16, 0.048, true);
  legBL.hipPivot.position.set(-0.1, 0.01, -0.18);
  const legBR = makePlushQuadLeg(peachFur, creamMat, 0.16, 0.16, 0.048, true);
  legBR.hipPivot.position.set(0.1, 0.01, -0.18);
  pelvis.add(legFL.hipPivot, legFR.hipPivot, legBL.hipPivot, legBR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.185, 16, 14), peachFur);
  body.scale.set(0.98, 0.92, 1.48);
  body.position.y = 0.06;
  body.castShadow = true;
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.025, 8, 16), collarMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.14, 0.22);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), bellMat);
  bell.position.set(0, 0.1, 0.33);
  torso.add(body, collar, bell);

  const head = new THREE.Group();
  head.position.set(0, 0.24, 0.28);
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 14), peachFur);
  skull.scale.set(1.1, 0.94, 0.96);
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 8), creamMat);
  muzzle.scale.set(1.35, 0.85, 0.8);
  muzzle.position.set(0, -0.04, 0.125);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), pinkMat);
  nose.position.set(0, -0.022, 0.165);
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.056, 0.12, 8), peachFur);
    ear.position.set(s * 0.095, 0.135, 0);
    ear.rotation.z = -s * 0.24;
    head.add(ear);
  });
  head.add(skull, muzzle, nose);
  addCuteFace(head, 0.066, 0.025, 0.132, 0.03);

  const tail = new THREE.Group();
  tail.position.set(0, 0.1, -0.25);
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0.15, -0.1),
    new THREE.Vector3(0, 0.34, -0.06),
    new THREE.Vector3(0, 0.41, 0.04)
  ]);
  tail.add(new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 14, 0.04, 8, false), peachFur));
  torso.add(tail);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.22, 0);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);

  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}

// =========================================================================
// 8 & 13. PLUSH HONEY BEAR & BABY POLAR BEAR (Bipeds)
// =========================================================================
function buildBearVariant(isPolar = false) {
  const root = new THREE.Group();
  const coatMat = furMat(isPolar ? 0xf7f9fc : 0xa36a3e, 0.92);
  const snoutMat = furMat(isPolar ? 0xeaf0f7 : 0xebd0ae, 0.9);
  const noseMat = stdMat(0x241a18, 0.35);
  const scarfMat = furMat(isPolar ? 0x4ca8e8 : 0x268252, 0.82);

  const pelvis = new THREE.Group();
  const baseHipY = 0.44;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makePlushBipedLeg(coatMat, coatMat, coatMat, 0.21, 0.2, 0.088);
  legL.hipPivot.position.set(-0.14, 0.02, 0);
  const legR = makePlushBipedLeg(coatMat, coatMat, coatMat, 0.21, 0.2, 0.088);
  legR.hipPivot.position.set(0.14, 0.02, 0);
  pelvis.add(legL.hipPivot, legR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.285, 18, 14), coatMat);
  body.scale.set(1.06, 1.15, 0.98);
  body.position.y = 0.27;
  body.castShadow = true;
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.21, 14, 12), snoutMat);
  belly.scale.set(0.95, 1.05, 0.58);
  belly.position.set(0, 0.25, 0.15);
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.05, 10, 18), scarfMat);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 0.51;
  torso.add(body, belly, scarf);

  const armL = makePlushBipedArm(coatMat, coatMat, 0.2, 0.18, 0.072);
  armL.shoulderPivot.position.set(-0.27, 0.44, 0);
  const armR = makePlushBipedArm(coatMat, coatMat, 0.2, 0.18, 0.072);
  armR.shoulderPivot.position.set(0.27, 0.44, 0);
  torso.add(armL.shoulderPivot, armR.shoulderPivot);

  const head = new THREE.Group();
  head.position.y = 0.67;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.215, 18, 14), coatMat);
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 10), snoutMat);
  snout.scale.set(1.16, 0.88, 0.9);
  snout.position.set(0, -0.038, 0.17);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), noseMat);
  nose.position.set(0, -0.006, 0.24);
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.076, 12, 10), coatMat);
    ear.position.set(s * 0.16, 0.165, 0);
    head.add(ear);
  });
  head.add(skull, snout, nose);
  addCuteFace(head, 0.078, 0.042, 0.18, 0.028);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.36, -0.27);
  torso.add(backSocket);

  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}

// =========================================================================
// 9. TROPICAL PARROT (Natural Flying Bird!)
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
  const baseHipY = 0.24;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makePlushBipedLeg(footMat, footMat, footMat, 0.1, 0.1, 0.032);
  legL.hipPivot.position.set(-0.08, 0.02, 0);
  const legR = makePlushBipedLeg(footMat, footMat, footMat, 0.1, 0.1, 0.032);
  legR.hipPivot.position.set(0.08, 0.02, 0);
  pelvis.add(legL.hipPivot, legR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 14), greenMat);
  body.scale.set(0.92, 1.32, 0.96);
  body.position.y = 0.26;
  body.castShadow = true;
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 12), goldMat);
  chest.scale.set(0.88, 1.15, 0.62);
  chest.position.set(0, 0.25, 0.11);
  torso.add(body, chest);

  // Sculpted layered colorful flapping parrot wings
  const makeParrotWing = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.19, 0.36, -0.02);
    const wMain = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), redMat);
    wMain.scale.set(0.32, 1.35, 0.85);
    wMain.position.set(side * 0.04, -0.14, -0.02);
    const wTip = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), blueMat);
    wTip.scale.set(0.25, 1.4, 0.68);
    wTip.position.set(side * 0.05, -0.26, -0.07);
    pivot.add(wMain, wTip);
    return pivot;
  };
  const wingL = makeParrotWing(-1);
  const wingR = makeParrotWing(1);
  torso.add(wingL, wingR);

  // Long fanned colorful tail feathers
  const tail = new THREE.Group();
  tail.position.set(0, 0.1, -0.18);
  [-0.07, 0, 0.07].forEach((tx, idx) => {
    const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.32, 6, 8), idx === 1 ? redMat : blueMat);
    f.rotation.x = 0.85;
    f.rotation.z = tx * 1.4;
    f.position.set(tx, -0.08, -0.14);
    tail.add(f);
  });
  torso.add(tail);

  const head = new THREE.Group();
  head.position.y = 0.56;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 14), redMat);
  const cheekPatch = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), furMat(0xfffdf8, 0.85));
  cheekPatch.scale.set(1.12, 0.72, 0.62);
  cheekPatch.position.set(0, -0.01, 0.08);
  const upperBeak = new THREE.Mesh(new THREE.ConeGeometry(0.058, 0.14, 10), beakMat);
  upperBeak.rotation.x = Math.PI / 2 + 0.36;
  upperBeak.position.set(0, -0.02, 0.17);
  // Crest feathers
  [-0.04, 0, 0.04].forEach((cx, i) => {
    const cr = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.13, 8), i === 1 ? goldMat : redMat);
    cr.position.set(cx, 0.18, -0.02);
    cr.rotation.x = -0.35;
    head.add(cr);
  });
  head.add(skull, cheekPatch, upperBeak);
  addCuteFace(head, 0.085, 0.03, 0.125, 0.028);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.2);
  torso.add(backSocket);

  return { root, rig: 'bird', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legL, legR, wingL, wingR } };
}

// =========================================================================
// 10. UNICORN (Pearlescent Quadruped with Rainbow Mane & Spiraled Gold Horn!)
// =========================================================================
function buildUnicorn() {
  const root = new THREE.Group();
  const pearlMat = furMat(0xfdfaff, 0.78, { emissive: 0xffeef8, emissiveIntensity: 0.1 });
  const hoofMat = stdMat(0xf5c8e8, 0.35, 0.45);
  const hornMat = stdMat(0xffe178, 0.18, 0.88, { emissive: 0xffd058, emissiveIntensity: 0.45 });
  const maneColors = [0xff88b8, 0xffd166, 0x8be9fd, 0xc39bff];

  const pelvis = new THREE.Group();
  const baseHipY = 0.5;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legFL = makePlushQuadLeg(pearlMat, hoofMat, 0.25, 0.23, 0.052, false);
  legFL.hipPivot.position.set(-0.13, 0.01, 0.24);
  const legFR = makePlushQuadLeg(pearlMat, hoofMat, 0.25, 0.23, 0.052, false);
  legFR.hipPivot.position.set(0.13, 0.01, 0.24);
  const legBL = makePlushQuadLeg(pearlMat, hoofMat, 0.25, 0.23, 0.056, true);
  legBL.hipPivot.position.set(-0.13, 0.01, -0.24);
  const legBR = makePlushQuadLeg(pearlMat, hoofMat, 0.25, 0.23, 0.056, true);
  legBR.hipPivot.position.set(0.13, 0.01, -0.24);
  pelvis.add(legFL.hipPivot, legFR.hipPivot, legBL.hipPivot, legBR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 14), pearlMat);
  body.scale.set(0.95, 0.92, 1.64);
  body.position.y = 0.08;
  body.castShadow = true;
  const neck = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.22, 8, 12), pearlMat);
  neck.position.set(0, 0.28, 0.31);
  neck.rotation.x = 0.28;
  torso.add(body, neck);

  // Flowing pastel rainbow mane puffs along neck
  maneColors.forEach((hex, idx) => {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 8), furMat(hex, 0.8));
    puff.position.set(0, 0.41 - idx * 0.075, 0.24 - idx * 0.045);
    torso.add(puff);
  });

  const head = new THREE.Group();
  head.position.set(0, 0.45, 0.37);
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 14), pearlMat);
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 10), furMat(0xfff0f8, 0.82));
  snout.scale.set(1.0, 0.85, 1.25);
  snout.position.set(0, -0.035, 0.14);
  const horn = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.26, 12), hornMat);
  horn.position.set(0, 0.2, 0.09);
  horn.rotation.x = 0.32;
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.12, 8), pearlMat);
    ear.position.set(s * 0.095, 0.14, -0.02);
    ear.rotation.z = -s * 0.22;
    head.add(ear);
  });
  head.add(skull, snout, horn);
  addCuteFace(head, 0.085, 0.032, 0.118, 0.03, 0xff9ec4);

  const tail = new THREE.Group();
  tail.position.set(0, 0.14, -0.36);
  maneColors.forEach((hex, idx) => {
    const tPuff = new THREE.Mesh(new THREE.SphereGeometry(0.078 - idx * 0.008, 10, 8), furMat(hex, 0.82));
    tPuff.position.set(0, -idx * 0.065, -0.06 - idx * 0.055);
    tail.add(tPuff);
  });
  torso.add(tail);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.29, -0.02);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);

  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}

// =========================================================================
// 11. CHUBBY SQUIRREL (Biped with Giant Fluffy Curled S-Tail & Acorn!)
// =========================================================================
function buildSquirrel() {
  const root = new THREE.Group();
  const russet = furMat(0xc46830, 0.92);
  const belly = furMat(0xfbe8cf, 0.92);
  const acornCap = stdMat(0x5c361a, 0.78);
  const acornNut = stdMat(0xa66a34, 0.55);

  const pelvis = new THREE.Group();
  const baseHipY = 0.26;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makePlushBipedLeg(russet, russet, belly, 0.12, 0.12, 0.058);
  legL.hipPivot.position.set(-0.1, 0.02, 0);
  const legR = makePlushBipedLeg(russet, russet, belly, 0.12, 0.12, 0.058);
  legR.hipPivot.position.set(0.1, 0.02, 0);
  pelvis.add(legL.hipPivot, legR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 14), russet);
  body.scale.set(1.0, 1.18, 0.96);
  body.position.y = 0.22;
  body.castShadow = true;
  const front = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 12), belly);
  front.scale.set(0.9, 1.1, 0.62);
  front.position.set(0, 0.21, 0.1);
  // Little held acorn
  const acorn = new THREE.Group();
  acorn.position.set(0, 0.24, 0.24);
  const acornBodyMesh = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 8), acornNut);
  const acornCapMesh = new THREE.Mesh(
    new THREE.SphereGeometry(0.062, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.52),
    acornCap
  );
  acornCapMesh.position.set(0, 0.015, 0);
  acorn.add(acornBodyMesh, acornCapMesh);
  torso.add(body, front, acorn);

  const armL = makePlushBipedArm(russet, belly, 0.14, 0.12, 0.046);
  armL.shoulderPivot.position.set(-0.18, 0.34, 0.04);
  const armR = makePlushBipedArm(russet, belly, 0.14, 0.12, 0.046);
  armR.shoulderPivot.position.set(0.18, 0.34, 0.04);
  torso.add(armL.shoulderPivot, armR.shoulderPivot);

  const head = new THREE.Group();
  head.position.y = 0.5;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 14), russet);
  const chubbyCheeks = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), belly);
  chubbyCheeks.scale.set(1.24, 0.72, 0.85);
  chubbyCheeks.position.set(0, -0.045, 0.06);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), stdMat(0x2d1c16, 0.4));
  nose.position.set(0, -0.01, 0.175);
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.046, 0.11, 8), russet);
    ear.position.set(s * 0.1, 0.15, -0.01);
    ear.rotation.z = -s * 0.18;
    head.add(ear);
  });
  head.add(skull, chubbyCheeks, nose);
  addCuteFace(head, 0.07, 0.032, 0.14, 0.028);

  // Huge plush curled S-tail
  const tail = new THREE.Group();
  tail.position.set(0, 0.14, -0.2);
  [
    [0, 0.08, -0.08, 0.13],
    [0, 0.25, -0.18, 0.155],
    [0, 0.46, -0.18, 0.165],
    [0, 0.58, -0.06, 0.14]
  ].forEach(([x, y, z, r]) => {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), russet);
    puff.position.set(x, y, z);
    tail.add(puff);
  });
  torso.add(tail);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.22);
  torso.add(backSocket);

  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legL, legR, armL, armR } };
}

// =========================================================================
// 12. HAMSTER IN ROLLING CRYSTAL BALL WITH RED SCARF! (hamsterBall Rig!)
// =========================================================================
function buildHamsterInBall() {
  const root = new THREE.Group();
  const ballRadius = 0.52;

  // Rolling glossy transparent exercise ball with subtle latitude/longitude grip ribs
  const ballGroup = new THREE.Group();
  ballGroup.position.y = ballRadius;
  root.add(ballGroup);

  const ballGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xeef8ff,
    roughness: 0.08,
    metalness: 0.05,
    transmission: 0.0,
    transparent: true,
    opacity: 0.34,
    clearcoat: 1.0,
    depthWrite: false
  });
  const ballSphere = new THREE.Mesh(new THREE.SphereGeometry(ballRadius, 24, 18), ballGlassMat);
  const ribMat = stdMat(0xffffff, 0.25, 0.2, { transparent: true, opacity: 0.42 });
  const rib1 = new THREE.Mesh(new THREE.TorusGeometry(ballRadius * 0.99, 0.014, 8, 28), ribMat);
  const rib2 = new THREE.Mesh(new THREE.TorusGeometry(ballRadius * 0.99, 0.014, 8, 28), ribMat);
  rib2.rotation.y = Math.PI / 2;
  const rib3 = new THREE.Mesh(new THREE.TorusGeometry(ballRadius * 0.99, 0.014, 8, 28), ribMat);
  rib3.rotation.x = Math.PI / 2;
  ballGroup.add(ballSphere, rib1, rib2, rib3);

  // Cute chubby golden-cream hamster wearing a cozy knitted RED SCARF inside the bottom of the ball!
  const hamsterPivot = new THREE.Group();
  const baseHipY = 0.2;
  hamsterPivot.position.y = baseHipY;
  root.add(hamsterPivot);

  const goldenFur = furMat(0xe8a85c, 0.92);
  const creamFur = furMat(0xfff7ea, 0.92);
  const pinkPaw = stdMat(0xf5a2ac, 0.55);
  const redScarf = furMat(0xd62432, 0.82);

  const legL = makePlushBipedLeg(goldenFur, pinkPaw, pinkPaw, 0.09, 0.08, 0.044);
  legL.hipPivot.position.set(-0.085, 0, 0);
  const legR = makePlushBipedLeg(goldenFur, pinkPaw, pinkPaw, 0.09, 0.08, 0.044);
  legR.hipPivot.position.set(0.085, 0, 0);
  hamsterPivot.add(legL.hipPivot, legR.hipPivot);

  const torso = new THREE.Group();
  hamsterPivot.add(torso);
  const chubbyBody = new THREE.Mesh(new THREE.SphereGeometry(0.21, 18, 14), goldenFur);
  chubbyBody.scale.set(1.08, 1.06, 1.05);
  chubbyBody.position.y = 0.16;
  const whiteBelly = new THREE.Mesh(new THREE.SphereGeometry(0.175, 14, 12), creamFur);
  whiteBelly.scale.set(0.95, 0.98, 0.65);
  whiteBelly.position.set(0, 0.15, 0.1);
  // Cozy knitted red scarf wrapped around neck + cute trailing scarf tail!
  const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.044, 10, 18), redScarf);
  scarfRing.rotation.x = Math.PI / 2;
  scarfRing.position.y = 0.31;
  const scarfTail = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.11, 6, 8), redScarf);
  scarfTail.position.set(0.11, 0.24, 0.15);
  scarfTail.rotation.z = -0.35;
  torso.add(chubbyBody, whiteBelly, scarfRing, scarfTail);

  const armL = makePlushBipedArm(goldenFur, pinkPaw, 0.11, 0.09, 0.04);
  armL.shoulderPivot.position.set(-0.17, 0.26, 0.04);
  const armR = makePlushBipedArm(goldenFur, pinkPaw, 0.11, 0.09, 0.04);
  armR.shoulderPivot.position.set(0.17, 0.26, 0.04);
  torso.add(armL.shoulderPivot, armR.shoulderPivot);

  const head = new THREE.Group();
  head.position.y = 0.42;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.175, 16, 14), goldenFur);
  skull.scale.set(1.16, 0.95, 1.0);
  const puffCheeks = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 12), creamFur);
  puffCheeks.scale.set(1.26, 0.72, 0.82);
  puffCheeks.position.set(0, -0.04, 0.06);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), pinkPaw);
  nose.position.set(0, -0.01, 0.175);
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), goldenFur);
    ear.scale.set(0.95, 1.0, 0.5);
    ear.position.set(s * 0.13, 0.13, -0.01);
    head.add(ear);
  });
  head.add(skull, puffCheeks, nose);
  addCuteFace(head, 0.072, 0.028, 0.145, 0.028);

  // Flight prop mounts cleanly on top/back exterior of the crystal ball!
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
// 14, 15, 16. ALASKAN MALAMUTE, SAMOYED ("微笑天使") & DOBERMAN (Quadruped Dogs!)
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
      : stdMat(0x1b1c22, 0.44, 0.12); // Sleek sculpted Doberman coat

  const secondaryMat = isSamoyed
    ? furMat(0xf8faff, 0.95)
    : isAlaskan
      ? furMat(0xfaf8f5, 0.94)
      : stdMat(0xb8662c, 0.52, 0.06); // Rich rust-tan Doberman markings

  const noseMat = stdMat(0x161418, 0.25);
  const collarMat = stdMat(isDoberman ? 0xd02430 : 0x288858, 0.45);
  const goldMat = stdMat(0xf5cf60, 0.2, 0.88);

  const pelvis = new THREE.Group();
  const baseHipY = isDoberman ? 0.52 : 0.44;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legUpper = isDoberman ? 0.26 : 0.21;
  const legLower = isDoberman ? 0.25 : 0.2;
  const legRad = isDoberman ? 0.044 : 0.062;
  const pawMat = isDoberman ? secondaryMat : secondaryMat;
  const legMat = isAlaskan ? secondaryMat : primaryMat;

  const legFL = makePlushQuadLeg(legMat, pawMat, legUpper, legLower, legRad, false);
  legFL.hipPivot.position.set(-0.125, 0.01, 0.24);
  const legFR = makePlushQuadLeg(legMat, pawMat, legUpper, legLower, legRad, false);
  legFR.hipPivot.position.set(0.125, 0.01, 0.24);
  const legBL = makePlushQuadLeg(legMat, pawMat, legUpper, legLower, legRad * 1.06, true);
  legBL.hipPivot.position.set(-0.125, 0.01, -0.24);
  const legBR = makePlushQuadLeg(legMat, pawMat, legUpper, legLower, legRad * 1.06, true);
  legBR.hipPivot.position.set(0.125, 0.01, -0.24);
  pelvis.add(legFL.hipPivot, legFR.hipPivot, legBL.hipPivot, legBR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);

  const body = new THREE.Mesh(new THREE.SphereGeometry(isDoberman ? 0.205 : 0.245, 18, 14), primaryMat);
  body.scale.set(isDoberman ? 0.88 : 1.04, isDoberman ? 0.92 : 0.98, 1.62);
  body.position.y = 0.07;
  body.castShadow = true;
  torso.add(body);

  // Fluffy cloud chest ruff for Samoyed & Alaskan; rust-tan chest blaze for Doberman
  const chest = new THREE.Mesh(new THREE.SphereGeometry(isDoberman ? 0.15 : 0.22, 16, 12), secondaryMat);
  chest.scale.set(isDoberman ? 0.9 : 1.15, isDoberman ? 1.05 : 1.02, 0.95);
  chest.position.set(0, 0.1, 0.27);
  torso.add(chest);

  if (isDoberman) {
    const neck = new THREE.Mesh(new THREE.CapsuleGeometry(0.092, 0.2, 8, 12), primaryMat);
    neck.position.set(0, 0.26, 0.31);
    neck.rotation.x = 0.24;
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.025, 8, 16), collarMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.22, 0.31);
    const tag = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), goldMat);
    tag.position.set(0, 0.17, 0.42);
    torso.add(neck, collar, tag);
  } else {
    const ruffRing = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.07, 10, 18), secondaryMat);
    ruffRing.rotation.x = Math.PI / 2;
    ruffRing.position.set(0, 0.2, 0.28);
    torso.add(ruffRing);
  }

  const head = new THREE.Group();
  head.position.set(0, isDoberman ? 0.41 : 0.32, isDoberman ? 0.38 : 0.36);
  torso.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(isDoberman ? 0.14 : 0.18, 16, 14), primaryMat);
  skull.scale.set(isDoberman ? 0.95 : 1.1, 0.95, 1.02);
  head.add(skull);

  if (isAlaskan) {
    // Classic white facial mask of Alaskan Malamute
    const mask = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 12), secondaryMat);
    mask.scale.set(1.06, 0.78, 0.72);
    mask.position.set(0, -0.04, 0.085);
    head.add(mask);
  }

  const snout = new THREE.Mesh(
    new THREE.CapsuleGeometry(isDoberman ? 0.062 : 0.072, isDoberman ? 0.13 : 0.07, 8, 10),
    secondaryMat
  );
  snout.rotation.x = Math.PI / 2;
  snout.position.set(0, -0.035, isDoberman ? 0.16 : 0.155);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), noseMat);
  nose.position.set(0, -0.015, isDoberman ? 0.25 : 0.22);
  head.add(snout, nose);

  if (isSamoyed) {
    // Signature happy upturned "Samoyed Smile"!
    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.01, 6, 12, Math.PI), noseMat);
    smile.rotation.z = Math.PI;
    smile.position.set(0, -0.052, 0.195);
    head.add(smile);
  }
  if (isDoberman) {
    // Iconic tan eyebrow pips
    [-0.055, 0.055].forEach((ex) => {
      const pip = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), secondaryMat);
      pip.position.set(ex, 0.072, 0.118);
      head.add(pip);
    });
  }

  addCuteFace(head, isDoberman ? 0.066 : 0.082, 0.032, isDoberman ? 0.115 : 0.145, 0.028, isDoberman ? null : 0xff9fa8);

  [-1, 1].forEach((s) => {
    const earH = isDoberman ? 0.17 : 0.12;
    const ear = new THREE.Mesh(new THREE.ConeGeometry(isDoberman ? 0.044 : 0.06, earH, 8), primaryMat);
    ear.position.set(s * (isDoberman ? 0.085 : 0.115), isDoberman ? 0.17 : 0.155, -0.01);
    ear.rotation.z = -s * (isDoberman ? 0.1 : 0.22);
    head.add(ear);
  });

  // Tail: Big plush curled cloud tail for Samoyed/Alaskan; sleek short docked tail for Doberman
  const tail = new THREE.Group();
  tail.position.set(0, 0.15, -0.34);
  if (isDoberman) {
    const dTail = new THREE.Mesh(new THREE.CapsuleGeometry(0.028, 0.09, 6, 8), primaryMat);
    dTail.rotation.x = -0.65;
    dTail.position.set(0, 0.05, -0.05);
    tail.add(dTail);
  } else {
    const tMat = isSamoyed ? primaryMat : secondaryMat;
    [
      [0, 0.06, -0.06, 0.11],
      [0, 0.19, -0.1, 0.135],
      [0, 0.27, 0.02, 0.125]
    ].forEach(([x, y, z, r]) => {
      const p = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), tMat);
      p.position.set(x, y, z);
      tail.add(p);
    });
  }
  torso.add(tail);

  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.28, -0.02);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);

  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}

export function createPlayableAvatar(avatarId) {
  switch (avatarId) {
    case 'gingerbread': return buildGingerbread();
    case 'reindeer': return buildReindeer();
    case 'fox': return buildFox();
    case 'ferret': return buildFerret();
    case 'penguin': return buildPenguin();
    case 'cat': return buildCat();
    case 'bear': return buildBearVariant(false);
    case 'polarBear': return buildBearVariant(true);
    case 'parrot': return buildParrot();
    case 'unicorn': return buildUnicorn();
    case 'squirrel': return buildSquirrel();
    case 'hamster': return buildHamsterInBall();
    case 'alaskan': return buildDogBreed('alaskan');
    case 'samoyed': return buildDogBreed('samoyed');
    case 'doberman': return buildDogBreed('doberman');
    case 'santa':
    default:
      return buildSanta();
  }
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

  // Animate attached back-mounted flight prop (wings flap, jetpack flames ignite!)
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
    // Physically roll the crystal exercise ball forward proportional to traveled distance!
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

    // Species-specific interaction override: right arm reaches out to pull door handle / wave!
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

  // QUADRUPED ANATOMICAL LOCOMOTION + MAGIC SKY GALLOP (Reindeer, Unicorn, Fox, Ferret, Cat, Dogs)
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
    // Graceful sky-galloping hooves (Santa's flying reindeer / unicorn!)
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

  // Quadruped paw-tap interaction override!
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
