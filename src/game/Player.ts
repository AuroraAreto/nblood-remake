/**
 * Player — The player entity (Caleb).
 * 
 * Handles movement, weapon management, health/armor, and inventory.
 */

import { GameWorld } from '../engine/GameWorld';

export enum AmmoType {
  FLARES = 'flares',
  SHELLS = 'shells',
  BULLETS = 'bullets',
  GASOLINE = 'gasoline',
  DYNAMITE = 'dynamite',
  PROXIMITY = 'proximity',
  REMOTE = 'remote',
  AEROSOL = 'aerosol',
  TESLA = 'tesla',
  TRAPPED_SOULS = 'trappedSouls',
  VOODOO = 'voodoo',
}

export const AMMO_MAX: Record<AmmoType, number> = {
  [AmmoType.FLARES]: 50,
  [AmmoType.SHELLS]: 50,
  [AmmoType.BULLETS]: 500,
  [AmmoType.GASOLINE]: 100,
  [AmmoType.DYNAMITE]: 50,
  [AmmoType.PROXIMITY]: 50,
  [AmmoType.REMOTE]: 50,
  [AmmoType.AEROSOL]: 20,
  [AmmoType.TESLA]: 250,
  [AmmoType.TRAPPED_SOULS]: 100,
  [AmmoType.VOODOO]: 10,
};

export interface ArmorState {
  body: number;
  fire: number;
  spirit: number;
}

export class Player {
  // Position and orientation
  x: number;
  y: number;
  z = 0;          // Vertical position (for jumping)
  angle: number;  // Horizontal look angle
  pitch = 0;      // Vertical look angle
  
  // Movement
  private moveSpeed = 4.0;
  private strafeSpeed = 3.5;
  private turnSpeed = 3.0;
  private readonly radius = 0.3;
  
  // Health & Armor
  health = 100;
  maxHealth = 200;
  armor: ArmorState = { body: 0, fire: 0, spirit: 0 };
  
  // Ammo
  ammo: Record<AmmoType, number>;
  
  // Weapons
  private currentWeaponSlot = 1;
  private weaponsOwned: boolean[] = new Array(10).fill(false);
  
  // Inventory
  hasDoctorsBag = false;
  doctorsBagCharges = 0;
  hasBeastVision = false;
  hasDivingSuit = false;
  hasJumpBoots = false;
  
  // State
  isAlive = true;
  isUnderwater = false;
  isCrouching = false;
  
  // Stats
  kills = 0;
  secrets = 0;

  // Weapon bob animation
  private bobPhase = 0;
  private bobAmplitude = 0;

  constructor(x: number, y: number, angle: number) {
    this.x = x;
    this.y = y;
    this.angle = angle;
    
    // Initialize ammo
    this.ammo = {} as Record<AmmoType, number>;
    for (const type of Object.values(AmmoType)) {
      this.ammo[type] = 0;
    }
    
    // Start with pitchfork (slot 1) and some basic ammo
    this.weaponsOwned[1] = true; // Pitchfork always owned
    this.weaponsOwned[2] = true; // Start with flare gun for testing
    this.ammo[AmmoType.FLARES] = 20;
    this.currentWeaponSlot = 2;
  }

  get weaponSlot(): number {
    return this.currentWeaponSlot;
  }

  get bobOffset(): { x: number; y: number } {
    return {
      x: Math.sin(this.bobPhase) * this.bobAmplitude * 3,
      y: Math.abs(Math.cos(this.bobPhase)) * this.bobAmplitude * 6,
    };
  }

  rotate(delta: number): void {
    this.angle += delta;
    // Keep angle in [0, 2π]
    while (this.angle < 0) this.angle += Math.PI * 2;
    while (this.angle >= Math.PI * 2) this.angle -= Math.PI * 2;
  }

  move(forward: number, strafe: number, dt: number, world: GameWorld): void {
    if (!this.isAlive) return;
    
    const speed = forward !== 0 || strafe !== 0 ? 1 : 0;
    
    // Calculate movement vector
    let dx = 0;
    let dy = 0;
    
    if (forward !== 0) {
      dx += Math.cos(this.angle) * forward * this.moveSpeed * dt;
      dy += Math.sin(this.angle) * forward * this.moveSpeed * dt;
    }
    
    if (strafe !== 0) {
      dx += Math.cos(this.angle + Math.PI / 2) * strafe * this.strafeSpeed * dt;
      dy += Math.sin(this.angle + Math.PI / 2) * strafe * this.strafeSpeed * dt;
    }

    // Collision detection with sliding
    const newX = this.x + dx;
    const newY = this.y + dy;
    
    // Try full movement
    if (!world.isWall(newX, newY)) {
      this.x = newX;
      this.y = newY;
    } else {
      // Try sliding along walls
      if (!world.isWall(newX, this.y)) {
        this.x = newX;
      } else if (!world.isWall(this.x, newY)) {
        this.y = newY;
      }
    }

    // Weapon bob
    if (speed > 0) {
      this.bobPhase += dt * 8;
      this.bobAmplitude = Math.min(1, this.bobAmplitude + dt * 4);
    } else {
      this.bobAmplitude = Math.max(0, this.bobAmplitude - dt * 4);
    }
  }

  switchWeapon(slot: number): void {
    if (slot >= 0 && slot <= 9 && this.weaponsOwned[slot]) {
      this.currentWeaponSlot = slot;
    }
  }

  primaryFire(_world: GameWorld): void {
    // Weapon-specific fire logic will be implemented per weapon
    // For now, basic implementation
  }

  altFire(_world: GameWorld): void {
    // Alt-fire logic
  }

  use(_world: GameWorld): void {
    // Interaction (doors, switches, pickups)
  }

  takeDamage(amount: number, type: 'physical' | 'fire' | 'spirit' = 'physical'): void {
    let armorAbsorb = 0;
    
    switch (type) {
      case 'physical':
        armorAbsorb = Math.min(this.armor.body, amount * 0.5);
        this.armor.body -= armorAbsorb;
        break;
      case 'fire':
        armorAbsorb = Math.min(this.armor.fire, amount * 0.5);
        this.armor.fire -= armorAbsorb;
        break;
      case 'spirit':
        armorAbsorb = Math.min(this.armor.spirit, amount * 0.5);
        this.armor.spirit -= armorAbsorb;
        break;
    }
    
    const actualDamage = amount - armorAbsorb;
    this.health -= actualDamage;
    
    if (this.health <= 0) {
      this.health = 0;
      this.isAlive = false;
    }
  }

  heal(amount: number, maxOverheal = 100): void {
    this.health = Math.min(maxOverheal, this.health + amount);
  }

  addArmor(type: 'body' | 'fire' | 'spirit', amount: number): void {
    this.armor[type] = Math.min(200, this.armor[type] + amount);
  }

  addAmmo(type: AmmoType, amount: number): boolean {
    if (this.ammo[type] >= AMMO_MAX[type]) return false;
    this.ammo[type] = Math.min(AMMO_MAX[type], this.ammo[type] + amount);
    return true;
  }

  giveWeapon(slot: number): void {
    this.weaponsOwned[slot] = true;
  }

  hasWeapon(slot: number): boolean {
    return this.weaponsOwned[slot];
  }

  getWeaponName(): string {
    const names = [
      'Voodoo Doll',    // 0
      'Pitchfork',      // 1
      'Flare Gun',      // 2
      'Shotgun',        // 3
      'Tommy Gun',      // 4
      'Napalm Launcher',// 5
      'Dynamite',       // 6
      'Aerosol Can',    // 7
      'Tesla Cannon',   // 8
      'Life Leech',     // 9
    ];
    return names[this.currentWeaponSlot] || 'Unknown';
  }

  getCurrentAmmo(): number {
    const ammoMap: Record<number, AmmoType | null> = {
      0: AmmoType.VOODOO,
      1: null, // Pitchfork has no ammo
      2: AmmoType.FLARES,
      3: AmmoType.SHELLS,
      4: AmmoType.BULLETS,
      5: AmmoType.GASOLINE,
      6: AmmoType.DYNAMITE,
      7: AmmoType.AEROSOL,
      8: AmmoType.TESLA,
      9: AmmoType.TRAPPED_SOULS,
    };
    
    const type = ammoMap[this.currentWeaponSlot];
    if (type === null) return Infinity;
    if (type === undefined) return 0;
    return this.ammo[type];
  }
}
