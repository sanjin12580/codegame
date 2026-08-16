import { test } from "node:test";
import assert from "node:assert/strict";
import { lex } from "../js/executors/java/lexer.js";
import { parse } from "../js/executors/java/parser.js";
import { run, isValidIdentifier } from "../js/executors/java/index.js";

// ---------- 词法 ----------
test("lexer 切分关键字/标识符/数字/字符串/运算符", () => {
  const tokens = lex('int x = 5; // 注释\nString s = "灵气";');
  const kinds = tokens.filter(t => t.type !== "eof").map(t => [t.type, t.value]);
  assert.deepEqual(kinds, [
    ["keyword", "int"], ["ident", "x"], ["op", "="], ["number", 5], ["op", ";"],
    ["keyword", "String"], ["ident", "s"], ["op", "="], ["string", "灵气"], ["op", ";"],
  ]);
});

test("lexer 支持块注释与字符常量", () => {
  const tokens = lex("/* 注释 */ char c = 'a';");
  const filtered = tokens.filter(t => t.type !== "eof");
  assert.equal(filtered[0].type, "keyword");
  assert.ok(filtered.some(t => t.type === "char" && t.value === "a"));
});

// ---------- 语法 ----------
test("parser 语法错误带行号", () => {
  assert.throws(() => parse(lex("int x = ;")), /第 1 行/);
  assert.throws(() => parse(lex("public class M { int x = 1; }")), /类中只能包含方法/);
});

// ---------- 解释执行 ----------
test("program 模式：main + println 输出", async () => {
  const r = await run({
    code: 'public class Main { public static void main(String[] args) { System.out.println("灵气入体"); } }',
  });
  assert.equal(r.error, null);
  assert.deepEqual(r.logs, ["灵气入体"]);
});

test("变量 + for 循环 + 累加", async () => {
  const r = await run({
    code: 'public class Main { public static void main(String[] args) { int n = 0; for (int i = 1; i <= 5; i++) { n += i; } System.out.println(n); } }',
  });
  assert.deepEqual(r.logs, ["15"]);
});

test("if/else 与 while 循环", async () => {
  const r = await run({
    code: 'public class Main { public static void main(String[] args) { int n = 0; while (n < 3) { n++; if (n % 2 == 0) { System.out.println("偶" + n); } else { System.out.println("奇" + n); } } } }',
  });
  assert.deepEqual(r.logs, ["奇1", "偶2", "奇3"]);
});

test("function 模式：多组用例调用方法", async () => {
  const r = await run({
    mode: "function",
    fn: "add",
    cases: [{ args: [1, 2] }, { args: [3, 4] }, { args: [10, 20] }],
    code: 'public class Main { public static int add(int a, int b) { return a + b; } }',
  });
  assert.equal(r.error, null);
  assert.deepEqual(r.results, [3, 7, 30]);
});

test("数组：声明/索引/length/遍历", async () => {
  const r = await run({
    code: 'public class Main { public static void main(String[] args) { int[] a = new int[]{1, 2, 3}; int total = 0; for (int i = 0; i < a.length; i++) { total += a[i]; } System.out.println(total); System.out.println(a.length); } }',
  });
  assert.deepEqual(r.logs, ["6", "3"]);
});

test("字符串拼接与 length", async () => {
  const r = await run({
    code: 'public class Main { public static void main(String[] args) { String s = "青霜剑"; System.out.println(s + "有" + s.length() + "字"); } }',
  });
  assert.deepEqual(r.logs, ["青霜剑有3字"]);
});

test("整数除法向零截断", async () => {
  const r = await run({
    code: 'public class Main { public static void main(String[] args) { System.out.println(7 / 2); System.out.println(7 % 2); } }',
  });
  assert.deepEqual(r.logs, ["3", "1"]);
});

test("死循环被步数计数拦截", async () => {
  const r = await run({
    code: 'public class Main { public static void main(String[] args) { while (true) { } } }',
  });
  assert.ok(r.error, "应报死循环错误");
  assert.match(r.error.message, /死循环/);
});

test("运行时错误：未定义变量 / 除零 / 数组越界", async () => {
  const r1 = await run({ code: 'public class Main { public static void main(String[] a) { System.out.println(x); } }' });
  assert.match(r1.error.message, /未定义的变量/);

  const r2 = await run({ code: 'public class Main { public static void main(String[] a) { System.out.println(1 / 0); } }' });
  assert.match(r2.error.message, /除数不能为 0/);

  const r3 = await run({ code: 'public class Main { public static void main(String[] a) { int[] x = new int[2]; System.out.println(x[5]); } }' });
  assert.match(r3.error.message, /越界/);
});

test("isValidIdentifier 校验", () => {
  assert.equal(isValidIdentifier("add"), true);
  assert.equal(isValidIdentifier("1bad"), false);
  assert.equal(isValidIdentifier("a-b"), false);
});
