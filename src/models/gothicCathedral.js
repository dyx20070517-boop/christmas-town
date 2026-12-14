import * as THREE from 'three';
import { tagEditable, tagInteractive } from './helpers.js?v=202612071825';
import { createAOPlasterTexture, createRoundedBoxGeo } from './proModelingKit.js?v=202612080135';

/**
 * Museum-Grade Open-Work Twin-Spire Gothic Infinity Cathedral (`哥特双塔光环大教堂`)
 * Architecturally overhauled after Vienna Votivkirche (Photo 6):
 *  - High-res ashlar masonry & pointed tracery lancet textures with warm golden uplight wash
 *  - 6 stepped stone buttress piers with pinnacles dividing the sculpted westwork facade into 3 rich bays
 *  - Triple recessed pointed-arch Gothic portals beneath sharp triangular wimperg gables
 *  - Recessed central 16-spoke Rose Window + twin warm-uplit pointed lancet side windows
 *  - Side aisles, flying buttresses (`飞扶壁`), pitched nave roof & central crossing flèche spire
 *  - True Open-Work Twin Spires (`对称镂空双尖塔`, height ~ 25.5): octagonal open belfry piers +
 *    8 surrounding corner pinnacles + 8 converging tapered openwork spire ribs + golden inner glow
 *  - Pure radiant white Neon Infinity Ring (`∞`) + soft additive glow sheath looping cleanly around both spires!
 */

function createGothicAshlarTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#79818e';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle ashlar stone block courses & vertical fluted rib shading
  for (let row = 0; row < 16; row++) {
    const y = row * 32;
    const offset = (row % 2) * 32;
    for (let col = -1; col < 9; col++) {
      const x = col * 64 + offset;
      const shade = 108 + ((row * 17 + col * 31) % 24);
      ctx.fillStyle = `rgb(${shade}, ${shade + 6}, ${shade + 14})`;
      ctx.fillRect(x + 2, y + 2, 60, 28);
    }
    ctx.fillStyle = 'rgba(28, 34, 44, 0.35)';
    ctx.fillRect(0, y, 512, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 3);
  return tex;
}

function createGothicLancetTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');

  // Warm golden-amber uplight glowing up from sill into twilight stained tracery
  const g = ctx.createLinearGradient(0, 512, 0, 0);
  g.addColorStop(0.0, '#ffe39c');
  g.addColorStop(0.38, '#f6a746');
  g.addColorStop(0.75, '#7e635a');
  g.addColorStop(1.0, '#2e3648');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 512);

  // Stone Gothic mullions & delicate pointed trefoil arches
  ctx.strokeStyle = '#3a414e';
  ctx.lineWidth = 10;
  for (let i = 1; i <= 3; i++) {
    const x = (i / 4) * 256;
    ctx.beginPath();
    ctx.moveTo(x, 512);
    ctx.lineTo(x, 120);
    ctx.stroke();
  }
  for (let y = 140; y < 480; y += 78) {
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(256, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRoseWindowTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#19202e';
  ctx.fillRect(0, 0, 512, 512);

  const grad = ctx.createRadialGradient(256, 256, 18, 256, 256, 226);
  grad.addColorStop(0.0, '#fff0b8');
  grad.addColorStop(0.4, '#ec9f48');
  grad.addColorStop(0.75, '#4b78b6');
  grad.addColorStop(1.0, '#1c2434');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(256, 256, 220, 0, Math.PI * 2);
  ctx.fill();

  // 16 carved stone tracery spokes & outer quatrefoil petals
  ctx.strokeStyle = '#323a48';
  ctx.lineWidth = 10;
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(256, 256);
    ctx.lineTo(256 + Math.cos(a) * 220, 256 + Math.sin(a) * 220);
    ctx.stroke();

    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(256 + Math.cos(a) * 176, 256 + Math.sin(a) * 176, 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.lineWidth = 10;
  }
  ctx.beginPath();
  ctx.arc(256, 256, 114, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(256, 256, 220, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Adds a carved stepped Gothic pinnacle buttress (`扶壁柱与小尖塔`)
 */
function addButtressPier(parent, x, z, h, stoneMat, darkStoneMat) {
  const tier1 = new THREE.Mesh(createRoundedBoxGeo(0.72, h * 0.56, 0.92, 0.05, 1), stoneMat);
  tier1.position.set(x, h * 0.28, z);
  tier1.castShadow = true;
  const tier2 = new THREE.Mesh(createRoundedBoxGeo(0.52, h * 0.34, 0.68, 0.04, 1), stoneMat);
  tier2.position.set(x, h * 0.72, z - 0.06);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.55, 6), darkStoneMat);
  cap.position.set(x, h * 0.95 + 0.65, z - 0.06);
  parent.add(tier1, tier2, cap);
}

/**
 * Builds one Open-Work Lace Gothic Tower Spire (`镂空双尖塔`) matching Photo 6's intricate silhouette!
 */
function buildOpenworkGothicSpire(stoneMat, darkStoneMat, lancetMat, warmGoldMat, haloTexture) {
  const spire = new THREE.Group();

  // 1. Stepped Square Buttressed Tower Base (`y = 0 .. 9.8`)
  const towerCore = new THREE.Mesh(createRoundedBoxGeo(2.35, 9.8, 2.35, 0.06, 1), stoneMat);
  towerCore.position.y = 4.9;
  towerCore.castShadow = true;
  spire.add(towerCore);

  // Corner pilasters framing the square tower
  [
    [-1.12, 1.12],
    [1.12, 1.12],
    [-1.12, -1.12],
    [1.12, -1.12]
  ].forEach(([px, pz]) => {
    addButtressPier(spire, px, pz, 9.8, stoneMat, darkStoneMat);
  });

  // Recessed pointed lancet belfry windows on all 4 tower faces
  [
    { x: 0, z: 1.19, ry: 0 },
    { x: 0, z: -1.19, ry: Math.PI },
    { x: 1.19, z: 0, ry: Math.PI / 2 },
    { x: -1.19, z: 0, ry: -Math.PI / 2 }
  ].forEach((f) => {
    const win = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 3.8), lancetMat);
    win.position.set(f.x, 5.8, f.z);
    win.rotation.y = f.ry;
    const arch = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.08, 6, 14, Math.PI), darkStoneMat);
    arch.position.set(f.x, 7.6, f.z);
    arch.rotation.y = f.ry;
    const gable = new THREE.Mesh(new THREE.ConeGeometry(0.68, 1.35, 3), stoneMat);
    gable.position.set(f.x, 8.6, f.z);
    gable.rotation.y = f.ry + Math.PI;
    gable.scale.z = 0.25;
    spire.add(win, arch, gable);
  });

  // 2. Open-Work Octagonal Belfry Lantern (`y = 9.8 .. 15.2`): 8 slender corner columns + inner golden lantern core!
  const belfryCore = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.68, 5.2, 8),
    warmGoldMat
  );
  belfryCore.position.y = 12.4;
  spire.add(belfryCore);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.11, 5.5, 6), stoneMat);
    col.position.set(Math.cos(a) * 1.02, 12.5, Math.sin(a) * 1.02);
    spire.add(col);

    // 8 surrounding Gothic pinnacle spirelets crowning the lantern cornice
    const pin = new THREE.Mesh(new THREE.ConeGeometry(0.16, 2.3, 6), darkStoneMat);
    pin.position.set(Math.cos(a) * 1.14, 15.9, Math.sin(a) * 1.14);
    spire.add(pin);
  }
  const cornice = new THREE.Mesh(new THREE.TorusGeometry(1.06, 0.1, 6, 16), darkStoneMat);
  cornice.rotation.x = Math.PI / 2;
  cornice.position.y = 15.1;
  spire.add(cornice);

  // 3. True Open-Work Lace Needle Spire (`y = 15.2 .. 25.0`)!
  // Built from 8 converging tapered stone ribs + traceried horizontal rings around a warm backlit core!
  const spireLen = 9.8;
  const baseR = 0.96;
  const tipR = 0.08;
  const ribPitch = Math.atan2(baseR - tipR, spireLen);

  // Warm golden architectural uplit interior spire glow (y = 15.2 .. 20.8)
  const innerSpireGlow = new THREE.Mesh(new THREE.ConeGeometry(0.76, 5.6, 8), warmGoldMat);
  innerSpireGlow.position.y = 18.0;
  spire.add(innerSpireGlow);

  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const ribPivot = new THREE.Group();
    ribPivot.position.y = 15.2;
    ribPivot.rotation.y = a;

    const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.085, spireLen, 6), stoneMat);
    rib.position.set(baseR * 0.52, spireLen * 0.5, 0);
    rib.rotation.z = ribPitch;
    ribPivot.add(rib);
    spire.add(ribPivot);
  }

  // Horizontal filigree lace rings ascending the open-work needle spire
  [16.6, 18.2, 19.8, 21.4, 23.0].forEach((ry, idx) => {
    const frac = (ry - 15.2) / spireLen;
    const ringR = THREE.MathUtils.lerp(baseR, tipR, frac);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(ringR, 0.055 - idx * 0.005, 6, 16), darkStoneMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    spire.add(ring);
  });

  // Carved Stone Finial Cross at Summit
  const crossV = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, 1.3, 6), warmGoldMat);
  crossV.position.y = 25.4;
  const crossH = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.08, 0.08), warmGoldMat);
  crossH.position.y = 25.65;
  spire.add(crossV, crossH);

  if (haloTexture) {
    const upHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffc66e, transparent: true, opacity: 0.48, depthWrite: false })
    );
    upHalo.scale.set(5.4, 7.2, 1);
    upHalo.position.set(0, 17.5, 0.5);
    spire.add(upHalo);
  }

  return spire;
}

export function createGothicInfinityCathedral(haloTexture) {
  const group = new THREE.Group();

  const stoneMat = new THREE.MeshStandardMaterial({ map: createGothicAshlarTexture(), roughness: 0.82 });
  const darkStoneMat = new THREE.MeshStandardMaterial({
    map: createAOPlasterTexture('#545b68', '#2a303a', 0.35),
    roughness: 0.86
  });
  const lancetTex = createGothicLancetTexture();
  const lancetMat = new THREE.MeshStandardMaterial({
    map: lancetTex,
    emissive: 0xffb852,
    emissiveMap: lancetTex,
    emissiveIntensity: 1.35,
    roughness: 0.35
  });
  const warmGoldMat = new THREE.MeshStandardMaterial({
    color: 0xffd588,
    emissive: 0xffac38,
    emissiveIntensity: 1.65,
    roughness: 0.32
  });
  const doorOakMat = new THREE.MeshStandardMaterial({ color: 0x382418, roughness: 0.72 });

  // 1. Stepped Limestone Cathedral Terrace & Recessed Nave Massing
  const plinth = new THREE.Mesh(createRoundedBoxGeo(13.8, 0.56, 12.6, 0.08, 1), darkStoneMat);
  plinth.position.set(0, 0.28, 0);
  plinth.receiveShadow = true;

  const naveBody = new THREE.Mesh(createRoundedBoxGeo(8.2, 10.6, 9.6, 0.12, 2), stoneMat);
  naveBody.position.set(0, 5.6, -1.0);
  naveBody.castShadow = true;

  const naveRoof = new THREE.Mesh(new THREE.ConeGeometry(5.2, 4.2, 4), darkStoneMat);
  naveRoof.rotation.y = Math.PI / 4;
  naveRoof.scale.set(0.92, 1.0, 1.65);
  naveRoof.position.set(0, 13.0, -1.2);

  // Central Slender Flèche Crossing Spire behind Westwork
  const fleche = new THREE.Mesh(new THREE.ConeGeometry(0.38, 6.2, 8), darkStoneMat);
  fleche.position.set(0, 17.5, -2.2);
  group.add(plinth, naveBody, naveRoof, fleche);

  // Side Aisles & Sculpted Flying Buttresses (`飞扶壁`) along both sides
  [-4.9, 4.9].forEach((sx) => {
    const aisle = new THREE.Mesh(createRoundedBoxGeo(2.2, 6.2, 8.2, 0.08, 1), stoneMat);
    aisle.position.set(sx, 3.4, -1.0);
    group.add(aisle);

    [-3.2, -0.8, 1.6].forEach((bz) => {
      addButtressPier(group, sx + Math.sign(sx) * 1.15, bz, 6.8, stoneMat, darkStoneMat);
      const flyer = new THREE.Mesh(createRoundedBoxGeo(1.5, 0.26, 0.28, 0.04, 1), darkStoneMat);
      flyer.position.set(sx + Math.sign(sx) * 0.35, 6.2, bz);
      flyer.rotation.z = Math.sign(sx) * -0.45;
      group.add(flyer);
    });
  });

  // 2. Sculpted Westwork Center Bay (`z = 3.8`): Triple Recessed Pointed Portals + Rose Window + Gable
  [-1.75, 1.75].forEach((bx) => {
    addButtressPier(group, bx, 4.05, 11.2, stoneMat, darkStoneMat);
  });

  // Triple Pointed-Arch Entrance Portals bathed in warm amber architectural uplights
  [-1.12, 0, 1.12].forEach((px, idx) => {
    const pw = idx === 1 ? 1.18 : 0.78;
    const ph = idx === 1 ? 2.9 : 2.35;
    const archGlow = new THREE.Mesh(new THREE.CapsuleGeometry(pw * 0.48, ph * 0.55, 6, 12), warmGoldMat);
    archGlow.scale.z = 0.32;
    archGlow.position.set(px, 0.65 + ph * 0.45, 3.86);
    const door = new THREE.Mesh(createRoundedBoxGeo(pw * 0.78, ph * 0.72, 0.14, 0.03, 1), doorOakMat);
    door.position.set(px, 0.6 + ph * 0.32, 3.92);
    const wimperg = new THREE.Mesh(new THREE.ConeGeometry(pw * 0.68, 1.45, 3), stoneMat);
    wimperg.rotation.y = Math.PI;
    wimperg.scale.z = 0.25;
    wimperg.position.set(px, ph + 1.05, 3.96);
    group.add(archGlow, door, wimperg);
  });

  // Grand Recessed Central Rose Window (`玫瑰花窗`) + Tall Triangular Gothic Gable + Tracery
  const roseRing = new THREE.Mesh(new THREE.TorusGeometry(1.48, 0.16, 10, 28), darkStoneMat);
  roseRing.position.set(0, 7.6, 3.86);
  const roseTex = createRoseWindowTexture();
  const roseGlass = new THREE.Mesh(
    new THREE.CircleGeometry(1.42, 28),
    new THREE.MeshStandardMaterial({
      map: roseTex,
      emissive: 0xffc670,
      emissiveMap: roseTex,
      emissiveIntensity: 1.35
    })
  );
  roseGlass.position.set(0, 7.6, 3.88);
  const centralGable = new THREE.Mesh(new THREE.ConeGeometry(2.55, 4.4, 3), stoneMat);
  centralGable.rotation.y = Math.PI;
  centralGable.scale.z = 0.28;
  centralGable.position.set(0, 12.2, 3.82);
  group.add(roseRing, roseGlass, centralGable);

  // Warm Golden Portal Floodlight Glow Sprites matching Photo 6
  if (haloTexture) {
    [-3.1, 0, 3.1].forEach((lx) => {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: haloTexture, color: 0xffb84d, transparent: true, opacity: 0.46, depthWrite: false })
      );
      sp.scale.set(5.2, 6.2, 1);
      sp.position.set(lx, 2.2, 4.65);
      group.add(sp);
    });
  }

  // 3. Symmetrical Twin Open-Work Gothic Spires (`x = ±3.35`)
  [-3.35, 3.35].forEach((tx) => {
    const spire = buildOpenworkGothicSpire(stoneMat, darkStoneMat, lancetMat, warmGoldMat, haloTexture);
    spire.position.set(tx, 0.5, 3.05);
    group.add(spire);
  });

  // 4. Strictly Symmetrical Glowing White Möbius Infinity Ribbon (`对称莫比乌斯环`) Wrapping BOTH Spires!
  const N = 160;
  const infPoints = [];
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    const ix = 5.15 * Math.cos(t);
    const iz = 3.05 + 1.95 * Math.sin(2 * t);
    const iy = 19.25; // strictly level so left & right loops are 100% symmetrical!
    infPoints.push(new THREE.Vector3(ix, iy, iz));
  }
  const infCurve = new THREE.CatmullRomCurve3(infPoints, true);

  // True twisted Möbius ribbon strip along the symmetric figure-8 path
  const mobVerts = [];
  const mobIndices = [];
  const halfW = 0.24;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    const t = u * Math.PI * 2;
    const p = infCurve.getPointAt(u % 1);
    const tan = infCurve.getTangentAt(u % 1).normalize();
    const up = new THREE.Vector3(0, 1, 0);
    const side = new THREE.Vector3().crossVectors(tan, up).normalize();
    const twist = t; // 360° smooth symmetric twist around closed loop
    const binorm = side.clone().multiplyScalar(Math.cos(twist)).addScaledVector(up, Math.sin(twist));
    mobVerts.push(
      p.x - binorm.x * halfW,
      p.y - binorm.y * halfW,
      p.z - binorm.z * halfW,
      p.x + binorm.x * halfW,
      p.y + binorm.y * halfW,
      p.z + binorm.z * halfW
    );
    if (i < N) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      mobIndices.push(a, b, c, b, d, c);
    }
  }
  const mobGeo = new THREE.BufferGeometry();
  mobGeo.setAttribute('position', new THREE.Float32BufferAttribute(mobVerts, 3));
  mobGeo.setIndex(mobIndices);
  mobGeo.computeVertexNormals();
  const mobRibbon = new THREE.Mesh(
    mobGeo,
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 3.1,
      roughness: 0.1,
      side: THREE.DoubleSide
    })
  );

  const infCore = new THREE.Mesh(
    new THREE.TubeGeometry(infCurve, 160, 0.11, 10, true),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 3.2,
      roughness: 0.08
    })
  );
  const infGlowSheath = new THREE.Mesh(
    new THREE.TubeGeometry(infCurve, 160, 0.25, 10, true),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.34,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  group.add(mobRibbon, infCore, infGlowSheath);

  // Positioned majestically on the leveled Grand Terrace (`y = 2.55, z = -33.5`)
  group.position.set(0, 2.55, -33.5);

  tagEditable(group, '⛪ 哥特双塔光环大教堂');
  tagInteractive(group, {
    type: 'decorToast',
    message: '⛪ 哥特双塔光环大教堂：镂空尖塔、飞扶壁与玫瑰花窗在暖金射灯下熠熠生辉，双塔顶端环绕着白色「∞」无限光环！'
  });

  return group;
}
