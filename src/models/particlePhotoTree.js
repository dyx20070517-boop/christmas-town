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

  // 5. 3D Sculpted Photo Frames + Secret Side Compartment + Flying 3D Rolled Scroll!
  const photoGroup = new THREE.Group();
  treePivot.add(photoGroup);
  let currentPhotos = [];
  const photoMedallions = [];

  // Shared 3D Rolled Parchment Scroll tied with a Crimson Silk Ribbon (flies out of the frame's secret compartment!)
  const flyingScroll3D = new THREE.Group();
  flyingScroll3D.visible = false;
  const parchmentMat3D = new THREE.MeshStandardMaterial({ color: 0xf6e7c5, roughness: 0.72 });
  const scrollKnobMat = new THREE.MeshStandardMaterial({ color: 0xd9ad4e, metalness: 0.82, roughness: 0.24 });
  const scrollRibbonMat = new THREE.MeshStandardMaterial({ color: 0xa81322, roughness: 0.32, metalness: 0.12 });

  const scrollCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.86, 18), parchmentMat3D);
  scrollCyl.rotation.z = Math.PI / 2;
  const scrollRibbonBand = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.118, 0.13, 18), scrollRibbonMat);
  scrollRibbonBand.rotation.z = Math.PI / 2;
  [-0.45, 0.45].forEach((kx) => {
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), scrollKnobMat);
    knob.position.x = kx;
    flyingScroll3D.add(knob);
  });
  [-0.08, 0.08].forEach((bx) => {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.022, 6, 12), scrollRibbonMat);
    loop.position.set(bx, 0.14, 0.03);
    loop.rotation.z = bx > 0 ? -0.4 : 0.4;
    flyingScroll3D.add(loop);
  });
  flyingScroll3D.add(scrollCyl, scrollRibbonBand);
  root.add(flyingScroll3D);

  // Interactive Photo Inspection & Secret Scroll State Machine
  const inspect = {
    mode: 'orbit', // 'orbit' | 'flyingToCenter' | 'center' | 'scrollOpening' | 'scrollOpen' | 'scrollClosing' | 'returning'
    idx: -1,
    t: 0,
    camera: null,
    startWorldPos: new THREE.Vector3(),
    startWorldQuat: new THREE.Quaternion(),
    startScale: 1.0,
    compartmentOpen: 0,
    onScrollReady: null,
    onScrollClosed: null,
    returnAfterScrollClose: false
  };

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

      // Secret Side Compartment on the RIGHT edge of the 3D frame (swings open to launch the rolled scroll!)
      const compartmentRecess = new THREE.Mesh(
        new THREE.BoxGeometry(0.05, 0.56, 0.075),
        new THREE.MeshBasicMaterial({ color: 0xffd778 })
      );
      compartmentRecess.position.set(0.61, 0, 0);
      compartmentRecess.visible = false;
      const compartmentPivot = new THREE.Group();
      compartmentPivot.position.set(0.63, 0, -0.045);
      const compartmentDoor = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.58, 0.095), frameMat);
      compartmentDoor.position.set(0, 0, 0.045);
      compartmentPivot.add(compartmentDoor);
      frameGroup.add(compartmentRecess, compartmentPivot);

      const img = new Image();
      img.onload = () => {
        photoMat.map = makeSquarePhotoTexture(img);
        photoMat.needsUpdate = true;
        if (idx === 0) samplePrimaryPhotoOntoParticles(img);
      };
      img.src = photo.dataUrl;

      tagInteractive(frameGroup, {
        type: 'photoFrame',
        photoIndex: idx,
        label: `🖼️ ${photo.caption || '圣诞记忆照片'}（点击飞到镜头前 · 再次点击开启秘密卷轴信件 · 长按2秒看原图）`
      });

      // Independent zero-gravity 360° free tumbling velocities & gentle orbital drift per frame!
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
        compartmentPivot,
        compartmentRecess,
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

  // Public Inspection & Secret Scroll Letter Flight API
  function inspectPhoto(idx, cam) {
    const m = photoMedallions[idx];
    if (!m || !cam) return false;
    inspect.camera = cam;
    inspect.idx = idx;
    inspect.mode = 'flyingToCenter';
    inspect.t = 0;
    inspect.compartmentOpen = 0;
    inspect.returnAfterScrollClose = false;
    m.group.getWorldPosition(inspect.startWorldPos);
    m.group.getWorldQuaternion(inspect.startWorldQuat);
    inspect.startScale = m.group.scale.x;
    flyingScroll3D.visible = false;
    return true;
  }

  function openScrollLetter(onReady) {
    if (inspect.mode !== 'center' || inspect.idx < 0) return false;
    inspect.mode = 'scrollOpening';
    inspect.t = 0;
    inspect.onScrollReady = onReady || null;
    return true;
  }

  function closeScrollLetter(onClosed, thenReturnToTree = false) {
    if ((inspect.mode !== 'scrollOpen' && inspect.mode !== 'scrollOpening') || inspect.idx < 0) return false;
    inspect.mode = 'scrollClosing';
    inspect.t = 0;
    inspect.onScrollClosed = onClosed || null;
    inspect.returnAfterScrollClose = thenReturnToTree;
    return true;
  }

  function returnPhotoToTree() {
    if (inspect.mode === 'orbit' || inspect.idx < 0) return false;
    if (inspect.mode === 'scrollOpen' || inspect.mode === 'scrollOpening') {
      closeScrollLetter(null, true);
      return true;
    }
    const m = photoMedallions[inspect.idx];
    if (m) {
      m.group.getWorldPosition(inspect.startWorldPos);
      m.group.getWorldQuaternion(inspect.startWorldQuat);
      inspect.startScale = m.group.scale.x;
      m.compartmentPivot.rotation.y = 0;
      m.compartmentRecess.visible = false;
    }
    flyingScroll3D.visible = false;
    inspect.mode = 'returning';
    inspect.t = 0;
    return true;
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

    // Zero-Gravity 360° Free Tumbling & Orbital Floating + Camera-Front Inspection Flight!
    const easeExp = 1 - Math.pow(1 - explosion, 3);
    const smoothStep = (x) => x * x * (3 - 2 * x);
    const parentWorldQuat = new THREE.Quaternion();
    const invParentQuat = new THREE.Quaternion();
    photoGroup.getWorldQuaternion(parentWorldQuat);
    invParentQuat.copy(parentWorldQuat).invert();

    photoMedallions.forEach((m, idx) => {
      const isInspected = inspect.mode !== 'orbit' && inspect.idx === idx && inspect.camera;
      if (isInspected) {
        const cam = inspect.camera;
        const camForward = new THREE.Vector3();
        cam.getWorldDirection(camForward);
        const camRight = new THREE.Vector3().crossVectors(camForward, cam.up).normalize();
        const camUp = new THREE.Vector3().crossVectors(camRight, camForward).normalize();

        const isNarrow = window.innerWidth < 768;
        const dist = isNarrow ? 5.2 : 4.35;
        const leftShift = isNarrow ? 0.95 : 1.55;
        const rightShift = isNarrow ? 0.85 : 1.45;
        const bobY = Math.sin(elapsed * 2.15) * 0.085;

        const centerWorld = cam.position
          .clone()
          .addScaledVector(camForward, dist)
          .addScaledVector(camUp, bobY);
        const leftWorld = centerWorld.clone().addScaledVector(camRight, -leftShift);
        const rightWorld = centerWorld.clone().addScaledVector(camRight, rightShift);
        const faceCamQuat = cam.quaternion.clone();
        const inspectedScale = isNarrow ? 1.38 : 1.62;

        let targetWorldPos = centerWorld;
        let targetWorldQuat = faceCamQuat;
        let targetScale = inspectedScale;

        if (inspect.mode === 'flyingToCenter') {
          inspect.t = Math.min(1, inspect.t + dt * 1.75);
          const e = smoothStep(inspect.t);
          targetWorldPos = new THREE.Vector3().lerpVectors(inspect.startWorldPos, centerWorld, e);
          targetWorldPos.addScaledVector(camUp, Math.sin(e * Math.PI) * 0.35);
          targetWorldQuat = inspect.startWorldQuat.clone().slerp(faceCamQuat, e);
          targetScale = THREE.MathUtils.lerp(inspect.startScale, inspectedScale, e);
          if (inspect.t >= 1) {
            inspect.mode = 'center';
            inspect.t = 0;
          }
        } else if (inspect.mode === 'center') {
          targetWorldPos = centerWorld;
          m.compartmentPivot.rotation.y *= 0.82;
          m.compartmentRecess.visible = m.compartmentPivot.rotation.y > 0.06;
        } else if (inspect.mode === 'scrollOpening') {
          inspect.t = Math.min(1, inspect.t + dt * 0.95);
          const slideE = smoothStep(Math.min(1, inspect.t / 0.45));
          targetWorldPos = new THREE.Vector3().lerpVectors(centerWorld, leftWorld, slideE);

          // Open right-side secret compartment door!
          const doorE = smoothStep(THREE.MathUtils.clamp((inspect.t - 0.18) / 0.3, 0, 1));
          m.compartmentPivot.rotation.y = doorE * 1.95;
          m.compartmentRecess.visible = doorE > 0.05;

          // Launch 3D rolled scroll with crimson ribbon out of the compartment -> right side!
          const flyT = THREE.MathUtils.clamp((inspect.t - 0.35) / 0.65, 0, 1);
          if (flyT > 0 && flyT < 0.98) {
            const fe = smoothStep(flyT);
            const launchOrigin = leftWorld.clone().addScaledVector(camRight, 0.95);
            const scrollWorld = new THREE.Vector3().lerpVectors(launchOrigin, rightWorld, fe);
            scrollWorld.addScaledVector(camUp, Math.sin(fe * Math.PI) * 0.45);
            root.worldToLocal(scrollWorld);
            flyingScroll3D.visible = true;
            flyingScroll3D.position.copy(scrollWorld);
            flyingScroll3D.quaternion.copy(faceCamQuat);
            flyingScroll3D.rotateZ(Math.sin(fe * Math.PI) * 0.45);
            flyingScroll3D.scale.setScalar(0.55 + fe * 0.72);
          } else {
            flyingScroll3D.visible = false;
          }

          if (inspect.t >= 1) {
            inspect.mode = 'scrollOpen';
            flyingScroll3D.visible = false;
            if (inspect.onScrollReady) inspect.onScrollReady(idx);
          }
        } else if (inspect.mode === 'scrollOpen') {
          targetWorldPos = leftWorld;
          m.compartmentPivot.rotation.y = 1.95;
          m.compartmentRecess.visible = true;
          flyingScroll3D.visible = false;
        } else if (inspect.mode === 'scrollClosing') {
          inspect.t = Math.min(1, inspect.t + dt * 1.15);
          const flyBackT = THREE.MathUtils.clamp(inspect.t / 0.58, 0, 1);
          const doorCloseT = THREE.MathUtils.clamp((inspect.t - 0.5) / 0.25, 0, 1);
          const slideBackT = THREE.MathUtils.clamp((inspect.t - 0.58) / 0.42, 0, 1);

          targetWorldPos = new THREE.Vector3().lerpVectors(leftWorld, centerWorld, smoothStep(slideBackT));
          m.compartmentPivot.rotation.y = (1 - smoothStep(doorCloseT)) * 1.95;
          m.compartmentRecess.visible = m.compartmentPivot.rotation.y > 0.05;

          if (flyBackT < 0.96) {
            const fe = smoothStep(flyBackT);
            const launchOrigin = leftWorld.clone().addScaledVector(camRight, 0.95);
            const scrollWorld = new THREE.Vector3().lerpVectors(rightWorld, launchOrigin, fe);
            scrollWorld.addScaledVector(camUp, Math.sin(fe * Math.PI) * 0.38);
            root.worldToLocal(scrollWorld);
            flyingScroll3D.visible = true;
            flyingScroll3D.position.copy(scrollWorld);
            flyingScroll3D.quaternion.copy(faceCamQuat);
            flyingScroll3D.scale.setScalar(1.25 - fe * 0.7);
          } else {
            flyingScroll3D.visible = false;
          }

          if (inspect.t >= 1) {
            flyingScroll3D.visible = false;
            m.compartmentPivot.rotation.y = 0;
            m.compartmentRecess.visible = false;
            if (inspect.onScrollClosed) inspect.onScrollClosed();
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
          const homeLocal = new THREE.Vector3().lerpVectors(m.origin, m.explodeDir, easeExp);
          const homeWorld = homeLocal.clone();
          photoGroup.localToWorld(homeWorld);
          targetWorldPos = new THREE.Vector3().lerpVectors(inspect.startWorldPos, homeWorld, e);
          targetWorldPos.addScaledVector(camUp, Math.sin(e * Math.PI) * 0.3);
          targetScale = THREE.MathUtils.lerp(inspect.startScale, 1.02 + easeExp * 0.32, e);
          if (inspect.t >= 1) {
            inspect.mode = 'orbit';
            inspect.idx = -1;
          }
        }

        const localPos = targetWorldPos.clone();
        photoGroup.worldToLocal(localPos);
        m.group.position.copy(localPos);
        m.group.quaternion.copy(invParentQuat).multiply(targetWorldQuat);
        m.group.scale.setScalar(targetScale);
        m.frameMat.emissiveIntensity = 0.55;
        return;
      }

      // Normal Zero-Gravity 360° Free Tumbling & Orbital Floating around the Christmas Tree!
      m.compartmentPivot.rotation.y = 0;
      m.compartmentRecess.visible = false;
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
    inspectPhoto,
    openScrollLetter,
    closeScrollLetter,
    returnPhotoToTree,
    getInspectState,
    getState: () => ({ style, bgKey, explosion: targetExplosion, demoMode }),
    update
  };
}
