import * as THREE from 'three';

/**
 * Interactive Custom Roller-Coaster Track & Station Builder (`🎢 自定义过山车工坊`)
 *  - Chain-placement mode (`place_track`): click to drop a support pillar & track node,
 *    immediately previews the NEXT connected pillar & live curved rail segment!
 *  - Node inspector (`edit_node`): click any glowing node to adjust Height (Y), Bank (侧倾),
 *    Horizontal Rotation (Yaw), Vertical Slope (Pitch), insert/delete, or set as Station!
 *  - Station placement (`place_station`): move a live 3D translucent ghost of the Grand Victorian
 *    Station anywhere on the terrain and click to merge it seamlessly into the surrounding track!
 *  - Mountain mode: toggle `越过山顶` vs `自动穿山打洞` with custom tunnel bore radius (`3.4–6.5m`).
 *  - Saved Auto-Support Spacing (`supportSpacingM`, `6.0–24.0m`) persists in localStorage and drives
 *    automatic pillar generation whenever placing custom track segments!
 */
export function createCoasterBuilder({
  scene,
  camera,
  renderer,
  controls,
  christmasCoaster,
  sculptMeshes,
  showToast
}) {
  let enabled = false;
  let mode = 'place_track'; // 'place_track' | 'edit_node' | 'place_station' | 'view'
  let selectedNodeIdx = -1;
  let stationGhostYawDeg = 96;
  let placeHeightOffset = 6.5;
  let undoStack = [];
  const MAX_UNDO = 25;

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const pointerDownPos = { x: 0, y: 0 };
  const lastHitPoint = new THREE.Vector3(0, 0, 0);
  let hasLastHit = false;
  let draggingPanel = false;
  const panelDragOffset = { x: 0, y: 0 };

  // Editor-only 3D visuals (hidden when panel is closed)
  const overlayGroup = new THREE.Group();
  overlayGroup.visible = false;
  scene.add(overlayGroup);

  const markersGroup = new THREE.Group();
  overlayGroup.add(markersGroup);

  // Live Chain-Placement Preview (Pillar + Node Cap + Connecting Curve Line)
  const previewGroup = new THREE.Group();
  previewGroup.visible = false;
  const previewPillarMat = new THREE.MeshBasicMaterial({ color: 0xffd54f, transparent: true, opacity: 0.55 });
  const previewCapMat = new THREE.MeshBasicMaterial({ color: 0x4fc3f7, transparent: true, opacity: 0.85 });
  const previewPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 1, 10), previewPillarMat);
  const previewCap = new THREE.Mesh(new THREE.SphereGeometry(0.68, 14, 12), previewCapMat);
  const previewRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.15, 0.12, 8, 24),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.8 })
  );
  previewRing.rotation.x = Math.PI / 2;
  previewGroup.add(previewPillar, previewCap, previewRing);
  overlayGroup.add(previewGroup);

  const previewLineGeo = new THREE.BufferGeometry();
  const previewLine = new THREE.Line(
    previewLineGeo,
    new THREE.LineBasicMaterial({ color: 0xffe066, transparent: true, opacity: 0.92 })
  );
  previewLine.visible = false;
  overlayGroup.add(previewLine);

  // Live Station Ghost Preview
  const stationGhost = christmasCoaster.buildStationGhostMesh();
  stationGhost.visible = false;
  overlayGroup.add(stationGhost);

  // DOM References
  const fabBtn = document.getElementById('btn-coaster-builder-toggle');
  const panel = document.getElementById('coaster-builder-panel');
  const header = document.getElementById('coaster-panel-header');
  const btnClose = document.getElementById('cst-close');
  const btnUndo = document.getElementById('cst-undo');
  const btnReset = document.getElementById('cst-reset');
  const modeBtns = Array.from(document.querySelectorAll('.cst-mode-btn'));
  const mtnBtns = Array.from(document.querySelectorAll('.cst-mtn-btn'));
  const presetBtns = Array.from(document.querySelectorAll('.cst-preset-btn'));
  const sliderTunnel = document.getElementById('cst-tunnel-radius');
  const valTunnel = document.getElementById('cst-tunnel-radius-val');
  const sliderSpacing = document.getElementById('cst-support-spacing');
  const valSpacing = document.getElementById('cst-support-spacing-val');
  const sliderHeight = document.getElementById('cst-node-y');
  const valHeight = document.getElementById('cst-node-y-val');
  const sliderBank = document.getElementById('cst-node-bank');
  const valBank = document.getElementById('cst-node-bank-val');
  const sliderYaw = document.getElementById('cst-node-yaw');
  const valYaw = document.getElementById('cst-node-yaw-val');
  const sliderPitch = document.getElementById('cst-node-pitch');
  const valPitch = document.getElementById('cst-node-pitch-val');
  const nodeBadge = document.getElementById('cst-node-badge');
  const btnInsertAfter = document.getElementById('cst-insert-after');
  const btnDeleteNode = document.getElementById('cst-delete-node');
  const btnSetStation = document.getElementById('cst-set-station');
  const btnCloseLoop = document.getElementById('cst-close-loop');
  const btnNewBlank = document.getElementById('cst-new-blank');
  const btnSave = document.getElementById('cst-save');
  const statusEl = document.getElementById('cst-status');

  const markerSpheres = [];
  const normalNodeMat = new THREE.MeshBasicMaterial({ color: 0x4dd0e1 });
  const stationNodeMat = new THREE.MeshBasicMaterial({ color: 0xffd54f });
  const selectedNodeMat = new THREE.MeshBasicMaterial({ color: 0xff7043 });
  const markerGeo = new THREE.SphereGeometry(0.95, 14, 12);
  const selRingGeo = new THREE.TorusGeometry(1.55, 0.16, 8, 24);
  const selRingMat = new THREE.MeshBasicMaterial({ color: 0xff9800 });

  function pushUndo() {
    undoStack.push(christmasCoaster.getConfig());
    if (undoStack.length > MAX_UNDO) undoStack.shift();
    if (btnUndo) btnUndo.disabled = undoStack.length === 0;
  }

  function clearMarkers() {
    while (markersGroup.children.length > 0) {
      markersGroup.remove(markersGroup.children[0]);
    }
    markerSpheres.length = 0;
  }

  function rebuildMarkers() {
    clearMarkers();
    if (!enabled) return;
    const cfg = christmasCoaster.getConfig();
    cfg.nodes.forEach((n, idx) => {
      const isSt = idx === cfg.stationIdx || n.isStation;
      const isSel = idx === selectedNodeIdx;
      const mat = isSel ? selectedNodeMat : (isSt ? stationNodeMat : normalNodeMat);
      const sp = new THREE.Mesh(markerGeo, mat);
      sp.position.set(n.x, n.y + 0.65, n.z);
      sp.userData = { nodeIdx: idx };
      markersGroup.add(sp);
      markerSpheres.push(sp);

      if (isSel || isSt) {
        const ring = new THREE.Mesh(selRingGeo, isSel ? selRingMat : stationNodeMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(n.x, n.y + 0.65, n.z);
        markersGroup.add(ring);
      }
    });
  }

  function syncUIFromConfig() {
    const cfg = christmasCoaster.getConfig();
    const tel = christmasCoaster.getTelemetry();

    mtnBtns.forEach((b) => {
      b.classList.toggle('active', b.dataset.cstMtn === cfg.mountainMode);
    });
    presetBtns.forEach((b) => {
      b.classList.toggle('active', b.dataset.cstPreset === cfg.preset);
    });
    modeBtns.forEach((b) => {
      b.classList.toggle('active', b.dataset.cstMode === mode);
    });
    if (sliderTunnel) sliderTunnel.value = String(cfg.tunnelRadius);
    if (valTunnel) valTunnel.textContent = `${cfg.tunnelRadius.toFixed(1)}m`;
    if (sliderSpacing) sliderSpacing.value = String(cfg.supportSpacingM);
    if (valSpacing) valSpacing.textContent = `${cfg.supportSpacingM.toFixed(1)}m`;
    if (btnUndo) btnUndo.disabled = undoStack.length === 0;

    if (selectedNodeIdx >= 0 && selectedNodeIdx < cfg.nodes.length) {
      const n = cfg.nodes[selectedNodeIdx];
      if (nodeBadge) {
        nodeBadge.textContent = idxLabel(selectedNodeIdx, cfg.stationIdx);
      }
      if (sliderHeight) sliderHeight.value = String(n.y);
      if (valHeight) valHeight.textContent = `${n.y.toFixed(1)}m`;
      if (sliderBank) sliderBank.value = String(n.bankDeg);
      if (valBank) valBank.textContent = `${Math.round(n.bankDeg)}°`;
      if (sliderYaw) sliderYaw.value = String(n.yawDeg);
      if (valYaw) valYaw.textContent = `${Math.round(n.yawDeg)}°`;
      if (sliderPitch) sliderPitch.value = String(n.pitchDeg);
      if (valPitch) valPitch.textContent = `${Math.round(n.pitchDeg)}°`;
    } else if (mode === 'place_station') {
      if (nodeBadge) nodeBadge.textContent = '🏠 站台朝向预览';
      if (sliderYaw) sliderYaw.value = String(stationGhostYawDeg);
      if (valYaw) valYaw.textContent = `${Math.round(stationGhostYawDeg)}°`;
      if (sliderHeight) sliderHeight.value = String(placeHeightOffset);
      if (valHeight) valHeight.textContent = `+${placeHeightOffset.toFixed(1)}m`;
    } else {
      if (nodeBadge) nodeBadge.textContent = `未选中（新桩离地 +${placeHeightOffset.toFixed(1)}m）`;
      if (sliderHeight) sliderHeight.value = String(placeHeightOffset);
      if (valHeight) valHeight.textContent = `+${placeHeightOffset.toFixed(1)}m`;
    }

    if (statusEl) {
      const pName = cfg.preset === 'crimsonComet' ? '绯红彗星3D' : '抱抱龙冲天赛车';
      const mtnLabel = cfg.mountainMode === 'tunnel' ? `穿山打洞(${tel.tunnelCount}段)` : '越过山顶';
      statusEl.textContent = `${pName} · 节点${cfg.nodes.length} · 全长${tel.trackLengthM}m · ${mtnLabel}`;
    }
    rebuildMarkers();
  }

  function idxLabel(idx, stIdx) {
    return idx === stIdx ? `🏠 站点 #${idx + 1}` : `📍 节点 #${idx + 1}`;
  }

  function updatePointerNDC(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function raycastGround(e) {
    updatePointerNDC(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(sculptMeshes || [], false);
    if (hits.length > 0) {
      return hits[0].point.clone();
    }
    // Fallback horizontal plane y=0
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const out = new THREE.Vector3();
    if (raycaster.ray.intersectPlane(plane, out)) return out;
    return null;
  }

  function updatePreviews(hitPt) {
    if (!enabled || !hitPt) {
      previewGroup.visible = false;
      previewLine.visible = false;
      stationGhost.visible = false;
      return;
    }

    if (mode === 'place_track') {
      stationGhost.visible = false;
      const targetY = THREE.MathUtils.clamp(hitPt.y + placeHeightOffset, 2.5, 42.0);
      const h = Math.max(1.2, targetY + 1.2);
      previewPillar.scale.set(1, h, 1);
      previewPillar.position.set(hitPt.x, -1.2 + h * 0.5, hitPt.z);
      previewCap.position.set(hitPt.x, targetY, hitPt.z);
      previewRing.position.set(hitPt.x, Math.max(0.15, hitPt.y + 0.15), hitPt.z);
      previewGroup.visible = true;

      const cfg = christmasCoaster.getConfig();
      if (cfg.nodes.length > 0) {
        const last = cfg.nodes[cfg.nodes.length - 1];
        const a = new THREE.Vector3(last.x, last.y, last.z);
        const b = new THREE.Vector3(hitPt.x, targetY, hitPt.z);
        const mid = a.clone().lerp(b, 0.5);
        mid.y += Math.max(0.4, a.distanceTo(b) * 0.08);
        const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
        const pts = curve.getPoints(18);
        previewLineGeo.setFromPoints(pts);
        previewLine.visible = true;
      } else {
        previewLine.visible = false;
      }
    } else if (mode === 'place_station') {
      previewGroup.visible = false;
      previewLine.visible = false;
      const stY = THREE.MathUtils.clamp(hitPt.y + Math.max(3.6, placeHeightOffset * 0.72), 3.6, 26.0);
      stationGhost.position.set(hitPt.x, stY, hitPt.z);
      stationGhost.rotation.y = THREE.MathUtils.degToRad(stationGhostYawDeg);
      stationGhost.visible = true;
    } else {
      previewGroup.visible = false;
      previewLine.visible = false;
      stationGhost.visible = false;
    }
  }

  function setMode(nextMode) {
    mode = nextMode;
    if (mode !== 'place_track') {
      previewGroup.visible = false;
      previewLine.visible = false;
    }
    if (mode !== 'place_station') {
      stationGhost.visible = false;
    }
    if (controls) {
      controls.enabled = true;
    }
    syncUIFromConfig();
    if (hasLastHit) updatePreviews(lastHitPoint);
  }

  function setEnabled(flag) {
    enabled = Boolean(flag);
    overlayGroup.visible = enabled;
    if (panel) panel.classList.toggle('hidden', !enabled);
    if (fabBtn) fabBtn.classList.toggle('active', enabled);
    if (!enabled) {
      previewGroup.visible = false;
      previewLine.visible = false;
      stationGhost.visible = false;
      selectedNodeIdx = -1;
      clearMarkers();
    } else {
      syncUIFromConfig();
    }
  }

  function applyAndRefresh(cfg, dispatch = false) {
    christmasCoaster.applyConfig(cfg, { save: true, dispatch });
    syncUIFromConfig();
  }

  function handlePointerDown(e) {
    if (!enabled) return false;
    pointerDownPos.x = e.clientX;
    pointerDownPos.y = e.clientY;
    return false; // Let camera drag still work seamlessly until we confirm a quick click on pointerup!
  }

  function handlePointerMove(e) {
    if (!enabled) return;
    if (e && e.target && e.target !== renderer.domElement) return;
    if (mode !== 'place_track' && mode !== 'place_station') return;
    const hit = raycastGround(e);
    if (hit) {
      lastHitPoint.copy(hit);
      hasLastHit = true;
      updatePreviews(hit);
    }
  }

  function handlePointerUp(e) {
    if (!enabled || mode === 'view') return false;
    const ev = e || { clientX: pointerDownPos.x, clientY: pointerDownPos.y, button: 0 };
    if (ev.target && ev.target !== renderer.domElement) return false;
    if (ev.button !== undefined && ev.button !== 0) return false;
    const dist = Math.hypot((ev.clientX || 0) - pointerDownPos.x, (ev.clientY || 0) - pointerDownPos.y);
    if (dist > 7) return false; // Was an orbit drag, NOT a placement click!

    if (mode === 'edit_node') {
      updatePointerNDC(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(markerSpheres, false);
      if (hits.length > 0) {
        selectedNodeIdx = hits[0].object.userData.nodeIdx;
        syncUIFromConfig();
        showToast?.(`🎯 已选中${nodeBadge?.textContent || '节点'}，可用下方滑块微调高度/倾斜/旋转/俯仰`, 2400);
        return true;
      }
      return false;
    }

    const hit = raycastGround(ev);
    if (!hit) return false;
    lastHitPoint.copy(hit);
    hasLastHit = true;

    const cfg = christmasCoaster.getConfig();
    if (mode === 'place_track') {
      // Snap-close loop if clicking near Node #0 with >= 3 nodes!
      if (!cfg.closed && cfg.nodes.length >= 3) {
        const first = cfg.nodes[0];
        if (Math.hypot(hit.x - first.x, hit.z - first.z) < 6.0) {
          pushUndo();
          cfg.closed = true;
          applyAndRefresh(cfg, true);
          showToast?.('🔗 已自动闭合成环，过山车发车试跑啦！', 3200);
          return true;
        }
      }
      pushUndo();
      const targetY = THREE.MathUtils.clamp(hit.y + placeHeightOffset, 2.5, 42.0);
      const newNode = {
        x: Number(hit.x.toFixed(2)),
        y: Number(targetY.toFixed(2)),
        z: Number(hit.z.toFixed(2)),
        bankDeg: 0,
        yawDeg: 0,
        pitchDeg: 0,
        isStation: cfg.nodes.length === 0
      };
      if (cfg.nodes.length === 0) cfg.stationIdx = 0;
      cfg.nodes.push(newNode);
      selectedNodeIdx = cfg.nodes.length - 1;
      applyAndRefresh(cfg, false);
      updatePreviews(hit);
      showToast?.(`📍 已部署第 ${cfg.nodes.length} 根轨道支撑柱（已自动按 ${cfg.supportSpacingM.toFixed(1)}m 间隔补柱），移动鼠标继续连接下一段！`, 2600);
      return true;
    }

    if (mode === 'place_station') {
      pushUndo();
      const stY = THREE.MathUtils.clamp(hit.y + Math.max(3.6, placeHeightOffset * 0.72), 3.6, 26.0);
      if (cfg.stationIdx >= 0 && cfg.stationIdx < cfg.nodes.length) {
        const sn = cfg.nodes[cfg.stationIdx];
        sn.x = Number(hit.x.toFixed(2));
        sn.y = Number(stY.toFixed(2));
        sn.z = Number(hit.z.toFixed(2));
        sn.yawDeg = stationGhostYawDeg;
        sn.bankDeg = 0;
        sn.pitchDeg = 0;
        sn.isStation = true;
        selectedNodeIdx = cfg.stationIdx;
      } else {
        const stNode = {
          x: Number(hit.x.toFixed(2)),
          y: Number(stY.toFixed(2)),
          z: Number(hit.z.toFixed(2)),
          bankDeg: 0,
          yawDeg: stationGhostYawDeg,
          pitchDeg: 0,
          isStation: true
        };
        cfg.nodes.unshift(stNode);
        cfg.stationIdx = 0;
        selectedNodeIdx = 0;
      }
      applyAndRefresh(cfg, false);
      showToast?.('🏠 站台已放置并与周围轨道自动平顺对接！（可用 Q/E 或水平旋转滑块微调朝向）', 3200);
      return true;
    }
    return false;
  }

  // Bind UI Events
  if (fabBtn) {
    fabBtn.addEventListener('click', () => setEnabled(!enabled));
  }
  if (btnClose) {
    btnClose.addEventListener('click', () => setEnabled(false));
  }
  if (btnUndo) {
    btnUndo.addEventListener('click', () => {
      if (!undoStack.length) return;
      const prev = undoStack.pop();
      christmasCoaster.applyConfig(prev, { save: true, dispatch: false });
      selectedNodeIdx = Math.min(selectedNodeIdx, prev.nodes.length - 1);
      syncUIFromConfig();
      showToast?.('↩ 已撤回上一步轨道操作', 1800);
    });
  }
  if (btnReset) {
    btnReset.addEventListener('click', () => {
      pushUndo();
      christmasCoaster.resetToDefault();
      selectedNodeIdx = 0;
      syncUIFromConfig();
      showToast?.('🔄 已恢复默认双圈穿山圣诞过山车！', 2800);
    });
  }
  modeBtns.forEach((b) => {
    b.addEventListener('click', () => {
      const m = b.dataset.cstMode;
      setMode(m === mode && m !== 'view' ? 'view' : m);
    });
  });
  presetBtns.forEach((b) => {
    b.addEventListener('click', () => {
      const pk = b.dataset.cstPreset;
      if (christmasCoaster.getPreset() === pk) return;
      pushUndo();
      christmasCoaster.setPreset(pk, { dispatch: true });
      selectedNodeIdx = 0;
      syncUIFromConfig();
      const topBtn = document.getElementById('btn-coaster-preset');
      if (topBtn) {
        topBtn.textContent = pk === 'crimsonComet' ? '🔁 切换：抱抱龙冲天赛车' : '🔁 切换：绯红彗星3D';
      }
      showToast?.(
        pk === 'crimsonComet'
          ? '☄️ 已切换为《绯红彗星 · 极速3D过山车》（红钢轨 + 白立柱 + 360°大回环 + 彩虹霓虹隧道）！'
          : '🦕 已切换为《抱抱龙冲天赛车（大人版）· 圣诞联名版》（橙宽轨 + 紫大回环 + 太空火箭穹顶 + GO弹射拱门）！',
        3400
      );
    });
  });
  mtnBtns.forEach((b) => {
    b.addEventListener('click', () => {
      const mtn = b.dataset.cstMtn;
      const cfg = christmasCoaster.getConfig();
      if (cfg.mountainMode === mtn) return;
      pushUndo();
      cfg.mountainMode = mtn;
      applyAndRefresh(cfg, false);
      showToast?.(
        mtn === 'tunnel'
          ? `🕳️ 已切换为自动穿山打洞模式（洞口半径 ${cfg.tunnelRadius.toFixed(1)}m）`
          : '⛰️ 已切换为越过山顶模式（自动抬升轨道避开山体）',
        2800
      );
    });
  });

  if (sliderTunnel) {
    sliderTunnel.addEventListener('input', () => {
      const cfg = christmasCoaster.getConfig();
      cfg.tunnelRadius = Number(sliderTunnel.value);
      if (valTunnel) valTunnel.textContent = `${cfg.tunnelRadius.toFixed(1)}m`;
      applyAndRefresh(cfg, false);
    });
  }
  if (sliderSpacing) {
    sliderSpacing.addEventListener('input', () => {
      const cfg = christmasCoaster.getConfig();
      cfg.supportSpacingM = Number(sliderSpacing.value);
      if (valSpacing) valSpacing.textContent = `${cfg.supportSpacingM.toFixed(1)}m`;
      applyAndRefresh(cfg, false);
    });
  }

  function mutateSelectedNode(updater) {
    const cfg = christmasCoaster.getConfig();
    if (selectedNodeIdx < 0 || selectedNodeIdx >= cfg.nodes.length) return false;
    updater(cfg.nodes[selectedNodeIdx]);
    applyAndRefresh(cfg, false);
    return true;
  }

  if (sliderHeight) {
    sliderHeight.addEventListener('input', () => {
      const v = Number(sliderHeight.value);
      if (selectedNodeIdx >= 0 && mode === 'edit_node') {
        if (valHeight) valHeight.textContent = `${v.toFixed(1)}m`;
        mutateSelectedNode((n) => { n.y = v; });
      } else {
        placeHeightOffset = THREE.MathUtils.clamp(v, 2.5, 32.0);
        if (valHeight) valHeight.textContent = `+${placeHeightOffset.toFixed(1)}m`;
        if (hasLastHit) updatePreviews(lastHitPoint);
      }
    });
  }
  if (sliderBank) {
    sliderBank.addEventListener('input', () => {
      const v = Number(sliderBank.value);
      if (valBank) valBank.textContent = `${Math.round(v)}°`;
      mutateSelectedNode((n) => { n.bankDeg = v; });
    });
  }
  if (sliderYaw) {
    sliderYaw.addEventListener('input', () => {
      const v = Number(sliderYaw.value);
      if (valYaw) valYaw.textContent = `${Math.round(v)}°`;
      if (mode === 'place_station') {
        stationGhostYawDeg = v;
        if (hasLastHit) updatePreviews(lastHitPoint);
      } else {
        mutateSelectedNode((n) => { n.yawDeg = v; });
      }
    });
  }
  if (sliderPitch) {
    sliderPitch.addEventListener('input', () => {
      const v = Number(sliderPitch.value);
      if (valPitch) valPitch.textContent = `${Math.round(v)}°`;
      mutateSelectedNode((n) => { n.pitchDeg = v; });
    });
  }

  if (btnInsertAfter) {
    btnInsertAfter.addEventListener('click', () => {
      const cfg = christmasCoaster.getConfig();
      if (selectedNodeIdx < 0 || selectedNodeIdx >= cfg.nodes.length) return;
      const a = cfg.nodes[selectedNodeIdx];
      const b = cfg.nodes[(selectedNodeIdx + 1) % cfg.nodes.length];
      pushUndo();
      const inserted = {
        x: Number(((a.x + b.x) * 0.5).toFixed(2)),
        y: Number(((a.y + b.y) * 0.5).toFixed(2)),
        z: Number(((a.z + b.z) * 0.5).toFixed(2)),
        bankDeg: 0,
        yawDeg: 0,
        pitchDeg: 0,
        isStation: false
      };
      cfg.nodes.splice(selectedNodeIdx + 1, 0, inserted);
      if (cfg.stationIdx > selectedNodeIdx) cfg.stationIdx++;
      selectedNodeIdx = selectedNodeIdx + 1;
      applyAndRefresh(cfg, false);
      showToast?.('➕ 已在后方插入新节点！', 1800);
    });
  }
  if (btnDeleteNode) {
    btnDeleteNode.addEventListener('click', () => {
      const cfg = christmasCoaster.getConfig();
      if (selectedNodeIdx < 0 || selectedNodeIdx >= cfg.nodes.length) return;
      pushUndo();
      cfg.nodes.splice(selectedNodeIdx, 1);
      if (cfg.stationIdx === selectedNodeIdx) cfg.stationIdx = cfg.nodes.length ? 0 : -1;
      else if (cfg.stationIdx > selectedNodeIdx) cfg.stationIdx--;
      selectedNodeIdx = Math.min(selectedNodeIdx, cfg.nodes.length - 1);
      applyAndRefresh(cfg, false);
      showToast?.('🗑️ 已删除该轨道节点', 1800);
    });
  }
  if (btnSetStation) {
    btnSetStation.addEventListener('click', () => {
      const cfg = christmasCoaster.getConfig();
      if (selectedNodeIdx < 0 || selectedNodeIdx >= cfg.nodes.length) return;
      pushUndo();
      cfg.nodes.forEach((n, idx) => { n.isStation = idx === selectedNodeIdx; });
      cfg.stationIdx = selectedNodeIdx;
      applyAndRefresh(cfg, false);
      showToast?.('🏠 已将该节点设为站台并自动平顺对接轨道！', 2600);
    });
  }
  if (btnCloseLoop) {
    btnCloseLoop.addEventListener('click', () => {
      const cfg = christmasCoaster.getConfig();
      if (cfg.nodes.length < 3) {
        showToast?.('请至少放置 3 个轨道节点再闭合成环哦！', 2400);
        return;
      }
      pushUndo();
      cfg.closed = true;
      applyAndRefresh(cfg, true);
      showToast?.('🚀 轨道已闭合成环，过山车发车试跑中！', 2800);
    });
  }
  if (btnNewBlank) {
    btnNewBlank.addEventListener('click', () => {
      pushUndo();
      const blank = {
        closed: false,
        supportSpacingM: christmasCoaster.getSupportSpacing(),
        mountainMode: christmasCoaster.getConfig().mountainMode,
        tunnelRadius: christmasCoaster.getConfig().tunnelRadius,
        stationIdx: -1,
        nodes: []
      };
      selectedNodeIdx = -1;
      applyAndRefresh(blank, false);
      setMode('place_station');
      showToast?.('✨ 已清空！请先点地形放置「🏠 站台」，再切到「➕ 放置轨道」逐柱连接！', 3800);
    });
  }
  if (btnSave) {
    btnSave.addEventListener('click', () => {
      const ok = christmasCoaster.saveConfigNow();
      showToast?.(
        ok ? '💾 已保存自定义过山车轨道、站台、隧道与柱距设定！' : '⚠️ 保存失败，浏览器存储可能已满',
        2600
      );
    });
  }

  // Q / E keyboard rotation for station ghost or selected node yaw
  window.addEventListener('keydown', (e) => {
    if (!enabled) return;
    if (e.key === 'q' || e.key === 'Q' || e.key === 'e' || e.key === 'E') {
      const step = (e.key === 'q' || e.key === 'Q') ? -10 : 10;
      if (mode === 'place_station') {
        stationGhostYawDeg = ((stationGhostYawDeg + step + 180) % 360) - 180;
        syncUIFromConfig();
        if (hasLastHit) updatePreviews(lastHitPoint);
      } else if (selectedNodeIdx >= 0) {
        mutateSelectedNode((n) => {
          n.yawDeg = ((n.yawDeg + step + 180) % 360) - 180;
        });
      }
    }
  });

  // Draggable panel header
  if (header && panel) {
    header.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button')) return;
      draggingPanel = true;
      const rect = panel.getBoundingClientRect();
      panelDragOffset.x = e.clientX - rect.left;
      panelDragOffset.y = e.clientY - rect.top;
      header.setPointerCapture?.(e.pointerId);
    });
    window.addEventListener('pointermove', (e) => {
      if (!draggingPanel) return;
      panel.style.left = `${Math.max(8, Math.min(window.innerWidth - 300, e.clientX - panelDragOffset.x))}px`;
      panel.style.top = `${Math.max(8, Math.min(window.innerHeight - 160, e.clientY - panelDragOffset.y))}px`;
      panel.style.right = 'auto';
      panel.style.bottom = 'auto';
    });
    window.addEventListener('pointerup', () => {
      draggingPanel = false;
    });
  }

  return {
    isEnabled: () => enabled,
    setEnabled,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    saveNow: () => christmasCoaster.saveConfigNow(),
    getMode: () => mode,
    refreshUI: () => syncUIFromConfig()
  };
}
