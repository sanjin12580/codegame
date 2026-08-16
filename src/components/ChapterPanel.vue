<script setup>
import { MButton, MDialog } from 'shuimo-ui';
import { useGame } from '../composables/useGame.js';

const { state, engine, courses, startLevel, closeChapter } = useGame();

const CHAPTER_NAMES = {
  0: '序章·启程', 1: '第一章', 2: '第二章', 3: '第三章', 4: '第四章',
  5: '第五章', 6: '第六章', 7: '第七章', 8: '第八章',
};
const TYPE_ICONS = { lesson: '📖', challenge: '⚔️', quiz: '❓' };

function panelLevels() {
  if (!state.chapterPanel) return [];
  const { lang, chapter } = state.chapterPanel;
  return engine.levels.filter(l => l.lang === lang && l.chapter === chapter);
}
function panelTitle() {
  if (!state.chapterPanel) return '';
  const c = courses[state.chapterPanel.lang];
  return `${c ? c.title : state.chapterPanel.lang} · ${CHAPTER_NAMES[state.chapterPanel.chapter] || ''}`;
}
function stars(lv) {
  const r = engine.save.completed[lv.id];
  const n = r ? r.stars : 0;
  return '★'.repeat(n) + '☆'.repeat(3 - n);
}
</script>

<template>
  <MDialog
    :visible="!!state.chapterPanel"
    @update:visible="v => { if (!v) closeChapter(); }"
  >
    <div class="chapter-panel">
      <h2>{{ panelTitle() }}</h2>
      <div class="chapter-levels">
        <button
          v-for="lv in panelLevels()"
          :key="lv.id"
          class="level-node"
          :class="{ locked: !engine.isUnlocked(lv.id) }"
          :disabled="!engine.isUnlocked(lv.id)"
          @click="startLevel(lv.id)"
        >
          <span class="lv-type">{{ TYPE_ICONS[lv.type] || '' }}</span>
          <span class="lv-title">{{ lv.title }}</span>
          <span class="lv-stars">{{ stars(lv) }}</span>
        </button>
      </div>
      <MButton type="default" text="返回宗门" @click="closeChapter" />
    </div>
  </MDialog>
</template>
