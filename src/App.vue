<script setup>
import { useGame } from './composables/useGame.js';
import TopBar from './components/TopBar.vue';
import WorldScreen from './components/WorldScreen.vue';
import StageScreen from './components/StageScreen.vue';
import ChapterPanel from './components/ChapterPanel.vue';
import ResultModal from './components/ResultModal.vue';

const { state } = useGame();
</script>

<template>
  <div class="app">
    <TopBar />
    <main class="app-main">
      <WorldScreen v-show="state.screen === 'world'" />
      <StageScreen v-show="state.screen === 'stage'" />
    </main>
    <ChapterPanel />
    <ResultModal />
  </div>
</template>
