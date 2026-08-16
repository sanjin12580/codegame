// ============ game/tilemap.js · 瓦片地图 + 碰撞 ============

export const TILE = 16; // 瓦片边长（逻辑像素）

// 瓦片类型 → 字符；可通行性（水墨国风配色：墨墙/宣纸地/黛青树/朱砂门）
export const TILE_TYPES = {
  "#": { name: "wall",  solid: true,  color: "#2a251f" },
  ".": { name: "grass", solid: false, color: "#d8d0bd" },
  ",": { name: "path",  solid: false, color: "#bfb5a0" },
  "~": { name: "water", solid: true,  color: "#a8c0b8" },
  "T": { name: "tree",  solid: true,  color: "#5b7a6b" },
  "D": { name: "door",  solid: false, color: "#a8322a" },
};

const tileCache = new Map();

// 生成瓦片画布（纯色 + 简单纹理）
function makeTile(ch) {
  if (tileCache.has(ch)) return tileCache.get(ch);
  const def = TILE_TYPES[ch] || TILE_TYPES["."];
  const cv = document.createElement("canvas");
  cv.width = cv.height = TILE;
  const ctx = cv.getContext("2d");
  ctx.fillStyle = def.color;
  ctx.fillRect(0, 0, TILE, TILE);
  // 简单纹理：边缘暗线
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.fillRect(0, 0, TILE, 1);
  ctx.fillRect(0, 0, 1, TILE);
  if (ch === "T") { // 树冠高光
    ctx.fillStyle = "rgba(90,209,160,0.25)";
    ctx.fillRect(3, 3, 6, 6);
  }
  if (ch === "D") { // 门金光
    ctx.fillStyle = "rgba(255,240,180,0.6)";
    ctx.fillRect(4, 4, 8, 8);
  }
  if (ch === "~") { // 水波纹
    ctx.fillStyle = "rgba(120,180,220,0.4)";
    ctx.fillRect(2, 6, 12, 2);
    ctx.fillRect(4, 10, 8, 2);
  }
  tileCache.set(ch, cv);
  return cv;
}

export class TileMap {
  constructor(rows) {
    this.rows = rows.map(r => r.split(""));
    this.height = this.rows.length;
    this.width = Math.max(...this.rows.map(r => r.length));
    // 补齐不等长行
    for (const r of this.rows) while (r.length < this.width) r.push("#");
  }

  tileAt(tx, ty) {
    if (ty < 0 || ty >= this.height || tx < 0 || tx >= this.width) return "#";
    return this.rows[ty][tx];
  }

  isSolid(tx, ty) {
    const def = TILE_TYPES[this.tileAt(tx, ty)];
    return def ? def.solid : true;
  }

  // 像素坐标 → 瓦片坐标
  pxToTile(px, py) {
    return [Math.floor(px / TILE), Math.floor(py / TILE)];
  }

  // 矩形是否与固体瓦片碰撞
  collideRect(x, y, w, h) {
    const [x0, y0] = this.pxToTile(x, y);
    const [x1, y1] = this.pxToTile(x + w - 1, y + h - 1);
    for (let ty = y0; ty <= y1; ty++) {
      for (let tx = x0; tx <= x1; tx++) {
        if (this.isSolid(tx, ty)) return true;
      }
    }
    return false;
  }

  render(ctx, cam) {
    const [x0, y0] = this.pxToTile(cam.x, cam.y);
    const [x1, y1] = this.pxToTile(cam.x + cam.w, cam.y + cam.h);
    for (let ty = Math.max(0, y0); ty <= Math.min(this.height - 1, y1); ty++) {
      for (let tx = Math.max(0, x0); tx <= Math.min(this.width - 1, x1); tx++) {
        const ch = this.rows[ty][tx];
        const cv = makeTile(ch);
        ctx.drawImage(cv, tx * TILE - cam.x, ty * TILE - cam.y);
      }
    }
  }
}
