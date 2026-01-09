import Phaser from "phaser";
import Player from "../entities/Player";
import ZoneManager from "../map/ZoneManager";
import { connectMovement, sendMovement } from "../../network/movementSocket";

export default class OfficeScene extends Phaser.Scene {
  constructor() {
    super("OfficeScene");
  }

  create() {
    // --- TILEMAP ---
    const map = this.make.tilemap({ key: "officeMap" });
    const tileset = map.addTilesetImage("office_tileset", "tiles");

    const floor = map.createLayer("floor", tileset);
    const walls = map.createLayer("walls", tileset);
    const furniture = map.createLayer("furniture", tileset);
    const collision = map.createLayer("collision", tileset);

    // Enable collisions
    collision.setCollisionByProperty({ collides: true });

    // --- PLAYER ---
    this.player = new Player(this, 200, 200);

    this.physics.add.collider(this.player.sprite, collision);

    // --- CAMERA ---
    this.cameras.main.startFollow(this.player.sprite);
    this.cameras.main.setBounds(
      0,
      0,
      map.widthInPixels,
      map.heightInPixels
    );

    // --- INPUT (WASD) ---
    this.keys = this.input.keyboard.addKeys({
      up: "W",
      down: "S",
      left: "A",
      right: "D"
    });

    // --- ZONES (EXIT, ROOMS) ---
    this.zoneManager = new ZoneManager(
      this,
      map,
      this.player.sprite
    );

    // --- NETWORK ---
    connectMovement(this);
  }

  update() {
    this.player.move(this.keys);

    sendMovement(
      Math.round(this.player.sprite.x),
      Math.round(this.player.sprite.y)
    );
  }
}
