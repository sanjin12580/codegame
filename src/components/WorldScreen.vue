<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { Game } from '../../js/game/engine.js';
import { World } from '../../js/game/world.js';
import { useGame } from '../composables/useGame.js';
import DialogBox from './DialogBox.vue';

const { levels, openChapter } = useGame();
const canvasEl = ref(null);
const dialogLines = ref([]);

let game = null;
let world = null;

const LANG_CFG = {
  javascript: { sx: 2, y: 14, sprite: 'stele' },
  python: { sx: 22, y: 18, sprite: 'portal' },
  java: { sx: 12, y: 4, sprite: 'scroll' },
};

function buildChapters() {
  const seen = new Map();
  for (const lv of levels) {
    const key = `${lv.lang}:${lv.chapter}`;
    if (!seen.has(key)) seen.set(key, lv);
  }
  return [...seen.values()].map((lv) => {
    const cfg = LANG_CFG[lv.lang] || LANG_CFG.javascript;
    return {
      lang: lv.lang, chapter: lv.chapter, sprite: cfg.sprite,
      x: (cfg.sx + lv.chapter * 2) * 16, y: cfg.y * 16,
    };
  });
}

onMounted(() => {
  world = new World({
    chapters: buildChapters(),
    onEnterChapter: (lang, chapter) => openChapter(lang, chapter),
    onDialog: (lines) => { dialogLines.value = lines; },
  });
  game = new Game(canvasEl.value, world);
  game.start();
});

onBeforeUnmount(() => {
  if (game) game.stop();
});

function onDialogDone() {
  dialogLines.value = [];
  if (world) world.endDialog();
}
</script>

<template>
  <div class="world-screen">
    <div class="world-stage">
      <canvas ref="canvasEl" width="640" height="360"></canvas>
      <DialogBox v-if="dialogLines.length" :lines="dialogLines" @done="onDialogDone" />
    </div>
    <div class="world-hint">WASD / 方向键 移动 · E / 空格 与石碑、法阵、卷轴或 NPC 交互</div>
  </div>
</template>
