import * as THREE from 'three';
import { createRoundedBoxGeo } from './models/proModelingKit.js?v=202612080135';

function makeCanvasTex(w, h, drawFn, { repeat = [1, 1], srgb = true } = {}) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  drawFn(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  if (repeat[0] !== 1 || repeat[1] !== 1) {
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat[0], repeat[1]);
  }
  t.anisotropy = 4;
  return t;
}

export function createCruiseTextures() {
  const teakMap = makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#c89864';
    ctx.fillRect(0, 0, w, h);
    const plankH = 32;
    for (let row = 0; row < h / plankH; row++) {
      const y = row * plankH;
      const shade = ((row * 37) % 19) - 9;
      ctx.fillStyle = `rgb(${202 + shade}, ${152 + Math.round(shade * 0.8)}, ${100 + Math.round(shade * 0.55)})`;
      ctx.fillRect(0, y, w, plankH - 2);
      for (let g = 0; g < 18; g++) {
        const gy = y + 2 + ((g * 13 + row * 7) % (plankH - 5));
        ctx.fillStyle = g % 2 === 0 ? 'rgba(110,68,32,0.12)' : 'rgba(255,232,198,0.12)';
        ctx.fillRect(0, gy, w, 1.4);
      }
      ctx.fillStyle = '#4e341c';
      ctx.fillRect(0, y + plankH - 2.5, w, 2.5);
      const offset = (row % 2) * 128 + ((row * 43) % 48);
      for (let x = offset; x < w; x += 256) {
        ctx.fillRect(x, y, 2.2, plankH);
        ctx.fillStyle = '#8b6840';
        ctx.beginPath(); ctx.arc(x - 8, y + plankH * 0.5, 1.8, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(x + 10, y + plankH * 0.5, 1.8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#4e341c';
      }
    }
  }, { repeat: [6, 3], srgb: true });

  const teakBump = makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#d0d0d0';
    ctx.fillRect(0, 0, w, h);
    for (let row = 0; row < h / 32; row++) {
      const y = row * 32;
      ctx.fillStyle = '#404040';
      ctx.fillRect(0, y + 29.5, w, 2.5);
      for (let g = 0; g < 14; g++) {
        ctx.fillStyle = g % 2 === 0 ? '#bcbcbc' : '#dcdcdc';
        ctx.fillRect(0, y + ((g * 7 + row * 5) % 27), w, 1.2);
      }
      const off = (row % 2) * 128;
      ctx.fillStyle = '#4a4a4a';
      ctx.fillRect(off, y, 2.2, 32);
    }
  }, { repeat: [6, 3], srgb: false });

  const whiteTileMap = makeCanvasTex(512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#e7edf2';
    ctx.fillRect(0, 0, w, h);
    const th = 32;
    const tw = 64;
    for (let r = 0; r < h / th; r++) {
      const off = (r % 2) * (tw * 0.5);
      for (let col = -1; col < w / tw + 1; col++) {
        const x = col * tw + off;
        const y = r * th;
        const v = 244 + (((r * 13 + col * 7) % 9) - 4);
        ctx.fillStyle = `rgb(${v}, ${v + 1}, ${Math.min(255, v + 4)})`;
        ctx.fillRect(x + 2, y + 2, tw - 4, th - 4);
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.fillRect(x + 2, y + 2, tw - 4, 3);
        ctx.fillStyle = 'rgba(130,152,172,0.22)';
        ctx.fillRect(x + 2, y + th - 4, tw - 4, 2);
      }
    }
  }, { repeat: [4, 2], srgb: true });

  const whiteTileBump = makeCanvasTex(512, 256, (ctx, w, h) => {
    ctx.fillStyle = '#707070';
    ctx.fillRect(0, 0, w, h);
    const th = 32;
    const tw = 64;
    ctx.fillStyle = '#e8e8e8';
    for (let r = 0; r < h / th; r++) {
      const off = (r % 2) * (tw * 0.5);
      for (let col = -1; col < w / tw + 1; col++) {
        ctx.fillRect(col * tw + off + 2.5, r * th + 2.5, tw - 5, th - 5);
      }
    }
  }, { repeat: [4, 2], srgb: false });

  const poolTileMap = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#15749c';
    ctx.fillRect(0, 0, w, h);
    const s = 16;
    const palette = ['#2ec4e8', '#42d4f0', '#24b4dc', '#5ee0f5', '#22a6d0', '#38ccf0'];
    for (let r = 0; r < h / s; r++) {
      for (let col = 0; col < w / s; col++) {
        ctx.fillStyle = palette[(r * 11 + col * 17) % palette.length];
        ctx.fillRect(col * s + 1.4, r * s + 1.4, s - 2.8, s - 2.8);
      }
    }
  }, { repeat: [4, 4], srgb: true });

  const sandCausticMap = makeCanvasTex(512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#b9a882';
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 8) {
      const alpha = 0.08 + 0.06 * Math.sin(y * 0.14);
      ctx.fillStyle = `rgba(255, 244, 214, ${alpha.toFixed(3)})`;
      ctx.fillRect(0, y, w, 4);
    }
    ctx.strokeStyle = 'rgba(130, 248, 255, 0.42)';
    ctx.lineWidth = 3.4;
    for (let i = 0; i < 22; i++) {
      ctx.beginPath();
      const cx = ((i * 97) % w);
      const cy = ((i * 151) % h);
      const rx = 38 + (i % 5) * 18;
      const ry = 26 + ((i * 3) % 4) * 14;
      ctx.ellipse(cx, cy, rx, ry, (i * 0.5) % Math.PI, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255, 252, 224, 0.34)';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 18; i++) {
      ctx.beginPath();
      const cx = ((i * 139 + 40) % w);
      const cy = ((i * 83 + 22) % h);
      ctx.ellipse(cx, cy, 28 + (i % 4) * 14, 20 + (i % 3) * 12, i * 0.7, 0, Math.PI * 2);
      ctx.stroke();
    }
  }, { repeat: [6, 6], srgb: true });

  const makeStripe = (c1, c2) => makeCanvasTex(256, 256, (ctx, w, h) => {
    for (let x = 0; x < w; x += 32) {
      ctx.fillStyle = (x / 32) % 2 === 0 ? c1 : c2;
      ctx.fillRect(x, 0, 32, h);
    }
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    for (let y = 0; y < h; y += 6) ctx.fillRect(0, y, w, 1.5);
  }, { repeat: [1, 1], srgb: true });

  const stripePinkMap = makeStripe('#ff7ca8', '#fff8fb');
  const stripeAquaMap = makeStripe('#28c2dc', '#f6fdff');
  const stripeCoralMap = makeStripe('#ff6f5c', '#fff7f2');

  const boutiqueSignMap = makeCanvasTex(512, 128, (ctx, w, h) => {
    ctx.fillStyle = '#0e5d7a';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#f8e09e';
    ctx.lineWidth = 7;
    ctx.strokeRect(9, 9, w - 18, h - 18);
    ctx.fillStyle = '#fff9ee';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SOLAIRE SWIM & CAFÉ', w / 2, h / 2 - 2);
    ctx.fillStyle = '#9fe9ff';
    ctx.font = '600 18px sans-serif';
    ctx.fillText('RESORT BOUTIQUE · MILKSHAKE BAR', w / 2, h - 28);
  });

  const barSignMap = makeCanvasTex(512, 128, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#ff789e');
    g.addColorStop(0.5, '#ffad6a');
    g.addColorStop(1, '#3ecbe8');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx.lineWidth = 6;
    ctx.strokeRect(8, 8, w - 16, h - 16);
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 44px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.28)';
    ctx.shadowBlur = 8;
    ctx.fillText('PEARL SUNSET BAR', w / 2, h / 2);
  });

  const sealSkinMap = makeCanvasTex(256, 256, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#96a8ba');
    g.addColorStop(0.62, '#b4c2d0');
    g.addColorStop(1, '#f2f5f8');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 48; i++) {
      const sx = (i * 59 + 17) % w;
      const sy = (i * 43 + 9) % Math.floor(h * 0.72);
      const r = 4 + (i % 6);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(68,80,96,0.52)' : 'rgba(90,104,122,0.34)';
      ctx.beginPath();
      ctx.ellipse(sx, sy, r * 1.25, r * 0.8, (i * 0.4) % Math.PI, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  const turtleShellMap = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#295f4a';
    ctx.fillRect(0, 0, w, h);
    for (let r = 0; r < 6; r++) {
      for (let col = 0; col < 6; col++) {
        const cx = col * 44 + (r % 2) * 22 + 16;
        const cy = r * 42 + 16;
        ctx.fillStyle = '#d4a652';
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI * 2 + 0.52;
          const px = cx + Math.cos(a) * 19;
          const py = cy + Math.sin(a) * 19;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = (r + col) % 2 === 0 ? '#357459' : '#2c644d';
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI * 2 + 0.52;
          const px = cx + Math.cos(a) * 15;
          const py = cy + Math.sin(a) * 15;
          if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      }
    }
  });

  const mantaBackMap = makeCanvasTex(256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#183454';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(220,240,255,0.45)';
    ctx.beginPath();
    ctx.ellipse(90, 96, 36, 18, -0.5, 0, Math.PI * 2);
    ctx.ellipse(166, 96, 36, 18, 0.5, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 24; i++) {
      ctx.fillStyle = 'rgba(180,224,255,0.28)';
      ctx.beginPath();
      ctx.arc((i * 73) % w, (i * 41) % h, 2 + (i % 3), 0, Math.PI * 2);
      ctx.fill();
    }
  });

  return {
    teakMap, teakBump,
    whiteTileMap, whiteTileBump,
    poolTileMap, sandCausticMap,
    stripePinkMap, stripeAquaMap, stripeCoralMap,
    boutiqueSignMap, barSignMap,
    sealSkinMap, turtleShellMap, mantaBackMap
  };
}

function buildSculptedSpineGeo(points, radiusFn, tubularSegs = 24, radialSegs = 12) {
  const curve = new THREE.CatmullRomCurve3(points);
  const frames = curve.computeFrenetFrames(tubularSegs, false);
  const verts = [];
  const uvs = [];
  const indices = [];
  for (let i = 0; i <= tubularSegs; i++) {
    const t = i / tubularSegs;
    const p = curve.getPointAt(t);
    const n = frames.normals[i];
    const b = frames.binormals[i];
    const rVal = radiusFn(t);
    const rx = typeof rVal === 'number' ? rVal : rVal[0];
    const ry = typeof rVal === 'number' ? rVal : rVal[1];
    for (let j = 0; j <= radialSegs; j++) {
      const v = j / radialSegs;
      const ang = v * Math.PI * 2;
      const cx = Math.cos(ang) * rx;
      const cy = Math.sin(ang) * ry;
      verts.push(
        p.x + cx * n.x + cy * b.x,
        p.y + cx * n.y + cy * b.y,
        p.z + cx * n.z + cy * b.z
      );
      uvs.push(t, v);
    }
  }
  const stride = radialSegs + 1;
  for (let i = 0; i < tubularSegs; i++) {
    for (let j = 0; j < radialSegs; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      indices.push(a, b, d, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export function createSculptedSpeedboat({ primaryColor = 0xffffff, stripeColor = 0xff5a5f, cushionColor = 0xf4ece0, teakMap } = {}) {
  const boat = new THREE.Group();
  const hullMat = new THREE.MeshPhysicalMaterial({ color: primaryColor, roughness: 0.16, clearcoat: 0.85, clearcoatRoughness: 0.12 });
  const stripeMat = new THREE.MeshPhysicalMaterial({ color: stripeColor, roughness: 0.2, clearcoat: 0.7 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe6edf4, metalness: 0.88, roughness: 0.18 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x204868, transparent: true, opacity: 0.56, roughness: 0.05, clearcoat: 1.0, side: THREE.DoubleSide });
  const leatherMat = new THREE.MeshStandardMaterial({ color: cushionColor, roughness: 0.62 });
  const teakFloorMat = teakMap
    ? new THREE.MeshStandardMaterial({ map: teakMap, roughness: 0.65 })
    : new THREE.MeshStandardMaterial({ color: 0xb9824e, roughness: 0.68 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1a2028, roughness: 0.42, metalness: 0.35 });

  // Pointed Deep-V hull via ExtrudeGeometry rotated horizontally (+Z = forward bow!)
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-1.35, -3.1);
  hullShape.lineTo(1.35, -3.1);
  hullShape.quadraticCurveTo(1.52, -0.3, 1.18, 1.45);
  hullShape.quadraticCurveTo(0.68, 2.95, 0, 3.65);
  hullShape.quadraticCurveTo(-0.68, 2.95, -1.18, 1.45);
  hullShape.quadraticCurveTo(-1.52, -0.3, -1.35, -3.1);
  const hullGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 0.96, bevelEnabled: true, bevelThickness: 0.24, bevelSize: 0.14, bevelSegments: 3
  });
  hullGeo.rotateX(Math.PI / 2);
  hullGeo.translate(0, 0.84, 0);
  const hull = new THREE.Mesh(hullGeo, hullMat);

  // Tapered Deep-V keel chine below waterline
  const keelGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 0.42, bevelEnabled: true, bevelThickness: 0.18, bevelSize: 0.08, bevelSegments: 2
  });
  keelGeo.rotateX(Math.PI / 2);
  keelGeo.scale(0.86, 1.0, 0.96);
  keelGeo.translate(0, -0.02, -0.05);
  const keel = new THREE.Mesh(keelGeo, stripeMat);

  // Accent sheer stripe hugging the outer hull
  const stripeGeo = new THREE.ExtrudeGeometry(hullShape, {
    depth: 0.18, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.05, bevelSegments: 1
  });
  stripeGeo.rotateX(Math.PI / 2);
  stripeGeo.scale(1.03, 1.0, 1.01);
  stripeGeo.translate(0, 0.56, 0);
  const stripe = new THREE.Mesh(stripeGeo, stripeMat);

  // Teak foredeck & recessed rear swim platform
  const foredeckShape = new THREE.Shape();
  foredeckShape.moveTo(-1.05, 0.8);
  foredeckShape.lineTo(1.05, 0.8);
  foredeckShape.quadraticCurveTo(0.62, 2.55, 0, 3.22);
  foredeckShape.quadraticCurveTo(-0.62, 2.55, -1.05, 0.8);
  const foreGeo = new THREE.ExtrudeGeometry(foredeckShape, { depth: 0.12, bevelEnabled: false });
  foreGeo.rotateX(Math.PI / 2);
  foreGeo.translate(0, 1.12, 0);
  const foredeck = new THREE.Mesh(foreGeo, teakFloorMat);

  const swimPlat = new THREE.Mesh(createRoundedBoxGeo(2.55, 0.16, 0.88, 0.05, 2), teakFloorMat);
  swimPlat.position.set(0, 0.28, -3.45);
  const cockpitFloor = new THREE.Mesh(createRoundedBoxGeo(2.25, 0.10, 3.3, 0.04, 1), teakFloorMat);
  cockpitFloor.position.set(0, 0.72, -1.0);

  // Chrome bow rail & cleats
  [-1, 1].forEach((side) => {
    const railPts = [
      new THREE.Vector3(side * 0.96, 1.24, 0.95),
      new THREE.Vector3(side * 0.72, 1.32, 2.05),
      new THREE.Vector3(side * 0.16, 1.34, 3.05)
    ];
    const rail = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts), 14, 0.032, 6, false), chromeMat);
    const cleat = new THREE.Mesh(createRoundedBoxGeo(0.08, 0.06, 0.28, 0.02, 1), chromeMat);
    cleat.position.set(side * 1.18, 1.14, -2.55);
    boat.add(rail, cleat);
  });

  // Curved tinted wraparound windshield framed in brushed aluminum
  const wsPts = [
    new THREE.Vector3(-1.12, 1.16, -0.15),
    new THREE.Vector3(-0.98, 1.56, 0.62),
    new THREE.Vector3(0, 1.66, 1.06),
    new THREE.Vector3(0.98, 1.56, 0.62),
    new THREE.Vector3(1.12, 1.16, -0.15)
  ];
  const wsTopCurve = new THREE.CatmullRomCurve3(wsPts);
  const wsFrame = new THREE.Mesh(new THREE.TubeGeometry(wsTopCurve, 24, 0.042, 8, false), chromeMat);
  const wsGlass = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.18, 0.56, 20, 1, true, -Math.PI * 0.52, Math.PI * 1.04), glassMat);
  wsGlass.position.set(0, 1.34, -0.02);
  wsGlass.scale.set(1.0, 1.0, 0.95);
  wsGlass.rotation.x = -0.32;

  // Cockpit dashboard, glowing gauges, steering wheel, captain seats & rear lounge bench
  const dash = new THREE.Mesh(createRoundedBoxGeo(1.96, 0.44, 0.52, 0.06, 2), darkMat);
  dash.position.set(0, 0.96, 0.42);
  const gauge = new THREE.Mesh(new THREE.CircleGeometry(0.075, 12), new THREE.MeshBasicMaterial({ color: 0x3ef2ff }));
  gauge.position.set(0.18, 1.08, 0.14); gauge.rotation.y = Math.PI;
  const steerPivot = new THREE.Group();
  steerPivot.position.set(0.42, 1.06, 0.08);
  steerPivot.rotation.x = 0.42;
  const wheelRim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.028, 8, 18), darkMat);
  const wheelHub = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.06, 10), chromeMat);
  wheelHub.rotation.x = Math.PI / 2;
  const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.032, 0.025), chromeMat);
  steerPivot.add(wheelRim, wheelHub, spoke);

  [-0.56, 0.56].forEach((sx) => {
    const seatBase = new THREE.Mesh(createRoundedBoxGeo(0.56, 0.24, 0.54, 0.06, 2), leatherMat);
    seatBase.position.set(sx, 0.92, -0.68);
    const seatBack = new THREE.Mesh(createRoundedBoxGeo(0.54, 0.62, 0.16, 0.06, 2), leatherMat);
    seatBack.position.set(sx, 1.24, -0.92); seatBack.rotation.x = -0.14;
    const trim = new THREE.Mesh(createRoundedBoxGeo(0.56, 0.08, 0.17, 0.02, 1), stripeMat);
    trim.position.set(sx, 1.48, -0.95); trim.rotation.x = -0.14;
    boat.add(seatBase, seatBack, trim);
  });
  const rearBench = new THREE.Mesh(createRoundedBoxGeo(2.05, 0.34, 0.72, 0.08, 2), leatherMat);
  rearBench.position.set(0, 0.95, -2.28);
  const rearBack = new THREE.Mesh(createRoundedBoxGeo(2.08, 0.54, 0.22, 0.08, 2), leatherMat);
  rearBack.position.set(0, 1.28, -2.62);

  // Twin Chrome Outboard Engines w/ Spinning Propellers
  const props = [];
  [-0.54, 0.54].forEach((ox) => {
    const cowling = new THREE.Mesh(createRoundedBoxGeo(0.42, 0.56, 0.66, 0.10, 2), hullMat);
    cowling.position.set(ox, 0.92, -3.45);
    const cap = new THREE.Mesh(createRoundedBoxGeo(0.40, 0.10, 0.60, 0.03, 1), stripeMat);
    cap.position.set(ox, 1.22, -3.45);
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.72, 0.28), darkMat);
    leg.position.set(ox, 0.35, -3.52);
    const propPivot = new THREE.Group();
    propPivot.position.set(ox, 0.02, -3.72);
    for (let b = 0; b < 3; b++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.03), chromeMat);
      blade.rotation.z = (b / 3) * Math.PI * 2;
      blade.position.set(Math.sin((b / 3) * Math.PI * 2) * 0.1, Math.cos((b / 3) * Math.PI * 2) * 0.1, 0);
      propPivot.add(blade);
    }
    props.push(propPivot);
    boat.add(cowling, cap, leg, propPivot);
  });

  // Dynamic V-shaped white foam wake behind transom
  const wakeGroup = new THREE.Group();
  const wakeMat = new THREE.MeshBasicMaterial({ color: 0xf4fcff, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false });
  [-1, 1].forEach((side) => {
    const arm = new THREE.Mesh(new THREE.PlaneGeometry(0.85, 8.8), wakeMat);
    arm.rotation.x = -Math.PI / 2;
    arm.rotation.z = side * 0.30;
    arm.position.set(side * 1.95, 0.12, -7.8);
    wakeGroup.add(arm);
  });
  const centerWash = new THREE.Mesh(new THREE.PlaneGeometry(1.45, 7.6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.45, side: THREE.DoubleSide, depthWrite: false }));
  centerWash.rotation.x = -Math.PI / 2;
  centerWash.position.set(0, 0.11, -7.3);
  wakeGroup.add(centerWash);

  boat.add(hull, keel, stripe, foredeck, swimPlat, cockpitFloor, wsFrame, wsGlass, dash, gauge, steerPivot, rearBench, rearBack, wakeGroup);
  boat.userData.steeringWheel = steerPivot;
  boat.userData.props = props;
  boat.userData.wakeGroup = wakeGroup;
  return boat;
}

export function createSculptedSubmarine() {
  const sub = new THREE.Group();
  const yellowMat = new THREE.MeshPhysicalMaterial({ color: 0xf7c52a, roughness: 0.24, clearcoat: 0.78 });
  const titaniumMat = new THREE.MeshStandardMaterial({ color: 0xc2ccd6, metalness: 0.78, roughness: 0.28 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x202834, roughness: 0.44, metalness: 0.4 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xf0be54, metalness: 0.85, roughness: 0.22 });
  const bubbleMat = new THREE.MeshPhysicalMaterial({
    color: 0xdff8ff, transparent: true, opacity: 0.28, roughness: 0.03,
    clearcoat: 1.0, metalness: 0.06, side: THREE.DoubleSide, depthWrite: false
  });

  // Crystal-clear Triton-style spherical acrylic cockpit dome (+Z forward)
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.45, 28, 22), bubbleMat);
  dome.position.set(0, 0.12, 1.05);
  const clampRing = new THREE.Mesh(new THREE.TorusGeometry(1.42, 0.11, 12, 32), titaniumMat);
  clampRing.position.set(0, 0.12, 0.58);

  // Interior twin cockpit seats & glowing cyan sonar console
  const floorDisk = new THREE.Mesh(new THREE.CylinderGeometry(1.18, 1.05, 0.18, 20), darkMat);
  floorDisk.position.set(0, -0.78, 0.92);
  const consoleBox = new THREE.Mesh(createRoundedBoxGeo(0.92, 0.46, 0.36, 0.06, 1), darkMat);
  consoleBox.position.set(0, -0.32, 1.66);
  const sonarScr = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.28), new THREE.MeshBasicMaterial({ color: 0x38f6ff }));
  sonarScr.position.set(0, -0.24, 1.46); sonarScr.rotation.y = Math.PI;
  [-0.42, 0.42].forEach((sx) => {
    const sBase = new THREE.Mesh(createRoundedBoxGeo(0.42, 0.18, 0.42, 0.05, 1), new THREE.MeshStandardMaterial({ color: 0x1e6084, roughness: 0.6 }));
    sBase.position.set(sx, -0.58, 0.85);
    const sBack = new THREE.Mesh(createRoundedBoxGeo(0.40, 0.56, 0.12, 0.05, 1), new THREE.MeshStandardMaterial({ color: 0x26749c, roughness: 0.6 }));
    sBack.position.set(sx, -0.26, 0.62);
    sub.add(sBase, sBack);
  });

  // Sculpted expedition-yellow fiberglass saddle body behind dome
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(1.08, 1.95, 10, 20), yellowMat);
  body.rotation.x = Math.PI / 2;
  body.position.set(0, 0.08, -0.92);
  const conning = new THREE.Mesh(createRoundedBoxGeo(0.76, 0.82, 1.45, 0.22, 2), yellowMat);
  conning.position.set(0, 1.24, -0.55);
  const hatch = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.16, 16), titaniumMat);
  hatch.position.set(0, 1.70, -0.45);
  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff6242 }));
  beacon.position.set(0, 1.88, -0.45);

  // Side titanium ballast pontoons & landing skids
  [-1.32, 1.32].forEach((px) => {
    const pontoon = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 2.55, 8, 14), titaniumMat);
    pontoon.rotation.x = Math.PI / 2;
    pontoon.position.set(px, -0.78, -0.35);
    const skid = new THREE.Mesh(createRoundedBoxGeo(0.18, 0.12, 2.9, 0.04, 1), darkMat);
    skid.position.set(px, -1.16, -0.35);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.22, 14), yellowMat);
    band.rotation.x = Math.PI / 2;
    band.position.set(px, -0.78, 0.2);
    sub.add(pontoon, skid, band);
  });

  // Twin Shrouded Rear Thruster Pods with spinning brass props
  const props = [];
  [-0.98, 0.98].forEach((tx) => {
    const shroud = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.38, 0.56, 18, 1, true), titaniumMat);
    shroud.rotation.x = Math.PI / 2;
    shroud.material = titaniumMat.clone(); shroud.material.side = THREE.DoubleSide;
    shroud.position.set(tx, -0.05, -2.08);
    const strut = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.12, 0.28), darkMat);
    strut.position.set(tx * 0.65, -0.05, -1.92);
    const propPivot = new THREE.Group();
    propPivot.position.set(tx, -0.05, -2.18);
    for (let b = 0; b < 4; b++) {
      const a = (b / 4) * Math.PI * 2;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.04), brassMat);
      blade.rotation.z = a;
      blade.position.set(Math.sin(a) * 0.14, Math.cos(a) * 0.14, 0);
      propPivot.add(blade);
    }
    props.push(propPivot);
    sub.add(shroud, strut, propPivot);
  });

  // Twin Front Dive Headlamps & Volumetric Light Cones
  const lightCones = [];
  const coneMat = new THREE.MeshBasicMaterial({ color: 0xc2f8ff, transparent: true, opacity: 0.14, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
  [-0.95, 0.95].forEach((lx) => {
    const lamp = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.12, 0.24, 12), darkMat);
    lamp.rotation.x = Math.PI / 2; lamp.position.set(lx, -0.38, 1.48);
    const bulb = new THREE.Mesh(new THREE.CircleGeometry(0.11, 12), new THREE.MeshBasicMaterial({ color: 0xeaffff }));
    bulb.position.set(lx, -0.38, 1.61);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(2.4, 11.5, 16, 1, true), coneMat);
    cone.rotation.x = -Math.PI / 2;
    cone.position.set(lx, -0.38, 7.3);
    lightCones.push(cone);
    sub.add(lamp, bulb, cone);
  });

  sub.add(body, conning, hatch, beacon, floorDisk, consoleBox, sonarScr, clampRing, dome);
  sub.userData.props = props;
  sub.userData.lightCones = lightCones;
  return sub;
}

export function createSculptedDolphin(colorTop = 0x3b7fa8) {
  const g = new THREE.Group();
  const backMat = new THREE.MeshPhysicalMaterial({ color: colorTop, roughness: 0.22, clearcoat: 0.65 });
  const bellyMat = new THREE.MeshStandardMaterial({ color: 0xeef6fc, roughness: 0.34 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x0b121a, roughness: 0.08 });

  const bodyGeo = buildSculptedSpineGeo(
    [
      new THREE.Vector3(0, -0.06, 1.62),
      new THREE.Vector3(0, 0.06, 1.15),
      new THREE.Vector3(0, 0.18, 0.42),
      new THREE.Vector3(0, 0.14, -0.35),
      new THREE.Vector3(0, 0.02, -1.08),
      new THREE.Vector3(0, -0.08, -1.58)
    ],
    (t) => {
      if (t < 0.16) return [THREE.MathUtils.lerp(0.05, 0.16, t / 0.16), THREE.MathUtils.lerp(0.04, 0.12, t / 0.16)];
      if (t < 0.34) return [THREE.MathUtils.lerp(0.16, 0.36, (t - 0.16) / 0.18), THREE.MathUtils.lerp(0.12, 0.40, (t - 0.16) / 0.18)];
      return [THREE.MathUtils.lerp(0.36, 0.065, (t - 0.34) / 0.66), THREE.MathUtils.lerp(0.40, 0.075, (t - 0.34) / 0.66)];
    },
    22,
    12
  );
  const body = new THREE.Mesh(bodyGeo, backMat);
  const belly = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 1.05, 6, 12), bellyMat);
  belly.rotation.x = Math.PI / 2;
  belly.scale.set(0.82, 0.92, 0.48);
  belly.position.set(0, -0.08, 0.25);

  const dorsal = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.56, 8), backMat);
  dorsal.position.set(0, 0.48, -0.05); dorsal.rotation.x = -0.46; dorsal.scale.x = 0.24;

  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, -0.08, -1.56);
  [-1, 1].forEach((s) => {
    const fl = new THREE.Mesh(createRoundedBoxGeo(0.54, 0.04, 0.28, 0.015, 1), backMat);
    fl.position.set(s * 0.26, 0, -0.14); fl.rotation.y = s * -0.42;
    tailPivot.add(fl);
    const pec = new THREE.Mesh(createRoundedBoxGeo(0.52, 0.045, 0.22, 0.016, 1), backMat);
    pec.position.set(s * 0.38, -0.08, 0.46);
    pec.rotation.set(0.1, s * -0.52, s * -0.35);
    g.add(pec);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), eyeMat);
    eye.position.set(s * 0.22, 0.14, 0.96);
    g.add(eye);
  });
  g.add(body, belly, dorsal, tailPivot);
  g.userData.tailPivot = tailPivot;
  return g;
}

export function createSculptedHarborSeal(sealSkinMap) {
  const seal = new THREE.Group();
  const coatMat = new THREE.MeshStandardMaterial({ map: sealSkinMap || null, color: sealSkinMap ? 0xffffff : 0xa0b0be, roughness: 0.48 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf6f7fa, roughness: 0.56 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x0f1014, roughness: 0.05 });
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const noseMat = new THREE.MeshStandardMaterial({ color: 0x202226, roughness: 0.24 });

  const bodyGeo = buildSculptedSpineGeo(
    [
      new THREE.Vector3(-1.05, -0.06, 0),
      new THREE.Vector3(-0.45, 0.05, 0),
      new THREE.Vector3(0.25, 0.08, 0),
      new THREE.Vector3(0.76, 0.18, 0.04)
    ],
    (t) => {
      if (t < 0.35) return THREE.MathUtils.lerp(0.16, 0.48, t / 0.35);
      if (t < 0.72) return THREE.MathUtils.lerp(0.48, 0.42, (t - 0.35) / 0.37);
      return THREE.MathUtils.lerp(0.42, 0.28, (t - 0.72) / 0.28);
    },
    18,
    14
  );
  const body = new THREE.Mesh(bodyGeo, coatMat);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.40, 18, 16), coatMat);
  head.position.set(0.84, 0.20, 0.06);
  head.scale.set(1.08, 0.94, 0.96);

  // Plump cheeks & whiskers + bright catchlight eyes
  [-0.10, 0.10].forEach((cz) => {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.145, 12, 10), creamMat);
    cheek.position.set(1.16, 0.12, 0.08 + cz * 0.92);
    cheek.scale.set(1.1, 0.78, 0.95);
    seal.add(cheek);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 10), eyeMat);
    eye.position.set(1.08, 0.30, 0.16 + cz * 1.15);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), glintMat);
    glint.position.set(1.14, 0.325, 0.19 + cz * 1.12);
    seal.add(eye, glint);
    // Fine whiskers
    for (let w = 0; w < 2; w++) {
      const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.003, 0.22, 4), creamMat);
      wh.rotation.x = Math.PI / 2 + (cz > 0 ? 0.2 : -0.2);
      wh.rotation.z = w === 0 ? 0.12 : -0.18;
      wh.position.set(1.22, 0.12 - w * 0.035, 0.16 + cz * 1.55);
      seal.add(wh);
    }
  });
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 8), noseMat);
  nose.scale.set(1.1, 0.75, 1.0);
  nose.position.set(1.26, 0.18, 0.09);

  // Articulated Front Flippers (Right flipper waves joyfully at viewer!)
  const flipperR = new THREE.Group();
  flipperR.position.set(0.36, -0.02, 0.42);
  const fBladeR = new THREE.Mesh(createRoundedBoxGeo(0.24, 0.56, 0.08, 0.035, 2), coatMat);
  fBladeR.position.set(0.04, 0.24, 0.02);
  fBladeR.rotation.z = -0.18;
  flipperR.add(fBladeR);

  const flipperL = new THREE.Group();
  flipperL.position.set(0.34, -0.14, -0.38);
  const fBladeL = new THREE.Mesh(createRoundedBoxGeo(0.22, 0.48, 0.07, 0.03, 2), coatMat);
  fBladeL.position.set(0, -0.2, 0);
  flipperL.add(fBladeL);

  const tailPivot = new THREE.Group();
  tailPivot.position.set(-1.05, -0.06, 0);
  [-1, 1].forEach((s) => {
    const tFl = new THREE.Mesh(createRoundedBoxGeo(0.42, 0.06, 0.20, 0.025, 1), coatMat);
    tFl.position.set(-0.22, 0, s * 0.14);
    tFl.rotation.y = s * -0.45;
    tailPivot.add(tFl);
  });

  seal.add(body, head, nose, flipperR, flipperL, tailPivot);
  seal.userData.flipperR = flipperR;
  seal.userData.flipperL = flipperL;
  seal.userData.tailPivot = tailPivot;
  return seal;
}

export function createSculptedClownfish() {
  const cf = new THREE.Group();
  const orgMat = new THREE.MeshStandardMaterial({ color: 0xff6e18, roughness: 0.32 });
  const whtMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.36 });
  const blkMat = new THREE.MeshStandardMaterial({ color: 0x161414, roughness: 0.2 });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 12), orgMat);
  body.scale.set(1.55, 0.96, 0.56);
  [[-0.08, 0.95], [0.10, 0.85]].forEach(([bx, sc]) => {
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.165 * sc, 0.165 * sc, 0.065, 12), whtMat);
    band.rotation.z = Math.PI / 2; band.scale.set(1, 1, 0.62); band.position.x = bx;
    const edge = new THREE.Mesh(new THREE.CylinderGeometry(0.169 * sc, 0.169 * sc, 0.082, 12), blkMat);
    edge.rotation.z = Math.PI / 2; edge.scale.set(1, 1, 0.59); edge.position.x = bx;
    cf.add(edge, band);
  });
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.22, 6), orgMat);
  tail.rotation.z = -Math.PI / 2; tail.position.x = -0.32; tail.scale.z = 0.22;
  const dorsal = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.10, 0.025), orgMat);
  dorsal.position.set(-0.02, 0.17, 0); dorsal.rotation.z = -0.18;
  [-1, 1].forEach((s) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.026, 7, 7), blkMat);
    eye.position.set(0.21, 0.04, s * 0.075);
    cf.add(eye);
  });
  cf.add(body, tail, dorsal);
  return cf;
}

export function createSculptedMantaRay(mantaBackMap) {
  const m = new THREE.Group();
  const topMat = new THREE.MeshStandardMaterial({ map: mantaBackMap || null, color: mantaBackMap ? 0xffffff : 0x1b3c5e, roughness: 0.36 });
  const bellyMat = new THREE.MeshStandardMaterial({ color: 0xe6f2ff, roughness: 0.45 });

  const core = new THREE.Mesh(new THREE.SphereGeometry(0.62, 16, 12), topMat);
  core.scale.set(1.0, 0.24, 1.35);
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.56, 14, 10), bellyMat);
  belly.scale.set(0.95, 0.18, 1.25); belly.position.y = -0.05;

  const wingL = new THREE.Group();
  wingL.position.set(-0.42, 0, 0);
  const wMeshL = new THREE.Mesh(new THREE.ConeGeometry(1.15, 2.35, 4), topMat);
  wMeshL.rotation.z = Math.PI / 2; wMeshL.scale.set(0.12, 1.0, 0.85); wMeshL.position.x = -1.05;
  wingL.add(wMeshL);

  const wingR = new THREE.Group();
  wingR.position.set(0.42, 0, 0);
  const wMeshR = wMeshL.clone(); wMeshR.rotation.z = -Math.PI / 2; wMeshR.position.x = 1.05;
  wingR.add(wMeshR);

  // Characteristic cephalic feeding lobes + whip tail
  [-0.22, 0.22].forEach((cx) => {
    const horn = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.36, 4, 8), topMat);
    horn.rotation.x = Math.PI / 2; horn.position.set(cx, -0.02, 0.92); m.add(horn);
  });
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.008, 2.25, 6), topMat);
  tail.rotation.x = Math.PI / 2; tail.position.set(0, 0, -1.75);

  m.add(core, belly, wingL, wingR, tail);
  m.userData.wingL = wingL;
  m.userData.wingR = wingR;
  return m;
}

export function createSculptedSeaTurtle(turtleShellMap) {
  const t = new THREE.Group();
  const shellMat = new THREE.MeshStandardMaterial({ map: turtleShellMap || null, color: turtleShellMap ? 0xffffff : 0x357459, roughness: 0.56 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0x5da07c, roughness: 0.58 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xd4a652, roughness: 0.5 });

  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.76, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.55), shellMat);
  shell.scale.set(0.92, 0.62, 1.18);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.71, 0.072, 8, 24), rimMat);
  rim.rotation.x = Math.PI / 2; rim.scale.set(0.92, 1.18, 1);
  const head = new THREE.Mesh(createRoundedBoxGeo(0.28, 0.24, 0.38, 0.09, 2), skinMat);
  head.position.set(0, 0.08, 0.95);
  [-1, 1].forEach((s) => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), new THREE.MeshStandardMaterial({ color: 0x101414 }));
    e.position.set(s * 0.12, 0.12, 1.09); t.add(e);
  });
  const flipL = new THREE.Mesh(createRoundedBoxGeo(0.84, 0.065, 0.30, 0.025, 1), skinMat);
  flipL.position.set(-0.78, 0.02, 0.32); flipL.rotation.y = 0.38;
  const flipR = flipL.clone(); flipR.position.x = 0.78; flipR.rotation.y = -0.38;
  [-0.42, 0.42].forEach((rx) => {
    const back = new THREE.Mesh(createRoundedBoxGeo(0.32, 0.05, 0.22, 0.02, 1), skinMat);
    back.position.set(rx, -0.02, -0.78); back.rotation.y = rx > 0 ? -0.45 : 0.45; t.add(back);
  });
  t.add(shell, rim, head, flipL, flipR);
  t.userData.flipL = flipL;
  t.userData.flipR = flipR;
  return t;
}

export function createSculptedJellyfish(colorHex = 0xffa0dc, haloTex = null) {
  const j = new THREE.Group();
  const bellMat = new THREE.MeshPhysicalMaterial({
    color: colorHex, emissive: colorHex, emissiveIntensity: 0.48,
    transparent: true, opacity: 0.68, roughness: 0.12, clearcoat: 0.8, side: THREE.DoubleSide
  });
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), bellMat);
  bell.scale.y = 0.92;
  const core = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }));
  core.position.y = 0.08;
  j.add(bell, core);
  const tents = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const pts = [
      new THREE.Vector3(Math.cos(a) * 0.18, 0.04, Math.sin(a) * 0.18),
      new THREE.Vector3(Math.cos(a + 0.3) * 0.24, -0.42, Math.sin(a + 0.3) * 0.24),
      new THREE.Vector3(Math.cos(a - 0.25) * 0.16, -0.92, Math.sin(a - 0.25) * 0.16),
      new THREE.Vector3(Math.cos(a + 0.2) * 0.22, -1.32, Math.sin(a + 0.2) * 0.22)
    ];
    const tMesh = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.015, 5, false), bellMat);
    j.add(tMesh);
    tents.push(tMesh);
  }
  if (haloTex) {
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, color: colorHex, transparent: true, opacity: 0.38, depthWrite: false, blending: THREE.AdditiveBlending }));
    sp.scale.set(2.4, 2.4, 1); j.add(sp);
  }
  j.userData.tents = tents;
  return j;
}

export function createCoralReefCluster(variant = 0) {
  const c = new THREE.Group();
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x3b5868, roughness: 0.92 });
  const baseRock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.45, 1), rockMat);
  baseRock.scale.set(1.45, 0.56, 1.15);
  c.add(baseRock);

  const coralColors = [0xff6b8b, 0xff9f4c, 0x9c7cff, 0x42e2b8, 0xffc65c];
  const primary = coralColors[variant % coralColors.length];
  const secondary = coralColors[(variant + 2) % coralColors.length];
  const coralMat = new THREE.MeshStandardMaterial({ color: primary, roughness: 0.62, emissive: primary, emissiveIntensity: 0.14 });
  const secMat = new THREE.MeshStandardMaterial({ color: secondary, roughness: 0.66, emissive: secondary, emissiveIntensity: 0.12 });

  // Branching Staghorn Coral tubes
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + variant * 0.5;
    const h = 0.95 + (i % 3) * 0.42;
    const pts = [
      new THREE.Vector3(Math.cos(a) * 0.45, 0.25, Math.sin(a) * 0.35),
      new THREE.Vector3(Math.cos(a) * 0.72, 0.25 + h * 0.55, Math.sin(a) * 0.52),
      new THREE.Vector3(Math.cos(a + 0.15) * 0.92, 0.25 + h, Math.sin(a + 0.15) * 0.68)
    ];
    const br = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 8, 0.085, 6, false), coralMat);
    const tip = new THREE.Mesh(new THREE.SphereGeometry(0.085, 6, 6), coralMat);
    tip.position.copy(pts[2]);
    c.add(br, tip);
  }
  // Tiered Table Coral plates
  const plate1 = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.68, 0.14, 14), secMat);
  plate1.position.set(0.65, 0.78, -0.35);
  const plate2 = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.45, 0.12, 12), coralMat);
  plate2.position.set(-0.72, 0.62, 0.28);
  c.add(plate1, plate2);

  // Swaying Sea Anemone & Translucent Kelp blades
  const swayItems = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.56, 5, 8), new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xff78b8 : 0xd292ff, emissive: 0x3b122c, emissiveIntensity: 0.3, roughness: 0.48 }));
    arm.position.set(-0.22 + Math.cos(a) * 0.32, 0.68, 0.35 + Math.sin(a) * 0.32);
    c.add(arm);
    swayItems.push({ mesh: arm, phase: i * 0.65 + variant });
  }
  const kelpMat = new THREE.MeshStandardMaterial({ color: 0x269b7a, roughness: 0.65, side: THREE.DoubleSide });
  for (let k = 0; k < 3; k++) {
    const blade = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 2.3 + k * 0.55, 1, 6), kelpMat);
    blade.position.set(0.95 + k * 0.28, 1.35 + k * 0.25, 0.35 - k * 0.32);
    blade.rotation.y = k * 0.9;
    c.add(blade);
    swayItems.push({ mesh: blade, phase: k * 1.4 + variant });
  }
  c.userData.swayItems = swayItems;
  return c;
}

export function createTropicalFishSchool(count = 16) {
  const school = [];
  const colors = [0x38d8ff, 0xffd242, 0xff70a6, 0x58f2b8, 0x8ea8ff];
  for (let i = 0; i < count; i++) {
    const fg = new THREE.Group();
    const col = colors[i % colors.length];
    const fMat = new THREE.MeshStandardMaterial({ color: col, emissive: col, emissiveIntensity: 0.2, roughness: 0.34 });
    const fBody = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), fMat);
    fBody.scale.set(1.55, 0.85, 0.45);
    const fTail = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.14, 5), fMat);
    fTail.rotation.z = -Math.PI / 2; fTail.position.x = -0.2; fTail.scale.z = 0.22;
    fg.add(fBody, fTail);
    const radius = 5.5 + (i % 5) * 2.4;
    const baseY = -2.2 + ((i * 3) % 5) * 0.72;
    const centerZ = -11.5 - (i % 4) * 2.6;
    const speed = 0.42 + (i % 4) * 0.11;
    school.push({ mesh: fg, radius, baseY, centerZ, speed, phase: i * 0.78 });
  }
  return school;
}
