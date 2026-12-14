import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
const __mod_1 = (() => {
function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}
function createGlowSpriteTexture(colorHex = '#ffe29a') {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.22, colorHex);
  grad.addColorStop(0.55, colorHex + '55');
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createSnowflakeTexture() {
  const c = makeCanvas(64, 64);
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.45, 'rgba(235,245,255,0.85)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createGingerbreadTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#b96d34';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 0.6 + Math.random() * 1.9;
    ctx.fillStyle = Math.random() > 0.45 ? 'rgba(92,46,16,0.22)' : 'rgba(235,175,112,0.22)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = 'rgba(130, 68, 22, 0.16)';
  ctx.lineWidth = 2;
  for (let p = 0; p <= 256; p += 32) {
    ctx.beginPath();
    ctx.moveTo(p, 0);
    ctx.lineTo(p, 256);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(256, p);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createCandyStripeTexture(colorA = '#d92f3b', colorB = '#fff9f2') {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = colorB;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = colorA;
  for (let i = -128; i < 256; i += 32) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 16, 0);
    ctx.lineTo(i + 144, 128);
    ctx.lineTo(i + 128, 128);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createWoodLogTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#7b4928';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) {
    const grad = ctx.createLinearGradient(0, y, 0, y + 32);
    grad.addColorStop(0, '#5a3319');
    grad.addColorStop(0.5, '#8c5530');
    grad.addColorStop(1, '#4f2b14');
    ctx.fillStyle = grad;
    ctx.fillRect(0, y, 256, 32);
  }
  ctx.strokeStyle = 'rgba(46,22,8,0.3)';
  for (let i = 0; i < 65; i++) {
    const y = Math.random() * 256;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(85, y + (Math.random() - 0.5) * 6, 170, y + (Math.random() - 0.5) * 6, 256, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createKnittedTexture(baseColor = '#c82834', accentColor = '#fff4df') {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = accentColor;
  for (let y = 8; y < 128; y += 24) {
    for (let x = 0; x < 128; x += 16) {
      ctx.fillRect(x + 2, y, 5, 5);
      ctx.fillRect(x + 9, y + 8, 5, 5);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createCobbleSnowTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#c9d7ea';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const rx = 9 + Math.random() * 14;
    const ry = 7 + Math.random() * 10;
    const l = 50 + Math.random() * 16;
    const hue = Math.random() < 0.35 ? 30 : 216;
    ctx.fillStyle = `hsl(${hue}, 16%, ${l}%)`;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(240, 248, 255, 0.48)';
    ctx.lineWidth = 1.8;
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
/**
 * Image-4 & Image-5 Sparkling Crystalline Winter Snow Texture:
 * Soft cool-blue powdery snow ripples sprinkled with crisp glittering ice-crystal sparkles!
 */
function createSparklingSnowTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0, '#c8daf4');
  g.addColorStop(0.5, '#dde9fa');
  g.addColorStop(1, '#bdd2f0');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 42; i++) {
    const rx = (i * 89) % 512;
    const ry = (i * 53) % 512;
    const rad = 36 + (i % 4) * 24;
    const rg = ctx.createRadialGradient(rx, ry, 2, rx, ry, rad);
    rg.addColorStop(0, i % 2 === 0 ? 'rgba(255,255,255,0.42)' : 'rgba(130,162,215,0.22)');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(rx, ry, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = Math.random() < 0.14 ? 1.8 + Math.random() * 1.4 : 0.6 + Math.random() * 0.9;
    ctx.fillStyle = Math.random() < 0.25 ? 'rgba(255, 255, 255, 0.96)' : 'rgba(232, 245, 255, 0.72)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(8, 8);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createStarrySkyTexture() {
  const c = makeCanvas(1024, 512);
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#030d30');
  grad.addColorStop(0.32, '#071b59');
  grad.addColorStop(0.62, '#0d2e82');
  grad.addColorStop(0.84, '#1844a6');
  grad.addColorStop(0.95, '#2b61c4');
  grad.addColorStop(1.0, '#4f82d8');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 18; i++) {
    const cx = (i * 73) % 1024;
    const cy = 345 + (i % 4) * 26;
    const rx = 75 + (i % 3) * 45;
    const ry = 18 + (i % 2) * 12;
    const cg = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
    cg.addColorStop(0, 'rgba(135, 192, 255, 0.24)');
    cg.addColorStop(1, 'rgba(135, 192, 255, 0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  const aurora = ctx.createLinearGradient(120, 40, 880, 190);
  aurora.addColorStop(0, 'rgba(80, 165, 255, 0.0)');
  aurora.addColorStop(0.35, 'rgba(95, 200, 255, 0.16)');
  aurora.addColorStop(0.65, 'rgba(110, 160, 255, 0.16)');
  aurora.addColorStop(1, 'rgba(80, 165, 255, 0.0)');
  ctx.fillStyle = aurora;
  ctx.beginPath();
  ctx.moveTo(0, 140);
  ctx.bezierCurveTo(260, 40, 640, 210, 1024, 90);
  ctx.lineTo(1024, 195);
  ctx.bezierCurveTo(640, 260, 280, 110, 0, 200);
  ctx.closePath();
  ctx.fill();
  for (let i = 0; i < 480; i++) {
    const x = Math.random() * 1024;
    const y = Math.random() * 320;
    const r = 0.5 + Math.random() * 1.7;
    ctx.fillStyle = `rgba(255, 248, 225, ${0.42 + Math.random() * 0.58})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
/**
 * Crisp 4-point star sparkle sprite for Santa's ethereal stardust trail.
 */
function createStarSparkleTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  const core = ctx.createRadialGradient(64, 64, 1, 64, 64, 38);
  core.addColorStop(0, 'rgba(255,255,255,1)');
  core.addColorStop(0.35, 'rgba(225,244,255,0.75)');
  core.addColorStop(1, 'rgba(200,230,255,0)');
  ctx.fillStyle = core;
  ctx.fillRect(0, 0, 128, 128);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(64, 6);
  ctx.quadraticCurveTo(66, 60, 122, 64);
  ctx.quadraticCurveTo(66, 68, 64, 122);
  ctx.quadraticCurveTo(62, 68, 6, 64);
  ctx.quadraticCurveTo(62, 60, 64, 6);
  ctx.closePath();
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
/**
 * Textured evergreen pine foliage with subtle needle strokes & snow dusting.
 */
function createPineNeedleTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#2e6b52');
  grad.addColorStop(0.5, '#1e523d');
  grad.addColorStop(1, '#143b2c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 950; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const len = 6 + Math.random() * 12;
    const ang = Math.PI * 0.5 + (Math.random() - 0.5) * 0.85;
    ctx.strokeStyle =
      Math.random() > 0.82
        ? 'rgba(235, 246, 255, 0.35)'
        : Math.random() > 0.45
          ? 'rgba(62, 132, 98, 0.48)'
          : 'rgba(14, 44, 32, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
/**
 * Hand-painted patterned Christmas ornament textures (filigree, candy stripes, golden stars).
 */
function createOrnamentTexture(variant = 0) {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  if (variant === 0) {
    ctx.fillStyle = '#c42230';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#f8d26a';
    ctx.fillRect(0, 52, 128, 8);
    ctx.fillRect(0, 68, 128, 8);
    ctx.strokeStyle = '#ffe9a3';
    ctx.lineWidth = 2;
    for (let x = 8; x < 128; x += 24) {
      ctx.beginPath();
      ctx.moveTo(x, 64);
      ctx.lineTo(x + 12, 54);
      ctx.lineTo(x + 24, 64);
      ctx.lineTo(x + 12, 74);
      ctx.closePath();
      ctx.stroke();
    }
    ctx.fillStyle = '#fff5d6';
    for (let x = 16; x < 128; x += 32) {
      ctx.beginPath();
      ctx.arc(x, 28, 4, 0, Math.PI * 2);
      ctx.arc(x + 12, 100, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (variant === 1) {
    ctx.fillStyle = '#e8b949';
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = '#fff3c4';
    ctx.lineWidth = 4;
    for (let y = 22; y < 118; y += 28) {
      ctx.beginPath();
      for (let x = 0; x <= 128; x += 16) {
        const yy = y + (x % 32 === 0 ? -7 : 7);
        if (x === 0) ctx.moveTo(x, yy);
        else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
    ctx.fillStyle = '#d42c38';
    for (let x = 16; x < 128; x += 32) {
      ctx.beginPath();
      ctx.arc(x, 64, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (variant === 2) {
    ctx.fillStyle = '#1f4a8a';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#ffe17d';
    for (let i = 0; i < 14; i++) {
      const x = (i * 29 + 12) % 116 + 6;
      const y = (i * 37 + 16) % 104 + 12;
      ctx.beginPath();
      ctx.arc(x, y, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.strokeStyle = '#8ec8ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 64);
    ctx.lineTo(128, 64);
    ctx.stroke();
  } else {
    ctx.fillStyle = '#fff5e8';
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#d94862';
    for (let i = -128; i < 256; i += 24) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + 12, 0);
      ctx.lineTo(i + 140, 128);
      ctx.lineTo(i + 128, 128);
      ctx.closePath();
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
/**
 * Storybook wooden bakery signboard texture for the Gingerbread House.
 */
function createBakerySignTexture(text = 'GINGERBREAD BAKERY') {
  const c = makeCanvas(512, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5c2f18';
  ctx.fillRect(0, 0, 512, 128);
  ctx.strokeStyle = '#f3c96b';
  ctx.lineWidth = 8;
  ctx.strokeRect(10, 10, 492, 108);
  ctx.fillStyle = '#fff2cc';
  ctx.font = 'bold 38px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 256, 66);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
/**
 * Image 1 Roof Texture: Dark cocoa gingerbread with white diamond royal-icing lattice,
 * powdered sugar dusting, and crimson sugar-pearl berries at intersections.
 */
function createLatticeIcingRoofTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5e3119';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 3200; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = `rgba(255, 252, 248, ${0.06 + Math.random() * 0.24})`;
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.strokeStyle = '#fffaf2';
  ctx.lineWidth = 7;
  const step = 64;
  for (let i = -512; i <= 1024; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 512, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i - 512, 512);
    ctx.stroke();
  }
  ctx.fillStyle = '#b91c28';
  for (let y = 0; y <= 512; y += step / 2) {
    for (let x = 0; x <= 512; x += step / 2) {
      if ((Math.round(x / (step / 2)) + Math.round(y / (step / 2))) % 2 === 0 && (x + y) % step === 0) {
        ctx.beginPath();
        ctx.arc(x, y, 8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.beginPath();
        ctx.arc(x - 2.5, y - 2.5, 2.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#b91c28';
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
/**
 * Image 2 Roof Texture: Warm honey gingerbread with scalloped diamond tiles
 * and piped white teardrop fleur-de-lis icicle clusters.
 */
function createScallopedFleurRoofTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#9a5d32';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 2500; i++) {
    ctx.fillStyle = Math.random() > 0.45 ? 'rgba(255,248,238,0.18)' : 'rgba(72,38,14,0.18)';
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }
  ctx.strokeStyle = '#fffaf0';
  ctx.fillStyle = '#fffaf0';
  ctx.lineWidth = 6;
  const cols = 4;
  const rows = 3;
  const cw = 512 / cols;
  const rh = 512 / rows;
  for (let r = 0; r <= rows; r++) {
    for (let col = 0; col <= cols; col++) {
      const cx = col * cw + (r % 2 === 1 ? cw / 2 : 0);
      const cy = r * rh;
      ctx.beginPath();
      ctx.moveTo(cx - cw / 2, cy);
      ctx.quadraticCurveTo(cx, cy + rh * 0.45, cx + cw / 2, cy);
      ctx.stroke();
      [-0.42, 0, 0.42].forEach((ang) => {
        const len = ang === 0 ? rh * 0.56 : rh * 0.44;
        const ex = cx + Math.sin(ang) * len;
        const ey = cy + Math.cos(ang) * len;
        ctx.beginPath();
        ctx.moveTo(cx, cy + 4);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(ex, ey, 7, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
/**
 * Image 2 Cute "JOY" snow garden plaque texture.
 */
function createJoyPlaqueTexture() {
  const c = makeCanvas(256, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff8ee';
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = '#c82b34';
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, 240, 112);
  ctx.fillStyle = '#b91f2a';
  ctx.font = 'bold 64px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('JOY', 128, 68);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
/**
 * Pastel pistachio-green handcrafted clay scarf texture with colorful painted speckles.
 */
function createPastelScarfTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#b5de88';
  ctx.fillRect(0, 0, 128, 128);
  const dots = ['#d9383c', '#f5c84c', '#7cc4f0', '#fffaf0', '#c46c3b'];
  for (let i = 0; i < 48; i++) {
    ctx.fillStyle = dots[i % dots.length];
    const x = (i * 29 + 11) % 120 + 4;
    const y = (i * 41 + 7) % 120 + 4;
    ctx.beginPath();
    ctx.ellipse(x, y, 4 + (i % 3), 2.5 + (i % 2), (i % 5) * 0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
/**
 * Image 1 Plush Santa Tartan Plaid & Snowflake Fabric Texture (warm beige, crimson, forest green).
 */
function createSantaPlaidTexture(variant = 'beige') {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  if (variant === 'crimson') {
    ctx.fillStyle = '#9e262c';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = 'rgba(42, 72, 46, 0.55)';
    for (let i = 0; i < 256; i += 64) {
      ctx.fillRect(i, 0, 18, 256);
      ctx.fillRect(0, i, 256, 18);
    }
    ctx.strokeStyle = 'rgba(255, 240, 210, 0.72)';
    ctx.lineWidth = 3;
    for (let i = 32; i < 256; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0); ctx.lineTo(i, 256);
      ctx.moveTo(0, i); ctx.lineTo(256, i);
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#c8b28e';
    ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = 'rgba(72, 86, 56, 0.45)';
    for (let i = 0; i < 256; i += 64) {
      ctx.fillRect(i, 0, 22, 256);
      ctx.fillRect(0, i, 256, 22);
    }
    ctx.fillStyle = 'rgba(148, 36, 40, 0.42)';
    for (let i = 34; i < 256; i += 64) {
      ctx.fillRect(i, 0, 8, 256);
      ctx.fillRect(0, i, 256, 8);
    }
    ctx.strokeStyle = 'rgba(54, 34, 22, 0.45)';
    ctx.lineWidth = 2;
    for (let i = 10; i < 256; i += 64) {
      ctx.beginPath();
      ctx.moveTo(i, 0); ctx.lineTo(i, 256);
      ctx.moveTo(0, i); ctx.lineTo(256, i);
      ctx.stroke();
    }
  }
  ctx.strokeStyle = 'rgba(255, 250, 240, 0.85)';
  ctx.lineWidth = 2;
  for (let y = 26; y < 256; y += 64) {
    for (let x = 26; x < 256; x += 64) {
      for (let a = 0; a < 3; a++) {
        const ang = (a / 3) * Math.PI;
        ctx.beginPath();
        ctx.moveTo(x - Math.cos(ang) * 7, y - Math.sin(ang) * 7);
        ctx.lineTo(x + Math.cos(ang) * 7, y + Math.sin(ang) * 7);
        ctx.stroke();
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
/**
 * Generates charming fairy-tale illustration data URLs as default photos
 * for the Christmas Tree Photo World.
 */
function createDefaultStoryPhotos() {
  const specs = [
    {
      id: 'default-1',
      caption: '平安夜的姜饼屋星光',
      bg1: '#18244a',
      bg2: '#3f356b',
      draw: (ctx, w, h) => {
        ctx.fillStyle = '#ffe599';
        ctx.beginPath();
        ctx.arc(245, 58, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#eaf2ff';
        ctx.beginPath();
        ctx.ellipse(160, 225, 200, 65, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#b96b33';
        ctx.fillRect(105, 118, 110, 74);
        ctx.fillStyle = '#fff8ee';
        ctx.beginPath();
        ctx.moveTo(92, 122);
        ctx.lineTo(160, 70);
        ctx.lineTo(228, 122);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#ffd56b';
        ctx.fillRect(122, 138, 24, 24);
        ctx.fillRect(174, 138, 24, 24);
      }
    },
    {
      id: 'default-2',
      caption: '水晶球里的驯鹿雪橇',
      bg1: '#112947',
      bg2: '#2c5a7d',
      draw: (ctx, w, h) => {
        ctx.strokeStyle = 'rgba(255,255,255,0.55)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(160, 115, 76, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#246b4b';
        ctx.beginPath();
        ctx.moveTo(160, 72);
        ctx.lineTo(132, 152);
        ctx.lineTo(188, 152);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#d9383a';
        ctx.fillRect(110, 96, 26, 12);
        ctx.fillStyle = '#ffd966';
        ctx.beginPath();
        ctx.arc(160, 66, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    {
      id: 'default-3',
      caption: '温暖小屋壁炉边的热可可',
      bg1: '#3b1d17',
      bg2: '#7b3922',
      draw: (ctx, w, h) => {
        ctx.fillStyle = '#5c3c2e';
        ctx.fillRect(85, 86, 150, 110);
        ctx.fillStyle = '#24140e';
        ctx.fillRect(120, 122, 80, 74);
        ctx.fillStyle = '#ff9838';
        ctx.beginPath();
        ctx.arc(160, 174, 26, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = '#ffe066';
        ctx.beginPath();
        ctx.arc(160, 176, 14, Math.PI, 0);
        ctx.fill();
      }
    },
    {
      id: 'default-4',
      caption: '圣诞树下拆礼物的惊喜',
      bg1: '#15382e',
      bg2: '#2b6752',
      draw: (ctx, w, h) => {
        ctx.fillStyle = '#1f5e3e';
        ctx.beginPath();
        ctx.moveTo(160, 34);
        ctx.lineTo(95, 165);
        ctx.lineTo(225, 165);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = '#e04248';
        ctx.fillRect(102, 164, 42, 34);
        ctx.fillStyle = '#ffd966';
        ctx.fillRect(120, 164, 7, 34);
        ctx.fillStyle = '#4e91df';
        ctx.fillRect(168, 168, 40, 30);
      }
    },
    {
      id: 'default-5',
      caption: '小姜饼人出门招手微笑',
      bg1: '#422619',
      bg2: '#8a4f2d',
      draw: (ctx, w, h) => {
        ctx.fillStyle = '#c9783b';
        ctx.beginPath();
        ctx.arc(160, 82, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(138, 108, 44, 54);
        ctx.fillRect(106, 110, 34, 16);
        ctx.fillRect(180, 96, 32, 16);
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(150, 78, 4, 0, Math.PI * 2);
        ctx.arc(170, 78, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#e04248';
        ctx.beginPath();
        ctx.arc(160, 126, 4, 0, Math.PI * 2);
        ctx.arc(160, 144, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    },
    {
      id: 'default-6',
      caption: '圣诞颂歌的温暖祝福',
      bg1: '#1d2144',
      bg2: '#463f72',
      draw: (ctx, w, h) => {
        ctx.fillStyle = '#ffdf7e';
        ctx.beginPath();
        ctx.arc(160, 96, 36, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#23284a';
        ctx.fillRect(126, 130, 68, 62);
        ctx.fillStyle = '#fff7e0';
        ctx.fillRect(148, 134, 24, 30);
      }
    }
  ];
  return specs.map((spec) => {
    const c = makeCanvas(320, 240);
    const ctx = c.getContext('2d');
    const grad = ctx.createLinearGradient(0, 0, 0, 240);
    grad.addColorStop(0, spec.bg1);
    grad.addColorStop(1, spec.bg2);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 320, 240);
    ctx.fillStyle = 'rgba(255,248,220,0.85)';
    for (let i = 0; i < 24; i++) {
      ctx.beginPath();
      ctx.arc((i * 53) % 310 + 5, (i * 37) % 140 + 8, (i % 3) + 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
    spec.draw(ctx, 320, 240);
    return {
      id: spec.id,
      caption: spec.caption,
      dataUrl: c.toDataURL('image/png')
    };
  });
}
/**
 * Handcrafted woven tweed / houndstooth fabric texture for stop-motion puppet clothing.
 */
function createTweedFabricTexture(baseHex = '#2c2f3a', threadLight = '#cfd4dc', threadAccent = '#6c7282') {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = threadLight;
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 128; i += 8) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, 128);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(128, i);
    ctx.stroke();
  }
  ctx.fillStyle = threadAccent;
  for (let y = 0; y < 128; y += 8) {
    for (let x = (y % 16 === 0 ? 0 : 4); x < 128; x += 8) {
      ctx.fillRect(x, y, 4, 4);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
  return { createGlowSpriteTexture, createSnowflakeTexture, createGingerbreadTexture, createCandyStripeTexture, createWoodLogTexture, createKnittedTexture, createCobbleSnowTexture, createSparklingSnowTexture, createStarrySkyTexture, createStarSparkleTexture, createPineNeedleTexture, createOrnamentTexture, createBakerySignTexture, createLatticeIcingRoofTexture, createScallopedFleurRoofTexture, createJoyPlaqueTexture, createPastelScarfTexture, createSantaPlaidTexture, createDefaultStoryPhotos, createTweedFabricTexture };
})();
const __mod_3 = (() => {
const {
  createCandyStripeTexture,
  createOrnamentTexture,
  createPineNeedleTexture,
  createSantaPlaidTexture
} = __mod_1;
let _cachedPineMat = null;
let _cachedOrnamentMats = null;
let _cachedCandyMat = null;
function getSharedTreeMaterials() {
  if (!_cachedPineMat) {
    _cachedPineMat = new THREE.MeshStandardMaterial({
      map: createPineNeedleTexture(),
      roughness: 0.72,
      metalness: 0.04
    });
  }
  if (!_cachedOrnamentMats) {
    _cachedOrnamentMats = [0, 1, 2, 3].map(
      (v) =>
        new THREE.MeshStandardMaterial({
          map: createOrnamentTexture(v),
          roughness: 0.2,
          metalness: 0.58
        })
    );
  }
  if (!_cachedCandyMat) {
    _cachedCandyMat = new THREE.MeshStandardMaterial({
      map: createCandyStripeTexture('#d92c38', '#fff8f0'),
      roughness: 0.25
    });
  }
  return { pineMat: _cachedPineMat, ornamentMats: _cachedOrnamentMats, candyMat: _cachedCandyMat };
}
/**
 * Marks every mesh inside a Group with interaction metadata so raycasting
 * can resolve the interactive target from any child mesh.
 */
function tagInteractive(object, meta) {
  object.userData.interact = meta;
  object.traverse((child) => {
    if (child.isMesh) {
      child.userData.interact = meta;
    }
  });
  return object;
}
/**
 * Creates an artisanal Image-3 style baked Gingerbread Cookie Person:
 * - Warm golden cinnamon cookie silhouette
 * - Puffy white icing eyebrows + big round white icing button eyes
 * - Distinct facial expressions ('grin' | 'surprised' | 'wink' | 'happy' | 'curious' | 'giggle')
 * - Crimson ribbon neck bow with trailing ends + 2 round white icing buttons
 * - Wavy white royal-icing cuffs on wrists, waist, and ankles + red glitter trim lines!
 */
function createGingerbreadPerson({
  scale = 1,
  cookieMat,
  icingMat,
  expression = 'grin',
  bowColor = '#9b1c26'
} = {}) {
  const root = new THREE.Group();
  const matCookie = cookieMat || new THREE.MeshStandardMaterial({
    color: 0xb9713a,
    roughness: 0.78,
    metalness: 0.02
  });
  const matIcing = icingMat || new THREE.MeshStandardMaterial({
    color: 0xfffaf2,
    roughness: 0.28
  });
  const crimsonMat = new THREE.MeshStandardMaterial({
    color: bowColor,
    roughness: 0.35,
    metalness: 0.12
  });
  const makeWavyIcing = (width, zOffset, yPos, amp = 0.026, radius = 0.026) => {
    const pts = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      pts.push(
        new THREE.Vector3(
          (t - 0.5) * width,
          yPos + Math.sin(t * Math.PI * 3) * amp,
          zOffset
        )
      );
    }
    const curve = new THREE.CatmullRomCurve3(pts);
    return new THREE.Mesh(new THREE.TubeGeometry(curve, 18, radius, 8, false), matIcing);
  };
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.245, 20, 16), matCookie);
  head.scale.set(1.04, 1.0, 0.56);
  head.position.set(0, 0.85, 0);
  head.castShadow = true;
  root.add(head);
  [-1, 1].forEach((side) => {
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.024, 0.055, 6, 8), matIcing);
    brow.rotation.z = Math.PI / 2 + side * (expression === 'curious' ? 0.32 : expression === 'surprised' ? -0.18 : -0.14);
    brow.scale.z = 0.65;
    brow.position.set(side * 0.085, 0.96 + (expression === 'surprised' ? 0.02 : 0), 0.125);
    root.add(brow);
    if (expression === 'wink' && side === 1) {
      const winkArc = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.015, 6, 12, Math.PI), matIcing);
      winkArc.position.set(side * 0.085, 0.875, 0.13);
      root.add(winkArc);
    } else {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.044, 14, 12), matIcing);
      eye.scale.set(1, 1, 0.52);
      eye.position.set(side * 0.085, 0.885, 0.132);
      root.add(eye);
    }
  });
  const blushMat = new THREE.MeshStandardMaterial({ color: 0xf4828a, roughness: 0.55 });
  const addRosyCheeks = () => {
    [-0.125, 0.125].forEach((cx) => {
      const ch = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), blushMat);
      ch.scale.set(1.1, 0.78, 0.4);
      ch.position.set(cx, 0.82, 0.126);
      root.add(ch);
    });
  };
  if (expression === 'surprised') {
    const oMouth = new THREE.Mesh(new THREE.TorusGeometry(0.032, 0.014, 8, 16), crimsonMat);
    oMouth.position.set(0, 0.775, 0.135);
    root.add(oMouth);
    addRosyCheeks();
  } else if (expression === 'curious') {
    const tinyCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.045, 0.79, 0.136),
      new THREE.Vector3(0, 0.77, 0.142),
      new THREE.Vector3(0.05, 0.795, 0.136)
    ]);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(tinyCurve, 12, 0.014, 8, false), crimsonMat));
    addRosyCheeks();
  } else {
    const smileWidth = expression === 'grin' ? 0.095 : 0.082;
    const smileDip = expression === 'giggle' ? 0.752 : 0.762;
    const smileCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-smileWidth, 0.805, 0.134),
      new THREE.Vector3(-smileWidth * 0.5, smileDip, 0.142),
      new THREE.Vector3(0, smileDip - 0.008, 0.145),
      new THREE.Vector3(smileWidth * 0.5, smileDip, 0.142),
      new THREE.Vector3(smileWidth, 0.805, 0.134)
    ]);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(smileCurve, 16, 0.017, 8, false), crimsonMat));
    addRosyCheeks();
  }
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.195, 0.24, 10, 16), matCookie);
  torso.scale.set(1.06, 1.0, 0.52);
  torso.position.set(0, 0.46, 0);
  torso.castShadow = true;
  root.add(torso);
  const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), crimsonMat);
  bowKnot.position.set(0, 0.635, 0.11);
  root.add(bowKnot);
  [-1, 1].forEach((side) => {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.01, 6, 12), crimsonMat);
    loop.position.set(side * 0.042, 0.635, 0.11);
    loop.rotation.z = side * -0.25;
    root.add(loop);
    const ribbonTail = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.015, 0.625, 0.112),
      new THREE.Vector3(side * 0.075, 0.54, 0.115),
      new THREE.Vector3(side * 0.095, 0.43, 0.114),
      new THREE.Vector3(side * 0.125, 0.36, 0.11)
    ]);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(ribbonTail, 12, 0.008, 6, false), crimsonMat));
  });
  [0.54, 0.43].forEach((by) => {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.04, 14, 12), matIcing);
    btn.scale.set(1, 1, 0.45);
    btn.position.set(0, by, 0.112);
    root.add(btn);
  });
  root.add(makeWavyIcing(0.36, 0.105, 0.31, 0.024, 0.028));
  [-0.098, 0.098].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.082, 0.19, 8, 14), matCookie);
    leg.scale.set(1, 1, 0.58);
    leg.position.set(lx, 0.165, 0);
    leg.castShadow = true;
    root.add(leg);
    const ankleWave = makeWavyIcing(0.155, 0.052, 0.11, 0.018, 0.022);
    ankleWave.position.x = lx;
    root.add(ankleWave);
    const redTrim = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.016, 0.016), crimsonMat);
    redTrim.position.set(lx, 0.165, 0.052);
    root.add(redTrim);
  });
  const makeArm = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.225, 0.55, 0);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.18, 8, 12), matCookie);
    arm.scale.set(1, 1, 0.56);
    arm.rotation.z = side * -1.05;
    arm.position.set(side * 0.13, -0.03, 0);
    arm.castShadow = true;
    pivot.add(arm);
    const wristWave = makeWavyIcing(0.125, 0.042, -0.05, 0.015, 0.019);
    wristWave.rotation.z = side * 0.55;
    wristWave.position.set(side * 0.16, -0.01, 0);
    pivot.add(wristWave);
    root.add(pivot);
    return pivot;
  };
  const leftArm = makeArm(-1);
  const rightArm = makeArm(1);
  root.scale.setScalar(scale);
  root.userData.leftArm = leftArm;
  root.userData.rightArm = rightArm;
  return root;
}
/**
 * Creates a sculpted 3D golden Christmas bell ornament with clapper and red satin bow.
 */
function createChristmasBell(scale = 1) {
  const bell = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xffd564,
    roughness: 0.2,
    metalness: 0.85
  });
  const redBowMat = new THREE.MeshStandardMaterial({ color: 0xc92530, roughness: 0.45 });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), goldMat);
  dome.position.y = 0.04;
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.115, 0.13, 14, 1, true), goldMat);
  body.position.y = -0.025;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 8, 16), goldMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -0.09;
  const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), goldMat);
  clapper.position.y = -0.105;
  [-0.04, 0.04].forEach((bx) => {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.012, 6, 10), redBowMat);
    loop.position.set(bx, 0.12, 0);
    loop.rotation.y = bx > 0 ? 0.4 : -0.4;
    bell.add(loop);
  });
  bell.add(dome, body, rim, clapper);
  bell.scale.setScalar(scale);
  return bell;
}
/**
 * Creates a faceted 4-point sculptural origami star ornament (Image 1's signature dusty-blue tree stars!).
 */
function createFourPointStar(size, mat) {
  const shape = new THREE.Shape();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? size : size * 0.28;
    const a = (i / 8) * Math.PI * 2 + Math.PI / 2;
    if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: size * 0.16,
    bevelEnabled: true,
    bevelThickness: size * 0.06,
    bevelSize: size * 0.04,
    bevelSegments: 1
  });
  geo.center();
  return new THREE.Mesh(geo, mat);
}
/**
 * IMAGE-2 REALISTIC ALPINE SNOW-LADEN CEDAR / SPRUCE (For all decorative forest trees!)
 * - Slender natural alpine spire silhouette (clearly distinct from Hero Christmas Trees!)
 * - Layered drooping, snow-weighed evergreen branch fronds (ZERO stacked round spheres!)
 */
let _cachedCedarMats = null;
function getSharedCedarMaterials() {
  if (!_cachedCedarMats) {
    const { pineMat } = getSharedTreeMaterials();
    _cachedCedarMats = {
      cedarDarkMat: new THREE.MeshStandardMaterial({
        map: pineMat.map,
        color: 0x264446, // Deep cool alpine spruce green-slate (Image 2!)
        roughness: 0.86
      }),
      alpineSnowMat: new THREE.MeshStandardMaterial({
        color: 0xeef5ff,
        roughness: 0.65
      }),
      trunkMat: new THREE.MeshStandardMaterial({ color: 0x452d1d, roughness: 0.92 })
    };
  }
  return _cachedCedarMats;
}
function createAlpineSnowCedar({ height = 4.8, radius = 1.25 } = {}) {
  const group = new THREE.Group();
  const { cedarDarkMat, alpineSnowMat, trunkMat } = getSharedCedarMaterials();
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.04, radius * 0.14, height * 0.92, 10),
    trunkMat
  );
  trunk.position.y = height * 0.46;
  trunk.castShadow = true;
  group.add(trunk);
  const whorls = Math.max(8, Math.min(13, Math.round(height * 2.2)));
  for (let w = 0; w < whorls; w++) {
    const t = w / (whorls - 1); // 0 = bottom, 1 = spire tip
    const y = height * (0.14 + t * 0.82);
    const tierLen = radius * (1 - Math.pow(t, 1.15) * 0.86);
    const branchesInWhorl = Math.max(4, Math.round(7 - t * 3));
    for (let b = 0; b < branchesInWhorl; b++) {
      const ang = (b / branchesInWhorl) * Math.PI * 2 + w * 1.15 + (b % 2) * 0.14;
      const boughPivot = new THREE.Group();
      boughPivot.position.set(0, y, 0);
      boughPivot.rotation.y = ang;
      boughPivot.rotation.z = -(0.42 + (1 - t) * 0.26);
      const frond = new THREE.Mesh(
        new THREE.ConeGeometry(tierLen * 0.34, tierLen * 1.05, 5),
        cedarDarkMat
      );
      frond.scale.set(1.0, 1.0, 0.32);
      frond.rotation.z = -Math.PI / 2;
      frond.position.set(tierLen * 0.48, 0, 0);
      boughPivot.add(frond);
      const snowLayer = new THREE.Mesh(
        new THREE.ConeGeometry(tierLen * 0.28, tierLen * 0.92, 5),
        alpineSnowMat
      );
      snowLayer.scale.set(0.92, 1.0, 0.24);
      snowLayer.rotation.z = -Math.PI / 2;
      snowLayer.position.set(tierLen * 0.46, tierLen * 0.085, 0);
      boughPivot.add(snowLayer);
      group.add(boughPivot);
    }
  }
  const spireTip = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.14, height * 0.14, 7), cedarDarkMat);
  spireTip.position.y = height * 0.97;
  const spireSnow = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.11, height * 0.09, 7), alpineSnowMat);
  spireSnow.position.y = height * 1.0;
  group.add(spireTip, spireSnow);
  return group;
}
/**
 * IMAGE-1 HERO DECORATED CHRISTMAS TREE (Town Tree, Cabin Tree, Snow Globe Tree):
 * - Lush, feathery multi-tier evergreen boughs (NOT smooth stacked spheres!)
 * - Strictly proportional ornament scaling (scales naturally with tree height & radius!)
 * - Signature Image-1 palette: velvety burgundy baubles, dusty sky-blue baubles & large 4-point blue stars,
 *   white pearl-berry clusters, patterned crimson/cream baubles, crimson beaded garland & upright golden star topper!
 */
function createFairyPineTree({
  height = 3.2,
  radius = 1.2,
  layers = 5,
  decorated = false,
  skipGarland = false,
  lightsBucket = null,
  haloTexture = null
} = {}) {
  if (!decorated) {
    return createAlpineSnowCedar({ height, radius });
  }
  const group = new THREE.Group();
  const { pineMat, ornamentMats } = getSharedTreeMaterials();
  const ornScale = Math.max(0.32, height / 4.5);
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x56321b, roughness: 0.9 });
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.13, radius * 0.2, height * 0.24, 14),
    trunkMat
  );
  trunk.position.y = height * 0.12;
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);
  const lushPineMat = new THREE.MeshStandardMaterial({
    map: pineMat.map,
    color: 0x265434, // Deep warm natural fir green (Image 1!)
    roughness: 0.78
  });
  const burgundyVelvetMat = new THREE.MeshStandardMaterial({ color: 0x821824, roughness: 0.72, metalness: 0.08 });
  const dustyBlueMat = new THREE.MeshStandardMaterial({ color: 0x5f96b8, roughness: 0.36, metalness: 0.22 });
  const pearlWhiteMat = new THREE.MeshStandardMaterial({ color: 0xf7f1e3, roughness: 0.25, metalness: 0.35 });
  const goldCapMat = new THREE.MeshStandardMaterial({ color: 0xffd566, roughness: 0.22, metalness: 0.85 });
  const garlandPoints = [];
  const totalTiers = Math.max(5, layers + 1);
  let treeApexY = height;
  for (let i = 0; i < totalTiers; i++) {
    const t = i / (totalTiers - 1);
    const tierR = radius * (1 - t * 0.76);
    const tierH = (height * 0.88) / (totalTiers * 0.65);
    const y = height * 0.2 + t * (height * 0.72);
    const coreCone = new THREE.Mesh(new THREE.ConeGeometry(tierR * 0.86, tierH, 16), lushPineMat);
    coreCone.position.y = y + tierH * 0.22;
    treeApexY = Math.max(treeApexY, coreCone.position.y + tierH * 0.5);
    coreCone.castShadow = true;
    coreCone.receiveShadow = true;
    group.add(coreCone);
    const sprays = Math.max(6, Math.round(11 - t * 5));
    for (let k = 0; k < sprays; k++) {
      const a = (k / sprays) * Math.PI * 2 + i * 0.62;
      const spray = new THREE.Mesh(
        new THREE.ConeGeometry(tierR * 0.3, tierR * 0.78, 5),
        lushPineMat
      );
      spray.scale.set(1.0, 1.0, 0.36);
      spray.rotation.y = -a;
      spray.rotation.z = -Math.PI / 2 - 0.32;
      spray.position.set(Math.cos(a) * tierR * 0.56, y - tierH * 0.06, Math.sin(a) * tierR * 0.56);
      spray.castShadow = true;
      group.add(spray);
    }
    for (let g = 0; g < 6; g++) {
      const gt = g / 6;
      const ang = (i + gt) * Math.PI * 1.45;
      const gr = tierR * (0.98 - gt * 0.14);
      const gy = y - tierH * 0.08 + gt * (height * 0.12);
      garlandPoints.push(new THREE.Vector3(Math.cos(ang) * gr, gy, Math.sin(ang) * gr));
    }
    const count = Math.max(4, Math.round(10 - i * 1.3));
    for (let j = 0; j < count; j++) {
      const ang = (j / count) * Math.PI * 2 + i * 0.78;
      const r = tierR * 0.9;
      const oy = y - tierH * 0.08 + (j % 2) * (0.14 * ornScale);
      const ox = Math.cos(ang) * r;
      const oz = Math.sin(ang) * r;
      const kind = (i * 3 + j) % 6;
      if (kind === 0 && i < totalTiers - 1) {
        const blueStar = createFourPointStar(0.26 * ornScale, dustyBlueMat);
        blueStar.position.set(ox * 1.03, oy, oz * 1.03);
        blueStar.rotation.y = -ang + Math.PI / 2;
        group.add(blueStar);
      } else if (kind === 1) {
        const cluster = new THREE.Group();
        cluster.position.set(ox, oy, oz);
        const br = 0.048 * ornScale;
        [
          [0, 0, 0],
          [br * 1.3, br * 0.9, 0],
          [-br * 1.2, br * 0.8, 0],
          [0, -br * 1.2, br * 0.5]
        ].forEach(([bx, by, bz]) => {
          const p = new THREE.Mesh(new THREE.SphereGeometry(br, 8, 8), pearlWhiteMat);
          p.position.set(bx, by, bz);
          cluster.add(p);
        });
        group.add(cluster);
      } else if (kind === 2) {
        const bell = createChristmasBell(1.05 * ornScale);
        bell.position.set(ox, oy, oz);
        bell.rotation.y = -ang;
        bell.rotation.z = 0.14;
        group.add(bell);
      } else {
        const bRadius = (kind === 3 ? 0.135 : 0.115) * ornScale;
        const bMat =
          kind === 3
            ? burgundyVelvetMat
            : kind === 4
              ? dustyBlueMat
              : ornamentMats[(i + j) % ornamentMats.length];
        const orn = new THREE.Group();
        const bauble = new THREE.Mesh(new THREE.SphereGeometry(bRadius, 14, 12), bMat);
        bauble.castShadow = true;
        const cap = new THREE.Mesh(
          new THREE.CylinderGeometry(bRadius * 0.3, bRadius * 0.36, bRadius * 0.3, 8),
          goldCapMat
        );
        cap.position.y = bRadius * 0.96;
        orn.add(bauble, cap);
        orn.position.set(ox, oy, oz);
        orn.rotation.y = -ang;
        group.add(orn);
      }
      const lightColor = [0xffe9a6, 0xffd278, 0xfff5d6][(i + j) % 3];
      const bulbMat = new THREE.MeshStandardMaterial({
        color: lightColor,
        emissive: lightColor,
        emissiveIntensity: 1.8,
        roughness: 0.2
      });
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.038 * ornScale, 8, 8), bulbMat);
      const ang2 = ang + 0.32;
      bulb.position.set(Math.cos(ang2) * (r * 0.98), oy + 0.08 * ornScale, Math.sin(ang2) * (r * 0.98));
      group.add(bulb);
      if (lightsBucket) {
        lightsBucket.push({ mesh: bulb, mat: bulbMat, phase: i * 1.3 + j * 0.8 });
      }
    }
  }
  if (!skipGarland && garlandPoints.length >= 4) {
    const curve = new THREE.CatmullRomCurve3(garlandPoints);
    const garlandMesh = new THREE.Mesh(
      new THREE.TubeGeometry(curve, Math.min(72, garlandPoints.length * 4), 0.026 * ornScale, 6, false),
      burgundyVelvetMat
    );
    group.add(garlandMesh);
  }
  const star = createLuxuryChristmasStar({
    outerR: radius * 0.30,
    haloTexture
  });
  star.position.y = treeApexY;
  group.add(star);
  group.userData.star = star;
  return group;
}
/**
 * Museum-grade faceted 3D Champagne-Gold & Crystal Bethlehem/Moravian Christmas Star Topper.
 * Built with true 20-facet raised-ridge diamond geometry, delicate starburst rays, crystal core,
 * and a coiled brass spiral tree-topper spring finial whose base starts at y = 0 so it rests
 * cleanly on top of any tree apex with ZERO foliage clipping!
 */
function createLuxuryChristmasStar({
  outerR = 0.35,
  haloTexture = null,
  selfLit = false
} = {}) {
  const starGroup = new THREE.Group();
  const springH = outerR * 0.52;
  const starCenterY = springH + outerR * 0.85; // Bottom star tips sit at +0.04*outerR above spring top -> ZERO clipping!
  const champagneGoldMat = new THREE.MeshStandardMaterial({
    color: 0xf7d88b,
    emissive: 0xffbe42,
    emissiveIntensity: selfLit ? 1.35 : 0.72,
    roughness: 0.16,
    metalness: 0.88,
    flatShading: true
  });
  const warmBrassMat = new THREE.MeshStandardMaterial({
    color: 0xdba748,
    emissive: 0x9e6714,
    emissiveIntensity: selfLit ? 0.8 : 0.32,
    roughness: 0.26,
    metalness: 0.9
  });
  const crystalCoreMat = new THREE.MeshStandardMaterial({
    color: 0xfffdf2,
    emissive: 0xffe49e,
    emissiveIntensity: selfLit ? 2.2 : 1.55,
    roughness: 0.08,
    metalness: 0.15
  });
  const springPts = [];
  const springTurns = 3.2;
  const springSteps = 28;
  for (let i = 0; i <= springSteps; i++) {
    const t = i / springSteps;
    const ang = t * Math.PI * 2 * springTurns;
    const sr = outerR * (0.20 * (1 - t * 0.68));
    springPts.push(new THREE.Vector3(Math.cos(ang) * sr, t * springH, Math.sin(ang) * sr));
  }
  const springCurve = new THREE.CatmullRomCurve3(springPts);
  const springMesh = new THREE.Mesh(
    new THREE.TubeGeometry(springCurve, 28, Math.max(0.008, outerR * 0.032), 6, false),
    warmBrassMat
  );
  starGroup.add(springMesh);
  const collar = new THREE.Mesh(
    new THREE.SphereGeometry(outerR * 0.10, 10, 8),
    warmBrassMat
  );
  collar.position.y = springH + outerR * 0.04;
  starGroup.add(collar);
  function buildFacetedStarGeo(R, innerRatio, zDepth) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? R : R * innerRatio;
      const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
      pts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
    const verts = [];
    for (let i = 0; i < 10; i++) {
      const p1 = pts[i];
      const p2 = pts[(i + 1) % 10];
      verts.push(0, 0, zDepth, p1[0], p1[1], 0, p2[0], p2[1], 0);
      verts.push(0, 0, -zDepth, p2[0], p2[1], 0, p1[0], p1[1], 0);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
    geo.computeVertexNormals();
    return geo;
  }
  const mainStar = new THREE.Mesh(buildFacetedStarGeo(outerR, 0.38, outerR * 0.30), champagneGoldMat);
  mainStar.position.y = starCenterY;
  starGroup.add(mainStar);
  const rayStar = new THREE.Mesh(buildFacetedStarGeo(outerR * 0.68, 0.22, outerR * 0.14), warmBrassMat);
  rayStar.position.y = starCenterY;
  rayStar.rotation.z = Math.PI / 5;
  starGroup.add(rayStar);
  const jewel = new THREE.Mesh(new THREE.OctahedronGeometry(outerR * 0.22, 0), crystalCoreMat);
  jewel.scale.set(1, 1, 1.45);
  jewel.position.y = starCenterY;
  starGroup.add(jewel);
  if (haloTexture) {
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTexture,
        color: 0xffe49a,
        transparent: true,
        opacity: selfLit ? 0.78 : 0.56,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    halo.scale.set(outerR * 3.6, outerR * 3.6, 1);
    halo.position.y = starCenterY;
    starGroup.add(halo);
  }
  return starGroup;
}
/**
 * Creates an ornate Victorian fairy-tale sleigh with S-curved sides, gilded runners,
 * front brass lantern, overflowing gifts, detailed Santa Claus, and TWO sculpted
 * flying reindeer with multi-branched antlers, jingle-bell collars & curved reins.
 */
function createSantaSleighTeam(scale = 1) {
  const root = new THREE.Group();
  const velvetRed = new THREE.MeshStandardMaterial({ color: 0xb81d28, roughness: 0.36, metalness: 0.14 });
  const darkWood = new THREE.MeshStandardMaterial({ color: 0x4f2614, roughness: 0.55 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd564, roughness: 0.2, metalness: 0.85 });
  const whiteFurMat = new THREE.MeshStandardMaterial({ color: 0xfff8f0, roughness: 0.88 });
  const blackLeather = new THREE.MeshStandardMaterial({ color: 0x1b1a20, roughness: 0.42 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xffcfb3, roughness: 0.58 });
  const blushMat = new THREE.MeshStandardMaterial({ color: 0xf08088, roughness: 0.65 });
  const sleigh = new THREE.Group();
  const sideShape = new THREE.Shape();
  sideShape.moveTo(-0.46, 0.12);
  sideShape.bezierCurveTo(-0.56, 0.34, -0.52, 0.56, -0.34, 0.56);
  sideShape.bezierCurveTo(-0.18, 0.56, -0.14, 0.34, 0.04, 0.33);
  sideShape.bezierCurveTo(0.24, 0.32, 0.34, 0.44, 0.46, 0.42);
  sideShape.bezierCurveTo(0.54, 0.4, 0.52, 0.22, 0.38, 0.12);
  sideShape.closePath();
  const sideGeo = new THREE.ExtrudeGeometry(sideShape, {
    depth: 0.045,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.012,
    bevelSegments: 2
  });
  [-0.25, 0.205].forEach((sz) => {
    const panel = new THREE.Mesh(sideGeo, velvetRed);
    panel.position.z = sz;
    panel.castShadow = true;
    sleigh.add(panel);
  });
  const floorBoard = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.06, 0.46), darkWood);
  floorBoard.position.set(0, 0.14, 0);
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.28, 0.46), velvetRed);
  dash.position.set(0.42, 0.28, 0);
  dash.rotation.z = -0.3;
  const dashTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.5, 10), goldMat);
  dashTrim.rotation.x = Math.PI / 2;
  dashTrim.position.set(0.46, 0.41, 0);
  const seatCushion = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.11, 0.42), velvetRed);
  seatCushion.position.set(0.05, 0.24, 0);
  const backPanel = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.38, 0.46), velvetRed);
  backPanel.position.set(-0.42, 0.34, 0);
  backPanel.rotation.z = 0.28;
  const backTrim = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.52, 10), goldMat);
  backTrim.rotation.x = Math.PI / 2;
  backTrim.position.set(-0.46, 0.52, 0);
  sleigh.add(floorBoard, dash, dashTrim, seatCushion, backPanel, backTrim);
  [-0.22, 0.22].forEach((rz) => {
    const runnerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.56, 0.08, rz),
      new THREE.Vector3(-0.42, 0.02, rz),
      new THREE.Vector3(0.0, 0.02, rz),
      new THREE.Vector3(0.44, 0.04, rz),
      new THREE.Vector3(0.62, 0.18, rz),
      new THREE.Vector3(0.56, 0.3, rz),
      new THREE.Vector3(0.46, 0.24, rz)
    ]);
    const runner = new THREE.Mesh(new THREE.TubeGeometry(runnerCurve, 28, 0.02, 8, false), goldMat);
    sleigh.add(runner);
    [-0.28, 0.12, 0.34].forEach((sx) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.13, 6), goldMat);
      strut.position.set(sx, 0.085, rz);
      sleigh.add(strut);
    });
    const trimCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.44, 0.42, rz + Math.sign(rz) * 0.045),
      new THREE.Vector3(-0.18, 0.36, rz + Math.sign(rz) * 0.045),
      new THREE.Vector3(0.15, 0.28, rz + Math.sign(rz) * 0.045),
      new THREE.Vector3(0.42, 0.34, rz + Math.sign(rz) * 0.045)
    ]);
    sleigh.add(new THREE.Mesh(new THREE.TubeGeometry(trimCurve, 18, 0.014, 6, false), goldMat));
  });
  const lanternStem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.16, 6), goldMat);
  lanternStem.position.set(0.48, 0.48, 0);
  const lanternGlass = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0xfff0b3, emissive: 0xffc852, emissiveIntensity: 2.2 })
  );
  lanternGlass.position.set(0.48, 0.56, 0);
  const lanternCap = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.06, 8), goldMat);
  lanternCap.position.set(0.48, 0.62, 0);
  sleigh.add(lanternStem, lanternGlass, lanternCap);
  const sack = new THREE.Mesh(
    new THREE.SphereGeometry(0.22, 14, 12),
    new THREE.MeshStandardMaterial({ color: 0x1f6e44, roughness: 0.78 })
  );
  sack.scale.set(0.95, 1.15, 1.05);
  sack.position.set(-0.24, 0.38, 0);
  const sackTie = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.022, 8, 12), goldMat);
  sackTie.rotation.x = Math.PI / 2;
  sackTie.position.set(-0.24, 0.55, 0);
  sleigh.add(sack, sackTie);
  [
    [-0.14, 0.44, 0.14, 0x3b82d6],
    [-0.31, 0.48, -0.11, 0xe8b23c],
    [-0.17, 0.52, -0.07, 0xd93545]
  ].forEach(([gx, gy, gz, gcol]) => {
    const gb = new THREE.Mesh(
      new THREE.BoxGeometry(0.13, 0.12, 0.13),
      new THREE.MeshStandardMaterial({ color: gcol, roughness: 0.4 })
    );
    gb.position.set(gx, gy, gz);
    gb.rotation.y = gx * 3;
    sleigh.add(gb);
  });
  const santa = new THREE.Group();
  santa.position.set(0.08, 0.27, 0);
  const plaidBeigeMat = new THREE.MeshStandardMaterial({ map: createSantaPlaidTexture('beige'), roughness: 0.88 });
  const plaidRedMat = new THREE.MeshStandardMaterial({ map: createSantaPlaidTexture('crimson'), roughness: 0.86 });
  const brownFurMat = new THREE.MeshStandardMaterial({ color: 0x7c5332, roughness: 0.96 });
  const creamPlushMat = new THREE.MeshStandardMaterial({ color: 0xfff8ec, roughness: 0.92 });
  const mittenBeigeMat = new THREE.MeshStandardMaterial({ color: 0xe8c99e, roughness: 0.85 });
  const pineNeedleMat = new THREE.MeshStandardMaterial({ color: 0x225c36, roughness: 0.78 });
  const coatLower = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.175, 0.25, 16), plaidRedMat);
  coatLower.position.y = 0.13;
  const furHem = new THREE.Mesh(new THREE.TorusGeometry(0.172, 0.034, 10, 18), brownFurMat);
  furHem.rotation.x = Math.PI / 2;
  furHem.position.y = 0.025;
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.145, 16, 12), plaidRedMat);
  chest.scale.set(1.04, 1.08, 1.06);
  chest.position.y = 0.25;
  const patchOuter = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.085, 0.085), velvetRed);
  patchOuter.rotation.x = Math.PI / 4;
  patchOuter.position.set(0.145, 0.14, 0.02);
  const patchInner = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.062, 0.062), pineNeedleMat);
  patchInner.rotation.x = Math.PI / 4;
  patchInner.position.set(0.147, 0.14, 0.02);
  const woodBtn = new THREE.Mesh(
    new THREE.CylinderGeometry(0.024, 0.024, 0.015, 12),
    new THREE.MeshStandardMaterial({ color: 0xd9b07a, roughness: 0.65 })
  );
  woodBtn.rotation.z = Math.PI / 2;
  woodBtn.position.set(0.162, 0.14, 0.02);
  santa.add(coatLower, furHem, chest, patchOuter, patchInner, woodBtn);
  [-1, 1].forEach((side) => {
    const armGroup = new THREE.Group();
    armGroup.position.set(0.05, 0.29, side * 0.135);
    armGroup.rotation.z = -0.35; // Reaching forward cleanly toward the reins
    armGroup.rotation.y = side * -0.14;
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.16, 8, 12), plaidRedMat);
    sleeve.rotation.z = Math.PI / 2;
    sleeve.position.set(0.09, 0, 0);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.049, 0.025, 8, 14), brownFurMat);
    cuff.rotation.y = Math.PI / 2;
    cuff.position.set(0.185, 0, 0);
    const mitten = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 10), mittenBeigeMat);
    mitten.scale.set(1.25, 0.92, 0.92);
    mitten.position.set(0.225, 0, 0);
    const thumb = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), mittenBeigeMat);
    thumb.position.set(0.215, 0.032, -side * 0.024);
    armGroup.add(sleeve, cuff, mitten, thumb);
    santa.add(armGroup);
  });
  const sHead = new THREE.Mesh(new THREE.SphereGeometry(0.118, 18, 14), skinMat);
  sHead.position.y = 0.435;
  santa.add(sHead);
  const eyeSparkleMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  [-1, 1].forEach((side) => {
    const ez = side * 0.032;
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 10), blackLeather);
    eye.position.set(0.108, 0.456, ez);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.005, 6, 6), eyeSparkleMat);
    glint.position.set(0.122, 0.462, ez - side * 0.004);
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.028, 4, 8), creamPlushMat);
    brow.rotation.x = Math.PI / 2 + side * 0.18;
    brow.position.set(0.106, 0.484, ez);
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 8), blushMat);
    cheek.scale.set(0.6, 0.78, 1.15);
    cheek.position.set(0.098, 0.422, side * 0.068);
    santa.add(eye, glint, brow, cheek);
  });
  const sNose = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), blushMat);
  sNose.scale.set(1.05, 0.9, 1.05);
  sNose.position.set(0.124, 0.43, 0);
  santa.add(sNose);
  const beardMain = new THREE.Mesh(new THREE.SphereGeometry(0.142, 16, 14), creamPlushMat);
  beardMain.scale.set(0.86, 1.32, 1.06);
  beardMain.position.set(0.076, 0.305, 0);
  const stache = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.092, 8, 12), creamPlushMat);
  stache.rotation.x = Math.PI / 2;
  stache.position.set(0.122, 0.394, 0);
  const sSmile = new THREE.Mesh(
    new THREE.TorusGeometry(0.024, 0.006, 6, 10, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xa83238, roughness: 0.5 })
  );
  sSmile.rotation.y = Math.PI / 2;
  sSmile.rotation.x = Math.PI;
  sSmile.position.set(0.126, 0.368, 0);
  santa.add(beardMain, stache, sSmile);
  const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.112, 0.036, 10, 18), brownFurMat);
  hatBrim.rotation.x = Math.PI / 2;
  hatBrim.position.set(0, 0.505, 0);
  const hatCrown = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 16), plaidBeigeMat);
  hatCrown.position.set(-0.02, 0.63, 0);
  hatCrown.rotation.z = 0.22;
  const hatTipCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.04, 0.74, 0),
    new THREE.Vector3(-0.1, 0.82, 0),
    new THREE.Vector3(-0.2, 0.78, 0.02),
    new THREE.Vector3(-0.25, 0.68, 0.04)
  ]);
  const hatTip = new THREE.Mesh(new THREE.TubeGeometry(hatTipCurve, 14, 0.036, 8, false), velvetRed);
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.052, 12, 12), creamPlushMat);
  pom.position.set(-0.25, 0.67, 0.04);
  for (let p = -1; p <= 1; p++) {
    const sprig = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.14, 6), pineNeedleMat);
    sprig.position.set(0.03, 0.58, -0.1 + p * 0.018);
    sprig.rotation.x = -0.45 + p * 0.16;
    sprig.rotation.z = 0.2;
    santa.add(sprig);
  }
  [
    [0.05, 0.535, -0.105],
    [0.068, 0.545, -0.088],
    [0.045, 0.555, -0.085]
  ].forEach(([bx, by, bz]) => {
    const berry = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), velvetRed);
    berry.position.set(bx, by, bz);
    santa.add(berry);
  });
  santa.add(hatBrim, hatCrown, hatTip, pom);
  sleigh.add(santa);
  root.add(sleigh);
  const deerCoatMat = new THREE.MeshStandardMaterial({ color: 0x8d522c, roughness: 0.68 });
  const deerBellyMat = new THREE.MeshStandardMaterial({ color: 0xd9b58c, roughness: 0.75 });
  const antlerMat = new THREE.MeshStandardMaterial({ color: 0xdec094, roughness: 0.55 });
  const hoofMat = new THREE.MeshStandardMaterial({ color: 0x221814, roughness: 0.45 });
  const makeReindeer = (isLead) => {
    const deer = new THREE.Group();
    const chestSphere = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), deerCoatMat);
    chestSphere.scale.set(1.15, 1.05, 0.88);
    chestSphere.position.set(0.12, 0.23, 0);
    const midTorso = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.24, 8, 12), deerCoatMat);
    midTorso.rotation.z = Math.PI / 2;
    midTorso.position.set(0, 0.22, 0);
    const rump = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 10), deerCoatMat);
    rump.scale.set(1.1, 1.0, 0.88);
    rump.position.set(-0.15, 0.22, 0);
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), deerBellyMat);
    belly.scale.set(1.8, 0.65, 0.72);
    belly.position.set(0, 0.16, 0);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.11, 8), whiteFurMat);
    tail.rotation.z = 0.85;
    tail.position.set(-0.27, 0.27, 0);
    deer.add(chestSphere, midTorso, rump, belly, tail);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.088, 0.26, 12), deerCoatMat);
    neck.position.set(0.21, 0.35, 0);
    neck.rotation.z = -0.42;
    deer.add(neck);
    const dCollar = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.02, 8, 14), velvetRed);
    dCollar.position.set(0.19, 0.3, 0);
    dCollar.rotation.y = Math.PI / 2;
    dCollar.rotation.x = 0.45;
    deer.add(dCollar);
    for (let b = 0; b < 4; b++) {
      const ba = (b / 4) * Math.PI * 2;
      const bell = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), goldMat);
      bell.position.set(0.2 + Math.cos(ba) * 0.05, 0.28 + Math.sin(ba) * 0.05, Math.sin(ba) * 0.085);
      deer.add(bell);
    }
    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), deerCoatMat);
    skull.position.set(0.28, 0.47, 0);
    const snout = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.06, 0.14, 10), deerCoatMat);
    snout.rotation.z = Math.PI / 2 + 0.12;
    snout.position.set(0.36, 0.45, 0);
    deer.add(skull, snout);
    [-0.055, 0.055].forEach((ez) => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.09, 8), deerCoatMat);
      ear.position.set(0.24, 0.54, ez);
      ear.rotation.z = 0.6;
      ear.rotation.x = ez * 7;
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), hoofMat);
      eye.position.set(0.33, 0.49, ez * 0.85);
      deer.add(ear, eye);
    });
    const noseMat = isLead
      ? new THREE.MeshStandardMaterial({ color: 0xff2b38, emissive: 0xff2b38, emissiveIntensity: 2.3 })
      : hoofMat;
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), noseMat);
    nose.position.set(0.435, 0.445, 0);
    deer.add(nose);
    [-1, 1].forEach((side) => {
      const antGroup = new THREE.Group();
      antGroup.position.set(0.26, 0.53, side * 0.042);
      const mainBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.015, 0.26, 7), antlerMat);
      mainBeam.position.set(-0.04, 0.12, side * 0.04);
      mainBeam.rotation.z = 0.35;
      mainBeam.rotation.x = side * 0.32;
      const browTine = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.01, 0.12, 6), antlerMat);
      browTine.position.set(0.02, 0.1, side * 0.03);
      browTine.rotation.z = -0.55;
      const upperFork = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.01, 0.13, 6), antlerMat);
      upperFork.position.set(-0.02, 0.21, side * 0.08);
      upperFork.rotation.z = -0.25;
      upperFork.rotation.x = side * 0.4;
      antGroup.add(mainBeam, browTine, upperFork);
      deer.add(antGroup);
    });
    const legs = [];
    [
      [0.14, 0.065],
      [0.14, -0.065],
      [-0.16, 0.065],
      [-0.16, -0.065]
    ].forEach(([lx, lz], idx) => {
      const legPivot = new THREE.Group();
      legPivot.position.set(lx, 0.16, lz);
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.02, 0.15, 8), deerCoatMat);
      upper.position.y = -0.075;
      const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.016, 0.13, 8), deerCoatMat);
      lower.position.set(idx < 2 ? 0.025 : -0.02, -0.19, 0);
      lower.rotation.z = idx < 2 ? 0.25 : -0.2;
      const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.035, 8), hoofMat);
      hoof.position.set(idx < 2 ? 0.04 : -0.03, -0.26, 0);
      legPivot.add(upper, lower, hoof);
      legPivot.rotation.z = idx < 2 ? -0.45 : 0.45;
      deer.add(legPivot);
      legs.push(legPivot);
    });
    deer.userData.legs = legs;
    return deer;
  };
  const deer1 = makeReindeer(true);
  deer1.position.set(1.26, 0.06, -0.22);
  const deer2 = makeReindeer(false);
  deer2.position.set(1.26, 0.06, 0.22);
  root.add(deer1, deer2);
  const reinMat = new THREE.MeshStandardMaterial({
    color: 0xffe07a,
    emissive: 0xffc845,
    emissiveIntensity: 0.45,
    metalness: 0.65,
    roughness: 0.25
  });
  [-0.22, 0.22].forEach((rz) => {
    const reinCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.32, 0.48, rz * 0.58),
      new THREE.Vector3(0.75, 0.34, rz * 0.85),
      new THREE.Vector3(1.12, 0.32, rz),
      new THREE.Vector3(1.42, 0.37, rz)
    ]);
    root.add(new THREE.Mesh(new THREE.TubeGeometry(reinCurve, 18, 0.009, 6, false), reinMat));
  });
  root.scale.setScalar(scale);
  root.userData.reindeer = [deer1, deer2];
  return root;
}
/**
 * Merges static meshes inside `root` by (material.uuid, castShadow, receiveShadow, interactiveKey)
 * to dramatically reduce WebGL draw calls (10x-30x fewer draw calls on mobile & desktop)
 * with zero visual change and full preservation of `userData.interactive` click targets.
 * Any Object3D in `skipList` (and all of its descendants) is left completely untouched.
 */
/**
 * Marks a 3D Group/Object as independently selectable & movable in Free Builder Mode.
 */
function tagEditable(obj, name) {
  if (!obj) return obj;
  obj.userData.editable = { name };
  return obj;
}
function mergeStaticMeshes(root, skipList = [], skipMaterials = []) {
  if (!root) return;
  const skipSet = new Set(skipList.filter(Boolean));
  const skipMatSet = new Set(skipMaterials.filter(Boolean));
  const editableSubtrees = [];
  root.updateMatrixWorld(true);
  const invRoot = root.matrixWorld.clone().invert();
  const tempMat = new THREE.Matrix4();
  const buckets = new Map();
  function getMaterialKey(mat) {
    if (skipMatSet.has(mat)) return `u:${mat.uuid}`;
    if (mat.isMeshStandardMaterial || mat.isMeshBasicMaterial || mat.isMeshLambertMaterial) {
      const c = mat.color ? mat.color.getHexString() : '';
      const e = mat.emissive ? mat.emissive.getHexString() : '';
      const ei = mat.emissiveIntensity !== undefined ? mat.emissiveIntensity.toFixed(2) : '';
      const r = mat.roughness !== undefined ? mat.roughness.toFixed(2) : '';
      const m = mat.metalness !== undefined ? mat.metalness.toFixed(2) : '';
      const o = mat.opacity !== undefined ? mat.opacity.toFixed(2) : '1';
      const mapId = mat.map ? mat.map.uuid : '';
      const bumpId = mat.bumpMap ? mat.bumpMap.uuid : '';
      const roughId = mat.roughnessMap ? mat.roughnessMap.uuid : '';
      return `s:${mat.type}|${c}|${e}|${ei}|${r}|${m}|${o}|${mat.transparent ? 1 : 0}|${mat.side}|${mat.flatShading ? 1 : 0}|${mapId}|${bumpId}|${roughId}`;
    }
    return `u:${mat.uuid}`;
  }
  function getInteractive(obj) {
    let cur = obj;
    while (cur) {
      if (cur.userData && (cur.userData.interact || cur.userData.interactive)) {
        return cur.userData.interact || cur.userData.interactive;
      }
      if (cur === root) break;
      cur = cur.parent;
    }
    return null;
  }
  function walk(node) {
    if (!node || skipSet.has(node) || !node.visible) return;
    if (node !== root && node.userData && node.userData.editable) {
      editableSubtrees.push(node);
      return;
    }
    if (node.isMesh) {
      if (
        !node.isInstancedMesh &&
        !node.isSkinnedMesh &&
        node.geometry &&
        node.material &&
        !Array.isArray(node.material) &&
        !node.morphTargetInfluences &&
        node.geometry.attributes &&
        node.geometry.attributes.position
      ) {
        tempMat.multiplyMatrices(invRoot, node.matrixWorld);
        if (tempMat.determinant() > 0) {
          const interactive = getInteractive(node);
          const interKey = interactive ? JSON.stringify(interactive) : '';
          const hasColor = Boolean(node.geometry.attributes.color);
          const matKey = getMaterialKey(node.material);
          const key = `${matKey}|${node.castShadow ? 1 : 0}|${node.receiveShadow ? 1 : 0}|${hasColor ? 1 : 0}|${interKey}`;
          let bucket = buckets.get(key);
          if (!bucket) {
            bucket = {
              material: node.material,
              castShadow: node.castShadow,
              receiveShadow: node.receiveShadow,
              interactive,
              hasColor,
              meshes: []
            };
            buckets.set(key, bucket);
          }
          bucket.meshes.push({ mesh: node, matrix: tempMat.clone() });
        }
      }
    }
    const children = node.children;
    for (let i = 0; i < children.length; i++) {
      walk(children[i]);
    }
  }
  walk(root);
  for (const bucket of buckets.values()) {
    if (bucket.meshes.length < 2) continue;
    let totalVerts = 0;
    let anyUv = false;
    const prepared = [];
    for (const entry of bucket.meshes) {
      const src = entry.mesh.geometry;
      const g = src.index ? src.toNonIndexed() : src.clone();
      g.applyMatrix4(entry.matrix);
      if (!g.attributes.normal) g.computeVertexNormals();
      if (g.attributes.uv) anyUv = true;
      totalVerts += g.attributes.position.count;
      prepared.push({ geo: g, mesh: entry.mesh });
    }
    if (totalVerts === 0) continue;
    const positions = new Float32Array(totalVerts * 3);
    const normals = new Float32Array(totalVerts * 3);
    const uvs = anyUv ? new Float32Array(totalVerts * 2) : null;
    const colors = bucket.hasColor ? new Float32Array(totalVerts * 3) : null;
    let vOffset = 0;
    for (const item of prepared) {
      const g = item.geo;
      const posAttr = g.attributes.position;
      const normAttr = g.attributes.normal;
      const count = posAttr.count;
      for (let i = 0; i < count; i++) {
        const i3 = (vOffset + i) * 3;
        positions[i3] = posAttr.getX(i);
        positions[i3 + 1] = posAttr.getY(i);
        positions[i3 + 2] = posAttr.getZ(i);
        normals[i3] = normAttr.getX(i);
        normals[i3 + 1] = normAttr.getY(i);
        normals[i3 + 2] = normAttr.getZ(i);
      }
      if (uvs) {
        const uvAttr = g.attributes.uv;
        if (uvAttr) {
          for (let i = 0; i < count; i++) {
            const i2 = (vOffset + i) * 2;
            uvs[i2] = uvAttr.getX(i);
            uvs[i2 + 1] = uvAttr.getY(i);
          }
        }
      }
      if (colors) {
        const colAttr = g.attributes.color;
        if (colAttr) {
          for (let i = 0; i < count; i++) {
            const i3 = (vOffset + i) * 3;
            colors[i3] = colAttr.getX(i);
            colors[i3 + 1] = colAttr.getY(i);
            colors[i3 + 2] = colAttr.getZ(i);
          }
        }
      }
      vOffset += count;
      g.dispose();
      if (item.mesh.parent) item.mesh.parent.remove(item.mesh);
    }
    const mergedGeo = new THREE.BufferGeometry();
    mergedGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    mergedGeo.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
    if (uvs) mergedGeo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
    if (colors) mergedGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    mergedGeo.computeBoundingSphere();
    const mergedMesh = new THREE.Mesh(mergedGeo, bucket.material);
    mergedMesh.castShadow = bucket.castShadow;
    mergedMesh.receiveShadow = bucket.receiveShadow;
    if (bucket.interactive) {
      mergedMesh.userData.interact = bucket.interactive;
      mergedMesh.userData.interactive = bucket.interactive;
    }
    root.add(mergedMesh);
  }
  for (const sub of editableSubtrees) {
    mergeStaticMeshes(sub, skipList, skipMaterials);
  }
}
  return { tagInteractive, createGingerbreadPerson, createAlpineSnowCedar, createFairyPineTree, createLuxuryChristmasStar, createSantaSleighTeam, tagEditable, mergeStaticMeshes };
})();
const __mod_5 = (() => {
/**
 * =========================================================================
 * PRO 3D MODELING KIT (Studio-Grade Procedural Geometry, PBR & Skinning)
 * Eliminates blocky BoxGeometry edges, flat sticker windows, floating gaps,
 * and exposed puppet joints across all buildings and playable characters!
 * =========================================================================
 */
const _geoCache = new Map();
const _texCache = new Map();
function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}
function createRoundedBoxGeo(w, h, d, radius = 0.045, bevelSegs = 2) {
  const r = Math.min(radius, w * 0.22, h * 0.22, d * 0.22);
  const key = `rb:${w.toFixed(3)}:${h.toFixed(3)}:${d.toFixed(3)}:${r.toFixed(3)}:${bevelSegs}`;
  if (_geoCache.has(key)) return _geoCache.get(key);
  const shape = new THREE.Shape();
  const hw = w / 2 - r;
  const hh = h / 2 - r;
  shape.moveTo(-hw, -hh - r);
  shape.lineTo(hw, -hh - r);
  shape.quadraticCurveTo(hw + r, -hh - r, hw + r, -hh);
  shape.lineTo(hw + r, hh);
  shape.quadraticCurveTo(hw + r, hh + r, hw, hh + r);
  shape.lineTo(-hw, hh + r);
  shape.quadraticCurveTo(-hw - r, hh + r, -hw - r, hh);
  shape.lineTo(-hw - r, -hh);
  shape.quadraticCurveTo(-hw - r, -hh - r, -hw, -hh - r);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, d - r * 2),
    bevelEnabled: true,
    bevelThickness: r,
    bevelSize: r,
    bevelSegments: bevelSegs,
    curveSegments: 4
  });
  geo.center();
  _geoCache.set(key, geo);
  return geo;
}
function createAOPlasterTexture(baseHex, accentHex = '#000000', aoStrength = 0.24) {
  const key = `plaster:${baseHex}:${accentHex}:${aoStrength}`;
  if (_texCache.has(key)) return _texCache.get(key);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const rad = 2 + Math.random() * 6;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,250,240,0.045)' : 'rgba(40,25,15,0.045)';
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  const aoTop = ctx.createLinearGradient(0, 0, 0, 56);
  aoTop.addColorStop(0, `rgba(22,16,12,${aoStrength})`);
  aoTop.addColorStop(1, 'rgba(22,16,12,0)');
  ctx.fillStyle = aoTop;
  ctx.fillRect(0, 0, 256, 56);
  const aoBot = ctx.createLinearGradient(0, 196, 0, 256);
  aoBot.addColorStop(0, 'rgba(22,16,12,0)');
  aoBot.addColorStop(1, `rgba(22,16,12,${aoStrength * 1.15})`);
  ctx.fillStyle = aoBot;
  ctx.fillRect(0, 196, 256, 60);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _texCache.set(key, tex);
  return tex;
}
function createAOBrickTexture(brickHex, mortarHex, rows = 12, cols = 6) {
  const key = `brick:${brickHex}:${mortarHex}:${rows}:${cols}`;
  if (_texCache.has(key)) return _texCache.get(key);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = mortarHex;
  ctx.fillRect(0, 0, 256, 256);
  const rh = 256 / rows;
  const cw = 256 / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const bx = col * cw + off + 2;
      const by = r * rh + 2;
      ctx.fillStyle = brickHex;
      ctx.fillRect(bx, by, cw - 4, rh - 4);
      const shade = ((r * 17 + col * 31) % 7) - 3;
      ctx.fillStyle = shade > 0 ? `rgba(255,245,230,${shade * 0.032})` : `rgba(20,10,8,${-shade * 0.035})`;
      ctx.fillRect(bx, by, cw - 4, rh - 4);
      ctx.fillStyle = 'rgba(255,250,240,0.08)';
      ctx.fillRect(bx, by, cw - 4, 2);
    }
  }
  const ao = ctx.createLinearGradient(0, 0, 0, 256);
  ao.addColorStop(0, 'rgba(18,12,10,0.28)');
  ao.addColorStop(0.16, 'rgba(18,12,10,0)');
  ao.addColorStop(0.82, 'rgba(18,12,10,0)');
  ao.addColorStop(1, 'rgba(18,12,10,0.34)');
  ctx.fillStyle = ao;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  _texCache.set(key, tex);
  return tex;
}
function createShingleRoofTexture(tileHex, grooveHex) {
  const key = `shingle:${tileHex}:${grooveHex}`;
  if (_texCache.has(key)) return _texCache.get(key);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = grooveHex;
  ctx.fillRect(0, 0, 256, 256);
  const rows = 10;
  const cols = 8;
  const rh = 256 / rows;
  const cw = 256 / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const x = col * cw + off;
      const y = r * rh;
      ctx.fillStyle = tileHex;
      ctx.beginPath();
      ctx.roundRect?.(x + 1.5, y + 1.5, cw - 3, rh - 2.5, [2, 2, 7, 7]);
      if (!ctx.roundRect) ctx.rect(x + 1.5, y + 1.5, cw - 3, rh - 2.5);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.07)';
      ctx.fillRect(x + 3, y + 2, cw - 6, 3);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  _texCache.set(key, tex);
  return tex;
}
function createStripedAwningTexture(colorA, colorB, label = '', textColor = '#ffffff') {
  const key = `awn:${colorA}:${colorB}:${label}:${textColor}`;
  if (_texCache.has(key)) return _texCache.get(key);
  const c = makeCanvas(512, 192);
  const ctx = c.getContext('2d');
  const stripes = 12;
  const sw = 512 / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? colorA : colorB;
    ctx.fillRect(i * sw, 0, sw + 1, 192);
  }
  const fold = ctx.createLinearGradient(0, 0, 0, 192);
  fold.addColorStop(0, 'rgba(0,0,0,0.22)');
  fold.addColorStop(0.5, 'rgba(255,255,255,0.05)');
  fold.addColorStop(1, 'rgba(0,0,0,0.26)');
  ctx.fillStyle = fold;
  ctx.fillRect(0, 0, 512, 192);
  if (label) {
    ctx.fillStyle = colorA;
    ctx.fillRect(0, 134, 512, 58);
    ctx.fillStyle = textColor;
    ctx.font = 'bold 34px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, 256, 163);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _texCache.set(key, tex);
  return tex;
}
let _furBumpTex = null;
function getSoftFurBumpTexture() {
  if (_furBumpTex) return _furBumpTex;
  if (typeof document === 'undefined') return null;
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 2000; i++) {
    const x = Math.random() * 128;
    const y = Math.random() * 128;
    const v = 86 + Math.floor(Math.random() * 136);
    ctx.strokeStyle = `rgb(${v},${v},${v})`;
    ctx.lineWidth = 1.15;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 2.5, y + 3.5 + Math.random() * 4.5);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  _furBumpTex = tex;
  return tex;
}
/**
 * Pixar/Nintendo-style Plush Velvet-Sheen Fur Material!
 * Uses MeshPhysicalMaterial `sheen` so animal silhouettes glow with soft backlit fuzz!
 */
function createPlushFurMaterial(colorHex, {
  roughness = 0.9,
  sheen = 0.88,
  sheenRoughness = 0.65,
  sheenColor = null,
  emissive = 0x000000,
  emissiveIntensity = 0
} = {}) {
  const baseCol = new THREE.Color(colorHex);
  const rimCol = sheenColor ? new THREE.Color(sheenColor) : baseCol.clone().lerp(new THREE.Color(0xfff8ee), 0.52);
  const bump = getSoftFurBumpTexture();
  return new THREE.MeshPhysicalMaterial({
    color: baseCol,
    roughness,
    metalness: 0.0,
    sheen,
    sheenRoughness,
    sheenColor: rimCol,
    emissive,
    emissiveIntensity,
    ...(bump ? { bumpMap: bump, bumpScale: 0.016 } : {})
  });
}
function createInteriorGlassTexture(variant = 'warm') {
  const key = `win:${variant}`;
  if (_texCache.has(key)) return _texCache.get(key);
  const c = makeCanvas(192, 256);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(96, 118, 12, 96, 128, 145);
  if (variant === 'menagerie') {
    g.addColorStop(0, '#c8f2f5');
    g.addColorStop(0.55, '#68b4be');
    g.addColorStop(1, '#265864');
  } else {
    g.addColorStop(0, '#fff9dc');
    g.addColorStop(0.52, '#ffd076');
    g.addColorStop(1, '#b6621e');
  }
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 192, 256);
  ctx.fillStyle = 'rgba(58, 28, 14, 0.42)';
  if (variant === 'books') {
    for (let row = 0; row < 4; row++) {
      const ry = 42 + row * 52;
      ctx.fillRect(14, ry + 34, 164, 6);
      for (let b = 0; b < 9; b++) {
        const bh = 22 + ((row * 7 + b * 13) % 14);
        ctx.fillStyle = b % 3 === 0 ? 'rgba(130,36,28,0.52)' : b % 3 === 1 ? 'rgba(38,68,110,0.52)' : 'rgba(72,46,24,0.48)';
        ctx.fillRect(18 + b * 17, ry + 34 - bh, 13, bh);
      }
    }
  } else if (variant === 'robes') {
    ctx.fillStyle = 'rgba(52, 42, 82, 0.72)';
    ctx.beginPath(); ctx.moveTo(62, 92); ctx.lineTo(36, 224); ctx.lineTo(88, 224); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(198, 142, 34, 0.72)';
    ctx.beginPath(); ctx.moveTo(130, 92); ctx.lineTo(104, 224); ctx.lineTo(156, 224); ctx.closePath(); ctx.fill();
  } else if (variant === 'owl') {
    ctx.fillStyle = 'rgba(64, 42, 24, 0.72)';
    ctx.beginPath(); ctx.ellipse(98, 162, 24, 38, 0.12, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(96, 118, 19, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(58, 196, 86, 8);
  } else if (variant === 'bakery') {
    for (let row = 0; row < 3; row++) {
      const ry = 68 + row * 56;
      ctx.fillStyle = 'rgba(84, 42, 18, 0.45)';
      ctx.fillRect(16, ry + 18, 160, 7);
      for (let k = 0; k < 3; k++) {
        ctx.fillStyle = 'rgba(196, 108, 28, 0.65)';
        ctx.beginPath(); ctx.ellipse(48 + k * 48, ry + 6, 20, 14, 0, 0, Math.PI * 2); ctx.fill();
      }
    }
  } else if (variant === 'menagerie') {
    ctx.strokeStyle = 'rgba(248, 244, 232, 0.85)';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(36, 115); ctx.quadraticCurveTo(96, 92, 152, 146);
    ctx.stroke();
    for (let r = 0; r < 5; r++) {
      ctx.beginPath(); ctx.moveTo(72 + r * 14, 106); ctx.lineTo(68 + r * 14, 146); ctx.stroke();
    }
  } else {
    ctx.fillStyle = 'rgba(92, 34, 24, 0.35)';
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(54, 0); ctx.quadraticCurveTo(22, 128, 34, 256); ctx.lineTo(0, 256); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(192, 0); ctx.lineTo(138, 0); ctx.quadraticCurveTo(170, 128, 158, 256); ctx.lineTo(192, 256); ctx.closePath(); ctx.fill();
  }
  const vignette = ctx.createLinearGradient(0, 0, 0, 256);
  vignette.addColorStop(0, 'rgba(30,14,6,0.34)');
  vignette.addColorStop(0.18, 'rgba(30,14,6,0)');
  vignette.addColorStop(0.84, 'rgba(30,14,6,0)');
  vignette.addColorStop(1, 'rgba(30,14,6,0.3)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 192, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _texCache.set(key, tex);
  return tex;
}
function addRecessedWindow(parent, {
  x = 0,
  y = 0,
  z = 0,
  w = 0.72,
  h = 0.96,
  arched = false,
  variant = 'warm',
  frameMat,
  sillMat = null,
  flowerBox = false,
  awningMat = null
}) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const fMat = frameMat;
  const sMat = sillMat || frameMat;
  const roomD = 0.42;
  const frameT = 0.068;
  const revealD = 0.12;
  const innerW = Math.max(0.2, w - frameT * 1.4);
  const innerH = Math.max(0.2, h - frameT * 1.4);
  const interiorWallMat = new THREE.MeshStandardMaterial({
    color: variant === 'menagerie' ? 0x6baeb8 : 0xffdc9a,
    emissive: variant === 'menagerie' ? 0x2c6e78 : 0xffb24c,
    emissiveIntensity: 0.68,
    roughness: 0.72,
    side: THREE.BackSide
  });
  const roomBox = new THREE.Mesh(new THREE.BoxGeometry(innerW, innerH, roomD), interiorWallMat);
  roomBox.position.z = -roomD * 0.5 + 0.01;
  g.add(roomBox);
  const lampBulb = new THREE.Mesh(
    new THREE.SphereGeometry(Math.min(0.055, innerW * 0.12), 8, 6),
    new THREE.MeshStandardMaterial({ color: 0xfff8dc, emissive: 0xffd268, emissiveIntensity: 2.2 })
  );
  lampBulb.position.set(0, innerH * 0.34, -roomD * 0.45);
  g.add(lampBulb);
  const woodProp = new THREE.MeshStandardMaterial({ color: 0x6b4024, roughness: 0.76 });
  if (variant === 'books') {
    for (let row = 0; row < 2; row++) {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(innerW * 0.85, 0.025, 0.1), woodProp);
      shelf.position.set(0, -innerH * 0.2 + row * innerH * 0.32, -roomD * 0.68);
      g.add(shelf);
      for (let b = -2; b <= 2; b++) {
        const book = new THREE.Mesh(
          new THREE.BoxGeometry(innerW * 0.12, innerH * 0.18, 0.08),
          new THREE.MeshStandardMaterial({ color: [0xa62c2c, 0x2c568a, 0x2c784c, 0xc88e2c][(b + 4 + row) % 4], roughness: 0.7 })
        );
        book.position.set(b * innerW * 0.14, -innerH * 0.1 + row * innerH * 0.32, -roomD * 0.66);
        g.add(book);
      }
    }
  } else if (variant === 'bakery') {
    const counter = new THREE.Mesh(new THREE.BoxGeometry(innerW * 0.86, innerH * 0.22, 0.18), woodProp);
    counter.position.set(0, -innerH * 0.34, -roomD * 0.52);
    g.add(counter);
    const breadMat = new THREE.MeshStandardMaterial({ color: 0xd98a36, roughness: 0.65 });
    [-0.22, 0, 0.22].forEach((bx) => {
      const loaf = new THREE.Mesh(new THREE.SphereGeometry(Math.min(0.075, innerW * 0.14), 8, 6), breadMat);
      loaf.scale.set(1.2, 0.75, 0.9);
      loaf.position.set(bx * innerW, -innerH * 0.18, -roomD * 0.5);
      g.add(loaf);
    });
  } else if (variant === 'robes') {
    [[-0.22, 0x3b345c], [0.22, 0xd49e32]].forEach(([rx, col]) => {
      const robe = new THREE.Mesh(new THREE.ConeGeometry(innerW * 0.18, innerH * 0.58, 8), new THREE.MeshStandardMaterial({ color: col, roughness: 0.75 }));
      robe.position.set(rx * innerW, -innerH * 0.12, -roomD * 0.52);
      g.add(robe);
    });
  } else if (variant === 'owl') {
    const perch = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, innerW * 0.75, 6), woodProp);
    perch.rotation.z = Math.PI / 2;
    perch.position.set(0, -innerH * 0.16, -roomD * 0.52);
    const owlBody = new THREE.Mesh(new THREE.SphereGeometry(innerW * 0.16, 10, 8), new THREE.MeshStandardMaterial({ color: 0xc29e74, roughness: 0.85 }));
    owlBody.scale.set(0.85, 1.3, 0.85);
    owlBody.position.set(0, -innerH * 0.02, -roomD * 0.52);
    g.add(perch, owlBody);
  } else {
    const tbl = new THREE.Mesh(new THREE.CylinderGeometry(innerW * 0.22, innerW * 0.16, innerH * 0.22, 10), woodProp);
    tbl.position.set(0, -innerH * 0.32, -roomD * 0.55);
    const shade = new THREE.Mesh(
      new THREE.ConeGeometry(innerW * 0.14, innerH * 0.14, 10),
      new THREE.MeshStandardMaterial({ color: 0xffe49c, emissive: 0xffc048, emissiveIntensity: 1.4 })
    );
    shade.position.set(0, -innerH * 0.1, -roomD * 0.55);
    g.add(tbl, shade);
  }
  if (innerW >= 0.36 && innerH >= 0.45) {
    const person = new THREE.Group();
    const coatCol = [0x9e2a34, 0x2a5478, 0x3b6e44, 0x7a482c][Math.abs(Math.round(x * 10 + y * 10)) % 4];
    const pCoat = new THREE.Mesh(
      new THREE.CylinderGeometry(innerW * 0.07, innerW * 0.11, innerH * 0.24, 8),
      new THREE.MeshStandardMaterial({ color: coatCol, roughness: 0.72 })
    );
    const pHead = new THREE.Mesh(
      new THREE.SphereGeometry(innerW * 0.072, 8, 6),
      new THREE.MeshStandardMaterial({ color: 0xffd2b3, roughness: 0.6 })
    );
    pHead.position.y = innerH * 0.16;
    person.add(pCoat, pHead);
    person.position.set(innerW * 0.22, -innerH * 0.2, -roomD * 0.58);
    g.add(person);
    const miniTree = new THREE.Mesh(
      new THREE.ConeGeometry(innerW * 0.11, innerH * 0.28, 7),
      new THREE.MeshStandardMaterial({ color: 0x246238, roughness: 0.8 })
    );
    miniTree.position.set(-innerW * 0.26, -innerH * 0.26, -roomD * 0.62);
    const miniStar = new THREE.Mesh(
      new THREE.SphereGeometry(0.025, 6, 6),
      new THREE.MeshStandardMaterial({ color: 0xffe488, emissive: 0xffcc44, emissiveIntensity: 2.0 })
    );
    miniStar.position.set(-innerW * 0.26, -innerH * 0.1, -roomD * 0.62);
    g.add(miniTree, miniStar);
  }
  const glassMat = new THREE.MeshStandardMaterial({
    color: variant === 'menagerie' ? 0xbef0f8 : 0xfff4d8,
    emissive: variant === 'menagerie' ? 0x388894 : 0xffb852,
    emissiveIntensity: 0.16,
    transparent: true,
    opacity: 0.28,
    roughness: 0.08,
    metalness: 0.18,
    depthWrite: false
  });
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(innerW, innerH), glassMat);
  glass.position.z = 0.022;
  g.add(glass);
  [-1, 1].forEach((s) => {
    const jamb = new THREE.Mesh(createRoundedBoxGeo(frameT, h + 0.02, revealD, 0.015, 1), fMat);
    jamb.position.set(s * (w / 2 - frameT * 0.35), 0, revealD * 0.35);
    g.add(jamb);
  });
  const headTrim = new THREE.Mesh(createRoundedBoxGeo(w + 0.08, frameT * 1.15, revealD + 0.04, 0.018, 1), fMat);
  headTrim.position.set(0, h / 2 + 0.01, revealD * 0.42);
  g.add(headTrim);
  if (arched) {
    const archCrown = new THREE.Mesh(new THREE.TorusGeometry(w * 0.44, frameT * 0.52, 8, 16, Math.PI), fMat);
    archCrown.position.set(0, h * 0.42, revealD * 0.45);
    const keystone = new THREE.Mesh(createRoundedBoxGeo(0.11, 0.14, revealD + 0.06, 0.015, 1), sMat);
    keystone.position.set(0, h * 0.42 + w * 0.44, revealD * 0.5);
    g.add(archCrown, keystone);
  }
  const sill = new THREE.Mesh(createRoundedBoxGeo(w + 0.14, 0.075, revealD + 0.09, 0.018, 1), sMat);
  sill.position.set(0, -h / 2 - 0.02, revealD * 0.55);
  g.add(sill);
  addSnowCap(g, { x: 0, y: -h / 2 + 0.025, z: revealD * 0.62, w: w + 0.1, h: 0.042, d: revealD + 0.05 });
  const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.024, innerH, 0.03), fMat);
  vBar.position.z = 0.04;
  const hBar1 = new THREE.Mesh(new THREE.BoxGeometry(innerW, 0.024, 0.03), fMat);
  hBar1.position.set(0, h * 0.14, 0.04);
  const hBar2 = new THREE.Mesh(new THREE.BoxGeometry(innerW, 0.024, 0.03), fMat);
  hBar2.position.set(0, -h * 0.16, 0.04);
  g.add(vBar, hBar1, hBar2);
  if (flowerBox) {
    const box = new THREE.Mesh(createRoundedBoxGeo(w + 0.04, 0.13, 0.18, 0.02, 1), woodProp);
    box.position.set(0, -h / 2 - 0.1, revealD + 0.04);
    const flowers = createRealFlowerCluster({ petalColor: 0xf4a8bc, leafColor: 0x3b6e3c, blossoms: 3, spread: w * 0.34, scale: 0.72 });
    flowers.position.set(0, -h / 2 - 0.02, revealD + 0.06);
    g.add(box, flowers);
  }
  if (awningMat) {
    const awn = new THREE.Mesh(createRoundedBoxGeo(w + 0.1, 0.06, 0.34, 0.015, 1), awningMat);
    awn.rotation.x = 0.42;
    awn.position.set(0, h / 2 - 0.04, revealD + 0.1);
    const awnSnow = new THREE.Mesh(createRoundedBoxGeo(w + 0.06, 0.04, 0.28, 0.015, 1), getSnowDustingMat());
    awnSnow.rotation.x = 0.42;
    awnSnow.position.set(0, h / 2 + 0.0, revealD + 0.11);
    g.add(awn, awnSnow);
  }
  parent.add(g);
  return g;
}
function addRecessedDoor(parent, {
  x = 0,
  y = 0,
  z = 0,
  w = 0.74,
  h = 1.38,
  doorMat,
  frameMat,
  glassTop = true
}) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  const brass = new THREE.MeshStandardMaterial({ color: 0xf0c858, roughness: 0.24, metalness: 0.86 });
  const frameT = 0.08;
  const revealD = 0.14;
  const step = new THREE.Mesh(createRoundedBoxGeo(w + 0.24, 0.1, 0.28, 0.02, 1), frameMat);
  step.position.set(0, 0.05, 0.08);
  g.add(step);
  const leaf = new THREE.Mesh(createRoundedBoxGeo(w - frameT, h - 0.08, 0.06, 0.015, 1), doorMat);
  leaf.position.set(0, h / 2 + 0.02, 0.01);
  g.add(leaf);
  if (glassTop) {
    const glTex = createInteriorGlassTexture('warm');
    const gl = new THREE.Mesh(
      new THREE.PlaneGeometry(w * 0.56, h * 0.36),
      new THREE.MeshStandardMaterial({ map: glTex, emissive: 0xffc86a, emissiveMap: glTex, emissiveIntensity: 0.85, roughness: 0.2 })
    );
    gl.position.set(0, h * 0.66, 0.048);
    g.add(gl);
  }
  [-1, 1].forEach((s) => {
    const col = new THREE.Mesh(createRoundedBoxGeo(frameT, h + 0.04, revealD, 0.018, 1), frameMat);
    col.position.set(s * (w / 2 - frameT * 0.25), h / 2 + 0.02, revealD * 0.38);
    g.add(col);
  });
  const lintel = new THREE.Mesh(createRoundedBoxGeo(w + 0.14, 0.11, revealD + 0.05, 0.02, 1), frameMat);
  lintel.position.set(0, h + 0.05, revealD * 0.45);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), brass);
  knob.position.set(w * 0.28, h * 0.46, 0.07);
  g.add(lintel, knob);
  parent.add(g);
  return g;
}
function addFoundationPlinth(parent, w, d, plinthH = 0.26, mat = null) {
  const stoneMat = mat || new THREE.MeshStandardMaterial({
    map: createAOBrickTexture('#7a7268', '#4a443e', 3, 6),
    roughness: 0.88
  });
  const totalH = plinthH + 0.28;
  const plinth = new THREE.Mesh(createRoundedBoxGeo(w + 0.14, totalH, d + 0.14, 0.035, 2), stoneMat);
  plinth.position.y = plinthH - totalH / 2;
  plinth.receiveShadow = true;
  parent.add(plinth);
  return plinth;
}
/**
 * Creates a TRUE 2-bone smooth-weighted THREE.SkinnedMesh limb!
 * Upper bone (hip/shoulder) -> Lower bone (knee/elbow) with continuous Gaussian vertex skinning
 * across the bend zone so limbs bend organically with ZERO exposed spheres or cracks!
 */
function createSkinnedLimb({
  upperLen = 0.24,
  lowerLen = 0.22,
  rTop = 0.088,
  rMid = 0.068,
  rBot = 0.056,
  material,
  pawMat = null,
  radialSegs = 12,
  heightSegs = 14
}) {
  const totalLen = upperLen + lowerLen;
  const geo = new THREE.CylinderGeometry(rTop, rBot, totalLen, radialSegs, heightSegs, false);
  geo.translate(0, -totalLen / 2, 0);
  const pos = geo.attributes.position;
  const skinIndices = [];
  const skinWeights = [];
  const kneeY = -upperLen;
  const blendZone = totalLen * 0.24;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = THREE.MathUtils.clamp(-y / totalLen, 0, 1);
    const targetR = t < 0.5
      ? THREE.MathUtils.lerp(rTop, rMid, t * 2)
      : THREE.MathUtils.lerp(rMid, rBot, (t - 0.5) * 2);
    const curR = Math.hypot(x, z);
    if (curR > 1e-4) {
      const scale = targetR / curR;
      pos.setX(i, x * scale);
      pos.setZ(i, z * scale);
    }
    const d = (kneeY - y) / blendZone; // < 0 above knee, > 0 below knee
    const wLower = THREE.MathUtils.smoothstep(d, -1, 1);
    const wUpper = 1 - wLower;
    skinIndices.push(0, 1, 0, 0);
    skinWeights.push(wUpper, wLower, 0, 0);
  }
  geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndices, 4));
  geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeights, 4));
  geo.computeVertexNormals();
  const upperBone = new THREE.Bone();
  upperBone.position.set(0, 0, 0);
  const lowerBone = new THREE.Bone();
  lowerBone.position.set(0, -upperLen, 0);
  upperBone.add(lowerBone);
  const skeleton = new THREE.Skeleton([upperBone, lowerBone]);
  const skinnedMesh = new THREE.SkinnedMesh(geo, material);
  skinnedMesh.castShadow = true;
  skinnedMesh.add(upperBone);
  skinnedMesh.bind(skeleton);
  if (pawMat) {
    const paw = new THREE.Mesh(new THREE.SphereGeometry(rBot * 1.18, 12, 10), pawMat);
    paw.scale.set(1.06, 0.72, 1.48);
    paw.position.set(0, -lowerLen + rBot * 0.2, rBot * 0.45);
    paw.castShadow = true;
    lowerBone.add(paw);
  }
  return {
    mesh: skinnedMesh,
    hipPivot: upperBone,
    kneePivot: lowerBone,
    shoulderPivot: upperBone,
    elbowPivot: lowerBone
  };
}
/**
 * Generates a smooth, organically sculpted seamless torso/body mesh via LatheGeometry + subtle oval shaping!
 * Eliminates stacking disconnected spheres for waist, belly, chest, and neck!
 */
function createOrganicLatheBody(profilePoints, {
  segments = 20,
  scaleX = 1.0,
  scaleZ = 1.0
} = {}) {
  const pts = profilePoints.map(([r, y]) => new THREE.Vector2(Math.max(0.001, r), y));
  const geo = new THREE.LatheGeometry(pts, segments);
  if (scaleX !== 1.0 || scaleZ !== 1.0) {
    geo.scale(scaleX, 1.0, scaleZ);
  }
  geo.computeVertexNormals();
  return geo;
}
/**
 * Variable-Radius Tapered Curve Tube Geometry (for lush organic tails, scarves, vines & ribbons!)
 */
function createTaperedCurveGeo(points, radiusFn, tubularSegs = 20, radialSegs = 10) {
  const curve = new THREE.CatmullRomCurve3(points);
  const frames = curve.computeFrenetFrames(tubularSegs, false);
  const verts = [];
  const indices = [];
  for (let i = 0; i <= tubularSegs; i++) {
    const t = i / tubularSegs;
    const pt = curve.getPointAt(t);
    const N = frames.normals[i];
    const B = frames.binormals[i];
    const r = Math.max(0.002, radiusFn(t));
    for (let j = 0; j <= radialSegs; j++) {
      const ang = (j / radialSegs) * Math.PI * 2;
      const sin = Math.sin(ang);
      const cos = -Math.cos(ang);
      const vx = pt.x + r * (cos * N.x + sin * B.x);
      const vy = pt.y + r * (cos * N.y + sin * B.y);
      const vz = pt.z + r * (cos * N.z + sin * B.z);
      verts.push(vx, vy, vz);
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
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
let _petalGeo = null;
function getCuppedPetalGeo() {
  if (_petalGeo) return _petalGeo;
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(0.055, 0.03, 0.068, 0.11, 0, 0.145);
  s.bezierCurveTo(-0.068, 0.11, -0.055, 0.03, 0, 0);
  const geo = new THREE.ShapeGeometry(s, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, -(x * x) * 2.2 + Math.sin((y / 0.145) * Math.PI) * 0.022);
  }
  geo.computeVertexNormals();
  _petalGeo = geo;
  return geo;
}
let _leafGeo = null;
function getSculptedLeafGeo() {
  if (_leafGeo) return _leafGeo;
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.bezierCurveTo(0.065, 0.05, 0.075, 0.15, 0, 0.24);
  s.bezierCurveTo(-0.075, 0.15, -0.065, 0.05, 0, 0);
  const geo = new THREE.ShapeGeometry(s, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    pos.setZ(i, Math.abs(x) * 0.28 - (y * y) * 0.45);
  }
  geo.computeVertexNormals();
  _leafGeo = geo;
  return geo;
}
/**
 * Builds a real petal-by-petal 3D blossom (5–6 individually cupped petals + golden stamen center)
 * surrounded by real angled botanical leaves — ZERO sphere blobs!
 */
function createRealFlowerCluster({
  petalColor = 0xf5a8bc,
  leafColor = 0x3b6e3c,
  blossoms = 4,
  spread = 0.22,
  scale = 1.0
} = {}) {
  const g = new THREE.Group();
  const petalGeo = getCuppedPetalGeo();
  const leafGeo = getSculptedLeafGeo();
  const petalMat = new THREE.MeshStandardMaterial({
    color: petalColor,
    roughness: 0.62,
    side: THREE.DoubleSide
  });
  const leafMat = new THREE.MeshStandardMaterial({
    color: leafColor,
    roughness: 0.72,
    side: THREE.DoubleSide
  });
  const stamenMat = new THREE.MeshStandardMaterial({
    color: 0xffd24c,
    emissive: 0x9e6c10,
    emissiveIntensity: 0.35,
    roughness: 0.4
  });
  const leafCount = Math.max(5, blossoms * 2);
  for (let l = 0; l < leafCount; l++) {
    const a = (l / leafCount) * Math.PI * 2 + 0.3;
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.scale.setScalar(0.85 * scale);
    leaf.position.set(Math.cos(a) * spread * 0.35, -0.01, Math.sin(a) * spread * 0.35);
    leaf.rotation.set(0.65 + (l % 2) * 0.25, a, 0);
    g.add(leaf);
  }
  for (let b = 0; b < blossoms; b++) {
    const flower = new THREE.Group();
    const ba = (b / Math.max(1, blossoms)) * Math.PI * 2;
    const br = b === 0 ? 0 : spread * (0.45 + (b % 2) * 0.25);
    flower.position.set(Math.cos(ba) * br, 0.03 + (b % 3) * 0.035, Math.sin(ba) * br);
    flower.rotation.set((b % 2 === 0 ? 0.35 : -0.25), ba, 0);
    const petals = 5;
    for (let p = 0; p < petals; p++) {
      const pa = (p / petals) * Math.PI * 2;
      const pm = new THREE.Mesh(petalGeo, petalMat);
      pm.scale.setScalar(0.75 * scale);
      pm.rotation.set(-0.55, 0, pa);
      flower.add(pm);
    }
    const center = new THREE.Mesh(new THREE.SphereGeometry(0.026 * scale, 6, 6), stamenMat);
    center.position.y = 0.01;
    flower.add(center);
    g.add(flower);
  }
  return g;
}
/**
 * Builds a real leaf-by-leaf botanical vine / shrub / tree canopy spray (ZERO green spheres!)
 */
function createRealLeafSpray({
  leafColor = 0x457d42,
  count = 14,
  spreadX = 0.35,
  spreadY = 0.24,
  spreadZ = 0.28,
  leafScale = 1.0,
  berriesColor = null
} = {}) {
  const g = new THREE.Group();
  const leafGeo = getSculptedLeafGeo();
  const leafMat = new THREE.MeshStandardMaterial({
    color: leafColor,
    roughness: 0.72,
    side: THREE.DoubleSide
  });
  for (let i = 0; i < count; i++) {
    const t = i / Math.max(1, count);
    const phi = i * 2.39996;
    const r = Math.sqrt(t);
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.scale.setScalar(leafScale * (0.78 + (i % 3) * 0.14));
    leaf.position.set(
      Math.cos(phi) * r * spreadX,
      (Math.sin(i * 1.7) * 0.5 + 0.1) * spreadY,
      Math.sin(phi) * r * spreadZ
    );
    leaf.rotation.set(
      0.4 + Math.sin(i * 2.1) * 0.65,
      phi + Math.PI * 0.5,
      Math.cos(i * 1.3) * 0.45
    );
    g.add(leaf);
  }
  if (berriesColor) {
    const bMat = new THREE.MeshStandardMaterial({ color: berriesColor, roughness: 0.35 });
    for (let k = 0; k < Math.max(3, Math.floor(count / 3)); k++) {
      const a = k * 2.1;
      const berry = new THREE.Mesh(new THREE.SphereGeometry(0.036 * leafScale, 8, 6), bMat);
      berry.position.set(Math.cos(a) * spreadX * 0.65, (k % 3 - 1) * spreadY * 0.35, Math.sin(a) * spreadZ * 0.65);
      g.add(berry);
    }
  }
  return g;
}
let _snowDriftMat = null;
function createSculptedSnowTex() {
  const key = 'sculptedSnowTex';
  if (_texCache.has(key)) return _texCache.get(key);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f6f9ff';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 650; i++) {
    const x = (i * 53.7) % 256;
    const y = (i * 97.1) % 256;
    const r = 1.5 + (i % 5) * 1.4;
    ctx.fillStyle = i % 3 === 0 ? 'rgba(255,255,255,0.85)' : i % 3 === 1 ? 'rgba(208,224,246,0.34)' : 'rgba(235,244,255,0.55)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  _texCache.set(key, tex);
  return tex;
}
function getSnowDustingMat() {
  if (_snowDriftMat) return _snowDriftMat;
  _snowDriftMat = new THREE.MeshStandardMaterial({
    map: createSculptedSnowTex(),
    color: 0xf8fbff,
    roughness: 0.68,
    metalness: 0.03,
    emissive: 0x1a2842,
    emissiveIntensity: 0.22
  });
  return _snowDriftMat;
}
/**
 * Builds an Image-4 thick sculpted snow drift with undulating pillowy ridges,
 * soft rounded edges, and a natural drooping front snow lip (never a flat box!).
 */
function addSnowCap(parent, { x = 0, y = 0, z = 0, w = 1.0, h = 0.08, d = 0.3, thick = false } = {}) {
  const effH = thick ? Math.max(h * 1.65, 0.14) : Math.max(h * 1.28, 0.065);
  const segX = w > 1.2 ? 12 : 8;
  const segZ = d > 0.6 ? 6 : 4;
  const geo = new THREE.BoxGeometry(w, effH, d, segX, 3, segZ);
  const pos = geo.attributes.position;
  const hw = w * 0.5;
  const hh = effH * 0.5;
  const hd = d * 0.5;
  for (let i = 0; i < pos.count; i++) {
    let vx = pos.getX(i);
    let vy = pos.getY(i);
    let vz = pos.getZ(i);
    const nx = hw > 1e-4 ? vx / hw : 0; // -1..1
    const nz = hd > 1e-4 ? vz / hd : 0; // -1..1
    const edgeFade = Math.max(0, 1 - nx * nx * 0.85) * Math.max(0, 1 - nz * nz * 0.72);
    const wave =
      Math.sin(vx * 3.4 + vz * 2.1 + x * 1.7) * 0.32 +
      Math.cos(vx * 6.1 - vz * 3.8 + z * 1.3) * 0.18;
    if (vy > 0) {
      vy = vy * (0.52 + edgeFade * 0.88) + Math.max(0, wave) * effH * 0.55 * (0.35 + edgeFade * 0.65);
    } else if (nz > 0.55) {
      const lipDrop = (0.35 + Math.sin(vx * 4.5 + x) * 0.3) * effH * 0.58 * (1 - nx * nx * 0.5);
      vy -= Math.max(0, lipDrop);
      vz += effH * 0.18;
    }
    const cornerT = Math.min(1, Math.hypot(nx, nz));
    if (cornerT > 0.85) {
      const pull = 1 - (cornerT - 0.85) * 0.25;
      vx *= pull;
      vz *= pull;
    }
    pos.setXYZ(i, vx, vy, vz);
  }
  geo.computeVertexNormals();
  const cap = new THREE.Mesh(geo, getSnowDustingMat());
  cap.position.set(x, y + effH * 0.12, z);
  cap.receiveShadow = true;
  parent.add(cap);
  return cap;
}
let _houndstoothTex = null;
function createHoundstoothRibbonTexture() {
  if (_houndstoothTex) return _houndstoothTex;
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f6eedc';
  ctx.fillRect(0, 0, 256, 256);
  const cell = 32;
  ctx.fillStyle = '#9e1c24';
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const x = col * cell;
      const y = row * cell;
      if ((row + col) % 2 === 0) {
        ctx.beginPath();
        ctx.moveTo(x, y + cell * 0.5);
        ctx.lineTo(x + cell * 0.5, y);
        ctx.lineTo(x + cell, y);
        ctx.lineTo(x + cell * 0.5, y + cell * 0.5);
        ctx.lineTo(x + cell, y + cell * 0.5);
        ctx.lineTo(x + cell, y + cell);
        ctx.lineTo(x + cell * 0.5, y + cell);
        ctx.lineTo(x, y + cell * 0.5);
        ctx.closePath();
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + cell * 0.5, y);
        ctx.lineTo(x, y + cell * 0.5);
        ctx.closePath();
        ctx.fill();
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.4, 1.2);
  tex.colorSpace = THREE.SRGBColorSpace;
  _houndstoothTex = tex;
  return tex;
}
/**
 * Builds Image 2's festive Houndstooth-Bow Christmas Wreath:
 * - Fluffy pine-needle & frosted silver tinsel ring
 * - Large red-and-cream houndstooth ribbon bow with notched hanging tails at top
 * - Prominent hanging golden bell inside the wreath center
 * - Natural brown pinecone, crimson velvet berries, white snowflake, gold Merry Christmas charm,
 *   slender red bow on the left & sage-green/red bow with twin mini brass bells at the bottom!
 */
function createHoundstoothWreath({ scale = 1.0 } = {}) {
  const w = new THREE.Group();
  const pineMat = new THREE.MeshStandardMaterial({ color: 0x2a5438, roughness: 0.86 });
  const frostNeedleMat = new THREE.MeshStandardMaterial({ color: 0x7c9c86, roughness: 0.72 });
  const silverTinselMat = new THREE.MeshStandardMaterial({ color: 0xe6eef6, roughness: 0.25, metalness: 0.78 });
  const goldBellMat = new THREE.MeshStandardMaterial({ color: 0xdfb24c, roughness: 0.24, metalness: 0.88 });
  const berryMat = new THREE.MeshStandardMaterial({ color: 0x8f1422, roughness: 0.34 });
  const redSilkMat = new THREE.MeshStandardMaterial({ color: 0xc81e2c, roughness: 0.42 });
  const sageMat = new THREE.MeshStandardMaterial({ color: 0x6f8b46, roughness: 0.75 });
  const coneMat = new THREE.MeshStandardMaterial({ color: 0x5c3a22, roughness: 0.85 });
  const snowFlakeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 });
  const bowMat = new THREE.MeshStandardMaterial({
    map: createHoundstoothRibbonTexture(),
    roughness: 0.68,
    side: THREE.DoubleSide
  });
  const baseRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.068, 10, 22), pineMat);
  w.add(baseRing);
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2;
    const tuft = new THREE.Mesh(
      new THREE.ConeGeometry(0.036, 0.12, 5),
      i % 3 === 0 ? frostNeedleMat : i % 5 === 0 ? silverTinselMat : pineMat
    );
    tuft.position.set(Math.cos(a) * 0.23, Math.sin(a) * 0.23, 0.035 + (i % 2) * 0.015);
    tuft.rotation.set(0.35, 0, a - Math.PI / 2 + (i % 2 === 0 ? 0.35 : -0.35));
    w.add(tuft);
  }
  const centerBell = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 12), goldBellMat);
  centerBell.position.set(0, 0.065, 0.02);
  w.add(centerBell);
  const topBow = new THREE.Group();
  topBow.position.set(0, 0.24, 0.075);
  [-1, 1].forEach((side) => {
    const loop = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 10), bowMat);
    loop.scale.set(1.25, 0.78, 0.42);
    loop.position.set(side * 0.125, 0.02, 0);
    loop.rotation.z = side * -0.18;
    topBow.add(loop);
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.105, 0.24, 0.016), bowMat);
    tail.position.set(side * 0.135, -0.125, -0.008);
    tail.rotation.z = side * 0.48;
    topBow.add(tail);
  });
  const knot = new THREE.Mesh(createRoundedBoxGeo(0.075, 0.085, 0.055, 0.02, 1), bowMat);
  topBow.add(knot);
  w.add(topBow);
  [-1, 1].forEach((s) => {
    const gLoop = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 6), sageMat);
    gLoop.scale.set(1.2, 0.75, 0.45);
    gLoop.position.set(s * 0.055, -0.21, 0.075);
    gLoop.rotation.z = s * -0.3;
    const mBell = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.045, 8), goldBellMat);
    mBell.position.set(s * 0.025, -0.275, 0.07);
    w.add(gLoop, mBell);
  });
  const botRedKnot = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 6), redSilkMat);
  botRedKnot.position.set(0, -0.22, 0.09);
  w.add(botRedKnot);
  const pinecone = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.095, 7), coneMat);
  pinecone.rotation.set(0.3, 0, -0.45);
  pinecone.position.set(0.175, -0.115, 0.075);
  const goldCharm = new THREE.Mesh(createRoundedBoxGeo(0.12, 0.042, 0.014, 0.006, 1), goldBellMat);
  goldCharm.position.set(0.165, 0.055, 0.085);
  goldCharm.rotation.z = 0.2;
  w.add(pinecone, goldCharm);
  for (let k = 0; k < 3; k++) {
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(0.082, 0.016, 0.014), snowFlakeMat);
    spoke.rotation.z = (k / 3) * Math.PI;
    spoke.position.set(-0.185, -0.055, 0.082);
    w.add(spoke);
  }
  const leftRedBow = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.009, 6, 12), redSilkMat);
  leftRedBow.position.set(-0.19, 0.055, 0.08);
  w.add(leftRedBow);
  [
    [-0.17, 0.14], [0.21, -0.02], [0.14, 0.15], [-0.12, -0.16], [0.09, -0.19]
  ].forEach(([bx, by], i) => {
    const bead = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 7, 6),
      i % 2 === 0 ? berryMat : goldBellMat
    );
    bead.position.set(bx, by, 0.075);
    w.add(bead);
  });
  w.scale.setScalar(scale);
  return w;
}
function createBrickBumpTexture(rows = 12, cols = 6) {
  const key = `brickBump:${rows}:${cols}`;
  if (_texCache.has(key)) return _texCache.get(key);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#282828';
  ctx.fillRect(0, 0, 256, 256);
  const rh = 256 / rows;
  const cw = 256 / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      ctx.fillStyle = '#e0e0e0';
      ctx.fillRect(col * cw + off + 3, r * rh + 3, cw - 6, rh - 6);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  _texCache.set(key, tex);
  return tex;
}
  return { createRoundedBoxGeo, createAOPlasterTexture, createAOBrickTexture, createShingleRoofTexture, createStripedAwningTexture, getSoftFurBumpTexture, createPlushFurMaterial, createInteriorGlassTexture, addRecessedWindow, addRecessedDoor, addFoundationPlinth, createSkinnedLimb, createOrganicLatheBody, createTaperedCurveGeo, createRealFlowerCluster, createRealLeafSpray, getSnowDustingMat, addSnowCap, createHoundstoothRibbonTexture, createHoundstoothWreath, createBrickBumpTexture };
})();
const __mod_4 = (() => {
const { createCandyStripeTexture } = __mod_1;
const { tagEditable, tagInteractive } = __mod_3;
const {
  addSnowCap,
  createHoundstoothWreath,
  createOrganicLatheBody,
  createPlushFurMaterial,
  createRoundedBoxGeo,
  createTaperedCurveGeo
} = __mod_5;
/**
 * Adds Third-Person style 4-layer soulful glossy eyes + rosy oval blush!
 */
function addMiniSoulfulEyes(parent, { xOff = 0.042, y = 0.372, z = 0.092, eyeR = 0.022, irisColor = 0x7c4218 } = {}) {
  const lashMat = new THREE.MeshStandardMaterial({ color: 0x160e12, roughness: 0.22 });
  const irisMat = new THREE.MeshStandardMaterial({
    color: irisColor,
    roughness: 0.16,
    emissive: irisColor,
    emissiveIntensity: 0.18
  });
  const pupilMat = new THREE.MeshStandardMaterial({ color: 0x08060a, roughness: 0.06, metalness: 0.15 });
  const specMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 1.0 });
  const blushMat = new THREE.MeshStandardMaterial({
    color: 0xff94a2,
    roughness: 0.78,
    transparent: true,
    opacity: 0.55
  });
  [-1, 1].forEach((s) => {
    const eg = new THREE.Group();
    eg.position.set(s * xOff, y, z);
    eg.rotation.y = s * 0.18;
    const base = new THREE.Mesh(new THREE.SphereGeometry(eyeR, 12, 10), lashMat);
    base.scale.set(0.95, 1.08, 0.62);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.84, 12, 10), irisMat);
    iris.scale.set(0.95, 1.02, 0.58);
    iris.position.set(0, -eyeR * 0.04, eyeR * 0.16);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.56, 10, 8), pupilMat);
    pupil.scale.set(0.95, 1.02, 0.54);
    pupil.position.set(0, 0, eyeR * 0.34);
    const glBig = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.28, 7, 7), specMat);
    glBig.position.set(s * eyeR * 0.22, eyeR * 0.28, eyeR * 0.58);
    const glSmall = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.14, 6, 6), specMat);
    glSmall.position.set(-s * eyeR * 0.22, -eyeR * 0.26, eyeR * 0.58);
    const lid = new THREE.Mesh(new THREE.TorusGeometry(eyeR * 0.94, eyeR * 0.11, 6, 12, Math.PI * 0.88), lashMat);
    lid.rotation.z = Math.PI * 0.06;
    lid.position.set(0, eyeR * 0.08, eyeR * 0.22);
    eg.add(base, iris, pupil, glBig, glSmall, lid);
    parent.add(eg);
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.84, 9, 7), blushMat);
    cheek.scale.set(1.32, 0.62, 0.32);
    cheek.position.set(s * (xOff + eyeR * 0.72), y - eyeR * 1.15, z - eyeR * 0.16);
    cheek.rotation.y = s * 0.32;
    parent.add(cheek);
  });
}
/**
 * Adds Third-Person signature velvet Christmas capelet with Champagne-Gold Satin Bow & Golden Bell!
 */
function addMiniVelvetCapelet(parent, capeColor = 0x8a101c, y = 0.255) {
  const grp = new THREE.Group();
  grp.position.y = y;
  const velvetMat = createPlushFurMaterial(capeColor, { roughness: 0.78 });
  const goldSatin = new THREE.MeshStandardMaterial({ color: 0xf0cb85, roughness: 0.28, metalness: 0.42 });
  const goldMetal = new THREE.MeshStandardMaterial({ color: 0xe8b84a, roughness: 0.2, metalness: 0.88 });
  const pineMat = createPlushFurMaterial(0x235e36, { roughness: 0.86 });
  const capeGeo = createOrganicLatheBody(
    [
      [0.065, 0.032],
      [0.092, 0.015],
      [0.128, -0.028],
      [0.142, -0.068],
      [0.118, -0.074]
    ],
    { segments: 18 }
  );
  grp.add(new THREE.Mesh(capeGeo, velvetMat));
  [-1, 1].forEach((s) => {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.009, 6, 12), goldSatin);
    loop.scale.set(1.25, 0.72, 0.55);
    loop.position.set(s * 0.028, -0.008, 0.098);
    loop.rotation.z = s * 0.28;
    grp.add(loop);
  });
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), goldSatin);
  knot.position.set(0, -0.008, 0.105);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.018, 9, 7), goldMetal);
  bell.position.set(0, -0.032, 0.108);
  const sprig = new THREE.Mesh(new THREE.ConeGeometry(0.012, 0.042, 6), pineMat);
  sprig.position.set(0.018, -0.026, 0.102);
  sprig.rotation.z = -0.6;
  grp.add(knot, bell, sprig);
  parent.add(grp);
}
/**
 * Creates a Third-Person Cute Plush Sculpted miniature character for Fairy Streetlamps
 * and the Town / Cabin Carousels ('squirrel' | 'bear' | 'rabbit' | 'gingerbread' | 'santa')!
 */
function createMiniAnimalActor(species = 'squirrel') {
  const g = new THREE.Group();
  const darkNoseMat = new THREE.MeshStandardMaterial({ color: 0x1e1416, roughness: 0.24 });
  const blushPinkNose = new THREE.MeshStandardMaterial({ color: 0xff8ea2, roughness: 0.4 });
  const mouthLineMat = new THREE.MeshStandardMaterial({ color: 0x4a2c26, roughness: 0.55 });
  const whiteTrimMat = createPlushFurMaterial(0xfffaf2, { roughness: 0.88 });
  const hatRedMat = createPlushFurMaterial(0xc81e2c, { roughness: 0.76 });
  let bodyMat;
  let bellyMat;
  let irisColor = 0x7c4218;
  if (species === 'squirrel') {
    bodyMat = createPlushFurMaterial(0xc8642c, { roughness: 0.86 });
    bellyMat = createPlushFurMaterial(0xfae6cc, { roughness: 0.88 });
    irisColor = 0x8a4c1c;
  } else if (species === 'bear') {
    bodyMat = createPlushFurMaterial(0x9a623c, { roughness: 0.90 });
    bellyMat = createPlushFurMaterial(0xefd3ad, { roughness: 0.88 });
    irisColor = 0x6b3818;
  } else if (species === 'rabbit') {
    bodyMat = createPlushFurMaterial(0xfff8f4, { roughness: 0.90 });
    bellyMat = createPlushFurMaterial(0xffd2de, { roughness: 0.84 });
    irisColor = 0x7a4452;
  } else if (species === 'santa') {
    bodyMat = hatRedMat;
    bellyMat = new THREE.MeshStandardMaterial({ color: 0xffd2b8, roughness: 0.62 });
    irisColor = 0x3b5882;
  } else {
    bodyMat = new THREE.MeshStandardMaterial({ color: 0xba6e38, roughness: 0.74 });
    bellyMat = new THREE.MeshStandardMaterial({ color: 0xfffaf4, roughness: 0.32 });
    irisColor = 0x5c2e14;
  }
  const torsoGeo = createOrganicLatheBody(
    [
      [0.002, 0.05],
      [0.078, 0.06],
      [0.118, 0.115],
      [0.116, 0.185],
      [0.088, 0.245],
      [0.055, 0.285],
      [0.002, 0.295]
    ],
    { segments: 20, scaleX: 1.0, scaleZ: 0.92 }
  );
  const torsoMesh = new THREE.Mesh(torsoGeo, bodyMat);
  g.add(torsoMesh);
  if (species === 'santa') {
    const hem = new THREE.Mesh(new THREE.TorusGeometry(0.108, 0.022, 8, 18), whiteTrimMat);
    hem.rotation.x = Math.PI / 2;
    hem.position.y = 0.065;
    const belt = new THREE.Mesh(
      new THREE.TorusGeometry(0.116, 0.016, 8, 18),
      new THREE.MeshStandardMaterial({ color: 0x1b1d24, roughness: 0.35 })
    );
    belt.rotation.x = Math.PI / 2;
    belt.position.y = 0.145;
    const buckle = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.044, 0.022),
      new THREE.MeshStandardMaterial({ color: 0xffd258, metalness: 0.85, roughness: 0.22 })
    );
    buckle.position.set(0, 0.145, 0.112);
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.066, 0.022, 8, 16), whiteTrimMat);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.275;
    g.add(hem, belt, buckle, collar);
  } else if (species !== 'gingerbread') {
    const belly = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 10), bellyMat);
    belly.scale.set(0.95, 1.05, 0.48);
    belly.position.set(0, 0.155, 0.074);
    g.add(belly);
    const capeColor = species === 'squirrel' ? 0x245e3c : 0x8a101c;
    addMiniVelvetCapelet(g, capeColor, 0.262);
  } else {
    const emeraldMat = new THREE.MeshStandardMaterial({ color: 0x238c50, roughness: 0.38 });
    [0.20, 0.135].forEach((by, i) => {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.021, 9, 7), i === 0 ? hatRedMat : bellyMat);
      btn.position.set(0, by, 0.104);
      g.add(btn);
    });
    [-1, 1].forEach((s) => {
      const bowWing = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.042, 7), emeraldMat);
      bowWing.rotation.z = s * Math.PI * 0.5;
      bowWing.position.set(s * 0.024, 0.268, 0.09);
      g.add(bowWing);
    });
    const bowCenter = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), emeraldMat);
    bowCenter.position.set(0, 0.268, 0.095);
    g.add(bowCenter);
  }
  const headMat = species === 'santa' ? bellyMat : bodyMat;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.104, 18, 16), headMat);
  head.scale.set(1.06, 0.96, 0.98);
  head.position.y = 0.362;
  g.add(head);
  if (species === 'bear' || species === 'squirrel' || species === 'rabbit') {
    const faceMask = new THREE.Mesh(new THREE.SphereGeometry(0.056, 12, 10), bellyMat);
    faceMask.scale.set(1.22, 0.88, 0.72);
    faceMask.position.set(0, 0.338, 0.072);
    g.add(faceMask);
    const nose = new THREE.Mesh(
      new THREE.SphereGeometry(0.017, 10, 8),
      species === 'rabbit' ? blushPinkNose : darkNoseMat
    );
    nose.scale.set(1.25, 0.86, 0.9);
    nose.position.set(0, 0.355, 0.108);
    g.add(nose);
    [-1, 1].forEach((s) => {
      const arc = new THREE.Mesh(new THREE.TorusGeometry(0.016, 0.004, 6, 10, Math.PI * 0.88), mouthLineMat);
      arc.rotation.z = Math.PI * 1.06;
      arc.position.set(s * 0.015, 0.338, 0.103);
      g.add(arc);
    });
  } else if (species === 'santa') {
    const beardGeo = createOrganicLatheBody(
      [
        [0.002, -0.055],
        [0.048, -0.04],
        [0.088, 0.00],
        [0.098, 0.038],
        [0.002, 0.045]
      ],
      { segments: 14, scaleX: 1.08, scaleZ: 0.72 }
    );
    const beard = new THREE.Mesh(beardGeo, whiteTrimMat);
    beard.position.set(0, 0.305, 0.058);
    g.add(beard);
    [-1, 1].forEach((s) => {
      const stache = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 6), whiteTrimMat);
      stache.scale.set(1.35, 0.75, 0.7);
      stache.position.set(s * 0.024, 0.338, 0.105);
      stache.rotation.z = s * -0.25;
      g.add(stache);
    });
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.021, 10, 8), hatRedMat);
    nose.position.set(0, 0.354, 0.112);
    g.add(nose);
    const hatGroup = new THREE.Group();
    hatGroup.position.set(0, 0.435, -0.006);
    hatGroup.rotation.z = -0.16;
    const brim = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.026, 8, 16), whiteTrimMat);
    brim.rotation.x = Math.PI / 2;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.094, 0.19, 12), hatRedMat);
    cone.position.y = 0.09;
    cone.rotation.x = -0.22;
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), whiteTrimMat);
    pom.position.set(0, 0.18, -0.04);
    hatGroup.add(brim, cone, pom);
    g.add(hatGroup);
  } else {
    const smile = new THREE.Mesh(new THREE.TorusGeometry(0.030, 0.007, 6, 12, Math.PI), bellyMat);
    smile.rotation.z = Math.PI;
    smile.position.set(0, 0.342, 0.102);
    const hatGroup = new THREE.Group();
    hatGroup.position.set(0.015, 0.438, -0.005);
    hatGroup.rotation.z = -0.22;
    const brim = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.022, 8, 14), whiteTrimMat);
    brim.rotation.x = Math.PI / 2;
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.076, 0.16, 12), hatRedMat);
    cone.position.y = 0.078;
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.026, 8, 8), whiteTrimMat);
    pom.position.y = 0.16;
    hatGroup.add(brim, cone, pom);
    g.add(smile, hatGroup);
  }
  addMiniSoulfulEyes(g, { xOff: 0.044, y: 0.376, z: 0.092, eyeR: 0.022, irisColor });
  if (species === 'squirrel') {
    [-0.068, 0.068].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.074, 9), bodyMat);
      ear.position.set(ex, 0.455, 0);
      ear.rotation.z = ex > 0 ? -0.26 : 0.26;
      const inner = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.046, 7), bellyMat);
      inner.position.set(ex * 0.98, 0.450, 0.014);
      inner.rotation.z = ear.rotation.z;
      g.add(ear, inner);
    });
    const tailGeo = createTaperedCurveGeo(
      [
        new THREE.Vector3(0, 0.11, -0.07),
        new THREE.Vector3(0, 0.22, -0.18),
        new THREE.Vector3(0, 0.39, -0.16),
        new THREE.Vector3(0, 0.45, -0.07)
      ],
      (t) => 0.036 + Math.sin(t * Math.PI) * 0.062,
      16,
      10
    );
    g.add(new THREE.Mesh(tailGeo, bodyMat));
  } else if (species === 'bear') {
    [-0.076, 0.076].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 10), bodyMat);
      ear.position.set(ex, 0.445, 0);
      const inner = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), bellyMat);
      inner.position.set(ex, 0.445, 0.022);
      g.add(ear, inner);
    });
    const tail = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), bodyMat);
    tail.position.set(0, 0.11, -0.10);
    g.add(tail);
  } else if (species === 'rabbit') {
    [-0.046, 0.046].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.125, 6, 10), bodyMat);
      ear.position.set(ex, 0.51, -0.008);
      ear.rotation.z = ex > 0 ? -0.18 : 0.18;
      const inner = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.09, 5, 8), bellyMat);
      inner.position.set(ex, 0.505, 0.012);
      inner.rotation.z = ear.rotation.z;
      g.add(ear, inner);
    });
    const cottonTail = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 10), bodyMat);
    cottonTail.position.set(0, 0.11, -0.105);
    g.add(cottonTail);
  }
  const makeLimb = (x, y, len, r, isArm) => {
    const p = new THREE.Group();
    p.position.set(x, y, 0);
    const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 6, 10), bodyMat);
    m.position.y = -len * 0.5;
    p.add(m);
    if (species === 'santa') {
      const tipMat = isArm ? whiteTrimMat : new THREE.MeshStandardMaterial({ color: 0x1b1d24, roughness: 0.4 });
      const paw = new THREE.Mesh(new THREE.SphereGeometry(r * 1.15, 8, 8), tipMat);
      paw.position.y = -len;
      p.add(paw);
    }
    g.add(p);
    return p;
  };
  const armL = makeLimb(-0.108, 0.235, 0.085, 0.032, true);
  const armR = makeLimb(0.108, 0.235, 0.085, 0.032, true);
  const legL = makeLimb(-0.052, 0.082, 0.068, 0.035, false);
  const legR = makeLimb(0.052, 0.082, 0.068, 0.035, false);
  g.userData.armL = armL;
  g.userData.armR = armR;
  g.userData.legL = legL;
  g.userData.legR = legR;
  g.userData.species = species;
  return g;
}
/**
 * Builds Image 5's Open Ski-Resort Animal Chairlift:
 * - Brushed steel cable hanger clamp with "70" number badge
 * - Inverted-U curved steel hanger frame
 * - Warm caramel-orange padded 3-seat bench with stitched cushions & black side armrests
 * - Silver pull-down safety bar with twin T-footrest bars!
 */
function createAnimalChairlift(badgeNumber = '70', haloTexture = null) {
  const lift = new THREE.Group();
  const steelMat = new THREE.MeshStandardMaterial({ color: 0xc8d2dc, roughness: 0.32, metalness: 0.80 });
  const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x22262e, roughness: 0.42, metalness: 0.65 });
  const leatherMat = new THREE.MeshStandardMaterial({ color: 0xd07a34, roughness: 0.48, metalness: 0.06 });
  const seamMat = new THREE.MeshStandardMaterial({ color: 0x7a4218, roughness: 0.68 });
  const blueGripMat = new THREE.MeshStandardMaterial({ color: 0x2e64b8, roughness: 0.45 });
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xfff3c4,
    emissive: 0xffbf48,
    emissiveIntensity: 2.35,
    roughness: 0.2
  });
  const clamp = new THREE.Mesh(createRoundedBoxGeo(0.36, 0.095, 0.085, 0.018, 1), steelMat);
  clamp.position.y = -0.02;
  lift.add(clamp);
  [-0.12, 0.12].forEach((rx) => {
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.032, 12), darkSteelMat);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(rx, 0.025, 0);
    lift.add(wheel);
  });
  const beaconBulb = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), beaconMat);
  beaconBulb.position.set(0, 0.075, 0);
  lift.add(beaconBulb);
  if (haloTexture) {
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTexture,
        color: 0xffd272,
        transparent: true,
        opacity: 0.55,
        depthWrite: false
      })
    );
    halo.scale.set(0.68, 0.68, 1);
    halo.position.set(0, 0.075, 0);
    lift.add(halo);
  }
  const nc = document.createElement('canvas');
  nc.width = 128;
  nc.height = 64;
  const nctx = nc.getContext('2d');
  nctx.fillStyle = '#e4ebf2';
  nctx.fillRect(0, 0, 128, 64);
  nctx.fillStyle = '#1c3452';
  nctx.font = 'bold 42px sans-serif';
  nctx.textAlign = 'center';
  nctx.textBaseline = 'middle';
  nctx.fillText(String(badgeNumber), 64, 34);
  const numTex = new THREE.CanvasTexture(nc);
  numTex.colorSpace = THREE.SRGBColorSpace;
  const badgeMat = new THREE.MeshStandardMaterial({ map: numTex, roughness: 0.38 });
  const badgeFront = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.08), badgeMat);
  badgeFront.position.set(0, -0.02, 0.046);
  const badgeBack = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.08), badgeMat);
  badgeBack.rotation.y = Math.PI;
  badgeBack.position.set(0, -0.02, -0.046);
  lift.add(badgeFront, badgeBack);
  const hangerCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.46, -0.66, 0),
    new THREE.Vector3(-0.48, -0.14, 0),
    new THREE.Vector3(-0.34, -0.04, 0),
    new THREE.Vector3(0.34, -0.04, 0),
    new THREE.Vector3(0.48, -0.14, 0),
    new THREE.Vector3(0.46, -0.66, 0)
  ]);
  const hangerMesh = new THREE.Mesh(new THREE.TubeGeometry(hangerCurve, 24, 0.024, 8, false), steelMat);
  lift.add(hangerMesh);
  const frameBar = new THREE.Mesh(createRoundedBoxGeo(0.92, 0.045, 0.34, 0.012, 1), steelMat);
  frameBar.position.set(0, -0.70, 0);
  lift.add(frameBar);
  const seat = new THREE.Mesh(createRoundedBoxGeo(0.88, 0.095, 0.32, 0.032, 2), leatherMat);
  seat.position.set(0, -0.635, 0.02);
  seat.castShadow = true;
  const back = new THREE.Mesh(createRoundedBoxGeo(0.88, 0.28, 0.085, 0.028, 2), leatherMat);
  back.position.set(0, -0.49, -0.12);
  back.rotation.x = -0.14;
  back.castShadow = true;
  lift.add(seat, back);
  [-0.15, 0.15].forEach((sx) => {
    const seam = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.26, 0.095), seamMat);
    seam.position.set(sx, -0.49, -0.12);
    seam.rotation.x = -0.14;
    lift.add(seam);
  });
  [-0.45, 0.45].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.018, 6, 12, Math.PI), darkSteelMat);
    arm.rotation.y = Math.PI / 2;
    arm.position.set(ax, -0.56, 0.03);
    lift.add(arm);
  });
  const safetyBar = new THREE.Group();
  safetyBar.position.set(0, -0.32, -0.10);
  const hBar = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.88, 8), steelMat);
  hBar.rotation.z = Math.PI / 2;
  hBar.position.set(0, -0.16, 0.26);
  safetyBar.add(hBar);
  [-0.44, 0.44].forEach((sx) => {
    const sideArm = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.013, 0.28, 6), steelMat);
    sideArm.rotation.x = Math.PI / 3.2;
    sideArm.position.set(sx, -0.09, 0.14);
    safetyBar.add(sideArm);
  });
  [-0.145, 0.145].forEach((sx) => {
    const shoulderCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sx, 0.01, -0.02),
      new THREE.Vector3(sx, 0.06, 0.10),
      new THREE.Vector3(sx, 0.02, 0.20),
      new THREE.Vector3(sx, -0.16, 0.26)
    ]);
    const steelArch = new THREE.Mesh(new THREE.TubeGeometry(shoulderCurve, 14, 0.016, 8, false), steelMat);
    const padCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sx, 0.055, 0.09),
      new THREE.Vector3(sx, 0.025, 0.19),
      new THREE.Vector3(sx, -0.10, 0.245)
    ]);
    const blueShoulderPad = new THREE.Mesh(new THREE.TubeGeometry(padCurve, 10, 0.026, 8, false), blueGripMat);
    safetyBar.add(steelArch, blueShoulderPad);
  });
  [-0.2, 0.2].forEach((fx) => {
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.13, 8), blueGripMat);
    grip.rotation.z = Math.PI / 2;
    grip.position.set(fx, -0.16, 0.26);
    const drop = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.34, 6), steelMat);
    drop.position.set(fx, -0.33, 0.27);
    const footT = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 6), darkSteelMat);
    footT.rotation.z = Math.PI / 2;
    footT.position.set(fx, -0.50, 0.30);
    safetyBar.add(grip, drop, footT);
  });
  lift.add(safetyBar);
  const seatAnchor = new THREE.Group();
  seatAnchor.position.set(0, -0.68, -0.01);
  lift.add(seatAnchor);
  const chairHitBox = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 1.45, 1.15),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  chairHitBox.position.set(0, -0.42, 0.04);
  lift.add(chairHitBox);
  lift.userData.seatAnchor = seatAnchor;
  lift.userData.safetyBar = safetyBar;
  return lift;
}
/**
 * Builds the 5 Image-1 Fairy-Forest Lantern Streetlamps, Image-2 Houndstooth Wreaths,
 * Overhead Cable Wires, Image-5 Animal Chairlift, and 4 Double-Click Animal Performances!
 */
function createFairyLampVillage(haloTexture) {
  const group = new THREE.Group();
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x353b37, roughness: 0.62, metalness: 0.52 });
  const copperRoofMat = new THREE.MeshStandardMaterial({ color: 0x464e48, roughness: 0.58, metalness: 0.45 });
  const mossMat = new THREE.MeshStandardMaterial({ color: 0x4d6b2e, roughness: 0.92 });
  const branchMat = new THREE.MeshStandardMaterial({ color: 0x5c3e26, roughness: 0.88 });
  const mushroomMat = new THREE.MeshStandardMaterial({ color: 0xd48e3c, roughness: 0.72 });
  const hearthGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffd27a,
    emissive: 0xff8c24,
    emissiveIntensity: 2.4,
    roughness: 0.25
  });
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xfff6e0,
    emissive: 0xffc66e,
    emissiveIntensity: 0.14,
    transparent: true,
    opacity: 0.22,
    roughness: 0.08,
    metalness: 0.12,
    depthWrite: false
  });
  const warmCandleMat = new THREE.MeshStandardMaterial({
    color: 0xfff4cc,
    emissive: 0xffcc55,
    emissiveIntensity: 2.2
  });
  const goldFrameMat = new THREE.MeshStandardMaterial({ color: 0xdca840, roughness: 0.35, metalness: 0.72 });
  const candyTex = createCandyStripeTexture('#d92c38', '#fffaf2');
  const candyMat = new THREE.MeshStandardMaterial({ map: candyTex, roughness: 0.28 });
  const lampSpecs = [
    { pos: [-2.5, 4.4], species: 'squirrel', name: '🐿️ 小松鼠树屋路灯', role: 'wreath' },
    { pos: [3.1, 4.6], species: 'bear', name: '🐻 小熊树屋路灯', role: 'tightrope' },
    { pos: [-8.4, 4.4], species: 'rabbit', name: '🐰 小兔子树屋路灯（70号缆车站）', role: 'chairlift' },
    { pos: [8.5, 5.1], species: 'gingerbread', name: '🍪 姜饼人树屋路灯', role: 'zipline' },
    { pos: [1.6, 9.2], species: 'rabbit', name: '🐰 糯米兔树屋路灯（71号前广场缆车站）', role: 'chairlift2' }
  ];
  const lamps = [];
  const hearthFlames = [];
  lampSpecs.forEach((spec, idx) => {
    const [lx, lz] = spec.pos;
    const lamp = new THREE.Group();
    lamp.position.set(lx, 0, lz);
    tagEditable(lamp, spec.name);
    const basePlinth = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.21, 0.36, 10), ironMat);
    basePlinth.position.y = 0.18;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.105, 2.25, 12), ironMat);
    post.position.y = 1.15;
    post.castShadow = true;
    lamp.add(basePlinth, post);
    [0.85, 1.48, 2.16].forEach((my, mIdx) => {
      const shroom = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.04, 0.032, 9), mushroomMat);
      shroom.scale.set(1.2, 1, 0.85);
      const ang = mIdx * 2.1 + idx;
      shroom.position.set(Math.cos(ang) * 0.11, my, Math.sin(ang) * 0.11);
      lamp.add(shroom);
    });
    const chamberY = 2.26;
    const chamberH = 0.96;
    const chamberW = 0.78;
    const chamber = new THREE.Group();
    chamber.position.y = chamberY;
    const floorPlate = new THREE.Mesh(createRoundedBoxGeo(chamberW + 0.08, 0.08, chamberW + 0.08, 0.02, 1), ironMat);
    floorPlate.position.y = 0;
    const mossFloor = new THREE.Mesh(createRoundedBoxGeo(chamberW - 0.06, 0.065, chamberW - 0.06, 0.02, 1), mossMat);
    mossFloor.position.y = 0.055;
    chamber.add(floorPlate, mossFloor);
    const halfW = chamberW * 0.48;
    [
      [-halfW, -halfW],
      [halfW, -halfW],
      [-halfW, halfW],
      [halfW, halfW]
    ].forEach(([cx, cz]) => {
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, chamberH, 8), ironMat);
      bar.position.set(cx, chamberH * 0.5, cz);
      chamber.add(bar);
    });
    const glassBox = new THREE.Mesh(new THREE.BoxGeometry(chamberW - 0.02, chamberH - 0.04, chamberW - 0.02), glassMat);
    glassBox.position.y = chamberH * 0.5;
    chamber.add(glassBox);
    const archCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-halfW + 0.04, 0.05, halfW + 0.02),
      new THREE.Vector3(-halfW + 0.08, chamberH * 0.62, halfW + 0.03),
      new THREE.Vector3(0, chamberH * 0.96, halfW + 0.035),
      new THREE.Vector3(halfW - 0.08, chamberH * 0.62, halfW + 0.03),
      new THREE.Vector3(halfW - 0.04, 0.05, halfW + 0.02)
    ]);
    const archBranch = new THREE.Mesh(new THREE.TubeGeometry(archCurve, 18, 0.032, 7, false), branchMat);
    chamber.add(archBranch);
    const trunkHearth = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.19, 0.72, 9), branchMat);
    trunkHearth.position.set(0, 0.38, -0.20);
    const hearthFire = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.16, 8), hearthGlowMat);
    hearthFire.position.set(0, 0.16, -0.10);
    hearthFlames.push({ mesh: hearthFire, phase: idx * 1.4 });
    chamber.add(trunkHearth, hearthFire);
    const miniShelf = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.07, 0.024, 10), mushroomMat);
    miniShelf.position.set(0.24, 0.42, 0.06);
    const miniCandle = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.07, 6), warmCandleMat);
    miniCandle.position.set(0.24, 0.47, 0.06);
    const painting = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.14, 0.02), goldFrameMat);
    painting.position.set(0.26, 0.62, 0.04);
    painting.rotation.y = -0.35;
    chamber.add(miniShelf, miniCandle, painting);
    const oakMat = new THREE.MeshStandardMaterial({ color: 0x7c4c28, roughness: 0.78 });
    const quiltMat = new THREE.MeshStandardMaterial({ color: 0xb82936, roughness: 0.85 });
    const creamClothMat = new THREE.MeshStandardMaterial({ color: 0xfff3de, roughness: 0.88 });
    const cocoaCupMat = new THREE.MeshStandardMaterial({ color: 0xd6323e, roughness: 0.45 });
    const floorRug = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.012, 16), quiltMat);
    floorRug.position.set(0, 0.092, 0.06);
    const rugInner = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.014, 16), creamClothMat);
    rugInner.position.set(0, 0.093, 0.06);
    chamber.add(floorRug, rugInner);
    const bedGroup = new THREE.Group();
    bedGroup.position.set(-0.22, 0.09, -0.05);
    const bedFrame = new THREE.Mesh(createRoundedBoxGeo(0.20, 0.055, 0.30, 0.012, 1), oakMat);
    bedFrame.position.y = 0.045;
    const headboard = new THREE.Mesh(createRoundedBoxGeo(0.20, 0.15, 0.032, 0.01, 1), oakMat);
    headboard.position.set(0, 0.11, -0.14);
    const mattress = new THREE.Mesh(createRoundedBoxGeo(0.175, 0.042, 0.26, 0.014, 1), creamClothMat);
    mattress.position.set(0, 0.082, 0.005);
    const duvet = new THREE.Mesh(createRoundedBoxGeo(0.18, 0.046, 0.175, 0.015, 1), quiltMat);
    duvet.position.set(0, 0.088, 0.045);
    const pillow = new THREE.Mesh(createRoundedBoxGeo(0.13, 0.038, 0.07, 0.016, 1), creamClothMat);
    pillow.position.set(0, 0.112, -0.085);
    bedGroup.add(bedFrame, headboard, mattress, duvet, pillow);
    chamber.add(bedGroup);
    const nightstand = new THREE.Mesh(createRoundedBoxGeo(0.13, 0.11, 0.12, 0.012, 1), oakMat);
    nightstand.position.set(-0.23, 0.145, 0.19);
    const book1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.08, 0.022, 0.065),
      new THREE.MeshStandardMaterial({ color: 0x2b6b4e, roughness: 0.7 })
    );
    book1.position.set(-0.23, 0.212, 0.19);
    const book2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.072, 0.02, 0.058),
      new THREE.MeshStandardMaterial({ color: 0xd49635, roughness: 0.7 })
    );
    book2.position.set(-0.23, 0.232, 0.19);
    book2.rotation.y = 0.28;
    chamber.add(nightstand, book1, book2);
    const teaTableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.022, 14), oakMat);
    teaTableTop.position.set(0.21, 0.21, 0.17);
    const teaTableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.035, 0.12, 8), oakMat);
    teaTableLeg.position.set(0.21, 0.145, 0.17);
    const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.018, 0.034, 8), cocoaCupMat);
    mug.position.set(0.19, 0.238, 0.18);
    const cocoaFoam = new THREE.Mesh(new THREE.SphereGeometry(0.017, 6, 6), creamClothMat);
    cocoaFoam.position.set(0.19, 0.254, 0.18);
    const cookiePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.028, 0.008, 10), goldFrameMat);
    cookiePlate.position.set(0.245, 0.225, 0.155);
    chamber.add(teaTableTop, teaTableLeg, mug, cocoaFoam, cookiePlate);
    const stoolSeat = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.022, 12), oakMat);
    stoolSeat.position.set(0.16, 0.17, -0.11);
    const stoolLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.038, 0.08, 8), oakMat);
    stoolLeg.position.set(0.16, 0.125, -0.11);
    chamber.add(stoolSeat, stoolLeg);
    for (let fl = 0; fl < 8; fl++) {
      const ang = (fl / 8) * Math.PI * 2;
      const microBulb = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 6), warmCandleMat);
      microBulb.position.set(Math.cos(ang) * 0.29, chamberH - 0.10 - Math.abs(Math.sin(ang * 2)) * 0.04, Math.sin(ang) * 0.29);
      chamber.add(microBulb);
    }
    const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.56, 0.34, 4), copperRoofMat);
    hood.rotation.y = Math.PI / 4;
    hood.position.y = chamberH + 0.17;
    const cupola = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.28, 10), ironMat);
    cupola.position.y = chamberH + 0.44;
    const topRing = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.022, 8, 16), ironMat);
    topRing.position.y = chamberH + 0.66;
    chamber.add(hood, cupola, topRing);
    addSnowCap(chamber, { x: 0, y: chamberH + 0.28, z: 0, w: 0.62, h: 0.09, d: 0.62 });
    const leafTrim = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), mossMat);
    leafTrim.scale.set(1.4, 0.45, 0.8);
    leafTrim.position.set(-0.14, chamberH + 0.06, 0.36);
    chamber.add(leafTrim);
    lamp.add(chamber);
    const wreath = createHoundstoothWreath({ scale: 1.05 });
    wreath.position.set(0, 1.88, 0.16);
    lamp.add(wreath);
    if (idx < 3) {
      const pt = new THREE.PointLight(0xffcb74, 2.35, 10.5, 1.55);
      pt.position.y = chamberY + 0.48;
      lamp.add(pt);
    }
    if (haloTexture) {
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTexture,
          color: 0xffd578,
          transparent: true,
          opacity: 0.62,
          depthWrite: false
        })
      );
      halo.scale.set(2.15, 2.15, 1);
      halo.position.y = chamberY + 0.48;
      lamp.add(halo);
    }
    const lampHitCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.95, 4.1, 10),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    lampHitCyl.position.y = 2.0;
    lamp.add(lampHitCyl);
    const resident = createMiniAnimalActor(spec.species);
    resident.scale.setScalar(1.12);
    const homeWorldPos = new THREE.Vector3(lx, chamberY + 0.09, lz + 0.10);
    resident.position.copy(homeWorldPos);
    if (spec.role !== 'chairlift' && spec.role !== 'chairlift2') {
      const greetSparkles = new THREE.Group();
      greetSparkles.position.set(0, 0.62, 0);
      greetSparkles.visible = false;
      for (let s = 0; s < 3; s++) {
        const a = (s / 3) * Math.PI * 2;
        const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.038, 0), warmCandleMat);
        st.position.set(Math.cos(a) * 0.16, (s % 2) * 0.04, Math.sin(a) * 0.16);
        greetSparkles.add(st);
      }
      resident.add(greetSparkles);
      resident.userData.greetSparkles = greetSparkles;
    }
    tagInteractive(resident, {
      type: 'fairyLamp',
      lampIndex: idx,
      label: `${spec.name}（双击唤醒这盏路灯的小动物！长按任意路灯可让所有小动物同时开派对～）`
    });
    group.add(resident);
    let balancePole = null;
    if (spec.role === 'tightrope') {
      balancePole = new THREE.Group();
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.96, 8), candyMat);
      bar.rotation.z = Math.PI / 2;
      [-0.48, 0.48].forEach((bx) => {
        const tip = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), warmCandleMat);
        tip.position.x = bx;
        balancePole.add(tip);
      });
      balancePole.add(bar);
      balancePole.position.set(0, 0.25, 0.12);
      balancePole.visible = false;
      resident.add(balancePole);
    }
    let candyHook = null;
    if (spec.role === 'zipline') {
      candyHook = new THREE.Group();
      const caneShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.54, 10), candyMat);
      caneShaft.position.y = 0.27;
      const caneCurve = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.028, 8, 16, Math.PI), candyMat);
      caneCurve.position.set(0.105, 0.54, 0);
      const sparkOrb = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), warmCandleMat);
      sparkOrb.position.set(0.105, 0.64, 0);
      candyHook.add(caneShaft, caneCurve, sparkOrb);
      candyHook.position.set(0, 0.28, 0.06);
      candyHook.visible = false;
      resident.add(candyHook);
    }
    tagInteractive(lamp, {
      type: 'fairyLamp',
      lampIndex: idx,
      label: `${spec.name}（双击唤醒这盏路灯的小动物！长按任意路灯可让所有小动物同时开派对～）`
    });
    group.add(lamp);
    lamps.push({
      lamp,
      spec,
      idx,
      homeWorldPos,
      wreathWorldPos: new THREE.Vector3(lx, 1.88, lz + 0.34),
      wireTopWorldPos: new THREE.Vector3(lx, chamberY + chamberH + 0.08, lz),
      resident,
      balancePole,
      candyHook,
      anim: {
        active: false,
        elapsed: 0,
        duration: 20.0,
        startU: spec.role === 'chairlift' ? 0.28 : 0.32
      }
    });
  });
  const wireMat = new THREE.MeshStandardMaterial({ color: 0x26282e, roughness: 0.55, metalness: 0.4 });
  const festoonBulbMat = new THREE.MeshStandardMaterial({
    color: 0xffefc2,
    emissive: 0xffc65c,
    emissiveIntensity: 2.1,
    roughness: 0.2
  });
  function buildWire(idxA, idxB, sag = 0.65, addBulbs = false, interactType = 'fairyLamp') {
    const pA = lamps[idxA].wireTopWorldPos.clone();
    const pB = lamps[idxB].wireTopWorldPos.clone();
    const mid = pA.clone().lerp(pB, 0.5);
    mid.y -= sag;
    const curve = new THREE.QuadraticBezierCurve3(pA, mid, pB);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.024, 6, false), wireMat);
    const wireHitTube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 14, 0.28, 6, false),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    const wireMeta = {
      type: interactType,
      lampIndex: idxA,
      label:
        interactType === 'animalChairlift'
          ? '🚡 小动物专属高空缆车索道（点击或双击，看小兔子坐吊椅缆车到小镇雪地玩耍！）'
          : '⚡ 小动物高空钢丝与滑轨索道（双击任意路灯或点击缆车，开启小动物高空派对！）'
    };
    tagInteractive(tube, wireMeta);
    tagInteractive(wireHitTube, wireMeta);
    group.add(tube, wireHitTube);
    if (addBulbs) {
      for (let k = 1; k <= 6; k++) {
        const pt = curve.getPoint(k / 7);
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.068, 8, 8), festoonBulbMat);
        bulb.position.set(pt.x, pt.y - 0.075, pt.z);
        group.add(bulb);
      }
    }
    return curve;
  }
  const chairliftWire = buildWire(2, 0, 0.52, false, 'animalChairlift'); // Lamp 2 (Rabbit #70) -> Lamp 0 (Town Center!)
  const tightropeWire = buildWire(1, 0, 0.48, false, 'fairyLamp');       // Lamp 1 (Bear) -> Lamp 0 (Tightrope!)
  const ziplineWire = buildWire(3, 1, 0.62, false, 'fairyLamp');         // Lamp 3 (Gingerbread) -> Lamp 1 (Candy Cane Zipline!)
  const frontChairliftWire = buildWire(4, 0, 0.66, true, 'animalChairlift'); // Lamp 4 (Bunny #71) -> Lamp 0 (Front Promenade!)
  function computeViewerFacingYaw(tan) {
    let yaw = Math.atan2(tan.x, tan.z) - Math.PI / 2;
    if (Math.cos(yaw) < 0) yaw += Math.PI;
    return yaw;
  }
  const chairlift = createAnimalChairlift('70', haloTexture);
  chairlift.scale.setScalar(1.18);
  const _chairPt = chairliftWire.getPoint(0.28);
  const _chairTan = chairliftWire.getTangent(0.28);
  chairlift.position.copy(_chairPt);
  chairlift.rotation.y = computeViewerFacingYaw(_chairTan);
  tagInteractive(chairlift, {
    type: 'animalChairlift',
    lampIndex: 2,
    label: '🚡 70号动物缆车（点击/双击看小兔子坐上缆车并压肩出发到小镇玩；长按路灯全部同时开演！）'
  });
  group.add(chairlift);
  const frontChairlift = createAnimalChairlift('71', haloTexture);
  frontChairlift.scale.setScalar(1.18);
  const _frontPt = frontChairliftWire.getPoint(0.32);
  const _frontTan = frontChairliftWire.getTangent(0.32);
  frontChairlift.position.copy(_frontPt);
  frontChairlift.rotation.y = computeViewerFacingYaw(_frontTan);
  tagInteractive(frontChairlift, {
    type: 'animalChairlift',
    lampIndex: 4,
    label: '🚡 71号动物缆车（点击/双击看糯米兔坐上缆车并压肩出发到小镇玩；长按路灯全部同时开演！）'
  });
  group.add(frontChairlift);
  let liveIdleU70 = 0.28;
  let liveIdleU71 = 0.32;
  const SINGLE_LAMP_TOASTS = {
    wreath: '🐿️ 双击触发成功！小松鼠从树屋路灯一跃跳上千鸟格花环向你招手打招呼啦～（提示：长按任意路灯可让全部小动物一起出来玩！）',
    tightrope: '🐻 双击触发成功！小熊拿起平衡杆踏上高空电线模仿走钢丝啦～（提示：长按任意路灯可让全部小动物一起出来玩！）',
    chairlift: '🚡 双击触发成功！70号吊椅缆车靠站接上小兔子，坐稳压肩出发前往小镇广场玩耍啦～（长按任意路灯可全员同演！）',
    zipline: '🍪 双击触发成功！姜饼人挂上巨型拐杖糖沿电线滑轨去邻居家串门做客啦～（提示：长按任意路灯可让全部小动物一起出来玩！）',
    chairlift2: '🚡 双击触发成功！71号吊椅缆车靠站接上糯米兔，坐稳压肩飞过彩灯索道去小镇玩耍啦～（长按任意路灯可全员同演！）'
  };
  const showState = {
    get active() {
      return lamps.some((item) => item.anim.active);
    }
  };
  function startLampItem(item) {
    if (!item) return;
    if (item.anim.active && item.anim.elapsed < 0.8) return;
    const isLift1 = item.spec.role === 'chairlift';
    const isLift2 = item.spec.role === 'chairlift2';
    item.anim.startU = item.anim.active
      ? isLift1
        ? 0.28
        : 0.32
      : isLift1
        ? liveIdleU70
        : isLift2
          ? liveIdleU71
          : 0.28;
    item.anim.active = true;
    item.anim.elapsed = 0;
  }
  function triggerSingleLamp(lampIndex = 0) {
    const item = lamps[lampIndex] || lamps[0];
    startLampItem(item);
    return SINGLE_LAMP_TOASTS[item.spec.role] || SINGLE_LAMP_TOASTS.wreath;
  }
  function triggerLampShow() {
    for (const item of lamps) {
      startLampItem(item);
    }
    return '🏮 长按触发全镇路灯大派对！小松鼠跳花环、小熊走钢丝、70/71号小兔子坐缆车压肩游小镇、姜饼人滑拐杖糖串门同时开演啦～';
  }
  const _tmpPos = new THREE.Vector3();
  const _tmpTan = new THREE.Vector3();
  const _seatWorldPos = new THREE.Vector3();
  const _plazaPlayPos = new THREE.Vector3();
  function smooth01(x) {
    const t = THREE.MathUtils.clamp(x, 0, 1);
    return t * t * (3 - 2 * t);
  }
  function animateChairliftAndRider(lift, wire, item, p, elapsed, startU, idleBaseU, playCx, playCz, phaseSeed) {
    const r = item.resident;
    const bar = lift.userData.safetyBar;
    let u = idleBaseU;
    let barAngle = 0;
    if (p < 0.06) {
      const k = smooth01(p / 0.06);
      u = THREE.MathUtils.lerp(startU, 0.08, k);
      barAngle = THREE.MathUtils.lerp(0, -1.32, k);
    } else if (p < 0.12) {
      u = 0.08;
      barAngle = -1.32;
    } else if (p < 0.38) {
      const barClose = smooth01((p - 0.12) / 0.045);
      barAngle = THREE.MathUtils.lerp(-1.32, 0, barClose);
      const rideK = smooth01((p - 0.145) / 0.235);
      u = THREE.MathUtils.lerp(0.08, 0.88, rideK);
    } else if (p < 0.72) {
      u = 0.88;
      if (p < 0.41) {
        barAngle = THREE.MathUtils.lerp(0, -1.32, smooth01((p - 0.38) / 0.03));
      } else if (p < 0.69) {
        barAngle = -1.32;
      } else {
        barAngle = THREE.MathUtils.lerp(-1.32, 0, smooth01((p - 0.69) / 0.03));
      }
    } else if (p < 0.91) {
      barAngle = 0;
      const backK = smooth01((p - 0.72) / 0.19);
      u = THREE.MathUtils.lerp(0.88, 0.08, backK);
    } else if (p < 0.97) {
      u = 0.08;
      barAngle = THREE.MathUtils.lerp(0, -1.32, smooth01((p - 0.91) / 0.025));
    } else {
      const endK = smooth01((p - 0.97) / 0.03);
      u = THREE.MathUtils.lerp(0.08, idleBaseU, endK);
      barAngle = THREE.MathUtils.lerp(-1.32, 0, endK);
    }
    wire.getPoint(u, _tmpPos);
    wire.getTangent(u, _tmpTan);
    lift.position.copy(_tmpPos);
    lift.rotation.y = computeViewerFacingYaw(_tmpTan);
    lift.rotation.z = Math.sin(elapsed * 2.8 + phaseSeed) * 0.075;
    if (bar) bar.rotation.x = barAngle;
    lift.updateMatrixWorld(true);
    lift.userData.seatAnchor.getWorldPosition(_seatWorldPos);
    if (p < 0.06) {
      r.scale.setScalar(1.38);
      r.position.copy(item.homeWorldPos);
      r.position.y += Math.abs(Math.sin(elapsed * 9)) * 0.08;
      r.rotation.set(0, Math.atan2(_seatWorldPos.x - r.position.x, _seatWorldPos.z - r.position.z), 0);
      r.userData.armL.rotation.set(0, 0, 2.3 + Math.sin(elapsed * 12) * 0.35);
      r.userData.armR.rotation.set(0, 0, -2.3 - Math.sin(elapsed * 12) * 0.35);
      r.userData.legL.rotation.x = 0;
      r.userData.legR.rotation.x = 0;
    } else if (p < 0.12) {
      r.scale.setScalar(1.38);
      const hopK = smooth01((p - 0.06) / 0.06);
      r.position.lerpVectors(item.homeWorldPos, _seatWorldPos, hopK);
      r.position.y += Math.sin(hopK * Math.PI) * 0.52;
      r.rotation.set(0, THREE.MathUtils.lerp(0, lift.rotation.y, hopK), 0);
      r.userData.armL.rotation.set(0, 0, 2.0 * (1 - hopK));
      r.userData.armR.rotation.set(0, 0, -2.0 * (1 - hopK));
      r.userData.legL.rotation.x = -Math.PI * 0.48 * hopK;
      r.userData.legR.rotation.x = -Math.PI * 0.48 * hopK;
    } else if (p < 0.38 || (p >= 0.72 && p < 0.91)) {
      r.scale.setScalar(1.38);
      r.position.copy(_seatWorldPos);
      r.rotation.set(0, lift.rotation.y, lift.rotation.z);
      r.userData.legL.rotation.x = -Math.PI * 0.48 + Math.sin(elapsed * 5.8 + phaseSeed) * 0.14;
      r.userData.legR.rotation.x = -Math.PI * 0.48 - Math.sin(elapsed * 5.8 + phaseSeed) * 0.14;
      r.userData.armL.rotation.set(-0.55, 0, 0.22);
      r.userData.armR.rotation.set(-0.35, 0, -2.1 + Math.sin(elapsed * 9.5 + phaseSeed) * 0.35);
    } else if (p < 0.44) {
      r.scale.setScalar(1.48);
      const jumpK = smooth01((p - 0.38) / 0.06);
      _plazaPlayPos.set(playCx, 0.11, playCz);
      r.position.lerpVectors(_seatWorldPos, _plazaPlayPos, jumpK);
      r.position.y += Math.sin(jumpK * Math.PI) * 0.72;
      r.rotation.set(0, lift.rotation.y + jumpK * Math.PI * 0.5, 0);
      r.userData.armL.rotation.set(0, 0, 2.5);
      r.userData.armR.rotation.set(0, 0, -2.5);
      r.userData.legL.rotation.x = Math.sin(jumpK * Math.PI) * 0.5;
      r.userData.legR.rotation.x = -Math.sin(jumpK * Math.PI) * 0.5;
    } else if (p < 0.66) {
      r.scale.setScalar(1.52);
      const playT = (p - 0.44) / 0.22;
      const theta = playT * Math.PI * 2 * 1.5 + phaseSeed;
      const px = playCx + Math.sin(theta) * 1.05;
      const pz = playCz + Math.sin(theta * 2) * 0.52;
      const vx = Math.cos(theta) * 1.05;
      const vz = Math.cos(theta * 2) * 1.04;
      const hopWave = Math.abs(Math.sin(playT * Math.PI * 10));
      r.position.set(px, 0.11 + hopWave * 0.36, pz);
      r.rotation.set(0, Math.atan2(vx, vz), Math.sin(elapsed * 9 + phaseSeed) * 0.14);
      r.userData.armL.rotation.set(0, 0, 2.35 + Math.sin(elapsed * 13) * 0.45);
      r.userData.armR.rotation.set(0, 0, -2.35 - Math.sin(elapsed * 13) * 0.45);
      r.userData.legL.rotation.x = Math.sin(elapsed * 12) * 0.58;
      r.userData.legR.rotation.x = -Math.sin(elapsed * 12) * 0.58;
    } else if (p < 0.72) {
      r.scale.setScalar(1.38);
      const boardK = smooth01((p - 0.66) / 0.06);
      const endTheta = Math.PI * 2 * 1.5 + phaseSeed;
      _plazaPlayPos.set(
        playCx + Math.sin(endTheta) * 1.05,
        0.11,
        playCz + Math.sin(endTheta * 2) * 0.52
      );
      r.position.lerpVectors(_plazaPlayPos, _seatWorldPos, boardK);
      r.position.y += Math.sin(boardK * Math.PI) * 0.78;
      r.rotation.set(0, lift.rotation.y, 0);
      r.userData.armL.rotation.set(0, 0, 2.0 * (1 - boardK));
      r.userData.armR.rotation.set(0, 0, -2.0 * (1 - boardK));
      r.userData.legL.rotation.x = -Math.PI * 0.48 * boardK;
      r.userData.legR.rotation.x = -Math.PI * 0.48 * boardK;
    } else if (p < 0.97) {
      r.scale.setScalar(1.38);
      const homeK = smooth01((p - 0.91) / 0.06);
      r.position.lerpVectors(_seatWorldPos, item.homeWorldPos, homeK);
      r.position.y += Math.sin(homeK * Math.PI) * 0.52;
      r.rotation.set(0, THREE.MathUtils.lerp(lift.rotation.y, 0, homeK), 0);
      r.userData.armL.rotation.set(0, 0, 1.8 * (1 - homeK) + 0.2);
      r.userData.armR.rotation.set(0, 0, -1.8 * (1 - homeK) - 0.2);
      r.userData.legL.rotation.x = -Math.PI * 0.48 * (1 - homeK);
      r.userData.legR.rotation.x = -Math.PI * 0.48 * (1 - homeK);
    } else {
      r.scale.setScalar(1.12);
      r.position.copy(item.homeWorldPos);
      r.rotation.set(0, 0, 0);
      r.userData.armL.rotation.set(0, 0, 0.25);
      r.userData.armR.rotation.set(0, 0, -0.25);
      r.userData.legL.rotation.x = 0;
      r.userData.legR.rotation.x = 0;
    }
  }
  function update(dt, elapsed) {
    for (const f of hearthFlames) {
      const s = 0.86 + Math.sin(elapsed * 11 + f.phase) * 0.2;
      f.mesh.scale.set(1, s, 1);
    }
    liveIdleU70 = 0.28 + Math.sin(elapsed * 0.28) * 0.06;
    liveIdleU71 = 0.32 + Math.cos(elapsed * 0.26) * 0.06;
    for (const item of lamps) {
      const r = item.resident;
      const lp = item.lamp.position;
      item.homeWorldPos.set(lp.x, 2.35, lp.z + 0.10);
      item.wreathWorldPos.set(lp.x, 1.92, lp.z + 0.42);
      const role = item.spec.role;
      if (!item.anim.active) {
        if (role === 'chairlift') {
          chairliftWire.getPoint(liveIdleU70, _tmpPos);
          chairliftWire.getTangent(liveIdleU70, _tmpTan);
          chairlift.position.copy(_tmpPos);
          chairlift.rotation.y = computeViewerFacingYaw(_tmpTan);
          chairlift.rotation.z = Math.sin(elapsed * 1.4) * 0.045;
          if (chairlift.userData.safetyBar) chairlift.userData.safetyBar.rotation.x = 0;
        } else if (role === 'chairlift2') {
          frontChairliftWire.getPoint(liveIdleU71, _tmpPos);
          frontChairliftWire.getTangent(liveIdleU71, _tmpTan);
          frontChairlift.position.copy(_tmpPos);
          frontChairlift.rotation.y = computeViewerFacingYaw(_tmpTan);
          frontChairlift.rotation.z = Math.cos(elapsed * 1.35) * 0.045;
          if (frontChairlift.userData.safetyBar) frontChairlift.userData.safetyBar.rotation.x = 0;
        }
        r.scale.setScalar(1.12);
        r.position.copy(item.homeWorldPos);
        r.position.y += Math.sin(elapsed * 2.4 + item.idx) * 0.018;
        r.rotation.set(0, Math.sin(elapsed * 0.9 + item.idx * 1.3) * 0.35, 0);
        r.userData.armL.rotation.set(0, 0, 0.2 + Math.sin(elapsed * 2.2 + item.idx) * 0.12);
        r.userData.armR.rotation.set(0, 0, -0.2 - Math.sin(elapsed * 2.2 + item.idx) * 0.12);
        r.userData.legL.rotation.x = 0;
        r.userData.legR.rotation.x = 0;
        if (r.userData.greetSparkles) r.userData.greetSparkles.visible = false;
        if (item.balancePole) item.balancePole.visible = false;
        if (item.candyHook) item.candyHook.visible = false;
        continue;
      }
      item.anim.elapsed += dt;
      const p = Math.min(1, item.anim.elapsed / item.anim.duration);
      r.scale.setScalar(1.52);
      if (r.userData.greetSparkles) {
        const isLiftRole = role === 'chairlift' || role === 'chairlift2';
        r.userData.greetSparkles.visible = !isLiftRole;
        if (!isLiftRole) r.userData.greetSparkles.rotation.y = elapsed * 4.2;
      }
      if (role === 'wreath' || role === 'wreath2') {
        const hopIn = THREE.MathUtils.clamp(p / 0.12, 0, 1);
        const hopOut = THREE.MathUtils.clamp((p - 0.88) / 0.12, 0, 1);
        const blend = hopIn * (1 - hopOut);
        r.position.lerpVectors(item.homeWorldPos, item.wreathWorldPos, blend);
        r.position.y += Math.sin(blend * Math.PI) * 0.48 + (blend > 0.8 ? Math.abs(Math.sin(elapsed * 7.5)) * 0.14 : 0);
        r.rotation.set(0, Math.sin(elapsed * 3.0) * 0.35, Math.sin(elapsed * 7.5) * 0.12);
        r.userData.armL.rotation.set(0, 0, 2.45 + Math.sin(elapsed * 12) * 0.42);
        r.userData.armR.rotation.set(0, 0, -2.45 - Math.sin(elapsed * 12) * 0.42);
        r.userData.legL.rotation.x = Math.sin(elapsed * 7.5) * 0.32;
        r.userData.legR.rotation.x = -Math.sin(elapsed * 7.5) * 0.32;
      } else if (role === 'tightrope') {
        if (item.balancePole) item.balancePole.visible = p > 0.04 && p < 0.96;
        const walkT = THREE.MathUtils.clamp((p - 0.05) / 0.90, 0, 1);
        const u = walkT < 0.5 ? walkT * 2 * 0.86 + 0.05 : (1 - (walkT - 0.5) * 2) * 0.86 + 0.05;
        tightropeWire.getPoint(u, _tmpPos);
        tightropeWire.getTangent(u, _tmpTan);
        const dirSign = walkT < 0.5 ? 1 : -1;
        r.position.copy(_tmpPos);
        r.position.y += 0.04;
        r.rotation.y = Math.atan2(_tmpTan.x * dirSign, _tmpTan.z * dirSign);
        r.rotation.z = Math.sin(elapsed * 5.8) * 0.34;
        if (item.balancePole) item.balancePole.rotation.z = -r.rotation.z * 0.85;
        r.userData.armL.rotation.set(-0.4, 0, 1.42 + Math.sin(elapsed * 5.8) * 0.28);
        r.userData.armR.rotation.set(-0.4, 0, -1.42 + Math.sin(elapsed * 5.8) * 0.28);
        r.userData.legL.rotation.x = Math.sin(elapsed * 8.5) * 0.62;
        r.userData.legR.rotation.x = -Math.sin(elapsed * 8.5) * 0.62;
      } else if (role === 'chairlift') {
        animateChairliftAndRider(
          chairlift,
          chairliftWire,
          item,
          p,
          elapsed,
          item.anim.startU,
          0.28,
          -1.85,
          5.05,
          0.0
        );
      } else if (role === 'chairlift2') {
        animateChairliftAndRider(
          frontChairlift,
          frontChairliftWire,
          item,
          p,
          elapsed,
          item.anim.startU,
          0.32,
          -0.35,
          5.55,
          1.6
        );
      } else if (role === 'zipline') {
        if (item.candyHook) item.candyHook.visible = p > 0.04 && p < 0.96;
        const zipT = THREE.MathUtils.clamp((p - 0.05) / 0.90, 0, 1);
        let u = 0.06;
        let visiting = false;
        if (zipT < 0.34) {
          const k = zipT / 0.34;
          u = 0.06 + (k * k * (3 - 2 * k)) * 0.88;
        } else if (zipT < 0.66) {
          u = 0.94;
          visiting = true;
        } else {
          const k = (zipT - 0.66) / 0.34;
          u = 0.94 - (k * k * (3 - 2 * k)) * 0.88;
        }
        ziplineWire.getPoint(u, _tmpPos);
        ziplineWire.getTangent(u, _tmpTan);
        r.position.copy(_tmpPos);
        r.position.y -= 0.82 + (visiting ? Math.sin(elapsed * 8) * -0.1 : 0);
        r.rotation.y = visiting ? 0 : Math.atan2(_tmpTan.x, _tmpTan.z);
        r.rotation.x = visiting ? 0 : 0.26;
        r.rotation.z = Math.sin(elapsed * 5.0) * 0.16;
        r.userData.armL.rotation.set(0, 0, 2.75);
        r.userData.armR.rotation.set(0, 0, visiting ? -2.25 + Math.sin(elapsed * 11) * 0.45 : -2.75);
        r.userData.legL.rotation.x = 0.38 + Math.sin(elapsed * 7.5) * 0.24;
        r.userData.legR.rotation.x = -0.28 - Math.sin(elapsed * 7.5) * 0.24;
      }
      if (p >= 1) {
        item.anim.active = false;
        if (role === 'chairlift' && chairlift.userData.safetyBar) {
          chairlift.userData.safetyBar.rotation.x = 0;
        } else if (role === 'chairlift2' && frontChairlift.userData.safetyBar) {
          frontChairlift.userData.safetyBar.rotation.x = 0;
        }
      }
    }
  }
  return {
    group,
    triggerSingleLamp,
    triggerLampShow,
    showState,
    update
  };
}
  return { createMiniAnimalActor, createFairyLampVillage };
})();
const __mod_6 = (() => {
const { createMiniAnimalActor } = __mod_4;
const { tagEditable, tagInteractive } = __mod_3;
const { getSnowDustingMat } = __mod_5;
function createCarouselCanopyTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  const stripes = 12;
  const sw = 512 / stripes;
  for (let i = 0; i < stripes; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#7d1620' : '#f2ece1';
    ctx.fillRect(i * sw, 0, sw + 1, 256);
    ctx.fillStyle = '#c89b3c';
    ctx.fillRect(i * sw, 0, 4, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createAmberReliefTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#3b240c';
  ctx.fillRect(0, 0, 512, 128);
  const panels = 12;
  const pw = 512 / panels;
  for (let i = 0; i < panels; i++) {
    const x = i * pw + 4;
    const g = ctx.createRadialGradient(x + pw * 0.42, 64, 4, x + pw * 0.42, 64, pw * 0.5);
    g.addColorStop(0, '#fff2b0');
    g.addColorStop(0.55, '#ffb830');
    g.addColorStop(1, '#a85a10');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(x, 16, pw - 8, 96, 14);
    ctx.fill();
    ctx.strokeStyle = '#6b4214';
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createCarouselMount(variantIdx) {
  const m = new THREE.Group();
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xdfb248, roughness: 0.28, metalness: 0.82 });
  const saddleMat = new THREE.MeshStandardMaterial({ color: 0x1d5c42, roughness: 0.55 });
  const crimsonMat = new THREE.MeshStandardMaterial({ color: 0x9e1b28, roughness: 0.45 });
  if (variantIdx === 5) {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.68), saddleMat);
    body.position.y = 0.16;
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.14, 0.36), crimsonMat);
    seat.position.set(0, 0.26, -0.08);
    const runnerL = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.04, 0.76), goldMat);
    runnerL.position.set(-0.2, 0.02, 0);
    const runnerR = runnerL.clone();
    runnerR.position.x = 0.2;
    m.add(body, seat, runnerL, runnerR);
    return m;
  }
  const colors = [0xfbf8f2, 0xd9a148, 0xf2f7fc, 0x26262a, 0x5c3420];
  const bodyColor = colors[variantIdx % colors.length];
  const bodyMat = new THREE.MeshStandardMaterial({ color: bodyColor, roughness: 0.52 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x160e12, roughness: 0.2 });
  const cheekMat = new THREE.MeshStandardMaterial({ color: 0xff94a2, roughness: 0.65 });
  const barrel = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.36, 10, 14), bodyMat);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.y = 0.34;
  const neck = new THREE.Mesh(new THREE.CapsuleGeometry(0.098, 0.22, 8, 12), bodyMat);
  neck.position.set(0, 0.50, 0.21);
  neck.rotation.x = 0.44;
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 12), bodyMat);
  head.scale.set(0.88, 0.92, 1.32);
  head.position.set(0, 0.62, 0.33);
  [-0.072, 0.072].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), eyeMat);
    eye.position.set(ex, 0.65, 0.40);
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), cheekMat);
    cheek.position.set(ex * 1.12, 0.60, 0.39);
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.068, 8), bodyMat);
    ear.position.set(ex * 0.72, 0.73, 0.29);
    ear.rotation.z = ex > 0 ? -0.25 : 0.25;
    m.add(eye, cheek, ear);
  });
  const saddle = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, 0.16, 14), variantIdx % 2 === 0 ? saddleMat : crimsonMat);
  saddle.rotation.x = Math.PI / 2;
  saddle.position.y = 0.36;
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.24, 9), goldMat);
  tail.position.set(0, 0.33, -0.32);
  tail.rotation.x = -0.6;
  m.add(barrel, neck, head, saddle, tail);
  [
    [-0.1, 0.16, 0.18, -0.42],
    [0.1, 0.16, 0.18, -0.25],
    [-0.1, 0.16, -0.18, 0.35],
    [0.1, 0.16, -0.18, 0.22]
  ].forEach(([lx, ly, lz, rx]) => {
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.22, 4, 8), bodyMat);
    leg.position.set(lx, ly, lz);
    leg.rotation.x = rx;
    m.add(leg);
  });
  if (variantIdx === 1) {
    const mane = new THREE.Mesh(
      new THREE.TorusGeometry(0.13, 0.055, 8, 12),
      new THREE.MeshStandardMaterial({ color: 0x8f521e, roughness: 0.85 })
    );
    mane.position.set(0, 0.56, 0.26);
    m.add(mane);
  }
  return m;
}
/**
 * Builds Image 3's Heirloom Vintage Illuminated Carousel (for both Town behind Snow Cedars & Cozy Cabin!)
 * Double-click state machine:
 *  - Stage 0: Calm glowing display
 *  - Stage 1 (1st dblclick): Merry spinning + Santa & Gingerbread (town) or Cute Animals (cabin) hop on!
 *  - Stage 2 (2nd dblclick): First-Person Seated Ride on the spinning carousel!
 *  - Stage 0 (3rd dblclick): Exit First-Person Ride!
 */
function createVintageCarousel({
  scale = 1.0,
  mode = 'town', // 'town' | 'cabin'
  haloTexture = null
} = {}) {
  const group = new THREE.Group();
  const mahoganyMat = new THREE.MeshStandardMaterial({ color: 0x4a1d14, roughness: 0.42, metalness: 0.15 });
  const antiqueGoldMat = new THREE.MeshStandardMaterial({ color: 0xcfa042, roughness: 0.26, metalness: 0.85 });
  const brassPoleMat = new THREE.MeshStandardMaterial({ color: 0xe6be5c, roughness: 0.22, metalness: 0.9 });
  const warmLedMat = new THREE.MeshStandardMaterial({
    color: 0xfff2ba,
    emissive: 0xffb838,
    emissiveIntensity: 2.3,
    roughness: 0.15
  });
  const baseBot = new THREE.Mesh(new THREE.CylinderGeometry(2.38, 2.48, 0.26, 36), mahoganyMat);
  baseBot.position.y = 0.13;
  baseBot.receiveShadow = true;
  const baseMid = new THREE.Mesh(new THREE.CylinderGeometry(2.14, 2.24, 0.22, 36), mahoganyMat);
  baseMid.position.y = 0.36;
  const goldDeck = new THREE.Mesh(new THREE.CylinderGeometry(2.04, 2.08, 0.08, 36), antiqueGoldMat);
  goldDeck.position.y = 0.51;
  const goldTrim1 = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.036, 8, 36), antiqueGoldMat);
  goldTrim1.rotation.x = Math.PI / 2;
  goldTrim1.position.y = 0.25;
  group.add(baseBot, baseMid, goldDeck, goldTrim1);
  const ledBulbs = [];
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.042, 6, 6), warmLedMat);
    bulb.position.set(Math.cos(a) * 2.34, 0.29, Math.sin(a) * 2.34);
    group.add(bulb);
    ledBulbs.push(bulb);
  }
  const turntable = new THREE.Group();
  turntable.position.y = 0.55;
  group.add(turntable);
  const centerCol = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.52, 2.15, 16), antiqueGoldMat);
  centerCol.position.y = 1.08;
  turntable.add(centerCol);
  for (let c = 0; c < 6; c++) {
    const a = (c / 6) * Math.PI * 2;
    for (let k = 0; k < 5; k++) {
      const stripBulb = new THREE.Mesh(new THREE.SphereGeometry(0.032, 6, 6), warmLedMat);
      stripBulb.position.set(Math.cos(a) * 0.5, 0.32 + k * 0.34, Math.sin(a) * 0.5);
      turntable.add(stripBulb);
    }
  }
  const canopyTex = createCarouselCanopyTexture();
  const reliefTex = createAmberReliefTexture();
  const cornice = new THREE.Mesh(
    new THREE.CylinderGeometry(2.36, 2.32, 0.52, 24, 1, true),
    new THREE.MeshStandardMaterial({
      map: reliefTex,
      emissive: 0xffa824,
      emissiveMap: reliefTex,
      emissiveIntensity: 1.35,
      roughness: 0.35,
      side: THREE.DoubleSide
    })
  );
  cornice.position.y = 2.28;
  turntable.add(cornice);
  [2.02, 2.54].forEach((ry) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.048, 8, 36), antiqueGoldMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = ry;
    turntable.add(ring);
  });
  const canopyCone = new THREE.Mesh(
    new THREE.ConeGeometry(2.42, 1.38, 24),
    new THREE.MeshStandardMaterial({ map: canopyTex, roughness: 0.44 })
  );
  canopyCone.position.y = 3.22;
  canopyCone.castShadow = true;
  turntable.add(canopyCone);
  const finialBase = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 10), antiqueGoldMat);
  finialBase.position.y = 3.92;
  const finialTip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.32, 10), antiqueGoldMat);
  finialTip.position.y = 4.16;
  turntable.add(finialBase, finialTip);
  for (let r = 0; r < 12; r++) {
    const a = (r / 12) * Math.PI * 2;
    for (let s = 0; s < 4; s++) {
      const t = s / 4;
      const rad = THREE.MathUtils.lerp(2.38, 0.32, t);
      const ly = THREE.MathUtils.lerp(2.56, 3.82, t);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.036, 6, 6), warmLedMat);
      b.position.set(Math.cos(a) * rad, ly, Math.sin(a) * rad);
      turntable.add(b);
    }
  }
  if (mode === 'town') {
    const snowRim = new THREE.Mesh(new THREE.TorusGeometry(2.38, 0.09, 8, 30), getSnowDustingMat());
    snowRim.rotation.x = Math.PI / 2;
    snowRim.scale.set(1, 1, 0.65);
    snowRim.position.y = 2.58;
    turntable.add(snowRim);
  }
  const mounts = [];
  const riders = [];
  let fpSeatMount = null;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2;
    const rad = 1.48;
    const px = Math.cos(ang) * rad;
    const pz = Math.sin(ang) * rad;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 2.08, 8), brassPoleMat);
    pole.position.set(px, 1.04, pz);
    turntable.add(pole);
    const mountHolder = new THREE.Group();
    mountHolder.position.set(px, 0.25, pz);
    mountHolder.rotation.y = -ang;
    const mount = createCarouselMount(i);
    mountHolder.add(mount);
    if (i === 0) {
      fpSeatMount = mountHolder;
    }
    if (mode === 'town') {
      if (i === 1) {
        const santa = createMiniAnimalActor('santa');
        santa.scale.setScalar(1.38);
        santa.position.set(0, 0.36, -0.02);
        if (santa.userData.legL) santa.userData.legL.rotation.set(-0.55, 0, -0.25);
        if (santa.userData.legR) santa.userData.legR.rotation.set(-0.55, 0, 0.25);
        santa.visible = false;
        mountHolder.add(santa);
        riders.push(santa);
      } else if (i === 3) {
        const ginger = createMiniAnimalActor('gingerbread');
        ginger.scale.setScalar(1.42);
        ginger.position.set(0, 0.36, -0.02);
        if (ginger.userData.legL) ginger.userData.legL.rotation.set(-0.55, 0, -0.25);
        if (ginger.userData.legR) ginger.userData.legR.rotation.set(-0.55, 0, 0.25);
        ginger.visible = false;
        mountHolder.add(ginger);
        riders.push(ginger);
      } else if (i === 4) {
        const santa2 = createMiniAnimalActor('santa');
        santa2.scale.setScalar(1.25);
        santa2.position.set(0, 0.36, -0.02);
        if (santa2.userData.legL) santa2.userData.legL.rotation.set(-0.55, 0, -0.25);
        if (santa2.userData.legR) santa2.userData.legR.rotation.set(-0.55, 0, 0.25);
        santa2.visible = false;
        mountHolder.add(santa2);
        riders.push(santa2);
      }
    } else {
      const cabinSpecies = ['squirrel', 'bear', 'rabbit', 'gingerbread'];
      if (i >= 1 && i <= 4) {
        const critter = createMiniAnimalActor(cabinSpecies[i - 1]);
        critter.scale.setScalar(1.42);
        critter.position.set(0, 0.36, -0.02);
        if (critter.userData.legL) critter.userData.legL.rotation.set(-0.55, 0, -0.25);
        if (critter.userData.legR) critter.userData.legR.rotation.set(-0.55, 0, 0.25);
        critter.visible = false;
        mountHolder.add(critter);
        riders.push(critter);
      }
    }
    turntable.add(mountHolder);
    mounts.push({ holder: mountHolder, phase: i * 1.05 });
  }
  const glowLight = new THREE.PointLight(0xffbd52, mode === 'town' ? 3.2 : 1.8, mode === 'town' ? 14 : 6.5, 1.5);
  glowLight.position.set(0, 2.0, 0);
  group.add(glowLight);
  if (haloTexture) {
    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTexture,
        color: 0xffd274,
        transparent: true,
        opacity: 0.48,
        depthWrite: false
      })
    );
    halo.scale.set(4.6, 4.6, 1);
    halo.position.set(0, 2.2, 0);
    group.add(halo);
  }
  group.scale.setScalar(scale);
  const typeTag = mode === 'town' ? 'townCarousel' : 'cabinCarousel';
  const titleLabel =
    mode === 'town'
      ? '🎠 复古鎏金旋转木马（第1次双击：圣诞老人与姜饼人来玩｜第2次双击：第一视角乘坐｜第3次双击：退出）'
      : '🎠 温暖小屋迷你旋转木马（第1次双击：小动物来玩｜第2次双击：第一视角乘坐｜第3次双击：退出）';
  tagEditable(group, mode === 'town' ? '🎠 小镇旋转木马' : '🎠 迷你旋转木马');
  tagInteractive(group, { type: typeTag, label: titleLabel });
  const state = {
    stage: 0, // 0 = idle, 1 = spinning with riders, 2 = first-person riding
    spinSpeed: 0.14
  };
  function cycleStage() {
    state.stage = (state.stage + 1) % 3;
    const showRiders = state.stage >= 1;
    riders.forEach((r) => {
      r.visible = showRiders;
    });
    return state.stage;
  }
  function exitFirstPerson() {
    if (state.stage === 2) {
      state.stage = 0;
      riders.forEach((r) => {
        r.visible = false;
      });
    }
  }
  const _localEye = new THREE.Vector3();
  const _localLook = new THREE.Vector3();
  function getFirstPersonCameraPose(outPos, outLook) {
    if (state.stage !== 2 || !fpSeatMount) return false;
    group.updateMatrixWorld(true);
    _localEye.set(0.05, 0.92, -0.05);
    _localLook.set(0.65, 0.84, 2.8);
    outPos.copy(_localEye).applyMatrix4(fpSeatMount.matrixWorld);
    outLook.copy(_localLook).applyMatrix4(fpSeatMount.matrixWorld);
    return true;
  }
  function update(dt, elapsed) {
    const targetSpeed = state.stage === 0 ? 0.14 : state.stage === 1 ? 0.92 : 0.56;
    state.spinSpeed += (targetSpeed - state.spinSpeed) * Math.min(1, dt * 3.5);
    turntable.rotation.y -= dt * state.spinSpeed;
    const bobAmp = state.stage === 0 ? 0.04 : 0.16;
    for (const m of mounts) {
      m.holder.position.y = 0.30 + Math.sin(elapsed * (state.stage === 0 ? 1.5 : 3.4) + m.phase) * bobAmp;
    }
    if (state.stage >= 1) {
      riders.forEach((r, idx) => {
        if (r.userData.armL && r.userData.armR) {
          r.userData.armL.rotation.z = 1.9 + Math.sin(elapsed * 7 + idx) * 0.35;
          r.userData.armR.rotation.z = -1.9 - Math.sin(elapsed * 7 + idx) * 0.35;
        }
      });
    }
    glowLight.intensity = (mode === 'town' ? 3.2 : 1.8) + Math.sin(elapsed * 4.5) * 0.32;
  }
  return {
    group,
    state,
    cycleStage,
    exitFirstPerson,
    getFirstPersonCameraPose,
    update
  };
}
  return { createVintageCarousel };
})();
const __mod_7 = (() => {
const { createFairyPineTree, mergeStaticMeshes, tagEditable, tagInteractive } = __mod_3;
const { addSnowCap, createRoundedBoxGeo } = __mod_5;
/**
 * Draws Image 7's crisp, iconic Flying Santa & 4-Reindeer Sleigh Silhouette on a high-res canvas!
 */
function createSantaSleighSilhouetteTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 320;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 320);
  ctx.shadowBlur = 0;
  ctx.shadowColor = 'transparent';
  ctx.fillStyle = '#090e1c';
  ctx.strokeStyle = '#090e1c';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(92, 232);
  ctx.quadraticCurveTo(190, 242, 286, 224);
  ctx.quadraticCurveTo(304, 214, 294, 198);
  ctx.stroke();
  ctx.lineWidth = 5;
  [132, 200, 254].forEach((sx) => {
    ctx.beginPath();
    ctx.moveTo(sx, 232);
    ctx.lineTo(sx + 6, 204);
    ctx.stroke();
  });
  ctx.beginPath();
  ctx.moveTo(106, 178);
  ctx.quadraticCurveTo(102, 212, 134, 212);
  ctx.lineTo(256, 208);
  ctx.quadraticCurveTo(286, 192, 276, 166);
  ctx.quadraticCurveTo(256, 184, 226, 184);
  ctx.lineTo(156, 184);
  ctx.quadraticCurveTo(126, 162, 106, 178);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(158, 158, 36, 30, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(222, 162, 22, 24, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(228, 132, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(214, 126);
  ctx.quadraticCurveTo(222, 104, 200, 114);
  ctx.lineTo(238, 122);
  ctx.closePath();
  ctx.fill();
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(218, 150);
  ctx.lineTo(192, 122);
  ctx.stroke();
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(244, 154);
  ctx.quadraticCurveTo(420, 172, 875, 132);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(244, 162);
  ctx.quadraticCurveTo(430, 182, 875, 142);
  ctx.stroke();
  const drawReindeer = (cx, cy, sc, phase) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(sc, sc);
    ctx.rotate(-0.12 + phase * 0.06);
    ctx.beginPath();
    ctx.ellipse(0, 0, 34, 13, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(24, -4);
    ctx.quadraticCurveTo(38, -22, 46, -34);
    ctx.lineTo(56, -30);
    ctx.quadraticCurveTo(44, -14, 34, 6);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(54, -30, 12, 6, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(46, -36);
    ctx.lineTo(38, -58);
    ctx.moveTo(41, -48);
    ctx.lineTo(30, -54);
    ctx.moveTo(40, -52);
    ctx.lineTo(48, -60);
    ctx.moveTo(50, -36);
    ctx.lineTo(54, -56);
    ctx.moveTo(52, -47);
    ctx.lineTo(62, -52);
    ctx.stroke();
    ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(24, 6);
    ctx.lineTo(42, 22 + phase * 5);
    ctx.lineTo(56, 18 + phase * 4);
    ctx.moveTo(20, 8);
    ctx.lineTo(32, 28 - phase * 4);
    ctx.lineTo(44, 32 - phase * 4);
    ctx.moveTo(-24, 6);
    ctx.lineTo(-42, 22 - phase * 4);
    ctx.lineTo(-56, 30 - phase * 3);
    ctx.moveTo(-20, 8);
    ctx.lineTo(-34, 28 + phase * 4);
    ctx.lineTo(-46, 36 + phase * 3);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(-34, -4, 7, 4, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  drawReindeer(445, 176, 0.96, 1);
  drawReindeer(590, 162, 1.0, -1);
  drawReindeer(735, 148, 1.04, 1);
  drawReindeer(880, 134, 1.08, -1);
  ctx.fillStyle = '#e84838';
  ctx.beginPath();
  ctx.arc(944, 102, 4.5, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.premultiplyAlpha = false;
  return tex;
}
/**
 * Builds Image 10's Towering Meili Snow Mountain Range (梅里雪山脉):
 * Sharp central pyramid peak + serrated snow ridges + sweeping central glacier + dark rocky cliff faces!
 */
function createMeiliSnowMountainRange() {
  const mountainGroup = new THREE.Group();
  const geo = new THREE.PlaneGeometry(186, 48, 128, 44);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const darkRock = new THREE.Color(0x1b2436);
  const midSlate = new THREE.Color(0x4c5d78);
  const glacialSnow = new THREE.Color(0xf2f7ff);
  const glacierIce = new THREE.Color(0xc2daf4);
  const tmpCol = new THREE.Color();
  const peaks = [
    { x: 0, z: -6, h: 35.5, wx: 21, wz: 15 },     // Main towering pyramid peak (梅里雪山主峰!)
    { x: -24, z: -2, h: 24.5, wx: 18, wz: 14 },   // West jagged peak
    { x: 26, z: -3, h: 26.0, wx: 19, wz: 14 },    // East jagged peak
    { x: -48, z: 3, h: 21.0, wx: 20, wz: 15 },    // Far-west shoulder
    { x: 52, z: 2, h: 22.5, wx: 22, wz: 15 },     // Far-east shoulder
    { x: -74, z: 10, h: 17.5, wx: 20, wz: 15 },   // Wrapping left ridge
    { x: 76, z: 9, h: 18.0, wx: 20, wz: 15 }      // Wrapping right ridge
  ];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    let y = 0;
    for (const pk of peaks) {
      const dx = (x - pk.x) / pk.wx;
      const dz = (z - pk.z) / pk.wz;
      const dist = Math.hypot(dx, dz);
      const contrib = pk.h * Math.max(0, 1 - dist * 0.78) * Math.exp(-dist * 0.72);
      if (contrib > y) y = contrib;
    }
    const crag =
      Math.abs(Math.sin(x * 0.19 + z * 0.14)) * 2.8 +
      Math.sin(x * 0.43 - z * 0.27) * 1.15 +
      Math.cos(x * 0.78 + z * 0.52) * 0.55;
    const ridgeMask = THREE.MathUtils.clamp(y / 14, 0, 1);
    y = Math.max(0, y + crag * ridgeMask);
    const glacierDist = Math.abs((x - 6) - (z + 6) * 0.35);
    const isGlacier = glacierDist < 4.8 && z > -6 && y > 3 && y < 22;
    if (isGlacier) {
      y -= (1 - glacierDist / 4.8) * 2.4;
    }
    const edgeFadeZ = THREE.MathUtils.smoothstep(24 - Math.abs(z), 0, 7);
    const edgeFadeX = THREE.MathUtils.smoothstep(93 - Math.abs(x), 0, 12);
    y *= edgeFadeZ * edgeFadeX;
    pos.setY(i, y);
    const snowLine = 7.5 + Math.sin(x * 0.25) * 2.4 + Math.cos(z * 0.3) * 1.6;
    if (isGlacier) {
      tmpCol.copy(glacierIce).lerp(glacialSnow, 0.55);
    } else if (y > snowLine + 5.5) {
      tmpCol.copy(glacialSnow);
    } else if (y > snowLine) {
      const t = (y - snowLine) / 5.5;
      tmpCol.copy(midSlate).lerp(glacialSnow, t);
    } else if (y > 2.8) {
      const t = (y - 2.8) / Math.max(1, snowLine - 2.8);
      tmpCol.copy(darkRock).lerp(midSlate, t * 0.85);
    } else {
      tmpCol.copy(darkRock).lerp(glacialSnow, 0.25);
    }
    colors[i * 3] = tmpCol.r;
    colors[i * 3 + 1] = tmpCol.g;
    colors[i * 3 + 2] = tmpCol.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mountainMesh = new THREE.Mesh(
    geo,
    new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.78,
      metalness: 0.04,
      flatShading: true
    })
  );
  mountainMesh.position.set(0, 1.8, -58);
  mountainMesh.userData.sculptableMountain = true;
  mountainGroup.add(mountainMesh);
  const sculptMeshes = [mountainMesh];
  [-1, 1].forEach((side) => {
    const flankGeo = new THREE.PlaneGeometry(78, 34, 48, 20);
    flankGeo.rotateX(-Math.PI / 2);
    const fPos = flankGeo.attributes.position;
    const fCol = new Float32Array(fPos.count * 3);
    for (let i = 0; i < fPos.count; i++) {
      const fx = fPos.getX(i);
      const fz = fPos.getZ(i);
      const d = Math.hypot(fx / 34, fz / 15);
      let fy = Math.max(0, (1 - d * 0.82) * 16.5) + Math.abs(Math.sin(fx * 0.22 + fz * 0.18)) * 2.1 * Math.max(0, 1 - d);
      fy *= THREE.MathUtils.smoothstep(17 - Math.abs(fz), 0, 5) * THREE.MathUtils.smoothstep(39 - Math.abs(fx), 0, 8);
      fPos.setY(i, fy);
      const snowT = THREE.MathUtils.clamp((fy - 4.2) / 7.5, 0, 1);
      tmpCol.copy(midSlate).lerp(glacialSnow, 0.35 + snowT * 0.65);
      fCol[i * 3] = tmpCol.r;
      fCol[i * 3 + 1] = tmpCol.g;
      fCol[i * 3 + 2] = tmpCol.b;
    }
    flankGeo.setAttribute('color', new THREE.BufferAttribute(fCol, 3));
    flankGeo.computeVertexNormals();
    const flank = new THREE.Mesh(
      flankGeo,
      new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.82, flatShading: true })
    );
    flank.position.set(side * 66, 0.8, -18);
    flank.rotation.y = side * -Math.PI * 0.42;
    flank.userData.sculptableMountain = true;
    mountainGroup.add(flank);
    sculptMeshes.push(flank);
  });
  mountainGroup.userData.sculptMeshes = sculptMeshes;
  return mountainGroup;
}
/**
 * Builds Images 8 & 9's Cozy Nordic Snow-Hillside Resident Cottages
 * (Dark-timber porch cabins, Nordic crimson-red cottages, and cream alpine chalets with warm glowing windows!)
 */
function createNordicHillsideCottage(style = 'timber', scale = 1.0) {
  const g = new THREE.Group();
  const wallColor = style === 'red' ? 0x8c2426 : style === 'cream' ? 0xe8dec8 : 0x5c3822;
  const wallMat = new THREE.MeshStandardMaterial({ color: wallColor, roughness: 0.82 });
  const trimMat = new THREE.MeshStandardMaterial({ color: style === 'timber' ? 0x422616 : 0xf6f0e4, roughness: 0.72 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x2b3242, roughness: 0.8 });
  const warmWinMat = new THREE.MeshStandardMaterial({
    color: 0xffe49e,
    emissive: 0xffa838,
    emissiveIntensity: 1.9,
    roughness: 0.18
  });
  const plinth = new THREE.Mesh(
    createRoundedBoxGeo(2.8, 1.4, 2.2, 0.04, 1),
    new THREE.MeshStandardMaterial({ color: 0x4a505c, roughness: 0.9 })
  );
  plinth.position.y = -0.5;
  g.add(plinth);
  const body = new THREE.Mesh(createRoundedBoxGeo(2.6, 1.65, 2.0, 0.04, 1), wallMat);
  body.position.y = 0.88;
  g.add(body);
  const roofL = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.14, 1.42), roofMat);
  roofL.position.set(0, 2.04, -0.55);
  roofL.rotation.x = -0.54;
  const roofR = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.14, 1.42), roofMat);
  roofR.position.set(0, 2.04, 0.55);
  roofR.rotation.x = 0.54;
  g.add(roofL, roofR);
  const snowL = addSnowCap(g, { x: 0, y: 2.13, z: -0.57, w: 3.0, h: 0.14, d: 1.44, thick: true });
  snowL.rotation.x = -0.54;
  const snowR = addSnowCap(g, { x: 0, y: 2.13, z: 0.57, w: 3.0, h: 0.14, d: 1.44, thick: true });
  snowR.rotation.x = 0.54;
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.78, 0.32), roofMat);
  chimney.position.set(0.75, 2.38, -0.35);
  g.add(chimney);
  addSnowCap(g, { x: 0.75, y: 2.78, z: -0.35, w: 0.38, h: 0.08, d: 0.38 });
  [-0.58, 0.58].forEach((wx) => {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.52, 0.08), warmWinMat);
    win.position.set(wx, 0.95, 1.0);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.6, 0.05), trimMat);
    frame.position.set(wx, 0.95, 0.99);
    g.add(frame, win);
  });
  const sideWin = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.48, 0.52), warmWinMat);
  sideWin.position.set(1.31, 0.95, 0);
  g.add(sideWin);
  if (style === 'timber') {
    const deck = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.14, 0.85), trimMat);
    deck.position.set(-0.62, 0.22, 1.38);
    const rail = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.08, 0.08), trimMat);
    rail.position.set(-0.62, 0.64, 1.76);
    [-1.22, -0.02].forEach((px) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.32, 6), trimMat);
      post.position.set(px, 0.92, 1.74);
      g.add(post);
    });
    const porchRoof = addSnowCap(g, { x: -0.62, y: 1.62, z: 1.38, w: 1.48, h: 0.12, d: 0.96, thick: true });
    porchRoof.rotation.x = 0.22;
    g.add(deck, rail);
  }
  g.scale.setScalar(scale);
  return g;
}
/**
 * Builds the entire Alpine World Backdrop:
 * - Image 7: Interactive Flying Santa & Reindeer Sleigh Silhouette in front of the Full Moon
 * - Image 10: Towering Meili Snow Mountain Range behind the expanded Christmas Town
 * - Images 8 & 9: 14 Scattered Nordic Snow-Hillside Resident Cottages & Pines surrounding the town!
 */
function createAlpineWorldBackdrop(haloTexture) {
  const group = new THREE.Group();
  const mountains = createMeiliSnowMountainRange();
  group.add(mountains);
  const cottageGroup = new THREE.Group();
  const cottageSpecs = [
    [-24.5, 1.25, -8.5, 0.62, 'timber', 1.12],
    [-29.2, 1.85, -14.8, 0.45, 'red', 1.05],
    [-25.8, 1.05, 2.4, 0.85, 'cream', 0.96],
    [-31.5, 1.65, 9.2, 0.95, 'red', 1.08],
    [-21.8, 0.95, 13.8, 0.72, 'timber', 0.92],
    [-35.0, 2.45, -2.5, 0.55, 'timber', 1.15],
    [24.8, 1.2, -7.8, -0.68, 'red', 1.1],
    [30.4, 1.9, -15.4, -0.48, 'timber', 1.08],
    [26.2, 1.1, 3.6, -0.82, 'timber', 0.98],
    [32.2, 1.7, 10.5, -0.92, 'cream', 1.06],
    [22.4, 0.9, 14.4, -0.65, 'red', 0.94],
    [35.8, 2.4, -1.8, -0.58, 'red', 1.14],
    [-19.5, 3.4, -27.5, 0.25, 'timber', 1.02],
    [20.2, 3.45, -27.8, -0.28, 'red', 1.05]
  ];
  const cottageList = [];
  cottageSpecs.forEach(([cx, cy, cz, rotY, style, sc], idx) => {
    const c = createNordicHillsideCottage(style, sc);
    c.position.set(cx, cy, cz);
    c.rotation.y = rotY;
    const styleName = style === 'red' ? '北欧红木雪屋' : style === 'cream' ? '北欧奶油雪屋' : '北欧原木雪屋';
    tagEditable(c, `🏔️ ${styleName} #${idx + 1}`);
    cottageGroup.add(c);
    cottageList.push(c);
    const pine = createFairyPineTree({
      height: 3.4 + (idx % 3) * 1.4,
      radius: 1.1 + (idx % 2) * 0.35,
      layers: 4
    });
    pine.position.set(cx + (idx % 2 === 0 ? -2.6 : 2.6), cy - 0.15, cz + 1.4);
    cottageGroup.add(pine);
  });
  mergeStaticMeshes(cottageGroup, cottageList);
  group.add(cottageGroup);
  const sleighGroup = new THREE.Group();
  const sleighTex = createSantaSleighSilhouetteTexture();
  const sleighMat = new THREE.MeshBasicMaterial({
    map: sleighTex,
    transparent: false,
    alphaTest: 0.45,
    fog: false,
    depthWrite: true,
    side: THREE.DoubleSide
  });
  const sleighPlane = new THREE.Mesh(new THREE.PlaneGeometry(22, 6.8), sleighMat);
  sleighGroup.add(sleighPlane);
  const trailCount = 28;
  const trailPos = new Float32Array(trailCount * 3);
  for (let i = 0; i < trailCount; i++) {
    trailPos[i * 3] = -6.5 - (i / trailCount) * 14.0;
    trailPos[i * 3 + 1] = (Math.sin(i * 1.7) * 0.8) - (i / trailCount) * 1.6;
    trailPos[i * 3 + 2] = -0.2;
  }
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPos, 3));
  const trailMat = new THREE.PointsMaterial({
    color: 0xffe694,
    size: 0.65,
    transparent: true,
    opacity: 0.72,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const stardustTrail = new THREE.Points(trailGeo, trailMat);
  sleighGroup.add(stardustTrail);
  const hitBox = new THREE.Mesh(
    new THREE.PlaneGeometry(25, 9.5),
    new THREE.MeshBasicMaterial({ visible: false, side: THREE.DoubleSide })
  );
  sleighGroup.add(hitBox);
  tagInteractive(sleighGroup, {
    type: 'santaMoonSleigh',
    label: '🛷 绕雪山穿月飞行的圣诞老人驯鹿雪橇（双击听驯鹿欢叫与圣诞老人标志性的“吼吼吼”！）'
  });
  const moonAnchor = new THREE.Vector3(14, 34, -62);
  let flightCurve = null;
  function buildFlightCurve(anchor) {
    const ax = anchor.x;
    const ay = anchor.y;
    const az = anchor.z;
    const signLeft = ax >= 0 ? -1 : 1;
    flightCurve = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(ax - 28, ay - 3, az + 8),
        new THREE.Vector3(ax, ay, az), // Sweeps right across the glowing Moon face!
        new THREE.Vector3(ax + 34, ay - 2, az + 12),
        new THREE.Vector3(64, 24, -42), // Wraps around the eastern snow mountain shoulder
        new THREE.Vector3(36, 33, -72), // Soars behind east Meili peak
        new THREE.Vector3(0, 41, -78), // Arches high above Kawagarbo main snow peak
        new THREE.Vector3(-40, 32, -70), // Wraps behind west snow ridge
        new THREE.Vector3(-64, 23, -44), // Circles left alpine ridge
        new THREE.Vector3(signLeft * 26, Math.max(25, ay - 6), -36)
      ],
      true
    );
  }
  buildFlightCurve(moonAnchor);
  sleighGroup.position.copy(moonAnchor);
  group.add(sleighGroup);
  const sleighState = {
    swoopTimer: 0
  };
  function setMoonAnchor(posVec) {
    moonAnchor.copy(posVec).multiplyScalar(0.76);
    buildFlightCurve(moonAnchor);
  }
  function triggerSleighGreet() {
    sleighState.swoopTimer = 3.2;
  }
  const _flightPos = new THREE.Vector3();
  const _flightTan = new THREE.Vector3();
  function update(dt, elapsed) {
    if (!flightCurve) return;
    const u = ((elapsed / 32.0) % 1 + 1) % 1;
    flightCurve.getPointAt(u, _flightPos);
    flightCurve.getTangentAt(u, _flightTan);
    let boostScale = 1.0;
    if (sleighState.swoopTimer > 0) {
      sleighState.swoopTimer = Math.max(0, sleighState.swoopTimer - dt);
      const k = 1 - sleighState.swoopTimer / 3.2;
      _flightPos.y += Math.sin(k * Math.PI) * 3.4;
      boostScale = 1.0 + Math.sin(k * Math.PI) * 0.22;
      trailMat.size = 1.15;
      trailMat.opacity = 0.98;
    } else {
      trailMat.size = 0.65;
      trailMat.opacity = 0.68 + Math.sin(elapsed * 3.5) * 0.16;
    }
    sleighGroup.position.copy(_flightPos);
    sleighGroup.scale.setScalar(boostScale);
    sleighGroup.rotation.order = 'YXZ';
    sleighGroup.rotation.y = Math.atan2(-_flightTan.z, _flightTan.x);
    sleighGroup.rotation.z = Math.atan2(_flightTan.y, Math.hypot(_flightTan.x, _flightTan.z)) * 0.65;
  }
  return {
    group,
    sculptMeshes: mountains.userData.sculptMeshes || [],
    setMoonAnchor,
    triggerSleighGreet,
    update
  };
}
  return { createAlpineWorldBackdrop };
})();
const __mod_2 = (() => {
const {
  createCandyStripeTexture,
  createCobbleSnowTexture,
  createPastelScarfTexture,
  createSparklingSnowTexture,
  createStarrySkyTexture
} = __mod_1;
const { createFairyPineTree, mergeStaticMeshes, tagEditable, tagInteractive } = __mod_3;
const { createFairyLampVillage } = __mod_4;
const { createVintageCarousel } = __mod_6;
const { createAlpineWorldBackdrop } = __mod_7;
function createTownDecor(haloTexture, snowTexture) {
  const group = new THREE.Group();
  const skyTex = createStarrySkyTexture();
  const skyDomeMat = new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide });
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(260, 36, 24),
    skyDomeMat
  );
  group.add(skyDome);
  const moonMat = new THREE.MeshBasicMaterial({ color: 0xfff6dc });
  const moon = new THREE.Mesh(new THREE.SphereGeometry(7.2, 28, 24), moonMat);
  moon.position.set(16, 40, -82);
  group.add(moon);
  let moonHalo = null;
  if (haloTexture) {
    moonHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTexture,
        color: 0xffe9a6,
        transparent: true,
        opacity: 0.58,
        depthWrite: false
      })
    );
    moonHalo.scale.set(38, 38, 1);
    moonHalo.position.copy(moon.position);
    group.add(moonHalo);
  }
  const alpineBackdrop = createAlpineWorldBackdrop(haloTexture);
  alpineBackdrop.setMoonAnchor(moon.position);
  group.add(alpineBackdrop.group);
  const skyMoodTexCache = {};
  function buildSkyMoodTexture(moodKey) {
    if (skyMoodTexCache[moodKey]) return skyMoodTexCache[moodKey];
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext('2d');
    const g = ctx.createLinearGradient(0, 0, 0, 512);
    if (moodKey === 'auroraSnow') {
      g.addColorStop(0.0, '#1e1a4a');
      g.addColorStop(0.28, '#46377a');
      g.addColorStop(0.54, '#8b5d9a');
      g.addColorStop(0.72, '#e68fb2');
      g.addColorStop(0.88, '#ffd4b8');
      g.addColorStop(1.0, '#8ba8d4');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1024, 512);
      for (let a = 0; a < 5; a++) {
        ctx.save();
        ctx.translate(220 + a * 180, 165 + (a % 2) * 35);
        ctx.rotate(-0.42 + (a % 3) * 0.08);
        const ag = ctx.createLinearGradient(-220, 0, 220, 0);
        ag.addColorStop(0, 'rgba(60,255,190,0)');
        ag.addColorStop(0.35, 'rgba(72,245,195,0.42)');
        ag.addColorStop(0.6, 'rgba(130,255,220,0.34)');
        ag.addColorStop(1, 'rgba(255,160,210,0)');
        ctx.fillStyle = ag;
        ctx.beginPath();
        ctx.ellipse(0, 0, 240, 34 + (a % 2) * 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    } else if (moodKey === 'purpleGalaxy') {
      g.addColorStop(0.0, '#0a0418');
      g.addColorStop(0.34, '#240b3a');
      g.addColorStop(0.62, '#5a1e68');
      g.addColorStop(0.80, '#b84a7c');
      g.addColorStop(0.92, '#ff9868');
      g.addColorStop(1.0, '#1a0a24');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1024, 512);
      for (let m = 0; m < 14; m++) {
        const mx = 160 + m * 24 + Math.sin(m) * 18;
        const my = 40 + m * 22;
        const mg = ctx.createRadialGradient(mx, my, 4, mx, my, 95);
        mg.addColorStop(0, 'rgba(218,132,255,0.28)');
        mg.addColorStop(0.5, 'rgba(142,58,195,0.16)');
        mg.addColorStop(1, 'rgba(40,10,60,0)');
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(mx, my, 95, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.strokeStyle = 'rgba(255,245,255,0.88)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(430, 195);
      ctx.lineTo(590, 212);
      ctx.stroke();
    } else if (moodKey === 'cologneDusk') {
      g.addColorStop(0.0, '#10356e');
      g.addColorStop(0.32, '#24589c');
      g.addColorStop(0.58, '#6e76a8');
      g.addColorStop(0.76, '#d97c8e');
      g.addColorStop(0.90, '#ff9d7a');
      g.addColorStop(1.0, '#2c3d68');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1024, 512);
      for (let i = 0; i < 42; i++) {
        const cx = (i * 89) % 1024;
        const cy = 140 + ((i * 31) % 210);
        const rx = 80 + (i % 5) * 44;
        const ry = 10 + (i % 4) * 7;
        const cg = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
        const col = i % 3 === 0 ? 'rgba(255,134,158,0.52)' : i % 3 === 1 ? 'rgba(255,176,142,0.44)' : 'rgba(66,94,148,0.48)';
        cg.addColorStop(0, col);
        cg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (moodKey === 'violetDawn') {
      g.addColorStop(0.0, '#2b1b5c');
      g.addColorStop(0.28, '#5e388a');
      g.addColorStop(0.52, '#a65ba6');
      g.addColorStop(0.70, '#ff927a');
      g.addColorStop(0.84, '#ffd468');
      g.addColorStop(1.0, '#3a2458');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1024, 512);
      const blueRift = ctx.createRadialGradient(560, 210, 20, 560, 210, 220);
      blueRift.addColorStop(0, 'rgba(110,185,255,0.62)');
      blueRift.addColorStop(1, 'rgba(110,185,255,0)');
      ctx.fillStyle = blueRift;
      ctx.fillRect(0, 0, 1024, 512);
      for (let i = 0; i < 48; i++) {
        const cx = (i * 73) % 1024;
        const cy = 95 + ((i * 37) % 250);
        const rx = 68 + (i % 5) * 32;
        const ry = 22 + (i % 4) * 12;
        const cg = ctx.createRadialGradient(cx, cy, 4, cx, cy, rx);
        const col =
          i % 4 === 0
            ? 'rgba(255,130,96,0.58)'
            : i % 4 === 1
              ? 'rgba(176,88,188,0.54)'
              : i % 4 === 2
                ? 'rgba(64,42,108,0.52)'
                : 'rgba(255,210,120,0.45)';
        cg.addColorStop(0, col);
        cg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, -0.1, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (moodKey === 'fierySunset') {
      g.addColorStop(0.0, '#072a5e');
      g.addColorStop(0.32, '#165296');
      g.addColorStop(0.56, '#4876a8');
      g.addColorStop(0.72, '#ff6d1c');
      g.addColorStop(0.86, '#ff9f2e');
      g.addColorStop(1.0, '#c8340e');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1024, 512);
      for (let i = 0; i < 64; i++) {
        const cx = (i * 67) % 1024;
        const cy = 90 + ((i * 29) % 270);
        const rx = 44 + (i % 5) * 26;
        const ry = 10 + (i % 3) * 7;
        const cg = ctx.createRadialGradient(cx, cy, 3, cx, cy, rx);
        const col = i % 2 === 0 ? 'rgba(255,152,48,0.68)' : 'rgba(255,96,28,0.56)';
        cg.addColorStop(0, col);
        cg.addColorStop(1, 'rgba(255,120,30,0)');
        ctx.fillStyle = cg;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0.05, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      g.addColorStop(0.0, '#060c24');
      g.addColorStop(0.35, '#131d4a');
      g.addColorStop(0.65, '#3a2c6e');
      g.addColorStop(0.84, '#6b3b7c');
      g.addColorStop(1.0, '#121c38');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 1024, 512);
      for (let m = 0; m < 22; m++) {
        const mx = 420 + m * 22;
        const my = 40 + m * 18;
        const mg = ctx.createRadialGradient(mx, my, 4, mx, my, 115);
        mg.addColorStop(0, m % 2 === 0 ? 'rgba(182,198,255,0.34)' : 'rgba(196,122,255,0.28)');
        mg.addColorStop(0.55, 'rgba(92,104,196,0.16)');
        mg.addColorStop(1, 'rgba(15,20,50,0)');
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(mx, my, 115, 0, Math.PI * 2);
        ctx.fill();
      }
      const leftGlow = ctx.createRadialGradient(90, 380, 10, 90, 380, 260);
      leftGlow.addColorStop(0, 'rgba(255,156,96,0.44)');
      leftGlow.addColorStop(1, 'rgba(255,156,96,0)');
      ctx.fillStyle = leftGlow;
      ctx.fillRect(0, 0, 1024, 512);
    }
    const starCount = moodKey === 'purpleGalaxy' || moodKey === 'blueMilkyWay' ? 520 : moodKey === 'auroraSnow' ? 240 : 90;
    for (let s = 0; s < starCount; s++) {
      const sx = (s * 137.5) % 1024;
      const sy = (s * 53.3) % (moodKey === 'fierySunset' ? 140 : 320);
      const sz = s % 9 === 0 ? 2.2 : 1.2;
      ctx.fillStyle = s % 5 === 0 ? 'rgba(210,232,255,0.9)' : 'rgba(255,252,240,0.82)';
      ctx.fillRect(sx, sy, sz, sz);
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    skyMoodTexCache[moodKey] = tex;
    return tex;
  }
  function setSkyMood(moodKey) {
    skyDomeMat.map = buildSkyMoodTexture(moodKey);
    skyDomeMat.needsUpdate = true;
    if (moodKey === 'auroraSnow') {
      moon.position.set(14, 42, -82);
      moonMat.color.setHex(0xfff8e6);
      if (moonHalo) { moonHalo.position.copy(moon.position); moonHalo.material.color.setHex(0x9effe0); moonHalo.scale.set(42, 42, 1); }
    } else if (moodKey === 'purpleGalaxy') {
      moon.position.set(22, 44, -84);
      moonMat.color.setHex(0xf6e4ff);
      if (moonHalo) { moonHalo.position.copy(moon.position); moonHalo.material.color.setHex(0xd48cff); moonHalo.scale.set(40, 40, 1); }
    } else if (moodKey === 'cologneDusk') {
      moon.position.set(-18, 34, -84);
      moonMat.color.setHex(0xffd8d2);
      if (moonHalo) { moonHalo.position.copy(moon.position); moonHalo.material.color.setHex(0xff9cb2); moonHalo.scale.set(46, 46, 1); }
    } else if (moodKey === 'violetDawn') {
      moon.position.set(16, 32, -84);
      moonMat.color.setHex(0xffd896);
      if (moonHalo) { moonHalo.position.copy(moon.position); moonHalo.material.color.setHex(0xff9668); moonHalo.scale.set(50, 50, 1); }
    } else if (moodKey === 'fierySunset') {
      moon.position.set(0, 26, -86);
      moonMat.color.setHex(0xffcf64);
      if (moonHalo) { moonHalo.position.copy(moon.position); moonHalo.material.color.setHex(0xff7824); moonHalo.scale.set(58, 58, 1); }
    } else {
      moon.position.set(16, 40, -82);
      moonMat.color.setHex(0xfff6dc);
      if (moonHalo) { moonHalo.position.copy(moon.position); moonHalo.material.color.setHex(0xffe9a6); moonHalo.scale.set(38, 38, 1); }
    }
    alpineBackdrop.setMoonAnchor(moon.position);
  }
  setSkyMood('blueMilkyWay');
  const sparklingSnowTex = createSparklingSnowTexture();
  const outerSnowMat = new THREE.MeshStandardMaterial({
    map: sparklingSnowTex,
    color: 0xffffff,
    vertexColors: true,
    roughness: 0.52,
    metalness: 0.06
  });
  const snowMat = new THREE.MeshStandardMaterial({
    map: sparklingSnowTex,
    color: 0xeef5ff,
    roughness: 0.46,
    metalness: 0.08
  });
  const terrainGeo = new THREE.PlaneGeometry(156, 146, 120, 112);
  terrainGeo.rotateX(-Math.PI / 2);
  const tPos = terrainGeo.attributes.position;
  const tColors = new Float32Array(tPos.count * 3);
  for (let i = 0; i < tPos.count; i++) {
    tColors[i * 3] = 0.935;
    tColors[i * 3 + 1] = 0.962;
    tColors[i * 3 + 2] = 1.0;
  }
  terrainGeo.setAttribute('color', new THREE.BufferAttribute(tColors, 3));
  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i);
    const z = tPos.getZ(i) - 16.0;
    tPos.setZ(i, z);
    const plazaDist = Math.hypot(x / 14.8, (z + 1.5) / 12.6);
    let y = 0;
    if (z < -13.5) {
      const slopeT = Math.min(1, (-13.5 - z) / 4.8);
      const smoothSlope = slopeT * slopeT * (3 - 2 * slopeT);
      y = smoothSlope * 2.55;
      if (z < -20.5) {
        const backT = Math.min(1, (-20.5 - z) / 28.0);
        y += backT * 4.4 + Math.sin(x * 0.14) * 0.85 * backT + Math.cos(x * 0.08 + z * 0.09) * 0.65 * backT;
      }
    } else if (plazaDist > 0.92) {
      const edgeT = Math.min(1, (plazaDist - 0.92) / 0.85);
      const driftWave =
        0.65 +
        Math.sin(x * 0.18 + z * 0.15) * 0.45 +
        Math.cos(x * 0.11 - z * 0.21) * 0.38;
      y = edgeT * edgeT * Math.max(0.18, driftWave * 1.45);
    }
    tPos.setY(i, y);
  }
  terrainGeo.computeVertexNormals();
  const snowTerrain = new THREE.Mesh(terrainGeo, outerSnowMat);
  snowTerrain.receiveShadow = true;
  snowTerrain.userData.sculptableGround = true;
  group.add(snowTerrain);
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
  function createCrackedIceLakeTexture() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(256, 240, 28, 256, 256, 256);
    g.addColorStop(0.0, '#165aa4');
    g.addColorStop(0.45, '#2b7cc2');
    g.addColorStop(0.75, '#68b2e2');
    g.addColorStop(1.0, '#eef6ff');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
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
  const treeCoords = [
    [-16.4, -4.6, 6.2, 0.32],
    [-14.6, -3.4, 3.6, 0.36],
    [-17.2, -2.5, 2.1, 0.38],
    [-14.2, 3.4, 4.8, 0.33],
    [-13.0, 5.2, 1.85, 0.4],
    [-12.2, 8.8, 5.5, 0.31],
    [-10.4, 9.6, 2.6, 0.36],
    [16.4, -4.4, 6.4, 0.31],
    [14.8, -2.8, 4.1, 0.35],
    [16.8, -1.6, 2.3, 0.38],
    [14.5, 3.2, 5.1, 0.32],
    [13.4, 4.9, 2.0, 0.39],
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
  const fairyLampVillage = createFairyLampVillage(haloTexture);
  group.add(fairyLampVillage.group);
  const townCarousel = createVintageCarousel({ scale: 1.28, mode: 'town', haloTexture });
  townCarousel.group.position.set(0.0, 3.88, -26.8);
  group.add(townCarousel.group);
  const carouselPad = new THREE.Mesh(new THREE.CylinderGeometry(3.55, 4.15, 1.4, 28), snowMat);
  carouselPad.position.set(0.0, 3.2, -26.8);
  carouselPad.receiveShadow = true;
  group.add(carouselPad);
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
    [0.64, 0.42].forEach((by) => {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), mintBtnMat);
      btn.scale.set(1.0, 1.0, 0.45);
      btn.position.set(0, by, 0.61);
      sm.add(btn);
    });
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
    const homePos = new THREE.Vector3(-1.65 + i * 1.1, 0, 7.15);
    soldier.position.copy(homePos);
    soldier.rotation.y = 0;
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
    paradeState.slipActive = Math.random() < 0.2;
    paradeState.slipStartTime = durationSec * (0.1 + Math.random() * 0.64);
    paradeState.slipU = -1;
  }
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
  mergeStaticMeshes(group, [
    snowTerrain,
    snowman1,
    snowman2,
    fairyLampVillage.group,
    townCarousel.group,
    alpineBackdrop.group,
    ...musicians.map((m) => m.mesh)
  ]);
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
      const windX = (0.85 + Math.sin(elapsed * 0.42) * 0.65 + Math.sin(elapsed * 1.1) * 0.28) * mult;
      const windZ = (0.3 + Math.cos(elapsed * 0.36) * 0.38) * mult;
      let landedAny = false;
      for (let i = 0; i < snowCount; i++) {
        const i3 = i * 3;
        arr[i3 + 1] -= stepDt * snowSpeeds[i] * mult;
        arr[i3] += (windX + Math.sin(elapsed * 0.9 + i) * 0.28) * stepDt;
        arr[i3 + 2] += (windZ + Math.cos(elapsed * 0.7 + i) * 0.22) * stepDt;
        if (arr[i3] > 32) arr[i3] = -32;
        else if (arr[i3] < -32) arr[i3] = 32;
        if (arr[i3 + 2] > 32) arr[i3 + 2] = -32;
        else if (arr[i3 + 2] < -32) arr[i3 + 2] = 32;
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
    fairyLampVillage.update(dt, elapsed);
    townCarousel.update(dt, elapsed);
    alpineBackdrop.update(dt, elapsed);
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
              slipStage = 'footSlip';
              stageT = THREE.MathUtils.clamp((tNow - paradeState.slipStartTime) / Math.max(0.01, dropStart - paradeState.slipStartTime), 0, 1);
              activeU = (paradeState.slipU + stageT * 0.005) % 1;
            } else if (tNow < sitStart) {
              slipStage = 'buttDrop';
              stageT = THREE.MathUtils.clamp((tNow - dropStart) / Math.max(0.01, sitStart - dropStart), 0, 1);
              activeU = (paradeState.slipU + 0.005 + stageT * 0.003) % 1;
            } else if (tNow < standStart) {
              slipStage = 'dizzySit';
              stageT = THREE.MathUtils.clamp((tNow - sitStart) / Math.max(0.01, standStart - sitStart), 0, 1);
              activeU = (paradeState.slipU + 0.008) % 1;
            } else if (tNow < sprintStart) {
              slipStage = 'standUp';
              stageT = THREE.MathUtils.clamp((tNow - standStart) / Math.max(0.01, sprintStart - standStart), 0, 1);
              activeU = (paradeState.slipU + 0.008) % 1;
            } else {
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
        m.leftLeg.rotation.z = 0;
        m.rightLeg.rotation.z = 0;
        if (p < turnStartEnd) {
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
          const k = (p - turnBackStart) / (1 - turnBackStart);
          const ease = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
          m.mesh.position.lerpVectors(curvePos, m.homePos, ease);
          m.mesh.position.y = 0;
          m.mesh.rotation.y = THREE.MathUtils.lerp(-Math.PI / 2, 0, ease);
        }
        if (slipStage === 'footSlip') {
          m.rightLeg.rotation.x = THREE.MathUtils.lerp(0, -1.18, stageT);
          m.leftLeg.rotation.x = THREE.MathUtils.lerp(0, 0.35, stageT);
          m.leftArm.rotation.set(THREE.MathUtils.lerp(rp.lArmX, -2.2, stageT), 0, THREE.MathUtils.lerp(rp.lArmZ, 0.72, stageT));
          m.rightArm.rotation.set(THREE.MathUtils.lerp(rp.rArmX, -2.1, stageT), 0, THREE.MathUtils.lerp(rp.rArmZ, -0.72, stageT));
        } else if (slipStage === 'buttDrop') {
          m.rightLeg.rotation.x = THREE.MathUtils.lerp(-1.18, -1.46, stageT);
          m.leftLeg.rotation.x = THREE.MathUtils.lerp(0.35, -1.42, stageT);
          m.leftLeg.rotation.z = -0.16 * stageT;
          m.rightLeg.rotation.z = 0.16 * stageT;
          m.leftArm.rotation.set(-1.85, 0, 0.55);
          m.rightArm.rotation.set(-1.85, 0, -0.55);
        } else if (slipStage === 'dizzySit') {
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
    snowTerrain,
    sculptMeshes: [snowTerrain, ...alpineBackdrop.sculptMeshes],
    toggleSnow,
    setSkyMood,
    startParade,
    paradeState,
    fairyLampVillage,
    townCarousel,
    alpineBackdrop,
    update
  };
}
  return { createTownDecor };
})();
const __mod_8 = (() => {
const {
  createCandyStripeTexture,
  createGingerbreadTexture,
  createLatticeIcingRoofTexture
} = __mod_1;
const { createGingerbreadPerson, mergeStaticMeshes, tagEditable, tagInteractive } = __mod_3;
/**
 * Rebuilt Gingerbread House faithfully matching Image 1:
 * - Deep cocoa gingerbread walls with piped white royal-icing heart & S-scrollwork gable
 * - Diamond royal-icing lattice roof with crimson sugar-pearl berries & peppermint ridge
 * - Creamy white frosted door with black candy knob & crimson side panels
 * - Snow-tipped curved candy canes & gingerbread stepping-stone path
 * - 8 lively Image-3 style gingerbread buddies with distinct expressions:
 *   indoor gatherers, window peeker, roof climber, door helper, and a bigger "Hello!" greeter!
 */
function createGingerbreadHouse(haloTexture) {
  const group = new THREE.Group();
  tagEditable(group, '🍪 姜饼屋');
  group.position.set(6.2, 0, 0.9);
  group.rotation.y = -0.58;
  const cookieTex = createGingerbreadTexture();
  const roofLatticeTex = createLatticeIcingRoofTexture();
  const candyTex = createCandyStripeTexture('#c81f2b', '#fffaf2');
  const darkCookieMat = new THREE.MeshStandardMaterial({
    map: cookieTex,
    color: 0x7c4422, // Deep rich cocoa gingerbread (Image 1!)
    roughness: 0.78,
    metalness: 0.02
  });
  const warmBuddyCookieMat = new THREE.MeshStandardMaterial({
    map: cookieTex,
    color: 0xd08a4b, // Warm golden cookie for Image-3 gingerbread buddies
    roughness: 0.74
  });
  const icingMat = new THREE.MeshStandardMaterial({
    color: 0xfffaf2,
    roughness: 0.3
  });
  const crimsonMat = new THREE.MeshStandardMaterial({
    color: 0x9e1b24,
    roughness: 0.45
  });
  const candyMat = new THREE.MeshStandardMaterial({
    map: candyTex,
    roughness: 0.25
  });
  const roofMat = new THREE.MeshStandardMaterial({
    map: roofLatticeTex,
    roughness: 0.52
  });
  const warmGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffd584,
    emissive: 0xffa73b,
    emissiveIntensity: 0.55,
    transparent: true,
    opacity: 0.42,
    roughness: 0.14
  });
  const baseSnow = new THREE.Mesh(
    new THREE.CylinderGeometry(3.75, 4.05, 0.26, 30),
    icingMat
  );
  baseSnow.position.y = 0.13;
  baseSnow.receiveShadow = true;
  group.add(baseSnow);
  [
    [0, 1.9],
    [-0.18, 2.38],
    [0.2, 2.75],
    [-0.08, 3.22],
    [0.14, 3.65]
  ].forEach(([sx, sz], idx) => {
    const stone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.27, 0.07, 7),
      darkCookieMat
    );
    stone.scale.set(1.15, 1, 0.85);
    stone.position.set(sx, 0.27, sz);
    stone.rotation.y = idx * 0.7;
    group.add(stone);
  });
  const floor = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.16, 3.3), darkCookieMat);
  floor.position.y = 0.26;
  floor.receiveShadow = true;
  group.add(floor);
  const interiorLight = new THREE.PointLight(0xffbe64, 4.8, 10, 1.5);
  interiorLight.position.set(0, 1.85, 0.1);
  group.add(interiorLight);
  const wallH = 2.08;
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(3.6, wallH, 0.22), darkCookieMat);
  backWall.position.set(0, 0.32 + wallH / 2, -1.45);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  group.add(backWall);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, wallH, 3.0), darkCookieMat);
  leftWall.position.set(-1.7, 0.32 + wallH / 2, 0);
  leftWall.castShadow = true;
  leftWall.receiveShadow = true;
  group.add(leftWall);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, wallH, 3.0), darkCookieMat);
  rightWall.position.set(1.7, 0.32 + wallH / 2, 0);
  rightWall.castShadow = true;
  rightWall.receiveShadow = true;
  group.add(rightWall);
  const frontLeft = new THREE.Mesh(new THREE.BoxGeometry(1.3, wallH, 0.22), darkCookieMat);
  frontLeft.position.set(-1.15, 0.32 + wallH / 2, 1.45);
  frontLeft.castShadow = true;
  group.add(frontLeft);
  const frontRight = new THREE.Mesh(new THREE.BoxGeometry(1.3, wallH, 0.22), darkCookieMat);
  frontRight.position.set(1.15, 0.32 + wallH / 2, 1.45);
  frontRight.castShadow = true;
  group.add(frontRight);
  const frontTop = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.65, 0.22), darkCookieMat);
  frontTop.position.set(0, 0.32 + 1.43 + 0.325, 1.45);
  frontTop.castShadow = true;
  group.add(frontTop);
  const gableShape = new THREE.Shape();
  gableShape.moveTo(-1.8, 0);
  gableShape.lineTo(0, 1.48);
  gableShape.lineTo(1.8, 0);
  gableShape.closePath();
  const gableGeo = new THREE.ExtrudeGeometry(gableShape, { depth: 0.22, bevelEnabled: false });
  const frontGable = new THREE.Mesh(gableGeo, darkCookieMat);
  frontGable.position.set(0, 2.4, 1.34);
  frontGable.castShadow = true;
  group.add(frontGable);
  const backGable = new THREE.Mesh(gableGeo, darkCookieMat);
  backGable.position.set(0, 2.4, -1.56);
  backGable.castShadow = true;
  group.add(backGable);
  const heartCurveL = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 2.86, 1.6),
    new THREE.Vector3(-0.24, 3.06, 1.6),
    new THREE.Vector3(-0.22, 3.3, 1.6),
    new THREE.Vector3(0, 3.22, 1.6)
  ]);
  const heartCurveR = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 2.86, 1.6),
    new THREE.Vector3(0.24, 3.06, 1.6),
    new THREE.Vector3(0.22, 3.3, 1.6),
    new THREE.Vector3(0, 3.22, 1.6)
  ]);
  group.add(
    new THREE.Mesh(new THREE.TubeGeometry(heartCurveL, 16, 0.042, 8, false), icingMat),
    new THREE.Mesh(new THREE.TubeGeometry(heartCurveR, 16, 0.042, 8, false), icingMat)
  );
  [-1, 1].forEach((side) => {
    const sCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.34, 3.16, 1.6),
      new THREE.Vector3(side * 0.54, 3.08, 1.6),
      new THREE.Vector3(side * 0.42, 2.86, 1.6),
      new THREE.Vector3(side * 0.62, 2.72, 1.6)
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(sCurve, 16, 0.036, 8, false), icingMat));
    const doorScroll = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.08, 2.02, 1.6),
      new THREE.Vector3(side * 0.28, 2.16, 1.6),
      new THREE.Vector3(side * 0.48, 2.04, 1.6)
    ]);
    group.add(new THREE.Mesh(new THREE.TubeGeometry(doorScroll, 12, 0.034, 8, false), icingMat));
  });
  for (let i = 0; i <= 14; i++) {
    const x = -1.68 + (i / 14) * 3.36;
    const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), icingMat);
    pearl.position.set(x, 2.38, 1.59);
    group.add(pearl);
  }
  [-1, 1].forEach((side) => {
    for (let i = 0; i < 9; i++) {
      const t = i / 8;
      const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), icingMat);
      pearl.position.set(side * (0.12 + t * 1.55), 3.74 - t * 1.32, 1.59);
      group.add(pearl);
    }
  });
  [-1.18, 1.18].forEach((wx) => {
    const redPanel = new THREE.Mesh(new THREE.BoxGeometry(0.46, 1.48, 0.06), crimsonMat);
    redPanel.position.set(wx, 1.24, 1.57);
    group.add(redPanel);
    const peekGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.56), warmGlassMat);
    peekGlass.position.set(wx, 1.42, 1.605);
    const mV = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.58, 0.03), icingMat);
    mV.position.set(wx, 1.42, 1.615);
    const mH = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.035, 0.03), icingMat);
    mH.position.set(wx, 1.42, 1.615);
    group.add(peekGlass, mV, mH);
    [-0.32, 0.32].forEach((dx) => {
      for (let k = 0; k < 10; k++) {
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), icingMat);
        dot.position.set(wx + dx, 0.5 + k * 0.175, 1.59);
        group.add(dot);
      }
    });
  });
  [-1.82, 1.82].forEach((sx) => {
    const sRed = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.92, 1.28), crimsonMat);
    sRed.position.set(sx, 1.36, 0);
    const sGlass = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 0.86), warmGlassMat);
    sGlass.position.set(sx + Math.sign(sx) * 0.01, 1.36, 0);
    const sFrameH = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.05, 0.92), icingMat);
    sFrameH.position.set(sx + Math.sign(sx) * 0.02, 1.36, 0);
    const sFrameV = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.76, 0.05), icingMat);
    sFrameV.position.set(sx + Math.sign(sx) * 0.02, 1.36, 0);
    group.add(sRed, sGlass, sFrameH, sFrameV);
  });
  const roofWidth = 2.48;
  const roofLength = 3.85;
  [-1, 1].forEach((side) => {
    const slope = new THREE.Group();
    const panel = new THREE.Mesh(new THREE.BoxGeometry(roofWidth, 0.18, roofLength), roofMat);
    panel.castShadow = true;
    panel.receiveShadow = true;
    slope.add(panel);
    for (let i = 0; i < 11; i++) {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 10), icingMat);
      puff.position.set(side * (roofWidth / 2 - 0.04), 0.06, -1.78 + i * 0.355);
      slope.add(puff);
    }
    for (let i = 0; i < 8; i++) {
      const puffF = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 10), icingMat);
      puffF.position.set(side * (-roofWidth / 2 + 0.16 + i * 0.31), 0.11, roofLength / 2 - 0.02);
      slope.add(puffF);
    }
    slope.position.set(side * 1.0, 3.12, 0);
    slope.rotation.z = -side * 0.66;
    group.add(slope);
  });
  const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, roofLength + 0.1, 14), candyMat);
  ridge.rotation.x = Math.PI / 2;
  ridge.position.set(0, 3.96, 0);
  group.add(ridge);
  for (let i = 0; i < 10; i++) {
    const kiss = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), icingMat);
    kiss.position.set(0, 4.12, -1.7 + i * 0.38);
    group.add(kiss);
  }
  [
    [-1.45, 2.25, 0.22],
    [1.08, 2.38, -0.18]
  ].forEach(([cx, cz, rotY]) => {
    const caneGroup = new THREE.Group();
    caneGroup.position.set(cx, 0.24, cz);
    caneGroup.rotation.y = rotY;
    const caneCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 1.15, 0),
      new THREE.Vector3(0.12, 1.48, 0),
      new THREE.Vector3(0.36, 1.46, 0),
      new THREE.Vector3(0.42, 1.18, 0)
    ]);
    const cane = new THREE.Mesh(new THREE.TubeGeometry(caneCurve, 24, 0.095, 10, false), candyMat);
    cane.castShadow = true;
    const snowCap = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), icingMat);
    snowCap.scale.set(1.3, 0.55, 0.9);
    snowCap.position.set(0.22, 1.54, 0);
    caneGroup.add(cane, snowCap);
    group.add(caneGroup);
  });
  const frameWoodMat = new THREE.MeshStandardMaterial({
    map: cookieTex,
    color: 0x5c2e14,
    roughness: 0.74
  });
  const doorFrameGroup = new THREE.Group();
  [-0.54, 0.54].forEach((fx) => {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.48, 0.22), frameWoodMat);
    jamb.position.set(fx, 1.04, 1.54);
    jamb.castShadow = true;
    const innerBead = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.44, 8), icingMat);
    innerBead.position.set(fx - Math.sign(fx) * 0.055, 1.04, 1.63);
    doorFrameGroup.add(jamb, innerBead);
    const rosette = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.05, 12), crimsonMat);
    rosette.rotation.x = Math.PI / 2;
    rosette.position.set(fx, 1.78, 1.66);
    const rosetteDot = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), icingMat);
    rosetteDot.position.set(fx, 1.78, 1.69);
    doorFrameGroup.add(rosette, rosetteDot);
  });
  const topLintel = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.16, 0.26), frameWoodMat);
  topLintel.position.set(0, 1.79, 1.56);
  const lintelTrim = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.055, 0.28), icingMat);
  lintelTrim.position.set(0, 1.88, 1.57);
  const sill = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.08, 0.3), frameWoodMat);
  sill.position.set(0, 0.34, 1.58);
  doorFrameGroup.add(topLintel, lintelTrim, sill);
  group.add(doorFrameGroup);
  const doorPivot = new THREE.Group();
  doorPivot.position.set(-0.48, 0.34, 1.49);
  const doorPanel = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.38, 0.14), icingMat);
  doorPanel.position.set(0.48, 0.69, 0);
  doorPanel.castShadow = true;
  doorPivot.add(doorPanel);
  const grooveMat = new THREE.MeshStandardMaterial({ color: 0xe6d6c2, roughness: 0.6 });
  [0.24, 0.48, 0.72].forEach((gx) => {
    const groove = new THREE.Mesh(new THREE.BoxGeometry(0.018, 1.28, 0.025), grooveMat);
    groove.position.set(gx, 0.69, 0.072);
    doorPivot.add(groove);
  });
  [0.98, 0.38].forEach((py, idx) => {
    const moldH = idx === 0 ? 0.46 : 0.42;
    const inset = new THREE.Mesh(new THREE.BoxGeometry(0.66, moldH, 0.03), grooveMat);
    inset.position.set(0.48, py, 0.072);
    const raised = new THREE.Mesh(new THREE.BoxGeometry(0.56, moldH - 0.09, 0.036), icingMat);
    raised.position.set(0.48, py, 0.078);
    doorPivot.add(inset, raised);
  });
  const wreathMat = new THREE.MeshStandardMaterial({ color: 0x1f6b3c, roughness: 0.78 });
  const doorWreath = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.042, 8, 16), wreathMat);
  doorWreath.position.set(0.48, 1.0, 0.11);
  const wreathBow = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.06, 0.04), crimsonMat);
  wreathBow.position.set(0.48, 0.84, 0.13);
  doorPivot.add(doorWreath, wreathBow);
  for (let b = 0; b < 5; b++) {
    const a = (b / 5) * Math.PI * 2;
    const berry = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), crimsonMat);
    berry.position.set(0.48 + Math.cos(a) * 0.16, 1.0 + Math.sin(a) * 0.16, 0.145);
    doorPivot.add(berry);
  }
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xf0c454, metalness: 0.8, roughness: 0.25 });
  const ironHingeMat = new THREE.MeshStandardMaterial({ color: 0x262124, metalness: 0.65, roughness: 0.4 });
  const keyPlate = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.16, 0.02), brassMat);
  keyPlate.position.set(0.18, 0.62, 0.082);
  const knob = new THREE.Mesh(
    new THREE.SphereGeometry(0.062, 12, 12),
    new THREE.MeshStandardMaterial({ color: 0x161418, roughness: 0.28 })
  );
  knob.position.set(0.18, 0.65, 0.118);
  [0.28, 1.08].forEach((hy) => {
    const hinge = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.055, 0.025), ironHingeMat);
    hinge.position.set(0.86, hy, 0.08);
    doorPivot.add(hinge);
  });
  doorPivot.add(keyPlate, knob);
  tagInteractive(doorPivot, {
    type: 'gingerbreadDoor',
    label: '🍪 糖霜大门（双击打开：大号姜饼人出来招手喊 Hello！再双击回屋）'
  });
  group.add(doorPivot);
  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.48, 0.06, 16), icingMat);
  tableTop.position.set(-0.05, 0.76, -0.35);
  const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.42, 10), darkCookieMat);
  tableLeg.position.set(-0.05, 0.53, -0.35);
  const bowl = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8, 0, Math.PI * 2, Math.PI * 0.4, Math.PI * 0.6), crimsonMat);
  bowl.position.set(-0.05, 0.85, -0.35);
  group.add(tableTop, tableLeg, bowl);
  const indoorParty = [
    { expr: 'giggle', pos: [-0.62, 0.34, -0.45], rot: 1.1 },
    { expr: 'surprised', pos: [0.52, 0.34, -0.48], rot: -1.1 },
    { expr: 'happy', pos: [-0.08, 0.34, -0.92], rot: 0.1 }
  ].map((spec, idx) => {
    const b = createGingerbreadPerson({
      scale: 0.64,
      cookieMat: warmBuddyCookieMat,
      icingMat,
      expression: spec.expr
    });
    b.position.set(...spec.pos);
    b.rotation.y = spec.rot;
    group.add(b);
    return { mesh: b, baseY: spec.pos[1], phase: idx * 1.4 };
  });
  const windowPeeker = createGingerbreadPerson({
    scale: 0.68,
    cookieMat: warmBuddyCookieMat,
    icingMat,
    expression: 'curious'
  });
  windowPeeker.position.set(1.42, 0.68, 0.05);
  windowPeeker.rotation.y = Math.PI / 2;
  tagInteractive(windowPeeker, {
    type: 'decorToast',
    message: '🍪 窗边小姜饼人正扒着窗户好奇地张望外面的雪景呢！'
  });
  group.add(windowPeeker);
  const roofClimber = createGingerbreadPerson({
    scale: 0.72,
    cookieMat: warmBuddyCookieMat,
    icingMat,
    expression: 'wink'
  });
  roofClimber.position.set(0.82, 3.64, 0.65);
  roofClimber.rotation.set(0.12, 0.32, -0.18);
  tagInteractive(roofClimber, {
    type: 'decorToast',
    message: '🍪 调皮的小姜饼人爬到糖霜屋顶上啦：“哇，从这里看整个圣诞小镇好漂亮！”'
  });
  group.add(roofClimber);
  const doorHelper = createGingerbreadPerson({
    scale: 0.68,
    cookieMat: warmBuddyCookieMat,
    icingMat,
    expression: 'happy'
  });
  doorHelper.position.set(-0.62, 0.34, 1.05);
  doorHelper.rotation.y = 0.75;
  group.add(doorHelper);
  const bigGreeter = createGingerbreadPerson({
    scale: 1.04, // Bigger hero gingerbread man!
    cookieMat: warmBuddyCookieMat,
    icingMat,
    expression: 'grin' // Exact Image-3 signature grin!
  });
  const sideFriendL = createGingerbreadPerson({
    scale: 0.74,
    cookieMat: warmBuddyCookieMat,
    icingMat,
    expression: 'giggle'
  });
  const sideFriendR = createGingerbreadPerson({
    scale: 0.74,
    cookieMat: warmBuddyCookieMat,
    icingMat,
    expression: 'wink'
  });
  const trio = [
    {
      mesh: sideFriendL,
      insidePos: new THREE.Vector3(-0.98, 0.34, 0.52),
      insideRot: 0.25,
      outsidePos: new THREE.Vector3(-1.02, 0.26, 2.92),
      delay: 0.14
    },
    {
      mesh: bigGreeter,
      insidePos: new THREE.Vector3(0, 0.34, 0.15),
      insideRot: 0,
      outsidePos: new THREE.Vector3(0, 0.26, 3.05),
      delay: 0.0
    },
    {
      mesh: sideFriendR,
      insidePos: new THREE.Vector3(0.98, 0.34, 0.52),
      insideRot: -0.25,
      outsidePos: new THREE.Vector3(1.02, 0.26, 2.92),
      delay: 0.22
    }
  ];
  trio.forEach((b) => {
    b.mesh.position.copy(b.insidePos);
    b.mesh.rotation.y = b.insideRot;
    tagInteractive(b.mesh, {
      type: 'gingerbreadGreeter',
      label: '🍪 大号姜饼人与小伙伴（点击挥手喊 Hello！双击大门可全部回屋）'
    });
    group.add(b.mesh);
  });
  if (haloTexture) {
    const porchLight = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTexture,
        color: 0xffd280,
        transparent: true,
        opacity: 0.55,
        depthWrite: false
      })
    );
    porchLight.scale.set(1.6, 1.6, 1);
    porchLight.position.set(0, 2.1, 1.78);
    group.add(porchLight);
  }
  {
    const mb = new THREE.Group();
    mb.position.set(-1.58, 0.06, 2.55);
    mb.rotation.y = 0.25;
    const sageMintMat = new THREE.MeshStandardMaterial({ color: 0xa6c2b7, roughness: 0.46, metalness: 0.18 });
    const sageDarkMat = new THREE.MeshStandardMaterial({ color: 0x7b9b8e, roughness: 0.5, metalness: 0.22 });
    const mc = document.createElement('canvas');
    mc.width = 256;
    mc.height = 256;
    const mctx = mc.getContext('2d');
    mctx.fillStyle = '#b4cdc2';
    mctx.fillRect(0, 0, 256, 256);
    mctx.strokeStyle = '#6f8f82';
    mctx.lineWidth = 8;
    mctx.strokeRect(6, 6, 244, 244);
    mctx.strokeStyle = '#c99742';
    mctx.lineWidth = 5;
    mctx.beginPath();
    mctx.moveTo(46, 54);
    mctx.bezierCurveTo(75, 70, 118, 22, 128, 48);
    mctx.bezierCurveTo(138, 22, 181, 70, 210, 54);
    mctx.stroke();
    mctx.fillStyle = '#121514';
    mctx.fillRect(46, 74, 164, 28);
    mctx.fillStyle = '#9e1c24';
    mctx.textAlign = 'center';
    mctx.textBaseline = 'middle';
    mctx.font = 'italic bold 44px Georgia, "Times New Roman", serif';
    mctx.fillText('Merry', 128, 148);
    mctx.font = 'italic bold 40px Georgia, "Times New Roman", serif';
    mctx.fillText('Christmas', 128, 198);
    const drawFlake = (fx, fy, r) => {
      mctx.strokeStyle = '#ffffff';
      mctx.lineWidth = 2.4;
      for (let k = 0; k < 3; k++) {
        const a = (k * Math.PI) / 3;
        mctx.beginPath();
        mctx.moveTo(fx - Math.cos(a) * r, fy - Math.sin(a) * r);
        mctx.lineTo(fx + Math.cos(a) * r, fy + Math.sin(a) * r);
        mctx.stroke();
      }
    };
    drawFlake(34, 146, 11);
    drawFlake(222, 142, 12);
    drawFlake(192, 232, 9);
    mctx.fillStyle = '#d4a24c';
    [
      [48, 124], [218, 174], [32, 222], [224, 230]
    ].forEach(([sx, sy]) => {
      mctx.beginPath();
      mctx.arc(sx, sy, 3.8, 0, Math.PI * 2);
      mctx.fill();
    });
    const mailboxFaceTex = new THREE.CanvasTexture(mc);
    mailboxFaceTex.colorSpace = THREE.SRGBColorSpace;
    const mailboxFaceMat = new THREE.MeshStandardMaterial({ map: mailboxFaceTex, roughness: 0.42, metalness: 0.12 });
    const base1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.07, 20), sageMintMat);
    base1.position.y = 0.035;
    const base2 = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.06, 18), sageDarkMat);
    base2.position.y = 0.095;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.062, 0.86, 14), sageMintMat);
    stem.position.y = 0.55;
    stem.castShadow = true;
    [0.2, 0.3, 0.88].forEach((ry) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.022, 8, 16), sageDarkMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.y = ry;
      mb.add(ring);
    });
    const archShape = new THREE.Shape();
    archShape.moveTo(-0.26, 0);
    archShape.lineTo(0.26, 0);
    archShape.lineTo(0.26, 0.32);
    archShape.absarc(0, 0.32, 0.26, 0, Math.PI, false);
    archShape.closePath();
    const headGeo = new THREE.ExtrudeGeometry(archShape, {
      depth: 0.24,
      bevelEnabled: true,
      bevelThickness: 0.02,
      bevelSize: 0.015,
      bevelSegments: 2
    });
    headGeo.translate(0, 0, -0.12);
    const headMesh = new THREE.Mesh(headGeo, sageMintMat);
    headMesh.position.y = 0.96;
    headMesh.castShadow = true;
    const frontPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.44), mailboxFaceMat);
    frontPlate.position.set(0, 1.22, 0.145);
    mb.add(base1, base2, stem, headMesh, frontPlate);
    tagInteractive(mb, {
      type: 'decorToast',
      message: '📮 复古薄荷绿「Merry Christmas」圣诞邮筒：已替你投递了一封写给圣诞老人的心愿信！'
    });
    group.add(mb);
  }
  const state = {
    doorOpen: false,
    doorAngle: 0,
    greeterProgress: 0,
    waveTimer: 0,
    greetingCount: 0
  };
  function toggleDoorAndGreet(onGreetCallback) {
    state.doorOpen = !state.doorOpen;
    if (state.doorOpen) {
      state.waveTimer = 6.0;
      state.greetingCount += 1;
      if (onGreetCallback) onGreetCallback(true, state.greetingCount);
    } else {
      state.waveTimer = 0;
      if (onGreetCallback) onGreetCallback(false, state.greetingCount);
    }
  }
  function waveNow(onGreetCallback) {
    if (!state.doorOpen) {
      toggleDoorAndGreet(onGreetCallback);
      return;
    }
    state.waveTimer = 4.5;
    state.greetingCount += 1;
    if (onGreetCallback) onGreetCallback(true, state.greetingCount);
  }
  const doorThreshold = new THREE.Vector3(0, 0.34, 1.15);
  const porchStep = new THREE.Vector3(0, 0.28, 2.2);
  mergeStaticMeshes(group, [
    doorPivot,
    windowPeeker,
    roofClimber,
    doorHelper,
    ...indoorParty.map((p) => p.mesh),
    ...trio.map((b) => b.mesh)
  ]);
  function update(dt, elapsed) {
    for (const p of indoorParty) {
      p.mesh.position.y = p.baseY + Math.abs(Math.sin(elapsed * 3.4 + p.phase)) * 0.08;
      p.mesh.userData.rightArm.rotation.z = 0.6 + Math.sin(elapsed * 5 + p.phase) * 0.45;
      p.mesh.userData.leftArm.rotation.z = -0.5 - Math.cos(elapsed * 4 + p.phase) * 0.3;
    }
    windowPeeker.rotation.y = Math.PI / 2 + Math.sin(elapsed * 1.8) * 0.25;
    windowPeeker.userData.leftArm.rotation.z = -1.1;
    windowPeeker.userData.rightArm.rotation.z = 1.1;
    roofClimber.userData.rightArm.rotation.z = 0.85 + Math.sin(elapsed * 6.0) * 0.28;
    roofClimber.userData.leftArm.rotation.z = -0.35 + Math.sin(elapsed * 3) * 0.12;
    roofClimber.position.y = 3.64 + Math.abs(Math.sin(elapsed * 3.2)) * 0.05;
    roofClimber.rotation.z = -0.18 + Math.sin(elapsed * 3.2) * 0.08;
    doorHelper.userData.rightArm.rotation.z = state.doorOpen ? 0.95 : 0.45;
    const targetDoor = state.doorOpen || state.greeterProgress > 0.18 ? -1.68 : 0;
    state.doorAngle += (targetDoor - state.doorAngle) * Math.min(1, dt * 6);
    doorPivot.rotation.y = state.doorAngle;
    const targetProg = state.doorOpen ? 1 : 0;
    state.greeterProgress += (targetProg - state.greeterProgress) * Math.min(1, dt * 1.65);
    trio.forEach((b, idx) => {
      const raw = state.greeterProgress;
      const p = THREE.MathUtils.clamp((raw - b.delay * (1 - raw)) / (1 - b.delay * 0.5), 0, 1);
      if (p <= 0.04) {
        b.mesh.position.copy(b.insidePos);
        b.mesh.position.y += Math.abs(Math.sin(elapsed * 3.1 + idx * 1.2)) * 0.07;
        b.mesh.rotation.y = b.insideRot;
        b.mesh.userData.rightArm.rotation.z = 0.2 + Math.sin(elapsed * 4 + idx) * 0.3;
        b.mesh.userData.leftArm.rotation.z = -0.2;
      } else if (p < 0.35) {
        const k = (p - 0.04) / 0.31;
        b.mesh.position.lerpVectors(b.insidePos, doorThreshold, k);
        b.mesh.position.y += Math.abs(Math.sin(k * Math.PI * 2)) * 0.06;
        b.mesh.rotation.y = THREE.MathUtils.lerp(b.insideRot, 0, k);
      } else if (p < 0.65) {
        const k = (p - 0.35) / 0.3;
        b.mesh.position.lerpVectors(doorThreshold, porchStep, k);
        b.mesh.position.y += Math.abs(Math.sin(k * Math.PI * 2)) * 0.07;
        b.mesh.rotation.y = 0;
      } else {
        const k = (p - 0.65) / 0.35;
        b.mesh.position.lerpVectors(porchStep, b.outsidePos, k);
        b.mesh.position.y += Math.abs(Math.sin(k * Math.PI * 2)) * 0.06;
        b.mesh.rotation.y = 0;
      }
      if (state.doorOpen && p > 0.86) {
        const waveAmp = state.waveTimer > 0 ? 0.32 : 0.18;
        const waveSpeed = state.waveTimer > 0 ? 7.5 : 3.6;
        b.mesh.userData.rightArm.rotation.z = 0.82 + Math.sin(elapsed * waveSpeed + idx * 0.5) * waveAmp;
        b.mesh.userData.leftArm.rotation.z = -0.72 - Math.cos(elapsed * waveSpeed + idx * 0.5) * (waveAmp * 0.85);
        const swayPhase = elapsed * 4.4 + idx * 0.85;
        b.mesh.rotation.z = Math.sin(swayPhase) * 0.15;
        b.mesh.rotation.y = Math.sin(swayPhase * 0.5) * 0.12;
        b.mesh.position.y = b.outsidePos.y + Math.abs(Math.sin(swayPhase)) * 0.085;
      } else if (p > 0.04) {
        b.mesh.rotation.z = Math.sin(elapsed * 9 + idx) * 0.07;
        b.mesh.userData.rightArm.rotation.z = Math.sin(elapsed * 7 + idx) * 0.22;
        b.mesh.userData.leftArm.rotation.z = -Math.sin(elapsed * 7 + idx) * 0.22;
      } else {
        b.mesh.rotation.z = Math.sin(elapsed * 3.1 + idx * 1.2) * 0.06;
      }
    });
    if (state.waveTimer > 0) state.waveTimer = Math.max(0, state.waveTimer - dt);
  }
  return {
    group,
    doorPivot,
    greeter: bigGreeter,
    state,
    toggleDoorAndGreet,
    waveNow,
    update
  };
}
  return { createGingerbreadHouse };
})();
const __mod_10 = (() => {
const { createFairyPineTree, tagInteractive } = __mod_3;
const { createTweedFabricTexture } = __mod_1;
const CAROL_CHARACTER_PROFILES = {
  scrooge: {
    icon: '🎩',
    name: '埃比尼泽·斯克鲁奇',
    subtitle: 'Ebenezer Scrooge · 伦敦老守财奴 → 暖心圣诞爷爷',
    bio: '一位脾气古怪、整日守着账本与金币的维多利亚老先生。他起初讨厌圣诞节，觉得一切温暖与祝福都是“胡说八道”。',
    deeds: [
      '在寒风凛冽的平安夜，他拒绝给穷人捐款，只顾在账桌前清点冰冷的金币。',
      '一夜之间跟随过去、现在、未来三位圣诞之灵穿越时光，看清了孤独贪婪的结局。',
      '圣诞清晨幡然醒悟！他买下最大的火鸡送给鲍勃一家，慷慨捐助穷人，变成全城最懂得分享与爱的老人。'
    ]
  },
  past: {
    icon: '🔮',
    name: '过去之灵',
    subtitle: 'Ghost of Christmas Past · 澄澈镂空水晶之灵',
    bio: '通体如纯净水晶球般透明、内心空灵澄澈的时间精灵，象征着尘封却永不褪色的纯真记忆。',
    deeds: [
      '在午夜钟声敲响时轻轻唤醒斯克鲁奇，牵起他的手飞越白雪皑皑的时光长河。',
      '带他重回孤独的寄宿学校、热闹的学徒舞会，以及当年为了金钱而错过的挚爱。',
      '用柔和的记忆之光融化了斯克鲁奇冰封多年的心墙，让他第一次流下怀念的泪水。'
    ]
  },
  present: {
    icon: '❄️',
    name: '现在之灵',
    subtitle: 'Ghost of Christmas Present · 落雪冰晶之灵',
    bio: '半透明的冰晶身躯里飘落着细碎温柔的冬雪，头戴冬青花环、手举暖光火炬，代表着当下的团圆与丰饶。',
    deeds: [
      '带斯克鲁奇走进灯火通明的伦敦街头，感受每个平凡家庭在雪夜里的欢声笑语。',
      '领他悄悄望向书记员鲍勃简陋却满是爱意的小屋，看见体弱却乐观的小蒂姆高举酒杯祝福大家。',
      '用体内纷飞的雪花与火炬的暖意告诉斯克鲁奇：珍惜此刻身边的人，就是最珍贵的财富。'
    ]
  },
  future: {
    icon: '✨',
    name: '未来之灵',
    subtitle: 'Ghost of Christmas Yet to Come · 星光幽影水晶之灵',
    bio: '身披半透明深蓝幽影水晶长袍、体内闪烁着点点神秘星光的沉默使者，象征着尚未定型却充满警示的未来。',
    deeds: [
      '一言不发地伸出星光袖袍，领着斯克鲁奇穿过寂静冷清的未来冬夜。',
      '向他展示了一块无人探望的冰冷墓碑，以及如果继续冷酷下去将面临的孤寂结局。',
      '在斯克鲁奇跪地痛哭、立誓改过自新之时，化作点点星光消散，把改写命运的权利交还给他。'
    ]
  },
  tinytim: {
    icon: '🧣',
    name: '鲍勃与小蒂姆',
    subtitle: 'Bob Cratchit & Tiny Tim · 温暖善良的克莱奇特父子',
    bio: '鲍勃是斯克鲁奇手下勤恳温和的书记员；儿子小蒂姆虽然拄着小木拐杖、身体虚弱，却拥有全镇最纯净灿烂的笑容。',
    deeds: [
      '即便家境清贫，父子俩依然用满桌热气腾腾的圣诞布丁和笑声点亮了小小的家。',
      '在圣诞晚餐上，小蒂姆笑着说出那句经典祝福：“愿上帝保佑我们每一个人！”',
      '他们真挚的善良深深打动了斯克鲁奇，最终迎来了斯克鲁奇送来的丰盛礼物与精心照料，小蒂姆也重获健康。'
    ]
  }
};
const CAROL_ACT_NARRATIONS = [
  {
    act: 0,
    title: '第一幕 · 冰冷账本与平安夜',
    shortLabel: '💰 第一幕：寒夜里守着账本与金币的斯克鲁奇',
    narration:
      '很久很久以前，在一个飘着细雪的平安夜，老守财奴斯克鲁奇正弯着腰守在账桌前数着金币。他觉得圣诞节不过是浪费时间，却不知道，一场神奇的雪夜旅程即将开始。'
  },
  {
    act: 1,
    title: '第二幕 · 镂空水晶的过去之灵',
    shortLabel: '🔮 第二幕：水晶过去之灵点亮童年圣诞树的回忆',
    narration:
      '叮咚！澄澈透明的过去之灵飘然而至。她像一颗空灵的水晶球，轻轻点亮了童年那棵温暖的圣诞树，让斯克鲁奇重新想起了曾经爱笑、也渴望被爱的自己。'
  },
  {
    act: 2,
    title: '第三幕 · 漫天落雪的现在之灵',
    shortLabel: '❄️ 第三幕：落雪现在之灵带来丰盛餐桌与小蒂姆的笑声',
    narration:
      '接着，体内飘落着小雪花的现在之灵举起金色火炬，带他来到热气腾腾的圣诞餐桌旁。拄着拐杖的小蒂姆开心地跳着、笑着祝福每一个人，温暖瞬间包围了整个房间。'
  },
  {
    act: 3,
    title: '第四幕 · 闪烁星光的未来之灵',
    shortLabel: '✨ 第四幕：星光未来之灵指引冰冷结局，斯克鲁奇醒悟',
    narration:
      '夜色沉静下来，体内闪烁着点点星光的未来之灵悄然现身。他静静指向雪地里孤单的石碑，斯克鲁奇终于明白，只有爱与分享才能温暖人心，他发誓一定要改变！'
  },
  {
    act: 4,
    title: '第五幕 · 清晨重生与圣诞礼物',
    shortLabel: '🎁 第五幕：清晨重生！送上大礼物与大家一起欢呼',
    narration:
      '圣诞节的阳光洒满小镇！斯克鲁奇高兴地抱起大大的红礼盒跑出门来，和小蒂姆、鲍勃还有三位圣诞之灵一起欢呼起舞。祝大家圣诞快乐，温暖常伴身旁！'
  }
];
/**
 * Builds the 5 iconic characters from "A Christmas Carol" with distinct
 * fairy-tale silhouettes and returns both the character groups and an
 * interactive 3D mini-play controller that physically acts out the story.
 */
function createCarolCastAndPlay({
  haloTexture,
  includeTinytim = true,
  scale = 1,
  onInteract = null
} = {}) {
  const stage = new THREE.Group();
  stage.scale.setScalar(scale);
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf7cbb0, roughness: 0.72 });
  const rosyNoseMat = new THREE.MeshStandardMaterial({ color: 0xe87368, roughness: 0.65 });
  const eyeWhiteMat = new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.3 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x181518, roughness: 0.25 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd564, metalness: 0.82, roughness: 0.22 });
  const whiteSockMat = new THREE.MeshStandardMaterial({ color: 0xf6f0e4, roughness: 0.88 });
  const whiteFurMat = new THREE.MeshStandardMaterial({ color: 0xfff8f0, roughness: 0.92 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x1d191a, roughness: 0.42 });
  const tweedDarkMat = new THREE.MeshStandardMaterial({
    map: createTweedFabricTexture('#252834', '#bfc5d0', '#484d5e'),
    roughness: 0.88
  });
  const tweedBrownMat = new THREE.MeshStandardMaterial({
    map: createTweedFabricTexture('#5a3b26', '#c9a684', '#3b2416'),
    roughness: 0.88
  });
  const tweedEmeraldMat = new THREE.MeshStandardMaterial({
    map: createTweedFabricTexture('#195838', '#529c72', '#0f3822'),
    roughness: 0.85
  });
  const denimTrouserMat = new THREE.MeshStandardMaterial({
    map: createTweedFabricTexture('#303848', '#68748a', '#212734'),
    roughness: 0.9
  });
  const actors = {};
  /**
   * Handcrafted stop-motion puppet face builder (expressive big white eyes with dark pupils,
   * prominent rosy clay nose, sculpted ears, curly wool hair tufts, optional thick glasses & shaggy beard).
   */
  function addPuppetHead(parent, y, {
    glasses = false,
    hairColor = 0x5c3a24,
    beardColor = null,
    noseScale = 1.0,
    headScale = 1.0
  } = {}) {
    const hGroup = new THREE.Group();
    hGroup.position.y = y;
    hGroup.scale.setScalar(headScale);
    const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 14), skinMat);
    cranium.scale.set(0.92, 1.15, 0.94);
    hGroup.add(cranium);
    [-0.125, 0.125].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), skinMat);
      ear.scale.set(0.6, 1.15, 0.8);
      ear.position.set(ex, 0.0, 0.0);
      hGroup.add(ear);
    });
    const browMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.9 });
    [-1, 1].forEach((side) => {
      const ex = side * 0.044;
      const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.028, 12, 10), eyeWhiteMat);
      sclera.scale.set(1, 1.12, 0.65);
      sclera.position.set(ex, 0.036, 0.112);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.013, 8, 8), eyeMat);
      pupil.position.set(ex, 0.036, 0.132);
      const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.012, 0.042, 4, 8), browMat);
      brow.rotation.z = Math.PI / 2 + side * -0.18;
      brow.position.set(ex, 0.075, 0.118);
      hGroup.add(sclera, pupil, brow);
      if (glasses) {
        const rim = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.008, 6, 14), bootMat);
        rim.position.set(ex, 0.036, 0.13);
        hGroup.add(rim);
      }
    });
    if (glasses) {
      const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.01, 0.01), bootMat);
      bridge.position.set(0, 0.038, 0.132);
      hGroup.add(bridge);
    }
    const nose = new THREE.Mesh(new THREE.CapsuleGeometry(0.028 * noseScale, 0.045 * noseScale, 8, 12), rosyNoseMat);
    nose.rotation.x = 0.25;
    nose.position.set(0, -0.005, 0.138);
    hGroup.add(nose);
    const hairMat = new THREE.MeshStandardMaterial({ color: hairColor, roughness: 0.95 });
    [-1, 1].forEach((side) => {
      for (let t = 0; t < 4; t++) {
        const tuft = new THREE.Mesh(new THREE.SphereGeometry(0.038 + (t % 2) * 0.012, 8, 8), hairMat);
        tuft.position.set(side * (0.125 + (t % 2) * 0.032), 0.05 - t * 0.035, -0.02 + (t % 3) * 0.025);
        hGroup.add(tuft);
      }
    });
    if (beardColor !== null) {
      const bMat = new THREE.MeshStandardMaterial({ color: beardColor, roughness: 0.95 });
      for (let k = -2; k <= 2; k++) {
        const puff = new THREE.Mesh(new THREE.SphereGeometry(0.044 - Math.abs(k) * 0.004, 8, 8), bMat);
        puff.position.set(k * 0.038, -0.075 - (2 - Math.abs(k)) * 0.02, 0.095 - Math.abs(k) * 0.015);
        hGroup.add(puff);
      }
      const chinBeard = new THREE.Mesh(new THREE.ConeGeometry(0.088, 0.17, 10), bMat);
      chinBeard.rotation.x = Math.PI;
      chinBeard.position.set(0, -0.15, 0.075);
      hGroup.add(chinBeard);
    }
    parent.add(hGroup);
    return hGroup;
  }
  /**
   * Builds slender puppet legs with rolled trouser cuffs, white knitted socks & laced ankle boots!
   */
  function addPuppetLegs(parent, trouserMat, scale = 1.0) {
    const legs = new THREE.Group();
    legs.scale.setScalar(scale);
    [-0.078, 0.078].forEach((lx) => {
      const bootSole = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.035, 0.165), bootMat);
      bootSole.position.set(lx, 0.018, 0.03);
      const bootUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.052, 0.13, 10), bootMat);
      bootUpper.position.set(lx, 0.095, 0.005);
      const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.038, 0.12, 10), whiteSockMat);
      sock.position.set(lx, 0.2, 0);
      const trouser = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.054, 0.24, 10), trouserMat);
      trouser.position.set(lx, 0.37, 0);
      const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.018, 6, 12), trouserMat);
      cuff.rotation.x = Math.PI / 2;
      cuff.position.set(lx, 0.255, 0);
      legs.add(bootSole, bootUpper, sock, trouser, cuff);
    });
    parent.add(legs);
  }
  {
    const fig = new THREE.Group();
    const vestMat = new THREE.MeshStandardMaterial({ color: 0x5c222a, roughness: 0.72 });
    addPuppetLegs(fig, denimTrouserMat, 1.0);
    const coatSkirt = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.22, 0.34, 14), tweedDarkMat);
    coatSkirt.position.y = 0.56;
    coatSkirt.castShadow = true;
    const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.14, 0.32, 14), tweedDarkMat);
    torso.position.y = 0.84;
    torso.castShadow = true;
    const waistcoat = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.28, 0.06), vestMat);
    waistcoat.position.set(0, 0.83, 0.13);
    [-1, 1].forEach((side) => {
      const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.24, 0.03), tweedDarkMat);
      lapel.position.set(side * 0.095, 0.88, 0.148);
      lapel.rotation.z = side * -0.26;
      fig.add(lapel);
    });
    for (let b = 0; b < 3; b++) {
      const btn = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 6), goldMat);
      btn.position.set(0, 0.75 + b * 0.075, 0.165);
      fig.add(btn);
    }
    const scarfMat = new THREE.MeshStandardMaterial({ color: 0xb82832, roughness: 0.85 });
    const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.036, 8, 14), scarfMat);
    scarfRing.rotation.x = Math.PI / 2;
    scarfRing.position.y = 1.0;
    const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.28, 0.032), scarfMat);
    scarfTail.position.set(-0.08, 0.84, 0.165);
    scarfTail.rotation.z = 0.12;
    const leftArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.24, 6, 10), tweedDarkMat);
    leftArm.position.set(-0.205, 0.8, 0.02);
    leftArm.rotation.z = 0.22;
    const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), skinMat);
    leftHand.position.set(-0.235, 0.63, 0.04);
    addPuppetHead(fig, 1.15, {
      glasses: true,
      hairColor: 0x9aa0aa,
      beardColor: 0x9aa0aa,
      noseScale: 1.18
    });
    const hatMat = new THREE.MeshStandardMaterial({ color: 0x171924, roughness: 0.62 });
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.028, 16), hatMat);
    brim.position.y = 1.29;
    const topHat = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.125, 0.27, 16), hatMat);
    topHat.position.y = 1.43;
    const hatRibbon = new THREE.Mesh(new THREE.CylinderGeometry(0.132, 0.13, 0.042, 16), scarfMat);
    hatRibbon.position.y = 1.33;
    const armPivot = new THREE.Group();
    armPivot.position.set(0.205, 0.92, 0);
    const rightArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.24, 6, 10), tweedDarkMat);
    rightArm.position.set(0.03, -0.12, 0.06);
    rightArm.rotation.x = -0.45;
    const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), skinMat);
    rightHand.position.set(0.04, -0.24, 0.14);
    const lanternFrame = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.055, 0.16, 6), goldMat);
    lanternFrame.position.set(0.05, -0.36, 0.16);
    const lanternGlow = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xffe594, emissive: 0xffbc42, emissiveIntensity: 1.8 })
    );
    lanternGlow.position.set(0.05, -0.36, 0.16);
    armPivot.add(rightArm, rightHand, lanternFrame, lanternGlow);
    const giftProp = new THREE.Group();
    const gBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.26, 0.24, 0.26),
      new THREE.MeshStandardMaterial({ color: 0xd9353c, roughness: 0.42 })
    );
    const gRib1 = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.25, 0.05), goldMat);
    const gRib2 = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.25, 0.28), goldMat);
    giftProp.add(gBox, gRib1, gRib2);
    giftProp.position.set(0, 0.72, 0.28);
    giftProp.visible = false;
    fig.add(coatSkirt, torso, waistcoat, scarfRing, scarfTail, leftArm, leftHand, brim, topHat, hatRibbon, armPivot, giftProp);
    fig.userData.armPivot = armPivot;
    fig.userData.giftProp = giftProp;
    actors.scrooge = fig;
    stage.add(fig);
  }
  {
    const fig = new THREE.Group();
    const hollowCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xeaf6ff,
      emissive: 0x99d6ff,
      emissiveIntensity: 0.22,
      roughness: 0.05,
      metalness: 0.14,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04
    });
    const crystalRimMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      emissive: 0xd9f2ff,
      emissiveIntensity: 0.5,
      roughness: 0.06,
      metalness: 0.25,
      transparent: true,
      opacity: 0.62,
      depthWrite: false
    });
    const crystalHead = new THREE.Mesh(new THREE.SphereGeometry(0.165, 24, 20), hollowCrystalMat);
    crystalHead.position.y = 1.1;
    const crystalSkirt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.28, 0.68, 22, 1, true),
      hollowCrystalMat
    );
    crystalSkirt.position.y = 0.36;
    const crystalHem = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.012, 8, 24), crystalRimMat);
    crystalHem.rotation.x = Math.PI / 2;
    crystalHem.position.y = 0.02;
    const crystalBodice = new THREE.Mesh(
      new THREE.CylinderGeometry(0.135, 0.115, 0.34, 20, 1, true),
      hollowCrystalMat
    );
    crystalBodice.position.y = 0.82;
    const crystalWaist = new THREE.Mesh(new THREE.TorusGeometry(0.118, 0.014, 8, 20), crystalRimMat);
    crystalWaist.rotation.x = Math.PI / 2;
    crystalWaist.position.y = 0.68;
    [-1, 1].forEach((side) => {
      const sleeve = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.055, 0.28, 12, 1, true),
        hollowCrystalMat
      );
      sleeve.position.set(side * 0.19, 0.82, 0.05);
      sleeve.rotation.z = side * -0.45;
      sleeve.rotation.x = -0.32;
      fig.add(sleeve);
    });
    const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.011, 8, 20), crystalRimMat);
    crownRing.rotation.x = Math.PI / 2;
    crownRing.position.y = 1.32;
    fig.add(crystalHead, crystalSkirt, crystalHem, crystalBodice, crystalWaist, crownRing);
    if (haloTexture) {
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTexture,
          color: 0xdff4ff,
          transparent: true,
          opacity: 0.42,
          depthWrite: false
        })
      );
      halo.scale.set(0.95, 0.95, 1);
      halo.position.y = 1.1;
      fig.add(halo);
    }
    actors.past = fig;
    stage.add(fig);
  }
  let presentSnowPoints = null;
  let presentSnowMeta = null;
  {
    const fig = new THREE.Group();
    const presentGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xbaf0de,
      emissive: 0x3da888,
      emissiveIntensity: 0.24,
      roughness: 0.12,
      metalness: 0.12,
      transparent: true,
      opacity: 0.44,
      depthWrite: false,
      clearcoat: 0.95
    });
    const frostTrimMat = new THREE.MeshPhysicalMaterial({
      color: 0xf0fbff,
      emissive: 0xbceeff,
      emissiveIntensity: 0.25,
      roughness: 0.28,
      transparent: true,
      opacity: 0.62,
      depthWrite: false
    });
    const robeLower = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.32, 0.62, 20), presentGlassMat);
    robeLower.position.y = 0.31;
    const furHem = new THREE.Mesh(new THREE.TorusGeometry(0.315, 0.032, 8, 22), frostTrimMat);
    furHem.rotation.x = Math.PI / 2;
    furHem.position.y = 0.04;
    const chest = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 16), presentGlassMat);
    chest.scale.set(1.06, 1.15, 0.96);
    chest.position.y = 0.72;
    const furCollar = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.042, 8, 18), frostTrimMat);
    furCollar.rotation.x = Math.PI / 2;
    furCollar.position.y = 0.96;
    const headSphere = new THREE.Mesh(new THREE.SphereGeometry(0.155, 18, 16), presentGlassMat);
    headSphere.position.y = 1.14;
    const lArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.24, 6, 10), presentGlassMat);
    lArm.position.set(-0.27, 0.74, 0.03);
    lArm.rotation.z = 0.28;
    const rArm = new THREE.Mesh(new THREE.CapsuleGeometry(0.052, 0.24, 6, 10), presentGlassMat);
    rArm.position.set(0.27, 0.86, 0.06);
    rArm.rotation.z = -0.85;
    const torch = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.32, 10), goldMat);
    torch.rotation.x = Math.PI;
    torch.position.set(0.39, 1.06, 0.12);
    const torchFlame = new THREE.Mesh(
      new THREE.SphereGeometry(0.072, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xffe47a, emissive: 0xffa630, emissiveIntensity: 2.0 })
    );
    torchFlame.scale.y = 1.4;
    torchFlame.position.set(0.39, 1.25, 0.12);
    const hollyCrown = new THREE.Mesh(
      new THREE.TorusGeometry(0.145, 0.026, 8, 18),
      new THREE.MeshStandardMaterial({ color: 0x39b872, transparent: true, opacity: 0.78, roughness: 0.35 })
    );
    hollyCrown.rotation.x = Math.PI / 2;
    hollyCrown.position.y = 1.28;
    for (let b = 0; b < 5; b++) {
      const ba = (b / 5) * Math.PI * 2;
      const berry = new THREE.Mesh(
        new THREE.SphereGeometry(0.02, 6, 6),
        new THREE.MeshStandardMaterial({ color: 0xe63946, emissive: 0x7a121a, emissiveIntensity: 0.4 })
      );
      berry.position.set(Math.cos(ba) * 0.15, 1.29, Math.sin(ba) * 0.15);
      fig.add(berry);
    }
    const snowCount = 72;
    const snowPos = new Float32Array(snowCount * 3);
    presentSnowMeta = [];
    for (let i = 0; i < snowCount; i++) {
      const y = 0.08 + Math.random() * 1.12;
      const maxR = y > 0.96 ? 0.11 : y > 0.56 ? 0.19 : 0.14 + (1 - y / 0.62) * 0.13;
      const r = Math.random() * maxR;
      const a = Math.random() * Math.PI * 2;
      snowPos[i * 3] = Math.cos(a) * r;
      snowPos[i * 3 + 1] = y;
      snowPos[i * 3 + 2] = Math.sin(a) * r;
      presentSnowMeta.push({
        baseAngle: a,
        radius: r,
        speed: 0.16 + Math.random() * 0.22,
        sway: 0.8 + Math.random() * 1.6,
        phase: Math.random() * Math.PI * 2
      });
    }
    const snowGeo = new THREE.BufferGeometry();
    snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPos, 3));
    const snowMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.042,
      transparent: true,
      opacity: 0.95,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    presentSnowPoints = new THREE.Points(snowGeo, snowMat);
    fig.add(presentSnowPoints);
    fig.add(robeLower, furHem, chest, furCollar, headSphere, lArm, rArm, torch, torchFlame, hollyCrown);
    actors.present = fig;
    stage.add(fig);
  }
  let futureStarPoints = null;
  let futureStarMeta = null;
  const futureInnerShards = [];
  {
    const fig = new THREE.Group();
    const ghostlyCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x7b92ff,
      emissive: 0x2a3a96,
      emissiveIntensity: 0.42,
      roughness: 0.07,
      metalness: 0.18,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05
    });
    const lowerCloak = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.31, 0.78, 20), ghostlyCrystalMat);
    lowerCloak.position.y = 0.4;
    const shoulderMantle = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.46, 20), ghostlyCrystalMat);
    shoulderMantle.position.y = 0.92;
    const hoodOuter = new THREE.Mesh(new THREE.SphereGeometry(0.175, 18, 16), ghostlyCrystalMat);
    hoodOuter.scale.set(1, 1.18, 1.18);
    hoodOuter.position.set(0, 1.17, -0.02);
    const spiritEyeMat = new THREE.MeshStandardMaterial({
      color: 0xc8e8ff,
      emissive: 0x7ec4ff,
      emissiveIntensity: 2.2
    });
    [-0.038, 0.038].forEach((ex) => {
      const se = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), spiritEyeMat);
      se.position.set(ex, 1.16, 0.135);
      fig.add(se);
    });
    const pointSleeve = new THREE.Mesh(new THREE.ConeGeometry(0.088, 0.4, 14), ghostlyCrystalMat);
    pointSleeve.rotation.x = Math.PI / 2 - 0.15;
    pointSleeve.position.set(-0.18, 0.88, 0.16);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.058, 12, 12), spiritEyeMat);
    orb.position.set(-0.22, 0.88, 0.35);
    const starCount = 64;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    futureStarMeta = [];
    const palette = [
      new THREE.Color(0xfff1a8),
      new THREE.Color(0x9be2ff),
      new THREE.Color(0xd7b8ff),
      new THREE.Color(0xffffff)
    ];
    for (let i = 0; i < starCount; i++) {
      const y = 0.12 + Math.random() * 1.12;
      const maxR = y > 1.0 ? 0.1 : y > 0.72 ? 0.16 : 0.12 + (1 - y / 0.78) * 0.13;
      const r = Math.random() * maxR;
      const a = Math.random() * Math.PI * 2;
      starPos[i * 3] = Math.cos(a) * r;
      starPos[i * 3 + 1] = y;
      starPos[i * 3 + 2] = Math.sin(a) * r;
      const c = palette[i % palette.length];
      starCol[i * 3] = c.r;
      starCol[i * 3 + 1] = c.g;
      starCol[i * 3 + 2] = c.b;
      futureStarMeta.push({
        baseX: starPos[i * 3],
        baseY: y,
        baseZ: starPos[i * 3 + 2],
        phase: Math.random() * Math.PI * 2,
        speed: 1.0 + Math.random() * 1.8
      });
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
    const starPointsMat = new THREE.PointsMaterial({
      size: 0.048,
      vertexColors: true,
      transparent: true,
      opacity: 0.96,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    futureStarPoints = new THREE.Points(starGeo, starPointsMat);
    fig.add(futureStarPoints);
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0xfff0a6,
      emissive: 0xffe070,
      emissiveIntensity: 2.2,
      roughness: 0.1
    });
    [
      [0, 0.56, 0.02, 0.036],
      [-0.07, 0.78, -0.02, 0.028],
      [0.08, 0.42, 0.05, 0.03],
      [0.02, 0.96, 0.01, 0.025],
      [-0.05, 0.3, -0.04, 0.026]
    ].forEach(([sx, sy, sz, sr], idx) => {
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(sr, 0), shardMat);
      shard.position.set(sx, sy, sz);
      fig.add(shard);
      futureInnerShards.push({ mesh: shard, baseY: sy, phase: idx * 1.4 });
    });
    fig.add(lowerCloak, shoulderMantle, hoodOuter, pointSleeve, orb);
    actors.future = fig;
    stage.add(fig);
  }
  if (includeTinytim) {
    const fig = new THREE.Group();
    const bob = new THREE.Group();
    bob.position.x = -0.2;
    addPuppetLegs(bob, denimTrouserMat, 0.88);
    const bobCoat = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.18, 0.42, 14), tweedBrownMat);
    bobCoat.position.y = 0.62;
    bobCoat.castShadow = true;
    const bobScarf = new THREE.Mesh(
      new THREE.TorusGeometry(0.115, 0.036, 8, 14),
      new THREE.MeshStandardMaterial({ color: 0xd43840, roughness: 0.82 })
    );
    bobScarf.rotation.x = Math.PI / 2;
    bobScarf.position.y = 0.84;
    addPuppetHead(bob, 0.99, { hairColor: 0x5c3a22, beardColor: null, noseScale: 1.05, headScale: 0.92 });
    const bobCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.122, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.5),
      tweedDarkMat
    );
    bobCap.position.y = 1.06;
    const bobArmL = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.2, 6, 8), tweedBrownMat);
    bobArmL.position.set(-0.165, 0.68, 0);
    bobArmL.rotation.z = 0.22;
    const bobArmR = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.2, 6, 8), tweedBrownMat);
    bobArmR.position.set(0.165, 0.64, 0.04);
    bobArmR.rotation.z = -0.35;
    bob.add(bobCoat, bobScarf, bobCap, bobArmL, bobArmR);
    const tim = new THREE.Group();
    tim.position.set(0.24, 0, 0.08);
    addPuppetLegs(tim, denimTrouserMat, 0.62);
    const timCoat = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.135, 0.3, 12), tweedEmeraldMat);
    timCoat.position.y = 0.44;
    timCoat.castShadow = true;
    const timScarf = new THREE.Mesh(
      new THREE.TorusGeometry(0.085, 0.026, 8, 12),
      new THREE.MeshStandardMaterial({ color: 0xf4c85b, roughness: 0.82 })
    );
    timScarf.rotation.x = Math.PI / 2;
    timScarf.position.y = 0.59;
    addPuppetHead(tim, 0.72, { hairColor: 0x7a4e2c, beardColor: null, noseScale: 0.85, headScale: 0.74 });
    const timCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.098, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55),
      new THREE.MeshStandardMaterial({ color: 0xc9353c, roughness: 0.82 })
    );
    timCap.position.y = 0.77;
    const timPom = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), whiteFurMat);
    timPom.position.y = 0.88;
    const crutchStick = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.012, 0.48, 6),
      new THREE.MeshStandardMaterial({ color: 0x8f5932 })
    );
    crutchStick.position.set(0.14, 0.24, 0.02);
    crutchStick.rotation.z = -0.1;
    const crutchTop = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.025, 0.03),
      new THREE.MeshStandardMaterial({ color: 0x6b3e1f })
    );
    crutchTop.position.set(0.12, 0.48, 0.02);
    tim.add(timCoat, timScarf, timCap, timPom, crutchStick, crutchTop);
    fig.add(bob, tim);
    actors.tinytim = fig;
    stage.add(fig);
  }
  const propsGroup = new THREE.Group();
  stage.add(propsGroup);
  const deskProp = new THREE.Group();
  const deskTop = new THREE.Mesh(
    new THREE.BoxGeometry(0.82, 0.08, 0.5),
    new THREE.MeshStandardMaterial({ color: 0x5c3419, roughness: 0.7 })
  );
  deskTop.position.y = 0.55;
  const deskLeg = new THREE.Mesh(
    new THREE.BoxGeometry(0.68, 0.52, 0.38),
    new THREE.MeshStandardMaterial({ color: 0x452510, roughness: 0.8 })
  );
  deskLeg.position.y = 0.26;
  const coins = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.12, 0.14, 12),
    new THREE.MeshStandardMaterial({ color: 0xffd147, metalness: 0.85, roughness: 0.2 })
  );
  coins.position.set(0.18, 0.66, 0.05);
  const ledger = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.05, 0.32),
    new THREE.MeshStandardMaterial({ color: 0xfff3d4 })
  );
  ledger.position.set(-0.15, 0.62, 0);
  deskProp.add(deskLeg, deskTop, coins, ledger);
  deskProp.visible = false;
  propsGroup.add(deskProp);
  const memoryTreeProp = createFairyPineTree({ height: 1.35, radius: 0.48, layers: 3, decorated: true });
  memoryTreeProp.visible = false;
  propsGroup.add(memoryTreeProp);
  const feastProp = new THREE.Group();
  const fTable = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 0.08, 16),
    new THREE.MeshStandardMaterial({ color: 0xfff5e4, roughness: 0.5 })
  );
  fTable.position.y = 0.52;
  const fPed = new THREE.Mesh(
    new THREE.CylinderGeometry(0.1, 0.16, 0.5, 10),
    new THREE.MeshStandardMaterial({ color: 0x6b3e22 })
  );
  fPed.position.y = 0.25;
  const pudding = new THREE.Mesh(
    new THREE.SphereGeometry(0.16, 12, 10),
    new THREE.MeshStandardMaterial({ color: 0x5c2e16, roughness: 0.6 })
  );
  pudding.position.y = 0.64;
  const puddingIcing = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.45),
    new THREE.MeshStandardMaterial({ color: 0xfff8ee })
  );
  puddingIcing.position.y = 0.67;
  feastProp.add(fPed, fTable, pudding, puddingIcing);
  feastProp.visible = false;
  propsGroup.add(feastProp);
  const futureProp = new THREE.Group();
  const stone = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.82, 0.18),
    new THREE.MeshStandardMaterial({ color: 0x454d66, roughness: 0.9 })
  );
  stone.position.y = 0.41;
  const snowTop = new THREE.Mesh(
    new THREE.BoxGeometry(0.58, 0.1, 0.22),
    new THREE.MeshStandardMaterial({ color: 0xdce8ff })
  );
  snowTop.position.y = 0.84;
  futureProp.add(stone, snowTop);
  futureProp.visible = false;
  propsGroup.add(futureProp);
  const spotLight = new THREE.PointLight(0xffd578, 0, 7.5, 1.4);
  spotLight.position.set(0, 2.5, 0.5);
  stage.add(spotLight);
  if (onInteract) {
    Object.entries(actors).forEach(([key, fig]) => {
      tagInteractive(fig, onInteract(key));
    });
  }
  const idleOffsets = {
    scrooge: new THREE.Vector3(-1.45, 0, -0.25),
    past: new THREE.Vector3(-0.75, 0, -0.95),
    present: new THREE.Vector3(0.15, 0, -1.05),
    future: new THREE.Vector3(1.05, 0, -0.82),
    tinytim: new THREE.Vector3(1.42, 0, 0.15)
  };
  const idleRots = {
    scrooge: 0.45,
    past: 0.2,
    present: 0,
    future: -0.25,
    tinytim: -0.5
  };
  Object.entries(actors).forEach(([k, fig]) => {
    fig.position.copy(idleOffsets[k]);
    fig.rotation.y = idleRots[k];
  });
  const ACT_DURATION = 7.8;
  const TOTAL_ACTS = CAROL_ACT_NARRATIONS.length;
  const playState = {
    playing: false,
    timer: 0,
    act: 0,
    onActChange: null,
    onComplete: null
  };
  function startPlay({ onActChange = null, onComplete = null } = {}) {
    playState.playing = true;
    playState.timer = 0;
    playState.act = -1;
    playState.onActChange = onActChange;
    playState.onComplete = onComplete;
  }
  function stopPlay() {
    playState.playing = false;
    deskProp.visible = false;
    memoryTreeProp.visible = false;
    feastProp.visible = false;
    futureProp.visible = false;
    actors.scrooge.userData.giftProp.visible = false;
    spotLight.intensity = 0;
    Object.entries(actors).forEach(([k, fig]) => {
      fig.scale.setScalar(1);
    });
  }
  function setPose(actor, x, y, z, ry) {
    if (!actor) return;
    actor.position.lerp(new THREE.Vector3(x, y, z), 0.12);
    actor.rotation.y += (ry - actor.rotation.y) * 0.12;
  }
  function update(dt, elapsed) {
    if (presentSnowPoints && presentSnowMeta) {
      const posAttr = presentSnowPoints.geometry.attributes.position;
      for (let i = 0; i < presentSnowMeta.length; i++) {
        const m = presentSnowMeta[i];
        let y = posAttr.getY(i) - dt * m.speed;
        if (y < 0.06) y = 1.2;
        const maxR = y > 0.96 ? 0.1 : y > 0.56 ? 0.18 : 0.13 + (1 - y / 0.62) * 0.12;
        const r = Math.min(m.radius, maxR);
        const ang = m.baseAngle + Math.sin(elapsed * m.sway + m.phase) * 0.45;
        posAttr.setXYZ(i, Math.cos(ang) * r, y, Math.sin(ang) * r);
      }
      posAttr.needsUpdate = true;
    }
    if (futureStarPoints && futureStarMeta) {
      const posAttr = futureStarPoints.geometry.attributes.position;
      for (let i = 0; i < futureStarMeta.length; i++) {
        const m = futureStarMeta[i];
        const driftY = Math.sin(elapsed * m.speed + m.phase) * 0.04;
        const driftX = Math.cos(elapsed * (m.speed * 0.7) + m.phase) * 0.018;
        posAttr.setXYZ(i, m.baseX + driftX, m.baseY + driftY, m.baseZ);
      }
      posAttr.needsUpdate = true;
      futureStarPoints.material.opacity = 0.72 + Math.sin(elapsed * 4.2) * 0.24;
    }
    for (const s of futureInnerShards) {
      s.mesh.rotation.y = elapsed * 1.6 + s.phase;
      s.mesh.rotation.x = elapsed * 1.1 + s.phase;
      s.mesh.position.y = s.baseY + Math.sin(elapsed * 2.4 + s.phase) * 0.03;
      const pulse = 0.75 + 0.35 * Math.sin(elapsed * 4.5 + s.phase);
      s.mesh.scale.setScalar(pulse);
    }
    if (!playState.playing) {
      Object.entries(actors).forEach(([k, fig], idx) => {
        fig.position.lerp(
          new THREE.Vector3(
            idleOffsets[k].x,
            idleOffsets[k].y + Math.sin(elapsed * 2.0 + idx * 1.1) * 0.035,
            idleOffsets[k].z
          ),
          0.1
        );
        fig.rotation.y += (idleRots[k] - fig.rotation.y) * 0.1;
        fig.rotation.x *= 0.88;
      });
      return;
    }
    playState.timer += dt;
    const act = Math.min(TOTAL_ACTS - 1, Math.floor(playState.timer / ACT_DURATION));
    if (act !== playState.act) {
      playState.act = act;
      if (playState.onActChange) {
        const actInfo = CAROL_ACT_NARRATIONS[act];
        playState.onActChange(act, actInfo.shortLabel, TOTAL_ACTS, actInfo);
      }
    }
    if (playState.timer >= ACT_DURATION * TOTAL_ACTS) {
      stopPlay();
      if (playState.onComplete) playState.onComplete();
      return;
    }
    deskProp.visible = act === 0;
    memoryTreeProp.visible = act === 1;
    feastProp.visible = act === 2;
    futureProp.visible = act === 3;
    actors.scrooge.userData.giftProp.visible = act === 4;
    if (act === 0) {
      spotLight.color.setHex(0x88a8ff);
      spotLight.intensity = 2.6;
      deskProp.position.set(0.25, 0, 0.25);
      setPose(actors.scrooge, -0.35, 0, 0.25, 1.35);
      actors.scrooge.rotation.x = 0.16;
      actors.scrooge.userData.armPivot.rotation.x = Math.sin(elapsed * 6) * 0.25;
      setPose(actors.past, -1.25, 0.08, -1.1, 0.2);
      setPose(actors.present, 0, 0.08, -1.2, 0);
      setPose(actors.future, 1.25, 0.08, -1.1, -0.2);
      if (actors.tinytim) setPose(actors.tinytim, 1.5, 0, 0.2, -0.6);
    } else if (act === 1) {
      spotLight.color.setHex(0xffe082);
      spotLight.intensity = 3.8;
      memoryTreeProp.position.set(0.55, 0, -0.1);
      memoryTreeProp.rotation.y = elapsed * 0.7;
      setPose(actors.past, -0.05, 0.15 + Math.sin(elapsed * 3) * 0.08, 0.25, 0.4);
      setPose(actors.scrooge, -0.78, 0, 0.4, 1.1);
      actors.scrooge.rotation.x = -0.05;
      actors.scrooge.userData.armPivot.rotation.x = -0.6 + Math.sin(elapsed * 2.5) * 0.15;
    } else if (act === 2) {
      spotLight.color.setHex(0x74eba2);
      spotLight.intensity = 3.6;
      feastProp.position.set(0, 0, 0.25);
      setPose(actors.present, -0.78, 0, -0.1, 0.6);
      setPose(actors.scrooge, -0.95, 0, 0.55, 0.9);
      actors.scrooge.rotation.x = 0;
      if (actors.tinytim) {
        setPose(actors.tinytim, 0.75, Math.abs(Math.sin(elapsed * 5)) * 0.12, 0.35, -0.8);
      }
      setPose(actors.past, -1.45, 0.05, -0.95, 0.3);
    } else if (act === 3) {
      spotLight.color.setHex(0x638dff);
      spotLight.intensity = 3.2;
      futureProp.position.set(0.65, 0, -0.15);
      setPose(actors.future, 0.05, 0.05, 0.15, -0.8);
      setPose(actors.scrooge, -0.68, -0.18, 0.38, 1.1);
      actors.scrooge.rotation.x = 0.42;
      if (actors.tinytim) setPose(actors.tinytim, 1.45, 0, 0.35, -0.7);
    } else if (act === 4) {
      spotLight.color.setHex(0xffda73);
      spotLight.intensity = 4.6;
      const hop = Math.abs(Math.sin(elapsed * 6.2)) * 0.22;
      setPose(actors.scrooge, -0.25, hop, 0.45, Math.sin(elapsed * 2) * 0.4);
      actors.scrooge.rotation.x = 0;
      actors.scrooge.userData.armPivot.rotation.x = -1.3 + Math.sin(elapsed * 8) * 0.4;
      setPose(actors.past, -1.1, 0.12 + Math.abs(Math.sin(elapsed * 4 + 1)) * 0.12, -0.2, 0.5);
      setPose(actors.present, 0.35, Math.abs(Math.sin(elapsed * 4 + 2)) * 0.12, -0.35, -0.2);
      setPose(actors.future, 1.15, Math.abs(Math.sin(elapsed * 4 + 3)) * 0.1, -0.3, -0.6);
      if (actors.tinytim) {
        setPose(actors.tinytim, 0.65, Math.abs(Math.sin(elapsed * 6.5)) * 0.2, 0.5, -0.5);
      }
    }
  }
  return {
    stage,
    actors,
    playState,
    startPlay,
    stopPlay,
    update
  };
}
  return { createCarolCastAndPlay, CAROL_CHARACTER_PROFILES, CAROL_ACT_NARRATIONS };
})();
const __mod_11 = (() => {
const { createCandyStripeTexture } = __mod_1;
const { createFairyPineTree } = __mod_3;
/**
 * Rebuilt 5-Car Whimsical Christmas Express Train faithfully matching Image 2:
 *  Car 0: Vintage Burgundy & Mint Steam Locomotive (flared brass smokestack + fluffy steam cloud + glowing cab window)
 *  Car 1: Wooden Flatbed Car carrying a Decorated Christmas Tree & Wrapped Gifts
 *  Car 2: Striped Coral-Cream Cupcake Car (swirled white frosting, rainbow sprinkles, glossy red cherry & cookie!)
 *  Car 3: Cheerful Santa-Hat Gingerbread Man (striped red scarf, 3 blue buttons, raised arms) on Golden-Wheeled Flatbed
 *  Car 4: Red Apple Cottage Caboose (green frosted drip top, stem, tiny chimney, arched wreath door, windows & fairy lights!)
 *
 * Each car faces local +Z forward so `car.lookAt(nextPoint)` aligns cleanly along the 3D spiral track.
 */
function createChristmasExpressTrain(scale = 0.56) {
  const candyTex = createCandyStripeTexture('#d42c36', '#fffaf2');
  const cupcakeStripeTex = createCandyStripeTexture('#e36b5b', '#fcecd2');
  const candyMat = new THREE.MeshStandardMaterial({ map: candyTex, roughness: 0.3 });
  const cupcakeWrapperMat = new THREE.MeshStandardMaterial({ map: cupcakeStripeTex, roughness: 0.55 });
  const burgundyMat = new THREE.MeshStandardMaterial({ color: 0x7c2228, roughness: 0.55 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x6b3e22, roughness: 0.68 });
  const mintTrimMat = new THREE.MeshStandardMaterial({ color: 0x69b594, roughness: 0.48 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd564, metalness: 0.78, roughness: 0.24 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xfff8ec, roughness: 0.42 });
  const crimsonMat = new THREE.MeshStandardMaterial({ color: 0xd42832, roughness: 0.36 });
  const appleGreenMat = new THREE.MeshStandardMaterial({ color: 0x4ca358, roughness: 0.35 });
  const cookieMat = new THREE.MeshStandardMaterial({ color: 0xc9803e, roughness: 0.72 });
  const blueBtnMat = new THREE.MeshStandardMaterial({ color: 0x3f95d9, roughness: 0.35 });
  function makeWheel(r, mat = goldMat) {
    const w = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.06, 16), mat);
    tire.rotation.z = Math.PI / 2;
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.35, r * 0.35, 0.08, 10), darkWoodMat);
    hub.rotation.z = Math.PI / 2;
    w.add(tire, hub);
    return w;
  }
  const cars = [];
  {
    const loco = new THREE.Group();
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.12, 1.44), darkWoodMat);
    chassis.position.set(0, 0.22, 0);
    const mintTrim = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 1.46), mintTrimMat);
    mintTrim.position.set(0, 0.29, 0);
    const cowcatcher = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.3, 4), goldMat);
    cowcatcher.rotation.x = Math.PI / 2;
    cowcatcher.rotation.y = Math.PI / 4;
    cowcatcher.position.set(0, 0.16, 0.82);
    loco.add(chassis, mintTrim, cowcatcher);
    const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.78, 16), burgundyMat);
    boiler.rotation.x = Math.PI / 2;
    boiler.position.set(0, 0.52, 0.28);
    loco.add(boiler);
    [0.05, 0.36, 0.64].forEach((bz) => {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.018, 8, 18), goldMat);
      band.position.set(0, 0.52, bz);
      loco.add(band);
    });
    const headlamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.095, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xfff0b0, emissive: 0xffc84a, emissiveIntensity: 2.2 })
    );
    headlamp.position.set(0, 0.52, 0.7);
    loco.add(headlamp);
    const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.075, 0.38, 14), burgundyMat);
    stack.position.set(0, 0.88, 0.48);
    const stackRim = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.135, 0.07, 14), goldMat);
    stackRim.position.set(0, 1.07, 0.48);
    const dome1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.18, 10), mintTrimMat);
    dome1.position.set(0, 0.82, 0.2);
    const domeCap = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 8), goldMat);
    domeCap.position.set(0, 0.91, 0.2);
    loco.add(stack, stackRim, dome1, domeCap);
    const steamMat = new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.92, transparent: true, opacity: 0.9 });
    [
      [0, 1.24, 0.44, 0.12],
      [0, 1.38, 0.24, 0.16],
      [0, 1.48, 0.0, 0.2],
      [0, 1.54, -0.28, 0.22]
    ].forEach(([sx, sy, sz, sr]) => {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(sr, 10, 8), steamMat);
      puff.position.set(sx, sy, sz);
      loco.add(puff);
    });
    const cab = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.68, 0.58), burgundyMat);
    cab.position.set(0, 0.66, -0.34);
    const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 0.68), mintTrimMat);
    cabRoof.position.set(0, 1.04, -0.34);
    const cabWinMat = new THREE.MeshStandardMaterial({
      color: 0xfff0be,
      emissive: 0xffc65c,
      emissiveIntensity: 1.4
    });
    [-0.315, 0.315].forEach((wx) => {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.34, 0.34), cabWinMat);
      win.position.set(wx, 0.72, -0.34);
      loco.add(win);
    });
    loco.add(cab, cabRoof);
    [-0.31, 0.31].forEach((wx) => {
      [0.44, 0.14, -0.22, -0.5].forEach((wz, idx) => {
        const w = makeWheel(idx >= 2 ? 0.2 : 0.13, goldMat);
        w.position.set(wx, idx >= 2 ? 0.2 : 0.14, wz);
        loco.add(w);
      });
    });
    loco.scale.setScalar(scale);
    cars.push(loco);
  }
  {
    const car = new THREE.Group();
    const bed = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.22, 0.92), darkWoodMat);
    bed.position.set(0, 0.28, 0);
    const miniTree = createFairyPineTree({ height: 1.25, radius: 0.44, layers: 4, decorated: true });
    miniTree.position.set(0, 0.39, 0.02);
    const gRed = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, 0.22), crimsonMat);
    gRed.position.set(-0.18, 0.49, 0.26);
    const gBlue = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.24, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x3b6cb5, roughness: 0.45 })
    );
    gBlue.position.set(0.18, 0.51, -0.24);
    car.add(bed, miniTree, gRed, gBlue);
    [-0.3, 0.3].forEach((wx) => {
      [0.28, -0.28].forEach((wz) => {
        const w = makeWheel(0.14, goldMat);
        w.position.set(wx, 0.14, wz);
        car.add(w);
      });
    });
    car.scale.setScalar(scale);
    cars.push(car);
  }
  {
    const car = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.1, 0.96), darkWoodMat);
    base.position.set(0, 0.2, 0);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.3, 0.48, 18), cupcakeWrapperMat);
    cup.position.set(0, 0.48, 0);
    const cakeRim = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.065, 8, 18), cookieMat);
    cakeRim.rotation.x = Math.PI / 2;
    cakeRim.position.set(0, 0.72, 0);
    const frost1 = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), creamMat);
    frost1.scale.set(1, 0.95, 1);
    frost1.position.set(0, 0.72, 0);
    const frost2 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 10), creamMat);
    frost2.position.set(0, 0.98, 0);
    const frost3 = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.22, 12), creamMat);
    frost3.position.set(0, 1.18, 0);
    const cherry = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), crimsonMat);
    cherry.position.set(0, 1.32, 0);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.18, 6), darkWoodMat);
    stem.position.set(0.03, 1.46, 0);
    stem.rotation.z = -0.35;
    const sideCookie = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 14), cookieMat);
    sideCookie.rotation.z = Math.PI / 2 - 0.35;
    sideCookie.position.set(0.28, 1.08, -0.14);
    const sprinkleColors = [0xe84855, 0x3b9eff, 0xffcc33, 0x44c772];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const sy = 0.84 + (i % 3) * 0.1;
      const sr = 0.34 - (i % 3) * 0.06;
      const sp = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.016, 0.04, 4, 6),
        new THREE.MeshStandardMaterial({ color: sprinkleColors[i % sprinkleColors.length] })
      );
      sp.position.set(Math.cos(a) * sr, sy, Math.sin(a) * sr);
      sp.rotation.set(a, a * 0.5, 0.6);
      car.add(sp);
    }
    car.add(base, cup, cakeRim, frost1, frost2, frost3, cherry, stem, sideCookie);
    [-0.3, 0.3].forEach((wx) => {
      [0.3, -0.3].forEach((wz) => {
        const w = makeWheel(0.13, darkWoodMat);
        w.position.set(wx, 0.13, wz);
        car.add(w);
      });
    });
    car.scale.setScalar(scale);
    cars.push(car);
  }
  {
    const car = new THREE.Group();
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.09, 0.96), darkWoodMat);
    board.position.set(0, 0.2, 0);
    const boardRim = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.04, 1.0), goldMat);
    boardRim.position.set(0, 0.25, 0);
    car.add(board, boardRim);
    const gb = new THREE.Group();
    gb.position.set(0, 0.28, 0);
    const gbHead = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 14), cookieMat);
    gbHead.scale.set(0.65, 1.0, 1.05);
    gbHead.position.set(0, 0.86, 0);
    const gbTorso = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.24, 8, 14), cookieMat);
    gbTorso.scale.set(0.62, 1.0, 1.08);
    gbTorso.position.set(0, 0.48, 0);
    const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.048, 8, 16), creamMat);
    hatBrim.rotation.x = Math.PI / 2;
    hatBrim.position.set(0, 1.04, 0);
    const hatTop = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.34, 12), crimsonMat);
    hatTop.position.set(0, 1.2, -0.04);
    hatTop.rotation.x = -0.28;
    const hatPom = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 8), creamMat);
    hatPom.position.set(0, 1.34, -0.14);
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.052, 8, 14), candyMat);
    scarf.rotation.x = Math.PI / 2;
    scarf.position.set(0, 0.66, 0);
    [-0.125, 0.125].forEach((bx) => {
      [0.54, 0.44, 0.34].forEach((by) => {
        const btn = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), blueBtnMat);
        btn.position.set(bx, by, 0);
        gb.add(btn);
      });
    });
    [-1, 1].forEach((side) => {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.24, 6, 10), cookieMat);
      arm.position.set(0, 0.68, side * 0.28);
      arm.rotation.x = side * 0.78;
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.22, 6, 10), cookieMat);
      leg.position.set(0, 0.16, side * 0.16);
      leg.rotation.x = side * -0.25;
      gb.add(arm, leg);
    });
    gb.add(gbHead, gbTorso, hatBrim, hatTop, hatPom, scarf);
    car.add(gb);
    [-0.24, 0.24].forEach((wx) => {
      [0.3, -0.3].forEach((wz) => {
        const w = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), goldMat);
        w.position.set(wx, 0.11, wz);
        car.add(w);
      });
    });
    car.scale.setScalar(scale);
    cars.push(car);
  }
  {
    const car = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.1, 1.02), darkWoodMat);
    base.position.set(0, 0.2, 0);
    car.add(base);
    const appleBody = new THREE.Mesh(new THREE.SphereGeometry(0.48, 20, 16), crimsonMat);
    appleBody.scale.set(0.95, 0.92, 1.12);
    appleBody.position.set(0, 0.68, 0);
    const greenCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.49, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.38),
      appleGreenMat
    );
    greenCap.scale.set(0.96, 0.88, 1.13);
    greenCap.position.set(0, 0.72, 0);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.045, 0.26, 8), darkWoodMat);
    stem.position.set(0, 1.18, 0.04);
    stem.rotation.x = 0.2;
    const tinyChim = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.11), mintTrimMat);
    tinyChim.position.set(0, 1.12, -0.22);
    const winMat = new THREE.MeshStandardMaterial({ color: 0xfff2c2, emissive: 0xffc858, emissiveIntensity: 1.5 });
    [-0.45, 0.45].forEach((sx) => {
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.24), darkWoodMat);
      door.position.set(sx, 0.46, 0);
      const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 6, 12), appleGreenMat);
      wreath.rotation.y = Math.PI / 2;
      wreath.position.set(sx + Math.sign(sx) * 0.04, 0.54, 0);
      [-0.28, 0.28].forEach((wz) => {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.16), winMat);
        win.position.set(sx * 0.96, 0.64, wz);
        car.add(win);
      });
      car.add(door, wreath);
    });
    car.add(appleBody, greenCap, stem, tinyChim);
    [-0.24, 0.24].forEach((wx) => {
      [0.32, -0.32].forEach((wz) => {
        const w = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), goldMat);
        w.position.set(wx, 0.11, wz);
        car.add(w);
      });
    });
    car.scale.setScalar(scale);
    cars.push(car);
  }
  const hitchMat = new THREE.MeshStandardMaterial({ color: 0x3b3332, metalness: 0.72, roughness: 0.36 });
  cars.forEach((car, idx) => {
    if (idx > 0) {
      const frontHitch = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.22, 8), hitchMat);
      frontHitch.rotation.x = Math.PI / 2;
      frontHitch.position.set(0, 0.2, 0.56);
      car.add(frontHitch);
    }
    if (idx < cars.length - 1) {
      const rearHitch = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.22, 8), hitchMat);
      rearHitch.rotation.x = Math.PI / 2;
      rearHitch.position.set(0, 0.2, -0.56);
      car.add(rearHitch);
    }
  });
  return cars;
}
  return { createChristmasExpressTrain };
})();
const __mod_9 = (() => {
const {
  createCandyStripeTexture,
  createGingerbreadTexture,
  createKnittedTexture,
  createStarSparkleTexture
} = __mod_1;
const {
  createFairyPineTree,
  createGingerbreadPerson,
  createSantaSleighTeam,
  mergeStaticMeshes,
  tagEditable,
  tagInteractive
} = __mod_3;
const { createCarolCastAndPlay } = __mod_10;
const { createChristmasExpressTrain } = __mod_11;
function createChristmasTreeAndGifts(haloTexture, snowTexture) {
  const group = new THREE.Group();
  tagEditable(group, '🎄 广场主圣诞树与礼盒');
  const twinklingLights = [];
  const treePos = new THREE.Vector3(0, 0, 0);
  const tree = createFairyPineTree({
    height: 6.2,
    radius: 2.2,
    layers: 6,
    decorated: true,
    lightsBucket: twinklingLights,
    haloTexture
  });
  tree.position.copy(treePos);
  const treeClickCone = new THREE.Mesh(
    new THREE.ConeGeometry(2.15, 5.4, 12),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  treeClickCone.position.y = 3.6;
  tree.add(treeClickCone);
  tagInteractive(tree, {
    type: 'townChristmasTree',
    label: '🎄 广场大圣诞树（双击打开「圣诞小镇剪影伞 · 灯光化雪」页面！）'
  });
  group.add(tree);
  const treeLight = new THREE.PointLight(0xffcf6e, 3.8, 13, 1.5);
  treeLight.position.set(treePos.x, 3.8, treePos.z + 0.6);
  group.add(treeLight);
  function createGiftWrapTexture(bgHex, accentHex, variant = 0) {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y += 4) {
      ctx.fillStyle = y % 8 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)';
      ctx.fillRect(0, y, 256, 2);
    }
    ctx.strokeStyle = accentHex;
    ctx.fillStyle = accentHex;
    if (variant === 0) {
      for (let gx = 32; gx < 256; gx += 64) {
        for (let gy = 32; gy < 256; gy += 64) {
          ctx.lineWidth = 2.4;
          for (let a = 0; a < 3; a++) {
            const ang = (a * Math.PI) / 3;
            ctx.beginPath();
            ctx.moveTo(gx - Math.cos(ang) * 14, gy - Math.sin(ang) * 14);
            ctx.lineTo(gx + Math.cos(ang) * 14, gy + Math.sin(ang) * 14);
            ctx.stroke();
          }
          ctx.beginPath();
          ctx.arc(gx + 32, gy + 32, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (variant === 1) {
      ctx.globalAlpha = 0.28;
      for (let i = 0; i < 256; i += 48) {
        ctx.fillRect(i, 0, 12, 256);
        ctx.fillRect(0, i, 256, 12);
      }
      ctx.globalAlpha = 0.72;
      ctx.lineWidth = 2;
      for (let i = 24; i < 256; i += 48) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 256);
        ctx.moveTo(0, i);
        ctx.lineTo(256, i);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else {
      ctx.lineWidth = 2;
      ctx.globalAlpha = 0.55;
      for (let i = -256; i < 512; i += 36) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i + 256, 256);
        ctx.moveTo(i + 256, 0);
        ctx.lineTo(i, 256);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }
  function makeGiftBox(pos, boxHex, ribbonColor, size = [0.95, 0.76, 0.95], variant = 0) {
    const boxGroup = new THREE.Group();
    boxGroup.position.copy(pos);
    const wrapTex = createGiftWrapTexture(boxHex, '#ffe28f', variant);
    const boxMat = new THREE.MeshStandardMaterial({
      map: wrapTex,
      roughness: 0.36,
      metalness: 0.14
    });
    const innerLiningMat = new THREE.MeshStandardMaterial({
      color: 0x241418,
      roughness: 0.92
    });
    const tissueMat = new THREE.MeshStandardMaterial({
      color: 0xfff7e8,
      roughness: 0.82,
      side: THREE.DoubleSide
    });
    const ribMat = new THREE.MeshStandardMaterial({
      color: ribbonColor,
      roughness: 0.22,
      metalness: 0.48
    });
    const [w, h, d] = size;
    const t = 0.068; // Crisp hollow wall thickness!
    const bottom = new THREE.Mesh(new THREE.BoxGeometry(w, t, d), boxMat);
    bottom.position.y = t / 2;
    bottom.receiveShadow = true;
    const innerPad = new THREE.Mesh(new THREE.BoxGeometry(w - t * 2.1, 0.02, d - t * 2.1), innerLiningMat);
    innerPad.position.y = t + 0.01;
    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(w, h, t), boxMat);
    frontWall.position.set(0, h / 2, d / 2 - t / 2);
    frontWall.castShadow = true;
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(w, h, t), boxMat);
    backWall.position.set(0, h / 2, -d / 2 + t / 2);
    backWall.castShadow = true;
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(t, h, d - t * 2), boxMat);
    leftWall.position.set(-w / 2 + t / 2, h / 2, 0);
    leftWall.castShadow = true;
    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(t, h, d - t * 2), boxMat);
    rightWall.position.set(w / 2 - t / 2, h / 2, 0);
    rightWall.castShadow = true;
    boxGroup.add(bottom, innerPad, frontWall, backWall, leftWall, rightWall);
    [
      [-1, -1],
      [1, -1],
      [-1, 1],
      [1, 1]
    ].forEach(([sx, sz]) => {
      const tissue = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.22, 4), tissueMat);
      tissue.position.set(sx * (w / 2 - t * 1.45), h - 0.14, sz * (d / 2 - t * 1.45));
      tissue.rotation.set(sz * 0.25, Math.PI / 4, -sx * 0.25);
      boxGroup.add(tissue);
    });
    const ribF = new THREE.Mesh(new THREE.BoxGeometry(0.15, h + 0.01, 0.022), ribMat);
    ribF.position.set(0, h / 2, d / 2 + 0.012);
    const ribB = new THREE.Mesh(new THREE.BoxGeometry(0.15, h + 0.01, 0.022), ribMat);
    ribB.position.set(0, h / 2, -d / 2 - 0.012);
    const ribL = new THREE.Mesh(new THREE.BoxGeometry(0.022, h + 0.01, 0.15), ribMat);
    ribL.position.set(-w / 2 - 0.012, h / 2, 0);
    const ribR = new THREE.Mesh(new THREE.BoxGeometry(0.022, h + 0.01, 0.15), ribMat);
    ribR.position.set(w / 2 + 0.012, h / 2, 0);
    boxGroup.add(ribF, ribB, ribL, ribR);
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, h, -d / 2);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.16, d + 0.08), boxMat);
    lid.position.set(0, 0.08, d / 2);
    lid.castShadow = true;
    lidPivot.add(lid);
    const lidRib1 = new THREE.Mesh(new THREE.BoxGeometry(w + 0.1, 0.18, 0.15), ribMat);
    lidRib1.position.set(0, 0.08, d / 2);
    const lidRib2 = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.18, d + 0.1), ribMat);
    lidRib2.position.set(0, 0.08, d / 2);
    lidPivot.add(lidRib1, lidRib2);
    const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), ribMat);
    bowKnot.position.set(0, 0.21, d / 2);
    lidPivot.add(bowKnot);
    [0, 1, 2, 3].forEach((k) => {
      const ang = (k / 4) * Math.PI * 2 + Math.PI / 4;
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.036, 8, 16), ribMat);
      loop.position.set(Math.cos(ang) * 0.12, 0.25, d / 2 + Math.sin(ang) * 0.12);
      loop.rotation.y = -ang;
      loop.rotation.x = 0.32;
      lidPivot.add(loop);
    });
    const tagCard = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, 0.015, 0.11),
      new THREE.MeshStandardMaterial({ color: 0xfff4d4, roughness: 0.5 })
    );
    tagCard.position.set(0.24, 0.18, d / 2 + 0.22);
    tagCard.rotation.y = -0.35;
    lidPivot.add(tagCard);
    boxGroup.add(lidPivot);
    return { boxGroup, lidPivot };
  }
  const gift1Pos = new THREE.Vector3(-1.85, 0, 2.25);
  const gift1 = makeGiftBox(gift1Pos, '#b8202c', 0xffd560, [1.05, 0.82, 1.05], 0);
  tagInteractive(gift1.boxGroup, {
    type: 'giftBox',
    giftId: 'snowGlobe',
    label: '🎁 礼物盒 1（点击拆开！里面藏着魔法水晶球）'
  });
  group.add(gift1.boxGroup);
  const miniSnowGlobe = new THREE.Group();
  miniSnowGlobe.position.set(gift1Pos.x, 0.45, gift1Pos.z);
  miniSnowGlobe.scale.setScalar(0.01);
  miniSnowGlobe.visible = false;
  const globePedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.46, 0.56, 0.28, 20),
    new THREE.MeshStandardMaterial({ color: 0x6a311a, roughness: 0.4, metalness: 0.25 })
  );
  globePedestal.position.y = 0.14;
  miniSnowGlobe.add(globePedestal);
  const goldRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.47, 0.045, 10, 24),
    new THREE.MeshStandardMaterial({ color: 0xffd15c, metalness: 0.8, roughness: 0.2 })
  );
  goldRing.rotation.x = Math.PI / 2;
  goldRing.position.y = 0.28;
  miniSnowGlobe.add(goldRing);
  const miniInside = new THREE.Group();
  miniInside.position.y = 0.82;
  const miniSnowBase = new THREE.Mesh(
    new THREE.SphereGeometry(0.56, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5),
    new THREE.MeshStandardMaterial({ color: 0xf0f6ff, roughness: 0.6 })
  );
  miniSnowBase.scale.set(1, 0.25, 1);
  miniSnowBase.position.y = -0.35;
  miniInside.add(miniSnowBase);
  const miniTree = createFairyPineTree({ height: 0.58, radius: 0.22, layers: 3, decorated: true });
  miniTree.position.y = -0.25;
  miniInside.add(miniTree);
  const miniSleighPivot = new THREE.Group();
  const miniSantaTeam = createSantaSleighTeam(0.18);
  miniSantaTeam.position.set(0.36, 0.08, 0);
  miniSantaTeam.rotation.y = Math.PI / 2;
  miniSleighPivot.add(miniSantaTeam);
  miniInside.add(miniSleighPivot);
  const glassDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.64, 28, 22),
    new THREE.MeshPhysicalMaterial({
      color: 0xdff4ff,
      transparent: true,
      opacity: 0.34,
      roughness: 0.06,
      metalness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05
    })
  );
  miniInside.add(glassDome);
  miniSnowGlobe.add(miniInside);
  tagInteractive(miniSnowGlobe, {
    type: 'snowGlobe',
    label: '🔮 魔法水晶球（双击两下放大并进入雪夜圣诞世界！）'
  });
  group.add(miniSnowGlobe);
  const gift2Pos = new THREE.Vector3(1.85, 0, 2.15);
  const gift2 = makeGiftBox(gift2Pos, '#1b6444', 0xffd560, [0.95, 0.74, 0.95], 1);
  tagInteractive(gift2.boxGroup, {
    type: 'giftBox',
    giftId: 'stockings',
    label: '🎁 礼物盒 2（点击拆开！里面有一双暖暖的圣诞袜子）'
  });
  group.add(gift2.boxGroup);
  const stockingsDisplay = new THREE.Group();
  stockingsDisplay.position.set(gift2Pos.x, 0.45, gift2Pos.z);
  stockingsDisplay.scale.setScalar(0.01);
  stockingsDisplay.visible = false;
  const knitTexRed = createKnittedTexture('#c92632', '#fff4e1');
  const knitTexGreen = createKnittedTexture('#21784d', '#fff4e1');
  const fluffMat = new THREE.MeshStandardMaterial({ color: 0xfff8f0, roughness: 0.9 });
  const candyTex = createCandyStripeTexture('#d92c38', '#fffaf2');
  const stStand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 0.95, 10),
    new THREE.MeshStandardMaterial({ color: 0xffd15c, metalness: 0.6, roughness: 0.3 })
  );
  stStand.position.y = 0.48;
  stockingsDisplay.add(stStand);
  const stBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.035, 0.035, 0.95, 10),
    new THREE.MeshStandardMaterial({ color: 0xffd15c, metalness: 0.6, roughness: 0.3 })
  );
  stBar.rotation.z = Math.PI / 2;
  stBar.position.y = 0.94;
  stockingsDisplay.add(stBar);
  const makeStocking = (tex, xPos, tilt) => {
    const sock = new THREE.Group();
    sock.position.set(xPos, 0.92, 0.06);
    sock.rotation.z = tilt;
    const legMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 });
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.11, 0.42, 14), legMat);
    leg.position.y = -0.24;
    sock.add(leg);
    const foot = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.16, 8, 12), legMat);
    foot.rotation.z = Math.PI / 2;
    foot.position.set(0.09, -0.44, 0);
    sock.add(foot);
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.055, 10, 16), fluffMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.05;
    sock.add(cuff);
    const cane = new THREE.Mesh(
      new THREE.CylinderGeometry(0.024, 0.024, 0.24, 8),
      new THREE.MeshStandardMaterial({ map: candyTex, roughness: 0.3 })
    );
    cane.position.set(-0.04, 0.08, 0.02);
    cane.rotation.z = 0.25;
    sock.add(cane);
    return sock;
  };
  const stockingLeft = makeStocking(knitTexRed, -0.23, 0.08);
  const stockingRight = makeStocking(knitTexGreen, 0.23, -0.08);
  stockingsDisplay.add(stockingLeft, stockingRight);
  tagInteractive(stockingsDisplay, {
    type: 'giftRevealed',
    giftId: 'stockings',
    label: '🧦 一双针织圣诞袜（里面还插着拐杖糖呢！）'
  });
  group.add(stockingsDisplay);
  const gift3Pos = new THREE.Vector3(0.05, 0, 2.85);
  const gift3 = makeGiftBox(gift3Pos, '#c97834', 0xd92c38, [0.95, 0.74, 0.95], 2);
  tagInteractive(gift3.boxGroup, {
    type: 'giftBox',
    giftId: 'gingerRack',
    label: '🎁 礼物盒 3（点击拆开！里面是一个小姜饼人挂架）'
  });
  group.add(gift3.boxGroup);
  const gingerRack = new THREE.Group();
  gingerRack.position.set(gift3Pos.x, 0.45, gift3Pos.z);
  gingerRack.scale.setScalar(0.01);
  gingerRack.visible = false;
  const rackWoodMat = new THREE.MeshStandardMaterial({ color: 0x7c4522, roughness: 0.55 });
  const rackBase = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 0.08, 18), rackWoodMat);
  rackBase.position.y = 0.04;
  gingerRack.add(rackBase);
  [-0.36, 0.36].forEach((px) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.95, 10), rackWoodMat);
    post.position.set(px, 0.5, 0);
    gingerRack.add(post);
  });
  const topRail = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.032, 0.92, 10),
    new THREE.MeshStandardMaterial({ map: candyTex, roughness: 0.3 })
  );
  topRail.rotation.z = Math.PI / 2;
  topRail.position.y = 0.96;
  gingerRack.add(topRail);
  const cookieMat = new THREE.MeshStandardMaterial({ map: createGingerbreadTexture(), roughness: 0.7 });
  const icingMat = new THREE.MeshStandardMaterial({ color: 0xfff8ee, roughness: 0.35 });
  const hangingCookies = [];
  [-0.24, -0.08, 0.08, 0.24].forEach((hx, idx) => {
    const hangerPivot = new THREE.Group();
    hangerPivot.position.set(hx, 0.95, 0);
    const ribbon = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 0.24, 6),
      new THREE.MeshStandardMaterial({ color: idx % 2 === 0 ? 0xd92c38 : 0x268250 })
    );
    ribbon.position.y = -0.12;
    hangerPivot.add(ribbon);
    const charm = createGingerbreadPerson({
      scale: 0.26,
      cookieMat,
      icingMat,
      bowColor: idx % 2 === 0 ? '#e03e45' : '#3ba8e8'
    });
    charm.position.y = -0.45;
    hangerPivot.add(charm);
    gingerRack.add(hangerPivot);
    hangingCookies.push({ pivot: hangerPivot, phase: idx * 1.1 });
  });
  tagInteractive(gingerRack, {
    type: 'giftRevealed',
    giftId: 'gingerRack',
    label: '🍪 小姜饼人挂架（挂着四只摇曳的姜饼人小挂件！）'
  });
  group.add(gingerRack);
  const snowGlobeWorld = new THREE.Group();
  snowGlobeWorld.position.set(160, 0, 0);
  const sgFloor = new THREE.Mesh(
    new THREE.CylinderGeometry(18, 18, 0.8, 48),
    new THREE.MeshStandardMaterial({ color: 0xeef5ff, roughness: 0.72 })
  );
  sgFloor.position.y = -0.4;
  sgFloor.receiveShadow = true;
  snowGlobeWorld.add(sgFloor);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const hill = new THREE.Mesh(
      new THREE.SphereGeometry(3.2 + (i % 3) * 0.9, 16, 12),
      new THREE.MeshStandardMaterial({ color: 0xe5effc, roughness: 0.78 })
    );
    hill.scale.set(1.4, 0.42, 1.1);
    hill.position.set(Math.cos(a) * 14.5, -0.2, Math.sin(a) * 14.5);
    snowGlobeWorld.add(hill);
  }
  const sgTreeLights = [];
  const sgTree = createFairyPineTree({
    height: 9.2,
    radius: 3.1,
    layers: 6,
    decorated: true,
    skipGarland: true,
    lightsBucket: sgTreeLights,
    haloTexture
  });
  tagInteractive(sgTree, {
    type: 'snowGlobeTreeBody',
    label: '🚂 双击圣诞树树体：开启树干隐藏小门，召唤童话小火车沿星光轨道驶向树顶星！'
  });
  snowGlobeWorld.add(sgTree);
  if (sgTree.userData.star) {
    const starHit = new THREE.Mesh(
      new THREE.SphereGeometry(1.15, 12, 12),
      new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false })
    );
    starHit.position.copy(sgTree.userData.star.position);
    sgTree.add(starHit);
    tagInteractive(sgTree.userData.star, {
      type: 'snowGlobeStar',
      label: '⭐ 双击圣诞树顶部的星星：过去、现在、未来之灵出来演绎圣诞颂歌故事！'
    });
    tagInteractive(starHit, {
      type: 'snowGlobeStar',
      label: '⭐ 双击圣诞树顶部的星星：过去、现在、未来之灵出来演绎圣诞颂歌故事！'
    });
  }
  const trunkDoorGroup = new THREE.Group();
  trunkDoorGroup.position.set(0, 0, 0.56);
  trunkDoorGroup.visible = false;
  const doorFrameMat = new THREE.MeshStandardMaterial({
    color: 0xffd564,
    emissive: 0xffb838,
    emissiveIntensity: 0.75,
    metalness: 0.7,
    roughness: 0.25
  });
  const doorArchFrame = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.055, 8, 18, Math.PI), doorFrameMat);
  doorArchFrame.position.set(0, 0.92, 0.04);
  const doorVoid = new THREE.Mesh(
    new THREE.BoxGeometry(0.86, 1.05, 0.14),
    new THREE.MeshStandardMaterial({ color: 0xffc858, emissive: 0xffaa2c, emissiveIntensity: 1.4 })
  );
  doorVoid.position.set(0, 0.54, -0.02);
  const trunkDoorPivot = new THREE.Group();
  trunkDoorPivot.position.set(-0.44, 0.04, 0.05);
  const trunkDoorPanel = new THREE.Mesh(
    new THREE.BoxGeometry(0.88, 1.04, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x6b3e1f, roughness: 0.78 })
  );
  trunkDoorPanel.position.set(0.44, 0.52, 0);
  const trunkDoorKnob = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), doorFrameMat);
  trunkDoorKnob.position.set(0.76, 0.52, 0.06);
  trunkDoorPivot.add(trunkDoorPanel, trunkDoorKnob);
  trunkDoorGroup.add(doorArchFrame, doorVoid, trunkDoorPivot);
  snowGlobeWorld.add(trunkDoorGroup);
  const buildRectangularBarGeometry = (pts, barW, barH) => {
    const n = pts.length;
    const positions = [];
    const normals = [];
    const indices = [];
    const up = new THREE.Vector3(0, 1, 0);
    const hw = barW / 2;
    const hh = barH / 2;
    const profile = [
      [-hw, hh],
      [hw, hh],
      [hw, -hh],
      [-hw, -hh]
    ];
    for (let i = 0; i < n; i++) {
      const p = pts[i];
      const prev = pts[Math.max(0, i - 1)];
      const next = pts[Math.min(n - 1, i + 1)];
      const tan = next.clone().sub(prev);
      if (tan.lengthSq() < 1e-6) tan.set(0, 0, 1);
      tan.normalize();
      let right = new THREE.Vector3().crossVectors(tan, up);
      if (right.lengthSq() < 1e-5) right.set(1, 0, 0);
      right.normalize();
      const localUp = new THREE.Vector3().crossVectors(right, tan).normalize();
      for (let c = 0; c < 4; c++) {
        const [ox, oy] = profile[c];
        const v = p.clone().addScaledVector(right, ox).addScaledVector(localUp, oy);
        positions.push(v.x, v.y, v.z);
        const norm = right.clone().multiplyScalar(Math.sign(ox)).addScaledVector(localUp, Math.sign(oy)).normalize();
        normals.push(norm.x, norm.y, norm.z);
      }
    }
    for (let i = 0; i < n - 1; i++) {
      const a0 = i * 4;
      const b0 = (i + 1) * 4;
      for (let c = 0; c < 4; c++) {
        const cNext = (c + 1) % 4;
        indices.push(a0 + c, b0 + c, b0 + cNext);
        indices.push(a0 + c, b0 + cNext, a0 + cNext);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  };
  const centerPts = [
    new THREE.Vector3(0, 0.05, 0.15),   // Inside trunk behind door
    new THREE.Vector3(0, 0.05, 0.85),   // Directly centered in doorway threshold
    new THREE.Vector3(0, 0.05, 1.65),   // Straight out on the snowy ground!
    new THREE.Vector3(0, 0.05, 2.35),   // Still aligned straight ahead of door
    new THREE.Vector3(0.45, 0.06, 3.05),// Gentle right-hand curve on ground
    new THREE.Vector3(1.55, 0.16, 3.25),// Smooth ramp beginning
    new THREE.Vector3(2.68, 0.45, 2.48) // Joining spiral tangentially
  ];
  const SPIRAL_SAMPLES = 150;
  const TURNS = 3.5;
  const startAngle = Math.atan2(2.48, 2.68); // ~0.746 rad
  for (let i = 1; i <= SPIRAL_SAMPLES; i++) {
    const u = i / SPIRAL_SAMPLES;
    const angle = startAngle - u * Math.PI * 2 * TURNS;
    const r = 3.28 * (1 - u * 0.76) + 0.12;
    const y = 0.55 + u * 8.52;
    centerPts.push(new THREE.Vector3(Math.cos(angle) * r, y, Math.sin(angle) * r));
  }
  const lastSp = centerPts[centerPts.length - 1];
  centerPts.push(new THREE.Vector3(lastSp.x * 0.55, 9.22, lastSp.z * 0.55));
  centerPts.push(new THREE.Vector3(0, 9.34, 0));
  const trackCurve = new THREE.CatmullRomCurve3(centerPts);
  const trackTotalLen = trackCurve.getLength();
  const RAIL_SAMPLES = 340;
  const RAIL_HALF_GAUGE = 0.165;
  const upVec = new THREE.Vector3(0, 1, 0);
  const leftRailPts = [];
  const rightRailPts = [];
  for (let i = 0; i <= RAIL_SAMPLES; i++) {
    const u = i / RAIL_SAMPLES;
    const pt = trackCurve.getPointAt(u);
    const tan = trackCurve.getTangentAt(u);
    const horizTan = new THREE.Vector3(tan.x, 0, tan.z);
    if (horizTan.lengthSq() < 1e-5) horizTan.set(0, 0, 1);
    horizTan.normalize();
    const rightVec = new THREE.Vector3().crossVectors(horizTan, upVec).normalize();
    leftRailPts.push(pt.clone().addScaledVector(rightVec, -RAIL_HALF_GAUGE).add(new THREE.Vector3(0, 0.04, 0)));
    rightRailPts.push(pt.clone().addScaledVector(rightVec, RAIL_HALF_GAUGE).add(new THREE.Vector3(0, 0.04, 0)));
  }
  const brassRailMat = new THREE.MeshStandardMaterial({
    color: 0xe8c46a,
    emissive: 0x4d340a,
    emissiveIntensity: 0.18,
    metalness: 0.9,
    roughness: 0.2
  });
  const leftRailMesh = new THREE.Mesh(buildRectangularBarGeometry(leftRailPts, 0.036, 0.052), brassRailMat);
  const rightRailMesh = new THREE.Mesh(buildRectangularBarGeometry(rightRailPts, 0.036, 0.052), brassRailMat);
  snowGlobeWorld.add(leftRailMesh, rightRailMesh);
  const SLEEPER_COUNT = 220;
  const sleeperGeo = new THREE.BoxGeometry(0.46, 0.034, 0.075);
  const metalTieMat = new THREE.MeshStandardMaterial({
    color: 0x4e5463,
    metalness: 0.86,
    roughness: 0.28
  });
  const sleepersInst = new THREE.InstancedMesh(sleeperGeo, metalTieMat, SLEEPER_COUNT);
  const dummy = new THREE.Object3D();
  const BRACKET_STEP = 6;
  const bracketIndices = [];
  for (let i = 16; i < SLEEPER_COUNT - 2; i += BRACKET_STEP) bracketIndices.push(i);
  const bracketGeo = new THREE.BoxGeometry(0.042, 1.0, 0.042);
  const bracketMat = new THREE.MeshStandardMaterial({
    color: 0x3b404e,
    metalness: 0.88,
    roughness: 0.3
  });
  const bracketsInst = new THREE.InstancedMesh(bracketGeo, bracketMat, bracketIndices.length);
  let bCursor = 0;
  for (let i = 0; i < SLEEPER_COUNT; i++) {
    const u = 0.01 + (i / (SLEEPER_COUNT - 1)) * 0.985; // Complete all the way into the star!
    const pt = trackCurve.getPointAt(u);
    const nextPt = trackCurve.getPointAt(Math.min(1, u + 0.003));
    dummy.position.copy(pt);
    dummy.lookAt(nextPt);
    dummy.scale.set(1, 1, 1);
    dummy.updateMatrix();
    sleepersInst.setMatrixAt(i, dummy.matrix);
    if (bCursor < bracketIndices.length && bracketIndices[bCursor] === i) {
      const anchor = new THREE.Vector3(pt.x * 0.4, Math.max(0.05, pt.y - 0.55), pt.z * 0.4);
      const mid = pt.clone().lerp(anchor, 0.5);
      const dist = pt.distanceTo(anchor);
      dummy.position.copy(mid);
      dummy.quaternion.setFromUnitVectors(upVec, pt.clone().sub(anchor).normalize());
      dummy.scale.set(1, dist, 1);
      dummy.updateMatrix();
      bracketsInst.setMatrixAt(bCursor, dummy.matrix);
      bCursor += 1;
    }
  }
  sleepersInst.instanceMatrix.needsUpdate = true;
  bracketsInst.instanceMatrix.needsUpdate = true;
  snowGlobeWorld.add(sleepersInst, bracketsInst);
  const TRACK_NODE_COUNT = 155;
  const trackNodes = [];
  const nodeGeo = new THREE.OctahedronGeometry(0.065, 0);
  for (let i = 0; i < TRACK_NODE_COUNT; i++) {
    const u = 0.015 + (i / (TRACK_NODE_COUNT - 1)) * 0.975;
    const pt = trackCurve.getPointAt(u);
    const tan = trackCurve.getTangentAt(u);
    const horizTan = new THREE.Vector3(tan.x, 0, tan.z);
    if (horizTan.lengthSq() < 1e-5) horizTan.set(0, 0, 1);
    horizTan.normalize();
    const outVec = new THREE.Vector3().crossVectors(horizTan, upVec).normalize();
    const mat = new THREE.MeshStandardMaterial({
      color: 0xffea9c,
      emissive: 0xffc645,
      emissiveIntensity: 0.0,
      transparent: true,
      opacity: 0.1,
      roughness: 0.2
    });
    const mesh = new THREE.Mesh(nodeGeo, mat);
    mesh.position.copy(pt).addScaledVector(outVec, (i % 2 === 0 ? 1 : -1) * 0.22).add(new THREE.Vector3(0, 0.05, 0));
    snowGlobeWorld.add(mesh);
    trackNodes.push({
      mesh,
      mat,
      u,
      glow: 0,
      phase: i * 2.37 + (i % 7) * 1.15
    });
  }
  const trainCars = createChristmasExpressTrain(0.56);
  trainCars.forEach((car) => {
    car.visible = false;
    snowGlobeWorld.add(car);
  });
  const CAR_OFFSETS = [
    0,
    0.80 / trackTotalLen,
    1.46 / trackTotalLen,
    2.12 / trackTotalLen,
    2.78 / trackTotalLen
  ];
  const trainHeadLight = new THREE.PointLight(0xffd778, 0, 7.5, 1.5);
  snowGlobeWorld.add(trainHeadLight);
  const trainState = {
    active: false,
    progress: 0, // 0 -> 1.18 (so tail car finishes entering the top star!)
    duration: 22.0,
    doorAngle: 0,
    onComplete: null
  };
  function launchSnowGlobeTrain(onComplete = null) {
    trainState.active = true;
    trainState.progress = 0;
    trainState.onComplete = onComplete;
    trunkDoorGroup.visible = true;
    for (const n of trackNodes) {
      n.glow = 0;
    }
  }
  const sgCarolPlay = createCarolCastAndPlay({
    haloTexture,
    includeTinytim: true,
    scale: 1.25
  });
  sgCarolPlay.stage.position.set(0, 0, 5.2);
  sgCarolPlay.stage.visible = false;
  snowGlobeWorld.add(sgCarolPlay.stage);
  const sgTreeGlow = new THREE.PointLight(0xffd782, 5.5, 28, 1.4);
  sgTreeGlow.position.set(0, 6.2, 0);
  snowGlobeWorld.add(sgTreeGlow);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2 + 0.25;
    const dist = 12.2 + (i % 2) * 1.8;
    const pine = createFairyPineTree({ height: 3.4 + (i % 3) * 0.7, radius: 1.15, layers: 4 });
    pine.position.set(Math.cos(a) * dist, 0, Math.sin(a) * dist);
    snowGlobeWorld.add(pine);
  }
  const sgSleighOrbit = new THREE.Group();
  const sgSantaTeam = createSantaSleighTeam(1.45);
  sgSantaTeam.position.set(6.4, 5.2, 0);
  sgSantaTeam.rotation.y = Math.PI / 2; // +X forward aligns with -Z tangent velocity!
  tagInteractive(sgSantaTeam, {
    type: 'santaSleigh',
    label: '🎅 点击圣诞老人雪橇：掉落一个小礼盒到雪地！（最多保留 10 个）'
  });
  sgSleighOrbit.add(sgSantaTeam);
  const sleighLight = new THREE.PointLight(0xffcf6e, 3.2, 12);
  sleighLight.position.set(6.4, 5.4, 0);
  sgSleighOrbit.add(sleighLight);
  snowGlobeWorld.add(sgSleighOrbit);
  const RIBBON_SEGS = 96;
  const ribbonHistory = [];
  const ribbonPositions = new Float32Array(RIBBON_SEGS * 2 * 3);
  const ribbonColors = new Float32Array(RIBBON_SEGS * 2 * 3);
  const ribbonIndices = [];
  for (let i = 0; i < RIBBON_SEGS - 1; i++) {
    const a = i * 2;
    const b = i * 2 + 1;
    const c = (i + 1) * 2;
    const d = (i + 1) * 2 + 1;
    ribbonIndices.push(a, b, c, b, d, c);
  }
  const ribbonGeo = new THREE.BufferGeometry();
  ribbonGeo.setAttribute('position', new THREE.BufferAttribute(ribbonPositions, 3));
  ribbonGeo.setAttribute('color', new THREE.BufferAttribute(ribbonColors, 3));
  ribbonGeo.setIndex(ribbonIndices);
  const ribbonMesh = new THREE.Mesh(
    ribbonGeo,
    new THREE.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      opacity: 0.48,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  ribbonMesh.frustumCulled = false;
  snowGlobeWorld.add(ribbonMesh);
  const starSparkleTex = createStarSparkleTexture();
  const TRAIL_COUNT = 320;
  const trailPositions = new Float32Array(TRAIL_COUNT * 3);
  const trailColors = new Float32Array(TRAIL_COUNT * 3);
  const trailBaseColors = new Float32Array(TRAIL_COUNT * 3);
  const trailAges = new Float32Array(TRAIL_COUNT);
  const trailVels = new Float32Array(TRAIL_COUNT * 3);
  for (let i = 0; i < TRAIL_COUNT; i++) {
    trailAges[i] = 99;
  }
  const trailGeo = new THREE.BufferGeometry();
  trailGeo.setAttribute('position', new THREE.BufferAttribute(trailPositions, 3));
  trailGeo.setAttribute('color', new THREE.BufferAttribute(trailColors, 3));
  const trailPoints = new THREE.Points(
    trailGeo,
    new THREE.PointsMaterial({
      size: 0.36,
      map: starSparkleTex,
      vertexColors: true,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  );
  trailPoints.frustumCulled = false;
  snowGlobeWorld.add(trailPoints);
  let trailCursor = 0;
  let ribbonSampleAccum = 0;
  const MAX_DROPPED_GIFTS = 10;
  const droppedGifts = [];
  const dropColors = [
    [0xd92c38, 0xffd35c],
    [0x248251, 0xffd35c],
    [0x3a82d6, 0xfff5e4],
    [0xe07834, 0xd92c38]
  ];
  let dropCounter = 0;
  function dropGiftFromSleigh() {
    if (droppedGifts.length >= MAX_DROPPED_GIFTS) {
      const oldest = droppedGifts.shift();
      snowGlobeWorld.remove(oldest.mesh);
    }
    const [boxCol, ribCol] = dropColors[dropCounter % dropColors.length];
    dropCounter += 1;
    const gift = new THREE.Group();
    const box = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.4, 0.48),
      new THREE.MeshStandardMaterial({ color: boxCol, roughness: 0.42 })
    );
    box.castShadow = true;
    const r1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.42, 0.09),
      new THREE.MeshStandardMaterial({ color: ribCol, metalness: 0.35, roughness: 0.25 })
    );
    const r2 = new THREE.Mesh(
      new THREE.BoxGeometry(0.09, 0.42, 0.5),
      new THREE.MeshStandardMaterial({ color: ribCol, metalness: 0.35, roughness: 0.25 })
    );
    const bow = new THREE.Mesh(
      new THREE.TorusGeometry(0.1, 0.03, 6, 12),
      new THREE.MeshStandardMaterial({ color: ribCol, metalness: 0.4 })
    );
    bow.position.y = 0.24;
    gift.add(box, r1, r2, bow);
    sgSleighOrbit.updateMatrixWorld(true);
    const worldPos = new THREE.Vector3(-0.3, 0.15, 0);
    sgSantaTeam.localToWorld(worldPos);
    worldPos.sub(snowGlobeWorld.position);
    gift.position.copy(worldPos);
    snowGlobeWorld.add(gift);
    droppedGifts.push({
      mesh: gift,
      vy: -0.6,
      vx: (Math.random() - 0.5) * 0.6,
      vz: (Math.random() - 0.5) * 0.6,
      landed: false,
      spinY: (Math.random() - 0.5) * 3.5
    });
    return droppedGifts.length;
  }
  function startStarPlay(onActChange, onComplete) {
    sgCarolPlay.stage.visible = true;
    sgCarolPlay.startPlay({
      onActChange,
      onComplete: () => {
        sgCarolPlay.stage.visible = false;
        if (onComplete) onComplete();
      }
    });
  }
  function stopStarPlay() {
    sgCarolPlay.stopPlay();
    sgCarolPlay.stage.visible = false;
  }
  const bigDome = new THREE.Mesh(
    new THREE.SphereGeometry(18.5, 42, 32),
    new THREE.MeshPhysicalMaterial({
      color: 0xdff4ff,
      transparent: true,
      opacity: 0.16,
      roughness: 0.08,
      side: THREE.BackSide
    })
  );
  bigDome.position.y = 2.0;
  tagInteractive(bigDome, {
    type: 'snowGlobeExit',
    label: '🔮 双击任意处退出水晶球世界'
  });
  snowGlobeWorld.add(bigDome);
  const sgSnowCount = 550;
  const sgSnowPos = new Float32Array(sgSnowCount * 3);
  for (let i = 0; i < sgSnowCount; i++) {
    const r = Math.sqrt(Math.random()) * 16.5;
    const th = Math.random() * Math.PI * 2;
    sgSnowPos[i * 3] = Math.cos(th) * r;
    sgSnowPos[i * 3 + 1] = Math.random() * 16;
    sgSnowPos[i * 3 + 2] = Math.sin(th) * r;
  }
  const sgSnowGeo = new THREE.BufferGeometry();
  sgSnowGeo.setAttribute('position', new THREE.BufferAttribute(sgSnowPos, 3));
  const sgSnowPoints = new THREE.Points(
    sgSnowGeo,
    new THREE.PointsMaterial({
      size: 0.28,
      map: snowTexture,
      transparent: true,
      opacity: 0.9,
      depthWrite: false
    })
  );
  snowGlobeWorld.add(sgSnowPoints);
  const giftsState = {
    snowGlobe: { open: false, progress: 0, lidPivot: gift1.lidPivot, item: miniSnowGlobe, basePos: gift1Pos },
    stockings: { open: false, progress: 0, lidPivot: gift2.lidPivot, item: stockingsDisplay, basePos: gift2Pos },
    gingerRack: { open: false, progress: 0, lidPivot: gift3.lidPivot, item: gingerRack, basePos: gift3Pos }
  };
  function openGift(giftId) {
    const g = giftsState[giftId];
    if (!g) return false;
    const wasOpen = g.open;
    g.open = true;
    g.item.visible = true;
    return !wasOpen;
  }
  mergeStaticMeshes(
    group,
    [
      ...Object.values(giftsState).flatMap((g) => [g.lidPivot, g.item]),
      miniSleighPivot,
      stockingLeft,
      stockingRight,
      ...hangingCookies.map((hc) => hc.pivot)
    ],
    twinklingLights.map((l) => l.mat)
  );
  const _tailWorld = new THREE.Vector3();
  const _trainLookTarget = new THREE.Vector3();
  let sgSnowUploadAccum = 0;
  function update(dt, elapsed) {
    if (group.visible) {
      for (const l of twinklingLights) {
        l.mat.emissiveIntensity = 0.85 + Math.sin(elapsed * 3.2 + l.phase) * 0.75;
      }
    }
    if (snowGlobeWorld.visible) {
      for (const l of sgTreeLights) {
        l.mat.emissiveIntensity = 0.9 + Math.sin(elapsed * 3.5 + l.phase) * 0.8;
      }
    }
    Object.values(giftsState).forEach((g, idx) => {
      const target = g.open ? 1 : 0;
      g.progress += (target - g.progress) * Math.min(1, dt * 4.5);
      g.lidPivot.rotation.x = -g.progress * 2.15;
      if (g.open || g.progress > 0.02) {
        const s = Math.max(0.01, g.progress);
        g.item.scale.setScalar(s);
        g.item.position.y = g.basePos.y + 0.55 + g.progress * 0.65 + Math.sin(elapsed * 2 + idx) * 0.06;
        g.item.rotation.y = elapsed * 0.35 + idx;
      }
    });
    miniSleighPivot.rotation.y = elapsed * 1.1;
    miniSleighPivot.position.y = Math.sin(elapsed * 2.2) * 0.05;
    stockingLeft.rotation.z = 0.08 + Math.sin(elapsed * 2.1) * 0.08;
    stockingRight.rotation.z = -0.08 - Math.sin(elapsed * 2.1 + 0.4) * 0.08;
    for (const hc of hangingCookies) {
      hc.pivot.rotation.z = Math.sin(elapsed * 2.4 + hc.phase) * 0.14;
    }
    if (!snowGlobeWorld.visible) return;
    sgSleighOrbit.rotation.y = elapsed * 0.52;
    sgSantaTeam.position.y = 5.2 + Math.sin(elapsed * 1.6) * 0.85;
    sgSantaTeam.rotation.z = Math.cos(elapsed * 1.6) * 0.12;
    for (const deer of sgSantaTeam.userData.reindeer) {
      deer.userData.legs.forEach((leg, i) => {
        leg.rotation.z = (i < 2 ? -0.45 : 0.45) + Math.sin(elapsed * 8 + i) * 0.25;
      });
    }
    sgSleighOrbit.updateMatrixWorld(true);
    _tailWorld.set(-0.78, 0.14, 0);
    sgSantaTeam.localToWorld(_tailWorld);
    _tailWorld.sub(snowGlobeWorld.position);
    const tailWorld = _tailWorld;
    ribbonSampleAccum += dt;
    if (ribbonSampleAccum >= 0.045 || ribbonHistory.length === 0) {
      ribbonSampleAccum = 0;
      ribbonHistory.unshift(tailWorld.clone());
      if (ribbonHistory.length > RIBBON_SEGS) ribbonHistory.pop();
    }
    const rPos = ribbonGeo.attributes.position.array;
    const rCol = ribbonGeo.attributes.color.array;
    for (let i = 0; i < RIBBON_SEGS; i++) {
      const pt = ribbonHistory[Math.min(i, ribbonHistory.length - 1)] || tailWorld;
      const t = i / (RIBBON_SEGS - 1);
      const fade = Math.pow(1 - t, 1.55);
      const halfH = (0.28 * (1 - t * 0.85)) * (0.85 + 0.15 * Math.sin(elapsed * 4 - i * 0.35));
      const vA = i * 6;
      const vB = vA + 3;
      rPos[vA] = pt.x;
      rPos[vA + 1] = pt.y + halfH;
      rPos[vA + 2] = pt.z;
      rPos[vB] = pt.x;
      rPos[vB + 1] = pt.y - halfH;
      rPos[vB + 2] = pt.z;
      const cr = (0.72 + 0.28 * (1 - t)) * fade;
      const cg = (0.88 + 0.12 * (1 - t)) * fade;
      const cb = 1.0 * fade;
      rCol[vA] = cr;
      rCol[vA + 1] = cg;
      rCol[vA + 2] = cb;
      rCol[vB] = cr * 0.82;
      rCol[vB + 1] = cg * 0.92;
      rCol[vB + 2] = cb;
    }
    ribbonGeo.attributes.position.needsUpdate = true;
    ribbonGeo.attributes.color.needsUpdate = true;
    const sparklePalette = [
      [0.98, 0.99, 1.0],  // crisp starlight white
      [0.72, 0.92, 1.0],  // icy aurora cyan
      [1.0, 0.94, 0.74]   // pale champagne gold
    ];
    for (let s = 0; s < 2; s++) {
      const idx = trailCursor;
      trailCursor = (trailCursor + 1) % TRAIL_COUNT;
      trailPositions[idx * 3] = tailWorld.x + (Math.random() - 0.5) * 0.55;
      trailPositions[idx * 3 + 1] = tailWorld.y + (Math.random() - 0.5) * 0.42;
      trailPositions[idx * 3 + 2] = tailWorld.z + (Math.random() - 0.5) * 0.55;
      trailVels[idx * 3] = (Math.random() - 0.5) * 0.18;
      trailVels[idx * 3 + 1] = -0.09 - Math.random() * 0.12;
      trailVels[idx * 3 + 2] = (Math.random() - 0.5) * 0.18;
      const pal = sparklePalette[idx % sparklePalette.length];
      trailBaseColors[idx * 3] = pal[0];
      trailBaseColors[idx * 3 + 1] = pal[1];
      trailBaseColors[idx * 3 + 2] = pal[2];
      trailAges[idx] = 0;
    }
    const TRAIL_LIFE = 4.2;
    for (let i = 0; i < TRAIL_COUNT; i++) {
      if (trailAges[i] < TRAIL_LIFE) {
        trailAges[i] += dt;
        const life = Math.max(0, 1 - trailAges[i] / TRAIL_LIFE);
        const twinkle = 0.55 + 0.45 * Math.sin(elapsed * 9.5 + i * 1.7);
        const intensity = life * life * twinkle;
        trailPositions[i * 3] += trailVels[i * 3] * dt;
        trailPositions[i * 3 + 1] += trailVels[i * 3 + 1] * dt;
        trailPositions[i * 3 + 2] += trailVels[i * 3 + 2] * dt;
        trailColors[i * 3] = trailBaseColors[i * 3] * intensity;
        trailColors[i * 3 + 1] = trailBaseColors[i * 3 + 1] * intensity;
        trailColors[i * 3 + 2] = trailBaseColors[i * 3 + 2] * intensity;
      } else {
        trailColors[i * 3] = 0;
        trailColors[i * 3 + 1] = 0;
        trailColors[i * 3 + 2] = 0;
      }
    }
    trailGeo.attributes.position.needsUpdate = true;
    trailGeo.attributes.color.needsUpdate = true;
    for (const dg of droppedGifts) {
      if (!dg.landed) {
        dg.vy -= 9.5 * dt;
        dg.mesh.position.x += dg.vx * dt;
        dg.mesh.position.y += dg.vy * dt;
        dg.mesh.position.z += dg.vz * dt;
        dg.mesh.rotation.y += dg.spinY * dt;
        if (dg.mesh.position.y <= 0.2) {
          dg.mesh.position.y = 0.2;
          if (Math.abs(dg.vy) > 1.8) {
            dg.vy = Math.abs(dg.vy) * 0.28;
            dg.vx *= 0.35;
            dg.vz *= 0.35;
          } else {
            dg.vy = 0;
            dg.landed = true;
          }
        }
      }
    }
    if (sgCarolPlay.stage.visible) {
      sgCarolPlay.update(dt, elapsed);
    }
    if (trainState.active) {
      trainState.progress += dt / trainState.duration;
      const headU = trainState.progress;
      const doorShouldBeOpen = headU < 0.12;
      const targetDoorAng = doorShouldBeOpen ? -1.65 : 0;
      trainState.doorAngle += (targetDoorAng - trainState.doorAngle) * Math.min(1, dt * 6);
      trunkDoorPivot.rotation.y = trainState.doorAngle;
      if (!doorShouldBeOpen && Math.abs(trainState.doorAngle) < 0.04) {
        trunkDoorGroup.visible = false;
      }
      let anyCarVisible = false;
      trainCars.forEach((car, idx) => {
        const carU = headU - CAR_OFFSETS[idx];
        if (carU > 0.008 && carU < 0.992) {
          car.visible = true;
          anyCarVisible = true;
          const pos = trackCurve.getPointAt(carU);
          const lookPt = trackCurve.getPointAt(Math.min(1, carU + 0.008));
          car.position.set(pos.x, pos.y + 0.04, pos.z);
          _trainLookTarget.set(
            lookPt.x + snowGlobeWorld.position.x,
            lookPt.y + 0.04 + snowGlobeWorld.position.y,
            lookPt.z + snowGlobeWorld.position.z
          );
          car.lookAt(_trainLookTarget);
          if (idx === 0) {
            trainHeadLight.position.set(pos.x, pos.y + 0.55, pos.z);
            trainHeadLight.intensity = 4.2;
          }
        } else {
          car.visible = false;
        }
      });
      if (!anyCarVisible && headU > 0.5) {
        trainHeadLight.intensity = 0;
      }
      const tailU = headU - CAR_OFFSETS[CAR_OFFSETS.length - 1];
      for (const n of trackNodes) {
        if (n.u <= headU + 0.015 && n.u >= tailU - 0.015) {
          n.glow = 1.0;
        } else {
          n.glow = Math.max(0, n.glow - dt * 0.42);
        }
        n.mat.emissiveIntensity = n.glow * 2.8;
        n.mat.opacity = n.glow > 0.02 ? 0.15 + n.glow * 0.85 : 0.0;
        n.mesh.scale.setScalar(0.55 + n.glow * 0.9);
      }
      if (tailU >= 1.02) {
        trainState.active = false;
        trainHeadLight.intensity = 0;
        trunkDoorGroup.visible = false;
        trainCars.forEach((c) => (c.visible = false));
        if (trainState.onComplete) trainState.onComplete();
      }
    } else {
      for (const n of trackNodes) {
        const wave = Math.sin(elapsed * 2.1 + n.phase);
        const pulse = wave > 0.45 ? Math.pow((wave - 0.45) / 0.55, 1.6) : 0;
        n.mat.emissiveIntensity = pulse * 2.2;
        n.mat.opacity = pulse > 0.02 ? 0.1 + pulse * 0.88 : 0.0;
        n.mesh.scale.setScalar(0.45 + pulse * 0.78);
      }
    }
    sgSnowUploadAccum += dt;
    if (sgSnowUploadAccum >= 0.032) {
      const stepDt = sgSnowUploadAccum;
      sgSnowUploadAccum = 0;
      const arr = sgSnowGeo.attributes.position.array;
      for (let i = 0; i < sgSnowCount; i++) {
        arr[i * 3 + 1] -= stepDt * (1.2 + (i % 5) * 0.25);
        arr[i * 3] += Math.sin(elapsed * 0.8 + i) * stepDt * 0.25;
        if (arr[i * 3 + 1] < 0) {
          arr[i * 3 + 1] = 15.5;
        }
      }
      sgSnowGeo.attributes.position.needsUpdate = true;
    }
  }
  function getTrainCabCameraPose(outPos, outLook) {
    if (!trainState.active) return false;
    const u = THREE.MathUtils.clamp(trainState.progress, 0.012, 0.975);
    const cabPt = trackCurve.getPointAt(u);
    const aheadPt = trackCurve.getPointAt(Math.min(0.996, u + 0.036));
    outPos.set(
      cabPt.x + snowGlobeWorld.position.x,
      cabPt.y + snowGlobeWorld.position.y + 0.44,
      cabPt.z + snowGlobeWorld.position.z
    );
    outLook.set(
      aheadPt.x + snowGlobeWorld.position.x,
      aheadPt.y + snowGlobeWorld.position.y + 0.38,
      aheadPt.z + snowGlobeWorld.position.z
    );
    return true;
  }
  return {
    group,
    snowGlobeWorld,
    giftsState,
    openGift,
    dropGiftFromSleigh,
    startStarPlay,
    stopStarPlay,
    launchSnowGlobeTrain,
    getTrainCabCameraPose,
    trainState,
    sgCarolPlay,
    update
  };
}
  return { createChristmasTreeAndGifts };
})();
const __mod_12 = (() => {
const { tagEditable, tagInteractive } = __mod_3;
const { CAROL_CHARACTER_PROFILES, createCarolCastAndPlay } = __mod_10;
function createChristmasCarolCorner(haloTexture) {
  const group = new THREE.Group();
  tagEditable(group, '📖 圣诞颂歌舞台');
  group.position.set(-5.2, 0, 4.6);
  const plaza = new THREE.Mesh(
    new THREE.CylinderGeometry(2.75, 2.95, 0.14, 28),
    new THREE.MeshStandardMaterial({ color: 0xc5cedb, roughness: 0.85 })
  );
  plaza.position.y = 0.07;
  plaza.receiveShadow = true;
  group.add(plaza);
  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.55, 0.8, 12),
    new THREE.MeshStandardMaterial({ color: 0x6b3e24, roughness: 0.7 })
  );
  pedestal.position.set(0, 0.45, -1.85);
  group.add(pedestal);
  const bookGroup = new THREE.Group();
  bookGroup.position.set(0, 0.92, -1.85);
  bookGroup.rotation.x = 0.45;
  const pageMat = new THREE.MeshStandardMaterial({
    color: 0xfff4dc,
    emissive: 0xffd578,
    emissiveIntensity: 0.25,
    roughness: 0.65
  });
  const coverMat = new THREE.MeshStandardMaterial({ color: 0x9b232b, roughness: 0.5 });
  const leftPage = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.76), pageMat);
  leftPage.position.x = -0.32;
  leftPage.rotation.z = 0.14;
  const rightPage = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 0.76), pageMat);
  rightPage.position.x = 0.32;
  rightPage.rotation.z = -0.14;
  const cover = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.04, 0.82), coverMat);
  cover.position.y = -0.04;
  bookGroup.add(cover, leftPage, rightPage);
  tagInteractive(bookGroup, {
    type: 'carolBook',
    label: '📖 《圣诞颂歌》故事书（点击观看人物现场演绎童话故事！）'
  });
  group.add(bookGroup);
  const cornerLight = new THREE.PointLight(0xffcf87, 2.6, 9, 1.5);
  cornerLight.position.set(0, 2.6, 0);
  group.add(cornerLight);
  const castPlay = createCarolCastAndPlay({
    haloTexture,
    includeTinytim: true,
    scale: 1,
    onInteract: (key) => {
      const profile = CAROL_CHARACTER_PROFILES[key];
      const name = profile ? `${profile.icon} ${profile.name}` : '🎭 圣诞颂歌人物';
      return {
        type: 'carolCharacter',
        characterId: key,
        label: `${name}（点击查看人物资料与故事事迹）`
      };
    }
  });
  castPlay.stage.position.set(0, 0.14, 0.05);
  group.add(castPlay.stage);
  function startStoryPlay(onActChange, onComplete) {
    castPlay.startPlay({ onActChange, onComplete });
  }
  function stopStoryPlay() {
    castPlay.stopPlay();
  }
  function update(dt, elapsed) {
    castPlay.update(dt, elapsed);
  }
  return {
    group,
    castPlay,
    startStoryPlay,
    stopStoryPlay,
    update
  };
}
  return { createChristmasCarolCorner };
})();
const __mod_14 = (() => {
const { createLuxuryChristmasStar, tagInteractive } = __mod_3;
const PHOTO_FRAME_SHAPES = [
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
function createParticlePhotoTreeWorld(snowTexture) {
  const root = new THREE.Group();
  root.position.set(-160, 0, 0);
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
  const treePivot = new THREE.Group();
  root.add(treePivot);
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
  const topGroup = new THREE.Group();
  root.add(topGroup);
  function buildTopObject() {
    while (topGroup.children.length > 0) topGroup.remove(topGroup.children[0]);
    if (style === 'xmas') {
      topGroup.position.set(0, treeHeight * S + 0.30, 0);
      const luxStar = createLuxuryChristmasStar({
        outerR: 4.3 * S,
        haloTexture: snowTexture,
        selfLit: true
      });
      topGroup.add(luxStar);
    } else {
      topGroup.position.set(0, (treeHeight + 4.5) * S, 0);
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
  const photoGroup = new THREE.Group();
  treePivot.add(photoGroup);
  let currentPhotos = [];
  const photoMedallions = [];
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
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const ray = new THREE.Mesh(new THREE.PlaneGeometry(0.08, i % 2 === 0 ? 1.55 : 1.05), burstHaloMat);
    ray.position.set(Math.cos(a) * 0.55, Math.sin(a) * 0.55, -0.005);
    ray.rotation.z = a - Math.PI / 2;
    lightBurstGroup.add(ray);
  }
  root.add(lightBurstGroup);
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
    const bg = ctx.createRadialGradient(W * 0.5, H * 0.45, 60, W * 0.5, H * 0.5, W * 0.8);
    bg.addColorStop(0, '#fbf3dc');
    bg.addColorStop(0.68, '#f4e4bf');
    bg.addColorStop(1, '#dfc28d');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);
    for (let i = 0; i < 2400; i++) {
      const px = (i * 223 + (i % 19) * 37) % W;
      const py = (i * 419 + (i % 23) * 53) % H;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 88, 36, 0.04)' : 'rgba(255, 250, 236, 0.14)';
      ctx.fillRect(px, py, 3, 2);
    }
    ctx.strokeStyle = '#9e7430';
    ctx.lineWidth = 6;
    ctx.strokeRect(48, 58, W - 96, H - 116);
    ctx.strokeStyle = 'rgba(158, 116, 48, 0.55)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(66, 76, W - 132, H - 152);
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
    const paperRoll = new THREE.Mesh(
      new THREE.CylinderGeometry(0.088, 0.088, SCROLL_W + 0.06, 20),
      parchmentRollMat
    );
    paperRoll.rotation.z = Math.PI / 2;
    const woodRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.044, 0.044, SCROLL_W + 0.34, 14),
      mahoganyMat
    );
    woodRod.rotation.z = Math.PI / 2;
    r.add(paperRoll, woodRod);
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
  const sheetGeo = new THREE.PlaneGeometry(SCROLL_W, SCROLL_H, 12, 16);
  const sPos = sheetGeo.attributes.position;
  for (let i = 0; i < sPos.count; i++) {
    const sy = sPos.getY(i) / (SCROLL_H * 0.5); // -1..+1
    const sx = sPos.getX(i) / (SCROLL_W * 0.5);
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
          inspect.t = Math.min(1, inspect.t + dt * 0.72);
          const t = inspect.t;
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
          const slideE = smoothStep(THREE.MathUtils.clamp((t - 0.2) / 0.44, 0, 1));
          _targetWorldPos.lerpVectors(_centerWorld, _leftWorld, slideE);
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
  return { createParticlePhotoTreeWorld, PHOTO_FRAME_SHAPES };
})();
const __mod_15 = (() => {
const { tagInteractive } = __mod_3;
function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}
/**
 * Procedural 512x512 Carved Whitewashed Lotus-Mandala Relief Texture (Image 3 tabletop & base!).
 */
function createCarvedMandalaTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  const cx = 256;
  const cy = 256;
  const bg = ctx.createRadialGradient(cx, cy, 12, cx, cy, 256);
  bg.addColorStop(0, '#f3eee4');
  bg.addColorStop(0.7, '#e6dfd1');
  bg.addColorStop(1, '#d4c9b5');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);
  const drawPetalRing = (count, rInner, rOuter, widthAng, fill, stroke) => {
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(rInner, 0);
      ctx.quadraticCurveTo((rInner + rOuter) * 0.52, -widthAng * rOuter, rOuter, 0);
      ctx.quadraticCurveTo((rInner + rOuter) * 0.52, widthAng * rOuter, rInner, 0);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2.2;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(rInner + 6, 0);
      ctx.lineTo(rOuter - 8, 0);
      ctx.strokeStyle = 'rgba(135, 118, 96, 0.35)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
      ctx.restore();
    }
  };
  ctx.strokeStyle = 'rgba(120, 104, 82, 0.38)';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(cx, cy, 236, 0, Math.PI * 2);
  ctx.stroke();
  drawPetalRing(20, 138, 232, 0.145, '#f4efe6', '#a89a82');
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.PI / 20);
  ctx.translate(-cx, -cy);
  drawPetalRing(20, 110, 178, 0.12, '#ebe4d6', '#9b8d75');
  ctx.restore();
  ctx.strokeStyle = '#9e8f77';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(cx, cy, 112, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    ctx.fillStyle = '#f8f5ee';
    ctx.beginPath();
    ctx.arc(cx + Math.cos(a) * 102, cy + Math.sin(a) * 102, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#9c8e78';
    ctx.lineWidth = 1.2;
    ctx.stroke();
  }
  drawPetalRing(14, 34, 92, 0.17, '#f7f3eb', '#a3947c');
  drawPetalRing(10, 14, 52, 0.22, '#efe8da', '#96876f');
  ctx.fillStyle = '#f9f6ef';
  ctx.beginPath();
  ctx.arc(cx, cy, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#9b8c74';
  ctx.lineWidth = 2.5;
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
/**
 * Procedural spiral-fluted warm natural oak texture for the turned wooden pedestal leg (Image 3).
 */
function createSpiralWoodTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#cfb089';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = -8; i < 16; i++) {
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(138, 98, 58, 0.28)' : 'rgba(255, 244, 224, 0.24)';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.moveTo(i * 24, 0);
    ctx.lineTo(i * 24 + 90, 256);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  return tex;
}
/**
 * Procedural Dusty-Blue & Cream Vertical Striped Pleated Shade Texture (Image 4!).
 */
function createStripedLampShadeTexture() {
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');
  const stripes = 36;
  const sw = 512 / stripes;
  for (let i = 0; i < stripes; i++) {
    const isBlue = i % 2 === 0;
    const grad = ctx.createLinearGradient(i * sw, 0, (i + 1) * sw, 0);
    if (isBlue) {
      grad.addColorStop(0, '#44607d');
      grad.addColorStop(0.5, '#6281a0');
      grad.addColorStop(1, '#3e5975');
    } else {
      grad.addColorStop(0, '#e6dac2');
      grad.addColorStop(0.5, '#fcf5e6');
      grad.addColorStop(1, '#e1d3b9');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(i * sw, 0, sw + 0.5, 256);
  }
  const glow = ctx.createLinearGradient(0, 0, 0, 256);
  glow.addColorStop(0, 'rgba(30, 42, 58, 0.14)');
  glow.addColorStop(0.65, 'rgba(255, 232, 185, 0.10)');
  glow.addColorStop(1, 'rgba(255, 215, 140, 0.18)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}
/**
 * Procedural Blue-and-Cream French Toile-de-Jouy Floral Ruffle Trim Texture (Image 4 bottom skirt!).
 */
function createToileFloralTrimTexture() {
  const c = makeCanvas(512, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f5eedc';
  ctx.fillRect(0, 0, 512, 128);
  for (let i = 0; i < 16; i++) {
    const bx = i * 32 + 16;
    const by = 58 + (i % 2 === 0 ? -6 : 8);
    ctx.strokeStyle = '#486888';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(bx - 12, by + 26);
    ctx.quadraticCurveTo(bx - 2, by, bx + 10, by - 24);
    ctx.stroke();
    ctx.fillStyle = '#4c6d8e';
    [
      [-7, 10, 6, 3, -0.5],
      [6, 4, 6, 3, 0.6],
      [-5, -10, 5, 3, -0.7],
      [8, -14, 5, 3, 0.4]
    ].forEach(([dx, dy, rx, ry, rot]) => {
      ctx.save();
      ctx.translate(bx + dx, by + dy);
      ctx.rotate(rot);
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    ctx.fillStyle = '#365474';
    ctx.beginPath();
    ctx.arc(bx + 2, by - 4, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = '#d4cbb8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 122);
  ctx.lineTo(512, 122);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}
/**
 * Helper to create a glowing 5-pointed star or 4-pointed diamond sparkle mesh (Image 2!).
 */
function makeGlowingWallStar(pointsCount, rOuter, rInner, mat) {
  const shape = new THREE.Shape();
  for (let i = 0; i < pointsCount * 2; i++) {
    const r = i % 2 === 0 ? rOuter : rInner;
    const a = (i / (pointsCount * 2)) * Math.PI * 2 + Math.PI / 2;
    if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
    else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  shape.closePath();
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.024,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.012,
    bevelSegments: 2
  });
  geo.center();
  return new THREE.Mesh(geo, mat);
}
/**
 * Builds an Image-1 & Image-2 French Striped Curtain Wall:
 *  - Dusty slate-blue & creamy ivory-white vertical pleated stripes
 *  - Overlapping scalloped dusty-blue fabric valance across the top
 *  - Double glossy burgundy-wine & champagne-cream draped satin swags
 *  - Glowing 5-pointed golden stars at every swag peak + scattered 4-pointed diamond stars on the stripes!
 */
function createStripedValanceWall({
  width = 4.9,
  height = 2.86,
  swags = 4,
  haloTexture = null,
  includePointLight = false,
  starExcludeRange = null
}) {
  const wall = new THREE.Group();
  const starMaterials = [];
  const starHalos = [];
  const wallLights = [];
  const dustyBlueFabric = new THREE.MeshStandardMaterial({ color: 0x5c7c9c, roughness: 0.84 });
  const creamStripeFabric = new THREE.MeshStandardMaterial({ color: 0xf4efe2, roughness: 0.86 });
  const valanceBlueMat = new THREE.MeshStandardMaterial({ color: 0x62809d, roughness: 0.82 });
  const makeWovenSatinMaps = (baseHex, highlightHex, shadowHex) => {
    const sc = makeCanvas(512, 128);
    const sctx = sc.getContext('2d');
    const bc = makeCanvas(512, 128);
    const bctx = bc.getContext('2d');
    const g = sctx.createLinearGradient(0, 0, 0, 128);
    g.addColorStop(0.0, shadowHex);
    g.addColorStop(0.08, baseHex);
    g.addColorStop(0.45, highlightHex);
    g.addColorStop(0.58, baseHex);
    g.addColorStop(0.92, baseHex);
    g.addColorStop(1.0, shadowHex);
    sctx.fillStyle = g;
    sctx.fillRect(0, 0, 512, 128);
    bctx.fillStyle = '#808080';
    bctx.fillRect(0, 0, 512, 128);
    for (let y = 0; y < 128; y += 3) {
      sctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)';
      sctx.fillRect(0, y, 512, 1.5);
    }
    for (let i = 0; i < 9; i++) {
      const x0 = i * 62 - 20;
      const grad = sctx.createLinearGradient(x0, 0, x0 + 55, 128);
      grad.addColorStop(0.0, 'rgba(0,0,0,0.0)');
      grad.addColorStop(0.35, 'rgba(255,255,255,0.24)');
      grad.addColorStop(0.65, 'rgba(0,0,0,0.22)');
      grad.addColorStop(1.0, 'rgba(0,0,0,0.0)');
      sctx.fillStyle = grad;
      sctx.beginPath();
      sctx.moveTo(x0, 0);
      sctx.lineTo(x0 + 36, 0);
      sctx.lineTo(x0 + 78, 128);
      sctx.lineTo(x0 + 42, 128);
      sctx.closePath();
      sctx.fill();
      bctx.strokeStyle = 'rgba(225,225,225,0.45)';
      bctx.lineWidth = 7;
      bctx.beginPath();
      bctx.moveTo(x0 + 14, 0);
      bctx.lineTo(x0 + 56, 128);
      bctx.stroke();
    }
    const colorTex = new THREE.CanvasTexture(sc);
    colorTex.colorSpace = THREE.SRGBColorSpace;
    const bumpTex = new THREE.CanvasTexture(bc);
    return { colorTex, bumpTex };
  };
  const burgMaps = makeWovenSatinMaps('#6d0b18', '#b82438', '#36040a');
  const burgundySatin = new THREE.MeshPhysicalMaterial({
    map: burgMaps.colorTex,
    bumpMap: burgMaps.bumpTex,
    bumpScale: 0.008,
    roughness: 0.22,
    metalness: 0.12,
    clearcoat: 0.55,
    clearcoatRoughness: 0.26,
    sheen: 1.0,
    sheenColor: new THREE.Color(0xe0485c),
    sheenRoughness: 0.28,
    side: THREE.DoubleSide
  });
  const champMaps = makeWovenSatinMaps('#f0ddb3', '#fffcf2', '#bfa472');
  const champagneSatin = new THREE.MeshPhysicalMaterial({
    map: champMaps.colorTex,
    bumpMap: champMaps.bumpTex,
    bumpScale: 0.008,
    roughness: 0.20,
    metalness: 0.06,
    clearcoat: 0.50,
    clearcoatRoughness: 0.24,
    sheen: 1.0,
    sheenColor: new THREE.Color(0xfffdf5),
    sheenRoughness: 0.26,
    side: THREE.DoubleSide
  });
  const createSatinSwagGeometry = (x0, x1, topY, sagDepth, zBase, ribbonWidth) => {
    const segU = 40;
    const segV = 8;
    const positions = [];
    const uvs = [];
    const indices = [];
    const k = 2.6;
    const coshHalf = Math.cosh(k * 0.5);
    const catenaryY = (u) => {
      const drop = (coshHalf - Math.cosh(k * (u - 0.5))) / (coshHalf - 1);
      return topY - drop * sagDepth;
    };
    const span = x1 - x0;
    for (let i = 0; i <= segU; i++) {
      const u = i / segU;
      const cx = x0 + u * span;
      const cy = catenaryY(u);
      const eps = 0.002;
      const dx = span * eps * 2;
      const dy = catenaryY(Math.min(1, u + eps)) - catenaryY(Math.max(0, u - eps));
      const tLen = Math.hypot(dx, dy) || 1;
      const tx = dx / tLen;
      const ty = dy / tLen;
      const nx = ty;
      const ny = -tx;
      const edgeDist = Math.min(u, 1 - u);
      const gatherFactor = 1 - 0.62 * Math.exp(-edgeDist * 14);
      const effectiveHalfW = (ribbonWidth * 0.5) * gatherFactor;
      const sagNorm = (topY - cy) / Math.max(0.001, sagDepth);
      for (let j = 0; j <= segV; j++) {
        const v = j / segV; // 0 = top taut edge, 1 = bottom gravity-draped edge
        const vn = (v - 0.5) * 2; // -1..+1
        const pinPleat = Math.exp(-edgeDist * 11) * Math.sin(v * Math.PI * 3) * 0.016;
        const drapeFold = sagNorm * Math.sin((u * 4.5 + v * 0.85) * Math.PI) * 0.008;
        const gravityTiltZ = v * sagNorm * 0.024;
        const px = cx + nx * (vn * effectiveHalfW);
        const py = cy + ny * (vn * effectiveHalfW);
        const pz = zBase + sagNorm * 0.018 + gravityTiltZ + pinPleat + drapeFold;
        positions.push(px, py, pz);
        uvs.push(u, v);
      }
    }
    const row = segV + 1;
    for (let i = 0; i < segU; i++) {
      for (let j = 0; j < segV; j++) {
        const a = i * row + j;
        const b = (i + 1) * row + j;
        const c = (i + 1) * row + (j + 1);
        const d = i * row + (j + 1);
        indices.push(a, b, d, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  };
  const stripeCount = Math.max(12, Math.round(width * 5.2));
  const stripeW = width / stripeCount;
  const pleatGeo = new THREE.CylinderGeometry(stripeW * 0.54, stripeW * 0.54, height, 10);
  for (let i = 0; i < stripeCount; i++) {
    const sx = -width / 2 + (i + 0.5) * stripeW;
    const pleat = new THREE.Mesh(pleatGeo, i % 2 === 0 ? dustyBlueFabric : creamStripeFabric);
    pleat.scale.set(1, 1, 0.36);
    pleat.position.set(sx, height / 2, 0);
    wall.add(pleat);
  }
  const valanceTopY = height - 0.34;
  const valanceHeader = new THREE.Mesh(new THREE.BoxGeometry(width + 0.04, 0.68, 0.12), valanceBlueMat);
  valanceHeader.position.set(0, valanceTopY, 0.06);
  wall.add(valanceHeader);
  const scallopCount = swags * 2;
  const scallopSpan = width / scallopCount;
  const scallopGeo = new THREE.CylinderGeometry(scallopSpan * 0.58, scallopSpan * 0.58, 0.075, 16);
  for (let i = 0; i < scallopCount; i++) {
    const cx = -width / 2 + (i + 0.5) * scallopSpan;
    const lappet = new THREE.Mesh(scallopGeo, valanceBlueMat);
    lappet.rotation.x = Math.PI / 2;
    lappet.scale.set(1.02, 1, 0.72);
    lappet.position.set(cx, height - 0.68, 0.095 + (i % 2) * 0.012);
    wall.add(lappet);
  }
  const swagSpan = width / swags;
  const peakXs = [];
  for (let i = 0; i < swags; i++) {
    const x0 = -width / 2 + i * swagSpan;
    const x1 = x0 + swagSpan;
    if (i > 0) peakXs.push(x0);
    const redGeo = createSatinSwagGeometry(x0, x1, height - 0.22, 0.28, 0.148, 0.056);
    wall.add(new THREE.Mesh(redGeo, burgundySatin));
    const creamGeo = createSatinSwagGeometry(x0, x1, height - 0.27, 0.44, 0.136, 0.052);
    wall.add(new THREE.Mesh(creamGeo, champagneSatin));
  }
  const addLitStar = (x, y, z, pts, rOuter, rInner, phase) => {
    if (starExcludeRange && x >= starExcludeRange[0] && x <= starExcludeRange[1]) return;
    const mat = new THREE.MeshStandardMaterial({
      color: 0xfff8dc,
      emissive: 0xffd568,
      emissiveIntensity: 2.0,
      roughness: 0.25
    });
    const mesh = makeGlowingWallStar(pts, rOuter, rInner, mat);
    mesh.position.set(x, y, z);
    wall.add(mesh);
    starMaterials.push({ mat, phase });
    if (haloTexture) {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTexture,
          color: 0xffe291,
          transparent: true,
          opacity: 0.72,
          depthWrite: false
        })
      );
      sp.scale.set(rOuter * 5.2, rOuter * 5.2, 1);
      sp.position.set(x, y, z + 0.03);
      wall.add(sp);
      starHalos.push({ sprite: sp, baseScale: rOuter * 5.2, phase });
    }
  };
  peakXs.forEach((px, idx) => {
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), burgundySatin);
    knot.scale.set(1.15, 0.85, 0.6);
    knot.position.set(px, height - 0.24, 0.16);
    wall.add(knot);
    addLitStar(px, height - 0.22, 0.21, 5, 0.145, 0.062, idx * 1.3);
  });
  const tilePattern = [
    [-0.36, 0.56, 0.115],
    [-0.08, 0.34, 0.145],
    [0.24, 0.52, 0.115],
    [0.39, 0.24, 0.105]
  ];
  const repeats = Math.max(1, Math.round(width / 2.4));
  const repeatW = width / repeats;
  for (let r = 0; r < repeats; r++) {
    const centerX = -width / 2 + (r + 0.5) * repeatW;
    tilePattern.forEach(([nx, ny, rad], idx) => {
      const sx = centerX + nx * repeatW;
      const sy = ny * (height - 0.85) + 0.22;
      addLitStar(sx, sy, 0.12, 4, rad, rad * 0.28, (r * 4 + idx) * 0.95);
    });
  }
  if (includePointLight) {
    const warmStarPt = new THREE.PointLight(0xffdf94, 2.8, 7.5, 1.4);
    warmStarPt.position.set(0, height * 0.62, 0.65);
    wall.add(warmStarPt);
    wallLights.push({ light: warmStarPt, phase: 0.6 });
  }
  return { group: wall, starMaterials, starHalos, wallLights };
}
/**
 * Builds the Image-3 Carved Lotus-Mandala Round Wooden Side Table:
 *  - Natural honey-oak circular rim + clear protective glass pane
 *  - Whitewashed carved lotus-mandala relief tabletop
 *  - Lathe-turned spiral-fluted solid-wood pedestal leg
 *  - Matching carved floral medallion circular base
 */
function createCarvedMandalaSideTable() {
  const table = new THREE.Group();
  const mandalaTex = createCarvedMandalaTexture();
  const spiralWoodTex = createSpiralWoodTexture();
  const oakMat = new THREE.MeshStandardMaterial({
    color: 0xcba67c,
    roughness: 0.56,
    metalness: 0.05
  });
  const spiralOakMat = new THREE.MeshStandardMaterial({
    map: spiralWoodTex,
    roughness: 0.58,
    metalness: 0.04
  });
  const carvedTopMat = new THREE.MeshStandardMaterial({
    map: mandalaTex,
    bumpMap: mandalaTex,
    bumpScale: 0.025,
    roughness: 0.68
  });
  const glassTopMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.06,
    metalness: 0.05,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.2
  });
  const tableH = 0.62;
  const topR = 0.34;
  const baseDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.23, 0.045, 28), [
    oakMat,
    carvedTopMat,
    oakMat
  ]);
  baseDisc.position.y = 0.0225;
  baseDisc.castShadow = true;
  baseDisc.receiveShadow = true;
  const baseRim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.016, 10, 28), oakMat);
  baseRim.rotation.x = Math.PI / 2;
  baseRim.position.y = 0.036;
  table.add(baseDisc, baseRim);
  const legPts = [
    new THREE.Vector2(0.068, 0.04),
    new THREE.Vector2(0.064, 0.11),
    new THREE.Vector2(0.046, 0.16),
    new THREE.Vector2(0.055, 0.18),
    new THREE.Vector2(0.042, 0.21),
    new THREE.Vector2(0.072, 0.31), // plump spiral-fluted baluster belly
    new THREE.Vector2(0.074, 0.36),
    new THREE.Vector2(0.044, 0.44),
    new THREE.Vector2(0.056, 0.47),
    new THREE.Vector2(0.038, 0.51),
    new THREE.Vector2(0.054, 0.57)
  ];
  const leg = new THREE.Mesh(new THREE.LatheGeometry(legPts, 24), spiralOakMat);
  leg.castShadow = true;
  table.add(leg);
  const topUnder = new THREE.Mesh(new THREE.CylinderGeometry(topR, topR * 0.96, 0.042, 32), oakMat);
  topUnder.position.y = tableH - 0.021;
  topUnder.castShadow = true;
  const carvedInset = new THREE.Mesh(new THREE.CylinderGeometry(topR - 0.026, topR - 0.026, 0.012, 32), [
    oakMat,
    carvedTopMat,
    oakMat
  ]);
  carvedInset.position.y = tableH + 0.002;
  carvedInset.receiveShadow = true;
  const rimRing = new THREE.Mesh(new THREE.TorusGeometry(topR - 0.014, 0.022, 12, 36), oakMat);
  rimRing.rotation.x = Math.PI / 2;
  rimRing.position.y = tableH + 0.004;
  const glassPane = new THREE.Mesh(new THREE.CylinderGeometry(topR - 0.024, topR - 0.024, 0.006, 32), glassTopMat);
  glassPane.position.y = tableH + 0.014;
  table.add(topUnder, carvedInset, rimRing, glassPane);
  tagInteractive(table, {
    type: 'cabinFeature',
    label: '🪵 法式浮雕莲花圆边几：白洗木雕曼陀罗花纹桌面配螺旋车木立柱，精致复古！'
  });
  return { group: table, topY: tableH + 0.017 };
}
/**
 * Builds the Image-4 Vintage French Striped Dome Table Lamp:
 *  - Stepped antique brass base & slender brass stem
 *  - Fluted clear-glass baluster vase body with visible inner brass rod
 *  - Pleated dusty-blue & cream vertical striped dome shade glowing warmly
 *  - Scalloped blue-and-cream Toile-de-Jouy floral ruffled lower skirt
 *  - Antique brass urn finial + twin beaded brass pull-chains with ball drops
 */
function createVintageStripedDomeLamp(haloTexture = null) {
  const lamp = new THREE.Group();
  const stripeTex = createStripedLampShadeTexture();
  const toileTex = createToileFloralTrimTexture();
  const brassMat = new THREE.MeshStandardMaterial({
    color: 0xd4ae52,
    roughness: 0.24,
    metalness: 0.86
  });
  const flutedGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xeef5f8,
    roughness: 0.08,
    metalness: 0.06,
    clearcoat: 1.0,
    transparent: true,
    opacity: 0.46
  });
  const shadeMat = new THREE.MeshStandardMaterial({
    map: stripeTex,
    emissive: 0xffd280,
    emissiveMap: stripeTex,
    emissiveIntensity: 0.68,
    roughness: 0.72,
    side: THREE.DoubleSide
  });
  const toileMat = new THREE.MeshStandardMaterial({
    map: toileTex,
    emissive: 0xffd691,
    emissiveMap: toileTex,
    emissiveIntensity: 0.42,
    roughness: 0.78,
    side: THREE.DoubleSide
  });
  const basePts = [
    new THREE.Vector2(0.098, 0.0),
    new THREE.Vector2(0.102, 0.016),
    new THREE.Vector2(0.082, 0.032),
    new THREE.Vector2(0.068, 0.052),
    new THREE.Vector2(0.036, 0.072),
    new THREE.Vector2(0.022, 0.095),
    new THREE.Vector2(0.018, 0.145),
    new THREE.Vector2(0.034, 0.16)
  ];
  const brassBase = new THREE.Mesh(new THREE.LatheGeometry(basePts, 24), brassMat);
  brassBase.castShadow = true;
  lamp.add(brassBase);
  const innerRod = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.26, 8), brassMat);
  innerRod.position.y = 0.28;
  lamp.add(innerRod);
  const glassPts = [
    new THREE.Vector2(0.03, 0.155),
    new THREE.Vector2(0.062, 0.18),
    new THREE.Vector2(0.068, 0.23),
    new THREE.Vector2(0.088, 0.29),
    new THREE.Vector2(0.084, 0.335),
    new THREE.Vector2(0.044, 0.37),
    new THREE.Vector2(0.022, 0.405)
  ];
  const glassBody = new THREE.Mesh(new THREE.LatheGeometry(glassPts, 24), flutedGlassMat);
  lamp.add(glassBody);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.CapsuleGeometry(0.006, 0.15, 4, 6), flutedGlassMat);
    rib.position.set(Math.cos(a) * 0.078, 0.275, Math.sin(a) * 0.078);
    lamp.add(rib);
  }
  const neckCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.024, 0.03, 14), brassMat);
  neckCollar.position.y = 0.415;
  lamp.add(neckCollar);
  const shadeR = 0.255;
  const shadeBaseY = 0.42;
  const domeGeo = new THREE.SphereGeometry(shadeR, 36, 18, 0, Math.PI * 2, 0, Math.PI * 0.52);
  const dome = new THREE.Mesh(domeGeo, shadeMat);
  dome.scale.set(1, 0.86, 1);
  dome.position.y = shadeBaseY;
  dome.castShadow = true;
  lamp.add(dome);
  const skirtBand = new THREE.Mesh(
    new THREE.CylinderGeometry(shadeR * 1.005, shadeR * 1.05, 0.056, 36, 1, true),
    toileMat
  );
  skirtBand.position.y = shadeBaseY - 0.022;
  lamp.add(skirtBand);
  const lappetGeo = new THREE.CircleGeometry(0.038, 12);
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const flap = new THREE.Mesh(lappetGeo, toileMat);
    flap.position.set(Math.cos(a) * (shadeR * 1.035), shadeBaseY - 0.05, Math.sin(a) * (shadeR * 1.035));
    flap.rotation.y = Math.PI / 2 - a;
    flap.rotation.x = -0.18;
    lamp.add(flap);
  }
  const topCap = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.048, 0.018, 18), brassMat);
  topCap.position.y = shadeBaseY + shadeR * 0.86 + 0.004;
  const finialStem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.014, 0.055, 10), brassMat);
  finialStem.position.y = shadeBaseY + shadeR * 0.86 + 0.038;
  const finialOrb = new THREE.Mesh(new THREE.SphereGeometry(0.016, 10, 8), brassMat);
  finialOrb.position.y = shadeBaseY + shadeR * 0.86 + 0.055;
  const finialTip = new THREE.Mesh(new THREE.ConeGeometry(0.009, 0.028, 8), brassMat);
  finialTip.position.y = shadeBaseY + shadeR * 0.86 + 0.08;
  lamp.add(topCap, finialStem, finialOrb, finialTip);
  [-0.125, 0.125].forEach((px) => {
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.0028, 0.0028, 0.14, 6), brassMat);
    chain.position.set(px, shadeBaseY - 0.095, 0.02);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 8), brassMat);
    ball.position.set(px, shadeBaseY - 0.168, 0.02);
    lamp.add(chain, ball);
  });
  const bulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.038, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0xfff3cc })
  );
  bulb.position.y = shadeBaseY + 0.06;
  lamp.add(bulb);
  const lampLight = new THREE.PointLight(0xffd68c, 3.2, 5.5, 1.5);
  lampLight.position.set(0, shadeBaseY - 0.02, 0.05);
  lamp.add(lampLight);
  if (haloTexture) {
    const glowSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTexture,
        color: 0xffde95,
        transparent: true,
        opacity: 0.48,
        depthWrite: false
      })
    );
    glowSprite.scale.set(0.85, 0.85, 1);
    glowSprite.position.set(0, shadeBaseY + 0.02, 0.05);
    lamp.add(glowSprite);
  }
  tagInteractive(lamp, {
    type: 'cabinFeature',
    label: '🛋️ 法式复古条纹穹顶台灯：雾蓝奶油褶皱灯罩、约依印花波浪花边、竖棱玻璃瓶身与双黄铜拉链！'
  });
  return { group: lamp, lampLight };
}
/**
 * Builds the French White Carved Victorian Fireplace matching the user's photo:
 *  - Tall white overmantel chimney-breast with raised French rectangular frame molding & corner scrolls
 *  - Lush evergreen Christmas wreath with crimson velvet bow, red berries & tiny warm lights
 *  - Carved white classical mantel surround with central cartouche & floral pilaster rosettes
 *  - Cascading evergreen pine & red berry mantel garland draped across the shelf & down both sides
 *  - 4 antique brass candlesticks (2 left, 2 right) with glowing white taper candles
 *  - Matte-black cast-iron surround & arched Victorian hood + iron grate + glowing logs & dancing flames
 *  - 2 chunky ivory pillar candles on the right side of the black hearth slate
 */
function createFrenchWhiteFireplace(haloTexture = null) {
  const fp = new THREE.Group();
  const whitePlasterMat = new THREE.MeshStandardMaterial({ color: 0xf7f5f0, roughness: 0.52 });
  const trimPlasterMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.42 });
  const castIronMat = new THREE.MeshStandardMaterial({ color: 0x1d1d21, roughness: 0.56, metalness: 0.45 });
  const slateHearthMat = new THREE.MeshStandardMaterial({ color: 0x222328, roughness: 0.48, metalness: 0.15 });
  const firebackMat = new THREE.MeshStandardMaterial({ color: 0x110d0c, roughness: 0.96 });
  const pineMat = new THREE.MeshStandardMaterial({ color: 0x234c2b, roughness: 0.88 });
  const pineLightMat = new THREE.MeshStandardMaterial({ color: 0x33663a, roughness: 0.86 });
  const berryRedMat = new THREE.MeshStandardMaterial({ color: 0xb81826, roughness: 0.36 });
  const velvetBowMat = new THREE.MeshStandardMaterial({ color: 0x9e1120, roughness: 0.65 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xc9a148, metalness: 0.84, roughness: 0.26 });
  const candleWaxMat = new THREE.MeshStandardMaterial({ color: 0xfffaf0, roughness: 0.45 });
  const logBarkMat = new THREE.MeshStandardMaterial({ color: 0x3a2417, roughness: 0.92 });
  const emberMat = new THREE.MeshStandardMaterial({
    color: 0xff5a18,
    emissive: 0xff4500,
    emissiveIntensity: 2.0,
    roughness: 0.8
  });
  const hearthSlate = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.045, 0.62), slateHearthMat);
  hearthSlate.position.set(0, 0.0225, 0.18);
  hearthSlate.receiveShadow = true;
  fp.add(hearthSlate);
  const upperChimneyBreast = new THREE.Mesh(new THREE.BoxGeometry(1.48, 1.86, 0.32), whitePlasterMat);
  upperChimneyBreast.position.set(0, 1.89, -0.02);
  fp.add(upperChimneyBreast);
  [-0.59, 0.59].forEach((px) => {
    const sidePier = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.96, 0.32), whitePlasterMat);
    sidePier.position.set(px, 0.48, -0.02);
    fp.add(sidePier);
  });
  const frameTop = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.04, 0.03), trimPlasterMat);
  frameTop.position.set(0, 2.62, 0.155);
  const frameBot = frameTop.clone();
  frameBot.position.y = 1.42;
  const frameLeft = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.24, 0.03), trimPlasterMat);
  frameLeft.position.set(-0.56, 2.02, 0.155);
  const frameRight = frameLeft.clone();
  frameRight.position.x = 0.56;
  fp.add(frameTop, frameBot, frameLeft, frameRight);
  [-0.49, 0.49].forEach((cx) => {
    const cornerOrn = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 1), trimPlasterMat);
    cornerOrn.scale.set(1.2, 1.2, 0.35);
    cornerOrn.position.set(cx, 2.55, 0.16);
    fp.add(cornerOrn);
  });
  const wreath = new THREE.Group();
  wreath.position.set(0, 2.08, 0.185);
  const wreathBase = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.055, 10, 24), pineMat);
  wreath.add(wreathBase);
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2;
    const sprig = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.052, 0),
      i % 2 === 0 ? pineMat : pineLightMat
    );
    sprig.scale.set(1.2, 0.85, 0.7);
    sprig.position.set(Math.cos(a) * 0.24, Math.sin(a) * 0.24, 0.035);
    wreath.add(sprig);
    if (i % 3 === 0) {
      const berry = new THREE.Mesh(new THREE.SphereGeometry(0.022, 6, 6), berryRedMat);
      berry.position.set(Math.cos(a + 0.15) * 0.23, Math.sin(a + 0.15) * 0.23, 0.068);
      wreath.add(berry);
    }
  }
  [-0.065, 0.065].forEach((bx) => {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.022, 6, 12), velvetBowMat);
    loop.position.set(bx, 0.24, 0.075);
    loop.rotation.z = bx > 0 ? -0.35 : 0.35;
    wreath.add(loop);
  });
  const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.034, 8, 8), velvetBowMat);
  bowKnot.position.set(0, 0.23, 0.085);
  [-0.032, 0.032].forEach((tx) => {
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.14, 0.015), velvetBowMat);
    tail.position.set(tx, 0.15, 0.072);
    tail.rotation.z = tx > 0 ? 0.22 : -0.22;
    wreath.add(tail);
  });
  wreath.add(bowKnot);
  fp.add(wreath);
  [-0.58, 0.58].forEach((px) => {
    const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.12, 0.24), whitePlasterMat);
    pilaster.position.set(px, 0.605, 0.18);
    const pilBase = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.28), trimPlasterMat);
    pilBase.position.set(px, 0.115, 0.18);
    const rosette = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.032, 12), trimPlasterMat);
    rosette.rotation.x = Math.PI / 2;
    rosette.position.set(px, 1.0, 0.305);
    fp.add(pilaster, pilBase, rosette);
  });
  const frieze = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.24, 0.24), whitePlasterMat);
  frieze.position.set(0, 1.08, 0.18);
  const cartouche = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), trimPlasterMat);
  cartouche.scale.set(2.1, 0.85, 0.28);
  cartouche.position.set(0, 1.08, 0.305);
  const mantelShelf = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.075, 0.34), trimPlasterMat);
  mantelShelf.position.set(0, 1.235, 0.21);
  fp.add(frieze, cartouche, mantelShelf);
  for (let i = 0; i < 15; i++) {
    const gx = -0.74 + (i / 14) * 1.48;
    const tuft = new THREE.Mesh(
      new THREE.DodecahedronGeometry(0.072, 0),
      i % 2 === 0 ? pineMat : pineLightMat
    );
    tuft.scale.set(1.25, 0.88, 0.95);
    tuft.position.set(gx, 1.31 + Math.sin(i * 1.4) * 0.015, 0.28);
    fp.add(tuft);
    if (i % 3 === 1) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), berryRedMat);
      b.position.set(gx + 0.02, 1.33, 0.345);
      fp.add(b);
    }
  }
  [-0.78, 0.78].forEach((sx) => {
    for (let k = 0; k < 5; k++) {
      const drop = new THREE.Mesh(
        new THREE.DodecahedronGeometry(0.062 - k * 0.006, 0),
        k % 2 === 0 ? pineMat : pineLightMat
      );
      drop.position.set(sx + (sx > 0 ? 0.02 : -0.02), 1.24 - k * 0.09, 0.28);
      fp.add(drop);
    }
  });
  const flames = [];
  const addCandle = (x, y, z, baseH, waxH, waxR, isBrass) => {
    const cGroup = new THREE.Group();
    cGroup.position.set(x, y, z);
    if (isBrass) {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.048, baseH * 0.32, 12), brassMat);
      foot.position.y = baseH * 0.16;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.016, baseH * 0.56, 10), brassMat);
      stem.position.y = baseH * 0.58;
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.016, baseH * 0.16, 12), brassMat);
      cup.position.y = baseH * 0.92;
      cGroup.add(foot, stem, cup);
    }
    const wax = new THREE.Mesh(new THREE.CylinderGeometry(waxR, waxR, waxH, 12), candleWaxMat);
    wax.position.y = baseH + waxH / 2;
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(waxR * 0.65, 0.058, 8),
      new THREE.MeshBasicMaterial({ color: 0xffe485 })
    );
    flame.position.y = baseH + waxH + 0.03;
    cGroup.add(wax, flame);
    flames.push({ mesh: flame, baseScaleY: 1, phase: x * 5.2 + z * 3.1 });
    if (haloTexture) {
      const ch = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTexture,
          color: 0xffda82,
          transparent: true,
          opacity: 0.5,
          depthWrite: false
        })
      );
      ch.scale.set(0.26, 0.26, 1);
      ch.position.y = baseH + waxH + 0.035;
      cGroup.add(ch);
    }
    fp.add(cGroup);
  };
  addCandle(-0.62, 1.275, 0.22, 0.19, 0.14, 0.02, true);
  addCandle(-0.48, 1.275, 0.24, 0.14, 0.12, 0.018, true);
  addCandle(0.46, 1.275, 0.24, 0.15, 0.13, 0.019, true);
  addCandle(0.62, 1.275, 0.22, 0.2, 0.15, 0.02, true);
  addCandle(0.56, 0.045, 0.36, 0, 0.19, 0.048, false);
  addCandle(0.7, 0.045, 0.3, 0, 0.26, 0.052, false);
  const surroundShape = new THREE.Shape();
  surroundShape.moveTo(-0.47, 0.045);
  surroundShape.lineTo(0.47, 0.045);
  surroundShape.lineTo(0.47, 0.98);
  surroundShape.lineTo(-0.47, 0.98);
  surroundShape.closePath();
  const archHole = new THREE.Path();
  archHole.moveTo(-0.31, 0.045);
  archHole.lineTo(-0.31, 0.54);
  archHole.absarc(0, 0.54, 0.31, Math.PI, 0, true);
  archHole.lineTo(0.31, 0.045);
  archHole.closePath();
  surroundShape.holes.push(archHole);
  const castIronSurround = new THREE.Mesh(
    new THREE.ExtrudeGeometry(surroundShape, { depth: 0.06, bevelEnabled: false }),
    castIronMat
  );
  castIronSurround.position.set(0, 0, 0.17);
  fp.add(castIronSurround);
  const archFrame = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.036, 10, 26, Math.PI),
    castIronMat
  );
  archFrame.position.set(0, 0.54, 0.23);
  const archCrest = new THREE.Mesh(new THREE.SphereGeometry(0.052, 8, 8), castIronMat);
  archCrest.scale.set(1.25, 0.92, 0.55);
  archCrest.position.set(0, 0.87, 0.245);
  fp.add(archFrame, archCrest);
  const cavityBack = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.92, 0.04), firebackMat);
  cavityBack.position.set(0, 0.5, -0.14);
  const cavityLeft = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.92, 0.34), firebackMat);
  cavityLeft.position.set(-0.34, 0.5, 0.02);
  const cavityRight = cavityLeft.clone();
  cavityRight.position.x = 0.34;
  const cavityTop = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.04, 0.34), firebackMat);
  cavityTop.position.set(0, 0.94, 0.02);
  fp.add(cavityBack, cavityLeft, cavityRight, cavityTop);
  const grateFront = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.21, 0.11, 14, 1, true, -Math.PI / 2, Math.PI),
    castIronMat
  );
  grateFront.position.set(0, 0.13, 0.12);
  const emberBed = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), emberMat);
  emberBed.scale.set(1.18, 0.34, 0.72);
  emberBed.position.set(0, 0.12, 0.05);
  const log1 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.044, 0.34, 8), logBarkMat);
  log1.rotation.set(0.12, 0.25, Math.PI / 2 + 0.18);
  log1.position.set(-0.02, 0.18, 0.05);
  const log2 = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.32, 8), logBarkMat);
  log2.rotation.set(-0.1, -0.3, Math.PI / 2 - 0.24);
  log2.position.set(0.04, 0.21, 0.04);
  fp.add(grateFront, emberBed, log1, log2);
  [
    { x: -0.1, h: 0.28, c: 0xff6212 },
    { x: 0, h: 0.42, c: 0xffb830 },
    { x: 0.1, h: 0.26, c: 0xff7a1f },
    { x: -0.04, h: 0.33, c: 0xffd75e }
  ].forEach((f, idx) => {
    const flame = new THREE.Mesh(
      new THREE.ConeGeometry(0.08, f.h, 8),
      new THREE.MeshStandardMaterial({
        color: f.c,
        emissive: f.c,
        emissiveIntensity: 2.35,
        transparent: true,
        opacity: 0.92
      })
    );
    flame.position.set(f.x, 0.27, 0.05);
    fp.add(flame);
    flames.push({ mesh: flame, baseScaleY: 1, phase: idx * 1.9 });
  });
  const fireLight = new THREE.PointLight(0xff8e36, 3.8, 7.8, 1.45);
  fireLight.position.set(0, 0.48, 0.38);
  fp.add(fireLight);
  tagInteractive(fp, {
    type: 'cabinFeature',
    label: '🔥 法式白色雕花圣诞壁炉：常青红果花环、四支黄铜烛台、拱形黑铁炉膛与噼啪暖火！'
  });
  return { group: fp, flames, fireLight };
}
/**
 * Builds the Image-2 French Ornate PU Relief Ceiling with Stepped Cornice & Recessed Warm Cove Light:
 *  - Stepped cream-beige perimeter cornice frames
 *  - Glowing warm indirect LED cove-light channel around all 4 inner edges
 *  - 1024x1024 procedural French Baroque/Rococo PU plaster relief texture + bump map
 *    (outer corner acanthus flourishes, inner scalloped Rococo scroll border, 8-point central medallion!)
 */
function createFrenchOrnateCeiling(width = 5.04, depth = 4.04) {
  const ceil = new THREE.Group();
  const c = makeCanvas(1024, 1024);
  const ctx = c.getContext('2d');
  const cx = 512;
  const cy = 512;
  const bgGrad = ctx.createRadialGradient(cx, cy, 80, cx, cy, 680);
  bgGrad.addColorStop(0, '#f4ede2');
  bgGrad.addColorStop(0.76, '#f0e7da');
  bgGrad.addColorStop(0.92, '#fbf1dc');
  bgGrad.addColorStop(1, '#fff6df');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1024, 1024);
  const drawReliefStroke = (drawFn, widthPx = 4) => {
    ctx.save();
    ctx.translate(3, 3);
    ctx.strokeStyle = 'rgba(135, 118, 96, 0.36)';
    ctx.lineWidth = widthPx;
    drawFn();
    ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.strokeStyle = '#fcf8f1';
    ctx.lineWidth = widthPx * 0.85;
    drawFn();
    ctx.stroke();
    ctx.restore();
  };
  drawReliefStroke(() => {
    ctx.beginPath();
    ctx.rect(86, 86, 852, 852);
  }, 8);
  drawReliefStroke(() => {
    ctx.beginPath();
    ctx.rect(108, 108, 808, 808);
  }, 3.5);
  drawReliefStroke(() => {
    ctx.beginPath();
    ctx.moveTo(188, 188);
    ctx.bezierCurveTo(280, 145, 380, 235, 512, 174);
    ctx.bezierCurveTo(644, 235, 744, 145, 836, 188);
    ctx.bezierCurveTo(879, 280, 789, 380, 850, 512);
    ctx.bezierCurveTo(789, 644, 879, 744, 836, 836);
    ctx.bezierCurveTo(744, 879, 644, 789, 512, 850);
    ctx.bezierCurveTo(380, 789, 280, 879, 188, 836);
    ctx.bezierCurveTo(145, 744, 235, 644, 174, 512);
    ctx.bezierCurveTo(235, 380, 145, 280, 188, 188);
    ctx.closePath();
  }, 5);
  const drawFlourish = (fx, fy, rot, scale = 1) => {
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(rot);
    ctx.scale(scale, scale);
    drawReliefStroke(() => {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(24, -18, 52, -12, 68, 8);
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-18, 24, -12, 52, 8, 68);
      ctx.moveTo(10, 10);
      ctx.bezierCurveTo(36, 12, 48, 36, 36, 52);
      ctx.moveTo(10, 10);
      ctx.bezierCurveTo(12, 36, 36, 48, 52, 36);
    }, 4.5);
    [
      [18, 18, 10],
      [42, 16, 7],
      [16, 42, 7],
      [34, 34, 8]
    ].forEach(([bx, by, br]) => {
      ctx.fillStyle = 'rgba(138, 122, 100, 0.25)';
      ctx.beginPath();
      ctx.arc(bx + 2, by + 2, br, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fbf7ef';
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  };
  drawFlourish(92, 92, 0, 1.35);
  drawFlourish(932, 92, Math.PI / 2, 1.35);
  drawFlourish(932, 932, Math.PI, 1.35);
  drawFlourish(92, 932, -Math.PI / 2, 1.35);
  drawFlourish(172, 172, 0, 0.9);
  drawFlourish(852, 172, Math.PI / 2, 0.9);
  drawFlourish(852, 852, Math.PI, 0.9);
  drawFlourish(172, 852, -Math.PI / 2, 0.9);
  [
    [512, 174, 0],
    [850, 512, Math.PI / 2],
    [512, 850, Math.PI],
    [174, 512, -Math.PI / 2]
  ].forEach(([mx, my, rot]) => {
    ctx.save();
    ctx.translate(mx, my);
    ctx.rotate(rot);
    drawReliefStroke(() => {
      ctx.beginPath();
      ctx.moveTo(-36, 6);
      ctx.quadraticCurveTo(0, -24, 36, 6);
      ctx.moveTo(-22, 12);
      ctx.quadraticCurveTo(0, -10, 22, 12);
    }, 3.8);
    ctx.restore();
  });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const isMajor = i % 2 === 0;
    const len = isMajor ? 168 : 138;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    drawReliefStroke(() => {
      ctx.beginPath();
      ctx.moveTo(24, 0);
      ctx.bezierCurveTo(64, -34, len * 0.72, -26, len, 0);
      ctx.bezierCurveTo(len * 0.72, 26, 64, 34, 24, 0);
      ctx.moveTo(42, 0);
      ctx.lineTo(len - 18, 0);
      ctx.moveTo(len * 0.52, -16);
      ctx.quadraticCurveTo(len * 0.65, -38, len * 0.78, -22);
      ctx.moveTo(len * 0.52, 16);
      ctx.quadraticCurveTo(len * 0.65, 38, len * 0.78, 22);
    }, isMajor ? 4.2 : 3.2);
    ctx.restore();
  }
  drawReliefStroke(() => {
    ctx.beginPath();
    ctx.arc(cx, cy, 62, 0, Math.PI * 2);
  }, 4.5);
  drawReliefStroke(() => {
    ctx.beginPath();
    ctx.arc(cx, cy, 32, 0, Math.PI * 2);
  }, 3.5);
  ctx.fillStyle = '#fcf8f0';
  ctx.beginPath();
  ctx.arc(cx, cy, 16, 0, Math.PI * 2);
  ctx.fill();
  const ceilTex = new THREE.CanvasTexture(c);
  ceilTex.colorSpace = THREE.SRGBColorSpace;
  const moldingMat = new THREE.MeshStandardMaterial({ color: 0xe5ddd0, roughness: 0.58 });
  const innerMoldingMat = new THREE.MeshStandardMaterial({ color: 0xf0e9dc, roughness: 0.52 });
  const coveGlowMat = new THREE.MeshBasicMaterial({ color: 0xfff0cc });
  const panelMat = new THREE.MeshStandardMaterial({
    map: ceilTex,
    bumpMap: ceilTex,
    bumpScale: 0.022,
    roughness: 0.62
  });
  const centerPanel = new THREE.Mesh(new THREE.PlaneGeometry(width - 0.52, depth - 0.52), panelMat);
  centerPanel.rotation.x = Math.PI / 2;
  centerPanel.position.y = 0.04;
  ceil.add(centerPanel);
  const rimT = 0.28;
  const rimH = 0.14;
  const sideF = new THREE.Mesh(new THREE.BoxGeometry(width, rimH, rimT), moldingMat);
  sideF.position.set(0, -0.02, depth / 2 - rimT / 2);
  const sideB = sideF.clone();
  sideB.position.z = -(depth / 2 - rimT / 2);
  const sideL = new THREE.Mesh(new THREE.BoxGeometry(rimT, rimH, depth - rimT * 2), moldingMat);
  sideL.position.set(-(width / 2 - rimT / 2), -0.02, 0);
  const sideR = sideL.clone();
  sideR.position.x = width / 2 - rimT / 2;
  ceil.add(sideF, sideB, sideL, sideR);
  const iw = width - rimT * 2;
  const id = depth - rimT * 2;
  const stripF = new THREE.Mesh(new THREE.BoxGeometry(iw, 0.035, 0.03), coveGlowMat);
  stripF.position.set(0, 0.02, id / 2 - 0.02);
  const stripB = stripF.clone();
  stripB.position.z = -(id / 2 - 0.02);
  const stripL = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.035, id), coveGlowMat);
  stripL.position.set(-(iw / 2 - 0.02), 0.02, 0);
  const stripR = stripL.clone();
  stripR.position.x = iw / 2 - 0.02;
  ceil.add(stripF, stripB, stripL, stripR);
  const lipF = new THREE.Mesh(new THREE.BoxGeometry(iw + 0.12, 0.05, 0.07), innerMoldingMat);
  lipF.position.set(0, -0.08, id / 2 + 0.02);
  const lipB = lipF.clone();
  lipB.position.z = -(id / 2 + 0.02);
  const lipL = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, id + 0.12), innerMoldingMat);
  lipL.position.set(-(iw / 2 + 0.02), -0.08, 0);
  const lipR = lipL.clone();
  lipR.position.x = iw / 2 + 0.02;
  ceil.add(lipF, lipB, lipL, lipR);
  return ceil;
}
/**
 * Builds the Image-3 French W-Pattern Chevron Wood Parquet Floor Material:
 *  - Crisp 45° W-chevron planks with natural warm walnut/chestnut tone variation (distinct but balanced)
 *  - Fine dark bevel plank seams (clearly visible, never too wide)
 *  - Realistic longitudinal wood grain fibers + satin lacquer sheen + bump map
 */
function createWChevronWoodMaterial() {
  const size = 512;
  const colCanvas = makeCanvas(size, size);
  const ctx = colCanvas.getContext('2d');
  const bumpCanvas = makeCanvas(size, size);
  const bctx = bumpCanvas.getContext('2d');
  ctx.fillStyle = '#3c2516';
  ctx.fillRect(0, 0, size, size);
  bctx.fillStyle = '#202020';
  bctx.fillRect(0, 0, size, size);
  const cols = 4;
  const colW = size / cols; // 128px per half-chevron column
  const plankH = 42.6667; // 12 rows per tile for seamless vertical wrap
  const rows = 12;
  const tones = ['#694730', '#5a3b26', '#745036', '#533522', '#64422c', '#7b563b', '#5e3f29'];
  for (let c = 0; c < cols; c++) {
    const dir = c % 2 === 0 ? 1 : -1; // alternating slope forms clean W-pattern!
    const x0 = c * colW;
    const x1 = x0 + colW;
    const slope = colW * 0.72; // ~36-45 deg crisp French chevron angle
    for (let r = -2; r < rows + 2; r++) {
      const yBase = r * plankH;
      const yL = dir === 1 ? yBase : yBase + slope;
      const yR = dir === 1 ? yBase + slope : yBase;
      const tone = tones[Math.abs(c * 17 + r * 7 + (r % 3) * 5) % tones.length];
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x0, yL);
      ctx.lineTo(x1, yR);
      ctx.lineTo(x1, yR + plankH);
      ctx.lineTo(x0, yL + plankH);
      ctx.closePath();
      ctx.fillStyle = tone;
      ctx.fill();
      ctx.clip();
      for (let g = 0; g < 11; g++) {
        const off = (g / 11) * plankH;
        ctx.strokeStyle = g % 2 === 0 ? 'rgba(32, 18, 9, 0.16)' : 'rgba(220, 178, 132, 0.09)';
        ctx.lineWidth = 1.4 + (g % 3) * 0.6;
        ctx.beginPath();
        ctx.moveTo(x0 - 4, yL + off);
        ctx.lineTo(x1 + 4, yR + off);
        ctx.stroke();
      }
      ctx.restore();
      ctx.strokeStyle = 'rgba(28, 16, 9, 0.72)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x0, yL);
      ctx.lineTo(x1, yR);
      ctx.lineTo(x1, yR + plankH);
      ctx.lineTo(x0, yL + plankH);
      ctx.closePath();
      ctx.stroke();
      bctx.fillStyle = '#cfcfcf';
      bctx.beginPath();
      bctx.moveTo(x0, yL);
      bctx.lineTo(x1, yR);
      bctx.lineTo(x1, yR + plankH);
      bctx.lineTo(x0, yL + plankH);
      bctx.closePath();
      bctx.fill();
      bctx.strokeStyle = '#383838';
      bctx.lineWidth = 2.2;
      bctx.stroke();
    }
  }
  const colTex = new THREE.CanvasTexture(colCanvas);
  colTex.colorSpace = THREE.SRGBColorSpace;
  colTex.wrapS = THREE.RepeatWrapping;
  colTex.wrapT = THREE.RepeatWrapping;
  colTex.repeat.set(3.2, 2.7);
  const bumpTex = new THREE.CanvasTexture(bumpCanvas);
  bumpTex.wrapS = THREE.RepeatWrapping;
  bumpTex.wrapT = THREE.RepeatWrapping;
  bumpTex.repeat.set(3.2, 2.7);
  return new THREE.MeshStandardMaterial({
    map: colTex,
    bumpMap: bumpTex,
    bumpScale: 0.012,
    roughness: 0.36,
    metalness: 0.06
  });
}
/**
 * Builds the Image-4 Plush Minimalist White Christmas Round Rug:
 *  - Soft creamy-white micro-plush velour surface (with subtle plush pile bump & fabric sheen!)
 *  - Delicate outer botanical olive/sage holly-leaf & crimson-berry wreath ring
 *  - Sculpted deep burgundy velvet ribbon bow at the front-bottom edge
 *  - Delicate scattered blue-grey crystalline 6-pointed winter snowflakes
 *  - Crisp 3D deep burgundy stitched piping border around the entire circular edge
 */
function createPlushChristmasRug(radius = 1.04) {
  const rugGroup = new THREE.Group();
  const size = 1024;
  const c = makeCanvas(size, size);
  const ctx = c.getContext('2d');
  const cx = 512;
  const cy = 512;
  const bg = ctx.createRadialGradient(cx, cy, 40, cx, cy, 512);
  bg.addColorStop(0, '#fbf8f2');
  bg.addColorStop(0.85, '#f6f1e7');
  bg.addColorStop(1, '#ede5d7');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 6500; i++) {
    const px = (i * 197 + (i % 23) * 31) % size;
    const py = (i * 353 + (i % 19) * 47) % size;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.22)' : 'rgba(185,172,154,0.09)';
    ctx.fillRect(px, py, 2.5, 2.5);
  }
  const drawSnowflake = (sx, sy, r, alpha = 0.72) => {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.strokeStyle = `rgba(116, 134, 148, ${alpha})`;
    ctx.lineCap = 'round';
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.lineWidth = Math.max(1.8, r * 0.065);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r);
      ctx.stroke();
      ctx.lineWidth = Math.max(1.2, r * 0.045);
      [0.42, 0.72].forEach((f) => {
        const bLen = r * (1 - f) * 0.55;
        ctx.beginPath();
        ctx.moveTo(0, -r * f);
        ctx.lineTo(-bLen * 0.72, -r * f - bLen * 0.65);
        ctx.moveTo(0, -r * f);
        ctx.lineTo(bLen * 0.72, -r * f - bLen * 0.65);
        ctx.stroke();
      });
    }
    ctx.restore();
  };
  drawSnowflake(cx, cy - 10, 82, 0.76);
  [
    [cx - 175, cy - 125, 42],
    [cx + 155, cy - 155, 38],
    [cx - 140, cy + 120, 52],
    [cx + 180, cy + 95, 50],
    [cx - 20, cy - 220, 32],
    [cx + 18, cy + 200, 34],
    [cx - 245, cy + 15, 34],
    [cx + 250, cy - 20, 32],
    [cx - 95, cy - 235, 28],
    [cx + 115, cy + 215, 28]
  ].forEach(([sx, sy, sr]) => drawSnowflake(sx, sy, sr, 0.68));
  const wreathR = 428;
  const segments = 40;
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const distToBottom = Math.abs(Math.atan2(Math.sin(a - Math.PI / 2), Math.cos(a - Math.PI / 2)));
    if (distToBottom < 0.22) continue;
    const wx = cx + Math.cos(a) * wreathR;
    const wy = cy + Math.sin(a) * wreathR;
    const tangent = a + Math.PI / 2;
    ctx.save();
    ctx.translate(wx, wy);
    ctx.rotate(tangent);
    ctx.strokeStyle = '#4c5e3a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-28, 0);
    ctx.quadraticCurveTo(0, 4, 28, 0);
    ctx.stroke();
    [
      [-14, -18, 22, 7.5, -0.55, '#466138'],
      [8, -22, 24, 8, -0.35, '#607d4c'],
      [-10, 18, 22, 7.5, 0.55, '#3b5330'],
      [12, 20, 20, 7, 0.42, '#6f8c58'],
      [0, -8, 16, 5.5, -0.2, '#537041']
    ].forEach(([lx, ly, rx, ry, rot, col]) => {
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(rot);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    if (i % 2 === 0) {
      [
        [-6, -28, 5.5],
        [4, -32, 4.8],
        [14, 24, 5.2]
      ].forEach(([bx, by, br]) => {
        ctx.fillStyle = '#8f1724';
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,210,210,0.55)';
        ctx.beginPath();
        ctx.arc(bx - 1.5, by - 1.5, br * 0.35, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    ctx.restore();
  }
  const bowX = cx;
  const bowY = cy + wreathR - 6;
  ctx.save();
  ctx.translate(bowX, bowY);
  ctx.fillStyle = '#5c0e18';
  ctx.beginPath();
  ctx.moveTo(-10, 6);
  ctx.quadraticCurveTo(-36, 48, -50, 78);
  ctx.lineTo(-26, 70);
  ctx.quadraticCurveTo(-14, 42, -2, 12);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(10, 6);
  ctx.quadraticCurveTo(36, 48, 52, 78);
  ctx.lineTo(28, 70);
  ctx.quadraticCurveTo(14, 42, 2, 12);
  ctx.closePath();
  ctx.fill();
  const drawBowLoop = (sign) => {
    const grad = ctx.createRadialGradient(sign * 34, -8, 6, sign * 42, -4, 58);
    grad.addColorStop(0, '#961a2a');
    grad.addColorStop(0.65, '#680f1b');
    grad.addColorStop(1, '#3d070e');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(sign * 42, -46, sign * 96, -24, sign * 84, 14);
    ctx.bezierCurveTo(sign * 74, 40, sign * 30, 26, 0, 8);
    ctx.closePath();
    ctx.fill();
  };
  drawBowLoop(-1);
  drawBowLoop(1);
  ctx.fillStyle = '#4e0a13';
  ctx.beginPath();
  ctx.ellipse(0, 4, 16, 13, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#751320';
  ctx.lineWidth = 18;
  ctx.beginPath();
  ctx.arc(cx, cy, 502, 0, Math.PI * 2);
  ctx.stroke();
  const rugTex = new THREE.CanvasTexture(c);
  rugTex.colorSpace = THREE.SRGBColorSpace;
  const bumpC = makeCanvas(256, 256);
  const bctx = bumpC.getContext('2d');
  bctx.fillStyle = '#808080';
  bctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 9000; i++) {
    const px = (i * 73 + (i % 17) * 19) % 256;
    const py = (i * 139 + (i % 29) * 11) % 256;
    bctx.fillStyle = i % 2 === 0 ? '#a8a8a8' : '#585858';
    bctx.fillRect(px, py, 2, 2);
  }
  const plushBumpTex = new THREE.CanvasTexture(bumpC);
  plushBumpTex.wrapS = THREE.RepeatWrapping;
  plushBumpTex.wrapT = THREE.RepeatWrapping;
  plushBumpTex.repeat.set(5, 5);
  const plushTopMat = new THREE.MeshPhysicalMaterial({
    map: rugTex,
    bumpMap: plushBumpTex,
    bumpScale: 0.015,
    roughness: 0.94,
    metalness: 0.0,
    sheen: 0.85,
    sheenColor: new THREE.Color(0xfffdf8),
    sheenRoughness: 0.85
  });
  const pipingMat = new THREE.MeshStandardMaterial({
    color: 0x7a1421,
    roughness: 0.82
  });
  const disc = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius * 1.008, 0.022, 48),
    [pipingMat, plushTopMat, pipingMat]
  );
  disc.position.y = 0.011;
  disc.receiveShadow = true;
  const pipingRim = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.014, 10, 56), pipingMat);
  pipingRim.rotation.x = Math.PI / 2;
  pipingRim.position.y = 0.013;
  rugGroup.add(disc, pipingRim);
  tagInteractive(rugGroup, {
    type: 'cabinFeature',
    label: '❄️ 白色简约毛绒圣诞圆地毯：冬青浆果花环、酒红丝绒蝴蝶结与细雪印花，柔软温馨！'
  });
  return rugGroup;
}
  return { createStripedValanceWall, createCarvedMandalaSideTable, createVintageStripedDomeLamp, createFrenchWhiteFireplace, createFrenchOrnateCeiling, createWChevronWoodMaterial, createPlushChristmasRug };
})();
const __mod_13 = (() => {
const {
  createDefaultStoryPhotos,
  createGingerbreadTexture,
  createJoyPlaqueTexture,
  createKnittedTexture,
  createScallopedFleurRoofTexture,
  createWoodLogTexture
} = __mod_1;
const { createFairyPineTree, mergeStaticMeshes, tagEditable, tagInteractive } = __mod_3;
const { createParticlePhotoTreeWorld } = __mod_14;
const { createVintageCarousel } = __mod_6;
const {
  createCarvedMandalaSideTable,
  createFrenchOrnateCeiling,
  createFrenchWhiteFireplace,
  createPlushChristmasRug,
  createStripedValanceWall,
  createVintageStripedDomeLamp,
  createWChevronWoodMaterial
} = __mod_15;
function createCozyCabinAndPhotoWorld(haloTexture, snowTexture) {
  const cabinGroup = new THREE.Group();
  cabinGroup.position.set(-6.8, 0, -2.0);
  cabinGroup.rotation.y = 0.52;
  tagEditable(cabinGroup, '🏡 温暖的小屋');
  const woodTex = createWoodLogTexture();
  const honeyCookieTex = createGingerbreadTexture();
  const fleurRoofTex = createScallopedFleurRoofTexture();
  const joyTex = createJoyPlaqueTexture();
  const woodMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.78 });
  const manorWallMat = new THREE.MeshStandardMaterial({
    map: honeyCookieTex,
    color: 0xa46234, // Warm honey gingerbread manor facade (Image 2!)
    roughness: 0.72
  });
  const fleurRoofMat = new THREE.MeshStandardMaterial({
    map: fleurRoofTex,
    roughness: 0.5
  });
  const warmFloorMat = new THREE.MeshStandardMaterial({ color: 0x6b3e22, roughness: 0.72 });
  const icingMat = new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.32 });
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf4f8ff, roughness: 0.58 });
  const stoneMat = new THREE.MeshStandardMaterial({ color: 0x7a7e8a, roughness: 0.9 });
  const snowTray = new THREE.Mesh(
    new THREE.CylinderGeometry(3.65, 3.85, 0.24, 34),
    snowMat
  );
  snowTray.position.y = 0.12;
  snowTray.receiveShadow = true;
  cabinGroup.add(snowTray);
  const pineRimMat = new THREE.MeshStandardMaterial({ color: 0x1e5c3c, roughness: 0.8 });
  for (let i = 0; i < 16; i++) {
    const ang = -Math.PI * 0.2 + (i / 15) * Math.PI * 1.4;
    const sprig = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.85, 7), pineRimMat);
    sprig.rotation.z = Math.PI / 2;
    sprig.rotation.y = -ang + 0.3;
    sprig.position.set(Math.cos(ang) * 3.55, 0.18, Math.sin(ang) * 3.55);
    cabinGroup.add(sprig);
  }
  const miniSnowman = new THREE.Group();
  miniSnowman.position.set(-2.55, 0.24, 1.55);
  const kawaiiRedMat = new THREE.MeshStandardMaterial({ color: 0xd63638, roughness: 0.78 });
  const kawaiiMintMat = new THREE.MeshStandardMaterial({ color: 0x8ad2a2, roughness: 0.55 });
  const kawaiiGoldMat = new THREE.MeshStandardMaterial({ color: 0xebb038, roughness: 0.45 });
  const kawaiiBrownMat = new THREE.MeshStandardMaterial({ color: 0x5c341f, roughness: 0.72 });
  const msBelly = new THREE.Mesh(new THREE.SphereGeometry(0.32, 14, 12), icingMat);
  msBelly.scale.set(1.06, 0.88, 1.0);
  msBelly.position.y = 0.28;
  const msHead = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), icingMat);
  msHead.scale.set(1.06, 0.92, 0.98);
  msHead.position.y = 0.68;
  const msHatCuff = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.055, 8, 16), icingMat);
  msHatCuff.rotation.x = Math.PI / 2;
  msHatCuff.position.y = 0.86;
  const msHatDome = new THREE.Mesh(new THREE.SphereGeometry(0.2, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.6), kawaiiRedMat);
  msHatDome.scale.set(1, 1.25, 1);
  msHatDome.position.y = 0.88;
  const msHatPom = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), icingMat);
  msHatPom.position.y = 1.15;
  const msScarf = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.065, 8, 16), kawaiiRedMat);
  msScarf.rotation.x = Math.PI / 2;
  msScarf.position.y = 0.52;
  const msNose = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), kawaiiGoldMat);
  msNose.scale.set(1.3, 0.85, 0.9);
  msNose.position.set(0, 0.68, 0.24);
  [-0.08, 0.08].forEach((ex) => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), kawaiiBrownMat);
    e.position.set(ex, 0.71, 0.225);
    miniSnowman.add(e);
  });
  [0.36, 0.22].forEach((by) => {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), kawaiiMintMat);
    btn.scale.set(1, 1, 0.45);
    btn.position.set(0, by, 0.31);
    miniSnowman.add(btn);
  });
  [-1, 1].forEach((side) => {
    const twig = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.32, 6), kawaiiBrownMat);
    twig.position.set(side * 0.32, 0.46, 0);
    twig.rotation.z = side * -1.1;
    miniSnowman.add(twig);
  });
  miniSnowman.add(msBelly, msHead, msHatCuff, msHatDome, msHatPom, msScarf, msNose);
  cabinGroup.add(miniSnowman);
  const miniPine1 = createFairyPineTree({ height: 1.55, radius: 0.45, layers: 4 });
  miniPine1.position.set(2.35, 0.24, 1.45);
  const miniPine2 = createFairyPineTree({ height: 1.85, radius: 0.52, layers: 4 });
  miniPine2.position.set(2.85, 0.24, 1.05);
  const joySign = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.34, 0.06),
    new THREE.MeshStandardMaterial({ map: joyTex, roughness: 0.45 })
  );
  joySign.position.set(2.65, 0.42, 1.85);
  joySign.rotation.y = -0.25;
  cabinGroup.add(miniPine1, miniPine2, joySign);
  const floor = new THREE.Mesh(new THREE.BoxGeometry(4.3, 0.1, 3.6), warmFloorMat);
  floor.position.y = 0.26;
  floor.receiveShadow = true;
  cabinGroup.add(floor);
  const rug = new THREE.Mesh(
    new THREE.BoxGeometry(4.0, 0.04, 3.25),
    new THREE.MeshStandardMaterial({ color: 0xf2e9d8, roughness: 0.96 })
  );
  rug.position.set(0, 0.32, 0.02);
  rug.receiveShadow = true;
  cabinGroup.add(rug);
  const wallH = 2.55;
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(4.4, wallH, 0.22), manorWallMat);
  backWall.position.set(0, 0.3 + wallH / 2, -1.7);
  backWall.castShadow = true;
  backWall.receiveShadow = true;
  cabinGroup.add(backWall);
  const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, wallH, 3.6), manorWallMat);
  leftWall.position.set(-2.1, 0.3 + wallH / 2, 0);
  leftWall.castShadow = true;
  leftWall.receiveShadow = true;
  cabinGroup.add(leftWall);
  const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, wallH, 3.6), manorWallMat);
  rightWall.position.set(2.1, 0.3 + wallH / 2, 0);
  rightWall.castShadow = true;
  rightWall.receiveShadow = true;
  cabinGroup.add(rightWall);
  [-2.16, 2.16].forEach((cx) => {
    [-1.72, 1.72].forEach((cz) => {
      for (let k = 0; k < 12; k++) {
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.062, 8, 8), icingMat);
        dot.position.set(cx, 0.4 + k * 0.21, cz);
        cabinGroup.add(dot);
      }
    });
  });
  const frontFacade = new THREE.Group();
  const frontWallLeft = new THREE.Mesh(new THREE.BoxGeometry(1.76, wallH, 0.2), manorWallMat);
  frontWallLeft.position.set(-1.32, 0.3 + wallH / 2, 1.7);
  frontWallLeft.castShadow = true;
  const frontWallRight = new THREE.Mesh(new THREE.BoxGeometry(1.76, wallH, 0.2), manorWallMat);
  frontWallRight.position.set(1.32, 0.3 + wallH / 2, 1.7);
  frontWallRight.castShadow = true;
  const frontWallUpper = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.43, 0.2), manorWallMat);
  frontWallUpper.position.set(0, 2.135, 1.7);
  frontWallUpper.castShadow = true;
  frontFacade.add(frontWallLeft, frontWallRight, frontWallUpper);
  const ceilingBoard = new THREE.Mesh(
    new THREE.BoxGeometry(4.28, 0.08, 3.44),
    new THREE.MeshStandardMaterial({ color: 0x5c3620, roughness: 0.85 })
  );
  ceilingBoard.position.set(0, 2.83, 0);
  cabinGroup.add(ceilingBoard);
  const winGlowMat = new THREE.MeshStandardMaterial({
    color: 0xffe08a,
    emissive: 0xffa83e,
    emissiveIntensity: 1.55,
    roughness: 0.18
  });
  [
    [-1.32, 2.08],
    [1.32, 2.08],
    [-1.32, 1.02],
    [1.32, 1.02]
  ].forEach(([wx, wy]) => {
    const frame = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.72, 0.24), icingMat);
    frame.position.set(wx, wy, 1.72);
    const glass = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.58, 0.27), winGlowMat);
    glass.position.set(wx, wy, 1.72);
    frontFacade.add(frame, glass);
  });
  const centerCircleGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.26, 22), winGlowMat);
  centerCircleGlass.rotation.x = Math.PI / 2;
  centerCircleGlass.position.set(0, 2.08, 1.72);
  const centerCircleRim = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.045, 8, 24), icingMat);
  centerCircleRim.position.set(0, 2.08, 1.84);
  frontFacade.add(centerCircleGlass, centerCircleRim);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const scallop = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 8), icingMat);
    scallop.position.set(Math.cos(a) * 0.46, 2.08 + Math.sin(a) * 0.46, 1.84);
    frontFacade.add(scallop);
  }
  const doorArch = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.055, 8, 18, Math.PI), icingMat);
  doorArch.position.set(0, 1.38, 1.83);
  [-0.45, 0.45].forEach((dx) => {
    const jamb = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.12, 0.26), icingMat);
    jamb.position.set(dx, 0.86, 1.74);
    frontFacade.add(jamb);
  });
  const cabinDoorPivot = new THREE.Group();
  cabinDoorPivot.position.set(-0.42, 0.32, 1.78);
  const ajarDoor = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.1, 0.08), manorWallMat);
  ajarDoor.position.set(0.42, 0.55, 0);
  const ajarRim = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.14, 0.06), icingMat);
  ajarRim.position.set(0.42, 0.55, -0.01);
  const ajarKnob = new THREE.Mesh(
    new THREE.SphereGeometry(0.045, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xffd15c, metalness: 0.8, roughness: 0.25 })
  );
  ajarKnob.position.set(0.74, 0.52, 0.06);
  cabinDoorPivot.add(ajarRim, ajarDoor, ajarKnob);
  cabinDoorPivot.rotation.y = -0.35; // Slightly ajar when viewed from outside
  frontFacade.add(doorArch, cabinDoorPivot);
  [-1, 1].forEach((side) => {
    const vineCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.35, 1.62, 1.83),
      new THREE.Vector3(side * 0.95, 1.52, 1.83),
      new THREE.Vector3(side * 1.62, 1.64, 1.83),
      new THREE.Vector3(side * 2.02, 1.98, 1.83)
    ]);
    frontFacade.add(new THREE.Mesh(new THREE.TubeGeometry(vineCurve, 18, 0.022, 6, false), icingMat));
  });
  const roofGroup = new THREE.Group();
  const rSlopeW = 4.95; // Wide front-facing roof slope (like Image 2!)
  const rSlopeH = 2.65;
  const frontRoof = new THREE.Mesh(new THREE.BoxGeometry(rSlopeW, rSlopeH, 0.18), fleurRoofMat);
  frontRoof.position.set(0, 3.62, 0.98);
  frontRoof.rotation.x = -0.68;
  frontRoof.castShadow = true;
  frontRoof.receiveShadow = true;
  roofGroup.add(frontRoof);
  const backRoof = new THREE.Mesh(new THREE.BoxGeometry(rSlopeW, rSlopeH, 0.18), fleurRoofMat);
  backRoof.position.set(0, 3.62, -0.98);
  backRoof.rotation.x = 0.68;
  backRoof.castShadow = true;
  roofGroup.add(backRoof);
  const sideGableShape = new THREE.Shape();
  sideGableShape.moveTo(-1.85, 0);
  sideGableShape.lineTo(0, 1.75);
  sideGableShape.lineTo(1.85, 0);
  sideGableShape.closePath();
  const sideGableGeo = new THREE.ExtrudeGeometry(sideGableShape, { depth: 0.18, bevelEnabled: false });
  [-2.18, 2.0].forEach((gx) => {
    const sg = new THREE.Mesh(sideGableGeo, manorWallMat);
    sg.rotation.y = Math.PI / 2;
    sg.position.set(gx, 2.85, 0);
    roofGroup.add(sg);
  });
  for (let i = 0; i < 16; i++) {
    const x = -2.35 + (i / 15) * 4.7;
    const ridgeKiss = new THREE.Mesh(new THREE.SphereGeometry(0.14, 10, 8), icingMat);
    ridgeKiss.scale.set(1, 1.25, 1);
    ridgeKiss.position.set(x, 4.66, 0);
    roofGroup.add(ridgeKiss);
    const eaveDot = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 8), icingMat);
    eaveDot.position.set(x, 2.74, 1.92);
    roofGroup.add(eaveDot);
  }
  const bigChimney = new THREE.Group();
  bigChimney.position.set(-1.12, 4.35, -0.35);
  const chimShaft = new THREE.Mesh(new THREE.BoxGeometry(1.12, 1.55, 1.12), stoneMat);
  chimShaft.position.y = 0.78;
  chimShaft.castShadow = true;
  const chimCrown = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.24, 1.3), icingMat);
  chimCrown.position.y = 1.62;
  const chimFlueVoid = new THREE.Mesh(
    new THREE.BoxGeometry(0.82, 0.12, 0.82),
    new THREE.MeshStandardMaterial({ color: 0x100c0e, roughness: 0.98 })
  );
  chimFlueVoid.position.y = 1.71;
  [-0.56, 0.56].forEach((cx) => {
    [-0.56, 0.56].forEach((cz) => {
      const cTrim = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.48, 0.12), icingMat);
      cTrim.position.set(cx, 0.78, cz);
      bigChimney.add(cTrim);
    });
  });
  bigChimney.add(chimShaft, chimCrown, chimFlueVoid);
  roofGroup.add(bigChimney);
  tagInteractive(frontFacade, {
    type: 'cozyCabin',
    label: '🏡 温暖的小屋（双击大门推门进屋，或双击屋顶大烟囱跟随圣诞老人钻进屋内大空间！）'
  });
  tagInteractive(roofGroup, {
    type: 'cozyCabin',
    label: '🏡 温暖的小屋（双击大门或双击屋顶大烟囱进入大空间！）'
  });
  tagInteractive(bigChimney, {
    type: 'cozyCabinChimney',
    label: '🎅 屋顶大烟囱（双击两下：跟随圣诞老人一起跳进烟囱进入温暖小屋大空间！）'
  });
  tagInteractive(cabinDoorPivot, {
    type: 'cozyCabinDoor',
    label: '🚪 温暖小屋大门（双击两下：推门直接进入温暖小屋大空间！）'
  });
  tagInteractive(doorArch, {
    type: 'cozyCabinDoor',
    label: '🚪 温暖小屋大门（双击两下：推门直接进入温暖小屋大空间！）'
  });
  cabinGroup.add(frontFacade, roofGroup);
  const cabinWorld = new THREE.Group();
  cabinWorld.position.set(0, 0, -180);
  const grandRoom = new THREE.Group();
  grandRoom.scale.setScalar(2.75);
  cabinWorld.add(grandRoom);
  const roomW = 7.4;
  const roomD = 6.2;
  const roomH = 3.65;
  const wChevronFloorMat = createWChevronWoodMaterial();
  const grandFloor = new THREE.Mesh(new THREE.BoxGeometry(roomW + 0.2, 0.14, roomD + 0.2), [
    warmFloorMat,
    warmFloorMat,
    wChevronFloorMat,
    warmFloorMat,
    warmFloorMat,
    warmFloorMat
  ]);
  grandFloor.position.set(0, 0.25, 0.4);
  grandFloor.receiveShadow = true;
  const grandBackWall = new THREE.Mesh(new THREE.BoxGeometry(roomW + 0.2, roomH, 0.16), manorWallMat);
  grandBackWall.position.set(0, 0.32 + roomH / 2, -2.62);
  const grandLeftWall = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, roomH, roomD),
    new THREE.MeshStandardMaterial({ color: 0xe6d8c3, roughness: 0.88 })
  );
  grandLeftWall.position.set(-(roomW / 2 + 0.02), 0.32 + roomH / 2, 0.4);
  const grandRightWall = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, roomH, roomD),
    new THREE.MeshStandardMaterial({ color: 0xede0cc, roughness: 0.88 })
  );
  grandRightWall.position.set(roomW / 2 + 0.02, 0.32 + roomH / 2, 0.4);
  const grandCeiling = createFrenchOrnateCeiling(roomW, roomD);
  grandCeiling.position.set(0, 0.32 + roomH - 0.03, 0.4);
  grandRoom.add(grandFloor, grandBackWall, grandLeftWall, grandRightWall, grandCeiling);
  const grandAmbLight = new THREE.PointLight(0xffe1b0, 4.2, 28, 1.2);
  grandAmbLight.position.set(0, 6.8, 3.2);
  cabinWorld.add(grandAmbLight);
  function createSantaActor() {
    const santa = new THREE.Group();
    const sRed = new THREE.MeshStandardMaterial({ color: 0xc81e2b, roughness: 0.65 });
    const sFur = new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.9 });
    const sSkin = new THREE.MeshStandardMaterial({ color: 0xffd2b5, roughness: 0.72 });
    const sBoot = new THREE.MeshStandardMaterial({ color: 0x1a181c, roughness: 0.4 });
    const sGold = new THREE.MeshStandardMaterial({ color: 0xffd15c, metalness: 0.75, roughness: 0.25 });
    const sBody = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), sRed);
    sBody.scale.set(1.05, 1.15, 0.95);
    sBody.position.y = 0.42;
    const sBelt = new THREE.Mesh(new THREE.TorusGeometry(0.215, 0.028, 8, 16), sBoot);
    sBelt.rotation.x = Math.PI / 2;
    sBelt.position.y = 0.36;
    const sBuckle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.03), sGold);
    sBuckle.position.set(0, 0.36, 0.22);
    const sFurHem = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.04, 8, 16), sFur);
    sFurHem.rotation.x = Math.PI / 2;
    sFurHem.position.y = 0.24;
    const sHead = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), sSkin);
    sHead.position.y = 0.74;
    const sBeard = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.22, 12), sFur);
    sBeard.rotation.x = Math.PI;
    sBeard.position.set(0, 0.62, 0.09);
    const sHatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.036, 8, 16), sFur);
    sHatBrim.rotation.x = Math.PI / 2;
    sHatBrim.position.y = 0.84;
    const sHatCone = new THREE.Mesh(new THREE.ConeGeometry(0.135, 0.28, 12), sRed);
    sHatCone.position.set(0, 0.97, -0.02);
    sHatCone.rotation.x = -0.2;
    const sHatPom = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), sFur);
    sHatPom.position.set(0, 1.1, -0.06);
    [-0.085, 0.085].forEach((lx) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.2, 10), sBoot);
      leg.position.set(lx, 0.1, 0);
      santa.add(leg);
    });
    const armL = new THREE.Group();
    armL.position.set(-0.22, 0.56, 0);
    const armLMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.18, 6, 8), sRed);
    armLMesh.position.set(-0.04, -0.09, 0);
    armLMesh.rotation.z = 0.3;
    armL.add(armLMesh);
    const armR = new THREE.Group();
    armR.position.set(0.22, 0.56, 0);
    const armRMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.18, 6, 8), sRed);
    armRMesh.position.set(0.04, -0.09, 0);
    armRMesh.rotation.z = -0.3;
    armR.add(armRMesh);
    const sSack = new THREE.Mesh(
      new THREE.SphereGeometry(0.15, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0x8f562b, roughness: 0.88 })
    );
    sSack.scale.set(0.95, 1.25, 0.85);
    sSack.position.set(-0.14, 0.52, -0.2);
    santa.add(sBody, sBelt, sBuckle, sFurHem, sHead, sBeard, sHatBrim, sHatCone, sHatPom, armL, armR, sSack);
    santa.userData.armL = armL;
    santa.userData.armR = armR;
    return santa;
  }
  const roofSanta = createSantaActor();
  roofSanta.scale.setScalar(0.92);
  roofSanta.visible = false;
  cabinGroup.add(roofSanta);
  const burgundyVelvet = new THREE.MeshStandardMaterial({ color: 0x7d1422, roughness: 0.78 });
  const dustyBlueMat = new THREE.MeshStandardMaterial({ color: 0x5a85ad, roughness: 0.82 });
  const creamCurtainMat = new THREE.MeshStandardMaterial({ color: 0xe8dec9, roughness: 0.88 });
  const cloudBlueSofaMat = new THREE.MeshStandardMaterial({ color: 0xa8d4f2, roughness: 0.84 });
  const moonPillowMat = new THREE.MeshStandardMaterial({ color: 0xf7ebd2, roughness: 0.86 });
  const starLampLights = [];
  const wallStarMaterials = [];
  const wallStarHalos = [];
  const interiorWallH = roomH - 0.12;
  const backCurtainWall = createStripedValanceWall({
    width: roomW - 0.22,
    height: interiorWallH,
    swags: 5,
    haloTexture,
    includePointLight: true
  });
  backCurtainWall.group.position.set(0, 0.32, -2.50);
  grandRoom.add(backCurtainWall.group);
  const leftCurtainWall = createStripedValanceWall({
    width: roomD - 0.22,
    height: interiorWallH,
    swags: 4,
    haloTexture,
    includePointLight: false,
    starExcludeRange: [-0.85, 0.85]
  });
  leftCurtainWall.group.position.set(-(roomW / 2 - 0.10), 0.32, 0.40);
  leftCurtainWall.group.rotation.y = Math.PI / 2;
  grandRoom.add(leftCurtainWall.group);
  const rightCurtainWall = createStripedValanceWall({
    width: roomD - 0.22,
    height: interiorWallH,
    swags: 4,
    haloTexture,
    includePointLight: false
  });
  rightCurtainWall.group.position.set(roomW / 2 - 0.10, 0.32, 0.40);
  rightCurtainWall.group.rotation.y = -Math.PI / 2;
  grandRoom.add(rightCurtainWall.group);
  const frontCurtainWall = createStripedValanceWall({
    width: roomW - 0.22,
    height: interiorWallH,
    swags: 5,
    haloTexture,
    includePointLight: false
  });
  frontCurtainWall.group.position.set(0, 0.32, 3.38);
  frontCurtainWall.group.rotation.y = Math.PI;
  frontCurtainWall.group.visible = false;
  grandRoom.add(frontCurtainWall.group);
  [backCurtainWall, leftCurtainWall, rightCurtainWall, frontCurtainWall].forEach((w) => {
    wallStarMaterials.push(...w.starMaterials);
    wallStarHalos.push(...w.starHalos);
    starLampLights.push(...w.wallLights);
  });
  const mandalaTable = createCarvedMandalaSideTable();
  mandalaTable.group.position.set(0.92, 0.32, -1.15);
  tagEditable(mandalaTable.group, '🪵 法式浮雕圆边几（含台灯）');
  const stripedLamp = createVintageStripedDomeLamp(haloTexture);
  stripedLamp.group.position.set(0, mandalaTable.topY, 0);
  mandalaTable.group.add(stripedLamp.group);
  grandRoom.add(mandalaTable.group);
  starLampLights.push({ light: stripedLamp.lampLight, phase: 2.4 });
  const sofa = new THREE.Group();
  sofa.position.set(-0.78, 0.32, -1.15);
  sofa.rotation.y = 0.05;
  tagEditable(sofa, '☁️ 云朵绒布沙发');
  const roundRug = createPlushChristmasRug(1.26);
  roundRug.position.set(0.32, 0.322, 0.12);
  tagEditable(roundRug, '❄️ 白色毛绒圣诞圆地毯');
  grandRoom.add(roundRug);
  [-0.52, -0.18, 0.18, 0.52].forEach((sx) => {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 14), cloudBlueSofaMat);
    puff.scale.set(0.95, 0.72, 1.45);
    puff.position.set(sx, 0.2, 0.14);
    puff.castShadow = true;
    sofa.add(puff);
  });
  [
    [-0.48, 0.46, 0.3],
    [0, 0.56, 0.38],
    [0.48, 0.46, 0.3]
  ].forEach(([bx, by, br]) => {
    const backPuff = new THREE.Mesh(new THREE.SphereGeometry(br, 18, 14), cloudBlueSofaMat);
    backPuff.scale.set(1.08, 0.96, 0.78);
    backPuff.position.set(bx, by, -0.24);
    backPuff.castShadow = true;
    sofa.add(backPuff);
  });
  [-0.78, 0.78].forEach((ax) => {
    const arm = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 14), cloudBlueSofaMat);
    arm.scale.set(0.88, 0.95, 1.38);
    arm.position.set(ax, 0.34, 0.06);
    arm.castShadow = true;
    sofa.add(arm);
  });
  const moonPillow = new THREE.Group();
  const arcSegs = 28;
  const radSegs = 16;
  const mPos = [];
  const mIdx = [];
  const arcStart = 0.32 * Math.PI;
  const arcEnd = 1.72 * Math.PI;
  const arcR = 0.27;
  for (let i = 0; i <= arcSegs; i++) {
    const u = i / arcSegs;
    const ang = THREE.MathUtils.lerp(arcStart, arcEnd, u);
    const cx = Math.cos(ang) * arcR;
    const cy = Math.sin(ang) * arcR;
    const tubeR = 0.008 + 0.115 * Math.pow(Math.sin(u * Math.PI), 0.58);
    const rx = Math.cos(ang);
    const ry = Math.sin(ang);
    for (let j = 0; j <= radSegs; j++) {
      const phi = (j / radSegs) * Math.PI * 2;
      const cosP = Math.cos(phi);
      const sinP = Math.sin(phi);
      const px = cx + rx * (cosP * tubeR);
      const py = cy + ry * (cosP * tubeR);
      const pz = sinP * tubeR * 0.68; // gently pillow-flattened in Z
      mPos.push(px, py, pz);
    }
  }
  const mRow = radSegs + 1;
  for (let i = 0; i < arcSegs; i++) {
    for (let j = 0; j < radSegs; j++) {
      const a = i * mRow + j;
      const b = (i + 1) * mRow + j;
      const c = (i + 1) * mRow + (j + 1);
      const d = i * mRow + (j + 1);
      mIdx.push(a, b, d, b, c, d);
    }
  }
  const moonGeo = new THREE.BufferGeometry();
  moonGeo.setAttribute('position', new THREE.Float32BufferAttribute(mPos, 3));
  moonGeo.setIndex(mIdx);
  moonGeo.computeVertexNormals();
  const moonMesh = new THREE.Mesh(moonGeo, moonPillowMat);
  moonMesh.castShadow = true;
  moonPillow.add(moonMesh);
  moonPillow.position.set(-0.04, 0.54, 0.16);
  moonPillow.rotation.set(-0.18, 0.12, -0.18);
  sofa.add(moonPillow);
  tagInteractive(sofa, {
    type: 'cabinFeature',
    label: '☁️ 浅蓝云朵绒布沙发与奶油弯月抱枕（背景星星灯正洒下温柔暖光～）'
  });
  grandRoom.add(sofa);
  const frenchFp = createFrenchWhiteFireplace(haloTexture);
  const fireplace = frenchFp.group;
  fireplace.position.set(-(roomW / 2 - 0.28), 0.32, 0.35);
  fireplace.rotation.y = Math.PI / 2;
  tagEditable(fireplace, '🔥 法式白色雕花壁炉');
  const flames = frenchFp.flames;
  const fireLight = frenchFp.fireLight;
  grandRoom.add(fireplace);
  const cabinTreeLights = [];
  const cabinTree = createFairyPineTree({
    height: 2.45,
    radius: 0.72,
    layers: 5,
    decorated: true,
    lightsBucket: cabinTreeLights,
    haloTexture
  });
  cabinTree.position.set(2.38, 0.32, -1.08);
  tagEditable(cabinTree, '🎄 室内圣诞树');
  tagInteractive(cabinTree, {
    type: 'cabinTree',
    label: '🎄 小屋圣诞树（点击进入：圣诞树 2.0 照片与手势感应小世界！）'
  });
  grandRoom.add(cabinTree);
  [
    [1.82, 0.32 + 0.14, -0.18, 0.32, 0.28, 0.32, 0x7d1422, 0xe8dec9],
    [1.82, 0.32 + 0.28 + 0.10, -0.18, 0.22, 0.20, 0.22, 0xe8dec9, 0x7d1422],
    [2.24, 0.32 + 0.11, 0.08, 0.28, 0.22, 0.28, 0x6f94b0, 0xf5ebd8],
    [2.68, 0.32 + 0.15, -0.16, 0.34, 0.30, 0.30, 0x5c1824, 0x9ab8cf],
    [2.38, 0.32 + 0.12, -0.36, 0.28, 0.24, 0.28, 0x8f2230, 0xfff5e4]
  ].forEach(([gx, gy, gz, w, h, d, bCol, rCol], idx) => {
    const gBox = new THREE.Group();
    gBox.position.set(gx, gy, gz);
    gBox.rotation.y = gx * 0.55;
    tagEditable(gBox, `🎁 室内圣诞礼盒 #${idx + 1}`);
    const bMat = new THREE.MeshStandardMaterial({ color: bCol, roughness: 0.55 });
    const rMat = new THREE.MeshStandardMaterial({ color: rCol, roughness: 0.35 });
    gBox.add(
      new THREE.Mesh(new THREE.BoxGeometry(w, h, d), bMat),
      new THREE.Mesh(new THREE.BoxGeometry(w + 0.02, h + 0.02, 0.05), rMat),
      new THREE.Mesh(new THREE.BoxGeometry(0.05, h + 0.02, d + 0.02), rMat)
    );
    grandRoom.add(gBox);
  });
  const cabinCarousel = createVintageCarousel({ scale: 0.28, mode: 'cabin', haloTexture });
  cabinCarousel.group.position.set(0.28, 0.34, 0.65);
  grandRoom.add(cabinCarousel.group);
  const miniNc = new THREE.Group();
  miniNc.position.set(1.76, 0.32, 0.25);
  tagEditable(miniNc, '💂 迷你胡桃夹子');
  miniNc.rotation.y = -0.3;
  const ncCoat = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.22, 10), burgundyVelvet);
  ncCoat.position.set(0, 0.22, 0);
  const ncBoots = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.05, 0.12, 8),
    new THREE.MeshStandardMaterial({ color: 0x1a1e2e })
  );
  ncBoots.position.set(0, 0.06, 0);
  const ncHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.055, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xffd2b5 })
  );
  ncHead.position.set(0, 0.38, 0);
  const ncHat = new THREE.Mesh(
    new THREE.CylinderGeometry(0.052, 0.055, 0.12, 10),
    new THREE.MeshStandardMaterial({ color: 0x181a24 })
  );
  ncHat.position.set(0, 0.48, 0);
  miniNc.add(ncCoat, ncBoots, ncHead, ncHat);
  grandRoom.add(miniNc);
  const indoorSanta = createSantaActor();
  indoorSanta.scale.setScalar(0.95);
  indoorSanta.visible = false;
  tagInteractive(indoorSanta, {
    type: 'decorToast',
    message: '🎅 哈哈！圣诞老人带着你一起从大烟囱滑进温暖小屋大空间，刚刚从壁炉里爬出来哦！'
  });
  grandRoom.add(indoorSanta);
  const particleWorld = createParticlePhotoTreeWorld(snowTexture);
  const photoWorld = particleWorld.root;
  particleWorld.rebuildPhotoFrames(createDefaultStoryPhotos());
  let exteriorDoorOpen = false;
  let doorOpenAlpha = 0;
  const santaAnim = {
    active: false,
    phase: 'idle', // 'idle' | 'chimneyDrop' | 'fireplaceCrawl' | 'cheerInside'
    timer: 0
  };
  function setInsideCabin(flag) {
    exteriorDoorOpen = flag;
    if (!flag) {
      santaAnim.active = false;
      santaAnim.phase = 'idle';
      roofSanta.visible = false;
      indoorSanta.visible = false;
    }
  }
  function openExteriorDoor() {
    exteriorDoorOpen = true;
  }
  function triggerSantaChimneyEntry() {
    santaAnim.active = true;
    santaAnim.phase = 'chimneyDrop';
    santaAnim.timer = 0;
    roofSanta.visible = true;
    roofSanta.position.set(-1.12, 6.28, -0.35);
    roofSanta.rotation.set(0, 0.35, 0);
    indoorSanta.visible = false;
  }
  mergeStaticMeshes(cabinGroup, [cabinDoorPivot, roofSanta]);
  function update(dt, elapsed) {
    const targetDoor = exteriorDoorOpen ? 1 : 0;
    doorOpenAlpha += (targetDoor - doorOpenAlpha) * Math.min(1, dt * 5.0);
    cabinDoorPivot.rotation.y = -0.35 - doorOpenAlpha * 1.85;
    if (santaAnim.active) {
      santaAnim.timer += dt;
      if (santaAnim.phase === 'chimneyDrop') {
        const t = Math.min(1, santaAnim.timer / 1.25);
        if (t < 0.28) {
          const h = Math.sin((t / 0.28) * Math.PI) * 0.36;
          roofSanta.position.set(-1.12, 6.18 + h, -0.35);
          roofSanta.userData.armL.rotation.z = -2.1;
          roofSanta.userData.armR.rotation.z = 2.1;
        } else {
          const dropT = (t - 0.28) / 0.72;
          const easeIn = dropT * dropT;
          roofSanta.position.set(-1.12, 6.18 - easeIn * 1.9, -0.35);
          roofSanta.rotation.y = 0.35 + dropT * Math.PI * 1.5;
        }
        if (t >= 1) {
          roofSanta.visible = false;
          santaAnim.phase = 'fireplaceCrawl';
          santaAnim.timer = 0;
          indoorSanta.visible = true;
          indoorSanta.position.set(-3.32, 0.36, 0.35);
          indoorSanta.rotation.set(0, Math.PI / 2, -0.85);
        }
      } else if (santaAnim.phase === 'fireplaceCrawl') {
        const t = Math.min(1, santaAnim.timer / 1.75);
        const ease = 1 - Math.pow(1 - t, 3);
        indoorSanta.position.set(
          -3.32 + ease * 0.92,
          0.36 + Math.sin(t * Math.PI * 3) * 0.05 * (1 - t),
          0.35 + ease * 0.25
        );
        indoorSanta.rotation.set(0, Math.PI / 2 - ease * 0.75, -0.85 * (1 - ease));
        indoorSanta.userData.armL.rotation.x = Math.sin(elapsed * 12) * 0.6 * (1 - ease);
        indoorSanta.userData.armR.rotation.x = -Math.sin(elapsed * 12) * 0.6 * (1 - ease);
        if (t >= 1) {
          santaAnim.phase = 'cheerInside';
          santaAnim.timer = 0;
        }
      } else if (santaAnim.phase === 'cheerInside') {
        indoorSanta.position.set(-2.4, 0.34 + Math.abs(Math.sin(elapsed * 3.8)) * 0.05, 0.6);
        indoorSanta.rotation.set(0, 0.78, Math.sin(elapsed * 2.5) * 0.05);
        indoorSanta.userData.armL.rotation.set(0, 0, -2.1 + Math.sin(elapsed * 7) * 0.35);
        indoorSanta.userData.armR.rotation.set(0, 0, 2.1 - Math.sin(elapsed * 7) * 0.35);
      }
    }
    if (cabinWorld.visible) {
      for (const fl of flames) {
        const flicker = 0.82 + Math.sin(elapsed * 12 + fl.phase) * 0.24 + Math.cos(elapsed * 17 + fl.phase) * 0.14;
        fl.mesh.scale.set(1, flicker, 1);
      }
      fireLight.intensity = 4.2 + Math.sin(elapsed * 11) * 0.6 + Math.cos(elapsed * 19) * 0.35;
      for (const l of cabinTreeLights) {
        l.mat.emissiveIntensity = 0.9 + Math.sin(elapsed * 3.0 + l.phase) * 0.7;
      }
      for (const ws of wallStarMaterials) {
        ws.mat.emissiveIntensity = 1.65 + Math.sin(elapsed * 2.6 + ws.phase) * 0.55;
      }
      for (const wh of wallStarHalos) {
        const pulse = 0.92 + Math.sin(elapsed * 2.6 + wh.phase) * 0.16;
        wh.sprite.scale.set(wh.baseScale * pulse, wh.baseScale * pulse, 1);
      }
      for (const sl of starLampLights) {
        sl.light.intensity = 3.2 + Math.sin(elapsed * 2.1 + sl.phase) * 0.35;
      }
      cabinCarousel.update(dt, elapsed);
    }
    if (photoWorld.visible) {
      particleWorld.update(dt, elapsed);
    }
  }
  function setImmersiveWallVisible(flag) {
    frontCurtainWall.group.visible = Boolean(flag);
  }
  return {
    cabinGroup,
    cabinWorld,
    cabinCarousel,
    photoWorld,
    particleWorld,
    setInsideCabin,
    setImmersiveWallVisible,
    openExteriorDoor,
    triggerSantaChimneyEntry,
    rebuildPhotoFrames: particleWorld.rebuildPhotoFrames,
    getPhotos: particleWorld.getPhotos,
    update
  };
}
  return { createCozyCabinAndPhotoWorld };
})();
const __mod_17 = (() => {
const { createGingerbreadPerson, tagInteractive } = __mod_3;
function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}
function createAgedBrickTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#c4b39a';
  ctx.fillRect(0, 0, 256, 256);
  const rows = 18;
  const cols = 7;
  const rh = 256 / rows;
  const cw = 256 / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const palette = ['#b86b52', '#a85d46', '#c47a5e', '#9c5642', '#bfa082'];
      ctx.fillStyle = palette[(r * 5 + col * 3 + 10) % palette.length];
      ctx.fillRect(col * cw + off + 1.5, r * rh + 1.5, cw - 3, rh - 3);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createMosaicMuralTexture() {
  const c = makeCanvas(256, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#5e5144';
  ctx.fillRect(0, 0, 256, 128);
  const colors = ['#3a6f8f', '#c94c3e', '#e6b84c', '#3c7a57', '#f0e2c8', '#7d4d78', '#d97e3a', '#2c3d59'];
  const cols = 12;
  const rows = 5;
  const cw = 256 / cols;
  const rh = 128 / rows;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      ctx.fillStyle = colors[(r * 7 + col * 5) % colors.length];
      ctx.fillRect(col * cw + 2, r * rh + 2, cw - 4, rh - 4);
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.beginPath();
      ctx.arc(col * cw + cw / 2, r * rh + rh / 2, 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createRomanClockTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#c8aa7e';
  ctx.beginPath();
  ctx.arc(256, 256, 248, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#dfba62';
  ctx.lineWidth = 68;
  ctx.beginPath();
  ctx.arc(256, 256, 206, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = '#7a5926';
  ctx.lineWidth = 6;
  [240, 172, 158].forEach((r) => {
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();
  });
  const romans = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  ctx.fillStyle = '#523814';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  romans.forEach((num, idx) => {
    const a = (idx / 12) * Math.PI * 2 - Math.PI / 2;
    const x = 256 + Math.cos(a) * 206;
    const y = 256 + Math.sin(a) * 206;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillText(num, 0, 0);
    ctx.restore();
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createBleachedDenimTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#537394';
  ctx.fillRect(0, 0, 256, 256);
  const patches = [
    [48, 60, 56], [190, 92, 62], [82, 185, 58], [210, 210, 48], [130, 35, 42]
  ];
  patches.forEach(([px, py, pr]) => {
    const g = ctx.createRadialGradient(px, py, 6, px, py, pr);
    g.addColorStop(0, 'rgba(222, 214, 196, 0.82)');
    g.addColorStop(0.6, 'rgba(182, 186, 178, 0.45)');
    g.addColorStop(1, 'rgba(83, 115, 148, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  for (let i = -256; i < 512; i += 6) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 256, 256);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createDiamondSockTexture() {
  const c = makeCanvas(128, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#181a20';
  ctx.fillRect(0, 0, 128, 256);
  ctx.strokeStyle = '#485266';
  ctx.lineWidth = 2;
  for (let y = 16; y < 256; y += 32) {
    for (let x = 16; x < 128; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, y - 12);
      ctx.lineTo(x + 12, y);
      ctx.lineTo(x, y + 12);
      ctx.lineTo(x - 12, y);
      ctx.closePath();
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
/**
 * Builds the Boy from Image 2 (Right):
 * Fluffy dark curly hair, acid-wash bleached blue denim jacket open over white T-shirt & jeans.
 */
function createBoyPuppet() {
  const boy = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xf4c7a8, roughness: 0.68 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x1b1716, roughness: 0.92 });
  const denimMat = new THREE.MeshStandardMaterial({ map: createBleachedDenimTexture(), roughness: 0.78 });
  const jeansMat = new THREE.MeshStandardMaterial({ color: 0x456280, roughness: 0.82 });
  const whiteTeeMat = new THREE.MeshStandardMaterial({ color: 0xf8f9fc, roughness: 0.75 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x202228, roughness: 0.55 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x181515, roughness: 0.25 });
  [-0.085, 0.085].forEach((lx) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.052, 0.34, 10), jeansMat);
    leg.position.set(lx, 0.2, 0);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.055, 0.15), shoeMat);
    shoe.position.set(lx, 0.03, 0.025);
    boy.add(leg, shoe);
  });
  const tee = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.125, 0.36, 12), whiteTeeMat);
  tee.position.y = 0.54;
  [-1, 1].forEach((s) => {
    const jPanel = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.37, 0.24), denimMat);
    jPanel.position.set(s * 0.1, 0.54, -0.01);
    const collar = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.1), denimMat);
    collar.position.set(s * 0.09, 0.74, 0.08);
    collar.rotation.z = s * -0.25;
    boy.add(jPanel, collar);
  });
  const jBack = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.37, 0.08), denimMat);
  jBack.position.set(0, 0.54, -0.1);
  boy.add(tee, jBack);
  const armL = new THREE.Group();
  armL.position.set(-0.18, 0.68, 0);
  const aLMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.22, 6, 8), denimMat);
  aLMesh.position.set(0, -0.11, 0.08);
  aLMesh.rotation.x = -0.85;
  const hL = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), skinMat);
  hL.position.set(0, -0.18, 0.22);
  armL.add(aLMesh, hL);
  const armR = new THREE.Group();
  armR.position.set(0.18, 0.68, 0);
  const aRMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.048, 0.22, 6, 8), denimMat);
  aRMesh.position.set(0, -0.11, 0.08);
  aRMesh.rotation.x = -0.85;
  const hR = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), skinMat);
  hR.position.set(0, -0.18, 0.22);
  armR.add(aRMesh, hR);
  boy.add(armL, armR);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.145, 16, 14), skinMat);
  head.position.y = 0.88;
  boy.add(head);
  [-0.048, 0.048].forEach((ex) => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), eyeMat);
    e.position.set(ex, 0.89, 0.135);
    boy.add(e);
  });
  const curls = [
    [0, 1.02, 0.02, 0.11], [-0.09, 1.0, 0.05, 0.085], [0.09, 1.0, 0.05, 0.085],
    [-0.12, 0.94, 0.0, 0.075], [0.12, 0.94, 0.0, 0.075], [0, 0.99, 0.11, 0.075],
    [-0.06, 0.98, 0.11, 0.065], [0.06, 0.98, 0.11, 0.065], [0, 0.94, -0.11, 0.11],
    [-0.09, 0.9, -0.09, 0.085], [0.09, 0.9, -0.09, 0.085]
  ];
  curls.forEach(([cx, cy, cz, cr]) => {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(cr, 8, 8), hairMat);
    puff.position.set(cx, cy, cz);
    boy.add(puff);
  });
  boy.userData.armL = armL;
  boy.userData.armR = armR;
  return boy;
}
/**
 * Builds the Girl from Image 3:
 * Long dark flowing hair, pastel sky-blue collared shirt with dark tie, charcoal pleated skirt,
 * black diamond-patterned knee-high socks & chunky black sneakers.
 */
function createGirlPuppet() {
  const girl = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xfbe0ce, roughness: 0.65 });
  const hairMat = new THREE.MeshStandardMaterial({ color: 0x18171c, roughness: 0.72 });
  const blueShirtMat = new THREE.MeshStandardMaterial({ color: 0x9fc2eb, roughness: 0.72 });
  const tieMat = new THREE.MeshStandardMaterial({ color: 0x262c3d, roughness: 0.68 });
  const skirtMat = new THREE.MeshStandardMaterial({ color: 0x52525c, roughness: 0.78 });
  const sockMat = new THREE.MeshStandardMaterial({ map: createDiamondSockTexture(), roughness: 0.8 });
  const shoeMat = new THREE.MeshStandardMaterial({ color: 0x14151a, roughness: 0.45 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x181515, roughness: 0.25 });
  const blushMat = new THREE.MeshStandardMaterial({ color: 0xf49ba4, roughness: 0.7 });
  [-0.072, 0.072].forEach((lx) => {
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.04, 0.16, 10), skinMat);
    thigh.position.set(lx, 0.34, 0);
    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.041, 0.036, 0.22, 10), sockMat);
    sock.position.set(lx, 0.17, 0);
    const sneaker = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.062, 0.155), shoeMat);
    sneaker.position.set(lx, 0.032, 0.025);
    girl.add(thigh, sock, sneaker);
  });
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.195, 0.22, 14), skirtMat);
  skirt.position.y = 0.44;
  girl.add(skirt);
  const shirt = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.115, 0.28, 12), blueShirtMat);
  shirt.position.y = 0.65;
  const tieKnot = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), tieMat);
  tieKnot.position.set(0, 0.76, 0.115);
  const tieBlade = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.19, 0.02), tieMat);
  tieBlade.position.set(0, 0.66, 0.122);
  girl.add(shirt, tieKnot, tieBlade);
  const armL = new THREE.Group();
  armL.position.set(-0.155, 0.72, 0);
  const aLMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.2, 6, 8), blueShirtMat);
  aLMesh.position.set(0, -0.1, 0.08);
  aLMesh.rotation.x = -0.85;
  const hL = new THREE.Mesh(new THREE.SphereGeometry(0.034, 8, 8), skinMat);
  hL.position.set(0, -0.17, 0.21);
  armL.add(aLMesh, hL);
  const armR = new THREE.Group();
  armR.position.set(0.155, 0.72, 0);
  const aRMesh = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.2, 6, 8), blueShirtMat);
  aRMesh.position.set(0, -0.1, 0.08);
  aRMesh.rotation.x = -0.85;
  const hR = new THREE.Mesh(new THREE.SphereGeometry(0.034, 8, 8), skinMat);
  hR.position.set(0, -0.17, 0.21);
  const pipingBag = new THREE.Mesh(
    new THREE.ConeGeometry(0.042, 0.14, 8),
    new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.4 })
  );
  pipingBag.position.set(-0.02, -0.19, 0.26);
  pipingBag.rotation.x = Math.PI * 0.65;
  armR.add(aRMesh, hR, pipingBag);
  girl.add(armL, armR);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.135, 16, 14), skinMat);
  head.position.y = 0.91;
  girl.add(head);
  [-0.044, 0.044].forEach((ex) => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.015, 8, 8), eyeMat);
    e.position.set(ex, 0.92, 0.125);
    const ch = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 6), blushMat);
    ch.scale.set(1.2, 0.7, 0.4);
    ch.position.set(ex * 1.45, 0.89, 0.118);
    girl.add(e, ch);
  });
  const hairTop = new THREE.Mesh(new THREE.SphereGeometry(0.146, 16, 14, 0, Math.PI * 2, 0, Math.PI * 0.68), hairMat);
  hairTop.position.set(0, 0.92, -0.015);
  const hairBack = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.17, 0.42, 14), hairMat);
  hairBack.position.set(0, 0.72, -0.06);
  [-0.125, 0.125].forEach((hx) => {
    const lock = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.26, 6, 8), hairMat);
    lock.position.set(hx, 0.76, 0.02);
    girl.add(lock);
  });
  girl.add(hairTop, hairBack);
  girl.userData.armL = armL;
  girl.userData.armR = armR;
  return girl;
}
/**
 * Builds the Iconic Tbilisi Gabriadze Leaning Fairy-Tale Clock Tower (Image 1!)
 * with an interactive & periodic Hourly Chime Puppet Show:
 * - Upper double wooden doors swing open
 * - The Boy (Image 2 right) & Girl (Image 3) glide out with their baking table and make a Gingerbread Man together
 * - Bronze bell swings, finished Gingerbread Man sparkles, then they glide back inside & the doors close!
 */
function createGabriadzeClockTower(haloTexture) {
  const root = new THREE.Group();
  const brickMat = new THREE.MeshStandardMaterial({ map: createAgedBrickTexture(), roughness: 0.86 });
  const sandstoneMat = new THREE.MeshStandardMaterial({ color: 0xc9ae86, roughness: 0.84 });
  const agedWoodMat = new THREE.MeshStandardMaterial({ color: 0x523624, roughness: 0.82 });
  const patinaCopperMat = new THREE.MeshStandardMaterial({ color: 0x3b5c58, roughness: 0.58, metalness: 0.35 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xe8be5a, metalness: 0.76, roughness: 0.26 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x5c4632, metalness: 0.75, roughness: 0.32 });
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf2f8ff, roughness: 0.52 });
  const shrubMat = new THREE.MeshStandardMaterial({ color: 0x365234, roughness: 0.92 });
  const mosaicMat = new THREE.MeshStandardMaterial({ map: createMosaicMuralTexture(), roughness: 0.52 });
  const warmInsideMat = new THREE.MeshStandardMaterial({
    color: 0xffdf8e,
    emissive: 0xffb844,
    emissiveIntensity: 1.35,
    roughness: 0.3
  });
  const towerTilt = new THREE.Group();
  towerTilt.rotation.z = -0.028;
  root.add(towerTilt);
  const baseW = 3.25;
  const baseH = 3.45;
  const baseD = 2.95;
  const baseBox = new THREE.Mesh(new THREE.BoxGeometry(baseW, baseH, baseD), brickMat);
  baseBox.position.y = baseH / 2;
  baseBox.castShadow = true;
  baseBox.receiveShadow = true;
  towerTilt.add(baseBox);
  [-1, 1].forEach((s) => {
    for (let i = 0; i < 5; i++) {
      const q = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.56, 0.36), sandstoneMat);
      q.position.set(s * (baseW / 2 - 0.18), 0.34 + i * 0.68, baseD / 2 - 0.1);
      towerTilt.add(q);
    }
  });
  const ionicCol = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.28, 0.85, 12), sandstoneMat);
  ionicCol.position.set(1.26, 0.45, baseD / 2 + 0.14);
  const ionicVoluteL = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.055, 8, 14), sandstoneMat);
  ionicVoluteL.position.set(1.02, 0.78, baseD / 2 + 0.22);
  const ionicVoluteR = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.055, 8, 14), sandstoneMat);
  ionicVoluteR.position.set(1.5, 0.78, baseD / 2 + 0.22);
  towerTilt.add(ionicCol, ionicVoluteL, ionicVoluteR);
  const cellarArch = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.82, 0.14), agedWoodMat);
  cellarArch.position.set(-0.22, 0.42, baseD / 2 + 0.02);
  const cellarSplit = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.82, 0.16), bronzeMat);
  cellarSplit.position.set(-0.22, 0.42, baseD / 2 + 0.03);
  towerTilt.add(cellarArch, cellarSplit);
  const muralLow = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.88, 0.08), mosaicMat);
  muralLow.position.set(-0.08, 1.48, baseD / 2 + 0.02);
  const muralUp = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.48, 0.08), mosaicMat);
  muralUp.position.set(-0.04, 2.28, baseD / 2 + 0.02);
  const smallWin = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.46, 0.1), warmInsideMat);
  smallWin.position.set(0.02, 2.86, baseD / 2 + 0.02);
  const smallWinFrame = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.56, 0.08), agedWoodMat);
  smallWinFrame.position.set(0.02, 2.86, baseD / 2 + 0.01);
  towerTilt.add(muralLow, muralUp, smallWinFrame, smallWin);
  const buttress = new THREE.Mesh(new THREE.BoxGeometry(0.32, 4.6, 0.45), brickMat);
  buttress.position.set(-2.22, 2.15, 0.15);
  buttress.rotation.z = -0.34;
  buttress.castShadow = true;
  towerTilt.add(buttress);
  const midW = 2.95;
  const midH = 3.55;
  const midD = 2.75;
  const midBox = new THREE.Mesh(new THREE.BoxGeometry(midW, midH, midD), sandstoneMat);
  midBox.position.y = baseH + midH / 2;
  midBox.castShadow = true;
  towerTilt.add(midBox);
  const balcFloor = new THREE.Mesh(new THREE.BoxGeometry(3.38, 0.18, 1.05), agedWoodMat);
  balcFloor.position.set(0, baseH + 0.25, midD / 2 + 0.34);
  const balcFront = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.88, 0.72), patinaCopperMat);
  balcFront.position.set(0.24, baseH + 0.72, midD / 2 + 0.44);
  const balcRoof = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.12, 0.92), agedWoodMat);
  balcRoof.position.set(0.24, baseH + 1.2, midD / 2 + 0.44);
  towerTilt.add(balcFloor, balcFront, balcRoof);
  [-1.45, -1.12, -0.78, 1.38].forEach((bx) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.88, 10), agedWoodMat);
    post.position.set(bx, baseH + 0.72, midD / 2 + 0.72);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), goldMat);
    bulb.position.set(bx, baseH + 0.72, midD / 2 + 0.72);
    towerTilt.add(post, bulb);
  });
  const sideCol = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 2.05, 14), sandstoneMat);
  sideCol.position.set(-1.38, baseH + 2.38, midD / 2 + 0.08);
  sideCol.rotation.z = 0.08;
  const sideCap = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.34, 0.56), sandstoneMat);
  sideCap.position.set(-1.46, baseH + 3.44, midD / 2 + 0.08);
  towerTilt.add(sideCol, sideCap);
  const clockY = baseH + 2.28;
  const clockRim = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.09, 10, 32), goldMat);
  clockRim.position.set(0.1, clockY, midD / 2 + 0.07);
  const clockDial = new THREE.Mesh(
    new THREE.CircleGeometry(1.1, 32),
    new THREE.MeshStandardMaterial({
      map: createRomanClockTexture(),
      emissive: 0xffd578,
      emissiveIntensity: 0.35,
      roughness: 0.42
    })
  );
  clockDial.position.set(0.1, clockY, midD / 2 + 0.06);
  const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.56, 0.05), goldMat);
  hourHand.position.set(0.1, clockY, midD / 2 + 0.11);
  const minHand = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.82, 0.05), goldMat);
  minHand.position.set(0.1, clockY, midD / 2 + 0.13);
  const clockCapTrim = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.12, 0.42), goldMat);
  clockCapTrim.position.set(0.06, clockY + 1.28, midD / 2 + 0.14);
  towerTilt.add(clockRim, clockDial, hourHand, minHand, clockCapTrim);
  const topBaseY = baseH + midH;
  const topW = 2.65;
  const topH = 2.15;
  const topD = 2.45;
  const topBox = new THREE.Mesh(new THREE.BoxGeometry(topW, topH, topD), brickMat);
  topBox.position.y = topBaseY + topH / 2;
  topBox.castShadow = true;
  towerTilt.add(topBox);
  const stageGlow = new THREE.Mesh(new THREE.BoxGeometry(1.56, 1.38, 0.2), warmInsideMat);
  stageGlow.position.set(0, topBaseY + 0.95, topD / 2 - 0.08);
  const stageLight = new THREE.PointLight(0xffd27a, 2.2, 8, 1.5);
  stageLight.position.set(0, topBaseY + 1.25, topD / 2 + 0.85);
  towerTilt.add(stageGlow, stageLight);
  [-0.92, 0.92].forEach((px) => {
    const pil = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 1.48, 10), goldMat);
    pil.position.set(px, topBaseY + 0.96, topD / 2 + 0.52);
    towerTilt.add(pil);
  });
  const topBalcFloor = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.16, 1.15), sandstoneMat);
  topBalcFloor.position.set(0, topBaseY + 0.18, topD / 2 + 0.34);
  const parapet = new THREE.Mesh(new THREE.BoxGeometry(1.96, 0.42, 0.16), brickMat);
  parapet.position.set(0, topBaseY + 0.42, topD / 2 + 0.82);
  const parapetGold = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.28, 0.22), goldMat);
  parapetGold.position.set(0, topBaseY + 0.44, topD / 2 + 0.86);
  const topAwning = new THREE.Mesh(new THREE.BoxGeometry(2.28, 0.16, 0.98), goldMat);
  topAwning.position.set(0, topBaseY + 1.74, topD / 2 + 0.42);
  topAwning.rotation.x = 0.18;
  towerTilt.add(topBalcFloor, parapet, parapetGold, topAwning);
  const bellPivot = new THREE.Group();
  bellPivot.position.set(-0.68, topBaseY + 1.62, topD / 2 + 0.56);
  const bellBody = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.19, 0.3, 12), bronzeMat);
  bellBody.position.y = -0.2;
  const bellClapper = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), goldMat);
  bellClapper.position.y = -0.36;
  bellPivot.add(bellBody, bellClapper);
  towerTilt.add(bellPivot);
  const doorLeftPivot = new THREE.Group();
  doorLeftPivot.position.set(-0.74, topBaseY + 0.92, topD / 2 + 0.04);
  const doorLeftMesh = new THREE.Mesh(new THREE.BoxGeometry(0.74, 1.38, 0.08), agedWoodMat);
  doorLeftMesh.position.x = 0.37;
  doorLeftPivot.add(doorLeftMesh);
  const doorRightPivot = new THREE.Group();
  doorRightPivot.position.set(0.74, topBaseY + 0.92, topD / 2 + 0.04);
  const doorRightMesh = new THREE.Mesh(new THREE.BoxGeometry(0.74, 1.38, 0.08), agedWoodMat);
  doorRightMesh.position.x = -0.37;
  doorRightPivot.add(doorRightMesh);
  towerTilt.add(doorLeftPivot, doorRightPivot);
  const chimeStage = new THREE.Group();
  chimeStage.position.set(0, topBaseY + 0.26, topD / 2 - 0.48); // Retracted inside when doors are closed!
  chimeStage.visible = false;
  const boyPuppet = createBoyPuppet();
  boyPuppet.position.set(-0.4, 0, 0.05);
  boyPuppet.rotation.y = 0.45;
  boyPuppet.scale.setScalar(1.06);
  const girlPuppet = createGirlPuppet();
  girlPuppet.position.set(0.4, 0, 0.05);
  girlPuppet.rotation.y = -0.45;
  girlPuppet.scale.setScalar(1.02);
  const bakeTable = new THREE.Group();
  bakeTable.position.set(0, 0, 0.24);
  const tblTop = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 0.42), agedWoodMat);
  tblTop.position.y = 0.52;
  const tblLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.14, 0.52, 8), agedWoodMat);
  tblLeg.position.y = 0.26;
  const tray = new THREE.Mesh(
    new THREE.BoxGeometry(0.46, 0.025, 0.3),
    new THREE.MeshStandardMaterial({ color: 0xc8cfd8, metalness: 0.7, roughness: 0.25 })
  );
  tray.position.y = 0.565;
  const craftedGinger = createGingerbreadPerson({ scale: 0.28, expression: 'happy' });
  craftedGinger.position.set(0, 0.62, 0.02);
  craftedGinger.rotation.x = -0.65;
  bakeTable.add(tblTop, tblLeg, tray, craftedGinger);
  chimeStage.add(boyPuppet, girlPuppet, bakeTable);
  towerTilt.add(chimeStage);
  const crownY = topBaseY + topH;
  const crownFlare = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 1.85, 0.72, 4), brickMat);
  crownFlare.rotation.y = Math.PI / 4;
  crownFlare.position.y = crownY + 0.34;
  const crownCap = new THREE.Mesh(new THREE.BoxGeometry(3.45, 0.18, 3.2), snowMat);
  crownCap.position.y = crownY + 0.76;
  towerTilt.add(crownFlare, crownCap);
  [
    [-0.55, 0.18, 0.1, 0.45], [0, 0.34, -0.05, 0.56], [0.58, 0.22, 0.12, 0.42],
    [-0.25, 0.26, 0.35, 0.38], [0.3, 0.28, -0.32, 0.4]
  ].forEach(([sx, sy, sz, sr]) => {
    const bush = new THREE.Mesh(new THREE.DodecahedronGeometry(sr, 0), shrubMat);
    bush.position.set(sx, crownY + 0.9 + sy, sz);
    const bushSnow = new THREE.Mesh(new THREE.SphereGeometry(sr * 0.68, 8, 6, 0, Math.PI * 2, 0, Math.PI * 0.45), snowMat);
    bushSnow.position.set(sx, crownY + 1.02 + sy, sz);
    towerTilt.add(bush, bushSnow);
  });
  if (haloTexture) {
    const clockHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTexture,
        color: 0xffdb85,
        transparent: true,
        opacity: 0.45,
        depthWrite: false
      })
    );
    clockHalo.scale.set(3.2, 3.2, 1);
    clockHalo.position.set(0.1, clockY, midD / 2 + 0.3);
    towerTilt.add(clockHalo);
  }
  tagInteractive(root, {
    type: 'clockTowerChime',
    label: '🕰️ 童话斜钟楼（点击立即报点敲钟：看小男孩和小女孩从窗口出来一起做姜饼人！）'
  });
  const SHOW_TOTAL = 11.5; // 1.4s open -> 1.4s slide out -> 6.0s bake together -> 1.4s slide in -> 1.3s close
  const chimeState = {
    active: false,
    timer: 0,
    autoCooldown: 8.0 // First auto-chime happens ~8s after entering so user sees it right away!
  };
  function triggerChimeShow() {
    if (chimeState.active) return false;
    chimeState.active = true;
    chimeState.timer = 0;
    chimeState.autoCooldown = 34.0;
    chimeStage.visible = true;
    return true;
  }
  function update(dt, elapsed) {
    minHand.rotation.z = -elapsed * 0.35;
    hourHand.rotation.z = -elapsed * 0.04;
    if (!chimeState.active) {
      chimeState.autoCooldown -= dt;
      if (chimeState.autoCooldown <= 0) {
        triggerChimeShow();
      }
      bellPivot.rotation.z *= 0.9;
      return;
    }
    chimeState.timer += dt;
    const t = chimeState.timer;
    let doorAlpha = 0;
    if (t < 1.3) doorAlpha = t / 1.3;
    else if (t < SHOW_TOTAL - 1.3) doorAlpha = 1;
    else doorAlpha = Math.max(0, (SHOW_TOTAL - t) / 1.3);
    const doorEase = doorAlpha * doorAlpha * (3 - 2 * doorAlpha);
    doorLeftPivot.rotation.y = -doorEase * 2.05;
    doorRightPivot.rotation.y = doorEase * 2.05;
    let stageAlpha = 0;
    if (t >= 1.0 && t < 2.4) stageAlpha = (t - 1.0) / 1.4;
    else if (t >= 2.4 && t < SHOW_TOTAL - 2.4) stageAlpha = 1;
    else if (t >= SHOW_TOTAL - 2.4 && t < SHOW_TOTAL - 1.0) stageAlpha = (SHOW_TOTAL - 1.0 - t) / 1.4;
    const stageEase = stageAlpha * stageAlpha * (3 - 2 * stageAlpha);
    chimeStage.visible = stageEase > 0.02;
    chimeStage.position.z = topD / 2 - 0.52 + stageEase * 1.02;
    if (t < 4.5) {
      bellPivot.rotation.z = Math.sin(t * 7.5) * 0.42 * (1 - t / 4.5);
    } else {
      bellPivot.rotation.z *= 0.9;
    }
    if (stageEase > 0.6) {
      const bakePhase = (t - 2.4) * 5.2;
      boyPuppet.userData.armL.rotation.x = Math.sin(bakePhase) * 0.25;
      boyPuppet.userData.armR.rotation.x = Math.cos(bakePhase) * 0.3;
      girlPuppet.userData.armR.rotation.x = Math.sin(bakePhase * 1.15) * 0.32;
      girlPuppet.userData.armR.rotation.z = Math.cos(bakePhase) * 0.18;
      girlPuppet.userData.armL.rotation.x = Math.sin(bakePhase * 0.8) * 0.18;
      const popT = Math.max(0, Math.min(1, (t - 5.2) / 1.2));
      craftedGinger.rotation.x = -0.65 * (1 - popT);
      craftedGinger.position.y = 0.62 + popT * 0.12 + Math.abs(Math.sin(elapsed * 5)) * 0.03 * popT;
    }
    if (t >= SHOW_TOTAL) {
      chimeState.active = false;
      chimeState.timer = 0;
      chimeStage.visible = false;
      doorLeftPivot.rotation.y = 0;
      doorRightPivot.rotation.y = 0;
    }
  }
  return {
    mesh: root,
    w: 3.4,
    triggerChimeShow,
    update
  };
}
  return { createBoyPuppet, createGirlPuppet, createGabriadzeClockTower };
})();
const __mod_18 = (() => {
const { mergeStaticMeshes, tagInteractive } = __mod_3;
const { createBoyPuppet, createGirlPuppet } = __mod_17;
function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}
/**
 * Weathered pale Neo-Gothic ashlar limestone masonry texture (Munich Neues Rathaus style).
 */
function createGothicLimestoneTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#9c9586';
  ctx.fillRect(0, 0, 256, 256);
  const rows = 16;
  const cols = 6;
  const rh = 256 / rows;
  const cw = 256 / cols;
  const tones = ['#dfd9cb', '#d5cebe', '#cbc3b2', '#e4dfd2', '#c3baa7', '#dad3c4'];
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      const idx = Math.abs(r * 13 + col * 7) % tones.length;
      ctx.fillStyle = tones[idx];
      ctx.fillRect(col * cw + off + 1.2, r * rh + 1.2, cw - 2.4, rh - 2.4);
      if ((r + col) % 3 === 0) {
        ctx.fillStyle = 'rgba(72, 66, 56, 0.08)';
        ctx.fillRect(col * cw + off + 1.2, r * rh + 1.2, cw - 2.4, rh * 0.45);
      }
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1.4, 2.2);
  return tex;
}
/**
 * Iconic Munich Rathaus Clock Face:
 * Royal-blue center disc, crisp cream-white outer Roman-numeral ring, and ornate gold rim.
 */
function createMunichClockTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const cx = 128;
  const cy = 128;
  ctx.fillStyle = '#d4af52';
  ctx.beginPath();
  ctx.arc(cx, cy, 124, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#f5f0e1';
  ctx.beginPath();
  ctx.arc(cx, cy, 114, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3b342a';
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
    const isHr = i % 5 === 0;
    ctx.lineWidth = isHr ? 3.2 : 1.2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * (isHr ? 102 : 107), cy + Math.sin(a) * (isHr ? 102 : 107));
    ctx.lineTo(cx + Math.cos(a) * 112, cy + Math.sin(a) * 112);
    ctx.stroke();
  }
  const nums = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  ctx.fillStyle = '#25211c';
  ctx.font = 'bold 18px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  nums.forEach((n, idx) => {
    const a = (idx / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(n, cx + Math.cos(a) * 86, cy + Math.sin(a) * 86);
  });
  ctx.strokeStyle = '#d6ae4b';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, 66, 0, Math.PI * 2);
  ctx.stroke();
  const blueGrad = ctx.createRadialGradient(cx - 10, cy - 10, 6, cx, cy, 64);
  blueGrad.addColorStop(0, '#6a9be0');
  blueGrad.addColorStop(0.6, '#4373b8');
  blueGrad.addColorStop(1, '#2b4f8c');
  ctx.fillStyle = blueGrad;
  ctx.beginPath();
  ctx.arc(cx, cy, 64, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 224, 130, 0.55)';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * 10, cy + Math.sin(a) * 10);
    ctx.lineTo(cx + Math.cos(a) * 44, cy + Math.sin(a) * 44);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
/**
 * Gothic pointed lancet window with dark stone tracery & warm amber stained glass.
 */
function createGothicTraceryTexture() {
  const c = makeCanvas(128, 256);
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  grad.addColorStop(0, '#ffe39c');
  grad.addColorStop(0.45, '#f2b866');
  grad.addColorStop(1, '#c97d3c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 256);
  ctx.strokeStyle = 'rgba(70, 48, 30, 0.32)';
  ctx.lineWidth = 2;
  for (let y = -128; y < 384; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(128, y + 128);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(128, y);
    ctx.lineTo(0, y + 128);
    ctx.stroke();
  }
  ctx.strokeStyle = '#5a5348';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 120, 248);
  ctx.beginPath();
  ctx.moveTo(64, 68);
  ctx.lineTo(64, 252);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(64, 46, 22, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(4, 148);
  ctx.lineTo(124, 148);
  ctx.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
/**
 * Builds a high-detail Neo-Gothic Church / Rathaus-Glockenspiel Spire Tower
 * faithfully inspired by Munich's Marienplatz Neues Rathaus tower:
 *  - Tier 1: Deep Gothic pointed archway + twin stacked flower-box balconies + steep carved gable
 *  - Tier 2: Signature verdigris-copper 2-story Glockenspiel bay with colorful miniature figurines
 *            + flanking octagonal colonnaded corner turrets
 *  - Tier 3: Corbel-arch cornice + Gothic balustrade gallery + corner crenellations
 *  - Tier 4: Twin Gothic tracery windows + 3 limestone statue niches + royal-blue center clock face
 *            + Gothic gablets & 4 tall crocket-studded corner pinnacles
 *  - Tier 5: Octagonal illuminated Gothic lantern + soaring openwork spire + golden summit statue
 */
function createGothicChurchTower(haloTexture) {
  const group = new THREE.Group();
  const stoneTex = createGothicLimestoneTexture();
  const clockTex = createMunichClockTexture();
  const traceryTex = createGothicTraceryTexture();
  const stoneMat = new THREE.MeshStandardMaterial({
    map: stoneTex,
    roughness: 0.84,
    metalness: 0.04
  });
  const lightTrimMat = new THREE.MeshStandardMaterial({
    color: 0xe6dfd0,
    roughness: 0.72,
    metalness: 0.05
  });
  const darkStoneMat = new THREE.MeshStandardMaterial({
    color: 0x8e8678,
    roughness: 0.88
  });
  const recessMat = new THREE.MeshStandardMaterial({
    color: 0x1a1920,
    roughness: 0.95
  });
  const verdigrisMat = new THREE.MeshStandardMaterial({
    color: 0x3f7560,
    roughness: 0.48,
    metalness: 0.42
  });
  const verdigrisDarkMat = new THREE.MeshStandardMaterial({
    color: 0x284d3f,
    roughness: 0.56,
    metalness: 0.38
  });
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xffd668,
    emissive: 0x996b18,
    emissiveIntensity: 0.25,
    metalness: 0.85,
    roughness: 0.22
  });
  const windowGlowMat = new THREE.MeshStandardMaterial({
    map: traceryTex,
    emissive: 0xffb85c,
    emissiveMap: traceryTex,
    emissiveIntensity: 0.92,
    roughness: 0.35
  });
  const stageWarmMat = new THREE.MeshStandardMaterial({
    color: 0xffe4aa,
    emissive: 0xffae47,
    emissiveIntensity: 0.85,
    roughness: 0.6
  });
  const foliageMat = new THREE.MeshStandardMaterial({ color: 0x356b38, roughness: 0.85 });
  const flowerGoldMat = new THREE.MeshStandardMaterial({ color: 0xf4c64d, roughness: 0.75 });
  const flowerRedMat = new THREE.MeshStandardMaterial({ color: 0xc9353f, roughness: 0.72 });
  const figureBlueMat = new THREE.MeshStandardMaterial({ color: 0x2c5ba8, roughness: 0.55 });
  const snowMat = new THREE.MeshStandardMaterial({ color: 0xf0f6ff, roughness: 0.55 });
  const addPinnacle = (parent, x, y, z, radius, height, mat = lightTrimMat) => {
    const p = new THREE.Group();
    p.position.set(x, y, z);
    const base = new THREE.Mesh(new THREE.BoxGeometry(radius * 2.1, height * 0.35, radius * 2.1), mat);
    base.position.y = height * 0.175;
    const spire = new THREE.Mesh(new THREE.ConeGeometry(radius * 1.15, height * 0.65, 4), mat);
    spire.rotation.y = Math.PI / 4;
    spire.position.y = height * 0.675;
    const tip = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.42, 6, 6), goldMat);
    tip.position.y = height + radius * 0.2;
    p.add(base, spire, tip);
    parent.add(p);
  };
  const addGothicGable = (parent, x, y, z, w, h, depth, mat = lightTrimMat) => {
    const shape = new THREE.Shape();
    shape.moveTo(-w / 2, 0);
    shape.lineTo(0, h);
    shape.lineTo(w / 2, 0);
    shape.closePath();
    const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
    geo.translate(0, 0, -depth / 2);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    const fin = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), lightTrimMat);
    fin.position.set(x, y + h + 0.06, z);
    parent.add(fin);
  };
  const lowerShaft = new THREE.Mesh(new THREE.BoxGeometry(2.38, 6.55, 2.24), stoneMat);
  lowerShaft.position.y = 3.275;
  lowerShaft.castShadow = true;
  lowerShaft.receiveShadow = true;
  group.add(lowerShaft);
  [-1.16, 1.16].forEach((bx) => {
    [-1.08, 1.08].forEach((bz) => {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.36, 6.6, 0.36), lightTrimMat);
      pier.position.set(bx, 3.3, bz);
      group.add(pier);
    });
  });
  const portalRecess = new THREE.Mesh(new THREE.BoxGeometry(1.18, 1.25, 0.22), recessMat);
  portalRecess.position.set(0, 0.625, 1.06);
  const portalArch = new THREE.Mesh(new THREE.CylinderGeometry(0.59, 0.59, 0.24, 14, 1, false, 0, Math.PI), recessMat);
  portalArch.rotation.z = Math.PI / 2;
  portalArch.rotation.y = Math.PI / 2;
  portalArch.position.set(0, 1.22, 1.06);
  const portalGlow = new THREE.Mesh(new THREE.BoxGeometry(0.96, 1.1, 0.06), stageWarmMat);
  portalGlow.position.set(0, 0.58, 1.02);
  group.add(portalRecess, portalArch, portalGlow);
  [1.68, 2.42].forEach((by) => {
    const niche = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.62, 0.24), recessMat);
    niche.position.set(0, by + 0.28, 1.08);
    const sill = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.14, 0.36), lightTrimMat);
    sill.position.set(0, by - 0.02, 1.18);
    group.add(niche, sill);
    for (let f = -3; f <= 3; f++) {
      const leaf = new THREE.Mesh(new THREE.DodecahedronGeometry(0.085, 0), foliageMat);
      leaf.position.set(f * 0.14, by + 0.07, 1.32);
      group.add(leaf);
      if (Math.abs(f) % 2 === 1) {
        const bloom = new THREE.Mesh(
          new THREE.SphereGeometry(0.048, 6, 6),
          f % 3 === 0 ? flowerRedMat : flowerGoldMat
        );
        bloom.position.set(f * 0.14, by + 0.13, 1.37);
        group.add(bloom);
      }
    }
  });
  addGothicGable(group, 0, 2.95, 1.22, 1.24, 0.85, 0.22, lightTrimMat);
  addPinnacle(group, -0.68, 2.8, 1.22, 0.08, 0.78);
  addPinnacle(group, 0.68, 2.8, 1.22, 0.08, 0.78);
  const bay = new THREE.Group();
  bay.position.set(0, 3.65, 1.18);
  const bayCorbel = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.34, 0.52, 8), verdigrisDarkMat);
  bayCorbel.position.set(0, 0.24, 0.22);
  bay.add(bayCorbel);
  const bayBack = new THREE.Mesh(new THREE.BoxGeometry(1.44, 1.92, 0.14), stageWarmMat);
  bayBack.position.set(0, 1.48, 0.02);
  const bayFloor1 = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.14, 0.64), verdigrisMat);
  bayFloor1.position.set(0, 0.54, 0.24);
  const bayRoofSlab = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.18, 0.68), verdigrisMat);
  bayRoofSlab.position.set(0, 2.44, 0.25);
  bay.add(bayBack, bayFloor1, bayRoofSlab);
  [-0.75, 0.75].forEach((mx) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 1.94, 10), verdigrisMat);
    col.position.set(mx, 1.49, 0.52);
    bay.add(col);
  });
  addGothicGable(bay, 0, 2.52, 0.42, 1.52, 0.62, 0.32, verdigrisMat);
  [-0.56, 0, 0.56].forEach((fx, idx) => {
    const fig = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.048, idx === 1 ? 0.26 : 0.2, 6),
      idx === 1 ? goldMat : verdigrisDarkMat
    );
    fig.position.set(fx, idx === 1 ? 3.24 : 2.68, 0.46);
    bay.add(fig);
  });
  const doorOuterMat = new THREE.MeshStandardMaterial({
    color: 0x355d4f, // Harmonizes seamlessly with the oxidized verdigris-copper bay!
    roughness: 0.44,
    metalness: 0.34
  });
  const doorInsetMat = new THREE.MeshStandardMaterial({
    color: 0x26463b,
    roughness: 0.52,
    metalness: 0.28
  });
  const doorStoneTrimMat = new THREE.MeshStandardMaterial({
    color: 0xdfd6c3, // Warm carved limestone trim matching the Gothic tower shaft
    roughness: 0.62
  });
  const makeGothicWindowDoor = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.72, 1.48, 0.54);
    const dx = -side * 0.36;
    const panel = new THREE.Mesh(new THREE.BoxGeometry(0.71, 1.76, 0.065), doorOuterMat);
    panel.position.x = dx;
    [0.42, -0.42].forEach((py) => {
      const stoneFrame = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.68, 0.078), doorStoneTrimMat);
      stoneFrame.position.set(dx, py, 0);
      const inset = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.58, 0.084), doorInsetMat);
      inset.position.set(dx, py, 0);
      pivot.add(stoneFrame, inset);
    });
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.011, 8, 14), goldMat);
    handle.position.set(dx - side * 0.26, -0.02, 0.062);
    pivot.add(panel, handle);
    return pivot;
  };
  const doorLeftPivot = makeGothicWindowDoor(-1);
  const doorRightPivot = makeGothicWindowDoor(1);
  bay.add(doorLeftPivot, doorRightPivot);
  const chimeStage = new THREE.Group();
  chimeStage.position.set(0, 0.68, 0.06);
  chimeStage.visible = false;
  const platformDeck = new THREE.Mesh(
    new THREE.BoxGeometry(1.36, 0.12, 0.96),
    new THREE.MeshStandardMaterial({ color: 0x6b4b32, roughness: 0.74 })
  );
  platformDeck.position.set(0, -0.02, 0.05);
  const platformTrim = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.055, 1.0), doorOuterMat);
  platformTrim.position.set(0, -0.06, 0.05);
  const platformStoneLip = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.028, 1.02), doorStoneTrimMat);
  platformStoneLip.position.set(0, 0.035, 0.05);
  chimeStage.add(platformDeck, platformTrim, platformStoneLip);
  [-0.64, -0.22, 0.22, 0.64].forEach((rx) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.26, 8), goldMat);
    post.position.set(rx, 0.16, 0.5);
    chimeStage.add(post);
  });
  const frontRail = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.03, 0.03), goldMat);
  frontRail.position.set(0, 0.28, 0.5);
  chimeStage.add(frontRail);
  const boyPuppet = createBoyPuppet();
  boyPuppet.scale.setScalar(1.16);
  boyPuppet.position.set(-0.38, 0.04, 0.04);
  boyPuppet.rotation.y = 0.42;
  const girlPuppet = createGirlPuppet();
  girlPuppet.scale.setScalar(1.16);
  girlPuppet.position.set(0.38, 0.04, 0.04);
  girlPuppet.rotation.y = -0.42;
  const craftTableMat = new THREE.MeshStandardMaterial({ color: 0x7c4e2b, roughness: 0.78 });
  const trayMat = new THREE.MeshStandardMaterial({ color: 0xd9dee6, metalness: 0.55, roughness: 0.32 });
  const craftTable = new THREE.Group();
  const tableTop = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.04, 0.34), craftTableMat);
  tableTop.position.y = 0.33;
  craftTable.add(tableTop);
  [-0.2, 0.2].forEach((lx) => {
    [-0.12, 0.12].forEach((lz) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.32, 0.032), craftTableMat);
      leg.position.set(lx, 0.16, lz);
      craftTable.add(leg);
    });
  });
  const gbMat = new THREE.MeshStandardMaterial({ color: 0x8b4d24, roughness: 0.8 });
  const icingWhiteMat = new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.48 });
  const candyRedMat = new THREE.MeshStandardMaterial({ color: 0xcf1e2e, roughness: 0.35 });
  const miniWinMat = new THREE.MeshStandardMaterial({
    color: 0xffdf82,
    emissive: 0xffb338,
    emissiveIntensity: 1.5
  });
  const miniTray = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.014, 0.26), trayMat);
  miniTray.position.y = 0.357;
  craftTable.add(miniTray);
  const miniHouse = new THREE.Group();
  miniHouse.position.set(0, 0.365, 0);
  const mhWalls = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.15, 0.16), gbMat);
  mhWalls.position.y = 0.075;
  const roofShape = new THREE.Shape();
  roofShape.moveTo(-0.13, 0);
  roofShape.lineTo(0, 0.115);
  roofShape.lineTo(0.13, 0);
  roofShape.closePath();
  const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 0.19, bevelEnabled: false });
  roofGeo.translate(0, 0, -0.095);
  const mhRoof = new THREE.Mesh(roofGeo, gbMat);
  mhRoof.position.y = 0.145;
  const mhSnowL = new THREE.Mesh(new THREE.BoxGeometry(0.165, 0.018, 0.195), icingWhiteMat);
  mhSnowL.position.set(-0.068, 0.21, 0);
  mhSnowL.rotation.z = 0.72;
  const mhSnowR = new THREE.Mesh(new THREE.BoxGeometry(0.165, 0.018, 0.195), icingWhiteMat);
  mhSnowR.position.set(0.068, 0.21, 0);
  mhSnowR.rotation.z = -0.72;
  const mhRidge = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.2, 8), icingWhiteMat);
  mhRidge.rotation.x = Math.PI / 2;
  mhRidge.position.y = 0.265;
  const mhDoor = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.085, 0.012), icingWhiteMat);
  mhDoor.position.set(0, 0.044, 0.082);
  const mhWin = new THREE.Mesh(new THREE.CircleGeometry(0.025, 10), miniWinMat);
  mhWin.position.set(0, 0.19, 0.097);
  [-0.07, 0, 0.07].forEach((gx) => {
    const gum = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 6), candyRedMat);
    gum.position.set(gx, 0.155, 0.095);
    miniHouse.add(gum);
  });
  const pipingCone = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.08, 8), icingWhiteMat);
  pipingCone.rotation.z = -0.55;
  pipingCone.position.set(0.11, 0.27, 0.04);
  miniHouse.add(mhWalls, mhRoof, mhSnowL, mhSnowR, mhRidge, mhDoor, mhWin, pipingCone);
  craftTable.add(miniHouse);
  chimeStage.add(boyPuppet, girlPuppet, craftTable);
  bay.add(chimeStage);
  group.add(bay);
  [-1.24, 1.24].forEach((tx) => {
    const turret = new THREE.Group();
    turret.position.set(tx, 3.25, 0.92);
    const corbel = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.14, 0.72, 6), lightTrimMat);
    corbel.position.y = 0.36;
    const darkCore = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 1.65, 6), recessMat);
    darkCore.position.y = 1.55;
    turret.add(corbel, darkCore);
    for (let c = 0; c < 5; c++) {
      const a = (c / 5) * Math.PI * 2;
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 1.65, 6), lightTrimMat);
      col.position.set(Math.cos(a) * 0.31, 1.55, Math.sin(a) * 0.31);
      turret.add(col);
    }
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.32, 6), lightTrimMat);
    cap.position.y = 2.52;
    const crown = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.65, 0.68), lightTrimMat);
    crown.position.y = 3.0;
    turret.add(cap, crown);
    addPinnacle(turret, -0.24, 3.32, 0.24, 0.06, 0.55);
    addPinnacle(turret, 0.24, 3.32, 0.24, 0.06, 0.55);
    group.add(turret);
  });
  for (let i = -4; i <= 4; i++) {
    const corb = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.32, 0.18), darkStoneMat);
    corb.position.set(i * 0.24, 6.42, 1.18);
    group.add(corb);
  }
  const galleryDeck = new THREE.Mesh(new THREE.BoxGeometry(2.68, 0.2, 2.54), lightTrimMat);
  galleryDeck.position.y = 6.66;
  const gallerySnow = new THREE.Mesh(new THREE.BoxGeometry(2.72, 0.08, 2.58), snowMat);
  gallerySnow.position.y = 6.78;
  group.add(galleryDeck, gallerySnow);
  const railTop = new THREE.Mesh(new THREE.BoxGeometry(2.66, 0.1, 2.52), lightTrimMat);
  railTop.position.y = 7.28;
  group.add(railTop);
  for (let i = -5; i <= 5; i++) {
    const postF = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.48, 0.06), lightTrimMat);
    postF.position.set(i * 0.24, 7.02, 1.23);
    group.add(postF);
  }
  const upperShaft = new THREE.Mesh(new THREE.BoxGeometry(2.04, 3.15, 1.98), stoneMat);
  upperShaft.position.y = 8.85;
  upperShaft.castShadow = true;
  group.add(upperShaft);
  [-0.4, 0.4].forEach((wx) => {
    const win = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 1.05), windowGlowMat);
    win.position.set(wx, 8.18, 1.01);
    group.add(win);
    addGothicGable(group, wx, 8.7, 1.02, 0.62, 0.34, 0.08, lightTrimMat);
  });
  [-0.84, 0, 0.84].forEach((sx) => {
    const statue = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.085, 0.48, 8), lightTrimMat);
    statue.position.set(sx, 8.14, 1.06);
    const sHead = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), lightTrimMat);
    sHead.position.set(sx, 8.43, 1.06);
    group.add(statue, sHead);
    addPinnacle(group, sx, 8.52, 1.06, 0.075, 0.68);
  });
  const clockMat = new THREE.MeshStandardMaterial({
    map: clockTex,
    emissive: 0xffe4a8,
    emissiveMap: clockTex,
    emissiveIntensity: 0.35,
    roughness: 0.32
  });
  const clockGeo = new THREE.CircleGeometry(0.56, 28);
  const frontClock = new THREE.Mesh(clockGeo, clockMat);
  frontClock.position.set(0, 9.65, 1.02);
  const frontClockRim = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.04, 8, 28), goldMat);
  frontClockRim.position.set(0, 9.65, 1.02);
  group.add(frontClock, frontClockRim);
  const hourHand = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.32, 0.025), goldMat);
  hourHand.position.set(0, 9.65, 1.05);
  hourHand.rotation.z = 0.65;
  const minHand = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.44, 0.025), goldMat);
  minHand.position.set(0, 9.65, 1.06);
  minHand.rotation.z = -0.85;
  group.add(hourHand, minHand);
  [-1, 1].forEach((side) => {
    const sClock = new THREE.Mesh(clockGeo, clockMat);
    sClock.position.set(side * 1.04, 9.65, 0);
    sClock.rotation.y = side * (Math.PI / 2);
    group.add(sClock);
  });
  const upperCornice = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.16, 2.2), lightTrimMat);
  upperCornice.position.y = 10.42;
  group.add(upperCornice);
  [-0.58, 0, 0.58].forEach((gx) => {
    addGothicGable(group, gx, 10.5, 1.08, 0.52, 0.46, 0.1, lightTrimMat);
  });
  [-1.02, 1.02].forEach((px) => {
    [-0.98, 0.98].forEach((pz) => {
      addPinnacle(group, px, 10.45, pz, 0.16, 1.65);
    });
  });
  const lanternBody = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.88, 1.55, 8), stoneMat);
  lanternBody.position.y = 11.22;
  const lanternGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.74, 0.78, 1.12, 8), windowGlowMat);
  lanternGlow.position.y = 11.24;
  group.add(lanternBody, lanternGlow);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.11, 1.62, 0.14), lightTrimMat);
    rib.position.set(Math.cos(a) * 0.84, 11.25, Math.sin(a) * 0.84);
    rib.rotation.y = -a;
    group.add(rib);
    addPinnacle(group, Math.cos(a) * 0.84, 12.02, Math.sin(a) * 0.84, 0.07, 0.62);
  }
  const upperLantern = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.64, 0.82, 8), lightTrimMat);
  upperLantern.position.y = 12.38;
  group.add(upperLantern);
  const mainSpire = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.95, 8), lightTrimMat);
  mainSpire.position.y = 13.72;
  group.add(mainSpire);
  for (let ring = 0; ring < 5; ring++) {
    const ry = 12.95 + ring * 0.34;
    const rr = 0.56 - ring * 0.1;
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const crocket = new THREE.Mesh(new THREE.OctahedronGeometry(0.042, 0), lightTrimMat);
      crocket.position.set(Math.cos(a) * rr, ry, Math.sin(a) * rr);
      group.add(crocket);
    }
  }
  const finialPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.16, 8), goldMat);
  finialPedestal.position.y = 14.74;
  const finialBody = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.085, 0.24, 8), goldMat);
  finialBody.position.y = 14.92;
  const finialHead = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), goldMat);
  finialHead.position.y = 15.08;
  group.add(finialPedestal, finialBody, finialHead);
  if (haloTexture) {
    const summitHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: haloTexture,
        color: 0xffe296,
        transparent: true,
        opacity: 0.55,
        depthWrite: false
      })
    );
    summitHalo.scale.set(1.5, 1.5, 1);
    summitHalo.position.set(0, 15.0, 0);
    group.add(summitHalo);
  }
  mergeStaticMeshes(group, [doorLeftPivot, doorRightPivot, chimeStage, hourHand, minHand]);
  tagInteractive(group, {
    type: 'gothicChurchChime',
    label: '⛪ 慕尼黑新哥特钟楼教堂（点击报点：铜门缓缓打开，小男孩和小女孩出来一起搭建姜饼屋！）'
  });
  const SHOW_TOTAL = 13.5;
  const chimeState = {
    active: false,
    timer: 0
  };
  function triggerChimeShow() {
    if (chimeState.active) return false; // Strictly non-interruptible while playing!
    chimeState.active = true;
    chimeState.timer = 0;
    chimeStage.visible = true;
    return true;
  }
  function update(dt, elapsed) {
    minHand.rotation.z = -elapsed * 0.32;
    hourHand.rotation.z = -elapsed * 0.045;
    if (!chimeState.active) return;
    chimeState.timer += dt;
    const t = chimeState.timer;
    let doorAlpha = 0;
    if (t < 1.3) doorAlpha = t / 1.3;
    else if (t < SHOW_TOTAL - 1.3) doorAlpha = 1;
    else doorAlpha = Math.max(0, (SHOW_TOTAL - t) / 1.3);
    const doorEase = doorAlpha * doorAlpha * (3 - 2 * doorAlpha);
    doorLeftPivot.rotation.y = -doorEase * 2.05;
    doorRightPivot.rotation.y = doorEase * 2.05;
    let stageAlpha = 0;
    if (t >= 1.0 && t < 2.4) stageAlpha = (t - 1.0) / 1.4;
    else if (t >= 2.4 && t < SHOW_TOTAL - 2.4) stageAlpha = 1;
    else if (t >= SHOW_TOTAL - 2.4 && t < SHOW_TOTAL - 1.0) stageAlpha = (SHOW_TOTAL - 1.0 - t) / 1.4;
    const stageEase = stageAlpha * stageAlpha * (3 - 2 * stageAlpha);
    chimeStage.position.z = 0.06 + stageEase * 0.92;
    const work = Math.sin(t * 5.2);
    if (boyPuppet.userData.armR) boyPuppet.userData.armR.rotation.x = -0.35 + work * 0.34;
    if (boyPuppet.userData.armL) boyPuppet.userData.armL.rotation.x = -0.22 - work * 0.2;
    boyPuppet.rotation.z = Math.sin(t * 2.5) * 0.05;
    if (girlPuppet.userData.armL) girlPuppet.userData.armL.rotation.x = -0.35 - work * 0.34;
    if (girlPuppet.userData.armR) girlPuppet.userData.armR.rotation.x = -0.22 + work * 0.2;
    girlPuppet.rotation.z = -Math.sin(t * 2.5) * 0.05;
    const buildProgress = THREE.MathUtils.clamp((t - 2.4) / 4.5, 0, 1);
    const houseScale = 0.72 + buildProgress * 0.28 + Math.abs(Math.sin(t * 4.5)) * 0.04;
    miniHouse.scale.setScalar(houseScale);
    pipingCone.position.x = 0.06 + Math.sin(t * 6.5) * 0.07;
    pipingCone.position.y = 0.265 + Math.cos(t * 6.5) * 0.02;
    if (t >= SHOW_TOTAL) {
      chimeState.active = false;
      chimeState.timer = 0;
      chimeStage.visible = false;
      doorLeftPivot.rotation.y = 0;
      doorRightPivot.rotation.y = 0;
    }
  }
  return {
    mesh: group,
    animatedObjects: [doorLeftPivot, doorRightPivot, chimeStage, hourHand, minHand],
    triggerChimeShow,
    update
  };
}
  return { createGothicChurchTower };
})();
const __mod_19 = (() => {
const { tagInteractive } = __mod_3;
const {
  addFoundationPlinth,
  addRecessedDoor,
  addRecessedWindow,
  addSnowCap,
  createAOBrickTexture,
  createAOPlasterTexture,
  createBrickBumpTexture,
  createHoundstoothWreath,
  createInteriorGlassTexture,
  createRealFlowerCluster,
  createRealLeafSpray,
  createRoundedBoxGeo,
  createShingleRoofTexture,
  createStripedAwningTexture,
  getSnowDustingMat
} = __mod_5;
function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}
function makeTextPlaqueTexture(lines, {
  w = 512,
  h = 160,
  bg = '#f6ecd7',
  border = '#b88f4a',
  color = '#4a2b14',
  font = 'bold 46px Georgia, serif',
  subFont = 'bold 28px Georgia, serif',
  glow = false
} = {}) {
  const c = makeCanvas(w, h);
  const ctx = c.getContext('2d');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  if (border) {
    ctx.strokeStyle = border;
    ctx.lineWidth = 8;
    ctx.strokeRect(8, 8, w - 16, h - 16);
  }
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  if (glow) {
    ctx.shadowColor = '#ffe28a';
    ctx.shadowBlur = 14;
  }
  if (lines.length === 1) {
    ctx.font = font;
    ctx.fillText(lines[0], w / 2, h / 2 + 2);
  } else {
    ctx.font = font;
    ctx.fillText(lines[0], w / 2, h * 0.36);
    ctx.font = subFont;
    ctx.fillText(lines[1], w / 2, h * 0.72);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function makeWarmGlassMat(variant = 'warm') {
  const tex = createInteriorGlassTexture(variant);
  return new THREE.MeshStandardMaterial({
    map: tex,
    emissive: variant === 'menagerie' ? 0x8cd8e0 : 0xffc668,
    emissiveMap: tex,
    emissiveIntensity: 0.9,
    roughness: 0.18
  });
}
function createSemperoperDresden(haloTexture) {
  const m = new THREE.Group();
  const w = 5.4;
  const sandstone = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#dac29a', '#5a4224', 0.28), roughness: 0.78 });
  const rusticated = new THREE.MeshStandardMaterial({ map: createAOBrickTexture('#bfa276', '#7d623d', 8, 8), roughness: 0.84 });
  const trimStone = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#f0e2c6', '#8a7248', 0.18), roughness: 0.66 });
  const bronzeMat = new THREE.MeshStandardMaterial({ color: 0x3b4d44, roughness: 0.34, metalness: 0.76 });
  const roofSlate = new THREE.MeshStandardMaterial({ map: createShingleRoofTexture('#4e5c68', '#263038'), roughness: 0.66 });
  const winMat = makeWarmGlassMat('warm');
  addFoundationPlinth(m, 5.2, 2.7, 0.24, rusticated);
  const rotundaBase = new THREE.Mesh(
    new THREE.CylinderGeometry(2.05, 2.12, 1.55, 28, 1, false, -Math.PI * 0.55, Math.PI * 1.1),
    rusticated
  );
  rotundaBase.position.set(0, 0.98, -0.35);
  rotundaBase.castShadow = true;
  const rotundaUpper = new THREE.Mesh(
    new THREE.CylinderGeometry(1.98, 2.02, 1.75, 28, 1, false, -Math.PI * 0.55, Math.PI * 1.1),
    sandstone
  );
  rotundaUpper.position.set(0, 2.62, -0.35);
  rotundaUpper.castShadow = true;
  const backCore = new THREE.Mesh(createRoundedBoxGeo(4.1, 3.35, 1.85, 0.06, 2), sandstone);
  backCore.position.set(0, 1.86, -0.85);
  backCore.castShadow = true;
  const atticDrum = new THREE.Mesh(new THREE.CylinderGeometry(1.58, 1.62, 0.88, 24), sandstone);
  atticDrum.position.set(0, 3.92, -0.55);
  const atticRoof = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.68, 0.34, 24), roofSlate);
  atticRoof.position.set(0, 4.5, -0.55);
  [1.76, 3.5, 4.36].forEach((cy, idx) => {
    const r = idx === 2 ? 1.7 : 2.14;
    const cornice = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.98, 0.16, 28), trimStone);
    cornice.position.set(0, cy, idx === 2 ? -0.55 : -0.35);
    m.add(cornice);
  });
  m.add(rotundaBase, rotundaUpper, backCore, atticDrum, atticRoof);
  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    const ang = i * 0.24;
    const rWin = 2.04;
    const wx = Math.sin(ang) * rWin;
    const wz = -0.35 + Math.cos(ang) * rWin;
    [1.0, 2.6].forEach((wy) => {
      const wG = addRecessedWindow(m, { x: wx, y: wy, z: wz, w: 0.42, h: 0.78, arched: true, variant: 'warm', frameMat: trimStone });
      wG.rotation.y = ang;
    });
    const colAng = ang + (i > 0 ? 0.12 : -0.12);
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.068, 1.56, 10), trimStone);
    col.position.set(Math.sin(colAng) * 2.12, 2.62, -0.35 + Math.cos(colAng) * 2.12);
    m.add(col);
  }
  const exedra = new THREE.Mesh(createRoundedBoxGeo(1.24, 4.4, 0.88, 0.05, 2), trimStone);
  exedra.position.set(0, 2.38, 1.48);
  exedra.castShadow = true;
  addRecessedDoor(m, { x: 0, y: 0.22, z: 1.9, w: 0.68, h: 1.24, doorMat: bronzeMat, frameMat: trimStone, glassTop: true });
  const roseRing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.06, 10, 20), rusticated);
  roseRing.position.set(0, 3.86, 1.94);
  const roseGlass = new THREE.Mesh(new THREE.CircleGeometry(0.3, 18), winMat);
  roseGlass.position.set(0, 3.86, 1.92);
  m.add(exedra, roseRing, roseGlass);
  const pedestal = new THREE.Mesh(createRoundedBoxGeo(0.86, 0.34, 0.54, 0.03, 2), trimStone);
  pedestal.position.set(0, 4.72, 1.55);
  const chariot = new THREE.Mesh(createRoundedBoxGeo(0.36, 0.28, 0.28, 0.03, 2), bronzeMat);
  chariot.position.set(0, 5.04, 1.44);
  const rider = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.22, 8, 10), bronzeMat);
  rider.position.set(0, 5.32, 1.44);
  m.add(pedestal, chariot, rider);
  [-0.24, -0.08, 0.08, 0.24].forEach((hx) => {
    const horse = new THREE.Mesh(new THREE.CapsuleGeometry(0.056, 0.2, 8, 10), bronzeMat);
    horse.rotation.x = Math.PI / 2 - 0.28;
    horse.position.set(hx, 5.06, 1.66);
    m.add(horse);
  });
  [-1, 1].forEach((side) => {
    const wing = new THREE.Mesh(createRoundedBoxGeo(1.16, 2.88, 1.98, 0.05, 2), sandstone);
    wing.position.set(side * 2.15, 1.64, -0.35);
    wing.castShadow = true;
    const wingTrim = new THREE.Mesh(createRoundedBoxGeo(1.26, 0.15, 2.08, 0.03, 2), trimStone);
    wingTrim.position.set(side * 2.15, 3.12, -0.35);
    m.add(wing, wingTrim);
    addRecessedWindow(m, { x: side * 2.15, y: 2.1, z: 0.64, w: 0.56, h: 0.96, arched: true, variant: 'warm', frameMat: trimStone });
    addRecessedDoor(m, { x: side * 2.15, y: 0.22, z: 0.64, w: 0.56, h: 1.08, doorMat: bronzeMat, frameMat: trimStone, glassTop: true });
  });
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffdd88, transparent: true, opacity: 0.45, depthWrite: false })
    );
    glow.scale.set(2.5, 2.5, 1);
    glow.position.set(0, 3.86, 2.08);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '🏛️ 德累斯顿森帕歌剧院（Semperoper Dresden）：弧形文艺复兴石柱廊、真内凹拱窗与青铜四马战车！'
  });
  return { w, mesh: m };
}
function createGrandBudapestHotel(haloTexture) {
  const m = new THREE.Group();
  const w = 5.2;
  const rosePink = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#efa6b8', '#994258', 0.22), roughness: 0.72 });
  const deepRose = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#e2869e', '#8c354c', 0.26), roughness: 0.74 });
  const creamWhite = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#fff7ef', '#b89e8c', 0.16), roughness: 0.62 });
  const slateDome = new THREE.MeshStandardMaterial({ map: createShingleRoofTexture('#313845', '#181d24'), roughness: 0.48, metalness: 0.32 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf4cd64, roughness: 0.24, metalness: 0.85 });
  addFoundationPlinth(m, 4.95, 2.6, 0.26, creamWhite);
  const baseLower = new THREE.Mesh(createRoundedBoxGeo(4.84, 1.56, 2.42, 0.05, 2), deepRose);
  baseLower.position.y = 0.24 + 0.78;
  baseLower.castShadow = true;
  const upperBody = new THREE.Mesh(createRoundedBoxGeo(4.78, 2.56, 2.38, 0.05, 2), rosePink);
  upperBody.position.y = 0.24 + 1.55 + 1.28;
  upperBody.castShadow = true;
  const mansardRoof = new THREE.Mesh(createRoundedBoxGeo(4.66, 0.58, 2.16, 0.06, 2), slateDome);
  mansardRoof.position.y = 0.24 + 4.38;
  m.add(baseLower, upperBody, mansardRoof);
  [1.8, 3.08, 4.36].forEach((cy) => {
    const belt = new THREE.Mesh(createRoundedBoxGeo(4.96, 0.12, 2.52, 0.025, 2), creamWhite);
    belt.position.y = cy;
    m.add(belt);
  });
  const bayXs = [-1.95, -1.26, 1.26, 1.95];
  [1.04, 2.42, 3.7].forEach((wy) => {
    bayXs.forEach((wx) => {
      addRecessedWindow(m, { x: wx, y: wy, z: 1.2, w: 0.46, h: 0.72, arched: wy > 2, variant: 'warm', frameMat: creamWhite });
    });
  });
  const centerPav = new THREE.Mesh(createRoundedBoxGeo(1.56, 4.22, 2.6, 0.05, 2), rosePink);
  centerPav.position.y = 0.24 + 2.11;
  addRecessedDoor(m, { x: 0, y: 0.24, z: 1.3, w: 0.78, h: 1.18, doorMat: goldMat, frameMat: creamWhite, glassTop: true });
  const doorCanopy = new THREE.Mesh(createRoundedBoxGeo(1.04, 0.08, 0.38, 0.02, 2), goldMat);
  doorCanopy.position.set(0, 1.52, 1.46);
  const signTex = makeTextPlaqueTexture(['1875', 'GRAND BUDAPEST'], {
    w: 512,
    h: 160,
    bg: '#f7d5df',
    border: '#fff5ec',
    color: '#7a223b',
    font: 'bold 34px Georgia, serif',
    subFont: 'bold 46px Georgia, serif'
  });
  const signFrame = new THREE.Mesh(createRoundedBoxGeo(1.48, 0.52, 0.1, 0.025, 2), creamWhite);
  signFrame.position.set(0, 2.72, 1.31);
  const signBoard = new THREE.Mesh(
    new THREE.PlaneGeometry(1.38, 0.44),
    new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.5 })
  );
  signBoard.position.set(0, 2.72, 1.365);
  [
    [1.38, 0.32, 4.58],
    [1.0, 0.3, 4.88],
    [0.6, 0.28, 5.16]
  ].forEach(([pw, ph, py]) => {
    const step = new THREE.Mesh(createRoundedBoxGeo(pw, ph, 0.38, 0.03, 2), rosePink);
    step.position.set(0, py, 1.05);
    const cap = new THREE.Mesh(createRoundedBoxGeo(pw + 0.08, 0.06, 0.42, 0.02, 1), creamWhite);
    cap.position.set(0, py + ph / 2 + 0.03, 1.05);
    m.add(step, cap);
  });
  m.add(centerPav, doorCanopy, signFrame, signBoard);
  [-2.05, 2.05].forEach((tx) => {
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.47, 0.5, 0.56, 18), creamWhite);
    drum.position.set(tx, 4.64, 0.2);
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.48, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.58),
      slateDome
    );
    dome.position.set(tx, 4.9, 0.2);
    const lantern = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.14, 0.34, 12), creamWhite);
    lantern.position.set(tx, 5.46, 0.2);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.48, 10), slateDome);
    spire.position.set(tx, 5.86, 0.2);
    m.add(drum, dome, lantern, spire);
  });
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd5b8, transparent: true, opacity: 0.42, depthWrite: false })
    );
    glow.scale.set(2.2, 2.2, 1);
    glow.position.set(0, 1.1, 1.7);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '🏨 布达佩斯大饭店（Grand Budapest Hotel）：倒角樱花粉立面、真内凹拱窗阵列与对称双穹顶尖塔！'
  });
  return { w, mesh: m };
}
function createParisianBoulangerie(haloTexture) {
  const m = new THREE.Group();
  const w = 3.2;
  const creamStone = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#f0e4cc', '#9c8462', 0.24), roughness: 0.78 });
  const whitePilaster = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#fcf8f0', '#b5a68e', 0.14), roughness: 0.65 });
  const navyWood = new THREE.MeshStandardMaterial({ color: 0x1d3458, roughness: 0.58 });
  const slateRoof = new THREE.MeshStandardMaterial({ map: createShingleRoofTexture('#5c6670', '#2d333b'), roughness: 0.7 });
  const breadGold = new THREE.MeshStandardMaterial({ color: 0xdc8d38, roughness: 0.62 });
  const darkIron = new THREE.MeshStandardMaterial({ color: 0x22262e, roughness: 0.38, metalness: 0.78 });
  addFoundationPlinth(m, 3.06, 2.62, 0.2, whitePilaster);
  const body = new THREE.Mesh(createRoundedBoxGeo(3.0, 3.45, 2.55, 0.05, 2), creamStone);
  body.position.y = 0.18 + 1.725;
  body.castShadow = true;
  const cornice = new THREE.Mesh(createRoundedBoxGeo(3.16, 0.16, 2.68, 0.03, 2), whitePilaster);
  cornice.position.y = 3.66;
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.98, 0.88, 4), slateRoof);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 4.1;
  m.add(body, cornice, roof);
  [-1.44, 1.44].forEach((px) => {
    const pil = new THREE.Mesh(createRoundedBoxGeo(0.2, 3.48, 0.18, 0.03, 2), whitePilaster);
    pil.position.set(px, 1.92, 1.24);
    m.add(pil);
  });
  const pedTex = makeTextPlaqueTexture(['Parisian Boulangerie'], {
    w: 512,
    h: 128,
    bg: '#efe2c6',
    border: '#a87d44',
    color: '#5a3214',
    font: 'italic bold 42px Georgia, serif'
  });
  const pedBox = new THREE.Mesh(createRoundedBoxGeo(2.1, 0.52, 0.16, 0.03, 2), whitePilaster);
  pedBox.position.set(0, 3.96, 1.24);
  const pedFace = new THREE.Mesh(new THREE.PlaneGeometry(1.98, 0.44), new THREE.MeshStandardMaterial({ map: pedTex, roughness: 0.5 }));
  pedFace.position.set(0, 3.96, 1.325);
  const roofLoaf = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 12), breadGold);
  roofLoaf.scale.set(1.22, 0.9, 0.95);
  roofLoaf.position.set(1.12, 4.02, 1.05);
  m.add(pedBox, pedFace, roofLoaf);
  [-0.86, 0, 0.86].forEach((wx) => {
    addRecessedWindow(m, { x: wx, y: 2.86, z: 1.26, w: 0.6, h: 0.92, arched: true, variant: 'warm', frameMat: whitePilaster, flowerBox: true });
  });
  const awnMat = new THREE.MeshStandardMaterial({
    map: createStripedAwningTexture('#1b3358', '#264674', 'Parisian Boulangerie', '#f7da8a'),
    roughness: 0.64
  });
  const awning = new THREE.Mesh(createRoundedBoxGeo(2.96, 0.12, 0.72, 0.025, 2), awnMat);
  awning.rotation.x = 0.36;
  awning.position.set(0, 1.9, 1.56);
  m.add(awning);
  addRecessedWindow(m, { x: -0.9, y: 1.06, z: 1.26, w: 0.92, h: 1.02, variant: 'bakery', frameMat: navyWood, sillMat: whitePilaster });
  addRecessedWindow(m, { x: 0.9, y: 1.06, z: 1.26, w: 0.92, h: 1.02, variant: 'bakery', frameMat: navyWood, sillMat: whitePilaster });
  addRecessedDoor(m, { x: 0, y: 0.18, z: 1.26, w: 0.66, h: 1.44, doorMat: navyWood, frameMat: whitePilaster, glassTop: true });
  const bike = new THREE.Group();
  bike.position.set(0.76, 0.38, 1.56);
  [-0.24, 0.24].forEach((bx) => {
    const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.022, 8, 16), whitePilaster);
    wheel.position.set(bx, 0, 0);
    bike.add(wheel);
  });
  const frameBar = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.48, 8), whitePilaster);
  frameBar.rotation.z = Math.PI / 2;
  frameBar.position.y = 0.14;
  bike.add(frameBar);
  m.add(bike);
  const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.04, 0.04), darkIron);
  bracket.position.set(-1.66, 2.95, 1.2);
  const hangSign = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.06, 16), navyWood);
  hangSign.rotation.x = Math.PI / 2;
  hangSign.position.set(-1.76, 2.72, 1.2);
  m.add(bracket, hangSign);
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd278, transparent: true, opacity: 0.48, depthWrite: false })
    );
    glow.scale.set(2.2, 2.2, 1);
    glow.position.set(0, 1.35, 1.74);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '🥐 巴黎烘焙坊（Parisian Boulangerie）：精雕法式石柱、内凹暖光面包橱窗与复古白色小自行车！'
  });
  return { w, mesh: m };
}
function createChristmasCinema(haloTexture) {
  const m = new THREE.Group();
  const w = 3.25;
  const taupeWall = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#c4a082', '#6e4e34', 0.25), roughness: 0.78 });
  const burgundy = new THREE.MeshStandardMaterial({ color: 0x7d1e2b, roughness: 0.62 });
  const crimsonRed = new THREE.MeshStandardMaterial({ color: 0xb8242e, roughness: 0.58 });
  const creamTrim = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#f7eee0', '#a69276', 0.15), roughness: 0.62 });
  const pineGreen = new THREE.MeshStandardMaterial({ color: 0x1f5c36, roughness: 0.85 });
  const bulbGold = new THREE.MeshStandardMaterial({ color: 0xfff2b2, emissive: 0xffd25a, emissiveIntensity: 2.1, roughness: 0.18 });
  addFoundationPlinth(m, 3.12, 2.62, 0.2, burgundy);
  const body = new THREE.Mesh(createRoundedBoxGeo(3.06, 3.65, 2.55, 0.05, 2), taupeWall);
  body.position.y = 0.18 + 1.825;
  body.castShadow = true;
  const roofCornice = new THREE.Mesh(createRoundedBoxGeo(3.26, 0.3, 2.74, 0.04, 2), burgundy);
  roofCornice.position.y = 3.92;
  m.add(body, roofCornice);
  const cinemaTex = makeTextPlaqueTexture(['C I N E M A'], {
    w: 512,
    h: 144,
    bg: '#3b151a',
    border: '#ffd974',
    color: '#fff4c2',
    font: 'bold 74px Georgia, serif',
    glow: true
  });
  const cinemaFrame = new THREE.Mesh(createRoundedBoxGeo(2.82, 0.84, 0.22, 0.04, 2), burgundy);
  cinemaFrame.position.set(0, 4.48, 1.18);
  const cinemaFace = new THREE.Mesh(
    new THREE.PlaneGeometry(2.68, 0.72),
    new THREE.MeshStandardMaterial({ map: cinemaTex, emissive: 0xffc852, emissiveMap: cinemaTex, emissiveIntensity: 0.95, roughness: 0.22 })
  );
  cinemaFace.position.set(0, 4.48, 1.295);
  m.add(cinemaFrame, cinemaFace);
  [-0.78, 0.78].forEach((wx) => {
    addRecessedWindow(m, { x: wx, y: 3.04, z: 1.27, w: 0.78, h: 1.12, arched: true, variant: 'warm', frameMat: creamTrim, awningMat: burgundy });
  });
  const marqTex = makeTextPlaqueTexture(['NOW SHOWING', 'WINTER SPECIAL'], {
    w: 512,
    h: 160,
    bg: '#fff3ce',
    border: '#c92a2e',
    color: '#6b1c12',
    font: 'bold 44px Georgia, serif',
    subFont: 'bold 40px Georgia, serif',
    glow: true
  });
  const marqueeBox = new THREE.Mesh(createRoundedBoxGeo(2.82, 0.74, 0.46, 0.035, 2), crimsonRed);
  marqueeBox.position.set(0, 1.84, 1.44);
  const marqueeFace = new THREE.Mesh(
    new THREE.PlaneGeometry(2.66, 0.62),
    new THREE.MeshStandardMaterial({ map: marqTex, emissive: 0xffd570, emissiveMap: marqTex, emissiveIntensity: 0.85, roughness: 0.25 })
  );
  marqueeFace.position.set(0, 1.84, 1.675);
  m.add(marqueeBox, marqueeFace);
  for (let i = 0; i < 9; i++) {
    const bx = -1.24 + (i / 8) * 2.48;
    [1.52, 2.16].forEach((by) => {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), bulbGold);
      b.position.set(bx, by, 1.7);
      m.add(b);
    });
  }
  const garland = new THREE.Mesh(new THREE.CapsuleGeometry(0.11, 2.4, 8, 12), pineGreen);
  garland.rotation.z = Math.PI / 2;
  garland.position.set(0, 2.26, 1.56);
  m.add(garland);
  addRecessedDoor(m, { x: -0.62, y: 0.18, z: 1.27, w: 0.96, h: 1.32, doorMat: crimsonRed, frameMat: creamTrim, glassTop: true });
  const ticketTex = makeTextPlaqueTexture(['TICKETS', 'BOX OFFICE'], {
    w: 256,
    h: 128,
    bg: '#8a1c24',
    border: '#f0c864',
    color: '#ffe8a8',
    font: 'bold 42px Georgia, serif',
    subFont: 'bold 24px Georgia, serif'
  });
  const ticketBooth = new THREE.Mesh(createRoundedBoxGeo(0.94, 1.26, 0.44, 0.035, 2), crimsonRed);
  ticketBooth.position.set(0.76, 0.81, 1.44);
  const ticketSign = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.36), new THREE.MeshStandardMaterial({ map: ticketTex, roughness: 0.45 }));
  ticketSign.position.set(0.76, 1.22, 1.665);
  addRecessedWindow(m, { x: 0.76, y: 0.68, z: 1.64, w: 0.64, h: 0.56, variant: 'warm', frameMat: creamTrim });
  m.add(ticketBooth, ticketSign);
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd578, transparent: true, opacity: 0.52, depthWrite: false })
    );
    glow.scale.set(2.8, 2.8, 1);
    glow.position.set(0, 4.46, 1.45);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '🎬 复古圣诞电影院（CINEMA · WINTER SPECIAL）：璀璨霓虹灯牌、内凹拱窗与复古红金售票亭！'
  });
  return { w, mesh: m };
}
function createFlowerTruckCafe(haloTexture) {
  const m = new THREE.Group();
  const w = 3.2;
  const pastelBlue = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#a6cbe0', '#5a829c', 0.16), roughness: 0.46 });
  const peachWood = new THREE.MeshStandardMaterial({ color: 0xf4cfb8, roughness: 0.68 });
  const creamWhite = new THREE.MeshStandardMaterial({ color: 0xfdf8ef, roughness: 0.62 });
  const tireBlack = new THREE.MeshStandardMaterial({ color: 0x262930, roughness: 0.85 });
  const woodCrate = new THREE.MeshStandardMaterial({ color: 0xc2935e, roughness: 0.8 });
  const leafGreen = new THREE.MeshStandardMaterial({ color: 0x4b7d4e, roughness: 0.82 });
  const sunflowerGold = new THREE.MeshStandardMaterial({ color: 0xf2b830, roughness: 0.54 });
  const flowerPink = new THREE.MeshStandardMaterial({ color: 0xf2a6b6, roughness: 0.7 });
  const winMat = makeWarmGlassMat('bakery');
  addFoundationPlinth(m, 3.1, 2.2, 0.08, creamWhite);
  const truckBox = new THREE.Mesh(createRoundedBoxGeo(2.12, 1.76, 1.85, 0.12, 3), pastelBlue);
  truckBox.position.set(0.32, 1.24, 0);
  truckBox.castShadow = true;
  const cab = new THREE.Mesh(createRoundedBoxGeo(0.9, 1.26, 1.68, 0.12, 3), pastelBlue);
  cab.position.set(-1.1, 0.98, 0);
  cab.castShadow = true;
  const cabWind = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.5, 1.72, 0.04, 2), winMat);
  cabWind.position.set(-1.04, 1.22, 0);
  m.add(truckBox, cab, cabWind);
  [-0.95, 0.62].forEach((wx) => {
    [-0.9, 0.9].forEach((wz) => {
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.16, 18), tireBlack);
      tire.rotation.x = Math.PI / 2;
      tire.position.set(wx, 0.38, wz);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.18, 14), creamWhite);
      hub.rotation.x = Math.PI / 2;
      hub.position.set(wx, 0.38, wz);
      m.add(tire, hub);
    });
  });
  addRecessedWindow(m, { x: 0.34, y: 1.34, z: 0.92, w: 1.18, h: 0.78, variant: 'bakery', frameMat: peachWood });
  [-0.4, 1.08].forEach((sx) => {
    const shutter = new THREE.Mesh(createRoundedBoxGeo(0.26, 0.82, 0.07, 0.02, 2), peachWood);
    shutter.position.set(sx, 1.34, 0.96);
    m.add(shutter);
  });
  const miniAwn = new THREE.Mesh(
    createRoundedBoxGeo(1.26, 0.08, 0.36, 0.02, 2),
    new THREE.MeshStandardMaterial({ map: createStripedAwningTexture('#8fc0dd', '#ffffff'), roughness: 0.6 })
  );
  miniAwn.rotation.x = 0.34;
  miniAwn.position.set(0.34, 1.8, 1.08);
  m.add(miniAwn);
  [[-0.86, 1.94], [-0.12, 0.86]].forEach(([fx, fy]) => {
    const sf = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 16), sunflowerGold);
    sf.rotation.x = Math.PI / 2;
    sf.position.set(fx, fy, 0.97);
    const center = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), woodCrate);
    center.position.set(fx, fy, 1.0);
    m.add(sf, center);
  });
  const ladder = new THREE.Mesh(createRoundedBoxGeo(0.22, 1.48, 0.06, 0.015, 1), woodCrate);
  ladder.rotation.z = 0.28;
  ladder.position.set(1.52, 0.8, 0.35);
  m.add(ladder);
  [[-1.25, 0.32, 1.05, 0xf2a6b6], [1.18, 0.3, 1.05, 0xf7c2d0], [1.52, 0.32, 0.95, 0xffe07d]].forEach(([px, py, pz, col]) => {
    const crate = new THREE.Mesh(createRoundedBoxGeo(0.36, 0.28, 0.32, 0.025, 1), woodCrate);
    crate.position.set(px, py * 0.55 + 0.06, pz);
    const fl = createRealFlowerCluster({ petalColor: col, leafColor: 0x4b7d4e, blossoms: 5, spread: 0.22, scale: 0.95 });
    fl.position.set(px, py + 0.06, pz);
    m.add(crate, fl);
  });
  addSnowCap(m, { x: 0.12, y: 2.24, z: 0, w: 2.58, h: 0.05, d: 1.82 });
  const deck = new THREE.Mesh(createRoundedBoxGeo(2.68, 0.12, 1.94, 0.03, 2), creamWhite);
  deck.position.set(0.12, 2.16, 0);
  const railF = new THREE.Mesh(createRoundedBoxGeo(2.68, 0.44, 0.08, 0.02, 1), creamWhite);
  railF.position.set(0.12, 2.42, 0.92);
  const railB = new THREE.Mesh(createRoundedBoxGeo(2.68, 0.44, 0.08, 0.02, 1), creamWhite);
  railB.position.set(0.12, 2.42, -0.92);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 1.45, 10), woodCrate);
  pole.position.set(0.55, 2.92, 0);
  const umbCanopy = new THREE.Mesh(
    new THREE.ConeGeometry(0.96, 0.44, 10),
    new THREE.MeshStandardMaterial({ map: createStripedAwningTexture('#8fc0dd', '#ffffff'), roughness: 0.55 })
  );
  umbCanopy.position.set(0.55, 3.68, 0);
  const umbTrim = new THREE.Mesh(new THREE.TorusGeometry(0.93, 0.042, 8, 20), creamWhite);
  umbTrim.rotation.x = Math.PI / 2;
  umbTrim.position.set(0.55, 3.48, 0);
  m.add(deck, railF, railB, pole, umbCanopy, umbTrim);
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe4a0, transparent: true, opacity: 0.4, depthWrite: false })
    );
    glow.scale.set(2.0, 2.0, 1);
    glow.position.set(0.34, 1.36, 1.28);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '🚐 蓝白露台花艺咖啡车：圆润倒角复古车身、向日葵花窗与屋顶蓝白条纹遮阳伞露台！'
  });
  return { w, mesh: m };
}
function createLibrairieDesReves(haloTexture) {
  const m = new THREE.Group();
  const w = 3.05;
  const redBrick = new THREE.MeshStandardMaterial({
    map: createAOBrickTexture('#a44a34', '#63291b', 10, 6),
    bumpMap: createBrickBumpTexture(10, 6),
    bumpScale: 0.032,
    roughness: 0.82
  });
  const cobaltBlue = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#164486', '#0a2248', 0.2), roughness: 0.5 });
  const creamWhite = new THREE.MeshStandardMaterial({ color: 0xfaf5ea, roughness: 0.62 });
  const slateRoof = new THREE.MeshStandardMaterial({ map: createShingleRoofTexture('#2f3640', '#161a20'), roughness: 0.65 });
  const vineGreen = new THREE.MeshStandardMaterial({ color: 0x3a6e3e, roughness: 0.84 });
  const whiteFlower = new THREE.MeshStandardMaterial({ color: 0xfdfcf8, roughness: 0.72 });
  addFoundationPlinth(m, 2.98, 2.58, 0.18, cobaltBlue);
  const lower = new THREE.Mesh(createRoundedBoxGeo(2.94, 1.85, 2.5, 0.04, 2), cobaltBlue);
  lower.position.y = 0.16 + 0.925;
  lower.castShadow = true;
  const upper = new THREE.Mesh(createRoundedBoxGeo(2.94, 1.95, 2.48, 0.04, 2), redBrick);
  upper.position.y = 0.16 + 1.85 + 0.975;
  upper.castShadow = true;
  const cornice = new THREE.Mesh(createRoundedBoxGeo(3.08, 0.22, 2.64, 0.035, 2), creamWhite);
  cornice.position.y = 4.02;
  const roof = new THREE.Mesh(createRoundedBoxGeo(2.98, 0.46, 2.38, 0.05, 2), slateRoof);
  roof.position.y = 4.34;
  m.add(lower, upper, cornice, roof);
  [-0.72, 0.72].forEach((wx) => {
    addRecessedWindow(m, { x: wx, y: 3.02, z: 1.24, w: 0.8, h: 1.18, arched: true, variant: 'books', frameMat: creamWhite });
  });
  for (let i = 0; i < 6; i++) {
    const vx = -1.2 + i * 0.48;
    const fl = createRealFlowerCluster({ petalColor: 0xfdfcf8, leafColor: 0x3a6e3e, blossoms: 4, spread: 0.24, scale: 0.9 });
    fl.position.set(vx, 2.08 + Math.sin(i) * 0.06, 1.34);
    m.add(fl);
  }
  const sideVine = createRealLeafSpray({ leafColor: 0x3a6e3e, count: 16, spreadX: 0.18, spreadY: 0.95, spreadZ: 0.16, leafScale: 0.85 });
  sideVine.position.set(-1.42, 1.4, 1.32);
  m.add(sideVine);
  addSnowCap(m, { x: 0, y: 4.58, z: 0, w: 2.94, h: 0.09, d: 2.34 });
  const signTex = makeTextPlaqueTexture(['LIBRAIRIE DES RÊVES'], {
    w: 512,
    h: 112,
    bg: '#164486',
    border: '#79a8e6',
    color: '#ffffff',
    font: 'bold 38px Georgia, serif'
  });
  const signPanel = new THREE.Mesh(new THREE.PlaneGeometry(2.65, 0.34), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.45 }));
  signPanel.position.set(0, 1.88, 1.28);
  const awning = new THREE.Mesh(
    createRoundedBoxGeo(1.76, 0.11, 0.56, 0.02, 2),
    new THREE.MeshStandardMaterial({ map: createStripedAwningTexture('#1d529c', '#ffffff', 'BOOKSHOP', '#ffffff'), roughness: 0.6 })
  );
  awning.rotation.x = 0.35;
  awning.position.set(-0.36, 1.6, 1.48);
  m.add(signPanel, awning);
  addRecessedWindow(m, { x: -0.36, y: 0.88, z: 1.25, w: 1.54, h: 1.14, variant: 'books', frameMat: creamWhite, sillMat: cobaltBlue });
  addRecessedDoor(m, { x: 0.86, y: 0.16, z: 1.25, w: 0.68, h: 1.42, doorMat: cobaltBlue, frameMat: creamWhite, glassTop: true });
  const scooter = new THREE.Group();
  scooter.position.set(-0.85, 0.36, 1.58);
  const sBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.42, 8, 12), creamWhite);
  sBody.rotation.z = Math.PI / 2;
  sBody.position.y = 0.16;
  [-0.24, 0.24].forEach((sx) => {
    const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.08, 14), slateRoof);
    wh.rotation.x = Math.PI / 2;
    wh.position.set(sx, 0, 0);
    scooter.add(wh);
  });
  scooter.add(sBody);
  m.add(scooter);
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd788, transparent: true, opacity: 0.42, depthWrite: false })
    );
    glow.scale.set(2.0, 2.0, 1);
    glow.position.set(-0.36, 1.05, 1.62);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '📚 梦想书店（Librairie des Rêves）：红砖白框内凹窗、克莱因蓝书橱门面与复古奶油小摩托！'
  });
  return { w, mesh: m };
}
function createMadamMalkins(haloTexture) {
  const m = new THREE.Group();
  const w = 2.95;
  const paleStone = new THREE.MeshStandardMaterial({ map: createAOBrickTexture('#dedad0', '#9a9488', 10, 6), roughness: 0.84 });
  const indigoPlum = new THREE.MeshStandardMaterial({ color: 0x3b385e, roughness: 0.58 });
  const terracotta = new THREE.MeshStandardMaterial({ map: createShingleRoofTexture('#bc6842', '#70381e'), roughness: 0.72 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xecc252, roughness: 0.25, metalness: 0.84 });
  const robesGlassMat = makeWarmGlassMat('robes');
  addFoundationPlinth(m, 2.9, 2.58, 0.18, paleStone);
  const body = new THREE.Mesh(createRoundedBoxGeo(2.86, 3.45, 2.5, 0.05, 2), paleStone);
  body.position.y = 0.16 + 1.725;
  body.castShadow = true;
  const cornice = new THREE.Mesh(createRoundedBoxGeo(3.0, 0.16, 2.64, 0.03, 2), indigoPlum);
  cornice.position.y = 3.64;
  const roof = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.94, 0.88, 4), terracotta);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 4.08;
  m.add(body, cornice, roof);
  [-0.82, 0.82].forEach((wx) => {
    addRecessedWindow(m, { x: wx, y: 2.92, z: 1.25, w: 0.66, h: 0.94, variant: 'warm', frameMat: indigoPlum, sillMat: paleStone });
  });
  [-0.36, 0.36].forEach((rz) => {
    const blade = new THREE.Mesh(createRoundedBoxGeo(0.06, 0.44, 0.05, 0.015, 1), goldMat);
    blade.rotation.z = rz;
    blade.position.set(0, 2.95, 1.3);
    m.add(blade);
  });
  const signTex = makeTextPlaqueTexture(["MADAM MALKIN'S", 'ROBES FOR ALL OCCASIONS'], {
    w: 512,
    h: 144,
    bg: '#3b385e',
    border: '#d6b45a',
    color: '#f7dc84',
    font: 'bold 44px Georgia, serif',
    subFont: 'bold 26px Georgia, serif'
  });
  const fasciaBox = new THREE.Mesh(createRoundedBoxGeo(2.96, 0.58, 0.2, 0.03, 2), indigoPlum);
  fasciaBox.position.set(0, 2.04, 1.3);
  const fasciaFace = new THREE.Mesh(new THREE.PlaneGeometry(2.84, 0.48), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.5 }));
  fasciaFace.position.set(0, 2.04, 1.405);
  m.add(fasciaBox, fasciaFace);
  const bowWin = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.56, 1.15, 18, 1, false, -Math.PI / 2, Math.PI),
    robesGlassMat
  );
  bowWin.position.set(0, 1.04, 1.18);
  const bowBase = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.6, 0.34, 18), paleStone);
  bowBase.position.set(0, 0.34, 1.18);
  m.add(bowWin, bowBase);
  [-0.98, 0.98].forEach((dx) => {
    addRecessedDoor(m, { x: dx, y: 0.16, z: 1.25, w: 0.64, h: 1.46, doorMat: indigoPlum, frameMat: indigoPlum, glassTop: false });
    const lantern = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 10, 8),
      new THREE.MeshStandardMaterial({ color: 0xffe488, emissive: 0xffc648, emissiveIntensity: 1.8 })
    );
    lantern.position.set(dx * 1.45, 1.48, 1.36);
    m.add(lantern);
  });
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe090, transparent: true, opacity: 0.44, depthWrite: false })
    );
    glow.scale.set(2.0, 2.0, 1);
    glow.position.set(0, 1.1, 1.72);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '🧥 摩金夫人长袍专卖店（Madam Malkin\'s）：石砌外墙、金色剪刀徽记与弧形魔法长袍展示窗！'
  });
  return { w, mesh: m };
}
function createEeylopsOwlEmporium(haloTexture) {
  const m = new THREE.Group();
  const w = 2.85;
  const agedPlaster = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#d8d1be', '#786e58', 0.28), roughness: 0.86 });
  const darkTimber = new THREE.MeshStandardMaterial({ color: 0x3b362e, roughness: 0.72 });
  const shingleBrown = new THREE.MeshStandardMaterial({ map: createShingleRoofTexture('#664834', '#2e1d12'), roughness: 0.76 });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x24262b, roughness: 0.42, metalness: 0.78 });
  addFoundationPlinth(m, 2.74, 2.52, 0.18, darkTimber);
  const lower = new THREE.Mesh(createRoundedBoxGeo(2.66, 1.85, 2.45, 0.04, 2), darkTimber);
  lower.position.y = 0.16 + 0.925;
  lower.castShadow = true;
  const upper = new THREE.Mesh(createRoundedBoxGeo(2.46, 1.55, 2.32, 0.04, 2), agedPlaster);
  upper.position.y = 0.16 + 1.85 + 0.775;
  upper.castShadow = true;
  const spire = new THREE.Mesh(new THREE.ConeGeometry(1.56, 3.65, 8), shingleBrown);
  spire.position.y = 3.56 + 1.78;
  spire.castShadow = true;
  const spireSnow = new THREE.Mesh(new THREE.ConeGeometry(1.12, 1.85, 8), getSnowDustingMat());
  spireSnow.position.y = 3.56 + 2.7;
  const spireFinial = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.04, 0.65, 8),
    new THREE.MeshStandardMaterial({ color: 0xf0c858, roughness: 0.25, metalness: 0.86 })
  );
  spireFinial.position.y = 3.56 + 3.85;
  const dormer = new THREE.Mesh(createRoundedBoxGeo(0.66, 0.68, 0.72, 0.03, 2), darkTimber);
  dormer.position.set(0, 4.28, 0.88);
  addRecessedWindow(m, { x: 0, y: 4.28, z: 1.24, w: 0.48, h: 0.5, variant: 'warm', frameMat: darkTimber });
  m.add(lower, upper, spire, spireSnow, spireFinial, dormer);
  addRecessedWindow(m, { x: 0, y: 2.9, z: 1.16, w: 0.9, h: 0.92, variant: 'warm', frameMat: darkTimber });
  [[-1.36, 3.0], [-1.05, 2.7], [1.05, 2.7], [1.38, 2.9]].forEach(([cx, cy]) => {
    const cage = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.34, 8, 1, true),
      new THREE.MeshStandardMaterial({ color: 0x2a2d34, wireframe: true })
    );
    cage.position.set(cx, cy, 1.32);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.12, 8), ironMat);
    cap.position.set(cx, cy + 0.22, 1.32);
    m.add(cage, cap);
  });
  const signTex = makeTextPlaqueTexture(['EEYLOPS OWL', 'EMPORIUM'], {
    w: 512,
    h: 144,
    bg: '#38342c',
    border: '#c2a668',
    color: '#f7de94',
    font: 'bold 46px Georgia, serif',
    subFont: 'bold 44px Georgia, serif'
  });
  const fasciaBox = new THREE.Mesh(createRoundedBoxGeo(2.76, 0.56, 0.2, 0.03, 2), darkTimber);
  fasciaBox.position.set(0, 1.88, 1.26);
  const fasciaFace = new THREE.Mesh(new THREE.PlaneGeometry(2.64, 0.46), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.6 }));
  fasciaFace.position.set(0, 1.88, 1.365);
  m.add(fasciaBox, fasciaFace);
  addRecessedWindow(m, { x: 0, y: 0.92, z: 1.23, w: 0.86, h: 1.14, variant: 'owl', frameMat: darkTimber });
  [-0.86, 0.86].forEach((dx) => {
    addRecessedDoor(m, { x: dx, y: 0.16, z: 1.23, w: 0.56, h: 1.34, doorMat: darkTimber, frameMat: darkTimber, glassTop: false });
  });
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd274, transparent: true, opacity: 0.45, depthWrite: false })
    );
    glow.scale.set(1.9, 1.9, 1);
    glow.position.set(0, 1.0, 1.56);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '🦉 咿啦猫头鹰商店（Eeylops Owl Emporium）：巫师尖顶木瓦阁楼、铁艺鸟笼与内凹猫头鹰暖光窗！'
  });
  return { w, mesh: m };
}
function createMagicalMenagerie(haloTexture) {
  const m = new THREE.Group();
  const w = 2.95;
  const sandstone = new THREE.MeshStandardMaterial({ map: createAOBrickTexture('#daa97a', '#8e6238', 10, 6), roughness: 0.82 });
  const terracotta = new THREE.MeshStandardMaterial({ color: 0xb66e42, roughness: 0.72 });
  const woodBrown = new THREE.MeshStandardMaterial({ color: 0x8a522d, roughness: 0.72 });
  const slateRoof = new THREE.MeshStandardMaterial({ map: createShingleRoofTexture('#665d56', '#332d29'), roughness: 0.74 });
  addFoundationPlinth(m, 2.86, 2.58, 0.18, terracotta);
  const body = new THREE.Mesh(createRoundedBoxGeo(2.82, 3.65, 2.5, 0.05, 2), sandstone);
  body.position.y = 0.16 + 1.825;
  body.castShadow = true;
  const gable = new THREE.Mesh(new THREE.ConeGeometry(1.68, 1.38, 4), slateRoof);
  gable.rotation.y = Math.PI / 4;
  gable.position.set(0.15, 4.46, 0);
  const chim = new THREE.Mesh(createRoundedBoxGeo(0.44, 0.95, 0.44, 0.03, 2), sandstone);
  chim.position.set(1.05, 4.5, -0.2);
  const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.42, 4.4, 16), sandstone);
  turret.position.set(-1.26, 2.36, 0.68);
  const turretRoof = new THREE.Mesh(new THREE.ConeGeometry(0.48, 1.28, 16), terracotta);
  turretRoof.position.set(-1.26, 5.14, 0.68);
  m.add(body, gable, chim, turret, turretRoof);
  addRecessedWindow(m, { x: 0.1, y: 3.02, z: 1.26, w: 1.38, h: 1.22, arched: true, variant: 'menagerie', frameMat: terracotta });
  const signTex = makeTextPlaqueTexture(['MAGICAL MENAGERIE'], {
    w: 512,
    h: 112,
    bg: '#b66e42',
    border: '#5a321a',
    color: '#fff4d4',
    font: 'bold 40px Georgia, serif'
  });
  const fasciaBox = new THREE.Mesh(createRoundedBoxGeo(2.9, 0.46, 0.2, 0.03, 2), terracotta);
  fasciaBox.position.set(0, 2.02, 1.28);
  const fasciaFace = new THREE.Mesh(new THREE.PlaneGeometry(2.78, 0.38), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.58 }));
  fasciaFace.position.set(0, 2.02, 1.385);
  m.add(fasciaBox, fasciaFace);
  addRecessedDoor(m, { x: 0, y: 0.16, z: 1.25, w: 0.68, h: 1.48, doorMat: woodBrown, frameMat: terracotta, glassTop: true });
  [-0.86, 0.86].forEach((wx) => {
    addRecessedWindow(m, { x: wx, y: 1.08, z: 1.25, w: 0.82, h: 1.08, variant: 'menagerie', frameMat: terracotta });
  });
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd584, transparent: true, opacity: 0.4, depthWrite: false })
    );
    glow.scale.set(2.0, 2.0, 1);
    glow.position.set(0.1, 3.0, 1.58);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '🐉 神奇动物商店（Magical Menagerie）：砂岩圆塔、巨型内凹魔兽拱窗与宠物展示橱窗！'
  });
  return { w, mesh: m };
}
function createGlassDomeGardenPavilion(haloTexture) {
  const m = new THREE.Group();
  const w = 3.25;
  const marbleWhite = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#f8f5ef', '#b8b0a0', 0.16), roughness: 0.58 });
  const brickStep = new THREE.MeshStandardMaterial({ map: createAOBrickTexture('#a8523e', '#632d20', 6, 4), roughness: 0.82 });
  const domeGlass = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfff0d0,
    emissiveIntensity: 0.22,
    transparent: true,
    opacity: 0.46,
    roughness: 0.14,
    metalness: 0.2
  });
  const domeLattice = new THREE.MeshStandardMaterial({ color: 0xf5f2eb, wireframe: true });
  const waterBlue = new THREE.MeshStandardMaterial({
    color: 0x5ca4d6,
    emissive: 0x245a88,
    emissiveIntensity: 0.36,
    roughness: 0.14,
    metalness: 0.26
  });
  const vineGreen = new THREE.MeshStandardMaterial({ color: 0x457d44, roughness: 0.84 });
  const roseRed = new THREE.MeshStandardMaterial({ color: 0xd94862, roughness: 0.7 });
  const rosePink = new THREE.MeshStandardMaterial({ color: 0xf2a6be, roughness: 0.7 });
  addFoundationPlinth(m, 3.16, 2.75, 0.1, marbleWhite);
  const baseDrum = new THREE.Mesh(new THREE.CylinderGeometry(1.12, 1.18, 1.48, 24), marbleWhite);
  baseDrum.position.set(-0.18, 0.82, -0.2);
  baseDrum.castShadow = true;
  const midRing = new THREE.Mesh(new THREE.CylinderGeometry(1.24, 1.24, 0.15, 24), marbleWhite);
  midRing.position.set(-0.18, 1.58, -0.2);
  m.add(baseDrum, midRing);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.082, 1.66, 12), marbleWhite);
    col.position.set(-0.18 + Math.cos(a) * 1.02, 2.42, -0.2 + Math.sin(a) * 1.02);
    m.add(col);
  }
  const topRing = new THREE.Mesh(new THREE.CylinderGeometry(1.2, 1.16, 0.2, 24), marbleWhite);
  topRing.position.set(-0.18, 3.3, -0.2);
  const glassDome = new THREE.Mesh(
    new THREE.SphereGeometry(1.12, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52),
    domeGlass
  );
  glassDome.position.set(-0.18, 3.36, -0.2);
  const latticeDome = new THREE.Mesh(
    new THREE.SphereGeometry(1.14, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
    domeLattice
  );
  latticeDome.position.set(-0.18, 3.36, -0.2);
  m.add(topRing, glassDome, latticeDome);
  for (let s = 0; s < 9; s++) {
    const t = s / 8;
    const ang = -0.35 + t * 1.65;
    const r = 1.28;
    const step = new THREE.Mesh(createRoundedBoxGeo(0.58, 0.16, 0.3, 0.02, 1), brickStep);
    step.position.set(-0.18 + Math.cos(ang) * r, 0.2 + t * 1.32, -0.2 + Math.sin(ang) * r);
    step.rotation.y = -ang;
    m.add(step);
  }
  const basin = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.085, 10, 20), marbleWhite);
  basin.rotation.x = Math.PI / 2;
  basin.position.set(-0.45, 0.18, 1.05);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.08, 20), waterBlue);
  water.position.set(-0.45, 0.16, 1.05);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.72, 12), marbleWhite);
  stem.position.set(-0.45, 0.5, 1.05);
  const bowl1 = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.14, 0.12, 16), marbleWhite);
  bowl1.position.set(-0.45, 0.56, 1.05);
  const bowl2 = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.08, 0.1, 14), marbleWhite);
  bowl2.position.set(-0.45, 0.86, 1.05);
  m.add(basin, water, stem, bowl1, bowl2);
  [
    [-1.18, 2.5, 0.1, 0xd94862],
    [-1.14, 2.92, -0.2, 0xe8647c],
    [1.15, 0.24, 0.95, 0xf2a6be],
    [-1.08, 0.22, 1.15, 0xf7bfd2]
  ].forEach(([fx, fy, fz, col]) => {
    const fl = createRealFlowerCluster({ petalColor: col, leafColor: 0x457d44, blossoms: 5, spread: 0.24, scale: 0.95 });
    fl.position.set(fx, fy, fz);
    m.add(fl);
  });
  const climbVine = createRealLeafSpray({ leafColor: 0x457d44, count: 16, spreadX: 0.26, spreadY: 0.65, spreadZ: 0.26, leafScale: 0.9 });
  climbVine.position.set(0.95, 1.95, 0.35);
  m.add(climbVine);
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xfff0c2, transparent: true, opacity: 0.48, depthWrite: false })
    );
    glow.scale.set(2.1, 2.1, 1);
    glow.position.set(-0.18, 2.7, -0.2);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '⛲ 白色玻璃穹顶花园凉亭：大理石立柱、镂空玻璃穹顶、红砖旋转阶梯与蔚蓝庭院喷泉！'
  });
  return { w, mesh: m };
}
function createFrenchPergolaTerrace(haloTexture) {
  const m = new THREE.Group();
  const w = 3.2;
  const creamWall = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#efe7d8', '#9c8f78', 0.22), roughness: 0.78 });
  const oakBeam = new THREE.MeshStandardMaterial({ color: 0x6b472a, roughness: 0.8 });
  const warmWood = new THREE.MeshStandardMaterial({ color: 0xd8c3a0, roughness: 0.74 });
  const whiteStone = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#f8f5ee', '#b2aa9a', 0.16), roughness: 0.66 });
  const foliageGreen = new THREE.MeshStandardMaterial({ color: 0x4c7442, roughness: 0.86 });
  const lilacWhite = new THREE.MeshStandardMaterial({ color: 0xfbf9f2, roughness: 0.72 });
  const blushPink = new THREE.MeshStandardMaterial({ color: 0xebb0be, roughness: 0.72 });
  addFoundationPlinth(m, 3.1, 2.55, 0.22, whiteStone);
  const backWall = new THREE.Mesh(createRoundedBoxGeo(2.96, 3.15, 0.28, 0.04, 2), creamWall);
  backWall.position.set(0, 1.78, -1.05);
  backWall.castShadow = true;
  const rightWall = new THREE.Mesh(createRoundedBoxGeo(0.28, 3.15, 2.35, 0.04, 2), creamWall);
  rightWall.position.set(1.34, 1.78, 0);
  const deck = new THREE.Mesh(createRoundedBoxGeo(2.85, 0.34, 1.85, 0.03, 2), warmWood);
  deck.position.set(0, 0.38, -0.2);
  const step1 = new THREE.Mesh(createRoundedBoxGeo(1.65, 0.16, 0.42, 0.02, 1), warmWood);
  step1.position.set(0.25, 0.24, 0.92);
  m.add(backWall, rightWall, deck, step1);
  const colBase = new THREE.Mesh(createRoundedBoxGeo(0.42, 0.95, 0.42, 0.03, 2), whiteStone);
  colBase.position.set(-1.18, 0.86, 0.82);
  const colShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 1.95, 14), whiteStone);
  colShaft.position.set(-1.18, 2.28, 0.82);
  const rail = new THREE.Mesh(createRoundedBoxGeo(0.95, 0.56, 0.1, 0.02, 2), whiteStone);
  rail.position.set(-0.62, 0.72, 0.82);
  m.add(colBase, colShaft, rail);
  for (let i = 0; i < 5; i++) {
    const beam = new THREE.Mesh(createRoundedBoxGeo(3.2, 0.14, 0.16, 0.02, 1), oakBeam);
    beam.position.set(0, 3.36, -0.95 + i * 0.48);
    m.add(beam);
  }
  addRecessedDoor(m, { x: -0.42, y: 0.54, z: -0.9, w: 0.92, h: 1.78, doorMat: warmWood, frameMat: oakBeam, glassTop: true });
  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.05, 14), whiteStone);
  tableTop.position.set(0.38, 1.04, -0.15);
  const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.09, 0.52, 8), whiteStone);
  tableLeg.position.set(0.38, 0.78, -0.15);
  const chair = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.46, 0.46, 0.06, 2), oakBeam);
  chair.position.set(-0.32, 0.8, 0.05);
  m.add(tableTop, tableLeg, chair);
  [
    [-1.15, 3.45, 0.85, 0xfbf9f2, 1.15],
    [-0.35, 3.5, 0.92, 0xfbf9f2, 1.05],
    [0.85, 3.36, 0.78, 0xfbf9f2, 0.95],
    [-0.92, 1.55, 0.72, 0xebb0be, 0.95],
    [-0.85, 0.32, 1.12, 0xebb0be, 0.85],
    [1.15, 0.38, 1.02, 0xf4c2cf, 0.85]
  ].forEach(([fx, fy, fz, col, sc]) => {
    const fl = createRealFlowerCluster({ petalColor: col, leafColor: 0x4c7442, blossoms: 5, spread: 0.28, scale: sc });
    fl.position.set(fx, fy, fz);
    m.add(fl);
  });
  const pergolaVine = createRealLeafSpray({ leafColor: 0x4c7442, count: 18, spreadX: 0.4, spreadY: 0.65, spreadZ: 0.25, leafScale: 0.92 });
  pergolaVine.position.set(-1.18, 2.6, 0.88);
  m.add(pergolaVine);
  addSnowCap(m, { x: 0, y: 3.46, z: 0, w: 3.1, h: 0.06, d: 2.0 });
  const lamp = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xfff0b2, emissive: 0xffc858, emissiveIntensity: 2.0 })
  );
  lamp.position.set(0.1, 2.86, 0.15);
  m.add(lamp);
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe296, transparent: true, opacity: 0.5, depthWrite: false })
    );
    glow.scale.set(2.2, 2.2, 1);
    glow.position.set(0.1, 2.86, 0.35);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '🌿 法式木格花架露台咖啡庭院：老橡木花架、垂瀑白丁香、古典石柱与暖灯茶座！'
  });
  return { w, mesh: m };
}
function createMinModGlasshouseCafe(haloTexture) {
  const m = new THREE.Group();
  const w = 3.55;
  const stucco = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#efe7d4', '#948668', 0.25), roughness: 0.82 });
  const greenhouseGreen = new THREE.MeshStandardMaterial({ color: 0x244a38, roughness: 0.48, metalness: 0.35 });
  const stoneStep = new THREE.MeshStandardMaterial({ map: createAOBrickTexture('#c2b69e', '#786e5a', 6, 4), roughness: 0.86 });
  const treeFoliage = new THREE.MeshStandardMaterial({ color: 0x4f8a42, roughness: 0.84 });
  const barkMat = new THREE.MeshStandardMaterial({ color: 0x5c422c, roughness: 0.88 });
  const glassMat = makeWarmGlassMat('warm');
  addFoundationPlinth(m, 3.45, 2.65, 0.16, stoneStep);
  const tower = new THREE.Mesh(createRoundedBoxGeo(1.95, 3.1, 2.25, 0.05, 2), stucco);
  tower.position.set(-0.62, 1.7, -0.1);
  tower.castShadow = true;
  m.add(tower);
  const ghBox = new THREE.Mesh(createRoundedBoxGeo(1.92, 1.18, 2.15, 0.03, 2), glassMat);
  ghBox.position.set(-0.62, 3.82, -0.1);
  const ghFrame = new THREE.Mesh(createRoundedBoxGeo(1.98, 0.12, 2.22, 0.02, 1), greenhouseGreen);
  ghFrame.position.set(-0.62, 4.42, -0.1);
  const ghRoof = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 1.5, 0.72, 4), greenhouseGreen);
  ghRoof.rotation.y = Math.PI / 4;
  ghRoof.position.set(-0.62, 4.82, -0.1);
  m.add(ghBox, ghFrame, ghRoof);
  const terraceBase = new THREE.Mesh(createRoundedBoxGeo(1.42, 1.65, 2.1, 0.04, 2), stucco);
  terraceBase.position.set(0.95, 0.98, -0.15);
  m.add(terraceBase);
  for (let s = 0; s < 7; s++) {
    const step = new THREE.Mesh(createRoundedBoxGeo(0.76, 0.22, 0.34, 0.02, 1), stoneStep);
    step.position.set(0.55 + s * 0.08, 0.28 + (6 - s) * 0.22, 0.12 + s * 0.18);
    m.add(step);
  }
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.14, 2.3, 8), barkMat);
  trunk.position.set(0.92, 2.85, -0.45);
  trunk.rotation.z = -0.18;
  m.add(trunk);
  const canopy = createRealLeafSpray({ leafColor: 0x4f8a42, count: 44, spreadX: 0.95, spreadY: 0.68, spreadZ: 0.78, leafScale: 1.45 });
  canopy.position.set(1.12, 4.18, -0.35);
  m.add(canopy);
  addSnowCap(m, { x: -0.62, y: 4.5, z: -0.1, w: 1.92, h: 0.07, d: 2.12 });
  addRecessedDoor(m, { x: -0.62, y: 0.16, z: 1.02, w: 0.86, h: 1.24, doorMat: greenhouseGreen, frameMat: stucco, glassTop: true });
  addRecessedWindow(m, { x: -0.62, y: 2.38, z: 1.02, w: 0.96, h: 1.05, arched: true, variant: 'warm', frameMat: greenhouseGreen, flowerBox: true });
  const signTex = makeTextPlaqueTexture(['Min Mod'], {
    w: 256,
    h: 96,
    bg: '#f5efe0',
    border: '#687a62',
    color: '#2c3c2e',
    font: 'italic bold 44px Georgia, serif'
  });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.32), new THREE.MeshStandardMaterial({ map: signTex, roughness: 0.55 }));
  sign.position.set(-0.62, 1.58, 1.06);
  m.add(sign);
  [[-1.25, 3.15, 1.08], [-0.45, 3.18, 1.08], [0.95, 1.88, 0.96]].forEach(([vx, vy, vz]) => {
    const vine = createRealLeafSpray({ leafColor: 0x4f8a42, count: 14, spreadX: 0.34, spreadY: 0.18, spreadZ: 0.16, leafScale: 0.85 });
    vine.position.set(vx, vy, vz);
    m.add(vine);
  });
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe090, transparent: true, opacity: 0.45, depthWrite: false })
    );
    glow.scale.set(2.3, 2.3, 1);
    glow.position.set(-0.62, 3.8, 1.1);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '🌱 森林玻璃花房咖啡屋（Min Mod）：顶层墨绿铁艺玻璃温室、山坡石阶与绿荫大树！'
  });
  return { w, mesh: m };
}
function createSnowdropGothicCottage(haloTexture) {
  const m = new THREE.Group();
  const w = 3.4;
  const whiteBrick = new THREE.MeshStandardMaterial({ map: createAOBrickTexture('#e6e4de', '#a6a298', 12, 8), roughness: 0.82 });
  const trimWhite = new THREE.MeshStandardMaterial({ color: 0xf7f6f2, roughness: 0.64 });
  const charcoalRoof = new THREE.MeshStandardMaterial({ map: createShingleRoofTexture('#343942', '#171a20'), roughness: 0.68 });
  const oakDoor = new THREE.MeshStandardMaterial({ color: 0x5c361e, roughness: 0.72 });
  const snowWhite = new THREE.MeshStandardMaterial({ color: 0xf6f9ff, roughness: 0.65 });
  addFoundationPlinth(m, 3.3, 2.65, 0.2, trimWhite);
  const mainBody = new THREE.Mesh(createRoundedBoxGeo(2.05, 3.15, 2.35, 0.04, 2), whiteBrick);
  mainBody.position.set(-0.5, 1.76, -0.1);
  mainBody.castShadow = true;
  const mainRoof = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 1.68, 1.55, 4), charcoalRoof);
  mainRoof.rotation.y = Math.PI / 4;
  mainRoof.position.set(-0.5, 4.1, -0.1);
  const snowPatch = new THREE.Mesh(new THREE.ConeGeometry(0.85, 0.65, 4), snowWhite);
  snowPatch.rotation.y = Math.PI / 4;
  snowPatch.position.set(-0.5, 4.65, -0.1);
  m.add(mainBody, mainRoof, snowPatch);
  const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.78, 3.45, 8), whiteBrick);
  turret.position.set(0.86, 1.9, 0.28);
  turret.castShadow = true;
  const turretSpire = new THREE.Mesh(new THREE.ConeGeometry(0.92, 2.05, 8), charcoalRoof);
  turretSpire.position.set(0.86, 4.64, 0.28);
  turretSpire.castShadow = true;
  m.add(turret, turretSpire);
  [-0.5, 0, 0.5].forEach((ang) => {
    const wx = 0.86 + Math.sin(ang) * 0.76;
    const wz = 0.28 + Math.cos(ang) * 0.76;
    [1.15, 2.75].forEach((wy) => {
      const wg = addRecessedWindow(m, { x: wx, y: wy, z: wz, w: 0.34, h: 0.96, arched: true, variant: 'warm', frameMat: trimWhite });
      wg.rotation.y = ang;
    });
  });
  addRecessedDoor(m, { x: -0.5, y: 0.18, z: 1.08, w: 0.72, h: 1.38, doorMat: oakDoor, frameMat: trimWhite, glassTop: false });
  const balcony = new THREE.Mesh(createRoundedBoxGeo(1.75, 0.26, 0.42, 0.025, 2), trimWhite);
  balcony.position.set(-0.5, 1.88, 1.24);
  addRecessedWindow(m, { x: -0.5, y: 2.75, z: 1.08, w: 0.96, h: 0.92, arched: true, variant: 'warm', frameMat: trimWhite, flowerBox: true });
  m.add(balcony);
  [-1.02, 0.02].forEach((lx) => {
    const lamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 8, 6),
      new THREE.MeshStandardMaterial({ color: 0xffe694, emissive: 0xffc64a, emissiveIntensity: 2.0 })
    );
    lamp.position.set(lx, 1.25, 1.22);
    m.add(lamp);
  });
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffdc88, transparent: true, opacity: 0.46, depthWrite: false })
    );
    glow.scale.set(2.2, 2.2, 1);
    glow.position.set(0.86, 2.2, 1.2);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '❄️ 雪落哥特白砖尖塔小屋（Snowdrop Cottage）：八角白砖尖塔、雪覆黑瓦顶与尖拱暖光长窗！'
  });
  return { w, mesh: m };
}
function createMagicCoffeeShop(haloTexture) {
  const m = new THREE.Group();
  const w = 3.5;
  const darkWalnut = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#3e2e24', '#1a120d', 0.26), roughness: 0.66 });
  const burgundyDoor = new THREE.MeshStandardMaterial({ color: 0x7a1c24, roughness: 0.56 });
  const creamTrim = new THREE.MeshStandardMaterial({ color: 0xf5efe2, roughness: 0.6 });
  const ironBlack = new THREE.MeshStandardMaterial({ color: 0x1c1e24, roughness: 0.42, metalness: 0.78 });
  const cobbleStone = new THREE.MeshStandardMaterial({ map: createAOBrickTexture('#8c8276', '#4c453e', 4, 8), roughness: 0.88 });
  addFoundationPlinth(m, 3.45, 2.45, 0.14, cobbleStone);
  const leftBody = new THREE.Mesh(createRoundedBoxGeo(1.65, 2.55, 2.1, 0.04, 2), darkWalnut);
  leftBody.position.set(-0.78, 1.4, -0.05);
  leftBody.castShadow = true;
  const rightBay = new THREE.Mesh(createRoundedBoxGeo(1.85, 2.55, 2.38, 0.05, 2), darkWalnut);
  rightBay.position.set(0.76, 1.4, 0.1);
  rightBay.castShadow = true;
  const roofCornice = new THREE.Mesh(createRoundedBoxGeo(3.55, 0.18, 2.55, 0.03, 2), darkWalnut);
  roofCornice.position.set(0, 2.74, 0.05);
  m.add(leftBody, rightBay, roofCornice);
  const mainSignTex = makeTextPlaqueTexture(['MAGIC COFFEE'], {
    w: 512,
    h: 112,
    bg: '#34251c',
    border: '#a68658',
    color: '#ffffff',
    font: 'bold 52px Georgia, serif'
  });
  const mainSign = new THREE.Mesh(new THREE.PlaneGeometry(1.76, 0.42), new THREE.MeshStandardMaterial({ map: mainSignTex, roughness: 0.42 }));
  mainSign.position.set(0.76, 2.36, 1.305);
  const leftSignTex = makeTextPlaqueTexture(['MAGIC'], {
    w: 256,
    h: 96,
    bg: '#2c1e16',
    border: '#8c6d44',
    color: '#d8b67a',
    font: 'bold 46px Georgia, serif'
  });
  const leftSign = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.36), new THREE.MeshStandardMaterial({ map: leftSignTex, roughness: 0.48 }));
  leftSign.position.set(-0.72, 2.34, 1.02);
  m.add(mainSign, leftSign);
  addRecessedDoor(m, { x: -0.72, y: 0.14, z: 1.0, w: 1.02, h: 1.62, doorMat: burgundyDoor, frameMat: creamTrim, glassTop: true });
  addRecessedWindow(m, { x: 0.76, y: 1.12, z: 1.29, w: 1.54, h: 1.68, variant: 'bakery', frameMat: darkWalnut });
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 2.25, 8), ironBlack);
  post.position.set(-1.62, 1.26, 1.05);
  const lampHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.11, 8, 6),
    new THREE.MeshStandardMaterial({ color: 0xffe89e, emissive: 0xffc648, emissiveIntensity: 2.0 })
  );
  lampHead.position.set(-1.62, 2.42, 1.05);
  m.add(post, lampHead);
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd278, transparent: true, opacity: 0.48, depthWrite: false })
    );
    glow.scale.set(2.2, 2.2, 1);
    glow.position.set(0.76, 1.2, 1.65);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '☕ 魔法咖啡馆（MAGIC COFFEE）：深胡桃木复古门面、红白法式双门与暖光落地玻璃咖啡窗！'
  });
  return { w, mesh: m };
}
function createAutumnPorchHouse(haloTexture) {
  const m = new THREE.Group();
  const w = 2.95;
  const crispWhite = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#faf7f0', '#b2a898', 0.18), roughness: 0.7 });
  const warmWood = new THREE.MeshStandardMaterial({ color: 0x7c5236, roughness: 0.78 });
  const autumnLeaf = new THREE.MeshStandardMaterial({ color: 0xd97448, roughness: 0.78 });
  const persimmonOrange = new THREE.MeshStandardMaterial({ color: 0xf48824, roughness: 0.45 });
  const silverMetal = new THREE.MeshStandardMaterial({ color: 0xcfd6de, roughness: 0.28, metalness: 0.82 });
  addFoundationPlinth(m, 2.88, 2.5, 0.24, crispWhite);
  const body = new THREE.Mesh(createRoundedBoxGeo(2.75, 3.25, 2.15, 0.05, 2), crispWhite);
  body.position.set(0, 1.85, -0.2);
  body.castShadow = true;
  const porchDeck = new THREE.Mesh(createRoundedBoxGeo(2.72, 0.22, 1.05, 0.03, 2), warmWood);
  porchDeck.position.set(0, 1.12, 1.1);
  const rail = new THREE.Mesh(createRoundedBoxGeo(1.65, 0.62, 0.08, 0.02, 2), crispWhite);
  rail.position.set(-0.46, 1.54, 1.54);
  m.add(body, porchDeck, rail);
  for (let s = 0; s < 4; s++) {
    const st = new THREE.Mesh(createRoundedBoxGeo(0.92, 0.2, 0.3, 0.02, 1), warmWood);
    st.position.set(0.84, 0.34 + (3 - s) * 0.22, 0.96 + s * 0.22);
    m.add(st);
  }
  addRecessedDoor(m, { x: 0.42, y: 1.22, z: 0.88, w: 0.86, h: 1.72, doorMat: crispWhite, frameMat: warmWood, glassTop: true });
  addRecessedWindow(m, { x: -0.68, y: 2.24, z: 0.88, w: 0.84, h: 0.88, variant: 'warm', frameMat: crispWhite });
  const bench = new THREE.Mesh(createRoundedBoxGeo(1.25, 0.44, 0.42, 0.03, 2), warmWood);
  bench.position.set(-0.42, 0.56, 1.25);
  const postBox = new THREE.Mesh(createRoundedBoxGeo(0.36, 0.28, 0.26, 0.02, 1), crispWhite);
  postBox.position.set(-0.88, 0.72, 1.54);
  const can = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.22, 10), silverMetal);
  can.position.set(1.02, 0.48, 1.52);
  m.add(bench, postBox, can);
  const branch = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.07, 3.2, 8), warmWood);
  branch.position.set(-1.32, 1.85, 1.25);
  branch.rotation.z = -0.14;
  m.add(branch);
  const autumnSpray = createRealLeafSpray({
    leafColor: 0xd97448,
    count: 34,
    spreadX: 0.85,
    spreadY: 0.48,
    spreadZ: 0.45,
    leafScale: 1.15,
    berriesColor: 0xf48824
  });
  autumnSpray.position.set(-0.92, 3.42, 1.22);
  m.add(autumnSpray);
  addSnowCap(m, { x: 0, y: 3.52, z: -0.2, w: 2.74, h: 0.08, d: 2.14 });
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd284, transparent: true, opacity: 0.44, depthWrite: false })
    );
    glow.scale.set(2.0, 2.0, 1);
    glow.position.set(0.42, 2.95, 1.18);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '🍊 3号暖秋柿子树门廊小屋：红叶柿枝、雕花白栏杆、Post 复古邮箱与门廊木阶！'
  });
  return { w, mesh: m };
}
function createBlueRoofFrenchChateau(haloTexture) {
  const m = new THREE.Group();
  const w = 4.4;
  const ivoryMarble = new THREE.MeshStandardMaterial({ map: createAOPlasterTexture('#f9f4ea', '#b6a892', 0.18), roughness: 0.62 });
  const powderBlueRoof = new THREE.MeshStandardMaterial({ map: createShingleRoofTexture('#7bb4d4', '#467a98'), roughness: 0.56 });
  const goldGild = new THREE.MeshStandardMaterial({ color: 0xf4cf64, roughness: 0.24, metalness: 0.86 });
  const ironBlack = new THREE.MeshStandardMaterial({ color: 0x1e2228, roughness: 0.42, metalness: 0.78 });
  addFoundationPlinth(m, 4.3, 2.85, 0.24, ivoryMarble);
  const body = new THREE.Mesh(createRoundedBoxGeo(3.35, 3.65, 2.45, 0.05, 2), ivoryMarble);
  body.position.set(0.35, 2.05, -0.1);
  body.castShadow = true;
  const mansard = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 2.22, 1.38, 4), powderBlueRoof);
  mansard.rotation.y = Math.PI / 4;
  mansard.position.set(0.35, 4.55, -0.1);
  mansard.castShadow = true;
  const roofCrest = new THREE.Mesh(createRoundedBoxGeo(1.75, 0.14, 0.14, 0.02, 1), goldGild);
  roofCrest.position.set(0.35, 5.28, -0.1);
  m.add(body, mansard, roofCrest);
  const turret = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.78, 3.45, 8), ivoryMarble);
  turret.position.set(-1.45, 1.95, 0.22);
  turret.castShadow = true;
  const turretDome = new THREE.Mesh(
    new THREE.SphereGeometry(0.78, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58),
    powderBlueRoof
  );
  turretDome.position.set(-1.45, 3.68, 0.22);
  const turretFinial = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.52, 10), ivoryMarble);
  turretFinial.position.set(-1.45, 4.68, 0.22);
  m.add(turret, turretDome, turretFinial);
  [-0.45, 0.45].forEach((ang) => {
    const wx = -1.45 + Math.sin(ang) * 0.76;
    const wz = 0.22 + Math.cos(ang) * 0.76;
    [1.15, 2.72].forEach((wy) => {
      const wg = addRecessedWindow(m, { x: wx, y: wy, z: wz, w: 0.38, h: 0.92, arched: true, variant: 'warm', frameMat: ivoryMarble });
      wg.rotation.y = ang;
    });
  });
  addRecessedDoor(m, { x: 0.35, y: 0.22, z: 1.14, w: 1.18, h: 1.56, doorMat: goldGild, frameMat: ivoryMarble, glassTop: true });
  [-0.42, -0.24, 0.94, 1.12].forEach((cx) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.08, 1.72, 10), ivoryMarble);
    col.position.set(cx, 1.08, 1.38);
    m.add(col);
  });
  const balconyDeck = new THREE.Mesh(createRoundedBoxGeo(1.88, 0.18, 0.56, 0.03, 2), ivoryMarble);
  balconyDeck.position.set(0.35, 2.0, 1.36);
  const balconyRail = new THREE.Mesh(createRoundedBoxGeo(1.86, 0.38, 0.1, 0.02, 2), ivoryMarble);
  balconyRail.position.set(0.35, 2.28, 1.6);
  m.add(balconyDeck, balconyRail);
  addRecessedWindow(m, { x: 0.35, y: 2.98, z: 1.14, w: 1.12, h: 1.24, arched: true, variant: 'warm', frameMat: ivoryMarble, sillMat: goldGild });
  addRecessedWindow(m, { x: 1.55, y: 2.95, z: 1.14, w: 0.62, h: 1.02, arched: true, variant: 'warm', frameMat: ivoryMarble });
  addRecessedWindow(m, { x: 1.55, y: 1.08, z: 1.14, w: 0.62, h: 1.24, arched: true, variant: 'warm', frameMat: ivoryMarble });
  [-1.95, 1.78].forEach((lx) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.055, 1.65, 8), ironBlack);
    post.position.set(lx, 1.05, 1.48);
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.1, 8, 6),
      new THREE.MeshStandardMaterial({ color: 0xfff0b2, emissive: 0xffc84a, emissiveIntensity: 2.0 })
    );
    bulb.position.set(lx, 1.92, 1.48);
    m.add(post, bulb);
  });
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffe49a, transparent: true, opacity: 0.52, depthWrite: false })
    );
    glow.scale.set(2.8, 2.8, 1);
    glow.position.set(0.35, 1.5, 1.65);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '🏰 法式粉蓝顶巴洛克宫廷公馆：天蓝瓦片曼萨德屋顶、雕花金门廊与八角穹顶塔楼！'
  });
  return { w, mesh: m };
}
function createAFrameGlassChalet(haloTexture) {
  const m = new THREE.Group();
  const w = 3.55;
  const oakWood = new THREE.MeshStandardMaterial({ color: 0xa47c54, roughness: 0.78 });
  const darkWood = new THREE.MeshStandardMaterial({ color: 0x5c3e26, roughness: 0.82 });
  const snowMat = getSnowDustingMat();
  const glassMat = new THREE.MeshStandardMaterial({
    color: 0xfff8e6,
    emissive: 0xffc660,
    emissiveIntensity: 0.14,
    transparent: true,
    opacity: 0.24,
    roughness: 0.08,
    metalness: 0.16,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const warmFloor = new THREE.MeshStandardMaterial({ color: 0xd6b488, roughness: 0.75 });
  const creamCushion = new THREE.MeshStandardMaterial({ color: 0xfbf6ea, roughness: 0.9 });
  addFoundationPlinth(m, 3.45, 2.75, 0.14, snowMat);
  const floor = new THREE.Mesh(createRoundedBoxGeo(3.2, 0.1, 2.5, 0.02, 1), warmFloor);
  floor.position.set(0, 0.18, 0);
  m.add(floor);
  const beamLen = 4.25;
  const peakY = 3.92;
  [-1.12, 1.12].forEach((bz) => {
    [-1, 1].forEach((side) => {
      const rafter = new THREE.Mesh(createRoundedBoxGeo(0.16, beamLen, 0.16, 0.02, 1), oakWood);
      rafter.position.set(side * 0.84, peakY * 0.52, bz);
      rafter.rotation.z = side * 0.42;
      rafter.castShadow = true;
      m.add(rafter);
      if (bz > 0) {
        const snowEdge = new THREE.Mesh(createRoundedBoxGeo(0.2, beamLen * 0.94, 0.2, 0.05, 2), snowMat);
        snowEdge.position.set(side * 0.88, peakY * 0.54 + 0.08, bz + 0.06);
        snowEdge.rotation.z = side * 0.42;
        m.add(snowEdge);
      }
    });
  });
  [-1, 1].forEach((side) => {
    const roofGlass = new THREE.Mesh(new THREE.PlaneGeometry(2.32, beamLen * 0.96), glassMat);
    roofGlass.position.set(side * 0.84, peakY * 0.52, 0);
    roofGlass.rotation.y = side * (Math.PI / 2);
    roofGlass.rotation.x = 0.42;
    m.add(roofGlass);
  });
  const hatch = new THREE.Mesh(createRoundedBoxGeo(1.05, 0.08, 1.15, 0.02, 1), oakWood);
  hatch.position.set(-0.32, peakY + 0.34, 0.1);
  hatch.rotation.z = 0.52;
  m.add(hatch);
  addRecessedDoor(m, { x: 0, y: 0.22, z: 1.14, w: 0.84, h: 1.56, doorMat: oakWood, frameMat: oakWood, glassTop: true });
  const wreath = createHoundstoothWreath({ scale: 1.35 });
  wreath.position.set(0, 2.48, 1.24);
  m.add(wreath);
  const paperStar = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.22, 0),
    new THREE.MeshStandardMaterial({ color: 0xfff4c8, emissive: 0xffcc52, emissiveIntensity: 2.0 })
  );
  paperStar.position.set(-0.35, 2.75, 0.15);
  const warmCoreLight = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0xffe494, emissive: 0xffb838, emissiveIntensity: 1.8, transparent: true, opacity: 0.72 })
  );
  warmCoreLight.position.set(0, 1.25, -0.15);
  const stove = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.56, 0.42, 0.03, 1), new THREE.MeshStandardMaterial({ color: 0x2c3038, roughness: 0.5, metalness: 0.6 }));
  stove.position.set(0.75, 0.52, 0.25);
  const kettle = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), creamCushion);
  kettle.position.set(0.75, 0.9, 0.25);
  const benchBase = new THREE.Mesh(createRoundedBoxGeo(0.78, 0.34, 0.42, 0.03, 1), darkWood);
  benchBase.position.set(-0.88, 0.36, 1.32);
  const benchPad = new THREE.Mesh(createRoundedBoxGeo(0.72, 0.12, 0.38, 0.03, 2), creamCushion);
  benchPad.position.set(-0.88, 0.56, 1.32);
  m.add(paperStar, warmCoreLight, stove, kettle, benchBase, benchPad);
  for (let row = 0; row < 3; row++) {
    for (let k = 0; k < 3 - row; k++) {
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.32, 8), darkWood);
      log.rotation.x = Math.PI / 2;
      log.position.set(0.72 + (k - (2 - row) * 0.5) * 0.12, 0.28 + row * 0.1, 1.32);
      m.add(log);
    }
  }
  [[-1.85, 0.1, 1.65], [1.88, 0.1, 2.35]].forEach(([tx, tz, th]) => {
    const pCone = new THREE.Mesh(new THREE.ConeGeometry(th * 0.32, th, 10), snowMat);
    pCone.position.set(tx, th * 0.5 + 0.15, tz);
    m.add(pCone);
  });
  if (haloTexture) {
    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd678, transparent: true, opacity: 0.58, depthWrite: false })
    );
    glow.scale.set(2.8, 2.8, 1);
    glow.position.set(0, 1.45, 0.65);
    m.add(glow);
  }
  tagInteractive(m, {
    type: 'decorToast',
    message: '⛺ 玻璃三角 A 字圣诞木屋：积雪木梁、开启天窗、透明玻璃内暖光星灯与柴火炉灶！'
  });
  return { w, mesh: m };
}
  return { createSemperoperDresden, createGrandBudapestHotel, createParisianBoulangerie, createChristmasCinema, createFlowerTruckCafe, createLibrairieDesReves, createMadamMalkins, createEeylopsOwlEmporium, createMagicalMenagerie, createGlassDomeGardenPavilion, createFrenchPergolaTerrace, createMinModGlasshouseCafe, createSnowdropGothicCottage, createMagicCoffeeShop, createAutumnPorchHouse, createBlueRoofFrenchChateau, createAFrameGlassChalet };
})();
const __mod_16 = (() => {
const { createCandyStripeTexture, createSparklingSnowTexture } = __mod_1;
const { createFairyPineTree, mergeStaticMeshes, tagEditable, tagInteractive } = __mod_3;
const { createGabriadzeClockTower } = __mod_17;
const { createGothicChurchTower } = __mod_18;
const {
  createAFrameGlassChalet,
  createAutumnPorchHouse,
  createBlueRoofFrenchChateau,
  createChristmasCinema,
  createEeylopsOwlEmporium,
  createFlowerTruckCafe,
  createFrenchPergolaTerrace,
  createGlassDomeGardenPavilion,
  createGrandBudapestHotel,
  createLibrairieDesReves,
  createMadamMalkins,
  createMagicCoffeeShop,
  createMagicalMenagerie,
  createMinModGlasshouseCafe,
  createParisianBoulangerie,
  createSnowdropGothicCottage
} = __mod_19;
function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}
function createMasonryTexture(baseHex, mortarHex, rows = 12, cols = 6) {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = mortarHex;
  ctx.fillRect(0, 0, 256, 256);
  const rh = 256 / rows;
  const cw = 256 / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      ctx.fillStyle = baseHex;
      ctx.fillRect(col * cw + off + 2, r * rh + 2, cw - 4, rh - 4);
      const v = ((r * 13 + col * 7) % 5) * 0.045;
      ctx.fillStyle = `rgba(0,0,0,${v})`;
      ctx.fillRect(col * cw + off + 2, r * rh + 2, cw - 4, rh - 4);
      ctx.fillStyle = 'rgba(255,255,255,0.06)';
      ctx.fillRect(col * cw + off + 2, r * rh + 2, cw - 4, 3);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createClapboardTexture(baseHex, lineHex) {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    ctx.fillStyle = lineHex;
    ctx.fillRect(0, y, 256, 3);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fillRect(0, y + 3, 256, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createShingleTexture(baseHex, lineHex) {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  const rows = 10;
  const cols = 8;
  const rh = 256 / rows;
  const cw = 256 / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let col = -1; col <= cols; col++) {
      ctx.fillStyle = `rgba(0,0,0,${((r * 5 + col * 3) % 4) * 0.05})`;
      ctx.fillRect(col * cw + off + 1, r * rh + 1, cw - 2, rh - 2);
      ctx.strokeStyle = lineHex;
      ctx.lineWidth = 2.5;
      ctx.strokeRect(col * cw + off + 1, r * rh + 1, cw - 2, rh - 2);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createRichWindowTexture(variant = 'curtain') {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 160);
  g.addColorStop(0, '#fffde6');
  g.addColorStop(0.52, '#ffd978');
  g.addColorStop(1, '#e68c2e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  if (variant === 'curtain') {
    ctx.fillStyle = 'rgba(138, 36, 42, 0.55)';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(84, 0);
    ctx.quadraticCurveTo(44, 120, 22, 256);
    ctx.lineTo(0, 256);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(256, 0);
    ctx.lineTo(172, 0);
    ctx.quadraticCurveTo(212, 120, 234, 256);
    ctx.lineTo(256, 256);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fff5d0';
    ctx.fillRect(118, 170, 20, 68);
  } else if (variant === 'bakery') {
    ctx.fillStyle = '#5c3118';
    ctx.fillRect(12, 130, 232, 10);
    ctx.fillRect(12, 210, 232, 12);
    [54, 128, 202].forEach((cx) => {
      ctx.fillStyle = '#c94c38';
      ctx.fillRect(cx - 22, 102, 44, 28);
      ctx.fillStyle = '#fff5e4';
      ctx.fillRect(cx - 24, 96, 48, 9);
      ctx.fillStyle = '#8c4420';
      ctx.beginPath();
      ctx.arc(cx, 190, 22, Math.PI, 0);
      ctx.fill();
    });
  } else if (variant === 'wreath') {
    ctx.strokeStyle = '#1d693a';
    ctx.lineWidth = 26;
    ctx.beginPath();
    ctx.arc(128, 128, 56, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#cf2430';
    ctx.beginPath();
    ctx.arc(128, 74, 16, 0, Math.PI * 2);
    ctx.fill();
  } else if (variant === 'tree') {
    ctx.fillStyle = 'rgba(34, 96, 54, 0.72)';
    ctx.beginPath();
    ctx.moveTo(128, 42);
    ctx.lineTo(66, 224);
    ctx.lineTo(190, 224);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffe56b';
    [
      [128, 52], [112, 118], [146, 132], [96, 182], [156, 190]
    ].forEach(([sx, sy]) => {
      ctx.beginPath();
      ctx.arc(sx, sy, 8, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (variant === 'toys') {
    ctx.fillStyle = '#b52832';
    ctx.fillRect(34, 162, 54, 58);
    ctx.fillStyle = '#26694a';
    ctx.fillRect(102, 146, 56, 74);
    ctx.fillStyle = '#38629c';
    ctx.fillRect(172, 168, 48, 52);
    ctx.fillStyle = '#ffd564';
    ctx.fillRect(58, 162, 8, 58);
    ctx.fillRect(126, 146, 8, 74);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
function createClockFaceTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fff9e6';
  ctx.beginPath();
  ctx.arc(128, 128, 118, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#c49032';
  ctx.lineWidth = 14;
  ctx.stroke();
  ctx.fillStyle = '#2b2016';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.beginPath();
    ctx.arc(128 + Math.cos(a) * 90, 128 + Math.sin(a) * 90, i % 3 === 0 ? 7 : 4, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
/**
 * Handcrafted, High-Detail ("堆料拉满") 2-Row European Christmas Village:
 * - EXACT edge-to-edge arc placement: ZERO overlapping, ZERO merging between ANY buildings!
 * - FRONT ROW (Image 2): ALL 8 distinct townhouses connected continuously shoulder-to-shoulder!
 * - REAR ROW (Image 3): ALL 8 distinct elevated townhouses + Left Stone Clock Tower +
 *   Right Round Stone Lantern Watchtower connected cleanly shoulder-to-shoulder on the snow slope!
 */
function createEuropeanStreetArc(haloTexture) {
  const group = new THREE.Group();
  const animatedRefs = { clockMinuteHand: null, clockHourHand: null };
  const snowTex = createSparklingSnowTexture();
  const snowMat = new THREE.MeshStandardMaterial({ map: snowTex, color: 0xf4f9ff, roughness: 0.48, metalness: 0.06 });
  const icicleMat = new THREE.MeshStandardMaterial({
    color: 0xdff2ff,
    emissive: 0x6ba6d9,
    emissiveIntensity: 0.25,
    roughness: 0.12,
    metalness: 0.2,
    transparent: true,
    opacity: 0.78
  });
  const creamTrimMat = new THREE.MeshStandardMaterial({ color: 0xfff4e2, roughness: 0.65 });
  const darkOakMat = new THREE.MeshStandardMaterial({ color: 0x422414, roughness: 0.82 });
  const warmOakMat = new THREE.MeshStandardMaterial({ color: 0x6b3b20, roughness: 0.78 });
  const stoneQuoinMat = new THREE.MeshStandardMaterial({ color: 0xc2b6a4, roughness: 0.86 });
  const cotswoldStoneMat = new THREE.MeshStandardMaterial({
    map: createMasonryTexture('#9c8c78', '#5e5346', 14, 6),
    roughness: 0.88
  });
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x1b202e, metalness: 0.72, roughness: 0.34 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd564, metalness: 0.8, roughness: 0.22 });
  const hollyMat = new THREE.MeshStandardMaterial({ color: 0x1a6336, roughness: 0.78 });
  const crimsonMat = new THREE.MeshStandardMaterial({ color: 0xc4222c, roughness: 0.45 });
  const redAwningMat = new THREE.MeshStandardMaterial({
    map: createCandyStripeTexture('#a8202a', '#fff6e8'),
    roughness: 0.65
  });
  const greenAwningMat = new THREE.MeshStandardMaterial({
    map: createCandyStripeTexture('#1d5c42', '#fff6e8'),
    roughness: 0.65
  });
  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xfff2ba,
    emissive: 0xffc64a,
    emissiveIntensity: 2.2
  });
  const winMats = {};
  ['curtain', 'bakery', 'wreath', 'tree', 'toys'].forEach((k) => {
    const tex = createRichWindowTexture(k);
    winMats[k] = new THREE.MeshStandardMaterial({
      map: tex,
      emissive: 0xffc458,
      emissiveMap: tex,
      emissiveIntensity: 0.92,
      roughness: 0.2
    });
  });
  function addDetailedWindow(parent, {
    x, y, z, w = 0.72, h = 0.92, arched = false,
    variant = 'curtain', frameMat = creamTrimMat,
    flowerBox = false, shutterMat = null, mullions = true
  }) {
    const wg = new THREE.Group();
    wg.position.set(x, y, z);
    const pane = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.05), winMats[variant] || winMats.curtain);
    wg.add(pane);
    const ft = 0.055;
    const fL = new THREE.Mesh(new THREE.BoxGeometry(ft, h + ft, 0.085), frameMat);
    fL.position.x = -w / 2 - ft / 2;
    const fR = new THREE.Mesh(new THREE.BoxGeometry(ft, h + ft, 0.085), frameMat);
    fR.position.x = w / 2 + ft / 2;
    const fB = new THREE.Mesh(new THREE.BoxGeometry(w + ft * 2, ft, 0.09), frameMat);
    fB.position.y = -h / 2 - ft / 2;
    wg.add(fL, fR, fB);
    if (arched) {
      const archGlass = new THREE.Mesh(new THREE.CylinderGeometry(w / 2, w / 2, 0.05, 14, 1, false, 0, Math.PI), winMats[variant] || winMats.curtain);
      archGlass.rotation.z = Math.PI / 2;
      archGlass.rotation.y = Math.PI / 2;
      archGlass.position.y = h / 2;
      const archRim = new THREE.Mesh(new THREE.TorusGeometry(w / 2 + ft * 0.4, ft * 0.55, 6, 16, Math.PI), frameMat);
      archRim.position.set(0, h / 2, 0.02);
      wg.add(archGlass, archRim);
    } else {
      const fT = new THREE.Mesh(new THREE.BoxGeometry(w + ft * 2 + 0.06, ft * 1.3, 0.11), frameMat);
      fT.position.y = h / 2 + ft / 2;
      wg.add(fT);
    }
    if (mullions) {
      const mV = new THREE.Mesh(new THREE.BoxGeometry(0.032, h, 0.075), frameMat);
      const mH = new THREE.Mesh(new THREE.BoxGeometry(w, 0.032, 0.075), frameMat);
      wg.add(mV, mH);
    }
    const sill = new THREE.Mesh(new THREE.BoxGeometry(w + 0.22, 0.07, 0.18), stoneQuoinMat);
    sill.position.set(0, -h / 2 - 0.06, 0.05);
    wg.add(sill);
    if (shutterMat) {
      [-1, 1].forEach((s) => {
        const sh = new THREE.Mesh(new THREE.BoxGeometry(w * 0.34, h, 0.05), shutterMat);
        sh.position.set(s * (w / 2 + w * 0.22), 0, 0.03);
        wg.add(sh);
      });
    }
    if (flowerBox) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, 0.14, 0.2), darkOakMat);
      box.position.set(0, -h / 2 - 0.12, 0.11);
      wg.add(box);
      for (let i = 0; i < 4; i++) {
        const bx = -w * 0.36 + (i / 3) * w * 0.72;
        const bush = new THREE.Mesh(new THREE.SphereGeometry(0.085, 7, 6), hollyMat);
        bush.position.set(bx, -h / 2 - 0.02, 0.13);
        wg.add(bush);
        if (i % 2 === 0) {
          const berry = new THREE.Mesh(new THREE.SphereGeometry(0.026, 5, 5), crimsonMat);
          berry.position.set(bx + 0.02, -h / 2 + 0.02, 0.2);
          wg.add(berry);
        }
      }
    }
    parent.add(wg);
  }
  function addDetailedDoor(parent, { x, y, z, w = 0.72, h = 1.24, doorMat = warmOakMat, archMat = creamTrimMat }) {
    const dg = new THREE.Group();
    dg.position.set(x, y, z);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(w + 0.16, h + 0.1, 0.12), archMat);
    frame.position.y = h / 2;
    const leaf = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.14), doorMat);
    leaf.position.y = h / 2;
    const glass = new THREE.Mesh(new THREE.BoxGeometry(w * 0.56, h * 0.4, 0.16), winMats.curtain);
    glass.position.y = h * 0.68;
    const step = new THREE.Mesh(new THREE.BoxGeometry(w + 0.32, 0.1, 0.34), stoneQuoinMat);
    step.position.set(0, 0.05, 0.15);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), goldMat);
    knob.position.set(w * 0.34, h * 0.46, 0.1);
    const sconce = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), bulbMat);
    sconce.position.set(w / 2 + 0.14, h * 0.86, 0.12);
    dg.add(frame, leaf, glass, step, knob, sconce);
    parent.add(dg);
  }
  function addIronBalcony(parent, w, y, z) {
    const bg = new THREE.Group();
    bg.position.set(0, y, z);
    const slab = new THREE.Mesh(new THREE.BoxGeometry(w, 0.08, 0.38), darkOakMat);
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(w, 0.045, 0.045), ironMat);
    topRail.position.set(0, 0.38, 0.16);
    bg.add(slab, topRail);
    const spindles = Math.max(5, Math.round(w * 3.5));
    for (let i = 0; i <= spindles; i++) {
      const sx = -w / 2 + 0.06 + (i / spindles) * (w - 0.12);
      const sp = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.36, 5), ironMat);
      sp.position.set(sx, 0.19, 0.16);
      bg.add(sp);
    }
    parent.add(bg);
  }
  function addGarland(parent, x1, x2, y, z, bowCenter = false) {
    const pts = [];
    for (let i = 0; i <= 8; i++) {
      const t = i / 8;
      const px = x1 + (x2 - x1) * t;
      const py = y - Math.sin(t * Math.PI) * 0.1;
      pts.push(new THREE.Vector3(px, py, z));
      if (i > 0 && i < 8) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.036, 6, 6), bulbMat);
        b.position.set(px, py - 0.03, z + 0.06);
        parent.add(b);
      }
    }
    parent.add(
      new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.065, 6, false), hollyMat)
    );
    if (bowCenter) {
      const bow = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.15, 0.08), crimsonMat);
      bow.position.set((x1 + x2) / 2, y - 0.06, z + 0.08);
      parent.add(bow);
    }
  }
  function addCleanSnowGable(parent, w, topY, gh, d, gableMat, roofMat, timber = false) {
    const sh = new THREE.Shape();
    sh.moveTo(-w / 2, 0);
    sh.lineTo(0, gh);
    sh.lineTo(w / 2, 0);
    sh.closePath();
    const gGeo = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false });
    gGeo.translate(0, 0, -d / 2);
    const gable = new THREE.Mesh(gGeo, gableMat);
    gable.position.y = topY;
    parent.add(gable);
    const halfSpan = w / 2 + 0.03;
    const slopeLen = Math.hypot(halfSpan, gh + 0.06);
    const slopeAng = Math.atan2(gh, halfSpan);
    [-1, 1].forEach((s) => {
      const roof = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.14, d + 0.36), roofMat);
      roof.position.set(s * (halfSpan / 2), topY + gh / 2 + 0.05, 0);
      roof.rotation.z = s * -slopeAng;
      roof.castShadow = true;
      const snowCap = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.18, d + 0.42), snowMat);
      snowCap.position.set(s * (halfSpan / 2), topY + gh / 2 + 0.18, 0);
      snowCap.rotation.z = s * -slopeAng;
      parent.add(roof, snowCap);
    });
    const ridge = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, d + 0.4, 8), snowMat);
    ridge.rotation.x = Math.PI / 2;
    ridge.position.set(0, topY + gh + 0.2, 0);
    parent.add(ridge);
    for (let i = 0; i < 6; i++) {
      const ix = -w * 0.42 + (i / 5) * w * 0.84;
      const ic = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.14 + (i % 2) * 0.07, 5), icicleMat);
      ic.rotation.x = Math.PI;
      ic.position.set(ix, topY - 0.05, d / 2 + 0.18);
      parent.add(ic);
    }
    if (timber) {
      const baseBeam = new THREE.Mesh(new THREE.BoxGeometry(w, 0.09, 0.08), darkOakMat);
      baseBeam.position.set(0, topY + 0.04, d / 2 + 0.03);
      const centerPost = new THREE.Mesh(new THREE.BoxGeometry(0.09, gh * 0.9, 0.08), darkOakMat);
      centerPost.position.set(0, topY + gh * 0.45, d / 2 + 0.03);
      parent.add(baseBeam, centerPost);
      [-1, 1].forEach((s) => {
        const brace = new THREE.Mesh(new THREE.BoxGeometry(0.075, gh * 0.82, 0.08), darkOakMat);
        brace.position.set(s * w * 0.22, topY + gh * 0.35, d / 2 + 0.03);
        brace.rotation.z = s * 0.48;
        parent.add(brace);
      });
    }
  }
  function addCornerQuoins(parent, w, h, d) {
    const count = Math.max(4, Math.floor(h / 0.55));
    for (let i = 0; i < count; i++) {
      const qy = 0.28 + i * (h / count);
      const qw = i % 2 === 0 ? 0.24 : 0.15;
      [-1, 1].forEach((s) => {
        const q = new THREE.Mesh(new THREE.BoxGeometry(qw, 0.22, 0.14), stoneQuoinMat);
        q.position.set(s * (w / 2 - qw / 2 + 0.02), qy, d / 2 + 0.01);
        parent.add(q);
      });
    }
  }
  function placeContinuousArcRow(buildings, { radius, centerZ, yBase = 0, gap = 0.08, centerAisleGap = 0 }) {
    const rInner = radius - 1.35;
    const midIdx = Math.floor(buildings.length / 2);
    const totalArc =
      buildings.reduce((sum, b) => sum + b.w + gap, -gap) + (centerAisleGap > 0 ? centerAisleGap - gap : 0);
    const totalAngle = totalArc / rInner;
    let curAngle = Math.PI / 2 + totalAngle / 2;
    buildings.forEach((b, idx) => {
      if (!b.mesh.userData.editable) {
        const msg = b.mesh.userData.interactive?.message || b.mesh.userData.interactive?.label || `🏠 欧式建筑 #${idx + 1}`;
        const shortName = msg.split('：')[0].split('（')[0].trim();
        tagEditable(b.mesh, shortName);
      }
      if (centerAisleGap > 0 && idx === midIdx) {
        curAngle -= (centerAisleGap - gap) / rInner;
      }
      const halfAng = b.w / (2 * rInner);
      const midAng = curAngle - halfAng;
      const x = Math.cos(midAng) * radius;
      const z = centerZ - Math.sin(midAng) * radius;
      b.mesh.position.set(x, yBase, z);
      b.mesh.rotation.y = Math.atan2(-x, -(z - centerZ));
      group.add(b.mesh);
      curAngle -= (b.w + gap) / rInner;
    });
  }
  const frontRow = [];
  frontRow.push(createFlowerTruckCafe(haloTexture));
  frontRow.push(createLibrairieDesReves(haloTexture));
  frontRow.push(createMadamMalkins(haloTexture));
  frontRow.push(createEeylopsOwlEmporium(haloTexture));
  frontRow.push(createMagicalMenagerie(haloTexture));
  frontRow.push(createGlassDomeGardenPavilion(haloTexture));
  frontRow.push(createChristmasCinema(haloTexture));
  frontRow.push(createParisianBoulangerie(haloTexture));
  placeContinuousArcRow(frontRow, { radius: 15.8, centerZ: 3.0, yBase: 0, gap: 0.08, centerAisleGap: 4.55 });
  const rearRow = [];
  rearRow.push(createFrenchPergolaTerrace(haloTexture));
  rearRow.push(createMinModGlasshouseCafe(haloTexture));
  rearRow.push(createSnowdropGothicCottage(haloTexture));
  rearRow.push(createMagicCoffeeShop(haloTexture));
  rearRow.push(createAutumnPorchHouse(haloTexture));
  rearRow.push(createGrandBudapestHotel(haloTexture));
  rearRow.push(createAFrameGlassChalet(haloTexture));
  rearRow.push(createBlueRoofFrenchChateau(haloTexture));
  const gothicChurch = createGothicChurchTower(haloTexture);
  rearRow.push({ w: 3.1, mesh: gothicChurch.mesh });
  placeContinuousArcRow(rearRow, { radius: 24.4, centerZ: 5.4, yBase: 2.45, gap: 0.18 });
  const lampCoords = [
    [-11.2, -3.4],
    [-7.2, -6.6],
    [-2.5, -8.8],
    [2.5, -8.8],
    [7.2, -6.6],
    [11.2, -3.4]
  ];
  const lampTops = [];
  lampCoords.forEach(([lx, lz], idx) => {
    const lamp = new THREE.Group();
    lamp.position.set(lx, 0, lz);
    tagEditable(lamp, `🏮 欧式街角路灯 #${idx + 1}`);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.09, 2.85, 10), ironMat);
    post.position.y = 1.42;
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), bulbMat);
    head.position.y = 2.95;
    lamp.add(post, head);
    if (idx % 2 === 1) {
      const pt = new THREE.PointLight(0xffcf78, 2.6, 13, 1.5);
      pt.position.y = 2.95;
      lamp.add(pt);
    }
    if (haloTexture) {
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: haloTexture,
          color: 0xffd785,
          transparent: true,
          opacity: 0.58,
          depthWrite: false
        })
      );
      halo.scale.set(1.9, 1.9, 1);
      halo.position.y = 2.95;
      lamp.add(halo);
    }
    group.add(lamp);
    lampTops.push(new THREE.Vector3(lx, 2.85, lz));
  });
  for (let i = 0; i < lampTops.length - 1; i++) {
    const p1 = lampTops[i];
    const p2 = lampTops[i + 1];
    const pts = [];
    for (let k = 0; k <= 8; k++) {
      const t = k / 8;
      const p = new THREE.Vector3().lerpVectors(p1, p2, t);
      p.y -= Math.sin(t * Math.PI) * 0.34;
      pts.push(p);
      if (k > 0 && k < 8) {
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.048, 6, 6), bulbMat);
        b.position.copy(p);
        group.add(b);
      }
    }
    group.add(
      new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 12, 0.012, 5, false), ironMat)
    );
  }
  const skylineCedars = [
    [-20.2, -11.4, 0.6, 6.8],
    [-18.4, -12.6, 0.7, 3.8],
    [-17.2, -11.2, 0.6, 2.2],
    [-16.4, -19.0, 2.55, 8.2],
    [-14.6, -20.2, 2.75, 4.6],
    [-11.4, -24.2, 3.6, 8.8],
    [-4.2, -25.2, 3.9, 6.2],
    [4.4, -25.0, 3.9, 8.6],
    [6.4, -24.4, 3.7, 4.4],
    [11.8, -24.0, 3.6, 8.0],
    [16.6, -19.2, 2.55, 7.6],
    [18.6, -11.8, 0.6, 6.6],
    [20.2, -10.8, 0.6, 3.1]
  ];
  skylineCedars.forEach(([tx, tz, ty, th], idx) => {
    const radRatio = 0.25 + (idx % 3) * 0.045;
    const cedar = createFairyPineTree({ height: th, radius: th * radRatio, layers: th > 5.5 ? 5 : 3 });
    cedar.position.set(tx, ty, tz);
    tagEditable(cedar, `🌲 后排天际线雪松 #${idx + 1}`);
    group.add(cedar);
  });
  mergeStaticMeshes(group, [
    ...gothicChurch.animatedObjects,
    animatedRefs.clockMinuteHand,
    animatedRefs.clockHourHand
  ]);
  function update(dt, elapsed) {
    gothicChurch.update(dt, elapsed);
    if (animatedRefs.clockMinuteHand) {
      animatedRefs.clockMinuteHand.rotation.z = -elapsed * 0.35;
    }
    if (animatedRefs.clockHourHand) {
      animatedRefs.clockHourHand.rotation.z = -elapsed * 0.05;
    }
  }
  return {
    group,
    triggerClockChime: () => false,
    triggerGothicChurchChime: gothicChurch.triggerChimeShow,
    update
  };
}
  return { createEuropeanStreetArc };
})();
const __mod_20 = (() => {
/**
 * Interactive 3D Free Builder / Decoration Mode Controller:
 *  - Select any tagged `userData.editable` building, tree, plant, lamp, or indoor furniture
 *  - Drag freely on XZ plane or along dedicated X (red) / Y (green) / Z (blue) 3D gizmo axes
 *  - Rotate (X/Y/Z in degrees to 2 decimal places), Mirror (X / Z flip), and Reset
 *  - Elastic spring bounce animation on BOTH selection AND placement!
 *  - Full Undo history stack (button + Ctrl/Cmd+Z)
 *  - Draggable floating inspector panel with exact 2-decimal-place numeric inputs
 */
function createSceneBuilder({
  scene,
  camera,
  renderer,
  controls,
  getActiveTargets,
  showToast
}) {
  let enabled = false;
  let selectedObj = null;
  let dragMode = null; // null | 'xz' | 'x' | 'y' | 'z' | 'free' | 'scale' | 'rotX' | 'rotY' | 'rotZ'
  let dragChanged = false;
  let dragStartSnapshot = null;
  const LAYOUT_STORAGE_KEY = 'christmas_town_builder_layout_v1';
  const editableKeyMap = new WeakMap();
  let savedLayoutCache = {};
  function loadLayoutMapFromStorage() {
    try {
      const raw = localStorage.getItem(LAYOUT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {
    }
    return {};
  }
  function flushLayoutToStorage() {
    try {
      localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(savedLayoutCache));
    } catch {
    }
  }
  function assignEditableKeys() {
    const counts = new Map();
    scene.traverse((obj) => {
      if (obj.userData && obj.userData.editable) {
        const baseName = String(obj.userData.editable.name || 'obj').trim();
        const c = (counts.get(baseName) || 0) + 1;
        counts.set(baseName, c);
        const key = c === 1 ? baseName : `${baseName}#${c}`;
        editableKeyMap.set(obj, key);
      }
    });
  }
  function saveObjectTransform(obj) {
    if (!obj) return;
    let key = editableKeyMap.get(obj);
    if (!key) {
      assignEditableKeys();
      key = editableKeyMap.get(obj);
    }
    if (!key) return;
    const bs = obj.userData._builderBaseScale || obj.scale;
    const bc = ensureBoxConfig(obj);
    savedLayoutCache[key] = {
      pos: [Number(obj.position.x.toFixed(4)), Number(obj.position.y.toFixed(4)), Number(obj.position.z.toFixed(4))],
      rot: [Number(obj.rotation.x.toFixed(5)), Number(obj.rotation.y.toFixed(5)), Number(obj.rotation.z.toFixed(5))],
      scale: [Number(bs.x.toFixed(4)), Number(bs.y.toFixed(4)), Number(bs.z.toFixed(4))],
      boxRot: bc.rotOffset.map((v) => Number(v.toFixed(5))),
      boxSize: bc.sizeMult.map((v) => Number(v.toFixed(4))),
      forwardYaw: Number(bc.forwardYaw.toFixed(5))
    };
    flushLayoutToStorage();
  }
  function ensureBoxConfig(obj) {
    if (!obj.userData._builderBoxConfig) {
      obj.userData._builderBoxConfig = {
        rotOffset: [0, 0, 0],
        sizeMult: [1, 1, 1],
        forwardYaw: 0
      };
    }
    return obj.userData._builderBoxConfig;
  }
  function getLocalObjectBounds(obj) {
    if (localBoundsCache.has(obj)) return localBoundsCache.get(obj);
    const prevPos = obj.position.clone();
    const prevRot = obj.rotation.clone();
    const prevScale = obj.scale.clone();
    obj.position.set(0, 0, 0);
    obj.rotation.set(0, 0, 0);
    obj.scale.set(1, 1, 1);
    obj.updateMatrixWorld(true);
    const localBox = new THREE.Box3().setFromObject(obj);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    localBox.getSize(size);
    localBox.getCenter(center);
    obj.position.copy(prevPos);
    obj.rotation.copy(prevRot);
    obj.scale.copy(prevScale);
    obj.updateMatrixWorld(true);
    const res = {
      size: new THREE.Vector3(Math.max(size.x, 0.25), Math.max(size.y, 0.25), Math.max(size.z, 0.25)),
      center
    };
    localBoundsCache.set(obj, res);
    return res;
  }
  function restoreSavedLayout() {
    assignEditableKeys();
    savedLayoutCache = loadLayoutMapFromStorage();
    let restoredCount = 0;
    scene.traverse((obj) => {
      if (obj.userData && obj.userData.editable) {
        ensureBaseTransform(obj);
        const key = editableKeyMap.get(obj);
        const rec = key ? savedLayoutCache[key] : null;
        if (rec && Array.isArray(rec.pos) && Array.isArray(rec.rot) && Array.isArray(rec.scale)) {
          obj.position.set(rec.pos[0], rec.pos[1], rec.pos[2]);
          obj.rotation.set(rec.rot[0], rec.rot[1], rec.rot[2]);
          obj.userData._builderBaseScale = new THREE.Vector3(rec.scale[0], rec.scale[1], rec.scale[2]);
          obj.scale.copy(obj.userData._builderBaseScale);
          const bc = ensureBoxConfig(obj);
          if (Array.isArray(rec.boxRot)) bc.rotOffset = [...rec.boxRot];
          if (Array.isArray(rec.boxSize)) bc.sizeMult = [...rec.boxSize];
          if (typeof rec.forwardYaw === 'number') bc.forwardYaw = rec.forwardYaw;
          restoredCount++;
        }
      }
    });
    if (restoredCount > 0 && renderer.shadowMap.enabled) {
      renderer.shadowMap.needsUpdate = true;
    }
  }
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const dragPlane = new THREE.Plane();
  const dragHit = new THREE.Vector3();
  const dragOffset = new THREE.Vector3();
  const dragAxisDir = new THREE.Vector3();
  const dragAxisOrigin = new THREE.Vector3();
  const tmpBox = new THREE.Box3();
  const tmpWorldPos = new THREE.Vector3();
  const tmpWorldQuat = new THREE.Quaternion();
  const tmpWorldScale = new THREE.Vector3();
  const tmpSize = new THREE.Vector3();
  const tmpCenter = new THREE.Vector3();
  const tmpEuler = new THREE.Euler();
  const tmpQuatOff = new THREE.Quaternion();
  const localBoundsCache = new WeakMap();
  let gizmoDirty = true;
  let forwardIndicatorEnabled = false;
  const undoStack = [];
  const MAX_UNDO = 80;
  const initialTransforms = new WeakMap();
  const bounceMap = new Map();
  const gizmoRoot = new THREE.Group();
  gizmoRoot.visible = false;
  scene.add(gizmoRoot);
  const makeAxisArrow = (axis, colorHex, dirVec) => {
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      depthTest: false,
      transparent: true,
      opacity: 0.94
    });
    const shaftLen = 1.15;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, shaftLen, 10), mat);
    shaft.position.y = shaftLen / 2;
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 12), mat);
    head.position.y = shaftLen + 0.14;
    const hitCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, shaftLen + 0.35, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitCyl.position.y = (shaftLen + 0.35) / 2;
    [shaft, head, hitCyl].forEach((m) => {
      m.renderOrder = 999;
      m.userData.gizmoAxis = axis;
    });
    g.add(shaft, head, hitCyl);
    g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirVec.clone().normalize());
    return g;
  };
  const xArrow = makeAxisArrow('x', 0xff4d5a, new THREE.Vector3(1, 0, 0));
  const yArrow = makeAxisArrow('y', 0x3ee07a, new THREE.Vector3(0, 1, 0));
  const zArrow = makeAxisArrow('z', 0x4ca6ff, new THREE.Vector3(0, 0, 1));
  const centerOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 14, 12),
    new THREE.MeshBasicMaterial({ color: 0xffe482, depthTest: false })
  );
  centerOrb.renderOrder = 1000;
  centerOrb.userData.gizmoAxis = 'free';
  const centerHitOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 10, 8),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  centerHitOrb.userData.gizmoAxis = 'free';
  centerOrb.add(centerHitOrb);
  const selectRing = new THREE.Mesh(
    new THREE.RingGeometry(0.92, 1.06, 36),
    new THREE.MeshBasicMaterial({
      color: 0xffdc70,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
      depthTest: false
    })
  );
  selectRing.rotation.x = -Math.PI / 2;
  selectRing.renderOrder = 998;
  gizmoRoot.add(xArrow, yArrow, zArrow, centerOrb, selectRing);
  const rotGizmoRoot = new THREE.Group();
  rotGizmoRoot.visible = false;
  scene.add(rotGizmoRoot);
  const makeRotationRing = (rotAxisKey, colorHex, orientEuler) => {
    const wrap = new THREE.Group();
    const visMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.88,
      depthTest: false
    });
    const visRing = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.026, 10, 48), visMat);
    visRing.renderOrder = 999;
    visRing.userData.gizmoRotAxis = rotAxisKey;
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2;
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.058, 8, 8), visMat);
      bead.position.set(Math.cos(a), Math.sin(a), 0);
      bead.renderOrder = 1000;
      bead.userData.gizmoRotAxis = rotAxisKey;
      wrap.add(bead);
    }
    const hitRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.0, 0.14, 8, 32),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitRing.userData.gizmoRotAxis = rotAxisKey;
    wrap.add(visRing, hitRing);
    wrap.rotation.copy(orientEuler);
    wrap.userData.visMat = visMat;
    wrap.userData.baseColor = colorHex;
    return wrap;
  };
  const rotRingX = makeRotationRing('rotX', 0xff5263, new THREE.Euler(0, Math.PI / 2, 0));
  const rotRingY = makeRotationRing('rotY', 0x3ef082, new THREE.Euler(Math.PI / 2, 0, 0));
  const rotRingZ = makeRotationRing('rotZ', 0x4fb4ff, new THREE.Euler(0, 0, 0));
  rotGizmoRoot.add(rotRingX, rotRingY, rotRingZ);
  const rotRings = [rotRingX, rotRingY, rotRingZ];
  let rotStartAngle = 0;
  let rotStartValue = 0;
  const rotPlaneOrigin = new THREE.Vector3();
  const rotBasisU = new THREE.Vector3();
  const rotBasisV = new THREE.Vector3();
  const tmpRotVec = new THREE.Vector3();
  const bboxGroup = new THREE.Group();
  bboxGroup.visible = false;
  scene.add(bboxGroup);
  const forwardArrowGroup = new THREE.Group();
  forwardArrowGroup.visible = false;
  const fwdMat = new THREE.MeshBasicMaterial({ color: 0x38f2ff, depthTest: false, transparent: true, opacity: 0.96 });
  const fwdShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.45, 10), fwdMat);
  fwdShaft.rotation.x = Math.PI / 2;
  fwdShaft.position.z = 0.725;
  fwdShaft.renderOrder = 1002;
  const fwdHead = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.42, 12), fwdMat);
  fwdHead.rotation.x = Math.PI / 2;
  fwdHead.position.z = 1.62;
  fwdHead.renderOrder = 1002;
  const fwdRing = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.34, 24), fwdMat);
  fwdRing.rotation.x = -Math.PI / 2;
  fwdRing.renderOrder = 1002;
  forwardArrowGroup.add(fwdShaft, fwdHead, fwdRing);
  scene.add(forwardArrowGroup);
  const bboxWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)),
    new THREE.LineBasicMaterial({
      color: 0xffe07a,
      transparent: true,
      opacity: 0.88,
      depthTest: false
    })
  );
  bboxWire.renderOrder = 997;
  bboxGroup.add(bboxWire);
  const cornerMat = new THREE.MeshBasicMaterial({ color: 0xfff6d1, depthTest: false });
  const cornerHitMat = new THREE.MeshBasicMaterial({ visible: false });
  const cornerHandles = [];
  const cornerSigns = [
    [-0.5, -0.5, -0.5], [0.5, -0.5, -0.5], [-0.5, 0.5, -0.5], [0.5, 0.5, -0.5],
    [-0.5, -0.5, 0.5],  [0.5, -0.5, 0.5],  [-0.5, 0.5, 0.5],  [0.5, 0.5, 0.5]
  ];
  cornerSigns.forEach(([sx, sy, sz]) => {
    const cWrap = new THREE.Group();
    const vis = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.11), cornerMat);
    vis.renderOrder = 1001;
    vis.userData.gizmoCorner = true;
    const hit = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), cornerHitMat);
    hit.userData.gizmoCorner = true;
    cWrap.add(vis, hit);
    cWrap.userData.cornerSign = [sx, sy, sz];
    bboxGroup.add(cWrap);
    cornerHandles.push(cWrap);
  });
  let scaleStartY = 0;
  let scaleStartBase = new THREE.Vector3(1, 1, 1);
  const toggleBtn = document.getElementById('btn-builder-toggle');
  const panel = document.getElementById('builder-panel');
  const panelHeader = document.getElementById('builder-panel-header');
  const selectedNameEl = document.getElementById('builder-selected-name');
  const controlsWrap = document.getElementById('builder-controls-wrap');
  const emptyHintEl = document.getElementById('builder-empty-hint');
  const inputPX = document.getElementById('bld-px');
  const inputPY = document.getElementById('bld-py');
  const inputPZ = document.getElementById('bld-pz');
  const inputRX = document.getElementById('bld-rx');
  const inputRY = document.getElementById('bld-ry');
  const inputRZ = document.getElementById('bld-rz');
  const inputSX = document.getElementById('bld-sx');
  const inputSY = document.getElementById('bld-sy');
  const inputSZ = document.getElementById('bld-sz');
  const inputBRX = document.getElementById('bld-brx');
  const inputBRY = document.getElementById('bld-bry');
  const inputBRZ = document.getElementById('bld-brz');
  const inputBW = document.getElementById('bld-bw');
  const inputBH = document.getElementById('bld-bh');
  const inputBD = document.getElementById('bld-bd');
  const inputFwdYaw = document.getElementById('bld-fwd-yaw');
  const btnFwdToggle = document.getElementById('btn-forward-arrow-toggle');
  const btnFwdPanelToggle = document.getElementById('bld-fwd-toggle');
  const btnBoxAlignFwd = document.getElementById('bld-box-align-fwd');
  const btnRotMinus = document.getElementById('bld-rot-minus');
  const btnRotPlus = document.getElementById('bld-rot-plus');
  const btnRot90 = document.getElementById('bld-rot-90');
  const btnMirrorX = document.getElementById('bld-mirror-x');
  const btnMirrorZ = document.getElementById('bld-mirror-z');
  const btnUndo = document.getElementById('bld-undo');
  const btnReset = document.getElementById('bld-reset');
  const btnClose = document.getElementById('bld-close');
  if (panel && panelHeader) {
    let draggingPanel = false;
    let pOffX = 0;
    let pOffY = 0;
    panelHeader.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      draggingPanel = true;
      const rect = panel.getBoundingClientRect();
      pOffX = e.clientX - rect.left;
      pOffY = e.clientY - rect.top;
      panel.style.left = `${rect.left}px`;
      panel.style.top = `${rect.top}px`;
      panel.style.right = 'auto';
      panel.style.bottom = 'auto';
      panelHeader.setPointerCapture(e.pointerId);
      e.stopPropagation();
    });
    panelHeader.addEventListener('pointermove', (e) => {
      if (!draggingPanel) return;
      const maxX = Math.max(8, window.innerWidth - panel.offsetWidth - 8);
      const maxY = Math.max(8, window.innerHeight - panel.offsetHeight - 8);
      const nx = THREE.MathUtils.clamp(e.clientX - pOffX, 8, maxX);
      const ny = THREE.MathUtils.clamp(e.clientY - pOffY, 8, maxY);
      panel.style.left = `${nx}px`;
      panel.style.top = `${ny}px`;
    });
    panelHeader.addEventListener('pointerup', (e) => {
      if (!draggingPanel) return;
      draggingPanel = false;
      try {
        panelHeader.releasePointerCapture(e.pointerId);
      } catch {
      }
    });
  }
  function ensureBaseTransform(obj) {
    if (!obj.userData._builderBaseScale) {
      obj.userData._builderBaseScale = obj.scale.clone();
    }
    if (!initialTransforms.has(obj)) {
      initialTransforms.set(obj, {
        pos: obj.position.clone(),
        rot: obj.rotation.clone(),
        scale: obj.userData._builderBaseScale.clone()
      });
    }
  }
  function makeSnapshot(obj) {
    ensureBaseTransform(obj);
    return {
      obj,
      pos: obj.position.clone(),
      rot: obj.rotation.clone(),
      scale: obj.userData._builderBaseScale.clone()
    };
  }
  function pushUndo(snapshot) {
    if (!snapshot) return;
    undoStack.push(snapshot);
    if (undoStack.length > MAX_UNDO) undoStack.shift();
    updateUndoButton();
  }
  function updateUndoButton() {
    if (!btnUndo) return;
    btnUndo.disabled = undoStack.length === 0;
    btnUndo.textContent = undoStack.length > 0 ? `↩ 撤回 (${undoStack.length})` : '↩ 撤回';
  }
  function playElasticBounce(obj, type = 'select') {
    if (!obj) return;
    ensureBaseTransform(obj);
    bounceMap.set(obj, {
      type,
      elapsed: 0,
      duration: type === 'place' ? 0.54 : 0.46
    });
  }
  function syncGizmoToSelected() {
    if (!enabled || !selectedObj) {
      gizmoRoot.visible = false;
      rotGizmoRoot.visible = false;
      bboxGroup.visible = false;
      forwardArrowGroup.visible = false;
      gizmoDirty = false;
      return;
    }
    selectedObj.updateMatrixWorld(true);
    selectedObj.getWorldPosition(tmpWorldPos);
    selectedObj.getWorldQuaternion(tmpWorldQuat);
    selectedObj.getWorldScale(tmpWorldScale);
    const lb = getLocalObjectBounds(selectedObj);
    const bc = ensureBoxConfig(selectedObj);
    const bw = Math.max(0.25, lb.size.x * Math.abs(tmpWorldScale.x) * bc.sizeMult[0]);
    const bh = Math.max(0.25, lb.size.y * Math.abs(tmpWorldScale.y) * bc.sizeMult[1]);
    const bd = Math.max(0.25, lb.size.z * Math.abs(tmpWorldScale.z) * bc.sizeMult[2]);
    tmpCenter.copy(lb.center).multiply(tmpWorldScale).applyQuaternion(tmpWorldQuat).add(tmpWorldPos);
    const maxDim = Math.max(bw, bh, bd, 1.2);
    const gizmoScale = THREE.MathUtils.clamp(maxDim * 0.34, 0.72, 2.4);
    gizmoRoot.visible = true;
    gizmoRoot.position.set(tmpWorldPos.x, tmpWorldPos.y + 0.08, tmpWorldPos.z);
    xArrow.scale.setScalar(gizmoScale);
    yArrow.scale.setScalar(gizmoScale);
    zArrow.scale.setScalar(gizmoScale);
    centerOrb.scale.setScalar(gizmoScale);
    const ringRadius = THREE.MathUtils.clamp(Math.max(bw, bd) * 0.56, 0.55, 3.2);
    selectRing.scale.setScalar(ringRadius);
    const rotRadius = THREE.MathUtils.clamp(maxDim * 0.62, 0.72, 3.8);
    rotGizmoRoot.visible = true;
    rotGizmoRoot.position.copy(tmpCenter);
    rotGizmoRoot.scale.setScalar(rotRadius);
    tmpEuler.set(bc.rotOffset[0], bc.rotOffset[1], bc.rotOffset[2]);
    tmpQuatOff.setFromEuler(tmpEuler);
    bboxGroup.visible = true;
    bboxGroup.position.copy(tmpCenter);
    bboxGroup.quaternion.copy(tmpWorldQuat).multiply(tmpQuatOff);
    bboxWire.scale.set(bw, bh, bd);
    const cornerVisualScale = THREE.MathUtils.clamp(maxDim * 0.22, 0.65, 1.85);
    for (const cWrap of cornerHandles) {
      const [sx, sy, sz] = cWrap.userData.cornerSign;
      cWrap.position.set(sx * bw, sy * bh, sz * bd);
      cWrap.scale.setScalar(cornerVisualScale);
    }
    if (forwardIndicatorEnabled) {
      forwardArrowGroup.visible = true;
      forwardArrowGroup.position.copy(tmpCenter);
      tmpEuler.set(0, bc.forwardYaw, 0);
      tmpQuatOff.setFromEuler(tmpEuler);
      forwardArrowGroup.quaternion.copy(tmpWorldQuat).multiply(tmpQuatOff);
      forwardArrowGroup.scale.setScalar(THREE.MathUtils.clamp(maxDim * 0.42, 0.75, 2.5));
    } else {
      forwardArrowGroup.visible = false;
    }
    gizmoDirty = false;
  }
  function syncPanelInputs() {
    if (!panel) return;
    updateUndoButton();
    if (!selectedObj) {
      if (selectedNameEl) selectedNameEl.textContent = '未选中物体';
      if (controlsWrap) controlsWrap.classList.add('hidden');
      if (emptyHintEl) emptyHintEl.classList.remove('hidden');
      return;
    }
    if (selectedNameEl) {
      selectedNameEl.textContent = selectedObj.userData.editable?.name || '装饰物体';
    }
    if (controlsWrap) controlsWrap.classList.remove('hidden');
    if (emptyHintEl) emptyHintEl.classList.add('hidden');
    const activeEl = document.activeElement;
    if (inputPX && activeEl !== inputPX) inputPX.value = selectedObj.position.x.toFixed(2);
    if (inputPY && activeEl !== inputPY) inputPY.value = selectedObj.position.y.toFixed(2);
    if (inputPZ && activeEl !== inputPZ) inputPZ.value = selectedObj.position.z.toFixed(2);
    const radToDeg = 180 / Math.PI;
    if (inputRX && activeEl !== inputRX) inputRX.value = (selectedObj.rotation.x * radToDeg).toFixed(2);
    if (inputRY && activeEl !== inputRY) inputRY.value = (selectedObj.rotation.y * radToDeg).toFixed(2);
    if (inputRZ && activeEl !== inputRZ) inputRZ.value = (selectedObj.rotation.z * radToDeg).toFixed(2);
    const bs = selectedObj.userData._builderBaseScale || selectedObj.scale;
    if (inputSX && activeEl !== inputSX) inputSX.value = bs.x.toFixed(2);
    if (inputSY && activeEl !== inputSY) inputSY.value = bs.y.toFixed(2);
    if (inputSZ && activeEl !== inputSZ) inputSZ.value = bs.z.toFixed(2);
    const bc = ensureBoxConfig(selectedObj);
    const lb = getLocalObjectBounds(selectedObj);
    if (inputBRX && activeEl !== inputBRX) inputBRX.value = (bc.rotOffset[0] * radToDeg).toFixed(1);
    if (inputBRY && activeEl !== inputBRY) inputBRY.value = (bc.rotOffset[1] * radToDeg).toFixed(1);
    if (inputBRZ && activeEl !== inputBRZ) inputBRZ.value = (bc.rotOffset[2] * radToDeg).toFixed(1);
    if (inputBW && activeEl !== inputBW) inputBW.value = (lb.size.x * Math.abs(bs.x) * bc.sizeMult[0]).toFixed(2);
    if (inputBH && activeEl !== inputBH) inputBH.value = (lb.size.y * Math.abs(bs.y) * bc.sizeMult[1]).toFixed(2);
    if (inputBD && activeEl !== inputBD) inputBD.value = (lb.size.z * Math.abs(bs.z) * bc.sizeMult[2]).toFixed(2);
    if (inputFwdYaw && activeEl !== inputFwdYaw) inputFwdYaw.value = (bc.forwardYaw * radToDeg).toFixed(1);
  }
  function selectObject(obj) {
    selectedObj = obj || null;
    if (selectedObj) {
      ensureBaseTransform(selectedObj);
      playElasticBounce(selectedObj, 'select');
    }
    syncGizmoToSelected();
    syncPanelInputs();
  }
  function setEnabled(flag) {
    enabled = Boolean(flag);
    if (toggleBtn) toggleBtn.classList.toggle('active', enabled);
    if (panel) panel.classList.toggle('hidden', !enabled);
    if (!enabled) {
      dragMode = null;
      selectedObj = null;
      gizmoRoot.visible = false;
      rotGizmoRoot.visible = false;
      bboxGroup.visible = false;
      forwardArrowGroup.visible = false;
      controls.enabled = true;
    } else {
      syncGizmoToSelected();
      syncPanelInputs();
      if (showToast) {
        showToast('🛠️ 自由布置模式已开启：单击选中物体，拖箭头移动、拖红绿蓝三色圆环自由旋转、拖角点缩放，所有改动实时自动保存！', 4600);
      }
    }
  }
  function undo() {
    if (undoStack.length === 0) return;
    const snap = undoStack.pop();
    if (!snap || !snap.obj) return;
    snap.obj.position.copy(snap.pos);
    snap.obj.rotation.copy(snap.rot);
    snap.obj.userData._builderBaseScale = snap.scale.clone();
    snap.obj.scale.copy(snap.scale);
    selectedObj = snap.obj;
    playElasticBounce(snap.obj, 'place');
    saveObjectTransform(snap.obj);
    syncGizmoToSelected();
    syncPanelInputs();
    if (showToast) showToast('↩ 已撤回上一步摆放操作并同步保存', 1800);
  }
  function mirrorAxis(axis) {
    if (!selectedObj) return;
    pushUndo(makeSnapshot(selectedObj));
    const bs = selectedObj.userData._builderBaseScale;
    bs[axis] *= -1;
    selectedObj.scale.copy(bs);
    playElasticBounce(selectedObj, 'place');
    saveObjectTransform(selectedObj);
    syncGizmoToSelected();
    syncPanelInputs();
  }
  function rotateByY(degDelta) {
    if (!selectedObj) return;
    pushUndo(makeSnapshot(selectedObj));
    selectedObj.rotation.y += THREE.MathUtils.degToRad(degDelta);
    playElasticBounce(selectedObj, 'place');
    saveObjectTransform(selectedObj);
    syncGizmoToSelected();
    syncPanelInputs();
  }
  function resetSelected() {
    if (!selectedObj) return;
    const init = initialTransforms.get(selectedObj);
    if (!init) return;
    pushUndo(makeSnapshot(selectedObj));
    selectedObj.position.copy(init.pos);
    selectedObj.rotation.copy(init.rot);
    selectedObj.userData._builderBaseScale = init.scale.clone();
    selectedObj.scale.copy(init.scale);
    playElasticBounce(selectedObj, 'place');
    const key = editableKeyMap.get(selectedObj);
    if (key && savedLayoutCache[key]) {
      delete savedLayoutCache[key];
      flushLayoutToStorage();
    }
    syncGizmoToSelected();
    syncPanelInputs();
    if (showToast) showToast('🎯 已复原该物体的初始位置与角度', 2000);
  }
  if (toggleBtn) toggleBtn.addEventListener('click', () => setEnabled(!enabled));
  if (btnClose) btnClose.addEventListener('click', () => setEnabled(false));
  if (btnUndo) btnUndo.addEventListener('click', () => undo());
  if (btnReset) btnReset.addEventListener('click', () => resetSelected());
  if (btnMirrorX) btnMirrorX.addEventListener('click', () => mirrorAxis('x'));
  if (btnMirrorZ) btnMirrorZ.addEventListener('click', () => mirrorAxis('z'));
  if (btnRotMinus) btnRotMinus.addEventListener('click', () => rotateByY(-15));
  if (btnRotPlus) btnRotPlus.addEventListener('click', () => rotateByY(15));
  if (btnRot90) btnRot90.addEventListener('click', () => rotateByY(90));
  function bindNumericInput(el, applyFn) {
    if (!el) return;
    let preEditSnap = null;
    el.addEventListener('focus', () => {
      if (selectedObj) preEditSnap = makeSnapshot(selectedObj);
    });
    el.addEventListener('input', () => {
      if (!selectedObj) return;
      const val = parseFloat(el.value);
      if (Number.isNaN(val)) return;
      applyFn(selectedObj, val);
      saveObjectTransform(selectedObj);
      syncGizmoToSelected();
    });
    el.addEventListener('change', () => {
      if (!selectedObj) return;
      const val = parseFloat(el.value);
      if (!Number.isNaN(val)) {
        if (preEditSnap) {
          pushUndo(preEditSnap);
          preEditSnap = null;
        }
        applyFn(selectedObj, val);
        el.value = val.toFixed(2);
        saveObjectTransform(selectedObj);
        playElasticBounce(selectedObj, 'place');
        syncGizmoToSelected();
      }
    });
  }
  bindNumericInput(inputPX, (obj, v) => { obj.position.x = v; });
  bindNumericInput(inputPY, (obj, v) => { obj.position.y = v; });
  bindNumericInput(inputPZ, (obj, v) => { obj.position.z = v; });
  bindNumericInput(inputRX, (obj, v) => { obj.rotation.x = THREE.MathUtils.degToRad(v); });
  bindNumericInput(inputRY, (obj, v) => { obj.rotation.y = THREE.MathUtils.degToRad(v); });
  bindNumericInput(inputRZ, (obj, v) => { obj.rotation.z = THREE.MathUtils.degToRad(v); });
  bindNumericInput(inputSX, (obj, v) => {
    ensureBaseTransform(obj);
    const clamped = Math.abs(v) < 0.05 ? (v < 0 ? -0.05 : 0.05) : THREE.MathUtils.clamp(v, -5, 5);
    obj.userData._builderBaseScale.x = clamped;
    obj.scale.x = clamped;
  });
  bindNumericInput(inputSY, (obj, v) => {
    ensureBaseTransform(obj);
    const clamped = Math.abs(v) < 0.05 ? (v < 0 ? -0.05 : 0.05) : THREE.MathUtils.clamp(v, -5, 5);
    obj.userData._builderBaseScale.y = clamped;
    obj.scale.y = clamped;
  });
  bindNumericInput(inputSZ, (obj, v) => {
    ensureBaseTransform(obj);
    const clamped = Math.abs(v) < 0.05 ? (v < 0 ? -0.05 : 0.05) : THREE.MathUtils.clamp(v, -5, 5);
    obj.userData._builderBaseScale.z = clamped;
    obj.scale.z = clamped;
  });
  bindNumericInput(inputBRX, (obj, v) => { ensureBoxConfig(obj).rotOffset[0] = THREE.MathUtils.degToRad(v); });
  bindNumericInput(inputBRY, (obj, v) => { ensureBoxConfig(obj).rotOffset[1] = THREE.MathUtils.degToRad(v); });
  bindNumericInput(inputBRZ, (obj, v) => { ensureBoxConfig(obj).rotOffset[2] = THREE.MathUtils.degToRad(v); });
  bindNumericInput(inputBW, (obj, v) => {
    const lb = getLocalObjectBounds(obj);
    const bs = obj.userData._builderBaseScale || obj.scale;
    ensureBoxConfig(obj).sizeMult[0] = THREE.MathUtils.clamp(v / Math.max(0.1, lb.size.x * Math.abs(bs.x)), 0.15, 6);
  });
  bindNumericInput(inputBH, (obj, v) => {
    const lb = getLocalObjectBounds(obj);
    const bs = obj.userData._builderBaseScale || obj.scale;
    ensureBoxConfig(obj).sizeMult[1] = THREE.MathUtils.clamp(v / Math.max(0.1, lb.size.y * Math.abs(bs.y)), 0.15, 6);
  });
  bindNumericInput(inputBD, (obj, v) => {
    const lb = getLocalObjectBounds(obj);
    const bs = obj.userData._builderBaseScale || obj.scale;
    ensureBoxConfig(obj).sizeMult[2] = THREE.MathUtils.clamp(v / Math.max(0.1, lb.size.z * Math.abs(bs.z)), 0.15, 6);
  });
  bindNumericInput(inputFwdYaw, (obj, v) => { ensureBoxConfig(obj).forwardYaw = THREE.MathUtils.degToRad(v); });
  function setForwardIndicator(flag) {
    forwardIndicatorEnabled = Boolean(flag);
    if (btnFwdToggle) btnFwdToggle.classList.toggle('active', forwardIndicatorEnabled);
    if (btnFwdPanelToggle) btnFwdPanelToggle.classList.toggle('active', forwardIndicatorEnabled);
    if (forwardIndicatorEnabled && !enabled) setEnabled(true);
    syncGizmoToSelected();
    if (showToast) {
      showToast(
        forwardIndicatorEnabled
          ? '🧭 正面方向指向标已开启：选中任意物体可查看并调节青色正面箭头与选中框朝向！'
          : '🧭 已隐藏正面方向指向标',
        2600
      );
    }
  }
  if (btnFwdToggle) btnFwdToggle.addEventListener('click', () => setForwardIndicator(!forwardIndicatorEnabled));
  if (btnFwdPanelToggle) btnFwdPanelToggle.addEventListener('click', () => setForwardIndicator(!forwardIndicatorEnabled));
  if (btnBoxAlignFwd) {
    btnBoxAlignFwd.addEventListener('click', () => {
      if (!selectedObj) return;
      const bc = ensureBoxConfig(selectedObj);
      bc.rotOffset[1] = bc.forwardYaw;
      saveObjectTransform(selectedObj);
      syncGizmoToSelected();
      syncPanelInputs();
      if (showToast) showToast('📐 选中框方向已精准对齐物体正面指向标！', 2200);
    });
  }
  window.addEventListener('keydown', (e) => {
    if (!enabled) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
      e.preventDefault();
      undo();
    } else if (e.key === 'Escape') {
      selectObject(null);
    }
  });
  function updatePointer(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }
  function findEditableRoot(obj) {
    let cur = obj;
    while (cur) {
      if (cur.userData && cur.userData.editable) return cur;
      cur = cur.parent;
    }
    return null;
  }
  function beginAxisDrag(axis, obj) {
    dragMode = axis;
    dragChanged = false;
    dragStartSnapshot = makeSnapshot(obj);
    controls.enabled = false;
    const worldPos = new THREE.Vector3();
    obj.getWorldPosition(worldPos);
    dragAxisOrigin.copy(worldPos);
    if (axis === 'free') {
      const camDir = new THREE.Vector3();
      camera.getWorldDirection(camDir);
      dragPlane.setFromNormalAndCoplanarPoint(camDir.negate(), worldPos);
      if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
        dragOffset.subVectors(worldPos, dragHit);
      }
    } else if (axis === 'xz') {
      dragPlane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0), worldPos);
      if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
        dragOffset.subVectors(worldPos, dragHit);
      }
    } else {
      if (axis === 'x') dragAxisDir.set(1, 0, 0);
      else if (axis === 'y') dragAxisDir.set(0, 1, 0);
      else dragAxisDir.set(0, 0, 1);
      const camDir = new THREE.Vector3();
      camera.getWorldDirection(camDir);
      const planeNorm = new THREE.Vector3()
        .crossVectors(dragAxisDir, camDir)
        .cross(dragAxisDir)
        .normalize();
      if (planeNorm.lengthSq() < 0.001) {
        planeNorm.set(0, 0, 1);
      }
      dragPlane.setFromNormalAndCoplanarPoint(planeNorm, worldPos);
      if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
        dragOffset.subVectors(worldPos, dragHit);
      }
    }
  }
  function beginRotationDrag(rotAxisKey, obj) {
    dragMode = rotAxisKey; // 'rotX' | 'rotY' | 'rotZ'
    dragChanged = false;
    dragStartSnapshot = makeSnapshot(obj);
    controls.enabled = false;
    rotPlaneOrigin.copy(rotGizmoRoot.position);
    let planeNormal;
    if (rotAxisKey === 'rotX') {
      planeNormal = new THREE.Vector3(1, 0, 0);
      rotBasisU.set(0, 1, 0);
      rotBasisV.set(0, 0, 1);
      rotStartValue = obj.rotation.x;
    } else if (rotAxisKey === 'rotY') {
      planeNormal = new THREE.Vector3(0, 1, 0);
      rotBasisU.set(1, 0, 0);
      rotBasisV.set(0, 0, -1);
      rotStartValue = obj.rotation.y;
    } else {
      planeNormal = new THREE.Vector3(0, 0, 1);
      rotBasisU.set(1, 0, 0);
      rotBasisV.set(0, 1, 0);
      rotStartValue = obj.rotation.z;
    }
    dragPlane.setFromNormalAndCoplanarPoint(planeNormal, rotPlaneOrigin);
    if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
      tmpRotVec.subVectors(dragHit, rotPlaneOrigin);
      rotStartAngle = Math.atan2(tmpRotVec.dot(rotBasisV), tmpRotVec.dot(rotBasisU));
    } else {
      rotStartAngle = 0;
    }
    rotRings.forEach((r) => {
      const isMe = r.children[0].userData.gizmoRotAxis === rotAxisKey;
      r.userData.visMat.opacity = isMe ? 1.0 : 0.28;
    });
  }
  function handlePointerDown(e) {
    if (!enabled) return false;
    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);
    if (selectedObj && gizmoRoot.visible) {
      const gizmoHits = raycaster.intersectObjects([xArrow, yArrow, zArrow, centerOrb], true);
      if (gizmoHits.length > 0) {
        const axis = gizmoHits[0].object.userData.gizmoAxis;
        if (axis) {
          beginAxisDrag(axis, selectedObj);
          return true;
        }
      }
      const rotHits = raycaster.intersectObjects(rotRings, true);
      if (rotHits.length > 0) {
        const rotAxis = rotHits[0].object.userData.gizmoRotAxis;
        if (rotAxis) {
          beginRotationDrag(rotAxis, selectedObj);
          return true;
        }
      }
      const cornerHits = raycaster.intersectObjects(cornerHandles, true);
      if (cornerHits.length > 0 && cornerHits[0].object.userData.gizmoCorner) {
        dragMode = 'scale';
        dragChanged = false;
        dragStartSnapshot = makeSnapshot(selectedObj);
        scaleStartY = e.clientY;
        scaleStartBase.copy(selectedObj.userData._builderBaseScale);
        controls.enabled = false;
        return true;
      }
    }
    const targets = getActiveTargets();
    const hits = raycaster.intersectObjects(targets, true);
    for (const h of hits) {
      const editable = findEditableRoot(h.object);
      if (editable) {
        const wasSame = editable === selectedObj;
        if (!wasSame) {
          selectObject(editable);
        } else {
          playElasticBounce(editable, 'select');
        }
        beginAxisDrag(e.shiftKey ? 'y' : 'xz', editable);
        return true;
      }
    }
    return false;
  }
  function handlePointerMove(e) {
    if (!enabled || !dragMode || !selectedObj) return false;
    if (dragMode === 'scale') {
      const dy = scaleStartY - e.clientY; // > 0 above horizontal line, < 0 below horizontal line
      const mult = THREE.MathUtils.clamp(Math.exp(dy * 0.0075), 0.15, 4.0);
      const bs = selectedObj.userData._builderBaseScale;
      bs.set(
        THREE.MathUtils.clamp(scaleStartBase.x * mult, -5, 5),
        THREE.MathUtils.clamp(scaleStartBase.y * mult, -5, 5),
        THREE.MathUtils.clamp(scaleStartBase.z * mult, -5, 5)
      );
      selectedObj.scale.copy(bs);
      dragChanged = true;
      syncGizmoToSelected();
      syncPanelInputs();
      return true;
    }
    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);
    if (dragMode === 'rotX' || dragMode === 'rotY' || dragMode === 'rotZ') {
      if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
        tmpRotVec.subVectors(dragHit, rotPlaneOrigin);
        const curAngle = Math.atan2(tmpRotVec.dot(rotBasisV), tmpRotVec.dot(rotBasisU));
        const deltaAngle = curAngle - rotStartAngle;
        if (dragMode === 'rotX') selectedObj.rotation.x = rotStartValue + deltaAngle;
        else if (dragMode === 'rotY') selectedObj.rotation.y = rotStartValue + deltaAngle;
        else selectedObj.rotation.z = rotStartValue + deltaAngle;
        dragChanged = true;
        syncGizmoToSelected();
        syncPanelInputs();
      }
      return true;
    }
    if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
      const targetWorld = dragHit.clone().add(dragOffset);
      if (dragMode === 'x' || dragMode === 'y' || dragMode === 'z') {
        const delta = targetWorld.sub(dragAxisOrigin);
        const proj = delta.dot(dragAxisDir);
        targetWorld.copy(dragAxisOrigin).addScaledVector(dragAxisDir, proj);
      }
      if (selectedObj.parent) {
        selectedObj.parent.worldToLocal(targetWorld);
      }
      selectedObj.position.copy(targetWorld);
      dragChanged = true;
      syncGizmoToSelected();
      syncPanelInputs();
    }
    return true;
  }
  function handlePointerUp() {
    if (!enabled || !dragMode) return false;
    const obj = selectedObj;
    const didMove = dragChanged;
    const snap = dragStartSnapshot;
    dragMode = null;
    dragChanged = false;
    dragStartSnapshot = null;
    controls.enabled = true;
    rotRings.forEach((r) => {
      r.userData.visMat.opacity = 0.88;
    });
    if (obj && didMove) {
      pushUndo(snap);
      saveObjectTransform(obj);
      playElasticBounce(obj, 'place');
      syncGizmoToSelected();
      syncPanelInputs();
    }
    return true;
  }
  function update(dt, elapsed) {
    if (bounceMap.size > 0) {
      for (const [obj, anim] of bounceMap.entries()) {
        anim.elapsed += dt;
        const base = obj.userData._builderBaseScale || new THREE.Vector3(1, 1, 1);
        const t = Math.min(1, anim.elapsed / anim.duration);
        if (t >= 1) {
          obj.scale.copy(base);
          bounceMap.delete(obj);
        } else if (anim.type === 'place') {
          const decay = Math.exp(-6.2 * t);
          const wave = Math.sin(t * Math.PI * 3.5);
          const sy = 1 - decay * wave * 0.19;
          const sxz = 1 + decay * wave * 0.14;
          obj.scale.set(base.x * sxz, base.y * sy, base.z * sxz);
        } else {
          const decay = Math.exp(-6.8 * t);
          const wave = Math.sin(t * Math.PI * 3.2);
          const sy = 1 + decay * wave * 0.14;
          const sxz = 1 + decay * wave * 0.10;
          obj.scale.set(base.x * sxz, base.y * sy, base.z * sxz);
        }
      }
    }
    if (enabled && selectedObj && gizmoRoot.visible) {
      selectRing.material.opacity = 0.68 + Math.sin(elapsed * 4.5) * 0.22;
      if (!dragMode && (gizmoDirty || bounceMap.has(selectedObj))) {
        syncGizmoToSelected();
      }
    }
  }
  function exportLayoutData() {
    assignEditableKeys();
    const out = {};
    scene.traverse((obj) => {
      if (obj.userData && obj.userData.editable) {
        const key = editableKeyMap.get(obj);
        if (!key) return;
        const bs = obj.userData._builderBaseScale || obj.scale;
        const bc = ensureBoxConfig(obj);
        out[key] = {
          pos: [Number(obj.position.x.toFixed(4)), Number(obj.position.y.toFixed(4)), Number(obj.position.z.toFixed(4))],
          rot: [Number(obj.rotation.x.toFixed(5)), Number(obj.rotation.y.toFixed(5)), Number(obj.rotation.z.toFixed(5))],
          scale: [Number(bs.x.toFixed(4)), Number(bs.y.toFixed(4)), Number(bs.z.toFixed(4))],
          boxRot: bc.rotOffset.map((v) => Number(v.toFixed(5))),
          boxSize: bc.sizeMult.map((v) => Number(v.toFixed(4))),
          forwardYaw: Number(bc.forwardYaw.toFixed(5))
        };
      }
    });
    return out;
  }
  function importLayoutData(layoutMap) {
    assignEditableKeys();
    savedLayoutCache = layoutMap && typeof layoutMap === 'object' ? JSON.parse(JSON.stringify(layoutMap)) : {};
    scene.traverse((obj) => {
      if (obj.userData && obj.userData.editable) {
        ensureBaseTransform(obj);
        const key = editableKeyMap.get(obj);
        const rec = key ? savedLayoutCache[key] : null;
        if (rec && Array.isArray(rec.pos) && Array.isArray(rec.rot) && Array.isArray(rec.scale)) {
          obj.position.set(rec.pos[0], rec.pos[1], rec.pos[2]);
          obj.rotation.set(rec.rot[0], rec.rot[1], rec.rot[2]);
          obj.userData._builderBaseScale = new THREE.Vector3(rec.scale[0], rec.scale[1], rec.scale[2]);
          obj.scale.copy(obj.userData._builderBaseScale);
          const bc = ensureBoxConfig(obj);
          if (Array.isArray(rec.boxRot)) bc.rotOffset = [...rec.boxRot];
          if (Array.isArray(rec.boxSize)) bc.sizeMult = [...rec.boxSize];
          if (typeof rec.forwardYaw === 'number') bc.forwardYaw = rec.forwardYaw;
        } else {
          const init = initialTransforms.get(obj);
          if (init) {
            obj.position.copy(init.pos);
            obj.rotation.copy(init.rot);
            obj.userData._builderBaseScale = init.scale.clone();
            obj.scale.copy(init.scale);
          }
        }
      }
    });
    flushLayoutToStorage();
    syncGizmoToSelected();
    syncPanelInputs();
    if (renderer.shadowMap.enabled) renderer.shadowMap.needsUpdate = true;
  }
  function saveAllNow() {
    savedLayoutCache = exportLayoutData();
    flushLayoutToStorage();
  }
  restoreSavedLayout();
  return {
    isEnabled: () => enabled,
    isDragging: () => Boolean(dragMode),
    setEnabled,
    selectObject,
    undo,
    restoreSavedLayout,
    exportLayoutData,
    importLayoutData,
    saveAllNow,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    update
  };
}
  return { createSceneBuilder };
})();
const __mod_21 = (() => {
/**
 * High-Performance Interactive 3D Snow Mountain & Terrain Sculpting + Digging/Tunneling Engine:
 *  - Independent tool toggles: click any active tool (增高 / 凹陷 / 挖洞) again to pause sculpting
 *    and freely rotate/pan camera, OR right-click/Alt-drag/wheel anytime while sculpting!
 *  - 60 FPS Zero-Lag Architecture: O(1) bilinear ground height sampling (zero per-frame raycasts),
 *    throttled normal recomputation, incremental tunnel index updates & <0.5ms sparse Undo stack!
 *  - Height-Driven Rock Foundation Coloring + Physical Vertical Grounding for all houses/buildings
 *  - Export / Import API for Multi-Scheme Manager & Global Save
 */
function createTerrainSculptor({
  scene,
  camera,
  renderer,
  controls,
  sculptMeshes,
  getGroundableObjects,
  showToast
}) {
  const STORAGE_KEY = 'christmas_town_terrain_sculpt_v1';
  let enabled = false;
  let mode = 'raise'; // null (camera-only view mode) | 'raise' | 'lower' | 'dig'
  let brushRadius = 6.5;
  let brushStrength = 1.0;
  let brushSubdiv = 3; // 1..5
  let isSculpting = false;
  let activeHitMesh = null;
  let lastNormalUpdateTs = 0;
  let dirtyNormals = false;
  let cachedGroundables = null;
  const undoStack = [];
  const MAX_UNDO = 30;
  let currentStrokeUndo = null;
  const activeHitWorld = new THREE.Vector3();
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const tmpLocal = new THREE.Vector3();
  const tmpWorld = new THREE.Vector3();
  const objWorldPos = new THREE.Vector3();
  const tmpCol = new THREE.Color();
  const snowWhite = new THREE.Color(0xeef5ff);
  const lightRock = new THREE.Color(0x636e82);
  const darkRock = new THREE.Color(0x283042);
  const deepBasalt = new THREE.Color(0x131926);
  const pitShadow = new THREE.Color(0x0f1420);
  const meshRecords = sculptMeshes.map((mesh, mIdx) => {
    const geo = mesh.geometry;
    const posAttr = geo.attributes.position;
    let colAttr = geo.attributes.color;
    if (!colAttr) {
      const arr = new Float32Array(posAttr.count * 3);
      for (let i = 0; i < posAttr.count; i++) {
        arr[i * 3] = 0.935;
        arr[i * 3 + 1] = 0.962;
        arr[i * 3 + 2] = 1.0;
      }
      colAttr = new THREE.BufferAttribute(arr, 3);
      geo.setAttribute('color', colAttr);
    }
    const origY = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) origY[i] = posAttr.getY(i);
    const origColors = new Float32Array(colAttr.array);
    const origIndex = geo.index ? new Uint32Array(geo.index.array) : null;
    const holeMask = new Uint8Array(posAttr.count);
    const params = geo.parameters || {};
    return {
      mIdx,
      mesh,
      geo,
      posAttr,
      colAttr,
      origY,
      origColors,
      origIndex,
      holeMask,
      isGround: Boolean(mesh.userData.sculptableGround),
      segX: params.widthSegments || 120,
      segZ: params.heightSegments || 112,
      width: params.width || 156,
      depth: params.height || 146,
      zShift: mesh.userData.sculptableGround ? -16.0 : 0
    };
  });
  const groundRec = meshRecords.find((r) => r.isGround) || null;
  function sampleGroundHeightFast(worldX, worldZ) {
    if (!groundRec) return null;
    const u = (worldX + groundRec.width * 0.5) / groundRec.width;
    const v = (worldZ - groundRec.zShift + groundRec.depth * 0.5) / groundRec.depth;
    if (u < 0 || u > 1 || v < 0 || v > 1) return null;
    const cols = groundRec.segX + 1;
    const gx = Math.min(groundRec.segX - 1, Math.max(0, Math.floor(u * groundRec.segX)));
    const gz = Math.min(groundRec.segZ - 1, Math.max(0, Math.floor(v * groundRec.segZ)));
    const fx = u * groundRec.segX - gx;
    const fz = v * groundRec.segZ - gz;
    const i00 = gz * cols + gx;
    const i10 = i00 + 1;
    const i01 = i00 + cols;
    const i11 = i01 + 1;
    const y00 = groundRec.posAttr.getY(i00);
    const y10 = groundRec.posAttr.getY(i10);
    const y01 = groundRec.posAttr.getY(i01);
    const y11 = groundRec.posAttr.getY(i11);
    const y0 = y00 + (y10 - y00) * fx;
    const y1 = y01 + (y11 - y01) * fx;
    return y0 + (y1 - y0) * fz;
  }
  const brushGroup = new THREE.Group();
  brushGroup.visible = false;
  const outerRingMat = new THREE.MeshBasicMaterial({
    color: 0x3ef082,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.88,
    depthTest: false
  });
  const innerRingMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.55,
    depthTest: false
  });
  const outerRing = new THREE.Mesh(new THREE.RingGeometry(0.94, 1.0, 48), outerRingMat);
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.renderOrder = 1005;
  const innerRing = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.46, 36), innerRingMat);
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.renderOrder = 1005;
  const centerPin = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.8, 8), outerRingMat);
  centerPin.position.y = 0.9;
  centerPin.renderOrder = 1005;
  brushGroup.add(outerRing, innerRing, centerPin);
  scene.add(brushGroup);
  function syncBrushVisualColor() {
    if (!mode) {
      brushGroup.visible = false;
      return;
    }
    const col = mode === 'raise' ? 0x3ef082 : mode === 'lower' ? 0xffaa3b : 0xff4766;
    outerRingMat.color.setHex(col);
    outerRing.scale.setScalar(brushRadius);
    innerRing.scale.setScalar(brushRadius);
  }
  syncBrushVisualColor();
  function updateVertexRockColor(rec, vIdx, localPeakH) {
    const y = rec.posAttr.getY(vIdx);
    const baseY = rec.origY[vIdx];
    const delta = y - baseY;
    if (rec.holeMask[vIdx]) {
      tmpCol.copy(pitShadow);
    } else if (delta < -0.55) {
      const pitT = THREE.MathUtils.clamp((-delta - 0.55) / 2.8, 0, 1);
      tmpCol.setRGB(rec.origColors[vIdx * 3], rec.origColors[vIdx * 3 + 1], rec.origColors[vIdx * 3 + 2]).lerp(pitShadow, pitT * 0.88);
    } else if (rec.isGround) {
      if (y > 1.8 && localPeakH > 2.4) {
        const peakIntensity = THREE.MathUtils.clamp((localPeakH - 2.4) / 14.0, 0, 1);
        const relH = y / Math.max(2.5, localPeakH);
        const stoneCol = lightRock.clone().lerp(deepBasalt, peakIntensity);
        if (relH < 0.68) {
          const rockWeight = THREE.MathUtils.smoothstep(y, 1.8, 4.2) * (0.45 + peakIntensity * 0.55);
          tmpCol.copy(snowWhite).lerp(stoneCol, rockWeight);
        } else {
          const snowCapT = THREE.MathUtils.smoothstep(relH, 0.68, 0.88);
          tmpCol.copy(stoneCol).lerp(snowWhite, snowCapT);
        }
      } else {
        tmpCol.copy(snowWhite);
      }
    } else {
      const snowLine = 7.5;
      const rockCol = darkRock.clone().lerp(deepBasalt, THREE.MathUtils.clamp(localPeakH / 32, 0, 1));
      if (y > snowLine + 5.0) {
        tmpCol.copy(snowWhite);
      } else if (y > snowLine) {
        tmpCol.copy(rockCol).lerp(snowWhite, (y - snowLine) / 5.0);
      } else {
        tmpCol.copy(rockCol);
      }
    }
    rec.colAttr.setXYZ(vIdx, tmpCol.r, tmpCol.g, tmpCol.b);
  }
  function rebuildTunnelIndex(rec) {
    if (!rec.origIndex) return;
    const orig = rec.origIndex;
    const kept = [];
    for (let i = 0; i < orig.length; i += 3) {
      const a = orig[i];
      const b = orig[i + 1];
      const c = orig[i + 2];
      if (rec.holeMask[a] || rec.holeMask[b] || rec.holeMask[c]) continue;
      kept.push(a, b, c);
    }
    rec.geo.setIndex(kept);
  }
  function snapNearbyBuildingsToGround(centerWorld, radius) {
    if (!groundRec) return;
    if (!cachedGroundables && getGroundableObjects) {
      cachedGroundables = getGroundableObjects();
    }
    if (!cachedGroundables || cachedGroundables.length === 0) return;
    const checkR = radius + 4.5;
    for (const obj of cachedGroundables) {
      if (!obj || !obj.visible) continue;
      obj.getWorldPosition(objWorldPos);
      if (centerWorld) {
        const distXZ = Math.hypot(objWorldPos.x - centerWorld.x, objWorldPos.z - centerWorld.z);
        if (distXZ > checkR) continue;
      }
      const hC = sampleGroundHeightFast(objWorldPos.x, objWorldPos.z);
      if (hC === null) continue;
      const h1 = sampleGroundHeightFast(objWorldPos.x + 0.85, objWorldPos.z + 0.85) ?? hC;
      const h2 = sampleGroundHeightFast(objWorldPos.x - 0.85, objWorldPos.z + 0.85) ?? hC;
      const h3 = sampleGroundHeightFast(objWorldPos.x + 0.85, objWorldPos.z - 0.85) ?? hC;
      const h4 = sampleGroundHeightFast(objWorldPos.x - 0.85, objWorldPos.z - 0.85) ?? hC;
      const maxGroundY = Math.max(hC, h1, h2, h3, h4);
      tmpWorld.set(objWorldPos.x, maxGroundY, objWorldPos.z);
      if (obj.parent) obj.parent.worldToLocal(tmpWorld);
      obj.position.y = tmpWorld.y;
      obj.rotation.x = 0;
      obj.rotation.z = 0;
    }
  }
  function applySculptAt(worldPoint, dt) {
    if (!mode) return;
    const falloffExp = 1.15 + (brushSubdiv - 1) * 0.45;
    const stepDelta = brushStrength * Math.min(dt, 0.05) * (mode === 'dig' ? 6.8 : 5.2);
    let modifiedAny = false;
    const nowTs = performance.now();
    const shouldComputeNormals = nowTs - lastNormalUpdateTs > 68;
    for (const rec of meshRecords) {
      rec.mesh.updateMatrixWorld(true);
      tmpLocal.copy(worldPoint);
      rec.mesh.worldToLocal(tmpLocal);
      const rSq = brushRadius * brushRadius;
      const colorR2 = (brushRadius * 1.4) * (brushRadius * 1.4);
      let localMaxY = 0;
      let touchedCount = 0;
      let holeChanged = false;
      for (let i = 0; i < rec.posAttr.count; i++) {
        const vx = rec.posAttr.getX(i);
        const vz = rec.posAttr.getZ(i);
        const dx = vx - tmpLocal.x;
        const dz = vz - tmpLocal.z;
        const d2 = dx * dx + dz * dz;
        if (d2 > rSq) continue;
        const dist = Math.sqrt(d2);
        const t = 1 - dist / brushRadius;
        const weight = Math.pow(t, falloffExp);
        const oldY = rec.posAttr.getY(i);
        const oldHole = rec.holeMask[i];
        let vy = oldY;
        if (currentStrokeUndo) {
          const uk = `${rec.mIdx}:${i}`;
          if (!currentStrokeUndo.has(uk)) {
            currentStrokeUndo.set(uk, { mIdx: rec.mIdx, vIdx: i, prevY: oldY, prevHole: oldHole });
          }
        }
        if (mode === 'raise') {
          vy = Math.min(46, vy + stepDelta * weight);
          if (rec.holeMask[i] !== 0) {
            rec.holeMask[i] = 0;
            holeChanged = true;
          }
        } else if (mode === 'lower') {
          vy = Math.max(-8.5, vy - stepDelta * weight);
        } else if (mode === 'dig') {
          vy = Math.max(-12.0, vy - stepDelta * 1.35 * weight);
          const pierceThreshold = rec.isGround ? -3.4 : Math.min(rec.origY[i] - 4.2, 0.4);
          if (vy <= pierceThreshold && t > 0.32 && rec.holeMask[i] === 0) {
            rec.holeMask[i] = 1;
            holeChanged = true;
          }
        }
        rec.posAttr.setY(i, vy);
        if (vy > localMaxY) localMaxY = vy;
        touchedCount++;
      }
      if (touchedCount > 0) {
        modifiedAny = true;
        for (let i = 0; i < rec.posAttr.count; i++) {
          const dx = rec.posAttr.getX(i) - tmpLocal.x;
          const dz = rec.posAttr.getZ(i) - tmpLocal.z;
          if (dx * dx + dz * dz <= colorR2) {
            const y = rec.posAttr.getY(i);
            if (y > localMaxY) localMaxY = y;
          }
        }
        for (let i = 0; i < rec.posAttr.count; i++) {
          const dx = rec.posAttr.getX(i) - tmpLocal.x;
          const dz = rec.posAttr.getZ(i) - tmpLocal.z;
          if (dx * dx + dz * dz <= colorR2) {
            updateVertexRockColor(rec, i, localMaxY);
          }
        }
        rec.posAttr.needsUpdate = true;
        rec.colAttr.needsUpdate = true;
        if (shouldComputeNormals) {
          rec.geo.computeVertexNormals();
        } else {
          dirtyNormals = true;
        }
        if (holeChanged) {
          rebuildTunnelIndex(rec);
        }
      }
    }
    if (shouldComputeNormals && modifiedAny) {
      lastNormalUpdateTs = nowTs;
      dirtyNormals = false;
    }
    if (modifiedAny) {
      snapNearbyBuildingsToGround(worldPoint, brushRadius);
    }
  }
  function updateUndoBtnUI() {
    if (!btnUndo) return;
    btnUndo.disabled = undoStack.length === 0;
    btnUndo.textContent = undoStack.length > 0 ? `↩ 撤回 (${undoStack.length})` : '↩ 撤回';
  }
  function undoTerrain() {
    if (undoStack.length === 0) return;
    const stroke = undoStack.pop();
    const touchedRecs = new Set();
    const holeRecs = new Set();
    for (const item of stroke.values()) {
      const rec = meshRecords[item.mIdx];
      if (!rec) continue;
      rec.posAttr.setY(item.vIdx, item.prevY);
      if (rec.holeMask[item.vIdx] !== item.prevHole) {
        rec.holeMask[item.vIdx] = item.prevHole;
        holeRecs.add(rec);
      }
      updateVertexRockColor(rec, item.vIdx, Math.max(item.prevY, 3.0));
      touchedRecs.add(rec);
    }
    for (const rec of touchedRecs) {
      rec.posAttr.needsUpdate = true;
      rec.colAttr.needsUpdate = true;
      rec.geo.computeVertexNormals();
    }
    for (const rec of holeRecs) {
      rebuildTunnelIndex(rec);
    }
    snapNearbyBuildingsToGround(null, 999);
    if (renderer.shadowMap.enabled) renderer.shadowMap.needsUpdate = true;
    saveTerrainToStorage();
    updateUndoBtnUI();
    if (showToast) showToast('↩ 已秒速撤回上一步地形雕刻！', 1800);
  }
  function exportTerrainData() {
    return meshRecords.map((rec) => {
      const diffs = [];
      const holes = [];
      for (let i = 0; i < rec.posAttr.count; i++) {
        const dy = rec.posAttr.getY(i) - rec.origY[i];
        if (Math.abs(dy) > 0.02) {
          diffs.push(i, Number(rec.posAttr.getY(i).toFixed(3)));
        }
        if (rec.holeMask[i]) holes.push(i);
      }
      return { d: diffs, h: holes };
    });
  }
  function importTerrainData(payload, { silent = false } = {}) {
    for (const rec of meshRecords) {
      for (let i = 0; i < rec.posAttr.count; i++) {
        rec.posAttr.setY(i, rec.origY[i]);
        rec.holeMask[i] = 0;
      }
      rec.colAttr.array.set(rec.origColors);
      if (rec.origIndex) rec.geo.setIndex(Array.from(rec.origIndex));
    }
    if (Array.isArray(payload)) {
      payload.forEach((entry, idx) => {
        const rec = meshRecords[idx];
        if (!rec || !entry) return;
        let maxY = 0;
        let changed = false;
        let hasHoles = false;
        if (Array.isArray(entry.d)) {
          for (let k = 0; k < entry.d.length; k += 2) {
            const vIdx = entry.d[k];
            const valY = entry.d[k + 1];
            if (vIdx >= 0 && vIdx < rec.posAttr.count) {
              rec.posAttr.setY(vIdx, valY);
              if (valY > maxY) maxY = valY;
              changed = true;
            }
          }
        }
        if (Array.isArray(entry.h) && entry.h.length > 0) {
          for (const vIdx of entry.h) {
            if (vIdx >= 0 && vIdx < rec.holeMask.length) {
              rec.holeMask[vIdx] = 1;
              changed = true;
              hasHoles = true;
            }
          }
        }
        if (changed) {
          for (let i = 0; i < rec.posAttr.count; i++) {
            if (Math.abs(rec.posAttr.getY(i) - rec.origY[i]) > 0.02 || rec.holeMask[i]) {
              updateVertexRockColor(rec, i, maxY);
            }
          }
          if (hasHoles) rebuildTunnelIndex(rec);
        }
      });
    }
    for (const rec of meshRecords) {
      rec.posAttr.needsUpdate = true;
      rec.colAttr.needsUpdate = true;
      rec.geo.computeVertexNormals();
    }
    snapNearbyBuildingsToGround(null, 999);
    if (renderer.shadowMap.enabled) renderer.shadowMap.needsUpdate = true;
    if (!silent) saveTerrainToStorage();
  }
  function saveTerrainToStorage() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(exportTerrainData()));
    } catch {
    }
  }
  function restoreTerrainFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      importTerrainData(JSON.parse(raw), { silent: true });
    } catch {
    }
  }
  function resetTerrain() {
    undoStack.length = 0;
    updateUndoBtnUI();
    importTerrainData(null, { silent: true });
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
    }
    if (showToast) showToast('🔄 已复原所有雪山与地面初始地形！', 2200);
  }
  function updatePointer(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }
  function raycastTerrain(e) {
    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(sculptMeshes, false);
    if (hits.length > 0) {
      activeHitMesh = hits[0].object;
      activeHitWorld.copy(hits[0].point);
      brushGroup.visible = true;
      brushGroup.position.set(activeHitWorld.x, activeHitWorld.y + 0.14, activeHitWorld.z);
      return true;
    }
    return false;
  }
  function handlePointerDown(e) {
    if (!enabled || !mode || e.button !== 0 || e.altKey) return false;
    if (raycastTerrain(e)) {
      isSculpting = true;
      currentStrokeUndo = new Map();
      cachedGroundables = getGroundableObjects ? getGroundableObjects() : null;
      controls.enabled = false;
      applySculptAt(activeHitWorld, 0.032);
      return true;
    }
    return false;
  }
  function handlePointerMove(e) {
    if (!enabled || !mode) {
      brushGroup.visible = false;
      return false;
    }
    const hit = raycastTerrain(e);
    if (isSculpting && hit) {
      applySculptAt(activeHitWorld, 0.028);
      return true;
    }
    return isSculpting;
  }
  function handlePointerUp() {
    if (!enabled || !isSculpting) return false;
    isSculpting = false;
    activeHitMesh = null;
    controls.enabled = true;
    if (dirtyNormals) {
      for (const rec of meshRecords) rec.geo.computeVertexNormals();
      dirtyNormals = false;
    }
    if (currentStrokeUndo && currentStrokeUndo.size > 0) {
      undoStack.push(currentStrokeUndo);
      if (undoStack.length > MAX_UNDO) undoStack.shift();
      updateUndoBtnUI();
    }
    currentStrokeUndo = null;
    if (renderer.shadowMap.enabled) renderer.shadowMap.needsUpdate = true;
    saveTerrainToStorage();
    return true;
  }
  const toggleBtn = document.getElementById('btn-terrain-toggle');
  const panel = document.getElementById('terrain-panel');
  const panelHeader = document.getElementById('terrain-panel-header');
  const btnClose = document.getElementById('trn-close');
  const btnUndo = document.getElementById('trn-undo');
  const btnReset = document.getElementById('trn-reset');
  const btnViewSwitch = document.getElementById('trn-view-switch');
  const modeBtns = document.querySelectorAll('[data-trn-mode]');
  const sliderRadius = document.getElementById('trn-radius');
  const sliderStrength = document.getElementById('trn-strength');
  const sliderSubdiv = document.getElementById('trn-subdiv');
  const valRadius = document.getElementById('trn-val-radius');
  const valStrength = document.getElementById('trn-val-strength');
  const valSubdiv = document.getElementById('trn-val-subdiv');
  function syncModeButtonsUI() {
    modeBtns.forEach((b) => b.classList.toggle('active', b.dataset.trnMode === mode));
    if (btnViewSwitch) {
      btnViewSwitch.classList.toggle('active', mode === null);
      btnViewSwitch.textContent = mode === null ? '👁️ 自由视角中（点击下方工具雕刻）' : '👁️ 暂停雕刻 · 自由转视角';
    }
    syncBrushVisualColor();
  }
  function setEnabled(flag) {
    enabled = Boolean(flag);
    if (toggleBtn) toggleBtn.classList.toggle('active', enabled);
    if (panel) panel.classList.toggle('hidden', !enabled);
    if (!enabled) {
      isSculpting = false;
      brushGroup.visible = false;
      controls.enabled = true;
    } else {
      if (!mode) mode = 'raise';
      syncModeButtonsUI();
      updateUndoBtnUI();
      if (showToast) {
        showToast('⛰️ 地形雕刻已开启：再次点击已选工具名或右键拖动可随时切换视角！', 4200);
      }
    }
  }
  if (toggleBtn) toggleBtn.addEventListener('click', () => setEnabled(!enabled));
  if (btnClose) btnClose.addEventListener('click', () => setEnabled(false));
  if (btnUndo) btnUndo.addEventListener('click', () => undoTerrain());
  if (btnReset) btnReset.addEventListener('click', () => resetTerrain());
  if (btnViewSwitch) {
    btnViewSwitch.addEventListener('click', () => {
      mode = mode === null ? 'raise' : null;
      syncModeButtonsUI();
    });
  }
  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetMode = btn.dataset.trnMode;
      mode = mode === targetMode ? null : targetMode;
      syncModeButtonsUI();
      if (showToast) {
        showToast(
          mode === null
            ? '👁️ 已暂停雕刻，现在可自由拖动旋转/缩放视角（再点工具即可继续雕刻）'
            : `🖌️ 已切换为「${btn.textContent.trim()}」模式（右键拖动或再点工具名可随时转视角）`,
          2400
        );
      }
    });
  });
  if (sliderRadius) {
    sliderRadius.addEventListener('input', () => {
      brushRadius = parseFloat(sliderRadius.value) || 6.5;
      if (valRadius) valRadius.textContent = brushRadius.toFixed(1);
      syncBrushVisualColor();
    });
  }
  if (sliderStrength) {
    sliderStrength.addEventListener('input', () => {
      brushStrength = parseFloat(sliderStrength.value) || 1.0;
      if (valStrength) valStrength.textContent = `${brushStrength.toFixed(1)}×`;
    });
  }
  if (sliderSubdiv) {
    sliderSubdiv.addEventListener('input', () => {
      brushSubdiv = parseInt(sliderSubdiv.value, 10) || 3;
      if (valSubdiv) valSubdiv.textContent = `Lv.${brushSubdiv}`;
    });
  }
  if (panel && panelHeader) {
    let draggingPanel = false;
    let pOffX = 0;
    let pOffY = 0;
    panelHeader.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      draggingPanel = true;
      const rect = panel.getBoundingClientRect();
      pOffX = e.clientX - rect.left;
      pOffY = e.clientY - rect.top;
      panel.style.left = `${rect.left}px`;
      panel.style.top = `${rect.top}px`;
      panel.style.right = 'auto';
      panel.style.bottom = 'auto';
      panelHeader.setPointerCapture(e.pointerId);
      e.stopPropagation();
    });
    panelHeader.addEventListener('pointermove', (e) => {
      if (!draggingPanel) return;
      const nx = THREE.MathUtils.clamp(e.clientX - pOffX, 8, Math.max(8, window.innerWidth - panel.offsetWidth - 8));
      const ny = THREE.MathUtils.clamp(e.clientY - pOffY, 8, Math.max(8, window.innerHeight - panel.offsetHeight - 8));
      panel.style.left = `${nx}px`;
      panel.style.top = `${ny}px`;
    });
    panelHeader.addEventListener('pointerup', (e) => {
      if (!draggingPanel) return;
      draggingPanel = false;
      try {
        panelHeader.releasePointerCapture(e.pointerId);
      } catch {
      }
    });
  }
  function update(dt, elapsed) {
    if (enabled && mode && isSculpting && activeHitMesh) {
      applySculptAt(activeHitWorld, dt);
    }
    if (enabled && mode && brushGroup.visible) {
      outerRingMat.opacity = 0.72 + Math.sin(elapsed * 5.2) * 0.22;
    }
  }
  restoreTerrainFromStorage();
  return {
    isEnabled: () => enabled,
    isSculpting: () => isSculpting,
    setEnabled,
    undoTerrain,
    resetTerrain,
    exportTerrainData,
    importTerrainData,
    saveTerrainToStorage,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    update
  };
}
  return { createTerrainSculptor };
})();
const __mod_23 = (() => {
const {
  createOrganicLatheBody,
  createPlushFurMaterial,
  createSkinnedLimb,
  createTaperedCurveGeo,
  getSnowDustingMat
} = __mod_5;
/**
 * 18 Studio-Grade Playable Third-Person Avatars (5 Christmas + 13 Animal)
 * Upgraded per 11 Reference Images:
 *  - Harmonious seamless organic Lathe & Spine-Lofted torsos (ZERO disjointed sphere/stick gaps!)
 *  - Multi-layered soulful eyes (lash rim + colored iris + pupil + dual sparkle catchlights + brow pips)
 *  - Sculpted ω animal smiles, heart noses, creamy facial masks, and Image 4–11 velvet bow-bell capelets!
 */
const AVATAR_CATALOG = [
  { id: 'santa', category: 'christmas', name: 'Q萌圣诞老人', icon: '🎅', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '云朵白须、红鼻头、歪戴圣诞帽与金扣红袄' },
  { id: 'gingerbread', category: 'christmas', name: '圣诞帽姜饼人', icon: '🍪', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '圆润一体焦糖饼干、歪圣诞帽与翠绿领结' },
  { id: 'reindeer', category: 'christmas', name: '铃铛小驯鹿', icon: '🦌', rig: 'quadruped', naturalFly: true, interactStyle: 'noseNudge', desc: '天生会飞！奶白爱心脸、松枝鹿角与金铃红围脖' },
  { id: 'snowman', category: 'christmas', name: '格子围巾雪人', icon: '⛄', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '圆滚滚雪团子、红粉格纹围巾与歪圣诞帽' },
  { id: 'nutcracker', category: 'christmas', name: 'Q版胡桃夹子', icon: '💂', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '皇冠高帽、卷卷白发胡须与金肩章礼服' },
  { id: 'fox', category: 'animal', name: '红披肩小狐狸', icon: '🦊', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '水灵琥珀大眼、酒红金铃披肩、黑袜爪与蓬松白尖尾' },
  { id: 'squirrel', category: 'animal', name: '绿斗篷小松鼠', icon: '🐿️', rig: 'biped', naturalFly: false, interactStyle: 'wingHop', desc: '奶油鼓腮、森林绿金铃小斗篷与超大卷尾' },
  { id: 'bear', category: 'animal', name: '星星帽泰迪熊', icon: '🐻', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '泰迪卷毛、彩珠波点圣诞帽与双金星白绒领' },
  { id: 'hamster', category: 'animal', name: '金铃小仓鼠', icon: '🐹', rig: 'hamsterBall', naturalFly: false, interactStyle: 'ballBump', desc: '奶杏金丝熊配松枝金铃绿领结，滚动透明水晶球！' },
  { id: 'ferret', category: 'animal', name: '白绒小雪貂', icon: '🦡', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '修长流线纯白身姿、粉嫩小鼻与金铃红丝绒围脖' },
  { id: 'unicorn', category: 'animal', name: '星眸小独角兽', icon: '🦄', rig: 'quadruped', naturalFly: true, interactStyle: 'noseNudge', desc: '星空紫大眼、螺旋金角、奶白卷鬃与金铃红围脖' },
  { id: 'penguin', category: 'animal', name: '金铃小企鹅', icon: '🐧', rig: 'biped', naturalFly: false, interactStyle: 'wingHop', desc: '水滴圆肚皮、爱心白脸庞与金蝴蝶结松枝红围脖' },
  { id: 'cat', category: 'animal', name: '奶橘小猫咪', icon: '🐱', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '软糯奶橘毛绒、ω微笑嘴、金铃红围脖与翘尾' },
  { id: 'parrot', category: 'animal', name: '绯羽小鹦鹉', icon: '🦜', rig: 'bird', naturalFly: true, interactStyle: 'wingHop', desc: '翠绿绯红渐变羽翼，天生展翅自由翱翔' },
  { id: 'polarBear', category: 'animal', name: '雪绒小北极熊', icon: '🐻‍❄️', rig: 'biped', naturalFly: false, interactStyle: 'handReach', desc: '奶白圆润幼熊、冰蓝金铃披肩与黑亮鼻头' },
  { id: 'alaskan', category: 'animal', name: '阿拉斯加幼犬', icon: '🐺', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '黑白蓬松被毛、桃心白脸谱与金铃红围脖' },
  { id: 'samoyed', category: 'animal', name: '微笑萨摩耶', icon: '🐶', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '雪白蓬松微笑天使、酒红金铃披肩与云朵尾' },
  { id: 'doberman', category: 'animal', name: '俊朗小杜宾', icon: '🐕', rig: 'quadruped', naturalFly: false, interactStyle: 'pawTap', desc: '黑棕流线健美身姿、豆豆眉与金铃红围脖' }
];
const FLIGHT_PROPS = [
  { id: 'angelWings', name: '天使羽翼', icon: '🪽' },
  { id: 'jetpack', name: '喷射背包', icon: '🚀' },
  { id: 'glider', name: '圣诞滑翔翼', icon: '🪁' },
  { id: 'fairyWings', name: '星光蝶翼', icon: '✨' },
  { id: 'none', name: '无道具', icon: '🚫' }
];
function furMat(color, roughness = 0.88, extra = {}) {
  return createPlushFurMaterial(color, { roughness, ...extra });
}
function stdMat(color, roughness = 0.52, metalness = 0.08, extra = {}) {
  return new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
}
function addSoulfulEyes(parent, {
  xOff = 0.072,
  y = 0.025,
  z = 0.145,
  eyeR = 0.036,
  irisColor = 0x7c4218,
  blushColor = 0xff94a2,
  browColor = null,
  tiltY = 0.16
} = {}) {
  const lashMat = stdMat(0x160e12, 0.22, 0.1);
  const irisMat = stdMat(irisColor, 0.16, 0.12, { emissive: irisColor, emissiveIntensity: 0.18 });
  const pupilMat = stdMat(0x09070c, 0.06, 0.2);
  const specMat = stdMat(0xffffff, 0.04, 0, { emissive: 0xffffff, emissiveIntensity: 1.0 });
  const blushMat = blushColor ? stdMat(blushColor, 0.78, 0, { transparent: true, opacity: 0.48 }) : null;
  const browMat = browColor ? furMat(browColor, 0.88) : null;
  [-1, 1].forEach((s) => {
    const eyeGrp = new THREE.Group();
    eyeGrp.position.set(s * xOff, y, z);
    eyeGrp.rotation.y = s * tiltY;
    const base = new THREE.Mesh(new THREE.SphereGeometry(eyeR, 14, 12), lashMat);
    base.scale.set(0.96, 1.08, 0.62);
    const iris = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.86, 14, 12), irisMat);
    iris.scale.set(0.95, 1.02, 0.58);
    iris.position.set(0, -eyeR * 0.04, eyeR * 0.16);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.58, 12, 10), pupilMat);
    pupil.scale.set(0.95, 1.04, 0.55);
    pupil.position.set(0, 0.0, eyeR * 0.34);
    const glBig = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.29, 8, 8), specMat);
    glBig.position.set(s * eyeR * 0.24, eyeR * 0.30, eyeR * 0.58);
    const glSmall = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.14, 6, 6), specMat);
    glSmall.position.set(-s * eyeR * 0.24, -eyeR * 0.28, eyeR * 0.58);
    const lid = new THREE.Mesh(new THREE.TorusGeometry(eyeR * 0.94, eyeR * 0.11, 6, 14, Math.PI * 0.88), lashMat);
    lid.rotation.z = Math.PI * 0.06;
    lid.position.set(0, eyeR * 0.08, eyeR * 0.22);
    eyeGrp.add(base, iris, pupil, glBig, glSmall, lid);
    parent.add(eyeGrp);
    if (blushMat) {
      const cheek = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.82, 10, 8), blushMat);
      cheek.scale.set(1.32, 0.62, 0.32);
      cheek.position.set(s * (xOff + eyeR * 0.72), y - eyeR * 1.12, z - eyeR * 0.18);
      cheek.rotation.y = s * (tiltY + 0.15);
      parent.add(cheek);
    }
    if (browMat) {
      const brow = new THREE.Mesh(new THREE.SphereGeometry(eyeR * 0.34, 8, 6), browMat);
      brow.scale.set(1.25, 0.72, 0.6);
      brow.position.set(s * (xOff * 0.82), y + eyeR * 1.38, z - eyeR * 0.06);
      brow.rotation.z = -s * 0.22;
      parent.add(brow);
    }
  });
}
function addSnoutAndWSmile(parent, {
  y = -0.025,
  z = 0.165,
  noseR = 0.024,
  noseColor = 0x1c1416,
  mouthWidth = 0.026,
  mouthColor = 0x4a2c26
} = {}) {
  const noseMat = stdMat(noseColor, 0.24, 0.08);
  const lineMat = stdMat(mouthColor, 0.55);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(noseR, 12, 10), noseMat);
  nose.scale.set(1.24, 0.88, 0.92);
  nose.position.set(0, y + noseR * 0.55, z);
  parent.add(nose);
  [-1, 1].forEach((s) => {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(mouthWidth, 0.0055, 6, 12, Math.PI * 0.88), lineMat);
    arc.rotation.z = Math.PI * 1.06;
    arc.position.set(s * mouthWidth * 0.92, y - noseR * 0.25, z - 0.008);
    parent.add(arc);
  });
}
function buildFestiveBowCapelet({
  capeColor = 0x8a101c, // Deep crimson velvet or forest green 0x2f6b44
  topR = 0.14,
  botR = 0.26,
  height = 0.16,
  isCollarOnly = false,
  bowZ = 0.18,
  bowY = 0.0
} = {}) {
  const grp = new THREE.Group();
  const velvetMat = furMat(capeColor, 0.78);
  const goldSatin = stdMat(0xf0cb85, 0.28, 0.42);
  const goldMetal = stdMat(0xe5b548, 0.2, 0.88);
  const pineMat = furMat(0x235e36, 0.86);
  const berryMat = stdMat(0xc81928, 0.28);
  if (isCollarOnly) {
    const collar = new THREE.Mesh(new THREE.TorusGeometry(topR, 0.044, 12, 24), velvetMat);
    collar.rotation.x = Math.PI / 2;
    grp.add(collar);
  } else {
    const cape = new THREE.Mesh(new THREE.CylinderGeometry(topR, botR, height, 24, 1, false), velvetMat);
    cape.position.y = -height * 0.38;
    const collarRim = new THREE.Mesh(new THREE.TorusGeometry(topR * 1.02, 0.028, 10, 22), velvetMat);
    collarRim.rotation.x = Math.PI / 2;
    collarRim.position.y = height * 0.12;
    const goldHem = new THREE.Mesh(new THREE.TorusGeometry(botR * 0.99, 0.009, 6, 26), goldMetal);
    goldHem.rotation.x = Math.PI / 2;
    goldHem.position.y = -height * 0.86;
    grp.add(cape, collarRim, goldHem);
  }
  const bow = new THREE.Group();
  bow.position.set(0, bowY, bowZ);
  [-1, 1].forEach((s) => {
    const loop = new THREE.Mesh(new THREE.SphereGeometry(0.056, 12, 10), goldSatin);
    loop.scale.set(1.32, 0.82, 0.46);
    loop.position.set(s * 0.064, 0.012, 0.01);
    loop.rotation.z = -s * 0.16;
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.044, 0.095, 0.014), goldSatin);
    tail.position.set(s * 0.042, -0.058, -0.004);
    tail.rotation.z = s * 0.36;
    const sprig = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.105, 7), pineMat);
    sprig.position.set(s * 0.058, -0.036, 0.008);
    sprig.rotation.z = s * 0.88;
    sprig.rotation.x = 0.25;
    const miniBell = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.03, 8), goldMetal);
    miniBell.position.set(s * 0.115, -0.035, -0.015);
    bow.add(loop, tail, sprig, miniBell);
  });
  const knot = new THREE.Mesh(new THREE.SphereGeometry(0.026, 10, 8), goldSatin);
  knot.scale.set(0.9, 1.05, 0.75);
  knot.position.set(0, 0.012, 0.022);
  const bell = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.052, 12), goldMetal);
  bell.position.set(0, -0.036, 0.028);
  const clapper = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), goldMetal);
  clapper.position.set(0, -0.062, 0.028);
  [-0.014, 0.014].forEach((bx) => {
    const berry = new THREE.Mesh(new THREE.SphereGeometry(0.011, 6, 6), berryMat);
    berry.position.set(bx, -0.008, 0.032);
    bow.add(berry);
  });
  bow.add(knot, bell, clapper);
  grp.add(bow);
  return grp;
}
function makePlushBipedLeg(thighMat, _shinMat, pawMat, thighLen = 0.22, shinLen = 0.20, radius = 0.076) {
  const mount = new THREE.Group();
  const limb = createSkinnedLimb({
    upperLen: thighLen,
    lowerLen: shinLen,
    rTop: radius * 1.24,
    rMid: radius * 0.95,
    rBot: radius * 0.78,
    material: thighMat,
    pawMat
  });
  mount.add(limb.mesh);
  return { mount, hipPivot: limb.hipPivot, kneePivot: limb.kneePivot };
}
function makePlushBipedArm(sleeveMat, pawMat, upperLen = 0.18, foreLen = 0.16, radius = 0.062) {
  const mount = new THREE.Group();
  const limb = createSkinnedLimb({
    upperLen,
    lowerLen: foreLen,
    rTop: radius * 1.18,
    rMid: radius * 0.94,
    rBot: radius * 0.78,
    material: sleeveMat,
    pawMat
  });
  mount.add(limb.mesh);
  return { mount, shoulderPivot: limb.shoulderPivot, elbowPivot: limb.elbowPivot };
}
function makePlushQuadLeg(bodyFurMat, pawMat, upperLen = 0.21, lowerLen = 0.19, radius = 0.056, isBack = false) {
  const mount = new THREE.Group();
  const haunch = new THREE.Mesh(new THREE.SphereGeometry(radius * (isBack ? 1.55 : 1.32), 12, 10), bodyFurMat);
  haunch.scale.set(0.88, 1.12, isBack ? 1.28 : 1.1);
  haunch.position.set(0, -radius * 0.25, 0);
  mount.add(haunch);
  const limb = createSkinnedLimb({
    upperLen,
    lowerLen,
    rTop: radius * (isBack ? 1.42 : 1.24),
    rMid: radius * 0.90,
    rBot: radius * 0.74,
    material: bodyFurMat,
    pawMat
  });
  mount.add(limb.mesh);
  return { mount, hipPivot: limb.hipPivot, kneePivot: limb.kneePivot };
}
/**
 * Builds a single continuous seamless Quadruped Rump -> Ribcage -> Chest -> Neck lofted body mesh!
 * Eliminates the "stretched sphere + stuck-on cylinder neck" look forever!
 */
function buildSeamlessQuadTorsoMesh(mat, {
  length = 0.56,
  radius = 0.19,
  neckRise = 0.24,
  slender = 1.0
} = {}) {
  const halfL = length * 0.5;
  const geo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0, 0.04, -halfL * 1.05),
      new THREE.Vector3(0, 0.07, -halfL * 0.45),
      new THREE.Vector3(0, 0.08, halfL * 0.25),
      new THREE.Vector3(0, 0.14 + neckRise * 0.35, halfL * 0.75),
      new THREE.Vector3(0, 0.18 + neckRise, halfL * 0.98)
    ],
    (t) => {
      if (t < 0.14) return radius * (0.45 + (t / 0.14) * 0.52) * slender;
      if (t < 0.65) return radius * (0.97 + Math.sin(((t - 0.14) / 0.51) * Math.PI) * 0.08) * slender;
      const nt = (t - 0.65) / 0.35;
      return radius * THREE.MathUtils.lerp(0.95, 0.58, nt) * slender;
    },
    22,
    16
  );
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  const rumpCap = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.72 * slender, 12, 10), mat);
  rumpCap.position.set(0, 0.05, -halfL * 0.92);
  const wrap = new THREE.Group();
  wrap.add(mesh, rumpCap);
  return wrap;
}
function buildFlightPropMesh(propId) {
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
function buildSanta() {
  const root = new THREE.Group();
  const redVelvet = furMat(0xc81d28, 0.76);
  const whiteFur = furMat(0xfffaf2, 0.94);
  const skinMat = stdMat(0xffd6be, 0.58);
  const beltMat = stdMat(0x231b18, 0.4);
  const goldMat = stdMat(0xf4c848, 0.22, 0.86);
  const brownMitten = furMat(0x4a2a1a, 0.82);
  const pelvis = new THREE.Group();
  const baseHipY = 0.44;
  pelvis.position.y = baseHipY;
  root.add(pelvis);
  const legL = makePlushBipedLeg(redVelvet, redVelvet, brownMitten, 0.21, 0.19, 0.084);
  legL.mount.position.set(-0.115, 0.02, 0);
  const legR = makePlushBipedLeg(redVelvet, redVelvet, brownMitten, 0.21, 0.19, 0.084);
  legR.mount.position.set(0.115, 0.02, 0);
  pelvis.add(legL.mount, legR.mount);
  const torso = new THREE.Group();
  pelvis.add(torso);
  const coatGeo = createOrganicLatheBody(
    [[0.01, -0.04], [0.27, 0.02], [0.29, 0.18], [0.25, 0.36], [0.17, 0.50], [0.02, 0.54]],
    { segments: 22, scaleX: 1.04, scaleZ: 0.96 }
  );
  const coat = new THREE.Mesh(coatGeo, redVelvet);
  coat.castShadow = true;
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.265, 0.048, 10, 24), whiteFur);
  hem.rotation.x = Math.PI / 2;
  hem.position.y = 0.03;
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.275, 0.038, 8, 24), beltMat);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 0.18;
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.095, 0.048), goldMat);
  buckle.position.set(0, 0.18, 0.285);
  torso.add(coat, hem, belt, buckle);
  const armL = makePlushBipedArm(redVelvet, brownMitten, 0.18, 0.16, 0.066);
  armL.mount.position.set(-0.22, 0.42, 0);
  const armR = makePlushBipedArm(redVelvet, brownMitten, 0.18, 0.16, 0.066);
  armR.mount.position.set(0.22, 0.42, 0);
  torso.add(armL.mount, armR.mount);
  const head = new THREE.Group();
  head.position.y = 0.62;
  torso.add(head);
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 16), skinMat);
  head.add(face);
  const beardMain = new THREE.Mesh(new THREE.SphereGeometry(0.20, 16, 12), whiteFur);
  beardMain.scale.set(1.16, 0.88, 0.82);
  beardMain.position.set(0, -0.10, 0.09);
  head.add(beardMain);
  [-0.14, -0.07, 0, 0.07, 0.14].forEach((bx, idx) => {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), whiteFur);
    puff.position.set(bx, -0.16 + Math.abs(idx - 2) * 0.025, 0.15 - Math.abs(idx - 2) * 0.02);
    head.add(puff);
  });
  [-0.048, 0.048].forEach((mx) => {
    const stache = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), whiteFur);
    stache.scale.set(1.3, 0.72, 0.7);
    stache.position.set(mx, -0.032, 0.21);
    head.add(stache);
  });
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), stdMat(0xd9262e, 0.35));
  nose.position.set(0, 0.0, 0.225);
  head.add(nose);
  addSoulfulEyes(head, { xOff: 0.072, y: 0.032, z: 0.195, eyeR: 0.028, irisColor: 0x3b2218, browColor: 0xffffff, tiltY: 0.12 });
  const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.205, 0.055, 10, 22), whiteFur);
  hatBrim.rotation.x = Math.PI / 2 - 0.12;
  hatBrim.position.set(0, 0.12, -0.01);
  const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.20, 0.36, 16), redVelvet);
  hatCone.position.set(-0.05, 0.28, -0.03);
  hatCone.rotation.set(-0.18, 0, 0.38);
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), whiteFur);
  pom.position.set(-0.20, 0.38, -0.06);
  head.add(hatBrim, hatCone, pom);
  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.25);
  torso.add(backSocket);
  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}
function buildGingerbread() {
  const root = new THREE.Group();
  const cookieMat = furMat(0xc47535, 0.84);
  const icingMat = stdMat(0xfffaf2, 0.3);
  const greenBow = stdMat(0x1e824c, 0.45);
  const redHat = furMat(0xc81e2b, 0.78);
  const chocoMouth = stdMat(0x422014, 0.45);
  const pelvis = new THREE.Group();
  const baseHipY = 0.44;
  pelvis.position.y = baseHipY;
  root.add(pelvis);
  const legL = makePlushBipedLeg(cookieMat, cookieMat, cookieMat, 0.21, 0.19, 0.078);
  legL.mount.position.set(-0.11, 0.02, 0);
  const legR = makePlushBipedLeg(cookieMat, cookieMat, cookieMat, 0.21, 0.19, 0.078);
  legR.mount.position.set(0.11, 0.02, 0);
  pelvis.add(legL.mount, legR.mount);
  const torso = new THREE.Group();
  pelvis.add(torso);
  const bodyGeo = createOrganicLatheBody(
    [[0.01, -0.03], [0.22, 0.04], [0.24, 0.22], [0.20, 0.38], [0.14, 0.48], [0.02, 0.52]],
    { segments: 20, scaleX: 1.06, scaleZ: 0.68 }
  );
  const body = new THREE.Mesh(bodyGeo, cookieMat);
  body.castShadow = true;
  torso.add(body);
  [0.16, 0.28].forEach((by) => {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.034, 10, 8), icingMat);
    btn.scale.set(1, 1, 0.55);
    btn.position.set(0, by, 0.16);
    torso.add(btn);
  });
  [-0.052, 0.052].forEach((bx) => {
    const loop = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), greenBow);
    loop.scale.set(1.2, 0.78, 0.5);
    loop.position.set(bx, 0.40, 0.145);
    torso.add(loop);
  });
  const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 6), greenBow);
  bowKnot.position.set(0, 0.40, 0.16);
  torso.add(bowKnot);
  const armL = makePlushBipedArm(cookieMat, cookieMat, 0.18, 0.16, 0.062);
  armL.mount.position.set(-0.21, 0.41, 0);
  const armR = makePlushBipedArm(cookieMat, cookieMat, 0.18, 0.16, 0.062);
  armR.mount.position.set(0.21, 0.41, 0);
  torso.add(armL.mount, armR.mount);
  [armL.elbowPivot, armR.elbowPivot, legL.kneePivot, legR.kneePivot].forEach((piv) => {
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.014, 6, 14), icingMat);
    cuff.rotation.x = Math.PI / 2;
    cuff.position.y = -0.10;
    piv.add(cuff);
  });
  const head = new THREE.Group();
  head.position.y = 0.63;
  torso.add(head);
  const headDisk = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 14), cookieMat);
  headDisk.scale.set(1.08, 1.0, 0.68);
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.012, 8, 14, Math.PI), chocoMouth);
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.02, 0.145);
  head.add(headDisk, smile);
  addSoulfulEyes(head, { xOff: 0.068, y: 0.032, z: 0.14, eyeR: 0.026, irisColor: 0x3a1e12, tiltY: 0.08 });
  const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.042, 8, 18), icingMat);
  hatBrim.rotation.set(Math.PI / 2 - 0.15, 0, -0.25);
  hatBrim.position.set(0.04, 0.16, 0.02);
  const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.28, 14), redHat);
  hatCone.position.set(0.11, 0.27, 0);
  hatCone.rotation.set(-0.1, 0, -0.58);
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), icingMat);
  pom.position.set(0.24, 0.30, 0);
  head.add(hatBrim, hatCone, pom);
  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.17);
  torso.add(backSocket);
  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}
function buildSnowmanAvatar() {
  const root = new THREE.Group();
  const snowWhite = furMat(0xfffdf9, 0.88);
  const redScarf = furMat(0xd93644, 0.8);
  const pinkCheck = furMat(0xff9eb0, 0.82);
  const twigMat = stdMat(0x5c341e, 0.82);
  const carrotMat = stdMat(0xf48c24, 0.45);
  const chocoBtn = stdMat(0x3e2216, 0.45);
  const pelvis = new THREE.Group();
  const baseHipY = 0.24;
  pelvis.position.y = baseHipY;
  root.add(pelvis);
  const legL = makePlushBipedLeg(snowWhite, snowWhite, snowWhite, 0.11, 0.10, 0.068);
  legL.mount.position.set(-0.11, 0.02, 0);
  const legR = makePlushBipedLeg(snowWhite, snowWhite, snowWhite, 0.11, 0.10, 0.068);
  legR.mount.position.set(0.11, 0.02, 0);
  pelvis.add(legL.mount, legR.mount);
  const torso = new THREE.Group();
  pelvis.add(torso);
  const bellyGeo = createOrganicLatheBody(
    [[0.01, -0.02], [0.28, 0.04], [0.33, 0.18], [0.28, 0.36], [0.19, 0.48], [0.02, 0.52]],
    { segments: 22, scaleX: 1.06, scaleZ: 1.02 }
  );
  const belly = new THREE.Mesh(bellyGeo, snowWhite);
  belly.castShadow = true;
  torso.add(belly);
  [0.20, 0.31].forEach((by) => {
    const btn = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), chocoBtn);
    btn.position.set(0, by, 0.31);
    torso.add(btn);
  });
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.054, 10, 22), redScarf);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.y = 0.46;
  const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.24, 0.045), pinkCheck);
  scarfTail.position.set(-0.12, 0.34, 0.24);
  scarfTail.rotation.z = 0.22;
  torso.add(scarf, scarfTail);
  const armL = makePlushBipedArm(twigMat, twigMat, 0.18, 0.15, 0.028);
  armL.mount.position.set(-0.27, 0.38, 0);
  const armR = makePlushBipedArm(twigMat, twigMat, 0.18, 0.15, 0.028);
  armR.mount.position.set(0.27, 0.38, 0);
  torso.add(armL.mount, armR.mount);
  const head = new THREE.Group();
  head.position.y = 0.65;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.215, 18, 16), snowWhite);
  skull.scale.set(1.08, 0.94, 1.0);
  const carrot = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.11, 10), carrotMat);
  carrot.rotation.x = Math.PI / 2;
  carrot.rotation.z = -0.15;
  carrot.position.set(0.01, -0.005, 0.23);
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.038, 0.009, 6, 12, Math.PI), chocoBtn);
  smile.rotation.z = Math.PI;
  smile.position.set(0, -0.045, 0.205);
  head.add(skull, carrot, smile);
  addSoulfulEyes(head, { xOff: 0.068, y: 0.032, z: 0.195, eyeR: 0.026, irisColor: 0x221614, tiltY: 0.1 });
  const brim = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.045, 8, 18), snowWhite);
  brim.rotation.set(Math.PI / 2 - 0.1, 0, 0.25);
  brim.position.set(-0.04, 0.15, 0);
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.165, 0.30, 14), redScarf);
  cone.position.set(-0.11, 0.28, -0.02);
  cone.rotation.set(-0.15, 0, 0.55);
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), snowWhite);
  pom.position.set(-0.25, 0.34, -0.04);
  head.add(brim, cone, pom);
  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.28);
  torso.add(backSocket);
  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}
function buildQNutcracker() {
  const root = new THREE.Group();
  const coatGreen = furMat(0x2d7a46, 0.72);
  const hatRed = stdMat(0xc8222e, 0.38);
  const goldMat = stdMat(0xf0c248, 0.24, 0.85);
  const blackBoot = stdMat(0x18181e, 0.34);
  const skinMat = stdMat(0xffd4ba, 0.55);
  const creamHair = furMat(0xf7efe0, 0.88);
  const stacheMat = stdMat(0x1b1718, 0.38);
  const pelvis = new THREE.Group();
  const baseHipY = 0.44;
  pelvis.position.y = baseHipY;
  root.add(pelvis);
  const legL = makePlushBipedLeg(hatRed, hatRed, blackBoot, 0.21, 0.19, 0.068);
  legL.mount.position.set(-0.095, 0.02, 0);
  const legR = makePlushBipedLeg(hatRed, hatRed, blackBoot, 0.21, 0.19, 0.068);
  legR.mount.position.set(0.095, 0.02, 0);
  pelvis.add(legL.mount, legR.mount);
  const torso = new THREE.Group();
  pelvis.add(torso);
  const jacketGeo = createOrganicLatheBody(
    [[0.01, -0.02], [0.20, 0.02], [0.19, 0.22], [0.21, 0.42], [0.15, 0.49], [0.02, 0.51]],
    { segments: 20, scaleX: 1.04, scaleZ: 0.88 }
  );
  const jacket = new THREE.Mesh(jacketGeo, coatGreen);
  jacket.castShadow = true;
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.032, 8, 20), blackBoot);
  belt.rotation.x = Math.PI / 2;
  belt.position.y = 0.16;
  const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.07, 0.04), goldMat);
  buckle.position.set(0, 0.16, 0.185);
  [-0.21, 0.21].forEach((ex) => {
    const ep = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), goldMat);
    ep.scale.set(1.25, 0.52, 0.85);
    ep.position.set(ex, 0.44, 0);
    torso.add(ep);
  });
  torso.add(jacket, belt, buckle);
  const armL = makePlushBipedArm(coatGreen, skinMat, 0.18, 0.16, 0.056);
  armL.mount.position.set(-0.21, 0.41, 0);
  const armR = makePlushBipedArm(coatGreen, skinMat, 0.18, 0.16, 0.056);
  armR.mount.position.set(0.21, 0.41, 0);
  torso.add(armL.mount, armR.mount);
  const head = new THREE.Group();
  head.position.y = 0.64;
  torso.add(head);
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.21, 18, 16), skinMat);
  face.scale.set(1.12, 0.95, 0.96);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), stdMat(0xf07e68, 0.48));
  nose.position.set(0, -0.01, 0.21);
  head.add(face, nose);
  [-1, 1].forEach((s) => {
    const mHalf = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), stacheMat);
    mHalf.scale.set(1.35, 0.72, 0.62);
    mHalf.position.set(s * 0.072, -0.048, 0.195);
    mHalf.rotation.z = s * 0.18;
    const curl1 = new THREE.Mesh(new THREE.SphereGeometry(0.078, 10, 8), creamHair);
    curl1.position.set(s * 0.22, 0.02, -0.01);
    const curl2 = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), creamHair);
    curl2.position.set(s * 0.24, -0.07, 0.0);
    head.add(mHalf, curl1, curl2);
  });
  addSoulfulEyes(head, { xOff: 0.078, y: 0.036, z: 0.185, eyeR: 0.028, irisColor: 0x3b2218, tiltY: 0.1 });
  const visor = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.038, 8, 22), blackBoot);
  visor.rotation.x = Math.PI / 2;
  visor.position.y = 0.14;
  const shako = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.175, 0.34, 18), hatRed);
  shako.position.y = 0.31;
  const band1 = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.018, 6, 20), goldMat);
  band1.rotation.x = Math.PI / 2;
  band1.position.y = 0.22;
  const badge = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), goldMat);
  badge.position.set(0, 0.36, 0.18);
  head.add(visor, shako, band1, badge);
  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.20);
  torso.add(backSocket);
  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}
function buildReindeer() {
  const root = new THREE.Group();
  const fawnMat = furMat(0xdca878, 0.88);
  const creamMat = furMat(0xfffaf2, 0.92);
  const hoofMat = stdMat(0x3e281c, 0.42);
  const antlerMat = stdMat(0xb87e4c, 0.58);
  const pineMat = furMat(0x266238, 0.85);
  const goldMat = stdMat(0xe6b84c, 0.22, 0.88);
  const pelvis = new THREE.Group();
  const baseHipY = 0.48;
  pelvis.position.y = baseHipY;
  root.add(pelvis);
  const legFL = makePlushQuadLeg(fawnMat, hoofMat, 0.24, 0.22, 0.048, false);
  legFL.mount.position.set(-0.115, 0.01, 0.22);
  const legFR = makePlushQuadLeg(fawnMat, hoofMat, 0.24, 0.22, 0.048, false);
  legFR.mount.position.set(0.115, 0.01, 0.22);
  const legBL = makePlushQuadLeg(fawnMat, hoofMat, 0.24, 0.22, 0.052, true);
  legBL.mount.position.set(-0.115, 0.01, -0.22);
  const legBR = makePlushQuadLeg(fawnMat, hoofMat, 0.24, 0.22, 0.052, true);
  legBR.mount.position.set(0.115, 0.01, -0.22);
  pelvis.add(legFL.mount, legFR.mount, legBL.mount, legBR.mount);
  const torso = new THREE.Group();
  pelvis.add(torso);
  const bodyWrap = buildSeamlessQuadTorsoMesh(fawnMat, { length: 0.54, radius: 0.185, neckRise: 0.24, slender: 0.96 });
  const chestCream = new THREE.Mesh(new THREE.SphereGeometry(0.155, 14, 12), creamMat);
  chestCream.scale.set(0.88, 1.25, 0.95);
  chestCream.position.set(0, 0.14, 0.22);
  const collar = buildFestiveBowCapelet({
    capeColor: 0x8c0e1c,
    topR: 0.125,
    isCollarOnly: true,
    bowZ: 0.145,
    bowY: -0.02
  });
  collar.position.set(0, 0.29, 0.25);
  collar.rotation.x = 0.22;
  torso.add(bodyWrap, chestCream, collar);
  const head = new THREE.Group();
  head.position.set(0, 0.45, 0.30);
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.175, 18, 16), fawnMat);
  skull.scale.set(1.06, 1.0, 1.05);
  const lowerMask = new THREE.Mesh(new THREE.SphereGeometry(0.148, 16, 12), creamMat);
  lowerMask.scale.set(1.08, 0.72, 0.95);
  lowerMask.position.set(0, -0.045, 0.065);
  head.add(skull, lowerMask);
  [-1, 1].forEach((s) => {
    const eyePatch = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), creamMat);
    eyePatch.scale.set(0.92, 1.15, 0.65);
    eyePatch.position.set(s * 0.072, 0.018, 0.115);
    head.add(eyePatch);
  });
  addSoulfulEyes(head, { xOff: 0.078, y: 0.022, z: 0.152, eyeR: 0.033, irisColor: 0x4d2818, tiltY: 0.18 });
  addSnoutAndWSmile(head, { y: -0.032, z: 0.185, noseR: 0.024, noseColor: 0x221616, mouthWidth: 0.022 });
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.16, 10), fawnMat);
    ear.scale.set(1.0, 1.0, 0.45);
    ear.position.set(s * 0.18, 0.095, -0.01);
    ear.rotation.z = -s * 0.95;
    const earIn = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.12, 8), furMat(0xfad4d8, 0.85));
    earIn.scale.set(1.0, 1.0, 0.35);
    earIn.position.set(s * 0.175, 0.092, 0.008);
    earIn.rotation.z = -s * 0.95;
    const antCurve = createTaperedCurveGeo(
      [
        new THREE.Vector3(s * 0.07, 0.14, 0),
        new THREE.Vector3(s * 0.15, 0.25, -0.01),
        new THREE.Vector3(s * 0.19, 0.36, 0.01),
        new THREE.Vector3(s * 0.16, 0.44, 0.03)
      ],
      (t) => THREE.MathUtils.lerp(0.024, 0.015, t),
      12,
      8
    );
    const antMain = new THREE.Mesh(antCurve, antlerMat);
    const tine1 = new THREE.Mesh(new THREE.CapsuleGeometry(0.014, 0.07, 4, 6), antlerMat);
    tine1.position.set(s * 0.10, 0.24, 0.01);
    tine1.rotation.z = -s * 0.25;
    const tine2 = new THREE.Mesh(new THREE.CapsuleGeometry(0.013, 0.07, 4, 6), antlerMat);
    tine2.position.set(s * 0.14, 0.33, 0.02);
    tine2.rotation.z = -s * 0.32;
    const sprig = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.08, 6), pineMat);
    sprig.position.set(s * 0.095, 0.155, 0.03);
    sprig.rotation.z = -s * 0.7;
    const aBell = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), goldMat);
    aBell.position.set(s * 0.078, 0.145, 0.045);
    head.add(ear, earIn, antMain, tine1, tine2, sprig, aBell);
  });
  const tail = new THREE.Group();
  tail.position.set(0, 0.14, -0.29);
  const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.13, 10), creamMat);
  tuft.rotation.x = -0.55;
  tail.add(tuft);
  torso.add(tail);
  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.25, -0.02);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);
  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}
function buildFox() {
  const root = new THREE.Group();
  const orangeMat = furMat(0xf07c2e, 0.88);
  const creamMat = furMat(0xfffaf2, 0.92);
  const darkStocking = furMat(0x221a18, 0.82);
  const pelvis = new THREE.Group();
  const baseHipY = 0.36;
  pelvis.position.y = baseHipY;
  root.add(pelvis);
  const legFL = makePlushQuadLeg(orangeMat, darkStocking, 0.16, 0.16, 0.048, false);
  legFL.mount.position.set(-0.105, 0.01, 0.18);
  const legFR = makePlushQuadLeg(orangeMat, darkStocking, 0.16, 0.16, 0.048, false);
  legFR.mount.position.set(0.105, 0.01, 0.18);
  const legBL = makePlushQuadLeg(orangeMat, darkStocking, 0.16, 0.16, 0.052, true);
  legBL.mount.position.set(-0.105, 0.01, -0.18);
  const legBR = makePlushQuadLeg(orangeMat, darkStocking, 0.16, 0.16, 0.052, true);
  legBR.mount.position.set(0.105, 0.01, -0.18);
  [legFL, legFR, legBL, legBR].forEach((lg) => {
    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.036, 0.13, 10), darkStocking);
    sock.position.y = -0.07;
    lg.kneePivot.add(sock);
  });
  pelvis.add(legFL.mount, legFR.mount, legBL.mount, legBR.mount);
  const torso = new THREE.Group();
  pelvis.add(torso);
  const bodyWrap = buildSeamlessQuadTorsoMesh(orangeMat, { length: 0.44, radius: 0.175, neckRise: 0.14 });
  const chestFluff = new THREE.Mesh(new THREE.SphereGeometry(0.165, 14, 12), creamMat);
  chestFluff.scale.set(0.95, 1.05, 0.92);
  chestFluff.position.set(0, 0.08, 0.17);
  const cape = buildFestiveBowCapelet({
    capeColor: 0x7c0e1a,
    topR: 0.145,
    botR: 0.255,
    height: 0.15,
    bowZ: 0.195,
    bowY: 0.01
  });
  cape.position.set(0, 0.19, 0.16);
  cape.rotation.x = 0.22;
  torso.add(bodyWrap, chestFluff, cape);
  const head = new THREE.Group();
  head.position.set(0, 0.34, 0.24);
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.20, 20, 16), orangeMat);
  skull.scale.set(1.14, 0.96, 1.0);
  const cheekMask = new THREE.Mesh(new THREE.SphereGeometry(0.172, 16, 12), creamMat);
  cheekMask.scale.set(1.26, 0.62, 0.92);
  cheekMask.position.set(0, -0.058, 0.055);
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.078, 12, 10), creamMat);
  snout.scale.set(1.08, 0.78, 1.15);
  snout.position.set(0, -0.038, 0.145);
  head.add(skull, cheekMask, snout);
  addSoulfulEyes(head, {
    xOff: 0.085,
    y: 0.015,
    z: 0.165,
    eyeR: 0.040,
    irisColor: 0x8f4c18,
    browColor: 0xfffaf2,
    tiltY: 0.18
  });
  addSnoutAndWSmile(head, { y: -0.028, z: 0.215, noseR: 0.022, noseColor: 0x161214, mouthWidth: 0.025 });
  [-1, 1].forEach((s) => {
    const earGrp = new THREE.Group();
    earGrp.position.set(s * 0.135, 0.17, -0.01);
    earGrp.rotation.z = -s * 0.24;
    const earBase = new THREE.Mesh(new THREE.ConeGeometry(0.076, 0.22, 12), orangeMat);
    earBase.scale.set(1.0, 1.0, 0.58);
    const earTip = new THREE.Mesh(new THREE.ConeGeometry(0.046, 0.12, 10), darkStocking);
    earTip.scale.set(1.0, 1.0, 0.6);
    earTip.position.y = 0.065;
    const earInner = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.16, 10), creamMat);
    earInner.scale.set(1.0, 1.0, 0.35);
    earInner.position.set(0, -0.015, 0.022);
    earGrp.add(earBase, earTip, earInner);
    head.add(earGrp);
  });
  const tail = new THREE.Group();
  tail.position.set(0, 0.11, -0.24);
  const foxTailGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.07, -0.16),
      new THREE.Vector3(0, 0.20, -0.32),
      new THREE.Vector3(0, 0.34, -0.38)
    ],
    (t) => 0.058 + Math.sin(t * Math.PI) * 0.135,
    20,
    14
  );
  const tTip = new THREE.Mesh(new THREE.ConeGeometry(0.105, 0.20, 12), creamMat);
  tTip.rotation.x = -0.35;
  tTip.position.set(0, 0.39, -0.39);
  tail.add(new THREE.Mesh(foxTailGeo, orangeMat), tTip);
  torso.add(tail);
  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.22, -0.02);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);
  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}
function buildSquirrel() {
  const root = new THREE.Group();
  const russet = furMat(0xd97b38, 0.9);
  const cream = furMat(0xfffaf0, 0.92);
  const pelvis = new THREE.Group();
  const baseHipY = 0.24;
  pelvis.position.y = baseHipY;
  root.add(pelvis);
  const legL = makePlushBipedLeg(russet, russet, russet, 0.11, 0.10, 0.064);
  legL.mount.position.set(-0.105, 0.02, 0);
  const legR = makePlushBipedLeg(russet, russet, russet, 0.11, 0.10, 0.064);
  legR.mount.position.set(0.105, 0.02, 0);
  pelvis.add(legL.mount, legR.mount);
  const torso = new THREE.Group();
  pelvis.add(torso);
  const pearGeo = createOrganicLatheBody(
    [[0.01, -0.02], [0.22, 0.03], [0.24, 0.16], [0.20, 0.30], [0.14, 0.40], [0.02, 0.43]],
    { segments: 20, scaleX: 1.04, scaleZ: 0.96 }
  );
  const body = new THREE.Mesh(pearGeo, russet);
  body.castShadow = true;
  const whiteBelly = new THREE.Mesh(new THREE.SphereGeometry(0.18, 14, 12), cream);
  whiteBelly.scale.set(0.92, 1.12, 0.65);
  whiteBelly.position.set(0, 0.18, 0.10);
  const cape = buildFestiveBowCapelet({
    capeColor: 0x3b784c,
    topR: 0.15,
    botR: 0.26,
    height: 0.15,
    bowZ: 0.19,
    bowY: 0.02
  });
  cape.position.set(0, 0.36, 0.01);
  torso.add(body, whiteBelly, cape);
  const armL = makePlushBipedArm(russet, russet, 0.12, 0.10, 0.045);
  armL.mount.position.set(-0.17, 0.32, 0.04);
  const armR = makePlushBipedArm(russet, russet, 0.12, 0.10, 0.045);
  armR.mount.position.set(0.17, 0.32, 0.04);
  torso.add(armL.mount, armR.mount);
  const head = new THREE.Group();
  head.position.y = 0.52;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.19, 18, 16), russet);
  skull.scale.set(1.10, 0.96, 0.98);
  const chubbyCheeks = new THREE.Mesh(new THREE.SphereGeometry(0.162, 16, 12), cream);
  chubbyCheeks.scale.set(1.26, 0.66, 0.88);
  chubbyCheeks.position.set(0, -0.05, 0.06);
  head.add(skull, chubbyCheeks);
  addSoulfulEyes(head, { xOff: 0.082, y: 0.018, z: 0.155, eyeR: 0.036, irisColor: 0x6e3616, tiltY: 0.18 });
  addSnoutAndWSmile(head, { y: -0.024, z: 0.192, noseR: 0.021, noseColor: 0xb86648, mouthWidth: 0.024 });
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.13, 10), russet);
    ear.scale.set(1, 1, 0.55);
    ear.position.set(s * 0.11, 0.18, -0.01);
    ear.rotation.z = -s * 0.16;
    head.add(ear);
  });
  const tail = new THREE.Group();
  tail.position.set(0, 0.12, -0.18);
  const sqTailGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.16, -0.18),
      new THREE.Vector3(0, 0.46, -0.24),
      new THREE.Vector3(0, 0.68, -0.06),
      new THREE.Vector3(0, 0.62, 0.06)
    ],
    (t) => 0.068 + Math.sin(Math.pow(t, 0.72) * Math.PI) * 0.155,
    22,
    14
  );
  tail.add(new THREE.Mesh(sqTailGeo, russet));
  torso.add(tail);
  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.22);
  torso.add(backSocket);
  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legL, legR, armL, armR } };
}
function buildBearVariant(isPolar = false) {
  const root = new THREE.Group();
  const coatMat = furMat(isPolar ? 0xf8fbff : 0x9e6334, 0.94);
  const creamMat = furMat(isPolar ? 0xeef4fc : 0xf7ead8, 0.92);
  const whiteFleece = furMat(0xfffcf8, 0.95);
  const feltPad = stdMat(isPolar ? 0x3b4252 : 0x522c16, 0.75);
  const redHat = furMat(0xc91e2a, 0.78);
  const goldStarMat = stdMat(0xf2ca52, 0.22, 0.88);
  const pelvis = new THREE.Group();
  const baseHipY = 0.40;
  pelvis.position.y = baseHipY;
  root.add(pelvis);
  const legL = makePlushBipedLeg(coatMat, coatMat, feltPad, 0.19, 0.18, 0.088);
  legL.mount.position.set(-0.135, 0.02, 0);
  const legR = makePlushBipedLeg(coatMat, coatMat, feltPad, 0.19, 0.18, 0.088);
  legR.mount.position.set(0.135, 0.02, 0);
  pelvis.add(legL.mount, legR.mount);
  const torso = new THREE.Group();
  pelvis.add(torso);
  const bodyGeo = createOrganicLatheBody(
    [[0.01, -0.03], [0.26, 0.03], [0.285, 0.20], [0.245, 0.38], [0.17, 0.49], [0.02, 0.52]],
    { segments: 22, scaleX: 1.06, scaleZ: 0.98 }
  );
  const body = new THREE.Mesh(bodyGeo, coatMat);
  body.castShadow = true;
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.20, 16, 12), creamMat);
  belly.scale.set(0.92, 1.08, 0.58);
  belly.position.set(0, 0.23, 0.16);
  torso.add(body, belly);
  if (!isPolar) {
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.052, 10, 22), whiteFleece);
    collar.rotation.x = Math.PI / 2;
    collar.position.y = 0.46;
    torso.add(collar);
    [-1, 1].forEach((s) => {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.011, 6, 14), redHat);
      loop.position.set(s * 0.055, 0.44, 0.22);
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.16, 6), redHat);
      cord.position.set(s * 0.042, 0.34, 0.24);
      cord.rotation.z = s * 0.16;
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.034, 0), goldStarMat);
      star.scale.set(1, 1, 0.4);
      star.position.set(s * 0.056, 0.25, 0.25);
      torso.add(loop, cord, star);
    });
  } else {
    const cape = buildFestiveBowCapelet({ capeColor: 0x3b8ac4, topR: 0.175, botR: 0.29, height: 0.15, bowZ: 0.22, bowY: 0.02 });
    cape.position.set(0, 0.45, 0);
    torso.add(cape);
  }
  const armL = makePlushBipedArm(coatMat, coatMat, 0.18, 0.16, 0.072);
  armL.mount.position.set(-0.24, 0.41, 0);
  const armR = makePlushBipedArm(coatMat, coatMat, 0.18, 0.16, 0.072);
  armR.mount.position.set(0.24, 0.41, 0);
  torso.add(armL.mount, armR.mount);
  const head = new THREE.Group();
  head.position.y = 0.65;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.22, 20, 16), coatMat);
  skull.scale.set(1.08, 0.98, 1.0);
  const snout = new THREE.Mesh(new THREE.SphereGeometry(0.096, 14, 12), creamMat);
  snout.scale.set(1.22, 0.86, 0.88);
  snout.position.set(0, -0.036, 0.165);
  head.add(skull, snout);
  addSoulfulEyes(head, { xOff: 0.075, y: 0.025, z: 0.19, eyeR: 0.027, irisColor: 0x241410, tiltY: 0.1 });
  addSnoutAndWSmile(head, { y: -0.025, z: 0.238, noseR: 0.024, noseColor: isPolar ? 0x1a1c22 : 0x5c361e, mouthWidth: 0.022 });
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.076, 12, 10), coatMat);
    ear.scale.set(1, 1, 0.65);
    ear.position.set(s * 0.165, 0.165, -0.01);
    const earIn = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), creamMat);
    earIn.scale.set(1, 1, 0.45);
    earIn.position.set(s * 0.165, 0.162, 0.022);
    head.add(ear, earIn);
  });
  if (!isPolar) {
    const brim = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.046, 10, 20), whiteFleece);
    brim.rotation.set(Math.PI / 2 - 0.2, 0, -0.45);
    brim.position.set(0.09, 0.15, 0.02);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.30, 14), redHat);
    cone.position.set(0.20, 0.24, 0);
    cone.rotation.set(-0.1, 0, -0.82);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 8), whiteFleece);
    pom.position.set(0.34, 0.18, 0.02);
    head.add(brim, cone, pom);
    [0xd9262e, 0x2ca854, 0xf2c648, 0xd9262e, 0xf2c648].forEach((bCol, idx) => {
      const a = -0.9 + idx * 0.45;
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.016, 6, 6), stdMat(bCol, 0.25, 0.4));
      bead.position.set(0.09 + Math.cos(a) * 0.14, 0.15 + Math.sin(a) * 0.08, 0.15);
      head.add(bead);
    });
  }
  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.36, -0.27);
  torso.add(backSocket);
  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}
function buildHamsterInBall() {
  const root = new THREE.Group();
  const ballRadius = 0.52;
  const ballGroup = new THREE.Group();
  ballGroup.position.y = ballRadius;
  root.add(ballGroup);
  const ballGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xeef8ff,
    roughness: 0.08,
    metalness: 0.05,
    transparent: true,
    opacity: 0.30,
    clearcoat: 1.0,
    depthWrite: false
  });
  const ballSphere = new THREE.Mesh(new THREE.SphereGeometry(ballRadius, 24, 18), ballGlassMat);
  const ribMat = stdMat(0xffffff, 0.25, 0.2, { transparent: true, opacity: 0.36 });
  const rib1 = new THREE.Mesh(new THREE.TorusGeometry(ballRadius * 0.99, 0.012, 8, 28), ribMat);
  const rib2 = rib1.clone();
  rib2.rotation.y = Math.PI / 2;
  ballGroup.add(ballSphere, rib1, rib2);
  const hamsterPivot = new THREE.Group();
  const baseHipY = 0.15;
  hamsterPivot.position.y = baseHipY;
  root.add(hamsterPivot);
  const apricotFur = furMat(0xf2be84, 0.92);
  const snowCream = furMat(0xfffdf9, 0.94);
  const pinkMat = stdMat(0xf59eb0, 0.5);
  const legL = makePlushBipedLeg(snowCream, pinkMat, pinkMat, 0.07, 0.06, 0.044);
  legL.mount.position.set(-0.095, 0.02, 0);
  const legR = makePlushBipedLeg(snowCream, pinkMat, pinkMat, 0.07, 0.06, 0.044);
  legR.mount.position.set(0.095, 0.02, 0);
  hamsterPivot.add(legL.mount, legR.mount);
  const torso = new THREE.Group();
  hamsterPivot.add(torso);
  const mochiGeo = createOrganicLatheBody(
    [[0.01, -0.01], [0.21, 0.03], [0.235, 0.16], [0.21, 0.30], [0.17, 0.38], [0.02, 0.41]],
    { segments: 22, scaleX: 1.08, scaleZ: 1.02 }
  );
  const chubbyBody = new THREE.Mesh(mochiGeo, apricotFur);
  const whiteBelly = new THREE.Mesh(new THREE.SphereGeometry(0.195, 16, 12), snowCream);
  whiteBelly.scale.set(0.96, 1.02, 0.66);
  whiteBelly.position.set(0, 0.17, 0.10);
  const collar = buildFestiveBowCapelet({
    capeColor: 0x3b784c,
    topR: 0.175,
    isCollarOnly: true,
    bowZ: 0.195,
    bowY: -0.01
  });
  collar.position.set(0, 0.33, 0.01);
  torso.add(chubbyBody, whiteBelly, collar);
  const armL = makePlushBipedArm(snowCream, pinkMat, 0.09, 0.08, 0.038);
  armL.mount.position.set(-0.16, 0.27, 0.08);
  const armR = makePlushBipedArm(snowCream, pinkMat, 0.09, 0.08, 0.038);
  armR.mount.position.set(0.16, 0.27, 0.08);
  torso.add(armL.mount, armR.mount);
  const head = new THREE.Group();
  head.position.y = 0.44;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.185, 18, 16), apricotFur);
  skull.scale.set(1.16, 0.94, 1.0);
  const puffCheeks = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), snowCream);
  puffCheeks.scale.set(1.28, 0.68, 0.88);
  puffCheeks.position.set(0, -0.045, 0.055);
  head.add(skull, puffCheeks);
  addSoulfulEyes(head, { xOff: 0.072, y: 0.025, z: 0.155, eyeR: 0.028, irisColor: 0x1c1214, tiltY: 0.14 });
  addSnoutAndWSmile(head, { y: -0.018, z: 0.19, noseR: 0.019, noseColor: 0xf28c9c, mouthWidth: 0.022 });
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 8), pinkMat);
    ear.scale.set(0.95, 1.05, 0.45);
    ear.position.set(s * 0.145, 0.135, -0.01);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.012, 6, 12), snowCream);
    rim.position.set(s * 0.145, 0.135, -0.005);
    head.add(ear, rim);
  });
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
function buildFerret() {
  const root = new THREE.Group();
  const snowFur = furMat(0xffffff, 0.92);
  const pinkMat = stdMat(0xf498a8, 0.45);
  const pelvis = new THREE.Group();
  const baseHipY = 0.26;
  pelvis.position.y = baseHipY;
  root.add(pelvis);
  const legFL = makePlushQuadLeg(snowFur, snowFur, 0.12, 0.12, 0.044, false);
  legFL.mount.position.set(-0.085, 0.01, 0.21);
  const legFR = makePlushQuadLeg(snowFur, snowFur, 0.12, 0.12, 0.044, false);
  legFR.mount.position.set(0.085, 0.01, 0.21);
  const legBL = makePlushQuadLeg(snowFur, snowFur, 0.12, 0.12, 0.048, true);
  legBL.mount.position.set(-0.085, 0.01, -0.21);
  const legBR = makePlushQuadLeg(snowFur, snowFur, 0.12, 0.12, 0.048, true);
  legBR.mount.position.set(0.085, 0.01, -0.21);
  pelvis.add(legFL.mount, legFR.mount, legBL.mount, legBR.mount);
  const torso = new THREE.Group();
  pelvis.add(torso);
  const bodyWrap = buildSeamlessQuadTorsoMesh(snowFur, { length: 0.52, radius: 0.145, neckRise: 0.20, slender: 0.95 });
  const collar = buildFestiveBowCapelet({
    capeColor: 0x840e1a,
    topR: 0.115,
    isCollarOnly: true,
    bowZ: 0.135,
    bowY: -0.015
  });
  collar.position.set(0, 0.24, 0.23);
  collar.rotation.x = 0.24;
  torso.add(bodyWrap, collar);
  const head = new THREE.Group();
  head.position.set(0, 0.36, 0.29);
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 14), snowFur);
  skull.scale.set(1.06, 0.92, 1.12);
  head.add(skull);
  addSoulfulEyes(head, { xOff: 0.064, y: 0.022, z: 0.125, eyeR: 0.026, irisColor: 0x1c1216, tiltY: 0.18 });
  addSnoutAndWSmile(head, { y: -0.016, z: 0.158, noseR: 0.019, noseColor: 0xf08c9e, mouthWidth: 0.020 });
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.046, 10, 8), snowFur);
    ear.scale.set(0.95, 1.0, 0.5);
    ear.position.set(s * 0.105, 0.095, -0.01);
    const earIn = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), pinkMat);
    earIn.scale.set(0.9, 0.9, 0.4);
    earIn.position.set(s * 0.105, 0.092, 0.014);
    head.add(ear, earIn);
  });
  const tail = new THREE.Group();
  tail.position.set(0, 0.07, -0.27);
  const tailGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.03, -0.16),
      new THREE.Vector3(0, 0.12, -0.26),
      new THREE.Vector3(0, 0.22, -0.18)
    ],
    (t) => 0.048 + Math.sin(t * Math.PI) * 0.042,
    16,
    10
  );
  tail.add(new THREE.Mesh(tailGeo, snowFur));
  torso.add(tail);
  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.19, -0.02);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);
  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}
function buildUnicorn() {
  const root = new THREE.Group();
  const pearlWhite = furMat(0xfffcff, 0.84, { emissive: 0xfff0f8, emissiveIntensity: 0.08 });
  const creamMane = furMat(0xfaf0e2, 0.86);
  const goldHoof = stdMat(0xd9b382, 0.36, 0.35);
  const hornGold = stdMat(0xefc268, 0.22, 0.78, { emissive: 0xffcf68, emissiveIntensity: 0.25 });
  const pelvis = new THREE.Group();
  const baseHipY = 0.38;
  pelvis.position.y = baseHipY;
  root.add(pelvis);
  const legFL = makePlushQuadLeg(pearlWhite, goldHoof, 0.17, 0.16, 0.056, false);
  legFL.mount.position.set(-0.11, 0.01, 0.17);
  const legFR = makePlushQuadLeg(pearlWhite, goldHoof, 0.17, 0.16, 0.056, false);
  legFR.mount.position.set(0.11, 0.01, 0.17);
  const legBL = makePlushQuadLeg(pearlWhite, goldHoof, 0.17, 0.16, 0.060, true);
  legBL.mount.position.set(-0.11, 0.01, -0.17);
  const legBR = makePlushQuadLeg(pearlWhite, goldHoof, 0.17, 0.16, 0.060, true);
  legBR.mount.position.set(0.11, 0.01, -0.17);
  pelvis.add(legFL.mount, legFR.mount, legBL.mount, legBR.mount);
  const torso = new THREE.Group();
  pelvis.add(torso);
  const bodyWrap = buildSeamlessQuadTorsoMesh(pearlWhite, { length: 0.44, radius: 0.185, neckRise: 0.16 });
  const collar = buildFestiveBowCapelet({
    capeColor: 0x850e1a,
    topR: 0.155,
    isCollarOnly: true,
    bowZ: 0.175,
    bowY: -0.02
  });
  collar.position.set(0, 0.23, 0.18);
  collar.rotation.x = 0.18;
  torso.add(bodyWrap, collar);
  const head = new THREE.Group();
  head.position.set(0, 0.40, 0.22);
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.21, 20, 16), pearlWhite);
  skull.scale.set(1.06, 1.02, 1.04);
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.155, 16, 12), pearlWhite);
  muzzle.scale.set(1.08, 0.72, 0.92);
  muzzle.position.set(0, -0.06, 0.085);
  head.add(skull, muzzle);
  addSoulfulEyes(head, {
    xOff: 0.088,
    y: -0.005,
    z: 0.175,
    eyeR: 0.044,
    irisColor: 0x4e3268,
    blushColor: 0xffb2c6,
    tiltY: 0.16
  });
  [-0.026, 0.026].forEach((nx) => {
    const nostril = new THREE.Mesh(new THREE.SphereGeometry(0.008, 6, 6), stdMat(0xd99ca8, 0.5));
    nostril.position.set(nx, -0.055, 0.222);
    head.add(nostril);
  });
  const horn = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.28, 14), hornGold);
  horn.position.set(0, 0.27, 0.08);
  horn.rotation.x = 0.18;
  head.add(horn);
  for (let r = 0; r < 4; r++) {
    const spiral = new THREE.Mesh(new THREE.TorusGeometry(0.036 - r * 0.007, 0.006, 6, 14), hornGold);
    spiral.rotation.x = Math.PI / 2 + 0.32;
    spiral.position.set(0, 0.17 + r * 0.048, 0.065 + r * 0.008);
    head.add(spiral);
  }
  const forelockGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(-0.02, 0.20, 0.08),
      new THREE.Vector3(-0.08, 0.15, 0.17),
      new THREE.Vector3(0.04, 0.11, 0.19)
    ],
    (t) => 0.048 * (1 - t * 0.55),
    12,
    8
  );
  const sideManeGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0.14, 0.14, 0.0),
      new THREE.Vector3(0.19, 0.0, -0.04),
      new THREE.Vector3(0.17, -0.16, -0.02),
      new THREE.Vector3(0.21, -0.24, 0.03)
    ],
    (t) => 0.056 * (1 - t * 0.45),
    14,
    8
  );
  head.add(new THREE.Mesh(forelockGeo, creamMane), new THREE.Mesh(sideManeGeo, creamMane));
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.13, 10), pearlWhite);
    ear.scale.set(1, 1, 0.55);
    ear.position.set(s * 0.125, 0.20, -0.01);
    ear.rotation.z = -s * 0.22;
    head.add(ear);
  });
  const tail = new THREE.Group();
  tail.position.set(0, 0.14, -0.24);
  const uniTailGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.08, -0.12),
      new THREE.Vector3(0, -0.08, -0.20),
      new THREE.Vector3(0, -0.18, -0.12)
    ],
    (t) => 0.058 + Math.sin(t * Math.PI) * 0.035,
    16,
    10
  );
  tail.add(new THREE.Mesh(uniTailGeo, creamMane));
  torso.add(tail);
  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.24, -0.02);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);
  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}
function buildPenguin() {
  const root = new THREE.Group();
  const charcoalFur = furMat(0x1e2026, 0.88);
  const snowBelly = furMat(0xffffff, 0.92);
  const orangeBeak = stdMat(0xf47e24, 0.38);
  const pelvis = new THREE.Group();
  const baseHipY = 0.16;
  pelvis.position.y = baseHipY;
  root.add(pelvis);
  const legL = makePlushBipedLeg(charcoalFur, orangeBeak, orangeBeak, 0.08, 0.07, 0.052);
  legL.mount.position.set(-0.105, 0.02, 0.02);
  const legR = makePlushBipedLeg(charcoalFur, orangeBeak, orangeBeak, 0.08, 0.07, 0.052);
  legR.mount.position.set(0.105, 0.02, 0.02);
  pelvis.add(legL.mount, legR.mount);
  const torso = new THREE.Group();
  pelvis.add(torso);
  const bodyGeo = createOrganicLatheBody(
    [[0.01, -0.02], [0.24, 0.03], [0.285, 0.18], [0.26, 0.34], [0.20, 0.46], [0.02, 0.50]],
    { segments: 24, scaleX: 1.04, scaleZ: 0.96 }
  );
  const body = new THREE.Mesh(bodyGeo, charcoalFur);
  body.castShadow = true;
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 14), snowBelly);
  belly.scale.set(0.95, 1.08, 0.66);
  belly.position.set(0, 0.22, 0.11);
  const collar = buildFestiveBowCapelet({
    capeColor: 0x850e1a,
    topR: 0.195,
    isCollarOnly: true,
    bowZ: 0.215,
    bowY: -0.02
  });
  collar.position.set(0, 0.45, 0.01);
  torso.add(body, belly, collar);
  const armL = makePlushBipedArm(charcoalFur, charcoalFur, 0.15, 0.12, 0.045);
  armL.mount.position.set(-0.24, 0.40, 0);
  armL.mount.rotation.z = 0.28;
  const armR = makePlushBipedArm(charcoalFur, charcoalFur, 0.15, 0.12, 0.045);
  armR.mount.position.set(0.24, 0.40, 0);
  armR.mount.rotation.z = -0.28;
  torso.add(armL.mount, armR.mount);
  const head = new THREE.Group();
  head.position.y = 0.62;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.215, 20, 16), charcoalFur);
  skull.scale.set(1.06, 0.98, 1.0);
  head.add(skull);
  [-1, 1].forEach((s) => {
    const lobe = new THREE.Mesh(new THREE.SphereGeometry(0.118, 14, 12), snowBelly);
    lobe.scale.set(0.92, 1.05, 0.58);
    lobe.position.set(s * 0.064, -0.015, 0.13);
    head.add(lobe);
  });
  const beakTop = new THREE.Mesh(new THREE.ConeGeometry(0.046, 0.085, 4), orangeBeak);
  beakTop.rotation.x = Math.PI / 2;
  beakTop.rotation.y = Math.PI / 4;
  beakTop.scale.set(1.25, 1.0, 0.62);
  beakTop.position.set(0, -0.025, 0.22);
  head.add(beakTop);
  addSoulfulEyes(head, { xOff: 0.078, y: 0.012, z: 0.185, eyeR: 0.033, irisColor: 0x261412, blushColor: 0xffaebc, tiltY: 0.14 });
  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.26);
  torso.add(backSocket);
  return { root, rig: 'biped', baseHipY, backSocket, joints: { pelvis, torso, head, legL, legR, armL, armR } };
}
function buildCat() {
  const root = new THREE.Group();
  const peachFur = furMat(0xf4be7e, 0.9);
  const creamMat = furMat(0xfffaf2, 0.92);
  const pelvis = new THREE.Group();
  const baseHipY = 0.33;
  pelvis.position.y = baseHipY;
  root.add(pelvis);
  const legFL = makePlushQuadLeg(peachFur, creamMat, 0.15, 0.15, 0.045, false);
  legFL.mount.position.set(-0.095, 0.01, 0.17);
  const legFR = makePlushQuadLeg(peachFur, creamMat, 0.15, 0.15, 0.045, false);
  legFR.mount.position.set(0.095, 0.01, 0.17);
  const legBL = makePlushQuadLeg(peachFur, creamMat, 0.15, 0.15, 0.048, true);
  legBL.mount.position.set(-0.095, 0.01, -0.17);
  const legBR = makePlushQuadLeg(peachFur, creamMat, 0.15, 0.15, 0.048, true);
  legBR.mount.position.set(0.095, 0.01, -0.17);
  pelvis.add(legFL.mount, legFR.mount, legBL.mount, legBR.mount);
  const torso = new THREE.Group();
  pelvis.add(torso);
  const bodyWrap = buildSeamlessQuadTorsoMesh(peachFur, { length: 0.42, radius: 0.165, neckRise: 0.13 });
  const collar = buildFestiveBowCapelet({ capeColor: 0x8c0e1c, topR: 0.125, isCollarOnly: true, bowZ: 0.145, bowY: -0.015 });
  collar.position.set(0, 0.18, 0.18);
  collar.rotation.x = 0.2;
  torso.add(bodyWrap, collar);
  const head = new THREE.Group();
  head.position.set(0, 0.31, 0.24);
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.18, 18, 16), peachFur);
  skull.scale.set(1.12, 0.96, 0.98);
  const cheeks = new THREE.Mesh(new THREE.SphereGeometry(0.15, 14, 12), creamMat);
  cheeks.scale.set(1.22, 0.62, 0.88);
  cheeks.position.set(0, -0.048, 0.055);
  head.add(skull, cheeks);
  addSoulfulEyes(head, { xOff: 0.075, y: 0.015, z: 0.15, eyeR: 0.036, irisColor: 0x7c481c, tiltY: 0.16 });
  addSnoutAndWSmile(head, { y: -0.025, z: 0.185, noseR: 0.019, noseColor: 0xf08c9a, mouthWidth: 0.022 });
  [-1, 1].forEach((s) => {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.062, 0.14, 10), peachFur);
    ear.scale.set(1, 1, 0.55);
    ear.position.set(s * 0.115, 0.15, 0);
    ear.rotation.z = -s * 0.24;
    const earIn = new THREE.Mesh(new THREE.ConeGeometry(0.038, 0.10, 8), furMat(0xfad2d8, 0.85));
    earIn.scale.set(1, 1, 0.35);
    earIn.position.set(s * 0.115, 0.145, 0.018);
    earIn.rotation.z = -s * 0.24;
    head.add(ear, earIn);
  });
  const tail = new THREE.Group();
  tail.position.set(0, 0.10, -0.22);
  const tailGeo = createTaperedCurveGeo(
    [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.15, -0.10),
      new THREE.Vector3(0, 0.34, -0.06),
      new THREE.Vector3(0, 0.40, 0.04)
    ],
    (t) => 0.038 + Math.sin(t * Math.PI) * 0.012,
    16,
    8
  );
  tail.add(new THREE.Mesh(tailGeo, peachFur));
  torso.add(tail);
  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.21, -0.02);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);
  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}
function buildParrot() {
  const root = new THREE.Group();
  const greenMat = furMat(0x28b85a, 0.78);
  const redMat = furMat(0xe02c38, 0.76);
  const goldMat = furMat(0xffd23f, 0.74);
  const blueMat = furMat(0x287ce0, 0.76);
  const beakMat = stdMat(0x2b282c, 0.35);
  const footMat = stdMat(0xe6a656, 0.6);
  const pelvis = new THREE.Group();
  const baseHipY = 0.22;
  pelvis.position.y = baseHipY;
  root.add(pelvis);
  const legL = makePlushBipedLeg(footMat, footMat, footMat, 0.09, 0.09, 0.032);
  legL.mount.position.set(-0.075, 0.02, 0);
  const legR = makePlushBipedLeg(footMat, footMat, footMat, 0.09, 0.09, 0.032);
  legR.mount.position.set(0.075, 0.02, 0);
  pelvis.add(legL.mount, legR.mount);
  const torso = new THREE.Group();
  pelvis.add(torso);
  const bodyGeo = createOrganicLatheBody(
    [[0.01, -0.02], [0.16, 0.04], [0.21, 0.20], [0.19, 0.36], [0.14, 0.46], [0.02, 0.49]],
    { segments: 20, scaleX: 0.96, scaleZ: 0.98 }
  );
  const body = new THREE.Mesh(bodyGeo, greenMat);
  body.castShadow = true;
  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.175, 14, 12), goldMat);
  chest.scale.set(0.88, 1.15, 0.62);
  chest.position.set(0, 0.24, 0.09);
  torso.add(body, chest);
  const makeParrotWing = (side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.18, 0.36, -0.02);
    const wMain = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), redMat);
    wMain.scale.set(0.32, 1.35, 0.85);
    wMain.position.set(side * 0.04, -0.14, -0.02);
    const wTip = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8), blueMat);
    wTip.scale.set(0.25, 1.4, 0.68);
    wTip.position.set(side * 0.05, -0.26, -0.07);
    pivot.add(wMain, wTip);
    return pivot;
  };
  const wingL = makeParrotWing(-1);
  const wingR = makeParrotWing(1);
  torso.add(wingL, wingR);
  const tail = new THREE.Group();
  tail.position.set(0, 0.10, -0.17);
  [-0.065, 0, 0.065].forEach((tx, idx) => {
    const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.04, 0.30, 6, 8), idx === 1 ? redMat : blueMat);
    f.rotation.x = 0.85;
    f.rotation.z = tx * 1.4;
    f.position.set(tx, -0.08, -0.14);
    tail.add(f);
  });
  torso.add(tail);
  const head = new THREE.Group();
  head.position.y = 0.56;
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.165, 16, 14), redMat);
  const cheekPatch = new THREE.Mesh(new THREE.SphereGeometry(0.135, 12, 10), furMat(0xfffdf8, 0.85));
  cheekPatch.scale.set(1.12, 0.74, 0.65);
  cheekPatch.position.set(0, -0.01, 0.085);
  const upperBeak = new THREE.Mesh(new THREE.ConeGeometry(0.056, 0.13, 10), beakMat);
  upperBeak.rotation.x = Math.PI / 2 + 0.38;
  upperBeak.position.set(0, -0.02, 0.175);
  [-0.04, 0, 0.04].forEach((cx, i) => {
    const cr = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.12, 8), i === 1 ? goldMat : redMat);
    cr.position.set(cx, 0.18, -0.02);
    cr.rotation.x = -0.35;
    head.add(cr);
  });
  head.add(skull, cheekPatch, upperBeak);
  addSoulfulEyes(head, { xOff: 0.082, y: 0.028, z: 0.135, eyeR: 0.028, irisColor: 0x241612, tiltY: 0.22 });
  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.34, -0.2);
  torso.add(backSocket);
  return { root, rig: 'bird', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legL, legR, wingL, wingR } };
}
function buildDogBreed(breed) {
  const root = new THREE.Group();
  const isSamoyed = breed === 'samoyed';
  const isAlaskan = breed === 'alaskan';
  const isDoberman = breed === 'doberman';
  const primaryMat = isSamoyed
    ? furMat(0xffffff, 0.94, { emissive: 0xeef4ff, emissiveIntensity: 0.08 })
    : isAlaskan
      ? furMat(0x2f3542, 0.92)
      : stdMat(0x1b1c22, 0.44, 0.12);
  const secondaryMat = isSamoyed
    ? furMat(0xf8faff, 0.95)
    : isAlaskan
      ? furMat(0xfaf8f5, 0.94)
      : stdMat(0xc46b2e, 0.52, 0.06);
  const pelvis = new THREE.Group();
  const baseHipY = isDoberman ? 0.50 : 0.42;
  pelvis.position.y = baseHipY;
  root.add(pelvis);
  const legUpper = isDoberman ? 0.25 : 0.20;
  const legLower = isDoberman ? 0.24 : 0.19;
  const legRad = isDoberman ? 0.044 : 0.060;
  const legMat = isAlaskan ? secondaryMat : primaryMat;
  const legFL = makePlushQuadLeg(legMat, secondaryMat, legUpper, legLower, legRad, false);
  legFL.mount.position.set(-0.12, 0.01, 0.22);
  const legFR = makePlushQuadLeg(legMat, secondaryMat, legUpper, legLower, legRad, false);
  legFR.mount.position.set(0.12, 0.01, 0.22);
  const legBL = makePlushQuadLeg(legMat, secondaryMat, legUpper, legLower, legRad * 1.06, true);
  legBL.mount.position.set(-0.12, 0.01, -0.22);
  const legBR = makePlushQuadLeg(legMat, secondaryMat, legUpper, legLower, legRad * 1.06, true);
  legBR.mount.position.set(0.12, 0.01, -0.22);
  pelvis.add(legFL.mount, legFR.mount, legBL.mount, legBR.mount);
  const torso = new THREE.Group();
  pelvis.add(torso);
  const bodyWrap = buildSeamlessQuadTorsoMesh(primaryMat, {
    length: 0.52,
    radius: isDoberman ? 0.175 : 0.215,
    neckRise: isDoberman ? 0.24 : 0.17,
    slender: isDoberman ? 0.88 : 1.04
  });
  const chest = new THREE.Mesh(new THREE.SphereGeometry(isDoberman ? 0.145 : 0.20, 16, 12), secondaryMat);
  chest.scale.set(isDoberman ? 0.88 : 1.12, 1.04, 0.92);
  chest.position.set(0, 0.10, 0.22);
  const collar = buildFestiveBowCapelet({
    capeColor: 0x850e1a,
    topR: isDoberman ? 0.115 : 0.165,
    botR: 0.27,
    height: 0.14,
    isCollarOnly: isDoberman,
    bowZ: isDoberman ? 0.135 : 0.20,
    bowY: -0.01
  });
  collar.position.set(0, isDoberman ? 0.28 : 0.22, 0.22);
  collar.rotation.x = 0.22;
  torso.add(bodyWrap, chest, collar);
  const head = new THREE.Group();
  head.position.set(0, isDoberman ? 0.43 : 0.35, isDoberman ? 0.30 : 0.28);
  torso.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(isDoberman ? 0.145 : 0.19, 18, 16), primaryMat);
  skull.scale.set(isDoberman ? 0.94 : 1.10, 0.96, 1.02);
  head.add(skull);
  if (isAlaskan) {
    [-1, 1].forEach((s) => {
      const patch = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 10), secondaryMat);
      patch.scale.set(0.95, 1.05, 0.65);
      patch.position.set(s * 0.068, -0.008, 0.115);
      head.add(patch);
    });
  }
  const snout = new THREE.Mesh(
    new THREE.CapsuleGeometry(isDoberman ? 0.058 : 0.072, isDoberman ? 0.11 : 0.06, 8, 10),
    secondaryMat
  );
  snout.rotation.x = Math.PI / 2;
  snout.position.set(0, -0.036, isDoberman ? 0.145 : 0.145);
  head.add(snout);
  addSoulfulEyes(head, {
    xOff: isDoberman ? 0.064 : 0.082,
    y: 0.025,
    z: isDoberman ? 0.125 : 0.16,
    eyeR: isDoberman ? 0.027 : 0.034,
    irisColor: isAlaskan ? 0x4b709c : 0x5c3218,
    blushColor: isDoberman ? null : 0xff9fa8,
    browColor: isDoberman ? 0xc46b2e : null,
    tiltY: 0.16
  });
  addSnoutAndWSmile(head, {
    y: -0.024,
    z: isDoberman ? 0.22 : 0.198,
    noseR: 0.024,
    noseColor: 0x161418,
    mouthWidth: 0.024
  });
  [-1, 1].forEach((s) => {
    const earH = isDoberman ? 0.17 : 0.13;
    const ear = new THREE.Mesh(new THREE.ConeGeometry(isDoberman ? 0.044 : 0.062, earH, 10), primaryMat);
    ear.scale.set(1, 1, 0.55);
    ear.position.set(s * (isDoberman ? 0.085 : 0.125), isDoberman ? 0.17 : 0.165, -0.01);
    ear.rotation.z = -s * (isDoberman ? 0.1 : 0.22);
    head.add(ear);
  });
  const tail = new THREE.Group();
  tail.position.set(0, 0.14, -0.27);
  if (isDoberman) {
    const dTail = new THREE.Mesh(new THREE.CapsuleGeometry(0.026, 0.09, 6, 8), primaryMat);
    dTail.rotation.x = -0.65;
    dTail.position.set(0, 0.05, -0.05);
    tail.add(dTail);
  } else {
    const tMat = isSamoyed ? primaryMat : secondaryMat;
    const plumeGeo = createTaperedCurveGeo(
      [
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0.14, -0.11),
        new THREE.Vector3(0, 0.28, -0.06),
        new THREE.Vector3(0, 0.29, 0.08)
      ],
      (t) => 0.062 + Math.sin(t * Math.PI) * 0.10,
      18,
      12
    );
    tail.add(new THREE.Mesh(plumeGeo, tMat));
  }
  torso.add(tail);
  const backSocket = new THREE.Group();
  backSocket.position.set(0, 0.26, -0.02);
  backSocket.rotation.x = Math.PI / 2 - 0.18;
  torso.add(backSocket);
  return { root, rig: 'quadruped', baseHipY, backSocket, joints: { pelvis, torso, head, tail, legFL, legFR, legBL, legBR } };
}
function createPlayableAvatar(avatarId) {
  let av;
  switch (avatarId) {
    case 'gingerbread': av = buildGingerbread(); break;
    case 'reindeer': av = buildReindeer(); break;
    case 'snowman': av = buildSnowmanAvatar(); break;
    case 'nutcracker': av = buildQNutcracker(); break;
    case 'fox': av = buildFox(); break;
    case 'ferret': av = buildFerret(); break;
    case 'penguin': av = buildPenguin(); break;
    case 'cat': av = buildCat(); break;
    case 'bear': av = buildBearVariant(false); break;
    case 'polarBear': av = buildBearVariant(true); break;
    case 'parrot': av = buildParrot(); break;
    case 'unicorn': av = buildUnicorn(); break;
    case 'squirrel': av = buildSquirrel(); break;
    case 'hamster': av = buildHamsterInBall(); break;
    case 'alaskan': av = buildDogBreed('alaskan'); break;
    case 'samoyed': av = buildDogBreed('samoyed'); break;
    case 'doberman': av = buildDogBreed('doberman'); break;
    case 'santa':
    default:
      av = buildSanta();
      break;
  }
  const snowMat = getSnowDustingMat();
  if (av.rig === 'hamsterBall' && av.joints.ballGroup) {
    const ballSnow = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.35), snowMat);
    ballSnow.position.y = av.ballRadius * 0.65;
    av.joints.ballGroup.add(ballSnow);
  } else {
    if (av.joints.head) {
      const headSnow = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), snowMat);
      headSnow.scale.set(1.12, 0.28, 0.92);
      headSnow.position.set(0.02, 0.18, -0.02);
      av.joints.head.add(headSnow);
    }
    if (av.joints.torso) {
      const backSnow = new THREE.Mesh(new THREE.SphereGeometry(0.10, 10, 8), snowMat);
      backSnow.scale.set(1.18, 0.26, 1.02);
      backSnow.position.set(0, av.rig === 'quadruped' ? 0.22 : 0.44, av.rig === 'quadruped' ? -0.04 : -0.06);
      av.joints.torso.add(backSnow);
    }
  }
  return av;
}
/**
 * Ergonomic, Anatomical & Species-Specific Locomotion + Flight + Interaction Animator!
 */
function animateAvatarPose(avatar, state, dt, elapsed) {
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
  return { buildFlightPropMesh, createPlayableAvatar, animateAvatarPose, AVATAR_CATALOG, FLIGHT_PROPS };
})();
const __mod_22 = (() => {
const {
  AVATAR_CATALOG,
  FLIGHT_PROPS,
  animateAvatarPose,
  buildFlightPropMesh,
  createPlayableAvatar
} = __mod_23;
const TP_SETTINGS_KEY = 'fairy_christmas_town_tp_ui_v2';
const TP_AVATAR_KEY = 'fairy_christmas_town_tp_avatar_v2';
const DEFAULT_UI_CONFIG = {
  theme: 'xmas', // 'xmas' (Golden Star) | 'cny' (Cute Awakening Lion 醒狮)
  opacity: 0.92,
  color: '#ffd97d',
  scale: 1.0,
  sensitivity: 1.0,
  flightProp: 'angelWings',
  hideFlightProp: false,
  positions: {
    joystick: null,
    jump: null,
    run: null,
    crouch: null,
    fly: null,
    flyUp: null,
    flyDown: null
  }
};
function loadUiConfig() {
  try {
    const raw = localStorage.getItem(TP_SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_UI_CONFIG,
        ...parsed,
        positions: { ...DEFAULT_UI_CONFIG.positions, ...(parsed.positions || {}) }
      };
    }
  } catch {
  }
  return { ...DEFAULT_UI_CONFIG, positions: { ...DEFAULT_UI_CONFIG.positions } };
}
function saveUiConfig(cfg) {
  try {
    localStorage.setItem(TP_SETTINGS_KEY, JSON.stringify(cfg));
  } catch {
  }
}
function loadSavedAvatarId() {
  try {
    const id = localStorage.getItem(TP_AVATAR_KEY);
    if (id && AVATAR_CATALOG.some((a) => a.id === id)) return id;
  } catch {
  }
  return 'santa';
}
function shortestAngleDiff(from, to) {
  let diff = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}
const WORLD_COLLIDERS = {
  town: [
    { type: 'cyl', x: 0, z: -2.5, r: 1.65, maxY: 6.5 },
    { type: 'box', minX: 3.1, maxX: 8.6, minZ: -1.6, maxZ: 4.1, maxY: 5.8 },
    { type: 'box', minX: -9.6, maxX: -4.1, minZ: -4.8, maxZ: 0.6, maxY: 5.5 },
    { type: 'cyl', x: -5.2, z: 2.75, r: 0.9, maxY: 2.0 },
    { type: 'box', minX: -17.5, maxX: -10.0, minZ: -14.5, maxZ: -8.5, maxY: 11.0 },
    { type: 'box', minX: -9.5, maxX: -2.2, minZ: -16.8, maxZ: -11.0, maxY: 14.0 },
    { type: 'box', minX: -2.2, maxX: 2.6, minZ: -17.8, maxZ: -12.0, maxY: 18.0 }, // Center Tilted Clock Tower
    { type: 'box', minX: 2.8, maxX: 9.8, minZ: -16.8, maxZ: -11.0, maxY: 14.0 },
    { type: 'box', minX: 9.8, maxX: 16.5, minZ: -14.8, maxZ: -8.2, maxY: 20.0 } // Right Gothic Church Tower
  ],
  cabin: [
    { type: 'box', minX: -2.3, maxX: 2.3, minZ: -185.0, maxZ: -182.6, maxY: 4.5 },
    { type: 'box', minX: 2.3, maxX: 6.6, minZ: -182.8, maxZ: -179.4, maxY: 2.2 },
    { type: 'cyl', x: -4.2, z: -181.2, r: 1.35, maxY: 6.0 },
    { type: 'cyl', x: 5.5, z: -178.4, r: 0.72, maxY: 1.8 }
  ],
  snowGlobe: [
    { type: 'cyl', x: 160, z: 0, r: 1.65, maxY: 10.5 }
  ],
  photoWorld: [
    { type: 'cyl', x: -160, z: 0, r: 1.5, maxY: 10.2 }
  ]
};
function createThirdPersonController({
  scene,
  camera,
  renderer,
  controls,
  getCurrentWorld,
  getInteractionZones,
  onExecuteInteraction,
  onFlashTransition,
  showToast
}) {
  let active = false;
  let avatarId = loadSavedAvatarId();
  let avatar = null;
  let uiConfig = loadUiConfig();
  let editHudMode = false;
  const holder = new THREE.Group();
  holder.visible = false;
  scene.add(holder);
  const ENTITY_RADIUS = 0.46;
  const state = {
    pos: new THREE.Vector3(0, 0, 8.8),
    yaw: Math.PI,
    velY: 0,
    onGround: true,
    isRunning: false,
    isCrouching: false,
    isFlying: false,
    flyUpHeld: false,
    flyDownHeld: false,
    speedNorm: 0,
    frameMoveDist: 0,
    gaitPhase: 0,
    landSquash: 0,
    interactTimer: 0,
    autoWalkTarget: null,
    autoWalkDone: null
  };
  let camYaw = 0;
  let camPitch = 0.28;
  const camDist = 5.4;
  const _desiredCamPos = new THREE.Vector3();
  const _lookTarget = new THREE.Vector3();
  const joy = { x: 0, y: 0, pointerId: null };
  const keys = { w: false, a: false, s: false, d: false, up: false, down: false };
  const hudRoot = document.getElementById('tp-hud');
  const joyWrap = document.getElementById('tp-joystick-wrap');
  const joyBase = document.getElementById('tp-joystick-base');
  const joyThumb = document.getElementById('tp-joystick-thumb');
  const btnJump = document.getElementById('tp-btn-jump');
  const btnRun = document.getElementById('tp-btn-run');
  const btnCrouch = document.getElementById('tp-btn-crouch');
  const btnFly = document.getElementById('tp-btn-fly');
  const btnFlyUp = document.getElementById('tp-btn-fly-up');
  const btnFlyDown = document.getElementById('tp-btn-fly-down');
  const btnInteract = document.getElementById('tp-interact-btn');
  const btnHideProp = document.getElementById('btn-tp-hide-prop');
  const btnToggleMode = document.getElementById('btn-toggle-tp');
  const btnOpenAvatar = document.getElementById('btn-tp-avatar');
  const btnOpenSettings = document.getElementById('btn-tp-settings');
  const avatarModal = document.getElementById('tp-avatar-modal');
  const avatarGrid = document.getElementById('tp-avatar-grid');
  const avatarClose = document.getElementById('tp-avatar-close');
  const avatarTabBtns = Array.from(document.querySelectorAll('.tp-cat-tab'));
  let activeAvatarTab = 'christmas';
  const settingsPanel = document.getElementById('tp-settings-panel');
  const settingsClose = document.getElementById('tp-settings-close');
  const btnThemeXmas = document.getElementById('tp-theme-xmas');
  const btnThemeCny = document.getElementById('tp-theme-cny');
  const sliderOpacity = document.getElementById('tp-ui-opacity');
  const inputColor = document.getElementById('tp-ui-color');
  const sliderScale = document.getElementById('tp-ui-scale');
  const sliderSens = document.getElementById('tp-cam-sens');
  const propSelect = document.getElementById('tp-flight-prop-select');
  const btnResetUi = document.getElementById('tp-ui-reset');
  const valOpacity = document.getElementById('tp-val-opacity');
  const valScale = document.getElementById('tp-val-scale');
  const valSens = document.getElementById('tp-val-sens');
  const draggableNodes = {
    joystick: joyWrap,
    jump: btnJump,
    run: btnRun,
    crouch: btnCrouch,
    fly: btnFly,
    flyUp: btnFlyUp,
    flyDown: btnFlyDown
  };
  if (propSelect) {
    propSelect.innerHTML = '';
    FLIGHT_PROPS.forEach((fp) => {
      const opt = document.createElement('option');
      opt.value = fp.id;
      opt.textContent = `${fp.icon} ${fp.name}`;
      propSelect.appendChild(opt);
    });
  }
  function getWorldSpawn(worldKey) {
    if (worldKey === 'cabin') return { pos: new THREE.Vector3(0, 0, -175.6), yaw: Math.PI, camYaw: 0 };
    if (worldKey === 'snowGlobe') return { pos: new THREE.Vector3(160, 0, 7.8), yaw: Math.PI, camYaw: 0 };
    if (worldKey === 'photoWorld') return { pos: new THREE.Vector3(-160, 0, 9.2), yaw: Math.PI, camYaw: 0 };
    if (worldKey === 'gingerbread') return { pos: new THREE.Vector3(4.5, 0, 8.6), yaw: Math.PI, camYaw: 0 };
    if (worldKey === 'carolStage') return { pos: new THREE.Vector3(-5.0, 0, 8.6), yaw: Math.PI, camYaw: 0 };
    return { pos: new THREE.Vector3(0, 0, 8.8), yaw: Math.PI, camYaw: 0 };
  }
  function resolveSolidCollisions(worldKey, p) {
    if (p.y < 0) p.y = 0;
    const maxCeil = worldKey === 'cabin' ? 7.6 : worldKey === 'snowGlobe' ? 13.5 : 22.0;
    if (p.y > maxCeil) p.y = maxCeil;
    if (worldKey === 'cabin') {
      p.x = THREE.MathUtils.clamp(p.x, -7.2 + ENTITY_RADIUS, 7.2 - ENTITY_RADIUS);
      p.z = THREE.MathUtils.clamp(p.z, -184.5 + ENTITY_RADIUS, -172.8 - ENTITY_RADIUS);
    } else if (worldKey === 'snowGlobe') {
      const dx = p.x - 160;
      const dz = p.z;
      const maxR = Math.max(2.0, Math.sqrt(Math.max(4, 15.6 * 15.6 - p.y * p.y * 0.45)) - ENTITY_RADIUS);
      const r = Math.hypot(dx, dz);
      if (r > maxR) {
        p.x = 160 + (dx / r) * maxR;
        p.z = (dz / r) * maxR;
      }
    } else if (worldKey === 'photoWorld') {
      const dx = p.x + 160;
      const dz = p.z;
      const r = Math.hypot(dx, dz);
      if (r > 17.5) {
        p.x = -160 + (dx / r) * 17.5;
        p.z = (dz / r) * 17.5;
      }
    } else {
      p.x = THREE.MathUtils.clamp(p.x, -21.2, 21.2);
      p.z = THREE.MathUtils.clamp(p.z, -18.2, 21.2);
    }
    const listKey =
      worldKey === 'cabin' ? 'cabin' : worldKey === 'snowGlobe' ? 'snowGlobe' : worldKey === 'photoWorld' ? 'photoWorld' : 'town';
    const colliders = WORLD_COLLIDERS[listKey] || [];
    for (const c of colliders) {
      if (p.y > c.maxY) continue;
      if (c.type === 'cyl') {
        const dx = p.x - c.x;
        const dz = p.z - c.z;
        const dist = Math.hypot(dx, dz);
        const minD = c.r + ENTITY_RADIUS;
        if (dist < minD) {
          const nx = dist > 1e-4 ? dx / dist : 0;
          const nz = dist > 1e-4 ? dz / dist : 1;
          p.x = c.x + nx * minD;
          p.z = c.z + nz * minD;
        }
      } else if (c.type === 'box') {
        const clampedX = THREE.MathUtils.clamp(p.x, c.minX, c.maxX);
        const clampedZ = THREE.MathUtils.clamp(p.z, c.minZ, c.maxZ);
        const dx = p.x - clampedX;
        const dz = p.z - clampedZ;
        const distSq = dx * dx + dz * dz;
        if (distSq < ENTITY_RADIUS * ENTITY_RADIUS) {
          if (distSq > 1e-6) {
            const dist = Math.sqrt(distSq);
            p.x = clampedX + (dx / dist) * ENTITY_RADIUS;
            p.z = clampedZ + (dz / dist) * ENTITY_RADIUS;
          } else {
            const dl = Math.abs(p.x - c.minX);
            const dr = Math.abs(c.maxX - p.x);
            const dt = Math.abs(p.z - c.minZ);
            const db = Math.abs(c.maxZ - p.z);
            const m = Math.min(dl, dr, dt, db);
            if (m === dl) p.x = c.minX - ENTITY_RADIUS;
            else if (m === dr) p.x = c.maxX + ENTITY_RADIUS;
            else if (m === dt) p.z = c.minZ - ENTITY_RADIUS;
            else p.z = c.maxZ + ENTITY_RADIUS;
          }
        }
      }
    }
  }
  function attachFlightPropToAvatar() {
    if (!avatar || !avatar.backSocket) return;
    while (avatar.backSocket.children.length > 0) {
      avatar.backSocket.remove(avatar.backSocket.children[0]);
    }
    const propId = uiConfig.flightProp || 'angelWings';
    const fp = buildFlightPropMesh(propId);
    fp.group.visible = !uiConfig.hideFlightProp && propId !== 'none';
    avatar.backSocket.add(fp.group);
    avatar.flightProp = fp;
  }
  function spawnAvatarModel(id) {
    if (avatar) holder.remove(avatar.root);
    avatarId = id;
    avatar = createPlayableAvatar(id);
    holder.add(avatar.root);
    attachFlightPropToAvatar();
    try {
      localStorage.setItem(TP_AVATAR_KEY, id);
    } catch {
    }
    const meta = AVATAR_CATALOG.find((a) => a.id === id);
    if (btnOpenAvatar && meta) {
      btnOpenAvatar.textContent = `${meta.icon} 切换形象`;
    }
  }
  spawnAvatarModel(avatarId);
  function syncActionButtonVisuals() {
    if (btnRun) {
      btnRun.classList.toggle('active', state.isRunning);
      const lbl = btnRun.querySelector('.tp-btn-lbl');
      const ico = btnRun.querySelector('.tp-btn-ico');
      if (lbl) lbl.textContent = state.isRunning ? '奔跑' : '行走';
      if (ico) ico.textContent = state.isRunning ? '🏃' : '🚶';
    }
    if (btnCrouch) btnCrouch.classList.toggle('active', state.isCrouching);
    if (btnFly) btnFly.classList.toggle('active', state.isFlying);
    if (btnFlyUp) btnFlyUp.classList.toggle('hidden', !state.isFlying && !editHudMode);
    if (btnFlyDown) btnFlyDown.classList.toggle('hidden', !state.isFlying && !editHudMode);
    if (btnHideProp) {
      btnHideProp.classList.toggle('active', uiConfig.hideFlightProp);
      btnHideProp.textContent = uiConfig.hideFlightProp ? '✨ 显示飞行道具' : '🙈 隐藏飞行道具';
    }
  }
  function applyUiCustomization() {
    if (!hudRoot) return;
    hudRoot.dataset.theme = uiConfig.theme === 'cny' ? 'cny' : 'xmas';
    hudRoot.style.setProperty('--tp-opacity', String(uiConfig.opacity));
    hudRoot.style.setProperty('--tp-accent', uiConfig.color || '#ffd97d');
    hudRoot.style.setProperty('--tp-scale', String(uiConfig.scale));
    hudRoot.classList.toggle('edit-layout', editHudMode);
    if (btnThemeXmas) btnThemeXmas.classList.toggle('active', uiConfig.theme === 'xmas');
    if (btnThemeCny) btnThemeCny.classList.toggle('active', uiConfig.theme === 'cny');
    if (sliderOpacity) sliderOpacity.value = String(Math.round(uiConfig.opacity * 100));
    if (valOpacity) valOpacity.textContent = `${Math.round(uiConfig.opacity * 100)}%`;
    if (inputColor) inputColor.value = uiConfig.color || '#ffd97d';
    if (sliderScale) sliderScale.value = String(uiConfig.scale);
    if (valScale) valScale.textContent = `${Math.round(uiConfig.scale * 100)}%`;
    if (sliderSens) sliderSens.value = String(uiConfig.sensitivity);
    if (valSens) valSens.textContent = `${uiConfig.sensitivity.toFixed(1)}×`;
    if (propSelect) propSelect.value = uiConfig.flightProp || 'angelWings';
    attachFlightPropToAvatar();
    syncActionButtonVisuals();
    for (const [key, node] of Object.entries(draggableNodes)) {
      if (!node) continue;
      const savedPos = uiConfig.positions[key];
      if (savedPos && typeof savedPos.left === 'number' && typeof savedPos.top === 'number') {
        node.style.left = `${Math.min(window.innerWidth - 54, Math.max(8, savedPos.left))}px`;
        node.style.top = `${Math.min(window.innerHeight - 54, Math.max(8, savedPos.top))}px`;
        node.style.right = 'auto';
        node.style.bottom = 'auto';
      } else {
        node.style.left = '';
        node.style.top = '';
        node.style.right = '';
        node.style.bottom = '';
      }
    }
  }
  applyUiCustomization();
  function bindLayoutDrag(key, node) {
    if (!node) return;
    let dragPid = null;
    let offX = 0;
    let offY = 0;
    node.addEventListener('pointerdown', (e) => {
      if (!editHudMode) return;
      e.preventDefault();
      e.stopPropagation();
      dragPid = e.pointerId;
      const rect = node.getBoundingClientRect();
      offX = e.clientX - rect.left;
      offY = e.clientY - rect.top;
      node.setPointerCapture?.(e.pointerId);
    });
    node.addEventListener('pointermove', (e) => {
      if (!editHudMode || dragPid !== e.pointerId) return;
      e.preventDefault();
      e.stopPropagation();
      const rect = node.getBoundingClientRect();
      const left = THREE.MathUtils.clamp(e.clientX - offX, 8, window.innerWidth - rect.width - 8);
      const top = THREE.MathUtils.clamp(e.clientY - offY, 8, window.innerHeight - rect.height - 8);
      node.style.left = `${left}px`;
      node.style.top = `${top}px`;
      node.style.right = 'auto';
      node.style.bottom = 'auto';
      uiConfig.positions[key] = { left: Math.round(left), top: Math.round(top) };
    });
    const endDrag = (e) => {
      if (dragPid !== e.pointerId) return;
      dragPid = null;
      node.releasePointerCapture?.(e.pointerId);
      saveUiConfig(uiConfig);
    };
    node.addEventListener('pointerup', endDrag);
    node.addEventListener('pointercancel', endDrag);
  }
  Object.entries(draggableNodes).forEach(([k, n]) => bindLayoutDrag(k, n));
  function updateJoystickFromPointer(clientX, clientY) {
    if (!joyBase || !joyThumb) return;
    const rect = joyBase.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const maxR = rect.width * 0.38;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    joy.x = dx / maxR;
    joy.y = dy / maxR;
    joyThumb.style.transform = `translate(${dx}px, ${dy}px)`;
  }
  function resetJoystick() {
    joy.x = 0;
    joy.y = 0;
    joy.pointerId = null;
    if (joyThumb) joyThumb.style.transform = 'translate(0px, 0px)';
  }
  if (joyBase) {
    joyBase.addEventListener('pointerdown', (e) => {
      if (!active || editHudMode) return;
      e.preventDefault();
      e.stopPropagation();
      joy.pointerId = e.pointerId;
      joyBase.setPointerCapture?.(e.pointerId);
      updateJoystickFromPointer(e.clientX, e.clientY);
    });
    joyBase.addEventListener('pointermove', (e) => {
      if (joy.pointerId !== e.pointerId || editHudMode) return;
      e.preventDefault();
      e.stopPropagation();
      updateJoystickFromPointer(e.clientX, e.clientY);
    });
    const endJoy = (e) => {
      if (joy.pointerId !== e.pointerId) return;
      joyBase.releasePointerCapture?.(e.pointerId);
      resetJoystick();
    };
    joyBase.addEventListener('pointerup', endJoy);
    joyBase.addEventListener('pointercancel', endJoy);
  }
  function triggerJump() {
    if (!active || editHudMode) return;
    if (state.isFlying) {
      state.pos.y += 0.9;
      return;
    }
    if (state.onGround) {
      if (state.isCrouching) {
        state.isCrouching = false;
        syncActionButtonVisuals();
      }
      state.velY = 6.2;
      state.onGround = false;
    }
  }
  function toggleFlightMode() {
    if (!active || editHudMode) return;
    state.isFlying = !state.isFlying;
    if (state.isFlying) {
      state.isCrouching = false;
      state.onGround = false;
      state.velY = 0;
      if (state.pos.y < 1.0) state.pos.y = 1.2;
      const meta = AVATAR_CATALOG.find((a) => a.id === avatarId);
      showToast?.(
        meta?.naturalFly
          ? `✨ ${meta.icon} ${meta.name}已展翅起飞！按右侧「上升 / 下降」或 E / Q 自由翱翔～`
          : '🪽 已开启飞行模式！按右侧「上升 / 下降」自由高低飞行，可在右上角切换翅膀/喷射背包/滑翔翼～',
        3600
      );
    } else {
      state.flyUpHeld = false;
      state.flyDownHeld = false;
      state.velY = 0;
    }
    syncActionButtonVisuals();
  }
  if (btnJump) {
    btnJump.addEventListener('pointerdown', (e) => {
      if (editHudMode) return;
      e.stopPropagation();
      triggerJump();
    });
  }
  if (btnRun) {
    btnRun.addEventListener('click', (e) => {
      if (editHudMode) return;
      e.stopPropagation();
      state.isRunning = !state.isRunning;
      if (state.isRunning) state.isCrouching = false;
      syncActionButtonVisuals();
    });
  }
  if (btnCrouch) {
    btnCrouch.addEventListener('click', (e) => {
      if (editHudMode) return;
      e.stopPropagation();
      if (state.isFlying) state.isFlying = false;
      state.isCrouching = !state.isCrouching;
      if (state.isCrouching) state.isRunning = false;
      syncActionButtonVisuals();
    });
  }
  if (btnFly) {
    btnFly.addEventListener('click', (e) => {
      if (editHudMode) return;
      e.stopPropagation();
      toggleFlightMode();
    });
  }
  function bindHoldBtn(el, onState) {
    if (!el) return;
    el.addEventListener('pointerdown', (e) => {
      if (editHudMode) return;
      e.preventDefault();
      e.stopPropagation();
      el.setPointerCapture?.(e.pointerId);
      onState(true);
    });
    const end = (e) => {
      el.releasePointerCapture?.(e.pointerId);
      onState(false);
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }
  bindHoldBtn(btnFlyUp, (v) => (state.flyUpHeld = v));
  bindHoldBtn(btnFlyDown, (v) => (state.flyDownHeld = v));
  if (btnHideProp) {
    btnHideProp.addEventListener('click', () => {
      uiConfig.hideFlightProp = !uiConfig.hideFlightProp;
      applyUiCustomization();
      saveUiConfig(uiConfig);
    });
  }
  window.addEventListener('keydown', (e) => {
    if (!active) return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    const k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') keys.w = true;
    if (k === 's' || k === 'arrowdown') keys.s = true;
    if (k === 'a' || k === 'arrowleft') keys.a = true;
    if (k === 'd' || k === 'arrowright') keys.d = true;
    if (k === 'e') keys.up = true;
    if (k === 'q') keys.down = true;
    if (k === 'f') toggleFlightMode();
    if (k === ' ') {
      e.preventDefault();
      if (state.isFlying) keys.up = true;
      else triggerJump();
    }
    if (k === 'shift') {
      state.isRunning = !state.isRunning;
      if (state.isRunning) state.isCrouching = false;
      syncActionButtonVisuals();
    }
    if (k === 'c') {
      if (state.isFlying) keys.down = true;
      else {
        state.isCrouching = !state.isCrouching;
        if (state.isCrouching) state.isRunning = false;
        syncActionButtonVisuals();
      }
    }
  });
  window.addEventListener('keyup', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') keys.w = false;
    if (k === 's' || k === 'arrowdown') keys.s = false;
    if (k === 'a' || k === 'arrowleft') keys.a = false;
    if (k === 'd' || k === 'arrowright') keys.d = false;
    if (k === 'e' || k === ' ') keys.up = false;
    if (k === 'q' || k === 'c') keys.down = false;
  });
  let nearbyZone = null;
  function updateProximityInteraction() {
    if (!active || !btnInteract || !getInteractionZones) {
      if (btnInteract) btnInteract.classList.add('hidden');
      nearbyZone = null;
      return;
    }
    const zones = getInteractionZones(getCurrentWorld()) || [];
    let best = null;
    let bestDist = Infinity;
    for (const z of zones) {
      const dist = Math.hypot(state.pos.x - z.x, state.pos.z - z.z);
      if (dist <= (z.radius || 3.4) && dist < bestDist) {
        best = z;
        bestDist = dist;
      }
    }
    nearbyZone = best;
    if (best) {
      btnInteract.textContent = best.label;
      btnInteract.classList.remove('hidden');
    } else {
      btnInteract.classList.add('hidden');
    }
  }
  if (btnInteract) {
    btnInteract.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!nearbyZone || state.interactTimer > 0) return;
      const zone = nearbyZone;
      state.yaw = Math.atan2(zone.x - state.pos.x, zone.z - state.pos.z);
      state.interactTimer = 1.0;
      const meta = AVATAR_CATALOG.find((a) => a.id === avatarId);
      const verb =
        meta?.interactStyle === 'ballBump'
          ? '滚着水晶球轻撞触发'
          : meta?.interactStyle === 'wingHop'
            ? '扑扇翅膀欢快跳起轻触'
            : meta?.interactStyle === 'noseNudge'
              ? '低头用鼻尖轻顶'
              : meta?.interactStyle === 'pawTap'
                ? '抬起小爪子轻拍'
                : '伸手拉动/轻触';
      if (zone.walkInto) {
        onExecuteInteraction?.(zone, 'prepare');
        showToast?.(`${meta?.icon || '✨'} ${meta?.name || '角色'}正在${verb}，步入其中～`, 2400);
        state.autoWalkTarget = new THREE.Vector3(zone.walkInto.x, state.pos.y, zone.walkInto.z);
        state.autoWalkDone = () => {
          onExecuteInteraction?.(zone, 'commit');
        };
      } else {
        showToast?.(`${meta?.icon || '✨'} ${meta?.name || '角色'}${verb}了「${zone.shortName || '互动点'}」！`, 2600);
        onExecuteInteraction?.(zone, 'commit');
      }
    });
  }
  let lookPointerId = null;
  let lastLookX = 0;
  let lastLookY = 0;
  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (!active || editHudMode) return;
    if (lookPointerId !== null) return;
    lookPointerId = e.pointerId;
    lastLookX = e.clientX;
    lastLookY = e.clientY;
  });
  window.addEventListener('pointermove', (e) => {
    if (!active || lookPointerId !== e.pointerId) return;
    const dx = e.clientX - lastLookX;
    const dy = e.clientY - lastLookY;
    lastLookX = e.clientX;
    lastLookY = e.clientY;
    const sens = 0.0052 * (uiConfig.sensitivity || 1.0);
    camYaw -= dx * sens;
    camPitch = THREE.MathUtils.clamp(camPitch + dy * sens, 0.05, 0.95);
  });
  const endLook = (e) => {
    if (lookPointerId === e.pointerId) lookPointerId = null;
  };
  window.addEventListener('pointerup', endLook);
  window.addEventListener('pointercancel', endLook);
  function renderAvatarGrid() {
    if (!avatarGrid) return;
    avatarGrid.innerHTML = '';
    const items = AVATAR_CATALOG.filter((a) => a.category === activeAvatarTab);
    items.forEach((item) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `tp-avatar-card${item.id === avatarId ? ' selected' : ''}`;
      card.innerHTML = `
        <span class="tp-av-icon">${item.icon}</span>
        <span class="tp-av-name">${item.name}${item.naturalFly ? ' 🪽' : ''}</span>
        <span class="tp-av-desc">${item.desc}</span>
      `;
      card.addEventListener('click', () => {
        spawnAvatarModel(item.id);
        renderAvatarGrid();
        state.velY = 2.8;
        state.onGround = false;
        showToast?.(`✨ 已变身为：${item.icon} ${item.name}！`, 2600);
        if (avatarModal) avatarModal.classList.add('hidden');
      });
      avatarGrid.appendChild(card);
    });
  }
  avatarTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeAvatarTab = btn.dataset.cat || 'christmas';
      avatarTabBtns.forEach((b) => b.classList.toggle('active', b === btn));
      renderAvatarGrid();
    });
  });
  if (btnOpenAvatar && avatarModal) {
    btnOpenAvatar.addEventListener('click', () => {
      renderAvatarGrid();
      avatarModal.classList.toggle('hidden');
    });
  }
  if (avatarClose && avatarModal) {
    avatarClose.addEventListener('click', () => avatarModal.classList.add('hidden'));
  }
  function setEditHudMode(on) {
    editHudMode = Boolean(on);
    if (settingsPanel) settingsPanel.classList.toggle('hidden', !editHudMode);
    if (btnOpenSettings) btnOpenSettings.classList.toggle('active', editHudMode);
    applyUiCustomization();
    if (editHudMode) {
      resetJoystick();
      showToast?.('🎛️ 已开启按键自定义：拖动左下角摇杆与右侧按键调整位置，可切换飞行道具与装扮！', 3400);
    }
  }
  if (btnOpenSettings) btnOpenSettings.addEventListener('click', () => setEditHudMode(!editHudMode));
  if (settingsClose) settingsClose.addEventListener('click', () => setEditHudMode(false));
  if (btnThemeXmas) {
    btnThemeXmas.addEventListener('click', () => {
      uiConfig.theme = 'xmas';
      applyUiCustomization();
      saveUiConfig(uiConfig);
    });
  }
  if (btnThemeCny) {
    btnThemeCny.addEventListener('click', () => {
      uiConfig.theme = 'cny';
      applyUiCustomization();
      saveUiConfig(uiConfig);
    });
  }
  if (propSelect) {
    propSelect.addEventListener('change', () => {
      uiConfig.flightProp = propSelect.value;
      applyUiCustomization();
      saveUiConfig(uiConfig);
    });
  }
  if (sliderOpacity) {
    sliderOpacity.addEventListener('input', () => {
      uiConfig.opacity = THREE.MathUtils.clamp(Number(sliderOpacity.value) / 100, 0.25, 1.0);
      applyUiCustomization();
      saveUiConfig(uiConfig);
    });
  }
  if (inputColor) {
    inputColor.addEventListener('input', () => {
      uiConfig.color = inputColor.value;
      applyUiCustomization();
      saveUiConfig(uiConfig);
    });
  }
  if (sliderScale) {
    sliderScale.addEventListener('input', () => {
      uiConfig.scale = THREE.MathUtils.clamp(Number(sliderScale.value), 0.65, 1.45);
      applyUiCustomization();
      saveUiConfig(uiConfig);
    });
  }
  if (sliderSens) {
    sliderSens.addEventListener('input', () => {
      uiConfig.sensitivity = THREE.MathUtils.clamp(Number(sliderSens.value), 0.3, 2.5);
      applyUiCustomization();
      saveUiConfig(uiConfig);
    });
  }
  if (btnResetUi) {
    btnResetUi.addEventListener('click', () => {
      uiConfig = { ...DEFAULT_UI_CONFIG, positions: { ...DEFAULT_UI_CONFIG.positions } };
      applyUiCustomization();
      saveUiConfig(uiConfig);
      showToast?.('✨ 已恢复所有第三人称按键默认位置、装扮与飞行道具！', 2400);
    });
  }
  function snapCameraBehindPlayer() {
    const hDist = Math.cos(camPitch) * camDist;
    const vDist = Math.sin(camPitch) * camDist + 1.35;
    camera.position.set(
      state.pos.x + Math.sin(camYaw) * hDist,
      Math.max(0.75, state.pos.y + vDist),
      state.pos.z + Math.cos(camYaw) * hDist
    );
    controls.target.set(state.pos.x, state.pos.y + 0.95, state.pos.z);
    camera.lookAt(controls.target);
  }
  function repositionForWorld(worldKey) {
    const sp = getWorldSpawn(worldKey);
    state.pos.copy(sp.pos);
    state.yaw = sp.yaw;
    state.velY = 0;
    state.onGround = true;
    state.isFlying = false;
    state.autoWalkTarget = null;
    state.autoWalkDone = null;
    camYaw = sp.camYaw;
    camPitch = 0.28;
    holder.position.copy(state.pos);
    holder.rotation.y = state.yaw;
    syncActionButtonVisuals();
    if (active) snapCameraBehindPlayer();
  }
  function applyActiveState(nextActive) {
    active = nextActive;
    holder.visible = active;
    if (hudRoot) hudRoot.classList.toggle('hidden', !active);
    if (btnOpenSettings) btnOpenSettings.classList.toggle('hidden', !active);
    if (btnOpenAvatar) btnOpenAvatar.classList.toggle('hidden', !active);
    if (btnHideProp) btnHideProp.classList.toggle('hidden', !active);
    if (btnInteract) btnInteract.classList.add('hidden');
    if (btnToggleMode) {
      btnToggleMode.classList.toggle('active', active);
      btnToggleMode.textContent = active ? '🔙 退出第三人称' : '🚶 第三人称';
    }
    if (!active) {
      setEditHudMode(false);
      if (avatarModal) avatarModal.classList.add('hidden');
      resetJoystick();
      lookPointerId = null;
      state.isFlying = false;
      state.autoWalkTarget = null;
    } else {
      repositionForWorld(getCurrentWorld());
      syncActionButtonVisuals();
      const meta = AVATAR_CATALOG.find((a) => a.id === avatarId);
      showToast?.(
        `✨ 已进入第三人称漫游（${meta ? meta.icon + meta.name : '圣诞老人'}）！靠近建筑/道具会出现专属交互按钮，可按「飞行」自由飞翔～`,
        4600
      );
    }
  }
  function setEnabled(nextActive) {
    if (nextActive === active) return;
    if (onFlashTransition) {
      onFlashTransition(() => applyActiveState(nextActive));
    } else {
      applyActiveState(nextActive);
    }
  }
  if (btnToggleMode) btnToggleMode.addEventListener('click', () => setEnabled(!active));
  function update(dt, elapsed) {
    if (!active || !avatar) return;
    if (state.interactTimer > 0) {
      state.interactTimer = Math.max(0, state.interactTimer - dt * 1.45);
    }
    const prevX = state.pos.x;
    const prevZ = state.pos.z;
    if (state.autoWalkTarget) {
      const dx = state.autoWalkTarget.x - state.pos.x;
      const dz = state.autoWalkTarget.z - state.pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.25) {
        const cb = state.autoWalkDone;
        state.autoWalkTarget = null;
        state.autoWalkDone = null;
        state.speedNorm = 0;
        if (cb) cb();
      } else {
        const step = Math.min(dist, 3.2 * dt);
        state.pos.x += (dx / dist) * step;
        state.pos.z += (dz / dist) * step;
        state.yaw = Math.atan2(dx, dz);
        state.speedNorm = 0.75;
      }
    } else {
      let inX = joy.x;
      let inY = joy.y;
      if (keys.d) inX += 1;
      if (keys.a) inX -= 1;
      if (keys.s) inY += 1;
      if (keys.w) inY -= 1;
      const mag = Math.min(1, Math.hypot(inX, inY));
      if (mag > 0.06) {
        const nx = inX / Math.max(1, Math.hypot(inX, inY));
        const ny = inY / Math.max(1, Math.hypot(inX, inY));
        const forward = -ny;
        const right = nx;
        const worldMoveX = -Math.sin(camYaw) * forward + Math.cos(camYaw) * right;
        const worldMoveZ = -Math.cos(camYaw) * forward - Math.sin(camYaw) * right;
        const targetYaw = Math.atan2(worldMoveX, worldMoveZ);
        state.yaw += shortestAngleDiff(state.yaw, targetYaw) * Math.min(1, dt * 14);
        const moveSpeed = state.isFlying ? 7.2 : state.isCrouching ? 1.85 : state.isRunning ? 6.8 : 3.5;
        state.pos.x += worldMoveX * moveSpeed * dt;
        state.pos.z += worldMoveZ * moveSpeed * dt;
        state.speedNorm = mag;
      } else {
        state.speedNorm += (0 - state.speedNorm) * Math.min(1, dt * 12);
      }
      if (state.isFlying) {
        const flyUp = state.flyUpHeld || keys.up;
        const flyDown = state.flyDownHeld || keys.down;
        if (flyUp) state.pos.y += 4.6 * dt;
        if (flyDown) state.pos.y -= 4.6 * dt;
        if (state.pos.y <= 0.02 && flyDown) {
          state.pos.y = 0;
          state.isFlying = false;
          state.onGround = true;
          syncActionButtonVisuals();
        }
      } else if (!state.onGround || state.velY !== 0) {
        state.velY -= 16.5 * dt;
        state.pos.y += state.velY * dt;
        if (state.pos.y <= 0) {
          state.pos.y = 0;
          state.velY = 0;
          state.onGround = true;
          state.landSquash = 1.0;
        }
      }
      const worldKey = getCurrentWorld();
      resolveSolidCollisions(worldKey, state.pos);
    }
    state.frameMoveDist = Math.hypot(state.pos.x - prevX, state.pos.z - prevZ);
    if (state.landSquash > 0) {
      state.landSquash = Math.max(0, state.landSquash - dt * 5.5);
    }
    holder.position.copy(state.pos);
    holder.rotation.y = state.yaw;
    animateAvatarPose(avatar, state, dt, elapsed);
    updateProximityInteraction();
    const worldKey = getCurrentWorld();
    const hDist = Math.cos(camPitch) * camDist;
    const vDist = Math.sin(camPitch) * camDist + 1.35;
    _desiredCamPos.set(
      state.pos.x + Math.sin(camYaw) * hDist,
      Math.max(0.75, state.pos.y + vDist),
      state.pos.z + Math.cos(camYaw) * hDist
    );
    if (worldKey === 'cabin') {
      _desiredCamPos.x = THREE.MathUtils.clamp(_desiredCamPos.x, -8.0, 8.0);
      _desiredCamPos.y = THREE.MathUtils.clamp(_desiredCamPos.y, 1.3, 8.6);
      _desiredCamPos.z = THREE.MathUtils.clamp(_desiredCamPos.z, -184.9, -172.3);
    }
    camera.position.lerp(_desiredCamPos, Math.min(1, dt * 10));
    _lookTarget.set(state.pos.x, state.pos.y + (state.isCrouching ? 0.62 : 0.96), state.pos.z);
    controls.target.lerp(_lookTarget, Math.min(1, dt * 14));
    camera.lookAt(controls.target);
  }
  return {
    isActive: () => active,
    setEnabled,
    repositionForWorld,
    update
  };
}
  return { createThirdPersonController };
})();
const __mod_24 = (() => {
/**
 * Interactive "Christmas Town Silhouette Umbrella" Art Overlay
 * - Triggered by double-clicking the Giant Central Christmas Tree in the Town.
 * - Faithfully captures the cobalt-blue dome + crescent moon + pitch-black skyline silhouette
 *   + cobalt-blue J-hook handle + glowing miniature window lights aesthetic.
 * - Double-clicking the umbrella transforms the Christmas Town's glowing window & tree lights
 *   into cascading luminous falling snow with silky vertical light trails!
 */
function createUmbrellaSnowOverlay({ onPlayChime, onPlaySantaSleigh, onShowToast } = {}) {
  const overlay = document.getElementById('umbrella-snow-overlay');
  const canvas = document.getElementById('umbrella-snow-canvas');
  const statusEl = document.getElementById('umbrella-snow-status');
  const skyBtn = document.getElementById('btn-umbrella-sky');
  const closeBtn = document.getElementById('btn-umbrella-close');
  if (!overlay || !canvas) {
    return {
      open: () => {},
      close: () => {},
      isOpen: () => false
    };
  }
  const ctx = canvas.getContext('2d');
  let openFlag = false;
  let snowMode = false;
  let skyThemeIdx = 0;
  let moonPhaseIdx = 0;
  const santaSleighAnim = { active: false, progress: 0, duration: 5.4 };
  const sleighTrail = [];
  const UMBRELLA_SKY_THEMES = [
    {
      key: 'cobaltNight',
      label: '☂️ 经典钴蓝夜',
      stops: [
        [0, '#2764f0'],
        [0.65, '#1d52d4'],
        [1, '#143eb0']
      ],
      handleColor: '#1f54db',
      clouds: null,
      stars: false
    },
    {
      key: 'cologneDusk',
      label: '🌇 蓝粉暮霞',
      stops: [
        [0, '#213f82'],
        [0.42, '#5578b8'],
        [0.78, '#f094a8'],
        [1, '#f7b7a3']
      ],
      handleColor: '#4c74c9',
      clouds: ['rgba(255, 206, 214, 0.36)', 'rgba(255, 174, 152, 0.28)'],
      stars: true
    },
    {
      key: 'violetDawn',
      label: '☁️ 紫霞云海',
      stops: [
        [0, '#331c66'],
        [0.45, '#8d58b8'],
        [0.80, '#f29db2'],
        [1, '#ffbe98']
      ],
      handleColor: '#7a5cd6',
      clouds: ['rgba(248, 198, 232, 0.42)', 'rgba(255, 210, 178, 0.34)'],
      stars: true
    },
    {
      key: 'auroraSnow',
      label: '🌌 极光粉雪',
      stops: [
        [0, '#161c46'],
        [0.55, '#27265c'],
        [1, '#372c64']
      ],
      handleColor: '#4c78db',
      aurora: true,
      clouds: null,
      stars: true
    },
    {
      key: 'purpleGalaxy',
      label: '🌠 紫韵星河',
      stops: [
        [0, '#1b0a36'],
        [0.52, '#4a1c6e'],
        [1, '#7a3380']
      ],
      handleColor: '#7852d8',
      milkyWay: 'rgba(232, 185, 255, 0.24)',
      clouds: null,
      stars: true
    },
    {
      key: 'fierySunset',
      label: '🔥 火烧晚霞',
      stops: [
        [0, '#1d3978'],
        [0.38, '#7a325c'],
        [0.72, '#e8642c'],
        [1, '#ffaa3b']
      ],
      handleColor: '#3564c9',
      clouds: ['rgba(255, 165, 96, 0.38)', 'rgba(255, 212, 128, 0.30)'],
      stars: false
    },
    {
      key: 'blueMilkyWay',
      label: '✨ 蓝紫银河',
      stops: [
        [0, '#0a1a4a'],
        [0.54, '#1b3882'],
        [1, '#2d4ca0']
      ],
      handleColor: '#2b60e0',
      milkyWay: 'rgba(176, 214, 255, 0.26)',
      clouds: null,
      stars: true
    }
  ];
  const MOON_PHASES = [
    { key: 'crescent', label: '🌒 弯弯新月' },
    { key: 'firstQuarter', label: '🌓 上弦半月' },
    { key: 'gibbous', label: '🌔 盈凸明月' },
    { key: 'full', label: '🌕 皎洁满月' },
    { key: 'waning', label: '🌘 纤巧残月' }
  ];
  const moonScratch = document.createElement('canvas');
  moonScratch.width = 128;
  moonScratch.height = 128;
  const moonCtx = moonScratch.getContext('2d');
  const domeStars = [];
  let rafId = 0;
  let lastTs = 0;
  let elapsed = 0;
  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = 1;
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function createTownLightSeeds() {
    const rng = mulberry32(20261225);
    const list = [];
    const palette = ['#fff8de', '#ffe8a3', '#ffd275'];
    const pushLight = (nx, ny, radius = 2.0, kind = 'window') => {
      list.push({
        nx,
        ny,
        r: radius,
        kind,
        color: palette[Math.floor(rng() * palette.length)],
        phase: rng() * Math.PI * 2,
        speed: 1.4 + rng() * 2.2
      });
    };
    const addWindowGrid = (x0, x1, yTop, yBot, cols, rows, r = 1.9) => {
      for (let row = 0; row < rows; row++) {
        const ny = rows === 1 ? (yTop + yBot) * 0.5 : yTop + ((yBot - yTop) * row) / (rows - 1);
        for (let col = 0; col < cols; col++) {
          if (rng() < 0.14) continue; // natural lived-in variation
          const nx = cols === 1 ? (x0 + x1) * 0.5 : x0 + ((x1 - x0) * col) / (cols - 1);
          pushLight(nx + (rng() - 0.5) * 0.008, ny, r, 'window');
        }
      }
    };
    addWindowGrid(-0.88, -0.77, -0.10, 0.14, 3, 5, 1.8);
    pushLight(-0.83, -0.17, 2.1, 'window');
    addWindowGrid(-0.71, -0.57, -0.16, 0.16, 4, 6, 2.0);
    pushLight(-0.64, -0.24, 2.4, 'window');
    for (let i = 0; i <= 7; i++) {
      const nx = -0.52 + (0.16 * i) / 7;
      pushLight(nx, -0.19, 2.1, 'carousel');
    }
    addWindowGrid(-0.51, -0.37, -0.12, 0.14, 4, 4, 1.9);
    addWindowGrid(-0.31, -0.17, -0.16, 0.15, 4, 5, 1.9);
    for (let i = -1; i <= 1; i++) {
      pushLight(-0.24 + i * 0.032, -0.24, 2.0, 'window');
    }
    pushLight(0.01, -0.57, 3.3, 'treeStar');
    const treeTiers = [
      { ny: -0.47, halfW: 0.025, count: 3 },
      { ny: -0.39, halfW: 0.048, count: 5 },
      { ny: -0.31, halfW: 0.072, count: 6 },
      { ny: -0.22, halfW: 0.095, count: 8 },
      { ny: -0.13, halfW: 0.115, count: 9 },
      { ny: -0.04, halfW: 0.128, count: 9 },
      { ny: 0.05, halfW: 0.132, count: 8 },
      { ny: 0.14, halfW: 0.118, count: 6 }
    ];
    for (const tier of treeTiers) {
      for (let k = 0; k < tier.count; k++) {
        const u = tier.count === 1 ? 0 : (k / (tier.count - 1)) * 2 - 1;
        const nx = 0.01 + u * tier.halfW + (rng() - 0.5) * 0.012;
        const ny = tier.ny + (rng() - 0.5) * 0.026;
        pushLight(nx, ny, 2.25, 'tree');
      }
    }
    addWindowGrid(0.19, 0.34, -0.14, 0.15, 4, 5, 2.0);
    pushLight(0.265, -0.21, 2.2, 'window');
    addWindowGrid(0.36, 0.49, -0.18, 0.16, 4, 6, 1.9);
    addWindowGrid(0.54, 0.74, -0.24, 0.16, 5, 7, 1.95);
    pushLight(0.64, -0.45, 2.2, 'window');
    pushLight(0.64, -0.52, 2.0, 'window');
    addWindowGrid(0.79, 0.90, -0.08, 0.14, 3, 4, 1.8);
    for (let i = 0; i < 42; i++) {
      const nx = -0.88 + (i / 41) * 1.76 + (rng() - 0.5) * 0.02;
      const ny = 0.17 + rng() * 0.12;
      pushLight(nx, ny, 1.55 + rng() * 0.8, 'street');
    }
    return list;
  }
  const lightSeeds = createTownLightSeeds();
  const snowParticles = [];
  const ambientDrops = [];
  const prng = mulberry32(991224);
  function spawnSnowFlake(p, fromTopBias = false) {
    const src = lightSeeds[Math.floor(Math.random() * lightSeeds.length)];
    p.nx = src.nx + (Math.random() - 0.5) * 0.032;
    p.startNy = src.ny;
    p.ny = fromTopBias ? src.ny + Math.random() * 0.95 : src.ny;
    p.vy = 0.16 + Math.random() * 0.24; // normalized R-units / sec
    p.trailLen = 0.28 + Math.random() * 0.46; // long silky vertical streak in R-units
    p.driftAmp = 0.012 + Math.random() * 0.024;
    p.driftFreq = 1.1 + Math.random() * 1.6;
    p.phase = Math.random() * Math.PI * 2;
    p.size = 1.6 + Math.random() * 2.5;
    p.isStar = Math.random() < 0.22;
    p.color = src.color;
    p.alpha = 0.68 + Math.random() * 0.32;
  }
  for (let i = 0; i < 340; i++) {
    const p = {};
    spawnSnowFlake(p, true);
    snowParticles.push(p);
  }
  for (let i = 0; i < 110; i++) {
    const src = lightSeeds[Math.floor(prng() * lightSeeds.length)];
    ambientDrops.push({
      nx: src.nx,
      ny: src.ny + 0.04 + prng() * 0.55,
      len: 0.12 + prng() * 0.26,
      phase: prng() * Math.PI * 2,
      size: 1.0 + prng() * 1.1,
      color: src.color
    });
  }
  for (let i = 0; i < 48; i++) {
    domeStars.push({
      nx: (prng() - 0.5) * 1.75,
      ny: -0.92 + prng() * 0.72,
      r: 0.75 + prng() * 1.45,
      phase: prng() * Math.PI * 2,
      speed: 1.8 + prng() * 2.5
    });
  }
  function resize() {
    width = Math.max(320, window.innerWidth);
    height = Math.max(320, window.innerHeight);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function getMetrics() {
    const cx = width * 0.5;
    const cy = height * 0.44;
    const R = Math.min(width * 0.41, height * 0.295);
    return { cx, cy, R };
  }
  function drawFivePointStar(x, y, outerR, innerR, fillStyle) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? outerR : innerR;
      const px = x + Math.cos(ang) * rad;
      const py = y + Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }
  function drawSnowCrystal(x, y, r, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.15;
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI) / 3 + elapsed * 0.4;
      const dx = Math.cos(a) * r;
      const dy = Math.sin(a) * r;
      ctx.beginPath();
      ctx.moveTo(x - dx, y - dy);
      ctx.lineTo(x + dx, y + dy);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x, y, r * 0.42, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();
  }
  function drawSkylineSilhouette(cx, cy, R) {
    const px = (nx) => cx + nx * R;
    const py = (ny) => cy + ny * R;
    const baseY = py(0.32);
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.moveTo(px(-1.04), baseY);
    ctx.lineTo(px(-1.02), py(-0.08));
    ctx.lineTo(px(-0.97), py(-0.18));
    ctx.lineTo(px(-0.92), py(-0.06));
    ctx.lineTo(px(-0.91), py(-0.24));
    ctx.lineTo(px(-0.87), py(-0.12));
    ctx.lineTo(px(-0.87), py(-0.14));
    ctx.lineTo(px(-0.82), py(-0.23));
    ctx.lineTo(px(-0.76), py(-0.14));
    ctx.lineTo(px(-0.74), py(-0.12));
    ctx.lineTo(px(-0.74), py(-0.21));
    ctx.lineTo(px(-0.69), py(-0.21));
    ctx.lineTo(px(-0.69), py(-0.29)); // Chimney
    ctx.lineTo(px(-0.66), py(-0.29));
    ctx.lineTo(px(-0.66), py(-0.23));
    ctx.lineTo(px(-0.61), py(-0.32)); // Steep Cabin gable
    ctx.lineTo(px(-0.55), py(-0.19));
    ctx.lineTo(px(-0.53), py(-0.21));
    ctx.quadraticCurveTo(px(-0.48), py(-0.30), px(-0.44), py(-0.35));
    ctx.lineTo(px(-0.44), py(-0.39)); // Carousel spire
    ctx.lineTo(px(-0.43), py(-0.35));
    ctx.quadraticCurveTo(px(-0.39), py(-0.30), px(-0.35), py(-0.21));
    ctx.lineTo(px(-0.33), py(-0.20));
    ctx.lineTo(px(-0.31), py(-0.24));
    ctx.quadraticCurveTo(px(-0.24), py(-0.37), px(-0.17), py(-0.24));
    ctx.lineTo(px(-0.15), py(-0.18));
    const tx = 0.01;
    ctx.lineTo(px(tx - 0.14), py(0.05));
    ctx.lineTo(px(tx - 0.10), py(-0.04));
    ctx.lineTo(px(tx - 0.13), py(-0.05));
    ctx.lineTo(px(tx - 0.08), py(-0.15));
    ctx.lineTo(px(tx - 0.11), py(-0.16));
    ctx.lineTo(px(tx - 0.06), py(-0.27));
    ctx.lineTo(px(tx - 0.09), py(-0.28));
    ctx.lineTo(px(tx - 0.04), py(-0.38));
    ctx.lineTo(px(tx - 0.06), py(-0.39));
    ctx.lineTo(px(tx - 0.02), py(-0.48));
    ctx.lineTo(px(tx), py(-0.56)); // Tree Apex
    ctx.lineTo(px(tx + 0.02), py(-0.48));
    ctx.lineTo(px(tx + 0.06), py(-0.39));
    ctx.lineTo(px(tx + 0.04), py(-0.38));
    ctx.lineTo(px(tx + 0.09), py(-0.28));
    ctx.lineTo(px(tx + 0.06), py(-0.27));
    ctx.lineTo(px(tx + 0.11), py(-0.16));
    ctx.lineTo(px(tx + 0.08), py(-0.15));
    ctx.lineTo(px(tx + 0.13), py(-0.05));
    ctx.lineTo(px(tx + 0.10), py(-0.04));
    ctx.lineTo(px(tx + 0.14), py(0.05));
    ctx.lineTo(px(0.16), py(-0.12));
    ctx.lineTo(px(0.18), py(-0.19));
    ctx.lineTo(px(0.265), py(-0.29)); // Gingerbread peak
    ctx.lineTo(px(0.35), py(-0.19));
    ctx.lineTo(px(0.37), py(-0.24));
    ctx.lineTo(px(0.42), py(-0.31)); // Stepped European turret
    ctx.lineTo(px(0.47), py(-0.24));
    ctx.lineTo(px(0.51), py(-0.22));
    ctx.lineTo(px(0.54), py(-0.26));
    ctx.lineTo(px(0.57), py(-0.26));
    ctx.lineTo(px(0.57), py(-0.39)); // Belfry block
    ctx.lineTo(px(0.60), py(-0.42));
    ctx.lineTo(px(0.64), py(-0.62)); // Tall spire peak
    ctx.lineTo(px(0.68), py(-0.42));
    ctx.lineTo(px(0.71), py(-0.39));
    ctx.lineTo(px(0.71), py(-0.25));
    ctx.lineTo(px(0.76), py(-0.25));
    ctx.lineTo(px(0.79), py(-0.14));
    ctx.lineTo(px(0.84), py(-0.22));
    ctx.lineTo(px(0.89), py(-0.13));
    ctx.lineTo(px(0.92), py(-0.25));
    ctx.lineTo(px(0.96), py(-0.12));
    ctx.lineTo(px(1.04), baseY);
    ctx.closePath();
    ctx.fill();
  }
  function renderMoonPhaseSprite(phaseKey) {
    const S = 128;
    const mc = S * 0.5;
    const mr = 46;
    moonCtx.clearRect(0, 0, S, S);
    moonCtx.save();
    moonCtx.globalCompositeOperation = 'source-over';
    moonCtx.fillStyle = '#f8fbff';
    moonCtx.beginPath();
    moonCtx.arc(mc, mc, mr, 0, Math.PI * 2);
    moonCtx.fill();
    if (phaseKey === 'full' || phaseKey === 'gibbous' || phaseKey === 'firstQuarter') {
      moonCtx.fillStyle = 'rgba(205, 218, 240, 0.35)';
      [
        [-14, -10, 9],
        [12, 16, 11],
        [-6, 20, 6],
        [16, -15, 7]
      ].forEach(([cxOff, cyOff, cr]) => {
        moonCtx.beginPath();
        moonCtx.arc(mc + cxOff, mc + cyOff, cr, 0, Math.PI * 2);
        moonCtx.fill();
      });
    }
    moonCtx.globalCompositeOperation = 'destination-out';
    moonCtx.fillStyle = '#000';
    if (phaseKey === 'crescent') {
      moonCtx.beginPath();
      moonCtx.arc(mc + mr * 0.38, mc - mr * 0.24, mr * 0.88, 0, Math.PI * 2);
      moonCtx.fill();
    } else if (phaseKey === 'firstQuarter') {
      moonCtx.fillRect(0, 0, mc, S);
    } else if (phaseKey === 'gibbous') {
      moonCtx.beginPath();
      moonCtx.arc(mc - mr * 0.72, mc - mr * 0.08, mr * 0.92, 0, Math.PI * 2);
      moonCtx.fill();
    } else if (phaseKey === 'waning') {
      moonCtx.beginPath();
      moonCtx.arc(mc - mr * 0.28, mc - mr * 0.14, mr * 0.92, 0, Math.PI * 2);
      moonCtx.fill();
    }
    moonCtx.restore();
  }
  function drawSantaSleighSilhouette(x, y, s, angleRad) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angleRad);
    ctx.scale(s, s);
    ctx.fillStyle = '#090d1a';
    ctx.strokeStyle = '#090d1a';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-42, 11);
    ctx.quadraticCurveTo(-24, 12, -10, 9);
    ctx.quadraticCurveTo(-3, 7, -4, 1);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-40, 8);
    ctx.lineTo(-42, -5);
    ctx.quadraticCurveTo(-32, -3, -24, 0);
    ctx.lineTo(-14, -4);
    ctx.quadraticCurveTo(-10, -2, -11, 8);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-33, -7, 6.5, 5.5, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-22, -5, 5.2, 0, Math.PI * 2);
    ctx.arc(-21, -13, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-24.5, -14);
    ctx.lineTo(-27.5, -20.5);
    ctx.lineTo(-18.5, -16);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-28.5, -20.5, 1.8, 0, Math.PI * 2); // Pom-pom
    ctx.fill();
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-20, -8);
    ctx.lineTo(-14, -15);
    ctx.stroke();
    ctx.lineWidth = 0.9;
    ctx.strokeStyle = 'rgba(20, 26, 48, 0.82)';
    ctx.beginPath();
    ctx.moveTo(-17, -6);
    ctx.lineTo(54, -4);
    ctx.stroke();
    [10, 24, 38, 52].forEach((rx, rIdx) => {
      const stride = Math.sin(elapsed * 14 + rIdx * 1.1) * 3.2;
      const bounce = Math.sin(elapsed * 14 + rIdx * 1.1) * 1.4;
      ctx.save();
      ctx.translate(rx, 1 + bounce);
      ctx.fillStyle = '#090d1a';
      ctx.strokeStyle = '#090d1a';
      ctx.beginPath();
      ctx.ellipse(0, 0, 5.4, 2.8, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(3, -1);
      ctx.lineTo(6.5, -6.5);
      ctx.lineTo(9.2, -5.8);
      ctx.lineTo(5.8, 1);
      ctx.closePath();
      ctx.fill();
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-3.5, 2);
      ctx.lineTo(-6.5 - stride * 0.5, 7.5);
      ctx.moveTo(3.5, 1.5);
      ctx.lineTo(7.5 + stride * 0.5, 6.2);
      ctx.stroke();
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(5.8, -6.8);
      ctx.lineTo(4.0, -11.5);
      ctx.moveTo(4.9, -9.2);
      ctx.lineTo(7.4, -10.4);
      ctx.stroke();
      if (rIdx === 3) {
        ctx.fillStyle = '#ff6b52';
        ctx.beginPath();
        ctx.arc(9.6, -5.6, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
    ctx.restore();
  }
  function renderFrame(ts) {
    if (!openFlag) return;
    rafId = requestAnimationFrame(renderFrame);
    const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
    lastTs = ts;
    elapsed += dt;
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);
    const { cx, cy, R } = getMetrics();
    const px = (nx) => cx + nx * R;
    const py = (ny) => cy + ny * R;
    const theme = UMBRELLA_SKY_THEMES[skyThemeIdx] || UMBRELLA_SKY_THEMES[0];
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, Math.PI, 0, false);
    ctx.lineTo(cx + R, cy + R * 0.16);
    ctx.lineTo(cx - R, cy + R * 0.16);
    ctx.closePath();
    ctx.clip();
    const domeGrad = ctx.createLinearGradient(0, cy - R, 0, cy + R * 0.16);
    for (const [stop, col] of theme.stops) {
      domeGrad.addColorStop(stop, col);
    }
    ctx.fillStyle = domeGrad;
    ctx.fillRect(cx - R - 2, cy - R - 2, R * 2 + 4, R * 1.2 + 4);
    if (theme.stars) {
      for (const st of domeStars) {
        const sx = px(st.nx);
        const sy = py(st.ny);
        const tw = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(elapsed * st.speed + st.phase), 2);
        ctx.fillStyle = `rgba(255, 250, 232, ${(tw * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (theme.milkyWay) {
      ctx.save();
      ctx.translate(cx, cy - R * 0.48);
      ctx.rotate(-0.34);
      const mw = ctx.createLinearGradient(-R, -R * 0.22, R, R * 0.22);
      mw.addColorStop(0, 'rgba(255,255,255,0)');
      mw.addColorStop(0.5, theme.milkyWay);
      mw.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = mw;
      ctx.fillRect(-R * 1.2, -R * 0.24, R * 2.4, R * 0.48);
      ctx.restore();
    }
    if (theme.aurora) {
      for (let band = 0; band < 2; band++) {
        ctx.beginPath();
        const baseAy = cy - R * (0.58 - band * 0.14);
        ctx.moveTo(cx - R, baseAy);
        for (let k = -10; k <= 10; k++) {
          const ax = cx + (k / 10) * R;
          const ay = baseAy + Math.sin(elapsed * 0.9 + k * 0.45 + band) * R * 0.08;
          ctx.lineTo(ax, ay);
        }
        ctx.lineTo(cx + R, cy + R * 0.1);
        ctx.lineTo(cx - R, cy + R * 0.1);
        ctx.closePath();
        const ag = ctx.createLinearGradient(0, baseAy - R * 0.1, 0, baseAy + R * 0.32);
        ag.addColorStop(0, band === 0 ? 'rgba(110, 255, 212, 0.36)' : 'rgba(255, 148, 200, 0.32)');
        ag.addColorStop(1, 'rgba(110, 255, 212, 0)');
        ctx.fillStyle = ag;
        ctx.fill();
      }
    }
    if (theme.clouds) {
      const drift = Math.sin(elapsed * 0.22) * R * 0.05;
      [
        [-0.45, -0.30, 0.32, 0.12, theme.clouds[0]],
        [0.12, -0.44, 0.38, 0.13, theme.clouds[1]],
        [0.52, -0.28, 0.28, 0.11, theme.clouds[0]],
        [-0.12, -0.22, 0.44, 0.14, theme.clouds[1]]
      ].forEach(([cnx, cny, rx, ry, col], cIdx) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(px(cnx) + drift * (cIdx % 2 === 0 ? 1 : -1), py(cny), rx * R, ry * R, 0, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    const moonX = cx - R * 0.36;
    const moonY = cy - R * 0.58;
    const moonR = Math.max(10, R * 0.084);
    const moonGlow = ctx.createRadialGradient(moonX, moonY, moonR * 0.2, moonX, moonY, moonR * 3.1);
    moonGlow.addColorStop(0, 'rgba(240, 248, 255, 0.42)');
    moonGlow.addColorStop(1, 'rgba(240, 248, 255, 0)');
    ctx.fillStyle = moonGlow;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR * 3.1, 0, Math.PI * 2);
    ctx.fill();
    renderMoonPhaseSprite((MOON_PHASES[moonPhaseIdx] || MOON_PHASES[0]).key);
    ctx.drawImage(moonScratch, moonX - moonR * 1.38, moonY - moonR * 1.38, moonR * 2.76, moonR * 2.76);
    if (santaSleighAnim.active) {
      santaSleighAnim.progress += dt / santaSleighAnim.duration;
      const sp = santaSleighAnim.progress;
      if (sp >= 1) {
        santaSleighAnim.active = false;
        sleighTrail.length = 0;
      } else {
        const flyX = THREE_LERP(moonX + R * 0.92, moonX - R * 0.95, sp);
        const flyY = moonY + Math.sin(sp * Math.PI) * -R * 0.06 + (0.5 - sp) * R * 0.16;
        const flyScale = Math.max(0.55, R / 230);
        if (Math.random() < 0.72) {
          sleighTrail.push({
            x: flyX - 18 * flyScale,
            y: flyY + (Math.random() - 0.5) * 6,
            alpha: 0.95,
            r: 1.1 + Math.random() * 1.5
          });
        }
        for (let i = sleighTrail.length - 1; i >= 0; i--) {
          const st = sleighTrail[i];
          st.alpha -= dt * 0.95;
          st.y += dt * 8;
          if (st.alpha <= 0) {
            sleighTrail.splice(i, 1);
          } else {
            ctx.fillStyle = `rgba(255, 232, 150, ${st.alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.save();
        ctx.translate(flyX, flyY);
        ctx.scale(-1, 1);
        drawSantaSleighSilhouette(0, 0, flyScale, -0.09);
        ctx.restore();
      }
    }
    drawSkylineSilhouette(cx, cy, R);
    const clockX = px(0.64);
    const clockY = py(-0.34);
    const clockR = Math.max(4.5, R * 0.024);
    ctx.save();
    ctx.globalAlpha = snowMode ? 0.35 : 0.92;
    ctx.beginPath();
    ctx.arc(clockX, clockY, clockR, 0, Math.PI * 2);
    ctx.fillStyle = '#fff5d6';
    ctx.fill();
    ctx.strokeStyle = '#1b1b1b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(clockX, clockY);
    ctx.lineTo(clockX, clockY - clockR * 0.65);
    ctx.moveTo(clockX, clockY);
    ctx.lineTo(clockX + clockR * 0.48, clockY + clockR * 0.15);
    ctx.stroke();
    ctx.restore();
    ctx.restore(); // End dome clip
    const voidFade = ctx.createLinearGradient(0, py(0.10), 0, py(0.32));
    voidFade.addColorStop(0, 'rgba(0,0,0,0)');
    voidFade.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.fillStyle = voidFade;
    ctx.fillRect(cx - R - 4, py(0.10), R * 2 + 8, R * 0.24);
    const staticDim = snowMode ? 0.24 : 1.0;
    for (const s of lightSeeds) {
      const lx = px(s.nx);
      const ly = py(s.ny);
      const twinkle = 0.72 + 0.28 * Math.sin(elapsed * s.speed + s.phase);
      const alpha = twinkle * staticDim;
      if (s.kind === 'treeStar') {
        const starR = Math.max(4.5, R * 0.032);
        const sg = ctx.createRadialGradient(lx, ly, 0, lx, ly, starR * 2.8);
        sg.addColorStop(0, `rgba(255, 244, 178, ${0.85 * alpha})`);
        sg.addColorStop(1, 'rgba(255, 210, 90, 0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(lx, ly, starR * 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.save();
        ctx.globalAlpha = alpha;
        drawFivePointStar(lx, ly, starR, starR * 0.45, '#fff6cc');
        ctx.restore();
        continue;
      }
      const glowR = s.r * (s.kind === 'tree' ? 2.6 : 2.1);
      ctx.save();
      ctx.globalAlpha = alpha * 0.45;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(lx, ly, glowR, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#fffdf2';
      ctx.beginPath();
      ctx.arc(lx, ly, s.r * 0.78, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    if (!snowMode) {
      for (const d of ambientDrops) {
        const dx = px(d.nx) + Math.sin(elapsed * 0.9 + d.phase) * 2.2;
        const dy = py(d.ny);
        const lenPx = d.len * R;
        const shimmer = 0.22 + 0.18 * Math.sin(elapsed * 1.6 + d.phase);
        const grad = ctx.createLinearGradient(dx, dy - lenPx, dx, dy);
        grad.addColorStop(0, 'rgba(255, 245, 210, 0)');
        grad.addColorStop(0.7, `rgba(255, 242, 200, ${shimmer * 0.45})`);
        grad.addColorStop(1, `rgba(255, 250, 232, ${shimmer})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(dx, dy - lenPx);
        ctx.lineTo(dx, dy);
        ctx.stroke();
        ctx.fillStyle = `rgba(255, 250, 230, ${shimmer * 1.15})`;
        ctx.beginPath();
        ctx.arc(dx, dy, d.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    const topPinY = cy - R - R * 0.082;
    const shaftBottomY = cy + R * 0.74;
    const hookR = R * 0.185;
    const lineW = Math.max(3.0, R * 0.025);
    ctx.save();
    ctx.strokeStyle = theme.handleColor;
    ctx.fillStyle = theme.handleColor;
    ctx.lineWidth = lineW;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, topPinY);
    ctx.lineTo(cx, shaftBottomY);
    ctx.stroke();
    ctx.lineWidth = lineW * 1.85;
    ctx.beginPath();
    ctx.moveTo(cx, shaftBottomY - R * 0.04);
    ctx.lineTo(cx, shaftBottomY);
    ctx.arc(cx - hookR, shaftBottomY, hookR, 0, Math.PI, false);
    ctx.stroke();
    ctx.restore();
    if (snowMode) {
      const bottomLimit = 1.24;
      for (const p of snowParticles) {
        p.ny += p.vy * dt;
        if (p.ny > bottomLimit) {
          spawnSnowFlake(p, false);
        }
        const lifeProg = (p.ny - p.startNy) / (bottomLimit - p.startNy);
        const fadeEdge =
          lifeProg < 0.08
            ? lifeProg / 0.08
            : lifeProg > 0.76
              ? Math.max(0, 1 - (lifeProg - 0.76) / 0.24)
              : 1;
        const sway = Math.sin(elapsed * p.driftFreq + p.phase) * p.driftAmp * R;
        const fx = px(p.nx) + sway;
        const fy = py(p.ny);
        const trailTopX = fx - sway * 0.45;
        const trailTopY = fy - p.trailLen * R;
        const alpha = p.alpha * fadeEdge;
        if (alpha <= 0.02) continue;
        const trailGrad = ctx.createLinearGradient(trailTopX, trailTopY, fx, fy);
        trailGrad.addColorStop(0, 'rgba(255, 248, 224, 0)');
        trailGrad.addColorStop(0.55, `rgba(255, 240, 195, ${(0.28 * alpha).toFixed(3)})`);
        trailGrad.addColorStop(1, `rgba(255, 252, 240, ${(0.78 * alpha).toFixed(3)})`);
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = Math.max(0.85, p.size * 0.42);
        ctx.beginPath();
        ctx.moveTo(trailTopX, trailTopY);
        ctx.quadraticCurveTo((trailTopX + fx) * 0.5 + sway * 0.25, (trailTopY + fy) * 0.5, fx, fy);
        ctx.stroke();
        if (p.isStar) {
          drawSnowCrystal(fx, fy, p.size * 1.45, '#fffdf5', alpha * 0.95);
        } else {
          ctx.save();
          ctx.globalAlpha = alpha * 0.42;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(fx, fy, p.size * 1.85, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(fx, fy, p.size * 0.72, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }
  }
  function THREE_LERP(a, b, t) {
    return a + (b - a) * t;
  }
  function updateStatusText() {
    if (!statusEl) return;
    const phaseLabel = (MOON_PHASES[moonPhaseIdx] || MOON_PHASES[0]).label;
    statusEl.textContent = snowMode
      ? `❄️ 灯光已化作漫天雪丝飘落 · ${phaseLabel}（双击月亮切月相与圣诞老人）`
      : `✨ 双击伞面灯光化雪 · 双击月亮切换 ${phaseLabel} 与圣诞老人驯鹿剪影`;
  }
  function updateSkyButtonText() {
    if (!skyBtn) return;
    const t = UMBRELLA_SKY_THEMES[skyThemeIdx] || UMBRELLA_SKY_THEMES[0];
    skyBtn.textContent = `🌈 景色：${t.label.replace(/^[^\s]+\s*/, '')}`;
  }
  function isInsideMoon(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const { cx, cy, R } = getMetrics();
    const moonX = cx - R * 0.36;
    const moonY = cy - R * 0.58;
    const moonR = Math.max(10, R * 0.084);
    return Math.hypot(x - moonX, y - moonY) <= Math.max(moonR * 2.5, 34);
  }
  function isInsideUmbrella(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const { cx, cy, R } = getMetrics();
    const dx = Math.abs(x - cx);
    const topBound = cy - R * 1.15;
    const botBound = cy + R * 1.05;
    return dx <= R * 1.08 && y >= topBound && y <= botBound;
  }
  let lastToggleTs = 0;
  function handleCanvasDoubleAction(clientX, clientY) {
    if (!openFlag) return;
    const now = Date.now();
    if (now - lastToggleTs < 300) return;
    if (isInsideMoon(clientX, clientY)) {
      lastToggleTs = now;
      moonPhaseIdx = (moonPhaseIdx + 1) % MOON_PHASES.length;
      santaSleighAnim.active = true;
      santaSleighAnim.progress = 0;
      sleighTrail.length = 0;
      const phase = MOON_PHASES[moonPhaseIdx];
      updateStatusText();
      onPlaySantaSleigh?.();
      if (onShowToast) {
        onShowToast(`🦌🎅 月相已切换为【${phase.label}】！圣诞老人乘驯鹿雪橇划过夜空啦～`, 4200);
      }
      return;
    }
    if (!isInsideUmbrella(clientX, clientY)) return;
    lastToggleTs = now;
    snowMode = !snowMode;
    if (snowMode) {
      for (const p of snowParticles) {
        spawnSnowFlake(p, false);
        p.ny += Math.random() * 0.14;
      }
    }
    updateStatusText();
    onPlayChime?.();
    if (onShowToast) {
      onShowToast(
        snowMode
          ? '☂️❄️ 魔法伞亮起！圣诞小镇的每一盏灯都化作了漫天飞雪～'
          : '☂️✨ 落雪轻收，圣诞小镇的暖金灯火重新点亮！',
        3600
      );
    }
  }
  canvas.addEventListener('dblclick', (e) => {
    handleCanvasDoubleAction(e.clientX, e.clientY);
  });
  let lastTapTime = 0;
  let lastTapPos = { x: 0, y: 0 };
  canvas.addEventListener('pointerup', (e) => {
    const now = Date.now();
    const dist = Math.hypot(e.clientX - lastTapPos.x, e.clientY - lastTapPos.y);
    if (now - lastTapTime < 460 && dist < 38) {
      lastTapTime = 0;
      handleCanvasDoubleAction(e.clientX, e.clientY);
    } else {
      lastTapTime = now;
      lastTapPos = { x: e.clientX, y: e.clientY };
    }
  });
  skyBtn?.addEventListener('click', () => {
    skyThemeIdx = (skyThemeIdx + 1) % UMBRELLA_SKY_THEMES.length;
    updateSkyButtonText();
    onPlayChime?.();
    if (onShowToast) {
      onShowToast(`🌈 伞面景色已切换为「${UMBRELLA_SKY_THEMES[skyThemeIdx].label}」`, 2600);
    }
  });
  function open() {
    if (openFlag) return;
    openFlag = true;
    snowMode = false;
    santaSleighAnim.active = false;
    sleighTrail.length = 0;
    elapsed = 0;
    lastTs = 0;
    updateSkyButtonText();
    updateStatusText();
    resize();
    overlay.classList.remove('hidden');
    overlay.setAttribute('aria-hidden', 'false');
    rafId = requestAnimationFrame(renderFrame);
  }
  function close() {
    if (!openFlag) return;
    openFlag = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    overlay.classList.add('hidden');
    overlay.setAttribute('aria-hidden', 'true');
  }
  closeBtn?.addEventListener('click', close);
  window.addEventListener('resize', () => {
    if (openFlag) resize();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && openFlag) close();
  });
  return {
    open,
    close,
    isOpen: () => openFlag
  };
}
  return { createUmbrellaSnowOverlay };
})();
const __mod_25 = (() => {
/**
 * Synthesizes a charming fairy-tale music-box & brass marching-band
 * Christmas medley ("Jingle Bells" + "We Wish You a Merry Christmas")
 * using Web Audio API, with exact duration matching the Nutcracker parade loop.
 */
const NOTE_FREQ = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0, B5: 987.77,
  C6: 1046.5, G3: 196.0, A3: 220.0, B3: 246.94, C3: 130.81, F3: 174.61
};
const TEMPO_BPM = 120;
const BEAT_SEC = 60 / TEMPO_BPM; // 0.5s per beat
const MELODY = [
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5],
  ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1],
  ['C5', 4],
  ['G4', 1], ['C5', 1], ['C5', 0.5], ['D5', 0.5], ['C5', 0.5], ['B4', 0.5],
  ['A4', 1], ['A4', 1], ['A4', 1], ['D5', 1],
  ['D5', 0.5], ['E5', 0.5], ['D5', 0.5], ['C5', 0.5], ['B4', 1], ['G4', 1],
  ['G4', 0.5], ['A4', 0.5], ['B4', 0.5], ['D5', 0.5], ['C5', 3]
];
const BASS_LINE = [
  ['C3', 2], ['G3', 2], ['C3', 2], ['G3', 2],
  ['C3', 2], ['G3', 2], ['C3', 2], ['G3', 2],
  ['F3', 2], ['C3', 2], ['G3', 2], ['C3', 2],
  ['F3', 2], ['G3', 2], ['C3', 4],
  ['C3', 2], ['F3', 2], ['G3', 2], ['C3', 2],
  ['F3', 2], ['G3', 2], ['C3', 4]
];
const PARADE_DURATION_SEC = 24.0;
class MarchingBandAudio {
  constructor() {
    this.ctx = null;
    this.activeNodes = [];
  }
  stop() {
    for (const n of this.activeNodes) {
      try {
        n.stop();
      } catch {
      }
    }
    this.activeNodes = [];
  }
  playParadeMedley() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return PARADE_DURATION_SEC;
    if (!this.ctx) {
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    this.stop();
    const now = this.ctx.currentTime + 0.05;
    const master = this.ctx.createGain();
    master.gain.setValueAtTime(0.28, now);
    master.connect(this.ctx.destination);
    let t = now;
    for (const [note, beats] of MELODY) {
      const dur = beats * BEAT_SEC;
      const freq = NOTE_FREQ[note];
      if (freq) {
        const osc1 = this.ctx.createOscillator();
        const g1 = this.ctx.createGain();
        osc1.type = 'triangle';
        osc1.frequency.setValueAtTime(freq, t);
        g1.gain.setValueAtTime(0.001, t);
        g1.gain.linearRampToValueAtTime(0.32, t + 0.025);
        g1.gain.exponentialRampToValueAtTime(0.001, t + dur * 0.94);
        osc1.connect(g1).connect(master);
        osc1.start(t);
        osc1.stop(t + dur);
        this.activeNodes.push(osc1);
        const osc2 = this.ctx.createOscillator();
        const g2 = this.ctx.createGain();
        osc2.type = 'sine';
        osc2.frequency.setValueAtTime(freq * 2, t);
        g2.gain.setValueAtTime(0.001, t);
        g2.gain.linearRampToValueAtTime(0.11, t + 0.01);
        g2.gain.exponentialRampToValueAtTime(0.001, t + Math.min(dur, 0.35));
        osc2.connect(g2).connect(master);
        osc2.start(t);
        osc2.stop(t + Math.min(dur, 0.38));
        this.activeNodes.push(osc2);
      }
      t += dur;
    }
    let tb = now;
    for (const [note, beats] of BASS_LINE) {
      const dur = beats * BEAT_SEC;
      const freq = NOTE_FREQ[note];
      if (freq) {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, tb);
        g.gain.setValueAtTime(0.001, tb);
        g.gain.linearRampToValueAtTime(0.24, tb + 0.03);
        g.gain.exponentialRampToValueAtTime(0.001, tb + dur * 0.88);
        osc.connect(g).connect(master);
        osc.start(tb);
        osc.stop(tb + dur);
        this.activeNodes.push(osc);
      }
      tb += dur;
    }
    const bufferSize = this.ctx.sampleRate * 0.08;
    const noiseBuf = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.25));
    }
    for (let beat = 0; beat < 48; beat++) {
      const bt = now + beat * BEAT_SEC;
      const src = this.ctx.createBufferSource();
      src.buffer = noiseBuf;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'highpass';
      filter.frequency.value = beat % 2 === 0 ? 1800 : 3800; // Snare on odd/even beats
      const g = this.ctx.createGain();
      g.gain.setValueAtTime(beat % 2 === 0 ? 0.14 : 0.08, bt);
      g.gain.exponentialRampToValueAtTime(0.001, bt + 0.075);
      src.connect(filter).connect(g).connect(master);
      src.start(bt);
      src.stop(bt + 0.08);
      this.activeNodes.push(src);
    }
    return PARADE_DURATION_SEC;
  }
}
const marchingBandAudio = new MarchingBandAudio();
/**
 * Sequential "Hello!" sound library using the two uploaded video sound clips:
 * 1st click -> hello1.mp4, 2nd click -> hello2.mp4, 3rd -> hello1.mp4, etc.
 */
const HELLO_CLIPS = ['./assets/audio/hello1.mp4', './assets/audio/hello2.mp4'];
const helloAudioPool = HELLO_CLIPS.map((src) => {
  const a = new Audio(src);
  a.preload = 'auto';
  a.volume = 0.95;
  return a;
});
let helloClipIndex = 0;
function playGingerbreadHello() {
  helloAudioPool.forEach((a) => {
    try {
      a.pause();
      a.currentTime = 0;
    } catch {
    }
  });
  const clip = helloAudioPool[helloClipIndex % helloAudioPool.length];
  helloClipIndex += 1;
  try {
    const playPromise = clip.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if ('speechSynthesis' in window) {
          const utter = new SpeechSynthesisUtterance('Hello!');
          utter.lang = 'en-US';
          utter.pitch = 1.6;
          window.speechSynthesis.speak(utter);
        }
      });
    }
  } catch {
  }
}
/**
 * Christmas Carol Storyteller Audio Engine:
 * - Soft winter snowfall sound (gentle filtered breeze + icy crystalline snow shimmer)
 * - Soft music-box / celesta lullaby background music
 * - Gingerbread-man style lively warm Chinese storyteller voice narration (Web Speech API)
 */
const LULLABY_NOTES = [
  523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46,
  523.25, 659.25, 783.99, 1046.5, 987.77, 783.99, 659.25, 587.33
];
class CarolStoryAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.snowSource = null;
    this.bgmTimer = null;
    this.noteIdx = 0;
    this.active = false;
    this.muted = false;
  }
  _ensureCtx() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!this.ctx) this.ctx = new AudioCtx();
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }
  startAmbience() {
    const ctx = this._ensureCtx();
    if (!ctx) return;
    this.stopAmbience();
    this.active = true;
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, now);
    master.gain.linearRampToValueAtTime(this.muted ? 0.0001 : 1.0, now + 0.9);
    master.connect(ctx.destination);
    this.masterGain = master;
    const sr = ctx.sampleRate;
    const len = sr * 3;
    const buf = ctx.createBuffer(1, len, sr);
    const ch = buf.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      ch[i] = (b0 + b1 + b2 + white * 0.04) * 0.35;
    }
    const snowSrc = ctx.createBufferSource();
    snowSrc.buffer = buf;
    snowSrc.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1350;
    bp.Q.value = 0.7;
    const snowGain = ctx.createGain();
    snowGain.gain.value = 0.075; // Subtle, peaceful snowfall rustle
    snowSrc.connect(bp).connect(snowGain).connect(master);
    snowSrc.start(now);
    this.snowSource = snowSrc;
    this.noteIdx = 0;
    const playStep = () => {
      if (!this.active || !this.ctx || !this.masterGain) return;
      const t = this.ctx.currentTime;
      const freq = LULLABY_NOTES[this.noteIdx % LULLABY_NOTES.length];
      this.noteIdx += 1;
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0005, t);
      g.gain.linearRampToValueAtTime(0.055, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0005, t + 1.15);
      osc.connect(g).connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 1.2);
      if (this.noteIdx % 2 === 0) {
        const spark = this.ctx.createOscillator();
        const sg = this.ctx.createGain();
        spark.type = 'triangle';
        spark.frequency.setValueAtTime(freq * 2, t + 0.14);
        sg.gain.setValueAtTime(0.0004, t + 0.14);
        sg.gain.linearRampToValueAtTime(0.018, t + 0.17);
        sg.gain.exponentialRampToValueAtTime(0.0004, t + 0.62);
        spark.connect(sg).connect(this.masterGain);
        spark.start(t + 0.14);
        spark.stop(t + 0.65);
      }
    };
    playStep();
    this.bgmTimer = window.setInterval(playStep, 560);
  }
  speakNarration(text) {
    if (this.muted || !('speechSynthesis' in window) || !text) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'zh-CN';
      utter.pitch = 1.48;
      utter.rate = 1.06;
      utter.volume = 0.95;
      const voices = window.speechSynthesis.getVoices();
      const zhVoice =
        voices.find((v) => /zh|chinese/i.test(v.lang) && /xiaoxiao|xiaoyi|huihui|tingting|meijia|female|child/i.test(v.name)) ||
        voices.find((v) => /zh-CN/i.test(v.lang)) ||
        voices.find((v) => /zh/i.test(v.lang));
      if (zhVoice) utter.voice = zhVoice;
      window.speechSynthesis.speak(utter);
    } catch {
    }
  }
  setMuted(muted) {
    this.muted = !!muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.muted ? 0.0001 : 1.0, this.ctx.currentTime, 0.12);
    }
    if (this.muted && 'speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
      }
    }
    return this.muted;
  }
  stopAmbience() {
    this.active = false;
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    if (this.snowSource) {
      try {
        this.snowSource.stop();
      } catch {
      }
      this.snowSource = null;
    }
    if (this.masterGain) {
      try {
        this.masterGain.disconnect();
      } catch {
      }
      this.masterGain = null;
    }
  }
  stopAll() {
    this.stopAmbience();
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
      }
    }
  }
}
const carolStoryAudio = new CarolStoryAudio();
/**
 * Plays a warm resonant bronze clock-tower bell chime (Westminster motif) when the
 * Gabriadze Clock Tower opens its upper doors for the Boy & Girl gingerbread show!
 */
function playClockTowerChime() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    const now = ctx.currentTime + 0.04;
    const notes = [
      { f: 659.25, t: 0.0, d: 1.4 },   // E5
      { f: 523.25, t: 0.45, d: 1.4 },  // C5
      { f: 587.33, t: 0.9, d: 1.4 },   // D5
      { f: 392.0, t: 1.35, d: 2.2 },   // G4
      { f: 523.25, t: 2.2, d: 2.6 }    // Final warm chime C5
    ];
    notes.forEach(({ f, t, d }) => {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const gain = ctx.createGain();
      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(f, now + t);
      osc2.frequency.setValueAtTime(f * 2.0, now + t);
      gain.gain.setValueAtTime(0.001, now + t);
      gain.gain.linearRampToValueAtTime(0.18, now + t + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + t + d);
      osc1.connect(gain);
      osc2.connect(gain);
      gain.connect(ctx.destination);
      osc1.start(now + t);
      osc2.start(now + t);
      osc1.stop(now + t + d + 0.05);
      osc2.stop(now + t + d + 0.05);
    });
  } catch {
  }
}
let photoSfxCtx = null;
function getPhotoSfxCtx() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!photoSfxCtx) photoSfxCtx = new AudioCtx();
  if (photoSfxCtx.state === 'suspended') photoSfxCtx.resume().catch(() => {});
  return photoSfxCtx;
}
function playFilteredNoiseSweep(ctx, { startFreq, endFreq, duration, peakGain, delay = 0 }) {
  const sampleRate = ctx.sampleRate;
  const len = Math.floor(sampleRate * duration);
  const buf = ctx.createBuffer(1, len, sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.Q.value = 1.8;
  const t0 = ctx.currentTime + delay;
  filter.frequency.setValueAtTime(startFreq, t0);
  filter.frequency.exponentialRampToValueAtTime(endFreq, t0 + duration);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0008, t0);
  gain.gain.linearRampToValueAtTime(peakGain, t0 + duration * 0.35);
  gain.gain.exponentialRampToValueAtTime(0.0008, t0 + duration);
  src.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  src.start(t0);
  src.stop(t0 + duration + 0.02);
}
function playChimeNotes(ctx, notes, peakGain = 0.1) {
  const now = ctx.currentTime;
  notes.forEach(({ f, t, d }) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(f, now + t);
    gain.gain.setValueAtTime(0.0008, now + t);
    gain.gain.linearRampToValueAtTime(peakGain, now + t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + t + d);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + t);
    osc.stop(now + t + d + 0.03);
  });
}
/** 1. Photo flies forward from the Christmas tree to center of camera (magical ascending whoosh + harp) */
function playPhotoFlyInSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    playFilteredNoiseSweep(ctx, { startFreq: 380, endFreq: 1650, duration: 0.42, peakGain: 0.065 });
    playChimeNotes(
      ctx,
      [
        { f: 523.25, t: 0.02, d: 0.38 },
        { f: 659.25, t: 0.09, d: 0.42 },
        { f: 783.99, t: 0.16, d: 0.48 },
        { f: 1046.5, t: 0.24, d: 0.65 }
      ],
      0.085
    );
  } catch {
  }
}
/** 2. Secret compartment latch clicks open on right side of frame */
function playCompartmentOpenSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(92, now + 0.07);
    gain.gain.setValueAtTime(0.14, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
    playChimeNotes(ctx, [{ f: 880, t: 0.06, d: 0.32 }], 0.06);
  } catch {
  }
}
/** 3. Scroll flies out, ribbon unties & parchment unfurls smoothly */
function playScrollUnfurlSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    playFilteredNoiseSweep(ctx, { startFreq: 950, endFreq: 2600, duration: 0.55, peakGain: 0.08, delay: 0.05 });
    playChimeNotes(
      ctx,
      [
        { f: 587.33, t: 0.08, d: 0.4 },
        { f: 739.99, t: 0.18, d: 0.45 },
        { f: 880.0, t: 0.28, d: 0.6 }
      ],
      0.075
    );
  } catch {
  }
}
/** 4. Scroll rolls up, ribbon ties & zips back into the frame compartment */
function playScrollCloseSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    playFilteredNoiseSweep(ctx, { startFreq: 2200, endFreq: 720, duration: 0.42, peakGain: 0.07 });
    playChimeNotes(
      ctx,
      [
        { f: 783.99, t: 0.04, d: 0.3 },
        { f: 587.33, t: 0.14, d: 0.35 },
        { f: 440.0, t: 0.26, d: 0.38 }
      ],
      0.065
    );
  } catch {
  }
}
/** 6. Golden radial light burst blooming from the center of the photo */
function playGoldenBurstSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    playFilteredNoiseSweep(ctx, { startFreq: 600, endFreq: 3200, duration: 0.62, peakGain: 0.085 });
    playChimeNotes(
      ctx,
      [
        { f: 523.25, t: 0.0, d: 0.45 },
        { f: 659.25, t: 0.06, d: 0.48 },
        { f: 783.99, t: 0.12, d: 0.55 },
        { f: 1046.5, t: 0.18, d: 0.65 },
        { f: 1318.5, t: 0.25, d: 0.85 }
      ],
      0.08
    );
  } catch {
  }
}
/** Shimmering fairy-tale magic chime for umbrella, cable car, carousel & save feedback */
function playMagicChime() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    playChimeNotes(
      ctx,
      [
        { f: 659.25, t: 0.0, d: 0.36 },
        { f: 880.0, t: 0.06, d: 0.42 },
        { f: 1174.66, t: 0.12, d: 0.48 },
        { f: 1567.98, t: 0.18, d: 0.65 }
      ],
      0.065
    );
  } catch {
  }
}
function playPhotoReturnSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    playFilteredNoiseSweep(ctx, { startFreq: 1450, endFreq: 420, duration: 0.46, peakGain: 0.055 });
    playChimeNotes(
      ctx,
      [
        { f: 880.0, t: 0.02, d: 0.34 },
        { f: 659.25, t: 0.12, d: 0.42 },
        { f: 523.25, t: 0.22, d: 0.55 }
      ],
      0.07
    );
  } catch {
  }
}
class TownAmbienceEngine {
  constructor() {
    this.active = false;
    this.masterGain = null;
    this.windSrc = null;
    this.snowSrc = null;
    this.windLfo = null;
    this.musicTimer = null;
    this.stepIdx = 0;
  }
  start() {
    if (this.active) return true;
    try {
      const ctx = getPhotoSfxCtx();
      if (!ctx) return false;
      this.active = true;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.55, ctx.currentTime + 1.2);
      master.connect(ctx.destination);
      this.masterGain = master;
      const bufLen = ctx.sampleRate * 4;
      const noiseBuf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      let lastOut = 0;
      for (let i = 0; i < bufLen; i++) {
        const white = Math.random() * 2 - 1;
        lastOut = (lastOut + 0.04 * white) / 1.04;
        data[i] = lastOut * 2.4;
      }
      const windSrc = ctx.createBufferSource();
      windSrc.buffer = noiseBuf;
      windSrc.loop = true;
      const windFilter = ctx.createBiquadFilter();
      windFilter.type = 'bandpass';
      windFilter.frequency.value = 260;
      windFilter.Q.value = 1.6;
      const windGain = ctx.createGain();
      windGain.gain.value = 0.085;
      const windLfo = ctx.createOscillator();
      windLfo.type = 'sine';
      windLfo.frequency.value = 0.14; // Slow 7-second natural winter breeze swell
      const lfoDepth = ctx.createGain();
      lfoDepth.gain.value = 125;
      windLfo.connect(lfoDepth);
      lfoDepth.connect(windFilter.frequency);
      windLfo.start();
      windSrc.connect(windFilter);
      windFilter.connect(windGain);
      windGain.connect(master);
      windSrc.start();
      this.windSrc = windSrc;
      this.windLfo = windLfo;
      const snowSrc = ctx.createBufferSource();
      snowSrc.buffer = noiseBuf;
      snowSrc.loop = true;
      const snowFilter = ctx.createBiquadFilter();
      snowFilter.type = 'highpass';
      snowFilter.frequency.value = 3400;
      const snowGain = ctx.createGain();
      snowGain.gain.value = 0.018;
      snowSrc.connect(snowFilter);
      snowFilter.connect(snowGain);
      snowGain.connect(master);
      snowSrc.start();
      this.snowSrc = snowSrc;
      const melody = [
        523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33,
        523.25, 587.33, 659.25, 783.99, 698.46, 659.25, 587.33, 523.25,
        783.99, 880.0, 1046.5, 880.0, 783.99, 659.25, 587.33, 659.25
      ];
      const bass = [261.63, 220.0, 174.61, 196.0];
      const playNote = () => {
        if (!this.active || !this.masterGain) return;
        const now = ctx.currentTime;
        const freq = melody[this.stepIdx % melody.length];
        const osc = ctx.createOscillator();
        const overtone = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'sine';
        overtone.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        overtone.frequency.setValueAtTime(freq * 2, now);
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.048, now + 0.035);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 1.65);
        const ovGain = ctx.createGain();
        ovGain.gain.value = 0.12;
        osc.connect(env);
        overtone.connect(ovGain);
        ovGain.connect(env);
        env.connect(master);
        osc.start(now);
        overtone.start(now);
        osc.stop(now + 1.7);
        overtone.stop(now + 1.7);
        if (this.stepIdx % 4 === 0) {
          const bFreq = bass[Math.floor(this.stepIdx / 4) % bass.length];
          const bOsc = ctx.createOscillator();
          const bEnv = ctx.createGain();
          bOsc.type = 'sine';
          bOsc.frequency.setValueAtTime(bFreq, now);
          bEnv.gain.setValueAtTime(0.0001, now);
          bEnv.gain.linearRampToValueAtTime(0.032, now + 0.25);
          bEnv.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
          bOsc.connect(bEnv);
          bEnv.connect(master);
          bOsc.start(now);
          bOsc.stop(now + 2.85);
        }
        this.stepIdx += 1;
      };
      playNote();
      this.musicTimer = window.setInterval(playNote, 760);
      return true;
    } catch {
      this.active = false;
      return false;
    }
  }
  stop() {
    this.active = false;
    if (this.musicTimer) {
      clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    try { this.windSrc?.stop(); } catch { /* ignore */ }
    try { this.snowSrc?.stop(); } catch { /* ignore */ }
    try { this.windLfo?.stop(); } catch { /* ignore */ }
    try { this.masterGain?.disconnect(); } catch { /* ignore */ }
    this.windSrc = null;
    this.snowSrc = null;
    this.windLfo = null;
    this.masterGain = null;
  }
  toggle() {
    if (this.active) {
      this.stop();
      return false;
    }
    return this.start();
  }
  isPlaying() {
    return this.active;
  }
}
const townAmbienceAudio = new TownAmbienceEngine();
/** 7. Gift Box Unwrapping Sound (crisp wrapping-paper tear/rustle + sparkling surprise chime!) */
function playGiftUnwrapSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    playFilteredNoiseSweep(ctx, { startFreq: 1600, endFreq: 4200, duration: 0.28, peakGain: 0.085 });
    playChimeNotes(
      ctx,
      [
        { f: 659.25, t: 0.1, d: 0.28 },
        { f: 880.0, t: 0.17, d: 0.34 },
        { f: 1174.66, t: 0.24, d: 0.42 },
        { f: 1567.98, t: 0.32, d: 0.55 }
      ],
      0.085
    );
  } catch {
  }
}
/** 8. Wooden Door Open Sound (latch click + warm oak door creak & swing!) */
function playDoorOpenSound() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const clickOsc = ctx.createOscillator();
    const clickGain = ctx.createGain();
    clickOsc.type = 'triangle';
    clickOsc.frequency.setValueAtTime(920, now);
    clickOsc.frequency.exponentialRampToValueAtTime(240, now + 0.055);
    clickGain.gain.setValueAtTime(0.11, now);
    clickGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.065);
    clickOsc.connect(clickGain);
    clickGain.connect(ctx.destination);
    clickOsc.start(now);
    clickOsc.stop(now + 0.07);
    const creakOsc = ctx.createOscillator();
    const creakFilter = ctx.createBiquadFilter();
    const creakGain = ctx.createGain();
    creakOsc.type = 'sawtooth';
    creakOsc.frequency.setValueAtTime(145, now + 0.05);
    creakOsc.frequency.linearRampToValueAtTime(218, now + 0.24);
    creakOsc.frequency.linearRampToValueAtTime(172, now + 0.46);
    creakFilter.type = 'bandpass';
    creakFilter.frequency.value = 540;
    creakFilter.Q.value = 3.2;
    creakGain.gain.setValueAtTime(0.0001, now + 0.05);
    creakGain.gain.linearRampToValueAtTime(0.055, now + 0.16);
    creakGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);
    creakOsc.connect(creakFilter);
    creakFilter.connect(creakGain);
    creakGain.connect(ctx.destination);
    creakOsc.start(now + 0.05);
    creakOsc.stop(now + 0.54);
  } catch {
  }
}
/**
 * Reindeer joyful bugle call + shimmering sleigh bells + Santa's iconic "Ho! Ho! Ho! (吼吼吼)"!
 */
function playSantaReindeerHoHoHo() {
  try {
    const ctx = getPhotoSfxCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const deerOsc = ctx.createOscillator();
    const deerVib = ctx.createOscillator();
    const deerVibGain = ctx.createGain();
    const deerFormant = ctx.createBiquadFilter();
    const deerGain = ctx.createGain();
    deerOsc.type = 'sawtooth';
    deerOsc.frequency.setValueAtTime(320, now);
    deerOsc.frequency.exponentialRampToValueAtTime(560, now + 0.14);
    deerOsc.frequency.exponentialRampToValueAtTime(295, now + 0.42);
    deerVib.frequency.value = 18;
    deerVibGain.gain.value = 14;
    deerVib.connect(deerVibGain);
    deerVibGain.connect(deerOsc.frequency);
    deerFormant.type = 'bandpass';
    deerFormant.frequency.setValueAtTime(980, now);
    deerFormant.frequency.linearRampToValueAtTime(1320, now + 0.16);
    deerFormant.frequency.linearRampToValueAtTime(760, now + 0.42);
    deerFormant.Q.value = 2.6;
    deerGain.gain.setValueAtTime(0.0001, now);
    deerGain.gain.linearRampToValueAtTime(0.12, now + 0.06);
    deerGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.46);
    deerOsc.connect(deerFormant);
    deerFormant.connect(deerGain);
    deerGain.connect(ctx.destination);
    deerOsc.start(now);
    deerVib.start(now);
    deerOsc.stop(now + 0.48);
    deerVib.stop(now + 0.48);
    playChimeNotes(
      ctx,
      [
        { f: 1567.98, t: 0.08, d: 0.22 },
        { f: 2093.0, t: 0.14, d: 0.24 },
        { f: 1760.0, t: 0.22, d: 0.22 },
        { f: 2349.32, t: 0.3, d: 0.28 },
        { f: 2093.0, t: 0.42, d: 0.35 }
      ],
      0.06
    );
    const hos = [
      { start: 0.52, f0: 132, f1: 108, dur: 0.28 },
      { start: 0.88, f0: 124, f1: 98, dur: 0.28 },
      { start: 1.24, f0: 118, f1: 88, dur: 0.40 }
    ];
    hos.forEach(({ start, f0, f1, dur }) => {
      const t0 = now + start;
      playFilteredNoiseSweep(ctx, { startFreq: 950, endFreq: 520, duration: 0.07, peakGain: 0.065, delay: start });
      const voice = ctx.createOscillator();
      voice.type = 'sawtooth';
      voice.frequency.setValueAtTime(f0, t0 + 0.03);
      voice.frequency.exponentialRampToValueAtTime(f1, t0 + dur);
      const f1Filt = ctx.createBiquadFilter();
      f1Filt.type = 'bandpass';
      f1Filt.frequency.value = 480;
      f1Filt.Q.value = 3.6;
      const f2Filt = ctx.createBiquadFilter();
      f2Filt.type = 'bandpass';
      f2Filt.frequency.value = 880;
      f2Filt.Q.value = 4.2;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, t0 + 0.02);
      env.gain.linearRampToValueAtTime(0.22, t0 + 0.07);
      env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur + 0.04);
      voice.connect(f1Filt);
      voice.connect(f2Filt);
      f1Filt.connect(env);
      f2Filt.connect(env);
      env.connect(ctx.destination);
      voice.start(t0 + 0.02);
      voice.stop(t0 + dur + 0.06);
    });
  } catch {
  }
}
  return { playGingerbreadHello, playClockTowerChime, playPhotoFlyInSound, playCompartmentOpenSound, playScrollUnfurlSound, playScrollCloseSound, playGoldenBurstSound, playMagicChime, playPhotoReturnSound, playGiftUnwrapSound, playDoorOpenSound, playSantaReindeerHoHoHo, PARADE_DURATION_SEC, marchingBandAudio, carolStoryAudio, townAmbienceAudio };
})();
const __mod_26 = (() => {
/**
 * Browser-side MediaPipe HandLandmarker controller for 圣诞树照片世界:
 * - Shows a glowing golden starlight cursor following the user's hand
 * - Open hand moves/rotates the 18,000-particle Christmas Tree & highlights nearest photo
 * - Closing into a Fist grabs the highlighted photo
 * - Opening the hand again opens the grabbed photo to view!
 */
const VISION_ESM = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs';
const VISION_WASM = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm';
const HAND_MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
function createHandGestureController({
  previewCanvas,
  cursorEl,
  cursorLabelEl,
  onStatus,
  onHandFrame,
  onGrabPhoto,
  onReleaseToOpenPhoto,
  onClosePhoto,
  isPhotoOpen
}) {
  let active = false;
  let handLandmarker = null;
  let videoEl = null;
  let stream = null;
  let lastVideoTime = -1;
  let rafId = null;
  let smoothX = window.innerWidth * 0.5;
  let smoothY = window.innerHeight * 0.5;
  let prevRawX = null;
  let prevRawY = null;
  let prevFrameTs = 0;
  let smoothVx = 0;
  let smoothVy = 0;
  let gestureState = 'OPEN'; // 'OPEN' | 'FIST'
  let grabbedIndex = null;
  let pendingCloseLightbox = false;
  let currentAimIndex = null;
  const pCtx = previewCanvas.getContext('2d');
  async function ensureModel() {
    if (handLandmarker) return handLandmarker;
    if (onStatus) onStatus('⏳ 正在加载手势感应模型（首次需几秒）...');
    const vision = await import(VISION_ESM);
    const fileset = await vision.FilesetResolver.forVisionTasks(VISION_WASM);
    handLandmarker = await vision.HandLandmarker.createFromOptions(fileset, {
      baseOptions: {
        modelAssetPath: HAND_MODEL,
        delegate: 'GPU'
      },
      runningMode: 'VIDEO',
      numHands: 1,
      minHandDetectionConfidence: 0.55,
      minHandPresenceConfidence: 0.55,
      minTrackingConfidence: 0.55
    });
    return handLandmarker;
  }
  function classifySpreadRatio(lm) {
    const palmLen = Math.hypot(lm[9].x - lm[0].x, lm[9].y - lm[0].y) || 0.001;
    const tips = [8, 12, 16, 20];
    let sum = 0;
    for (const idx of tips) {
      sum += Math.hypot(lm[idx].x - lm[0].x, lm[idx].y - lm[0].y);
    }
    return (sum / tips.length) / palmLen;
  }
  function drawPreview(lm) {
    const w = previewCanvas.width;
    const h = previewCanvas.height;
    pCtx.save();
    pCtx.scale(-1, 1);
    pCtx.drawImage(videoEl, -w, 0, w, h);
    pCtx.restore();
    if (lm) {
      pCtx.fillStyle = gestureState === 'FIST' ? '#ff9f43' : '#ffe47a';
      for (const pt of lm) {
        const px = (1 - pt.x) * w;
        const py = pt.y * h;
        pCtx.beginPath();
        pCtx.arc(px, py, 2.6, 0, Math.PI * 2);
        pCtx.fill();
      }
    }
  }
  function loop() {
    if (!active) return;
    rafId = requestAnimationFrame(loop);
    if (!videoEl || videoEl.readyState < 2 || !handLandmarker) return;
    if (videoEl.currentTime === lastVideoTime) return;
    lastVideoTime = videoEl.currentTime;
    const results = handLandmarker.detectForVideo(videoEl, performance.now());
    const lm = results?.landmarks?.[0] || null;
    drawPreview(lm);
    if (!lm) {
      prevRawX = null;
      prevRawY = null;
      smoothVx *= 0.7;
      smoothVy *= 0.7;
      cursorEl.classList.add('hidden');
      if (onHandFrame) onHandFrame({ detected: false });
      return;
    }
    const nowTs = performance.now();
    const dtSec = prevFrameTs > 0 ? Math.max(0.012, Math.min(0.12, (nowTs - prevFrameTs) / 1000)) : 0.033;
    prevFrameTs = nowTs;
    const rawX = 1 - (lm[0].x * 0.45 + lm[9].x * 0.55);
    const rawY = lm[0].y * 0.45 + lm[9].y * 0.55;
    if (prevRawX !== null && prevRawY !== null) {
      const instVx = (rawX - prevRawX) / dtSec; // screen-widths per second
      const instVy = (rawY - prevRawY) / dtSec;
      smoothVx += (instVx - smoothVx) * 0.42;
      smoothVy += (instVy - smoothVy) * 0.42;
    }
    prevRawX = rawX;
    prevRawY = rawY;
    const targetSx = Math.max(20, Math.min(window.innerWidth - 20, rawX * window.innerWidth));
    const targetSy = Math.max(20, Math.min(window.innerHeight - 20, rawY * window.innerHeight));
    smoothX += (targetSx - smoothX) * 0.34;
    smoothY += (targetSy - smoothY) * 0.34;
    const spread = classifySpreadRatio(lm);
    const prevGesture = gestureState;
    if (gestureState === 'OPEN' && spread < 1.38) {
      gestureState = 'FIST';
    } else if (gestureState === 'FIST' && spread > 1.64) {
      gestureState = 'OPEN';
    }
    cursorEl.classList.remove('hidden');
    cursorEl.classList.toggle('fist', gestureState === 'FIST');
    cursorEl.style.left = `${smoothX}px`;
    cursorEl.style.top = `${smoothY}px`;
    const nx = (smoothX / window.innerWidth) * 2 - 1;
    const ny = (smoothY / window.innerHeight) * 2 - 1;
    const frameResult = onHandFrame
      ? onHandFrame({
          detected: true,
          sx: smoothX,
          sy: smoothY,
          nx,
          ny,
          vx: smoothVx,
          vy: smoothVy,
          gesture: gestureState,
          grabbedIndex
        })
      : null;
    currentAimIndex = frameResult?.aimIndex ?? null;
    const aimCaption = frameResult?.aimCaption || '';
    if (prevGesture === 'OPEN' && gestureState === 'FIST') {
      if (isPhotoOpen && isPhotoOpen()) {
        pendingCloseLightbox = true;
      } else if (currentAimIndex !== null) {
        grabbedIndex = currentAimIndex;
        if (onGrabPhoto) onGrabPhoto(grabbedIndex);
      }
    }
    if (prevGesture === 'FIST' && gestureState === 'OPEN') {
      if (pendingCloseLightbox) {
        pendingCloseLightbox = false;
        if (onClosePhoto) onClosePhoto();
      } else if (grabbedIndex !== null) {
        const toOpen = grabbedIndex;
        grabbedIndex = null;
        if (onReleaseToOpenPhoto) onReleaseToOpenPhoto(toOpen);
      }
    }
    const swipeSpeed = Math.abs(smoothVx);
    if (isPhotoOpen && isPhotoOpen()) {
      cursorLabelEl.textContent = pendingCloseLightbox ? '✋ 张开关闭照片' : '✊ 握拳再张开可关闭照片';
    } else if (grabbedIndex !== null) {
      cursorLabelEl.textContent = '✊ 已抓取！张开手掌展开照片';
    } else if (swipeSpeed > 0.35) {
      const dir = smoothVx < 0 ? '👈 向左划动旋转' : '👉 向右划动旋转';
      cursorLabelEl.textContent = `${dir}（速度 ${Math.min(5, swipeSpeed * 1.4).toFixed(1)}x）`;
    } else if (currentAimIndex !== null) {
      cursorLabelEl.textContent = `✨ 瞄准：${aimCaption || '照片'}（握拳抓取）`;
    } else {
      cursorLabelEl.textContent = '🖐️ 左右快速划手带动圣诞树旋转 · 握拳抓取照片';
    }
  }
  async function start() {
    if (active) return true;
    if (!navigator.mediaDevices?.getUserMedia) {
      if (onStatus) onStatus('❌ 当前浏览器不支持摄像头访问，请用 Chrome / Safari HTTPS 打开');
      return false;
    }
    try {
      await ensureModel();
      stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: { ideal: 480 }, height: { ideal: 360 } },
        audio: false
      });
      videoEl = document.createElement('video');
      videoEl.srcObject = stream;
      videoEl.playsInline = true;
      videoEl.muted = true;
      await videoEl.play();
      active = true;
      gestureState = 'OPEN';
      grabbedIndex = null;
      pendingCloseLightbox = false;
      previewCanvas.parentElement.classList.remove('hidden');
      if (onStatus) onStatus('🖐️ 摄像头手势感应已开启！伸手移动带动圣诞树，星光瞄准照片后握拳抓取、再张开即可查看！');
      loop();
      return true;
    } catch (err) {
      console.warn('Hand tracking start failed:', err);
      if (onStatus) onStatus('⚠️ 无法开启摄像头，请检查浏览器摄像头权限后重试');
      stop();
      return false;
    }
  }
  function stop() {
    active = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (stream) {
      stream.getTracks().forEach((t) => t.stop());
      stream = null;
    }
    videoEl = null;
    grabbedIndex = null;
    pendingCloseLightbox = false;
    cursorEl.classList.add('hidden');
    previewCanvas.parentElement.classList.add('hidden');
    if (onHandFrame) onHandFrame({ detected: false });
  }
  return {
    start,
    stop,
    isActive: () => active
  };
}
  return { createHandGestureController };
})();
(() => {
const {
  createDefaultStoryPhotos,
  createGlowSpriteTexture,
  createSnowflakeTexture
} = __mod_1;
const { createTownDecor } = __mod_2;
const { createGingerbreadHouse } = __mod_8;
const { createChristmasTreeAndGifts } = __mod_9;
const { createChristmasCarolCorner } = __mod_12;
const { CAROL_CHARACTER_PROFILES } = __mod_10;
const { createCozyCabinAndPhotoWorld } = __mod_13;
const { createEuropeanStreetArc } = __mod_16;
const { createSceneBuilder } = __mod_20;
const { createTerrainSculptor } = __mod_21;
const { createThirdPersonController } = __mod_22;
const { createUmbrellaSnowOverlay } = __mod_24;
const { PHOTO_FRAME_SHAPES } = __mod_14;
const {
  carolStoryAudio,
  marchingBandAudio,
  PARADE_DURATION_SEC,
  playClockTowerChime,
  playDoorOpenSound,
  playGiftUnwrapSound,
  playGingerbreadHello,
  playGoldenBurstSound,
  playMagicChime,
  playPhotoFlyInSound,
  playPhotoReturnSound,
  playSantaReindeerHoHoHo,
  playScrollCloseSound,
  playScrollUnfurlSound,
  townAmbienceAudio
} = __mod_25;
const { createHandGestureController } = __mod_26;
const STORAGE_KEY = 'fairy_christmas_town_photos_v1';
const LOCK_NAME_KEY = 'fairy_christmas_town_lock_name_v1';
const DEFAULT_LOCK_NAME = '圣诞星';
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0b1a44, 0.0036);
const camera = new THREE.PerspectiveCamera(
  48,
  window.innerWidth / window.innerHeight,
  0.1,
  400
);
camera.position.set(0.4, 13.4, 26.8);
const isMobile = /Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(navigator.userAgent);
function getOptimalPixelRatio() {
  const dpr = window.devicePixelRatio || 1;
  if (isMobile) return Math.min(dpr, 2);
  const cssPixels = Math.max(1, window.innerWidth * window.innerHeight);
  const budgetPr = Math.sqrt(3100000 / cssPixels);
  return THREE.MathUtils.clamp(Math.min(dpr, budgetPr, 1.6), 1.0, 1.6);
}
const INITIAL_PR = getOptimalPixelRatio();
const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: 'high-performance'
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(INITIAL_PR);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = !isMobile;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
container.appendChild(renderer.domElement);
const pmremGenerator = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene();
envScene.background = new THREE.Color(0x11285c);
const envWarmPanel = new THREE.Mesh(
  new THREE.SphereGeometry(8, 12, 8),
  new THREE.MeshBasicMaterial({ color: 0xffd088, side: THREE.BackSide })
);
envWarmPanel.position.set(12, 8, 10);
const envCoolPanel = new THREE.Mesh(
  new THREE.SphereGeometry(12, 12, 8),
  new THREE.MeshBasicMaterial({ color: 0x4f95ff, side: THREE.BackSide })
);
envCoolPanel.position.set(-14, 12, -10);
envScene.add(envWarmPanel, envCoolPanel);
scene.environment = pmremGenerator.fromScene(envScene, 0.04).texture;
pmremGenerator.dispose();
const useBloom = false;
const composer = null;
const bloomPass = null;
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI * 0.485;
controls.minDistance = 2.5;
controls.maxDistance = 88;
controls.target.set(0, 2.1, -2.5);
const hemiLight = new THREE.HemisphereLight(0x88baff, 0x243b68, 1.25);
scene.add(hemiLight);
const moonDirLight = new THREE.DirectionalLight(0xb8d8ff, 1.32);
moonDirLight.position.set(-16, 26, 18);
moonDirLight.castShadow = !isMobile;
moonDirLight.shadow.mapSize.set(1024, 1024);
moonDirLight.shadow.camera.near = 2;
moonDirLight.shadow.camera.far = 75;
const d = 28;
moonDirLight.shadow.camera.left = -d;
moonDirLight.shadow.camera.right = d;
moonDirLight.shadow.camera.top = d;
moonDirLight.shadow.camera.bottom = -d;
moonDirLight.shadow.bias = -0.0005;
scene.add(moonDirLight);
const warmFill = new THREE.DirectionalLight(0xffcb8a, isMobile ? 0.98 : 0.72);
warmFill.position.set(14, 10, 14);
scene.add(warmFill);
const haloTex = createGlowSpriteTexture('#ffe18c');
const snowTex = createSnowflakeTexture();
const townDecor = createTownDecor(haloTex, snowTex);
scene.add(townDecor.group);
const gingerbreadHouse = createGingerbreadHouse(haloTex);
scene.add(gingerbreadHouse.group);
const treeAndGifts = createChristmasTreeAndGifts(haloTex, snowTex);
scene.add(treeAndGifts.group);
scene.add(treeAndGifts.snowGlobeWorld);
const carolCorner = createChristmasCarolCorner(haloTex);
scene.add(carolCorner.group);
const cabinAndPhotos = createCozyCabinAndPhotoWorld(haloTex, snowTex);
scene.add(cabinAndPhotos.cabinGroup);
scene.add(cabinAndPhotos.cabinWorld);
scene.add(cabinAndPhotos.photoWorld);
const europeanStreet = createEuropeanStreetArc(haloTex);
scene.add(europeanStreet.group);
const mainTownGroups = [
  townDecor.group,
  gingerbreadHouse.group,
  treeAndGifts.group,
  carolCorner.group,
  cabinAndPhotos.cabinGroup,
  europeanStreet.group
];
{
  const targetAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const texKeys = ['map', 'bumpMap', 'roughnessMap', 'emissiveMap'];
  scene.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const m of mats) {
      for (const k of texKeys) {
        const tex = m[k];
        if (tex && tex.isTexture) {
          tex.anisotropy = Math.max(tex.anisotropy || 1, targetAniso);
          tex.needsUpdate = true;
        }
      }
    }
  });
}
{
  const maxTownLights = isMobile ? 3 : 6;
  let keptLights = 0;
  for (const g of mainTownGroups) {
    g.traverse((obj) => {
      if (obj.isPointLight) {
        if (keptLights < maxTownLights) {
          keptLights++;
        } else {
          obj.visible = false;
        }
      }
    });
  }
}
let carouselFpvActive = null; // null | 'town' | 'cabin'
const _carouselSavedCamPos = new THREE.Vector3();
const _carouselSavedTarget = new THREE.Vector3();
const _carouselFpPos = new THREE.Vector3();
const _carouselFpLook = new THREE.Vector3();
function syncWorldVisibility(worldKey) {
  const isMainTown = worldKey === 'town' || worldKey === 'gingerbread' || worldKey === 'carolStage';
  for (const g of mainTownGroups) g.visible = isMainTown;
  treeAndGifts.snowGlobeWorld.visible = worldKey === 'snowGlobe';
  cabinAndPhotos.cabinWorld.visible = worldKey === 'cabin';
  cabinAndPhotos.photoWorld.visible = worldKey === 'photoWorld';
  if (carouselFpvActive) {
    townDecor.townCarousel.exitFirstPerson();
    cabinAndPhotos.cabinCarousel.exitFirstPerson();
    carouselFpvActive = null;
  }
  if (renderer.shadowMap.enabled) {
    renderer.shadowMap.needsUpdate = true;
  }
}
syncWorldVisibility('town');
let worldUnlocked = false;
let lockName = loadLockName();
function loadLockName() {
  try {
    const saved = localStorage.getItem(LOCK_NAME_KEY);
    if (saved && saved.trim()) return saved.trim();
  } catch {
  }
  return DEFAULT_LOCK_NAME;
}
const lockScreen = document.getElementById('lock-screen');
const lockForm = document.getElementById('lock-form');
const lockNameInput = document.getElementById('lock-name-input');
const lockError = document.getElementById('lock-error');
const lockHint = document.getElementById('lock-hint');
const lockSettingsModal = document.getElementById('lock-settings-modal');
const currentLockNameDisplay = document.getElementById('current-lock-name-display');
const newLockNameInput = document.getElementById('new-lock-name-input');
function syncLockUI() {
  currentLockNameDisplay.textContent = lockName;
  if (lockName === DEFAULT_LOCK_NAME) {
    lockHint.innerHTML = `初次开启默认钥匙：<b>${DEFAULT_LOCK_NAME}</b>（进入后可在右上角窗口随时更改）`;
    lockHint.classList.remove('hidden');
  } else {
    lockHint.textContent = '已设置专属自定义人名锁，请输入设置好的人名进入';
    lockHint.classList.remove('hidden');
  }
}
syncLockUI();
function completeUnlockWelcome() {
  worldUnlocked = true;
  lockError.classList.add('hidden');
  lockScreen.classList.add('hidden');
  lockNameInput.value = '';
  const bootHint = document.getElementById('early-boot-hint');
  if (bootHint) bootHint.classList.add('hidden');
  if (townAmbienceAudio.start()) {
    const btnAmb = document.getElementById('btn-town-ambience');
    if (btnAmb) btnAmb.textContent = '🎵 音乐风雪：开';
  }
  showToast(`✨ 欢迎来到 ${lockName} 的童话圣诞小镇！`);
}
window.__TOWN_3D_READY = true;
if (window.__EARLY_UNLOCKED) {
  setTimeout(() => completeUnlockWelcome(), 0);
}
lockForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const entered = lockNameInput.value.trim();
  if (entered.toLowerCase() === lockName.toLowerCase()) {
    completeUnlockWelcome();
  } else {
    lockError.classList.remove('hidden');
    lockNameInput.select();
  }
});
document.getElementById('btn-open-lock-settings').addEventListener('click', () => {
  newLockNameInput.value = lockName;
  lockSettingsModal.classList.toggle('hidden');
});
document.getElementById('lock-settings-close').addEventListener('click', () => {
  lockSettingsModal.classList.add('hidden');
});
document.getElementById('lock-settings-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const nextName = newLockNameInput.value.trim();
  if (!nextName) return;
  lockName = nextName;
  try {
    localStorage.setItem(LOCK_NAME_KEY, lockName);
  } catch {
  }
  syncLockUI();
  lockSettingsModal.classList.add('hidden');
  showToast(`🔐 已把开启小镇的人名钥匙修改为：「${lockName}」`);
});
document.getElementById('btn-relock-now').addEventListener('click', () => {
  worldUnlocked = false;
  lockSettingsModal.classList.add('hidden');
  lockError.classList.add('hidden');
  lockNameInput.value = '';
  lockScreen.classList.remove('hidden');
  lockNameInput.focus();
});
const WORLD_PRESETS = {
  town: {
    pos: new THREE.Vector3(0.4, 13.4, 26.8),
    target: new THREE.Vector3(0, 2.3, -3.5),
    subtitle: '蓝调雪山童话圣诞小镇 · 中心圣诞树 · 多层次半弧欧式村落 · 拖拽旋转 / 点击互动',
    maxDist: 56,
    minDist: 3.0
  },
  gingerbread: {
    pos: new THREE.Vector3(2.8, 2.65, 7.6),
    target: new THREE.Vector3(6.1, 1.15, 0.95),
    subtitle: '🍪 姜饼屋前 · 双击大门让三个小姜饼人排成一排出来打招呼（再双击回屋）',
    maxDist: 16,
    minDist: 2.2
  },
  cabin: {
    pos: new THREE.Vector3(0.0, 6.2, -160.2),
    target: new THREE.Vector3(0.0, 4.4, -180.6),
    subtitle: '🔥 温暖小屋全景大空间 · 可点击底部按钮在「编辑视角」与「室内沉浸视角」间自由切换！',
    maxDist: 38,
    minDist: 2.5
  },
  carolStage: {
    pos: new THREE.Vector3(-3.3, 2.55, 9.6),
    target: new THREE.Vector3(-5.2, 0.95, 4.5),
    subtitle: '📖 《圣诞颂歌》小舞台 · 点击故事书看人物现场演绎故事场景',
    maxDist: 15,
    minDist: 2.2
  },
  snowGlobe: {
    pos: new THREE.Vector3(160, 4.8, 13.6),
    target: new THREE.Vector3(160, 3.6, 0),
    subtitle: '🔮 水晶球世界 · 双击树体开隐藏门发小火车 · 点雪橇掉礼盒 · 双击树顶星看三灵演戏 · 双击别处退出',
    maxDist: 17.2,
    minDist: 3.5
  },
  photoWorld: {
    pos: new THREE.Vector3(-160, 5.2, 13.8),
    target: new THREE.Vector3(-160, 4.9, 0),
    subtitle: '🎄 圣诞树 2.0 照片世界 · 18,000 粒子星河 · 支持星河绽放 / 新春主题 / 回忆铺满 / 魔法画布 / 音乐律动',
    maxDist: 22,
    minDist: 4.5
  }
};
let currentWorld = 'town';
let camTransition = null;
let cabinCameraMode = 'edit'; // 'edit' (open front, can see void) | 'immersive' (enclosed 4-wall interior clamp)
const subtitleEl = document.getElementById('world-subtitle');
const btnExitWorld = document.getElementById('btn-exit-world');
const btnCabinCamMode = document.getElementById('btn-cabin-cam-mode');
const btnOpenPhotos = document.getElementById('btn-open-photos');
const navPills = Array.from(document.querySelectorAll('.nav-pill[data-world]'));
const tooltipEl = document.getElementById('hover-tooltip');
function applyCabinCameraMode(mode, animateTransition = true) {
  cabinCameraMode = mode === 'immersive' ? 'immersive' : 'edit';
  const isImm = cabinCameraMode === 'immersive';
  cabinAndPhotos.setImmersiveWallVisible(isImm);
  if (btnCabinCamMode) {
    btnCabinCamMode.textContent = isImm ? '📐 切换编辑视角' : '👁️ 切换沉浸视角';
  }
  if (currentWorld !== 'cabin') return;
  controls.minPolarAngle = isImm ? Math.PI * 0.12 : 0;
  controls.maxPolarAngle = isImm ? Math.PI * 0.88 : Math.PI * 0.485;
  controls.minDistance = isImm ? 0.5 : 2.5;
  controls.maxDistance = isImm ? 8.5 : 38;
  const endPos = isImm ? new THREE.Vector3(0.0, 4.4, -173.4) : WORLD_PRESETS.cabin.pos.clone();
  const endTarget = isImm ? new THREE.Vector3(0.0, 4.0, -180.6) : WORLD_PRESETS.cabin.target.clone();
  if (!animateTransition) {
    camera.position.copy(endPos);
    controls.target.copy(endTarget);
    camTransition = null;
  } else {
    camTransition = {
      startPos: camera.position.clone(),
      viaPos: null,
      endPos,
      startTarget: controls.target.clone(),
      endTarget,
      progress: 0,
      speed: 1.8
    };
  }
}
if (btnCabinCamMode) {
  btnCabinCamMode.addEventListener('click', () => {
    if (currentWorld !== 'cabin') return;
    const nextMode = cabinCameraMode === 'edit' ? 'immersive' : 'edit';
    applyCabinCameraMode(nextMode, true);
    showToast(
      nextMode === 'immersive'
        ? '👁️ 已进入「室内沉浸视角」：四面墙全闭合，只能在温暖小屋内部 360° 自由漫游！'
        : '📐 已切回「编辑视角」：前墙敞开，可拉远俯瞰全屋并自由布置家具！',
      3400
    );
  });
}
const worldLightOverlay = document.getElementById('world-light-transition');
let worldLightSwapTimer = null;
function applyWorldImmediate(worldKey) {
  const preset = WORLD_PRESETS[worldKey];
  if (!preset) return;
  currentWorld = worldKey;
  syncWorldVisibility(worldKey);
  tooltipEl.classList.add('hidden');
  subtitleEl.textContent = preset.subtitle;
  navPills.forEach((p) => p.classList.toggle('active', p.dataset.world === worldKey));
  cabinAndPhotos.setInsideCabin(worldKey === 'cabin');
  btnExitWorld.classList.toggle('hidden', worldKey === 'town');
  if (btnCabinCamMode) btnCabinCamMode.classList.toggle('hidden', worldKey !== 'cabin');
  if (btnTrainFpv) btnTrainFpv.classList.toggle('hidden', worldKey !== 'snowGlobe');
  if (worldKey !== 'snowGlobe' && trainFpvActive) setTrainFpvMode(false);
  btnOpenPhotos.classList.toggle('hidden', worldKey !== 'photoWorld');
  document.getElementById('pw-studio-bar').classList.toggle('hidden', worldKey !== 'photoWorld');
  document.getElementById('btn-pw-reopen')?.classList.add('hidden');
  document.getElementById('pw-art-title').classList.toggle('hidden', worldKey !== 'photoWorld');
  if (worldKey !== 'photoWorld') {
    document.getElementById('photo-modal').classList.add('hidden');
    document.getElementById('photo-wall-overlay').classList.add('hidden');
    document.getElementById('photo-scroll-overlay')?.classList.add('hidden');
    if (typeof pwWorld !== 'undefined') pwWorld.returnPhotoToTree();
    if (typeof exitMagicCanvas === 'function') exitMagicCanvas(false);
    if (typeof handController !== 'undefined' && handController.isActive()) {
      handController.stop();
      document.getElementById('btn-pw-hand')?.classList.remove('active');
    }
  }
  if (worldKey !== 'snowGlobe' && activePlaySource === 'star') {
    stopActiveStagePlay();
  }
  if (worldKey !== 'carolStage' && activePlaySource === 'book') {
    stopActiveStagePlay();
  }
  document.getElementById('carol-bio-modal')?.classList.add('hidden');
  controls.minPolarAngle = 0;
  controls.maxPolarAngle = Math.PI * 0.485;
  controls.minDistance = preset.minDist;
  controls.maxDistance = preset.maxDist;
  if (worldKey === 'cabin') {
    applyCabinCameraMode(cabinCameraMode, false);
    return;
  }
  camera.position.copy(preset.pos);
  controls.target.copy(preset.target);
  camTransition = null;
}
function runGoldenFlashTransition(onPeak) {
  clearTimeout(worldLightSwapTimer);
  if (!worldLightOverlay) {
    onPeak?.();
    return;
  }
  playGoldenBurstSound();
  worldLightOverlay.classList.add('lighting-up');
  worldLightSwapTimer = setTimeout(() => {
    onPeak?.();
    requestAnimationFrame(() => {
      worldLightOverlay.classList.remove('lighting-up');
    });
  }, 350);
}
function enterWorld(worldKey, immediate = false) {
  const preset = WORLD_PRESETS[worldKey];
  if (!preset) return;
  clearTimeout(worldLightSwapTimer);
  if (immediate || !worldLightOverlay || worldKey === currentWorld) {
    applyWorldImmediate(worldKey);
    if (typeof thirdPerson !== 'undefined' && thirdPerson.isActive()) {
      thirdPerson.repositionForWorld(worldKey);
    }
    return;
  }
  runGoldenFlashTransition(() => {
    applyWorldImmediate(worldKey);
    if (typeof thirdPerson !== 'undefined' && thirdPerson.isActive()) {
      thirdPerson.repositionForWorld(worldKey);
    }
  });
}
let cabinEnterDelayTimer = null;
function enterCabinViaChimneyWithSanta() {
  clearTimeout(cabinEnterDelayTimer);
  cabinAndPhotos.triggerSantaChimneyEntry();
  showToast('🎅 哇！正跟随圣诞老人钻进烟囱——星光闪烁后进入温暖小屋大空间！', 4200);
  cabinEnterDelayTimer = setTimeout(() => {
    enterWorld('cabin');
  }, 420);
}
function enterCabinViaDoor() {
  clearTimeout(cabinEnterDelayTimer);
  playDoorOpenSound();
  cabinAndPhotos.openExteriorDoor();
  showToast('🚪 推开温暖小屋大门，金色星光流转间步入温暖客厅～', 3800);
  cabinEnterDelayTimer = setTimeout(() => {
    enterWorld('cabin');
  }, 260);
}
navPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    if (pill.dataset.world === 'cabin') {
      enterCabinViaDoor();
      return;
    }
    enterWorld(pill.dataset.world);
    if (pill.dataset.world === 'carolStage') {
      showToast('📖 点击后方《圣诞颂歌》故事书听旁白看演绎，点击任意人物可查看他的专属资料！', 4600);
    }
  });
});
btnExitWorld.addEventListener('click', () => enterWorld('town'));
document.getElementById('btn-reset-view').addEventListener('click', () => enterWorld(currentWorld));
document.getElementById('btn-toggle-snow').addEventListener('click', (e) => {
  const heavy = townDecor.toggleSnow();
  e.currentTarget.textContent = heavy ? '🌨️ 暴雪' : '❄️ 飘雪';
});
const SKY_MOODS = [
  {
    key: 'blueMilkyWay',
    label: '✨ 蓝紫银河',
    fog: 0x0b1a44,
    hemiSky: 0x90b4ff,
    hemiGnd: 0x262958,
    hemiInt: 1.28,
    sunCol: 0xc2d8ff,
    sunInt: 1.38,
    sunPos: [16, 28, -22],
    fillCol: 0xffcb8a,
    fillInt: 0.85
  },
  {
    key: 'auroraSnow',
    label: '🌌 极光粉雪',
    fog: 0x453b6e,
    hemiSky: 0x8ef5d4,
    hemiGnd: 0x5c3e68,
    hemiInt: 1.38,
    sunCol: 0xffb8d0,
    sunInt: 1.48,
    sunPos: [14, 24, -26],
    fillCol: 0x88ffe0,
    fillInt: 0.88
  },
  {
    key: 'purpleGalaxy',
    label: '🌠 紫韵星河',
    fog: 0x260d3d,
    hemiSky: 0xc47cff,
    hemiGnd: 0x3b1a46,
    hemiInt: 1.24,
    sunCol: 0xe2a8ff,
    sunInt: 1.35,
    sunPos: [22, 26, -24],
    fillCol: 0xff9a76,
    fillInt: 0.82
  },
  {
    key: 'cologneDusk',
    label: '🌇 蓝粉暮霞',
    fog: 0x2f4b7e,
    hemiSky: 0x6ea2e8,
    hemiGnd: 0x683c56,
    hemiInt: 1.36,
    sunCol: 0xff98a4,
    sunInt: 1.58,
    sunPos: [-18, 18, -26],
    fillCol: 0xffc49c,
    fillInt: 0.92
  },
  {
    key: 'violetDawn',
    label: '☁️ 紫霞云海',
    fog: 0x4d2f6e,
    hemiSky: 0xb876d8,
    hemiGnd: 0x6e3a48,
    hemiInt: 1.42,
    sunCol: 0xffa668,
    sunInt: 1.68,
    sunPos: [16, 16, -26],
    fillCol: 0x8ac4ff,
    fillInt: 0.9
  },
  {
    key: 'fierySunset',
    label: '🔥 火烧晚霞',
    fog: 0x38385c,
    hemiSky: 0x3b7ad6,
    hemiGnd: 0x8c3a18,
    hemiInt: 1.38,
    sunCol: 0xff7824,
    sunInt: 1.88,
    sunPos: [0, 12, -28],
    fillCol: 0x5c9eff,
    fillInt: 0.92
  }
];
let skyMoodIdx = 0;
function applySkyMood(idx, { persist = true } = {}) {
  skyMoodIdx = ((idx % SKY_MOODS.length) + SKY_MOODS.length) % SKY_MOODS.length;
  const p = SKY_MOODS[skyMoodIdx];
  townDecor.setSkyMood(p.key);
  scene.fog.color.setHex(p.fog);
  hemiLight.color.setHex(p.hemiSky);
  hemiLight.groundColor.setHex(p.hemiGnd);
  hemiLight.intensity = p.hemiInt;
  moonDirLight.color.setHex(p.sunCol);
  moonDirLight.intensity = p.sunInt;
  moonDirLight.position.set(p.sunPos[0], p.sunPos[1], p.sunPos[2]);
  warmFill.color.setHex(p.fillCol);
  warmFill.intensity = p.fillInt;
  if (renderer.shadowMap.enabled) renderer.shadowMap.needsUpdate = true;
  const btn = document.getElementById('btn-sky-mood');
  if (btn) btn.textContent = p.label;
  if (persist) {
    try {
      localStorage.setItem('christmas_town_sky_mood_v1', String(skyMoodIdx));
    } catch {
    }
  }
}
try {
  const savedMood = parseInt(localStorage.getItem('christmas_town_sky_mood_v1') || '', 10);
  if (!Number.isNaN(savedMood)) applySkyMood(savedMood, { persist: false });
} catch {
}
const btnSkyMood = document.getElementById('btn-sky-mood');
if (btnSkyMood) {
  btnSkyMood.addEventListener('click', () => {
    applySkyMood(skyMoodIdx + 1);
    showToast(`🌅 已切换小镇光影氛围：${SKY_MOODS[skyMoodIdx].label}`, 2400);
  });
}
const btnTownAmbience = document.getElementById('btn-town-ambience');
if (btnTownAmbience) {
  btnTownAmbience.addEventListener('click', () => {
    const on = townAmbienceAudio.toggle();
    btnTownAmbience.textContent = on ? '🎵 音乐风雪：开' : '🎵 音乐风雪：关';
    showToast(on ? '🎵 已开启小镇八音盒音乐、落雪声与微微冬风～' : '🔇 已关闭小镇背景音乐与风雪声', 2400);
  });
}
function ensureAllBuildingWindowsLit() {
  const roots = [
    europeanStreet.group,
    cabinAndPhotos.cabinGroup,
    gingerbreadHouse.group,
    townDecor.alpineBackdrop.group
  ];
  for (const r of roots) {
    if (!r) continue;
    r.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (!m || !m.emissive || typeof m.emissiveIntensity !== 'number') continue;
        if (m.emissiveIntensity >= 0.32 && m.emissive.r > 0.55 && m.emissive.g > 0.35) {
          m.emissiveIntensity = Math.max(1.2, m.emissiveIntensity);
        }
      }
    });
  }
}
ensureAllBuildingWindowsLit();
const stageBanner = document.getElementById('stage-banner');
const stageBannerText = document.getElementById('stage-banner-text');
const starStoryPanel = document.getElementById('carol-star-story');
const starStoryTitle = document.getElementById('star-story-title');
const starStoryText = document.getElementById('star-story-text');
const starStoryDots = document.getElementById('star-story-dots');
const btnStageMute = document.getElementById('btn-stage-mute');
const carolBioModal = document.getElementById('carol-bio-modal');
const carolBioIcon = document.getElementById('carol-bio-icon');
const carolBioName = document.getElementById('carol-bio-name');
const carolBioSubtitle = document.getElementById('carol-bio-subtitle');
const carolBioDesc = document.getElementById('carol-bio-desc');
const carolBioDeeds = document.getElementById('carol-bio-deeds');
let activePlaySource = null; // 'book' | 'star' | null
function renderStarStoryAct(actIndex, totalActs, actInfo) {
  if (!actInfo) return;
  starStoryTitle.textContent = actInfo.title;
  starStoryText.innerHTML = '';
  const chars = Array.from(actInfo.narration);
  chars.forEach((ch, idx) => {
    const sp = document.createElement('span');
    sp.className = 'star-char';
    sp.style.animationDelay = `${Math.min(idx * 26, 2200)}ms`;
    sp.textContent = ch;
    starStoryText.appendChild(sp);
  });
  let dots = '';
  for (let i = 0; i < totalActs; i++) {
    dots += i === actIndex ? '★ ' : i < actIndex ? '✦ ' : '✧ ';
  }
  starStoryDots.textContent = dots.trim();
  starStoryPanel.classList.remove('hidden');
  carolStoryAudio.speakNarration(actInfo.narration);
}
function openCarolBioModal(characterId) {
  const profile = CAROL_CHARACTER_PROFILES[characterId];
  if (!profile) return;
  carolBioIcon.textContent = profile.icon;
  carolBioName.textContent = profile.name;
  carolBioSubtitle.textContent = profile.subtitle;
  carolBioDesc.textContent = profile.bio;
  carolBioDeeds.innerHTML = '';
  profile.deeds.forEach((line) => {
    const li = document.createElement('li');
    li.textContent = line;
    carolBioDeeds.appendChild(li);
  });
  carolBioModal.classList.remove('hidden');
}
document.getElementById('carol-bio-close').addEventListener('click', () => {
  carolBioModal.classList.add('hidden');
});
document.getElementById('btn-bio-watch-story').addEventListener('click', () => {
  carolBioModal.classList.add('hidden');
  enterWorld('carolStage');
  launchBookStagePlay();
});
btnStageMute.addEventListener('click', () => {
  const nextMuted = carolStoryAudio.setMuted(!carolStoryAudio.muted);
  btnStageMute.textContent = nextMuted ? '🔇 已静音' : '🔊 声音开';
});
function launchBookStagePlay() {
  carolBioModal.classList.add('hidden');
  activePlaySource = 'book';
  stageBanner.classList.remove('hidden');
  carolStoryAudio.startAmbience();
  carolCorner.startStoryPlay(
    (act, label, totalActs, actInfo) => {
      stageBannerText.textContent = label;
      renderStarStoryAct(act, totalActs, actInfo);
    },
    () => {
      stageBanner.classList.add('hidden');
      starStoryPanel.classList.add('hidden');
      carolStoryAudio.stopAll();
      activePlaySource = null;
      showToast('🎭 《圣诞颂歌》五幕演出完毕！点击故事书可再次聆听与观看～');
    }
  );
}
function launchSnowGlobeStarPlay() {
  carolBioModal.classList.add('hidden');
  activePlaySource = 'star';
  stageBanner.classList.remove('hidden');
  carolStoryAudio.startAmbience();
  camTransition = {
    startPos: camera.position.clone(),
    endPos: new THREE.Vector3(160, 4.4, 14.5),
    startTarget: controls.target.clone(),
    endTarget: new THREE.Vector3(160, 2.2, 3.2),
    progress: 0
  };
  treeAndGifts.startStarPlay(
    (act, label, totalActs, actInfo) => {
      stageBannerText.textContent = `⭐ 树顶星魔法演出 · ${label}`;
      renderStarStoryAct(act, totalActs, actInfo);
    },
    () => {
      stageBanner.classList.add('hidden');
      starStoryPanel.classList.add('hidden');
      carolStoryAudio.stopAll();
      activePlaySource = null;
      showToast('⭐ 过去、现在、未来之灵完成了他们的圣诞故事演绎！');
    }
  );
}
function stopActiveStagePlay() {
  if (activePlaySource === 'book') carolCorner.stopStoryPlay();
  if (activePlaySource === 'star') treeAndGifts.stopStarPlay();
  carolStoryAudio.stopAll();
  activePlaySource = null;
  stageBanner.classList.add('hidden');
  starStoryPanel.classList.add('hidden');
}
document.getElementById('btn-stage-replay').addEventListener('click', () => {
  if (activePlaySource === 'star') launchSnowGlobeStarPlay();
  else launchBookStagePlay();
});
document.getElementById('btn-stage-stop').addEventListener('click', stopActiveStagePlay);
const toastEl = document.getElementById('action-toast');
let toastTimer = null;
function showToast(msg, ms = 3600) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), ms);
}
const gingerBubble = document.getElementById('ginger-bubble');
const gingerBubbleText = document.getElementById('ginger-bubble-text');
let gingerTimer = null;
const GREETINGS = [
  'Hello! 你好呀！我是大号姜饼人，带着小伙伴排好队出来向你招手啦～',
  'Hello! 屋里还有大家在围着烘焙、扒窗看雪，还有一只调皮鬼爬上屋顶啦！',
  'Hello! 再双击一下糖霜大门，我们就会排队回到温暖的姜饼屋里哦！'
];
function handleGingerGreeting(isOpen, count) {
  clearTimeout(gingerTimer);
  if (isOpen) {
    playGingerbreadHello();
    gingerBubbleText.textContent = GREETINGS[(count - 1) % GREETINGS.length];
    gingerBubble.classList.remove('hidden');
    gingerTimer = setTimeout(() => gingerBubble.classList.add('hidden'), 5800);
  } else {
    gingerBubble.classList.add('hidden');
    showToast('🍪 大号姜饼人和小伙伴们挥挥手排队回到姜饼屋里啦～');
  }
}
let photosData = loadSavedPhotos();
cabinAndPhotos.rebuildPhotoFrames(photosData);
function loadSavedPhotos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {
    console.warn('Could not read saved photos', err);
  }
  return createDefaultStoryPhotos();
}
function saveAndSyncPhotos() {
  cabinAndPhotos.rebuildPhotoFrames(photosData);
  renderPhotoGrid();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(photosData));
  } catch {
    showToast('⚠️ 照片较多，本次预览已生效（超出浏览器本地存储上限部分不会持久保存）。');
  }
}
function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 900;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', 0.84));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
const photoModal = document.getElementById('photo-modal');
const photoGrid = document.getElementById('photo-grid');
const photoLightbox = document.getElementById('photo-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaptionInput = document.getElementById('lightbox-caption-input');
const lightboxFrameShape = document.getElementById('lightbox-frame-shape');
let activeLightboxIdx = 0;
if (lightboxFrameShape) {
  PHOTO_FRAME_SHAPES.forEach((opt) => {
    const o = document.createElement('option');
    o.value = opt.id;
    o.textContent = opt.label;
    lightboxFrameShape.appendChild(o);
  });
  lightboxFrameShape.addEventListener('change', () => {
    if (photosData[activeLightboxIdx]) {
      photosData[activeLightboxIdx].frameShape = lightboxFrameShape.value;
      saveAndSyncPhotos();
      showToast('✨ 已更新该照片的 3D 立体相框形状！', 2200);
    }
  });
}
function renderPhotoGrid() {
  photoGrid.innerHTML = '';
  photosData.forEach((p, idx) => {
    const card = document.createElement('div');
    card.className = 'photo-item';
    const img = document.createElement('img');
    img.src = p.dataUrl;
    img.alt = p.caption || '圣诞照片';
    card.appendChild(img);
    const input = document.createElement('input');
    input.type = 'text';
    input.value = p.caption || '';
    input.placeholder = '输入照片标题...';
    input.addEventListener('change', () => {
      photosData[idx].caption = input.value;
      saveAndSyncPhotos();
    });
    card.appendChild(input);
    const shapeSel = document.createElement('select');
    shapeSel.className = 'frame-shape-select';
    shapeSel.title = '自选此照片的 3D 立体相框形状';
    PHOTO_FRAME_SHAPES.forEach((opt) => {
      const o = document.createElement('option');
      o.value = opt.id;
      o.textContent = opt.label;
      if ((p.frameShape || 'heart') === opt.id) o.selected = true;
      shapeSel.appendChild(o);
    });
    shapeSel.addEventListener('change', () => {
      photosData[idx].frameShape = shapeSel.value;
      saveAndSyncPhotos();
    });
    card.appendChild(shapeSel);
    const actions = document.createElement('div');
    actions.className = 'photo-item-actions';
    const replaceLabel = document.createElement('label');
    replaceLabel.className = 'mini-btn';
    replaceLabel.textContent = '替换';
    const replaceInput = document.createElement('input');
    replaceInput.type = 'file';
    replaceInput.accept = 'image/*';
    replaceInput.hidden = true;
    replaceInput.addEventListener('change', async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      photosData[idx].dataUrl = await compressImageFile(f);
      saveAndSyncPhotos();
      showToast('🖼️ 已替换照片并同步挂上圣诞树！');
    });
    replaceLabel.appendChild(replaceInput);
    actions.appendChild(replaceLabel);
    if (photosData.length > 1) {
      const delBtn = document.createElement('button');
      delBtn.className = 'mini-btn danger';
      delBtn.textContent = '移除';
      delBtn.addEventListener('click', () => {
        photosData.splice(idx, 1);
        saveAndSyncPhotos();
      });
      actions.appendChild(delBtn);
    }
    card.appendChild(actions);
    photoGrid.appendChild(card);
  });
}
renderPhotoGrid();
btnOpenPhotos.addEventListener('click', () => photoModal.classList.toggle('hidden'));
document.getElementById('photo-close').addEventListener('click', () => photoModal.classList.add('hidden'));
document.getElementById('photo-upload-input').addEventListener('change', async (e) => {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;
  for (const file of files) {
    const dataUrl = await compressImageFile(file);
    const baseName = file.name.replace(/\.[^.]+$/, '');
    photosData.push({
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      caption: baseName || '我的圣诞回忆',
      dataUrl
    });
  }
  e.target.value = '';
  saveAndSyncPhotos();
  showToast(`✨ 已成功添加 ${files.length} 张照片到圣诞树周围！`);
});
document.getElementById('btn-reset-photos').addEventListener('click', () => {
  photosData = createDefaultStoryPhotos();
  saveAndSyncPhotos();
  showToast('🎨 已恢复默认的童话圣诞插画照片墙');
});
function openPhotoLightbox(idx) {
  const item = photosData[idx];
  if (!item) return;
  activeLightboxIdx = idx;
  lightboxImg.src = item.dataUrl;
  lightboxCaptionInput.value = item.caption || '';
  if (lightboxFrameShape) {
    lightboxFrameShape.value = item.frameShape || 'heart';
  }
  photoLightbox.classList.remove('hidden');
}
document.getElementById('lightbox-close').addEventListener('click', () => photoLightbox.classList.add('hidden'));
lightboxCaptionInput.addEventListener('change', () => {
  if (photosData[activeLightboxIdx]) {
    photosData[activeLightboxIdx].caption = lightboxCaptionInput.value;
    saveAndSyncPhotos();
  }
});
document.getElementById('lightbox-replace-input').addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file || !photosData[activeLightboxIdx]) return;
  const dataUrl = await compressImageFile(file);
  photosData[activeLightboxIdx].dataUrl = dataUrl;
  lightboxImg.src = dataUrl;
  e.target.value = '';
  saveAndSyncPhotos();
  showToast('🖼️ 这张照片已更新到圣诞树上了！');
});
const pwWorld = cabinAndPhotos.particleWorld;
const pwArtTitle = document.getElementById('pw-art-title');
const pwExplosionSlider = document.getElementById('pw-explosion-slider');
const btnPwDemo = document.getElementById('btn-pw-demo');
const btnPwTheme = document.getElementById('btn-pw-theme');
const btnPwBg = document.getElementById('btn-pw-bg');
const btnPwWall = document.getElementById('btn-pw-wall');
const btnPwMagic = document.getElementById('btn-pw-magic');
const photoWallOverlay = document.getElementById('photo-wall-overlay');
const photoWallGrid = document.getElementById('photo-wall-grid');
pwExplosionSlider.addEventListener('input', () => {
  pwWorld.setDemoMode(false);
  btnPwDemo.classList.remove('active');
  pwWorld.setTargetExplosion(parseFloat(pwExplosionSlider.value));
});
btnPwDemo.addEventListener('click', () => {
  const next = !pwWorld.getState().demoMode;
  pwWorld.setDemoMode(next);
  btnPwDemo.classList.toggle('active', next);
  showToast(next ? '🎬 圣诞树 2.0 演示模式已开启（星河自动呼吸绽放）' : '🎬 已退出演示模式');
});
btnPwTheme.addEventListener('click', () => {
  const cur = pwWorld.getState().style;
  const next = cur === 'xmas' ? 'cny' : 'xmas';
  pwWorld.setTheme(next);
  pwArtTitle.textContent = next === 'cny' ? '新春快乐 万事如意' : 'Merry Christmas';
  btnPwBg.textContent = next === 'cny' ? '🎨 背景：中国红' : '🎨 背景：深邃';
  showToast(next === 'cny' ? '🧧 已切换至新春红金灯笼粒子主题！' : '🎄 已切换至圣诞星光粒子主题！');
});
const PW_BGS = [
  ['deep', '深邃'],
  ['black', '纯黑'],
  ['warm', '暖冬'],
  ['aurora', '极光'],
  ['china', '中国红']
];
let pwBgIdx = 0;
btnPwBg.addEventListener('click', () => {
  pwBgIdx = (pwBgIdx + 1) % PW_BGS.length;
  const [key, name] = PW_BGS[pwBgIdx];
  pwWorld.setBackground(key);
  btnPwBg.textContent = `🎨 背景：${name}`;
});
btnPwWall.addEventListener('click', () => {
  photoWallGrid.innerHTML = '';
  photosData.forEach((p, idx) => {
    const tile = document.createElement('div');
    tile.className = 'wall-tile';
    tile.style.animationDelay = `${idx * 65}ms`;
    const img = document.createElement('img');
    img.src = p.dataUrl;
    img.alt = p.caption || '圣诞回忆';
    tile.appendChild(img);
    tile.addEventListener('click', () => openPhotoLightbox(idx));
    photoWallGrid.appendChild(tile);
  });
  photoWallOverlay.classList.remove('hidden');
});
document.getElementById('btn-close-wall').addEventListener('click', () => {
  photoWallOverlay.classList.add('hidden');
});
const magicCanvas = document.getElementById('magic-draw-canvas');
const magicCtx = magicCanvas.getContext('2d');
const NEON_COLORS = ['#ff6b6b', '#ffd700', '#69ff47', '#00e5ff', '#ee82ee', '#ff9500', '#ffffff'];
let magicActive = false;
let magicDrawing = false;
let magicColorIdx = 0;
let magicPoints = [];
let magicFireworks = [];
function resizeMagicCanvas() {
  magicCanvas.width = window.innerWidth;
  magicCanvas.height = window.innerHeight;
}
resizeMagicCanvas();
window.addEventListener('resize', resizeMagicCanvas);
function exitMagicCanvas(withFireworks = true) {
  if (!magicActive) return;
  magicActive = false;
  magicDrawing = false;
  btnPwMagic.classList.remove('active');
  if (withFireworks && magicPoints.length > 0) {
    magicFireworks = magicPoints.map((pt) => ({
      x: pt.x,
      y: pt.y,
      vx: (Math.random() - 0.5) * 9,
      vy: (Math.random() - 0.5) * 9 - 3,
      color: pt.color,
      life: 1.0,
      size: 3 + Math.random() * 4
    }));
    magicPoints = [];
    showToast('✨ 魔法画笔化作烟花绽放啦！');
  } else {
    magicPoints = [];
    magicFireworks = [];
    magicCtx.clearRect(0, 0, magicCanvas.width, magicCanvas.height);
    magicCanvas.classList.add('hidden');
  }
}
btnPwMagic.addEventListener('click', () => {
  if (!magicActive) {
    magicActive = true;
    magicPoints = [];
    magicFireworks = [];
    magicCtx.clearRect(0, 0, magicCanvas.width, magicCanvas.height);
    magicCanvas.classList.remove('hidden');
    btnPwMagic.classList.add('active');
    showToast('✨ 魔法画布已开启！用鼠标/手指在屏幕上画霓虹涂鸦，再点一次按钮化作烟花～', 4500);
  } else {
    exitMagicCanvas(true);
  }
});
magicCanvas.addEventListener('pointerdown', (e) => {
  if (!magicActive) return;
  magicDrawing = true;
  magicColorIdx = (magicColorIdx + 1) % NEON_COLORS.length;
  magicCtx.beginPath();
  magicCtx.moveTo(e.clientX, e.clientY);
});
magicCanvas.addEventListener('pointermove', (e) => {
  if (!magicActive || !magicDrawing) return;
  const col = NEON_COLORS[magicColorIdx];
  magicCtx.strokeStyle = col;
  magicCtx.shadowColor = col;
  magicCtx.shadowBlur = 16;
  magicCtx.lineWidth = 5;
  magicCtx.lineCap = 'round';
  magicCtx.lineTo(e.clientX, e.clientY);
  magicCtx.stroke();
  if (Math.random() < 0.35) {
    magicPoints.push({ x: e.clientX, y: e.clientY, color: col });
  }
});
window.addEventListener('pointerup', () => {
  magicDrawing = false;
});
let pwAudioEl = null;
let pwAnalyser = null;
let pwFreqBuf = null;
document.getElementById('pw-music-input').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  if (pwAudioEl) {
    pwAudioEl.pause();
  }
  pwAudioEl = new Audio(url);
  pwAudioEl.loop = true;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (AudioCtx) {
    const actx = new AudioCtx();
    const src = actx.createMediaElementSource(pwAudioEl);
    pwAnalyser = actx.createAnalyser();
    pwAnalyser.fftSize = 256;
    src.connect(pwAnalyser);
    pwAnalyser.connect(actx.destination);
    pwFreqBuf = new Uint8Array(pwAnalyser.frequencyBinCount);
  }
  pwAudioEl.play();
  showToast(`🎵 正在播放「${file.name}」，18,000 颗粒子正随音乐频谱律动！`, 4500);
  e.target.value = '';
});
const btnPwHand = document.getElementById('btn-pw-hand');
const handController = createHandGestureController({
  previewCanvas: document.getElementById('hand-cam-canvas'),
  cursorEl: document.getElementById('hand-star-cursor'),
  cursorLabelEl: document.getElementById('hand-star-label'),
  onStatus: (msg) => showToast(msg, 4800),
  onHandFrame: (info) => {
    if (!info.detected || currentWorld !== 'photoWorld') {
      pwWorld.setHandSteering(false);
      pwWorld.setPhotoHighlight(null, null);
      return null;
    }
    pwWorld.setHandSteering(true, info.vx || 0, info.vy || 0, info.ny || 0, info.gesture || 'OPEN');
    const aimIndex = pwWorld.findClosestPhotoToScreen(
      info.sx,
      info.sy,
      camera,
      window.innerWidth,
      window.innerHeight
    );
    pwWorld.setPhotoHighlight(aimIndex, info.grabbedIndex);
    return {
      aimIndex,
      aimCaption: aimIndex !== null ? photosData[aimIndex]?.caption : ''
    };
  },
  onGrabPhoto: (idx) => {
    const cap = photosData[idx]?.caption || `照片 ${idx + 1}`;
    showToast(`✊ 已抓取「${cap}」！现在张开手掌即可展开查看～`, 3200);
  },
  onReleaseToOpenPhoto: (idx) => {
    openPhotoLightbox(idx);
    const cap = photosData[idx]?.caption || `照片 ${idx + 1}`;
    showToast(`✨ 已展开「${cap}」！（握拳再张开可关闭继续挑选）`, 3600);
  },
  onClosePhoto: () => {
    photoLightbox.classList.add('hidden');
    showToast('🖐️ 已收起照片，继续移动星光捕捉下一张回忆吧！', 2600);
  },
  isPhotoOpen: () => !photoLightbox.classList.contains('hidden')
});
btnPwHand.addEventListener('click', async () => {
  if (handController.isActive()) {
    handController.stop();
    btnPwHand.classList.remove('active');
    showToast('🖐️ 已关闭摄像头手势感应');
  } else {
    const ok = await handController.start();
    btnPwHand.classList.toggle('active', ok);
  }
});
function makeFloatingDraggable(el, handle) {
  if (!el || !handle) return;
  let dragging = false;
  let offX = 0;
  let offY = 0;
  handle.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    dragging = true;
    const rect = el.getBoundingClientRect();
    offX = e.clientX - rect.left;
    offY = e.clientY - rect.top;
    el.style.left = `${rect.left}px`;
    el.style.top = `${rect.top}px`;
    el.style.right = 'auto';
    el.style.bottom = 'auto';
    el.style.transform = 'none';
    handle.setPointerCapture(e.pointerId);
    e.stopPropagation();
  });
  handle.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const maxX = Math.max(8, window.innerWidth - el.offsetWidth - 8);
    const maxY = Math.max(8, window.innerHeight - el.offsetHeight - 8);
    el.style.left = `${THREE.MathUtils.clamp(e.clientX - offX, 8, maxX)}px`;
    el.style.top = `${THREE.MathUtils.clamp(e.clientY - offY, 8, maxY)}px`;
  });
  handle.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    try {
      handle.releasePointerCapture(e.pointerId);
    } catch {
    }
  });
}
const pwStudioBar = document.getElementById('pw-studio-bar');
const pwStudioHeader = document.getElementById('pw-studio-header');
const btnPwMinimize = document.getElementById('btn-pw-minimize');
const btnPwClose = document.getElementById('btn-pw-close');
const btnPwReopen = document.getElementById('btn-pw-reopen');
makeFloatingDraggable(pwStudioBar, pwStudioHeader);
makeFloatingDraggable(document.getElementById('hand-cam-wrap'), document.getElementById('hand-cam-handle'));
if (btnPwMinimize && pwStudioBar) {
  btnPwMinimize.addEventListener('click', () => {
    const min = pwStudioBar.classList.toggle('minimized');
    btnPwMinimize.textContent = min ? '▢' : '─';
  });
}
if (btnPwClose && pwStudioBar && btnPwReopen) {
  btnPwClose.addEventListener('click', () => {
    pwStudioBar.classList.add('hidden');
    btnPwReopen.classList.remove('hidden');
  });
  btnPwReopen.addEventListener('click', () => {
    btnPwReopen.classList.add('hidden');
    pwStudioBar.classList.remove('hidden');
  });
}
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pointerDownPos = { x: 0, y: 0 };
let isDraggingCamera = false;
let lastHoverCheck = 0;
function getActiveRaycastTargets() {
  if (currentWorld === 'snowGlobe') return [treeAndGifts.snowGlobeWorld];
  if (currentWorld === 'cabin') return [cabinAndPhotos.cabinWorld];
  if (currentWorld === 'photoWorld') return [cabinAndPhotos.photoWorld];
  return mainTownGroups;
}
const sceneBuilder = createSceneBuilder({
  scene,
  camera,
  renderer,
  controls,
  getActiveTargets: getActiveRaycastTargets,
  showToast
});
const terrainSculptor = createTerrainSculptor({
  scene,
  camera,
  renderer,
  controls,
  sculptMeshes: townDecor.sculptMeshes || [],
  getGroundableObjects: () => {
    const out = [];
    for (const g of mainTownGroups) {
      g.traverse((o) => {
        if (o.userData && o.userData.editable) out.push(o);
      });
    }
    return out;
  },
  showToast
});
const PRESETS_STORAGE_KEY = 'christmas_town_design_presets_v1';
const btnGlobalSave = document.getElementById('btn-global-save');
const btnOpenPresets = document.getElementById('btn-open-presets');
const presetsModal = document.getElementById('presets-modal');
const btnPresetsClose = document.getElementById('btn-presets-close');
const presetNameInput = document.getElementById('preset-name-input');
const btnPresetSaveNew = document.getElementById('btn-preset-save-new');
const presetCoverFileInput = document.getElementById('preset-cover-file');
const presetsGrid = document.getElementById('presets-grid');
let pendingCoverPresetId = null;
function captureTownThumbnail() {
  try {
    renderer.render(scene, camera);
    const src = renderer.domElement;
    const thumbCanvas = document.createElement('canvas');
    thumbCanvas.width = 320;
    thumbCanvas.height = 180;
    const ctx = thumbCanvas.getContext('2d');
    ctx.drawImage(src, 0, 0, 320, 180);
    return thumbCanvas.toDataURL('image/jpeg', 0.65);
  } catch {
    return '';
  }
}
function loadDesignPresets() {
  try {
    const raw = localStorage.getItem(PRESETS_STORAGE_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return arr;
    }
  } catch {
  }
  return [];
}
function saveDesignPresets(list) {
  try {
    localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(list));
  } catch {
    showToast('⚠️ 浏览器本地存储空间已满，请删除部分旧方案后重试！', 3400);
  }
}
function performGlobalSave(silent = false) {
  sceneBuilder.saveAllNow();
  terrainSculptor.saveTerrainToStorage();
  try {
    localStorage.setItem('christmas_town_sky_mood_v1', String(skyMoodIdx));
  } catch {
  }
  if (!silent) {
    playMagicChime();
    showToast('💾 全局保存成功！已保存当前全部建筑排版、三轴旋转、雪山地形与天色方案！', 3200);
  }
}
function renderPresetsGrid() {
  if (!presetsGrid) return;
  const list = loadDesignPresets();
  presetsGrid.innerHTML = '';
  if (list.length === 0) {
    presetsGrid.innerHTML =
      '<div style="grid-column:1/-1;text-align:center;padding:24px 8px;color:#9cb2d8;font-size:13px;">还没有保存的方案～ 在上方输入名字点击「📷 存为新方案」，即可截取当前小镇画面保存！</div>';
    return;
  }
  list.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'preset-card';
    const img = document.createElement('img');
    img.className = 'preset-thumb';
    img.src = item.thumb || '';
    img.alt = item.name;
    card.appendChild(img);
    const body = document.createElement('div');
    body.className = 'preset-card-body';
    const title = document.createElement('div');
    title.className = 'preset-card-title';
    title.textContent = item.name;
    const meta = document.createElement('div');
    meta.className = 'preset-card-meta';
    const skyLabel = SKY_MOODS[item.skyMoodIdx || 0]?.label || '✨ 默认天色';
    meta.textContent = `${skyLabel} · ${item.updatedAt || ''}`;
    const actions = document.createElement('div');
    actions.className = 'preset-card-actions';
    const btnApply = document.createElement('button');
    btnApply.className = 'apply-btn';
    btnApply.textContent = '✨ 应用';
    btnApply.addEventListener('click', () => {
      sceneBuilder.importLayoutData(item.layout || {});
      terrainSculptor.importTerrainData(item.terrain || null);
      if (typeof item.skyMoodIdx === 'number') applySkyMood(item.skyMoodIdx);
      playMagicChime();
      showToast(`✨ 已切换至方案「${item.name}」！`, 2600);
    });
    const btnRename = document.createElement('button');
    btnRename.textContent = '✏️ 改名';
    btnRename.addEventListener('click', () => {
      const next = window.prompt('请输入新的方案名称：', item.name);
      if (next && next.trim()) {
        const all = loadDesignPresets();
        const found = all.find((x) => x.id === item.id);
        if (found) {
          found.name = next.trim().slice(0, 28);
          saveDesignPresets(all);
          renderPresetsGrid();
        }
      }
    });
    const btnCover = document.createElement('button');
    btnCover.textContent = '🖼️ 换图';
    btnCover.addEventListener('click', () => {
      pendingCoverPresetId = item.id;
      if (presetCoverFileInput) presetCoverFileInput.click();
    });
    const btnUpdate = document.createElement('button');
    btnUpdate.textContent = '💾 更新';
    btnUpdate.title = '用当前小镇排版、地形与画面覆盖此方案';
    btnUpdate.addEventListener('click', () => {
      const all = loadDesignPresets();
      const found = all.find((x) => x.id === item.id);
      if (found) {
        found.layout = sceneBuilder.exportLayoutData();
        found.terrain = terrainSculptor.exportTerrainData();
        found.skyMoodIdx = skyMoodIdx;
        found.thumb = captureTownThumbnail() || found.thumb;
        found.updatedAt = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
        saveDesignPresets(all);
        performGlobalSave(true);
        renderPresetsGrid();
        showToast(`💾 已用当前画面与排版更新方案「${found.name}」！`, 2600);
      }
    });
    const btnDel = document.createElement('button');
    btnDel.className = 'del-btn';
    btnDel.textContent = '🗑️';
    btnDel.title = '删除方案';
    btnDel.addEventListener('click', () => {
      const all = loadDesignPresets().filter((x) => x.id !== item.id);
      saveDesignPresets(all);
      renderPresetsGrid();
      showToast(`🗑️ 已删除方案「${item.name}」`, 1800);
    });
    actions.append(btnApply, btnRename, btnCover, btnUpdate, btnDel);
    body.append(title, meta, actions);
    card.appendChild(body);
    presetsGrid.appendChild(card);
  });
}
if (btnGlobalSave) {
  btnGlobalSave.addEventListener('click', () => performGlobalSave(false));
}
if (btnOpenPresets && presetsModal) {
  btnOpenPresets.addEventListener('click', () => {
    const willOpen = presetsModal.classList.contains('hidden');
    presetsModal.classList.toggle('hidden', !willOpen);
    if (willOpen) renderPresetsGrid();
  });
}
if (btnPresetsClose && presetsModal) {
  btnPresetsClose.addEventListener('click', () => presetsModal.classList.add('hidden'));
}
if (btnPresetSaveNew) {
  btnPresetSaveNew.addEventListener('click', () => {
    const all = loadDesignPresets();
    const rawName = (presetNameInput?.value || '').trim();
    const name = rawName || `圣诞小镇方案 #${all.length + 1}`;
    const thumb = captureTownThumbnail();
    const entry = {
      id: `preset_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name,
      thumb,
      skyMoodIdx,
      layout: sceneBuilder.exportLayoutData(),
      terrain: terrainSculptor.exportTerrainData(),
      updatedAt: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    };
    all.unshift(entry);
    saveDesignPresets(all);
    performGlobalSave(true);
    if (presetNameInput) presetNameInput.value = '';
    renderPresetsGrid();
    playMagicChime();
    showToast(`📷 已保存新方案「${name}」（含当前3D画面、建筑排版、雪山地形与天色）！`, 3400);
  });
}
if (presetCoverFileInput) {
  presetCoverFileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file || !pendingCoverPresetId) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = 320;
        c.height = 180;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, 320, 180);
        const dataUrl = c.toDataURL('image/jpeg', 0.72);
        const all = loadDesignPresets();
        const found = all.find((x) => x.id === pendingCoverPresetId);
        if (found) {
          found.thumb = dataUrl;
          saveDesignPresets(all);
          renderPresetsGrid();
          showToast(`🖼️ 已更换方案「${found.name}」的封面画面！`, 2200);
        }
        pendingCoverPresetId = null;
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });
}
const btnTrainFpv = document.getElementById('btn-train-fpv');
let trainFpvActive = false;
const _trainCabPos = new THREE.Vector3();
const _trainCabLook = new THREE.Vector3();
function setTrainFpvMode(on) {
  trainFpvActive = Boolean(on);
  if (btnTrainFpv) {
    btnTrainFpv.textContent = trainFpvActive ? '🔙 离开火车第一人称' : '🚂 第一人称乘小火车';
    btnTrainFpv.classList.toggle('active', trainFpvActive);
  }
  if (trainFpvActive) {
    if (!treeAndGifts.trainState.active) {
      treeAndGifts.launchSnowGlobeTrain(() => {
        setTrainFpvMode(false);
        showToast('⭐ 呜呜——童话圣诞小火车已载着你抵达树顶星光啦！', 4200);
      });
    }
    showToast('🚂 已进入小火车驾驶舱第一人称内置视角，沿金色星光轨道盘旋驶向树顶星星！', 4500);
  } else if (currentWorld === 'snowGlobe' && !thirdPerson.isActive()) {
    applyWorldImmediate('snowGlobe');
  }
}
if (btnTrainFpv) {
  btnTrainFpv.addEventListener('click', () => {
    if (currentWorld !== 'snowGlobe') return;
    setTrainFpvMode(!trainFpvActive);
  });
}
function getThirdPersonInteractionZones(worldKey) {
  if (worldKey === 'cabin') {
    return [
      { id: 'cabinTree', x: -4.2, z: -179.4, radius: 3.1, shortName: '小屋圣诞树', label: '🖼️ 轻触圣诞树进入照片小世界' },
      { id: 'cabinExit', x: 0, z: -173.4, radius: 2.8, shortName: '小屋大门', label: '🚪 拉开大门回到圣诞小镇', walkInto: { x: 0, z: -172.9 } }
    ];
  }
  if (worldKey === 'snowGlobe') {
    return [
      { id: 'sgTrain', x: 160, z: 3.2, radius: 3.8, shortName: '童话圣诞小火车', label: '🚂 登上小火车（第一人称驾驶舱视角）' },
      { id: 'sgStar', x: 160, z: -3.2, radius: 3.6, shortName: '树顶星光舞台', label: '⭐ 唤出三灵演绎圣诞故事' }
    ];
  }
  if (worldKey === 'photoWorld') return [];
  return [
    { id: 'cabinDoor', x: -5.4, z: 0.7, radius: 3.2, shortName: '温暖小屋大门', label: '🚪 拉开温暖小屋大门走进去', walkInto: { x: -6.2, z: -0.6 } },
    { id: 'gingerDoor', x: 5.5, z: 4.3, radius: 3.4, shortName: '姜饼屋大门', label: '🍪 敲响姜饼屋大门与姜饼人打招呼' },
    { id: 'giftSnowGlobe', x: 0.2, z: 1.0, radius: 3.2, shortName: '树下魔法水晶球', label: '🔮 轻触水晶球进入雪夜驯鹿世界' },
    { id: 'carolBook', x: -5.2, z: 4.0, radius: 3.0, shortName: '圣诞颂歌故事书', label: '📖 翻开故事书观看童话演绎' },
    { id: 'nutcracker', x: 0.2, z: 5.8, radius: 2.8, shortName: '胡桃夹子乐队', label: '🎺 邀请胡桃夹子乐队绕镇游行演奏' },
    { id: 'centerClock', x: 0.2, z: -11.2, radius: 3.8, shortName: '中央斜钟楼', label: '🕰️ 拉响中央斜钟楼报点演出' },
    { id: 'gothicClock', x: 12.2, z: -7.8, radius: 4.2, shortName: '哥特钟楼教堂', label: '⛪ 触发哥特教堂姜饼屋报点' },
    { id: 'fairyLampShow', x: -2.5, z: 4.4, radius: 2.8, shortName: '精灵树屋路灯与缆车站', label: '🚡 唤醒路灯小动物跳花环·走钢丝·坐缆车到小镇玩·拐杖糖滑轨！' },
    { id: 'fairyLampShow', x: 3.1, z: 4.6, radius: 2.6, shortName: '精灵树屋路灯', label: '🏮 唤醒路灯小动物跳花环·走钢丝·坐缆车·拐杖糖滑轨！' },
    { id: 'fairyLampShow', x: -8.4, z: 4.4, radius: 2.8, shortName: '70号动物缆车始发站', label: '🚡 呼唤小兔子坐上70号吊椅缆车到小镇雪地玩耍！' },
    { id: 'fairyLampShow', x: -5.5, z: 4.4, radius: 2.8, shortName: '70号小动物高空缆车', label: '🚡 呼唤小兔子乘坐70号吊椅缆车到小镇广场玩耍！' },
    { id: 'fairyLampShow', x: 8.5, z: 5.1, radius: 2.6, shortName: '姜饼人滑轨路灯', label: '🍪 看姜饼人挂拐杖糖滑轨去邻居家串门！' },
    { id: 'fairyLampShow', x: 1.6, z: 9.2, radius: 2.8, shortName: '71号前广场动物缆车站', label: '🚡 呼唤糯米兔坐上71号吊椅缆车到小镇雪地玩耍！' }
  ];
}
function executeThirdPersonInteraction(zone, phase) {
  if (zone.id === 'cabinDoor') {
    if (phase === 'prepare') {
      playDoorOpenSound();
      cabinAndPhotos.openExteriorDoor();
    } else enterWorld('cabin');
    return;
  }
  if (zone.id === 'cabinExit') {
    if (phase === 'prepare') playDoorOpenSound();
    if (phase === 'commit') enterWorld('town');
    return;
  }
  if (phase !== 'commit') return;
  switch (zone.id) {
    case 'gingerDoor':
      playDoorOpenSound();
      gingerbreadHouse.toggleDoorAndGreet(handleGingerGreeting);
      break;
    case 'giftSnowGlobe':
      playGiftUnwrapSound();
      treeAndGifts.openGift('snowGlobe');
      enterWorld('snowGlobe');
      break;
    case 'carolBook':
      launchBookStagePlay();
      break;
    case 'nutcracker':
      if (!townDecor.paradeState.active) {
        const dur = marchingBandAudio.playParadeMedley() || PARADE_DURATION_SEC;
        townDecor.startParade(dur, () => showToast('🎵 曲终归位！胡桃夹子乐队完成了绕镇巡游～'));
      }
      break;
    case 'centerClock':
      if (europeanStreet.triggerClockChime()) playClockTowerChime();
      break;
    case 'gothicClock':
      if (europeanStreet.triggerGothicChurchChime()) playClockTowerChime();
      break;
    case 'fairyLampShow':
      playMagicChime();
      showToast(townDecor.fairyLampVillage.triggerLampShow(), 6500);
      break;
    case 'cabinTree':
      enterWorld('photoWorld');
      break;
    case 'sgTrain':
      setTrainFpvMode(true);
      break;
    case 'sgStar':
      launchSnowGlobeStarPlay();
      break;
    default:
      break;
  }
}
const thirdPerson = createThirdPersonController({
  scene,
  camera,
  renderer,
  controls,
  getCurrentWorld: () => currentWorld,
  getInteractionZones: getThirdPersonInteractionZones,
  onExecuteInteraction: executeThirdPersonInteraction,
  onFlashTransition: (onPeak) => {
    runGoldenFlashTransition(() => {
      onPeak();
      if (!thirdPerson.isActive()) {
        applyWorldImmediate(currentWorld);
      }
    });
  },
  showToast
});
const umbrellaSnow = createUmbrellaSnowOverlay({
  onPlayChime: playMagicChime,
  onPlaySantaSleigh: playSantaReindeerHoHoHo,
  onShowToast: showToast
});
const hoverCache = new Map();
function getInteractiveRaycastMeshes(worldKey) {
  if (worldKey === 'photoWorld') return [cabinAndPhotos.photoWorld];
  let list = hoverCache.get(worldKey);
  if (!list) {
    list = [];
    const roots = getActiveRaycastTargets();
    for (const r of roots) {
      r.traverse((obj) => {
        if (obj.isMesh && obj.userData?.interact) list.push(obj);
      });
    }
    hoverCache.set(worldKey, list);
  }
  return list;
}
function getHitResult(clientX, clientY, hoverOnly = false) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
  raycaster.setFromCamera(pointer, camera);
  const targets = hoverOnly ? getInteractiveRaycastMeshes(currentWorld) : getActiveRaycastTargets();
  const hits = raycaster.intersectObjects(targets, !hoverOnly || currentWorld === 'photoWorld');
  for (const hit of hits) {
    if (hit.object.userData?.interact) {
      return { interact: hit.object.userData.interact, object: hit.object };
    }
  }
  return null;
}
function getHitMeta(clientX, clientY, hoverOnly = false) {
  return getHitResult(clientX, clientY, hoverOnly)?.interact || null;
}
const scrollOverlay = document.getElementById('photo-scroll-overlay');
const scrollLetterInput = document.getElementById('scroll-letter-input');
const scrollColorPicker = document.getElementById('scroll-color-picker');
const scrollFontSelect = document.getElementById('scroll-font-select');
const scrollWeightSelect = document.getElementById('scroll-weight-select');
const btnScrollItalic = document.getElementById('btn-scroll-italic');
const btnScrollClose = document.getElementById('btn-scroll-close');
let activeScrollIdx = -1;
function applyScrollStyleToTextarea(st) {
  if (!scrollLetterInput) return;
  const s = st || {};
  scrollLetterInput.style.color = s.color || '#4a2818';
  scrollLetterInput.style.fontFamily = s.fontFamily || "'KaiTi', 'STKaiti', 'BiauKai', serif";
  scrollLetterInput.style.fontWeight = s.fontWeight || '400';
  scrollLetterInput.style.fontStyle = s.italic ? 'italic' : 'normal';
}
function saveScrollLetterEdits() {
  const item = photosData[activeScrollIdx];
  if (!item) return;
  item.letterText = scrollLetterInput.value;
  item.letterStyle = {
    color: scrollColorPicker.value,
    fontFamily: scrollFontSelect.value,
    fontWeight: scrollWeightSelect.value,
    italic: btnScrollItalic.classList.contains('active')
  };
  applyScrollStyleToTextarea(item.letterStyle);
  pwWorld.refreshScrollTexture(item);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(photosData));
  } catch {
  }
}
function openScrollOverlayForPhoto(idx) {
  const item = photosData[idx];
  if (!item || !scrollOverlay) return;
  activeScrollIdx = idx;
  const st = item.letterStyle || {};
  scrollLetterInput.value =
    item.letterText !== undefined
      ? item.letterText
      : `${item.caption || '圣诞快乐'}\n\n愿这束冬日星光，永远珍藏我们最温暖的回忆 ✦`;
  scrollColorPicker.value = st.color || '#4a2818';
  scrollFontSelect.value = st.fontFamily || "'KaiTi', 'STKaiti', 'BiauKai', serif";
  scrollWeightSelect.value = st.fontWeight || '400';
  btnScrollItalic.classList.toggle('active', Boolean(st.italic));
  applyScrollStyleToTextarea(st);
  scrollOverlay.classList.remove('hidden', 'closing');
}
function hideScrollOverlayAnimated() {
  if (!scrollOverlay || scrollOverlay.classList.contains('hidden')) return;
  scrollOverlay.classList.add('closing');
  setTimeout(() => {
    scrollOverlay.classList.add('hidden');
    scrollOverlay.classList.remove('closing');
  }, 340);
}
if (scrollLetterInput) scrollLetterInput.addEventListener('input', saveScrollLetterEdits);
if (scrollColorPicker) scrollColorPicker.addEventListener('input', saveScrollLetterEdits);
if (scrollFontSelect) scrollFontSelect.addEventListener('change', saveScrollLetterEdits);
if (scrollWeightSelect) scrollWeightSelect.addEventListener('change', saveScrollLetterEdits);
if (btnScrollItalic) {
  btnScrollItalic.addEventListener('click', () => {
    btnScrollItalic.classList.toggle('active');
    saveScrollLetterEdits();
  });
}
if (btnScrollClose) {
  btnScrollClose.addEventListener('click', () => {
    hideScrollOverlayAnimated();
  });
}
const lpRing = document.getElementById('longpress-ring');
const lpArc = document.getElementById('lp-arc');
const lpLabel = lpRing ? lpRing.querySelector('.lp-label') : null;
const LP_CIRC = 163.36;
let lpTimerRaf = null;
let lpStartTs = 0;
let lpDurationMs = 2000;
let lpMode = 'photo';
let lpTargetIdx = -1;
let lpStartPos = { x: 0, y: 0 };
let suppressNextClick = false;
function cancelLongPress() {
  if (lpTimerRaf) cancelAnimationFrame(lpTimerRaf);
  lpTimerRaf = null;
  lpTargetIdx = -1;
  if (lpRing) lpRing.classList.add('hidden');
  if (lpArc) lpArc.style.strokeDashoffset = `${LP_CIRC}`;
}
function startLongPressWatch(mode, targetIdx, clientX, clientY) {
  cancelLongPress();
  lpMode = mode;
  lpDurationMs = mode === 'fairyLampAll' ? 750 : mode === 'scroll' ? 1000 : 2000;
  lpTargetIdx = targetIdx;
  lpStartTs = performance.now();
  lpStartPos = { x: clientX, y: clientY };
  if (lpLabel) lpLabel.textContent = mode === 'fairyLampAll' ? '全开' : mode === 'scroll' ? '编辑' : '原图';
  if (lpRing) {
    lpRing.style.left = `${clientX}px`;
    lpRing.style.top = `${clientY}px`;
    lpRing.classList.remove('hidden');
  }
  const tick = () => {
    if (lpTargetIdx < 0) return;
    const elapsedMs = performance.now() - lpStartTs;
    const frac = Math.min(1, elapsedMs / lpDurationMs);
    if (lpArc) lpArc.style.strokeDashoffset = `${LP_CIRC * (1 - frac)}`;
    if (frac >= 1) {
      const idx = lpTargetIdx;
      const doneMode = lpMode;
      cancelLongPress();
      suppressNextClick = true;
      if (doneMode === 'fairyLampAll') {
        playMagicChime();
        const msg = townDecor.fairyLampVillage.triggerLampShow();
        showToast(msg, 6500);
      } else if (doneMode === 'scroll') {
        playScrollUnfurlSound();
        openScrollOverlayForPhoto(idx);
      } else {
        playPhotoFlyInSound();
        openPhotoLightbox(idx);
      }
      return;
    }
    lpTimerRaf = requestAnimationFrame(tick);
  };
  lpTimerRaf = requestAnimationFrame(tick);
}
renderer.domElement.addEventListener('pointerdown', (e) => {
  pointerDownPos = { x: e.clientX, y: e.clientY };
  tooltipEl.classList.add('hidden');
  if (worldUnlocked && currentWorld === 'town' && terrainSculptor.handlePointerDown(e)) {
    isDraggingCamera = false;
    return;
  }
  if (worldUnlocked && sceneBuilder.handlePointerDown(e)) {
    isDraggingCamera = false;
    return;
  }
  if (
    worldUnlocked &&
    currentWorld === 'town' &&
    !sceneBuilder.isEnabled() &&
    !terrainSculptor.isEnabled() &&
    !umbrellaSnow.isOpen()
  ) {
    const hitMeta = getHitMeta(e.clientX, e.clientY);
    if (hitMeta && (hitMeta.type === 'fairyLamp' || hitMeta.type === 'animalChairlift')) {
      startLongPressWatch('fairyLampAll', hitMeta.lampIndex ?? 0, e.clientX, e.clientY);
    }
  }
  if (worldUnlocked && currentWorld === 'photoWorld' && !sceneBuilder.isEnabled()) {
    const st = pwWorld.getInspectState();
    if (st.mode !== 'orbit') {
      const hitMeta = getHitMeta(e.clientX, e.clientY);
      if (hitMeta && hitMeta.type === 'photoFrame') {
        startLongPressWatch('photo', hitMeta.photoIndex, e.clientX, e.clientY);
      } else if (hitMeta && hitMeta.type === 'scroll3D' && st.mode === 'scrollOpen') {
        startLongPressWatch('scroll', st.idx, e.clientX, e.clientY);
      }
    }
  }
  isDraggingCamera = true;
});
window.addEventListener('pointermove', (e) => {
  if (lpTargetIdx >= 0 && Math.hypot(e.clientX - lpStartPos.x, e.clientY - lpStartPos.y) > 14) {
    cancelLongPress();
  }
  if (terrainSculptor.isEnabled() && currentWorld === 'town') {
    terrainSculptor.handlePointerMove(e);
  }
  if (sceneBuilder.isDragging()) {
    sceneBuilder.handlePointerMove(e);
  }
});
window.addEventListener('pointerup', () => {
  cancelLongPress();
  if (terrainSculptor.isSculpting()) {
    terrainSculptor.handlePointerUp();
  }
  if (sceneBuilder.isDragging()) {
    sceneBuilder.handlePointerUp();
  }
  isDraggingCamera = false;
});
const lastCamPosForHover = new THREE.Vector3();
let cameraIsMoving = false;
renderer.domElement.addEventListener('pointermove', (e) => {
  if (!worldUnlocked || isDraggingCamera || cameraIsMoving || e.buttons !== 0 || sceneBuilder.isEnabled()) return;
  const now = performance.now();
  if (now - lastHoverCheck < 150) return;
  lastHoverCheck = now;
  const meta = getHitMeta(e.clientX, e.clientY, true);
  if (meta && meta.label) {
    renderer.domElement.style.cursor = 'pointer';
    tooltipEl.textContent = meta.label;
    tooltipEl.style.left = `${e.clientX}px`;
    tooltipEl.style.top = `${e.clientY}px`;
    tooltipEl.classList.remove('hidden');
  } else {
    renderer.domElement.style.cursor = 'grab';
    tooltipEl.classList.add('hidden');
  }
});
renderer.domElement.addEventListener('click', (e) => {
  if (!worldUnlocked || sceneBuilder.isEnabled()) return;
  if (suppressNextClick) {
    suppressNextClick = false;
    return;
  }
  const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (dist > 6) return;
  const meta = getHitMeta(e.clientX, e.clientY);
  if (!meta) {
    if (currentWorld === 'photoWorld') {
      const st = pwWorld.getInspectState();
      if (st.mode !== 'orbit') {
        if (st.mode === 'scrollOpen' || st.mode === 'scrollOpening') {
          playScrollCloseSound();
          hideScrollOverlayAnimated();
        }
        playPhotoReturnSound();
        pwWorld.returnPhotoToTree();
      }
    }
    return;
  }
  switch (meta.type) {
    case 'gingerbreadDoor':
      if (!gingerbreadHouse.state.doorOpen) {
        showToast('🍪 提示：请【双击】姜饼屋大门，三个小姜饼人就会排成一排出来向你打招呼哦！');
      } else {
        showToast('🍪 提示：再【双击】一下大门，三个小姜饼人就会排队回去～');
      }
      break;
    case 'gingerbreadGreeter':
      gingerbreadHouse.waveNow(handleGingerGreeting);
      break;
    case 'giftBox': {
      playGiftUnwrapSound();
      treeAndGifts.openGift(meta.giftId);
      if (meta.giftId === 'snowGlobe') {
        showToast('🔮 拆出魔法水晶球啦！再【双击】水晶球两下就能放大进入雪夜驯鹿世界！', 4800);
      } else if (meta.giftId === 'stockings') {
        showToast('🧦 拆出了一双暖暖的针织圣诞袜！里面还藏着拐杖糖呢～', 4200);
      } else if (meta.giftId === 'gingerRack') {
        showToast('🍪 拆出了一个小姜饼人挂架！四只小姜饼人正轻轻晃动着～', 4200);
      }
      break;
    }
    case 'snowGlobe':
      showToast('🔮 提示：【双击两下】水晶球，进入里面的雪夜驯鹿世界！');
      break;
    case 'santaSleigh': {
      const count = treeAndGifts.dropGiftFromSleigh();
      showToast(`🎁 圣诞老人从雪橇抛下了一个小礼盒！雪地上当前共有 ${count} / 10 个礼盒`);
      break;
    }
    case 'snowGlobeStar':
      showToast('⭐ 提示：【双击两下】树顶星星，过去、现在、未来之灵就会出来演故事！');
      break;
    case 'snowGlobeTreeBody':
      showToast('🚂 提示：【双击两下】圣诞树树体，就会打开树干隐藏小门放出童话小火车哦！');
      break;
    case 'carolBook':
      enterWorld('carolStage');
      launchBookStagePlay();
      break;
    case 'carolCharacter':
      openCarolBioModal(meta.characterId);
      break;
    case 'cozyCabin':
      showToast('🏡 两种进入方式：【双击大门】直接推门进屋，或【双击屋顶大烟囱】跟随圣诞老人一起钻进大空间！', 4800);
      break;
    case 'cozyCabinDoor':
      showToast('🚪 提示：【双击两下】温暖小屋大门，直接推门进入宽敞的大空间客厅！', 4200);
      break;
    case 'cozyCabinChimney':
      showToast('🎅 提示：【双击两下】屋顶大烟囱，跟随圣诞老人一起跳进烟囱进入温暖小屋！', 4200);
      break;
    case 'cabinTree':
      enterWorld('photoWorld');
      showToast('🖼️ 已进入圣诞树照片小世界！点击任意照片或右下角「自定义照片」上传你的图片～', 4800);
      break;
    case 'photoFrame': {
      const st = pwWorld.getInspectState();
      if (st.mode === 'orbit' || st.idx !== meta.photoIndex) {
        hideScrollOverlayAnimated();
        playPhotoFlyInSound();
        pwWorld.inspectPhoto(meta.photoIndex, camera);
      }
      break;
    }
    case 'scroll3DClose': {
      playScrollCloseSound();
      hideScrollOverlayAnimated();
      pwWorld.closeScrollLetter();
      break;
    }
    case 'scroll3D': {
      showToast('🖋️ 长按卷轴中心 1 秒即可打开文字排版编辑器，点击右上角 ✕ 收起卷轴～', 3200);
      break;
    }
    case 'nutcrackerBand': {
      if (townDecor.paradeState.active) {
        showToast('🎺 胡桃夹子乐队正在绕镇巡游演奏中，请欣赏他们的圣诞进行曲～');
        break;
      }
      const dur = marchingBandAudio.playParadeMedley() || PARADE_DURATION_SEC;
      townDecor.startParade(dur, () => {
        showToast('🎵 曲终归位！胡桃夹子乐队完成了绕镇圣诞巡游演奏～');
      });
      showToast('🥁 胡桃夹子四人乐队开始列队绕镇游行并演奏《铃儿响叮当》圣诞组曲！', 5200);
      break;
    }
    case 'clockTowerChime':
      if (europeanStreet.triggerClockChime()) {
        playClockTowerChime();
        showToast('🕰️ 铛——中央斜钟楼报点啦！顶层双开门缓缓打开，小男孩和小女孩正推着烘焙桌出来一起做姜饼人呢！', 5600);
      } else {
        showToast('🕰️ 中央斜钟楼正在报点演出中，等本次报点结束关门后才可以再次触发哦～', 2800);
      }
      break;
    case 'gothicChurchChime':
      if (europeanStreet.triggerGothicChurchChime()) {
        playClockTowerChime();
        showToast('⛪ 铛——右侧高大钟楼教堂报点啦！绿铜双门打开，小男孩和小女孩正出来一起搭建姜饼屋呢！', 5600);
      } else {
        showToast('⛪ 钟楼教堂正在报点搭建姜饼屋中，等本次报点结束关门后才可以再次触发哦～', 2800);
      }
      break;
    case 'animalChairlift': {
      playMagicChime();
      const msg = townDecor.fairyLampVillage.triggerSingleLamp(meta.lampIndex ?? 2);
      showToast(msg, 6500);
      break;
    }
    case 'fairyLamp':
      showToast('🏮 【双击】这一盏路灯单独唤醒它里面的小动物；【长按】任意路灯可让全部小动物一起出来开派对！', 4600);
      break;
    case 'townChristmasTree':
      showToast('🎄 提示：【双击】这颗大圣诞树，打开「圣诞小镇剪影伞」页面（再双击伞面，小镇灯光就会变成落雪哦！）', 4800);
      break;
    case 'decorToast':
      showToast(meta.message);
      break;
    default:
      break;
  }
});
let lastTapTime = 0;
let lastTapPos = { x: 0, y: 0 };
function handleDoubleAction(clientX, clientY) {
  if (!worldUnlocked || umbrellaSnow.isOpen()) return;
  const meta = getHitMeta(clientX, clientY);
  if (currentWorld === 'snowGlobe') {
    if (meta && meta.type === 'snowGlobeStar') {
      launchSnowGlobeStarPlay();
      return;
    }
    if (meta && meta.type === 'snowGlobeTreeBody') {
      treeAndGifts.launchSnowGlobeTrain(() => {
        showToast('⭐ 呜呜——五节童话圣诞小火车已成功驶入树顶星星里面啦！');
      });
      showToast('🚂 树干隐藏小门开启！童话圣诞小火车正沿金色星光轨道盘旋驶向树顶星星～', 5200);
      return;
    }
    enterWorld('town');
    showToast('✨ 已退出水晶球世界，回到圣诞小镇！');
    return;
  }
  if (carouselFpvActive === 'town' && currentWorld === 'town') {
    townDecor.townCarousel.cycleStage();
    carouselFpvActive = null;
    playMagicChime();
    flyCameraTo(_carouselSavedCamPos, _carouselSavedTarget, 1.35);
    showToast('🎠 已退出旋转木马第一视角，欢迎随时再来乘坐～');
    return;
  }
  if (carouselFpvActive === 'cabin' && currentWorld === 'cabin') {
    cabinAndPhotos.cabinCarousel.cycleStage();
    carouselFpvActive = null;
    playMagicChime();
    flyCameraTo(_carouselSavedCamPos, _carouselSavedTarget, 1.35);
    showToast('🎠 已退出迷你旋转木马第一视角，回到温暖小屋～');
    return;
  }
  if (!meta) return;
  if (meta.type === 'townChristmasTree') {
    playMagicChime();
    umbrellaSnow.open();
    return;
  }
  if (meta.type === 'santaMoonSleigh') {
    playSantaReindeerHoHoHo();
    townDecor.alpineBackdrop.triggerSleighGreet();
    showToast('🦌 驯鹿发出欢快鸣叫！🎅 圣诞老人乘雪橇掠过圆月大笑：“吼——吼——吼—— Merry Christmas!”', 5600);
    return;
  }
  if (meta.type === 'fairyLamp' || meta.type === 'animalChairlift') {
    playMagicChime();
    const msg = townDecor.fairyLampVillage.triggerSingleLamp(meta.lampIndex ?? 0);
    showToast(msg, 6500);
    return;
  }
  if (meta.type === 'townCarousel') {
    const st = townDecor.townCarousel.cycleStage();
    playMagicChime();
    if (st === 1) {
      showToast('🎠 旋转木马欢快转起来啦！圣诞老人和姜饼人已经骑上木马玩耍，再次双击即可第一视角坐上去！', 5200);
    } else if (st === 2) {
      _carouselSavedCamPos.copy(camera.position);
      _carouselSavedTarget.copy(controls.target);
      camTransition = null;
      carouselFpvActive = 'town';
      showToast('🎠 已坐上小镇旋转木马（第一视角）！再次双击任意处即可退出～', 5200);
    } else {
      carouselFpvActive = null;
      flyCameraTo(_carouselSavedCamPos, _carouselSavedTarget, 1.35);
      showToast('🎠 已退出旋转木马第一视角！');
    }
    return;
  }
  if (meta.type === 'cabinCarousel') {
    const st = cabinAndPhotos.cabinCarousel.cycleStage();
    playMagicChime();
    if (st === 1) {
      showToast('🎠 温暖小屋迷你旋转木马转起来啦！小松鼠、小熊、小兔子和姜饼人来玩了，再次双击即可第一视角坐上去！', 5200);
    } else if (st === 2) {
      _carouselSavedCamPos.copy(camera.position);
      _carouselSavedTarget.copy(controls.target);
      camTransition = null;
      carouselFpvActive = 'cabin';
      showToast('🎠 已坐上迷你旋转木马（第一视角）！再次双击任意处即可退出～', 5200);
    } else {
      carouselFpvActive = null;
      flyCameraTo(_carouselSavedCamPos, _carouselSavedTarget, 1.35);
      showToast('🎠 已退出迷你旋转木马第一视角！');
    }
    return;
  }
  if (currentWorld === 'photoWorld' && meta.type === 'photoFrame') {
    const st = pwWorld.getInspectState();
    if (st.mode === 'center' && st.idx === meta.photoIndex) {
      playGoldenBurstSound();
      playScrollUnfurlSound();
      pwWorld.openScrollLetter();
    }
    return;
  }
  if (meta.type === 'gingerbreadDoor') {
    playDoorOpenSound();
    gingerbreadHouse.toggleDoorAndGreet(handleGingerGreeting);
  } else if (meta.type === 'cozyCabinChimney') {
    enterCabinViaChimneyWithSanta();
  } else if (meta.type === 'cozyCabinDoor' || meta.type === 'cozyCabin') {
    enterCabinViaDoor();
  } else if (meta.type === 'snowGlobe' || (meta.type === 'giftBox' && meta.giftId === 'snowGlobe')) {
    treeAndGifts.openGift('snowGlobe');
    enterWorld('snowGlobe');
    showToast('❄️ 欢迎进入水晶球世界！点雪橇掉礼盒，双击树顶星星看三灵演故事，双击别处退出～', 5600);
  }
}
let lastDoubleFireTs = 0;
function fireDoubleActionOnce(clientX, clientY) {
  const now = Date.now();
  if (now - lastDoubleFireTs < 300) return;
  lastDoubleFireTs = now;
  handleDoubleAction(clientX, clientY);
}
renderer.domElement.addEventListener('pointerup', (e) => {
  if (!worldUnlocked || sceneBuilder.isEnabled() || terrainSculptor.isSculpting()) return;
  if (e.button !== undefined && e.button !== 0) return;
  const distDown = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (distDown > 14) return;
  const now = Date.now();
  const distPrev = Math.hypot(e.clientX - lastTapPos.x, e.clientY - lastTapPos.y);
  if (now - lastTapTime < 480 && distPrev < 36) {
    lastTapTime = 0;
    fireDoubleActionOnce(e.clientX, e.clientY);
  } else {
    lastTapTime = now;
    lastTapPos = { x: e.clientX, y: e.clientY };
  }
});
renderer.domElement.addEventListener('dblclick', (e) => {
  if (sceneBuilder.isEnabled()) return;
  fireDoubleActionOnce(e.clientX, e.clientY);
});
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(getOptimalPixelRatio());
  renderer.setSize(window.innerWidth, window.innerHeight);
  if (composer) {
    composer.setSize(window.innerWidth, window.innerHeight);
    if (bloomPass) {
      bloomPass.setSize(
        Math.max(1, Math.floor(window.innerWidth * 0.5)),
        Math.max(1, Math.floor(window.innerHeight * 0.5))
      );
    }
  }
});
const clock = new THREE.Clock();
let lastShadowRefreshTs = 0;
let vsyncStride = 1;
let vsyncSampleCount = 0;
let vsyncIntervalSum = 0;
let lastRafRawTs = 0;
let rafTickCounter = 0;
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    clock.getDelta();
    lastRafRawTs = 0;
  }
});
function animate(nowTs) {
  requestAnimationFrame(animate);
  if (document.hidden) {
    lastRafRawTs = 0;
    return;
  }
  const ts = nowTs || performance.now();
  if (lastRafRawTs > 0 && vsyncSampleCount < 24) {
    const gap = ts - lastRafRawTs;
    if (gap > 2 && gap < 30) {
      vsyncIntervalSum += gap;
      vsyncSampleCount += 1;
      if (vsyncSampleCount === 24) {
        const avgRafMs = vsyncIntervalSum / 24;
        if (avgRafMs < 5.2) vsyncStride = 4; // 240Hz -> exact 60fps
        else if (avgRafMs < 7.2) vsyncStride = 3; // 165Hz -> exact 55fps
        else if (avgRafMs < 10.2) vsyncStride = 2; // 120Hz/144Hz -> exact 60-72fps
        else vsyncStride = 1; // 60Hz/75Hz/90Hz -> native 1:1
      }
    }
  }
  lastRafRawTs = ts;
  rafTickCounter += 1;
  if (vsyncStride > 1 && rafTickCounter % vsyncStride !== 0) {
    return;
  }
  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.getElapsedTime();
  cameraIsMoving = camera.position.distanceToSquared(lastCamPosForHover) > 1e-6;
  lastCamPosForHover.copy(camera.position);
  if (renderer.shadowMap.enabled && ts - lastShadowRefreshTs > 100) {
    const hasMovingShadows =
      townDecor.paradeState.active ||
      townDecor.fairyLampVillage.showState.active ||
      gingerbreadHouse.state.doorOpen ||
      sceneBuilder.isDragging() ||
      thirdPerson.isActive();
    if (hasMovingShadows) {
      renderer.shadowMap.needsUpdate = true;
      lastShadowRefreshTs = ts;
    }
  }
  if (camTransition) {
    const spd = camTransition.speed || 1.45;
    camTransition.progress = Math.min(1, camTransition.progress + dt * spd);
    const t = camTransition.progress;
    const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    if (camTransition.viaPos) {
      const inv = 1 - ease;
      camera.position
        .copy(camTransition.startPos)
        .multiplyScalar(inv * inv)
        .addScaledVector(camTransition.viaPos, 2 * inv * ease)
        .addScaledVector(camTransition.endPos, ease * ease);
    } else {
      camera.position.lerpVectors(camTransition.startPos, camTransition.endPos, ease);
    }
    controls.target.lerpVectors(camTransition.startTarget, camTransition.endTarget, ease);
    if (t >= 1) camTransition = null;
  }
  const tpActive = thirdPerson.isActive();
  const anyFpv = trainFpvActive || Boolean(carouselFpvActive);
  controls.enabled =
    worldUnlocked &&
    !magicActive &&
    !sceneBuilder.isDragging() &&
    !terrainSculptor.isSculpting() &&
    !tpActive &&
    !anyFpv;
  if (!tpActive && !anyFpv) {
    controls.update();
  }
  if (!tpActive && !anyFpv && currentWorld === 'cabin' && cabinCameraMode === 'immersive' && !camTransition) {
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -8.4, 8.4);
    camera.position.y = THREE.MathUtils.clamp(camera.position.y, 1.8, 9.4);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -185.6, -171.9);
    controls.target.x = THREE.MathUtils.clamp(controls.target.x, -7.8, 7.8);
    controls.target.y = THREE.MathUtils.clamp(controls.target.y, 1.6, 8.8);
    controls.target.z = THREE.MathUtils.clamp(controls.target.z, -185.2, -172.3);
  }
  if (carouselFpvActive === 'town' && currentWorld === 'town') {
    if (townDecor.townCarousel.getFirstPersonCameraPose(_carouselFpPos, _carouselFpLook)) {
      camera.position.lerp(_carouselFpPos, Math.min(1, dt * 10));
      controls.target.lerp(_carouselFpLook, Math.min(1, dt * 10));
      camera.lookAt(controls.target);
    }
  } else if (carouselFpvActive === 'cabin' && currentWorld === 'cabin') {
    if (cabinAndPhotos.cabinCarousel.getFirstPersonCameraPose(_carouselFpPos, _carouselFpLook)) {
      camera.position.lerp(_carouselFpPos, Math.min(1, dt * 10));
      controls.target.lerp(_carouselFpLook, Math.min(1, dt * 10));
      camera.lookAt(controls.target);
    }
  } else if (trainFpvActive && currentWorld === 'snowGlobe') {
    if (treeAndGifts.getTrainCabCameraPose(_trainCabPos, _trainCabLook)) {
      camera.position.lerp(_trainCabPos, Math.min(1, dt * 16));
      controls.target.lerp(_trainCabLook, Math.min(1, dt * 16));
      camera.lookAt(controls.target);
    }
  } else if (tpActive) {
    thirdPerson.update(dt, elapsed);
  }
  sceneBuilder.update(dt, elapsed);
  terrainSculptor.update(dt, elapsed);
  if (pwAnalyser && pwFreqBuf && pwAudioEl && !pwAudioEl.paused) {
    pwAnalyser.getByteFrequencyData(pwFreqBuf);
    let sum = 0;
    for (let i = 0; i < 15; i++) sum += pwFreqBuf[i];
    pwWorld.setBeat(sum / (15 * 255));
  }
  if (magicFireworks.length > 0) {
    magicCtx.clearRect(0, 0, magicCanvas.width, magicCanvas.height);
    let alive = 0;
    for (const p of magicFireworks) {
      if (p.life <= 0) continue;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.life -= 0.018;
      if (p.life > 0) {
        alive += 1;
        magicCtx.globalAlpha = p.life;
        magicCtx.fillStyle = p.color;
        magicCtx.shadowColor = p.color;
        magicCtx.shadowBlur = 12;
        magicCtx.beginPath();
        magicCtx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        magicCtx.fill();
      }
    }
    magicCtx.globalAlpha = 1;
    if (alive === 0) {
      magicFireworks = [];
      magicCtx.clearRect(0, 0, magicCanvas.width, magicCanvas.height);
      if (!magicActive) magicCanvas.classList.add('hidden');
    }
  }
  if (currentWorld === 'town' || currentWorld === 'gingerbread' || currentWorld === 'carolStage') {
    townDecor.update(dt, elapsed);
    gingerbreadHouse.update(dt, elapsed);
    treeAndGifts.update(dt, elapsed);
    carolCorner.update(dt, elapsed);
    europeanStreet.update(dt, elapsed);
    cabinAndPhotos.update(dt, elapsed);
  } else if (currentWorld === 'snowGlobe') {
    treeAndGifts.update(dt, elapsed);
  } else {
    cabinAndPhotos.update(dt, elapsed);
  }
  if (useBloom && composer) {
    composer.render();
  } else {
    renderer.render(scene, camera);
  }
}
const loadingEl = document.getElementById('loading-screen');
setTimeout(() => {
  loadingEl.style.opacity = '0';
  setTimeout(() => {
    loadingEl.classList.add('hidden');
    lockNameInput.focus();
  }, 480);
}, 320);
animate();
})();