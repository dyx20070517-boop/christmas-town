import * as THREE from 'three';
import {
  AVATAR_CATALOG,
  animateAvatarPose,
  createPlayableAvatar
} from './models/thirdPersonAvatars.js?v=202612072315';

const TP_SETTINGS_KEY = 'fairy_christmas_town_tp_ui_v1';
const TP_AVATAR_KEY = 'fairy_christmas_town_tp_avatar_v1';

const DEFAULT_UI_CONFIG = {
  theme: 'xmas', // 'xmas' (Golden Star) | 'cny' (Cute Awakening Lion 醒狮)
  opacity: 0.92,
  color: '#ffd97d',
  scale: 1.0,
  sensitivity: 1.0,
  positions: {
    joystick: null,
    jump: null,
    run: null,
    crouch: null
  }
};

function loadUiConfig() {
  try {
    const raw = localStorage.getItem(TP_SETTINGS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        ...DEFAULT_UI_CONFIG,
        ...parsed,
        positions: { ...DEFAULT_UI_CONFIG.positions, ...(parsed.positions || {}) }
      };
    }
  } catch {
    // ignore
  }
  return { ...DEFAULT_UI_CONFIG, positions: { ...DEFAULT_UI_CONFIG.positions } };
}

function saveUiConfig(cfg) {
  try {
    localStorage.setItem(TP_SETTINGS_KEY, JSON.stringify(cfg));
  } catch {
    // ignore
  }
}

function loadSavedAvatarId() {
  try {
    const id = localStorage.getItem(TP_AVATAR_KEY);
    if (id && AVATAR_CATALOG.some((a) => a.id === id)) return id;
  } catch {
    // ignore
  }
  return 'santa';
}

function shortestAngleDiff(from, to) {
  let diff = ((to - from + Math.PI) % (Math.PI * 2)) - Math.PI;
  if (diff < -Math.PI) diff += Math.PI * 2;
  return diff;
}

export function createThirdPersonController({
  scene,
  camera,
  renderer,
  controls,
  getCurrentWorld,
  onFlashTransition,
  showToast
}) {
  let active = false;
  let avatarId = loadSavedAvatarId();
  let avatar = null;
  let uiConfig = loadUiConfig();
  let editHudMode = false;

  const holder = new THREE.Group();
  holder.visible = false;
  scene.add(holder);

  // Character physics & locomotion state
  const state = {
    pos: new THREE.Vector3(0, 0, 8.2),
    yaw: Math.PI, // Facing north (-Z) toward the Christmas tree/town on spawn
    velY: 0,
    onGround: true,
    isRunning: false,
    isCrouching: false,
    speedNorm: 0,
    gaitPhase: 0,
    landSquash: 0
  };

  // Third-person camera spherical orbit around character
  let camYaw = 0; // Camera sits at +Z behind player looking toward -Z
  let camPitch = 0.28;
  const camDist = 5.4;
  const _desiredCamPos = new THREE.Vector3();
  const _lookTarget = new THREE.Vector3();

  // Joystick & Keyboard input state
  const joy = { x: 0, y: 0, pointerId: null };
  const keys = { w: false, a: false, s: false, d: false };

  // DOM References
  const hudRoot = document.getElementById('tp-hud');
  const joyWrap = document.getElementById('tp-joystick-wrap');
  const joyBase = document.getElementById('tp-joystick-base');
  const joyThumb = document.getElementById('tp-joystick-thumb');
  const btnJump = document.getElementById('tp-btn-jump');
  const btnRun = document.getElementById('tp-btn-run');
  const btnCrouch = document.getElementById('tp-btn-crouch');
  const btnToggleMode = document.getElementById('btn-toggle-tp');
  const btnOpenAvatar = document.getElementById('btn-tp-avatar');
  const btnOpenSettings = document.getElementById('btn-tp-settings');

  // Character Selector Modal
  const avatarModal = document.getElementById('tp-avatar-modal');
  const avatarGrid = document.getElementById('tp-avatar-grid');
  const avatarClose = document.getElementById('tp-avatar-close');
  const avatarTabBtns = Array.from(document.querySelectorAll('.tp-cat-tab'));
  let activeAvatarTab = 'christmas';

  // HUD Customizer Panel
  const settingsPanel = document.getElementById('tp-settings-panel');
  const settingsClose = document.getElementById('tp-settings-close');
  const btnThemeXmas = document.getElementById('tp-theme-xmas');
  const btnThemeCny = document.getElementById('tp-theme-cny');
  const sliderOpacity = document.getElementById('tp-ui-opacity');
  const inputColor = document.getElementById('tp-ui-color');
  const sliderScale = document.getElementById('tp-ui-scale');
  const sliderSens = document.getElementById('tp-cam-sens');
  const btnResetUi = document.getElementById('tp-ui-reset');
  const valOpacity = document.getElementById('tp-val-opacity');
  const valScale = document.getElementById('tp-val-scale');
  const valSens = document.getElementById('tp-val-sens');

  const draggableNodes = {
    joystick: joyWrap,
    jump: btnJump,
    run: btnRun,
    crouch: btnCrouch
  };

  function getWorldSpawn(worldKey) {
    if (worldKey === 'cabin') {
      return { pos: new THREE.Vector3(0, 0, -175.8), yaw: Math.PI, camYaw: 0 };
    }
    if (worldKey === 'snowGlobe') {
      return { pos: new THREE.Vector3(160, 0, 7.6), yaw: Math.PI, camYaw: 0 };
    }
    if (worldKey === 'photoWorld') {
      return { pos: new THREE.Vector3(-160, 0, 9.2), yaw: Math.PI, camYaw: 0 };
    }
    if (worldKey === 'gingerbread') {
      return { pos: new THREE.Vector3(4.5, 0, 8.6), yaw: Math.PI, camYaw: 0 };
    }
    if (worldKey === 'carolStage') {
      return { pos: new THREE.Vector3(-5.0, 0, 8.6), yaw: Math.PI, camYaw: 0 };
    }
    return { pos: new THREE.Vector3(0, 0, 8.8), yaw: Math.PI, camYaw: 0 };
  }

  function clampPositionToWorld(worldKey, p) {
    if (worldKey === 'cabin') {
      p.x = THREE.MathUtils.clamp(p.x, -7.2, 7.2);
      p.z = THREE.MathUtils.clamp(p.z, -184.4, -173.2);
    } else if (worldKey === 'snowGlobe') {
      const dx = p.x - 160;
      const dz = p.z;
      const r = Math.hypot(dx, dz);
      if (r > 15.6) {
        p.x = 160 + (dx / r) * 15.6;
        p.z = (dz / r) * 15.6;
      }
    } else if (worldKey === 'photoWorld') {
      const dx = p.x + 160;
      const dz = p.z;
      const r = Math.hypot(dx, dz);
      if (r > 17.5) {
        p.x = -160 + (dx / r) * 17.5;
        p.z = (dz / r) * 17.5;
      }
    } else {
      // Main Town
      p.x = THREE.MathUtils.clamp(p.x, -21.5, 21.5);
      p.z = THREE.MathUtils.clamp(p.z, -18.5, 21.5);
    }
  }

  function spawnAvatarModel(id) {
    if (avatar) {
      holder.remove(avatar.root);
    }
    avatarId = id;
    avatar = createPlayableAvatar(id);
    holder.add(avatar.root);
    try {
      localStorage.setItem(TP_AVATAR_KEY, id);
    } catch {
      // ignore
    }
    const meta = AVATAR_CATALOG.find((a) => a.id === id);
    if (btnOpenAvatar && meta) {
      btnOpenAvatar.textContent = `${meta.icon} 切换形象`;
    }
  }
  spawnAvatarModel(avatarId);

  function syncActionButtonVisuals() {
    if (btnRun) {
      btnRun.classList.toggle('active', state.isRunning);
      const lbl = btnRun.querySelector('.tp-btn-lbl');
      const ico = btnRun.querySelector('.tp-btn-ico');
      if (lbl) lbl.textContent = state.isRunning ? '奔跑' : '行走';
      if (ico) ico.textContent = state.isRunning ? '🏃' : '🚶';
    }
    if (btnCrouch) {
      btnCrouch.classList.toggle('active', state.isCrouching);
    }
  }

  function applyUiCustomization() {
    if (!hudRoot) return;
    hudRoot.dataset.theme = uiConfig.theme === 'cny' ? 'cny' : 'xmas';
    hudRoot.style.setProperty('--tp-opacity', String(uiConfig.opacity));
    hudRoot.style.setProperty('--tp-accent', uiConfig.color || '#ffd97d');
    hudRoot.style.setProperty('--tp-scale', String(uiConfig.scale));
    hudRoot.classList.toggle('edit-layout', editHudMode);

    if (btnThemeXmas) btnThemeXmas.classList.toggle('active', uiConfig.theme === 'xmas');
    if (btnThemeCny) btnThemeCny.classList.toggle('active', uiConfig.theme === 'cny');
    if (sliderOpacity) sliderOpacity.value = String(Math.round(uiConfig.opacity * 100));
    if (valOpacity) valOpacity.textContent = `${Math.round(uiConfig.opacity * 100)}%`;
    if (inputColor) inputColor.value = uiConfig.color || '#ffd97d';
    if (sliderScale) sliderScale.value = String(uiConfig.scale);
    if (valScale) valScale.textContent = `${Math.round(uiConfig.scale * 100)}%`;
    if (sliderSens) sliderSens.value = String(uiConfig.sensitivity);
    if (valSens) valSens.textContent = `${uiConfig.sensitivity.toFixed(1)}×`;

    // Apply saved custom screen coordinates if present
    for (const [key, node] of Object.entries(draggableNodes)) {
      if (!node) continue;
      const savedPos = uiConfig.positions[key];
      if (savedPos && typeof savedPos.left === 'number' && typeof savedPos.top === 'number') {
        node.style.left = `${Math.min(window.innerWidth - 54, Math.max(8, savedPos.left))}px`;
        node.style.top = `${Math.min(window.innerHeight - 54, Math.max(8, savedPos.top))}px`;
        node.style.right = 'auto';
        node.style.bottom = 'auto';
      } else {
        node.style.left = '';
        node.style.top = '';
        node.style.right = '';
        node.style.bottom = '';
      }
    }
  }
  applyUiCustomization();

  // =========================================================================
  // DRAGGABLE UI REPOSITIONING WHEN CUSTOMIZER MODE IS OPEN
  // =========================================================================
  function bindLayoutDrag(key, node) {
    if (!node) return;
    let dragPid = null;
    let offX = 0;
    let offY = 0;

    node.addEventListener('pointerdown', (e) => {
      if (!editHudMode) return;
      e.preventDefault();
      e.stopPropagation();
      dragPid = e.pointerId;
      const rect = node.getBoundingClientRect();
      offX = e.clientX - rect.left;
      offY = e.clientY - rect.top;
      node.setPointerCapture?.(e.pointerId);
    });

    node.addEventListener('pointermove', (e) => {
      if (!editHudMode || dragPid !== e.pointerId) return;
      e.preventDefault();
      e.stopPropagation();
      const rect = node.getBoundingClientRect();
      const left = THREE.MathUtils.clamp(e.clientX - offX, 8, window.innerWidth - rect.width - 8);
      const top = THREE.MathUtils.clamp(e.clientY - offY, 8, window.innerHeight - rect.height - 8);
      node.style.left = `${left}px`;
      node.style.top = `${top}px`;
      node.style.right = 'auto';
      node.style.bottom = 'auto';
      uiConfig.positions[key] = { left: Math.round(left), top: Math.round(top) };
    });

    const endDrag = (e) => {
      if (dragPid !== e.pointerId) return;
      dragPid = null;
      node.releasePointerCapture?.(e.pointerId);
      saveUiConfig(uiConfig);
    };
    node.addEventListener('pointerup', endDrag);
    node.addEventListener('pointercancel', endDrag);
  }
  Object.entries(draggableNodes).forEach(([k, n]) => bindLayoutDrag(k, n));

  // =========================================================================
  // 360° VIRTUAL JOYSTICK INPUT
  // =========================================================================
  function updateJoystickFromPointer(clientX, clientY) {
    if (!joyBase || !joyThumb) return;
    const rect = joyBase.getBoundingClientRect();
    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const maxR = rect.width * 0.38;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > maxR) {
      dx = (dx / dist) * maxR;
      dy = (dy / dist) * maxR;
    }
    joy.x = dx / maxR;
    joy.y = dy / maxR;
    joyThumb.style.transform = `translate(${dx}px, ${dy}px)`;
  }

  function resetJoystick() {
    joy.x = 0;
    joy.y = 0;
    joy.pointerId = null;
    if (joyThumb) joyThumb.style.transform = 'translate(0px, 0px)';
  }

  if (joyBase) {
    joyBase.addEventListener('pointerdown', (e) => {
      if (!active || editHudMode) return;
      e.preventDefault();
      e.stopPropagation();
      joy.pointerId = e.pointerId;
      joyBase.setPointerCapture?.(e.pointerId);
      updateJoystickFromPointer(e.clientX, e.clientY);
    });
    joyBase.addEventListener('pointermove', (e) => {
      if (joy.pointerId !== e.pointerId || editHudMode) return;
      e.preventDefault();
      e.stopPropagation();
      updateJoystickFromPointer(e.clientX, e.clientY);
    });
    const endJoy = (e) => {
      if (joy.pointerId !== e.pointerId) return;
      joyBase.releasePointerCapture?.(e.pointerId);
      resetJoystick();
    };
    joyBase.addEventListener('pointerup', endJoy);
    joyBase.addEventListener('pointercancel', endJoy);
  }

  // =========================================================================
  // RIGHT-SIDE ACTION BUTTONS (JUMP / WALK-RUN / CROUCH)
  // =========================================================================
  function triggerJump() {
    if (!active || editHudMode) return;
    if (state.onGround) {
      if (state.isCrouching) {
        state.isCrouching = false;
        syncActionButtonVisuals();
      }
      state.velY = 6.2;
      state.onGround = false;
    }
  }

  if (btnJump) {
    btnJump.addEventListener('pointerdown', (e) => {
      if (editHudMode) return;
      e.stopPropagation();
      triggerJump();
    });
  }
  if (btnRun) {
    btnRun.addEventListener('click', (e) => {
      if (editHudMode) return;
      e.stopPropagation();
      state.isRunning = !state.isRunning;
      if (state.isRunning) state.isCrouching = false;
      syncActionButtonVisuals();
    });
  }
  if (btnCrouch) {
    btnCrouch.addEventListener('click', (e) => {
      if (editHudMode) return;
      e.stopPropagation();
      state.isCrouching = !state.isCrouching;
      if (state.isCrouching) state.isRunning = false;
      syncActionButtonVisuals();
    });
  }

  // Keyboard bonus controls on desktop
  window.addEventListener('keydown', (e) => {
    if (!active) return;
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    const k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') keys.w = true;
    if (k === 's' || k === 'arrowdown') keys.s = true;
    if (k === 'a' || k === 'arrowleft') keys.a = true;
    if (k === 'd' || k === 'arrowright') keys.d = true;
    if (k === ' ') {
      e.preventDefault();
      triggerJump();
    }
    if (k === 'shift') {
      state.isRunning = !state.isRunning;
      if (state.isRunning) state.isCrouching = false;
      syncActionButtonVisuals();
    }
    if (k === 'c') {
      state.isCrouching = !state.isCrouching;
      if (state.isCrouching) state.isRunning = false;
      syncActionButtonVisuals();
    }
  });
  window.addEventListener('keyup', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') keys.w = false;
    if (k === 's' || k === 'arrowdown') keys.s = false;
    if (k === 'a' || k === 'arrowleft') keys.a = false;
    if (k === 'd' || k === 'arrowright') keys.d = false;
  });

  // =========================================================================
  // THIRD-PERSON CAMERA DRAG-TO-ORBIT (Respects Sensitivity!)
  // =========================================================================
  let lookPointerId = null;
  let lastLookX = 0;
  let lastLookY = 0;

  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (!active || editHudMode) return;
    if (lookPointerId !== null) return;
    lookPointerId = e.pointerId;
    lastLookX = e.clientX;
    lastLookY = e.clientY;
  });
  window.addEventListener('pointermove', (e) => {
    if (!active || lookPointerId !== e.pointerId) return;
    const dx = e.clientX - lastLookX;
    const dy = e.clientY - lastLookY;
    lastLookX = e.clientX;
    lastLookY = e.clientY;
    const sens = 0.0052 * (uiConfig.sensitivity || 1.0);
    camYaw -= dx * sens;
    camPitch = THREE.MathUtils.clamp(camPitch + dy * sens, 0.06, 0.92);
  });
  const endLook = (e) => {
    if (lookPointerId === e.pointerId) lookPointerId = null;
  };
  window.addEventListener('pointerup', endLook);
  window.addEventListener('pointercancel', endLook);

  // =========================================================================
  // CHARACTER SELECTOR MODAL (Christmas vs Animal Categories)
  // =========================================================================
  function renderAvatarGrid() {
    if (!avatarGrid) return;
    avatarGrid.innerHTML = '';
    const items = AVATAR_CATALOG.filter((a) => a.category === activeAvatarTab);
    items.forEach((item) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = `tp-avatar-card${item.id === avatarId ? ' selected' : ''}`;
      card.innerHTML = `
        <span class="tp-av-icon">${item.icon}</span>
        <span class="tp-av-name">${item.name}</span>
        <span class="tp-av-desc">${item.desc}</span>
      `;
      card.addEventListener('click', () => {
        spawnAvatarModel(item.id);
        renderAvatarGrid();
        state.velY = 2.8;
        state.onGround = false;
        showToast?.(`✨ 已切换第三人称形象为：${item.icon} ${item.name}！`, 2600);
        if (avatarModal) avatarModal.classList.add('hidden');
      });
      avatarGrid.appendChild(card);
    });
  }

  avatarTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeAvatarTab = btn.dataset.cat || 'christmas';
      avatarTabBtns.forEach((b) => b.classList.toggle('active', b === btn));
      renderAvatarGrid();
    });
  });

  if (btnOpenAvatar && avatarModal) {
    btnOpenAvatar.addEventListener('click', () => {
      renderAvatarGrid();
      avatarModal.classList.toggle('hidden');
    });
  }
  if (avatarClose && avatarModal) {
    avatarClose.addEventListener('click', () => avatarModal.classList.add('hidden'));
  }

  // =========================================================================
  // TOP-RIGHT HUD CUSTOMIZER PANEL (Position, Theme, Opacity, Color, Size, Sens)
  // =========================================================================
  function setEditHudMode(on) {
    editHudMode = Boolean(on);
    if (settingsPanel) settingsPanel.classList.toggle('hidden', !editHudMode);
    if (btnOpenSettings) btnOpenSettings.classList.toggle('active', editHudMode);
    applyUiCustomization();
    if (editHudMode) {
      resetJoystick();
      showToast?.('🎛️ 已开启按键自定义模式：直接拖动左下角摇杆与右侧按键调整位置！', 3400);
    }
  }

  if (btnOpenSettings) {
    btnOpenSettings.addEventListener('click', () => setEditHudMode(!editHudMode));
  }
  if (settingsClose) {
    settingsClose.addEventListener('click', () => setEditHudMode(false));
  }
  if (btnThemeXmas) {
    btnThemeXmas.addEventListener('click', () => {
      uiConfig.theme = 'xmas';
      applyUiCustomization();
      saveUiConfig(uiConfig);
    });
  }
  if (btnThemeCny) {
    btnThemeCny.addEventListener('click', () => {
      uiConfig.theme = 'cny';
      applyUiCustomization();
      saveUiConfig(uiConfig);
    });
  }
  if (sliderOpacity) {
    sliderOpacity.addEventListener('input', () => {
      uiConfig.opacity = THREE.MathUtils.clamp(Number(sliderOpacity.value) / 100, 0.25, 1.0);
      applyUiCustomization();
      saveUiConfig(uiConfig);
    });
  }
  if (inputColor) {
    inputColor.addEventListener('input', () => {
      uiConfig.color = inputColor.value;
      applyUiCustomization();
      saveUiConfig(uiConfig);
    });
  }
  if (sliderScale) {
    sliderScale.addEventListener('input', () => {
      uiConfig.scale = THREE.MathUtils.clamp(Number(sliderScale.value), 0.65, 1.45);
      applyUiCustomization();
      saveUiConfig(uiConfig);
    });
  }
  if (sliderSens) {
    sliderSens.addEventListener('input', () => {
      uiConfig.sensitivity = THREE.MathUtils.clamp(Number(sliderSens.value), 0.3, 2.5);
      applyUiCustomization();
      saveUiConfig(uiConfig);
    });
  }
  if (btnResetUi) {
    btnResetUi.addEventListener('click', () => {
      uiConfig = { ...DEFAULT_UI_CONFIG, positions: { ...DEFAULT_UI_CONFIG.positions } };
      applyUiCustomization();
      saveUiConfig(uiConfig);
      showToast?.('✨ 已恢复所有第三人称按键默认位置与外观！', 2400);
    });
  }

  // =========================================================================
  // ENTER / EXIT THIRD-PERSON MODE WITH GOLDEN LIGHT FLASH TRANSITION
  // =========================================================================
  function repositionForWorld(worldKey) {
    const sp = getWorldSpawn(worldKey);
    state.pos.copy(sp.pos);
    state.yaw = sp.yaw;
    state.velY = 0;
    state.onGround = true;
    camYaw = sp.camYaw;
    camPitch = 0.28;
    holder.position.copy(state.pos);
    holder.rotation.y = state.yaw;
    if (active) {
      snapCameraBehindPlayer();
    }
  }

  function snapCameraBehindPlayer() {
    const hDist = Math.cos(camPitch) * camDist;
    const vDist = Math.sin(camPitch) * camDist + 1.35;
    camera.position.set(
      state.pos.x + Math.sin(camYaw) * hDist,
      Math.max(0.75, state.pos.y + vDist),
      state.pos.z + Math.cos(camYaw) * hDist
    );
    controls.target.set(state.pos.x, state.pos.y + 0.95, state.pos.z);
    camera.lookAt(controls.target);
  }

  function applyActiveState(nextActive) {
    active = nextActive;
    holder.visible = active;
    if (hudRoot) hudRoot.classList.toggle('hidden', !active);
    if (btnOpenSettings) btnOpenSettings.classList.toggle('hidden', !active);
    if (btnOpenAvatar) btnOpenAvatar.classList.toggle('hidden', !active);
    if (btnToggleMode) {
      btnToggleMode.classList.toggle('active', active);
      btnToggleMode.textContent = active ? '🔙 退出第三人称' : '🚶 第三人称';
    }
    if (!active) {
      setEditHudMode(false);
      if (avatarModal) avatarModal.classList.add('hidden');
      resetJoystick();
      lookPointerId = null;
    } else {
      repositionForWorld(getCurrentWorld());
      syncActionButtonVisuals();
      const meta = AVATAR_CATALOG.find((a) => a.id === avatarId);
      showToast?.(
        `✨ 已进入第三人称漫游（当前形象：${meta ? meta.icon + meta.name : '圣诞老人'}）！左下角摇杆360°移动，拖动画面转视角～`,
        4500
      );
    }
  }

  function setEnabled(nextActive) {
    if (nextActive === active) return;
    if (onFlashTransition) {
      onFlashTransition(() => applyActiveState(nextActive));
    } else {
      applyActiveState(nextActive);
    }
  }

  if (btnToggleMode) {
    btnToggleMode.addEventListener('click', () => setEnabled(!active));
  }

  // =========================================================================
  // PER-FRAME LOCOMOTION, PHYSICS & FOLLOW CAMERA UPDATE
  // =========================================================================
  function update(dt, elapsed) {
    if (!active || !avatar) return;

    // Combine 360° virtual joystick + optional WASD keyboard input
    let inX = joy.x;
    let inY = joy.y;
    if (keys.d) inX += 1;
    if (keys.a) inX -= 1;
    if (keys.s) inY += 1;
    if (keys.w) inY -= 1;

    const mag = Math.min(1, Math.hypot(inX, inY));
    if (mag > 0.06) {
      const nx = inX / Math.max(1, Math.hypot(inX, inY));
      const ny = inY / Math.max(1, Math.hypot(inX, inY));

      // Camera-relative 360° horizontal basis:
      // Forward (joystick UP => ny < 0) moves along (-sin(camYaw), -cos(camYaw))
      // Right   (joystick RIGHT => nx > 0) moves along (cos(camYaw), -sin(camYaw))
      const forward = -ny;
      const right = nx;
      const worldMoveX = -Math.sin(camYaw) * forward + Math.cos(camYaw) * right;
      const worldMoveZ = -Math.cos(camYaw) * forward - Math.sin(camYaw) * right;

      // Rotate character smoothly so legs ALWAYS stride in the exact direction of joystick motion!
      const targetYaw = Math.atan2(worldMoveX, worldMoveZ);
      state.yaw += shortestAngleDiff(state.yaw, targetYaw) * Math.min(1, dt * 14);

      const moveSpeed = state.isCrouching ? 1.85 : state.isRunning ? 6.8 : 3.5;
      state.pos.x += worldMoveX * moveSpeed * dt;
      state.pos.z += worldMoveZ * moveSpeed * dt;
      state.speedNorm = mag;
    } else {
      state.speedNorm += (0 - state.speedNorm) * Math.min(1, dt * 12);
    }

    // Vertical Jump & Gravity Physics
    if (!state.onGround || state.velY !== 0) {
      state.velY -= 16.5 * dt;
      state.pos.y += state.velY * dt;
      if (state.pos.y <= 0) {
        state.pos.y = 0;
        state.velY = 0;
        state.onGround = true;
        state.landSquash = 1.0;
      }
    }
    if (state.landSquash > 0) {
      state.landSquash = Math.max(0, state.landSquash - dt * 5.5);
    }

    const worldKey = getCurrentWorld();
    clampPositionToWorld(worldKey, state.pos);

    holder.position.copy(state.pos);
    holder.rotation.y = state.yaw;

    // Ergonomic & anatomical skeletal animation
    animateAvatarPose(avatar, state, dt, elapsed);

    // Smooth third-person follow camera
    const hDist = Math.cos(camPitch) * camDist;
    const vDist = Math.sin(camPitch) * camDist + 1.35;
    _desiredCamPos.set(
      state.pos.x + Math.sin(camYaw) * hDist,
      Math.max(0.75, state.pos.y + vDist),
      state.pos.z + Math.cos(camYaw) * hDist
    );
    // Keep camera inside Cozy Cabin walls when exploring cabin in third-person
    if (worldKey === 'cabin') {
      _desiredCamPos.x = THREE.MathUtils.clamp(_desiredCamPos.x, -8.1, 8.1);
      _desiredCamPos.y = THREE.MathUtils.clamp(_desiredCamPos.y, 1.4, 8.8);
      _desiredCamPos.z = THREE.MathUtils.clamp(_desiredCamPos.z, -185.2, -172.2);
    }

    camera.position.lerp(_desiredCamPos, Math.min(1, dt * 10));
    _lookTarget.set(state.pos.x, state.pos.y + (state.isCrouching ? 0.62 : 0.96), state.pos.z);
    controls.target.lerp(_lookTarget, Math.min(1, dt * 14));
    camera.lookAt(controls.target);
  }

  return {
    isActive: () => active,
    setEnabled,
    repositionForWorld,
    update
  };
}
