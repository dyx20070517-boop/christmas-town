import * as THREE from 'three';

const STORAGE_KEY = 'christmas_town_postcards_v1';

const CARD_TEMPLATES = [
  {
    id: 'winter-moonlight',
    name: '冬夜月光',
    stockBg: '#f4efe2',
    borderInk: '#93a6b7',
    accentGold: '#c9a252',
    defaultBody: 'Under the same winter moon,\nsending you warm wishes\nand quiet starlight.',
    cnHint: '圣诞快乐，愿冬夜星月常伴你左右。'
  },
  {
    id: 'forest-letter',
    name: '森林来信',
    stockBg: '#c9d6c6',
    borderInk: '#5c725e',
    accentGold: '#c69e4a',
    defaultBody: 'A little letter from the woods,\nwishing you quiet mornings\nand gentle winter magic.',
    cnHint: '森林寄来一封暖信，愿冬日晨昏皆有温柔魔法。'
  },
  {
    id: 'gift-atelier',
    name: '礼物工坊',
    stockBg: '#7a191b',
    borderInk: '#e3bf76',
    accentGold: '#dfb96c',
    defaultBody: 'Wrapped with warmth and cheer,\nmay every little surprise\nbrighten your winter days.',
    cnHint: '把暖意与欢喜包进礼物盒，愿每个惊喜照亮冬天。'
  },
  {
    id: 'snow-town',
    name: '雪落小镇',
    stockBg: '#bdd1e4',
    borderInk: '#64819e',
    accentGold: '#ccaa5c',
    defaultBody: 'From a little town under snow,\nmay warm lights find you\nwherever this winter goes.',
    cnHint: '来自雪落小镇的问候，愿万家灯火为你点亮。'
  }
];

const PAPER_STOCKS = {
  watercolor: { label: '冷压水彩纸', tint: 0xf7f2e7, roughness: 0.88, metalness: 0.02, bump: 0.020 },
  kraft: { label: '牛皮纸', tint: 0xd9be9a, roughness: 0.92, metalness: 0.01, bump: 0.024 },
  pearl: { label: '珠光卡纸', tint: 0xfcf9f4, roughness: 0.56, metalness: 0.14, bump: 0.010 }
};

const STICKER_DEFS = [
  { id: 'star', label: '金色星星', icon: '★', color: '#d7a846' },
  { id: 'sparkle', label: '闪光', icon: '✦', color: '#dfb85c' },
  { id: 'bell', label: '铃铛', icon: '🔔', color: '#d8a646' },
  { id: 'moon', label: '弯月', icon: '🌙', color: '#d7a846' },
  { id: 'snowflake', label: '雪花', icon: '❄', color: '#7fa4c8' },
  { id: 'cloud', label: '云朵', icon: '☁', color: '#c4cdd6' },
  { id: 'holly', label: '冬青', icon: '🌿', color: '#396846' },
  { id: 'tree', label: '小松树', icon: '🎄', color: '#2f5f42' },
  { id: 'gift', label: '礼物', icon: '🎁', color: '#b53137' },
  { id: 'bow', label: '蝴蝶结', icon: '🎀', color: '#c93c46' },
  { id: 'ginger', label: '姜饼人', icon: '🍪', color: '#ad6d3c' },
  { id: 'sock', label: '圣诞袜', icon: '🧦', color: '#b42c34' }
];

const PRESET_MESSAGES = [
  '圣诞快乐，愿你被温柔以待。',
  'Merry Christmas! Wishing you warm winter nights.',
  '愿所有美好如期而至，冬夜常暖。'
];

const FONT_CSS_MAP = {
  handwriting: 'italic 500 32px Georgia, "KaiTi", "STKaiti", serif',
  english: 'italic 500 30px "Times New Roman", Georgia, serif',
  song: '500 28px "SimSun", "Songti SC", Georgia, serif'
};

function createPaperBumpTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 4800; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    const r = 0.8 + Math.random() * 2.8;
    const shade = 104 + Math.floor(Math.random() * 52);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createStudioBackdropTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(256, 230, 40, 256, 256, 360);
  g.addColorStop(0, '#fcfbf9');
  g.addColorStop(0.55, '#f6f3ee');
  g.addColorStop(1, '#ece7df');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShadowBlobTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 124);
  g.addColorStop(0, 'rgba(38, 28, 18, 0.20)');
  g.addColorStop(0.5, 'rgba(38, 28, 18, 0.08)');
  g.addColorStop(1, 'rgba(38, 28, 18, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

// Drawing Helpers for Tactile Gold-Foil & Vintage Print Aesthetics
function drawStarPoints(ctx, cx, cy, outerR, innerR, points, fill, stroke = null) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i * Math.PI) / points - Math.PI / 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  if (fill) {
    ctx.fillStyle = fill;
    ctx.fill();
  }
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

function drawSnowflakeVector(ctx, cx, cy, r, color, lw = 2.2) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + cos * r, cy + sin * r);
    ctx.stroke();

    const bx = cx + cos * r * 0.62;
    const by = cy + sin * r * 0.62;
    const bLen = r * 0.28;
    ctx.beginPath();
    ctx.moveTo(bx + Math.cos(a + 0.7) * bLen, by + Math.sin(a + 0.7) * bLen);
    ctx.lineTo(bx, by);
    ctx.lineTo(bx + Math.cos(a - 0.7) * bLen, by + Math.sin(a - 0.7) * bLen);
    ctx.stroke();
  }
  ctx.restore();
}

function drawHollyCluster(ctx, cx, cy, scale = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  [
    { rot: -0.55, len: 36 },
    { rot: 0.45, len: 34 },
    { rot: 2.35, len: 28 }
  ].forEach((leaf) => {
    ctx.save();
    ctx.rotate(leaf.rot);
    ctx.fillStyle = '#336140';
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(leaf.len * 0.5, -15, leaf.len, 0);
    ctx.quadraticCurveTo(leaf.len * 0.5, 15, 0, 0);
    ctx.fill();
    ctx.strokeStyle = '#7da57d';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(4, 0);
    ctx.lineTo(leaf.len - 4, 0);
    ctx.stroke();
    ctx.restore();
  });
  [
    [-4, -3],
    [5, -2],
    [0, 5]
  ].forEach(([bx, by]) => {
    ctx.fillStyle = '#bd2a2e';
    ctx.beginPath();
    ctx.arc(bx, by, 5.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.65)';
    ctx.beginPath();
    ctx.arc(bx - 1.5, by - 1.5, 1.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();
}

function drawCreamBow(ctx, cx, cy, scale = 1, ribbonFill = '#f5eedc', strokeCol = '#c49b46') {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.fillStyle = ribbonFill;
  ctx.strokeStyle = strokeCol;
  ctx.lineWidth = 2.4;

  // Hanging tails
  ctx.beginPath();
  ctx.moveTo(-6, 4);
  ctx.lineTo(-26, 44);
  ctx.lineTo(-10, 36);
  ctx.lineTo(-1, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(6, 4);
  ctx.lineTo(26, 44);
  ctx.lineTo(10, 36);
  ctx.lineTo(1, 8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Side loops
  [-1, 1].forEach((dir) => {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(dir * 26, -26, dir * 56, -18, dir * 48, 8);
    ctx.bezierCurveTo(dir * 42, 22, dir * 16, 12, 0, 2);
    ctx.fill();
    ctx.stroke();
  });

  // Center knot
  ctx.beginPath();
  ctx.ellipse(0, 0, 10, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawPineTree2D(ctx, cx, baseY, w, h, dark = '#244d38', light = '#3a6f51', snow = true) {
  const layers = 4;
  for (let i = 0; i < layers; i++) {
    const t0 = i / layers;
    const t1 = (i + 1) / layers;
    const yTop = baseY - h * (1 - t0 * 0.72);
    const yBot = baseY - h * (1 - t1) + h * 0.08;
    const halfW = w * (0.28 + t1 * 0.42);
    ctx.fillStyle = i % 2 === 0 ? dark : light;
    ctx.beginPath();
    ctx.moveTo(cx, yTop);
    ctx.lineTo(cx - halfW, yBot);
    ctx.lineTo(cx + halfW, yBot);
    ctx.closePath();
    ctx.fill();
    if (snow) {
      ctx.fillStyle = 'rgba(252,250,245,0.88)';
      ctx.beginPath();
      ctx.moveTo(cx, yTop);
      ctx.lineTo(cx - halfW * 0.56, yTop + (yBot - yTop) * 0.46);
      ctx.quadraticCurveTo(cx, yTop + (yBot - yTop) * 0.35, cx + halfW * 0.56, yTop + (yBot - yTop) * 0.46);
      ctx.closePath();
      ctx.fill();
    }
  }
}

function drawPaperStipple(ctx, w, h, alpha = 0.045) {
  for (let i = 0; i < 1600; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    ctx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(85,70,48,${alpha * 0.85})`;
    ctx.fillRect(x, y, 2, 2);
  }
}

function paintCardFrontTexture(templateId) {
  const W = 768;
  const H = 1050;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  const tpl = CARD_TEMPLATES.find((t) => t.id === templateId) || CARD_TEMPLATES[0];

  ctx.fillStyle = tpl.stockBg;
  ctx.fillRect(0, 0, W, H);
  drawPaperStipple(ctx, W, H, templateId === 'gift-atelier' ? 0.03 : 0.045);

  // Subtle decorative border frame
  ctx.strokeStyle = tpl.borderInk;
  ctx.lineWidth = 2.5;
  ctx.strokeRect(32, 32, W - 64, H - 64);
  ctx.lineWidth = 1.2;
  ctx.strokeRect(42, 42, W - 84, H - 84);

  if (templateId === 'winter-moonlight') {
    // Die-cut arched midnight sky window
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(164, 670);
    ctx.lineTo(164, 345);
    ctx.arc(W / 2, 345, 220, Math.PI, 0, false);
    ctx.lineTo(604, 670);
    ctx.closePath();
    ctx.clip();

    const skyGrad = ctx.createLinearGradient(0, 120, 0, 680);
    skyGrad.addColorStop(0, '#182c4e');
    skyGrad.addColorStop(0.65, '#355079');
    skyGrad.addColorStop(1, '#9ab2cb');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(150, 110, 480, 580);

    // Stars inside arch sky
    for (let i = 0; i < 110; i++) {
      ctx.fillStyle = i % 5 === 0 ? '#f6d887' : 'rgba(255,252,240,0.88)';
      ctx.beginPath();
      ctx.arc(170 + Math.random() * 430, 125 + Math.random() * 340, 1 + Math.random() * 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    // Distant mountains
    ctx.fillStyle = '#4e6788';
    ctx.beginPath();
    ctx.moveTo(150, 530);
    ctx.lineTo(290, 435);
    ctx.lineTo(420, 500);
    ctx.lineTo(540, 420);
    ctx.lineTo(630, 520);
    ctx.lineTo(630, 680);
    ctx.lineTo(150, 680);
    ctx.closePath();
    ctx.fill();

    // Snowy rolling hills
    ctx.fillStyle = '#f3eee4';
    ctx.beginPath();
    ctx.moveTo(150, 550);
    ctx.quadraticCurveTo(320, 510, 460, 545);
    ctx.quadraticCurveTo(560, 565, 620, 535);
    ctx.lineTo(620, 690);
    ctx.lineTo(150, 690);
    ctx.closePath();
    ctx.fill();

    // Cozy lit snow cottage inside window
    ctx.fillStyle = '#e8dcc7';
    ctx.fillRect(285, 525, 118, 66);
    ctx.fillStyle = '#755342';
    ctx.beginPath();
    ctx.moveTo(272, 528);
    ctx.lineTo(344, 482);
    ctx.lineTo(416, 528);
    ctx.closePath();
    ctx.fill();
    // Snow roof
    ctx.fillStyle = '#fbf7ef';
    ctx.beginPath();
    ctx.moveTo(268, 528);
    ctx.lineTo(344, 476);
    ctx.lineTo(420, 528);
    ctx.lineTo(405, 534);
    ctx.lineTo(344, 492);
    ctx.lineTo(282, 534);
    ctx.closePath();
    ctx.fill();
    // Warm glowing cottage windows
    ctx.fillStyle = '#ffd26d';
    ctx.fillRect(306, 544, 24, 24);
    ctx.fillRect(356, 544, 24, 24);

    // Small gold crescent inside sky
    ctx.fillStyle = '#e7c46a';
    ctx.beginPath();
    ctx.arc(482, 250, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#243c64';
    ctx.beginPath();
    ctx.arc(468, 242, 23, 0, Math.PI * 2);
    ctx.fill();

    drawPineTree2D(ctx, 215, 635, 92, 165, '#3b5c49', '#51765f', true);
    drawPineTree2D(ctx, 560, 645, 76, 130, '#3b5c49', '#51765f', true);
    ctx.restore();

    // Embossed arch border rim
    ctx.strokeStyle = '#d6cebe';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(164, 670);
    ctx.lineTo(164, 345);
    ctx.arc(W / 2, 345, 220, Math.PI, 0, false);
    ctx.lineTo(604, 670);
    ctx.stroke();

    // Large gold-foil crescent moon top-left
    ctx.save();
    const foilGrad = ctx.createLinearGradient(82, 95, 195, 235);
    foilGrad.addColorStop(0, '#f3dc8d');
    foilGrad.addColorStop(0.5, '#c99f45');
    foilGrad.addColorStop(1, '#ecd07f');
    ctx.fillStyle = foilGrad;
    ctx.beginPath();
    ctx.arc(150, 175, 68, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = tpl.stockBg;
    ctx.beginPath();
    ctx.arc(178, 165, 56, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Puffy white clouds overlapping moon & arch
    [
      [175, 282, 1.0],
      [585, 425, 0.92]
    ].forEach(([cx, cy, sc]) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(sc, sc);
      ctx.fillStyle = '#fbf9f4';
      [[-32, 8, 28], [0, -8, 36], [36, 8, 28], [0, 14, 48]].forEach(([ox, oy, r]) => {
        ctx.beginPath();
        ctx.arc(ox, oy, r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    });

    // Top-right gold ribbon & bell
    drawCreamBow(ctx, 608, 145, 1.05, '#f6efde', '#c59d45');
    ctx.fillStyle = '#dcb55a';
    ctx.strokeStyle = '#9f782b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(608, 166);
    ctx.quadraticCurveTo(585, 200, 580, 215);
    ctx.lineTo(636, 215);
    ctx.quadraticCurveTo(631, 200, 608, 166);
    ctx.fill();
    ctx.stroke();

    // Ribbon banner across bottom of arch
    ctx.fillStyle = '#f8f3e7';
    ctx.strokeStyle = '#c59e48';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(128, 706);
    ctx.quadraticCurveTo(384, 760, 640, 706);
    ctx.lineTo(656, 742);
    ctx.quadraticCurveTo(384, 796, 112, 742);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    drawCreamBow(ctx, W / 2, 728, 1.25, '#faf5e9', '#c49d47');
    drawHollyCluster(ctx, 195, 650, 1.35);

    // Wrapped gift box on bottom right
    ctx.fillStyle = '#f5f0e6';
    ctx.strokeStyle = '#c5b8a4';
    ctx.lineWidth = 2;
    ctx.fillRect(510, 622, 100, 86);
    ctx.strokeRect(510, 622, 100, 86);
    ctx.fillStyle = '#bd9748';
    ctx.fillRect(552, 622, 16, 86);
    ctx.fillRect(510, 658, 100, 14);
    drawCreamBow(ctx, 560, 616, 0.72, '#bd9748', '#8d6d28');

    // Bottom snowflake + sparkles
    drawSnowflakeVector(ctx, W / 2, 875, 42, '#b9964a', 2.6);
    drawStarPoints(ctx, 648, 295, 22, 6, 8, '#cfab56');
    drawStarPoints(ctx, 290, 875, 13, 3.5, 4, '#cfab56');
    drawStarPoints(ctx, 478, 875, 13, 3.5, 4, '#cfab56');
  } else if (templateId === 'forest-letter') {
    // Sage-green cardstock arch window with misty snowy pines
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(175, 675);
    ctx.lineTo(175, 340);
    ctx.arc(W / 2, 340, 209, Math.PI, 0, false);
    ctx.lineTo(593, 675);
    ctx.closePath();
    ctx.clip();

    const fg = ctx.createLinearGradient(0, 120, 0, 680);
    fg.addColorStop(0, '#1b3526');
    fg.addColorStop(0.65, '#466752');
    fg.addColorStop(1, '#bccabb');
    ctx.fillStyle = fg;
    ctx.fillRect(160, 120, 450, 570);

    for (let i = 0; i < 85; i++) {
      ctx.fillStyle = 'rgba(255,253,245,0.85)';
      ctx.beginPath();
      ctx.arc(180 + Math.random() * 410, 135 + Math.random() * 420, 1.2 + Math.random() * 2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#eff2eb';
    ctx.beginPath();
    ctx.moveTo(160, 565);
    ctx.quadraticCurveTo(360, 515, 610, 575);
    ctx.lineTo(610, 690);
    ctx.lineTo(160, 690);
    ctx.closePath();
    ctx.fill();

    // Glowing little cabin tucked among pines
    ctx.fillStyle = '#6f513b';
    ctx.fillRect(352, 515, 58, 44);
    ctx.fillStyle = '#ffe082';
    ctx.fillRect(370, 528, 22, 22);
    drawPineTree2D(ctx, 250, 650, 118, 240, '#23422f', '#355b43', true);
    drawPineTree2D(ctx, 495, 620, 90, 175, '#2b4f39', '#3f6a4f', true);
    ctx.restore();

    // Hanging lantern & red robin on right edge of arch
    ctx.fillStyle = '#d3a54d';
    ctx.fillRect(584, 215, 36, 52);
    ctx.fillStyle = '#ffe58f';
    ctx.fillRect(590, 224, 24, 34);
    drawCreamBow(ctx, 602, 185, 0.85, '#f6f1e4', '#c59e48');

    // Robin perched on right branch
    ctx.fillStyle = '#795548';
    ctx.beginPath();
    ctx.ellipse(575, 422, 22, 16, -0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d8432e';
    ctx.beginPath();
    ctx.arc(566, 426, 12, 0, Math.PI * 2);
    ctx.fill();
    drawHollyCluster(ctx, 560, 492, 1.3);

    // Cream envelope sealed with crimson wax stamp at bottom right of arch
    ctx.save();
    ctx.translate(515, 635);
    ctx.rotate(-0.18);
    ctx.fillStyle = '#f8f2e5';
    ctx.strokeStyle = '#d1c4ad';
    ctx.lineWidth = 2;
    ctx.fillRect(-64, -40, 128, 80);
    ctx.strokeRect(-64, -40, 128, 80);
    ctx.beginPath();
    ctx.moveTo(-64, -40);
    ctx.lineTo(0, 8);
    ctx.lineTo(64, -40);
    ctx.stroke();
    ctx.fillStyle = '#a8222a';
    ctx.beginPath();
    ctx.arc(0, 6, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    drawCreamBow(ctx, W / 2, 725, 1.2, '#f8f3e6', '#c59e48');
    // Lower sage wreath emblem
    ctx.strokeStyle = '#40664a';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.arc(W / 2, 875, 42, 0, Math.PI * 2);
    ctx.stroke();
    drawHollyCluster(ctx, W / 2 + 28, 845, 0.85);
  } else if (templateId === 'gift-atelier') {
    // Deep crimson festive shopfront awning & glowing Christmas tree window
    ctx.fillStyle = '#531214';
    ctx.fillRect(108, 175, W - 216, 695);

    // Striped red-and-white awning across top
    const stripeW = (W - 216) / 9;
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = i % 2 === 0 ? '#a92228' : '#f7f2e7';
      ctx.fillRect(108 + i * stripeW, 135, stripeW + 1, 78);
      ctx.beginPath();
      ctx.arc(108 + (i + 0.5) * stripeW, 213, stripeW * 0.5, 0, Math.PI);
      ctx.fill();
    }

    // Window pane frame glowing warmly
    const wg = ctx.createRadialGradient(W / 2, 510, 40, W / 2, 510, 320);
    wg.addColorStop(0, '#2a414d');
    wg.addColorStop(0.55, '#192a36');
    wg.addColorStop(1, '#0d1820');
    ctx.fillStyle = wg;
    ctx.fillRect(156, 255, W - 312, 520);

    // Lit Christmas Tree centered in window
    drawPineTree2D(ctx, W / 2, 725, 290, 410, '#215639', '#31724c', false);
    drawStarPoints(ctx, W / 2, 305, 24, 9, 5, '#f2cc64');
    [
      [345, 435], [418, 468], [320, 540], [435, 575], [384, 620], [312, 650], [452, 668]
    ].forEach(([ox, oy], idx) => {
      ctx.fillStyle = idx % 2 === 0 ? '#d83b41' : '#f4cf6e';
      ctx.beginPath();
      ctx.arc(ox, oy, 11, 0, Math.PI * 2);
      ctx.fill();
    });

    // Mullion grid bars
    ctx.fillStyle = '#331c18';
    ctx.fillRect(W / 2 - 7, 255, 14, 520);
    ctx.fillRect(156, 512, W - 312, 12);

    // Wooden windowsill ledge with teddy bear, gingerbread man & wrapped gifts
    ctx.fillStyle = '#6c4330';
    ctx.fillRect(118, 765, W - 236, 42);

    // Teddy bear sitting on sill
    ctx.fillStyle = '#b47948';
    ctx.beginPath();
    ctx.arc(384, 718, 42, 0, Math.PI * 2);
    ctx.arc(384, 658, 32, 0, Math.PI * 2);
    ctx.arc(356, 632, 13, 0, Math.PI * 2);
    ctx.arc(412, 632, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#b92b30';
    ctx.fillRect(364, 684, 40, 12);

    // Wrapped gifts + hanging stocking
    ctx.fillStyle = '#c83439';
    ctx.fillRect(205, 675, 92, 90);
    ctx.fillStyle = '#e7c469';
    ctx.fillRect(243, 675, 16, 90);
    ctx.fillStyle = '#477656';
    ctx.fillRect(492, 686, 86, 79);
    ctx.fillStyle = '#d3373d';
    ctx.fillRect(527, 686, 16, 79);
    // Stocking top right
    ctx.fillStyle = '#b9262d';
    ctx.fillRect(615, 228, 36, 62);
    ctx.beginPath();
    ctx.arc(642, 290, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fbf7ef';
    ctx.fillRect(611, 222, 44, 16);
  } else {
    // snow-town: Powder-blue cardstock with lush circular evergreen wreath & snowy European town
    ctx.save();
    ctx.beginPath();
    ctx.arc(W / 2, 470, 248, 0, Math.PI * 2);
    ctx.clip();

    const sg = ctx.createLinearGradient(0, 210, 0, 720);
    sg.addColorStop(0, '#2c4a6b');
    sg.addColorStop(0.55, '#6889ac');
    sg.addColorStop(1, '#dce5ef');
    ctx.fillStyle = sg;
    ctx.fillRect(120, 210, 540, 530);

    for (let i = 0; i < 95; i++) {
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.beginPath();
      ctx.arc(140 + Math.random() * 490, 220 + Math.random() * 260, 1.2 + Math.random() * 2.1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Distant church spire + snowy gabled European town houses + stone bridge
    ctx.fillStyle = '#9aa8b8';
    ctx.fillRect(365, 350, 38, 130);
    ctx.beginPath();
    ctx.moveTo(358, 350);
    ctx.lineTo(384, 272);
    ctx.lineTo(410, 350);
    ctx.closePath();
    ctx.fill();

    [
      [215, 455, 76, 85, '#d6ceb8'],
      [300, 440, 62, 100, '#c6997a'],
      [415, 448, 72, 92, '#dfd5be'],
      [496, 462, 68, 78, '#b5c2cc']
    ].forEach(([hx, hy, hw, hh, col]) => {
      ctx.fillStyle = col;
      ctx.fillRect(hx, hy, hw, hh);
      ctx.fillStyle = '#f8f5ef';
      ctx.beginPath();
      ctx.moveTo(hx - 6, hy);
      ctx.lineTo(hx + hw / 2, hy - 34);
      ctx.lineTo(hx + hw + 6, hy);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#ffd778';
      ctx.fillRect(hx + 14, hy + 20, 14, 18);
      ctx.fillRect(hx + hw - 28, hy + 20, 14, 18);
    });

    // Arched stone bridge & snowy foreground
    ctx.fillStyle = '#939da8';
    ctx.fillRect(140, 560, 490, 80);
    ctx.fillStyle = '#4c6d8e';
    ctx.beginPath();
    ctx.arc(W / 2, 645, 76, Math.PI, 0, false);
    ctx.fill();
    ctx.fillStyle = '#f5f4f0';
    ctx.fillRect(130, 635, 510, 95);
    ctx.restore();

    // Thick evergreen & holly circular wreath border
    for (let i = 0; i < 42; i++) {
      const a = (i / 42) * Math.PI * 2;
      const wx = W / 2 + Math.cos(a) * 255;
      const wy = 470 + Math.sin(a) * 255;
      ctx.fillStyle = i % 2 === 0 ? '#27573b' : '#3a6f4f';
      ctx.beginPath();
      ctx.ellipse(wx, wy, 28, 16, a + Math.PI / 2, 0, Math.PI * 2);
      ctx.fill();
      if (i % 4 === 0) {
        ctx.fillStyle = '#c82b31';
        ctx.beginPath();
        ctx.arc(wx + 5, wy + 3, 6.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Foreground cheerful snowman on bottom left
    ctx.fillStyle = '#faf8f4';
    ctx.beginPath();
    ctx.arc(235, 755, 36, 0, Math.PI * 2);
    ctx.arc(235, 704, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c23338';
    ctx.fillRect(216, 720, 38, 10);
    ctx.fillRect(218, 668, 34, 16);

    drawCreamBow(ctx, W / 2, 200, 1.35, '#fbf6eb', '#c8a34c');
    drawSnowflakeVector(ctx, W / 2, 868, 42, '#f9f6ee', 2.8);
    drawStarPoints(ctx, 175, 225, 16, 4, 4, '#d9b55b');
    drawStarPoints(ctx, 600, 225, 16, 4, 4, '#d9b55b');
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { canvas: c, texture: tex };
}

function paintInsideLeftTexture(templateId, stockId) {
  const W = 768;
  const H = 1050;
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const ctx = c.getContext('2d');
  const stock = PAPER_STOCKS[stockId] || PAPER_STOCKS.watercolor;
  ctx.fillStyle = '#' + stock.tint.toString(16).padStart(6, '0');
  ctx.fillRect(0, 0, W, H);
  drawPaperStipple(ctx, W, H, 0.04);

  // Inner embossed subtle medallion plate (matched to 3dcards.theliang.com)
  const cx = W / 2;
  const cy = 445;

  if (templateId === 'winter-moonlight' || templateId === 'snow-town') {
    const colA = templateId === 'winter-moonlight' ? '#aebecf' : '#96b4d2';
    const colB = templateId === 'winter-moonlight' ? '#a5b59f' : '#c8d8e6';
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(a);
      ctx.fillStyle = i % 2 === 0 ? colA : colB;
      ctx.beginPath();
      ctx.moveTo(0, -18);
      ctx.lineTo(-26, -110);
      ctx.lineTo(0, -165);
      ctx.lineTo(26, -110);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle = '#caa24b';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 48, 0, Math.PI * 2);
    ctx.stroke();
    drawStarPoints(ctx, cx, cy, 38, 12, 8, '#d4af55');
  } else if (templateId === 'forest-letter') {
    for (let i = 0; i < 28; i++) {
      const a = (i / 28) * Math.PI * 2;
      const rx = cx + Math.cos(a) * 118;
      const ry = cy + Math.sin(a) * 118;
      ctx.fillStyle = i % 2 === 0 ? '#2b593c' : '#3e7350';
      ctx.beginPath();
      ctx.ellipse(rx, ry, 28, 14, a + 1.1, 0, Math.PI * 2);
      ctx.fill();
      if (i % 3 === 0) {
        ctx.fillStyle = '#bd2c31';
        ctx.beginPath();
        ctx.arc(rx + 6, ry + 4, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    drawStarPoints(ctx, cx, cy, 46, 15, 8, '#d5af57');
  } else {
    // gift-atelier: holly bauble wreath medallion
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const rx = cx + Math.cos(a) * 115;
      const ry = cy + Math.sin(a) * 115;
      ctx.fillStyle = '#2d5c3f';
      ctx.beginPath();
      ctx.ellipse(rx, ry, 25, 13, a + 0.9, 0, Math.PI * 2);
      ctx.fill();
      if (i % 3 === 0) {
        ctx.fillStyle = '#c4292e';
        ctx.beginPath();
        ctx.arc(rx, ry, 6.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.fillStyle = '#fbf6e9';
    ctx.strokeStyle = '#caa148';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx, cy, 88, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    drawCreamBow(ctx, cx, cy - 115, 1.05, '#f6eedc', '#c39c44');
    drawStarPoints(ctx, cx, cy, 52, 16, 8, '#d7b258');
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { canvas: c, texture: tex };
}

function paintInsideRightCanvas(targetCanvas, cardState) {
  const W = targetCanvas.width;
  const H = targetCanvas.height;
  const ctx = targetCanvas.getContext('2d');
  const stock = PAPER_STOCKS[cardState.paperStock] || PAPER_STOCKS.watercolor;
  const baseHex = '#' + stock.tint.toString(16).padStart(6, '0');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, W, H);
  drawPaperStipple(ctx, W, H, 0.035);

  // Subtle recessed cream letter panel border
  ctx.strokeStyle = 'rgba(135, 118, 92, 0.30)';
  ctx.lineWidth = 2;
  ctx.strokeRect(54, 58, W - 108, H - 116);

  // Typography
  ctx.fillStyle = '#332b24';
  const baseFont = FONT_CSS_MAP[cardState.fontStyle] || FONT_CSS_MAP.handwriting;
  ctx.font = baseFont;
  ctx.textBaseline = 'top';

  const marginL = 104;
  const maxTextW = W - 208;
  let y = 175;

  const recipient = (cardState.recipient || '').trim();
  if (recipient) {
    ctx.textAlign = 'left';
    ctx.fillText(`Dear ${recipient},`, marginL, y);
    y += 66;
  }

  // Word wrap / line break rendering
  const paragraphs = String(cardState.message || '').split('\n');
  ctx.textAlign = 'center';
  for (const para of paragraphs) {
    let line = '';
    const chars = Array.from(para);
    for (const ch of chars) {
      const test = line + ch;
      if (ctx.measureText(test).width > maxTextW && line.length > 0) {
        ctx.fillText(line, W / 2, y);
        y += 46;
        line = ch === ' ' ? '' : ch;
      } else {
        line = test;
      }
    }
    ctx.fillText(line, W / 2, y);
    y += 48;
  }

  const sender = (cardState.sender || '').trim();
  if (sender) {
    ctx.textAlign = 'right';
    ctx.fillText(`— ${sender}`, W - marginL, Math.max(y + 28, 725));
  }

  // Subtle template motif near bottom center of right page
  if (cardState.templateId === 'gift-atelier') {
    ctx.save();
    ctx.translate(W / 2, 875);
    [-0.45, 0.45].forEach((rot) => {
      ctx.save();
      ctx.rotate(rot);
      ctx.strokeStyle = '#c83439';
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 32);
      ctx.lineTo(0, -18);
      ctx.arc(-10, -18, 10, 0, Math.PI, true);
      ctx.stroke();
      ctx.restore();
    });
    ctx.restore();
  } else {
    drawStarPoints(ctx, W / 2, 875, 22, 6, 8, '#cfab56');
  }

  // Draw User Stickers
  for (const st of cardState.stickers || []) {
    const def = STICKER_DEFS.find((d) => d.id === st.id) || STICKER_DEFS[0];
    ctx.save();
    ctx.translate((st.x ?? 0.5) * W, (st.y ?? 0.5) * H);
    ctx.rotate(((st.rot ?? 0) * Math.PI) / 180);
    const sc = st.scale ?? 1.0;
    ctx.scale(sc, sc);
    if (st.id === 'star') drawStarPoints(ctx, 0, 0, 28, 11, 5, '#dfb350', '#9f7b2a');
    else if (st.id === 'sparkle') drawStarPoints(ctx, 0, 0, 26, 7, 4, '#e0ba58');
    else if (st.id === 'snowflake') drawSnowflakeVector(ctx, 0, 0, 26, '#7ba2c7', 3);
    else if (st.id === 'holly') drawHollyCluster(ctx, -10, 0, 0.9);
    else if (st.id === 'bow') drawCreamBow(ctx, 0, -4, 0.72, '#c83842', '#8f1f27');
    else if (st.id === 'tree') drawPineTree2D(ctx, 0, 28, 44, 58, '#285a3d', '#3e7754', true);
    else {
      ctx.font = '46px "Segoe UI Emoji", "Apple Color Emoji", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(def.icon, 0, 0);
    }
    ctx.restore();
  }
}

function paintEnvelopeTexture(stockId, targetCanvas) {
  const c = targetCanvas || document.createElement('canvas');
  c.width = 768;
  c.height = 600;
  const ctx = c.getContext('2d');
  const stock = PAPER_STOCKS[stockId] || PAPER_STOCKS.watercolor;
  const hex = '#' + stock.tint.toString(16).padStart(6, '0');
  ctx.fillStyle = hex;
  ctx.fillRect(0, 0, 768, 600);
  drawPaperStipple(ctx, 768, 600, 0.045);

  // Subtle diagonal envelope fold creases
  ctx.strokeStyle = 'rgba(110, 90, 68, 0.24)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, 600);
  ctx.lineTo(384, 305);
  ctx.lineTo(768, 600);
  ctx.stroke();

  // Top flap triangle slightly shaded
  ctx.fillStyle = 'rgba(255, 252, 246, 0.26)';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(384, 332);
  ctx.lineTo(768, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(105, 85, 62, 0.28)';
  ctx.lineWidth = 3;
  ctx.stroke();
  return c;
}

export function createChristmasPostcards({ onPlayChime, onShowToast } = {}) {
  const overlay = document.getElementById('postcard-overlay');
  if (!overlay) {
    return {
      open: () => {},
      close: () => {},
      isOpen: () => false,
      resize: () => {},
      render: () => {},
      destroy: () => {}
    };
  }

  // DOM References
  const breadcrumbEl = document.getElementById('pc-breadcrumb');
  const btnOutbox = document.getElementById('btn-pc-outbox');
  const outboxCountEl = document.getElementById('pc-outbox-count');
  const btnClose = document.getElementById('btn-pc-close');
  const btnBackBrowse = document.getElementById('btn-pc-back-browse');
  const btnNextStep = document.getElementById('btn-pc-next-step');

  const browseDock = document.getElementById('pc-browse-dock');
  const thumbBtns = Array.from(document.querySelectorAll('.pc-thumb-btn'));
  const btnToggleFold = document.getElementById('btn-pc-toggle-fold');
  const btnStartMake = document.getElementById('btn-pc-start-make');

  const studioShell = document.getElementById('pc-studio-shell');
  const railBtns = Array.from(document.querySelectorAll('.pc-rail-btn'));
  const studioPanelTitle = document.getElementById('pc-studio-panel-title');
  const studioPanelBody = document.getElementById('pc-studio-panel-body');
  const zoomLabel = document.getElementById('pc-zoom-label');
  const btnZoomOut = document.getElementById('btn-pc-zoom-out');
  const btnZoomIn = document.getElementById('btn-pc-zoom-in');
  const btnStudioFold = document.getElementById('btn-pc-studio-fold');
  const btnPreviewToggle = document.getElementById('btn-pc-preview');

  const sealPanel = document.getElementById('pc-seal-panel');
  const sealHoldPrompt = document.getElementById('pc-seal-hold-prompt');
  const btnHoldSeal = document.getElementById('btn-pc-hold-seal');
  const sealHoldBar = document.getElementById('pc-seal-hold-bar');
  const deliveryPanel = document.getElementById('pc-delivery-panel');
  const deliveryTitle = document.getElementById('pc-delivery-title');
  const timingBtns = Array.from(document.querySelectorAll('.pc-timing-btn'));
  const customDateInput = document.getElementById('pc-custom-date');
  const btnSubmitOutbox = document.getElementById('btn-pc-send-outbox');
  const btnExportPng = document.getElementById('btn-pc-export-png');

  const outboxDrawer = document.getElementById('pc-outbox-drawer');
  const outboxListEl = document.getElementById('pc-outbox-list');
  const btnCloseOutbox = document.getElementById('btn-pc-outbox-close');

  // Audio Helper (soft paper rustle & wax stamp chime)
  let audioCtx = null;
  let musicPlaying = false;
  let customAudioEl = null;
  let musicTimer = null;

  function ensureAudioCtx() {
    if (!audioCtx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) audioCtx = new AC();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    return audioCtx;
  }

  function playPaperRustle() {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const len = Math.floor(ctx.sampleRate * 0.16);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.sin((i / len) * Math.PI) * 0.14;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800;
    filter.Q.value = 1.2;
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.16);
    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
  }

  function playMusicBoxTick(freq) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    g.gain.setValueAtTime(0.06, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + 0.55);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.56);
  }

  const SILENT_NIGHT_NOTES = [392, 440, 392, 329.6, 392, 440, 392, 329.6, 587.3, 587.3, 493.9, 523.3, 523.3, 392];
  let melodyIdx = 0;

  function setMusicEnabled(enabled) {
    musicPlaying = enabled;
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
    if (customAudioEl) {
      if (enabled) customAudioEl.play().catch(() => {});
      else customAudioEl.pause();
    } else if (enabled) {
      playMusicBoxTick(SILENT_NIGHT_NOTES[melodyIdx % SILENT_NIGHT_NOTES.length]);
      melodyIdx += 1;
      musicTimer = setInterval(() => {
        if (!openFlag || !musicPlaying) return;
        playMusicBoxTick(SILENT_NIGHT_NOTES[melodyIdx % SILENT_NIGHT_NOTES.length]);
        melodyIdx += 1;
      }, 680);
    }
  }

  // Dedicated 3D Paper-Craft Gallery Scene (`#FAF9F7` aesthetic)
  const pcScene = new THREE.Scene();
  pcScene.background = new THREE.Color(0xfaf9f7);
  const pcCamera = new THREE.PerspectiveCamera(34, window.innerWidth / Math.max(1, window.innerHeight), 0.1, 40);
  pcCamera.position.set(0, 0.25, 8.6);

  const hemiLight = new THREE.HemisphereLight(0xfffef8, 0xd8cfc2, 1.15);
  const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.35);
  keyLight.position.set(3.2, 5.4, 6.2);
  const fillLight = new THREE.DirectionalLight(0xeaf0fa, 0.55);
  fillLight.position.set(-4.5, 2.0, 4.0);
  const rimLight = new THREE.DirectionalLight(0xffe8b5, 0.65);
  rimLight.position.set(0.8, 3.8, -3.5);
  pcScene.add(hemiLight, keyLight, fillLight, rimLight);

  const studioBackdrop = new THREE.Mesh(
    new THREE.PlaneGeometry(36, 22),
    new THREE.MeshBasicMaterial({ map: createStudioBackdropTexture(), depthWrite: false })
  );
  studioBackdrop.position.set(0, 0, -4.5);
  pcScene.add(studioBackdrop);

  const paperBumpTex = createPaperBumpTexture();
  const floorShadowTex = createShadowBlobTexture();

  // Prebuild Front + Inside-Left textures for the 4 templates
  const frontTexCache = {};
  const leftTexCache = {};
  CARD_TEMPLATES.forEach((t) => {
    frontTexCache[t.id] = paintCardFrontTexture(t.id);
    leftTexCache[t.id] = paintInsideLeftTexture(t.id, 'watercolor');
  });

  const CARD_W = 2.42;
  const CARD_H = 3.32;
  const PLY_D = 0.024;

  // Build 4 fan-carousel cards (`browse` mode shows all 4, active is #0..#3)
  const fanGroup = new THREE.Group();
  pcScene.add(fanGroup);

  const fanCardEntries = CARD_TEMPLATES.map((tpl) => {
    const g = new THREE.Group();
    const edgeMat = new THREE.MeshStandardMaterial({
      color: 0xe9e1d2,
      roughness: 0.85,
      bumpMap: paperBumpTex,
      bumpScale: 0.012
    });
    const frontMat = new THREE.MeshStandardMaterial({
      map: frontTexCache[tpl.id].texture,
      roughness: 0.72,
      metalness: 0.10,
      bumpMap: paperBumpTex,
      bumpScale: 0.016
    });
    const cardMesh = new THREE.Mesh(new THREE.BoxGeometry(CARD_W, CARD_H, PLY_D), [
      edgeMat,
      edgeMat,
      edgeMat,
      edgeMat,
      frontMat,
      edgeMat
    ]);
    const sh = new THREE.Mesh(
      new THREE.PlaneGeometry(CARD_W * 1.12, 0.55),
      new THREE.MeshBasicMaterial({ map: floorShadowTex, transparent: true, opacity: 0.55, depthWrite: false })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.set(0, -CARD_H * 0.52 - 0.14, 0.05);
    g.add(cardMesh, sh);
    fanGroup.add(g);
    return { id: tpl.id, group: g, mesh: cardMesh };
  });

  // Hero Bi-Fold 3D Card (`used when opened in Browse OR throughout Make studio`)
  const heroGroup = new THREE.Group();
  heroGroup.visible = false;
  pcScene.add(heroGroup);

  const insideRightCanvas = document.createElement('canvas');
  insideRightCanvas.width = 768;
  insideRightCanvas.height = 1050;
  const insideRightTex = new THREE.CanvasTexture(insideRightCanvas);
  insideRightTex.colorSpace = THREE.SRGBColorSpace;

  const stockEdgeMat = new THREE.MeshStandardMaterial({
    color: 0xece3d3,
    roughness: 0.85,
    bumpMap: paperBumpTex,
    bumpScale: 0.014
  });
  const heroFrontMat = new THREE.MeshStandardMaterial({
    map: frontTexCache[CARD_TEMPLATES[0].id].texture,
    roughness: 0.68,
    metalness: 0.12,
    bumpMap: paperBumpTex,
    bumpScale: 0.018
  });
  const heroInsideLeftMat = new THREE.MeshStandardMaterial({
    map: leftTexCache[CARD_TEMPLATES[0].id].texture,
    roughness: 0.82,
    metalness: 0.04,
    bumpMap: paperBumpTex,
    bumpScale: 0.018
  });
  const heroInsideRightMat = new THREE.MeshStandardMaterial({
    map: insideRightTex,
    roughness: 0.84,
    metalness: 0.03,
    bumpMap: paperBumpTex,
    bumpScale: 0.018
  });

  const backWingPivot = new THREE.Group();
  const backWingMesh = new THREE.Mesh(new THREE.BoxGeometry(CARD_W, CARD_H, PLY_D), [
    stockEdgeMat,
    stockEdgeMat,
    stockEdgeMat,
    stockEdgeMat,
    heroInsideRightMat,
    stockEdgeMat
  ]);
  backWingMesh.position.set(CARD_W * 0.5, 0, -PLY_D * 0.5);
  backWingPivot.add(backWingMesh);

  const frontWingPivot = new THREE.Group();
  frontWingPivot.position.set(0, 0, PLY_D * 0.55);
  const frontWingMesh = new THREE.Mesh(new THREE.BoxGeometry(CARD_W, CARD_H, PLY_D), [
    stockEdgeMat,
    stockEdgeMat,
    stockEdgeMat,
    stockEdgeMat,
    heroFrontMat,
    heroInsideLeftMat
  ]);
  frontWingMesh.position.set(CARD_W * 0.5, 0, 0);
  frontWingPivot.add(frontWingMesh);

  // Subtle 3D raised embossed foil emblem inside-left page (casts relief depth when tilted!)
  const raisedEmblem = new THREE.Mesh(
    new THREE.CircleGeometry(0.46, 28),
    new THREE.MeshStandardMaterial({
      color: 0xd8b158,
      roughness: 0.28,
      metalness: 0.78,
      transparent: true,
      opacity: 0.22
    })
  );
  raisedEmblem.rotation.y = Math.PI;
  raisedEmblem.position.set(CARD_W * 0.5, 0.25, -PLY_D * 0.55);
  frontWingPivot.add(raisedEmblem);

  // Central crease shadow strip
  const creaseShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(0.14, CARD_H - 0.04),
    new THREE.MeshBasicMaterial({ color: 0x3b2c1d, transparent: true, opacity: 0.14, depthWrite: false })
  );
  creaseShadow.position.set(0, 0, 0.02);

  const heroDropShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(CARD_W * 2.1, 0.72),
    new THREE.MeshBasicMaterial({ map: floorShadowTex, transparent: true, opacity: 0.5, depthWrite: false })
  );
  heroDropShadow.rotation.x = -Math.PI / 2;
  heroDropShadow.position.set(0, -CARD_H * 0.54 - 0.12, 0.06);

  const heroCardContainer = new THREE.Group();
  heroCardContainer.add(backWingPivot, frontWingPivot, creaseShadow);
  heroGroup.add(heroCardContainer, heroDropShadow);

  // Step 2: 3D Cream Envelope + Crimson Snowflake Wax Seal (`seal` mode)
  const envGroup = new THREE.Group();
  envGroup.visible = false;
  pcScene.add(envGroup);

  const envCanvas = paintEnvelopeTexture('watercolor');
  const envTex = new THREE.CanvasTexture(envCanvas);
  envTex.colorSpace = THREE.SRGBColorSpace;

  const envBody = new THREE.Mesh(
    new THREE.BoxGeometry(3.55, 2.75, 0.075),
    new THREE.MeshStandardMaterial({
      map: envTex,
      roughness: 0.86,
      bumpMap: paperBumpTex,
      bumpScale: 0.018
    })
  );
  envGroup.add(envBody);

  // Dashed guide ring visible before stamping
  const targetRing = new THREE.Mesh(
    new THREE.RingGeometry(0.30, 0.34, 36),
    new THREE.MeshBasicMaterial({ color: 0x9c2e35, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
  );
  targetRing.position.set(0, -0.02, 0.045);
  envGroup.add(targetRing);

  // 3D Glossy Crimson Wax Seal (`starts scaled small until stamped`)
  const waxSealGroup = new THREE.Group();
  waxSealGroup.position.set(0, -0.02, 0.055);
  waxSealGroup.visible = false;

  const waxMat = new THREE.MeshStandardMaterial({
    color: 0x9e1f26,
    roughness: 0.24,
    metalness: 0.08
  });
  const waxRimMat = new THREE.MeshStandardMaterial({
    color: 0x87161c,
    roughness: 0.32,
    metalness: 0.06
  });

  // Organic melted outer wax blob
  const waxBlobShape = new THREE.Shape();
  for (let i = 0; i <= 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const r = 0.34 + Math.sin(a * 5) * 0.024 + Math.cos(a * 3) * 0.018;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) waxBlobShape.moveTo(x, y);
    else waxBlobShape.lineTo(x, y);
  }
  const waxBaseMesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(waxBlobShape, { depth: 0.042, bevelEnabled: true, bevelSize: 0.018, bevelThickness: 0.018, bevelSegments: 3 }),
    waxMat
  );
  const waxRim = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.026, 10, 28), waxRimMat);
  waxRim.position.z = 0.048;

  // Raised embossed snowflake in wax center
  const flakeMat = new THREE.MeshStandardMaterial({ color: 0xb6323a, roughness: 0.28, metalness: 0.1 });
  for (let k = 0; k < 3; k++) {
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.026, 0.022), flakeMat);
    bar.rotation.z = (k * Math.PI) / 3;
    bar.position.z = 0.054;
    waxSealGroup.add(bar);
  }
  waxSealGroup.add(waxBaseMesh, waxRim);
  envGroup.add(waxSealGroup);

  const envShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(3.8, 0.68),
    new THREE.MeshBasicMaterial({ map: floorShadowTex, transparent: true, opacity: 0.48, depthWrite: false })
  );
  envShadow.rotation.x = -Math.PI / 2;
  envShadow.position.set(0, -1.52, 0.05);
  envGroup.add(envShadow);

  // =========================================================================
  // STATE MANAGEMENT & PERSISTENCE
  // =========================================================================
  let openFlag = false;
  let stageMode = 'browse'; // 'browse' | 'make' | 'seal'
  let cardFoldOpen = false;
  let foldAnimT = 0; // 0 = closed, 1 = open
  let activeTab = 'cover'; // 'cover' | 'paper' | 'sticker' | 'text' | 'music'
  let previewClean = false;
  let outboxOpen = false;
  let cameraZoom = 1.0;

  let cardDragActive = false;
  let cardLastPtr = { x: 0, y: 0 };
  let targetTiltYaw = 0;
  let targetTiltPitch = 0;
  let currentTiltYaw = 0;
  let currentTiltPitch = 0;

  let waxStamped = false;
  let waxStampAnimT = 0;
  let sealHolding = false;
  let sealHoldStart = 0;

  const cardState = {
    templateId: CARD_TEMPLATES[0].id,
    paperStock: 'watercolor',
    recipient: '朋友',
    message: CARD_TEMPLATES[0].defaultBody,
    sender: '来自圣诞小镇',
    fontStyle: 'handwriting',
    stickers: [],
    selectedStickerIdx: -1,
    deliveryTiming: '立刻送达',
    customDate: '2026-12-25'
  };

  function loadOutbox() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  }

  function saveOutbox(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch {
      // ignore quota errors
    }
  }

  let outboxItems = loadOutbox();

  function syncTexturesToState() {
    const tpl = CARD_TEMPLATES.find((t) => t.id === cardState.templateId) || CARD_TEMPLATES[0];
    const stock = PAPER_STOCKS[cardState.paperStock] || PAPER_STOCKS.watercolor;

    heroFrontMat.map = frontTexCache[tpl.id].texture;
    heroFrontMat.needsUpdate = true;

    const leftRendered = paintInsideLeftTexture(tpl.id, cardState.paperStock);
    heroInsideLeftMat.map = leftRendered.texture;
    heroInsideLeftMat.roughness = stock.roughness;
    heroInsideLeftMat.metalness = stock.metalness;
    heroInsideLeftMat.bumpScale = stock.bump;
    heroInsideLeftMat.needsUpdate = true;

    paintInsideRightCanvas(insideRightCanvas, cardState);
    insideRightTex.needsUpdate = true;
    heroInsideRightMat.roughness = stock.roughness;
    heroInsideRightMat.metalness = stock.metalness;
    heroInsideRightMat.bumpScale = stock.bump;
    heroInsideRightMat.needsUpdate = true;

    stockEdgeMat.color.setHex(stock.tint);
    stockEdgeMat.roughness = stock.roughness;

    paintEnvelopeTexture(cardState.paperStock, envCanvas);
    envTex.needsUpdate = true;
  }

  function getActiveIndex() {
    const idx = CARD_TEMPLATES.findIndex((t) => t.id === cardState.templateId);
    return idx >= 0 ? idx : 0;
  }

  function selectTemplate(templateId, resetMessageIfDefault = true) {
    const prevTpl = CARD_TEMPLATES.find((t) => t.id === cardState.templateId);
    const nextTpl = CARD_TEMPLATES.find((t) => t.id === templateId) || CARD_TEMPLATES[0];
    cardState.templateId = nextTpl.id;
    if (resetMessageIfDefault && prevTpl && cardState.message === prevTpl.defaultBody) {
      cardState.message = nextTpl.defaultBody;
    }
    syncTexturesToState();
    updateUiState();
  }

  function updateOutboxBadge() {
    if (outboxCountEl) {
      outboxCountEl.textContent = String(outboxItems.length);
      outboxCountEl.classList.toggle('hidden', outboxItems.length === 0);
    }
  }

  function renderOutboxDom() {
    updateOutboxBadge();
    if (!outboxListEl) return;
    if (outboxItems.length === 0) {
      outboxListEl.innerHTML = `<div class="pc-outbox-empty">寄件箱还是空的～挑选贺卡写完祝福并盖上火漆印章即可存入！</div>`;
      return;
    }
    outboxListEl.innerHTML = outboxItems
      .map((item, idx) => {
        const tpl = CARD_TEMPLATES.find((t) => t.id === item.templateId) || CARD_TEMPLATES[0];
        return `
          <div class="pc-outbox-card" data-outbox-idx="${idx}">
            <div class="pc-outbox-meta">
              <div class="pc-outbox-title">💌 寄给：${(item.recipient || '朋友').replace(/</g, '&lt;')}</div>
              <div class="pc-outbox-sub">${tpl.name} · ${item.deliveryTiming}${item.deliveryTiming === '自选日期' && item.customDate ? ` (${item.customDate})` : ''}</div>
            </div>
            <div class="pc-outbox-actions">
              <button type="button" class="pc-pill-mini" data-outbox-open="${idx}">拆封重看</button>
              <button type="button" class="pc-pill-mini" data-outbox-save="${idx}">存图</button>
              <button type="button" class="pc-pill-mini danger" data-outbox-del="${idx}">删</button>
            </div>
          </div>`;
      })
      .join('');

    outboxListEl.querySelectorAll('[data-outbox-open]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = outboxItems[Number(btn.dataset.outboxOpen)];
        if (!item) return;
        Object.assign(cardState, JSON.parse(JSON.stringify(item)));
        cardFoldOpen = true;
        stageMode = 'browse';
        outboxOpen = false;
        outboxDrawer?.classList.add('hidden');
        syncTexturesToState();
        updateUiState();
        onPlayChime?.();
        onShowToast?.(`💌 已拆封「${item.recipient || '朋友'}」的圣诞贺卡！可拖拽 3D 旋转欣赏内页～`, 3800);
      });
    });

    outboxListEl.querySelectorAll('[data-outbox-save]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = outboxItems[Number(btn.dataset.outboxSave)];
        if (!item) return;
        Object.assign(cardState, JSON.parse(JSON.stringify(item)));
        syncTexturesToState();
        exportCompositePostcardPng();
      });
    });

    outboxListEl.querySelectorAll('[data-outbox-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.outboxDel);
        outboxItems.splice(idx, 1);
        saveOutbox(outboxItems);
        renderOutboxDom();
      });
    });
  }

  function renderStudioPanel() {
    if (!studioPanelBody || !studioPanelTitle) return;
    railBtns.forEach((b) => b.classList.toggle('active', b.dataset.pcTab === activeTab));

    if (activeTab === 'cover') {
      studioPanelTitle.textContent = '封面插画（切换保留已写文字与贴纸）';
      studioPanelBody.innerHTML = `
        <div class="pc-cover-grid">
          ${CARD_TEMPLATES.map(
            (t) => `
            <button type="button" class="pc-cover-option ${t.id === cardState.templateId ? 'active' : ''}" data-pc-cover="${t.id}">
              <span class="pc-swatch" style="background:${t.stockBg}; border-color:${t.borderInk};"></span>
              <span>${t.name}</span>
            </button>`
          ).join('')}
        </div>`;
      studioPanelBody.querySelectorAll('[data-pc-cover]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectTemplate(btn.dataset.pcCover, true);
          renderStudioPanel();
        });
      });
    } else if (activeTab === 'paper') {
      studioPanelTitle.textContent = '纸张质感（实时改变纹理与光泽）';
      studioPanelBody.innerHTML = `
        <div class="pc-stack-list">
          ${Object.entries(PAPER_STOCKS)
            .map(
              ([id, st]) => `
            <button type="button" class="pc-stock-btn ${id === cardState.paperStock ? 'active' : ''}" data-pc-stock="${id}">
              <span class="pc-swatch" style="background:#${st.tint.toString(16).padStart(6, '0')}"></span>
              <span>${st.label}</span>
            </button>`
            )
            .join('')}
        </div>`;
      studioPanelBody.querySelectorAll('[data-pc-stock]').forEach((btn) => {
        btn.addEventListener('click', () => {
          cardState.paperStock = btn.dataset.pcStock;
          syncTexturesToState();
          renderStudioPanel();
        });
      });
    } else if (activeTab === 'sticker') {
      studioPanelTitle.textContent = '贴纸点缀（点击添加到内页）';
      const sel = cardState.stickers[cardState.selectedStickerIdx];
      studioPanelBody.innerHTML = `
        <div class="pc-sticker-grid">
          ${STICKER_DEFS.map(
            (s) => `
            <button type="button" class="pc-sticker-add" data-pc-add-sticker="${s.id}" title="${s.label}">
              <span>${s.icon}</span>
              <small>${s.label}</small>
            </button>`
          ).join('')}
        </div>
        ${
          sel
            ? `<div class="pc-sticker-inspector">
                <div class="pc-sub-head">当前贴纸调整（第 ${cardState.selectedStickerIdx + 1} 枚）</div>
                <label>水平 X <input id="pc-st-x" type="range" min="0.16" max="0.84" step="0.02" value="${sel.x}"></label>
                <label>垂直 Y <input id="pc-st-y" type="range" min="0.14" max="0.88" step="0.02" value="${sel.y}"></label>
                <label>大小 <input id="pc-st-s" type="range" min="0.5" max="1.8" step="0.05" value="${sel.scale}"></label>
                <label>旋转 <input id="pc-st-r" type="range" min="-180" max="180" step="5" value="${sel.rot}"></label>
                <div class="pc-mini-row">
                  <button type="button" id="pc-st-del" class="pc-pill-mini danger">删除此贴纸</button>
                  <button type="button" id="pc-st-clear" class="pc-pill-mini">清空全部</button>
                </div>
              </div>`
            : `<p class="pc-tip">点击上方任意节庆小贴纸，会自动翻开内页并贴上哦！</p>`
        }`;

      studioPanelBody.querySelectorAll('[data-pc-add-sticker]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (!cardFoldOpen) {
            cardFoldOpen = true;
            playPaperRustle();
          }
          const idx = cardState.stickers.length;
          cardState.stickers.push({
            id: btn.dataset.pcAddSticker,
            x: 0.24 + ((idx * 0.17) % 0.52),
            y: 0.24 + (Math.floor(idx / 3) * 0.16) % 0.56,
            scale: 1.0,
            rot: ((idx % 3) - 1) * 10
          });
          cardState.selectedStickerIdx = idx;
          syncTexturesToState();
          updateUiState();
          renderStudioPanel();
        });
      });

      const bindRange = (elId, key) => {
        const el = document.getElementById(elId);
        el?.addEventListener('input', () => {
          const st = cardState.stickers[cardState.selectedStickerIdx];
          if (!st) return;
          st[key] = Number(el.value);
          syncTexturesToState();
        });
      };
      bindRange('pc-st-x', 'x');
      bindRange('pc-st-y', 'y');
      bindRange('pc-st-s', 'scale');
      bindRange('pc-st-r', 'rot');
      document.getElementById('pc-st-del')?.addEventListener('click', () => {
        if (cardState.selectedStickerIdx >= 0) {
          cardState.stickers.splice(cardState.selectedStickerIdx, 1);
          cardState.selectedStickerIdx = cardState.stickers.length - 1;
          syncTexturesToState();
          renderStudioPanel();
        }
      });
      document.getElementById('pc-st-clear')?.addEventListener('click', () => {
        cardState.stickers = [];
        cardState.selectedStickerIdx = -1;
        syncTexturesToState();
        renderStudioPanel();
      });
    } else if (activeTab === 'text') {
      studioPanelTitle.textContent = '写上心意（实时印刻至贺卡内页）';
      studioPanelBody.innerHTML = `
        <div class="pc-text-form">
          <label>收件人（Dear ...）<input id="pc-inp-rec" type="text" maxlength="24" value="${cardState.recipient.replace(/"/g, '&quot;')}" placeholder="输入好友名字"></label>
          <label>内页正文<textarea id="pc-inp-msg" rows="4" maxlength="220">${cardState.message}</textarea></label>
          <label>落款（— ...）<input id="pc-inp-snd" type="text" maxlength="24" value="${cardState.sender.replace(/"/g, '&quot;')}" placeholder="你的署名"></label>
          <div class="pc-font-row">
            <span>字体：</span>
            ${[
              ['handwriting', '手写'],
              ['english', 'English'],
              ['song', '宋体']
            ]
              .map(([fk, fl]) => `<button type="button" class="pc-pill-mini ${cardState.fontStyle === fk ? 'active' : ''}" data-pc-font="${fk}">${fl}</button>`)
              .join('')}
          </div>
          <div class="pc-presets">
            <span>常用语：</span>
            ${PRESET_MESSAGES.map((p, idx) => `<button type="button" class="pc-preset-chip" data-pc-preset="${idx}">${p}</button>`).join('')}
          </div>
        </div>`;

      const autoOpenInside = () => {
        if (!cardFoldOpen) {
          cardFoldOpen = true;
          playPaperRustle();
          updateUiState();
        }
      };

      document.getElementById('pc-inp-rec')?.addEventListener('input', (e) => {
        cardState.recipient = e.target.value;
        autoOpenInside();
        syncTexturesToState();
      });
      document.getElementById('pc-inp-msg')?.addEventListener('input', (e) => {
        cardState.message = e.target.value;
        autoOpenInside();
        syncTexturesToState();
      });
      document.getElementById('pc-inp-snd')?.addEventListener('input', (e) => {
        cardState.sender = e.target.value;
        autoOpenInside();
        syncTexturesToState();
      });
      studioPanelBody.querySelectorAll('[data-pc-font]').forEach((btn) => {
        btn.addEventListener('click', () => {
          cardState.fontStyle = btn.dataset.pcFont;
          autoOpenInside();
          syncTexturesToState();
          renderStudioPanel();
        });
      });
      studioPanelBody.querySelectorAll('[data-pc-preset]').forEach((btn) => {
        btn.addEventListener('click', () => {
          cardState.message = PRESET_MESSAGES[Number(btn.dataset.pcPreset)] || cardState.message;
          autoOpenInside();
          syncTexturesToState();
          renderStudioPanel();
        });
      });
    } else if (activeTab === 'music') {
      studioPanelTitle.textContent = '贺卡背景音乐（打开贺卡时播放）';
      studioPanelBody.innerHTML = `
        <div class="pc-music-box">
          <button type="button" id="pc-btn-bgm-toggle" class="pc-stock-btn ${musicPlaying ? 'active' : ''}">
            <span>${musicPlaying ? '🎵 八音盒背景乐：播放中（点击暂停）' : '🎶 开启圣诞八音盒轻音乐'}</span>
          </button>
          <label class="pc-upload-audio">
            📁 上传自定义背景音乐（MP3 / WAV / M4A）
            <input id="pc-audio-file" type="file" accept="audio/*" hidden />
          </label>
          <p class="pc-tip">内置温暖《平安夜》八音盒旋律，也可自选本地音频随卡播放。</p>
        </div>`;
      document.getElementById('pc-btn-bgm-toggle')?.addEventListener('click', () => {
        setMusicEnabled(!musicPlaying);
        renderStudioPanel();
      });
      document.getElementById('pc-audio-file')?.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (customAudioEl) customAudioEl.pause();
        customAudioEl = new Audio(URL.createObjectURL(file));
        customAudioEl.loop = true;
        setMusicEnabled(true);
        renderStudioPanel();
        onShowToast?.(`🎵 已载入背景音乐「${file.name}」`, 3000);
      });
    }
  }

  function updateUiState() {
    const showBrowse = stageMode === 'browse';
    const showMake = stageMode === 'make';
    const showSeal = stageMode === 'seal';

    browseDock?.classList.toggle('hidden', !showBrowse);
    studioShell?.classList.toggle('hidden', !showMake);
    sealPanel?.classList.toggle('hidden', !showSeal);
    btnBackBrowse?.classList.toggle('hidden', showBrowse);
    btnNextStep?.classList.toggle('hidden', !showMake);
    breadcrumbEl?.classList.toggle('hidden', showBrowse);

    if (breadcrumbEl) {
      breadcrumbEl.innerHTML = showMake
        ? `<span class="active">做卡</span> &rsaquo; <span>封装</span>`
        : `<span>做卡</span> &rsaquo; <span class="active">封装</span>`;
    }

    thumbBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.pcTemplate === cardState.templateId);
    });

    const foldText = cardFoldOpen ? '合上贺卡' : '翻开贺卡';
    if (btnToggleFold) btnToggleFold.textContent = `📖 ${foldText}`;
    if (btnStudioFold) btnStudioFold.textContent = `📖 ${foldText}`;
    if (btnPreviewToggle) btnPreviewToggle.textContent = previewClean ? '退出预览' : '预览';
    overlay.classList.toggle('preview-clean', Boolean(showMake && previewClean));

    if (zoomLabel) zoomLabel.textContent = `${Math.round(cameraZoom * 100)}%`;

    if (showSeal) {
      sealHoldPrompt?.classList.toggle('hidden', waxStamped);
      deliveryPanel?.classList.toggle('hidden', !waxStamped);
      if (deliveryTitle) deliveryTitle.textContent = `寄给 ${cardState.recipient.trim() || '朋友'}`;
      timingBtns.forEach((b) => b.classList.toggle('active', b.dataset.pcTiming === cardState.deliveryTiming));
      customDateInput?.classList.toggle('hidden', cardState.deliveryTiming !== '自选日期');
    }

    fanGroup.visible = showBrowse && !cardFoldOpen && foldAnimT < 0.04;
    heroGroup.visible = !showSeal && (!showBrowse || cardFoldOpen || foldAnimT >= 0.04);
    envGroup.visible = showSeal;
  }

  function exportCompositePostcardPng() {
    syncTexturesToState();
    const frontC = frontTexCache[cardState.templateId].canvas;
    const leftC = paintInsideLeftTexture(cardState.templateId, cardState.paperStock).canvas;
    const out = document.createElement('canvas');
    out.width = frontC.width * 3 + 120;
    out.height = frontC.height + 120;
    const ctx = out.getContext('2d');
    ctx.fillStyle = '#faf8f4';
    ctx.fillRect(0, 0, out.width, out.height);
    ctx.drawImage(frontC, 30, 60);
    ctx.drawImage(leftC, 60 + frontC.width, 60);
    ctx.drawImage(insideRightCanvas, 90 + frontC.width * 2, 60);

    const a = document.createElement('a');
    a.href = out.toDataURL('image/png');
    a.download = `christmas-postcard-${cardState.recipient.trim() || 'holiday'}.png`;
    a.click();
    onShowToast?.('🖼️ 已生成高清晰 3D 明信片三联纪念图（封面 + 浮雕左页 + 祝福右页）！', 3800);
  }

  // Lifecycle
  function open() {
    if (openFlag) return;
    openFlag = true;
    stageMode = 'browse';
    cardFoldOpen = false;
    foldAnimT = 0;
    waxStamped = false;
    waxStampAnimT = 0;
    targetTiltYaw = 0;
    targetTiltPitch = 0;
    currentTiltYaw = 0;
    currentTiltPitch = 0;
    cameraZoom = 1.0;
    document.body.classList.add('subworld-active');
    overlay.hidden = false;
    overlay.classList.add('is-open');
    syncTexturesToState();
    renderOutboxDom();
    updateUiState();
    resize();
    onPlayChime?.();
    onShowToast?.('📮 欢迎来到「圣诞明信片工坊」！左右滑动挑卡，点「翻开贺卡」即可 3D 拖拽旋转，还能写信贴纸并盖火漆封装～', 4800);
  }

  function close() {
    if (!openFlag) return;
    openFlag = false;
    setMusicEnabled(false);
    overlay.classList.remove('is-open');
    overlay.hidden = true;
    document.body.classList.remove('subworld-active');
  }

  function resize() {
    pcCamera.aspect = window.innerWidth / Math.max(1, window.innerHeight);
    pcCamera.updateProjectionMatrix();
  }

  function render(renderer, dt, elapsed) {
    if (!openFlag) return;
    const stepDt = Math.min(dt || 0.016, 0.05);

    const targetZ = (stageMode === 'seal' ? 7.8 : cardFoldOpen ? 9.2 : 8.6) / cameraZoom;
    pcCamera.position.z = THREE.MathUtils.lerp(pcCamera.position.z, targetZ, Math.min(1, stepDt * 8));
    pcCamera.lookAt(0, 0, 0);

    // Smooth fold/unfold spring
    const targetFold = cardFoldOpen ? 1.0 : 0.0;
    foldAnimT = THREE.MathUtils.lerp(foldAnimT, targetFold, Math.min(1, stepDt * 7.5));

    // Smooth 3D tilt damping
    currentTiltYaw = THREE.MathUtils.lerp(currentTiltYaw, targetTiltYaw, Math.min(1, stepDt * 10));
    currentTiltPitch = THREE.MathUtils.lerp(currentTiltPitch, targetTiltPitch, Math.min(1, stepDt * 10));

    updateUiState();

    // Update Fan Carousel positions
    if (fanGroup.visible) {
      const activeIdx = getActiveIndex();
      fanCardEntries.forEach((entry, idx) => {
        let diff = idx - activeIdx;
        if (diff > 2) diff -= CARD_TEMPLATES.length;
        if (diff < -2) diff += CARD_TEMPLATES.length;
        const absD = Math.abs(diff);
        const targetX = diff * 1.65;
        const targetZ = 0.65 - absD * 0.85;
        const targetRotY = -diff * 0.24;
        const targetRotZ = -diff * 0.065;
        const targetScale = absD === 0 ? 1.0 : Math.max(0.76, 0.90 - absD * 0.07);

        entry.group.position.x = THREE.MathUtils.lerp(entry.group.position.x, targetX, Math.min(1, stepDt * 9));
        entry.group.position.y = THREE.MathUtils.lerp(
          entry.group.position.y,
          absD === 0 ? 0.14 + Math.sin(elapsed * 1.8) * 0.03 : 0.08 - absD * 0.06,
          Math.min(1, stepDt * 9)
        );
        entry.group.position.z = THREE.MathUtils.lerp(entry.group.position.z, targetZ, Math.min(1, stepDt * 9));
        entry.group.rotation.y = THREE.MathUtils.lerp(entry.group.rotation.y, targetRotY + (absD === 0 ? currentTiltYaw * 0.35 : 0), Math.min(1, stepDt * 9));
        entry.group.rotation.x = THREE.MathUtils.lerp(entry.group.rotation.x, absD === 0 ? currentTiltPitch * 0.35 : 0, Math.min(1, stepDt * 9));
        entry.group.rotation.z = THREE.MathUtils.lerp(entry.group.rotation.z, targetRotZ, Math.min(1, stepDt * 9));
        entry.group.scale.setScalar(THREE.MathUtils.lerp(entry.group.scale.x, targetScale, Math.min(1, stepDt * 9)));
      });
    }

    // Update Hero Bi-Fold 3D Card
    if (heroGroup.visible) {
      frontWingPivot.rotation.y = (-Math.PI + 0.14) * foldAnimT;
      backWingPivot.rotation.y = -0.11 * foldAnimT;
      heroCardContainer.position.x = THREE.MathUtils.lerp(-CARD_W * 0.5, 0, foldAnimT);
      heroGroup.position.x = stageMode === 'make' && !previewClean ? -0.42 : 0;
      heroGroup.position.y = 0.10 + Math.sin(elapsed * 1.4) * 0.025;
      heroGroup.rotation.y = currentTiltYaw;
      heroGroup.rotation.x = currentTiltPitch;
      creaseShadow.material.opacity = foldAnimT * 0.15;
    }

    // Update Wax Seal Envelope (`seal` mode)
    if (envGroup.visible) {
      envGroup.position.x = waxStamped ? -0.58 : 0;
      envGroup.position.y = 0.08 + Math.sin(elapsed * 1.4) * 0.02;
      envGroup.rotation.y = currentTiltYaw * 0.55;
      envGroup.rotation.x = currentTiltPitch * 0.55;

      targetRing.visible = !waxStamped;
      if (targetRing.visible) {
        targetRing.scale.setScalar(1 + Math.sin(elapsed * 3.5) * 0.04);
      }

      if (sealHolding && !waxStamped) {
        const holdFrac = Math.min(1, (performance.now() - sealHoldStart) / 950);
        if (sealHoldBar) sealHoldBar.style.width = `${Math.round(holdFrac * 100)}%`;
        if (holdFrac >= 1) {
          sealHolding = false;
          waxStamped = true;
          waxStampAnimT = 0;
          waxSealGroup.visible = true;
          playPaperRustle();
          onPlayChime?.();
          updateUiState();
          onShowToast?.('🔴 雪花红火漆印章已盖下！现在可以选择送达时间并投递进邮筒啦～', 3600);
        }
      }

      if (waxStamped) {
        waxStampAnimT = Math.min(1, waxStampAnimT + stepDt * 6.5);
        const s = 1.35 - 0.35 * waxStampAnimT;
        waxSealGroup.scale.set(s, s, 1);
      }
    }

    renderer.render(pcScene, pcCamera);
  }

  // =========================================================================
  // INTERACTION BINDINGS
  // =========================================================================
  thumbBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playPaperRustle();
      selectTemplate(btn.dataset.pcTemplate, true);
    });
  });

  function toggleFold() {
    cardFoldOpen = !cardFoldOpen;
    playPaperRustle();
    if (cardFoldOpen) {
      targetTiltYaw = 0.12;
      targetTiltPitch = 0.04;
    } else {
      targetTiltYaw = 0;
      targetTiltPitch = 0;
    }
    updateUiState();
  }

  btnToggleFold?.addEventListener('click', toggleFold);
  btnStudioFold?.addEventListener('click', toggleFold);

  btnStartMake?.addEventListener('click', () => {
    stageMode = 'make';
    previewClean = false;
    cardFoldOpen = true;
    targetTiltYaw = 0.08;
    targetTiltPitch = 0.03;
    playPaperRustle();
    renderStudioPanel();
    updateUiState();
  });

  btnBackBrowse?.addEventListener('click', () => {
    if (stageMode === 'seal') {
      stageMode = 'make';
      renderStudioPanel();
    } else {
      stageMode = 'browse';
      previewClean = false;
    }
    updateUiState();
  });

  btnNextStep?.addEventListener('click', () => {
    if (!cardState.recipient.trim()) {
      activeTab = 'text';
      renderStudioPanel();
      onShowToast?.('✍️ 请先在文字页填写收件人名字哦～', 2800);
      return;
    }
    stageMode = 'seal';
    waxStamped = false;
    targetTiltYaw = 0;
    targetTiltPitch = 0;
    if (sealHoldBar) sealHoldBar.style.width = '0%';
    playPaperRustle();
    updateUiState();
  });

  railBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.pcTab;
      renderStudioPanel();
    });
  });

  btnZoomOut?.addEventListener('click', () => {
    cameraZoom = THREE.MathUtils.clamp(cameraZoom - 0.12, 0.75, 1.35);
    updateUiState();
  });
  btnZoomIn?.addEventListener('click', () => {
    cameraZoom = THREE.MathUtils.clamp(cameraZoom + 0.12, 0.75, 1.35);
    updateUiState();
  });
  btnPreviewToggle?.addEventListener('click', () => {
    previewClean = !previewClean;
    updateUiState();
  });

  // Wax Seal Hold Interaction (works both on the dedicated button AND holding the 3D envelope canvas!)
  const startSealHold = () => {
    if (stageMode !== 'seal' || waxStamped) return;
    sealHolding = true;
    sealHoldStart = performance.now();
  };
  const stopSealHold = () => {
    if (!sealHolding) return;
    sealHolding = false;
    if (!waxStamped && sealHoldBar) sealHoldBar.style.width = '0%';
  };

  btnHoldSeal?.addEventListener('pointerdown', startSealHold);
  window.addEventListener('pointerup', stopSealHold);

  timingBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      cardState.deliveryTiming = btn.dataset.pcTiming;
      updateUiState();
    });
  });
  customDateInput?.addEventListener('change', () => {
    cardState.customDate = customDateInput.value || '2026-12-25';
  });

  btnSubmitOutbox?.addEventListener('click', () => {
    const entry = {
      id: `pc-${Date.now()}`,
      templateId: cardState.templateId,
      paperStock: cardState.paperStock,
      recipient: cardState.recipient.trim() || '朋友',
      message: cardState.message,
      sender: cardState.sender.trim() || '圣诞小镇',
      fontStyle: cardState.fontStyle,
      stickers: JSON.parse(JSON.stringify(cardState.stickers || [])),
      deliveryTiming: cardState.deliveryTiming,
      customDate: cardState.customDate,
      createdAt: Date.now()
    };
    outboxItems.unshift(entry);
    saveOutbox(outboxItems);
    renderOutboxDom();
    outboxOpen = true;
    outboxDrawer?.classList.remove('hidden');
    onPlayChime?.();
    onShowToast?.(`📮 已封装盖印并投递至姜饼屋圣诞邮筒！「寄件箱」已收录寄给「${entry.recipient}」的 3D 贺卡！`, 4800);
  });

  btnExportPng?.addEventListener('click', exportCompositePostcardPng);

  btnOutbox?.addEventListener('click', () => {
    outboxOpen = !outboxOpen;
    outboxDrawer?.classList.toggle('hidden', !outboxOpen);
    renderOutboxDom();
  });
  btnCloseOutbox?.addEventListener('click', () => {
    outboxOpen = false;
    outboxDrawer?.classList.add('hidden');
  });
  btnClose?.addEventListener('click', close);

  // Canvas 3D Tilt & Fan Swipe Interaction
  function onOverlayPointerDown(e) {
    if (!openFlag) return;
    if (e.target.closest('button, input, textarea, select, label, .pc-browse-dock, .pc-studio-rail, .pc-studio-panel, .pc-studio-toolbar, .pc-delivery-panel, .pc-outbox-drawer, .pc-top-bar')) {
      return;
    }
    if (stageMode === 'seal' && !waxStamped) {
      startSealHold();
    }
    cardDragActive = true;
    cardLastPtr = { x: e.clientX, y: e.clientY };
  }

  let fanSwipeAccumX = 0;
  function onOverlayPointerMove(e) {
    if (!openFlag || !cardDragActive) return;
    const dx = e.clientX - cardLastPtr.x;
    const dy = e.clientY - cardLastPtr.y;
    cardLastPtr = { x: e.clientX, y: e.clientY };

    if (stageMode === 'browse' && !cardFoldOpen) {
      fanSwipeAccumX += dx;
      if (Math.abs(fanSwipeAccumX) > 68) {
        const dir = fanSwipeAccumX > 0 ? -1 : 1;
        fanSwipeAccumX = 0;
        const cur = getActiveIndex();
        const next = (cur + dir + CARD_TEMPLATES.length) % CARD_TEMPLATES.length;
        playPaperRustle();
        selectTemplate(CARD_TEMPLATES[next].id, true);
      }
      targetTiltYaw = THREE.MathUtils.clamp(targetTiltYaw + dx * 0.004, -0.4, 0.4);
      targetTiltPitch = THREE.MathUtils.clamp(targetTiltPitch + dy * 0.003, -0.25, 0.25);
    } else {
      targetTiltYaw = THREE.MathUtils.clamp(targetTiltYaw + dx * 0.006, -0.82, 0.82);
      targetTiltPitch = THREE.MathUtils.clamp(targetTiltPitch + dy * 0.005, -0.48, 0.48);
    }
  }

  function onOverlayPointerUp() {
    cardDragActive = false;
    fanSwipeAccumX = 0;
    if (stageMode === 'browse' && !cardFoldOpen) {
      targetTiltYaw = 0;
      targetTiltPitch = 0;
    }
  }

  function onKeyDown(e) {
    if (openFlag && e.key === 'Escape') {
      close();
    }
  }

  overlay.addEventListener('pointerdown', onOverlayPointerDown);
  window.addEventListener('pointermove', onOverlayPointerMove);
  window.addEventListener('pointerup', onOverlayPointerUp);
  window.addEventListener('keydown', onKeyDown);

  return {
    open,
    close,
    isOpen: () => openFlag,
    resize,
    render,
    destroy: () => {
      close();
      overlay.removeEventListener('pointerdown', onOverlayPointerDown);
      window.removeEventListener('pointermove', onOverlayPointerMove);
      window.removeEventListener('pointerup', onOverlayPointerUp);
      window.removeEventListener('pointerup', stopSealHold);
      window.removeEventListener('keydown', onKeyDown);
    }
  };
}
