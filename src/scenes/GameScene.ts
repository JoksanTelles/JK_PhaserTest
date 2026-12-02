import * as Phaser from 'phaser';
import { registry } from '../registry.ts';

export class GameScene extends Phaser.Scene {
  player!: Phaser.Types.Physics.Arcade.SpriteWithDynamicBody;
  cursors!: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor() {
    super('GameScene');
  }

  preload() {
    this.load.spritesheet('player', 'assets/player.png', {
      frameWidth: 96,
      frameHeight: 96
    });
    this.load.spritesheet('boy_npc', 'assets/boy_npc.png', { frameWidth: 96, frameHeight: 96 });
    this.load.spritesheet('man_npc', 'assets/man_npc.png', { frameWidth: 96, frameHeight: 96 });
    this.load.spritesheet('old_man_npc', 'assets/old_man_npc.png', { frameWidth: 96, frameHeight: 96 });
    this.load.spritesheet('woman_npc', 'assets/woman_npc.png', { frameWidth: 96, frameHeight: 96 });
  }

  create() {
    // Generate basic textures
    this.createTextures();

    // Setup map bounds
    this.physics.world.setBounds(0, 0, 1600, 1200);

    // Draw path (simple background representation)
    this.add.rectangle(800, 600, 1600, 1200, 0x2d4c1e);
    this.add.rectangle(800, 600, 200, 1200, 0x4a3b2c);

    // Player Animations
    this.anims.create({
      key: 'idle',
      frames: this.anims.generateFrameNumbers('player', { frames: [0, 1] }),
      frameRate: 2,
      repeat: -1
    });

    this.anims.create({
      key: 'walk-down',
      frames: this.anims.generateFrameNumbers('player', { frames: [2, 3] }),
      frameRate: 5,
      repeat: -1
    });

    this.anims.create({
      key: 'walk-up',
      frames: this.anims.generateFrameNumbers('player', { frames: [4, 5] }),
      frameRate: 5,
      repeat: -1
    });

    this.anims.create({
      key: 'walk-left',
      frames: this.anims.generateFrameNumbers('player', { frames: [6, 7] }),
      frameRate: 5,
      repeat: -1
    });

    this.anims.create({
      key: 'walk-right',
      frames: this.anims.generateFrameNumbers('player', { frames: [8, 9] }),
      frameRate: 5,
      repeat: -1
    });


    // Player
    this.player = this.physics.add.sprite(800, 1000, 'player');
    this.player.setCollideWorldBounds(true);
    this.cameras.main.startFollow(this.player);
    this.cameras.main.setBounds(0, 0, 1600, 1200);

    // Inputs
    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
    }

    // Groups
    const obstacles = this.physics.add.staticGroup();
    const npcs = this.physics.add.staticGroup();
    const items = this.physics.add.staticGroup();

    // 1. Obstacles (Trees/Houses)
    obstacles.create(700, 800, 'tree');
    obstacles.create(900, 500, 'tree');
    obstacles.create(650, 300, 'house');

    // 2. NPCs
    const boy = npcs.create(600, 600, 'boy_npc') as Phaser.Physics.Arcade.Sprite;
    boy.setData('dialogue', '¡Me perdí buscando mi juguete!');
    boy.setFrame(1);

    const man = npcs.create(1000, 500, 'man_npc') as Phaser.Physics.Arcade.Sprite;
    man.setData('dialogue', 'Este bosque no es seguro de noche...');
    man.setFrame(1);

    const oldman = npcs.create(800, 300, 'old_man_npc') as Phaser.Physics.Arcade.Sprite;
    oldman.setData('dialogue', 'Hace años que no veía a nadie por aquí.');
    oldman.setFrame(1);

    const woman = npcs.create(600, 900, 'woman_npc') as Phaser.Physics.Arcade.Sprite;
    woman.setData('dialogue', '¿Has visto las llaves de mi cabaña?');
    woman.setFrame(1);

    // 3. Items
    const key = items.create(800, 400, 'item_key');
    key.setData('name', 'Llave Oxidada');

    const map = items.create(850, 200, 'item_map');
    map.setData('name', 'Mapa del Bosque');

    // Collisions and Overlaps
    this.physics.add.collider(this.player, obstacles);

    // Interact with NPCs
    this.physics.add.collider(this.player, npcs, (_p, n) => {
      const npc = n as Phaser.Physics.Arcade.Sprite;
      
      // If the NPC is facing away, turn them to face the player
      if (npc.frame.name === '1') {
        npc.setFrame(0);
        registry.emit('show-dialogue', npc.getData('dialogue'));
        
        // Turn back after 3 seconds (matching the dialogue length)
        this.time.delayedCall(3000, () => {
          npc.setFrame(1);
        });
      }
    });

    // Collect Items
    this.physics.add.overlap(this.player, items, (_p, i) => {
      const item = i as Phaser.GameObjects.Sprite;
      registry.emit('add-inventory', item.getData('name'));
      registry.emit('show-dialogue', `Encontraste: ${item.getData('name')}`);
      item.destroy();
    });

    // Darkness overlay (Night effect)
    const darkness = this.add.rectangle(800, 600, 1600, 1200, 0x000000, 0.7);
    darkness.setDepth(100);

    // Update event for flashlight
    this.events.on('update', () => {
      // Logic to follow player with a mask could be added here
    });
  }

  update() {
    this.player.setVelocity(0);

    const speed = 200;

    if (this.cursors.left.isDown) {
      this.player.setVelocityX(-speed);
      this.player.anims.play('walk-left', true);
    } else if (this.cursors.right.isDown) {
      this.player.setVelocityX(speed);
      this.player.anims.play('walk-right', true);
    } else if (this.cursors.up.isDown) {
      this.player.setVelocityY(-speed);
      this.player.anims.play('walk-up', true);
    } else if (this.cursors.down.isDown) {
      this.player.setVelocityY(speed);
      this.player.anims.play('walk-down', true);
    } else {
      this.player.anims.play('idle', true);
    }
  }

  createTextures() {
    // Generate graphics for simple elements
    const g = this.make.graphics({ x: 0, y: 0 });

    // Tree
    g.fillStyle(0x005500);
    g.fillCircle(32, 32, 32);
    g.generateTexture('tree', 64, 64);
    g.clear();

    // House
    g.fillStyle(0x555555);
    g.fillRect(0, 0, 100, 100);
    g.generateTexture('house', 100, 100);
    g.clear();

    // Key
    g.fillStyle(0xffff00);
    g.fillRect(0, 0, 16, 16);
    g.generateTexture('item_key', 16, 16);
    g.clear();

    // Map
    g.fillStyle(0xffffff);
    g.fillRect(0, 0, 24, 24);
    g.generateTexture('item_map', 24, 24);
    g.clear();
  }
}
