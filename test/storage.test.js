import { test } from "node:test";
import assert from "node:assert/strict";
import { setupLocalStorage } from "./helpers.js";
import { defaultSave, loadSave, persistSave, resetSave, clearSave } from "../js/core/storage.js";

setupLocalStorage();

test("默认存档结构完整", () => {
  const s = defaultSave();
  assert.equal(s.version, 1);
  assert.equal(s.currentLevelId, null);
  assert.deepEqual(s.completed, {});
  assert.equal(s.xp, 0);
  assert.deepEqual(s.badges, []);
});

test("存档写入与读取往返一致", () => {
  const s = defaultSave();
  s.xp = 45;
  s.currentLevelId = "js-2-1";
  s.completed["js-1-1"] = { stars: 3, xp: 15, tries: 2, usedSolution: false };
  s.badges = ["first-blood"];
  assert.ok(persistSave(s));
  const loaded = loadSave();
  assert.equal(loaded.xp, 45);
  assert.equal(loaded.currentLevelId, "js-2-1");
  assert.deepEqual(loaded.completed["js-1-1"], { stars: 3, xp: 15, tries: 2, usedSolution: false });
  assert.deepEqual(loaded.badges, ["first-blood"]);
});

test("损坏存档自动重置", () => {
  localStorage.setItem("codegame.save.v1", "{这不是合法JSON!!!");
  const s = loadSave();
  assert.equal(s.xp, 0);
  assert.deepEqual(s.completed, {});
  // 重置后应已写回合法存档
  const raw = localStorage.getItem("codegame.save.v1");
  assert.ok(raw && JSON.parse(raw).version === 1);
});

test("版本不兼容存档自动重置", () => {
  localStorage.setItem("codegame.save.v1", JSON.stringify({ version: 999, xp: 999 }));
  const s = loadSave();
  assert.equal(s.xp, 0);
});

test("结构缺失字段被兜底补齐", () => {
  localStorage.setItem("codegame.save.v1", JSON.stringify({ version: 1, xp: 10 }));
  const s = loadSave();
  assert.deepEqual(s.completed, {});
  assert.deepEqual(s.badges, []);
  assert.equal(s.xp, 10);
});

test("clearSave 清空存档", () => {
  const s = defaultSave();
  s.xp = 88;
  persistSave(s);
  const cleared = clearSave();
  assert.equal(cleared.xp, 0);
  assert.equal(localStorage.getItem("codegame.save.v1"), null);
});

test("resetSave 返回全新存档", () => {
  const s = resetSave("测试重置");
  assert.equal(s.xp, 0);
  assert.equal(s.version, 1);
});
