<script setup>
import { MProgress, MTag } from 'shuimo-ui';
import { useGame } from '../composables/useGame.js';

const { state } = useGame();
</script>

<template>
  <header class="topbar">
    <div class="brand">
      <span class="brand-mark">☯</span>
      <h1 class="brand-title">仙侠编程录</h1>
      <span class="subtitle">以代码为仙术 · 以修行救苍生</span>
    </div>
    <div class="status">
      <span class="realm">{{ state.realm }}</span>
      <MProgress :value="state.xpPct" :show-info="false" class="xp-progress" />
      <span class="xp-num">{{ state.xpText }}</span>
      <MTag v-for="b in state.badges" :key="b.id" type="confirm" size="small">{{ b.name }}</MTag>
    </div>
  </header>
</template>
