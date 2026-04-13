/**
 * NBlood Remake — Main Entry Point
 * 
 * Initializes all engine subsystems and starts the game loop.
 */

import { GameEngine } from './engine/GameEngine';
import { Renderer } from './renderer/Renderer';
import { InputManager } from './input/InputManager';
import { AudioManager } from './audio/AudioManager';
import { GameStateManager, GameState } from './engine/GameStateManager';
import { MenuSystem } from './game/menu/MenuSystem';
import { HUDRenderer } from './game/hud/HUDRenderer';
import { DebugOverlay } from './utils/DebugOverlay';

async function main(): Promise<void> {
  const canvas = document.getElementById('game-canvas') as HTMLCanvasElement;
  const loadingEl = document.getElementById('loading') as HTMLDivElement;

  if (!canvas) {
    throw new Error('Canvas element not found');
  }

  // Set canvas to full viewport
  canvas.width = 640;
  canvas.height = 480;
  
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not get 2D context');
  }

  // Scale canvas to fit viewport while maintaining aspect ratio
  function resizeCanvas(): void {
    const aspectRatio = 640 / 480;
    let width = window.innerWidth;
    let height = window.innerHeight;
    
    if (width / height > aspectRatio) {
      width = height * aspectRatio;
    } else {
      height = width / aspectRatio;
    }
    
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    canvas.style.position = 'fixed';
    canvas.style.left = `${(window.innerWidth - width) / 2}px`;
    canvas.style.top = `${(window.innerHeight - height) / 2}px`;
  }
  
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Initialize subsystems
  const inputManager = new InputManager(canvas);
  const audioManager = new AudioManager();
  const renderer = new Renderer(ctx, 640, 480);
  const stateManager = new GameStateManager();
  const menuSystem = new MenuSystem(renderer, inputManager);
  const hudRenderer = new HUDRenderer(ctx, 640, 480);
  const debugOverlay = new DebugOverlay();

  // Create and start engine
  const engine = new GameEngine({
    renderer,
    inputManager,
    audioManager,
    stateManager,
    menuSystem,
    hudRenderer,
    debugOverlay,
  });

  // Remove loading screen
  loadingEl.style.display = 'none';
  canvas.style.display = 'block';

  // Request pointer lock for mouse look
  canvas.addEventListener('click', () => {
    if (stateManager.currentState === GameState.PLAYING) {
      canvas.requestPointerLock();
    }
  });

  // Start the game
  engine.start();
  
  console.log('[NBlood Remake] Engine started — v0.1.0');
}

main().catch(console.error);
