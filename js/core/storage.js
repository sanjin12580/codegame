// ============ storage.js · 存档读写 ============
// 使用 localStorage 保存：进度 / 每关星级 / XP / 徽章 / 当前关卡
// 存档损坏或版本升级时安全重置。

const KEY = "codegame.save.v1";
const VERSION = 1;

export function defaultSave() {
  return {
    version: VERSION,
    currentLevelId: null,      // 当前进行中的关卡
    completed: {},             // { "js-1-1": { stars, xp, tries, usedSolution } }
    xp: 0,
    badges: [],                // 徽章 id 列表
  };
}

export function loadSave() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultSave();
    const data = JSON.parse(raw);
    if (!data || typeof data !== "object" || data.version !== VERSION) {
      return resetSave("存档版本不兼容，已重置");
    }
    // 结构兜底：缺失字段补默认
    const base = defaultSave();
    return {
      ...base,
      ...data,
      completed: data.completed && typeof data.completed === "object" ? data.completed : {},
      badges: Array.isArray(data.badges) ? data.badges : [],
    };
  } catch {
    return resetSave("存档已损坏，已重置");
  }
}

export function persistSave(save) {
  try {
    localStorage.setItem(KEY, JSON.stringify(save));
    return true;
  } catch {
    return false;
  }
}

export function resetSave(reason) {
  const fresh = defaultSave();
  if (reason) {
    try { console.warn("[存档]", reason); } catch { /* noop */ }
  }
  persistSave(fresh);
  return fresh;
}

export function clearSave() {
  try { localStorage.removeItem(KEY); } catch { /* noop */ }
  return defaultSave();
}
