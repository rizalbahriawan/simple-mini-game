<template>
    <v-row>
      <v-btn
        size="small"
        icon="mdi-arrow-left"
        color="secondary"
        variant="plain"
      @click="$router.push('/')"
        >
        </v-btn>
        <v-btn color="primary"  @click="startGame()">START</v-btn>
    </v-row>
    
    <div ref="gameContainer"></div>
    <div class="my-10" v-if="!gameStore.gameOver">
        <div>Score: {{ gameStore.score }}</div>
        <div>Lives: {{ gameStore.lives }}</div>
        <div>Time: {{ gameStore.timeLeft }}</div>

        <div v-if="gameStore.gameOver">
        GAME OVER
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import { createGame } from "../game/Game";
import { useGameStore } from "../stores/gameStore";

const gameStore = useGameStore();
const gameContainer = ref(null);
let game = null;

onMounted(() => {
//   game = createGame(gameContainer.value);
});

function startGame() {
  game = createGame(gameContainer.value);
}

onUnmounted(() => {
  if (game) {
    game.destroy(true);
  }
});
</script>