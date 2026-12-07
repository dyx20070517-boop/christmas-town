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

export function createHandGestureController({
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

  // Smoothed cursor & gesture state machine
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
    // Distance from wrist (0) to middle MCP (9) = palm reference length
    const palmLen = Math.hypot(lm[9].x - lm[0].x, lm[9].y - lm[0].y) || 0.001;
    // Average distance from wrist (0) to the 4 fingertips (8, 12, 16, 20)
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

    // Palm center (mirrored X so swiping hand left moves cursor left & spins tree left!)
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

    // Update glowing starlight cursor on screen
    cursorEl.classList.remove('hidden');
    cursorEl.classList.toggle('fist', gestureState === 'FIST');
    cursorEl.style.left = `${smoothX}px`;
    cursorEl.style.top = `${smoothY}px`;

    // Normalized -1..+1 hand coordinates + live swipe velocity (vx, vy)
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

    // Handle gesture transitions:
    // OPEN -> FIST: grab targeted photo (or arm close if lightbox is already open)
    if (prevGesture === 'OPEN' && gestureState === 'FIST') {
      if (isPhotoOpen && isPhotoOpen()) {
        pendingCloseLightbox = true;
      } else if (currentAimIndex !== null) {
        grabbedIndex = currentAimIndex;
        if (onGrabPhoto) onGrabPhoto(grabbedIndex);
      }
    }

    // FIST -> OPEN: open grabbed photo! (or close open lightbox)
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

    // Update starlight cursor helper label with live swipe velocity feedback!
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
