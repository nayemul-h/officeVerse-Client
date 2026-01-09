export default class Player {
  constructor(scene, x, y) {
    this.sprite = scene.physics.add.sprite(x, y, "player");
    this.sprite.setCollideWorldBounds(true);
  }

  move(keys) {
  const speed = 180;
  this.sprite.setVelocity(0);

  if (keys.left.isDown) this.sprite.setVelocityX(-speed);
  if (keys.right.isDown) this.sprite.setVelocityX(speed);
  if (keys.up.isDown) this.sprite.setVelocityY(-speed);
  if (keys.down.isDown) this.sprite.setVelocityY(speed);
}
}
