export default class ZoneManager {
  /**
   * @param {Phaser.Scene} scene
   * @param {Phaser.Tilemaps.Tilemap} map
   * @param {Phaser.GameObjects.GameObject} player
   */
  constructor(scene, map, player) {
    this.scene = scene;
    this.map = map;
    this.player = player;
    this.zones = scene.physics.add.staticGroup();

    this.createZones();
  }

  createZones() {
    const zoneLayer = this.map.getObjectLayer("zones");

    if (!zoneLayer) {
      console.warn("No zones layer found");
      return;
    }

    zoneLayer.objects.forEach(obj => {
      const zone = this.zones.create(
        obj.x + obj.width / 2,
        obj.y + obj.height / 2,
        null
      );

      zone.setSize(obj.width, obj.height);
      zone.setVisible(false);
      zone.name = obj.name; // IMPORTANT

      zone.refreshBody();
    });

    // Overlap detection
    this.scene.physics.add.overlap(
      this.player,
      this.zones,
      this.handleZoneEnter,
      null,
      this
    );
  }

  handleZoneEnter(player, zone) {
    switch (zone.name) {
      case "exit":
        this.handleExit();
        break;

      case "meeting":
        this.handleMeeting();
        break;

      case "pantry":
        this.handlePantry();
        break;

      default:
        console.log("Entered zone:", zone.name);
    }
  }

  handleExit() {
    console.log("Exit zone entered");

    this.scene.cameras.main.fadeOut(300);

    this.scene.time.delayedCall(300, () => {
      this.scene.scene.start("LauncherScene");
    });
  }

  handleMeeting() {
    console.log("Meeting room entered");
  }

  handlePantry() {
    console.log("Pantry entered");
  }
}
