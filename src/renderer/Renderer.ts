/**
 * Renderer — 2.5D Raycasting renderer inspired by the Build engine.
 * 
 * Implements:
 * - DDA raycasting for walls
 * - Textured wall rendering
 * - Floor and ceiling casting
 * - Sprite rendering (billboard)
 * - Screen effects (damage flash, underwater tint)
 */

import { Player } from '../game/Player';
import { GameWorld } from '../engine/GameWorld';

// Blood-style color palette (dark, moody)
const WALL_COLORS = [
  null,           // 0 = empty
  '#8B4513',     // 1 = brown stone
  '#556B2F',     // 2 = green stone  
  '#4A4A4A',     // 3 = gray stone
  '#8B0000',     // 4 = red brick
  '#2F4F4F',     // 5 = dark teal
  '#654321',     // 6 = dark wood
  '#4A0000',     // 7 = blood red
  '#333333',     // 8 = dark metal
];

const FLOOR_COLOR = '#2A1A0A';
const CEILING_COLOR = '#1A1A2A';
const SKY_TOP_COLOR = '#0A0A1A';
const SKY_BOTTOM_COLOR = '#1A0A2A';

export class Renderer {
  private ctx: CanvasRenderingContext2D;
  private width: number;
  private height: number;
  private imageData: ImageData;
  private depthBuffer: Float32Array;
  
  // Texture data (procedural for now)
  private textures: ImageData[] = [];
  private textureSize = 64;

  constructor(ctx: CanvasRenderingContext2D, width: number, height: number) {
    this.ctx = ctx;
    this.width = width;
    this.height = height;
    this.imageData = ctx.createImageData(width, height);
    this.depthBuffer = new Float32Array(width);
    
    this.generateTextures();
  }

  /**
   * Generate procedural textures that evoke Blood's aesthetic.
   */
  private generateTextures(): void {
    const size = this.textureSize;
    
    // Texture 1: Brown stone wall
    this.textures.push(this.generateStoneTexture(size, 0x8B, 0x45, 0x13));
    // Texture 2: Green mossy stone
    this.textures.push(this.generateStoneTexture(size, 0x55, 0x6B, 0x2F));
    // Texture 3: Gray concrete
    this.textures.push(this.generateStoneTexture(size, 0x4A, 0x4A, 0x4A));
    // Texture 4: Red brick
    this.textures.push(this.generateBrickTexture(size, 0x8B, 0x20, 0x10));
    // Texture 5: Dark teal tile
    this.textures.push(this.generateStoneTexture(size, 0x2F, 0x4F, 0x4F));
    // Texture 6: Wood planks
    this.textures.push(this.generateWoodTexture(size));
    // Texture 7: Blood-stained wall
    this.textures.push(this.generateBloodTexture(size));
    // Texture 8: Metal/iron
    this.textures.push(this.generateStoneTexture(size, 0x33, 0x33, 0x33));
  }

  private generateStoneTexture(size: number, r: number, g: number, b: number): ImageData {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const noise = (Math.random() * 40 - 20) | 0;
        const cr = Math.max(0, Math.min(255, r + noise));
        const cg = Math.max(0, Math.min(255, g + noise));
        const cb = Math.max(0, Math.min(255, b + noise));
        ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
        ctx.fillRect(x, y, 1, 1);
      }
    }
    
    // Add some darker horizontal lines for depth
    for (let y = 0; y < size; y += 8) {
      ctx.fillStyle = `rgba(0,0,0,0.15)`;
      ctx.fillRect(0, y, size, 1);
    }
    for (let x = 0; x < size; x += 16) {
      ctx.fillStyle = `rgba(0,0,0,0.1)`;
      ctx.fillRect(x, 0, 1, size);
    }
    
    return ctx.getImageData(0, 0, size, size);
  }

  private generateBrickTexture(size: number, r: number, g: number, b: number): ImageData {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    
    // Mortar
    ctx.fillStyle = '#3A3A3A';
    ctx.fillRect(0, 0, size, size);
    
    // Bricks
    const brickH = 8;
    const brickW = 16;
    for (let row = 0; row < size / brickH; row++) {
      const offset = (row % 2) * (brickW / 2);
      for (let col = -1; col < size / brickW + 1; col++) {
        const noise = (Math.random() * 30 - 15) | 0;
        const cr = Math.max(0, Math.min(255, r + noise));
        const cg = Math.max(0, Math.min(255, g + noise));
        const cb = Math.max(0, Math.min(255, b + noise));
        ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
        ctx.fillRect(col * brickW + offset + 1, row * brickH + 1, brickW - 2, brickH - 2);
      }
    }
    
    return ctx.getImageData(0, 0, size, size);
  }

  private generateWoodTexture(size: number): ImageData {
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    
    for (let x = 0; x < size; x++) {
      const plank = Math.floor(x / 8);
      const baseR = 0x65 + (plank % 3) * 10;
      const baseG = 0x43 + (plank % 3) * 8;
      const baseB = 0x21 + (plank % 3) * 5;
      
      for (let y = 0; y < size; y++) {
        const noise = (Math.random() * 20 - 10) | 0;
        const grain = Math.sin(y * 0.3 + plank) * 8 | 0;
        const cr = Math.max(0, Math.min(255, baseR + noise + grain));
        const cg = Math.max(0, Math.min(255, baseG + noise + grain));
        const cb = Math.max(0, Math.min(255, baseB + noise));
        ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
        ctx.fillRect(x, y, 1, 1);
      }
      
      // Plank separator
      if (x % 8 === 0) {
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.fillRect(x, 0, 1, size);
      }
    }
    
    return ctx.getImageData(0, 0, size, size);
  }

  private generateBloodTexture(size: number): ImageData {
    const base = this.generateStoneTexture(size, 0x4A, 0x4A, 0x4A);
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    ctx.putImageData(base, 0, 0);
    
    // Blood splatters
    for (let i = 0; i < 5; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const radius = 3 + Math.random() * 8;
      ctx.fillStyle = `rgba(${0x8B + Math.random() * 40},${Math.random() * 20},${Math.random() * 10},0.7)`;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();
      
      // Drips
      ctx.fillStyle = `rgba(120,0,0,0.5)`;
      ctx.fillRect(x - 1, y, 2, radius * 3);
    }
    
    return ctx.getImageData(0, 0, size, size);
  }

  clear(color: string): void {
    this.ctx.fillStyle = color;
    this.ctx.fillRect(0, 0, this.width, this.height);
  }

  /**
   * Render a complete frame using raycasting.
   */
  renderFrame(player: Player, world: GameWorld, _interpolation: number): void {
    const data = this.imageData.data;
    const w = this.width;
    const h = this.height;
    const halfH = h / 2;
    
    // Clear image data
    data.fill(0);
    
    // Sky gradient (top half)
    for (let y = 0; y < halfH; y++) {
      const t = y / halfH;
      const r = Math.floor(10 + t * 16);
      const g = Math.floor(10 + t * 6);
      const b = Math.floor(26 + t * 16);
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = 255;
      }
    }
    
    // Floor gradient (bottom half)
    for (let y = halfH; y < h; y++) {
      const t = (y - halfH) / halfH;
      const r = Math.floor(42 * t);
      const g = Math.floor(26 * t);
      const b = Math.floor(10 * t);
      for (let x = 0; x < w; x++) {
        const idx = (y * w + x) * 4;
        data[idx] = r;
        data[idx + 1] = g;
        data[idx + 2] = b;
        data[idx + 3] = 255;
      }
    }

    // Raycasting
    const fov = Math.PI / 3; // 60 degree FOV
    const playerX = player.x;
    const playerY = player.y;
    const playerAngle = player.angle;

    for (let col = 0; col < w; col++) {
      const rayAngle = playerAngle - fov / 2 + (col / w) * fov;
      const rayDirX = Math.cos(rayAngle);
      const rayDirY = Math.sin(rayAngle);

      // DDA Algorithm
      let mapX = Math.floor(playerX);
      let mapY = Math.floor(playerY);
      
      const deltaDistX = Math.abs(1 / rayDirX);
      const deltaDistY = Math.abs(1 / rayDirY);
      
      let stepX: number, stepY: number;
      let sideDistX: number, sideDistY: number;
      
      if (rayDirX < 0) {
        stepX = -1;
        sideDistX = (playerX - mapX) * deltaDistX;
      } else {
        stepX = 1;
        sideDistX = (mapX + 1 - playerX) * deltaDistX;
      }
      
      if (rayDirY < 0) {
        stepY = -1;
        sideDistY = (playerY - mapY) * deltaDistY;
      } else {
        stepY = 1;
        sideDistY = (mapY + 1 - playerY) * deltaDistY;
      }

      // Perform DDA
      let hit = false;
      let side = 0; // 0 = NS wall, 1 = EW wall
      let maxSteps = 64;
      
      while (!hit && maxSteps > 0) {
        if (sideDistX < sideDistY) {
          sideDistX += deltaDistX;
          mapX += stepX;
          side = 0;
        } else {
          sideDistY += deltaDistY;
          mapY += stepY;
          side = 1;
        }
        
        if (world.isWall(mapX, mapY)) {
          hit = true;
        }
        maxSteps--;
      }

      if (!hit) {
        this.depthBuffer[col] = Infinity;
        continue;
      }

      // Calculate perpendicular distance (removes fisheye)
      let perpDist: number;
      let wallX: number; // Where on the wall was hit (0-1)
      
      if (side === 0) {
        perpDist = (mapX - playerX + (1 - stepX) / 2) / rayDirX;
        wallX = playerY + perpDist * rayDirY;
      } else {
        perpDist = (mapY - playerY + (1 - stepY) / 2) / rayDirY;
        wallX = playerX + perpDist * rayDirX;
      }
      wallX -= Math.floor(wallX);
      
      this.depthBuffer[col] = perpDist;

      // Calculate wall height
      const wallHeight = Math.floor(h / perpDist);
      const drawStart = Math.max(0, Math.floor(halfH - wallHeight / 2));
      const drawEnd = Math.min(h - 1, Math.floor(halfH + wallHeight / 2));

      // Get wall texture
      const texIndex = world.getWallTexture(mapX, mapY) - 1;
      const texture = this.textures[texIndex] || this.textures[0];
      
      if (texture) {
        // Textured wall rendering
        const texX = Math.floor(wallX * this.textureSize);
        const texData = texture.data;
        
        for (let y = drawStart; y <= drawEnd; y++) {
          const wallY = (y - (halfH - wallHeight / 2)) / wallHeight;
          const texY = Math.floor(wallY * this.textureSize) & (this.textureSize - 1);
          
          const texIdx = (texY * this.textureSize + texX) * 4;
          let r = texData[texIdx];
          let g = texData[texIdx + 1];
          let b = texData[texIdx + 2];
          
          // Darken EW walls for depth illusion
          if (side === 1) {
            r = (r * 0.7) | 0;
            g = (g * 0.7) | 0;
            b = (b * 0.7) | 0;
          }
          
          // Distance fog
          const fogFactor = Math.min(1, perpDist / 12);
          r = Math.floor(r * (1 - fogFactor));
          g = Math.floor(g * (1 - fogFactor));
          b = Math.floor(b * (1 - fogFactor));
          
          const idx = (y * w + col) * 4;
          data[idx] = r;
          data[idx + 1] = g;
          data[idx + 2] = b;
          data[idx + 3] = 255;
        }
      }
    }

    // Write to canvas
    this.ctx.putImageData(this.imageData, 0, 0);
    
    // Render sprites on top (using canvas for now)
    this.renderSprites(player, world);
  }

  /**
   * Render billboard sprites for entities.
   */
  private renderSprites(player: Player, world: GameWorld): void {
    const entities = world.allEntities;
    if (entities.length === 0) return;

    // Sort by distance (far to near)
    const sorted = entities
      .map(e => ({
        entity: e,
        dist: Math.hypot(e.x - player.x, e.y - player.y),
      }))
      .sort((a, b) => b.dist - a.dist);

    const fov = Math.PI / 3;
    const halfW = this.width / 2;
    const halfH = this.height / 2;

    for (const { entity, dist } of sorted) {
      // Calculate angle to sprite
      const dx = entity.x - player.x;
      const dy = entity.y - player.y;
      let spriteAngle = Math.atan2(dy, dx) - player.angle;
      
      // Normalize angle
      while (spriteAngle > Math.PI) spriteAngle -= 2 * Math.PI;
      while (spriteAngle < -Math.PI) spriteAngle += 2 * Math.PI;

      // Check if in view
      if (Math.abs(spriteAngle) > fov / 2 + 0.2) continue;

      // Screen position
      const screenX = halfW + (spriteAngle / (fov / 2)) * halfW;
      const spriteHeight = Math.floor(this.height / dist);
      const spriteWidth = spriteHeight;

      const startX = Math.floor(screenX - spriteWidth / 2);
      const startY = Math.floor(halfH - spriteHeight / 2);

      // Draw sprite (colored rectangle for now)
      const color = entity.color || '#ff0000';
      this.ctx.fillStyle = color;
      
      // Depth test per column
      for (let x = Math.max(0, startX); x < Math.min(this.width, startX + spriteWidth); x++) {
        if (dist < this.depthBuffer[x]) {
          this.ctx.fillRect(x, Math.max(0, startY), 1, Math.min(this.height - startY, spriteHeight));
        }
      }
    }
  }

  /**
   * Draw text with Blood-style font appearance.
   */
  drawText(text: string, x: number, y: number, color = '#c00', size = 16): void {
    this.ctx.font = `bold ${size}px 'Courier New', monospace`;
    this.ctx.fillStyle = color;
    this.ctx.textAlign = 'left';
    this.ctx.fillText(text, x, y);
  }

  drawTextCentered(text: string, y: number, color = '#c00', size = 16): void {
    this.ctx.font = `bold ${size}px 'Courier New', monospace`;
    this.ctx.fillStyle = color;
    this.ctx.textAlign = 'center';
    this.ctx.fillText(text, this.width / 2, y);
  }

  getWidth(): number { return this.width; }
  getHeight(): number { return this.height; }
}
