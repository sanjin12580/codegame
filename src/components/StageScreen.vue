<script setup>
import { ref, reactive, computed, watch, onMounted } from 'vue';
import { MButton } from 'shuimo-ui';
import { useGame } from '../composables/useGame.js';
import { drawSprite } from '../../js/game/sprites.js';
import CodeEditor from './CodeEditor.vue';

const { state, engine, gotoWorld } = useGame();

const code = ref('');
const consoleLines = ref([]);
const feedback = ref(null);
const solution = ref('');
const showSolution = ref(false);
const quizState = reactive({});
const fxEl = ref(null);

// 关卡切换时重置
watch(() => state.level, (lv) => {
  if (!lv) return;
  code.value = lv.starterCode || '';
  consoleLines.value = [];
  feedback.value = null;
  solution.value = '';
  showSolution.value = false;
  Object.keys(quizState).forEach(k => delete quizState[k]);
}, { immediate: true });

const isCode = computed(() => state.level && (state.level.type === 'lesson' || state.level.type === 'challenge'));
const isLesson = computed(() => state.level?.type === 'lesson');
const isChallenge = computed(() => state.level?.type === 'challenge');
const isQuiz = computed(() => state.level?.type === 'quiz');
const ext = computed(() => ({ javascript: 'js', java: 'java', python: 'py' }[state.level?.lang] || 'js'));

function run() {
  if (!state.level || engine.state !== 'playing') return;
  consoleLines.value = [{ text: '⚡ 仙术施展中……', cls: '' }];
  feedback.value = null;
  engine.runCode(code.value);
}

function onRunResult(p) {
  if (p.error) {
    consoleLines.value = p.error.line != null
      ? [{ text: `第 ${p.error.line} 行附近出错：${p.error.message}`, cls: 'err' }]
      : [{ text: `出错：${p.error.message}`, cls: 'err' }];
    feedback.value = { text: `仙术失败：${p.error.message}`, cls: 'fail' };
    playFailFx();
  } else {
    consoleLines.value = (p.output || []).map(l => ({ text: l, cls: '' }));
    const failed = (p.details || []).filter(d => !d.ok);
    const lines = failed.map(d => `✗ ${d.name}\n  实际输出：${d.got}`).join('\n');
    feedback.value = { text: `未能通过考验（第 ${p.tries} 次尝试）：\n${lines}`, cls: 'fail' };
    playFailFx();
  }
}

function onQuizAnswer(p) {
  quizState[p.qIdx] = { answered: true, ok: p.ok, selected: p.optIdx, correct: p.level.quiz[p.qIdx].answer };
  if (!p.ok && !p.done) {
    const answered = p.level.quiz.filter(q => q.answered).length;
    feedback.value = { text: `此问答错了（正确答案已标绿）。已答 ${answered}/${p.level.quiz.length} 题，请继续。`, cls: 'fail' };
  }
}

function onSolution(p) { solution.value = p.solution; showSolution.value = true; }
function revealSolution() { engine.revealSolution(); }
function applySolution() { code.value = solution.value; showSolution.value = false; }
function resetCode() { code.value = state.level.starterCode || ''; }
function submitQuiz(qIdx, optIdx) { engine.submitQuizAnswer(qIdx, optIdx); }
function optClass(qIdx, optIdx) {
  const s = quizState[qIdx];
  if (!s || !s.answered) return '';
  if (optIdx === s.correct) return 'correct';
  if (optIdx === s.selected) return 'wrong';
  return '';
}

onMounted(() => {
  engine.on('run-result', onRunResult);
  engine.on('quiz-answer', onQuizAnswer);
  engine.on('solution', onSolution);
  engine.on('complete', playSuccessFx);
});

// ---------- 演出动画 ----------
function playSuccessFx() {
  const cv = fxEl.value;
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const frames = 55;
  let f = 0;
  const cx = cv.width / 2, cy = cv.height / 2;
  function tick() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    const t = f / frames;
    drawSprite(ctx, 'portal', cx - 32, cy - 28 + Math.sin(t * 9) * 2, { scale: 2, alpha: Math.min(1, t * 2.2) });
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2 + t * 2.5;
      const r = 26 + t * 46;
      ctx.globalAlpha = Math.max(0, 1 - t);
      ctx.fillStyle = i % 3 === 0 ? '#6fa89a' : '#b5894f';
      ctx.fillRect(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 0.55, 3, 3);
    }
    ctx.globalAlpha = 1;
    f++;
    if (f < frames) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function playFailFx() {
  const cv = fxEl.value;
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const frames = 18;
  let f = 0;
  function tick() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    if (f % 4 < 2) {
      ctx.fillStyle = 'rgba(168, 50, 42, 0.30)';
      ctx.fillRect(0, 0, cv.width, cv.height);
      drawSprite(ctx, 'barrier', cv.width / 2 - 48, cv.height / 2 - 20, { scale: 2, alpha: 0.7 });
    }
    f++;
    if (f < frames) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}
</script>

<template>
  <div class="stage-screen">
    <div class="stage-head">
      <MButton type="default" text="← 返回宗门" @click="gotoWorld" />
    </div>

    <div class="stage-content" v-if="state.level">
      <canvas ref="fxEl" width="640" height="96" class="stage-fx"></canvas>
      <!-- 剧情 -->
      <div class="stage-panel story-box">
        <span class="story-avatar">🧙</span>
        <span class="stage-story">{{ state.level.story }}</span>
      </div>

      <!-- 教程 -->
      <div class="stage-panel" v-if="isLesson">
        <template v-for="c in state.level.concept" :key="c.heading">
          <h3 class="concept-head">{{ c.heading }}</h3>
          <p v-html="c.body"></p>
          <pre v-if="c.code" class="sample-code">{{ c.code }}</pre>
        </template>
      </div>

      <!-- 任务 -->
      <div class="stage-panel" v-if="isChallenge">
        <h2 class="task-title">{{ state.level.title }}</h2>
        <p class="task-desc" v-html="state.level.task"></p>
        <div class="bonus-item" v-for="g in state.level.bonusGoals" :key="g.name">✦ {{ g.name }}</div>
      </div>

      <!-- 测验 -->
      <div class="stage-panel" v-if="isQuiz">
        <h2 class="task-title">{{ state.level.title }}</h2>
        <div class="quiz-q" v-for="(q, qIdx) in state.level.quiz" :key="qIdx">
          <p class="q-text" v-html="`${qIdx + 1}. ${q.question}`"></p>
          <button
            v-for="(opt, optIdx) in q.options"
            :key="optIdx"
            class="quiz-opt"
            :class="optClass(qIdx, optIdx)"
            :disabled="quizState[qIdx]?.answered"
            @click="submitQuiz(qIdx, optIdx)"
          >{{ opt }}</button>
        </div>
      </div>

      <!-- 编辑器 + 控制台 -->
      <template v-if="isCode">
        <div class="stage-panel editor-panel">
          <div class="editor-head">
            <span class="filename">code.{{ ext }}</span>
            <div class="editor-actions">
              <MButton type="default" text="重置" @click="resetCode" />
              <MButton type="default" text="查看答案" @click="revealSolution" />
              <MButton type="primary" text="⚡ 运行仙术" @click="run" />
            </div>
          </div>
          <CodeEditor v-model="code" @run="run" />
        </div>
        <div class="stage-panel console-panel">
          <div class="console-head">灵力流转 · 输出</div>
          <pre class="console-output"><template v-for="(l, i) in consoleLines" :key="i"><span :class="l.cls">{{ l.text }}</span>{{ '\n' }}</template></pre>
        </div>
      </template>

      <!-- 答案 -->
      <div class="stage-panel solution-box" v-if="showSolution">
        <p>📜 参考答案（看过答案后本关最高只得下品）：</p>
        <pre class="sample-code">{{ solution }}</pre>
        <MButton v-if="isCode" type="default" text="填入参考答案" @click="applySolution" />
      </div>

      <!-- 反馈 -->
      <div class="stage-panel feedback-box" :class="feedback?.cls" v-if="feedback">{{ feedback.text }}</div>
    </div>
  </div>
</template>
