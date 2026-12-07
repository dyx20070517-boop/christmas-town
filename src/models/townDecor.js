import * as THREE from 'three';
import {
  createCandyStripeTexture,
  createCobbleSnowTexture,
  createPastelScarfTexture,
  createSparklingSnowTexture,
  createStarrySkyTexture
} from '../textures.js';
import { createFairyPineTree, mergeStaticMeshes, tagEditable, tagInteractive } from './helpers.js?v=202612071825';

export function createTownDecor(haloTexture, snowTexture) {
  const group = new THREE.Group();

  // Dynamic Switchable Sky Dome (Blue Night / Pink Sunset / Blue-Orange Sunset / Aurora / Golden Morning)
  const skyTex = createStarrySkyTexture();
  const skyDomeMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide });
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(260, 36, 24),
    skyDomeMat
  );
  group.add(skyDome);

  // Full moon / low sunset sun in the winter sky
  const moonMat = new THREE.MeshBasicMaterial({ color: 0xfff5d4 });
  const moon = new THREE.Mesh(new THREE.SphereGeometry(5.5, 24, 24), moonMat);
  moon.position.set(-45, 58, -85);
  group.add(moon);
  let moonHalo = null;
  if (haloTexture) {
    moonHalo = new THREE.Sprite(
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

  const skyMoodTexCache = { blueNight: skyTex };
  function buildSkyMoodTexture(moodKey) {
    if (skyMoodTexCache[moodKey]) return skyMoodTexCache[moodKey];
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 256);

    if (moodKey === 'pinkSunset') {
      // Dreamy Rose-Pink & Lavender Dusk (粉红晚霞)
      g.addColorStop(0.0, '#2a1b4a');
      g.addColorStop(0.32, '#7d3f7a');
      g.addColorStop(0.58, '#e37ba4');
      g.addColorStop(0.76, '#ffb6c8');
      g.addColorStop(1.0, '#ffd8c4');
    } else if (moodKey === 'blueOrangeSunset') {
      // Dramatic Cobalt-Blue & Fiery Tangerine-Orange Contrast Sunset (蓝橙撞色落日)
      g.addColorStop(0.0, '#0a1e5e');
      g.addColorStop(0.34, '#1b4a9c');
      g.addColorStop(0.54, '#5a6da8');
      g.addColorStop(0.72, '#ff7d32');
      g.addColorStop(0.88, '#ffab4c');
      g.addColorStop(1.0, '#ffcf70');
    } else if (moodKey === 'auroraNight') {
      // Emerald-Violet Northern Lights Winter Night (极光星夜)
      g.addColorStop(0.0, '#06132b');
      g.addColorStop(0.32, '#0d3b4c');
      g.addColorStop(0.55, '#1e8c78');
      g.addColorStop(0.75, '#4b3e7c');
      g.addColorStop(1.0, '#102042');
    } else {
      // Crisp Champagne-Gold Winter Sunrise (暖金晨雪)
      g.addColorStop(0.0, '#3a6eb5');
      g.addColorStop(0.38, '#7eb4e6');
      g.addColorStop(0.68, '#ffe0a8');
      g.addColorStop(1.0, '#fff3d6');
    }
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 256);

    // Soft painted twilight clouds
    for (let i = 0; i < 18; i++) {
      const cx = (i * 59) % 512;
      const cy = 112 + ((i * 23) % 72);
      const rx = 38 + (i % 4) * 18;
      const ry = 8 + (i % 3) * 5;
      const cg = ctx.createRadialGradient(cx, cy, 2, cx, cy, rx);
      const cloudCol =
        moodKey === 'pinkSunset'
          ? 'rgba(255,214,228,0.42)'
          : moodKey === 'blueOrangeSunset'
            ? i % 2 === 0 ? 'rgba(255,148,68,0.48)' : 'rgba(120,175,255,0.3)'
            : moodKey === 'auroraNight'
              ? 'rgba(110,255,205,0.28)'
              : 'rgba(255,248,225,0.42)';
      cg.addColorStop(0, cloudCol);
      cg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Gentle high-altitude stars for night/twilight moods
    if (moodKey !== 'goldenMorning') {
      ctx.fillStyle = 'rgba(255,252,240,0.75)';
      for (let s = 0; s < 140; s++) {
        const sx = (s * 97.3) % 512;
        const sy = (s * 41.7) % 105;
        ctx.fillRect(sx, sy, 1.4, 1.4);
      }
    }

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    skyMoodTexCache[moodKey] = tex;
    return tex;
  }

  function setSkyMood(moodKey) {
    skyDomeMat.map = buildSkyMoodTexture(moodKey);
    skyDomeMat.needsUpdate = true;
    if (moodKey === 'pinkSunset') {
      moon.position.set(-55, 26, -110);
      moonMat.color.setHex(0xffd2d8);
      if (moonHalo) { moonHalo.position.copy(moon.position); moonHalo.material.color.setHex(0xff9eb8); moonHalo.scale.set(42, 42, 1); }
    } else if (moodKey === 'blueOrangeSunset') {
      moon.position.set(48, 20, -112);
      moonMat.color.setHex(0xffa44a);
      if (moonHalo) { moonHalo.position.copy(moon.position); moonHalo.material.color.setHex(0xff7d2e); moonHalo.scale.set(52, 52, 1); }
    } else if (moodKey === 'auroraNight') {
      moon.position.set(-42, 56, -88);
      moonMat.color.setHex(0xd6fff2);
      if (moonHalo) { moonHalo.position.copy(moon.position); moonHalo.material.color.setHex(0x62f2c8); moonHalo.scale.set(34, 34, 1); }
    } else if (moodKey === 'goldenMorning') {
      moon.position.set(52, 42, -98);
      moonMat.color.setHex(0xfff5cc);
      if (moonHalo) { moonHalo.position.copy(moon.position); moonHalo.material.color.setHex(0xffe08a); moonHalo.scale.set(44, 44, 1); }
    } else {
      moon.position.set(-45, 58, -85);
      moonMat.color.setHex(0xfff5d4);
      if (moonHalo) { moonHalo.position.copy(moon.position); moonHalo.material.color.setHex(0xffe9a6); moonHalo.scale.set(28, 28, 1); }
    }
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

  // Realistic Cracked Sapphire-Blue Frozen Ice Lake with Irregular Snowy Frost Drifts (Image 3!)
  function createCrackedIceLakeTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');

    // Deep sapphire-cobalt to cerulean glacial ice gradient
    const g = ctx.createRadialGradient(256, 240, 28, 256, 256, 256);
    g.addColorStop(0.0, '#165aa4');
    g.addColorStop(0.45, '#2b7cc2');
    g.addColorStop(0.75, '#68b2e2');
    g.addColorStop(1.0, '#eef6ff');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle deep-water cloudy patches under the frozen surface
    for (let i = 0; i < 24; i++) {
      const px = 80 + ((i * 73) % 352);
      const py = 80 + ((i * 119) % 352);
      const rad = 28 + (i % 4) * 18;
      const cg = ctx.createRadialGradient(px, py, 2, px, py, rad);
      cg.addColorStop(0, i % 2 === 0 ? 'rgba(10,48,108,0.34)' : 'rgba(180,226,255,0.26)');
      cg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = cg;
      ctx.beginPath();
      ctx.arc(px, py, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp glowing ice pressure cracks spiderwebbing across the frozen lake!
    const cracks = [
      [[95, 110], [185, 195], [290, 228], [395, 290]],
      [[340, 72], [358, 175], [388, 278], [440, 345]],
      [[105, 368], [218, 355], [322, 312], [388, 278]],
      [[185, 195], [225, 290], [268, 395]]
    ];
    cracks.forEach((pts) => {
      ctx.strokeStyle = 'rgba(225,245,255,0.78)';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
      ctx.stroke();
      ctx.strokeStyle = 'rgba(12,48,96,0.35)';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x + 2, y + 2) : ctx.lineTo(x + 2, y + 2)));
      ctx.stroke();
    });

    // Organic irregular snow drifts & frosty snow patches encroaching around lake edges + center!
    for (let i = 0; i < 65; i++) {
      const a = (i / 65) * Math.PI * 2;
      const edgeR = 178 + Math.sin(i * 3.1) * 38 + Math.cos(i * 1.7) * 24;
      const sx = 256 + Math.cos(a) * edgeR;
      const sy = 256 + Math.sin(a) * edgeR;
      const sr = 24 + (i % 5) * 14;
      const sg = ctx.createRadialGradient(sx, sy, 2, sx, sy, sr);
      sg.addColorStop(0, 'rgba(255,255,255,0.95)');
      sg.addColorStop(0.65, 'rgba(242,248,255,0.65)');
      sg.addColorStop(1, 'rgba(242,248,255,0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }
    // Scattered wind-swept snow streaks across the ice surface (just like Image 3!)
    [
      [215, 295, 58, 22, -0.55],
      [355, 165, 42, 16, -0.35],
      [148, 225, 32, 14, 0.25]
    ].forEach(([cx, cy, rx, ry, rot]) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      const sg = ctx.createRadialGradient(0, 0, 2, 0, 0, rx);
      sg.addColorStop(0, 'rgba(255,255,255,0.92)');
      sg.addColorStop(0.6, 'rgba(240,248,255,0.48)');
      sg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const iceLakeTex = createCrackedIceLakeTexture();
  const pond = new THREE.Mesh(
    new THREE.CylinderGeometry(2.95, 2.95, 0.08, 36),
    new THREE.MeshPhysicalMaterial({
      map: iceLakeTex,
      roughness: 0.09,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08
    })
  );
  pond.scale.set(1.32, 1, 0.88);
  pond.position.set(6.5, 0.05, 7.2);
  pond.receiveShadow = true;
  tagEditable(pond, '⛸️ 裂纹蓝冰湖');
  group.add(pond);

  // Natural Organic Snow Cedar Groves: Varied Sparse & Dense Clusters, Tall, Medium & Low Saplings!
  const treeCoords = [
    // Dense left alpine copse (tall + medium + tiny sapling)
    [-16.4, -4.6, 6.2, 0.32],
    [-14.6, -3.4, 3.6, 0.36],
    [-17.2, -2.5, 2.1, 0.38],
    // Sparse mid-left clearing with one low bush cedar
    [-14.2, 3.4, 4.8, 0.33],
    [-13.0, 5.2, 1.85, 0.4],
    // Front-left cozy pair
    [-12.2, 8.8, 5.5, 0.31],
    [-10.4, 9.6, 2.6, 0.36],
    // Right dense towering pine grove
    [16.4, -4.4, 6.4, 0.31],
    [14.8, -2.8, 4.1, 0.35],
    [16.8, -1.6, 2.3, 0.38],
    // Mid-right sparse graceful pair
    [14.5, 3.2, 5.1, 0.32],
    [13.4, 4.9, 2.0, 0.39],
    // Front-right varied height duo
    [11.6, 9.4, 4.6, 0.34],
    [10.2, 10.6, 1.9, 0.38]
  ];
  treeCoords.forEach(([tx, tz, th, radRatio], idx) => {
    const pine = createFairyPineTree({
      height: th,
      radius: th * radRatio,
      layers: th > 4.8 ? 5 : th > 2.8 ? 4 : 3
    });
    pine.position.set(tx, 0, tz);
    tagEditable(pine, `🌲 阿尔卑斯雪松 #${idx + 1}`);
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
    tagEditable(lamp, `🏮 小镇维多利亚路灯 #${idx + 1}`);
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
  tagEditable(snowman1, '⛄ 小雪人 #1');
  const snowman2 = makeSnowman(-3.2, -4.4, 0.35);
  tagEditable(snowman2, '⛄ 小雪人 #2');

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
  tagEditable(mailbox, '📮 北极圣诞邮筒');
  group.add(mailbox);

  // =========================================================================
  // 4 ARTISAN NUTCRACKER MUSICIANS (Front Promenade -> Click to March Around Town!)
  // Instruments: 0 = Snare Drum, 1 = Golden Trumpet, 2 = Brass Cymbals, 3 = French Horn
  // Standing left-to-right (0 at leftmost, 3 at rightmost) so on trigger all 4 turn
  // LEFT in unison and march straight into single file with zero overlap!
  // =========================================================================
  const paradeGroup = new THREE.Group();
  const drumMat = new THREE.MeshStandardMaterial({ color: 0xf8ebcc, roughness: 0.38 });
  const drumRimMat = new THREE.MeshStandardMaterial({ color: 0xc2222d, roughness: 0.4 });
  const goldTrimMat = new THREE.MeshStandardMaterial({ color: 0xffd560, metalness: 0.85, roughness: 0.2 });
  const coatMat = new THREE.MeshStandardMaterial({ color: 0xc4232e, roughness: 0.42 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x1e3875, roughness: 0.58 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x171a26, roughness: 0.35 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xffd2b5, roughness: 0.55 });
  const gloveMat = new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.52 });
  const whiteHairMat = new THREE.MeshStandardMaterial({ color: 0xfff8f0, roughness: 0.85 });
  const cheekMat = new THREE.MeshStandardMaterial({ color: 0xf27b82, roughness: 0.6 });
  const dizzyStarMat = new THREE.MeshStandardMaterial({
    color: 0xffe46b,
    emissive: 0xffc83d,
    emissiveIntensity: 2.0,
    roughness: 0.25
  });

  const INSTRUMENT_NAMES = ['小军鼓', '金色小号', '铜钹', '金色圆号'];
  const musicians = [];

  for (let i = 0; i < 4; i++) {
    const soldier = new THREE.Group();
    // Standing order: idx 0 is leftmost (-1.65), idx 3 is rightmost (+1.65)
    const homePos = new THREE.Vector3(-1.65 + i * 1.1, 0, 7.15);
    soldier.position.copy(homePos);
    soldier.rotation.y = 0;

    // Articulated marching legs & glossy boots
    const makeLeg = (lx) => {
      const pivot = new THREE.Group();
      pivot.position.set(lx, 0.52, 0);
      const hip = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 8), pantsMat);
      const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.054, 0.26, 10), pantsMat);
      thigh.position.y = -0.13;
      const boot = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.066, 0.26, 10), bootMat);
      boot.position.y = -0.38;
      const toe = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.055, 5, 8), bootMat);
      toe.rotation.x = Math.PI / 2;
      toe.position.set(0, -0.475, 0.035);
      pivot.add(hip, thigh, boot, toe);
      soldier.add(pivot);
      return pivot;
    };
    const leftLeg = makeLeg(-0.085);
    const rightLeg = makeLeg(0.085);

    // Tailored uniform torso, smooth shoulder transition, gold epaulettes, belt & brass chest braids
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.185, 0.52, 16), coatMat);
    torso.position.y = 0.78;
    torso.castShadow = true;
    const shoulderCap = new THREE.Mesh(new THREE.SphereGeometry(0.178, 14, 10), coatMat);
    shoulderCap.scale.set(1.06, 0.48, 0.94);
    shoulderCap.position.y = 1.01;
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.115, 0.075, 14), goldTrimMat);
    collar.position.y = 1.06;
    const belt = new THREE.Mesh(new THREE.TorusGeometry(0.182, 0.028, 8, 16), bootMat);
    belt.rotation.x = Math.PI / 2;
    belt.position.y = 0.62;
    const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.065, 0.03), goldTrimMat);
    buckle.position.set(0, 0.62, 0.192);
    soldier.add(torso, shoulderCap, collar, belt, buckle);

    [-0.178, 0.178].forEach((ex) => {
      const ep = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 8), goldTrimMat);
      ep.scale.set(1.18, 0.46, 0.92);
      ep.position.set(ex, 1.035, 0);
      soldier.add(ep);
    });
    for (let b = 0; b < 3; b++) {
      const braid = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.026, 0.03), goldTrimMat);
      braid.position.set(0, 0.74 + b * 0.092, 0.18);
      soldier.add(braid);
    }

    // Sculpted head with eyes, rosy cheeks, mustache, goatee & plumed tall shako hat
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 12), skinMat);
    head.position.y = 1.19;
    [-0.048, 0.048].forEach((ex) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), bootMat);
      eye.position.set(ex, 1.22, 0.135);
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), cheekMat);
      cheek.position.set(ex * 1.4, 1.18, 0.125);
      soldier.add(eye, cheek);
    });
    const beard = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.125, 0.048), whiteHairMat);
    beard.position.set(0, 1.09, 0.135);
    const shako = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.145, 0.36, 14), bootMat);
    shako.position.y = 1.48;
    const shakoBand = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.022, 6, 14), goldTrimMat);
    shakoBand.rotation.x = Math.PI / 2;
    shakoBand.position.y = 1.34;
    const plume = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), goldTrimMat);
    plume.scale.set(0.8, 1.4, 0.8);
    plume.position.set(0, 1.71, 0.04);
    soldier.add(head, beard, shako, shakoBand, plume);

    // Cohesive articulated arms: flush shoulder ball -> upper arm -> elbow ball -> forearm -> gold cuff -> gloved hand!
    const makeArm = (side) => {
      const armRoot = new THREE.Group();
      armRoot.position.set(side * 0.182, 0.965, 0);

      const shoulderBall = new THREE.Mesh(new THREE.SphereGeometry(0.054, 10, 8), coatMat);
      armRoot.add(shoulderBall);

      const upperArm = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.042, 0.165, 10), coatMat);
      upperArm.position.set(side * 0.012, -0.082, 0.01);
      upperArm.rotation.z = side * 0.08;
      armRoot.add(upperArm);

      const elbowPos = new THREE.Vector3(side * 0.022, -0.162, 0.018);
      const elbowBall = new THREE.Mesh(new THREE.SphereGeometry(0.043, 10, 8), coatMat);
      elbowBall.position.copy(elbowPos);
      armRoot.add(elbowBall);

      const forearm = new THREE.Group();
      forearm.position.copy(elbowPos);

      const lowerSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.036, 0.155, 10), coatMat);
      lowerSleeve.position.set(0, -0.078, 0);
      const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.041, 0.032, 10), goldTrimMat);
      cuff.position.set(0, -0.155, 0);

      // Clean stylized white-gloved hand (palm + rounded fingers + inward thumb)
      const hand = new THREE.Group();
      hand.position.set(0, -0.195, 0);
      const palm = new THREE.Mesh(new THREE.SphereGeometry(0.039, 10, 8), gloveMat);
      palm.scale.set(0.88, 1.05, 0.72);
      const fingers = new THREE.Mesh(new THREE.CapsuleGeometry(0.022, 0.028, 4, 8), gloveMat);
      fingers.position.set(0, -0.03, 0.008);
      const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.022, 4, 6), gloveMat);
      thumb.position.set(-side * 0.028, -0.008, 0.022);
      thumb.rotation.z = side * 0.55;
      thumb.rotation.x = 0.35;
      hand.add(palm, fingers, thumb);

      forearm.add(lowerSleeve, cuff, hand);
      armRoot.add(forearm);
      armRoot.userData.forearm = forearm;
      armRoot.userData.hand = hand;
      return armRoot;
    };

    const leftArm = makeArm(-1);
    const rightArm = makeArm(1);
    soldier.add(leftArm, rightArm);

    const restPose = {
      lArmX: -0.22,
      lArmY: 0,
      lArmZ: 0.12,
      lForeX: -1.12,
      lForeY: 0.25,
      rArmX: -0.22,
      rArmY: 0,
      rArmZ: -0.12,
      rForeX: -1.12,
      rForeY: -0.25
    };

    if (i === 0) {
      // Instrument 0: Snare Drum + drumsticks gripped cleanly in the gloved hands!
      const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.16, 16), drumMat);
      drum.position.set(0, 0.68, 0.29);
      const rimTop = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.02, 6, 16), drumRimMat);
      rimTop.rotation.x = Math.PI / 2;
      rimTop.position.set(0, 0.76, 0.29);
      const rimBot = rimTop.clone();
      rimBot.position.y = 0.6;
      soldier.add(drum, rimTop, rimBot);

      const stickL = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.22, 6), drumMat);
      stickL.position.set(0.02, -0.09, 0.03);
      stickL.rotation.z = 0.28;
      stickL.rotation.x = 0.25;
      leftArm.userData.hand.add(stickL);

      const stickR = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.22, 6), drumMat);
      stickR.position.set(-0.02, -0.09, 0.03);
      stickR.rotation.z = -0.28;
      stickR.rotation.x = 0.25;
      rightArm.userData.hand.add(stickR);

      restPose.lArmX = -0.26;
      restPose.lArmZ = 0.12;
      restPose.lForeX = -1.18;
      restPose.lForeY = 0.28;
      restPose.rArmX = -0.26;
      restPose.rArmZ = -0.12;
      restPose.rForeX = -1.18;
      restPose.rForeY = -0.28;
    } else if (i === 1) {
      // Instrument 1: Golden Trumpet held cleanly up to lips by both gloved hands!
      const trumpet = new THREE.Group();
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.42, 8), goldTrimMat);
      tube.rotation.x = Math.PI / 2;
      tube.position.z = 0.21;
      const bell = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.14, 14, 1, true), goldTrimMat);
      bell.rotation.x = -Math.PI / 2;
      bell.position.z = 0.44;
      trumpet.add(tube, bell);
      trumpet.position.set(0, 1.13, 0.15);
      soldier.add(trumpet);

      restPose.lArmX = -0.95;
      restPose.lArmZ = 0.26;
      restPose.lForeX = -1.05;
      restPose.lForeY = 0.45;
      restPose.rArmX = -0.95;
      restPose.rArmZ = -0.26;
      restPose.rForeX = -1.05;
      restPose.rForeY = -0.45;
    } else if (i === 2) {
      // Instrument 2: Twin Brass Cymbals mounted cleanly onto the gloved hands!
      const cymGeo = new THREE.CylinderGeometry(0.145, 0.145, 0.014, 16);
      const cymL = new THREE.Mesh(cymGeo, goldTrimMat);
      cymL.rotation.z = Math.PI / 2;
      cymL.position.set(0.045, -0.02, 0.02);
      leftArm.userData.hand.add(cymL);

      const cymR = new THREE.Mesh(cymGeo, goldTrimMat);
      cymR.rotation.z = Math.PI / 2;
      cymR.position.set(-0.045, -0.02, 0.02);
      rightArm.userData.hand.add(cymR);

      restPose.lArmX = -0.35;
      restPose.lArmZ = 0.18;
      restPose.lForeX = -1.15;
      restPose.lForeY = 0.18;
      restPose.rArmX = -0.35;
      restPose.rArmZ = -0.18;
      restPose.rForeX = -1.15;
      restPose.rForeY = -0.18;
    } else {
      // Instrument 3: Coiled Golden French Horn cradled cleanly by both gloved hands!
      const horn = new THREE.Group();
      const coil = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.022, 8, 20), goldTrimMat);
      const hornBell = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.16, 14, 1, true), goldTrimMat);
      hornBell.rotation.z = 0.65;
      hornBell.position.set(0.14, -0.11, 0.04);
      horn.add(coil, hornBell);
      horn.position.set(0.06, 0.88, 0.25);
      horn.rotation.y = 0.28;
      soldier.add(horn);

      restPose.lArmX = -0.38;
      restPose.lArmZ = 0.14;
      restPose.lForeX = -1.12;
      restPose.lForeY = 0.42;
      restPose.rArmX = -0.32;
      restPose.rArmZ = -0.16;
      restPose.rForeX = -1.02;
      restPose.rForeY = -0.32;
    }

    leftArm.rotation.set(restPose.lArmX, restPose.lArmY, restPose.lArmZ);
    leftArm.userData.forearm.rotation.set(restPose.lForeX, restPose.lForeY, 0);
    rightArm.rotation.set(restPose.rArmX, restPose.rArmY, restPose.rArmZ);
    rightArm.userData.forearm.rotation.set(restPose.rForeX, restPose.rForeY, 0);

    // Spinning golden dizzy stars (shown above the last Nutcracker when the 20% slip gag triggers!)
    let dizzyGroup = null;
    if (i === 3) {
      dizzyGroup = new THREE.Group();
      dizzyGroup.position.set(0, 1.82, 0);
      dizzyGroup.visible = false;
      for (let s = 0; s < 3; s++) {
        const a = (s / 3) * Math.PI * 2;
        const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.045, 0), dizzyStarMat);
        star.position.set(Math.cos(a) * 0.22, 0, Math.sin(a) * 0.22);
        dizzyGroup.add(star);
      }
      soldier.add(dizzyGroup);
    }

    tagInteractive(soldier, {
      type: 'nutcrackerBand',
      label: `🎺 胡桃夹子乐手（${INSTRUMENT_NAMES[i]}）· 点击让他们向左转列队绕镇游行并演奏圣诞乐曲！`
    });
    paradeGroup.add(soldier);
    musicians.push({
      mesh: soldier,
      homePos,
      leftLeg,
      rightLeg,
      leftArm,
      rightArm,
      restPose,
      dizzyGroup,
      instrumentIdx: i
    });
  }
  group.add(paradeGroup);

  // Smooth CLOCKWISE scenic loop route around the entire Christmas Town:
  // Starts heading LEFT (-X) directly from their front promenade line (zero overlap!),
  // loops around Cozy Cabin -> European Village Promenade -> Gingerbread House,
  // and threads cleanly BETWEEN the Gingerbread House (z ~ 3.3) and Ice Pond (z ~ 4.82) — NEVER stepping on the ice!
  const paradeCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(-1.65, 0, 7.15),
      new THREE.Vector3(-5.8, 0, 6.75),
      new THREE.Vector3(-10.0, 0, 3.2),
      new THREE.Vector3(-10.2, 0, -2.8),
      new THREE.Vector3(-4.8, 0, -7.8),
      new THREE.Vector3(4.2, 0, -7.6),
      new THREE.Vector3(10.2, 0, -2.6),
      new THREE.Vector3(9.6, 0, 2.75),
      new THREE.Vector3(5.8, 0, 4.15), // Clean snowy corridor between Gingerbread House & Ice Pond!
      new THREE.Vector3(2.2, 0, 5.95), // Wraps safely west of Ice Pond (pond x_min = 2.86)
      new THREE.Vector3(1.65, 0, 7.15),
      new THREE.Vector3(0.0, 0, 7.15) // Keeps front promenade straight so all 4 stand directly on the curve!
    ],
    true
  );

  const totalCurveLen = paradeCurve.getLength();
  const homeSpacingU = 1.1 / totalCurveLen;

  const paradeState = {
    active: false,
    elapsed: 0,
    duration: 24.0,
    onComplete: null,
    slipActive: false,
    slipStartTime: 0,
    slipU: -1
  };

  function startParade(durationSec = 24.0, onComplete = null) {
    paradeState.active = true;
    paradeState.elapsed = 0;
    paradeState.duration = durationSec;
    paradeState.onComplete = onComplete;
    // 20% random probability at ANY location along the march (10%..74%),
    // always guaranteeing enough time to sprint back into formation before the music ends!
    paradeState.slipActive = Math.random() < 0.2;
    paradeState.slipStartTime = durationSec * (0.1 + Math.random() * 0.64);
    paradeState.slipU = -1;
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

  // 4 Artisan Chocolate Cake Pop Bouquets (Image 2's 4 circled flavors: Chocolate, Red Velvet, Oreo, Peanut Butter!)
  function createCakePopBouquet(flavor) {
    const bq = new THREE.Group();
    const stickMat = new THREE.MeshStandardMaterial({ color: 0xfbf8f2, roughness: 0.45 });
    const darkChoc = new THREE.MeshStandardMaterial({ color: 0x3b1f14, roughness: 0.28, metalness: 0.08 });
    const milkChoc = new THREE.MeshStandardMaterial({ color: 0x5c301c, roughness: 0.3, metalness: 0.06 });
    const whiteCream = new THREE.MeshStandardMaterial({ color: 0xfff5e4, roughness: 0.32 });
    const redCrumb = new THREE.MeshStandardMaterial({ color: 0xb81d28, roughness: 0.72 });
    const peanutGold = new THREE.MeshStandardMaterial({ color: 0xd99242, roughness: 0.42 });
    const oreoDark = new THREE.MeshStandardMaterial({ color: 0x1f1918, roughness: 0.75 });

    const pops = [
      [0, 1.98, 0, 0, 0],
      [-0.42, 1.56, 0.16, 0.24, 0.06],
      [0.42, 1.54, -0.1, -0.24, -0.05]
    ];
    pops.forEach(([px, py, pz, rz, rx]) => {
      const one = new THREE.Group();
      one.rotation.set(rx, 0, rz);
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.052, py, 10), stickMat);
      stick.position.y = py * 0.5;
      one.add(stick);

      const baseMat =
        flavor === 'chocolate'
          ? darkChoc
          : flavor === 'peanutButter'
            ? milkChoc
            : whiteCream;
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 14), baseMat);
      ball.position.y = py + 0.22;
      ball.castShadow = true;
      one.add(ball);

      // Flavor-specific drizzled ribbons, crumbs & mini Oreo toppers!
      if (flavor === 'chocolate') {
        for (let r = 0; r < 3; r++) {
          const drizz = new THREE.Mesh(new THREE.TorusGeometry(0.34 - r * 0.06, 0.024, 6, 18), milkChoc);
          drizz.rotation.x = Math.PI / 2 + 0.35;
          drizz.position.y = py + 0.22 + r * 0.08;
          one.add(drizz);
        }
      } else if (flavor === 'redVelvet') {
        for (let c = 0; c < 14; c++) {
          const a = c * 2.39996;
          const el = 0.2 + (c / 14) * 1.1;
          const crumb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.052, 0), redCrumb);
          crumb.position.set(
            Math.cos(a) * Math.cos(el) * 0.36,
            py + 0.22 + Math.sin(el) * 0.36,
            Math.sin(a) * Math.cos(el) * 0.36
          );
          one.add(crumb);
        }
      } else if (flavor === 'oreo') {
        // Dark Oreo cookie crumbles + mini round Oreo cookie perched on top!
        for (let c = 0; c < 10; c++) {
          const a = c * 2.39996;
          const el = 0.25 + (c / 10) * 0.9;
          const crumb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.044, 0), oreoDark);
          crumb.position.set(
            Math.cos(a) * Math.cos(el) * 0.36,
            py + 0.22 + Math.sin(el) * 0.36,
            Math.sin(a) * Math.cos(el) * 0.36
          );
          one.add(crumb);
        }
        const miniOreo = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.075, 14), oreoDark);
        miniOreo.rotation.z = 0.42;
        miniOreo.position.set(0.08, py + 0.56, 0.06);
        one.add(miniOreo);
      } else {
        // Peanut Butter drizzle swirls + crunchy roasted peanut chunks!
        for (let r = 0; r < 2; r++) {
          const swirl = new THREE.Mesh(new THREE.TorusGeometry(0.35 - r * 0.07, 0.024, 6, 18), peanutGold);
          swirl.rotation.x = Math.PI / 2 - 0.3;
          swirl.position.y = py + 0.24 + r * 0.09;
          one.add(swirl);
        }
        for (let c = 0; c < 10; c++) {
          const a = c * 2.1;
          const nut = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.055, 0.06), peanutGold);
          nut.position.set(Math.cos(a) * 0.2, py + 0.52 + (c % 2) * 0.03, Math.sin(a) * 0.2);
          one.add(nut);
        }
      }

      // Soft dusting of winter snow on top of the bouquet
      const snowDust = new THREE.Mesh(new THREE.SphereGeometry(0.14, 8, 6), snowMat);
      snowDust.scale.set(1.2, 0.28, 1.0);
      snowDust.position.set(-0.08, py + 0.57, 0);
      one.add(snowDust);

      bq.add(one);
    });
    return bq;
  }

  [
    [3.8, -5.2, 'chocolate', '🍫 巧克力蛋糕棒棒糖'],
    [5.1, -4.4, 'redVelvet', '❤️ 红丝绒蛋糕棒棒糖'],
    [-4.2, -6.2, 'oreo', '🍪 奥利奥蛋糕棒棒糖'],
    [-5.6, -5.0, 'peanutButter', '🥜 花生酱蛋糕棒棒糖']
  ].forEach(([lx, lz, flavor, label]) => {
    const bq = createCakePopBouquet(flavor);
    bq.position.set(lx, 0, lz);
    tagEditable(bq, label);
    tagInteractive(bq, { type: 'decorToast', message: `${label}：手工淋面蛋糕棒棒糖，点缀冬日微雪！` });
    group.add(bq);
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

  // Fresh wind-blown snow flecks settling & accumulating on the ground as snow falls!
  const SETTLED_SNOW_COUNT = 850;
  const settledSnowPos = new Float32Array(SETTLED_SNOW_COUNT * 3);
  for (let i = 0; i < SETTLED_SNOW_COUNT; i++) {
    const r = Math.sqrt(Math.random()) * 26;
    const a = Math.random() * Math.PI * 2;
    settledSnowPos[i * 3] = Math.cos(a) * r;
    settledSnowPos[i * 3 + 1] = 0.045;
    settledSnowPos[i * 3 + 2] = Math.sin(a) * r;
  }
  const settledSnowGeo = new THREE.BufferGeometry();
  settledSnowGeo.setAttribute('position', new THREE.BufferAttribute(settledSnowPos, 3));
  const settledSnowPoints = new THREE.Points(
    settledSnowGeo,
    new THREE.PointsMaterial({
      map: snowTexture,
      color: 0xffffff,
      size: 0.24,
      transparent: true,
      opacity: 0.78,
      depthWrite: false
    })
  );
  group.add(settledSnowPoints);
  let settledCursor = 0;

  let snowUploadAccum = 0;

  function update(dt, elapsed) {
    snowUploadAccum += dt;
    if (snowUploadAccum >= 0.032) {
      const stepDt = snowUploadAccum;
      snowUploadAccum = 0;
      const arr = snowGeo.attributes.position.array;
      const mult = heavySnow ? 1.85 : 1.0;
      // Gentle undulating winter breeze sweeping snow diagonally across the town
      const windX = (0.85 + Math.sin(elapsed * 0.42) * 0.65 + Math.sin(elapsed * 1.1) * 0.28) * mult;
      const windZ = (0.3 + Math.cos(elapsed * 0.36) * 0.38) * mult;
      let landedAny = false;

      for (let i = 0; i < snowCount; i++) {
        const i3 = i * 3;
        arr[i3 + 1] -= stepDt * snowSpeeds[i] * mult;
        arr[i3] += (windX + Math.sin(elapsed * 0.9 + i) * 0.28) * stepDt;
        arr[i3 + 2] += (windZ + Math.cos(elapsed * 0.7 + i) * 0.22) * stepDt;

        // Wrap horizontally if blown far past town bounds
        if (arr[i3] > 32) arr[i3] = -32;
        else if (arr[i3] < -32) arr[i3] = 32;
        if (arr[i3 + 2] > 32) arr[i3 + 2] = -32;
        else if (arr[i3 + 2] < -32) arr[i3 + 2] = 32;

        // When a snowflake lands on the ground, deposit a fresh sparkling snow fleck on the surface!
        if (arr[i3 + 1] <= 0.06) {
          const sx = arr[i3];
          const sz = arr[i3 + 2];
          if (sx * sx + sz * sz < 28 * 28) {
            const s3 = settledCursor * 3;
            settledSnowPos[s3] = sx;
            settledSnowPos[s3 + 1] = 0.045 + (settledCursor % 3) * 0.012;
            settledSnowPos[s3 + 2] = sz;
            settledCursor = (settledCursor + 1) % SETTLED_SNOW_COUNT;
            landedAny = true;
          }
          arr[i3 + 1] = 22 + Math.random() * 2;
        }
      }
      snowGeo.attributes.position.needsUpdate = true;
      if (landedAny) {
        settledSnowGeo.attributes.position.needsUpdate = true;
      }
    }

    snowman1.rotation.z = Math.sin(elapsed * 1.4) * 0.03;
    snowman2.rotation.z = Math.cos(elapsed * 1.4) * 0.03;

    // Animate 4-instrument Nutcracker Marching Band Parade!
    // All 4 turn LEFT (-PI/2) in place without overlapping, march clockwise around town
    // (threading cleanly between Gingerbread House and Ice Pond), and the last musician
    // has a 20% random chance to slip, realize he fell behind, and sprint to catch up!
    if (paradeState.active) {
      paradeState.elapsed += dt;
      const p = Math.min(1, paradeState.elapsed / paradeState.duration);
      const marchSpeed = elapsed * 12.566; // 120 BPM sync!

      const turnStartEnd = 0.05;
      const turnBackStart = 0.95;

      musicians.forEach((m, idx) => {
        const rp = m.restPose;
        const fileOffset = idx * homeSpacingU;
        const loopT = THREE.MathUtils.clamp((p - turnStartEnd) / (turnBackStart - turnStartEnd), 0, 1);
        const normalU = (loopT - fileOffset + 1) % 1;

        m.mesh.rotation.x = 0;
        m.mesh.rotation.z = 0;
        if (m.dizzyGroup) m.dizzyGroup.visible = false;

        let activeU = normalU;
        let strideMult = 1.0;
        let slipStage = 'none'; // 'footSlip' | 'buttDrop' | 'dizzySit' | 'standUp' | 'sprint'
        let stageT = 0;

        // 20% Random Natural Slip -> Sit Dizzy (Stars) -> Stand Up (Stars Gone) -> Sprint Catch-Up
        // Hard-clamped to finish BEFORE turnBackStart so he ALWAYS returns before the music ends!
        const turnBackTime = paradeState.duration * turnBackStart;
        const maxCatchUpEnd = turnBackTime - 0.45;
        if (idx === 3 && paradeState.slipActive && p > turnStartEnd + 0.01 && paradeState.elapsed < maxCatchUpEnd) {
          const slipDt = paradeState.elapsed - paradeState.slipStartTime;
          const totalGagEnd = Math.min(paradeState.slipStartTime + 4.85, maxCatchUpEnd);
          const sprintStart = Math.min(paradeState.slipStartTime + 2.35, totalGagEnd - 1.15);
          const standStart = Math.min(paradeState.slipStartTime + 1.75, sprintStart - 0.35);
          const sitStart = Math.min(paradeState.slipStartTime + 0.65, standStart - 0.45);
          const dropStart = Math.min(paradeState.slipStartTime + 0.32, sitStart - 0.22);

          if (slipDt >= 0 && paradeState.elapsed < totalGagEnd) {
            if (paradeState.slipU < 0) {
              paradeState.slipU = normalU;
            }
            const tNow = paradeState.elapsed;
            if (tNow < dropStart) {
              // Beat 1: One foot slips forward, torso tips back, arms fly up!
              slipStage = 'footSlip';
              stageT = THREE.MathUtils.clamp((tNow - paradeState.slipStartTime) / Math.max(0.01, dropStart - paradeState.slipStartTime), 0, 1);
              activeU = (paradeState.slipU + stageT * 0.005) % 1;
            } else if (tNow < sitStart) {
              // Beat 2: Both legs slide forward & he lands squarely on his bottom!
              slipStage = 'buttDrop';
              stageT = THREE.MathUtils.clamp((tNow - dropStart) / Math.max(0.01, sitStart - dropStart), 0, 1);
              activeU = (paradeState.slipU + 0.005 + stageT * 0.003) % 1;
            } else if (tNow < standStart) {
              // Beat 3: Sitting on the snow feeling dizzy with orbiting golden stars!
              slipStage = 'dizzySit';
              stageT = THREE.MathUtils.clamp((tNow - sitStart) / Math.max(0.01, standStart - sitStart), 0, 1);
              activeU = (paradeState.slipU + 0.008) % 1;
            } else if (tNow < sprintStart) {
              // Beat 4: Scrambles back up (stars vanish!) & realizes the band marched ahead!
              slipStage = 'standUp';
              stageT = THREE.MathUtils.clamp((tNow - standStart) / Math.max(0.01, sprintStart - standStart), 0, 1);
              activeU = (paradeState.slipU + 0.008) % 1;
            } else {
              // Beat 5: Fast lean-forward catch-up sprint guaranteed to reach exact #4 slot before music ends!
              slipStage = 'sprint';
              strideMult = 2.45;
              stageT = THREE.MathUtils.clamp((tNow - sprintStart) / Math.max(0.01, totalGagEnd - sprintStart), 0, 1);
              const ease = stageT < 0.5 ? 2 * stageT * stageT : 1 - Math.pow(-2 * stageT + 2, 2) / 2;
              const startU = (paradeState.slipU + 0.008) % 1;
              let deltaU = normalU - startU;
              if (deltaU < 0) deltaU += 1;
              activeU = (startU + deltaU * ease) % 1;
            }
          }
        }

        const curvePos = paradeCurve.getPointAt(activeU);
        const curveTan = paradeCurve.getTangentAt(activeU);
        const heading = Math.atan2(curveTan.x, curveTan.z);

        // Reset temporary leg splay
        m.leftLeg.rotation.z = 0;
        m.rightLeg.rotation.z = 0;

        if (p < turnStartEnd) {
          // Crisp in-place LEFT TURN (0 -> -PI/2) with ZERO overlapping!
          const k = p / turnStartEnd;
          const ease = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          m.mesh.position.copy(m.homePos);
          m.mesh.rotation.y = THREE.MathUtils.lerp(0, -Math.PI / 2, ease);
        } else if (p < turnBackStart) {
          if (slipStage === 'footSlip') {
            const ease = stageT * stageT;
            m.mesh.position.copy(curvePos);
            m.mesh.position.y = 0.05 * Math.sin(stageT * Math.PI);
            m.mesh.rotation.y = heading;
            m.mesh.rotation.x = -0.38 * ease; // leans back as right foot shoots out!
            m.mesh.rotation.z = 0.1 * ease;
          } else if (slipStage === 'buttDrop') {
            const fallEase = stageT * stageT;
            const bounce = stageT > 0.72 ? Math.sin(((stageT - 0.72) / 0.28) * Math.PI) * 0.065 : 0;
            m.mesh.position.copy(curvePos);
            m.mesh.position.y = THREE.MathUtils.lerp(0.02, -0.34, fallEase) + bounce;
            m.mesh.rotation.y = heading;
            m.mesh.rotation.x = THREE.MathUtils.lerp(-0.38, -0.24, fallEase);
            m.mesh.rotation.z = THREE.MathUtils.lerp(0.1, 0.04, fallEase);
          } else if (slipStage === 'dizzySit') {
            m.mesh.position.copy(curvePos);
            m.mesh.position.y = -0.34;
            m.mesh.rotation.y = heading;
            m.mesh.rotation.x = -0.22 + Math.cos(elapsed * 6.5) * 0.07;
            m.mesh.rotation.z = Math.sin(elapsed * 6.5) * 0.15;
            if (m.dizzyGroup) {
              m.dizzyGroup.visible = true;
              m.dizzyGroup.rotation.y = elapsed * 5.8;
            }
          } else if (slipStage === 'standUp') {
            // Stars disappear immediately as he gets up!
            const riseK = Math.min(1, stageT / 0.5);
            const riseEase = 1 - Math.pow(1 - riseK, 2);
            const lookK = Math.max(0, (stageT - 0.5) / 0.5);
            m.mesh.position.copy(curvePos);
            m.mesh.position.y = THREE.MathUtils.lerp(-0.34, 0, riseEase) + Math.sin(lookK * Math.PI) * 0.09;
            m.mesh.rotation.x = THREE.MathUtils.lerp(-0.22, 0.08, riseEase);
            m.mesh.rotation.y = heading + Math.sin(lookK * Math.PI * 2.5) * 0.55;
          } else {
            const inSprint = slipStage === 'sprint';
            m.mesh.position.copy(curvePos);
            m.mesh.position.y = Math.abs(Math.sin(marchSpeed * strideMult + idx * 0.7)) * (inSprint ? 0.11 : 0.065);
            m.mesh.rotation.y = heading;
            if (inSprint) {
              m.mesh.rotation.x = 0.24 * Math.sin(Math.min(1, stageT * 4) * (Math.PI / 2)) * (1 - Math.max(0, (stageT - 0.85) / 0.15));
            }
          }
        } else {
          // Crisp in-place RIGHT TURN (-PI/2 -> 0) back to face the viewer at exact home spots!
          const k = (p - turnBackStart) / (1 - turnBackStart);
          const ease = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          m.mesh.position.lerpVectors(curvePos, m.homePos, ease);
          m.mesh.position.y = 0;
          m.mesh.rotation.y = THREE.MathUtils.lerp(-Math.PI / 2, 0, ease);
        }

        // Crisp rhythmic marching legs & clip-free instrument playing animations
        if (slipStage === 'footSlip') {
          // Right foot slips far forward, left leg trails behind, arms windmill up!
          m.rightLeg.rotation.x = THREE.MathUtils.lerp(0, -1.18, stageT);
          m.leftLeg.rotation.x = THREE.MathUtils.lerp(0, 0.35, stageT);
          m.leftArm.rotation.set(THREE.MathUtils.lerp(rp.lArmX, -2.2, stageT), 0, THREE.MathUtils.lerp(rp.lArmZ, 0.72, stageT));
          m.rightArm.rotation.set(THREE.MathUtils.lerp(rp.rArmX, -2.1, stageT), 0, THREE.MathUtils.lerp(rp.rArmZ, -0.72, stageT));
        } else if (slipStage === 'buttDrop') {
          // Both legs shoot forward into a seated V-shape as his bottom hits the snow
          m.rightLeg.rotation.x = THREE.MathUtils.lerp(-1.18, -1.46, stageT);
          m.leftLeg.rotation.x = THREE.MathUtils.lerp(0.35, -1.42, stageT);
          m.leftLeg.rotation.z = -0.16 * stageT;
          m.rightLeg.rotation.z = 0.16 * stageT;
          m.leftArm.rotation.set(-1.85, 0, 0.55);
          m.rightArm.rotation.set(-1.85, 0, -0.55);
        } else if (slipStage === 'dizzySit') {
          // Sitting on bottom, legs stretched forward wiggling slightly, arms dazed
          m.leftLeg.rotation.x = -1.44 + Math.sin(elapsed * 8) * 0.08;
          m.rightLeg.rotation.x = -1.44 - Math.sin(elapsed * 8) * 0.08;
          m.leftLeg.rotation.z = -0.16;
          m.rightLeg.rotation.z = 0.16;
          m.leftArm.rotation.set(-0.65 + Math.sin(elapsed * 6) * 0.12, 0, 0.38);
          m.rightArm.rotation.set(-0.65 - Math.sin(elapsed * 6) * 0.12, 0, -0.38);
        } else if (slipStage === 'standUp') {
          const riseK = Math.min(1, stageT / 0.5);
          m.leftLeg.rotation.x = THREE.MathUtils.lerp(-1.44, 0, riseK);
          m.rightLeg.rotation.x = THREE.MathUtils.lerp(-1.44, 0, riseK);
          m.leftLeg.rotation.z = -0.16 * (1 - riseK);
          m.rightLeg.rotation.z = 0.16 * (1 - riseK);
          m.leftArm.rotation.set(THREE.MathUtils.lerp(-0.65, -1.55, riseK), 0, 0.38);
          m.rightArm.rotation.set(THREE.MathUtils.lerp(-0.65, -1.55, riseK), 0, -0.38);
        } else if (p < turnStartEnd || p >= turnBackStart) {
          const step = Math.sin(marchSpeed * 1.1) * 0.24;
          m.leftLeg.rotation.x = step;
          m.rightLeg.rotation.x = -step;
          m.leftArm.rotation.set(rp.lArmX, rp.lArmY, rp.lArmZ);
          m.rightArm.rotation.set(rp.rArmX, rp.rArmY, rp.rArmZ);
        } else {
          const inSprint = slipStage === 'sprint';
          const stride = Math.sin(marchSpeed * strideMult + idx * 0.6) * (inSprint ? 0.88 : 0.52);
          m.leftLeg.rotation.x = stride;
          m.rightLeg.rotation.x = -stride;

          if (inSprint) {
            m.leftArm.rotation.set(rp.lArmX - stride * 0.65, rp.lArmY, rp.lArmZ + 0.12);
            m.rightArm.rotation.set(rp.rArmX + stride * 0.65, rp.rArmY, rp.rArmZ - 0.12);
          } else if (m.instrumentIdx === 0) {
            m.leftArm.rotation.set(rp.lArmX + Math.sin(marchSpeed * 2) * 0.22, rp.lArmY, rp.lArmZ);
            m.rightArm.rotation.set(rp.rArmX - Math.sin(marchSpeed * 2) * 0.22, rp.rArmY, rp.rArmZ);
          } else if (m.instrumentIdx === 2) {
            const clash = Math.abs(Math.sin(marchSpeed * 0.5));
            m.leftArm.rotation.set(rp.lArmX, rp.lArmY - 0.28 * clash, rp.lArmZ);
            m.rightArm.rotation.set(rp.rArmX, rp.rArmY + 0.28 * clash, rp.rArmZ);
          } else {
            m.leftArm.rotation.set(rp.lArmX, rp.lArmY, rp.lArmZ);
            m.rightArm.rotation.set(rp.rArmX, rp.rArmY, rp.rArmZ);
            m.mesh.rotation.z = Math.sin(marchSpeed * 0.5 + idx) * 0.055;
          }
        }
      });

      if (p >= 1) {
        paradeState.active = false;
        musicians.forEach((m) => {
          const rp = m.restPose;
          m.mesh.position.copy(m.homePos);
          m.mesh.rotation.set(0, 0, 0);
          m.leftLeg.rotation.x = 0;
          m.rightLeg.rotation.x = 0;
          m.leftArm.rotation.set(rp.lArmX, rp.lArmY, rp.lArmZ);
          m.rightArm.rotation.set(rp.rArmX, rp.rArmY, rp.rArmZ);
          if (m.dizzyGroup) m.dizzyGroup.visible = false;
        });
        if (paradeState.onComplete) paradeState.onComplete();
      }
    }
  }

  return {
    group,
    toggleSnow,
    setSkyMood,
    startParade,
    paradeState,
    update
  };
}
