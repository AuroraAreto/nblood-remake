/**
 * DebugOverlay — Shows FPS, player position, and other debug info.
 */

import { Player } from '../game/Player';

export class DebugOverlay {
  private el: HTMLElement | null;
  private visible = true;

  constructor() {
    this.el = document.getElementById('debug-overlay');
  }

  update(fps: number, ticks: number, player: Player): void {
    if (!this.el || !this.visible) return;

    this.el.innerHTML = [
      `FPS: ${fps}`,
      `Ticks: ${ticks}`,
      `Pos: (${player.x.toFixed(2)}, ${player.y.toFixed(2)})`,
      `Angle: ${(player.angle * 180 / Math.PI).toFixed(1)}°`,
      `HP: ${player.health}`,
      `Weapon: ${player.getWeaponName()} [${player.weaponSlot}]`,
      `Ammo: ${player.getCurrentAmmo()}`,
    ].join('<br>');
  }

  toggle(): void {
    this.visible = !this.visible;
    if (this.el) {
      this.el.style.display = this.visible ? 'block' : 'none';
    }
  }
}
