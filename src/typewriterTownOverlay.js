/**
 * Typewriter Night-Town Overlay (`打字机敲出圣诞夜城`)
 * Triggered by long-pressing the Giant Christmas Tree Top Star in the Town Plaza.
 * Modeled after the midnight-navy ASCII Typewriter Night-City reference:
 *  - Upper ~42%: Christmas Town ASCII Skyline (Alpine Roofs, Grand Budapest Cupolas,
 *    Central Christmas Tree + Top Star, Clock Tower Spire, Semperoper Dome, & Marquee Signs)
 *  - Middle divider: Crisp dashed shoreline (`- - - - - -`)
 *  - Lower-middle ~24%: Inverted upside-down animated water reflection shimmering with waves
 *  - Bottom ~22%: Centered ASCII Mechanical Typewriter with glowing active keys & rising ink strokes
 */

const GLYPHS = 'QOMW8BZNHkr7:;.,';

// Skyline column descriptors defining our Christmas Town silhouette in monospace rows!
// Cols span 0..71; row 0 is skyline base above water, heights go upward (1..18).
function buildChristmasTownSkylineGrid() {
  const COLS = 72;
  const ROWS = 19;
  const grid = Array.from({ length: ROWS }, () => Array(COLS).fill(' '));
  const litMask = Array.from({ length: ROWS }, () => Array(COLS).fill(false));
  const amberAlways = Array.from({ length: ROWS }, () => Array(COLS).fill(false));

  function fillRect(c0, c1, r0, r1, density = 0.85, warmProb = 0.34, seedOff = 0) {
    for (let r = Math.max(0, r0); r <= Math.min(ROWS - 1, r1); r++) {
      for (let c = Math.max(0, c0); c <= Math.min(COLS - 1, c1); c++) {
        const h = Math.abs(Math.sin(c * 12.9898 + r * 78.233 + seedOff) * 43758.5453) % 1;
        if (c === c0 || c === c1 || r === r1) {
          grid[r][c] = c === c0 || c === c1 ? ':' : '-';
          continue;
        }
        if (h < density) {
          const gi = Math.floor(((h * 97.3 + r * 3 + c * 5) % 1) * GLYPHS.length);
          grid[r][c] = GLYPHS[gi];
          if (((h * 19.7 + c * 0.13) % 1) < warmProb) {
            litMask[r][c] = true;
          }
        } else {
          grid[r][c] = '.';
        }
      }
    }
  }

  // Left Alpine Cottages & Gables
  fillRect(3, 10, 0, 7, 0.72, 0.32, 1);
  grid[8][6] = '/'; grid[8][7] = '\\';
  fillRect(10, 17, 0, 10, 0.78, 0.38, 2);
  grid[11][13] = '^'; grid[12][13] = '*'; amberAlways[12][13] = true;

  // Grand Budapest Hotel (left-center stepped palace + twin cupolas)
  fillRect(17, 29, 0, 13, 0.84, 0.44, 3);
  grid[14][20] = '^'; grid[15][20] = '*'; amberAlways[15][20] = true;
  grid[14][26] = '^'; grid[15][26] = '*'; amberAlways[15][26] = true;
  grid[14][23] = '|'; grid[15][23] = '✦'; amberAlways[15][23] = true;

  // Low festive row-1 arcade connecting to Central Tree
  fillRect(29, 34, 0, 6, 0.74, 0.35, 4);

  // Center Hero Christmas Tree Silhouette with Glowing Top Star (`cols 35..41, rows 0..15`)
  for (let r = 1; r <= 12; r++) {
    const half = Math.max(0, Math.round(((13 - r) / 12) * 3.4));
    for (let c = 38 - half; c <= 38 + half; c++) {
      grid[r][c] = (c + r) % 2 === 0 ? 'Q' : ((r % 3 === 0) ? 'O' : '*');
      if ((r + c) % 3 === 0) litMask[r][c] = true;
    }
  }
  grid[0][38] = '|';
  grid[13][38] = '|'; amberAlways[13][38] = true;
  grid[14][38] = '✦'; amberAlways[14][38] = true;

  // Right-Center Clock Tower (`cols 43..50`, spire to row 17)
  fillRect(43, 50, 0, 14, 0.82, 0.46, 5);
  grid[12][46] = '('; grid[12][47] = 'O'; grid[12][48] = ')';
  amberAlways[12][47] = true;
  grid[15][46] = '/'; grid[15][47] = 'A'; grid[15][48] = '\\';
  grid[16][47] = '|';
  grid[17][47] = '*'; amberAlways[17][47] = true;

  // Semperoper Curved Pavilion & Far-Right Alpine Gables
  fillRect(51, 61, 0, 9, 0.78, 0.36, 6);
  grid[10][55] = '('; grid[10][56] = 'M'; grid[10][57] = ')';
  fillRect(61, 68, 0, 11, 0.74, 0.35, 7);
  grid[12][64] = '^'; grid[13][64] = '·';

  return { COLS, ROWS, grid, litMask, amberAlways };
}

const TYPEWRITER_LINES = [
  '           =[====================]=',
  '     ((:)___\\  \\  \\  |  |  /  /  /___(:))',
  '      |      ---- CHRISTMAS TOWN ----      |',
  '      |   1  2  3  4  5  6  7  8  9  0     |',
  '      |  (Q)(W)(E)(R)(T)(Y)(U)(I)(O)(P)    |',
  '      |   (A)(S)(D)(F)(G)(H)(J)(K)(L)      |',
  '      |   (Z)(X)(C)(V)(B)(N)(M)(,)(.)(-)   |',
  '      |      [_____________________]       |',
  '      o====================================o'
];

export function createTypewriterTownOverlay({ onPlayKeyClick, onPlayChime, onShowToast } = {}) {
  const overlay = document.getElementById('typewriter-town-overlay');
  const canvas = document.getElementById('typewriter-town-canvas');
  const replayBtn = document.getElementById('btn-tw-replay');
  const closeBtn = document.getElementById('btn-tw-close');

  if (!overlay || !canvas) {
    return { open: () => {}, close: () => {}, isOpen: () => false, destroy: () => {} };
  }

  const ctx = canvas.getContext('2d');
  const city = buildChristmasTownSkylineGrid();
  const stars = Array.from({ length: 44 }, (_, i) => ({
    x: 0.06 + ((i * 193.7) % 88) / 100,
    y: 0.04 + ((i * 73.1) % 34) / 100,
    ch: i % 5 === 0 ? '✦' : (i % 2 === 0 ? '*' : '.'),
    phase: i * 0.7
  }));

  let openFlag = false;
  let rafId = 0;
  let animTime = 0;
  let lastNow = 0;
  let buildProgress = 0; // 0..1 across typing animation (~3.4s)
  let lastClickBucket = -1;
  let activeKeyFlash = { ch: 'X', age: 0 };
  let marqueeMsg = 'MERRY CHRISTMAS · ';
  let verticalMsg = 'XMAS';

  function triggerKey(ch = '') {
    const upper = (ch || 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'[Math.floor(Math.random() * 26)]).toUpperCase();
    activeKeyFlash = { ch: upper, age: 0.28 };
    if (onPlayKeyClick) onPlayKeyClick();
  }

  function replay() {
    animTime = 0;
    buildProgress = 0;
    lastClickBucket = -1;
    if (onPlayChime) onPlayChime();
  }

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(640, Math.round(window.innerWidth * dpr));
    const h = Math.max(480, Math.round(window.innerHeight * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }

  function drawFrame(dt) {
    animTime += dt;
    if (buildProgress < 1) {
      buildProgress = Math.min(1, buildProgress + dt / 3.4);
      const bucket = Math.floor(buildProgress * 38);
      if (bucket !== lastClickBucket) {
        lastClickBucket = bucket;
        const sampleKeys = 'CHRISTMASTOWN2026XMASLIGHTWAVE';
        triggerKey(sampleKeys[bucket % sampleKeys.length]);
      }
    }
    if (activeKeyFlash.age > 0) {
      activeKeyFlash.age = Math.max(0, activeKeyFlash.age - dt);
    }

    const w = canvas.width;
    const h = canvas.height;
    const t = animTime;

    // 1. Deep Midnight-Navy Canvas Background
    ctx.fillStyle = '#08101c';
    ctx.fillRect(0, 0, w, h);

    // Subtle radial nocturnal glow behind center skyline
    const centerGlow = ctx.createRadialGradient(w * 0.5, h * 0.48, 12, w * 0.5, h * 0.48, Math.min(w, h) * 0.46);
    centerGlow.addColorStop(0, 'rgba(30, 56, 98, 0.22)');
    centerGlow.addColorStop(1, 'rgba(8, 16, 28, 0)');
    ctx.fillStyle = centerGlow;
    ctx.fillRect(0, 0, w, h);

    const cellW = Math.min(w * 0.0112, h * 0.017);
    const rowH = cellW * 1.18;
    const skylineW = city.COLS * cellW;
    const originX = (w - skylineW) * 0.5;
    const waterLineY = h * 0.49;

    ctx.font = `600 ${Math.max(10, Math.round(cellW * 1.06))}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // 2. Twinkling Starry Sky Characters
    const starVis = Math.min(1, buildProgress * 1.35);
    for (let i = 0; i < Math.floor(stars.length * starVis); i++) {
      const s = stars[i];
      const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 1.8 + s.phase));
      ctx.fillStyle = s.ch === '✦'
        ? `rgba(255, 224, 130, ${(0.55 + tw * 0.42).toFixed(2)})`
        : `rgba(182, 206, 238, ${(0.32 + tw * 0.46).toFixed(2)})`;
      ctx.fillText(s.ch, s.x * w, s.y * h);
    }

    // 3. ASCII Christmas Town Skyline + Lit Amber Windows + Marquee Signs
    const revealCols = Math.ceil(city.COLS * Math.min(1, buildProgress * 1.05));
    const scrollShift = Math.floor(t * 2.4);

    for (let r = 0; r < city.ROWS; r++) {
      const sy = waterLineY - (r + 1) * rowH;
      for (let c = 0; c < revealCols; c++) {
        let ch = city.grid[r][c];
        let isMarquee = false;

        // Horizontal marquee on Grand Budapest Hotel (`r === 8, c = 19..27`)
        if (r === 8 && c >= 19 && c <= 27 && buildProgress > 0.45) {
          ch = marqueeMsg[(c - 19 + scrollShift) % marqueeMsg.length];
          isMarquee = true;
        }
        // Vertical marquee on Clock Tower (`c === 47, r = 4..7`)
        if (c === 47 && r >= 4 && r <= 7 && buildProgress > 0.65) {
          const vIdx = (7 - r + Math.floor(t * 1.6)) % verticalMsg.length;
          ch = verticalMsg[vIdx];
          isMarquee = true;
        }

        if (ch === ' ') continue;
        const sx = originX + (c + 0.5) * cellW;

        const waveGlow = 0.5 + 0.5 * Math.sin(t * 1.25 + c * 0.41 + r * 0.67);
        const lit =
          isMarquee ||
          city.amberAlways[r][c] ||
          (city.litMask[r][c] && buildProgress > 0.28 && waveGlow > 0.28);

        if (lit) {
          const alpha = isMarquee || city.amberAlways[r][c] ? 0.96 : 0.62 + waveGlow * 0.36;
          ctx.fillStyle = `rgba(255, 218, 122, ${alpha.toFixed(2)})`;
        } else {
          ctx.fillStyle = 'rgba(176, 194, 222, 0.58)';
        }
        ctx.fillText(ch, sx, sy);

        // 4. Inverted Animated Rippling Water Reflection (`r = 0..14` reflected below `waterLineY`)
        if (buildProgress > 0.34 && r < 15) {
          const refFade = (1 - r / 15) * 0.66;
          const waveDx =
            Math.sin(t * 2.35 + r * 0.58 + c * 0.11) * (cellW * (0.45 + r * 0.14)) +
            Math.cos(t * 1.4 - r * 0.42) * (cellW * 0.22);
          const ry = waterLineY + (r + 1.35) * rowH;

          // Invert top/bottom subtly via mirror rows & slightly broken horizontal ripple
          if ((r + Math.floor(t * 2)) % 9 !== 0 || waveGlow > 0.45) {
            ctx.fillStyle = lit
              ? `rgba(255, 212, 114, ${(refFade * 0.88).toFixed(2)})`
              : `rgba(148, 174, 212, ${(refFade * 0.42).toFixed(2)})`;
            ctx.fillText(ch, sx + waveDx, ry);
          }
        }
      }
    }

    // Horizontal Dashed Shoreline Divider (`- - - - - -`)
    ctx.fillStyle = 'rgba(196, 218, 246, 0.45)';
    for (let c = 0; c < city.COLS; c += 2) {
      ctx.fillText('-', originX + (c + 0.5) * cellW, waterLineY + rowH * 0.18);
    }

    // 5. Upward Golden Keystroke Light Trail during Typing Build
    if (buildProgress < 1 || activeKeyFlash.age > 0) {
      const beamAlpha = buildProgress < 1 ? 0.32 : (activeKeyFlash.age / 0.28) * 0.42;
      const beamGrad = ctx.createLinearGradient(0, h * 0.72, 0, h * 0.32);
      beamGrad.addColorStop(0, `rgba(255, 216, 117, ${beamAlpha.toFixed(2)})`);
      beamGrad.addColorStop(1, 'rgba(255, 216, 117, 0)');
      ctx.strokeStyle = beamGrad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      const targetX = originX + ((lastClickBucket * 3) % city.COLS) * cellW;
      ctx.moveTo(w * 0.5, h * 0.73);
      ctx.lineTo(targetX, h * 0.44);
      ctx.stroke();
    }

    // 6. Centered ASCII Mechanical Typewriter at the Bottom (`y = 74%..93%`)
    const twFontSize = Math.max(10, Math.round(Math.min(w * 0.0115, h * 0.0175)));
    ctx.font = `600 ${twFontSize}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
    const twRowH = twFontSize * 1.32;
    const twStartY = h * 0.745;

    TYPEWRITER_LINES.forEach((line, li) => {
      const y = twStartY + li * twRowH;
      const lineW = line.length * (twFontSize * 0.62);
      const x0 = (w - lineW) * 0.5;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === ' ') continue;
        const isLitKey =
          activeKeyFlash.age > 0 &&
          activeKeyFlash.ch === ch.toUpperCase() &&
          li >= 3 &&
          li <= 6;
        ctx.fillStyle = isLitKey
          ? '#ffd875'
          : li === 2
            ? 'rgba(255, 218, 128, 0.88)'
            : 'rgba(202, 216, 238, 0.78)';
        ctx.fillText(ch, x0 + (i + 0.5) * (twFontSize * 0.62), y);
      }
    });
  }

  function loop(now) {
    if (!openFlag) return;
    const dt = Math.min((now - lastNow) / 1000, 0.05);
    lastNow = now;
    resize();
    drawFrame(dt);
    rafId = requestAnimationFrame(loop);
  }

  function open() {
    if (openFlag) return;
    openFlag = true;
    document.body.classList.add('subworld-active');
    overlay.hidden = false;
    overlay.classList.add('is-open');
    resize();
    replay();
    lastNow = performance.now();
    rafId = requestAnimationFrame(loop);
    if (onShowToast) onShowToast('⌨️ 用打字机敲出一座亮灯倒影的圣诞夜城！可按键盘任意键敲击互动～', 4200);
  }

  function close() {
    if (!openFlag) return;
    openFlag = false;
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    document.body.classList.remove('subworld-active');
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  function onKeyDown(e) {
    if (!openFlag) return;
    if (e.code === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key && e.key.length === 1) {
      triggerKey(e.key);
    }
  }

  if (replayBtn) replayBtn.addEventListener('click', replay);
  if (closeBtn) closeBtn.addEventListener('click', close);
  canvas.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    triggerKey();
  });
  window.addEventListener('keydown', onKeyDown, true);

  function destroy() {
    close();
    window.removeEventListener('keydown', onKeyDown, true);
  }

  return {
    open,
    close,
    isOpen: () => openFlag,
    destroy
  };
}
