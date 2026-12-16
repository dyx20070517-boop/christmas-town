import * as THREE from 'three';
import { createRoundedBoxGeo } from './models/proModelingKit.js?v=202612080135';
import {
  CURTAIN_STYLES,
  DECORATABLE_HOUSES,
  FLOOR_MATERIALS,
  FURNITURE_CATALOG,
  FURNITURE_CATEGORIES,
  FURNITURE_SWATCHES,
  LIGHTING_MOODS,
  ROOM_SHAPES,
  STARTER_TEMPLATES,
  WALL_MATERIALS,
  WINDOW_STYLES,
  createFurnitureMesh,
  createMaterialForFloor,
  createMaterialForWall,
  getSurfaceTexture
} from './interiorFurnitureCatalog.js?v=202612170440';

const STORAGE_KEY = 'christmas_town_house_interiors_v1';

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

export function createHouseDecoratorStudio({ clientToNdc, onPlayChime, onShowToast }) {
  const overlay = document.getElementById('decorator-overlay');
  const houseSelect = document.getElementById('dec-house-select');
  const drawerEl = document.getElementById('dec-drawer');
  const btnDrawerToggle = document.getElementById('btn-dec-drawer-toggle');
  const tabBtns = Array.from(document.querySelectorAll('.dec-tab-btn'));
  const tabPanes = Array.from(document.querySelectorAll('.dec-tab-pane'));
  const searchInput = document.getElementById('dec-search-input');
  const catChipsWrap = document.getElementById('dec-cat-chips');
  const itemGridEl = document.getElementById('dec-item-grid');
  const shapesGridEl = document.getElementById('dec-shapes-grid');
  const wallsGridEl = document.getElementById('dec-walls-grid');
  const floorsGridEl = document.getElementById('dec-floors-grid');
  const windowsGridEl = document.getElementById('dec-windows-grid');
  const curtainsGridEl = document.getElementById('dec-curtains-grid');
  const moodsGridEl = document.getElementById('dec-moods-grid');
  const templatesGridEl = document.getElementById('dec-templates-grid');

  const btnEncloseToggle = document.getElementById('btn-dec-enclose');
  const viewBtns = Array.from(document.querySelectorAll('.dec-view-btn'));
  const btnUndo = document.getElementById('btn-dec-undo');
  const btnSave = document.getElementById('btn-dec-save');
  const btnClose = document.getElementById('btn-dec-close');
  const btnClearItems = document.getElementById('btn-dec-clear');
  const btnResetHouse = document.getElementById('btn-dec-reset');

  // Bottom selected-furniture inspector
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

  // ------------------------------------------------------------------------
  // DEDICATED THREE.JS SCENE & LIGHTING
  // ------------------------------------------------------------------------
  const decScene = new THREE.Scene();
  decScene.background = new THREE.Color(0x16243d);
  decScene.fog = new THREE.FogExp2(0x1c2b48, 0.016);

  const decCamera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 160);

  const hemiLight = new THREE.HemisphereLight(0xc8dcf8, 0x7a5b44, 0.92);
  decScene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xffdfb4, 1.55);
  keyLight.position.set(8.5, 13.5, 9.5);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.left = -8;
  keyLight.shadow.camera.right = 8;
  keyLight.shadow.camera.top = 8;
  keyLight.shadow.camera.bottom = -8;
  keyLight.shadow.bias = -0.0005;
  decScene.add(keyLight);

  const warmFillLight = new THREE.PointLight(0xffb566, 2.2, 18, 1.5);
  warmFillLight.position.set(0.5, 3.3, 0.4);
  decScene.add(warmFillLight);

  const skylightBeam = new THREE.PointLight(0xffdd9a, 1.8, 16, 1.4);
  skylightBeam.position.set(-1.2, 4.6, -1.5);
  decScene.add(skylightBeam);

  // ------------------------------------------------------------------------
  // EXTERIOR WINTER ALPINE BACKDROP (VISIBLE THROUGH WINDOWS, SKYLIGHT & GLASS WALLS)
  // ------------------------------------------------------------------------
  const exteriorGroup = new THREE.Group();
  decScene.add(exteriorGroup);

  const skyDomeMat = new THREE.MeshBasicMaterial({ color: 0x263d66, side: THREE.BackSide });
  const skyDome = new THREE.Mesh(new THREE.SphereGeometry(62, 24, 16), skyDomeMat);
  exteriorGroup.add(skyDome);

  const extGround = new THREE.Mesh(
    new THREE.CircleGeometry(46, 36),
    new THREE.MeshStandardMaterial({ color: 0xe6eff9, roughness: 0.9 })
  );
  extGround.rotation.x = -Math.PI / 2;
  extGround.position.y = -0.18;
  extGround.receiveShadow = true;
  exteriorGroup.add(extGround);

  // Ring of snowy winter pine trees around the room shell
  const extPineMat = new THREE.MeshStandardMaterial({ color: 0x264b3b, roughness: 0.85 });
  const extSnowMat = new THREE.MeshStandardMaterial({ color: 0xf4f8fe, roughness: 0.85 });
  const extTrunkMat = new THREE.MeshStandardMaterial({ color: 0x5c3a23, roughness: 0.8 });

  for (let i = 0; i < 20; i++) {
    const ang = (i / 20) * Math.PI * 2;
    const rad = 10.5 + (i % 3) * 3.8;
    const px = Math.cos(ang) * rad;
    const pz = Math.sin(ang) * rad;
    if (px > 4.5 && pz > 4.5) continue; // Keep camera front-right cutaway sightline super clear
    const scale = 0.85 + (i % 4) * 0.25;
    const tree = new THREE.Group();
    tree.position.set(px, -0.18, pz);
    tree.scale.setScalar(scale);

    const tr = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.3, 8), extTrunkMat);
    tr.position.y = 0.65;
    tree.add(tr);
    [0, 1, 2].forEach((tier) => {
      const c = new THREE.Mesh(new THREE.ConeGeometry(1.5 - tier * 0.34, 2.2 - tier * 0.25, 10), extPineMat);
      c.position.y = 1.9 + tier * 1.18;
      const cap = new THREE.Mesh(new THREE.ConeGeometry(1.18 - tier * 0.26, 0.85, 10), extSnowMat);
      cap.position.y = 2.38 + tier * 1.18;
      tree.add(c, cap);
    });
    exteriorGroup.add(tree);
  }

  // Distant snowy clock tower on the back-left (just like the reference winter suite!)
  const distantTower = new THREE.Group();
  distantTower.position.set(-10.5, -0.18, -10.2);
  const twBody = new THREE.Mesh(
    createRoundedBoxGeo(2.3, 7.6, 2.3, 0.08),
    new THREE.MeshStandardMaterial({ color: 0x9aa3b2, roughness: 0.85 })
  );
  twBody.position.y = 3.8;
  const twRoof = new THREE.Mesh(new THREE.ConeGeometry(1.85, 2.7, 4), new THREE.MeshStandardMaterial({ color: 0x87453e, roughness: 0.78 }));
  twRoof.rotation.y = Math.PI / 4;
  twRoof.position.y = 8.95;
  const twSnow = new THREE.Mesh(new THREE.ConeGeometry(1.62, 1.4, 4), extSnowMat);
  twSnow.rotation.y = Math.PI / 4;
  twSnow.position.y = 9.48;
  const twClock = new THREE.Mesh(
    new THREE.CircleGeometry(0.62, 20),
    new THREE.MeshStandardMaterial({ color: 0xfff5db, emissive: 0xffd282, emissiveIntensity: 0.85 })
  );
  twClock.position.set(0.85, 6.2, 0.85);
  twClock.rotation.y = Math.PI / 4;
  distantTower.add(twBody, twRoof, twSnow, twClock);
  exteriorGroup.add(distantTower);

  // Gently falling outdoor winter snow particles
  const snowCount = 220;
  const snowPositions = new Float32Array(snowCount * 3);
  for (let i = 0; i < snowCount; i++) {
    snowPositions[i * 3] = (Math.random() - 0.5) * 28;
    snowPositions[i * 3 + 1] = Math.random() * 14;
    snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 28;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(snowPositions, 3));
  const snowPoints = new THREE.Points(
    snowGeo,
    new THREE.PointsMaterial({ color: 0xffffff, size: 0.14, transparent: true, opacity: 0.85, depthWrite: false })
  );
  exteriorGroup.add(snowPoints);

  // ------------------------------------------------------------------------
  // STUDIO DYNAMIC ARCHITECTURAL SHELL & FURNITURE LAYER
  // ------------------------------------------------------------------------
  const roomShellGroup = new THREE.Group();
  const furnitureGroup = new THREE.Group();
  decScene.add(roomShellGroup, furnitureGroup);

  const selRingMat = new THREE.MeshBasicMaterial({
    color: 0xffd86b,
    transparent: true,
    opacity: 0.88,
    side: THREE.DoubleSide
  });
  const selectionRing = new THREE.Mesh(new THREE.RingGeometry(0.46, 0.58, 32), selRingMat);
  selectionRing.rotation.x = -Math.PI / 2;
  selectionRing.visible = false;
  decScene.add(selectionRing);

  // ------------------------------------------------------------------------
  // STUDIO STATE & PERSISTENCE
  // ------------------------------------------------------------------------
  let openFlag = false;
  let activeHouseId = 'winter_roof_suite';
  let activeCategory = 'all';
  let activeSearch = '';
  let drawerCollapsed = false;

  let roomState = {
    shape: 'attic_loft',
    wallMat: 'wood_slat',
    floorMat: 'diamond_parquet',
    windowStyle: 'french_wood',
    curtainStyle: 'garland',
    lightingMood: 'warm_twilight',
    enclosed: false,
    items: []
  };

  let placedEntries = []; // { uid, data, mesh }
  let selectedEntry = null;
  let undoStack = [];
  let nextUid = 1;

  // Spherical Camera Controller State
  const camTarget = new THREE.Vector3(0.0, 1.45, -0.35);
  const tgtCamTarget = new THREE.Vector3(0.0, 1.45, -0.35);
  let camYaw = 0.72;
  let tgtYaw = 0.72;
  let camPitch = 0.44;
  let tgtPitch = 0.44;
  let camDist = 11.4;
  let tgtDist = 11.4;

  // Pointer Drag State (Drag selected furniture OR orbit/pan camera)
  const raycaster = new THREE.Raycaster();
  const ptrNdc = new THREE.Vector2();
  const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const dragHitPt = new THREE.Vector3();
  let modeDrag = 'none'; // 'none' | 'orbit' | 'pan' | 'moveItem'
  let dragStartPt = { x: 0, y: 0 };
  let lastPtr = { x: 0, y: 0 };
  let dragOffsetXZ = new THREE.Vector2();
  let hasSavedDragUndo = false;

  function loadAllSavedHouses() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveCurrentHouseState(silent = false) {
    try {
      const all = loadAllSavedHouses();
      all[activeHouseId] = {
        shape: roomState.shape,
        wallMat: roomState.wallMat,
        floorMat: roomState.floorMat,
        windowStyle: roomState.windowStyle,
        curtainStyle: roomState.curtainStyle,
        lightingMood: roomState.lightingMood,
        enclosed: Boolean(roomState.enclosed),
        items: roomState.items.map((it) => ({
          typeId: it.typeId,
          x: Number(it.x.toFixed(3)),
          y: Number(it.y.toFixed(3)),
          z: Number(it.z.toFixed(3)),
          rotY: Number(it.rotY.toFixed(3)),
          scale: Number(it.scale.toFixed(3)),
          swatchId: it.swatchId || 'default'
        }))
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
      if (!silent) {
        const h = DECORATABLE_HOUSES.find((d) => d.id === activeHouseId);
        onPlayChime?.();
        onShowToast?.(`💾 已自动保存「${h ? h.name : activeHouseId}」的全屋装修方案！`, 2600);
      }
    } catch {
      // Ignore storage quota issues
    }
  }

  function buildDefaultConfigForHouse(houseId) {
    const house = DECORATABLE_HOUSES.find((h) => h.id === houseId) || DECORATABLE_HOUSES[0];
    const tpl = STARTER_TEMPLATES.find((t) => t.id === house.templateId) || STARTER_TEMPLATES[0];
    return {
      shape: house.shape || tpl.shape,
      wallMat: house.wallMat || tpl.wallMat,
      floorMat: house.floorMat || tpl.floorMat,
      windowStyle: house.windowStyle || tpl.windowStyle,
      curtainStyle: house.curtainStyle || tpl.curtainStyle,
      lightingMood: house.lightingMood || tpl.lightingMood,
      enclosed: false,
      items: tpl.items.map((it) => ({ ...it }))
    };
  }

  function pushUndo() {
    undoStack.push(JSON.stringify(roomState));
    if (undoStack.length > 25) undoStack.shift();
  }

  function applyUndo() {
    if (undoStack.length === 0) {
      onShowToast?.('已经是最早一步啦～', 2000);
      return;
    }
    const prev = JSON.parse(undoStack.pop());
    roomState = prev;
    selectedEntry = null;
    rebuildRoomShell();
    rebuildAllFurniture();
    syncMaterialChipsUi();
    updateInspectorUi();
    saveCurrentHouseState(true);
    onPlayChime?.();
    onShowToast?.('↩️ 已撤销上一步装修操作～', 2200);
  }

  // ------------------------------------------------------------------------
  // ARCHITECTURAL WINDOW + GARLAND + ROOM SHELL BUILDER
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
          opacity: 0.72,
          emissive: 0xffe4c2,
          emissiveIntensity: 0.25,
          roughness: 0.2,
          side: THREE.DoubleSide
        })
      : new THREE.MeshPhysicalMaterial({
          color: wMeta.tint,
          transparent: true,
          opacity: wMeta.opacity,
          roughness: winStyleId === 'frosted_snow' ? 0.45 : 0.08,
          metalness: 0.05,
          depthWrite: false,
          side: THREE.DoubleSide
        });

    const pane = new THREE.Mesh(new THREE.PlaneGeometry(width, height), glassMat);
    pane.renderOrder = 4;
    wg.add(pane);

    const frameT = winStyleId === 'frameless_glass' ? 0.035 : 0.085;
    const topF = new THREE.Mesh(new THREE.BoxGeometry(width + frameT * 2, frameT, 0.14), frameMat);
    topF.position.y = height / 2;
    const botF = topF.clone();
    botF.position.y = -height / 2;
    const sill = new THREE.Mesh(createRoundedBoxGeo(width + 0.26, 0.08, 0.24, 0.02), frameMat);
    sill.position.set(0, -height / 2 - 0.02, 0.04);
    const leftF = new THREE.Mesh(new THREE.BoxGeometry(frameT, height, 0.14), frameMat);
    leftF.position.x = -width / 2;
    const rightF = leftF.clone();
    rightF.position.x = width / 2;
    wg.add(topF, botF, sill, leftF, rightF);

    if (winStyleId !== 'frameless_glass') {
      const mCols = winStyleId === 'black_iron_loft' || winStyleId === 'shoji_wood' ? 2 : 1;
      for (let c = 1; c <= mCols; c++) {
        const mx = -width / 2 + (c / (mCols + 1)) * width;
        const bar = new THREE.Mesh(new THREE.BoxGeometry(0.038, height, 0.06), frameMat);
        bar.position.x = mx;
        wg.add(bar);
      }
      for (let r = 1; r <= 2; r++) {
        const my = -height / 2 + (r / 3) * height;
        const barH = new THREE.Mesh(new THREE.BoxGeometry(width, 0.038, 0.06), frameMat);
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
      const gar = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, width + 0.25, 10), pineM);
      gar.rotation.z = Math.PI / 2;
      gar.position.set(0, height / 2 + 0.06, 0.1);
      wg.add(gar);
      for (let b = -2; b <= 2; b++) {
        const berry = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), berryM);
        berry.position.set((b / 2) * (width * 0.42), height / 2 + 0.06, 0.16);
        wg.add(berry);
      }
    } else if (curtainStyleId === 'sheer_white' || curtainStyleId === 'crimson_velvet' || curtainStyleId === 'forest_velvet') {
      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, width + 0.65, 10),
        new THREE.MeshStandardMaterial({ color: 0xd3a64b, roughness: 0.3, metalness: 0.72 })
      );
      rod.rotation.z = Math.PI / 2;
      rod.position.set(0, height / 2 + 0.14, 0.12);
      wg.add(rod);

      const cMat =
        curtainStyleId === 'sheer_white'
          ? new THREE.MeshStandardMaterial({ color: 0xf8f3eb, transparent: true, opacity: 0.72, roughness: 0.9, side: THREE.DoubleSide })
          : curtainStyleId === 'crimson_velvet'
            ? new THREE.MeshStandardMaterial({ color: 0x7c1d24, roughness: 0.82, side: THREE.DoubleSide })
            : new THREE.MeshStandardMaterial({ color: 0x224a38, roughness: 0.82, side: THREE.DoubleSide });

      [-1, 1].forEach((side) => {
        const drape = new THREE.Mesh(createRoundedBoxGeo(0.36, height + 0.2, 0.09, 0.03), cMat);
        drape.position.set(side * (width / 2 + 0.14), 0.02, 0.12);
        wg.add(drape);
      });
    }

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
      const t = i / steps;
      const pt = p1.clone().lerp(p2, t);
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 6), i % 2 === 0 ? berryM : snowM);
      b.position.copy(pt).add(new THREE.Vector3(0, 0.04, 0.05));
      parent.add(b);
    }
  }

  function rebuildRoomShell() {
    disposeGroupChildren(roomShellGroup);
    applyLightingMood(roomState.lightingMood);

    const wallMat = createMaterialForWall(roomState.wallMat);
    const floorMat = createMaterialForFloor(roomState.floorMat);
    const woodBeamMat = new THREE.MeshStandardMaterial({ color: 0x623b21, roughness: 0.62 });
    const snowMatLocal = new THREE.MeshStandardMaterial({ color: 0xf2f7fc, roughness: 0.9 });
    const shingleMat = new THREE.MeshStandardMaterial({ color: 0x7b4c39, roughness: 0.84 });
    const crimsonAccentMat = new THREE.MeshStandardMaterial({
      map: getSurfaceTexture('wall', 'crimson_star'),
      roughness: 0.72,
      side: THREE.DoubleSide
    });

    const isGlassWall = WALL_MATERIALS.find((w) => w.id === roomState.wallMat)?.glass;
    const shape = roomState.shape || 'attic_loft';

    // Helper: add wall slab or framed glass curtain wall
    function addWallPanel(w, h, thickness, x, y, z, rotY = 0, customMat = null) {
      const useMat = customMat || wallMat;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, thickness), useMat);
      mesh.position.set(x, y, z);
      mesh.rotation.y = rotY;
      mesh.receiveShadow = true;
      mesh.castShadow = !isGlassWall;
      if (isGlassWall && !customMat) {
        mesh.renderOrder = 3;
        // Frame mullions around panoramic glass walls so structure looks crisp!
        const frameM = new THREE.MeshStandardMaterial({ color: 0x3b2c23, roughness: 0.45 });
        const topBar = new THREE.Mesh(new THREE.BoxGeometry(w + 0.08, 0.1, thickness + 0.08), frameM);
        topBar.position.y = h / 2;
        const botBar = topBar.clone();
        botBar.position.y = -h / 2 + 0.05;
        mesh.add(topBar, botBar);
        const cols = Math.max(2, Math.round(w / 2.0));
        for (let i = 0; i <= cols; i++) {
          const px = -w / 2 + (i / cols) * w;
          const post = new THREE.Mesh(new THREE.BoxGeometry(0.08, h, thickness + 0.06), frameM);
          post.position.x = px;
          mesh.add(post);
        }
      }
      roomShellGroup.add(mesh);
      return mesh;
    }

    if (shape === 'attic_loft') {
      // =====================================================================
      // XIAOHONGSHU WINTER ROOF SUITE ("树屋顶层新套间 · 冬景暖意")
      // =====================================================================
      const W = 8.4;
      const D = 7.0;
      const wallH = 4.9;

      // Exterior Cream Stone Base Skirt & Lower Floor
      const plinth = new THREE.Mesh(new THREE.BoxGeometry(W + 0.5, 0.42, D + 0.5), new THREE.MeshStandardMaterial({ color: 0xd9cdb8, roughness: 0.85 }));
      plinth.position.set(0, -0.21, 0);
      roomShellGroup.add(plinth);

      const mainFloor = new THREE.Mesh(new THREE.BoxGeometry(W, 0.18, D), floorMat);
      mainFloor.position.set(0, -0.09, 0);
      mainFloor.receiveShadow = true;
      roomShellGroup.add(mainFloor);

      // Back Wall + Left Wall (Cutaway leaves Front & Right open unless Enclosed mode)
      addWallPanel(W, wallH, 0.2, 0, wallH / 2, -D / 2, 0);
      addWallPanel(D, wallH, 0.2, -W / 2, wallH / 2, 0, Math.PI / 2);

      // Tall French Window on Left Exterior Wall
      const leftWin = buildWindowAssembly(1.65, 2.55, roomState.windowStyle, roomState.curtainStyle);
      leftWin.rotation.y = Math.PI / 2;
      leftWin.position.set(-W / 2 + 0.13, 2.05, 1.45);
      roomShellGroup.add(leftWin);

      // Secondary Feature Window on Back Wall
      const backWin = buildWindowAssembly(1.75, 1.85, roomState.windowStyle, roomState.curtainStyle);
      backWin.position.set(-1.95, 2.85, -D / 2 + 0.13);
      roomShellGroup.add(backWin);

      // Split-Level Wooden Platform (`地台` at y = 0.72, Back-Left Corner)
      const platTop = new THREE.Mesh(createRoundedBoxGeo(4.15, 0.14, 3.05, 0.02), floorMat);
      platTop.position.set(-2.02, 0.65, -1.92);
      platTop.receiveShadow = true;
      const platFront = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.62, 0.12), woodBeamMat);
      platFront.position.set(-2.02, 0.31, -0.42);
      const platSide = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.62, 3.02), woodBeamMat);
      platSide.position.set(0.02, 0.31, -1.92);
      roomShellGroup.add(platTop, platFront, platSide);

      // Built-in Under-Platform Recessed Bookcase (`地台矮书柜`)
      const shelfColors = [0xa83236, 0x34664a, 0xd8a84e, 0x385884, 0xeee2cc];
      for (let b = 0; b < 9; b++) {
        const bk = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.36 + (b % 3) * 0.04, 0.18), new THREE.MeshStandardMaterial({ color: shelfColors[b % shelfColors.length], roughness: 0.7 }));
        bk.position.set(-1.85 + b * 0.21, 0.36, -0.34);
        roomShellGroup.add(bk);
      }

      // 3-Step Staircase from Main Floor (y=0) up onto Platform (y=0.72)
      for (let s = 0; s < 3; s++) {
        const step = new THREE.Mesh(createRoundedBoxGeo(0.92, 0.24, 0.36, 0.02), woodBeamMat);
        step.position.set(-3.15, 0.12 + s * 0.24, 0.36 - s * 0.32);
        roomShellGroup.add(step);
      }

      // Upper Attic Sleeping Loft Deck (`屋顶阁楼` at y = 2.68, Back-Right Corner)
      const loftFloor = new THREE.Mesh(createRoundedBoxGeo(3.95, 0.16, 2.95, 0.02), floorMat);
      loftFloor.position.set(2.12, 2.6, -1.96);
      loftFloor.receiveShadow = true;
      const loftPost = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.6, 0.18), woodBeamMat);
      loftPost.position.set(0.22, 1.3, -0.56);
      const loftRail = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.1, 0.08), woodBeamMat);
      loftRail.position.set(2.12, 3.35, -0.52);
      const loftSideAccent = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.35, 2.95), crimsonAccentMat);
      loftSideAccent.position.set(4.12, 3.78, -1.96);
      const loftBackAccent = new THREE.Mesh(new THREE.BoxGeometry(3.95, 2.35, 0.14), crimsonAccentMat);
      loftBackAccent.position.set(2.12, 3.78, -3.44);
      roomShellGroup.add(loftFloor, loftPost, loftRail, loftSideAccent, loftBackAccent);

      // Long Red-Wood Staircase Climbing Left Wall from Platform (y=0.72) up to Loft (y=2.68)
      const stairCount = 7;
      for (let i = 0; i < stairCount; i++) {
        const t = i / (stairCount - 1);
        const tread = new THREE.Mesh(createRoundedBoxGeo(0.96, 0.11, 0.34, 0.015), new THREE.MeshStandardMaterial({ color: 0x7a2b28, roughness: 0.58 }));
        tread.position.set(-3.55 + t * 3.85, 0.88 + t * 1.72, -0.78 - t * 1.55);
        roomShellGroup.add(tread);
      }

      // Steep Snow-Draped Pitched Shingle Roof + Big Glowing 6-Pane Skylight!
      const roofGroup = new THREE.Group();
      const leftSlope = new THREE.Mesh(new THREE.BoxGeometry(4.7, 0.2, 4.35), shingleMat);
      leftSlope.position.set(-1.95, 5.55, -1.45);
      leftSlope.rotation.z = 0.54;
      const leftSnow = new THREE.Mesh(createRoundedBoxGeo(4.65, 0.16, 4.25, 0.06), snowMatLocal);
      leftSnow.position.set(-1.99, 5.72, -1.45);
      leftSnow.rotation.z = 0.54;

      // Glowing 6-Pane Mullioned Skylight over the Loft & Center
      const skySlope = new THREE.Mesh(new THREE.BoxGeometry(4.55, 0.18, 4.35), shingleMat);
      skySlope.position.set(2.15, 5.55, -1.45);
      skySlope.rotation.z = -0.54;
      const skySnowTop = new THREE.Mesh(createRoundedBoxGeo(1.75, 0.16, 4.2, 0.06), snowMatLocal);
      skySnowTop.position.set(1.1, 6.28, -1.45);
      skySnowTop.rotation.z = -0.54;

      const skylightPane = new THREE.Mesh(
        new THREE.PlaneGeometry(2.05, 1.95),
        new THREE.MeshPhysicalMaterial({
          color: 0xdff2ff,
          emissive: 0xffd584,
          emissiveIntensity: 0.35,
          transparent: true,
          opacity: 0.38,
          roughness: 0.1,
          depthWrite: false,
          side: THREE.DoubleSide
        })
      );
      skylightPane.position.set(2.18, 5.66, -1.35);
      skylightPane.rotation.set(-Math.PI / 2, 0, 0);
      skylightPane.rotation.y = 0.54;
      const skylightFrame = new THREE.Mesh(new THREE.BoxGeometry(2.22, 0.14, 2.12), woodBeamMat);
      skylightFrame.position.set(2.18, 5.58, -1.35);
      skylightFrame.rotation.z = -0.54;

      // Brick & Stone Chimney on Back-Right Peak
      const chimney = new THREE.Mesh(
        createRoundedBoxGeo(0.95, 1.85, 0.95, 0.04),
        new THREE.MeshStandardMaterial({ map: getSurfaceTexture('wall', 'warm_brick'), roughness: 0.85 })
      );
      chimney.position.set(3.25, 6.15, -2.55);
      const chimCap = new THREE.Mesh(createRoundedBoxGeo(1.12, 0.2, 1.12, 0.04), snowMatLocal);
      chimCap.position.set(3.25, 7.12, -2.55);

      roofGroup.add(leftSlope, leftSnow, skySlope, skySnowTop, skylightFrame, skylightPane, chimney, chimCap);
      addGarlandStrip(roofGroup, new THREE.Vector3(-4.1, 4.72, 0.65), new THREE.Vector3(0.08, 6.8, 0.65));
      addGarlandStrip(roofGroup, new THREE.Vector3(0.08, 6.8, 0.65), new THREE.Vector3(4.25, 4.72, 0.65));
      roomShellGroup.add(roofGroup);

      // Exterior Right-Side Wooden Treehouse Ladder + Gift Ledge
      const ladderL = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.2, 8), woodBeamMat);
      ladderL.position.set(4.5, 1.4, 2.3);
      ladderL.rotation.z = 0.18;
      const ladderR = ladderL.clone();
      ladderR.position.z = 2.85;
      roomShellGroup.add(ladderL, ladderR);
      for (let r = 0; r < 6; r++) {
        const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.56, 8), woodBeamMat);
        rung.rotation.x = Math.PI / 2;
        rung.position.set(4.26 + (5 - r) * 0.08, 0.35 + r * 0.48, 2.57);
        roomShellGroup.add(rung);
      }

      if (roomState.enclosed) {
        addWallPanel(W, wallH, 0.2, 0, wallH / 2, D / 2, 0);
        addWallPanel(D, wallH, 0.2, W / 2, wallH / 2, 0, Math.PI / 2);
      }
    } else if (shape === 'triangle_aframe') {
      // =====================================================================
      // TRIANGULAR A-FRAME ROOF CABIN (`三角形 A 字顶屋`)
      // =====================================================================
      const W = 8.4;
      const D = 7.4;
      const mainFloor = new THREE.Mesh(new THREE.BoxGeometry(W, 0.18, D), floorMat);
      mainFloor.position.y = -0.09;
      mainFloor.receiveShadow = true;
      roomShellGroup.add(mainFloor);

      // Two steeply pitched triangular slope walls meeting at y = 5.4
      const slopeLen = Math.hypot(W / 2, 5.4);
      const slopeAng = Math.atan2(5.4, W / 2);
      const slopeL = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.2, D), isGlassWall ? wallMat : wallMat);
      slopeL.position.set(-W / 4, 2.7, 0);
      slopeL.rotation.z = slopeAng;
      const slopeR = new THREE.Mesh(new THREE.BoxGeometry(slopeLen, 0.2, D), wallMat);
      slopeR.position.set(W / 4, 2.7, 0);
      slopeR.rotation.z = -slopeAng;
      roomShellGroup.add(slopeL, slopeR);

      // Triangular Glass Gable Back Wall
      const triShape = new THREE.Shape();
      triShape.moveTo(-W / 2, 0);
      triShape.lineTo(W / 2, 0);
      triShape.lineTo(0, 5.4);
      triShape.closePath();
      const backGable = new THREE.Mesh(
        new THREE.ShapeGeometry(triShape),
        isGlassWall ? wallMat : wallMat
      );
      backGable.position.set(0, 0, -D / 2);
      roomShellGroup.add(backGable);

      const backWin = buildWindowAssembly(2.8, 3.1, roomState.windowStyle, roomState.curtainStyle);
      backWin.position.set(0, 1.85, -D / 2 + 0.12);
      roomShellGroup.add(backWin);

      // Cozy Mezzanine Loft Shelf at y = 2.55 in back
      const loftDeck = new THREE.Mesh(createRoundedBoxGeo(4.2, 0.16, 2.5, 0.02), floorMat);
      loftDeck.position.set(0, 2.47, -D / 2 + 1.28);
      loftDeck.receiveShadow = true;
      const beam = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.16, 0.16), woodBeamMat);
      beam.position.set(0, 2.44, -D / 2 + 2.5);
      roomShellGroup.add(loftDeck, beam);

      // Exterior snow trim on A-frame gable
      addGarlandStrip(roomShellGroup, new THREE.Vector3(-W / 2, 0.1, D / 2), new THREE.Vector3(0, 5.45, D / 2));
      addGarlandStrip(roomShellGroup, new THREE.Vector3(0, 5.45, D / 2), new THREE.Vector3(W / 2, 0.1, D / 2));

      if (roomState.enclosed) {
        const frontGable = new THREE.Mesh(new THREE.ShapeGeometry(triShape), wallMat);
        frontGable.position.set(0, 0, D / 2);
        roomShellGroup.add(frontGable);
      }
    } else if (shape === 'glass_conservatory') {
      // =====================================================================
      // PANORAMIC GLASS CONSERVATORY (`全景玻璃暖房`)
      // =====================================================================
      const W = 8.0;
      const D = 7.4;
      const H = 3.9;
      const floor = new THREE.Mesh(new THREE.BoxGeometry(W, 0.18, D), floorMat);
      floor.position.y = -0.09;
      floor.receiveShadow = true;
      roomShellGroup.add(floor);

      const glassRoofMat = new THREE.MeshPhysicalMaterial({
        color: 0xdff2ff,
        transparent: true,
        opacity: 0.24,
        roughness: 0.08,
        depthWrite: false,
        side: THREE.DoubleSide
      });

      addWallPanel(W, H, 0.14, 0, H / 2, -D / 2, 0, wallMat);
      addWallPanel(D, H, 0.14, -W / 2, H / 2, 0, Math.PI / 2, wallMat);

      const w1 = buildWindowAssembly(2.5, 3.1, roomState.windowStyle, roomState.curtainStyle);
      w1.position.set(-1.7, H / 2, -D / 2 + 0.12);
      const w2 = buildWindowAssembly(2.5, 3.1, roomState.windowStyle, roomState.curtainStyle);
      w2.position.set(1.7, H / 2, -D / 2 + 0.12);
      const w3 = buildWindowAssembly(2.6, 3.1, roomState.windowStyle, roomState.curtainStyle);
      w3.rotation.y = Math.PI / 2;
      w3.position.set(-W / 2 + 0.12, H / 2, 0);
      roomShellGroup.add(w1, w2, w3);

      // Pitched glass skylight roof + structural rafters
      const pitchL = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.06, D), glassRoofMat);
      pitchL.position.set(-2.0, H + 0.85, 0);
      pitchL.rotation.z = 0.42;
      pitchL.renderOrder = 5;
      const pitchR = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.06, D), glassRoofMat);
      pitchR.position.set(2.0, H + 0.85, 0);
      pitchR.rotation.z = -0.42;
      pitchR.renderOrder = 5;
      const ridge = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, D + 0.3), woodBeamMat);
      ridge.position.set(0, H + 1.72, 0);
      roomShellGroup.add(pitchL, pitchR, ridge);

      if (roomState.enclosed) {
        addWallPanel(W, H, 0.14, 0, H / 2, D / 2, 0, wallMat);
        addWallPanel(D, H, 0.14, W / 2, H / 2, 0, Math.PI / 2, wallMat);
      }
    } else if (shape === 'l_shape_duplex') {
      // =====================================================================
      // L-SHAPED DUPLEX LOFT (`L 型复式挑高`)
      // =====================================================================
      const W = 8.8;
      const D = 7.4;
      const H = 4.6;
      const floor = new THREE.Mesh(new THREE.BoxGeometry(W, 0.18, D), floorMat);
      floor.position.y = -0.09;
      floor.receiveShadow = true;
      roomShellGroup.add(floor);

      addWallPanel(W, H, 0.2, 0, H / 2, -D / 2, 0);
      addWallPanel(D, H, 0.2, -W / 2, H / 2, 0, Math.PI / 2);

      // L-shaped upper mezzanine wrapping back & left
      const mezBack = new THREE.Mesh(createRoundedBoxGeo(W - 0.3, 0.18, 2.55, 0.02), floorMat);
      mezBack.position.set(0, 2.26, -D / 2 + 1.32);
      const mezLeft = new THREE.Mesh(createRoundedBoxGeo(2.85, 0.18, 4.1, 0.02), floorMat);
      mezLeft.position.set(-W / 2 + 1.48, 2.26, 1.35);
      const rail1 = new THREE.Mesh(new THREE.BoxGeometry(W - 3.0, 0.08, 0.08), woodBeamMat);
      rail1.position.set(1.4, 2.95, -D / 2 + 2.55);
      const rail2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 4.1), woodBeamMat);
      rail2.position.set(-W / 2 + 2.86, 2.95, 1.35);
      roomShellGroup.add(mezBack, mezLeft, rail1, rail2);

      // Steps ascending on right back
      for (let s = 0; s < 6; s++) {
        const st = new THREE.Mesh(createRoundedBoxGeo(0.95, 0.16, 0.36, 0.02), woodBeamMat);
        st.position.set(3.55, 0.2 + s * 0.38, 1.3 - s * 0.36);
        roomShellGroup.add(st);
      }

      const wBack = buildWindowAssembly(2.4, 2.8, roomState.windowStyle, roomState.curtainStyle);
      wBack.position.set(0.8, 2.35, -D / 2 + 0.14);
      roomShellGroup.add(wBack);

      if (roomState.enclosed) {
        addWallPanel(W, H, 0.2, 0, H / 2, D / 2, 0);
        addWallPanel(D, H, 0.2, W / 2, H / 2, 0, Math.PI / 2);
      }
    } else if (shape === 'octagon_tower') {
      // =====================================================================
      // OCTAGONAL TURRET BAY SUITE (`八角观景塔房`)
      // =====================================================================
      const rad = 4.55;
      const floorCyl = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad + 0.2, 0.2, 8), floorMat);
      floorCyl.position.y = -0.1;
      floorCyl.rotation.y = Math.PI / 8;
      floorCyl.receiveShadow = true;
      roomShellGroup.add(floorCyl);

      const sides = roomState.enclosed ? 8 : 5;
      const startFacet = 2;
      const segW = 2 * rad * Math.sin(Math.PI / 8) + 0.15;
      for (let i = 0; i < sides; i++) {
        const idx = (startFacet + i) % 8;
        const ang = (idx / 8) * Math.PI * 2;
        const cx = Math.cos(ang) * (rad * 0.92);
        const cz = Math.sin(ang) * (rad * 0.92);
        addWallPanel(segW, 4.15, 0.18, cx, 2.075, cz, -ang + Math.PI / 2);
        if (i % 2 === 1) {
          const fw = buildWindowAssembly(1.65, 2.35, roomState.windowStyle, roomState.curtainStyle);
          fw.position.set(cx * 0.94, 2.0, cz * 0.94);
          fw.rotation.y = -ang - Math.PI / 2;
          roomShellGroup.add(fw);
        }
      }
      // Crown dome ring
      const crownRing = new THREE.Mesh(new THREE.TorusGeometry(rad * 0.92, 0.14, 8, 8), woodBeamMat);
      crownRing.rotation.x = Math.PI / 2;
      crownRing.rotation.z = Math.PI / 8;
      crownRing.position.y = 4.18;
      roomShellGroup.add(crownRing);
    } else {
      // =====================================================================
      // CLASSIC RECTANGULAR LUXURY SUITE (`经典长方形套间`)
      // =====================================================================
      const W = 8.8;
      const D = 6.8;
      const H = 4.1;
      const floor = new THREE.Mesh(new THREE.BoxGeometry(W, 0.18, D), floorMat);
      floor.position.y = -0.09;
      floor.receiveShadow = true;
      roomShellGroup.add(floor);

      addWallPanel(W, H, 0.2, 0, H / 2, -D / 2, 0);
      addWallPanel(D, H, 0.2, -W / 2, H / 2, 0, Math.PI / 2);

      const bw1 = buildWindowAssembly(2.1, 2.45, roomState.windowStyle, roomState.curtainStyle);
      bw1.position.set(-2.1, 2.15, -D / 2 + 0.14);
      const bw2 = buildWindowAssembly(2.1, 2.45, roomState.windowStyle, roomState.curtainStyle);
      bw2.position.set(2.1, 2.15, -D / 2 + 0.14);
      const lw = buildWindowAssembly(2.2, 2.45, roomState.windowStyle, roomState.curtainStyle);
      lw.rotation.y = Math.PI / 2;
      lw.position.set(-W / 2 + 0.14, 2.15, 0.2);
      roomShellGroup.add(bw1, bw2, lw);

      const crownBack = new THREE.Mesh(new THREE.BoxGeometry(W + 0.25, 0.18, 0.34), woodBeamMat);
      crownBack.position.set(0, H + 0.05, -D / 2);
      const crownLeft = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.18, D + 0.25), woodBeamMat);
      crownLeft.position.set(-W / 2, H + 0.05, 0);
      roomShellGroup.add(crownBack, crownLeft);

      if (roomState.enclosed) {
        addWallPanel(W, H, 0.2, 0, H / 2, D / 2, 0);
        addWallPanel(D, H, 0.2, W / 2, H / 2, 0, Math.PI / 2);
      }
    }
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
      warmFillLight.intensity = 1.3;
      skylightBeam.intensity = 1.4;
    } else if (moodId === 'pink_sunset') {
      decScene.background.set(0x523154);
      decScene.fog.color.set(0x633a5e);
      skyDomeMat.color.set(0x965070);
      hemiLight.color.set(0xffcde2);
      hemiLight.groundColor.set(0x6c4c42);
      hemiLight.intensity = 1.05;
      keyLight.color.set(0xffbfa0);
      keyLight.intensity = 1.6;
      warmFillLight.intensity = 2.0;
      skylightBeam.intensity = 1.6;
    } else if (moodId === 'aurora_night') {
      decScene.background.set(0x0b1a2e);
      decScene.fog.color.set(0x102438);
      skyDomeMat.color.set(0x0e2a3c);
      hemiLight.color.set(0x74d8c8);
      hemiLight.groundColor.set(0x463a42);
      hemiLight.intensity = 0.78;
      keyLight.color.set(0xa4e2e8);
      keyLight.intensity = 1.05;
      warmFillLight.intensity = 2.6;
      skylightBeam.intensity = 2.1;
    } else if (moodId === 'candle_hearth') {
      decScene.background.set(0x0e111b);
      decScene.fog.color.set(0x141724);
      skyDomeMat.color.set(0x141826);
      hemiLight.color.set(0x8a92b2);
      hemiLight.groundColor.set(0x4a3122);
      hemiLight.intensity = 0.48;
      keyLight.color.set(0xffb56b);
      keyLight.intensity = 0.85;
      warmFillLight.intensity = 3.2;
      skylightBeam.intensity = 2.4;
    } else {
      // warm_twilight (default Xiaohongshu cozy evening contrast)
      decScene.background.set(0x1b2944);
      decScene.fog.color.set(0x21304d);
      skyDomeMat.color.set(0x243b64);
      hemiLight.color.set(0xc9defc);
      hemiLight.groundColor.set(0x755540);
      hemiLight.intensity = 0.96;
      keyLight.color.set(0xffe0b2);
      keyLight.intensity = 1.55;
      warmFillLight.intensity = 2.45;
      skylightBeam.intensity = 2.05;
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
    const uid = nextUid++;
    mesh.userData.entryUid = uid;
    mesh.traverse((child) => {
      if (child.isMesh) {
        child.userData.entryUid = uid;
      }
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
    if (!selectedEntry) {
      selectionRing.visible = false;
      return;
    }
    selectionRing.visible = true;
    selectionRing.position.set(selectedEntry.data.x, selectedEntry.data.y + 0.02, selectedEntry.data.z);
    selectionRing.scale.setScalar(Math.max(0.75, selectedEntry.data.scale || 1));
  }

  function addFurnitureToRoom(typeId) {
    const meta = FURNITURE_CATALOG.find((c) => c.id === typeId);
    if (!meta) return;
    pushUndo();
    const jitterAngle = (placedEntries.length % 8) * (Math.PI / 4);
    const rad = placedEntries.length === 0 ? 0 : 0.85 + Math.floor(placedEntries.length / 8) * 0.55;
    const itemData = {
      typeId,
      x: Number((Math.cos(jitterAngle) * rad).toFixed(2)),
      y: meta.defaultY || 0,
      z: Number((Math.sin(jitterAngle) * rad + 0.35).toFixed(2)),
      rotY: 0,
      scale: 1,
      swatchId: 'default'
    };
    roomState.items.push(itemData);
    const entry = createEntryFromData(itemData);
    selectEntry(entry);
    saveCurrentHouseState(true);
    onPlayChime?.();
    onShowToast?.(`✨ 已摆放「${meta.name}」— 可直接拖拽地面移动，或在下方调节高度/旋转/配色！`, 3000);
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
    saveCurrentHouseState(true);
    onPlayChime?.();
  }

  // ------------------------------------------------------------------------
  // UI POPULATION & SYNC
  // ------------------------------------------------------------------------
  function renderCatalogGrid() {
    if (!itemGridEl) return;
    const q = activeSearch.trim().toLowerCase();
    const filtered = FURNITURE_CATALOG.filter((item) => {
      if (activeCategory !== 'all' && item.category !== activeCategory) return false;
      if (q && !item.name.toLowerCase().includes(q) && !item.desc.toLowerCase().includes(q)) return false;
      return true;
    });

    if (filtered.length === 0) {
      itemGridEl.innerHTML = `<div class="dec-empty-tip">暂无匹配家具，试试清除搜索词或切换分类～</div>`;
      return;
    }

    itemGridEl.innerHTML = filtered
      .map(
        (item) => `
      <button type="button" class="dec-item-card" data-dec-add="${item.id}" title="${item.desc}">
        <span class="dec-item-icon">${item.icon}</span>
        <span class="dec-item-name">${item.name}</span>
      </button>`
      )
      .join('');
  }

  function syncMaterialChipsUi() {
    document.querySelectorAll('[data-dec-shape]').forEach((b) => b.classList.toggle('is-active', b.dataset.decShape === roomState.shape));
    document.querySelectorAll('[data-dec-wall]').forEach((b) => b.classList.toggle('is-active', b.dataset.decWall === roomState.wallMat));
    document.querySelectorAll('[data-dec-floor]').forEach((b) => b.classList.toggle('is-active', b.dataset.decFloor === roomState.floorMat));
    document.querySelectorAll('[data-dec-window]').forEach((b) => b.classList.toggle('is-active', b.dataset.decWindow === roomState.windowStyle));
    document.querySelectorAll('[data-dec-curtain]').forEach((b) => b.classList.toggle('is-active', b.dataset.decCurtain === roomState.curtainStyle));
    document.querySelectorAll('[data-dec-mood]').forEach((b) => b.classList.toggle('is-active', b.dataset.decMood === roomState.lightingMood));
    if (btnEncloseToggle) {
      btnEncloseToggle.textContent = roomState.enclosed ? '🪟 切回剖面观赏' : '🏠 封闭四面墙体';
    }
  }

  function updateInspectorUi() {
    if (!inspectorEl) return;
    if (!selectedEntry) {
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
    if (catChipsWrap) {
      catChipsWrap.innerHTML = FURNITURE_CATEGORIES.map(
        (c) => `<button type="button" class="dec-cat-chip ${c.id === activeCategory ? 'is-active' : ''}" data-dec-cat="${c.id}">${c.icon} ${c.name}</button>`
      ).join('');
    }
    if (shapesGridEl) {
      shapesGridEl.innerHTML = ROOM_SHAPES.map(
        (s) => `<button type="button" class="dec-mat-chip" data-dec-shape="${s.id}" title="${s.desc}">${s.icon} ${s.name}</button>`
      ).join('');
    }
    if (wallsGridEl) {
      wallsGridEl.innerHTML = WALL_MATERIALS.map(
        (w) => `<button type="button" class="dec-mat-chip" data-dec-wall="${w.id}"><span class="dec-dot" style="background:${w.color}"></span>${w.icon} ${w.name}</button>`
      ).join('');
    }
    if (floorsGridEl) {
      floorsGridEl.innerHTML = FLOOR_MATERIALS.map(
        (f) => `<button type="button" class="dec-mat-chip" data-dec-floor="${f.id}"><span class="dec-dot" style="background:${f.color}"></span>${f.icon} ${f.name}</button>`
      ).join('');
    }
    if (windowsGridEl) {
      windowsGridEl.innerHTML = WINDOW_STYLES.map(
        (w) => `<button type="button" class="dec-mat-chip" data-dec-window="${w.id}">${w.icon} ${w.name}</button>`
      ).join('');
    }
    if (curtainsGridEl) {
      curtainsGridEl.innerHTML = CURTAIN_STYLES.map(
        (c) => `<button type="button" class="dec-mat-chip" data-dec-curtain="${c.id}">${c.icon} ${c.name}</button>`
      ).join('');
    }
    if (moodsGridEl) {
      moodsGridEl.innerHTML = LIGHTING_MOODS.map(
        (m) => `<button type="button" class="dec-mat-chip" data-dec-mood="${m.id}">${m.icon} ${m.name}</button>`
      ).join('');
    }
    if (templatesGridEl) {
      templatesGridEl.innerHTML = STARTER_TEMPLATES.map(
        (t) => `<button type="button" class="dec-tpl-card" data-dec-tpl="${t.id}"><div class="dec-tpl-title">${t.icon} ${t.name}</div><div class="dec-tpl-desc">${t.desc}</div></button>`
      ).join('');
    }
    if (insSwatchRow) {
      insSwatchRow.innerHTML = FURNITURE_SWATCHES.map(
        (s) => `<button type="button" class="dec-swatch-dot" data-dec-swatch="${s.id}" title="${s.name}" style="background:${s.preview}"></button>`
      ).join('');
    }
    renderCatalogGrid();
  }

  function loadHouse(houseId) {
    activeHouseId = houseId || 'winter_roof_suite';
    if (houseSelect) houseSelect.value = activeHouseId;
    const savedAll = loadAllSavedHouses();
    roomState = savedAll[activeHouseId] ? JSON.parse(JSON.stringify(savedAll[activeHouseId])) : buildDefaultConfigForHouse(activeHouseId);
    undoStack = [];
    rebuildRoomShell();
    rebuildAllFurniture();
    syncMaterialChipsUi();
    updateInspectorUi();
  }

  function setCameraView(preset) {
    viewBtns.forEach((b) => b.classList.toggle('active', b.dataset.decView === preset));
    if (preset === 'lounge') {
      tgtCamTarget.set(0.5, 1.0, 0.35);
      tgtYaw = 0.62;
      tgtPitch = 0.32;
      tgtDist = 7.4;
    } else if (preset === 'loft') {
      tgtCamTarget.set(1.4, 3.1, -1.65);
      tgtYaw = -0.58;
      tgtPitch = 0.42;
      tgtDist = 6.2;
    } else {
      tgtCamTarget.set(0.0, 1.55, -0.35);
      tgtYaw = 0.72;
      tgtPitch = 0.44;
      tgtDist = 11.4;
    }
  }

  function open(houseId = null) {
    if (!overlay) return;
    populateStaticUiOnce();
    openFlag = true;
    overlay.hidden = false;
    overlay.classList.add('is-open');
    document.body.classList.add('subworld-active');
    loadHouse(houseId || activeHouseId || 'winter_roof_suite');
    setCameraView('isometric');
    resize();
    onPlayChime?.();
    onShowToast?.('🏡 已进入童话小镇全屋自由装修工坊：自由更改房型、玻璃/木质/壁纸材质与 72 款 3D 家具！', 4400);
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

    // Gently fall outdoor winter snow crystals
    const arr = snowGeo.attributes.position.array;
    for (let i = 0; i < snowCount; i++) {
      arr[i * 3 + 1] -= stepDt * (0.75 + (i % 4) * 0.18);
      arr[i * 3] += Math.sin(elapsed * 0.8 + i) * stepDt * 0.18;
      if (arr[i * 3 + 1] < 0) arr[i * 3 + 1] = 13.5;
    }
    snowGeo.attributes.position.needsUpdate = true;

    // Subtle festive animations on placed furniture (flames, tree twinkling lights, breathing cats)
    furnitureGroup.traverse((obj) => {
      if (obj.userData.animFlame !== undefined) {
        const w = Math.sin(elapsed * 10 + obj.userData.animFlame * 1.9);
        obj.scale.set(1 + w * 0.14, 1 + w * 0.25, 1);
      } else if (obj.userData.animTwinkle !== undefined && obj.material && obj.material.emissiveIntensity !== undefined) {
        obj.material.emissiveIntensity = 0.7 + 0.65 * Math.sin(elapsed * 2.8 + obj.userData.animTwinkle);
      } else if (obj.userData.animBreathe !== undefined) {
        const br = 1 + Math.sin(elapsed * 2.2) * 0.04;
        obj.scale.y = 0.68 * br;
      }
    });

    if (selectionRing.visible) {
      selectionRing.rotation.z = elapsed * 0.85;
    }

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
    renderer.render(decScene, decCamera);
  }

  // ------------------------------------------------------------------------
  // DOM & 3D POINTER WIRING
  // ------------------------------------------------------------------------
  houseSelect?.addEventListener('change', () => {
    saveCurrentHouseState(true);
    loadHouse(houseSelect.value);
    onPlayChime?.();
  });

  btnDrawerToggle?.addEventListener('click', () => {
    drawerCollapsed = !drawerCollapsed;
    drawerEl?.classList.toggle('is-collapsed', drawerCollapsed);
    btnDrawerToggle.textContent = drawerCollapsed ? '◀ 展开装修面板' : '▶ 收起面板';
  });

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.decTab;
      tabBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
      tabPanes.forEach((p) => p.classList.toggle('is-active', p.dataset.decPane === targetTab));
    });
  });

  searchInput?.addEventListener('input', () => {
    activeSearch = searchInput.value || '';
    renderCatalogGrid();
  });

  catChipsWrap?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dec-cat]');
    if (!btn) return;
    activeCategory = btn.dataset.decCat;
    catChipsWrap.querySelectorAll('.dec-cat-chip').forEach((b) => b.classList.toggle('is-active', b === btn));
    renderCatalogGrid();
  });

  itemGridEl?.addEventListener('click', (e) => {
    const card = e.target.closest('[data-dec-add]');
    if (!card) return;
    addFurnitureToRoom(card.dataset.decAdd);
  });

  function bindMaterialGridClick(container, attr, stateKey, rebuildShellFlag = true) {
    container?.addEventListener('click', (e) => {
      const btn = e.target.closest(`[${attr}]`);
      if (!btn) return;
      pushUndo();
      roomState[stateKey] = btn.getAttribute(attr);
      if (rebuildShellFlag) rebuildRoomShell();
      else applyLightingMood(roomState.lightingMood);
      syncMaterialChipsUi();
      saveCurrentHouseState(true);
      onPlayChime?.();
    });
  }

  shapesGridEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dec-shape]');
    if (!btn) return;
    const nextShape = btn.getAttribute('data-dec-shape');
    if (!nextShape || nextShape === roomState.shape) return;
    pushUndo();
    roomState.shape = nextShape;
    // Adapt elevated loft/platform items cleanly so furniture never floats in mid-air on single-level rooms!
    roomState.items.forEach((it) => {
      if (it._homeY === undefined) it._homeY = it.y || 0;
      if (it.typeId === 'crystal_chandelier' || it.typeId === 'oil_painting') return;
      if (nextShape === 'attic_loft') {
        it.y = it._homeY;
      } else if (nextShape === 'triangle_aframe') {
        it.y = it._homeY > 1.5 ? 2.55 : 0;
      } else if (nextShape === 'l_shape_duplex') {
        it.y = it._homeY > 1.5 ? 2.35 : 0;
      } else if (it.y > 0.05) {
        it.y = 0;
      }
    });
    rebuildRoomShell();
    rebuildAllFurniture();
    syncMaterialChipsUi();
    updateInspectorUi();
    saveCurrentHouseState(true);
    onPlayChime?.();
  });
  bindMaterialGridClick(wallsGridEl, 'data-dec-wall', 'wallMat', true);
  bindMaterialGridClick(floorsGridEl, 'data-dec-floor', 'floorMat', true);
  bindMaterialGridClick(windowsGridEl, 'data-dec-window', 'windowStyle', true);
  bindMaterialGridClick(curtainsGridEl, 'data-dec-curtain', 'curtainStyle', true);
  bindMaterialGridClick(moodsGridEl, 'data-dec-mood', 'lightingMood', false);

  templatesGridEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-dec-tpl]');
    if (!btn) return;
    const tpl = STARTER_TEMPLATES.find((t) => t.id === btn.dataset.decTpl);
    if (!tpl) return;
    pushUndo();
    roomState = {
      shape: tpl.shape,
      wallMat: tpl.wallMat,
      floorMat: tpl.floorMat,
      windowStyle: tpl.windowStyle,
      curtainStyle: tpl.curtainStyle,
      lightingMood: tpl.lightingMood,
      enclosed: false,
      items: tpl.items.map((it) => ({ ...it }))
    };
    rebuildRoomShell();
    rebuildAllFurniture();
    syncMaterialChipsUi();
    updateInspectorUi();
    saveCurrentHouseState(true);
    onPlayChime?.();
    onShowToast?.(`✨ 已一键套用样板间「${tpl.name}」！`, 3000);
  });

  btnEncloseToggle?.addEventListener('click', () => {
    pushUndo();
    roomState.enclosed = !roomState.enclosed;
    rebuildRoomShell();
    syncMaterialChipsUi();
    saveCurrentHouseState(true);
    onPlayChime?.();
  });

  viewBtns.forEach((b) => {
    b.addEventListener('click', () => setCameraView(b.dataset.decView));
  });

  btnUndo?.addEventListener('click', applyUndo);
  btnSave?.addEventListener('click', () => saveCurrentHouseState(false));
  btnClose?.addEventListener('click', close);

  btnClearItems?.addEventListener('click', () => {
    pushUndo();
    roomState.items = [];
    rebuildAllFurniture();
    updateInspectorUi();
    saveCurrentHouseState(true);
    onShowToast?.('🧹 已清空室内家具，可尽情重新摆设～', 2600);
  });

  btnResetHouse?.addEventListener('click', () => {
    pushUndo();
    roomState = buildDefaultConfigForHouse(activeHouseId);
    rebuildRoomShell();
    rebuildAllFurniture();
    syncMaterialChipsUi();
    updateInspectorUi();
    saveCurrentHouseState(true);
    onPlayChime?.();
    onShowToast?.('🔄 已恢复本屋默认精美装修！', 2600);
  });

  // Inspector controls
  insLevelBtns.forEach((b) => {
    b.addEventListener('click', () => {
      if (!selectedEntry) return;
      pushUndo();
      const y = Number(b.dataset.decLevelY || 0);
      selectedEntry.data.y = y;
      selectedEntry.mesh.position.y = y;
      updateSelectionRing();
      updateInspectorUi();
      saveCurrentHouseState(true);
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
  insYSlider?.addEventListener('change', () => saveCurrentHouseState(true));

  insRotSlider?.addEventListener('input', () => {
    if (!selectedEntry) return;
    const deg = Number(insRotSlider.value);
    const rad = (deg * Math.PI) / 180;
    selectedEntry.data.rotY = rad;
    selectedEntry.mesh.rotation.y = rad;
    if (insRotValEl) insRotValEl.textContent = `${deg}°`;
  });
  insRotSlider?.addEventListener('change', () => saveCurrentHouseState(true));

  insScaleSlider?.addEventListener('input', () => {
    if (!selectedEntry) return;
    const sc = Number(insScaleSlider.value);
    selectedEntry.data.scale = sc;
    selectedEntry.mesh.scale.setScalar(sc);
    updateSelectionRing();
    if (insScaleValEl) insScaleValEl.textContent = `${sc.toFixed(2)}x`;
  });
  insScaleSlider?.addEventListener('change', () => saveCurrentHouseState(true));

  btnInsRotLeft?.addEventListener('click', () => {
    if (!selectedEntry) return;
    pushUndo();
    selectedEntry.data.rotY = (selectedEntry.data.rotY || 0) - Math.PI / 4;
    selectedEntry.mesh.rotation.y = selectedEntry.data.rotY;
    updateInspectorUi();
    saveCurrentHouseState(true);
  });

  btnInsRotRight?.addEventListener('click', () => {
    if (!selectedEntry) return;
    pushUndo();
    selectedEntry.data.rotY = (selectedEntry.data.rotY || 0) + Math.PI / 4;
    selectedEntry.mesh.rotation.y = selectedEntry.data.rotY;
    updateInspectorUi();
    saveCurrentHouseState(true);
  });

  insSwatchRow?.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-dec-swatch]');
    if (!dot) return;
    rebuildSelectedMeshForSwatch(dot.dataset.decSwatch);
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
    saveCurrentHouseState(true);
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
    saveCurrentHouseState(true);
    onShowToast?.('🗑️ 已移除该件家具', 1800);
  });

  btnInsDone?.addEventListener('click', () => selectEntry(null));

  // 3D Canvas Pointer Controls
  function getCanvasNdc(e) {
    return clientToNdc
      ? clientToNdc(e.clientX, e.clientY)
      : { x: (e.clientX / window.innerWidth) * 2 - 1, y: -(e.clientY / window.innerHeight) * 2 + 1 };
  }

  function onPointerDown(e) {
    if (!openFlag) return;
    if (e.target.closest('.dec-top-bar, .dec-drawer, .dec-inspector, .dec-hint-pill, button, select, input')) return;

    dragStartPt = { x: e.clientX, y: e.clientY };
    lastPtr = { x: e.clientX, y: e.clientY };
    hasSavedDragUndo = false;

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
      if (entry) {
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

    if (modeDrag === 'moveItem' && selectedEntry) {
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
      tgtCamTarget.y = THREE.MathUtils.clamp(tgtCamTarget.y + dy * 0.012, 0.4, 4.2);
    }
  }

  function onPointerUp(e) {
    if (!openFlag) return;
    if (modeDrag === 'moveItem' && hasSavedDragUndo) {
      saveCurrentHouseState(true);
    } else if (modeDrag === 'orbit' && Math.hypot(e.clientX - dragStartPt.x, e.clientY - dragStartPt.y) <= 5) {
      selectEntry(null);
    }
    modeDrag = 'none';
  }

  function onWheel(e) {
    if (!openFlag) return;
    if (e.target.closest('.dec-drawer, .dec-inspector')) return;
    tgtDist = THREE.MathUtils.clamp(tgtDist + e.deltaY * 0.008, 4.4, 18.5);
  }

  function onKeyDown(e) {
    if (!openFlag) return;
    if (e.key === 'Escape') {
      if (selectedEntry) selectEntry(null);
      else close();
    } else if ((e.key === 'Delete' || e.key === 'Backspace') && selectedEntry && !e.target.closest('input, select')) {
      btnInsDel?.click();
    }
  }

  overlay?.addEventListener('pointerdown', onPointerDown);
  overlay?.addEventListener('contextmenu', (e) => e.preventDefault());
  overlay?.addEventListener('wheel', onWheel, { passive: true });
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('keydown', onKeyDown);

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
    }
  };
}
