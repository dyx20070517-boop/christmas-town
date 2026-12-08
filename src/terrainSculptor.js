import * as THREE from 'three';

/**
 * Interactive 3D Snow Mountain & Terrain Sculpting + Digging/Tunneling Engine:
 *  - Raise (增高), Lower (凹陷), and Dig / Long-Press Tunnel-Through (挖洞 / 长按挖穿)
 *  - Visualized 3D glowing dual-ring brush cursor conforming to ground & mountain surfaces
 *  - Dynamic Height-Driven Rock Foundation Coloring (mountains rising from flat snow develop
 *    progressively darker basalt stone foundations as height increases, with snowy summits!)
 *  - Physical Vertical Grounding & Anti-Clipping for all houses/buildings above sculpted ground
 *  - Real-time persistent auto-save & auto-restore via localStorage
 */
export function createTerrainSculptor({
  scene,
  camera,
  renderer,
  controls,
  sculptMeshes,
  getGroundableObjects,
  showToast
}) {
  const STORAGE_KEY = 'christmas_town_terrain_sculpt_v1';

  let enabled = false;
  let mode = 'raise'; // 'raise' | 'lower' | 'dig'
  let brushRadius = 6.5;
  let brushStrength = 1.0;
  let brushSubdiv = 3; // 1 (broad soft) .. 5 (fine crisp sculpted detail)

  let isSculpting = false;
  let activeHitMesh = null;
  const activeHitWorld = new THREE.Vector3();
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  const tmpLocal = new THREE.Vector3();
  const tmpWorld = new THREE.Vector3();
  const tmpCol = new THREE.Color();

  // Rock & Snow Alpine Palette for Height-Driven Geological Shading
  const snowWhite = new THREE.Color(0xeef5ff);
  const lightRock = new THREE.Color(0x636e82);
  const darkRock = new THREE.Color(0x283042);
  const deepBasalt = new THREE.Color(0x131926);
  const pitShadow = new THREE.Color(0x0f1420);

  // Cache original pristine mesh data (positions, colors, indices) for Reset & Tunnel-Through!
  const meshRecords = sculptMeshes.map((mesh, mIdx) => {
    const geo = mesh.geometry;
    const posAttr = geo.attributes.position;
    let colAttr = geo.attributes.color;
    if (!colAttr) {
      const arr = new Float32Array(posAttr.count * 3);
      for (let i = 0; i < posAttr.count; i++) {
        arr[i * 3] = 0.935;
        arr[i * 3 + 1] = 0.962;
        arr[i * 3 + 2] = 1.0;
      }
      colAttr = new THREE.BufferAttribute(arr, 3);
      geo.setAttribute('color', colAttr);
    }
    const origY = new Float32Array(posAttr.count);
    for (let i = 0; i < posAttr.count; i++) origY[i] = posAttr.getY(i);
    const origColors = new Float32Array(colAttr.array);
    const origIndex = geo.index ? new Uint32Array(geo.index.array) : null;
    const holeMask = new Uint8Array(posAttr.count); // 1 = pierced/dug straight through!
    return {
      mIdx,
      mesh,
      geo,
      posAttr,
      colAttr,
      origY,
      origColors,
      origIndex,
      holeMask,
      isGround: Boolean(mesh.userData.sculptableGround)
    };
  });

  // =========================================================================
  // VISUALIZED 3D BRUSH RANGE INDICATOR (Outer Range Ring + Inner Core + Pin)
  // =========================================================================
  const brushGroup = new THREE.Group();
  brushGroup.visible = false;
  const outerRingMat = new THREE.MeshBasicMaterial({
    color: 0x3ef082,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.88,
    depthTest: false
  });
  const innerRingMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.55,
    depthTest: false
  });
  const outerRing = new THREE.Mesh(new THREE.RingGeometry(0.94, 1.0, 48), outerRingMat);
  outerRing.rotation.x = -Math.PI / 2;
  outerRing.renderOrder = 1005;
  const innerRing = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.46, 36), innerRingMat);
  innerRing.rotation.x = -Math.PI / 2;
  innerRing.renderOrder = 1005;
  const centerPin = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.8, 8), outerRingMat);
  centerPin.position.y = 0.9;
  centerPin.renderOrder = 1005;
  brushGroup.add(outerRing, innerRing, centerPin);
  scene.add(brushGroup);

  function syncBrushVisualColor() {
    const col = mode === 'raise' ? 0x3ef082 : mode === 'lower' ? 0xffaa3b : 0xff4766;
    outerRingMat.color.setHex(col);
    outerRing.scale.setScalar(brushRadius);
    innerRing.scale.setScalar(brushRadius);
  }
  syncBrushVisualColor();

  // =========================================================================
  // HEIGHT-DRIVEN ROCK FOUNDATION COLORING & TUNNEL INDEX REBUILDING
  // =========================================================================
  function updateVertexRockColor(rec, vIdx, localPeakH) {
    const y = rec.posAttr.getY(vIdx);
    const baseY = rec.origY[vIdx];
    const delta = y - baseY;

    if (rec.holeMask[vIdx]) {
      tmpCol.copy(pitShadow);
    } else if (delta < -0.55) {
      // Dug pit / valley walls turn into dark exposed stone/earth
      const pitT = THREE.MathUtils.clamp((-delta - 0.55) / 2.8, 0, 1);
      tmpCol.setRGB(rec.origColors[vIdx * 3], rec.origColors[vIdx * 3 + 1], rec.origColors[vIdx * 3 + 2]).lerp(pitShadow, pitT * 0.88);
    } else if (rec.isGround) {
      // Ground raised into a Mountain!
      // Once peak rises above 2.4 units, base foundation becomes progressively darker stone as height grows!
      if (y > 1.8 && localPeakH > 2.4) {
        const peakIntensity = THREE.MathUtils.clamp((localPeakH - 2.4) / 14.0, 0, 1);
        const relH = y / Math.max(2.5, localPeakH);
        // Darkest rock at lower/mid foundation (relH: 0.15..0.68), snowy cap near summit (relH > 0.72)!
        const stoneCol = lightRock.clone().lerp(deepBasalt, peakIntensity);
        if (relH < 0.68) {
          const rockWeight = THREE.MathUtils.smoothstep(y, 1.8, 4.2) * (0.45 + peakIntensity * 0.55);
          tmpCol.copy(snowWhite).lerp(stoneCol, rockWeight);
        } else {
          const snowCapT = THREE.MathUtils.smoothstep(relH, 0.68, 0.88);
          tmpCol.copy(stoneCol).lerp(snowWhite, snowCapT);
        }
      } else {
        tmpCol.copy(snowWhite);
      }
    } else {
      // Existing Meili Snow Mountain Range: preserve crisp alpine snow vs deep basalt cliff contrast!
      const snowLine = 7.5;
      const rockCol = darkRock.clone().lerp(deepBasalt, THREE.MathUtils.clamp(localPeakH / 32, 0, 1));
      if (y > snowLine + 5.0) {
        tmpCol.copy(snowWhite);
      } else if (y > snowLine) {
        tmpCol.copy(rockCol).lerp(snowWhite, (y - snowLine) / 5.0);
      } else {
        tmpCol.copy(rockCol);
      }
    }
    rec.colAttr.setXYZ(vIdx, tmpCol.r, tmpCol.g, tmpCol.b);
  }

  function rebuildTunnelIndex(rec) {
    if (!rec.origIndex) return;
    const orig = rec.origIndex;
    const kept = [];
    for (let i = 0; i < orig.length; i += 3) {
      const a = orig[i];
      const b = orig[i + 1];
      const c = orig[i + 2];
      // If any vertex of this triangle has been dug straight through, omit the triangle to create a REAL hole!
      if (rec.holeMask[a] || rec.holeMask[b] || rec.holeMask[c]) continue;
      kept.push(a, b, c);
    }
    rec.geo.setIndex(kept);
  }

  // =========================================================================
  // PHYSICAL GROUND-SNAP FOR HOUSES / BUILDINGS (Zero Clipping & Vertical Gravity!)
  // =========================================================================
  const downRay = new THREE.Raycaster();
  const downOrigin = new THREE.Vector3();
  const downDir = new THREE.Vector3(0, -1, 0);
  const objWorldPos = new THREE.Vector3();

  function snapNearbyBuildingsToGround(centerWorld, radius) {
    if (!getGroundableObjects) return;
    const objs = getGroundableObjects();
    if (!objs || objs.length === 0) return;

    const groundMeshes = meshRecords.map((r) => r.mesh);
    const checkR = radius + 4.5;

    for (const obj of objs) {
      if (!obj || !obj.visible) continue;
      obj.getWorldPosition(objWorldPos);
      const distXZ = Math.hypot(objWorldPos.x - centerWorld.x, objWorldPos.z - centerWorld.z);
      if (distXZ > checkR) continue;

      // Sample ground surface at center + 4 footprint offsets so building base NEVER clips into slope!
      let maxGroundY = -Infinity;
      const offsets = [
        [0, 0],
        [0.9, 0.9],
        [-0.9, 0.9],
        [0.9, -0.9],
        [-0.9, -0.9]
      ];
      for (const [ox, oz] of offsets) {
        downOrigin.set(objWorldPos.x + ox, 65, objWorldPos.z + oz);
        downRay.set(downOrigin, downDir);
        const hits = downRay.intersectObjects(groundMeshes, false);
        if (hits.length > 0 && hits[0].point.y > maxGroundY) {
          maxGroundY = hits[0].point.y;
        }
      }

      if (maxGroundY > -50) {
        // Convert world ground Y back to object's parent local Y, keeping upright vertical physics!
        tmpWorld.set(objWorldPos.x, maxGroundY, objWorldPos.z);
        if (obj.parent) obj.parent.worldToLocal(tmpWorld);
        obj.position.y = tmpWorld.y;
        // Enforce vertical physical stability along gravity (no tilting/sinking sideways!)
        obj.rotation.x = 0;
        obj.rotation.z = 0;
      }
    }
  }

  // =========================================================================
  // REAL-TIME BRUSH SCULPTING STEP (Called while dragging or holding!)
  // =========================================================================
  function applySculptAt(worldPoint, dt) {
    const falloffExp = 1.15 + (brushSubdiv - 1) * 0.45; // Higher subdiv = sharper, more detailed sculpting!
    const stepDelta = brushStrength * Math.min(dt, 0.05) * (mode === 'dig' ? 6.8 : 5.2);
    let modifiedAny = false;

    for (const rec of meshRecords) {
      rec.mesh.updateMatrixWorld(true);
      tmpLocal.copy(worldPoint);
      rec.mesh.worldToLocal(tmpLocal);

      // Quick bounding check
      let localMaxY = 0;
      const touchedIndices = [];
      const rSq = brushRadius * brushRadius;

      for (let i = 0; i < rec.posAttr.count; i++) {
        const vx = rec.posAttr.getX(i);
        const vz = rec.posAttr.getZ(i);
        const dx = vx - tmpLocal.x;
        const dz = vz - tmpLocal.z;
        const d2 = dx * dx + dz * dz;
        if (d2 > rSq) continue;

        const dist = Math.sqrt(d2);
        const t = 1 - dist / brushRadius;
        const weight = Math.pow(t, falloffExp);
        let vy = rec.posAttr.getY(i);

        if (mode === 'raise') {
          vy = Math.min(46, vy + stepDelta * weight);
          rec.holeMask[i] = 0; // Raising heals any hole!
        } else if (mode === 'lower') {
          vy = Math.max(-8.5, vy - stepDelta * weight);
        } else if (mode === 'dig') {
          // Dig pit; if held long enough to dig deeper than threshold, PUNCH THROUGH the mountain!
          vy = Math.max(-12.0, vy - stepDelta * 1.35 * weight);
          const pierceThreshold = rec.isGround ? -3.4 : Math.min(rec.origY[i] - 4.2, 0.4);
          if (vy <= pierceThreshold && t > 0.32) {
            rec.holeMask[i] = 1;
          }
        }

        rec.posAttr.setY(i, vy);
        if (vy > localMaxY) localMaxY = vy;
        touchedIndices.push(i);
      }

      if (touchedIndices.length > 0) {
        modifiedAny = true;
        // Also scan slightly wider ring for smooth height-driven rock base coloring
        const colorR2 = (brushRadius * 1.45) * (brushRadius * 1.45);
        for (let i = 0; i < rec.posAttr.count; i++) {
          const dx = rec.posAttr.getX(i) - tmpLocal.x;
          const dz = rec.posAttr.getZ(i) - tmpLocal.z;
          if (dx * dx + dz * dz <= colorR2) {
            const y = rec.posAttr.getY(i);
            if (y > localMaxY) localMaxY = y;
          }
        }
        for (let i = 0; i < rec.posAttr.count; i++) {
          const dx = rec.posAttr.getX(i) - tmpLocal.x;
          const dz = rec.posAttr.getZ(i) - tmpLocal.z;
          if (dx * dx + dz * dz <= colorR2) {
            updateVertexRockColor(rec, i, localMaxY);
          }
        }

        rec.posAttr.needsUpdate = true;
        rec.colAttr.needsUpdate = true;
        rec.geo.computeVertexNormals();
        if (mode === 'dig' || mode === 'raise') {
          rebuildTunnelIndex(rec);
        }
      }
    }

    if (modifiedAny) {
      snapNearbyBuildingsToGround(worldPoint, brushRadius);
      if (renderer.shadowMap.enabled) renderer.shadowMap.needsUpdate = true;
    }
  }

  // =========================================================================
  // PERSISTENT SAVE & RESTORE (localStorage)
  // =========================================================================
  function saveTerrainToStorage() {
    try {
      const payload = meshRecords.map((rec) => {
        const diffs = [];
        const holes = [];
        for (let i = 0; i < rec.posAttr.count; i++) {
          const dy = rec.posAttr.getY(i) - rec.origY[i];
          if (Math.abs(dy) > 0.02) {
            diffs.push(i, Number(rec.posAttr.getY(i).toFixed(3)));
          }
          if (rec.holeMask[i]) holes.push(i);
        }
        return { d: diffs, h: holes };
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore quota errors
    }
  }

  function restoreTerrainFromStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const payload = JSON.parse(raw);
      if (!Array.isArray(payload)) return;
      let restoredAny = false;
      payload.forEach((entry, idx) => {
        const rec = meshRecords[idx];
        if (!rec || !entry) return;
        let maxY = 0;
        if (Array.isArray(entry.d)) {
          for (let k = 0; k < entry.d.length; k += 2) {
            const vIdx = entry.d[k];
            const valY = entry.d[k + 1];
            if (vIdx >= 0 && vIdx < rec.posAttr.count) {
              rec.posAttr.setY(vIdx, valY);
              if (valY > maxY) maxY = valY;
              restoredAny = true;
            }
          }
        }
        if (Array.isArray(entry.h)) {
          for (const vIdx of entry.h) {
            if (vIdx >= 0 && vIdx < rec.holeMask.length) {
              rec.holeMask[vIdx] = 1;
              restoredAny = true;
            }
          }
        }
        if (restoredAny) {
          for (let i = 0; i < rec.posAttr.count; i++) {
            if (Math.abs(rec.posAttr.getY(i) - rec.origY[i]) > 0.02 || rec.holeMask[i]) {
              updateVertexRockColor(rec, i, maxY);
            }
          }
          rec.posAttr.needsUpdate = true;
          rec.colAttr.needsUpdate = true;
          rec.geo.computeVertexNormals();
          rebuildTunnelIndex(rec);
        }
      });
      if (restoredAny) {
        snapNearbyBuildingsToGround(new THREE.Vector3(0, 0, 0), 80);
      }
    } catch {
      // ignore storage errors
    }
  }

  function resetTerrain() {
    for (const rec of meshRecords) {
      for (let i = 0; i < rec.posAttr.count; i++) {
        rec.posAttr.setY(i, rec.origY[i]);
        rec.holeMask[i] = 0;
      }
      rec.colAttr.array.set(rec.origColors);
      if (rec.origIndex) rec.geo.setIndex(Array.from(rec.origIndex));
      rec.posAttr.needsUpdate = true;
      rec.colAttr.needsUpdate = true;
      rec.geo.computeVertexNormals();
    }
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    snapNearbyBuildingsToGround(new THREE.Vector3(0, 0, 0), 80);
    if (renderer.shadowMap.enabled) renderer.shadowMap.needsUpdate = true;
    if (showToast) showToast('🔄 已复原所有雪山与地面初始地形！', 2400);
  }

  // =========================================================================
  // POINTER INTERACTION (Hover Brush Preview + Drag / Long-Press Sculpting)
  // =========================================================================
  function updatePointer(e) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function raycastTerrain(e) {
    updatePointer(e);
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(sculptMeshes, false);
    if (hits.length > 0) {
      activeHitMesh = hits[0].object;
      activeHitWorld.copy(hits[0].point);
      brushGroup.visible = true;
      brushGroup.position.set(activeHitWorld.x, activeHitWorld.y + 0.14, activeHitWorld.z);
      return true;
    }
    return false;
  }

  function handlePointerDown(e) {
    if (!enabled) return false;
    if (raycastTerrain(e)) {
      isSculpting = true;
      controls.enabled = false;
      applySculptAt(activeHitWorld, 0.032);
      return true;
    }
    return false;
  }

  function handlePointerMove(e) {
    if (!enabled) return false;
    const hit = raycastTerrain(e);
    if (isSculpting && hit) {
      applySculptAt(activeHitWorld, 0.028);
      return true;
    }
    return isSculpting;
  }

  function handlePointerUp() {
    if (!enabled || !isSculpting) return false;
    isSculpting = false;
    activeHitMesh = null;
    controls.enabled = true;
    saveTerrainToStorage();
    return true;
  }

  // =========================================================================
  // UI BINDING (Floating Draggable Terrain & Mountain Sculpt Panel)
  // =========================================================================
  const toggleBtn = document.getElementById('btn-terrain-toggle');
  const panel = document.getElementById('terrain-panel');
  const panelHeader = document.getElementById('terrain-panel-header');
  const btnClose = document.getElementById('trn-close');
  const btnReset = document.getElementById('trn-reset');
  const modeBtns = document.querySelectorAll('[data-trn-mode]');
  const sliderRadius = document.getElementById('trn-radius');
  const sliderStrength = document.getElementById('trn-strength');
  const sliderSubdiv = document.getElementById('trn-subdiv');
  const valRadius = document.getElementById('trn-val-radius');
  const valStrength = document.getElementById('trn-val-strength');
  const valSubdiv = document.getElementById('trn-val-subdiv');

  function setEnabled(flag) {
    enabled = Boolean(flag);
    if (toggleBtn) toggleBtn.classList.toggle('active', enabled);
    if (panel) panel.classList.toggle('hidden', !enabled);
    if (!enabled) {
      isSculpting = false;
      brushGroup.visible = false;
      controls.enabled = true;
    } else if (showToast) {
      showToast('⛰️ 地形与雪山雕刻已开启：在雪山或地面拖动可增高/凹陷，切换挖洞长按可挖穿山体，房屋自动贴地防穿模！', 4800);
    }
  }

  if (toggleBtn) toggleBtn.addEventListener('click', () => setEnabled(!enabled));
  if (btnClose) btnClose.addEventListener('click', () => setEnabled(false));
  if (btnReset) btnReset.addEventListener('click', () => resetTerrain());

  modeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      mode = btn.dataset.trnMode || 'raise';
      modeBtns.forEach((b) => b.classList.toggle('active', b === btn));
      syncBrushVisualColor();
    });
  });

  if (sliderRadius) {
    sliderRadius.addEventListener('input', () => {
      brushRadius = parseFloat(sliderRadius.value) || 6.5;
      if (valRadius) valRadius.textContent = brushRadius.toFixed(1);
      syncBrushVisualColor();
    });
  }
  if (sliderStrength) {
    sliderStrength.addEventListener('input', () => {
      brushStrength = parseFloat(sliderStrength.value) || 1.0;
      if (valStrength) valStrength.textContent = `${brushStrength.toFixed(1)}×`;
    });
  }
  if (sliderSubdiv) {
    sliderSubdiv.addEventListener('input', () => {
      brushSubdiv = parseInt(sliderSubdiv.value, 10) || 3;
      if (valSubdiv) valSubdiv.textContent = `Lv.${brushSubdiv}`;
    });
  }

  // Draggable Terrain Panel Header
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
      const nx = THREE.MathUtils.clamp(e.clientX - pOffX, 8, Math.max(8, window.innerWidth - panel.offsetWidth - 8));
      const ny = THREE.MathUtils.clamp(e.clientY - pOffY, 8, Math.max(8, window.innerHeight - panel.offsetHeight - 8));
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

  function update(dt, elapsed) {
    // Support continuous long-press digging / raising even while holding pointer still!
    if (enabled && isSculpting && activeHitMesh) {
      applySculptAt(activeHitWorld, dt);
    }
    if (enabled && brushGroup.visible) {
      outerRingMat.opacity = 0.72 + Math.sin(elapsed * 5.2) * 0.22;
    }
  }

  restoreTerrainFromStorage();

  return {
    isEnabled: () => enabled,
    isSculpting: () => isSculpting,
    setEnabled,
    resetTerrain,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    update
  };
}
