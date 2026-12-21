import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import {
  createDefaultStoryPhotos,
  createGlowSpriteTexture,
  createSnowflakeTexture
} from './textures.js';
import { createTownDecor } from './models/townDecor.js?v=202612210330';
import { createGingerbreadHouse } from './models/gingerbreadHouse.js?v=202612202100';
import { createChristmasTreeAndGifts } from './models/christmasTreeAndGifts.js?v=202612072340';
import { createChristmasCarolCorner } from './models/christmasCarolCorner.js?v=202612071538';
import { CAROL_CHARACTER_PROFILES } from './models/carolStagePlay.js?v=202612070030';
import { createCozyCabinAndPhotoWorld } from './models/cozyCabinAndPhotoWorld.js?v=202612212600';
import { createEuropeanStreetArc } from './models/europeanStreetArc.js?v=202612211900';
import { createSceneBuilder } from './sceneBuilder.js?v=202612140110';
import { createTerrainSculptor } from './terrainSculptor.js?v=202612140110';
import { createCoasterBuilder } from './coasterBuilder.js?v=202612210000';
import { createThirdPersonController } from './thirdPersonController.js?v=202612140110';
import { createUmbrellaSnowOverlay } from './umbrellaSnowOverlay.js?v=202612142250';
import { createSkiJumpGame } from './skiJumpGame.js?v=202612150110';
import { createUnderwaterWorld } from './underwaterWorld.js?v=202612150110';
import { createTypewriterTownOverlay } from './typewriterTownOverlay.js?v=202612150110';
import { createNiceCreamShop } from './niceCreamShop.js?v=202612150135';
import { createParisianBakery } from './parisianBakery.js?v=202612211900';
import { createArtisanPatisserieStudio } from './artisanPatisserieStudio.js?v=202612211900';
import { createAFrameCabinInterior } from './aFrameCabinInterior.js?v=202612211900';
import { createManorInterior } from './manorInterior.js?v=202612211900';
import { createCruiseShipWorld } from './cruiseShipWorld.js?v=202612212800';
import { createHouseDecoratorStudio } from './houseDecoratorStudio.js?v=202612170600';
import { createPhotoCameraMode } from './photoCameraMode.js?v=202612212600';
import { createGeoRipplePhotoStudio } from './geoRipplePhotoStudio.js?v=202612212600';
import { createPolaroidAlbumStudio } from './polaroidAlbumStudio.js?v=202612212700';
import { createSkyCustomStudio } from './skyCustomStudio.js?v=202612152345';
import { createPaddingtonBookshop } from './paddingtonBookshop.js?v=202612160020';
import { createElectricCinema } from './electricCinema.js?v=202612160125';
import { createChristmasPostcards } from './christmasPostcards.js?v=202612170100';
import { PHOTO_FRAME_SHAPES } from './models/particlePhotoTree.js?v=202612071825';
import {
  carolStoryAudio,
  marchingBandAudio,
  PARADE_DURATION_SEC,
  playClockTowerChime,
  playDoorOpenSound,
  playGiftUnwrapSound,
  playGingerbreadHello,
  playGoldenBurstSound,
  playMagicChime,
  playCameraShutterSound,
  playPageFlipSound,
  playPhotoFlyInSound,
  playPhotoReturnSound,
  playSantaReindeerHoHoHo,
  playScrollCloseSound,
  playScrollUnfurlSound,
  playSoftWindBellChime,
  playTypewriterKeyClick,
  townAmbienceAudio
} from './audio.js?v=202612080220';
import { createHandGestureController } from './handControl.js?v=202612071645';

const STORAGE_KEY = 'fairy_christmas_town_photos_v1';
const LOCK_NAME_KEY = 'fairy_christmas_town_lock_name_v1';
const DEFAULT_LOCK_NAME = '圣诞星';

// =========================================================================
// SCENE, CAMERA, RENDERER & POST-PROCESSING
// =========================================================================
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0b1a44, 0.0014);

const camera = new THREE.PerspectiveCamera(
  48,
  window.innerWidth / window.innerHeight,
  0.1,
  1200
);
camera.position.set(0.4, 13.4, 26.8);

const isMobile = /Android|iPhone|iPad|iPod|Mobile|MicroMessenger/i.test(navigator.userAgent);

// Crisp High-Clarity Desktop Pixel Budget (~3.1M pixels + hardware MSAA + 8x anisotropy):
// Razor-sharp Retina detail while staying comfortably below laptop PL1 thermal throttling!
function getOptimalPixelRatio() {
  const dpr = window.devicePixelRatio || 1;
  if (isMobile) return Math.min(dpr, 2);
  const cssPixels = Math.max(1, window.innerWidth * window.innerHeight);
  const budgetPr = Math.sqrt(3100000 / cssPixels);
  return THREE.MathUtils.clamp(Math.min(dpr, budgetPr, 1.6), 1.0, 1.6);
}

const INITIAL_PR = getOptimalPixelRatio();
const renderer = new THREE.WebGLRenderer({
  antialias: true,
  powerPreference: 'high-performance'
});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(INITIAL_PR);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = !isMobile;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
// Static-baked shadow map: avoid re-rendering 300+ shadow casters every single frame!
renderer.shadowMap.autoUpdate = false;
renderer.shadowMap.needsUpdate = true;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.18;
container.appendChild(renderer.domElement);

let forcedLandscapeActive = false;

function getLogicalViewportSize() {
  if (forcedLandscapeActive) {
    return {
      width: Math.max(1, window.innerHeight),
      height: Math.max(1, window.innerWidth)
    };
  }
  return {
    width: Math.max(1, window.innerWidth),
    height: Math.max(1, window.innerHeight)
  };
}

function clientToNdc(clientX, clientY) {
  if (forcedLandscapeActive) {
    const sw = Math.max(1, window.innerWidth);
    const sh = Math.max(1, window.innerHeight);
    const lx = clientY;
    const ly = sw - clientX;
    return {
      x: (lx / sh) * 2 - 1,
      y: -(ly / sw) * 2 + 1
    };
  }
  const rect = renderer.domElement.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * 2 - 1,
    y: -((clientY - rect.top) / rect.height) * 2 + 1
  };
}

// Procedural PMREM environment map for rich metallic highlights on bells, baubles & snow globe glass
const pmremGenerator = new THREE.PMREMGenerator(renderer);
const envScene = new THREE.Scene();
envScene.background = new THREE.Color(0x11285c);
const envWarmPanel = new THREE.Mesh(
  new THREE.SphereGeometry(8, 12, 8),
  new THREE.MeshBasicMaterial({ color: 0xffd088, side: THREE.BackSide })
);
envWarmPanel.position.set(12, 8, 10);
const envCoolPanel = new THREE.Mesh(
  new THREE.SphereGeometry(12, 12, 8),
  new THREE.MeshBasicMaterial({ color: 0x4f95ff, side: THREE.BackSide })
);
envCoolPanel.position.set(-14, 12, -10);
envScene.add(envWarmPanel, envCoolPanel);
scene.environment = pmremGenerator.fromScene(envScene, 0.04).texture;
pmremGenerator.dispose();

// Direct Hardware-MSAA Single-Pass Rendering on BOTH Desktop & Mobile:
// Eliminates Windows ANGLE/D3D11 11-pass offscreen FBO ping-pong stalls while giving SHARPER
// hardware MSAA anti-aliased edges and preserving 100% of PMREM reflections, soft shadows & halo glow!
const useBloom = false;
const composer = null;
const bloomPass = null;

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.enablePan = true;
controls.zoomSpeed = 1.45;
controls.maxPolarAngle = Math.PI * 0.485;
controls.minDistance = 2.5;
controls.maxDistance = 380;
controls.target.set(0, 2.1, -2.5);

// =========================================================================
// BLUE-HOUR FAIRY-TALE LIGHTING (蓝调冬夜冷蓝天光 + 暖金橱窗对比)
// =========================================================================
const hemiLight = new THREE.HemisphereLight(0x88baff, 0x243b68, 1.25);
scene.add(hemiLight);

const moonDirLight = new THREE.DirectionalLight(0xb8d8ff, 1.32);
moonDirLight.position.set(-16, 26, 18);
moonDirLight.castShadow = !isMobile;
moonDirLight.shadow.mapSize.set(1024, 1024);
moonDirLight.shadow.camera.near = 2;
moonDirLight.shadow.camera.far = 75;
const d = 28;
moonDirLight.shadow.camera.left = -d;
moonDirLight.shadow.camera.right = d;
moonDirLight.shadow.camera.top = d;
moonDirLight.shadow.camera.bottom = -d;
moonDirLight.shadow.bias = -0.0005;
scene.add(moonDirLight);

const warmFill = new THREE.DirectionalLight(0xffcb8a, isMobile ? 0.98 : 0.72);
warmFill.position.set(14, 10, 14);
scene.add(warmFill);

// =========================================================================
// BUILD ALL 3D MODELS & WORLDS
// =========================================================================
const haloTex = createGlowSpriteTexture('#ffe18c');
const snowTex = createSnowflakeTexture();

const townDecor = createTownDecor(haloTex, snowTex);
scene.add(townDecor.group);

const gingerbreadHouse = createGingerbreadHouse(haloTex);
scene.add(gingerbreadHouse.group);

const treeAndGifts = createChristmasTreeAndGifts(haloTex, snowTex, {
  onWindBellChime: () => {
    if (
      worldUnlocked &&
      currentWorld === 'town' &&
      !umbrellaSnow.isOpen() &&
      !skiJumpGame.isOpen() &&
      !underwaterWorld.isOpen() &&
      !typewriterTown.isOpen() &&
      !niceCreamShop.isOpen() &&
      !parisianBakery.isOpen() &&
      !artisanStudio.isOpen() &&
      !aFrameCabin.isOpen() &&
      !manorInterior.isOpen() &&
      !houseDecorator.isOpen() &&
      !cruiseShipWorld.isOpen()
    ) {
      playSoftWindBellChime();
    }
  }
});
scene.add(treeAndGifts.group);
scene.add(treeAndGifts.snowGlobeWorld);

const carolCorner = createChristmasCarolCorner(haloTex);
scene.add(carolCorner.group);

const cabinAndPhotos = createCozyCabinAndPhotoWorld(haloTex, snowTex);
scene.add(cabinAndPhotos.cabinGroup);
scene.add(cabinAndPhotos.cabinWorld);
scene.add(cabinAndPhotos.photoWorld);

const europeanStreet = createEuropeanStreetArc(haloTex);
scene.add(europeanStreet.group);

const mainTownGroups = [
  townDecor.group,
  gingerbreadHouse.group,
  treeAndGifts.group,
  carolCorner.group,
  cabinAndPhotos.cabinGroup,
  europeanStreet.group
];

// Boost texture sharpness across ALL worlds with 8x Anisotropic Filtering (<0.1ms GPU cost!)
// Dramatically sharpens oblique surfaces: streets, W-chevron wood floor, brickwork, rugs & scrolls!
{
  const targetAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const texKeys = ['map', 'bumpMap', 'roughnessMap', 'emissiveMap'];
  scene.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    for (const m of mats) {
      for (const k of texKeys) {
        const tex = m[k];
        if (tex && tex.isTexture) {
          tex.anisotropy = Math.max(tex.anisotropy || 1, targetAniso);
          tex.needsUpdate = true;
        }
      }
    }
  });
}

// Cap active PointLights in the main town (mobile: 3, desktop: 6) while keeping 100% of
// warm emissive windows & golden halo sprites! Cuts per-pixel PBR fragment shader cost by ~45%.
{
  const maxTownLights = isMobile ? 3 : 6;
  let keptLights = 0;
  for (const g of mainTownGroups) {
    g.traverse((obj) => {
      if (obj.isPointLight) {
        if (keptLights < maxTownLights) {
          keptLights++;
        } else {
          obj.visible = false;
        }
      }
    });
  }
}

let carouselFpvActive = null; // null | 'town' | 'cabin'
const _carouselSavedCamPos = new THREE.Vector3();
const _carouselSavedTarget = new THREE.Vector3();
const _carouselFpPos = new THREE.Vector3();
const _carouselFpLook = new THREE.Vector3();

function syncWorldVisibility(worldKey) {
  const isMainTown =
    worldKey === 'town' || worldKey === 'seaside' || worldKey === 'gingerbread' || worldKey === 'carolStage';
  for (const g of mainTownGroups) g.visible = isMainTown;
  treeAndGifts.snowGlobeWorld.visible = worldKey === 'snowGlobe';
  cabinAndPhotos.cabinWorld.visible = worldKey === 'cabin';
  cabinAndPhotos.photoWorld.visible = worldKey === 'photoWorld';
  if (carouselFpvActive) {
    townDecor.townCarousel.exitFirstPerson();
    cabinAndPhotos.cabinCarousel.exitFirstPerson();
    carouselFpvActive = null;
  }
  if (renderer.shadowMap.enabled) {
    renderer.shadowMap.needsUpdate = true;
  }
}
syncWorldVisibility('town');

// =========================================================================
// NAME LOCK GATE & CUSTOM NAME WINDOW
// =========================================================================
let worldUnlocked = false;
let lockName = loadLockName();

function loadLockName() {
  try {
    const saved = localStorage.getItem(LOCK_NAME_KEY);
    if (saved && saved.trim()) return saved.trim();
  } catch {
    // ignore storage errors
  }
  return DEFAULT_LOCK_NAME;
}

const lockScreen = document.getElementById('lock-screen');
const lockForm = document.getElementById('lock-form');
const lockNameInput = document.getElementById('lock-name-input');
const lockError = document.getElementById('lock-error');
const lockHint = document.getElementById('lock-hint');
const lockSettingsModal = document.getElementById('lock-settings-modal');
const currentLockNameDisplay = document.getElementById('current-lock-name-display');
const newLockNameInput = document.getElementById('new-lock-name-input');

function syncLockUI() {
  currentLockNameDisplay.textContent = lockName;
  if (lockName === DEFAULT_LOCK_NAME) {
    lockHint.innerHTML = `初次开启默认钥匙：<b>${DEFAULT_LOCK_NAME}</b>（进入后可在右上角窗口随时更改）`;
    lockHint.classList.remove('hidden');
  } else {
    lockHint.textContent = '已设置专属自定义人名锁，请输入设置好的人名进入';
    lockHint.classList.remove('hidden');
  }
}
syncLockUI();

function completeUnlockWelcome() {
  worldUnlocked = true;
  lockError.classList.add('hidden');
  lockScreen.classList.add('hidden');
  lockNameInput.value = '';
  const bootHint = document.getElementById('early-boot-hint');
  if (bootHint) bootHint.classList.add('hidden');
  if (townAmbienceAudio.start()) {
    const btnAmb = document.getElementById('btn-town-ambience');
    if (btnAmb) btnAmb.textContent = '🎵 音乐风雪：开';
  }
  showToast(`✨ 欢迎来到 ${lockName} 的童话圣诞小镇！`);
}

window.__TOWN_3D_READY = true;
if (window.__EARLY_UNLOCKED) {
  setTimeout(() => completeUnlockWelcome(), 0);
}

lockForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const entered = lockNameInput.value.trim();
  if (entered.toLowerCase() === lockName.toLowerCase()) {
    completeUnlockWelcome();
  } else {
    lockError.classList.remove('hidden');
    lockNameInput.select();
  }
});

document.getElementById('btn-open-lock-settings').addEventListener('click', () => {
  newLockNameInput.value = lockName;
  lockSettingsModal.classList.toggle('hidden');
});

document.getElementById('lock-settings-close').addEventListener('click', () => {
  lockSettingsModal.classList.add('hidden');
});

document.getElementById('lock-settings-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const nextName = newLockNameInput.value.trim();
  if (!nextName) return;
  lockName = nextName;
  try {
    localStorage.setItem(LOCK_NAME_KEY, lockName);
  } catch {
    // ignore storage errors
  }
  syncLockUI();
  lockSettingsModal.classList.add('hidden');
  showToast(`🔐 已把开启小镇的人名钥匙修改为：「${lockName}」`);
});

document.getElementById('btn-relock-now').addEventListener('click', () => {
  worldUnlocked = false;
  lockSettingsModal.classList.add('hidden');
  lockError.classList.add('hidden');
  lockNameInput.value = '';
  lockScreen.classList.remove('hidden');
  lockNameInput.focus();
});

// =========================================================================
// WORLD CAMERA TRANSITIONS & STATE
// =========================================================================
const WORLD_PRESETS = {
  town: {
    pos: new THREE.Vector3(0.4, 13.4, 26.8),
    target: new THREE.Vector3(0, 2.3, -3.5),
    subtitle: '蓝调雪山童话圣诞小镇 · 中心圣诞树 · 滚轮大幅缩远可览全镇教堂与山海全景 · 点击/双击互动',
    maxDist: 380,
    minDist: 3.0
  },
  seaside: {
    pos: new THREE.Vector3(-10, 10.5, -81.5),
    target: new THREE.Vector3(6, 2.4, -126),
    subtitle: '🌊 海滨度假小镇 · 栈道市集/灯塔/鲸鱼海豚跃海 · 双击海面上的「星海梦幻号豪华游轮」登船玩水滑梯与看海底日出！',
    maxDist: 380,
    minDist: 4.0
  },
  gingerbread: {
    pos: new THREE.Vector3(2.8, 2.65, 7.6),
    target: new THREE.Vector3(6.1, 1.15, 0.95),
    subtitle: '🍪 姜饼屋前 · 双击大门让三个小姜饼人排成一排出来打招呼（再双击回屋）',
    maxDist: 16,
    minDist: 2.2
  },
  cabin: {
    // Grand expansive Warm Cozy Cabin World at z = -180 (7.4x6.2x3.65 palatial salon!)
    pos: new THREE.Vector3(0.0, 6.2, -160.2),
    target: new THREE.Vector3(0.0, 4.4, -180.6),
    subtitle: '🔥 温暖小屋全景大空间 · 可点击底部按钮在「编辑视角」与「室内沉浸视角」间自由切换！',
    maxDist: 38,
    minDist: 2.5
  },
  carolStage: {
    pos: new THREE.Vector3(-3.3, 2.55, 9.6),
    target: new THREE.Vector3(-5.2, 0.95, 4.5),
    subtitle: '📖 《圣诞颂歌》小舞台 · 点击故事书看人物现场演绎故事场景',
    maxDist: 15,
    minDist: 2.2
  },
  snowGlobe: {
    pos: new THREE.Vector3(160, 4.8, 13.6),
    target: new THREE.Vector3(160, 3.6, 0),
    subtitle: '🔮 水晶球世界 · 双击树体开隐藏门发小火车 · 点雪橇掉礼盒 · 双击树顶星看三灵演戏 · 双击别处退出',
    maxDist: 17.2,
    minDist: 3.5
  },
  photoWorld: {
    pos: new THREE.Vector3(-160, 5.2, 13.8),
    target: new THREE.Vector3(-160, 4.9, 0),
    subtitle: '🎄 圣诞树 2.0 照片世界 · 18,000 粒子星河 · 支持星河绽放 / 新春主题 / 回忆铺满 / 魔法画布 / 音乐律动',
    maxDist: 22,
    minDist: 4.5
  }
};

let currentWorld = 'town';
let camTransition = null;
let cabinCameraMode = 'edit'; // 'edit' (open front, can see void) | 'immersive' (enclosed 4-wall interior clamp)

function flyCameraTo(endPos, endTarget, speed = 1.35) {
  camTransition = {
    startPos: camera.position.clone(),
    viaPos: null,
    endPos: endPos.clone(),
    startTarget: controls.target.clone(),
    endTarget: endTarget.clone(),
    progress: 0,
    speed
  };
}

const subtitleEl = document.getElementById('world-subtitle');
const btnExitWorld = document.getElementById('btn-exit-world');
const btnCabinCamMode = document.getElementById('btn-cabin-cam-mode');
const btnOpenPhotos = document.getElementById('btn-open-photos');
const navPills = Array.from(document.querySelectorAll('.nav-pill[data-world]'));
const tooltipEl = document.getElementById('hover-tooltip');

function applyCabinCameraMode(mode, animateTransition = true) {
  cabinCameraMode = mode === 'immersive' ? 'immersive' : 'edit';
  const isImm = cabinCameraMode === 'immersive';
  cabinAndPhotos.setImmersiveWallVisible(isImm);

  if (btnCabinCamMode) {
    btnCabinCamMode.textContent = isImm ? '📐 切换编辑视角' : '👁️ 切换沉浸视角';
  }

  if (currentWorld !== 'cabin') return;

  controls.minPolarAngle = isImm ? Math.PI * 0.12 : 0;
  controls.maxPolarAngle = isImm ? Math.PI * 0.88 : Math.PI * 0.485;
  controls.minDistance = isImm ? 0.5 : 2.5;
  controls.maxDistance = isImm ? 8.5 : 38;

  const endPos = isImm ? new THREE.Vector3(0.0, 4.4, -173.4) : WORLD_PRESETS.cabin.pos.clone();
  const endTarget = isImm ? new THREE.Vector3(0.0, 4.0, -180.6) : WORLD_PRESETS.cabin.target.clone();

  if (!animateTransition) {
    camera.position.copy(endPos);
    controls.target.copy(endTarget);
    camTransition = null;
  } else {
    camTransition = {
      startPos: camera.position.clone(),
      viaPos: null,
      endPos,
      startTarget: controls.target.clone(),
      endTarget,
      progress: 0,
      speed: 1.8
    };
  }
}

if (btnCabinCamMode) {
  btnCabinCamMode.addEventListener('click', () => {
    if (currentWorld !== 'cabin') return;
    const nextMode = cabinCameraMode === 'edit' ? 'immersive' : 'edit';
    applyCabinCameraMode(nextMode, true);
    showToast(
      nextMode === 'immersive'
        ? '👁️ 已进入「室内沉浸视角」：四面墙全闭合，只能在温暖小屋内部 360° 自由漫游！'
        : '📐 已切回「编辑视角」：前墙敞开，可拉远俯瞰全屋并自由布置家具！',
      3400
    );
  });
}

const worldLightOverlay = document.getElementById('world-light-transition');
let worldLightSwapTimer = null;

function applyWorldImmediate(worldKey) {
  const preset = WORLD_PRESETS[worldKey];
  if (!preset) return;
  currentWorld = worldKey;
  syncWorldVisibility(worldKey);

  tooltipEl.classList.add('hidden');
  subtitleEl.textContent = preset.subtitle;
  navPills.forEach((p) => p.classList.toggle('active', p.dataset.world === worldKey));

  cabinAndPhotos.setInsideCabin(worldKey === 'cabin');
  document.body.classList.toggle('in-cabin-world', worldKey === 'cabin');
  if (worldKey !== 'cabin' && typeof exitCabinRestPose === 'function') exitCabinRestPose(true);
  btnExitWorld.classList.toggle('hidden', worldKey === 'town');
  if (btnCabinCamMode) btnCabinCamMode.classList.toggle('hidden', worldKey !== 'cabin');
  document.getElementById('cabin-studio-bar')?.classList.toggle('hidden', worldKey !== 'cabin');
  if (btnTrainFpv) btnTrainFpv.classList.toggle('hidden', worldKey !== 'snowGlobe');
  if (worldKey !== 'snowGlobe' && trainFpvActive) setTrainFpvMode(false);
  btnOpenPhotos.classList.toggle('hidden', worldKey !== 'photoWorld');
  document.getElementById('pw-studio-bar').classList.toggle('hidden', worldKey !== 'photoWorld');
  document.getElementById('btn-pw-reopen')?.classList.add('hidden');
  document.getElementById('pw-art-title').classList.toggle('hidden', worldKey !== 'photoWorld');

  if (worldKey !== 'photoWorld') {
    document.getElementById('photo-modal').classList.add('hidden');
    document.getElementById('photo-wall-overlay').classList.add('hidden');
    document.getElementById('photo-scroll-overlay')?.classList.add('hidden');
    if (typeof pwWorld !== 'undefined') pwWorld.returnPhotoToTree();
    if (typeof exitMagicCanvas === 'function') exitMagicCanvas(false);
    if (typeof handController !== 'undefined' && handController.isActive()) {
      handController.stop();
      document.getElementById('btn-pw-hand')?.classList.remove('active');
    }
  }
  if (worldKey !== 'snowGlobe' && activePlaySource === 'star') {
    stopActiveStagePlay();
  }
  if (worldKey !== 'carolStage' && activePlaySource === 'book') {
    stopActiveStagePlay();
  }
  document.getElementById('carol-bio-modal')?.classList.add('hidden');

  controls.minPolarAngle = 0;
  controls.maxPolarAngle = Math.PI * 0.485;
  controls.minDistance = preset.minDist;
  controls.maxDistance = preset.maxDist;

  if (worldKey === 'cabin') {
    applyCabinCameraMode(cabinCameraMode, false);
    return;
  }

  camera.position.copy(preset.pos);
  controls.target.copy(preset.target);
  camTransition = null;
}

function runGoldenFlashTransition(onPeak) {
  clearTimeout(worldLightSwapTimer);
  if (!worldLightOverlay) {
    onPeak?.();
    return;
  }
  playGoldenBurstSound();
  worldLightOverlay.classList.add('lighting-up');
  worldLightSwapTimer = setTimeout(() => {
    onPeak?.();
    requestAnimationFrame(() => {
      worldLightOverlay.classList.remove('lighting-up');
    });
  }, 350);
}

// Seamless Golden Starlight Transition: 光亮 -> 瞬间到达指定世界 -> 光灭!
function enterWorld(worldKey, immediate = false) {
  const preset = WORLD_PRESETS[worldKey];
  if (!preset) return;
  clearTimeout(worldLightSwapTimer);

  // If resetting view within the same world or explicit immediate jump, apply cleanly without flash
  if (immediate || !worldLightOverlay || worldKey === currentWorld) {
    applyWorldImmediate(worldKey);
    if (typeof thirdPerson !== 'undefined' && thirdPerson.isActive()) {
      thirdPerson.repositionForWorld(worldKey);
    }
    return;
  }

  runGoldenFlashTransition(() => {
    applyWorldImmediate(worldKey);
    if (typeof thirdPerson !== 'undefined' && thirdPerson.isActive()) {
      thirdPerson.repositionForWorld(worldKey);
    }
  });
}

let cabinEnterDelayTimer = null;
// Entry Way 1: Double-click Big Chimney -> brief Santa dive -> golden starlight flash into Cabin World!
function enterCabinViaChimneyWithSanta() {
  clearTimeout(cabinEnterDelayTimer);
  cabinAndPhotos.triggerSantaChimneyEntry();
  showToast('🎅 哇！正跟随圣诞老人钻进烟囱——星光闪烁后进入温暖小屋大空间！', 4200);
  cabinEnterDelayTimer = setTimeout(() => {
    enterWorld('cabin');
  }, 420);
}

// Entry Way 2: Double-click Front Door -> swing door open -> golden starlight flash into Cabin World!
function enterCabinViaDoor() {
  clearTimeout(cabinEnterDelayTimer);
  playDoorOpenSound();
  cabinAndPhotos.openExteriorDoor();
  showToast('🚪 推开温暖小屋大门，金色星光流转间步入温暖客厅～', 3800);
  cabinEnterDelayTimer = setTimeout(() => {
    enterWorld('cabin');
  }, 260);
}

navPills.forEach((pill) => {
  pill.addEventListener('click', () => {
    if (pill.dataset.world === 'cabin') {
      enterCabinViaDoor();
      return;
    }
    enterWorld(pill.dataset.world);
    if (pill.dataset.world === 'carolStage') {
      showToast('📖 点击后方《圣诞颂歌》故事书听旁白看演绎，点击任意人物可查看他的专属资料！', 4600);
    }
  });
});
btnExitWorld.addEventListener('click', () => enterWorld('town'));
document.getElementById('btn-reset-view').addEventListener('click', () => enterWorld(currentWorld));
document.getElementById('btn-toggle-snow').addEventListener('click', (e) => {
  const heavy = townDecor.toggleSnow();
  e.currentTarget.textContent = heavy ? '🌨️ 暴雪' : '❄️ 飘雪';
});

// Switchable Sky & Lighting Moods (蓝调雪夜 / 粉红晚霞 / 蓝橙撞色落日 / 极光星夜 / 暖金晨雪)
const SKY_MOODS = [
  {
    key: 'blueMilkyWay',
    label: '✨ 蓝紫银河',
    fog: 0x0b1a44,
    hemiSky: 0x90b4ff,
    hemiGnd: 0x262958,
    hemiInt: 1.28,
    sunCol: 0xc2d8ff,
    sunInt: 1.38,
    sunPos: [16, 28, -22],
    fillCol: 0xffcb8a,
    fillInt: 0.85
  },
  {
    key: 'auroraSnow',
    label: '🌌 极光粉雪',
    fog: 0x453b6e,
    hemiSky: 0x8ef5d4,
    hemiGnd: 0x5c3e68,
    hemiInt: 1.38,
    sunCol: 0xffb8d0,
    sunInt: 1.48,
    sunPos: [14, 24, -26],
    fillCol: 0x88ffe0,
    fillInt: 0.88
  },
  {
    key: 'purpleGalaxy',
    label: '🌠 紫韵星河',
    fog: 0x260d3d,
    hemiSky: 0xc47cff,
    hemiGnd: 0x3b1a46,
    hemiInt: 1.24,
    sunCol: 0xe2a8ff,
    sunInt: 1.35,
    sunPos: [22, 26, -24],
    fillCol: 0xff9a76,
    fillInt: 0.82
  },
  {
    key: 'cologneDusk',
    label: '🌇 蓝粉暮霞',
    fog: 0x2f4b7e,
    hemiSky: 0x6ea2e8,
    hemiGnd: 0x683c56,
    hemiInt: 1.36,
    sunCol: 0xff98a4,
    sunInt: 1.58,
    sunPos: [-18, 18, -26],
    fillCol: 0xffc49c,
    fillInt: 0.92
  },
  {
    key: 'violetDawn',
    label: '☁️ 紫霞云海',
    fog: 0x4d2f6e,
    hemiSky: 0xb876d8,
    hemiGnd: 0x6e3a48,
    hemiInt: 1.42,
    sunCol: 0xffa668,
    sunInt: 1.68,
    sunPos: [16, 16, -26],
    fillCol: 0x8ac4ff,
    fillInt: 0.9
  },
  {
    key: 'fierySunset',
    label: '🔥 火烧晚霞',
    fog: 0x38385c,
    hemiSky: 0x3b7ad6,
    hemiGnd: 0x8c3a18,
    hemiInt: 1.38,
    sunCol: 0xff7824,
    sunInt: 1.88,
    sunPos: [0, 12, -28],
    fillCol: 0x5c9eff,
    fillInt: 0.92
  }
];
let skyMoodIdx = 0;

function applySkyMood(idx, { persist = true } = {}) {
  skyMoodIdx = ((idx % SKY_MOODS.length) + SKY_MOODS.length) % SKY_MOODS.length;
  const p = SKY_MOODS[skyMoodIdx];
  townDecor.setSkyMood(p.key);
  scene.fog.color.setHex(p.fog);
  hemiLight.color.setHex(p.hemiSky);
  hemiLight.groundColor.setHex(p.hemiGnd);
  hemiLight.intensity = p.hemiInt;
  moonDirLight.color.setHex(p.sunCol);
  moonDirLight.intensity = p.sunInt;
  moonDirLight.position.set(p.sunPos[0], p.sunPos[1], p.sunPos[2]);
  warmFill.color.setHex(p.fillCol);
  warmFill.intensity = p.fillInt;
  if (renderer.shadowMap.enabled) renderer.shadowMap.needsUpdate = true;
  const btn = document.getElementById('btn-sky-mood');
  if (btn) btn.textContent = p.label;
  if (persist) {
    try {
      localStorage.setItem('christmas_town_sky_mood_v1', String(skyMoodIdx));
    } catch {
      // ignore
    }
  }
}
try {
  const savedMood = parseInt(localStorage.getItem('christmas_town_sky_mood_v1') || '', 10);
  if (!Number.isNaN(savedMood)) applySkyMood(savedMood, { persist: false });
} catch {
  // ignore
}

const btnSkyMood = document.getElementById('btn-sky-mood');
const btnDayCycle = document.getElementById('btn-day-cycle');
let dayCycleActive = false;
let dayCycleHour = 5.6;
let lastDayCycleUiTs = 0;

function stopDayCycleMode() {
  if (!dayCycleActive) return;
  dayCycleActive = false;
  if (btnDayCycle) btnDayCycle.textContent = '🌅 模拟一天：关';
}

if (btnSkyMood) {
  btnSkyMood.addEventListener('click', () => {
    stopDayCycleMode();
    applySkyMood(skyMoodIdx + 1);
    showToast(`🌅 已切换小镇光影氛围：${SKY_MOODS[skyMoodIdx].label}`, 2400);
  });
}

if (btnDayCycle) {
  btnDayCycle.addEventListener('click', () => {
    dayCycleActive = !dayCycleActive;
    playMagicChime();
    if (dayCycleActive) {
      dayCycleHour = 5.6;
      const st = townDecor.applyDayCycleTime(dayCycleHour);
      btnDayCycle.textContent = `${st.phaseLabel} ${st.timeStr}`;
      showToast('🌅 已开启「模拟一天」模式！正在从粉金日出 → 暖阳晴雪 → 蓝粉落日 → 紫霞星夜连续流转～', 4600);
    } else {
      btnDayCycle.textContent = '🌅 模拟一天：关';
      applySkyMood(skyMoodIdx, { persist: false });
      showToast('✨ 已暂停「模拟一天」，恢复固定天色氛围～', 2400);
    }
  });
}

const btnTownAmbience = document.getElementById('btn-town-ambience');
if (btnTownAmbience) {
  btnTownAmbience.addEventListener('click', () => {
    const on = townAmbienceAudio.toggle();
    btnTownAmbience.textContent = on ? '🎵 音乐风雪：开' : '🎵 音乐风雪：关';
    showToast(on ? '🎵 已开启小镇八音盒音乐、落雪声与微微冬风～' : '🔇 已关闭小镇背景音乐与风雪声', 2400);
  });
}

// Keep all genuine warm building windows & street lanterns warmly glowing continuously
function ensureAllBuildingWindowsLit() {
  const roots = [
    europeanStreet.group,
    cabinAndPhotos.cabinGroup,
    gingerbreadHouse.group,
    townDecor.alpineBackdrop.group
  ];
  for (const r of roots) {
    if (!r) continue;
    r.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return;
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        if (!m || !m.emissive || typeof m.emissiveIntensity !== 'number') continue;
        // Boost ONLY genuine warm-lit window panes/lanterns (never dark walls, snow, or foliage!)
        if (m.emissiveIntensity >= 0.32 && m.emissive.r > 0.55 && m.emissive.g > 0.35) {
          m.emissiveIntensity = Math.max(1.2, m.emissiveIntensity);
        }
      }
    });
  }
}
ensureAllBuildingWindowsLit();

// =========================================================================
// LIVE 3D ACTED STORY PLAY CONTROLS (Town Book Stage & Snow Globe Star)
// =========================================================================
const stageBanner = document.getElementById('stage-banner');
const stageBannerText = document.getElementById('stage-banner-text');
const starStoryPanel = document.getElementById('carol-star-story');
const starStoryTitle = document.getElementById('star-story-title');
const starStoryText = document.getElementById('star-story-text');
const starStoryDots = document.getElementById('star-story-dots');
const btnStageMute = document.getElementById('btn-stage-mute');

const carolBioModal = document.getElementById('carol-bio-modal');
const carolBioIcon = document.getElementById('carol-bio-icon');
const carolBioName = document.getElementById('carol-bio-name');
const carolBioSubtitle = document.getElementById('carol-bio-subtitle');
const carolBioDesc = document.getElementById('carol-bio-desc');
const carolBioDeeds = document.getElementById('carol-bio-deeds');

let activePlaySource = null; // 'book' | 'star' | null

function renderStarStoryAct(actIndex, totalActs, actInfo) {
  if (!actInfo) return;
  starStoryTitle.textContent = actInfo.title;
  starStoryText.innerHTML = '';
  const chars = Array.from(actInfo.narration);
  chars.forEach((ch, idx) => {
    const sp = document.createElement('span');
    sp.className = 'star-char';
    sp.style.animationDelay = `${Math.min(idx * 26, 2200)}ms`;
    sp.textContent = ch;
    starStoryText.appendChild(sp);
  });
  let dots = '';
  for (let i = 0; i < totalActs; i++) {
    dots += i === actIndex ? '★ ' : i < actIndex ? '✦ ' : '✧ ';
  }
  starStoryDots.textContent = dots.trim();
  starStoryPanel.classList.remove('hidden');
  carolStoryAudio.speakNarration(actInfo.narration);
}

function openCarolBioModal(characterId) {
  const profile = CAROL_CHARACTER_PROFILES[characterId];
  if (!profile) return;
  carolBioIcon.textContent = profile.icon;
  carolBioName.textContent = profile.name;
  carolBioSubtitle.textContent = profile.subtitle;
  carolBioDesc.textContent = profile.bio;
  carolBioDeeds.innerHTML = '';
  profile.deeds.forEach((line) => {
    const li = document.createElement('li');
    li.textContent = line;
    carolBioDeeds.appendChild(li);
  });
  carolBioModal.classList.remove('hidden');
}

document.getElementById('carol-bio-close').addEventListener('click', () => {
  carolBioModal.classList.add('hidden');
});
document.getElementById('btn-bio-watch-story').addEventListener('click', () => {
  carolBioModal.classList.add('hidden');
  enterWorld('carolStage');
  launchBookStagePlay();
});

btnStageMute.addEventListener('click', () => {
  const nextMuted = carolStoryAudio.setMuted(!carolStoryAudio.muted);
  btnStageMute.textContent = nextMuted ? '🔇 已静音' : '🔊 声音开';
});

function launchBookStagePlay() {
  carolBioModal.classList.add('hidden');
  activePlaySource = 'book';
  stageBanner.classList.remove('hidden');
  carolStoryAudio.startAmbience();
  carolCorner.startStoryPlay(
    (act, label, totalActs, actInfo) => {
      stageBannerText.textContent = label;
      renderStarStoryAct(act, totalActs, actInfo);
    },
    () => {
      stageBanner.classList.add('hidden');
      starStoryPanel.classList.add('hidden');
      carolStoryAudio.stopAll();
      activePlaySource = null;
      showToast('🎭 《圣诞颂歌》五幕演出完毕！点击故事书可再次聆听与观看～');
    }
  );
}

function launchSnowGlobeStarPlay() {
  carolBioModal.classList.add('hidden');
  activePlaySource = 'star';
  stageBanner.classList.remove('hidden');
  carolStoryAudio.startAmbience();
  // Frame the snow globe clearing nicely so the Spirits & Tree are both in view
  camTransition = {
    startPos: camera.position.clone(),
    endPos: new THREE.Vector3(160, 4.4, 14.5),
    startTarget: controls.target.clone(),
    endTarget: new THREE.Vector3(160, 2.2, 3.2),
    progress: 0
  };
  treeAndGifts.startStarPlay(
    (act, label, totalActs, actInfo) => {
      stageBannerText.textContent = `⭐ 树顶星魔法演出 · ${label}`;
      renderStarStoryAct(act, totalActs, actInfo);
    },
    () => {
      stageBanner.classList.add('hidden');
      starStoryPanel.classList.add('hidden');
      carolStoryAudio.stopAll();
      activePlaySource = null;
      showToast('⭐ 过去、现在、未来之灵完成了他们的圣诞故事演绎！');
    }
  );
}

function stopActiveStagePlay() {
  if (activePlaySource === 'book') carolCorner.stopStoryPlay();
  if (activePlaySource === 'star') treeAndGifts.stopStarPlay();
  carolStoryAudio.stopAll();
  activePlaySource = null;
  stageBanner.classList.add('hidden');
  starStoryPanel.classList.add('hidden');
}

document.getElementById('btn-stage-replay').addEventListener('click', () => {
  if (activePlaySource === 'star') launchSnowGlobeStarPlay();
  else launchBookStagePlay();
});
document.getElementById('btn-stage-stop').addEventListener('click', stopActiveStagePlay);

// =========================================================================
// UI FEEDBACK: TOAST & GINGERBREAD TRIO BUBBLE
// =========================================================================
const toastEl = document.getElementById('action-toast');
let toastTimer = null;
function showToast(msg, ms = 3600) {
  toastEl.textContent = msg;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add('hidden'), ms);
}

const gingerBubble = document.getElementById('ginger-bubble');
const gingerBubbleText = document.getElementById('ginger-bubble-text');
let gingerTimer = null;
const GREETINGS = [
  'Hello! 你好呀！我是大号姜饼人，带着小伙伴排好队出来向你招手啦～',
  'Hello! 屋里还有大家在围着烘焙、扒窗看雪，还有一只调皮鬼爬上屋顶啦！',
  'Hello! 再双击一下糖霜大门，我们就会排队回到温暖的姜饼屋里哦！'
];

function handleGingerGreeting(isOpen, count) {
  clearTimeout(gingerTimer);
  if (isOpen) {
    playGingerbreadHello();
    gingerBubbleText.textContent = GREETINGS[(count - 1) % GREETINGS.length];
    gingerBubble.classList.remove('hidden');
    gingerTimer = setTimeout(() => gingerBubble.classList.add('hidden'), 5800);
  } else {
    gingerBubble.classList.add('hidden');
    showToast('🍪 大号姜饼人和小伙伴们挥挥手排队回到姜饼屋里啦～');
  }
}

// =========================================================================
// CUSTOM PHOTO WORLD SYSTEM (localStorage + Upload + Lightbox)
// =========================================================================
let photosData = loadSavedPhotos();
cabinAndPhotos.rebuildPhotoFrames(photosData);

function loadSavedPhotos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {
    console.warn('Could not read saved photos', err);
  }
  return createDefaultStoryPhotos();
}

function saveAndSyncPhotos() {
  cabinAndPhotos.rebuildPhotoFrames(photosData);
  renderPhotoGrid();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(photosData));
  } catch {
    showToast('⚠️ 照片较多，本次预览已生效（超出浏览器本地存储上限部分不会持久保存）。');
  }
}

function compressImageFile(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxDim = 900;
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const c = document.createElement('canvas');
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        resolve(c.toDataURL('image/jpeg', 0.84));
      };
      img.onerror = reject;
      img.src = reader.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

const photoModal = document.getElementById('photo-modal');
const photoGrid = document.getElementById('photo-grid');
const photoLightbox = document.getElementById('photo-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaptionInput = document.getElementById('lightbox-caption-input');
const lightboxFrameShape = document.getElementById('lightbox-frame-shape');
let activeLightboxIdx = 0;

if (lightboxFrameShape) {
  PHOTO_FRAME_SHAPES.forEach((opt) => {
    const o = document.createElement('option');
    o.value = opt.id;
    o.textContent = opt.label;
    lightboxFrameShape.appendChild(o);
  });
  lightboxFrameShape.addEventListener('change', () => {
    if (photosData[activeLightboxIdx]) {
      photosData[activeLightboxIdx].frameShape = lightboxFrameShape.value;
      saveAndSyncPhotos();
      showToast('✨ 已更新该照片的 3D 立体相框形状！', 2200);
    }
  });
}

function renderPhotoGrid() {
  photoGrid.innerHTML = '';
  photosData.forEach((p, idx) => {
    const card = document.createElement('div');
    card.className = 'photo-item';

    const img = document.createElement('img');
    img.src = p.dataUrl;
    img.alt = p.caption || '圣诞照片';
    card.appendChild(img);

    const input = document.createElement('input');
    input.type = 'text';
    input.value = p.caption || '';
    input.placeholder = '输入照片标题...';
    input.addEventListener('change', () => {
      photosData[idx].caption = input.value;
      saveAndSyncPhotos();
    });
    card.appendChild(input);

    // Per-photo 3D sculpted frame shape selector!
    const shapeSel = document.createElement('select');
    shapeSel.className = 'frame-shape-select';
    shapeSel.title = '自选此照片的 3D 立体相框形状';
    PHOTO_FRAME_SHAPES.forEach((opt) => {
      const o = document.createElement('option');
      o.value = opt.id;
      o.textContent = opt.label;
      if ((p.frameShape || 'heart') === opt.id) o.selected = true;
      shapeSel.appendChild(o);
    });
    shapeSel.addEventListener('change', () => {
      photosData[idx].frameShape = shapeSel.value;
      saveAndSyncPhotos();
    });
    card.appendChild(shapeSel);

    const actions = document.createElement('div');
    actions.className = 'photo-item-actions';

    const replaceLabel = document.createElement('label');
    replaceLabel.className = 'mini-btn';
    replaceLabel.textContent = '替换';
    const replaceInput = document.createElement('input');
    replaceInput.type = 'file';
    replaceInput.accept = 'image/*';
    replaceInput.hidden = true;
    replaceInput.addEventListener('change', async (e) => {
      const f = e.target.files?.[0];
      if (!f) return;
      photosData[idx].dataUrl = await compressImageFile(f);
      saveAndSyncPhotos();
      showToast('🖼️ 已替换照片并同步挂上圣诞树！');
    });
    replaceLabel.appendChild(replaceInput);
    actions.appendChild(replaceLabel);

    const mapBtn = document.createElement('button');
    mapBtn.type = 'button';
    mapBtn.className = 'mini-btn';
    mapBtn.textContent = '📍 地图P图';
    mapBtn.addEventListener('click', () => geoRippleStudio.openForPhoto(idx, photosData[idx]));
    actions.appendChild(mapBtn);

    if (photosData.length > 1) {
      const delBtn = document.createElement('button');
      delBtn.className = 'mini-btn danger';
      delBtn.textContent = '移除';
      delBtn.addEventListener('click', () => {
        photosData.splice(idx, 1);
        saveAndSyncPhotos();
      });
      actions.appendChild(delBtn);
    }

    card.appendChild(actions);
    photoGrid.appendChild(card);
  });
}
renderPhotoGrid();

btnOpenPhotos.addEventListener('click', () => photoModal.classList.toggle('hidden'));
document.getElementById('photo-close').addEventListener('click', () => photoModal.classList.add('hidden'));

document.getElementById('photo-upload-input').addEventListener('change', async (e) => {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;
  for (const file of files) {
    const dataUrl = await compressImageFile(file);
    const baseName = file.name.replace(/\.[^.]+$/, '');
    photosData.push({
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      caption: baseName || '我的圣诞回忆',
      dataUrl
    });
  }
  e.target.value = '';
  saveAndSyncPhotos();
  showToast(`✨ 已成功添加 ${files.length} 张照片到圣诞树周围！`);
});

document.getElementById('btn-reset-photos').addEventListener('click', () => {
  photosData = createDefaultStoryPhotos();
  saveAndSyncPhotos();
  showToast('🎨 已恢复默认的童话圣诞插画照片墙');
});

function openPhotoLightbox(idx) {
  const item = photosData[idx];
  if (!item) return;
  activeLightboxIdx = idx;
  lightboxImg.src = item.dataUrl;
  lightboxCaptionInput.value = item.caption || '';
  if (lightboxFrameShape) {
    lightboxFrameShape.value = item.frameShape || 'heart';
  }
  photoLightbox.classList.remove('hidden');
}

document.getElementById('lightbox-close').addEventListener('click', () => photoLightbox.classList.add('hidden'));
lightboxCaptionInput.addEventListener('change', () => {
  if (photosData[activeLightboxIdx]) {
    photosData[activeLightboxIdx].caption = lightboxCaptionInput.value;
    saveAndSyncPhotos();
  }
});
document.getElementById('lightbox-replace-input').addEventListener('change', async (e) => {
  const file = e.target.files?.[0];
  if (!file || !photosData[activeLightboxIdx]) return;
  const dataUrl = await compressImageFile(file);
  photosData[activeLightboxIdx].dataUrl = dataUrl;
  lightboxImg.src = dataUrl;
  e.target.value = '';
  saveAndSyncPhotos();
  showToast('🖼️ 这张照片已更新到圣诞树上了！');
});

const geoRippleStudio = createGeoRipplePhotoStudio({
  showToast,
  onApplyEditedPhoto: (idx, dataUrl, placeName) => {
    if (!photosData[idx]) return;
    photosData[idx].dataUrl = dataUrl;
    if (placeName) photosData[idx].caption = placeName;
    if (activeLightboxIdx === idx && lightboxImg) lightboxImg.src = dataUrl;
    saveAndSyncPhotos();
  }
});
document.getElementById('btn-lightbox-georipple')?.addEventListener('click', () => {
  if (photosData[activeLightboxIdx]) geoRippleStudio.openForPhoto(activeLightboxIdx, photosData[activeLightboxIdx]);
});

// =========================================================================
// 圣诞树 2.0 STUDIO CONTROLS (Explosion, Demo, Xmas/CNY, 5 BGs, Photo Wall, Magic Canvas, MP3 Beat)
// =========================================================================
const pwWorld = cabinAndPhotos.particleWorld;
const pwArtTitle = document.getElementById('pw-art-title');
const pwExplosionSlider = document.getElementById('pw-explosion-slider');
const btnPwDemo = document.getElementById('btn-pw-demo');
const btnPwTheme = document.getElementById('btn-pw-theme');
const btnPwBg = document.getElementById('btn-pw-bg');
const btnPwWall = document.getElementById('btn-pw-wall');
const btnPwMagic = document.getElementById('btn-pw-magic');
const photoWallOverlay = document.getElementById('photo-wall-overlay');
const photoWallGrid = document.getElementById('photo-wall-grid');

pwExplosionSlider.addEventListener('input', () => {
  pwWorld.setDemoMode(false);
  btnPwDemo.classList.remove('active');
  pwWorld.setTargetExplosion(parseFloat(pwExplosionSlider.value));
});

btnPwDemo.addEventListener('click', () => {
  const next = !pwWorld.getState().demoMode;
  pwWorld.setDemoMode(next);
  btnPwDemo.classList.toggle('active', next);
  showToast(next ? '🎬 圣诞树 2.0 演示模式已开启（星河自动呼吸绽放）' : '🎬 已退出演示模式');
});

btnPwTheme.addEventListener('click', () => {
  const cur = pwWorld.getState().style;
  const next = cur === 'xmas' ? 'cny' : 'xmas';
  pwWorld.setTheme(next);
  pwArtTitle.textContent = next === 'cny' ? '新春快乐 万事如意' : 'Merry Christmas';
  btnPwBg.textContent = next === 'cny' ? '🎨 背景：中国红' : '🎨 背景：深邃';
  showToast(next === 'cny' ? '🧧 已切换至新春红金灯笼粒子主题！' : '🎄 已切换至圣诞星光粒子主题！');
});

const PW_BGS = [
  ['deep', '深邃'],
  ['black', '纯黑'],
  ['warm', '暖冬'],
  ['aurora', '极光'],
  ['china', '中国红']
];
let pwBgIdx = 0;
btnPwBg.addEventListener('click', () => {
  pwBgIdx = (pwBgIdx + 1) % PW_BGS.length;
  const [key, name] = PW_BGS[pwBgIdx];
  pwWorld.setBackground(key);
  btnPwBg.textContent = `🎨 背景：${name}`;
});

// Fullscreen Staggered Photo Wall ("回忆铺满")
btnPwWall.addEventListener('click', () => {
  photoWallGrid.innerHTML = '';
  photosData.forEach((p, idx) => {
    const tile = document.createElement('div');
    tile.className = 'wall-tile';
    tile.style.animationDelay = `${idx * 65}ms`;
    const img = document.createElement('img');
    img.src = p.dataUrl;
    img.alt = p.caption || '圣诞回忆';
    tile.appendChild(img);
    tile.addEventListener('click', () => openPhotoLightbox(idx));
    photoWallGrid.appendChild(tile);
  });
  photoWallOverlay.classList.remove('hidden');
});
document.getElementById('btn-close-wall').addEventListener('click', () => {
  photoWallOverlay.classList.add('hidden');
});

// Magic Neon Drawing Canvas + Firework Burst (ported from MagicCanvas in 圣诞树2.0.py!)
const magicCanvas = document.getElementById('magic-draw-canvas');
const magicCtx = magicCanvas.getContext('2d');
const NEON_COLORS = ['#ff6b6b', '#ffd700', '#69ff47', '#00e5ff', '#ee82ee', '#ff9500', '#ffffff'];
let magicActive = false;
let magicDrawing = false;
let magicColorIdx = 0;
let magicPoints = [];
let magicFireworks = [];

function resizeMagicCanvas() {
  magicCanvas.width = window.innerWidth;
  magicCanvas.height = window.innerHeight;
}
resizeMagicCanvas();
window.addEventListener('resize', resizeMagicCanvas);

function exitMagicCanvas(withFireworks = true) {
  if (!magicActive) return;
  magicActive = false;
  magicDrawing = false;
  btnPwMagic.classList.remove('active');
  if (withFireworks && magicPoints.length > 0) {
    magicFireworks = magicPoints.map((pt) => ({
      x: pt.x,
      y: pt.y,
      vx: (Math.random() - 0.5) * 9,
      vy: (Math.random() - 0.5) * 9 - 3,
      color: pt.color,
      life: 1.0,
      size: 3 + Math.random() * 4
    }));
    magicPoints = [];
    showToast('✨ 魔法画笔化作烟花绽放啦！');
  } else {
    magicPoints = [];
    magicFireworks = [];
    magicCtx.clearRect(0, 0, magicCanvas.width, magicCanvas.height);
    magicCanvas.classList.add('hidden');
  }
}

btnPwMagic.addEventListener('click', () => {
  if (!magicActive) {
    magicActive = true;
    magicPoints = [];
    magicFireworks = [];
    magicCtx.clearRect(0, 0, magicCanvas.width, magicCanvas.height);
    magicCanvas.classList.remove('hidden');
    btnPwMagic.classList.add('active');
    showToast('✨ 魔法画布已开启！用鼠标/手指在屏幕上画霓虹涂鸦，再点一次按钮化作烟花～', 4500);
  } else {
    exitMagicCanvas(true);
  }
});

magicCanvas.addEventListener('pointerdown', (e) => {
  if (!magicActive) return;
  magicDrawing = true;
  magicColorIdx = (magicColorIdx + 1) % NEON_COLORS.length;
  magicCtx.beginPath();
  magicCtx.moveTo(e.clientX, e.clientY);
});
magicCanvas.addEventListener('pointermove', (e) => {
  if (!magicActive || !magicDrawing) return;
  const col = NEON_COLORS[magicColorIdx];
  magicCtx.strokeStyle = col;
  magicCtx.shadowColor = col;
  magicCtx.shadowBlur = 16;
  magicCtx.lineWidth = 5;
  magicCtx.lineCap = 'round';
  magicCtx.lineTo(e.clientX, e.clientY);
  magicCtx.stroke();
  if (Math.random() < 0.35) {
    magicPoints.push({ x: e.clientX, y: e.clientY, color: col });
  }
});
window.addEventListener('pointerup', () => {
  magicDrawing = false;
});

// MP3 Music Beat Visualizer (drives 18,000 particles' uBeat in real time!)
let pwAudioEl = null;
let pwAnalyser = null;
let pwFreqBuf = null;
document.getElementById('pw-music-input').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  if (pwAudioEl) {
    pwAudioEl.pause();
  }
  pwAudioEl = new Audio(url);
  pwAudioEl.loop = true;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (AudioCtx) {
    const actx = new AudioCtx();
    const src = actx.createMediaElementSource(pwAudioEl);
    pwAnalyser = actx.createAnalyser();
    pwAnalyser.fftSize = 256;
    src.connect(pwAnalyser);
    pwAnalyser.connect(actx.destination);
    pwFreqBuf = new Uint8Array(pwAnalyser.frequencyBinCount);
  }
  pwAudioEl.play();
  showToast(`🎵 正在播放「${file.name}」，18,000 颗粒子正随音乐频谱律动！`, 4500);
  e.target.value = '';
});

// Webcam Hand Gesture Controller (Starlight Cursor -> Open Hand Moves Tree -> Fist Grabs Photo -> Open Views Photo!)
const btnPwHand = document.getElementById('btn-pw-hand');
const handController = createHandGestureController({
  previewCanvas: document.getElementById('hand-cam-canvas'),
  cursorEl: document.getElementById('hand-star-cursor'),
  cursorLabelEl: document.getElementById('hand-star-label'),
  onStatus: (msg) => showToast(msg, 4800),
  onHandFrame: (info) => {
    if (!info.detected || currentWorld !== 'photoWorld') {
      pwWorld.setHandSteering(false);
      pwWorld.setPhotoHighlight(null, null);
      return null;
    }
    // Velocity-driven hand swipe physics: left/right swipe spins the tree proportionally to swipe speed!
    pwWorld.setHandSteering(true, info.vx || 0, info.vy || 0, info.ny || 0, info.gesture || 'OPEN');
    const aimIndex = pwWorld.findClosestPhotoToScreen(
      info.sx,
      info.sy,
      camera,
      window.innerWidth,
      window.innerHeight
    );
    pwWorld.setPhotoHighlight(aimIndex, info.grabbedIndex);
    return {
      aimIndex,
      aimCaption: aimIndex !== null ? photosData[aimIndex]?.caption : ''
    };
  },
  onGrabPhoto: (idx) => {
    const cap = photosData[idx]?.caption || `照片 ${idx + 1}`;
    showToast(`✊ 已抓取「${cap}」！现在张开手掌即可展开查看～`, 3200);
  },
  onReleaseToOpenPhoto: (idx) => {
    openPhotoLightbox(idx);
    const cap = photosData[idx]?.caption || `照片 ${idx + 1}`;
    showToast(`✨ 已展开「${cap}」！（握拳再张开可关闭继续挑选）`, 3600);
  },
  onClosePhoto: () => {
    photoLightbox.classList.add('hidden');
    showToast('🖐️ 已收起照片，继续移动星光捕捉下一张回忆吧！', 2600);
  },
  isPhotoOpen: () => !photoLightbox.classList.contains('hidden')
});

btnPwHand.addEventListener('click', async () => {
  if (handController.isActive()) {
    handController.stop();
    btnPwHand.classList.remove('active');
    showToast('🖐️ 已关闭摄像头手势感应');
  } else {
    const ok = await handController.start();
    btnPwHand.classList.toggle('active', ok);
  }
});

// Make both the Photo World Studio Bar and the Hand-Tracking Video Window freely draggable!
function makeFloatingDraggable(el, handle) {
  if (!el || !handle) return;
  let dragging = false;
  let offX = 0;
  let offY = 0;
  handle.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    dragging = true;
    const rect = el.getBoundingClientRect();
    offX = e.clientX - rect.left;
    offY = e.clientY - rect.top;
    el.style.left = `${rect.left}px`;
    el.style.top = `${rect.top}px`;
    el.style.right = 'auto';
    el.style.bottom = 'auto';
    el.style.transform = 'none';
    handle.setPointerCapture(e.pointerId);
    e.stopPropagation();
  });
  handle.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const maxX = Math.max(8, window.innerWidth - el.offsetWidth - 8);
    const maxY = Math.max(8, window.innerHeight - el.offsetHeight - 8);
    el.style.left = `${THREE.MathUtils.clamp(e.clientX - offX, 8, maxX)}px`;
    el.style.top = `${THREE.MathUtils.clamp(e.clientY - offY, 8, maxY)}px`;
  });
  handle.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    try {
      handle.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  });
}

const pwStudioBar = document.getElementById('pw-studio-bar');
const pwStudioHeader = document.getElementById('pw-studio-header');
const btnPwMinimize = document.getElementById('btn-pw-minimize');
const btnPwClose = document.getElementById('btn-pw-close');
const btnPwReopen = document.getElementById('btn-pw-reopen');
makeFloatingDraggable(pwStudioBar, pwStudioHeader);
makeFloatingDraggable(document.getElementById('hand-cam-wrap'), document.getElementById('hand-cam-handle'));

if (btnPwMinimize && pwStudioBar) {
  btnPwMinimize.addEventListener('click', () => {
    const min = pwStudioBar.classList.toggle('minimized');
    btnPwMinimize.textContent = min ? '▢' : '─';
  });
}
if (btnPwClose && pwStudioBar && btnPwReopen) {
  btnPwClose.addEventListener('click', () => {
    pwStudioBar.classList.add('hidden');
    btnPwReopen.classList.remove('hidden');
  });
  btnPwReopen.addEventListener('click', () => {
    btnPwReopen.classList.add('hidden');
    pwStudioBar.classList.remove('hidden');
  });
}

// =========================================================================
// RAYCASTING: HOVER, SINGLE-CLICK, DOUBLE-CLICK & FREE BUILDER MODE
// =========================================================================
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let pointerDownPos = { x: 0, y: 0 };
let isDraggingCamera = false;
let lastHoverCheck = 0;

function getActiveRaycastTargets() {
  if (currentWorld === 'snowGlobe') return [treeAndGifts.snowGlobeWorld];
  if (currentWorld === 'cabin') return [cabinAndPhotos.cabinWorld];
  if (currentWorld === 'photoWorld') return [cabinAndPhotos.photoWorld];
  return mainTownGroups;
}

const sceneBuilder = createSceneBuilder({
  scene,
  camera,
  renderer,
  controls,
  getActiveTargets: getActiveRaycastTargets,
  showToast
});

// Interactive 3D Snow Mountain & Terrain Sculpting + Digging Tool!
const terrainSculptor = createTerrainSculptor({
  scene,
  camera,
  renderer,
  controls,
  sculptMeshes: townDecor.sculptMeshes || [],
  getGroundableObjects: () => {
    const out = [];
    for (const g of mainTownGroups) {
      g.traverse((o) => {
        if (o.userData && o.userData.editable) out.push(o);
      });
    }
    return out;
  },
  showToast
});

// Interactive Custom Roller-Coaster Track & Station Builder!
const coasterBuilder = createCoasterBuilder({
  scene,
  camera,
  renderer,
  controls,
  christmasCoaster: townDecor.christmasCoaster,
  sculptMeshes: townDecor.sculptMeshes || [],
  showToast
});

// =========================================================================
// GLOBAL SAVE BUTTON + TOP-RIGHT MULTI-SCHEME DESIGN LIBRARY (方案库)
// =========================================================================
const PRESETS_STORAGE_KEY = 'christmas_town_design_presets_v1';
const btnGlobalSave = document.getElementById('btn-global-save');
const btnOpenPresets = document.getElementById('btn-open-presets');
const presetsModal = document.getElementById('presets-modal');
const btnPresetsClose = document.getElementById('btn-presets-close');
const presetNameInput = document.getElementById('preset-name-input');
const btnPresetSaveNew = document.getElementById('btn-preset-save-new');
const presetCoverFileInput = document.getElementById('preset-cover-file');
const presetsGrid = document.getElementById('presets-grid');

let pendingCoverPresetId = null;

function captureTownThumbnail() {
  try {
    // Render one fresh frame right before capturing so WebGL buffer has the latest view!
    renderer.render(scene, camera);
    const src = renderer.domElement;
    const thumbCanvas = document.createElement('canvas');
    thumbCanvas.width = 320;
    thumbCanvas.height = 180;
    const ctx = thumbCanvas.getContext('2d');
    ctx.drawImage(src, 0, 0, 320, 180);
    return thumbCanvas.toDataURL('image/jpeg', 0.65);
  } catch {
    return '';
  }
}

function loadDesignPresets() {
  try {
    const raw = localStorage.getItem(PRESETS_STORAGE_KEY);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return arr;
    }
  } catch {
    // ignore
  }
  return [];
}

function saveDesignPresets(list) {
  try {
    localStorage.setItem(PRESETS_STORAGE_KEY, JSON.stringify(list));
  } catch {
    showToast('⚠️ 浏览器本地存储空间已满，请删除部分旧方案后重试！', 3400);
  }
}

function performGlobalSave(silent = false) {
  sceneBuilder.saveAllNow();
  terrainSculptor.saveTerrainToStorage();
  coasterBuilder.saveNow();
  try {
    localStorage.setItem('christmas_town_sky_mood_v1', String(skyMoodIdx));
  } catch {
    // ignore
  }
  if (!silent) {
    playMagicChime();
    showToast('💾 全局保存成功！已保存当前全部建筑排版、三轴旋转、雪山地形与天色方案！', 3200);
  }
}

function renderPresetsGrid() {
  if (!presetsGrid) return;
  const list = loadDesignPresets();
  presetsGrid.innerHTML = '';

  if (list.length === 0) {
    presetsGrid.innerHTML =
      '<div style="grid-column:1/-1;text-align:center;padding:24px 8px;color:#9cb2d8;font-size:13px;">还没有保存的方案～ 在上方输入名字点击「📷 存为新方案」，即可截取当前小镇画面保存！</div>';
    return;
  }

  list.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'preset-card';

    const img = document.createElement('img');
    img.className = 'preset-thumb';
    img.src = item.thumb || '';
    img.alt = item.name;
    card.appendChild(img);

    const body = document.createElement('div');
    body.className = 'preset-card-body';

    const title = document.createElement('div');
    title.className = 'preset-card-title';
    title.textContent = item.name;

    const meta = document.createElement('div');
    meta.className = 'preset-card-meta';
    const skyLabel = SKY_MOODS[item.skyMoodIdx || 0]?.label || '✨ 默认天色';
    meta.textContent = `${skyLabel} · ${item.updatedAt || ''}`;

    const actions = document.createElement('div');
    actions.className = 'preset-card-actions';

    const btnApply = document.createElement('button');
    btnApply.className = 'apply-btn';
    btnApply.textContent = '✨ 应用';
    btnApply.addEventListener('click', () => {
      sceneBuilder.importLayoutData(item.layout || {});
      terrainSculptor.importTerrainData(item.terrain || null);
      if (typeof item.skyMoodIdx === 'number') applySkyMood(item.skyMoodIdx);
      playMagicChime();
      showToast(`✨ 已切换至方案「${item.name}」！`, 2600);
    });

    const btnRename = document.createElement('button');
    btnRename.textContent = '✏️ 改名';
    btnRename.addEventListener('click', () => {
      const next = window.prompt('请输入新的方案名称：', item.name);
      if (next && next.trim()) {
        const all = loadDesignPresets();
        const found = all.find((x) => x.id === item.id);
        if (found) {
          found.name = next.trim().slice(0, 28);
          saveDesignPresets(all);
          renderPresetsGrid();
        }
      }
    });

    const btnCover = document.createElement('button');
    btnCover.textContent = '🖼️ 换图';
    btnCover.addEventListener('click', () => {
      pendingCoverPresetId = item.id;
      if (presetCoverFileInput) presetCoverFileInput.click();
    });

    const btnUpdate = document.createElement('button');
    btnUpdate.textContent = '💾 更新';
    btnUpdate.title = '用当前小镇排版、地形与画面覆盖此方案';
    btnUpdate.addEventListener('click', () => {
      const all = loadDesignPresets();
      const found = all.find((x) => x.id === item.id);
      if (found) {
        found.layout = sceneBuilder.exportLayoutData();
        found.terrain = terrainSculptor.exportTerrainData();
        found.skyMoodIdx = skyMoodIdx;
        found.thumb = captureTownThumbnail() || found.thumb;
        found.updatedAt = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
        saveDesignPresets(all);
        performGlobalSave(true);
        renderPresetsGrid();
        showToast(`💾 已用当前画面与排版更新方案「${found.name}」！`, 2600);
      }
    });

    const btnDel = document.createElement('button');
    btnDel.className = 'del-btn';
    btnDel.textContent = '🗑️';
    btnDel.title = '删除方案';
    btnDel.addEventListener('click', () => {
      const all = loadDesignPresets().filter((x) => x.id !== item.id);
      saveDesignPresets(all);
      renderPresetsGrid();
      showToast(`🗑️ 已删除方案「${item.name}」`, 1800);
    });

    actions.append(btnApply, btnRename, btnCover, btnUpdate, btnDel);
    body.append(title, meta, actions);
    card.appendChild(body);
    presetsGrid.appendChild(card);
  });
}

if (btnGlobalSave) {
  btnGlobalSave.addEventListener('click', () => performGlobalSave(false));
}
if (btnOpenPresets && presetsModal) {
  btnOpenPresets.addEventListener('click', () => {
    const willOpen = presetsModal.classList.contains('hidden');
    presetsModal.classList.toggle('hidden', !willOpen);
    if (willOpen) renderPresetsGrid();
  });
}
if (btnPresetsClose && presetsModal) {
  btnPresetsClose.addEventListener('click', () => presetsModal.classList.add('hidden'));
}
if (btnPresetSaveNew) {
  btnPresetSaveNew.addEventListener('click', () => {
    const all = loadDesignPresets();
    const rawName = (presetNameInput?.value || '').trim();
    const name = rawName || `圣诞小镇方案 #${all.length + 1}`;
    const thumb = captureTownThumbnail();
    const entry = {
      id: `preset_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name,
      thumb,
      skyMoodIdx,
      layout: sceneBuilder.exportLayoutData(),
      terrain: terrainSculptor.exportTerrainData(),
      updatedAt: new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })
    };
    all.unshift(entry);
    saveDesignPresets(all);
    performGlobalSave(true);
    if (presetNameInput) presetNameInput.value = '';
    renderPresetsGrid();
    playMagicChime();
    showToast(`📷 已保存新方案「${name}」（含当前3D画面、建筑排版、雪山地形与天色）！`, 3400);
  });
}
if (presetCoverFileInput) {
  presetCoverFileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file || !pendingCoverPresetId) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement('canvas');
        c.width = 320;
        c.height = 180;
        const ctx = c.getContext('2d');
        ctx.drawImage(img, 0, 0, 320, 180);
        const dataUrl = c.toDataURL('image/jpeg', 0.72);
        const all = loadDesignPresets();
        const found = all.find((x) => x.id === pendingCoverPresetId);
        if (found) {
          found.thumb = dataUrl;
          saveDesignPresets(all);
          renderPresetsGrid();
          showToast(`🖼️ 已更换方案「${found.name}」的封面画面！`, 2200);
        }
        pendingCoverPresetId = null;
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  });
}

// First-Person Built-In Locomotive Cab Camera inside Snow Globe Christmas Express Train!
const btnTrainFpv = document.getElementById('btn-train-fpv');
let trainFpvActive = false;
const _trainCabPos = new THREE.Vector3();
const _trainCabLook = new THREE.Vector3();

function setTrainFpvMode(on) {
  trainFpvActive = Boolean(on);
  if (btnTrainFpv) {
    btnTrainFpv.textContent = trainFpvActive ? '🔙 离开火车第一人称' : '🚂 第一人称乘小火车';
    btnTrainFpv.classList.toggle('active', trainFpvActive);
  }
  if (trainFpvActive) {
    if (!treeAndGifts.trainState.active) {
      treeAndGifts.launchSnowGlobeTrain(() => {
        setTrainFpvMode(false);
        showToast('⭐ 呜呜——童话圣诞小火车已载着你抵达树顶星光啦！', 4200);
      });
    }
    showToast('🚂 已进入小火车驾驶舱第一人称内置视角，沿金色星光轨道盘旋驶向树顶星星！', 4500);
  } else if (currentWorld === 'snowGlobe' && !thirdPerson.isActive()) {
    applyWorldImmediate('snowGlobe');
  }
}

if (btnTrainFpv) {
  btnTrainFpv.addEventListener('click', () => {
    if (currentWorld !== 'snowGlobe') return;
    setTrainFpvMode(!trainFpvActive);
  });
}

function getThirdPersonInteractionZones(worldKey) {
  if (worldKey === 'cabin') {
    return [
      { id: 'cabinTree', x: -4.2, z: -179.4, radius: 3.1, shortName: '小屋圣诞树', label: '🖼️ 轻触圣诞树进入照片小世界' },
      { id: 'cabinExit', x: 0, z: -173.4, radius: 2.8, shortName: '小屋大门', label: '🚪 拉开大门回到圣诞小镇', walkInto: { x: 0, z: -172.9 } }
    ];
  }
  if (worldKey === 'snowGlobe') {
    return [
      { id: 'sgTrain', x: 160, z: 3.2, radius: 3.8, shortName: '童话圣诞小火车', label: '🚂 登上小火车（第一人称驾驶舱视角）' },
      { id: 'sgStar', x: 160, z: -3.2, radius: 3.6, shortName: '树顶星光舞台', label: '⭐ 唤出三灵演绎圣诞故事' }
    ];
  }
  if (worldKey === 'photoWorld') return [];
  return [
    { id: 'cabinDoor', x: -5.4, z: 0.7, radius: 3.2, shortName: '温暖小屋大门', label: '🚪 拉开温暖小屋大门走进去', walkInto: { x: -6.2, z: -0.6 } },
    { id: 'gingerDoor', x: 5.5, z: 4.3, radius: 3.4, shortName: '姜饼屋大门', label: '🍪 敲响姜饼屋大门与姜饼人打招呼' },
    { id: 'giftSnowGlobe', x: 0.2, z: 1.0, radius: 3.2, shortName: '树下魔法水晶球', label: '🔮 轻触水晶球进入雪夜驯鹿世界' },
    { id: 'carolBook', x: -5.2, z: 4.0, radius: 3.0, shortName: '圣诞颂歌故事书', label: '📖 翻开故事书观看童话演绎' },
    { id: 'nutcracker', x: 0.2, z: 5.8, radius: 2.8, shortName: '胡桃夹子乐队', label: '🎺 邀请胡桃夹子乐队绕镇游行演奏' },
    { id: 'centerClock', x: 0.2, z: -11.2, radius: 3.8, shortName: '中央斜钟楼', label: '🕰️ 拉响中央斜钟楼报点演出' },
    { id: 'gothicClock', x: 12.2, z: -7.8, radius: 4.2, shortName: '哥特钟楼教堂', label: '⛪ 触发哥特教堂姜饼屋报点' },
    { id: 'fairyLampShow', x: -2.5, z: 4.4, radius: 2.8, shortName: '精灵树屋路灯与缆车站', label: '🚡 唤醒路灯小动物跳花环·走钢丝·坐缆车到小镇玩·拐杖糖滑轨！' },
    { id: 'fairyLampShow', x: 3.1, z: 4.6, radius: 2.6, shortName: '精灵树屋路灯', label: '🏮 唤醒路灯小动物跳花环·走钢丝·坐缆车·拐杖糖滑轨！' },
    { id: 'fairyLampShow', x: -8.4, z: 4.4, radius: 2.8, shortName: '70号动物缆车始发站', label: '🚡 呼唤小兔子坐上70号吊椅缆车到小镇雪地玩耍！' },
    { id: 'fairyLampShow', x: -5.5, z: 4.4, radius: 2.8, shortName: '70号小动物高空缆车', label: '🚡 呼唤小兔子乘坐70号吊椅缆车到小镇广场玩耍！' },
    { id: 'fairyLampShow', x: 8.5, z: 5.1, radius: 2.6, shortName: '姜饼人滑轨路灯', label: '🍪 看姜饼人挂拐杖糖滑轨去邻居家串门！' },
    { id: 'fairyLampShow', x: 1.6, z: 9.2, radius: 2.8, shortName: '71号前广场动物缆车站', label: '🚡 呼唤糯米兔坐上71号吊椅缆车到小镇雪地玩耍！' }
  ];
}

function executeThirdPersonInteraction(zone, phase) {
  if (zone.id === 'cabinDoor') {
    if (phase === 'prepare') {
      playDoorOpenSound();
      cabinAndPhotos.openExteriorDoor();
    } else enterWorld('cabin');
    return;
  }
  if (zone.id === 'cabinExit') {
    if (phase === 'prepare') playDoorOpenSound();
    if (phase === 'commit') enterWorld('town');
    return;
  }
  if (phase !== 'commit') return;

  switch (zone.id) {
    case 'gingerDoor':
      playDoorOpenSound();
      gingerbreadHouse.toggleDoorAndGreet(handleGingerGreeting);
      break;
    case 'giftSnowGlobe':
      playGiftUnwrapSound();
      treeAndGifts.openGift('snowGlobe');
      enterWorld('snowGlobe');
      break;
    case 'carolBook':
      launchBookStagePlay();
      break;
    case 'nutcracker':
      if (!townDecor.paradeState.active) {
        const dur = marchingBandAudio.playParadeMedley() || PARADE_DURATION_SEC;
        townDecor.startParade(dur, () => showToast('🎵 曲终归位！胡桃夹子乐队完成了绕镇巡游～'));
      }
      break;
    case 'centerClock':
      if (europeanStreet.triggerClockChime()) playClockTowerChime();
      break;
    case 'gothicClock':
      if (europeanStreet.triggerGothicChurchChime()) playClockTowerChime();
      break;
    case 'fairyLampShow':
      playMagicChime();
      showToast(townDecor.fairyLampVillage.triggerLampShow(), 6500);
      break;
    case 'cabinTree':
      enterWorld('photoWorld');
      break;
    case 'sgTrain':
      setTrainFpvMode(true);
      break;
    case 'sgStar':
      launchSnowGlobeStarPlay();
      break;
    default:
      break;
  }
}

const thirdPerson = createThirdPersonController({
  scene,
  camera,
  renderer,
  controls,
  getCurrentWorld: () => currentWorld,
  getInteractionZones: getThirdPersonInteractionZones,
  onExecuteInteraction: executeThirdPersonInteraction,
  onFlashTransition: (onPeak) => {
    runGoldenFlashTransition(() => {
      onPeak();
      if (!thirdPerson.isActive()) {
        applyWorldImmediate(currentWorld);
      }
    });
  },
  showToast
});

const umbrellaSnow = createUmbrellaSnowOverlay({
  onPlayChime: playMagicChime,
  onPlaySantaSleigh: playSantaReindeerHoHoHo,
  onShowToast: showToast
});

const skiJumpGame = createSkiJumpGame({
  haloTexture: haloTex,
  snowflakeTexture: snowTex,
  getPlayerName: () => lockName,
  onPlayChime: (kind) => (kind === 'sparkle' ? playGoldenBurstSound() : playMagicChime()),
  onShowToast: showToast
});

const underwaterWorld = createUnderwaterWorld({
  haloTexture: haloTex,
  onPlayChime: playMagicChime,
  onShowToast: showToast
});

const cruiseShipWorld = createCruiseShipWorld({
  clientToNdc,
  onPlayChime: playMagicChime,
  onShowToast: showToast
});

const typewriterTown = createTypewriterTownOverlay({
  onPlayKeyClick: playTypewriterKeyClick,
  onPlayChime: playMagicChime,
  onShowToast: showToast
});

const niceCreamShop = createNiceCreamShop({
  haloTexture: haloTex,
  onPlayChime: (k) => (k === 'sparkle' ? playGoldenBurstSound() : playMagicChime()),
  onShowToast: showToast
});

const parisianBakery = createParisianBakery({
  onPlayChime: (k) => (k === 'sparkle' ? playGoldenBurstSound() : playMagicChime()),
  onShowToast: showToast
});

const btnEnterBakery = document.getElementById('btn-enter-bakery');
if (btnEnterBakery) {
  btnEnterBakery.addEventListener('click', () => {
    if (!worldUnlocked) return;
    parisianBakery.open();
  });
}

const artisanStudio = createArtisanPatisserieStudio({
  clientToNdc,
  onPlayChime: playMagicChime,
  onShowToast: showToast,
  onOpenDecorator: (kw) => {
    houseDecorator.openHouseByKeyword(kw || '布达佩斯大饭店');
  }
});

const btnEnterArtisan = document.getElementById('btn-enter-artisan');
if (btnEnterArtisan) {
  btnEnterArtisan.addEventListener('click', () => {
    if (!worldUnlocked) return;
    artisanStudio.open('patisserie');
  });
}

const aFrameCabin = createAFrameCabinInterior({
  clientToNdc,
  onPlayChime: playMagicChime,
  onShowToast: showToast
});

const btnEnterAFrame = document.getElementById('btn-enter-aframe');
if (btnEnterAFrame) {
  btnEnterAFrame.addEventListener('click', () => {
    if (!worldUnlocked) return;
    aFrameCabin.open();
  });
}

const manorGardenBar = document.getElementById('manor-garden-bar');
const mgbCounts = document.getElementById('mgb-counts');
const btnMgbPlant = document.getElementById('btn-mgb-plant');
const btnMgbWater = document.getElementById('btn-mgb-water');
const btnMgbHarvest = document.getElementById('btn-mgb-harvest');
const btnMgbCook = document.getElementById('btn-mgb-cook');
const btnMgbClose = document.getElementById('btn-mgb-close');
const btnGotoManorGarden = document.getElementById('btn-goto-manor-garden');

function syncManorGardenBar() {
  const st = townDecor.baroqueManor?.getGardenState?.();
  if (st && mgbCounts) {
    mgbCounts.textContent = `🍓 ×${st.strawberries} · 🌹 ×${st.roses}`;
  }
}

function openManorGardenView() {
  if (currentWorld !== 'town') enterWorld('town');
  townDecor.baroqueManor?.syncPlotsFromStorage?.();
  syncManorGardenBar();
  manorGardenBar?.classList.remove('hidden');
  // Smooth flight right in front of Baroque Manor's fountain & left/right strawberry/rose parterres!
  flyCameraTo(new THREE.Vector3(-22.2, 11.4, -13.8), new THREE.Vector3(-23.8, 3.3, -26.8), 1.15);
  showToast('🍓 左侧种草莓，右侧种玫瑰！点击花畦或用下方按钮播种/浇水/采摘，然后进庄园一楼做甜点吧～', 4600);
}

const manorInterior = createManorInterior({
  clientToNdc,
  onPlayChime: playMagicChime,
  onShowToast: showToast,
  onGoToGarden: openManorGardenView
});

btnGotoManorGarden?.addEventListener('click', () => {
  if (!worldUnlocked) return;
  playMagicChime();
  openManorGardenView();
});
btnMgbPlant?.addEventListener('click', () => {
  const res = townDecor.baroqueManor?.plantAll?.();
  syncManorGardenBar();
  playMagicChime();
  showToast(res?.count ? `🌱 已一键在空花畦种下 ${res.count} 株草莓/玫瑰苗！` : '所有花畦都已有作物在生长啦！', 2600);
});
btnMgbWater?.addEventListener('click', () => {
  const res = townDecor.baroqueManor?.waterAll?.();
  syncManorGardenBar();
  playMagicChime();
  showToast(res?.count ? `💧 已一键浇水催长 ${res.count} 块花畦（含花苞立即开花成熟）！` : '花畦都已成熟啦，快点击采摘吧！', 2600);
});
btnMgbHarvest?.addEventListener('click', () => {
  const res = townDecor.baroqueManor?.harvestAll?.();
  syncManorGardenBar();
  playMagicChime();
  const got = (res?.sGot || 0) + (res?.rGot || 0);
  showToast(got > 0 ? `🧺 丰收！获得 🍓×${res.sGot} · 🌹×${res.rGot}，点「🍰 进一楼做甜点」开做吧！` : '暂时没有成熟作物，先点「💧 一键浇水」催熟吧！', 3000);
});
btnMgbCook?.addEventListener('click', () => {
  manorGardenBar?.classList.add('hidden');
  manorInterior.open({ openPatisserie: true });
});
btnMgbClose?.addEventListener('click', () => {
  manorGardenBar?.classList.add('hidden');
});

const btnEnterManor = document.getElementById('btn-enter-manor');
if (btnEnterManor) {
  btnEnterManor.addEventListener('click', () => {
    if (!worldUnlocked) return;
    manorInterior.open();
  });
}

const houseDecorator = createHouseDecoratorStudio({
  clientToNdc,
  onPlayChime: playMagicChime,
  onShowToast: showToast
});

const btnEnterDecorator = document.getElementById('btn-enter-decorator');
if (btnEnterDecorator) {
  btnEnterDecorator.addEventListener('click', () => {
    if (!worldUnlocked) return;
    houseDecorator.open();
  });
}

document.getElementById('btn-af-decorate')?.addEventListener('click', () => {
  aFrameCabin.close();
  houseDecorator.open('aframe_chalet');
});

document.getElementById('btn-mn-decorate')?.addEventListener('click', () => {
  manorInterior.close();
  houseDecorator.open('blue_chateau');
});

// =========================================================================
// STAR-SHAPED COLLAPSIBLE DOCK + PURE ENJOYMENT MODE + PHOTO CAMERA + LANDSCAPE
// =========================================================================
const photoCamera = createPhotoCameraMode({
  scene,
  camera,
  renderer,
  controls,
  thirdPerson,
  showToast
});

const starDockBtn = document.getElementById('btn-star-dock');
const starDockBadge = starDockBtn ? starDockBtn.querySelector('.star-dock-badge') : null;
const btnPhotoMode = document.getElementById('btn-photo-mode');
const btnPureMode = document.getElementById('btn-pure-mode');
const btnMobileLandscape = document.getElementById('btn-mobile-landscape');
const mobileLandscapeBanner = document.getElementById('mobile-landscape-banner');
const btnMobileBannerGo = document.getElementById('btn-mobile-banner-go');
const btnMobileBannerClose = document.getElementById('btn-mobile-banner-close');

let hudCollapsed = true;
let pureViewActive = false;

// Default collapsed HUD so the scenic Christmas Town stays clear on startup!
document.body.classList.add('hud-collapsed');

function setHudCollapsed(nextCollapsed) {
  hudCollapsed = Boolean(nextCollapsed);
  document.body.classList.toggle('hud-collapsed', hudCollapsed);
  if (starDockBadge) {
    starDockBadge.textContent = hudCollapsed ? '双击展开' : '双击收起';
  }
}

function enterPureViewMode() {
  if (pureViewActive) return;
  pureViewActive = true;
  document.body.classList.add('pure-view-mode');
  tooltipEl.classList.add('hidden');
  showToast('✨ 已进入纯享观景模式：长按任意雪地或按 Esc 恢复全部界面～', 4200);
}

function exitPureViewMode() {
  if (!pureViewActive) return;
  pureViewActive = false;
  document.body.classList.remove('pure-view-mode');
  playMagicChime();
  showToast('⭐ 已退出纯享版，恢复星形功能栏～', 2200);
}

if (starDockBtn) {
  let lastStarTapTs = 0;
  starDockBtn.addEventListener('dblclick', (e) => {
    e.preventDefault();
    e.stopPropagation();
    setHudCollapsed(!hudCollapsed);
  });
  starDockBtn.addEventListener('touchend', (e) => {
    const now = Date.now();
    if (now - lastStarTapTs < 340) {
      e.preventDefault();
      lastStarTapTs = 0;
      setHudCollapsed(!hudCollapsed);
    } else {
      lastStarTapTs = now;
    }
  });
  starDockBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (e.detail === 1) {
      setTimeout(() => {
        if (lastStarTapTs === 0) return;
      }, 240);
      showToast('⭐ 请【双击】右上角星形按钮展开或收起全部工具栏～', 1800);
    }
  });
}

if (btnPureMode) {
  btnPureMode.addEventListener('click', () => enterPureViewMode());
}

if (btnPhotoMode) {
  btnPhotoMode.addEventListener('click', () => {
    if (!worldUnlocked) return;
    if (pureViewActive) exitPureViewMode();
    if (photoCamera.isOpen()) {
      photoCamera.close();
    } else {
      photoCamera.open('scenic');
    }
  });
}

function withTimeout(promise, ms) {
  return Promise.race([
    Promise.resolve(promise).catch(() => null),
    new Promise((resolve) => setTimeout(() => resolve(null), ms))
  ]);
}

async function toggleMobileLandscapeMode() {
  if (forcedLandscapeActive || document.fullscreenElement) {
    forcedLandscapeActive = false;
    document.documentElement.classList.remove('forced-landscape-root');
    document.body.classList.remove('forced-landscape-mode');
    try {
      if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock();
    } catch {
      // ignore
    }
    if (document.fullscreenElement && document.exitFullscreen) {
      await withTimeout(document.exitFullscreen(), 350);
    }
    handleViewportResize();
    if (btnMobileLandscape) {
      btnMobileLandscape.classList.remove('active');
      btnMobileLandscape.textContent = '📱 横屏';
    }
    showToast('📱 已恢复正常屏幕方向～', 2000);
    return;
  }

  const wasPortrait = window.innerHeight >= window.innerWidth;
  const docEl = document.documentElement;
  if (!document.fullscreenElement && docEl.requestFullscreen) {
    await withTimeout(docEl.requestFullscreen(), 350);
  }
  if (screen.orientation && screen.orientation.lock) {
    await withTimeout(screen.orientation.lock('landscape'), 350);
  }

  await new Promise((r) => setTimeout(r, 120));
  const stillPortrait = window.innerHeight >= window.innerWidth;
  if (wasPortrait && stillPortrait) {
    forcedLandscapeActive = true;
    document.documentElement.classList.add('forced-landscape-root');
    document.body.classList.add('forced-landscape-mode');
    handleViewportResize();
    if (btnMobileLandscape) {
      btnMobileLandscape.classList.add('active');
      btnMobileLandscape.textContent = '📱 退出横屏';
    }
    if (mobileLandscapeBanner) mobileLandscapeBanner.classList.add('hidden');
    showToast('📱 已开启全屏横屏模式！请横持手机体验（再点「退出横屏」可恢复）', 3600);
  } else {
    handleViewportResize();
    if (mobileLandscapeBanner) mobileLandscapeBanner.classList.add('hidden');
    if (btnMobileLandscape) {
      btnMobileLandscape.classList.add('active');
      btnMobileLandscape.textContent = '📱 退出横屏';
    }
    showToast('📱 已切换全屏横屏体验！', 2200);
  }
}

if (btnMobileLandscape) {
  btnMobileLandscape.addEventListener('click', toggleMobileLandscapeMode);
}
if (btnMobileBannerGo) {
  btnMobileBannerGo.addEventListener('click', toggleMobileLandscapeMode);
}
if (btnMobileBannerClose && mobileLandscapeBanner) {
  btnMobileBannerClose.addEventListener('click', () => {
    mobileLandscapeBanner.classList.add('hidden');
  });
}
if (mobileLandscapeBanner) {
  mobileLandscapeBanner.classList.remove('hidden');
}

// =========================================================================
// CUSTOM SKY STUDIO (`🎨 自定义天空`: 1-3 色调色板 + 云朵 + 3D 星星笔刷)
// =========================================================================
const skyStudio = createSkyCustomStudio({
  camera,
  renderer,
  townDecor,
  clientToNdc,
  onBeforeApply: () => stopDayCycleMode(),
  onApplyLighting: ({ topHex, bottomHex, fogHex }) => {
    const cTop = new THREE.Color(topHex);
    const cBot = new THREE.Color(bottomHex);
    const cFog = new THREE.Color(fogHex);
    scene.fog.color.copy(cFog);
    hemiLight.color.copy(cTop).lerp(new THREE.Color(0xffffff), 0.35);
    hemiLight.groundColor.copy(cBot).lerp(new THREE.Color(0x2a3554), 0.55);
    hemiLight.intensity = 1.08;
    moonDirLight.color.copy(cBot).lerp(new THREE.Color(0xfff0d4), 0.55);
    moonDirLight.intensity = 1.25;
    warmFill.color.copy(cBot).lerp(new THREE.Color(0xffcfa0), 0.45);
    warmFill.intensity = 0.72;
    const skyMoodBtn = document.getElementById('btn-sky-mood');
    if (skyMoodBtn) skyMoodBtn.textContent = '🎨 自定义天色';
  },
  showToast
});
skyStudio.applySavedIfAny();

const btnSkyStudio = document.getElementById('btn-sky-studio');
if (btnSkyStudio) {
  btnSkyStudio.addEventListener('click', () => {
    if (!worldUnlocked) return;
    skyStudio.toggle();
  });
}

// =========================================================================
// PADDINGTON 1-3 POP-UP BOOKSHOP + OUTER-RING CHRISTMAS ROLLER COASTER POV
// =========================================================================
const paddingtonBookshop = createPaddingtonBookshop({
  haloTexture: haloTex,
  clientToNdc,
  onPlayChime: playMagicChime,
  onPlayPageFlip: playPageFlipSound,
  onShowToast: showToast
});

const btnEnterBookshop = document.getElementById('btn-enter-bookshop');
if (btnEnterBookshop) {
  btnEnterBookshop.addEventListener('click', () => {
    if (!worldUnlocked) return;
    paddingtonBookshop.open();
  });
}

const electricCinema = createElectricCinema({
  haloTexture: haloTex,
  clientToNdc,
  onPlayChime: playMagicChime,
  onShowToast: showToast
});

const christmasPostcards = createChristmasPostcards({
  onPlayChime: playMagicChime,
  onShowToast: showToast
});

const btnEnterCinema = document.getElementById('btn-enter-cinema');
if (btnEnterCinema) {
  btnEnterCinema.addEventListener('click', () => {
    if (!worldUnlocked) return;
    electricCinema.open();
  });
}

let coasterFpvActive = false;
let coasterLookYaw = 0;
let coasterLookPitch = 0;
let coasterDraggingLook = false;
let coasterLastPtr = { x: 0, y: 0 };
const coasterHud = document.getElementById('coaster-fpv-hud');
const btnRideCoaster = document.getElementById('btn-ride-coaster');
const btnCoasterPreset = document.getElementById('btn-coaster-preset');
const btnCoasterFpvSwitch = document.getElementById('btn-coaster-fpv-switch');
const btnCoasterSpeed = document.getElementById('btn-coaster-speed');
const btnCoasterExit = document.getElementById('btn-coaster-exit');
const coasterSavedPos = new THREE.Vector3();
const coasterSavedTarget = new THREE.Vector3();
const _coasterFpPos = new THREE.Vector3();
const _coasterFpLook = new THREE.Vector3();
const _coasterFpUp = new THREE.Vector3(0, 1, 0);
const coasterSpeeds = [1.0, 1.5, 2.0, 0.65];
let coasterSpeedIdx = 0;

function enterCoasterFpv() {
  if (coasterFpvActive || !worldUnlocked) return;
  if (currentWorld !== 'town') enterWorld('town');
  coasterSavedPos.copy(camera.position);
  coasterSavedTarget.copy(controls.target);
  camTransition = null;
  coasterLookYaw = 0;
  coasterLookPitch = 0;
  coasterFpvActive = true;
  townDecor.christmasCoaster?.setStage(2);
  document.body.classList.add('pure-view-mode');
  if (coasterHud) coasterHud.classList.remove('hidden');
  playMagicChime();
  showToast('🎢 已坐上圣诞过山车第一视角！拖拽画面可左右转头或低头俯瞰下方圣诞小镇～', 4400);
}

function syncCoasterPresetLabel() {
  const cur = townDecor.christmasCoaster?.getPreset?.() || 'rexRacer';
  if (btnCoasterPreset) {
    btnCoasterPreset.textContent = cur === 'crimsonComet' ? '🔁 切换：抱抱龙冲天赛车' : '🔁 切换：绯红彗星3D';
  }
}

function handleToggleCoasterPreset() {
  const next = townDecor.christmasCoaster?.togglePreset?.();
  if (!next) return;
  syncCoasterPresetLabel();
  coasterBuilder?.refreshUI?.();
  playMagicChime();
  showToast(
    next === 'crimsonComet'
      ? '☄️ 已切换至《绯红彗星 · 极速3D过山车》（红钢轨 + 白立柱 + 360°大回环 + 彩虹霓虹隧道）！'
      : '🦕 已切换至《抱抱龙冲天赛车（大人版）· 圣诞联名版》（橙宽轨 + 紫大回环 + 太空火箭穹顶 + GO弹射拱门）！',
    3600
  );
}

if (btnCoasterPreset) btnCoasterPreset.addEventListener('click', handleToggleCoasterPreset);
if (btnCoasterFpvSwitch) btnCoasterFpvSwitch.addEventListener('click', handleToggleCoasterPreset);
syncCoasterPresetLabel();

function exitCoasterFpv() {
  if (!coasterFpvActive) return;
  coasterFpvActive = false;
  coasterDraggingLook = false;
  camera.up.set(0, 1, 0);
  townDecor.christmasCoaster?.setStage(0);
  document.body.classList.remove('pure-view-mode');
  if (coasterHud) coasterHud.classList.add('hidden');
  flyCameraTo(coasterSavedPos, coasterSavedTarget, 1.25);
  showToast('🎢 已下车返回圣诞小镇视角～', 2200);
}

renderer.domElement.addEventListener('pointerdown', (e) => {
  if (!coasterFpvActive) return;
  coasterDraggingLook = true;
  coasterLastPtr = { x: e.clientX, y: e.clientY };
});
window.addEventListener('pointermove', (e) => {
  if (!coasterFpvActive || !coasterDraggingLook) return;
  const dx = forcedLandscapeActive ? e.clientY - coasterLastPtr.y : e.clientX - coasterLastPtr.x;
  const dy = forcedLandscapeActive ? -(e.clientX - coasterLastPtr.x) : e.clientY - coasterLastPtr.y;
  coasterLastPtr = { x: e.clientX, y: e.clientY };
  coasterLookYaw = THREE.MathUtils.clamp(coasterLookYaw - dx * 0.005, -1.65, 1.65);
  coasterLookPitch = THREE.MathUtils.clamp(coasterLookPitch - dy * 0.0045, -0.95, 0.55);
});
window.addEventListener('pointerup', () => {
  coasterDraggingLook = false;
});

if (btnRideCoaster) {
  btnRideCoaster.addEventListener('click', () => {
    if (coasterFpvActive) exitCoasterFpv();
    else enterCoasterFpv();
  });
}
if (btnCoasterExit) {
  btnCoasterExit.addEventListener('click', exitCoasterFpv);
}
if (btnCoasterSpeed) {
  btnCoasterSpeed.addEventListener('click', () => {
    coasterSpeedIdx = (coasterSpeedIdx + 1) % coasterSpeeds.length;
    const sp = coasterSpeeds[coasterSpeedIdx];
    townDecor.christmasCoaster?.setSpeedMultiplier(sp);
    btnCoasterSpeed.textContent = `⚡ 速度：${sp.toFixed(1)}x`;
  });
}

// Rotated Touch Orbit & Two-Finger Pinch-Zoom when Forced-Landscape is active
const rotPointers = new Map();
let rotLastPinchDist = 0;
const _rotSpherical = new THREE.Spherical();
const _rotOffset = new THREE.Vector3();

renderer.domElement.addEventListener('pointerdown', (e) => {
  if (!forcedLandscapeActive || skyStudio.isPainting() || thirdPerson.isActive() || photoCamera.isSelfieMode()) return;
  rotPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (rotPointers.size === 2) {
    const pts = Array.from(rotPointers.values());
    rotLastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
  }
});

window.addEventListener('pointermove', (e) => {
  if (!forcedLandscapeActive || !rotPointers.has(e.pointerId)) return;
  if (skyStudio.isPainting() || thirdPerson.isActive() || photoCamera.isSelfieMode()) {
    rotPointers.clear();
    return;
  }
  const prev = rotPointers.get(e.pointerId);
  const dx = e.clientY - prev.y;
  const dy = -(e.clientX - prev.x);
  rotPointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

  if (rotPointers.size === 1) {
    const sz = getLogicalViewportSize();
    _rotOffset.copy(camera.position).sub(controls.target);
    _rotSpherical.setFromVector3(_rotOffset);
    _rotSpherical.theta -= (2 * Math.PI * dx) / Math.max(200, sz.height);
    _rotSpherical.phi = THREE.MathUtils.clamp(
      _rotSpherical.phi - (2 * Math.PI * dy) / Math.max(200, sz.height),
      controls.minPolarAngle || 0.12,
      controls.maxPolarAngle || Math.PI * 0.495
    );
    _rotOffset.setFromSpherical(_rotSpherical);
    camera.position.copy(controls.target).add(_rotOffset);
    camera.lookAt(controls.target);
  } else if (rotPointers.size === 2) {
    const pts = Array.from(rotPointers.values());
    const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    if (rotLastPinchDist > 5 && dist > 5) {
      const scale = rotLastPinchDist / dist;
      _rotOffset.copy(camera.position).sub(controls.target);
      _rotSpherical.setFromVector3(_rotOffset);
      _rotSpherical.radius = THREE.MathUtils.clamp(
        _rotSpherical.radius * scale,
        controls.minDistance || 2.0,
        controls.maxDistance || 380
      );
      _rotOffset.setFromSpherical(_rotSpherical);
      camera.position.copy(controls.target).add(_rotOffset);
      camera.lookAt(controls.target);
    }
    rotLastPinchDist = dist;
  }
});

window.addEventListener('pointerup', (e) => {
  rotPointers.delete(e.pointerId);
  if (rotPointers.size < 2) rotLastPinchDist = 0;
});
window.addEventListener('pointercancel', (e) => {
  rotPointers.delete(e.pointerId);
  rotLastPinchDist = 0;
});

const ncEntryBtn = document.getElementById('btn-enter-nicecream');
if (ncEntryBtn) {
  ncEntryBtn.addEventListener('click', () => {
    if (!worldUnlocked) return;
    niceCreamShop.open();
  });
}

// =========================================================================
// FIRST-PERSON TOWN AIRSHIP PILOT CONTROLS (`🎈 飞艇第一视角驾驶`)
// =========================================================================
let airshipFpvActive = false;
let airshipLookYaw = 0;
let airshipLookPitch = 0.08;
let airshipDraggingLook = false;
let airshipLastPtr = { x: 0, y: 0 };
const airshipSavedPos = new THREE.Vector3();
const airshipSavedTarget = new THREE.Vector3();
const _airshipFpPos = new THREE.Vector3();
const _airshipFpLook = new THREE.Vector3();
const airshipKeys = new Set();
const airshipJoy = { x: 0, y: 0, active: false };
let airshipHoldUp = false;
let airshipHoldDown = false;

const airshipHud = document.getElementById('airship-pilot-hud');
const btnBoardAirship = document.getElementById('btn-board-airship');
const btnAirshipStyle = document.getElementById('btn-airship-style');
const btnAirshipExit = document.getElementById('btn-airship-exit');
const airshipJoyEl = document.getElementById('airship-joystick');
const airshipJoyKnob = document.getElementById('airship-joy-knob');
const btnAirshipUp = document.getElementById('btn-airship-up');
const btnAirshipDown = document.getElementById('btn-airship-down');

function syncAirshipStyleBtn() {
  if (btnAirshipStyle) {
    btnAirshipStyle.textContent = `🔄 切换造型：${townDecor.townAirship.getStyleLabel()}`;
  }
}

function enterAirshipFpv() {
  if (airshipFpvActive) return;
  if (currentWorld !== 'town' && currentWorld !== 'seaside') enterWorld('town', true);
  airshipSavedPos.copy(camera.position);
  airshipSavedTarget.copy(controls.target);
  camTransition = null;
  airshipFpvActive = true;
  airshipLookYaw = 0;
  airshipLookPitch = 0.08;
  townDecor.townAirship.setPiloting(true);
  document.body.classList.add('subworld-active');
  if (airshipHud) airshipHud.hidden = false;
  syncAirshipStyleBtn();
  playMagicChime();
  showToast('🎈 已登上奇幻飞艇第一视角！用左下角摇杆或 WASD 操控飞艇巡游圣诞小镇上空～', 4800);
}

function exitAirshipFpv() {
  if (!airshipFpvActive) return;
  airshipFpvActive = false;
  airshipDraggingLook = false;
  airshipKeys.clear();
  airshipJoy.active = false;
  airshipJoy.x = 0;
  airshipJoy.y = 0;
  if (airshipJoyKnob) airshipJoyKnob.style.transform = 'translate(0px, 0px)';
  airshipHoldUp = false;
  airshipHoldDown = false;
  townDecor.townAirship.setPiloting(false);
  if (airshipHud) airshipHud.hidden = true;
  document.body.classList.remove('subworld-active');
  flyCameraTo(airshipSavedPos, airshipSavedTarget, 1.25);
  playMagicChime();
  showToast('🎈 已回到地面小镇视角！随时可再次登艇飞行～');
}

if (btnBoardAirship) {
  btnBoardAirship.addEventListener('click', () => {
    if (!worldUnlocked) return;
    if (airshipFpvActive) exitAirshipFpv();
    else enterAirshipFpv();
  });
}
if (btnAirshipExit) btnAirshipExit.addEventListener('click', exitAirshipFpv);
if (btnAirshipStyle) {
  btnAirshipStyle.addEventListener('click', () => {
    const lbl = townDecor.townAirship.toggleStyle();
    syncAirshipStyleBtn();
    playMagicChime();
    showToast(`🎈 已切换飞艇造型为：${lbl}`);
  });
}
if (btnAirshipUp) {
  btnAirshipUp.addEventListener('pointerdown', (e) => { e.stopPropagation(); airshipHoldUp = true; });
  window.addEventListener('pointerup', () => { airshipHoldUp = false; });
}
if (btnAirshipDown) {
  btnAirshipDown.addEventListener('pointerdown', (e) => { e.stopPropagation(); airshipHoldDown = true; });
  window.addEventListener('pointerup', () => { airshipHoldDown = false; });
}
function updateAirshipJoy(cx, cy) {
  if (!airshipJoyEl || !airshipJoyKnob) return;
  const r = airshipJoyEl.getBoundingClientRect();
  const maxR = r.width * 0.36;
  let dx = cx - (r.left + r.width / 2);
  let dy = cy - (r.top + r.height / 2);
  const d = Math.hypot(dx, dy);
  if (d > maxR) {
    dx = (dx / d) * maxR;
    dy = (dy / d) * maxR;
  }
  airshipJoyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
  airshipJoy.x = dx / maxR;
  airshipJoy.y = -dy / maxR; // up on joystick = forward!
}
if (airshipJoyEl) {
  airshipJoyEl.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    airshipJoy.active = true;
    updateAirshipJoy(e.clientX, e.clientY);
  });
  window.addEventListener('pointermove', (e) => {
    if (airshipFpvActive && airshipJoy.active) updateAirshipJoy(e.clientX, e.clientY);
  });
  window.addEventListener('pointerup', () => {
    if (airshipJoy.active) {
      airshipJoy.active = false;
      airshipJoy.x = 0;
      airshipJoy.y = 0;
      if (airshipJoyKnob) airshipJoyKnob.style.transform = 'translate(0px, 0px)';
    }
  });
}
window.addEventListener('pointerdown', (e) => {
  if (!airshipFpvActive) return;
  if (e.target && e.target.closest('button, .airship-joystick')) return;
  airshipDraggingLook = true;
  airshipLastPtr = { x: e.clientX, y: e.clientY };
});
window.addEventListener('pointermove', (e) => {
  if (!airshipFpvActive || !airshipDraggingLook) return;
  const dx = e.clientX - airshipLastPtr.x;
  const dy = e.clientY - airshipLastPtr.y;
  airshipLastPtr = { x: e.clientX, y: e.clientY };
  airshipLookYaw = THREE.MathUtils.clamp(airshipLookYaw - dx * 0.005, -1.5, 1.5);
  airshipLookPitch = THREE.MathUtils.clamp(airshipLookPitch + dy * 0.004, -0.45, 0.72);
});
window.addEventListener('pointerup', () => {
  airshipDraggingLook = false;
});
window.addEventListener('keydown', (e) => {
  if (e.code === 'Escape') {
    if (coasterFpvActive) {
      e.preventDefault();
      exitCoasterFpv();
      return;
    }
    if (pureViewActive) {
      e.preventDefault();
      exitPureViewMode();
      return;
    }
    if (geoRippleStudio.isOpen()) {
      e.preventDefault();
      geoRippleStudio.close();
      return;
    }
    if (polaroidStudio.isOpen()) {
      e.preventDefault();
      polaroidStudio.closeAlbumModal();
      polaroidStudio.closeCameraModal();
      return;
    }
    if (cabinRestPose) {
      e.preventDefault();
      exitCabinRestPose();
      return;
    }
    if (photoCamera.isOpen()) {
      e.preventDefault();
      photoCamera.close();
      return;
    }
  }
  if (!airshipFpvActive) return;
  if (e.code === 'Escape') {
    e.preventDefault();
    exitAirshipFpv();
    return;
  }
  airshipKeys.add(e.code);
});
window.addEventListener('keyup', (e) => {
  airshipKeys.delete(e.code);
});

const uwEntryBtn = document.getElementById('btn-enter-underwater');
if (uwEntryBtn) {
  uwEntryBtn.addEventListener('click', () => {
    if (!worldUnlocked) return;
    underwaterWorld.open();
  });
}
const crEntryBtn = document.getElementById('btn-enter-cruise');
if (crEntryBtn) {
  crEntryBtn.addEventListener('click', () => {
    if (!worldUnlocked) return;
    cruiseShipWorld.open();
  });
}

// Warm Cabin Scandinavian IKEA Studio Bar Controls (3 Lights / 4 Polaroids / 5 Jazz Vinyl Records!)
const cabinLightBtns = Array.from(document.querySelectorAll('[data-cabin-light]'));
cabinLightBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.cabinLight;
    cabinAndPhotos.setLightingMode(mode);
    cabinLightBtns.forEach((b) => b.classList.toggle('active', b === btn));
    playMagicChime();
    showToast(mode === 'warm' ? '🔥 已切换至 2700K 暖光灯，温馨舒适～' : mode === 'neutral' ? '🌤️ 已切换至 4200K 自然中性光，通透明亮～' : '❄️ 已切换至 6500K 清爽冷光灯！', 2600);
  });
});
const cabinPolBtns = Array.from(document.querySelectorAll('[data-cabin-polaroid]'));
function selectCabinPolaroidModel(modelKey, silent = false) {
  if (!modelKey) return null;
  const info = cabinAndPhotos.setPolaroid(modelKey);
  hoverCache.delete('cabin');
  polaroidStudio?.syncCameraSeries?.();
  cabinPolBtns.forEach((b) => b.classList.toggle('active', b.dataset.cabinPolaroid === modelKey));
  if (!silent) {
    playMagicChime();
    showToast(`📸 已切换宝丽来机型为：${info.name}`, 2800);
  }
  return info;
}
cabinPolBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    selectCabinPolaroidModel(btn.dataset.cabinPolaroid);
  });
});

// Switchable Iconic Designer Turntable Styles (4 researched styles!)
const cabinTtBtns = Array.from(document.querySelectorAll('[data-cabin-turntable]'));
cabinTtBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const info = cabinAndPhotos.setTurntableStyle(btn.dataset.cabinTurntable);
    hoverCache.delete('cabin');
    cabinTtBtns.forEach((b) => b.classList.toggle('active', b === btn));
    playMagicChime();
    showToast(`💿 已切换唱片机款式为：${info.name}`, 2800);
  });
});

// Bed Lie-Down / Cloud Sofa Sit-Down / Polaroid Close-Up Rest Pose Manager
let cabinRestPose = null; // null | 'bed' | 'sofa' | 'polaroidFocus'
const cabinPoseSavedPos = new THREE.Vector3();
const cabinPoseSavedTarget = new THREE.Vector3();
const cabinPoseExitBar = document.getElementById('cabin-pose-exit-bar');
const cabinPoseLabel = document.getElementById('cabin-pose-label');

function enterCabinRestPose(mode) {
  if (!cabinRestPose) {
    cabinPoseSavedPos.copy(camera.position);
    cabinPoseSavedTarget.copy(controls.target);
  }
  cabinRestPose = mode;
  let pose = null;
  if (mode === 'bed') {
    cabinAndPhotos.setImmersiveWallVisible(true);
    pose = cabinAndPhotos.getBedLieDownPose();
    if (cabinPoseLabel) cabinPoseLabel.textContent = '🛏️ 正躺在蓝白条纹床上仰望新吊灯与壁炉暖火～（再次双击床或点右侧起身）';
    if (cabinPoseExitBar) cabinPoseExitBar.classList.remove('hidden');
  } else if (mode === 'sofa') {
    cabinAndPhotos.setImmersiveWallVisible(true);
    pose = cabinAndPhotos.getSofaSitPose();
    if (cabinPoseLabel) cabinPoseLabel.textContent = '☁️ 正坐在云朵绒布沙发上欣赏旋转木马、黑胶与圣诞树～';
    if (cabinPoseExitBar) cabinPoseExitBar.classList.remove('hidden');
  } else if (mode === 'polaroidFocus') {
    pose = cabinAndPhotos.getPolaroidWorldFocusPose();
    if (cabinPoseExitBar) cabinPoseExitBar.classList.add('hidden');
  }
  if (pose) {
    camTransition = {
      startPos: camera.position.clone(),
      viaPos: null,
      endPos: pose.pos.clone(),
      startTarget: controls.target.clone(),
      endTarget: pose.target.clone(),
      progress: 0,
      speed: mode === 'polaroidFocus' ? 1.85 : 1.55
    };
  }
}

function exitCabinRestPose(silent = false) {
  if (!cabinRestPose) return;
  cabinRestPose = null;
  if (cabinPoseExitBar) cabinPoseExitBar.classList.add('hidden');
  cabinAndPhotos.setImmersiveWallVisible(cabinCameraMode === 'immersive');
  polaroidStudio?.hideDevelopHud?.();
  if (!silent && currentWorld === 'cabin') {
    camTransition = {
      startPos: camera.position.clone(),
      viaPos: null,
      endPos: cabinPoseSavedPos.clone(),
      startTarget: controls.target.clone(),
      endTarget: cabinPoseSavedTarget.clone(),
      progress: 0,
      speed: 1.75
    };
  }
}

document.getElementById('btn-cabin-pose-exit')?.addEventListener('click', () => exitCabinRestPose());

const polaroidStudio = createPolaroidAlbumStudio({
  camera,
  controls,
  renderer,
  scene,
  cabinAndPhotos,
  showToast,
  onFocusPolaroid: () => enterCabinRestPose('polaroidFocus'),
  onRestoreView: () => exitCabinRestPose(),
  onSelectPolaroid: (key) => selectCabinPolaroidModel(key),
  playPageFlipSound,
  playCameraShutterSound
});

document.getElementById('btn-cabin-webcam')?.addEventListener('click', () => {
  polaroidStudio.openCameraModal();
});
document.getElementById('btn-cabin-album')?.addEventListener('click', () => {
  polaroidStudio.openAlbumModal();
});
document.getElementById('btn-open-polaroid-album')?.addEventListener('click', () => {
  polaroidStudio.openAlbumModal();
});
document.getElementById('btn-cam-open-album')?.addEventListener('click', () => {
  photoCamera.close();
  polaroidStudio.openAlbumModal();
});
const btnVinylPlay = document.getElementById('btn-cabin-vinyl-play');
const selVinyl = document.getElementById('cabin-vinyl-select');
function syncVinylBtnText(state) {
  if (btnVinylPlay) btnVinylPlay.textContent = state.playing ? '⏸ 暂停唱片' : '▶️ 播放唱片';
}
btnVinylPlay?.addEventListener('click', () => {
  const st = cabinAndPhotos.toggleVinylPlay();
  syncVinylBtnText(st);
  showToast(st.playing ? `🎵 正在播放黑胶：《${st.album.track}》— ${st.album.artist} (${st.album.year})` : '⏸ 黑胶唱臂已归位暂停播放～', 3600);
});
selVinyl?.addEventListener('change', () => {
  const alb = cabinAndPhotos.setVinylAlbum(selVinyl.value);
  playMagicChime();
  showToast(`💿 已换上黑胶唱片：《${alb.title}》— ${alb.artist} (${alb.year})`, 3200);
});
let cabinTableFocused = false;
document.getElementById('btn-cabin-table-focus')?.addEventListener('click', (e) => {
  cabinTableFocused = !cabinTableFocused;
  e.currentTarget.textContent = cabinTableFocused ? '🏠 全屋总览' : '🔎 特写桌面';
  const endPos = cabinTableFocused ? new THREE.Vector3(2.35, 4.35, -172.0) : WORLD_PRESETS.cabin.pos.clone();
  const endTarget = cabinTableFocused ? new THREE.Vector3(4.26, 3.30, -175.74) : WORLD_PRESETS.cabin.target.clone();
  camTransition = { startPos: camera.position.clone(), viaPos: null, endPos, startTarget: controls.target.clone(), endTarget, progress: 0, speed: 2.0 };
  playMagicChime();
});

const hoverCache = new Map();
function getInteractiveRaycastMeshes(worldKey) {
  if (worldKey === 'photoWorld') return [cabinAndPhotos.photoWorld];
  let list = hoverCache.get(worldKey);
  if (!list) {
    list = [];
    const roots = getActiveRaycastTargets();
    for (const r of roots) {
      r.traverse((obj) => {
        if (obj.isMesh && obj.userData?.interact) list.push(obj);
      });
    }
    hoverCache.set(worldKey, list);
  }
  return list;
}

function getHitResult(clientX, clientY, hoverOnly = false) {
  const ndc = clientToNdc(clientX, clientY);
  pointer.x = ndc.x;
  pointer.y = ndc.y;
  raycaster.setFromCamera(pointer, camera);

  const targets = hoverOnly ? getInteractiveRaycastMeshes(currentWorld) : getActiveRaycastTargets();
  const hits = raycaster.intersectObjects(targets, !hoverOnly || currentWorld === 'photoWorld');
  for (const hit of hits) {
    if (hit.object.userData?.interact) {
      return { interact: hit.object.userData.interact, object: hit.object };
    }
  }
  return null;
}

function getHitMeta(clientX, clientY, hoverOnly = false) {
  return getHitResult(clientX, clientY, hoverOnly)?.interact || null;
}

// =========================================================================
// SECRET PARCHMENT SCROLL LETTER UI + TYPOGRAPHY EDITOR + 2s LONG-PRESS
// =========================================================================
const scrollOverlay = document.getElementById('photo-scroll-overlay');
const scrollLetterInput = document.getElementById('scroll-letter-input');
const scrollColorPicker = document.getElementById('scroll-color-picker');
const scrollFontSelect = document.getElementById('scroll-font-select');
const scrollWeightSelect = document.getElementById('scroll-weight-select');
const btnScrollItalic = document.getElementById('btn-scroll-italic');
const btnScrollClose = document.getElementById('btn-scroll-close');
let activeScrollIdx = -1;

function applyScrollStyleToTextarea(st) {
  if (!scrollLetterInput) return;
  const s = st || {};
  scrollLetterInput.style.color = s.color || '#4a2818';
  scrollLetterInput.style.fontFamily = s.fontFamily || "'KaiTi', 'STKaiti', 'BiauKai', serif";
  scrollLetterInput.style.fontWeight = s.fontWeight || '400';
  scrollLetterInput.style.fontStyle = s.italic ? 'italic' : 'normal';
}

function saveScrollLetterEdits() {
  const item = photosData[activeScrollIdx];
  if (!item) return;
  item.letterText = scrollLetterInput.value;
  item.letterStyle = {
    color: scrollColorPicker.value,
    fontFamily: scrollFontSelect.value,
    fontWeight: scrollWeightSelect.value,
    italic: btnScrollItalic.classList.contains('active')
  };
  applyScrollStyleToTextarea(item.letterStyle);
  pwWorld.refreshScrollTexture(item);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(photosData));
  } catch {
    // ignore storage quota
  }
}

function openScrollOverlayForPhoto(idx) {
  const item = photosData[idx];
  if (!item || !scrollOverlay) return;
  activeScrollIdx = idx;
  const st = item.letterStyle || {};
  scrollLetterInput.value =
    item.letterText !== undefined
      ? item.letterText
      : `${item.caption || '圣诞快乐'}\n\n愿这束冬日星光，永远珍藏我们最温暖的回忆 ✦`;
  scrollColorPicker.value = st.color || '#4a2818';
  scrollFontSelect.value = st.fontFamily || "'KaiTi', 'STKaiti', 'BiauKai', serif";
  scrollWeightSelect.value = st.fontWeight || '400';
  btnScrollItalic.classList.toggle('active', Boolean(st.italic));
  applyScrollStyleToTextarea(st);

  scrollOverlay.classList.remove('hidden', 'closing');
}

function hideScrollOverlayAnimated() {
  if (!scrollOverlay || scrollOverlay.classList.contains('hidden')) return;
  scrollOverlay.classList.add('closing');
  setTimeout(() => {
    scrollOverlay.classList.add('hidden');
    scrollOverlay.classList.remove('closing');
  }, 340);
}

if (scrollLetterInput) scrollLetterInput.addEventListener('input', saveScrollLetterEdits);
if (scrollColorPicker) scrollColorPicker.addEventListener('input', saveScrollLetterEdits);
if (scrollFontSelect) scrollFontSelect.addEventListener('change', saveScrollLetterEdits);
if (scrollWeightSelect) scrollWeightSelect.addEventListener('change', saveScrollLetterEdits);
if (btnScrollItalic) {
  btnScrollItalic.addEventListener('click', () => {
    btnScrollItalic.classList.toggle('active');
    saveScrollLetterEdits();
  });
}
if (btnScrollClose) {
  btnScrollClose.addEventListener('click', () => {
    hideScrollOverlayAnimated();
  });
}

// Radial Long-Press Progress Ring:
// - 2.0s on selected 3D photo -> view original full-resolution image
// - 1.0s on unfurled 3D scroll -> open typography & letter editor modal
const lpRing = document.getElementById('longpress-ring');
const lpArc = document.getElementById('lp-arc');
const lpLabel = lpRing ? lpRing.querySelector('.lp-label') : null;
const LP_CIRC = 163.36;
let lpTimerRaf = null;
let lpStartTs = 0;
let lpDurationMs = 2000;
let lpMode = 'photo';
let lpTargetIdx = -1;
let lpStartPos = { x: 0, y: 0 };
let suppressNextClick = false;

function cancelLongPress() {
  if (lpTimerRaf) cancelAnimationFrame(lpTimerRaf);
  lpTimerRaf = null;
  lpTargetIdx = -1;
  if (lpRing) lpRing.classList.add('hidden');
  if (lpArc) lpArc.style.strokeDashoffset = `${LP_CIRC}`;
}

function startLongPressWatch(mode, targetIdx, clientX, clientY) {
  cancelLongPress();
  lpMode = mode;
  lpDurationMs =
    mode === 'restorePureMode'
      ? 650
      : mode === 'fairyLampAll'
        ? 750
        : mode === 'townTreeStar'
          ? 650
          : mode === 'townAirship'
            ? 650
            : mode === 'christmasMailbox'
              ? 650
              : mode === 'scroll'
                ? 1000
                : 2000;
  lpTargetIdx = targetIdx;
  lpStartTs = performance.now();
  lpStartPos = { x: clientX, y: clientY };
  if (lpLabel) {
    lpLabel.textContent =
      mode === 'restorePureMode'
        ? '恢复'
        : mode === 'fairyLampAll'
          ? '全开'
          : mode === 'townTreeStar'
            ? '打字机'
            : mode === 'townAirship'
              ? '登艇'
              : mode === 'christmasMailbox'
                ? '明信片'
                : mode === 'scroll'
                  ? '编辑'
                  : '原图';
  }
  if (lpRing) {
    lpRing.style.left = `${clientX}px`;
    lpRing.style.top = `${clientY}px`;
    lpRing.classList.remove('hidden');
  }
  const tick = () => {
    if (lpTargetIdx < 0) return;
    const elapsedMs = performance.now() - lpStartTs;
    const frac = Math.min(1, elapsedMs / lpDurationMs);
    if (lpArc) lpArc.style.strokeDashoffset = `${LP_CIRC * (1 - frac)}`;
    if (frac >= 1) {
      const idx = lpTargetIdx;
      const doneMode = lpMode;
      cancelLongPress();
      suppressNextClick = true;
      if (doneMode === 'restorePureMode') {
        exitPureViewMode();
      } else if (doneMode === 'fairyLampAll') {
        playMagicChime();
        const msg = townDecor.fairyLampVillage.triggerLampShow();
        showToast(msg, 6500);
      } else if (doneMode === 'townTreeStar') {
        playMagicChime();
        typewriterTown.open();
      } else if (doneMode === 'townAirship') {
        enterAirshipFpv();
      } else if (doneMode === 'christmasMailbox') {
        playMagicChime();
        christmasPostcards.open();
      } else if (doneMode === 'scroll') {
        playScrollUnfurlSound();
        openScrollOverlayForPhoto(idx);
      } else {
        playPhotoFlyInSound();
        openPhotoLightbox(idx);
      }
      return;
    }
    lpTimerRaf = requestAnimationFrame(tick);
  };
  lpTimerRaf = requestAnimationFrame(tick);
}

renderer.domElement.addEventListener('pointerdown', (e) => {
  pointerDownPos = { x: e.clientX, y: e.clientY };
  tooltipEl.classList.add('hidden');
  if (skyStudio.isPainting()) {
    isDraggingCamera = false;
    return;
  }
  if (worldUnlocked && pureViewActive) {
    startLongPressWatch('restorePureMode', 0, e.clientX, e.clientY);
    isDraggingCamera = true;
    return;
  }
  if (photoCamera.isOpen()) {
    isDraggingCamera = photoCamera.isScenicMode();
    return;
  }
  if (worldUnlocked && currentWorld === 'town' && coasterBuilder.isEnabled()) {
    coasterBuilder.handlePointerDown(e);
    isDraggingCamera = true;
    return;
  }
  if (worldUnlocked && currentWorld === 'town' && terrainSculptor.handlePointerDown(e)) {
    isDraggingCamera = false;
    return;
  }
  if (worldUnlocked && sceneBuilder.handlePointerDown(e)) {
    isDraggingCamera = false;
    return;
  }
  // In Town & all outdoor focus presets (e.g. Gingerbread House, Seaside, Carol Stage):
  // long-press streetlamps, Giant Christmas Tree Top Star, Airship, OR the Christmas Mailbox!
  const inTownOutdoor =
    currentWorld === 'town' ||
    currentWorld === 'gingerbread' ||
    currentWorld === 'seaside' ||
    currentWorld === 'carolStage';
  if (
    worldUnlocked &&
    inTownOutdoor &&
    !sceneBuilder.isEnabled() &&
    !terrainSculptor.isEnabled() &&
    !coasterBuilder.isEnabled() &&
    !umbrellaSnow.isOpen() &&
    !skiJumpGame.isOpen() &&
    !underwaterWorld.isOpen() &&
    !typewriterTown.isOpen() &&
    !niceCreamShop.isOpen() &&
    !parisianBakery.isOpen() &&
    !aFrameCabin.isOpen() &&
    !artisanStudio.isOpen() &&
    !manorInterior.isOpen() &&
    !houseDecorator.isOpen() &&
    !cruiseShipWorld.isOpen() &&
    !paddingtonBookshop.isOpen() &&
    !electricCinema.isOpen() &&
    !christmasPostcards.isOpen() &&
    !airshipFpvActive &&
    !coasterFpvActive
  ) {
    const hitMeta = getHitMeta(e.clientX, e.clientY);
    if (hitMeta && (hitMeta.type === 'fairyLamp' || hitMeta.type === 'animalChairlift')) {
      startLongPressWatch('fairyLampAll', hitMeta.lampIndex ?? 0, e.clientX, e.clientY);
    } else if (hitMeta && hitMeta.type === 'townTreeStar') {
      startLongPressWatch('townTreeStar', 0, e.clientX, e.clientY);
    } else if (hitMeta && hitMeta.type === 'townAirship') {
      startLongPressWatch('townAirship', 0, e.clientX, e.clientY);
    } else if (hitMeta && hitMeta.type === 'christmasMailbox') {
      startLongPressWatch('christmasMailbox', 0, e.clientX, e.clientY);
    }
  }
  // In Photo World:
  // - Holding selected 3D photo for 2.0s -> opens full-resolution original image!
  // - Holding unfurled 3D scroll center for 1.0s -> opens typography & letter editor!
  if (worldUnlocked && currentWorld === 'photoWorld' && !sceneBuilder.isEnabled()) {
    const st = pwWorld.getInspectState();
    if (st.mode !== 'orbit') {
      const hitMeta = getHitMeta(e.clientX, e.clientY);
      if (hitMeta && hitMeta.type === 'photoFrame') {
        startLongPressWatch('photo', hitMeta.photoIndex, e.clientX, e.clientY);
      } else if (hitMeta && hitMeta.type === 'scroll3D' && st.mode === 'scrollOpen') {
        startLongPressWatch('scroll', st.idx, e.clientX, e.clientY);
      }
    }
  }
  isDraggingCamera = true;
});
window.addEventListener('pointermove', (e) => {
  if (lpTargetIdx >= 0 && Math.hypot(e.clientX - lpStartPos.x, e.clientY - lpStartPos.y) > 14) {
    cancelLongPress();
  }
  if (coasterBuilder.isEnabled() && currentWorld === 'town') {
    coasterBuilder.handlePointerMove(e);
  }
  if (terrainSculptor.isEnabled() && currentWorld === 'town') {
    terrainSculptor.handlePointerMove(e);
  }
  if (sceneBuilder.isDragging()) {
    sceneBuilder.handlePointerMove(e);
  }
});
window.addEventListener('pointerup', (e) => {
  cancelLongPress();
  if (coasterBuilder.isEnabled() && currentWorld === 'town') {
    coasterBuilder.handlePointerUp(e);
  }
  if (terrainSculptor.isSculpting()) {
    terrainSculptor.handlePointerUp();
  }
  if (sceneBuilder.isDragging()) {
    sceneBuilder.handlePointerUp();
  }
  isDraggingCamera = false;
});

const lastCamPosForHover = new THREE.Vector3();
let cameraIsMoving = false;

renderer.domElement.addEventListener('pointermove', (e) => {
  if (!worldUnlocked || isDraggingCamera || cameraIsMoving || e.buttons !== 0 || sceneBuilder.isEnabled()) return;
  const now = performance.now();
  if (now - lastHoverCheck < 150) return;
  lastHoverCheck = now;
  const meta = getHitMeta(e.clientX, e.clientY, true);
  if (meta && meta.label) {
    renderer.domElement.style.cursor = 'pointer';
    tooltipEl.textContent = meta.label;
    tooltipEl.style.left = `${e.clientX}px`;
    tooltipEl.style.top = `${e.clientY}px`;
    tooltipEl.classList.remove('hidden');
  } else {
    renderer.domElement.style.cursor = 'grab';
    tooltipEl.classList.add('hidden');
  }
});

renderer.domElement.addEventListener('click', (e) => {
  if (
    !worldUnlocked ||
    pureViewActive ||
    skyStudio.isPainting() ||
    photoCamera.isOpen() ||
    polaroidStudio.isOpen() ||
    sceneBuilder.isEnabled() ||
    umbrellaSnow.isOpen() ||
    skiJumpGame.isOpen() ||
    underwaterWorld.isOpen() ||
    typewriterTown.isOpen() ||
    niceCreamShop.isOpen() ||
    parisianBakery.isOpen() ||
    aFrameCabin.isOpen() ||
    manorInterior.isOpen() ||
    houseDecorator.isOpen() ||
    cruiseShipWorld.isOpen() ||
    artisanStudio.isOpen() ||
    polaroidStudio.isOpen() ||
    paddingtonBookshop.isOpen() ||
    electricCinema.isOpen() ||
    christmasPostcards.isOpen() ||
    coasterFpvActive
  ) {
    return;
  }
  if (suppressNextClick) {
    suppressNextClick = false;
    return;
  }
  const dist = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (dist > 6) return;

  const meta = getHitMeta(e.clientX, e.clientY);
  if (!meta) {
    // Clicking empty background space in Photo World returns the inspected photo back to the Christmas Tree!
    if (currentWorld === 'photoWorld') {
      const st = pwWorld.getInspectState();
      if (st.mode !== 'orbit') {
        if (st.mode === 'scrollOpen' || st.mode === 'scrollOpening') {
          playScrollCloseSound();
          hideScrollOverlayAnimated();
        }
        playPhotoReturnSound();
        pwWorld.returnPhotoToTree();
      }
    }
    return;
  }

  switch (meta.type) {
    case 'gingerbreadDoor':
      if (!gingerbreadHouse.state.doorOpen) {
        showToast('🍪 提示：请【双击】姜饼屋大门，三个小姜饼人就会排成一排出来向你打招呼哦！');
      } else {
        showToast('🍪 提示：再【双击】一下大门，三个小姜饼人就会排队回去～');
      }
      break;
    case 'gingerbreadGreeter':
      gingerbreadHouse.waveNow(handleGingerGreeting);
      break;
    case 'giftBox': {
      playGiftUnwrapSound();
      treeAndGifts.openGift(meta.giftId);
      if (meta.giftId === 'snowGlobe') {
        showToast('🔮 拆出魔法水晶球啦！再【双击】水晶球两下就能放大进入雪夜驯鹿世界！', 4800);
      } else if (meta.giftId === 'stockings') {
        showToast('🧦 拆出了一双暖暖的针织圣诞袜！里面还藏着拐杖糖呢～', 4200);
      } else if (meta.giftId === 'gingerRack') {
        showToast('🍪 拆出了一个小姜饼人挂架！四只小姜饼人正轻轻晃动着～', 4200);
      }
      break;
    }
    case 'snowGlobe':
      showToast('🔮 提示：【双击两下】水晶球，进入里面的雪夜驯鹿世界！');
      break;
    case 'santaSleigh': {
      const count = treeAndGifts.dropGiftFromSleigh();
      showToast(`🎁 圣诞老人从雪橇抛下了一个小礼盒！雪地上当前共有 ${count} / 10 个礼盒`);
      break;
    }
    case 'snowGlobeStar':
      showToast('⭐ 提示：【双击两下】树顶星星，过去、现在、未来之灵就会出来演故事！');
      break;
    case 'snowGlobeTreeBody':
      showToast('🚂 提示：【双击两下】圣诞树树体，就会打开树干隐藏小门放出童话小火车哦！');
      break;
    case 'carolBook':
      enterWorld('carolStage');
      launchBookStagePlay();
      break;
    case 'carolCharacter':
      openCarolBioModal(meta.characterId);
      break;
    case 'cozyCabin':
      showToast('🏡 两种进入方式：【双击大门】直接推门进屋，或【双击屋顶大烟囱】跟随圣诞老人一起钻进大空间！', 4800);
      break;
    case 'cozyCabinDoor':
      showToast('🚪 提示：【双击两下】温暖小屋大门，直接推门进入宽敞的大空间客厅！', 4200);
      break;
    case 'cozyCabinChimney':
      showToast('🎅 提示：【双击两下】屋顶大烟囱，跟随圣诞老人一起跳进烟囱进入温暖小屋！', 4200);
      break;
    case 'cabinTree':
      enterWorld('photoWorld');
      showToast('🖼️ 已进入圣诞树照片小世界！点击任意照片或右下角「自定义照片」上传你的图片～', 4800);
      break;
    case 'photoFrame': {
      const st = pwWorld.getInspectState();
      if (st.mode === 'orbit' || st.idx !== meta.photoIndex) {
        // Step 1: Fly 3D photo straight to center of camera (floating gently, ZERO text box!)
        hideScrollOverlayAnimated();
        playPhotoFlyInSound();
        pwWorld.inspectPhoto(meta.photoIndex, camera);
      }
      break;
    }
    case 'scroll3DClose': {
      // Click top-right 3D ✕ medallion -> roll scroll back up, re-tie crimson ribbon & re-center photo
      playScrollCloseSound();
      hideScrollOverlayAnimated();
      pwWorld.closeScrollLetter();
      break;
    }
    case 'scroll3D': {
      showToast('🖋️ 长按卷轴中心 1 秒即可打开文字排版编辑器，点击右上角 ✕ 收起卷轴～', 3200);
      break;
    }
    case 'nutcrackerBand': {
      if (townDecor.paradeState.active) {
        showToast('🎺 胡桃夹子乐队正在绕镇巡游演奏中，请欣赏他们的圣诞进行曲～');
        break;
      }
      const dur = marchingBandAudio.playParadeMedley() || PARADE_DURATION_SEC;
      townDecor.startParade(dur, () => {
        showToast('🎵 曲终归位！胡桃夹子乐队完成了绕镇圣诞巡游演奏～');
      });
      showToast('🥁 胡桃夹子四人乐队开始列队绕镇游行并演奏《铃儿响叮当》圣诞组曲！', 5200);
      break;
    }
    case 'clockTowerChime':
      if (europeanStreet.triggerClockChime()) {
        playClockTowerChime();
        showToast('🕰️ 铛——中央斜钟楼报点啦！顶层双开门缓缓打开，小男孩和小女孩正推着烘焙桌出来一起做姜饼人呢！', 5600);
      } else {
        showToast('🕰️ 中央斜钟楼正在报点演出中，等本次报点结束关门后才可以再次触发哦～', 2800);
      }
      break;
    case 'gothicChurchChime':
      if (europeanStreet.triggerGothicChurchChime()) {
        playClockTowerChime();
        showToast('⛪ 铛——右侧高大钟楼教堂报点啦！绿铜双门打开，小男孩和小女孩正出来一起搭建姜饼屋呢！', 5600);
      } else {
        showToast('⛪ 钟楼教堂正在报点搭建姜饼屋中，等本次报点结束关门后才可以再次触发哦～', 2800);
      }
      break;
    case 'animalChairlift': {
      playMagicChime();
      const msg = townDecor.fairyLampVillage.triggerSingleLamp(meta.lampIndex ?? 2);
      showToast(msg, 6500);
      break;
    }
    case 'fairyLamp':
      showToast('🏮 【双击】这一盏路灯单独唤醒它里面的小动物；【长按】任意路灯可让全部小动物一起出来开派对！', 4600);
      break;
    case 'townChristmasTree':
      showToast('🎄 提示：【双击】大圣诞树打开「圣诞小镇剪影伞」；【长按顶星】用打字机敲出亮灯夜城！', 4800);
      break;
    case 'townTreeStar':
      showToast('⭐ 提示：【长按】这颗圣诞树顶星，用打字机敲出一座亮灯倒影的圣诞夜城！', 4800);
      break;
    case 'skiMountain':
      showToast('⛷️ 【双击】月亮前的雪山或山后滑雪跳台，立刻进入第一人称 3D「跳台滑雪」挑战房间排名！', 4800);
      break;
    case 'underwaterSea':
      showToast('🐠 【双击】这片大海（或点击顶部「🐠 海底小世界」），潜入海底穿过珊瑚拱门！', 4800);
      break;
    case 'cruiseShip':
      showToast('🛳️ 【双击】星海梦幻号豪华游轮（或点击顶栏「🛳️ 海上邮轮」），体验红黄/螺旋滑梯、珍珠贝壳、水吧小店、弧形海底舱、快艇追海豚与潜水艇！', 4800);
      break;
    case 'cruiseSpeedboat':
      showToast('🚤 【双击】豪华快艇，出海驾驶追逐跃海海豚群！', 4200);
      break;
    case 'cruiseSubmarine':
      showToast('🫧 【双击】透明球舱潜水艇，下潜探索深海珊瑚礁与海洋动物！', 4200);
      break;
    case 'niceCreamShop':
      showToast('🍦 【双击】温暖小屋旁的「NICE CREAM」冰淇淋车，进店体验老爹冰淇淋店制作玩法！', 4800);
      break;
    case 'parisianBakery':
      playMagicChime();
      showToast('🥐 【双击】巴黎烘焙坊建筑（或点顶栏「🥐 面包房」），进店搅拌塑形烘焙甜品并做拉花拿铁！', 4800);
      break;
    case 'artisanCulinary':
      playMagicChime();
      showToast(meta.message || '🍰 【双击】进店体验名店甜品/下午茶/咖啡/冰淇淋 3D 真实制作工坊！', 4800);
      break;
    case 'aFrameCabin':
      playMagicChime();
      showToast('⛺ 【双击】圣诞三角木屋（或点顶栏「⛺ 三角木屋」），进入两层复古微缩木屋内部！', 4800);
      break;
    case 'baroqueManor':
      playMagicChime();
      showToast('🏰 【双击】巴洛克贵族庄园（或点顶栏「🏰 贵族庄园」），步入两层英式老壁炉客厅！点击喷泉两侧花圃可种草莓与玫瑰～', 4800);
      break;
    case 'manorGardenPlot': {
      const res = townDecor.baroqueManor?.interactPlot?.(meta.side, meta.plotIdx);
      syncManorGardenBar();
      manorGardenBar?.classList.remove('hidden');
      playMagicChime();
      if (res?.msg) showToast(res.msg, 3400);
      break;
    }
    case 'townAirship':
      showToast('🎈 奇幻飞艇：【双击】切换绯红/暖光两种造型；【长按】登艇以第一视角操控摇杆俯瞰小镇！', 5000);
      break;
    case 'christmasMailbox':
      playMagicChime();
      showToast('📮 【双击】邮筒会咔嗒吐出一封火漆圣诞来信；【长按】可打开「3D 圣诞明信片工坊」！', 5000);
      break;
    case 'spitLetter':
      playMagicChime();
      christmasPostcards.open();
      break;
    case 'cabinPolaroidShutter':
      cabinAndPhotos.pressPolaroidShutterAnim?.();
      playMagicChime();
      polaroidStudio.openCameraModal();
      break;
    case 'cabinPhotoAlbum':
      playPageFlipSound();
      polaroidStudio.openAlbumModal();
      break;
    case 'cabinPolaroid':
      showToast('📸 点宝丽来红色快门（或双击机身）开启拍照！每盒 9 张：第 1 张随机黑遮光片 + 8 张相纸～', 4600);
      break;
    case 'cabinBed':
      showToast('🛏️ 【双击】蓝白条纹床，即可第一视角躺下仰望吊灯与壁炉暖火！', 4200);
      break;
    case 'cabinSofa':
      showToast('☁️ 【双击】云朵绒布沙发，即可第一视角坐上去欣赏旋转木马、黑胶与圣诞树！', 4200);
      break;
    case 'cabinTurntable': {
      const st = cabinAndPhotos.toggleVinylPlay();
      syncVinylBtnText(st);
      showToast(st.playing ? `🎵 正在播放黑胶：《${st.album.track}》— ${st.album.artist}` : '⏸ 黑胶唱臂已归位暂停播放～', 3400);
      break;
    }
    case 'decorToast':
      showToast(meta.message);
      break;
    default:
      break;
  }
});

let lastTapTime = 0;
let lastTapPos = { x: 0, y: 0 };

function handleDoubleAction(clientX, clientY) {
  if (
    !worldUnlocked ||
    umbrellaSnow.isOpen() ||
    skiJumpGame.isOpen() ||
    underwaterWorld.isOpen() ||
    typewriterTown.isOpen() ||
    niceCreamShop.isOpen() ||
    parisianBakery.isOpen() ||
    aFrameCabin.isOpen() ||
    manorInterior.isOpen() ||
    houseDecorator.isOpen() ||
    cruiseShipWorld.isOpen() ||
    artisanStudio.isOpen() ||
    polaroidStudio.isOpen()
  ) {
    return;
  }
  const meta = getHitMeta(clientX, clientY);

  if (currentWorld === 'snowGlobe') {
    if (meta && meta.type === 'snowGlobeStar') {
      launchSnowGlobeStarPlay();
      return;
    }
    if (meta && meta.type === 'snowGlobeTreeBody') {
      treeAndGifts.launchSnowGlobeTrain(() => {
        showToast('⭐ 呜呜——五节童话圣诞小火车已成功驶入树顶星星里面啦！');
      });
      showToast('🚂 树干隐藏小门开启！童话圣诞小火车正沿金色星光轨道盘旋驶向树顶星星～', 5200);
      return;
    }
    enterWorld('town');
    showToast('✨ 已退出水晶球世界，回到圣诞小镇！');
    return;
  }

  // 3rd double-click anywhere while riding a carousel cleanly exits First-Person Ride!
  if (carouselFpvActive === 'town' && currentWorld === 'town') {
    townDecor.townCarousel.cycleStage();
    carouselFpvActive = null;
    playMagicChime();
    flyCameraTo(_carouselSavedCamPos, _carouselSavedTarget, 1.35);
    showToast('🎠 已退出旋转木马第一视角，欢迎随时再来乘坐～');
    return;
  }
  if (carouselFpvActive === 'cabin' && currentWorld === 'cabin') {
    cabinAndPhotos.cabinCarousel.cycleStage();
    carouselFpvActive = null;
    playMagicChime();
    flyCameraTo(_carouselSavedCamPos, _carouselSavedTarget, 1.35);
    showToast('🎠 已退出迷你旋转木马第一视角，回到温暖小屋～');
    return;
  }

  if (!meta) return;

  if (meta.type === 'townChristmasTree') {
    playMagicChime();
    umbrellaSnow.open();
    return;
  }

  if (meta.type === 'skiMountain') {
    playMagicChime();
    skiJumpGame.open();
    return;
  }

  if (meta.type === 'underwaterSea') {
    playMagicChime();
    underwaterWorld.open();
    return;
  }
  if (meta.type === 'cabinPolaroidShutter' || meta.type === 'cabinPolaroid') {
    cabinAndPhotos.pressPolaroidShutterAnim?.();
    playMagicChime();
    polaroidStudio.openCameraModal();
    return;
  }
  if (meta.type === 'cabinPhotoAlbum') {
    playPageFlipSound();
    polaroidStudio.openAlbumModal();
    return;
  }
  if (meta.type === 'cabinBed') {
    playMagicChime();
    if (cabinRestPose === 'bed') exitCabinRestPose();
    else enterCabinRestPose('bed');
    return;
  }
  if (meta.type === 'cabinSofa') {
    playMagicChime();
    if (cabinRestPose === 'sofa') exitCabinRestPose();
    else enterCabinRestPose('sofa');
    return;
  }
  if (meta.type === 'cabinTurntable') {
    const st = cabinAndPhotos.toggleVinylPlay();
    syncVinylBtnText(st);
    showToast(st.playing ? `🎵 正在播放黑胶：《${st.album.track}》— ${st.album.artist}` : '⏸ 黑胶唱臂已归位暂停播放～', 3400);
    return;
  }
  if (meta.type === 'cruiseShip') {
    playMagicChime();
    cruiseShipWorld.open('overview');
    return;
  }
  if (meta.type === 'cruiseSpeedboat') {
    playMagicChime();
    cruiseShipWorld.open('speedboat');
    return;
  }
  if (meta.type === 'cruiseSubmarine') {
    playMagicChime();
    cruiseShipWorld.open('submarine');
    return;
  }

  if (meta.type === 'niceCreamShop') {
    playMagicChime();
    niceCreamShop.open();
    return;
  }

  if (meta.type === 'parisianBakery') {
    playMagicChime();
    parisianBakery.open();
    return;
  }

  if (meta.type === 'artisanCulinary') {
    playMagicChime();
    artisanStudio.open(meta.venue || 'patisserie', meta.houseKeyword || null);
    return;
  }

  if (meta.type === 'aFrameCabin') {
    playMagicChime();
    aFrameCabin.open();
    return;
  }

  if (meta.type === 'manorGardenPlot') {
    const res = townDecor.baroqueManor?.interactPlot?.(meta.side, meta.plotIdx);
    syncManorGardenBar();
    manorGardenBar?.classList.remove('hidden');
    playMagicChime();
    if (res?.msg) showToast(res.msg, 3400);
    return;
  }

  if (meta.type === 'baroqueManor') {
    playMagicChime();
    manorGardenBar?.classList.add('hidden');
    manorInterior.open();
    return;
  }

  if (meta.type === 'paddingtonBookshop') {
    playMagicChime();
    paddingtonBookshop.open();
    return;
  }

  if (meta.type === 'electricCinema') {
    playMagicChime();
    electricCinema.open();
    return;
  }

  if (meta.type === 'decorToast' && houseDecorator.openHouseByKeyword(meta.message || meta.label || '')) {
    return;
  }

  if (meta.type === 'christmasMailbox') {
    playPageFlipSound();
    playMagicChime();
    const msg =
      meta.mailboxId === 'town'
        ? townDecor.redMailbox.spitLetter()
        : gingerbreadHouse.mailbox.spitLetter();
    showToast(msg, 4800);
    return;
  }

  if (meta.type === 'christmasCoaster') {
    playMagicChime();
    if (coasterFpvActive) {
      exitCoasterFpv();
    } else {
      enterCoasterFpv();
    }
    return;
  }

  if (meta.type === 'townAirship') {
    const lbl = townDecor.townAirship.toggleStyle();
    syncAirshipStyleBtn();
    playMagicChime();
    showToast(`🎈 飞艇已切换造型：${lbl}（长按飞艇或点顶部「🎈 坐飞艇」可第一视角驾驶哦！）`, 4500);
    return;
  }

  if (meta.type === 'santaMoonSleigh') {
    playSantaReindeerHoHoHo();
    townDecor.alpineBackdrop.triggerSleighGreet();
    showToast('🦌 驯鹿发出欢快鸣叫！🎅 圣诞老人乘雪橇掠过圆月大笑：“吼——吼——吼—— Merry Christmas!”', 5600);
    return;
  }

  if (meta.type === 'fairyLamp' || meta.type === 'animalChairlift') {
    playMagicChime();
    const msg = townDecor.fairyLampVillage.triggerSingleLamp(meta.lampIndex ?? 0);
    showToast(msg, 6500);
    return;
  }

  if (meta.type === 'townCarousel') {
    const st = townDecor.townCarousel.cycleStage();
    playMagicChime();
    if (st === 1) {
      showToast('🎠 旋转木马欢快转起来啦！圣诞老人和姜饼人已经骑上木马玩耍，再次双击即可第一视角坐上去！', 5200);
    } else if (st === 2) {
      _carouselSavedCamPos.copy(camera.position);
      _carouselSavedTarget.copy(controls.target);
      camTransition = null;
      carouselFpvActive = 'town';
      showToast('🎠 已坐上小镇旋转木马（第一视角）！再次双击任意处即可退出～', 5200);
    } else {
      carouselFpvActive = null;
      flyCameraTo(_carouselSavedCamPos, _carouselSavedTarget, 1.35);
      showToast('🎠 已退出旋转木马第一视角！');
    }
    return;
  }

  if (meta.type === 'cabinCarousel') {
    const st = cabinAndPhotos.cabinCarousel.cycleStage();
    playMagicChime();
    if (st === 1) {
      showToast('🎠 温暖小屋迷你旋转木马转起来啦！小松鼠、小熊、小兔子和姜饼人来玩了，再次双击即可第一视角坐上去！', 5200);
    } else if (st === 2) {
      _carouselSavedCamPos.copy(camera.position);
      _carouselSavedTarget.copy(controls.target);
      camTransition = null;
      carouselFpvActive = 'cabin';
      showToast('🎠 已坐上迷你旋转木马（第一视角）！再次双击任意处即可退出～', 5200);
    } else {
      carouselFpvActive = null;
      flyCameraTo(_carouselSavedCamPos, _carouselSavedTarget, 1.35);
      showToast('🎠 已退出迷你旋转木马第一视角！');
    }
    return;
  }

  if (currentWorld === 'photoWorld' && meta.type === 'photoFrame') {
    const st = pwWorld.getInspectState();
    if (st.mode === 'center' && st.idx === meta.photoIndex) {
      playGoldenBurstSound();
      playScrollUnfurlSound();
      pwWorld.openScrollLetter();
    }
    return;
  }

  if (meta.type === 'gingerbreadDoor') {
    playDoorOpenSound();
    gingerbreadHouse.toggleDoorAndGreet(handleGingerGreeting);
  } else if (meta.type === 'cozyCabinChimney') {
    enterCabinViaChimneyWithSanta();
  } else if (meta.type === 'cozyCabinDoor' || meta.type === 'cozyCabin') {
    enterCabinViaDoor();
  } else if (meta.type === 'snowGlobe' || (meta.type === 'giftBox' && meta.giftId === 'snowGlobe')) {
    treeAndGifts.openGift('snowGlobe');
    enterWorld('snowGlobe');
    showToast('❄️ 欢迎进入水晶球世界！点雪橇掉礼盒，双击树顶星星看三灵演故事，双击别处退出～', 5600);
  }
}

let lastDoubleFireTs = 0;

function fireDoubleActionOnce(clientX, clientY) {
  if (pureViewActive || skyStudio.isPainting() || photoCamera.isOpen() || paddingtonBookshop.isOpen() || electricCinema.isOpen() || christmasPostcards.isOpen() || coasterFpvActive) return;
  const now = Date.now();
  if (now - lastDoubleFireTs < 300) return;
  lastDoubleFireTs = now;
  handleDoubleAction(clientX, clientY);
}

renderer.domElement.addEventListener('pointerup', (e) => {
  if (!worldUnlocked || sceneBuilder.isEnabled() || terrainSculptor.isSculpting()) return;
  if (e.button !== undefined && e.button !== 0) return;
  const distDown = Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y);
  if (distDown > 14) return;
  const now = Date.now();
  const distPrev = Math.hypot(e.clientX - lastTapPos.x, e.clientY - lastTapPos.y);
  if (now - lastTapTime < 480 && distPrev < 36) {
    lastTapTime = 0;
    fireDoubleActionOnce(e.clientX, e.clientY);
  } else {
    lastTapTime = now;
    lastTapPos = { x: e.clientX, y: e.clientY };
  }
});

renderer.domElement.addEventListener('dblclick', (e) => {
  if (sceneBuilder.isEnabled()) return;
  fireDoubleActionOnce(e.clientX, e.clientY);
});

// =========================================================================
// RESIZE & ANIMATION LOOP
// =========================================================================
function handleViewportResize() {
  // If user physically rotated phone into landscape, turn off CSS forced rotation cleanly!
  if (forcedLandscapeActive && window.innerWidth > window.innerHeight) {
    forcedLandscapeActive = false;
    document.documentElement.classList.remove('forced-landscape-root');
    document.body.classList.remove('forced-landscape-mode');
  }
  const sz = getLogicalViewportSize();
  camera.aspect = sz.width / sz.height;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(getOptimalPixelRatio());
  renderer.setSize(sz.width, sz.height);
  skiJumpGame.resize();
  underwaterWorld.resize();
  cruiseShipWorld.resize();
  niceCreamShop.resize();
  parisianBakery.resize();
  aFrameCabin.resize();
  manorInterior.resize();
  artisanStudio.resize();
  houseDecorator.resize();
  paddingtonBookshop.resize();
  electricCinema.resize();
  christmasPostcards.resize();
  if (composer) {
    composer.setSize(sz.width, sz.height);
    if (bloomPass) {
      bloomPass.setSize(
        Math.max(1, Math.floor(sz.width * 0.5)),
        Math.max(1, Math.floor(sz.height * 0.5))
      );
    }
  }
}

window.addEventListener('resize', handleViewportResize);
window.addEventListener('orientationchange', () => {
  setTimeout(handleViewportResize, 120);
});

const clock = new THREE.Clock();
let lastShadowRefreshTs = 0;

// Zero-Jitter Integer VSync Divider:
// Measures native monitor rAF rate during the first 24 ticks.
// - 60Hz/75Hz/90Hz -> stride = 1 (NEVER drops a frame, ZERO VSync beat jitter!)
// - 120Hz/144Hz    -> stride = 2 (exact locked 60-72fps)
// - 240Hz          -> stride = 4 (exact locked 60.000fps, 75% less laptop GPU load!)
let vsyncStride = 1;
let vsyncSampleCount = 0;
let vsyncIntervalSum = 0;
let lastRafRawTs = 0;
let rafTickCounter = 0;

document.addEventListener('visibilitychange', () => {
  if (!document.hidden) {
    clock.getDelta();
    lastRafRawTs = 0;
  }
});

function animate(nowTs) {
  requestAnimationFrame(animate);
  // Pause WebGL rendering when browser tab is hidden to prevent thermal throttling & battery drain
  if (document.hidden) {
    lastRafRawTs = 0;
    return;
  }

  const ts = nowTs || performance.now();
  if (lastRafRawTs > 0 && vsyncSampleCount < 24) {
    const gap = ts - lastRafRawTs;
    if (gap > 2 && gap < 30) {
      vsyncIntervalSum += gap;
      vsyncSampleCount += 1;
      if (vsyncSampleCount === 24) {
        const avgRafMs = vsyncIntervalSum / 24;
        if (avgRafMs < 5.2) vsyncStride = 4; // 240Hz -> exact 60fps
        else if (avgRafMs < 7.2) vsyncStride = 3; // 165Hz -> exact 55fps
        else if (avgRafMs < 10.2) vsyncStride = 2; // 120Hz/144Hz -> exact 60-72fps
        else vsyncStride = 1; // 60Hz/75Hz/90Hz -> native 1:1
      }
    }
  }
  lastRafRawTs = ts;

  rafTickCounter += 1;
  if (vsyncStride > 1 && rafTickCounter % vsyncStride !== 0) {
    return;
  }

  const dt = Math.min(clock.getDelta(), 0.05);
  const elapsed = clock.getElapsedTime();

  // Render dedicated 3D subworlds cleanly using the shared WebGLRenderer when open!
  if (skiJumpGame.isOpen()) {
    skiJumpGame.render(renderer, dt, elapsed);
    return;
  }
  if (underwaterWorld.isOpen()) {
    underwaterWorld.render(renderer, dt, elapsed);
    return;
  }
  if (cruiseShipWorld.isOpen()) {
    cruiseShipWorld.render(renderer, dt, elapsed);
    return;
  }
  if (niceCreamShop.isOpen()) {
    niceCreamShop.render(renderer, dt, elapsed);
    return;
  }
  if (parisianBakery.isOpen()) {
    parisianBakery.render(renderer, dt, elapsed);
    return;
  }
  if (artisanStudio.isOpen()) {
    artisanStudio.render(renderer, dt, elapsed);
    return;
  }
  if (aFrameCabin.isOpen()) {
    aFrameCabin.render(renderer, dt, elapsed);
    return;
  }
  if (manorInterior.isOpen()) {
    manorInterior.render(renderer, dt, elapsed);
    return;
  }
  if (houseDecorator.isOpen()) {
    houseDecorator.render(renderer, dt, elapsed);
    return;
  }
  if (paddingtonBookshop.isOpen()) {
    paddingtonBookshop.render(renderer, dt, elapsed);
    return;
  }
  if (electricCinema.isOpen()) {
    electricCinema.render(renderer, dt, elapsed);
    return;
  }
  if (christmasPostcards.isOpen()) {
    christmasPostcards.render(renderer, dt, elapsed);
    return;
  }

  // Track whether camera is currently orbiting/damping so hover raycasting stays 0ms during motion
  cameraIsMoving = camera.position.distanceToSquared(lastCamPosForHover) > 1e-6;
  lastCamPosForHover.copy(camera.position);

  // Refresh static-baked shadow map at 10Hz ONLY when a moving shadow-casting hero animation is active!
  if (renderer.shadowMap.enabled && ts - lastShadowRefreshTs > 100) {
    const hasMovingShadows =
      townDecor.paradeState.active ||
      townDecor.fairyLampVillage.showState.active ||
      gingerbreadHouse.state.doorOpen ||
      sceneBuilder.isDragging() ||
      thirdPerson.isActive();
    if (hasMovingShadows) {
      renderer.shadowMap.needsUpdate = true;
      lastShadowRefreshTs = ts;
    }
  }

  // Smooth camera transition between worlds (supports curved doorway fly-through via `viaPos`!)
  if (camTransition) {
    const spd = camTransition.speed || 1.45;
    camTransition.progress = Math.min(1, camTransition.progress + dt * spd);
    const t = camTransition.progress;
    const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    if (camTransition.viaPos) {
      const inv = 1 - ease;
      camera.position
        .copy(camTransition.startPos)
        .multiplyScalar(inv * inv)
        .addScaledVector(camTransition.viaPos, 2 * inv * ease)
        .addScaledVector(camTransition.endPos, ease * ease);
    } else {
      camera.position.lerpVectors(camTransition.startPos, camTransition.endPos, ease);
    }
    controls.target.lerpVectors(camTransition.startTarget, camTransition.endTarget, ease);
    if (t >= 1) camTransition = null;
  }

  const tpActive = thirdPerson.isActive();
  const anyFpv = trainFpvActive || airshipFpvActive || coasterFpvActive || Boolean(carouselFpvActive);
  controls.enabled =
    worldUnlocked &&
    !magicActive &&
    !umbrellaSnow.isOpen() &&
    !skiJumpGame.isOpen() &&
    !underwaterWorld.isOpen() &&
    !typewriterTown.isOpen() &&
    !niceCreamShop.isOpen() &&
    !parisianBakery.isOpen() &&
    !aFrameCabin.isOpen() &&
    !artisanStudio.isOpen() &&
    !manorInterior.isOpen() &&
    !houseDecorator.isOpen() &&
    !cruiseShipWorld.isOpen() &&
    !paddingtonBookshop.isOpen() &&
    !electricCinema.isOpen() &&
    !christmasPostcards.isOpen() &&
    !polaroidStudio.isOpen() &&
    !geoRippleStudio.isOpen() &&
    !sceneBuilder.isDragging() &&
    !terrainSculptor.isSculpting() &&
    !skyStudio.isPainting() &&
    !forcedLandscapeActive &&
    !photoCamera.isSelfieMode() &&
    !tpActive &&
    !anyFpv;
  if (!tpActive && !anyFpv && !photoCamera.isSelfieMode() && !forcedLandscapeActive) {
    controls.update();
  }
  photoCamera.update(elapsed);

  // In Cozy Cabin Immersive Mode, clamp camera & target strictly inside the 4 walls, floor & ceiling!
  if (!tpActive && !anyFpv && currentWorld === 'cabin' && cabinCameraMode === 'immersive' && !camTransition) {
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, -8.4, 8.4);
    camera.position.y = THREE.MathUtils.clamp(camera.position.y, 1.8, 9.4);
    camera.position.z = THREE.MathUtils.clamp(camera.position.z, -185.6, -171.9);
    controls.target.x = THREE.MathUtils.clamp(controls.target.x, -7.8, 7.8);
    controls.target.y = THREE.MathUtils.clamp(controls.target.y, 1.6, 8.8);
    controls.target.z = THREE.MathUtils.clamp(controls.target.z, -185.2, -172.3);
  }

  if (carouselFpvActive === 'town' && currentWorld === 'town') {
    if (townDecor.townCarousel.getFirstPersonCameraPose(_carouselFpPos, _carouselFpLook)) {
      camera.position.lerp(_carouselFpPos, Math.min(1, dt * 10));
      controls.target.lerp(_carouselFpLook, Math.min(1, dt * 10));
      camera.lookAt(controls.target);
    }
  } else if (carouselFpvActive === 'cabin' && currentWorld === 'cabin') {
    if (cabinAndPhotos.cabinCarousel.getFirstPersonCameraPose(_carouselFpPos, _carouselFpLook)) {
      camera.position.lerp(_carouselFpPos, Math.min(1, dt * 10));
      controls.target.lerp(_carouselFpLook, Math.min(1, dt * 10));
      camera.lookAt(controls.target);
    }
  } else if (trainFpvActive && currentWorld === 'snowGlobe') {
    if (treeAndGifts.getTrainCabCameraPose(_trainCabPos, _trainCabLook)) {
      camera.position.lerp(_trainCabPos, Math.min(1, dt * 16));
      controls.target.lerp(_trainCabLook, Math.min(1, dt * 16));
      camera.lookAt(controls.target);
    }
  } else if (coasterFpvActive) {
    if (townDecor.christmasCoaster?.getFirstPersonCameraPose(_coasterFpPos, _coasterFpLook, coasterLookYaw, coasterLookPitch, _coasterFpUp)) {
      camera.position.copy(_coasterFpPos);
      camera.up.lerp(_coasterFpUp, Math.min(1, dt * 16)).normalize();
      controls.target.copy(_coasterFpLook);
      camera.lookAt(controls.target);
    }
  } else if (airshipFpvActive) {
    let mx = airshipJoy.active ? airshipJoy.x : 0;
    let my = airshipJoy.active ? airshipJoy.y : 0;
    if (airshipKeys.has('KeyA') || airshipKeys.has('ArrowLeft')) mx -= 1;
    if (airshipKeys.has('KeyD') || airshipKeys.has('ArrowRight')) mx += 1;
    if (airshipKeys.has('KeyW') || airshipKeys.has('ArrowUp')) my += 1;
    if (airshipKeys.has('KeyS') || airshipKeys.has('ArrowDown')) my -= 1;
    let mv = 0;
    if (airshipHoldUp || airshipKeys.has('Space') || airshipKeys.has('KeyE')) mv += 1;
    if (airshipHoldDown || airshipKeys.has('ShiftLeft') || airshipKeys.has('KeyQ')) mv -= 1;
    townDecor.townAirship.setPilotInput({ moveX: mx, moveY: my, vert: mv });
    if (townDecor.townAirship.getFirstPersonCameraPose(_airshipFpPos, _airshipFpLook, airshipLookYaw, airshipLookPitch)) {
      camera.position.lerp(_airshipFpPos, Math.min(1, dt * 12));
      controls.target.lerp(_airshipFpLook, Math.min(1, dt * 12));
      camera.lookAt(controls.target);
    }
  } else if (tpActive) {
    thirdPerson.update(dt, elapsed);
  }
  sceneBuilder.update(dt, elapsed);
  terrainSculptor.update(dt, elapsed);

  // Feed live MP3 FFT bass energy into 圣诞树 2.0 particles!
  if (pwAnalyser && pwFreqBuf && pwAudioEl && !pwAudioEl.paused) {
    pwAnalyser.getByteFrequencyData(pwFreqBuf);
    let sum = 0;
    for (let i = 0; i < 15; i++) sum += pwFreqBuf[i];
    pwWorld.setBeat(sum / (15 * 255));
  }

  // Update Magic Canvas firework burst particles
  if (magicFireworks.length > 0) {
    magicCtx.clearRect(0, 0, magicCanvas.width, magicCanvas.height);
    let alive = 0;
    for (const p of magicFireworks) {
      if (p.life <= 0) continue;
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.16;
      p.life -= 0.018;
      if (p.life > 0) {
        alive += 1;
        magicCtx.globalAlpha = p.life;
        magicCtx.fillStyle = p.color;
        magicCtx.shadowColor = p.color;
        magicCtx.shadowBlur = 12;
        magicCtx.beginPath();
        magicCtx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        magicCtx.fill();
      }
    }
    magicCtx.globalAlpha = 1;
    if (alive === 0) {
      magicFireworks = [];
      magicCtx.clearRect(0, 0, magicCanvas.width, magicCanvas.height);
      if (!magicActive) magicCanvas.classList.add('hidden');
    }
  }

  // 24-Hour Day-to-Night Cycle Simulation (`🌅 模拟一天`)
  if (dayCycleActive && (currentWorld === 'town' || currentWorld === 'seaside' || currentWorld === 'gingerbread' || currentWorld === 'carolStage')) {
    dayCycleHour = (dayCycleHour + dt * 0.5) % 24;
    const st = townDecor.applyDayCycleTime(dayCycleHour);
    scene.fog.color.setHex(st.fog);
    hemiLight.color.setHex(st.hemiSky);
    hemiLight.groundColor.setHex(st.hemiGnd);
    hemiLight.intensity = st.hemiInt;
    moonDirLight.color.setHex(st.sunCol);
    moonDirLight.intensity = st.sunInt;
    moonDirLight.position.set(...st.sunPos);
    warmFill.color.setHex(st.fillCol);
    warmFill.intensity = st.fillInt;
    if (btnDayCycle && ts - lastDayCycleUiTs > 220) {
      lastDayCycleUiTs = ts;
      btnDayCycle.textContent = `${st.phaseLabel} ${st.timeStr}`;
    }
  }

  // Only update modules belonging to the currently visible world!
  if (currentWorld === 'town' || currentWorld === 'seaside' || currentWorld === 'gingerbread' || currentWorld === 'carolStage') {
    townDecor.update(dt, elapsed);
    gingerbreadHouse.update(dt, elapsed);
    treeAndGifts.update(dt, elapsed);
    carolCorner.update(dt, elapsed);
    europeanStreet.update(dt, elapsed);
    cabinAndPhotos.update(dt, elapsed);
  } else if (currentWorld === 'snowGlobe') {
    treeAndGifts.update(dt, elapsed);
  } else {
    cabinAndPhotos.update(dt, elapsed);
    if (currentWorld === 'cabin') {
      polaroidStudio.updateDevelopProgress(cabinAndPhotos.getDevelopProgress());
    }
  }

  if (useBloom && composer) {
    composer.render();
  } else {
    renderer.render(scene, camera);
  }
}

// Hide loading screen and focus the Name Lock input
const loadingEl = document.getElementById('loading-screen');
setTimeout(() => {
  loadingEl.style.opacity = '0';
  setTimeout(() => {
    loadingEl.classList.add('hidden');
    lockNameInput.focus();
  }, 480);
}, 320);

animate();
