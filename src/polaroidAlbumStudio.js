import { renderGeoRippleToCanvas } from './geoRipplePhotoStudio.js?v=202612212600';

export const POLAROID_ALBUM_KEY = 'christmas_town_polaroid_album_v1';
export const POLAROID_PACK_KEY = 'christmas_town_polaroid_pack_v1';
const MAX_ALBUM_PHOTOS = 48;
const PHOTOS_PER_PAGE = 4;
const PHOTOS_PER_SPREAD = 8;

export const POLAROID_FILM_FRAMES = [
  { key: 'classic_white', label: '🤍 白纸框', swatch: '#f4f0e6', type: 'paper', bg: '#f4f1e8', grain: 0.055 },
  { key: 'matte_black', label: '🖤 黑纸框', swatch: '#222428', type: 'paper', bg: '#1e2024', grain: 0.065, dark: true },
  { key: 'round_white', label: '⭕ 圆窗白', swatch: 'radial-gradient(circle, #8ca0b0 42%, #f4f0e6 46%)', type: 'paper', bg: '#f4f1e8', grain: 0.055, round: true },
  { key: 'metallic_silver', label: '🪞 金属银', swatch: 'linear-gradient(135deg, #d8dde2, #9aa3ac, #eceff2)', type: 'metal', c1: '#e6eaee', c2: '#9aa2ab', c3: '#f2f4f7' },
  { key: 'metallic_red', label: '❤️ 金属红', swatch: 'linear-gradient(135deg, #e03a3a, #8f1414, #f05a5a)', type: 'metal', c1: '#e84842', c2: '#9e1918', c3: '#d83834' },
  { key: 'pastel_blue', label: '🩵 夏日蓝', swatch: '#a8d0ee', type: 'paper', bg: '#a4cce8', grain: 0.05 },
  { key: 'pastel_lavender', label: '💜 薰衣草', swatch: '#b9a6d8', type: 'paper', bg: '#b6a2d4', grain: 0.05 },
  { key: 'pastel_peach', label: '🍑 暖杏粉', swatch: '#f2be98', type: 'paper', bg: '#efc09a', grain: 0.05 },
  { key: 'keith_haring_red', label: '🎨 哈林红', swatch: '#e44842', type: 'haring', bg: '#e44842' },
  { key: 'basquiat_gold', label: '👑 巴斯奇亚', swatch: '#e8c448', type: 'basquiat', bg: '#e8c448' }
];

export const POLAROID_SERIES_PROFILES = {
  beagle_scouts: {
    key: 'beagle_scouts', shortName: 'Polaroid 600',
    badge: '📷 600盒式机 · ISO640 · 温暖闪光直出',
    contrast: 1.06, saturate: 1.14, brightness: 1.04, sepia: 0.09,
    vignette: 0.24, flashCenter: 0.14, softBloom: 0.06, shadowLift: 0.06,
    grain: 460, tintR: 5, tintG: 2, tintB: -4
  },
  sx70: {
    key: 'sx70', shortName: 'SX-70 单反',
    badge: '🎞️ SX-70 4片玻璃镜 · ISO160 · 高锐度冷调深黑',
    contrast: 1.15, saturate: 1.03, brightness: 0.99, sepia: 0.02,
    vignette: 0.13, flashCenter: 0.0, softBloom: 0.0, shadowLift: 0.01,
    grain: 240, tintR: -4, tintG: 1, tintB: 7
  },
  onestep_rainbow: {
    key: 'onestep_rainbow', shortName: 'OneStep 彩虹',
    badge: '🌈 彩虹机单片塑料镜 · 1977 柔焦粉彩Lo-Fi',
    contrast: 0.93, saturate: 1.08, brightness: 1.06, sepia: 0.14,
    vignette: 0.30, flashCenter: 0.08, softBloom: 0.28, shadowLift: 0.14,
    grain: 620, tintR: 8, tintG: 4, tintB: -2
  },
  slr680: {
    key: 'slr680', shortName: 'SLR 680 旗舰',
    badge: '📷 SLR 680 玻璃声呐镜 · 浓郁高清通透',
    contrast: 1.09, saturate: 1.20, brightness: 1.03, sepia: 0.05,
    vignette: 0.15, flashCenter: 0.09, softBloom: 0.0, shadowLift: 0.03,
    grain: 280, tintR: 4, tintG: 1, tintB: -1
  }
};

function getSeriesProfile(key) {
  return POLAROID_SERIES_PROFILES[key] || POLAROID_SERIES_PROFILES.beagle_scouts;
}

function getFrameProfile(key) {
  return POLAROID_FILM_FRAMES.find((f) => f.key === key) || POLAROID_FILM_FRAMES[0];
}

function getTempShiftMeta(tempC) {
  const t = Number(tempC);
  if (t > 20.5) {
    const w = Math.max(0, Math.min(1, (t - 20) / 16));
    return { label: '偏紫', cssTint: `rgba(176, 88, 198, ${(w * 0.22).toFixed(3)})`, w, c: 0 };
  }
  if (t < 19.5) {
    const c = Math.max(0, Math.min(1, (20 - t) / 22));
    return { label: '偏绿', cssTint: `rgba(52, 168, 128, ${(c * 0.22).toFixed(3)})`, w: 0, c };
  }
  return { label: '标准', cssTint: 'rgba(0,0,0,0)', w: 0, c: 0 };
}

function getDevelopDurationSec(tempC) {
  const t = Number(tempC);
  if (t < 20) return Number((4.8 + Math.max(0, Math.min(1, (20 - t) / 22)) * 2.2).toFixed(2));
  return Number(Math.max(3.2, 4.8 - Math.max(0, Math.min(1, (t - 20) / 16)) * 1.4).toFixed(2));
}

function drawPolaroidBorderAndPaperTexture(ctx, w, h, frameKey) {
  const f = getFrameProfile(frameKey);
  if (f.type === 'metal') {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, f.c1);
    g.addColorStop(0.32, f.c2);
    g.addColorStop(0.55, f.c3);
    g.addColorStop(0.78, f.c2);
    g.addColorStop(1, f.c1);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    // Subtle brushed foil micro-streaks
    ctx.save();
    for (let y = 0; y < h; y += 3) {
      ctx.fillStyle = y % 6 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.05)';
      ctx.fillRect(0, y, w, 1);
    }
    ctx.restore();
  } else if (f.type === 'haring') {
    // Vibrant coral-red Keith Haring inspired interlocking bold black line art (Ref #3!)
    ctx.fillStyle = f.bg;
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.strokeStyle = '#18181a';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (let i = 0; i < 16; i++) {
      const gx = (i % 4) * 142 + 12;
      const gy = 528 + Math.floor(i / 4) * 38;
      ctx.beginPath();
      ctx.arc(gx + 18, gy + 12, 9, 0, Math.PI * 2);
      ctx.moveTo(gx + 4, gy + 26); ctx.quadraticCurveTo(gx + 22, gy + 14, gx + 40, gy + 32);
      ctx.moveTo(gx + 54, gy + 4); ctx.lineTo(gx + 76, gy + 28); ctx.lineTo(gx + 96, gy + 10);
      ctx.stroke();
    }
    // Side edge doodle strokes
    for (let y = 18; y < 520; y += 34) {
      ctx.beginPath();
      ctx.moveTo(6, y); ctx.quadraticCurveTo(22, y + 10, 10, y + 22);
      ctx.moveTo(w - 6, y); ctx.quadraticCurveTo(w - 22, y + 14, w - 10, y + 24);
      ctx.stroke();
    }
    ctx.restore();
  } else if (f.type === 'basquiat') {
    // Golden-yellow Basquiat inspired crown & expressive scribble marks (Ref #3!)
    ctx.fillStyle = f.bg;
    ctx.fillRect(0, 0, w, h);
    ctx.save();
    ctx.strokeStyle = '#1b1916';
    ctx.fillStyle = '#1b1916';
    ctx.lineWidth = 3.2;
    // Iconic 3-point hand-drawn crown on bottom chin
    ctx.beginPath();
    ctx.moveTo(72, 608); ctx.lineTo(62, 560); ctx.lineTo(94, 586);
    ctx.lineTo(116, 548); ctx.lineTo(138, 586); ctx.lineTo(170, 560);
    ctx.lineTo(160, 608); ctx.closePath(); ctx.stroke();
    // Expressive ink lines & crosshatch doodles
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(210, 565); ctx.lineTo(395, 560);
    ctx.moveTo(220, 590); ctx.lineTo(465, 592);
    ctx.moveTo(28, 12); ctx.lineTo(180, 16);
    ctx.moveTo(310, 18); ctx.lineTo(500, 12);
    ctx.moveTo(14, 90); ctx.lineTo(16, 260);
    ctx.moveTo(w - 14, 150); ctx.lineTo(w - 16, 360);
    ctx.stroke();
    ctx.fillStyle = '#c83228';
    ctx.beginPath(); ctx.arc(445, 562, 8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  } else {
    // Matte natural cardstock with warm paper mottling & fine cotton fibers (Ref #5!)
    ctx.fillStyle = f.bg;
    ctx.fillRect(0, 0, w, h);
    // Subtle natural cardstock shading gradient
    const sg = ctx.createLinearGradient(0, 0, w, h);
    sg.addColorStop(0, f.dark ? 'rgba(255,255,255,0.03)' : 'rgba(255,255,255,0.22)');
    sg.addColorStop(0.5, 'rgba(0,0,0,0)');
    sg.addColorStop(1, f.dark ? 'rgba(0,0,0,0.18)' : 'rgba(130,118,102,0.08)');
    ctx.fillStyle = sg;
    ctx.fillRect(0, 0, w, h);
    // Tactile organic paper fiber specks & short strands
    const gAmt = f.grain || 0.055;
    ctx.save();
    for (let i = 0; i < 1900; i++) {
      const px = Math.random() * w;
      const py = Math.random() * h;
      const isLight = Math.random() > 0.52;
      ctx.fillStyle = isLight
        ? `rgba(255,255,250,${(gAmt * 0.8).toFixed(3)})`
        : `rgba(${f.dark ? '0,0,0' : '118,106,90'},${(gAmt * 0.95).toFixed(3)})`;
      ctx.fillRect(px, py, Math.random() > 0.82 ? 3 : 1.5, 1.5);
    }
    ctx.restore();
  }
  // Subtle physical cardstock edge bevel
  ctx.strokeStyle = f.dark ? 'rgba(255,255,255,0.10)' : 'rgba(148,136,118,0.26)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, w - 2, h - 2);
}

function loadRawAlbum() {
  try {
    const raw = window.localStorage.getItem(POLAROID_ALBUM_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function saveRawAlbum(list) {
  let items = Array.isArray(list) ? list.slice(0, MAX_ALBUM_PHOTOS) : [];
  while (items.length > 0) {
    try {
      window.localStorage.setItem(POLAROID_ALBUM_KEY, JSON.stringify(items));
      return true;
    } catch (_) {
      items = items.slice(0, Math.max(0, items.length - 1));
    }
  }
  return false;
}

function loadFilmPack() {
  try {
    const raw = window.localStorage.getItem(POLAROID_PACK_KEY);
    if (raw) {
      const p = JSON.parse(raw);
      return {
        remaining: typeof p.remaining === 'number' ? Math.max(0, Math.min(8, p.remaining)) : 8,
        darkslidePending: typeof p.darkslidePending === 'boolean' ? p.darkslidePending : false,
        packNumber: typeof p.packNumber === 'number' && p.packNumber >= 1 ? p.packNumber : 1
      };
    }
  } catch (_) {}
  return { remaining: 8, darkslidePending: true, packNumber: 1 };
}

function saveFilmPack(pack) {
  try { window.localStorage.setItem(POLAROID_PACK_KEY, JSON.stringify(pack)); } catch (_) {}
}

export function getPolaroidAlbumPhotos() {
  return loadRawAlbum();
}

function formatDateStamp(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mm = String(d.getMinutes()).padStart(2, '0');
  return `${y}.${m}.${day} ${hh}:${mm}`;
}

function compressDataUrlIfNeeded(dataUrl, maxDim = 680) {
  return new Promise((resolve) => {
    if (!dataUrl || typeof dataUrl !== 'string' || dataUrl.length < 180000) {
      resolve(dataUrl || '');
      return;
    }
    const img = new Image();
    img.onload = () => {
      const w = img.naturalWidth || img.width || 540;
      const h = img.naturalHeight || img.height || 650;
      const scale = Math.min(1, maxDim / Math.max(w, h));
      const c = document.createElement('canvas');
      c.width = Math.max(2, Math.round(w * scale));
      c.height = Math.max(2, Math.round(h * scale));
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#f4f1e8';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      try { resolve(c.toDataURL('image/jpeg', 0.85)); } catch (_) { resolve(dataUrl); }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

export function addPhotoToPolaroidAlbum({ dataUrl, caption = '', cameraName = 'Polaroid 600', source = 'webcam' }) {
  if (!dataUrl) return null;
  const entry = {
    id: `pol_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    dataUrl,
    caption: String(caption || '温暖小屋 · 拍立得纪念').trim().slice(0, 48),
    cameraName: String(cameraName || 'Polaroid 600').slice(0, 64),
    dateStr: formatDateStamp(),
    source
  };
  const pushAndSave = (finalUrl) => {
    entry.dataUrl = finalUrl;
    const list = loadRawAlbum();
    list.unshift(entry);
    saveRawAlbum(list);
    try { window.dispatchEvent(new CustomEvent('polaroid-album-updated', { detail: entry })); } catch (_) {}
  };
  if (dataUrl.length > 180000) compressDataUrlIfNeeded(dataUrl, 680).then(pushAndSave);
  else pushAndSave(dataUrl);
  return entry;
}

function updatePhotoCaption(id, nextCaption) {
  const list = loadRawAlbum();
  const item = list.find((p) => p.id === id);
  if (!item) return false;
  item.caption = String(nextCaption || '').trim().slice(0, 48) || '温暖小屋 · 拍立得纪念';
  saveRawAlbum(list);
  try { window.dispatchEvent(new CustomEvent('polaroid-album-updated')); } catch (_) {}
  return true;
}

function deletePhotoFromAlbum(id) {
  const list = loadRawAlbum().filter((p) => p.id !== id);
  saveRawAlbum(list);
  try { window.dispatchEvent(new CustomEvent('polaroid-album-updated')); } catch (_) {}
  return list;
}

export function createRandomDarkslideCanvas() {
  const outW = 540, outH = 650;
  const c = document.createElement('canvas');
  c.width = outW; c.height = outH;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#151619'; ctx.fillRect(0, 0, outW, outH);
  for (let i = 0; i < 1600; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.032)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect(Math.random() * outW, Math.random() * outH, 2, 2);
  }
  ctx.strokeStyle = 'rgba(255, 248, 228, 0.16)'; ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, outW - 48, outH - 48);

  const variant = Math.floor(Math.random() * 6);
  let title = '黑色遮光片 · 彩虹经典';
  ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  if (variant === 0) {
    title = '黑色遮光片 · 彩虹条纹款';
    ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5'].forEach((col, i) => {
      ctx.fillStyle = col; ctx.fillRect(150 + i * 48, 95, 42, 315);
    });
    ctx.fillStyle = '#f8f2e4'; ctx.font = 'bold 34px Georgia, serif'; ctx.fillText('PROTECT FROM LIGHT', outW * 0.5, 470);
    ctx.fillStyle = '#b6ac98'; ctx.font = '18px sans-serif'; ctx.fillText('DARKSLIDE · Keep as Bookmark!', outW * 0.5, 520);
  } else if (variant === 1) {
    title = '黑色遮光片 · 史努比童子军款';
    ctx.strokeStyle = '#e8a23e'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(outW * 0.5, 270, 132, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#316e42'; ctx.beginPath(); ctx.moveTo(outW * 0.5, 165); ctx.lineTo(192, 322); ctx.lineTo(348, 322); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#f5a642'; ctx.beginPath(); ctx.arc(outW * 0.5, 345, 26, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#f6eedc'; ctx.font = 'bold 32px Georgia, serif'; ctx.fillText('BEAGLE SCOUTS', outW * 0.5, 466);
    ctx.fillStyle = '#7ec48c'; ctx.font = 'italic 22px Georgia, serif'; ctx.fillText('est. 1974 · 8 EXPOSURES', outW * 0.5, 514);
  } else if (variant === 2) {
    title = '黑色遮光片 · 星月冬夜款';
    ctx.fillStyle = '#f4d078'; ctx.beginPath(); ctx.arc(outW * 0.5, 255, 86, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#151619'; ctx.beginPath(); ctx.arc(outW * 0.5 + 32, 232, 74, 0, Math.PI * 2); ctx.fill();
    [[130, 160], [395, 145], [160, 355], [380, 365], [270, 108], [420, 260]].forEach(([sx, sy]) => {
      ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.arc(sx, sy, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(sx - 15, sy - 1.5, 30, 3); ctx.fillRect(sx - 1.5, sy - 15, 3, 30);
    });
    ctx.fillStyle = '#f6eedc'; ctx.font = 'bold 30px Georgia, serif'; ctx.fillText('MAGIC INSIDE', outW * 0.5, 466);
  } else if (variant === 3) {
    title = '黑色遮光片 · 黑胶复古款';
    ctx.fillStyle = '#25262b'; ctx.beginPath(); ctx.arc(outW * 0.5, 260, 128, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    for (let r = 56; r < 122; r += 9) { ctx.beginPath(); ctx.arc(outW * 0.5, 260, r, 0, Math.PI * 2); ctx.stroke(); }
    ctx.fillStyle = '#d9543e'; ctx.beginPath(); ctx.arc(outW * 0.5, 260, 44, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f8f2e4'; ctx.font = 'bold 30px Georgia, serif'; ctx.fillText('PLAY · SNAP · KEEP', outW * 0.5, 466);
  } else if (variant === 4) {
    title = '黑色遮光片 · 圣诞雪花邮戳款';
    ctx.strokeStyle = '#a8d4f0'; ctx.lineWidth = 4;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.beginPath(); ctx.moveTo(outW * 0.5, 260); ctx.lineTo(outW * 0.5 + Math.cos(a) * 105, 260 + Math.sin(a) * 105); ctx.stroke();
    }
    ctx.fillStyle = '#e86852'; ctx.beginPath(); ctx.arc(outW * 0.5, 260, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f8f2e4'; ctx.font = 'bold 30px Georgia, serif'; ctx.fillText('COZY CABIN 2026', outW * 0.5, 466);
  } else {
    title = '黑色遮光片 · 心动胶片款';
    ctx.strokeStyle = '#f29cb0'; ctx.lineWidth = 4;
    for (let y = 90; y < 405; y += 34) { ctx.strokeRect(102, y, 24, 20); ctx.strokeRect(414, y, 24, 20); }
    ctx.fillStyle = '#f27894'; ctx.beginPath(); ctx.moveTo(outW * 0.5, 315);
    ctx.bezierCurveTo(180, 250, 175, 165, outW * 0.5, 212);
    ctx.bezierCurveTo(365, 165, 360, 250, outW * 0.5, 315); ctx.fill();
    ctx.fillStyle = '#f8f2e4'; ctx.font = 'bold 30px Georgia, serif'; ctx.fillText('THIS SIDE DOWN · SMILE', outW * 0.5, 466);
  }
  ctx.fillStyle = 'rgba(255,255,255,0.28)'; ctx.font = '13px monospace';
  ctx.fillText('▼ EJECT FIRST · NO. 0 OF 8 ▼', outW * 0.5, 588);
  ctx.restore();
  return { canvas: c, title };
}

export function createPolaroidGradedCanvas(sourceEl, {
  cameraKey = 'beagle_scouts',
  frameKey = 'classic_white',
  tempC = 18,
  locationLabel = '',
  exposureEv = 0,
  geoRippleStyle = 'off',
  isAlreadyFramed = false
} = {}) {
  const outW = 540, outH = 650;
  const c = document.createElement('canvas');
  c.width = outW; c.height = outH;
  const ctx = c.getContext('2d');

  // 1. Paper-textured cardstock or special edition border (ZERO text on bottom chin!)
  drawPolaroidBorderAndPaperTexture(ctx, outW, outH, frameKey);

  const srcW = sourceEl.videoWidth || sourceEl.naturalWidth || sourceEl.width || 480;
  const srcH = sourceEl.videoHeight || sourceEl.naturalHeight || sourceEl.height || 480;
  if (isAlreadyFramed) {
    const pad = 12;
    const scale = Math.min((outW - pad * 2) / Math.max(1, srcW), (outH - pad * 2) / Math.max(1, srcH));
    const dw = srcW * scale, dh = srcH * scale;
    ctx.drawImage(sourceEl, (outW - dw) * 0.5, (outH - dh) * 0.5, dw, dh);
    return c;
  }

  const profile = getSeriesProfile(cameraKey);
  const frameProfile = getFrameProfile(frameKey);
  const shift = getTempShiftMeta(tempC);
  const evMult = 1 + Number(exposureEv || 0) * 0.09;
  const winX = 28, winY = 28, winSize = 484;
  const cropSide = Math.min(srcW, srcH);
  const sx = (srcW - cropSide) * 0.5;
  const sy = (srcH - cropSide) * 0.5;

  // Optional Ref #2 GeoRipple Street-Map Imprint inside the photo window!
  let drawInput = sourceEl;
  let drawSx = sx, drawSy = sy, drawSide = cropSide;
  if (geoRippleStyle && geoRippleStyle !== 'off') {
    const locClean = locationLabel && !locationLabel.includes('定位中') ? locationLabel : 'Shanghai';
    const mapped = renderGeoRippleToCanvas(sourceEl, {
      width: winSize,
      height: winSize,
      styleId: geoRippleStyle,
      placeName: locClean.split('·')[0].trim(),
      coordsText: `${Math.round(tempC)}°C · ${profile.shortName}`,
      seedNormX: 0.5,
      seedNormY: 0.14,
      skyTolerance: 58,
      rippleProgress: 1.0,
      showFooterBand: true
    });
    drawInput = mapped;
    drawSx = 0; drawSy = 0; drawSide = winSize;
  }

  ctx.save();
  ctx.beginPath();
  if (frameProfile.round) {
    ctx.arc(winX + winSize * 0.5, winY + winSize * 0.5, winSize * 0.495, 0, Math.PI * 2);
  } else {
    ctx.rect(winX, winY, winSize, winSize);
  }
  ctx.clip();

  if ('filter' in ctx) {
    ctx.filter = `contrast(${profile.contrast}) saturate(${profile.saturate}) brightness(${(profile.brightness * evMult).toFixed(3)}) sepia(${profile.sepia})`;
  }
  ctx.drawImage(drawInput, drawSx, drawSy, drawSide, drawSide, winX, winY, winSize, winSize);
  ctx.filter = 'none';

  if (profile.softBloom > 0.01) {
    ctx.save();
    ctx.globalAlpha = profile.softBloom;
    ctx.globalCompositeOperation = 'screen';
    if ('filter' in ctx) ctx.filter = 'blur(4px) brightness(1.08)';
    ctx.drawImage(drawInput, drawSx, drawSy, drawSide, drawSide, winX, winY, winSize, winSize);
    ctx.restore();
  }

  try {
    const imgData = ctx.getImageData(winX, winY, winSize, winSize);
    const d = imgData.data;
    const coldSoft = shift.c > 0 ? 1 - shift.c * 0.07 : 1;
    const dR = profile.tintR + shift.w * 20 - shift.c * 16;
    const dG = profile.tintG - shift.w * 14 + shift.c * 18;
    const dB = profile.tintB + shift.w * 22 + shift.c * 9;
    const lift = (profile.shadowLift || 0) * 28 + shift.c * 8;
    for (let i = 0; i < d.length; i += 4) {
      let r = d[i], g = d[i + 1], b = d[i + 2];
      if (coldSoft < 0.999) {
        r = 128 + (r - 128) * coldSoft;
        g = 128 + (g - 128) * coldSoft;
        b = 128 + (b - 128) * coldSoft;
      }
      r = r * (1 - lift / 255) + lift + dR;
      g = g * (1 - lift / 255) + lift + dG;
      b = b * (1 - lift / 255) + lift + dB;
      d[i] = r < 0 ? 0 : r > 255 ? 255 : r;
      d[i + 1] = g < 0 ? 0 : g > 255 ? 255 : g;
      d[i + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
    }
    ctx.putImageData(imgData, winX, winY);
  } catch (_) {}

  if (profile.flashCenter > 0.01) {
    const fl = ctx.createRadialGradient(winX + winSize * 0.5, winY + winSize * 0.44, winSize * 0.08, winX + winSize * 0.5, winY + winSize * 0.5, winSize * 0.62);
    fl.addColorStop(0, `rgba(255, 250, 236, ${profile.flashCenter})`);
    fl.addColorStop(1, 'rgba(255, 250, 236, 0)');
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = fl; ctx.fillRect(winX, winY, winSize, winSize);
    ctx.globalCompositeOperation = 'source-over';
  }

  const vig = ctx.createRadialGradient(winX + winSize * 0.5, winY + winSize * 0.48, winSize * 0.30, winX + winSize * 0.5, winY + winSize * 0.5, winSize * 0.72);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, `rgba(18, 16, 14, ${profile.vignette})`);
  ctx.fillStyle = vig; ctx.fillRect(winX, winY, winSize, winSize);

  for (let i = 0; i < profile.grain; i++) {
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,250,238,0.048)' : 'rgba(20,16,12,0.042)';
    ctx.fillRect(winX + Math.random() * winSize, winY + Math.random() * winSize, 1.5, 1.5);
  }
  ctx.restore();

  // Inner recessed window shadow edge (square or circular!)
  ctx.save();
  ctx.strokeStyle = 'rgba(28, 22, 16, 0.24)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  if (frameProfile.round) ctx.arc(winX + winSize * 0.5, winY + winSize * 0.5, winSize * 0.495, 0, Math.PI * 2);
  else ctx.rect(winX, winY, winSize, winSize);
  ctx.stroke();
  ctx.restore();

  // INTENTIONALLY ZERO TEXT ON THE BOTTOM POLAROID MARGIN (pure authentic cardstock paper look!)
  return c;
}

export const POLAROID_CAMERA_UI_META = {
  beagle_scouts: {
    brand: 'Polaroid',
    chinLeft: 'BEAGLE SCOUTS',
    chinRight: 'est. 1974',
    lensBot: '106mm · f/14',
    vfFocal: '600 · f/14',
    animClass: 'anim-beagle',
    flashMode: 'warm'
  },
  sx70: {
    brand: 'SX-70 LAND',
    chinLeft: 'SX-70 LAND CAMERA',
    chinRight: '1972',
    lensBot: '116mm · f/8',
    vfFocal: 'SX-70 · f/8',
    animClass: 'anim-sx70',
    flashMode: 'none'
  },
  onestep_rainbow: {
    brand: 'POLAROID',
    chinLeft: 'POLAROID ORIGINALS',
    chinRight: '1977',
    lensBot: '103mm · f/14.6',
    vfFocal: '1Step · f/14.6',
    animClass: 'anim-rainbow',
    flashMode: 'pop'
  },
  slr680: {
    brand: 'SLR 680',
    chinLeft: 'SLR 680 · SONAR AF',
    chinRight: '1982',
    lensBot: '116mm · f/8',
    vfFocal: 'SLR680 · AF',
    animClass: 'anim-slr680',
    flashMode: 'crisp'
  }
};

export function createPolaroidAlbumStudio({
  camera,
  controls,
  renderer,
  scene,
  cabinAndPhotos,
  showToast,
  onFocusPolaroid,
  onRestoreView,
  onSelectPolaroid,
  playPageFlipSound,
  playCameraShutterSound
}) {
  let mediaStream = null;
  let facingMode = 'user';
  let activeLightboxId = null;
  let currentSpread = 0;
  let pack = loadFilmPack();
  let pendingDarkslide = null;
  let lastEjectWasDarkslide = false;
  let exposureEv = 0;
  let activeFrameKey = 'classic_white';
  let activeMapStyle = 'off';
  let climate = { locationLabel: '自动定位中...', tempC: 18, isManual: false, loaded: false };
  let developTimerId = 0;
  let sonarTimerId = 0;
  let shootFxTimerId = 0;

  const camModal = document.getElementById('polaroid-cam-modal');
  const camBody = document.getElementById('pol-sk-camera');
  const camModelSwitchBtns = Array.from(document.querySelectorAll('#pol-modal-cam-switch .pol-model-pill'));
  const skBrandEl = document.getElementById('pol-sk-brand');
  const skChinLeftEl = document.getElementById('pol-sk-chin-left');
  const skChinRightEl = document.getElementById('pol-sk-chin-right');
  const skLensBotEl = document.getElementById('pol-sk-lens-bot');
  const extVfMetaEl = document.getElementById('pol-ext-vf-meta');
  const bsSideTriggerBtn = document.querySelector('.pol-bs-side-trigger');
  const ejectStage = document.getElementById('pol-eject-stage');
  const ejectedSheet = document.getElementById('pol-ejected-sheet');
  const ejectedImg = document.getElementById('pol-ejected-img');
  const ejectStatus = document.getElementById('pol-eject-status');
  const ejectDarkBtns = document.getElementById('pol-eject-dark-btns');
  const ejectPhotoBtns = document.getElementById('pol-eject-photo-btns');
  const btnEjectKeep = document.getElementById('btn-pol-eject-keep');
  const btnEjectToss = document.getElementById('btn-pol-eject-toss');
  const btnEjectAlbum = document.getElementById('btn-pol-eject-album');
  const btnEjectAgain = document.getElementById('btn-pol-eject-again');
  const btnEjectCabin = document.getElementById('btn-pol-eject-cabin');
  const flashOverlay = document.getElementById('pol-flash-overlay');

  const videoEl = document.getElementById('pol-cam-video');
  const vfTintEl = document.getElementById('pol-vf-tint');
  const camStatusEl = document.getElementById('pol-cam-status');
  const packCounterEl = document.getElementById('pol-pack-counter');
  const seriesBadgeEl = document.getElementById('pol-series-badge');
  const climateBadgeEl = document.getElementById('pol-climate-badge');
  const frameSwatchesWrap = document.getElementById('pol-frame-swatches');
  const mapSelect = document.getElementById('pol-map-select');
  const btnLocate = document.getElementById('btn-pol-locate');
  const tempSlider = document.getElementById('pol-temp-slider');
  const evSlider = document.getElementById('pol-ev-slider');
  const cabinFilmBadge = document.getElementById('cabin-film-badge');
  const btnFlipCam = document.getElementById('btn-pol-flip-cam');
  const btnShutter = document.getElementById('btn-pol-shutter');
  const btnSnapScene = document.getElementById('btn-pol-snap-scene');
  const btnReloadPack = document.getElementById('btn-pol-reload-pack');
  const inputFileDevelop = document.getElementById('pol-file-develop');
  const btnCloseCam = document.getElementById('btn-pol-cam-close');

  const devHud = document.getElementById('pol-develop-hud');
  const devFill = document.getElementById('pol-dev-fill');
  const devTrack = document.getElementById('pol-dev-track');
  const devText = document.getElementById('pol-dev-text');
  const devNormalBtns = document.getElementById('pol-normal-dev-btns');
  const devDarkslideBtns = document.getElementById('pol-darkslide-btns');
  const btnKeepDarkslide = document.getElementById('btn-pol-keep-darkslide');
  const btnTossDarkslide = document.getElementById('btn-pol-toss-darkslide');
  const btnDevAlbum = document.getElementById('btn-pol-dev-album');
  const btnDevRetake = document.getElementById('btn-pol-dev-retake');
  const btnDevBack = document.getElementById('btn-pol-dev-back');

  const albumModal = document.getElementById('polaroid-album-modal');
  const albumCount = document.getElementById('pol-album-count');
  const bookSpread = document.getElementById('pol-book-spread');
  const pageLeft = document.getElementById('pol-page-left');
  const pageRight = document.getElementById('pol-page-right');
  const pageLeftNum = document.getElementById('pol-page-left-num');
  const pageRightNum = document.getElementById('pol-page-right-num');
  const pageIndicator = document.getElementById('pol-page-indicator');
  const btnPagePrev = document.getElementById('btn-pol-page-prev');
  const btnPageNext = document.getElementById('btn-pol-page-next');
  const inputAlbumImport = document.getElementById('pol-album-import');
  const btnCloseAlbum = document.getElementById('btn-pol-album-close');

  const lightbox = document.getElementById('pol-album-lightbox');
  const lbImg = document.getElementById('pol-lb-img');
  const lbCaption = document.getElementById('pol-lb-caption');
  const lbMeta = document.getElementById('pol-lb-meta');
  const btnLbSave = document.getElementById('btn-pol-lb-save');
  const btnLbDownload = document.getElementById('btn-pol-lb-download');
  const btnLbDelete = document.getElementById('btn-pol-lb-delete');
  const btnLbClose = document.getElementById('btn-pol-lb-close');

  // Build 10 tactile special-edition film frame swatches!
  if (frameSwatchesWrap) {
    frameSwatchesWrap.innerHTML = '';
    POLAROID_FILM_FRAMES.forEach((f) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `pol-frame-swatch${f.key === activeFrameKey ? ' active' : ''}`;
      btn.dataset.frameKey = f.key;
      btn.title = f.label;
      btn.innerHTML = `<i style="background:${f.swatch}"></i><span>${f.label.replace(/^[^\s]+\s*/, '')}</span>`;
      btn.addEventListener('click', () => {
        activeFrameKey = f.key;
        frameSwatchesWrap.querySelectorAll('.pol-frame-swatch').forEach((b) => b.classList.toggle('active', b === btn));
        showToast?.(`🖼️ 已换装特殊相纸边框：${f.label}`, 1800);
      });
      frameSwatchesWrap.appendChild(btn);
    });
  }

  function getActiveCameraKey() {
    return cabinAndPhotos?.getActivePolaroidInfo?.()?.key || 'beagle_scouts';
  }

  function syncCameraChassisUI() {
    const camKey = getActiveCameraKey();
    const meta = POLAROID_CAMERA_UI_META[camKey] || POLAROID_CAMERA_UI_META.beagle_scouts;
    if (camBody) camBody.dataset.model = camKey;
    if (skBrandEl) skBrandEl.textContent = meta.brand;
    if (skChinLeftEl) skChinLeftEl.textContent = meta.chinLeft;
    if (skChinRightEl) skChinRightEl.textContent = meta.chinRight;
    if (skLensBotEl) skLensBotEl.textContent = meta.lensBot;
    if (extVfMetaEl) {
      const evStr = exposureEv > 0 ? `+${exposureEv}` : `${exposureEv}`;
      extVfMetaEl.textContent = `${meta.vfFocal} · ${Math.round(climate.tempC)}°C · EV ${evStr}`;
    }
    camModelSwitchBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.polModel === camKey);
    });
  }

  function syncViewfinderLook() {
    const profile = getSeriesProfile(getActiveCameraKey());
    const shift = getTempShiftMeta(climate.tempC);
    const evMult = 1 + Number(exposureEv || 0) * 0.09;
    if (seriesBadgeEl) seriesBadgeEl.textContent = profile.badge;
    if (videoEl) {
      videoEl.style.filter = `contrast(${profile.contrast}) saturate(${profile.saturate}) brightness(${(profile.brightness * evMult).toFixed(3)}) sepia(${profile.sepia})`;
    }
    if (vfTintEl) vfTintEl.style.background = shift.cssTint;
    syncCameraChassisUI();
  }

  function syncClimateUI() {
    const shift = getTempShiftMeta(climate.tempC);
    const modeTag = climate.isManual ? '模拟' : '实时';
    if (climateBadgeEl) {
      climateBadgeEl.textContent = `📍 ${climate.locationLabel} · ${Math.round(climate.tempC)}°C(${modeTag}·${shift.label})`;
    }
    if (tempSlider) tempSlider.value = String(Math.round(climate.tempC));
    syncViewfinderLook();
  }

  async function fetchWeatherForCoords(lat, lon, fallbackLabel = '当前地区') {
    let tempVal = climate.tempC;
    let locName = fallbackLabel;
    try {
      const wRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m&timezone=auto`);
      if (wRes.ok) {
        const wJson = await wRes.json();
        if (wJson?.current && typeof wJson.current.temperature_2m === 'number') tempVal = wJson.current.temperature_2m;
      }
    } catch (_) {}
    try {
      const gRes = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=zh`);
      if (gRes.ok) {
        const gJson = await gRes.json();
        const city = gJson.city || gJson.principalSubdivision || '';
        const dist = gJson.locality && gJson.locality !== city ? gJson.locality : '';
        if (city || dist) locName = [city, dist].filter(Boolean).join(' · ');
      }
    } catch (_) {}
    climate = { locationLabel: locName || fallbackLabel, tempC: tempVal, isManual: false, loaded: true };
    syncClimateUI();
  }

  async function autoDetectClimateByIp(silent = true) {
    if (climate.loaded && !climate.isManual) return;
    try {
      const ipRes = await fetch('https://get.geojs.io/v1/ip/geo.json');
      if (ipRes.ok) {
        const ipJson = await ipRes.json();
        const lat = Number(ipJson.latitude), lon = Number(ipJson.longitude);
        const fallback = [ipJson.city, ipJson.region].filter(Boolean).join(' · ') || '本地城市';
        if (Number.isFinite(lat) && Number.isFinite(lon)) {
          await fetchWeatherForCoords(lat, lon, fallback);
          return;
        }
      }
    } catch (_) {}
    if (!climate.loaded) {
      climate = { locationLabel: '默认温度(可手调)', tempC: 18, isManual: true, loaded: true };
      syncClimateUI();
    }
    if (!silent) showToast?.('⚠️ 未能自动定位，可拖动温度滑块体验温差显影～', 2400);
  }

  function locatePreciselyWithGps() {
    if (climateBadgeEl) climateBadgeEl.textContent = '📍 精准定位中...';
    if (!navigator.geolocation) { autoDetectClimateByIp(false); return; }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        await fetchWeatherForCoords(pos.coords.latitude, pos.coords.longitude, '当前位置');
        showToast?.(`📍 已定位至「${climate.locationLabel}」，当前 ${Math.round(climate.tempC)}°C！`, 2600);
      },
      () => autoDetectClimateByIp(false),
      { timeout: 6000, maximumAge: 300000 }
    );
  }

  function syncFilmCounterUI() {
    let longText = '', shortText = '';
    if (pack.darkslidePending) {
      longText = `🎞️ 第 ${pack.packNumber} 盒 · 首张黑遮光片 + ${pack.remaining}/8 张`;
      shortText = `🎞️ 黑片+${pack.remaining}/8`;
    } else if (pack.remaining > 0) {
      longText = `🎞️ 第 ${pack.packNumber} 盒 · 剩余 ${pack.remaining}/8 张`;
      shortText = `🎞️ 剩余 ${pack.remaining}/8`;
    } else {
      longText = `🎞️ 第 ${pack.packNumber} 盒已拍完 (0/8) · 请点换新相纸盒`;
      shortText = '🎞️ 0/8 换相纸';
    }
    if (packCounterEl) packCounterEl.textContent = longText;
    if (cabinFilmBadge) cabinFilmBadge.textContent = shortText;
  }
  syncFilmCounterUI();
  syncClimateUI();

  function loadNewFilmPack() {
    pack = { remaining: 8, darkslidePending: true, packNumber: pack.packNumber + 1 };
    saveFilmPack(pack);
    syncFilmCounterUI();
    showToast?.(`🎞️ 已装入第 ${pack.packNumber} 盒新相纸（9 张：首张随机黑遮光片 + 8 张相纸）！`, 3200);
  }

  function stopStream() {
    if (mediaStream) {
      mediaStream.getTracks().forEach((t) => { try { t.stop(); } catch (_) {} });
      mediaStream = null;
    }
    if (videoEl) { try { videoEl.srcObject = null; } catch (_) {} }
  }

  function resetEjectionStage() {
    if (developTimerId) { window.clearTimeout(developTimerId); developTimerId = 0; }
    if (sonarTimerId) { window.clearTimeout(sonarTimerId); sonarTimerId = 0; }
    if (shootFxTimerId) { window.clearTimeout(shootFxTimerId); shootFxTimerId = 0; }
    camBody?.classList.remove('is-ejecting', 'fx-shooting', 'fx-sonar-lock');
    ejectStage?.classList.add('hidden');
    ejectedSheet?.classList.remove('is-out', 'is-developing', 'is-developed', 'anim-beagle', 'anim-sx70', 'anim-rainbow', 'anim-slr680');
    ejectDarkBtns?.classList.add('hidden');
    ejectPhotoBtns?.classList.add('hidden');
  }

  function triggerFlashPulse(flashMode = 'pop') {
    if (!flashOverlay || flashMode === 'none') return;
    flashOverlay.classList.remove('active', 'warm', 'crisp');
    void flashOverlay.offsetWidth;
    if (flashMode === 'warm') flashOverlay.classList.add('warm');
    else if (flashMode === 'crisp') flashOverlay.classList.add('crisp');
    flashOverlay.classList.add('active');
  }

  async function startCameraStream() {
    stopStream();
    if (!videoEl) return;
    videoEl.classList.toggle('is-mirrored', facingMode === 'user');
    syncViewfinderLook();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (camStatusEl) {
        camStatusEl.textContent = '点右方「小屋」或「照片」亦可拍照体验吐片';
        camStatusEl.classList.remove('hidden');
      }
      return;
    }
    if (camStatusEl) { camStatusEl.textContent = '连接镜头中...'; camStatusEl.classList.remove('hidden'); }
    try {
      mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode, width: { ideal: 960 }, height: { ideal: 960 } },
        audio: false
      });
      videoEl.srcObject = mediaStream;
      await videoEl.play().catch(() => {});
      if (camStatusEl) camStatusEl.classList.add('hidden');
    } catch (_) {
      if (camStatusEl) {
        camStatusEl.textContent = '点「小屋」或红快门体验吐片显影';
        camStatusEl.classList.remove('hidden');
      }
    }
  }

  function hideDevelopHud() {
    if (devHud) devHud.classList.add('hidden');
  }

  function snapshotLiveVideoToCanvas() {
    if (!videoEl || videoEl.readyState < 2 || !videoEl.videoWidth) return null;
    const snap = document.createElement('canvas');
    snap.width = videoEl.videoWidth; snap.height = videoEl.videoHeight;
    const ctx = snap.getContext('2d');
    if (facingMode === 'user') { ctx.translate(snap.width, 0); ctx.scale(-1, 1); }
    ctx.drawImage(videoEl, 0, 0, snap.width, snap.height);
    return snap;
  }

  function runSkeuomorphicEjection(dataUrl, { isDarkslide = false, statusText = '', developDurationSec = 4.6 } = {}) {
    if (!ejectStage || !ejectedSheet || !ejectedImg) return;
    if (sonarTimerId) { window.clearTimeout(sonarTimerId); sonarTimerId = 0; }
    if (shootFxTimerId) { window.clearTimeout(shootFxTimerId); shootFxTimerId = 0; }
    if (developTimerId) { window.clearTimeout(developTimerId); developTimerId = 0; }

    const camKey = getActiveCameraKey();
    const meta = POLAROID_CAMERA_UI_META[camKey] || POLAROID_CAMERA_UI_META.beagle_scouts;
    camBody?.classList.remove('is-ejecting', 'fx-shooting', 'fx-sonar-lock');
    ejectedSheet.classList.remove('is-out', 'is-developing', 'is-developed', 'anim-beagle', 'anim-sx70', 'anim-rainbow', 'anim-slr680');

    const performShutterAndEject = () => {
      if (camBody) {
        void camBody.offsetWidth;
        camBody.classList.add('fx-shooting', 'is-ejecting');
      }
      triggerFlashPulse(meta.flashMode);
      shootFxTimerId = window.setTimeout(() => {
        camBody?.classList.remove('fx-shooting');
      }, 520);

      ejectStage.classList.remove('hidden');
      ejectedImg.src = dataUrl;
      ejectedSheet.classList.add(meta.animClass);
      if (ejectStatus) ejectStatus.textContent = statusText;

      if (isDarkslide) {
        ejectDarkBtns?.classList.remove('hidden');
        ejectPhotoBtns?.classList.add('hidden');
        requestAnimationFrame(() => {
          ejectedSheet.classList.add('is-out', 'is-developed');
        });
      } else {
        ejectDarkBtns?.classList.add('hidden');
        ejectPhotoBtns?.classList.remove('hidden');
        ejectedSheet.classList.add('is-developing');
        requestAnimationFrame(() => {
          ejectedSheet.classList.add('is-out');
        });
        developTimerId = window.setTimeout(() => {
          ejectedSheet.classList.remove('is-developing');
          ejectedSheet.classList.add('is-developed');
          const shift = getTempShiftMeta(climate.tempC);
          if (ejectStatus) ejectStatus.textContent = `✨ 显影完成 · ${Math.round(climate.tempC)}°C(${shift.label}) · 剩余 ${pack.remaining}/8 张`;
        }, Math.min(2600, Math.round(developDurationSec * 520)));
      }
    };

    if (camKey === 'slr680' && camBody) {
      ejectStage.classList.remove('hidden');
      ejectDarkBtns?.classList.add('hidden');
      ejectPhotoBtns?.classList.add('hidden');
      if (ejectStatus) ejectStatus.textContent = '📡 声呐自动对焦锁定中...';
      void camBody.offsetWidth;
      camBody.classList.add('fx-sonar-lock');
      sonarTimerId = window.setTimeout(() => {
        camBody?.classList.remove('fx-sonar-lock');
        performShutterAndEject();
      }, 280);
    } else {
      performShutterAndEject();
    }
  }

  function ejectDarkslideNow() {
    pack.darkslidePending = false;
    saveFilmPack(pack);
    syncFilmCounterUI();
    playCameraShutterSound?.();
    cabinAndPhotos?.pressPolaroidShutterAnim?.();
    const { canvas, title } = createRandomDarkslideCanvas();
    let dsUrl = '';
    try { dsUrl = canvas.toDataURL('image/jpeg', 0.88); } catch (_) {}
    pendingDarkslide = { dataUrl: dsUrl, title, cameraName: cabinAndPhotos?.getActivePolaroidInfo?.()?.name || 'Polaroid 600' };
    cabinAndPhotos?.startDevelopingPrint?.(canvas, title, { isDarkslide: true });
    lastEjectWasDarkslide = true;
    runSkeuomorphicEjection(dsUrl, {
      isDarkslide: true,
      statusText: `🖤 吐出了第1张「${title}」！可收入相册收藏或撇掉～`
    });
    showToast?.(`🖤 吐出了第 1 张「${title}」，可收藏进相册或撇掉！`, 3400);
  }

  function triggerDevelopFromSnapshot(snapCanvas, meta = {}) {
    playCameraShutterSound?.();
    cabinAndPhotos?.pressPolaroidShutterAnim?.();
    const camKey = getActiveCameraKey();
    const profile = getSeriesProfile(camKey);
    const frameProfile = getFrameProfile(activeFrameKey);
    const shift = getTempShiftMeta(climate.tempC);
    const developDurationSec = getDevelopDurationSec(climate.tempC);
    const gradedCanvas = createPolaroidGradedCanvas(snapCanvas, {
      cameraKey: camKey,
      frameKey: activeFrameKey,
      tempC: climate.tempC,
      locationLabel: climate.locationLabel,
      exposureEv,
      geoRippleStyle: activeMapStyle,
      isAlreadyFramed: Boolean(meta.isAlreadyFramed)
    });

    let finalDataUrl = '';
    try { finalDataUrl = gradedCanvas.toDataURL('image/jpeg', 0.88); } catch (_) {}
    if (finalDataUrl) {
      addPhotoToPolaroidAlbum({
        dataUrl: finalDataUrl,
        caption: `${profile.shortName} · ${frameProfile.label.replace(/^[^\s]+\s*/, '')}`,
        cameraName: `${profile.shortName} · ${climate.locationLabel && !climate.locationLabel.includes('定位中') ? climate.locationLabel + ' · ' : ''}${Math.round(climate.tempC)}°C(${shift.label})`,
        source: meta.source || 'webcam'
      });
    }
    cabinAndPhotos?.startDevelopingPrint?.(gradedCanvas, '', { isDarkslide: false, developDurationSec });
    lastEjectWasDarkslide = false;
    runSkeuomorphicEjection(finalDataUrl, {
      isDarkslide: false,
      developDurationSec,
      statusText: `🎞️ ${profile.shortName} · ${Math.round(climate.tempC)}°C(${shift.label}) 吐片显影中...`
    });
  }

  function ensureCanShootPhoto() {
    if (pack.darkslidePending) { ejectDarkslideNow(); return false; }
    if (pack.remaining <= 0) {
      btnReloadPack?.classList.add('pol-pulse');
      window.setTimeout(() => btnReloadPack?.classList.remove('pol-pulse'), 1800);
      showToast?.('🎞️ 这盒 8 张相纸已拍完！请点击「换新相纸盒」装入新相纸～', 3200);
      return false;
    }
    return true;
  }

  function captureFromRedShutter() {
    if (!ensureCanShootPhoto()) return;
    const liveSnap = snapshotLiveVideoToCanvas();
    pack.remaining = Math.max(0, pack.remaining - 1);
    saveFilmPack(pack);
    syncFilmCounterUI();
    if (liveSnap) {
      triggerDevelopFromSnapshot(liveSnap, { source: 'webcam' });
    } else if (renderer && scene && camera) {
      renderer.render(scene, camera);
      const sceneSnap = document.createElement('canvas');
      sceneSnap.width = renderer.domElement.width || 640;
      sceneSnap.height = renderer.domElement.height || 480;
      sceneSnap.getContext('2d').drawImage(renderer.domElement, 0, 0);
      triggerDevelopFromSnapshot(sceneSnap, { source: 'cabinScene' });
    }
  }

  function captureCurrentScene() {
    if (!ensureCanShootPhoto() || !renderer || !scene || !camera) return;
    pack.remaining = Math.max(0, pack.remaining - 1);
    saveFilmPack(pack);
    syncFilmCounterUI();
    renderer.render(scene, camera);
    const sceneSnap = document.createElement('canvas');
    sceneSnap.width = renderer.domElement.width || 640;
    sceneSnap.height = renderer.domElement.height || 480;
    sceneSnap.getContext('2d').drawImage(renderer.domElement, 0, 0);
    triggerDevelopFromSnapshot(sceneSnap, { source: 'cabinScene' });
  }

  function openCameraModal() {
    if (albumModal) albumModal.classList.add('hidden');
    if (lightbox) lightbox.classList.add('hidden');
    resetEjectionStage();
    if (camModal) camModal.classList.remove('hidden');
    syncFilmCounterUI();
    syncClimateUI();
    syncCameraChassisUI();
    autoDetectClimateByIp(true);
    startCameraStream();
  }

  function closeCameraModal() {
    stopStream();
    resetEjectionStage();
    if (camModal) camModal.classList.add('hidden');
  }

  function openLightbox(item) {
    if (!lightbox || !item) return;
    activeLightboxId = item.id;
    if (lbImg) lbImg.src = item.dataUrl;
    if (lbCaption) lbCaption.value = item.caption || '';
    if (lbMeta) lbMeta.textContent = `${item.cameraName || 'Polaroid'} · ${item.dateStr || ''}`;
    lightbox.classList.remove('hidden');
  }

  function closeLightbox() {
    activeLightboxId = null;
    if (lightbox) lightbox.classList.add('hidden');
  }

  // Ref #5: Matte-black 2x2 PVC pocket spread with ZERO text printed below Polaroid cards!
  function buildPageGrid(targetEl, items, offsetIdx) {
    if (!targetEl) return;
    targetEl.innerHTML = '';
    for (let slot = 0; slot < PHOTOS_PER_PAGE; slot++) {
      const pocket = document.createElement('div');
      pocket.className = 'pol-pocket-slot';
      const p = items[offsetIdx + slot];
      if (!p) {
        const empty = document.createElement('div');
        empty.className = 'pol-slot-empty';
        empty.innerHTML = '<span>+</span>';
        pocket.appendChild(empty);
        targetEl.appendChild(pocket);
        continue;
      }
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'pol-photo-card-clean';
      const tilt = ((slot % 4) - 1.5) * 1.15;
      card.style.transform = `rotate(${tilt}deg)`;
      const img = document.createElement('img');
      img.src = p.dataUrl;
      img.alt = p.caption || '宝丽来照片';
      img.loading = 'lazy';
      card.appendChild(img);
      card.addEventListener('click', () => openLightbox(p));
      pocket.appendChild(card);
      targetEl.appendChild(pocket);
    }
  }

  function renderAlbumSpread() {
    const photos = getPolaroidAlbumPhotos();
    const totalSpreads = Math.max(1, Math.ceil(photos.length / PHOTOS_PER_SPREAD));
    currentSpread = Math.max(0, Math.min(currentSpread, totalSpreads - 1));
    if (albumCount) albumCount.textContent = `${photos.length} 张 · 每页 4 袋`;
    const base = currentSpread * PHOTOS_PER_SPREAD;
    buildPageGrid(pageLeft, photos, base);
    buildPageGrid(pageRight, photos, base + PHOTOS_PER_PAGE);
    if (pageLeftNum) pageLeftNum.textContent = `${currentSpread * 2 + 1}`;
    if (pageRightNum) pageRightNum.textContent = `${currentSpread * 2 + 2}`;
    if (pageIndicator) pageIndicator.textContent = `第 ${currentSpread * 2 + 1}–${currentSpread * 2 + 2} 页 / 共 ${totalSpreads * 2} 页`;
    if (btnPagePrev) btnPagePrev.disabled = currentSpread <= 0;
    if (btnPageNext) btnPageNext.disabled = currentSpread >= totalSpreads - 1;
  }

  function flipSpread(dir) {
    const totalSpreads = Math.max(1, Math.ceil(getPolaroidAlbumPhotos().length / PHOTOS_PER_SPREAD));
    const next = currentSpread + dir;
    if (next < 0 || next >= totalSpreads) return;
    currentSpread = next;
    playPageFlipSound?.();
    if (bookSpread) {
      const cls = dir > 0 ? 'flip-next' : 'flip-prev';
      bookSpread.classList.remove('flip-next', 'flip-prev');
      void bookSpread.offsetWidth;
      bookSpread.classList.add(cls);
    }
    renderAlbumSpread();
  }

  function openAlbumModal() {
    closeCameraModal();
    closeLightbox();
    currentSpread = 0;
    renderAlbumSpread();
    playPageFlipSound?.();
    if (albumModal) albumModal.classList.remove('hidden');
  }

  function closeAlbumModal() {
    closeLightbox();
    if (albumModal) albumModal.classList.add('hidden');
  }

  function updateDevelopProgress(progress) {
    if (!devHud || devHud.classList.contains('hidden') || lastEjectWasDarkslide) return;
    const pct = Math.max(0, Math.min(100, Math.round((progress || 0) * 100)));
    const shift = getTempShiftMeta(climate.tempC);
    if (devFill) devFill.style.width = `${pct}%`;
    if (devText) devText.textContent = pct >= 100
      ? `✨ ${Math.round(climate.tempC)}°C(${shift.label}) 显影完成！（剩余 ${pack.remaining}/8）`
      : `🎞️ ${Math.round(climate.tempC)}°C(${shift.label}) 显影中... ${pct}%`;
  }

  // Event bindings
  btnCloseCam?.addEventListener('click', closeCameraModal);
  camModelSwitchBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const modelKey = btn.dataset.polModel;
      if (!modelKey) return;
      if (onSelectPolaroid) onSelectPolaroid(modelKey);
      else cabinAndPhotos?.setPolaroid?.(modelKey);
      resetEjectionStage();
      syncViewfinderLook();
    });
  });
  bsSideTriggerBtn?.addEventListener('click', captureFromRedShutter);
  btnLocate?.addEventListener('click', locatePreciselyWithGps);
  mapSelect?.addEventListener('change', () => { activeMapStyle = mapSelect.value; });
  tempSlider?.addEventListener('input', () => { climate.tempC = Number(tempSlider.value); climate.isManual = true; syncClimateUI(); });
  evSlider?.addEventListener('input', () => { exposureEv = Number(evSlider.value); syncViewfinderLook(); });
  btnFlipCam?.addEventListener('click', () => {
    facingMode = facingMode === 'user' ? 'environment' : 'user';
    startCameraStream();
    showToast?.(facingMode === 'user' ? '🤳 前置镜头（镜像）' : '📷 后置镜头', 1600);
  });
  btnShutter?.addEventListener('click', captureFromRedShutter);
  btnSnapScene?.addEventListener('click', captureCurrentScene);
  btnReloadPack?.addEventListener('click', loadNewFilmPack);

  inputFileDevelop?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => triggerDevelopFromSnapshot(img, { source: 'upload' });
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });

  function handleKeepDarkslide() {
    if (pendingDarkslide?.dataUrl) {
      addPhotoToPolaroidAlbum({
        dataUrl: pendingDarkslide.dataUrl,
        caption: pendingDarkslide.title,
        cameraName: pendingDarkslide.cameraName,
        source: 'darkslide'
      });
      showToast?.('📖 黑色遮光片已收入相册收藏！', 2400);
    }
    pendingDarkslide = null;
    ejectDarkBtns?.classList.add('hidden');
    ejectPhotoBtns?.classList.remove('hidden');
    if (ejectStatus) ejectStatus.textContent = `✨ 已收藏！剩余 ${pack.remaining}/8 张真实相纸`;
  }
  function handleTossDarkslide() {
    pendingDarkslide = null;
    cabinAndPhotos?.discardEjectedPrint?.();
    resetEjectionStage();
    hideDevelopHud();
    showToast?.('💨 已撇掉黑色遮光片！现在可正式拍第 1 张相纸啦～', 2400);
  }
  btnKeepDarkslide?.addEventListener('click', handleKeepDarkslide);
  btnTossDarkslide?.addEventListener('click', handleTossDarkslide);
  btnEjectKeep?.addEventListener('click', handleKeepDarkslide);
  btnEjectToss?.addEventListener('click', handleTossDarkslide);
  btnEjectAlbum?.addEventListener('click', () => { closeCameraModal(); openAlbumModal(); });
  btnEjectAgain?.addEventListener('click', () => resetEjectionStage());
  btnEjectCabin?.addEventListener('click', () => { closeCameraModal(); onFocusPolaroid?.(); });

  btnDevAlbum?.addEventListener('click', () => { hideDevelopHud(); openAlbumModal(); });
  btnDevRetake?.addEventListener('click', () => { hideDevelopHud(); openCameraModal(); });
  btnDevBack?.addEventListener('click', () => { hideDevelopHud(); onRestoreView?.(); });

  btnCloseAlbum?.addEventListener('click', closeAlbumModal);
  btnPagePrev?.addEventListener('click', () => flipSpread(-1));
  btnPageNext?.addEventListener('click', () => flipSpread(1));

  inputAlbumImport?.addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    let done = 0;
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const isTall = img.naturalHeight > img.naturalWidth * 1.12;
          const canvas = createPolaroidGradedCanvas(img, {
            cameraKey: getActiveCameraKey(),
            frameKey: activeFrameKey,
            tempC: climate.tempC,
            locationLabel: climate.locationLabel,
            isAlreadyFramed: isTall
          });
          addPhotoToPolaroidAlbum({
            dataUrl: canvas.toDataURL('image/jpeg', 0.86),
            caption: file.name.replace(/\.[^.]+$/, '').slice(0, 26),
            cameraName: '历史拍立得导入',
            source: 'import'
          });
          done += 1;
          if (done === files.length) {
            renderAlbumSpread();
            showToast?.(`📥 已导入 ${done} 张拍立得照片！`, 2400);
          }
        };
        img.src = String(reader.result || '');
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  });

  btnLbClose?.addEventListener('click', closeLightbox);
  btnLbSave?.addEventListener('click', () => {
    if (!activeLightboxId || !lbCaption) return;
    updatePhotoCaption(activeLightboxId, lbCaption.value);
    showToast?.('✍️ 已保存相册备注！', 1800);
  });
  btnLbDownload?.addEventListener('click', () => {
    const item = getPolaroidAlbumPhotos().find((p) => p.id === activeLightboxId);
    if (!item) return;
    const a = document.createElement('a');
    a.href = item.dataUrl; a.download = `polaroid-${item.id}.jpg`;
    document.body.appendChild(a); a.click(); a.remove();
  });
  btnLbDelete?.addEventListener('click', () => {
    if (!activeLightboxId) return;
    deletePhotoFromAlbum(activeLightboxId);
    closeLightbox(); renderAlbumSpread();
  });

  window.addEventListener('polaroid-album-updated', () => {
    if (albumModal && !albumModal.classList.contains('hidden')) renderAlbumSpread();
  });

  return {
    openCameraModal, closeCameraModal, openAlbumModal, closeAlbumModal, hideDevelopHud,
    syncCameraSeries: syncViewfinderLook,
    isOpen: () => Boolean((camModal && !camModal.classList.contains('hidden')) || (albumModal && !albumModal.classList.contains('hidden'))),
    updateDevelopProgress
  };
}
