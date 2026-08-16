<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue';
import { drawSprite } from '../../js/game/sprites.js';

const props = defineProps({ lines: { type: Array, default: () => [] } });
const emit = defineEmits(['done']);

const idx = ref(0);
const typed = ref('');
const avatarEl = ref(null);
let timer = null;
let typingDone = false;

const cur = computed(() => props.lines[idx.value] || null);

watch(() => props.lines, (v) => {
  idx.value = 0;
  if (v && v.length) startLine(0);
}, { immediate: true });

function startLine(i) {
  idx.value = i;
  typed.value = '';
  typingDone = false;
  const full = cur.value?.text || '';
  nextTick(drawAvatar);
  let n = 0;
  clearInterval(timer);
  timer = setInterval(() => {
    n++;
    typed.value = full.slice(0, n);
    if (n >= full.length) { clearInterval(timer); typingDone = true; }
  }, 18);
}

function drawAvatar() {
  const cv = avatarEl.value;
  if (!cv) return;
  const ctx = cv.getContext('2d');
  ctx.clearRect(0, 0, cv.width, cv.height);
  if (cur.value?.sprite) drawSprite(ctx, cur.value.sprite, 0, 0, { scale: 1 });
}

function advance() {
  if (!typingDone) { typed.value = cur.value?.text || ''; typingDone = true; clearInterval(timer); return; }
  if (idx.value < props.lines.length - 1) startLine(idx.value + 1);
  else emit('done');
}

function onKey(e) {
  const k = e.key.toLowerCase();
  if (k === 'e' || k === 'enter' || k === ' ') { e.preventDefault(); advance(); }
}

onMounted(() => window.addEventListener('keydown', onKey));
onBeforeUnmount(() => { window.removeEventListener('keydown', onKey); clearInterval(timer); });
</script>

<template>
  <div class="game-dialog" v-if="cur">
    <div class="dialog-inner">
      <canvas ref="avatarEl" width="28" height="28" class="dialog-avatar"></canvas>
      <div class="dialog-body">
        <div class="dialog-speaker">{{ cur.speaker }}</div>
        <div class="dialog-text">{{ typed }}</div>
        <div class="dialog-hint">按 E / 回车 继续</div>
      </div>
    </div>
  </div>
</template>
