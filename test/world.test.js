import { test } from "node:test";
import assert from "node:assert/strict";
import { TileMap, TILE } from "../js/game/tilemap.js";
import { SPRITES, PIXEL_COLORS } from "../js/game/sprites.js";

test("TileMap 瓦片查询与碰撞检测", () => {
  const map = new TileMap([
    "#....",
    ".....",
    "~~~~~",
  ]);
  assert.equal(map.width, 5);
  assert.equal(map.height, 3);
  assert.equal(map.tileAt(0, 0), "#");
  assert.equal(map.isSolid(0, 0), true, "墙不可通行");
  assert.equal(map.isSolid(1, 0), false, "草地可通行");
  assert.equal(map.isSolid(-1, 0), true, "地图外视为墙");
  assert.equal(map.isSolid(5, 0), true, "地图外视为墙");

  // 矩形碰撞（TILE=16）
  assert.equal(map.collideRect(0, 0, 16, 16), true, "碰到墙");
  assert.equal(map.collideRect(16, 0, 16, 16), false, "草地无碰撞");
  assert.equal(map.collideRect(0, 32, 16, 16), true, "碰到水");
  assert.equal(map.collideRect(48, 16, 16, 16), false, "右下角草地");
});

test("TileMap 像素→瓦片坐标换算", () => {
  const map = new TileMap(["#...."]);
  assert.deepEqual(map.pxToTile(0, 0), [0, 0]);
  assert.deepEqual(map.pxToTile(15, 0), [0, 0]);
  assert.deepEqual(map.pxToTile(16, 0), [1, 0]);
});

test("精灵矩阵每行等宽且字符均合法", () => {
  for (const [name, def] of Object.entries(SPRITES)) {
    const w = def.rows[0].length;
    for (const row of def.rows) {
      assert.equal(row.length, w, `${name} 存在不等宽行`);
      for (const ch of row) {
        if (ch === "." || ch === " ") continue;
        assert.ok(PIXEL_COLORS[ch], `${name} 出现未定义字符 "${ch}"`);
      }
    }
  }
});

test("必需精灵均已定义", () => {
  for (const n of ["hero-down", "elder", "master", "spirit", "portal", "barrier", "stele", "scroll", "furnace", "star", "sword"]) {
    assert.ok(SPRITES[n], `缺少精灵 ${n}`);
  }
});
