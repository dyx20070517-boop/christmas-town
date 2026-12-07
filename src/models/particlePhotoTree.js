import * as THREE from 'three';
import { tagInteractive } from './helpers.js';

export const PHOTO_FRAME_SHAPES = [
  { id: 'polaroid', label: '📷 拍立得相框' },
  { id: 'heart', label: '💖 心动爱心框' },
  { id: 'arch', label: '🏛️ 法式拱门框' },
  { id: 'circle', label: '🌕 圆月光环框' },
  { id: 'rect', label: '🖼️ 法式鎏金矩形' },
  { id: 'star', label: '⭐ 圣诞五角星框' },
  { id: 'clover', label: '🍀 幸运四叶草框' }
];

const DEFAULT_SHAPE_CYCLE = ['heart', 'polaroid', 'arch', 'circle', 'star', 'clover', 'rect', 'heart'];

/**
 * Generates a normalized 2D THREE.Shape for each of the 7 popular aesthetic photo frame styles.
 */
function buildFrameShape(shapeId, scale = 1.0) {
  const s = scale;
  const shape = new THREE.Shape();

  if (shapeId === 'circle') {
    shape.absarc(0, 0, 0.62 * s, 0, Math.PI * 2, false);
  } else if (shapeId === 'heart') {
    const pts = 48;
    for (let i = 0; i <= pts; i++) {
      const t = (i / pts) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      const px = (hx / 24) * s;
      const py = ((hy + 2.2) / 24) * s;
      if (i === 0) shape.moveTo(px, py);
      else shape.lineTo(px, py);
    }
    shape.closePath();
  } else if (shapeId === 'arch') {
    const w = 0.54 * s;
    const hBot = -0.62 * s;
    const archY = 0.12 * s;
    shape.moveTo(-w, hBot);
    shape.lineTo(w, hBot);
    shape.lineTo(w, archY);
    shape.absarc(0, archY, w, 0, Math.PI, false);
    shape.closePath();
  } else if (shapeId === 'star') {
    for (let i = 0; i < 10; i++) {
      const r = (i % 2 === 0 ? 0.72 : 0.34) * s;
      const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
      if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    shape.closePath();
  } else if (shapeId === 'clover') {
    const pts = 64;
    for (let i = 0; i <= pts; i++) {
      const t = (i / pts) * Math.PI * 2;
      const r = (0.48 + 0.18 * Math.cos(4 * t)) * s;
      const px = Math.cos(t) * r;
      const py = Math.sin(t) * r;
      if (i === 0) shape.moveTo(px, py);
      else shape.lineTo(px, py);
    }
    shape.closePath();
  } else if (shapeId === 'polaroid') {
    const w = 0.58 * s;
    const top = 0.64 * s;
    const bot = -0.74 * s;
    const cr = 0.05 * s;
    shape.moveTo(-w + cr, bot);
    shape.lineTo(w - cr, bot);
    shape.quadraticCurveTo(w, bot, w, bot + cr);
    shape.lineTo(w, top - cr);
    shape.quadraticCurveTo(w, top, w - cr, top);
    shape.lineTo(-w + cr, top);
    shape.quadraticCurveTo(-w, top, -w, top - cr);
    shape.lineTo(-w, bot + cr);
    shape.quadraticCurveTo(-w, bot, -w + cr, bot);
  } else {
    const w = 0.66 * s;
    const h = 0.52 * s;
    const cr = 0.06 * s;
    shape.moveTo(-w + cr, -h);
    shape.lineTo(w - cr, -h);
    shape.quadraticCurveTo(w, -h, w, -h + cr);
    shape.lineTo(w, h - cr);
    shape.quadraticCurveTo(w, h, w - cr, h);
    shape.lineTo(-w + cr, h);
    shape.quadraticCurveTo(-w, h, -w, h - cr);
    shape.lineTo(-w, -h + cr);
    shape.quadraticCurveTo(-w, -h, -w + cr, -h);
  }
  return shape;
}

/**
 * Creates a ShapeGeometry with clean 0..1 normalized UVs so any photo fits snugly inside custom shapes.
 */
function makeNormalizedShapePhotoGeo(shapeId) {
  const innerShape =
    shapeId === 'polaroid'
      ? (() => {
          const sh = new THREE.Shape();
          sh.moveTo(-0.49, -0.44);
          sh.lineTo(0.49, -0.44);
          sh.lineTo(0.49, 0.54);
          sh.lineTo(-0.49, 0.54);
          sh.closePath();
          return sh;
        })()
      : buildFrameShape(shapeId, 0.85);

  const geo = new THREE.ShapeGeometry(innerShape, 28);
  geo.computeBoundingBox();
  const bb = geo.boundingBox;
  const sizeX = Math.max(0.001, bb.max.x - bb.min.x);
  const sizeY = Math.max(0.001, bb.max.y - bb.min.y);
  const pos = geo.attributes.position;
  const uvs = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uvs[i * 2] = (pos.getX(i) - bb.min.x) / sizeX;
    uvs[i * 2 + 1] = (pos.getY(i) - bb.min.y) / sizeY;
  }
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  return geo;
}

function makeSquarePhotoTexture(img) {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const minDim = Math.min(img.width || size, img.height || size);
  const sx = ((img.width || size) - minDim) / 2;
  const sy = ((img.height || size) - minDim) / 2;
  ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const PARTICLE_COUNT = 9000;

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
  varying float vFlash;

  void main() {
    vType = aType;
    vFlash = aType > 0.5 ? (0.5 + 0.5 * sin(uTime * 5.0 + aType * 10.0)) : 0.0;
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
    float s = aSize * 1.15 * idleBreath;
    if (aType > 0.5) s *= (1.0 + uBeat * 0.5);
    gl_PointSize = clamp(s * (uPointScale / max(1.0, -mvPosition.z)), 1.5, 26.0);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FS_PARTICLE = `
  uniform float uBeat;
  varying vec3 vColor;
  varying float vType;
  varying float vFlash;

  void main() {
    vec2 coord = gl_PointCoord - vec2(0.5);
    float distSq = dot(coord, coord);
    if (distSq > 0.25) discard;
    float dist = sqrt(distSq);

    vec3 color = vColor;
    float alpha = 1.0;
    if (vType > 0.5) {
      color += vec3(0.5) * vFlash * uBeat * 2.0;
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
  let handTargetTiltX = 0;
  let swipeSpinVelY = 0;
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

  // 5. 3D Sculpted Photo Frames + Center Golden Light Burst + Seamless 3D European Vintage Scroll!
  const photoGroup = new THREE.Group();
  treePivot.add(photoGroup);
  let currentPhotos = [];
  const photoMedallions = [];

  // 5a. Radial Golden Light Burst that blooms outward from the center of the photo on double-click!
  const lightBurstGroup = new THREE.Group();
  lightBurstGroup.visible = false;
  const burstCoreMat = new THREE.MeshBasicMaterial({
    color: 0xfff4c2,
    transparent: true,
    opacity: 0.95,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const burstHaloMat = new THREE.MeshBasicMaterial({
    color: 0xffcf5e,
    transparent: true,
    opacity: 0.65,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const burstCore = new THREE.Mesh(new THREE.CircleGeometry(0.42, 24), burstCoreMat);
  const burstOuter = new THREE.Mesh(new THREE.CircleGeometry(0.95, 24), burstHaloMat);
  burstOuter.position.z = -0.01;
  lightBurstGroup.add(burstCore, burstOuter);
  // 12 golden sunburst rays radiating from the photo center
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const ray = new THREE.Mesh(new THREE.PlaneGeometry(0.08, i % 2 === 0 ? 1.55 : 1.05), burstHaloMat);
    ray.position.set(Math.cos(a) * 0.55, Math.sin(a) * 0.55, -0.005);
    ray.rotation.z = a - Math.PI / 2;
    lightBurstGroup.add(ray);
  }
  root.add(lightBurstGroup);

  // 5b. True 3D European Vintage Parchment Scroll (unbroken continuous unfurl + live 1024x1280 text!)
  const vintageScroll3D = new THREE.Group();
  vintageScroll3D.visible = false;

  const scrollCanvas = document.createElement('canvas');
  scrollCanvas.width = 1024;
  scrollCanvas.height = 1280;
  const scrollCtx = scrollCanvas.getContext('2d');
  const scrollTextTex = new THREE.CanvasTexture(scrollCanvas);
  scrollTextTex.colorSpace = THREE.SRGBColorSpace;
  scrollTextTex.anisotropy = 4;

  function renderScrollLetterCanvas(photo) {
    const W = 1024;
    const H = 1280;
    const ctx = scrollCtx;
    // Aged warm European parchment background
    const bg = ctx.createRadialGradient(W * 0.5, H * 0.45, 60, W * 0.5, H * 0.5, W * 0.8);
    bg.addColorStop(0, '#fbf3dc');
    bg.addColorStop(0.68, '#f4e4bf');
    bg.addColorStop(1, '#dfc28d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    // Subtle vintage paper fiber grain
    for (let i = 0; i < 2400; i++) {
      const px = (i * 223 + (i % 19) * 37) % W;
      const py = (i * 419 + (i % 23) * 53) % H;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 88, 36, 0.04)' : 'rgba(255, 250, 236, 0.14)';
      ctx.fillRect(px, py, 3, 2);
    }

    // Ornate European Baroque double antique-gold border frame
    ctx.strokeStyle = '#9e7430';
    ctx.lineWidth = 6;
    ctx.strokeRect(48, 58, W - 96, H - 116);
    ctx.strokeStyle = 'rgba(158, 116, 48, 0.55)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(66, 76, W - 132, H - 152);

    // Four Baroque corner flourishes
    const drawCorner = (x, y, sx, sy) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(sx, sy);
      ctx.strokeStyle = '#966c28';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(0, 48);
      ctx.quadraticCurveTo(0, 0, 48, 0);
      ctx.moveTo(14, 58);
      ctx.quadraticCurveTo(18, 18, 58, 14);
      ctx.stroke();
      ctx.fillStyle = '#b48738';
      ctx.beginPath();
      ctx.arc(22, 22, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    drawCorner(72, 82, 1, 1);
    drawCorner(W - 72, 82, -1, 1);
    drawCorner(72, H - 82, 1, -1);
    drawCorner(W - 72, H - 82, -1, -1);

    // Header title ornament
    ctx.fillStyle = '#8b5e24';
    ctx.font = '600 32px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦   圣诞秘密信笺   ✦', W / 2, 146);

    ctx.strokeStyle = 'rgba(150, 108, 40, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(180, 174);
    ctx.lineTo(W - 180, 174);
    ctx.stroke();

    // Render user's custom letter text with their chosen color, font, weight & italic!
    const st = photo?.letterStyle || {};
    const rawText =
      photo?.letterText !== undefined
        ? photo.letterText
        : `${photo?.caption || '圣诞快乐'}\n\n愿这束冬日星光，\n永远珍藏我们最温暖的回忆 ✦`;
    const fontStyle = st.italic ? 'italic' : 'normal';
    const fontWeight = st.fontWeight || '400';
    const fontFamily = st.fontFamily || "'KaiTi', 'STKaiti', Georgia, serif";
    ctx.fillStyle = st.color || '#4a2818';
    ctx.font = `${fontStyle} ${fontWeight} 44px ${fontFamily}`;
    ctx.textAlign = 'left';

    const maxLineW = W - 210;
    const paragraphs = String(rawText).split('\n');
    const lines = [];
    for (const para of paragraphs) {
      if (!para) {
        lines.push('');
        continue;
      }
      let cur = '';
      for (const ch of Array.from(para)) {
        const test = cur + ch;
        if (ctx.measureText(test).width > maxLineW && cur) {
          lines.push(cur);
          cur = ch;
        } else {
          cur = test;
        }
      }
      if (cur) lines.push(cur);
    }

    let ty = 260;
    const lineH = 66;
    for (let i = 0; i < Math.min(lines.length, 12); i++) {
      ctx.fillText(lines[i], 108, ty + i * lineH);
    }

    // Bottom antique crimson wax seal emblem & subtle editing hint
    ctx.fillStyle = '#8e1622';
    ctx.beginPath();
    ctx.arc(W - 165, H - 165, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#d4a345';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = '#ffe5a3';
    ctx.font = 'bold 28px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('✦', W - 165, H - 155);

    ctx.fillStyle = 'rgba(116, 78, 36, 0.72)';
    ctx.font = '24px sans-serif';
    ctx.fillText('长按卷轴中心可编辑文字与字体颜色', W / 2, H - 108);

    scrollTextTex.needsUpdate = true;
  }

  const parchmentRollMat = new THREE.MeshStandardMaterial({ color: 0xf0ddb4, roughness: 0.68 });
  const mahoganyMat = new THREE.MeshStandardMaterial({ color: 0x4b2615, roughness: 0.45, metalness: 0.12 });
  const baroqueGoldMat = new THREE.MeshStandardMaterial({
    color: 0xdfb454,
    metalness: 0.84,
    roughness: 0.24
  });
  const scrollRibbonMat = new THREE.MeshStandardMaterial({
    color: 0xa41222,
    roughness: 0.28,
    metalness: 0.14
  });

  const SCROLL_W = 1.68;
  const SCROLL_H = 2.08;

  const makeOrnateRoller = () => {
    const r = new THREE.Group();
    // Rolled parchment cuff (stays rolled at top & bottom!)
    const paperRoll = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088, 0.088, SCROLL_W + 0.06, 20),
      parchmentRollMat
    );
    paperRoll.rotation.z = Math.PI / 2;
    // Inner mahogany wooden dowel extending out both ends
    const woodRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.044, 0.044, SCROLL_W + 0.34, 14),
      mahoganyMat
    );
    woodRod.rotation.z = Math.PI / 2;
    r.add(paperRoll, woodRod);

    // Sculpted European Baroque gilded urn finials at left & right ends
    [-1, 1].forEach((side) => {
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.016, 8, 16), baroqueGoldMat);
      collar.rotation.y = Math.PI / 2;
      collar.position.x = side * (SCROLL_W / 2 + 0.06);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), baroqueGoldMat);
      bulb.scale.set(1.25, 0.92, 0.92);
      bulb.position.x = side * (SCROLL_W / 2 + 0.18);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.09, 10), baroqueGoldMat);
      tip.rotation.z = -side * (Math.PI / 2);
      tip.position.x = side * (SCROLL_W / 2 + 0.27);
      r.add(collar, bulb, tip);
    });
    return r;
  };

  const topRoller = makeOrnateRoller();
  const bottomRoller = makeOrnateRoller();

  // Gently curved 3D Parchment Sheet between top & bottom rollers
  const sheetGeo = new THREE.PlaneGeometry(SCROLL_W, SCROLL_H, 12, 16);
  const sPos = sheetGeo.attributes.position;
  for (let i = 0; i < sPos.count; i++) {
    const sy = sPos.getY(i) / (SCROLL_H * 0.5); // -1..+1
    const sx = sPos.getX(i) / (SCROLL_W * 0.5);
    // Natural subtle parchment curl near top/bottom rollers & gentle center wave
    const curlZ = -Math.pow(Math.abs(sy), 3) * 0.055 + Math.cos(sx * Math.PI * 0.5) * 0.025;
    sPos.setZ(i, curlZ);
  }
  sheetGeo.computeVertexNormals();

  const sheetMat = new THREE.MeshStandardMaterial({
    map: scrollTextTex,
    roughness: 0.72,
    metalness: 0.02,
    side: THREE.DoubleSide
  });
  const parchmentSheetMesh = new THREE.Mesh(sheetGeo, sheetMat);
  tagInteractive(parchmentSheetMesh, {
    type: 'scroll3D',
    label: '📜 长按卷轴中心可编辑文字（调色盘 / 字体 / 粗细 / 斜体）'
  });

  // Crimson Satin Ribbon & Wax Seal (visible when scroll is rolled up, unties smoothly as it unfurls!)
  const scrollTieGroup = new THREE.Group();
  const tieBand = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 0.14, 18), scrollRibbonMat);
  tieBand.rotation.z = Math.PI / 2;
  const tieSeal = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.025, 16), scrollRibbonMat);
  tieSeal.rotation.x = Math.PI / 2;
  tieSeal.position.set(0, 0, 0.115);
  [-0.08, 0.08].forEach((bx) => {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.02, 6, 12), scrollRibbonMat);
    loop.position.set(bx, 0.12, 0.03);
    loop.rotation.z = bx > 0 ? -0.42 : 0.42;
    scrollTieGroup.add(loop);
  });
  scrollTieGroup.add(tieBand, tieSeal);

  // 3D Crimson-and-Gold Close Button (✕) mounted on top-right corner of the 3D scroll!
  const closeCanvas = document.createElement('canvas');
  closeCanvas.width = 128;
  closeCanvas.height = 128;
  const cctx = closeCanvas.getContext('2d');
  cctx.fillStyle = '#8e1422';
  cctx.beginPath();
  cctx.arc(64, 64, 58, 0, Math.PI * 2);
  cctx.fill();
  cctx.strokeStyle = '#ffe294';
  cctx.lineWidth = 8;
  cctx.stroke();
  cctx.strokeStyle = '#fff9e6';
  cctx.lineWidth = 11;
  cctx.lineCap = 'round';
  cctx.beginPath();
  cctx.moveTo(42, 42);
  cctx.lineTo(86, 86);
  cctx.moveTo(86, 42);
  cctx.lineTo(42, 86);
  cctx.stroke();
  const closeBtnTex = new THREE.CanvasTexture(closeCanvas);
  closeBtnTex.colorSpace = THREE.SRGBColorSpace;
  const closeBtn3D = new THREE.Mesh(
    new THREE.CircleGeometry(0.145, 20),
    new THREE.MeshBasicMaterial({ map: closeBtnTex, transparent: true })
  );
  closeBtn3D.position.set(SCROLL_W / 2 + 0.02, 0.12, 0.11);
  tagInteractive(closeBtn3D, {
    type: 'scroll3DClose',
    label: '✕ 卷起卷轴并放回照片'
  });
  topRoller.add(closeBtn3D);

  vintageScroll3D.add(parchmentSheetMesh, topRoller, bottomRoller, scrollTieGroup);
  root.add(vintageScroll3D);

  // Interactive Photo Inspection & Seamless 3D Scroll State Machine
  const inspect = {
    mode: 'orbit', // 'orbit' | 'flyingToCenter' | 'center' | 'scrollOpening' | 'scrollOpen' | 'scrollClosing' | 'returning'
    idx: -1,
    t: 0,
    camera: null,
    startWorldPos: new THREE.Vector3(),
    startWorldQuat: new THREE.Quaternion(),
    startScale: 1.0,
    returnAfterScrollClose: false
  };

  // Pre-allocated scratch math objects for update() (ZERO per-frame GC allocations!)
  const _parentWorldQuat = new THREE.Quaternion();
  const _invParentQuat = new THREE.Quaternion();
  const _camForward = new THREE.Vector3();
  const _camRight = new THREE.Vector3();
  const _camUp = new THREE.Vector3();
  const _centerWorld = new THREE.Vector3();
  const _leftWorld = new THREE.Vector3();
  const _rightWorld = new THREE.Vector3();
  const _targetWorldPos = new THREE.Vector3();
  const _targetWorldQuat = new THREE.Quaternion();
  const _scrollWorld = new THREE.Vector3();
  const _homeLocal = new THREE.Vector3();
  const _homeWorld = new THREE.Vector3();
  const _localPos = new THREE.Vector3();
  const _burstWorld = new THREE.Vector3();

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

  function disposeGroupGPU(g) {
    g.traverse((o) => {
      if (o.isMesh) {
        if (o.geometry) o.geometry.dispose();
        if (o.material) {
          if (o.material.map) o.material.map.dispose();
          o.material.dispose();
        }
      }
    });
  }

  function rebuildPhotoFrames(photos) {
    currentPhotos = photos || [];
    while (photoGroup.children.length > 0) {
      const child = photoGroup.children[0];
      photoGroup.remove(child);
      disposeGroupGPU(child);
    }
    photoMedallions.length = 0;

    const hWorld = treeHeight * S;

    currentPhotos.forEach((photo, idx) => {
      const shapeId = photo.frameShape || DEFAULT_SHAPE_CYCLE[idx % DEFAULT_SHAPE_CYCLE.length];
      photo.frameShape = shapeId;

      const t = (idx + 0.5) / Math.max(1, currentPhotos.length);
      const y = (0.14 + t * 0.72) * hWorld;
      const r = (1 - y / hWorld) * (hWorld * 0.44) + 1.15;
      const a = idx * 2.39996;
      const origin = new THREE.Vector3(Math.cos(a) * r, y + 0.45, Math.sin(a) * r);
      const explodeDir = origin.clone().normalize().multiplyScalar(6.0 + (idx % 3) * 1.4);
      explodeDir.y += 2.2;

      // TRUE 3D Sculpted Extruded Photo Frame (double-sided photo + thick metallic beveled bezel!)
      const frameGroup = new THREE.Group();
      frameGroup.position.copy(origin);

      const isPolaroid = shapeId === 'polaroid';
      const isHeart = shapeId === 'heart';
      const frameColor = isPolaroid
        ? 0xfbf7ee
        : isHeart
          ? 0xe8a0a8
          : style === 'cny'
            ? 0xffcf54
            : 0xe6c36a;

      const frameMat = new THREE.MeshStandardMaterial({
        color: frameColor,
        roughness: isPolaroid ? 0.52 : 0.24,
        metalness: isPolaroid ? 0.08 : 0.78,
        emissive: isPolaroid ? 0x2a2216 : 0x5c3c0e,
        emissiveIntensity: 0.22
      });

      const outerShape = buildFrameShape(shapeId, 1.0);
      const frameGeo = new THREE.ExtrudeGeometry(outerShape, {
        depth: 0.075,
        bevelEnabled: true,
        bevelThickness: 0.022,
        bevelSize: 0.022,
        bevelSegments: 2
      });
      frameGeo.center();
      const frameMesh = new THREE.Mesh(frameGeo, frameMat);
      frameGroup.add(frameMesh);

      const photoMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const photoGeo = makeNormalizedShapePhotoGeo(shapeId);
      const frontPhoto = new THREE.Mesh(photoGeo, photoMat);
      frontPhoto.position.z = 0.062;
      const backPhoto = new THREE.Mesh(photoGeo, photoMat);
      backPhoto.rotation.y = Math.PI;
      backPhoto.position.z = -0.062;
      frameGroup.add(frontPhoto, backPhoto);

      const img = new Image();
      img.onload = () => {
        if (photoMat.map) photoMat.map.dispose();
        photoMat.map = makeSquarePhotoTexture(img);
        photoMat.needsUpdate = true;
        if (idx === 0) samplePrimaryPhotoOntoParticles(img);
      };
      img.src = photo.dataUrl;

      tagInteractive(frameGroup, {
        type: 'photoFrame',
        photoIndex: idx,
        label: `🖼️ ${photo.caption || '圣诞记忆照片'}（单击飞到镜头前 · 双击照片中心唤出 3D 卷轴 · 长按2秒看原图）`
      });

      const seed = idx * 1.73 + 0.5;
      const spinVel = new THREE.Vector3(
        Math.sin(seed * 3.1) * 0.45 + (idx % 2 === 0 ? 0.22 : -0.22),
        Math.cos(seed * 2.3) * 0.55 + (idx % 3 === 0 ? 0.32 : -0.28),
        Math.sin(seed * 4.7) * 0.35
      );
      frameGroup.rotation.set(seed, seed * 1.4, seed * 0.7);

      photoGroup.add(frameGroup);
      photoMedallions.push({
        group: frameGroup,
        frameMat,
        origin,
        explodeDir,
        spinVel,
        phase: idx * 1.15,
        driftFreq: 0.55 + (idx % 4) * 0.16
      });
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

  function setHandSteering(active, vx = 0, vy = 0, ny = 0, gesture = 'OPEN') {
    handActive = active;
    if (active) {
      // Velocity-driven swipe physics:
      // Swiping left (vx < 0) spins the tree LEFT; swiping right (vx > 0) spins RIGHT;
      // faster swipe injects proportionally faster rotational momentum!
      if (Math.abs(vx) > 0.14) {
        const impulse = THREE.MathUtils.clamp(vx * 3.8, -14.0, 14.0);
        swipeSpinVelY = swipeSpinVelY * 0.45 + impulse * 0.55;
      }
      if (gesture === 'FIST') {
        swipeSpinVelY *= 0.86;
      }
      handTargetTiltX = THREE.MathUtils.clamp(ny * 0.22 - vy * 0.08, -0.32, 0.32);
    }
  }

  // Public Inspection & Seamless 3D European Scroll Flight API
  function inspectPhoto(idx, cam) {
    const m = photoMedallions[idx];
    if (!m || !cam) return false;
    inspect.camera = cam;
    inspect.idx = idx;
    inspect.mode = 'flyingToCenter';
    inspect.t = 0;
    inspect.returnAfterScrollClose = false;
    m.group.getWorldPosition(inspect.startWorldPos);
    m.group.getWorldQuaternion(inspect.startWorldQuat);
    inspect.startScale = m.group.scale.x;
    vintageScroll3D.visible = false;
    lightBurstGroup.visible = false;
    return true;
  }

  function openScrollLetter() {
    if (inspect.mode !== 'center' || inspect.idx < 0) return false;
    renderScrollLetterCanvas(currentPhotos[inspect.idx]);
    inspect.mode = 'scrollOpening';
    inspect.t = 0;
    return true;
  }

  function closeScrollLetter(thenReturnToTree = false) {
    if ((inspect.mode !== 'scrollOpen' && inspect.mode !== 'scrollOpening') || inspect.idx < 0) return false;
    inspect.mode = 'scrollClosing';
    inspect.t = 0;
    inspect.returnAfterScrollClose = thenReturnToTree;
    return true;
  }

  function returnPhotoToTree() {
    if (inspect.mode === 'orbit' || inspect.idx < 0) return false;
    if (inspect.mode === 'scrollOpen' || inspect.mode === 'scrollOpening') {
      closeScrollLetter(true);
      return true;
    }
    const m = photoMedallions[inspect.idx];
    if (m) {
      m.group.getWorldPosition(inspect.startWorldPos);
      m.group.getWorldQuaternion(inspect.startWorldQuat);
      inspect.startScale = m.group.scale.x;
    }
    vintageScroll3D.visible = false;
    lightBurstGroup.visible = false;
    inspect.mode = 'returning';
    inspect.t = 0;
    return true;
  }

  function refreshScrollTexture(photo) {
    if (photo) renderScrollLetterCanvas(photo);
  }

  function getInspectState() {
    return { mode: inspect.mode, idx: inspect.idx };
  }

  function setPhotoHighlight(aimIdx, grabIdx = null) {
    highlightedPhotoIdx = aimIdx;
    grabbedPhotoIdx = grabIdx;
  }

  function findClosestPhotoToScreen(sx, sy, camera, width, height) {
    let bestIdx = null;
    let bestDist = 115;
    const v = new THREE.Vector3();
    photoMedallions.forEach((m, idx) => {
      m.group.getWorldPosition(v);
      v.project(camera);
      if (v.z > 1) return;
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

  let particleUploadAccum = 0;

  function update(dt, elapsed) {
    if (demoMode) {
      const wave = Math.sin(elapsed * 0.45);
      setTargetExplosion(wave > 0.15 ? (wave - 0.15) / 0.85 : 0);
      beatValue = (0.35 + 0.35 * Math.sin(elapsed * 5.2)) * beatSense;
    }

    explosion += (targetExplosion - explosion) * Math.min(1, dt * 3.8);
    uniforms.uTime.value = elapsed;
    uniforms.uExplosion.value = explosion;
    uniforms.uBeat.value = beatValue;

    // Velocity-driven inertial swipe rotation + smooth aerodynamic damping!
    const baseCruise = (rotationSpeed + explosion * 0.008) * 60;
    treePivot.rotation.y += (baseCruise + swipeSpinVelY) * dt;
    swipeSpinVelY *= Math.pow(0.32, dt);
    if (Math.abs(swipeSpinVelY) < 0.01) swipeSpinVelY = 0;

    if (handActive) {
      treePivot.rotation.x += (handTargetTiltX - treePivot.rotation.x) * Math.min(1, dt * 4.2);
    } else {
      treePivot.rotation.x *= 0.92;
    }
    topGroup.rotation.y = elapsed * 0.9;
    const topScale = 1 + beatValue * 0.16;
    topGroup.scale.setScalar(topScale * (1 - explosion * 0.35));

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

    // Zero-Gravity 360° Free Tumbling & Orbital Floating + Seamless Camera-Front 3D Scroll Flight!
    const easeExp = 1 - Math.pow(1 - explosion, 3);
    const smoothStep = (x) => x * x * (3 - 2 * x);
    photoGroup.getWorldQuaternion(_parentWorldQuat);
    _invParentQuat.copy(_parentWorldQuat).invert();

    const applyScrollUnfurl = (unfurl01) => {
      const e = smoothStep(THREE.MathUtils.clamp(unfurl01, 0, 1));
      const halfH = (SCROLL_H * 0.5) * e;
      topRoller.position.y = halfH + 0.03;
      bottomRoller.position.y = -(halfH + 0.03);
      parchmentSheetMesh.scale.y = Math.max(0.02, e);
      parchmentSheetMesh.visible = e > 0.04;
      closeBtn3D.visible = e > 0.82;
      // Crimson ribbon & wax seal smoothly untie & vanish as scroll starts unfurling!
      const tieAlpha = 1 - smoothStep(THREE.MathUtils.clamp(unfurl01 * 2.6, 0, 1));
      scrollTieGroup.visible = tieAlpha > 0.03;
      scrollTieGroup.scale.setScalar(Math.max(0.01, tieAlpha));
    };

    photoMedallions.forEach((m, idx) => {
      const isInspected = inspect.mode !== 'orbit' && inspect.idx === idx && inspect.camera;
      if (isInspected) {
        const cam = inspect.camera;
        cam.getWorldDirection(_camForward);
        _camRight.crossVectors(_camForward, cam.up).normalize();
        _camUp.crossVectors(_camRight, _camForward).normalize();

        const isNarrow = window.innerWidth < 768;
        const dist = isNarrow ? 5.15 : 4.25;
        const leftShift = isNarrow ? 0.92 : 1.38;
        const rightShift = isNarrow ? 0.88 : 1.34;
        const photoBobY = Math.sin(elapsed * 2.15) * 0.085;
        const scrollBobY = Math.sin(elapsed * 2.15 + 1.05) * 0.075;

        _centerWorld.copy(cam.position).addScaledVector(_camForward, dist).addScaledVector(_camUp, photoBobY);
        _leftWorld.copy(_centerWorld).addScaledVector(_camRight, -leftShift);
        _rightWorld.copy(cam.position).addScaledVector(_camForward, dist - 0.15).addScaledVector(_camUp, scrollBobY).addScaledVector(_camRight, rightShift);
        _targetWorldQuat.copy(cam.quaternion);

        const inspectedScale = isNarrow ? 1.32 : 1.56;
        const scrollFinalScale = isNarrow ? 0.92 : 1.12;
        let targetScale = inspectedScale;

        if (inspect.mode === 'flyingToCenter') {
          inspect.t = Math.min(1, inspect.t + dt * 1.75);
          const e = smoothStep(inspect.t);
          _targetWorldPos.lerpVectors(inspect.startWorldPos, _centerWorld, e);
          _targetWorldPos.addScaledVector(_camUp, Math.sin(e * Math.PI) * 0.35);
          _targetWorldQuat.copy(inspect.startWorldQuat).slerp(cam.quaternion, e);
          targetScale = THREE.MathUtils.lerp(inspect.startScale, inspectedScale, e);
          if (inspect.t >= 1) {
            inspect.mode = 'center';
            inspect.t = 0;
          }
        } else if (inspect.mode === 'center') {
          _targetWorldPos.copy(_centerWorld);
          lightBurstGroup.visible = false;
          vintageScroll3D.visible = false;
        } else if (inspect.mode === 'scrollOpening') {
          // Continuous 3-beat choreography (ZERO cuts!):
          // 0.00..0.38: Golden radial light blooms from photo center
          // 0.22..0.68: Photo glides left while 3D rolled scroll emerges from the golden light & arcs right
          // 0.56..1.00: Crimson ribbon unties & 3D European parchment scroll unfurls smoothly in place!
          inspect.t = Math.min(1, inspect.t + dt * 0.72);
          const t = inspect.t;

          // 1. Center Golden Radial Light Burst
          const burstEnv = Math.sin(THREE.MathUtils.clamp(t / 0.58, 0, 1) * Math.PI);
          lightBurstGroup.visible = burstEnv > 0.02;
          if (lightBurstGroup.visible) {
            _burstWorld.copy(_targetWorldPos.lerpVectors(_centerWorld, _leftWorld, smoothStep(THREE.MathUtils.clamp((t - 0.2) / 0.42, 0, 1))));
            _burstWorld.addScaledVector(_camForward, -0.14);
            root.worldToLocal(_burstWorld);
            lightBurstGroup.position.copy(_burstWorld);
            lightBurstGroup.quaternion.copy(cam.quaternion);
            lightBurstGroup.rotateZ(elapsed * 1.4);
            lightBurstGroup.scale.setScalar(0.25 + burstEnv * 2.15);
            burstCoreMat.opacity = burstEnv * 0.92;
            burstHaloMat.opacity = burstEnv * 0.62;
          }

          // 2. Photo glides smoothly to left
          const slideE = smoothStep(THREE.MathUtils.clamp((t - 0.2) / 0.44, 0, 1));
          _targetWorldPos.lerpVectors(_centerWorld, _leftWorld, slideE);

          // 3. 3D European Scroll emerges from the golden light -> arcs right -> unfurls smoothly!
          const flyT = THREE.MathUtils.clamp((t - 0.24) / 0.44, 0, 1);
          const unfurlT = THREE.MathUtils.clamp((t - 0.58) / 0.42, 0, 1);
          if (flyT > 0) {
            const fe = smoothStep(flyT);
            _scrollWorld.lerpVectors(_targetWorldPos, _rightWorld, fe);
            _scrollWorld.addScaledVector(_camUp, Math.sin(fe * Math.PI) * 0.42);
            _scrollWorld.addScaledVector(_camForward, -Math.sin(fe * Math.PI) * 0.35);
            root.worldToLocal(_scrollWorld);
            vintageScroll3D.visible = true;
            vintageScroll3D.position.copy(_scrollWorld);
            vintageScroll3D.quaternion.copy(cam.quaternion);
            vintageScroll3D.rotateZ(Math.sin(fe * Math.PI) * 0.32);
            vintageScroll3D.scale.setScalar(THREE.MathUtils.lerp(0.22, scrollFinalScale, fe));
            applyScrollUnfurl(unfurlT);
          }

          if (t >= 1) {
            inspect.mode = 'scrollOpen';
            lightBurstGroup.visible = false;
            applyScrollUnfurl(1);
          }
        } else if (inspect.mode === 'scrollOpen') {
          _targetWorldPos.copy(_leftWorld);
          lightBurstGroup.visible = false;
          _scrollWorld.copy(_rightWorld);
          root.worldToLocal(_scrollWorld);
          vintageScroll3D.visible = true;
          vintageScroll3D.position.copy(_scrollWorld);
          vintageScroll3D.quaternion.copy(cam.quaternion);
          vintageScroll3D.rotateY(-0.08 + Math.sin(elapsed * 1.1) * 0.03);
          vintageScroll3D.scale.setScalar(scrollFinalScale);
          applyScrollUnfurl(1);
        } else if (inspect.mode === 'scrollClosing') {
          // Reverse seamless motion: 3D parchment rolls up -> ribbon re-ties -> arcs back into golden flash -> photo centers!
          inspect.t = Math.min(1, inspect.t + dt * 0.88);
          const t = inspect.t;
          const rollT = 1 - THREE.MathUtils.clamp(t / 0.42, 0, 1);
          const flyBackT = THREE.MathUtils.clamp((t - 0.36) / 0.44, 0, 1);
          const slideBackT = THREE.MathUtils.clamp((t - 0.52) / 0.48, 0, 1);

          _targetWorldPos.lerpVectors(_leftWorld, _centerWorld, smoothStep(slideBackT));

          if (flyBackT < 0.98) {
            const fe = smoothStep(flyBackT);
            _scrollWorld.lerpVectors(_rightWorld, _targetWorldPos, fe);
            _scrollWorld.addScaledVector(_camUp, Math.sin(fe * Math.PI) * 0.34);
            root.worldToLocal(_scrollWorld);
            vintageScroll3D.visible = true;
            vintageScroll3D.position.copy(_scrollWorld);
            vintageScroll3D.quaternion.copy(cam.quaternion);
            vintageScroll3D.scale.setScalar(THREE.MathUtils.lerp(scrollFinalScale, 0.22, fe));
            applyScrollUnfurl(rollT);
          } else {
            vintageScroll3D.visible = false;
          }

          // Subtle golden absorption flash as the scroll returns into the photo
          const flashEnv = Math.sin(THREE.MathUtils.clamp((t - 0.65) / 0.35, 0, 1) * Math.PI);
          lightBurstGroup.visible = flashEnv > 0.02;
          if (lightBurstGroup.visible) {
            _burstWorld.copy(_targetWorldPos).addScaledVector(_camForward, -0.14);
            root.worldToLocal(_burstWorld);
            lightBurstGroup.position.copy(_burstWorld);
            lightBurstGroup.quaternion.copy(cam.quaternion);
            lightBurstGroup.scale.setScalar(0.2 + flashEnv * 1.45);
            burstCoreMat.opacity = flashEnv * 0.78;
            burstHaloMat.opacity = flashEnv * 0.48;
          }

          if (t >= 1) {
            vintageScroll3D.visible = false;
            lightBurstGroup.visible = false;
            if (inspect.returnAfterScrollClose) {
              inspect.returnAfterScrollClose = false;
              inspect.mode = 'center';
              returnPhotoToTree();
            } else {
              inspect.mode = 'center';
            }
          }
        } else if (inspect.mode === 'returning') {
          inspect.t = Math.min(1, inspect.t + dt * 1.65);
          const e = smoothStep(inspect.t);
          _homeLocal.lerpVectors(m.origin, m.explodeDir, easeExp);
          _homeWorld.copy(_homeLocal);
          photoGroup.localToWorld(_homeWorld);
          _targetWorldPos.lerpVectors(inspect.startWorldPos, _homeWorld, e);
          _targetWorldPos.addScaledVector(_camUp, Math.sin(e * Math.PI) * 0.3);
          targetScale = THREE.MathUtils.lerp(inspect.startScale, 1.02 + easeExp * 0.32, e);
          if (inspect.t >= 1) {
            inspect.mode = 'orbit';
            inspect.idx = -1;
          }
        }

        _localPos.copy(_targetWorldPos);
        photoGroup.worldToLocal(_localPos);
        m.group.position.copy(_localPos);
        m.group.quaternion.copy(_invParentQuat).multiply(_targetWorldQuat);
        m.group.scale.setScalar(targetScale);
        m.frameMat.emissiveIntensity = 0.55;
        return;
      }

      // Normal Zero-Gravity 360° Free Tumbling & Orbital Floating around the Christmas Tree!
      m.group.position.lerpVectors(m.origin, m.explodeDir, easeExp);
      m.group.position.x += Math.sin(elapsed * m.driftFreq + m.phase) * 0.18;
      m.group.position.y += Math.cos(elapsed * (m.driftFreq * 1.3) + m.phase) * 0.22;
      m.group.position.z += Math.sin(elapsed * (m.driftFreq * 0.85) + m.phase * 1.7) * 0.18;

      const isGrabbed = grabbedPhotoIdx === idx;
      const isAimed = highlightedPhotoIdx === idx;
      const spinMult = isGrabbed ? 0.15 : isAimed ? 0.35 : 1.0;
      m.group.rotation.x += m.spinVel.x * dt * spinMult;
      m.group.rotation.y += m.spinVel.y * dt * spinMult;
      m.group.rotation.z += m.spinVel.z * dt * spinMult;

      const boost = isGrabbed ? 0.45 : isAimed ? 0.22 : 0;
      const sc = 1.02 + easeExp * 0.32 + beatValue * 0.12 + boost;
      m.group.scale.setScalar(sc);
      m.frameMat.emissiveIntensity = isGrabbed ? 1.15 : isAimed ? 0.75 : 0.22;
    });

    // Rising embers & falling starry snow: throttle dynamic GPU buffer uploads to 30Hz (zero visual loss!)
    particleUploadAccum += dt;
    if (particleUploadAccum >= 0.032) {
      const stepDt = particleUploadAccum;
      particleUploadAccum = 0;

      const eArr = emberGeo.attributes.position.array;
      const maxY = treeHeight * S + 1.5;
      for (let i = 0; i < EMBER_COUNT; i++) {
        eArr[i * 3] += emberVel[i * 3] * stepDt;
        eArr[i * 3 + 1] += emberVel[i * 3 + 1] * stepDt;
        eArr[i * 3 + 2] += emberVel[i * 3 + 2] * stepDt;
        if (eArr[i * 3 + 1] > maxY) {
          const r = Math.random() * 2.8;
          const a = Math.random() * Math.PI * 2;
          eArr[i * 3] = Math.cos(a) * r;
          eArr[i * 3 + 1] = 0.2;
          eArr[i * 3 + 2] = Math.sin(a) * r;
        }
      }
      emberGeo.attributes.position.needsUpdate = true;

      const sArr = snowGeo.attributes.position.array;
      for (let i = 0; i < SNOW_COUNT; i++) {
        sArr[i * 3 + 1] -= stepDt * 1.1;
        if (sArr[i * 3 + 1] < 0) sArr[i * 3 + 1] = 17.5;
      }
      snowGeo.attributes.position.needsUpdate = true;
    }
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
    inspectPhoto,
    openScrollLetter,
    closeScrollLetter,
    returnPhotoToTree,
    refreshScrollTexture,
    getInspectState,
    getState: () => ({ style, bgKey, explosion: targetExplosion, demoMode }),
    update
  };
}
