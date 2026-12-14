/**
 * Interactive "Christmas Town Silhouette Umbrella" Art Overlay
 * - Triggered by double-clicking the Giant Central Christmas Tree in the Town.
 * - Faithfully captures the cobalt-blue dome + crescent moon + pitch-black skyline silhouette
 *   + cobalt-blue J-hook handle + glowing miniature window lights aesthetic.
 * - Double-clicking the umbrella transforms the Christmas Town's glowing window & tree lights
 *   into cascading luminous falling snow with silky vertical light trails!
 */
export function createUmbrellaSnowOverlay({ onPlayChime, onPlaySantaSleigh, onShowToast } = {}) {
  const overlay = document.getElementById('umbrella-snow-overlay');
  const canvas = document.getElementById('umbrella-snow-canvas');
  const statusEl = document.getElementById('umbrella-snow-status');
  const skyBtn = document.getElementById('btn-umbrella-sky');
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
  let skyThemeIdx = 0;
  let moonPhaseIdx = 0;
  const santaSleighAnim = { active: false, progress: 0, duration: 5.4 };
  const sleighTrail = [];

  // 7 Switchable Umbrella Sky Themes (matching the town's atmospheric moods + classic cobalt night)
  const UMBRELLA_SKY_THEMES = [
    {
      key: 'cobaltNight',
      label: '☂️ 经典钴蓝夜',
      stops: [
        [0, '#2764f0'],
        [0.65, '#1d52d4'],
        [1, '#143eb0']
      ],
      handleColor: '#1f54db',
      clouds: null,
      stars: false
    },
    {
      key: 'cologneDusk',
      label: '🌇 蓝粉暮霞',
      stops: [
        [0, '#213f82'],
        [0.42, '#5578b8'],
        [0.78, '#f094a8'],
        [1, '#f7b7a3']
      ],
      handleColor: '#4c74c9',
      clouds: ['rgba(255, 206, 214, 0.36)', 'rgba(255, 174, 152, 0.28)'],
      stars: true
    },
    {
      key: 'violetDawn',
      label: '☁️ 紫霞云海',
      stops: [
        [0, '#331c66'],
        [0.45, '#8d58b8'],
        [0.80, '#f29db2'],
        [1, '#ffbe98']
      ],
      handleColor: '#7a5cd6',
      clouds: ['rgba(248, 198, 232, 0.42)', 'rgba(255, 210, 178, 0.34)'],
      stars: true
    },
    {
      key: 'auroraSnow',
      label: '🌌 极光粉雪',
      stops: [
        [0, '#161c46'],
        [0.55, '#27265c'],
        [1, '#372c64']
      ],
      handleColor: '#4c78db',
      aurora: true,
      clouds: null,
      stars: true
    },
    {
      key: 'purpleGalaxy',
      label: '🌠 紫韵星河',
      stops: [
        [0, '#1b0a36'],
        [0.52, '#4a1c6e'],
        [1, '#7a3380']
      ],
      handleColor: '#7852d8',
      milkyWay: 'rgba(232, 185, 255, 0.24)',
      clouds: null,
      stars: true
    },
    {
      key: 'fierySunset',
      label: '🔥 火烧晚霞',
      stops: [
        [0, '#1d3978'],
        [0.38, '#7a325c'],
        [0.72, '#e8642c'],
        [1, '#ffaa3b']
      ],
      handleColor: '#3564c9',
      clouds: ['rgba(255, 165, 96, 0.38)', 'rgba(255, 212, 128, 0.30)'],
      stars: false
    },
    {
      key: 'blueMilkyWay',
      label: '✨ 蓝紫银河',
      stops: [
        [0, '#0a1a4a'],
        [0.54, '#1b3882'],
        [1, '#2d4ca0']
      ],
      handleColor: '#2b60e0',
      milkyWay: 'rgba(176, 214, 255, 0.26)',
      clouds: null,
      stars: true
    }
  ];

  const MOON_PHASES = [
    { key: 'crescent', label: '🌒 弯弯新月' },
    { key: 'firstQuarter', label: '🌓 上弦半月' },
    { key: 'gibbous', label: '🌔 盈凸明月' },
    { key: 'full', label: '🌕 皎洁满月' },
    { key: 'waning', label: '🌘 纤巧残月' }
  ];

  // Offscreen scratch canvas for razor-sharp transparent moon phase carving
  const moonScratch = document.createElement('canvas');
  moonScratch.width = 128;
  moonScratch.height = 128;
  const moonCtx = moonScratch.getContext('2d');

  // Precomputed dome sky stars for galaxy/aurora/twilight moods
  const domeStars = [];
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

  for (let i = 0; i < 48; i++) {
    domeStars.push({
      nx: (prng() - 0.5) * 1.75,
      ny: -0.92 + prng() * 0.72,
      r: 0.75 + prng() * 1.45,
      phase: prng() * Math.PI * 2,
      speed: 1.8 + prng() * 2.5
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

  function renderMoonPhaseSprite(phaseKey) {
    const S = 128;
    const mc = S * 0.5;
    const mr = 46;
    moonCtx.clearRect(0, 0, S, S);
    moonCtx.save();
    moonCtx.globalCompositeOperation = 'source-over';
    moonCtx.fillStyle = '#f8fbff';
    moonCtx.beginPath();
    moonCtx.arc(mc, mc, mr, 0, Math.PI * 2);
    moonCtx.fill();

    // Subtle soft crater shading on full/gibbous moons
    if (phaseKey === 'full' || phaseKey === 'gibbous' || phaseKey === 'firstQuarter') {
      moonCtx.fillStyle = 'rgba(205, 218, 240, 0.35)';
      [
        [-14, -10, 9],
        [12, 16, 11],
        [-6, 20, 6],
        [16, -15, 7]
      ].forEach(([cxOff, cyOff, cr]) => {
        moonCtx.beginPath();
        moonCtx.arc(mc + cxOff, mc + cyOff, cr, 0, Math.PI * 2);
        moonCtx.fill();
      });
    }

    moonCtx.globalCompositeOperation = 'destination-out';
    moonCtx.fillStyle = '#000';
    if (phaseKey === 'crescent') {
      moonCtx.beginPath();
      moonCtx.arc(mc + mr * 0.38, mc - mr * 0.24, mr * 0.88, 0, Math.PI * 2);
      moonCtx.fill();
    } else if (phaseKey === 'firstQuarter') {
      moonCtx.fillRect(0, 0, mc, S);
    } else if (phaseKey === 'gibbous') {
      moonCtx.beginPath();
      moonCtx.arc(mc - mr * 0.72, mc - mr * 0.08, mr * 0.92, 0, Math.PI * 2);
      moonCtx.fill();
    } else if (phaseKey === 'waning') {
      moonCtx.beginPath();
      moonCtx.arc(mc - mr * 0.28, mc - mr * 0.14, mr * 0.92, 0, Math.PI * 2);
      moonCtx.fill();
    }
    moonCtx.restore();
  }

  function drawSantaSleighSilhouette(x, y, s, angleRad) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angleRad);
    ctx.scale(s, s);
    ctx.fillStyle = '#090d1a';
    ctx.strokeStyle = '#090d1a';

    // 1. Curved sleigh runners + body + gift sack + Santa waving (centered at x = -28..0)
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-42, 11);
    ctx.quadraticCurveTo(-24, 12, -10, 9);
    ctx.quadraticCurveTo(-3, 7, -4, 1);
    ctx.stroke();

    // Sleigh carriage body
    ctx.beginPath();
    ctx.moveTo(-40, 8);
    ctx.lineTo(-42, -5);
    ctx.quadraticCurveTo(-32, -3, -24, 0);
    ctx.lineTo(-14, -4);
    ctx.quadraticCurveTo(-10, -2, -11, 8);
    ctx.closePath();
    ctx.fill();

    // Plump gift sack behind Santa
    ctx.beginPath();
    ctx.ellipse(-33, -7, 6.5, 5.5, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Santa torso, pom-pom hat & cheerful raised waving arm
    ctx.beginPath();
    ctx.arc(-22, -5, 5.2, 0, Math.PI * 2);
    ctx.arc(-21, -13, 3.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-24.5, -14);
    ctx.lineTo(-27.5, -20.5);
    ctx.lineTo(-18.5, -16);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-28.5, -20.5, 1.8, 0, Math.PI * 2); // Pom-pom
    ctx.fill();
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.moveTo(-20, -8);
    ctx.lineTo(-14, -15);
    ctx.stroke();

    // Reins connecting Santa to the 4 galloping reindeer
    ctx.lineWidth = 0.9;
    ctx.strokeStyle = 'rgba(20, 26, 48, 0.82)';
    ctx.beginPath();
    ctx.moveTo(-17, -6);
    ctx.lineTo(54, -4);
    ctx.stroke();

    // 4 Galloping Reindeer with Antlers (+ Rudolph glowing nose on lead reindeer!)
    [10, 24, 38, 52].forEach((rx, rIdx) => {
      const stride = Math.sin(elapsed * 14 + rIdx * 1.1) * 3.2;
      const bounce = Math.sin(elapsed * 14 + rIdx * 1.1) * 1.4;
      ctx.save();
      ctx.translate(rx, 1 + bounce);
      ctx.fillStyle = '#090d1a';
      ctx.strokeStyle = '#090d1a';
      // Body & neck/head
      ctx.beginPath();
      ctx.ellipse(0, 0, 5.4, 2.8, -0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(3, -1);
      ctx.lineTo(6.5, -6.5);
      ctx.lineTo(9.2, -5.8);
      ctx.lineTo(5.8, 1);
      ctx.closePath();
      ctx.fill();
      // Galloping legs
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-3.5, 2);
      ctx.lineTo(-6.5 - stride * 0.5, 7.5);
      ctx.moveTo(3.5, 1.5);
      ctx.lineTo(7.5 + stride * 0.5, 6.2);
      ctx.stroke();
      // Branching antlers
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(5.8, -6.8);
      ctx.lineTo(4.0, -11.5);
      ctx.moveTo(4.9, -9.2);
      ctx.lineTo(7.4, -10.4);
      ctx.stroke();
      // Lead reindeer Rudolph warm red-gold beacon nose!
      if (rIdx === 3) {
        ctx.fillStyle = '#ff6b52';
        ctx.beginPath();
        ctx.arc(9.6, -5.6, 1.6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    ctx.restore();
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
    const theme = UMBRELLA_SKY_THEMES[skyThemeIdx] || UMBRELLA_SKY_THEMES[0];

    // 2. Switchable-Sky Semicircular Umbrella Dome (clipped cleanly to dome boundary)
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, R, Math.PI, 0, false);
    ctx.lineTo(cx + R, cy + R * 0.16);
    ctx.lineTo(cx - R, cy + R * 0.16);
    ctx.closePath();
    ctx.clip();

    const domeGrad = ctx.createLinearGradient(0, cy - R, 0, cy + R * 0.16);
    for (const [stop, col] of theme.stops) {
      domeGrad.addColorStop(stop, col);
    }
    ctx.fillStyle = domeGrad;
    ctx.fillRect(cx - R - 2, cy - R - 2, R * 2 + 4, R * 1.2 + 4);

    // Optional twinkling dome stars & Milky Way stardust band
    if (theme.stars) {
      for (const st of domeStars) {
        const sx = px(st.nx);
        const sy = py(st.ny);
        const tw = 0.35 + 0.65 * Math.pow(0.5 + 0.5 * Math.sin(elapsed * st.speed + st.phase), 2);
        ctx.fillStyle = `rgba(255, 250, 232, ${(tw * 0.85).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(sx, sy, st.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    if (theme.milkyWay) {
      ctx.save();
      ctx.translate(cx, cy - R * 0.48);
      ctx.rotate(-0.34);
      const mw = ctx.createLinearGradient(-R, -R * 0.22, R, R * 0.22);
      mw.addColorStop(0, 'rgba(255,255,255,0)');
      mw.addColorStop(0.5, theme.milkyWay);
      mw.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = mw;
      ctx.fillRect(-R * 1.2, -R * 0.24, R * 2.4, R * 0.48);
      ctx.restore();
    }
    if (theme.aurora) {
      for (let band = 0; band < 2; band++) {
        ctx.beginPath();
        const baseAy = cy - R * (0.58 - band * 0.14);
        ctx.moveTo(cx - R, baseAy);
        for (let k = -10; k <= 10; k++) {
          const ax = cx + (k / 10) * R;
          const ay = baseAy + Math.sin(elapsed * 0.9 + k * 0.45 + band) * R * 0.08;
          ctx.lineTo(ax, ay);
        }
        ctx.lineTo(cx + R, cy + R * 0.1);
        ctx.lineTo(cx - R, cy + R * 0.1);
        ctx.closePath();
        const ag = ctx.createLinearGradient(0, baseAy - R * 0.1, 0, baseAy + R * 0.32);
        ag.addColorStop(0, band === 0 ? 'rgba(110, 255, 212, 0.36)' : 'rgba(255, 148, 200, 0.32)');
        ag.addColorStop(1, 'rgba(110, 255, 212, 0)');
        ctx.fillStyle = ag;
        ctx.fill();
      }
    }
    if (theme.clouds) {
      const drift = Math.sin(elapsed * 0.22) * R * 0.05;
      [
        [-0.45, -0.30, 0.32, 0.12, theme.clouds[0]],
        [0.12, -0.44, 0.38, 0.13, theme.clouds[1]],
        [0.52, -0.28, 0.28, 0.11, theme.clouds[0]],
        [-0.12, -0.22, 0.44, 0.14, theme.clouds[1]]
      ].forEach(([cnx, cny, rx, ry, col], cIdx) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(px(cnx) + drift * (cIdx % 2 === 0 ? 1 : -1), py(cny), rx * R, ry * R, 0, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Switchable Moon Phase in upper-left sky (double-click Moon to cycle phases & launch Santa sleigh!)
    const moonX = cx - R * 0.36;
    const moonY = cy - R * 0.58;
    const moonR = Math.max(10, R * 0.084);
    const moonGlow = ctx.createRadialGradient(moonX, moonY, moonR * 0.2, moonX, moonY, moonR * 3.1);
    moonGlow.addColorStop(0, 'rgba(240, 248, 255, 0.42)');
    moonGlow.addColorStop(1, 'rgba(240, 248, 255, 0)');
    ctx.fillStyle = moonGlow;
    ctx.beginPath();
    ctx.arc(moonX, moonY, moonR * 3.1, 0, Math.PI * 2);
    ctx.fill();

    renderMoonPhaseSprite((MOON_PHASES[moonPhaseIdx] || MOON_PHASES[0]).key);
    ctx.drawImage(moonScratch, moonX - moonR * 1.38, moonY - moonR * 1.38, moonR * 2.76, moonR * 2.76);

    // Santa & 4-Reindeer Sleigh Silhouette flying gracefully across the Moon!
    if (santaSleighAnim.active) {
      santaSleighAnim.progress += dt / santaSleighAnim.duration;
      const sp = santaSleighAnim.progress;
      if (sp >= 1) {
        santaSleighAnim.active = false;
        sleighTrail.length = 0;
      } else {
        const flyX = THREE_LERP(moonX + R * 0.92, moonX - R * 0.95, sp);
        const flyY = moonY + Math.sin(sp * Math.PI) * -R * 0.06 + (0.5 - sp) * R * 0.16;
        const flyScale = Math.max(0.55, R / 230);
        // Spawn shimmering golden sleigh dust
        if (Math.random() < 0.72) {
          sleighTrail.push({
            x: flyX - 18 * flyScale,
            y: flyY + (Math.random() - 0.5) * 6,
            alpha: 0.95,
            r: 1.1 + Math.random() * 1.5
          });
        }
        for (let i = sleighTrail.length - 1; i >= 0; i--) {
          const st = sleighTrail[i];
          st.alpha -= dt * 0.95;
          st.y += dt * 8;
          if (st.alpha <= 0) {
            sleighTrail.splice(i, 1);
          } else {
            ctx.fillStyle = `rgba(255, 232, 150, ${st.alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        // Mirror horizontally so sleigh flies gracefully right-to-left across the moon!
        ctx.save();
        ctx.translate(flyX, flyY);
        ctx.scale(-1, 1);
        drawSantaSleighSilhouette(0, 0, flyScale, -0.09);
        ctx.restore();
      }
    }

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

    // 5. Switchable-Color Umbrella Top Finial, Center Vertical Shaft, & Curved J-Hook Handle (drawn crisp over skyline!)
    const topPinY = cy - R - R * 0.082;
    const shaftBottomY = cy + R * 0.74;
    const hookR = R * 0.185;
    const lineW = Math.max(3.0, R * 0.025);

    ctx.save();
    ctx.strokeStyle = theme.handleColor;
    ctx.fillStyle = theme.handleColor;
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

  function THREE_LERP(a, b, t) {
    return a + (b - a) * t;
  }

  function updateStatusText() {
    if (!statusEl) return;
    const phaseLabel = (MOON_PHASES[moonPhaseIdx] || MOON_PHASES[0]).label;
    statusEl.textContent = snowMode
      ? `❄️ 灯光已化作漫天雪丝飘落 · ${phaseLabel}（双击月亮切月相与圣诞老人）`
      : `✨ 双击伞面灯光化雪 · 双击月亮切换 ${phaseLabel} 与圣诞老人驯鹿剪影`;
  }

  function updateSkyButtonText() {
    if (!skyBtn) return;
    const t = UMBRELLA_SKY_THEMES[skyThemeIdx] || UMBRELLA_SKY_THEMES[0];
    skyBtn.textContent = `🌈 景色：${t.label.replace(/^[^\s]+\s*/, '')}`;
  }

  function isInsideMoon(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const { cx, cy, R } = getMetrics();
    const moonX = cx - R * 0.36;
    const moonY = cy - R * 0.58;
    const moonR = Math.max(10, R * 0.084);
    return Math.hypot(x - moonX, y - moonY) <= Math.max(moonR * 2.5, 34);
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
  function handleCanvasDoubleAction(clientX, clientY) {
    if (!openFlag) return;
    const now = Date.now();
    if (now - lastToggleTs < 300) return;

    // 1. Priority: Double-clicking the Moon switches Moon Phase + launches Santa & Reindeer Sleigh across Moon!
    if (isInsideMoon(clientX, clientY)) {
      lastToggleTs = now;
      moonPhaseIdx = (moonPhaseIdx + 1) % MOON_PHASES.length;
      santaSleighAnim.active = true;
      santaSleighAnim.progress = 0;
      sleighTrail.length = 0;
      const phase = MOON_PHASES[moonPhaseIdx];
      updateStatusText();
      onPlaySantaSleigh?.();
      if (onShowToast) {
        onShowToast(`🦌🎅 月相已切换为【${phase.label}】！圣诞老人乘驯鹿雪橇划过夜空啦～`, 4200);
      }
      return;
    }

    // 2. Otherwise double-clicking anywhere on the Umbrella transforms town lights into falling snow!
    if (!isInsideUmbrella(clientX, clientY)) return;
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
    handleCanvasDoubleAction(e.clientX, e.clientY);
  });

  let lastTapTime = 0;
  let lastTapPos = { x: 0, y: 0 };
  canvas.addEventListener('pointerup', (e) => {
    const now = Date.now();
    const dist = Math.hypot(e.clientX - lastTapPos.x, e.clientY - lastTapPos.y);
    if (now - lastTapTime < 460 && dist < 38) {
      lastTapTime = 0;
      handleCanvasDoubleAction(e.clientX, e.clientY);
    } else {
      lastTapTime = now;
      lastTapPos = { x: e.clientX, y: e.clientY };
    }
  });

  skyBtn?.addEventListener('click', () => {
    skyThemeIdx = (skyThemeIdx + 1) % UMBRELLA_SKY_THEMES.length;
    updateSkyButtonText();
    onPlayChime?.();
    if (onShowToast) {
      onShowToast(`🌈 伞面景色已切换为「${UMBRELLA_SKY_THEMES[skyThemeIdx].label}」`, 2600);
    }
  });

  function open() {
    if (openFlag) return;
    openFlag = true;
    snowMode = false;
    santaSleighAnim.active = false;
    sleighTrail.length = 0;
    elapsed = 0;
    lastTs = 0;
    updateSkyButtonText();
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
