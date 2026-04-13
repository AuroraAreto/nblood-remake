/**
 * Unit tests for Player
 */
import { describe, it, expect, beforeEach } from 'vitest';
import { Player, AmmoType, AMMO_MAX } from '../../src/game/Player';

describe('Player', () => {
  let player: Player;

  beforeEach(() => {
    player = new Player(5, 5, 0);
  });

  describe('Initialization', () => {
    it('should initialize at given position', () => {
      expect(player.x).toBe(5);
      expect(player.y).toBe(5);
      expect(player.angle).toBe(0);
    });

    it('should start with 100 health', () => {
      expect(player.health).toBe(100);
    });

    it('should start with no armor', () => {
      expect(player.armor.body).toBe(0);
      expect(player.armor.fire).toBe(0);
      expect(player.armor.spirit).toBe(0);
    });

    it('should always have pitchfork', () => {
      expect(player.hasWeapon(1)).toBe(true);
    });

    it('should start alive', () => {
      expect(player.isAlive).toBe(true);
    });
  });

  describe('Damage System', () => {
    it('should take physical damage', () => {
      player.takeDamage(30, 'physical');
      expect(player.health).toBe(70);
    });

    it('should die when health reaches 0', () => {
      player.takeDamage(100, 'physical');
      expect(player.health).toBe(0);
      expect(player.isAlive).toBe(false);
    });

    it('should absorb damage with body armor', () => {
      player.addArmor('body', 100);
      player.takeDamage(40, 'physical');
      // 50% absorbed by armor
      expect(player.armor.body).toBe(80); // 100 - 20
      expect(player.health).toBe(80); // 100 - 20
    });

    it('should absorb fire damage with fire armor', () => {
      player.addArmor('fire', 100);
      player.takeDamage(60, 'fire');
      expect(player.armor.fire).toBe(70); // 100 - 30
      expect(player.health).toBe(70); // 100 - 30
    });

    it('should absorb spirit damage with spirit armor', () => {
      player.addArmor('spirit', 50);
      player.takeDamage(80, 'spirit');
      // armor absorbs min(50, 40) = 40
      expect(player.armor.spirit).toBe(10); // 50 - 40
      expect(player.health).toBe(60); // 100 - 40
    });
  });

  describe('Healing', () => {
    it('should heal up to 100 by default', () => {
      player.takeDamage(50);
      player.heal(30);
      expect(player.health).toBe(80);
    });

    it('should not exceed max overheal', () => {
      player.heal(50); // Already at 100
      expect(player.health).toBe(100);
    });

    it('should allow overheal with Life Seed', () => {
      player.heal(100, 200);
      expect(player.health).toBe(200);
    });
  });

  describe('Ammo System', () => {
    it('should add ammo correctly', () => {
      player.addAmmo(AmmoType.SHELLS, 10);
      expect(player.ammo[AmmoType.SHELLS]).toBe(10);
    });

    it('should not exceed max ammo', () => {
      player.addAmmo(AmmoType.SHELLS, 999);
      expect(player.ammo[AmmoType.SHELLS]).toBe(AMMO_MAX[AmmoType.SHELLS]);
    });

    it('should return false when ammo is full', () => {
      player.addAmmo(AmmoType.SHELLS, 999);
      const result = player.addAmmo(AmmoType.SHELLS, 1);
      expect(result).toBe(false);
    });
  });

  describe('Weapons', () => {
    it('should give and check weapons', () => {
      expect(player.hasWeapon(3)).toBe(false);
      player.giveWeapon(3);
      expect(player.hasWeapon(3)).toBe(true);
    });

    it('should switch to owned weapons only', () => {
      player.giveWeapon(3);
      player.switchWeapon(3);
      expect(player.weaponSlot).toBe(3);
    });

    it('should not switch to unowned weapons', () => {
      const currentSlot = player.weaponSlot;
      player.switchWeapon(5);
      expect(player.weaponSlot).toBe(currentSlot);
    });

    it('should return correct weapon names', () => {
      player.switchWeapon(1);
      expect(player.getWeaponName()).toBe('Pitchfork');
      
      player.switchWeapon(2);
      expect(player.getWeaponName()).toBe('Flare Gun');
    });

    it('should return correct ammo for current weapon', () => {
      player.switchWeapon(1);
      expect(player.getCurrentAmmo()).toBe(Infinity); // Pitchfork
      
      player.switchWeapon(2);
      expect(player.getCurrentAmmo()).toBe(20); // Starting flares
    });
  });

  describe('Armor', () => {
    it('should add armor up to 200 max', () => {
      player.addArmor('body', 250);
      expect(player.armor.body).toBe(200);
    });

    it('should stack armor correctly', () => {
      player.addArmor('body', 50);
      player.addArmor('body', 50);
      expect(player.armor.body).toBe(100);
    });
  });

  describe('Weapon Names', () => {
    const expectedNames: [number, string][] = [
      [0, 'Voodoo Doll'],
      [1, 'Pitchfork'],
      [2, 'Flare Gun'],
      [3, 'Shotgun'],
      [4, 'Tommy Gun'],
      [5, 'Napalm Launcher'],
      [6, 'Dynamite'],
      [7, 'Aerosol Can'],
      [8, 'Tesla Cannon'],
      [9, 'Life Leech'],
    ];

    expectedNames.forEach(([slot, name]) => {
      it(`should name slot ${slot} as "${name}"`, () => {
        player.giveWeapon(slot);
        player.switchWeapon(slot);
        expect(player.getWeaponName()).toBe(name);
      });
    });
  });
});
