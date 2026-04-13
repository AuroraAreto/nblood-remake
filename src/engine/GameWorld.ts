/**
 * GameWorld — Contains all level data, entities, and game objects.
 */

import { LevelData, Sector, Wall, SpriteEntity } from '../game/levels/LevelData';

export class GameWorld {
  private level: LevelData | null = null;
  private entities: SpriteEntity[] = [];

  get currentLevel(): LevelData | null {
    return this.level;
  }

  get allEntities(): SpriteEntity[] {
    return this.entities;
  }

  loadLevel(levelData: LevelData): void {
    this.level = levelData;
    this.entities = [...levelData.sprites];
    console.log(`[World] Loaded level: ${levelData.name} (${levelData.sectors.length} sectors, ${levelData.walls.length} walls, ${levelData.sprites.length} entities)`);
  }

  update(dt: number, _player: unknown): void {
    // Update all entities
    for (const entity of this.entities) {
      if (entity.update) {
        entity.update(dt);
      }
    }
  }

  /**
   * Check if a point collides with any wall in the map.
   * Uses the simple grid-based map for now.
   */
  isWall(x: number, y: number): boolean {
    if (!this.level) return true;
    
    const mapX = Math.floor(x);
    const mapY = Math.floor(y);
    
    if (!this.level.grid) return false;
    
    if (mapX < 0 || mapX >= this.level.gridWidth! || 
        mapY < 0 || mapY >= this.level.gridHeight!) {
      return true;
    }
    
    return this.level.grid[mapY * this.level.gridWidth! + mapX] > 0;
  }

  /**
   * Get the wall texture index at a grid position.
   */
  getWallTexture(x: number, y: number): number {
    if (!this.level || !this.level.grid) return 0;
    
    const mapX = Math.floor(x);
    const mapY = Math.floor(y);
    
    if (mapX < 0 || mapX >= this.level.gridWidth! || 
        mapY < 0 || mapY >= this.level.gridHeight!) {
      return 1;
    }
    
    return this.level.grid[mapY * this.level.gridWidth! + mapX];
  }

  getSectors(): Sector[] {
    return this.level?.sectors || [];
  }

  getWalls(): Wall[] {
    return this.level?.walls || [];
  }
}
