import * as THREE from 'three';

const PLAYLIST_STORAGE_KEY = 'christmas_town_cinema_playlist_v1';

const DEFAULT_MOVIES = [
  {
    id: 'demo-christmas-town',
    title: '童话圣诞小镇 · 15秒官方宣传片',
    url: './christmas_town_showcase_15s.mp4',
    code: '',
    sourceType: 'direct'
  }
];

function detectSourceType(url) {
  const u = String(url || '').trim().toLowerCase();
  if (!u) return 'direct';
  if (u.includes('pan.baidu.com') || u.includes('yun.baidu.com')) return 'baidu';
  return 'direct';
}

function loadPlaylist() {
  try {
    const raw = localStorage.getItem(PLAYLIST_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore storage errors
  }
  return [...DEFAULT_MOVIES];
}

function savePlaylist(list) {
  try {
    // Filter out ephemeral blob: URLs before persisting to localStorage
    const persistent = list.filter((m) => !String(m.url || '').startsWith('blob:'));
    localStorage.setItem(PLAYLIST_STORAGE_KEY, JSON.stringify(persistent.length ? persistent : DEFAULT_MOVIES));
  } catch {
    // ignore quota errors
  }
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function createPlasterWallTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#dec89a';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 420; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 6 + Math.random() * 24;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,244,218,0.06)' : 'rgba(155,120,76,0.06)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  return tex;
}

function createCarpetTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#4a0c14';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = i % 2 === 0 ? 'rgba(115, 22, 34, 0.25)' : 'rgba(28, 4, 8, 0.25)';
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 6);
  return tex;
}

function createLeatherTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#681b19';
  ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 380; i++) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const rad = 8 + Math.random() * 22;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(138, 44, 34, 0.14)' : 'rgba(48, 10, 10, 0.14)';
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPleatedShadeTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  const pleats = 28;
  for (let i = 0; i < pleats; i++) {
    const x0 = (i / pleats) * 256;
    const pw = 256 / pleats;
    const g = ctx.createLinearGradient(x0, 0, x0 + pw, 0);
    g.addColorStop(0, '#c89e64');
    g.addColorStop(0.45, '#fff4d6');
    g.addColorStop(0.55, '#fff8e4');
    g.addColorStop(1, '#b68a50');
    ctx.fillStyle = g;
    ctx.fillRect(x0, 0, pw + 0.5, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMarbleTableTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#2d2624';
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(218, 200, 172, 0.28)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 14; i++) {
    ctx.beginPath();
    ctx.moveTo(Math.random() * 256, 0);
    ctx.bezierCurveTo(Math.random() * 256, 90, Math.random() * 256, 170, Math.random() * 256, 256);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createVelvetCurtainTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const folds = 26;
  for (let i = 0; i < folds; i++) {
    const x0 = (i / folds) * 512;
    const fw = 512 / folds;
    const g = ctx.createLinearGradient(x0, 0, x0 + fw, 0);
    g.addColorStop(0, '#3a040b');
    g.addColorStop(0.48, '#8a0f1f');
    g.addColorStop(1, '#2c0308');
    ctx.fillStyle = g;
    ctx.fillRect(x0, 0, fw + 0.5, 512);
  }
  // Subtle dark shadow near top valance
  const topFade = ctx.createLinearGradient(0, 0, 0, 110);
  topFade.addColorStop(0, 'rgba(18, 2, 4, 0.68)');
  topFade.addColorStop(1, 'rgba(18, 2, 4, 0)');
  ctx.fillStyle = topFade;
  ctx.fillRect(0, 0, 512, 110);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createCurtainNeonOverlayTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 1024, 512);

  ctx.save();
  ctx.translate(512, 248);
  ctx.rotate(-0.08);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'italic 700 132px Georgia, "Times New Roman", serif';
  ctx.shadowColor = '#ff1c58';
  ctx.shadowBlur = 32;
  ctx.fillStyle = '#ff326b';
  ctx.fillText('Electric', 0, 0);
  ctx.shadowBlur = 12;
  ctx.fillStyle = '#ff85a8';
  ctx.fillText('Electric', 0, 0);

  // Signature Electric underline swoosh
  ctx.strokeStyle = '#ff2860';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-215, 76);
  ctx.quadraticCurveTo(0, 48, 220, 44);
  ctx.stroke();
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createStandbyScreenTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 576;
  const ctx = c.getContext('2d');

  // Deep matte slate-navy silver screen matching Reference Image 2
  const bg = ctx.createRadialGradient(512, 288, 60, 512, 288, 560);
  bg.addColorStop(0, '#161b2a');
  bg.addColorStop(1, '#090b12');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 576);

  ctx.textAlign = 'left';
  ctx.fillStyle = '#dbe9ff';
  ctx.shadowColor = 'rgba(130, 180, 255, 0.55)';
  ctx.shadowBlur = 14;
  ctx.font = '600 54px Georgia, "Times New Roman", serif';
  ctx.fillText('The following films', 132, 148);
  ctx.fillText('are now showing or', 132, 214);
  ctx.fillText('coming soon...', 132, 280);

  ctx.shadowBlur = 6;
  ctx.font = '500 22px "Noto Sans SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#c4d8f5';
  ctx.fillText('All trailers are appropriate for', 132, 370);
  ctx.fillText('the feature presentation.', 132, 400);
  ctx.fillStyle = '#ffe29c';
  ctx.fillText('双击银幕即可放映影片 · 右上角「片库管理」支持添加网盘/直链/本地电影', 132, 466);

  // Pink-neon Electric CINEMA logo at lower-right (Reference Image 2!)
  ctx.save();
  ctx.translate(804, 412);
  ctx.rotate(-0.07);
  ctx.textAlign = 'center';
  ctx.shadowColor = '#ff2a70';
  ctx.shadowBlur = 24;
  ctx.fillStyle = '#ff5a94';
  ctx.font = 'italic 700 66px Georgia, serif';
  ctx.fillText('Electric', 0, 0);
  ctx.shadowBlur = 8;
  ctx.font = '700 18px sans-serif';
  ctx.fillStyle = '#ff8bb4';
  ctx.fillText('C I N E M A', 40, 44);
  ctx.restore();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGlobeMedallionTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(108, 98, 12, 128, 128, 124);
  g.addColorStop(0, '#eef5ff');
  g.addColorStop(0.55, '#8cb2d8');
  g.addColorStop(1, '#243a54');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);

  ctx.fillStyle = 'rgba(222, 198, 146, 0.72)';
  ctx.beginPath();
  ctx.ellipse(98, 118, 42, 28, -0.3, 0, Math.PI * 2);
  ctx.ellipse(166, 144, 34, 46, 0.25, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createElectricCinema({ haloTexture, clientToNdc, onPlayChime, onShowToast } = {}) {
  const overlay = document.getElementById('cinema-overlay');
  const closeBtn = document.getElementById('btn-cin-close');
  const btnLibraryToggle = document.getElementById('btn-cin-library');
  const libraryDrawer = document.getElementById('cin-library-drawer');
  const viewBtns = Array.from(document.querySelectorAll('.cin-view-btn'));

  const addForm = document.getElementById('cin-add-form');
  const titleInput = document.getElementById('cin-input-title');
  const urlInput = document.getElementById('cin-input-url');
  const codeInput = document.getElementById('cin-input-code');
  const fileInput = document.getElementById('cin-file-input');
  const movieListEl = document.getElementById('cin-movie-list');

  const currentTitleEl = document.getElementById('cin-current-title');
  const btnPlay = document.getElementById('btn-cin-play');
  const seekSlider = document.getElementById('cin-seek');
  const timeEl = document.getElementById('cin-time');
  const btnMute = document.getElementById('btn-cin-mute');
  const btnCurtain = document.getElementById('btn-cin-curtain');
  const btnLights = document.getElementById('btn-cin-lights');

  if (!overlay) {
    return { open: () => {}, close: () => {}, isOpen: () => false, render: () => {}, resize: () => {}, destroy: () => {} };
  }

  // =========================================================================
  // 1. EDWARDIAN ELECTRIC CINEMA 3D AUDITORIUM ARCHITECTURE
  // =========================================================================
  const cinScene = new THREE.Scene();
  cinScene.background = new THREE.Color(0x0c0507);
  cinScene.fog = new THREE.FogExp2(0x14080b, 0.018);

  const cinCamera = new THREE.PerspectiveCamera(48, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 60);

  // Grounding helper for the sloped auditorium floor (z = -4.6 at y=0 up to z = +7.4 at y=1.65)
  function getFloorY(z) {
    if (z <= -4.6) return 0;
    return THREE.MathUtils.clamp((z + 4.6) / 12.0, 0, 1) * 1.65;
  }

  // Core Material Library (Rich Roughness & Albedo Contrast — Zero Plastic Flatness!)
  const plasterTex = createPlasterWallTexture();
  const plasterCreamMat = new THREE.MeshStandardMaterial({
    map: plasterTex,
    color: 0xe6cf9e,
    roughness: 0.78,
    metalness: 0.04
  });
  const trimCreamMat = new THREE.MeshStandardMaterial({
    color: 0xf2dfb4,
    roughness: 0.62,
    metalness: 0.06
  });
  const antiqueGoldMat = new THREE.MeshStandardMaterial({
    color: 0xb98d3d,
    roughness: 0.34,
    metalness: 0.78
  });
  const darkBronzeMat = new THREE.MeshStandardMaterial({
    color: 0x5c4223,
    roughness: 0.44,
    metalness: 0.72
  });
  const velvetCrimsonMat = new THREE.MeshStandardMaterial({
    color: 0x550812,
    roughness: 0.94,
    metalness: 0.02
  });
  const carpetMat = new THREE.MeshStandardMaterial({
    map: createCarpetTexture(),
    roughness: 0.95,
    metalness: 0.01
  });
  const leatherMat = new THREE.MeshStandardMaterial({
    map: createLeatherTexture(),
    roughness: 0.36,
    metalness: 0.06
  });
  const darkTimberMat = new THREE.MeshStandardMaterial({
    color: 0x3b1812,
    roughness: 0.66,
    metalness: 0.05
  });
  const brassLampMat = new THREE.MeshStandardMaterial({
    color: 0xd9ad52,
    roughness: 0.25,
    metalness: 0.88
  });
  const marbleMat = new THREE.MeshStandardMaterial({
    map: createMarbleTableTexture(),
    roughness: 0.24,
    metalness: 0.12
  });
  const shadeTex = createPleatedShadeTexture();
  const pleatedShadeMat = new THREE.MeshStandardMaterial({
    map: shadeTex,
    emissive: 0xffc66e,
    emissiveMap: shadeTex,
    emissiveIntensity: 1.15,
    roughness: 0.55
  });

  // Dynamic Auditorium Lights (house lights dim down smoothly when screening!)
  const houseHemi = new THREE.HemisphereLight(0xffe1ae, 0x360c12, 0.78);
  const houseChandelierL = new THREE.PointLight(0xffcb80, 3.2, 22, 1.4);
  houseChandelierL.position.set(-4.2, 7.1, 1.2);
  const houseChandelierR = new THREE.PointLight(0xffcb80, 3.2, 22, 1.4);
  houseChandelierR.position.set(4.2, 7.1, 1.2);
  const prosceniumWash = new THREE.SpotLight(0xffd79b, 4.2, 24, Math.PI * 0.38, 0.55, 1.2);
  prosceniumWash.position.set(0, 7.8, -0.5);
  prosceniumWash.target.position.set(0, 3.4, -6.7);
  cinScene.add(houseHemi, houseChandelierL, houseChandelierR, prosceniumWash, prosceniumWash.target);

  // Screen projection bounce light illuminating seats softly during playback
  const screenBounceLight = new THREE.PointLight(0xd2e4ff, 0.35, 18, 1.5);
  screenBounceLight.position.set(0, 3.8, -4.6);
  cinScene.add(screenBounceLight);

  // Cozy mid-room warm table lamp pool lights
  const tableLightPools = [];
  [[-4.2, -1.6], [4.2, -1.6], [0, 1.2], [-4.2, 3.6], [4.2, 3.6]].forEach(([lx, lz]) => {
    const pt = new THREE.PointLight(0xffbd64, 1.45, 7.5, 1.6);
    pt.position.set(lx, getFloorY(lz) + 1.05, lz);
    cinScene.add(pt);
    tableLightPools.push(pt);
  });

  // 1A. Raked Sloped Floor + Front Flat Stage Apron (`Image 3`)
  const flatFrontFloor = new THREE.Mesh(new THREE.PlaneGeometry(18.0, 3.2), carpetMat);
  flatFrontFloor.rotation.x = -Math.PI / 2;
  flatFrontFloor.position.set(0, 0, -6.0);
  cinScene.add(flatFrontFloor);

  const rakedGeo = new THREE.PlaneGeometry(18.0, 12.6, 1, 24);
  rakedGeo.rotateX(-Math.PI / 2);
  const rPos = rakedGeo.attributes.position;
  for (let i = 0; i < rPos.count; i++) {
    const zWorld = rPos.getZ(i) + 1.7;
    rPos.setZ(i, zWorld);
    rPos.setY(i, getFloorY(zWorld));
  }
  rakedGeo.computeVertexNormals();
  const rakedFloor = new THREE.Mesh(rakedGeo, carpetMat);
  cinScene.add(rakedFloor);

  // Rear closing wall (`z = 7.8`)
  const rearWall = new THREE.Mesh(new THREE.BoxGeometry(18.0, 9.6, 0.35), plasterCreamMat);
  rearWall.position.set(0, 4.8, 7.85);
  cinScene.add(rearWall);

  // 1B. Side Walls with Eared Plaster Frames, Burgundy Velvet Panels & Gold Wreath Medallions (`Image 1`)
  function buildSideWall(sideSign) {
    const wallGroup = new THREE.Group();
    const wallX = sideSign * 8.6;
    const faceSign = -sideSign; // points inward toward x = 0

    // Base plaster wall slab
    const baseWall = new THREE.Mesh(new THREE.BoxGeometry(0.4, 9.8, 16.0), plasterCreamMat);
    baseWall.position.set(wallX, 4.9, 0.4);
    wallGroup.add(baseWall);

    // Dark burgundy dado wainscot + bronze rail following raked floor slope cleanly!
    const wainGeo = new THREE.PlaneGeometry(15.6, 1.50, 24, 1);
    const wPos = wainGeo.attributes.position;
    for (let i = 0; i < wPos.count; i++) {
      const lx = wPos.getX(i); // maps to Z along hall after rotation.y
      const ly = wPos.getY(i);
      const zWorld = (faceSign > 0 ? -lx : lx) + 0.4;
      wPos.setY(i, ly + 0.42 + getFloorY(zWorld));
    }
    wainGeo.computeVertexNormals();
    const wainMesh = new THREE.Mesh(wainGeo, darkTimberMat);
    wainMesh.rotation.y = faceSign > 0 ? Math.PI / 2 : -Math.PI / 2;
    wainMesh.position.set(wallX + faceSign * 0.22, 0, 0.4);
    wallGroup.add(wainMesh);

    // Molded dado cap rail along the exact world-Z slope
    const railPts = [];
    for (let z = -7.2; z <= 8.0; z += 1.9) {
      railPts.push(new THREE.Vector3(wallX + faceSign * 0.26, getFloorY(z) + 1.18, z));
    }
    const dadoRail = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(railPts), 24, 0.055, 6, false),
      darkTimberMat
    );
    wallGroup.add(dadoRail);

    // Molded Cream Cornice & Middle Frieze Band (`y = 5.45`) with Rosettes
    const friezeBand = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.36, 15.6), trimCreamMat);
    friezeBand.position.set(wallX + faceSign * 0.24, 5.45, 0.4);
    const upperCrown = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.42, 15.8), trimCreamMat);
    upperCrown.position.set(wallX + faceSign * 0.30, 7.65, 0.4);
    wallGroup.add(friezeBand, upperCrown);

    for (let rz = -5.8; rz <= 6.2; rz += 1.2) {
      const rosette = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.08, 12), antiqueGoldMat);
      rosette.rotation.z = Math.PI / 2;
      rosette.position.set(wallX + faceSign * 0.35, 5.45, rz);
      wallGroup.add(rosette);
    }

    // 4 Recessed Velvet Acoustic Panels + Framed Plaster Moldings + Classical Pilaster (`Image 1`)
    const panelZCenters = [-4.2, -1.2, 2.0, 5.0];
    panelZCenters.forEach((pz, pIdx) => {
      const panelY = 3.28 + getFloorY(pz) * 0.50;
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.35, 2.05), trimCreamMat);
      frame.position.set(wallX + faceSign * 0.23, panelY, pz);
      const velvet = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.98, 1.66), velvetCrimsonMat);
      velvet.position.set(wallX + faceSign * 0.25, panelY, pz);
      wallGroup.add(frame, velvet);

      // Stepped corner ear moldings on each panel
      [-1, 1].forEach((ey) => {
        [-1, 1].forEach((ez) => {
          const ear = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.24, 0.24), antiqueGoldMat);
          ear.position.set(wallX + faceSign * 0.25, panelY + ey * 1.06, pz + ez * 0.90);
          wallGroup.add(ear);
        });
      });

      // Gold oval wreath medallion between pairs of panels
      if (pIdx === 0 || pIdx === 2) {
        const ovalZ = pz + 1.5;
        const ovalY = 3.45 + getFloorY(ovalZ) * 0.42;
        const oval = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.065, 10, 22), antiqueGoldMat);
        oval.rotation.y = Math.PI / 2;
        oval.scale.set(0.75, 1.15, 1);
        oval.position.set(wallX + faceSign * 0.27, ovalY, ovalZ);
        const swag = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.045, 8, 16, Math.PI), antiqueGoldMat);
        swag.rotation.y = Math.PI / 2;
        swag.rotation.x = Math.PI;
        swag.position.set(wallX + faceSign * 0.27, ovalY + 0.68, ovalZ);
        wallGroup.add(oval, swag);
      }

      // Fluted central pilaster dividing bays (`Image 1`)
      if (pIdx === 1) {
        const pilZ = pz + 1.55;
        const pil = new THREE.Mesh(new THREE.BoxGeometry(0.36, 5.2, 0.62), trimCreamMat);
        pil.position.set(wallX + faceSign * 0.30, 3.05, pilZ);
        const cap = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.38, 0.78), antiqueGoldMat);
        cap.position.set(wallX + faceSign * 0.34, 5.45, pilZ);
        wallGroup.add(pil, cap);
      }

      // Upper coffer frames with large circular bronze wreaths (`y = 6.6`)
      if (pIdx === 1 || pIdx === 3) {
        const uWreath = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.095, 10, 28), darkBronzeMat);
        uWreath.rotation.y = Math.PI / 2;
        uWreath.position.set(wallX + faceSign * 0.28, 6.62, pz - 0.5);
        wallGroup.add(uWreath);
      }
    });

    return wallGroup;
  }
  cinScene.add(buildSideWall(-1), buildSideWall(1));

  // 1C. Barrel-Vaulted Cream Plaster Ceiling with Curved Bronze Ribs & Front Proscenium Enclosing Wall
  const vaultYAtX = (vx) => 7.55 + Math.cos(THREE.MathUtils.clamp(vx / 8.8, -1, 1) * (Math.PI * 0.5)) * 2.15;

  const vaultGeo = new THREE.PlaneGeometry(18.0, 16.0, 32, 2);
  vaultGeo.rotateX(Math.PI / 2); // face downward toward seats
  const vPos = vaultGeo.attributes.position;
  for (let i = 0; i < vPos.count; i++) {
    const vx = vPos.getX(i);
    const vz = vPos.getZ(i) + 0.4;
    vPos.setXYZ(i, vx, vaultYAtX(vx), vz);
  }
  vaultGeo.computeVertexNormals();
  const vaultMesh = new THREE.Mesh(
    vaultGeo,
    new THREE.MeshStandardMaterial({ map: plasterTex, color: 0xe6cf9e, roughness: 0.78, side: THREE.DoubleSide })
  );
  cinScene.add(vaultMesh);

  // Full front proscenium spandrel & backing wall (`z = -7.02`) sealing behind pediment/arch up to vault apex
  const frontProsceniumWall = new THREE.Mesh(new THREE.BoxGeometry(18.0, 10.6, 0.34), plasterCreamMat);
  frontProsceniumWall.position.set(0, 5.3, -7.02);
  cinScene.add(frontProsceniumWall);

  // Dark bronze curved transverse ceiling ribs + central longitudinal spine
  const spineRib = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.14, 15.2), darkBronzeMat);
  spineRib.position.set(0, vaultYAtX(0) - 0.04, 0.4);
  cinScene.add(spineRib);

  [-4.2, -0.3, 3.8].forEach((cz) => {
    const ribPts = [];
    for (let sx = -8.35; sx <= 8.35; sx += 1.04) {
      ribPts.push(new THREE.Vector3(sx, vaultYAtX(sx) - 0.04, cz));
    }
    const ribTube = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ribPts), 28, 0.11, 8, false),
      darkBronzeMat
    );
    cinScene.add(ribTube);
  });

  // Hanging Brass & Amber-Bulb Chandeliers grounded flush into the curved vault (`y = vaultYAtX(6.2)`)
  [[-6.2, -2.5], [6.2, -2.5], [-6.2, 2.8], [6.2, 2.8]].forEach(([cx, cz]) => {
    const ch = new THREE.Group();
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.85, 8), antiqueGoldMat);
    stem.position.y = -0.42;
    const crownRing = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.04, 8, 18), antiqueGoldMat);
    crownRing.rotation.x = Math.PI / 2;
    crownRing.position.y = -0.82;
    ch.add(stem, crownRing);
    for (let b = 0; b < 6; b++) {
      const a = (b / 6) * Math.PI * 2;
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 8, 8),
        new THREE.MeshBasicMaterial({ color: 0xffe4a8 })
      );
      bulb.position.set(Math.cos(a) * 0.42, -0.74, Math.sin(a) * 0.42);
      ch.add(bulb);
    }
    ch.position.set(cx, vaultYAtX(cx), cz);
    cinScene.add(ch);
  });

  // 1D. Grand Proscenium Stage, Celestial Globe Medallion, Silver Screen & Animated Curtains (`Image 3`)
  const stageGroup = new THREE.Group();
  stageGroup.position.set(0, 0, -6.75);
  cinScene.add(stageGroup);

  const stagePlatform = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.64, 3.0), carpetMat);
  stagePlatform.position.set(0, 0.32, 0.75);
  const stageNosing = new THREE.Mesh(new THREE.BoxGeometry(16.8, 0.08, 0.12), darkTimberMat);
  stageNosing.position.set(0, 0.62, 2.25);
  stageGroup.add(stagePlatform, stageNosing);

  // 8 Warm Stage Footlights recessed along the proscenium front lip (`Image 3`)
  for (let f = -3.5; f <= 3.5; f += 1.0) {
    const footRim = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.04, 10), antiqueGoldMat);
    footRim.position.set(f * 1.15, 0.65, 2.02);
    const footGlow = new THREE.Mesh(new THREE.CircleGeometry(0.055, 10), new THREE.MeshBasicMaterial({ color: 0xfff3d0 }));
    footGlow.rotation.x = -Math.PI / 2;
    footGlow.position.set(f * 1.15, 0.672, 2.02);
    stageGroup.add(footRim, footGlow);
  }

  // Twin Fluted Proscenium Columns & Gilded Baroque Screen Frame
  [-5.35, 5.35].forEach((px) => {
    const pilaster = new THREE.Mesh(new THREE.BoxGeometry(1.45, 6.9, 0.52), trimCreamMat);
    pilaster.position.set(px, 3.95, 0.15);
    const basePlinth = new THREE.Mesh(new THREE.BoxGeometry(1.62, 0.85, 0.62), trimCreamMat);
    basePlinth.position.set(px, 0.92, 0.15);
    const cartouche = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.06, 8, 18), antiqueGoldMat);
    cartouche.scale.set(0.7, 1.35, 1);
    cartouche.position.set(px, 5.2, 0.43);
    stageGroup.add(pilaster, basePlinth, cartouche);
  });

  // Sculpted Baroque Gilt Inner Proscenium Frame around 16:9 Screen (width 8.8m, height 4.95m)
  const frameTop = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.28, 0.26), antiqueGoldMat);
  frameTop.position.set(0, 6.26, 0.24);
  const frameBot = new THREE.Mesh(new THREE.BoxGeometry(9.2, 0.22, 0.26), antiqueGoldMat);
  frameBot.position.set(0, 1.24, 0.24);
  [-4.48, 4.48].forEach((fx) => {
    const frameSide = new THREE.Mesh(new THREE.BoxGeometry(0.28, 5.2, 0.26), antiqueGoldMat);
    frameSide.position.set(fx, 3.75, 0.24);
    stageGroup.add(frameSide);
  });
  stageGroup.add(frameTop, frameBot);

  // Broken Pediment Crown & Central Antique-Gold Celestial Globe Medallion (`Image 3`)
  [-2.6, 2.6].forEach((px) => {
    const ped = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.48, 0.64), trimCreamMat);
    ped.position.set(px, 7.12, 0.25);
    ped.rotation.z = px < 0 ? 0.06 : -0.06;
    stageGroup.add(ped);
  });
  const globeBacking = new THREE.Mesh(new THREE.BoxGeometry(2.8, 1.3, 0.46), trimCreamMat);
  globeBacking.position.set(0, 6.95, 0.12);
  const globeRing = new THREE.Mesh(new THREE.TorusGeometry(0.66, 0.11, 12, 28), antiqueGoldMat);
  globeRing.position.set(0, 7.12, 0.42);
  const globeDisc = new THREE.Mesh(
    new THREE.CircleGeometry(0.58, 24),
    new THREE.MeshStandardMaterial({ map: createGlobeMedallionTexture(), roughness: 0.42 })
  );
  globeDisc.position.set(0, 7.12, 0.40);
  stageGroup.add(globeBacking, globeRing, globeDisc);

  // 16:9 Cinema Projection Screen + VideoTexture
  const videoEl = document.createElement('video');
  videoEl.playsInline = true;
  videoEl.preload = 'metadata';
  videoEl.loop = false;
  videoEl.crossOrigin = 'anonymous';
  videoEl.muted = false;

  const standbyScreenTex = createStandbyScreenTexture();
  let videoTex = new THREE.VideoTexture(videoEl);
  videoTex.colorSpace = THREE.SRGBColorSpace;
  videoTex.minFilter = THREE.LinearFilter;
  videoTex.magFilter = THREE.LinearFilter;

  const screenMat = new THREE.MeshBasicMaterial({ map: standbyScreenTex });
  const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(8.56, 4.82), screenMat);
  screenMesh.position.set(0, 3.75, 0.12);
  screenMesh.userData.cinemaScreen = true;
  stageGroup.add(screenMesh);

  // Subdivided Pleated Burgundy Velvet Curtains (Left & Right halves + Neon `Electric` overlay!)
  function createPleatedCurtainMesh(side) {
    const w = 4.34;
    const h = 4.86;
    const geo = new THREE.PlaneGeometry(w, h, 24, 2);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const px = pos.getX(i);
      pos.setZ(i, Math.sin((px / w) * Math.PI * 12) * 0.11);
    }
    geo.computeVertexNormals();
    const mat = new THREE.MeshStandardMaterial({
      map: createVelvetCurtainTexture(),
      roughness: 0.92,
      metalness: 0.02,
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(side < 0 ? w * 0.5 : -w * 0.5, 0, 0);
    mesh.userData.cinemaCurtain = true;
    return mesh;
  }

  const curtainPivotL = new THREE.Group();
  curtainPivotL.position.set(-4.34, 3.75, 0.26);
  const curtainMeshL = createPleatedCurtainMesh(-1);
  curtainPivotL.add(curtainMeshL);

  const curtainPivotR = new THREE.Group();
  curtainPivotR.position.set(4.34, 3.75, 0.26);
  const curtainMeshR = createPleatedCurtainMesh(1);
  curtainPivotR.add(curtainMeshR);

  // Top velvet valance drape hiding curtain rod
  const valance = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.45, 0.34), velvetCrimsonMat);
  valance.position.set(0, 6.02, 0.30);

  // Projected `Electric` pink-red neon cursive glow across closed velvet curtains (`Image 3`)
  const curtainNeonPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(4.6, 2.3),
    new THREE.MeshBasicMaterial({
      map: createCurtainNeonOverlayTexture(),
      transparent: true,
      opacity: 0.95,
      depthWrite: false
    })
  );
  curtainNeonPlane.position.set(0, 3.72, 0.40);
  stageGroup.add(curtainPivotL, curtainPivotR, valance, curtainNeonPlane);

  // 1E. Plush Oxblood Leather Club Armchairs, Footstools & Marble Brass Pleated Lamps (`Image 1 & 2`)
  function buildClubArmchair() {
    const chair = new THREE.Group();
    // Base frame grounded at local y = 0
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.22, 0.90), darkTimberMat);
    plinth.position.y = 0.11;
    const cushion = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.20, 0.80), leatherMat);
    cushion.position.set(0, 0.30, 0.04);
    // Curved rounded backrest + bolster
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.68, 0.24), leatherMat);
    back.position.set(0, 0.56, 0.36);
    const backRoll = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.90, 12), leatherMat);
    backRoll.rotation.z = Math.PI / 2;
    backRoll.position.set(0, 0.88, 0.38);
    // Thick rolled armrests with front knuckles
    [-0.44, 0.44].forEach((ax) => {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.38, 0.86), leatherMat);
      arm.position.set(ax, 0.40, 0.04);
      const roll = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 0.86, 12), leatherMat);
      roll.rotation.x = Math.PI / 2;
      roll.position.set(ax, 0.60, 0.02);
      chair.add(arm, roll);
    });
    // Matching Front Tufted Footstool Ottoman (`Image 1`)
    const stoolBase = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.16, 0.44), darkTimberMat);
    stoolBase.position.set(0, 0.08, -0.78);
    const stoolPad = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.14, 0.48), leatherMat);
    stoolPad.position.set(0, 0.22, -0.78);

    chair.add(plinth, cushion, back, backRoll, stoolBase, stoolPad);
    return chair;
  }

  function buildBistroTableWithLamp() {
    const tbl = new THREE.Group();
    // Stepped round dark-brass base + fluted pedestal + marble tabletop + pleated brass lamp!
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 0.06, 16), darkBronzeMat);
    foot.position.y = 0.03;
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.52, 10), darkBronzeMat);
    stem.position.y = 0.30;
    const topRim = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.035, 20), antiqueGoldMat);
    topRim.position.y = 0.56;
    const marbleTop = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.30, 0.038, 20), marbleMat);
    marbleTop.position.y = 0.565;

    // Brass Lamp Base + Turned Column + Flared Cream Pleated Shade (`Image 1 & 2`)
    const lampFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.095, 0.05, 14), brassLampMat);
    lampFoot.position.y = 0.605;
    const lampNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.038, 0.20, 10), brassLampMat);
    lampNeck.position.y = 0.72;
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.165, 0.21, 18, 1, false), pleatedShadeMat);
    shade.position.y = 0.87;
    const finial = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), brassLampMat);
    finial.position.y = 0.99;

    tbl.add(foot, stem, topRim, marbleTop, lampFoot, lampNeck, shade, finial);

    if (haloTexture) {
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: haloTexture, color: 0xffd27a, transparent: true, opacity: 0.45, depthWrite: false })
      );
      halo.scale.set(1.25, 1.25, 1);
      halo.position.y = 0.87;
      tbl.add(halo);
    }

    return tbl;
  }

  // Seat rows matching Image 1: left block (3 seats), center block (2 seats), right block (3 seats),
  // separated by 2 crimson aisles, with brass pleated table lamps between paired seats!
  const rowZPositions = [-2.5, -0.35, 1.8, 3.95];
  rowZPositions.forEach((rz) => {
    const floorY = getFloorY(rz);
    const tiltX = -0.11; // subtle natural alignment with raked slope

    // Left bay: seats at -6.4, -4.95, -3.5 + lamp tables between them
    [-6.4, -4.95, -3.5].forEach((cx) => {
      const ch = buildClubArmchair();
      ch.position.set(cx, floorY, rz);
      ch.rotation.x = tiltX;
      cinScene.add(ch);
    });
    const tblL = buildBistroTableWithLamp();
    tblL.position.set(-5.68, floorY + 0.02, rz - 0.34);
    const tblL2 = buildBistroTableWithLamp();
    tblL2.position.set(-4.22, floorY + 0.02, rz - 0.34);
    cinScene.add(tblL, tblL2);

    // Center VIP pair: seats at -0.82, +0.82 with shared pleated lamp table at x = 0!
    [-0.82, 0.82].forEach((cx) => {
      const ch = buildClubArmchair();
      ch.position.set(cx, floorY, rz);
      ch.rotation.x = tiltX;
      cinScene.add(ch);
    });
    const tblC = buildBistroTableWithLamp();
    tblC.position.set(0, floorY + 0.02, rz - 0.34);
    cinScene.add(tblC);

    // Right bay: seats at +3.5, +4.95, +6.4
    [3.5, 4.95, 6.4].forEach((cx) => {
      const ch = buildClubArmchair();
      ch.position.set(cx, floorY, rz);
      ch.rotation.x = tiltX;
      cinScene.add(ch);
    });
    const tblR = buildBistroTableWithLamp();
    tblR.position.set(4.22, floorY + 0.02, rz - 0.34);
    const tblR2 = buildBistroTableWithLamp();
    tblR2.position.set(5.68, floorY + 0.02, rz - 0.34);
    cinScene.add(tblR, tblR2);
  });

  // =========================================================================
  // 2. PLAYBACK STATE, PLAYLIST MANAGER, DOUBLE-CLICK SCREEN & CAMERA MODES
  // =========================================================================
  let playlist = loadPlaylist();
  let activeMovieIdx = 0;
  let openFlag = false;
  let viewMode = 'main'; // 'main' | 'closeup' | 'wide'
  let curtainsOpen = false;
  let curtainProgress = 0; // 0 = closed, 1 = parted open
  let houseLightsOn = true;
  let houseDimFactor = 1.0;
  let isPlaying = false;
  let hasActiveVideo = false;
  let libraryOpen = false;

  let lookYaw = 0;
  let lookPitch = 0;
  let draggingLook = false;
  let ptrDownPos = { x: 0, y: 0 };
  let lastPtr = { x: 0, y: 0 };
  let lastTapTs = 0;
  let lastTapPos = { x: 0, y: 0 };

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const screenTargets = [screenMesh, curtainMeshL, curtainMeshR];

  const VIEW_POSES = {
    main: { pos: new THREE.Vector3(0.0, 2.72, 4.45), look: new THREE.Vector3(0, 3.65, -6.6), fov: 48 },
    closeup: { pos: new THREE.Vector3(-2.05, 1.98, 1.45), look: new THREE.Vector3(-4.45, 1.15, -0.75), fov: 45 },
    wide: { pos: new THREE.Vector3(4.6, 5.2, 6.7), look: new THREE.Vector3(-0.6, 3.3, -4.8), fov: 56 }
  };

  function updatePlaybackButtonsUi() {
    if (btnPlay) btnPlay.textContent = isPlaying ? '⏸️ 暂停' : '▶️ 播放';
    if (btnCurtain) btnCurtain.textContent = curtainsOpen ? '🎭 合拢帷幕' : '🎭 拉开帷幕';
    if (btnLights) btnLights.textContent = houseLightsOn ? '💡 厅灯：亮' : '🕯️ 厅灯：暗';
    if (btnMute) btnMute.textContent = videoEl.muted ? '🔇 静音' : '🔊 声音';
    const cur = playlist[activeMovieIdx];
    if (currentTitleEl) {
      currentTitleEl.textContent = cur ? `🎬 ${cur.title}` : '🎬 请选择或添加影片';
    }
  }

  function renderPlaylistDom() {
    if (!movieListEl) return;
    movieListEl.innerHTML = '';
    playlist.forEach((item, idx) => {
      const row = document.createElement('div');
      row.className = `cin-movie-item${idx === activeMovieIdx ? ' active' : ''}`;

      const info = document.createElement('div');
      info.className = 'cin-movie-meta';
      const titleSpan = document.createElement('div');
      titleSpan.className = 'cin-movie-name';
      titleSpan.textContent = item.title || '未命名影片';
      const subSpan = document.createElement('div');
      subSpan.className = 'cin-movie-sub';
      subSpan.textContent =
        item.sourceType === 'baidu'
          ? `☁️ 百度网盘${item.code ? ` · 提取码: ${item.code}` : ''}`
          : String(item.url || '').startsWith('blob:')
            ? '📁 本地导入影片（可直接3D银幕播）'
            : '🎞️ 视频直链（可直接3D银幕播）';
      info.append(titleSpan, subSpan);

      const acts = document.createElement('div');
      acts.className = 'cin-movie-acts';

      if (item.sourceType === 'baidu') {
        const openPanBtn = document.createElement('button');
        openPanBtn.type = 'button';
        openPanBtn.className = 'cin-mini-btn primary';
        openPanBtn.textContent = item.code ? '📋 复制码并打开网盘' : '🔗 打开网盘';
        openPanBtn.addEventListener('click', async () => {
          activeMovieIdx = idx;
          updatePlaybackButtonsUi();
          renderPlaylistDom();
          if (item.code && navigator.clipboard?.writeText) {
            try {
              await navigator.clipboard.writeText(item.code);
              onShowToast?.(`📋 已复制提取码「${item.code}」，正在打开百度网盘！下载后点上方「导入本地影片」即可在3D银幕放映～`, 5200);
            } catch {
              onShowToast?.(`🔗 请记住提取码「${item.code}」，下载视频后可点「导入本地影片」直接在3D银幕放映～`, 5200);
            }
          } else {
            onShowToast?.('🔗 正在打开百度网盘！若受限于网盘防盗链，下载视频后点「导入本地影片」即可在3D银幕播放～', 4800);
          }
          window.open(item.url, '_blank', 'noopener,noreferrer');
        });
        acts.appendChild(openPanBtn);
      } else {
        const playItemBtn = document.createElement('button');
        playItemBtn.type = 'button';
        playItemBtn.className = 'cin-mini-btn primary';
        playItemBtn.textContent = '▶ 放映';
        playItemBtn.addEventListener('click', () => {
          selectAndPlayMovie(idx);
        });
        acts.appendChild(playItemBtn);
      }

      if (playlist.length > 1) {
        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'cin-mini-btn danger';
        delBtn.textContent = '删除';
        delBtn.addEventListener('click', () => {
          playlist.splice(idx, 1);
          if (activeMovieIdx >= playlist.length) activeMovieIdx = Math.max(0, playlist.length - 1);
          savePlaylist(playlist);
          renderPlaylistDom();
          updatePlaybackButtonsUi();
        });
        acts.appendChild(delBtn);
      }

      row.append(info, acts);
      movieListEl.appendChild(row);
    });
  }

  async function startVideoPlayback(movie) {
    if (!movie) return;
    if (movie.sourceType === 'baidu') {
      if (movie.code && navigator.clipboard?.writeText) {
        try { await navigator.clipboard.writeText(movie.code); } catch { /* ignore */ }
      }
      onShowToast?.(
        `☁️ 「${movie.title}」为百度网盘分享链接（${movie.code ? `提取码 ${movie.code}，` : ''}受浏览器跨域策略限制无法直连流播），可点片库「打开网盘」下载后用「导入本地影片」直接银幕放映，当前为你试播片库示例影片！`,
        5800
      );
      const fallbackIdx = playlist.findIndex((m) => m.sourceType !== 'baidu');
      if (fallbackIdx >= 0) {
        movie = playlist[fallbackIdx];
        activeMovieIdx = fallbackIdx;
      } else {
        return;
      }
    }

    if (videoEl.src !== new URL(movie.url, window.location.href).href) {
      videoEl.src = movie.url;
    }
    curtainsOpen = true;
    houseLightsOn = false;
    try {
      await videoEl.play();
      isPlaying = true;
      hasActiveVideo = true;
      screenMat.map = videoTex;
      screenMat.needsUpdate = true;
      onPlayChime?.();
      onShowToast?.(`🎬 正在银幕放映：《${movie.title}》（再次双击银幕可暂停）`, 3200);
    } catch {
      // Fallback muted autoplay if browser blocked unmuted playback
      videoEl.muted = true;
      try {
        await videoEl.play();
        isPlaying = true;
        hasActiveVideo = true;
        screenMat.map = videoTex;
        screenMat.needsUpdate = true;
        onShowToast?.(`🎬 正在静音放映：《${movie.title}》（点击底部「声音」开启音频）`, 3600);
      } catch {
        isPlaying = false;
        onShowToast?.('⚠️ 该片源链接无法被浏览器直接解析播放，建议导入本地 MP4 文件试试～', 3600);
      }
    }
    updatePlaybackButtonsUi();
    renderPlaylistDom();
  }

  function selectAndPlayMovie(idx) {
    activeMovieIdx = THREE.MathUtils.clamp(idx, 0, Math.max(0, playlist.length - 1));
    const movie = playlist[activeMovieIdx];
    if (libraryDrawer && !libraryDrawer.classList.contains('hidden')) {
      libraryOpen = false;
      libraryDrawer.classList.add('hidden');
    }
    startVideoPlayback(movie);
  }

  function togglePlayback() {
    if (isPlaying) {
      videoEl.pause();
      isPlaying = false;
      houseLightsOn = true;
      updatePlaybackButtonsUi();
      onShowToast?.('⏸️ 电影已暂停，厅灯柔和亮起～', 2000);
    } else {
      startVideoPlayback(playlist[activeMovieIdx] || playlist[0]);
    }
  }

  function setViewMode(nextMode) {
    viewMode = VIEW_POSES[nextMode] ? nextMode : 'main';
    lookYaw = 0;
    lookPitch = 0;
    viewBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cinView === viewMode);
    });
  }

  function open() {
    if (openFlag) return;
    openFlag = true;
    document.body.classList.add('subworld-active');
    overlay.hidden = false;
    overlay.classList.add('is-open');
    setViewMode('main');
    resize();
    renderPlaylistDom();
    updatePlaybackButtonsUi();
    onPlayChime?.();
    onShowToast?.('🎬 欢迎光临 Electric 复古电影院！双击红丝绒帷幕或银幕即可拉开帷幕放映电影～', 4600);
  }

  function close() {
    if (!openFlag) return;
    openFlag = false;
    draggingLook = false;
    if (isPlaying) {
      videoEl.pause();
      isPlaying = false;
    }
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    document.body.classList.remove('subworld-active');
    updatePlaybackButtonsUi();
  }

  function resize() {
    const pose = VIEW_POSES[viewMode] || VIEW_POSES.main;
    cinCamera.fov = pose.fov;
    cinCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    cinCamera.updateProjectionMatrix();
  }

  function render(renderer, dt, elapsed) {
    if (!openFlag) return;
    const stepDt = Math.min(dt || 0.016, 0.05);

    // 1. Animate Heavy Velvet Curtains opening/closing smoothly
    const targetC = curtainsOpen ? 1.0 : 0.0;
    curtainProgress = THREE.MathUtils.lerp(curtainProgress, targetC, Math.min(1, stepDt * 2.8));
    // Shrink width (`scale.x`) & slightly billow outward from center seam
    const curtainScaleX = THREE.MathUtils.lerp(1.0, 0.14, curtainProgress);
    curtainPivotL.scale.x = curtainScaleX;
    curtainPivotR.scale.x = curtainScaleX;
    curtainNeonPlane.visible = curtainProgress < 0.35;
    if (curtainNeonPlane.visible) {
      curtainNeonPlane.material.opacity = (1 - curtainProgress / 0.35) * (0.92 + Math.sin(elapsed * 2.4) * 0.06);
    }

    // 2. Smooth House Lights Dimming vs Warm Table Lamp Amber Glow (`Image 1` -> `Image 2`)
    const targetDim = houseLightsOn ? 1.0 : 0.16;
    houseDimFactor = THREE.MathUtils.lerp(houseDimFactor, targetDim, Math.min(1, stepDt * 3.0));
    houseHemi.intensity = 0.78 * houseDimFactor;
    houseChandelierL.intensity = 3.2 * houseDimFactor;
    houseChandelierR.intensity = 3.2 * houseDimFactor;
    prosceniumWash.intensity = 4.2 * (curtainsOpen ? 0.28 : 1.0) * houseDimFactor;
    screenBounceLight.intensity = curtainsOpen ? (isPlaying ? 1.35 : 0.65) : 0.12;
    tableLightPools.forEach((pt, idx) => {
      pt.intensity = (1.35 + Math.sin(elapsed * 2.2 + idx) * 0.08) * (houseLightsOn ? 1.0 : 1.18);
    });

    // Update timeline scrubber cleanly
    if (hasActiveVideo && seekSlider && timeEl && Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
      seekSlider.value = String((videoEl.currentTime / videoEl.duration) * 100);
      timeEl.textContent = `${formatTime(videoEl.currentTime)} / ${formatTime(videoEl.duration)}`;
    }

    // 3. Apply Smooth Camera Preset + Free-Look Offset
    const pose = VIEW_POSES[viewMode] || VIEW_POSES.main;
    cinCamera.fov = pose.fov;
    cinCamera.updateProjectionMatrix();
    cinCamera.position.lerp(pose.pos, Math.min(1, stepDt * 8));

    const baseDir = pose.look.clone().sub(pose.pos).normalize();
    const lookEuler = new THREE.Euler(lookPitch, lookYaw, 0, 'YXZ');
    baseDir.applyEuler(lookEuler);
    cinCamera.lookAt(cinCamera.position.clone().addScaledVector(baseDir, 10));

    renderer.render(cinScene, cinCamera);
  }

  // Event Wiring
  closeBtn?.addEventListener('click', close);
  btnPlay?.addEventListener('click', togglePlayback);
  btnCurtain?.addEventListener('click', () => {
    curtainsOpen = !curtainsOpen;
    if (!curtainsOpen && isPlaying) {
      videoEl.pause();
      isPlaying = false;
      houseLightsOn = true;
    }
    updatePlaybackButtonsUi();
  });
  btnLights?.addEventListener('click', () => {
    houseLightsOn = !houseLightsOn;
    updatePlaybackButtonsUi();
  });
  btnMute?.addEventListener('click', () => {
    videoEl.muted = !videoEl.muted;
    updatePlaybackButtonsUi();
  });
  seekSlider?.addEventListener('input', () => {
    if (Number.isFinite(videoEl.duration) && videoEl.duration > 0) {
      videoEl.currentTime = (Number(seekSlider.value) / 100) * videoEl.duration;
    }
  });
  videoEl.addEventListener('ended', () => {
    isPlaying = false;
    houseLightsOn = true;
    updatePlaybackButtonsUi();
  });

  viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => setViewMode(btn.dataset.cinView));
  });

  btnLibraryToggle?.addEventListener('click', () => {
    libraryOpen = !libraryOpen;
    libraryDrawer?.classList.toggle('hidden', !libraryOpen);
    renderPlaylistDom();
  });

  addForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = String(titleInput?.value || '').trim();
    const url = String(urlInput?.value || '').trim();
    const code = String(codeInput?.value || '').trim();
    if (!title || !url) return;
    const sourceType = detectSourceType(url);
    playlist.unshift({
      id: `mov-${Date.now()}`,
      title,
      url,
      code,
      sourceType
    });
    activeMovieIdx = 0;
    savePlaylist(playlist);
    renderPlaylistDom();
    updatePlaybackButtonsUi();
    if (titleInput) titleInput.value = '';
    if (urlInput) urlInput.value = '';
    if (codeInput) codeInput.value = '';
    onShowToast?.(
      sourceType === 'baidu'
        ? `✅ 已存入片库「${title}」（百度网盘链接 + 提取码）！点对应按钮可跳转网盘下载或用直链直接播放～`
        : `✅ 已存入片库「${title}」，双击银幕即可直接放映！`,
      3800
    );
  });

  fileInput?.addEventListener('change', () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    const blobUrl = URL.createObjectURL(file);
    const cleanTitle = file.name.replace(/\.[^/.]+$/, '');
    playlist.unshift({
      id: `local-${Date.now()}`,
      title: cleanTitle,
      url: blobUrl,
      code: '',
      sourceType: 'direct'
    });
    activeMovieIdx = 0;
    renderPlaylistDom();
    selectAndPlayMovie(0);
    fileInput.value = '';
  });

  function getNdcCoords(clientX, clientY) {
    if (clientToNdc) return clientToNdc(clientX, clientY);
    return { x: (clientX / window.innerWidth) * 2 - 1, y: -(clientY / window.innerHeight) * 2 + 1 };
  }

  function checkHitScreenAndToggle(clientX, clientY) {
    const ndc = getNdcCoords(clientX, clientY);
    pointerNdc.set(ndc.x, ndc.y);
    raycaster.setFromCamera(pointerNdc, cinCamera);
    const hits = raycaster.intersectObjects(screenTargets, false);
    if (hits.length > 0) {
      togglePlayback();
      return true;
    }
    return false;
  }

  function onPointerDown(e) {
    if (!openFlag || e.target.closest('button, input, form, .cin-library-drawer, .cin-controls-bar, .cin-top')) return;
    draggingLook = true;
    ptrDownPos = { x: e.clientX, y: e.clientY };
    lastPtr = { x: e.clientX, y: e.clientY };
  }

  function onPointerMove(e) {
    if (!openFlag || !draggingLook) return;
    const dx = e.clientX - lastPtr.x;
    const dy = e.clientY - lastPtr.y;
    lastPtr = { x: e.clientX, y: e.clientY };
    lookYaw = THREE.MathUtils.clamp(lookYaw + dx * 0.0035, -0.85, 0.85);
    lookPitch = THREE.MathUtils.clamp(lookPitch + dy * 0.003, -0.45, 0.45);
  }

  function onPointerUp(e) {
    if (!openFlag) return;
    draggingLook = false;
    if (e.target.closest('button, input, form, .cin-library-drawer, .cin-controls-bar, .cin-top')) return;
    const dist = Math.hypot(e.clientX - ptrDownPos.x, e.clientY - ptrDownPos.y);
    if (dist > 10) return;

    const now = Date.now();
    if (now - lastTapTs < 420 && Math.hypot(e.clientX - lastTapPos.x, e.clientY - lastTapPos.y) < 36) {
      lastTapTs = 0;
      checkHitScreenAndToggle(e.clientX, e.clientY);
    } else {
      lastTapTs = now;
      lastTapPos = { x: e.clientX, y: e.clientY };
    }
  }

  function onDblClick(e) {
    if (!openFlag || e.target.closest('button, input, form, .cin-library-drawer, .cin-controls-bar, .cin-top')) return;
    checkHitScreenAndToggle(e.clientX, e.clientY);
  }

  function onKeyDown(e) {
    if (!openFlag) return;
    if (e.code === 'Escape') {
      e.preventDefault();
      if (libraryOpen) {
        libraryOpen = false;
        libraryDrawer?.classList.add('hidden');
      } else {
        close();
      }
    }
  }

  window.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('dblclick', onDblClick);
  window.addEventListener('keydown', onKeyDown);

  return {
    open,
    close,
    isOpen: () => openFlag,
    render,
    resize,
    setViewMode,
    togglePlayback,
    destroy: () => {
      close();
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('dblclick', onDblClick);
      window.removeEventListener('keydown', onKeyDown);
    }
  };
}
