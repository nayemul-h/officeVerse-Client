/*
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
*/
import TileMapLoader from '../map/TileMapLoader.js';
import ZoneManager from '../map/ZoneManager.js';

export default class Game extends Phaser.Scene {
  constructor() {
    super({ key: 'Game' });
  }

  create() {
    // Load map
    const mapLoader = new TileMapLoader(this);
    const { map, layers } = mapLoader.load();

    // Player
    this.player = this.physics.add.sprite(200, 200, 'player');
    this.player.setCollideWorldBounds(true);

    // Collisions
    this.physics.add.collider(this.player, layers.collision);

    // Zones
    const zoneManager = new ZoneManager(this, map);
    const zones = zoneManager.createZones();

    this.physics.add.overlap(
      this.player,
      zones,
      this.onZoneEnter,
      null,
      this
    );

    // Camera
    this.cameras.main.startFollow(this.player);
    this.cameras.main.setBounds(
      0,
      0,
      map.widthInPixels,
      map.heightInPixels
    );
  }

  onZoneEnter(player, zone) {
    console.log('Entered zone:', zone.name);

    if (zone.name === 'exit') {
      console.log('Exit triggered');
    }
  }
}
