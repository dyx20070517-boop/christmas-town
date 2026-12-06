import * as THREE from 'three';
import { tagInteractive } from './helpers.js';

const PARTICLE_COUNT = 18000;

const VS_PARTICLE = `
  attribute float aSize;
  attribute vec3 aColor;
  attribute vec3 aSpherePos;
  attribute float aType;

  uniform float uTime;
  uniform float uExplosion;
  uniform float uBeat;
  uniform float uPointScale;

  varying vec3 vColor;
  varying float vType;

  void main() {
    vType = aType;
    float t = clamp(uExplosion, 0.0, 1.0);
    float ease = 1.0 - pow(1.0 - t, 3.0);
    vec3 warmColor = vec3(1.0, 0.85, 0.4);
    vColor = mix(aColor, warmColor, ease * 0.25);
    vec3 finalPos = mix(position, aSpherePos, ease);

    float idleBreath = 1.0 + sin(uTime * 0.5 + position.y * 0.45) * 0.04;
    float beatScale = 1.0;
    if (t < 0.2) beatScale += uBeat * 0.15 * (1.0 - t * 3.0);
    if (aType > 0.5) beatScale += uBeat * 0.2;

    vec4 mvPosition = modelViewMatrix * vec4(finalPos * beatScale * idleBreath, 1.0);
    float s = aSize * idleBreath;
    if (aType > 0.5) s *= (1.0 + uBeat * 0.5);
    gl_PointSize = clamp(s * (uPointScale / max(1.0, -mvPosition.z)), 1.5, 48.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FS_PARTICLE = `
  uniform float uTime;
  uniform float uBeat;
  varying vec3 vColor;
  varying float vType;

  void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    float dist = length(coord);
    if (dist > 0.5) discard;

    vec3 color = vColor;
    float alpha = 1.0;
    if (vType > 0.5) {
      float flash = 0.5 + 0.5 * sin(uTime * 5.0 + vType * 10.0);
      color += vec3(0.5) * flash * uBeat * 2.0;
      alpha = smoothstep(0.5, 0.0, dist);
    } else {
      alpha = smoothstep(0.5, 0.15, dist) * 0.88;
    }
    gl_FragColor = vec4(color, alpha);
  }
`;

function hexRgb(v) {
  return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
}

function makeGroundGlowTexture(style) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(256, 256, 4, 256, 256, 256);
  if (style === 'cny') {
    g.addColorStop(0.0, 'rgba(255, 50, 0, 0.42)');
    g.addColorStop(0.28, 'rgba(255, 215, 0, 0.22)');
    g.addColorStop(0.62, 'rgba(200, 0, 0, 0.07)');
    g.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  } else {
    g.addColorStop(0.0, 'rgba(255, 215, 0, 0.42)');
    g.addColorStop(0.28, 'rgba(34, 139, 34, 0.22)');
    g.addColorStop(0.62, 'rgba(0, 100, 0, 0.07)');
    g.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCircularPhotoTexture(img, ringHex = '#ffffff') {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, size, size);

  ctx.save();
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2 - 6, 0, Math.PI * 2);
  ctx.closePath();
  ctx.clip();

  const side = Math.min(img.width, img.height);
  const sx = (img.width - side) / 2;
  const sy = (img.height - side) / 2;
  ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
  ctx.restore();

  ctx.strokeStyle = ringHex;
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2 - 6, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Full Three.js port of 圣诞树2.0.py inside the Christmas Tree Photo World!
 * Centered at (-160, 0, 0) in world space.
 */
export function createParticlePhotoTreeWorld(snowTexture) {
  const root = new THREE.Group();
  root.position.set(-160, 0, 0);

  // World scale factor (圣诞树2.0 uses height=70 -> scaled 0.14 => ~9.8 units tall!)
  const S = 0.14;
  let treeHeight = 70;
  let style = 'xmas'; // 'xmas' | 'cny'
  let rotationSpeed = 0.0025;
  let targetExplosion = 0;
  let explosion = 0;
  let prevTargetExplosion = 0;
  let beatValue = 0;
  let beatSense = 1.0;
  let demoMode = false;
  let handActive = false;
  let handTargetRotY = 0;
  let handTargetTiltX = 0;
  let highlightedPhotoIdx = null;
  let grabbedPhotoIdx = null;

  // Enclosed atmospheric dome so 圣诞树2.0 background themes ('black', 'deep', 'warm', 'aurora', 'china') render authentically!
  const BG_PALETTES = {
    black: ['#040508', '#000000'],
    deep: ['#1a1a2e', '#04050c'],
    warm: ['#2e1a1a', '#0f0505'],
    aurora: ['#0f2027', '#203a43', '#2c5364'],
    china: ['#4a0000', '#1a0000']
  };
  let bgKey = 'deep';

  function makeBgDomeTex(key) {
    const stops = BG_PALETTES[key] || BG_PALETTES.deep;
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(256, 256, 10, 256, 256, 360);
    stops.forEach((col, i) => g.addColorStop(i / Math.max(1, stops.length - 1), col));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  const bgDomeMat = new THREE.MeshBasicMaterial({
    map: makeBgDomeTex(bgKey),
    side: THREE.BackSide,
    depthWrite: false
  });
  const bgDome = new THREE.Mesh(new THREE.SphereGeometry(28, 32, 24), bgDomeMat);
  bgDome.position.y = 4.5;
  root.add(bgDome);

  // Rotating tree container
  const treePivot = new THREE.Group();
  root.add(treePivot);

  // 1. 18,000-Particle Shader Christmas Tree
  const uniforms = {
    uTime: { value: 0 },
    uExplosion: { value: 0 },
    uBeat: { value: 0 },
    uPointScale: { value: 52.0 }
  };

  let particlePoints = null;
  let basePositions = null;
  let baseColors = null;
  let colorAttr = null;

  function buildParticles() {
    if (particlePoints) {
      treePivot.remove(particlePoints);
      particlePoints.geometry.dispose();
    }
    const h = treeHeight;
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const spherePos = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const types = new Float32Array(PARTICLE_COUNT);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const y = (i / PARTICLE_COUNT) * h;
      const rBase = (1 - y / h) * (h * 0.4);
      const angle = i * 0.2;
      const r = rBase * Math.sqrt(Math.random());
      positions[i * 3] = Math.cos(angle) * r * S;
      positions[i * 3 + 1] = (y + 2.0) * S;
      positions[i * 3 + 2] = Math.sin(angle) * r * S;

      const spiralAngle = angle + (y / h) * 3.0 + Math.random() * 0.8;
      const spiralR = (30 + Math.random() * 45 + (y / h) * 15) * S;
      const spiralY = ((Math.random() - 0.3) * 50 + y * 0.3 + 18) * S;
      spherePos[i * 3] = Math.cos(spiralAngle) * spiralR;
      spherePos[i * 3 + 1] = spiralY;
      spherePos[i * 3 + 2] = Math.sin(spiralAngle) * spiralR;

      const rnd = Math.random();
      let t = 0;
      let sz = 1.5;
      let colHex = 0x228b22;
      if (style === 'cny') {
        if (rnd > 0.95) { t = 2; sz = 4.0; colHex = 0xffd700; }
        else if (rnd > 0.85) { t = 1; sz = 5.0; colHex = 0xff0000; }
        else { t = 0; sz = 1.6; colHex = Math.random() > 0.5 ? 0xffcc00 : 0xffaa00; }
      } else {
        if (rnd > 0.96) { t = 2; sz = 4.0; colHex = 0xffaa00; }
        else if (rnd > 0.92) { t = 1; sz = 3.2; colHex = Math.random() > 0.5 ? 0xff2233 : 0x00aaff; }
        else { t = 0; sz = 1.6; colHex = 0x228b22; }
      }
      const [cr, cg, cb] = hexRgb(colHex);
      colors[i * 3] = cr;
      colors[i * 3 + 1] = cg;
      colors[i * 3 + 2] = cb;
      sizes[i] = sz;
      types[i] = t;
    }

    basePositions = positions;
    baseColors = new Float32Array(colors);

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aSpherePos', new THREE.BufferAttribute(spherePos, 3));
    colorAttr = new THREE.BufferAttribute(colors, 3);
    geo.setAttribute('aColor', colorAttr);
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aType', new THREE.BufferAttribute(types, 1));

    const mat = new THREE.ShaderMaterial({
      vertexShader: VS_PARTICLE,
      fragmentShader: FS_PARTICLE,
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    particlePoints = new THREE.Points(geo, mat);
    particlePoints.frustumCulled = false;
    treePivot.add(particlePoints);
  }

  // 2. Top Object: Upright 5-Point Gold Star (Xmas) OR Red & Gold Chinese Lantern with Tassels (CNY)!
  const topGroup = new THREE.Group();
  root.add(topGroup);

  function buildTopObject() {
    while (topGroup.children.length > 0) topGroup.remove(topGroup.children[0]);
    topGroup.position.set(0, (treeHeight + 4.5) * S, 0);

    if (style === 'xmas') {
      const shape = new THREE.Shape();
      for (let i = 0; i < 10; i++) {
        const r = (i % 2 === 0 ? 4.2 : 2.0) * S;
        const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
        if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      shape.closePath();
      const starGeo = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.03 });
      starGeo.center();
      const star = new THREE.Mesh(
        starGeo,
        new THREE.MeshBasicMaterial({ color: 0xffdf33 })
      );
      topGroup.add(star);
    } else {
      // CNY Red & Gold Lantern with 3 Tassels (from 圣诞树2.0!)
      const lSphere = new THREE.Mesh(
        new THREE.SphereGeometry(3.5 * S, 24, 18),
        new THREE.MeshBasicMaterial({ color: 0xff1a1a })
      );
      lSphere.scale.set(1, 0.8, 1);
      topGroup.add(lSphere);
      [2.6 * S, -2.6 * S].forEach((cy) => {
        const cap = new THREE.Mesh(
          new THREE.CylinderGeometry(2.0 * S, 2.0 * S, 0.5 * S, 20),
          new THREE.MeshBasicMaterial({ color: 0xffd700 })
        );
        cap.position.y = cy;
        topGroup.add(cap);
      });
      [
        [0, 0],
        [1 * S, 0.2],
        [-1 * S, -0.2]
      ].forEach(([tx, rz]) => {
        const tas = new THREE.Mesh(
          new THREE.CylinderGeometry(0.18 * S, 0.18 * S, 7.5 * S, 8),
          new THREE.MeshBasicMaterial({ color: 0xff3300 })
        );
        tas.position.set(tx, -5.8 * S, 0);
        tas.rotation.z = rz;
        topGroup.add(tas);
      });
    }
  }

  // 3. Radial Ground Glow + Expanding Shockwave Ring
  const groundMat = new THREE.MeshBasicMaterial({
    map: makeGroundGlowTexture(style),
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const groundGlow = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), groundMat);
  groundGlow.rotation.x = -Math.PI / 2;
  groundGlow.position.y = 0.05;
  root.add(groundGlow);

  const shockMat = new THREE.MeshBasicMaterial({
    color: 0xffd700,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const shockRing = new THREE.Mesh(new THREE.RingGeometry(0.6, 1.35, 64), shockMat);
  shockRing.rotation.x = -Math.PI / 2;
  shockRing.position.y = 0.35;
  root.add(shockRing);
  let shockProgress = 0;

  // 4. 200 Rising Golden/Red Embers + 700 Starry Snowflakes
  const EMBER_COUNT = 220;
  const emberPos = new Float32Array(EMBER_COUNT * 3);
  const emberVel = new Float32Array(EMBER_COUNT * 3);
  for (let i = 0; i < EMBER_COUNT; i++) {
    const y = Math.random() * treeHeight * S;
    const r = Math.random() * (1 - y / (treeHeight * S)) * (treeHeight * 0.4 * S);
    const a = Math.random() * Math.PI * 2;
    emberPos[i * 3] = Math.cos(a) * r;
    emberPos[i * 3 + 1] = y + 0.3;
    emberPos[i * 3 + 2] = Math.sin(a) * r;
    emberVel[i * 3] = (Math.random() - 0.5) * 0.18;
    emberVel[i * 3 + 1] = 0.45 + Math.random() * 0.65;
    emberVel[i * 3 + 2] = (Math.random() - 0.5) * 0.18;
  }
  const emberGeo = new THREE.BufferGeometry();
  emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
  const emberMat = new THREE.PointsMaterial({
    size: 0.22,
    color: 0xffaa00,
    map: snowTexture,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const emberPoints = new THREE.Points(emberGeo, emberMat);
  root.add(emberPoints);

  const SNOW_COUNT = 650;
  const snowPos = new Float32Array(SNOW_COUNT * 3);
  for (let i = 0; i < SNOW_COUNT; i++) {
    snowPos[i * 3] = (Math.random() - 0.5) * 28;
    snowPos[i * 3 + 1] = Math.random() * 18;
    snowPos[i * 3 + 2] = (Math.random() - 0.5) * 28;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
  const snowPoints = new THREE.Points(
    snowGeo,
    new THREE.PointsMaterial({
      size: 0.18,
      color: 0xffffff,
      map: snowTexture,
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    })
  );
  root.add(snowPoints);

  // 5. 3D Circular Ring-Framed Photos (explode outward with the particle galaxy!)
  const photoGroup = new THREE.Group();
  treePivot.add(photoGroup);
  let currentPhotos = [];
  const photoMedallions = [];

  function samplePrimaryPhotoOntoParticles(img) {
    if (!basePositions || !baseColors || !colorAttr || !img) return;
    try {
      const c = document.createElement('canvas');
      c.width = 160;
      c.height = 160;
      const ctx = c.getContext('2d');
      ctx.drawImage(img, 0, 0, 160, 160);
      const data = ctx.getImageData(0, 0, 160, 160).data;
      const hWorld = treeHeight * S;
      const arr = colorAttr.array;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const px = basePositions[i * 3];
        const py = basePositions[i * 3 + 1];
        const pz = basePositions[i * 3 + 2];
        const ny = THREE.MathUtils.clamp((py - 0.28) / hWorld, 0, 1);
        const row = Math.min(159, Math.floor((1 - ny) * 159));
        const ang = Math.atan2(pz, px);
        const col = Math.min(159, Math.floor(((ang + Math.PI) / (Math.PI * 2)) * 159));
        const idx = (row * 160 + col) * 4;
        const sr = data[idx] / 255;
        const sg = data[idx + 1] / 255;
        const sb = data[idx + 2] / 255;

        arr[i * 3] = baseColors[i * 3] * 0.55 + sr * 0.45;
        arr[i * 3 + 1] = baseColors[i * 3 + 1] * 0.55 + sg * 0.45;
        arr[i * 3 + 2] = baseColors[i * 3 + 2] * 0.55 + sb * 0.45;
      }
      colorAttr.needsUpdate = true;
    } catch {
      // ignore cross-origin canvas errors
    }
  }

  function rebuildPhotoFrames(photos) {
    currentPhotos = photos || [];
    while (photoGroup.children.length > 0) photoGroup.remove(photoGroup.children[0]);
    photoMedallions.length = 0;

    const ringHex = style === 'cny' ? '#ffd700' : '#ffffff';
    const hWorld = treeHeight * S;

    currentPhotos.forEach((photo, idx) => {
      const t = (idx + 0.5) / Math.max(1, currentPhotos.length);
      const y = (0.12 + t * 0.72) * hWorld;
      const r = (1 - y / hWorld) * (hWorld * 0.42) + 0.85;
      const a = idx * 2.39996; // Golden-angle phyllotaxis spiral around tree!
      const origin = new THREE.Vector3(Math.cos(a) * r, y + 0.4, Math.sin(a) * r);
      const explodeDir = origin.clone().normalize().multiplyScalar(5.8 + (idx % 3) * 1.4);
      explodeDir.y += 2.2;

      const mat = new THREE.SpriteMaterial({ transparent: true, opacity: 0.96, depthWrite: false });
      const sprite = new THREE.Sprite(mat);
      sprite.position.copy(origin);
      sprite.scale.set(1.45, 1.45, 1);

      const img = new Image();
      img.onload = () => {
        mat.map = makeCircularPhotoTexture(img, ringHex);
        mat.needsUpdate = true;
        if (idx === 0) samplePrimaryPhotoOntoParticles(img);
      };
      img.src = photo.dataUrl;

      tagInteractive(sprite, {
        type: 'photoFrame',
        photoIndex: idx,
        label: `🖼️ ${photo.caption || '圣诞记忆照片'}（点击查看大图 / 更换照片）`
      });

      photoGroup.add(sprite);
      photoMedallions.push({ sprite, origin, explodeDir, phase: idx * 0.9 });
    });
  }

  buildParticles();
  buildTopObject();

  // Public API for 圣诞树2.0 controls
  function setTheme(nextStyle) {
    style = nextStyle === 'cny' ? 'cny' : 'xmas';
    buildParticles();
    buildTopObject();
    groundMat.map = makeGroundGlowTexture(style);
    groundMat.needsUpdate = true;
    shockMat.color.setHex(style === 'cny' ? 0xff4500 : 0xffd700);
    emberMat.color.setHex(style === 'cny' ? 0xff3300 : 0xffaa00);
    setBackground(style === 'cny' ? 'china' : 'deep');
    rebuildPhotoFrames(currentPhotos);
  }

  function setBackground(key) {
    if (!BG_PALETTES[key]) return;
    bgKey = key;
    bgDomeMat.map = makeBgDomeTex(key);
    bgDomeMat.needsUpdate = true;
  }

  function setTargetExplosion(val) {
    const next = THREE.MathUtils.clamp(val, 0, 1);
    if (next > 0.35 && prevTargetExplosion <= 0.15) {
      shockProgress = 0.01;
    }
    prevTargetExplosion = next;
    targetExplosion = next;
  }

  function setDemoMode(on) {
    demoMode = !!on;
  }

  function setBeat(val) {
    beatValue = val * beatSense;
  }

  function setHandSteering(active, nx = 0, ny = 0) {
    handActive = active;
    if (active) {
      handTargetRotY = nx * Math.PI * 1.15;
      handTargetTiltX = ny * 0.24;
    }
  }

  function setPhotoHighlight(aimIdx, grabIdx = null) {
    highlightedPhotoIdx = aimIdx;
    grabbedPhotoIdx = grabIdx;
  }

  function findClosestPhotoToScreen(sx, sy, camera, width, height) {
    let bestIdx = null;
    let bestDist = 115; // generous pixel capture radius for effortless hand aiming!
    const v = new THREE.Vector3();
    photoMedallions.forEach((m, idx) => {
      m.sprite.getWorldPosition(v);
      v.project(camera);
      if (v.z > 1) return; // behind camera
      const px = (v.x * 0.5 + 0.5) * width;
      const py = (-v.y * 0.5 + 0.5) * height;
      const d = Math.hypot(px - sx, py - sy);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }

  function update(dt, elapsed) {
    if (demoMode) {
      // Automatic cinematic breathing + periodic galaxy explosion!
      const wave = Math.sin(elapsed * 0.45);
      setTargetExplosion(wave > 0.15 ? (wave - 0.15) / 0.85 : 0);
      beatValue = (0.35 + 0.35 * Math.sin(elapsed * 5.2)) * beatSense;
    }

    explosion += (targetExplosion - explosion) * Math.min(1, dt * 3.8);
    uniforms.uTime.value = elapsed;
    uniforms.uExplosion.value = explosion;
    uniforms.uBeat.value = beatValue;

    if (handActive) {
      // Smoothly follow the user's open hand motion!
      treePivot.rotation.y += (handTargetRotY - treePivot.rotation.y) * Math.min(1, dt * 4.5);
      treePivot.rotation.x += (handTargetTiltX - treePivot.rotation.x) * Math.min(1, dt * 4.5);
    } else {
      treePivot.rotation.y += (rotationSpeed + explosion * 0.008) * (dt * 60);
      treePivot.rotation.x *= 0.92;
    }
    topGroup.rotation.y = elapsed * 0.9;
    const topScale = 1 + beatValue * 0.16;
    topGroup.scale.setScalar(topScale * (1 - explosion * 0.35));

    // Expanding shockwave ring on galaxy explosion
    if (shockProgress > 0) {
      shockProgress += dt * 1.15;
      const ease = 1 - Math.pow(1 - Math.min(1, shockProgress), 3);
      shockRing.scale.setScalar(1 + ease * 11.5);
      shockMat.opacity = Math.max(0, 1 - shockProgress) * 0.78;
      if (shockProgress >= 1) {
        shockProgress = 0;
        shockMat.opacity = 0;
      }
    }

    // Morph floating circular photos outward when tree explodes + highlight aimed/grabbed photo!
    const easeExp = 1 - Math.pow(1 - explosion, 3);
    photoMedallions.forEach((m, idx) => {
      m.sprite.position.lerpVectors(m.origin, m.explodeDir, easeExp);
      m.sprite.position.y += Math.sin(elapsed * 1.8 + m.phase) * 0.12;
      const isGrabbed = grabbedPhotoIdx === idx;
      const isAimed = highlightedPhotoIdx === idx;
      const boost = isGrabbed ? 0.95 : isAimed ? 0.5 : 0;
      const sc = 1.45 + easeExp * 0.45 + beatValue * 0.15 + boost;
      m.sprite.scale.set(sc, sc, 1);
      m.sprite.material.color.setHex(isGrabbed ? 0xffe484 : isAimed ? 0xfff6d0 : 0xffffff);
    });

    // Rising embers
    const eArr = emberGeo.attributes.position.array;
    const maxY = treeHeight * S + 1.5;
    for (let i = 0; i < EMBER_COUNT; i++) {
      eArr[i * 3] += emberVel[i * 3] * dt;
      eArr[i * 3 + 1] += emberVel[i * 3 + 1] * dt;
      eArr[i * 3 + 2] += emberVel[i * 3 + 2] * dt;
      if (eArr[i * 3 + 1] > maxY) {
        const r = Math.random() * 2.8;
        const a = Math.random() * Math.PI * 2;
        eArr[i * 3] = Math.cos(a) * r;
        eArr[i * 3 + 1] = 0.2;
        eArr[i * 3 + 2] = Math.sin(a) * r;
      }
    }
    emberGeo.attributes.position.needsUpdate = true;

    // Falling starry snow
    const sArr = snowGeo.attributes.position.array;
    for (let i = 0; i < SNOW_COUNT; i++) {
      sArr[i * 3 + 1] -= dt * 1.1;
      if (sArr[i * 3 + 1] < 0) sArr[i * 3 + 1] = 17.5;
    }
    snowGeo.attributes.position.needsUpdate = true;
  }

  return {
    root,
    rebuildPhotoFrames,
    getPhotos: () => currentPhotos,
    setTheme,
    setBackground,
    setTargetExplosion,
    setDemoMode,
    setBeat,
    setHandSteering,
    setPhotoHighlight,
    findClosestPhotoToScreen,
    getState: () => ({ style, bgKey, explosion: targetExplosion, demoMode }),
    update
  };
}
