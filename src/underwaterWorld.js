import * as THREE from 'three';
import { createRoundedBoxGeo, createTaperedCurveGeo } from './models/proModelingKit.js?v=202612080135';

/**
 * Redesigned 3D Fantasy Abyssal Underwater Sanctuary (`奇幻深海世界 · Abyssal Sanctuary`)
 * Original 3D spatial sanctuary inspired by the user's 5 deep-sea aesthetic references:
 *  - Sunlit turquoise-to-sapphire water column, diagonal volumetric sunbeams, caustics seabed
 *  - Central Floating Coral-Crusted Crystal Citadel hovered amid sunlit reef islands & fish schools
 *  - Pearl-Blue Tiered Scallop Shell Pagoda & Snow-White Coral Spires
 *  - Bioluminescent Deep-Sea Light-Garden Plaza under a Giant Bioluminescent Jellyfish Canopy
 *  - Carved Classical Underwater Stone Staircase, Nautilus Monument, & 3 Towering Sea Arches
 *  - 5 Switchable 3D Sculpted Marine Creature Avatars (Jellyfish, Dolphin, Butterflyfish, Turtle, Manta)
 *  - Seamless Third-Person Free Swim (WASD + 360° Touch Joystick + Drag Orbit) AND Cinematic Watch Mode!
 */

function createUnderwaterSkyDomeTex() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0.0, '#62e0ec');
  g.addColorStop(0.28, '#1d82aa');
  g.addColorStop(0.58, '#0c4370');
  g.addColorStop(1.0, '#051a34');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle sunlit water-surface caustics crown at zenith
  const sun = ctx.createRadialGradient(256, 36, 8, 256, 48, 210);
  sun.addColorStop(0, 'rgba(220, 255, 255, 0.72)');
  sun.addColorStop(0.45, 'rgba(110, 232, 248, 0.25)');
  sun.addColorStop(1, 'rgba(110, 232, 248, 0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, 512, 260);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCausticSeabedTex() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#0d3d5c';
  ctx.fillRect(0, 0, 512, 512);

  // Soft undulating light-caustic ribbons + luminous sand grains
  ctx.strokeStyle = 'rgba(104, 242, 255, 0.22)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 22; i++) {
    ctx.beginPath();
    const y0 = (i / 22) * 512;
    for (let x = 0; x <= 512; x += 24) {
      const y = y0 + Math.sin(x * 0.03 + i * 1.1) * 14 + Math.cos(x * 0.06 - i) * 7;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  for (let i = 0; i < 420; i++) {
    const x = (i * 157.3) % 512;
    const y = (i * 211.9) % 512;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(168, 252, 255, 0.18)' : 'rgba(14, 72, 102, 0.28)';
    ctx.fillRect(x, y, 5, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(14, 14);
  return tex;
}

// =========================================================================
// 5 SCULPTED 3D PLAYABLE MARINE CREATURE AVATARS
// =========================================================================
function createAvatarMesh(type, haloTexture) {
  const g = new THREE.Group();
  g.userData.type = type;

  if (type === 'jellyfish') {
    const bellMat = new THREE.MeshStandardMaterial({
      color: 0x9cf4ff,
      emissive: 0x3ad8ff,
      emissiveIntensity: 0.95,
      transparent: true,
      opacity: 0.68,
      roughness: 0.15,
      side: THREE.DoubleSide
    });
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xf4c8ff,
      emissive: 0xd47cff,
      emissiveIntensity: 1.4,
      roughness: 0.2
    });
    const bell = new THREE.Mesh(
      new THREE.SphereGeometry(0.95, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.6),
      bellMat
    );
    bell.scale.y = 0.78;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.06, 8, 24), coreMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.04;
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.36, 12, 10), coreMat);
    core.position.y = 0.15;
    g.add(bell, rim, core);

    const tentacles = [];
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const tGeo = createTaperedCurveGeo(
        [
          new THREE.Vector3(Math.cos(a) * 0.45, 0, Math.sin(a) * 0.45),
          new THREE.Vector3(Math.cos(a) * 0.58, -1.0, Math.sin(a) * 0.58),
          new THREE.Vector3(Math.cos(a) * 0.34, -2.05, Math.sin(a) * 0.34)
        ],
        (t) => THREE.MathUtils.lerp(0.055, 0.015, t),
        10,
        6
      );
      const tMesh = new THREE.Mesh(tGeo, coreMat);
      g.add(tMesh);
      tentacles.push(tMesh);
    }
    if (haloTexture) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: haloTexture, color: 0x7df6ff, transparent: true, opacity: 0.55, depthWrite: false })
      );
      sp.scale.set(4.2, 4.2, 1);
      g.add(sp);
    }
    g.userData.bell = bell;
    g.userData.tentacles = tentacles;
    return g;
  }

  if (type === 'dolphin') {
    const backMat = new THREE.MeshStandardMaterial({ color: 0x3b86ba, roughness: 0.24, metalness: 0.22 });
    const bellyMat = new THREE.MeshStandardMaterial({ color: 0xe6f4ff, roughness: 0.34 });
    const eyeMat = new THREE.MeshStandardMaterial({ color: 0x09131c, roughness: 0.2 });

    const bodyGeo = createTaperedCurveGeo(
      [
        new THREE.Vector3(0, -0.04, 1.45),
        new THREE.Vector3(0, 0.12, 0.85),
        new THREE.Vector3(0, 0.2, 0.1),
        new THREE.Vector3(0, 0.06, -0.75),
        new THREE.Vector3(0, -0.02, -1.45)
      ],
      (t) => (t < 0.24 ? THREE.MathUtils.lerp(0.06, 0.32, t / 0.24) : t < 0.48 ? 0.35 : THREE.MathUtils.lerp(0.35, 0.07, (t - 0.48) / 0.52)),
      18,
      12
    );
    const body = new THREE.Mesh(bodyGeo, backMat);
    const belly = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.85, 6, 10), bellyMat);
    belly.rotation.x = Math.PI / 2;
    belly.scale.set(0.78, 0.9, 0.52);
    belly.position.set(0, -0.09, 0.25);

    const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.44, 8), backMat);
    dorsal.position.set(0, 0.44, -0.05);
    dorsal.rotation.x = -0.42;
    dorsal.scale.x = 0.28;

    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, -0.02, -1.45);
    [-1, 1].forEach((s) => {
      const fl = new THREE.Mesh(createRoundedBoxGeo(0.42, 0.04, 0.22, 0.015, 1), backMat);
      fl.position.set(s * 0.2, 0, -0.1);
      fl.rotation.y = s * -0.35;
      tailPivot.add(fl);
      const pec = new THREE.Mesh(createRoundedBoxGeo(0.42, 0.04, 0.2, 0.015, 1), backMat);
      pec.position.set(s * 0.34, -0.05, 0.38);
      pec.rotation.y = s * -0.45;
      pec.rotation.z = s * -0.3;
      g.add(pec);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.036, 7, 7), eyeMat);
      eye.position.set(s * 0.19, 0.08, 0.96);
      g.add(eye);
    });
    g.add(body, belly, dorsal, tailPivot);
    g.userData.tailPivot = tailPivot;
    return g;
  }

  if (type === 'turtle') {
    const shellMat = new THREE.MeshStandardMaterial({ color: 0x2c786c, roughness: 0.48, metalness: 0.12 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xf4c772, roughness: 0.55 });
    const skinMat = new THREE.MeshStandardMaterial({ color: 0x5ab89a, roughness: 0.52 });

    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.72, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), shellMat);
    shell.scale.set(0.88, 0.65, 1.15);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.075, 8, 22), rimMat);
    rim.rotation.x = Math.PI / 2;
    rim.scale.set(0.88, 1.15, 1);

    const head = new THREE.Mesh(createRoundedBoxGeo(0.3, 0.26, 0.38, 0.1, 1), skinMat);
    head.position.set(0, 0.08, 0.92);
    const flippers = [];
    [-1, 1].forEach((side) => {
      const f = new THREE.Mesh(createRoundedBoxGeo(0.74, 0.06, 0.3, 0.025, 1), skinMat);
      f.position.set(side * 0.68, 0.02, 0.28);
      f.rotation.y = side * -0.35;
      g.add(f);
      flippers.push({ mesh: f, side });
      const back = new THREE.Mesh(createRoundedBoxGeo(0.38, 0.05, 0.24, 0.02, 1), skinMat);
      back.position.set(side * 0.44, -0.02, -0.68);
      back.rotation.y = side * 0.45;
      g.add(back);
    });
    g.add(shell, rim, head);
    g.userData.flippers = flippers;
    return g;
  }

  if (type === 'manta') {
    const topMat = new THREE.MeshStandardMaterial({
      color: 0x16446b,
      emissive: 0x1c78a8,
      emissiveIntensity: 0.42,
      roughness: 0.28
    });
    const wingGlowMat = new THREE.MeshStandardMaterial({
      color: 0x62f2ff,
      emissive: 0x45e8ff,
      emissiveIntensity: 1.35,
      roughness: 0.2
    });
    const core = new THREE.Mesh(createRoundedBoxGeo(0.62, 0.24, 1.45, 0.1, 1), topMat);
    const wings = [];
    [-1, 1].forEach((side) => {
      const wPivot = new THREE.Group();
      wPivot.position.set(side * 0.25, 0, 0.05);
      const wing = new THREE.Mesh(createRoundedBoxGeo(1.15, 0.06, 0.95, 0.025, 1), topMat);
      wing.position.set(side * 0.56, 0, -0.06);
      wing.rotation.y = side * -0.35;
      const trim = new THREE.Mesh(createRoundedBoxGeo(1.08, 0.07, 0.08, 0.02, 1), wingGlowMat);
      trim.position.set(side * 0.56, 0.01, 0.34);
      trim.rotation.y = side * -0.35;
      wPivot.add(wing, trim);
      g.add(wPivot);
      wings.push({ pivot: wPivot, side });
    });
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.008, 1.35, 6), topMat);
    tail.rotation.x = Math.PI / 2;
    tail.position.set(0, 0, -1.35);
    g.add(core, tail);
    g.userData.wings = wings;
    return g;
  }

  // 'tropical' — Vibrant Turquoise & Amber-Gold Coral Butterflyfish
  const aquaMat = new THREE.MeshStandardMaterial({ color: 0x35d6e8, emissive: 0x197896, emissiveIntensity: 0.32, roughness: 0.3 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd166, emissive: 0xe69f28, emissiveIntensity: 0.35, roughness: 0.32 });
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), aquaMat);
  body.scale.set(0.52, 0.92, 1.25);
  const stripe = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.06, 8, 18), goldMat);
  stripe.scale.set(0.54, 0.95, 1);
  stripe.position.z = 0.08;
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0, -0.68);
  const tail = new THREE.Mesh(createRoundedBoxGeo(0.05, 0.54, 0.42, 0.02, 1), goldMat);
  tail.position.z = -0.18;
  tailPivot.add(tail);
  const dorsal = new THREE.Mesh(createRoundedBoxGeo(0.05, 0.38, 0.58, 0.02, 1), goldMat);
  dorsal.position.set(0, 0.45, -0.05);
  g.add(body, stripe, tailPivot, dorsal);
  g.userData.tailPivot = tailPivot;
  return g;
}

// =========================================================================
// 5 ORIGINAL FANTASY UNDERWATER LANDMARKS
// =========================================================================
function buildFloatingCrystalCitadel(haloTexture) {
  const g = new THREE.Group();

  // Floating volcanic-reef island base hovered mid-water
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x1b374d, roughness: 0.86, flatShading: true });
  const coralCrustMat = new THREE.MeshStandardMaterial({ color: 0xff8b94, emissive: 0xb8324e, emissiveIntensity: 0.35, roughness: 0.65 });
  const citadelMat = new THREE.MeshStandardMaterial({
    color: 0xcbefff,
    emissive: 0x58c4f6,
    emissiveIntensity: 0.55,
    roughness: 0.24,
    metalness: 0.25
  });
  const glowArchMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0x9cf6ff,
    emissiveIntensity: 1.5,
    roughness: 0.15
  });

  const island = new THREE.Mesh(new THREE.ConeGeometry(8.5, 9.5, 9), rockMat);
  island.rotation.x = Math.PI;
  island.position.y = -3.8;
  const deck = new THREE.Mesh(new THREE.CylinderGeometry(8.2, 7.2, 1.4, 12), rockMat);
  deck.position.y = 0.5;
  g.add(island, deck);

  // Pink coral encrustation spots on floating reef base
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const c = new THREE.Mesh(new THREE.SphereGeometry(0.65 + (i % 3) * 0.22, 8, 8), coralCrustMat);
    c.position.set(Math.cos(a) * 6.5, -0.8 - (i % 3) * 1.1, Math.sin(a) * 6.5);
    g.add(c);
  }

  // Luminous Crystal Palace with Gothic Arched Facade & 4 Spire Turrets
  const keep = new THREE.Mesh(createRoundedBoxGeo(8.2, 5.2, 5.4, 0.22, 1), citadelMat);
  keep.position.y = 3.8;
  g.add(keep);

  [-2.6, 0, 2.6].forEach((ax) => {
    const win = new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 1.4, 6, 10), glowArchMat);
    win.position.set(ax, 3.8, 2.72);
    g.add(win);
  });

  [
    [-4.1, 2.7],
    [4.1, 2.7],
    [-4.1, -2.7],
    [4.1, -2.7]
  ].forEach(([tx, tz]) => {
    const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.92, 7.6, 10), citadelMat);
    turret.position.set(tx, 5.0, tz);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.9, 3.4, 10), glowArchMat);
    spire.position.set(tx, 10.4, tz);
    g.add(turret, spire);
  });

  if (haloTexture) {
    const aura = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0x9cf2ff, transparent: true, opacity: 0.45, depthWrite: false })
    );
    aura.scale.set(22, 16, 1);
    aura.position.set(0, 5.2, 0);
    g.add(aura);
  }

  // Surrounding hovering satellite reef rocks
  const floaters = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + 0.4;
    const dist = 12.5 + (i % 2) * 3.5;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.4 + (i % 3) * 0.45, 0), rockMat);
    rock.scale.y = 1.3;
    rock.position.set(Math.cos(a) * dist, -1.5 + (i % 3) * 2.4, Math.sin(a) * dist);
    g.add(rock);
    floaters.push({ mesh: rock, baseY: rock.position.y, phase: i * 1.1 });
  }

  return { group: g, floaters };
}

function buildPearlShellPagoda() {
  const g = new THREE.Group();
  const whiteCoralMat = new THREE.MeshStandardMaterial({ color: 0xf0f6fa, roughness: 0.72, flatShading: true });
  const shellBlueMat = new THREE.MeshStandardMaterial({
    color: 0x8be0f2,
    emissive: 0x2b8ea8,
    emissiveIntensity: 0.38,
    roughness: 0.25,
    metalness: 0.2
  });
  const pearlMat = new THREE.MeshStandardMaterial({
    color: 0xfffaf2,
    emissive: 0xffe4b8,
    emissiveIntensity: 0.85,
    roughness: 0.14
  });

  // Tall snow-white coral spires behind the pagoda
  [
    [-3.8, -3.5, 11.5, 1.8],
    [3.8, -3.2, 9.8, 1.5],
    [0, -4.6, 13.0, 2.0]
  ].forEach(([sx, sz, h, r]) => {
    const spire = new THREE.Mesh(new THREE.ConeGeometry(r, h, 7), whiteCoralMat);
    spire.position.set(sx, h * 0.46, sz);
    g.add(spire);
  });

  // Stacked Iridescent Pearl-Blue Scallop Shell Tiers
  for (let tier = 0; tier < 4; tier++) {
    const r = 3.6 - tier * 0.65;
    const fan = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.45, 0.36, 14), shellBlueMat);
    fan.position.set(0, 1.6 + tier * 1.9, 0);
    fan.rotation.x = 0.22;
    const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.42 - tier * 0.06, 12, 12), pearlMat);
    pearl.position.set(0, 2.0 + tier * 1.9, r * 0.32);
    g.add(fan, pearl);
  }

  // Circular ocean-blue ring pavilion with pearl balustrade
  const base = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.6, 0.7, 20), shellBlueMat);
  base.position.set(0, 0.35, 3.8);
  g.add(base);
  for (let p = 0; p < 12; p++) {
    const a = (p / 12) * Math.PI * 2;
    const post = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 8), pearlMat);
    post.position.set(Math.cos(a) * 4.9, 0.9, 3.8 + Math.sin(a) * 4.9);
    g.add(post);
  }

  return g;
}

function buildBioluminescentPlaza(haloTexture) {
  const g = new THREE.Group();
  const darkBaseMat = new THREE.MeshStandardMaterial({ color: 0x102840, roughness: 0.72 });
  const neonColors = [0x46f4ff, 0x4ef5b8, 0xb67eff];

  // Central luminous ring platform & glowing radial coral bridges
  const centerPad = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 6.0, 0.75, 20), darkBaseMat);
  centerPad.position.y = 0.35;
  g.add(centerPad);

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const nCol = neonColors[i % neonColors.length];
    const neonMat = new THREE.MeshStandardMaterial({
      color: nCol,
      emissive: nCol,
      emissiveIntensity: 1.3,
      roughness: 0.24
    });
    const walkway = new THREE.Mesh(createRoundedBoxGeo(1.7, 0.34, 11.5, 0.1, 1), neonMat);
    walkway.position.set(Math.cos(a) * 9.5, 0.45, Math.sin(a) * 9.5);
    walkway.rotation.y = -a + Math.PI / 2;
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.5, 0.85, 14), darkBaseMat);
    pod.position.set(Math.cos(a) * 14.5, 0.42, Math.sin(a) * 14.5);
    const podRing = new THREE.Mesh(new THREE.TorusGeometry(2.1, 0.14, 8, 20), neonMat);
    podRing.rotation.x = Math.PI / 2;
    podRing.position.set(Math.cos(a) * 14.5, 0.9, Math.sin(a) * 14.5);
    g.add(walkway, pod, podRing);
  }

  // Giant Bioluminescent Jellyfish Pavilion Canopy hovering above the plaza!
  const giantJelly = createAvatarMesh('jellyfish', haloTexture);
  giantJelly.scale.setScalar(3.6);
  giantJelly.position.set(0, 9.2, 0);
  g.add(giantJelly);

  return { group: g, giantJelly };
}

function buildPearlCourtAndStaircase() {
  const g = new THREE.Group();
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x769aa8, roughness: 0.72 });
  const coralColors = [0xffa994, 0xf2a7c8, 0xb7a6ec, 0x8ae2c8];

  // Sweeping white courtyard deck + classical rising stone staircase
  const deck = new THREE.Mesh(createRoundedBoxGeo(11, 0.55, 14, 0.12, 1), stoneMat);
  deck.position.y = 0.28;
  g.add(deck);

  for (let s = 0; s < 10; s++) {
    const step = new THREE.Mesh(createRoundedBoxGeo(4.8, 0.42, 0.88, 0.08, 1), stoneMat);
    step.position.set(-2.6, 0.75 + s * 0.42, -s * 0.72 + 2.5);
    g.add(step);
  }

  // Giant Spiral Nautilus Sanctuary Shell Monument
  const nautilusMat = new THREE.MeshStandardMaterial({
    color: 0xc2f0f7,
    emissive: 0x45b6d6,
    emissiveIntensity: 0.45,
    roughness: 0.24,
    metalness: 0.22
  });
  const nautilus = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.95, 14, 28, Math.PI * 1.65), nautilusMat);
  nautilus.position.set(2.4, 2.8, -3.5);
  nautilus.rotation.z = 0.4;
  g.add(nautilus);

  // Ruffled Pastel Coral Clusters framing both edges of the Pearl Court
  for (let i = 0; i < 14; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const mat = new THREE.MeshStandardMaterial({ color: coralColors[i % coralColors.length], roughness: 0.65 });
    const coral = new THREE.Mesh(new THREE.DodecahedronGeometry(0.75 + (i % 3) * 0.28, 1), mat);
    coral.scale.set(1.1, 1.35, 0.95);
    coral.position.set(side * (5.6 + (i % 3) * 1.1), 0.7, 5.5 - i * 0.95);
    g.add(coral);
  }

  return g;
}

function buildStoneSeaArch(scale = 1.0) {
  const g = new THREE.Group();
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x224962, roughness: 0.88, flatShading: true });
  const arch = new THREE.Mesh(new THREE.TorusGeometry(9.5, 1.9, 8, 18, Math.PI), rockMat);
  arch.position.y = 1.2;
  [-9.5, 9.5].forEach((px) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 3.2, 6.2, 8), rockMat);
    leg.position.set(px, 1.2, 0);
    g.add(leg);
  });
  g.add(arch);
  g.scale.setScalar(scale);
  return g;
}

export function createUnderwaterWorld({ haloTexture, onPlayChime, onShowToast } = {}) {
  const overlay = document.getElementById('underwater-overlay');
  const closeBtn = document.getElementById('btn-uw-close');
  const camModeBtn = document.getElementById('btn-uw-cam-mode');
  const upBtn = document.getElementById('btn-uw-up');
  const downBtn = document.getElementById('btn-uw-down');
  const creatureBtns = Array.from(document.querySelectorAll('.uw-creature-btn'));
  const joyEl = document.getElementById('uw-joystick');
  const joyKnob = document.getElementById('uw-joy-knob');
  const statusHintEl = document.getElementById('uw-subtitle');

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
  // DEDICATED 3D UNDERWATER SANCTUARY SCENE + THIRD-PERSON SWIM CAMERA
  // =======================================================================
  const uwScene = new THREE.Scene();
  uwScene.background = new THREE.Color(0x0a3052);
  uwScene.fog = new THREE.FogExp2(0x0b3559, 0.0085);

  const uwCamera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 280);

  // Sunlit Water Sky Dome
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(220, 24, 18),
    new THREE.MeshBasicMaterial({ map: createUnderwaterSkyDomeTex(), side: THREE.BackSide, fog: false })
  );
  uwScene.add(skyDome);

  // Rich Underwater Sunlight + Bioluminescent Accents
  const hemi = new THREE.HemisphereLight(0x88e8ff, 0x0d2846, 1.38);
  const sunDir = new THREE.DirectionalLight(0xbef5ff, 1.35);
  sunDir.position.set(22, 65, 18);
  const plazaGlow = new THREE.PointLight(0x46f4ff, 4.2, 42, 1.4);
  plazaGlow.position.set(26, 6, -12);
  const citadelGlow = new THREE.PointLight(0x9beaff, 4.5, 45, 1.3);
  citadelGlow.position.set(0, 18, -10);
  uwScene.add(hemi, sunDir, plazaGlow, citadelGlow);

  // Volumetric Diagonal Sunbeam God-Rays
  const rayMat = new THREE.MeshBasicMaterial({
    color: 0x9bf5ff,
    transparent: true,
    opacity: 0.095,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  for (let i = 0; i < 8; i++) {
    const beam = new THREE.Mesh(new THREE.ConeGeometry(5.5 + (i % 3) * 1.8, 72, 12, 1, true), rayMat);
    const a = (i / 8) * Math.PI * 2;
    beam.position.set(Math.cos(a) * 26, 26, Math.sin(a) * 24 - 6);
    beam.rotation.z = -0.18;
    beam.rotation.x = 0.12;
    uwScene.add(beam);
  }

  // Caustics Undulating Seabed
  const seabedTex = createCausticSeabedTex();
  const seabedGeo = new THREE.PlaneGeometry(240, 240, 48, 48);
  seabedGeo.rotateX(-Math.PI / 2);
  const sbPos = seabedGeo.attributes.position;
  for (let i = 0; i < sbPos.count; i++) {
    const x = sbPos.getX(i);
    const z = sbPos.getZ(i);
    const edge = Math.max(0, Math.hypot(x, z) - 45);
    const y = Math.sin(x * 0.07) * 1.2 + Math.cos(z * 0.06) * 1.2 + edge * 0.18;
    sbPos.setY(i, y);
  }
  seabedGeo.computeVertexNormals();
  const seabed = new THREE.Mesh(
    seabedGeo,
    new THREE.MeshStandardMaterial({ map: seabedTex, roughness: 0.88 })
  );
  uwScene.add(seabed);

  // Place the 5 Fantasy Underwater Landmarks
  const citadel = buildFloatingCrystalCitadel(haloTexture);
  citadel.group.position.set(0, 14.5, -10);
  uwScene.add(citadel.group);

  const shellPagoda = buildPearlShellPagoda();
  shellPagoda.position.set(-26, 0.5, -6);
  shellPagoda.rotation.y = 0.45;
  uwScene.add(shellPagoda);

  const plaza = buildBioluminescentPlaza(haloTexture);
  plaza.group.position.set(26, 0.4, -12);
  uwScene.add(plaza.group);

  const pearlCourt = buildPearlCourtAndStaircase();
  pearlCourt.position.set(0, 0.4, 22);
  pearlCourt.rotation.y = Math.PI;
  uwScene.add(pearlCourt);

  [
    { pos: [-38, 0, -28], rotY: 0.55, s: 1.05 },
    { pos: [38, 0, -28], rotY: -0.55, s: 1.0 },
    { pos: [0, 0, -52], rotY: 0.08, s: 1.32 }
  ].forEach((aCfg) => {
    const arch = buildStoneSeaArch(aCfg.s);
    arch.position.set(...aCfg.pos);
    arch.rotation.y = aCfg.rotY;
    uwScene.add(arch);
  });

  // Swaying Sea Kelp Fronds scattered naturally
  const kelpList = [];
  const kelpMat = new THREE.MeshStandardMaterial({ color: 0x267d70, roughness: 0.72 });
  for (let i = 0; i < 24; i++) {
    const a = (i / 24) * Math.PI * 2;
    const dist = 16 + (i % 4) * 9;
    const stalk = new THREE.Mesh(new THREE.ConeGeometry(0.45, 5.5 + (i % 3) * 1.8, 6), kelpMat);
    stalk.position.set(Math.cos(a) * dist, 2.4, Math.sin(a) * dist);
    uwScene.add(stalk);
    kelpList.push({ mesh: stalk, phase: i * 0.7 });
  }

  // Dense Circling School of Silvery-Blue Fish around the Floating Crystal Citadel
  const fishSchool = [];
  const sFishGeo = new THREE.ConeGeometry(0.16, 0.65, 6);
  sFishGeo.rotateX(Math.PI / 2);
  const sFishMat = new THREE.MeshStandardMaterial({ color: 0x76d6ff, emissive: 0x2277aa, emissiveIntensity: 0.35, roughness: 0.3 });
  for (let i = 0; i < 36; i++) {
    const f = new THREE.Mesh(sFishGeo, sFishMat);
    uwScene.add(f);
    fishSchool.push({
      mesh: f,
      radius: 10 + (i % 5) * 2.4,
      speed: 0.28 + (i % 4) * 0.06,
      angle: (i / 36) * Math.PI * 2,
      yOff: 8.5 + (i % 6) * 1.8
    });
  }

  // Drifting Wild Jellyfish across the Abyssal Basin
  const wildJellies = [];
  for (let i = 0; i < 8; i++) {
    const j = createAvatarMesh('jellyfish', haloTexture);
    const a = (i / 8) * Math.PI * 2 + 0.3;
    const r = 18 + (i % 3) * 10;
    j.position.set(Math.cos(a) * r, 7 + (i % 4) * 2.5, Math.sin(a) * r - 8);
    j.scale.setScalar(0.75 + (i % 3) * 0.28);
    uwScene.add(j);
    wildJellies.push({ group: j, baseY: j.position.y, phase: i * 1.3 });
  }

  // Bioluminescent Plankton & Rising Air Bubbles
  const BUBBLE_COUNT = 520;
  const bPos = new Float32Array(BUBBLE_COUNT * 3);
  for (let i = 0; i < BUBBLE_COUNT; i++) {
    bPos[i * 3] = (Math.random() - 0.5) * 115;
    bPos[i * 3 + 1] = Math.random() * 34;
    bPos[i * 3 + 2] = (Math.random() - 0.5) * 115 - 10;
  }
  const bubbleGeo = new THREE.BufferGeometry();
  bubbleGeo.setAttribute('position', new THREE.BufferAttribute(bPos, 3));
  const bubblePoints = new THREE.Points(
    bubbleGeo,
    new THREE.PointsMaterial({
      color: 0xcdfaff,
      map: haloTexture || null,
      size: 0.34,
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    })
  );
  uwScene.add(bubblePoints);

  // =======================================================================
  // PLAYER 3D MARINE CREATURE AVATAR + THIRD-PERSON SWIM & WATCH MODES
  // =======================================================================
  const playerRoot = new THREE.Group();
  playerRoot.position.set(0, 6.2, 8);
  uwScene.add(playerRoot);

  const avatars = {
    jellyfish: createAvatarMesh('jellyfish', haloTexture),
    dolphin: createAvatarMesh('dolphin', haloTexture),
    tropical: createAvatarMesh('tropical', haloTexture),
    turtle: createAvatarMesh('turtle', haloTexture),
    manta: createAvatarMesh('manta', haloTexture)
  };
  Object.values(avatars).forEach((av) => {
    av.visible = false;
    playerRoot.add(av);
  });
  let currentCreature = 'jellyfish';
  avatars[currentCreature].visible = true;

  let openFlag = false;
  let watchMode = false; // false = Third-Person Free Swim, true = Cinematic Watch Mode
  let camYaw = 0;
  let camPitch = 0.24;
  let camDist = 7.5;
  let dragging = false;
  let lastPtr = { x: 0, y: 0 };
  const keys = new Set();
  const joyVec = { x: 0, y: 0, active: false };
  let holdUp = false;
  let holdDown = false;
  let smoothYaw = 0;

  function animateCreature(av, t, speedFactor) {
    if (av.userData.type === 'jellyfish') {
      const p = 1 + Math.sin(t * 2.6) * 0.12;
      if (av.userData.bell) av.userData.bell.scale.set(p, 0.78 / p, p);
      if (av.userData.tentacles) {
        av.userData.tentacles.forEach((ten, idx) => {
          ten.rotation.x = Math.sin(t * 2.4 + idx) * (0.08 + speedFactor * 0.14);
          ten.rotation.z = Math.cos(t * 2.1 + idx) * (0.06 + speedFactor * 0.12);
        });
      }
    } else if (av.userData.type === 'dolphin' || av.userData.type === 'tropical') {
      if (av.userData.tailPivot) {
        const freq = 5.0 + speedFactor * 7.5;
        if (av.userData.type === 'dolphin') {
          av.userData.tailPivot.rotation.x = Math.sin(t * freq) * 0.36;
        } else {
          av.userData.tailPivot.rotation.y = Math.sin(t * freq) * 0.42;
        }
      }
    } else if (av.userData.type === 'turtle' && av.userData.flippers) {
      av.userData.flippers.forEach((f) => {
        f.mesh.rotation.z = f.side * (0.08 + Math.sin(t * (3.2 + speedFactor * 3)) * 0.38);
      });
    } else if (av.userData.type === 'manta' && av.userData.wings) {
      av.userData.wings.forEach((w) => {
        w.pivot.rotation.z = w.side * Math.sin(t * (2.6 + speedFactor * 2.8)) * 0.34;
      });
    }
  }

  function resize() {
    uwCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    uwCamera.updateProjectionMatrix();
  }

  function render(renderer, dt, elapsed) {
    if (!openFlag) return;
    const stepDt = Math.min(dt || 0.016, 0.05);
    const t = elapsed || 0;

    // 1. Scroll caustics seabed & animate floating reef rocks, jellyfish canopy, kelp & fish school
    seabedTex.offset.x = (t * 0.014) % 1;
    seabedTex.offset.y = (t * 0.011) % 1;
    citadel.group.position.y = 14.5 + Math.sin(t * 0.65) * 0.75;
    for (const fl of citadel.floaters) {
      fl.mesh.position.y = fl.baseY + Math.sin(t * 0.9 + fl.phase) * 0.45;
    }
    plaza.giantJelly.position.y = 9.2 + Math.sin(t * 0.85) * 0.65;
    animateCreature(plaza.giantJelly, t * 0.7, 0.25);

    for (const k of kelpList) {
      k.mesh.rotation.z = Math.sin(t * 1.1 + k.phase) * 0.09;
    }
    for (const f of fishSchool) {
      f.angle += stepDt * f.speed;
      const x = Math.cos(f.angle) * f.radius;
      const z = -10 + Math.sin(f.angle) * f.radius;
      f.mesh.position.set(x, f.yOff + Math.sin(t * 1.5 + f.angle * 2) * 0.7, z);
      f.mesh.rotation.y = -f.angle;
    }
    for (const wj of wildJellies) {
      wj.group.position.y = wj.baseY + Math.sin(t * 0.9 + wj.phase) * 0.75;
      animateCreature(wj.group, t + wj.phase, 0.15);
    }

    const posAttr = bubbleGeo.attributes.position;
    for (let i = 0; i < BUBBLE_COUNT; i++) {
      let y = posAttr.getY(i) + stepDt * 0.85;
      if (y > 34) y = 0.5;
      posAttr.setY(i, y);
    }
    posAttr.needsUpdate = true;

    // 2. Movement & Camera Mode
    let moveMag = 0;
    if (!watchMode) {
      let fwd = 0;
      let strafe = 0;
      let vert = 0;
      if (keys.has('KeyW') || keys.has('ArrowUp')) fwd += 1;
      if (keys.has('KeyS') || keys.has('ArrowDown')) fwd -= 1;
      if (keys.has('KeyD') || keys.has('ArrowRight')) strafe += 1;
      if (keys.has('KeyA') || keys.has('ArrowLeft')) strafe -= 1;
      if (keys.has('Space') || keys.has('KeyE') || holdUp) vert += 1;
      if (keys.has('ShiftLeft') || keys.has('ShiftRight') || keys.has('KeyQ') || holdDown) vert -= 1;

      if (joyVec.active) {
        strafe += joyVec.x;
        fwd -= joyVec.y;
      }

      const len = Math.hypot(fwd, strafe);
      if (len > 0.05) {
        const nf = fwd / Math.max(1, len);
        const ns = strafe / Math.max(1, len);
        const swimSpeed = 11.5;
        // Forward along camera yaw (-sin(yaw), -cos(yaw))
        const dirX = -Math.sin(camYaw) * nf + Math.cos(camYaw) * ns;
        const dirZ = -Math.cos(camYaw) * nf - Math.sin(camYaw) * ns;
        playerRoot.position.x = THREE.MathUtils.clamp(playerRoot.position.x + dirX * swimSpeed * stepDt, -48, 48);
        playerRoot.position.z = THREE.MathUtils.clamp(playerRoot.position.z + dirZ * swimSpeed * stepDt, -54, 42);
        const targetAngle = Math.atan2(dirX, dirZ);
        let diff = targetAngle - smoothYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        smoothYaw += diff * Math.min(1, stepDt * 7.5);
        playerRoot.rotation.y = smoothYaw;
        moveMag = Math.min(1, len);
      }

      if (vert !== 0) {
        playerRoot.position.y = THREE.MathUtils.clamp(playerRoot.position.y + vert * 8.5 * stepDt, 1.4, 28);
        moveMag = Math.max(moveMag, 0.5);
      }

      playerRoot.visible = true;
      animateCreature(avatars[currentCreature], t, moveMag);

      const cx = playerRoot.position.x + Math.sin(camYaw) * Math.cos(camPitch) * camDist;
      const cy = Math.max(1.0, playerRoot.position.y + Math.sin(camPitch) * camDist + 1.2);
      const cz = playerRoot.position.z + Math.cos(camYaw) * Math.cos(camPitch) * camDist;
      uwCamera.position.lerp(new THREE.Vector3(cx, cy, cz), Math.min(1, stepDt * 8));
      uwCamera.lookAt(playerRoot.position.x, playerRoot.position.y + 0.5, playerRoot.position.z);
    } else {
      // Cinematic Watch Mode: Sweeping Sanctuary Orbital Glide
      playerRoot.visible = false;
      const orbA = t * 0.14;
      uwCamera.position.set(Math.sin(orbA) * 38, 12.5 + Math.sin(t * 0.25) * 4.5, -8 + Math.cos(orbA) * 38);
      uwCamera.lookAt(0, 6.5, -8);
    }

    renderer.render(uwScene, uwCamera);
  }

  function selectCreature(type) {
    if (!avatars[type]) return;
    avatars[currentCreature].visible = false;
    currentCreature = type;
    avatars[currentCreature].visible = true;
    creatureBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.creature === type));
    if (onPlayChime) onPlayChime();
  }

  function open() {
    if (openFlag) return;
    openFlag = true;
    document.body.classList.add('subworld-active');
    overlay.hidden = false;
    overlay.classList.add('is-open');
    resize();
    if (onPlayChime) onPlayChime();
    if (onShowToast) {
      onShowToast('🌊 欢迎进入「奇幻深海世界」！底部可切换水母/海豚/珊瑚鱼/海龟/蝠鲼，WASD 或摇杆畅游探索！', 4800);
    }
  }

  function close() {
    if (!openFlag) return;
    openFlag = false;
    dragging = false;
    holdUp = false;
    holdDown = false;
    keys.clear();
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    document.body.classList.remove('subworld-active');
  }

  creatureBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectCreature(btn.dataset.creature);
    });
  });

  if (camModeBtn) {
    camModeBtn.addEventListener('click', () => {
      watchMode = !watchMode;
      camModeBtn.textContent = watchMode ? '🎬 模式：沉浸观赏' : '🎮 模式：第三人称畅游';
      if (statusHintEl) {
        statusHintEl.textContent = watchMode
          ? '正在全景巡礼奇幻深海世界（漂浮水晶圣殿 · 贝壳宝塔 · 深海荧光广场 · 海底石拱门）'
          : 'WASD / 左下角摇杆自由游动 · 拖拽旋转视角 · 底部切换变身水母/海豚/蝠鲼等海洋生物！';
      }
      if (onPlayChime) onPlayChime();
    });
  }

  if (closeBtn) closeBtn.addEventListener('click', close);

  // Ascend / Descend touch/mouse buttons
  if (upBtn) {
    upBtn.addEventListener('pointerdown', (e) => { e.stopPropagation(); holdUp = true; });
    window.addEventListener('pointerup', () => { holdUp = false; });
  }
  if (downBtn) {
    downBtn.addEventListener('pointerdown', (e) => { e.stopPropagation(); holdDown = true; });
    window.addEventListener('pointerup', () => { holdDown = false; });
  }

  // Bottom-left 360° Touch/Mouse Virtual Swim Joystick
  function updateJoystick(clientX, clientY) {
    if (!joyEl || !joyKnob) return;
    const rect = joyEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const maxR = rect.width * 0.38;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
    joyVec.x = dx / maxR;
    joyVec.y = dy / maxR;
  }
  if (joyEl) {
    joyEl.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      joyVec.active = true;
      updateJoystick(e.clientX, e.clientY);
    });
    window.addEventListener('pointermove', (e) => {
      if (openFlag && joyVec.active) updateJoystick(e.clientX, e.clientY);
    });
    window.addEventListener('pointerup', () => {
      if (joyVec.active) {
        joyVec.active = false;
        joyVec.x = 0;
        joyVec.y = 0;
        if (joyKnob) joyKnob.style.transform = 'translate(0px, 0px)';
      }
    });
  }

  // Orbit drag & wheel zoom in Third-Person mode
  function onPtrDown(e) {
    if (!openFlag) return;
    if (e.target && e.target.closest('button, .uw-joystick, .uw-creature-bar')) return;
    dragging = true;
    lastPtr = { x: e.clientX, y: e.clientY };
  }
  function onPtrMove(e) {
    if (!openFlag || !dragging) return;
    const dx = e.clientX - lastPtr.x;
    const dy = e.clientY - lastPtr.y;
    lastPtr = { x: e.clientX, y: e.clientY };
    camYaw -= dx * 0.006;
    camPitch = THREE.MathUtils.clamp(camPitch + dy * 0.005, -0.35, 1.05);
  }
  function onPtrUp() {
    dragging = false;
  }
  function onWheel(e) {
    if (!openFlag || watchMode) return;
    camDist = THREE.MathUtils.clamp(camDist + e.deltaY * 0.01, 4.0, 22.0);
  }
  function onKeyDown(e) {
    if (!openFlag) return;
    if (e.code === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    keys.add(e.code);
  }
  function onKeyUp(e) {
    keys.delete(e.code);
  }

  window.addEventListener('pointerdown', onPtrDown);
  window.addEventListener('pointermove', onPtrMove);
  window.addEventListener('pointerup', onPtrUp);
  window.addEventListener('wheel', onWheel, { passive: true });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  function destroy() {
    close();
    window.removeEventListener('pointerdown', onPtrDown);
    window.removeEventListener('pointermove', onPtrMove);
    window.removeEventListener('pointerup', onPtrUp);
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('keyup', onKeyUp);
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
