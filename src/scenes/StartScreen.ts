import * as Phaser from 'phaser';

export class StartScreen extends Phaser.Scene {
  constructor() {
    super('StartScreen');
  }

  create() {
    this.add.rectangle(0, 0, 800, 600, 0x111111).setOrigin(0);

    this.add.text(400, 200, 'TERROR RPG', {
      fontSize: '64px',
      color: '#ff0000',
      fontStyle: 'bold'
    }).setOrigin(0.5);

    const startText = this.add.text(400, 400, 'Click to Start', {
      fontSize: '32px',
      color: '#ffffff'
    }).setOrigin(0.5);

    // simple blinking effect
    this.tweens.add({
      targets: startText,
      alpha: 0,
      duration: 800,
      yoyo: true,
      repeat: -1
    });

    this.input.on('pointerdown', () => {
      this.scene.start('GameScene');
      this.scene.start('UIScene'); // launch UI as an overlay
    });
  }
}
