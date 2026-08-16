// ============ executors/java/parser.js · 递归下降语法分析 ============
// 生成 AST。支持的教学子集：
//   class 包裹、public static 方法、int/double/boolean/String/char、一维数组、
//   if/else、for、while、return、System.out.println、注释、++/--/复合赋值。

export class ParseError extends Error {
  constructor(msg, line) {
    super(msg);
    this.line = line;
    this.name = "ParseError";
  }
}

const TYPE_WORDS = ["int", "double", "boolean", "String", "char"];

export class Parser {
  constructor(tokens) {
    this.tokens = tokens;
    this.pos = 0;
  }

  peek() { return this.tokens[this.pos]; }
  next() { return this.tokens[this.pos++]; }
  // 纯符号（运算符/标点）必须 token 类型为 op，避免字符串/字符 token 的 value 误匹配
  _isSymbol(v) { return /^[^A-Za-z0-9_$]+$/.test(v); }
  check(v) {
    const t = this.peek();
    if (t.value !== v) return false;
    if (this._isSymbol(v)) return t.type === "op";
    return true;
  }
  checkType(t) { return this.peek().type === t; }
  match(v) {
    if (this.check(v)) { this.next(); return true; }
    return false;
  }
  expect(v) {
    const t = this.next();
    if (t.value !== v || (this._isSymbol(v) && t.type !== "op")) {
      throw new ParseError(`第 ${t.line} 行：期望 "${v}"，却遇到 "${t.value || t.type}"`, t.line);
    }
    return t;
  }
  expectIdent() {
    const t = this.next();
    if (t.type !== "ident") throw new ParseError(`第 ${t.line} 行：期望标识符，却遇到 "${t.value || t.type}"`, t.line);
    return t;
  }

  // 程序入口
  parseProgram() {
    const methods = [];
    // 可选 public class X { ... }
    if (this.check("public") && this.tokens[this.pos + 1] && this.tokens[this.pos + 1].value === "class") {
      this.next(); this.next(); this.expectIdent();
    } else if (this.check("class")) {
      this.next(); this.expectIdent();
    }
    this.expect("{");
    while (!this.check("}") && !this.checkType("eof")) {
      // 跳过多余分号
      if (this.match(";")) continue;
      if (this.check("public") || this.check("static")) {
        methods.push(this.parseMethod());
      } else {
        const t = this.peek();
        throw new ParseError(`第 ${t.line} 行：类中只能包含方法定义（用 public static 开头），遇到 "${t.value}"`, t.line);
      }
    }
    this.expect("}");
    return { type: "Program", methods };
  }

  _isTypeStart() {
    const t = this.peek();
    return t.type === "keyword" && TYPE_WORDS.includes(t.value);
  }

  parseMethod() {
    while (this.check("public") || this.check("static")) this.next();
    const returnType = this.parseType();
    const name = this.expectIdent().value;
    this.expect("(");
    const params = [];
    if (!this.check(")")) {
      do {
        const pt = this.parseType();
        const pn = this.expectIdent().value;
        params.push({ type: pt, name: pn });
      } while (this.match(","));
    }
    this.expect(")");
    const body = this.parseBlock();
    return { type: "Method", name, params, returnType, body };
  }

  parseType() {
    const t = this.next();
    if (t.type !== "keyword" || !(TYPE_WORDS.includes(t.value) || t.value === "void")) {
      throw new ParseError(`第 ${t.line} 行：期望类型（int/double/boolean/String/char/void），却遇到 "${t.value || t.type}"`, t.line);
    }
    let isArr = false;
    if (this.match("[")) { this.expect("]"); isArr = true; }
    return { name: t.value, isArr };
  }

  parseBlock() {
    this.expect("{");
    const stmts = [];
    while (!this.check("}") && !this.checkType("eof")) {
      stmts.push(this.parseStatement());
    }
    this.expect("}");
    return { type: "Block", stmts };
  }

  // 语句体：支持 { ... } 或单条语句（Java 允许省略大括号）
  _parseBody() {
    if (this.check("{")) return this.parseBlock();
    return { type: "Block", stmts: [this.parseStatement()] };
  }

  parseStatement() {
    const t = this.peek();
    if (t.type === "keyword") {
      if (TYPE_WORDS.includes(t.value)) return this.parseVarDecl();
      switch (t.value) {
        case "if": return this.parseIf();
        case "for": return this.parseFor();
        case "while": return this.parseWhile();
        case "return": return this.parseReturn();
      }
    }
    if (t.type === "ident" && t.value === "System") return this.parsePrint();
    return this.parseExprStmt();
  }

  parseVarDecl() {
    const varType = this.parseType();
    const name = this.expectIdent().value;
    let init = null;
    if (this.match("=")) init = this.parseExpr();
    this.expect(";");
    return { type: "VarDecl", varType, name, init };
  }

  parseIf() {
    this.next(); // if
    this.expect("(");
    const test = this.parseExpr();
    this.expect(")");
    const then = this._parseBody();
    let elseB = null;
    if (this.match("else")) elseB = this._parseBody();
    return { type: "If", test, then, else: elseB };
  }

  parseWhile() {
    this.next();
    this.expect("(");
    const test = this.parseExpr();
    this.expect(")");
    const body = this._parseBody();
    return { type: "While", test, body };
  }

  parseFor() {
    this.next(); // for
    this.expect("(");
    let init = null;
    if (!this.check(";")) init = this._isTypeStart() ? this.parseVarDeclNoSemi() : this.parseExpr();
    this.expect(";");
    let test = null;
    if (!this.check(";")) test = this.parseExpr();
    this.expect(";");
    let update = null;
    if (!this.check(")")) update = this.parseExpr();
    this.expect(")");
    const body = this._parseBody();
    return { type: "For", init, test, update, body };
  }

  parseVarDeclNoSemi() {
    const varType = this.parseType();
    const name = this.expectIdent().value;
    let init = null;
    if (this.match("=")) init = this.parseExpr();
    return { type: "VarDecl", varType, name, init };
  }

  parseReturn() {
    this.next();
    let arg = null;
    if (!this.check(";")) arg = this.parseExpr();
    this.expect(";");
    return { type: "Return", arg };
  }

  parsePrint() {
    this.expectIdent(); // System
    this.expect(".");
    this.expectIdent(); // out
    this.expect(".");
    this.expectIdent(); // println
    this.expect("(");
    let arg = null;
    if (!this.check(")")) arg = this.parseExpr();
    this.expect(")");
    this.expect(";");
    return { type: "Print", arg };
  }

  parseExprStmt() {
    const expr = this.parseExpr();
    this.expect(";");
    return { type: "ExprStmt", expr };
  }

  // ---------- 表达式（优先级从低到高） ----------
  parseExpr() { return this.parseAssign(); }

  parseAssign() {
    const left = this.parseOr();
    const t = this.peek();
    if (t.type === "op" && ["=", "+=", "-=", "*=", "/="].includes(t.value)) {
      this.next();
      const value = this.parseAssign(); // 右结合
      if (left.type === "Var") return { type: "Assign", name: left.name, index: null, op: t.value, value };
      if (left.type === "Index") return { type: "Assign", name: left.obj.name, index: left.index, op: t.value, value };
      throw new ParseError(`第 ${t.line} 行：赋值目标必须是变量或数组元素`, t.line);
    }
    return left;
  }

  parseOr() {
    let left = this.parseAnd();
    while (this.check("||")) {
      const t = this.next();
      left = { type: "Bin", op: "||", left, right: this.parseAnd() };
    }
    return left;
  }

  parseAnd() {
    let left = this.parseEquality();
    while (this.check("&&")) {
      const t = this.next();
      left = { type: "Bin", op: "&&", left, right: this.parseEquality() };
    }
    return left;
  }

  parseEquality() {
    let left = this.parseRelational();
    while (this.check("==") || this.check("!=")) {
      const t = this.next();
      left = { type: "Bin", op: t.value, left, right: this.parseRelational() };
    }
    return left;
  }

  parseRelational() {
    let left = this.parseAdditive();
    while (this.check("<") || this.check(">") || this.check("<=") || this.check(">=")) {
      const t = this.next();
      left = { type: "Bin", op: t.value, left, right: this.parseAdditive() };
    }
    return left;
  }

  parseAdditive() {
    let left = this.parseMultiplicative();
    while (this.check("+") || this.check("-")) {
      const t = this.next();
      left = { type: "Bin", op: t.value, left, right: this.parseMultiplicative() };
    }
    return left;
  }

  parseMultiplicative() {
    let left = this.parseUnary();
    while (this.check("*") || this.check("/") || this.check("%")) {
      const t = this.next();
      left = { type: "Bin", op: t.value, left, right: this.parseUnary() };
    }
    return left;
  }

  parseUnary() {
    if (this.check("-") || this.check("!") || this.check("++") || this.check("--")) {
      const t = this.next();
      return { type: "Unary", op: t.value, expr: this.parseUnary() };
    }
    return this.parsePostfix();
  }

  parsePostfix() {
    let expr = this.parsePrimary();
    for (;;) {
      if (this.check("++") || this.check("--")) {
        const t = this.next();
        expr = { type: "Postfix", op: t.value, expr };
        continue;
      }
      if (this.check("[")) {
        this.next();
        const index = this.parseExpr();
        this.expect("]");
        expr = { type: "Index", obj: expr, index };
        continue;
      }
      if (this.check(".")) {
        this.next();
        const prop = this.expectIdent().value;
        expr = { type: "Member", obj: expr, prop };
        continue;
      }
      if (this.check("(")) {
        // 方法调用：foo(...) 已在 primary 处理；此处处理 obj.method(...)
        this.next();
        const args = [];
        if (!this.check(")")) {
          do { args.push(this.parseExpr()); } while (this.match(","));
        }
        this.expect(")");
        if (expr.type === "Member") {
          expr = { type: "Call", name: expr.prop, args, receiver: expr.obj };
        } else {
          const t = this.peek();
          throw new ParseError(`第 ${t.line} 行：表达式后不能直接调用`, t.line);
        }
        continue;
      }
      break;
    }
    return expr;
  }

  parsePrimary() {
    const t = this.next();
    switch (t.type) {
      case "number": return { type: "Num", value: t.value };
      case "string": return { type: "Str", value: t.value };
      case "char": return { type: "Str", value: t.value };
      case "keyword":
        if (t.value === "true") return { type: "Bool", value: true };
        if (t.value === "false") return { type: "Bool", value: false };
        if (t.value === "new") return this.parseNew();
        throw new ParseError(`第 ${t.line} 行：意外的关键字 "${t.value}"`, t.line);
      case "ident":
        if (this.check("(")) return this.parseCall(t.value);
        return { type: "Var", name: t.value };
      case "op":
        if (t.value === "(") {
          const e = this.parseExpr();
          this.expect(")");
          return e;
        }
        throw new ParseError(`第 ${t.line} 行：意外的符号 "${t.value}"`, t.line);
      default:
        throw new ParseError(`第 ${t.line} 行：意外的 token "${t.value || t.type}"`, t.line);
    }
  }

  parseCall(name) {
    this.expect("(");
    const args = [];
    if (!this.check(")")) {
      do { args.push(this.parseExpr()); } while (this.match(","));
    }
    this.expect(")");
    return { type: "Call", name, args, receiver: null };
  }

  parseNew() {
    // new int[n]  或  new int[]{...}
    const t = this.peek();
    if (!(t.type === "keyword" && TYPE_WORDS.includes(t.value))) {
      throw new ParseError(`第 ${t.line} 行：new 后应跟类型`, t.line);
    }
    this.next(); // 类型
    if (this.match("[")) {
      if (this.check("]")) {
        this.next();
        this.expect("{");
        const values = [];
        if (!this.check("}")) {
          do { values.push(this.parseExpr()); } while (this.match(","));
        }
        this.expect("}");
        return { type: "NewArrayInit", values };
      }
      const size = this.parseExpr();
      this.expect("]");
      return { type: "NewArray", size };
    }
    throw new ParseError(`第 ${t.line} 行：仅支持 new 类型[大小] 或 new 类型[]{...}`, t.line);
  }
}

// 便捷入口：tokens → AST
export function parse(tokens) {
  return new Parser(tokens).parseProgram();
}
