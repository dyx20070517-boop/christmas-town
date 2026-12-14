import * as THREE from 'three';
import { tagEditable, tagInteractive } from './helpers.js?v=202612071825';
import { createRoundedBoxGeo } from './proModelingKit.js?v=202612080135';

/**
 * Dual-Style Pilotable Fantasy Town Airship (`奇幻圣诞飞艇`)
 *  - Style 0 (Crimson Steampunk Eagle, Photo 4): ribbed crimson-purple ornate balloon + bronze emblem band + eagle-prow gondola & brass paddle wheel
 *  - Style 1 (Amber-Cream Lantern Blimp, Photo 5): glowing oval lantern envelope + rope net + warm fairy bulbs + bunting pennants + lit wooden steamboat cabin
 *  - Double-click airship to switch styles; long-press (or click `🎈 坐飞艇`) to pilot in First-Person over the Christmas Town!
 */

function createCrimsonBalloonTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Deep crimson upper dome fading into royal plum lower dome
  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0.0, '#b52432');
  bg.addColorStop(0.55, '#8f1b2b');
  bg.addColorStop(0.75, '#4b1f48');
  bg.addColorStop(1.0, '#2a1638');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Ribbed vertical seam stripes + ornate ivory scalloped filigree along top & lower bands
  for (let i = 0; i < 16; i++) {
    const x = (i / 16) * 512;
    ctx.strokeStyle = 'rgba(28, 12, 18, 0.36)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();

    // Ornate ivory crown & lower floral chevrons
    ctx.fillStyle = '#f5eedc';
    ctx.beginPath();
    ctx.moveTo(x + 4, 82);
    ctx.lineTo(x + 16, 126);
    ctx.lineTo(x + 28, 82);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(x + 16, 336, 11, 24, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Bronze equatorial filigree stripe
  ctx.fillStyle = '#a87d44';
  ctx.fillRect(0, 165, 512, 22);
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 165, 512, 22);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createLanternBlimpTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Rich tangerine-amber upper crown transitioning cleanly into warm glowing cream paper!
  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0.0, '#ea6c1e');
  bg.addColorStop(0.38, '#f07c26');
  bg.addColorStop(0.42, '#fff5e2');
  bg.addColorStop(1.0, '#f5e1be');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle vertical ribs & festive diamond rope-net overlay
  ctx.strokeStyle = 'rgba(130, 88, 48, 0.25)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  ctx.strokeStyle = '#6c4928';
  ctx.lineWidth = 4;
  for (let i = 0; i < 12; i++) {
    const x0 = (i / 12) * 512;
    ctx.beginPath();
    ctx.moveTo(x0, 180);
    ctx.lineTo(x0 + 42, 340);
    ctx.moveTo(x0 + 42, 180);
    ctx.lineTo(x0, 340);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildCrimsonSteampunkShip() {
  const g = new THREE.Group();
  const balloonMat = new THREE.MeshStandardMaterial({ map: createCrimsonBalloonTexture(), roughness: 0.62 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x9b7a46, roughness: 0.36, metalness: 0.62 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c3e26, roughness: 0.72 });
  const ropeMat = new THREE.MeshStandardMaterial({ color: 0xc2aa82, roughness: 0.85 });
  const wingCanvasMat = new THREE.MeshStandardMaterial({ color: 0xd9a87a, roughness: 0.7, side: THREE.DoubleSide });

  // Plump ribbed hot-air balloon profile (`LatheGeometry`)
  const pts = [
    new THREE.Vector2(0.05, 5.4),
    new THREE.Vector2(2.6, 4.9),
    new THREE.Vector2(3.65, 3.2),
    new THREE.Vector2(3.4, 1.4),
    new THREE.Vector2(2.0, -0.3),
    new THREE.Vector2(0.9, -1.5)
  ];
  const envelope = new THREE.Mesh(new THREE.LatheGeometry(pts, 24), balloonMat);
  g.add(envelope);

  // Bronze equatorial collar + medallions + neck shroud
  const eqRing = new THREE.Mesh(new THREE.TorusGeometry(3.62, 0.14, 10, 28), bronzeMat);
  eqRing.rotation.x = Math.PI / 2;
  eqRing.position.y = 2.6;
  const neckCollar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.92, 0.72, 1.4, 16),
    new THREE.MeshStandardMaterial({ color: 0x9c1e2a, roughness: 0.65 })
  );
  neckCollar.position.y = -2.1;
  g.add(eqRing, neckCollar);

  // 8 Suspension Ropes connecting Equatorial Band down to Eagle-Prow Gondola
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rx = Math.cos(a) * 3.5;
    const rz = Math.sin(a) * 3.5;
    const gx = Math.cos(a) * 1.15;
    const gz = Math.sin(a) * 1.9;
    const len = Math.hypot(rx - gx, 5.2, rz - gz);
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, len, 6), ropeMat);
    rope.position.set((rx + gx) * 0.5, 0.0, (rz + gz) * 0.5);
    rope.lookAt(rx, 2.6, rz);
    rope.rotateX(Math.PI / 2);
    g.add(rope);
  }

  // Ornate Eagle-Prow Wooden Boat Gondola (`y = -3.4`)
  const hull = new THREE.Mesh(createRoundedBoxGeo(2.2, 1.15, 4.6, 0.28, 2), woodMat);
  hull.position.set(0, -3.45, 0);
  const deck = new THREE.Mesh(createRoundedBoxGeo(2.35, 0.16, 4.4, 0.05, 1), bronzeMat);
  deck.position.set(0, -2.85, 0);
  const bowBeak = new THREE.Mesh(new THREE.ConeGeometry(0.45, 1.65, 8), bronzeMat);
  bowBeak.rotation.x = Math.PI / 2 - 0.25;
  bowBeak.position.set(0, -2.85, 2.85);
  const rail = new THREE.Mesh(new THREE.TorusGeometry(1.45, 0.06, 6, 20), bronzeMat);
  rail.rotation.x = Math.PI / 2;
  rail.scale.set(0.78, 1.45, 1);
  rail.position.set(0, -2.55, 0);
  g.add(hull, deck, bowBeak, rail);

  // Side Glider Wings
  [-1, 1].forEach((s) => {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.08, 1.25), wingCanvasMat);
    wing.position.set(s * 2.15, -3.2, 0.1);
    wing.rotation.z = s * 0.12;
    wing.rotation.y = s * -0.22;
    g.add(wing);
  });

  // Spinning Rear Brass Paddle Wheel (`propPivot`)
  const propPivot = new THREE.Group();
  propPivot.position.set(0, -2.9, -2.6);
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.08, 8, 18), bronzeMat);
  wheel.rotation.y = Math.PI / 2;
  propPivot.add(wheel);
  for (let b = 0; b < 6; b++) {
    const spoke = new THREE.Mesh(createRoundedBoxGeo(0.24, 1.85, 0.1, 0.02, 1), bronzeMat);
    spoke.rotation.x = (b / 6) * Math.PI;
    propPivot.add(spoke);
  }
  g.add(propPivot);
  g.userData.propPivot = propPivot;
  return g;
}

function buildLanternBlimpShip(haloTexture) {
  const g = new THREE.Group();
  const blimpTex = createLanternBlimpTexture();
  const blimpMat = new THREE.MeshStandardMaterial({
    map: blimpTex,
    emissive: 0xffd07a,
    emissiveMap: blimpTex,
    emissiveIntensity: 0.72,
    roughness: 0.45
  });
  const warmWoodMat = new THREE.MeshStandardMaterial({ color: 0x8f4e22, roughness: 0.62 });
  const redHullMat = new THREE.MeshStandardMaterial({ color: 0xc23824, roughness: 0.56 });
  const goldLampMat = new THREE.MeshStandardMaterial({ color: 0xffe8a6, emissive: 0xffc448, emissiveIntensity: 1.9 });
  const blueRudderMat = new THREE.MeshStandardMaterial({ color: 0x3ea6d8, roughness: 0.48 });

  // Horizontal Illuminated Lantern Envelope (`length along Z`)
  const envelope = new THREE.Mesh(new THREE.SphereGeometry(3.4, 24, 18), blimpMat);
  envelope.scale.set(0.88, 0.74, 1.38);
  envelope.position.set(0, 2.3, 0);
  g.add(envelope);

  // Equatorial Warm Fairy-Light Bulbs & Colorful Triangular Flags
  const flagCols = [0xe63946, 0xffbe0b, 0x3a86ff];
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const x = Math.cos(a) * 3.05;
    const z = Math.sin(a) * 4.65;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), goldLampMat);
    bulb.position.set(x, 2.3, z);
    g.add(bulb);

    if (i % 2 === 0) {
      const flag = new THREE.Mesh(
        new THREE.ConeGeometry(0.24, 0.52, 3),
        new THREE.MeshStandardMaterial({ color: flagCols[(i / 2) % flagCols.length], roughness: 0.5 })
      );
      flag.rotation.x = Math.PI;
      flag.position.set(x * 0.78, 0.35, z * 0.78);
      g.add(flag);
    }
  }

  // Mast & Suspension Cables down to Illuminated Wooden Steamboat Gondola
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 3.2, 12), warmWoodMat);
  mast.position.set(0, -0.7, 0);
  g.add(mast);

  [-1, 1].forEach((sx) => {
    [-1, 1].forEach((sz) => {
      const cable = new THREE.Mesh(
        new THREE.CylinderGeometry(0.03, 0.03, 4.4, 6),
        new THREE.MeshStandardMaterial({ color: 0xd9be8a })
      );
      cable.position.set(sx * 1.4, -0.2, sz * 1.8);
      cable.rotation.z = sx * 0.25;
      cable.rotation.x = sz * -0.22;
      g.add(cable);
    });
  });

  // Steamboat Cabin Gondola (`y = -3.2`) with Glowing Portholes, Wheel & Sky-Blue Rudder
  const hull = new THREE.Mesh(createRoundedBoxGeo(2.3, 1.1, 4.5, 0.28, 2), warmWoodMat);
  hull.position.set(0, -3.25, 0);
  const keel = new THREE.Mesh(createRoundedBoxGeo(1.75, 0.75, 3.2, 0.22, 1), redHullMat);
  keel.position.set(0, -3.85, 0.2);
  const wheelhouse = new THREE.Mesh(createRoundedBoxGeo(1.4, 1.1, 1.5, 0.14, 1), warmWoodMat);
  wheelhouse.position.set(0, -2.35, -0.35);
  const houseWin = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.48), goldLampMat);
  houseWin.position.set(0, -2.25, 0.42);
  const rudder = new THREE.Mesh(createRoundedBoxGeo(0.14, 1.15, 0.9, 0.04, 1), blueRudderMat);
  rudder.position.set(0, -3.7, -2.35);
  g.add(hull, keel, wheelhouse, houseWin, rudder);

  // Glowing side portholes
  [-1, 1].forEach((side) => {
    [-0.9, 0, 0.9].forEach((pz) => {
      const port = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 10), goldLampMat);
      port.scale.x = 0.35;
      port.position.set(side * 1.15, -3.2, pz);
      g.add(port);
    });
  });

  // Glowing Front Propeller (`propPivot`)
  const propPivot = new THREE.Group();
  propPivot.position.set(0, -3.1, 2.45);
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 10), warmWoodMat);
  propPivot.add(hub);
  for (let b = 0; b < 4; b++) {
    const blade = new THREE.Mesh(createRoundedBoxGeo(0.16, 1.45, 0.06, 0.02, 1), warmWoodMat);
    blade.rotation.z = (b / 4) * Math.PI * 2;
    propPivot.add(blade);
  }
  g.add(propPivot);

  if (haloTexture) {
    const aura = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd284, transparent: true, opacity: 0.45, depthWrite: false })
    );
    aura.scale.set(14, 10, 1);
    aura.position.set(0, 1.6, 0);
    g.add(aura);
  }

  g.userData.propPivot = propPivot;
  return g;
}

export function createTownAirship(haloTexture) {
  const group = new THREE.Group();

  const ship0 = buildCrimsonSteampunkShip();
  const ship1 = buildLanternBlimpShip(haloTexture);
  ship1.visible = false;
  group.add(ship0, ship1);

  const STYLES = [
    { id: 0, label: '🔴 绯红奇幻飞艇', mesh: ship0 },
    { id: 1, label: '🟠 暖光星海飞艇', mesh: ship1 }
  ];
  let styleIdx = 0;

  tagEditable(group, '🎈 奇幻圣诞飞艇');
  tagInteractive(group, {
    type: 'townAirship',
    label: '🎈 奇幻飞艇（双击切换两种飞艇造型；长按登艇用摇杆俯瞰圣诞小镇！）'
  });

  const state = {
    piloting: false,
    x: 0,
    y: 18.5,
    z: -14,
    heading: Math.PI, // facing south toward central plaza at autopilot start
    pitch: 0,
    roll: 0,
    input: { moveX: 0, moveY: 0, vert: 0 }
  };

  function toggleStyle() {
    STYLES[styleIdx].mesh.visible = false;
    styleIdx = (styleIdx + 1) % STYLES.length;
    STYLES[styleIdx].mesh.visible = true;
    return STYLES[styleIdx].label;
  }

  function setPiloting(active) {
    state.piloting = Boolean(active);
    if (!active) {
      state.input.moveX = 0;
      state.input.moveY = 0;
      state.input.vert = 0;
    }
  }

  function setPilotInput({ moveX = 0, moveY = 0, vert = 0 } = {}) {
    state.input.moveX = THREE.MathUtils.clamp(moveX, -1, 1);
    state.input.moveY = THREE.MathUtils.clamp(moveY, -1, 1);
    state.input.vert = THREE.MathUtils.clamp(vert, -1, 1);
  }

  const _camLocal = new THREE.Vector3();
  const _lookLocal = new THREE.Vector3();

  function getFirstPersonCameraPose(outPos, outLook, yawOffset = 0, pitchOffset = 0) {
    // Observation deck at bow of gondola looking downward & forward across Christmas Town!
    _camLocal.set(0, -2.05, 1.55);
    outPos.copy(_camLocal).applyMatrix4(group.matrixWorld);

    const lookDist = 28;
    const ly = -5.5 - pitchOffset * 18;
    _lookLocal.set(Math.sin(yawOffset) * lookDist, ly, 1.55 + Math.cos(yawOffset) * lookDist);
    outLook.copy(_lookLocal).applyMatrix4(group.matrixWorld);
    return true;
  }

  function update(dt, elapsed) {
    const stepDt = Math.min(dt || 0.016, 0.05);

    if (!state.piloting) {
      // Smooth wide autopilot figure-8 cruise high above Christmas Town & Infinity Cathedral!
      const t = elapsed * 0.16;
      const nx = Math.sin(t) * 23.0;
      const nz = -13.0 + Math.sin(t * 2) * 11.5;
      const ny = 18.2 + Math.sin(elapsed * 0.7) * 0.9;
      const dx = nx - state.x;
      const dz = nz - state.z;
      if (Math.hypot(dx, dz) > 0.001) {
        state.heading = Math.atan2(dx, dz);
      }
      state.x = nx;
      state.y = ny;
      state.z = nz;
      state.roll = THREE.MathUtils.lerp(state.roll, Math.cos(t) * -0.06, stepDt * 3);
      state.pitch = THREE.MathUtils.lerp(state.pitch, Math.sin(elapsed * 0.7) * 0.03, stepDt * 3);
    } else {
      // Manual Joystick & Keyboard Flight Physics
      const turnRate = -state.input.moveX * 1.15;
      state.heading += turnRate * stepDt;
      const speed = state.input.moveY * 14.5;
      state.x = THREE.MathUtils.clamp(state.x + Math.sin(state.heading) * speed * stepDt, -85, 85);
      state.z = THREE.MathUtils.clamp(state.z + Math.cos(state.heading) * speed * stepDt, -138, 52);
      state.y = THREE.MathUtils.clamp(
        state.y + state.input.vert * 7.5 * stepDt + Math.sin(elapsed * 1.1) * 0.004,
        8.5,
        42
      );
      state.roll = THREE.MathUtils.lerp(state.roll, -state.input.moveX * 0.14, stepDt * 5);
      state.pitch = THREE.MathUtils.lerp(state.pitch, state.input.moveY * 0.05, stepDt * 5);
    }

    group.position.set(state.x, state.y, state.z);
    group.rotation.order = 'YXZ';
    group.rotation.set(state.pitch, state.heading, state.roll);
    group.updateMatrixWorld();

    // Spin propellers / paddle wheel
    const propSpeed = state.piloting ? 3.5 + Math.abs(state.input.moveY) * 6.5 : 2.8;
    if (ship0.userData.propPivot) ship0.userData.propPivot.rotation.x += stepDt * propSpeed;
    if (ship1.userData.propPivot) ship1.userData.propPivot.rotation.z += stepDt * (propSpeed * 1.8);
  }

  return {
    group,
    toggleStyle,
    getStyleLabel: () => STYLES[styleIdx].label,
    setPiloting,
    isPiloting: () => state.piloting,
    setPilotInput,
    getFirstPersonCameraPose,
    update
  };
}
