import { test } from "node:test";
import assert from "node:assert/strict";
import { run, isValidIdentifier } from "../js/executors/python.js";

test("isValidIdentifier 校验 Python 标识符", () => {
  assert.equal(isValidIdentifier("add"), true);
  assert.equal(isValidIdentifier("total_sum"), true);
  assert.equal(isValidIdentifier("_x"), true);
  assert.equal(isValidIdentifier("1bad"), false);
  assert.equal(isValidIdentifier("a-b"), false);
});

test("fn 非法时立即返回错误", async () => {
  const r = await run({ mode: "function", fn: "1bad", code: "def f(): pass" });
  assert.ok(r.error);
  assert.match(r.error.message, /fn 不是合法标识符/);
});

test("Worker/Pyodide 不可用时返回明确错误而非挂起", async () => {
  // Node 无 Web Worker，Pyodide 无法加载 → 应返回"加载失败"错误，绝不挂起
  const r = await run({ code: 'print("灵气入体")' });
  assert.ok(r.error, "应返回错误对象");
  assert.match(r.error.message, /加载失败|Pyodide/);
});
