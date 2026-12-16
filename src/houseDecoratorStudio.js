import * as THREE from 'three';
import { createRoundedBoxGeo } from './models/proModelingKit.js?v=202612080135';
import {
  AVATAR_CATALOG,
  animateAvatarPose,
  createPlayableAvatar
} from './models/thirdPersonAvatars.js?v=202612140110';
import {
  CURTAIN_STYLES,
  DECORATABLE_HOUSES,
  FLOOR1_SHAPES,
  FLOOR2_SHAPES,
  FLOOR2_Y,
  FLOOR_MATERIALS,
  FURNITURE_CATALOG,
  FURNITURE_CATEGORIES,
  FURNITURE_MAIN_GROUPS,
  FURNITURE_SWATCHES,
  LIGHTING_MOODS,
  STARTER_TEMPLATES,
  WALL_MATERIALS,
  WINDOW_STYLES,
  createFurnitureMesh,
  createMaterialForFloor,
  createMaterialForWall,
  getSurfaceTexture
} from './interiorFurnitureCatalog.js?v=202612170520';

const STORAGE_KEY_V2 = 'christmas_town_house_interiors_v2';
const STORAGE_KEY_V1 = 'christmas_town_house_interiors_v1';

const ROAM_AVATAR_IDS = [
  'fox',
  'santa',
  'paddingtonBear',
  'cat',
  'samoyed',
  'penguin',
  'reindeer',
  'hamster',
  'unicorn',
  'gingerbread'
];

const HOUSE_KEYWORDS = [
  { id: 'grand_budapest', keys: ['布达佩斯', 'Budapest'] },
  { id: 'glasshouse_cafe', keys: ['玻璃花房', 'Min Mod'] },
  { id: 'snowdrop_gothic', keys: ['哥特', 'Snowdrop'] },
  { id: 'autumn_porch', keys: ['柿子树', '3号', 'Autumn'] },
  { id: 'french_pergola', keys: ['木格花架', '露台', 'Pergola'] },
  { id: 'magic_coffee', keys: ['魔法咖啡', 'Magic Coffee'] },
  { id: 'flower_truck', keys: ['蓝白', '花艺咖啡车', 'Flower'] },
  { id: 'madam_malkins', keys: ['摩金夫人', '长袍'] },
  { id: 'owl_emporium', keys: ['猫头鹰', 'Eeylops'] },
  { id: 'magical_menagerie', keys: ['神奇动物', 'Menagerie'] },
  { id: 'glass_rotunda', keys: ['玻璃穹顶', '花亭', 'Rotunda'] },
  { id: 'blue_chateau', keys: ['蓝顶', '巴洛克公馆', 'Chateau'] }
];

function boxGeoWithScaledUV(w, h, d, tileSize = 3.8) {
  const geo = new THREE.BoxGeometry(w, h, d);
  const uv = geo.attributes.uv;
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  for (let i = 0; i < pos.count; i++) {
    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    if (nx > 0.5) {
      uv.setXY(i, (z + d / 2) / tileSize, (y + h / 2) / tileSize);
    } else if (ny > 0.5) {
      uv.setXY(i, (x + w / 2) / tileSize, (z + d / 2) / tileSize);
    } else {
      uv.setXY(i, (x + w / 2) / tileSize, (y + h / 2) / tileSize);
    }
  }
  uv.needsUpdate = true;
  return geo;
}

export function createHouseDecoratorStudio({ clientToNdc, onPlayChime, onShowToast }) {
  const overlay = document.getElementById('decorator-overlay');
  const houseSelect = document.getElementById('dec-house-select');
  const drawerEl = document.getElementById('dec-drawer');
  const btnDrawerToggle = document.getElementById('btn-dec-drawer-toggle');

  // Mode Switcher
  const btnModeEdit = document.getElementById('btn-dec-mode-edit');
  const btnModeRoam = document.getElementById('btn-dec-mode-roam');
  const viewBtns = Array.from(document.querySelectorAll('.dec-view-btn'));
  const btnUndo = document.getElementById('btn-dec-undo');
  const btnSave = document.getElementById('btn-dec-save');
  const btnClose = document.getElementById('btn-dec-close');

  // Drawer 5 Tabs
  const tabBtns = Array.from(document.querySelectorAll('.dec-tab-btn'));
  const tabPanes = Array.from(document.querySelectorAll('.dec-tab-pane'));

  // Furniture & Decor Tab Elements
  const furnFloorBtns = Array.from(document.querySelectorAll('.dec-place-floor-btn'));
  const furnSearchInput = document.getElementById('dec-search-furn');
  const furnCatChipsEl = document.getElementById('dec-cat-furn');
  const furnGridEl = document.getElementById('dec-grid-furn');

  const decorSearchInput = document.getElementById('dec-search-decor');
  const decorCatChipsEl = document.getElementById('dec-cat-decor');
  const decorGridEl = document.getElementById('dec-grid-decor');

  // Wallpaper & Material Tab Elements
  const matTargetBtns = Array.from(document.querySelectorAll('.dec-mat-target-btn'));
  const wallsGridEl = document.getElementById('dec-walls-grid');
  const floorsGridEl = document.getElementById('dec-floors-grid');
  const windowsGridEl = document.getElementById('dec-windows-grid');
  const curtainsGridEl = document.getElementById('dec-curtains-grid');

  // Floor Count & Room Shapes Tab Elements
  const floorCountBtns = Array.from(document.querySelectorAll('.dec-floor-count-btn'));
  const floor1ShapesGridEl = document.getElementById('dec-f1-shapes-grid');
  const floor2ShapesBlockEl = document.getElementById('dec-f2-shapes-block');
  const floor2ShapesGridEl = document.getElementById('dec-f2-shapes-grid');
  const btnEncloseToggle = document.getElementById('btn-dec-enclose');
  const moodsGridEl = document.getElementById('dec-moods-grid');

  // Scheme Manager Tab Elements
  const schemesListEl = document.getElementById('dec-schemes-list');
  const schemeNameInput = document.getElementById('dec-scheme-name-input');
  const btnSchemeNew = document.getElementById('btn-dec-scheme-new');
  const btnSchemeClone = document.getElementById('btn-dec-scheme-clone');
  const templatesGridEl = document.getElementById('dec-templates-grid');
  const btnClearItems = document.getElementById('btn-dec-clear');
  const btnResetHouse = document.getElementById('btn-dec-reset');

  // Bottom Selected-Furniture Inspector
  const inspectorEl = document.getElementById('dec-inspector');
  const insTitleEl = document.getElementById('dec-ins-title');
  const insYSlider = document.getElementById('dec-ins-y');
  const insYValEl = document.getElementById('dec-ins-y-val');
  const insRotSlider = document.getElementById('dec-ins-rot');
  const insRotValEl = document.getElementById('dec-ins-rot-val');
  const insScaleSlider = document.getElementById('dec-ins-scale');
  const insScaleValEl = document.getElementById('dec-ins-scale-val');
  const insSwatchRow = document.getElementById('dec-ins-swatches');
  const insLevelBtns = Array.from(document.querySelectorAll('.dec-level-btn'));
  const btnInsRotLeft = document.getElementById('btn-dec-rot-left');
  const btnInsRotRight = document.getElementById('btn-dec-rot-right');
  const btnInsDup = document.getElementById('btn-dec-dup');
  const btnInsDel = document.getElementById('btn-dec-del');
  const btnInsDone = document.getElementById('btn-dec-ins-done');

  // Third-Person Roam Mode HUD Elements
  const roamHudEl = document.getElementById('dec-roam-hud');
  const roamFloorBadge = document.getElementById('dec-roam-floor-badge');
  const roamAvatarStrip = document.getElementById('dec-roam-avatars');
  const btnRoamFloorSwitch = document.getElementById('btn-dec-roam-stairs');
  const btnRoamBackEdit = document.getElementById('btn-dec-roam-back');
  const roamJoyBase = document.getElementById('dec-roam-joy');
  const roamJoyKnob = document.getElementById('dec-roam-knob');
  const btnRoamJump = document.getElementById('btn-dec-roam-jump');
  const btnRoamSprint = document.getElementById('btn-dec-roam-sprint');

  // ------------------------------------------------------------------------
  // DEDICATED THREE.JS SCENE & LIGHTING
  // ------------------------------------------------------------------------
  const decScene = new THREE.Scene();
  decScene.background = new THREE.Color(0x16243d);
  decScene.fog = new THREE.FogExp2(0x1c2b48, 0.013);

  const decCamera = new THREE.PerspectiveCamera(46, window.innerWidth / window.innerHeight, 0.1, 180);

  const hemiLight = new THREE.HemisphereLight(0xc8dcf8, 0x7a5b44, 0.94);
  decScene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffdfb4, 1.55);
  keyLight.position.set(9.5, 15.5, 10.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.left = -9;
  keyLight.shadow.camera.right = 9;
  keyLight.shadow.camera.top = 9;
  keyLight.shadow.camera.bottom = -9;
  keyLight.shadow.bias = -0.0005;
  decScene.add(keyLight);

  const fillLight1F = new THREE.PointLight(0xffb566, 2.2, 18, 1.4);
  fillLight1F.position.set(0.4, 3.2, 0.4);
  decScene.add(fillLight1F);

  const fillLight2F = new THREE.PointLight(0xffd28e, 1.9, 18, 1.4);
  fillLight2F.position.set(0.2, 6.9, -0.3);
  decScene.add(fillLight2F);

  // ------------------------------------------------------------------------
  // RICH OUTDOOR WINTER SCENERY (CLEARLY SEEN THROUGH CUTOUT WINDOWS!)
  // ------------------------------------------------------------------------
  const exteriorGroup = new THREE.Group();
  decScene.add(exteriorGroup);

  const skyDomeMat = new THREE.MeshBasicMaterial({ color: 0x263d66, side: THREE.BackSide });
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(72, 24, 16), skyDomeMat);
  exteriorGroup.add(skyDome);

  const extGround = new THREE.Mesh(
    new THREE.CircleGeometry(56, 40),
    new THREE.MeshStandardMaterial({ color: 0xe6eff9, roughness: 0.9 })
  );
  extGround.rotation.x = -Math.PI / 2;
  extGround.position.y = -0.18;
  extGround.receiveShadow = true;
  exteriorGroup.add(extGround);

  // Soft snowy alpine hills visible through rear & side windows
  const hillMat = new THREE.MeshStandardMaterial({ color: 0xdbe8f6, roughness: 0.92 });
  [
    [-16, -22, 11, 5.2],
    [4, -25, 13, 6.0],
    [20, -18, 10, 4.8],
    [-22, 2, 11, 4.5]
  ].forEach(([hx, hz, hr, hh]) => {
    const hill = new THREE.Mesh(new THREE.SphereGeometry(hr, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.5), hillMat);
    hill.scale.set(1.2, hh / hr, 1.0);
    hill.position.set(hx, -0.25, hz);
    exteriorGroup.add(hill);
  });

  // Outdoor Snowy Pine Forest Ring (placed right behind & around windows so vistas are magical!)
  const extPineMat = new THREE.MeshStandardMaterial({ color: 0x234c3a, roughness: 0.85 });
  const extSnowMat = new THREE.MeshStandardMaterial({ color: 0xf4f8fe, roughness: 0.86 });
  const extTrunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a23, roughness: 0.82 });

  for (let i = 0; i < 28; i++) {
    const ang = (i / 28) * Math.PI * 2;
    const rad = 8.4 + (i % 4) * 3.1;
    const px = Math.cos(ang) * rad;
    const pz = Math.sin(ang) * rad;
    if (px > 4.2 && pz > 4.2 && i % 2 === 0) continue; // Keep edit-mode isometric corner open
    const scale = 0.82 + (i % 5) * 0.22;
    const tree = new THREE.Group();
    tree.position.set(px, -0.18, pz);
    tree.scale.setScalar(scale);

    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.35, 8), extTrunkMat);
    tr.position.y = 0.675;
    tree.add(tr);
    [0, 1, 2].forEach((tier) => {
      const c = new THREE.Mesh(new THREE.ConeGeometry(1.52 - tier * 0.34, 2.25 - tier * 0.24, 10), extPineMat);
      c.position.y = 1.9 + tier * 1.22;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(1.2 - tier * 0.26, 0.88, 10), extSnowMat);
      cap.position.y = 2.4 + tier * 1.22;
      tree.add(c, cap);
    });
    exteriorGroup.add(tree);
  }

  // Distant Snowy Clock Tower & 3 Illuminated Neighboring Cottages (outside windows!)
  const distantTower = new THREE.Group();
  distantTower.position.set(-10.8, -0.18, -10.8);
  const twBody = new THREE.Mesh(
    createRoundedBoxGeo(2.3, 8.2, 2.3, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x9aa3b2, roughness: 0.85 })
  );
  twBody.position.y = 4.1;
  const twRoof = new THREE.Mesh(new THREE.ConeGeometry(1.85, 2.8, 4), new THREE.MeshStandardMaterial({ color: 0x87453e, roughness: 0.78 }));
  twRoof.rotation.y = Math.PI / 4;
  twRoof.position.y = 9.55;
  const twSnow = new THREE.Mesh(new THREE.ConeGeometry(1.62, 1.4, 4), extSnowMat);
  twSnow.rotation.y = Math.PI / 4;
  twSnow.position.y = 10.1;
  const twClock = new THREE.Mesh(
    new THREE.CircleGeometry(0.66, 20),
    new THREE.MeshStandardMaterial({ color: 0xfff5db, emissive: 0xffd282, emissiveIntensity: 0.9 })
  );
  twClock.position.set(0.85, 6.7, 0.85);
  twClock.rotation.y = Math.PI / 4;
  distantTower.add(twBody, twRoof, twSnow, twClock);
  exteriorGroup.add(distantTower);

  [
    [-12.5, -2.5, 0.4],
    [1.8, -13.2, -0.15],
    [12.2, -7.8, -0.5]
  ].forEach(([cx, cz, rot]) => {
    const cot = new THREE.Group();
    cot.position.set(cx, -0.18, cz);
    cot.rotation.y = rot;
    const cb = new THREE.Mesh(createRoundedBoxGeo(2.8, 2.2, 2.2, 0.05), new THREE.MeshStandardMaterial({ color: 0xe3cfb8, roughness: 0.85 }));
    cb.position.y = 1.1;
    const cr = new THREE.Mesh(new THREE.ConeGeometry(2.15, 1.75, 4), new THREE.MeshStandardMaterial({ color: 0x8c3c36, roughness: 0.8 }));
    cr.rotation.y = Math.PI / 4;
    cr.position.y = 3.05;
    const cw = new THREE.Mesh(
      new THREE.PlaneGeometry(0.85, 0.85),
      new THREE.MeshStandardMaterial({ color: 0xffe4a0, emissive: 0xffc663, emissiveIntensity: 1.0 })
    );
    cw.position.set(0, 1.15, 1.12);
    cot.add(cb, cr, cw);
    exteriorGroup.add(cot);
  });

  // Outdoor Glowing Moon + Starfield + Snowflakes
  const extMoon = new THREE.Mesh(
    new THREE.SphereGeometry(2.4, 18, 16),
    new THREE.MeshBasicMaterial({ color: 0xfff3d4 })
  );
  extMoon.position.set(-14, 17, -26);
  exteriorGroup.add(extMoon);

  const snowCount = 260;
  const snowPositions = new Float32Array(snowCount * 3);
  for (let i = 0; i < snowCount; i++) {
    snowPositions[i * 3] = (Math.random() - 0.5) * 32;
    snowPositions[i * 3 + 1] = Math.random() * 16;
    snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 32;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
  const snowPoints = new THREE.Points(
    snowGeo,
    new THREE.PointsMaterial({ color: 0xffffff, size: 0.14, transparent: true, opacity: 0.88, depthWrite: false })
  );
  exteriorGroup.add(snowPoints);

  // ------------------------------------------------------------------------
  // ARCHITECTURAL SHELL, FURNITURE & SELECTION RING
  // ------------------------------------------------------------------------
  const roomShellGroup = new THREE.Group();
  const furnitureGroup = new THREE.Group();
  decScene.add(roomShellGroup, furnitureGroup);

  const selectionRing = new THREE.Mesh(
    new THREE.RingGeometry(0.46, 0.58, 32),
    new THREE.MeshBasicMaterial({ color: 0xffd86b, transparent: true, opacity: 0.9, side: THREE.DoubleSide })
  );
  selectionRing.rotation.x = -Math.PI / 2;
  selectionRing.visible = false;
  decScene.add(selectionRing);

  // ------------------------------------------------------------------------
  // STUDIO STATE & MULTI-SCHEME V2 PERSISTENCE
  // ------------------------------------------------------------------------
  let openFlag = false;
  let activeHouseId = 'winter_roof_suite';
  let activeSchemeId = 'default';
  let studioMode = 'edit'; // 'edit' | 'roam'
  let drawerCollapsed = false;

  // UI sub-filter state
  let furnCat = 'tables';
  let furnSearch = '';
  let decorCat = 'decor';
  let decorSearch = '';
  let placeFloorTarget = 1; // 1 or 2
  let matFloorTarget = 'both'; // '1' | '2' | 'both'

  let roomState = {};
  let placedEntries = []; // { uid, data, mesh }
  let selectedEntry = null;
  let undoStack = [];
  let nextUid = 1;

  // Edit Camera Spherical Controller
  const camTarget = new THREE.Vector3(0, 2.2, -0.35);
  const tgtCamTarget = new THREE.Vector3(0, 2.2, -0.35);
  let camYaw = 0.72;
  let tgtYaw = 0.72;
  let camPitch = 0.42;
  let tgtPitch = 0.42;
  let camDist = 13.6;
  let tgtDist = 13.6;

  // Third-Person Roam State
  let roamAvatarId = 'fox';
  let roamAvatar = null;
  const roamPos = new THREE.Vector3(0.4, 0, 1.5);
  let roamYaw = Math.PI;
  let roamVelY = 0;
  let roamOnGround = true;
  let roamRunning = false;
  let roamLookYaw = 0;
  let roamLookPitch = 0.22;
  const roamKeysHeld = new Set();
  const roamJoyVec = new THREE.Vector2(0, 0);
  const roamPoseState = {
    speedNorm: 0,
    isFlying: false,
    isRunning: false,
    isCrouching: false,
    onGround: true,
    velY: 0,
    landSquash: 0,
    interactTimer: 0,
    gaitPhase: 0,
    frameMoveDist: 0
  };

  // Pointer State
  const raycaster = new THREE.Raycaster();
  const ptrNdc = new THREE.Vector2();
  const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const dragHitPt = new THREE.Vector3();
  let modeDrag = 'none'; // 'none' | 'orbit' | 'pan' | 'moveItem' | 'roamLook'
  let dragStartPt = { x: 0, y: 0 };
  let lastPtr = { x: 0, y: 0 };
  let dragOffsetXZ = new THREE.Vector2();
  let hasSavedDragUndo = false;

  function normalizeHouseConfig(cfg, fallbackHouseId) {
    const def = buildDefaultConfigForHouse(fallbackHouseId || activeHouseId);
    if (!cfg || typeof cfg !== 'object') return def;
    return {
      floors: cfg.floors === 1 || cfg.floors === 2 ? cfg.floors : def.floors,
      floor1Shape: cfg.floor1Shape || cfg.shape || def.floor1Shape,
      floor2Shape: cfg.floor2Shape || def.floor2Shape,
      floor1WallMat: cfg.floor1WallMat || cfg.wallMat || def.floor1WallMat,
      floor1FloorMat: cfg.floor1FloorMat || cfg.floorMat || def.floor1FloorMat,
      floor2WallMat: cfg.floor2WallMat || cfg.wallMat || def.floor2WallMat,
      floor2FloorMat: cfg.floor2FloorMat || cfg.floorMat || def.floor2FloorMat,
      windowStyle: cfg.windowStyle || def.windowStyle,
      curtainStyle: cfg.curtainStyle || def.curtainStyle,
      lightingMood: cfg.lightingMood || def.lightingMood,
      enclosed: Boolean(cfg.enclosed),
      items: Array.isArray(cfg.items) ? cfg.items.map((it) => ({ ...it })) : def.items.map((it) => ({ ...it }))
    };
  }

  function buildDefaultConfigForHouse(houseId) {
    const house = DECORATABLE_HOUSES.find((h) => h.id === houseId) || DECORATABLE_HOUSES[0];
    const tpl = STARTER_TEMPLATES.find((t) => t.id === house.templateId) || STARTER_TEMPLATES[0];
    return {
      floors: house.floors || tpl.floors || 2,
      floor1Shape: house.floor1Shape || tpl.floor1Shape || 'rectangle',
      floor2Shape: house.floor2Shape || tpl.floor2Shape || 'attic_loft',
      floor1WallMat: house.floor1WallMat || tpl.floor1WallMat || 'wood_slat',
      floor1FloorMat: house.floor1FloorMat || tpl.floor1FloorMat || 'diamond_parquet',
      floor2WallMat: house.floor2WallMat || tpl.floor2WallMat || 'crimson_star',
      floor2FloorMat: house.floor2FloorMat || tpl.floor2FloorMat || 'dark_walnut_plank',
      windowStyle: house.windowStyle || tpl.windowStyle || 'french_wood',
      curtainStyle: house.curtainStyle || tpl.curtainStyle || 'garland',
      lightingMood: house.lightingMood || tpl.lightingMood || 'warm_twilight',
      enclosed: false,
      items: tpl.items.map((it) => ({ ...it }))
    };
  }

  function cloneStateData(st) {
    return {
      floors: st.floors,
      floor1Shape: st.floor1Shape,
      floor2Shape: st.floor2Shape,
      floor1WallMat: st.floor1WallMat,
      floor1FloorMat: st.floor1FloorMat,
      floor2WallMat: st.floor2WallMat,
      floor2FloorMat: st.floor2FloorMat,
      windowStyle: st.windowStyle,
      curtainStyle: st.curtainStyle,
      lightingMood: st.lightingMood,
      enclosed: Boolean(st.enclosed),
      items: st.items.map((it) => ({
        typeId: it.typeId,
        x: Number(Number(it.x).toFixed(3)),
        y: Number(Number(it.y).toFixed(3)),
        z: Number(Number(it.z).toFixed(3)),
        rotY: Number(Number(it.rotY || 0).toFixed(3)),
        scale: Number(Number(it.scale || 1).toFixed(3)),
        swatchId: it.swatchId || 'default'
      }))
    };
  }

  function loadStoreV2() {
    let store = {};
    try {
      const raw = localStorage.getItem(STORAGE_KEY_V2);
      if (raw) store = JSON.parse(raw) || {};
    } catch {
      store = {};
    }
    return store;
  }

  function ensureHouseRecord(houseId) {
    const store = loadStoreV2();
    if (!store[houseId]) {
      const defCfg = buildDefaultConfigForHouse(houseId);
      const schemes = [{ id: 'default', name: '原版默认设计', builtin: true, data: defCfg }];
      let activeId = 'default';

      // Auto-migrate any v1 custom design from previous version into schemes list so user work is NEVER lost!
      try {
        const rawV1 = localStorage.getItem(STORAGE_KEY_V1);
        if (rawV1) {
          const parsedV1 = JSON.parse(rawV1);
          if (parsedV1 && parsedV1[houseId]) {
            schemes.push({
              id: 'migrated_v1',
              name: '我的原有装修方案',
              builtin: false,
              data: normalizeHouseConfig(parsedV1[houseId], houseId)
            });
          }
        }
      } catch {
        // ignore v1 parse issue
      }

      store[houseId] = { activeSchemeId: activeId, schemes };
      try {
        localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(store));
      } catch {
        // ignore quota
      }
    }
    return { store, rec: store[houseId] };
  }

  function saveCurrentHouseState(silent = false) {
    try {
      const { store, rec } = ensureHouseRecord(activeHouseId);
      const cleanData = cloneStateData(roomState);

      if (activeSchemeId === 'default') {
        // If user edited on top of built-in default, preserve built-in default untouched OR save into a custom scheme automatically!
        // Only auto-branch when user explicitly saves or modifies after load.
        let custom = rec.schemes.find((s) => s.id === 'custom_1');
        if (!custom) {
          custom = { id: 'custom_1', name: '我的装修方案 1', builtin: false, data: cleanData };
          rec.schemes.push(custom);
        } else {
          custom.data = cleanData;
        }
        if (!silent) {
          activeSchemeId = custom.id;
          rec.activeSchemeId = custom.id;
        }
      } else {
        const sch = rec.schemes.find((s) => s.id === activeSchemeId);
        if (sch && !sch.builtin) {
          sch.data = cleanData;
          rec.activeSchemeId = activeSchemeId;
        }
      }

      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(store));
      if (!silent) {
        renderSchemesList();
        const h = DECORATABLE_HOUSES.find((d) => d.id === activeHouseId);
        onPlayChime?.();
        onShowToast?.(`💾 已保存「${h ? h.name : activeHouseId}」（原版设计也已完整保留，可随时切换方案）！`, 3200);
      }
    } catch {
      // ignore quota
    }
  }

  function pushUndo() {
    undoStack.push(JSON.stringify(roomState));
    if (undoStack.length > 25) undoStack.shift();
  }

  function applyUndo() {
    if (undoStack.length === 0) {
      onShowToast?.('已经是最早一步啦～', 1800);
      return;
    }
    roomState = JSON.parse(undoStack.pop());
    selectedEntry = null;
    rebuildRoomShell();
    rebuildAllFurniture();
    syncAllConfigUi();
    updateInspectorUi();
    onPlayChime?.();
    onShowToast?.('↩️ 已撤销上一步装修操作', 2000);
  }

  // ------------------------------------------------------------------------
  // REAL CUTOUT WINDOW BUILDER & PER-FLOOR SHELL ENGINE
  // ------------------------------------------------------------------------
  function disposeGroupChildren(grp) {
    while (grp.children.length > 0) {
      grp.remove(grp.children[0]);
    }
  }

  function buildWindowAssembly(width, height, winStyleId, curtainStyleId) {
    const wMeta = WINDOW_STYLES.find((w) => w.id === winStyleId) || WINDOW_STYLES[0];
    const wg = new THREE.Group();
    const frameMat = new THREE.MeshStandardMaterial({
      color: wMeta.frame,
      roughness: winStyleId === 'gold_baroque' ? 0.28 : 0.52,
      metalness: winStyleId === 'gold_baroque' || winStyleId === 'black_iron_loft' ? 0.65 : 0.06
    });

    const isStained = winStyleId === 'rose_stained';
    const glassMat = isStained
      ? new THREE.MeshStandardMaterial({
          map: getSurfaceTexture('stained', 'rose'),
          transparent: true,
          opacity: 0.68,
          emissive: 0xffe4c2,
          emissiveIntensity: 0.25,
          roughness: 0.2,
          depthWrite: false,
          side: THREE.DoubleSide
        })
      : new THREE.MeshPhysicalMaterial({
          color: wMeta.tint,
          transparent: true,
          opacity: wMeta.opacity,
          roughness: winStyleId === 'frosted_snow' ? 0.42 : 0.06,
          metalness: 0.04,
          depthWrite: false,
          side: THREE.DoubleSide
        });

    const pane = new THREE.Mesh(new THREE.PlaneGeometry(width, height), glassMat);
    pane.renderOrder = 4;
    wg.add(pane);

    const frameT = winStyleId === 'frameless_glass' ? 0.04 : 0.085;
    const topF = new THREE.Mesh(new THREE.BoxGeometry(width + frameT * 2, frameT, 0.24), frameMat);
    topF.position.y = height / 2;
    const botF = topF.clone();
    botF.position.y = -height / 2;
    const sill = new THREE.Mesh(createRoundedBoxGeo(width + 0.24, 0.08, 0.3, 0.02), frameMat);
    sill.position.set(0, -height / 2 - 0.02, 0.02);
    const leftF = new THREE.Mesh(new THREE.BoxGeometry(frameT, height, 0.24), frameMat);
    leftF.position.x = -width / 2;
    const rightF = leftF.clone();
    rightF.position.x = width / 2;
    wg.add(topF, botF, sill, leftF, rightF);

    if (winStyleId !== 'frameless_glass') {
      const mCols = winStyleId === 'black_iron_loft' || winStyleId === 'shoji_wood' ? 2 : 1;
      for (let c = 1; c <= mCols; c++) {
        const mx = -width / 2 + (c / (mCols + 1)) * width;
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.036, height, 0.06), frameMat);
        bar.position.x = mx;
        wg.add(bar);
      }
      for (let r = 1; r <= 2; r++) {
        const my = -height / 2 + (r / 3) * height;
        const barH = new THREE.Mesh(new THREE.BoxGeometry(width, 0.036, 0.06), frameMat);
        barH.position.y = my;
        wg.add(barH);
      }
    }

    if (winStyleId === 'arched_cathedral' || winStyleId === 'gold_baroque') {
      const arch = new THREE.Mesh(new THREE.TorusGeometry(width / 2, 0.065, 8, 20, Math.PI), frameMat);
      arch.position.y = height / 2;
      wg.add(arch);
    }

    // Curtains or Holiday Garland
    if (curtainStyleId === 'garland') {
      const pineM = new THREE.MeshStandardMaterial({ color: 0x255639, roughness: 0.8 });
      const berryM = new THREE.MeshStandardMaterial({ color: 0xc92c34, roughness: 0.35 });
      const gar = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, width + 0.22, 10), pineM);
      gar.rotation.z = Math.PI / 2;
      gar.position.set(0, height / 2 + 0.06, 0.14);
      wg.add(gar);
      for (let b = -2; b <= 2; b++) {
        const berry = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), berryM);
        berry.position.set((b / 2) * (width * 0.42), height / 2 + 0.06, 0.2);
        wg.add(berry);
      }
    } else if (curtainStyleId === 'sheer_white' || curtainStyleId === 'crimson_velvet' || curtainStyleId === 'forest_velvet') {
      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, width + 0.58, 10),
        new THREE.MeshStandardMaterial({ color: 0xd3a64b, roughness: 0.3, metalness: 0.72 })
      );
      rod.rotation.z = Math.PI / 2;
      rod.position.set(0, height / 2 + 0.14, 0.16);
      wg.add(rod);

      const cMat =
        curtainStyleId === 'sheer_white'
          ? new THREE.MeshStandardMaterial({ color: 0xf8f3eb, transparent: true, opacity: 0.72, roughness: 0.9, side: THREE.DoubleSide })
          : curtainStyleId === 'crimson_velvet'
            ? new THREE.MeshStandardMaterial({ color: 0x7c1d24, roughness: 0.82, side: THREE.DoubleSide })
            : new THREE.MeshStandardMaterial({ color: 0x224a38, roughness: 0.82, side: THREE.DoubleSide });

      [-1, 1].forEach((side) => {
        const drape = new THREE.Mesh(createRoundedBoxGeo(0.32, height + 0.18, 0.08, 0.03), cMat);
        drape.position.set(side * (width / 2 + 0.14), 0.02, 0.15);
        wg.add(drape);
      });
    }

    return wg;
  }

  /**
   * Builds a solid or glass wall WITH REAL EMPTY CUTOUT OPENINGS for every window
   * so outdoor snow pines, cottages, moon & snowfall show cleanly through windows!
   */
  function addWallWithCutoutWindows({
    width,
    height,
    thickness,
    wallMat,
    isGlassWall,
    windows = [],
    x,
    yBase,
    z,
    rotY = 0,
    windowStyle,
    curtainStyle
  }) {
    const wg = new THREE.Group();
    wg.position.set(x, yBase, z);
    wg.rotation.y = rotY;

    const sorted = [...windows].sort((a, b) => a.cx - b.cx);
    let cursorX = -width / 2;

    const makeWallSeg = (segW, segH, cx, cy) => {
      if (segW < 0.03 || segH < 0.03) return;
      const seg = new THREE.Mesh(boxGeoWithScaledUV(segW, segH, thickness), wallMat);
      seg.position.set(cx, cy, 0);
      seg.receiveShadow = true;
      seg.castShadow = !isGlassWall;
      if (isGlassWall) seg.renderOrder = 3;
      wg.add(seg);
    };

    for (const win of sorted) {
      const leftEdge = Math.max(-width / 2, win.cx - win.w / 2);
      const rightEdge = Math.min(width / 2, win.cx + win.w / 2);
      const botEdge = Math.max(0, win.cy - win.h / 2);
      const topEdge = Math.min(height, win.cy + win.h / 2);
      const actualW = rightEdge - leftEdge;
      const actualH = topEdge - botEdge;

      // Left pier between previous window and this window
      if (leftEdge - cursorX > 0.03) {
        const pw = leftEdge - cursorX;
        makeWallSeg(pw, height, cursorX + pw / 2, height / 2);
      }
      // Sill below window
      if (botEdge > 0.03) {
        makeWallSeg(actualW, botEdge, (leftEdge + rightEdge) / 2, botEdge / 2);
      }
      // Header lintel above window
      if (height - topEdge > 0.03) {
        const hh = height - topEdge;
        makeWallSeg(actualW, hh, (leftEdge + rightEdge) / 2, topEdge + hh / 2);
      }
      // Glass window frame directly inside the real hole!
      const winMesh = buildWindowAssembly(actualW, actualH, windowStyle, curtainStyle);
      winMesh.position.set((leftEdge + rightEdge) / 2, (botEdge + topEdge) / 2, 0);
      wg.add(winMesh);

      cursorX = rightEdge;
    }

    // Trailing pier after last window
    if (width / 2 - cursorX > 0.03) {
      const pw = width / 2 - cursorX;
      makeWallSeg(pw, height, cursorX + pw / 2, height / 2);
    }

    // If panoramic glass wall, add slim architectural structural mullions
    if (isGlassWall) {
      const mullionMat = new THREE.MeshStandardMaterial({ color: 0x3b2c23, roughness: 0.45 });
      const topBeam = new THREE.Mesh(new THREE.BoxGeometry(width + 0.08, 0.1, thickness + 0.08), mullionMat);
      topBeam.position.y = height - 0.05;
      const botBeam = new THREE.Mesh(new THREE.BoxGeometry(width + 0.08, 0.1, thickness + 0.08), mullionMat);
      botBeam.position.y = 0.05;
      wg.add(topBeam, botBeam);
    }

    roomShellGroup.add(wg);
    return wg;
  }

  function addGarlandStrip(parent, p1, p2) {
    const pineM = new THREE.MeshStandardMaterial({ color: 0x27573a, roughness: 0.82 });
    const berryM = new THREE.MeshStandardMaterial({ color: 0xd22c36, roughness: 0.3 });
    const snowM = new THREE.MeshStandardMaterial({ color: 0xf3f7fc, roughness: 0.9 });
    const len = p1.distanceTo(p2);
    const mid = p1.clone().add(p2).multiplyScalar(0.5);
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, len, 10), pineM);
    cyl.position.copy(mid);
    cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p2.clone().sub(p1).normalize());
    parent.add(cyl);

    const steps = Math.max(3, Math.floor(len / 0.85));
    for (let i = 0; i <= steps; i++) {
      const pt = p1.clone().lerp(p2, i / steps);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), i % 2 === 0 ? berryM : snowM);
      b.position.copy(pt).add(new THREE.Vector3(0, 0.04, 0.05));
      parent.add(b);
    }
  }

  function buildFloorGeometryLevel({
    shapeId,
    yBase,
    height,
    wallMatId,
    floorMatId,
    isUpperFloor,
    hasTwoFloors,
    enclosedRender
  }) {
    const wallMat = createMaterialForWall(wallMatId);
    const floorMat = createMaterialForFloor(floorMatId);
    const isGlassWall = Boolean(WALL_MATERIALS.find((w) => w.id === wallMatId)?.glass);
    const woodBeamMat = new THREE.MeshStandardMaterial({ color: 0x623b21, roughness: 0.62 });
    const snowMatLocal = new THREE.MeshStandardMaterial({ color: 0xf2f7fc, roughness: 0.9 });
    const shingleMat = new THREE.MeshStandardMaterial({ color: 0x7b4c39, roughness: 0.84 });

    const W = 8.4;
    const D = 7.0;

    // 1. FLOOR SLAB (with stair landing cutout when isUpperFloor === true)
    if (shapeId === 'octagon' || shapeId === 'octagon_tower') {
      const rad = 4.65;
      const floorCyl = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad + 0.14, 0.18, 8), floorMat);
      floorCyl.position.set(0, yBase - 0.09, 0);
      floorCyl.rotation.y = Math.PI / 8;
      floorCyl.receiveShadow = true;
      roomShellGroup.add(floorCyl);
    } else if (isUpperFloor && hasTwoFloors) {
      // Split 2F floor around the stairwell opening (x: -4.2..-2.75, z: -1.85..+1.95)
      const rightDeck = new THREE.Mesh(boxGeoWithScaledUV(6.95, 0.18, D, 3.2), floorMat);
      rightDeck.position.set(0.72, yBase - 0.09, 0);
      rightDeck.receiveShadow = true;
      const backBridge = new THREE.Mesh(boxGeoWithScaledUV(1.45, 0.18, 1.75, 3.2), floorMat);
      backBridge.position.set(-3.48, yBase - 0.09, -2.62);
      backBridge.receiveShadow = true;
      const frontBridge = new THREE.Mesh(boxGeoWithScaledUV(1.45, 0.18, 1.65, 3.2), floorMat);
      frontBridge.position.set(-3.48, yBase - 0.09, 2.68);
      frontBridge.receiveShadow = true;
      roomShellGroup.add(rightDeck, backBridge, frontBridge);

      // Protective walnut stairwell guardrail on 2F
      const rail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.72, 3.55), woodBeamMat);
      rail.position.set(-2.76, yBase + 0.36, 0.05);
      roomShellGroup.add(rail);
    } else if (shapeId === 'l_shape') {
      const fMain = new THREE.Mesh(boxGeoWithScaledUV(W, 0.18, 4.2, 3.2), floorMat);
      fMain.position.set(0, yBase - 0.09, -1.4);
      fMain.receiveShadow = true;
      const fWing = new THREE.Mesh(boxGeoWithScaledUV(4.8, 0.18, 2.8, 3.2), floorMat);
      fWing.position.set(-1.8, yBase - 0.09, 2.1);
      fWing.receiveShadow = true;
      roomShellGroup.add(fMain, fWing);
    } else {
      const slab = new THREE.Mesh(boxGeoWithScaledUV(W, 0.18, D, 3.2), floorMat);
      slab.position.set(0, yBase - 0.09, 0);
      slab.receiveShadow = true;
      roomShellGroup.add(slab);
    }

    // 2. SPECIAL 1F PLATFORM (for `attic_platform`)
    if (!isUpperFloor && shapeId === 'attic_platform') {
      const platTop = new THREE.Mesh(createRoundedBoxGeo(3.25, 0.14, 2.95, 0.02), floorMat);
      platTop.position.set(-1.12, 0.65, -1.96);
      platTop.receiveShadow = true;
      const platFront = new THREE.Mesh(new THREE.BoxGeometry(3.25, 0.62, 0.12), woodBeamMat);
      platFront.position.set(-1.12, 0.31, -0.5);
      const platSide = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.62, 2.95), woodBeamMat);
      platSide.position.set(0.46, 0.31, -1.96);
      roomShellGroup.add(platTop, platFront, platSide);

      const shelfColors = [0xa83236, 0x34664a, 0xd8a84e, 0x385884, 0xeee2cc];
      for (let b = 0; b < 8; b++) {
        const bk = new THREE.Mesh(
          new THREE.BoxGeometry(0.16, 0.36 + (b % 3) * 0.04, 0.18),
          new THREE.MeshStandardMaterial({ color: shelfColors[b % shelfColors.length], roughness: 0.7 })
        );
        bk.position.set(-2.05 + b * 0.22, 0.36, -0.4);
        roomShellGroup.add(bk);
      }

      for (let s = 0; s < 3; s++) {
        const step = new THREE.Mesh(createRoundedBoxGeo(0.76, 0.24, 0.36, 0.02), woodBeamMat);
        step.position.set(-2.35, 0.12 + s * 0.24, 0.26 - s * 0.3);
        roomShellGroup.add(step);
      }
    }

    // 3. PERIMETER WALLS WITH REAL CUTOUT WINDOWS
    const winH = Math.min(2.35, height - 1.1);
    const winY = winH / 2 + 0.52;

    if (shapeId === 'octagon' || shapeId === 'octagon_tower') {
      const rad = 4.65;
      const sides = enclosedRender ? 8 : 5;
      const startFacet = 2;
      const segW = 2 * rad * Math.sin(Math.PI / 8) + 0.14;
      for (let i = 0; i < sides; i++) {
        const idx = (startFacet + i) % 8;
        const ang = (idx / 8) * Math.PI * 2;
        const cx = Math.cos(ang) * (rad * 0.92);
        const cz = Math.sin(ang) * (rad * 0.92);
        const isWinWall = i % 2 === 1;
        addWallWithCutoutWindows({
          width: segW,
          height,
          thickness: 0.18,
          wallMat,
          isGlassWall,
          windows: isWinWall ? [{ cx: 0, cy: winY, w: 1.75, h: winH }] : [],
          x: cx,
          yBase,
          z: cz,
          rotY: -ang + Math.PI / 2,
          windowStyle: roomState.windowStyle,
          curtainStyle: roomState.curtainStyle
        });
      }
    } else if (shapeId === 'triangle_aframe') {
      // Steep A-frame sloped timber / glass walls meeting overhead + triangular back gable!
      const ridgeH = isUpperFloor ? 4.35 : 3.95;
      const slopeLen = Math.hypot(W / 2, ridgeH);
      const slopeAng = Math.atan2(ridgeH, W / 2);

      // Sloped Left Wall (always shown) & Right Wall (shown unless cutaway edit view on 1F)
      const sL = new THREE.Mesh(boxGeoWithScaledUV(slopeLen, 0.18, D, 3.4), wallMat);
      sL.position.set(-W / 4, yBase + ridgeH / 2, 0);
      sL.rotation.z = slopeAng;
      roomShellGroup.add(sL);

      if (enclosedRender) {
        const sR = new THREE.Mesh(boxGeoWithScaledUV(slopeLen, 0.18, D, 3.4), wallMat);
        sR.position.set(W / 4, yBase + ridgeH / 2, 0);
        sR.rotation.z = -slopeAng;
        roomShellGroup.add(sR);

        const sSnowR = new THREE.Mesh(createRoundedBoxGeo(slopeLen + 0.3, 0.14, D + 0.3, 0.05), snowMatLocal);
        sSnowR.position.set(W / 4 + 0.08, yBase + ridgeH / 2 + 0.14, 0);
        sSnowR.rotation.z = -slopeAng;
        roomShellGroup.add(sSnowR);
      }

      const sSnowL = new THREE.Mesh(createRoundedBoxGeo(slopeLen + 0.3, 0.14, D + 0.3, 0.05), snowMatLocal);
      sSnowL.position.set(-W / 4 - 0.08, yBase + ridgeH / 2 + 0.14, 0);
      sSnowL.rotation.z = slopeAng;
      roomShellGroup.add(sSnowL);

      // Back Triangular Wall WITH REAL WINDOW CUTOUT (left & right lower flank + gable above)
      addWallWithCutoutWindows({
        width: W * 0.78,
        height: ridgeH * 0.68,
        thickness: 0.18,
        wallMat,
        isGlassWall,
        windows: [{ cx: 0, cy: 1.35, w: 2.6, h: 2.15 }],
        x: 0,
        yBase,
        z: -D / 2,
        rotY: 0,
        windowStyle: roomState.windowStyle,
        curtainStyle: roomState.curtainStyle
      });
      // Top Triangle Crown above the lintel
      const triPeak = new THREE.Shape();
      triPeak.moveTo(-W * 0.24, 0);
      triPeak.lineTo(W * 0.24, 0);
      triPeak.lineTo(0, ridgeH * 0.34);
      triPeak.closePath();
      const peakMesh = new THREE.Mesh(new THREE.ShapeGeometry(triPeak), wallMat);
      peakMesh.position.set(0, yBase + ridgeH * 0.66, -D / 2 + 0.02);
      roomShellGroup.add(peakMesh);

      if (enclosedRender) {
        addWallWithCutoutWindows({
          width: W * 0.78,
          height: ridgeH * 0.68,
          thickness: 0.18,
          wallMat,
          isGlassWall,
          windows: [{ cx: 0, cy: 1.35, w: 2.2, h: 2.15 }],
          x: 0,
          yBase,
          z: D / 2,
          rotY: Math.PI,
          windowStyle: roomState.windowStyle,
          curtainStyle: roomState.curtainStyle
        });
      }
      addGarlandStrip(roomShellGroup, new THREE.Vector3(-W / 2, yBase + 0.1, D / 2), new THREE.Vector3(0, yBase + ridgeH, D / 2));
      addGarlandStrip(roomShellGroup, new THREE.Vector3(0, yBase + ridgeH, D / 2), new THREE.Vector3(W / 2, yBase + 0.1, D / 2));
    } else if (shapeId === 'terrace_balcony') {
      // Open-air Snowy Balcony Terrace (Back wall with large window + low wooden balustrades)
      addWallWithCutoutWindows({
        width: W,
        height: height * 0.85,
        thickness: 0.18,
        wallMat,
        isGlassWall,
        windows: [
          { cx: -1.9, cy: 1.5, w: 2.1, h: 2.2 },
          { cx: 1.9, cy: 1.5, w: 2.1, h: 2.2 }
        ],
        x: 0,
        yBase,
        z: -D / 2,
        rotY: 0,
        windowStyle: roomState.windowStyle,
        curtainStyle: roomState.curtainStyle
      });
      // Perimeter Terrace Railings
      const railL = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.85, D), woodBeamMat);
      railL.position.set(-W / 2 + 0.06, yBase + 0.425, 0);
      const railF = new THREE.Mesh(new THREE.BoxGeometry(W, 0.85, 0.12), woodBeamMat);
      railF.position.set(0, yBase + 0.425, D / 2 - 0.06);
      const railR = railL.clone();
      railR.position.x = W / 2 - 0.06;
      roomShellGroup.add(railL, railF, railR);
      addGarlandStrip(roomShellGroup, new THREE.Vector3(-W / 2, yBase + 0.88, D / 2), new THREE.Vector3(W / 2, yBase + 0.88, D / 2));
    } else {
      // Rectangular / Platform / Glass / L-Shape Walls with REAL CUTOUT WINDOWS
      const backWindows =
        shapeId === 'square_glass' || shapeId === 'glass_conservatory'
          ? [
              { cx: -2.05, cy: winY, w: 2.65, h: winH + 0.35 },
              { cx: 2.05, cy: winY, w: 2.65, h: winH + 0.35 }
            ]
          : [
              { cx: -1.95, cy: winY, w: 2.05, h: winH },
              { cx: 2.05, cy: winY, w: 2.05, h: winH }
            ];

      const leftWindows =
        shapeId === 'square_glass' || shapeId === 'glass_conservatory'
          ? [
              { cx: -1.45, cy: winY, w: 2.35, h: winH + 0.3 },
              { cx: 1.55, cy: winY, w: 2.35, h: winH + 0.3 }
            ]
          : [{ cx: 0.2, cy: winY, w: 2.15, h: winH }];

      addWallWithCutoutWindows({
        width: W,
        height,
        thickness: 0.2,
        wallMat,
        isGlassWall,
        windows: backWindows,
        x: 0,
        yBase,
        z: -D / 2,
        rotY: 0,
        windowStyle: roomState.windowStyle,
        curtainStyle: roomState.curtainStyle
      });

      addWallWithCutoutWindows({
        width: D,
        height,
        thickness: 0.2,
        wallMat,
        isGlassWall,
        windows: leftWindows,
        x: -W / 2,
        yBase,
        z: 0,
        rotY: Math.PI / 2,
        windowStyle: roomState.windowStyle,
        curtainStyle: roomState.curtainStyle
      });

      if (enclosedRender) {
        addWallWithCutoutWindows({
          width: W,
          height,
          thickness: 0.2,
          wallMat,
          isGlassWall,
          windows: [{ cx: -1.8, cy: winY, w: 2.2, h: winH }, { cx: 1.8, cy: winY, w: 2.2, h: winH }],
          x: 0,
          yBase,
          z: D / 2,
          rotY: Math.PI,
          windowStyle: roomState.windowStyle,
          curtainStyle: roomState.curtainStyle
        });
        addWallWithCutoutWindows({
          width: D,
          height,
          thickness: 0.2,
          wallMat,
          isGlassWall,
          windows: [{ cx: 0, cy: winY, w: 2.3, h: winH }],
          x: W / 2,
          yBase,
          z: 0,
          rotY: -Math.PI / 2,
          windowStyle: roomState.windowStyle,
          curtainStyle: roomState.curtainStyle
        });
      }
    }

    // 4. SIGNATURE UPPER ROOF / SKYLIGHT CROWNS ON TOP FLOOR
    const isTopLevel = isUpperFloor || !hasTwoFloors;
    if (isTopLevel) {
      if (shapeId === 'attic_loft' || shapeId === 'attic_platform') {
        // Steep snow-draped pitched shingle roof + Glowing 6-Pane Skylight + Brick Chimney
        const leftSlope = new THREE.Mesh(new THREE.BoxGeometry(4.7, 0.18, 4.45), shingleMat);
        leftSlope.position.set(-1.95, yBase + height + 0.85, -1.35);
        leftSlope.rotation.z = 0.52;
        const leftSnow = new THREE.Mesh(createRoundedBoxGeo(4.65, 0.15, 4.35, 0.05), snowMatLocal);
        leftSnow.position.set(-1.99, yBase + height + 1.0, -1.35);
        leftSnow.rotation.z = 0.52;

        if (enclosedRender) {
          const rightSlope = new THREE.Mesh(new THREE.BoxGeometry(4.55, 0.18, 4.45), shingleMat);
          rightSlope.position.set(2.15, yBase + height + 0.85, -1.35);
          rightSlope.rotation.z = -0.52;
          roomShellGroup.add(rightSlope);
        }

        const skylightPane = new THREE.Mesh(
          new THREE.PlaneGeometry(2.15, 2.05),
          new THREE.MeshPhysicalMaterial({
            color: 0xdff2ff,
            emissive: 0xffd584,
            emissiveIntensity: 0.34,
            transparent: true,
            opacity: 0.36,
            roughness: 0.08,
            depthWrite: false,
            side: THREE.DoubleSide
          })
        );
        skylightPane.position.set(2.18, yBase + height + 0.96, -1.25);
        skylightPane.rotation.set(-Math.PI / 2, 0, 0);
        skylightPane.rotation.y = 0.52;
        skylightPane.renderOrder = 5;

        const skyFrame = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.14, 2.2), woodBeamMat);
        skyFrame.position.set(2.18, yBase + height + 0.88, -1.25);
        skyFrame.rotation.z = -0.52;

        const chimney = new THREE.Mesh(
          createRoundedBoxGeo(0.95, 1.85, 0.95, 0.04),
          new THREE.MeshStandardMaterial({ map: getSurfaceTexture('wall', 'warm_brick'), roughness: 0.85 })
        );
        chimney.position.set(3.25, yBase + height + 1.45, -2.55);
        const chimCap = new THREE.Mesh(createRoundedBoxGeo(1.12, 0.2, 1.12, 0.04), snowMatLocal);
        chimCap.position.set(3.25, yBase + height + 2.42, -2.55);

        roomShellGroup.add(leftSlope, leftSnow, skyFrame, skylightPane, chimney, chimCap);
        addGarlandStrip(roomShellGroup, new THREE.Vector3(-4.1, yBase + height, 0.85), new THREE.Vector3(0.08, yBase + height + 2.0, 0.85));
        addGarlandStrip(roomShellGroup, new THREE.Vector3(0.08, yBase + height + 2.0, 0.85), new THREE.Vector3(4.25, yBase + height, 0.85));
      } else if (shapeId === 'glass_conservatory' || shapeId === 'square_glass') {
        const gMat = new THREE.MeshPhysicalMaterial({
          color: 0xdff2ff,
          transparent: true,
          opacity: 0.24,
          roughness: 0.08,
          depthWrite: false,
          side: THREE.DoubleSide
        });
        const pitchL = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.06, D), gMat);
        pitchL.position.set(-2.05, yBase + height + 0.85, 0);
        pitchL.rotation.z = 0.4;
        pitchL.renderOrder = 5;
        const pitchR = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.06, D), gMat);
        pitchR.position.set(2.05, yBase + height + 0.85, 0);
        pitchR.rotation.z = -0.4;
        pitchR.renderOrder = 5;
        const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, D + 0.25), woodBeamMat);
        ridge.position.set(0, yBase + height + 1.7, 0);
        roomShellGroup.add(pitchL, pitchR, ridge);
      } else if (enclosedRender) {
        const ceiling = new THREE.Mesh(
          new THREE.BoxGeometry(W + 0.4, 0.2, D + 0.4),
          new THREE.MeshStandardMaterial({ color: 0xefe7d8, roughness: 0.88 })
        );
        ceiling.position.set(0, yBase + height + 0.1, 0);
        roomShellGroup.add(ceiling);
      }
    }
  }

  function rebuildRoomShell() {
    disposeGroupChildren(roomShellGroup);
    applyLightingMood(roomState.lightingMood);

    const hasTwoFloors = roomState.floors === 2;
    const enclosedRender = Boolean(roomState.enclosed || studioMode === 'roam');

    // Exterior base stone skirt under Ground Floor
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(9.0, 0.36, 7.6),
      new THREE.MeshStandardMaterial({ color: 0xd9cdb8, roughness: 0.85 })
    );
    plinth.position.set(0, -0.22, 0);
    roomShellGroup.add(plinth);

    // 1. FLOOR 1 (y = 0..3.85)
    buildFloorGeometryLevel({
      shapeId: roomState.floor1Shape || 'rectangle',
      yBase: 0,
      height: FLOOR2_Y,
      wallMatId: roomState.floor1WallMat || 'wood_slat',
      floorMatId: roomState.floor1FloorMat || 'diamond_parquet',
      isUpperFloor: false,
      hasTwoFloors,
      enclosedRender
    });

    // 2. FLOOR 2 (y = 3.85..7.45) + Connecting Staircase between 1F and 2F
    if (hasTwoFloors) {
      buildFloorGeometryLevel({
        shapeId: roomState.floor2Shape || 'attic_loft',
        yBase: FLOOR2_Y,
        height: 3.55,
        wallMatId: roomState.floor2WallMat || 'crimson_star',
        floorMatId: roomState.floor2FloorMat || 'dark_walnut_plank',
        isUpperFloor: true,
        hasTwoFloors: true,
        enclosedRender
      });

      // Connecting Main Staircase along Left Side (x = -3.45, z = +1.75 -> -2.05, y = 0 -> 3.85)
      const stairGroup = new THREE.Group();
      const treadMat = new THREE.MeshStandardMaterial({ color: 0x7b3e28, roughness: 0.56 });
      const railMat = new THREE.MeshStandardMaterial({ color: 0x4f2b1c, roughness: 0.6 });
      const stepN = 12;
      for (let i = 0; i < stepN; i++) {
        const t = i / (stepN - 1);
        const sy = 0.22 + t * (FLOOR2_Y - 0.3);
        const sz = 1.65 - t * 3.55;
        const tread = new THREE.Mesh(createRoundedBoxGeo(1.18, 0.12, 0.36, 0.015), treadMat);
        tread.position.set(-3.45, sy, sz);
        tread.castShadow = true;
        tread.receiveShadow = true;
        stairGroup.add(tread);
      }
      // Stringer beam & banister rail
      const railSlope = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.1, 4.95), railMat);
      railSlope.position.set(-2.88, FLOOR2_Y * 0.5 + 0.65, -0.15);
      railSlope.rotation.x = Math.atan2(FLOOR2_Y, 3.6);
      stairGroup.add(railSlope);
      roomShellGroup.add(stairGroup);
    }

    // Update level visibility of furniture items (if toggled down to 1 floor, hide 2F items cleanly without deleting!)
    placedEntries.forEach((entry) => {
      entry.mesh.visible = hasTwoFloors || entry.data.y < 3.0;
    });
  }

  function applyLightingMood(moodId) {
    if (moodId === 'snow_daylight') {
      decScene.background.set(0xb8d4eb);
      decScene.fog.color.set(0xc8dfef);
      skyDomeMat.color.set(0xb8d8f0);
      hemiLight.color.set(0xf0f7ff);
      hemiLight.groundColor.set(0x9a8978);
      hemiLight.intensity = 1.25;
      keyLight.color.set(0xfff5e4);
      keyLight.intensity = 1.8;
      fillLight1F.intensity = 1.3;
      fillLight2F.intensity = 1.3;
    } else if (moodId === 'pink_sunset') {
      decScene.background.set(0x523154);
      decScene.fog.color.set(0x633a5e);
      skyDomeMat.color.set(0x965070);
      hemiLight.color.set(0xffcde2);
      hemiLight.groundColor.set(0x6c4c42);
      hemiLight.intensity = 1.05;
      keyLight.color.set(0xffbfa0);
      keyLight.intensity = 1.6;
      fillLight1F.intensity = 2.0;
      fillLight2F.intensity = 1.7;
    } else if (moodId === 'aurora_night') {
      decScene.background.set(0x0b1a2e);
      decScene.fog.color.set(0x102438);
      skyDomeMat.color.set(0x0e2a3c);
      hemiLight.color.set(0x74d8c8);
      hemiLight.groundColor.set(0x463a42);
      hemiLight.intensity = 0.82;
      keyLight.color.set(0xa4e2e8);
      keyLight.intensity = 1.05;
      fillLight1F.intensity = 2.4;
      fillLight2F.intensity = 2.1;
    } else if (moodId === 'candle_hearth') {
      decScene.background.set(0x0e111b);
      decScene.fog.color.set(0x141724);
      skyDomeMat.color.set(0x141826);
      hemiLight.color.set(0x8a92b2);
      hemiLight.groundColor.set(0x4a3122);
      hemiLight.intensity = 0.52;
      keyLight.color.set(0xffb56b);
      keyLight.intensity = 0.85;
      fillLight1F.intensity = 3.0;
      fillLight2F.intensity = 2.4;
    } else {
      decScene.background.set(0x1b2944);
      decScene.fog.color.set(0x21304d);
      skyDomeMat.color.set(0x243b64);
      hemiLight.color.set(0xc9defc);
      hemiLight.groundColor.set(0x755540);
      hemiLight.intensity = 0.98;
      keyLight.color.set(0xffe0b2);
      keyLight.intensity = 1.55;
      fillLight1F.intensity = 2.35;
      fillLight2F.intensity = 2.0;
    }
  }

  // ------------------------------------------------------------------------
  // FURNITURE INSTANCE MANAGEMENT
  // ------------------------------------------------------------------------
  function createEntryFromData(itemData) {
    const mesh = createFurnitureMesh(itemData.typeId, itemData.swatchId || 'default');
    mesh.position.set(itemData.x, itemData.y, itemData.z);
    mesh.rotation.y = itemData.rotY || 0;
    mesh.scale.setScalar(itemData.scale || 1);
    mesh.visible = roomState.floors === 2 || itemData.y < 3.0;
    const uid = nextUid++;
    mesh.userData.entryUid = uid;
    mesh.traverse((child) => {
      if (child.isMesh) child.userData.entryUid = uid;
    });
    furnitureGroup.add(mesh);
    const entry = { uid, data: itemData, mesh };
    placedEntries.push(entry);
    return entry;
  }

  function rebuildAllFurniture() {
    disposeGroupChildren(furnitureGroup);
    placedEntries = [];
    selectedEntry = null;
    roomState.items.forEach((it) => createEntryFromData(it));
    updateSelectionRing();
  }

  function selectEntry(entry) {
    selectedEntry = entry || null;
    updateSelectionRing();
    updateInspectorUi();
  }

  function updateSelectionRing() {
    if (!selectedEntry || studioMode !== 'edit') {
      selectionRing.visible = false;
      return;
    }
    selectionRing.visible = true;
    selectionRing.position.set(selectedEntry.data.x, selectedEntry.data.y + 0.025, selectedEntry.data.z);
    selectionRing.scale.setScalar(Math.max(0.75, selectedEntry.data.scale || 1));
  }

  function addFurnitureToRoom(typeId) {
    const meta = FURNITURE_CATALOG.find((c) => c.id === typeId);
    if (!meta) return;
    pushUndo();
    const targetFloor = roomState.floors === 2 && placeFloorTarget === 2 ? 2 : 1;
    const baseFloorY = targetFloor === 2 ? FLOOR2_Y : 0;
    const y = Number((baseFloorY + (meta.defaultY || 0)).toFixed(2));
    const jitterAngle = (placedEntries.length % 8) * (Math.PI / 4);
    const rad = placedEntries.length === 0 ? 0 : 0.75 + Math.floor(placedEntries.length / 8) * 0.45;
    const itemData = {
      typeId,
      x: Number((0.4 + Math.cos(jitterAngle) * Math.min(2.2, rad)).toFixed(2)),
      y,
      z: Number((0.3 + Math.sin(jitterAngle) * Math.min(2.0, rad)).toFixed(2)),
      rotY: 0,
      scale: 1,
      swatchId: 'default'
    };
    roomState.items.push(itemData);
    const entry = createEntryFromData(itemData);
    selectEntry(entry);
    onPlayChime?.();
    onShowToast?.(`✨ 已在 ${targetFloor}F 摆放「${meta.name}」— 可直接拖拽移动，保存后还能切到第三人称视角去逛哦！`, 3200);
  }

  function rebuildSelectedMeshForSwatch(newSwatchId) {
    if (!selectedEntry) return;
    pushUndo();
    const d = selectedEntry.data;
    d.swatchId = newSwatchId;
    furnitureGroup.remove(selectedEntry.mesh);
    const freshMesh = createFurnitureMesh(d.typeId, newSwatchId);
    freshMesh.position.set(d.x, d.y, d.z);
    freshMesh.rotation.y = d.rotY || 0;
    freshMesh.scale.setScalar(d.scale || 1);
    freshMesh.userData.entryUid = selectedEntry.uid;
    freshMesh.traverse((child) => {
      if (child.isMesh) child.userData.entryUid = selectedEntry.uid;
    });
    furnitureGroup.add(freshMesh);
    selectedEntry.mesh = freshMesh;
    updateInspectorUi();
    onPlayChime?.();
  }

  // ------------------------------------------------------------------------
  // UI RENDERING & SYNCHRONIZATION
  // ------------------------------------------------------------------------
  function renderCatalogGrid(groupKey) {
    const cat = groupKey === 'furniture' ? furnCat : decorCat;
    const q = (groupKey === 'furniture' ? furnSearch : decorSearch).trim().toLowerCase();
    const gridEl = groupKey === 'furniture' ? furnGridEl : decorGridEl;
    if (!gridEl) return;

    const groupCats = FURNITURE_MAIN_GROUPS[groupKey] || [];
    const filtered = FURNITURE_CATALOG.filter((item) => {
      if (!groupCats.includes(item.category)) return false;
      if (cat !== 'all' && item.category !== cat) return false;
      if (q && !item.name.toLowerCase().includes(q) && !item.desc.toLowerCase().includes(q)) return false;
      return true;
    });

    if (filtered.length === 0) {
      gridEl.innerHTML = `<div class="dec-empty-tip">暂无匹配项，请尝试切换分类或清空搜索词～</div>`;
      return;
    }

    gridEl.innerHTML = filtered
      .map(
        (item) => `
      <button type="button" class="dec-item-card" data-dec-add="${item.id}" title="${item.desc}">
        <span class="dec-item-icon">${item.icon}</span>
        <span class="dec-item-name">${item.name}</span>
      </button>`
      )
      .join('');
  }

  function renderSchemesList() {
    if (!schemesListEl) return;
    const { rec } = ensureHouseRecord(activeHouseId);
    schemesListEl.innerHTML = rec.schemes
      .map((s) => {
        const activeCls = s.id === activeSchemeId ? 'is-active' : '';
        const count = s.data?.items?.length || 0;
        const floorsText = s.data?.floors === 2 ? '两层' : '一层';
        return `
          <div class="dec-scheme-row ${activeCls}">
            <button type="button" class="dec-scheme-load" data-dec-load-scheme="${s.id}">
              <span class="dec-sch-name">${s.builtin ? '🏛️ ' : '✨ '}${s.name}</span>
              <span class="dec-sch-meta">${floorsText} · ${count} 件物品</span>
            </button>
            ${
              s.builtin
                ? `<span class="dec-sch-lock" title="永久保留原版设计">保留</span>`
                : `<button type="button" class="dec-sch-del" data-dec-del-scheme="${s.id}" title="删除此方案">🗑️</button>`
            }
          </div>`;
      })
      .join('');
  }

  function syncAllConfigUi() {
    floorCountBtns.forEach((b) => b.classList.toggle('is-active', Number(b.dataset.decFloorCount) === roomState.floors));
    if (floor2ShapesBlockEl) floor2ShapesBlockEl.hidden = roomState.floors !== 2;

    document.querySelectorAll('[data-dec-f1-shape]').forEach((b) => b.classList.toggle('is-active', b.dataset.decF1Shape === roomState.floor1Shape));
    document.querySelectorAll('[data-dec-f2-shape]').forEach((b) => b.classList.toggle('is-active', b.dataset.decF2Shape === roomState.floor2Shape));

    const activeWall = matFloorTarget === '2' ? roomState.floor2WallMat : roomState.floor1WallMat;
    const activeFloor = matFloorTarget === '2' ? roomState.floor2FloorMat : roomState.floor1FloorMat;
    document.querySelectorAll('[data-dec-wall]').forEach((b) => b.classList.toggle('is-active', b.dataset.decWall === activeWall));
    document.querySelectorAll('[data-dec-floor]').forEach((b) => b.classList.toggle('is-active', b.dataset.decFloor === activeFloor));
    document.querySelectorAll('[data-dec-window]').forEach((b) => b.classList.toggle('is-active', b.dataset.decWindow === roomState.windowStyle));
    document.querySelectorAll('[data-dec-curtain]').forEach((b) => b.classList.toggle('is-active', b.dataset.decCurtain === roomState.curtainStyle));
    document.querySelectorAll('[data-dec-mood]').forEach((b) => b.classList.toggle('is-active', b.dataset.decMood === roomState.lightingMood));

    matTargetBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.decMatTarget === matFloorTarget));
    furnFloorBtns.forEach((b) => b.classList.toggle('is-active', Number(b.dataset.decPlaceFloor) === placeFloorTarget));

    if (btnEncloseToggle) {
      btnEncloseToggle.textContent = roomState.enclosed ? '🪟 切回剖面观赏' : '🏠 封闭四面墙体';
    }
    btnModeEdit?.classList.toggle('active', studioMode === 'edit');
    btnModeRoam?.classList.toggle('active', studioMode === 'roam');
    renderSchemesList();
  }

  function updateInspectorUi() {
    if (!inspectorEl) return;
    if (!selectedEntry || studioMode !== 'edit') {
      inspectorEl.hidden = true;
      return;
    }
    inspectorEl.hidden = false;
    const d = selectedEntry.data;
    const meta = FURNITURE_CATALOG.find((c) => c.id === d.typeId);
    if (insTitleEl) insTitleEl.textContent = `${meta ? meta.icon : '🪑'} ${meta ? meta.name : d.typeId}`;
    if (insYSlider) insYSlider.value = String(d.y);
    if (insYValEl) insYValEl.textContent = `${Number(d.y).toFixed(2)}m`;
    const deg = Math.round((((d.rotY || 0) * 180) / Math.PI) % 360 + 360) % 360;
    if (insRotSlider) insRotSlider.value = String(deg);
    if (insRotValEl) insRotValEl.textContent = `${deg}°`;
    if (insScaleSlider) insScaleSlider.value = String(d.scale || 1);
    if (insScaleValEl) insScaleValEl.textContent = `${Number(d.scale || 1).toFixed(2)}x`;
    document.querySelectorAll('[data-dec-swatch]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.decSwatch === (d.swatchId || 'default'));
    });
  }

  function populateStaticUiOnce() {
    if (houseSelect && houseSelect.options.length === 0) {
      houseSelect.innerHTML = DECORATABLE_HOUSES.map((h) => `<option value="${h.id}">${h.name}</option>`).join('');
    }
    if (furnCatChipsEl && furnCatChipsEl.children.length === 0) {
      const fCats = FURNITURE_CATEGORIES.filter((c) => c.group === 'furniture');
      furnCatChipsEl.innerHTML =
        `<button type="button" class="dec-cat-chip" data-dec-fcat="all">✨ 全部家具</button>` +
        fCats
          .map(
            (c) => `<button type="button" class="dec-cat-chip ${c.id === furnCat ? 'is-active' : ''}" data-dec-fcat="${c.id}">${c.icon} ${c.name}</button>`
          )
          .join('');
    }
    if (decorCatChipsEl && decorCatChipsEl.children.length === 0) {
      const dCats = FURNITURE_CATEGORIES.filter((c) => c.group === 'decor');
      decorCatChipsEl.innerHTML =
        `<button type="button" class="dec-cat-chip" data-dec-dcat="all">✨ 全部装饰</button>` +
        dCats
          .map(
            (c) => `<button type="button" class="dec-cat-chip ${c.id === decorCat ? 'is-active' : ''}" data-dec-dcat="${c.id}">${c.icon} ${c.name}</button>`
          )
          .join('');
    }
    if (floor1ShapesGridEl && floor1ShapesGridEl.children.length === 0) {
      floor1ShapesGridEl.innerHTML = FLOOR1_SHAPES.map(
        (s) => `<button type="button" class="dec-mat-chip" data-dec-f1-shape="${s.id}" title="${s.desc}">${s.icon} ${s.name}</button>`
      ).join('');
    }
    if (floor2ShapesGridEl && floor2ShapesGridEl.children.length === 0) {
      floor2ShapesGridEl.innerHTML = FLOOR2_SHAPES.map(
        (s) => `<button type="button" class="dec-mat-chip" data-dec-f2-shape="${s.id}" title="${s.desc}">${s.icon} ${s.name}</button>`
      ).join('');
    }
    if (wallsGridEl && wallsGridEl.children.length === 0) {
      wallsGridEl.innerHTML = WALL_MATERIALS.map(
        (w) => `<button type="button" class="dec-mat-chip" data-dec-wall="${w.id}"><span class="dec-dot" style="background:${w.color}"></span>${w.icon} ${w.name}</button>`
      ).join('');
    }
    if (floorsGridEl && floorsGridEl.children.length === 0) {
      floorsGridEl.innerHTML = FLOOR_MATERIALS.map(
        (f) => `<button type="button" class="dec-mat-chip" data-dec-floor="${f.id}"><span class="dec-dot" style="background:${f.color}"></span>${f.icon} ${f.name}</button>`
      ).join('');
    }
    if (windowsGridEl && windowsGridEl.children.length === 0) {
      windowsGridEl.innerHTML = WINDOW_STYLES.map(
        (w) => `<button type="button" class="dec-mat-chip" data-dec-window="${w.id}">${w.icon} ${w.name}</button>`
      ).join('');
    }
    if (curtainsGridEl && curtainsGridEl.children.length === 0) {
      curtainsGridEl.innerHTML = CURTAIN_STYLES.map(
        (c) => `<button type="button" class="dec-mat-chip" data-dec-curtain="${c.id}">${c.icon} ${c.name}</button>`
      ).join('');
    }
    if (moodsGridEl && moodsGridEl.children.length === 0) {
      moodsGridEl.innerHTML = LIGHTING_MOODS.map(
        (m) => `<button type="button" class="dec-mat-chip" data-dec-mood="${m.id}">${m.icon} ${m.name}</button>`
      ).join('');
    }
    if (templatesGridEl && templatesGridEl.children.length === 0) {
      templatesGridEl.innerHTML = STARTER_TEMPLATES.map(
        (t) => `<button type="button" class="dec-tpl-card" data-dec-tpl="${t.id}"><div class="dec-tpl-title">${t.icon} ${t.name}</div><div class="dec-tpl-desc">${t.desc}</div></button>`
      ).join('');
    }
    if (insSwatchRow && insSwatchRow.children.length === 0) {
      insSwatchRow.innerHTML = FURNITURE_SWATCHES.map(
        (s) => `<button type="button" class="dec-swatch-dot" data-dec-swatch="${s.id}" title="${s.name}" style="background:${s.preview}"></button>`
      ).join('');
    }
    if (roamAvatarStrip && roamAvatarStrip.children.length === 0) {
      roamAvatarStrip.innerHTML = ROAM_AVATAR_IDS.map((id) => {
        const av = AVATAR_CATALOG.find((a) => a.id === id);
        if (!av) return '';
        return `<button type="button" class="dec-roam-av-btn ${id === roamAvatarId ? 'is-active' : ''}" data-dec-roam-av="${av.id}" title="${av.name}">${av.icon} ${av.name.slice(0, 4)}</button>`;
      }).join('');
    }
    renderCatalogGrid('furniture');
    renderCatalogGrid('decor');
  }

  function loadHouse(houseId, specificSchemeId = null) {
    activeHouseId = houseId || 'winter_roof_suite';
    if (houseSelect) houseSelect.value = activeHouseId;
    const { rec } = ensureHouseRecord(activeHouseId);
    activeSchemeId = specificSchemeId || rec.activeSchemeId || 'default';
    const sch = rec.schemes.find((s) => s.id === activeSchemeId) || rec.schemes[0];
    activeSchemeId = sch.id;
    roomState = normalizeHouseConfig(sch.data, activeHouseId);
    undoStack = [];
    rebuildRoomShell();
    rebuildAllFurniture();
    syncAllConfigUi();
    updateInspectorUi();
  }

  function setCameraView(preset) {
    viewBtns.forEach((b) => b.classList.toggle('active', b.dataset.decView === preset));
    if (preset === 'floor1') {
      placeFloorTarget = 1;
      tgtCamTarget.set(0.2, 1.35, 0.0);
      tgtYaw = 0.65;
      tgtPitch = 0.36;
      tgtDist = 9.2;
    } else if (preset === 'floor2') {
      if (roomState.floors !== 2) {
        onShowToast?.('当前房子只有一层，可在「🏠 房型楼层」一键开启两层哦～', 2600);
        return;
      }
      placeFloorTarget = 2;
      tgtCamTarget.set(0.3, FLOOR2_Y + 1.25, -0.35);
      tgtYaw = 0.62;
      tgtPitch = 0.42;
      tgtDist = 9.6;
    } else {
      tgtCamTarget.set(0.0, roomState.floors === 2 ? 2.85 : 1.55, -0.3);
      tgtYaw = 0.72;
      tgtPitch = 0.42;
      tgtDist = roomState.floors === 2 ? 14.2 : 11.4;
    }
    syncAllConfigUi();
  }

  // ------------------------------------------------------------------------
  // THIRD-PERSON WALKTHROUGH MODE INSIDE DECORATED 1F & 2F HOUSE
  // ------------------------------------------------------------------------
  function spawnRoamAvatar(avatarId) {
    if (roamAvatar) {
      decScene.remove(roamAvatar.root);
    }
    roamAvatarId = avatarId || 'fox';
    roamAvatar = createPlayableAvatar(roamAvatarId);
    roamAvatar.root.scale.setScalar(1.12);
    roamAvatar.root.position.copy(roamPos);
    roamAvatar.root.rotation.y = roamYaw;
    decScene.add(roamAvatar.root);
    roamAvatarStrip?.querySelectorAll('.dec-roam-av-btn').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.decRoamAv === roamAvatarId);
    });
  }

  function computeRoamCameraPos() {
    const focusY = roamPos.y + 0.85;
    const dist = 2.45;
    const on2F = roamPos.y >= 2.4;
    const isAFrame2F = on2F && roomState.floor2Shape === 'triangle_aframe';
    const maxX = isAFrame2F ? 2.35 : 3.8;
    const maxZ = isAFrame2F ? 2.95 : 3.15;
    const maxY = isAFrame2F ? roamPos.y + 2.25 : roamPos.y + 3.05;
    return new THREE.Vector3(
      THREE.MathUtils.clamp(roamPos.x + Math.sin(roamLookYaw) * Math.cos(roamLookPitch) * dist, -maxX, maxX),
      THREE.MathUtils.clamp(focusY + Math.sin(roamLookPitch) * 2.1, roamPos.y + 0.7, maxY),
      THREE.MathUtils.clamp(roamPos.z + Math.cos(roamLookYaw) * Math.cos(roamLookPitch) * dist, -maxZ, maxZ)
    );
  }

  function updateRoamFloorHud() {
    const on2F = roamPos.y >= 2.8;
    if (roamFloorBadge) {
      const h = DECORATABLE_HOUSES.find((d) => d.id === activeHouseId);
      roamFloorBadge.textContent = `${h ? h.name : '装修屋'} · ${on2F ? '二层漫游' : '一层漫游'}`;
    }
    if (btnRoamFloorSwitch) {
      btnRoamFloorSwitch.hidden = roomState.floors !== 2;
      btnRoamFloorSwitch.textContent = on2F ? '🪜 走回一楼' : '🪜 上二楼逛逛';
    }
  }

  function getWalkableGroundY(x, z, curY) {
    // 1. Connecting staircase zone when floors === 2: x in [-4.05, -2.85], z in [-2.25, 1.75]
    if (roomState.floors === 2 && x < -2.78 && x > -4.15 && z >= -2.3 && z <= 1.85) {
      const t = THREE.MathUtils.clamp((1.75 - z) / 3.9, 0, 1);
      return t * FLOOR2_Y;
    }
    // 2. On Upper Floor (2F)
    if (curY >= 2.4 && roomState.floors === 2) {
      return FLOOR2_Y;
    }
    // 3. On 1F Raised Platform if floor1Shape === 'attic_platform'
    if (roomState.floor1Shape === 'attic_platform' && x < 0.45 && x > -2.8 && z < -0.3 && z > -3.4) {
      if (z > -0.5) return 0.36;
      return 0.72;
    }
    return 0;
  }

  function enterRoamMode() {
    saveCurrentHouseState(true);
    studioMode = 'roam';
    selectEntry(null);
    if (drawerEl) drawerEl.hidden = true;
    if (inspectorEl) inspectorEl.hidden = true;
    if (roamHudEl) roamHudEl.hidden = false;
    document.querySelector('.dec-top-bar')?.classList.add('is-roam-hidden');
    document.querySelector('.dec-hint-pill')?.classList.add('is-roam-hidden');

    // Seal all 4 exterior walls & roof with real cutout windows for immersive strolling!
    rebuildRoomShell();
    roamPos.set(-0.75, 0, 1.15);
    roamYaw = Math.PI;
    roamLookYaw = 0.25;
    roamLookPitch = 0.2;
    roamVelY = 0;
    roamOnGround = true;
    roamPoseState.landSquash = 0;
    spawnRoamAvatar(roamAvatarId);
    decCamera.position.copy(computeRoamCameraPos());
    decCamera.lookAt(roamPos.x, roamPos.y + 0.85, roamPos.z);
    updateRoamFloorHud();
    syncAllConfigUi();
    onPlayChime?.();
    onShowToast?.('🚶 已进入第三人称漫游模式！摇杆/WASD在自己装修的家里漫步，透过窗户可看屋外冬雪与松林～', 4200);
  }

  function exitRoamMode() {
    if (studioMode !== 'roam') return;
    studioMode = 'edit';
    if (roamAvatar) {
      decScene.remove(roamAvatar.root);
      roamAvatar = null;
    }
    if (drawerEl) drawerEl.hidden = false;
    if (roamHudEl) roamHudEl.hidden = true;
    document.querySelector('.dec-top-bar')?.classList.remove('is-roam-hidden');
    document.querySelector('.dec-hint-pill')?.classList.remove('is-roam-hidden');
    rebuildRoomShell();
    syncAllConfigUi();
    onPlayChime?.();
  }

  function open(houseId = null) {
    if (!overlay) return;
    populateStaticUiOnce();
    openFlag = true;
    studioMode = 'edit';
    if (drawerEl) drawerEl.hidden = false;
    if (roamHudEl) roamHudEl.hidden = true;
    document.querySelector('.dec-top-bar')?.classList.remove('is-roam-hidden');
    document.querySelector('.dec-hint-pill')?.classList.remove('is-roam-hidden');

    overlay.hidden = false;
    overlay.classList.add('is-open');
    document.body.classList.add('subworld-active');
    loadHouse(houseId || activeHouseId || 'winter_roof_suite');
    setCameraView('isometric');
    resize();
    onPlayChime?.();
    onShowToast?.('🏡 全屋自由装修工坊：每套房支持一层/两层独立房型与壁纸，保存后可直接第三人称进去逛！', 4400);
  }

  function openHouseByKeyword(text) {
    if (!text) return false;
    for (const entry of HOUSE_KEYWORDS) {
      if (entry.keys.some((k) => text.includes(k))) {
        open(entry.id);
        return true;
      }
    }
    return false;
  }

  function close() {
    if (!openFlag) return;
    if (studioMode === 'roam') exitRoamMode();
    saveCurrentHouseState(true);
    openFlag = false;
    overlay.hidden = true;
    overlay.classList.remove('is-open');
    document.body.classList.remove('subworld-active');
    modeDrag = 'none';
  }

  function resize() {
    if (!openFlag) return;
    decCamera.aspect = Math.max(0.5, window.innerWidth / Math.max(1, window.innerHeight));
    decCamera.updateProjectionMatrix();
  }

  function render(renderer, dt, elapsed) {
    if (!openFlag) return;
    const stepDt = Math.min(dt, 0.05);

    // Outdoor snow crystals drift gently outside every window
    const arr = snowGeo.attributes.position.array;
    for (let i = 0; i < snowCount; i++) {
      arr[i * 3 + 1] -= stepDt * (0.8 + (i % 4) * 0.2);
      arr[i * 3] += Math.sin(elapsed * 0.8 + i) * stepDt * 0.2;
      if (arr[i * 3 + 1] < 0) arr[i * 3 + 1] = 15.5;
    }
    snowGeo.attributes.position.needsUpdate = true;

    furnitureGroup.traverse((obj) => {
      if (obj.userData.animFlame !== undefined) {
        const w = Math.sin(elapsed * 10 + obj.userData.animFlame * 1.9);
        obj.scale.set(1 + w * 0.14, 1 + w * 0.25, 1);
      } else if (obj.userData.animTwinkle !== undefined && obj.material && obj.material.emissiveIntensity !== undefined) {
        obj.material.emissiveIntensity = 0.7 + 0.65 * Math.sin(elapsed * 2.8 + obj.userData.animTwinkle);
      } else if (obj.userData.animBreathe !== undefined) {
        obj.scale.y = 0.68 * (1 + Math.sin(elapsed * 2.2) * 0.04);
      }
    });

    if (studioMode === 'roam' && roamAvatar) {
      // Combine WASD + Joystick relative to Third-Person camera look yaw
      let inX = roamJoyVec.x;
      let inZ = roamJoyVec.y;
      if (roamKeysHeld.has('KeyA') || roamKeysHeld.has('ArrowLeft')) inX -= 1;
      if (roamKeysHeld.has('KeyD') || roamKeysHeld.has('ArrowRight')) inX += 1;
      if (roamKeysHeld.has('KeyW') || roamKeysHeld.has('ArrowUp')) inZ -= 1;
      if (roamKeysHeld.has('KeyS') || roamKeysHeld.has('ArrowDown')) inZ += 1;

      const mag = Math.hypot(inX, inZ);
      let moveDist = 0;
      if (mag > 0.05) {
        const nx = inX / Math.max(1, mag);
        const nz = inZ / Math.max(1, mag);
        const fwdX = -Math.sin(roamLookYaw);
        const fwdZ = -Math.cos(roamLookYaw);
        const rgtX = Math.cos(roamLookYaw);
        const rgtZ = -Math.sin(roamLookYaw);
        const dirX = fwdX * -nz + rgtX * nx;
        const dirZ = fwdZ * -nz + rgtZ * nx;
        const speed = (roamRunning ? 4.4 : 2.6) * Math.min(1, mag);

        const nextX = THREE.MathUtils.clamp(roamPos.x + dirX * speed * stepDt, -3.75, 3.75);
        const nextZ = THREE.MathUtils.clamp(roamPos.z + dirZ * speed * stepDt, -3.05, 3.05);
        moveDist = Math.hypot(nextX - roamPos.x, nextZ - roamPos.z);
        roamPos.x = nextX;
        roamPos.z = nextZ;

        const targetAngle = Math.atan2(dirX, dirZ);
        let diff = targetAngle - roamYaw;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        roamYaw += diff * Math.min(1, stepDt * 12);
      }

      const groundY = getWalkableGroundY(roamPos.x, roamPos.z, roamPos.y);
      if (!roamOnGround || roamPos.y > groundY + 0.04) {
        roamVelY -= 13.5 * stepDt;
        roamPos.y += roamVelY * stepDt;
        if (roamPos.y <= groundY) {
          roamPos.y = groundY;
          roamVelY = 0;
          roamOnGround = true;
          roamPoseState.landSquash = 0.85;
        }
      } else {
        roamPos.y = THREE.MathUtils.lerp(roamPos.y, groundY, Math.min(1, stepDt * 16));
      }
      if (roamPoseState.landSquash > 0) {
        roamPoseState.landSquash = Math.max(0, roamPoseState.landSquash - stepDt * 5.5);
      }

      roamAvatar.root.position.copy(roamPos);
      roamAvatar.root.rotation.y = roamYaw;
      roamPoseState.speedNorm = mag > 0.05 ? Math.min(1, mag) : 0;
      roamPoseState.isRunning = roamRunning && mag > 0.1;
      roamPoseState.onGround = roamOnGround;
      roamPoseState.velY = roamVelY;
      roamPoseState.frameMoveDist = moveDist;
      animateAvatarPose(roamAvatar, roamPoseState, stepDt, elapsed);
      updateRoamFloorHud();

      // Smooth interior third-person follow camera clamped safely inside room walls & A-frame ceiling
      const desiredCam = computeRoamCameraPos();
      decCamera.position.lerp(desiredCam, Math.min(1, stepDt * 12));
      decCamera.lookAt(roamPos.x, roamPos.y + 0.85, roamPos.z);
    } else {
      if (selectionRing.visible) selectionRing.rotation.z = elapsed * 0.85;
      camYaw = THREE.MathUtils.lerp(camYaw, tgtYaw, Math.min(1, stepDt * 10));
      camPitch = THREE.MathUtils.lerp(camPitch, tgtPitch, Math.min(1, stepDt * 10));
      camDist = THREE.MathUtils.lerp(camDist, tgtDist, Math.min(1, stepDt * 10));
      camTarget.lerp(tgtCamTarget, Math.min(1, stepDt * 10));

      const horiz = Math.cos(camPitch) * camDist;
      decCamera.position.set(
        camTarget.x + Math.sin(camYaw) * horiz,
        camTarget.y + Math.sin(camPitch) * camDist,
        camTarget.z + Math.cos(camYaw) * horiz
      );
      decCamera.lookAt(camTarget);
    }

    renderer.render(decScene, decCamera);
  }

  // ------------------------------------------------------------------------
  // DOM & 3D INTERACTION WIRING
  // ------------------------------------------------------------------------
  houseSelect?.addEventListener('change', () => {
    saveCurrentHouseState(true);
    loadHouse(houseSelect.value);
    onPlayChime?.();
  });

  btnModeEdit?.addEventListener('click', exitRoamMode);
  btnModeRoam?.addEventListener('click', enterRoamMode);
  btnRoamBackEdit?.addEventListener('click', exitRoamMode);

  btnDrawerToggle?.addEventListener('click', () => {
    drawerCollapsed = !drawerCollapsed;
    drawerEl?.classList.toggle('is-collapsed', drawerCollapsed);
    btnDrawerToggle.textContent = drawerCollapsed ? '◀ 展开面板' : '▶ 收起面板';
  });

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.decTab;
      tabBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      tabPanes.forEach((p) => p.classList.toggle('is-active', p.dataset.decPane === targetTab));
    });
  });

  furnFloorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      placeFloorTarget = Number(btn.dataset.decPlaceFloor || 1);
      syncAllConfigUi();
    });
  });

  furnSearchInput?.addEventListener('input', () => {
    furnSearch = furnSearchInput.value || '';
    renderCatalogGrid('furniture');
  });

  decorSearchInput?.addEventListener('input', () => {
    decorSearch = decorSearchInput.value || '';
    renderCatalogGrid('decor');
  });

  furnCatChipsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dec-fcat]');
    if (!btn) return;
    furnCat = btn.dataset.decFcat;
    furnCatChipsEl.querySelectorAll('.dec-cat-chip').forEach((b) => b.classList.toggle('is-active', b === btn));
    renderCatalogGrid('furniture');
  });

  decorCatChipsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dec-dcat]');
    if (!btn) return;
    decorCat = btn.dataset.decDcat;
    decorCatChipsEl.querySelectorAll('.dec-cat-chip').forEach((b) => b.classList.toggle('is-active', b === btn));
    renderCatalogGrid('decor');
  });

  furnGridEl?.addEventListener('click', (e) => {
    const card = e.target.closest('[data-dec-add]');
    if (card) addFurnitureToRoom(card.dataset.decAdd);
  });

  decorGridEl?.addEventListener('click', (e) => {
    const card = e.target.closest('[data-dec-add]');
    if (card) addFurnitureToRoom(card.dataset.decAdd);
  });

  // Floor count (1层 / 2层)
  floorCountBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const n = Number(btn.dataset.decFloorCount || 1);
      if (n === roomState.floors) return;
      pushUndo();
      roomState.floors = n;
      if (n === 1) placeFloorTarget = 1;
      rebuildRoomShell();
      syncAllConfigUi();
      onPlayChime?.();
      onShowToast?.(n === 2 ? '🏠 已开启两层结构！可单独设置一层与二层不同房型和壁纸～' : '🏠 已切换为一层结构（二层摆设将安全保留隐藏）', 3000);
    });
  });

  // Floor 1 & Floor 2 Independent Room Shape Pickers
  floor1ShapesGridEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dec-f1-shape]');
    if (!btn) return;
    const nextShape = btn.dataset.decF1Shape;
    if (!nextShape || nextShape === roomState.floor1Shape) return;
    pushUndo();
    roomState.floor1Shape = nextShape;
    roomState.items.forEach((it) => {
      if (it.y > 0.35 && it.y < 1.35) {
        if (it._platY === undefined) it._platY = it.y;
        it.y = nextShape === 'attic_platform' ? it._platY : 0;
      }
    });
    rebuildRoomShell();
    rebuildAllFurniture();
    syncAllConfigUi();
    updateInspectorUi();
    onPlayChime?.();
  });

  floor2ShapesGridEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dec-f2-shape]');
    if (!btn) return;
    const nextShape = btn.dataset.decF2Shape;
    if (!nextShape || nextShape === roomState.floor2Shape) return;
    pushUndo();
    roomState.floor2Shape = nextShape;
    rebuildRoomShell();
    syncAllConfigUi();
    onPlayChime?.();
  });

  // Target floor selector for wallpaper & floor materials
  matTargetBtns.forEach((b) => {
    b.addEventListener('click', () => {
      matFloorTarget = b.dataset.decMatTarget;
      syncAllConfigUi();
    });
  });

  wallsGridEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dec-wall]');
    if (!btn) return;
    pushUndo();
    const val = btn.dataset.decWall;
    if (matFloorTarget === '1' || matFloorTarget === 'both') roomState.floor1WallMat = val;
    if (matFloorTarget === '2' || matFloorTarget === 'both') roomState.floor2WallMat = val;
    rebuildRoomShell();
    syncAllConfigUi();
    onPlayChime?.();
  });

  floorsGridEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dec-floor]');
    if (!btn) return;
    pushUndo();
    const val = btn.dataset.decFloor;
    if (matFloorTarget === '1' || matFloorTarget === 'both') roomState.floor1FloorMat = val;
    if (matFloorTarget === '2' || matFloorTarget === 'both') roomState.floor2FloorMat = val;
    rebuildRoomShell();
    syncAllConfigUi();
    onPlayChime?.();
  });

  windowsGridEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dec-window]');
    if (!btn) return;
    pushUndo();
    roomState.windowStyle = btn.dataset.decWindow;
    rebuildRoomShell();
    syncAllConfigUi();
    onPlayChime?.();
  });

  curtainsGridEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dec-curtain]');
    if (!btn) return;
    pushUndo();
    roomState.curtainStyle = btn.dataset.decCurtain;
    rebuildRoomShell();
    syncAllConfigUi();
    onPlayChime?.();
  });

  moodsGridEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dec-mood]');
    if (!btn) return;
    pushUndo();
    roomState.lightingMood = btn.dataset.decMood;
    applyLightingMood(roomState.lightingMood);
    syncAllConfigUi();
    onPlayChime?.();
  });

  btnEncloseToggle?.addEventListener('click', () => {
    pushUndo();
    roomState.enclosed = !roomState.enclosed;
    rebuildRoomShell();
    syncAllConfigUi();
    onPlayChime?.();
  });

  viewBtns.forEach((b) => {
    b.addEventListener('click', () => setCameraView(b.dataset.decView));
  });

  btnUndo?.addEventListener('click', applyUndo);
  btnSave?.addEventListener('click', () => saveCurrentHouseState(false));
  btnClose?.addEventListener('click', close);

  // Scheme Manager Actions (Preserving Built-In Default + Unlimited Named Custom Schemes!)
  schemesListEl?.addEventListener('click', (e) => {
    const delBtn = e.target.closest('[data-dec-del-scheme]');
    if (delBtn) {
      const delId = delBtn.dataset.decDelScheme;
      const { store, rec } = ensureHouseRecord(activeHouseId);
      const idx = rec.schemes.findIndex((s) => s.id === delId);
      if (idx >= 0 && !rec.schemes[idx].builtin) {
        rec.schemes.splice(idx, 1);
        if (activeSchemeId === delId) {
          activeSchemeId = rec.schemes[0].id;
          rec.activeSchemeId = activeSchemeId;
        }
        localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(store));
        loadHouse(activeHouseId, activeSchemeId);
        onShowToast?.('🗑️ 已删除该套方案，原版设计依然保留～', 2200);
      }
      return;
    }

    const loadBtn = e.target.closest('[data-dec-load-scheme]');
    if (loadBtn) {
      const targetId = loadBtn.dataset.decLoadScheme;
      const { store, rec } = ensureHouseRecord(activeHouseId);
      rec.activeSchemeId = targetId;
      try {
        localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(store));
      } catch {
        // ignore
      }
      loadHouse(activeHouseId, targetId);
      onPlayChime?.();
    }
  });

  function createNamedScheme(copyCurrent) {
    const rawName = (schemeNameInput?.value || '').trim();
    const { store, rec } = ensureHouseRecord(activeHouseId);
    const schemeName = rawName || `装修方案 ${rec.schemes.length}`;
    const newId = `sch_${Date.now()}`;
    const data = copyCurrent ? cloneStateData(roomState) : buildDefaultConfigForHouse(activeHouseId);
    rec.schemes.push({ id: newId, name: schemeName, builtin: false, data });
    rec.activeSchemeId = newId;
    activeSchemeId = newId;
    if (schemeNameInput) schemeNameInput.value = '';
    try {
      localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(store));
    } catch {
      // ignore
    }
    loadHouse(activeHouseId, newId);
    onPlayChime?.();
    onShowToast?.(`✨ 已创建并保存方案「${schemeName}」！`, 2800);
  }

  btnSchemeNew?.addEventListener('click', () => createNamedScheme(false));
  btnSchemeClone?.addEventListener('click', () => createNamedScheme(true));

  templatesGridEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dec-tpl]');
    if (!btn) return;
    const tpl = STARTER_TEMPLATES.find((t) => t.id === btn.dataset.decTpl);
    if (!tpl) return;
    pushUndo();
    roomState = normalizeHouseConfig(tpl, activeHouseId);
    rebuildRoomShell();
    rebuildAllFurniture();
    syncAllConfigUi();
    updateInspectorUi();
    onPlayChime?.();
    onShowToast?.(`✨ 已套用样板间「${tpl.name}」（记得点右上角💾保存为方案哦）`, 3200);
  });

  btnClearItems?.addEventListener('click', () => {
    pushUndo();
    roomState.items = [];
    rebuildAllFurniture();
    updateInspectorUi();
    onShowToast?.('🧹 已清空当前室内摆设', 2200);
  });

  btnResetHouse?.addEventListener('click', () => {
    pushUndo();
    roomState = buildDefaultConfigForHouse(activeHouseId);
    rebuildRoomShell();
    rebuildAllFurniture();
    syncAllConfigUi();
    updateInspectorUi();
    onPlayChime?.();
    onShowToast?.('🔄 已切回本屋原版默认精致装修！', 2600);
  });

  // Bottom Inspector Controls
  insLevelBtns.forEach((b) => {
    b.addEventListener('click', () => {
      if (!selectedEntry) return;
      pushUndo();
      const y = Number(b.dataset.decLevelY || 0);
      selectedEntry.data.y = y;
      selectedEntry.mesh.position.y = y;
      updateSelectionRing();
      updateInspectorUi();
    });
  });

  insYSlider?.addEventListener('input', () => {
    if (!selectedEntry) return;
    const y = Number(insYSlider.value);
    selectedEntry.data.y = y;
    selectedEntry.mesh.position.y = y;
    updateSelectionRing();
    if (insYValEl) insYValEl.textContent = `${y.toFixed(2)}m`;
  });

  insRotSlider?.addEventListener('input', () => {
    if (!selectedEntry) return;
    const deg = Number(insRotSlider.value);
    const rad = (deg * Math.PI) / 180;
    selectedEntry.data.rotY = rad;
    selectedEntry.mesh.rotation.y = rad;
    if (insRotValEl) insRotValEl.textContent = `${deg}°`;
  });

  insScaleSlider?.addEventListener('input', () => {
    if (!selectedEntry) return;
    const sc = Number(insScaleSlider.value);
    selectedEntry.data.scale = sc;
    selectedEntry.mesh.scale.setScalar(sc);
    updateSelectionRing();
    if (insScaleValEl) insScaleValEl.textContent = `${sc.toFixed(2)}x`;
  });

  btnInsRotLeft?.addEventListener('click', () => {
    if (!selectedEntry) return;
    pushUndo();
    selectedEntry.data.rotY = (selectedEntry.data.rotY || 0) - Math.PI / 4;
    selectedEntry.mesh.rotation.y = selectedEntry.data.rotY;
    updateInspectorUi();
  });

  btnInsRotRight?.addEventListener('click', () => {
    if (!selectedEntry) return;
    pushUndo();
    selectedEntry.data.rotY = (selectedEntry.data.rotY || 0) + Math.PI / 4;
    selectedEntry.mesh.rotation.y = selectedEntry.data.rotY;
    updateInspectorUi();
  });

  insSwatchRow?.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-dec-swatch]');
    if (dot) rebuildSelectedMeshForSwatch(dot.dataset.decSwatch);
  });

  btnInsDup?.addEventListener('click', () => {
    if (!selectedEntry) return;
    pushUndo();
    const copy = {
      ...selectedEntry.data,
      x: THREE.MathUtils.clamp(selectedEntry.data.x + 0.55, -3.85, 3.85),
      z: THREE.MathUtils.clamp(selectedEntry.data.z + 0.45, -3.25, 3.25)
    };
    roomState.items.push(copy);
    const entry = createEntryFromData(copy);
    selectEntry(entry);
    onPlayChime?.();
  });

  btnInsDel?.addEventListener('click', () => {
    if (!selectedEntry) return;
    pushUndo();
    const idx = placedEntries.indexOf(selectedEntry);
    if (idx >= 0) placedEntries.splice(idx, 1);
    const dIdx = roomState.items.indexOf(selectedEntry.data);
    if (dIdx >= 0) roomState.items.splice(dIdx, 1);
    furnitureGroup.remove(selectedEntry.mesh);
    selectEntry(null);
    onShowToast?.('🗑️ 已移除该件家具', 1800);
  });

  btnInsDone?.addEventListener('click', () => selectEntry(null));

  // Roam Mode Controls
  roamAvatarStrip?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dec-roam-av]');
    if (btn) spawnRoamAvatar(btn.dataset.decRoamAv);
  });

  btnRoamFloorSwitch?.addEventListener('click', () => {
    if (roomState.floors !== 2) return;
    const on2F = roamPos.y >= 2.8;
    if (on2F) {
      roamPos.set(-0.75, 0, 1.15);
    } else {
      roamPos.set(-0.55, FLOOR2_Y, 0.95);
    }
    roamYaw = Math.PI;
    roamLookYaw = 0.25;
    roamLookPitch = 0.16;
    roamVelY = 0;
    roamOnGround = true;
    roamPoseState.landSquash = 0;
    decCamera.position.copy(computeRoamCameraPos());
    decCamera.lookAt(roamPos.x, roamPos.y + 0.85, roamPos.z);
    updateRoamFloorHud();
    onPlayChime?.();
    onShowToast?.(on2F ? '🪜 已走回一楼大厅～' : '🪜 已登上二楼！', 2200);
  });

  btnRoamJump?.addEventListener('click', () => {
    if (roamOnGround) {
      roamVelY = 4.6;
      roamOnGround = false;
    }
  });

  btnRoamSprint?.addEventListener('click', () => {
    roamRunning = !roamRunning;
    btnRoamSprint.classList.toggle('is-active', roamRunning);
    btnRoamSprint.textContent = roamRunning ? '🏃 奔跑中' : '🚶 慢走中';
  });

  // Roam Virtual Joystick
  let joyDragging = false;
  function updateJoyFromClient(cx, cy) {
    if (!roamJoyBase || !roamJoyKnob) return;
    const rect = roamJoyBase.getBoundingClientRect();
    const rx = rect.left + rect.width / 2;
    const ry = rect.top + rect.height / 2;
    const maxR = rect.width * 0.4;
    const dx = cx - rx;
    const dy = cy - ry;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, maxR);
    const ang = Math.atan2(dy, dx);
    const px = Math.cos(ang) * clamped;
    const py = Math.sin(ang) * clamped;
    roamJoyKnob.style.transform = `translate(${px}px, ${py}px)`;
    roamJoyVec.set(px / maxR, py / maxR);
  }
  roamJoyBase?.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    joyDragging = true;
    roamJoyBase.setPointerCapture?.(e.pointerId);
    updateJoyFromClient(e.clientX, e.clientY);
  });
  roamJoyBase?.addEventListener('pointermove', (e) => {
    if (joyDragging) updateJoyFromClient(e.clientX, e.clientY);
  });
  const endJoy = () => {
    joyDragging = false;
    roamJoyVec.set(0, 0);
    if (roamJoyKnob) roamJoyKnob.style.transform = 'translate(0px, 0px)';
  };
  roamJoyBase?.addEventListener('pointerup', endJoy);
  roamJoyBase?.addEventListener('pointercancel', endJoy);

  // Canvas Pointer Handlers
  function getCanvasNdc(e) {
    return clientToNdc
      ? clientToNdc(e.clientX, e.clientY)
      : { x: (e.clientX / window.innerWidth) * 2 - 1, y: -(e.clientY / window.innerHeight) * 2 + 1 };
  }

  function onPointerDown(e) {
    if (!openFlag) return;
    if (e.target.closest('.dec-top-bar, .dec-drawer, .dec-inspector, .dec-hint-pill, .dec-roam-hud, button, select, input')) {
      return;
    }

    dragStartPt = { x: e.clientX, y: e.clientY };
    lastPtr = { x: e.clientX, y: e.clientY };
    hasSavedDragUndo = false;

    if (studioMode === 'roam') {
      modeDrag = 'roamLook';
      return;
    }

    if (e.button === 2) {
      modeDrag = 'pan';
      return;
    }

    const ndc = getCanvasNdc(e);
    ptrNdc.set(ndc.x, ndc.y);
    raycaster.setFromCamera(ptrNdc, decCamera);
    const hits = raycaster.intersectObjects(furnitureGroup.children, true);
    if (hits.length > 0) {
      const hitUid = hits[0].object.userData?.entryUid;
      const entry = placedEntries.find((p) => p.uid === hitUid);
      if (entry && entry.mesh.visible) {
        selectEntry(entry);
        modeDrag = 'moveItem';
        dragPlane.constant = -(entry.data.y || 0);
        if (raycaster.ray.intersectPlane(dragPlane, dragHitPt)) {
          dragOffsetXZ.set(entry.data.x - dragHitPt.x, entry.data.z - dragHitPt.z);
        } else {
          dragOffsetXZ.set(0, 0);
        }
        return;
      }
    }

    modeDrag = 'orbit';
  }

  function onPointerMove(e) {
    if (!openFlag || modeDrag === 'none') return;
    const dx = e.clientX - lastPtr.x;
    const dy = e.clientY - lastPtr.y;
    lastPtr = { x: e.clientX, y: e.clientY };

    if (modeDrag === 'roamLook') {
      roamLookYaw -= dx * 0.0055;
      roamLookPitch = THREE.MathUtils.clamp(roamLookPitch + dy * 0.0045, -0.25, 0.72);
    } else if (modeDrag === 'moveItem' && selectedEntry) {
      if (!hasSavedDragUndo && Math.hypot(e.clientX - dragStartPt.x, e.clientY - dragStartPt.y) > 4) {
        pushUndo();
        hasSavedDragUndo = true;
      }
      const ndc = getCanvasNdc(e);
      ptrNdc.set(ndc.x, ndc.y);
      raycaster.setFromCamera(ptrNdc, decCamera);
      dragPlane.constant = -(selectedEntry.data.y || 0);
      if (raycaster.ray.intersectPlane(dragPlane, dragHitPt)) {
        const nx = THREE.MathUtils.clamp(dragHitPt.x + dragOffsetXZ.x, -3.9, 3.9);
        const nz = THREE.MathUtils.clamp(dragHitPt.z + dragOffsetXZ.y, -3.3, 3.3);
        selectedEntry.data.x = nx;
        selectedEntry.data.z = nz;
        selectedEntry.mesh.position.set(nx, selectedEntry.data.y, nz);
        updateSelectionRing();
      }
    } else if (modeDrag === 'orbit') {
      tgtYaw -= dx * 0.006;
      tgtPitch = THREE.MathUtils.clamp(tgtPitch + dy * 0.005, 0.14, 1.18);
    } else if (modeDrag === 'pan') {
      const rgtX = Math.cos(camYaw);
      const rgtZ = -Math.sin(camYaw);
      tgtCamTarget.x = THREE.MathUtils.clamp(tgtCamTarget.x - rgtX * dx * 0.012, -3.5, 3.5);
      tgtCamTarget.z = THREE.MathUtils.clamp(tgtCamTarget.z - rgtZ * dx * 0.012, -3.5, 3.5);
      tgtCamTarget.y = THREE.MathUtils.clamp(tgtCamTarget.y + dy * 0.012, 0.4, 7.2);
    }
  }

  function onPointerUp(e) {
    if (!openFlag) return;
    if (modeDrag === 'orbit' && Math.hypot(e.clientX - dragStartPt.x, e.clientY - dragStartPt.y) <= 5) {
      selectEntry(null);
    }
    modeDrag = 'none';
  }

  function onWheel(e) {
    if (!openFlag || studioMode === 'roam') return;
    if (e.target.closest('.dec-drawer, .dec-inspector')) return;
    tgtDist = THREE.MathUtils.clamp(tgtDist + e.deltaY * 0.008, 4.4, 21.0);
  }

  function onKeyDown(e) {
    if (!openFlag) return;
    if (studioMode === 'roam') {
      if (e.key === 'Escape') {
        exitRoamMode();
        return;
      }
      if (e.code === 'Space' && roamOnGround) {
        roamVelY = 4.6;
        roamOnGround = false;
      }
      roamKeysHeld.add(e.code);
      return;
    }
    if (e.key === 'Escape') {
      if (selectedEntry) selectEntry(null);
      else close();
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && selectedEntry && !e.target.closest('input, select')) {
      btnInsDel?.click();
    }
  }

  function onKeyUp(e) {
    roamKeysHeld.delete(e.code);
  }

  overlay?.addEventListener('pointerdown', onPointerDown);
  overlay?.addEventListener('contextmenu', (e) => e.preventDefault());
  overlay?.addEventListener('wheel', onWheel, { passive: true });
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  return {
    open,
    close,
    isOpen: () => openFlag,
    resize,
    render,
    getHouseList: () => DECORATABLE_HOUSES,
    openHouseByKeyword,
    destroy: () => {
      close();
      overlay?.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    }
  };
}
