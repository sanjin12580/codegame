// ============ judge.js · 判题纯逻辑（无 DOM/Worker 依赖，Node 可直接测试） ============

// 统计"有效代码行数"：剥离注释与空行后剩余的行数
export function countCodeLines(code) {
  const lines = String(code).split("\n");
  let count = 0;
  let inBlock = false;
  for (const raw of lines) {
    let line = raw;
    // 块注释
    if (inBlock) {
      const end = line.indexOf("*/");
      if (end === -1) continue;
      line = line.slice(end + 2);
      inBlock = false;
    }
    const blockStart = line.indexOf("/*");
    if (blockStart !== -1) {
      const rest = line.slice(blockStart + 2);
      if (rest.indexOf("*/") === -1) inBlock = true;
      line = line.slice(0, blockStart);
    }
    // 行注释
    const lineComment = line.indexOf("//");
    if (lineComment !== -1) line = line.slice(0, lineComment);
    if (line.trim() === "") continue;
    count++;
  }
  return count;
}

// 代码中是否使用了某结构（for / while / && / || 等）
// 纯符号关键字（如 &&）没有词边界，用包含匹配；字母关键字用词边界防误匹配
export function usesConstruct(code, keyword) {
  const kw = String(keyword);
  if (/^[^A-Za-z0-9_$]+$/.test(kw)) return String(code).includes(kw);
  return new RegExp(`\\b${kw}\\b`).test(String(code));
}

// 奖励目标检查：goal = { name, check }
// 支持的 check 规则：
//   "lines<=N"    有效代码行数不超过 N
//   "uses:for"    代码中包含 for 循环
//   "uses:while"  代码中包含 while 循环
//   "uses:fn"     代码中包含 function / 箭头函数
export function evaluateBonus(goal, code) {
  const rule = String(goal.check || "").trim();
  if (rule.startsWith("lines<=")) {
    const n = parseInt(rule.slice("lines<=".length), 10);
    if (!Number.isFinite(n)) return false;
    return countCodeLines(code) <= n;
  }
  if (rule.startsWith("uses:")) {
    return usesConstruct(code, rule.slice("uses:".length));
  }
  return false;
}

// 程序模式判定：tests = [{ name, expect }]；logs 为运行产生的输出行数组
// expect 匹配规则：存在某行 trim 后 === expect（支持字符串或字符串数组=任一）
export function assessProgram(level, logs) {
  const tests = level.tests || [];
  const lines = (logs || []).map(l => String(l).trim());
  const details = [];
  let passed = true;
  for (const t of tests) {
    const expects = Array.isArray(t.expect) ? t.expect : [t.expect];
    const ok = expects.some(e => lines.includes(String(e).trim()));
    details.push({ name: t.name, ok, got: lines.length ? lines.join("\n") : "(无输出)" });
    if (!ok) passed = false;
  }
  return { passed, details };
}

// 函数模式判定：tests = [{ name, args, expect }]；results 为对每组 args 调用函数的返回值数组
export function assessFunction(level, results) {
  const tests = level.tests || [];
  const details = [];
  let passed = true;
  for (let i = 0; i < tests.length; i++) {
    const t = tests[i];
    const got = Array.isArray(results) ? results[i] : results;
    const ok = got === t.expect;
    details.push({ name: t.name, ok, got });
    if (!ok) passed = false;
  }
  return { passed, details };
}

// 统一判定入口：level 含 type；outcome = { logs, results }
export function assess(level, outcome) {
  const mode = level.mode || "program";
  return mode === "function" ? assessFunction(level, outcome.results) : assessProgram(level, outcome.logs);
}
