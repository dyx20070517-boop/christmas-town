import * as THREE from 'three';
import { createRoundedBoxGeo } from './proModelingKit.js?v=202612202100';
import { tagEditable, tagInteractive } from './helpers.js?v=202612071825';

export const POLAROID_MODELS = {
  beagle_scouts: { key: 'beagle_scouts', label: '🐶 史努比600', name: 'Polaroid 600 · Beagle Scouts 联名款 (est. 1974)' },
  sx70: { key: 'sx70', label: '🎞️ SX-70', name: 'Polaroid SX-70 Original 经典折叠单反 (1972)' },
  onestep_rainbow: { key: 'onestep_rainbow', label: '🌈 彩虹OneStep', name: 'Polaroid OneStep Rainbow 彩虹经典款 (1977)' },
  slr680: { key: 'slr680', label: '📷 SLR 680', name: 'Polaroid SLR 680 声呐自动对焦旗舰 (1982)' }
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

function createPolaroidHoodTex() {
  const key = 'polHood';
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(384, 160);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e5dac7'; ctx.fillRect(0, 0, 384, 160);
  ctx.strokeStyle = '#c8baa2'; ctx.lineWidth = 5; ctx.strokeRect(4, 4, 376, 152);
  // Subtle mountain line art behind logo matching Ref Photo 1
  ctx.fillStyle = 'rgba(182, 174, 158, 0.42)';
  ctx.beginPath(); ctx.moveTo(0, 156); ctx.lineTo(96, 86); ctx.lineTo(175, 134); ctx.lineTo(255, 78); ctx.lineTo(384, 156); ctx.fill();
  ctx.strokeStyle = 'rgba(155, 148, 134, 0.55)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(285, 58, 16, 0, Math.PI * 2); ctx.arc(305, 54, 18, 0, Math.PI * 2); ctx.stroke();
  // Burnt-orange Polaroid rounded pill logo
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
  // Subtle warm camp sky gradient
  const bg = ctx.createLinearGradient(0, 0, 0, 176);
  bg.addColorStop(0, '#f4ebd8'); bg.addColorStop(1, '#e6d6bc');
  ctx.fillStyle = bg; ctx.fillRect(6, 6, 244, 164);
  ctx.strokeStyle = '#ee7a1e'; ctx.lineWidth = 10; ctx.strokeRect(5, 5, 246, 166);
  // Cute Snoopy Beagle Scout illustration matching Ref Photo 1!
  ctx.save(); ctx.translate(128, 102); ctx.strokeStyle = '#201e1c'; ctx.lineWidth = 3.5;
  // Torso
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(2, 42, 22, 32, 0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // Burnt-orange scout neckerchief
  ctx.fillStyle = '#ec7a1c'; ctx.beginPath(); ctx.moveTo(-12, 22); ctx.lineTo(18, 22); ctx.lineTo(4, 38); ctx.closePath(); ctx.fill(); ctx.stroke();
  // Head & iconic snout
  ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(-10, -10, 32, 20, -0.18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(12, -2, 22, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // Floppy black ear
  ctx.fillStyle = '#1d1b18'; ctx.beginPath(); ctx.ellipse(22, 6, 10, 19, -0.25, 0, Math.PI * 2); ctx.fill();
  // Nose & happy eye
  ctx.beginPath(); ctx.arc(-40, -12, 6.5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(-8, -14, 3.2, 0, Math.PI * 2); ctx.fill();
  // Ranger Scout Hat (olive-grey-brown)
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

function createInstantPhotoTex() {
  const key = 'instantPrint';
  if (_ciCache.has(key)) return _ciCache.get(key);
  const c = makeCanvas(256, 304);
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#faf8f2'; ctx.fillRect(0, 0, 256, 304);
  const g = ctx.createLinearGradient(0, 20, 0, 220);
  g.addColorStop(0, '#2e4e6e'); g.addColorStop(1, '#f4b898');
  ctx.fillStyle = g; ctx.fillRect(20, 20, 216, 204);
  ctx.fillStyle = '#245838'; ctx.beginPath(); ctx.moveTo(128, 60); ctx.lineTo(70, 198); ctx.lineTo(186, 198); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffe684'; ctx.beginPath(); ctx.arc(128, 60, 12, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#3a322c'; ctx.font = 'italic 20px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText('Cozy Cabin · 2026', 128, 268);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  _ciCache.set(key, tex); return tex;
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

  if (modelKey === 'sx70') {
    const chrome = new THREE.MeshStandardMaterial({ color: 0xeef2f7, metalness: 0.32, roughness: 0.24, emissive: 0x26282e, emissiveIntensity: 0.12 });
    const leather = new THREE.MeshStandardMaterial({ color: 0x8f4e28, roughness: 0.72 });
    const base = new THREE.Mesh(createRoundedBoxGeo(0.22, 0.05, 0.34, 0.012, 2), chrome); base.position.y = 0.025;
    const baseL = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.054, 0.26), leather); baseL.position.set(0, 0.025, 0.01);
    const hood = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.16, 0.22), chrome); hood.position.set(0, 0.12, -0.04); hood.rotation.x = -0.35;
    const face = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.13, 0.04), leather); face.position.set(0, 0.10, 0.08);
    const lensRing = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.05, 0.03, 20), chrome); lensRing.rotation.x = Math.PI / 2; lensRing.position.set(0, 0.10, 0.11);
    const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.034, 20), glassLensMat); lens.rotation.x = Math.PI / 2; lens.position.set(0, 0.10, 0.115);
    const shutter = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 12), new THREE.MeshStandardMaterial({ color: 0xc92828 })); shutter.rotation.x = Math.PI / 2; shutter.position.set(0.072, 0.10, 0.11);
    g.add(base, baseL, hood, face, lensRing, lens, shutter);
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
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.026, 12), new THREE.MeshStandardMaterial({ color: 0xe02828 })); btn.rotation.x = Math.PI / 2; btn.position.set(0.08, 0.09, 0.155);
    g.add(body, face, lens, btn);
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
    g.add(base, body, flashBar, sonar, flashLens, lens);
  } else {
    // DEFAULT: FAITHFUL REPLICA OF USER'S POLAROID 600 "BEAGLE SCOUTS" (est. 1974)!
    const greenMat = new THREE.MeshStandardMaterial({ color: 0x246036, roughness: 0.42 });
    const creamMat = new THREE.MeshStandardMaterial({ color: 0xe6dcc9, roughness: 0.46 });
    const orangeMat = new THREE.MeshStandardMaterial({ color: 0xec7a1c, roughness: 0.36 });
    const slotMat = new THREE.MeshStandardMaterial({ color: 0x161816, roughness: 0.85 });

    // 1. Lower sculpted forest-green chassis + sloped pyramid rear housing
    const lowerBase = new THREE.Mesh(createRoundedBoxGeo(0.255, 0.072, 0.28, 0.014, 2), greenMat); lowerBase.position.set(0, 0.036, 0.01);
    const rearWedge = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.165, 0.19, 4), greenMat);
    rearWedge.rotation.y = Math.PI / 4; rearWedge.scale.set(1.12, 1.0, 1.05); rearWedge.position.set(0, 0.12, -0.075);
    // Film ejection slot + cream `BEAGLE SCOUTS est. 1974` front bar!
    const badgeBar = new THREE.Mesh(new THREE.PlaneGeometry(0.23, 0.028), new THREE.MeshBasicMaterial({ map: createBeagleBadgeTex() }));
    badgeBar.position.set(0, 0.056, 0.158);
    const slot = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.016, 0.016), slotMat); slot.position.set(0, 0.026, 0.152);
    // Cream flat deck lip protruding forward
    const lip = new THREE.Mesh(createRoundedBoxGeo(0.242, 0.032, 0.20, 0.008, 2), creamMat); lip.position.set(0, 0.084, 0.048);

    // 2. Central Cream Faceplate w/ Snoopy Beagle Scout Panel, Recessed Lens & Orange Viewfinder!
    const face = new THREE.Mesh(createRoundedBoxGeo(0.236, 0.105, 0.072, 0.01, 2), creamMat); face.position.set(0, 0.145, 0.036);
    const snoopyPlaque = new THREE.Mesh(new THREE.PlaneGeometry(0.088, 0.064), new THREE.MeshBasicMaterial({ map: createBeagleScoutsSnoopyTex() }));
    snoopyPlaque.position.set(-0.066, 0.146, 0.076);
    const lensFrame = new THREE.Mesh(new THREE.BoxGeometry(0.064, 0.068, 0.022), orangeMat); lensFrame.position.set(0.008, 0.146, 0.070);
    const lensGlass = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.026, 18), glassLensMat); lensGlass.rotation.x = Math.PI / 2; lensGlass.position.set(0.008, 0.146, 0.072);
    const vfFrame = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.074, 0.022), orangeMat); vfFrame.position.set(0.078, 0.142, 0.070);
    const vfGlass = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.036, 0.026), glassLensMat); vfGlass.position.set(0.078, 0.155, 0.072);
    // Chunky orange shutter button on left grip side + white ribbed trigger cap
    const gripSide = new THREE.Mesh(createRoundedBoxGeo(0.036, 0.044, 0.072, 0.008, 2), greenMat); gripSide.position.set(-0.142, 0.078, 0.045);
    const shutter = new THREE.Mesh(createRoundedBoxGeo(0.026, 0.032, 0.034, 0.005, 1), orangeMat); shutter.position.set(-0.142, 0.076, 0.082);
    const whiteGrip = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.024, 0.014), new THREE.MeshStandardMaterial({ color: 0xffffff })); whiteGrip.position.set(-0.142, 0.076, 0.10);

    // 3. Raised Clamshell Forest-Green Flash Hood (`Polaroid` Orange Pill Badge + Fresnel Flash!)
    const strutL = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.085, 0.05), creamMat); strutL.position.set(-0.108, 0.21, 0.04);
    const strutR = strutL.clone(); strutR.position.x = 0.108;
    const hood = new THREE.Mesh(createRoundedBoxGeo(0.256, 0.086, 0.135, 0.016, 2), greenMat); hood.position.set(0, 0.268, 0.048);
    const hoodFront = new THREE.Mesh(new THREE.PlaneGeometry(0.145, 0.062), new THREE.MeshBasicMaterial({ map: createPolaroidHoodTex() }));
    hoodFront.position.set(-0.042, 0.268, 0.120);
    const flashPane = new THREE.Mesh(new THREE.PlaneGeometry(0.076, 0.058), new THREE.MeshStandardMaterial({ map: createFresnelFlashTex(), roughness: 0.24 }));
    flashPane.position.set(0.076, 0.268, 0.120);

    // 4. Burnt-orange woven camera strap curling out the back onto the tabletop!
    const strapCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.07, 0.03, -0.14), new THREE.Vector3(-0.16, 0.012, -0.22), new THREE.Vector3(-0.10, 0.01, -0.32), new THREE.Vector3(0.04, 0.01, -0.28)
    ]);
    const strap = new THREE.Mesh(new THREE.TubeGeometry(strapCurve, 18, 0.008, 6, false), orangeMat);
    g.add(lowerBase, rearWedge, badgeBar, slot, lip, face, snoopyPlaque, lensFrame, lensGlass, vfFrame, vfGlass, gripSide, shutter, whiteGrip, strutL, strutR, hood, hoodFront, flashPane, strap);
  }
  return g;
}

export function buildCabinIkeaSuite({ floorY = 0.32 } = {}) {
  const group = new THREE.Group();
  const oakTex = createNordicOakTexture('#d8bd97', '#b49062', 2, 1);
  const darkWalnutTex = createNordicOakTexture('#7a5638', '#4d321c', 2, 1);
  const oakMat = new THREE.MeshStandardMaterial({ map: oakTex, roughness: 0.62 });
  const walnutMat = new THREE.MeshStandardMaterial({ map: darkWalnutTex, roughness: 0.56 });
  const birchMat = new THREE.MeshStandardMaterial({ color: 0xe6d2b4, roughness: 0.68 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xf8f3eb, roughness: 0.72 });
  const sageMat = new THREE.MeshStandardMaterial({ map: createLinenTexture('#a8b8a4', '#8e9e8a'), roughness: 0.88 });
  const oatLinenMat = new THREE.MeshStandardMaterial({ map: createLinenTexture('#ebe2d4', '#d4c6b2'), roughness: 0.88 });
  const terraMat = new THREE.MeshStandardMaterial({ color: 0xc87456, roughness: 0.84 });
  const brassMat = new THREE.MeshStandardMaterial({ color: 0xe6be68, metalness: 0.74, roughness: 0.28 });
  const blkMat = new THREE.MeshStandardMaterial({ color: 0x1a1a20, roughness: 0.36 });

  // =========================================================================
  // 1. DESIGNER STATEMENT TABLE (Stadium-Pill Oak Top + Fluted Arch Pedestals + Chairs)
  // =========================================================================
  const tableZone = new THREE.Group();
  tableZone.position.set(1.52, floorY, 1.56);
  tableZone.rotation.y = -0.22;
  tagEditable(tableZone, '🪵 北欧设计师白橡木大桌（宝丽来+唱片机）');

  // Woven round jute rug beneath table
  const juteRug = new THREE.Mesh(new THREE.CylinderGeometry(1.48, 1.48, 0.018, 36), new THREE.MeshStandardMaterial({ map: createLinenTexture('#cbb28e', '#a88c64'), roughness: 0.94 }));
  juteRug.position.y = 0.009; tableZone.add(juteRug);

  // Sculpted Stadium-Pill White Oak Tabletop (`1.96m x 1.02m`, top y = 0.78)
  const pill = new THREE.Shape();
  const hw = 0.56, rad = 0.51;
  pill.absarc(-hw, 0, rad, Math.PI / 2, Math.PI * 1.5, false);
  pill.lineTo(hw, -rad);
  pill.absarc(hw, 0, rad, -Math.PI / 2, Math.PI / 2, false);
  pill.lineTo(-hw, rad);
  const topGeo = new THREE.ExtrudeGeometry(pill, { depth: 0.056, bevelEnabled: true, bevelThickness: 0.014, bevelSize: 0.014, bevelSegments: 2 });
  topGeo.rotateX(-Math.PI / 2);
  const tabletop = new THREE.Mesh(topGeo, oakMat); tabletop.position.y = 0.72;
  // Twin fluted-slat curved pedestals + brass foot ferrules
  [-0.58, 0.58].forEach((px) => {
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.24, 0.70, 18), oakMat); ped.position.set(px, 0.35, 0);
    const shoe = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.255, 0.05, 18), brassMat); shoe.position.set(px, 0.025, 0);
    tableZone.add(ped, shoe);
  });
  tableZone.add(tabletop);

  // 2 Minimalist Scandinavian Wishbone Chairs
  [[-0.36, 0.78, Math.PI], [0.42, -0.78, 0.12]].forEach(([cx, cz, ry]) => {
    const ch = new THREE.Group(); ch.position.set(cx, 0, cz); ch.rotation.y = ry;
    const seat = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.045, 0.44, 0.016, 1), oatLinenMat); seat.position.y = 0.44;
    const back = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.028, 8, 20, Math.PI), oakMat); back.position.set(0, 0.72, -0.18);
    [[-0.19, -0.18], [0.19, -0.18], [-0.19, 0.18], [0.19, 0.18]].forEach(([lx, lz]) => {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.014, 0.44, 8), oakMat); leg.position.set(lx, 0.22, lz); ch.add(leg);
    });
    ch.add(seat, back); tableZone.add(ch);
  });

  // Cozy tabletop trinkets: stoneware mug, flickering amber candle, ribbed vase w/ eucalyptus, linen books
  const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.095, 14), creamMat); mug.position.set(-0.76, 0.84, -0.22);
  const candleJar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.10, 14), new THREE.MeshPhysicalMaterial({ color: 0xd98a38, transparent: true, opacity: 0.78, roughness: 0.15, clearcoat: 1.0 })); candleJar.position.set(-0.12, 0.84, -0.24);
  const cFlame = new THREE.Mesh(new THREE.SphereGeometry(0.024, 8, 8), new THREE.MeshBasicMaterial({ color: 0xffe484 })); cFlame.position.set(-0.12, 0.91, -0.24);
  const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.088, 0.22, 16), creamMat); vase.position.set(-0.04, 0.90, -0.34);
  for (let e = 0; e < 4; e++) {
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.28, 5), sageMat);
    stem.position.set(-0.04 + (e - 1.5) * 0.03, 1.08, -0.34 + (e % 2) * 0.02); stem.rotation.z = (e - 1.5) * 0.24; tableZone.add(stem);
  }
  const book1 = new THREE.Mesh(createRoundedBoxGeo(0.28, 0.04, 0.20, 0.006, 1), sageMat); book1.position.set(-0.70, 0.81, -0.02);
  const book2 = new THREE.Mesh(createRoundedBoxGeo(0.24, 0.032, 0.18, 0.006, 1), oatLinenMat); book2.position.set(-0.70, 0.846, -0.02); book2.rotation.y = 0.16;
  tableZone.add(mug, candleJar, cFlame, vase, book1, book2);

  // Interactive POLAROID CAMERA Holder on the Designer Table!
  const polaroidHolder = new THREE.Group();
  polaroidHolder.position.set(-0.34, 0.79, 0.18);
  polaroidHolder.rotation.y = -0.35;
  polaroidHolder.scale.setScalar(1.38);
  let activePolaroid = 'beagle_scouts';
  function setPolaroid(modelKey) {
    activePolaroid = POLAROID_MODELS[modelKey] ? modelKey : 'beagle_scouts';
    while (polaroidHolder.children.length > 0) polaroidHolder.remove(polaroidHolder.children[0]);
    const cam = buildPolaroidCamera(activePolaroid);
    tagInteractive(cam, { type: 'cabinPolaroid', label: `📸 点击拍摄！当前相机：${POLAROID_MODELS[activePolaroid].name}` });
    polaroidHolder.add(cam);
    return POLAROID_MODELS[activePolaroid];
  }
  setPolaroid('beagle_scouts');
  // Ejecting instant photo print + brief flash flare
  const ejectedPrint = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.17), new THREE.MeshBasicMaterial({ map: createInstantPhotoTex(), side: THREE.DoubleSide }));
  ejectedPrint.rotation.x = -Math.PI / 2; ejectedPrint.position.set(-0.38, 0.80, 0.34); ejectedPrint.visible = false;
  let flashT = 0, ejectT = 0;
  const flashLight = new THREE.PointLight(0xffffff, 0, 4.0); flashLight.position.set(-0.34, 1.15, 0.38);
  tableZone.add(polaroidHolder, ejectedPrint, flashLight);

  // Interactive VINTAGE WALNUT VINYL TURNTABLE on the Designer Table!
  const turntable = new THREE.Group(); turntable.position.set(0.36, 0.79, -0.02); turntable.rotation.y = 0.08;
  const plinth = new THREE.Mesh(createRoundedBoxGeo(0.56, 0.085, 0.44, 0.014, 2), walnutMat); plinth.position.y = 0.042;
  const platter = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.018, 28), new THREE.MeshStandardMaterial({ color: 0xc2c8d0, metalness: 0.78, roughness: 0.25 })); platter.position.set(-0.04, 0.095, 0);
  const vinylDisc = new THREE.Group(); vinylDisc.position.set(-0.04, 0.106, 0);
  const lpBlack = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.008, 32), new THREE.MeshPhysicalMaterial({ color: 0x101014, roughness: 0.14, clearcoat: 0.9 }));
  const labelMat = new THREE.MeshBasicMaterial({ map: createVinylLabelTex(VINYL_ALBUMS[0]) });
  const lpLabel = new THREE.Mesh(new THREE.CircleGeometry(0.068, 24), labelMat); lpLabel.rotation.x = -Math.PI / 2; lpLabel.position.y = 0.005;
  vinylDisc.add(lpBlack, lpLabel);
  // Pivoting brushed-aluminum tonearm!
  const tonePivot = new THREE.Group(); tonePivot.position.set(0.18, 0.125, -0.13);
  const toneArm = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.28, 8), brassMat); toneArm.rotation.x = Math.PI / 2; toneArm.position.set(0, 0, 0.13);
  const headShell = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.016, 0.04), blkMat); headShell.position.set(0, -0.004, 0.26);
  tonePivot.add(toneArm, headShell);
  // Hinged clear acrylic dust cover
  const cover = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.012, 0.42), new THREE.MeshPhysicalMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, roughness: 0.06, clearcoat: 1.0 }));
  cover.position.set(0, 0.28, -0.22); cover.rotation.x = -1.25;
  const speedKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.024, 0.024, 14), brassMat); speedKnob.position.set(0.20, 0.095, 0.14);
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x38ff8c });
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.01, 8, 6), ledMat); led.position.set(0.15, 0.09, 0.18);
  turntable.add(plinth, platter, vinylDisc, tonePivot, cover, speedKnob, led);
  tagInteractive(turntable, { type: 'cabinTurntable', label: '🎵 点击播放/暂停经典冬日爵士黑胶唱片！' });
  tableZone.add(turntable);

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
  // 2. IKEA MINIMALIST BIRCH PLATFORM BED + NIGHTSTAND + FADO OPAL LAMP
  // =========================================================================
  const bedGroup = new THREE.Group(); bedGroup.position.set(-2.35, floorY, 2.32); bedGroup.rotation.y = Math.PI / 2;
  tagEditable(bedGroup, '🛏️ 宜家原木简约双人床');
  const bFrame = new THREE.Mesh(createRoundedBoxGeo(1.72, 0.18, 2.12, 0.03, 2), birchMat); bFrame.position.y = 0.28;
  [[-0.76, -0.94], [0.76, -0.94], [-0.76, 0.94], [0.76, 0.94]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.024, 0.22, 8), birchMat); leg.position.set(lx, 0.11, lz); bedGroup.add(leg);
  });
  const headB = new THREE.Mesh(createRoundedBoxGeo(1.72, 0.88, 0.08, 0.02, 1), birchMat); headB.position.set(0, 0.72, -1.02);
  const mattress = new THREE.Mesh(createRoundedBoxGeo(1.62, 0.24, 2.02, 0.05, 2), creamMat); mattress.position.y = 0.46;
  const duvet = new THREE.Mesh(createRoundedBoxGeo(1.68, 0.12, 1.38, 0.045, 2), sageMat); duvet.position.set(0, 0.58, 0.34);
  const throwBlanket = new THREE.Mesh(createRoundedBoxGeo(1.70, 0.08, 0.48, 0.03, 1), oatLinenMat); throwBlanket.position.set(0, 0.62, 0.72);
  [[-0.42, creamMat], [0.42, creamMat], [0.0, terraMat]].forEach(([px, m], pi) => {
    const p = new THREE.Mesh(createRoundedBoxGeo(pi === 2 ? 0.44 : 0.62, 0.16, 0.36, 0.05, 2), m);
    p.position.set(px, pi === 2 ? 0.68 : 0.62, pi === 2 ? -0.58 : -0.74); p.rotation.x = 0.24; bedGroup.add(p);
  });
  bedGroup.add(bFrame, headB, mattress, duvet, throwBlanket); group.add(bedGroup);

  const nightstand = new THREE.Group(); nightstand.position.set(-3.18, floorY, 3.30);
  const nsBody = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.48, 0.42, 0.02, 1), birchMat); nsBody.position.y = 0.24;
  const fadoBulbMat = new THREE.MeshStandardMaterial({ color: 0xfff2dc, emissive: 0xffd288, emissiveIntensity: 1.4, roughness: 0.25 });
  const fadoLamp = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 12), fadoBulbMat); fadoLamp.position.set(0, 0.61, 0);
  const fadoLight = new THREE.PointLight(0xffd288, 2.2, 6, 1.4); fadoLight.position.set(0, 0.65, 0);
  nightstand.add(nsBody, fadoLamp, fadoLight); group.add(nightstand);

  // =========================================================================
  // 3. IKEA KALLAX SHELF + TRIPOD FLOOR LAMP + MONSTERA PLANT + PENDANT LIGHT
  // =========================================================================
  const kallax = new THREE.Group(); kallax.position.set(3.26, floorY, 0.15); kallax.rotation.y = -Math.PI / 2;
  const kFrame = new THREE.Mesh(createRoundedBoxGeo(1.62, 1.62, 0.38, 0.02, 1), birchMat); kFrame.position.y = 0.81; kallax.add(kFrame);
  // Subtle recessed shelf accents & wicker storage baskets + books
  [[-0.4, 0.38, terraMat], [0.4, 0.38, sageMat], [-0.4, 0.96, oatLinenMat], [0.4, 0.96, creamMat]].forEach(([bx, by, bm]) => {
    const cubby = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.42, 0.41), bm); cubby.position.set(bx, by, 0); kallax.add(cubby);
  });
  group.add(kallax);

  // IKEA LAUTERS Birch Tripod Floor Lamp (`x = -2.92, z = -2.02`)
  const floorLamp = new THREE.Group(); floorLamp.position.set(-2.92, floorY, -2.02);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.016, 1.38, 8), birchMat);
    leg.position.set(Math.cos(a) * 0.18, 0.68, Math.sin(a) * 0.18); leg.rotation.set(Math.sin(a) * 0.16, 0, -Math.cos(a) * 0.16); floorLamp.add(leg);
  }
  const shadeMat = new THREE.MeshStandardMaterial({ color: 0xfff6e8, emissive: 0xffd288, emissiveIntensity: 0.72, roughness: 0.85, side: THREE.DoubleSide });
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.36, 20, 1, true), shadeMat); shade.position.y = 1.48;
  const flLight = new THREE.PointLight(0xffd288, 2.8, 10, 1.3); flLight.position.set(0, 1.48, 0);
  floorLamp.add(shade, flLight); group.add(floorLamp);

  // IKEA FEJKA Potted Monstera Plant in Woven Seagrass Basket (`x = 3.16, z = 2.68`)
  const plant = new THREE.Group(); plant.position.set(3.16, floorY, 2.68);
  const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.42, 16), new THREE.MeshStandardMaterial({ color: 0xc2a274, roughness: 0.92 })); basket.position.y = 0.21;
  const foliageM = new THREE.MeshStandardMaterial({ color: 0x2f6e44, roughness: 0.68 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.014, 0.56, 6), foliageM); stem.position.set(Math.cos(a) * 0.08, 0.60, Math.sin(a) * 0.08); stem.rotation.set(Math.sin(a) * 0.35, 0, -Math.cos(a) * 0.35);
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), foliageM); leaf.scale.set(1.2, 0.18, 0.85); leaf.position.set(Math.cos(a) * 0.22, 0.86 + (i % 2) * 0.12, Math.sin(a) * 0.22);
    plant.add(stem, leaf);
  }
  plant.add(basket); group.add(plant);

  // Minimalist Scandi Ceiling Pendant Lamp (`x = 0.0, z = 0.35`)
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.62, 6), blkMat); cord.position.set(0, 3.60, 0.35);
  const pBulbMat = new THREE.MeshStandardMaterial({ color: 0xfff8ea, emissive: 0xffd288, emissiveIntensity: 1.5 });
  const pDome = new THREE.Mesh(new THREE.SphereGeometry(0.28, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.65), creamMat); pDome.material.side = THREE.DoubleSide; pDome.position.set(0, 3.30, 0.35);
  const pBulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), pBulbMat); pBulb.position.set(0, 3.16, 0.35);
  const pLight = new THREE.PointLight(0xffd288, 3.4, 14, 1.15); pLight.position.set(0, 3.05, 0.35);
  group.add(cord, pDome, pBulb, pLight);

  // Vinyl player state
  const audio = createVinylAudioPlayer();
  let curAlbum = VINYL_ALBUMS[0];
  let armAngle = 0.0;

  function applyLightTemp(mode) {
    const hex = mode === 'cool' ? 0xd2ecff : mode === 'neutral' ? 0xfff4e2 : 0xffcc88;
    const em = mode === 'cool' ? 0xb4dcff : mode === 'neutral' ? 0xffeed0 : 0xffc472;
    [fadoLight, flLight, pLight].forEach((lt) => lt.color.setHex(hex));
    [fadoBulbMat, shadeMat, pBulbMat].forEach((m) => m.emissive.setHex(em));
  }

  return {
    group,
    setPolaroid,
    snapPolaroid() {
      flashT = 1.0; ejectT = 1.0; ejectedPrint.visible = true;
      return POLAROID_MODELS[activePolaroid];
    },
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
      cFlame.scale.setScalar(0.9 + Math.sin(elapsed * 11) * 0.14);
      if (audio.isPlaying()) {
        vinylDisc.rotation.y -= dt * 2.2;
        armAngle += (0.42 - armAngle) * Math.min(1, dt * 4.5);
        ledMat.color.setHex(0x38ff8c);
      } else {
        armAngle += (0.0 - armAngle) * Math.min(1, dt * 4.5);
        ledMat.color.setHex(0x666666);
      }
      tonePivot.rotation.y = armAngle;
      if (flashT > 0) { flashT = Math.max(0, flashT - dt * 5.0); flashLight.intensity = flashT * 8.0; }
      if (ejectT > 0) {
        ejectT = Math.max(0, ejectT - dt * 0.55);
        ejectedPrint.position.z = 0.24 + (1 - ejectT) * 0.22;
      }
    }
  };
}
