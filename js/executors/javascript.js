// ============ javascript.js · JS 执行器 ============
// 在 Web Worker 中运行用户代码：
//  - console 捕获（注入 fakeConsole 形参，输出回传主线程）
//  - 超时兜底（默认 3 秒）防死循环卡死页面
//  - 错误带行号回传
// 两种模式：
//  - program  运行代码，收集 stdout 日志（logs）
//  - function 运行代码后调用其中定义的函数，返回调用结果（result）

// Worker 内联源码（classic worker，不依赖模块加载）
const RUNNER_SOURCE = [
  "self.onmessage = function (e) {",
  "  var msg = e.data;",
  "  var logs = [];",
  "  function fmt(v) {",
  "    if (typeof v === 'object' && v !== null) {",
  "      try { return JSON.stringify(v); } catch (err) { return String(v); }",
  "    }",
  "    if (typeof v === 'undefined') return 'undefined';",
  "    if (typeof v === 'function') return String(v);",
  "    return String(v);",
  "  }",
  "  function pushLog() {",
  "    var parts = Array.prototype.map.call(arguments, fmt);",
  "    logs.push(parts.join(' '));",
  "  }",
  "  var fakeConsole = {",
  "    log: pushLog,",
  "    info: pushLog,",
  "    warn: pushLog,",
  "    error: pushLog,",
  "    debug: pushLog",
  "  };",
  "  var result;",
  "  try {",
  "    var body = msg.code",
  "      + (msg.mode === 'function' ? ';return (typeof ' + msg.fn + ' === \"function\") ? ' + msg.fn + ' : undefined;' : ';');",
  "    var runFn = new Function('console', 'window', 'document', 'self', body);",
  "    var target = runFn(fakeConsole, undefined, undefined, undefined);",
  "    var results = [];",
  "    if (msg.mode === 'function' && typeof target === 'function') {",
  "      var cases = msg.cases || [];",
  "      for (var i = 0; i < cases.length; i++) {",
  "        results.push(target.apply(null, cases[i].args));",
  "      }",
  "    }",
  "    self.postMessage({ t: 'done', logs: logs, result: results[0], results: results });",
  "  } catch (err) {",
  "    var stack = String(err && err.stack || '');",
  "    var line = null;",
  "    var m = stack.match(/<anonymous>:([0-9]+):([0-9]+)/);",
  "    if (m) { line = parseInt(m[1], 10); }",
  "    else {",
  "      m = stack.match(/at eval \\(eval at .*?:([0-9]+):/);",
  "      if (m) line = parseInt(m[1], 10);",
  "    }",
  "    self.postMessage({ t: 'error', message: String(err && err.message || err), line: line, stack: stack });",
  "  }",
  "};",
].join("\n");

// 校验标识符（function 模式的 fn 名必须是合法标识符）
export function isValidIdentifier(name) {
  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name);
}

export function run({ code, mode = "program", fn = null, args = [], cases = [], timeoutMs = 2000 }) {
  if (mode === "function" && (!fn || !isValidIdentifier(fn))) {
    return Promise.resolve({
      logs: [],
      result: undefined,
      error: { message: "关卡配置错误：fn 不是合法标识符", line: null },
    });
  }
  return new Promise((resolve) => {
    let worker = null;
    let url = null;
    let timer = null; // 必须在外层声明：Worker 创建失败时 finish 仍能安全执行
    let settled = false;
    const finish = (outcome) => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      if (worker) { try { worker.terminate(); } catch { /* noop */ } }
      if (url) { try { URL.revokeObjectURL(url); } catch { /* noop */ } }
      resolve(outcome);
    };
    try {
      url = URL.createObjectURL(new Blob([RUNNER_SOURCE], { type: "application/javascript" }));
      worker = new Worker(url);
      timer = setTimeout(() => {
        finish({
          logs: [],
          result: undefined,
          error: {
            message: `灵力运转陷入死循环（超过 ${timeoutMs / 1000} 秒未完成）！请检查循环条件，务必让循环能够终止。`,
            line: null,
            timedOut: true,
          },
        });
      }, timeoutMs);
      worker.onmessage = (e) => {
        const m = e.data;
        if (m.t === "done") finish({ logs: m.logs || [], result: m.result, results: m.results || [], error: null });
        else if (m.t === "error") finish({ logs: [], result: undefined, error: { message: m.message, line: m.line } });
        else finish({ logs: [], result: undefined, error: { message: "未知执行错误" } });
      };
      worker.onerror = (e) => {
        finish({ logs: [], result: undefined, error: { message: e.message || "执行器内部错误", line: null } });
      };
      worker.postMessage({ code, mode, fn, args });
    } catch (err) {
      // Worker 不可用（如部分浏览器禁用 Blob Worker）→ 主线程降级执行，保证有结果
      finish(fallbackRun(code, mode, fn, args, cases));
    }
  });
}

// 主线程降级执行（同步；无死循环超时防护，属降级方案）
function fallbackRun(code, mode, fn, args, cases) {
  const logs = [];
  const fmt = (v) => {
    if (typeof v === "object" && v !== null) {
      try { return JSON.stringify(v); } catch (e) { return String(v); }
    }
    if (typeof v === "undefined") return "undefined";
    if (typeof v === "function") return String(v);
    return String(v);
  };
  const fakeConsole = {
    log: function () { logs.push(Array.prototype.map.call(arguments, fmt).join(" ")); },
    info: function () { fakeConsole.log.apply(null, arguments); },
    warn: function () { fakeConsole.log.apply(null, arguments); },
    error: function () { fakeConsole.log.apply(null, arguments); },
    debug: function () { fakeConsole.log.apply(null, arguments); },
  };
  try {
    const body = code
      + (mode === "function" ? ';return (typeof ' + fn + ' === "function") ? ' + fn + ' : undefined;' : ';');
    const runFn = new Function("console", "window", "document", "self", body);
    const target = runFn(fakeConsole, undefined, undefined, undefined);
    let result;
    let results = [];
    if (mode === "function" && typeof target === "function") {
      for (const c of cases || []) results.push(target.apply(null, c.args));
      result = results[0];
    }
    return { logs, result, results, error: null, fallback: true };
  } catch (err) {
    const stack = String((err && err.stack) || "");
    let line = null;
    const m = stack.match(/<anonymous>:([0-9]+):([0-9]+)/);
    if (m) line = parseInt(m[1], 10);
    return {
      logs, result: undefined,
      error: { message: String((err && err.message) || err), line },
      fallback: true,
    };
  }
}

export default { run, isValidIdentifier };
