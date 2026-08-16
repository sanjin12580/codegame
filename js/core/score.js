// ============ score.js · XP / 法器评级 / 境界 / 徽章 ============

// 修为境界表：境界名 -> 所需累计 XP
export const REALMS = [
  { name: "凡人",   xp: 0 },
  { name: "练气",   xp: 20 },
  { name: "筑基",   xp: 60 },
  { name: "金丹",   xp: 120 },
  { name: "元婴",   xp: 200 },
  { name: "化神",   xp: 300 },
  { name: "大乘",   xp: 500 },
];

// 法器评级（星级）
export const RATING = {
  1: "下品法器",
  2: "中品法器",
  3: "上品法器",
};

export function realmFor(xp) {
  let realm = REALMS[0];
  for (const r of REALMS) {
    if (xp >= r.xp) realm = r;
    else break;
  }
  return realm;
}

// 当前境界进度：[当前境界名, 下一境界名, 当前境界起点XP, 下一境界所需XP]
export function realmProgress(xp) {
  let idx = 0;
  for (let i = 0; i < REALMS.length; i++) {
    if (xp >= REALMS[i].xp) idx = i;
  }
  const cur = REALMS[idx];
  const next = REALMS[idx + 1] || null;
  return { realm: cur.name, next: next ? next.name : null, curXp: cur.xp, nextXp: next ? next.xp : cur.xp };
}

// 星级结算：主目标过 = 1 星，每个奖励目标 +1 星
// 无隐藏目标（maxBonus=0）的关卡通过即满 3 星（教学关）
// usedSolution: 看过参考答案则封顶 1 星
export function calcStars(bonusMetCount, maxBonus, usedSolution) {
  let stars;
  if (maxBonus === 0) {
    stars = 3;
  } else {
    stars = 1 + bonusMetCount;
    stars = Math.min(stars, 1 + maxBonus, 3);
  }
  if (usedSolution) stars = Math.min(stars, 1);
  return stars;
}

// 全局成就徽章（语言无关）
const GLOBAL_BADGES = [
  { id: "first-blood",   name: "首战告捷", desc: "通过第一关", check: p => p.completedCount >= 1 },
  { id: "perfectionist", name: "器成上品", desc: "任一关获得 3 星", check: p => p.maxStars >= 3 },
  { id: "grandmaster",   name: "救世者",   desc: "通关全部语言课程", check: p => p.allCompleted },
];

// 语言显示名映射由 content 层提供，score 层不硬编码语言名
export function badgesFor(levels, langNames = {}) {
  const langs = [...new Set(levels.map(l => l.lang))];
  const list = [...GLOBAL_BADGES];
  for (const l of langs) {
    const name = langNames[l] || l;
    list.push({
      id: `${l}-master`,
      name: `${name}宗师`,
      desc: `通关 ${name} 全部关卡`,
      check: p => Boolean(p.langStats[l] && p.langStats[l].allCompleted),
    });
  }
  return list;
}

// 构建进度统计（含按语言维度）
function buildProgress(save, levels) {
  const completed = save.completed;
  const completedCount = Object.keys(completed).length;
  let maxStars = 0;
  const langStats = {};
  for (const lv of levels) {
    if (!langStats[lv.lang]) langStats[lv.lang] = { total: 0, done: 0, stars: 0 };
    langStats[lv.lang].total++;
    const rec = completed[lv.id];
    if (rec) {
      langStats[lv.lang].done++;
      langStats[lv.lang].stars += rec.stars;
      maxStars = Math.max(maxStars, rec.stars);
    }
  }
  for (const k in langStats) {
    langStats[k].allCompleted = langStats[k].done >= langStats[k].total;
  }
  const allCompleted = completedCount >= levels.length && levels.length > 0;
  return { completedCount, maxStars, allCompleted, langStats };
}

// 依据存档计算徽章达成情况；返回新获得的徽章 id 列表
export function earnedBadges(save, levels, langNames = {}) {
  const progress = buildProgress(save, levels);
  return badgesFor(levels, langNames)
    .filter(b => !save.badges.includes(b.id))
    .filter(b => b.check(progress))
    .map(b => b.id);
}
