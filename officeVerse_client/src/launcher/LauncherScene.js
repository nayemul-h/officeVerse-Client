import Phaser from "phaser";

export default class LauncherScene extends Phaser.Scene {
  constructor() {
    super("LauncherScene");
  }

  create() {
    this.add.text(400, 250, "OFFICEVERSE", {
      fontSize: "32px",
      color: "#ffffff"
    });

    const startBtn = this.add.text(450, 320, "START", {
      fontSize: "20px",
      backgroundColor: "#00aa00",
      padding: 10
    }).setInteractive();

    startBtn.on("pointerdown", () => {
      this.scene.start("LoginScene");
    });
  }
}
