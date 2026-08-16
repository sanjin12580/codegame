// ============ src/composables/useGame.js · 引擎状态桥接到 Vue ============
import { reactive } from 'vue';
import { engine, courses, levels } from '../game.js';
import { realmProgress, RATING } from '../../js/core/score.js';

const badgeMap = () => Object.fromEntries(engine.badges.map(b => [b.id, b.name]));
const langList = () => Object.values(courses).map(c => ({ name: c.name, skills: c.skills }));

const state = reactive({
  screen: 'world', // 'world' | 'stage'
  level: null,
  realm: '凡人',
  xpPct: 0,
  xpText: '',
  badges: [],
  chapterPanel: null, // { lang, chapter } | null
  result: null,       // 结算数据 | null
});

function syncSave() {
  const { realm, next, curXp, nextXp } = realmProgress(engine.save.xp);
  state.realm = realm;
  state.xpPct = next ? Math.min(100, Math.round(((engine.save.xp - curXp) / (nextXp - curXp)) * 100)) : 100;
  state.xpText = next ? `${engine.save.xp} / ${nextXp}` : `${engine.save.xp} · 大乘圆满`;
  state.badges = engine.badges.filter(b => engine.save.badges.includes(b.id));
}

engine.on('level-loaded', () => {
  state.level = engine.level;
  state.screen = 'stage';
  state.result = null;
  syncSave();
});
engine.on('complete', (p) => {
  state.result = {
    type: 'level',
    level: p.level,
    stars: p.stars,
    rating: RATING[p.stars],
    xpDelta: p.xpDelta,
    newBadges: p.newBadges.map(id => badgeMap()[id] || id),
    isLast: engine.getIndex(p.level.id) >= engine.levels.length - 1,
  };
  syncSave();
});
engine.on('goto-map', () => {
  state.screen = 'world';
  state.result = null;
  state.chapterPanel = null;
});
engine.on('game-complete', (p) => {
  state.result = {
    type: 'completion',
    langs: langList(),
    save: p.save,
    badgeMap: badgeMap(),
    levels: engine.levels,
  };
  syncSave();
});

export function useGame() {
  return {
    state,
    engine,
    courses,
    levels,
    openChapter(lang, chapter) { state.chapterPanel = { lang, chapter }; },
    closeChapter() { state.chapterPanel = null; },
    startLevel(id) { state.chapterPanel = null; engine.startLevel(id); },
    gotoWorld() { engine.gotoMap(); },
    nextLevel() { state.result = null; engine.nextLevel(); },
    restartGame() { state.result = null; engine.restartGame(); },
    syncSave,
  };
}
