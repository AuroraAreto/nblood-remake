/**
 * MenuSystem — Blood-style menu system with main menu, pause, options, etc.
 */

import { Renderer } from '../../renderer/Renderer';
import { InputManager } from '../../input/InputManager';
import { Player } from '../Player';

export interface MenuItem {
  label: string;
  action?: () => void;
  submenu?: MenuItem[];
}

export class MenuSystem {
  private renderer: Renderer;
  private input: InputManager;
  private selectedIndex = 0;
  private menuStack: MenuItem[][] = [];
  
  // Main menu items
  private mainMenuItems: MenuItem[] = [
    { label: 'NEW GAME' },
    { label: 'CONTINUE' },
    { label: 'LOAD GAME' },
    { label: 'OPTIONS' },
    { label: 'MULTIPLAYER' },
    { label: 'HELP' },
    { label: 'CREDITS' },
    { label: 'QUIT' },
  ];

  private pauseMenuItems: MenuItem[] = [
    { label: 'RESUME' },
    { label: 'SAVE GAME' },
    { label: 'LOAD GAME' },
    { label: 'OPTIONS' },
    { label: 'NEW GAME' },
    { label: 'QUIT TO MENU' },
    { label: 'QUIT TO DESKTOP' },
  ];

  constructor(renderer: Renderer, input: InputManager) {
    this.renderer = renderer;
    this.input = input;
  }

  update(_dt: number): void {
    // Menu navigation
    if (this.input.isActionPressed('moveForward')) {
      this.selectedIndex = Math.max(0, this.selectedIndex - 1);
    }
    if (this.input.isActionPressed('moveBackward')) {
      const items = this.getCurrentItems();
      this.selectedIndex = Math.min(items.length - 1, this.selectedIndex + 1);
    }
  }

  private getCurrentItems(): MenuItem[] {
    if (this.menuStack.length > 0) {
      return this.menuStack[this.menuStack.length - 1];
    }
    return this.mainMenuItems;
  }

  renderMainMenu(): void {
    const ctx = this.renderer as unknown as { ctx: CanvasRenderingContext2D };
    
    // Background
    this.renderer.clear('#0A0000');
    
    // Title
    this.renderer.drawTextCentered('BLOOD', 80, '#CC0000', 48);
    this.renderer.drawTextCentered('R E M A K E', 110, '#880000', 18);
    
    // Subtitle
    this.renderer.drawTextCentered('One Unit Whole Blood', 140, '#660000', 12);
    
    // Decorative line
    this.drawLine(160, 280, 160);
    
    // Menu items
    const startY = 190;
    const lineHeight = 28;
    
    this.mainMenuItems.forEach((item, i) => {
      const y = startY + i * lineHeight;
      const isSelected = i === this.selectedIndex;
      
      if (isSelected) {
        // Selection highlight
        this.renderer.drawTextCentered(`► ${item.label} ◄`, y, '#FF0000', 16);
      } else {
        this.renderer.drawTextCentered(item.label, y, '#880000', 14);
      }
    });

    // Footer
    this.drawLine(420, 280, 420);
    this.renderer.drawTextCentered('NBlood Remake v0.1.0', 440, '#440000', 10);
    this.renderer.drawTextCentered('WASD to navigate • Enter to select', 455, '#440000', 10);
    this.renderer.drawTextCentered('Click to start', 470, '#660000', 12);
  }

  renderPauseOverlay(): void {
    // Dim background
    const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.fillRect(0, 0, 640, 480);

    this.renderer.drawTextCentered('PAUSED', 160, '#CC0000', 32);
    
    const startY = 220;
    const lineHeight = 26;
    
    this.pauseMenuItems.forEach((item, i) => {
      const y = startY + i * lineHeight;
      const isSelected = i === this.selectedIndex;
      
      if (isSelected) {
        this.renderer.drawTextCentered(`► ${item.label} ◄`, y, '#FF0000', 14);
      } else {
        this.renderer.drawTextCentered(item.label, y, '#880000', 12);
      }
    });

    this.renderer.drawTextCentered('ESC to resume', 440, '#440000', 10);
  }

  renderLevelEnd(player: Player): void {
    this.renderer.clear('#0A0000');
    
    this.renderer.drawTextCentered('LEVEL COMPLETE', 80, '#CC0000', 28);
    
    this.drawLine(110, 280, 110);

    const startY = 150;
    const lineHeight = 30;

    this.renderer.drawTextCentered(`Kills: ${player.kills}`, startY, '#CC8800', 16);
    this.renderer.drawTextCentered(`Secrets: ${player.secrets}`, startY + lineHeight, '#CC8800', 16);
    this.renderer.drawTextCentered(`Time: --:--`, startY + lineHeight * 2, '#CC8800', 16);
    
    this.drawLine(startY + lineHeight * 3 + 10, 280, startY + lineHeight * 3 + 10);
    
    this.renderer.drawTextCentered('Press Enter to continue', 350, '#660000', 14);
  }

  private drawLine(y: number, width: number, _y2: number): void {
    const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    ctx.strokeStyle = '#440000';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(320 - width / 2, y);
    ctx.lineTo(320 + width / 2, y);
    ctx.stroke();
  }
}
