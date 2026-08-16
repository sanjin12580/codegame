// ============ executors/python.js · Pyodide Python 执行器 ============
// 在 Web Worker 中通过 Pyodide（WebAssembly）运行 Python 代码。
// - 首次运行时联网加载 Pyodide（约 15MB），之后复用同一 Worker（缓存）
// - sys.stdout 重定向到 io.StringIO 捕获 print 输出
// - 超时兜底防死循环；加载失败给出明确提示
// 与其它语言执行器接口一致：run({code, mode, fn, cases}) -> Promise<outcome>

const PYODIDE_VERSION = "0.26.4";
const INDEX_URL = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/`;
const PYODIDE_JS = `${INDEX_URL}pyodide.js`;

// Worker 内联脚本：加载 Pyodide → 接收 init/run 消息
const RUNNER_SOURCE = [
  "var pyodideReady = null;",
  "self.onmessage = function (e) {",
  "  var msg = e.data;",
  "  if (msg.t === 'init') {",
  "    try {",
  "      importScripts(msg.pyodideUrl);",
  "      loadPyodide({ indexURL: msg.indexURL }).then(function (py) {",
  "        pyodideReady = py;",
  "        self.postMessage({ t: 'ready' });",
  "      }).catch(function (err) {",
  "        self.postMessage({ t: 'load-error', message: String(err) });",
  "      });",
  "    } catch (err) {",
  "      self.postMessage({ t: 'load-error', message: String(err) });",
  "    }",
  "    return;",
  "  }",
  "  if (msg.t === 'run') {",
  "    if (!pyodideReady) { self.postMessage({ t: 'error', id: msg.id, message: 'Python 引擎未就绪' }); return; }",
  "    try {",
  "      // 重定向 stdout 到缓冲区",
  "      pyodideReady.runPython('import sys, io\\n__cg_buf = io.StringIO()\\nsys.stdout = __cg_buf');",
  "      var code = msg.code;",
  "      if (msg.mode === 'function') {",
  "        pyodideReady.runPython(code);",
  "      } else {",
  "        pyodideReady.runPython(code);",
  "      }",
  "      var output = pyodideReady.runPython('__cg_buf.getvalue()');",
  "      var logs = String(output).split('\\n');",
  "      while (logs.length && logs[logs.length - 1] === '') logs.pop();",
  "      var results = [];",
  "      if (msg.mode === 'function') {",
  "        var fnObj = pyodideReady.globals.get(msg.fn);",
  "        for (var i = 0; i < (msg.cases || []).length; i++) {",
  "          var r = fnObj.apply(null, msg.cases[i].args || []);",
  "          if (r && r.toJs) r = r.toJs();",
  "          results.push(r);",
  "        }",
  "      }",
  "      self.postMessage({ t: 'done', id: msg.id, logs: logs, results: results });",
  "    } catch (err) {",
  "      self.postMessage({ t: 'error', id: msg.id, message: String(err) });",
  "    }",
  "  }",
  "};",
].join("\n");

let worker = null;
let url = null;
let readyPromise = null;
let readyResolve = null;
let readyReject = null;
let runId = 0;
const pending = new Map();

function getWorker() {
  if (worker) return worker;
  url = URL.createObjectURL(new Blob([RUNNER_SOURCE], { type: "application/javascript" }));
  worker = new Worker(url);
  worker.onmessage = (e) => {
    const m = e.data;
    if (m.t === "ready" && readyResolve) { readyResolve(); readyResolve = null; }
    else if (m.t === "load-error" && readyReject) { readyReject(new Error(m.message)); readyReject = null; }
    else if ((m.t === "done" || m.t === "error") && pending.has(m.id)) {
      pending.get(m.id)(m);
      pending.delete(m.id);
    }
  };
  worker.onerror = (e) => {
    if (readyReject) { readyReject(new Error(e.message || "Worker 错误")); readyReject = null; }
  };
  return worker;
}

function ensureReady() {
  if (readyPromise) return readyPromise;
  readyPromise = new Promise((resolve, reject) => {
    readyResolve = resolve;
    readyReject = reject;
  });
  try {
    getWorker().postMessage({ t: "init", pyodideUrl: PYODIDE_JS, indexURL: INDEX_URL });
  } catch (err) {
    readyReject(err);
  }
  return readyPromise;
}

export function isValidIdentifier(name) {
  return /^[A-Za-z_][A-Za-z0-9_]*$/.test(name);
}

export async function run({ code, mode = "program", fn = null, cases = [], timeoutMs = 5000 }) {
  if (mode === "function" && (!fn || !isValidIdentifier(fn))) {
    return { logs: [], result: undefined, error: { message: "关卡配置错误：fn 不是合法标识符", line: null } };
  }
  try {
    await ensureReady();
  } catch (err) {
    return {
      logs: [], result: undefined,
      error: {
        message: `Python 执行引擎加载失败（需联网下载 Pyodide）：${err.message || err}`,
        line: null,
      },
    };
  }

  return new Promise((resolve) => {
    const id = ++runId;
    const timer = setTimeout(() => {
      pending.delete(id);
      resolve({
        logs: [], result: undefined,
        error: {
          message: `灵力运转陷入死循环（超过 ${timeoutMs / 1000} 秒未完成）！请检查循环条件。`,
          line: null,
          timedOut: true,
        },
      });
    }, timeoutMs);
    pending.set(id, (m) => {
      clearTimeout(timer);
      if (m.t === "done") {
        resolve({ logs: m.logs || [], results: m.results || [], result: m.results ? m.results[0] : undefined, error: null });
      } else {
        resolve({ logs: [], result: undefined, error: { message: m.message, line: null } });
      }
    });
    try {
      getWorker().postMessage({ t: "run", id, code, mode, fn, cases });
    } catch (err) {
      clearTimeout(timer);
      pending.delete(id);
      resolve({ logs: [], result: undefined, error: { message: String(err) } });
    }
  });
}

export default { run, isValidIdentifier };
