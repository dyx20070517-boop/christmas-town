import * as THREE from 'three';
import { createCandyStripeTexture } from '../textures.js';
import { createFairyPineTree } from './helpers.js';

/**
 * Rebuilt 5-Car Whimsical Christmas Express Train faithfully matching Image 2:
 *  Car 0: Vintage Burgundy & Mint Steam Locomotive (flared brass smokestack + fluffy steam cloud + glowing cab window)
 *  Car 1: Wooden Flatbed Car carrying a Decorated Christmas Tree & Wrapped Gifts
 *  Car 2: Striped Coral-Cream Cupcake Car (swirled white frosting, rainbow sprinkles, glossy red cherry & cookie!)
 *  Car 3: Cheerful Santa-Hat Gingerbread Man (striped red scarf, 3 blue buttons, raised arms) on Golden-Wheeled Flatbed
 *  Car 4: Red Apple Cottage Caboose (green frosted drip top, stem, tiny chimney, arched wreath door, windows & fairy lights!)
 *
 * Each car faces local +Z forward so `car.lookAt(nextPoint)` aligns cleanly along the 3D spiral track.
 */
export function createChristmasExpressTrain(scale = 0.56) {
  const candyTex = createCandyStripeTexture('#d42c36', '#fffaf2');
  const cupcakeStripeTex = createCandyStripeTexture('#e36b5b', '#fcecd2');
  const candyMat = new THREE.MeshStandardMaterial({ map: candyTex, roughness: 0.3 });
  const cupcakeWrapperMat = new THREE.MeshStandardMaterial({ map: cupcakeStripeTex, roughness: 0.55 });
  const burgundyMat = new THREE.MeshStandardMaterial({ color: 0x7c2228, roughness: 0.55 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x6b3e22, roughness: 0.68 });
  const mintTrimMat = new THREE.MeshStandardMaterial({ color: 0x69b594, roughness: 0.48 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xffd564, metalness: 0.78, roughness: 0.24 });
  const creamMat = new THREE.MeshStandardMaterial({ color: 0xfff8ec, roughness: 0.42 });
  const crimsonMat = new THREE.MeshStandardMaterial({ color: 0xd42832, roughness: 0.36 });
  const appleGreenMat = new THREE.MeshStandardMaterial({ color: 0x4ca358, roughness: 0.35 });
  const cookieMat = new THREE.MeshStandardMaterial({ color: 0xc9803e, roughness: 0.72 });
  const blueBtnMat = new THREE.MeshStandardMaterial({ color: 0x3f95d9, roughness: 0.35 });

  function makeWheel(r, mat = goldMat) {
    const w = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.06, 16), mat);
    tire.rotation.z = Math.PI / 2;
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.35, r * 0.35, 0.08, 10), darkWoodMat);
    hub.rotation.z = Math.PI / 2;
    w.add(tire, hub);
    return w;
  }

  const cars = [];

  // =========================================================================
  // CAR 0: VINTAGE BURGUNDY & MINT STEAM LOCOMOTIVE (with puffy white steam cloud!)
  // =========================================================================
  {
    const loco = new THREE.Group();

    const chassis = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.12, 1.44), darkWoodMat);
    chassis.position.set(0, 0.22, 0);
    const mintTrim = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.06, 1.46), mintTrimMat);
    mintTrim.position.set(0, 0.29, 0);
    const cowcatcher = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.3, 4), goldMat);
    cowcatcher.rotation.x = Math.PI / 2;
    cowcatcher.rotation.y = Math.PI / 4;
    cowcatcher.position.set(0, 0.16, 0.82);
    loco.add(chassis, mintTrim, cowcatcher);

    // Burgundy wood-paneled boiler + brass bands + headlamp
    const boiler = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.78, 16), burgundyMat);
    boiler.rotation.x = Math.PI / 2;
    boiler.position.set(0, 0.52, 0.28);
    loco.add(boiler);
    [0.05, 0.36, 0.64].forEach((bz) => {
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.018, 8, 18), goldMat);
      band.position.set(0, 0.52, bz);
      loco.add(band);
    });
    const headlamp = new THREE.Mesh(
      new THREE.SphereGeometry(0.095, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xfff0b0, emissive: 0xffc84a, emissiveIntensity: 2.2 })
    );
    headlamp.position.set(0, 0.52, 0.7);
    loco.add(headlamp);

    // Flared brass smokestack + twin mint/gold steam domes + fluffy white steam puffs!
    const stack = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.075, 0.38, 14), burgundyMat);
    stack.position.set(0, 0.88, 0.48);
    const stackRim = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.135, 0.07, 14), goldMat);
    stackRim.position.set(0, 1.07, 0.48);
    const dome1 = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.18, 10), mintTrimMat);
    dome1.position.set(0, 0.82, 0.2);
    const domeCap = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 8), goldMat);
    domeCap.position.set(0, 0.91, 0.2);
    loco.add(stack, stackRim, dome1, domeCap);

    // Fluffy white steam puffs trailing back from the smokestack (Image 2!)
    const steamMat = new THREE.MeshStandardMaterial({ color: 0xfffaf2, roughness: 0.92, transparent: true, opacity: 0.9 });
    [
      [0, 1.24, 0.44, 0.12],
      [0, 1.38, 0.24, 0.16],
      [0, 1.48, 0.0, 0.2],
      [0, 1.54, -0.28, 0.22]
    ].forEach(([sx, sy, sz, sr]) => {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(sr, 10, 8), steamMat);
      puff.position.set(sx, sy, sz);
      loco.add(puff);
    });

    // Burgundy & mint cab with warm glowing 4-pane square window!
    const cab = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.68, 0.58), burgundyMat);
    cab.position.set(0, 0.66, -0.34);
    const cabRoof = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 0.68), mintTrimMat);
    cabRoof.position.set(0, 1.04, -0.34);
    const cabWinMat = new THREE.MeshStandardMaterial({
      color: 0xfff0be,
      emissive: 0xffc65c,
      emissiveIntensity: 1.4
    });
    [-0.315, 0.315].forEach((wx) => {
      const win = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.34, 0.34), cabWinMat);
      win.position.set(wx, 0.72, -0.34);
      loco.add(win);
    });
    loco.add(cab, cabRoof);

    // Wheels & connecting rod
    [-0.31, 0.31].forEach((wx) => {
      [0.44, 0.14, -0.22, -0.5].forEach((wz, idx) => {
        const w = makeWheel(idx >= 2 ? 0.2 : 0.13, goldMat);
        w.position.set(wx, idx >= 2 ? 0.2 : 0.14, wz);
        loco.add(w);
      });
    });

    loco.scale.setScalar(scale);
    cars.push(loco);
  }

  // =========================================================================
  // CAR 1: CHRISTMAS TREE & WRAPPED GIFTS WOODEN FLATBED CAR (Image 2!)
  // =========================================================================
  {
    const car = new THREE.Group();
    const bed = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.22, 0.92), darkWoodMat);
    bed.position.set(0, 0.28, 0);
    const miniTree = createFairyPineTree({ height: 1.25, radius: 0.44, layers: 4, decorated: true });
    miniTree.position.set(0, 0.39, 0.02);
    // Cute red & blue ribbon-tied gift boxes tucked beside the tree trunk!
    const gRed = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.2, 0.22), crimsonMat);
    gRed.position.set(-0.18, 0.49, 0.26);
    const gBlue = new THREE.Mesh(
      new THREE.BoxGeometry(0.22, 0.24, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x3b6cb5, roughness: 0.45 })
    );
    gBlue.position.set(0.18, 0.51, -0.24);
    car.add(bed, miniTree, gRed, gBlue);

    [-0.3, 0.3].forEach((wx) => {
      [0.28, -0.28].forEach((wz) => {
        const w = makeWheel(0.14, goldMat);
        w.position.set(wx, 0.14, wz);
        car.add(w);
      });
    });
    car.scale.setScalar(scale);
    cars.push(car);
  }

  // =========================================================================
  // CAR 2: STRIPED CUPCAKE CAR WITH SWIRLED FROSTING, SPRINKLES, CHERRY & COOKIE!
  // =========================================================================
  {
    const car = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.1, 0.96), darkWoodMat);
    base.position.set(0, 0.2, 0);
    const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.3, 0.48, 18), cupcakeWrapperMat);
    cup.position.set(0, 0.48, 0);
    const cakeRim = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.065, 8, 18), cookieMat);
    cakeRim.rotation.x = Math.PI / 2;
    cakeRim.position.set(0, 0.72, 0);

    // Swirled tall whipped-cream frosting dome
    const frost1 = new THREE.Mesh(new THREE.SphereGeometry(0.4, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), creamMat);
    frost1.scale.set(1, 0.95, 1);
    frost1.position.set(0, 0.72, 0);
    const frost2 = new THREE.Mesh(new THREE.SphereGeometry(0.28, 14, 10), creamMat);
    frost2.position.set(0, 0.98, 0);
    const frost3 = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.22, 12), creamMat);
    frost3.position.set(0, 1.18, 0);

    // Glossy red cherry with curved stem on top + round chocolate-chip cookie tucked in side!
    const cherry = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 12), crimsonMat);
    cherry.position.set(0, 1.32, 0);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.18, 6), darkWoodMat);
    stem.position.set(0.03, 1.46, 0);
    stem.rotation.z = -0.35;
    const sideCookie = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 14), cookieMat);
    sideCookie.rotation.z = Math.PI / 2 - 0.35;
    sideCookie.position.set(0.28, 1.08, -0.14);

    // Colorful sprinkles dotted over the white frosting
    const sprinkleColors = [0xe84855, 0x3b9eff, 0xffcc33, 0x44c772];
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const sy = 0.84 + (i % 3) * 0.1;
      const sr = 0.34 - (i % 3) * 0.06;
      const sp = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.016, 0.04, 4, 6),
        new THREE.MeshStandardMaterial({ color: sprinkleColors[i % sprinkleColors.length] })
      );
      sp.position.set(Math.cos(a) * sr, sy, Math.sin(a) * sr);
      sp.rotation.set(a, a * 0.5, 0.6);
      car.add(sp);
    }

    car.add(base, cup, cakeRim, frost1, frost2, frost3, cherry, stem, sideCookie);

    [-0.3, 0.3].forEach((wx) => {
      [0.3, -0.3].forEach((wz) => {
        const w = makeWheel(0.13, darkWoodMat);
        w.position.set(wx, 0.13, wz);
        car.add(w);
      });
    });
    car.scale.setScalar(scale);
    cars.push(car);
  }

  // =========================================================================
  // CAR 3: SANTA-HAT GINGERBREAD MAN ON GOLDEN-WHEELED FLATBED (Image 2!)
  // =========================================================================
  {
    const car = new THREE.Group();
    const board = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.09, 0.96), darkWoodMat);
    board.position.set(0, 0.2, 0);
    const boardRim = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.04, 1.0), goldMat);
    boardRim.position.set(0, 0.25, 0);
    car.add(board, boardRim);

    // Cheerful Gingerbread Man with Santa hat, red striped scarf, 3 blue buttons & raised arms!
    const gb = new THREE.Group();
    gb.position.set(0, 0.28, 0);
    // Face sideways (+X / -X visible nicely from outside the tree!)
    const gbHead = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 14), cookieMat);
    gbHead.scale.set(0.65, 1.0, 1.05);
    gbHead.position.set(0, 0.86, 0);
    const gbTorso = new THREE.Mesh(new THREE.CapsuleGeometry(0.18, 0.24, 8, 14), cookieMat);
    gbTorso.scale.set(0.62, 1.0, 1.08);
    gbTorso.position.set(0, 0.48, 0);
    // Santa hat on gingerbread head
    const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.048, 8, 16), creamMat);
    hatBrim.rotation.x = Math.PI / 2;
    hatBrim.position.set(0, 1.04, 0);
    const hatTop = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.34, 12), crimsonMat);
    hatTop.position.set(0, 1.2, -0.04);
    hatTop.rotation.x = -0.28;
    const hatPom = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 8), creamMat);
    hatPom.position.set(0, 1.34, -0.14);
    // Red striped scarf
    const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.052, 8, 14), candyMat);
    scarf.rotation.x = Math.PI / 2;
    scarf.position.set(0, 0.66, 0);
    // 3 bright blue belly buttons (on both sides so visible from any angle!)
    [-0.125, 0.125].forEach((bx) => {
      [0.54, 0.44, 0.34].forEach((by) => {
        const btn = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), blueBtnMat);
        btn.position.set(bx, by, 0);
        gb.add(btn);
      });
    });
    // Raised arms & splayed legs
    [-1, 1].forEach((side) => {
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.24, 6, 10), cookieMat);
      arm.position.set(0, 0.68, side * 0.28);
      arm.rotation.x = side * 0.78;
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.085, 0.22, 6, 10), cookieMat);
      leg.position.set(0, 0.16, side * 0.16);
      leg.rotation.x = side * -0.25;
      gb.add(arm, leg);
    });
    gb.add(gbHead, gbTorso, hatBrim, hatTop, hatPom, scarf);
    car.add(gb);

    // Golden globe wheels like Image 2!
    [-0.24, 0.24].forEach((wx) => {
      [0.3, -0.3].forEach((wz) => {
        const w = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), goldMat);
        w.position.set(wx, 0.11, wz);
        car.add(w);
      });
    });
    car.scale.setScalar(scale);
    cars.push(car);
  }

  // =========================================================================
  // CAR 4: RED APPLE COTTAGE CABOOSE (Green Frosting Top, Arched Wreath Door & Windows!)
  // =========================================================================
  {
    const car = new THREE.Group();
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.1, 1.02), darkWoodMat);
    base.position.set(0, 0.2, 0);
    car.add(base);

    // Plump glossy red apple house body
    const appleBody = new THREE.Mesh(new THREE.SphereGeometry(0.48, 20, 16), crimsonMat);
    appleBody.scale.set(0.95, 0.92, 1.12);
    appleBody.position.set(0, 0.68, 0);
    // Green frosted icing cap on top of the apple!
    const greenCap = new THREE.Mesh(
      new THREE.SphereGeometry(0.49, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.38),
      appleGreenMat
    );
    greenCap.scale.set(0.96, 0.88, 1.13);
    greenCap.position.set(0, 0.72, 0);
    // Apple stem + tiny green chimney
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.045, 0.26, 8), darkWoodMat);
    stem.position.set(0, 1.18, 0.04);
    stem.rotation.x = 0.2;
    const tinyChim = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.18, 0.11), mintTrimMat);
    tinyChim.position.set(0, 1.12, -0.22);

    // Arched wooden door + mini wreath + twin glowing arched windows on both sides of the apple!
    const winMat = new THREE.MeshStandardMaterial({ color: 0xfff2c2, emissive: 0xffc858, emissiveIntensity: 1.5 });
    [-0.45, 0.45].forEach((sx) => {
      const door = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.24), darkWoodMat);
      door.position.set(sx, 0.46, 0);
      const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.02, 6, 12), appleGreenMat);
      wreath.rotation.y = Math.PI / 2;
      wreath.position.set(sx + Math.sign(sx) * 0.04, 0.54, 0);
      [-0.28, 0.28].forEach((wz) => {
        const win = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.18, 0.16), winMat);
        win.position.set(sx * 0.96, 0.64, wz);
        car.add(win);
      });
      car.add(door, wreath);
    });

    car.add(appleBody, greenCap, stem, tinyChim);

    [-0.24, 0.24].forEach((wx) => {
      [0.32, -0.32].forEach((wz) => {
        const w = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), goldMat);
        w.position.set(wx, 0.11, wz);
        car.add(w);
      });
    });
    car.scale.setScalar(scale);
    cars.push(car);
  }

  // Add iron coupler hitches on each car
  const hitchMat = new THREE.MeshStandardMaterial({ color: 0x3b3332, metalness: 0.72, roughness: 0.36 });
  cars.forEach((car, idx) => {
    if (idx > 0) {
      const frontHitch = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.22, 8), hitchMat);
      frontHitch.rotation.x = Math.PI / 2;
      frontHitch.position.set(0, 0.2, 0.56);
      car.add(frontHitch);
    }
    if (idx < cars.length - 1) {
      const rearHitch = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.22, 8), hitchMat);
      rearHitch.rotation.x = Math.PI / 2;
      rearHitch.position.set(0, 0.2, -0.56);
      car.add(rearHitch);
    }
  });

  return cars;
}
