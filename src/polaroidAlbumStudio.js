export const POLAROID_ALBUM_KEY = 'christmas_town_polaroid_album_v1';
export const POLAROID_PACK_KEY = 'christmas_town_polaroid_pack_v1';
const MAX_ALBUM_PHOTOS = 48;
const PHOTOS_PER_PAGE = 4;
const PHOTOS_PER_SPREAD = 8;

export const POLAROID_SERIES_PROFILES = {
  beagle_scouts: {
    key: 'beagle_scouts',
    shortName: 'Polaroid 600',
    badge: '📷 600盒式机 · ISO640 · 温暖闪光直出',
    contrast: 1.06,
    saturate: 1.14,
    brightness: 1.04,
    sepia: 0.09,
    vignette: 0.24,
    flashCenter: 0.14,
    softBloom: 0.06,
    shadowLift: 0.06,
    grain: 460,
    tintR: 5,
    tintG: 2,
    tintB: -4
  },
  sx70: {
    key: 'sx70',
    shortName: 'SX-70 单反',
    badge: '🎞️ SX-70 4片玻璃镜 · ISO160 · 高锐度冷调深黑',
    contrast: 1.15,
    saturate: 1.03,
    brightness: 0.99,
    sepia: 0.02,
    vignette: 0.13,
    flashCenter: 0.0,
    softBloom: 0.0,
    shadowLift: 0.01,
    grain: 240,
    tintR: -4,
    tintG: 1,
    tintB: 7
  },
  onestep_rainbow: {
    key: 'onestep_rainbow',
    shortName: 'OneStep 彩虹',
    badge: '🌈 彩虹机单片塑料镜 · 1977 柔焦粉彩Lo-Fi',
    contrast: 0.93,
    saturate: 1.08,
    brightness: 1.06,
    sepia: 0.14,
    vignette: 0.30,
    flashCenter: 0.08,
    softBloom: 0.28,
    shadowLift: 0.14,
    grain: 620,
    tintR: 8,
    tintG: 4,
    tintB: -2
  },
  slr680: {
    key: 'slr680',
    shortName: 'SLR 680 旗舰',
    badge: '📷 SLR 680 玻璃声呐镜 · 浓郁高清通透',
    contrast: 1.09,
    saturate: 1.20,
    brightness: 1.03,
    sepia: 0.05,
    vignette: 0.15,
    flashCenter: 0.09,
    softBloom: 0.0,
    shadowLift: 0.03,
    grain: 280,
    tintR: 4,
    tintG: 1,
    tintB: -1
  }
};

function getSeriesProfile(key) {
  return POLAROID_SERIES_PROFILES[key] || POLAROID_SERIES_PROFILES.beagle_scouts;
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
  if (t < 20) {
    const c = Math.max(0, Math.min(1, (20 - t) / 22));
    return Number((4.8 + c * 2.2).toFixed(2));
  }
  const w = Math.max(0, Math.min(1, (t - 20) / 16));
  return Number(Math.max(3.2, 4.8 - w * 1.4).toFixed(2));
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
  try {
    window.localStorage.setItem(POLAROID_PACK_KEY, JSON.stringify(pack));
  } catch (_) {}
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
    if (!dataUrl || typeof dataUrl !== 'string') {
      resolve(dataUrl || '');
      return;
    }
    if (dataUrl.length < 180000) {
      resolve(dataUrl);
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
      ctx.fillStyle = '#faf6ee';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      try {
        resolve(c.toDataURL('image/jpeg', 0.85));
      } catch (_) {
        resolve(dataUrl);
      }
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
    try {
      window.dispatchEvent(new CustomEvent('polaroid-album-updated', { detail: entry }));
    } catch (_) {}
  };
  if (dataUrl.length > 180000) {
    compressDataUrlIfNeeded(dataUrl, 680).then(pushAndSave);
  } else {
    pushAndSave(dataUrl);
  }
  return entry;
}

function updatePhotoCaption(id, nextCaption) {
  const list = loadRawAlbum();
  const item = list.find((p) => p.id === id);
  if (!item) return false;
  item.caption = String(nextCaption || '').trim().slice(0, 48) || '温暖小屋 · 拍立得纪念';
  saveRawAlbum(list);
  try {
    window.dispatchEvent(new CustomEvent('polaroid-album-updated'));
  } catch (_) {}
  return true;
}

function deletePhotoFromAlbum(id) {
  const list = loadRawAlbum().filter((p) => p.id !== id);
  saveRawAlbum(list);
  try {
    window.dispatchEvent(new CustomEvent('polaroid-album-updated'));
  } catch (_) {}
  return list;
}

export function createRandomDarkslideCanvas() {
  const outW = 540;
  const outH = 650;
  const c = document.createElement('canvas');
  c.width = outW;
  c.height = outH;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#151619';
  ctx.fillRect(0, 0, outW, outH);

  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * outW;
    const y = Math.random() * outH;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.032)' : 'rgba(0,0,0,0.08)';
    ctx.fillRect(x, y, 2, 2);
  }

  ctx.strokeStyle = 'rgba(255, 248, 228, 0.16)';
  ctx.lineWidth = 3;
  ctx.strokeRect(24, 24, outW - 48, outH - 48);

  const variant = Math.floor(Math.random() * 6);
  let title = '黑色遮光片 · 彩虹经典';

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  if (variant === 0) {
    title = '黑色遮光片 · 彩虹条纹款';
    const stripes = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5'];
    stripes.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.fillRect(150 + i * 48, 95, 42, 315);
    });
    ctx.fillStyle = '#f8f2e4';
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillText('PROTECT FROM LIGHT', outW * 0.5, 470);
    ctx.fillStyle = '#b6ac98';
    ctx.font = '18px sans-serif';
    ctx.fillText('DARKSLIDE · Keep as Bookmark!', outW * 0.5, 520);
  } else if (variant === 1) {
    title = '黑色遮光片 · 史努比童子军款';
    ctx.strokeStyle = '#e8a23e';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(outW * 0.5, 270, 132, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#316e42';
    ctx.beginPath();
    ctx.moveTo(outW * 0.5, 165); ctx.lineTo(192, 322); ctx.lineTo(348, 322); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#f5a642';
    ctx.beginPath(); ctx.arc(outW * 0.5, 345, 26, Math.PI, 0); ctx.fill();
    ctx.fillStyle = '#f6eedc';
    ctx.font = 'bold 32px Georgia, serif';
    ctx.fillText('BEAGLE SCOUTS', outW * 0.5, 466);
    ctx.fillStyle = '#7ec48c';
    ctx.font = 'italic 22px Georgia, serif';
    ctx.fillText('est. 1974 · 8 EXPOSURES', outW * 0.5, 514);
  } else if (variant === 2) {
    title = '黑色遮光片 · 星月冬夜款';
    ctx.fillStyle = '#f4d078';
    ctx.beginPath(); ctx.arc(outW * 0.5, 255, 86, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#151619';
    ctx.beginPath(); ctx.arc(outW * 0.5 + 32, 232, 74, 0, Math.PI * 2); ctx.fill();
    const stars = [[130, 160], [395, 145], [160, 355], [380, 365], [270, 108], [420, 260]];
    ctx.fillStyle = '#ffe9a8';
    stars.forEach(([sx, sy]) => {
      ctx.beginPath(); ctx.arc(sx, sy, 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillRect(sx - 15, sy - 1.5, 30, 3);
      ctx.fillRect(sx - 1.5, sy - 15, 3, 30);
    });
    ctx.fillStyle = '#f6eedc';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText('MAGIC INSIDE', outW * 0.5, 466);
    ctx.fillStyle = '#d4b468';
    ctx.font = '18px sans-serif';
    ctx.fillText('1 DARKSLIDE + 8 INSTANT PHOTOS', outW * 0.5, 516);
  } else if (variant === 3) {
    title = '黑色遮光片 · 黑胶复古款';
    ctx.fillStyle = '#25262b';
    ctx.beginPath(); ctx.arc(outW * 0.5, 260, 128, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    for (let r = 56; r < 122; r += 9) {
      ctx.beginPath(); ctx.arc(outW * 0.5, 260, r, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = '#d9543e';
    ctx.beginPath(); ctx.arc(outW * 0.5, 260, 44, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#151619';
    ctx.beginPath(); ctx.arc(outW * 0.5, 260, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f8f2e4';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText('PLAY · SNAP · KEEP', outW * 0.5, 466);
    ctx.fillStyle = '#c4a892';
    ctx.font = '18px sans-serif';
    ctx.fillText('WARM CABIN VINYL EDITION', outW * 0.5, 514);
  } else if (variant === 4) {
    title = '黑色遮光片 · 圣诞雪花邮戳款';
    ctx.strokeStyle = '#a8d4f0';
    ctx.lineWidth = 4;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(outW * 0.5, 260);
      ctx.lineTo(outW * 0.5 + Math.cos(a) * 105, 260 + Math.sin(a) * 105);
      ctx.stroke();
    }
    ctx.fillStyle = '#e86852';
    ctx.beginPath(); ctx.arc(outW * 0.5, 260, 26, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f8f2e4';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText('COZY CABIN 2026', outW * 0.5, 466);
    ctx.fillStyle = '#9ac6e2';
    ctx.font = '18px sans-serif';
    ctx.fillText('FIRST SHEET · COLLECTOR EDITION', outW * 0.5, 514);
  } else {
    title = '黑色遮光片 · 心动胶片款';
    ctx.strokeStyle = '#f29cb0';
    ctx.lineWidth = 4;
    for (let y = 90; y < 405; y += 34) {
      ctx.strokeRect(102, y, 24, 20);
      ctx.strokeRect(414, y, 24, 20);
    }
    ctx.fillStyle = '#f27894';
    ctx.beginPath();
    ctx.moveTo(outW * 0.5, 315);
    ctx.bezierCurveTo(180, 250, 175, 165, outW * 0.5, 212);
    ctx.bezierCurveTo(365, 165, 360, 250, outW * 0.5, 315);
    ctx.fill();
    ctx.fillStyle = '#f8f2e4';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText('THIS SIDE DOWN · SMILE', outW * 0.5, 466);
    ctx.fillStyle = '#e8a2b2';
    ctx.font = '18px sans-serif';
    ctx.fillText('8 REAL SHOTS WAITING INSIDE', outW * 0.5, 514);
  }

  ctx.fillStyle = 'rgba(255,255,255,0.28)';
  ctx.font = '13px monospace';
  ctx.fillText('▼ PULL / EJECT FIRST · NO. 0 OF 8 ▼', outW * 0.5, 588);
  ctx.restore();

  return { canvas: c, title };
}

export function createPolaroidGradedCanvas(sourceEl, {
  caption = '',
  cameraKey = 'beagle_scouts',
  cameraName = '',
  tempC = 18,
  locationLabel = '',
  exposureEv = 0,
  isAlreadyFramed = false
} = {}) {
  const outW = 540;
  const outH = 650;
  const c = document.createElement('canvas');
  c.width = outW;
  c.height = outH;
  const ctx = c.getContext('2d');

  // Creamy vintage Polaroid paper frame
  const paperGrad = ctx.createLinearGradient(0, 0, 0, outH);
  paperGrad.addColorStop(0, '#fcfaf4');
  paperGrad.addColorStop(1, '#f3ece0');
  ctx.fillStyle = paperGrad;
  ctx.fillRect(0, 0, outW, outH);

  ctx.strokeStyle = 'rgba(182, 165, 138, 0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, outW - 2, outH - 2);

  const srcW = sourceEl.videoWidth || sourceEl.naturalWidth || sourceEl.width || 480;
  const srcH = sourceEl.videoHeight || sourceEl.naturalHeight || sourceEl.height || 480;

  if (isAlreadyFramed) {
    const pad = 14;
    const availW = outW - pad * 2;
    const availH = outH - pad * 2;
    const scale = Math.min(availW / Math.max(1, srcW), availH / Math.max(1, srcH));
    const dw = srcW * scale;
    const dh = srcH * scale;
    ctx.drawImage(sourceEl, (outW - dw) * 0.5, (outH - dh) * 0.5, dw, dh);
    return c;
  }

  const profile = getSeriesProfile(cameraKey);
  const shift = getTempShiftMeta(tempC);
  const evMult = 1 + Number(exposureEv || 0) * 0.09;
  const winX = 28;
  const winY = 28;
  const winSize = 484;
  const cropSide = Math.min(srcW, srcH);
  const sx = (srcW - cropSide) * 0.5;
  const sy = (srcH - cropSide) * 0.5;

  ctx.save();
  ctx.beginPath();
  ctx.rect(winX, winY, winSize, winSize);
  ctx.clip();

  // 1. Optical lens pass per Polaroid camera series
  if ('filter' in ctx) {
    ctx.filter = `contrast(${profile.contrast}) saturate(${profile.saturate}) brightness(${(profile.brightness * evMult).toFixed(3)}) sepia(${profile.sepia})`;
  }
  ctx.drawImage(sourceEl, sx, sy, cropSide, cropSide, winX, winY, winSize, winSize);
  ctx.filter = 'none';

  // Soft dreamy plastic-lens halation bloom (strongest on 1977 OneStep Rainbow!)
  if (profile.softBloom > 0.01) {
    ctx.save();
    ctx.globalAlpha = profile.softBloom;
    ctx.globalCompositeOperation = 'screen';
    if ('filter' in ctx) ctx.filter = 'blur(4px) brightness(1.08)';
    ctx.drawImage(sourceEl, sx, sy, cropSide, cropSide, winX, winY, winSize, winSize);
    ctx.restore();
  }

  // 2. Authentic Polaroid Thermal Chemistry pixel dye-shift around 20°C!
  try {
    const imgData = ctx.getImageData(winX, winY, winSize, winSize);
    const d = imgData.data;
    const coldSoft = shift.c > 0 ? 1 - shift.c * 0.07 : 1;
    const dR = profile.tintR + shift.w * 20 - shift.c * 16;
    const dG = profile.tintG - shift.w * 14 + shift.c * 18;
    const dB = profile.tintB + shift.w * 22 + shift.c * 9;
    const lift = (profile.shadowLift || 0) * 28 + shift.c * 8;
    for (let i = 0; i < d.length; i += 4) {
      let r = d[i];
      let g = d[i + 1];
      let b = d[i + 2];
      // Slight contrast softening when developing cold (<20°C)
      if (coldSoft < 0.999) {
        r = 128 + (r - 128) * coldSoft;
        g = 128 + (g - 128) * coldSoft;
        b = 128 + (b - 128) * coldSoft;
      }
      // Subtle shadow floor lift (vintage analog blacks, deeper on SX-70)
      r = r * (1 - lift / 255) + lift + dR;
      g = g * (1 - lift / 255) + lift + dG;
      b = b * (1 - lift / 255) + lift + dB;
      d[i] = r < 0 ? 0 : r > 255 ? 255 : r;
      d[i + 1] = g < 0 ? 0 : g > 255 ? 255 : g;
      d[i + 2] = b < 0 ? 0 : b > 255 ? 255 : b;
    }
    ctx.putImageData(imgData, winX, winY);
  } catch (_) {}

  // 3. Subtle built-in flash center falloff (600 & SLR 680)
  if (profile.flashCenter > 0.01) {
    const fl = ctx.createRadialGradient(
      winX + winSize * 0.5, winY + winSize * 0.44, winSize * 0.08,
      winX + winSize * 0.5, winY + winSize * 0.5, winSize * 0.62
    );
    fl.addColorStop(0, `rgba(255, 250, 236, ${profile.flashCenter})`);
    fl.addColorStop(1, 'rgba(255, 250, 236, 0)');
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = fl;
    ctx.fillRect(winX, winY, winSize, winSize);
    ctx.globalCompositeOperation = 'source-over';
  }

  // 4. Series-specific corner vignette
  const vig = ctx.createRadialGradient(
    winX + winSize * 0.5, winY + winSize * 0.48, winSize * 0.30,
    winX + winSize * 0.5, winY + winSize * 0.5, winSize * 0.72
  );
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, `rgba(18, 16, 14, ${profile.vignette})`);
  ctx.fillStyle = vig;
  ctx.fillRect(winX, winY, winSize, winSize);

  // 5. Organic silver-halide grain
  for (let i = 0; i < profile.grain; i++) {
    const gx = winX + Math.random() * winSize;
    const gy = winY + Math.random() * winSize;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,250,238,0.048)' : 'rgba(20,16,12,0.042)';
    ctx.fillRect(gx, gy, 1.5, 1.5);
  }
  ctx.restore();

  ctx.strokeStyle = 'rgba(130, 118, 102, 0.30)';
  ctx.lineWidth = 2;
  ctx.strokeRect(winX, winY, winSize, winSize);

  // Bottom white margin: handwritten caption + Series · City · Temp°C(Shift) · Date stamp
  const finalCaption = String(caption || 'Cozy Cabin · 宝丽来瞬间').trim().slice(0, 34);
  ctx.fillStyle = '#382f28';
  ctx.font = 'italic 600 24px Georgia, "Noto Serif SC", "Microsoft YaHei", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(finalCaption, outW * 0.5, 560);

  ctx.fillStyle = '#7e6e5c';
  ctx.font = '500 12.5px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  const locPart = locationLabel && !locationLabel.includes('定位中') ? `${locationLabel} · ` : '';
  const stampSeries = cameraName && cameraName.includes('导入') ? cameraName : profile.shortName;
  ctx.fillText(`${stampSeries} · ${locPart}${Math.round(tempC)}°C(${shift.label}) · ${formatDateStamp()}`, outW * 0.5, 606);

  return c;
}

export function createPolaroidAlbumStudio({
  camera,
  controls,
  renderer,
  scene,
  cabinAndPhotos,
  showToast,
  onFocusPolaroid,
  onRestoreView,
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
  let climate = { locationLabel: '自动定位中...', tempC: 18, isManual: false, loaded: false };

  const camModal = document.getElementById('polaroid-cam-modal');
  const videoEl = document.getElementById('pol-cam-video');
  const vfTintEl = document.getElementById('pol-vf-tint');
  const camStatusEl = document.getElementById('pol-cam-status');
  const captionInput = document.getElementById('pol-cam-caption');
  const packCounterEl = document.getElementById('pol-pack-counter');
  const seriesBadgeEl = document.getElementById('pol-series-badge');
  const climateBadgeEl = document.getElementById('pol-climate-badge');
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

  function getActiveCameraKey() {
    return cabinAndPhotos?.getActivePolaroidInfo?.()?.key || 'beagle_scouts';
  }

  function syncViewfinderLook() {
    const profile = getSeriesProfile(getActiveCameraKey());
    const shift = getTempShiftMeta(climate.tempC);
    const evMult = 1 + Number(exposureEv || 0) * 0.09;
    if (seriesBadgeEl) seriesBadgeEl.textContent = profile.badge;
    if (videoEl) {
      videoEl.style.filter = `contrast(${profile.contrast}) saturate(${profile.saturate}) brightness(${(profile.brightness * evMult).toFixed(3)}) sepia(${profile.sepia})`;
    }
    if (vfTintEl) {
      vfTintEl.style.background = shift.cssTint;
    }
  }

  function syncClimateUI() {
    const shift = getTempShiftMeta(climate.tempC);
    const modeTag = climate.isManual ? '模拟温度' : '实时天气';
    const tempStr = `${Math.round(climate.tempC)}°C`;
    if (climateBadgeEl) {
      const shiftHint = shift.label === '偏紫' ? '偏紫暖显影' : shift.label === '偏绿' ? '偏绿冷显影' : '标准显影';
      climateBadgeEl.textContent = `📍 ${climate.locationLabel} · ${tempStr} (${modeTag}·${shiftHint})`;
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
        if (wJson?.current && typeof wJson.current.temperature_2m === 'number') {
          tempVal = wJson.current.temperature_2m;
        }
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
        const lat = Number(ipJson.latitude);
        const lon = Number(ipJson.longitude);
        const fallback = [ipJson.city, ipJson.region].filter(Boolean).join(' · ') || '本地城市';
        if (Number.isFinite(lat) && Number.isFinite(lon)) {
          await fetchWeatherForCoords(lat, lon, fallback);
          return;
        }
      }
    } catch (_) {}
    if (!climate.loaded) {
      climate = { locationLabel: '离线默认(可手动调温)', tempC: 18, isManual: true, loaded: true };
      syncClimateUI();
    }
    if (!silent) showToast?.('⚠️ 未能自动获取位置，可拖动温度滑块体验不同温度显影～', 2600);
  }

  function locatePreciselyWithGps() {
    if (climateBadgeEl) climateBadgeEl.textContent = '📍 正在精准定位并获取实时温度...';
    if (!navigator.geolocation) {
      autoDetectClimateByIp(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        await fetchWeatherForCoords(pos.coords.latitude, pos.coords.longitude, '当前位置');
        showToast?.(`📍 已定位至「${climate.locationLabel}」，当前温度 ${Math.round(climate.tempC)}°C！`, 2800);
      },
      () => {
        autoDetectClimateByIp(false);
      },
      { timeout: 6000, maximumAge: 300000 }
    );
  }

  function syncFilmCounterUI() {
    let longText = '';
    let shortText = '';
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
    showToast?.(`🎞️ 已装入第 ${pack.packNumber} 盒新相纸（共 9 张：第 1 张随机图案黑遮光片 + 8 张相纸）！`, 3400);
  }

  function stopStream() {
    if (mediaStream) {
      mediaStream.getTracks().forEach((t) => {
        try { t.stop(); } catch (_) {}
      });
      mediaStream = null;
    }
    if (videoEl) {
      try { videoEl.srcObject = null; } catch (_) {}
    }
  }

  async function startCameraStream() {
    stopStream();
    if (!videoEl) return;
    videoEl.classList.toggle('is-mirrored', facingMode === 'user');
    syncViewfinderLook();
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (camStatusEl) {
        camStatusEl.textContent = '未检测到摄像头接口，按红色快门或点「拍当前小屋」即可体验真实温度与系列显影～';
        camStatusEl.classList.remove('hidden');
      }
      return;
    }
    if (camStatusEl) {
      camStatusEl.textContent = '正在连接摄像头...';
      camStatusEl.classList.remove('hidden');
    }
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
        camStatusEl.textContent = '未检测到摄像头权限，按红色快门或点「拍当前小屋」也可直接体验宝丽来！';
        camStatusEl.classList.remove('hidden');
      }
    }
  }

  function showNormalDevelopHud() {
    lastEjectWasDarkslide = false;
    if (!devHud) return;
    const shift = getTempShiftMeta(climate.tempC);
    devHud.classList.remove('hidden');
    if (devTrack) devTrack.classList.remove('hidden');
    if (devNormalBtns) devNormalBtns.classList.remove('hidden');
    if (devDarkslideBtns) devDarkslideBtns.classList.add('hidden');
    if (devFill) devFill.style.width = '4%';
    if (devText) devText.textContent = `🎞️ ${Math.round(climate.tempC)}°C(${shift.label}) 显影中... 0%（剩余 ${pack.remaining}/8 张）`;
  }

  function showDarkslideHud(title) {
    lastEjectWasDarkslide = true;
    if (!devHud) return;
    devHud.classList.remove('hidden');
    if (devTrack) devTrack.classList.add('hidden');
    if (devNormalBtns) devNormalBtns.classList.add('hidden');
    if (devDarkslideBtns) devDarkslideBtns.classList.remove('hidden');
    if (devText) devText.textContent = `🖤 吐出了第1张「${title}」！可收入相册收藏或撇掉～`;
  }

  function hideDevelopHud() {
    if (devHud) devHud.classList.add('hidden');
  }

  function snapshotLiveVideoToCanvas() {
    if (!videoEl || videoEl.readyState < 2 || !videoEl.videoWidth) return null;
    const snap = document.createElement('canvas');
    snap.width = videoEl.videoWidth;
    snap.height = videoEl.videoHeight;
    const ctx = snap.getContext('2d');
    if (facingMode === 'user') {
      ctx.translate(snap.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(videoEl, 0, 0, snap.width, snap.height);
    return snap;
  }

  function ejectDarkslideNow() {
    pack.darkslidePending = false;
    saveFilmPack(pack);
    syncFilmCounterUI();
    stopStream();
    if (camModal) camModal.classList.add('hidden');
    playCameraShutterSound?.();
    cabinAndPhotos?.pressPolaroidShutterAnim?.();
    const { canvas, title } = createRandomDarkslideCanvas();
    let dsUrl = '';
    try { dsUrl = canvas.toDataURL('image/jpeg', 0.88); } catch (_) {}
    pendingDarkslide = { dataUrl: dsUrl, title, cameraName: cabinAndPhotos?.getActivePolaroidInfo?.()?.name || 'Polaroid 600' };
    onFocusPolaroid?.();
    cabinAndPhotos?.startDevelopingPrint?.(canvas, title, { isDarkslide: true });
    showDarkslideHud(title);
    showToast?.(`🖤 咔嚓！吐出了这盒相纸的第 1 张「${title}」，可选择收藏或撇掉～`, 3800);
  }

  function triggerDevelopFromSnapshot(snapCanvas, meta = {}) {
    stopStream();
    if (camModal) camModal.classList.add('hidden');
    playCameraShutterSound?.();
    cabinAndPhotos?.pressPolaroidShutterAnim?.();

    const camKey = getActiveCameraKey();
    const profile = getSeriesProfile(camKey);
    const shift = getTempShiftMeta(climate.tempC);
    const developDurationSec = getDevelopDurationSec(climate.tempC);
    const camName = meta.cameraName || `${profile.shortName} · ${Math.round(climate.tempC)}°C(${shift.label})`;
    const caption = (captionInput?.value || '').trim() || meta.caption || '温暖小屋 · 宝丽来纪念';
    const gradedCanvas = createPolaroidGradedCanvas(snapCanvas, {
      caption,
      cameraKey: camKey,
      cameraName: camName,
      tempC: climate.tempC,
      locationLabel: climate.locationLabel,
      exposureEv,
      isAlreadyFramed: Boolean(meta.isAlreadyFramed)
    });

    let finalDataUrl = '';
    try {
      finalDataUrl = gradedCanvas.toDataURL('image/jpeg', 0.88);
    } catch (_) {
      showToast?.('⚠️ 照片导出受限，但已为你呈现在小屋相纸上～', 2600);
    }
    if (finalDataUrl) {
      addPhotoToPolaroidAlbum({
        dataUrl: finalDataUrl,
        caption,
        cameraName: `${profile.shortName} · ${climate.locationLabel && !climate.locationLabel.includes('定位中') ? climate.locationLabel + ' · ' : ''}${Math.round(climate.tempC)}°C(${shift.label})`,
        source: meta.source || 'webcam'
      });
    }

    onFocusPolaroid?.();
    cabinAndPhotos?.startDevelopingPrint?.(gradedCanvas, caption, { isDarkslide: false, developDurationSec });
    showNormalDevelopHud();
    showToast?.(`📸 ${profile.shortName} · ${Math.round(climate.tempC)}°C ${shift.label}显影（约 ${developDurationSec.toFixed(1)}s），剩余 ${pack.remaining}/8 张`, 3800);
  }

  function ensureCanShootPhoto() {
    if (pack.darkslidePending) {
      ejectDarkslideNow();
      return false;
    }
    if (pack.remaining <= 0) {
      btnReloadPack?.classList.add('pol-pulse');
      window.setTimeout(() => btnReloadPack?.classList.remove('pol-pulse'), 1800);
      showToast?.('🎞️ 这盒 8 张相纸已拍完！请点击「换新相纸盒」装入新相纸（含首张随机黑遮光片）～', 3400);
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
      triggerDevelopFromSnapshot(liveSnap, {
        source: 'webcam',
        caption: (captionInput?.value || '').trim() || 'Polaroid Self-Portrait'
      });
    } else if (renderer && scene && camera) {
      renderer.render(scene, camera);
      const sceneSnap = document.createElement('canvas');
      sceneSnap.width = renderer.domElement.width || 640;
      sceneSnap.height = renderer.domElement.height || 480;
      sceneSnap.getContext('2d').drawImage(renderer.domElement, 0, 0);
      triggerDevelopFromSnapshot(sceneSnap, {
        source: 'cabinScene',
        caption: (captionInput?.value || '').trim() || 'Cozy Cabin · 温暖小屋'
      });
    }
  }

  function captureCurrentScene() {
    if (!ensureCanShootPhoto()) return;
    if (!renderer || !scene || !camera) return;
    pack.remaining = Math.max(0, pack.remaining - 1);
    saveFilmPack(pack);
    syncFilmCounterUI();
    renderer.render(scene, camera);
    const sceneSnap = document.createElement('canvas');
    sceneSnap.width = renderer.domElement.width || 640;
    sceneSnap.height = renderer.domElement.height || 480;
    sceneSnap.getContext('2d').drawImage(renderer.domElement, 0, 0);
    triggerDevelopFromSnapshot(sceneSnap, {
      source: 'cabinScene',
      caption: (captionInput?.value || '').trim() || 'Cozy Cabin · 温暖小屋'
    });
  }

  function openCameraModal() {
    if (albumModal) albumModal.classList.add('hidden');
    if (lightbox) lightbox.classList.add('hidden');
    if (camModal) camModal.classList.remove('hidden');
    if (captionInput) captionInput.value = '';
    syncFilmCounterUI();
    syncClimateUI();
    autoDetectClimateByIp(true);
    startCameraStream();
  }

  function closeCameraModal() {
    stopStream();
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

  function buildPageGrid(targetEl, items, offsetIdx) {
    if (!targetEl) return;
    targetEl.innerHTML = '';
    for (let slot = 0; slot < PHOTOS_PER_PAGE; slot++) {
      const p = items[offsetIdx + slot];
      if (!p) {
        const empty = document.createElement('div');
        empty.className = 'pol-slot-empty';
        empty.innerHTML = `<span>+ 空白相片位</span><small>第 ${offsetIdx + slot + 1} 格</small>`;
        targetEl.appendChild(empty);
        continue;
      }
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `pol-photo-card${p.source === 'darkslide' ? ' is-darkslide' : ''}`;
      const tilt = ((slot % 4) - 1.5) * 0.9;
      card.style.transform = `rotate(${tilt}deg)`;

      const img = document.createElement('img');
      img.src = p.dataUrl;
      img.alt = p.caption || '宝丽来照片';
      img.loading = 'lazy';

      const cap = document.createElement('div');
      cap.className = 'pol-album-cap';
      cap.textContent = p.caption || '温暖小屋纪念';

      const tag = p.source === 'darkslide' ? '🖤 遮光片收藏' : p.source === 'photoMode' ? '小镇拍立得' : p.source === 'import' ? '已导入' : (p.cameraName || '宝丽来实拍').split('·')[0].trim();
      const meta = document.createElement('div');
      meta.className = 'pol-album-meta';
      meta.textContent = `${tag} · ${p.dateStr || ''}`;

      card.appendChild(img);
      card.appendChild(cap);
      card.appendChild(meta);
      card.addEventListener('click', () => openLightbox(p));
      targetEl.appendChild(card);
    }
  }

  function renderAlbumSpread() {
    const photos = getPolaroidAlbumPhotos();
    const totalSpreads = Math.max(1, Math.ceil(photos.length / PHOTOS_PER_SPREAD));
    currentSpread = Math.max(0, Math.min(currentSpread, totalSpreads - 1));
    if (albumCount) albumCount.textContent = `${photos.length} 张 · 每页 4 张`;

    const base = currentSpread * PHOTOS_PER_SPREAD;
    buildPageGrid(pageLeft, photos, base);
    buildPageGrid(pageRight, photos, base + PHOTOS_PER_PAGE);

    if (pageLeftNum) pageLeftNum.textContent = `P.${currentSpread * 2 + 1}`;
    if (pageRightNum) pageRightNum.textContent = `P.${currentSpread * 2 + 2}`;
    if (pageIndicator) pageIndicator.textContent = `第 ${currentSpread * 2 + 1}–${currentSpread * 2 + 2} 页 / 共 ${totalSpreads * 2} 页`;
    if (btnPagePrev) btnPagePrev.disabled = currentSpread <= 0;
    if (btnPageNext) btnPageNext.disabled = currentSpread >= totalSpreads - 1;
  }

  function flipSpread(dir) {
    const photos = getPolaroidAlbumPhotos();
    const totalSpreads = Math.max(1, Math.ceil(photos.length / PHOTOS_PER_SPREAD));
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
    if (devText) {
      devText.textContent = pct >= 100
        ? `✨ ${Math.round(climate.tempC)}°C(${shift.label}) 显影完成！（剩余 ${pack.remaining}/8 张）`
        : `🎞️ ${Math.round(climate.tempC)}°C(${shift.label}) 显影中... ${pct}%（剩余 ${pack.remaining}/8 张）`;
    }
  }

  // Event bindings
  btnCloseCam?.addEventListener('click', closeCameraModal);
  btnLocate?.addEventListener('click', locatePreciselyWithGps);
  tempSlider?.addEventListener('input', () => {
    climate.tempC = Number(tempSlider.value);
    climate.isManual = true;
    syncClimateUI();
  });
  evSlider?.addEventListener('input', () => {
    exposureEv = Number(evSlider.value);
    syncViewfinderLook();
  });
  btnFlipCam?.addEventListener('click', () => {
    facingMode = facingMode === 'user' ? 'environment' : 'user';
    startCameraStream();
    showToast?.(facingMode === 'user' ? '🤳 已切换为前置镜头（镜像）' : '📷 已切换为后置镜头', 1800);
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
      img.onload = () => {
        triggerDevelopFromSnapshot(img, {
          source: 'upload',
          caption: (captionInput?.value || '').trim() || file.name.replace(/\.[^.]+$/, '').slice(0, 24)
        });
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });

  btnKeepDarkslide?.addEventListener('click', () => {
    if (pendingDarkslide?.dataUrl) {
      addPhotoToPolaroidAlbum({
        dataUrl: pendingDarkslide.dataUrl,
        caption: pendingDarkslide.title,
        cameraName: pendingDarkslide.cameraName,
        source: 'darkslide'
      });
      showToast?.('📖 已将这张随机图案黑色遮光片收入宝丽来相册收藏！', 2800);
    }
    pendingDarkslide = null;
    if (devDarkslideBtns) devDarkslideBtns.classList.add('hidden');
    if (devNormalBtns) devNormalBtns.classList.remove('hidden');
    if (devText) devText.textContent = `✨ 已收藏！接下来可正式拍摄 8 张相纸（剩余 ${pack.remaining}/8）`;
  });

  btnTossDarkslide?.addEventListener('click', () => {
    pendingDarkslide = null;
    cabinAndPhotos?.discardEjectedPrint?.();
    hideDevelopHud();
    showToast?.('💨 已撇掉黑色遮光片！再按红色快门就可以拍第 1 张照片啦～', 2800);
  });

  btnDevAlbum?.addEventListener('click', () => {
    hideDevelopHud();
    openAlbumModal();
  });
  btnDevRetake?.addEventListener('click', () => {
    hideDevelopHud();
    openCameraModal();
  });
  btnDevBack?.addEventListener('click', () => {
    hideDevelopHud();
    onRestoreView?.();
  });

  btnCloseAlbum?.addEventListener('click', closeAlbumModal);
  btnPagePrev?.addEventListener('click', () => flipSpread(-1));
  btnPageNext?.addEventListener('click', () => flipSpread(1));

  inputAlbumImport?.addEventListener('change', (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    let done = 0;
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const isTall = img.naturalHeight > img.naturalWidth * 1.12;
          const canvas = createPolaroidGradedCanvas(img, {
            caption: file.name.replace(/\.[^.]+$/, '').slice(0, 26),
            cameraKey: getActiveCameraKey(),
            cameraName: '历史拍立得导入',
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
            showToast?.(`📥 已成功导入 ${done} 张拍立得照片到相册！`, 2600);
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
    renderAlbumSpread();
    showToast?.('✍️ 已保存照片手写配文！', 1800);
  });
  btnLbDownload?.addEventListener('click', () => {
    if (!activeLightboxId) return;
    const item = getPolaroidAlbumPhotos().find((p) => p.id === activeLightboxId);
    if (!item) return;
    const a = document.createElement('a');
    a.href = item.dataUrl;
    a.download = `polaroid-${item.id}.jpg`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    showToast?.('💾 宝丽来照片已保存至本地！', 2000);
  });
  btnLbDelete?.addEventListener('click', () => {
    if (!activeLightboxId) return;
    deletePhotoFromAlbum(activeLightboxId);
    closeLightbox();
    renderAlbumSpread();
    showToast?.('🗑️ 已从宝丽来相册移除该照片', 2000);
  });

  window.addEventListener('polaroid-album-updated', () => {
    if (albumModal && !albumModal.classList.contains('hidden')) {
      renderAlbumSpread();
    }
  });

  return {
    openCameraModal,
    closeCameraModal,
    openAlbumModal,
    closeAlbumModal,
    hideDevelopHud,
    syncCameraSeries: syncViewfinderLook,
    isOpen: () => Boolean(
      (camModal && !camModal.classList.contains('hidden')) ||
      (albumModal && !albumModal.classList.contains('hidden'))
    ),
    updateDevelopProgress
  };
}
