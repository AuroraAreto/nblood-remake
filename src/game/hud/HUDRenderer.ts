/**
 * HUDRenderer — Draws the Blood-style heads-up display.
 * 
 * Includes: health, armor (3 types), ammo, weapon name, keys, inventory bar,
 * kill/secret counters, crosshair, pickup messages, and damage indicators.
 */

import { Player } from '../Player';

export class HUDRenderer {
  private ctx: CanvasRenderingContext2D;
  private width: number;
  private height: number;
  private messages: Array<{ text: string; time: number }> = [];
  private damageFlash = 0;

  constructor(ctx: CanvasRenderingContext2D, width: number, height: number) {
    this.ctx = ctx;
    this.width = width;
    this.height = height;
  }

  render(player: Player): void {
    this.renderStatusBar(player);
    this.renderCrosshair();
    this.renderMessages();
    this.renderDamageOverlay();
    this.renderWeaponSprite(player);
  }

  private renderStatusBar(player: Player): void {
    const ctx = this.ctx;
    const barHeight = 40;
    const barY = this.height - barHeight;

    // Dark background bar
    ctx.fillStyle = 'rgba(0, 0, 0, 0.8)';
    ctx.fillRect(0, barY, this.width, barHeight);
    
    // Top border (blood red line)
    ctx.fillStyle = '#8B0000';
    ctx.fillRect(0, barY, this.width, 2);

    ctx.font = 'bold 14px "Courier New", monospace';
    ctx.textAlign = 'left';

    // Health
    const healthColor = player.health > 50 ? '#00CC00' : 
                         player.health > 25 ? '#CCCC00' : '#CC0000';
    ctx.fillStyle = '#888';
    ctx.fillText('HP', 10, barY + 18);
    ctx.fillStyle = healthColor;
    ctx.font = 'bold 20px "Courier New", monospace';
    ctx.fillText(`${player.health}`, 35, barY + 20);

    // Armor indicators
    ctx.font = 'bold 11px "Courier New", monospace';
    const armorX = 110;
    
    // Body armor
    ctx.fillStyle = player.armor.body > 0 ? '#6699CC' : '#333';
    ctx.fillText(`B:${player.armor.body}`, armorX, barY + 14);
    
    // Fire armor
    ctx.fillStyle = player.armor.fire > 0 ? '#CC6600' : '#333';
    ctx.fillText(`F:${player.armor.fire}`, armorX + 50, barY + 14);
    
    // Spirit armor
    ctx.fillStyle = player.armor.spirit > 0 ? '#9966CC' : '#333';
    ctx.fillText(`S:${player.armor.spirit}`, armorX + 100, barY + 14);

    // Weapon name + ammo (center)
    ctx.font = 'bold 12px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#CC0000';
    ctx.fillText(player.getWeaponName(), this.width / 2, barY + 14);
    
    // Ammo
    const ammo = player.getCurrentAmmo();
    ctx.font = 'bold 20px "Courier New", monospace';
    ctx.fillStyle = ammo === Infinity ? '#888' : ammo > 10 ? '#CCCC00' : '#CC0000';
    ctx.fillText(ammo === Infinity ? '∞' : `${ammo}`, this.width / 2, barY + 34);

    // Keys (right side)
    ctx.textAlign = 'right';
    ctx.font = 'bold 10px "Courier New", monospace';
    ctx.fillStyle = '#888';
    ctx.fillText('KEYS:', this.width - 100, barY + 14);
    // TODO: render collected keys as colored icons

    // Kill/Secret counters
    ctx.fillStyle = '#666';
    ctx.font = '10px "Courier New", monospace';
    ctx.fillText(`K:${player.kills}  S:${player.secrets}`, this.width - 10, barY + 34);
  }

  private renderCrosshair(): void {
    const ctx = this.ctx;
    const cx = this.width / 2;
    const cy = this.height / 2 - 20; // Slightly above center like Blood
    const size = 8;

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.lineWidth = 1;

    // Cross shape
    ctx.beginPath();
    ctx.moveTo(cx - size, cy);
    ctx.lineTo(cx - 3, cy);
    ctx.moveTo(cx + 3, cy);
    ctx.lineTo(cx + size, cy);
    ctx.moveTo(cx, cy - size);
    ctx.lineTo(cx, cy - 3);
    ctx.moveTo(cx, cy + 3);
    ctx.lineTo(cx, cy + size);
    ctx.stroke();

    // Center dot
    ctx.fillStyle = 'rgba(255, 0, 0, 0.8)';
    ctx.fillRect(cx - 1, cy - 1, 2, 2);
  }

  private renderMessages(): void {
    const ctx = this.ctx;
    const now = performance.now() / 1000;
    
    // Remove old messages
    this.messages = this.messages.filter(m => now - m.time < 3);

    ctx.font = '12px "Courier New", monospace';
    ctx.textAlign = 'left';
    
    this.messages.forEach((msg, i) => {
      const age = now - msg.time;
      const alpha = Math.max(0, 1 - age / 3);
      ctx.fillStyle = `rgba(255, 200, 0, ${alpha})`;
      ctx.fillText(msg.text, 10, 20 + i * 16);
    });
  }

  private renderDamageOverlay(): void {
    if (this.damageFlash > 0) {
      this.ctx.fillStyle = `rgba(255, 0, 0, ${this.damageFlash * 0.3})`;
      this.ctx.fillRect(0, 0, this.width, this.height);
      this.damageFlash = Math.max(0, this.damageFlash - 0.05);
    }
  }

  private renderWeaponSprite(player: Player): void {
    const ctx = this.ctx;
    const bob = player.bobOffset;
    
    // Weapon sprite position (bottom center)
    const weaponX = this.width / 2 - 32 + bob.x;
    const weaponY = this.height - 80 - bob.y;
    
    // Draw weapon (placeholder colored rectangle)
    const weaponColors: Record<number, string> = {
      0: '#9966CC',  // Voodoo Doll
      1: '#8B4513',  // Pitchfork
      2: '#FF6600',  // Flare Gun
      3: '#666666',  // Shotgun
      4: '#444444',  // Tommy Gun
      5: '#FF4400',  // Napalm Launcher
      6: '#CC3300',  // Dynamite
      7: '#00CCCC',  // Aerosol Can
      8: '#0066FF',  // Tesla Cannon
      9: '#CC00CC',  // Life Leech
    };
    
    const color = weaponColors[player.weaponSlot] || '#888';
    
    // Simple weapon shape
    ctx.fillStyle = color;
    ctx.fillRect(weaponX, weaponY, 64, 40);
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.fillRect(weaponX + 4, weaponY + 4, 56, 32);
    
    // Barrel/handle
    ctx.fillStyle = color;
    ctx.fillRect(weaponX + 24, weaponY - 20, 16, 24);
  }

  showMessage(text: string): void {
    this.messages.push({ text, time: performance.now() / 1000 });
    if (this.messages.length > 5) {
      this.messages.shift();
    }
  }

  triggerDamageFlash(): void {
    this.damageFlash = 1;
  }
}
