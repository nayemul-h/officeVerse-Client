/*
import Phaser from "phaser";
import Player from "../entities/Player";
import { connectMovement, sendMovement } from "../../network/movementSocket";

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
            frameWidth: 256, //256
            frameHeight: 256
        }); 
        
    }
    

    create() {
        // Debug
        console.log(this.textures.exists('hacker'));
        console.log('TEST START');
        

        // Create Tiled map
        const office_map = this.make.tilemap({ key: 'office_map' });

        // Match the tileset name in Tiled
        const office_tileset = office_map.addTilesetImage('office_tileset','office_tileset');

        // Layer names must exactly match Tiled
        const floor = office_map.createLayer('floor', office_tileset, 0, 0);
        const wall = office_map.createLayer('wall', office_tileset, 0, 0);
        const furniture = office_map.createLayer("furniture", office_tileset);
        //furniture.setDepth(100);
        const collision = office_map.createLayer("collision", office_tileset);

        // Enable collision tiles
        collision.setCollisionByProperty({ collides: true });

        // fixes gray box
        collision.setVisible(false)

        // Add player

        this.player = this.physics.add.sprite(320, 240, 'hacker', 0);

        // 🔴 FORCE A VISIBLE FRAME
        //this.player.setFrame(0);
        this.player.setScale(0.25);
        //this.player.setOrigin(0.5, 1);
        // 🔑 SHRINK BODY TO FEET AREA
        //this.player.body.setSize(80, 90); ///90
        //this.player.body.setOffset(88, 166); //166
        this.player.setDepth(1000);
        this.player.setCollideWorldBounds(true);
       
        this.physics.add.collider(this.player, collision);

        // Camera follow player
        this.cameras.main.startFollow(this.player);
        this.cameras.main.setBounds(
        0,
        0,
        office_map.widthInPixels,
        office_map.heightInPixels
    );

        // FORCE-disable body debug
        this.player.body.debugShowBody = false;
        this.player.body.debugShowVelocity = false;

        // camera 


        // Animations
        this.createAnimations();

        // Input
        this.cursors = this.input.keyboard.createCursorKeys();

        // creates idle animation
        this.player.anims.play('idle', true);
        
    }

   
createAnimations() {
  // DOWN (front)
  this.anims.create({
    key: 'walk-down',
    frames: this.anims.generateFrameNumbers('hacker', {
      start: 0,
      end: 3
    }),
    frameRate: 8,
    repeat: -1
  });

  // LEFT
  this.anims.create({
    key: 'walk-left',
    frames: this.anims.generateFrameNumbers('hacker', {
      start: 4,
      end: 7
    }),
    frameRate: 8,
    repeat: -1
  });

  // RIGHT
  this.anims.create({
    key: 'walk-right',
    frames: this.anims.generateFrameNumbers('hacker', {
      start: 8,
      end: 11
    }),
    frameRate: 8,
    repeat: -1
  });

  // UP (back)
  this.anims.create({
    key: 'walk-up',
    frames: this.anims.generateFrameNumbers('hacker', {
      start: 12,
      end: 15
    }),
    frameRate: 8,
    repeat: -1
  });

  // IDLE (front-facing, VISIBLE)
  this.anims.create({
    key: 'idle',
    frames: [{ key: 'hacker', frame: 1 }],
    frameRate: 1
  });
}



/*update() {
  const speed = 120;
  const body = this.player.body;

  body.setVelocity(0);

  let anim = 'idle'; // idle-down

  if (this.cursors.left.isDown) {
    body.setVelocityX(-speed);
    this.player.anims.play('walk-left', true);
  }
  else if (this.cursors.right.isDown) {
    body.setVelocityX(speed);
    this.player.anims.play('walk-right', true);
  }
  else if (this.cursors.up.isDown) {
    body.setVelocityY(-speed);
    this.player.anims.play('walk-up', true);
  }
  else if (this.cursors.down.isDown) {
    body.setVelocityY(speed);
    this.player.anims.play('walk-down', true);
  }
  //else {
    // 🔴 IDLE FRAME ALWAYS RENDERED
  //  this.player.anims.play('idle', true);
  //}

   if (this.player.anims.currentAnim?.key !== anim) {
    this.player.anims.play(anim, true);
  } 
} */

update() {
  const speed = 120;
  const body = this.player.body;

  body.setVelocity(0);

  let anim = 'idle';

  if (this.cursors.left.isDown) {
    body.setVelocityX(-speed);
    this.player.setFlipX(false);
    anim = 'walk-left';
  }
  else if (this.cursors.right.isDown) {
    body.setVelocityX(speed);
    this.player.setFlipX(true); // 🔑 FIX
    anim = 'walk-left';
  }
  else if (this.cursors.up.isDown) {
    body.setVelocityY(-speed);
    anim = 'walk-up';
  }
  else if (this.cursors.down.isDown) {
    body.setVelocityY(speed);
    anim = 'walk-down';
  }

  if (this.player.anims.currentAnim?.key !== anim) {
    this.player.anims.play(anim, true);
  }

  this.player.setDepth(this.player.y);
}


}
