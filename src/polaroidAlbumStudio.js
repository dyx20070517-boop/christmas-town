export const POLAROID_ALBUM_KEY = 'christmas_town_polaroid_album_v1';
const MAX_ALBUM_PHOTOS = 32;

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
    cameraName: String(cameraName || 'Polaroid 600').slice(0, 48),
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

export function createPolaroidGradedCanvas(sourceEl, { caption = '', cameraName = 'Polaroid 600', isAlreadyFramed = false } = {}) {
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

  // Subtle paper fiber border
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

  const winX = 28;
  const winY = 28;
  const winSize = 484;

  // Center-crop square photo
  const cropSide = Math.min(srcW, srcH);
  const sx = (srcW - cropSide) * 0.5;
  const sy = (srcH - cropSide) * 0.5;

  ctx.save();
  ctx.beginPath();
  ctx.rect(winX, winY, winSize, winSize);
  ctx.clip();

  // Base image with authentic warm Polaroid film tone curve
  if ('filter' in ctx) {
    ctx.filter = 'contrast(0.96) saturate(1.16) sepia(0.16) brightness(1.06)';
  }
  ctx.drawImage(sourceEl, sx, sy, cropSide, cropSide, winX, winY, winSize, winSize);
  ctx.filter = 'none';

  // Lifted vintage teal-slate shadows + warm creamy highlight haze
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = 'rgba(28, 42, 38, 0.22)';
  ctx.fillRect(winX, winY, winSize, winSize);

  ctx.globalCompositeOperation = 'soft-light';
  const warmGlow = ctx.createLinearGradient(winX, winY, winX + winSize, winY + winSize);
  warmGlow.addColorStop(0, 'rgba(255, 224, 178, 0.34)');
  warmGlow.addColorStop(0.55, 'rgba(250, 240, 220, 0.08)');
  warmGlow.addColorStop(1, 'rgba(92, 134, 148, 0.24)');
  ctx.fillStyle = warmGlow;
  ctx.fillRect(winX, winY, winSize, winSize);

  // Nostalgic radial edge vignette
  ctx.globalCompositeOperation = 'source-over';
  const vig = ctx.createRadialGradient(
    winX + winSize * 0.5,
    winY + winSize * 0.48,
    winSize * 0.28,
    winX + winSize * 0.5,
    winY + winSize * 0.5,
    winSize * 0.72
  );
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(28, 22, 18, 0.26)');
  ctx.fillStyle = vig;
  ctx.fillRect(winX, winY, winSize, winSize);

  // Subtle organic film grain specks
  for (let i = 0; i < 650; i++) {
    const gx = winX + Math.random() * winSize;
    const gy = winY + Math.random() * winSize;
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,250,238,0.06)' : 'rgba(24,20,16,0.055)';
    ctx.fillRect(gx, gy, 2, 2);
  }
  ctx.restore();

  // Inner recessed window bezel line
  ctx.strokeStyle = 'rgba(130, 118, 102, 0.32)';
  ctx.lineWidth = 2;
  ctx.strokeRect(winX, winY, winSize, winSize);

  // Handwritten-feel bottom margin caption & date stamp
  const finalCaption = String(caption || 'Cozy Cabin · 宝丽来瞬间').trim().slice(0, 34);
  ctx.fillStyle = '#382f28';
  ctx.font = 'italic 600 24px Georgia, "Noto Serif SC", "Microsoft YaHei", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(finalCaption, outW * 0.5, 562);

  ctx.fillStyle = '#8b7b6a';
  ctx.font = '500 13px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  const shortCam = String(cameraName || 'Polaroid 600').split('(')[0].trim().slice(0, 26);
  ctx.fillText(`${shortCam}  ·  ${formatDateStamp()}`, outW * 0.5, 606);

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
  onRestoreView
}) {
  let mediaStream = null;
  let facingMode = 'user';
  let activeLightboxId = null;
  let developHudTimer = null;

  const camModal = document.getElementById('polaroid-cam-modal');
  const videoEl = document.getElementById('pol-cam-video');
  const camStatusEl = document.getElementById('pol-cam-status');
  const captionInput = document.getElementById('pol-cam-caption');
  const btnFlipCam = document.getElementById('btn-pol-flip-cam');
  const btnShutter = document.getElementById('btn-pol-shutter');
  const btnSnapScene = document.getElementById('btn-pol-snap-scene');
  const inputFileDevelop = document.getElementById('pol-file-develop');
  const btnCloseCam = document.getElementById('btn-pol-cam-close');

  const devHud = document.getElementById('pol-develop-hud');
  const devFill = document.getElementById('pol-dev-fill');
  const devText = document.getElementById('pol-dev-text');
  const btnDevAlbum = document.getElementById('btn-pol-dev-album');
  const btnDevRetake = document.getElementById('btn-pol-dev-retake');
  const btnDevBack = document.getElementById('btn-pol-dev-back');

  const albumModal = document.getElementById('polaroid-album-modal');
  const albumGrid = document.getElementById('pol-album-grid');
  const albumCount = document.getElementById('pol-album-count');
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
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      if (camStatusEl) {
        camStatusEl.textContent = '当前环境未检测到摄像头接口，可直接点击「拍当前小屋」或「选本地照片冲印」体验显影～';
        camStatusEl.classList.remove('hidden');
      }
      if (btnShutter) btnShutter.disabled = true;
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
      if (btnShutter) btnShutter.disabled = false;
    } catch (_) {
      if (camStatusEl) {
        camStatusEl.textContent = '未检测到可用摄像头或权限未开启，可直接点击「拍当前小屋」或「选本地照片冲印」体验宝丽来显影！';
        camStatusEl.classList.remove('hidden');
      }
      if (btnShutter) btnShutter.disabled = true;
    }
  }

  function showDevelopHud() {
    if (!devHud) return;
    devHud.classList.remove('hidden');
    if (devFill) devFill.style.width = '4%';
    if (devText) devText.textContent = '🎞️ 宝丽来相纸显影中... 0%';
    if (developHudTimer) {
      window.clearTimeout(developHudTimer);
      developHudTimer = null;
    }
  }

  function hideDevelopHud() {
    if (devHud) devHud.classList.add('hidden');
  }

  function triggerDevelopFromElement(sourceEl, meta = {}) {
    stopStream();
    if (camModal) camModal.classList.add('hidden');

    const camName = meta.cameraName || cabinAndPhotos?.getActivePolaroidInfo?.()?.name || 'Polaroid 600';
    const caption = (captionInput?.value || '').trim() || meta.caption || '温暖小屋 · 宝丽来纪念';
    const gradedCanvas = createPolaroidGradedCanvas(sourceEl, {
      caption,
      cameraName: camName,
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
        cameraName: camName,
        source: meta.source || 'webcam'
      });
    }

    onFocusPolaroid?.();
    cabinAndPhotos?.startDevelopingPrint?.(gradedCanvas, caption);
    showDevelopHud();
    showToast?.('📸 咔嚓！镜头已拉近宝丽来，相纸正在缓缓显影并自动存入相册～', 3600);
  }

  function captureFromWebcam() {
    if (!videoEl || !videoEl.videoWidth) {
      showToast?.('📷 摄像头画面尚未就绪，试试「拍当前小屋」或「选本地照片冲印」吧～', 2800);
      return;
    }
    triggerDevelopFromElement(videoEl, {
      source: 'webcam',
      caption: (captionInput?.value || '').trim() || 'Polaroid Self-Portrait'
    });
  }

  function captureCurrentScene() {
    if (!renderer || !scene || !camera) return;
    // Capture cleanly before zooming to the Polaroid close-up
    renderer.render(scene, camera);
    triggerDevelopFromElement(renderer.domElement, {
      source: 'cabinScene',
      caption: (captionInput?.value || '').trim() || 'Cozy Cabin · 温暖小屋'
    });
  }

  function openCameraModal() {
    if (albumModal) albumModal.classList.add('hidden');
    if (lightbox) lightbox.classList.add('hidden');
    if (camModal) camModal.classList.remove('hidden');
    if (captionInput) captionInput.value = '';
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

  function renderAlbumGrid() {
    if (!albumGrid) return;
    const photos = getPolaroidAlbumPhotos();
    if (albumCount) albumCount.textContent = `${photos.length} 张`;
    albumGrid.innerHTML = '';

    if (photos.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'pol-album-empty';
      empty.innerHTML = '🎞️ 相册还是空的哦～<br/>在温暖小屋双击桌面宝丽来拍照，或在小镇用「📸 拍照」拍下的拍立得，以及你之前保存的拍立得照片都可以放进来！';
      albumGrid.appendChild(empty);
      return;
    }

    photos.forEach((p, idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'pol-album-card';
      const tilt = ((idx % 5) - 2) * 1.4;
      card.style.transform = `rotate(${tilt}deg)`;

      const img = document.createElement('img');
      img.src = p.dataUrl;
      img.alt = p.caption || '宝丽来照片';
      img.loading = 'lazy';

      const cap = document.createElement('div');
      cap.className = 'pol-album-cap';
      cap.textContent = p.caption || '温暖小屋纪念';

      const meta = document.createElement('div');
      meta.className = 'pol-album-meta';
      meta.textContent = `${p.source === 'photoMode' ? '小镇拍立得' : p.source === 'import' ? '已导入' : '宝丽来实拍'} · ${p.dateStr || ''}`;

      card.appendChild(img);
      card.appendChild(cap);
      card.appendChild(meta);
      card.addEventListener('click', () => openLightbox(p));
      albumGrid.appendChild(card);
    });
  }

  function openAlbumModal() {
    closeCameraModal();
    closeLightbox();
    renderAlbumGrid();
    if (albumModal) albumModal.classList.remove('hidden');
  }

  function closeAlbumModal() {
    closeLightbox();
    if (albumModal) albumModal.classList.add('hidden');
  }

  function updateDevelopProgress(progress) {
    if (!devHud || devHud.classList.contains('hidden')) return;
    const pct = Math.max(0, Math.min(100, Math.round((progress || 0) * 100)));
    if (devFill) devFill.style.width = `${pct}%`;
    if (devText) {
      devText.textContent = pct >= 100
        ? '✨ 显影完成！已自动存入宝丽来相册～'
        : `🎞️ 宝丽来相纸化学显影中... ${pct}%`;
    }
  }

  // Event bindings
  btnCloseCam?.addEventListener('click', closeCameraModal);
  btnFlipCam?.addEventListener('click', () => {
    facingMode = facingMode === 'user' ? 'environment' : 'user';
    startCameraStream();
    showToast?.(facingMode === 'user' ? '🤳 已切换为前置镜头' : '📷 已切换为后置镜头', 1800);
  });
  btnShutter?.addEventListener('click', captureFromWebcam);
  btnSnapScene?.addEventListener('click', captureCurrentScene);

  inputFileDevelop?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        triggerDevelopFromElement(img, {
          source: 'upload',
          caption: (captionInput?.value || '').trim() || file.name.replace(/\.[^.]+$/, '').slice(0, 24)
        });
      };
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
    e.target.value = '';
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
            cameraName: '历史拍立得导入',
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
            renderAlbumGrid();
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
    renderAlbumGrid();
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
    renderAlbumGrid();
    showToast?.('🗑️ 已从宝丽来相册移除该照片', 2000);
  });

  window.addEventListener('polaroid-album-updated', () => {
    if (albumModal && !albumModal.classList.contains('hidden')) {
      renderAlbumGrid();
    }
  });

  return {
    openCameraModal,
    closeCameraModal,
    openAlbumModal,
    closeAlbumModal,
    hideDevelopHud,
    isOpen: () => Boolean(
      (camModal && !camModal.classList.contains('hidden')) ||
      (albumModal && !albumModal.classList.contains('hidden'))
    ),
    updateDevelopProgress
  };
}
