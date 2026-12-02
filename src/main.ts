import * as Phaser from 'phaser';
import { StartScreen } from './scenes/StartScreen.ts';
import { GameScene } from './scenes/GameScene.ts';
import { UIScene } from './scenes/UIScene.ts';

const config: Phaser.Types.Core.GameConfig = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game-container',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { x: 0, y: 0 }, // top-down RPG
      debug: false
    }
  },
  scene: [StartScreen, GameScene, UIScene]
};

new Phaser.Game(config);
