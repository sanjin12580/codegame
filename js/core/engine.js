// ============ engine.js · 关卡状态机 ============
// 纯逻辑（不碰 DOM），通过事件驱动 UI：
//   level-loaded / run-result / quiz-answer / hint / solution / complete / goto-map
// 关卡流转：startLevel → (challenge) runCode / (quiz) submitQuizAnswer → completeLevel → nextLevel

import { loadSave, persistSave, clearSave } from "./storage.js";
import { calcStars, earnedBadges, badgesFor } from "./score.js";
import { assess, evaluateBonus } from "../executors/judge.js";
import { getExecutor } from "../executors/registry.js";

export class Engine {
  constructor({ levels, langNames = {} }) {
    this.levels = levels;
    this.langNames = langNames;
    this.save = loadSave();
    this._listeners = new Map();
    this._idx = -1;
    this._tries = 0;           // 本关失败尝试次数
    this._usedSolution = false;
    this._state = "idle";
    this._quizWrong = 0;
    this._lastOutput = [];     // 最近一次通过时的程序输出
    this._restoreIndex();
  }

  // ---------- 基础 ----------
  get state() { return this._state; }
  get level() { return this._idx >= 0 ? this.levels[this._idx] : null; }
  get levelIndex() { return this._idx; }
  get badges() { return badgesFor(this.levels, this.langNames); }

  on(event, cb) {
    if (!this._listeners.has(event)) this._listeners.set(event, []);
    this._listeners.get(event).push(cb);
  }

  emit(event, payload) {
    for (const cb of this._listeners.get(event) || []) {
      try { cb(payload); } catch (err) { console.error("[engine]", event, err); }
    }
  }

  _restoreIndex() {
    const saved = this.save.currentLevelId;
    const savedIdx = this.getIndex(saved);
    if (savedIdx !== -1) {
      this._idx = savedIdx;
      return;
    }
    const firstIncomplete = this.levels.findIndex(l => !this.save.completed[l.id]);
    this._idx = firstIncomplete === -1 ? 0 : firstIncomplete;
  }

  getIndex(id) { return this.levels.findIndex(l => l.id === id); }
  isUnlocked(id) {
    const idx = this.getIndex(id);
    if (idx <= 0) return true;
    return Boolean(this.save.completed[this.levels[idx - 1].id]);
  }
  isCompleted(id) { return Boolean(this.save.completed[id]); }
  starsOf(id) { const r = this.save.completed[id]; return r ? r.stars : 0; }

  // 当前可解锁的提示层级：0=无 1=hints[0] 2=hints[1] 3=可看答案
  hintLevel() {
    if (this._tries >= 6) return 3;
    if (this._tries >= 4) return 2;
    if (this._tries >= 2) return 1;
    return 0;
  }

  // ---------- 关卡流转 ----------
  startLevel(id) {
    const idx = this.getIndex(id);
    if (idx === -1) throw new Error(`关卡不存在: ${id}`);
    if (!this.isUnlocked(id)) throw new Error(`关卡未解锁: ${id}`);
    this._idx = idx;
    this._tries = 0;
    this._usedSolution = false;
    this._quizWrong = 0;
    this._state = "playing";
    // 重置测验答题状态（q.answered 存于共享关卡数据，重进必须清零，否则无法作答）
    const level = this.levels[idx];
    if (level.type === "quiz") {
      for (const q of level.quiz) q.answered = false;
    }
    this.save.currentLevelId = id;
    persistSave(this.save);
    this.emit("level-loaded", { level, index: idx, save: this.save });
  }

  gotoMap() {
    this.emit("goto-map", { save: this.save });
  }

  // 执行异常兜底：UI 层检测到执行器超时后调用，把状态恢复为可运行
  resetRun() {
    if (this._state === "running") this._state = "playing";
  }

  nextLevel() {
    const next = this.levels[this._idx + 1];
    if (next) this.startLevel(next.id);
    else this.emit("game-complete", { save: this.save });
  }

  // 通关后重新修行：清空存档并回到第一关
  restartGame() {
    clearSave();
    this.save = loadSave();
    this._tries = 0;
    this._usedSolution = false;
    this._quizWrong = 0;
    this._lastOutput = [];
    this._restoreIndex();
    this.startLevel(this.levels[0].id);
  }

  // ---------- 运行判定（lesson / challenge） ----------
  async runCode(code) {
    const level = this.level;
    if (!level || this._state !== "playing") return null;
    this._state = "running";
    const executor = getExecutor(level.lang);
    let outcome;
    try {
      outcome = await executor.run({
        code,
        mode: level.mode || "program",
        fn: level.fn || null,
        args: level.args || [],
        cases: level.mode === "function" ? (level.tests || []) : [],
      });
    } catch (err) {
      outcome = { logs: [], result: undefined, error: { message: String((err && err.message) || err), line: null } };
    }

    if (outcome.error) {
      this._tries++;
      this._state = "playing";
      this.emit("run-result", {
        ok: false,
        error: outcome.error,
        tries: this._tries,
        hintLevel: this.hintLevel(),
        level,
      });
      return { ok: false, error: outcome.error };
    }

    const result = assess(level, outcome);
    if (!result.passed) {
      this._tries++;
      this._state = "playing";
      this.emit("run-result", {
        ok: false,
        details: result.details,
        output: outcome.logs,
        tries: this._tries,
        hintLevel: this.hintLevel(),
        level,
      });
      return { ok: false, details: result.details };
    }

    // 通过：计算奖励目标与星级
    this._lastOutput = outcome.logs || [];
    const bonusMet = (level.bonusGoals || []).map(g => evaluateBonus(g, code));
    const stars = calcStars(
      bonusMet.filter(Boolean).length,
      (level.bonusGoals || []).length,
      this._usedSolution
    );
    this._complete(stars, { bonusMet });
    return { ok: true, stars, bonusMet };
  }

  // ---------- 测验判定（quiz） ----------
  submitQuizAnswer(qIdx, optIdx) {
    const level = this.level;
    if (!level || level.type !== "quiz" || this._state !== "playing") return null;
    const q = level.quiz[qIdx];
    if (!q || q.answered) return null;
    q.answered = true; // 标记已答（UI 依据 result 渲染）
    const ok = optIdx === q.answer;
    if (!ok) this._quizWrong++;
    let done = level.quiz.every(item => item.answered);
    let stars = null;
    if (done) {
      stars = this._quizWrong === 0 ? 3 : this._quizWrong <= 2 ? 2 : 1;
      this._complete(stars, { quizWrong: this._quizWrong });
    }
    this.emit("quiz-answer", { qIdx, optIdx, ok, done, stars, quizWrong: this._quizWrong, level });
    return { ok, done, stars };
  }

  // ---------- 提示 / 答案 ----------
  useHint() {
    const level = this.level;
    const lvl = this.hintLevel();
    if (lvl < 1 || !level.hints || !level.hints.length) return null;
    const hint = level.hints[Math.min(lvl, level.hints.length) - 1];
    this.emit("hint", { hint, hintLevel: lvl, level });
    return hint;
  }

  revealSolution() {
    const level = this.level;
    if (!level.solution) return null;
    this._usedSolution = true;
    this.emit("solution", { solution: level.solution, level });
    return level.solution;
  }

  // ---------- 结算 ----------
  _complete(stars, extra) {
    const level = this.level;
    const prev = this.save.completed[level.id] || null;
    const gainedXp = Math.max(1, Math.round((level.xp || 10) * stars / 3));
    let xpDelta = gainedXp;
    if (prev) {
      const prevXp = Math.max(1, Math.round((level.xp || 10) * prev.stars / 3));
      xpDelta = Math.max(0, gainedXp - prevXp);
    }
    this.save.xp += xpDelta;
    this.save.completed[level.id] = {
      stars: prev ? Math.max(prev.stars, stars) : stars,
      xp: prev ? Math.max(prev.xp, gainedXp) : gainedXp,
      tries: (prev ? prev.tries : 0) + this._tries + 1,
      usedSolution: this._usedSolution || (prev ? prev.usedSolution : false),
    };
    const newBadges = earnedBadges(this.save, this.levels, this.langNames);
    if (newBadges.length) this.save.badges = [...this.save.badges, ...newBadges];
    persistSave(this.save);
    this._state = "complete";
    this.emit("complete", {
      level,
      stars,
      xpDelta,
      newBadges,
      save: this.save,
      output: this._lastOutput || [],
      bonusMet: extra ? extra.bonusMet : null,
    });
  }
}
