import Phaser from "phaser";
import { useGameStore } from "../stores/gameStore";

export default class MainScene extends Phaser.Scene {
  constructor() {
    super("MainScene");
  }

  create() {
    this.gameStore = useGameStore();

    this.holes = [];

    const positions = [
      [200, 100],
      [400, 100],
      [600, 100],
      [200, 250],
      [400, 250],
      [600, 250],
    ];

    positions.forEach(([x, y]) => {
      const hole = this.add.circle(x, y, 50, 0x333333);

      this.holes.push(hole);
    });

    this.spawnTimer = this.time.addEvent({
      delay: 2000,
      callback: this.spawnMole,
      callbackScope: this,
      loop: true,
    });

    this.gameTimer = this.time.addEvent({
      delay: 1000,
      callback: () => {
        this.gameStore.decreaseTime();

        if (this.gameStore.gameOver) {
          this.endGame();
        }
      },
      loop: true,
    });
  }

  spawnMole() {
    if (this.gameStore.gameOver) {
      return;
    }

    if (this.mole) {
      this.mole.destroy();

    //   this.gameStore.loseLife();
    }

    const hole =
      Phaser.Utils.Array.GetRandom(this.holes);

    this.mole = this.add.circle(
      hole.x,
      hole.y,
      35,
      0x8b4513
    );

    this.mole.setInteractive();

    this.mole.on("pointerdown", () => {
      this.gameStore.increaseScore();

      this.mole.destroy();
      this.mole = null;
    });

    this.tweens.add({
      targets: this.mole,
      scale: 1.2,
      duration: 150,
      yoyo: true,
    });
  }

  endGame() {
    this.spawnTimer.remove();
    this.gameTimer.remove();

    this.add.text(
      250,
      250,
      "GAME OVER",
      {
        fontSize: "48px",
      }
    );
  }
}