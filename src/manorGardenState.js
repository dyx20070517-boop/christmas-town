const GARDEN_STORAGE_KEY = 'christmas_town_manor_garden_v1';

export const MANOR_DESSERT_RECIPES = [
  {
    key: 'strawberry_tart',
    name: '维多利亚草莓奶油塔',
    emoji: '🍓',
    costStrawberry: 2,
    costRose: 0,
    desc: '酥脆黄油塔壳 + 香草卡仕达奶油 + 新鲜红宝石草莓',
    steps: ['🥣 挤满香草奶油塔底', '🍓 环绕码放鲜摘草莓', '✨ 轻刷果胶装银盘完成！']
  },
  {
    key: 'rose_macaron',
    name: '凡尔赛玫瑰马卡龙塔',
    emoji: '🌹',
    costStrawberry: 0,
    costRose: 2,
    desc: '三层法式玫瑰粉马卡龙 + 可食用玫瑰花瓣与金箔',
    steps: ['🥣 拌匀玫瑰树莓夹心', '🌹 层层叠砌马卡龙塔', '✨ 点缀玫瑰瓣与金箔！']
  },
  {
    key: 'velvet_cake',
    name: '草莓玫瑰丝绒千层蛋糕',
    emoji: '🎂',
    costStrawberry: 2,
    costRose: 2,
    desc: '庄园招牌双味三层庆典蛋糕，配鲜草莓与盛放红玫瑰',
    steps: ['🥣 抹匀马斯卡彭丝绒霜', '🍓 铺上草莓切片与玫瑰', '✨ 镶嵌金边盛装上桌！']
  },
  {
    key: 'royal_tea_tier',
    name: '玫瑰草莓英式下午茶架',
    emoji: '🫖',
    costStrawberry: 1,
    costRose: 1,
    desc: '黄铜三层下午茶塔，摆满草莓司康、玫瑰杯子蛋糕与骨瓷茶杯',
    steps: ['🥣 备好司康与玫瑰酱', '🌹 摆盘三层黄铜茶架', '✨ 斟满伯爵红茶完成！']
  },
  {
    key: 'rose_mousse',
    name: '晶莹草莓玫瑰慕斯杯',
    emoji: '🍮',
    costStrawberry: 1,
    costRose: 2,
    desc: '水晶高脚杯分层玫瑰凝露与鲜奶慕斯，点缀整颗鲜草莓',
    steps: ['🥣 注入双层玫瑰奶冻', '🍓 顶饰整颗草莓与花瓣', '✨ 撒上细糖霜装盘完成！']
  }
];

function defaultGardenState() {
  return {
    strawberries: 2,
    roses: 2,
    plots: {
      strawberry: [3, 2, 1, 0],
      rose: [3, 2, 1, 0]
    },
    desserts: []
  };
}

function normalizeState(raw) {
  const def = defaultGardenState();
  if (!raw || typeof raw !== 'object') return def;
  const sPlots = Array.isArray(raw.plots?.strawberry) && raw.plots.strawberry.length === 4
    ? raw.plots.strawberry.map((v) => Math.max(0, Math.min(3, Math.round(Number(v) || 0))))
    : def.plots.strawberry;
  const rPlots = Array.isArray(raw.plots?.rose) && raw.plots.rose.length === 4
    ? raw.plots.rose.map((v) => Math.max(0, Math.min(3, Math.round(Number(v) || 0))))
    : def.plots.rose;
  const desserts = Array.isArray(raw.desserts)
    ? raw.desserts.slice(0, 8).filter((d) => d && typeof d.recipeKey === 'string')
    : [];
  return {
    strawberries: Math.max(0, Math.round(Number(raw.strawberries) ?? def.strawberries)),
    roses: Math.max(0, Math.round(Number(raw.roses) ?? def.roses)),
    plots: { strawberry: sPlots, rose: rPlots },
    desserts
  };
}

export function loadManorGardenState() {
  try {
    const raw = localStorage.getItem(GARDEN_STORAGE_KEY);
    if (raw) return normalizeState(JSON.parse(raw));
  } catch (_) {}
  return defaultGardenState();
}

export function saveManorGardenState(st) {
  const norm = normalizeState(st);
  try {
    localStorage.setItem(GARDEN_STORAGE_KEY, JSON.stringify(norm));
  } catch (_) {}
  return norm;
}

export function addHarvest(side, amount = 2) {
  const st = loadManorGardenState();
  if (side === 'strawberry') st.strawberries += amount;
  else st.roses += amount;
  return saveManorGardenState(st);
}

export function spendForDessert(recipeKey) {
  const recipe = MANOR_DESSERT_RECIPES.find((r) => r.key === recipeKey);
  if (!recipe) return { ok: false, reason: '未知食谱', state: loadManorGardenState() };
  const st = loadManorGardenState();
  if (st.strawberries < recipe.costStrawberry || st.roses < recipe.costRose) {
    return {
      ok: false,
      reason: `食材不足！需要 🍓×${recipe.costStrawberry}、🌹×${recipe.costRose}，快去庄园花圃采摘吧～`,
      state: st
    };
  }
  st.strawberries -= recipe.costStrawberry;
  st.roses -= recipe.costRose;
  const slotIdx = st.desserts.length % 8;
  const item = { id: `ds_${Date.now()}_${slotIdx}`, recipeKey, slotIdx };
  if (st.desserts.length >= 8) st.desserts.shift();
  st.desserts.push(item);
  const saved = saveManorGardenState(st);
  return { ok: true, recipe, item, state: saved };
}

export function clearManorDesserts() {
  const st = loadManorGardenState();
  st.desserts = [];
  return saveManorGardenState(st);
}
