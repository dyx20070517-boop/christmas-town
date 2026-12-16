import * as THREE from 'three';
import { createRoundedBoxGeo } from './models/proModelingKit.js?v=202612080135';

// ============================================================================
// ROOM ARCHITECTURAL OPTIONS (SHAPES, WALLS, FLOORS, WINDOWS, CURTAINS, SWATCHES)
// ============================================================================

export const FLOOR2_Y = 3.85;

export const FLOOR1_SHAPES = [
  { id: 'attic_platform', name: '错层地台树屋厅', icon: '🏔️', desc: '自带原木错层地台+嵌入式矮书柜' },
  { id: 'rectangle', name: '经典长方形宽厅', icon: '🏠', desc: '宽敞通透长方形大厅，四方开阔易摆放' },
  { id: 'square_glass', name: '全景玻璃花房厅', icon: '🌿', desc: '三面落地大开窗，尽揽屋外雪松景致' },
  { id: 'triangle_aframe', name: '三角形 A 字大厅', icon: '⛺', desc: '双斜坡围合温暖三角木屋一层空间' },
  { id: 'l_shape', name: 'L 型转角大客厅', icon: '🛋️', desc: 'L 型折角大空间，餐厅客厅自然分区' },
  { id: 'octagon', name: '八角观景大厅', icon: '🏰', desc: '八边形城堡殿堂，环绕式多扇明亮大窗' }
];

export const FLOOR2_SHAPES = [
  { id: 'attic_loft', name: '雪顶天窗斜阁楼', icon: '🏔️', desc: '雪坡斜顶+六格透光大天窗+绯红星纹卧室' },
  { id: 'triangle_aframe', name: '三角形 A 字尖顶阁', icon: '⛺', desc: '大斜角木梁尖顶阁楼与三角观景玻璃窗' },
  { id: 'glass_conservatory', name: '玻璃顶阳光星空房', icon: '🌿', desc: '透明双坡玻璃屋顶，躺在床上看雪花极光' },
  { id: 'rectangle_suite', name: '长方形奢华二层套间', icon: '🏠', desc: '方正开阔的二层起居套房配三面观景大窗' },
  { id: 'octagon_tower', name: '八角星空观景塔', icon: '🏰', desc: '浪漫多面城堡塔楼顶层，八面采光绝美' },
  { id: 'terrace_balcony', name: '半开放雪景露台阁', icon: '🌸', desc: '原木栏杆观雪大露台，可摆茶桌赏雪松' }
];

export const ROOM_SHAPES = FLOOR1_SHAPES;

export const WALL_MATERIALS = [
  { id: 'wood_slat', name: '暖意原木护墙', icon: '🪵', color: '#8f5f3b', glass: false },
  { id: 'glass_panoramic', name: '全景透明玻璃墙', icon: '🪟', color: '#b8dcf0', glass: true },
  { id: 'crimson_star', name: '圣诞绯红星纹', icon: '🎄', color: '#9c2d31', glass: false },
  { id: 'french_cream', name: '法式奶油石膏线', icon: '🏛️', color: '#efe5d2', glass: false },
  { id: 'vintage_floral', name: '法式复古碎花', icon: '🌸', color: '#f3ead9', glass: false },
  { id: 'sage_stripe', name: '鼠尾草竖条纹', icon: '🌿', color: '#7d937e', glass: false },
  { id: 'dusty_rose', name: '灰粉浪漫灰泥', icon: '🩰', color: '#d7a5a8', glass: false },
  { id: 'dark_walnut', name: '英伦深胡桃木', icon: '🎻', color: '#4d3121', glass: false },
  { id: 'warm_brick', name: '复古暖红文化砖', icon: '🧱', color: '#a04d3c', glass: false },
  { id: 'forest_wainscot', name: '森系墨绿护墙', icon: '🌲', color: '#274d3b', glass: false },
  { id: 'cloud_terrazzo', name: '奶油洞石艺术漆', icon: '☁️', color: '#e9dfd0', glass: false },
  { id: 'starry_navy', name: '午夜星月烫金', icon: '🌌', color: '#1b2b4e', glass: false }
];

export const FLOOR_MATERIALS = [
  { id: 'diamond_parquet', name: '菱形拼花木板', icon: '🔶', color: '#8d5d38', glass: false },
  { id: 'herringbone_oak', name: '法式人字拼橡木', icon: '🪵', color: '#b07e4f', glass: false },
  { id: 'dark_walnut_plank', name: '深胡桃复古地板', icon: '🌰', color: '#4a301f', glass: false },
  { id: 'carrara_marble', name: '爵士白大理石', icon: '🤍', color: '#ece9e2', glass: false },
  { id: 'vintage_mosaic', name: '复古碎花花砖', icon: '🌼', color: '#dfd0bc', glass: false },
  { id: 'checkerboard', name: '巴黎黑白棋盘格', icon: '♟️', color: '#d8d5ce', glass: false },
  { id: 'cream_microcement', name: '奶油微水泥地面', icon: '🍦', color: '#e6dccb', glass: false },
  { id: 'warm_terracotta', name: '南法暖陶土砖', icon: '🏺', color: '#b46246', glass: false },
  { id: 'wool_carpet', name: '米白羊绒满铺毯', icon: '🧶', color: '#e9dfd1', glass: false },
  { id: 'ice_glass_floor', name: '冰晶透明玻璃地', icon: '❄️', color: '#bfe2f5', glass: true }
];

export const WINDOW_STYLES = [
  { id: 'french_wood', name: '原木法式格子窗', icon: '🪵', frame: '#7a4d2c', tint: '#d9ecfa', opacity: 0.28 },
  { id: 'frameless_glass', name: '极简无框大玻璃', icon: '🪟', frame: '#d8ccb8', tint: '#e4f4ff', opacity: 0.18 },
  { id: 'black_iron_loft', name: '工业黑铁细格窗', icon: '🖤', frame: '#23262b', tint: '#d4e8f8', opacity: 0.26 },
  { id: 'arched_cathedral', name: '哥特拱形花窗', icon: '⛪', frame: '#5e422b', tint: '#f3e1c2', opacity: 0.34 },
  { id: 'gold_baroque', name: '鎏金巴洛克拱窗', icon: '✨', frame: '#cfa047', tint: '#e6f1fa', opacity: 0.26 },
  { id: 'frosted_snow', name: '霜花雾面冰晶窗', icon: '❄️', frame: '#eef4fa', tint: '#d5ecfb', opacity: 0.48 },
  { id: 'shoji_wood', name: '日式原木格栅窗', icon: '🏮', frame: '#a27247', tint: '#fff1d9', opacity: 0.42 },
  { id: 'rose_stained', name: '彩绘琉璃艺术窗', icon: '🌹', frame: '#3d2c25', tint: '#f4c7d7', opacity: 0.44 }
];

export const CURTAIN_STYLES = [
  { id: 'garland', name: '圣诞松果花环框', icon: '🎄' },
  { id: 'sheer_white', name: '奶油柔光白纱帘', icon: '🤍' },
  { id: 'crimson_velvet', name: '复古酒红丝绒帘', icon: '❤️' },
  { id: 'forest_velvet', name: '森系墨绿丝绒帘', icon: '🌲' },
  { id: 'none', name: '极简无窗帘', icon: '🚫' }
];

export const LIGHTING_MOODS = [
  { id: 'warm_twilight', name: '冬景暖暮', icon: '✨' },
  { id: 'snow_daylight', name: '雪日晴窗', icon: '❄️' },
  { id: 'pink_sunset', name: '粉霞晚照', icon: '🌸' },
  { id: 'aurora_night', name: '极光星夜', icon: '🌌' },
  { id: 'candle_hearth', name: '壁炉烛夜', icon: '🕯️' }
];

export const FURNITURE_SWATCHES = [
  { id: 'default', name: '原版配色', hex: null, preview: 'linear-gradient(135deg,#e2b97e,#b8453c)' },
  { id: 'cream', name: '奶油云朵', hex: '#f4ead8', preview: '#f4ead8' },
  { id: 'crimson', name: '圣诞酒红', hex: '#9e2a2f', preview: '#9e2a2f' },
  { id: 'forest', name: '森系松绿', hex: '#2d5a42', preview: '#2d5a42' },
  { id: 'blush', name: '蔷薇柔粉', hex: '#e49faf', preview: '#e49faf' },
  { id: 'walnut', name: '复古胡桃', hex: '#5b3923', preview: '#5b3923' },
  { id: 'iceblue', name: '冰蓝童话', hex: '#7cb2d8', preview: '#7cb2d8' },
  { id: 'gold', name: '鎏金香槟', hex: '#d3a650', preview: '#d3a650' }
];

// ============================================================================
// PROCEDURAL CACHED CANVAS TEXTURES (WALLS, FLOORS, PAINTINGS, RUGS, STAINED GLASS)
// ============================================================================

const surfaceTextureCache = new Map();

export function getSurfaceTexture(kind, key) {
  const cacheKey = `${kind}:${key}`;
  if (surfaceTextureCache.has(cacheKey)) return surfaceTextureCache.get(cacheKey);

  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');

  if (kind === 'wall') {
    if (key === 'wood_slat') {
      ctx.fillStyle = '#8b5b38';
      ctx.fillRect(0, 0, 512, 512);
      for (let x = 0; x < 512; x += 32) {
        ctx.fillStyle = (x / 32) % 2 === 0 ? '#976640' : '#7f5130';
        ctx.fillRect(x, 0, 29, 512);
        ctx.fillStyle = 'rgba(42, 20, 8, 0.42)';
        ctx.fillRect(x + 29, 0, 3, 512);
        ctx.fillStyle = 'rgba(255, 224, 185, 0.08)';
        for (let g = 0; g < 6; g++) {
          ctx.fillRect(x + 5 + g * 4, 0, 1, 512);
        }
      }
      ctx.fillStyle = '#5f391f';
      ctx.fillRect(0, 470, 512, 42);
      ctx.fillStyle = '#c89b6e';
      ctx.fillRect(0, 466, 512, 5);
    } else if (key === 'crimson_star') {
      ctx.fillStyle = '#97292e';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = 'rgba(244, 203, 122, 0.4)';
      ctx.lineWidth = 6;
      ctx.strokeRect(22, 22, 468, 360);
      ctx.fillStyle = '#f2cc7e';
      for (let sy = 64; sy < 370; sy += 68) {
        for (let sx = 54; sx < 470; sx += 76) {
          const ox = ((sy / 68) % 2) * 36;
          drawMiniStar(ctx, sx + ox, sy, 9);
        }
      }
      ctx.fillStyle = '#6f3e24';
      ctx.fillRect(0, 405, 512, 107);
      ctx.fillStyle = '#d9b574';
      ctx.fillRect(0, 400, 512, 6);
    } else if (key === 'french_cream') {
      ctx.fillStyle = '#efe5d2';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = '#d8cbb2';
      ctx.lineWidth = 10;
      ctx.strokeRect(28, 28, 210, 310);
      ctx.strokeRect(274, 28, 210, 310);
      ctx.strokeStyle = '#c6b79a';
      ctx.lineWidth = 4;
      ctx.strokeRect(42, 42, 182, 282);
      ctx.strokeRect(288, 42, 182, 282);
      ctx.fillStyle = '#e3d5be';
      ctx.fillRect(0, 370, 512, 142);
      ctx.fillStyle = '#cab99d';
      ctx.fillRect(0, 365, 512, 7);
    } else if (key === 'vintage_floral') {
      ctx.fillStyle = '#f4ebd9';
      ctx.fillRect(0, 0, 512, 512);
      for (let y = 42; y < 500; y += 84) {
        for (let x = 42; x < 500; x += 84) {
          const dx = ((y / 84) % 2) * 40;
          ctx.fillStyle = '#759571';
          ctx.beginPath();
          ctx.ellipse(x + dx - 10, y + 6, 9, 4, -0.5, 0, Math.PI * 2);
          ctx.ellipse(x + dx + 10, y + 6, 9, 4, 0.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#d76f7d';
          ctx.beginPath();
          ctx.arc(x + dx, y, 10, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#f6d488';
          ctx.beginPath();
          ctx.arc(x + dx, y, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.fillStyle = '#e8dcc6';
      ctx.fillRect(0, 425, 512, 87);
    } else if (key === 'sage_stripe') {
      ctx.fillStyle = '#dfe7d9';
      ctx.fillRect(0, 0, 512, 512);
      for (let x = 0; x < 512; x += 48) {
        ctx.fillStyle = '#7b947c';
        ctx.fillRect(x, 0, 22, 512);
        ctx.fillStyle = 'rgba(255,255,255,0.35)';
        ctx.fillRect(x + 24, 0, 4, 512);
      }
      ctx.fillStyle = '#efe8da';
      ctx.fillRect(0, 412, 512, 100);
    } else if (key === 'dusty_rose') {
      ctx.fillStyle = '#d6a4a8';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = '#f6ede2';
      ctx.lineWidth = 8;
      ctx.strokeRect(24, 24, 464, 340);
      ctx.beginPath();
      ctx.ellipse(256, 175, 44, 62, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#efe3d5';
      ctx.fillRect(0, 392, 512, 120);
    } else if (key === 'dark_walnut') {
      ctx.fillStyle = '#4a2f20';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = '#6c4730';
      ctx.lineWidth = 8;
      ctx.strokeRect(24, 24, 214, 330);
      ctx.strokeRect(274, 24, 214, 330);
      ctx.fillStyle = '#331e13';
      ctx.fillRect(0, 392, 512, 120);
      ctx.fillStyle = '#b98f46';
      ctx.fillRect(0, 388, 512, 4);
    } else if (key === 'warm_brick') {
      ctx.fillStyle = '#cabdac';
      ctx.fillRect(0, 0, 512, 512);
      const colors = ['#9e4c3b', '#8d4031', '#ae5946', '#944737'];
      let row = 0;
      for (let y = 0; y < 512; y += 34) {
        const off = (row % 2) * 44;
        for (let x = -44; x < 512; x += 88) {
          ctx.fillStyle = colors[(row + Math.abs(Math.floor(x / 88))) % colors.length];
          ctx.fillRect(x + off + 4, y + 4, 80, 27);
        }
        row++;
      }
    } else if (key === 'forest_wainscot') {
      ctx.fillStyle = '#274c3b';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = '#3a6b54';
      ctx.lineWidth = 8;
      ctx.strokeRect(26, 26, 210, 326);
      ctx.strokeRect(276, 26, 210, 326);
      ctx.fillStyle = '#d3aa59';
      ctx.fillRect(0, 384, 512, 5);
      ctx.fillStyle = '#1b382b';
      ctx.fillRect(0, 389, 512, 123);
    } else if (key === 'cloud_terrazzo') {
      ctx.fillStyle = '#ebe1d2';
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 160; i++) {
        ctx.fillStyle = i % 3 === 0 ? 'rgba(210,192,168,0.45)' : i % 3 === 1 ? 'rgba(255,255,255,0.4)' : 'rgba(170,152,130,0.28)';
        ctx.beginPath();
        ctx.arc((i * 73) % 512, (i * 137) % 512, 4 + (i % 9), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (key === 'starry_navy') {
      ctx.fillStyle = '#1b2b4e';
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = '#f3d17c';
      for (let i = 0; i < 36; i++) {
        drawMiniStar(ctx, ((i * 89) % 470) + 20, ((i * 149) % 440) + 20, 4 + (i % 4));
      }
      ctx.strokeStyle = 'rgba(243, 209, 124, 0.35)';
      ctx.lineWidth = 3;
      ctx.strokeRect(16, 16, 480, 480);
    } else {
      ctx.fillStyle = '#cfe5f3';
      ctx.fillRect(0, 0, 512, 512);
    }
  } else if (kind === 'floor') {
    if (key === 'diamond_parquet') {
      ctx.fillStyle = '#8e5d38';
      ctx.fillRect(0, 0, 512, 512);
      const step = 64;
      for (let y = 0; y < 512; y += step) {
        for (let x = 0; x < 512; x += step) {
          ctx.fillStyle = ((x + y) / step) % 2 === 0 ? '#a16e45' : '#7d502f';
          ctx.beginPath();
          ctx.moveTo(x + step / 2, y);
          ctx.lineTo(x + step, y + step / 2);
          ctx.lineTo(x + step / 2, y + step);
          ctx.lineTo(x, y + step / 2);
          ctx.closePath();
          ctx.fill();
          ctx.strokeStyle = 'rgba(42,22,10,0.45)';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }
    } else if (key === 'herringbone_oak') {
      ctx.fillStyle = '#b48252';
      ctx.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 512; y += 32) {
        for (let x = 0; x < 512; x += 64) {
          ctx.fillStyle = ((x + y) / 32) % 2 === 0 ? '#c39260' : '#9f6e40';
          ctx.fillRect(x + 1, y + 1, 62, 30);
          ctx.strokeStyle = '#6d4726';
          ctx.lineWidth = 1.5;
          ctx.strokeRect(x + 1, y + 1, 62, 30);
        }
      }
    } else if (key === 'dark_walnut_plank') {
      ctx.fillStyle = '#4c3120';
      ctx.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 512; y += 42) {
        ctx.fillStyle = (y / 42) % 2 === 0 ? '#573926' : '#402819';
        ctx.fillRect(0, y, 512, 40);
        ctx.fillStyle = '#25150b';
        ctx.fillRect(0, y + 40, 512, 2);
      }
    } else if (key === 'carrara_marble') {
      ctx.fillStyle = '#f2efe9';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = 'rgba(165, 162, 158, 0.35)';
      ctx.lineWidth = 3;
      for (let i = 0; i < 14; i++) {
        ctx.beginPath();
        ctx.moveTo((i * 41) % 512, 0);
        ctx.bezierCurveTo(180, i * 35, 340, 512 - i * 25, (i * 93 + 120) % 512, 512);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(180, 174, 166, 0.45)';
      ctx.lineWidth = 2;
      for (let x = 0; x < 512; x += 128) {
        ctx.strokeRect(x, 0, 128, 128);
        ctx.strokeRect(x, 128, 128, 128);
        ctx.strokeRect(x, 256, 128, 128);
        ctx.strokeRect(x, 384, 128, 128);
      }
    } else if (key === 'vintage_mosaic') {
      ctx.fillStyle = '#e5d8c5';
      ctx.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 512; y += 64) {
        for (let x = 0; x < 512; x += 64) {
          ctx.strokeStyle = '#998268';
          ctx.lineWidth = 2;
          ctx.strokeRect(x, y, 64, 64);
          ctx.fillStyle = '#4e6f7a';
          ctx.beginPath();
          ctx.arc(x + 32, y + 32, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#d49a59';
          ctx.beginPath();
          ctx.arc(x + 32, y + 32, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    } else if (key === 'checkerboard') {
      for (let y = 0; y < 512; y += 64) {
        for (let x = 0; x < 512; x += 64) {
          ctx.fillStyle = ((x + y) / 64) % 2 === 0 ? '#f0ece4' : '#26282e';
          ctx.fillRect(x, y, 64, 64);
        }
      }
    } else if (key === 'cream_microcement') {
      ctx.fillStyle = '#e8dfd0';
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 200; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.2)' : 'rgba(195,180,158,0.16)';
        ctx.beginPath();
        ctx.arc((i * 83) % 512, (i * 127) % 512, 6 + (i % 14), 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (key === 'warm_terracotta') {
      ctx.fillStyle = '#b46246';
      ctx.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 512; y += 64) {
        for (let x = 0; x < 512; x += 64) {
          ctx.fillStyle = ((x + y) / 64) % 2 === 0 ? '#be6b4d' : '#a4543a';
          ctx.fillRect(x + 2, y + 2, 60, 60);
        }
      }
    } else if (key === 'wool_carpet') {
      ctx.fillStyle = '#e9dfd1';
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 800; i++) {
        ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.3)' : 'rgba(195,180,158,0.25)';
        ctx.fillRect((i * 47) % 512, (i * 113) % 512, 3, 2);
      }
    } else {
      ctx.fillStyle = '#cce7f7';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = 'rgba(255,255,255,0.6)';
      ctx.lineWidth = 3;
      for (let g = 0; g < 512; g += 128) {
        ctx.strokeRect(g, 0, 128, 512);
        ctx.strokeRect(0, g, 512, 128);
      }
    }
  } else if (kind === 'rug') {
    if (key === 'nordic') {
      ctx.fillStyle = '#9a272b';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = '#efe2ca';
      ctx.lineWidth = 18;
      ctx.strokeRect(24, 24, 464, 464);
      ctx.fillStyle = '#efe2ca';
      for (let x = 64; x < 448; x += 64) {
        for (let y = 64; y < 448; y += 64) {
          drawMiniStar(ctx, x + 32, y + 32, 14);
        }
      }
    } else {
      ctx.fillStyle = '#731920';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = '#e8d8bc';
      ctx.lineWidth = 22;
      ctx.strokeRect(22, 22, 468, 468);
      ctx.strokeStyle = '#c5994c';
      ctx.lineWidth = 6;
      ctx.strokeRect(46, 46, 420, 420);
      ctx.fillStyle = '#e8d8bc';
      ctx.beginPath();
      ctx.ellipse(256, 256, 95, 130, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#8b232b';
      ctx.beginPath();
      ctx.ellipse(256, 256, 54, 78, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (kind === 'stained') {
    const grad = ctx.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, '#c65d7b');
    grad.addColorStop(0.5, '#6aa6d8');
    grad.addColorStop(1, '#e8b95c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = '#2d2420';
    ctx.lineWidth = 8;
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.arc(256, 256, 40 + i * 38, 0, Math.PI * 2);
      ctx.stroke();
    }
    for (let a = 0; a < 12; a++) {
      const ang = (a / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(256, 256);
      ctx.lineTo(256 + Math.cos(ang) * 256, 256 + Math.sin(ang) * 256);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  if (kind === 'wall') tex.repeat.set(2.2, 1);
  if (kind === 'floor') tex.repeat.set(3, 3);
  surfaceTextureCache.set(cacheKey, tex);
  return tex;
}

function drawMiniStar(ctx, cx, cy, r) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const ang = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 === 0 ? r : r * 0.44;
    const px = cx + Math.cos(ang) * rad;
    const py = cy + Math.sin(ang) * rad;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
}

export function createMaterialForWall(wallId) {
  const meta = WALL_MATERIALS.find((w) => w.id === wallId) || WALL_MATERIALS[0];
  if (meta.glass) {
    return new THREE.MeshPhysicalMaterial({
      color: 0xdaf0ff,
      transparent: true,
      opacity: 0.24,
      roughness: 0.08,
      metalness: 0.05,
      reflectivity: 0.85,
      depthWrite: false,
      side: THREE.DoubleSide
    });
  }
  const tex = getSurfaceTexture('wall', meta.id);
  return new THREE.MeshStandardMaterial({
    map: tex,
    roughness: meta.id === 'dark_walnut' || meta.id === 'wood_slat' ? 0.62 : 0.78,
    metalness: meta.id === 'starry_navy' ? 0.12 : 0.03,
    side: THREE.DoubleSide
  });
}

export function createMaterialForFloor(floorId) {
  const meta = FLOOR_MATERIALS.find((f) => f.id === floorId) || FLOOR_MATERIALS[0];
  if (meta.glass) {
    return new THREE.MeshPhysicalMaterial({
      map: getSurfaceTexture('floor', meta.id),
      color: 0xdaf0ff,
      transparent: true,
      opacity: 0.42,
      roughness: 0.12,
      metalness: 0.06,
      depthWrite: false
    });
  }
  return new THREE.MeshStandardMaterial({
    map: getSurfaceTexture('floor', meta.id),
    roughness: meta.id === 'carrara_marble' ? 0.25 : meta.id === 'wool_carpet' ? 0.94 : 0.52,
    metalness: 0.04
  });
}

// ============================================================================
// 72 SCULPTED 3D FURNITURE & DECOR ITEMS ACROSS 8 CATEGORIES
// ============================================================================

export const FURNITURE_MAIN_GROUPS = {
  furniture: ['tables', 'seating', 'bed_storage', 'hearth_bath'],
  decor: ['decor', 'items', 'lighting_rug', 'pets', 'plants']
};

export const FURNITURE_CATEGORIES = [
  { id: 'tables', group: 'furniture', name: '桌子类', icon: '🪑' },
  { id: 'seating', group: 'furniture', name: '沙发座椅', icon: '🛋️' },
  { id: 'bed_storage', group: 'furniture', name: '床与柜橱', icon: '🛏️' },
  { id: 'hearth_bath', group: 'furniture', name: '壁炉厨卫', icon: '🔥' },
  { id: 'decor', group: 'decor', name: '装饰类', icon: '🎄' },
  { id: 'items', group: 'decor', name: '物品摆件', icon: '🎁' },
  { id: 'lighting_rug', group: 'decor', name: '灯具地毯', icon: '💡' },
  { id: 'pets', group: 'decor', name: '宠物类', icon: '🐱' },
  { id: 'plants', group: 'decor', name: '绿植花艺', icon: '🪴' }
];

export const FURNITURE_CATALOG = [
  // 1. tables (桌子类 - 8)
  { id: 'wood_coffee_table', name: '暖木长方客厅茶几', category: 'tables', icon: '☕', defaultY: 0, desc: '圆角实木茶几配热可可托盘' },
  { id: 'marble_bistro_table', name: '巴黎大理石小圆桌', category: 'tables', icon: '🥐', defaultY: 0, desc: '黄铜底座白玉石圆桌配可颂咖啡' },
  { id: 'plaid_desk', name: '格纹桌布复古书桌', category: 'tables', icon: '✍️', defaultY: 0, desc: '铺格纹布的笔记本小台灯写字台' },
  { id: 'banquet_table', name: '英伦胡桃长餐桌', category: 'tables', icon: '🍷', defaultY: 0, desc: '摆满烛台瓷盘的丰盛圣诞长桌' },
  { id: 'kitchen_island', name: '奶油大理石中岛台', category: 'tables', icon: '🍰', defaultY: 0, desc: '法式橱柜+石材台面烘焙料理岛台' },
  { id: 'tea_trolley', name: '黄铜玻璃下午茶推车', category: 'tables', icon: '🫖', defaultY: 0, desc: '双层滚轮甜点茶具展示车' },
  { id: 'vanity_table', name: '法式圆镜梳妆台', category: 'tables', icon: '🪞', defaultY: 0, desc: '拱形亮灯化妆镜+香水瓶+丝绒凳' },
  { id: 'nightstand', name: '雕花实木床头柜', category: 'tables', icon: '🛎️', defaultY: 0, desc: '双抽屉铜拉手+迷你桌面花瓶' },

  // 2. seating (沙发座椅 - 10)
  { id: 'plaid_sofa', name: '圣诞格子绒布沙发', category: 'seating', icon: '🛋️', defaultY: 0, desc: '温暖酒红靠垫木脚双人沙发' },
  { id: 'cloud_sofa', name: '奶油羊羔绒云朵沙发', category: 'seating', icon: '☁️', defaultY: 0, desc: '蓬松圆润的极简奶油L型沙发' },
  { id: 'chesterfield_sofa', name: '英伦切斯特皮沙发', category: 'seating', icon: '🎩', defaultY: 0, desc: '拉扣卷边扶手复古绅士沙发' },
  { id: 'shell_loveseat', name: '法式贝壳丝绒双人椅', category: 'seating', icon: '🐚', defaultY: 0, desc: '扇形花瓣靠背+黄铜细腿仙女椅' },
  { id: 'wingback_chair', name: '壁炉高背翼椅', category: 'seating', icon: '🪑', defaultY: 0, desc: '包裹感十足的英伦壁炉阅读扶手椅' },
  { id: 'rocking_chair', name: '北欧曲木摇椅', category: 'seating', icon: '🪵', defaultY: 0, desc: '带暖绒垫弧形木质摇摇椅' },
  { id: 'egg_chair', name: '波西米亚藤编吊篮', category: 'seating', icon: '🥚', defaultY: 0, desc: '金属弯架吊挂的软垫蛋壳秋千椅' },
  { id: 'velvet_pouf', name: '法式褶皱丝绒圆墩', category: 'seating', icon: '🧶', defaultY: 0, desc: '金边百褶矮凳/脚踏小圆墩' },
  { id: 'dining_chair', name: '法式藤编实木餐椅', category: 'seating', icon: '🍽️', defaultY: 0, desc: '优雅弧背配亚麻座垫的餐椅' },
  { id: 'bar_stool', name: '黄铜吧台高脚凳', category: 'seating', icon: '🍸', defaultY: 0, desc: '可搭配岛台和咖啡吧的高脚凳' },

  // 3. bed_storage (床与柜橱 - 8)
  { id: 'loft_plaid_bed', name: '暖冬格纹阁楼床', category: 'bed_storage', icon: '🛏️', defaultY: 0, desc: '适合放在一楼或二楼的格纹棉被木床' },
  { id: 'canopy_bed', name: '皇室纱幔四柱大床', category: 'bed_storage', icon: '👑', defaultY: 0, desc: '雕花木柱垂挂轻盈帷幔双人床' },
  { id: 'nordic_bed', name: '北欧极简原木低床', category: 'bed_storage', icon: '🌾', defaultY: 0, desc: '带柔软针织毯的森系白橡木床' },
  { id: 'bunk_bed', name: '童趣原木双层架子床', category: 'bed_storage', icon: '🪜', defaultY: 0, desc: '带侧爬梯与护栏的小屋双层床' },
  { id: 'mahogany_wardrobe', name: '红木拱门双开大衣橱', category: 'bed_storage', icon: '🚪', defaultY: 0, desc: '黄铜把手加顶冠线脚雕花衣柜' },
  { id: 'tall_bookcase', name: '顶天立地实木书架', category: 'bed_storage', icon: '📚', defaultY: 0, desc: '五层满载精装彩色书卷的书柜' },
  { id: 'vinyl_credenza', name: '中古黑胶唱片边柜', category: 'bed_storage', icon: '💿', defaultY: 0, desc: '藤编柜门+黑胶唱机+唱片陈列' },
  { id: 'pastry_case', name: '法式甜品玻璃陈列柜', category: 'bed_storage', icon: '🧁', defaultY: 0, desc: '多层亮灯甜品柜摆满马卡龙蛋糕' },

  // 4. hearth_bath (壁炉厨卫 - 8)
  { id: 'cream_stone_fireplace', name: '奶油石砌暖意壁炉', category: 'hearth_bath', icon: '🔥', defaultY: 0, desc: '跳跃柴火+壁炉架松枝花环与蜡烛' },
  { id: 'marble_fireplace', name: '爵士白雕花壁炉', category: 'hearth_bath', icon: '🏛️', defaultY: 0, desc: '古典欧式浮雕大理石壁炉与金色装饰镜' },
  { id: 'cast_iron_stove', name: '北欧铸铁燃木火炉', category: 'hearth_bath', icon: '🪵', defaultY: 0, desc: '带烟囱管的黑铁玻璃观火炉' },
  { id: 'retro_red_fridge', name: '复古圆角红色冰箱', category: 'hearth_bath', icon: '🧊', defaultY: 0, desc: 'SMEG风格亮面圆润双门小红冰箱' },
  { id: 'espressa_bar', name: '意式咖啡吧台套组', category: 'hearth_bath', icon: '☕', defaultY: 0, desc: '镀铬红漆双头Espressa拉花咖啡机台' },
  { id: 'clawfoot_tub', name: '英伦猫脚泡泡浴缸', category: 'hearth_bath', icon: '🛁', defaultY: 0, desc: '金色狮爪浴足+漫出蓬松泡沫与小黄鸭' },
  { id: 'onsen_tub', name: '日式雪景桧木温泉池', category: 'hearth_bath', icon: '♨️', defaultY: 0, desc: '原木围边冒热气的室内温泉泡池' },
  { id: 'marble_sink', name: '法式黄铜大理石洗漱台', category: 'hearth_bath', icon: '🚰', defaultY: 0, desc: '一体台上盆配金色鹅颈水龙头' },

  // 5. decor (装饰类 - 8)
  { id: 'xmas_tree_grand', name: '奢华圣诞主树', category: 'decor', icon: '🎄', defaultY: 0, desc: '多层雪松挂金球彩灯树顶星' },
  { id: 'xmas_tree_mini', name: '桌面迷你圣诞树', category: 'decor', icon: '🌲', defaultY: 0.78, desc: '精致雪顶小杉树（可放桌台）' },
  { id: 'hanging_wreath_lamp', name: '冬青花环灯笼', category: 'decor', icon: '🏮', defaultY: 0, desc: '松枝红果环绕的落地暖光柱灯' },
  { id: 'nutcracker', name: '胡桃夹子士兵', category: 'decor', icon: '💂', defaultY: 0, desc: '红金礼服童话木偶卫兵摆件' },
  { id: 'stocking_garland', name: '麋鹿针织袜摆架', category: 'decor', icon: '🧦', defaultY: 0, desc: '挂满三只红绿毛线袜的立架' },
  { id: 'floor_mirror', name: '鎏金巴洛克全身镜', category: 'decor', icon: '✨', defaultY: 0, desc: '弧形金框复古落地试衣镜' },
  { id: 'wall_clock', name: '欧式罗马钟摆座钟', category: 'decor', icon: '🕰️', defaultY: 0, desc: '胡桃木立式祖父大座钟' },
  { id: 'oil_painting', name: '鎏金画框圣诞夜景画', category: 'decor', icon: '🖼️', defaultY: 1.5, desc: '浮雕金框画作（调节Y或推至墙面）' },

  // 6. items (物品摆件 - 13)
  { id: 'gift_stack', name: '圣诞礼盒叠叠乐', category: 'items', icon: '🎁', defaultY: 0, desc: '红金丝带包装的多彩圣诞礼盒堆' },
  { id: 'red_mailbox', name: '复古红漆邮筒', category: 'items', icon: '📮', defaultY: 0, desc: '欧式雕花立式投递圣诞邮筒' },
  { id: 'candy_jar', name: '拐杖糖果玻璃罐', category: 'items', icon: '🍬', defaultY: 0.78, desc: '装满红白拐杖糖的水晶糖罐' },
  { id: 'teddy_bear', name: '奶油系毛绒泰迪熊', category: 'items', icon: '🧸', defaultY: 0, desc: '佩戴红丝带蝴蝶结的蓬松小熊' },
  { id: 'snow_globe_decor', name: '微缩雪景水晶球', category: 'items', icon: '🔮', defaultY: 0.78, desc: '雕花底座发光下雪圣诞小屋球' },
  { id: 'cake_stand', name: '草莓奶油蛋糕台', category: 'items', icon: '🍰', defaultY: 0.78, desc: '陶瓷高脚盘上放鲜红草莓双层蛋糕' },
  { id: 'tea_tray', name: '英式红茶热可可盘', category: 'items', icon: '🍵', defaultY: 0.78, desc: '银质托盘+茶壶与暖心棉花糖可可' },
  { id: 'upright_piano', name: '复古胡桃立式钢琴', category: 'items', icon: '🎹', defaultY: 0, desc: '黑白琴键+铜踏板+琴凳' },
  { id: 'acoustic_guitar', name: '木吉他与落地架', category: 'items', icon: '🎸', defaultY: 0, desc: '亮面云杉木吉他斜靠在专用支架上' },
  { id: 'gramophone', name: '复古黄铜大喇叭留声机', category: 'items', icon: '📻', defaultY: 0.78, desc: '花瓣金喇叭与黑胶唱盘' },
  { id: 'telescope', name: '黄铜观星天文望远镜', category: 'items', icon: '🔭', defaultY: 0, desc: '三脚架立式金铜单筒观星镜（放窗边看雪！）' },
  { id: 'art_easel', name: '木质油画架与风景画', category: 'items', icon: '🎨', defaultY: 0, desc: '雪山童话油画布+实木三脚画架' },
  { id: 'book_stack', name: '牛皮精装书叠', category: 'items', icon: '📖', defaultY: 0.78, desc: '红蓝金烫边精装书堆（可放桌台地板）' },

  // 7. lighting_rug (灯具地毯 - 9)
  { id: 'yellow_floor_lamp', name: '暖黄百褶落地灯', category: 'lighting_rug', icon: '🛋️', defaultY: 0, desc: '黄铜细杆+暖橘透光布艺灯罩' },
  { id: 'crystal_chandelier', name: '宫廷垂坠水晶吊灯', category: 'lighting_rug', icon: '💎', defaultY: 2.9, desc: '多圈钻石棱柱吊坠（悬顶装饰）' },
  { id: 'arched_lamp', name: '北欧钓鱼弧形落地灯', category: 'lighting_rug', icon: '🌙', defaultY: 0, desc: '大理石底座+大跨度拉丝金弯杆灯' },
  { id: 'akari_lamp', name: '和纸南瓜落地夜灯', category: 'lighting_rug', icon: '🏮', defaultY: 0, desc: '柔光宣纸折纹暖色调氛围灯' },
  { id: 'pleated_table_lamp', name: '法式百褶桌面小台灯', category: 'lighting_rug', icon: '💡', defaultY: 0.78, desc: '黄铜底座百褶布罩小夜灯（可放桌面）' },
  { id: 'candelabra', name: '三头镀金摇曳烛台', category: 'lighting_rug', icon: '🕯️', defaultY: 0.78, desc: '燃烧摇曳三支白蜡烛的优雅烛台' },
  { id: 'nordic_rug', name: '红白圣诞编织地毯', category: 'lighting_rug', icon: '🟥', defaultY: 0.01, desc: '带流苏边的北欧雪花星纹大图腾地毯' },
  { id: 'sheepskin_rug', name: '雪白长毛羊羔皮毯', category: 'lighting_rug', icon: '🐑', defaultY: 0.01, desc: '异形云朵感毛绒白色地垫' },
  { id: 'persian_rug', name: '波斯宫廷绯红大毯', category: 'lighting_rug', icon: '🏮', defaultY: 0.01, desc: '古典象牙金边雕花巴洛克波斯毯' },

  // 8. pets (宠物类 - 8)
  { id: 'sleeping_white_cat', name: '窝成一团的小白猫', category: 'pets', icon: '🐈', defaultY: 0, desc: '红蝴蝶结软呼呼呼吸起伏的奶白猫咪' },
  { id: 'ginger_cat', name: '好奇坐姿大橘猫', category: 'pets', icon: '🐱', defaultY: 0, desc: '竖起尾巴仰望大树的橘白胖猫' },
  { id: 'corgi_pup', name: '微笑短腿小柯基', category: 'pets', icon: '🐕', defaultY: 0, desc: '橘白毛色摇尾巴佩戴红领巾的可爱柯基' },
  { id: 'snow_bunny', name: '雪白垂耳圣诞小兔', category: 'pets', icon: '🐰', defaultY: 0, desc: '戴着小金铃蝴蝶结的糯米团子垂耳兔' },
  { id: 'parrot_perch', name: '翠羽金铃小鹦鹉架', category: 'pets', icon: '🦜', defaultY: 0, desc: '站在原木T形鸟架上的彩色小鹦鹉' },
  { id: 'goldfish_bowl', name: '琉璃水晶小金鱼缸', category: 'pets', icon: '🐠', defaultY: 0.78, desc: '透明鱼缸与水草中游动的橘红金鱼' },
  { id: 'cat_tree', name: '剑麻毛球猫爬架', category: 'pets', icon: '🐾', defaultY: 0, desc: '三层羊羔绒猫窝带逗猫毛球绳柱' },
  { id: 'cozy_dog_bed', name: '小狗暖绒圆窝与骨头', category: 'pets', icon: '🐶', defaultY: 0, desc: '格子布圆猫狗窝+玩具小骨头' },

  // 9. plants (绿植花艺 - 6)
  { id: 'fiddle_fig', name: '大型琴叶榕绿植', category: 'plants', icon: '🪴', defaultY: 0, desc: '编制草篮花盆中的舒展绿叶大盆栽' },
  { id: 'monstera_plant', name: '森系龟背竹盆栽', category: 'plants', icon: '🌿', defaultY: 0, desc: '陶瓷高脚盆+镂空心形大绿叶' },
  { id: 'rose_vase', name: '红玫瑰圣诞花束瓶', category: 'plants', icon: '🌹', defaultY: 0.78, desc: '玻璃花瓶插满红玫瑰、冬青与雪松枝' },
  { id: 'dried_flower_vase', name: '奶油陶罐尤加利干花', category: 'plants', icon: '🌾', defaultY: 0, desc: '落地粗陶罐装蓬松芦苇与干花' },
  { id: 'poinsettia_pot', name: '鎏金盆圣诞一品红', category: 'plants', icon: '🌺', defaultY: 0, desc: '金色花盆栽种火红重瓣冬日圣诞花' },
  { id: 'succulent_box', name: '原木多肉植物小花箱', category: 'plants', icon: '🌵', defaultY: 0.78, desc: '摆在窗台桌面刚刚好的肥厚多肉木箱' }
];

function getSwatchColor(swatchId) {
  const sw = FURNITURE_SWATCHES.find((s) => s.id === swatchId);
  return sw && sw.hex ? new THREE.Color(sw.hex) : null;
}

function tintableMat(params, swatchColor, blendRatio = 0.82) {
  const col = new THREE.Color(params.color ?? 0xffffff);
  if (swatchColor) {
    col.lerp(swatchColor, blendRatio);
  }
  return new THREE.MeshStandardMaterial({
    ...params,
    color: col
  });
}

function addShadowRecursive(obj) {
  obj.traverse((c) => {
    if (c.isMesh) {
      c.castShadow = true;
      c.receiveShadow = true;
    }
  });
}

// Shared static material helpers inside catalog build
function brassMat() {
  return new THREE.MeshStandardMaterial({ color: 0xd3a44a, roughness: 0.28, metalness: 0.78 });
}

function darkWoodMat(sw) {
  return tintableMat({ color: 0x5c361e, roughness: 0.56, metalness: 0.04 }, sw, 0.55);
}

function oakWoodMat(sw) {
  return tintableMat({ color: 0xa67346, roughness: 0.58, metalness: 0.03 }, sw, 0.52);
}

function porcelainMat() {
  return new THREE.MeshStandardMaterial({ color: 0xf7f3eb, roughness: 0.2, metalness: 0.05 });
}

function foliageMat() {
  return new THREE.MeshStandardMaterial({ color: 0x265439, roughness: 0.78, metalness: 0.02 });
}

function snowMat() {
  return new THREE.MeshStandardMaterial({ color: 0xf3f7fc, roughness: 0.88, metalness: 0.0 });
}

function glowMat(hex, intensity = 1.15) {
  return new THREE.MeshStandardMaterial({
    color: hex,
    emissive: hex,
    emissiveIntensity: intensity,
    roughness: 0.25
  });
}

export function createFurnitureMesh(typeId, swatchId = 'default') {
  const g = new THREE.Group();
  const sw = getSwatchColor(swatchId);
  const meta = FURNITURE_CATALOG.find((item) => item.id === typeId) || FURNITURE_CATALOG[0];

  const woodDark = darkWoodMat(sw);
  const woodOak = oakWoodMat(sw);
  const brass = brassMat();
  const ivory = porcelainMat();
  const pine = foliageMat();
  const snow = snowMat();

  switch (typeId) {
    // -------------------- XMAS --------------------
    case 'xmas_tree_grand': {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.34, 16), tintableMat({ color: 0x8f2226, roughness: 0.5 }, sw));
      pot.position.y = 0.17;
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 0.5, 10), woodDark);
      trunk.position.y = 0.48;
      g.add(pot, trunk);

      const tiers = [
        { r: 0.86, h: 0.92, y: 0.95 },
        { r: 0.68, h: 0.82, y: 1.48 },
        { r: 0.50, h: 0.72, y: 1.98 },
        { r: 0.32, h: 0.56, y: 2.38 }
      ];
      const ornamentCols = [0xe43b42, 0xf2c255, 0xfaf6ef, 0x5ba3d0];
      tiers.forEach((t, ti) => {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(t.r, t.h, 14), pine);
        cone.position.y = t.y;
        g.add(cone);
        const snowRim = new THREE.Mesh(new THREE.TorusGeometry(t.r * 0.74, 0.036, 6, 16), snow);
        snowRim.rotation.x = Math.PI / 2;
        snowRim.position.y = t.y - t.h * 0.25;
        g.add(snowRim);
        const count = 6 - ti;
        for (let i = 0; i < count; i++) {
          const ang = (i / count) * Math.PI * 2 + ti * 0.6;
          const ball = new THREE.Mesh(
            new THREE.SphereGeometry(0.055, 10, 8),
            i % 2 === 0 ? glowMat(0xffd274, 0.95) : new THREE.MeshStandardMaterial({ color: ornamentCols[(i + ti) % ornamentCols.length], roughness: 0.24, metalness: 0.55 })
          );
          ball.position.set(Math.cos(ang) * (t.r * 0.72), t.y - 0.14 + (i % 2) * 0.12, Math.sin(ang) * (t.r * 0.72));
          if (i % 2 === 0) ball.userData.animTwinkle = ti * 1.4 + i;
          g.add(ball);
        }
      });
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), glowMat(0xffe07c, 1.4));
      star.position.y = 2.75;
      star.userData.animTwinkle = 0.5;
      g.add(star);
      break;
    }

    case 'xmas_tree_mini': {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.1, 0.15, 12), tintableMat({ color: 0xa63a35, roughness: 0.45 }, sw));
      pot.position.y = 0.075;
      g.add(pot);
      for (let i = 0; i < 3; i++) {
        const cone = new THREE.Mesh(new THREE.ConeGeometry(0.24 - i * 0.055, 0.28, 12), pine);
        cone.position.y = 0.26 + i * 0.15;
        g.add(cone);
      }
      const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), glowMat(0xffdf7a, 1.3));
      star.position.y = 0.72;
      g.add(star);
      break;
    }

    case 'gift_stack': {
      const boxes = [
        { w: 0.52, h: 0.42, d: 0.48, x: 0, y: 0.21, z: 0, c: 0xb9333a, rc: 0xf0c966 },
        { w: 0.36, h: 0.32, d: 0.36, x: 0.04, y: 0.58, z: -0.02, c: 0x2e6a4b, rc: 0xe6484e },
        { w: 0.38, h: 0.28, d: 0.38, x: -0.34, y: 0.14, z: 0.18, c: 0xe7d6b8, rc: 0xb9333a }
      ];
      boxes.forEach((b, idx) => {
        const box = new THREE.Mesh(
          createRoundedBoxGeo(b.w, b.h, b.d, 0.03),
          idx === 0 ? tintableMat({ color: b.c, roughness: 0.45 }, sw) : new THREE.MeshStandardMaterial({ color: b.c, roughness: 0.45 })
        );
        box.position.set(b.x, b.y, b.z);
        const r1 = new THREE.Mesh(new THREE.BoxGeometry(b.w + 0.02, b.h + 0.015, 0.06), new THREE.MeshStandardMaterial({ color: b.rc, roughness: 0.35 }));
        r1.position.set(b.x, b.y, b.z);
        const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.06, b.h + 0.015, b.d + 0.02), new THREE.MeshStandardMaterial({ color: b.rc, roughness: 0.35 }));
        r2.position.set(b.x, b.y, b.z);
        const bow = new THREE.Mesh(new THREE.TorusKnotGeometry(0.06, 0.02, 24, 6), new THREE.MeshStandardMaterial({ color: b.rc, roughness: 0.35 }));
        bow.scale.set(1, 0.45, 1);
        bow.position.set(b.x, b.y + b.h * 0.52, b.z);
        g.add(box, r1, r2, bow);
      });
      break;
    }

    case 'red_mailbox': {
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.18, 12), tintableMat({ color: 0x9b1f26, roughness: 0.4 }, sw));
      ped.position.y = 0.09;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.095, 0.85, 12), ped.material);
      post.position.y = 0.56;
      const box = new THREE.Mesh(createRoundedBoxGeo(0.42, 0.48, 0.32, 0.04), ped.material);
      box.position.y = 1.15;
      const roof = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.44, 14, 1, false, 0, Math.PI), ped.material);
      roof.rotation.z = Math.PI / 2;
      roof.position.y = 1.38;
      const trim = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.05, 0.04), brass);
      trim.position.set(0, 1.24, 0.165);
      g.add(ped, post, box, roof, trim);
      break;
    }

    case 'hanging_wreath_lamp': {
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.08, 14), brass);
      stand.position.y = 0.04;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.042, 1.68, 10), brass);
      pole.position.y = 0.88;
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.04, 0.04), brass);
      arm.position.set(0.14, 1.72, 0);
      const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.07, 10, 20), pine);
      wreath.position.set(0.26, 1.56, 0);
      wreath.userData.animSway = 0.6;
      const orb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 12), glowMat(0xffdf99, 1.3));
      orb.position.set(0.26, 1.56, 0);
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const berry = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), tintableMat({ color: 0xcc2c34, roughness: 0.3 }, sw));
        berry.position.set(0.26 + Math.cos(a) * 0.24, 1.56 + Math.sin(a) * 0.24, 0.065);
        g.add(berry);
      }
      g.add(stand, pole, arm, wreath, orb);
      break;
    }

    case 'candy_jar': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.05, 14), brass);
      base.position.y = 0.025;
      const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.11, 0.26, 14), new THREE.MeshPhysicalMaterial({ color: 0xecf8ff, transparent: true, opacity: 0.38, roughness: 0.08 }));
      jar.position.y = 0.17;
      for (let i = 0; i < 4; i++) {
        const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.24, 8), i % 2 === 0 ? tintableMat({ color: 0xd4353c, roughness: 0.3 }, sw) : ivory);
        stick.position.set((i - 1.5) * 0.04, 0.18, (i % 2 === 0 ? 1 : -1) * 0.02);
        stick.rotation.z = (i - 1.5) * 0.15;
        g.add(stick);
      }
      const lid = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), brass);
      lid.position.y = 0.32;
      g.add(base, jar, lid);
      break;
    }

    case 'nutcracker': {
      const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.08, 12), woodDark);
      plinth.position.y = 0.04;
      const coat = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.56, 12), tintableMat({ color: 0xac282e, roughness: 0.45 }, sw));
      coat.position.y = 0.52;
      const legs = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.26, 10), new THREE.MeshStandardMaterial({ color: 0x1d345c, roughness: 0.55 }));
      legs.position.y = 0.2;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 12), new THREE.MeshStandardMaterial({ color: 0xf4cfb4, roughness: 0.6 }));
      head.position.y = 0.9;
      const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.14, 0.28, 12), new THREE.MeshStandardMaterial({ color: 0x222228, roughness: 0.7 }));
      hat.position.y = 1.12;
      const buckle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.05, 0.15), brass);
      buckle.position.y = 0.48;
      g.add(plinth, legs, coat, head, hat, buckle);
      break;
    }

    case 'teddy_bear': {
      const fur = tintableMat({ color: 0xc28a58, roughness: 0.92 }, sw);
      const snoutMat = new THREE.MeshStandardMaterial({ color: 0xf2dcc2, roughness: 0.85 });
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 14), fur);
      body.scale.set(1, 1.12, 0.92);
      body.position.y = 0.26;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 16, 14), fur);
      head.position.set(0, 0.58, 0.02);
      const snout = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), snoutMat);
      snout.position.set(0, 0.55, 0.17);
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), new THREE.MeshStandardMaterial({ color: 0x2f1d13, roughness: 0.3 }));
      nose.position.set(0, 0.57, 0.24);
      [-1, 1].forEach((s) => {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 10), fur);
        ear.position.set(s * 0.14, 0.74, 0);
        const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.16, 6, 10), fur);
        leg.rotation.x = Math.PI / 2;
        leg.position.set(s * 0.14, 0.09, 0.18);
        const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.14, 6, 10), fur);
        arm.rotation.z = s * 0.65;
        arm.position.set(s * 0.22, 0.34, 0.06);
        g.add(ear, leg, arm);
      });
      const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.04, 8, 16), new THREE.MeshStandardMaterial({ color: 0xb92c34, roughness: 0.75 }));
      scarf.rotation.x = Math.PI / 2;
      scarf.position.y = 0.43;
      g.add(body, head, snout, nose, scarf);
      break;
    }

    case 'snow_globe_decor': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 0.12, 16), woodDark);
      base.position.y = 0.06;
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.03, 16), brass);
      band.position.y = 0.11;
      const glass = new THREE.Mesh(new THREE.SphereGeometry(0.18, 18, 14), new THREE.MeshPhysicalMaterial({ color: 0xe2f4ff, transparent: true, opacity: 0.34, roughness: 0.06 }));
      glass.position.y = 0.28;
      const miniTree = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.16, 10), pine);
      miniTree.position.y = 0.24;
      const glowDot = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), glowMat(0xffe08a, 1.3));
      glowDot.position.y = 0.33;
      g.add(base, band, glass, miniTree, glowDot);
      break;
    }

    case 'stocking_garland': {
      const barBase1 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 1.02, 8), woodDark);
      const barBase2 = barBase1.clone();
      barBase1.position.set(-0.55, 0.51, 0);
      barBase2.position.set(0.55, 0.51, 0);
      const foot1 = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.05, 10), woodDark);
      const foot2 = foot1.clone();
      foot1.position.set(-0.55, 0.025, 0);
      foot2.position.set(0.55, 0.025, 0);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.24, 10), brass);
      rod.rotation.z = Math.PI / 2;
      rod.position.y = 0.98;
      g.add(barBase1, barBase2, foot1, foot2, rod);
      [-0.3, 0, 0.3].forEach((sx, i) => {
        const sockCol = i === 1 ? 0x2c6345 : 0xb83036;
        const sockMat = i === 0 ? tintableMat({ color: sockCol, roughness: 0.85 }, sw) : new THREE.MeshStandardMaterial({ color: sockCol, roughness: 0.85 });
        const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.08, 12), ivory);
        cuff.position.set(sx, 0.86, 0);
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.24, 12), sockMat);
        leg.position.set(sx, 0.72, 0);
        const foot = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.09, 6, 10), sockMat);
        foot.rotation.z = Math.PI / 2;
        foot.position.set(sx + 0.06, 0.58, 0);
        g.add(cuff, leg, foot);
      });
      break;
    }

    // -------------------- SEATING --------------------
    case 'plaid_sofa': {
      const fab = tintableMat({ color: 0x9b2f34, roughness: 0.82 }, sw);
      const frame = woodDark;
      [[-0.9, -0.38], [0.9, -0.38], [-0.9, 0.38], [0.9, 0.38]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.025, 0.16, 8), frame);
        leg.position.set(lx, 0.08, lz);
        g.add(leg);
      });
      const base = new THREE.Mesh(createRoundedBoxGeo(2.02, 0.26, 0.92, 0.04), fab);
      base.position.y = 0.29;
      const cushL = new THREE.Mesh(createRoundedBoxGeo(0.84, 0.16, 0.78, 0.05), fab);
      cushL.position.set(-0.44, 0.48, 0.04);
      const cushR = cushL.clone();
      cushR.position.x = 0.44;
      const back = new THREE.Mesh(createRoundedBoxGeo(2.02, 0.58, 0.24, 0.05), fab);
      back.position.set(0, 0.65, -0.34);
      const armL = new THREE.Mesh(createRoundedBoxGeo(0.22, 0.44, 0.88, 0.05), fab);
      armL.position.set(-0.92, 0.52, 0);
      const armR = armL.clone();
      armR.position.x = 0.92;
      const pillow1 = new THREE.Mesh(createRoundedBoxGeo(0.28, 0.26, 0.12, 0.04), ivory);
      pillow1.position.set(-0.55, 0.64, -0.14);
      pillow1.rotation.set(-0.2, 0.25, 0.1);
      const pillow2 = new THREE.Mesh(createRoundedBoxGeo(0.28, 0.26, 0.12, 0.04), pine);
      pillow2.position.set(0.55, 0.64, -0.14);
      pillow2.rotation.set(-0.2, -0.25, -0.1);
      g.add(base, cushL, cushR, back, armL, armR, pillow1, pillow2);
      break;
    }

    case 'cloud_sofa': {
      const fab = tintableMat({ color: 0xf4ece0, roughness: 0.94 }, sw);
      const base = new THREE.Mesh(createRoundedBoxGeo(2.2, 0.28, 0.98, 0.1), fab);
      base.position.y = 0.15;
      const chaise = new THREE.Mesh(createRoundedBoxGeo(0.92, 0.28, 1.56, 0.1), fab);
      chaise.position.set(0.64, 0.15, 0.28);
      const seat1 = new THREE.Mesh(createRoundedBoxGeo(0.96, 0.2, 0.84, 0.08), fab);
      seat1.position.set(-0.52, 0.36, 0.04);
      const seat2 = new THREE.Mesh(createRoundedBoxGeo(0.92, 0.2, 1.42, 0.08), fab);
      seat2.position.set(0.64, 0.36, 0.28);
      const back = new THREE.Mesh(createRoundedBoxGeo(2.2, 0.52, 0.28, 0.12), fab);
      back.position.set(0, 0.55, -0.36);
      const arm = new THREE.Mesh(createRoundedBoxGeo(0.26, 0.42, 0.96, 0.1), fab);
      arm.position.set(-0.98, 0.44, 0);
      const pillow = new THREE.Mesh(createRoundedBoxGeo(0.28, 0.26, 0.12, 0.05), new THREE.MeshStandardMaterial({ color: 0xd99ca3, roughness: 0.88 }));
      pillow.position.set(-0.58, 0.56, -0.14);
      pillow.rotation.set(-0.22, 0.2, 0);
      g.add(base, chaise, seat1, seat2, back, arm, pillow);
      break;
    }

    case 'chesterfield_sofa': {
      const leather = tintableMat({ color: 0x6f2d21, roughness: 0.38, metalness: 0.06 }, sw);
      [[-0.95, -0.36], [0.95, -0.36], [-0.95, 0.36], [0.95, 0.36]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), woodDark);
        leg.position.set(lx, 0.06, lz);
        g.add(leg);
      });
      const base = new THREE.Mesh(createRoundedBoxGeo(2.12, 0.28, 0.88, 0.04), leather);
      base.position.y = 0.25;
      const back = new THREE.Mesh(createRoundedBoxGeo(2.08, 0.52, 0.24, 0.08), leather);
      back.position.set(0, 0.58, -0.32);
      const armL = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.86, 12), leather);
      armL.rotation.x = Math.PI / 2;
      armL.position.set(-0.96, 0.56, 0);
      const armR = armL.clone();
      armR.position.x = 0.96;
      const cush = new THREE.Mesh(createRoundedBoxGeo(1.74, 0.14, 0.72, 0.04), leather);
      cush.position.set(0, 0.44, 0.04);
      g.add(base, back, armL, armR, cush);
      break;
    }

    case 'shell_loveseat': {
      const velvet = tintableMat({ color: 0xe39eab, roughness: 0.84 }, sw);
      [[-0.65, -0.28], [0.65, -0.28], [-0.65, 0.28], [0.65, 0.28]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.016, 0.28, 8), brass);
        leg.position.set(lx, 0.14, lz);
        g.add(leg);
      });
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.74, 0.18, 20), velvet);
      seat.scale.set(1.06, 1, 0.62);
      seat.position.y = 0.36;
      for (let i = -3; i <= 3; i++) {
        const petal = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.42, 6, 10), velvet);
        const ang = i * 0.24;
        petal.position.set(Math.sin(ang) * 0.72, 0.64, -Math.cos(ang) * 0.38);
        petal.rotation.z = -ang * 0.55;
        g.add(petal);
      }
      g.add(seat);
      break;
    }

    case 'wingback_chair': {
      const fab = tintableMat({ color: 0x355c46, roughness: 0.82 }, sw);
      [[-0.32, -0.3], [0.32, -0.3], [-0.32, 0.3], [0.32, 0.3]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.02, 0.22, 8), woodDark);
        leg.position.set(lx, 0.11, lz);
        g.add(leg);
      });
      const seat = new THREE.Mesh(createRoundedBoxGeo(0.78, 0.2, 0.76, 0.04), fab);
      seat.position.y = 0.32;
      const back = new THREE.Mesh(createRoundedBoxGeo(0.74, 0.78, 0.18, 0.05), fab);
      back.position.set(0, 0.74, -0.28);
      back.rotation.x = -0.1;
      [-1, 1].forEach((s) => {
        const arm = new THREE.Mesh(createRoundedBoxGeo(0.14, 0.32, 0.7, 0.04), fab);
        arm.position.set(s * 0.36, 0.5, 0);
        const wing = new THREE.Mesh(createRoundedBoxGeo(0.12, 0.46, 0.24, 0.04), fab);
        wing.position.set(s * 0.34, 0.88, -0.22);
        g.add(arm, wing);
      });
      g.add(seat, back);
      break;
    }

    case 'rocking_chair': {
      const wood = woodOak;
      const fab = tintableMat({ color: 0xefe3ce, roughness: 0.88 }, sw, 0.65);
      [-0.34, 0.34].forEach((rx) => {
        const runner = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.028, 6, 16, Math.PI * 0.45), wood);
        runner.rotation.set(0, Math.PI / 2, -Math.PI * 0.72);
        runner.position.set(rx, 0.65, 0);
        const legF = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.36, 8), wood);
        legF.position.set(rx, 0.22, 0.26);
        const legB = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.36, 8), wood);
        legB.position.set(rx, 0.22, -0.24);
        const arm = new THREE.Mesh(createRoundedBoxGeo(0.06, 0.04, 0.58, 0.015), wood);
        arm.position.set(rx, 0.62, 0);
        g.add(runner, legF, legB, arm);
      });
      const seat = new THREE.Mesh(createRoundedBoxGeo(0.66, 0.1, 0.62, 0.03), fab);
      seat.position.y = 0.42;
      const back = new THREE.Mesh(createRoundedBoxGeo(0.64, 0.62, 0.09, 0.03), fab);
      back.position.set(0, 0.74, -0.28);
      back.rotation.x = -0.14;
      g.add(seat, back);
      break;
    }

    case 'egg_chair': {
      const stand = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.03, 8, 20), brass);
      stand.rotation.x = Math.PI / 2;
      stand.position.y = 0.03;
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.035, 1.45, 10), brass);
      post.position.set(0, 0.74, -0.44);
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.026, 8, 14, Math.PI), brass);
      hook.rotation.y = Math.PI / 2;
      hook.position.set(0, 1.45, -0.12);
      const shellMat = tintableMat({ color: 0xc2925d, roughness: 0.75 }, sw, 0.55);
      const egg = new THREE.Mesh(new THREE.SphereGeometry(0.56, 16, 14, 0, Math.PI * 1.45, 0.25, Math.PI - 0.5), shellMat);
      egg.scale.set(0.95, 1.24, 0.85);
      egg.rotation.y = -Math.PI * 0.22;
      egg.position.set(0, 0.82, 0.02);
      const cushion = new THREE.Mesh(new THREE.SphereGeometry(0.36, 14, 10), ivory);
      cushion.scale.set(1, 0.42, 0.92);
      cushion.position.set(0, 0.54, 0.06);
      g.add(stand, post, hook, egg, cushion);
      break;
    }

    case 'velvet_pouf': {
      const vel = tintableMat({ color: 0xd47d89, roughness: 0.85 }, sw);
      const baseRing = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.06, 18), brass);
      baseRing.position.y = 0.03;
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.32, 20), vel);
      body.position.y = 0.22;
      const top = new THREE.Mesh(new THREE.SphereGeometry(0.35, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.45), vel);
      top.scale.set(1, 0.34, 1);
      top.position.y = 0.37;
      g.add(baseRing, body, top);
      break;
    }

    case 'dining_chair': {
      const fab = tintableMat({ color: 0xe6dac4, roughness: 0.85 }, sw);
      [[-0.22, -0.22], [0.22, -0.22], [-0.22, 0.22], [0.22, 0.22]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.016, 0.44, 8), woodOak);
        leg.position.set(lx, 0.22, lz);
        g.add(leg);
      });
      const seat = new THREE.Mesh(createRoundedBoxGeo(0.5, 0.07, 0.48, 0.02), fab);
      seat.position.y = 0.46;
      const back = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.05, 16), fab);
      back.rotation.x = Math.PI / 2;
      back.position.set(0, 0.78, -0.22);
      const backFrame = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.022, 8, 18), woodOak);
      backFrame.position.set(0, 0.78, -0.22);
      const postL = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.38, 8), woodOak);
      postL.position.set(-0.22, 0.62, -0.22);
      const postR = postL.clone();
      postR.position.x = 0.22;
      g.add(seat, back, backFrame, postL, postR);
      break;
    }

    case 'bar_stool': {
      const fab = tintableMat({ color: 0x9b3137, roughness: 0.75 }, sw);
      [0, 1, 2, 3].forEach((i) => {
        const ang = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.015, 0.72, 8), brass);
        leg.position.set(Math.cos(ang) * 0.2, 0.36, Math.sin(ang) * 0.2);
        leg.rotation.set(-Math.sin(ang) * 0.08, 0, Math.cos(ang) * 0.08);
        g.add(leg);
      });
      const footRing = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.016, 6, 16), brass);
      footRing.rotation.x = Math.PI / 2;
      footRing.position.y = 0.28;
      const seat = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.09, 16), fab);
      seat.position.y = 0.74;
      const back = new THREE.Mesh(createRoundedBoxGeo(0.36, 0.16, 0.06, 0.02), fab);
      back.position.set(0, 0.88, -0.18);
      g.add(footRing, seat, back);
      break;
    }

    // -------------------- BEDROOM --------------------
    case 'loft_plaid_bed': {
      const fab = tintableMat({ color: 0xa82e33, roughness: 0.84 }, sw);
      const frame = new THREE.Mesh(createRoundedBoxGeo(1.75, 0.26, 2.15, 0.03), woodDark);
      frame.position.y = 0.18;
      const head = new THREE.Mesh(createRoundedBoxGeo(1.75, 0.92, 0.12, 0.03), woodDark);
      head.position.set(0, 0.46, -1.04);
      const mattress = new THREE.Mesh(createRoundedBoxGeo(1.62, 0.22, 2.0, 0.05), ivory);
      mattress.position.set(0, 0.4, 0);
      const duvet = new THREE.Mesh(createRoundedBoxGeo(1.68, 0.2, 1.4, 0.06), fab);
      duvet.position.set(0, 0.44, 0.34);
      const p1 = new THREE.Mesh(createRoundedBoxGeo(0.62, 0.14, 0.38, 0.05), ivory);
      p1.position.set(-0.4, 0.56, -0.74);
      const p2 = p1.clone();
      p2.position.x = 0.4;
      g.add(frame, head, mattress, duvet, p1, p2);
      break;
    }

    case 'canopy_bed': {
      const fab = tintableMat({ color: 0x9c2930, roughness: 0.8 }, sw);
      const mattress = new THREE.Mesh(createRoundedBoxGeo(1.75, 0.32, 2.12, 0.05), ivory);
      mattress.position.y = 0.42;
      const base = new THREE.Mesh(createRoundedBoxGeo(1.85, 0.26, 2.22, 0.03), woodDark);
      base.position.y = 0.2;
      [[-0.9, -1.06], [0.9, -1.06], [-0.9, 1.06], [0.9, 1.06]].forEach(([px, pz]) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.055, 2.15, 10), woodDark);
        post.position.set(px, 1.075, pz);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), brass);
        cap.position.set(px, 2.18, pz);
        g.add(post, cap);
      });
      const topF = new THREE.Mesh(new THREE.BoxGeometry(1.88, 0.08, 0.08), woodDark);
      const topB = topF.clone();
      topF.position.set(0, 2.12, 1.06);
      topB.position.set(0, 2.12, -1.06);
      const topL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 2.16), woodDark);
      const topR = topL.clone();
      topL.position.set(-0.9, 2.12, 0);
      topR.position.set(0.9, 2.12, 0);
      const drapeMat = new THREE.MeshStandardMaterial({ color: fab.color, transparent: true, opacity: 0.84, roughness: 0.86, side: THREE.DoubleSide });
      const backDrape = new THREE.Mesh(new THREE.PlaneGeometry(1.76, 1.65), drapeMat);
      backDrape.position.set(0, 1.32, -1.04);
      const duvet = new THREE.Mesh(createRoundedBoxGeo(1.8, 0.24, 1.42, 0.06), fab);
      duvet.position.set(0, 0.52, 0.36);
      g.add(base, mattress, duvet, topF, topB, topL, topR, backDrape);
      break;
    }

    case 'nordic_bed': {
      const fab = tintableMat({ color: 0xddd4c5, roughness: 0.9 }, sw);
      const frame = new THREE.Mesh(createRoundedBoxGeo(1.72, 0.18, 2.1, 0.03), woodOak);
      frame.position.y = 0.19;
      [[-0.8, -0.96], [0.8, -0.96], [-0.8, 0.96], [0.8, 0.96]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.025, 0.14, 8), woodOak);
        leg.position.set(lx, 0.07, lz);
        g.add(leg);
      });
      const head = new THREE.Mesh(createRoundedBoxGeo(1.72, 0.72, 0.09, 0.03), woodOak);
      head.position.set(0, 0.54, -1.01);
      const mat = new THREE.Mesh(createRoundedBoxGeo(1.62, 0.22, 1.98, 0.05), ivory);
      mat.position.y = 0.34;
      const throwBlanket = new THREE.Mesh(createRoundedBoxGeo(1.66, 0.18, 1.25, 0.05), fab);
      throwBlanket.position.set(0, 0.4, 0.38);
      g.add(frame, head, mat, throwBlanket);
      break;
    }

    case 'bunk_bed': {
      const fab = tintableMat({ color: 0xb43b3f, roughness: 0.85 }, sw);
      [[-0.78, -0.98], [0.78, -0.98], [-0.78, 0.98], [0.78, 0.98]].forEach(([px, pz]) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.09, 1.96, 0.09), woodOak);
        post.position.set(px, 0.98, pz);
        g.add(post);
      });
      [0.28, 1.32].forEach((by, idx) => {
        const deck = new THREE.Mesh(createRoundedBoxGeo(1.56, 0.14, 1.96, 0.02), woodOak);
        deck.position.y = by;
        const mat = new THREE.Mesh(createRoundedBoxGeo(1.48, 0.18, 1.88, 0.04), ivory);
        mat.position.y = by + 0.14;
        const quilt = new THREE.Mesh(createRoundedBoxGeo(1.5, 0.14, 1.2, 0.04), idx === 0 ? fab : new THREE.MeshStandardMaterial({ color: 0x3b6c52, roughness: 0.85 }));
        quilt.position.set(0, by + 0.2, 0.32);
        g.add(deck, mat, quilt);
      });
      const guardRail = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.22, 1.45), woodOak);
      guardRail.position.set(0.78, 1.62, -0.18);
      for (let s = 0; s < 5; s++) {
        const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.44, 8), woodOak);
        rung.rotation.z = Math.PI / 2;
        rung.position.set(0.78, 0.24 + s * 0.28, 0.78);
        g.add(rung);
      }
      g.add(guardRail);
      break;
    }

    case 'mahogany_wardrobe': {
      const bodyMat = tintableMat({ color: 0x623522, roughness: 0.46 }, sw);
      const base = new THREE.Mesh(createRoundedBoxGeo(1.42, 0.14, 0.68, 0.02), bodyMat);
      base.position.y = 0.07;
      const carcase = new THREE.Mesh(createRoundedBoxGeo(1.36, 1.92, 0.62, 0.03), bodyMat);
      carcase.position.y = 1.08;
      const crown = new THREE.Mesh(createRoundedBoxGeo(1.5, 0.16, 0.72, 0.03), bodyMat);
      crown.position.y = 2.1;
      [-0.33, 0.33].forEach((dx) => {
        const door = new THREE.Mesh(createRoundedBoxGeo(0.62, 1.78, 0.05, 0.02), tintableMat({ color: 0x74412b, roughness: 0.42 }, sw));
        door.position.set(dx, 1.08, 0.31);
        const knob = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 8), brass);
        knob.position.set(dx > 0 ? dx - 0.22 : dx + 0.22, 1.06, 0.35);
        g.add(door, knob);
      });
      g.add(base, carcase, crown);
      break;
    }

    case 'vanity_table': {
      const body = tintableMat({ color: 0xf0e4d2, roughness: 0.48 }, sw);
      [[-0.55, -0.24], [0.55, -0.24], [-0.55, 0.24], [0.55, 0.24]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.018, 0.74, 8), woodOak);
        leg.position.set(lx, 0.37, lz);
        g.add(leg);
      });
      const top = new THREE.Mesh(createRoundedBoxGeo(1.24, 0.16, 0.56, 0.03), body);
      top.position.y = 0.76;
      const mirrorFrame = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.036, 10, 24), brass);
      mirrorFrame.position.set(0, 1.24, -0.2);
      const mirrorGlass = new THREE.Mesh(new THREE.CircleGeometry(0.34, 24), new THREE.MeshStandardMaterial({ color: 0xdbeaf4, roughness: 0.06, metalness: 0.85 }));
      mirrorGlass.position.set(0, 1.24, -0.195);
      const stool = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.18, 0.44, 14), tintableMat({ color: 0xe3a4b0, roughness: 0.84 }, sw));
      stool.position.set(0, 0.22, 0.36);
      const bottle = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), glowMat(0xffd7df, 0.45));
      bottle.position.set(-0.34, 0.89, 0.04);
      g.add(top, mirrorFrame, mirrorGlass, stool, bottle);
      break;
    }

    case 'nightstand': {
      const mat = tintableMat({ color: 0x744729, roughness: 0.52 }, sw);
      [[-0.24, -0.2], [0.24, -0.2], [-0.24, 0.2], [0.24, 0.2]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.016, 0.16, 8), mat);
        leg.position.set(lx, 0.08, lz);
        g.add(leg);
      });
      const cab = new THREE.Mesh(createRoundedBoxGeo(0.58, 0.44, 0.48, 0.03), mat);
      cab.position.y = 0.38;
      [0.27, 0.47].forEach((ky) => {
        const drawer = new THREE.Mesh(createRoundedBoxGeo(0.48, 0.16, 0.04, 0.015), mat);
        drawer.position.set(0, ky, 0.24);
        const knob = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), brass);
        knob.position.set(0, ky, 0.27);
        g.add(drawer, knob);
      });
      const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.06, 0.14, 10), ivory);
      vase.position.set(0.14, 0.67, 0);
      g.add(cab, vase);
      break;
    }

    case 'floor_mirror': {
      const frame = new THREE.Mesh(createRoundedBoxGeo(0.84, 1.82, 0.07, 0.035), tintableMat({ color: 0xd4a448, roughness: 0.3, metalness: 0.72 }, sw, 0.75));
      frame.position.set(0, 0.94, 0);
      frame.rotation.x = -0.07;
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 1.66), new THREE.MeshStandardMaterial({ color: 0xdcebf7, roughness: 0.05, metalness: 0.92 }));
      glass.position.set(0, 0.94, 0.038);
      glass.rotation.x = -0.07;
      const easelLeg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.4, 0.06), woodDark);
      easelLeg.position.set(0, 0.68, -0.28);
      easelLeg.rotation.x = 0.32;
      g.add(frame, glass, easelLeg);
      break;
    }

    case 'tall_bookcase': {
      const mat = tintableMat({ color: 0x6b3e24, roughness: 0.54 }, sw);
      const back = new THREE.Mesh(new THREE.BoxGeometry(1.36, 2.08, 0.05), mat);
      back.position.set(0, 1.04, -0.18);
      const sideL = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.08, 0.4), mat);
      const sideR = sideL.clone();
      sideL.position.set(-0.65, 1.04, 0);
      sideR.position.set(0.65, 1.04, 0);
      g.add(back, sideL, sideR);
      const bookCols = [0x9e2f35, 0x2d5b44, 0x2f4b78, 0xd19f47, 0xe8dac2];
      for (let row = 0; row < 5; row++) {
        const sy = 0.08 + row * 0.48;
        const shelf = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.05, 0.4), mat);
        shelf.position.y = sy;
        g.add(shelf);
        if (row < 4) {
          for (let b = 0; b < 8; b++) {
            const bh = 0.24 + ((b * 7 + row * 3) % 10) * 0.012;
            const bk = new THREE.Mesh(
              new THREE.BoxGeometry(0.11, bh, 0.24),
              new THREE.MeshStandardMaterial({ color: bookCols[(b + row) % bookCols.length], roughness: 0.72 })
            );
            bk.position.set(-0.5 + b * 0.14, sy + 0.025 + bh * 0.5, 0.02);
            g.add(bk);
          }
        }
      }
      break;
    }

    case 'vinyl_credenza': {
      const mat = tintableMat({ color: 0x7e4d2d, roughness: 0.5 }, sw);
      [[-0.72, -0.2], [0.72, -0.2], [-0.72, 0.2], [0.72, 0.2]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.016, 0.24, 8), woodDark);
        leg.position.set(lx, 0.12, lz);
        g.add(leg);
      });
      const cab = new THREE.Mesh(createRoundedBoxGeo(1.66, 0.52, 0.5, 0.03), mat);
      cab.position.y = 0.5;
      const tt = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.07, 0.38, 0.02), woodDark);
      tt.position.set(-0.36, 0.8, 0);
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.015, 18), new THREE.MeshStandardMaterial({ color: 0x1a1a1f, roughness: 0.25 }));
      disc.position.set(-0.36, 0.845, 0);
      g.add(cab, tt, disc);
      break;
    }

    // -------------------- HEARTH & TABLE --------------------
    case 'cream_stone_fireplace': {
      const stone = tintableMat({ color: 0xefe3ce, roughness: 0.8 }, sw);
      const hearth = new THREE.Mesh(createRoundedBoxGeo(1.86, 0.16, 0.72, 0.02), stone);
      hearth.position.y = 0.08;
      const body = new THREE.Mesh(createRoundedBoxGeo(1.68, 1.24, 0.56, 0.03), stone);
      body.position.set(0, 0.76, -0.06);
      const recess = new THREE.Mesh(createRoundedBoxGeo(0.96, 0.74, 0.34, 0.02), new THREE.MeshStandardMaterial({ color: 0x2a1b17, roughness: 0.9 }));
      recess.position.set(0, 0.53, 0.12);
      const mantel = new THREE.Mesh(createRoundedBoxGeo(1.94, 0.14, 0.66, 0.03), woodOak);
      mantel.position.set(0, 1.44, -0.04);
      const chimney = new THREE.Mesh(createRoundedBoxGeo(1.1, 1.6, 0.44, 0.03), stone);
      chimney.position.set(0, 2.28, -0.08);
      const woodLog = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.62, 8), woodDark);
      woodLog.rotation.z = Math.PI / 2;
      woodLog.position.set(0, 0.22, 0.16);
      g.add(woodLog);
      for (let i = 0; i < 3; i++) {
        const flame = new THREE.Mesh(new THREE.ConeGeometry(0.1 - i * 0.015, 0.24, 8), glowMat(i === 1 ? 0xffdf7a : 0xff7729, 1.55));
        flame.position.set((i - 1) * 0.15, 0.34, 0.16);
        flame.userData.animFlame = i;
        g.add(flame);
      }
      const garland = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1.78, 10), pine);
      garland.rotation.z = Math.PI / 2;
      garland.position.set(0, 1.52, 0.25);
      g.add(hearth, body, recess, mantel, chimney, garland);
      break;
    }

    case 'marble_fireplace': {
      const mMat = tintableMat({ color: 0xf4f0e8, roughness: 0.28 }, sw, 0.5);
      const base = new THREE.Mesh(createRoundedBoxGeo(2.1, 0.14, 0.76, 0.02), mMat);
      base.position.y = 0.07;
      [-0.78, 0.78].forEach((px) => {
        const col = new THREE.Mesh(createRoundedBoxGeo(0.38, 1.24, 0.52, 0.02), mMat);
        col.position.set(px, 0.76, -0.06);
        g.add(col);
      });
      const lintel = new THREE.Mesh(createRoundedBoxGeo(1.94, 0.34, 0.52, 0.02), mMat);
      lintel.position.set(0, 1.21, -0.06);
      const shelf = new THREE.Mesh(createRoundedBoxGeo(2.14, 0.12, 0.62, 0.02), mMat);
      shelf.position.set(0, 1.44, -0.04);
      const backFire = new THREE.Mesh(new THREE.BoxGeometry(1.18, 0.92, 0.24), new THREE.MeshStandardMaterial({ color: 0x241714, roughness: 0.92 }));
      backFire.position.set(0, 0.6, -0.14);
      const log1 = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.72, 8), woodDark);
      log1.rotation.z = Math.PI / 2;
      log1.position.set(0, 0.21, 0.02);
      g.add(log1);
      for (let i = 0; i < 4; i++) {
        const fl = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.24, 8), glowMat(i % 2 === 0 ? 0xff8a2c : 0xffe482, 1.6));
        fl.position.set((i - 1.5) * 0.16, 0.32, 0.02);
        fl.userData.animFlame = i;
        g.add(fl);
      }
      const mirror = new THREE.Mesh(new THREE.CircleGeometry(0.46, 20), new THREE.MeshStandardMaterial({ color: 0xd9e8f4, roughness: 0.08, metalness: 0.88 }));
      mirror.position.set(0, 2.1, -0.18);
      const mirrorRing = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.045, 8, 22), brass);
      mirrorRing.position.set(0, 2.1, -0.17);
      g.add(base, lintel, shelf, backFire, mirror, mirrorRing);
      break;
    }

    case 'cast_iron_stove': {
      const iron = tintableMat({ color: 0x26292e, roughness: 0.55, metalness: 0.5 }, sw);
      [[-0.24, -0.22], [0.24, -0.22], [-0.24, 0.22], [0.24, 0.22]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.022, 0.22, 8), iron);
        leg.position.set(lx, 0.11, lz);
        g.add(leg);
      });
      const body = new THREE.Mesh(createRoundedBoxGeo(0.62, 0.68, 0.54, 0.04), iron);
      body.position.y = 0.56;
      const fireWindow = new THREE.Mesh(new THREE.PlaneGeometry(0.36, 0.34), glowMat(0xff8e36, 1.5));
      fireWindow.position.set(0, 0.56, 0.275);
      fireWindow.userData.animFlame = 1;
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 1.9, 12), iron);
      pipe.position.set(0, 1.85, -0.12);
      g.add(body, fireWindow, pipe);
      break;
    }

    case 'wood_coffee_table': {
      const wood = woodOak;
      [[-0.5, -0.26], [0.5, -0.26], [-0.5, 0.26], [0.5, 0.26]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.02, 0.38, 8), wood);
        leg.position.set(lx, 0.19, lz);
        g.add(leg);
      });
      const top = new THREE.Mesh(createRoundedBoxGeo(1.22, 0.07, 0.68, 0.03), wood);
      top.position.y = 0.41;
      const mug = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.1, 12), tintableMat({ color: 0xb9353b, roughness: 0.35 }, sw));
      mug.position.set(0.22, 0.5, 0.08);
      const book = new THREE.Mesh(createRoundedBoxGeo(0.28, 0.04, 0.2, 0.01), new THREE.MeshStandardMaterial({ color: 0x355f4a, roughness: 0.7 }));
      book.position.set(-0.22, 0.465, -0.05);
      g.add(top, mug, book);
      break;
    }

    case 'marble_bistro_table': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.3, 0.08, 16), brass);
      base.position.y = 0.04;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.055, 0.72, 12), brass);
      pole.position.y = 0.4;
      const top = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.56, 0.05, 24), tintableMat({ color: 0xf4f0e8, roughness: 0.22 }, sw, 0.5));
      top.position.y = 0.78;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.02, 8, 28), brass);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.78;
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.04, 0.08, 12), ivory);
      cup.position.set(0.14, 0.84, 0.08);
      g.add(base, pole, top, rim, cup);
      break;
    }

    case 'plaid_desk': {
      const cloth = tintableMat({ color: 0xa63136, roughness: 0.84 }, sw);
      [[-0.56, -0.26], [0.56, -0.26], [-0.56, 0.26], [0.56, 0.26]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.02, 0.74, 8), woodDark);
        leg.position.set(lx, 0.37, lz);
        g.add(leg);
      });
      const deskTop = new THREE.Mesh(createRoundedBoxGeo(1.28, 0.08, 0.66, 0.025), woodOak);
      deskTop.position.y = 0.76;
      const runner = new THREE.Mesh(createRoundedBoxGeo(0.74, 0.09, 0.72, 0.02), cloth);
      runner.position.y = 0.77;
      const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 0.05, 12), brass);
      lampBase.position.set(-0.38, 0.83, -0.14);
      const lampCone = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.14, 14), glowMat(0xffe188, 1.1));
      lampCone.position.set(-0.38, 1.0, -0.14);
      const notebook = new THREE.Mesh(createRoundedBoxGeo(0.32, 0.025, 0.24, 0.008), ivory);
      notebook.position.set(0.14, 0.825, 0.06);
      g.add(deskTop, runner, lampBase, lampCone, notebook);
      break;
    }

    case 'banquet_table': {
      const wood = woodDark;
      [[-1.05, -0.4], [1.05, -0.4], [-1.05, 0.4], [1.05, 0.4]].forEach(([lx, lz]) => {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.032, 0.74, 10), wood);
        leg.position.set(lx, 0.37, lz);
        g.add(leg);
      });
      const top = new THREE.Mesh(createRoundedBoxGeo(2.4, 0.08, 1.06, 0.03), wood);
      top.position.y = 0.78;
      const runner = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.015, 0.36), tintableMat({ color: 0xa1262c, roughness: 0.75 }, sw));
      runner.position.y = 0.825;
      [-0.65, 0, 0.65].forEach((px) => {
        const plate1 = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.11, 0.02, 16), ivory);
        const plate2 = plate1.clone();
        plate1.position.set(px, 0.83, -0.32);
        plate2.position.set(px, 0.83, 0.32);
        g.add(plate1, plate2);
      });
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.24, 8), ivory);
      candle.position.set(0, 0.94, 0);
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.06, 8), glowMat(0xffdd78, 1.5));
      flame.position.set(0, 1.09, 0);
      flame.userData.animFlame = 2;
      g.add(top, runner, candle, flame);
      break;
    }

    case 'kitchen_island': {
      const cab = tintableMat({ color: 0xefe3d0, roughness: 0.5 }, sw);
      const body = new THREE.Mesh(createRoundedBoxGeo(1.9, 0.84, 0.86, 0.03), cab);
      body.position.y = 0.42;
      const top = new THREE.Mesh(createRoundedBoxGeo(2.04, 0.08, 0.96, 0.03), new THREE.MeshStandardMaterial({ color: 0xf4f1eb, roughness: 0.2 }));
      top.position.y = 0.88;
      const bowl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.1, 0.11, 16), ivory);
      bowl.position.set(-0.45, 0.97, 0.04);
      g.add(body, top, bowl);
      break;
    }

    case 'tea_trolley': {
      [[-0.36, -0.2], [0.36, -0.2], [-0.36, 0.2], [0.36, 0.2]].forEach(([wx, wz]) => {
        const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.028, 12), brass);
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(wx, 0.055, wz);
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.72, 8), brass);
        post.position.set(wx, 0.42, wz);
        g.add(wheel, post);
      });
      [0.24, 0.72].forEach((sy) => {
        const tray = new THREE.Mesh(createRoundedBoxGeo(0.76, 0.04, 0.44, 0.02), tintableMat({ color: 0xdcebf4, transparent: true, opacity: 0.55, roughness: 0.15 }, sw, 0.4));
        tray.position.y = sy;
        g.add(tray);
      });
      const teapot = new THREE.Mesh(new THREE.SphereGeometry(0.085, 12, 10), ivory);
      teapot.position.set(-0.14, 0.81, 0);
      g.add(teapot);
      break;
    }

    // -------------------- KITCHEN & BATH --------------------
    case 'retro_red_fridge': {
      const fab = tintableMat({ color: 0xc22b32, roughness: 0.22, metalness: 0.25 }, sw);
      const body = new THREE.Mesh(createRoundedBoxGeo(0.78, 1.56, 0.68, 0.12), fab);
      body.position.y = 0.78;
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.02, 0.04), new THREE.MeshStandardMaterial({ color: 0x333338 }));
      seam.position.set(0, 1.04, 0.34);
      const h1 = new THREE.Mesh(createRoundedBoxGeo(0.04, 0.26, 0.05, 0.015), brass);
      const h2 = h1.clone();
      h1.position.set(-0.26, 1.24, 0.36);
      h2.position.set(-0.26, 0.84, 0.36);
      g.add(body, seam, h1, h2);
      break;
    }

    case 'espressa_bar': {
      const counter = new THREE.Mesh(createRoundedBoxGeo(1.56, 0.88, 0.74, 0.03), woodOak);
      counter.position.y = 0.44;
      const machine = new THREE.Mesh(createRoundedBoxGeo(0.68, 0.46, 0.42, 0.04), tintableMat({ color: 0xb63237, roughness: 0.26, metalness: 0.35 }, sw));
      machine.position.set(-0.24, 1.11, -0.05);
      const grinder = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.28, 12), brass);
      grinder.position.set(0.38, 1.02, 0);
      const hopper = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.16, 12), new THREE.MeshStandardMaterial({ color: 0x3a2417, roughness: 0.3 }));
      hopper.rotation.x = Math.PI;
      hopper.position.set(0.38, 1.22, 0);
      g.add(counter, machine, grinder, hopper);
      break;
    }

    case 'pastry_case': {
      const base = new THREE.Mesh(createRoundedBoxGeo(1.38, 0.72, 0.66, 0.03), tintableMat({ color: 0xefe3cf, roughness: 0.48 }, sw));
      base.position.y = 0.36;
      const glass = new THREE.Mesh(createRoundedBoxGeo(1.32, 0.56, 0.58, 0.02), new THREE.MeshPhysicalMaterial({ color: 0xe6f4ff, transparent: true, opacity: 0.28, roughness: 0.08 }));
      glass.position.y = 1.0;
      const pastryCols = [0xe89ca8, 0xd8a15c, 0x9b5a34, 0xf2e2b6];
      for (let i = 0; i < 4; i++) {
        const cake = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.1, 0.09, 12), new THREE.MeshStandardMaterial({ color: pastryCols[i], roughness: 0.6 }));
        cake.position.set(-0.42 + i * 0.28, 0.82, 0);
        g.add(cake);
      }
      g.add(base, glass);
      break;
    }

    case 'cake_stand': {
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.12, 0.12, 16), ivory);
      ped.position.y = 0.06;
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.03, 20), ivory);
      plate.position.y = 0.13;
      const cake = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.14, 18), tintableMat({ color: 0xf7e4dd, roughness: 0.7 }, sw));
      cake.position.y = 0.21;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const berry = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), new THREE.MeshStandardMaterial({ color: 0xc9252e, roughness: 0.35 }));
        berry.position.set(Math.cos(a) * 0.09, 0.295, Math.sin(a) * 0.09);
        g.add(berry);
      }
      g.add(ped, plate, cake);
      break;
    }

    case 'tea_tray': {
      const tray = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.2, 0.03, 20), brass);
      tray.position.y = 0.015;
      const pot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 12), tintableMat({ color: 0xf2ebe0, roughness: 0.25 }, sw));
      pot.position.set(-0.06, 0.1, 0);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.03, 0.06, 12), pot.material);
      cup.position.set(0.08, 0.06, 0.04);
      g.add(tray, pot, cup);
      break;
    }

    case 'clawfoot_tub': {
      const outer = tintableMat({ color: 0xf7f3eb, roughness: 0.22 }, sw);
      const body = new THREE.Mesh(createRoundedBoxGeo(1.56, 0.56, 0.84, 0.26), outer);
      body.position.y = 0.38;
      const water = new THREE.Mesh(createRoundedBoxGeo(1.38, 0.06, 0.68, 0.2), new THREE.MeshStandardMaterial({ color: 0xbfe7fa, roughness: 0.1 }));
      water.position.y = 0.62;
      for (let i = 0; i < 8; i++) {
        const bubble = new THREE.Mesh(new THREE.SphereGeometry(0.08 + (i % 3) * 0.03, 10, 8), ivory);
        bubble.position.set(-0.48 + i * 0.13, 0.65, ((i % 2) - 0.5) * 0.22);
        g.add(bubble);
      }
      [[-0.58, -0.32], [0.58, -0.32], [-0.58, 0.32], [0.58, 0.32]].forEach(([fx, fz]) => {
        const foot = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), brass);
        foot.position.set(fx, 0.08, fz);
        g.add(foot);
      });
      const faucet = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.022, 8, 14, Math.PI), brass);
      faucet.position.set(-0.68, 0.72, 0);
      g.add(body, water, faucet);
      break;
    }

    case 'onsen_tub': {
      const tub = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.72, 0.66, 20), woodOak);
      tub.position.y = 0.33;
      const water = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.04, 20), new THREE.MeshStandardMaterial({ color: 0xa2d9ed, roughness: 0.08 }));
      water.position.y = 0.62;
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.055, 8, 24), tintableMat({ color: 0x8f5f3b, roughness: 0.6 }, sw));
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.66;
      g.add(tub, water, rim);
      break;
    }

    case 'marble_sink': {
      const cab = new THREE.Mesh(createRoundedBoxGeo(0.96, 0.76, 0.54, 0.03), tintableMat({ color: 0xefe3d0, roughness: 0.45 }, sw));
      cab.position.y = 0.38;
      const top = new THREE.Mesh(createRoundedBoxGeo(1.02, 0.06, 0.58, 0.02), new THREE.MeshStandardMaterial({ color: 0xf4f1eb, roughness: 0.2 }));
      top.position.y = 0.79;
      const basin = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.14, 18), ivory);
      basin.position.y = 0.88;
      const tap = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.018, 8, 12, Math.PI), brass);
      tap.position.set(0, 0.94, -0.18);
      g.add(cab, top, basin, tap);
      break;
    }

    // -------------------- LIGHTING & RUGS --------------------
    case 'yellow_floor_lamp': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.05, 16), brass);
      base.position.y = 0.025;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 1.5, 10), brass);
      pole.position.y = 0.77;
      const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.3, 0.36, 18), glowMat(0xffe184, 1.05));
      if (sw) shade.material = tintableMat({ color: 0xffe184, emissive: 0xffd166, emissiveIntensity: 0.65, roughness: 0.5 }, sw, 0.65);
      shade.position.y = 1.62;
      g.add(base, pole, shade);
      break;
    }

    case 'crystal_chandelier': {
      const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.45, 8), brass);
      chain.position.y = 0.88;
      const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.028, 8, 24), brass);
      ring1.rotation.x = Math.PI / 2;
      ring1.position.y = 0.46;
      const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.022, 8, 20), brass);
      ring2.rotation.x = Math.PI / 2;
      ring2.position.y = 0.24;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.06, 0), tintableMat({ color: 0xeef8ff, emissive: 0xfff3cf, emissiveIntensity: 0.85, roughness: 0.08 }, sw, 0.4));
        crystal.scale.set(0.7, 1.7, 0.7);
        crystal.position.set(Math.cos(a) * 0.56, 0.34, Math.sin(a) * 0.56);
        crystal.userData.animTwinkle = i * 0.8;
        g.add(crystal);
      }
      g.add(chain, ring1, ring2);
      break;
    }

    case 'arched_lamp': {
      const marble = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.09, 16), ivory);
      marble.position.y = 0.045;
      const arc = new THREE.Mesh(new THREE.TorusGeometry(0.78, 0.02, 8, 24, Math.PI * 0.68), brass);
      arc.position.set(0.45, 1.05, 0);
      arc.rotation.z = Math.PI * 0.14;
      const shade = new THREE.Mesh(new THREE.SphereGeometry(0.19, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), glowMat(0xffe6aa, 1.15));
      if (sw) shade.material = tintableMat({ color: 0xffe6aa, emissive: 0xffd274, emissiveIntensity: 0.6, roughness: 0.35 }, sw, 0.6);
      shade.position.set(0.78, 1.72, 0);
      g.add(marble, arc, shade);
      break;
    }

    case 'akari_lamp': {
      for (let i = 0; i < 3; i++) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.55, 6), woodDark);
        const a = (i / 3) * Math.PI * 2;
        leg.position.set(Math.cos(a) * 0.14, 0.26, Math.sin(a) * 0.14);
        leg.rotation.set(-Math.sin(a) * 0.18, 0, Math.cos(a) * 0.18);
        g.add(leg);
      }
      const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 14), tintableMat({ color: 0xfff0cc, emissive: 0xffcc6e, emissiveIntensity: 0.9, roughness: 0.85 }, sw, 0.45));
      lantern.scale.set(1.08, 1.15, 1.08);
      lantern.position.y = 0.66;
      g.add(lantern);
      break;
    }

    case 'pleated_table_lamp': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.14, 12), brass);
      base.position.y = 0.07;
      const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.16, 0.16, 16), glowMat(0xffe59b, 1.15));
      if (sw) shade.material = tintableMat({ color: 0xffe59b, emissive: 0xffd175, emissiveIntensity: 0.65, roughness: 0.5 }, sw, 0.6);
      shade.position.y = 0.22;
      g.add(base, shade);
      break;
    }

    case 'candelabra': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.09, 0.06, 14), brass);
      base.position.y = 0.03;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.028, 0.28, 10), brass);
      stem.position.y = 0.18;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.025, 0.025), brass);
      bar.position.y = 0.31;
      [-0.12, 0, 0.12].forEach((cx, i) => {
        const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.14, 8), ivory);
        candle.position.set(cx, 0.38, 0);
        const flame = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.05, 8), glowMat(0xffde74, 1.5));
        flame.position.set(cx, 0.47, 0);
        flame.userData.animFlame = i;
        g.add(candle, flame);
      });
      g.add(base, stem, bar);
      break;
    }

    case 'nordic_rug': {
      const tex = getSurfaceTexture('rug', 'nordic');
      const mat = tintableMat({ map: tex, roughness: 0.94 }, sw, 0.55);
      const rug = new THREE.Mesh(createRoundedBoxGeo(2.8, 0.026, 2.0, 0.012), mat);
      rug.position.y = 0.013;
      g.add(rug);
      break;
    }

    case 'sheepskin_rug': {
      const fur = tintableMat({ color: 0xf7f2ea, roughness: 0.96 }, sw);
      [[-0.36, -0.22, 0.62], [0.36, 0.18, 0.68], [-0.1, 0.32, 0.56], [0.18, -0.28, 0.54]].forEach(([x, z, r]) => {
        const blob = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.03, 0.032, 18), fur);
        blob.position.set(x, 0.016, z);
        g.add(blob);
      });
      break;
    }

    case 'persian_rug': {
      const tex = getSurfaceTexture('rug', 'persian');
      const mat = tintableMat({ map: tex, roughness: 0.9 }, sw, 0.45);
      const rug = new THREE.Mesh(createRoundedBoxGeo(3.2, 0.024, 2.25, 0.01), mat);
      rug.position.y = 0.012;
      g.add(rug);
      break;
    }

    // -------------------- ARTS & MUSIC --------------------
    case 'upright_piano': {
      const pMat = tintableMat({ color: 0x3b2217, roughness: 0.28 }, sw, 0.55);
      const body = new THREE.Mesh(createRoundedBoxGeo(1.52, 1.18, 0.42, 0.03), pMat);
      body.position.set(0, 0.59, -0.14);
      const keyBed = new THREE.Mesh(createRoundedBoxGeo(1.52, 0.16, 0.36, 0.02), pMat);
      keyBed.position.set(0, 0.72, 0.2);
      const keys = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.04, 0.18), ivory);
      keys.position.set(0, 0.81, 0.22);
      const bench = new THREE.Mesh(createRoundedBoxGeo(0.76, 0.44, 0.34, 0.02), pMat);
      bench.position.set(0, 0.22, 0.62);
      g.add(body, keyBed, keys, bench);
      break;
    }

    case 'acoustic_guitar': {
      const bodyMat = tintableMat({ color: 0xb87439, roughness: 0.34 }, sw);
      const lower = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.1, 18), bodyMat);
      lower.rotation.x = Math.PI / 2;
      lower.position.y = 0.32;
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.1, 18), bodyMat);
      upper.rotation.x = Math.PI / 2;
      upper.position.y = 0.56;
      const neck = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.46, 0.04), woodDark);
      neck.position.set(0, 0.85, 0);
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.22, 0.26, 10), brass);
      stand.position.set(0, 0.13, -0.06);
      g.add(lower, upper, neck, stand);
      break;
    }

    case 'gramophone': {
      const box = new THREE.Mesh(createRoundedBoxGeo(0.38, 0.18, 0.38, 0.02), woodDark);
      box.position.y = 0.09;
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.015, 18), new THREE.MeshStandardMaterial({ color: 0x1a1a1f, roughness: 0.25 }));
      disc.position.y = 0.19;
      const hornMat = tintableMat({ color: 0xd9a84c, roughness: 0.24, metalness: 0.78 }, sw, 0.7);
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.36, 16, 1, true), hornMat);
      horn.rotation.x = -Math.PI * 0.38;
      horn.position.set(0, 0.44, -0.04);
      g.add(box, disc, horn);
      break;
    }

    case 'telescope': {
      for (let i = 0; i < 3; i++) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.014, 1.05, 8), woodDark);
        const a = (i / 3) * Math.PI * 2;
        leg.position.set(Math.cos(a) * 0.24, 0.5, Math.sin(a) * 0.24);
        leg.rotation.set(-Math.sin(a) * 0.24, 0, Math.cos(a) * 0.24);
        g.add(leg);
      }
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.045, 0.96, 14), tintableMat({ color: 0xd7a74a, roughness: 0.26, metalness: 0.78 }, sw, 0.7));
      tube.rotation.x = Math.PI * 0.36;
      tube.position.set(0, 1.12, 0.06);
      g.add(tube);
      break;
    }

    case 'art_easel': {
      const legL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.68, 0.05), woodOak);
      legL.position.set(-0.26, 0.84, 0.08);
      legL.rotation.z = -0.14;
      const legR = legL.clone();
      legR.position.x = 0.26;
      legR.rotation.z = 0.14;
      const legB = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.56, 0.05), woodOak);
      legB.position.set(0, 0.76, -0.32);
      legB.rotation.x = 0.28;
      const canvas = new THREE.Mesh(createRoundedBoxGeo(0.76, 0.96, 0.04, 0.01), tintableMat({ color: 0xf4ead8, roughness: 0.72 }, sw, 0.55));
      canvas.position.set(0, 1.14, 0.04);
      canvas.rotation.x = -0.1;
      const horizon = new THREE.Mesh(new THREE.PlaneGeometry(0.68, 0.42), new THREE.MeshStandardMaterial({ color: 0x628fb8, roughness: 0.8 }));
      horizon.position.set(0, 1.32, 0.065);
      horizon.rotation.x = -0.1;
      g.add(legL, legR, legB, canvas, horizon);
      break;
    }

    case 'wall_clock': {
      const body = new THREE.Mesh(createRoundedBoxGeo(0.56, 2.02, 0.36, 0.03), tintableMat({ color: 0x5c361e, roughness: 0.48 }, sw));
      body.position.y = 1.01;
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.2, 20), ivory);
      face.position.set(0, 1.66, 0.185);
      const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.21, 0.024, 8, 22), brass);
      bezel.position.set(0, 1.66, 0.188);
      const pend = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 10), brass);
      pend.position.set(0, 0.88, 0.19);
      g.add(body, face, bezel, pend);
      break;
    }

    case 'oil_painting': {
      const frame = new THREE.Mesh(createRoundedBoxGeo(1.18, 0.88, 0.06, 0.02), tintableMat({ color: 0xd4a448, roughness: 0.32, metalness: 0.72 }, sw, 0.7));
      frame.position.y = 0.44;
      const art = new THREE.Mesh(new THREE.PlaneGeometry(1.02, 0.72), new THREE.MeshStandardMaterial({ color: 0x2b456d, roughness: 0.65 }));
      art.position.set(0, 0.44, 0.034);
      const moon = new THREE.Mesh(new THREE.CircleGeometry(0.11, 16), glowMat(0xffecb8, 0.9));
      moon.position.set(0.24, 0.62, 0.038);
      g.add(frame, art, moon);
      break;
    }

    case 'book_stack': {
      const cols = [0xa12e34, 0x2e5e44, 0x2d4870];
      cols.forEach((c, idx) => {
        const bk = new THREE.Mesh(createRoundedBoxGeo(0.28 - idx * 0.02, 0.055, 0.21 - idx * 0.015, 0.008), idx === 0 ? tintableMat({ color: c, roughness: 0.68 }, sw) : new THREE.MeshStandardMaterial({ color: c, roughness: 0.68 }));
        bk.position.set(0, 0.028 + idx * 0.055, 0);
        bk.rotation.y = (idx - 1) * 0.16;
        g.add(bk);
      });
      break;
    }

    // -------------------- PETS & PLANTS --------------------
    case 'sleeping_white_cat': {
      const catMat = tintableMat({ color: 0xf7f2eb, roughness: 0.9 }, sw);
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), catMat);
      body.scale.set(1.25, 0.68, 0.98);
      body.position.y = 0.13;
      body.userData.animBreathe = 1;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 12), catMat);
      head.position.set(0.17, 0.18, 0.04);
      [-1, 1].forEach((s) => {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.08, 4), catMat);
        ear.position.set(0.17, 0.3, 0.04 + s * 0.07);
        g.add(ear);
      });
      const bow = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.02, 8, 14), new THREE.MeshStandardMaterial({ color: 0xc22b33, roughness: 0.6 }));
      bow.rotation.y = Math.PI / 2;
      bow.position.set(0.11, 0.17, 0.02);
      const tail = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.032, 8, 14, Math.PI * 1.15), catMat);
      tail.rotation.x = Math.PI / 2;
      tail.position.set(-0.08, 0.08, 0.08);
      g.add(body, head, bow, tail);
      break;
    }

    case 'ginger_cat': {
      const catMat = tintableMat({ color: 0xde8b47, roughness: 0.88 }, sw);
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.18, 8, 12), catMat);
      body.position.y = 0.2;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.125, 14, 12), catMat);
      head.position.set(0, 0.41, 0.04);
      [-1, 1].forEach((s) => {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.085, 4), catMat);
        ear.position.set(s * 0.075, 0.53, 0.03);
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.016, 8, 8), new THREE.MeshStandardMaterial({ color: 0x221b17 }));
        eye.position.set(s * 0.045, 0.42, 0.155);
        g.add(ear, eye);
      });
      const tail = new THREE.Mesh(new THREE.CapsuleGeometry(0.03, 0.24, 6, 8), catMat);
      tail.position.set(0, 0.28, -0.18);
      tail.rotation.x = -0.35;
      g.add(body, head, tail);
      break;
    }

    case 'cat_tree': {
      const fab = tintableMat({ color: 0xeadfce, roughness: 0.94 }, sw);
      const base = new THREE.Mesh(createRoundedBoxGeo(0.76, 0.08, 0.66, 0.03), fab);
      base.position.y = 0.04;
      const post1 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.72, 10), new THREE.MeshStandardMaterial({ color: 0xc29c68, roughness: 0.9 }));
      post1.position.set(-0.18, 0.42, 0);
      const post2 = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.18, 10), post1.material);
      post2.position.set(0.18, 0.64, -0.06);
      const house = new THREE.Mesh(createRoundedBoxGeo(0.42, 0.36, 0.38, 0.04), fab);
      house.position.set(-0.18, 0.9, 0);
      const topPerch = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.09, 16), fab);
      topPerch.position.set(0.18, 1.26, -0.06);
      const ball = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), new THREE.MeshStandardMaterial({ color: 0xd96678, roughness: 0.85 }));
      ball.position.set(0.18, 1.04, 0.14);
      g.add(base, post1, post2, house, topPerch, ball);
      break;
    }

    case 'cozy_dog_bed': {
      const fab = tintableMat({ color: 0xb03a3e, roughness: 0.88 }, sw);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.12, 10, 22), fab);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 0.12;
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.09, 18), ivory);
      pad.position.y = 0.05;
      const bone = new THREE.Mesh(createRoundedBoxGeo(0.24, 0.055, 0.075, 0.02), ivory);
      bone.position.set(0.06, 0.12, 0.05);
      bone.rotation.y = 0.4;
      g.add(rim, pad, bone);
      break;
    }

    case 'fiddle_fig': {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.17, 0.38, 14), tintableMat({ color: 0xc2935e, roughness: 0.85 }, sw));
      pot.position.y = 0.19;
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.048, 1.05, 8), woodDark);
      stem.position.y = 0.82;
      for (let i = 0; i < 9; i++) {
        const a = (i / 9) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), foliageMat());
        leaf.scale.set(0.9, 0.16, 1.45);
        leaf.position.set(Math.cos(a) * 0.24, 0.92 + (i % 4) * 0.16, Math.sin(a) * 0.24);
        leaf.rotation.set(0.35, -a, 0);
        g.add(leaf);
      }
      g.add(pot, stem);
      break;
    }

    case 'monstera_plant': {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.32, 16), tintableMat({ color: 0xefe7da, roughness: 0.32 }, sw));
      pot.position.y = 0.24;
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.14, 12), woodOak);
      stand.position.y = 0.07;
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshStandardMaterial({ color: 0x35744a, roughness: 0.65 }));
        leaf.scale.set(1.05, 0.14, 1.25);
        leaf.position.set(Math.cos(a) * 0.28, 0.56 + (i % 3) * 0.18, Math.sin(a) * 0.28);
        leaf.rotation.set(0.42, -a, 0);
        g.add(leaf);
      }
      g.add(pot, stand);
      break;
    }

    case 'rose_vase': {
      const vase = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.12, 0.24, 14), tintableMat({ color: 0xdeedf7, transparent: true, opacity: 0.6, roughness: 0.12 }, sw, 0.45));
      vase.position.y = 0.12;
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const rose = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 8), new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xc22b3d : 0xde5064, roughness: 0.65 }));
        rose.position.set(Math.cos(a) * 0.075, 0.3 + (i % 2) * 0.04, Math.sin(a) * 0.075);
        g.add(rose);
      }
      const foliage = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), pine);
      foliage.position.y = 0.25;
      g.add(vase, foliage);
      break;
    }

    case 'corgi_pup': {
      const coat = tintableMat({ color: 0xd9873b, roughness: 0.88 }, sw);
      const bellyMat = ivory;
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.14, 0.28, 8, 12), coat);
      body.rotation.x = Math.PI / 2;
      body.position.y = 0.2;
      const chest = new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 10), bellyMat);
      chest.position.set(0, 0.21, 0.16);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 12), coat);
      head.position.set(0, 0.36, 0.22);
      const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), bellyMat);
      muzzle.position.set(0, 0.33, 0.34);
      [-1, 1].forEach((s) => {
        const ear = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.12, 4), coat);
        ear.position.set(s * 0.085, 0.5, 0.2);
        ear.rotation.z = -s * 0.18;
        const pawF = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.034, 0.12, 8), bellyMat);
        pawF.position.set(s * 0.08, 0.06, 0.14);
        const pawB = pawF.clone();
        pawB.position.z = -0.14;
        g.add(ear, pawF, pawB);
      });
      const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.025, 8, 14), new THREE.MeshStandardMaterial({ color: 0xc42d34, roughness: 0.7 }));
      scarf.rotation.x = Math.PI / 2;
      scarf.position.set(0, 0.28, 0.18);
      g.add(body, chest, head, muzzle, scarf);
      break;
    }

    case 'snow_bunny': {
      const fur = tintableMat({ color: 0xf7f4ef, roughness: 0.92 }, sw);
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.16, 14, 12), fur);
      body.scale.set(0.95, 1.08, 1.15);
      body.position.y = 0.16;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 12), fur);
      head.position.set(0, 0.32, 0.09);
      [-1, 1].forEach((s) => {
        const ear = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.14, 6, 8), fur);
        ear.position.set(s * 0.095, 0.28, 0.08);
        ear.rotation.z = s * 0.32;
        g.add(ear);
      });
      const tail = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), fur);
      tail.position.set(0, 0.14, -0.18);
      const ribbon = new THREE.Mesh(new THREE.TorusGeometry(0.085, 0.02, 8, 12), new THREE.MeshStandardMaterial({ color: 0xd96678, roughness: 0.6 }));
      ribbon.rotation.x = Math.PI / 2;
      ribbon.position.set(0, 0.24, 0.08);
      g.add(body, head, tail, ribbon);
      break;
    }

    case 'parrot_perch': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.24, 0.06, 14), woodDark);
      base.position.y = 0.03;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.032, 1.15, 8), woodOak);
      pole.position.y = 0.6;
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.46, 8), woodOak);
      bar.rotation.z = Math.PI / 2;
      bar.position.y = 1.18;
      const birdMat = tintableMat({ color: 0x2f9c64, roughness: 0.65 }, sw);
      const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.14, 8, 10), birdMat);
      body.position.set(0, 1.32, 0);
      body.rotation.x = -0.22;
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.062, 12, 10), new THREE.MeshStandardMaterial({ color: 0xd9383c, roughness: 0.6 }));
      head.position.set(0, 1.44, 0.04);
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.024, 0.05, 6), new THREE.MeshStandardMaterial({ color: 0xf0be48, roughness: 0.4 }));
      beak.rotation.x = Math.PI / 2;
      beak.position.set(0, 1.43, 0.11);
      g.add(base, pole, bar, body, head, beak);
      break;
    }

    case 'goldfish_bowl': {
      const bowl = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 18, 14, 0, Math.PI * 2, 0.35, Math.PI - 0.35),
        new THREE.MeshPhysicalMaterial({ color: 0xd9f3ff, transparent: true, opacity: 0.38, roughness: 0.06, depthWrite: false })
      );
      bowl.position.y = 0.19;
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.04, 14), woodDark);
      stand.position.y = 0.02;
      const water = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.14, 0.14, 16), new THREE.MeshStandardMaterial({ color: 0x8ed6f2, transparent: true, opacity: 0.48, roughness: 0.1 }));
      water.position.y = 0.15;
      const fish = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 8), tintableMat({ color: 0xf2762c, roughness: 0.35 }, sw));
      fish.scale.set(1.5, 0.9, 0.75);
      fish.position.set(0.03, 0.18, 0.02);
      g.add(stand, bowl, water, fish);
      break;
    }

    case 'poinsettia_pot': {
      const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.16, 0.3, 14), tintableMat({ color: 0xd3a44a, roughness: 0.35, metalness: 0.65 }, sw, 0.55));
      pot.position.y = 0.15;
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.28, 6), new THREE.MeshStandardMaterial({ color: i % 2 === 0 ? 0xc82530 : 0x265e3d, roughness: 0.7 }));
        leaf.rotation.x = Math.PI * 0.42;
        leaf.rotation.y = a;
        leaf.position.set(Math.sin(a) * 0.18, i % 2 === 0 ? 0.46 : 0.36, Math.cos(a) * 0.18);
        g.add(leaf);
      }
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), glowMat(0xf5d468, 0.9));
      center.position.y = 0.48;
      g.add(pot, center);
      break;
    }

    case 'succulent_box': {
      const box = new THREE.Mesh(createRoundedBoxGeo(0.46, 0.14, 0.22, 0.02), woodOak);
      box.position.y = 0.07;
      const soil = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.03, 0.18), woodDark);
      soil.position.y = 0.13;
      [-0.13, 0, 0.13].forEach((sx, idx) => {
        const plant = new THREE.Mesh(new THREE.DodecahedronGeometry(0.075 - idx * 0.008, 0), tintableMat({ color: idx === 1 ? 0x5c9c78 : 0x76b06b, roughness: 0.68 }, sw, 0.45));
        plant.position.set(sx, 0.2, 0);
        g.add(plant);
      });
      g.add(box, soil);
      break;
    }

    case 'dried_flower_vase':
    default: {
      const jar = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), tintableMat({ color: 0xe3d5c2, roughness: 0.84 }, sw));
      jar.scale.set(1, 1.35, 1);
      jar.position.y = 0.28;
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2;
        const plume = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.48, 8), new THREE.MeshStandardMaterial({ color: 0xdfcfb4, roughness: 0.92 }));
        plume.position.set(Math.cos(a) * 0.09, 0.82 + (i % 2) * 0.08, Math.sin(a) * 0.09);
        plume.rotation.z = -Math.cos(a) * 0.28;
        plume.rotation.x = Math.sin(a) * 0.28;
        g.add(plume);
      }
      g.add(jar);
      break;
    }
  }

  addShadowRecursive(g);
  g.userData.catalogId = typeId;
  g.userData.swatchId = swatchId;
  g.userData.label = meta.name;
  return g;
}

// ============================================================================
// CURATED STARTER ROOM TEMPLATES & ALL 20 DECORATABLE CHRISTMAS TOWN HOUSES
// ============================================================================

export const STARTER_TEMPLATES = [
  {
    id: 'winter_treehouse_ref',
    name: '冬景暖意双层树屋阁楼',
    icon: '🏔️',
    desc: '小红书高巧思双层房：1F错层地台壁炉客厅 + 2F雪顶斜阁楼天窗卧室',
    floors: 2,
    floor1Shape: 'attic_platform',
    floor2Shape: 'attic_loft',
    floor1WallMat: 'wood_slat',
    floor1FloorMat: 'diamond_parquet',
    floor2WallMat: 'crimson_star',
    floor2FloorMat: 'dark_walnut_plank',
    windowStyle: 'french_wood',
    curtainStyle: 'garland',
    lightingMood: 'warm_twilight',
    items: [
      // Floor 2 Attic Loft (y = FLOOR2_Y = 3.85)
      { typeId: 'loft_plaid_bed', x: 2.15, y: 3.85, z: -1.75, rotY: -Math.PI / 2, scale: 0.94, swatchId: 'crimson' },
      { typeId: 'nightstand', x: 2.55, y: 3.85, z: -0.45, rotY: -Math.PI / 2, scale: 0.92, swatchId: 'default' },
      { typeId: 'red_mailbox', x: 1.05, y: 3.85, z: -2.25, rotY: 0.35, scale: 0.68, swatchId: 'crimson' },
      { typeId: 'corgi_pup', x: 0.55, y: 3.85, z: 0.65, rotY: 0.4, scale: 1.0, swatchId: 'default' },
      { typeId: 'xmas_tree_mini', x: 2.55, y: 4.46, z: -0.45, rotY: 0, scale: 0.78, swatchId: 'default' },
      // Floor 1 Mid-level Raised Platform (y = 0.72)
      { typeId: 'mahogany_wardrobe', x: -0.55, y: 0.72, z: -2.6, rotY: 0, scale: 0.94, swatchId: 'default' },
      { typeId: 'plaid_desk', x: -1.95, y: 0.72, z: -2.4, rotY: 0.12, scale: 0.88, swatchId: 'crimson' },
      { typeId: 'dining_chair', x: -1.95, y: 0.72, z: -1.55, rotY: Math.PI, scale: 0.86, swatchId: 'cream' },
      // Floor 1 Living Lounge (y = 0)
      { typeId: 'xmas_tree_grand', x: 0.25, y: 0, z: -1.25, rotY: 0.2, scale: 1.04, swatchId: 'default' },
      { typeId: 'gift_stack', x: 0.75, y: 0, z: 0.18, rotY: 0.4, scale: 0.92, swatchId: 'default' },
      { typeId: 'teddy_bear', x: 1.25, y: 0, z: -0.35, rotY: -0.35, scale: 0.85, swatchId: 'default' },
      { typeId: 'sleeping_white_cat', x: 0.05, y: 0, z: 0.72, rotY: 0.6, scale: 0.95, swatchId: 'default' },
      { typeId: 'cream_stone_fireplace', x: 2.85, y: 0, z: -0.25, rotY: -Math.PI / 2, scale: 0.96, swatchId: 'cream' },
      { typeId: 'yellow_floor_lamp', x: 3.15, y: 0, z: 1.35, rotY: -0.5, scale: 0.98, swatchId: 'default' },
      { typeId: 'nordic_rug', x: 1.45, y: 0.01, z: 1.55, rotY: 0, scale: 0.94, swatchId: 'default' },
      { typeId: 'plaid_sofa', x: 2.15, y: 0, z: 1.98, rotY: -Math.PI / 2 - 0.12, scale: 0.94, swatchId: 'crimson' },
      { typeId: 'wood_coffee_table', x: 0.82, y: 0, z: 1.88, rotY: 0.1, scale: 0.94, swatchId: 'default' },
      { typeId: 'hanging_wreath_lamp', x: -1.35, y: 0, z: 0.85, rotY: 0.6, scale: 0.94, swatchId: 'default' }
    ]
  },
  {
    id: 'glass_winter_garden',
    name: '雪林全景玻璃花房',
    icon: '🌿',
    desc: '通透玻璃墙与玻璃顶阳光二楼，泡浴缸赏窗外漫天冬雪',
    floors: 2,
    floor1Shape: 'square_glass',
    floor2Shape: 'glass_conservatory',
    floor1WallMat: 'glass_panoramic',
    floor1FloorMat: 'carrara_marble',
    floor2WallMat: 'glass_panoramic',
    floor2FloorMat: 'herringbone_oak',
    windowStyle: 'frameless_glass',
    curtainStyle: 'sheer_white',
    lightingMood: 'snow_daylight',
    items: [
      { typeId: 'canopy_bed', x: 1.45, y: 3.85, z: -1.25, rotY: 0, scale: 0.92, swatchId: 'cream' },
      { typeId: 'telescope', x: -0.95, y: 3.85, z: -1.9, rotY: 0.4, scale: 0.95, swatchId: 'default' },
      { typeId: 'monstera_plant', x: 2.65, y: 3.85, z: 1.5, rotY: 0, scale: 0.95, swatchId: 'default' },
      { typeId: 'clawfoot_tub', x: 2.15, y: 0, z: -1.9, rotY: -0.45, scale: 0.98, swatchId: 'cream' },
      { typeId: 'cloud_sofa', x: -1.25, y: 0, z: 1.35, rotY: 0.6, scale: 0.94, swatchId: 'cream' },
      { typeId: 'marble_bistro_table', x: 0.55, y: 0, z: 1.25, rotY: 0, scale: 1.0, swatchId: 'default' },
      { typeId: 'dining_chair', x: 1.32, y: 0, z: 1.25, rotY: -Math.PI / 2, scale: 0.95, swatchId: 'cream' },
      { typeId: 'espressa_bar', x: 2.25, y: 0, z: 1.55, rotY: -Math.PI / 2, scale: 0.92, swatchId: 'iceblue' },
      { typeId: 'xmas_tree_grand', x: 0.1, y: 0, z: -2.25, rotY: 0, scale: 1.0, swatchId: 'default' },
      { typeId: 'fiddle_fig', x: -2.45, y: 0, z: -2.4, rotY: 0.4, scale: 1.0, swatchId: 'default' },
      { typeId: 'sheepskin_rug', x: 2.0, y: 0.01, z: -0.75, rotY: 0.3, scale: 1.0, swatchId: 'default' },
      { typeId: 'crystal_chandelier', x: 0.2, y: 2.85, z: -0.1, rotY: 0, scale: 1.0, swatchId: 'default' }
    ]
  },
  {
    id: 'french_cream_salon',
    name: '法式奶油双层官邸',
    icon: '🏰',
    desc: '1F长方形壁炉钢琴沙龙 + 2F八角星空观景寝殿（上下异形）',
    floors: 2,
    floor1Shape: 'rectangle',
    floor2Shape: 'octagon_tower',
    floor1WallMat: 'french_cream',
    floor1FloorMat: 'herringbone_oak',
    floor2WallMat: 'dusty_rose',
    floor2FloorMat: 'carrara_marble',
    windowStyle: 'gold_baroque',
    curtainStyle: 'crimson_velvet',
    lightingMood: 'pink_sunset',
    items: [
      { typeId: 'canopy_bed', x: 0.45, y: 3.85, z: -1.4, rotY: 0, scale: 0.92, swatchId: 'blush' },
      { typeId: 'vanity_table', x: 2.4, y: 3.85, z: -0.35, rotY: -Math.PI / 2, scale: 0.9, swatchId: 'cream' },
      { typeId: 'snow_bunny', x: -1.25, y: 3.85, z: 0.65, rotY: 0.3, scale: 1.0, swatchId: 'default' },
      { typeId: 'marble_fireplace', x: 0.25, y: 0, z: -2.55, rotY: 0, scale: 1.02, swatchId: 'cream' },
      { typeId: 'upright_piano', x: -1.95, y: 0, z: -1.95, rotY: 0.35, scale: 0.92, swatchId: 'walnut' },
      { typeId: 'persian_rug', x: 0.25, y: 0.01, z: 0.6, rotY: 0, scale: 1.0, swatchId: 'default' },
      { typeId: 'shell_loveseat', x: -1.15, y: 0, z: 0.75, rotY: 0.65, scale: 0.98, swatchId: 'blush' },
      { typeId: 'wingback_chair', x: 1.65, y: 0, z: 0.68, rotY: -0.65, scale: 0.96, swatchId: 'crimson' },
      { typeId: 'marble_bistro_table', x: 0.25, y: 0, z: 0.85, rotY: 0, scale: 1.0, swatchId: 'default' },
      { typeId: 'cake_stand', x: 0.25, y: 0.81, z: 0.85, rotY: 0, scale: 0.95, swatchId: 'blush' },
      { typeId: 'xmas_tree_grand', x: 2.75, y: 0, z: -1.85, rotY: -0.35, scale: 0.96, swatchId: 'default' },
      { typeId: 'crystal_chandelier', x: 0.25, y: 2.85, z: 0.1, rotY: 0, scale: 1.0, swatchId: 'gold' }
    ]
  },
  {
    id: 'nordic_aframe_retreat',
    name: '北欧方底三角阁楼屋',
    icon: '⛺',
    desc: '1F经典原木火炉客厅 + 2F三角形A字尖顶木屋卧室',
    floors: 2,
    floor1Shape: 'rectangle',
    floor2Shape: 'triangle_aframe',
    floor1WallMat: 'wood_slat',
    floor1FloorMat: 'dark_walnut_plank',
    floor2WallMat: 'wood_slat',
    floor2FloorMat: 'wool_carpet',
    windowStyle: 'black_iron_loft',
    curtainStyle: 'garland',
    lightingMood: 'candle_hearth',
    items: [
      { typeId: 'nordic_bed', x: 0.45, y: 3.85, z: -1.4, rotY: 0, scale: 0.9, swatchId: 'cream' },
      { typeId: 'cat_tree', x: -1.45, y: 3.85, z: -1.2, rotY: 0.35, scale: 0.9, swatchId: 'cream' },
      { typeId: 'cast_iron_stove', x: 0.2, y: 0, z: -2.25, rotY: 0, scale: 1.05, swatchId: 'default' },
      { typeId: 'rocking_chair', x: -1.35, y: 0, z: 0.65, rotY: 0.65, scale: 0.96, swatchId: 'cream' },
      { typeId: 'retro_red_fridge', x: 2.45, y: 0, z: -1.5, rotY: -0.5, scale: 0.95, swatchId: 'crimson' },
      { typeId: 'ginger_cat', x: -0.45, y: 0, z: 0.45, rotY: 0.4, scale: 1.0, swatchId: 'default' },
      { typeId: 'akari_lamp', x: 1.85, y: 0, z: 0.95, rotY: 0, scale: 1.0, swatchId: 'default' },
      { typeId: 'xmas_tree_grand', x: 1.95, y: 0, z: -2.25, rotY: 0, scale: 0.92, swatchId: 'default' },
      { typeId: 'nordic_rug', x: 0.2, y: 0.01, z: 0.75, rotY: 0, scale: 0.92, swatchId: 'default' }
    ]
  }
];

export const DECORATABLE_HOUSES = [
  { id: 'winter_roof_suite', name: '🏔️ 冬景暖意双层树屋套间（推荐）', templateId: 'winter_treehouse_ref' },
  { id: 'cozy_cabin', name: '🔥 温暖圣诞木屋主套间', floors: 2, floor1Shape: 'attic_platform', floor2Shape: 'attic_loft', floor1WallMat: 'crimson_star', floor1FloorMat: 'diamond_parquet', floor2WallMat: 'wood_slat', floor2FloorMat: 'dark_walnut_plank', windowStyle: 'french_wood', curtainStyle: 'garland', lightingMood: 'warm_twilight', templateId: 'winter_treehouse_ref' },
  { id: 'gingerbread_house', name: '🍪 姜饼屋甜梦套房', floors: 2, floor1Shape: 'rectangle', floor2Shape: 'terrace_balcony', floor1WallMat: 'dusty_rose', floor1FloorMat: 'vintage_mosaic', floor2WallMat: 'vintage_floral', floor2FloorMat: 'herringbone_oak', windowStyle: 'french_wood', curtainStyle: 'garland', lightingMood: 'pink_sunset', templateId: 'french_cream_salon' },
  { id: 'grand_budapest', name: '🏨 布达佩斯大饭店总统套房', floors: 2, floor1Shape: 'rectangle', floor2Shape: 'octagon_tower', floor1WallMat: 'dusty_rose', floor1FloorMat: 'checkerboard', floor2WallMat: 'french_cream', floor2FloorMat: 'carrara_marble', windowStyle: 'gold_baroque', curtainStyle: 'crimson_velvet', lightingMood: 'pink_sunset', templateId: 'french_cream_salon' },
  { id: 'blue_chateau', name: '🏰 法式粉蓝顶巴洛克公馆', floors: 2, floor1Shape: 'octagon', floor2Shape: 'octagon_tower', floor1WallMat: 'french_cream', floor1FloorMat: 'carrara_marble', floor2WallMat: 'starry_navy', floor2FloorMat: 'herringbone_oak', windowStyle: 'gold_baroque', curtainStyle: 'crimson_velvet', lightingMood: 'aurora_night', templateId: 'french_cream_salon' },
  { id: 'aframe_chalet', name: '⛺ 玻璃三角 A 字圣诞木屋', floors: 2, floor1Shape: 'rectangle', floor2Shape: 'triangle_aframe', floor1WallMat: 'wood_slat', floor1FloorMat: 'dark_walnut_plank', floor2WallMat: 'glass_panoramic', floor2FloorMat: 'wool_carpet', windowStyle: 'black_iron_loft', curtainStyle: 'garland', lightingMood: 'candle_hearth', templateId: 'nordic_aframe_retreat' },
  { id: 'glasshouse_cafe', name: '🌿 森林玻璃花房咖啡屋', floors: 2, floor1Shape: 'square_glass', floor2Shape: 'glass_conservatory', floor1WallMat: 'glass_panoramic', floor1FloorMat: 'herringbone_oak', floor2WallMat: 'glass_panoramic', floor2FloorMat: 'carrara_marble', windowStyle: 'frameless_glass', curtainStyle: 'sheer_white', lightingMood: 'snow_daylight', templateId: 'glass_winter_garden' },
  { id: 'snowdrop_gothic', name: '⛪ 雪落哥特白砖尖塔小屋', floors: 2, floor1Shape: 'octagon', floor2Shape: 'triangle_aframe', floor1WallMat: 'cloud_terrazzo', floor1FloorMat: 'carrara_marble', floor2WallMat: 'crimson_star', floor2FloorMat: 'dark_walnut_plank', windowStyle: 'arched_cathedral', curtainStyle: 'forest_velvet', lightingMood: 'aurora_night', templateId: 'french_cream_salon' },
  { id: 'autumn_porch', name: '🍂 暖秋柿子树门廊小屋', floors: 2, floor1Shape: 'l_shape', floor2Shape: 'terrace_balcony', floor1WallMat: 'warm_brick', floor1FloorMat: 'warm_terracotta', floor2WallMat: 'wood_slat', floor2FloorMat: 'diamond_parquet', windowStyle: 'french_wood', curtainStyle: 'garland', lightingMood: 'warm_twilight', templateId: 'winter_treehouse_ref' },
  { id: 'french_pergola', name: '🌸 法式木格花架露台公馆', floors: 1, floor1Shape: 'square_glass', floor2Shape: 'terrace_balcony', floor1WallMat: 'vintage_floral', floor1FloorMat: 'herringbone_oak', floor2WallMat: 'vintage_floral', floor2FloorMat: 'herringbone_oak', windowStyle: 'french_wood', curtainStyle: 'sheer_white', lightingMood: 'pink_sunset', templateId: 'glass_winter_garden' },
  { id: 'magic_coffee', name: '☕ 复古深木魔法咖啡馆', floors: 2, floor1Shape: 'l_shape', floor2Shape: 'attic_loft', floor1WallMat: 'dark_walnut', floor1FloorMat: 'dark_walnut_plank', floor2WallMat: 'forest_wainscot', floor2FloorMat: 'diamond_parquet', windowStyle: 'black_iron_loft', curtainStyle: 'forest_velvet', lightingMood: 'candle_hearth', templateId: 'nordic_aframe_retreat' },
  { id: 'flower_truck', name: '💐 蓝白露台花艺咖啡屋', floors: 1, floor1Shape: 'square_glass', floor2Shape: 'glass_conservatory', floor1WallMat: 'sage_stripe', floor1FloorMat: 'vintage_mosaic', floor2WallMat: 'glass_panoramic', floor2FloorMat: 'herringbone_oak', windowStyle: 'frameless_glass', curtainStyle: 'sheer_white', lightingMood: 'snow_daylight', templateId: 'glass_winter_garden' },
  { id: 'madam_malkins', name: '👗 摩金夫人魔法裁缝屋', floors: 2, floor1Shape: 'octagon', floor2Shape: 'rectangle_suite', floor1WallMat: 'forest_wainscot', floor1FloorMat: 'dark_walnut_plank', floor2WallMat: 'starry_navy', floor2FloorMat: 'wool_carpet', windowStyle: 'rose_stained', curtainStyle: 'forest_velvet', lightingMood: 'aurora_night', templateId: 'french_cream_salon' },
  { id: 'owl_emporium', name: '🦉 咿啦猫头鹰邮递阁', floors: 2, floor1Shape: 'attic_platform', floor2Shape: 'octagon_tower', floor1WallMat: 'dark_walnut', floor1FloorMat: 'diamond_parquet', floor2WallMat: 'crimson_star', floor2FloorMat: 'dark_walnut_plank', windowStyle: 'arched_cathedral', curtainStyle: 'crimson_velvet', lightingMood: 'warm_twilight', templateId: 'winter_treehouse_ref' },
  { id: 'magical_menagerie', name: '🐾 神奇动物森林小屋', floors: 1, floor1Shape: 'triangle_aframe', floor2Shape: 'triangle_aframe', floor1WallMat: 'forest_wainscot', floor1FloorMat: 'herringbone_oak', floor2WallMat: 'wood_slat', floor2FloorMat: 'wool_carpet', windowStyle: 'shoji_wood', curtainStyle: 'garland', lightingMood: 'snow_daylight', templateId: 'nordic_aframe_retreat' },
  { id: 'glass_rotunda', name: '🤍 白色玻璃穹顶花园厅', floors: 2, floor1Shape: 'octagon', floor2Shape: 'glass_conservatory', floor1WallMat: 'glass_panoramic', floor1FloorMat: 'carrara_marble', floor2WallMat: 'glass_panoramic', floor2FloorMat: 'carrara_marble', windowStyle: 'frameless_glass', curtainStyle: 'sheer_white', lightingMood: 'snow_daylight', templateId: 'glass_winter_garden' },
  { id: 'bookshop_loft', name: '📚 梦想书店顶层阅览室', floors: 2, floor1Shape: 'l_shape', floor2Shape: 'attic_loft', floor1WallMat: 'dark_walnut', floor1FloorMat: 'herringbone_oak', floor2WallMat: 'wood_slat', floor2FloorMat: 'diamond_parquet', windowStyle: 'french_wood', curtainStyle: 'crimson_velvet', lightingMood: 'candle_hearth', templateId: 'winter_treehouse_ref' },
  { id: 'bakery_loft', name: '🥐 巴黎烘焙坊楼上香颂阁', floors: 2, floor1Shape: 'rectangle', floor2Shape: 'terrace_balcony', floor1WallMat: 'french_cream', floor1FloorMat: 'checkerboard', floor2WallMat: 'vintage_floral', floor2FloorMat: 'herringbone_oak', windowStyle: 'french_wood', curtainStyle: 'sheer_white', lightingMood: 'pink_sunset', templateId: 'french_cream_salon' },
  { id: 'clock_tower_suite', name: '🕰️ 慕尼黑钟楼星空观景台', floors: 2, floor1Shape: 'octagon', floor2Shape: 'glass_conservatory', floor1WallMat: 'starry_navy', floor1FloorMat: 'ice_glass_floor', floor2WallMat: 'glass_panoramic', floor2FloorMat: 'ice_glass_floor', windowStyle: 'frosted_snow', curtainStyle: 'none', lightingMood: 'aurora_night', templateId: 'glass_winter_garden' },
  { id: 'seaside_villa', name: '🌊 山后观海雪林玻璃墅', floors: 2, floor1Shape: 'square_glass', floor2Shape: 'terrace_balcony', floor1WallMat: 'glass_panoramic', floor1FloorMat: 'cream_microcement', floor2WallMat: 'glass_panoramic', floor2FloorMat: 'herringbone_oak', windowStyle: 'frameless_glass', curtainStyle: 'sheer_white', lightingMood: 'aurora_night', templateId: 'glass_winter_garden' }
];
