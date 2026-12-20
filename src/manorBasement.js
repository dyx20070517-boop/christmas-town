import * as THREE from 'three';
import { createRoundedBoxGeo } from './models/proModelingKit.js?v=202612080135';
import { tagInteractive } from './models/helpers.js?v=202612170130';
import {
  createBrushedMetalMaps,
  createHammeredMetalMaps,
  createStarTipSpiralGeometry,
  createCreamMicroBumpMap,
  buildRealStrawberryMesh,
  buildRealRoseMesh
} from './artisanFoodCraft.js?v=202612211900';

export const CHEESE_CATALOG = {
  roquefort: {
    id: 'roquefort',
    name: '洛克福蓝纹奶酪',
    en: 'Roquefort AOP',
    dishName: '蓝纹奶酪焦糖梨核桃塔丁',
    subtitle: '法国南部石灰岩洞穴羊奶熟成 · 蓝绿大理石纹理',
    origin: '相传在公元11世纪，法国阿韦龙省洛克福村的牧羊少年追逐心上人，把羊奶凝乳与黑麦面包遗忘在天然石灰岩溶洞中。数月后归来，洞穴内的青霉菌赋予了奶酪独一无二的蓝绿菌脉与浓郁辛香，遂成“奶酪之皇”。',
    ingredients: '绵羊奶凝乳 · 洛克福青霉菌 · 焦糖威廉香梨 · 烘烤核桃仁 · 野花蜂蜜 · 乡村酸面包',
    tip: '适合搭配甜酒（如苏玳贵腐）或焦糖水果，咸辛与果甜形成绝妙层次。'
  },
  mozzarella: {
    id: 'mozzarella',
    name: '水牛莫扎里拉奶酪',
    en: 'Mozzarella di Bufala',
    dishName: '意式那不勒斯玛格丽特披萨',
    subtitle: '意大利坎帕尼亚新鲜拉丝水牛奶酪 · 奶香清甜',
    origin: '莫扎里拉源于16世纪意大利南部水牛牧场，“Mozzare”在意大利语意为“手工拉断”。1889年那不勒斯名厨拉斐尔用红番茄、白莫扎里拉与绿罗勒拼出意大利国旗三色，献给玛格丽特王后，经典披萨就此诞生。',
    ingredients: '坎帕尼亚鲜水牛莫扎里拉 · 圣马扎诺番茄酱 · 新鲜甜罗勒叶 · 初榨橄榄油 · 手工低温发酵面底',
    tip: '高温短时烘烤后能拉出诱人奶丝，也是意式番茄卡普雷塞沙拉的灵魂。'
  },
  comte: {
    id: 'comte',
    name: '24月阿尔卑斯孔泰奶酪',
    en: 'Comté 24 Mois',
    dishName: '阿尔卑斯萨瓦热奶酪火锅',
    subtitle: '法国汝拉高原铜锅熟成 · 坚果烤榛子香气',
    origin: '阿尔卑斯与汝拉山区的牧民为度过漫长雪季，在夏季把数百升生牛奶汇入大铜锅制成重达40公斤的硬质巨轮。到了寒冬，全家人将陈年孔泰与格鲁耶尔加入干白葡萄酒熔于陶锅，诞生了温暖的奶酪火锅（Fondue）。',
    ingredients: '24月孔泰奶酪 · 格鲁耶尔奶酪 · 萨瓦干白葡萄酒 · 樱桃白兰地 · 大蒜擦锅 · 酥脆法棍块',
    tip: '自带烤榛子、焦糖黄油与干杏仁复合风味，越陈越香醇。'
  },
  gouda: {
    id: 'gouda',
    name: '熟成红波高达奶酪',
    en: 'Aged Red Gouda',
    dishName: '焦糖洋葱高达熔岩烤吐司',
    subtitle: '荷兰红蜡封存 · 馥郁太妃糖与微晶脆感',
    origin: '源自荷兰南荷兰省高达市自12世纪延续至今的传统奶酪集市。农民将鲜牛奶凝块以温水洗净压实，外裹标志性鲜红蜂蜡隔绝空气长年熟成，使奶酪发展出独特的焦糖太妃香气与氨基酸脆晶。',
    ingredients: '红蜡熟成高达 · 慢炒黄油焦糖洋葱 · 欧式厚切酸种吐司 · 新鲜百里香 · 现磨黑胡椒',
    tip: '极易丝滑融化，搭配洋葱甜香与脆皮吐司是最地道的荷兰暖冬小食。'
  },
  brie: {
    id: 'brie',
    name: '莫城布里奶酪',
    en: 'Brie de Meaux',
    dishName: '迷迭香蜂蜜无花果焗布里',
    subtitle: '法国白霉软心“奶酪之王” · 奶油蘑菇尾韵',
    origin: '产自巴黎近郊法兰西岛的布里曾是查理曼大帝与法国王室的心头好。1815年维也纳和会上，各国使节一致票选莫城布里为“奶酪之王”（Le Roi des Fromages），它外皮覆有天鹅绒白霉，内芯如温热黄油般丝滑。',
    ingredients: '莫城布里白霉轮 · 野生百花蜂蜜 · 新鲜紫无花果 · 烤碧根果碎 · 迷迭香嫩枝',
    tip: '整轮低温烘烤至内部微融后切开，淋上蜂蜜与坚果用苏打饼干蘸食最惊艳。'
  }
};

export const STEAK_CUTS = {
  ribeye: { key: 'ribeye', label: '🥩 澳洲M9雪花肉眼', color: '#a82632', marble: 0.72 },
  wagyu: { key: 'wagyu', label: '🥩 日本A5和牛西冷', color: '#d85c6a', marble: 0.96 },
  filet: { key: 'filet', label: '🥩 法式菲力嫩里脊', color: '#9c1c28', marble: 0.34 },
  tbone: { key: 'tbone', label: '🥩 佛罗伦萨T骨牛排', color: '#8f242c', marble: 0.56 }
};

export const STEAK_DISHES = {
  sear: {
    key: 'sear',
    name: '炭烤迷迭香黄油牛排',
    origin: '源自欧洲宫廷炭火炙烤与法式香草黄油淋浇（Arrosé）技法，19世纪在巴黎高档牛排馆臻于成熟。高温炭火锁住肌红蛋白肉汁，再以起泡黄油、大蒜与迷迭香不断浇淋赋予坚果焦香。',
    ingredients: '精选熟成牛排 · 发酵无盐黄油 · 新鲜迷迭香 · 压碎带皮大蒜 · 海盐片 · 黑胡椒碎 · 炭烤芦笋 · 红酒浓缩汁'
  },
  wellington: {
    key: 'wellington',
    name: '英式惠灵顿牛排',
    origin: '相传为纪念1815年滑铁卢战役凯旋的第一代惠灵顿公爵而创制。主厨将煎封过的整条菲力里脊包裹蘑菇酱与帕尔玛火腿，再封入酥皮烘烤成金黄网纹，切开时外酥里嫩、粉红多汁，是英式宴席压轴名菜。',
    ingredients: '法式菲力牛排 · 帕尔玛火腿 · 黑松露口蘑酱（Duxelles）· 第戎芥末 · 法式千层酥皮 · 蛋黄刷液'
  },
  bourguignon: {
    key: 'bourguignon',
    name: '法式红酒炖牛肉',
    origin: '勃艮第地区历史悠久的农家炖菜，后经名厨埃斯科菲耶与茱莉亚·查尔德发扬光大，成为法国国菜之一。用整瓶黑皮诺红酒与牛骨高汤在铸铁锅中慢炖数小时，肉质酥烂醇香，红宝石色泽浓郁。',
    ingredients: '精选牛腩/牛肋排 · 勃艮第黑皮诺红酒 · 珍珠小洋葱 · 焦香培根粒 · 嫩胡萝卜 · 褐蘑菇 · 百里香香叶束'
  },
  carpaccio: {
    key: 'carpaccio',
    name: '意式松露生牛肉薄片',
    origin: '1950年威尼斯哈利酒吧（Harry’s Bar）为一位只能进食生肉的伯爵夫人即兴创制。因红宝石般的牛肉薄片与文艺复兴画家维托雷·卡帕乔的鲜红色画风神似，故以画家之名命名为 Carpaccio。',
    ingredients: '极鲜冷冻菲力薄片 · 野生芝麻菜 · 现刨帕玛森奶酪卷 · 柠檬初榨橄榄油 · 黑松露油 · 刺山柑与海盐'
  }
};

const _bsCache = new Map();

function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

function makeRng(seed = 1) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function finishTex(canvas, { color = false, rx = 1, ry = 1 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  if (color) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  return t;
}

function createStoneVaultMaps(rx = 5, ry = 2) {
  const key = `stone:${rx}:${ry}`;
  if (_bsCache.has(key)) return _bsCache.get(key);
  const S = 512;
  const cm = makeCanvas(S, S), cb = makeCanvas(S, S);
  const xm = cm.getContext('2d'), xb = cb.getContext('2d');
  const rnd = makeRng(4411);
  xm.fillStyle = '#5c4e44'; xm.fillRect(0, 0, S, S);
  xb.fillStyle = '#282828'; xb.fillRect(0, 0, S, S);
  const rows = 8, cols = 4;
  const rh = S / rows, cw = S / cols;
  for (let r = 0; r < rows; r++) {
    const off = (r % 2) * (cw * 0.5);
    for (let c = -1; c <= cols; c++) {
      const bx = c * cw + off + 4, by = r * rh + 4, bw = cw - 8, bh = rh - 8;
      const shade = 128 + Math.floor((rnd() - 0.5) * 34);
      const warm = 12 + Math.floor(rnd() * 14);
      xm.fillStyle = `rgb(${shade + warm},${shade + 2},${shade - 10})`; xm.fillRect(bx, by, bw, bh);
      const bv = 175 + Math.floor(rnd() * 55);
      xb.fillStyle = `rgb(${bv},${bv},${bv})`; xb.fillRect(bx, by, bw, bh);
      for (let g = 0; g < 14; g++) {
        xm.fillStyle = `rgba(60,46,36,${0.08 + rnd() * 0.14})`;
        xm.fillRect(bx + rnd() * bw, by + rnd() * bh, 4 + rnd() * 10, 3 + rnd() * 5);
      }
    }
  }
  const pack = { map: finishTex(cm, { color: true, rx, ry }), bumpMap: finishTex(cb, { rx, ry }) };
  _bsCache.set(key, pack);
  return pack;
}

function createFlagstoneFloorMaps(rx = 7, ry = 5) {
  const key = `flag:${rx}:${ry}`;
  if (_bsCache.has(key)) return _bsCache.get(key);
  const S = 512;
  const cm = makeCanvas(S, S), cb = makeCanvas(S, S);
  const xm = cm.getContext('2d'), xb = cb.getContext('2d');
  const rnd = makeRng(8821);
  xm.fillStyle = '#3a322d'; xm.fillRect(0, 0, S, S);
  xb.fillStyle = '#202020'; xb.fillRect(0, 0, S, S);
  const step = 128;
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      const s = 92 + Math.floor(rnd() * 34), w = 10 + Math.floor(rnd() * 12);
      xm.fillStyle = `rgb(${s + w},${s + 2},${s - 6})`; xm.fillRect(x * step + 4, y * step + 4, step - 8, step - 8);
      xb.fillStyle = '#d4d4d4'; xb.fillRect(x * step + 5, y * step + 5, step - 10, step - 10);
    }
  }
  const pack = { map: finishTex(cm, { color: true, rx, ry }), bumpMap: finishTex(cb, { rx, ry }) };
  _bsCache.set(key, pack);
  return pack;
}

function createOakBarrelMaps() {
  const key = 'oakBarrel';
  if (_bsCache.has(key)) return _bsCache.get(key);
  const S = 256;
  const cm = makeCanvas(S, S), cb = makeCanvas(S, S);
  const xm = cm.getContext('2d'), xb = cb.getContext('2d');
  const rnd = makeRng(3141);
  xm.fillStyle = '#7c4c28'; xm.fillRect(0, 0, S, S);
  xb.fillStyle = '#bcbcbc'; xb.fillRect(0, 0, S, S);
  for (let i = 0; i < 16; i++) {
    const x = i * 16, tone = Math.floor((rnd() - 0.5) * 24);
    xm.fillStyle = `rgb(${128 + tone},${80 + Math.floor(tone * 0.6)},${42 + Math.floor(tone * 0.4)})`;
    xm.fillRect(x + 1, 0, 14, S);
    xm.fillStyle = 'rgba(42,22,10,0.55)'; xm.fillRect(x, 0, 1.5, S);
    xb.fillStyle = '#383838'; xb.fillRect(x, 0, 2, S);
  }
  const pack = { map: finishTex(cm, { color: true }), bumpMap: finishTex(cb) };
  _bsCache.set(key, pack);
  return pack;
}

function createSteakMaps(stage = 0, cutKey = 'ribeye') {
  const key = `steak:${stage}:${cutKey}`;
  if (_bsCache.has(key)) return _bsCache.get(key);
  const cut = STEAK_CUTS[cutKey] || STEAK_CUTS.ribeye;
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rnd = makeRng(900 + stage * 37 + cutKey.length * 13);
  if (stage === 0) {
    ctx.fillStyle = cut.color; ctx.fillRect(0, 0, S, S);
    ctx.strokeStyle = `rgba(255,244,238,${Math.min(0.95, cut.marble * 0.9)})`;
    const lines = Math.round(14 + cut.marble * 28);
    for (let i = 0; i < lines; i++) {
      ctx.lineWidth = 2 + rnd() * (2 + cut.marble * 4);
      ctx.beginPath();
      const x0 = rnd() * S, y0 = rnd() * S;
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(x0 + (rnd() - 0.5) * 80, y0 + (rnd() - 0.5) * 80, x0 + (rnd() - 0.5) * 120, y0 + (rnd() - 0.5) * 90);
      ctx.stroke();
    }
  } else if (stage === 1) {
    ctx.fillStyle = '#8b4628'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 16; i++) {
      ctx.fillStyle = `rgba(196,120,66,${0.25 + rnd() * 0.25})`;
      ctx.beginPath(); ctx.ellipse(rnd() * S, rnd() * S, 24 + rnd() * 26, 12 + rnd() * 14, rnd() * Math.PI, 0, Math.PI * 2); ctx.fill();
    }
  } else if (stage === 2) {
    ctx.fillStyle = '#5a2d18'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 10; i++) {
      ctx.strokeStyle = 'rgba(24,10,4,0.78)'; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.moveTo(-20, i * 28); ctx.lineTo(S + 20, i * 28 + 38); ctx.stroke();
    }
  } else {
    ctx.fillStyle = '#542916'; ctx.fillRect(0, 0, S, S);
    ctx.fillStyle = '#df6272'; ctx.fillRect(36, 0, 184, S);
    ctx.fillStyle = '#ef8896'; ctx.fillRect(72, 0, 112, S);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _bsCache.set(key, tex);
  return tex;
}

function createCheeseRindMaps(style = 'comte') {
  const key = `cheese:${style}`;
  if (_bsCache.has(key)) return _bsCache.get(key);
  const S = 256;
  const c = makeCanvas(S, S);
  const ctx = c.getContext('2d');
  const rnd = makeRng(style.length * 419 + style.charCodeAt(0));
  if (style === 'gouda') {
    ctx.fillStyle = '#b42228'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 55; i++) { ctx.fillStyle = `rgba(255,140,120,${0.08 + rnd() * 0.08})`; ctx.beginPath(); ctx.arc(rnd() * S, rnd() * S, 6 + rnd() * 18, 0, Math.PI * 2); ctx.fill(); }
  } else if (style === 'brie') {
    ctx.fillStyle = '#f8f4ea'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 80; i++) { ctx.fillStyle = `rgba(218,208,186,${0.18 + rnd() * 0.24})`; ctx.beginPath(); ctx.arc(rnd() * S, rnd() * S, 4 + rnd() * 12, 0, Math.PI * 2); ctx.fill(); }
  } else if (style === 'roquefort' || style === 'blue') {
    ctx.fillStyle = '#ede6d2'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 65; i++) {
      ctx.strokeStyle = `rgba(38,78,108,${0.52 + rnd() * 0.35})`; ctx.lineWidth = 2 + rnd() * 4;
      ctx.beginPath(); const x = rnd() * S, y = rnd() * S; ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + (rnd() - 0.5) * 44, y + (rnd() - 0.5) * 44, x + (rnd() - 0.5) * 58, y + (rnd() - 0.5) * 48); ctx.stroke();
    }
  } else if (style === 'mozzarella') {
    ctx.fillStyle = '#fffdf8'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 40; i++) { ctx.fillStyle = 'rgba(240,236,228,0.45)'; ctx.beginPath(); ctx.arc(rnd() * S, rnd() * S, 8 + rnd() * 16, 0, Math.PI * 2); ctx.fill(); }
  } else {
    ctx.fillStyle = '#cfa04e'; ctx.fillRect(0, 0, S, S);
    for (let i = 0; i < 65; i++) { ctx.fillStyle = `rgba(148,96,34,${0.14 + rnd() * 0.16})`; ctx.beginPath(); ctx.arc(rnd() * S, rnd() * S, 5 + rnd() * 14, 0, Math.PI * 2); ctx.fill(); }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  _bsCache.set(key, tex);
  return tex;
}

export function buildManorBasement({ goldMat, ivoryMat, crystalMat, glowDotTex }) {
  const group = new THREE.Group();
  group.position.set(0, -5.6, 0);

  const stoneMaps = createStoneVaultMaps(5, 2);
  const stoneMat = new THREE.MeshStandardMaterial({ map: stoneMaps.map, bumpMap: stoneMaps.bumpMap, bumpScale: 0.045, roughness: 0.90 });
  const stoneTrimMat = new THREE.MeshStandardMaterial({ color: 0xa08f7c, roughness: 0.85 });
  const flagMaps = createFlagstoneFloorMaps(7, 5);
  const floorMat = new THREE.MeshStandardMaterial({ map: flagMaps.map, bumpMap: flagMaps.bumpMap, bumpScale: 0.032, roughness: 0.78 });
  const darkOakMat = new THREE.MeshStandardMaterial({ color: 0x4b2f1c, roughness: 0.72 });
  const warmOakMat = new THREE.MeshStandardMaterial({ color: 0x865732, roughness: 0.70 });
  const barrelMaps = createOakBarrelMaps();
  const barrelMat = new THREE.MeshStandardMaterial({ map: barrelMaps.map, bumpMap: barrelMaps.bumpMap, bumpScale: 0.03, roughness: 0.74 });
  const hammeredCopper = createHammeredMetalMaps('#c97642');
  const copperMat = new THREE.MeshStandardMaterial({ color: 0xd9804a, map: hammeredCopper.map, bumpMap: hammeredCopper.bumpMap, bumpScale: 0.022, roughness: 0.28, metalness: 0.82 });
  const brushedIron = createBrushedMetalMaps('#2c2a2e', 0.35);
  const ironMat = new THREE.MeshStandardMaterial({ color: 0x26242a, map: brushedIron.map, roughness: 0.56, metalness: 0.72 });
  const marbleTopMat = new THREE.MeshPhysicalMaterial({ color: 0xf8f4f0, roughness: 0.16, clearcoat: 0.55 });
  const wineRubyMat = new THREE.MeshPhysicalMaterial({ color: 0xa61634, emissive: 0x480818, emissiveIntensity: 0.45, transparent: true, opacity: 0.90, roughness: 0.06, clearcoat: 1.0 });

  // 1. Vaulted Stone Cellar Shell
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(21.6, 14.4), floorMat); floor.rotation.x = -Math.PI / 2;
  const backW = new THREE.Mesh(new THREE.BoxGeometry(21.6, 4.6, 0.35), stoneMat); backW.position.set(0, 2.3, -7.2);
  const frontW = new THREE.Mesh(new THREE.BoxGeometry(21.6, 4.6, 0.35), stoneMat); frontW.position.set(0, 2.3, 7.2);
  const leftW = new THREE.Mesh(new THREE.BoxGeometry(0.35, 4.6, 14.4), stoneMat); leftW.position.set(-10.8, 2.3, 0);
  const rightW = new THREE.Mesh(new THREE.BoxGeometry(0.35, 4.6, 14.4), stoneMat); rightW.position.set(10.8, 2.3, 0);
  const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(21.6, 14.4), stoneMat); ceiling.rotation.x = Math.PI / 2; ceiling.position.y = 4.6;
  group.add(floor, backW, frontW, leftW, rightW, ceiling);

  [-1.6, 4.9].forEach((ax) => {
    [-6.6, 6.6].forEach((pz) => {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.75, 4.5, 0.95), stoneTrimMat); pier.position.set(ax, 2.25, pz); group.add(pier);
    });
    const arch = new THREE.Mesh(new THREE.TorusGeometry(6.6, 0.36, 10, 32, Math.PI), stoneTrimMat);
    arch.rotation.y = Math.PI / 2; arch.scale.set(1, 0.50, 1); arch.position.set(ax, 1.45, 0); group.add(arch);
  });
  [-4.2, 0.0, 4.2].forEach((rz) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(21.4, 0.24, 0.30), darkOakMat); beam.position.set(0, 4.46, rz); group.add(beam);
  });

  // Full Walkable Continuous Stone Staircase rising smoothly up to 1F stairwell portal!
  for (let i = 0; i < 12; i++) {
    const h = (i + 1) * (4.6 / 12);
    const st = new THREE.Mesh(new THREE.BoxGeometry(1.75, h, 0.38), stoneTrimMat);
    st.position.set(-9.4, h * 0.5, -2.0 - i * 0.38); group.add(st);
  }
  const railSt = new THREE.Mesh(new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(-8.55, 1.15, -2.0), new THREE.Vector3(-8.55, 4.5, -6.2)), 10, 0.036, 8, false), ironMat);
  group.add(railSt);

  const kitchenLight = new THREE.PointLight(0xffa458, 4.4, 15, 1.15); kitchenLight.position.set(-5.8, 3.6, -1.2);
  const hearthGlow = new THREE.PointLight(0xff6b22, 3.6, 8, 1.25); hearthGlow.position.set(-7.6, 1.5, -4.0);
  const wineLight = new THREE.PointLight(0xffbe68, 3.8, 14, 1.15); wineLight.position.set(1.8, 3.5, -1.2);
  const cheeseLight = new THREE.PointLight(0xfff0cc, 3.8, 14, 1.15); cheeseLight.position.set(7.6, 3.5, -1.0);
  group.add(kitchenLight, hearthGlow, wineLight, cheeseLight);

  [[-5.8, -1.2], [1.8, -1.2], [7.6, -1.0]].forEach(([lx, lz]) => {
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.95, 8), ironMat); chain.position.set(lx, 4.1, lz);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.032, 8, 20), ironMat); ring.rotation.x = Math.PI / 2; ring.position.set(lx, 3.62, lz);
    group.add(chain, ring);
    for (let c = 0; c < 4; c++) {
      const a = (c / 4) * Math.PI * 2;
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffe49c }));
      bulb.position.set(lx + Math.cos(a) * 0.46, 3.72, lz + Math.sin(a) * 0.46); group.add(bulb);
    }
  });

  // 2. ZONE 1 — MULTI-CUT & MULTI-DISH STEAK & DESSERT KITCHEN
  const hearthGroup = new THREE.Group(); hearthGroup.position.set(-7.4, 0, -4.4);
  const hBase = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.92, 1.75), stoneMat); hBase.position.y = 0.46;
  const hTrim = new THREE.Mesh(new THREE.BoxGeometry(3.92, 0.10, 1.88), stoneTrimMat); hTrim.position.y = 0.95;
  const hBack = new THREE.Mesh(new THREE.BoxGeometry(3.8, 1.85, 0.36), stoneMat); hBack.position.set(0, 1.9, -0.72);
  const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 1.75, 1.45, 4), copperMat); hood.rotation.y = Math.PI / 4; hood.scale.set(1.38, 1, 0.72); hood.position.set(0, 3.35, -0.05);
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.0, 0.65), copperMat); chimney.position.set(0, 4.15, -0.15);
  const coalBed = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.16, 0.95), new THREE.MeshStandardMaterial({ color: 0x1c1412, emissive: 0xff4c12, emissiveIntensity: 0.72, roughness: 0.95 })); coalBed.position.set(0, 1.02, 0.08);
  const coals = [];
  for (let i = 0; i < 16; i++) {
    const emb = new THREE.Mesh(new THREE.DodecahedronGeometry(0.08 + (i % 3) * 0.025, 0), new THREE.MeshBasicMaterial({ color: i % 2 === 0 ? 0xff9830 : 0xff4a10 }));
    emb.position.set(-0.95 + (i % 8) * 0.27, 1.12, -0.22 + Math.floor(i / 8) * 0.44);
    coals.push(emb); hearthGroup.add(emb);
  }
  for (let g = 0; g < 11; g++) {
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.98, 6), ironMat);
    bar.rotation.x = Math.PI / 2; bar.position.set(-1.0 + g * 0.20, 1.18, 0.08); hearthGroup.add(bar);
  }
  const skillet = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.42, 0.10, 24), ironMat); skillet.position.set(0, 1.24, 0.10);
  const skHandle = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.04, 0.56), ironMat); skHandle.position.set(0, 1.26, 0.64);
  const steakShape = new THREE.Shape();
  steakShape.moveTo(-0.26, -0.14); steakShape.bezierCurveTo(-0.34, 0.12, -0.14, 0.24, 0.08, 0.18);
  steakShape.bezierCurveTo(0.28, 0.16, 0.34, -0.02, 0.22, -0.18); steakShape.bezierCurveTo(0.08, -0.28, -0.16, -0.26, -0.26, -0.14);
  const steakGeo = new THREE.ExtrudeGeometry(steakShape, { depth: 0.095, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.018, bevelSegments: 2 }); steakGeo.rotateX(-Math.PI / 2);
  let activeCut = 'ribeye';
  let steakStage = 0;
  const steakMat = new THREE.MeshStandardMaterial({ map: createSteakMaps(0, activeCut), roughness: 0.44 });
  const steakMesh = new THREE.Mesh(steakGeo, steakMat); steakMesh.position.set(0, 1.29, 0.10);
  const butterPat = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.072, 0.032, 12), new THREE.MeshStandardMaterial({ color: 0xffe484, roughness: 0.25 })); butterPat.position.set(0.02, 1.41, 0.09); butterPat.visible = false;
  const rosemary = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 6), new THREE.MeshStandardMaterial({ color: 0x3b6a38, roughness: 0.72 })); rosemary.rotation.set(0.2, 0.4, Math.PI / 2); rosemary.position.set(-0.08, 1.405, 0.14); rosemary.visible = false;
  const steamCount = 24;
  const steamArr = new Float32Array(steamCount * 3);
  const steamGeo = new THREE.BufferGeometry(); steamGeo.setAttribute('position', new THREE.BufferAttribute(steamArr, 3));
  const steamPts = new THREE.Points(steamGeo, new THREE.PointsMaterial({ map: glowDotTex, color: 0xfff4e8, size: 0.28, transparent: true, opacity: 0.45, depthWrite: false })); steamPts.position.set(0, 1.42, 0.10);
  hearthGroup.add(hBase, hTrim, hBack, hood, chimney, coalBed, skillet, skHandle, steakMesh, butterPat, rosemary, steamPts);
  tagInteractive(hearthGroup, { type: 'basementSteak', message: '🔥 已翻转铸铁锅中的雪花牛排！' });
  group.add(hearthGroup);

  // Hanging Copper Pot Rack
  const rackBar = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 3.2, 10), ironMat); rackBar.rotation.z = Math.PI / 2; rackBar.position.set(-4.8, 3.25, -1.6); group.add(rackBar);
  [-6.2, -3.4].forEach((rx) => { const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.35, 8), ironMat); rod.position.set(rx, 3.92, -1.6); group.add(rod); });
  for (let p = 0; p < 5; p++) {
    const px = -6.0 + p * 0.60;
    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18 + (p % 2) * 0.05, 0.17 + (p % 2) * 0.04, p % 2 === 0 ? 0.18 : 0.08, 18), copperMat);
    pot.rotation.x = Math.PI / 2; pot.position.set(px, 2.86, -1.6);
    const hnd = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.34, 0.02), ironMat); hnd.position.set(px, 3.12, -1.6); group.add(pot, hnd);
  }

  // Marble Prep & Patisserie Island with Dynamic Plated Steak Dish Holder!
  const islandGroup = new THREE.Group(); islandGroup.position.set(-4.8, 0, 1.0);
  const islBase = new THREE.Mesh(createRoundedBoxGeo(3.8, 0.88, 1.62, 0.03, 2), darkOakMat); islBase.position.y = 0.44;
  const islTop = new THREE.Mesh(createRoundedBoxGeo(3.96, 0.10, 1.78, 0.03, 2), marbleTopMat); islTop.position.y = 0.94;
  const islRail = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 3.5, 8), goldMat); islRail.rotation.z = Math.PI / 2; islRail.position.set(0, 0.72, 0.88);
  const platedDishHolder = new THREE.Group(); platedDishHolder.position.set(-1.12, 1.00, 0.0);
  const bsDessertHolder = new THREE.Group();
  const mixBowl = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 12, 0, Math.PI * 2, Math.PI * 0.45, Math.PI * 0.55), copperMat.clone());
  mixBowl.material.side = THREE.DoubleSide; mixBowl.position.set(1.42, 1.18, -0.35);
  islandGroup.add(islBase, islTop, islRail, platedDishHolder, bsDessertHolder, mixBowl);
  group.add(islandGroup);

  function buildSteakDishMesh(dishKey) {
    const dg = new THREE.Group();
    const sPlate = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.34, 0.034, 28), ivoryMat); sPlate.position.y = 0.017;
    const sRim = new THREE.Mesh(new THREE.TorusGeometry(0.40, 0.012, 8, 28), goldMat); sRim.rotation.x = Math.PI / 2; sRim.position.y = 0.034;
    dg.add(sPlate, sRim);
    if (dishKey === 'wellington') {
      // Golden lattice puff pastry log with exposed ruby filet core!
      const pastryMat = new THREE.MeshStandardMaterial({ color: 0xdca048, roughness: 0.56 });
      const duxMat = new THREE.MeshStandardMaterial({ color: 0x3b2820, roughness: 0.88 });
      const filetMat = new THREE.MeshStandardMaterial({ color: 0xd8465a, roughness: 0.36 });
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.20, 0.52, 18), pastryMat); log.rotation.z = Math.PI / 2; log.position.set(0, 0.21, 0);
      const dux = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.04, 16), duxMat); dux.rotation.z = Math.PI / 2; dux.position.set(0.26, 0.21, 0);
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.055, 16), filetMat); core.rotation.z = Math.PI / 2; core.position.set(0.268, 0.21, 0);
      // Golden diamond lattice bands
      for (let i = -2; i <= 2; i++) {
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.204, 0.012, 6, 18), goldMat); band.rotation.y = Math.PI / 2 + 0.3; band.position.set(i * 0.09, 0.21, 0); dg.add(band);
      }
      dg.add(log, dux, core);
    } else if (dishKey === 'bourguignon') {
      // Crimson enameled cast-iron cocotte filled with glossy Burgundy stew!
      const cocMat = new THREE.MeshPhysicalMaterial({ color: 0xa61e2e, roughness: 0.22, clearcoat: 0.88 });
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.25, 0.22, 24), cocMat); pot.position.y = 0.14;
      const stew = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.03, 22), new THREE.MeshPhysicalMaterial({ color: 0x4c141c, roughness: 0.12, clearcoat: 0.95 })); stew.position.y = 0.24;
      dg.add(pot, stew);
      [[-0.10, -0.06], [0.08, 0.05], [0.0, -0.10], [-0.06, 0.10]].forEach(([bx, bz]) => {
        const beef = new THREE.Mesh(createRoundedBoxGeo(0.09, 0.07, 0.09, 0.02, 1), new THREE.MeshStandardMaterial({ color: 0x62261e, roughness: 0.4 })); beef.position.set(bx, 0.27, bz); dg.add(beef);
      });
      [[0.13, -0.08], [-0.14, 0.04]].forEach(([cx, cz]) => {
        const onion = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), new THREE.MeshStandardMaterial({ color: 0xf6eed8 })); onion.position.set(cx, 0.265, cz); dg.add(onion);
      });
      const carrot = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.06, 8), new THREE.MeshStandardMaterial({ color: 0xe87c24 })); carrot.position.set(0.02, 0.27, 0.0); dg.add(carrot);
    } else if (dishKey === 'carpaccio') {
      // Wide plate arranged with thin ruby tenderloin petals, arugula & Parmesan curls
      const rawMat = new THREE.MeshPhysicalMaterial({ color: 0xc22238, roughness: 0.22, clearcoat: 0.65 });
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.012, 14), rawMat);
        p.position.set(Math.cos(a) * 0.16, 0.042, Math.sin(a) * 0.16); dg.add(p);
      }
      const greenMat = new THREE.MeshStandardMaterial({ color: 0x3b7a38, roughness: 0.72 });
      for (let i = 0; i < 5; i++) {
        const lf = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 6), greenMat); lf.scale.set(1.6, 0.25, 0.7);
        lf.position.set((i - 2) * 0.045, 0.065, Math.sin(i) * 0.06); lf.rotation.y = i * 0.8; dg.add(lf);
      }
      for (let i = 0; i < 4; i++) {
        const sh = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.012, 0.035), new THREE.MeshStandardMaterial({ color: 0xf4e8c4 }));
        sh.position.set((i - 1.5) * 0.07, 0.082, (i % 2 - 0.5) * 0.08); sh.rotation.set(0.25, i, 0.18); dg.add(sh);
      }
    } else {
      // Classic rosy-pink medium-rare sliced steak with jus & asparagus
      const jus = new THREE.Mesh(new THREE.CircleGeometry(0.24, 20), new THREE.MeshPhysicalMaterial({ color: 0x3b120e, roughness: 0.12, clearcoat: 0.95 }));
      jus.rotation.x = -Math.PI / 2; jus.position.y = 0.039; dg.add(jus);
      const sliceMat = new THREE.MeshStandardMaterial({ color: 0xe66272, map: createSteakMaps(3, activeCut), roughness: 0.34 });
      const crustMat = new THREE.MeshStandardMaterial({ color: 0x562b16, roughness: 0.62 });
      for (let sl = 0; sl < 5; sl++) {
        const piece = new THREE.Mesh(createRoundedBoxGeo(0.085, 0.048, 0.28, 0.01, 1), [crustMat, crustMat, sliceMat, crustMat, sliceMat, crustMat]);
        piece.position.set(-0.18 + sl * 0.095, 0.082, -0.02); piece.rotation.set(0.55, 0.14, 0.12); dg.add(piece);
      }
      for (let a = 0; a < 3; a++) {
        const asp = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.02, 0.34, 8), new THREE.MeshStandardMaterial({ color: 0x4b8a3a, roughness: 0.65 }));
        asp.rotation.z = Math.PI / 2; asp.position.set(0.02, 0.056, 0.18 + a * 0.042); dg.add(asp);
      }
    }
    tagInteractive(dg, { type: 'basementDishItem', dishKey: `steak_${dishKey}` });
    return dg;
  }

  function craftSteakDish(dishKey) {
    while (platedDishHolder.children.length > 0) platedDishHolder.remove(platedDishHolder.children[0]);
    platedDishHolder.add(buildSteakDishMesh(dishKey));
    playSizzle();
    const info = STEAK_DISHES[dishKey] || STEAK_DISHES.sear;
    return {
      title: `🥩 ${info.name}`,
      subtitle: `肉品选用：${(STEAK_CUTS[activeCut] || STEAK_CUTS.ribeye).label}`,
      origin: info.origin,
      ingredients: info.ingredients,
      tip: '点击餐盘上的菜品可随时重新打开这道名菜的历史起源与用料卡片！'
    };
  }
  craftSteakDish('sear');

  const cBump = createCreamMicroBumpMap();
  const rosGeo = createStarTipSpiralGeometry({ turns: 1.8, flutes: 8, baseR: 0.036, height: 0.042, tubeR: 0.014, tipCurl: 0.008, pathSegs: 28, radialSegs: 12 });
  function buildBasementDessertMesh(kind) {
    const dg = new THREE.Group();
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.18, 0.026, 24), ivoryMat); plate.position.y = 0.013;
    const pr = new THREE.Mesh(new THREE.TorusGeometry(0.225, 0.01, 8, 24), goldMat); pr.rotation.x = Math.PI / 2; pr.position.y = 0.026;
    dg.add(plate, pr);
    if (kind === 0) {
      const dish = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.09, 22), ivoryMat); dish.position.y = 0.068;
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.148, 0.016, 22), new THREE.MeshPhysicalMaterial({ color: 0xc26e1a, roughness: 0.12, clearcoat: 1.0 })); top.position.y = 0.115;
      const ros = new THREE.Mesh(rosGeo, new THREE.MeshPhysicalMaterial({ color: 0xfffaf2, bumpMap: cBump, bumpScale: 0.008, roughness: 0.28 })); ros.position.set(0.05, 0.122, 0.03);
      const sb = buildRealStrawberryMesh(0.42); sb.position.set(-0.04, 0.132, -0.02); dg.add(dish, top, ros, sb);
    } else if (kind === 1) {
      const cake = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.135, 0.125, 22), new THREE.MeshStandardMaterial({ color: 0x3b2218, roughness: 0.85 })); cake.position.y = 0.088;
      const lava = new THREE.Mesh(new THREE.SphereGeometry(0.115, 16, 10), new THREE.MeshPhysicalMaterial({ color: 0x240f08, roughness: 0.10, clearcoat: 1.0 })); lava.scale.set(1.0, 0.25, 1.0); lava.position.set(0.04, 0.148, 0.04);
      const flow = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.09, 0.016, 16), lava.material); flow.position.set(0.12, 0.036, 0.06);
      const scoop = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 12), new THREE.MeshStandardMaterial({ color: 0xfff5e0, roughness: 0.42 })); scoop.position.set(-0.10, 0.082, 0.08);
      const sb = buildRealStrawberryMesh(0.38); sb.position.set(0, 0.162, 0); dg.add(cake, lava, flow, scoop, sb);
    } else {
      const ram = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.13, 0.10, 22), copperMat); ram.position.y = 0.072;
      const rise = new THREE.Mesh(new THREE.CylinderGeometry(0.132, 0.138, 0.125, 22), new THREE.MeshStandardMaterial({ color: 0xdfa65c, roughness: 0.78 })); rise.position.y = 0.155;
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.132, 18, 10), new THREE.MeshStandardMaterial({ color: 0xe6b672, roughness: 0.80 })); cap.scale.y = 0.35; cap.position.y = 0.212;
      const rose = buildRealRoseMesh(0.42); rose.position.set(0, 0.245, 0); dg.add(ram, rise, cap, rose);
    }
    dg.scale.setScalar(1.18);
    return dg;
  }
  let bsDessertCount = 0;
  function addBasementDessert() {
    const slotX = [-0.22, 0.38, 0.96][bsDessertCount % 3];
    const kind = bsDessertCount % 3;
    if (bsDessertCount >= 3 && bsDessertHolder.children[kind]) bsDessertHolder.remove(bsDessertHolder.children[kind]);
    const mesh = buildBasementDessertMesh(kind); mesh.position.set(slotX, 1.00, 0.12); bsDessertHolder.add(mesh);
    bsDessertCount++;
    return ['焦糖布蕾 Crème Brûlée', '熔岩巧克力蛋糕 Lava Cake', '玫瑰莓果舒芙蕾 Soufflé'][kind];
  }
  addBasementDessert();

  // 3. ZONE 2 — ROYAL WINE CELLAR
  const wineGroup = new THREE.Group(); wineGroup.position.set(1.8, 0, 0);
  const rackBack = new THREE.Mesh(new THREE.BoxGeometry(5.6, 3.8, 0.18), darkOakMat); rackBack.position.set(0, 1.9, -6.78); wineGroup.add(rackBack);
  for (let sh = 0; sh < 5; sh++) {
    const plank = new THREE.Mesh(new THREE.BoxGeometry(5.5, 0.08, 0.62), warmOakMat); plank.position.set(0, 0.68 + sh * 0.68, -6.48); wineGroup.add(plank);
  }
  const emeraldGlass = new THREE.MeshPhysicalMaterial({ color: 0x164428, roughness: 0.08, clearcoat: 1.0, metalness: 0.1 });
  const amberGlass = new THREE.MeshPhysicalMaterial({ color: 0x623a12, roughness: 0.08, clearcoat: 1.0, metalness: 0.1 });
  for (let row = 0; row < 5; row++) for (let col = 0; col < 10; col++) {
    const bx = -2.35 + col * 0.52, by = 0.80 + row * 0.68;
    const bMat = (row + col) % 3 === 0 ? amberGlass : emeraldGlass;
    const bot = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.34, 10), bMat); bot.rotation.x = Math.PI / 2; bot.position.set(bx, by, -6.44);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.055, 0.14, 8), bMat); neck.rotation.x = Math.PI / 2; neck.position.set(bx, by, -6.22);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.05, 8), col % 2 === 0 ? goldMat : new THREE.MeshStandardMaterial({ color: 0x8a1828, roughness: 0.45 })); cap.rotation.x = Math.PI / 2; cap.position.set(bx, by, -6.14);
    wineGroup.add(bot, neck, cap);
  }
  const barrelProf = [new THREE.Vector2(0, -0.55), new THREE.Vector2(0.36, -0.55), new THREE.Vector2(0.45, -0.25), new THREE.Vector2(0.48, 0), new THREE.Vector2(0.45, 0.25), new THREE.Vector2(0.36, 0.55), new THREE.Vector2(0, 0.55)];
  const barrelGeo = new THREE.LatheGeometry(barrelProf, 22); barrelGeo.rotateX(Math.PI / 2);
  [[-1.65, 0.60], [-0.55, 0.60], [0.55, 0.60], [1.65, 0.60], [-1.10, 1.50], [0.0, 1.50], [1.10, 1.50]].forEach(([bx, by]) => {
    const br = new THREE.Mesh(barrelGeo, barrelMat); br.position.set(bx, by, -4.9);
    [-0.42, -0.18, 0.18, 0.42].forEach((hz) => {
      const hr = Math.abs(hz) > 0.3 ? 0.415 : 0.468;
      const hoop = new THREE.Mesh(new THREE.TorusGeometry(hr, 0.020, 6, 22), ironMat); hoop.position.set(bx, by, -4.9 + hz); wineGroup.add(hoop);
    });
    const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.028, 0.16, 8), goldMat); tap.rotation.x = Math.PI / 2; tap.position.set(bx, by - 0.16, -4.30); wineGroup.add(br, tap);
  });
  const wTable = new THREE.Group(); wTable.position.set(0, 0, 1.2);
  const wTop = new THREE.Mesh(createRoundedBoxGeo(2.2, 0.12, 1.35, 0.03, 2), warmOakMat); wTop.position.y = 0.88;
  const wPed = new THREE.Mesh(barrelGeo, barrelMat); wPed.rotation.x = Math.PI / 2; wPed.scale.set(0.95, 0.72, 0.95); wPed.position.y = 0.44;
  const decGeo = new THREE.LatheGeometry([new THREE.Vector2(0, 0), new THREE.Vector2(0.16, 0), new THREE.Vector2(0.18, 0.08), new THREE.Vector2(0.055, 0.24), new THREE.Vector2(0.042, 0.36), new THREE.Vector2(0.072, 0.42)], 22);
  const decanter = new THREE.Mesh(decGeo, crystalMat); decanter.position.set(0, 0.94, -0.05);
  const decWine = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.155, 0.11, 20), wineRubyMat); decWine.position.set(0, 1.00, -0.05);
  const glassFills = [];
  [-0.46, 0.46].forEach((gx) => {
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.075, 0.014, 16), crystalMat); foot.position.set(gx, 0.95, 0.14);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.010, 0.010, 0.14, 8), crystalMat); stem.position.set(gx, 1.02, 0.14);
    const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.045, 0.14, 16, 1, true), crystalMat); bowl.position.set(gx, 1.15, 0.14);
    const fill = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.040, 0.095, 16), wineRubyMat); fill.position.set(gx, 1.12, 0.14); fill.scale.y = 0.25;
    glassFills.push(fill); wTable.add(foot, stem, bowl, fill);
  });
  wTable.add(wTop, wPed, decanter, decWine);
  tagInteractive(wTable, { type: 'basementWine', message: '🍷 已开启珍藏年份波尔多醒酒倒杯，香气馥郁！' });
  wineGroup.add(wTable); group.add(wineGroup);

  // 4. ZONE 3 — ALPINE CHEESE CAVE (5 Named Cheeses: 1-Click Intro / Dbl-Click Cut / Long-Press Regional Dish!)
  const cheeseGroup = new THREE.Group(); cheeseGroup.position.set(7.6, 0, 0);
  const comteMat = new THREE.MeshStandardMaterial({ map: createCheeseRindMaps('comte'), roughness: 0.72 });
  const goudaMat = new THREE.MeshStandardMaterial({ map: createCheeseRindMaps('gouda'), roughness: 0.34 });
  const brieMat = new THREE.MeshStandardMaterial({ map: createCheeseRindMaps('brie'), roughness: 0.85 });
  const blueMat = new THREE.MeshStandardMaterial({ map: createCheeseRindMaps('roquefort'), roughness: 0.82 });
  const mozzMat = new THREE.MeshStandardMaterial({ map: createCheeseRindMaps('mozzarella'), roughness: 0.42 });
  const pasteMat = new THREE.MeshStandardMaterial({ color: 0xf7e19c, roughness: 0.56 });

  for (let sh = 0; sh < 4; sh++) {
    const sy = 0.78 + sh * 0.78;
    const plankE = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.07, 8.2), warmOakMat); plankE.position.set(2.45, sy, -1.0); cheeseGroup.add(plankE);
    const plankN = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.07, 0.86), warmOakMat); plankN.position.set(0.2, sy, -6.2); cheeseGroup.add(plankN);
    for (let i = 0; i < 5; i++) {
      const mat = [comteMat, goudaMat, brieMat, blueMat, mozzMat][(sh + i) % 5];
      const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, mat === brieMat ? 0.14 : 0.24, 20), mat);
      wh.position.set(2.42, sy + 0.15, -3.6 + i * 1.42); cheeseGroup.add(wh);
    }
    for (let i = 0; i < 4; i++) {
      const mat = [comteMat, blueMat, goudaMat, brieMat][(sh + i) % 4];
      const wx = -1.35 + i * 1.02;
      if (i === 0) {
        const cwShape = new THREE.Shape(); cwShape.moveTo(0, 0); cwShape.absarc(0, 0, 0.32, 0, Math.PI * 1.62, false); cwShape.lineTo(0, 0);
        const cwGeo = new THREE.ExtrudeGeometry(cwShape, { depth: 0.22, bevelEnabled: false }); cwGeo.rotateX(-Math.PI / 2);
        const wh = new THREE.Mesh(cwGeo, [pasteMat, mat]); wh.position.set(wx, sy + 0.04, -6.18); cheeseGroup.add(wh);
      } else {
        const wh = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.22, 20), mat); wh.position.set(wx, sy + 0.15, -6.18); cheeseGroup.add(wh);
      }
    }
  }

  // Interactive Cheese Tasting Board holding all 5 Named Cheeses + Crafted Regional Dish Slot!
  const cTable = new THREE.Group(); cTable.position.set(-0.2, 0, 1.2);
  const cTop = new THREE.Mesh(createRoundedBoxGeo(2.8, 0.14, 1.56, 0.03, 2), warmOakMat); cTop.position.y = 0.88;
  [[-1.18, -0.56], [1.18, -0.56], [-1.18, 0.56], [1.18, 0.56]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.84, 0.14), darkOakMat); leg.position.set(lx, 0.42, lz); cTable.add(leg);
  });
  const board = new THREE.Mesh(createRoundedBoxGeo(2.35, 0.045, 0.92, 0.02, 1), darkOakMat); board.position.set(0, 0.975, -0.18);
  const cheeseMeshes = {};
  const cheeseSliceOffsets = {};
  const cheeseSpecs = [
    ['roquefort', -0.92, blueMat, 0.18, 0.16],
    ['mozzarella', -0.46, mozzMat, 0.16, 0.14],
    ['comte', 0.0, comteMat, 0.20, 0.18],
    ['gouda', 0.48, goudaMat, 0.18, 0.15],
    ['brie', 0.94, brieMat, 0.19, 0.11]
  ];
  cheeseSpecs.forEach(([id, cx, mat, rad, h]) => {
    const cg = new THREE.Group(); cg.position.set(cx, 1.00, -0.22);
    const wheel = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, h, 18), mat); wheel.position.y = h * 0.5;
    const cutPiece = new THREE.Mesh(createRoundedBoxGeo(0.14, h * 0.8, 0.10, 0.01, 1), id === 'roquefort' ? blueMat : id === 'mozzarella' ? mozzMat : pasteMat);
    cutPiece.position.set(0, h * 0.42, rad + 0.05); cutPiece.visible = false;
    cg.add(wheel, cutPiece);
    tagInteractive(cg, { type: 'basementCheeseItem', cheeseId: id });
    cTable.add(cg);
    cheeseMeshes[id] = { group: cg, cutPiece };
    cheeseSliceOffsets[id] = 0;
  });

  const cheeseDishHolder = new THREE.Group(); cheeseDishHolder.position.set(0.0, 0.96, 0.44);
  const honeyJar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.15, 16), new THREE.MeshPhysicalMaterial({ color: 0xf4a622, roughness: 0.12, clearcoat: 1.0, transparent: true, opacity: 0.88 }));
  honeyJar.position.set(-1.12, 1.03, 0.42);
  cTable.add(cTop, board, cheeseDishHolder, honeyJar);
  cheeseGroup.add(cTable); group.add(cheeseGroup);

  function buildCheeseDishMesh(cheeseId) {
    const dg = new THREE.Group();
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.25, 0.028, 26), ivoryMat); plate.position.y = 0.014;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.30, 0.01, 8, 26), goldMat); rim.rotation.x = Math.PI / 2; rim.position.y = 0.028;
    dg.add(plate, rim);
    if (cheeseId === 'mozzarella') {
      // Wood-fired Neapolitan Margherita Pizza (red tomato + white mozzarella + green basil!)
      const crust = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.042, 8, 26), new THREE.MeshStandardMaterial({ color: 0xdca052, roughness: 0.82 })); crust.rotation.x = Math.PI / 2; crust.position.y = 0.048;
      const sauce = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.02, 24), new THREE.MeshStandardMaterial({ color: 0xc62a28, roughness: 0.55 })); sauce.position.y = 0.042;
      dg.add(crust, sauce);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), mozzMat); m.scale.y = 0.35; m.position.set(Math.cos(a) * 0.12, 0.056, Math.sin(a) * 0.12); dg.add(m);
        if (i % 2 === 0) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 6), new THREE.MeshStandardMaterial({ color: 0x2f7d32 })); b.scale.set(1.3, 0.2, 0.7); b.position.set(Math.cos(a + 0.4) * 0.08, 0.068, Math.sin(a + 0.4) * 0.08); dg.add(b); }
      }
    } else if (cheeseId === 'comte') {
      // Simmering Alpine Copper Fondue Pot!
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.16, 0.16, 20), copperMat); pot.position.y = 0.12;
      const cheese = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.02, 20), new THREE.MeshStandardMaterial({ color: 0xf7da7c, roughness: 0.28 })); cheese.position.y = 0.195;
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.22, 8), darkOakMat); handle.rotation.z = Math.PI / 2; handle.position.set(0.26, 0.15, 0);
      const skewer = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.30, 6), goldMat); skewer.rotation.z = 0.5; skewer.position.set(-0.08, 0.25, 0.04);
      dg.add(pot, cheese, handle, skewer);
    } else if (cheeseId === 'brie') {
      // Baked Oozing Brie with honey glaze, figs & rosemary
      const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.20, 0.10, 22), brieMat); wheel.position.y = 0.08;
      const honey = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.014, 18), new THREE.MeshPhysicalMaterial({ color: 0xf0a224, roughness: 0.12, clearcoat: 1.0 })); honey.position.y = 0.132;
      [[-0.06, -0.04], [0.06, 0.05]].forEach(([fx, fz]) => { const fig = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), new THREE.MeshStandardMaterial({ color: 0x6c2448 })); fig.position.set(fx, 0.15, fz); dg.add(fig); });
      dg.add(wheel, honey);
    } else if (cheeseId === 'gouda') {
      // Caramelized Onion Melted Gouda Toast
      const toast = new THREE.Mesh(createRoundedBoxGeo(0.32, 0.055, 0.24, 0.015, 1), new THREE.MeshStandardMaterial({ color: 0xce9650, roughness: 0.85 })); toast.position.y = 0.06;
      const melt = new THREE.Mesh(createRoundedBoxGeo(0.28, 0.032, 0.20, 0.015, 1), new THREE.MeshPhysicalMaterial({ color: 0xf4a828, roughness: 0.24, clearcoat: 0.72 })); melt.position.y = 0.095;
      dg.add(toast, melt);
    } else {
      // Roquefort Pear & Walnut Tartine
      const bread = new THREE.Mesh(createRoundedBoxGeo(0.34, 0.048, 0.22, 0.015, 1), new THREE.MeshStandardMaterial({ color: 0xa67446, roughness: 0.88 })); bread.position.y = 0.055;
      const crumb = new THREE.Mesh(createRoundedBoxGeo(0.20, 0.05, 0.14, 0.02, 1), blueMat); crumb.position.set(-0.04, 0.095, 0);
      const pear = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), new THREE.MeshStandardMaterial({ color: 0xdca444 })); pear.scale.set(1.2, 0.5, 0.8); pear.position.set(0.08, 0.095, 0.02);
      dg.add(bread, crumb, pear);
    }
    tagInteractive(dg, { type: 'basementDishItem', dishKey: `cheese_${cheeseId}` });
    return dg;
  }

  function playSizzle() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      const ctx = new AC();
      const buf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.42), ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.2));
      const src = ctx.createBufferSource(); src.buffer = buf;
      const flt = ctx.createBiquadFilter(); flt.type = 'highpass'; flt.frequency.value = 3200;
      const gn = ctx.createGain(); gn.gain.value = 0.08;
      src.connect(flt); flt.connect(gn); gn.connect(ctx.destination); src.start();
    } catch (_) {}
  }

  function setSteakCut(cutKey) {
    activeCut = STEAK_CUTS[cutKey] ? cutKey : 'ribeye';
    steakMat.map = createSteakMaps(steakStage, activeCut);
    steakMat.needsUpdate = true;
    return `🥩 已切换牛排部位：${STEAK_CUTS[activeCut].label}`;
  }

  function advanceSteakStage() {
    steakStage = (steakStage + 1) % 4;
    steakMat.map = createSteakMaps(steakStage, activeCut); steakMat.needsUpdate = true;
    butterPat.visible = steakStage >= 2; rosemary.visible = steakStage >= 1;
    if (steakStage === 3) craftSteakDish('sear');
    else playSizzle();
    return ['🥩 生鲜牛排已入铸铁锅！', '🔥 单面煎至焦香金黄，加入迷迭香！', '🧈 淋上融化香草黄油，美拉德炭烤格纹成型！', '🍽️ 五分熟牛排已装盘，可点击餐盘查看名菜典故！'][steakStage];
  }

  let wineTargetFill = 0.25, wineCurFill = 0.25;
  function pourWine() {
    wineTargetFill = wineTargetFill >= 0.9 ? 0.25 : 0.95;
    return wineTargetFill > 0.5 ? '🍷 已为您斟满两杯醇厚红宝石波尔多！' : '🍷 已清空醒酒杯，准备品鉴下一款年份佳酿～';
  }

  function getCheeseInfo(cheeseId = 'comte') {
    const c = CHEESE_CATALOG[cheeseId] || CHEESE_CATALOG.comte;
    return { title: `🧀 ${c.name} (${c.en})`, subtitle: c.subtitle, origin: c.origin, ingredients: `推荐特色料理：${c.dishName} ｜ ${c.ingredients}`, tip: `操作提示：单击看介绍 · 双击切开 · 长按制作「${c.dishName}」` };
  }

  function cutCheese(cheeseId = 'comte') {
    const id = CHEESE_CATALOG[cheeseId] ? cheeseId : 'comte';
    const entry = cheeseMeshes[id];
    if (entry) {
      cheeseSliceOffsets[id] = cheeseSliceOffsets[id] > 0.5 ? 0 : 1;
      entry.cutPiece.visible = cheeseSliceOffsets[id] > 0.5;
    }
    return `🔪 已切开「${CHEESE_CATALOG[id].name}」，散发诱人奶香！`;
  }

  function craftCheeseDish(cheeseId = 'comte') {
    const id = CHEESE_CATALOG[cheeseId] ? cheeseId : 'comte';
    while (cheeseDishHolder.children.length > 0) cheeseDishHolder.remove(cheeseDishHolder.children[0]);
    cheeseDishHolder.add(buildCheeseDishMesh(id));
    const c = CHEESE_CATALOG[id];
    return { title: `🍽️ ${c.dishName}`, subtitle: `主料：${c.name} (${c.en})`, origin: c.origin, ingredients: c.ingredients, tip: c.tip };
  }
  craftCheeseDish('mozzarella');

  function getDishCard(dishKey) {
    if (!dishKey) return getCheeseInfo('comte');
    if (dishKey.startsWith('steak_')) {
      const k = dishKey.slice(6);
      const info = STEAK_DISHES[k] || STEAK_DISHES.sear;
      return { title: `🥩 ${info.name}`, subtitle: `主料：${(STEAK_CUTS[activeCut] || STEAK_CUTS.ribeye).label}`, origin: info.origin, ingredients: info.ingredients, tip: '点击上方部位或菜品按钮可制作不同世界名菜！' };
    }
    if (dishKey.startsWith('cheese_')) {
      const id = dishKey.slice(7);
      const c = CHEESE_CATALOG[id] || CHEESE_CATALOG.comte;
      return { title: `🍽️ ${c.dishName}`, subtitle: `核心奶酪：${c.name} (${c.en})`, origin: c.origin, ingredients: c.ingredients, tip: c.tip };
    }
    return getCheeseInfo('comte');
  }

  return {
    group,
    lights: [kitchenLight, hearthGlow, wineLight, cheeseLight],
    interactRoots: [hearthGroup, islandGroup, wTable, cTable],
    advanceSteakStage,
    setSteakCut,
    craftSteakDish,
    addBasementDessert,
    pourWine,
    getCheeseInfo,
    cutCheese,
    craftCheeseDish,
    getDishCard,
    update(elapsed, stepDt) {
      coals.forEach((c, idx) => c.scale.setScalar(0.88 + Math.sin(elapsed * (6 + idx) + idx) * 0.16));
      hearthGlow.intensity = 3.2 + Math.sin(elapsed * 9) * 0.45;
      const sa = steamGeo.attributes.position.array;
      for (let i = 0; i < steamCount; i++) {
        const tau = (elapsed * 0.55 + i * 0.19) % 1.0;
        sa[i * 3] = Math.sin(elapsed * 1.4 + i) * 0.18;
        sa[i * 3 + 1] = tau * 1.35;
        sa[i * 3 + 2] = Math.cos(elapsed * 1.1 + i * 2) * 0.14;
      }
      steamGeo.attributes.position.needsUpdate = true;
      steamPts.material.opacity = steakStage === 0 ? 0.18 : 0.48;
      wineCurFill += (wineTargetFill - wineCurFill) * Math.min(1, stepDt * 3.5);
      glassFills.forEach((gf) => { gf.scale.y = wineCurFill; gf.position.y = 1.072 + wineCurFill * 0.048; });
    }
  };
}
