import Phaser from "phaser";

export default class PreloadScene extends Phaser.Scene {
  constructor() {
    super("PreloadScene");
  }

  preload() {
    // ---------- DEBUG ----------
    console.log("Preloading assets...");

    // ---------- TILEMAP ----------
    this.load.tilemapTiledJSON(
      "office_map",
      "assets/maps/office_map.json"
      //"/assets/maps/office_map.json"
    );

    // ---------- TILESET IMAGE ----------
    this.load.image(
      "office_tiles",
      "assets/tilesets/office_tileset.png"
    );

    // ---------- PLAYER SPRITES ----------
    this.load.image(
      "player_idle",
      "/assets/sprites/hacker.png"
    );

    this.load.spritesheet(
      "player_walk",
      "/assets/sprites/hacker.png",
      {
        frameWidth: 32,
        frameHeight: 48
      }
    );

    // ---------- UI / AUDIO (OPTIONAL PLACEHOLDER) ----------
    // this.load.audio("bgm", "/assets/audio/bgm.mp3");
  }

  create() {
    console.log("Preload complete");

    // Go to office scene
    this.scene.start("OfficeScene");
  }
}
