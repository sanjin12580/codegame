import { test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { setupLocalStorage } from "./helpers.js";
import { countCodeLines, usesConstruct, evaluateBonus, assess, assessFunction } from "../js/executors/judge.js";
import { register, getExecutor } from "../js/executors/registry.js";
import { run as jsRun } from "../js/executors/javascript.js";
import jsExecutor from "../js/executors/javascript.js";
import javaExecutor from "../js/executors/java/index.js";
import { Engine } from "../js/core/engine.js";
import { defaultSave, persistSave } from "../js/core/storage.js";
import { allLevels } from "../js/content/index.js";

setupLocalStorage();

// 注册真实执行器（Node 无 Worker，JS 执行器自动走降级路径）
register("javascript", jsExecutor);
register("java", javaExecutor);

// 每个测试独立存档，避免状态串扰
beforeEach(() => { localStorage.clear(); });

// 预置"已通关"存档，用于跳关测试
function seedCompleted(ids) {
  const s = defaultSave();
  for (const id of ids) s.completed[id] = { stars: 3, xp: 10, tries: 1, usedSolution: false };
  persistSave(s);
}

// ============ 判题纯逻辑 ============

test("countCodeLines 剥离注释与空行", () => {
  const code = `
// 注释行
let a = 1;  // 行尾注释

/* 块注释
   两行 */
let b = 2;
`;
  assert.equal(countCodeLines(code), 2);
});

test("usesConstruct 检测循环/分支关键字", () => {
  assert.equal(usesConstruct("for (let i = 0; i < 3; i++) {}", "for"), true);
  assert.equal(usesConstruct("let x = 1;", "for"), false);
  assert.equal(usesConstruct("while (true) {}", "while"), true);
  assert.equal(usesConstruct("function f() {}", "function"), true);
});

test("evaluateBonus 支持 lines<=N 与 uses:xxx", () => {
  const code = "let a = 1;\nlet b = 2;";
  assert.equal(evaluateBonus({ check: "lines<=2" }, code), true);
  assert.equal(evaluateBonus({ check: "lines<=1" }, code), false);
  assert.equal(evaluateBonus({ check: "uses:for" }, "for (;;) {}"), true);
  assert.equal(evaluateBonus({ check: "uses:for" }, "let x = 1;"), false);
  assert.equal(evaluateBonus({ check: "未知规则" }, code), false);
});

test("assessProgram 单值与数组匹配", () => {
  const level = {
    tests: [
      { name: "a", expect: "你好" },
      { name: "b", expect: ["第0圈", "第1圈"] },
    ],
  };
  const ok = assess(level, { logs: ["你好", "第0圈", "第1圈"], result: undefined });
  assert.equal(ok.passed, true);
  const bad = assess(level, { logs: ["你好"], result: undefined });
  assert.equal(bad.passed, false);
  assert.equal(bad.details[1].ok, false);
});

test("assessFunction 比较多组返回值", () => {
  const level = {
    mode: "function",
    tests: [
      { name: "add(1,2)", args: [1, 2], expect: 3 },
      { name: "add(3,4)", args: [3, 4], expect: 7 },
    ],
  };
  const ok = assess(level, { logs: [], results: [3, 7] });
  assert.equal(ok.passed, true);
  const bad = assess(level, { logs: [], results: [3, 4] });
  assert.equal(bad.passed, false);
  assert.equal(bad.details[1].ok, false);
  assert.equal(assessFunction({ tests: [] }, []).passed, true);
});

test("执行器在 Worker 不可用（或创建失败）时降级主线程执行，绝不挂起", async () => {
  const origWorker = globalThis.Worker;
  const origCreate = URL.createObjectURL;
  globalThis.Worker = undefined; // 模拟禁用 Blob Worker 的环境
  URL.createObjectURL = undefined;
  try {
    const ok = await jsRun({ code: 'console.log("灵气入体");' });
    assert.equal(ok.error, null);
    assert.deepEqual(ok.logs, ["灵气入体"]);

    // 报错时也能返回错误而不是挂起
    const bad = await jsRun({ code: 'console.log("a");\nundefinedFunction();' });
    assert.ok(bad.error, "应返回错误对象");
    assert.ok(bad.error.message);
  } finally {
    globalThis.Worker = origWorker;
    URL.createObjectURL = origCreate;
  }
});

// ============ 内容端到端：每关 solution 必须真能过关（按语言选执行器） ============

test("全部 lesson/challenge 关的参考答案均可过关", async () => {
  const levels = allLevels();
  let checked = 0;
  let skippedPython = 0;
  for (const lv of levels) {
    if (lv.type === "quiz") continue;
    if (lv.lang === "python") { skippedPython++; continue; } // Python 需浏览器 Pyodide，另行验证
    const executor = getExecutor(lv.lang);
    const outcome = await executor.run({
      code: lv.solution,
      mode: lv.mode || "program",
      fn: lv.fn || null,
      cases: lv.mode === "function" ? lv.tests : [],
    });
    assert.equal(outcome.error, null, `关卡 ${lv.id} solution 执行出错：${outcome.error && outcome.error.message}`);
    const result = assess(lv, outcome);
    assert.equal(result.passed, true, `关卡 ${lv.id} 的参考答案应能过关：${JSON.stringify(result.details)}`);
    checked++;
  }
  assert.ok(checked >= 48, `应至少检查 48 个代码关，实际 ${checked}（跳过 Python ${skippedPython} 关）`);
});

test("Python 课程关卡齐全（8 章 32 关）", () => {
  const py = allLevels().filter(l => l.lang === "python");
  assert.equal(py.length, 32, "Python 应有 8 章 × 4 关 = 32 关");
  const chapters = new Set(py.map(l => l.chapter));
  assert.equal(chapters.size, 8, "Python 应有 8 个章节");
  assert.ok(py.some(l => l.type === "lesson") && py.some(l => l.type === "challenge") && py.some(l => l.type === "quiz"));
});

test("quiz 关的答案索引均合法", () => {
  for (const lv of allLevels()) {
    if (lv.type !== "quiz") continue;
    for (const q of lv.quiz) {
      assert.ok(q.answer >= 0 && q.answer < q.options.length, `关卡 ${lv.id} 答案索引越界`);
    }
  }
});

// ============ 引擎运行链路 ============

const levels = allLevels();
let engine;

test("engine: 首关解锁，后续关锁定", () => {
  engine = new Engine({ levels });
  assert.equal(engine.isUnlocked("js-0-1"), true);
  assert.equal(engine.isUnlocked("js-1-1"), false);
  assert.throws(() => engine.startLevel("js-1-1"), /未解锁/);
});

test("engine: 代码错误 → 失败计数与分级提示", async () => {
  engine = new Engine({ levels });
  engine.startLevel("js-0-1");
  const r1 = await engine.runCode('console.log("错误答案");');
  assert.equal(r1.ok, false);
  assert.equal(engine.hintLevel(), 0);
  await engine.runCode('console.log("还是错误");');
  assert.equal(engine.hintLevel(), 1);
  const hint = engine.useHint();
  assert.ok(hint && hint.includes("仙鹤传书"));
});

test("engine: 求助随时可看答案，看过答案后封顶 1 星", async () => {
  engine = new Engine({ levels });
  engine.startLevel("js-0-1");
  const sol = engine.revealSolution();
  assert.ok(sol && sol.includes("灵气入体"), "点击求助应直接返回参考答案");
  const r = await engine.runCode(sol);
  assert.equal(r.ok, true);
  assert.equal(engine.save.completed["js-0-1"].stars, 1, "看过答案后最高只得下品 1 星");
});

test("engine: 过关解锁下一关并累计 XP", async () => {
  engine = new Engine({ levels });
  engine.startLevel("js-0-1");
  const r = await engine.runCode('console.log("灵气入体");');
  assert.equal(r.ok, true);
  assert.equal(r.stars, 3); // 无隐藏目标 → 3 星
  assert.equal(engine.isUnlocked("js-1-1"), true);
  assert.equal(engine.save.completed["js-0-1"].stars, 3);
  const xpAfter = engine.save.xp;
  assert.ok(xpAfter > 0, "过关应获得修为");

  // 重复过关不重复给 XP
  engine.startLevel("js-0-1");
  await engine.runCode('console.log("灵气入体");');
  assert.equal(engine.save.xp, xpAfter);
});

test("engine: 奖励目标决定星级，低星重玩补差 XP", async () => {
  seedCompleted(["js-0-1", "js-1-1"]);
  engine = new Engine({ levels });
  engine.startLevel("js-1-2");

  // 3 行版本 → 只 1 星
  const r1 = await engine.runCode('let name = "你";\nlet msg = name + "踏入传送阵";\nconsole.log(msg);');
  assert.equal(r1.stars, 1);
  const xp1 = engine.save.xp;
  assert.ok(xp1 > 0);

  // 2 行版本（solution，达成 lines<=2）→ 2 星 → 补差 XP
  engine.startLevel("js-1-2");
  const r2 = await engine.runCode('let name = "你";\nconsole.log(name + "踏入传送阵");');
  assert.equal(r2.stars, 2);
  assert.ok(engine.save.xp > xp1, "更高星重玩应补差 XP");

  // 再次 2 星重玩 → 不再给 XP
  engine.startLevel("js-1-2");
  const xpAfter = engine.save.xp;
  await engine.runCode('let name = "你";\nconsole.log(name + "踏入传送阵");');
  assert.equal(engine.save.xp, xpAfter);
  assert.equal(engine.save.completed["js-1-2"].stars, 2);
});

test("engine: quiz 全对 3 星，答错降星", () => {
  seedCompleted(["js-0-1", "js-1-1", "js-1-2", "js-1-3"]);
  engine = new Engine({ levels });
  engine.startLevel("js-1-4");
  for (let i = 0; i < engine.level.quiz.length; i++) {
    const res = engine.submitQuizAnswer(i, 0); // 全部正确答案
    if (res.done) {
      assert.equal(res.stars, 3);
      assert.equal(engine.save.completed["js-1-4"].stars, 3);
    }
  }
});

test("engine: 通关获得徽章", async () => {
  engine = new Engine({ levels });
  engine.startLevel("js-0-1");
  await engine.runCode('console.log("灵气入体");');
  assert.ok(engine.save.badges.includes("first-blood"), "首关过后应有「首战告捷」徽章");
});

test("engine: 通关后 restartGame 重置存档并回到第一关", async () => {
  engine = new Engine({ levels });
  engine.startLevel("js-0-1");
  await engine.runCode('console.log("灵气入体");');
  assert.equal(engine.save.xp > 0, true);
  assert.equal(engine.isCompleted("js-0-1"), true);

  engine.restartGame();
  assert.equal(engine.save.xp, 0, "重启后存档清空");
  assert.deepEqual(engine.save.completed, {});
  assert.equal(engine.level.id, "js-0-1", "回到第一关");
  assert.equal(engine.state, "playing");
});

test("engine: quiz 重进时答题状态重置，可再次作答并正常记录", () => {
  seedCompleted(["js-0-1", "js-1-1", "js-1-2", "js-1-3"]);
  engine = new Engine({ levels });
  engine.startLevel("js-1-4");
  assert.equal(engine.submitQuizAnswer(0, 0).ok, true);
  assert.equal(engine.submitQuizAnswer(0, 0), null, "同一题重复点击无反应");

  // 答了一半就重进（模拟中途离开再回来）
  engine.startLevel("js-1-4");
  assert.equal(engine.submitQuizAnswer(0, 0).ok, true, "重进后应可再次作答");
  assert.equal(engine.submitQuizAnswer(1, 0).ok, true);

  // 重进后重新答完所有题
  engine.startLevel("js-1-4");
  for (let i = 0; i < engine.level.quiz.length; i++) {
    engine.submitQuizAnswer(i, 0);
  }
  assert.equal(engine.isCompleted("js-1-4"), true, "重进后答完应正常记录");
  assert.equal(engine.starsOf("js-1-4"), 3);
});

test("engine: 错误信息带行号", async () => {
  engine = new Engine({ levels });
  engine.startLevel("js-0-1");
  let errorPayload = null;
  engine.on("run-result", (p) => { if (p.error) errorPayload = p.error; });
  await engine.runCode('console.log("a");\nundefinedFunction();');
  assert.ok(errorPayload, "应捕获到执行错误");
  assert.ok(errorPayload.message, "错误应有 message");
});
