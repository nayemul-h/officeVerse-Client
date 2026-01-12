import Phaser from "phaser";
import GameState from "../state/GameState";

export default class LoginScene extends Phaser.Scene {
  constructor() {
    super("LoginScene");
  }

  create() {
    this.add.text(380, 220, "Enter Name", { color: "#fff" });

    const name = prompt("Enter your name:");
    GameState.playerName = name || "Player";

    this.scene.start("LobbyScene");
  }
}
