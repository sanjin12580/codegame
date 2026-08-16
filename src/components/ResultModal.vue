<script setup>
import { computed } from 'vue';
import { MDialog, MButton } from 'shuimo-ui';
import { useGame } from '../composables/useGame.js';

const { state, nextLevel, gotoWorld, restartGame } = useGame();
const visible = computed(() => !!state.result);
</script>

<template>
  <MDialog :visible="visible" :mask="{ show: true, clickClose: false }">
    <div class="result-modal">
      <!-- 关卡结算 -->
      <template v-if="state.result?.type === 'level'">
        <div class="stars">
          <span v-for="i in 3" :key="i" class="star" :class="{ on: i <= state.result.stars }">★</span>
        </div>
        <h2>{{ state.result.isLast ? '大功告成！' : '过关！' }}</h2>
        <p>{{ state.result.level.title }} · {{ state.result.rating }}</p>
        <p class="xp">修为 +{{ state.result.xpDelta }}</p>
        <p v-if="state.result.newBadges.length" class="badge">
          获得徽章：{{ state.result.newBadges.join('、') }}
        </p>
        <div class="actions">
          <MButton type="default" text="回到宗门" @click="gotoWorld" />
          <MButton type="primary" :text="state.result.isLast ? '完成修行' : '下一关'" @click="nextLevel" />
        </div>
      </template>

      <!-- 通关技能面板 -->
      <template v-else-if="state.result?.type === 'completion'">
        <div class="stars">🏅</div>
        <h2>拯救世界！</h2>
        <div class="skill-list">
          <div v-for="lang in state.result.langs" :key="lang.name" class="skill-group">
            <div class="skill-head">已掌握「{{ lang.name }}」仙术技能</div>
            <span v-for="s in lang.skills" :key="s" class="skill-chip">✓ {{ s }}</span>
          </div>
        </div>
        <p class="xp">
          关卡 {{ Object.keys(state.result.save.completed).length }}/{{ state.result.levels.length }}
          · 修为 {{ state.result.save.xp }}
        </p>
        <div class="actions">
          <MButton type="default" text="回到宗门" @click="gotoWorld" />
          <MButton type="primary" text="重新修行" @click="restartGame" />
        </div>
      </template>
    </div>
  </MDialog>
</template>
