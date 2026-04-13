/**
 * GameEngine — Core game loop with fixed timestep update and variable render.
 * 
 * Follows Build engine convention of 35 ticks/second for game logic,
 * with rendering happening as fast as possible.
 */

import { Renderer } from '../renderer/Renderer';
import { InputManager } from '../input/InputManager';
import { AudioManager } from '../audio/AudioManager';
import { GameStateManager, GameState } from './GameStateManager';
import { MenuSystem } from '../game/menu/MenuSystem';
import { HUDRenderer } from '../game/hud/HUDRenderer';
import { DebugOverlay } from '../utils/DebugOverlay';
import { Player } from '../game/Player';
import { GameWorld } from './GameWorld';
import { createTestLevel } from '../game/levels/TestLevel';

/** Tick rate matching Build engine */
const TICK_RATE = 35;
const TICK_DURATION = 1000 / TICK_RATE;
const MAX_FRAME_SKIP = 5;

export interface GameEngineConfig {
  renderer: Renderer;
  inputManager: InputManager;
  audioManager: AudioManager;
  stateManager: GameStateManager;
  menuSystem: MenuSystem;
  hudRenderer: HUDRenderer;
  debugOverlay: DebugOverlay;
}

export class GameEngine {
  private renderer: Renderer;
  private input: InputManager;
  private audio: AudioManager;
  private state: GameStateManager;
  private menu: MenuSystem;
  private hud: HUDRenderer;
  private debug: DebugOverlay;
  
  private player: Player;
  private world: GameWorld;
  
  private running = false;
  private lastTime = 0;
  private accumulator = 0;
  private frameCount = 0;
  private fpsTime = 0;
  private currentFps = 0;
  private tickCount = 0;

  constructor(config: GameEngineConfig) {
    this.renderer = config.renderer;
    this.input = config.inputManager;
    this.audio = config.audioManager;
    this.state = config.stateManager;
    this.menu = config.menuSystem;
    this.hud = config.hudRenderer;
    this.debug = config.debugOverlay;
    
    // Initialize player at spawn point
    this.player = new Player(3, 3, 0);
    
    // Create game world with test level
    this.world = new GameWorld();
    this.world.loadLevel(createTestLevel());
  }

  start(): void {
    this.running = true;
    this.lastTime = performance.now();
    this.state.setState(GameState.MAIN_MENU);
    this.loop(this.lastTime);
  }

  stop(): void {
    this.running = false;
  }

  private loop = (timestamp: number): void => {
    if (!this.running) return;

    const deltaTime = timestamp - this.lastTime;
    this.lastTime = timestamp;
    this.accumulator += deltaTime;

    // FPS calculation
    this.frameCount++;
    this.fpsTime += deltaTime;
    if (this.fpsTime >= 1000) {
      this.currentFps = this.frameCount;
      this.frameCount = 0;
      this.fpsTime -= 1000;
    }

    // Fixed timestep update
    let updates = 0;
    while (this.accumulator >= TICK_DURATION && updates < MAX_FRAME_SKIP) {
      this.update(TICK_DURATION / 1000);
      this.accumulator -= TICK_DURATION;
      updates++;
      this.tickCount++;
    }

    // Variable timestep render
    const interpolation = this.accumulator / TICK_DURATION;
    this.render(interpolation);

    // Update debug overlay
    this.debug.update(this.currentFps, this.tickCount, this.player);

    // Input frame cleanup
    this.input.endFrame();

    requestAnimationFrame(this.loop);
  };

  private update(dt: number): void {
    const currentState = this.state.currentState;

    switch (currentState) {
      case GameState.MAIN_MENU:
        this.menu.update(dt);
        if (this.input.isActionPressed('confirm') || this.input.isActionPressed('fire')) {
          this.state.setState(GameState.PLAYING);
        }
        break;

      case GameState.PLAYING:
        this.updateGameplay(dt);
        if (this.input.isActionPressed('menu')) {
          this.state.setState(GameState.PAUSED);
        }
        break;

      case GameState.PAUSED:
        this.menu.update(dt);
        if (this.input.isActionPressed('menu')) {
          this.state.setState(GameState.PLAYING);
        }
        break;

      case GameState.LEVEL_END:
        if (this.input.isActionPressed('confirm')) {
          this.state.setState(GameState.PLAYING);
        }
        break;
    }
  }

  private updateGameplay(dt: number): void {
    // Process player input
    const moveForward = this.input.isActionHeld('moveForward') ? 1 : 
                        this.input.isActionHeld('moveBackward') ? -1 : 0;
    const strafe = this.input.isActionHeld('strafeRight') ? 1 :
                   this.input.isActionHeld('strafeLeft') ? -1 : 0;
    const mouseDelta = this.input.getMouseDelta();

    // Update player
    this.player.rotate(mouseDelta.x * 0.003);
    this.player.move(moveForward, strafe, dt, this.world);

    // Handle weapon switching
    for (let i = 0; i <= 9; i++) {
      if (this.input.isActionPressed(`weapon${i}`)) {
        this.player.switchWeapon(i);
      }
    }

    // Handle fire
    if (this.input.isActionHeld('fire')) {
      this.player.primaryFire(this.world);
    }
    if (this.input.isActionHeld('altFire')) {
      this.player.altFire(this.world);
    }

    // Handle use/interact
    if (this.input.isActionPressed('use')) {
      this.player.use(this.world);
    }

    // Update world entities
    this.world.update(dt, this.player);
  }

  private render(interpolation: number): void {
    const currentState = this.state.currentState;

    switch (currentState) {
      case GameState.MAIN_MENU:
        this.renderer.clear('#000000');
        this.menu.renderMainMenu();
        break;

      case GameState.PLAYING:
        this.renderer.renderFrame(this.player, this.world, interpolation);
        this.hud.render(this.player);
        break;

      case GameState.PAUSED:
        this.renderer.renderFrame(this.player, this.world, interpolation);
        this.hud.render(this.player);
        this.menu.renderPauseOverlay();
        break;

      case GameState.LEVEL_END:
        this.renderer.clear('#000000');
        this.menu.renderLevelEnd(this.player);
        break;
    }
  }
}
