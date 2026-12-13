import * as THREE from 'three';

/**
 * Interactive 3D Free Builder / Decoration Mode Controller:
 *  - Select any tagged `userData.editable` building, tree, plant, lamp, or indoor furniture
 *  - Drag freely on XZ plane or along dedicated X (red) / Y (green) / Z (blue) 3D gizmo axes
 *  - Rotate (X/Y/Z in degrees to 2 decimal places), Mirror (X / Z flip), and Reset
 *  - Elastic spring bounce animation on BOTH selection AND placement!
 *  - Full Undo history stack (button + Ctrl/Cmd+Z)
 *  - Draggable floating inspector panel with exact 2-decimal-place numeric inputs
 */
export function createSceneBuilder({
  scene,
  camera,
  renderer,
  controls,
  getActiveTargets,
  showToast
}) {
  let enabled = false;
  let selectedObj = null;
  let dragMode = null; // null | 'xz' | 'x' | 'y' | 'z' | 'free' | 'scale' | 'rotX' | 'rotY' | 'rotZ'
  let dragChanged = false;
  let dragStartSnapshot = null;

  // Persistent Layout Storage (Auto-saves immediately on every change & restores on page load!)
  const LAYOUT_STORAGE_KEY = 'christmas_town_builder_layout_v1';
  const editableKeyMap = new WeakMap();
  let savedLayoutCache = {};

  function loadLayoutMapFromStorage() {
    try {
      const raw = localStorage.getItem(LAYOUT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return {};
  }

  function flushLayoutToStorage() {
    try {
      localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(savedLayoutCache));
    } catch {
      // ignore storage quota errors
    }
  }

  function assignEditableKeys() {
    const counts = new Map();
    scene.traverse((obj) => {
      if (obj.userData && obj.userData.editable) {
        const baseName = String(obj.userData.editable.name || 'obj').trim();
        const c = (counts.get(baseName) || 0) + 1;
        counts.set(baseName, c);
        const key = c === 1 ? baseName : `${baseName}#${c}`;
        editableKeyMap.set(obj, key);
      }
    });
  }

  function saveObjectTransform(obj) {
    if (!obj) return;
    let key = editableKeyMap.get(obj);
    if (!key) {
      assignEditableKeys();
      key = editableKeyMap.get(obj);
    }
    if (!key) return;
    const bs = obj.userData._builderBaseScale || obj.scale;
    const bc = ensureBoxConfig(obj);
    savedLayoutCache[key] = {
      pos: [Number(obj.position.x.toFixed(4)), Number(obj.position.y.toFixed(4)), Number(obj.position.z.toFixed(4))],
      rot: [Number(obj.rotation.x.toFixed(5)), Number(obj.rotation.y.toFixed(5)), Number(obj.rotation.z.toFixed(5))],
      scale: [Number(bs.x.toFixed(4)), Number(bs.y.toFixed(4)), Number(bs.z.toFixed(4))],
      boxRot: bc.rotOffset.map((v) => Number(v.toFixed(5))),
      boxSize: bc.sizeMult.map((v) => Number(v.toFixed(4))),
      forwardYaw: Number(bc.forwardYaw.toFixed(5))
    };
    flushLayoutToStorage();
  }

  function ensureBoxConfig(obj) {
    if (!obj.userData._builderBoxConfig) {
      obj.userData._builderBoxConfig = {
        rotOffset: [0, 0, 0],
        sizeMult: [1, 1, 1],
        forwardYaw: 0
      };
    }
    return obj.userData._builderBoxConfig;
  }

  function getLocalObjectBounds(obj) {
    if (localBoundsCache.has(obj)) return localBoundsCache.get(obj);
    // Temporarily evaluate bounding box in object's unrotated local frame for a TRUE Oriented Bounding Box (OBB)!
    const prevPos = obj.position.clone();
    const prevRot = obj.rotation.clone();
    const prevScale = obj.scale.clone();
    obj.position.set(0, 0, 0);
    obj.rotation.set(0, 0, 0);
    obj.scale.set(1, 1, 1);
    obj.updateMatrixWorld(true);
    const localBox = new THREE.Box3().setFromObject(obj);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    localBox.getSize(size);
    localBox.getCenter(center);
    // Restore exact transform immediately
    obj.position.copy(prevPos);
    obj.rotation.copy(prevRot);
    obj.scale.copy(prevScale);
    obj.updateMatrixWorld(true);

    const res = {
      size: new THREE.Vector3(Math.max(size.x, 0.25), Math.max(size.y, 0.25), Math.max(size.z, 0.25)),
      center
    };
    localBoundsCache.set(obj, res);
    return res;
  }

  function restoreSavedLayout() {
    assignEditableKeys();
    savedLayoutCache = loadLayoutMapFromStorage();
    let restoredCount = 0;
    scene.traverse((obj) => {
      if (obj.userData && obj.userData.editable) {
        // Cache true factory default BEFORE restoring saved user layout so "复原" always works!
        ensureBaseTransform(obj);
        const key = editableKeyMap.get(obj);
        const rec = key ? savedLayoutCache[key] : null;
        if (rec && Array.isArray(rec.pos) && Array.isArray(rec.rot) && Array.isArray(rec.scale)) {
          obj.position.set(rec.pos[0], rec.pos[1], rec.pos[2]);
          obj.rotation.set(rec.rot[0], rec.rot[1], rec.rot[2]);
          obj.userData._builderBaseScale = new THREE.Vector3(rec.scale[0], rec.scale[1], rec.scale[2]);
          obj.scale.copy(obj.userData._builderBaseScale);
          const bc = ensureBoxConfig(obj);
          if (Array.isArray(rec.boxRot)) bc.rotOffset = [...rec.boxRot];
          if (Array.isArray(rec.boxSize)) bc.sizeMult = [...rec.boxSize];
          if (typeof rec.forwardYaw === 'number') bc.forwardYaw = rec.forwardYaw;
          restoredCount++;
        }
      }
    });
    if (restoredCount > 0 && renderer.shadowMap.enabled) {
      renderer.shadowMap.needsUpdate = true;
    }
  }

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const dragPlane = new THREE.Plane();
  const dragHit = new THREE.Vector3();
  const dragOffset = new THREE.Vector3();
  const dragAxisDir = new THREE.Vector3();
  const dragAxisOrigin = new THREE.Vector3();
  // Reusable scratch objects (zero per-frame GC allocation!)
  const tmpBox = new THREE.Box3();
  const tmpWorldPos = new THREE.Vector3();
  const tmpWorldQuat = new THREE.Quaternion();
  const tmpWorldScale = new THREE.Vector3();
  const tmpSize = new THREE.Vector3();
  const tmpCenter = new THREE.Vector3();
  const tmpEuler = new THREE.Euler();
  const tmpQuatOff = new THREE.Quaternion();
  const localBoundsCache = new WeakMap();
  let gizmoDirty = true;
  let forwardIndicatorEnabled = false;

  // Undo stack & original transform cache
  const undoStack = [];
  const MAX_UNDO = 80;
  const initialTransforms = new WeakMap();

  // Active elastic bounce animations: Map<Object3D, { type, elapsed, duration }>
  const bounceMap = new Map();

  // =========================================================================
  // 3D XYZ AXIS GIZMO + SELECTION RING (always crisp & clickable on top!)
  // =========================================================================
  const gizmoRoot = new THREE.Group();
  gizmoRoot.visible = false;
  scene.add(gizmoRoot);

  const makeAxisArrow = (axis, colorHex, dirVec) => {
    const g = new THREE.Group();
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      depthTest: false,
      transparent: true,
      opacity: 0.94
    });
    const shaftLen = 1.15;
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, shaftLen, 10), mat);
    shaft.position.y = shaftLen / 2;
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.28, 12), mat);
    head.position.y = shaftLen + 0.14;
    // Slightly larger invisible hit cylinder so touch/mouse grabbing is effortless!
    const hitCyl = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, shaftLen + 0.35, 8),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitCyl.position.y = (shaftLen + 0.35) / 2;

    [shaft, head, hitCyl].forEach((m) => {
      m.renderOrder = 999;
      m.userData.gizmoAxis = axis;
    });
    g.add(shaft, head, hitCyl);
    g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dirVec.clone().normalize());
    return g;
  };

  const xArrow = makeAxisArrow('x', 0xff4d5a, new THREE.Vector3(1, 0, 0));
  const yArrow = makeAxisArrow('y', 0x3ee07a, new THREE.Vector3(0, 1, 0));
  const zArrow = makeAxisArrow('z', 0x4ca6ff, new THREE.Vector3(0, 0, 1));

  const centerOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 14, 12),
    new THREE.MeshBasicMaterial({ color: 0xffe482, depthTest: false })
  );
  centerOrb.renderOrder = 1000;
  centerOrb.userData.gizmoAxis = 'free';

  const centerHitOrb = new THREE.Mesh(
    new THREE.SphereGeometry(0.24, 10, 8),
    new THREE.MeshBasicMaterial({ visible: false })
  );
  centerHitOrb.userData.gizmoAxis = 'free';
  centerOrb.add(centerHitOrb);

  const selectRing = new THREE.Mesh(
    new THREE.RingGeometry(0.92, 1.06, 36),
    new THREE.MeshBasicMaterial({
      color: 0xffdc70,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
      depthTest: false
    })
  );
  selectRing.rotation.x = -Math.PI / 2;
  selectRing.renderOrder = 998;

  gizmoRoot.add(xArrow, yArrow, zArrow, centerOrb, selectRing);

  // =========================================================================
  // 3-AXIS INTERACTIVE ROTATION GIZMO RINGS (Red X / Green Y / Blue Z)
  // Surrounds the selected object so dragging any ring freely rotates that axis!
  // =========================================================================
  const rotGizmoRoot = new THREE.Group();
  rotGizmoRoot.visible = false;
  scene.add(rotGizmoRoot);

  const makeRotationRing = (rotAxisKey, colorHex, orientEuler) => {
    const wrap = new THREE.Group();
    const visMat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.88,
      depthTest: false
    });
    const visRing = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.026, 10, 48), visMat);
    visRing.renderOrder = 999;
    visRing.userData.gizmoRotAxis = rotAxisKey;

    // 4 directional bead markers around the ring so rotation feels tactile & unmistakable
    for (let k = 0; k < 4; k++) {
      const a = (k / 4) * Math.PI * 2;
      const bead = new THREE.Mesh(new THREE.SphereGeometry(0.058, 8, 8), visMat);
      bead.position.set(Math.cos(a), Math.sin(a), 0);
      bead.renderOrder = 1000;
      bead.userData.gizmoRotAxis = rotAxisKey;
      wrap.add(bead);
    }

    // Generous invisible hit torus for effortless mouse/touch grabbing
    const hitRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.0, 0.14, 8, 32),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    hitRing.userData.gizmoRotAxis = rotAxisKey;

    wrap.add(visRing, hitRing);
    wrap.rotation.copy(orientEuler);
    wrap.userData.visMat = visMat;
    wrap.userData.baseColor = colorHex;
    return wrap;
  };

  // X-ring lies in YZ plane (normal = +X), Y-ring lies in XZ plane (normal = +Y), Z-ring lies in XY plane (normal = +Z)
  const rotRingX = makeRotationRing('rotX', 0xff5263, new THREE.Euler(0, Math.PI / 2, 0));
  const rotRingY = makeRotationRing('rotY', 0x3ef082, new THREE.Euler(Math.PI / 2, 0, 0));
  const rotRingZ = makeRotationRing('rotZ', 0x4fb4ff, new THREE.Euler(0, 0, 0));
  rotGizmoRoot.add(rotRingX, rotRingY, rotRingZ);
  const rotRings = [rotRingX, rotRingY, rotRingZ];

  // Rotation drag state
  let rotStartAngle = 0;
  let rotStartValue = 0;
  const rotPlaneOrigin = new THREE.Vector3();
  const rotBasisU = new THREE.Vector3();
  const rotBasisV = new THREE.Vector3();
  const tmpRotVec = new THREE.Vector3();

  // Full 3D Oriented Bounding Box (OBB) Frame + 8 Grabbable Corner Scale Handles!
  const bboxGroup = new THREE.Group();
  bboxGroup.visible = false;
  scene.add(bboxGroup);

  // Single-Object Forward Direction Indicator Arrow (🧭 正面方向指向标)
  const forwardArrowGroup = new THREE.Group();
  forwardArrowGroup.visible = false;
  const fwdMat = new THREE.MeshBasicMaterial({ color: 0x38f2ff, depthTest: false, transparent: true, opacity: 0.96 });
  const fwdShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.45, 10), fwdMat);
  fwdShaft.rotation.x = Math.PI / 2;
  fwdShaft.position.z = 0.725;
  fwdShaft.renderOrder = 1002;
  const fwdHead = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.42, 12), fwdMat);
  fwdHead.rotation.x = Math.PI / 2;
  fwdHead.position.z = 1.62;
  fwdHead.renderOrder = 1002;
  const fwdRing = new THREE.Mesh(new THREE.RingGeometry(0.24, 0.34, 24), fwdMat);
  fwdRing.rotation.x = -Math.PI / 2;
  fwdRing.renderOrder = 1002;
  forwardArrowGroup.add(fwdShaft, fwdHead, fwdRing);
  scene.add(forwardArrowGroup);

  const bboxWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)),
    new THREE.LineBasicMaterial({
      color: 0xffe07a,
      transparent: true,
      opacity: 0.88,
      depthTest: false
    })
  );
  bboxWire.renderOrder = 997;
  bboxGroup.add(bboxWire);

  const cornerMat = new THREE.MeshBasicMaterial({ color: 0xfff6d1, depthTest: false });
  const cornerHitMat = new THREE.MeshBasicMaterial({ visible: false });
  const cornerHandles = [];
  const cornerSigns = [
    [-0.5, -0.5, -0.5], [0.5, -0.5, -0.5], [-0.5, 0.5, -0.5], [0.5, 0.5, -0.5],
    [-0.5, -0.5, 0.5],  [0.5, -0.5, 0.5],  [-0.5, 0.5, 0.5],  [0.5, 0.5, 0.5]
  ];
  cornerSigns.forEach(([sx, sy, sz]) => {
    const cWrap = new THREE.Group();
    const vis = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.11), cornerMat);
    vis.renderOrder = 1001;
    vis.userData.gizmoCorner = true;
    const hit = new THREE.Mesh(new THREE.SphereGeometry(0.22, 8, 6), cornerHitMat);
    hit.userData.gizmoCorner = true;
    cWrap.add(vis, hit);
    cWrap.userData.cornerSign = [sx, sy, sz];
    bboxGroup.add(cWrap);
    cornerHandles.push(cWrap);
  });

  // Corner-drag scaling state (invisible horizontal line at grabbed point: above = grow, below = shrink!)
  let scaleStartY = 0;
  let scaleStartBase = new THREE.Vector3(1, 1, 1);

  // =========================================================================
  // UI ELEMENTS (Toggle Icon Button + Draggable 2-Decimal Inspector Panel)
  // =========================================================================
  const toggleBtn = document.getElementById('btn-builder-toggle');
  const panel = document.getElementById('builder-panel');
  const panelHeader = document.getElementById('builder-panel-header');
  const selectedNameEl = document.getElementById('builder-selected-name');
  const controlsWrap = document.getElementById('builder-controls-wrap');
  const emptyHintEl = document.getElementById('builder-empty-hint');

  const inputPX = document.getElementById('bld-px');
  const inputPY = document.getElementById('bld-py');
  const inputPZ = document.getElementById('bld-pz');
  const inputRX = document.getElementById('bld-rx');
  const inputRY = document.getElementById('bld-ry');
  const inputRZ = document.getElementById('bld-rz');
  const inputSX = document.getElementById('bld-sx');
  const inputSY = document.getElementById('bld-sy');
  const inputSZ = document.getElementById('bld-sz');

  // OBB Selection Box Custom Rotation (BRX/BRY/BRZ), Dimensions (BW/BH/BD), and Forward Direction Indicator!
  const inputBRX = document.getElementById('bld-brx');
  const inputBRY = document.getElementById('bld-bry');
  const inputBRZ = document.getElementById('bld-brz');
  const inputBW = document.getElementById('bld-bw');
  const inputBH = document.getElementById('bld-bh');
  const inputBD = document.getElementById('bld-bd');
  const inputFwdYaw = document.getElementById('bld-fwd-yaw');
  const btnFwdToggle = document.getElementById('btn-forward-arrow-toggle');
  const btnFwdPanelToggle = document.getElementById('bld-fwd-toggle');
  const btnBoxAlignFwd = document.getElementById('bld-box-align-fwd');

  const btnRotMinus = document.getElementById('bld-rot-minus');
  const btnRotPlus = document.getElementById('bld-rot-plus');
  const btnRot90 = document.getElementById('bld-rot-90');
  const btnMirrorX = document.getElementById('bld-mirror-x');
  const btnMirrorZ = document.getElementById('bld-mirror-z');
  const btnUndo = document.getElementById('bld-undo');
  const btnReset = document.getElementById('bld-reset');
  const btnClose = document.getElementById('bld-close');

  // Make the Inspector Panel freely draggable by its header bar (mouse + touch!)
  if (panel && panelHeader) {
    let draggingPanel = false;
    let pOffX = 0;
    let pOffY = 0;

    panelHeader.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      draggingPanel = true;
      const rect = panel.getBoundingClientRect();
      pOffX = e.clientX - rect.left;
      pOffY = e.clientY - rect.top;
      panel.style.left = `${rect.left}px`;
      panel.style.top = `${rect.top}px`;
      panel.style.right = 'auto';
      panel.style.bottom = 'auto';
      panelHeader.setPointerCapture(e.pointerId);
      e.stopPropagation();
    });

    panelHeader.addEventListener('pointermove', (e) => {
      if (!draggingPanel) return;
      const maxX = Math.max(8, window.innerWidth - panel.offsetWidth - 8);
      const maxY = Math.max(8, window.innerHeight - panel.offsetHeight - 8);
      const nx = THREE.MathUtils.clamp(e.clientX - pOffX, 8, maxX);
      const ny = THREE.MathUtils.clamp(e.clientY - pOffY, 8, maxY);
      panel.style.left = `${nx}px`;
      panel.style.top = `${ny}px`;
    });

    panelHeader.addEventListener('pointerup', (e) => {
      if (!draggingPanel) return;
      draggingPanel = false;
      try {
        panelHeader.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    });
  }

  // =========================================================================
  // HELPERS: BASE SCALE, SNAPSHOTS, UNDO, ELASTIC BOUNCE & PANEL SYNC
  // =========================================================================
  function ensureBaseTransform(obj) {
    if (!obj.userData._builderBaseScale) {
      obj.userData._builderBaseScale = obj.scale.clone();
    }
    if (!initialTransforms.has(obj)) {
      initialTransforms.set(obj, {
        pos: obj.position.clone(),
        rot: obj.rotation.clone(),
        scale: obj.userData._builderBaseScale.clone()
      });
    }
  }

  function makeSnapshot(obj) {
    ensureBaseTransform(obj);
    return {
      obj,
      pos: obj.position.clone(),
      rot: obj.rotation.clone(),
      scale: obj.userData._builderBaseScale.clone()
    };
  }

  function pushUndo(snapshot) {
    if (!snapshot) return;
    undoStack.push(snapshot);
    if (undoStack.length > MAX_UNDO) undoStack.shift();
    updateUndoButton();
  }

  function updateUndoButton() {
    if (!btnUndo) return;
    btnUndo.disabled = undoStack.length === 0;
    btnUndo.textContent = undoStack.length > 0 ? `↩ 撤回 (${undoStack.length})` : '↩ 撤回';
  }

  function playElasticBounce(obj, type = 'select') {
    if (!obj) return;
    ensureBaseTransform(obj);
    bounceMap.set(obj, {
      type,
      elapsed: 0,
      duration: type === 'place' ? 0.54 : 0.46
    });
  }

  function syncGizmoToSelected() {
    if (!enabled || !selectedObj) {
      gizmoRoot.visible = false;
      rotGizmoRoot.visible = false;
      bboxGroup.visible = false;
      forwardArrowGroup.visible = false;
      gizmoDirty = false;
      return;
    }
    selectedObj.updateMatrixWorld(true);
    selectedObj.getWorldPosition(tmpWorldPos);
    selectedObj.getWorldQuaternion(tmpWorldQuat);
    selectedObj.getWorldScale(tmpWorldScale);

    const lb = getLocalObjectBounds(selectedObj);
    const bc = ensureBoxConfig(selectedObj);

    // True OBB world center & scaled dimensions (matching object orientation + user W/H/D adjustments!)
    const bw = Math.max(0.25, lb.size.x * Math.abs(tmpWorldScale.x) * bc.sizeMult[0]);
    const bh = Math.max(0.25, lb.size.y * Math.abs(tmpWorldScale.y) * bc.sizeMult[1]);
    const bd = Math.max(0.25, lb.size.z * Math.abs(tmpWorldScale.z) * bc.sizeMult[2]);
    tmpCenter.copy(lb.center).multiply(tmpWorldScale).applyQuaternion(tmpWorldQuat).add(tmpWorldPos);

    const maxDim = Math.max(bw, bh, bd, 1.2);
    const gizmoScale = THREE.MathUtils.clamp(maxDim * 0.34, 0.72, 2.4);

    gizmoRoot.visible = true;
    gizmoRoot.position.set(tmpWorldPos.x, tmpWorldPos.y + 0.08, tmpWorldPos.z);
    xArrow.scale.setScalar(gizmoScale);
    yArrow.scale.setScalar(gizmoScale);
    zArrow.scale.setScalar(gizmoScale);
    centerOrb.scale.setScalar(gizmoScale);

    const ringRadius = THREE.MathUtils.clamp(Math.max(bw, bd) * 0.56, 0.55, 3.2);
    selectRing.scale.setScalar(ringRadius);

    // Sync 3-axis interactive rotation rings surrounding the selected object's center!
    const rotRadius = THREE.MathUtils.clamp(maxDim * 0.62, 0.72, 3.8);
    rotGizmoRoot.visible = true;
    rotGizmoRoot.position.copy(tmpCenter);
    rotGizmoRoot.scale.setScalar(rotRadius);

    // Sync TRUE Oriented Bounding Box (OBB) aligned to selectedObj's rotation + custom Box Rotation offset!
    tmpEuler.set(bc.rotOffset[0], bc.rotOffset[1], bc.rotOffset[2]);
    tmpQuatOff.setFromEuler(tmpEuler);
    bboxGroup.visible = true;
    bboxGroup.position.copy(tmpCenter);
    bboxGroup.quaternion.copy(tmpWorldQuat).multiply(tmpQuatOff);
    bboxWire.scale.set(bw, bh, bd);
    const cornerVisualScale = THREE.MathUtils.clamp(maxDim * 0.22, 0.65, 1.85);
    for (const cWrap of cornerHandles) {
      const [sx, sy, sz] = cWrap.userData.cornerSign;
      cWrap.position.set(sx * bw, sy * bh, sz * bd);
      cWrap.scale.setScalar(cornerVisualScale);
    }

    // Sync Single-Object Forward Direction Indicator Arrow (🧭 正面方向指向标)
    if (forwardIndicatorEnabled) {
      forwardArrowGroup.visible = true;
      forwardArrowGroup.position.copy(tmpCenter);
      tmpEuler.set(0, bc.forwardYaw, 0);
      tmpQuatOff.setFromEuler(tmpEuler);
      forwardArrowGroup.quaternion.copy(tmpWorldQuat).multiply(tmpQuatOff);
      forwardArrowGroup.scale.setScalar(THREE.MathUtils.clamp(maxDim * 0.42, 0.75, 2.5));
    } else {
      forwardArrowGroup.visible = false;
    }
    gizmoDirty = false;
  }

  function syncPanelInputs() {
    if (!panel) return;
    updateUndoButton();
    if (!selectedObj) {
      if (selectedNameEl) selectedNameEl.textContent = '未选中物体';
      if (controlsWrap) controlsWrap.classList.add('hidden');
      if (emptyHintEl) emptyHintEl.classList.remove('hidden');
      return;
    }
    if (selectedNameEl) {
      selectedNameEl.textContent = selectedObj.userData.editable?.name || '装饰物体';
    }
    if (controlsWrap) controlsWrap.classList.remove('hidden');
    if (emptyHintEl) emptyHintEl.classList.add('hidden');

    const activeEl = document.activeElement;
    if (inputPX && activeEl !== inputPX) inputPX.value = selectedObj.position.x.toFixed(2);
    if (inputPY && activeEl !== inputPY) inputPY.value = selectedObj.position.y.toFixed(2);
    if (inputPZ && activeEl !== inputPZ) inputPZ.value = selectedObj.position.z.toFixed(2);

    const radToDeg = 180 / Math.PI;
    if (inputRX && activeEl !== inputRX) inputRX.value = (selectedObj.rotation.x * radToDeg).toFixed(2);
    if (inputRY && activeEl !== inputRY) inputRY.value = (selectedObj.rotation.y * radToDeg).toFixed(2);
    if (inputRZ && activeEl !== inputRZ) inputRZ.value = (selectedObj.rotation.z * radToDeg).toFixed(2);

    const bs = selectedObj.userData._builderBaseScale || selectedObj.scale;
    if (inputSX && activeEl !== inputSX) inputSX.value = bs.x.toFixed(2);
    if (inputSY && activeEl !== inputSY) inputSY.value = bs.y.toFixed(2);
    if (inputSZ && activeEl !== inputSZ) inputSZ.value = bs.z.toFixed(2);

    const bc = ensureBoxConfig(selectedObj);
    const lb = getLocalObjectBounds(selectedObj);
    if (inputBRX && activeEl !== inputBRX) inputBRX.value = (bc.rotOffset[0] * radToDeg).toFixed(1);
    if (inputBRY && activeEl !== inputBRY) inputBRY.value = (bc.rotOffset[1] * radToDeg).toFixed(1);
    if (inputBRZ && activeEl !== inputBRZ) inputBRZ.value = (bc.rotOffset[2] * radToDeg).toFixed(1);
    if (inputBW && activeEl !== inputBW) inputBW.value = (lb.size.x * Math.abs(bs.x) * bc.sizeMult[0]).toFixed(2);
    if (inputBH && activeEl !== inputBH) inputBH.value = (lb.size.y * Math.abs(bs.y) * bc.sizeMult[1]).toFixed(2);
    if (inputBD && activeEl !== inputBD) inputBD.value = (lb.size.z * Math.abs(bs.z) * bc.sizeMult[2]).toFixed(2);
    if (inputFwdYaw && activeEl !== inputFwdYaw) inputFwdYaw.value = (bc.forwardYaw * radToDeg).toFixed(1);
  }

  function selectObject(obj) {
    selectedObj = obj || null;
    if (selectedObj) {
      ensureBaseTransform(selectedObj);
      playElasticBounce(selectedObj, 'select');
    }
    syncGizmoToSelected();
    syncPanelInputs();
  }

  function setEnabled(flag) {
    enabled = Boolean(flag);
    if (toggleBtn) toggleBtn.classList.toggle('active', enabled);
    if (panel) panel.classList.toggle('hidden', !enabled);
    if (!enabled) {
      dragMode = null;
      selectedObj = null;
      gizmoRoot.visible = false;
      rotGizmoRoot.visible = false;
      bboxGroup.visible = false;
      forwardArrowGroup.visible = false;
      controls.enabled = true;
    } else {
      syncGizmoToSelected();
      syncPanelInputs();
      if (showToast) {
        showToast('🛠️ 自由布置模式已开启：单击选中物体，拖箭头移动、拖红绿蓝三色圆环自由旋转、拖角点缩放，所有改动实时自动保存！', 4600);
      }
    }
  }

  function undo() {
    if (undoStack.length === 0) return;
    const snap = undoStack.pop();
    if (!snap || !snap.obj) return;
    snap.obj.position.copy(snap.pos);
    snap.obj.rotation.copy(snap.rot);
    snap.obj.userData._builderBaseScale = snap.scale.clone();
    snap.obj.scale.copy(snap.scale);
    selectedObj = snap.obj;
    playElasticBounce(snap.obj, 'place');
    saveObjectTransform(snap.obj);
    syncGizmoToSelected();
    syncPanelInputs();
    if (showToast) showToast('↩ 已撤回上一步摆放操作并同步保存', 1800);
  }

  function mirrorAxis(axis) {
    if (!selectedObj) return;
    pushUndo(makeSnapshot(selectedObj));
    const bs = selectedObj.userData._builderBaseScale;
    bs[axis] *= -1;
    selectedObj.scale.copy(bs);
    playElasticBounce(selectedObj, 'place');
    saveObjectTransform(selectedObj);
    syncGizmoToSelected();
    syncPanelInputs();
  }

  function rotateByY(degDelta) {
    if (!selectedObj) return;
    pushUndo(makeSnapshot(selectedObj));
    selectedObj.rotation.y += THREE.MathUtils.degToRad(degDelta);
    playElasticBounce(selectedObj, 'place');
    saveObjectTransform(selectedObj);
    syncGizmoToSelected();
    syncPanelInputs();
  }

  function resetSelected() {
    if (!selectedObj) return;
    const init = initialTransforms.get(selectedObj);
    if (!init) return;
    pushUndo(makeSnapshot(selectedObj));
    selectedObj.position.copy(init.pos);
    selectedObj.rotation.copy(init.rot);
    selectedObj.userData._builderBaseScale = init.scale.clone();
    selectedObj.scale.copy(init.scale);
    playElasticBounce(selectedObj, 'place');
    const key = editableKeyMap.get(selectedObj);
    if (key && savedLayoutCache[key]) {
      delete savedLayoutCache[key];
      flushLayoutToStorage();
    }
    syncGizmoToSelected();
    syncPanelInputs();
    if (showToast) showToast('🎯 已复原该物体的初始位置与角度', 2000);
  }

  // Bind Panel Buttons & 2-Decimal Numeric Inputs
  if (toggleBtn) toggleBtn.addEventListener('click', () => setEnabled(!enabled));
  if (btnClose) btnClose.addEventListener('click', () => setEnabled(false));
  if (btnUndo) btnUndo.addEventListener('click', () => undo());
  if (btnReset) btnReset.addEventListener('click', () => resetSelected());
  if (btnMirrorX) btnMirrorX.addEventListener('click', () => mirrorAxis('x'));
  if (btnMirrorZ) btnMirrorZ.addEventListener('click', () => mirrorAxis('z'));
  if (btnRotMinus) btnRotMinus.addEventListener('click', () => rotateByY(-15));
  if (btnRotPlus) btnRotPlus.addEventListener('click', () => rotateByY(15));
  if (btnRot90) btnRot90.addEventListener('click', () => rotateByY(90));

  function bindNumericInput(el, applyFn) {
    if (!el) return;
    let preEditSnap = null;
    el.addEventListener('focus', () => {
      if (selectedObj) preEditSnap = makeSnapshot(selectedObj);
    });
    el.addEventListener('input', () => {
      if (!selectedObj) return;
      const val = parseFloat(el.value);
      if (Number.isNaN(val)) return;
      applyFn(selectedObj, val);
      saveObjectTransform(selectedObj);
      syncGizmoToSelected();
    });
    el.addEventListener('change', () => {
      if (!selectedObj) return;
      const val = parseFloat(el.value);
      if (!Number.isNaN(val)) {
        if (preEditSnap) {
          pushUndo(preEditSnap);
          preEditSnap = null;
        }
        applyFn(selectedObj, val);
        el.value = val.toFixed(2);
        saveObjectTransform(selectedObj);
        playElasticBounce(selectedObj, 'place');
        syncGizmoToSelected();
      }
    });
  }

  bindNumericInput(inputPX, (obj, v) => { obj.position.x = v; });
  bindNumericInput(inputPY, (obj, v) => { obj.position.y = v; });
  bindNumericInput(inputPZ, (obj, v) => { obj.position.z = v; });
  bindNumericInput(inputRX, (obj, v) => { obj.rotation.x = THREE.MathUtils.degToRad(v); });
  bindNumericInput(inputRY, (obj, v) => { obj.rotation.y = THREE.MathUtils.degToRad(v); });
  bindNumericInput(inputRZ, (obj, v) => { obj.rotation.z = THREE.MathUtils.degToRad(v); });
  bindNumericInput(inputSX, (obj, v) => {
    ensureBaseTransform(obj);
    const clamped = Math.abs(v) < 0.05 ? (v < 0 ? -0.05 : 0.05) : THREE.MathUtils.clamp(v, -5, 5);
    obj.userData._builderBaseScale.x = clamped;
    obj.scale.x = clamped;
  });
  bindNumericInput(inputSY, (obj, v) => {
    ensureBaseTransform(obj);
    const clamped = Math.abs(v) < 0.05 ? (v < 0 ? -0.05 : 0.05) : THREE.MathUtils.clamp(v, -5, 5);
    obj.userData._builderBaseScale.y = clamped;
    obj.scale.y = clamped;
  });
  bindNumericInput(inputSZ, (obj, v) => {
    ensureBaseTransform(obj);
    const clamped = Math.abs(v) < 0.05 ? (v < 0 ? -0.05 : 0.05) : THREE.MathUtils.clamp(v, -5, 5);
    obj.userData._builderBaseScale.z = clamped;
    obj.scale.z = clamped;
  });

  // Bind OBB Box Rotation (BRX/BRY/BRZ), Box Dimensions (BW/BH/BD), and Forward Direction Yaw!
  bindNumericInput(inputBRX, (obj, v) => { ensureBoxConfig(obj).rotOffset[0] = THREE.MathUtils.degToRad(v); });
  bindNumericInput(inputBRY, (obj, v) => { ensureBoxConfig(obj).rotOffset[1] = THREE.MathUtils.degToRad(v); });
  bindNumericInput(inputBRZ, (obj, v) => { ensureBoxConfig(obj).rotOffset[2] = THREE.MathUtils.degToRad(v); });
  bindNumericInput(inputBW, (obj, v) => {
    const lb = getLocalObjectBounds(obj);
    const bs = obj.userData._builderBaseScale || obj.scale;
    ensureBoxConfig(obj).sizeMult[0] = THREE.MathUtils.clamp(v / Math.max(0.1, lb.size.x * Math.abs(bs.x)), 0.15, 6);
  });
  bindNumericInput(inputBH, (obj, v) => {
    const lb = getLocalObjectBounds(obj);
    const bs = obj.userData._builderBaseScale || obj.scale;
    ensureBoxConfig(obj).sizeMult[1] = THREE.MathUtils.clamp(v / Math.max(0.1, lb.size.y * Math.abs(bs.y)), 0.15, 6);
  });
  bindNumericInput(inputBD, (obj, v) => {
    const lb = getLocalObjectBounds(obj);
    const bs = obj.userData._builderBaseScale || obj.scale;
    ensureBoxConfig(obj).sizeMult[2] = THREE.MathUtils.clamp(v / Math.max(0.1, lb.size.z * Math.abs(bs.z)), 0.15, 6);
  });
  bindNumericInput(inputFwdYaw, (obj, v) => { ensureBoxConfig(obj).forwardYaw = THREE.MathUtils.degToRad(v); });

  function setForwardIndicator(flag) {
    forwardIndicatorEnabled = Boolean(flag);
    if (btnFwdToggle) btnFwdToggle.classList.toggle('active', forwardIndicatorEnabled);
    if (btnFwdPanelToggle) btnFwdPanelToggle.classList.toggle('active', forwardIndicatorEnabled);
    if (forwardIndicatorEnabled && !enabled) setEnabled(true);
    syncGizmoToSelected();
    if (showToast) {
      showToast(
        forwardIndicatorEnabled
          ? '🧭 正面方向指向标已开启：选中任意物体可查看并调节青色正面箭头与选中框朝向！'
          : '🧭 已隐藏正面方向指向标',
        2600
      );
    }
  }
  if (btnFwdToggle) btnFwdToggle.addEventListener('click', () => setForwardIndicator(!forwardIndicatorEnabled));
  if (btnFwdPanelToggle) btnFwdPanelToggle.addEventListener('click', () => setForwardIndicator(!forwardIndicatorEnabled));
  if (btnBoxAlignFwd) {
    btnBoxAlignFwd.addEventListener('click', () => {
      if (!selectedObj) return;
      const bc = ensureBoxConfig(selectedObj);
      bc.rotOffset[1] = bc.forwardYaw;
      saveObjectTransform(selectedObj);
      syncGizmoToSelected();
      syncPanelInputs();
      if (showToast) showToast('📐 选中框方向已精准对齐物体正面指向标！', 2200);
    });
  }

  // Ctrl+Z / Cmd+Z shortcut while in Edit Mode
  window.addEventListener('keydown', (e) => {
    if (!enabled) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      if (document.activeElement && document.activeElement.tagName === 'INPUT') return;
      e.preventDefault();
      undo();
    } else if (e.key === 'Escape') {
      selectObject(null);
    }
  });

  // =========================================================================
  // POINTER INTERACTION (Select + XZ / X / Y / Z Dragging)
  // =========================================================================
  function updatePointer(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function findEditableRoot(obj) {
    let cur = obj;
    while (cur) {
      if (cur.userData && cur.userData.editable) return cur;
      cur = cur.parent;
    }
    return null;
  }

  function beginAxisDrag(axis, obj) {
    dragMode = axis;
    dragChanged = false;
    dragStartSnapshot = makeSnapshot(obj);
    controls.enabled = false;

    const worldPos = new THREE.Vector3();
    obj.getWorldPosition(worldPos);
    dragAxisOrigin.copy(worldPos);

    if (axis === 'free') {
      // Unrestricted 3D free drag on a camera-facing plane through the object!
      const camDir = new THREE.Vector3();
      camera.getWorldDirection(camDir);
      dragPlane.setFromNormalAndCoplanarPoint(camDir.negate(), worldPos);
      if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
        dragOffset.subVectors(worldPos, dragHit);
      }
    } else if (axis === 'xz') {
      dragPlane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0, 1, 0), worldPos);
      if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
        dragOffset.subVectors(worldPos, dragHit);
      }
    } else {
      if (axis === 'x') dragAxisDir.set(1, 0, 0);
      else if (axis === 'y') dragAxisDir.set(0, 1, 0);
      else dragAxisDir.set(0, 0, 1);

      // Build a plane containing the drag axis and facing the camera as directly as possible
      const camDir = new THREE.Vector3();
      camera.getWorldDirection(camDir);
      const planeNorm = new THREE.Vector3()
        .crossVectors(dragAxisDir, camDir)
        .cross(dragAxisDir)
        .normalize();
      if (planeNorm.lengthSq() < 0.001) {
        planeNorm.set(0, 0, 1);
      }
      dragPlane.setFromNormalAndCoplanarPoint(planeNorm, worldPos);
      if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
        dragOffset.subVectors(worldPos, dragHit);
      }
    }
  }

  function beginRotationDrag(rotAxisKey, obj) {
    dragMode = rotAxisKey; // 'rotX' | 'rotY' | 'rotZ'
    dragChanged = false;
    dragStartSnapshot = makeSnapshot(obj);
    controls.enabled = false;

    rotPlaneOrigin.copy(rotGizmoRoot.position);
    let planeNormal;
    if (rotAxisKey === 'rotX') {
      planeNormal = new THREE.Vector3(1, 0, 0);
      rotBasisU.set(0, 1, 0);
      rotBasisV.set(0, 0, 1);
      rotStartValue = obj.rotation.x;
    } else if (rotAxisKey === 'rotY') {
      planeNormal = new THREE.Vector3(0, 1, 0);
      rotBasisU.set(1, 0, 0);
      rotBasisV.set(0, 0, -1);
      rotStartValue = obj.rotation.y;
    } else {
      planeNormal = new THREE.Vector3(0, 0, 1);
      rotBasisU.set(1, 0, 0);
      rotBasisV.set(0, 1, 0);
      rotStartValue = obj.rotation.z;
    }

    dragPlane.setFromNormalAndCoplanarPoint(planeNormal, rotPlaneOrigin);
    if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
      tmpRotVec.subVectors(dragHit, rotPlaneOrigin);
      rotStartAngle = Math.atan2(tmpRotVec.dot(rotBasisV), tmpRotVec.dot(rotBasisU));
    } else {
      rotStartAngle = 0;
    }

    // Highlight active rotation ring
    rotRings.forEach((r) => {
      const isMe = r.children[0].userData.gizmoRotAxis === rotAxisKey;
      r.userData.visMat.opacity = isMe ? 1.0 : 0.28;
    });
  }

  function handlePointerDown(e) {
    if (!enabled) return false;
    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);

    // 1. Check 3D XYZ Translation Arrows, 3-Axis Rotation Rings & Corner Scale Handles FIRST!
    if (selectedObj && gizmoRoot.visible) {
      const gizmoHits = raycaster.intersectObjects([xArrow, yArrow, zArrow, centerOrb], true);
      if (gizmoHits.length > 0) {
        const axis = gizmoHits[0].object.userData.gizmoAxis;
        if (axis) {
          beginAxisDrag(axis, selectedObj);
          return true;
        }
      }
      const rotHits = raycaster.intersectObjects(rotRings, true);
      if (rotHits.length > 0) {
        const rotAxis = rotHits[0].object.userData.gizmoRotAxis;
        if (rotAxis) {
          beginRotationDrag(rotAxis, selectedObj);
          return true;
        }
      }
      const cornerHits = raycaster.intersectObjects(cornerHandles, true);
      if (cornerHits.length > 0 && cornerHits[0].object.userData.gizmoCorner) {
        dragMode = 'scale';
        dragChanged = false;
        dragStartSnapshot = makeSnapshot(selectedObj);
        scaleStartY = e.clientY;
        scaleStartBase.copy(selectedObj.userData._builderBaseScale);
        controls.enabled = false;
        return true;
      }
    }

    // 2. Check editable objects in the active world
    const targets = getActiveTargets();
    const hits = raycaster.intersectObjects(targets, true);
    for (const h of hits) {
      const editable = findEditableRoot(h.object);
      if (editable) {
        const wasSame = editable === selectedObj;
        if (!wasSame) {
          selectObject(editable);
        } else {
          playElasticBounce(editable, 'select');
        }
        // Start immediate drag (Shift = vertical Y drag, default = horizontal XZ drag!)
        beginAxisDrag(e.shiftKey ? 'y' : 'xz', editable);
        return true;
      }
    }

    // Clicked empty sky/ground -> allow normal OrbitControls camera rotation
    return false;
  }

  function handlePointerMove(e) {
    if (!enabled || !dragMode || !selectedObj) return false;

    // Bounding-Box Corner Drag Scaling:
    // Invisible horizontal line passes through the grabbed corner (y = scaleStartY):
    // dragging anywhere ABOVE that horizontal line grows larger; anywhere BELOW shrinks smaller!
    if (dragMode === 'scale') {
      const dy = scaleStartY - e.clientY; // > 0 above horizontal line, < 0 below horizontal line
      const mult = THREE.MathUtils.clamp(Math.exp(dy * 0.0075), 0.15, 4.0);
      const bs = selectedObj.userData._builderBaseScale;
      bs.set(
        THREE.MathUtils.clamp(scaleStartBase.x * mult, -5, 5),
        THREE.MathUtils.clamp(scaleStartBase.y * mult, -5, 5),
        THREE.MathUtils.clamp(scaleStartBase.z * mult, -5, 5)
      );
      selectedObj.scale.copy(bs);
      dragChanged = true;
      syncGizmoToSelected();
      syncPanelInputs();
      return true;
    }

    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);

    // 3-Axis Free Rotation Ring Dragging (X / Y / Z)!
    if (dragMode === 'rotX' || dragMode === 'rotY' || dragMode === 'rotZ') {
      if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
        tmpRotVec.subVectors(dragHit, rotPlaneOrigin);
        const curAngle = Math.atan2(tmpRotVec.dot(rotBasisV), tmpRotVec.dot(rotBasisU));
        const deltaAngle = curAngle - rotStartAngle;
        if (dragMode === 'rotX') selectedObj.rotation.x = rotStartValue + deltaAngle;
        else if (dragMode === 'rotY') selectedObj.rotation.y = rotStartValue + deltaAngle;
        else selectedObj.rotation.z = rotStartValue + deltaAngle;
        dragChanged = true;
        syncGizmoToSelected();
        syncPanelInputs();
      }
      return true;
    }

    if (raycaster.ray.intersectPlane(dragPlane, dragHit)) {
      const targetWorld = dragHit.clone().add(dragOffset);
      if (dragMode === 'x' || dragMode === 'y' || dragMode === 'z') {
        const delta = targetWorld.sub(dragAxisOrigin);
        const proj = delta.dot(dragAxisDir);
        targetWorld.copy(dragAxisOrigin).addScaledVector(dragAxisDir, proj);
      }
      if (selectedObj.parent) {
        selectedObj.parent.worldToLocal(targetWorld);
      }
      selectedObj.position.copy(targetWorld);
      dragChanged = true;
      syncGizmoToSelected();
      syncPanelInputs();
    }
    return true;
  }

  function handlePointerUp() {
    if (!enabled || !dragMode) return false;
    const obj = selectedObj;
    const didMove = dragChanged;
    const snap = dragStartSnapshot;

    dragMode = null;
    dragChanged = false;
    dragStartSnapshot = null;
    controls.enabled = true;
    rotRings.forEach((r) => {
      r.userData.visMat.opacity = 0.88;
    });

    if (obj && didMove) {
      pushUndo(snap);
      saveObjectTransform(obj);
      playElasticBounce(obj, 'place');
      syncGizmoToSelected();
      syncPanelInputs();
    }
    return true;
  }

  // =========================================================================
  // PER-FRAME UPDATE (Elastic Spring Bounce + Subtle Selection Ring Pulse)
  // =========================================================================
  function update(dt, elapsed) {
    if (bounceMap.size > 0) {
      for (const [obj, anim] of bounceMap.entries()) {
        anim.elapsed += dt;
        const base = obj.userData._builderBaseScale || new THREE.Vector3(1, 1, 1);
        const t = Math.min(1, anim.elapsed / anim.duration);

        if (t >= 1) {
          obj.scale.copy(base);
          bounceMap.delete(obj);
        } else if (anim.type === 'place') {
          // Satisfying landing squash-and-stretch elastic bounce!
          const decay = Math.exp(-6.2 * t);
          const wave = Math.sin(t * Math.PI * 3.5);
          const sy = 1 - decay * wave * 0.19;
          const sxz = 1 + decay * wave * 0.14;
          obj.scale.set(base.x * sxz, base.y * sy, base.z * sxz);
        } else {
          // Crisp springy selection pop!
          const decay = Math.exp(-6.8 * t);
          const wave = Math.sin(t * Math.PI * 3.2);
          const sy = 1 + decay * wave * 0.14;
          const sxz = 1 + decay * wave * 0.10;
          obj.scale.set(base.x * sxz, base.y * sy, base.z * sxz);
        }
      }
    }

    if (enabled && selectedObj && gizmoRoot.visible) {
      selectRing.material.opacity = 0.68 + Math.sin(elapsed * 4.5) * 0.22;
      if (!dragMode && (gizmoDirty || bounceMap.has(selectedObj))) {
        syncGizmoToSelected();
      }
    }
  }

  function exportLayoutData() {
    assignEditableKeys();
    const out = {};
    scene.traverse((obj) => {
      if (obj.userData && obj.userData.editable) {
        const key = editableKeyMap.get(obj);
        if (!key) return;
        const bs = obj.userData._builderBaseScale || obj.scale;
        const bc = ensureBoxConfig(obj);
        out[key] = {
          pos: [Number(obj.position.x.toFixed(4)), Number(obj.position.y.toFixed(4)), Number(obj.position.z.toFixed(4))],
          rot: [Number(obj.rotation.x.toFixed(5)), Number(obj.rotation.y.toFixed(5)), Number(obj.rotation.z.toFixed(5))],
          scale: [Number(bs.x.toFixed(4)), Number(bs.y.toFixed(4)), Number(bs.z.toFixed(4))],
          boxRot: bc.rotOffset.map((v) => Number(v.toFixed(5))),
          boxSize: bc.sizeMult.map((v) => Number(v.toFixed(4))),
          forwardYaw: Number(bc.forwardYaw.toFixed(5))
        };
      }
    });
    return out;
  }

  function importLayoutData(layoutMap) {
    assignEditableKeys();
    savedLayoutCache = layoutMap && typeof layoutMap === 'object' ? JSON.parse(JSON.stringify(layoutMap)) : {};
    scene.traverse((obj) => {
      if (obj.userData && obj.userData.editable) {
        ensureBaseTransform(obj);
        const key = editableKeyMap.get(obj);
        const rec = key ? savedLayoutCache[key] : null;
        if (rec && Array.isArray(rec.pos) && Array.isArray(rec.rot) && Array.isArray(rec.scale)) {
          obj.position.set(rec.pos[0], rec.pos[1], rec.pos[2]);
          obj.rotation.set(rec.rot[0], rec.rot[1], rec.rot[2]);
          obj.userData._builderBaseScale = new THREE.Vector3(rec.scale[0], rec.scale[1], rec.scale[2]);
          obj.scale.copy(obj.userData._builderBaseScale);
          const bc = ensureBoxConfig(obj);
          if (Array.isArray(rec.boxRot)) bc.rotOffset = [...rec.boxRot];
          if (Array.isArray(rec.boxSize)) bc.sizeMult = [...rec.boxSize];
          if (typeof rec.forwardYaw === 'number') bc.forwardYaw = rec.forwardYaw;
        } else {
          const init = initialTransforms.get(obj);
          if (init) {
            obj.position.copy(init.pos);
            obj.rotation.copy(init.rot);
            obj.userData._builderBaseScale = init.scale.clone();
            obj.scale.copy(init.scale);
          }
        }
      }
    });
    flushLayoutToStorage();
    syncGizmoToSelected();
    syncPanelInputs();
    if (renderer.shadowMap.enabled) renderer.shadowMap.needsUpdate = true;
  }

  function saveAllNow() {
    savedLayoutCache = exportLayoutData();
    flushLayoutToStorage();
  }

  // Immediately restore any previously saved user layout on page startup!
  restoreSavedLayout();

  return {
    isEnabled: () => enabled,
    isDragging: () => Boolean(dragMode),
    setEnabled,
    selectObject,
    undo,
    restoreSavedLayout,
    exportLayoutData,
    importLayoutData,
    saveAllNow,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    update
  };
}
