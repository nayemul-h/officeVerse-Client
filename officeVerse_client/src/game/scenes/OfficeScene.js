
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
        this.load.spritesheet(
      "Owlet_Monster_Walk",
      "assets/sprites/Owlet_Monster_Walk_6.png",
      {
        frameWidth: 32,
        frameHeight: 32
      }
    );

    this.load.spritesheet(
      "Owlet_Monster_Idle",
      "assets/sprites/Owlet_Monster_Idle_4.png",
      {
        frameWidth: 32,
        frameHeight: 32
      }
    );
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

        //Prevents UI from rendering inside the minimap camera
        this.scene.get("UIScene")?.cameras.main.ignore([
           floor,
           wall,
           furniture,
           collision
        ]);

        // Enable collision tiles
        collision.setCollisionByProperty({ collides: true });

        // fixes gray box
        collision.setVisible(false)

        // Add player

        this.player = this.physics.add.sprite(200, 200, 'Owlet_Monster_Idle', 0);

        // 🔴 FORCE A VISIBLE FRAME
        //this.player.setFrame(0);
        this.player.setScale(2);
        //this.player.setOrigin(0.5, 1);
        // 🔑 SHRINK BODY TO FEET AREA
        //this.player.body.setSize(80, 90); ///90
        //this.player.body.setOffset(88, 166); //166
        //this.player.setDepth(1000);
       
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

       // Launches UI scene
        this.scene.launch("UIScene", {
          player: this.player,
          map: office_map
       });

        
    }

   
createAnimations() {
  // DOWN (front)
  this.anims.create({
    key: 'walk-down',
    frames: this.anims.generateFrameNumbers('Owlet_Monster_Walk', {
      start: 0,
      end: 5
    }),
    frameRate: 10,
    repeat: -1
  });

  // LEFT
  this.anims.create({
    key: 'walk-left',
    frames: this.anims.generateFrameNumbers('Owlet_Monster_Walk', {
      start: 0,
      end: 5
    }),
    frameRate: 10,
    repeat: -1
  });

  // RIGHT flipped
  this.anims.create({
    key: 'walk-right',
    frames: this.anims.generateFrameNumbers('Owlet_Monster_Walk', {
      start:0,
      end: 5
    }),
    frameRate: 10,
    repeat: -1
  });

  // UP (back)
  this.anims.create({
    key: 'walk-up',
    frames: this.anims.generateFrameNumbers('Owlet_Monster_Walk', {
      start: 0,
      end: 5
    }),
    frameRate: 10,
    repeat: -1
  });

  // IDLE (front-facing, VISIBLE)
  // IDLE (front-facing)
  this.anims.create({
    key: 'idle',
    frames: this.anims.generateFrameNumbers('Owlet_Monster_Idle', {
      start: 0,
       end: 3
    }), 
  frameRate: 4,
  repeat: -1
});

}



update() {
  const speed = 120;
  const body = this.player.body;

  body.setVelocity(0);

  let anim = 'idle';

  if (this.cursors.left.isDown) {
    body.setVelocityX(-speed);
    this.player.setFlipX(true);
    anim = 'walk-left';
  }
  else if (this.cursors.right.isDown) {
    body.setVelocityX(speed);
    this.player.setFlipX(false); // 🔑 FIX
    anim = 'walk-right';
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