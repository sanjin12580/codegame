// ============ executors/java/index.js · Java 教学子集执行器 ============
// 实现与其它语言一致的 run({code, mode, fn, args, cases}) 接口。
// 同步解释执行，死循环由解释器步数计数拦截（无需超时等待）。

import { lex, LexError } from "./lexer.js";
import { parse, ParseError } from "./parser.js";
import { Interpreter, RuntimeError } from "./interpreter.js";

export function isValidIdentifier(name) {
  return /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(name);
}

export function run({ code, mode = "program", fn = null, args = [], cases = [] }) {
  return Promise.resolve().then(() => {
    try {
      const tokens = lex(code);
      const ast = parse(tokens);
      const interpreter = new Interpreter(ast);
      if (mode === "function") {
        const results = (cases || []).map(c => interpreter.callMethod(fn, c.args));
        return { logs: interpreter.logs, results, result: results[0], error: null };
      }
      interpreter.runMain();
      return { logs: interpreter.logs, result: undefined, error: null };
    } catch (err) {
      const line = err && err.line != null ? err.line : null;
      return { logs: [], result: undefined, error: { message: String((err && err.message) || err), line } };
    }
  });
}

export default { run, isValidIdentifier };
