// ============ game/sprites.js · 程序化像素精灵库 ============
// 所有精灵用「字符像素矩阵」定义，运行时渲染为离屏 canvas，零图片资源。
// 字符映射到调色板：'.' 表示透明，其余字符见 PIXEL_COLORS。

export const PIXEL_COLORS = {
  h: "#1f1c17", // 墨发
  s: "#e8d9c0", // 宣纸肤色
  e: "#1f1c17", // 墨眼
  r: "#5b7a6b", // 黛青衣
  R: "#435c50", // 深黛青
  g: "#b5894f", // 赭石金
  d: "#2a2620", // 墨色裤
  w: "#efe8d8", // 宣纸白
  b: "#9a8f7d", // 淡墨石板
  B: "#7a7060", // 深石板
  t: "#8a6f50", // 赭木
  T: "#6b5538", // 深木
  p: "#6fa89a", // 灵玉青
  P: "#4a7a6e", // 深灵玉
  x: "#a8322a", // 朱砂
  X: "#7a241c", // 深朱砂
  o: "#b5894f", // 赭金
  y: "#d4a94f", // 亮金
  k: "#1a1712", // 纯墨
};

// 像素矩阵 → 离屏 canvas（放大 scale 倍）
export function makeSprite(rows, scale = 1) {
  const h = rows.length;
  const w = Math.max(...rows.map(r => r.length));
  const cv = document.createElement("canvas");
  cv.width = w * scale;
  cv.height = h * scale;
  const ctx = cv.getContext("2d");
  for (let y = 0; y < h; y++) {
    const row = rows[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === "." || ch === " ") continue;
      const color = PIXEL_COLORS[ch];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(x * scale, y * scale, scale, scale);
    }
  }
  return cv;
}

// 预生成的精灵画布（按需缓存）
const cache = new Map();
export function sprite(name) {
  if (cache.has(name)) return cache.get(name);
  const def = SPRITES[name];
  if (!def) return null;
  const cv = makeSprite(def.rows, def.scale || 1);
  cache.set(name, cv);
  return cv;
}

// 绘制精灵到目标 ctx（支持水平翻转）
export function drawSprite(ctx, name, x, y, opts = {}) {
  const cv = sprite(name);
  if (!cv) return;
  const { scale = 1, flip = false, alpha = 1 } = opts;
  ctx.save();
  ctx.globalAlpha = alpha;
  if (flip) {
    ctx.translate(x + cv.width * scale, y);
    ctx.scale(-1, 1);
    ctx.drawImage(cv, 0, 0, cv.width * scale, cv.height * scale);
  } else {
    ctx.drawImage(cv, x, y, cv.width * scale, cv.height * scale);
  }
  ctx.restore();
}

// ============ 精灵定义 ============
// 主角剑修（面朝下）；其它朝向用 flip/换色近似
const HERO_DOWN = {
  scale: 2,
  rows: [
    "....hhhh....",
    "...hhhhhh...",
    "...hhhhhh...",
    "...ssssss...",
    "..ssessess..",
    "...ssssss...",
    "....ssss....",
    "...rrrrrr...",
    "..rrrrrrrr..",
    "..rrrrrrrr..",
    ".rrrgrrgrrr.",
    ".rrr....rrr.",
    "..dd....dd..",
    "..dd....dd..",
  ],
};

const ELDER = { // 长老（白发、长袍）
  scale: 2,
  rows: [
    "....wwww....",
    "...wwwwww...",
    "...wwwwww...",
    "...ssssss...",
    "..ssessess..",
    "...ssssss...",
    "....ssss....",
    "...BBBBBB...",
    "..BBBBBBBB..",
    ".BBBBBBBBBB.",
    ".BBB....BBB.",
    "..BB....BB..",
    "..BB....BB..",
  ],
};

const MASTER = { // 掌门（金冠）
  scale: 2,
  rows: [
    "....oooo....",
    "...oyyyyo...",
    "...hhhhhh...",
    "...ssssss...",
    "..ssessess..",
    "...ssssss...",
    "....ssss....",
    "...rrrrrr...",
    "..rrrrrrrr..",
    ".rrrrrrrrrr.",
    ".rrr....rrr.",
    "..dd....dd..",
    "..dd....dd..",
  ],
};

const SPIRIT = { // 阵灵（灵玉青、发光）
  scale: 2,
  rows: [
    "............",
    "....pppp....",
    "...pppppp...",
    "...pppppp...",
    "...pPPPPp...",
    "...pppppp...",
    "....pppp....",
    ".....pp.....",
    "....pppp....",
    ".....pp.....",
    "......p.....",
  ],
};

const PORTAL = { // 传送阵（圆形法阵）
  scale: 2,
  rows: [
    "................",
    ".....oooooo.....",
    "...ooyyyyyyoo...",
    "..oyyppppppyyoo.",
    ".oyppppppppppyo.",
    ".oyppppppppppyo.",
    ".oyppppppppppyo.",
    ".oyppppppppppyo.",
    ".oyppppppppppyo.",
    ".oyppppppppppyo.",
    "..oyyppppppyyoo.",
    "...ooyyyyyyoo...",
    ".....oooooo.....",
    "................",
  ],
};

const BARRIER = { // 结界（暗色屏障）
  scale: 2,
  rows: [
    "................",
    "....xxxxxxxx....",
    "..xxpxxxxxxpxx..",
    ".xxpxxxxxxxxpxx.",
    ".xpxxxxxxxxxxpx.",
    ".xpxxxxxxxxxxpx.",
    ".xpxxxxxxxxxxpx.",
    ".xpxxxxxxxxxxpx.",
    ".xxpxxxxxxxxpxx.",
    "..xxpxxxxxxpxx..",
    "....xxxxxxxx....",
    "................",
  ],
};

const STELE = { // 石碑（关卡入口）
  scale: 2,
  rows: [
    "....bbbbbb....",
    "....bbbbbb....",
    "....bbbbbb....",
    "....bbbbbb....",
    "....bbbbbb....",
    "...bbbbbbbb...",
    "..bbbbbbbbbb..",
    "..bbbbbbbbbb..",
    "...bbbbbbbb...",
    "....bbbbbb....",
  ],
};

const SCROLL = { // 卷轴
  scale: 2,
  rows: [
    "....oooooo....",
    "....oyyyyyo...",
    "....oyyyyyo...",
    "....oyyyyyo...",
    "....oyyyyyo...",
    "....oooooo....",
  ],
};

const FURNACE = { // 炼器炉
  scale: 2,
  rows: [
    "....tttttt....",
    "..tttttttttt..",
    ".tttttttttttt.",
    ".tttttttttttt.",
    ".tTttttttttTt.",
    ".tttttttttttt.",
    "..txxxxxxxxxx.",
    "...txxxxxxxxx.",
    "....xxxxxxxx..",
    "......xxxx....",
  ],
};

const STAR = { // 星辰
  scale: 2,
  rows: [
    "......yy......",
    "......yy......",
    "..yyyyyyyyyy..",
    "..yyyyyyyyyy..",
    "......yy......",
    "......yy......",
  ],
};

const SWORD = { // 飞剑
  scale: 2,
  rows: [
    "........oo....",
    ".......oo.....",
    "......oo......",
    ".....oo.......",
    "....oo........",
    "...oo.........",
    "..oo..........",
    ".oo...........",
  ],
};

export const SPRITES = {
  "hero-down": HERO_DOWN,
  "elder": ELDER,
  "master": MASTER,
  "spirit": SPIRIT,
  "portal": PORTAL,
  "barrier": BARRIER,
  "stele": STELE,
  "scroll": SCROLL,
  "furnace": FURNACE,
  "star": STAR,
  "sword": SWORD,
};
