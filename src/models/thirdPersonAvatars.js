import * as THREE from 'three';

/**
 * Playable Third-Person Avatar Catalog (Christmas & Animal categories)
 */
export const AVATAR_CATALOG = [
  // Christmas Category
  { id: 'santa', category: 'christmas', name: '圣诞老人', icon: '🎅', rig: 'biped', desc: '红绒大衣、金扣腰带与绒球圣诞帽' },
  { id: 'gingerbread', category: 'christmas', name: '姜饼人', icon: '🍪', rig: 'biped', desc: '焦糖饼干与白色波浪糖霜蝴蝶结' },
  { id: 'reindeer', category: 'christmas', name: '驯鹿', icon: '🦌', rig: 'quadruped', desc: '发光红鼻子、鹿角与金色铃铛围巾' },
  // Animal Category
  { id: 'fox', category: 'animal', name: '小狐狸', icon: '🦊', rig: 'quadruped', desc: '火红绒毛与蓬松白尖大尾巴' },
  { id: 'ferret', category: 'animal', name: '雪貂', icon: '🦡', rig: 'quadruped', desc: '雪白灵动修长身姿与黑尖小尾' },
  { id: 'penguin', category: 'animal', name: '小企鹅', icon: '🐧', rig: 'biped', desc: '燕尾服绒毛、红围巾与摇摆小脚蹼' },
  { id: 'cat', category: 'animal', name: '小猫', icon: '🐱', rig: 'quadruped', desc: '奶橘虎斑、红铃铛项圈与翘尾' },
  { id: 'bear', category: 'animal', name: '小熊', icon: '🐻', rig: 'biped', desc: '毛绒蜂蜜小熊与暖冬针织围巾' }
];

function stdMat(color, roughness = 0.62, metalness = 0.05, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}

function addEyes(parent, xOff, y, z, radius = 0.032) {
  const eyeMat = stdMat(0x16161d, 0.15, 0.2);
  const specMat = stdMat(0xffffff, 0.1, 0, { emissive: 0xffffff, emissiveIntensity: 0.5 });
  [-xOff, xOff].forEach((x) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(radius, 10, 8), eyeMat);
    eye.position.set(x, y, z);
    const gl = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.34, 6, 6), specMat);
    gl.position.set(x + radius * 0.25, y + radius * 0.25, z + radius * 0.85);
    parent.add(eye, gl);
  });
}

function makeBipedLeg(thighMat, shinMat, bootMat, thighLen = 0.28, shinLen = 0.26, radius = 0.072) {
  const hipPivot = new THREE.Group();
  const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(radius, thighLen * 0.55, 6, 10), thighMat);
  thigh.position.y = -thighLen * 0.5;
  thigh.castShadow = true;
  hipPivot.add(thigh);

  const kneePivot = new THREE.Group();
  kneePivot.position.y = -thighLen;
  hipPivot.add(kneePivot);

  const shin = new THREE.Mesh(new THREE.CapsuleGeometry(radius * 0.88, shinLen * 0.5, 6, 10), shinMat);
  shin.position.y = -shinLen * 0.45;
  shin.castShadow = true;
  kneePivot.add(shin);

  const boot = new THREE.Mesh(new THREE.BoxGeometry(radius * 2.0, radius * 1.15, radius * 2.9), bootMat);
  boot.position.set(0, -shinLen + radius * 0.35, radius * 0.52);
  boot.castShadow = true;
  kneePivot.add(boot);

  return { hipPivot, kneePivot };
}

function makeBipedArm(sleeveMat, gloveMat, upperLen = 0.22, foreLen = 0.2, radius = 0.058) {
  const shoulderPivot = new THREE.Group();
  const upper = new THREE.Mesh(new THREE.CapsuleGeometry(radius, upperLen * 0.5, 6, 10), sleeveMat);
  upper.position.y = -upperLen * 0.5;
  upper.castShadow = true;
  shoulderPivot.add(upper);

  const elbowPivot = new THREE.Group();
  elbowPivot.position.y = -upperLen;
  shoulderPivot.add(elbowPivot);

  const fore = new THREE.Mesh(new THREE.CapsuleGeometry(radius * 0.85, foreLen * 0.45, 6, 10), sleeveMat);
  fore.position.y = -foreLen * 0.45;
  elbowPivot.add(fore);

  const hand = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.08, 10, 8), gloveMat);
  hand.position.y = -foreLen;
  elbowPivot.add(hand);

  return { shoulderPivot, elbowPivot };
}

function makeQuadrupedLeg(furMat, pawMat, upperLen = 0.24, lowerLen = 0.22, radius = 0.052) {
  const hipPivot = new THREE.Group();
  const upper = new THREE.Mesh(new THREE.CapsuleGeometry(radius, upperLen * 0.5, 6, 8), furMat);
  upper.position.y = -upperLen * 0.5;
  upper.castShadow = true;
  hipPivot.add(upper);

  const kneePivot = new THREE.Group();
  kneePivot.position.y = -upperLen;
  hipPivot.add(kneePivot);

  const lower = new THREE.Mesh(new THREE.CapsuleGeometry(radius * 0.82, lowerLen * 0.48, 6, 8), furMat);
  lower.position.y = -lowerLen * 0.45;
  kneePivot.add(lower);

  const paw = new THREE.Mesh(new THREE.SphereGeometry(radius * 1.06, 8, 8), pawMat);
  paw.scale.set(1.0, 0.72, 1.3);
  paw.position.set(0, -lowerLen, radius * 0.25);
  kneePivot.add(paw);

  return { hipPivot, kneePivot };
}

// =========================================================================
// 1. SANTA CLAUS (Biped)
// =========================================================================
function buildSanta() {
  const root = new THREE.Group();
  const redMat = stdMat(0xc9202b, 0.55);
  const whiteFur = stdMat(0xfdf8ef, 0.88);
  const skinMat = stdMat(0xffd2b3, 0.62);
  const beltMat = stdMat(0x231b18, 0.4, 0.2);
  const goldMat = stdMat(0xf2c64b, 0.24, 0.84);
  const bootMat = stdMat(0x1f1918, 0.45, 0.15);

  const pelvis = new THREE.Group();
  const baseHipY = 0.56;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makeBipedLeg(redMat, redMat, bootMat, 0.28, 0.26, 0.072);
  legL.hipPivot.position.set(-0.12, 0, 0);
  const legR = makeBipedLeg(redMat, redMat, bootMat, 0.28, 0.26, 0.072);
  legR.hipPivot.position.set(0.12, 0, 0);
  pelvis.add(legL.hipPivot, legR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);

  const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.28, 0.52, 16), redMat);
  coat.position.y = 0.27;
  coat.castShadow = true;
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.045, 10, 20), whiteFur);
  hem.rotation.x = Math.PI / 2;
  hem.position.y = 0.04;
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.255, 0.075, 16), beltMat);
  belt.position.y = 0.2;
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.095, 0.04), goldMat);
  buckle.position.set(0, 0.2, 0.24);
  torso.add(coat, hem, belt, buckle);

  const armL = makeBipedArm(redMat, whiteFur, 0.21, 0.19, 0.056);
  armL.shoulderPivot.position.set(-0.24, 0.46, 0);
  const armR = makeBipedArm(redMat, whiteFur, 0.21, 0.19, 0.056);
  armR.shoulderPivot.position.set(0.24, 0.46, 0);
  torso.add(armL.shoulderPivot, armR.shoulderPivot);

  const head = new THREE.Group();
  head.position.y = 0.62;
  torso.add(head);

  const face = new THREE.Mesh(new THREE.SphereGeometry(0.175, 16, 14), skinMat);
  face.castShadow = true;
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), stdMat(0xf08c84, 0.55));
  nose.position.set(0, -0.01, 0.17);
  const beard = new THREE.Mesh(new THREE.SphereGeometry(0.155, 14, 12), whiteFur);
  beard.scale.set(1.05, 0.92, 0.72);
  beard.position.set(0, -0.1, 0.085);
  const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.045, 10, 18), whiteFur);
  hatBrim.rotation.x = Math.PI / 2;
  hatBrim.position.y = 0.11;
  const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.165, 0.34, 14), redMat);
  hatCone.position.set(0, 0.26, -0.03);
  hatCone.rotation.x = -0.22;
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), whiteFur);
  pom.position.set(0, 0.41, -0.11);
  head.add(face, nose, beard, hatBrim, hatCone, pom);
  addEyes(head, 0.062, 0.03, 0.148, 0.026);

  return { root, rig: 'biped', baseHipY, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}

// =========================================================================
// 2. GINGERBREAD MAN (Biped)
// =========================================================================
function buildGingerbread() {
  const root = new THREE.Group();
  const cookieMat = stdMat(0xb66e36, 0.76);
  const icingMat = stdMat(0xfffaf0, 0.32);
  const bowMat = stdMat(0xd62e39, 0.42);
  const gumMat = stdMat(0x2d9c5a, 0.3);

  const pelvis = new THREE.Group();
  const baseHipY = 0.52;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makeBipedLeg(cookieMat, cookieMat, cookieMat, 0.25, 0.24, 0.068);
  legL.hipPivot.position.set(-0.115, 0, 0);
  const legR = makeBipedLeg(cookieMat, cookieMat, cookieMat, 0.25, 0.24, 0.068);
  legR.hipPivot.position.set(0.115, 0, 0);
  pelvis.add(legL.hipPivot, legR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.24, 8, 16), cookieMat);
  body.scale.set(1.12, 1.0, 0.56);
  body.position.y = 0.25;
  body.castShadow = true;
  torso.add(body);

  // Gumdrop buttons & crimson bow tie
  [0.18, 0.3].forEach((by, i) => {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), i === 0 ? gumMat : bowMat);
    btn.position.set(0, by, 0.115);
    torso.add(btn);
  });
  [-0.055, 0.055].forEach((bx) => {
    const wing = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.09, 8), bowMat);
    wing.rotation.z = bx < 0 ? -Math.PI / 2 : Math.PI / 2;
    wing.position.set(bx, 0.42, 0.11);
    torso.add(wing);
  });

  const armL = makeBipedArm(cookieMat, icingMat, 0.2, 0.18, 0.054);
  armL.shoulderPivot.position.set(-0.23, 0.41, 0);
  const armR = makeBipedArm(cookieMat, icingMat, 0.2, 0.18, 0.054);
  armR.shoulderPivot.position.set(0.23, 0.41, 0);
  torso.add(armL.shoulderPivot, armR.shoulderPivot);

  const head = new THREE.Group();
  head.position.y = 0.62;
  torso.add(head);

  const headDisk = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 14), cookieMat);
  headDisk.scale.set(1.06, 1.0, 0.55);
  headDisk.castShadow = true;
  const blushMat = stdMat(0xf5848c, 0.5);
  [-0.095, 0.095].forEach((cx) => {
    const ch = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), blushMat);
    ch.position.set(cx, -0.02, 0.105);
    head.add(ch);
  });
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.013, 8, 14, Math.PI), icingMat);
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.025, 0.108);
  head.add(headDisk, smile);
  addEyes(head, 0.068, 0.04, 0.105, 0.026);

  return { root, rig: 'biped', baseHipY, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}

// =========================================================================
// 3. CHRISTMAS REINDEER (Quadruped)
// =========================================================================
function buildReindeer() {
  const root = new THREE.Group();
  const furMat = stdMat(0x8e5630, 0.78);
  const bellyMat = stdMat(0xe5cdb0, 0.82);
  const hoofMat = stdMat(0x2b1d15, 0.45);
  const antlerMat = stdMat(0x523420, 0.72);
  const scarfMat = stdMat(0xc92530, 0.65);
  const bellMat = stdMat(0xffd24c, 0.22, 0.88);
  const redNoseMat = stdMat(0xff2c38, 0.25, 0.1, { emissive: 0xff2228, emissiveIntensity: 1.1 });

  const pelvis = new THREE.Group();
  const baseHipY = 0.54;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legFL = makeQuadrupedLeg(furMat, hoofMat, 0.27, 0.25, 0.048);
  legFL.hipPivot.position.set(-0.13, -0.02, 0.26);
  const legFR = makeQuadrupedLeg(furMat, hoofMat, 0.27, 0.25, 0.048);
  legFR.hipPivot.position.set(0.13, -0.02, 0.26);
  const legBL = makeQuadrupedLeg(furMat, hoofMat, 0.27, 0.25, 0.052);
  legBL.hipPivot.position.set(-0.13, -0.02, -0.26);
  const legBR = makeQuadrupedLeg(furMat, hoofMat, 0.27, 0.25, 0.052);
  legBR.hipPivot.position.set(0.13, -0.02, -0.26);
  pelvis.add(legFL.hipPivot, legFR.hipPivot, legBL.hipPivot, legBR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.42, 8, 14), furMat);
  body.rotation.x = Math.PI / 2;
  body.position.y = 0.06;
  body.castShadow = true;
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), bellyMat);
  chest.position.set(0, 0.06, 0.28);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.13, 0.3, 12), furMat);
  neck.position.set(0, 0.24, 0.32);
  neck.rotation.x = 0.28;
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.042, 8, 16), scarfMat);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.set(0, 0.2, 0.32);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.044, 10, 8), bellMat);
  bell.position.set(0, 0.14, 0.44);
  torso.add(body, chest, neck, scarf, bell);

  const head = new THREE.Group();
  head.position.set(0, 0.4, 0.38);
  torso.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 12), furMat);
  const snout = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.1, 6, 10), bellyMat);
  snout.rotation.x = Math.PI / 2;
  snout.position.set(0, -0.03, 0.14);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.046, 10, 8), redNoseMat);
  nose.position.set(0, -0.015, 0.24);
  head.add(skull, snout, nose);
  addEyes(head, 0.078, 0.03, 0.1, 0.024);

  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.11, 8), furMat);
    ear.position.set(side * 0.11, 0.07, -0.02);
    ear.rotation.z = -side * 0.65;
    const ant = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.02, 0.28, 6), antlerMat);
    ant.position.set(side * 0.08, 0.2, -0.01);
    ant.rotation.z = -side * 0.38;
    const tine = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.014, 0.13, 6), antlerMat);
    tine.position.set(side * 0.13, 0.25, 0.04);
    tine.rotation.z = -side * 0.85;
    head.add(ear, ant, tine);
  });

  const tail = new THREE.Group();
  tail.position.set(0, 0.12, -0.34);
  const tailTuft = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.14, 8), bellyMat);
  tailTuft.rotation.x = -0.8;
  tailTuft.position.set(0, 0.04, -0.04);
  tail.add(tailTuft);
  torso.add(tail);

  return { root, rig: 'quadruped', baseHipY, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}

// =========================================================================
// 4. LITTLE FOX (Quadruped)
// =========================================================================
function buildFox() {
  const root = new THREE.Group();
  const orangeMat = stdMat(0xd95f24, 0.78);
  const creamMat = stdMat(0xfdf5e8, 0.84);
  const pawMat = stdMat(0x281e1c, 0.65);

  const pelvis = new THREE.Group();
  const baseHipY = 0.42;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legFL = makeQuadrupedLeg(orangeMat, pawMat, 0.2, 0.2, 0.042);
  legFL.hipPivot.position.set(-0.11, -0.01, 0.22);
  const legFR = makeQuadrupedLeg(orangeMat, pawMat, 0.2, 0.2, 0.042);
  legFR.hipPivot.position.set(0.11, -0.01, 0.22);
  const legBL = makeQuadrupedLeg(orangeMat, pawMat, 0.2, 0.2, 0.046);
  legBL.hipPivot.position.set(-0.11, -0.01, -0.22);
  const legBR = makeQuadrupedLeg(orangeMat, pawMat, 0.2, 0.2, 0.046);
  legBR.hipPivot.position.set(0.11, -0.01, -0.22);
  pelvis.add(legFL.hipPivot, legFR.hipPivot, legBL.hipPivot, legBR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.155, 0.36, 8, 14), orangeMat);
  body.rotation.x = Math.PI / 2;
  body.position.y = 0.05;
  body.castShadow = true;
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.145, 12, 10), creamMat);
  chest.position.set(0, 0.06, 0.23);
  torso.add(body, chest);

  const head = new THREE.Group();
  head.position.set(0, 0.23, 0.32);
  torso.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), orangeMat);
  skull.scale.set(1.08, 0.94, 1.0);
  const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), creamMat);
  cheek.scale.set(1.15, 0.72, 0.85);
  cheek.position.set(0, -0.04, 0.05);
  const muzzle = new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.16, 10), orangeMat);
  muzzle.rotation.x = Math.PI / 2;
  muzzle.position.set(0, -0.025, 0.16);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), pawMat);
  nose.position.set(0, -0.02, 0.24);
  head.add(skull, cheek, muzzle, nose);
  addEyes(head, 0.068, 0.025, 0.115, 0.024);

  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.14, 8), orangeMat);
    ear.position.set(side * 0.088, 0.14, -0.01);
    ear.rotation.z = -side * 0.22;
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.075, 8), pawMat);
    tip.position.set(side * 0.1, 0.19, -0.01);
    tip.rotation.z = -side * 0.22;
    head.add(ear, tip);
  });

  // Big fluffy white-tipped fox tail
  const tail = new THREE.Group();
  tail.position.set(0, 0.08, -0.3);
  const tailMain = new THREE.Mesh(new THREE.CapsuleGeometry(0.095, 0.28, 8, 12), orangeMat);
  tailMain.rotation.x = Math.PI / 2 + 0.35;
  tailMain.position.set(0, 0.08, -0.18);
  const tailTip = new THREE.Mesh(new THREE.ConeGeometry(0.092, 0.18, 10), creamMat);
  tailTip.rotation.x = -Math.PI / 2 + 0.35;
  tailTip.position.set(0, 0.16, -0.38);
  tail.add(tailMain, tailTip);
  torso.add(tail);

  return { root, rig: 'quadruped', baseHipY, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}

// =========================================================================
// 5. SNOW FERRET / ERMINE (Quadruped — lithe long snowy body!)
// =========================================================================
function buildFerret() {
  const root = new THREE.Group();
  const snowFur = stdMat(0xf8f6f2, 0.82);
  const creamFur = stdMat(0xefe6d8, 0.85);
  const darkTip = stdMat(0x232024, 0.55);
  const pinkNose = stdMat(0xf296a0, 0.45);

  const pelvis = new THREE.Group();
  const baseHipY = 0.3;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legFL = makeQuadrupedLeg(snowFur, creamFur, 0.14, 0.14, 0.038);
  legFL.hipPivot.position.set(-0.085, 0, 0.24);
  const legFR = makeQuadrupedLeg(snowFur, creamFur, 0.14, 0.14, 0.038);
  legFR.hipPivot.position.set(0.085, 0, 0.24);
  const legBL = makeQuadrupedLeg(snowFur, creamFur, 0.14, 0.14, 0.042);
  legBL.hipPivot.position.set(-0.085, 0, -0.24);
  const legBR = makeQuadrupedLeg(snowFur, creamFur, 0.14, 0.14, 0.042);
  legBR.hipPivot.position.set(0.085, 0, -0.24);
  pelvis.add(legFL.hipPivot, legFR.hipPivot, legBL.hipPivot, legBR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.115, 0.48, 8, 14), snowFur);
  body.rotation.x = Math.PI / 2;
  body.position.y = 0.04;
  body.castShadow = true;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.095, 0.18, 12), snowFur);
  neck.position.set(0, 0.14, 0.3);
  neck.rotation.x = 0.45;
  torso.add(body, neck);

  const head = new THREE.Group();
  head.position.set(0, 0.22, 0.37);
  torso.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.105, 14, 12), snowFur);
  skull.scale.set(1.0, 0.88, 1.18);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), pinkNose);
  nose.position.set(0, -0.01, 0.13);
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), snowFur);
    ear.scale.set(0.85, 1.0, 0.5);
    ear.position.set(side * 0.078, 0.078, -0.01);
    head.add(ear);
  });
  head.add(skull, nose);
  addEyes(head, 0.052, 0.02, 0.096, 0.02);

  const tail = new THREE.Group();
  tail.position.set(0, 0.05, -0.34);
  const tBase = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.24, 6, 10), snowFur);
  tBase.rotation.x = Math.PI / 2 + 0.22;
  tBase.position.set(0, 0.04, -0.14);
  const tEnd = new THREE.Mesh(new THREE.CapsuleGeometry(0.044, 0.1, 6, 10), darkTip);
  tEnd.rotation.x = Math.PI / 2 + 0.22;
  tEnd.position.set(0, 0.075, -0.3);
  tail.add(tBase, tEnd);
  torso.add(tail);

  return { root, rig: 'quadruped', baseHipY, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}

// =========================================================================
// 6. BABY PENGUIN (Biped)
// =========================================================================
function buildPenguin() {
  const root = new THREE.Group();
  const darkMat = stdMat(0x212938, 0.62);
  const bellyMat = stdMat(0xfcfaf5, 0.78);
  const orangeMat = stdMat(0xf48c25, 0.45);
  const scarfMat = stdMat(0xd42c38, 0.68);

  const pelvis = new THREE.Group();
  const baseHipY = 0.24;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makeBipedLeg(darkMat, orangeMat, orangeMat, 0.11, 0.11, 0.048);
  legL.hipPivot.position.set(-0.1, 0, 0);
  const legR = makeBipedLeg(darkMat, orangeMat, orangeMat, 0.11, 0.11, 0.048);
  legR.hipPivot.position.set(0.1, 0, 0);
  pelvis.add(legL.hipPivot, legR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 14), darkMat);
  body.scale.set(1.0, 1.28, 0.92);
  body.position.y = 0.28;
  body.castShadow = true;
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.205, 14, 12), bellyMat);
  belly.scale.set(0.92, 1.18, 0.62);
  belly.position.set(0, 0.27, 0.1);
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.04, 8, 16), scarfMat);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 0.5;
  torso.add(body, belly, scarf);

  const armL = makeBipedArm(darkMat, darkMat, 0.18, 0.14, 0.042);
  armL.shoulderPivot.position.set(-0.24, 0.44, 0);
  const armR = makeBipedArm(darkMat, darkMat, 0.18, 0.14, 0.042);
  armR.shoulderPivot.position.set(0.24, 0.44, 0);
  torso.add(armL.shoulderPivot, armR.shoulderPivot);

  const head = new THREE.Group();
  head.position.y = 0.62;
  torso.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.165, 14, 12), darkMat);
  const facePatch = new THREE.Mesh(new THREE.SphereGeometry(0.135, 12, 10), bellyMat);
  facePatch.scale.set(0.95, 0.85, 0.55);
  facePatch.position.set(0, -0.02, 0.085);
  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.12, 8), orangeMat);
  beak.rotation.x = Math.PI / 2;
  beak.position.set(0, -0.02, 0.19);
  head.add(skull, facePatch, beak);
  addEyes(head, 0.062, 0.03, 0.135, 0.024);

  return { root, rig: 'biped', baseHipY, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}

// =========================================================================
// 7. WINTER KITTEN (Quadruped)
// =========================================================================
function buildCat() {
  const root = new THREE.Group();
  const furMat = stdMat(0xf0be7e, 0.78);
  const creamMat = stdMat(0xfff5e4, 0.82);
  const collarMat = stdMat(0xd62839, 0.5);
  const bellMat = stdMat(0xffd452, 0.2, 0.88);
  const pinkMat = stdMat(0xf296a0, 0.5);

  const pelvis = new THREE.Group();
  const baseHipY = 0.36;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legFL = makeQuadrupedLeg(furMat, creamMat, 0.17, 0.17, 0.038);
  legFL.hipPivot.position.set(-0.095, 0, 0.19);
  const legFR = makeQuadrupedLeg(furMat, creamMat, 0.17, 0.17, 0.038);
  legFR.hipPivot.position.set(0.095, 0, 0.19);
  const legBL = makeQuadrupedLeg(furMat, creamMat, 0.17, 0.17, 0.042);
  legBL.hipPivot.position.set(-0.095, 0, -0.19);
  const legBR = makeQuadrupedLeg(furMat, creamMat, 0.17, 0.17, 0.042);
  legBR.hipPivot.position.set(0.095, 0, -0.19);
  pelvis.add(legFL.hipPivot, legFR.hipPivot, legBL.hipPivot, legBR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.3, 8, 14), furMat);
  body.rotation.x = Math.PI / 2;
  body.position.y = 0.05;
  body.castShadow = true;
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 8, 16), collarMat);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.13, 0.22);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), bellMat);
  bell.position.set(0, 0.09, 0.32);
  torso.add(body, collar, bell);

  const head = new THREE.Group();
  head.position.set(0, 0.22, 0.28);
  torso.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.135, 14, 12), furMat);
  skull.scale.set(1.06, 0.94, 0.96);
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), creamMat);
  muzzle.scale.set(1.3, 0.85, 0.8);
  muzzle.position.set(0, -0.035, 0.11);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 8), pinkMat);
  nose.position.set(0, -0.018, 0.148);
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.11, 6), furMat);
    ear.position.set(side * 0.085, 0.12, 0);
    ear.rotation.z = -side * 0.25;
    head.add(ear);
  });
  head.add(skull, muzzle, nose);
  addEyes(head, 0.058, 0.024, 0.115, 0.026);

  // Expressive upright curved cat tail
  const tail = new THREE.Group();
  tail.position.set(0, 0.09, -0.25);
  const tailCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0.14, -0.09),
    new THREE.Vector3(0, 0.32, -0.06),
    new THREE.Vector3(0, 0.39, 0.03)
  ]);
  const tailMesh = new THREE.Mesh(new THREE.TubeGeometry(tailCurve, 14, 0.032, 8, false), furMat);
  tail.add(tailMesh);
  torso.add(tail);

  return { root, rig: 'quadruped', baseHipY, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}

// =========================================================================
// 8. COZY TEDDY BEAR (Biped)
// =========================================================================
function buildBear() {
  const root = new THREE.Group();
  const furMat = stdMat(0x9a6238, 0.86);
  const snoutMat = stdMat(0xe5c199, 0.84);
  const noseMat = stdMat(0x2a1c15, 0.4);
  const scarfMat = stdMat(0x287c52, 0.72);

  const pelvis = new THREE.Group();
  const baseHipY = 0.48;
  pelvis.position.y = baseHipY;
  root.add(pelvis);

  const legL = makeBipedLeg(furMat, furMat, furMat, 0.23, 0.22, 0.082);
  legL.hipPivot.position.set(-0.135, 0, 0);
  const legR = makeBipedLeg(furMat, furMat, furMat, 0.23, 0.22, 0.082);
  legR.hipPivot.position.set(0.135, 0, 0);
  pelvis.add(legL.hipPivot, legR.hipPivot);

  const torso = new THREE.Group();
  pelvis.add(torso);

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 14), furMat);
  body.scale.set(1.04, 1.15, 0.94);
  body.position.y = 0.27;
  body.castShadow = true;
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 12), snoutMat);
  belly.scale.set(0.95, 1.05, 0.55);
  belly.position.set(0, 0.25, 0.14);
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.044, 8, 16), scarfMat);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 0.51;
  torso.add(body, belly, scarf);

  const armL = makeBipedArm(furMat, furMat, 0.21, 0.19, 0.068);
  armL.shoulderPivot.position.set(-0.27, 0.45, 0);
  const armR = makeBipedArm(furMat, furMat, 0.21, 0.19, 0.068);
  armR.shoulderPivot.position.set(0.27, 0.45, 0);
  torso.add(armL.shoulderPivot, armR.shoulderPivot);

  const head = new THREE.Group();
  head.position.y = 0.67;
  torso.add(head);

  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.195, 16, 14), furMat);
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), snoutMat);
  snout.scale.set(1.12, 0.88, 0.9);
  snout.position.set(0, -0.035, 0.155);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.034, 8, 8), noseMat);
  nose.position.set(0, -0.005, 0.22);
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), furMat);
    ear.position.set(side * 0.15, 0.15, 0);
    head.add(ear);
  });
  head.add(skull, snout, nose);
  addEyes(head, 0.072, 0.04, 0.165, 0.026);

  return { root, rig: 'biped', baseHipY, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}

export function createPlayableAvatar(avatarId) {
  switch (avatarId) {
    case 'gingerbread': return buildGingerbread();
    case 'reindeer': return buildReindeer();
    case 'fox': return buildFox();
    case 'ferret': return buildFerret();
    case 'penguin': return buildPenguin();
    case 'cat': return buildCat();
    case 'bear': return buildBear();
    case 'santa':
    default:
      return buildSanta();
  }
}

/**
 * Ergonomic & Anatomical Skeletal Locomotion Animator:
 * - Biped: natural hip/knee flexion with swing-phase knee bend, counter-phase shoulder/elbow swing,
 *   pelvic vertical oscillation (2x stride frequency), torso counter-twist, crouch knee bend, jump tuck.
 * - Quadruped: anatomical diagonal gait (FL+BR vs FR+BL) for walk, bounding gallop with spine flexion
 *   for run, crouched stalking posture, and springy airborne jump tuck + expressive tail balance.
 */
export function animateAvatarPose(avatar, state, dt, elapsed) {
  const { rig, baseHipY, joints } = avatar;
  const speedNorm = THREE.MathUtils.clamp(state.speedNorm, 0, 1);
  const isRunning = state.isRunning && !state.isCrouching && speedNorm > 0.15;
  const isCrouching = state.isCrouching;
  const inAir = !state.onGround;

  // Advance gait phase smoothly proportional to actual horizontal movement speed
  const cadence = isRunning ? 13.5 : isCrouching ? 6.2 : 8.6;
  state.gaitPhase = (state.gaitPhase || 0) + dt * cadence * Math.max(0, speedNorm);
  const ph = state.gaitPhase;

  const damp = Math.min(1, dt * 14);

  if (rig === 'biped') {
    const { pelvis, torso, head, legL, legR, armL, armR } = joints;

    // Target hip height: crouch lowers pelvis ergonomically; walking adds subtle 2x vertical bob
    const crouchDrop = isCrouching ? baseHipY * 0.3 : 0;
    const strideBob = !inAir && speedNorm > 0.05
      ? Math.abs(Math.sin(ph)) * (isRunning ? 0.055 : 0.028) * speedNorm
      : Math.sin(elapsed * 2.2) * 0.01;
    const landCompress = state.landSquash * 0.09;
    const targetPelvisY = baseHipY - crouchDrop + strideBob - landCompress;
    pelvis.position.y += (targetPelvisY - pelvis.position.y) * damp;

    // Forward lean (athletic run lean, crouch lean, upright idle)
    const targetTorsoX = inAir
      ? 0.16
      : isCrouching
        ? 0.34
        : isRunning
          ? 0.24 * speedNorm
          : 0.07 * speedNorm;
    const targetTorsoY = !inAir && speedNorm > 0.05
      ? Math.sin(ph) * (isRunning ? 0.14 : 0.07) * speedNorm
      : 0;
    torso.rotation.x += (targetTorsoX - torso.rotation.x) * damp;
    torso.rotation.y += (targetTorsoY - torso.rotation.y) * damp;
    head.rotation.x += (-targetTorsoX * 0.65 - head.rotation.x) * damp;

    // Anatomical hip & knee angles (NOTE: forward swing = negative X rotation around +Z forward!)
    const swingAmp = isRunning ? 0.88 : isCrouching ? 0.36 : 0.52;
    const sL = Math.sin(ph);
    const sR = Math.sin(ph + Math.PI);

    let hipLX, kneeLX, hipRX, kneeRX;
    let armLX, elbowLX, armRX, elbowRX;

    if (inAir) {
      const rising = state.velY > 0;
      hipLX = rising ? -0.58 : -0.24;
      kneeLX = rising ? 0.88 : 0.42;
      hipRX = rising ? -0.22 : -0.45;
      kneeRX = rising ? 0.46 : 0.68;
      armLX = -0.65;
      elbowLX = -0.55;
      armRX = -0.65;
      elbowRX = -0.55;
    } else if (speedNorm > 0.04) {
      const crouchHipBias = isCrouching ? -0.56 : 0;
      const crouchKneeBias = isCrouching ? 0.92 : 0;
      hipLX = crouchHipBias - sL * swingAmp * speedNorm;
      hipRX = crouchHipBias - sR * swingAmp * speedNorm;
      // Knee bends primarily during swing-through recovery (when leg swings forward/back through mid-phase)
      const kneeFlexL = Math.max(0, Math.cos(ph - 0.4)) * (isRunning ? 1.15 : 0.58) * speedNorm;
      const kneeFlexR = Math.max(0, Math.cos(ph + Math.PI - 0.4)) * (isRunning ? 1.15 : 0.58) * speedNorm;
      kneeLX = crouchKneeBias + kneeFlexL;
      kneeRX = crouchKneeBias + kneeFlexR;

      // Counter-phase arm swing with natural elbow flexion
      const armAmp = isRunning ? 0.95 : 0.48;
      armLX = sL * armAmp * speedNorm;
      armRX = sR * armAmp * speedNorm;
      elbowLX = -(isRunning ? 1.05 : 0.28 + Math.max(0, -sL) * 0.25) * speedNorm;
      elbowRX = -(isRunning ? 1.05 : 0.28 + Math.max(0, -sR) * 0.25) * speedNorm;
    } else {
      // Idle or Crouched Idle
      hipLX = isCrouching ? -0.58 : 0;
      hipRX = isCrouching ? -0.58 : 0;
      kneeLX = isCrouching ? 1.05 : state.landSquash * 0.45;
      kneeRX = isCrouching ? 1.05 : state.landSquash * 0.45;
      armLX = Math.sin(elapsed * 1.8) * 0.04;
      armRX = -Math.sin(elapsed * 1.8) * 0.04;
      elbowLX = isCrouching ? -0.35 : -0.1;
      elbowRX = isCrouching ? -0.35 : -0.1;
    }

    legL.hipPivot.rotation.x += (hipLX - legL.hipPivot.rotation.x) * damp;
    legL.kneePivot.rotation.x += (kneeLX - legL.kneePivot.rotation.x) * damp;
    legR.hipPivot.rotation.x += (hipRX - legR.hipPivot.rotation.x) * damp;
    legR.kneePivot.rotation.x += (kneeRX - legR.kneePivot.rotation.x) * damp;

    armL.shoulderPivot.rotation.x += (armLX - armL.shoulderPivot.rotation.x) * damp;
    armL.elbowPivot.rotation.x += (elbowLX - armL.elbowPivot.rotation.x) * damp;
    armR.shoulderPivot.rotation.x += (armRX - armR.shoulderPivot.rotation.x) * damp;
    armR.elbowPivot.rotation.x += (elbowRX - armR.elbowPivot.rotation.x) * damp;
  } else {
    // QUADRUPED ANATOMICAL LOCOMOTION (Reindeer, Fox, Ferret, Cat)
    const { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } = joints;
    const crouchDrop = isCrouching ? baseHipY * 0.34 : 0;
    const gallopBob = !inAir && speedNorm > 0.05
      ? Math.sin(ph * (isRunning ? 1 : 2)) * (isRunning ? 0.05 : 0.022) * speedNorm
      : Math.sin(elapsed * 2.4) * 0.008;
    const targetPelvisY = baseHipY - crouchDrop + gallopBob - state.landSquash * 0.07;
    pelvis.position.y += (targetPelvisY - pelvis.position.y) * damp;

    // Spine pitch: bounding pitch during gallop, alert tilt in air
    const targetTorsoX = inAir
      ? (state.velY > 0 ? -0.24 : 0.22)
      : isRunning
        ? Math.cos(ph) * 0.16 * speedNorm
        : isCrouching
          ? 0.08
          : 0;
    torso.rotation.x += (targetTorsoX - torso.rotation.x) * damp;
    head.rotation.x += (-targetTorsoX * 0.7 - head.rotation.x) * damp;

    if (tail) {
      tail.rotation.y = Math.sin(elapsed * (speedNorm > 0.1 ? 8.5 : 3.2)) * (speedNorm > 0.1 ? 0.35 : 0.18);
    }

    const amp = isRunning ? 0.78 : isCrouching ? 0.32 : 0.48;
    let fl, fr, bl, br, kFL, kFR, kBL, kBR;

    if (inAir) {
      fl = -0.62; fr = -0.54; bl = 0.58; br = 0.5;
      kFL = 0.65; kFR = 0.65; kBL = 0.55; kBR = 0.55;
    } else if (speedNorm > 0.04) {
      const cBias = isCrouching ? -0.42 : 0;
      const kBias = isCrouching ? 0.85 : 0;
      if (isRunning) {
        // Bounding gallop: front legs paired, back legs paired out of phase!
        const sFront = Math.sin(ph);
        const sBack = Math.sin(ph + Math.PI * 0.85);
        fl = -sFront * amp * speedNorm;
        fr = -Math.sin(ph + 0.25) * amp * speedNorm;
        bl = -sBack * amp * speedNorm;
        br = -Math.sin(ph + Math.PI * 0.85 + 0.25) * amp * speedNorm;
        kFL = Math.max(0, Math.cos(ph)) * 0.75 * speedNorm;
        kFR = Math.max(0, Math.cos(ph + 0.25)) * 0.75 * speedNorm;
        kBL = Math.max(0, Math.cos(ph + Math.PI * 0.85)) * 0.75 * speedNorm;
        kBR = Math.max(0, Math.cos(ph + Math.PI * 0.85 + 0.25)) * 0.75 * speedNorm;
      } else {
        // Diagonal walk/trot: FL + BR together, FR + BL together
        const sA = Math.sin(ph);
        const sB = Math.sin(ph + Math.PI);
        fl = cBias - sA * amp * speedNorm;
        br = cBias - sA * amp * speedNorm;
        fr = cBias - sB * amp * speedNorm;
        bl = cBias - sB * amp * speedNorm;
        kFL = kBias + Math.max(0, Math.cos(ph - 0.3)) * 0.48 * speedNorm;
        kBR = kBias + Math.max(0, Math.cos(ph - 0.3)) * 0.48 * speedNorm;
        kFR = kBias + Math.max(0, Math.cos(ph + Math.PI - 0.3)) * 0.48 * speedNorm;
        kBL = kBias + Math.max(0, Math.cos(ph + Math.PI - 0.3)) * 0.48 * speedNorm;
      }
    } else {
      fl = fr = bl = br = isCrouching ? -0.45 : 0;
      kFL = kFR = kBL = kBR = isCrouching ? 0.92 : state.landSquash * 0.38;
    }

    legFL.hipPivot.rotation.x += (fl - legFL.hipPivot.rotation.x) * damp;
    legFR.hipPivot.rotation.x += (fr - legFR.hipPivot.rotation.x) * damp;
    legBL.hipPivot.rotation.x += (bl - legBL.hipPivot.rotation.x) * damp;
    legBR.hipPivot.rotation.x += (br - legBR.hipPivot.rotation.x) * damp;

    legFL.kneePivot.rotation.x += (kFL - legFL.kneePivot.rotation.x) * damp;
    legFR.kneePivot.rotation.x += (kFR - legFR.kneePivot.rotation.x) * damp;
    legBL.kneePivot.rotation.x += (kBL - legBL.kneePivot.rotation.x) * damp;
    legBR.kneePivot.rotation.x += (kBR - legBR.kneePivot.rotation.x) * damp;
  }
}
