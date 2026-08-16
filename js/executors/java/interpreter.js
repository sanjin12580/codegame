// ============ executors/java/interpreter.js · 解释执行 ============
// 执行 AST：作用域环境、方法调用、System.out.println 捕获、步数计数防死循环。

export class RuntimeError extends Error {
  constructor(msg) {
    super(msg);
    this.name = "RuntimeError";
  }
}

class ReturnSignal {
  constructor(value) { this.value = value; }
}

class Env {
  constructor(parent) {
    this.parent = parent;
    this.vars = new Map();
  }
  define(name, value) { this.vars.set(name, value); }
  get(name) {
    if (this.vars.has(name)) return this.vars.get(name);
    if (this.parent) return this.parent.get(name);
    throw new RuntimeError(`未定义的变量 "${name}"`);
  }
  set(name, value) {
    if (this.vars.has(name)) { this.vars.set(name, value); return; }
    if (this.parent) { this.parent.set(name, value); return; }
    throw new RuntimeError(`未定义的变量 "${name}"`);
  }
}

function defaultForType(t) {
  if (t.isArr) return [];
  switch (t.name) {
    case "int":
    case "double": return 0;
    case "boolean": return false;
    case "String":
    case "char": return "";
    default: return 0;
  }
}

export class Interpreter {
  constructor(ast, { maxSteps = 100000 } = {}) {
    this.ast = ast;
    this.maxSteps = maxSteps;
    this.steps = 0;
    this.logs = [];
    this.methods = new Map();
    for (const m of ast.methods) {
      if (this.methods.has(m.name)) throw new RuntimeError(`方法 "${m.name}" 重复定义`);
      this.methods.set(m.name, m);
    }
  }

  tick() {
    if (++this.steps > this.maxSteps) {
      throw new RuntimeError(`灵力运转陷入死循环（超过 ${this.maxSteps} 步）！请检查循环条件，务必让循环能够终止。`);
    }
  }

  // 执行 main（program 模式）；无 main 时返回
  runMain() {
    const main = this.methods.get("main");
    if (main) this._call(main, []);
  }

  // 调用用户方法（function 模式）
  callMethod(name, args) {
    const m = this.methods.get(name);
    if (!m) throw new RuntimeError(`未定义的方法 "${name}"`);
    return this._call(m, args);
  }

  _call(method, args) {
    this.tick();
    const env = new Env(null);
    method.params.forEach((p, i) => env.define(p.name, args[i]));
    try {
      this._execBlock(method.body, env);
    } catch (e) {
      if (e instanceof ReturnSignal) return e.value;
      throw e;
    }
    return undefined;
  }

  _execBlock(block, env) {
    for (const stmt of block.stmts) this._execStmt(stmt, env);
  }

  _execStmt(stmt, env) {
    this.tick();
    switch (stmt.type) {
      case "VarDecl":
        this._execVarDecl(stmt, env);
        break;
      case "Assign":
        this._execAssign(stmt, env);
        break;
      case "If": {
        if (this._truthy(this._eval(stmt.test, env))) this._execBlock(stmt.then, env);
        else if (stmt.else) this._execBlock(stmt.else, env);
        break;
      }
      case "While": {
        while (this._truthy(this._eval(stmt.test, env))) {
          this._execBlock(stmt.body, env);
        }
        break;
      }
      case "For": {
        const forEnv = new Env(env);
        if (stmt.init) {
          if (stmt.init.type === "VarDecl") this._execVarDecl(stmt.init, forEnv);
          else this._eval(stmt.init, forEnv);
        }
        while (true) {
          if (stmt.test && !this._truthy(this._eval(stmt.test, forEnv))) break;
          this._execBlock(stmt.body, forEnv);
          if (stmt.update) this._eval(stmt.update, forEnv);
        }
        break;
      }
      case "Return":
        throw new ReturnSignal(stmt.arg ? this._eval(stmt.arg, env) : undefined);
      case "Print": {
        const v = stmt.arg ? this._eval(stmt.arg, env) : "";
        this.logs.push(this._str(v));
        break;
      }
      case "ExprStmt":
        this._eval(stmt.expr, env);
        break;
      default:
        throw new RuntimeError(`不支持的语句类型 ${stmt.type}`);
    }
  }

  _execVarDecl(stmt, env) {
    const value = stmt.init ? this._eval(stmt.init, env) : defaultForType(stmt.varType);
    env.define(stmt.name, value);
  }

  _execAssign(stmt, env) {
    const nv0 = this._eval(stmt.value, env);
    if (stmt.index !== null) {
      const arr = env.get(stmt.name);
      const idx = this._eval(stmt.index, env);
      const old = arr[idx];
      arr[idx] = stmt.op === "=" ? nv0 : this._applyAssign(stmt.op, old, nv0);
      return arr[idx];
    }
    const old = env.get(stmt.name);
    const nv = stmt.op === "=" ? nv0 : this._applyAssign(stmt.op, old, nv0);
    env.set(stmt.name, nv);
    return nv;
  }

  _applyAssign(op, a, b) {
    switch (op) {
      case "+=": return this._add(a, b);
      case "-=": return a - b;
      case "*=": return a * b;
      case "/=": return this._div(a, b);
      default: return b;
    }
  }

  // ---------- 表达式求值 ----------
  _eval(expr, env) {
    this.tick();
    switch (expr.type) {
      case "Num": return expr.value;
      case "Str": return expr.value;
      case "Bool": return expr.value;
      case "Var": return env.get(expr.name);
      case "Assign": return this._execAssign(expr, env);
      case "Bin": return this._evalBin(expr, env);
      case "Unary": return this._evalUnary(expr, env);
      case "Postfix": return this._evalPostfix(expr, env);
      case "Call": return this._evalCall(expr, env);
      case "Index": {
        const arr = this._eval(expr.obj, env);
        const i = this._eval(expr.index, env);
        if (i < 0 || i >= arr.length) throw new RuntimeError(`数组索引越界：${i}`);
        return arr[i];
      }
      case "NewArray": {
        const n = this._eval(expr.size, env);
        return new Array(n).fill(0);
      }
      case "NewArrayInit":
        return expr.values.map(v => this._eval(v, env));
      case "Member": {
        const obj = this._eval(expr.obj, env);
        if (expr.prop === "length") {
          if (Array.isArray(obj)) return obj.length;
          if (typeof obj === "string") return obj.length;
        }
        throw new RuntimeError(`不支持的属性 .${expr.prop}`);
      }
      default:
        throw new RuntimeError(`不支持的表达式类型 ${expr.type}`);
    }
  }

  _evalBin(expr, env) {
    const a = this._eval(expr.left, env);
    const b = this._eval(expr.right, env);
    switch (expr.op) {
      case "+": return this._add(a, b);
      case "-": return a - b;
      case "*": return a * b;
      case "/": return this._div(a, b);
      case "%": return a % b;
      case "==": return this._eq(a, b);
      case "!=": return !this._eq(a, b);
      case "<": return a < b;
      case "<=": return a <= b;
      case ">": return a > b;
      case ">=": return a >= b;
      case "&&": return this._truthy(a) && this._truthy(b);
      case "||": return this._truthy(a) || this._truthy(b);
      default: throw new RuntimeError(`不支持的运算符 ${expr.op}`);
    }
  }

  _evalUnary(expr, env) {
    const op = expr.op;
    if (op === "!") return !this._truthy(this._eval(expr.expr, env));
    if (op === "-") return -this._eval(expr.expr, env);
    if (op === "++") { const nv = this._readRef(expr.expr, env) + 1; this._writeRef(expr.expr, nv, env); return nv; }
    if (op === "--") { const nv = this._readRef(expr.expr, env) - 1; this._writeRef(expr.expr, nv, env); return nv; }
    throw new RuntimeError(`不支持的一元运算符 ${op}`);
  }

  _evalPostfix(expr, env) {
    const old = this._readRef(expr.expr, env);
    const nv = expr.op === "++" ? old + 1 : old - 1;
    this._writeRef(expr.expr, nv, env);
    return old;
  }

  _evalCall(expr, env) {
    if (expr.receiver) {
      const recv = this._eval(expr.receiver, env);
      if (typeof recv === "string" && expr.name === "length") return recv.length;
      if (Array.isArray(recv) && expr.name === "length") return recv.length;
      throw new RuntimeError(`不支持的方法调用 .${expr.name}()`);
    }
    const args = expr.args.map(a => this._eval(a, env));
    return this.callMethod(expr.name, args);
  }

  _readRef(ref, env) {
    if (ref.type === "Var") return env.get(ref.name);
    if (ref.type === "Index") {
      const arr = this._eval(ref.obj, env);
      return arr[this._eval(ref.index, env)];
    }
    throw new RuntimeError("无法读取该位置的值");
  }

  _writeRef(ref, value, env) {
    if (ref.type === "Var") { env.set(ref.name, value); return; }
    if (ref.type === "Index") {
      const arr = this._eval(ref.obj, env);
      arr[this._eval(ref.index, env)] = value;
      return;
    }
    throw new RuntimeError("无法写入该位置");
  }

  // ---------- 类型运算 ----------
  _add(a, b) {
    if (typeof a === "string" || typeof b === "string") return this._str(a) + this._str(b);
    return a + b;
  }
  _div(a, b) {
    if (b === 0) throw new RuntimeError("除数不能为 0");
    if (Number.isInteger(a) && Number.isInteger(b)) return Math.trunc(a / b);
    return a / b;
  }
  _eq(a, b) {
    if (typeof a === "string" || typeof b === "string") return this._str(a) === this._str(b);
    return a === b;
  }
  _truthy(v) { return Boolean(v); }
  _str(v) {
    if (typeof v === "string") return v;
    if (typeof v === "boolean") return v ? "true" : "false";
    if (typeof v === "number") return String(v);
    if (Array.isArray(v)) return "[" + v.map(x => this._str(x)).join(", ") + "]";
    if (v === undefined) return "";
    return String(v);
  }
}
