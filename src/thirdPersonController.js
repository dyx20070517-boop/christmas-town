import * as THREE from 'three';
import {
  AVATAR_CATALOG,
  FLIGHT_PROPS,
  animateAvatarPose,
  buildFlightPropMesh,
  createPlayableAvatar
} from './models/thirdPersonAvatars.js?v=202612140110';

const TP_SETTINGS_KEY = 'fairy_christmas_town_tp_ui_v2';
const TP_AVATAR_KEY = 'fairy_christmas_town_tp_avatar_v2';

const DEFAULT_UI_CONFIG = {
  theme: 'xmas', // 'xmas' (Golden Star) | 'cny' (Cute Awakening Lion 醒狮)
  opacity: 0.92,
  color: '#ffd97d',
  scale: 1.0,
  sensitivity: 1.0,
  flightProp: 'angelWings',
  hideFlightProp: false,
  positions: {
    joystick: null,
    jump: null,
    run: null,
    crouch: null,
    fly: null,
    flyUp: null,
    flyDown: null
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

// =========================================================================
// SOLID WORLD COLLIDERS (Houses, Walls, Floors, Ceilings, Towers & Furniture)
// Guarantees ZERO clipping for every third-person solid character entity!
// =========================================================================
const WORLD_COLLIDERS = {
  town: [
    // Main Christmas Tree base
    { type: 'cyl', x: 0, z: -2.5, r: 1.65, maxY: 6.5 },
    // Gingerbread House solid footprint
    { type: 'box', minX: 3.1, maxX: 8.6, minZ: -1.6, maxZ: 4.1, maxY: 5.8 },
    // Cozy Cabin exterior solid footprint
    { type: 'box', minX: -9.6, maxX: -4.1, minZ: -4.8, maxZ: 0.6, maxY: 5.5 },
    // Carol Stage storybook pedestal
    { type: 'cyl', x: -5.2, z: 2.75, r: 0.9, maxY: 2.0 },
    // European Street Arc buildings & Left/Center/Right Clock Towers (back arc)
    { type: 'box', minX: -17.5, maxX: -10.0, minZ: -14.5, maxZ: -8.5, maxY: 11.0 },
    { type: 'box', minX: -9.5, maxX: -2.2, minZ: -16.8, maxZ: -11.0, maxY: 14.0 },
    { type: 'box', minX: -2.2, maxX: 2.6, minZ: -17.8, maxZ: -12.0, maxY: 18.0 }, // Center Tilted Clock Tower
    { type: 'box', minX: 2.8, maxX: 9.8, minZ: -16.8, maxZ: -11.0, maxY: 14.0 },
    { type: 'box', minX: 9.8, maxX: 16.5, minZ: -14.8, maxZ: -8.2, maxY: 20.0 } // Right Gothic Church Tower
  ],
  cabin: [
    // Solid French Fireplace hearth against back wall
    { type: 'box', minX: -2.3, maxX: 2.3, minZ: -185.0, maxZ: -182.6, maxY: 4.5 },
    // Solid Cloud Sofa on right-back side
    { type: 'box', minX: 2.3, maxX: 6.6, minZ: -182.8, maxZ: -179.4, maxY: 2.2 },
    // Solid Cabin Christmas Tree on left-back side
    { type: 'cyl', x: -4.2, z: -181.2, r: 1.35, maxY: 6.0 },
    // Carved Side Table & Lamp
    { type: 'cyl', x: 5.5, z: -178.4, r: 0.72, maxY: 1.8 }
  ],
  snowGlobe: [
    // Giant Snow Globe Christmas Tree trunk
    { type: 'cyl', x: 160, z: 0, r: 1.65, maxY: 10.5 }
  ],
  photoWorld: [
    // Particle Christmas Tree core
    { type: 'cyl', x: -160, z: 0, r: 1.5, maxY: 10.2 }
  ]
};

export function createThirdPersonController({
  scene,
  camera,
  renderer,
  controls,
  getCurrentWorld,
  getInteractionZones,
  onExecuteInteraction,
  onFlashTransition,
  showToast
}) {
  let active = false;
  let selfiePreview = false;
  let avatarId = loadSavedAvatarId();
  let avatar = null;
  let uiConfig = loadUiConfig();
  let editHudMode = false;

  const holder = new THREE.Group();
  holder.visible = false;
  scene.add(holder);

  const ENTITY_RADIUS = 0.46;

  // Character physics, flight & interaction state
  const state = {
    pos: new THREE.Vector3(0, 0, 8.8),
    yaw: Math.PI,
    velY: 0,
    onGround: true,
    isRunning: false,
    isCrouching: false,
    isFlying: false,
    flyUpHeld: false,
    flyDownHeld: false,
    speedNorm: 0,
    frameMoveDist: 0,
    gaitPhase: 0,
    landSquash: 0,
    interactTimer: 0,
    autoWalkTarget: null,
    autoWalkDone: null
  };

  let camYaw = 0;
  let camPitch = 0.28;
  const camDist = 5.4;
  const _desiredCamPos = new THREE.Vector3();
  const _lookTarget = new THREE.Vector3();

  const joy = { x: 0, y: 0, pointerId: null };
  const keys = { w: false, a: false, s: false, d: false, up: false, down: false };

  // DOM References
  const hudRoot = document.getElementById('tp-hud');
  const joyWrap = document.getElementById('tp-joystick-wrap');
  const joyBase = document.getElementById('tp-joystick-base');
  const joyThumb = document.getElementById('tp-joystick-thumb');
  const btnJump = document.getElementById('tp-btn-jump');
  const btnRun = document.getElementById('tp-btn-run');
  const btnCrouch = document.getElementById('tp-btn-crouch');
  const btnFly = document.getElementById('tp-btn-fly');
  const btnFlyUp = document.getElementById('tp-btn-fly-up');
  const btnFlyDown = document.getElementById('tp-btn-fly-down');
  const btnInteract = document.getElementById('tp-interact-btn');
  const btnHideProp = document.getElementById('btn-tp-hide-prop');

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
  const propSelect = document.getElementById('tp-flight-prop-select');
  const btnResetUi = document.getElementById('tp-ui-reset');
  const valOpacity = document.getElementById('tp-val-opacity');
  const valScale = document.getElementById('tp-val-scale');
  const valSens = document.getElementById('tp-val-sens');

  const draggableNodes = {
    joystick: joyWrap,
    jump: btnJump,
    run: btnRun,
    crouch: btnCrouch,
    fly: btnFly,
    flyUp: btnFlyUp,
    flyDown: btnFlyDown
  };

  if (propSelect) {
    propSelect.innerHTML = '';
    FLIGHT_PROPS.forEach((fp) => {
      const opt = document.createElement('option');
      opt.value = fp.id;
      opt.textContent = `${fp.icon} ${fp.name}`;
      propSelect.appendChild(opt);
    });
  }

  function getWorldSpawn(worldKey) {
    if (worldKey === 'cabin') return { pos: new THREE.Vector3(0, 0, -175.6), yaw: Math.PI, camYaw: 0 };
    if (worldKey === 'snowGlobe') return { pos: new THREE.Vector3(160, 0, 7.8), yaw: Math.PI, camYaw: 0 };
    if (worldKey === 'photoWorld') return { pos: new THREE.Vector3(-160, 0, 9.2), yaw: Math.PI, camYaw: 0 };
    if (worldKey === 'gingerbread') return { pos: new THREE.Vector3(4.5, 0, 8.6), yaw: Math.PI, camYaw: 0 };
    if (worldKey === 'carolStage') return { pos: new THREE.Vector3(-5.0, 0, 8.6), yaw: Math.PI, camYaw: 0 };
    return { pos: new THREE.Vector3(0, 0, 8.8), yaw: Math.PI, camYaw: 0 };
  }

  // Solid Entity Collision Solver (Walls, Floors, Ceilings, Houses & Furniture!)
  function resolveSolidCollisions(worldKey, p) {
    // 1. Solid Ground Floor & Ceiling caps
    if (p.y < 0) p.y = 0;
    const maxCeil = worldKey === 'cabin' ? 7.6 : worldKey === 'snowGlobe' ? 13.5 : 22.0;
    if (p.y > maxCeil) p.y = maxCeil;

    // 2. Solid World Perimeter Walls
    if (worldKey === 'cabin') {
      p.x = THREE.MathUtils.clamp(p.x, -7.2 + ENTITY_RADIUS, 7.2 - ENTITY_RADIUS);
      p.z = THREE.MathUtils.clamp(p.z, -184.5 + ENTITY_RADIUS, -172.8 - ENTITY_RADIUS);
    } else if (worldKey === 'snowGlobe') {
      const dx = p.x - 160;
      const dz = p.z;
      const maxR = Math.max(2.0, Math.sqrt(Math.max(4, 15.6 * 15.6 - p.y * p.y * 0.45)) - ENTITY_RADIUS);
      const r = Math.hypot(dx, dz);
      if (r > maxR) {
        p.x = 160 + (dx / r) * maxR;
        p.z = (dz / r) * maxR;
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
      p.x = THREE.MathUtils.clamp(p.x, -21.2, 21.2);
      p.z = THREE.MathUtils.clamp(p.z, -18.2, 21.2);
    }

    // 3. Solid Houses, Towers, Trees & Interior Furniture (smooth wall-sliding pushout!)
    const listKey =
      worldKey === 'cabin' ? 'cabin' : worldKey === 'snowGlobe' ? 'snowGlobe' : worldKey === 'photoWorld' ? 'photoWorld' : 'town';
    const colliders = WORLD_COLLIDERS[listKey] || [];
    for (const c of colliders) {
      if (p.y > c.maxY) continue;
      if (c.type === 'cyl') {
        const dx = p.x - c.x;
        const dz = p.z - c.z;
        const dist = Math.hypot(dx, dz);
        const minD = c.r + ENTITY_RADIUS;
        if (dist < minD) {
          const nx = dist > 1e-4 ? dx / dist : 0;
          const nz = dist > 1e-4 ? dz / dist : 1;
          p.x = c.x + nx * minD;
          p.z = c.z + nz * minD;
        }
      } else if (c.type === 'box') {
        const clampedX = THREE.MathUtils.clamp(p.x, c.minX, c.maxX);
        const clampedZ = THREE.MathUtils.clamp(p.z, c.minZ, c.maxZ);
        const dx = p.x - clampedX;
        const dz = p.z - clampedZ;
        const distSq = dx * dx + dz * dz;
        if (distSq < ENTITY_RADIUS * ENTITY_RADIUS) {
          if (distSq > 1e-6) {
            const dist = Math.sqrt(distSq);
            p.x = clampedX + (dx / dist) * ENTITY_RADIUS;
            p.z = clampedZ + (dz / dist) * ENTITY_RADIUS;
          } else {
            // Inside box center: push out along nearest face
            const dl = Math.abs(p.x - c.minX);
            const dr = Math.abs(c.maxX - p.x);
            const dt = Math.abs(p.z - c.minZ);
            const db = Math.abs(c.maxZ - p.z);
            const m = Math.min(dl, dr, dt, db);
            if (m === dl) p.x = c.minX - ENTITY_RADIUS;
            else if (m === dr) p.x = c.maxX + ENTITY_RADIUS;
            else if (m === dt) p.z = c.minZ - ENTITY_RADIUS;
            else p.z = c.maxZ + ENTITY_RADIUS;
          }
        }
      }
    }
  }

  function attachFlightPropToAvatar() {
    if (!avatar || !avatar.backSocket) return;
    while (avatar.backSocket.children.length > 0) {
      avatar.backSocket.remove(avatar.backSocket.children[0]);
    }
    const propId = uiConfig.flightProp || 'angelWings';
    const fp = buildFlightPropMesh(propId);
    fp.group.visible = !uiConfig.hideFlightProp && propId !== 'none';
    avatar.backSocket.add(fp.group);
    avatar.flightProp = fp;
  }

  function spawnAvatarModel(id) {
    if (avatar) holder.remove(avatar.root);
    avatarId = id;
    avatar = createPlayableAvatar(id);
    holder.add(avatar.root);
    attachFlightPropToAvatar();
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
    if (btnCrouch) btnCrouch.classList.toggle('active', state.isCrouching);
    if (btnFly) btnFly.classList.toggle('active', state.isFlying);
    if (btnFlyUp) btnFlyUp.classList.toggle('hidden', !state.isFlying && !editHudMode);
    if (btnFlyDown) btnFlyDown.classList.toggle('hidden', !state.isFlying && !editHudMode);
    if (btnHideProp) {
      btnHideProp.classList.toggle('active', uiConfig.hideFlightProp);
      btnHideProp.textContent = uiConfig.hideFlightProp ? '✨ 显示飞行道具' : '🙈 隐藏飞行道具';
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
    if (propSelect) propSelect.value = uiConfig.flightProp || 'angelWings';

    attachFlightPropToAvatar();
    syncActionButtonVisuals();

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
  // RIGHT-SIDE ACTION BUTTONS (JUMP / WALK-RUN / CROUCH / FLY + UP/DOWN)
  // =========================================================================
  function triggerJump() {
    if (!active || editHudMode) return;
    if (state.isFlying) {
      state.pos.y += 0.9;
      return;
    }
    if (state.onGround) {
      if (state.isCrouching) {
        state.isCrouching = false;
        syncActionButtonVisuals();
      }
      state.velY = 6.2;
      state.onGround = false;
    }
  }

  function toggleFlightMode() {
    if (!active || editHudMode) return;
    state.isFlying = !state.isFlying;
    if (state.isFlying) {
      state.isCrouching = false;
      state.onGround = false;
      state.velY = 0;
      if (state.pos.y < 1.0) state.pos.y = 1.2;
      const meta = AVATAR_CATALOG.find((a) => a.id === avatarId);
      showToast?.(
        meta?.naturalFly
          ? `✨ ${meta.icon} ${meta.name}已展翅起飞！按右侧「上升 / 下降」或 E / Q 自由翱翔～`
          : '🪽 已开启飞行模式！按右侧「上升 / 下降」自由高低飞行，可在右上角切换翅膀/喷射背包/滑翔翼～',
        3600
      );
    } else {
      state.flyUpHeld = false;
      state.flyDownHeld = false;
      state.velY = 0;
    }
    syncActionButtonVisuals();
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
      if (state.isFlying) state.isFlying = false;
      state.isCrouching = !state.isCrouching;
      if (state.isCrouching) state.isRunning = false;
      syncActionButtonVisuals();
    });
  }
  if (btnFly) {
    btnFly.addEventListener('click', (e) => {
      if (editHudMode) return;
      e.stopPropagation();
      toggleFlightMode();
    });
  }

  function bindHoldBtn(el, onState) {
    if (!el) return;
    el.addEventListener('pointerdown', (e) => {
      if (editHudMode) return;
      e.preventDefault();
      e.stopPropagation();
      el.setPointerCapture?.(e.pointerId);
      onState(true);
    });
    const end = (e) => {
      el.releasePointerCapture?.(e.pointerId);
      onState(false);
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }
  bindHoldBtn(btnFlyUp, (v) => (state.flyUpHeld = v));
  bindHoldBtn(btnFlyDown, (v) => (state.flyDownHeld = v));

  if (btnHideProp) {
    btnHideProp.addEventListener('click', () => {
      uiConfig.hideFlightProp = !uiConfig.hideFlightProp;
      applyUiCustomization();
      saveUiConfig(uiConfig);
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
    if (k === 'e') keys.up = true;
    if (k === 'q') keys.down = true;
    if (k === 'f') toggleFlightMode();
    if (k === ' ') {
      e.preventDefault();
      if (state.isFlying) keys.up = true;
      else triggerJump();
    }
    if (k === 'shift') {
      state.isRunning = !state.isRunning;
      if (state.isRunning) state.isCrouching = false;
      syncActionButtonVisuals();
    }
    if (k === 'c') {
      if (state.isFlying) keys.down = true;
      else {
        state.isCrouching = !state.isCrouching;
        if (state.isCrouching) state.isRunning = false;
        syncActionButtonVisuals();
      }
    }
  });
  window.addEventListener('keyup', (e) => {
    const k = e.key.toLowerCase();
    if (k === 'w' || k === 'arrowup') keys.w = false;
    if (k === 's' || k === 'arrowdown') keys.s = false;
    if (k === 'a' || k === 'arrowleft') keys.a = false;
    if (k === 'd' || k === 'arrowright') keys.d = false;
    if (k === 'e' || k === ' ') keys.up = false;
    if (k === 'q' || k === 'c') keys.down = false;
  });

  // =========================================================================
  // PROXIMITY CONTEXTUAL INTERACTION BUTTON & SPECIES-APPROPRIATE ACTIONS
  // =========================================================================
  let nearbyZone = null;

  function updateProximityInteraction() {
    if (!active || !btnInteract || !getInteractionZones) {
      if (btnInteract) btnInteract.classList.add('hidden');
      nearbyZone = null;
      return;
    }
    const zones = getInteractionZones(getCurrentWorld()) || [];
    let best = null;
    let bestDist = Infinity;
    for (const z of zones) {
      const dist = Math.hypot(state.pos.x - z.x, state.pos.z - z.z);
      if (dist <= (z.radius || 3.4) && dist < bestDist) {
        best = z;
        bestDist = dist;
      }
    }
    nearbyZone = best;
    if (best) {
      btnInteract.textContent = best.label;
      btnInteract.classList.remove('hidden');
    } else {
      btnInteract.classList.add('hidden');
    }
  }

  if (btnInteract) {
    btnInteract.addEventListener('click', (e) => {
      e.stopPropagation();
      if (!nearbyZone || state.interactTimer > 0) return;
      const zone = nearbyZone;
      // Face the interactive object/doorway
      state.yaw = Math.atan2(zone.x - state.pos.x, zone.z - state.pos.z);
      state.interactTimer = 1.0;

      // Describe species-appropriate physical action!
      const meta = AVATAR_CATALOG.find((a) => a.id === avatarId);
      const verb =
        meta?.interactStyle === 'ballBump'
          ? '滚着水晶球轻撞触发'
          : meta?.interactStyle === 'wingHop'
            ? '扑扇翅膀欢快跳起轻触'
            : meta?.interactStyle === 'noseNudge'
              ? '低头用鼻尖轻顶'
              : meta?.interactStyle === 'pawTap'
                ? '抬起小爪子轻拍'
                : '伸手拉动/轻触';

      if (zone.walkInto) {
        // Physically open door / walk or roll forward into doorway before entering!
        onExecuteInteraction?.(zone, 'prepare');
        showToast?.(`${meta?.icon || '✨'} ${meta?.name || '角色'}正在${verb}，步入其中～`, 2400);
        state.autoWalkTarget = new THREE.Vector3(zone.walkInto.x, state.pos.y, zone.walkInto.z);
        state.autoWalkDone = () => {
          onExecuteInteraction?.(zone, 'commit');
        };
      } else {
        showToast?.(`${meta?.icon || '✨'} ${meta?.name || '角色'}${verb}了「${zone.shortName || '互动点'}」！`, 2600);
        onExecuteInteraction?.(zone, 'commit');
      }
    });
  }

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
    camPitch = THREE.MathUtils.clamp(camPitch + dy * sens, 0.05, 0.95);
  });
  const endLook = (e) => {
    if (lookPointerId === e.pointerId) lookPointerId = null;
  };
  window.addEventListener('pointerup', endLook);
  window.addEventListener('pointercancel', endLook);

  // =========================================================================
  // CHARACTER SELECTOR MODAL (16 Avatars: Christmas vs Animal)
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
        <span class="tp-av-name">${item.name}${item.naturalFly ? ' 🪽' : ''}</span>
        <span class="tp-av-desc">${item.desc}</span>
      `;
      card.addEventListener('click', () => {
        spawnAvatarModel(item.id);
        renderAvatarGrid();
        state.velY = 2.8;
        state.onGround = false;
        showToast?.(`✨ 已变身为：${item.icon} ${item.name}！`, 2600);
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
  // TOP-RIGHT HUD CUSTOMIZER PANEL
  // =========================================================================
  function setEditHudMode(on) {
    editHudMode = Boolean(on);
    if (settingsPanel) settingsPanel.classList.toggle('hidden', !editHudMode);
    if (btnOpenSettings) btnOpenSettings.classList.toggle('active', editHudMode);
    applyUiCustomization();
    if (editHudMode) {
      resetJoystick();
      showToast?.('🎛️ 已开启按键自定义：拖动左下角摇杆与右侧按键调整位置，可切换飞行道具与装扮！', 3400);
    }
  }

  if (btnOpenSettings) btnOpenSettings.addEventListener('click', () => setEditHudMode(!editHudMode));
  if (settingsClose) settingsClose.addEventListener('click', () => setEditHudMode(false));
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
  if (propSelect) {
    propSelect.addEventListener('change', () => {
      uiConfig.flightProp = propSelect.value;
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
      showToast?.('✨ 已恢复所有第三人称按键默认位置、装扮与飞行道具！', 2400);
    });
  }

  // =========================================================================
  // ENTER / EXIT THIRD-PERSON MODE WITH GOLDEN LIGHT FLASH TRANSITION
  // =========================================================================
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

  function repositionForWorld(worldKey) {
    const sp = getWorldSpawn(worldKey);
    state.pos.copy(sp.pos);
    state.yaw = sp.yaw;
    state.velY = 0;
    state.onGround = true;
    state.isFlying = false;
    state.autoWalkTarget = null;
    state.autoWalkDone = null;
    camYaw = sp.camYaw;
    camPitch = 0.28;
    holder.position.copy(state.pos);
    holder.rotation.y = state.yaw;
    syncActionButtonVisuals();
    if (active) snapCameraBehindPlayer();
  }

  function setSelfiePreview(enabled, elapsed = 0) {
    selfiePreview = Boolean(enabled);
    if (!active) {
      holder.visible = selfiePreview;
      if (selfiePreview) {
        const sp = getWorldSpawn(getCurrentWorld());
        state.pos.copy(sp.pos);
        if (getCurrentWorld() === 'town') {
          state.pos.set(-1.35, 0, 9.2);
        }
        state.yaw = 0.16; // face toward selfie lens (+Z) with town behind
        state.velY = 0;
        state.speedNorm = 0;
        state.isCrouching = false;
        state.isFlying = false;
        holder.position.copy(state.pos);
        holder.rotation.y = state.yaw;
        animateAvatarPose(avatar, state, 0.016, elapsed);
      }
    }
  }

  function getAvatarPose() {
    return {
      active,
      selfiePreview,
      position: state.pos.clone(),
      yaw: state.yaw,
      isCrouching: state.isCrouching,
      avatarId
    };
  }

  function applyActiveState(nextActive) {
    active = nextActive;
    holder.visible = active || selfiePreview;
    if (hudRoot) hudRoot.classList.toggle('hidden', !active);
    if (btnOpenSettings) btnOpenSettings.classList.toggle('hidden', !active);
    if (btnOpenAvatar) btnOpenAvatar.classList.toggle('hidden', !active);
    if (btnHideProp) btnHideProp.classList.toggle('hidden', !active);
    if (btnInteract) btnInteract.classList.add('hidden');
    if (btnToggleMode) {
      btnToggleMode.classList.toggle('active', active);
      btnToggleMode.textContent = active ? '🔙 退出第三人称' : '🚶 第三人称';
    }
    if (!active) {
      setEditHudMode(false);
      if (avatarModal) avatarModal.classList.add('hidden');
      resetJoystick();
      lookPointerId = null;
      state.isFlying = false;
      state.autoWalkTarget = null;
    } else {
      repositionForWorld(getCurrentWorld());
      syncActionButtonVisuals();
      const meta = AVATAR_CATALOG.find((a) => a.id === avatarId);
      showToast?.(
        `✨ 已进入第三人称漫游（${meta ? meta.icon + meta.name : '圣诞老人'}）！靠近建筑/道具会出现专属交互按钮，可按「飞行」自由飞翔～`,
        4600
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

  if (btnToggleMode) btnToggleMode.addEventListener('click', () => setEnabled(!active));

  // =========================================================================
  // PER-FRAME LOCOMOTION, FLIGHT, SOLID COLLISION & FOLLOW CAMERA UPDATE
  // =========================================================================
  function update(dt, elapsed) {
    if (!active || !avatar) return;

    if (state.interactTimer > 0) {
      state.interactTimer = Math.max(0, state.interactTimer - dt * 1.45);
    }

    const prevX = state.pos.x;
    const prevZ = state.pos.z;

    if (state.autoWalkTarget) {
      // Auto walk/roll into doorway during contextual door-open interaction!
      const dx = state.autoWalkTarget.x - state.pos.x;
      const dz = state.autoWalkTarget.z - state.pos.z;
      const dist = Math.hypot(dx, dz);
      if (dist < 0.25) {
        const cb = state.autoWalkDone;
        state.autoWalkTarget = null;
        state.autoWalkDone = null;
        state.speedNorm = 0;
        if (cb) cb();
      } else {
        const step = Math.min(dist, 3.2 * dt);
        state.pos.x += (dx / dist) * step;
        state.pos.z += (dz / dist) * step;
        state.yaw = Math.atan2(dx, dz);
        state.speedNorm = 0.75;
      }
    } else {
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
        const forward = -ny;
        const right = nx;
        const worldMoveX = -Math.sin(camYaw) * forward + Math.cos(camYaw) * right;
        const worldMoveZ = -Math.cos(camYaw) * forward - Math.sin(camYaw) * right;

        const targetYaw = Math.atan2(worldMoveX, worldMoveZ);
        state.yaw += shortestAngleDiff(state.yaw, targetYaw) * Math.min(1, dt * 14);

        const moveSpeed = state.isFlying ? 7.2 : state.isCrouching ? 1.85 : state.isRunning ? 6.8 : 3.5;
        state.pos.x += worldMoveX * moveSpeed * dt;
        state.pos.z += worldMoveZ * moveSpeed * dt;
        state.speedNorm = mag;
      } else {
        state.speedNorm += (0 - state.speedNorm) * Math.min(1, dt * 12);
      }

      // Vertical Flight vs Gravity Physics
      if (state.isFlying) {
        const flyUp = state.flyUpHeld || keys.up;
        const flyDown = state.flyDownHeld || keys.down;
        if (flyUp) state.pos.y += 4.6 * dt;
        if (flyDown) state.pos.y -= 4.6 * dt;
        if (state.pos.y <= 0.02 && flyDown) {
          state.pos.y = 0;
          state.isFlying = false;
          state.onGround = true;
          syncActionButtonVisuals();
        }
      } else if (!state.onGround || state.velY !== 0) {
        state.velY -= 16.5 * dt;
        state.pos.y += state.velY * dt;
        if (state.pos.y <= 0) {
          state.pos.y = 0;
          state.velY = 0;
          state.onGround = true;
          state.landSquash = 1.0;
        }
      }

      const worldKey = getCurrentWorld();
      resolveSolidCollisions(worldKey, state.pos);
    }

    state.frameMoveDist = Math.hypot(state.pos.x - prevX, state.pos.z - prevZ);
    if (state.landSquash > 0) {
      state.landSquash = Math.max(0, state.landSquash - dt * 5.5);
    }

    holder.position.copy(state.pos);
    holder.rotation.y = state.yaw;

    animateAvatarPose(avatar, state, dt, elapsed);
    updateProximityInteraction();

    // Smooth third-person follow camera (clamped inside solid cabin walls/ceiling!)
    const worldKey = getCurrentWorld();
    const hDist = Math.cos(camPitch) * camDist;
    const vDist = Math.sin(camPitch) * camDist + 1.35;
    _desiredCamPos.set(
      state.pos.x + Math.sin(camYaw) * hDist,
      Math.max(0.75, state.pos.y + vDist),
      state.pos.z + Math.cos(camYaw) * hDist
    );
    if (worldKey === 'cabin') {
      _desiredCamPos.x = THREE.MathUtils.clamp(_desiredCamPos.x, -8.0, 8.0);
      _desiredCamPos.y = THREE.MathUtils.clamp(_desiredCamPos.y, 1.3, 8.6);
      _desiredCamPos.z = THREE.MathUtils.clamp(_desiredCamPos.z, -184.9, -172.3);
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
    setSelfiePreview,
    getAvatarPose,
    update
  };
}
