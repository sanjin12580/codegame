// ============ executors/java/lexer.js · 词法分析 ============
// 将 Java 教学子集源码切分为 token 流。支持 // 与 /* */ 注释。

const KEYWORDS = new Set([
  "class", "public", "static", "void", "int", "double", "boolean", "String", "char",
  "if", "else", "for", "while", "return", "new", "true", "false", "null",
]);

const TWO_CHAR = ["==", "!=", "<=", ">=", "&&", "||", "++", "--", "+=", "-=", "*=", "/="];
const ONE_CHAR = "+-*/%<>!=(){}[];.,";

export class LexError extends Error {
  constructor(msg, line) {
    super(msg);
    this.line = line;
    this.name = "LexError";
  }
}

export function lex(source) {
  const tokens = [];
  let i = 0;
  let line = 1;
  const s = source;

  function error(msg) {
    throw new LexError(`第 ${line} 行：${msg}`, line);
  }

  while (i < s.length) {
    const ch = s[i];

    // 空白
    if (ch === "\n") { line++; i++; continue; }
    if (ch === " " || ch === "\t" || ch === "\r") { i++; continue; }

    // 注释
    if (ch === "/" && s[i + 1] === "/") {
      while (i < s.length && s[i] !== "\n") i++;
      continue;
    }
    if (ch === "/" && s[i + 1] === "*") {
      i += 2;
      while (i < s.length && !(s[i] === "*" && s[i + 1] === "/")) {
        if (s[i] === "\n") line++;
        i++;
      }
      i += 2;
      continue;
    }

    // 字符串
    if (ch === '"') {
      let j = i + 1, str = "";
      while (j < s.length && s[j] !== '"') {
        if (s[j] === "\\") {
          const nxt = s[j + 1];
          if (nxt === "n") { str += "\n"; j += 2; continue; }
          if (nxt === "t") { str += "\t"; j += 2; continue; }
          if (nxt === '"' || nxt === "\\") { str += nxt; j += 2; continue; }
        }
        if (s[j] === "\n") error("字符串未闭合");
        str += s[j];
        j++;
      }
      if (j >= s.length) error("字符串未闭合");
      tokens.push({ type: "string", value: str, line });
      i = j + 1;
      continue;
    }

    // 字符
    if (ch === "'") {
      if (s[i + 2] === "'") {
        tokens.push({ type: "char", value: s[i + 1], line });
        i += 3;
        continue;
      }
      error("字符常量格式错误");
    }

    // 数字
    if (/[0-9]/.test(ch) || (ch === "." && /[0-9]/.test(s[i + 1]))) {
      let j = i;
      while (j < s.length && /[0-9]/.test(s[j])) j++;
      if (s[j] === "." && /[0-9]/.test(s[j + 1])) {
        j++;
        while (j < s.length && /[0-9]/.test(s[j])) j++;
        tokens.push({ type: "number", value: parseFloat(s.slice(i, j)), line });
      } else {
        tokens.push({ type: "number", value: parseInt(s.slice(i, j), 10), line });
      }
      i = j;
      continue;
    }

    // 标识符/关键字
    if (/[A-Za-z_$]/.test(ch)) {
      let j = i;
      while (j < s.length && /[A-Za-z0-9_$]/.test(s[j])) j++;
      const word = s.slice(i, j);
      if (KEYWORDS.has(word)) tokens.push({ type: "keyword", value: word, line });
      else tokens.push({ type: "ident", value: word, line });
      i = j;
      continue;
    }

    // 双字符运算符
    const two = s.slice(i, i + 2);
    if (TWO_CHAR.includes(two)) {
      tokens.push({ type: "op", value: two, line });
      i += 2;
      continue;
    }

    // 单字符
    if (ONE_CHAR.includes(ch)) {
      tokens.push({ type: "op", value: ch, line });
      i++;
      continue;
    }

    error(`无法识别的字符 "${ch}"`);
  }

  tokens.push({ type: "eof", value: null, line });
  return tokens;
}
