import Phaser from "phaser";
import MainScene from "./MainScene";

export function createGame(parent) {
  return new Phaser.Game({
    type: Phaser.AUTO,
    width: 800,
    height: 350,
    parent,
    scene: [MainScene],
    backgroundColor: "#87ceeb",
  });
}