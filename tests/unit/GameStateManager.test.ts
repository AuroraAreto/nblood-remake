/**
 * Unit tests for GameStateManager
 */
import { describe, it, expect, beforeEach } from 'vitest';
import { GameStateManager, GameState, Difficulty, DIFFICULTY_NAMES } from '../../src/engine/GameStateManager';

describe('GameStateManager', () => {
  let stateManager: GameStateManager;

  beforeEach(() => {
    stateManager = new GameStateManager();
  });

  it('should start in LOADING state', () => {
    expect(stateManager.currentState).toBe(GameState.LOADING);
  });

  it('should transition states correctly', () => {
    stateManager.setState(GameState.MAIN_MENU);
    expect(stateManager.currentState).toBe(GameState.MAIN_MENU);
    expect(stateManager.previousState).toBe(GameState.LOADING);
  });

  it('should not transition to same state', () => {
    stateManager.setState(GameState.MAIN_MENU);
    stateManager.setState(GameState.MAIN_MENU);
    expect(stateManager.previousState).toBe(GameState.LOADING);
  });

  it('should track full transition chain', () => {
    stateManager.setState(GameState.MAIN_MENU);
    stateManager.setState(GameState.PLAYING);
    expect(stateManager.currentState).toBe(GameState.PLAYING);
    expect(stateManager.previousState).toBe(GameState.MAIN_MENU);
  });

  it('should start a new game with session data', () => {
    stateManager.startNewGame(1, Difficulty.LIGHTLY_BROILED);
    
    expect(stateManager.currentState).toBe(GameState.PLAYING);
    expect(stateManager.session).not.toBeNull();
    expect(stateManager.session!.episode).toBe(1);
    expect(stateManager.session!.difficulty).toBe(Difficulty.LIGHTLY_BROILED);
    expect(stateManager.session!.level).toBe(1);
    expect(stateManager.session!.kills).toBe(0);
  });

  it('should set difficulty correctly', () => {
    stateManager.setDifficulty(Difficulty.EXTRA_CRISPY);
    expect(stateManager.difficulty).toBe(Difficulty.EXTRA_CRISPY);
  });

  it('should have all 5 difficulty names', () => {
    expect(DIFFICULTY_NAMES[Difficulty.STILL_KICKING]).toBe('Still Kicking');
    expect(DIFFICULTY_NAMES[Difficulty.PINK_ON_THE_INSIDE]).toBe('Pink on the Inside');
    expect(DIFFICULTY_NAMES[Difficulty.LIGHTLY_BROILED]).toBe('Lightly Broiled');
    expect(DIFFICULTY_NAMES[Difficulty.WELL_DONE]).toBe('Well Done');
    expect(DIFFICULTY_NAMES[Difficulty.EXTRA_CRISPY]).toBe('Extra Crispy');
  });

  it('should notify listeners on state change', () => {
    let notified = false;
    stateManager.onTransition('*', '*', () => { notified = true; });
    
    stateManager.setState(GameState.MAIN_MENU);
    expect(notified).toBe(true);
  });
});
