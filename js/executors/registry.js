// ============ registry.js · 语言执行器注册表 ============
// 新增语言 = 注册一个实现 run({code, mode, fn, args}) -> Promise<{logs, result, error}>
// 的执行器 + 添加 content/<语言>/ 课程目录，引擎无需改动。

const executors = new Map();

export function register(lang, executor) {
  executors.set(lang, executor);
}

export function getExecutor(lang) {
  const exec = executors.get(lang);
  if (!exec) throw new Error(`未注册的语言执行器: ${lang}`);
  return exec;
}

export function availableLanguages() {
  return [...executors.keys()];
}
