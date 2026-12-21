import * as THREE from 'three';
import { playCameraShutterSound } from './audio.js';
import { addPhotoToPolaroidAlbum } from './polaroidAlbumStudio.js?v=202612212300';

const CAM_FILTERS = [
  { id: 'none', label: '原图蓝调', css: 'none' },
  { id: 'pinkFilm', label: '粉霞胶片', css: 'saturate(1.22) contrast(1.05) sepia(0.14) hue-rotate(-14deg) brightness(1.04)' },
  { id: 'warmGold', label: '暖金圣诞', css: 'saturate(1.28) contrast(1.08) sepia(0.24) brightness(1.05)' },
  { id: 'snowIce', label: '冷白雪境', css: 'saturate(0.92) contrast(1.1) brightness(1.08) hue-rotate(8deg)' },
  { id: 'softDream', label: '复古柔光', css: 'saturate(1.12) contrast(0.95) brightness(1.09) sepia(0.1)' }
];

export function createPhotoCameraMode({
  scene,
  camera,
  renderer,
  controls,
  thirdPerson,
  showToast
}) {
  let open = false;
  let camMode = 'scenic'; // 'scenic' (他拍) | 'selfie' (自拍)
  let filterIdx = 0;
  let gridOn = true;
  let polaroidOn = true;
  let selfieAngleOffset = 0;
  let baseFov = camera.fov || 46;
  let currentFov = 46;
  let savedCamPos = new THREE.Vector3();
  let savedTarget = new THREE.Vector3();
  let lastDataUrl = '';
  let dragSelfiePointerId = null;
  let dragLastX = 0;

  const hud = document.getElementById('photo-camera-hud');
  const gridOverlay = document.getElementById('cam-grid-overlay');
  const shutterFlash = document.getElementById('cam-shutter-flash');
  const btnModeSelfie = document.getElementById('btn-cam-selfie');
  const btnModeScenic = document.getElementById('btn-cam-scenic');
  const filterStrip = document.getElementById('cam-filter-strip');
  const zoomSlider = document.getElementById('cam-zoom-slider');
  const zoomLabel = document.getElementById('cam-zoom-label');
  const btnGrid = document.getElementById('btn-cam-grid');
  const btnPolaroid = document.getElementById('btn-cam-polaroid');
  const btnShutter = document.getElementById('btn-cam-shutter');
  const btnClose = document.getElementById('btn-cam-close');
  const badgeMode = document.getElementById('cam-mode-badge');

  const previewModal = document.getElementById('cam-preview-modal');
  const previewImg = document.getElementById('cam-preview-img');
  const btnDownload = document.getElementById('btn-cam-download');
  const btnRetake = document.getElementById('btn-cam-retake');

  function applyFilterCss() {
    const f = CAM_FILTERS[filterIdx] || CAM_FILTERS[0];
    if (renderer && renderer.domElement) {
      renderer.domElement.style.filter = open ? f.css : '';
    }
    if (filterStrip) {
      filterStrip.querySelectorAll('.cam-filter-chip').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.filterId === f.id);
      });
    }
  }

  function updateFov(fovVal) {
    currentFov = THREE.MathUtils.clamp(fovVal, 26, 68);
    if (open) {
      camera.fov = currentFov;
      camera.updateProjectionMatrix();
    }
    if (zoomSlider) zoomSlider.value = String(Math.round(currentFov));
    if (zoomLabel) {
      const mm = Math.round(THREE.MathUtils.mapLinear(currentFov, 68, 26, 24, 85));
      zoomLabel.textContent = `${mm}mm`;
    }
  }

  function syncModeButtons() {
    if (btnModeSelfie) btnModeSelfie.classList.toggle('active', camMode === 'selfie');
    if (btnModeScenic) btnModeScenic.classList.toggle('active', camMode === 'scenic');
    if (badgeMode) {
      badgeMode.textContent = camMode === 'selfie' ? '🤳 自拍模式 · 拖动调整机位' : '📷 他拍模式 · 自由构图';
    }
    if (gridOverlay) gridOverlay.classList.toggle('hidden', !gridOn);
    if (btnGrid) btnGrid.classList.toggle('active', gridOn);
    if (btnPolaroid) btnPolaroid.classList.toggle('active', polaroidOn);
  }

  function frameSelfieCamera(instant = false) {
    if (!thirdPerson) return;
    const pose = thirdPerson.getAvatarPose();
    const p = pose.position;
    const headY = p.y + (pose.isCrouching ? 0.85 : 1.32);
    // Position selfie lens in front of character's facing yaw (plus user orbit offset)
    const lensYaw = pose.yaw + selfieAngleOffset;
    const dist = 2.65;
    const camX = p.x + Math.sin(lensYaw) * dist;
    const camZ = p.z + Math.cos(lensYaw) * dist;
    const camY = Math.max(0.85, headY + 0.24);
    const target = new THREE.Vector3(p.x, headY - 0.14, p.z);

    if (instant) {
      camera.position.set(camX, camY, camZ);
      controls.target.copy(target);
      camera.lookAt(target);
    } else {
      camera.position.lerp(new THREE.Vector3(camX, camY, camZ), 0.18);
      controls.target.lerp(target, 0.22);
      camera.lookAt(controls.target);
    }
  }

  function setMode(nextMode) {
    camMode = nextMode === 'selfie' ? 'selfie' : 'scenic';
    if (!open) return;
    if (camMode === 'selfie') {
      selfieAngleOffset = 0.18;
      thirdPerson?.setSelfiePreview(true, performance.now() * 0.001);
      frameSelfieCamera(true);
      updateFov(44);
      showToast?.('🤳 已切换到自拍模式！可左右拖动微调机位，选好滤镜拍一张吧～', 2800);
    } else {
      thirdPerson?.setSelfiePreview(false, 0);
      updateFov(48);
      showToast?.('📷 已切换到他拍风景模式！可自由缩放与拖动构图～', 2600);
    }
    syncModeButtons();
  }

  function openCamera(initialMode = 'scenic') {
    if (open) return;
    open = true;
    baseFov = camera.fov || 46;
    savedCamPos.copy(camera.position);
    savedTarget.copy(controls.target);
    document.body.classList.add('photo-camera-active');
    if (hud) hud.classList.remove('hidden');
    if (previewModal) previewModal.classList.add('hidden');
    setMode(initialMode);
    applyFilterCss();
    syncModeButtons();
  }

  function closeCamera() {
    if (!open) return;
    open = false;
    document.body.classList.remove('photo-camera-active');
    if (hud) hud.classList.add('hidden');
    if (previewModal) previewModal.classList.add('hidden');
    thirdPerson?.setSelfiePreview(false, 0);
    if (renderer && renderer.domElement) {
      renderer.domElement.style.filter = '';
    }
    camera.fov = baseFov;
    camera.updateProjectionMatrix();
    camera.position.copy(savedCamPos);
    controls.target.copy(savedTarget);
    camera.lookAt(savedTarget);
  }

  function triggerShutterFlash() {
    if (!shutterFlash) return;
    shutterFlash.classList.remove('active');
    void shutterFlash.offsetWidth;
    shutterFlash.classList.add('active');
  }

  function capturePhoto() {
    if (!open) return;
    playCameraShutterSound();
    triggerShutterFlash();

    // Render synchronously right before copying WebGL drawing buffer
    renderer.render(scene, camera);
    const glCanvas = renderer.domElement;
    const srcW = glCanvas.width || window.innerWidth;
    const srcH = glCanvas.height || window.innerHeight;
    const maxDim = 1920;
    const scale = Math.min(1, maxDim / Math.max(srcW, srcH));
    const drawW = Math.max(2, Math.round(srcW * scale));
    const drawH = Math.max(2, Math.round(srcH * scale));

    const f = CAM_FILTERS[filterIdx] || CAM_FILTERS[0];
    const out = document.createElement('canvas');
    const padSide = polaroidOn ? Math.round(drawW * 0.042) : 0;
    const padTop = polaroidOn ? Math.round(drawW * 0.042) : 0;
    const padBottom = polaroidOn ? Math.round(drawH * 0.16) : 0;
    out.width = drawW + padSide * 2;
    out.height = drawH + padTop + padBottom;

    const ctx = out.getContext('2d');
    if (polaroidOn) {
      const grad = ctx.createLinearGradient(0, 0, 0, out.height);
      grad.addColorStop(0, '#fcfaf4');
      grad.addColorStop(1, '#f3ecde');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, out.width, out.height);
    }

    ctx.save();
    if (f.css && f.css !== 'none' && 'filter' in ctx) {
      ctx.filter = f.css;
    }
    ctx.drawImage(glCanvas, 0, 0, srcW, srcH, padSide, padTop, drawW, drawH);
    ctx.restore();

    if (polaroidOn) {
      ctx.strokeStyle = 'rgba(195, 165, 115, 0.45)';
      ctx.lineWidth = Math.max(2, Math.round(drawW * 0.002));
      ctx.strokeRect(padSide, padTop, drawW, drawH);

      const fontSize = Math.max(15, Math.round(padBottom * 0.28));
      ctx.fillStyle = '#3b2e26';
      ctx.font = `600 ${fontSize}px "Noto Sans SC", "Microsoft YaHei", sans-serif`;
      ctx.textBaseline = 'middle';
      const titleText = camMode === 'selfie' ? '✨ 童话圣诞小镇 · 自拍留念' : '🎄 童话圣诞小镇 · 风景明信片';
      ctx.fillText(titleText, padSide + Math.round(drawW * 0.015), padTop + drawH + padBottom * 0.42);

      const subSize = Math.max(11, Math.round(fontSize * 0.68));
      ctx.fillStyle = '#8b735e';
      ctx.font = `500 ${subSize}px "Noto Sans SC", "Microsoft YaHei", sans-serif`;
      const now = new Date();
      const stamp = `${now.getFullYear()}.${String(now.getMonth() + 1).padStart(2, '0')}.${String(now.getDate()).padStart(2, '0')} · ${f.label}`;
      ctx.fillText(stamp, padSide + Math.round(drawW * 0.015), padTop + drawH + padBottom * 0.74);
    }

    try {
      lastDataUrl = out.toDataURL('image/png');
      addPhotoToPolaroidAlbum({
        dataUrl: lastDataUrl,
        caption: camMode === 'selfie' ? '童话圣诞小镇 · 自拍留念' : '童话圣诞小镇 · 风景明信片',
        cameraName: polaroidOn ? '小镇拍立得模式' : '小镇相机',
        source: 'photoMode'
      });
      if (previewImg) previewImg.src = lastDataUrl;
      if (previewModal) previewModal.classList.remove('hidden');
      showToast?.('📸 咔嚓！照片已冲洗完成，并已自动存入「宝丽来相册」～', 2800);
    } catch {
      showToast?.('⚠️ 浏览器限制导出画布，请截屏留念～', 2600);
    }
  }

  // Event wiring
  btnModeSelfie?.addEventListener('click', () => setMode('selfie'));
  btnModeScenic?.addEventListener('click', () => setMode('scenic'));
  btnClose?.addEventListener('click', closeCamera);
  btnShutter?.addEventListener('click', capturePhoto);
  btnGrid?.addEventListener('click', () => {
    gridOn = !gridOn;
    syncModeButtons();
  });
  btnPolaroid?.addEventListener('click', () => {
    polaroidOn = !polaroidOn;
    syncModeButtons();
  });
  zoomSlider?.addEventListener('input', () => updateFov(Number(zoomSlider.value)));

  if (filterStrip) {
    filterStrip.querySelectorAll('.cam-filter-chip').forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        filterIdx = idx;
        applyFilterCss();
      });
    });
  }

  btnRetake?.addEventListener('click', () => {
    if (previewModal) previewModal.classList.add('hidden');
  });

  btnDownload?.addEventListener('click', () => {
    if (!lastDataUrl) return;
    const link = document.createElement('a');
    link.href = lastDataUrl;
    link.download = `christmas-town-${camMode}-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    showToast?.('💾 照片已下载到本地相册/下载目录！', 2200);
  });

  // Allow dragging horizontally in selfie mode to adjust angle cleanly
  renderer?.domElement?.addEventListener('pointerdown', (e) => {
    if (!open || camMode !== 'selfie' || (previewModal && !previewModal.classList.contains('hidden'))) return;
    dragSelfiePointerId = e.pointerId;
    dragLastX = e.clientX;
  });
  window.addEventListener('pointermove', (e) => {
    if (!open || camMode !== 'selfie' || dragSelfiePointerId !== e.pointerId) return;
    const dx = e.clientX - dragLastX;
    dragLastX = e.clientX;
    selfieAngleOffset = THREE.MathUtils.clamp(selfieAngleOffset - dx * 0.006, -1.15, 1.15);
  });
  window.addEventListener('pointerup', (e) => {
    if (dragSelfiePointerId === e.pointerId) dragSelfiePointerId = null;
  });

  return {
    isOpen: () => open,
    isScenicMode: () => open && camMode === 'scenic',
    isSelfieMode: () => open && camMode === 'selfie',
    open: openCamera,
    close: closeCamera,
    capture: capturePhoto,
    update: (elapsed) => {
      if (!open) return;
      if (camMode === 'selfie') {
        thirdPerson?.setSelfiePreview(true, elapsed);
        frameSelfieCamera(false);
      }
    }
  };
}
