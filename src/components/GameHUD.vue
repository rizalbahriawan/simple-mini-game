<template>
  <div class="hud">
    <div>Score: {{ game.score }}</div>
    <div>Lives: {{ game.lives }}</div>
    <div>Time: {{ game.timeLeft }}</div>

    <div v-if="game.gameOver">
      GAME OVER
    </div>
  </div>
</template>

<script setup>
import { useGameStore } from "../stores/gameStore";

const game = useGameStore();
</script>

<style scoped>
.hud {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 999;
  background: white;
  padding: 10px;
}
</style>