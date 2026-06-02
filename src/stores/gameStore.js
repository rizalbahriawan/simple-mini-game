import { defineStore } from "pinia";

export const useGameStore = defineStore("game", {
  state: () => ({
    score: 0,
    lives: 3,
    timeLeft: 100,
    gameOver: false,
  }),

  actions: {
    increaseScore(amount = 1) {
      this.score += amount;
    },

    loseLife() {
      this.lives--;

      if (this.lives <= 0) {
        this.gameOver = true;
      }
    },

    decreaseTime() {
      this.timeLeft--;

      if (this.timeLeft <= 0) {
        this.gameOver = true;
      }
    },

    reset() {
      this.score = 0;
      this.lives = 3;
      this.timeLeft = 100;
      this.gameOver = false;
    },
  },
});