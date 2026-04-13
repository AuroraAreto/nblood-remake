/**
 * TestLevel — A test level inspired by E1M1: Cradle to Grave.
 * 
 * Grid-based prototype level with multiple rooms, corridors, and entities
 * to test the raycaster and game systems.
 */

import { LevelData, EntityType, SpriteEntity, SectorType } from './LevelData';

export function createTestLevel(): LevelData {
  // 24x24 grid map inspired by the mortuary/cemetery of E1M1
  // 0 = empty, 1-8 = wall textures
  const W = 24;
  const H = 24;
  
  // prettier-ignore
  const grid = [
    1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
    1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,
    1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,
    1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,
    1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,
    1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,
    1,1,1,0,1,1,1,1,1,1,1,0,1,1,1,1,1,0,0,0,0,0,0,1,
    1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,
    1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,
    1,0,0,0,4,4,4,0,0,0,0,0,0,7,7,7,0,0,0,0,0,0,0,1,
    1,0,0,0,4,0,4,0,0,0,0,0,0,7,0,7,0,0,0,0,0,0,0,1,
    1,0,0,0,4,0,4,0,0,0,0,0,0,7,0,7,0,0,6,6,6,6,6,1,
    1,0,0,0,4,0,0,0,0,0,0,0,0,0,0,7,0,0,6,0,0,0,0,1,
    1,0,0,0,4,4,4,0,0,0,0,0,0,7,7,7,0,0,6,0,0,0,0,1,
    1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,0,0,0,0,1,
    1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,6,0,0,0,0,1,
    1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,0,1,1,6,6,0,6,6,1,
    1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,
    1,0,0,0,0,0,0,0,2,2,2,2,2,2,0,0,0,0,0,0,0,0,0,1,
    1,0,0,0,0,0,0,0,2,0,0,0,0,2,0,0,0,0,0,0,0,0,0,1,
    1,0,0,0,0,0,0,0,2,0,0,0,0,2,0,0,0,5,5,5,5,5,5,1,
    1,0,0,0,0,0,0,0,2,0,0,0,0,2,0,0,0,5,0,0,0,0,0,1,
    1,0,0,0,0,0,0,0,2,2,2,0,2,2,0,0,0,5,0,0,0,0,0,1,
    1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
  ];

  // Place enemies and items
  const sprites: SpriteEntity[] = [
    // Cultists
    { id: 1, x: 10, y: 3, z: 0, type: EntityType.CULTIST, angle: Math.PI, health: 50, color: '#884422' },
    { id: 2, x: 14, y: 4, z: 0, type: EntityType.CULTIST, angle: Math.PI, health: 50, color: '#884422' },
    { id: 3, x: 5, y: 10, z: 0, type: EntityType.CULTIST, angle: 0, health: 50, color: '#884422' },
    
    // Zombies
    { id: 4, x: 2, y: 17, z: 0, type: EntityType.ZOMBIE, angle: 0, health: 80, color: '#446644' },
    { id: 5, x: 4, y: 19, z: 0, type: EntityType.ZOMBIE, angle: 0, health: 80, color: '#446644' },
    { id: 6, x: 10, y: 20, z: 0, type: EntityType.ZOMBIE, angle: Math.PI/2, health: 80, color: '#446644' },

    // Bats
    { id: 7, x: 20, y: 2, z: 0.5, type: EntityType.BAT, angle: 0, health: 5, color: '#332211' },
    { id: 8, x: 21, y: 3, z: 0.5, type: EntityType.BAT, angle: 0, health: 5, color: '#332211' },
    
    // Items
    { id: 10, x: 5.5, y: 11, z: 0, type: EntityType.LIFE_ESSENCE, angle: 0, health: 0, color: '#CC0000' },
    { id: 11, x: 14.5, y: 11, z: 0, type: EntityType.AMMO_SHELLS, angle: 0, health: 0, color: '#CCAA00' },
    { id: 12, x: 20, y: 12, z: 0, type: EntityType.WEAPON_SHOTGUN, angle: 0, health: 0, color: '#888888' },
    { id: 13, x: 11, y: 8, z: 0, type: EntityType.BODY_ARMOR, angle: 0, health: 0, color: '#6699CC' },
    
    // Key
    { id: 14, x: 20, y: 21, z: 0, type: EntityType.KEY_SKULL, angle: 0, health: 0, color: '#FFCC00' },
    
    // Hell Hound
    { id: 15, x: 10, y: 14, z: 0, type: EntityType.HELL_HOUND, angle: Math.PI/4, health: 100, color: '#883300' },
    
    // Decorative torches (placed at grid intersections, inside open areas)
    { id: 20, x: 3.5, y: 7.5, z: 0.5, type: EntityType.TORCH, angle: 0, health: 0, color: '#FF8800' },
    { id: 21, x: 11.5, y: 7.5, z: 0.5, type: EntityType.TORCH, angle: 0, health: 0, color: '#FF8800' },
  ];

  return {
    name: 'E1M1: Cradle to Grave (Test)',
    episode: 1,
    map: 1,
    parTime: 120,
    music: 'track02',
    sectors: [
      { id: 0, floorHeight: 0, ceilingHeight: 1, floorTexture: 0, ceilingTexture: 0, wallStartIndex: 0, wallCount: 0, tag: 0, type: SectorType.NORMAL },
    ],
    walls: [],
    sprites,
    grid,
    gridWidth: W,
    gridHeight: H,
    spawnX: 3,
    spawnY: 3,
    spawnAngle: 0,
    keys: ['skull'],
    secretCount: 3,
    superSecretCount: 1,
  };
}
