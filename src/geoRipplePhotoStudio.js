export const GEORIPPLE_STYLES = [
  { id: 'contour', label: '🏔️ 山脉等高线', sub: 'Ortisei · Alpine Contours', lineCol: 'rgba(255,255,255,0.88)', glow: false, mode: 'contour' },
  { id: 'city_night', label: '🌃 夜景金线', sub: 'Shanghai · Golden Streets', lineCol: 'rgba(255,214,128,0.92)', glow: true, mode: 'city' },
  { id: 'city_day', label: '🏙️ 街道白线', sub: 'Pisa · Street Plan', lineCol: 'rgba(255,255,255,0.90)', glow: false, mode: 'city' },
  { id: 'coast', label: '🌊 海岸水波', sub: 'Coast · Bathymetry', lineCol: 'rgba(218,244,255,0.88)', glow: true, mode: 'coast' }
];

function makeRng(seed = 1337) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function computeSkyMask(imgData, w, h, seedNormX = 0.5, seedNormY = 0.16, tolerance = 52) {
  const data = imgData.data;
  const total = w * h;
  const mask = new Uint8Array(total);
  const visited = new Uint8Array(total);
  const sx = Math.max(0, Math.min(w - 1, Math.round(seedNormX * (w - 1))));
  const sy = Math.max(0, Math.min(h - 1, Math.round(seedNormY * (h - 1))));
  const sIdx = (sy * w + sx) * 4;
  const sr = data[sIdx], sg = data[sIdx + 1], sb = data[sIdx + 2];
  const tolSq = tolerance * tolerance * 3;
  const maxFloodY = Math.round(h * 0.78);

  // Fast BFS flood fill from clicked sky seed point
  const queue = new Int32Array(total);
  let head = 0, tail = 0;
  const start = sy * w + sx;
  queue[tail++] = start;
  visited[start] = 1;
  let filled = 0;

  while (head < tail) {
    const idx = queue[head++];
    const x = idx % w;
    const y = (idx - x) / w;
    const p = idx * 4;
    const dr = data[p] - sr;
    const dg = data[p + 1] - sg;
    const db = data[p + 2] - sb;
    const distSq = dr * dr + dg * dg + db * db;
    // Allow slight vertical sky gradient variation
    const gradAllowance = tolSq * (1 + (y / h) * 0.45);
    if (distSq <= gradAllowance) {
      mask[idx] = 255;
      filled++;
      if (x > 0 && !visited[idx - 1]) { visited[idx - 1] = 1; queue[tail++] = idx - 1; }
      if (x < w - 1 && !visited[idx + 1]) { visited[idx + 1] = 1; queue[tail++] = idx + 1; }
      if (y > 0 && !visited[idx - w]) { visited[idx - w] = 1; queue[tail++] = idx - w; }
      if (y < maxFloodY && !visited[idx + w]) { visited[idx + w] = 1; queue[tail++] = idx + w; }
    }
  }

  // Fallback soft upper-sky gradient if seed flood fill covers too little (< 3.5%)
  if (filled < total * 0.035) {
    for (let y = 0; y < h; y++) {
      const ny = y / h;
      const a = ny < 0.42 ? 235 : ny < 0.68 ? Math.round((1 - (ny - 0.42) / 0.26) * 235) : 0;
      const row = y * w;
      for (let x = 0; x < w; x++) mask[row + x] = a;
    }
  }
  return mask;
}

function drawVectorCartography(ctx, w, h, style, seed) {
  const rnd = makeRng(seed);
  ctx.save();
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = style.lineCol;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (style.glow) {
    ctx.shadowColor = style.lineCol;
    ctx.shadowBlur = 4;
  }

  if (style.mode === 'contour') {
    // Crisp alpine topographic elevation contour loops & ridgelines (Ref #1 Ortisei!)
    const peaks = [
      { cx: w * 0.22, cy: h * 0.14, rx: w * 0.28, ry: h * 0.20, rings: 8 },
      { cx: w * 0.78, cy: h * 0.18, rx: w * 0.30, ry: h * 0.22, rings: 9 },
      { cx: w * 0.50, cy: h * 0.06, rx: w * 0.34, ry: h * 0.18, rings: 7 }
    ];
    peaks.forEach((pk, pi) => {
      for (let r = 1; r <= pk.rings; r++) {
        const sc = r / pk.rings;
        ctx.lineWidth = r % 3 === 0 ? 1.5 : 0.85;
        ctx.globalAlpha = r % 3 === 0 ? 0.72 : 0.42;
        ctx.beginPath();
        const steps = 42;
        for (let i = 0; i <= steps; i++) {
          const a = (i / steps) * Math.PI * 2;
          const wobble = 1 + Math.sin(a * 3 + pi * 1.9 + r * 0.4) * 0.14 + Math.cos(a * 5 - r * 0.3) * 0.08;
          const px = pk.cx + Math.cos(a) * pk.rx * sc * wobble;
          const py = pk.cy + Math.sin(a) * pk.ry * sc * wobble;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
    });
    // Subtle uppercase park/region cartographic labels
    ctx.globalAlpha = 0.62;
    ctx.fillStyle = '#ffffff';
    ctx.font = `600 ${Math.round(w * 0.02)}px "Helvetica Neue", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('ALPINE RIDGE', w * 0.22, h * 0.17);
    ctx.fillText('SEISER ALM', w * 0.78, h * 0.22);
  } else if (style.mode === 'city') {
    // Organic European / Shanghai road network + curving river + plazas (Ref #2 Shanghai!)
    ctx.globalAlpha = style.glow ? 0.30 : 0.24;
    ctx.lineWidth = Math.max(10, w * 0.028);
    ctx.beginPath();
    ctx.moveTo(-20, h * 0.34);
    ctx.bezierCurveTo(w * 0.28, h * 0.12, w * 0.56, h * 0.46, w + 20, h * 0.22);
    ctx.stroke();

    // Primary arterial boulevards
    ctx.globalAlpha = style.glow ? 0.85 : 0.74;
    ctx.lineWidth = 1.65;
    for (let i = 0; i < 12; i++) {
      const y0 = rnd() * h * 0.65;
      const y1 = y0 + (rnd() - 0.5) * h * 0.32;
      ctx.beginPath();
      ctx.moveTo(-10, y0);
      ctx.quadraticCurveTo(w * (0.3 + rnd() * 0.4), (y0 + y1) * 0.5 + (rnd() - 0.5) * 42, w + 10, y1);
      ctx.stroke();
    }
    // Fine street blocks intersecting diagonally
    ctx.lineWidth = 0.85;
    ctx.globalAlpha = style.glow ? 0.58 : 0.50;
    for (let i = 0; i < 28; i++) {
      const x0 = rnd() * w;
      const y0 = rnd() * h * 0.62;
      const ang = (rnd() - 0.5) * 1.9 + Math.PI * 0.5;
      const len = 40 + rnd() * w * 0.26;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x0 + Math.cos(ang) * len, y0 + Math.sin(ang) * len);
      ctx.stroke();
    }
    // Secondary crisp city grid patches
    ctx.lineWidth = 0.65;
    ctx.globalAlpha = style.glow ? 0.40 : 0.34;
    for (let b = 0; b < 5; b++) {
      const bx = w * (0.1 + rnd() * 0.75);
      const by = h * (0.06 + rnd() * 0.34);
      const rot = (rnd() - 0.5) * 0.7;
      ctx.save(); ctx.translate(bx, by); ctx.rotate(rot);
      for (let g = -3; g <= 3; g++) {
        ctx.beginPath(); ctx.moveTo(-55, g * 13); ctx.lineTo(55, g * 13); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(g * 16, -42); ctx.lineTo(g * 16, 42); ctx.stroke();
      }
      ctx.restore();
    }
    // Roundabout plaza markers
    ctx.globalAlpha = 0.78;
    ctx.lineWidth = 1.4;
    for (let c = 0; c < 4; c++) {
      ctx.beginPath();
      ctx.arc(w * (0.18 + rnd() * 0.64), h * (0.10 + rnd() * 0.30), 6 + rnd() * 7, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else {
    // Coastal bathymetry waves & shoreline contours
    for (let i = 0; i < 12; i++) {
      const by = h * (0.04 + i * 0.048);
      ctx.lineWidth = i % 3 === 0 ? 1.55 : 0.9;
      ctx.globalAlpha = i % 3 === 0 ? 0.76 : 0.42;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 10) {
        const wy = by + Math.sin(x * 0.018 + i * 0.65) * 14 + Math.cos(x * 0.04 - i * 0.35) * 5;
        if (x === 0) ctx.moveTo(x, wy); else ctx.lineTo(x, wy);
      }
      ctx.stroke();
    }
  }
  ctx.restore();
}

export function renderGeoRippleToCanvas(sourceEl, opts = {}) {
  const width = opts.width || 640;
  const height = opts.height || 640;
  const style = GEORIPPLE_STYLES.find((s) => s.id === opts.styleId) || GEORIPPLE_STYLES[1];
  const placeName = String(opts.placeName || 'Christmas Town').trim() || 'Christmas Town';
  const coordsText = String(opts.coordsText || '46.5778° N  11.6710° E').trim();
  const seedNormX = typeof opts.seedNormX === 'number' ? opts.seedNormX : 0.5;
  const seedNormY = typeof opts.seedNormY === 'number' ? opts.seedNormY : 0.16;
  const pinNormX = typeof opts.pinNormX === 'number' ? opts.pinNormX : 0.52;
  const pinNormY = typeof opts.pinNormY === 'number' ? opts.pinNormY : 0.24;
  const skyTolerance = typeof opts.skyTolerance === 'number' ? opts.skyTolerance : 56;
  const rippleProgress = typeof opts.rippleProgress === 'number' ? Math.max(0, Math.min(1, opts.rippleProgress)) : 1.0;
  const showFooterBand = Boolean(opts.showFooterBand);

  const out = opts.targetCanvas || document.createElement('canvas');
  out.width = width;
  out.height = height;
  const ctx = out.getContext('2d');

  // Center-crop source onto output canvas
  const srcW = sourceEl.videoWidth || sourceEl.naturalWidth || sourceEl.width || width;
  const srcH = sourceEl.videoHeight || sourceEl.naturalHeight || sourceEl.height || height;
  const srcRatio = srcW / Math.max(1, srcH);
  const dstRatio = width / Math.max(1, height);
  let sx = 0, sy = 0, sw = srcW, sh = srcH;
  if (srcRatio > dstRatio) {
    sw = srcH * dstRatio;
    sx = (srcW - sw) * 0.5;
  } else {
    sh = srcW / dstRatio;
    sy = (srcH - sh) * 0.5;
  }
  ctx.drawImage(sourceEl, sx, sy, sw, sh, 0, 0, width, height);

  // Compute sky region mask on a compact buffer for super-fast real-time previews
  const mw = 160;
  const mh = Math.max(80, Math.round(160 * (height / width)));
  const maskSample = document.createElement('canvas');
  maskSample.width = mw;
  maskSample.height = mh;
  const mctx = maskSample.getContext('2d');
  mctx.drawImage(out, 0, 0, mw, mh);
  let skyMask = null;
  try {
    skyMask = computeSkyMask(mctx.getImageData(0, 0, mw, mh), mw, mh, seedNormX, seedNormY, skyTolerance);
  } catch (_) {}

  const mapCanvas = document.createElement('canvas');
  mapCanvas.width = width;
  mapCanvas.height = height;
  const mapCtx = mapCanvas.getContext('2d');
  drawVectorCartography(mapCtx, width, height, style, placeName.length * 919 + 42);

  if (skyMask) {
    const maskCanvas = document.createElement('canvas');
    maskCanvas.width = mw;
    maskCanvas.height = mh;
    const mkCtx = maskCanvas.getContext('2d');
    const mkImg = mkCtx.createImageData(mw, mh);
    for (let i = 0; i < skyMask.length; i++) {
      const p = i * 4;
      mkImg.data[p] = 255;
      mkImg.data[p + 1] = 255;
      mkImg.data[p + 2] = 255;
      mkImg.data[p + 3] = skyMask[i];
    }
    mkCtx.putImageData(mkImg, 0, 0);

    // Mask map lines strictly into detected sky region
    mapCtx.globalCompositeOperation = 'destination-in';
    mapCtx.filter = 'blur(2.5px)';
    mapCtx.drawImage(maskCanvas, 0, 0, width, height);
    mapCtx.filter = 'none';
  }

  // Apply radial GeoRipple expanding wave from the pin point!
  const px = pinNormX * width;
  const py = pinNormY * height;
  if (rippleProgress < 0.999) {
    const maxR = Math.hypot(width, height) * 0.95;
    const curR = maxR * rippleProgress;
    mapCtx.globalCompositeOperation = 'destination-in';
    const rg = mapCtx.createRadialGradient(px, py, Math.max(0, curR - 48), px, py, Math.max(1, curR + 12));
    rg.addColorStop(0, 'rgba(255,255,255,1)');
    rg.addColorStop(1, 'rgba(255,255,255,0)');
    mapCtx.fillStyle = rg;
    mapCtx.fillRect(0, 0, width, height);
  }

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.drawImage(mapCanvas, 0, 0);
  ctx.restore();

  // Subtle ripple ring halo when animating
  if (rippleProgress > 0.04 && rippleProgress < 0.96) {
    const ringR = Math.hypot(width, height) * 0.92 * rippleProgress;
    ctx.save();
    ctx.strokeStyle = style.lineCol;
    ctx.lineWidth = 2.2;
    ctx.globalAlpha = 1 - rippleProgress;
    ctx.beginPath(); ctx.arc(px, py, ringR, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }

  // Editorial Serif Place Title top-left with subtle soft backing (Ref #1!)
  ctx.save();
  const titleSize = Math.round(width * 0.056);
  ctx.font = `600 ${titleSize}px Georgia, "Noto Serif SC", serif`;
  const tw = ctx.measureText(placeName).width;
  ctx.fillStyle = 'rgba(20, 26, 22, 0.28)';
  ctx.beginPath();
  ctx.roundRect(width * 0.04, height * 0.04, tw + 26, titleSize + 20, 8);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.textBaseline = 'top';
  ctx.fillText(placeName, width * 0.04 + 13, height * 0.04 + 8);
  ctx.restore();

  // Red-ringed White Pin Dot + tiny label on the map (Ref #1 & #2!)
  ctx.save();
  // Subtle directional FOV cone pointing upward-right
  ctx.fillStyle = 'rgba(255, 92, 68, 0.22)';
  ctx.beginPath(); ctx.moveTo(px, py); ctx.arc(px, py, width * 0.045, -Math.PI * 0.72, -Math.PI * 0.35); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e54832';
  ctx.beginPath(); ctx.arc(px, py, Math.max(5.5, width * 0.014), 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.arc(px, py, Math.max(2.6, width * 0.0065), 0, Math.PI * 2); ctx.fill();
  ctx.font = `600 ${Math.round(width * 0.024)}px "Noto Sans SC", sans-serif`;
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.shadowColor = 'rgba(0,0,0,0.65)';
  ctx.shadowBlur = 4;
  ctx.textBaseline = 'middle';
  ctx.fillText(placeName, px + Math.max(10, width * 0.022), py);
  ctx.restore();

  // Minimalist white compass arrow (bottom-left above optional footer band)
  const compY = showFooterBand ? height * 0.875 : height * 0.92;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.88)';
  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.lineWidth = 1.6;
  const cx = width * 0.065;
  ctx.beginPath(); ctx.moveTo(cx, compY + 12); ctx.lineTo(cx, compY - 12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, compY - 14); ctx.lineTo(cx - 4.5, compY - 5); ctx.lineTo(cx + 4.5, compY - 5); ctx.closePath(); ctx.fill();
  ctx.font = `bold ${Math.round(width * 0.02)}px sans-serif`;
  ctx.textAlign = 'center';
  ctx.fillText('N', cx, compY - 20);
  // Subtle scale bar
  ctx.beginPath(); ctx.moveTo(cx + 18, compY + 4); ctx.lineTo(cx + 68, compY + 4); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx + 18, compY); ctx.lineTo(cx + 18, compY + 8); ctx.moveTo(cx + 68, compY); ctx.lineTo(cx + 68, compY + 8); ctx.stroke();
  ctx.restore();

  // Optional dark inner metadata strip along bottom edge of photo window (Ref #2!)
  if (showFooterBand) {
    const bh = Math.round(height * 0.072);
    ctx.save();
    ctx.fillStyle = 'rgba(18, 20, 22, 0.84)';
    ctx.fillRect(0, height - bh, width, bh);
    ctx.fillStyle = '#ffffff';
    ctx.font = `600 ${Math.round(bh * 0.36)}px Georgia, serif`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(placeName, 14, height - bh * 0.58);
    ctx.fillStyle = 'rgba(235, 232, 224, 0.78)';
    ctx.font = `${Math.round(bh * 0.25)}px monospace`;
    ctx.fillText(coordsText, 14, height - bh * 0.24);
    ctx.textAlign = 'right';
    ctx.font = `italic ${Math.round(bh * 0.28)}px Georgia, serif`;
    ctx.fillText('GeoRipple', width - 14, height - bh * 0.45);
    ctx.restore();
  }

  return out;
}

export function createGeoRipplePhotoStudio({ onApplyEditedPhoto, showToast }) {
  const modal = document.getElementById('georipple-modal');
  const previewCanvas = document.getElementById('gr-preview-canvas');
  const stylesWrap = document.getElementById('gr-style-chips');
  const placeInput = document.getElementById('gr-place-input');
  const coordsInput = document.getElementById('gr-coords-input');
  const tolSlider = document.getElementById('gr-tol-slider');
  const btnRipple = document.getElementById('btn-gr-ripple');
  const btnApply = document.getElementById('btn-gr-apply');
  const btnClose = document.getElementById('btn-gr-close');

  let activeIdx = -1;
  let sourceImg = null;
  let activeStyle = 'contour';
  let seedNormX = 0.5, seedNormY = 0.16;
  let pinNormX = 0.52, pinNormY = 0.22;
  let rippleAnimId = 0;

  function renderPreview(rippleProgress = 1.0) {
    if (!previewCanvas || !sourceImg) return;
    renderGeoRippleToCanvas(sourceImg, {
      targetCanvas: previewCanvas,
      width: 600,
      height: 450,
      styleId: activeStyle,
      placeName: placeInput?.value || 'Christmas Town',
      coordsText: coordsInput?.value || '46.5778° N  11.6710° E',
      seedNormX,
      seedNormY,
      pinNormX,
      pinNormY,
      skyTolerance: Number(tolSlider?.value || 56),
      rippleProgress,
      showFooterBand: false
    });
  }

  function playRippleAnim() {
    if (rippleAnimId) cancelAnimationFrame(rippleAnimId);
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / 1150);
      const eased = 1 - Math.pow(1 - p, 2.2);
      renderPreview(eased);
      if (p < 1) rippleAnimId = requestAnimationFrame(step);
    };
    rippleAnimId = requestAnimationFrame(step);
  }

  if (stylesWrap) {
    stylesWrap.innerHTML = '';
    GEORIPPLE_STYLES.forEach((st) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `gr-style-chip${st.id === activeStyle ? ' active' : ''}`;
      btn.dataset.styleId = st.id;
      btn.textContent = st.label;
      btn.addEventListener('click', () => {
        activeStyle = st.id;
        stylesWrap.querySelectorAll('.gr-style-chip').forEach((b) => b.classList.toggle('active', b === btn));
        playRippleAnim();
      });
      stylesWrap.appendChild(btn);
    });
  }

  previewCanvas?.addEventListener('click', (e) => {
    const rect = previewCanvas.getBoundingClientRect();
    seedNormX = Math.max(0.02, Math.min(0.98, (e.clientX - rect.left) / rect.width));
    seedNormY = Math.max(0.02, Math.min(0.75, (e.clientY - rect.top) / rect.height));
    pinNormX = seedNormX;
    pinNormY = seedNormY;
    playRippleAnim();
    showToast?.('📍 已将天空地图锚点移到点击位置！', 1800);
  });

  placeInput?.addEventListener('input', () => renderPreview(1));
  coordsInput?.addEventListener('input', () => renderPreview(1));
  tolSlider?.addEventListener('input', () => renderPreview(1));
  btnRipple?.addEventListener('click', playRippleAnim);
  btnClose?.addEventListener('click', () => {
    if (rippleAnimId) cancelAnimationFrame(rippleAnimId);
    modal?.classList.add('hidden');
  });

  btnApply?.addEventListener('click', () => {
    if (!previewCanvas || activeIdx < 0) return;
    renderPreview(1.0);
    let dataUrl = '';
    try {
      dataUrl = previewCanvas.toDataURL('image/jpeg', 0.90);
    } catch (_) {
      showToast?.('⚠️ 图片导出受限，请重试或换一张本地照片～', 2400);
      return;
    }
    onApplyEditedPhoto?.(activeIdx, dataUrl, (placeInput?.value || '').trim());
    modal?.classList.add('hidden');
    showToast?.('✨ 已将天空地图旅行 P 图应用到圣诞树照片上！', 2800);
  });

  function openForPhoto(photoIdx, photoData) {
    if (!modal || !photoData?.dataUrl) return;
    activeIdx = photoIdx;
    seedNormX = 0.5; seedNormY = 0.16; pinNormX = 0.52; pinNormY = 0.22;
    if (placeInput) placeInput.value = (photoData.caption || 'Ortisei').slice(0, 22);
    if (coordsInput) coordsInput.value = '46.5778° N  11.6710° E';
    modal.classList.remove('hidden');
    const img = new Image();
    img.onload = () => {
      sourceImg = img;
      playRippleAnim();
    };
    img.src = photoData.dataUrl;
  }

  return {
    openForPhoto,
    close: () => {
      if (rippleAnimId) cancelAnimationFrame(rippleAnimId);
      modal?.classList.add('hidden');
    },
    isOpen: () => Boolean(modal && !modal.classList.contains('hidden'))
  };
}
