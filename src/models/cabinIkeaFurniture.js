import * as THREE from 'three';
import { createRoundedBoxGeo } from './proModelingKit.js?v=202612202100';
import { tagEditable, tagInteractive } from './helpers.js?v=202612071825';

export const POLAROID_MODELS = {
  beagle_scouts: { key: 'beagle_scouts', label: '🐶 史努比600', name: 'Polaroid 600 · Beagle Scouts 联名款 (est. 1974)' },
  sx70: { key: 'sx70', label: '🎞️ SX-70', name: 'Polaroid SX-70 Original 经典折叠单反 (1972)' },
  onestep_rainbow: { key: 'onestep_rainbow', label: '🌈 彩虹OneStep', name: 'Polaroid OneStep Rainbow 彩虹经典款 (1977)' },
  slr680: { key: 'slr680', label: '📷 SLR 680', name: 'Polaroid SLR 680 声呐自动对焦旗舰 (1982)' }
};

export const TURNTABLE_STYLES = {
  walnut_classic: { key: 'walnut_classic', label: '🪵 胡桃木经典', name: '中古胡桃木亚克力黑胶机' },
  braun_sk4: { key: 'braun_sk4', label: '🤍 Braun SK-4', name: 'Braun SK-4“白雪公主之棺”(1956 Dieter Rams)' },
  pastel_mint: { key: 'pastel_mint', label: '💚 薄荷手提箱', name: '复古马卡龙薄荷绿手提箱唱机' },
  acrylic_audiophile: { key: 'acrylic_audiophile', label: '💎 透明亚克力', name: '极简透明亚克力黄铜电子管唱机' }
};

export const VINYL_ALBUMS = [
  {
    id: 'charlie_brown',
    title: 'A Charlie Brown Christmas',
    artist: 'Vince Guaraldi Trio',
    track: 'Christmastime Is Here',
    year: '1965',
    sleeveBg: '#1d4d3e',
    accent: '#e8c468',
    labelCol: '#d9483b',
    tempoMs: 560,
    chords: [[53, 57, 60, 64], [55, 59, 62, 66], [53, 57, 60, 64], [52, 55, 59, 62]],
    melody: [72, 74, 76, 0, 74, 72, 69, 0, 72, 71, 69, 67, 69, 0, 0, 0]
  },
  {
    id: 'nat_king_cole',
    title: 'The Christmas Song',
    artist: 'Nat King Cole',
    track: 'Chestnuts Roasting on an Open Fire',
    year: '1963',
    sleeveBg: '#6b1d26',
    accent: '#f4d284',
    labelCol: '#244b6e',
    tempoMs: 520,
    chords: [[51, 55, 58, 62], [53, 56, 60, 63], [55, 58, 62, 65], [50, 53, 57, 60]],
    melody: [67, 70, 74, 77, 75, 74, 70, 0, 68, 72, 75, 74, 70, 0, 0, 0]
  },
  {
    id: 'ella_swing',
    title: 'Ella Wishes You a Swinging Christmas',
    artist: 'Ella Fitzgerald',
    track: "What Are You Doing New Year's Eve?",
    year: '1960',
    sleeveBg: '#2b3e5a',
    accent: '#f0b8c8',
    labelCol: '#e08b36',
    tempoMs: 490,
    chords: [[50, 54, 57, 61], [55, 59, 62, 66], [52, 55, 59, 62], [57, 61, 64, 67]],
    melody: [69, 71, 73, 76, 78, 76, 73, 71, 69, 66, 69, 71, 73, 0, 0, 0]
  },
  {
    id: 'ellington_nutcracker',
    title: 'Nutcracker Suite',
    artist: 'Duke Ellington & Billy Strayhorn',
    track: 'Sugar Rum Cherry',
    year: '1960',
    sleeveBg: '#3f2848',
    accent: '#e2bb62',
    labelCol: '#267872',
    tempoMs: 440,
    chords: [[48, 51, 55, 58], [53, 56, 60, 63], [55, 59, 62, 65], [48, 51, 55, 58]],
    melody: [72, 75, 72, 71, 67, 68, 72, 0, 75, 79, 77, 75, 72, 0, 0, 0]
  },
  {
    id: 'kenny_burrell',
    title: 'Have Yourself a Soulful Little Christmas',
    artist: 'Kenny Burrell',
    track: 'Have Yourself a Merry Little Christmas',
    year: '1966',
    sleeveBg: '#1e3554',
    accent: '#a8d4f2',
    labelCol: '#b8324c',
    tempoMs: 540,
    chords: [[55, 59, 62, 66], [52, 55, 59, 62], [48, 52, 55, 59], [50, 54, 57, 60]],
    melody: [67, 71, 74, 78, 76, 74, 71, 69, 67, 69, 71, 74, 72, 0, 0, 0]
  }
];

const _ciCache = new Map();

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function makeRng(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function createNordicOakTexture(baseHex = '#d9be98', grainHex = '#b8966b', rx = 2, ry = 1) {
  const key = `oak:${baseHex}:${rx}:${ry}`;
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(512, 256);
  const ctx = c.getContext('2d');
  const rnd = makeRng(2401);
  ctx.fillStyle = baseHex; ctx.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 64; i++) {
    const y = rnd() * 256;
    ctx.strokeStyle = grainHex;
    ctx.globalAlpha = 0.08 + rnd() * 0.14;
    ctx.lineWidth = 1 + rnd() * 3.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + (rnd() - 0.5) * 14, 340, y + (rnd() - 0.5) * 14, 512, y + (rnd() - 0.5) * 8);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  _ciCache.set(key, tex);
  return tex;
}

function createLinenTexture(baseHex = '#e6ddd0', stripeHex = '#cfc2b0') {
  const key = `linen:${baseHex}:${stripeHex}`;
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex; ctx.fillRect(0, 0, 256, 256);
  ctx.fillStyle = stripeHex;
  for (let i = 0; i < 256; i += 8) {
    ctx.globalAlpha = 0.22; ctx.fillRect(i, 0, 2, 256);
    ctx.globalAlpha = 0.16; ctx.fillRect(0, i, 256, 2);
  }
  ctx.globalAlpha = 1;
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  _ciCache.set(key, tex);
  return tex;
}

function createBlueWhiteStripeTex() {
  const key = 'bwStripeDuvet';
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(512, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#fbfdff';
  ctx.fillRect(0, 0, 512, 512);
  const stripeW = 32;
  for (let x = 0; x < 512; x += stripeW * 2) {
    // Main coastal powder-blue woven stripe
    ctx.fillStyle = '#7baad4';
    ctx.fillRect(x, 0, stripeW, 512);
    // Fine crisp pinstripe accent beside each main stripe
    ctx.fillStyle = '#a8cae6';
    ctx.fillRect(x + stripeW + 6, 0, 4, 512);
  }
  // Subtle cotton linen weave lines
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  for (let y = 0; y < 512; y += 6) ctx.fillRect(0, y, 512, 1.5);
  ctx.fillStyle = 'rgba(40,65,95,0.06)';
  for (let x = 0; x < 512; x += 6) ctx.fillRect(x, 0, 1, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2.5, 2.0);
  _ciCache.set(key, tex);
  return tex;
}

function createPastelBlueKnitTex() {
  const key = 'pastelBlueKnit';
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#b4d4ee';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) {
    for (let x = 0; x < 256; x += 24) {
      ctx.strokeStyle = 'rgba(255,255,255,0.34)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(x + 2, y + 4);
      ctx.lineTo(x + 12, y + 14);
      ctx.lineTo(x + 22, y + 4);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(78,120,162,0.18)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 2, y + 7);
      ctx.lineTo(x + 12, y + 17);
      ctx.lineTo(x + 22, y + 7);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1.5);
  _ciCache.set(key, tex);
  return tex;
}

function createWovenRattanTex() {
  const key = 'wovenRattan';
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#b48a56';
  ctx.fillRect(0, 0, 256, 256);
  for (let row = 0; row < 16; row++) {
    for (let col = 0; col < 16; col++) {
      const even = (row + col) % 2 === 0;
      ctx.fillStyle = even ? '#cfab78' : '#a87d48';
      ctx.fillRect(col * 16 + 1, row * 16 + 1, 14, 14);
      ctx.fillStyle = even ? 'rgba(255,244,218,0.22)' : 'rgba(62,38,16,0.18)';
      ctx.fillRect(col * 16 + 2, row * 16 + 3, 12, 4);
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1.5);
  _ciCache.set(key, tex);
  return tex;
}

function createCandleLabelTex() {
  const key = 'candleLabelNoel';
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(256, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#faf4e6';
  ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = '#c4a472';
  ctx.lineWidth = 4;
  ctx.strokeRect(10, 10, 236, 108);
  ctx.fillStyle = '#2d241e';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('NOËL', 128, 52);
  ctx.fillStyle = '#7e6a54';
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillText('Cedar · Vanilla · Pine', 128, 90);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _ciCache.set(key, tex);
  return tex;
}

function createBraunSpeakerTex() {
  const key = 'braunDeck';
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(256, 512);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#f5f4f0';
  ctx.fillRect(0, 0, 256, 512);
  // Perforated speaker grille dots matching iconic Dieter Rams SK-4
  ctx.fillStyle = '#525458';
  for (let y = 36; y < 320; y += 16) {
    for (let x = 28; x < 228; x += 16) {
      ctx.beginPath();
      ctx.arc(x, y, 3.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  // Minimalist radio frequency scale bar
  ctx.fillStyle = '#e8e6e0';
  ctx.fillRect(24, 344, 208, 42);
  ctx.strokeStyle = '#36383b';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 344, 208, 42);
  for (let x = 36; x < 222; x += 10) {
    ctx.beginPath();
    ctx.moveTo(x, 368);
    ctx.lineTo(x, x % 30 === 0 ? 352 : 360);
    ctx.stroke();
  }
  ctx.fillStyle = '#d9482e';
  ctx.fillRect(118, 346, 4, 38);
  ctx.fillStyle = '#1e2024';
  ctx.font = 'bold 20px Helvetica, Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('BRAUN', 26, 488);
  ctx.font = '13px Helvetica, Arial, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText('SK 4', 230, 488);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _ciCache.set(key, tex);
  return tex;
}

function createMiniArtTex(variant = 0) {
  const key = `miniArt:${variant}`;
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(192, 240);
  const ctx = c.getContext('2d');
  if (variant === 1) {
    const g = ctx.createLinearGradient(0, 0, 0, 240);
    g.addColorStop(0, '#c8dced');
    g.addColorStop(1, '#f4ede2');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 192, 240);
    ctx.fillStyle = '#fff9f2';
    ctx.beginPath(); ctx.arc(96, 98, 48, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#6c92b4';
    ctx.beginPath(); ctx.moveTo(0, 240); ctx.lineTo(68, 128); ctx.lineTo(132, 185); ctx.lineTo(192, 138); ctx.lineTo(192, 240); ctx.fill();
  } else {
    ctx.fillStyle = '#f6efe2';
    ctx.fillRect(0, 0, 192, 240);
    ctx.fillStyle = '#4e7258';
    ctx.beginPath(); ctx.moveTo(96, 48); ctx.lineTo(44, 178); ctx.lineTo(148, 178); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#d9b25f';
    ctx.beginPath(); ctx.arc(96, 46, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#7e6c5a';
    ctx.font = 'italic 16px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Winter Calm', 96, 212);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _ciCache.set(key, tex);
  return tex;
}

function createPolaroidHoodTex() {
  const key = 'polHood';
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(384, 160);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e5dac7'; ctx.fillRect(0, 0, 384, 160);
  ctx.strokeStyle = '#c8baa2'; ctx.lineWidth = 5; ctx.strokeRect(4, 4, 376, 152);
  ctx.fillStyle = 'rgba(182, 174, 158, 0.42)';
  ctx.beginPath(); ctx.moveTo(0, 156); ctx.lineTo(96, 86); ctx.lineTo(175, 134); ctx.lineTo(255, 78); ctx.lineTo(384, 156); ctx.fill();
  ctx.strokeStyle = 'rgba(155, 148, 134, 0.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(285, 58, 16, 0, Math.PI * 2); ctx.arc(305, 54, 18, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#ec7a1c';
  ctx.beginPath(); ctx.roundRect(22, 26, 214, 72, 16); ctx.fill();
  ctx.fillStyle = '#fff9f0'; ctx.font = 'bold 46px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('Polaroid', 129, 64);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  _ciCache.set(key, tex); return tex;
}

function createFresnelFlashTex() {
  const key = 'fresnelFlash';
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(192, 128);
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(96, 64, 8, 96, 64, 96);
  g.addColorStop(0, '#ffffff'); g.addColorStop(0.5, '#d6d2c8'); g.addColorStop(1, '#8c887e');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 192, 128);
  ctx.strokeStyle = 'rgba(65,62,56,0.38)'; ctx.lineWidth = 2;
  for (let x = 8; x < 192; x += 8) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 128); ctx.stroke(); }
  for (let y = 12; y < 128; y += 16) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(192, y); ctx.stroke(); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  _ciCache.set(key, tex); return tex;
}

function createBeagleScoutsSnoopyTex() {
  const key = 'snoopyBadge';
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(256, 176);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#ece3d2'; ctx.fillRect(0, 0, 256, 176);
  const bg = ctx.createLinearGradient(0, 0, 0, 176);
  bg.addColorStop(0, '#f4ebd8'); bg.addColorStop(1, '#e6d6bc');
  ctx.fillStyle = bg; ctx.fillRect(6, 6, 244, 164);
  ctx.strokeStyle = '#ee7a1e'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 246, 166);
  ctx.save(); ctx.translate(128, 102); ctx.strokeStyle = '#201e1c'; ctx.lineWidth = 3.5;
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(2, 42, 22, 32, 0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ec7a1c'; ctx.beginPath(); ctx.moveTo(-12, 22); ctx.lineTo(18, 22); ctx.lineTo(4, 38); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(-10, -10, 32, 20, -0.18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(12, -2, 22, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#1d1b18'; ctx.beginPath(); ctx.ellipse(22, 6, 10, 19, -0.25, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-40, -12, 6.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-8, -14, 3.2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#7e7668';
  ctx.beginPath(); ctx.ellipse(6, -26, 36, 8, -0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-14, -27); ctx.lineTo(-4, -52); ctx.lineTo(10, -48); ctx.lineTo(22, -52); ctx.lineTo(26, -27); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.restore();
  ctx.fillStyle = '#3d362e'; ctx.font = 'italic bold 16px Georgia, serif'; ctx.textAlign = 'right';
  ctx.fillText('SCHULZ', 238, 160);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  _ciCache.set(key, tex); return tex;
}

function createBeagleBadgeTex() {
  const key = 'beagleFrontBar';
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(512, 64);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e6dcc9'; ctx.fillRect(0, 0, 512, 64);
  ctx.fillStyle = '#245b36'; ctx.font = 'bold 28px Georgia, serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left'; ctx.fillText('BEAGLE SCOUTS', 28, 34);
  ctx.textAlign = 'right'; ctx.fillText('est. 1974', 484, 34);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  _ciCache.set(key, tex); return tex;
}

function createVinylLabelTex(album) {
  const key = `vlab:${album.id}`;
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = album.labelCol; ctx.beginPath(); ctx.arc(128, 128, 126, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = album.accent; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(128, 128, 108, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = '#fff9ee'; ctx.font = 'bold 18px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(album.year, 128, 72);
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText(album.artist.slice(0, 18), 128, 178);
  ctx.fillText('33⅓ RPM · STEREO', 128, 198);
  ctx.fillStyle = '#18181c'; ctx.beginPath(); ctx.arc(128, 128, 14, 0, Math.PI * 2); ctx.fill();
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  _ciCache.set(key, tex); return tex;
}

function createAlbumSleeveTex(album) {
  const key = `vslv:${album.id}`;
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = album.sleeveBg; ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = album.accent; ctx.lineWidth = 8; ctx.strokeRect(14, 14, 228, 228);
  ctx.fillStyle = album.accent; ctx.beginPath(); ctx.arc(128, 148, 52, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff8ee'; ctx.font = 'bold 20px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(album.artist.split(' ')[0], 128, 56);
  ctx.font = '14px sans-serif'; ctx.fillText(album.track.slice(0, 22), 128, 226);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  _ciCache.set(key, tex); return tex;
}

function createCottonWeaveBumpTex() {
  const key = 'cottonWeaveBump';
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 4) {
    ctx.fillStyle = y % 8 === 0 ? 'rgba(225,225,225,0.28)' : 'rgba(60,60,60,0.22)';
    ctx.fillRect(0, y, 256, 2);
  }
  for (let x = 0; x < 256; x += 4) {
    ctx.fillStyle = x % 8 === 0 ? 'rgba(215,215,215,0.24)' : 'rgba(55,55,55,0.20)';
    ctx.fillRect(x, 0, 2, 256);
  }
  const rnd = makeRng(9123);
  for (let i = 0; i < 18; i++) {
    const gx = rnd() * 256;
    const gr = ctx.createLinearGradient(gx - 18, 0, gx + 18, 0);
    gr.addColorStop(0, 'rgba(128,128,128,0)');
    gr.addColorStop(0.5, i % 2 === 0 ? 'rgba(210,210,210,0.18)' : 'rgba(65,65,65,0.18)');
    gr.addColorStop(1, 'rgba(128,128,128,0)');
    ctx.fillStyle = gr;
    ctx.fillRect(gx - 18, 0, 36, 256);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 5);
  _ciCache.set(key, tex);
  return tex;
}

function createBotanicalLeafTex(baseHex = '#5f8564', veinHex = '#8fb494') {
  const key = `botLeaf:${baseHex}`;
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(128, 128);
  const ctx = c.getContext('2d');
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 128, 128);
  ctx.strokeStyle = veinHex;
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(64, 124); ctx.lineTo(64, 10); ctx.stroke();
  ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) {
    const y = 104 - i * 19;
    ctx.beginPath(); ctx.moveTo(64, y); ctx.quadraticCurveTo(42, y - 8, 22, y - 20); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(64, y); ctx.quadraticCurveTo(86, y - 8, 106, y - 20); ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _ciCache.set(key, tex);
  return tex;
}

function createCactusRibTex() {
  const key = 'cactusRibTex';
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(256, 256);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#4e7d4c';
  ctx.fillRect(0, 0, 256, 256);
  for (let x = 0; x < 256; x += 22) {
    const g = ctx.createLinearGradient(x, 0, x + 22, 0);
    g.addColorStop(0, '#365a34');
    g.addColorStop(0.5, '#689c62');
    g.addColorStop(1, '#365a34');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 22, 256);
    for (let y = 14; y < 256; y += 28) {
      ctx.fillStyle = '#e8dfc4';
      ctx.beginPath(); ctx.arc(x + 11, y, 2.1, 0, Math.PI * 2); ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  _ciCache.set(key, tex);
  return tex;
}

function createPhotoAlbumCoverTex() {
  const key = 'polAlbumCover';
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(384, 460);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#4e6656';
  ctx.fillRect(0, 0, 384, 460);
  // Subtle woven linen grain
  ctx.fillStyle = 'rgba(255,255,255,0.045)';
  for (let i = 0; i < 460; i += 6) ctx.fillRect(0, i, 384, 2);
  for (let i = 0; i < 384; i += 6) ctx.fillRect(i, 0, 2, 460);
  ctx.strokeStyle = '#e6c67c';
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, 336, 412);
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, 312, 388);
  // Embossed window cut-out with Polaroid illustration
  ctx.fillStyle = '#faf5ea';
  ctx.fillRect(108, 96, 168, 198);
  const pg = ctx.createLinearGradient(0, 110, 0, 252);
  pg.addColorStop(0, '#78a2c4'); pg.addColorStop(1, '#f4c6a8');
  ctx.fillStyle = pg; ctx.fillRect(120, 108, 144, 142);
  ctx.fillStyle = '#2e5e3e';
  ctx.beginPath(); ctx.moveTo(192, 134); ctx.lineTo(148, 242); ctx.lineTo(236, 242); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffe684';
  ctx.beginPath(); ctx.arc(192, 134, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f0d48a';
  ctx.font = 'bold 26px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('POLAROID', 192, 342);
  ctx.font = 'italic 20px Georgia, serif';
  ctx.fillText('Memories Album', 192, 376);
  ctx.font = '14px sans-serif';
  ctx.fillStyle = 'rgba(240, 212, 138, 0.78)';
  ctx.fillText('4 Photos / Page', 192, 408);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _ciCache.set(key, tex);
  return tex;
}

function drawDevelopingPrintFrame(ctx, w, h, srcCanvas, progress, caption = '', isDarkslide = false) {
  if (isDarkslide && srcCanvas) {
    ctx.drawImage(srcCanvas, 0, 0, w, h);
    return;
  }
  const p = Math.max(0, Math.min(1, progress));
  // Creamy Polaroid frame always visible
  ctx.fillStyle = '#faf6ee';
  ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = 'rgba(155,140,120,0.32)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, w - 2, h - 2);

  const wx = 14, wy = 14, ww = w - 28, wh = ww;
  ctx.fillStyle = '#1c221e';
  ctx.fillRect(wx, wy, ww, wh);

  if (srcCanvas) {
    const reveal = Math.pow(p, 0.72);
    ctx.save();
    ctx.beginPath();
    ctx.rect(wx, wy, ww, wh);
    ctx.clip();
    ctx.globalAlpha = reveal;
    ctx.drawImage(srcCanvas, 28, 28, 484, 484, wx, wy, ww, wh);
    ctx.restore();

    if (p < 0.98) {
      const haze = (1 - p) * (1 - p * 0.58);
      ctx.fillStyle = p < 0.42 ? `rgba(42, 62, 58, ${0.58 * haze})` : `rgba(218, 198, 168, ${0.32 * haze})`;
      ctx.fillRect(wx, wy, ww, wh);
    }
  }

  ctx.save();
  ctx.globalAlpha = 0.25 + p * 0.75;
  ctx.fillStyle = '#3a322c';
  ctx.font = 'italic 600 15px Georgia, "Microsoft YaHei", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(String(caption || 'Cozy Cabin · 2026').slice(0, 22), w * 0.5, wy + wh + (h - wy - wh) * 0.48);
  ctx.restore();
}

export function createVinylAudioPlayer() {
  let ctx = null, timer = null, playing = false, step = 0, current = VINYL_ALBUMS[0];
  let noiseNode = null, noiseGain = null;
  const m2f = (m) => 440 * Math.pow(2, (m - 69) / 12);

  function playNote(freq, dur, vol, type = 'triangle') {
    if (!ctx || !freq) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator(), g = ctx.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + 0.025);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g); g.connect(ctx.destination);
    osc.start(now); osc.stop(now + dur + 0.04);
  }

  function startCrackle() {
    if (!ctx || noiseNode) return;
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() > 0.9965 ? (Math.random() * 2 - 1) * 0.45 : (Math.random() * 2 - 1) * 0.015;
    noiseNode = ctx.createBufferSource(); noiseNode.buffer = buf; noiseNode.loop = true;
    const flt = ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.value = 1800;
    noiseGain = ctx.createGain(); noiseGain.gain.value = 0.045;
    noiseNode.connect(flt); flt.connect(noiseGain); noiseGain.connect(ctx.destination);
    noiseNode.start();
  }

  function stop() {
    playing = false;
    if (timer) { window.clearInterval(timer); timer = null; }
    if (noiseNode) { try { noiseNode.stop(); } catch (_) {} noiseNode = null; }
  }

  function play(albumId) {
    if (albumId) current = VINYL_ALBUMS.find((a) => a.id === albumId) || current;
    stop();
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume();
    } catch (_) {}
    playing = true; step = 0;
    startCrackle();
    timer = window.setInterval(() => {
      if (!playing) return;
      const mel = current.melody[step % current.melody.length];
      if (mel) playNote(m2f(mel), 0.72, 0.065, 'sine');
      if (step % 4 === 0) {
        const ch = current.chords[Math.floor(step / 4) % current.chords.length];
        ch.forEach((n) => playNote(m2f(n), 1.65, 0.022, 'triangle'));
      }
      step += 1;
    }, current.tempoMs);
    return current;
  }

  return { play, stop, setAlbum: (id) => { current = VINYL_ALBUMS.find((a) => a.id === id) || current; if (playing) play(current.id); return current; }, isPlaying: () => playing, getCurrent: () => current };
}

export function buildPolaroidCamera(modelKey = 'beagle_scouts') {
  const g = new THREE.Group();
  const glassLensMat = new THREE.MeshPhysicalMaterial({ color: 0x161a20, roughness: 0.04, clearcoat: 1.0, metalness: 0.25 });
  const redShutterMat = new THREE.MeshPhysicalMaterial({ color: 0xdc2626, roughness: 0.22, clearcoat: 0.9, emissive: 0x520808, emissiveIntensity: 0.24 });
  let redShutterMesh = null;

  if (modelKey === 'sx70') {
    const chrome = new THREE.MeshStandardMaterial({ color: 0xeef2f7, metalness: 0.32, roughness: 0.24, emissive: 0x26282e, emissiveIntensity: 0.12 });
    const leather = new THREE.MeshStandardMaterial({ color: 0x8f4e28, roughness: 0.72 });
    const base = new THREE.Mesh(createRoundedBoxGeo(0.22, 0.05, 0.34, 0.012, 2), chrome); base.position.y = 0.025;
    const baseL = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.054, 0.26), leather); baseL.position.set(0, 0.025, 0.01);
    const hood = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.16, 0.22), chrome); hood.position.set(0, 0.12, -0.04); hood.rotation.x = -0.35;
    const face = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.13, 0.04), leather); face.position.set(0, 0.10, 0.08);
    const lensRing = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.05, 0.03, 20), chrome); lensRing.rotation.x = Math.PI / 2; lensRing.position.set(0, 0.10, 0.11);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.034, 20), glassLensMat); lens.rotation.x = Math.PI / 2; lens.position.set(0, 0.10, 0.115);
    redShutterMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.026, 16), redShutterMat); redShutterMesh.rotation.x = Math.PI / 2; redShutterMesh.position.set(0.074, 0.10, 0.112);
    g.add(base, baseL, hood, face, lensRing, lens, redShutterMesh);
  } else if (modelKey === 'onestep_rainbow') {
    const ivory = new THREE.MeshStandardMaterial({ color: 0xfaf6ee, roughness: 0.36 });
    const blk = new THREE.MeshStandardMaterial({ color: 0x1a1a20, roughness: 0.45 });
    const body = new THREE.Mesh(createRoundedBoxGeo(0.24, 0.18, 0.28, 0.018, 2), ivory); body.position.y = 0.10;
    const face = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.13, 0.03), blk); face.position.set(0, 0.115, 0.135);
    const stripes = [0xe03232, 0xf27d24, 0xf6cf28, 0x38a84a, 0x2a76d4];
    stripes.forEach((hex, si) => {
      const s = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.072, 0.01), new THREE.MeshBasicMaterial({ color: hex }));
      s.position.set(-0.028 + si * 0.014, 0.056, 0.146); g.add(s);
    });
    const lens = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.035), glassLensMat); lens.position.set(0, 0.12, 0.145);
    redShutterMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.026, 0.03, 16), redShutterMat); redShutterMesh.rotation.x = Math.PI / 2; redShutterMesh.position.set(0.082, 0.09, 0.156);
    g.add(body, face, lens, redShutterMesh);
  } else if (modelKey === 'slr680') {
    const matBlk = new THREE.MeshStandardMaterial({ color: 0x1c1c20, roughness: 0.62 });
    const leather = new THREE.MeshStandardMaterial({ color: 0x141418, roughness: 0.78 });
    const gold = new THREE.MeshStandardMaterial({ color: 0xd4a848, metalness: 0.85, roughness: 0.25 });
    const base = new THREE.Mesh(createRoundedBoxGeo(0.23, 0.05, 0.36, 0.01, 2), matBlk); base.position.y = 0.025;
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.24), leather); body.position.set(0, 0.12, -0.02); body.rotation.x = -0.25;
    const flashBar = new THREE.Mesh(createRoundedBoxGeo(0.22, 0.095, 0.09, 0.01, 2), matBlk); flashBar.position.set(0, 0.26, 0.08);
    const sonar = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.02, 16), gold); sonar.rotation.x = Math.PI / 2; sonar.position.set(-0.055, 0.26, 0.13);
    const flashLens = new THREE.Mesh(new THREE.PlaneGeometry(0.095, 0.055), new THREE.MeshStandardMaterial({ map: createFresnelFlashTex() })); flashLens.position.set(0.05, 0.26, 0.132);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.03, 18), glassLensMat); lens.rotation.x = Math.PI / 2; lens.position.set(0, 0.11, 0.12);
    redShutterMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.025, 0.028, 16), redShutterMat); redShutterMesh.rotation.x = Math.PI / 2; redShutterMesh.position.set(0.076, 0.10, 0.124);
    g.add(base, body, flashBar, sonar, flashLens, lens, redShutterMesh);
  } else {
    // DEFAULT: FAITHFUL REPLICA OF USER'S POLAROID 600 "BEAGLE SCOUTS" (est. 1974)!
    const greenMat = new THREE.MeshStandardMaterial({ color: 0x246036, roughness: 0.42 });
    const creamMat = new THREE.MeshStandardMaterial({ color: 0xe6dcc9, roughness: 0.46 });
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xec7a1c, roughness: 0.36 });
    const slotMat = new THREE.MeshStandardMaterial({ color: 0x161816, roughness: 0.85 });

    const lowerBase = new THREE.Mesh(createRoundedBoxGeo(0.255, 0.072, 0.28, 0.014, 2), greenMat); lowerBase.position.set(0, 0.036, 0.01);
    const rearWedge = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.165, 0.19, 4), greenMat);
    rearWedge.rotation.y = Math.PI / 4; rearWedge.scale.set(1.12, 1.0, 1.05); rearWedge.position.set(0, 0.12, -0.075);
    const badgeBar = new THREE.Mesh(new THREE.PlaneGeometry(0.23, 0.028), new THREE.MeshBasicMaterial({ map: createBeagleBadgeTex() }));
    badgeBar.position.set(0, 0.056, 0.158);
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.016, 0.016), slotMat); slot.position.set(0, 0.026, 0.152);
    const lip = new THREE.Mesh(createRoundedBoxGeo(0.242, 0.032, 0.20, 0.008, 2), creamMat); lip.position.set(0, 0.084, 0.048);

    const face = new THREE.Mesh(createRoundedBoxGeo(0.236, 0.105, 0.072, 0.01, 2), creamMat); face.position.set(0, 0.145, 0.036);
    const snoopyPlaque = new THREE.Mesh(new THREE.PlaneGeometry(0.088, 0.064), new THREE.MeshBasicMaterial({ map: createBeagleScoutsSnoopyTex() }));
    snoopyPlaque.position.set(-0.066, 0.146, 0.076);
    const lensFrame = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.068, 0.022), orangeMat); lensFrame.position.set(0.008, 0.146, 0.070);
    const lensGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.026, 18), glassLensMat); lensGlass.rotation.x = Math.PI / 2; lensGlass.position.set(0.008, 0.146, 0.072);
    const vfFrame = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.074, 0.022), orangeMat); vfFrame.position.set(0.078, 0.142, 0.070);
    const vfGlass = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.036, 0.026), glassLensMat); vfGlass.position.set(0.078, 0.155, 0.072);
    // Iconic chunky side grip + glossy RED tactile shutter trigger!
    const gripSide = new THREE.Mesh(createRoundedBoxGeo(0.042, 0.048, 0.076, 0.009, 2), greenMat); gripSide.position.set(-0.144, 0.078, 0.046);
    redShutterMesh = new THREE.Mesh(createRoundedBoxGeo(0.034, 0.040, 0.038, 0.008, 2), redShutterMat); redShutterMesh.position.set(-0.144, 0.078, 0.086);
    const shutterCollar = new THREE.Mesh(new THREE.BoxGeometry(0.042, 0.048, 0.01), new THREE.MeshStandardMaterial({ color: 0xe6dcc9, roughness: 0.4 })); shutterCollar.position.set(-0.144, 0.078, 0.070);

    const strutL = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.085, 0.05), creamMat); strutL.position.set(-0.108, 0.21, 0.04);
    const strutR = strutL.clone(); strutR.position.x = 0.108;
    const hood = new THREE.Mesh(createRoundedBoxGeo(0.256, 0.086, 0.135, 0.016, 2), greenMat); hood.position.set(0, 0.268, 0.048);
    const hoodFront = new THREE.Mesh(new THREE.PlaneGeometry(0.145, 0.062), new THREE.MeshBasicMaterial({ map: createPolaroidHoodTex() }));
    hoodFront.position.set(-0.042, 0.268, 0.120);
    const flashPane = new THREE.Mesh(new THREE.PlaneGeometry(0.076, 0.058), new THREE.MeshStandardMaterial({ map: createFresnelFlashTex(), roughness: 0.24 }));
    flashPane.position.set(0.076, 0.268, 0.120);

    const strapCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.07, 0.03, -0.14), new THREE.Vector3(-0.16, 0.012, -0.22), new THREE.Vector3(-0.10, 0.01, -0.32), new THREE.Vector3(0.04, 0.01, -0.28)
    ]);
    const strap = new THREE.Mesh(new THREE.TubeGeometry(strapCurve, 18, 0.008, 6, false), orangeMat);
    g.add(lowerBase, rearWedge, badgeBar, slot, lip, face, snoopyPlaque, lensFrame, lensGlass, vfFrame, vfGlass, gripSide, shutterCollar, redShutterMesh, strutL, strutR, hood, hoodFront, flashPane, strap);
  }
  if (redShutterMesh) {
    tagInteractive(redShutterMesh, { type: 'cabinPolaroidShutter', label: '🔴 按下红色快门拍照！（每盒9张：第1张随机黑遮光片 + 8张相纸）' });
    g.userData.redShutterMesh = redShutterMesh;
    g.userData.shutterBaseZ = redShutterMesh.position.z;
  }
  return g;
}

function buildTurntableModel(styleKey, { walnutMat, birchMat, creamMat, brassMat, blkMat, labelMat }) {
  const g = new THREE.Group();
  const clearLidMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, roughness: 0.06, clearcoat: 1.0 });
  const lpBlackMat = new THREE.MeshPhysicalMaterial({ color: 0x101014, roughness: 0.14, clearcoat: 0.9 });
  const silverMat = new THREE.MeshStandardMaterial({ color: 0xd0d6de, metalness: 0.72, roughness: 0.24 });
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x38ff8c });

  let platterX = -0.05;
  let platterY = 0.102;
  let armPivotPos = new THREE.Vector3(0.18, 0.125, -0.13);

  if (styleKey === 'braun_sk4') {
    // 1956 Dieter Rams & Hans Gugelot Braun SK-4 ("Snow White's Coffin")
    const whiteMetalMat = new THREE.MeshStandardMaterial({ color: 0xf4f3ef, roughness: 0.28, metalness: 0.15 });
    const deckBody = new THREE.Mesh(createRoundedBoxGeo(0.66, 0.092, 0.38, 0.01, 2), whiteMetalMat);
    deckBody.position.y = 0.054;
    // Iconic thin natural elm wood side cheeks
    [-0.335, 0.335].forEach((sx) => {
      const cheek = new THREE.Mesh(createRoundedBoxGeo(0.024, 0.102, 0.388, 0.006, 1), birchMat);
      cheek.position.set(sx, 0.056, 0);
      g.add(cheek);
    });
    // Rubber minimalist feet
    [[-0.26, -0.14], [0.26, -0.14], [-0.26, 0.14], [0.26, 0.14]].forEach(([fx, fz]) => {
      const ft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.014, 10), blkMat);
      ft.position.set(fx, 0.007, fz);
      g.add(ft);
    });
    // Right-side perforated speaker & radio dial plate
    const dialPlate = new THREE.Mesh(new THREE.PlaneGeometry(0.18, 0.34), new THREE.MeshStandardMaterial({ map: createBraunSpeakerTex(), roughness: 0.35 }));
    dialPlate.rotation.x = -Math.PI / 2;
    dialPlate.position.set(0.22, 0.102, 0.0);
    g.add(dialPlate);
    // Row of 4 minimal grey/white Braun rotary knobs at front-right
    [0.14, 0.19, 0.24, 0.29].forEach((kx, ki) => {
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.018, 0.018, 16), ki === 3 ? new THREE.MeshStandardMaterial({ color: 0x3b3e42, roughness: 0.4 }) : whiteMetalMat);
      knob.position.set(kx, 0.108, 0.148);
      g.add(knob);
    });
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.007, 8, 6), ledMat);
    led.position.set(0.29, 0.104, 0.10);
    g.add(led);
    // Tall iconic Plexiglas box lid propped open
    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 0.10, -0.19);
    lidGroup.rotation.x = -1.05;
    const lidTop = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.008, 0.38), clearLidMat);
    lidTop.position.set(0, 0.06, 0.19);
    const lidFront = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.06, 0.008), clearLidMat);
    lidFront.position.set(0, 0.03, 0.376);
    lidGroup.add(lidTop, lidFront);
    g.add(deckBody, lidGroup);
    platterX = -0.10;
    platterY = 0.105;
    armPivotPos.set(0.085, 0.125, -0.125);
  } else if (styleKey === 'pastel_mint') {
    // Retro 1960s Pastel Mint-Green Vintage Suitcase Turntable
    const mintMat = new THREE.MeshStandardMaterial({ color: 0x9ed4c4, roughness: 0.46 });
    const mintDarkMat = new THREE.MeshStandardMaterial({ color: 0x7cb8a6, roughness: 0.52 });
    const leatherTrim = new THREE.MeshStandardMaterial({ color: 0xf4ead8, roughness: 0.65 });
    const caseBase = new THREE.Mesh(createRoundedBoxGeo(0.56, 0.12, 0.44, 0.024, 2), mintMat);
    caseBase.position.y = 0.06;
    const innerDeck = new THREE.Mesh(createRoundedBoxGeo(0.50, 0.016, 0.38, 0.01, 1), creamMat);
    innerDeck.position.y = 0.122;
    // Leather straps & brass corner guards + carry handle
    [-0.255, 0.255].forEach((cx) => {
      [-0.195, 0.195].forEach((cz) => {
        const cap = new THREE.Mesh(createRoundedBoxGeo(0.055, 0.04, 0.055, 0.008, 1), brassMat);
        cap.position.set(cx, 0.025, cz);
        g.add(cap);
      });
    });
    const handle = new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.012, 8, 16, Math.PI), leatherTrim);
    handle.rotation.x = Math.PI / 2;
    handle.position.set(0, 0.06, 0.225);
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.042, 0.014), new THREE.MeshStandardMaterial({ map: createLinenTexture('#efe4d2', '#c8b496'), roughness: 0.9 }));
    grille.position.set(0, 0.065, 0.218);
    // Open suitcase lid lined with mint fabric
    const lid = new THREE.Mesh(createRoundedBoxGeo(0.56, 0.36, 0.045, 0.022, 2), mintDarkMat);
    lid.position.set(0, 0.28, -0.22);
    lid.rotation.x = -0.22;
    const lidInner = new THREE.Mesh(new THREE.PlaneGeometry(0.49, 0.29), leatherTrim);
    lidInner.position.set(0, 0.28, -0.194);
    lidInner.rotation.x = -0.22;
    const knob1 = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.02, 16), brassMat); knob1.position.set(0.19, 0.135, 0.12);
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 6), ledMat); led.position.set(0.14, 0.132, 0.15);
    g.add(caseBase, innerDeck, handle, grille, lid, lidInner, knob1, led);
    platterX = -0.05;
    platterY = 0.134;
    armPivotPos.set(0.18, 0.155, -0.12);
  } else if (styleKey === 'acrylic_audiophile') {
    // Minimalist Transparent Acrylic & Brass Audiophile Vacuum-Tube Turntable
    const acrylicMat = new THREE.MeshPhysicalMaterial({ color: 0xeaf6ff, transparent: true, opacity: 0.44, roughness: 0.05, clearcoat: 1.0, metalness: 0.05 });
    const plinth = new THREE.Mesh(createRoundedBoxGeo(0.58, 0.042, 0.44, 0.012, 2), acrylicMat);
    plinth.position.y = 0.064;
    // 4 machined brass cone isolation feet
    [[-0.22, -0.16], [0.22, -0.16], [-0.22, 0.16], [0.22, 0.16]].forEach(([fx, fz]) => {
      const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.032, 0.045, 16), brassMat);
      cone.position.set(fx, 0.022, fz);
      g.add(cone);
    });
    // Heavy machined brass motor pulley on front-left
    const pulley = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 0.058, 20), brassMat);
    pulley.position.set(-0.22, 0.105, -0.12);
    // Twin miniature glowing vacuum preamp tubes at rear-right!
    const tubeGlassMat = new THREE.MeshPhysicalMaterial({ color: 0xffe4c4, transparent: true, opacity: 0.36, roughness: 0.08, clearcoat: 1.0 });
    const tubeCoreMat = new THREE.MeshBasicMaterial({ color: 0xff9a38 });
    [0.14, 0.21].forEach((tx) => {
      const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.022, 14), brassMat); sock.position.set(tx, 0.095, -0.16);
      const bulb = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.068, 14), tubeGlassMat); bulb.position.set(tx, 0.135, -0.16);
      const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.038, 8), tubeCoreMat); glow.position.set(tx, 0.128, -0.16);
      g.add(sock, bulb, glow);
    });
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.009, 8, 6), ledMat); led.position.set(0.20, 0.092, 0.16);
    g.add(plinth, pulley, led);
    platterX = -0.04;
    platterY = 0.098;
    armPivotPos.set(0.18, 0.125, -0.06);
  } else {
    // Classic Mid-Century Dark Walnut & Acrylic Turntable
    const plinth = new THREE.Mesh(createRoundedBoxGeo(0.56, 0.085, 0.44, 0.014, 2), walnutMat); plinth.position.y = 0.052;
    [[-0.22, -0.16], [0.22, -0.16], [-0.22, 0.16], [0.22, 0.16]].forEach(([fx, fz]) => {
      const ft = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.016, 0.016, 12), brassMat);
      ft.position.set(fx, 0.008, fz); g.add(ft);
    });
    const cover = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.012, 0.42), clearLidMat);
    cover.position.set(0, 0.29, -0.22); cover.rotation.x = -1.25;
    const speedKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.024, 14), brassMat); speedKnob.position.set(0.20, 0.105, 0.14);
    const led = new THREE.Mesh(new THREE.SphereGeometry(0.01, 8, 6), ledMat); led.position.set(0.15, 0.10, 0.18);
    g.add(plinth, cover, speedKnob, led);
    platterX = -0.04;
    platterY = 0.102;
    armPivotPos.set(0.18, 0.132, -0.13);
  }

  // Common precision platter + spinning vinyl LP + pivoting tonearm
  const platterMat = styleKey === 'acrylic_audiophile' ? brassMat : silverMat;
  const platterR = styleKey === 'braun_sk4' ? 0.155 : 0.185;
  const platter = new THREE.Mesh(new THREE.CylinderGeometry(platterR, platterR, 0.018, 32), platterMat);
  platter.position.set(platterX, platterY, 0);
  const vinylDisc = new THREE.Group();
  vinylDisc.position.set(platterX, platterY + 0.012, 0);
  const lpR = platterR - 0.005;
  const lpBlack = new THREE.Mesh(new THREE.CylinderGeometry(lpR, lpR, 0.008, 36), lpBlackMat);
  const lpLabel = new THREE.Mesh(new THREE.CircleGeometry(lpR * 0.37, 24), labelMat);
  lpLabel.rotation.x = -Math.PI / 2; lpLabel.position.y = 0.005;
  vinylDisc.add(lpBlack, lpLabel);

  const tonePivot = new THREE.Group();
  tonePivot.position.copy(armPivotPos);
  const pivotBase = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.028, 16), styleKey === 'braun_sk4' ? silverMat : brassMat);
  pivotBase.position.y = -0.012;
  const armLen = styleKey === 'braun_sk4' ? 0.22 : 0.27;
  const toneArm = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, armLen, 8), styleKey === 'braun_sk4' ? silverMat : brassMat);
  toneArm.rotation.x = Math.PI / 2; toneArm.position.set(0, 0, armLen * 0.46);
  const headShell = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.015, 0.038), blkMat);
  headShell.position.set(0, -0.004, armLen * 0.92);
  tonePivot.add(pivotBase, toneArm, headShell);

  g.add(platter, vinylDisc, tonePivot);
  return { group: g, vinylDisc, tonePivot, ledMat };
}

function buildSculptedCandle() {
  const cg = new THREE.Group();
  const amberGlass = new THREE.MeshPhysicalMaterial({ color: 0xd98a3b, transparent: true, opacity: 0.56, roughness: 0.14, clearcoat: 1.0 });
  const jarCore = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.064, 0.115, 22), amberGlass);
  jarCore.position.y = 0.058;
  // 14 vertical fluted glass ribs around the scented candle jar
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const rib = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.0075, 0.11, 8), amberGlass);
    rib.position.set(Math.cos(a) * 0.066, 0.056, Math.sin(a) * 0.066);
    cg.add(rib);
  }
  // Recessed creamy soy wax pool inside
  const wax = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.056, 0.088, 20), new THREE.MeshStandardMaterial({ color: 0xfaf0dc, roughness: 0.52 }));
  wax.position.y = 0.048;
  // Embossed parchment front label (`NOËL`)
  const lbl = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.070, 0.056, 18, 1, true, -0.85, 1.7), new THREE.MeshStandardMaterial({ map: createCandleLabelTex(), roughness: 0.85 }));
  lbl.position.y = 0.056;
  // Dark curved cotton wick
  const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.003, 0.022, 6), new THREE.MeshStandardMaterial({ color: 0x1a1614 }));
  wick.position.set(0, 0.102, 0);
  wick.rotation.z = 0.14;
  // Sculpted teardrop flame using LatheGeometry (outer amber + inner bright core!)
  const fPts = [
    new THREE.Vector2(0.001, 0),
    new THREE.Vector2(0.015, 0.012),
    new THREE.Vector2(0.016, 0.024),
    new THREE.Vector2(0.008, 0.044),
    new THREE.Vector2(0.001, 0.058)
  ];
  const flameGroup = new THREE.Group();
  flameGroup.position.set(0, 0.112, 0);
  const outerFlame = new THREE.Mesh(new THREE.LatheGeometry(fPts, 12), new THREE.MeshBasicMaterial({ color: 0xffa838, transparent: true, opacity: 0.82 }));
  const innerFlame = new THREE.Mesh(new THREE.LatheGeometry(fPts, 10), new THREE.MeshBasicMaterial({ color: 0xfff6c2 }));
  innerFlame.scale.setScalar(0.58);
  innerFlame.position.y = 0.004;
  flameGroup.add(outerFlame, innerFlame);
  const candleLight = new THREE.PointLight(0xffb45c, 1.15, 3.2, 1.8);
  candleLight.position.set(0, 0.18, 0);
  cg.add(jarCore, wax, lbl, wick, flameGroup, candleLight);
  return { group: cg, flameGroup, candleLight };
}

function buildNordicVaseWithEucalyptus() {
  const vg = new THREE.Group();
  const ceramicMat = new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: 0.62 });
  // Curvy matte-ceramic fluted Scandinavian vase via LatheGeometry
  const vPts = [
    new THREE.Vector2(0.002, 0),
    new THREE.Vector2(0.072, 0.004),
    new THREE.Vector2(0.098, 0.065),
    new THREE.Vector2(0.092, 0.125),
    new THREE.Vector2(0.048, 0.19),
    new THREE.Vector2(0.042, 0.235),
    new THREE.Vector2(0.056, 0.258),
    new THREE.Vector2(0.046, 0.262),
    new THREE.Vector2(0.036, 0.24)
  ];
  const vaseBody = new THREE.Mesh(new THREE.LatheGeometry(vPts, 28), ceramicMat);
  // Subtle ceramic collar ring
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.005, 8, 20), new THREE.MeshStandardMaterial({ color: 0xdccbb4, roughness: 0.55 }));
  collar.rotation.x = Math.PI / 2;
  collar.position.y = 0.195;
  vg.add(vaseBody, collar);

  const stemMat = new THREE.MeshStandardMaterial({ color: 0x5c785c, roughness: 0.78 });
  const leafMatA = new THREE.MeshStandardMaterial({ map: createBotanicalLeafTex('#6e9678', '#98bfa0'), roughness: 0.64, side: THREE.DoubleSide });
  const leafMatB = new THREE.MeshStandardMaterial({ map: createBotanicalLeafTex('#84aa8c', '#b0d2b6'), roughness: 0.68, side: THREE.DoubleSide });
  const petalCream = new THREE.MeshStandardMaterial({ color: 0xfff8f2, roughness: 0.55, side: THREE.DoubleSide });
  const petalBlush = new THREE.MeshStandardMaterial({ color: 0xf4cdd2, roughness: 0.55, side: THREE.DoubleSide });

  const rnd = makeRng(8842);
  const leafGeo = new THREE.CircleGeometry(0.032, 10);
  leafGeo.scale(0.88, 1.18, 1);

  for (let s = 0; s < 5; s++) {
    const ang = (s / 5) * Math.PI * 2 + 0.35;
    const spread = 0.11 + (s % 2) * 0.045;
    const topY = 0.44 + (s % 3) * 0.065;
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0.20, 0),
      new THREE.Vector3(Math.cos(ang) * spread * 0.35, 0.31, Math.sin(ang) * spread * 0.35),
      new THREE.Vector3(Math.cos(ang) * spread * 0.85, topY * 0.84, Math.sin(ang) * spread * 0.85),
      new THREE.Vector3(Math.cos(ang) * spread * 1.18, topY, Math.sin(ang) * spread * 1.18)
    ]);
    vg.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 14, 0.0055, 6, false), stemMat));

    // Individually angled oval eucalyptus leaves along each stem
    for (let li = 1; li <= 5; li++) {
      const t = 0.28 + (li / 6) * 0.66;
      const pt = curve.getPoint(t);
      [-1, 1].forEach((side) => {
        if (li === 5 && side === -1) return;
        const leaf = new THREE.Mesh(leafGeo, (li + s) % 2 === 0 ? leafMatA : leafMatB);
        leaf.position.set(pt.x + side * 0.018 * Math.cos(ang + 1.2), pt.y + (rnd() - 0.5) * 0.012, pt.z + side * 0.018 * Math.sin(ang + 1.2));
        leaf.rotation.set(-0.55 + (rnd() - 0.5) * 0.45, ang + side * 0.9, side * 0.35);
        leaf.scale.setScalar(0.75 + (1 - t) * 0.48);
        vg.add(leaf);
      });
    }

    // 3 delicate multi-petal cream & blush tulip/blossom buds on the taller stems
    if (s < 3) {
      const tip = curve.getPoint(1.0);
      const bud = new THREE.Group();
      bud.position.copy(tip);
      bud.rotation.set((rnd() - 0.5) * 0.4, ang, (rnd() - 0.5) * 0.4);
      const pMat = s === 1 ? petalBlush : petalCream;
      for (let pi = 0; pi < 5; pi++) {
        const pa = (pi / 5) * Math.PI * 2;
        const petal = new THREE.Mesh(new THREE.SphereGeometry(0.02, 8, 8), pMat);
        petal.scale.set(0.55, 1.35, 0.28);
        petal.position.set(Math.cos(pa) * 0.012, 0.018, Math.sin(pa) * 0.012);
        petal.rotation.set(0.28, -pa, 0);
        bud.add(petal);
      }
      vg.add(bud);
    }
  }
  return vg;
}

function buildStarBedsideLamp(brassMat, starLampMat, starLight) {
  const lg = new THREE.Group();
  // Weighted brushed-brass circular pedestal
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.11, 0.024, 24), brassMat);
  base.position.y = 0.012;
  // Gracefully arched crescent brass stem
  const stemCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.02, 0.024, 0),
    new THREE.Vector3(-0.08, 0.24, 0),
    new THREE.Vector3(-0.04, 0.44, 0),
    new THREE.Vector3(0.05, 0.48, 0),
    new THREE.Vector3(0.09, 0.40, 0)
  ]);
  const stem = new THREE.Mesh(new THREE.TubeGeometry(stemCurve, 22, 0.009, 8, false), brassMat);
  // Subtle brass finial ring connecting the hanging star
  const hanger = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.036, 10), brassMat);
  hanger.position.set(0.09, 0.375, 0);

  // Dimensional beveled 5-pointed glowing frosted-opal Star shade!
  const starShape = new THREE.Shape();
  const outerR = 0.115, innerR = 0.048;
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i / 10) * Math.PI * 2 + Math.PI / 2;
    const sx = Math.cos(a) * r;
    const sy = Math.sin(a) * r;
    if (i === 0) starShape.moveTo(sx, sy); else starShape.lineTo(sx, sy);
  }
  starShape.closePath();
  const starGeo = new THREE.ExtrudeGeometry(starShape, {
    depth: 0.042,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.014,
    bevelSegments: 2
  });
  starGeo.center();
  const starMesh = new THREE.Mesh(starGeo, starLampMat);
  starMesh.position.set(0.09, 0.27, 0);
  // Delicate crescent brass halo wrapping lightly behind the star
  const crescentRing = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.007, 8, 28, Math.PI * 1.45), brassMat);
  crescentRing.position.set(0.085, 0.27, -0.025);
  crescentRing.rotation.z = 0.65;

  starLight.position.set(0.09, 0.28, 0.06);
  lg.add(base, stem, hanger, starMesh, crescentRing, starLight);
  return { group: lg, starMesh };
}

function buildDetailedDisplayCabinet({ oakMat, creamMat, brassMat, sageMat, oatLinenMat, terraMat }) {
  const k = new THREE.Group();
  const w = 1.66, h = 1.78, d = 0.42, t = 0.036;
  const legH = 0.16;
  const cabinetBaseY = legH;
  const rattanMat = new THREE.MeshStandardMaterial({ map: createWovenRattanTex(), roughness: 0.9 });
  const leatherTabMat = new THREE.MeshStandardMaterial({ color: 0x6f4328, roughness: 0.72 });
  const pastelBlueMat = new THREE.MeshStandardMaterial({ map: createPastelBlueKnitTex(), roughness: 0.88 });

  // 4 Tapered angled Nordic oak legs with brass foot caps
  [[-w * 0.42, -d * 0.34], [w * 0.42, -d * 0.34], [-w * 0.42, d * 0.34], [w * 0.42, d * 0.34]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.015, legH, 10), oakMat);
    leg.position.set(lx, legH * 0.5, lz);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.032, 10), brassMat);
    foot.position.set(lx, 0.016, lz);
    k.add(leg, foot);
  });

  // Hollow outer shell (Top, Bottom, Left, Right + recessed cream beadboard Back panel)
  const bottomP = new THREE.Mesh(createRoundedBoxGeo(w, t, d, 0.006, 1), oakMat); bottomP.position.set(0, cabinetBaseY + t * 0.5, 0);
  const topP = new THREE.Mesh(createRoundedBoxGeo(w + 0.02, t, d + 0.02, 0.008, 1), oakMat); topP.position.set(0, cabinetBaseY + h - t * 0.5, 0);
  const leftP = new THREE.Mesh(new THREE.BoxGeometry(t, h - t * 2, d), oakMat); leftP.position.set(-w * 0.5 + t * 0.5, cabinetBaseY + h * 0.5, 0);
  const rightP = new THREE.Mesh(new THREE.BoxGeometry(t, h - t * 2, d), oakMat); rightP.position.set(w * 0.5 - t * 0.5, cabinetBaseY + h * 0.5, 0);
  const backP = new THREE.Mesh(new THREE.BoxGeometry(w - t * 2, h - t * 2, 0.018), creamMat); backP.position.set(0, cabinetBaseY + h * 0.5, -d * 0.5 + 0.015);
  // Central vertical divider + 2 horizontal shelves -> 6 genuinely hollow open cubbies!
  const midV = new THREE.Mesh(new THREE.BoxGeometry(t * 0.85, h - t * 2, d - 0.02), oakMat); midV.position.set(0, cabinetBaseY + h * 0.5, 0);
  const rowH = (h - t * 4) / 3;
  const s1Y = cabinetBaseY + t + rowH + t * 0.5;
  const s2Y = cabinetBaseY + t + rowH * 2 + t * 1.5;
  const shelf1 = new THREE.Mesh(new THREE.BoxGeometry(w - t * 2, t * 0.85, d - 0.02), oakMat); shelf1.position.set(0, s1Y, 0);
  const shelf2 = new THREE.Mesh(new THREE.BoxGeometry(w - t * 2, t * 0.85, d - 0.02), oakMat); shelf2.position.set(0, s2Y, 0);
  k.add(bottomP, topP, leftP, rightP, backP, midV, shelf1, shelf2);

  // Cubby 1 & 2 (Bottom row): Woven seagrass rattan storage baskets with leather pull tabs!
  const floor0Y = cabinetBaseY + t;
  [-0.395, 0.395].forEach((bx) => {
    const bsk = new THREE.Group();
    bsk.position.set(bx, floor0Y + 0.17, 0.02);
    const body = new THREE.Mesh(createRoundedBoxGeo(0.66, 0.34, 0.34, 0.02, 2), rattanMat);
    const rim = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.032, 0.36), oakMat); rim.position.y = 0.165;
    const tab = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.042, 0.02), leatherTabMat); tab.position.set(0, 0.09, 0.178);
    bsk.add(body, rim, tab);
    k.add(bsk);
  });

  // Cubby 3 (Middle-Left): 6 varied-height colorful books + tiny brass bookend
  const floor1Y = s1Y + t * 0.425;
  const bookSpecs = [
    [-0.64, 0.31, 0.048, 0x3b607e],
    [-0.58, 0.27, 0.042, 0xc86d54],
    [-0.52, 0.34, 0.052, 0xf2e4cc],
    [-0.45, 0.29, 0.046, 0x5c7c66],
    [-0.36, 0.28, 0.044, 0x8eaac4],
    [-0.27, 0.25, 0.040, 0xd8a85c]
  ];
  bookSpecs.forEach(([bx, bh, bw, col], bi) => {
    const bk = new THREE.Mesh(createRoundedBoxGeo(bw, bh, 0.24, 0.005, 1), new THREE.MeshStandardMaterial({ color: col, roughness: 0.72 }));
    bk.position.set(bx, floor1Y + bh * 0.5, 0.03);
    if (bi >= 4) { bk.rotation.z = -0.22; bk.position.y -= 0.01; }
    k.add(bk);
  });

  // Cubby 4 (Middle-Right): Stacked handmade ceramic bowls, mini cream pitcher & leaning winter art card
  const bowl1 = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.055, 0.055, 16), creamMat); bowl1.position.set(0.24, floor1Y + 0.028, 0.04);
  const bowl2 = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.048, 0.046, 16), sageMat); bowl2.position.set(0.24, floor1Y + 0.075, 0.04);
  const pitcherPts = [new THREE.Vector2(0.002, 0), new THREE.Vector2(0.048, 0.004), new THREE.Vector2(0.062, 0.07), new THREE.Vector2(0.036, 0.145), new THREE.Vector2(0.045, 0.17)];
  const pitcher = new THREE.Mesh(new THREE.LatheGeometry(pitcherPts, 18), creamMat); pitcher.position.set(0.45, floor1Y, 0.06);
  const card = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.30, 0.02), new THREE.MeshStandardMaterial({ map: createMiniArtTex(0), roughness: 0.55 }));
  card.position.set(0.58, floor1Y + 0.15, -0.09); card.rotation.set(-0.14, -0.18, 0);
  k.add(bowl1, bowl2, pitcher, card);

  // Cubby 5 (Top-Left): Small terracotta pot with trailing pothos vine draping over shelf edge!
  const floor2Y = s2Y + t * 0.425;
  const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.092, 0.068, 0.14, 16), terraMat); pot.position.set(-0.46, floor2Y + 0.07, 0.04);
  const leafM = new THREE.MeshStandardMaterial({ map: createBotanicalLeafTex('#367844', '#6ea872'), roughness: 0.60, side: THREE.DoubleSide });
  for (let vi = 0; vi < 4; vi++) {
    const startX = -0.46 + (vi - 1.5) * 0.032;
    const dropLen = 0.22 + (vi % 2) * 0.18;
    const vCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(startX, floor2Y + 0.14, 0.05),
      new THREE.Vector3(startX + (vi - 1.5) * 0.04, floor2Y + 0.16, 0.21),
      new THREE.Vector3(startX + (vi - 1.5) * 0.05, floor2Y + 0.02, 0.24),
      new THREE.Vector3(startX + (vi - 1.5) * 0.03, floor2Y - dropLen, 0.23)
    ]);
    k.add(new THREE.Mesh(new THREE.TubeGeometry(vCurve, 14, 0.0045, 5, false), leafM));
    for (let lf = 1; lf <= 4; lf++) {
      const p = vCurve.getPoint(lf / 4.2);
      const leaf = new THREE.Mesh(new THREE.CircleGeometry(0.028, 8), leafM);
      leaf.position.copy(p); leaf.rotation.set(-0.4, (lf % 2 ? 0.5 : -0.5), 0.25);
      k.add(leaf);
    }
  }
  k.add(pot);

  // Cubby 6 (Top-Right): Folded pastel-blue throw stack + miniature snow globe + reed diffuser
  const fold1 = new THREE.Mesh(createRoundedBoxGeo(0.28, 0.07, 0.26, 0.022, 2), pastelBlueMat); fold1.position.set(0.24, floor2Y + 0.036, 0.02);
  const fold2 = new THREE.Mesh(createRoundedBoxGeo(0.26, 0.064, 0.24, 0.022, 2), oatLinenMat); fold2.position.set(0.24, floor2Y + 0.098, 0.02);
  const sgBase = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.064, 0.045, 16), oakMat); sgBase.position.set(0.56, floor2Y + 0.022, 0.08);
  const sgGlass = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 12), new THREE.MeshPhysicalMaterial({ color: 0xe6f6ff, transparent: true, opacity: 0.42, roughness: 0.05, clearcoat: 1.0 })); sgGlass.position.set(0.56, floor2Y + 0.095, 0.08);
  const sgTree = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.068, 8), new THREE.MeshStandardMaterial({ color: 0x26623a })); sgTree.position.set(0.56, floor2Y + 0.08, 0.08);
  k.add(fold1, fold2, sgBase, sgGlass, sgTree);

  // Top surface decorations: arched brass-framed winter print + Nordic house tealight
  const topY = cabinetBaseY + h;
  const frameOuter = new THREE.Mesh(createRoundedBoxGeo(0.42, 0.50, 0.032, 0.012, 1), brassMat); frameOuter.position.set(-0.24, topY + 0.25, -0.08); frameOuter.rotation.x = -0.09;
  const frameArt = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.44), new THREE.MeshStandardMaterial({ map: createMiniArtTex(1), roughness: 0.5 })); frameArt.position.set(-0.24, topY + 0.25, -0.062); frameArt.rotation.x = -0.09;
  const houseBase = new THREE.Mesh(createRoundedBoxGeo(0.14, 0.14, 0.12, 0.01, 1), creamMat); houseBase.position.set(0.44, topY + 0.07, 0.04);
  const houseRoof = new THREE.Mesh(new THREE.ConeGeometry(0.115, 0.10, 4), creamMat); houseRoof.rotation.y = Math.PI / 4; houseRoof.position.set(0.44, topY + 0.19, 0.04);
  const houseGlow = new THREE.Mesh(new THREE.PlaneGeometry(0.038, 0.048), new THREE.MeshBasicMaterial({ color: 0xffcf70 })); houseGlow.position.set(0.44, topY + 0.065, 0.102);
  k.add(frameOuter, frameArt, houseBase, houseRoof, houseGlow);
  return k;
}

function buildOrnateChandelier(brassMat, pBulbMat, pLight) {
  const ch = new THREE.Group();
  const crystalMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.68, roughness: 0.04, clearcoat: 1.0, emissive: 0xffe4b8, emissiveIntensity: 0.2 });

  // Ceiling medallion rosette & slim brushed-brass downrod
  const rosette = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.04, 20), brassMat); rosette.position.y = 0.0;
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.56, 12), brassMat); rod.position.y = -0.28;
  const hub = new THREE.Mesh(new THREE.SphereGeometry(0.088, 18, 14), brassMat); hub.scale.set(1.15, 0.9, 1.15); hub.position.y = -0.58;
  const ringDecor = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.01, 8, 24), brassMat); ringDecor.rotation.x = Math.PI / 2; ringDecor.position.y = -0.58;
  const finial = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.13, 14), brassMat); finial.rotation.x = Math.PI; finial.position.y = -0.71;
  const bottomDrop = new THREE.Mesh(new THREE.OctahedronGeometry(0.042, 0), crystalMat); bottomDrop.scale.set(0.75, 1.4, 0.75); bottomDrop.position.y = -0.82;
  ch.add(rosette, rod, hub, ringDecor, finial, bottomDrop);

  // 8 Graceful sweeping S-curved brass arms in 2 balanced tiers w/ frosted opal globes & crystal drops
  const armCount = 8;
  for (let i = 0; i < armCount; i++) {
    const ang = (i / armCount) * Math.PI * 2;
    const isUpper = i % 2 === 0;
    const reach = isUpper ? 0.52 : 0.68;
    const endY = isUpper ? -0.44 : -0.60;
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(Math.cos(ang) * 0.08, -0.58, Math.sin(ang) * 0.08),
      new THREE.Vector3(Math.cos(ang) * (reach * 0.48), endY - 0.18, Math.sin(ang) * (reach * 0.48)),
      new THREE.Vector3(Math.cos(ang) * (reach * 0.88), endY - 0.05, Math.sin(ang) * (reach * 0.88)),
      new THREE.Vector3(Math.cos(ang) * reach, endY + 0.03, Math.sin(ang) * reach)
    ]);
    ch.add(new THREE.Mesh(new THREE.TubeGeometry(c, 16, 0.009, 7, false), brassMat));
    // Brass bobeche gallery cup + luminous frosted opal globe
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.028, 0.028, 14), brassMat);
    cup.position.set(Math.cos(ang) * reach, endY + 0.04, Math.sin(ang) * reach);
    const globe = new THREE.Mesh(new THREE.SphereGeometry(isUpper ? 0.086 : 0.095, 16, 12), pBulbMat);
    globe.position.set(Math.cos(ang) * reach, endY + 0.115, Math.sin(ang) * reach);
    // Tiny crystal droplet hanging beneath each brass elbow
    const dropPt = c.getPoint(0.55);
    const drop = new THREE.Mesh(new THREE.OctahedronGeometry(0.025, 0), crystalMat);
    drop.scale.set(0.7, 1.45, 0.7);
    drop.position.set(dropPt.x, dropPt.y - 0.048, dropPt.z);
    ch.add(cup, globe, drop);
  }

  pLight.position.set(0, -0.78, 0);
  ch.add(pLight);
  return ch;
}

export function buildCabinIkeaSuite({ floorY = 0.32 } = {}) {
  const group = new THREE.Group();
  const oakTex = createNordicOakTexture('#d8bd97', '#b49062', 2, 1);
  const darkWalnutTex = createNordicOakTexture('#7a5638', '#4d321c', 2, 1);
  const oakMat = new THREE.MeshStandardMaterial({ map: oakTex, roughness: 0.62 });
  const walnutMat = new THREE.MeshStandardMaterial({ map: darkWalnutTex, roughness: 0.56 });
  const birchMat = new THREE.MeshStandardMaterial({ color: 0xe6d2b4, roughness: 0.68 });
  const whiteWoodMat = new THREE.MeshStandardMaterial({ color: 0xf7f5f0, roughness: 0.56 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf8f3eb, roughness: 0.72 });
  const sageMat = new THREE.MeshStandardMaterial({ map: createLinenTexture('#a8b8a4', '#8e9e8a'), roughness: 0.88 });
  const oatLinenMat = new THREE.MeshStandardMaterial({ map: createLinenTexture('#ebe2d4', '#d4c6b2'), roughness: 0.88 });
  const terraMat = new THREE.MeshStandardMaterial({ color: 0xc87456, roughness: 0.84 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xe6be68, metalness: 0.74, roughness: 0.28 });
  const blkMat = new THREE.MeshStandardMaterial({ color: 0x1a1a20, roughness: 0.36 });

  // =========================================================================
  // 1. DESIGNER STATEMENT TABLE (Stadium-Pill Oak Top + Fluted Pedestals + Chairs)
  // =========================================================================
  const tableZone = new THREE.Group();
  tableZone.position.set(1.52, floorY, 1.56);
  tableZone.rotation.y = -0.22;
  tagEditable(tableZone, '🪵 北欧设计师白橡木大桌（宝丽来+唱片机）');

  const juteRug = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.48, 0.018, 36), new THREE.MeshStandardMaterial({ map: createLinenTexture('#cbb28e', '#a88c64'), roughness: 0.94 }));
  juteRug.position.y = 0.009; tableZone.add(juteRug);

  const pill = new THREE.Shape();
  const hw = 0.56, rad = 0.51;
  pill.absarc(-hw, 0, rad, Math.PI / 2, Math.PI * 1.5, false);
  pill.lineTo(hw, -rad);
  pill.absarc(hw, 0, rad, -Math.PI / 2, Math.PI / 2, false);
  pill.lineTo(-hw, rad);
  const topGeo = new THREE.ExtrudeGeometry(pill, { depth: 0.056, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.014, bevelSegments: 2 });
  topGeo.rotateX(-Math.PI / 2);
  const tabletop = new THREE.Mesh(topGeo, oakMat); tabletop.position.y = 0.72;
  [-0.58, 0.58].forEach((px) => {
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.24, 0.70, 18), oakMat); ped.position.set(px, 0.35, 0);
    const shoe = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.255, 0.05, 18), brassMat); shoe.position.set(px, 0.025, 0);
    tableZone.add(ped, shoe);
  });
  tableZone.add(tabletop);

  [[-0.36, 0.78, Math.PI], [0.42, -0.78, 0.12]].forEach(([cx, cz, ry]) => {
    const ch = new THREE.Group(); ch.position.set(cx, 0, cz); ch.rotation.y = ry;
    const seat = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.045, 0.44, 0.016, 1), oatLinenMat); seat.position.y = 0.44;
    const back = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.028, 8, 20, Math.PI), oakMat); back.position.set(0, 0.72, -0.18);
    [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.014, 0.44, 8), oakMat); leg.position.set(lx, 0.22, lz); ch.add(leg);
    });
    ch.add(seat, back); tableZone.add(ch);
  });

  // Tactile 3D Vintage Linen & Leather Polaroid Album sitting to the LEFT of the Polaroid Camera!
  function buildTablePhotoAlbum(brassMatRef) {
    const ab = new THREE.Group();
    const coverGreenMat = new THREE.MeshStandardMaterial({ color: 0x4b6352, roughness: 0.82 });
    const pageMat = new THREE.MeshStandardMaterial({ color: 0xf5eedf, roughness: 0.90 });
    const ribbonMat = new THREE.MeshStandardMaterial({ color: 0xb63232, roughness: 0.68 });
    const bodyBack = new THREE.Mesh(createRoundedBoxGeo(0.32, 0.016, 0.38, 0.004, 1), coverGreenMat); bodyBack.position.y = 0.008;
    const pages = new THREE.Mesh(createRoundedBoxGeo(0.298, 0.044, 0.356, 0.003, 1), pageMat); pages.position.set(0.006, 0.036, 0);
    const spine = new THREE.Mesh(createRoundedBoxGeo(0.028, 0.068, 0.384, 0.01, 2), coverGreenMat); spine.position.set(-0.15, 0.034, 0);
    const coverTop = new THREE.Mesh(createRoundedBoxGeo(0.32, 0.016, 0.38, 0.004, 1), coverGreenMat);
    coverTop.position.y = 0.062;
    const coverPlate = new THREE.Mesh(
      new THREE.PlaneGeometry(0.275, 0.335),
      new THREE.MeshStandardMaterial({ map: createPhotoAlbumCoverTex(), roughness: 0.78 })
    );
    coverPlate.rotation.x = -Math.PI / 2;
    coverPlate.position.set(0.012, 0.0765, 0);
    // Raised leather spine ribs & brass corner protectors
    [-0.12, -0.04, 0.04, 0.12].forEach((rz) => {
      const rib = new THREE.Mesh(new THREE.BoxGeometry(0.034, 0.072, 0.014), brassMatRef); rib.position.set(-0.15, 0.034, rz); ab.add(rib);
    });
    [[0.148, -0.178], [0.148, 0.178]].forEach(([cx, cz]) => {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.02, 0.036), brassMatRef); cap.position.set(cx, 0.064, cz); ab.add(cap);
    });
    const ribbon = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.004, 0.12), ribbonMat); ribbon.position.set(0.04, 0.056, 0.21); ribbon.rotation.y = 0.15;
    ab.add(bodyBack, pages, spine, coverTop, coverPlate, ribbon);
    return ab;
  }

  function buildArtisanCactusPlanter() {
    const cg = new THREE.Group();
    const creamPotMat = new THREE.MeshStandardMaterial({ color: 0xf4ece0, roughness: 0.66 });
    const terraPotMat = new THREE.MeshStandardMaterial({ color: 0xc27652, roughness: 0.76 });
    const soilMat = new THREE.MeshStandardMaterial({ color: 0x3b2d22, roughness: 0.96 });
    const pebbleMatA = new THREE.MeshStandardMaterial({ color: 0xd8d2c6, roughness: 0.8 });
    const pebbleMatB = new THREE.MeshStandardMaterial({ color: 0x9b948a, roughness: 0.86 });
    const cactusMat = new THREE.MeshStandardMaterial({ map: createCactusRibTex(), roughness: 0.74 });
    const spineMat = new THREE.MeshStandardMaterial({ color: 0xf0e4be, roughness: 0.6 });
    const flowerCoral = new THREE.MeshStandardMaterial({ color: 0xf07882, roughness: 0.5, side: THREE.DoubleSide });
    const flowerCream = new THREE.MeshStandardMaterial({ color: 0xffe4b8, roughness: 0.45, side: THREE.DoubleSide });

    // Sculpted two-tone ceramic planter via LatheGeometry
    const potPts = [
      new THREE.Vector2(0.002, 0), new THREE.Vector2(0.18, 0.004),
      new THREE.Vector2(0.24, 0.14), new THREE.Vector2(0.27, 0.30),
      new THREE.Vector2(0.26, 0.44), new THREE.Vector2(0.28, 0.465),
      new THREE.Vector2(0.24, 0.475)
    ];
    cg.add(new THREE.Mesh(new THREE.LatheGeometry(potPts, 28), terraPotMat));
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.268, 0.270, 0.15, 28, 1, true), creamPotMat);
    band.position.y = 0.36; cg.add(band);
    const soil = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.04, 24), soilMat); soil.position.y = 0.445; cg.add(soil);
    // Decorative river pebbles
    const pRng = makeRng(3318);
    for (let i = 0; i < 16; i++) {
      const a = pRng() * Math.PI * 2;
      const r = 0.08 + pRng() * 0.14;
      const p = new THREE.Mesh(new THREE.SphereGeometry(0.026 + pRng() * 0.012, 8, 6), i % 2 ? pebbleMatA : pebbleMatB);
      p.scale.set(1.2, 0.55, 0.9);
      p.position.set(Math.cos(a) * r, 0.468, Math.sin(a) * r);
      cg.add(p);
    }
    // Helper to build a blooming cactus flower
    function addBloom(parent, x, y, z, scale = 1) {
      const f = new THREE.Group(); f.position.set(x, y, z); f.scale.setScalar(scale);
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2;
        const pt = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 6), i % 2 === 0 ? flowerCoral : flowerCream);
        pt.scale.set(0.55, 1.35, 0.24);
        pt.position.set(Math.cos(a) * 0.024, 0.018, Math.sin(a) * 0.024);
        pt.rotation.set(0.55, -a, 0);
        f.add(pt);
      }
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffd258 }));
      center.position.y = 0.02; f.add(center);
      parent.add(f);
    }
    // Tall 12-ribbed Saguaro Cactus + 2 organically curved arms!
    const mainTrunk = new THREE.Mesh(new THREE.CapsuleGeometry(0.088, 0.72, 10, 18), cactusMat);
    mainTrunk.position.set(-0.04, 0.88, -0.02); cg.add(mainTrunk);
    const armCurveR = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.02, 0.76, -0.02),
      new THREE.Vector3(0.18, 0.78, -0.02),
      new THREE.Vector3(0.22, 0.96, 0.0),
      new THREE.Vector3(0.21, 1.12, 0.01)
    ]);
    const armR = new THREE.Mesh(new THREE.TubeGeometry(armCurveR, 16, 0.056, 12, false), cactusMat);
    const armCapR = new THREE.Mesh(new THREE.SphereGeometry(0.056, 12, 10), cactusMat); armCapR.position.set(0.21, 1.12, 0.01);
    const armCurveL = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.09, 0.90, -0.02),
      new THREE.Vector3(-0.22, 0.94, 0.02),
      new THREE.Vector3(-0.24, 1.10, 0.04)
    ]);
    const armL = new THREE.Mesh(new THREE.TubeGeometry(armCurveL, 14, 0.048, 12, false), cactusMat);
    const armCapL = new THREE.Mesh(new THREE.SphereGeometry(0.048, 12, 10), cactusMat); armCapL.position.set(-0.24, 1.10, 0.04);
    cg.add(armR, armCapR, armL, armCapL);

    // Medium Golden Barrel Cactus sitting beside the tall Saguaro
    const barrel = new THREE.Mesh(new THREE.SphereGeometry(0.11, 18, 14), cactusMat);
    barrel.scale.set(1.0, 0.92, 1.0); barrel.position.set(0.12, 0.56, 0.11);
    cg.add(barrel);

    // Delicate golden spine tufts along trunk ridge
    for (let si = 0; si < 18; si++) {
      const a = (si / 6) * Math.PI * 2;
      const y = 0.62 + Math.floor(si / 6) * 0.24;
      const sp = new THREE.Mesh(new THREE.ConeGeometry(0.006, 0.032, 4), spineMat);
      sp.position.set(-0.04 + Math.cos(a) * 0.094, y, -0.02 + Math.sin(a) * 0.094);
      sp.rotation.set(Math.sin(a) * 1.4, 0, -Math.cos(a) * 1.4);
      cg.add(sp);
    }
    // 3 sculpted coral-pink & cream cactus blossoms!
    addBloom(cg, -0.04, 1.32, -0.02, 1.15);
    addBloom(cg, 0.21, 1.17, 0.01, 0.85);
    addBloom(cg, 0.12, 0.66, 0.11, 0.92);
    return cg;
  }

  // Upgraded Tabletop Props: stoneware mug, fluted amber scented candle, Nordic ceramic vase w/ eucalyptus & blossoms, AND 3D Photo Album!
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.095, 14), creamMat); mug.position.set(-0.78, 0.84, -0.22);
  const candle = buildSculptedCandle(); candle.group.position.set(-0.46, 0.79, -0.26);
  const vase = buildNordicVaseWithEucalyptus(); vase.position.set(0.04, 0.79, -0.34);
  const tableAlbum = buildTablePhotoAlbum(brassMat);
  tableAlbum.position.set(-0.76, 0.79, 0.14);
  tableAlbum.rotation.y = 0.22;
  tagInteractive(tableAlbum, { type: 'cabinPhotoAlbum', label: '📖 宝丽来精装相册（点击翻开相册，每页可放 4 张照片，支持翻页！）' });
  tableZone.add(mug, candle.group, vase, tableAlbum);

  // Interactive POLAROID CAMERA + Real-Time Developing Ejected Print!
  const polaroidHolder = new THREE.Group();
  polaroidHolder.position.set(-0.34, 0.79, 0.18);
  polaroidHolder.rotation.y = -0.35;
  polaroidHolder.scale.setScalar(1.38);
  const polaroidBodyMount = new THREE.Group();
  polaroidHolder.add(polaroidBodyMount);

  const devCanvas = makeCanvas(280, 336);
  const devCtx = devCanvas.getContext('2d');
  drawDevelopingPrintFrame(devCtx, 280, 336, null, 0.0, 'Cozy Cabin · 2026');
  const devTex = new THREE.CanvasTexture(devCanvas);
  devTex.colorSpace = THREE.SRGBColorSpace;
  const ejectedPrint = new THREE.Mesh(
    new THREE.PlaneGeometry(0.145, 0.174),
    new THREE.MeshBasicMaterial({ map: devTex, side: THREE.DoubleSide })
  );
  // Positioned right out of the front film slot so ZERO clipping with BEAGLE SCOUTS bezel!
  ejectedPrint.rotation.x = -Math.PI * 0.26;
  ejectedPrint.position.set(0, 0.034, 0.156);
  ejectedPrint.visible = false;
  polaroidHolder.add(ejectedPrint);

  let activePolaroid = 'beagle_scouts';
  let activeCameraRef = null;
  function setPolaroid(modelKey) {
    activePolaroid = POLAROID_MODELS[modelKey] ? modelKey : 'beagle_scouts';
    while (polaroidBodyMount.children.length > 0) polaroidBodyMount.remove(polaroidBodyMount.children[0]);
    const cam = buildPolaroidCamera(activePolaroid);
    tagInteractive(cam, { type: 'cabinPolaroid', label: `📸 双击机身或点红色快门拍照！当前：${POLAROID_MODELS[activePolaroid].name}` });
    polaroidBodyMount.add(cam);
    activeCameraRef = cam;
    return POLAROID_MODELS[activePolaroid];
  }
  setPolaroid('beagle_scouts');

  let flashT = 0, ejectT = 0, developT = 0, developDrawAcc = 0, developingActive = false;
  let discardT = 0, shutterPressT = 0, curIsDarkslide = false, activeDurationSec = 4.8;
  let devSourceCanvas = null, devCaption = 'Cozy Cabin · 2026';
  const flashLight = new THREE.PointLight(0xffffff, 0, 4.5); flashLight.position.set(-0.34, 1.15, 0.38);
  tableZone.add(polaroidHolder, flashLight);

  // Interactive SWITCHABLE DESIGNER TURNTABLE Holder (4 Iconic Styles!)
  const turntableHolder = new THREE.Group();
  turntableHolder.position.set(0.36, 0.79, -0.02);
  turntableHolder.rotation.y = 0.08;
  const labelMat = new THREE.MeshBasicMaterial({ map: createVinylLabelTex(VINYL_ALBUMS[0]) });
  let activeTurntableKey = 'walnut_classic';
  let activeTT = null;

  function setTurntableStyle(styleKey) {
    activeTurntableKey = TURNTABLE_STYLES[styleKey] ? styleKey : 'walnut_classic';
    while (turntableHolder.children.length > 0) turntableHolder.remove(turntableHolder.children[0]);
    activeTT = buildTurntableModel(activeTurntableKey, { walnutMat, birchMat, creamMat, brassMat, blkMat, labelMat });
    tagInteractive(activeTT.group, { type: 'cabinTurntable', label: `🎵 点击播放/暂停黑胶！款式：${TURNTABLE_STYLES[activeTurntableKey].name}` });
    turntableHolder.add(activeTT.group);
    return TURNTABLE_STYLES[activeTurntableKey];
  }
  setTurntableStyle('walnut_classic');
  tableZone.add(turntableHolder);

  // Beside-table Wooden Vinyl Record Crate displaying all 5 Album Sleeves!
  const crate = new THREE.Group(); crate.position.set(1.16, 0, -0.18); crate.rotation.y = -0.3;
  const crBase = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.24, 0.36), birchMat); crBase.position.y = 0.12; crate.add(crBase);
  VINYL_ALBUMS.forEach((alb, ai) => {
    const slv = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.38, 0.018), new THREE.MeshBasicMaterial({ map: createAlbumSleeveTex(alb) }));
    slv.position.set(0, 0.30, -0.10 + ai * 0.052); slv.rotation.x = -0.14; crate.add(slv);
  });
  tableZone.add(crate);
  group.add(tableZone);

  // =========================================================================
  // 2. BLUE-AND-WHITE STRIPED NORDIC BED + SPECIAL STAR BEDSIDE LAMP
  // =========================================================================
  const bedGroup = new THREE.Group(); bedGroup.position.set(-2.35, floorY, 2.32); bedGroup.rotation.y = Math.PI / 2;
  tagEditable(bedGroup, '🛏️ 蓝白条纹北欧双人床');
  const cottonBumpTex = createCottonWeaveBumpTex();
  const stripeDuvetMat = new THREE.MeshPhysicalMaterial({ map: createBlueWhiteStripeTex(), bumpMap: cottonBumpTex, bumpScale: 0.015, roughness: 1.0, metalness: 0.0, specularIntensity: 0.03, envMapIntensity: 0.06, sheen: 0.05, sheenRoughness: 0.98 });
  const pastelBlueKnitMat = new THREE.MeshPhysicalMaterial({ map: createPastelBlueKnitTex(), bumpMap: cottonBumpTex, bumpScale: 0.022, roughness: 1.0, metalness: 0.0, specularIntensity: 0.03, envMapIntensity: 0.06, sheen: 0.06, sheenRoughness: 0.98 });
  const crispWhiteBedMat = new THREE.MeshPhysicalMaterial({ color: 0xfbfdff, bumpMap: cottonBumpTex, bumpScale: 0.014, roughness: 1.0, metalness: 0.0, specularIntensity: 0.03, envMapIntensity: 0.06, sheen: 0.05, sheenRoughness: 0.98 });
  const paleBluePillowMat = new THREE.MeshPhysicalMaterial({ color: 0xbfd9f0, bumpMap: cottonBumpTex, bumpScale: 0.015, roughness: 1.0, metalness: 0.0, specularIntensity: 0.03, envMapIntensity: 0.06, sheen: 0.05, sheenRoughness: 0.98 });

  const bFrame = new THREE.Mesh(createRoundedBoxGeo(1.74, 0.18, 2.14, 0.03, 2), whiteWoodMat); bFrame.position.y = 0.28;
  [[-0.76, -0.94], [0.76, -0.94], [-0.76, 0.94], [0.76, 0.94]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.024, 0.22, 8), birchMat); leg.position.set(lx, 0.11, lz); bedGroup.add(leg);
  });
  // Slatted Nordic White/Birch Headboard with top oak rail
  const hbRailTop = new THREE.Mesh(createRoundedBoxGeo(1.76, 0.08, 0.09, 0.015, 1), oakMat); hbRailTop.position.set(0, 1.18, -1.03);
  const hbRailBot = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.07, 0.07), whiteWoodMat); hbRailBot.position.set(0, 0.38, -1.03);
  bedGroup.add(hbRailTop, hbRailBot);
  [-0.82, 0.82].forEach((px) => {
    const post = new THREE.Mesh(createRoundedBoxGeo(0.08, 0.92, 0.08, 0.014, 1), whiteWoodMat); post.position.set(px, 0.72, -1.03); bedGroup.add(post);
  });
  for (let s = -6; s <= 6; s++) {
    const slat = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.76, 8), whiteWoodMat);
    slat.position.set(s * 0.118, 0.78, -1.03); bedGroup.add(slat);
  }
  const mattress = new THREE.Mesh(createRoundedBoxGeo(1.64, 0.24, 2.04, 0.05, 2), crispWhiteBedMat); mattress.position.y = 0.46;
  const duvet = new THREE.Mesh(createRoundedBoxGeo(1.72, 0.14, 1.44, 0.055, 2), stripeDuvetMat); duvet.position.set(0, 0.585, 0.30);
  // Crisp folded-back white sheet cuff
  const sheetCuff = new THREE.Mesh(createRoundedBoxGeo(1.73, 0.065, 0.24, 0.032, 2), crispWhiteBedMat); sheetCuff.position.set(0, 0.652, -0.34);
  // Soft pastel-blue cable-knit throw blanket across the foot
  const throwBlanket = new THREE.Mesh(createRoundedBoxGeo(1.74, 0.08, 0.48, 0.036, 2), pastelBlueKnitMat); throwBlanket.position.set(0, 0.638, 0.76);
  // 4 plump layered pillows (2 crisp white back pillows + 2 pastel-blue/striped accent pillows)
  [
    [-0.42, 0.65, -0.78, 0.62, 0.17, 0.38, crispWhiteBedMat],
    [0.42, 0.65, -0.78, 0.62, 0.17, 0.38, crispWhiteBedMat],
    [-0.24, 0.71, -0.58, 0.48, 0.16, 0.32, paleBluePillowMat],
    [0.28, 0.71, -0.56, 0.44, 0.15, 0.30, stripeDuvetMat]
  ].forEach(([px, py, pz, pw, ph, pd, pm], pi) => {
    const p = new THREE.Mesh(createRoundedBoxGeo(pw, ph, pd, 0.058, 2), pm);
    p.position.set(px, py, pz); p.rotation.x = 0.28; p.rotation.y = (pi === 2 ? 0.08 : pi === 3 ? -0.10 : 0);
    bedGroup.add(p);
  });
  bedGroup.add(bFrame, mattress, duvet, sheetCuff, throwBlanket);
  tagInteractive(bedGroup, { type: 'cabinBed', label: '🛏️ 蓝白条纹北欧双人床（双击两下躺下休息，仰望吊灯与壁炉暖火～）' });
  group.add(bedGroup);

  // Upgraded Oak Drawer Nightstand + Sculpted Star & Crescent Brass Bedside Lamp (positioned clearly beside bed headboard!)
  const nightstand = new THREE.Group(); nightstand.position.set(-3.16, floorY, 1.32);
  const nsLegs = [[-0.18, -0.16], [0.18, -0.16], [-0.18, 0.16], [0.18, 0.16]];
  nsLegs.forEach(([lx, lz]) => {
    const nl = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.012, 0.16, 8), oakMat);
    nl.position.set(lx, 0.08, lz); nightstand.add(nl);
  });
  const nsBody = new THREE.Mesh(createRoundedBoxGeo(0.48, 0.32, 0.42, 0.018, 1), whiteWoodMat); nsBody.position.y = 0.32;
  const nsTop = new THREE.Mesh(createRoundedBoxGeo(0.50, 0.032, 0.44, 0.01, 1), oakMat); nsTop.position.y = 0.49;
  const nsDrawer = new THREE.Mesh(createRoundedBoxGeo(0.40, 0.14, 0.02, 0.008, 1), paleBluePillowMat); nsDrawer.position.set(0, 0.38, 0.21);
  const nsKnob = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 8), brassMat); nsKnob.position.set(0, 0.38, 0.23);
  const starLampMat = new THREE.MeshStandardMaterial({ color: 0xfff6e0, emissive: 0xffd288, emissiveIntensity: 1.55, roughness: 0.22 });
  const starLight = new THREE.PointLight(0xffd288, 2.2, 6.2, 1.4);
  const starLamp = buildStarBedsideLamp(brassMat, starLampMat, starLight);
  starLamp.group.position.set(-0.04, 0.506, -0.02);
  nightstand.add(nsBody, nsTop, nsDrawer, nsKnob, starLamp.group);
  group.add(nightstand);

  // =========================================================================
  // 3. DETAILED HOLLOW 2×3 CABINET + ARTISAN BLOOMING CACTUS + ORNATE CHANDELIER
  // (Removed ugly tripod floor lamp behind carousel!)
  // =========================================================================
  const kallax = buildDetailedDisplayCabinet({ oakMat, creamMat, brassMat, sageMat, oatLinenMat, terraMat });
  kallax.position.set(3.26, floorY, 0.15);
  kallax.rotation.y = -Math.PI / 2;
  tagEditable(kallax, '🗄️ 北欧六格镂空展示收纳柜');
  group.add(kallax);

  const cactusPlanter = buildArtisanCactusPlanter();
  cactusPlanter.position.set(3.16, floorY, 2.68);
  tagEditable(cactusPlanter, '🌵 陶瓷盆栽开花仙人掌');
  group.add(cactusPlanter);

  // Artistic French-Nordic 8-Globe Brushed-Brass Branching Chandelier!
  const pBulbMat = new THREE.MeshStandardMaterial({ color: 0xfff8ea, emissive: 0xffd288, emissiveIntensity: 1.48, roughness: 0.2 });
  const pLight = new THREE.PointLight(0xffd288, 3.6, 16, 1.15);
  const chandelier = buildOrnateChandelier(brassMat, pBulbMat, pLight);
  chandelier.position.set(0, 3.88, 0.35);
  group.add(chandelier);

  const audio = createVinylAudioPlayer();
  let curAlbum = VINYL_ALBUMS[0];
  let armAngle = 0.0;

  function applyLightTemp(mode) {
    const hex = mode === 'cool' ? 0xd2ecff : mode === 'neutral' ? 0xfff4e2 : 0xffcc88;
    const em = mode === 'cool' ? 0xb4dcff : mode === 'neutral' ? 0xffeed0 : 0xffc472;
    [starLight, pLight].forEach((lt) => lt.color.setHex(hex));
    [starLampMat, pBulbMat].forEach((m) => m.emissive.setHex(em));
  }

  function pressPolaroidShutterAnim() {
    shutterPressT = 1.0;
  }

  function startDevelopingPrint(gradedCanvas, caption = 'Cozy Cabin · 2026', opts = {}) {
    devSourceCanvas = gradedCanvas || null;
    devCaption = caption || 'Cozy Cabin · 2026';
    curIsDarkslide = Boolean(opts.isDarkslide);
    activeDurationSec = Math.max(2.6, Math.min(8.5, Number(opts.developDurationSec) || 4.8));
    discardT = 0;
    flashT = curIsDarkslide ? 0.25 : 1.0;
    ejectT = 1.0;
    developT = curIsDarkslide ? 1.0 : 0.0;
    developDrawAcc = 0.0;
    developingActive = !curIsDarkslide;
    ejectedPrint.visible = true;
    ejectedPrint.position.set(0, 0.034, 0.156);
    ejectedPrint.rotation.set(-Math.PI * 0.26, 0, 0);
    drawDevelopingPrintFrame(devCtx, 280, 336, devSourceCanvas, curIsDarkslide ? 1.0 : 0.0, devCaption, curIsDarkslide);
    devTex.needsUpdate = true;
  }

  function discardEjectedPrint() {
    if (!ejectedPrint.visible) return;
    discardT = 1.0;
    developingActive = false;
  }

  function getPolaroidWorldFocusPose() {
    polaroidHolder.updateWorldMatrix(true, false);
    const target = new THREE.Vector3(0, 0.10, 0.24);
    const pos = new THREE.Vector3(0.06, 0.28, 0.92);
    polaroidHolder.localToWorld(target);
    polaroidHolder.localToWorld(pos);
    return { pos, target };
  }

  function getBedLieDownPose() {
    bedGroup.updateWorldMatrix(true, false);
    // Head resting comfortably on the white/pastel-blue pillows looking upward across chandelier & hollow cabinet!
    const pos = new THREE.Vector3(0.0, 0.96, -0.62);
    const target = new THREE.Vector3(0.22, 2.38, 2.65);
    bedGroup.localToWorld(pos);
    bedGroup.localToWorld(target);
    return { pos, target };
  }

  return {
    group,
    setPolaroid,
    getActivePolaroidInfo: () => POLAROID_MODELS[activePolaroid],
    setTurntableStyle,
    snapPolaroid() {
      startDevelopingPrint(devSourceCanvas, devCaption);
      return POLAROID_MODELS[activePolaroid];
    },
    startDevelopingPrint,
    discardEjectedPrint,
    pressPolaroidShutterAnim,
    getDevelopProgress: () => (developingActive ? Math.min(1, developT) : 1),
    getPolaroidWorldFocusPose,
    getBedLieDownPose,
    setVinylAlbum(albumId) {
      curAlbum = audio.setAlbum(albumId);
      labelMat.map = createVinylLabelTex(curAlbum);
      labelMat.needsUpdate = true;
      return curAlbum;
    },
    toggleVinylPlay(forceState = null) {
      const want = forceState !== null ? forceState : !audio.isPlaying();
      if (want) audio.play(curAlbum.id); else audio.stop();
      return { playing: audio.isPlaying(), album: curAlbum };
    },
    stopAudio: () => audio.stop(),
    getVinylState: () => ({ playing: audio.isPlaying(), album: curAlbum }),
    applyLightTemp,
    update(dt, elapsed) {
      const flicker = 0.92 + Math.sin(elapsed * 11) * 0.12 + Math.cos(elapsed * 17) * 0.06;
      candle.flameGroup.scale.set(0.95 + Math.sin(elapsed * 14) * 0.08, flicker, 0.95);
      candle.candleLight.intensity = 1.05 + Math.sin(elapsed * 12) * 0.18;
      if (activeTT) {
        if (audio.isPlaying()) {
          activeTT.vinylDisc.rotation.y -= dt * 2.2;
          armAngle += (0.42 - armAngle) * Math.min(1, dt * 4.5);
          activeTT.ledMat.color.setHex(0x38ff8c);
        } else {
          armAngle += (0.0 - armAngle) * Math.min(1, dt * 4.5);
          activeTT.ledMat.color.setHex(0x666666);
        }
        activeTT.tonePivot.rotation.y = armAngle;
      }
      if (flashT > 0) {
        flashT = Math.max(0, flashT - dt * 4.8);
        flashLight.intensity = flashT * 8.5;
      }
      if (shutterPressT > 0) {
        shutterPressT = Math.max(0, shutterPressT - dt * 5.0);
        const sm = activeCameraRef?.userData?.redShutterMesh;
        if (sm) sm.position.z = (activeCameraRef.userData.shutterBaseZ || 0.086) - Math.sin(shutterPressT * Math.PI) * 0.016;
      }
      if (ejectT > 0) {
        ejectT = Math.max(0, ejectT - dt * 0.9);
        const eased = 1 - Math.pow(1 - (1 - ejectT), 3);
        ejectedPrint.position.set(0, 0.034 + eased * 0.038, 0.156 + eased * 0.16);
      }
      if (discardT > 0) {
        discardT = Math.max(0, discardT - dt * 1.45);
        const t = 1 - discardT;
        ejectedPrint.position.set(t * 0.36, 0.072 + Math.sin(t * Math.PI) * 0.16, 0.316 + t * 0.24);
        ejectedPrint.rotation.set(-Math.PI * 0.26 + t * 2.1, t * 0.85, t * 1.2);
        if (discardT <= 0) ejectedPrint.visible = false;
      }
      if (developingActive) {
        developT = Math.min(1, developT + dt / activeDurationSec);
        developDrawAcc += dt;
        if (developDrawAcc >= 0.065 || developT >= 1) {
          developDrawAcc = 0;
          drawDevelopingPrintFrame(devCtx, 280, 336, devSourceCanvas, developT, devCaption, false);
          devTex.needsUpdate = true;
        }
        if (developT >= 1) developingActive = false;
      }
    }
  };
}
