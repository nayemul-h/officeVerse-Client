import Phaser from "phaser";

import BootScene from "./scenes/BootScene";
import PreloadScene from "./scenes/PreloadScene";
import LauncherScene from "../launcher/LauncherScene";
import LoginScene from "../launcher/LoginScene";
import LobbyScene from "../launcher/LobbyScene";
import OfficeScene from "./scenes/OfficeScene";

export default class Game extends Phaser.Game {
  constructor() {
    super({
      type: Phaser.AUTO,
      width: 1024,
      height: 640,
      physics: {
        default: "arcade",
        arcade: { debug: false }
      },
      scene: [
        BootScene,
        PreloadScene,
        LauncherScene,
        LoginScene,
        LobbyScene,
        OfficeScene
      ]
    });
  }
}
