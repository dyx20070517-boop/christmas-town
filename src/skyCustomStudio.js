import * as THREE from 'three';

const STORAGE_KEY = 'christmas_town_custom_sky_v1';

const PRESET_PALETTES = [
  { id: 'blueOrange', label: '蓝橙撞色', colorCount: 2, blendMode: 'contrast', colors: ['#142864', '#ff8e42', '#ffd27d'], cloudColor: '#ffd8ba' },
  { id: 'auroraRose', label: '极光粉紫', colorCount: 3, blendMode: 'gradient', colors: ['#181c4c', '#62d9b8', '#f298c4'], cloudColor: '#ffe6f4' },
  { id: 'iceBlue', label: '冰蓝雪境', colorCount: 2, blendMode: 'gradient', colors: ['#0e224e', '#7ac7ff', '#d8f1ff'], cloudColor: '#f2f8ff' },
  { id: 'roseGold', label: '玫瑰金暮', colorCount: 3, blendMode: 'contrast', colors: ['#351646', '#d85c8a', '#ffd074'], cloudColor: '#ffe0c8' },
  { id: 'deepNight', label: '午夜星海', colorCount: 1, blendMode: 'gradient', colors: ['#0a1230', '#1e3570', '#3d63a8'], cloudColor: '#c8d8ff' }
];

const STAR_COLORS = {
  gold: ['#fff6c4', '#ffd76b', '#ffb84d'],
  white: ['#ffffff', '#eef6ff', '#cbe4ff'],
  pink: ['#fff0f7', '#ffb5dc', '#ff86c0'],
  cyan: ['#e6ffff', '#8ff5ff', '#5ad6ff'],
  rainbow: ['#ffe57f', '#ff9ad5', '#8cf4ff', '#a8ffba', '#d8a6ff']
};

export function createSkyCustomStudio({
  camera,
  renderer,
  townDecor,
  clientToNdc,
  onApplyLighting,
  onBeforeApply,
  showToast
}) {
  let open = false;
  let starBrushActive = false;
  let paintingStroke = false;
  let currentStrokeId = 0;
  let lastPaintUv = null;
  let starUndoStack = [];

  const state = loadSavedState();

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();

  // DOM References
  const panel = document.getElementById('sky-studio-panel');
  const btnClose = document.getElementById('btn-sky-studio-close');
  const btnToggleStudio = document.getElementById('btn-sky-studio');
  const countBtns = Array.from(document.querySelectorAll('.sky-count-btn'));
  const blendBtns = Array.from(document.querySelectorAll('.sky-blend-btn'));
  const colorInputs = [
    document.getElementById('sky-color-1'),
    document.getElementById('sky-color-2'),
    document.getElementById('sky-color-3')
  ];
  const colorWraps = [
    document.getElementById('sky-color-wrap-1'),
    document.getElementById('sky-color-wrap-2'),
    document.getElementById('sky-color-wrap-3')
  ];
  const presetBtns = Array.from(document.querySelectorAll('.sky-preset-chip'));
  const cloudCountSlider = document.getElementById('sky-cloud-count');
  const cloudCountLabel = document.getElementById('sky-cloud-count-val');
  const cloudScaleSlider = document.getElementById('sky-cloud-scale');
  const cloudColorInput = document.getElementById('sky-cloud-color');
  const btnCloudShuffle = document.getElementById('btn-sky-cloud-shuffle');
  const btnCloudClear = document.getElementById('btn-sky-cloud-clear');

  const btnStarBrush = document.getElementById('btn-sky-star-brush');
  const starSizeSlider = document.getElementById('sky-star-size');
  const starColorBtns = Array.from(document.querySelectorAll('.sky-star-color-btn'));
  const btnStarUndo = document.getElementById('btn-sky-star-undo');
  const btnStarClear = document.getElementById('btn-sky-star-clear');
  const btnApplyNow = document.getElementById('btn-sky-apply');

  function getDefaultState() {
    return {
      active: false,
      colorCount: 2,
      blendMode: 'gradient', // 'gradient' | 'contrast'
      colors: ['#162658', '#d6689c', '#ffb678'],
      cloudCount: 10,
      cloudScale: 1.0,
      cloudColor: '#ffeaf4',
      cloudSeed: 42,
      starBrushSize: 1.15,
      starBrushColor: 'gold',
      stars: []
    };
  }

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...getDefaultState(),
          ...parsed,
          colors: Array.isArray(parsed.colors) && parsed.colors.length >= 3 ? parsed.colors.slice(0, 3) : getDefaultState().colors,
          stars: Array.isArray(parsed.stars) ? parsed.stars.slice(0, 1200) : []
        };
      }
    } catch {
      // ignore storage errors
    }
    return getDefaultState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }

  function seededRand(seed) {
    let x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453123;
    return x - Math.floor(x);
  }

  function hexToRgb(hex) {
    const clean = String(hex || '#182850').replace('#', '');
    const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0');
    const n = parseInt(full, 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  function rgbaStr(hex, a) {
    const { r, g, b } = hexToRgb(hex);
    return `rgba(${r}, ${g}, ${b}, ${a})`;
  }

  function mixHex(hexA, hexB, t) {
    const a = hexToRgb(hexA);
    const b = hexToRgb(hexB);
    const r = Math.round(a.r + (b.r - a.r) * t);
    const g = Math.round(a.g + (b.g - a.g) * t);
    const bl = Math.round(a.b + (b.b - a.b) * t);
    return `#${((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1)}`;
  }

  function drawSkyGradient(W, H) {
    const activeColors = state.colors.slice(0, state.colorCount);
    const g = ctx.createLinearGradient(0, 0, 0, H);

    // On an equirectangular sky sphere, H*0.0 is zenith, H*0.50 is geometric horizon,
    // and H*0.22..0.48 is the main visible sky dome behind the snowy mountains & Cathedral!
    if (activeColors.length === 1) {
      const c0 = activeColors[0];
      if (state.blendMode === 'contrast') {
        g.addColorStop(0.0, mixHex(c0, '#040714', 0.42));
        g.addColorStop(0.30, c0);
        g.addColorStop(0.38, mixHex(c0, '#ffffff', 0.34));
        g.addColorStop(0.52, c0);
        g.addColorStop(1.0, mixHex(c0, '#060a18', 0.5));
      } else {
        g.addColorStop(0.0, mixHex(c0, '#040816', 0.38));
        g.addColorStop(0.32, c0);
        g.addColorStop(0.49, mixHex(c0, '#d8e8ff', 0.22));
        g.addColorStop(1.0, mixHex(c0, '#091022', 0.35));
      }
    } else if (activeColors.length === 2) {
      const [c0, c1] = activeColors;
      if (state.blendMode === 'contrast') {
        g.addColorStop(0.0, c0);
        g.addColorStop(0.33, c0);
        g.addColorStop(0.36, mixHex(c0, c1, 0.5));
        g.addColorStop(0.39, c1);
        g.addColorStop(0.56, c1);
        g.addColorStop(1.0, mixHex(c1, '#0c1020', 0.45));
      } else {
        g.addColorStop(0.0, c0);
        g.addColorStop(0.24, c0);
        g.addColorStop(0.46, c1);
        g.addColorStop(0.60, c1);
        g.addColorStop(1.0, mixHex(c1, '#091022', 0.42));
      }
    } else {
      const [c0, c1, c2] = activeColors;
      if (state.blendMode === 'contrast') {
        g.addColorStop(0.0, c0);
        g.addColorStop(0.27, c0);
        g.addColorStop(0.30, c1);
        g.addColorStop(0.39, c1);
        g.addColorStop(0.42, c2);
        g.addColorStop(0.55, c2);
        g.addColorStop(1.0, mixHex(c2, '#0b1020', 0.42));
      } else {
        g.addColorStop(0.0, c0);
        g.addColorStop(0.20, c0);
        g.addColorStop(0.35, c1);
        g.addColorStop(0.48, c2);
        g.addColorStop(0.60, c2);
        g.addColorStop(1.0, mixHex(c2, '#0c1428', 0.38));
      }
    }

    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  }

  function drawSingleCloud(cx, cy, scale, cloudHex, W) {
    const puffs = [
      { dx: -44, dy: 8, rx: 36, ry: 17 },
      { dx: -16, dy: -4, rx: 44, ry: 23 },
      { dx: 20, dy: -2, rx: 40, ry: 20 },
      { dx: 48, dy: 10, rx: 32, ry: 15 },
      { dx: 2, dy: 12, rx: 56, ry: 15 }
    ];

    for (const shiftX of [0, -W, W]) {
      if (cx + shiftX < -180 || cx + shiftX > W + 180) continue;
      ctx.save();
      ctx.translate(cx + shiftX, cy);
      ctx.scale(scale, scale);

      for (const p of puffs) {
        const rg = ctx.createRadialGradient(p.dx, p.dy - p.ry * 0.25, p.rx * 0.12, p.dx, p.dy, p.rx);
        rg.addColorStop(0, rgbaStr(cloudHex, 0.86));
        rg.addColorStop(0.55, rgbaStr(cloudHex, 0.48));
        rg.addColorStop(1, rgbaStr(cloudHex, 0));
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.ellipse(p.dx, p.dy, p.rx, p.ry, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawClouds(W, H) {
    const count = Math.max(0, Math.min(28, Math.round(state.cloudCount || 0)));
    if (count === 0) return;

    for (let i = 0; i < count; i++) {
      const sBase = state.cloudSeed * 37.1 + i * 19.37;
      const cx = seededRand(sBase + 1) * W;
      const cy = H * (0.22 + seededRand(sBase + 2) * 0.22);
      const sc = (0.72 + seededRand(sBase + 3) * 0.78) * (state.cloudScale || 1.0);
      drawSingleCloud(cx, cy, sc, state.cloudColor || '#ffeaf4', W);
    }
  }

  function drawStarShape(x, y, radius, colorHex, kind) {
    ctx.save();
    ctx.translate(x, y);

    // Soft radial star glow
    const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 2.5);
    glow.addColorStop(0, rgbaStr(colorHex, 0.92));
    glow.addColorStop(0.35, rgbaStr(colorHex, 0.36));
    glow.addColorStop(1, rgbaStr(colorHex, 0));
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    if (kind === 1) {
      // Crisp 4-point sparkle cross
      const outer = radius * 1.35;
      const inner = radius * 0.24;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        const r = i % 2 === 0 ? outer : inner;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    } else if (kind === 2) {
      // 5-pointed fairy star
      const outer = radius * 1.15;
      const inner = radius * 0.48;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        const r = i % 2 === 0 ? outer : inner;
        if (i === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
        else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
    } else {
      // Pinpoint glowing star dot
      ctx.beginPath();
      ctx.arc(0, 0, Math.max(1.2, radius * 0.42), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawPaintedStars(W, H) {
    // Subtle baseline ambient night micro-stars so sky never feels flat
    for (let i = 0; i < 65; i++) {
      const sx = seededRand(i * 11.7 + 3.1) * W;
      const sy = seededRand(i * 23.4 + 5.7) * H * 0.56;
      const alpha = 0.22 + seededRand(i * 5.9) * 0.45;
      ctx.fillStyle = `rgba(255, 250, 236, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, 0.7 + seededRand(i * 8.3) * 1.1, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const st of state.stars) {
      const px = st.u * W;
      const py = st.vy * H;
      for (const shiftX of [0, -W, W]) {
        if (px + shiftX < -24 || px + shiftX > W + 24) continue;
        drawStarShape(px + shiftX, py, st.size, st.color, st.kind);
      }
    }
  }

  function applySkyAndLighting(persist = true) {
    const W = canvas.width;
    const H = canvas.height;
    drawSkyGradient(W, H);
    drawClouds(W, H);
    drawPaintedStars(W, H);
    tex.needsUpdate = true;

    const activeColors = state.colors.slice(0, state.colorCount);
    const topCol = activeColors[0];
    const bottomCol = activeColors[activeColors.length - 1];
    const fogCol = mixHex(bottomCol, '#1a2748', 0.35);
    const accentNum = parseInt(mixHex(bottomCol, '#fff1cc', 0.38).slice(1), 16);

    onBeforeApply?.();
    townDecor.setCustomSkyTexture(tex, accentNum);
    onApplyLighting?.({
      topHex: topCol,
      bottomHex: bottomCol,
      fogHex: fogCol
    });
    state.active = true;
    if (persist) saveState();
  }

  function syncUiControls() {
    countBtns.forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.count) === state.colorCount);
    });
    blendBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.blend === state.blendMode);
    });
    colorInputs.forEach((inp, idx) => {
      if (inp) inp.value = state.colors[idx] || '#ffffff';
      if (colorWraps[idx]) colorWraps[idx].classList.toggle('hidden', idx >= state.colorCount);
    });
    if (cloudCountSlider) cloudCountSlider.value = String(state.cloudCount);
    if (cloudCountLabel) cloudCountLabel.textContent = `${state.cloudCount}朵`;
    if (cloudScaleSlider) cloudScaleSlider.value = String(state.cloudScale);
    if (cloudColorInput) cloudColorInput.value = state.cloudColor;
    if (starSizeSlider) starSizeSlider.value = String(state.starBrushSize);
    if (btnStarBrush) {
      btnStarBrush.classList.toggle('active', starBrushActive);
      btnStarBrush.textContent = starBrushActive ? '✨ 星星笔刷：开启（拖拽天空绘制）' : '✨ 星星笔刷：关';
    }
    starColorBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.starColor === state.starBrushColor);
    });
  }

  function setStarBrushEnabled(next) {
    starBrushActive = Boolean(next);
    document.body.classList.toggle('sky-painting-active', open && starBrushActive);
    syncUiControls();
    if (renderer && renderer.domElement) {
      renderer.domElement.style.cursor = starBrushActive ? 'crosshair' : 'grab';
    }
    if (starBrushActive) {
      showToast?.('✨ 已开启「星星笔刷」！直接在上方天空滑动即可撒下闪亮星星，再次点击按钮关闭以恢复旋转视角～', 3800);
    }
  }

  function stampStarsAtClient(clientX, clientY) {
    if (!townDecor?.skyDome) return false;
    const ndc = clientToNdc(clientX, clientY);
    pointerNdc.set(ndc.x, ndc.y);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObject(townDecor.skyDome, false);
    if (!hits.length || !hits[0].uv) return false;

    const u = THREE.MathUtils.euclideanModulo(hits[0].uv.x, 1);
    const vy = THREE.MathUtils.clamp(1 - hits[0].uv.y, 0.04, 0.72);
    if (lastPaintUv) {
      const du = Math.min(Math.abs(u - lastPaintUv.u), 1 - Math.abs(u - lastPaintUv.u));
      const dv = Math.abs(vy - lastPaintUv.vy);
      if (Math.hypot(du, dv) < 0.012) return true;
    }
    lastPaintUv = { u, vy };

    const palette = STAR_COLORS[state.starBrushColor] || STAR_COLORS.gold;
    const baseSize = (state.starBrushSize || 1.15) * 4.5;
    const batch = [];

    // Main painted hero star + 2 soft trailing stardust sparkles
    for (let i = 0; i < 3; i++) {
      const spread = i === 0 ? 0 : 0.018 * (state.starBrushSize || 1.0);
      const su = THREE.MathUtils.euclideanModulo(u + (Math.random() - 0.5) * spread * 2, 1);
      const svy = THREE.MathUtils.clamp(vy + (Math.random() - 0.5) * spread, 0.03, 0.76);
      const color = palette[Math.floor(Math.random() * palette.length)];
      const kind = i === 0 ? (Math.random() < 0.55 ? 1 : 2) : (Math.random() < 0.35 ? 1 : 0);
      const size = i === 0 ? baseSize * (0.85 + Math.random() * 0.45) : baseSize * (0.32 + Math.random() * 0.25);
      batch.push({ u: su, vy: svy, size, color, kind, strokeId: currentStrokeId });
    }

    state.stars.push(...batch);
    if (state.stars.length > 1200) {
      state.stars.splice(0, state.stars.length - 1200);
    }
    applySkyAndLighting(false);
    return true;
  }

  // Panel Interactions
  countBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.colorCount = THREE.MathUtils.clamp(Number(btn.dataset.count) || 2, 1, 3);
      syncUiControls();
      applySkyAndLighting(true);
    });
  });

  blendBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.blendMode = btn.dataset.blend === 'contrast' ? 'contrast' : 'gradient';
      syncUiControls();
      applySkyAndLighting(true);
    });
  });

  colorInputs.forEach((inp, idx) => {
    if (!inp) return;
    inp.addEventListener('input', () => {
      state.colors[idx] = inp.value;
      applySkyAndLighting(true);
    });
  });

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = PRESET_PALETTES.find((p) => p.id === btn.dataset.presetId);
      if (!preset) return;
      state.colorCount = preset.colorCount;
      state.blendMode = preset.blendMode;
      state.colors = [...preset.colors];
      state.cloudColor = preset.cloudColor;
      syncUiControls();
      applySkyAndLighting(true);
      showToast?.(`🎨 已应用「${preset.label}」天空配色`, 1800);
    });
  });

  cloudCountSlider?.addEventListener('input', () => {
    state.cloudCount = Number(cloudCountSlider.value);
    if (cloudCountLabel) cloudCountLabel.textContent = `${state.cloudCount}朵`;
    applySkyAndLighting(true);
  });

  cloudScaleSlider?.addEventListener('input', () => {
    state.cloudScale = Number(cloudScaleSlider.value);
    applySkyAndLighting(true);
  });

  cloudColorInput?.addEventListener('input', () => {
    state.cloudColor = cloudColorInput.value;
    applySkyAndLighting(true);
  });

  btnCloudShuffle?.addEventListener('click', () => {
    state.cloudSeed = Math.floor(Math.random() * 9999) + 1;
    if (state.cloudCount === 0) {
      state.cloudCount = 10;
      syncUiControls();
    }
    applySkyAndLighting(true);
  });

  btnCloudClear?.addEventListener('click', () => {
    state.cloudCount = 0;
    syncUiControls();
    applySkyAndLighting(true);
  });

  btnStarBrush?.addEventListener('click', () => setStarBrushEnabled(!starBrushActive));

  starSizeSlider?.addEventListener('input', () => {
    state.starBrushSize = Number(starSizeSlider.value);
    saveState();
  });

  starColorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.starBrushColor = btn.dataset.starColor || 'gold';
      syncUiControls();
      saveState();
    });
  });

  btnStarUndo?.addEventListener('click', () => {
    if (!starUndoStack.length) {
      showToast?.('✨ 暂无可撤销的星星笔迹～', 1600);
      return;
    }
    const prevLen = starUndoStack.pop();
    state.stars.length = Math.min(state.stars.length, prevLen);
    applySkyAndLighting(true);
  });

  btnStarClear?.addEventListener('click', () => {
    if (!state.stars.length) return;
    starUndoStack.push(0);
    state.stars = [];
    applySkyAndLighting(true);
    showToast?.('🧹 已清空画上去的星星，可以重新点缀啦～', 1800);
  });

  btnApplyNow?.addEventListener('click', () => {
    applySkyAndLighting(true);
    showToast?.('🌌 已保存并应用你的专属天空！', 2000);
  });

  btnClose?.addEventListener('click', () => closeStudio());

  // 3D Sky Star Brush pointer handlers
  renderer?.domElement?.addEventListener('pointerdown', (e) => {
    if (!open || !starBrushActive) return;
    paintingStroke = true;
    currentStrokeId += 1;
    lastPaintUv = null;
    starUndoStack.push(state.stars.length);
    if (starUndoStack.length > 25) starUndoStack.shift();
    stampStarsAtClient(e.clientX, e.clientY);
  });

  window.addEventListener('pointermove', (e) => {
    if (!open || !starBrushActive || !paintingStroke) return;
    stampStarsAtClient(e.clientX, e.clientY);
  });

  window.addEventListener('pointerup', () => {
    if (paintingStroke) {
      paintingStroke = false;
      lastPaintUv = null;
      saveState();
    }
  });

  function openStudio() {
    open = true;
    panel?.classList.remove('hidden');
    btnToggleStudio?.classList.add('active');
    syncUiControls();
    applySkyAndLighting(true);
  }

  function closeStudio() {
    open = false;
    setStarBrushEnabled(false);
    panel?.classList.add('hidden');
    btnToggleStudio?.classList.remove('active');
  }

  return {
    isOpen: () => open,
    isPainting: () => open && starBrushActive,
    open: openStudio,
    close: closeStudio,
    toggle: () => (open ? closeStudio() : openStudio()),
    applySavedIfAny: () => {
      if (state.active) {
        syncUiControls();
        applySkyAndLighting(false);
        return true;
      }
      return false;
    }
  };
}
