import * as THREE from 'three';

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return c;
}

export function createGlowSpriteTexture(colorHex = '#ffe29a') {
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

export function createSnowflakeTexture() {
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

export function createGingerbreadTexture() {
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#b96d34';
  ctx.fillRect(0, 0, 256, 256);

  // Baked subtle gradient & spice speckles
  for (let i = 0; i < 2400; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const r = 0.6 + Math.random() * 1.9;
    ctx.fillStyle = Math.random() > 0.45 ? 'rgba(92,46,16,0.22)' : 'rgba(235,175,112,0.22)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle cookie wafer grid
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

export function createCandyStripeTexture(colorA = '#d92f3b', colorB = '#fff9f2') {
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

export function createWoodLogTexture() {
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

export function createKnittedTexture(baseColor = '#c82834', accentColor = '#fff4df') {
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

export function createCobbleSnowTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  // Natural frosty stone-earth base (organic cobblestone look, NOT rigid ceramic tiles!)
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
export function createSparklingSnowTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 512, 512);
  g.addColorStop(0, '#c8daf4');
  g.addColorStop(0.5, '#dde9fa');
  g.addColorStop(1, '#bdd2f0');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Soft powdery snow-ripple shading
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

  // Fine glittering diamond snow-crystal micro-glints (Image 4!)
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

export function createStarrySkyTexture() {
  const c = makeCanvas(1024, 512);
  const ctx = c.getContext('2d');
  // Rich velvety royal-sapphire blue winter night sky matching Image 3's dreamy blue backdrop!
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, '#030d30');
  grad.addColorStop(0.32, '#071b59');
  grad.addColorStop(0.62, '#0d2e82');
  grad.addColorStop(0.84, '#1844a6');
  grad.addColorStop(0.95, '#2b61c4');
  grad.addColorStop(1.0, '#4f82d8');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Soft silvery-cobalt blue-hour winter clouds near the horizon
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

  // Subtle arctic sapphire-cyan blue-hour veil in upper sky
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

  // Crisp twinkling stars & 4-point fairy stars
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
export function createStarSparkleTexture() {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);

  // Soft core halo
  const core = ctx.createRadialGradient(64, 64, 1, 64, 64, 38);
  core.addColorStop(0, 'rgba(255,255,255,1)');
  core.addColorStop(0.35, 'rgba(225,244,255,0.75)');
  core.addColorStop(1, 'rgba(200,230,255,0)');
  ctx.fillStyle = core;
  ctx.fillRect(0, 0, 128, 128);

  // Crisp 4-pointed diamond star spikes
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
export function createPineNeedleTexture() {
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
export function createOrnamentTexture(variant = 0) {
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');

  if (variant === 0) {
    // Velvet crimson with gold filigree bands & snowflakes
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
    // Champagne gold with pearlescent chevron & berries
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
    // Royal midnight blue with golden stars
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
    // Peppermint rose & cream spiral stripes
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
export function createBakerySignTexture(text = 'GINGERBREAD BAKERY') {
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
export function createLatticeIcingRoofTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');

  // Deep cocoa gingerbread base
  ctx.fillStyle = '#5e3119';
  ctx.fillRect(0, 0, 512, 512);

  // Powdered sugar dusting
  for (let i = 0; i < 3200; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    ctx.fillStyle = `rgba(255, 252, 248, ${0.06 + Math.random() * 0.24})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // White diamond icing criss-cross lattice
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

  // Crimson red sugar pearls at lattice intersections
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
export function createScallopedFleurRoofTexture() {
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#9a5d32';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle baked sugar speckles
  for (let i = 0; i < 2500; i++) {
    ctx.fillStyle = Math.random() > 0.45 ? 'rgba(255,248,238,0.18)' : 'rgba(72,38,14,0.18)';
    ctx.fillRect(Math.random() * 512, Math.random() * 512, 2, 2);
  }

  // Scalloped diamond & teardrop petal icing rows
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

      // Diamond arch
      ctx.beginPath();
      ctx.moveTo(cx - cw / 2, cy);
      ctx.quadraticCurveTo(cx, cy + rh * 0.45, cx + cw / 2, cy);
      ctx.stroke();

      // 3-prong piped teardrop cluster descending from apex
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
export function createJoyPlaqueTexture() {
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
export function createPastelScarfTexture() {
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
export function createSantaPlaidTexture(variant = 'beige') {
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
    // Warm beige/tan tartan plaid with dark brown, forest green & crimson checks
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

  // Tiny woven white snowflake motifs (Image 1!)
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
export function createDefaultStoryPhotos() {
  const specs = [
    {
      id: 'default-1',
      caption: '平安夜的姜饼屋星光',
      bg1: '#18244a',
      bg2: '#3f356b',
      draw: (ctx, w, h) => {
        // Moon & snow hills
        ctx.fillStyle = '#ffe599';
        ctx.beginPath();
        ctx.arc(245, 58, 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#eaf2ff';
        ctx.beginPath();
        ctx.ellipse(160, 225, 200, 65, 0, 0, Math.PI * 2);
        ctx.fill();
        // Little gingerbread cottage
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

    // Fairy-tale stars in every card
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
export function createTweedFabricTexture(baseHex = '#2c2f3a', threadLight = '#cfd4dc', threadAccent = '#6c7282') {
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
