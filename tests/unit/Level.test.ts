/**
 * Unit tests for TestLevel
 */
import { describe, it, expect } from 'vitest';
import { createTestLevel } from '../../src/game/levels/TestLevel';
import { EntityType } from '../../src/game/levels/LevelData';

describe('TestLevel (E1M1 prototype)', () => {
  const level = createTestLevel();

  it('should have correct metadata', () => {
    expect(level.name).toContain('E1M1');
    expect(level.episode).toBe(1);
    expect(level.map).toBe(1);
    expect(level.parTime).toBe(120);
  });

  it('should have a valid grid', () => {
    expect(level.grid).toBeDefined();
    expect(level.gridWidth).toBe(24);
    expect(level.gridHeight).toBe(24);
    expect(level.grid!.length).toBe(24 * 24);
  });

  it('should have walls on all borders', () => {
    const w = level.gridWidth!;
    const h = level.gridHeight!;
    const grid = level.grid!;
    
    // Top and bottom rows
    for (let x = 0; x < w; x++) {
      expect(grid[0 * w + x]).toBeGreaterThan(0); // top
      expect(grid[(h - 1) * w + x]).toBeGreaterThan(0); // bottom
    }
    
    // Left and right columns
    for (let y = 0; y < h; y++) {
      expect(grid[y * w + 0]).toBeGreaterThan(0); // left
      expect(grid[y * w + (w - 1)]).toBeGreaterThan(0); // right
    }
  });

  it('should have spawn point in open area', () => {
    const grid = level.grid!;
    const w = level.gridWidth!;
    const sx = Math.floor(level.spawnX);
    const sy = Math.floor(level.spawnY);
    expect(grid[sy * w + sx]).toBe(0);
  });

  it('should contain enemies', () => {
    const enemies = level.sprites.filter(s => 
      s.type >= EntityType.CULTIST && s.type <= EntityType.HAND
    );
    expect(enemies.length).toBeGreaterThan(0);
  });

  it('should contain cultists', () => {
    const cultists = level.sprites.filter(s => s.type === EntityType.CULTIST);
    expect(cultists.length).toBeGreaterThanOrEqual(3);
  });

  it('should contain zombies', () => {
    const zombies = level.sprites.filter(s => s.type === EntityType.ZOMBIE);
    expect(zombies.length).toBeGreaterThanOrEqual(3);
  });

  it('should contain item pickups', () => {
    const items = level.sprites.filter(s => 
      s.type >= EntityType.LIFE_ESSENCE && s.type <= EntityType.SUPER_ARMOR
    );
    expect(items.length).toBeGreaterThan(0);
  });

  it('should contain at least one weapon pickup', () => {
    const weapons = level.sprites.filter(s =>
      s.type >= EntityType.WEAPON_FLARE_GUN && s.type <= EntityType.WEAPON_VOODOO_DOLL
    );
    expect(weapons.length).toBeGreaterThan(0);
  });

  it('should contain a key', () => {
    const keys = level.sprites.filter(s =>
      s.type >= EntityType.KEY_SKULL && s.type <= EntityType.KEY_MOON
    );
    expect(keys.length).toBeGreaterThan(0);
  });

  it('should have all entities at valid positions', () => {
    const grid = level.grid!;
    const w = level.gridWidth!;
    
    for (const sprite of level.sprites) {
      const gx = Math.floor(sprite.x);
      const gy = Math.floor(sprite.y);
      expect(grid[gy * w + gx]).toBe(0);
    }
  });
});
