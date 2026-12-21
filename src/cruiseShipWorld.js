import * as THREE from 'three';
import { createRoundedBoxGeo } from './models/proModelingKit.js?v=202612080135';
import { tagInteractive } from './models/helpers.js?v=202612170130';
import { createPalacePMREMEnv, createGlowDotTexture } from './manorPalaceCraft.js?v=202612211900';
import {
  createCruiseTextures,
  createSculptedSpeedboat,
  createSculptedSubmarine,
  createSculptedDolphin,
  createSculptedHarborSeal,
  createSculptedClownfish,
  createSculptedMantaRay,
  createSculptedSeaTurtle,
  createSculptedJellyfish,
  createCoralReefCluster,
  createTropicalFishSchool
} from './cruiseMarineAndBoats.js?v=202612212800';

function makePose(posArr, targetArr) {
  const pos = new THREE.Vector3(posArr[0], posArr[1], posArr[2]);
  const dx = targetArr[0] - pos.x, dy = targetArr[1] - pos.y, dz = targetArr[2] - pos.z;
  return { pos, yaw: Math.atan2(-dx, -dz), pitch: Math.atan2(dy, Math.max(0.001, Math.hypot(dx, dz))) };
}

function makeLifebuoy(outerCol = 0xff5a3c, innerCol = 0xfffaf2) {
  const b = new THREE.Group();
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.12, 10, 20), new THREE.MeshStandardMaterial({ color: innerCol, roughness: 0.42 }));
  b.add(ring);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2;
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.128, 8, 6, 0.65), new THREE.MeshStandardMaterial({ color: outerCol, roughness: 0.45 }));
    band.rotation.z = a - 0.32;
    b.add(band);
  }
  return b;
}

function makeStripedParasol(tex, poleMat, r = 1.65, h = 2.65) {
  const p = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, h, 8), poleMat);
  pole.position.y = h * 0.5;
  const canopy = new THREE.Mesh(new THREE.ConeGeometry(r, 0.62, 16, 1, true), new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide, roughness: 0.68 }));
  canopy.position.y = h;
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 8), poleMat);
  finial.position.y = h + 0.33;
  p.add(pole, canopy, finial);
  return p;
}

function makePalmTree(scale = 1.0) {
  const g = new THREE.Group();
  const trunkPts = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.28, 1.4, 0.12),
    new THREE.Vector3(0.45, 2.8, -0.06),
    new THREE.Vector3(0.32, 4.1, -0.22)
  ];
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0xa67c52, roughness: 0.88 });
  const trunk = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(trunkPts), 14, 0.22, 8, false), trunkMat);
  g.add(trunk);
  const top = trunkPts[trunkPts.length - 1];
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x39b05c, roughness: 0.58, side: THREE.DoubleSide });
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const fPts = [
      new THREE.Vector3(top.x, top.y, top.z),
      new THREE.Vector3(top.x + Math.cos(a) * 1.15, top.y + 0.55, top.z + Math.sin(a) * 1.15),
      new THREE.Vector3(top.x + Math.cos(a) * 2.15, top.y - 0.18, top.z + Math.sin(a) * 2.15)
    ];
    const frond = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(fPts), 10, 0.11, 5, false), leafMat);
    frond.scale.set(1, 0.35, 1);
    g.add(frond);
    const blade = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 2.15), leafMat);
    blade.position.set(top.x + Math.cos(a) * 1.05, top.y + 0.28, top.z + Math.sin(a) * 1.05);
    blade.rotation.set(Math.PI * 0.44, -a + Math.PI / 2, 0);
    g.add(blade);
  }
  g.scale.setScalar(scale);
  return g;
}

function makeBurgerMesh() {
  const b = new THREE.Group();
  const bun = new THREE.MeshStandardMaterial({ color: 0xe6a152, roughness: 0.65 });
  const patty = new THREE.MeshStandardMaterial({ color: 0x5c301c, roughness: 0.78 });
  const chz = new THREE.MeshStandardMaterial({ color: 0xffd03c, roughness: 0.45 });
  const letM = new THREE.MeshStandardMaterial({ color: 0x54b848, roughness: 0.6 });
  const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.15, 0.06, 12), bun);
  const pat = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.055, 12), patty); pat.position.y = 0.05;
  const ch = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.02, 0.28), chz); ch.position.y = 0.085; ch.rotation.y = 0.4;
  const lt = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.17, 0.022, 10), letM); lt.position.y = 0.105;
  const top = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), bun); top.position.y = 0.11;
  b.add(bot, pat, ch, lt, top);
  return b;
}

function makeTropicalDrink(colorHex, strawCol = 0xff6298) {
  const d = new THREE.Group();
  const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.056, 0.22, 12), new THREE.MeshPhysicalMaterial({ color: colorHex, transparent: true, opacity: 0.88, roughness: 0.08, clearcoat: 1.0 }));
  glass.position.y = 0.11;
  const foam = new THREE.Mesh(new THREE.SphereGeometry(0.078, 10, 8), new THREE.MeshStandardMaterial({ color: 0xfffaf4, roughness: 0.5 }));
  foam.position.y = 0.22; foam.scale.y = 0.6;
  const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.22, 5), new THREE.MeshStandardMaterial({ color: strawCol }));
  straw.position.set(0.025, 0.28, 0); straw.rotation.z = -0.22;
  const umb = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.055, 8), new THREE.MeshStandardMaterial({ color: strawCol }));
  umb.position.set(-0.04, 0.30, 0); umb.rotation.z = 0.28;
  d.add(glass, foam, straw, umb);
  return d;
}

export function createCruiseShipWorld({ clientToNdc, onPlayChime, onShowToast } = {}) {
  const overlay = document.getElementById('cruise-overlay');
  if (!overlay) {
    return { open: () => {}, close: () => {}, isOpen: () => false, resize: () => {}, render: () => {}, destroy: () => {} };
  }

  const viewBtns = Array.from(document.querySelectorAll('.cr-view-btn'));
  const btnSpeedboat = document.getElementById('btn-cr-speedboat');
  const btnSub = document.getElementById('btn-cr-sub');
  const btnSlide = document.getElementById('btn-cr-slide');
  const btnDive = document.getElementById('btn-cr-dive');
  const btnRiver = document.getElementById('btn-cr-river');
  const btnWatergun = document.getElementById('btn-cr-watergun');
  const btnSky = document.getElementById('btn-cr-sky');
  const btnClose = document.getElementById('btn-cr-close');

  const vehHud = document.getElementById('cr-vehicle-hud');
  const vehStat = document.getElementById('cr-veh-stat');
  const btnAutopilot = document.getElementById('btn-cr-autopilot');
  const btnBoost = document.getElementById('btn-cr-boost');
  const btnExitVeh = document.getElementById('btn-cr-exit-veh');

  const tex = createCruiseTextures();
  const glowDotTex = createGlowDotTexture();

  const crScene = new THREE.Scene();
  crScene.background = new THREE.Color(0x9ad4f8);
  crScene.fog = new THREE.FogExp2(0xc4e6fb, 0.0028);
  const crCamera = new THREE.PerspectiveCamera(54, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 360);

  const hemiLight = new THREE.HemisphereLight(0xf6fcff, 0x267498, 1.45);
  const sunLight = new THREE.DirectionalLight(0xfff0d4, 2.05); sunLight.position.set(24, 22, -32);
  const uwLight1 = new THREE.PointLight(0x3ee8ff, 5.2, 34, 1.0); uwLight1.position.set(0, -1.2, -11.5);
  const uwLight2 = new THREE.PointLight(0xffe0a8, 2.8, 16, 1.2); uwLight2.position.set(0, -0.4, -3.5);
  const barLight = new THREE.PointLight(0xffdf9a, 2.6, 14, 1.2); barLight.position.set(1.2, 6.2, -2.5);
  crScene.add(hemiLight, sunLight, uwLight1, uwLight2, barLight);

  // Rich Shared PBR Materials
  const hullWhite = new THREE.MeshPhysicalMaterial({ color: 0xfefefe, roughness: 0.22, clearcoat: 0.65 });
  const tileWallMat = new THREE.MeshStandardMaterial({ map: tex.whiteTileMap, bumpMap: tex.whiteTileBump, bumpScale: 0.04, roughness: 0.36 });
  const hullNavy = new THREE.MeshStandardMaterial({ color: 0x153762, roughness: 0.38 });
  const hullCrimson = new THREE.MeshStandardMaterial({ color: 0xe64552, roughness: 0.34 });
  const teakMat = new THREE.MeshStandardMaterial({ map: tex.teakMap, bumpMap: tex.teakBump, bumpScale: 0.035, roughness: 0.66 });
  const poolTileMat = new THREE.MeshStandardMaterial({ map: tex.poolTileMap, roughness: 0.28, emissive: 0x0b4c68, emissiveIntensity: 0.25 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xf0c660, metalness: 0.80, roughness: 0.24 });
  const chromeMat = new THREE.MeshStandardMaterial({ color: 0xe4ebf2, metalness: 0.86, roughness: 0.18 });
  const glassRailMat = new THREE.MeshPhysicalMaterial({ color: 0xcff4ff, transparent: true, opacity: 0.28, roughness: 0.04, clearcoat: 1.0, side: THREE.DoubleSide, depthWrite: false });
  const poolWaterMat = new THREE.MeshPhysicalMaterial({ color: 0x2fd8f2, emissive: 0x0f7088, emissiveIntensity: 0.28, transparent: true, opacity: 0.78, roughness: 0.06, clearcoat: 1.0 });
  const coralMat = new THREE.MeshStandardMaterial({ color: 0xff6e6a, roughness: 0.36 });
  const oceanMat = new THREE.MeshPhysicalMaterial({ color: 0x1aa8cf, emissive: 0x0a4b68, emissiveIntensity: 0.28, transparent: true, opacity: 0.86, roughness: 0.10, clearcoat: 1.0, metalness: 0.08 });

  let envReady = false;

  // =========================================================================
  // 1. EXPANSIVE SPARKLING OCEAN, SUN, STARS & SEAGULLS
  // =========================================================================
  const oceanGeo = new THREE.PlaneGeometry(360, 360, 56, 56);
  oceanGeo.rotateX(-Math.PI / 2);
  const oceanBase = Float32Array.from(oceanGeo.attributes.position.array);
  const ocean = new THREE.Mesh(oceanGeo, oceanMat);
  ocean.position.set(0, 0.35, -20);
  crScene.add(ocean);

  const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(12, 32), new THREE.MeshBasicMaterial({ color: 0xffe69c, side: THREE.DoubleSide }));
  sunDisc.position.set(0, 14, -128);
  const sunGlow = new THREE.Mesh(new THREE.CircleGeometry(28, 32), new THREE.MeshBasicMaterial({ map: glowDotTex, color: 0xffc070, transparent: true, opacity: 0.65, blending: THREE.AdditiveBlending, depthWrite: false }));
  sunGlow.position.set(0, 14, -130);
  crScene.add(sunDisc, sunGlow);

  const starArr = new Float32Array(260 * 3);
  for (let i = 0; i < 260; i++) {
    starArr[i * 3] = Math.sin(i * 11.3) * 120;
    starArr[i * 3 + 1] = 16 + Math.abs(Math.cos(i * 7.1)) * 48;
    starArr[i * 3 + 2] = -110 + (i % 7) * 28;
  }
  const starGeo = new THREE.BufferGeometry(); starGeo.setAttribute('position', new THREE.BufferAttribute(starArr, 3));
  const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ map: glowDotTex, color: 0xfff5d8, size: 1.05, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }));
  crScene.add(stars);

  // =========================================================================
  // 2. SCULPTED MULTI-DECK LUXURY CRUISE SHIP (`星海梦幻号` — ZEPETO Waterpark!)
  // =========================================================================
  const ship = new THREE.Group();
  crScene.add(ship);

  // Tapered flared hull with pointed bow (+X forward)
  const hullShape = new THREE.Shape();
  hullShape.moveTo(-16.5, -7.2);
  hullShape.lineTo(10.5, -7.2);
  hullShape.quadraticCurveTo(16.8, -6.2, 20.6, 0);
  hullShape.quadraticCurveTo(16.8, 6.2, 10.5, 7.2);
  hullShape.lineTo(-16.5, 7.2);
  hullShape.quadraticCurveTo(-17.8, 0, -16.5, -7.2);

  const lowerHullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 3.1, bevelEnabled: true, bevelThickness: 0.3, bevelSize: 0.25, bevelSegments: 2 });
  lowerHullGeo.rotateX(Math.PI / 2); lowerHullGeo.translate(0, 1.5, 0);
  const lowerHull = new THREE.Mesh(lowerHullGeo, hullNavy);

  const bootStripeGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.42, bevelEnabled: false });
  bootStripeGeo.rotateX(Math.PI / 2); bootStripeGeo.scale(1.01, 1.0, 1.01); bootStripeGeo.translate(0, 1.4, 0);
  const bootStripe = new THREE.Mesh(bootStripeGeo, hullCrimson);

  const upperHullGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 1.9, bevelEnabled: true, bevelThickness: 0.22, bevelSize: 0.16, bevelSegments: 2 });
  upperHullGeo.rotateX(Math.PI / 2); upperHullGeo.scale(1.02, 1.0, 1.02); upperHullGeo.translate(0, 3.25, 0);
  const upperHull = new THREE.Mesh(upperHullGeo, hullWhite);

  const goldSheerGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.16, bevelEnabled: false });
  goldSheerGeo.rotateX(Math.PI / 2); goldSheerGeo.scale(1.03, 1.0, 1.03); goldSheerGeo.translate(0, 3.36, 0);
  const goldSheer = new THREE.Mesh(goldSheerGeo, goldMat);

  // Main resort teak deck (y = 3.45)
  const deckGeo = new THREE.ExtrudeGeometry(hullShape, { depth: 0.18, bevelEnabled: false });
  deckGeo.rotateX(Math.PI / 2); deckGeo.scale(0.97, 1.0, 0.96); deckGeo.translate(0, 3.52, 0);
  const mainDeck = new THREE.Mesh(deckGeo, teakMat);
  ship.add(lowerHull, bootStripe, upperHull, goldSheer, mainDeck);

  // Deck glass safety railings + Orange-and-White Lifebuoys!
  [-6.85, 6.85].forEach((rz) => {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(27.0, 1.02, 0.08), glassRailMat); rail.position.set(-2.2, 4.04, rz);
    const cap = new THREE.Mesh(new THREE.BoxGeometry(27.2, 0.10, 0.14), chromeMat); cap.position.set(-2.2, 4.58, rz);
    ship.add(rail, cap);
    [-10, -2, 6].forEach((bx) => {
      const buoy = makeLifebuoy();
      buoy.position.set(bx, 4.06, rz + (rz > 0 ? 0.14 : -0.14));
      ship.add(buoy);
    });
  });

  // Stern Multi-Tier White Subway-Tiled Cabin Deckhouse w/ Hexagonal Blue Portholes
  const sternBase = new THREE.Mesh(createRoundedBoxGeo(5.8, 3.8, 12.6, 0.18, 2), tileWallMat);
  sternBase.position.set(-13.6, 5.42, 0);
  const sternTop = new THREE.Mesh(createRoundedBoxGeo(4.8, 2.2, 9.6, 0.16, 2), tileWallMat);
  sternTop.position.set(-13.6, 8.42, 0);
  const sternCap = new THREE.Mesh(createRoundedBoxGeo(5.2, 0.24, 10.2, 0.08, 1), hullWhite);
  sternCap.position.set(-13.6, 9.58, 0);
  ship.add(sternBase, sternTop, sternCap);

  // Hexagonal Metallic-Rimmed Blue Porthole Windows facing the pool deck!
  const portFrameMat = new THREE.MeshStandardMaterial({ color: 0xbac6d4, metalness: 0.72, roughness: 0.26 });
  const portGlassMat = new THREE.MeshPhysicalMaterial({ color: 0x2b6cb0, emissive: 0x10345c, emissiveIntensity: 0.35, roughness: 0.08, clearcoat: 1.0 });
  [-4.2, -1.4, 1.4, 4.2].forEach((pz) => {
    const pf = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.18, 6), portFrameMat);
    pf.rotation.z = Math.PI / 2; pf.position.set(-10.68, 5.65, pz);
    const pg = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.52, 0.21, 6), portGlassMat);
    pg.rotation.z = Math.PI / 2; pg.position.set(-10.68, 5.65, pz);
    ship.add(pf, pg);
    if (Math.abs(pz) < 3.6) {
      const pf2 = pf.clone(); pf2.position.set(-11.18, 8.38, pz);
      const pg2 = pg.clone(); pg2.position.set(-11.18, 8.38, pz);
      ship.add(pf2, pg2);
    }
  });
  // Twin sculpted coral & navy funnels + brass whistles + radar mast
  [-2.6, 2.6].forEach((fz) => {
    const fn = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 1.24, 3.6, 16), coralMat); fn.position.set(-14.2, 11.2, fz); fn.rotation.z = 0.12;
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.90, 0.72, 16), hullNavy); cap.position.set(-14.42, 13.0, fz); cap.rotation.z = 0.12;
    ship.add(fn, cap);
  });
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.18, 4.2, 8), hullWhite); mast.position.set(-12.2, 11.6, 0);
  const radarBar = new THREE.Mesh(createRoundedBoxGeo(0.28, 0.24, 2.4, 0.04, 1), goldMat); radarBar.position.set(-12.2, 13.6, 0);
  ship.add(mast, radarBar);

  // Festive Overhead Colorful Triangular Bunting Flags spanning the resort deck!
  const buntingCols = [0xff5a8a, 0xffd242, 0x3ee0ff, 0x62e88a, 0xb88eff];
  const ropePts = [new THREE.Vector3(-11.2, 9.2, -5.8), new THREE.Vector3(-1.5, 7.2, 0), new THREE.Vector3(10.5, 8.2, 5.4)];
  const ropeCurve = new THREE.CatmullRomCurve3(ropePts);
  const rope = new THREE.Mesh(new THREE.TubeGeometry(ropeCurve, 24, 0.025, 5, false), new THREE.MeshStandardMaterial({ color: 0xfff8f0 }));
  ship.add(rope);
  for (let i = 1; i <= 15; i++) {
    const pt = ropeCurve.getPoint(i / 16);
    const flag = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.48, 3), new THREE.MeshStandardMaterial({ color: buntingCols[i % buntingCols.length], side: THREE.DoubleSide, roughness: 0.5 }));
    flag.rotation.x = Math.PI; flag.position.set(pt.x, pt.y - 0.24, pt.z);
    ship.add(flag);
  }
  const ropePts2 = [new THREE.Vector3(-11.2, 9.2, 5.8), new THREE.Vector3(-1.0, 7.5, 0.5), new THREE.Vector3(11.0, 8.2, -5.2)];
  const ropeCurve2 = new THREE.CatmullRomCurve3(ropePts2);
  ship.add(new THREE.Mesh(new THREE.TubeGeometry(ropeCurve2, 24, 0.025, 5, false), rope.material));
  for (let i = 1; i <= 15; i++) {
    const pt = ropeCurve2.getPoint(i / 16);
    const flag = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.48, 3), new THREE.MeshStandardMaterial({ color: buntingCols[(i + 2) % buntingCols.length], side: THREE.DoubleSide, roughness: 0.5 }));
    flag.rotation.x = Math.PI; flag.position.set(pt.x, pt.y - 0.24, pt.z);
    ship.add(flag);
  }

  // ---------- ZONE A: TWIN RED/YELLOW RACING SLIDES + GREEN SPIRAL TUBE SLIDE ----------
  const slideTower = new THREE.Group();
  slideTower.position.set(-9.4, 3.52, -3.2);
  const stPlat = new THREE.Mesh(createRoundedBoxGeo(3.2, 0.24, 3.6, 0.06, 1), hullWhite); stPlat.position.y = 4.65;
  [[-1.35, -1.55], [1.35, -1.55], [-1.35, 1.55], [1.35, 1.55]].forEach(([px, pz]) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.14, 4.7, 10), chromeMat); post.position.set(px, 2.35, pz); slideTower.add(post);
  });
  const stRail = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.9, 0.08), glassRailMat); stRail.position.set(0, 5.2, -1.75);
  slideTower.add(stPlat, stRail); ship.add(slideTower);

  // Twin side-by-side Red & Yellow open racing chutes!
  const RED_SLIDE_CURVE = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-8.0, 8.15, -2.5),
    new THREE.Vector3(-6.2, 7.65, -1.6),
    new THREE.Vector3(-4.2, 5.45, -0.5),
    new THREE.Vector3(-2.6, 3.95, 0.4)
  ]);
  const YEL_SLIDE_CURVE = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-8.0, 8.15, -3.6),
    new THREE.Vector3(-6.2, 7.65, -2.7),
    new THREE.Vector3(-4.2, 5.45, -1.6),
    new THREE.Vector3(-2.6, 3.95, -0.7)
  ]);
  const GREEN_SPIRAL_CURVE = new THREE.CatmullRomCurve3(
    Array.from({ length: 28 }, (_, i) => {
      const t = i / 27;
      const a = t * Math.PI * 2.15 + 0.6;
      const r = THREE.MathUtils.lerp(1.5, 2.15, t);
      return new THREE.Vector3(-8.4 + Math.cos(a) * r, THREE.MathUtils.lerp(8.2, 3.92, t), 1.4 + Math.sin(a) * r);
    })
  );

  const redSlide = new THREE.Mesh(new THREE.TubeGeometry(RED_SLIDE_CURVE, 36, 0.46, 12, false), new THREE.MeshPhysicalMaterial({ color: 0xf43f48, roughness: 0.14, clearcoat: 0.9 }));
  const yelSlide = new THREE.Mesh(new THREE.TubeGeometry(YEL_SLIDE_CURVE, 36, 0.46, 12, false), new THREE.MeshPhysicalMaterial({ color: 0xffd02c, roughness: 0.14, clearcoat: 0.9 }));
  const grnSlide = new THREE.Mesh(new THREE.TubeGeometry(GREEN_SPIRAL_CURVE, 48, 0.50, 12, false), new THREE.MeshPhysicalMaterial({ color: 0x6cd83e, emissive: 0x1a5612, emissiveIntensity: 0.16, transparent: true, opacity: 0.84, roughness: 0.12, clearcoat: 0.95, side: THREE.DoubleSide }));
  [redSlide, yelSlide, grnSlide].forEach((s, idx) => {
    tagInteractive(s, { type: 'cruiseSlide', slideIdx: idx, message: idx === 2 ? '🎢 第一视角冲下「翠绿螺旋水滑道」！' : '🎢 第一视角飙下「红黄双人竞速水滑梯」！' });
    ship.add(s);
  });

  // Main Central Lagoon Pool Basin (mosaic-tiled recessed pool so zero z-fighting!)
  const poolBase = new THREE.Mesh(createRoundedBoxGeo(14.5, 0.24, 9.2, 0.22, 2), poolTileMat);
  poolBase.position.set(-1.4, 3.55, 0.6);
  const poolWater = new THREE.Mesh(createRoundedBoxGeo(13.8, 0.18, 8.6, 0.20, 2), poolWaterMat);
  poolWater.position.set(-1.4, 3.74, 0.6);
  const poolRimT = new THREE.Mesh(createRoundedBoxGeo(14.9, 0.26, 0.42, 0.08, 1), hullWhite); poolRimT.position.set(-1.4, 3.78, -3.95);
  const poolRimB = poolRimT.clone(); poolRimB.position.z = 5.15;
  const poolRimL = new THREE.Mesh(createRoundedBoxGeo(0.42, 0.26, 9.4, 0.08, 1), hullWhite); poolRimL.position.set(-8.65, 3.78, 0.6);
  const poolRimR = poolRimL.clone(); poolRimR.position.x = 5.85;
  ship.add(poolBase, poolWater, poolRimT, poolRimB, poolRimL, poolRimR);

  // ---------- ZONE B: GIANT PEARL SEASHELL, WHITE ARCHED BRIDGE & CIRCULAR SUNKEN POOL BAR ----------
  const shellGroup = new THREE.Group();
  shellGroup.position.set(-2.0, 3.85, 3.2);
  shellGroup.rotation.y = -0.32;
  const pearlShellMat = new THREE.MeshPhysicalMaterial({ color: 0xfff8fa, roughness: 0.20, clearcoat: 0.88, side: THREE.DoubleSide });
  const botShell = new THREE.Mesh(new THREE.SphereGeometry(1.55, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.45), pearlShellMat);
  botShell.scale.set(1.15, 0.36, 0.92); botShell.rotation.x = Math.PI; botShell.position.y = 0.22;
  const topShell = new THREE.Mesh(new THREE.SphereGeometry(1.62, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.48), pearlShellMat);
  topShell.scale.set(1.18, 0.42, 0.96); topShell.rotation.x = -1.18; topShell.position.set(0, 1.38, -0.95);
  const pinkPearl = new THREE.Mesh(new THREE.SphereGeometry(0.54, 24, 20), new THREE.MeshPhysicalMaterial({ color: 0xff72ba, emissive: 0xd83288, emissiveIntensity: 0.42, roughness: 0.08, clearcoat: 1.0, metalness: 0.15 }));
  pinkPearl.position.set(0, 0.72, -0.05);
  const pearlHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowDotTex, color: 0xff92d0, transparent: true, opacity: 0.58, blending: THREE.AdditiveBlending, depthWrite: false }));
  pearlHalo.scale.set(3.2, 3.2, 1); pearlHalo.position.copy(pinkPearl.position);
  shellGroup.add(botShell, topShell, pinkPearl, pearlHalo);
  tagInteractive(shellGroup, { type: 'pearlShell', message: '🐚 欢迎来到网红「粉珍珠巨型贝壳」打卡点！点顶部「🔫 呲水枪」边打卡边玩水～' });
  ship.add(shellGroup);

  // White Arched Pedestrian Bridge spanning over the lagoon
  const bridgeGroup = new THREE.Group();
  bridgeGroup.position.set(1.6, 3.84, 0.6);
  const brCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, -2.5), new THREE.Vector3(0, 1.35, 0), new THREE.Vector3(0, 0, 2.5)]);
  const brDeck = new THREE.Mesh(new THREE.TubeGeometry(brCurve, 20, 0.75, 4, false), hullWhite);
  brDeck.scale.set(1.35, 0.16, 1.0);
  [-0.85, 0.85].forEach((bx) => {
    const rPts = [new THREE.Vector3(bx, 0.62, -2.5), new THREE.Vector3(bx, 1.98, 0), new THREE.Vector3(bx, 0.62, 2.5)];
    bridgeGroup.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rPts), 20, 0.055, 6, false), chromeMat));
  });
  bridgeGroup.add(brDeck); ship.add(bridgeGroup);

  // Circular Sunken Pool Bar & Conversation Pit (Burgers, Smoothies, Ice Bucket & Berry Cake!)
  const barGroup = new THREE.Group();
  barGroup.position.set(3.2, 3.74, -2.0);
  const sinkStep = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.45, 0.36, 32), new THREE.MeshStandardMaterial({ color: 0x2c88d8, roughness: 0.42 }));
  sinkStep.position.y = 0.08;
  const sinkCounter = new THREE.Mesh(new THREE.TorusGeometry(1.75, 0.34, 12, 32), hullWhite);
  sinkCounter.rotation.x = Math.PI / 2; sinkCounter.scale.set(1, 1, 1.45); sinkCounter.position.y = 0.64;
  const sinkFloor = new THREE.Mesh(new THREE.CylinderGeometry(1.52, 1.52, 0.38, 28), teakMat);
  sinkFloor.position.y = 0.10;
  // 5 White Barstools around outer blue step
  for (let s = 0; s < 5; s++) {
    const a = (s / 5) * Math.PI * 1.4 + 0.4;
    const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.48, 12), hullWhite);
    stool.position.set(Math.cos(a) * 2.28, 0.48, Math.sin(a) * 2.28);
    barGroup.add(stool);
  }
  // Stacked Cheeseburgers, Tropical Drinks, Champagne Ice Bucket & Berry Cake!
  [-1.2, 0.2, 1.4].forEach((ba, bi) => {
    const bx = Math.cos(ba) * 1.72, bz = Math.sin(ba) * 1.72;
    if (bi === 0) { const bg = makeBurgerMesh(); bg.position.set(bx, 1.12, bz); barGroup.add(bg); }
    else if (bi === 1) {
      const dr = makeTropicalDrink(0xff6b9d, 0xffd242); dr.position.set(bx, 1.10, bz);
      const dr2 = makeTropicalDrink(0x38e2ff, 0xff6298); dr2.position.set(bx + 0.28, 1.10, bz + 0.12);
      barGroup.add(dr, dr2);
    } else {
      const bucket = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.15, 0.28, 12), chromeMat); bucket.position.set(bx, 1.24, bz);
      const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.065, 0.42, 10), new THREE.MeshPhysicalMaterial({ color: 0x2f7d4c, clearcoat: 1.0 })); bottle.position.set(bx, 1.42, bz); bottle.rotation.z = 0.24;
      barGroup.add(bucket, bottle);
    }
  });
  const barSignPost = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 6), goldMat); barSignPost.position.set(0, 1.3, 0);
  const barSign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.65), new THREE.MeshBasicMaterial({ map: tex.barSignMap, side: THREE.DoubleSide }));
  barSign.position.set(0, 2.4, 0);
  barGroup.add(sinkStep, sinkCounter, sinkFloor, barSignPost, barSign);
  tagInteractive(barGroup, { type: 'cruiseBar', message: '🍔🍹 圆形下沉水吧：现烤芝士汉堡、冰沙鸡尾酒与香槟冰桶随时畅享！' });
  ship.add(barGroup);

  // Floating Rings + Cute Yellow Rubber Duck Float in Lagoon!
  const ringCols = [0xff7eb4, 0xd8ff48, 0x3ee2ff, 0xc298f4];
  const floatRings = ringCols.map((col, i) => {
    const r = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.20, 12, 24), new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.18, clearcoat: 0.8 }));
    r.rotation.x = Math.PI / 2;
    tagInteractive(r, { type: 'cruiseRing', message: '🛟 已坐上彩色甜甜圈泳圈，随泳池波纹悠闲漂浮！' });
    ship.add(r);
    return { mesh: r, phase: i * 0.25 };
  });
  const duck = new THREE.Group();
  const dkMat = new THREE.MeshPhysicalMaterial({ color: 0xffe032, roughness: 0.22, clearcoat: 0.7 });
  const dkBody = new THREE.Mesh(new THREE.SphereGeometry(0.42, 14, 12), dkMat); dkBody.scale.set(1.25, 0.85, 0.96);
  const dkHead = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), dkMat); dkHead.position.set(0.32, 0.42, 0);
  const dkBeak = new THREE.Mesh(new THREE.ConeGeometry(0.10, 0.24, 6), new THREE.MeshStandardMaterial({ color: 0xff7c24 })); dkBeak.rotation.z = -Math.PI / 2; dkBeak.position.set(0.62, 0.40, 0);
  duck.add(dkBody, dkHead, dkBeak); duck.position.set(-4.8, 3.92, 2.8); ship.add(duck);

  // ---------- ZONE C: RAISED SUN DECK, TWIN DIVING BOARDS & LOUNGERS ----------
  const divePlat = new THREE.Group();
  divePlat.position.set(5.4, 3.52, 4.4);
  const dpBase = new THREE.Mesh(createRoundedBoxGeo(4.2, 2.15, 3.2, 0.08, 2), hullWhite); dpBase.position.y = 1.07;
  const dpDeck = new THREE.Mesh(createRoundedBoxGeo(4.35, 0.14, 3.35, 0.05, 1), tileWallMat); dpDeck.position.y = 2.18;
  // Twin springy white diving boards projecting over the lagoon!
  [-0.85, 0.85].forEach((bz) => {
    const board = new THREE.Mesh(createRoundedBoxGeo(2.8, 0.10, 0.56, 0.03, 1), hullWhite);
    board.position.set(-2.55, 2.38, bz);
    tagInteractive(board, { type: 'cruiseDive', message: '🤿 助跑起跳！从双人跳水台飞跃入深蓝马赛克泳池！' });
    divePlat.add(board);
  });
  const dpUmbrella = makeStripedParasol(tex.stripePinkMap, chromeMat, 1.55, 2.4);
  dpUmbrella.position.set(0.65, 2.25, -0.35);
  const dpPalm = makePalmTree(0.72); dpPalm.position.set(1.4, 2.25, 0.9);
  divePlat.add(dpBase, dpDeck, dpUmbrella, dpPalm);
  ship.add(divePlat);

  // Sun-lounger row along starboard teak deck
  [-6.8, -4.4, -2.0].forEach((lx, li) => {
    const lr = new THREE.Group(); lr.position.set(lx, 3.54, 5.95);
    const frame = new THREE.Mesh(createRoundedBoxGeo(0.92, 0.24, 1.9, 0.04, 1), hullWhite); frame.position.y = 0.14;
    const cushion = new THREE.Mesh(createRoundedBoxGeo(0.84, 0.14, 1.82, 0.05, 2), new THREE.MeshStandardMaterial({ color: 0xff6258, roughness: 0.72 })); cushion.position.y = 0.30;
    const back = new THREE.Mesh(createRoundedBoxGeo(0.84, 0.12, 0.68, 0.04, 1), cushion.material); back.position.set(0, 0.52, 0.68); back.rotation.x = 0.62;
    lr.add(frame, cushion, back); ship.add(lr);
    if (li === 1) {
      const um = makeStripedParasol(tex.stripeCoralMap, chromeMat, 1.45, 2.35); um.position.set(lx + 1.2, 3.54, 5.95); ship.add(um);
    }
  });

  // ---------- ZONE D: SOLAIRE SWIM & CAFÉ PATIO (`游轮上的海边小店`) ----------
  const shopGroup = new THREE.Group();
  shopGroup.position.set(10.8, 3.52, -2.6);
  const sBody = new THREE.Mesh(createRoundedBoxGeo(4.4, 3.4, 6.4, 0.12, 2), tileWallMat); sBody.position.set(1.2, 1.7, 0);
  const sFrame = new THREE.Mesh(new THREE.BoxGeometry(0.18, 2.65, 3.6), new THREE.MeshStandardMaterial({ color: 0x3892d4, roughness: 0.42 })); sFrame.position.set(-1.02, 1.35, 0);
  const sGlass = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.35), glassRailMat); sGlass.rotation.y = -Math.PI / 2; sGlass.position.set(-1.12, 1.35, 0);
  const sAwning = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 6.8), new THREE.MeshStandardMaterial({ map: tex.stripeAquaMap, roughness: 0.65 })); sAwning.position.set(-1.9, 3.1, 0); sAwning.rotation.z = 0.22;
  const sSign = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 0.96), new THREE.MeshBasicMaterial({ map: tex.boutiqueSignMap })); sSign.rotation.y = -Math.PI / 2; sSign.position.set(-1.06, 3.86, 0);
  // 2 Outdoor Café Tables w/ Milkshakes & Pink Striped Parasols
  [-1.9, 1.9].forEach((tz) => {
    const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.06, 18), glassRailMat); tbl.position.set(-2.5, 0.85, tz);
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.28, 0.82, 10), hullWhite); ped.position.set(-2.5, 0.42, tz);
    const ms1 = makeTropicalDrink(0xffa4c8, 0xffffff); ms1.position.set(-2.35, 0.88, tz - 0.15);
    const ms2 = makeTropicalDrink(0xffe084, 0xff5a8a); ms2.position.set(-2.65, 0.88, tz + 0.18);
    const um = makeStripedParasol(tex.stripePinkMap, chromeMat, 1.4, 2.3); um.position.set(-2.5, 0.0, tz);
    shopGroup.add(tbl, ped, ms1, ms2, um);
  });
  // Colorful upright Surfboards beside shop entrance
  [0xff628c, 0x3ad8f5, 0xffd242].forEach((sc, si) => {
    const sb = new THREE.Mesh(createRoundedBoxGeo(0.09, 2.25, 0.56, 0.04, 2), new THREE.MeshPhysicalMaterial({ color: sc, roughness: 0.2, clearcoat: 0.85 }));
    sb.position.set(-1.25, 1.15, 2.2 + si * 0.42); sb.rotation.z = -0.18; sb.rotation.y = -0.25; shopGroup.add(sb);
  });
  // Swimwear Mannequin Rack
  [[-1.8, 0xff5a82], [0, 0x2ec8f4], [1.8, 0x1a3868]].forEach(([mz, col]) => {
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.24, 0.06, 12), goldMat); base.position.set(-1.18, 0.03, mz * 0.72);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.16, 0.48, 6, 12), new THREE.MeshStandardMaterial({ color: col, roughness: 0.48 })); torso.position.set(-1.18, 0.98, mz * 0.72);
    const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.30, 0.03, 12), new THREE.MeshStandardMaterial({ color: 0xe6c888, roughness: 0.85 })); hat.position.set(-1.18, 1.48, mz * 0.72);
    shopGroup.add(base, torso, hat);
  });
  shopGroup.add(sBody, sFrame, sGlass, sAwning, sSign);
  tagInteractive(shopGroup, { type: 'cruiseShop', message: '🛍️ 「SOLAIRE SWIM & CAFÉ」海边精品店：奶昔下午茶、冲浪板、游泳圈与海岛泳装任挑！' });
  ship.add(shopGroup);

  // Interactive Pink-and-Blue Water Gun Foreground Prop (Sprays sparkling stream when toggled!)
  const waterGun = new THREE.Group();
  const wgPink = new THREE.MeshPhysicalMaterial({ color: 0xff6ea8, roughness: 0.22, clearcoat: 0.7 });
  const wgBlue = new THREE.MeshPhysicalMaterial({ color: 0x36c8f5, roughness: 0.22, clearcoat: 0.7 });
  const wgBody = new THREE.Mesh(createRoundedBoxGeo(0.14, 0.22, 0.56, 0.04, 2), wgPink);
  const wgTank = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.34, 12), wgBlue); wgTank.rotation.x = Math.PI / 2; wgTank.position.set(0, 0.14, 0.02);
  const wgNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.055, 0.18, 10), wgBlue); wgNozzle.rotation.x = Math.PI / 2; wgNozzle.position.set(0, 0.04, -0.36);
  waterGun.add(wgBody, wgTank, wgNozzle);
  waterGun.visible = false;
  crCamera.add(waterGun);
  crScene.add(crCamera);
  waterGun.position.set(0.46, -0.34, -0.78);
  waterGun.rotation.set(0.08, -0.18, 0);

  const sprayCount = 48;
  const sprayArr = new Float32Array(sprayCount * 3);
  const sprayGeo = new THREE.BufferGeometry(); sprayGeo.setAttribute('position', new THREE.BufferAttribute(sprayArr, 3));
  const sprayPts = new THREE.Points(sprayGeo, new THREE.PointsMaterial({ map: glowDotTex, color: 0xc2f6ff, size: 0.22, transparent: true, opacity: 0.9, depthWrite: false, blending: THREE.AdditiveBlending }));
  sprayPts.visible = false;
  crCamera.add(sprayPts);
  let waterGunOn = false;

  // =========================================================================
  // 3. REBUILT CURVED ACRYLIC & BRASS UNDERWATER CORAL OBSERVATORY (`y = -2.2`)
  // =========================================================================
  const obsGroup = new THREE.Group();
  obsGroup.position.set(0, -4.4, -4.2);
  const obsFloorMat = new THREE.MeshStandardMaterial({ map: tex.teakMap, color: 0x6b4f38, roughness: 0.56 });
  const obsFloor = new THREE.Mesh(createRoundedBoxGeo(16.0, 0.36, 9.2, 0.10, 1), obsFloorMat);
  obsFloor.position.set(0, -0.18, 0);
  obsGroup.add(obsFloor);

  // Curved Half-Cylinder Panoramic Acrylic Dome + Brushed Brass Structural Ribs!
  // rotateZ(PI/2) puts cylinder axis along X and theta 0..PI curving overhead (y >= 0)!
  const vaultGeo = new THREE.CylinderGeometry(5.6, 5.6, 16.2, 28, 1, true, 0, Math.PI);
  vaultGeo.rotateZ(Math.PI / 2);
  const vaultGlass = new THREE.Mesh(vaultGeo, new THREE.MeshPhysicalMaterial({ color: 0xdff8ff, transparent: true, opacity: 0.08, roughness: 0.02, clearcoat: 1.0, side: THREE.DoubleSide, depthWrite: false }));
  vaultGlass.position.set(0, 0.2, -1.6);
  obsGroup.add(vaultGlass);
  [-7.8, -5.2, -2.6, 0, 2.6, 5.2, 7.8].forEach((rx) => {
    const rib = new THREE.Mesh(new THREE.TorusGeometry(5.62, 0.12, 10, 28, Math.PI), goldMat);
    rib.position.set(rx, 0.2, -1.6);
    rib.rotation.y = Math.PI / 2;
    obsGroup.add(rib);
  });
  // Luxury Curved Velvet Banquettes & Warm Brass Table Lamps
  [-3.8, 3.8].forEach((bx) => {
    const sofa = new THREE.Mesh(createRoundedBoxGeo(4.2, 0.54, 1.25, 0.14, 2), new THREE.MeshStandardMaterial({ color: 0x1b4c5e, roughness: 0.88 }));
    sofa.position.set(bx, 0.28, 0.9);
    const back = new THREE.Mesh(createRoundedBoxGeo(4.2, 0.72, 0.26, 0.10, 2), sofa.material); back.position.set(bx, 0.72, 1.42);
    const tbl = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.38, 0.56, 16), goldMat); tbl.position.set(bx, 0.28, -0.35);
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe49c })); lamp.position.set(bx, 0.68, -0.35);
    obsGroup.add(sofa, back, tbl, lamp);
  });
  crScene.add(obsGroup);

  // Undulating Sculpted Seabed Terrain w/ Animated Caustic Shimmer!
  const seabedGeo = new THREE.PlaneGeometry(140, 120, 40, 34);
  seabedGeo.rotateX(-Math.PI / 2);
  const sbPos = seabedGeo.attributes.position;
  for (let i = 0; i < sbPos.count; i++) {
    const sx = sbPos.getX(i), sz = sbPos.getZ(i);
    sbPos.setY(i, Math.sin(sx * 0.09) * 0.85 + Math.cos(sz * 0.11) * 0.65);
  }
  seabedGeo.computeVertexNormals();
  const seabed = new THREE.Mesh(seabedGeo, new THREE.MeshStandardMaterial({ map: tex.sandCausticMap, roughness: 0.92 }));
  seabed.position.set(0, -10.8, -26);
  crScene.add(seabed);

  // Deep-Ocean Gradient Backdrop Wall behind the coral reef canyon so aquarium colors POP!
  const reefBackdrop = new THREE.Mesh(new THREE.PlaneGeometry(160, 28), new THREE.MeshBasicMaterial({ color: 0x0b5882, side: THREE.DoubleSide }));
  reefBackdrop.position.set(0, -6.5, -54);
  crScene.add(reefBackdrop);

  // Volumetric Sunlit Underwater God-Ray Shafts!
  const godRays = [];
  const rayMat = new THREE.MeshBasicMaterial({ color: 0x7ef2ff, transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending });
  [-12, -5, 2, 9, 16].forEach((gx, gi) => {
    const ray = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 3.2, 16, 8, 1, true), rayMat);
    ray.position.set(gx, -4.2, -16 - (gi % 2) * 5);
    ray.rotation.z = 0.22;
    crScene.add(ray);
    godRays.push(ray);
  });

  // Lush Sculpted Coral Reef Clusters!
  const coralSwayAll = [];
  const reefSpecs = [
    [-7.5, -9.2, -13.5, 1.35], [-2.2, -9.8, -11.5, 1.15], [4.2, -9.6, -12.0, 1.3],
    [10.2, -9.5, -16.5, 1.45], [-13.5, -9.8, -22.0, 1.6], [-4.5, -10.2, -26.0, 1.8],
    [6.5, -10.0, -24.0, 1.65], [16.5, -9.8, -28.0, 1.75]
  ];
  reefSpecs.forEach(([rx, ry, rz, sc], idx) => {
    const cl = createCoralReefCluster(idx);
    cl.position.set(rx, ry, rz); cl.scale.setScalar(sc);
    crScene.add(cl);
    coralSwayAll.push(...(cl.userData.swayItems || []));
  });

  // 7 Finely Sculpted Animated Marine Species!
  const seal = createSculptedHarborSeal(tex.sealSkinMap);
  seal.position.set(-0.5, -3.2, -9.2);
  seal.scale.setScalar(1.32);
  tagInteractive(seal, { type: 'sealWave', message: '🦭 斑点小海豹开心地凑到弧形玻璃窗前，用力朝你挥鳍打招呼啦！' });
  crScene.add(seal);
  let sealWaveBoost = 0;

  const clownFish = Array.from({ length: 6 }, (_, i) => {
    const cf = createSculptedClownfish();
    const homeX = i < 3 ? -3.4 : 3.8;
    cf.position.set(homeX, -5.2 + (i % 3) * 0.65, -11.2);
    crScene.add(cf);
    return { mesh: cf, homeX, phase: i * 1.15 };
  });

  const manta = createSculptedMantaRay(tex.mantaBackMap);
  manta.scale.setScalar(1.55);
  manta.position.set(0, -1.8, -17.5);
  crScene.add(manta);

  const turtle = createSculptedSeaTurtle(tex.turtleShellMap);
  turtle.scale.setScalar(1.25);
  turtle.position.set(-8, -4.6, -15.5);
  crScene.add(turtle);

  const jellies = [0xff98d6, 0x6cf2ff, 0xc89eff, 0x8effc8, 0xffd27a].map((col, i) => {
    const j = createSculptedJellyfish(col, glowDotTex);
    j.position.set(-9 + i * 4.8, -4.2 + (i % 2) * 1.6, -14.5 - (i % 3) * 3.8);
    crScene.add(j);
    return { mesh: j, baseX: j.position.x, baseY: j.position.y, phase: i * 1.6 };
  });

  const fishSchool = createTropicalFishSchool(18);
  fishSchool.forEach((f) => crScene.add(f.mesh));

  // Underwater deep canyon dolphins
  const uwDolphins = [0, 1].map((i) => {
    const d = createSculptedDolphin(0x3a82ae);
    d.scale.setScalar(1.2);
    crScene.add(d);
    return { mesh: d, phase: i * Math.PI };
  });

  // Rising Bubble Streams
  const bubArr = new Float32Array(72 * 3);
  const bubGeo = new THREE.BufferGeometry(); bubGeo.setAttribute('position', new THREE.BufferAttribute(bubArr, 3));
  const bubbles = new THREE.Points(bubGeo, new THREE.PointsMaterial({ map: glowDotTex, color: 0xecfcff, size: 0.25, transparent: true, opacity: 0.72, depthWrite: false }));
  crScene.add(bubbles);

  // =========================================================================
  // 4. OPEN-SEA SPEEDBOATS, LEAPING DOLPHIN POD & GLASS-DOME SUBMARINE!
  // =========================================================================
  const playerBoat = createSculptedSpeedboat({ primaryColor: 0xffffff, stripeColor: 0xff5a5f, cushionColor: 0xf6efe6, teakMap: tex.teakMap });
  playerBoat.position.set(16.5, 0.28, 12.5);
  playerBoat.rotation.y = Math.PI * 0.72;
  tagInteractive(playerBoat, { type: 'cruiseSpeedboat', message: '🚤 登船出海！驾驶豪华快艇追逐跃海海豚群～' });
  crScene.add(playerBoat);

  const npcBoat = createSculptedSpeedboat({ primaryColor: 0x163862, stripeColor: 0xf0c660, cushionColor: 0xf4eee6, teakMap: tex.teakMap });
  npcBoat.scale.setScalar(0.92);
  crScene.add(npcBoat);

  const submarine = createSculptedSubmarine();
  submarine.position.set(-18.5, 0.25, 11.2);
  submarine.rotation.y = 0.55;
  tagInteractive(submarine, { type: 'cruiseSubmarine', message: '🫧 进入透明球舱潜水艇，下潜探索深海珊瑚礁与海洋生物！' });
  crScene.add(submarine);

  // Pod of 5 Leaping Surface Dolphins swimming along an expansive sunlit ocean loop!
  const DOLPHIN_LOOP = [
    new THREE.Vector3(24, 0, -18),
    new THREE.Vector3(44, 0, -2),
    new THREE.Vector3(48, 0, 26),
    new THREE.Vector3(24, 0, 44),
    new THREE.Vector3(-4, 0, 38),
    new THREE.Vector3(-12, 0, 18),
    new THREE.Vector3(10, 0, -8)
  ];
  const DOLPHIN_CURVE = new THREE.CatmullRomCurve3(DOLPHIN_LOOP, true);
  const surfaceDolphins = Array.from({ length: 5 }, (_, i) => {
    const d = createSculptedDolphin(i % 2 === 0 ? 0x3b84b0 : 0x4b94c0);
    d.scale.setScalar(1.22);
    crScene.add(d);
    return { mesh: d, offset: i * 0.032, lat: (i - 2) * 1.65, jumpBoost: 0 };
  });

  // Expanding Splash Rings for dolphins & springboard dives!
  const splashGeo = new THREE.RingGeometry(0.4, 0.9, 20); splashGeo.rotateX(-Math.PI / 2);
  const splashRings = Array.from({ length: 8 }, () => {
    const mat = new THREE.MeshBasicMaterial({ color: 0xf4fcff, transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false });
    const m = new THREE.Mesh(splashGeo, mat); m.visible = false; crScene.add(m);
    return { mesh: m, mat, active: false, age: 0, maxS: 4.5 };
  });
  function spawnSplash(x, y, z, maxS = 4.5) {
    const s = splashRings.find((r) => !r.active); if (!s) return;
    s.active = true; s.age = 0; s.maxS = maxS; s.mesh.position.set(x, y, z); s.mesh.visible = true;
  }

  // =========================================================================
  // 5. SKY PRESETS, CAMERA VIEWS, RIDES & PLAYABLE VEHICLE CONTROLLERS
  // =========================================================================
  let skyMode = 'sunrise'; // 'sunrise' | 'day' | 'sunset' | 'night'
  function applySky() {
    if (skyMode === 'sunrise') {
      crScene.background.setHex(0x98d2f8); crScene.fog.color.setHex(0xc8e4f6);
      hemiLight.color.setHex(0xfff4ea); sunLight.color.setHex(0xffe4b8); sunLight.intensity = 2.05;
      sunDisc.visible = true; sunGlow.visible = true; sunDisc.position.y = 14; stars.visible = false;
      if (btnSky) btnSky.textContent = '🌅 晨光海景';
    } else if (skyMode === 'day') {
      crScene.background.setHex(0x70c6ff); crScene.fog.color.setHex(0xb8e4ff);
      hemiLight.color.setHex(0xffffff); sunLight.color.setHex(0xfffcf2); sunLight.intensity = 2.15;
      sunDisc.visible = true; sunGlow.visible = true; sunDisc.position.y = 32; stars.visible = false;
      if (btnSky) btnSky.textContent = '☀️ 碧海蓝天';
    } else if (skyMode === 'sunset') {
      crScene.background.setHex(0xe88c82); crScene.fog.color.setHex(0xf0b2a8);
      hemiLight.color.setHex(0xffd6c2); sunLight.color.setHex(0xffa458); sunLight.intensity = 1.75;
      sunDisc.visible = true; sunGlow.visible = true; sunDisc.position.y = 8; stars.visible = false;
      if (btnSky) btnSky.textContent = '🌇 橘海日落';
    } else {
      crScene.background.setHex(0x101a38); crScene.fog.color.setHex(0x18264e);
      hemiLight.color.setHex(0x94b2ee); sunLight.color.setHex(0x88a8ff); sunLight.intensity = 0.65;
      sunDisc.visible = false; sunGlow.visible = false; stars.visible = true;
      if (btnSky) btnSky.textContent = '🌙 星夜邮轮';
    }
  }
  applySky();

  const VIEW_POSES = {
    overview: makePose([2.5, 13.8, 28.5], [-0.5, 4.4, -0.5]),
    fundeck: makePose([-4.2, 10.6, 12.2], [-2.5, 4.8, -0.5]),
    pearl_bar: makePose([-0.2, 6.2, 7.6], [0.8, 4.4, 0.2]),
    shops: makePose([4.2, 6.4, 4.2], [10.6, 5.2, -2.4]),
    underwater_lounge: makePose([0.0, -3.1, -1.2], [0.0, -4.4, -12.8])
  };

  let openFlag = false, activeView = 'overview';
  let rideMode = null; // null | 'slide' | 'dive' | 'river' | 'speedboat' | 'submarine'
  let slideT = 0, diveT = 0, riverT = 0, activeSlideCurve = RED_SLIDE_CURVE;
  let boatSpeed = 0, boatHeading = Math.PI * 0.72, boatAuto = true, dolphinVisits = 0, dolphinCooldown = 0;
  let subHeading = 0.55, subAuto = true;
  const camPos = VIEW_POSES.overview.pos.clone(), tgtPos = VIEW_POSES.overview.pos.clone();
  let camYaw = VIEW_POSES.overview.yaw, camPitch = VIEW_POSES.overview.pitch, tgtYaw = camYaw, tgtPitch = camPitch;
  let draggingLook = false, ptrDown = { x: 0, y: 0 }, lastPtr = { x: 0, y: 0 };
  const keysHeld = new Set();
  const raycaster = new THREE.Raycaster(), pointerNdc = new THREE.Vector2();

  function syncVehHud() {
    if (!vehHud) return;
    if (rideMode === 'speedboat' || rideMode === 'submarine') {
      vehHud.hidden = false;
      if (btnAutopilot) btnAutopilot.textContent = rideMode === 'speedboat'
        ? (boatAuto ? '🤖 自动追海豚:开' : '🕹️ 手动驾驶中')
        : (subAuto ? '🤖 自动巡航:开' : '🕹️ 手动潜航中');
      if (btnBoost) btnBoost.textContent = rideMode === 'speedboat' ? '⚡ 涡轮加速' : '🫧 下潜/上浮';
    } else {
      vehHud.hidden = true;
    }
    if (btnSpeedboat) btnSpeedboat.classList.toggle('active', rideMode === 'speedboat');
    if (btnSub) btnSub.classList.toggle('active', rideMode === 'submarine');
  }

  function setPreset(mode) {
    rideMode = null;
    activeView = VIEW_POSES[mode] ? mode : 'overview';
    const p = VIEW_POSES[activeView];
    tgtPos.copy(p.pos); tgtYaw = p.yaw; tgtPitch = p.pitch;
    applySky();
    crScene.fog.density = activeView === 'underwater_lounge' ? 0.004 : 0.0028;
    viewBtns.forEach((b) => b.classList.toggle('active', b.dataset.crView === activeView));
    syncVehHud();
  }

  function enterSpeedboatMode() {
    rideMode = 'speedboat'; boatAuto = true; boatSpeed = 12;
    applySky();
    syncVehHud();
    onPlayChime?.();
    onShowToast?.('🚤 已登上豪华快艇！默认开启自动追海豚，也可随时用 WASD 自由掌舵、空格加速冲浪！', 4000);
  }

  function enterSubmarineMode() {
    rideMode = 'submarine'; subAuto = true;
    submarine.position.set(-4.5, -5.2, -16.5);
    crScene.background.setHex(0x0c5b82); crScene.fog.color.setHex(0x0c5b82); crScene.fog.density = 0.015;
    syncVehHud();
    onPlayChime?.();
    onShowToast?.('🫧 已进入透明球舱潜水艇！用 W/S 巡航、A/D 转向、E/Q 上浮下潜，探索深海珊瑚礁！', 4200);
  }

  function open(initialMode = 'overview') {
    if (openFlag) {
      if (initialMode === 'speedboat') enterSpeedboatMode();
      else if (initialMode === 'submarine') enterSubmarineMode();
      else setPreset(initialMode);
      return;
    }
    openFlag = true;
    document.body.classList.add('subworld-active');
    overlay.hidden = false; overlay.classList.add('is-open');
    setPreset('overview');
    camPos.copy(VIEW_POSES.overview.pos); camYaw = VIEW_POSES.overview.yaw; camPitch = VIEW_POSES.overview.pitch;
    if (initialMode === 'speedboat') enterSpeedboatMode();
    else if (initialMode === 'submarine') enterSubmarineMode();
    else if (VIEW_POSES[initialMode]) setPreset(initialMode);
    resize(); onPlayChime?.();
    if (initialMode === 'overview') {
      onShowToast?.('🛳️ 欢迎登上全新升级「星海梦幻号」！体验红黄/螺旋滑梯、粉珍珠贝壳、下沉水吧、弧形海底舱、快艇追海豚与透明潜水艇！', 4800);
    }
  }

  function close() {
    if (!openFlag) return; openFlag = false; rideMode = null; waterGunOn = false;
    waterGun.visible = false; sprayPts.visible = false; keysHeld.clear();
    syncVehHud();
    overlay.classList.remove('is-open'); overlay.hidden = true;
    document.body.classList.remove('subworld-active');
  }
  function resize() { crCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight); crCamera.updateProjectionMatrix(); }

  function render(renderer, dt, elapsed) {
    if (!openFlag) return;
    if (!envReady) { const e = createPalacePMREMEnv(renderer); if (e) crScene.environment = e; envReady = true; }
    const stepDt = Math.min(dt || 0.016, 0.05);

    // Sparkling rolling ocean waves + seabed caustic shimmer
    const op = oceanGeo.attributes.position.array;
    for (let i = 0; i < op.length; i += 3) {
      op[i + 1] = Math.sin(oceanBase[i] * 0.11 + elapsed * 1.35) * 0.30 + Math.cos(oceanBase[i + 2] * 0.13 - elapsed * 1.05) * 0.24;
    }
    oceanGeo.attributes.position.needsUpdate = true;
    tex.sandCausticMap.offset.x = (elapsed * 0.025) % 1;
    tex.sandCausticMap.offset.y = (elapsed * 0.018) % 1;

    // Gentle cruise ship heave & radar rotation
    ship.position.y = Math.sin(elapsed * 0.65) * 0.08;
    radarBar.rotation.y = elapsed * 1.4;

    // Floating swim rings & yellow rubber duck bobbing
    floatRings.forEach((rr) => {
      const a = elapsed * 0.32 + rr.phase * Math.PI * 2;
      rr.mesh.position.set(-1.4 + Math.cos(a) * 4.2, 3.88 + Math.sin(elapsed * 2.2 + rr.phase * 10) * 0.03, 0.8 + Math.sin(a) * 2.2);
    });
    duck.position.y = 3.92 + Math.sin(elapsed * 2.4) * 0.04; duck.rotation.y = Math.sin(elapsed * 0.7) * 0.35;

    // Water Gun sparkling stream!
    if (waterGunOn && rideMode !== 'submarine') {
      waterGun.position.y = -0.34 + Math.sin(elapsed * 6) * 0.008;
      const sa = sprayGeo.attributes.position.array;
      for (let i = 0; i < sprayCount; i++) {
        const u = ((elapsed * 3.8 + i / sprayCount) % 1);
        sa[i * 3] = 0.44 - u * 0.42 + Math.sin(i * 5.2 + elapsed * 12) * 0.04 * u;
        sa[i * 3 + 1] = -0.28 + Math.sin(u * Math.PI) * 0.38 - u * 0.42;
        sa[i * 3 + 2] = -0.96 - u * 5.8;
      }
      sprayGeo.attributes.position.needsUpdate = true;
    }

    // Underwater Wildlife & Reef Animations!
    if (sealWaveBoost > 0) sealWaveBoost = Math.max(0, sealWaveBoost - stepDt);
    seal.position.x = -0.5 + Math.sin(elapsed * 0.5) * 1.6;
    seal.position.y = -3.1 + Math.sin(elapsed * 1.1) * 0.25;
    seal.userData.flipperR.rotation.z = Math.sin(elapsed * (sealWaveBoost > 0 ? 12.0 : 5.6)) * 0.65 - 0.32;
    seal.userData.tailPivot.rotation.y = Math.sin(elapsed * 3.2) * 0.25;

    clownFish.forEach((cf) => {
      cf.mesh.position.x = cf.homeX + Math.sin(elapsed * 1.6 + cf.phase) * 0.95;
      cf.mesh.position.y = -5.2 + Math.cos(elapsed * 2.1 + cf.phase) * 0.42;
      cf.mesh.position.z = -11.2 + Math.sin(elapsed * 1.2 + cf.phase) * 0.65;
      cf.mesh.rotation.y = Math.cos(elapsed * 1.6 + cf.phase) > 0 ? 0 : Math.PI;
    });
    coralSwayAll.forEach((sw) => { sw.mesh.rotation.z = Math.sin(elapsed * 1.85 + sw.phase) * 0.22; });
    manta.position.x = Math.sin(elapsed * 0.24) * 12;
    manta.position.y = -1.6 + Math.sin(elapsed * 0.8) * 0.5;
    manta.rotation.y = Math.cos(elapsed * 0.24) > 0 ? Math.PI / 2 : -Math.PI / 2;
    const wingAng = Math.sin(elapsed * 2.1) * 0.36;
    manta.userData.wingL.rotation.z = wingAng; manta.userData.wingR.rotation.z = -wingAng;

    turtle.position.x = ((elapsed * 1.15) % 28) - 14;
    turtle.position.y = -4.6 + Math.sin(elapsed * 1.1) * 0.28;
    turtle.rotation.y = Math.PI / 2;
    turtle.userData.flipL.rotation.x = Math.sin(elapsed * 2.4) * 0.4;
    turtle.userData.flipR.rotation.x = -turtle.userData.flipL.rotation.x;

    jellies.forEach((j) => {
      const pulse = Math.sin(elapsed * 2.2 + j.phase);
      j.mesh.scale.set(1 + pulse * 0.14, 1 - pulse * 0.12, 1 + pulse * 0.14);
      j.mesh.position.y = j.baseY + Math.sin(elapsed * 1.1 + j.phase) * 0.65;
    });
    fishSchool.forEach((f) => {
      const a = elapsed * f.speed + f.phase;
      f.mesh.position.set(Math.cos(a) * f.radius, f.baseY + Math.sin(a * 2.0) * 0.38, f.centerZ + Math.sin(a) * 3.8);
      f.mesh.rotation.y = -a + Math.PI * 0.5;
    });
    uwDolphins.forEach((ud) => {
      const a = elapsed * 0.35 + ud.phase;
      ud.mesh.position.set(Math.sin(a) * 18, -5.6 + Math.cos(a * 2) * 0.85, -22 + Math.cos(a) * 6);
      ud.mesh.rotation.y = Math.atan2(Math.cos(a) * 18, -Math.sin(a) * 6);
      ud.mesh.userData.tailPivot.rotation.x = Math.sin(elapsed * 6.5 + ud.phase) * 0.32;
    });

    const ba = bubGeo.attributes.position.array;
    for (let i = 0; i < 72; i++) {
      ba[i * 3] = Math.sin(i * 4.2) * 12;
      ba[i * 3 + 1] = -9.5 + ((elapsed * 1.55 + i * 0.31) % 8.8);
      ba[i * 3 + 2] = -9.2 - (i % 6) * 2.2;
    }
    bubGeo.attributes.position.needsUpdate = true;

    // NPC Tender Yacht cruising peacefully around ocean loop
    const nt = (elapsed * 0.025 + 0.45) % 1;
    const np = DOLPHIN_CURVE.getPoint(nt), nAh = DOLPHIN_CURVE.getPoint((nt + 0.015) % 1);
    npcBoat.position.set(np.x * 1.15, 0.26 + Math.sin(elapsed * 2.0) * 0.06, np.z * 1.15);
    npcBoat.rotation.y = Math.atan2(nAh.x - np.x, nAh.z - np.z);
    npcBoat.userData.props.forEach((p) => { p.rotation.z += stepDt * 18; });

    // Surface Leaping Dolphin Pod!
    const podT = (elapsed * 0.045) % 1;
    surfaceDolphins.forEach((sd, idx) => {
      const u = (podT + sd.offset) % 1;
      const pt = DOLPHIN_CURVE.getPoint(u), ah = DOLPHIN_CURVE.getPoint((u + 0.02) % 1);
      const tangX = ah.x - pt.x, tangZ = ah.z - pt.z, tl = Math.max(0.001, Math.hypot(tangX, tangZ));
      const rx = -tangZ / tl, rz = tangX / tl;
      const jumpWave = Math.sin(elapsed * 2.2 + idx * 1.25);
      const amp = sd.jumpBoost > 0 ? 3.8 : 2.35;
      if (sd.jumpBoost > 0) sd.jumpBoost = Math.max(0, sd.jumpBoost - stepDt);
      const py = -0.35 + Math.max(0, jumpWave) * amp;
      const px = pt.x + rx * sd.lat, pz = pt.z + rz * sd.lat;
      sd.mesh.position.set(px, py, pz);
      sd.mesh.rotation.y = Math.atan2(tangX, tangZ);
      sd.mesh.rotation.x = -Math.cos(elapsed * 2.2 + idx * 1.25) * 0.55;
      sd.mesh.userData.tailPivot.rotation.x = Math.sin(elapsed * 9.0 + idx) * 0.35;
      if (jumpWave > 0.94 && Math.sin((elapsed - stepDt) * 2.2 + idx * 1.25) <= 0.94) {
        spawnSplash(px, 0.42, pz, 3.6);
      }
    });

    // Update splash rings
    for (const s of splashRings) {
      if (!s.active) continue;
      s.age += stepDt * 1.15;
      if (s.age >= 1) { s.active = false; s.mesh.visible = false; }
      else { s.mesh.scale.setScalar(THREE.MathUtils.lerp(0.8, s.maxS, s.age)); s.mat.opacity = (1 - s.age) * 0.8; }
    }

    // Playable Rides & Vehicles!
    if (rideMode === 'slide') {
      slideT += stepDt * 0.30;
      if (slideT >= 1) { rideMode = null; spawnSplash(-2.6, 3.85, 0.0, 3.5); onShowToast?.('💦 哗啦！成功冲进马赛克泳池！', 2600); setPreset('fundeck'); }
      else {
        const pt = activeSlideCurve.getPoint(slideT), ah = activeSlideCurve.getPoint(Math.min(1, slideT + 0.05));
        tgtPos.set(pt.x, pt.y + 0.55, pt.z);
        tgtYaw = Math.atan2(-(ah.x - pt.x), -(ah.z - pt.z)); tgtPitch = -0.32;
      }
    } else if (rideMode === 'dive') {
      diveT += stepDt * 0.52;
      if (diveT >= 1) { rideMode = null; onShowToast?.('💦 完美入水！已切换至海底观景舱欣赏珊瑚鱼群！', 2800); setPreset('underwater_lounge'); }
      else {
        const y = diveT < 0.65 ? THREE.MathUtils.lerp(6.4, 3.8, diveT / 0.65) + Math.sin((diveT / 0.65) * Math.PI) * 2.1 : THREE.MathUtils.lerp(3.8, -2.6, (diveT - 0.65) / 0.35);
        tgtPos.set(THREE.MathUtils.lerp(3.0, -1.6, diveT), y, THREE.MathUtils.lerp(4.4, 1.8, diveT));
        tgtYaw = 0.85; tgtPitch = diveT < 0.65 ? -0.45 : -0.85;
      }
    } else if (rideMode === 'river') {
      riverT = (riverT + stepDt * 0.09) % 1;
      const a = riverT * Math.PI * 2;
      tgtPos.set(-1.4 + Math.cos(a) * 4.2, 4.45, 0.8 + Math.sin(a) * 2.2);
    } else if (rideMode === 'speedboat') {
      const leadDol = surfaceDolphins[0].mesh.position;
      const manual = keysHeld.has('KeyW') || keysHeld.has('KeyS') || keysHeld.has('KeyA') || keysHeld.has('KeyD') || keysHeld.has('ArrowUp') || keysHeld.has('ArrowDown') || keysHeld.has('ArrowLeft') || keysHeld.has('ArrowRight');
      if (manual) { boatAuto = false; syncVehHud(); }
      let steer = 0;
      if (boatAuto) {
        const dx = leadDol.x - playerBoat.position.x, dz = leadDol.z - playerBoat.position.z;
        const desired = Math.atan2(dx, dz);
        let diff = ((desired - boatHeading + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        steer = THREE.MathUtils.clamp(diff * 1.8, -1.4, 1.4);
        boatHeading += steer * stepDt * 1.6;
        boatSpeed = THREE.MathUtils.lerp(boatSpeed, Math.hypot(dx, dz) > 8 ? 14.5 : 10.5, stepDt * 2.4);
      } else {
        if (keysHeld.has('KeyA') || keysHeld.has('ArrowLeft')) steer += 1;
        if (keysHeld.has('KeyD') || keysHeld.has('ArrowRight')) steer -= 1;
        boatHeading += steer * stepDt * 1.85;
        const targetSpd = (keysHeld.has('KeyW') || keysHeld.has('ArrowUp')) ? (keysHeld.has('Space') ? 22 : 14) : (keysHeld.has('KeyS') || keysHeld.has('ArrowDown')) ? -5 : 4;
        boatSpeed = THREE.MathUtils.lerp(boatSpeed, targetSpd, stepDt * 2.8);
      }
      playerBoat.position.x += Math.sin(boatHeading) * boatSpeed * stepDt;
      playerBoat.position.z += Math.cos(boatHeading) * boatSpeed * stepDt;
      playerBoat.position.y = 0.28 + Math.sin(elapsed * 4.5) * 0.08;
      playerBoat.rotation.set(-Math.min(0.09, boatSpeed * 0.004), boatHeading, -steer * 0.14);
      playerBoat.userData.steeringWheel.rotation.z = steer * 0.65;
      playerBoat.userData.props.forEach((p) => { p.rotation.z += stepDt * (8 + Math.abs(boatSpeed) * 2.2); });
      playerBoat.userData.wakeGroup.visible = Math.abs(boatSpeed) > 1.5;

      // Dolphin proximity celebration!
      if (dolphinCooldown > 0) dolphinCooldown = Math.max(0, dolphinCooldown - stepDt);
      const distDol = Math.hypot(leadDol.x - playerBoat.position.x, leadDol.z - playerBoat.position.z);
      if (distDol < 10.5 && dolphinCooldown <= 0) {
        dolphinVisits += 1; dolphinCooldown = 4.5;
        surfaceDolphins.forEach((sd) => { sd.jumpBoost = 3.2; });
        onPlayChime?.();
      }
      if (vehStat) vehStat.textContent = `🚤 航速 ${Math.round(Math.abs(boatSpeed) * 2.1)} 节 · 🐬 伴游海豚 ${dolphinVisits} 次（距离 ${distDol.toFixed(0)}m）`;

      // Dynamic behind-helm speedboat camera showing cockpit, windshield & bow carving waves!
      const backX = playerBoat.position.x - Math.sin(boatHeading) * 8.2;
      const backZ = playerBoat.position.z - Math.cos(boatHeading) * 8.2;
      tgtPos.set(backX, 3.6, backZ);
      tgtYaw = boatHeading + Math.PI;
      tgtPitch = -0.18;
    } else if (rideMode === 'submarine') {
      const manual = keysHeld.has('KeyW') || keysHeld.has('KeyS') || keysHeld.has('KeyA') || keysHeld.has('KeyD') || keysHeld.has('KeyE') || keysHeld.has('KeyQ');
      if (manual) { subAuto = false; syncVehHud(); }
      if (subAuto) {
        const st = elapsed * 0.16;
        const nx = Math.sin(st) * 16, nz = -19.5 + Math.cos(st) * 8.5, ny = -5.6 + Math.sin(st * 2.1) * 1.6;
        subHeading = Math.atan2(nx - submarine.position.x, nz - submarine.position.z);
        submarine.position.lerp(new THREE.Vector3(nx, ny, nz), stepDt * 2.2);
      } else {
        let spd = 0;
        if (keysHeld.has('KeyW') || keysHeld.has('ArrowUp')) spd = 6.5;
        if (keysHeld.has('KeyS') || keysHeld.has('ArrowDown')) spd = -4.2;
        if (keysHeld.has('KeyA') || keysHeld.has('ArrowLeft')) subHeading += stepDt * 1.3;
        if (keysHeld.has('KeyD') || keysHeld.has('ArrowRight')) subHeading -= stepDt * 1.3;
        submarine.position.x += Math.sin(subHeading) * spd * stepDt;
        submarine.position.z = THREE.MathUtils.clamp(submarine.position.z + Math.cos(subHeading) * spd * stepDt, -44, -8);
        if (keysHeld.has('KeyE') || keysHeld.has('Space')) submarine.position.y = Math.min(-1.5, submarine.position.y + stepDt * 3.2);
        if (keysHeld.has('KeyQ') || keysHeld.has('ShiftLeft')) submarine.position.y = Math.max(-9.2, submarine.position.y - stepDt * 3.2);
      }
      submarine.rotation.set(0, subHeading, 0);
      submarine.userData.props.forEach((p) => { p.rotation.z += stepDt * 14; });
      if (vehStat) vehStat.textContent = `🫧 下潜深度 ${Math.max(0.5, -submarine.position.y).toFixed(1)}m · 探索深海珊瑚礁与海豚群`;

      const sx = submarine.position.x - Math.sin(subHeading) * 7.8;
      const sz = submarine.position.z - Math.cos(subHeading) * 7.8;
      tgtPos.set(sx, submarine.position.y + 1.8, sz);
      tgtYaw = subHeading + Math.PI;
      tgtPitch = -0.14;
    } else if (keysHeld.size > 0) {
      const fwdX = -Math.sin(camYaw), fwdZ = -Math.cos(camYaw), rgtX = Math.cos(camYaw), rgtZ = -Math.sin(camYaw);
      let mx = 0, mz = 0;
      if (keysHeld.has('KeyW') || keysHeld.has('ArrowUp')) { mx += fwdX; mz += fwdZ; }
      if (keysHeld.has('KeyS') || keysHeld.has('ArrowDown')) { mx -= fwdX; mz -= fwdZ; }
      if (keysHeld.has('KeyA') || keysHeld.has('ArrowLeft')) { mx -= rgtX; mz -= rgtZ; }
      if (keysHeld.has('KeyD') || keysHeld.has('ArrowRight')) { mx += rgtX; mz += rgtZ; }
      const len = Math.hypot(mx, mz);
      if (len > 0) { tgtPos.x = THREE.MathUtils.clamp(tgtPos.x + (mx / len) * stepDt * 6.0, -18, 22); tgtPos.z = THREE.MathUtils.clamp(tgtPos.z + (mz / len) * stepDt * 6.0, -10, 34); }
    }

    camPos.lerp(tgtPos, Math.min(1, stepDt * 7.2));
    // Smooth shortest-angle yaw lerp to avoid spinning 360° when crossing ±PI
    let dYaw = ((tgtYaw - camYaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    camYaw += dYaw * Math.min(1, stepDt * 7.2);
    camPitch = THREE.MathUtils.lerp(camPitch, tgtPitch, Math.min(1, stepDt * 7.2));
    crCamera.position.copy(camPos); crCamera.rotation.set(camPitch, camYaw, 0, 'YXZ');
    renderer.render(crScene, crCamera);
  }

  // Event bindings
  viewBtns.forEach((b) => b.addEventListener('click', () => { setPreset(b.dataset.crView); onPlayChime?.(); }));
  btnSpeedboat?.addEventListener('click', enterSpeedboatMode);
  btnSub?.addEventListener('click', enterSubmarineMode);
  btnSlide?.addEventListener('click', () => { activeSlideCurve = RED_SLIDE_CURVE; rideMode = 'slide'; slideT = 0; syncVehHud(); onPlayChime?.(); onShowToast?.('🎢 第一视角冲下红黄双人竞速水滑梯！', 2600); });
  btnDive?.addEventListener('click', () => { rideMode = 'dive'; diveT = 0; syncVehHud(); onPlayChime?.(); onShowToast?.('🤿 助跑跃起！从双人跳水台飞跃入深蓝泳池！', 2600); });
  btnRiver?.addEventListener('click', () => { rideMode = rideMode === 'river' ? null : 'river'; syncVehHud(); onPlayChime?.(); onShowToast?.(rideMode ? '🛟 已坐上漂浮泳圈！拖拽环顾阳光甲板～' : '🛟 已离开泳圈！', 2600); });
  btnWatergun?.addEventListener('click', () => {
    waterGunOn = !waterGunOn;
    waterGun.visible = waterGunOn; sprayPts.visible = waterGunOn;
    btnWatergun.classList.toggle('active', waterGunOn);
    onPlayChime?.();
    onShowToast?.(waterGunOn ? '🔫 已拿起粉蓝大水枪，滋出清凉彩虹水花！' : '🔫 已收起水枪～', 2200);
  });
  btnSky?.addEventListener('click', () => { skyMode = skyMode === 'sunrise' ? 'day' : skyMode === 'day' ? 'sunset' : skyMode === 'sunset' ? 'night' : 'sunrise'; if (rideMode !== 'submarine') applySky(); onPlayChime?.(); });
  btnAutopilot?.addEventListener('click', () => { if (rideMode === 'speedboat') boatAuto = !boatAuto; else if (rideMode === 'submarine') subAuto = !subAuto; syncVehHud(); });
  btnBoost?.addEventListener('click', () => { if (rideMode === 'speedboat') boatSpeed = 24; else if (rideMode === 'submarine') submarine.position.y = submarine.position.y < -6.5 ? -3.0 : -8.2; });
  btnExitVeh?.addEventListener('click', () => setPreset('overview'));
  btnClose?.addEventListener('click', close);

  function onPointerDown(e) {
    if (!openFlag || e.target.closest('button, .mn-top-bar, .cr-vehicle-hud, .mn-hint-pill')) return;
    draggingLook = true; ptrDown = { x: e.clientX, y: e.clientY }; lastPtr = { x: e.clientX, y: e.clientY };
  }
  function onPointerMove(e) {
    if (!openFlag || !draggingLook) return;
    const dx = e.clientX - lastPtr.x, dy = e.clientY - lastPtr.y; lastPtr = { x: e.clientX, y: e.clientY };
    tgtYaw -= dx * 0.0045; tgtPitch = THREE.MathUtils.clamp(tgtPitch - dy * 0.004, -0.78, 0.72);
  }
  function onPointerUp(e) {
    if (!openFlag) return; draggingLook = false;
    if (e.target.closest('button, .mn-top-bar, .cr-vehicle-hud, .mn-hint-pill') || Math.hypot(e.clientX - ptrDown.x, e.clientY - ptrDown.y) > 8) return;
    const ndc = clientToNdc ? clientToNdc(e.clientX, e.clientY) : { x: (e.clientX / window.innerWidth) * 2 - 1, y: -(e.clientY / window.innerHeight) * 2 + 1 };
    pointerNdc.set(ndc.x, ndc.y); raycaster.setFromCamera(pointerNdc, crCamera);
    const hits = raycaster.intersectObjects([redSlide, yelSlide, grnSlide, divePlat, barGroup, shopGroup, shellGroup, seal, playerBoat, submarine, ...floatRings.map((r) => r.mesh)], true);
    const meta = hits.find((h) => h.object.userData?.interact)?.object.userData.interact;
    if (!meta) return;
    onPlayChime?.();
    if (meta.type === 'cruiseSlide') { activeSlideCurve = meta.slideIdx === 2 ? GREEN_SPIRAL_CURVE : meta.slideIdx === 1 ? YEL_SLIDE_CURVE : RED_SLIDE_CURVE; rideMode = 'slide'; slideT = 0; syncVehHud(); }
    else if (meta.type === 'cruiseDive') { rideMode = 'dive'; diveT = 0; syncVehHud(); }
    else if (meta.type === 'cruiseRing') { rideMode = 'river'; syncVehHud(); }
    else if (meta.type === 'pearlShell') { setPreset('pearl_bar'); }
    else if (meta.type === 'cruiseSpeedboat') { enterSpeedboatMode(); }
    else if (meta.type === 'cruiseSubmarine') { enterSubmarineMode(); }
    else if (meta.type === 'sealWave') { sealWaveBoost = 3.5; }
    onShowToast?.(meta.message, 3200);
  }
  function onKeyDown(e) { if (!openFlag) return; if (e.key === 'Escape') { if (rideMode) { setPreset('overview'); return; } close(); return; } keysHeld.add(e.code); }
  function onKeyUp(e) { keysHeld.delete(e.code); }

  overlay.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  return {
    open, close, isOpen: () => openFlag, resize, render,
    destroy: () => { close(); overlay.removeEventListener('pointerdown', onPointerDown); window.removeEventListener('pointermove', onPointerMove); window.removeEventListener('pointerup', onPointerUp); window.removeEventListener('keydown', onKeyDown); window.removeEventListener('keyup', onKeyUp); }
  };
}
