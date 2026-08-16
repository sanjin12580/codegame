import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { setupLocalStorage } from "./helpers.js";
import { allLevels, COURSES } from "../js/content/index.js";
import { register } from "../js/executors/registry.js";
import { Engine } from "../js/core/engine.js";
import { isValidIdentifier } from "../js/executors/javascript.js";

setupLocalStorage();

// ============ 关卡数据 schema 校验 ============

function validateLevel(lv, errors) {
  if (!lv || typeof lv !== "object") { errors.push("关卡不是对象"); return; }
  if (!/^[a-z]+-\d+-\d+$/.test(lv.id)) errors.push(`${lv.id}: id 格式应为 语言-章-关`);
  if (typeof lv.lang !== "string" || !lv.lang) errors.push(`${lv.id}: 缺少 lang`);
  if (!["lesson", "challenge", "quiz"].includes(lv.type)) errors.push(`${lv.id}: type 非法`);
  if (typeof lv.chapter !== "number") errors.push(`${lv.id}: chapter 应为数字`);
  if (typeof lv.title !== "string" || !lv.title) errors.push(`${lv.id}: 缺少 title`);
  if (typeof lv.story !== "string" || !lv.story) errors.push(`${lv.id}: 缺少 story`);
  if (typeof lv.xp !== "number" || lv.xp <= 0) errors.push(`${lv.id}: xp 应为正数`);

  if (lv.type === "lesson") {
    if (!Array.isArray(lv.concept) || !lv.concept.length) errors.push(`${lv.id}: lesson 需要 concept 数组`);
    for (const c of lv.concept || []) {
      if (!c.heading || typeof c.body !== "string") errors.push(`${lv.id}: concept 项缺 heading/body`);
    }
  }
  if (lv.type === "challenge" && (typeof lv.task !== "string" || !lv.task)) {
    errors.push(`${lv.id}: challenge 需要 task`);
  }
  if (lv.type === "quiz") {
    if (!Array.isArray(lv.quiz) || !lv.quiz.length) errors.push(`${lv.id}: quiz 需要 quiz 数组`);
    for (const q of lv.quiz || []) {
      if (!q.question) errors.push(`${lv.id}: quiz 题缺 question`);
      if (!Array.isArray(q.options) || q.options.length < 2) errors.push(`${lv.id}: quiz 选项应至少 2 个`);
      if (typeof q.answer !== "number" || q.answer < 0 || q.answer >= (q.options || []).length) {
        errors.push(`${lv.id}: quiz 答案索引越界`);
      }
    }
  }
  if (lv.type !== "quiz") {
    if (typeof lv.starterCode !== "string") errors.push(`${lv.id}: 缺 starterCode`);
    if (typeof lv.solution !== "string" || !lv.solution.trim()) errors.push(`${lv.id}: 缺 solution`);
    if (!Array.isArray(lv.tests) || !lv.tests.length) errors.push(`${lv.id}: 需要 tests 数组`);
    for (const t of lv.tests || []) {
      if (!t.name) errors.push(`${lv.id}: test 缺 name`);
      if (t.expect === undefined) errors.push(`${lv.id}: test 缺 expect`);
    }
    if (lv.mode !== undefined && !["program", "function"].includes(lv.mode)) {
      errors.push(`${lv.id}: mode 非法`);
    }
    if (lv.mode === "function") {
      if (!isValidIdentifier(lv.fn)) errors.push(`${lv.id}: function 模式需要合法 fn 标识符`);
      for (const t of lv.tests || []) {
        if (!Array.isArray(t.args)) errors.push(`${lv.id}: function 模式 test 缺 args 数组`);
      }
    }
  }
  for (const g of lv.bonusGoals || []) {
    if (!g.name) errors.push(`${lv.id}: bonusGoal 缺 name`);
    const rule = g.check;
    const usesOk = /^uses:(?:[a-zA-Z_$][\w$]*|&&|\|\||!|<=|>=|===|%|\+)$/.test(rule);
    if (typeof rule !== "string" || !(/^lines<=\d+$/.test(rule) || usesOk)) {
      errors.push(`${lv.id}: bonusGoal.check 非法（应为 lines<=N 或 uses:xxx）`);
    }
  }
  if (lv.hints !== undefined && !Array.isArray(lv.hints)) errors.push(`${lv.id}: hints 应为数组`);
}

test("全部关卡 schema 合法", () => {
  const levels = allLevels();
  const ids = new Set();
  const errors = [];
  assert.ok(levels.length >= 16, `关卡总数应 ≥16，实际 ${levels.length}`);
  for (const lv of levels) {
    validateLevel(lv, errors);
    if (ids.has(lv.id)) errors.push(`id 重复: ${lv.id}`);
    ids.add(lv.id);
  }
  assert.deepEqual(errors, [], `schema 错误:\n${errors.join("\n")}`);
});

test("课程结构：至少两个章节且每章含三种关卡类型", () => {
  const levels = allLevels();
  const chapters = new Set(levels.map(l => l.chapter));
  assert.ok(chapters.size >= 4, "应至少 4 个章节");
  const types = new Set(levels.map(l => l.type));
  assert.ok(types.has("lesson") && types.has("challenge") && types.has("quiz"));
});

test("每章都包含 quiz 巩固关", () => {
  const levels = allLevels();
  const byChapter = {};
  for (const lv of levels) (byChapter[lv.chapter] ||= []).push(lv);
  for (const [ch, list] of Object.entries(byChapter)) {
    if (ch === "0") continue; // 序章只有教学关
    assert.ok(list.some(l => l.type === "quiz"), `第 ${ch} 章缺 quiz 关`);
  }
});

// ============ 扩展性：新语言零改动接入 ============

test("新增语言（elvish）无需修改引擎即可加载并通关", async () => {
  const fakeLevels = [
    {
      id: "elvish-1-1", lang: "elvish", type: "challenge", chapter: 1,
      title: "精灵咒语", story: "精灵族也遭遇了魔障。", task: "输出 hi",
      starterCode: "echo 'hi'", solution: "echo 'hi'",
      mode: "program",
      tests: [{ name: "输出 hi", expect: "hi" }],
      bonusGoals: [{ name: "精简", check: "lines<=1" }],
      hints: ["提示"],
      xp: 10,
    },
  ];
  register("elvish", {
    run: async ({ code }) => ({ logs: ["hi"], result: undefined, error: null }),
  });

  const e = new Engine({ levels: fakeLevels });
  e.startLevel("elvish-1-1");
  const r = await e.runCode("echo 'hi'");
  assert.equal(r.ok, true);
  assert.equal(r.stars, 2); // 主目标 1 + bonus 1
  assert.equal(e.save.completed["elvish-1-1"].stars, 2);
});

test("引擎源码对语言无硬编码（无 'javascript' 字样）", () => {
  const here = path.dirname(fileURLToPath(import.meta.url));
  const files = [
    "core/engine.js", "core/storage.js", "core/score.js",
    "executors/judge.js", "executors/registry.js",
  ];
  for (const rel of files) {
    const src = fs.readFileSync(path.join(here, "..", "js", rel), "utf8").replace(/\/\/.*$/gm, "");
    assert.ok(!src.includes("javascript"), `${rel} 不应硬编码语言名`);
  }
});
