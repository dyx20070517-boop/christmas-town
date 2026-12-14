import * as THREE from 'three';
import { tagEditable, tagInteractive } from './helpers.js?v=202612071825';
import { createAOPlasterTexture, createRoundedBoxGeo } from './proModelingKit.js?v=202612080135';

/**
 * Twin-Spire Gothic Infinity Cathedral (`哥特双塔光环大教堂`)
 * Placed behind the Town Plaza (`z = -33.5`) inspired by Photo 6:
 *  - Stepped limestone Gothic facade with pointed arches, buttress piers & grand central Rose Window
 *  - Warm golden-amber architectural uplighting illuminating the lower portals & spire belfries
 *  - Symmetrical Twin Towering Open-Work Spires (`height ~ 23.5`) crowned with a luminous
 *    white Neon Infinity Ring (`∞`) looping cleanly around both upper spires!
 */

function createRoseWindowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#181e2b';
  ctx.fillRect(0, 0, 256, 256);

  const grad = ctx.createRadialGradient(128, 128, 12, 128, 128, 114);
  grad.addColorStop(0.0, '#ffeaab');
  grad.addColorStop(0.45, '#e89d4c');
  grad.addColorStop(0.85, '#4c7cb8');
  grad.addColorStop(1.0, '#222a3a');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(128, 128, 112, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#333b48';
  ctx.lineWidth = 6;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.lineTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(128, 128, 56, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(128, 128, 112, 0, Math.PI * 2);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildGothicSpire(stoneMat, warmGoldMat, haloTexture) {
  const spire = new THREE.Group();

  // Lower square buttressed tower pier
  const lower = new THREE.Mesh(createRoundedBoxGeo(2.3, 9.2, 2.3, 0.08, 1), stoneMat);
  lower.position.y = 4.6;
  lower.castShadow = true;
  spire.add(lower);

  // Warm golden illuminated lancet window slot on lower & upper front
  const lancet = new THREE.Mesh(new THREE.CapsuleGeometry(0.45, 2.4, 6, 10), warmGoldMat);
  lancet.scale.z = 0.25;
  lancet.position.set(0, 4.8, 1.16);
  spire.add(lancet);

  // Mid belfry octagon drum with glowing golden crown core inside open stone ribs
  const belfryCore = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.72, 4.2, 8), warmGoldMat);
  belfryCore.position.y = 11.4;
  spire.add(belfryCore);

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const rib = new THREE.Mesh(createRoundedBoxGeo(0.32, 4.8, 0.32, 0.04, 1), stoneMat);
    rib.position.set(Math.cos(a) * 0.92, 11.4, Math.sin(a) * 0.92);
    spire.add(rib);

    const pinnacle = new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.8, 6), stoneMat);
    pinnacle.position.set(Math.cos(a) * 1.05, 14.3, Math.sin(a) * 1.05);
    spire.add(pinnacle);
  }

  // Tall Gothic Octagonal Stone Needle Spire (`y = 13.5 .. 22.8`)
  const coneBaseGlow = new THREE.Mesh(new THREE.ConeGeometry(0.82, 4.0, 8), warmGoldMat);
  coneBaseGlow.position.y = 15.8;
  const stoneSpire = new THREE.Mesh(new THREE.ConeGeometry(0.95, 9.4, 8), stoneMat);
  stoneSpire.position.y = 18.2;
  stoneSpire.castShadow = true;
  const finial = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 8), warmGoldMat);
  finial.position.y = 23.0;
  spire.add(coneBaseGlow, stoneSpire, finial);

  if (haloTexture) {
    const upHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTexture, color: 0xffc66e, transparent: true, opacity: 0.45, depthWrite: false })
    );
    upHalo.scale.set(4.5, 6.2, 1);
    upHalo.position.set(0, 15.2, 0.6);
    spire.add(upHalo);
  }

  return spire;
}

export function createGothicInfinityCathedral(haloTexture) {
  const group = new THREE.Group();
  const stoneTex = createAOPlasterTexture('#6d7380', '#383d48', 0.34);
  const stoneMat = new THREE.MeshStandardMaterial({ map: stoneTex, roughness: 0.84 });
  const darkStoneMat = new THREE.MeshStandardMaterial({ color: 0x454a54, roughness: 0.88 });
  const warmGoldMat = new THREE.MeshStandardMaterial({
    color: 0xffd588,
    emissive: 0xffae3d,
    emissiveIntensity: 1.55,
    roughness: 0.35
  });

  // 1. Stepped Stone Plinth + Grand Cathedral Nave Body
  const plinth = new THREE.Mesh(createRoundedBoxGeo(11.6, 0.55, 10.6, 0.08, 1), darkStoneMat);
  plinth.position.set(0, 0.28, 0);
  plinth.receiveShadow = true;
  const nave = new THREE.Mesh(createRoundedBoxGeo(9.4, 10.2, 9.0, 0.12, 2), stoneMat);
  nave.position.set(0, 5.4, -0.4);
  nave.castShadow = true;
  const naveRoof = new THREE.Mesh(new THREE.ConeGeometry(5.6, 4.4, 4), darkStoneMat);
  naveRoof.rotation.y = Math.PI / 4;
  naveRoof.scale.set(1.0, 1.0, 1.45);
  naveRoof.position.set(0, 12.6, -0.6);
  group.add(plinth, nave, naveRoof);

  // Side Wings & Slender Central Crossing Spirelet
  [-4.9, 4.9].forEach((wx) => {
    const wing = new THREE.Mesh(createRoundedBoxGeo(1.8, 6.4, 6.8, 0.08, 1), stoneMat);
    wing.position.set(wx, 3.5, -0.5);
    group.add(wing);
  });
  const centerNeedle = new THREE.Mesh(new THREE.ConeGeometry(0.42, 4.8, 8), darkStoneMat);
  centerNeedle.position.set(0, 15.8, -0.8);
  group.add(centerNeedle);

  // 2. Triple Warm-Uplit Pointed Portal Arches + Central Triangular Gable + Rose Window
  [-2.2, 0, 2.2].forEach((px, idx) => {
    const w = idx === 1 ? 1.55 : 0.95;
    const h = idx === 1 ? 3.2 : 2.5;
    const portal = new THREE.Mesh(new THREE.CapsuleGeometry(w * 0.48, h * 0.52, 6, 12), warmGoldMat);
    portal.scale.z = 0.28;
    portal.position.set(px, 0.6 + h * 0.5, 4.18);
    group.add(portal);
  });

  const centralGable = new THREE.Mesh(new THREE.ConeGeometry(2.4, 3.8, 3), stoneMat);
  centralGable.rotation.y = Math.PI;
  centralGable.scale.z = 0.32;
  centralGable.position.set(0, 12.0, 4.15);
  group.add(centralGable);

  const roseTex = createRoseWindowTexture();
  const roseWin = new THREE.Mesh(
    new THREE.CircleGeometry(1.18, 24),
    new THREE.MeshStandardMaterial({ map: roseTex, emissive: 0xffc470, emissiveMap: roseTex, emissiveIntensity: 1.25 })
  );
  roseWin.position.set(0, 6.9, 4.16);
  group.add(roseWin);

  // Warm golden uplight glow sprites on facade portals matching Photo 6
  if (haloTexture) {
    [-2.4, 0, 2.4].forEach((lx) => {
      const sp = new THREE.Sprite(
        new THREE.SpriteMaterial({ map: haloTexture, color: 0xffb84d, transparent: true, opacity: 0.44, depthWrite: false })
      );
      sp.scale.set(4.6, 5.2, 1);
      sp.position.set(lx, 2.4, 4.6);
      group.add(sp);
    });
  }

  // 3. Symmetrical Twin Towering Open-Work Gothic Spires (`x = ±3.1`)
  [-3.1, 3.1].forEach((tx) => {
    const spire = buildGothicSpire(stoneMat, warmGoldMat, haloTexture);
    spire.position.set(tx, 0.45, 3.15);
    group.add(spire);
  });

  // 4. Luminous White Neon Infinity Loop (`∞`) Wrapping Cleanly Around Both Upper Spires!
  const infPoints = [];
  const N = 96;
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    const ix = 4.75 * Math.cos(t);
    const iz = 3.15 + 1.65 * Math.sin(2 * t);
    const iy = 18.25 + 0.35 * Math.sin(t);
    infPoints.push(new THREE.Vector3(ix, iy, iz));
  }
  const infCurve = new THREE.CatmullRomCurve3(infPoints, true);
  const infRing = new THREE.Mesh(
    new THREE.TubeGeometry(infCurve, 110, 0.145, 10, true),
    new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xffffff,
      emissiveIntensity: 3.0,
      roughness: 0.1
    })
  );
  group.add(infRing);

  // Position majestically behind the Town Square & Row 2 buildings
  group.position.set(0, 0.1, -33.5);

  tagEditable(group, '⛪ 哥特双塔光环大教堂');
  tagInteractive(group, {
    type: 'decorToast',
    message: '⛪ 哥特双塔光环大教堂：暖金射灯映照玫瑰花窗与对称双尖塔，塔顶悬浮着纯白发光的「∞」无限光环！'
  });

  return group;
}
