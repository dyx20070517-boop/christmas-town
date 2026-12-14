/**
 * Interactive "Christmas Town Silhouette Umbrella" Art Overlay
 * - Triggered by double-clicking the Giant Central Christmas Tree in the Town.
 * - Faithfully captures the cobalt-blue dome + crescent moon + pitch-black skyline silhouette
 *   + cobalt-blue J-hook handle + glowing miniature window lights aesthetic.
 * - Double-clicking the umbrella transforms the Christmas Town's glowing window & tree lights
 *   into cascading luminous falling snow with silky vertical light trails!
 */
export function createUmbrellaSnowOverlay({ onPlayChime, onShowToast } = {}) {
  const overlay = document.getElementById('umbrella-snow-overlay');
  const canvas = document.getElementById('umbrella-snow-canvas');
  const statusEl = document.getElementById('umbrella-snow-status');
  const closeBtn = document.getElementById('btn-umbrella-close');

  if (!overlay || !canvas) {
    return {
      open: () => {},
      close: () => {},
      isOpen: () => false
    };
  }

  const ctx = canvas.getContext('2d');
  let openFlag = false;
  let snowMode = false;
  let rafId = 0;
  let lastTs = 0;
  let elapsed = 0;
  let width = window.innerWidth;
  let height = window.innerHeight;
  let dpr = 1;

  // Deterministic PRNG so lights always align crisply inside silhouettes
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  // Build normalized Christmas Town light coordinates (nx in [-0.94, 0.94], ny in [-0.55, +0.26] relative to (cx, cy) scaled by R)
  // Negative ny = higher above baseline cy.
  function createTownLightSeeds() {
    const rng = mulberry32(20261225);
    const list = [];
    const palette = ['#fff8de', '#ffe8a3', '#ffd275'];

    const pushLight = (nx, ny, radius = 2.0, kind = 'window') => {
      list.push({
        nx,
        ny,
        r: radius,
        kind,
        color: palette[Math.floor(rng() * palette.length)],
        phase: rng() * Math.PI * 2,
        speed: 1.4 + rng() * 2.2
      });
    };

    const addWindowGrid = (x0, x1, yTop, yBot, cols, rows, r = 1.9) => {
      for (let row = 0; row < rows; row++) {
        const ny = rows === 1 ? (yTop + yBot) * 0.5 : yTop + ((yBot - yTop) * row) / (rows - 1);
        for (let col = 0; col < cols; col++) {
          if (rng() < 0.14) continue; // natural lived-in variation
          const nx = cols === 1 ? (x0 + x1) * 0.5 : x0 + ((x1 - x0) * col) / (cols - 1);
          pushLight(nx + (rng() - 0.5) * 0.008, ny, r, 'window');
        }
      }
    };

    // 1. Nordic Hillside Cottages (nx: -0.90 .. -0.74)
    addWindowGrid(-0.88, -0.77, -0.10, 0.14, 3, 5, 1.8);
    pushLight(-0.83, -0.17, 2.1, 'window');

    // 2. Cozy Cabin with chimney gable (nx: -0.73 .. -0.55)
    addWindowGrid(-0.71, -0.57, -0.16, 0.16, 4, 6, 2.0);
    pushLight(-0.64, -0.24, 2.4, 'window');

    // 3. Vintage Carousel scalloped canopy & rim bulbs (nx: -0.53 .. -0.35)
    for (let i = 0; i <= 7; i++) {
      const nx = -0.52 + (0.16 * i) / 7;
      pushLight(nx, -0.19, 2.1, 'carousel');
    }
    addWindowGrid(-0.51, -0.37, -0.12, 0.14, 4, 4, 1.9);

    // 4. Semperoper / Baroque European domed hall (nx: -0.33 .. -0.15)
    addWindowGrid(-0.31, -0.17, -0.16, 0.15, 4, 5, 1.9);
    for (let i = -1; i <= 1; i++) {
      pushLight(-0.24 + i * 0.032, -0.24, 2.0, 'window');
    }

    // 5. GIANT CENTRAL CHRISTMAS TREE (nx: -0.13 .. +0.15, rising up to ny = -0.56!)
    // Glowing star at the apex
    pushLight(0.01, -0.57, 3.3, 'treeStar');
    // Spiral garlands & festive baubles down the evergreen tiers
    const treeTiers = [
      { ny: -0.47, halfW: 0.025, count: 3 },
      { ny: -0.39, halfW: 0.048, count: 5 },
      { ny: -0.31, halfW: 0.072, count: 6 },
      { ny: -0.22, halfW: 0.095, count: 8 },
      { ny: -0.13, halfW: 0.115, count: 9 },
      { ny: -0.04, halfW: 0.128, count: 9 },
      { ny: 0.05, halfW: 0.132, count: 8 },
      { ny: 0.14, halfW: 0.118, count: 6 }
    ];
    for (const tier of treeTiers) {
      for (let k = 0; k < tier.count; k++) {
        const u = tier.count === 1 ? 0 : (k / (tier.count - 1)) * 2 - 1;
        const nx = 0.01 + u * tier.halfW + (rng() - 0.5) * 0.012;
        const ny = tier.ny + (rng() - 0.5) * 0.026;
        pushLight(nx, ny, 2.25, 'tree');
      }
    }

    // 6. Fairy-Tale Gingerbread House & European gables (nx: +0.17 .. +0.50)
    addWindowGrid(0.19, 0.34, -0.14, 0.15, 4, 5, 2.0);
    pushLight(0.265, -0.21, 2.2, 'window');
    addWindowGrid(0.36, 0.49, -0.18, 0.16, 4, 6, 1.9);

    // 7. Tall Gothic Clock Tower Church (nx: +0.52 .. +0.78, spire up to ny = -0.60!)
    // Clock dial interior glow marker at (0.64, -0.34) plus spire & hall windows
    addWindowGrid(0.54, 0.74, -0.24, 0.16, 5, 7, 1.95);
    pushLight(0.64, -0.45, 2.2, 'window');
    pushLight(0.64, -0.52, 2.0, 'window');

    // 8. Far-right Nordic cottages & pines (nx: +0.78 .. +0.92)
    addWindowGrid(0.79, 0.90, -0.08, 0.14, 3, 4, 1.8);

    // Subtle deep ground streetlamps below the main row
    for (let i = 0; i < 42; i++) {
      const nx = -0.88 + (i / 41) * 1.76 + (rng() - 0.5) * 0.02;
      const ny = 0.17 + rng() * 0.12;
      pushLight(nx, ny, 1.55 + rng() * 0.8, 'street');
    }

    return list;
  }

  const lightSeeds = createTownLightSeeds();

  // Falling luminous snow particles (active when snowMode === true)
  const snowParticles = [];
  const ambientDrops = [];
  const prng = mulberry32(991224);

  function spawnSnowFlake(p, fromTopBias = false) {
    const src = lightSeeds[Math.floor(Math.random() * lightSeeds.length)];
    p.nx = src.nx + (Math.random() - 0.5) * 0.032;
    p.startNy = src.ny;
    p.ny = fromTopBias ? src.ny + Math.random() * 0.95 : src.ny;
    p.vy = 0.16 + Math.random() * 0.24; // normalized R-units / sec
    p.trailLen = 0.28 + Math.random() * 0.46; // long silky vertical streak in R-units
    p.driftAmp = 0.012 + Math.random() * 0.024;
    p.driftFreq = 1.1 + Math.random() * 1.6;
    p.phase = Math.random() * Math.PI * 2;
    p.size = 1.6 + Math.random() * 2.5;
    p.isStar = Math.random() < 0.22;
    p.color = src.color;
    p.alpha = 0.68 + Math.random() * 0.32;
  }

  for (let i = 0; i < 340; i++) {
    const p = {};
    spawnSnowFlake(p, true);
    snowParticles.push(p);
  }

  // Subtle quiescent shimmering dust streaks (always visible delicately below skyline even before double-click, matching reference aesthetic)
  for (let i = 0; i < 110; i++) {
    const src = lightSeeds[Math.floor(prng() * lightSeeds.length)];
    ambientDrops.push({
      nx: src.nx,
      ny: src.ny + 0.04 + prng() * 0.55,
      len: 0.12 + prng() * 0.26,
      phase: prng() * Math.PI * 2,
      size: 1.0 + prng() * 1.1,
      color: src.color
    });
  }

  // Orbiting glowing, twinkling golden halo particles surrounding the entire umbrella!
  const goldPalette = ['#fff7cc', '#ffe57f', '#ffd046', '#ffbd2e'];
  const goldenAuraParticles = [];
  for (let i = 0; i < 84; i++) {
    const dir = i % 2 === 0 ? 1 : -1;
    goldenAuraParticles.push({
      angle: (i / 84) * Math.PI * 2 + (prng() - 0.5) * 0.14,
      angularVel: dir * (0.08 + prng() * 0.14),
      rxNorm: 1.04 + prng() * 0.28,
      ryNorm: 0.98 + prng() * 0.30,
      bobAmp: 0.015 + prng() * 0.032,
      bobFreq: 1.2 + prng() * 2.0,
      size: 1.6 + prng() * 2.6,
      flashSpeed: 2.2 + prng() * 3.2,
      flashPhase: prng() * Math.PI * 2,
      color: goldPalette[Math.floor(prng() * goldPalette.length)]
    });
  }

  function resize() {
    width = Math.max(320, window.innerWidth);
    height = Math.max(320, window.innerHeight);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function getMetrics() {
    const cx = width * 0.5;
    const cy = height * 0.44;
    const R = Math.min(width * 0.41, height * 0.295);
    return { cx, cy, R };
  }

  function drawFivePointStar(x, y, outerR, innerR, fillStyle) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + (i * Math.PI) / 5;
      const rad = i % 2 === 0 ? outerR : innerR;
      const px = x + Math.cos(ang) * rad;
      const py = y + Math.sin(ang) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = fillStyle;
    ctx.fill();
  }

  function drawSnowCrystal(x, y, r, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.15;
    for (let i = 0; i < 3; i++) {
      const a = (i * Math.PI) / 3 + elapsed * 0.4;
      const dx = Math.cos(a) * r;
      const dy = Math.sin(a) * r;
      ctx.beginPath();
      ctx.moveTo(x - dx, y - dy);
      ctx.lineTo(x + dx, y + dy);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(x, y, r * 0.42, 0, Math.PI * 2);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();
  }

  function drawSkylineSilhouette(cx, cy, R) {
    const px = (nx) => cx + nx * R;
    const py = (ny) => cy + ny * R;
    const baseY = py(0.32);

    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.moveTo(px(-1.04), baseY);

    // Far-left evergreen silhouettes
    ctx.lineTo(px(-1.02), py(-0.08));
    ctx.lineTo(px(-0.97), py(-0.18));
    ctx.lineTo(px(-0.92), py(-0.06));
    ctx.lineTo(px(-0.91), py(-0.24));
    ctx.lineTo(px(-0.87), py(-0.12));

    // 1. Nordic Cottages
    ctx.lineTo(px(-0.87), py(-0.14));
    ctx.lineTo(px(-0.82), py(-0.23));
    ctx.lineTo(px(-0.76), py(-0.14));
    ctx.lineTo(px(-0.74), py(-0.12));

    // 2. Cozy Cabin with chimney
    ctx.lineTo(px(-0.74), py(-0.21));
    ctx.lineTo(px(-0.69), py(-0.21));
    ctx.lineTo(px(-0.69), py(-0.29)); // Chimney
    ctx.lineTo(px(-0.66), py(-0.29));
    ctx.lineTo(px(-0.66), py(-0.23));
    ctx.lineTo(px(-0.61), py(-0.32)); // Steep Cabin gable
    ctx.lineTo(px(-0.55), py(-0.19));

    // 3. Vintage Carousel scalloped dome & finial
    ctx.lineTo(px(-0.53), py(-0.21));
    ctx.quadraticCurveTo(px(-0.48), py(-0.30), px(-0.44), py(-0.35));
    ctx.lineTo(px(-0.44), py(-0.39)); // Carousel spire
    ctx.lineTo(px(-0.43), py(-0.35));
    ctx.quadraticCurveTo(px(-0.39), py(-0.30), px(-0.35), py(-0.21));

    // 4. Semperoper Baroque Dome & Gallery
    ctx.lineTo(px(-0.33), py(-0.20));
    ctx.lineTo(px(-0.31), py(-0.24));
    ctx.quadraticCurveTo(px(-0.24), py(-0.37), px(-0.17), py(-0.24));
    ctx.lineTo(px(-0.15), py(-0.18));

    // 5. GIANT CENTRAL CHRISTMAS TREE (distinctive multi-tier jagged conifer silhouette!)
    const tx = 0.01;
    ctx.lineTo(px(tx - 0.14), py(0.05));
    ctx.lineTo(px(tx - 0.10), py(-0.04));
    ctx.lineTo(px(tx - 0.13), py(-0.05));
    ctx.lineTo(px(tx - 0.08), py(-0.15));
    ctx.lineTo(px(tx - 0.11), py(-0.16));
    ctx.lineTo(px(tx - 0.06), py(-0.27));
    ctx.lineTo(px(tx - 0.09), py(-0.28));
    ctx.lineTo(px(tx - 0.04), py(-0.38));
    ctx.lineTo(px(tx - 0.06), py(-0.39));
    ctx.lineTo(px(tx - 0.02), py(-0.48));
    ctx.lineTo(px(tx), py(-0.56)); // Tree Apex
    ctx.lineTo(px(tx + 0.02), py(-0.48));
    ctx.lineTo(px(tx + 0.06), py(-0.39));
    ctx.lineTo(px(tx + 0.04), py(-0.38));
    ctx.lineTo(px(tx + 0.09), py(-0.28));
    ctx.lineTo(px(tx + 0.06), py(-0.27));
    ctx.lineTo(px(tx + 0.11), py(-0.16));
    ctx.lineTo(px(tx + 0.08), py(-0.15));
    ctx.lineTo(px(tx + 0.13), py(-0.05));
    ctx.lineTo(px(tx + 0.10), py(-0.04));
    ctx.lineTo(px(tx + 0.14), py(0.05));
    ctx.lineTo(px(0.16), py(-0.12));

    // 6. Fairy-Tale Gingerbread House + European Gables
    ctx.lineTo(px(0.18), py(-0.19));
    ctx.lineTo(px(0.265), py(-0.29)); // Gingerbread peak
    ctx.lineTo(px(0.35), py(-0.19));
    ctx.lineTo(px(0.37), py(-0.24));
    ctx.lineTo(px(0.42), py(-0.31)); // Stepped European turret
    ctx.lineTo(px(0.47), py(-0.24));
    ctx.lineTo(px(0.51), py(-0.22));

    // 7. TALL GOTHIC CLOCK TOWER CHURCH (prominent landmark matching reference clock tower!)
    ctx.lineTo(px(0.54), py(-0.26));
    ctx.lineTo(px(0.57), py(-0.26));
    ctx.lineTo(px(0.57), py(-0.39)); // Belfry block
    ctx.lineTo(px(0.60), py(-0.42));
    ctx.lineTo(px(0.64), py(-0.62)); // Tall spire peak
    ctx.lineTo(px(0.68), py(-0.42));
    ctx.lineTo(px(0.71), py(-0.39));
    ctx.lineTo(px(0.71), py(-0.25));
    ctx.lineTo(px(0.76), py(-0.25));

    // 8. Far-right cottages & pine silhouettes
    ctx.lineTo(px(0.79), py(-0.14));
    ctx.lineTo(px(0.84), py(-0.22));
    ctx.lineTo(px(0.89), py(-0.13));
    ctx.lineTo(px(0.92), py(-0.25));
    ctx.lineTo(px(0.96), py(-0.12));
    ctx.lineTo(px(1.04), baseY);

    ctx.closePath();
    ctx.fill();
  }

  function renderFrame(ts) {
    if (!openFlag) return;
    rafId = requestAnimationFrame(renderFrame);

    const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
    lastTs = ts;
    elapsed += dt;

    // 1. Pure pitch-black backdrop
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, width, height);

    const { cx, cy, R } = getMetrics();
    const px = (nx) => cx + nx * R;
    const py = (ny) => cy + ny * R;

    // 2. Cobalt-blue semicircular umbrella dome (clipped cleanly to dome boundary)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, Math.PI, 0, false);
    ctx.lineTo(cx + R, cy + R * 0.16);
    ctx.lineTo(cx - R, cy + R * 0.16);
    ctx.closePath();
    ctx.clip();

    const domeGrad = ctx.createLinearGradient(0, cy - R, 0, cy + R * 0.16);
    domeGrad.addColorStop(0, '#2764f0');
    domeGrad.addColorStop(0.65, '#1d52d4');
    domeGrad.addColorStop(1, '#143eb0');
    ctx.fillStyle = domeGrad;
    ctx.fillRect(cx - R - 2, cy - R - 2, R * 2 + 4, R * 1.2 + 4);

    // Crisp White Crescent Moon in upper-left sky (signature of reference image)
    const moonX = cx - R * 0.36;
    const moonY = cy - R * 0.58;
    const moonR = Math.max(8, R * 0.072);
    const moonGlow = ctx.createRadialGradient(moonX, moonY, moonR * 0.2, moonX, moonY, moonR * 3.0);
    moonGlow.addColorStop(0, 'rgba(235, 245, 255, 0.35)');
    moonGlow.addColorStop(1, 'rgba(39, 100, 240, 0)');
    ctx.fillStyle = moonGlow;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR * 3.0, 0, Math.PI * 2);
    ctx.fill();

    // Draw crisp crescent by carving into an offscreen scratch or even-odd composite?
    // Even simpler & crisp on cobalt sky: use shadow cutout circle matching local sky gradient!
    ctx.save();
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
    ctx.fillStyle = '#f8faff';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(moonX + moonR * 0.38, moonY - moonR * 0.24, moonR * 0.88, 0, Math.PI * 2);
    ctx.fillStyle = domeGrad;
    ctx.fill();
    ctx.restore();

    // Pitch-black Christmas Town Skyline Silhouette inside the dome clip
    drawSkylineSilhouette(cx, cy, R);

    // Subtle Gothic Clock Tower dial face glow inside silhouette
    const clockX = px(0.64);
    const clockY = py(-0.34);
    const clockR = Math.max(4.5, R * 0.024);
    ctx.save();
    ctx.globalAlpha = snowMode ? 0.35 : 0.92;
    ctx.beginPath();
    ctx.arc(clockX, clockY, clockR, 0, Math.PI * 2);
    ctx.fillStyle = '#fff5d6';
    ctx.fill();
    ctx.strokeStyle = '#1b1b1b';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(clockX, clockY);
    ctx.lineTo(clockX, clockY - clockR * 0.65);
    ctx.moveTo(clockX, clockY);
    ctx.lineTo(clockX + clockR * 0.48, clockY + clockR * 0.15);
    ctx.stroke();
    ctx.restore();

    ctx.restore(); // End dome clip

    // Mask bottom edge smoothly into black below skyline base
    const voidFade = ctx.createLinearGradient(0, py(0.10), 0, py(0.32));
    voidFade.addColorStop(0, 'rgba(0,0,0,0)');
    voidFade.addColorStop(1, 'rgba(0,0,0,1)');
    ctx.fillStyle = voidFade;
    ctx.fillRect(cx - R - 4, py(0.10), R * 2 + 8, R * 0.24);

    // 3. Draw Town Silhouette Window & Giant Christmas Tree Lights!
    // In idle mode (`snowMode === false`), lights gleam brightly in the dark buildings & tree;
    // when snowMode === true, static windows dim softly as their lights melt into cascading snow!
    const staticDim = snowMode ? 0.24 : 1.0;
    for (const s of lightSeeds) {
      const lx = px(s.nx);
      const ly = py(s.ny);
      const twinkle = 0.72 + 0.28 * Math.sin(elapsed * s.speed + s.phase);
      const alpha = twinkle * staticDim;

      if (s.kind === 'treeStar') {
        const starR = Math.max(4.5, R * 0.032);
        const sg = ctx.createRadialGradient(lx, ly, 0, lx, ly, starR * 2.8);
        sg.addColorStop(0, `rgba(255, 244, 178, ${0.85 * alpha})`);
        sg.addColorStop(1, 'rgba(255, 210, 90, 0)');
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(lx, ly, starR * 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.save();
        ctx.globalAlpha = alpha;
        drawFivePointStar(lx, ly, starR, starR * 0.45, '#fff6cc');
        ctx.restore();
        continue;
      }

      const glowR = s.r * (s.kind === 'tree' ? 2.6 : 2.1);
      ctx.save();
      ctx.globalAlpha = alpha * 0.45;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(lx, ly, glowR, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = '#fffdf2';
      ctx.beginPath();
      ctx.arc(lx, ly, s.r * 0.78, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 4. Subtle ambient starlight filaments in idle mode (matching reference vertical glow mist)
    if (!snowMode) {
      for (const d of ambientDrops) {
        const dx = px(d.nx) + Math.sin(elapsed * 0.9 + d.phase) * 2.2;
        const dy = py(d.ny);
        const lenPx = d.len * R;
        const shimmer = 0.22 + 0.18 * Math.sin(elapsed * 1.6 + d.phase);
        const grad = ctx.createLinearGradient(dx, dy - lenPx, dx, dy);
        grad.addColorStop(0, 'rgba(255, 245, 210, 0)');
        grad.addColorStop(0.7, `rgba(255, 242, 200, ${shimmer * 0.45})`);
        grad.addColorStop(1, `rgba(255, 250, 232, ${shimmer})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(dx, dy - lenPx);
        ctx.lineTo(dx, dy);
        ctx.stroke();

        ctx.fillStyle = `rgba(255, 250, 230, ${shimmer * 1.15})`;
        ctx.beginPath();
        ctx.arc(dx, dy, d.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 5. Cobalt-blue Umbrella Top Finial, Center Vertical Shaft, & Curved J-Hook Handle (drawn crisp over skyline!)
    const topPinY = cy - R - R * 0.082;
    const shaftBottomY = cy + R * 0.74;
    const hookR = R * 0.185;
    const lineW = Math.max(3.0, R * 0.025);

    ctx.save();
    ctx.strokeStyle = '#1f54db';
    ctx.fillStyle = '#1f54db';
    ctx.lineWidth = lineW;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Top finial pin & straight center shaft
    ctx.beginPath();
    ctx.moveTo(cx, topPinY);
    ctx.lineTo(cx, shaftBottomY);
    ctx.stroke();

    // Slightly thicker J-hook handle curving smoothly to the left (matching reference image)
    ctx.lineWidth = lineW * 1.85;
    ctx.beginPath();
    ctx.moveTo(cx, shaftBottomY - R * 0.04);
    ctx.lineTo(cx, shaftBottomY);
    ctx.arc(cx - hookR, shaftBottomY, hookR, 0, Math.PI, false);
    ctx.stroke();
    ctx.restore();

    // 6. CASCADING LUMINOUS FALLING SNOW WITH SILKY LIGHT TRAILS (Active when double-clicked!)
    if (snowMode) {
      const bottomLimit = 1.24;
      for (const p of snowParticles) {
        p.ny += p.vy * dt;
        if (p.ny > bottomLimit) {
          spawnSnowFlake(p, false);
        }

        const lifeProg = (p.ny - p.startNy) / (bottomLimit - p.startNy);
        const fadeEdge =
          lifeProg < 0.08
            ? lifeProg / 0.08
            : lifeProg > 0.76
              ? Math.max(0, 1 - (lifeProg - 0.76) / 0.24)
              : 1;

        const sway = Math.sin(elapsed * p.driftFreq + p.phase) * p.driftAmp * R;
        const fx = px(p.nx) + sway;
        const fy = py(p.ny);
        const trailTopX = fx - sway * 0.45;
        const trailTopY = fy - p.trailLen * R;
        const alpha = p.alpha * fadeEdge;
        if (alpha <= 0.02) continue;

        // Silky luminous vertical light-trail streaming down from the town lights
        const trailGrad = ctx.createLinearGradient(trailTopX, trailTopY, fx, fy);
        trailGrad.addColorStop(0, 'rgba(255, 248, 224, 0)');
        trailGrad.addColorStop(0.55, `rgba(255, 240, 195, ${(0.28 * alpha).toFixed(3)})`);
        trailGrad.addColorStop(1, `rgba(255, 252, 240, ${(0.78 * alpha).toFixed(3)})`);

        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = Math.max(0.85, p.size * 0.42);
        ctx.beginPath();
        ctx.moveTo(trailTopX, trailTopY);
        ctx.quadraticCurveTo((trailTopX + fx) * 0.5 + sway * 0.25, (trailTopY + fy) * 0.5, fx, fy);
        ctx.stroke();

        // Soft glowing snow head or crystalline star
        if (p.isStar) {
          drawSnowCrystal(fx, fy, p.size * 1.45, '#fffdf5', alpha * 0.95);
        } else {
          ctx.save();
          ctx.globalAlpha = alpha * 0.42;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(fx, fy, p.size * 1.85, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = alpha;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(fx, fy, p.size * 0.72, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    // 7. Orbiting Golden Sparkling Halo Particles surrounding the Umbrella (glowing & flashing!)
    const auraCy = cy + R * 0.06;
    for (const g of goldenAuraParticles) {
      g.angle += g.angularVel * dt;
      const radialBob = Math.sin(elapsed * g.bobFreq + g.flashPhase) * g.bobAmp * R;
      const gx = cx + Math.cos(g.angle) * (g.rxNorm * R + radialBob);
      const gy = auraCy + Math.sin(g.angle) * (g.ryNorm * R + radialBob * 0.85);
      const wave = 0.5 + 0.5 * Math.sin(elapsed * g.flashSpeed + g.flashPhase);
      const baseSpark = 0.22 + 0.78 * Math.pow(wave, 2.4);
      const sparkle = Math.min(1, baseSpark * (snowMode ? 1.14 : 1.0));
      const glowRadius = g.size * (3.4 + sparkle * 2.2);

      // Warm golden radial halo
      const haloGrad = ctx.createRadialGradient(gx, gy, 0, gx, gy, glowRadius);
      haloGrad.addColorStop(0, `rgba(255, 251, 230, ${(0.95 * sparkle).toFixed(3)})`);
      haloGrad.addColorStop(0.32, `rgba(255, 210, 72, ${(0.65 * sparkle).toFixed(3)})`);
      haloGrad.addColorStop(1, 'rgba(255, 180, 20, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(gx, gy, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      // Luminous golden core dot
      ctx.save();
      ctx.globalAlpha = 0.45 + sparkle * 0.55;
      ctx.fillStyle = g.color;
      ctx.beginPath();
      ctx.arc(gx, gy, g.size * 0.68, 0, Math.PI * 2);
      ctx.fill();

      // Crisp 4-point cross star glint (✦) at peak flash!
      if (sparkle > 0.62) {
        const arm = g.size * (2.6 + (sparkle - 0.62) * 5.2);
        const glintAlpha = Math.min(1, (sparkle - 0.55) * 2.2);
        ctx.globalAlpha = glintAlpha;
        ctx.strokeStyle = '#fff9d6';
        ctx.lineWidth = Math.max(0.9, g.size * 0.28);
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(gx - arm, gy);
        ctx.lineTo(gx + arm, gy);
        ctx.moveTo(gx, gy - arm);
        ctx.lineTo(gx, gy + arm);
        ctx.stroke();

        // Diagonal mini-sparkle rays for rich jewelry glint
        const diagArm = arm * 0.45;
        ctx.lineWidth = Math.max(0.7, g.size * 0.18);
        ctx.beginPath();
        ctx.moveTo(gx - diagArm, gy - diagArm);
        ctx.lineTo(gx + diagArm, gy + diagArm);
        ctx.moveTo(gx - diagArm, gy + diagArm);
        ctx.lineTo(gx + diagArm, gy - diagArm);
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  function updateStatusText() {
    if (!statusEl) return;
    statusEl.textContent = snowMode
      ? '❄️ 灯光已化作漫天雪丝飘落 · 再次双击伞面可收拢灯火'
      : '✨ 双击伞面 · 让圣诞小镇的灯光化作落雪';
  }

  function isInsideUmbrella(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const { cx, cy, R } = getMetrics();
    // Generous hit zone covering blue umbrella dome + town silhouette + J-handle
    const dx = Math.abs(x - cx);
    const topBound = cy - R * 1.15;
    const botBound = cy + R * 1.05;
    return dx <= R * 1.08 && y >= topBound && y <= botBound;
  }

  let lastToggleTs = 0;
  function toggleSnowMode(clientX, clientY) {
    if (!openFlag) return;
    if (!isInsideUmbrella(clientX, clientY)) return;
    const now = Date.now();
    if (now - lastToggleTs < 300) return;
    lastToggleTs = now;

    snowMode = !snowMode;
    if (snowMode) {
      for (const p of snowParticles) {
        spawnSnowFlake(p, false);
        p.ny += Math.random() * 0.14;
      }
    }
    updateStatusText();
    onPlayChime?.();
    if (onShowToast) {
      onShowToast(
        snowMode
          ? '☂️❄️ 魔法伞亮起！圣诞小镇的每一盏灯都化作了漫天飞雪～'
          : '☂️✨ 落雪轻收，圣诞小镇的暖金灯火重新点亮！',
        3600
      );
    }
  }

  // Support both native dblclick AND mobile/touch fast double-tap
  canvas.addEventListener('dblclick', (e) => {
    toggleSnowMode(e.clientX, e.clientY);
  });

  let lastTapTime = 0;
  let lastTapPos = { x: 0, y: 0 };
  canvas.addEventListener('pointerup', (e) => {
    const now = Date.now();
    const dist = Math.hypot(e.clientX - lastTapPos.x, e.clientY - lastTapPos.y);
    if (now - lastTapTime < 460 && dist < 38) {
      lastTapTime = 0;
      toggleSnowMode(e.clientX, e.clientY);
    } else {
      lastTapTime = now;
      lastTapPos = { x: e.clientX, y: e.clientY };
    }
  });

  function open() {
    if (openFlag) return;
    openFlag = true;
    snowMode = false;
    elapsed = 0;
    lastTs = 0;
    updateStatusText();
    resize();
    overlay.classList.remove('hidden');
    overlay.setAttribute('aria-hidden', 'false');
    rafId = requestAnimationFrame(renderFrame);
  }

  function close() {
    if (!openFlag) return;
    openFlag = false;
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    overlay.classList.add('hidden');
    overlay.setAttribute('aria-hidden', 'true');
  }

  closeBtn?.addEventListener('click', close);
  window.addEventListener('resize', () => {
    if (openFlag) resize();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && openFlag) close();
  });

  return {
    open,
    close,
    isOpen: () => openFlag
  };
}
