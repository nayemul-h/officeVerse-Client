/*
import Phaser from "phaser";
import Player from "../entities/Player";
import { connectMovement, sendMovement } from "../../network/movementSocket";

export default class OfficeScene extends Phaser.Scene {
  constructor() {
    super("OfficeScene");
  }

  create() {
    // --- TILEMAP ---
    const map = this.make.tilemap({ key: "office_map" });

    // IMPORTANT: tileset name MUST match Tiled exactly
    const tileset = map.addTilesetImage("Office_tileset", "tiles");

    const floor = map.createLayer("floor", tileset);
    const walls = map.createLayer("walls", tileset);
    const furniture = map.createLayer("furniture", tileset);
    const collision = map.createLayer("collision", tileset);

    if (collision) {
      collision.setCollisionByProperty({ collides: true });
    }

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

    // --- EXIT ZONE SETUP ---
    this.exitZones = this.physics.add.staticGroup();

    const zonesLayer = map.getObjectLayer("zones");

    if (zonesLayer && zonesLayer.objects) {
      zonesLayer.objects.forEach(obj => {
        if (obj.name === "exit") {
          const zone = this.exitZones.create(
            obj.x + obj.width / 2,
            obj.y + obj.height / 2,
            null
          );

          zone.setSize(obj.width, obj.height);
          zone.name = "exit";
          zone.setVisible(false);
          zone.refreshBody(); // VERY IMPORTANT
        }
      });
    }

    // --- EXIT OVERLAP ---
    this.physics.add.overlap(
      this.player.sprite,
      this.exitZones,
      this.handleExit,
      null,
      this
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

  handleExit(player, zone) {
    if (!zone || zone.name !== "exit") return;

    console.log("EXIT ZONE ENTERED");

    this.cameras.main.fadeOut(300);

    this.time.delayedCall(300, () => {
      this.scene.start("LauncherScene");
    });
  }
} */
/*
import * as Phaser from 'https://cdn.jsdelivr.net/npm/phaser@3.60.0/dist/phaser.esm.js';
export default class OfficeScene extends Phaser.Scene {
    constructor() {
        super('OfficeScene');
    }

    preload() {
        // Tileset & map
        this.load.image('officeTiles', 'assets/tilesets/officeTiles.png');
        this.load.tilemapTiledJSON('officeMap', 'assets/maps/officeMap.json');

        // Player sprite sheet
        this.load.spritesheet('hacker', 'assets/sprites/hacker.png', {
            frameWidth: 32,
            frameHeight: 32
        });
    }

    create() {
        // Create Tiled map
        const map = this.make.tilemap({ key: 'officeMap' });
        const tileset = map.addTilesetImage('officeTiles');
        const floorLayer = map.createLayer('Floor', tileset, 0, 0);
        const wallsLayer = map.createLayer('Walls', tileset, 0, 0);

        wallsLayer.setCollisionByProperty({ collides: true });

        // Add player
        this.player = this.physics.add.sprite(100, 100, 'hacker', 0);
        this.physics.add.collider(this.player, wallsLayer);
        this.player.setCollideWorldBounds(true);

        // Animations
        this.anims.create({
            key: 'walk-down',
            frames: this.anims.generateFrameNumbers('hacker', { start: 0, end: 3 }),
            frameRate: 8,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-left',
            frames: this.anims.generateFrameNumbers('hacker', { start: 4, end: 7 }),
            frameRate: 8,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-right',
            frames: this.anims.generateFrameNumbers('hacker', { start: 8, end: 11 }),
            frameRate: 8,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-up',
            frames: this.anims.generateFrameNumbers('hacker', { start: 12, end: 15 }),
            frameRate: 8,
            repeat: -1
        });
        this.anims.create({
            key: 'idle',
            frames: [{ key: 'hacker', frame: 0 }],
            frameRate: 1
        });

        // Input
        this.cursors = this.input.keyboard.createCursorKeys();
    }

    update() {
        const speed = 100;
        this.player.body.setVelocity(0);

        // Horizontal movement
        if (this.cursors.left.isDown) {
            this.player.body.setVelocityX(-speed);
            this.player.anims.play('walk-left', true);
        } else if (this.cursors.right.isDown) {
            this.player.body.setVelocityX(speed);
            this.player.anims.play('walk-right', true);
        }

        // Vertical movement
        if (this.cursors.up.isDown) {
            this.player.body.setVelocityY(-speed);
            this.player.anims.play('walk-up', true);
        } else if (this.cursors.down.isDown) {
            this.player.body.setVelocityY(speed);
            this.player.anims.play('walk-down', true);
        }

        // Idle
        if (
            !this.cursors.left.isDown &&
            !this.cursors.right.isDown &&
            !this.cursors.up.isDown &&
            !this.cursors.down.isDown
        ) {
            this.player.anims.play('idle', true);
        }
    }
} */

import * as Phaser from 'https://cdn.jsdelivr.net/npm/phaser@3.60.0/dist/phaser.esm.js';

export default class OfficeScene extends Phaser.Scene {
    constructor() {
        super('OfficeScene');
    }

    preload() {
        // Load exported JSON map
        this.load.tilemapTiledJSON('office_map', 'assets/maps/office_map.json');

        // Load tileset image referenced in JSON
        this.load.image('office_tileset', 'assets/tilesets/office_tileset.png');

        // Player sprite
        this.load.spritesheet('hacker', 'assets/sprites/hacker.png', {
            frameWidth: 32,
            frameHeight: 32
        });
    }

    create() {
        // Create Tiled map
        const map = this.make.tilemap({ key: 'office_map' });

        // Match the tileset name in Tiled
        const tileset = map.addTilesetImage('office_tiles');

        // Layer names must exactly match Tiled
        const floorLayer = map.createLayer('floor', tileset, 0, 0);
        const wallsLayer = map.createLayer('walls', tileset, 0, 0);

        // Enable collisions on tiles with property 'collides: true'
        wallsLayer.setCollisionByProperty({ collides: true });

        // Add player
        this.player = this.physics.add.sprite(100, 100, 'hacker', 0);
        this.physics.add.collider(this.player, wallsLayer);
        this.player.setCollideWorldBounds(true);

        // Animations
        this.createAnimations();

        // Input
        this.cursors = this.input.keyboard.createCursorKeys();
    }

    createAnimations() {
        this.anims.create({
            key: 'walk-down',
            frames: this.anims.generateFrameNumbers('hacker', { start: 0, end: 3 }),
            frameRate: 8,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-left',
            frames: this.anims.generateFrameNumbers('hacker', { start: 4, end: 7 }),
            frameRate: 8,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-right',
            frames: this.anims.generateFrameNumbers('hacker', { start: 8, end: 11 }),
            frameRate: 8,
            repeat: -1
        });
        this.anims.create({
            key: 'walk-up',
            frames: this.anims.generateFrameNumbers('hacker', { start: 12, end: 15 }),
            frameRate: 8,
            repeat: -1
        });
        this.anims.create({
            key: 'idle',
            frames: [{ key: 'hacker', frame: 0 }],
            frameRate: 1
        });
    }

    update() {
        const speed = 100;
        this.player.body.setVelocity(0);

        // Horizontal movement
        if (this.cursors.left.isDown) {
            this.player.body.setVelocityX(-speed);
            this.player.anims.play('walk-left', true);
        } else if (this.cursors.right.isDown) {
            this.player.body.setVelocityX(speed);
            this.player.anims.play('walk-right', true);
        }

        // Vertical movement
        if (this.cursors.up.isDown) {
            this.player.body.setVelocityY(-speed);
            this.player.anims.play('walk-up', true);
        } else if (this.cursors.down.isDown) {
            this.player.body.setVelocityY(speed);
            this.player.anims.play('walk-down', true);
        }

        // Idle
        if (
            !this.cursors.left.isDown &&
            !this.cursors.right.isDown &&
            !this.cursors.up.isDown &&
            !this.cursors.down.isDown
        ) {
            this.player.anims.play('idle', true);
        }
    }
}
