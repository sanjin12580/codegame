// ============ game/world.js · 宗门世界（场景/NPC/关卡入口/交互） ============
import { TileMap, TILE } from "./tilemap.js";
import { drawSprite } from "./sprites.js";
import { ParticleSystem } from "./fx.js";

// 宗门地图（40×24 瓦片）：外围围墙，中间为可探索的广场
const MAP_ROWS = [
  "########################################",
  "#......................................#",
  "#..~~~.................................#",
  "#..~~~.................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "#......................................#",
  "########################################",
];

export class World {
  constructor({ chapters, onEnterChapter, onDialog }) {
    this.map = new TileMap(MAP_ROWS);
    this.fx = new ParticleSystem();
    this.onEnterChapter = onEnterChapter;
    this.onDialog = onDialog; // (lines) => void；对话交给上层（Vue）渲染
    this._dialogActive = false;
    this.chapters = chapters; // [{lang, chapter, x, y, sprite}]
    this.npcs = [];
    this.player = { x: 20 * TILE, y: 13 * TILE, w: 12, h: 12, dir: "down", moving: false };
    this._buildNpcs();
    this._animT = 0;
    this._restorePosition();
  }

  get dialogActive() { return this._dialogActive; }
  endDialog() { this._dialogActive = false; }

  _restorePosition() {
    try {
      const raw = localStorage.getItem("codegame.world.v1");
      if (!raw) return;
      const p = JSON.parse(raw);
      if (p && Number.isFinite(p.x) && Number.isFinite(p.y)) {
        this.player.x = p.x;
        this.player.y = p.y;
      }
    } catch { /* 忽略损坏的世界存档 */ }
  }

  _savePosition() {
    try {
      localStorage.setItem("codegame.world.v1", JSON.stringify({ x: this.player.x, y: this.player.y }));
    } catch { /* 忽略 */ }
  }

  _buildNpcs() {
    this.npcs = [
      {
        name: "掌门", x: 20 * TILE, y: 9 * TILE, sprite: "master", w: 14, h: 14,
        lines: [
          { speaker: "掌门", sprite: "master", text: "少年，魔障污染了天地灵气。你须修习三门功法，方能拯救苍生。" },
          { speaker: "掌门", sprite: "master", text: "剑阁修 JavaScript，灵田修 Python，剑冢修 Java。走向石碑、法阵或卷轴，按 E 即可参悟。" },
        ],
      },
      {
        name: "剑阁长老", x: 10 * TILE, y: 15 * TILE, sprite: "elder", w: 14, h: 14,
        lines: [
          { speaker: "剑阁长老", sprite: "elder", text: "剑阁（JavaScript）是入门最快的功法。先练输出与变量，再破结界、催动大阵。" },
        ],
      },
      {
        name: "灵田长老", x: 30 * TILE, y: 17 * TILE, sprite: "elder", w: 14, h: 14,
        lines: [
          { speaker: "灵田长老", sprite: "elder", text: "灵田（Python）语法如诗，最适合炼丹布阵。print、列表、字典，皆是仙家手段。" },
        ],
      },
      {
        name: "阵灵", x: 21 * TILE, y: 5 * TILE, sprite: "spirit", w: 14, h: 14,
        lines: [
          { speaker: "阵灵", sprite: "spirit", text: "剑冢（Java）最为严谨，需写类与方法。掌握它，方能铸造镇世神兵。" },
        ],
      },
    ];
  }

  // ---------- 更新（移动 + 碰撞） ----------
  update(dt, input) {
    const p = this.player;
    let dx = 0, dy = 0;
    if (input.left) dx -= 1;
    if (input.right) dx += 1;
    if (input.up) dy -= 1;
    if (input.down) dy += 1;
    p.moving = dx !== 0 || dy !== 0;
    if (dx) p.dir = dx < 0 ? "left" : "right";
    if (dy) p.dir = dy < 0 ? "up" : "down";
    if (!p.moving) { this._animT += dt; return; }

    const speed = 95; // 像素/秒
    if (dx && dy) { dx *= 0.707; dy *= 0.707; } // 斜向归一化
    p.x += dx * speed * dt;
    if (this.map.collideRect(p.x, p.y, p.w, p.h)) p.x -= dx * speed * dt;
    p.y += dy * speed * dt;
    if (this.map.collideRect(p.x, p.y, p.w, p.h)) p.y -= dy * speed * dt;
    this._animT += dt;
  }

  // ---------- 交互 ----------
  tryInteract() {
    if (this._dialogActive) return; // 对话中：推进由上层处理
    const p = this.player;
    const cx = p.x + p.w / 2, cy = p.y + p.h / 2;
    // 找最近的可交互对象（NPC / 关卡入口）
    let best = null, bestD = Infinity;
    for (const n of this.npcs) {
      const d = this._dist(cx, cy, n.x + n.w / 2, n.y + n.h / 2);
      if (d < bestD) { bestD = d; best = { kind: "npc", obj: n }; }
    }
    for (const c of this.chapters) {
      const d = this._dist(cx, cy, c.x, c.y);
      if (d < bestD) { bestD = d; best = { kind: "chapter", obj: c }; }
    }
    if (!best || bestD > 36) return;

    if (best.kind === "npc") {
      this._dialogActive = true;
      this.fx.burst(best.obj.x, best.obj.y, { color: "#5ad1a0", count: 6 });
      if (this.onDialog) this.onDialog(best.obj.lines);
    } else {
      this.fx.burst(best.obj.x, best.obj.y, { color: "#d4af37", count: 10 });
      const c = best.obj;
      this._savePosition();
      setTimeout(() => this.onEnterChapter(c.lang, c.chapter), 250);
    }
  }

  _dist(x1, y1, x2, y2) {
    return Math.hypot(x1 - x2, y1 - y2);
  }

  // ---------- 渲染 ----------
  render(ctx, cam) {
    this.map.render(ctx, cam);

    // 关卡入口物件
    for (const c of this.chapters) {
      const bob = Math.round(Math.sin(this._animT * 3 + c.x) * 2);
      drawSprite(ctx, c.sprite, c.x - cam.x, c.y - cam.y + bob, { scale: 1 });
    }

    // NPC
    for (const n of this.npcs) {
      drawSprite(ctx, n.sprite, n.x - cam.x, n.y - cam.y, { scale: 1 });
    }

    // 玩家（sprite 已预放大 2 倍，这里 scale 1；脚底对齐 hitbox 底部）
    const p = this.player;
    const bob = p.moving ? Math.round(Math.sin(this._animT * 12)) : 0;
    drawSprite(ctx, "hero-down", p.x - cam.x - 8, p.y - cam.y - 12 + bob, { scale: 1 });

    this.fx.render(ctx, cam);
  }
}
