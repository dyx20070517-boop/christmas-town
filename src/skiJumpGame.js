/**
 * Interactive Twilight Aurora Ski Jump Mini-Game (`跳台滑雪`)
 * Modeled after the user's ZEPETO / Xiaohongshu Ski Jump reference:
 *  - Orange-pink twilight horizon fading into starry night blue & green-violet aurora borealis
 *  - Illuminated ski jump ramp with red-white striped guardrails, glowing blue/red gate poles,
 *    summit >> speed chevrons, glowing cyan Launch Gate (`起跳门`), & stadium floodlights
 *  - Tap / Space to accelerate downhill (`出发后加速点屏幕`), jump at the cyan Launch Gate
 *    (`快到终点及时点起跳`), soar through aurora mist, land on multi-colored distance stripes,
 *    and compete on the persistent `房间排名` leaderboard!
 */

const STORAGE_KEY = 'christmas-town-ski-leaderboard-v1';

const DEFAULT_BOARD = [
  { name: 'K._', score: 5737, meters: 148.5, board: '极光蓝' },
  { name: 'W1未弋', score: 2320, meters: 86.2, board: '烈焰红' },
  { name: '雪山小驯鹿', score: 1980, meters: 74.8, board: '流金星' },
  { name: '极光旅人', score: 1640, meters: 63.4, board: '星云紫' }
];

const BOARDS = [
  { id: 'aurora', name: '极光蓝', color: '#38e8ff', accent: '#1282ff', boost: 1.04, lift: 1.05 },
  { id: 'flame', name: '烈焰红', color: '#ff4d6d', accent: '#ff9f1c', boost: 1.08, lift: 0.98 },
  { id: 'gold', name: '流金星', color: '#ffd166', accent: '#f77f00', boost: 1.03, lift: 1.06 },
  { id: 'nebula', name: '星云紫', color: '#b565ff', accent: '#5e60ce', boost: 1.01, lift: 1.09 }
];

function loadLeaderboard() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_BOARD.map((r) => ({ ...r }));
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.length) return DEFAULT_BOARD.map((r) => ({ ...r }));
    return parsed
      .filter((r) => r && typeof r.name === 'string' && Number.isFinite(Number(r.score)))
      .map((r) => ({
        name: r.name,
        score: Math.round(Number(r.score)),
        meters: Number(r.meters) || 0,
        board: r.board || '极光蓝',
        isSelf: !!r.isSelf
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  } catch {
    return DEFAULT_BOARD.map((r) => ({ ...r }));
  }
}

function saveLeaderboard(rows) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(rows.slice(0, 6)));
  } catch {
    // Ignore storage quota errors
  }
}

export function createSkiJumpGame({ getPlayerName, onPlayChime, onShowToast } = {}) {
  const overlay = document.getElementById('ski-jump-overlay');
  const canvas = document.getElementById('ski-jump-canvas');
  const closeBtn = document.getElementById('ski-jump-close-btn');
  const startBtn = document.getElementById('ski-jump-start-btn');
  const actionBtn = document.getElementById('ski-jump-action-btn');
  const restartBtn = document.getElementById('ski-jump-restart-btn');
  const phaseBadge = document.getElementById('ski-jump-phase-badge');
  const speedEl = document.getElementById('ski-jump-speed');
  const distEl = document.getElementById('ski-jump-distance');
  const hintEl = document.getElementById('ski-jump-hint');
  const resultBanner = document.getElementById('ski-jump-result');
  const leaderboardBody = document.getElementById('ski-leaderboard-rows');
  const boardButtons = Array.from(document.querySelectorAll('.ski-board-chip'));

  if (!overlay || !canvas) {
    return { open: () => {}, close: () => {}, isOpen: () => false, destroy: () => {} };
  }

  const ctx = canvas.getContext('2d');
  let leaderboard = loadLeaderboard();
  let selectedBoard = BOARDS[0];
  let openFlag = false;
  let rafId = 0;
  let lastTime = 0;

  // Snowflakes & starfield seeded once
  const stars = Array.from({ length: 78 }, (_, i) => ({
    x: ((i * 193.7) % 100) / 100,
    y: ((i * 73.1) % 52) / 100,
    r: 0.9 + (i % 3) * 0.65,
    tw: i * 0.8
  }));
  const snow = Array.from({ length: 72 }, (_, i) => ({
    x: ((i * 137.5) % 100) / 100,
    y: ((i * 89.3) % 100) / 100,
    s: 0.7 + (i % 4) * 0.45,
    sp: 0.08 + (i % 5) * 0.03
  }));
  const windStreaks = [];

  const state = {
    phase: 'ready', // 'ready' | 'inrun' | 'flight' | 'landed'
    progress: 0, // 0 -> 1 along in-run ramp (gate center at 0.86)
    speed: 0, // km/h (0..138)
    tapBurst: 0,
    jumpRating: '',
    jumpMult: 1.0,
    flightT: 0,
    flightDur: 2.35,
    flightX: 0,
    flightY: 0,
    meters: 0,
    score: 0,
    elapsed: 0
  };

  function getSelfName() {
    const raw = typeof getPlayerName === 'function' ? getPlayerName() : '';
    return (raw && String(raw).trim()) || '我 (圣诞镇长)';
  }

  function renderLeaderboard() {
    if (!leaderboardBody) return;
    const selfName = getSelfName();
    leaderboardBody.innerHTML = leaderboard
      .slice(0, 5)
      .map((row, idx) => {
        const isMe = row.isSelf || row.name === selfName;
        const safeName = row.name.replace(/[<>&"]/g, '');
        return `<div class="ski-lb-row${isMe ? ' is-self' : ''}">
          <span class="ski-lb-rank">第${idx + 1}名</span>
          <span class="ski-lb-name">${safeName}</span>
          <span class="ski-lb-score">${row.score}</span>
        </div>`;
      })
      .join('');
  }

  function recordScore(score, meters) {
    const selfName = getSelfName();
    const prevIdx = leaderboard.findIndex((r) => r.isSelf || r.name === selfName);
    if (prevIdx >= 0) {
      if (score >= leaderboard[prevIdx].score) {
        leaderboard[prevIdx] = { name: selfName, score, meters, board: selectedBoard.name, isSelf: true };
      }
    } else {
      leaderboard.push({ name: selfName, score, meters, board: selectedBoard.name, isSelf: true });
    }
    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard = leaderboard.slice(0, 6);
    saveLeaderboard(leaderboard);
    renderLeaderboard();
  }

  function syncHud() {
    if (speedEl) speedEl.textContent = `${Math.round(state.speed)} km/h`;
    if (distEl) distEl.textContent = `${state.meters.toFixed(1)} m`;

    if (state.phase === 'ready') {
      if (phaseBadge) phaseBadge.textContent = '准备出发 · 选雪板';
      if (hintEl) hintEl.textContent = '点击「出发滑雪」或在雪道按 空格 / 点击屏幕 疯狂加速！';
      if (startBtn) startBtn.hidden = false;
      if (actionBtn) actionBtn.hidden = true;
      if (restartBtn) restartBtn.hidden = true;
    } else if (state.phase === 'inrun') {
      const inGate = state.progress >= 0.72 && state.progress <= 0.96;
      if (phaseBadge) phaseBadge.textContent = inGate ? '⚡ 起跳门就在前方！' : '🔥 助滑加速中';
      if (hintEl) {
        hintEl.textContent = inGate
          ? '快到发光起跳门啦！立刻点击起跳 / 按 Space 腾空飞跃！'
          : '出发后疯狂点击屏幕或连按 Space 加速滑行！';
      }
      if (startBtn) startBtn.hidden = true;
      if (actionBtn) {
        actionBtn.hidden = false;
        actionBtn.textContent = inGate ? '🦘 立即起跳！(Space)' : '🔥 加速滑行！(狂点/Space)';
        actionBtn.classList.toggle('is-jump-window', inGate);
      }
      if (restartBtn) restartBtn.hidden = true;
    } else if (state.phase === 'flight') {
      if (phaseBadge) phaseBadge.textContent = `✨ 极光腾空 (${state.jumpRating || 'GREAT'})`;
      if (hintEl) hintEl.textContent = '迎着极光与璀璨霞光飞跃着陆区彩带！';
      if (startBtn) startBtn.hidden = true;
      if (actionBtn) actionBtn.hidden = true;
      if (restartBtn) restartBtn.hidden = true;
    } else {
      if (phaseBadge) phaseBadge.textContent = '🏁 完赛登榜';
      if (hintEl) hintEl.textContent = '彩带着陆完成！查看右侧「房间排名」或再来一跳刷新纪录！';
      if (startBtn) startBtn.hidden = true;
      if (actionBtn) actionBtn.hidden = true;
      if (restartBtn) restartBtn.hidden = false;
    }
  }

  function resetRun() {
    state.phase = 'ready';
    state.progress = 0;
    state.speed = 0;
    state.tapBurst = 0;
    state.jumpRating = '';
    state.jumpMult = 1.0;
    state.flightT = 0;
    state.flightX = 0;
    state.flightY = 0;
    state.meters = 0;
    state.score = 0;
    windStreaks.length = 0;
    if (resultBanner) resultBanner.hidden = true;
    syncHud();
  }

  function startRun() {
    resetRun();
    state.phase = 'inrun';
    state.speed = 36 * selectedBoard.boost;
    if (onPlayChime) onPlayChime('bell');
    syncHud();
  }

  function launchFlight(autoLate = false) {
    if (state.phase !== 'inrun') return;
    const distFromGate = Math.abs(state.progress - 0.86);
    if (autoLate) {
      state.jumpRating = 'LATE · 错过起跳';
      state.jumpMult = 0.72;
    } else if (distFromGate <= 0.065) {
      state.jumpRating = 'PERFECT · 完美起跳！';
      state.jumpMult = 1.24;
    } else if (distFromGate <= 0.14) {
      state.jumpRating = 'GREAT · 漂亮腾空！';
      state.jumpMult = 1.1;
    } else {
      state.jumpRating = 'GOOD · 提前起跳';
      state.jumpMult = 0.92;
    }

    state.phase = 'flight';
    state.flightT = 0;
    const rawMeters = (state.speed * 0.86 + 22) * state.jumpMult * selectedBoard.lift;
    state.targetMeters = Math.max(42, Math.min(168, rawMeters));
    state.flightDur = 1.85 + (state.targetMeters / 170) * 1.15;
    if (onPlayChime) onPlayChime(distFromGate <= 0.07 && !autoLate ? 'sparkle' : 'bell');
    syncHud();
  }

  function triggerAction() {
    if (state.phase === 'ready') {
      startRun();
      return;
    }
    if (state.phase === 'inrun') {
      if (state.progress >= 0.72) {
        launchFlight(false);
      } else {
        state.speed = Math.min(142, state.speed + 9.5 * selectedBoard.boost);
        state.tapBurst = 1.0;
        for (let i = 0; i < 4; i++) {
          windStreaks.push({ x: Math.random(), y: Math.random(), life: 1 });
        }
      }
      return;
    }
    if (state.phase === 'landed') {
      startRun();
    }
  }

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(640, Math.round((rect.width || window.innerWidth) * dpr));
    const h = Math.max(420, Math.round((rect.height || window.innerHeight) * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }

  function drawScene(w, h) {
    const t = state.elapsed;

    // 1. Twilight Gradient Sky (deep starry midnight -> plum -> pink-orange horizon)
    const sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0.0, '#09142c');
    sky.addColorStop(0.32, '#1d2452');
    sky.addColorStop(0.56, '#7a4576');
    sky.addColorStop(0.72, '#e27b79');
    sky.addColorStop(0.84, '#f8b17c');
    sky.addColorStop(1.0, '#d8e6f6');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, h);

    // 2. Twinkling Starfield + Green/Violet Aurora Borealis Ribbons
    for (const s of stars) {
      const a = 0.45 + 0.5 * Math.sin(t * 2.2 + s.tw);
      ctx.fillStyle = `rgba(235, 246, 255, ${a.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.save();
    for (let band = 0; band < 2; band++) {
      const aurGrad = ctx.createLinearGradient(0, h * 0.08, 0, h * 0.38);
      aurGrad.addColorStop(0, band === 0 ? 'rgba(84, 255, 198, 0)' : 'rgba(182, 118, 255, 0)');
      aurGrad.addColorStop(0.5, band === 0 ? 'rgba(84, 255, 198, 0.28)' : 'rgba(182, 118, 255, 0.22)');
      aurGrad.addColorStop(1, 'rgba(84, 255, 198, 0)');
      ctx.fillStyle = aurGrad;
      ctx.beginPath();
      ctx.moveTo(0, h * (0.28 + band * 0.05));
      for (let x = 0; x <= w; x += w / 16) {
        const wy = h * (0.2 + band * 0.06) + Math.sin(x * 0.004 + t * 0.7 + band * 1.4) * h * 0.045;
        ctx.lineTo(x, wy);
      }
      ctx.lineTo(w, h * 0.44);
      ctx.lineTo(0, h * 0.44);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // 3. Faceted Snowy Mountains Silhouette + Nordic Pines
    ctx.fillStyle = '#36486e';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.68);
    ctx.lineTo(w * 0.14, h * 0.48);
    ctx.lineTo(w * 0.28, h * 0.62);
    ctx.lineTo(w * 0.46, h * 0.42);
    ctx.lineTo(w * 0.66, h * 0.59);
    ctx.lineTo(w * 0.85, h * 0.45);
    ctx.lineTo(w, h * 0.6);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Snow cap rim on horizon ridge
    ctx.fillStyle = 'rgba(232, 242, 255, 0.78)';
    ctx.beginPath();
    ctx.moveTo(w * 0.46, h * 0.42);
    ctx.lineTo(w * 0.53, h * 0.48);
    ctx.lineTo(w * 0.42, h * 0.49);
    ctx.closePath();
    ctx.fill();

    // Twin Stadium Floodlight Towers
    [w * 0.34, w * 0.72].forEach((fx) => {
      ctx.strokeStyle = 'rgba(30, 42, 66, 0.85)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(fx, h * 0.56);
      ctx.lineTo(fx, h * 0.3);
      ctx.stroke();

      const beam = ctx.createRadialGradient(fx, h * 0.3, 4, fx, h * 0.48, h * 0.32);
      beam.addColorStop(0, 'rgba(255, 249, 224, 0.92)');
      beam.addColorStop(0.25, 'rgba(216, 238, 255, 0.24)');
      beam.addColorStop(1, 'rgba(216, 238, 255, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.arc(fx, h * 0.3, h * 0.32, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#fff9e4';
      ctx.fillRect(fx - 18, h * 0.285, 36, 11);
    });

    // 4. Steep Ski Jump In-Run Ramp (left summit top -> mid-right Launch Gate) & Striped Landing Zone
    const startX = w * 0.14;
    const startY = h * 0.31;
    const lipX = w * 0.56;
    const lipY = h * 0.64;
    const landStartX = lipX + w * 0.03;
    const landStartY = h * 0.71;
    const finishX = w * 0.94;
    const finishY = h * 0.92;

    // White Ramp Support & Deck
    ctx.fillStyle = '#e7f1fc';
    ctx.beginPath();
    ctx.moveTo(startX - 28, startY);
    ctx.lineTo(lipX + 12, lipY);
    ctx.lineTo(lipX + 12, h);
    ctx.lineTo(startX - 28, h);
    ctx.closePath();
    ctx.fill();

    // Red >> speed chevrons at summit
    ctx.fillStyle = '#ff4b5c';
    ctx.font = `bold ${Math.round(h * 0.032)}px sans-serif`;
    ctx.fillText('>> 加速区 >>', startX - 18, startY - 16);

    // Red-white barrier posts + glowing blue/red poles along ramp
    for (let i = 0; i < 9; i++) {
      const f = i / 8;
      const px = startX + (lipX - startX) * f;
      const py = startY + (lipY - startY) * f;
      ctx.fillStyle = i % 2 === 0 ? '#ef3e4a' : '#ffffff';
      ctx.fillRect(px - 6, py - 18, 12, 18);
      if (i % 2 === 1) {
        ctx.fillStyle = i % 4 === 1 ? '#45b7ff' : '#ff4d6d';
        ctx.fillRect(px - 2, py - 42, 4, 24);
      }
    }

    // Glowing Cyan-Blue Launch Gate (`起跳门`)
    ctx.save();
    ctx.shadowColor = '#32f2ff';
    ctx.shadowBlur = 22;
    ctx.strokeStyle = '#4ef6ff';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(lipX - 8, lipY);
    ctx.lineTo(lipX - 8, lipY - 82);
    ctx.lineTo(lipX + 26, lipY - 94);
    ctx.lineTo(lipX + 26, lipY - 10);
    ctx.stroke();
    ctx.restore();

    // Multi-colored striped landing zone (yellow, orange, red, green, blue -> checkered finish!)
    const zoneColors = ['#ffe066', '#ff9f43', '#ff5d6c', '#38d399', '#3fa9f5'];
    zoneColors.forEach((zCol, idx) => {
      const f0 = idx / zoneColors.length;
      const f1 = (idx + 1) / zoneColors.length;
      const x0 = landStartX + (finishX - landStartX) * f0;
      const y0 = landStartY + (finishY - landStartY) * f0;
      const x1 = landStartX + (finishX - landStartX) * f1;
      const y1 = landStartY + (finishY - landStartY) * f1;
      ctx.fillStyle = zCol;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.lineTo(x1, h);
      ctx.lineTo(x0, h);
      ctx.closePath();
      ctx.fill();
    });

    // Checkered Finish Flag
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(finishX - 24, finishY - 58, 28, 16);
    ctx.fillStyle = '#1b2230';
    for (let r = 0; r < 2; r++) {
      for (let col = 0; col < 4; col++) {
        if ((r + col) % 2 === 0) ctx.fillRect(finishX - 24 + col * 7, finishY - 58 + r * 8, 7, 8);
      }
    }

    // 5. Compute Skier Screen Position + Angle
    let sx = startX;
    let sy = startY;
    let angle = Math.atan2(lipY - startY, lipX - startX);
    if (state.phase === 'inrun') {
      const f = Math.min(1, state.progress / 0.88);
      sx = startX + (lipX - startX) * f;
      sy = startY + (lipY - startY) * f;
    } else if (state.phase === 'flight') {
      const p = Math.min(1, state.flightT / state.flightDur);
      const landFrac = Math.min(0.95, Math.max(0.18, (state.targetMeters - 38) / 132));
      const targetX = landStartX + (finishX - landStartX) * landFrac;
      const targetY = landStartY + (finishY - landStartY) * landFrac;
      sx = lipX + (targetX - lipX) * p;
      const baseLineY = lipY + (targetY - lipY) * p;
      const arcLift = Math.sin(p * Math.PI) * h * (0.24 * state.jumpMult);
      sy = baseLineY - arcLift;
      angle = -0.38 * (1 - p) + 0.34 * p;
      state.meters = state.targetMeters * p;
    } else if (state.phase === 'landed') {
      const landFrac = Math.min(0.95, Math.max(0.18, (state.targetMeters - 38) / 132));
      sx = landStartX + (finishX - landStartX) * landFrac;
      sy = landStartY + (finishY - landStartY) * landFrac;
      angle = 0.25;
      state.meters = state.targetMeters;
    }

    // Wind streaks on speed burst or flight
    for (let i = windStreaks.length - 1; i >= 0; i--) {
      const ws = windStreaks[i];
      ws.life -= 0.04;
      if (ws.life <= 0) {
        windStreaks.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = `rgba(140, 244, 255, ${ws.life * 0.65})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sx - 18 - (1 - ws.life) * 55, sy - 16 + ws.y * 28);
      ctx.lineTo(sx - 44 - (1 - ws.life) * 55, sy - 24 + ws.y * 28);
      ctx.stroke();
    }

    // Draw Stylish Snowboarder & Selected Snowboard
    ctx.save();
    ctx.translate(sx, sy - 10);
    ctx.rotate(angle);

    // Snowboard deck
    ctx.fillStyle = selectedBoard.color;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.roundRect(-24, 4, 48, 7, 3.5);
    ctx.fill();
    ctx.stroke();

    // Snowboarder puffy snowsuit & scarf
    ctx.fillStyle = '#f8f9fa';
    ctx.beginPath();
    ctx.roundRect(-9, -18, 18, 22, 6);
    ctx.fill();

    // Scarf streaming behind
    ctx.strokeStyle = '#ff4d6d';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-4, -14);
    ctx.quadraticCurveTo(-18, -19 + Math.sin(t * 14) * 4, -29, -14 + Math.cos(t * 11) * 4);
    ctx.stroke();

    // Helmet & neon ski goggles
    ctx.fillStyle = selectedBoard.accent;
    ctx.beginPath();
    ctx.arc(1, -24, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#4ef6ff';
    ctx.fillRect(1, -27, 8, 5);
    ctx.restore();

    // Falling snow particles in foreground
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    for (const fl of snow) {
      fl.y = (fl.y + fl.sp * 0.016) % 1;
      fl.x = (fl.x + Math.sin(t * 1.4 + fl.y * 6) * 0.0012 + 1) % 1;
      ctx.beginPath();
      ctx.arc(fl.x * w, fl.y * h, fl.s, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function step(now) {
    if (!openFlag) return;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    state.elapsed += dt;

    if (state.phase === 'inrun') {
      state.speed = Math.min(138, state.speed + dt * 16 * selectedBoard.boost);
      state.progress += dt * (0.14 + (state.speed / 140) * 0.26);
      if (state.tapBurst > 0) state.tapBurst = Math.max(0, state.tapBurst - dt * 3);
      if (state.progress >= 0.97) {
        launchFlight(true);
      } else {
        syncHud();
      }
    } else if (state.phase === 'flight') {
      state.flightT += dt;
      if (state.flightT >= state.flightDur) {
        state.phase = 'landed';
        state.meters = state.targetMeters;
        state.score = Math.round(state.targetMeters * 38.5);
        recordScore(state.score, state.meters);
        if (resultBanner) {
          resultBanner.hidden = false;
          resultBanner.innerHTML = `
            <div class="ski-res-badge">${state.jumpRating}</div>
            <div class="ski-res-score">${state.score} 分</div>
            <div class="ski-res-meta">飞行距离 ${state.meters.toFixed(1)} 米 · 使用雪板：${selectedBoard.name}</div>
          `;
        }
        if (onPlayChime) onPlayChime('sparkle');
        if (onShowToast) onShowToast(`⛷️ 跳台滑雪完成！${state.meters.toFixed(1)} m · 获得 ${state.score} 分！`, 3400);
      }
      syncHud();
    }

    resizeCanvas();
    drawScene(canvas.width, canvas.height);
    rafId = requestAnimationFrame(step);
  }

  function open() {
    if (openFlag) return;
    openFlag = true;
    overlay.hidden = false;
    overlay.classList.add('is-open');
    resetRun();
    renderLeaderboard();
    lastTime = performance.now();
    rafId = requestAnimationFrame(step);
  }

  function close() {
    if (!openFlag) return;
    openFlag = false;
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  function onKeyDown(e) {
    if (!openFlag) return;
    if (e.code === 'Space' || e.code === 'ArrowUp') {
      e.preventDefault();
      e.stopPropagation();
      triggerAction();
    } else if (e.code === 'Escape') {
      e.preventDefault();
      close();
    }
  }

  boardButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const b = BOARDS.find((x) => x.id === btn.dataset.board);
      if (!b) return;
      selectedBoard = b;
      boardButtons.forEach((el) => el.classList.toggle('is-active', el === btn));
      if (state.phase === 'ready') syncHud();
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', close);
  if (startBtn) startBtn.addEventListener('click', startRun);
  if (actionBtn) actionBtn.addEventListener('click', triggerAction);
  if (restartBtn) restartBtn.addEventListener('click', startRun);
  canvas.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    triggerAction();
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
