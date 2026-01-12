import Phaser from "phaser";

export default class LobbyScene extends Phaser.Scene {
  constructor() {
    super("LobbyScene");
  }

  create() {
    this.add.text(420, 250, "Lobby", { fontSize: "28px" });

    const joinBtn = this.add.text(430, 320, "Join Office", {
      backgroundColor: "#0066ff",
      padding: 10
    }).setInteractive();

    joinBtn.on("pointerdown", () => {
      this.scene.start("OfficeScene");
    });
  }
}
