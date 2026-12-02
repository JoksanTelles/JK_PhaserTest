import * as Phaser from 'phaser';
import { registry } from '../registry.ts';

export class UIScene extends Phaser.Scene {
  private dialogueBox!: Phaser.GameObjects.Rectangle;
  private dialogueText!: Phaser.GameObjects.Text;
  private dialogueTimer?: Phaser.Time.TimerEvent;

  private inventoryItems: string[] = [];
  private inventoryText!: Phaser.GameObjects.Text;

  constructor() {
    super('UIScene');
  }

  create() {
    // Dialogue UI
    this.dialogueBox = this.add.rectangle(400, 500, 600, 100, 0x000000, 0.8).setStrokeStyle(2, 0xffffff);
    this.dialogueBox.setVisible(false);

    this.dialogueText = this.add.text(120, 460, '', {
      fontSize: '20px',
      color: '#ffffff',
      wordWrap: { width: 560 }
    });
    this.dialogueText.setVisible(false);

    // Inventory UI
    this.add.rectangle(700, 300, 150, 400, 0x000000, 0.8).setStrokeStyle(2, 0xffffff);
    this.add.text(640, 120, 'INVENTARIO', { fontSize: '18px', color: '#ff0000' });
    this.inventoryText = this.add.text(640, 150, 'Vacío', { fontSize: '14px', color: '#ffffff' });

    // Listen to events
    registry.on('show-dialogue', this.showDialogue, this);
    registry.on('add-inventory', this.addInventory, this);

    // Exit Button
    this.add.text(20, 20, 'SALIR', {
      fontSize: '20px',
      color: '#ffffff',
      backgroundColor: '#ff0000',
      padding: { x: 10, y: 5 }
    })
    .setInteractive({ useHandCursor: true })
    .on('pointerdown', () => {
      registry.off('show-dialogue', this.showDialogue, this);
      registry.off('add-inventory', this.addInventory, this);
      
      this.inventoryItems = [];
      this.scene.stop('GameScene');
      this.scene.start('StartScreen');
      this.scene.stop();
    });
  }

  showDialogue(text: string) {
    this.dialogueBox.setVisible(true);
    this.dialogueText.setVisible(true);
    this.dialogueText.setText(text);

    if (this.dialogueTimer) {
      this.dialogueTimer.destroy();
    }

    this.dialogueTimer = this.time.delayedCall(3000, () => {
      this.dialogueBox.setVisible(false);
      this.dialogueText.setVisible(false);
    });
  }

  addInventory(item: string) {
    this.inventoryItems.push(item);
    this.inventoryText.setText(this.inventoryItems.join('\n'));
  }
}
